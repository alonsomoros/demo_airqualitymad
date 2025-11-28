import requests
import os
import json
import uuid
from datetime import datetime
from dotenv import load_dotenv
from azure.data.tables import TableServiceClient, TableEntity

# Cargar variables de entorno
load_dotenv()

# Configuración
API_URL = "https://ciudadesabiertas.madrid.es/dynamicAPI/API/query/calair_tiemporeal_ult.json"
STORAGE_ACCOUNT_NAME = "calidadmad"
STORAGE_ACCESS_KEY = os.getenv("AZURE_STORAGE_ACCESS_KEY")
AIR_TABLE_NAME = "airData"
POLLEN_TABLE_NAME = "pollenData"


# Mapeos para transformar códigos a nombres legibles
PROVINCIA_MAP = {
    "28": "Madrid"
}

MUNICIPIO_MAP = {
    "079": "Madrid"
    # Se pueden añadir más municipios si es necesario
}

MAGNITUD_MAP = {
    "1": "Dióxido de Azufre",
    "6": "Monóxido de Carbono",
    "7": "Monóxido de Nitrógeno",
    "8": "Dióxido de Nitrógeno",
    "9": "Particulas <2.5nm",
    "10": "Particulas <10nm",
    "12": "Óxidos de Nitrógeno",
    "14": "Ozono",
    "20": "Tolueno",
    "30": "Benceno",
    "35": "Etilbenceno",
    "37": "Metaxileno",
    "38": "Paraxileno",
    "39": "Ortoxileno",
    "42": "Hidrocarburos totales (hexano)",
    "43": "Metano",
    "44": "Hidrocarburos no metánicos (hexano)",
    "431": "Metaparaxileno"
}

POLLEN_ZONE_MAP = {
    "ALCA": "Alcalá de Henares",
    "ALCO": "Alcobendas",
    "ALER": "Alergológica",
    "ARAN": "Aranjuez",
    "AYTM": "Madrid (Ayuntamiento)",
    "COSL": "Coslada",
    "FACF": "Facultad de Farmacia",
    "GETA": "Getafe",
    "ROZA": "Las Rozas",
    "VILL": "Collado Villalba"
}

def transform_air_quality_record(record):
    """Transforma un registro de calidad del aire con códigos a nombres legibles"""
    transformed = record.copy()
    
    # Transformar PROVINCIA
    if 'PROVINCIA' in transformed:
        transformed['PROVINCIA'] = PROVINCIA_MAP.get(transformed['PROVINCIA'], transformed['PROVINCIA'])
    
    # Transformar MUNICIPIO
    if 'MUNICIPIO' in transformed:
        transformed['MUNICIPIO'] = MUNICIPIO_MAP.get(transformed['MUNICIPIO'], transformed['MUNICIPIO'])
    
    # Transformar MAGNITUD
    if 'MAGNITUD' in transformed:
        transformed['MAGNITUD'] = MAGNITUD_MAP.get(transformed['MAGNITUD'], transformed['MAGNITUD'])
    
    return transformed

def transform_pollen_record(record):
    """Transforma un registro de polen con códigos a nombres legibles"""
    transformed = record.copy()
    
    # Transformar captador (zona)
    if 'captador' in transformed:
        transformed['captador'] = POLLEN_ZONE_MAP.get(transformed['captador'], transformed['captador'])
    
    return transformed

def filter_yesterday_data(records, date_field='fecha', is_air_quality=False):
    """
    Filtra registros para quedarse solo con los de ayer.
    
    Args:
        records: Lista de registros a filtrar
        date_field: Nombre del campo de fecha ('fecha' para polen, None para aire)
        is_air_quality: True si son datos de calidad del aire (usa ANO, MES, DIA)
    
    Returns:
        Lista de registros filtrados
    """
    from datetime import datetime, timedelta
    
    # Calcular la fecha de ayer
    yesterday = datetime.now() - timedelta(days=1)
    yesterday_str = yesterday.strftime('%Y-%m-%d')
    
    filtered = []
    
    if is_air_quality:
        # Para datos de calidad del aire: ANO, MES, DIA
        year = yesterday.strftime('%Y')
        month = yesterday.strftime('%m').lstrip('0') or '0'  # Eliminar cero inicial
        day = yesterday.strftime('%d').lstrip('0') or '0'    # Eliminar cero inicial
        
        for record in records:
            if (record.get('ANO') == year and 
                record.get('MES') == month and 
                record.get('DIA') == day):
                filtered.append(record)
    else:
        # Para datos de polen: campo 'fecha' en formato 'YYYY-MM-DD'
        for record in records:
            if record.get(date_field, '').startswith(yesterday_str):
                filtered.append(record)
    
    return filtered

