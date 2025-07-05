# 📚 Ebook Landing Page

Este proyecto es una landing page moderna, ligera e interactiva diseñada para la venta de ebooks digitales. Ha sido construida con un enfoque en el rendimiento, la experiencia de usuario y la automatización de procesos clave como la captura de leads y la comunicación por correo electrónico.

## ✨ Características

*   **Diseño Atractivo y Responsivo:** Interfaz de usuario limpia y adaptable a diferentes tamaños de pantalla, construida con Tailwind CSS.
*   **Animaciones Fluidas:** Transiciones y efectos visuales sutiles implementados con GSAP para una experiencia de usuario mejorada.
*   **Galería de Ebooks:** Página principal que muestra una colección de ebooks con sus portadas y descripciones.
*   **Páginas de Detalle de Ebook:** Cada libro tiene su propia página dedicada con información completa y un fragmento de muestra.
*   **Formulario de Intención de Compra:** Un formulario interactivo (desarrollado con React) para que los usuarios expresen su interés en un ebook.
*   **Integración con Google Sheets:** Los datos de los formularios se guardan automáticamente en una hoja de cálculo de Google para la gestión de leads.
*   **Envío de Correos Automáticos:** Utiliza EmailJS para enviar correos electrónicos personalizados con instrucciones de pago a los usuarios tras el envío del formulario.
*   **Optimizado para Rendimiento:** Construido con Astro para generar un sitio estático ultrarrápido y eficiente.

## 🚀 Tecnologías Utilizadas

*   **Framework:** [Astro](https://astro.build/) (con integración de React)
*   **Estilizado:** [Tailwind CSS](https://tailwindcss.com/)
*   **Animaciones:** [GSAP](https://greensock.com/gsap/)
*   **Gestión de Leads:** [Google Apps Script](https://developers.google.com/apps-script) & [Google Sheets](https://docs.google.com/spreadsheets/)
*   **Envío de Emails:** [EmailJS](https://www.emailjs.com/)
*   **Lenguajes:** HTML, CSS, JavaScript (React), Astro

## ⚙️ Cómo Empezar

Sigue estos pasos para configurar y ejecutar el proyecto en tu máquina local.

### Prerrequisitos

Asegúrate de tener instalado [Node.js](https://nodejs.org/) (se recomienda la versión LTS) y [npm](https://www.npmjs.com/).

### Instalación

1.  Clona este repositorio (o descarga el proyecto si te lo proporcionaron):
    ```bash
    git clone <URL_DEL_REPOSITORIO>
    cd ebook-landing
    ```

2.  Instala las dependencias del proyecto:
    ```bash
    npm install
    ```

### Ejecutar en Desarrollo

Para iniciar el servidor de desarrollo de Astro:

```bash
npm run dev
```

Esto iniciará el servidor en `http://localhost:4321` (o un puerto disponible).

### Construir para Producción

Para generar la versión estática optimizada del sitio (los archivos se guardarán en la carpeta `dist/`):

```bash
npm run build
```

### Previsualizar la Versión de Producción

Para previsualizar el sitio construido localmente:

```bash
npm run preview
```

## 🔗 Integraciones Clave

Este proyecto utiliza servicios externos para la gestión de leads y el envío de correos electrónicos. A continuación, se detalla cómo configurarlos.

### Google Sheets (Captura de Leads)

Los datos del formulario de compra se envían a una hoja de cálculo de Google a través de un Google Apps Script.

**Pasos de Configuración:**

1.  **Crear una Hoja de Cálculo:**
    *   Ve a [sheets.new](https://sheets.new).
    *   Nombra la hoja (ej. "Pedidos Ebooks").
    *   En la primera fila, crea las siguientes cabeceras (exactamente así, una por columna):
        `Fecha`, `Nombre`, `Email`, `Pais`, `Libro`

2.  **Configurar Google Apps Script:**
    *   En tu hoja de cálculo, ve a `Extensiones` > `Apps Script`.
    *   Borra cualquier código existente y pega el siguiente script:

    ```javascript
    function doPost(e) {
      try {
        const data = JSON.parse(e.postData.contents);
        if (!data.nombre || !data.email || !data.pais || !data.libro) {
          return ContentService.createTextOutput(
            JSON.stringify({ result: "error", message: "Faltan datos en el formulario." })
          ).setMimeType(ContentService.MimeType.JSON);
        }
        const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
        const newRow = [
          new Date(),
          data.nombre,
          data.email,
          data.pais,
          data.libro
        ];
        sheet.appendRow(newRow);
        return ContentService.createTextOutput(
          JSON.stringify({ result: "success", message: "Datos recibidos correctamente." })
        ).setMimeType(ContentService.MimeType.JSON);
      } catch (error) {
        return ContentService.createTextOutput(
          JSON.stringify({ result: "error", message: error.toString() })
        ).setMimeType(ContentService.MimeType.JSON);
      }
    }
    ```

3.  **Desplegar el Script como Aplicación Web:**
    *   Guarda el script.
    *   Haz clic en **"Implementar"** > **"Nueva implementación"**.
    *   En "Seleccionar tipo" (icono de engranaje), elige **"Aplicación web"**.
    *   Configura:
        *   **Ejecutar como:** "Yo (tu email)"
        *   **Quién tiene acceso:** **"Cualquier persona"**
    *   Haz clic en **"Implementar"** y autoriza los permisos.
    *   **Copia la URL de la aplicación web** que se te proporcionará. Esta URL ya está configurada en el componente `src/components/FormularioCompra.jsx` de este proyecto.

### EmailJS (Envío de Correos Automáticos)

El proyecto utiliza EmailJS para enviar correos electrónicos personalizados a los usuarios.

**Pasos de Configuración:**

1.  **Crear una Cuenta en EmailJS:**
    *   Regístrate en [https://www.emailjs.com/](https://www.emailjs.com/).

2.  **Conectar un Servicio de Email:**
    *   En el panel de EmailJS, ve a **"Email Services"** > **"Add New Service"**.
    *   Selecciona tu proveedor (ej. Gmail) y sigue las instrucciones. Anota tu **SERVICE ID**.

3.  **Crear una Plantilla de Correo:**
    *   Ve a **"Email Templates"** > **"Create New Template"**.
    *   Diseña el contenido de tu correo. Asegúrate de usar variables como `{{to_name}}`, `{{to_email}}`, `{{libro_titulo}}` para personalizar el mensaje.
    *   En la pestaña **Settings**, configura "To Email" como `{{to_email}}`.
    *   Guarda la plantilla. Anota tu **TEMPLATE ID**.

4.  **Obtener tu Public Key:**
    *   En el panel de EmailJS, ve a **"Account"**. Tu **PUBLIC KEY** estará allí. Anótala.

**Configuración en el Proyecto:**

El componente `src/components/FormularioCompra.jsx` ya está configurado con los IDs y la Public Key proporcionados durante el desarrollo. Si necesitas cambiarlos, busca las siguientes líneas en el archivo:

*   `emailjs.init("TU_PUBLIC_KEY");` (en el `useEffect`)
*   `await emailjs.send("TU_SERVICE_ID", "TU_TEMPLATE_ID", templateParams);` (en la función `handleSubmit`)

Reemplaza `TU_PUBLIC_KEY`, `TU_SERVICE_ID` y `TU_TEMPLATE_ID` con los tuyos si es necesario.