---
layout: ../../../layouts/DocLayout.astro
title: "Solución de problemas"
description: "Soluciona problemas de conexión, identidad de servidores, claves de seguridad, terminal, archivos, VPN, copias de seguridad y escritorios remotos."
---

# Solución de problemas

Esta página cubre los problemas comunes de Mobile SSH y las primeras comprobaciones que conviene hacer antes de cambiar la configuración de SSH en el servidor.

## No se puede conectar

Comprueba:

- El dispositivo tiene acceso a la red.
- El nombre de host o la dirección IP del servidor es correcto.
- El puerto SSH es correcto, normalmente `22`.
- Un firewall, una VPN, la red del operador o la red Wi-Fi no están bloqueando el puerto.
- El servidor SSH está en ejecución y acepta conexiones desde la red que usas.

Si el mismo host funciona desde otro dispositivo, compara exactamente host, puerto, nombre de usuario, clave y ruta de red.

En Android, si SSH deja de intentar reconectarse tras un cambio de red o VPN, comprueba la conexión. Cambia de aplicación y vuelve a la terminal abierta en Mobile SSH para intentarlo de nuevo. Si el encabezado del panel ofrece reintentar, tócalo.

## La identidad del servidor requiere atención

Ambas plataformas comprueban la identidad SSH antes de enviar credenciales. En Android, **Ajustes → General → Seguridad → Aceptar automáticamente nuevas identidades SSH** está activado por defecto: guarda la primera clave sin certificado y exige que las siguientes coincidan. Desactívalo para revisar huellas nuevas antes de conectar.

**iOS** — Las claves nuevas sin certificado se guardan por defecto. Para comprobar la huella antes, desactiva **Ajustes → Seguridad → Confiar automáticamente en servidores nuevos**.

Compara la huella SHA-256 de una clave nueva o cambiada con tu administrador por un canal fiable. Un cambio puede indicar sustitución del servidor o un servidor inesperado; no elimines la identidad anterior sin verificarlo. Revisa las identidades en Ajustes. Ni las direcciones alternativas ni los bastiones evitan la comprobación.

Ambas plataformas importan autoridades de certificación de hosts y revocaciones de claves de host de OpenSSH con alcance limitado. Las autoridades desconocidas, los certificados caducados o inválidos y las claves revocadas siguen bloqueados incluso con la aceptación automática inicial activada. En iOS, **Ajustes → Identidades de servidores → Importar claves revocadas** acepta entradas OpenSSH `@revoked` Ed25519/ECDSA con ámbitos definidos. Las revocaciones anulan la confianza anterior en conexiones nuevas y reconexiones, pero no cierran las existentes. Las identidades y revocaciones se excluyen de las copias de seguridad. En iOS, verifica un servidor desconocido en la app principal antes de subir archivos mediante la extensión para compartir.

**iOS** · **Ajustes → Identidades de servidor** — Pegue entradas OpenSSH `@cert-authority` para autoridades de certificación Ed25519 o ECDSA. Todas las entradas deben ser válidas antes de importar alguna.

## No se puede conectar mediante un bastión

Revisa direcciones y credenciales de cada bastión y que el teléfono alcance el primero. Cada host posterior debe ser accesible desde el anterior. Los bastiones deben permitir reenvío TCP, respetando `permitopen`. La ruta debe usar SSH, no tener ciclos y expandirse a ocho saltos como máximo.

Un bastión eliminado o sin resolver no produce una conexión directa. Corrige la ruta y reconecta. En Android, el estado y el registro de inicio de sesión distinguen el salto fallido del servidor final.

## Error de autenticación

Comprueba:

- La ortografía del nombre de usuario.
- La contraseña o la frase de contraseña de la clave.
- Si el servidor permite el acceso por contraseña, por clave o ambos.
- Si la clave privada corresponde a una clave pública en el `authorized_keys` del usuario del servidor.
- Si el archivo de la clave se importó por completo, incluidas las líneas de cabecera y pie.

Para claves privadas cifradas, introduce la frase de contraseña en el campo de contraseña/frase.

En Android, `ssh` o `git` remoto necesita **Reenviar agente SSH** activado para ese servidor y permitido en el servidor. Solo se ofrecen claves guardadas utilizables. Una solicitud de Permitir/Denegar o de clave física puede pausar terminal, transferencias y túneles hasta 30 segundos; respóndela en la app o desde la notificación.

