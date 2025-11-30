# Script de Despliegue para Aire Madrid en Azure Storage con CDN
# ================================================================

param(
    [Parameter(Mandatory=$false)]
    [string]$ResourceGroup = "rg-airemadrid",
    
    [Parameter(Mandatory=$false)]
    [string]$StorageAccount = "stairemadrid",
    
    [Parameter(Mandatory=$false)]
    [string]$Location = "westeurope",
    
    [Parameter(Mandatory=$false)]
    [string]$CdnProfileName = "cdn-airemadrid",
    
    [Parameter(Mandatory=$false)]
    [string]$CdnEndpointName = "airemadrid"
)

Write-Host "=====================================" -ForegroundColor Cyan
Write-Host "  Aire Madrid - Azure Deployment" -ForegroundColor Cyan
Write-Host "=====================================" -ForegroundColor Cyan
Write-Host ""

# Verificar que Azure CLI está instalado
Write-Host "Verificando Azure CLI..." -ForegroundColor Yellow
$azVersion = az --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Azure CLI no está instalado." -ForegroundColor Red
    Write-Host "Descárgalo desde: https://aka.ms/installazurecliwindows" -ForegroundColor Yellow
    exit 1
}
Write-Host "✓ Azure CLI detectado" -ForegroundColor Green
Write-Host ""

# Verificar que está logueado
Write-Host "Verificando autenticación Azure..." -ForegroundColor Yellow
$account = az account show 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "No estás autenticado. Iniciando login..." -ForegroundColor Yellow
    az login
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Fallo en la autenticación" -ForegroundColor Red
        exit 1
    }
}
Write-Host "✓ Autenticado correctamente" -ForegroundColor Green
Write-Host ""

# Mostrar configuración
Write-Host "Configuración del despliegue:" -ForegroundColor Cyan
Write-Host "  Resource Group:   $ResourceGroup" -ForegroundColor White
Write-Host "  Storage Account:  $StorageAccount" -ForegroundColor White
Write-Host "  Location:         $Location" -ForegroundColor White
Write-Host "  CDN Profile:      $CdnProfileName" -ForegroundColor White
Write-Host "  CDN Endpoint:     $CdnEndpointName" -ForegroundColor White
Write-Host ""

$confirm = Read-Host "¿Continuar con el despliegue? (S/N)"
if ($confirm -ne "S" -and $confirm -ne "s") {
    Write-Host "Despliegue cancelado" -ForegroundColor Yellow
    exit 0
}

# Step 1: Construir la aplicación
Write-Host ""
Write-Host "▶ Paso 1/6: Construyendo aplicación..." -ForegroundColor Cyan
Set-Location -Path "frontend"
npm run build
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Fallo en el build" -ForegroundColor Red
    exit 1
}
Set-Location -Path ".."
Write-Host "✓ Build completado" -ForegroundColor Green

# Step 2: Crear Resource Group
Write-Host ""
Write-Host "▶ Paso 2/6: Creando Resource Group..." -ForegroundColor Cyan
$rgExists = az group exists --name $ResourceGroup
if ($rgExists -eq "false") {
    az group create --name $ResourceGroup --location $Location
    Write-Host "✓ Resource Group creado: $ResourceGroup" -ForegroundColor Green
} else {
    Write-Host "✓ Resource Group ya existe: $ResourceGroup" -ForegroundColor Green
}

# Step 3: Crear Storage Account
Write-Host ""
Write-Host "▶ Paso 3/6: Creando Storage Account..." -ForegroundColor Cyan
$stExists = az storage account check-name --name $StorageAccount --query "nameAvailable" -o tsv
if ($stExists -eq "true") {
    az storage account create `
        --name $StorageAccount `
        --resource-group $ResourceGroup `
        --location $Location `
        --sku Standard_LRS `
        --kind StorageV2 `
        --allow-blob-public-access true
    
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Fallo al crear Storage Account" -ForegroundColor Red
        exit 1
    }
    Write-Host "✓ Storage Account creado: $StorageAccount" -ForegroundColor Green
} else {
    Write-Host "✓ Storage Account ya existe: $StorageAccount" -ForegroundColor Green
}

