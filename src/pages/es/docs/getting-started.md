---
layout: ../../../layouts/DocLayout.astro
title: "Primeros pasos"
description: "Instala Mobile SSH, verifica identidades, configura bastiones y claves y guarda servidores, credenciales y ajustes en copias de seguridad."
---

# Primeros pasos

Mobile SSH es un cliente SSH para Android e iOS para conectarte a tus propios servidores Linux, Unix, de red, IoT o de desarrollo. Tú proporcionas la dirección del servidor y las credenciales; la app abre una terminal SSH interactiva.

## Requisitos

- Android 8.0 o más reciente, o iOS 16 o más reciente (iPhone o iPad).
- Acceso de red desde el dispositivo a tu servidor SSH.
- Nombre de host o dirección IP del servidor SSH, puerto, nombre de usuario y una contraseña o clave privada.
- Para transferir archivos locales, elige carpetas o archivos con el selector del sistema. Ninguna plataforma necesita acceso general al almacenamiento.

## Instalar la app

- **Android:** instala Mobile SSH desde Google Play con el enlace de la página de inicio. La disponibilidad depende del canal de publicación. Si participas en una prueba cerrada, abre el enlace de inscripción en un navegador y únete con la cuenta de Google que usas en Play.
- **iOS:** la app de iOS se distribuye como beta pública en TestFlight. Instala TestFlight de Apple y abre el enlace de invitación a Mobile SSH de la página de inicio del sitio para instalarla y recibir actualizaciones.

## Conectarse a un servidor

1. Abre Mobile SSH.
2. Toca **+ Add Session** y busca un servidor guardado, o añade uno nuevo desde esa pantalla.
3. Introduce el host, el puerto, el nombre de usuario y los datos de autenticación si añades un servidor nuevo.
4. Toca el servidor para abrir una sesión de terminal.
5. Usa **Active Sessions** en la pantalla de inicio para volver a las sesiones que siguen en ejecución.

El puerto SSH predeterminado es `22`. Si tu servidor usa otro puerto, indícalo en el perfil del servidor.

## Verificar identidades de servidores

Ambas apps comprueban la identidad SSH antes de enviar credenciales. Las claves cambiadas detienen la conexión, también con direcciones alternativas y bastiones.

- **Android:** **Aceptar automáticamente nuevas identidades SSH** viene activado. Guarda la primera clave sin certificado y exige coincidencia después. Desactívalo en **Ajustes → General → Seguridad** para comparar cada nueva huella SHA-256 con el administrador antes de aceptar y reconectar.
- **iOS** — Las claves nuevas sin certificado se guardan por defecto. Para comprobar la huella antes, desactiva **Ajustes → Seguridad → Confiar automáticamente en servidores nuevos**.

Ambas plataformas importan autoridades de certificación de hosts y revocaciones de claves de host de OpenSSH con alcance limitado. iOS admite certificados de host Ed25519/ECDSA y un nombre de host explícito para el certificado al conectar por IP. La confianza SSH permanece en cada dispositivo y se excluye de las copias. En iOS, usa **Ajustes → Identidades de servidores → Importar claves revocadas** para entradas OpenSSH `@revoked` Ed25519/ECDSA con ámbitos definidos. Las claves revocadas se bloquean en conexiones nuevas y reconexiones, incluidas las que antes eran de confianza; importar una revocación no cierra conexiones existentes. No elimines una clave cambiada o revocada sin comprobar por qué se bloqueó.

## Elegir un transporte

Al añadir o editar un servidor, el selector **Transport** decide cómo se conecta Mobile SSH:

- **SSH** — una conexión SSH estándar (la opción predeterminada).
- **Eternal Terminal** — una sesión resiliente que sobrevive a los cortes de red, al modo de suspensión y a los cambios de IP. Si el host no tiene `etserver`, Mobile SSH puede instalarte uno por SSH. Consulta la guía **Terminal** para más detalles.

Android ofrece además conexiones experimentales mediante proxy **Teleport**. Las rutas SSH con bastiones requieren SSH y no pueden combinarse con Eternal Terminal.

## Conexiones directas (Android)

**Ajustes → General → Conexiones directas**

Activa los terminales que necesites y abre uno desde la pantalla de inicio. Están desactivados por defecto. Salir del terminal o enviar la aplicación a segundo plano cierra la conexión. USB serie y USB HID requieren un teléfono compatible con el modo host USB.

