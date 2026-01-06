# Configuración de n8n para HypeLoop

Esta guía te ayudará a configurar n8n para recibir los datos del formulario de contacto y guardarlos en un spreadsheet (Google Sheets).

## ⚡ Configuración Rápida

Si ya tienes n8n configurado y solo necesitas saber qué columnas usar en Google Sheets:

**Con "Map Automatically" activado**, las columnas en Google Sheets deben llamarse exactamente:
```
name | phone | message | serviceInterest | timestamp
```

El formulario envía estos campos automáticamente, así que solo asegúrate de que los nombres de las columnas coincidan.

## Paso 1: Crear el Workflow en n8n

### 1.1 Crear un Webhook

1. Abre tu instancia de n8n
2. Crea un nuevo workflow
3. Agrega un nodo **Webhook** desde el panel izquierdo
4. Configura el webhook:
   - **HTTP Method**: `POST`
   - **Path**: `contact-form` (o el que prefieras)
   - **Response Mode**: `Respond When Last Node Finishes`

5. **⚠️ IMPORTANTE - Activar el workflow:**
   - Haz clic en el botón **"Active"** (Activo) en la esquina superior derecha del editor de n8n
   - El botón debe estar en verde/activado para que el webhook funcione
   - Si el workflow no está activo, verás el error: "The requested webhook is not registered"
   - Una vez activado, el webhook estará disponible permanentemente

6. **Copia la URL del webhook** que aparece en el nodo. Se verá algo como:
   ```
   https://hypeloop.app.n8n.cloud/webhook-test/contact-form
   ```
   
   💡 **Nota**: La URL incluye el path que configuraste. En este caso, el path es `/webhook-test/contact-form`, por lo que la URL completa es la que se muestra arriba.

### 1.2 Agregar nodo de Google Sheets

1. Agrega un nodo **Google Sheets** después del webhook
2. Conecta el webhook al nodo de Google Sheets
3. En el nodo de Google Sheets, selecciona la acción:
   - **Action**: `Append row in sheet` (esta es la opción que necesitas)
   - ⚠️ **NO uses** "Append or update row in sheet" a menos que quieras actualizar filas existentes

4. Configura el nodo de Google Sheets:
   - **Document**: 
     - ⚠️ **CRÍTICO**: Debes usar el **Spreadsheet ID**, NO el nombre
     - Obtén el ID de la URL de tu Google Sheet: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
     - Copia solo la parte del ID (la cadena larga entre `/d/` y `/edit`)
     - En n8n, si ves "From list", cámbialo a "Using ID" o ingresa el ID directamente
   - **Sheet**: 
     - Puedes usar "By Name" y escribir "Contactos" (esto sí puede ser el nombre)
     - O seleccionar desde el dropdown si está disponible
   - **Columns**: Define las columnas que quieres guardar. Puedes hacerlo de dos formas:
     
     **Opción A - Usando nombres de columnas (recomendado):**
     ```
     Timestamp | Nombre | Teléfono | Mensaje | Servicio de Interés
     ```
     
     **Opción B - Usando letras de columnas:**
     ```
     A | B | C | D | E
     ```

5. Mapea los datos del webhook a los valores de cada columna:
   - **Timestamp**: `{{ $json.timestamp }}`
   - **Nombre**: `{{ $json.name }}`
   - **Teléfono**: `{{ $json.phone }}`
   - **Mensaje**: `{{ $json.message }}`
   - **Servicio de Interés**: `{{ $json.serviceInterest }}`

   💡 **Tip**: Si usas nombres de columnas, asegúrate de que coincidan exactamente con los encabezados de tu Google Sheet (incluyendo mayúsculas y espacios).

### 1.4 Agregar nodo de respuesta (opcional pero recomendado)

1. Agrega un nodo **Respond to Webhook** al final
2. Configura la respuesta:
   - **Response Code**: `200`
   - **Response Body**: `{ "success": true }`