def fetch_data():
    print(f"Obteniendo datos de: {API_URL}")
    try:
        response = requests.get(API_URL)
        response.raise_for_status()
        data = response.json()
        return data
    except requests.exceptions.RequestException as e:
        print(f"Error al obtener datos de la API: {e}")
        return None

def get_table_client(table_name):
    """Obtiene un cliente de tabla de Azure Table Storage"""
    try:
        connection_string = f"DefaultEndpointsProtocol=https;AccountName={STORAGE_ACCOUNT_NAME};AccountKey={STORAGE_ACCESS_KEY};EndpointSuffix=core.windows.net"
        table_service = TableServiceClient.from_connection_string(connection_string)
        table_client = table_service.get_table_client(table_name)
        
        # Crear tabla si no existe
        try:
            table_service.create_table(table_name)
            print(f"Tabla '{table_name}' creada.")
        except Exception:
            pass  # La tabla ya existe
            
        return table_client
    except Exception as e:
        print(f"Error al conectar con Azure Table Storage: {e}")
        return None

def save_air_data_to_table(data):
    """Guarda datos de calidad del aire en Azure Table Storage"""
    if not data or 'records' not in data:
        print("No hay registros de aire para guardar.")
        return

    records = data['records']
    print(f"Se encontraron {len(records)} registros de calidad del aire.")

    if not STORAGE_ACCESS_KEY:
        print("ADVERTENCIA: La clave de acceso de Azure Storage no está configurada en el archivo .env.")
        return

    table_client = get_table_client(AIR_TABLE_NAME)
    if not table_client:
        return

    print("Insertando registros de aire en Azure Table Storage...")
    count = 0
    for record in records:
        try:
            # Azure Table Storage requiere PartitionKey y RowKey
            # PartitionKey: Usamos ESTACION para distribuir datos
            # RowKey: Debe ser único, usamos combinación de campos + UUID
            entity = {
                'PartitionKey': record.get('ESTACION', 'unknown'),
                'RowKey': f"{record.get('ANO', '')}_{record.get('MES', '')}_{record.get('DIA', '')}_{record.get('MAGNITUD', '')}_{uuid.uuid4()}",
                'PROVINCIA': record.get('PROVINCIA', ''),
                'MUNICIPIO': record.get('MUNICIPIO', ''),
                'ESTACION': record.get('ESTACION', ''),
                'MAGNITUD': record.get('MAGNITUD', ''),
                'PUNTO_MUESTREO': record.get('PUNTO_MUESTREO', ''),
                'ANO': record.get('ANO', ''),
                'MES': record.get('MES', ''),
                'DIA': record.get('DIA', ''),
                'timestamp': datetime.utcnow().isoformat()
            }
            
            # Añadir valores horarios (H01-H24, V01-V24)
            for i in range(1, 25):
                h_key = f'H{i:02d}'
                v_key = f'V{i:02d}'
                if h_key in record:
                    entity[h_key] = record[h_key]
                if v_key in record:
                    entity[v_key] = record[v_key]
            
            table_client.create_entity(entity=entity)
            count += 1
        except Exception as e:
            print(f"Error insertando registro de aire: {e}")

    print(f"Se han guardado {count} registros de aire exitosamente.")