## Falló la importación de la clave privada

La importación de la clave privada usa el selector de archivos del sistema. Si la importación falla:

- Confirma que el archivo seleccionado sea una clave privada, no un archivo público `.pub`.
- Ábrelo en un editor de texto de confianza y comprueba que contiene el bloque completo de la clave.
- En Android e iOS, los archivos de claves importados no pueden superar 64 KiB; selecciona la clave, no un archivo comprimido u otro archivo ajeno.
- Prueba a pegar la clave manualmente en el campo de clave privada.
- Confirma que el tipo sea compatible: Ed25519, ECDSA (P-256/384/521) o RSA en Android; Ed25519 o ECDSA en iOS. DSA (`ssh-dss`) no funciona en ninguno, e iOS no admite RSA; genera una clave Ed25519 en su lugar.

## La clave de seguridad no responde en Android

Android admite credenciales CTAP2/FIDO2 `ed25519-sk` y `ecdsa-sk` por USB o NFC. Usa la misma clave física que creó el archivo importado. USB necesita modo host y permiso; activa NFC y mantén la clave contra el teléfono hasta terminar. Introduce el PIN cuando se solicite y toca la clave.

El servidor necesita OpenSSH 8.2 o posterior con el algoritmo `sk-*` elegido permitido. No se admiten claves solo U2F ni detección de credenciales residentes. El plazo de inicio puede agotarse mientras buscas la clave: tenla preparada. Para solicitudes en segundo plano, abre la notificación o vuelve a la app. iOS no admite autenticación con claves de seguridad físicas.

## La entrada del teclado se retrasa o cambia

Android envía directamente la entrada con autocorrección y predicciones desactivadas. En iOS, **Dictado y sugerencias** viene activado y admite voz y correcciones de la línea actual. Si altera inesperadamente el shell, desactívalo, revisa **Sugerencias del teclado** y abre un panel nuevo.

Usa la fila adicional para `ESC`, `TAB`, `CTRL`, flechas, `HOME`, `END`, `PGUP` y `PGDN`. Una red bloqueada también retrasa la entrada. La cabecera de Android muestra **sin respuesta** o **no enviado**; lo escrito al reconectar se descarta y no se reproduce en un shell nuevo. Espera la conexión, revisa el prompt y repite solo lo necesario.

Android y las versiones de prueba recientes de iOS descartan las pulsaciones pendientes al reconectar SSH. Actualiza tmux, Zellij o herdr antes de reintentar un cambio interrumpido.

## Chat es de solo lectura en Android

Comprueba que el servidor tenga Python 3.8 o posterior, selecciona la conversación de Claude Code o Codex que quieras e instala los hooks ofrecidos en Chat. Completa las autorizaciones de confianza del proveedor o la recarga/reanudación nativa necesarias para cargarlos. Un agente que ya está en ejecución puede no haber cargado los hooks recién instalados; Mobile SSH no lo reiniciará por ti.

## El desplazamiento de tmux no es el que esperas

Mobile SSH cambia el comportamiento del desplazamiento según el estado de la terminal. En tmux u otros programas de pantalla alternativa, los gestos de desplazamiento pueden enviar comandos del modo de copia de tmux en lugar de desplazar el historial local. Si el modo de ratón de tmux está activado, la app envía secuencias de escape de rueda del ratón.

Si el desplazamiento no funciona bien:

- Prueba a activar o desactivar el modo de ratón de tmux en el servidor remoto.
- Usa `PGUP` y `PGDN` de la fila de teclas extra.
- Toca dos veces el panel para pantalla completa antes de desplazar una salida densa.
- Desvincula y vuelve a vincular tmux si el tamaño de la terminal remota parece desactualizado.

En Android, llegar al final abandona automáticamente el modo copia tmux controlado por la app si se ve su indicador estándar. Diseños personalizados o divididos sin indicador pueden necesitar salida manual. Al cambiar de sesión, comprueba servidor, socket tmux y nombre de sesión en el gestor.

## La sesión se cae tras el bloqueo de pantalla

