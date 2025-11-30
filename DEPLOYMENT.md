# 🚀 Guía de Despliegue en Azure

Esta guía te ayudará a desplegar **Aire Madrid** en Azure Storage como sitio web estático con CDN.

## 📋 Pre-requisitos

### 1. Azure CLI

Descarga e instala Azure CLI desde:
- **Windows**: https://aka.ms/installazurecliwindows

Verifica la instalación:
```powershell
az --version
```

### 2. Cuenta de Azure

Necesitas una suscripción activa de Azure. Si no tienes una, puedes crear una cuenta gratuita:
- https://azure.microsoft.com/free/

---

## 🎯 Opción 1: Despliegue Automatizado (Recomendado)

El script `deploy-azure.ps1` automatiza todo el proceso.

### Paso 1: Autenticarse en Azure

```powershell
az login
```

### Paso 2: Ejecutar el script de despliegue

```powershell
.\deploy-azure.ps1
```

El script te pedirá confirmación y luego:
1. ✅ Construirá la aplicación
2. ✅ Creará el Resource Group
3. ✅ Creará la Storage Account
4. ✅ Habilitará Static Website hosting
5. ✅ Subirá los archivos
6. ✅ Configurará el CDN
7. ✅ Mostrará las URLs de acceso

### Personalizar el despliegue

Puedes personalizar los nombres de recursos:

```powershell
.\deploy-azure.ps1 `
    -ResourceGroup "mi-grupo" `
    -StorageAccount "mistorageaccount" `
    -Location "spaincentral" `
    -CdnProfileName "mi-cdn-profile" `
    -CdnEndpointName "mi-endpoint"
```

**Nota importante**: El nombre de la Storage Account debe ser:
- Único globalmente en Azure
- Entre 3-24 caracteres
- Solo letras minúsculas y números (sin guiones, espacios, etc.)

---

## ⚙️ Opción 2: Despliegue Manual

Si prefieres hacerlo paso a paso manualmente:

### Paso 1: Build de la aplicación

```powershell
cd frontend
npm install
npm run build
cd ..
```

### Paso 2: Crear Resource Group

```powershell
az group create --name rg-airemadrid --location westeurope
```

### Paso 3: Crear Storage Account

```powershell
az storage account create `
    --name stairemadrid `
    --resource-group rg-airemadrid `
    --location westeurope `
    --sku Standard_LRS `
    --kind StorageV2 `
    --allow-blob-public-access true
```

### Paso 4: Habilitar Static Website

```powershell
az storage blob service-properties update `
    --account-name stairemadrid `
    --static-website `
    --404-document index.html `
    --index-document index.html
```

### Paso 5: Subir archivos

```powershell
az storage blob upload-batch `
    --account-name stairemadrid `
    --source "frontend/dist" `
    --destination '$web' `
    --overwrite
```

### Paso 6: Crear CDN Profile

```powershell
az cdn profile create `
    --name cdn-airemadrid `
    --resource-group rg-airemadrid `
    --sku Standard_Microsoft `
    --location westeurope
```

### Paso 7: Obtener el Static Website URL

```powershell
az storage account show `
    --name stairemadrid `
    --resource-group rg-airemadrid `
    --query "primaryEndpoints.web" -o tsv
```

Guarda esta URL, la necesitarás en el siguiente paso.

### Paso 8: Crear CDN Endpoint