def save_pollen_data_to_table(data):
    """Guarda datos de polen en Azure Table Storage"""
    if not data or 'data' not in data:
        print("No hay registros de polen para guardar.")
        return

    records = data['data']
    print(f"Se encontraron {len(records)} registros de polen.")

    if not STORAGE_ACCESS_KEY:
        print("ADVERTENCIA: La clave de acceso de Azure Storage no está configurada en el archivo .env.")
        return

    table_client = get_table_client(POLLEN_TABLE_NAME)
    if not table_client:
        return

    print("Insertando registros de polen en Azure Table Storage...")
    count = 0
    for record in records:
        try:
            # PartitionKey: Usamos captador (zona)
            # RowKey: Combinación de fecha + tipo + UUID
            entity = {
                'PartitionKey': record.get('captador', 'unknown'),
                'RowKey': f"{record.get('fecha', '')}_{record.get('tipo', '')}_{uuid.uuid4()}",
                'captador': record.get('captador', ''),
                'fecha': record.get('fecha', ''),
                'tipo': record.get('tipo', ''),
                'valor': str(record.get('valor', '')),  # Convertir a string para Table Storage
                'timestamp': datetime.utcnow().isoformat()
            }
            
            table_client.create_entity(entity=entity)
            count += 1
        except Exception as e:
            print(f"Error insertando registro de polen: {e}")

    print(f"Se han guardado {count} registros de polen exitosamente.")


def print_sample_data(data, num_samples=3):
    print(f"\n--- Muestra de datos ({num_samples} registros) ---")
    records = data.get('records', [])
    for i, record in enumerate(records[:num_samples]):
        print(f"Registro {i+1}:")
        print(json.dumps(record, indent=2, ensure_ascii=False))
    print("----------------------------------------------\n")

def save_to_json_file(data, filename):
    try:
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        print(f"Datos guardados en archivo local: {filename}")
    except Exception as e:
        print(f"Error al guardar archivo {filename}: {e}")

def fetch_pollen_data():
    pollen_url = "https://datos.comunidad.madrid/catalogo/dataset/e608aace-3593-43a3-8c91-02332137fa83/resource/db5e3952-57f5-40f3-bb1d-906eb17aebb1/download/mediciones_polen.json"
    print(f"Obteniendo datos de Polen de: {pollen_url}")
    try:
        response = requests.get(pollen_url)
        response.raise_for_status()
        data = response.json()
        return data
    except requests.exceptions.RequestException as e:
        print(f"Error al obtener datos de Polen: {e}")
        return None

if __name__ == "__main__":
    print("--- Inicio del proceso de ingesta ---")
    
    # 1. Calidad del Aire
    print("\n[1/2] Procesando Calidad del Aire...")
    air_data = fetch_data()
    if air_data and 'records' in air_data:
        # Transformar los registros
        print("Transformando registros de calidad del aire...")
        air_data['records'] = [transform_air_quality_record(record) for record in air_data['records']]
        
        # Filtrar solo datos de ayer
        print("Filtrando datos de ayer...")
        original_count = len(air_data['records'])
        air_data['records'] = filter_yesterday_data(air_data['records'], is_air_quality=True)
        print(f"Registros filtrados: {len(air_data['records'])} de {original_count}")
        
        print_sample_data(air_data)
        save_to_json_file(air_data, "air_quality.json")
        save_air_data_to_table(air_data)
    
    # 2. Polen
    print("\n[2/2] Procesando Datos de Polen...")
    pollen_data = fetch_pollen_data()
    if pollen_data:
        # Transformar los registros de polen
        if 'data' in pollen_data:
            print("Transformando registros de polen...")
            pollen_data['data'] = [transform_pollen_record(record) for record in pollen_data['data']]
            
            # Filtrar solo datos de ayer
            print("Filtrando datos de ayer...")
            original_count = len(pollen_data['data'])
            pollen_data['data'] = filter_yesterday_data(pollen_data['data'], date_field='fecha', is_air_quality=False)
            print(f"Registros filtrados: {len(pollen_data['data'])} de {original_count}")
        
        print_sample_data(pollen_data) 
        save_to_json_file(pollen_data, "mediciones_polen.json")
        save_pollen_data_to_table(pollen_data)
        
    print("\n--- Fin del proceso ---")