En Android, Mobile SSH usa keepalives, un servicio en primer plano, wake lock, Wi-Fi lock e intentos de reconexión para reducir las desconexiones. Las políticas de batería de Android aún pueden detener el trabajo en segundo plano.

Comprueba:

- Desactiva la optimización de batería para Mobile SSH si tu dispositivo detiene agresivamente las apps en segundo plano.
- Mantén el Wi-Fi o los datos móviles estables durante sesiones largas.
- Vuelve a abrir Mobile SSH y toca **Active Sessions** tras desbloquear.
- Comprueba que **Keep sessions running in background** esté activado en Settings si quieres que los shells sobrevivan a que descartes la app de recientes.
- Si el servidor desconectó la sesión SSH, reconéctate desde la pantalla de inicio — **Continuar** lista lo que sigue activo, y **Sesiones de tmux** lista lo que te espera en el servidor.

iOS suspende las apps en segundo plano, por lo que SSH no se mantiene indefinidamente al cambiar de app o bloquear. Hay una breve tolerancia para cambios rápidos. Elige tmux, Herdr o Zellij en **Adjuntar al conectar**, o usa **Eternal Terminal**, para retomar trabajo después de reconectar. El multiplexor debe seguir en ejecución en el servidor; Eternal Terminal no admite rutas con bastiones.

## La transferencia de archivos no explora los archivos del teléfono

Mobile SSH no pide ningún permiso de almacenamiento en Android. En su lugar, el panel local muestra una única carpeta que tú concedes con el selector de carpetas del sistema — si está vacío, usa **Pick folder** para elegir una. La concesión se mantiene, así que es un paso que se hace una sola vez.

Si los archivos remotos cargan pero los locales no, la conexión SSH está bien y simplemente todavía no has concedido ninguna carpeta.

En iOS, el panel local empieza en Documentos de la app. **Mi teléfono → Elegir carpeta local** permite recordar otra carpeta de Archivos. Si falta el proveedor o permiso, elígela de nuevo o cambia a la carpeta de la app. Sus descargas aparecen en **En mi iPhone**; las externas conservan la ubicación del proveedor. Los permisos de carpeta no se transfieren con las copias.

## Falló la subida o la descarga

Comprueba:

- La sesión SSH sigue conectada.
- El directorio remoto existe.
- El usuario remoto tiene permiso para leer o escribir en la ruta.
- El destino local admite escritura.
- Hay suficiente espacio libre en el dispositivo.
- La red es estable para transferencias grandes.

En Android, usa **Reanudar**, **Reintentar**, **Reiniciar** o **Reintentar todas** en la cola de transferencias tras solucionar la causa. Reanudar comprueba que el archivo parcial sigue coincidiendo; usa Reiniciar si no puede continuar de forma segura. El indicador de subida de la terminal muestra el estado de espera o bloqueo y ofrece **Detener**.

## Falló el reenvío de puertos

Comprueba:

- El puerto local está entre `1` y `65535`.
- El puerto local no está ya en uso.
- La cadena del túnel es `PORT` o `LOCAL:REMOTEHOST:REMOTE`.
- El host remoto y el puerto remoto son accesibles desde el servidor SSH.
- El servidor SSH permite el reenvío de TCP.

## La VPN o el proxy no transporta tráfico en Android

- Inicia el perfil deseado en **VPN** y autoriza Android. Una VPN de dispositivo sustituye la anterior; usa SOCKS5 local si debe seguir otra VPN.
- En SSH VPN, revisa servidor guardado, bastiones, identidad, permiso TCP y selección de apps/webs. Transporta TCP y DNS, no UDP general.
- En SOCKS5, configura dirección local, puerto, contraseña y DNS remoto en el cliente. Un proxy activo no redirige automáticamente todas las apps.
- En WireGuard, revisa intercambio de claves, claves, `AllowedIPs` y DNS. En Shadowsocks, verifica cifrado/contraseña y retransmisión UDP para DNS.
- En OpenVPN, usa un perfil autocontenido compatible, verifica CA/identidad y credenciales, y proporciona DNS VPN para túnel completo. Corrige errores de autenticación o certificado y reinicia el perfil.

El mensaje **Esperando el intercambio de claves de WireGuard** puede ser normal si aún no hay tráfico. Prueba a conectarte a un equipo cuya dirección esté incluida en `AllowedIPs`. El túnel se muestra como activo tras el primer intercambio de claves. Mobile SSH actualiza la conexión de WireGuard al cambiar de red.

