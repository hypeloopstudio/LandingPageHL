# Solución de Problemas - Integración n8n

## Error: "Hubo un error. Por favor intenta de nuevo."

### 1. Verificar que el servidor se reinició

**Problema**: Las variables de entorno solo se cargan al iniciar el servidor.

**Solución**:
1. Detén el servidor (Ctrl+C en la terminal)
2. Reinicia con: `npm run dev`
3. Recarga la página en el navegador (F5 o Ctrl+R)

### 2. Verificar la URL del webhook

**Problema**: La URL puede estar incorrecta o el workflow no está activo.

**Solución**:
1. Abre la consola del navegador (F12 → Console)
2. Intenta enviar el formulario nuevamente
3. Busca el mensaje "Enviando datos a: [URL]"
4. Verifica que la URL sea: `https://hypeloop.app.n8n.cloud/webhook-test/contact-form`
5. Asegúrate de que el workflow en n8n esté **ACTIVO** (botón verde en la esquina superior derecha)

### 3. Verificar CORS (Cross-Origin Resource Sharing)

**Problema**: El navegador bloquea la petición por CORS.

**Síntomas**: Error en consola como "CORS policy" o "Access-Control-Allow-Origin"

**Solución**:
- Si usas n8n Cloud, normalmente no hay problemas de CORS
- Si usas una instancia propia de n8n, verifica la configuración de CORS
- Revisa los logs del workflow en n8n para ver si la petición llega

### 4. Verificar el workflow en n8n

**Pasos a verificar**:
1. El workflow debe estar **ACTIVO** (botón verde)
2. El webhook debe estar configurado como **POST**
3. El path debe ser correcto: `/webhook-test/contact-form`
4. El nodo de Google Sheets debe tener:
   - Credenciales configuradas
   - Document seleccionado: "Contactos"
   - Sheet seleccionado: "Contactos"
   - Mapping Column Mode: "Map Automatically"

### 5. Verificar las credenciales de Google Sheets

**Problema**: Las credenciales no están configuradas o expiraron.

**Solución**:
1. En el nodo de Google Sheets, verifica las credenciales
2. Si es necesario, crea nuevas credenciales
3. Asegúrate de dar permisos para leer y escribir en Google Sheets

### 6. Verificar la estructura de datos

**Problema**: Los datos no coinciden con las columnas del sheet.

**Solución**:
- Verifica que las columnas en Google Sheets sean exactamente:
  - `name`
  - `phone`
  - `message`
  - `serviceInterest`
  - `timestamp`

### 7. Probar el webhook directamente

Puedes probar el webhook usando curl o Postman:

```bash
curl -X POST https://hypeloop.app.n8n.cloud/webhook-test/contact-form \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test",
    "phone": "+56 9 1234 5678",
    "message": "Mensaje de prueba",
    "serviceInterest": "General",
    "timestamp": "2024-01-01T12:00:00.000Z"
  }'
```

Si esto funciona, el problema está en el frontend. Si no funciona, el problema está en n8n.

### 8. Revisar los logs en n8n

1. Ve a tu workflow en n8n
2. Haz clic en "Executions" (ejecuciones)
3. Revisa las ejecuciones recientes
4. Si hay errores, verás detalles específicos

### 9. Verificar la consola del navegador

1. Abre las herramientas de desarrollador (F12)
2. Ve a la pestaña "Console"
3. Intenta enviar el formulario
4. Busca mensajes de error en rojo
5. Los mensajes te dirán exactamente qué está fallando

## Errores Comunes y Soluciones

### Error 404 (Not Found)
- **Causa**: La URL del webhook es incorrecta o el workflow no está activo
- **Solución**: Verifica la URL y asegúrate de que el workflow esté activo

### Error 500 (Internal Server Error)
- **Causa**: Error en el workflow de n8n (probablemente en Google Sheets)
- **Solución**: Revisa los logs del workflow en n8n

### Error de red (Network Error)
- **Causa**: Problema de conexión o CORS
- **Solución**: Verifica tu conexión a internet y la configuración de CORS

### Timeout
- **Causa**: El workflow tarda demasiado en responder
- **Solución**: Optimiza el workflow o aumenta el timeout en n8n

## Contacto

Si después de seguir estos pasos el problema persiste, revisa:
1. Los logs del workflow en n8n
2. La consola del navegador
3. Los logs del servidor de desarrollo