Reemplaza `<STATIC_WEBSITE_HOST>` con el host del paso anterior (sin https:// y sin /)

```powershell
az cdn endpoint create `
    --name airemadrid `
    --profile-name cdn-airemadrid `
    --resource-group rg-airemadrid `
    --origin <STATIC_WEBSITE_HOST> `
    --origin-host-header <STATIC_WEBSITE_HOST> `
    --enable-compression true `
    --query-string-caching-behavior UseQueryString
```

---

## 🔄 Actualizar el Sitio Web

Cuando hagas cambios en el código:

### Con el script automatizado:

```powershell
.\deploy-azure.ps1
```

El script detectará que los recursos ya existen, solo reconstruirá y subirá los archivos actualizados, y purgará el cache del CDN.

### Manualmente:

```powershell
# 1. Rebuild
cd frontend
npm run build
cd ..

# 2. Subir archivos
az storage blob upload-batch `
    --account-name stairemadrid `
    --source "frontend/dist" `
    --destination '$web' `
    --overwrite

# 3. Purgar cache del CDN
az cdn endpoint purge `
    --name airemadrid `
    --profile-name cdn-airemadrid `
    --resource-group rg-airemadrid `
    --content-paths "/*"
```

---

## 🌐 URLs de Acceso

Después del despliegue tendrás dos URLs:

1. **Static Website URL** (directa a storage):
   ```
   https://<storage-account>.z6.web.core.windows.net/
   ```

2. **CDN URL** (recomendada para producción):
   ```
   https://<cdn-endpoint>.azureedge.net/
   ```

La URL del CDN ofrece:
- 🚀 Menor latencia global
- 💾 Caching en edge locations
- 🔒 HTTPS por defecto
- 📈 Mejor rendimiento

---

## 🔧 Configurar Dominio Personalizado (Opcional)

Si quieres usar tu propio dominio (ej: `airemadrid.com`):

### Paso 1: Agregar dominio personalizado al CDN Endpoint

```powershell
az cdn custom-domain create `
    --endpoint-name airemadrid `
    --profile-name cdn-airemadrid `
    --resource-group rg-airemadrid `
    --name mi-dominio `
    --hostname airemadrid.com
```

### Paso 2: Configurar DNS

En tu proveedor de DNS, crea un registro CNAME:

```
CNAME: www.airemadrid.com -> airemadrid.azureedge.net
```

### Paso 3: Habilitar HTTPS

```powershell
az cdn custom-domain enable-https `
    --endpoint-name airemadrid `
    --profile-name cdn-airemadrid `
    --resource-group rg-airemadrid `
    --name mi-dominio
```

---

## 💰 Costos Estimados

**Azure Storage** (Static Website):
- ~$0.02 USD por GB almacenado/mes
- ~$0.004 USD por 10,000 operaciones de lectura

**Azure CDN** (Standard Microsoft):
- Primeros 10 TB: ~$0.081 USD por GB transferido
- Incluye: caching, compresión, HTTPS

**Estimación para un sitio pequeño-mediano**:
- ~$5-20 USD/mes dependiendo del tráfico

---

## 🧹 Eliminar Recursos

Si necesitas eliminar todo:

```powershell
az group delete --name rg-airemadrid --yes
```

**⚠️ Advertencia**: Esto eliminará TODOS los recursos del grupo (storage, CDN, etc.)

---

## 🐛 Solución de Problemas

### Error: "Storage account name not available"

El nombre ya está en uso. Elige otro nombre único globalmente.

### Error: "CORS errors" en la aplicación

Asegúrate de que el SAS token en `.env` esté actualizado y configurado correctamente.

### La aplicación no carga después del despliegue

1. Verifica que los archivos se subieron correctamente:
   ```powershell
   az storage blob list --account-name stairemadrid --container-name '$web' --output table
   ```

2. Verifica que el CDN esté funcionando (puede tardar 5-10 minutos en propagarse)

3. Purga el cache del CDN:
   ```powershell
   az cdn endpoint purge --name airemadrid --profile-name cdn-airemadrid --resource-group rg-airemadrid --content-paths "/*"
   ```

### Las rutas de React no funcionan (404)

Verifica que configuraste `--404-document index.html` al habilitar el static website. Esto permite que React Router maneje las rutas.

---

## 📚 Recursos Adicionales

- [Azure Static Website Hosting](https://docs.microsoft.com/azure/storage/blobs/storage-blob-static-website)
- [Azure CDN Documentation](https://docs.microsoft.com/azure/cdn/)
- [Azure CLI Reference](https://docs.microsoft.com/cli/azure/)

---

¿Preguntas? Consulta el [README.md](README.md) principal del proyecto.
