# 🌤️ Aire Madrid

<div align="center">

**Sistema de Monitorización de Calidad del Aire y Polen en la Comunidad de Madrid**

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4.10-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Python](https://img.shields.io/badge/Python-3.x-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org/)
[![Azure](https://img.shields.io/badge/Azure-Table_Storage-0078D4?style=for-the-badge&logo=microsoft-azure&logoColor=white)](https://azure.microsoft.com/)

[Características](#-características) • [Tecnologías](#️-tecnologías) • [Instalación](#-instalación) • [Uso](#-uso) • [Estructura](#-estructura-del-proyecto) • [Equipo](#-equipo)

</div>

---

## 📋 Descripción

**Aire Madrid** es una aplicación web que permite a los usuarios monitorizar en tiempo real la calidad del aire y los niveles de polen en la Comunidad de Madrid. Los usuarios pueden suscribirse para recibir alertas personalizadas por correo electrónico cuando se detecten niveles elevados en las zonas y contaminantes de su interés.

### ✨ Características

- 🔔 **Alertas Personalizadas**: Suscripción a notificaciones por email basadas en ubicación y preferencias
- 🗺️ **Múltiples Municipios**: Selección de múltiples zonas de la Comunidad de Madrid
- 🌸 **Monitorización de Polen**: Seguimiento de diferentes tipos de polen (gramíneas, olivo, plátano, etc.)
- 💨 **Calidad del Aire**: Medición de contaminantes (PM2.5, Ozono, NO₂, etc.)
- 📧 **Correos HTML Profesionales**: Emails con diseño responsive y gradientes modernos
- 🎨 **Interfaz Moderna**: UI con glassmorphism, animaciones suaves y dark mode
- 🔒 **Privacidad**: Modal de consentimiento RGPD y gestión transparente de datos

---

## 🛠️ Tecnologías

### Frontend
- **React 18.3** - Framework UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación SPA
- **Azure Data Tables Client** - Conexión con Azure Table Storage

### Backend
- **Python 3.x** - Scripts ETL
- **Azure Table Storage** - Base de datos NoSQL
- **Azure Logic Apps** - Envío de emails automatizado
- **Requests** - HTTP calls a APIs externas

### Datos
- **API Datos Abiertos CAM** - Datos de calidad del aire y polen
- **Azure SAS Tokens** - Autenticación segura

---

## 🚀 Instalación

### Prerrequisitos

```bash
# Node.js 18+ y npm
node --version
npm --version

# Python 3.x
python --version
```

### 1. Clonar el Repositorio

```bash
git clone https://github.com/alonsomoros/demo_airqualitymad.git
cd demo_airqualitymad
```

### 2. Configurar Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto:

```env
# Azure Storage
AZURE_STORAGE_ACCESS_KEY=your_storage_access_key_here

# Azure Table SAS URL
VITE_AZURE_TABLE_SAS_URL=your_sas_url_here
```

### 3. Instalar Dependencias Python

```bash
pip install -r requirements.txt
```

### 4. Instalar Dependencias del Frontend

```bash
cd frontend
npm install
```

---

## 💻 Uso

### Ejecutar el Frontend

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Ejecutar el Script de Ingesta de Datos

```bash
python fetch_data.py
```

Este script:
1. Obtiene datos de calidad del aire de la API de la Comunidad de Madrid
2. Obtiene datos de polen
3. Transforma y filtra los datos (último mes)
4. Los guarda en Azure Table Storage

### Generar SAS Token

```bash
python generate_sas.py
```

Genera un nuevo SAS token para acceso a Azure Table Storage (válido por 1 año).

---

## 📁 Estructura del Proyecto

```
demo_airqualitymad/
├── frontend/                    # Aplicación React
│   ├── src/
│   │   ├── components/         # Componentes reutilizables
│   │   │   ├── Modal.jsx       # Modal genérico
│   │   │   └── Toast.jsx       # Notificaciones toast
│   │   ├── hooks/              # Custom hooks
│   │   │   └── useToast.js     # Hook para notificaciones
│   │   ├── pages/              # Páginas de la aplicación
│   │   │   ├── Home.jsx        # Página principal
│   │   │   ├── Subscribe.jsx   # Formulario de suscripción (5 pasos)
│   │   │   ├── Unsubscribe.jsx # Cancelar suscripción
│   │   │   └── MySubscriptions.jsx # Ver alertas actuales
│   │   ├── services/           # Servicios API
│   │   │   └── emailService.js # Lógica de envío de emails
│   │   ├── data/               # Constantes y datos estáticos
│   │   │   └── constants.js    # Municipios, polen, contaminantes
│   │   ├── App.jsx             # Componente raíz con routing
│   │   └── index.css           # Estilos globales
│   ├── package.json
│   └── vite.config.js
├── fetch_data.py               # Script ETL principal
├── generate_sas.py             # Generador de SAS tokens
├── requirements.txt            # Dependencias Python
├── email_1.json               # Email de prueba - Nivel Medio
├── email_2.json               # Email de prueba - Nivel Alto
├── email_3.json               # Email de prueba - Nivel Bajo
└── README.md
```

---

## 🎯 Flujo de Usuario

### Suscripción

1. **Paso 1**: Introducir email
2. **Paso 2**: Seleccionar municipios (con buscador)
3. **Paso 3**: Seleccionar tipos de polen (opcional)
4. **Paso 4**: Seleccionar contaminantes del aire (opcional)
5. **Paso 5**: Confirmación + Opción de enviar email de prueba

### Notificaciones

Los usuarios reciben 3 tipos de emails:

- ✅ **Email de Confirmación**: Al suscribirse (con resumen de preferencias)
- 👋 **Email de Cancelación**: Al darse de baja
- ⚠️ **Email de Alerta**: Cuando se detectan niveles elevados (incluye datos de aire y polen)

---

## 🎨 Diseño

### Paleta de Colores

```css
--bg-primary: #0f172a (Dark Blue)
--accent-primary: #667eea (Purple)
--accent-secondary: #764ba2 (Deep Purple)
```

### Características Visuales

- **Glassmorphism**: Tarjetas con efecto cristal
- **Gradientes**: Fondos y botones con gradientes vibrantes
- **Animaciones**: Transiciones suaves y micro-animaciones
- **Toast Personalizados**: Notificaciones con gradientes según tipo (success/error/info/warning)
- **Dark Mode**: Diseño optimizado para modo oscuro

---

## 🔧 Configuración Azure

### Azure Table Storage

Tablas necesarias:
- `userConfig` - Almacena configuraciones de usuarios
- `airQuality` - Datos de calidad del aire
- `pollenData` - Datos de polen

### Azure Logic App

Endpoint configurado para recibir peticiones HTTP y enviar emails con HTML personalizado.

**Formato del payload**:
```json
{
  "email": "usuario@ejemplo.com",
  "html_content": "<html>...</html>"
}
```

---

## 📧 Emails de Prueba

El proyecto incluye 3 emails de prueba pre-generados en formato JSON:

- `email_1.json` - Alerta Nivel **Medio** (PM2.5)
- `email_2.json` - Alerta Nivel **Alto** (Ozono)
- `email_3.json` - Alerta Nivel **Bajo** (NO₂)

### Probar con cURL

```bash
curl -X POST "https://prod-03.spaincentral.logic.azure.com:443/workflows/.../invoke..." \
  -H "Content-Type: application/json" \
  -d @email_1.json
```

---

## 👥 Equipo

<table>
  <tr>
    <td align="center">
      <a href="https://www.linkedin.com/in/alonso-moros-villalba-301904275/">
        <img src="https://img.shields.io/badge/LinkedIn-Alonso_Moros-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn Alonso"/>
      </a>
      <br />
      <a href="https://github.com/alonsomoros">
        <img src="https://img.shields.io/badge/GitHub-alonsomoros-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Alonso"/>
      </a>
    </td>
    <td align="center">
      <a href="https://www.linkedin.com/in/juanestebanmateos/">
        <img src="https://img.shields.io/badge/LinkedIn-Juan_Esteban-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn Juan"/>
      </a>
    </td>
  </tr>
</table>

---

## 📄 Licencia

© 2025 Aire Madrid Project. Todos los derechos reservados.

---

<div align="center">

**[⬆ Volver arriba](#-aire-madrid)**

Hecho con ❤️ para la Comunidad de Madrid

</div>