- **USB serie / UART** (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Conecta un adaptador USB a serie con un cable de datos o un adaptador OTG. Elige el puerto y ajusta los baudios, los bits de datos, la paridad y los bits de parada según tu dispositivo. El valor inicial es `115200 8N1`. Permite el acceso USB cuando se te solicite.
- **Bluetooth serie (SPP)** — Primero vincula un dispositivo serie Bluetooth Classic en los ajustes de Bluetooth. Permite el acceso a dispositivos cercanos para ver los dispositivos Bluetooth vinculados.
- **Telnet** — Introduce el host y el puerto (`23` por defecto). Las credenciales SSH guardadas se mantienen aparte. **Telnet envía contraseñas y datos sin cifrar. Úsalo solo en una red de confianza.**

En ambas conexiones serie puedes asignar CR, LF o CRLF a Intro. Desactiva el eco local antes de escribir una contraseña.

### USB HID

**Ajustes → General → USB HID → Activar USB HID**

Muestra USB HID en la pantalla de inicio para ver y enviar informes del dispositivo. Las llaves de seguridad USB funcionan independientemente de este ajuste. Elige un dispositivo USB para ver sus informes HID en hexadecimal. Se excluyen los teclados, los ratones y las llaves de seguridad. Elige la interfaz, toca **Conectar** y permite el acceso USB.

Enviar solo aparece si la interfaz admite informes de salida. Introduce los bytes hexadecimales que indique el manual y el identificador del informe si el dispositivo lo usa.

## Guardar servidores

Los servidores guardados conservan el destino de conexión y la configuración opcional de túneles. Un servidor guardado puede incluir:

- Nombre de host o dirección IP.
- Puerto SSH.
- Nombre de usuario.
- Datos de contraseña o clave privada.
- Reglas opcionales de reenvío local de puertos.
- Direcciones adicionales opcionales para la misma máquina (ver más abajo).
- Bastiones guardados opcionales y **Adjuntar al conectar**: Auto, Nada, tmux, herdr o Zellij.

Usa servidores guardados para hosts a los que accedes con frecuencia. Si un servidor guardado apunta a un host distinto de tu sesión activa actual, Mobile SSH inicia una conexión nueva para el destino seleccionado.

### Varias direcciones (roaming entre LAN y VPN)

A menudo se puede llegar a la misma máquina en distintas direcciones según dónde te encuentres — una IP de Wi-Fi doméstica frente a una IP de VPN. Añade las direcciones alternativas en el cuadro de diálogo de edición del servidor, cada una con su propio puerto si es necesario. Al conectarte, Mobile SSH prueba las direcciones en orden hasta que una responde, y recuerda la dirección que funcionó por última vez para marcarla primero la próxima vez. Un cambio de red (por ejemplo, salir de la VPN) desencadena una reconexión inmediata a la dirección que ahora sea accesible, en lugar de esperar a que la ruta muerta agote el tiempo de espera.

### Servidores de salto

Guarda primero los bastiones y selecciónalos en orden en los ajustes del destino. Ambas plataformas admiten hasta ocho saltos SSH expandidos. Cada uno usa sus credenciales y verificación; el destino solo debe ser accesible desde el salto anterior. Servidores ausentes, ciclos o saltos fallidos detienen la ruta sin conexión directa silenciosa. Terminales, SFTP, reenvíos y funciones SSH compatibles usan la ruta guardada.

## Guardar credenciales

La pantalla **Credentials** almacena registros reutilizables de usuario/contraseña o usuario/clave privada. Las credenciales guardadas se pueden seleccionar en el cuadro de diálogo de configuración del servidor, para no volver a introducir los mismos datos de acceso en cada host.

Los registros de credenciales se almacenan localmente en el dispositivo — en iOS, los secretos se guardan en el Keychain del sistema. Protege el dispositivo con un bloqueo de pantalla si guardas contraseñas, frases de contraseña o claves privadas.

## Usar claves privadas

Mobile SSH admite claves privadas pegadas y la importación de claves mediante el selector de archivos del sistema. En Android la app admite claves Ed25519, ECDSA (P-256/384/521) y RSA; en iOS admite claves Ed25519 y ECDSA (P-256/384/521). DSA (`ssh-dss`) no es compatible en ninguna de las dos plataformas. Ambas plataformas pueden abrir una clave cifrada con frase de contraseña: introduce la frase en el campo de contraseña/frase.

Para usar una clave privada:

1. Abre **Credentials** o el cuadro de diálogo de edición del servidor.
2. Pega el texto de la clave privada o elige **Import from file**.
3. Introduce la frase de contraseña de la clave en el campo de contraseña/frase si la clave está cifrada.
4. Guarda la credencial o el servidor.

La importación de claves privadas usa el selector de archivos del sistema. Android e iOS rechazan archivos de claves de más de 64 KiB. Importar no da acceso al resto del almacenamiento; la transferencia de archivos tiene sus propias selecciones de carpetas y archivos.

Android admite **claves de seguridad FIDO2** por USB y NFC: registra una o importa su credencial OpenSSH y sigue las solicitudes de toque/PIN. La clave física sigue siendo necesaria tras exportar o restaurar. **Reenvío del agente SSH** se activa por servidor: las credenciales guardadas responden a solicitudes de firma, con aprobación opcional por uso. Actívalo solo para servidores en los que confíes para solicitar firmas. iOS no admite estas claves ni reenvío del agente.

## La pantalla de inicio

La pantalla de inicio está pensada para responder a «¿a qué puedo volver?», en lugar de abrir un formulario de conexión en blanco:

- **Continuar** lista las conexiones que están activas en este momento, con el número de paneles cuando una conexión tiene más de uno. Al tocar una fila vuelves a ella.
- **Sesiones de tmux** lista lo que se está ejecutando en tus servidores guardados. Se toma de una instantánea que la app ya había guardado, así que aparece al instante incluso sin red — cada fila indica la antigüedad de la instantánea, y al tocar una te conectas y te adjuntas a esa sesión. Las instantáneas se atenúan pasadas unas horas y se descartan al cabo de una semana.
- En iOS, **Recientes** está en **Nueva conexión**; elegir una entrada rellena el formulario.

El mosaico **VPN** de Android abre los clientes integrados; **Acerca de** está en Ajustes. La guía VPN forma parte de **Reenvío de puertos** en este sitio.

Si no hay nada activo ni nada en caché, la pantalla lo indica y te dirige a **Servers**.

## Nombrar y buscar servidores guardados

Un servidor guardado puede llevar un nombre — «NAS de casa», «Web de producción» — y la lista muestra ese nombre en lugar de la dirección. La dirección reaparece por sí sola siempre que el nombre resulte ambiguo: dos filas con el mismo nombre, o una búsqueda en curso, para que siempre puedas distinguir unas filas de otras.

Toca el campo de búsqueda en la página **Saved Servers** para filtrar. La búsqueda coincide con el nombre, el usuario, el host, el puerto, la credencial y cualquier dirección alternativa. La pantalla **+ Add Session** también se abre con búsqueda integrada, para que puedas encontrar y conectarte a un servidor guardado en un solo paso.

Los servidores se pueden archivar en carpetas. Una carpeta se contrae, recuerda que estaba contraída y se puede reordenar o renombrar; al eliminarla, sus servidores pasan a **Sin agrupar** en lugar de borrarse.

## Exportar parte de tu configuración

**Export selected…**, en las pantallas Servers y Credentials, convierte la lista en un selector con casillas, para que puedas entregar tres servidores sin exportarlo todo. Tocar la cabecera de una carpeta selecciona la carpeta entera. Las exportaciones se cifran si les das una frase de contraseña — sin ella, el archivo guarda contraseñas y claves privadas en texto plano, y la app te lo advierte antes de escribirlo.

Para una copia completa, elige **Exportar todo (copia de seguridad)** en Android o **Copia y restauración** en iOS. Las copias completas incluyen servidores, credenciales, ajustes, idioma, orden de multiplexores y perfiles VPN en ambas plataformas; Android no conserva los perfiles VPN administrados de iOS al volver a exportar una copia. Protege todo el archivo con una frase de contraseña.

Ambas apps leen el formato 2 y copias de inventario antiguas. Revisa la vista previa: **Combinar** aplica las secciones manteniendo elementos existentes; **Reemplazar** sustituye las secciones incluidas y restablece a sus valores predeterminados los ajustes omitidos dentro de una sección de ajustes. Las secciones ausentes no cambian. Se identifican los ajustes incompatibles; importarlos no añade esas funciones a la otra app. Importar no inicia VPN.

No se restauran identidades, sesiones activas, permisos del sistema ni acceso a carpetas. Verifica hosts y concede acceso local en el dispositivo nuevo. Versiones antiguas no leen el nuevo formato completo.

Las copias de seguridad de Android también excluyen las plantillas de instrucciones y sus borradores, los modelos descargados, los ajustes del servidor de voz, las credenciales de nube de VPN Setup y las cachés de Chat o de ejecuciones de instrucciones. Vuelve a configurarlos en un teléfono nuevo; una copia de seguridad no mueve ni elimina las programaciones ya instaladas en un servidor.

La configuración del modo de conexión lenta y de USB HID se queda en el dispositivo original y se excluye de las copias de Android.

## Sesiones activas

Con sesiones en ejecución, **Sesiones activas** muestra su número y abre la cuadrícula. En Android, una notificación persistente también enumera hosts activos y abre sus controles.

Volver a la pantalla de inicio no desconecta las sesiones SSH activas; cerrar paneles o finalizar la actividad de terminal sí las desconecta.

## Primeros ajustes útiles

Abre **Settings** desde la pantalla de inicio (tiene su propia página):

- Decide si tocar la terminal abre el teclado. Las plataformas tienen valores predeterminados opuestos: en Android solo aparece con el botón ⌨; en iOS aparece al tocar.
- Configura el **tamaño del texto**, la **fuente**, el **esquema de colores** y el tamaño del **historial** de la terminal, y elige un **tema** de la app (Sistema, Claro u Oscuro).
- Activa **Alertas de agentes** si ejecutas tareas largas en segundo plano (Claude Code, Codex, scripts de shell) y quieres saber cuándo el agente necesita tu intervención. La guía **Terminal** explica cómo los agentes comunican su estado.
- En Android, **Mantener sesiones en segundo plano** está activado por defecto, para que los shells y agentes sigan funcionando al descartar la app.
- Ambas plataformas tienen un interruptor de análisis de uso anónimo en Ajustes. Al desactivarlo se dejan de recopilar eventos nuevos.
- En iOS, **Dictado y sugerencias** está activado por defecto. Desactívalo y abre un panel nuevo si prefieres entrada directa sin dictado ni autocorrección.
- Las notificaciones remotas, los avisos de fin de comando y las lecturas remotas del portapapeles son opciones independientes que requieren activación. Activa solo las acciones remotas que quieras.
- En Android, **Asistente de voz**, **Plantillas de instrucciones** y **Navegador integrado** son opcionales y están desactivados por defecto. Voz tiene su propia página de Ajustes; los otros dos están en **General**.

## Asistente de voz en Android

El asistente de voz es experimental y está desactivado por defecto. Puede usar Gemma 4 en un teléfono compatible de 64 bits o un servicio de voz en tu propio servidor SSH con Linux.

1. Abre **Ajustes → Asistente de voz** y activa el asistente.
2. Para procesar la voz localmente, activa **Usar Gemma en este teléfono (sin servidor de voz)**, elige uno de los modelos ofrecidos y toca **Descargar**. También puedes elegir un servidor Linux de voz guardado y seguir la configuración del servicio; requiere Python 3.11–3.13, servicios de usuario de systemd y varios GB libres.
3. Inicia una conversación de voz para la terminal que quieras controlar. Elige **Mensajes** para grabar, revisar y enviar, o **En directo** para conversar sin usar las manos y recibir respuestas habladas. Una dirección de servidor de voz personalizada usa el modo En directo.
4. Revisa los comandos propuestos antes de confirmarlos. Gemma puede ejecutar una lista breve de comprobaciones de solo lectura sin confirmación; los demás comandos y las instrucciones dirigidas a Claude Code o Codex requieren tu confirmación o **Enviar**.

Con el terminal conectado, pide a Gemma que lea en voz alta la salida visible sin escribir en el panel. También puedes buscar una sesión o un socket de tmux diciendo parte de su nombre.

Gemma puede leer otra sesión de tmux o tu borrador. Si no pulsó Enter, comprueba el texto y el destino antes de tocar **Revisar y enviar** en el plazo de un minuto. Tras cinco minutos de inactividad, Gemma puede tardar un poco en volver a cargarse.

Los modelos para el teléfono descargan unos 2.6–3.7 GB de Hugging Face solo después de tocar Descargar. Las descargas en conexiones de uso medido requieren confirmación, y una descarga iniciada por Wi-Fi se pausa si la conexión pasa a ser de uso medido. Con Gemma, la voz permanece en el teléfono; la opción de servidor envía el audio al servicio de voz configurado. El permiso de micrófono se solicita al usar una función de voz. Si falta una voz de síntesis sin conexión, la app ofrece descargarla mediante el motor de voz del teléfono.

Si otra app toma el control del audio o los auriculares envían Detener, la conversación se pausa conservando el modo y el contexto. Usa **Continuar conversación** en la página Voz o en la notificación, o pulsa Reproducir en los auriculares. Una pausa causada por el audio de otra app termina cuando finaliza ese audio.

## iOS — Asistente de voz

Abre **Asistente de voz** desde el inicio o una terminal. Elige un servicio de voz SSH existente o **En este dispositivo**. Las respuestas locales requieren iOS 26 o posterior, Apple Intelligence activado, un idioma compatible y modelos descargados. La acción de Siri **Preguntar al asistente sin conexión** responde preguntas independientes.

Escribe o dicta y revisa antes de enviar. Compartir la terminal es opcional y de solo lectura. Las respuestas locales pueden tener en cuenta hasta seis intercambios completos.

En versiones con **Mostrar la salida del terminal**, usa **Leer en voz alta** para escuchar la pantalla compartida sin Apple Intelligence. Vuelve a abrir el asistente al reconectar.

## Plantillas de instrucciones en Android

Las plantillas de instrucciones son experimentales y están desactivadas por defecto. Programan ejecuciones de solo lectura de Claude Code o Codex en tu propio servidor. El servidor necesita Python 3.8 o posterior, cron y un agente de programación con la sesión iniciada.

1. Activa **Ajustes → General → Plantillas de instrucciones**.
2. Abre **Instrucciones** en Inicio o la opción de plantillas del menú de un servidor guardado.
3. Crea una plantilla con una instrucción, un servidor, una carpeta de proyecto y Claude Code o Codex. Elige una zona horaria y programa ejecuciones a diario, entre semana, en días seleccionados o cada 1–12 horas.
4. Guarda la plantilla y conéctate a su servidor para sincronizarla. Mobile SSH instala un pequeño auxiliar y una entrada de crontab; las programaciones se ejecutan en el servidor incluso con el teléfono desconectado.
5. Revisa la salida y el estado de cada ejecución, o elige **Ejecutar ahora**, **Pausar** o **Eliminar del servidor**.

Las plantillas y sus borradores se cifran en el teléfono y se excluyen de las copias de seguridad. Un modelo Gemma descargado puede ayudar a redactar y revisar una instrucción. Desactivar la función oculta sus controles y detiene la sincronización del teléfono; no detiene ni elimina las programaciones ya instaladas en un servidor. Páusalas o elimínalas primero en Plantillas de instrucciones.

## Complementos

Los complementos amplían Mobile SSH con flujos de trabajo adicionales. Abre **Plugins** desde la pantalla de inicio para:

- Explora el catálogo por categoría y busca plugins. En Android, separa los términos con espacios. El plugin debe coincidir con todos, aunque uno esté en el nombre y otro en la categoría.
- Instalar los que quieras — cada complemento se descarga bajo demanda y se verifica con una suma de comprobación SHA-256 en el almacenamiento privado de la app.
- Ejecutar desde esa misma pantalla los complementos instalados.

De forma predeterminada, los complementos se descargan de un catálogo público. Si mantienes el tuyo propio, puedes apuntar Mobile SSH a una fuente de catálogo personalizada o privada. Instala complementos solo de fuentes en las que confíes.

En Android, los complementos del catálogo muestran **Actualizar a** cuando hay una versión más reciente. Las actualizaciones usan el catálogo original, conservan los ajustes y los datos, y piden aprobación si necesitan acceso adicional. No instalan una versión anterior a la actual.

iOS comprueba la compatibilidad de los complementos antes de instalarlos o actualizarlos. VPN Setup no puede crear servidores en la nube en iOS.

## Idiomas

Mobile SSH usa el idioma del sistema por defecto. Ambas apps incluyen veinte idiomas: árabe, árabe egipcio, bengalí, chino simplificado y tradicional, inglés, francés, alemán, hindi, indonesio, japonés, maratí, pidgin nigeriano, portugués, ruso, español, tamil, telugu, turco y urdu.

Si quieres la app en un idioma distinto al del teléfono, **Settings → Language** incluye un selector con una opción de «Predeterminado del sistema». También puedes seguir cambiándolo desde **Ajustes → Sistema → Idiomas** en Android o **Ajustes → General → Idioma y región** en iOS.

## Nota de seguridad

Conecta solo a servidores fiables. Los datos permanecen en el dispositivo salvo que los exportes o compartas; Mobile SSH no ofrece almacén en la nube ni sincronización automática. Protege dispositivo y copias, verifica huellas desconocidas y revisa errores de clave cambiada antes de reconectar.
