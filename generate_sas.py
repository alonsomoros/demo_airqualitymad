import os
from datetime import datetime, timedelta
from azure.data.tables import generate_table_sas, TableSasPermissions
from azure.core.credentials import AzureNamedKeyCredential

# Configuración
STORAGE_ACCOUNT_NAME = "calidadmad"
STORAGE_ACCESS_KEY = os.getenv("AZURE_STORAGE_ACCESS_KEY")
TABLE_NAME = "userConfig"

if not STORAGE_ACCESS_KEY:
    # Intentar leer del archivo .env si no está en variables de entorno
    try:
        with open(".env", "r") as f:
            for line in f:
                if line.startswith("AZURE_STORAGE_ACCESS_KEY="):
                    STORAGE_ACCESS_KEY = line.split("=", 1)[1].strip()
                    break
    except Exception:
        pass

if not STORAGE_ACCESS_KEY:
    print("Error: No se encontró AZURE_STORAGE_ACCESS_KEY")
    exit(1)

# Generar SAS Token
credential = AzureNamedKeyCredential(STORAGE_ACCOUNT_NAME, STORAGE_ACCESS_KEY)
expiry = datetime.utcnow() + timedelta(days=365)

try:
    sas_token = generate_table_sas(
        credential=credential,
        table_name=TABLE_NAME,
        permission=TableSasPermissions(read=True, query=True),
        expiry=expiry
    )

    # Construir la URL completa con SAS
    sas_url = f"https://{STORAGE_ACCOUNT_NAME}.table.core.windows.net/{TABLE_NAME}?{sas_token}"

    print(f"\n--- SAS Token Generado ---")
    print(f"VITE_AZURE_TABLE_SAS_URL={sas_url}")
    print(f"--------------------------\n")
    
    with open("sas_token.txt", "w") as f:
        f.write(f"VITE_AZURE_TABLE_SAS_URL={sas_url}")

except Exception as e:
    print(f"Error generando SAS: {e}")