### 1.3 Configuración detallada del nodo "Append row in sheet"

Cuando selecciones **"Append row in sheet"**, verás campos como estos:

1. **Credential to connect with**: 
   - Selecciona o crea una credencial de Google Sheets

2. **Document**: 
   - ⚠️ **IMPORTANTE**: NO uses el nombre del spreadsheet aquí
   - Debes usar el **Spreadsheet ID** (ID del documento)
   - Para obtener el ID:
     1. Abre tu Google Sheet "Contactos"
     2. Mira la URL en el navegador: `https://docs.google.com/spreadsheets/d/SPREADSHEET_ID/edit`
     3. Copia el **SPREADSHEET_ID** (la parte larga entre `/d/` y `/edit`)
   - En el campo "Document", cambia de "From list" a "Using ID" o ingresa el ID directamente
   - Pega el Spreadsheet ID en el campo

3. **Sheet**: 
   - Selecciona la hoja desde el dropdown (ej: "Contactos")

4. **Mapping Column Mode**: 
   - **IMPORTANTE**: Si seleccionas **"Map Automatically"** (recomendado):
     - Los nombres de los campos que envía el formulario **DEBEN coincidir exactamente** con los nombres de las columnas en Google Sheets
     - El formulario envía estos campos:
       - `name`
       - `phone`
       - `message`
       - `serviceInterest`
       - `timestamp`
     - Por lo tanto, en Google Sheets, las columnas deben llamarse exactamente:
       - `name` (o `Nombre` si prefieres español)
       - `phone` (o `Teléfono`)
       - `message` (o `Mensaje`)
       - `serviceInterest` (o `Servicio de Interés`)
       - `timestamp` (o `Timestamp`)

   ⚠️ **Nota**: Con "Map Automatically", los nombres son case-sensitive y deben coincidir exactamente, incluyendo espacios y caracteres especiales.

   **Alternativa**: Si prefieres usar nombres en español o diferentes, puedes:
   - Cambiar el modo a "Define Below" y mapear manualmente, O
   - Usar un nodo "Edit Fields" antes del nodo de Google Sheets para renombrar los campos

## Paso 2: Configurar Google Sheets

1. Crea un nuevo Google Sheet o abre uno existente (ej: "Contactos")

2. **IMPORTANTE - Configuración de columnas según el modo de mapeo**:

   **Si usas "Map Automatically" en n8n** (recomendado):
   - En la primera fila (fila 1), agrega los encabezados **exactamente así**:
     ```
     name | phone | message | serviceInterest | timestamp
     ```
   - ⚠️ Los nombres deben coincidir exactamente (sin espacios extra, mismo case)

   **Si prefieres nombres en español**:
   - Opción A: Usa "Define Below" en n8n y mapea manualmente
   - Opción B: Usa un nodo "Edit Fields" antes de Google Sheets para renombrar:
     - `name` → `Nombre`
     - `phone` → `Teléfono`
     - `message` → `Mensaje`
     - `serviceInterest` → `Servicio de Interés`
     - `timestamp` → `Timestamp`
   - Luego en Google Sheets usa los nombres en español:
     ```
     Nombre | Teléfono | Mensaje | Servicio de Interés | Timestamp
     ```

3. **Obtén el Spreadsheet ID** (necesario para configurar n8n):
   - Abre tu Google Sheet "Contactos"
   - Mira la URL en el navegador
   - La URL se ve así: `https://docs.google.com/spreadsheets/d/1ABC123xyz456DEF789/edit`
   - El **Spreadsheet ID** es la parte `1ABC123xyz456DEF789` (entre `/d/` y `/edit`)
   - Copia este ID, lo necesitarás en n8n

4. **Formatea la columna de teléfono como texto** (para evitar errores):
   - Selecciona toda la columna "phone" (haz clic en la letra de la columna B)
   - Ve a **Formato → Número → Texto** (o **Format → Number → Plain text**)
   - Esto evitará que Google Sheets interprete los números como fórmulas
   - ⚠️ **Importante**: Haz esto ANTES de que n8n empiece a escribir datos, o los datos existentes seguirán mostrando error

