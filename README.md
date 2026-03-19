# DemoChat Edu

DemoChat Edu es una aplicación web estática pensada para enseñar cómo suele organizarse la interfaz de una app de mensajería moderna sin clonar WhatsApp ni conectarse a servicios reales.

## Qué incluye

- Lista de conversaciones con vista previa.
- Panel de mensajes con burbujas entrantes y salientes.
- Simulación local de estados de mensajes: enviado, entregado y leído.
- Búsqueda local de conversaciones.
- Cambio entre tema claro y oscuro.
- Respuesta automática simulada para apoyar demostraciones.

## Cómo ejecutarla

Como es una app estática, basta con abrir `index.html` en el navegador o levantar un servidor simple:

```bash
python3 -m http.server 8000
```

Después abre `http://localhost:8000`.

## Explicación de cómo se usa

### 1. Abrir la demo

Tienes dos opciones:

- Hacer doble clic sobre `index.html` para abrirla directamente en el navegador.
- O iniciar un servidor local con Python para verla como sitio web.

La segunda opción suele ser la más cómoda para una demostración.

### 2. Ver la estructura principal

La pantalla está dividida en dos áreas:

- **Columna izquierda:** muestra el nombre del proyecto, una breve explicación y la lista de conversaciones.
- **Panel derecho:** muestra la conversación activa y el cuadro para escribir mensajes.

Esto sirve para enseñar cómo muchas apps de mensajería separan la navegación de chats y el contenido de la conversación.

### 3. Buscar una conversación

En la parte superior de la lista de chats hay un campo llamado **Buscar**.

- Escribe el nombre de una conversación o parte del texto de su descripción.
- La lista se filtrará en tiempo real.
- Si no hay coincidencias, aparecerá un mensaje indicando que no se encontraron resultados.

Esto permite explicar una función básica de búsqueda local en el cliente.

### 4. Cambiar de conversación

Haz clic en cualquiera de los chats de la lista lateral.

Al hacerlo:

- Se actualizará el panel derecho con los mensajes de esa conversación.
- El chat seleccionado quedará resaltado.
- El contador de mensajes no leídos se pondrá en cero.

Esto es útil para mostrar cómo cambia el estado de la interfaz al seleccionar un canal o contacto.

### 5. Enviar un mensaje de demostración

Abajo del panel derecho hay un campo de texto y un botón **Enviar**.

Pasos:

1. Escribe un mensaje.
2. Pulsa **Enviar**.
3. El mensaje aparecerá inmediatamente como mensaje saliente.

Después de eso, la demo simula automáticamente el ciclo de estados del mensaje:

- **Enviado**
- **Entregado**
- **Leído**

Así puedes explicar cómo una aplicación de mensajería refleja el progreso de entrega de un mensaje en la interfaz.

### 6. Ver la respuesta automática

Unos segundos después de enviar tu mensaje, la aplicación agrega una respuesta automática simulada.

Eso no viene de internet ni de un servidor real. Solo es una lógica local incluida en `app.js` para ayudar durante la demostración.

Sirve para enseñar:

- cómo se agregan nuevos mensajes al hilo,
- cómo cambia la vista en tiempo real,
- y cómo podría integrarse después una lógica de backend o bot.

### 7. Cambiar entre tema claro y oscuro

En la parte superior derecha hay un botón llamado **Cambiar tema**.

Al pulsarlo:

- la interfaz alterna entre modo claro y modo oscuro,
- cambian los colores de fondo,
- y también el estilo visual de los paneles y burbujas.

Esto es útil para mostrar cómo una misma interfaz puede soportar diferentes temas visuales.

## Idea para presentar la demo

Si la van a usar en una exposición o reunión, una secuencia sencilla sería:

1. Abrir la aplicación.
2. Explicar la lista de chats y el panel de conversación.
3. Usar la búsqueda para localizar un chat.
4. Entrar a una conversación.
5. Escribir un mensaje de ejemplo.
6. Esperar a que cambie el estado del mensaje.
7. Mostrar la respuesta automática.
8. Cambiar el tema visual para enseñar personalización.

## Qué no hace esta demo

Para evitar mal uso, este proyecto **no** incluye:

- conexión con WhatsApp,
- autenticación de usuarios,
- cifrado real,
- envío de mensajes por red,
- clonación de branding o servicios externos,
- captura de contactos, sesiones o credenciales.

## Nota de seguridad

Este repositorio evita reproducir branding, autenticación, APIs, cifrado o integraciones de WhatsApp. El objetivo es únicamente educativo y de prototipado de interfaz.
