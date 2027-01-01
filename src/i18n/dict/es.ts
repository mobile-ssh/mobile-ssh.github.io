import type { Dict } from "../types";

export const es: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Idioma",
    languageSwitcher: "Cambiar idioma"
  },
  nav: {
    blog: "Blog",
    home: "Inicio",
    features: "Funciones",
    docs: "Documentación",
    compare: "Comparar",
    about: "Acerca de",
    privacy: "Privacidad"
  },
  footer: {
    discordCommunity: "Comunidad de Mobile SSH en Discord",
    beta: "Prueba beta",
    tagline: "Flujos enfocados de SSH, SFTP y terminal para dispositivos Android e iOS.",
    documentation: "Documentación",
    comparison: "Comparación",
    privacy: "Privacidad",
    contact: "Contacto",
    feedback: "Comentarios"
  },
  home: {
    metaTitle: "Mobile SSH — Cliente SSH para Android e iOS",
    metaDescription:
      "Gestiona sesiones SSH, comparte etiquetas de tmux y transfiere archivos por SFTP en Android e iOS. Encola mensajes en Android o abre el asistente con Siri en el iPhone.",
    eyebrow: "Cliente SSH para Android e iOS",
    h1: "Mobile SSH",
    intro:
      "Administra servidores con SSH, SFTP y VNC. Busca sesiones de tmux por etiqueta en Android o iOS. En Android, pon en cola mensajes para Claude Code o Codex. En el iPhone, pide a Siri que abra el asistente de voz.",
    versionLine: "{count} idiomas · Código fuente de Android {version} · iOS {iosVersion} · Beta privada de TestFlight",
    ctaDocs: "Leer la documentación",
    ctaPlay: "Disponible en Google Play",
    ctaIos: "Consigue la beta de iOS en TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone y iPad",
    advantagesHead: "Por qué Mobile SSH",
    advantagesIntro: "Hecho para resolver los problemas habituales de los clientes SSH móviles.",
    advantages: [
      { title: "Sin nivel Pro, sin anuncios", text: "Todas las funciones en la misma app. No hay muro de pago dividiendo flujos esenciales tras un Pro, ni banners en la terminal." },
      { title: "Credenciales en tu dispositivo", text: "Los servidores y las credenciales guardados permanecen en tu dispositivo. Mobile SSH no exige una cuenta ni un almacén en la nube; los servidores y las cuentas en la nube a los que te conectas siguen siendo tuyos." },
      { title: "Hosts guardados, un toque para conectar", text: "Añade un host una vez y reconéctate con un toque, incluyendo clave, puerto y túneles configurados." },
      { title: "Alertas de agente, y una respuesta con un toque", text: "Entérate en el momento en que Claude Code, Codex u otro agente te necesita: el panel se tiñe de ámbar, un distintivo en la barra de herramientas cuenta cuántos están esperando y la lista de agentes responde a la pregunta con un solo toque — sin escribir nada en la terminal." },
      { title: "Teclas de terminal sobre el teclado", text: "Una fila de trece teclas — ESC, TAB, CTRL, flechas, Home, End, PgUp, PgDn — que salta a una segunda fila en lugar de desplazarse, así que nada queda fuera de la pantalla. Añade F1–F12, combinaciones con Ctrl o tus propias secuencias de escape desde una paleta de valores predefinidos." },
      { title: "Reenvío de puertos sin comandos", text: "Los túneles se asocian al perfil del servidor y se levantan al conectar." },
      { title: "Sobrevive al bloqueo y al roaming", text: "Asigna varias direcciones a un servidor guardado — una IP de LAN doméstica y una IP de VPN — y Mobile SSH marca la que responda, probando primero la última que funcionó, y se reconecta en cuanto cambia la red. En Android, un servicio en primer plano y wake locks mantienen los shells vivos con la pantalla apagada; en iOS, la reconexión automática y el volver a adjuntarse a tmux te devuelven donde lo dejaste." },
      { title: "Eternal Terminal", text: "Un transporte ET opcional mantiene el shell remoto activo a través de cortes de red, modo de suspensión y cambios de IP. ¿Sin etserver en el host? Mobile SSH puede instalarlo por SSH por ti." },
      { title: "Amplíalo con complementos", text: "Explora un catálogo público e instala complementos bajo demanda para añadir nuevos flujos de trabajo. Cada complemento se descarga y se verifica con SHA-256 en el almacenamiento privado de la app." }
    ],
    sectionAHead: "Diseñado para el trabajo SSH móvil",
    sectionAIntro:
      "Mobile SSH acorta el camino habitual de administración: guarda un servidor, conéctate, mantén las sesiones activas, mueve archivos cuando lo necesites y vuelve rápido a tus terminales en uso.",
    features: [
      { title: "Terminal SSH", text: "Terminal xterm-256color con color verdadero de 24 bits, cursivas, búsqueda dentro de la terminal, integración con el shell (OSC 133) y ajuste de texto con pellizco — además de una fuente y un esquema de colores configurables y glifos powerline/de iconos de Nerd Font en Android e iOS." },
      { title: "Conexiones directas (Android)", text: "Accede a una consola por USB/UART o con un dispositivo Bluetooth Classic vinculado, o consulta informes USB HID. Usa Telnet solo en redes de confianza. Todas estas opciones están desactivadas de forma predeterminada." },
      { title: "Cuadrícula multi-sesión", text: "Hasta ocho sesiones SSH en una cuadrícula redimensionable — toca un panel para enfocarlo, doble toque para pantalla completa, pellizca para ajustar el texto." },
      { title: "Enlaces que se pueden tocar", text: "Las URL en la terminal aparecen subrayadas y se abren en el navegador con un toque — sin copiar ni cambiar de app." },
      { title: "Carpetas y nombres de servidores", text: "Organiza los servidores guardados en grupos contraíbles y ponle a un servidor un nombre que se muestre en lugar de su dirección. La dirección reaparece siempre que un nombre resulte ambiguo, para que las filas nunca se confundan entre sí." },
      { title: "Alertas de agente", text: "Los agentes informan a través de la terminal, así que la app sabe cuál está bloqueado y por qué. Responde desde la lista de agentes con un toque; las alertas se sustituyen en lugar de acumularse, y al tocar una se abre el panel que avisó." },
      { title: "Claves privadas", text: "Usa contraseñas o claves privadas y genera Ed25519 o ECDSA en el dispositivo, también RSA en Android. Android admite FIDO2 por USB/NFC y reenvío del agente SSH por servidor." },
      { title: "Transferencia SFTP", text: "Explora archivos locales y remotos, pon transferencias en cola, renombra, elimina y consulta permisos. En Android, reanuda, reintenta o reinicia las transferencias fallidas y sigue las subidas desde la cabecera de la terminal." },
      { title: "Reenvío de puertos", text: "Guarda especificaciones de túnel locales con un perfil de servidor y se abren automáticamente al conectar — también tras una reconexión en una red nueva, sin tener que rehacerlas a mano." },
      { title: "Flujo de reconexión", text: "Cambia de red y las sesiones vuelven a marcar de inmediato en lugar de esperar a que expire una ruta muerta, y una sesión en retroceso despierta en cuanto aparece una red utilizable. En iOS se detecta y se reconecta un servidor que ha dejado de responder en silencio." },
      { title: "Copia de seguridad y restauración", text: "Guarda servidores, credenciales y ajustes con cifrado opcional mediante frase de contraseña y vistas previas de Combinar/Reemplazar. Ambas plataformas incluyen los perfiles VPN. Las copias actuales de ambas plataformas comparten formato y conservan los ajustes específicos compatibles." },
      { title: "Eternal Terminal", text: "Conéctate mediante Eternal Terminal (ET) para sesiones que sobreviven a cortes de red, modo de suspensión y cambios de IP — con instalación automática opcional de etserver por SSH." },
      { title: "Gestores de multiplexores", text: "Adjunta, renombra, crea, divide, amplía o termina sesiones con los gestores tmux, herdr y Zellij de ambas plataformas. Un botón común abre los gestores disponibles; cada servidor elige qué adjuntar al conectar." },
      { title: "Complementos", text: "Explora e instala complementos verificados mediante sumas de comprobación. En Android, actualízalos desde su catálogo original conservando los ajustes y los datos, y revisa los cambios de la configuración guiada antes de aprobarlos." },
      {
        "title": "Identidad y servidores de salto",
        "text": "Accede mediante bastiones guardados en ambas plataformas. Las identidades SSH se verifican antes de autenticar. Ambas plataformas confían automáticamente en las claves de host nuevas sin certificado de forma predeterminada, permiten exigir aprobación y rechazan las claves que hayan cambiado."
      },
      {
        "title": "Escritorios remotos",
        "text": "Abre VNC por SSH en Android/iOS con controles táctiles, teclado, portapapeles y ajuste de pantalla cuando el servidor lo admite."
      },
      {
        "title": "Clientes VPN y proxy",
        "text": "Gestiona perfiles de SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks y OpenVPN desde la pantalla de inicio en Android e iOS. Android también ofrece un mosaico de ajustes rápidos y el complemento VPN Setup para tu servidor WireGuard."
      },
      {
        "title": "Chat con agentes de programación en Android",
        "text": "Lee y responde a una conversación existente de Claude Code o Codex con respuestas formateadas, código que puedes copiar y archivos adjuntos. Chat comparte el borrador de la terminal y nunca inicia ni reinicia el agente. Pon más mensajes en cola mientras trabaja el agente."
      },
      {
        "title": "Plantillas de instrucciones programadas",
        "text": "Experimental en Android y desactivado por defecto: programa tareas de solo lectura de Claude Code o Codex en tu servidor. Revisa los resultados, ejecuta ahora, pausa o elimina la programación del servidor."
      },
      {
        "title": "Voz a tu manera",
        "text": "Usa Gemma 4 en Android o Apple Intelligence en un iPhone compatible. Ambas aplicaciones pueden conectarse a un servicio de voz en tu propio servidor SSH."
      }
    ],
    multiHead: "Una pantalla, varios shells activos",
    multiP1:
      "La vista de terminal puede contener varias sesiones SSH activas en una cuadrícula. Selecciona un panel para escribir, usa la fila de teclas extra para los controles de terminal, pellizca para ajustar el tamaño del texto y haz doble toque sobre un panel cuando necesites foco a pantalla completa.",
    multiP2:
      "La pantalla de inicio responde a «¿a qué puedo volver?» — las conexiones activas en este momento y las sesiones de tmux que te esperan en tus servidores guardados, reconstruidas a partir de una instantánea guardada para que aparezcan incluso sin red.",
    multiAlt:
      "Mobile SSH en un teléfono mostrando dos sesiones SSH activas en una vista dividida en paralelo.",
    sftpHead: "SFTP cuando la terminal no basta",
    sftpBody:
      "Explora carpetas locales y remotas, pon transferencias en cola, recuerda el directorio de cada sesión tmux y abre archivos remotos en otras apps. Ambas plataformas aceptan archivos compartidos al terminal; iOS recuerda una carpeta elegida en Archivos.",
    sftpCtaGuide: "Guía de transferencia de archivos",
    sftpCtaAll: "Todas las funciones",
    sftpAlt: "Pantalla de transferencia de archivos de Mobile SSH en un teléfono con paneles local y remoto.",
    galleryHead: "Vélo en un dispositivo real",
    galleryIntro:
      "Capturas tomadas en teléfonos Android y iPhones — las mismas pantallas que usarás para añadir servidores, trabajar en terminales, ejecutar varias sesiones y mover archivos por SFTP.",
    carouselPrev: "Captura anterior",
    carouselNext: "Captura siguiente",
    carouselDot: "Ir a la posición {n}",
    videoHead: "Véalo en acción",
    videoIntro: "Demostraciones breves en ambas plataformas. Android: la pantalla de inicio que responde a qué puedes volver, una barra de herramientas de sesión que solo muestra lo que ese servidor tiene, el envío de un archivo directamente al prompt y los gestores de tmux, herdr y Zellij. iOS: la apertura directa en una terminal en vivo y la pantalla de inicio a la que vuelves.",
    videoAlt: "Demo en Android de la pantalla de inicio con las sesiones de tmux que puedes reanudar, la barra de herramientas de sesión, cómo adjuntar un archivo al prompt y los gestores de sesiones de tmux, herdr y Zellij",
    videoIosAlt: "Demo en iOS que abre Mobile SSH directamente en una sesión de terminal SSH en vivo y vuelve a la pantalla de inicio, con el gestor de tmux, Ajustes y las demás pantallas de la app",
    muxHead: "Un vídeo por gestor de sesiones",
    muxIntro:
      "Los vídeos generales presentan tmux, herdr y Zellij. Estas grabaciones largas muestran sus controles de sesiones, ventanas, pestañas y paneles en ambas plataformas con un servidor activo.",
    muxItems: [
        {
          text: "Sesiones, ventanas y paneles alcanzados desde la pantalla de inicio, con una sesión marcada por una campana porque algo en ella reclama atención. Adjunta una ventana y la terminal en vivo la sigue; crea una ventana y ponle nombre, sin teclear ni un solo atajo de prefijo.",
          androidAlt: "Demo en Android del gestor de tmux: la lista de sesiones en caché de la pantalla de inicio, luego sesiones, ventanas y paneles, adjuntando una ventana para que la terminal la siga, y creando una ventana con nombre.",
          iosAlt: "Demo en iOS del gestor de tmux: sesiones de tmux con su antigüedad y una campana en la que espera entrada, luego ventanas y paneles, cada fila con Abrir, Renombrar y Cerrar."
        },
        {
          text: "Espacios de trabajo, pestañas y paneles que llevan estado real de agente: uno trabajando, otro bloqueado esperando a una persona. Previsualiza el bloqueado, respóndele desde el teléfono y observa cómo herdr lo reclasifica como trabajando y luego como terminado.",
          androidAlt: "Demo en Android del gestor de herdr: sesiones y espacios de trabajo etiquetados con el estado del agente, uno marcado como «needs you», respondiéndole desde el teléfono, y un nuevo espacio de trabajo creado y renombrado.",
          iosAlt: "Demo en iOS del gestor de herdr: espacios de trabajo con estado de agente y una hoja de respuesta que envía texto escrito a un agente bloqueado, seguido de Enter."
        },
        {
          text: "Sesiones con su antigüedad, luego pestañas y paneles. Previsualiza la salida de un panel, añade una pestaña con nombre, enfoca la que importa y adjúntate, sin escribir nada en el prompt.",
          androidAlt: "Demo en Android del gestor de Zellij: sesiones con su antigüedad, pestañas y paneles, previsualizando la salida de un panel, creando una pestaña con nombre y adjuntando una sesión.",
          iosAlt: "Demo en iOS del gestor de Zellij: una sesión con acciones de adjuntar, renombrar, cerrar y eliminar, sus pestañas, y un panel con previsualización y ambas direcciones de división."
        }
    ],
    demoHead: "Tres más, filmadas en Android",
    demoIntro:
      "Todavía no hay una toma en iOS de estas. El mismo servidor real que en las demos de arriba: una sesión que sobrevive a que salgas de la app, una clave creada en el teléfono en lugar de tecleada en él, y servidores agrupados tal y como tú los piensas.",
    demoItems: [
      {
        title: "La sesión sobrevive a la app",
        text: "Android mantiene la conexión mediante un servicio en primer plano; la notificación indica el servidor y ofrece Desconectar todo. Sal mientras fluye un registro y vuelve a la sesión activa. iOS solo permite un breve tiempo en segundo plano y después reconecta y se adjunta al multiplexor.",
        androidAlt:
          "Demo en Android de una sesión que sigue ejecutándose en segundo plano: un registro HTTP en vivo transmitiéndose en la terminal, el aviso de permiso de notificaciones, la notificación permanente que nombra el servidor conectado con Desconectar todo, y luego la salida a la pantalla de inicio del teléfono y la vuelta al mismo flujo, que sigue llegando."
      },
      {
        title: "Las claves se crean aquí, no se teclean",
        text: "Genera una clave Ed25519 en el teléfono: una etiqueta, un usuario y una frase de contraseña opcional. La hoja que aparece después muestra la mitad pública para añadirla al authorized_keys de un servidor, y puede compartir o guardar cualquiera de las dos mitades.",
        androidAlt:
          "Demo en Android de la generación de claves: el diálogo Generar clave SSH con una etiqueta, un usuario, el tipo de clave Ed25519 y una frase de contraseña, y después la hoja de la clave pública que ofrece compartir o guardar la clave."
      },
      {
        title: "Los servidores viven en carpetas que tú nombras",
        text: "Agrupa los servidores guardados en carpetas y contrae las que no estés usando. La misma toma termina en la terminal, donde una URL impresa por un comando aparece subrayada y se puede tocar, en lugar de ser algo que tengas que seleccionar a mano.",
        androidAlt:
          "Demo en Android de las carpetas de servidores: servidores guardados agrupados en carpetas con nombre que se despliegan y se contraen, y luego una terminal donde las URL de la salida de un comando aparecen subrayadas y se pueden tocar."
      }
    ],
    graphicsHead: "Un gráfico animado, dentro de la terminal",
    graphicsBody:
      "Un GIF de 36 fotogramas transmitido por el protocolo gráfico de Kitty y decodificado por la app al ritmo del propio archivo, no avanzado desde fuera. Después, las secuencias de escape por las que se juzga a una terminal: OSC 8 convierte números de compilación y nombres de paneles en algo que puedes tocar, OSC 52 deja que el remoto escriba en el portapapeles de tu teléfono, y OSC 777 lanza una notificación real de Android.",
    graphicsAlt:
      "Demo en Android de un gráfico de latencia animado transmitido al terminal por el protocolo gráfico de Kitty, seguido de enlaces OSC 8, una escritura en el portapapeles con OSC 52 y una notificación OSC 777.",
    lightboxClose: "Cerrar",
    lightboxPrev: "Anterior",
    lightboxNext: "Siguiente",
    galleryAlts: [
      "Pantalla de inicio de Mobile SSH en un teléfono Android con un aviso de Sesiones activas y una lista Continuar de servidores guardados que retomar, encima de los botones Servidores, Credenciales, Ajustes, Acerca de y Complementos.",
      "Diálogo Añadir servidor en un teléfono con campos de nombre del servidor, host y puerto, direcciones adicionales, credenciales, clave privada y reenvío de puertos.",
      "Terminal SSH de una sola sesión en un teléfono mostrando el parche de un agente de programación y una tanda de pruebas superada, bajo la barra de la sesión.",
      "Dos sesiones SSH en una vista dividida en paralelo en un teléfono.",
      "Cuatro sesiones SSH en una cuadrícula en un teléfono, cada una en un servidor distinto, con el panel activo resaltado.",
      "Pantalla de transferencia de archivos SFTP en un teléfono con paneles Mi teléfono y Servidor remoto.",
      "Diálogo Acerca de en un teléfono mostrando los campos versión, autor, licencia y sitio web.",
      "Diálogo Generar clave SSH en un teléfono con campos de etiqueta, usuario, tipo de clave y frase de contraseña.",
      "Diálogo Clave pública en un teléfono que muestra la clave generada con opciones para copiar, compartir y guardar.",
      "Pantalla de Servidores guardados que muestra servidores organizados en grupos contraíbles de Trabajo y Personal.",
      "Terminal SSH en un teléfono con URL https:// subrayadas como enlaces que se pueden tocar.",
      "Gestor de Zellij en un teléfono Android listando sesiones, pestañas y paneles con botones para adjuntar, renombrar, cerrar y enfocar.",
      "Gestor de tmux en un teléfono listando sesiones, ventanas y paneles de tmux con botones para adjuntar, renombrar y cambiar.",
      "Pantalla de complementos en un teléfono mostrando un catálogo de complementos instalables con Tailscale, WireGuard y Claude Code CLI.",
      "Complemento AI Chat en un teléfono transmitiendo una respuesta de un modelo local llama3.2 que se ejecuta en el servidor remoto por SSH.",
      "Diálogo Añadir servidor en un teléfono con el transporte configurado como Eternal Terminal para que las sesiones sobrevivan a los cortes de red."
    ],
    galleryIosAlts: [
      "Formulario de conexión de Mobile SSH en un iPhone con campos de servidor, autenticación, carpeta y transporte.",
      "Servidores guardados en un iPhone organizados en los grupos Production y Staging, con búsqueda de servidores.",
      "Terminal SSH en vivo en un iPhone con la barra de estado de tmux y la fila de teclas extra en la parte inferior.",
      "Dos sesiones SSH apiladas en una cuadrícula en un iPhone con paneles que se enfocan al tocar.",
      "Transferencia de archivos en un iPhone con los paneles Mi teléfono y Host remoto y un registro de transferencia completada.",
      "Autenticación por clave en un iPhone con una clave Ed25519 generada en el dispositivo y una clave pública copiable.",
      "Gestor de tmux en un iPhone listando sesiones y ventanas con acciones de abrir, renombrar y cerrar — una campana señala un agente que espera intervención.",
      "Terminal SSH en un iPhone adjunto a una ventana de tmux que muestra código en un editor remoto.",
      "Catálogo de complementos en un iPhone con Tailscale, WireGuard, Claude Code CLI, VS Code y AI Chat disponibles para instalar.",
      "Formulario de conexión en un iPhone con el transporte configurado como Eternal Terminal para que las sesiones sobrevivan a los cortes de red.",
      "Ajustes de alertas de agente en un iPhone con interruptores de vibración, sonido y solo auriculares.",
      "Pantalla de inicio de Mobile SSH en un iPhone con un aviso de Sesiones activas y una fila Continuar para volver a una sesión en curso, encima de los botones Servidores, Credenciales, Registros, Ajustes, Acerca de y Complementos."
    ],
    compareHead: "Comparativa de clientes SSH para móviles",
    compareIntro:
      "Compara clientes SSH, intérpretes de comandos locales y aplicaciones para agentes de programación. Comprueba qué conexiones admite tu equipo, dónde se ejecuta el agente y qué funciones requieren suscripción.",
    compareGuideTitle: "Guía de comparación",
    compareGuideText: "Compara Mobile SSH con Termius, ConnectBot, ServerBox, Blink Shell y Termux. Descubre terminales serie y agentes de programación para móviles.",
    privacyTitle: "Política de privacidad",
    privacyText: "Revisa qué datos de conexión se guardan localmente y qué se envía a tus servidores.",
    vpnHead: "Una VPN en tu propia cuenta en la nube",
    vpnBody: "En una compilación compatible de Android, el complemento VPN Setup puede crear un servidor en la nube, instalar wg-easy e importar un cliente WireGuard, o usar un servidor público existente. Revisa cada cambio en tu teléfono. Los recursos y sus costes de funcionamiento pertenecen a tu cuenta en la nube.",
    vpnAlt: "Vídeo promocional de VPN de Mobile SSH con pantallas de demostración de configuración en la nube y gestión de clientes, seguido de ilustraciones de redes y una aclaración sobre DNS cifrado",
    vpnTranscriptLabel: "Leer la descripción de las escenas",
    vpnTranscript: "El vídeo muestra cómo elegir un proveedor de nube, revisar un despliegue de Hetzner, gestionar perfiles WireGuard y abrir servidores guardados. Las ilustraciones de redes muestran una pasarela VPN que une dispositivos, túneles WireGuard y conexiones SSH. La escena de DNS señala que el DNS cifrado requiere una configuración aparte y que un resolvedor puede ver las consultas. Son ejemplos ilustrados, no una garantía de que crear una VPN conecte automáticamente todas las redes privadas. El mensaje final es: tu nube, tu VPN.",
    vpnCtaGuide: "Configura tu VPN",
    vpnCtaProviders: "Elige un proveedor de nube",
    carHead: "Tu equipo de desarrollo, desde el asiento del acompañante",
    carAlt: "Animación de un pasajero de coche que accede a un equipo de desarrollo en casa mediante una pasarela VPN, con Gemma funcionando en el teléfono",
    carTranscript: "Un coche se desplaza entre antenas de telefonía móvil, con un teléfono conectado mediante una pasarela VPN a un equipo de desarrollo en casa. En el teléfono se muestra un modelo Gemma 4 instalado. Cuando se pierde la señal, la animación ilustra la inferencia local mientras la VPN se reconecta; el acceso remoto vuelve con la conexión. Las direcciones IP son ejemplos. Es una ilustración, no una prueba real de la VPN ni del modelo.",
    featuresPromoHead: "Tus herramientas, en una sola app",
    featuresPromoAlt: "Mobile SSH en Android mostrando cuadrículas de terminales, Chat con agentes de programación, SFTP, diferencias de Git, gestores de sesiones y servidores guardados",
    featuresPromoTranscript: "Las pantallas de Android muestran varias terminales SSH, Chat con agentes de programación, archivos locales y remotos en SFTP, diferencias de Git, gestores de sesiones y servidores guardados en carpetas. La pantalla final enlaza al sitio web de Mobile SSH.",
    everydayHead: "Tus herramientas, estés donde estés",
    everydayAlt: "Escenas cotidianas animadas con Mobile SSH en un avión, en un autobús, durante un desplazamiento, en una reunión y mientras se espera en una cola",
    everydayTranscript: "Las escenas ilustradas muestran Gemma funcionando localmente en un teléfono durante un vuelo y después el acceso a un ordenador de casa mediante Wi-Fi y VPN. Otras escenas combinan un viaje en autobús con sesiones de terminal, una parada durante un desplazamiento con el gestor de tmux, una reunión con diferencias de Git y la espera en una cola con servidores guardados. Son ejemplos ilustrados de uso, no pruebas reales de conexión ni del modelo."
  },
  features: {
    metaTitle: "Funciones | Mobile SSH",
    metaDescription:
      "Conéctate a tus servidores con SSH, herramientas Git remotas, SFTP, VNC, clientes VPN y gestores de sesiones.",
    eyebrow: "Lista de funciones",
    h1: "Funciones de Mobile SSH",
    intro:
      "Conéctate a tus servidores con SSH, herramientas Git remotas, SFTP, VNC, clientes VPN y gestores de sesiones. Usa Gemma 4 en Android o Apple Intelligence en un iPhone compatible. Ambas aplicaciones pueden conectarse a un servicio de voz en tu propio servidor SSH.",
    groups: [
      {
        title: "Plataformas",
        items: [
          "Android 8.0 o posterior — la disponibilidad en Google Play depende del canal de distribución; las versiones de prueba cerrada requieren inscripción",
          "iOS 16 o posterior en iPhone y iPad — únete a la beta pública en TestFlight",
          "Las versiones actuales Android/iOS comparten el formato de copia 2 para inventario y ajustes; importar no activa funciones incompatibles de otra plataforma",
          "Esta lista refleja el código fuente más reciente de las aplicaciones; la disponibilidad varía según la tienda y la versión beta, y las funciones experimentales están indicadas"
        ]
      },
      {
        title: "Conexiones",
        items: [
          "Autenticación por contraseña y por clave privada",
          "Claves privadas Ed25519, ECDSA (P-256/384/521) y RSA en Android; Ed25519 y ECDSA en iOS. Ambas plataformas abren claves cifradas con frase de contraseña",
          "Perfiles de servidor guardados con host, puerto, usuario, credencial, clave privada y especificaciones de túnel opcionales — clona un perfil para duplicar sus ajustes en un nuevo servidor",
          "Ponle un nombre a un servidor y la lista lo mostrará en lugar de su dirección — la dirección reaparece siempre que dos filas fueran a parecerse entre sí",
          "Busca entre los servidores guardados por nombre, host, puerto, credencial o cualquiera de sus direcciones alternativas",
          "Conéctate dos veces a la misma máquina desde dos filas guardadas distintas y la app se dará cuenta: identifica la huella de la clave del host y ofrece fusionarlas en un único servidor con varias direcciones",
          "Flujo Añadir sesión con búsqueda primero: elige un servidor guardado en una página de búsqueda dedicada y conéctate con un toque",
          "Varias direcciones por servidor guardado para el roaming entre LAN y VPN — se marcan en orden probando primero la última dirección que funcionó, y la reconexión se activa al cambiar de red",
          "Registros de credenciales reutilizables que pueden seleccionarse al configurar un servidor",
          "Una pantalla de inicio pensada para retomar el trabajo: las conexiones activas en este momento y las sesiones de tmux que te esperan en tus servidores — tomadas de una instantánea guardada, de modo que se listan sin red y cada fila indica su antigüedad. En iOS la lista de Recientes pasó a la pantalla Nueva conexión, donde un toque rellena el formulario",
          "IPv6 de principio a fin: literales entre corchetes con un puerto opcional en los campos de dirección, y destinos IPv6 entre corchetes en las reglas de reenvío de puertos",
          "Registro de intentos de inicio de sesión, correctos y fallidos, que anota la dirección exacta marcada y, en caso de fallo, el motivo",
          "Transporte por proxy de Teleport (experimental, Android): inicia sesión con usuario, contraseña y OTP o importa un archivo de configuración o de identidad de Teleport, explora los nodos del clúster y luego ejecuta terminales, SFTP, tmux y complementos a través del túnel del proxy",
          "Bastiones SSH guardados en ambas plataformas, con cadenas ordenadas de hasta ocho saltos expandidos; cada salto tiene sus credenciales y verificación de identidad",
          "Reenvío del agente SSH en Android: actívalo por servidor para solicitudes de firma con claves guardadas, con aprobación opcional; las claves privadas permanecen en el teléfono",
          "FIDO2 Android por USB/NFC: registra o importa credenciales OpenSSH y responde a solicitudes de toque y PIN"
        ]
      },
      {
        title: "Conexiones directas (Android)",
        items: [
          "Ajustes → General → Conexiones directas — Activa los terminales que necesites y abre uno desde la pantalla de inicio. Están desactivados por defecto. Salir del terminal o enviar la aplicación a segundo plano cierra la conexión.",
          "USB serie y USB HID requieren un teléfono compatible con el modo host USB.",
          "USB serie / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Elige el puerto y ajusta los baudios, los bits de datos, la paridad y los bits de parada según tu dispositivo. El valor inicial es 115200 8N1. Permite el acceso USB cuando se te solicite.",
          "Bluetooth serie (SPP) — Primero vincula un dispositivo serie Bluetooth Classic en los ajustes de Bluetooth.",
          "Telnet envía contraseñas y datos sin cifrar. Úsalo solo en una red de confianza. Introduce el host y el puerto (23 por defecto). Las credenciales SSH guardadas se mantienen aparte.",
          "Ajustes → General → USB HID — Muestra USB HID en la pantalla de inicio para ver y enviar informes del dispositivo. Las llaves de seguridad USB funcionan independientemente de este ajuste."
        ]
      },
      {
        title: "Terminal",
        items: [
          "Comportamiento de terminal estilo VT100/xterm-256color con color verdadero de 24 bits y cursivas — al shell se le anuncia TERM=xterm-256color y COLORTERM=truecolor",
          "Elige 1,000, 5,000, 10,000 o 50,000 líneas de historial, con 5,000 por defecto. En Android, las terminales SSH y directas comparten un límite de memoria. Si queda poco espacio, se conservan las líneas más recientes. Los cambios se aplican a los paneles nuevos.",
          "Búsqueda dentro de la terminal — busca en el búfer de desplazamiento y en la pantalla visible y salta entre coincidencias (Android e iOS)",
          "Integración con el shell (OSC 133): recorre los prompts uno a uno, selecciona la salida completa de un comando — el error de compilación de 300 líneas atrás, no solo el último — y recibe un aviso cuando termina un comando de larga duración (Android e iOS)",
          "Imágenes en línea en la terminal mediante el protocolo de gráficos Kitty, que sobreviven al zoom con pellizco y al reajuste de líneas en lugar de desaparecer (Android e iOS)",
          "La app dibuja bloques, braille y mosaicos de sextantes para que chafa, timg y arte ANSI encajen correctamente en Android e iOS",
          "El tacto envía clics a los programas de terminal con seguimiento de ratón en ambas plataformas, con arrastre opcional; iOS también ofrece un ajuste para colocar el cursor en su lugar",
          "En iOS, desliza el dedo en tmux para desplazarte por un programa a pantalla completa que solicita eventos del ratón. En el prompt del shell, el gesto abre el modo de copia de tmux.",
          "El encabezado del panel indica el directorio de trabajo real del panel, consultado a tmux o comunicado por el shell mediante OSC 7 (Android / iOS)",
          "Fila de teclas extra de trece teclas — ESC, TAB, CTRL, flechas, Home, End, PgUp, PgDn y alternar teclado — que salta a una segunda fila en lugar de desplazarse y recoge el resto en un menú desbordado, para que ninguna tecla quede fuera de la pantalla",
          "Personaliza la fila en Android e iOS: añade desde una paleta de unos 45 predefinidos que incluye F1–F12, combinaciones con Ctrl y símbolos; quita, reordena, oculta, define tus propias teclas de secuencia de escape y restablece los valores predeterminados, con vista previa en vivo",
          "Toque para enfocar, ajuste opcional «toque para mostrar el teclado», acciones de copiar y copiar todo",
          "Ajuste del tamaño de texto con pellizco y redimensionado de la terminal remota",
          "Modo pantalla completa con doble toque",
          "En Android, con la pantalla en horizontal, toca el nombre del servidor para cambiar de sesión o comparar dos en paralelo. Al abrir el teclado, la terminal activa gana espacio",
          "Mantén pulsado para seleccionar texto de la terminal y después usa Copiar, Pegar, Compartir o Seleccionar todo. Android mantiene Copiar y Pegar visibles en la barra de selección sin cambiar el tamaño de los paneles; las pantallas estrechas muestran iconos",
          "Portapapeles OSC 52 — copia texto de una sesión remota de tmux o vim directamente al portapapeles del teléfono (Android e iOS)",
          "Teclados físicos y dictado en ambas plataformas; iOS activa Dictado y sugerencias con autocorrección por defecto. Desactívalo para entrada directa",
          "Compatibilidad con teclados externos y Bluetooth en Android e iOS, incluyendo flechas, teclas de función y combinaciones Ctrl/Alt",
          "Pegado entre corchetes (bracketed paste) para que el contenido multilínea del portapapeles no se ejecute automáticamente",
          "La Nerd Font incluida muestra glifos powerline, starship, devicon e iconos de Material Design en Android e iOS que la fuente del sistema mostraría como cuadros vacíos",
          "Los caracteres CJK anchos, los emoji y los caracteres combinantes se miden y dibujan correctamente en Android e iOS, incluyendo clústeres de grafemas y uniones de ancho cero (zero-width joiners)",
          "Fuente de terminal configurable (monoespaciada del sistema, JetBrains Mono o Source Code Pro) y esquema de colores ANSI (Solarized, Gruvbox, Dracula, Nord) en Android e iOS, aplicados en vivo a los paneles abiertos",
          "Ajusta el tamaño del texto de la terminal en Ajustes o con un gesto de pellizco. En Android y en las betas recientes de iOS, la terminal sigue el tema de la app por defecto. Solarized alterna entre las paletas clara y oscura. Desactiva esta opción para mantener una paleta fija.",
          "El caudal y los indicadores de conexión detenida distinguen un comando ocupado de una conexión sin respuesta; atenuación y vibración opcionales",
          "Android activa por defecto el modo de conexión lenta para reducir el retardo al escribir. Las salidas extensas pueden tardar más en aparecer. Vuelve a conectarte si cambias este ajuste",
          "Ajustes controla notificaciones remotas, avisos de comando terminado y lecturas remotas del portapapeles; los permisos vienen desactivados",
          "Los juegos de terminal pueden activar deslizamientos direccionales que envían pulsaciones de las flechas en Android e iOS; el desplazamiento normal sigue siendo la opción predeterminada",
          "En Android, reordena u oculta acciones de la barra y añade accesos a complementos instalados en Iconos superiores. Buscar y Escritorio remoto están ocultos por defecto. En Android y en las betas recientes de iOS, elige por separado si quieres ocultar la barra y las teclas adicionales en pantalla completa. Por defecto, la barra se oculta y las teclas siguen visibles."
        ]
      },
      {
        title: "Sesiones",
        items: [
          "Hasta ocho sesiones SSH simultáneas",
          "Disposición en cuadrícula para las sesiones activas",
          "Resiliencia en segundo plano y con la pantalla bloqueada: en Android, un servicio en primer plano mantiene en marcha shells y agentes aunque descartes la app de recientes; en iOS, al reconectar la app vuelve a adjuntar tu shell a tmux",
          "Keepalives e intentos de reconexión con retroceso exponencial — hasta diez intentos, y los fallos frente a una red que ya has abandonado no cuentan para ese límite",
          "Cambiar de Wi-Fi, datos móviles o VPN vuelve a marcar de inmediato en lugar de esperar a que expire la ruta muerta, y una sesión que ya está en retroceso lo reintenta en cuanto aparece una red utilizable",
          "Las sondas keepalive sin respuesta detectan servidores que dejaron de responder y activan la reconexión en Android e iOS",
          "Acceso a Sesiones activas desde la pantalla inicial; la notificación permanente lista las sesiones — toca para abrir",
          "Seguimiento de comandos tmux y reanudación con Auto, Nada, tmux, herdr o Zellij por servidor en ambas plataformas; se conserva la identidad al cambiar de socket tmux",
          "Los agentes se identifican a través de la terminal, así que la app sabe qué agente es, qué herramienta está ejecutando y si está bloqueado esperándote — el panel se tiñe de ámbar, su encabezado indica «claude · te necesita» y un distintivo de la barra de herramientas cuenta cuántos esperan",
          "Responde a la pregunta de un agente con un toque desde la lista de agentes; la respuesta viaja por un canal aparte, así que nunca se escribe sobre lo que hay en pantalla",
          "La integración con agentes se ejecuta en tu servidor. Chat en Android ofrece instalar los hooks de ciclo de vida de Claude Code o Codex; iOS incluye Instalar hook del agente en los ajustes de Alertas de agentes",
          "Transporte Eternal Terminal (ET) para sesiones que sobreviven a cortes de red, modo de suspensión y cambios de IP, con instalación automática opcional de etserver por SSH",
          "Gestor de tmux: lista y cambia entre sesiones, ventanas y paneles — adjunta, renombra, crea, divide, amplía o cierra, con ordenación por nombre/fecha y un 🔔 para los agentes que esperan intervención",
          "Etiqueta una sesión de tmux sin cambiarle el nombre. Android e iOS comparten las etiquetas de búsqueda si usan el mismo socket de tmux.",
          "Un botón de multiplexores abre tmux, herdr y Zellij; Herdr permite previsualización, enfoque y respuestas por panel, y Zellij sesiones activas o terminadas",
          "Busca en sesiones, sockets, ventanas/pestañas y paneles cargados de tmux, herdr y Zellij, manteniendo los resultados dentro de su jerarquía; no se buscan ramas remotas que aún no se hayan abierto",
          "La limpieza de tmux en Android elimina sockets sobrantes de servidores detenidos y olvida los sockets guardados cuyos archivos ya no existen; conserva los sockets que usa un servidor tmux a la escucha",
          "En Android y en la beta privada de iOS, el nuevo shell SSH descarta pulsaciones y pegados pendientes. Actualiza la lista antes de volver a cambiar de sesión."
        ]
      },
      {
        title: "Archivos y túneles",
        items: [
          "Explorador SFTP de doble panel para archivos locales y remotos, con un registro que muestra todas las transferencias y se puede desplazar",
          "En iOS, toca Mi teléfono para elegir carpeta. Introduce una ruta con Ir a la carpeta… en el menú remoto. Desliza hacia abajo para actualizar cada panel",
          "Pon subidas y descargas en cola y comparte archivos con Mobile SSH. Android usa la terminal abierta y puede continuar las subidas tras reconectar; la extensión Compartir de iOS sube los archivos al último servidor al que se conectó correctamente",
          "En Android, si se agota el tiempo de espera al abrir un canal de subida SFTP, la app vuelve a intentarlo una vez antes de escribir datos",
          "Subida y descarga recursiva de carpetas entre el teléfono y el host remoto",
          "Acciones remotas de renombrar, borrar, crear, editar, comprimir a .tar.gz, permisos (chmod/chown) y ver detalles",
          "Abre un archivo descargado en otra app en ambas plataformas — en iOS las descargas aparecen además en la app Archivos, dentro de «En mi iPhone»",
          "Transferencia de archivos recuerda directorios por host y sesión tmux en ambas plataformas; iOS recuerda además una carpeta externa elegida en Archivos",
          "Ordenar por nombre o fecha con persistencia por host, y volver de un salto a rutas remotas recientes",
          "Tamaños de archivo en unidades binarias, iguales a los que muestra ls -h en la terminal de la pestaña de al lado",
          "Reenvío local de puertos guardado con el perfil del servidor y levantado automáticamente al conectar",
          "Sigue el tema claro u oscuro del sistema en toda la app y el explorador de archivos — elige Sistema, Claro u Oscuro en Android e iOS",
          "Añade, edita o elimina redirecciones de puertos locales en una sesión activa de Android o iOS; los cambios se conservan tras reconectar sin modificar el perfil de servidor guardado",
          "Al subir adjuntos, iOS verifica que la transferencia esté completa y comprueba el tamaño antes de publicar el nombre definitivo o insertar la ruta, conservando los archivos existentes",
          "Las transferencias fallidas de Android ofrecen Reanudar, Reintentar, Reiniciar y Reintentar todas, comprobando los datos parciales antes de reanudar. Desliza hacia abajo en una lista de archivos para actualizarla",
          "Las subidas de la terminal en Android muestran el progreso, la velocidad, el estado de espera o bloqueo y Detener en la cabecera; compartir un archivo reutiliza la ventana de terminal abierta"
        ]
      },
      {
        title: "Localización",
        items: [
          "Veinte idiomas en ambas plataformas: árabe, árabe egipcio, bengalí, chino simplificado y tradicional, inglés, francés, alemán, hindi, indonesio, japonés, maratí, pidgin nigeriano, portugués, ruso, español, tamil, telugu, turco y urdu",
          "Sigue el idioma del sistema de forma predeterminada, y Ajustes incluye un selector de idioma si quieres la app en un idioma distinto al del teléfono"
        ]
      },
      {
        title: "Claves y copia de seguridad",
        items: [
          "Genera nuevas claves Ed25519 o ECDSA en el dispositivo (RSA también en Android), con una frase de contraseña opcional",
          "Android e iOS admiten archivos de clave privada de hasta 64 KiB. En iOS, elegir uno mayor conserva la clave actual",
          "Copia, comparte o guarda una clave pública generada para añadirla al authorized_keys del servidor",
          "Las copias completas incluyen servidores, credenciales, ajustes, idioma, orden de multiplexores y perfiles VPN en ambas plataformas; Android no conserva los perfiles VPN administrados de iOS al volver a exportar una copia",
          "Exporta una selección o solo el inventario para reducir el alcance; previsualiza la copia completa y elige Combinar o Reemplazar, con cifrado opcional",
          "Las copias sin cifrar contienen contraseñas y claves privadas. La confianza SSH, sesiones activas, permisos del sistema y carpetas no son portables; las credenciales físicas siguen necesitando su clave"
        ]
      },
      {
        title: "Seguridad",
        items: [
          "Pantalla segura: en Android, bloquea las capturas de pantalla y la grabación de pantalla y oculta la app de la miniatura de recientes; en iOS, oculta la vista previa del selector de apps y bloquea la grabación de pantalla y la duplicación de pantalla (en iOS no se puede bloquear una captura de pantalla manual) — un ajuste opcional para cuando hay contraseñas, claves o tokens en pantalla",
          "Los servidores, las credenciales y las claves guardados se almacenan en el dispositivo, sin exigir cuenta ni sincronización en la nube; consulta la página de privacidad para conocer las protecciones del almacenamiento y sus límites",
          "Las estadísticas de uso opcionales requieren consentimiento explícito en Android e iOS; todas las funciones están disponibles sin ellas, y los eventos excluyen servidores, credenciales, comandos y contenido de archivos",
          "Las identidades SSH se verifican antes de autenticar. Ambas plataformas confían automáticamente en las claves de host nuevas sin certificado de forma predeterminada, permiten exigir aprobación y rechazan las claves que hayan cambiado",
          "Ambas plataformas importan autoridades de certificación de hosts y revocaciones de claves de host de OpenSSH con alcance limitado. iOS admite certificados de host Ed25519/ECDSA y un nombre de host explícito para el certificado al conectar por IP. La confianza SSH permanece en cada dispositivo y se excluye de las copias"
        ]
      },
      {
        title: "Complementos",
        items: [
          "Explora, busca, instala y ejecuta complementos del catálogo. Android muestra Actualizar a cuando el catálogo original ofrece una versión compatible más reciente, conservando los ajustes y los datos del complemento",
          "iOS comprueba la compatibilidad de los complementos antes de instalarlos o actualizarlos. VPN Setup no puede crear servidores en la nube en iOS",
          "En Android, cada palabra de la búsqueda de plugins debe aparecer en el nombre, la descripción, la categoría o el ID corto. También puedes introducir el ID completo exacto",
          "Los complementos se descargan bajo demanda desde un catálogo público y se verifican con SHA-256 en el almacenamiento privado de la app",
          "Un complemento declara lo que necesita — comandos SSH, un túnel, almacenamiento — y la app le niega todo lo que no haya pedido",
          "Revisa y aprueba los cambios en el servidor antes de ejecutarlos. Los procesos guiados de Android muestran secciones de revisión etiquetadas con los detalles originales disponibles, y se pueden pausar y reanudar",
          "Configura una fuente de catálogo personalizada o privada, o instala desde una carpeta en tu propio servidor",
          "Las actualizaciones de complementos de Android no instalan versiones anteriores y piden permiso antes de conceder acceso adicional; los procesos sin terminar conservan la versión del complemento con la que comenzaron",
          "VPN Setup en compilaciones compatibles de Android puede crear una VM en la nube o usar un servidor Ubuntu público existente, instalar wg-easy e importar clientes. Las credenciales de la nube se introducen en formularios nativos protegidos; los cambios de configuración requieren aprobación"
        ]
      },
      {
        title: "Escritorios remotos",
        items: [
          "Escritorios VNC por túnel SSH en Android/iOS sin exponer el puerto VNC a internet",
          "Puntero táctil, teclados físico y virtual, intercambio del portapapeles y campana del escritorio",
          "Tamaños de pantalla predefinidos o personalizados si el servidor VNC permite redimensionar; se notifican solicitudes incompatibles",
          "iOS admite la autenticación con cuentas de Compartir pantalla de Mac, con credenciales de escritorio separadas de SSH, y utiliza tu distribución de teclas adicionales guardada",
          "En Android, las resoluciones de VNC disponibles dependen de la memoria del dispositivo. Los escritorios ocultos liberan el búfer de pantalla y lo reconstruyen cuando vuelves"
        ]
      },
      {
        title: "Clientes VPN y proxy",
        items: [
          "Gestiona perfiles de SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks y OpenVPN desde la pantalla de inicio en Android e iOS",
          "SSH VPN transporta TCP y DNS por un servidor SSH guardado, con enrutamiento por dominio; el resto del tráfico UDP asignado a SSH se bloquea. WireGuard y OpenVPN usan su propia configuración de rutas",
          "SOCKS5 sirve a las aplicaciones configuradas para usar el proxy local. En Android puede funcionar junto con otra VPN; en iOS se detiene cuando Mobile SSH pasa a segundo plano",
          "Importa WireGuard .conf, enlaces Shadowsocks ss:// compatibles u OpenVPN .ovpn autocontenido con certificados verificados",
          "Android permite seleccionar aplicaciones; la VPN por aplicación en iOS requiere administración del dispositivo. Las selecciones de aplicaciones de Android no pueden seleccionar directamente aplicaciones de iOS",
          "En Android, cambia de perfil o usa el mosaico Mobile SSH VPN de los ajustes rápidos para detener o iniciar el último perfil VPN utilizado; el mosaico excluye los proxies SOCKS",
          "Android permite una VPN del dispositivo a la vez; iOS permite una VPN o un proxy de Mobile SSH a la vez. Estos clientes no garantizan protección permanente ni bloqueo del tráfico fuera de la VPN; Tailscale utiliza su propia aplicación"
        ]
      },
      {
        title: "Herramientas Git remotas",
        items: [
          "Abre lazygit en un terminal SSH independiente en Android e iOS, usando el repositorio actual; iOS también acepta una ruta explícita. Git y lazygit deben estar instalados en el servidor",
          "Las diferencias opcionales con delta siguen la paleta del terminal en versiones compatibles de lazygit; tu shell original permanece abierta",
          "Android también puede abrir el plugin Git instalado por separado para consultar diferencias e historial, preparar archivos completos, crear commits, hacer fetch, pull de avance rápido y push; los repositorios permanecen en el servidor"
        ]
      },
      {
        title: "Navegador integrado",
        items: [
          "Abre servicios HTTP o HTTPS redirigidos dentro de Mobile SSH en Android e iOS; HTTPS sigue requiriendo un certificado válido",
          "El navegador integrado de Android está desactivado por defecto: actívalo en Ajustes → General. Añade acciones para enlaces de la terminal, búsqueda en la página, marcadores, historial, modo de escritorio y preferencias por sitio"
        ]
      },
      {
        title: "Asistente de voz (experimental, Android)",
        items: [
          "Desactivado por defecto; actívalo en Ajustes. Gemma 4 puede ejecutarse en el propio teléfono: descarga un modelo una vez desde Hugging Face y la voz se queda en el dispositivo, sin servidor de voz",
          "Pregunta por el servidor o la pantalla, abre servidores y sesiones, escucha la respuesta de un agente de programación o díctale un prompt; los comandos fuera de una lista corta de comprobaciones de solo lectura necesitan tu sí",
          "Habla con Gemma sin abrir una terminal. Con una conexión activa, busca sesiones o sockets de tmux por parte del nombre o pídele que lea la pantalla sin escribir en la terminal",
          "Los controles para detener, continuar, repetir o saltar una respuesta de voz solo aparecen cuando se puede usar cada acción",
          "O aloja la voz en tu propio servidor SSH con Linux, con conversaciones por Mensajes o En vivo y el asistente del servidor, Codex o Claude; la entrada al terminal y los cambios en multiplexores requieren una autorización aparte",
          "Gemma requiere un teléfono compatible de 64 bits y una descarga independiente del modelo de unos 2.6–3.7 GB. Las descargas en conexiones de uso medido requieren confirmación, y una descarga por Wi-Fi se pausa si pasa a una conexión de uso medido",
          "Continúa una conversación pausada desde la página Voz, la notificación o el botón Reproducir de los auriculares. Una pausa causada por otra app que toma el control del audio termina cuando finaliza ese audio",
          "Pide a Gemma que lea tu borrador, te diga el nombre del socket de tmux actual o lea la salida de otra sesión sin cambiar de sesión",
          "Si el asistente de voz retiene la tecla Intro, elige «Revisar y enviar» antes de que pase un minuto. Comprueba el agente, el terminal y el borrador antes de enviar Intro sin volver a escribir el texto",
          "Gemma se retira de la memoria tras cinco minutos de inactividad, o uno si Android necesita memoria. Se vuelve a cargar automáticamente con la siguiente petición"
        ]
      },
      {
        "title": "Chat con agentes de programación (Android)",
        "items": [
          "Abre Chat para una conversación de Claude Code o Codex que ya se ejecute en tu servidor; sigue el panel actual de tmux o busca y selecciona una conversación por su título",
          "Las respuestas formateadas incluyen código que puedes copiar, tablas, listas de tareas y enlaces. Tus instrucciones aparecen resaltadas con navegación anterior/siguiente",
          "Arrastra la barra de desplazamiento o toca una marca para volver a una instrucción. Selecciona y copia texto de las tablas",
          "Chat y la entrada de la terminal comparten un borrador. Envía instrucciones y adjunta archivos después de instalar los hooks del agente que se ofrecen; puede que aún tengas que autorizar al proveedor o recargar",
          "Chat instala un pequeño auxiliar en el servidor y necesita Python 3.8 o posterior. Nunca inicia ni reinicia el agente de programación",
          "Pon en cola hasta 16 peticiones por panel mientras el agente trabaja o espera tu aprobación. Chat las envía en orden a la conversación original",
          "Cambiar de conversación o perder la conexión pausa el envío. Antes de reanudarlo, revisa la conversación y elimina de la cola las peticiones cuyo envío sea incierto. Cerrar el panel o detener la aplicación vacía la cola",
          "Al abrir Chat o el asistente de voz se bloquean las correcciones tardías del teclado en el terminal"
        ]
      },
      {
        "title": "Plantillas de instrucciones (experimental, Android)",
        "items": [
          "Desactivado por defecto: activa Ajustes → General → Plantillas de instrucciones y después abre Instrucciones en Inicio o en el menú de un servidor guardado",
          "Guarda una instrucción, un servidor, una carpeta de proyecto, Claude Code o Codex y una zona horaria; programa la ejecución a diario, entre semana, en días seleccionados o cada 1–12 horas",
          "Las ejecuciones son de solo lectura y necesitan Python 3.8 o posterior, cron y un agente con la sesión iniciada en el servidor. La app instala un auxiliar y una entrada de crontab",
          "Sincroniza plantillas y resultados por SSH, consulta la salida y el estado o elige Ejecutar ahora, Pausar y Eliminar del servidor. Un modelo Gemma descargado puede redactar o revisar una instrucción",
          "Las plantillas se cifran en el teléfono y se excluyen de las copias de seguridad. Desactivar la función no detiene las programaciones del servidor; elimínalas del servidor primero"
        ]
      },
      {
        title: "Asistente de voz (iOS)",
        items: [
          "Servicio de voz SSH · Usa el servicio de voz de Mobile SSH en el servidor de este terminal. Si se habilita, el asistente puede leer el terminal actual, pero en esta versión no puede escribir comandos ni cambiar de servidor.",
          "En este dispositivo · A partir de iOS 26, Apple Intelligence responde en el dispositivo en idiomas compatibles tras descargar el modelo. Puedes interrumpir la respuesta. Las preguntas siguientes pueden usar hasta seis intercambios completos.",
          "Preguntar al asistente sin conexión · Siri puede abrir el asistente. Su acción independiente de preguntas sin conexión no accede al terminal. Siri puede procesar la voz en línea.",
          "Beta privada de TestFlight · Mostrar la salida del terminal → Leer en voz alta. Lee o selecciona el último texto visible sin modelo de lenguaje ni servidor de voz. Vuelve a abrir el asistente tras reconectar."
        ]
      }
    ],
    security:
      "Nota de seguridad: la app actual guarda los perfiles de servidor y las credenciales localmente en el dispositivo (en iOS los secretos se guardan en el Keychain del sistema). No ofrece sincronización en la nube. Protege el dispositivo con un bloqueo de pantalla fuerte y evita guardar credenciales en dispositivos compartidos."
  },
  compare: {
    metaTitle: "Comparativa de clientes SSH para móviles | Mobile SSH",
    metaDescription:
      "Compara Mobile SSH con Termius, ConnectBot, ServerBox, Blink Shell y Termux. Descubre terminales serie y agentes de programación para móviles.",
    eyebrow: "Opciones SSH móviles",
    h1: "Comparativa de clientes SSH para móviles",
    intro:
      "ConnectBot en Android y Blink Shell en iOS admiten SSH y Mosh. ServerBox monitoriza servidores, Termius permite compartir hosts en equipo y Termux ejecuta herramientas de Linux en Android. Compara cada aplicación con Mobile SSH.",
    need: "Necesidad",
    compareWith: "Comparar Mobile SSH con",
    allApps: "Todas las aplicaciones",
    rows: [
      {
        need: "Propósito principal",
        mobileSsh: "SSH, SFTP, VNC y tmux en Android e iOS. Android también ofrece chat con agentes de programación y consolas serie.",
        termux: "Emulador de terminal y entorno Linux para Android con paquetes APT.",
        termius: "SSH, SFTP, Mosh y Telnet en móviles y ordenadores. Mosh requiere un servidor compatible.",
        connectbot: "Cliente de código abierto para SSH y Mosh en Android.",
        serverbox: "Monitorización de servidores con terminales SSH y Mosh.",
        blink: "SSH, Mosh y herramientas Unix locales en iPhone y iPad."
      },
      {
        need: "Estilo de configuración",
        mobileSsh: "Guarda servidor y credenciales, elige bastiones si los necesitas y conecta con verificación de identidad previa a la autenticación.",
        termux: "Instala paquetes como OpenSSH, configura herramientas de shell y trabaja desde una línea de comandos al estilo Linux.",
        termius: "Starter guarda tus conexiones en una bóveda local gratuita. Pro añade sincronización entre dispositivos y Team incluye una bóveda compartida.",
        connectbot: "Guarda el servidor y verifica su clave.",
        serverbox: "Añade un servidor por SSH o usa ServerBox Monitor.",
        blink: "Guarda un servidor o ejecuta ssh directamente."
      },
      {
        need: "Controles de terminal móviles",
        mobileSsh: "Amplía con dos dedos o usa un teclado externo. En Android y las betas recientes de iOS puedes ocultar por separado la barra y las teclas extra en pantalla completa.",
        termux: "Entorno de terminal potente; el comportamiento depende de las herramientas y la configuración instaladas.",
        termius: "Complemento de teclado móvil, gestos, pestañas, autocompletado, snippets y una UX de terminal pulida.",
        connectbot: "Mantén visibles Ctrl, Esc y las flechas.",
        serverbox: "Toca dos veces una tecla modificadora para bloquearla. Ajusta el límite del historial de pantalla.",
        blink: "Reasigna teclas y personaliza los atajos."
      },
      {
        need: "Transferencia de archivos",
        mobileSsh: "SFTP de doble panel, historial de carpetas tmux y archivos compartidos entrantes y remotos en ambas plataformas; iOS recuerda carpetas externas de Archivos.",
        termux: "Utiliza herramientas de línea de comandos como scp, sftp, rsync o utilidades de archivos instaladas.",
        termius: "Funciones integradas de SFTP y gestión de hosts/claves.",
        connectbot: "Envía y recibe archivos por SSH con ZMODEM.",
        serverbox: "Pega una imagen para subirla e insertar su ruta o explora los archivos por SFTP.",
        blink: "Usa SFTP en la app Archivos o ejecuta scp."
      },
      {
        need: "Trabajo multi-sesión",
        mobileSsh: "Hasta ocho paneles. Android permite comparar sesiones en horizontal. Al reconectar SSH, Android y las betas privadas de iOS descartan las pulsaciones pendientes.",
        termux: "Utiliza multiplexores como tmux dentro de Termux o en shells remotos.",
        termius: "Pestañas y vista dividida según la plataforma y el plan.",
        connectbot: "Cambia entre terminales abiertas.",
        serverbox: "Divide la pantalla y escribe en varios paneles a la vez.",
        blink: "Usa pestañas y varias ventanas en el iPad."
      },
      {
        need: "Modelo de datos",
        mobileSsh: "Los perfiles y las credenciales se guardan en el dispositivo. Ambas apps permiten respaldar ajustes y perfiles VPN. La confianza en los servidores SSH permanece en el dispositivo.",
        termux: "Sistema de archivos al estilo Linux y paquetes dentro del entorno de la app Termux.",
        termius: "Bóvedas cifradas para hosts, claves, snippets, reglas de reenvío, known hosts y uso compartido en equipo.",
        connectbot: "Ajustes del servidor en el dispositivo, con opción de copia de seguridad de Android.",
        serverbox: "Copias cifradas y sincronización por WebDAV o iCloud.",
        blink: "Sincronización opcional de servidores guardados con iCloud."
      },
      {
        need: "Mejor caso de uso",
        mobileSsh: "Quieres una app sencilla en Android o iOS para conectarte a servidores, transferir archivos y mantener sesiones activas.",
        termux: "Quieres un entorno de línea de comandos completo en Android y te resulta cómodo instalar y configurar paquetes.",
        termius: "Quieres sincronización entre dispositivos, funciones de productividad pulidas, bóvedas y colaboración.",
        connectbot: "Revisar servidores y abrir túneles SSH en Android.",
        serverbox: "Vigilar el consumo de recursos y gestionar contenedores.",
        blink: "Programar en un iPad con teclado externo."
      }
    ],
    cards: [
      {
        title: "Elige Mobile SSH cuando",
        body: "Quieres acceso SSH directo desde tu teléfono o tableta — Android o iOS — sin montar un entorno Linux completo ni una cuenta sincronizada en la nube. Es especialmente apropiado para servidores guardados, SFTP, sesiones de tmux y flujos rápidos de túnel local."
      },
      {
        title: "Elige Termux cuando",
        body: "Necesitas gestor de paquetes, shells, compiladores, scripting, rsync, curl, Git, Python, Node.js u otras herramientas al estilo Linux directamente en el dispositivo Android."
      },
      {
        title: "Elige Termius cuando",
        body: "Quieres un espacio de trabajo SSH comercial y multiplataforma con bóveda cifrada sincronizada, uso compartido en equipo, gestión de llaveros, snippets y una app coherente en varios dispositivos."
      }
    ],
    alternativesHeading: "¿Qué terminal te conviene?",
    hardwareHeading: "Terminales serie para Android",
    alternatives: {
      connectbot: "Para mantener la sesión al cambiar de red en Android, ConnectBot ofrece Mosh y Mobile SSH ofrece Eternal Terminal. Cada uno requiere su propio software en el servidor.",
      serverbox: "ServerBox combina monitorización, Docker y controles de paneles de tmux. En Mobile SSH, Android y las betas recientes de iOS comparten etiquetas de sesión que se pueden buscar si usan el mismo socket de tmux.",
      blink: "Blink Shell sincroniza ubicaciones SFTP con Archivos en el iPhone y el iPad. En las betas recientes de Mobile SSH, desliza hacia abajo en un panel SFTP para actualizar solo ese lado.",
      serialUsb: "Serial USB Terminal ofrece una consola por líneas para microcontroladores conectados por USB. Mobile SSH también admite USB/UART en Android y permite ajustar los baudios, la paridad y los bits de parada.",
      serialBluetooth: "Mobile SSH se conecta a dispositivos Bluetooth Classic SPP vinculados en Android. Para UART por BLE, comprueba si Serial Bluetooth Terminal admite tu adaptador."
    },
    sources: "Fuentes",
    yes: "Sí",
    no: "No",
    featureHeading: "Función por función",
    featureRows: [
      { category: "Conexión",          feature: "Funciona en Android e iOS",                         mobile: "yes",     termux: "Solo Android", termius: "yes", connectbot: "Solo Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Conexión",          feature: "Perfiles de servidor guardados",                   mobile: "yes",     termux: "mediante ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Conexión",          feature: "Búsqueda de servidores guardados",                  mobile: "yes",     termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Carpetas / grupos de servidores",                   mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sin documentar", serverbox: "Etiquetas", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Selector Añadir sesión con búsqueda primero",       mobile: "Android", termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Múltiples direcciones por servidor (roaming LAN/VPN)", mobile: "yes", termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Registros de credenciales reutilizables",           mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Claves SSH", serverbox: "yes", blink: "Claves SSH" },
      { category: "Conexión",          feature: "La pantalla de inicio lista a qué volver",          mobile: "yes",     termux: "no",           termius: "parcial", connectbot: "parcial", serverbox: "Espacios de trabajo", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Lista de sesiones de tmux sin conexión (no hace falta conectarse)", mobile: "yes", termux: "no", termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Nombres de servidor mostrados en lugar de la dirección", mobile: "yes", termux: "mediante ssh config",        termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Conexión",          feature: "Registro de inicios de sesión",                     mobile: "yes",     termux: "no",           termius: "Pro", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Transporte por proxy de Teleport (experimental)",   mobile: "Android", termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión",          feature: "Hosts IPv6 y destinos de reenvío",                  mobile: "yes",     termux: "yes",          termius: "parcial", connectbot: "parcial", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión", feature: "Terminal serie", mobile: "Android · USB/UART", termux: "termux-usb + otras herramientas", termius: "Android", connectbot: "Sin documentar", serverbox: "Proxmox VE / libvirt", blink: "Sin documentar" },
      { category: "Conexión", feature: "Puerto serie por Bluetooth Classic (dispositivos emparejados, SPP)", mobile: "Android", termux: "Sin documentar", termius: "Sin documentar", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión", feature: "Telnet (sin cifrar)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión", feature: "Informes USB HID en hexadecimal", mobile: "Android", termux: "termux-usb + otras herramientas", termius: "Sin documentar", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Conexión", feature: "Opciones para conexiones lentas", mobile: "Modo de conexión lenta (activado por defecto en Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",          feature: "Terminal SSH",                                       mobile: "yes",     termux: "mediante OpenSSH",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "Emulación xterm-256color",                          mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",          feature: "Búfer de desplazamiento configurable (1000–50 000 líneas)",      mobile: "configurable · Límite de memoria compartido en Android",     termux: "configurable", termius: "parcial", connectbot: "configurable", serverbox: "configurable", blink: "Sin documentar" },
      { category: "Terminal", feature: "Leer en voz alta la salida de la terminal", mobile: "Gemma (Android) · beta privada de iOS", termux: "termux-tts-speak", termius: "Sin documentar", connectbot: "Sin documentar", serverbox: "Lector de pantalla", blink: "Sin documentar" },
      { category: "Terminal",          feature: "Búsqueda en la terminal (búfer de desplazamiento)", mobile: "yes",     termux: "no",           termius: "no", connectbot: "parcial", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Terminal",          feature: "Fila de teclas extra (ESC/TAB/CTRL/…)",             mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "Ajuste de texto con pellizco",                      mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Sin documentar", blink: "yes" },
      { category: "Terminal",          feature: "Doble toque para pantalla completa",                mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "parcial", blink: "Sin documentar" },
      { category: "Terminal",          feature: "URL que se pueden tocar en la salida de la terminal", mobile: "yes",     termux: "parcial",      termius: "yes", connectbot: "yes", serverbox: "Sin documentar", blink: "parcial" },
      { category: "Terminal",          feature: "Selección de texto: copiar / compartir / todo",     mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "parcial", serverbox: "parcial", blink: "parcial" },
      { category: "Terminal",          feature: "Compatibilidad con teclado por hardware / Bluetooth", mobile: "yes",   termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "Integración con el shell (OSC 133)",                mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Terminal",          feature: "Imágenes en línea (gráficos Kitty)",                mobile: "yes",     termux: "no",           termius: "no", connectbot: "yes", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Terminal",          feature: "Glifos de mosaico dibujados por la app (chafa, arte ANSI)", mobile: "yes", termux: "depende de la fuente", termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Terminal",          feature: "El toque actúa como clic en las TUI con modo de ratón", mobile: "yes", termux: "yes",      termius: "no", connectbot: "parcial", serverbox: "Sin documentar", blink: "parcial" },
      { category: "Terminal",          feature: "Representación de glifos Nerd Font / powerline",     mobile: "yes",     termux: "configurable", termius: "parcial", connectbot: "configurable", serverbox: "configurable", blink: "configurable" },
      { category: "Sesiones",          feature: "Varias sesiones SSH simultáneas",                   mobile: "hasta 8", termux: "yes",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sesiones",          feature: "Disposición en cuadrícula",                         mobile: "yes",     termux: "mediante tmux", termius: "Pestañas y vista dividida", connectbot: "Sin documentar", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sesiones",          feature: "Desplazamiento compatible con tmux",                mobile: "yes",     termux: "yes",          termius: "no", connectbot: "Sin documentar", serverbox: "parcial", blink: "tmux (mouse on)" },
      { category: "Sesiones",          feature: "Sugerencias para volver a adjuntarse a tmux al reconectar", mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "Conexión automática a la sesión", blink: "tmux attach" },
      { category: "Sesiones",          feature: "Alertas de agente (Claude Code / Codex)",           mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "OSC 7501", blink: "Sin documentar" },
      { category: "Sesiones", feature: "Poner en cola mensajes en Chat para Claude Code o Codex", mobile: "Android · 16 por panel", termux: "Sin documentar", termius: "Sin documentar", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Notificación permanente con lista de sesiones",      mobile: "Android", termux: "parcial",      termius: "no", connectbot: "Android", serverbox: "Android", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Servicio en primer plano y wake lock",              mobile: "Android", termux: "yes",          termius: "parcial", connectbot: "Android", serverbox: "Android", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Reconexión automática con retroceso",               mobile: "yes",     termux: "mediante autossh", termius: "yes", connectbot: "Reconexión automática", serverbox: "Reconexión automática", blink: "Sin documentar" },
      { category: "Archivos",          feature: "Interfaz de transferencia SFTP integrada",          mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Z-Modem (sin SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Archivos",          feature: "Explorador local + remoto de doble panel",          mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sin documentar", serverbox: "parcial", blink: "Sin documentar" },
      { category: "Archivos",          feature: "Cola de subida / descarga",                         mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sin documentar", serverbox: "parcial", blink: "Files.app" },
      { category: "Archivos",          feature: "Renombrar / borrar / crear en remoto",              mobile: "yes",     termux: "sftp",           termius: "yes", connectbot: "mediante CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Archivos",          feature: "Vista de permisos de archivos remotos",             mobile: "yes",     termux: "sftp (ls -l)",           termius: "Sin documentar", connectbot: "mediante CLI", serverbox: "yes", blink: "mediante CLI" },
      { category: "Archivos",          feature: "Ordenar por nombre o fecha por host",               mobile: "yes",     termux: "no",           termius: "parcial", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Túneles",           feature: "Reenvío local de puertos",                          mobile: "yes",     termux: "mediante CLI",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Túneles",           feature: "Túneles guardados con el perfil del servidor",      mobile: "yes",     termux: "mediante ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Túneles",           feature: "Añadir / quitar túneles en tiempo de ejecución",   mobile: "yes",      termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "Sin documentar", blink: "ControlMaster" },
      { category: "Claves",            feature: "Autenticación por contraseña",                      mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Claves",            feature: "Autenticación por clave privada",                   mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Claves",            feature: "Generación de claves en el dispositivo",            mobile: "yes",     termux: "mediante ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Claves",            feature: "Compartir / guardar clave pública generada",        mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Sin documentar", blink: "ssh-copy-id" },
      { category: "Copia de seguridad", feature: "Exportar / importar copia de seguridad",          mobile: "yes",     termux: "mediante termux-backup", termius: "bóveda en la nube Pro", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Sincronización opcional)" },
      { category: "Copia de seguridad", feature: "Copia de seguridad local cifrada",                mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Copia de seguridad", feature: "Sin cuenta requerida",                            mobile: "yes",     termux: "yes",          termius: "parcial", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Privacidad y coste", feature: "SSH, SFTP y reenvío local de puertos gratuitos",                            mobile: "yes",     termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + Túneles", serverbox: "yes", blink: "Prueba gratuita" },
      { category: "Privacidad y coste", feature: "Sin anuncios",                                    mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Sin documentar" },
      { category: "Privacidad y coste", feature: "Desactivar analíticas",                           mobile: "yes", termux: "sin analíticas", termius: "parcial", connectbot: "GitHub · sin analíticas", serverbox: "yes", blink: "Sin documentar" },
      { category: "Privacidad y coste", feature: "Datos solo locales (sin sincronización en la nube)", mobile: "yes", termux: "yes",          termius: "Starter", connectbot: "Copia de seguridad (Android)", serverbox: "Sincronización opcional", blink: "Sincronización opcional" },
      { category: "Privacidad y coste", feature: "Pantalla segura (bloquear la captura de pantalla)", mobile: "Android · iOS (grabación y duplicación)",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Eternal Terminal (sesiones resilientes)",             mobile: "yes",     termux: "mediante CLI",      termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Instalación automática de etserver por SSH",          mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Gestor de sesiones de tmux",                          mobile: "yes",     termux: "mediante CLI",      termius: "no", connectbot: "mediante CLI", serverbox: "yes", blink: "mediante CLI" },
      { category: "Sesiones", feature: "Búsqueda de sesiones de tmux por etiqueta", mobile: "Android · iOS (TestFlight)", termux: "Sin documentar", termius: "Sin documentar", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Sesiones",          feature: "Gestores de sesiones de herdr y Zellij",              mobile: "yes"    , termux: "mediante CLI",      termius: "no", connectbot: "mediante CLI", serverbox: "mediante CLI", blink: "mediante CLI" },
      { category: "Sesiones",          feature: "Respuestas con un toque a un agente bloqueado",       mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "Sin documentar", blink: "Sin documentar" },
      { category: "Complementos",      feature: "Compatibilidad con complementos",                     mobile: "yes",     termux: "mediante paquetes", termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" },
      { category: "Complementos",      feature: "Catálogo de complementos bajo demanda",               mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sin documentar", serverbox: "yes", blink: "Sin documentar" }
    ],
    agentAppsHeading: "Mobile SSH vs apps de agentes de programación de IA",
    agentAppsIntro:
      "Mobile SSH se conecta directamente por SSH. Android e iOS comparten las etiquetas de las sesiones de tmux al usar el mismo servidor y socket. En Chat para Android, puedes poner mensajes en cola mientras Claude Code o Codex trabajan o esperan tu aprobación. Chat los envía en orden a la conversación original y pausa la cola si cambias de conversación o te desconectas.",
    agentAppsRows: [
      { feature: "Chat con el agente o transcripción en directo", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Poner mensajes en cola mientras trabaja el agente", mobile: "Android · 16 por panel", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Sin documentar", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Admite varios agentes de programación", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Solo Codex", claude: "Solo Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Proveedores compatibles", paseo: "Proveedores compatibles + ACP" },
      { feature: "Se ejecuta en tu propia máquina (no en la nube de un proveedor)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "SSH directo — sin relé en la nube", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Solo en ordenador", paseo: "Solo en ordenador/CLI" },
      { feature: "Terminal SSH general (ejecuta cualquier comando)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal del ordenador vinculado", t3code: "Terminal del equipo vinculado", paseo: "Terminal mediante daemon" },
      { feature: "Transferencia de archivos SFTP", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Sin documentar", happy: "no", moshi: "Documentación contradictoria", orca: "Solo en ordenador", t3code: "Sin documentar", paseo: "Sin documentar" },
      { feature: "Reenvío local de puertos", mobile: "yes", cursor: "Sin documentar", copilot: "Sin documentar", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Vistas previas de desarrollo (Pro)", orca: "Solo en ordenador", t3code: "Solo en ordenador", paseo: "Vistas previas de servicios HTTP" },
      { feature: "Gestor de sesiones de tmux", mobile: "yes", cursor: "Sin documentar", copilot: "Sin documentar", chatgpt: "no", claude: "no", onepilot: "Sin documentar", happy: "no", moshi: "Pro", orca: "Sin documentar", t3code: "Sin documentar", paseo: "Sin documentar" },
      { feature: "Funciona con un agente que hayas instalado tú", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Avisos del agente (cuando un agente conectado necesita tu respuesta)", mobile: "yes", cursor: "yes", copilot: "Sin documentar", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "Cuenta de T3 Connect", paseo: "yes" },
      { feature: "Aprobar/denegar las solicitudes del agente con un toque", mobile: "yes", cursor: "Permitir una vez (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro tras la prueba", orca: "Agentes compatibles", t3code: "yes", paseo: "Agentes compatibles" },
      { feature: "Cero configuración de servidor o SSH", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Vinculación con ordenador", moshi: "no", orca: "Vinculación con ordenador", t3code: "Servidor + vinculación", paseo: "Daemon + vinculación" },
      { feature: "Android e iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "Solo iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Sin cuenta requerida", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay requiere una cuenta", t3code: "LAN/Tailscale; T3 Connect requiere una cuenta", paseo: "yes" },
      { feature: "Sin muro de pago Pro (todas las funciones gratis)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "plan gratuito", claude: "no", onepilot: "no", happy: "plan gratuito", moshi: "no", orca: "yes", t3code: "plan gratuito", paseo: "yes" },
      { feature: "Código abierto", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat requiere Python 3.8 o posterior en el servidor. Para enviar mensajes o archivos también necesitas los hooks del agente. Happy, Orca, T3 Code y Paseo se conectan a un programa complementario. Tanto ChatGPT (Codex Remote) como Claude (Remote Control) permiten controlar su propio agente en tu equipo.",
    agentAppsSourcesNote: "Grok Build (Cursor) requiere un plan con Cloud Agents. Remote Control puede ejecutar herramientas en tu equipo. GitHub Mobile permite aprobar solicitudes de una sesión local de Copilot CLI. Según las políticas de tu organización, los planes de pago de Copilot admiten tareas en la nube, ejecutores propios de GitHub Actions y versiones preliminares de Claude y Codex. Moshi menciona SFTP en Google Play y documenta las subidas por SCP. Los proveedores de agentes pueden cobrar por separado. Revisado el 31 de diciembre de 2026.",
  },
  privacy: {
    metaTitle: "Política de privacidad | Mobile SSH",
    metaDescription:
      "Cómo trata Mobile SSH los datos, identidades, copias, tráfico SSH/VPN, archivos, voz, plantillas de prompt, estadísticas y permisos en Android e iOS.",
    eyebrow: "Privacidad",
    h1: "Política de privacidad",
    intro:
      "Mobile SSH guarda su configuración en tu dispositivo y conecta a los servidores y servicios que eliges. No necesita cuenta Mobile SSH ni sincronización en la nube. Los clientes VPN opcionales de Android e iOS también llevan tráfico seleccionado del dispositivo por tus servidores. En Android, el asistente de voz experimental puede ejecutar un modelo de voz en tu teléfono, y las plantillas de prompt experimentales pueden ejecutarse de forma programada en tus propios servidores; ambos siguen desactivados hasta que los activas.",
    sections: [
      {
        heading: "Información almacenada en tu dispositivo",
        body: "Los datos guardados incluyen perfiles de servidores, credenciales, claves privadas, identidades de host, bastiones, reglas de túnel, instantáneas de sesiones, historial de acceso, rutas de archivos, permisos de carpetas y ajustes de la app. Android e iOS también almacenan configuraciones VPN/proxy y sus secretos. Los secretos de iOS usan el Llavero. Android cifra el inventario con una clave respaldada por Keystore, pero puede guardarlo en texto sin cifrar si el cifrado no está disponible; el almacenamiento de perfiles WireGuard, Shadowsocks y OpenVPN exige cifrado. La copia de Android en la nube está desactivada. Los registros de depuración opcionales se almacenan localmente. Android también guarda plantillas de prompt y borradores (cifrados), páginas recientes del Chat con agentes de programación y resultados de ejecuciones de prompts (hasta 30 días, fuera de las copias), marcadores e historial del navegador integrado, credenciales de nube que pides recordar a Configuración de VPN (cifradas con Keystore, nunca entregadas a plugins) y cualquier modelo de voz que descargues."
      },
      {
        heading: "Información enviada a través de la red",
        body: "La autenticación SSH va a los servidores y bastiones configurados después de verificar sus identidades. Terminal, SFTP, VNC y reenvíos llegan a los destinos elegidos. Los catálogos y descargas de plugins contactan con sus fuentes. Los perfiles VPN/proxy de Android e iOS pueden enviar tráfico de otras apps y DNS por SSH, WireGuard, Shadowsocks u OpenVPN según las rutas. Este tráfico no se envía a estadísticas ni almacenamiento en la nube de Mobile SSH. Cuando tocas Descargar para un modelo de voz en el dispositivo, la app obtiene el archivo de Hugging Face; Hugging Face recibe una solicitud de descarga normal, no tu voz, tus servidores ni tus credenciales. Con el plugin opcional Configuración de VPN, la app usa las credenciales de nube que introduces para enviar solicitudes que crean, comprueban o eliminan servidores directamente desde el teléfono al proveedor de nube que eliges."
      },
      { heading: "Conexiones directas (Android)", body: "Telnet envía contraseñas y datos sin cifrar. Úsalo solo en una red de confianza. Las credenciales SSH guardadas se mantienen aparte." },
      { heading: "Asistente de voz en Android (experimental)", body: "El asistente de voz es experimental y está desactivado por defecto; no hace nada hasta que lo activas en Ajustes. El micrófono graba solo mientras está activa una conversación que iniciaste, mientras mantienes pulsado un botón de micrófono o mientras grabas un perfil de voz; Android muestra una notificación mientras una conversación puede escuchar. Con Gemma en este teléfono, la voz se reconoce y se responde en el dispositivo: el audio y las transcripciones no se envían a Mobile SSH, a un servidor de voz ni a Google. Los comandos que propone Gemma se ejecutan solo en el servidor que controla la conversación y solo después de que los confirmes, salvo una lista corta de comprobaciones de solo lectura. Un prompt que dictas para Claude Code o Codex se escribe en ese agente en tu servidor solo después de que lo confirmes o toques Enviar; el agente lo trata entonces como un prompt escrito en su terminal y lo envía a su proveedor con tu cuenta. Las respuestas se leen con voces de texto a voz instaladas en tu teléfono; si falta una, la app puede pedir al motor de voz del teléfono que la descargue. Con un servidor de voz propio, el audio, las transcripciones y las respuestas van a ese servidor: por tu conexión SSH si la app lo instaló en uno de tus servidores guardados, o por una conexión cifrada (wss) si introduces la dirección de un servidor de voz personalizado. Ese servidor puede enviarlos a los proveedores de voz o de IA que configuraste allí, según sus condiciones. Si usas la voz de ElevenLabs, el teléfono usa la clave de API guardada en el plugin de ElevenLabs para obtener un token de un solo uso de ElevenLabs y entrega solo ese token a tu servidor de voz, que envía el texto de la respuesta a ElevenLabs para leerlo en voz alta. El reconocimiento de voz de Android y el dictado del teclado los gestiona el proveedor de voz de tu teléfono, que puede usar servicios en línea. Un perfil de voz para reconocer tu voz se envía solo a tu servidor de voz y se guarda allí. El audio de voz nunca se envía a la analítica; las grabaciones de depuración lo incluyen solo si lo activas por separado." },
      { heading: "Plantillas de prompt en Android (experimental)", body: "Las plantillas de prompt son una función experimental que sigue desactivada hasta que la activas en Ajustes. Las plantillas se guardan cifradas en el teléfono y no se incluyen en las copias. Cuando un servidor guardado tiene plantillas, la app instala un pequeño programa auxiliar en tu carpeta personal de ese servidor y añade una línea marcada a tu crontab de usuario, que lo ejecuta cada minuto. El auxiliar guarda copias de las plantillas y de sus resultados en el servidor y las ejecuta con la herramienta de línea de comandos Claude Code o Codex ya instalada y con sesión iniciada allí; esa herramienta envía el prompt y los archivos que lee a su proveedor, con tu cuenta y según las condiciones de ese proveedor. Las ejecuciones son de solo lectura. El teléfono sincroniza las plantillas y lee los resultados por SSH cuando te conectas, y guarda los resultados cifrados hasta 30 días. Escribir o revisar una plantilla con Gemma ocurre en el teléfono. Quitar del servidor elimina el auxiliar y su línea de crontab, y también puede borrar las plantillas y el historial de ejecuciones guardados en el servidor. Mobile SSH no recibe tus plantillas, prompts ni resultados." },
      { heading: "Chat con agentes de programación en Android", body: "Para mostrar conversaciones de Claude Code o Codex, la app sube un pequeño programa auxiliar a tu servidor y lee allí por SSH los archivos de sesión de los agentes. El auxiliar puede guardar en caché páginas de conversación en tu carpeta personal, y el teléfono conserva las páginas recientes en el almacenamiento privado de la app hasta 30 días, fuera de las copias. Si instalas los hooks de agentes, el auxiliar añade entradas de Mobile SSH a la configuración de hooks de los agentes en ese servidor. El texto que envías desde el Chat llega a ese agente en tu servidor, que lo trata como un prompt escrito en su terminal. Los mensajes en cola se mantienen en la memoria del panel hasta que se envían o eliminan. Cerrar el panel vacía la cola." },
      { heading: "Configuración de VPN en la nube en Android", body: "El plugin opcional Configuración de VPN crea un servidor WireGuard en una cuenta de nube tuya. La propia app usa las credenciales que introduces para firmar solicitudes solo a ese proveedor; los plugins no las reciben. Si eliges recordarlas, se guardan en este dispositivo cifradas con Android Keystore. El servidor, su configuración y cualquier cargo pertenecen a tu cuenta de nube hasta que los elimines. Una configuración de cliente exportada o un código QR contiene una clave privada." },
      {
        heading: "Transferencia de archivos y acceso al almacenamiento",
        body: "Las transferencias usan los archivos y carpetas elegidos sin permiso general de almacenamiento. Android conserva la autorización de la carpeta. iOS usa la carpeta de la app o recuerda una de Archivos e importa documentos, fotos y archivos compartidos mediante interfaces del sistema. El proveedor elegido puede guardar datos en su nube. Abrir o compartir envía el archivo a la app o destino que eliges."
      },
      {
        heading: "Registros y solución de problemas",
        body: "Los intentos de inicio se registran localmente al conectar. La depuración es opcional: Android advierte que incluye cada tecla, contraseñas también, y exporta un archivo. iOS registra direcciones, fallos, reconexiones, cambios de red y diagnósticos tmux. Revisa antes de compartir: pueden revelar detalles de servidores y, en Android, secretos escritos."
      },
      { heading: "Analítica de uso", body: "Android e iOS requieren tu consentimiento expreso en cada dispositivo. Las copias no lo transfieren. Cuando la analítica está activada, Mobile SSH en Android envía a Aptabase interacciones con las funciones (incluidos el uso de VPN/proxy y el tipo de multiplexor de terminal), diagnósticos de conexión, versiones de la aplicación y del sistema operativo, modelo del dispositivo, idioma y un identificador temporal de sesión a través de HTTPS para mejorar la aplicación. iOS envía datos similares del dispositivo y la sesión al abrir la app, iniciar conexiones, generar claves, cambiar de multiplexor o abrir escritorios remotos. Excluye la actividad VPN. Aptabase procesa la dirección IP y el User-Agent de la solicitud para determinar el país o la región y un identificador seudónimo diario; no almacena la dirección IP original ni el User-Agent con los datos de analítica. Los eventos no incluyen tráfico de navegación, consultas DNS, direcciones de servidores, nombres de usuario, credenciales, comandos, contenido de archivos, audio de voz, transcripciones, prompts ni plantillas. Todas las funciones están disponibles sin analítica. Al desactivar la analítica en Ajustes se detiene la recopilación, se borran los eventos pendientes y se intenta cancelar las solicitudes en curso. Los datos ya recibidos por Aptabase se conservan. Consulta el [acuerdo de tratamiento de datos de Aptabase](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Copias que exportas",
        "body": "En Android e iOS, las copias completas incluyen inventario, ajustes y perfiles de VPN y proxy con sus secretos. Una frase de contraseña cifra el archivo; sin ella contiene contraseñas y claves privadas en texto plano. Eliges dónde guardarlo o compartirlo. Se excluyen confianza SSH, sesiones activas y permisos de carpetas. La vista previa muestra secciones y ajustes de seguridad que se aplicarán. No se incluyen plantillas de prompt, modelos de voz descargados, ajustes del host de voz, credenciales de Configuración de VPN ni el historial guardado del Chat o de ejecuciones. La configuración del modo de conexión lenta y de USB HID se queda en el dispositivo original y se excluye de las copias de Android."
      },
      {
        "heading": "Enrutamiento VPN en Android",
        "body": "La VPN requiere autorización de Android y continúa hasta detenerla o que el sistema la termine. Solo funciona una VPN de dispositivo; un proxy SOCKS local puede acompañar otra. SSH transporta TCP/DNS y bloquea otro UDP asignado. Detener, cambiar o terminar la app acaba la protección anterior; Mobile SSH no garantiza VPN permanente ni bloqueo."
      },
      { heading: "Asistente de voz (iOS)", body: "En modo local, el dictado y las respuestas se quedan en el dispositivo. En modo servidor, los mensajes van por SSH a tu servicio de voz. Compartir la salida visible está activado por defecto. Desactívalo si hay datos confidenciales. Siri puede abrir el asistente. Su acción independiente de preguntas sin conexión no accede al terminal. Siri puede procesar la voz en línea." }
    ],
    permissionsHeading: "Permisos",
    permissions: [
      { label: "Internet", body: "se usa para conexiones SSH, archivos, escritorio, VPN y plugins, y estadísticas activadas." },
      { label: "Wake lock y Wi-Fi lock", body: "se usan en Android para mantener activas las sesiones SSH mientras el dispositivo duerme." },
      { label: "Servicio en primer plano y notificaciones", body: "se usan en Android para gestionar conexiones activas en segundo plano; en iOS, las notificaciones se usan para las alertas de agente." },
      { label: "Acceso a archivos", body: "se concede mediante selectores del sistema de carpetas, documentos y fotos; iOS puede recordar una carpeta externa de Archivos. Ninguna plataforma pide acceso general al almacenamiento." },
      {
        "label": "Autorización VPN (Android / iOS)",
        "body": "necesaria antes de que un cliente integrado dirija tráfico del dispositivo. Un proxy solo SOCKS no ocupa la conexión VPN del sistema. iOS pide permiso aparte para instalar la configuración VPN. Restaurar una copia no otorga permiso para usar la VPN."
      },
      {
        "label": "USB y NFC (Android)",
        "body": "se usan con claves FIDO2 físicas para registro o firma SSH, con permiso USB y confirmación de toque/PIN según corresponda."
      },
      { label: "USB serie / UART · USB HID (Android)", body: "Android pide acceso a cada adaptador USB o dispositivo HID. La aplicación procesa los informes HID localmente y borra el historial visible al desconectar." },
      { label: "Bluetooth (Android)", body: "El permiso de dispositivos cercanos permite seleccionar y conectar un dispositivo Bluetooth Classic SPP vinculado. La aplicación no busca dispositivos ni solicita tu ubicación." },
      { label: "Micrófono (Android)", body: "se usa solo para las conversaciones de voz y el pulsar para hablar que inicias, y para grabar un perfil de voz. Se muestra una notificación mientras una conversación puede escuchar." },
      { label: "Ajustes de audio (Android)", body: "se usan para reproducir el asistente por el teléfono, el altavoz, los auriculares o el audio del coche." },
      { label: "Asistente predeterminado (Android, opcional)", body: "si eliges Mobile SSH como asistente del teléfono, una pulsación larga en los auriculares puede iniciar o reanudar una conversación, también con el teléfono bloqueado; el texto de la conversación queda oculto hasta que desbloqueas." },
      { label: "Transferencia de datos en segundo plano (Android)", body: "mantiene en marcha una configuración de VPN guiada cuando sales de su pantalla." },
      { label: "Micrófono (iOS)", body: "Permite el acceso al micrófono y al reconocimiento de voz en los ajustes de iOS para usar el dictado, o escribe tu mensaje. Servicio de voz SSH · Revisa el texto antes de enviarlo. El dictado usa el reconocimiento de voz de Apple y puede enviar audio a Apple." }
    ],
    securityHeading: "Responsabilidades de seguridad",
    securityBody:
      "Protege el dispositivo y las copias exportadas. Para comprobar una nueva clave de host SSH, desactiva la confianza automática en Android o iOS antes de la primera conexión. Confirma la huella con el administrador por un canal de confianza. Investiga claves cambiadas antes de reemplazarlas. Pantalla segura bloquea capturas y grabaciones en Android; iOS oculta la vista previa del selector y la grabación/duplicación, pero no puede bloquear capturas manuales.",
    contactHeading: "Contacto",
    contactBody: "Contacto de soporte: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Documentación | Mobile SSH",
    metaDescription: "Documentación de usuario de Mobile SSH para Android e iOS.",
    eyebrow: "Guía de usuario",
    h1: "Documentación de Mobile SSH",
    intro:
      "Guías de identidad SSH, bastiones, terminales/VNC, multiplexores, SFTP, copias, túneles locales y clientes VPN de Android, con sus diferencias entre plataformas.",
    cards: [
      { slug: "getting-started",  title: "Primeros pasos",            text: "Instala, verifica identidades, configura bastiones y claves y guarda tu configuración." },
      { slug: "terminal",         title: "Terminal",                  text: "Usa controles del terminal, tmux, herdr, Zellij, alertas de agentes y escritorios VNC." },
      { slug: "file-transfer",    title: "Transferencia de archivos", text: "Transfiere archivos, recuerda carpetas y comparte con sesiones u otras apps." },
      { slug: "port-forwarding",  title: "Reenvío de puertos",        text: "Configura túneles locales y SSH VPN, SOCKS5, WireGuard, Shadowsocks y OpenVPN en Android." },
      { slug: "troubleshooting",  title: "Solución de problemas",     text: "Diagnostica problemas de identidad, bastiones, terminal, transferencias, copias y VPN." },
      {"slug":"cloud-vpn","title":"Máquinas virtuales en la nube y wg-easy","text":"Crea una máquina virtual con IP pública, conéctate por SSH e instala wg-easy, con explicaciones sobre disponibilidad de plugins y eliminación de recursos."}
    ]
  },
  docsNav: {
    home: "Inicio de docs",
    gettingStarted: "Primeros pasos",
    terminal: "Terminal",
    fileTransfer: "Transferencia de archivos",
    portForwarding: "Reenvío de puertos",
    troubleshooting: "Solución de problemas",
    cloudVpn: "Máquinas virtuales en la nube y wg-easy"
  },
  about: {
    metaTitle: "Acerca de | Mobile SSH",
    metaDescription: "Acerca de Mobile SSH: versión, autor, licencia y avisos de código abierto del cliente SSH para Android e iOS.",
    eyebrow: "Acerca de",
    h1: "Acerca de Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC y multiplexores para Android e iOS, con copias locales, identidades verificadas y bastiones. Android también incluye claves de seguridad físicas.",
    appHeading: "Acerca de la app",
    versionLabel: "Versión",
    iosChannel: "Beta privada de TestFlight",
    authorLabel: "Autor",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Licencia",
    licenseValue: "Apache 2.0",
    websiteLabel: "Sitio web",
    privacyLabel: "Política de privacidad",
    privacyLinkText: "Política de privacidad",
    noticesHeading: "Avisos de código abierto",
    noticesIntro: "Mobile SSH está construido sobre las siguientes bibliotecas de código abierto y componentes de terceros. Cada uno se usa bajo su licencia correspondiente.",
    notices: [
      { name: "JSch (mwiede fork) — Android",        license: "BSD 3-clause", url: "https://github.com/mwiede/jsch", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "usb-serial-for-android — Android", license: "MIT", url: "https://github.com/mik3y/usb-serial-for-android", licenseUrl: "/licenses/usb-serial-for-android-MIT.txt" },
      { name: "JZlib (bundled in JSch) — Android",   license: "BSD 3-clause", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "jBCrypt (bundled in JSch) — Android", license: "ISC", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "Ed25519 / Ed448 Java — Android",      license: "CC0 (public domain)", url: "https://github.com/str4d/ed25519-java", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "StringFog — Android",                 license: "Apache 2.0", url: "https://github.com/megatronking/stringfog", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "SwiftNIO & SwiftNIO SSH — iOS",       license: "Apache 2.0", url: "https://github.com/apple/swift-nio-ssh", licenseUrl: "https://github.com/apple/swift-nio-ssh/blob/main/LICENSE.txt" },
      { name: "Swift Crypto — iOS",                  license: "Apache 2.0", url: "https://github.com/apple/swift-crypto", licenseUrl: "https://github.com/apple/swift-crypto/blob/main/LICENSE.txt" },
      { name: "WireGuard Android — Android", license: "Apache-2.0", url: "https://github.com/WireGuard/wireguard-android", licenseUrl: "/licenses/wireguard-android-APACHE-2.0.txt" },
      { name: "wireguard-go — Android", license: "MIT", url: "https://github.com/WireGuard/wireguard-go", licenseUrl: "/licenses/wireguard-go-MIT.txt" },
      { name: "Go / golang.org/x/crypto / golang.org/x/net / golang.org/x/sys — Android", license: "BSD-3-Clause", licenseUrl: "/licenses/wireguard-third-party-notices.txt" },
      { name: "hev-socks5-tunnel / hev-socks5-core / hev-task-system — Android", license: "MIT", url: "https://github.com/heiher/hev-socks5-tunnel", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "lwIP — Android", license: "BSD-3-Clause", url: "https://savannah.nongnu.org/projects/lwip/", licenseUrl: "/licenses/android-third-party-notices.txt" },
      { name: "shadowsocks-rust — Android", license: "MIT / Apache-2.0 / BSD / ISC / Unicode-3.0", url: "https://github.com/shadowsocks/shadowsocks-rust", licenseUrl: "/licenses/shadowsocks-NOTICES.txt" },
      { name: "OpenVPN 3 Core — Android", license: "MPL-2.0", url: "https://github.com/OpenVPN/openvpn3", licenseUrl: "/licenses/openvpn3-MPL-2.0.txt" },
      { name: "mbed TLS — Android", license: "Apache-2.0", url: "https://github.com/Mbed-TLS/mbedtls", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "Asio — Android", license: "BSL-1.0", url: "https://github.com/chriskohlhoff/asio", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "LZ4 / xxHash — Android", license: "BSD-2-Clause", licenseUrl: "/licenses/openvpn-NOTICES.txt" },
      { name: "LiteRT-LM — Android", license: "Apache-2.0", url: "https://github.com/google-ai-edge/LiteRT-LM", licenseUrl: "/licenses/litert-lm-LICENSE.txt" },
      { name: "LiteRT NPU runtimes (Google Tensor, Qualcomm) — Android", license: "Apache-2.0", url: "https://github.com/google-ai-edge/LiteRT", licenseUrl: "/licenses/litert-npu-runtime-LICENSE.txt" },
      { name: "Qualcomm QNN runtime — Android", license: "Qualcomm AI Stack License (proprietary)", licenseUrl: "/licenses/qnn-runtime-NOTICE.txt" },
      { name: "OkHttp / Okio — Android", license: "Apache-2.0", url: "https://github.com/square/okhttp", licenseUrl: "https://github.com/square/okhttp/blob/master/LICENSE.txt" },
      { name: "ZXing — Android", license: "Apache-2.0", url: "https://github.com/zxing/zxing", licenseUrl: "https://github.com/zxing/zxing/blob/master/LICENSE" },
      { name: "AndroidX JavaScriptEngine / Browser — Android", license: "Apache-2.0", url: "https://github.com/androidx/androidx", licenseUrl: "https://github.com/androidx/androidx/blob/androidx-main/LICENSE.txt" },
      { name: "Opus — Android", license: "BSD-3-Clause", url: "https://opus-codec.org/", licenseUrl: "/licenses/opus-BSD-3-Clause.txt" },
      { name: "Markwon — Android", license: "Apache-2.0", url: "https://github.com/noties/Markwon", licenseUrl: "/licenses/markwon-APACHE-2.0.txt" },
      { name: "commonmark-java — Android", license: "BSD-2-Clause", url: "https://github.com/commonmark/commonmark-java", licenseUrl: "/licenses/commonmark-java-BSD-2-Clause.txt" },
      { name: "AndroidSVG — Android", license: "Apache-2.0", url: "https://github.com/BigBadaboom/androidsvg", licenseUrl: "/licenses/androidsvg-APACHE-2.0.txt" },
    ],
    openvpnSourceHeading: "Código fuente de OpenVPN",
    openvpnSourceBody: "OpenVPN 3 Core se utiliza bajo MPL 2.0. Descarga el código fuente cubierto y las versiones exactas de sus dependencias, los textos de las licencias y la información de compilación nativa.",
    openvpnSourceLabel: "Descargar archivo de código fuente",
    certificatesHeading: "Certificados",
    apkCertificateLabel: "Certificado de firma del APK de instalación directa (PEM)",
    apkCertificateBody: "Este certificado público identifica al firmante del APK de instalación directa de Mobile SSH. Google Play puede firmar las descargas con otro certificado.",
    serverCertificateBody: "Los certificados de servidores SSH y VPN deben proceder de tu administrador del servidor o proveedor de VPN. Verifica sus huellas digitales por un canal de confianza; este certificado de firma no es una CA de VPN.",
    signingHelpLabel: "Documentación de firma de Android",
    contactHeading: "Contacto",
    contactBody: "Contacto de soporte: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