5. Comparte el sheet con la cuenta de Google que uses en n8n:
   - Haz clic en "Compartir" en Google Sheets
   - Agrega el email de la cuenta de Google que configuraste en n8n
   - Dale permisos de "Editor" o "Lector y comentarista" (dependiendo de lo que necesites)

## Paso 3: Autenticación de Google Sheets en n8n

1. En el nodo de Google Sheets, haz clic en "Create New Credential"
2. Sigue las instrucciones para autenticarte con Google
3. Asegúrate de dar permisos para leer y escribir en Google Sheets

## Paso 4: Configurar la aplicación React

1. Copia el archivo `.env.example` a `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edita el archivo `.env` y agrega tu URL del webhook:
   ```
   VITE_N8N_WEBHOOK_URL=https://tu-instancia-n8n.com/webhook/contact-form
   ```

3. Reinicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```

## Paso 5: Probar la integración

1. **⚠️ CRÍTICO**: Asegúrate de que el workflow de n8n esté **ACTIVO**:
   - El botón "Active" debe estar en verde/activado en la esquina superior derecha
   - Si no está activo, el webhook no funcionará y verás el error: "The requested webhook is not registered"
   
2. Completa el formulario en tu página web

3. Verifica que los datos aparezcan en tu Google Sheet "Contactos"

4. Si hay errores, revisa:
   - Los logs del workflow en n8n (pestaña "Executions")
   - La consola del navegador (F12)
   - Que las credenciales de Google Sheets estén configuradas correctamente

## Estructura de datos enviados

El formulario envía los siguientes datos en formato JSON:

```json
{
  "name": "Nombre del usuario",
  "phone": "+56 9 0000 0000",
  "message": "Mensaje opcional",
  "serviceInterest": "General",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## Solución de problemas

### El formulario muestra error al enviar
- Verifica que la URL del webhook esté correcta en `.env`
- Asegúrate de que el workflow de n8n esté activo
- Revisa la consola del navegador para ver errores específicos

### Los datos no aparecen en Google Sheets
- Verifica que el Spreadsheet ID sea correcto
- Asegúrate de que la autenticación de Google esté configurada
- Revisa los logs del workflow en n8n para ver errores

### Error "#ERROR!" en la columna de teléfono
**Problema**: Google Sheets está interpretando el número de teléfono como una fórmula.

**Solución 1 - Formatear la columna en Google Sheets (Recomendado)**:
1. Selecciona toda la columna "phone" (haz clic en la letra de la columna B)
2. Ve a **Formato → Número → Texto** (o **Format → Number → Plain text**)
3. Esto hará que todos los valores se guarden como texto

**Solución 2 - Forzar formato de texto en n8n**:
1. Agrega un nodo **"Set"** o **"Edit Fields"** entre el Webhook y Google Sheets
2. En este nodo, formatea el teléfono como texto:
   - Campo: `phone`
   - Valor: `'{{ $json.phone }}'` (agrega un apóstrofe al inicio para forzar texto)
   - O usa: `=TEXT({{ $json.phone }}, "@")` si n8n lo soporta

**Solución 3 - Prefijar con apóstrofe en el formulario**:
Si prefieres, puedes modificar el código del formulario para enviar el teléfono con un prefijo, pero la Solución 1 es la más simple.

### Error de CORS
- Si estás usando n8n cloud, no deberías tener problemas de CORS
- Si usas una instancia propia, asegúrate de configurar CORS correctamente

## Alternativa: Usar otro spreadsheet

Si prefieres usar otro servicio de spreadsheet (como Airtable, Notion, etc.):

1. Reemplaza el nodo de Google Sheets con el nodo correspondiente
2. Configura la autenticación según el servicio
3. Mapea los campos de la misma manera

