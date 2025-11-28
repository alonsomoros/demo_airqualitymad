import requests
import os
import json
import uuid
from dotenv import load_dotenv
from azure.cosmos import CosmosClient, PartitionKey

# Cargar variables de entorno
load_dotenv()

# Configuración
API_URL = "https://ciudadesabiertas.madrid.es/dynamicAPI/API/query/calair_tiemporeal_ult.json"
COSMOS_ENDPOINT = os.getenv("COSMOS_ENDPOINT")
COSMOS_KEY = os.getenv("COSMOS_KEY")
DATABASE_NAME = "AirQualityDB"
CONTAINER_NAME = "RawData"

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

def get_container():
    try:
        client = CosmosClient(COSMOS_ENDPOINT, credential=COSMOS_KEY)
        database = client.create_database_if_not_exists(id=DATABASE_NAME)
        
        # Partition Key por ESTACION para distribuir datos por estaciones de medición
        # MUNICIPIO es constante (079 Madrid), por lo que no es una buena clave de partición.
        container = database.create_container_if_not_exists(
            id=CONTAINER_NAME, 
            partition_key=PartitionKey(path="/ESTACION")
        )
        return container
    except Exception as e:
        print(f"Error al conectar con Cosmos DB: {e}")
        return None

def save_to_cosmos(data):
    if not data or 'records' not in data:
        print("No hay registros para guardar.")
        return

    records = data['records']
    print(f"Se encontraron {len(records)} registros.")

    if not COSMOS_ENDPOINT or not COSMOS_KEY:
        print("ADVERTENCIA: Las credenciales de Cosmos DB no están configuradas en el archivo .env.")
        return

    container = get_container()
    if not container:
        return

    print("Insertando documentos en Cosmos DB...")
    count = 0
    for record in records:
        try:
            # Cosmos DB necesita un campo 'id' único (string)
            # Generamos uno si no existe, o combinamos campos para hacerlo único
            # Aquí usamos UUID para asegurar unicidad simple
            record['id'] = str(uuid.uuid4())
            
            # Opcional: Añadir timestamp de ingesta
            # record['_ingestion_time'] = datetime.utcnow().isoformat()

            container.create_item(body=record)
            count += 1
        except Exception as e:
            print(f"Error insertando registro: {e}")

    print(f"Se han guardado {count} documentos exitosamente.")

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
    if air_data:
        print_sample_data(air_data)
        save_to_json_file(air_data, "air_quality.json")
        save_to_cosmos(air_data)
    
    # 2. Polen
    print("\n[2/2] Procesando Datos de Polen...")
    pollen_data = fetch_pollen_data()
    if pollen_data:
        # La estructura de polen es diferente, 'data' es la lista directa o está dentro de una clave
        # Según el análisis, parece ser un objeto con clave "data" que contiene la lista
        print_sample_data(pollen_data) 
        save_to_json_file(pollen_data, "mediciones_polen.json")
        # Nota: No guardamos polen en Cosmos DB por ahora, según instrucciones
        
    print("\n--- Fin del proceso ---")