SSH VPN, Shadowsocks y OpenVPN pueden mantener bloqueado el tráfico capturado al reconectar, en vez de enviarlo directamente. Detenerlos termina esa protección. Una VPN no elimina restricciones de internet impuestas al servidor por su proveedor o administrador.

## La copia de seguridad no restauró todo

Revisa la vista previa y **Combinar** o **Reemplazar**. Las secciones ausentes en copias antiguas o parciales no cambian esas áreas. Las copias completas incluyen servidores, credenciales, ajustes, idioma, orden de multiplexores y perfiles VPN en ambas plataformas; Android no conserva los perfiles VPN administrados de iOS al volver a exportar una copia. No todo lo específico de una plataforma es portable a iOS, y versiones antiguas pueden rechazar formatos completos nuevos.

Identidades, permisos del sistema y acceso a carpetas permanecen en el dispositivo. Verifica hosts y concede permisos de carpeta/VPN en el nuevo. Las credenciales físicas necesitan la clave correspondiente. Importar perfiles no inicia VPN: revísalos antes.

Android también excluye las plantillas de instrucciones y sus borradores, los modelos descargados, los ajustes del servidor de voz, las credenciales de nube de VPN Setup y las cachés de Chat o de ejecuciones de instrucciones. Vuelve a configurarlos en el dispositivo de destino. Las programaciones del servidor son independientes: desactivar las plantillas en el teléfono no detiene las ejecuciones ya programadas en el servidor.

## El escritorio remoto no funciona o no cambia de tamaño

Abre el visor desde una sesión SSH conectada y comprueba que el servidor permite reenvío TCP local. En Linux, sigue el mensaje de paquetes ausentes para instalar escritorio/VNC. Android no duplica consolas Wayland; usa un escritorio virtual compatible.

En macOS, activa Compartir pantalla en los ajustes del Mac. En ambas plataformas, elige **Cuenta de Mac** o, si la habilitaste por separado en el Mac, **Contraseña VNC**. La contraseña de escritorio es independiente de SSH. El visor muestra la pantalla existente del Mac. Puede ser necesario cambiar su resolución en el Mac. Un escritorio virtual solo se redimensiona en vivo si su servidor lo admite; reiniciar uno creado por la app requiere confirmación y cierra sus programas. Salir del visor mantiene el escritorio remoto en ejecución.

## Registros de depuración

Las dos plataformas registran cosas distintas, así que elige la que corresponda a tu problema.

**Android: terminal, voz y representación.** Activa **Ajustes → Depuración → Mostrar botones Depurar y Registros** y usa el botón **Depurar** que aparece en la pantalla inicial. Registra eventos de terminal, tamaños de datos SSH, entrada táctil, cambios de tamaño y ciclo de vida de los túneles. El aviso de consentimiento advierte de que registra las teclas pulsadas, incluidas las contraseñas, y el contenido de la pantalla. Las grabaciones de voz incluyen la entrada transcrita y el texto de las respuestas; las muestras de audio solo se incluyen si activas esa opción por separado en Ajustes.

Elige una carpeta de archivos con permiso de escritura al iniciar la primera grabación. Mobile SSH la recuerda; cámbiala en **Ajustes → Depuración → Carpeta de archivos de depuración**. Si la exportación falla, el archivo permanece en el teléfono para que puedas elegir otra carpeta y reintentarlo.

**iOS — conexiones y reconexiones.** Activa **Settings → Diagnostics → Record debug log**. Registra cada dirección marcada y por qué falló, los intentos de reconexión y su retroceso, las conexiones caídas, «peer stopped answering keepalives», los cambios de red y los comandos de tmux con sus errores. Settings muestra un recuento de líneas en vivo para que puedas confirmar que está grabando, y **Export Debug Log** lo comparte como archivo de texto. Se mantiene en memoria y cubre únicamente la sesión actual de la app.

Revisa cualquier registro o archivo de depuración antes de compartirlo. Puede revelar nombres de servidores, direcciones, tiempos y otros detalles del entorno; en Android, también secretos escritos, contenido de pantalla, transcripciones de voz y el audio que hayas elegido grabar.