# Step 4: Habilitar Static Website
Write-Host ""
Write-Host "▶ Paso 4/6: Habilitando Static Website hosting..." -ForegroundColor Cyan
az storage blob service-properties update `
    --account-name $StorageAccount `
    --static-website `
    --404-document index.html `
    --index-document index.html

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Fallo al habilitar static website" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Static Website habilitado" -ForegroundColor Green

# Step 5: Subir archivos
Write-Host ""
Write-Host "▶ Paso 5/6: Subiendo archivos al blob storage..." -ForegroundColor Cyan
az storage blob upload-batch `
    --account-name $StorageAccount `
    --source "frontend/dist" `
    --destination '$web' `
    --overwrite

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Fallo al subir archivos" -ForegroundColor Red
    exit 1
}
Write-Host "✓ Archivos subidos correctamente" -ForegroundColor Green

# Step 6: Crear CDN Profile y Endpoint
Write-Host ""
Write-Host "▶ Paso 6/6: Configurando Azure CDN..." -ForegroundColor Cyan

# Crear CDN Profile
$cdnProfileExists = az cdn profile show --name $CdnProfileName --resource-group $ResourceGroup 2>$null
if ($LASTEXITCODE -ne 0) {
    az cdn profile create `
        --name $CdnProfileName `
        --resource-group $ResourceGroup `
        --sku Standard_Microsoft `
        --location $Location
    
    Write-Host "✓ CDN Profile creado: $CdnProfileName" -ForegroundColor Green
} else {
    Write-Host "✓ CDN Profile ya existe: $CdnProfileName" -ForegroundColor Green
}

# Obtener el endpoint del Static Website
$staticWebsiteUrl = az storage account show `
    --name $StorageAccount `
    --resource-group $ResourceGroup `
    --query "primaryEndpoints.web" -o tsv

$originHost = $staticWebsiteUrl -replace "https://", "" -replace "/", ""

# Crear CDN Endpoint
$cdnEndpointExists = az cdn endpoint show --name $CdnEndpointName --profile-name $CdnProfileName --resource-group $ResourceGroup 2>$null
if ($LASTEXITCODE -ne 0) {
    az cdn endpoint create `
        --name $CdnEndpointName `
        --profile-name $CdnProfileName `
        --resource-group $ResourceGroup `
        --origin $originHost `
        --origin-host-header $originHost `
        --enable-compression true `
        --query-string-caching-behavior UseQueryString
    
    Write-Host "✓ CDN Endpoint creado: $CdnEndpointName" -ForegroundColor Green
} else {
    Write-Host "✓ CDN Endpoint ya existe: $CdnEndpointName" -ForegroundColor Green
    
    # Purgar cache del CDN
    Write-Host "  Purgando cache del CDN..." -ForegroundColor Yellow
    az cdn endpoint purge `
        --name $CdnEndpointName `
        --profile-name $CdnProfileName `
        --resource-group $ResourceGroup `
        --content-paths "/*"
    
    Write-Host "✓ Cache purgado" -ForegroundColor Green
}

# Mostrar URLs
Write-Host ""
Write-Host "=====================================" -ForegroundColor Green
Write-Host "  ✓ DESPLIEGUE COMPLETADO" -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green
Write-Host ""
Write-Host "URLs de acceso:" -ForegroundColor Cyan
Write-Host ""
Write-Host "  Static Website:" -ForegroundColor Yellow
Write-Host "  $staticWebsiteUrl" -ForegroundColor White
Write-Host ""
Write-Host "  CDN Endpoint:" -ForegroundColor Yellow
Write-Host "  https://$CdnEndpointName.azureedge.net" -ForegroundColor White
Write-Host ""
Write-Host "Nota: El CDN puede tardar unos minutos en propagar el contenido globalmente." -ForegroundColor Gray
Write-Host ""
