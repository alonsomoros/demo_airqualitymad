# Quick Deploy to Azure

# Simple one-liner para despliegue rápido con valores por defecto
# ============================================================

# Nota: Asegúrate de estar autenticado primero con: az login

# Opción 1: Usar el script automatizado (RECOMENDADO)
.\deploy-azure.ps1

# Opción 2: Con nombres personalizados
.\deploy-azure.ps1 `
    -ResourceGroup "rg-airemadrid-prod" `
    -StorageAccount "airemadridstorage" `
    -Location "spaincentral" `
    -CdnProfileName "cdn-airemadrid-prod" `
    -CdnEndpointName "airemadrid"

# Después del despliegue, tu app estará disponible en:
# https://<cdn-endpoint>.azureedge.net
