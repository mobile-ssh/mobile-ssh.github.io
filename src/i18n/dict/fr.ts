import type { Dict } from "../types";

export const fr: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Langue",
    languageSwitcher: "Changer de langue"
  },
  nav: {
    blog: "Blog",
    home: "Accueil",
    features: "Fonctionnalités",
    docs: "Documentation",
    compare: "Comparer",
    about: "À propos",
    privacy: "Confidentialité"
  },
  footer: {
    discordCommunity: "Communauté Mobile SSH sur Discord",
    beta: "Bêta-test",
    tagline: "Flux SSH, SFTP et terminal ciblés pour les appareils Android et iOS.",
    documentation: "Documentation",
    comparison: "Comparaison",
    privacy: "Confidentialité",
    contact: "Contact",
    feedback: "Commentaires"
  },
  home: {
    metaTitle: "Mobile SSH — Client SSH pour Android et iOS",
    metaDescription:
      "Gérez vos sessions SSH, partagez des étiquettes tmux et transférez des fichiers par SFTP sur Android et iOS. Mettez vos messages en attente sur Android ou ouvrez l’assistant avec Siri sur iPhone.",
    eyebrow: "Client SSH pour Android et iOS",
    h1: "Mobile SSH",
    intro:
      "Gérez vos serveurs avec SSH, SFTP et VNC. Retrouvez une session tmux par son étiquette sur Android ou iOS. Sur Android, mettez des messages en attente pour Claude Code ou Codex. Sur iPhone, demandez à Siri d’ouvrir l’assistant vocal.",
    versionLine: "{count} langues · Code source Android {version} · iOS {iosVersion} · Bêta privée TestFlight",
    ctaDocs: "Lire la documentation",
    ctaPlay: "Disponible sur Google Play",
    ctaIos: "Obtenir la bêta iOS sur TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone et iPad",
    advantagesHead: "Pourquoi Mobile SSH",
    advantagesIntro: "Conçu autour des points faibles habituels des clients SSH mobiles.",
    advantages: [
      { title: "Pas de version Pro, pas de pubs", text: "Toutes les fonctions dans la même app. Pas de paywall qui cache les workflows essentiels derrière un Pro, pas de bannières publicitaires dans le terminal." },
      { title: "Vos identifiants sur votre appareil", text: "Les serveurs et identifiants enregistrés restent sur votre appareil. Mobile SSH n'impose ni compte ni coffre-fort cloud ; les serveurs et comptes cloud auxquels vous vous connectez restent les vôtres." },
      { title: "Hôtes enregistrés, connexion en un tap", text: "Ajoutez un hôte une fois et reconnectez-vous en un tap — clé, port et tunnels configurés inclus." },
      { title: "Alertes agent, et une réponse en un tap", text: "Sachez à l'instant où Claude Code, Codex ou un autre agent a besoin de vous : le panneau passe à l'ambre, un badge dans la barre d'outils compte ceux qui attendent, et la liste Agents répond à l'invite en un tap — sans rien saisir dans le terminal." },
      { title: "Touches terminal au-dessus du clavier", text: "Une rangée de treize touches — ESC, TAB, CTRL, flèches, Home, End, PgUp, PgDn — qui passe à une deuxième ligne au lieu de défiler, pour que rien ne reste hors écran. Ajoutez F1–F12, des combinaisons Ctrl ou vos propres séquences d'échappement depuis une palette de préréglages." },
      { title: "Redirection de ports sans commandes", text: "Les tunnels sont liés au profil serveur et s'activent automatiquement à la connexion." },
      { title: "Résiste au verrouillage et au changement de réseau", text: "Attribuez plusieurs adresses à un serveur enregistré — une IP LAN domestique et une IP VPN — et Mobile SSH compose celle qui répond, en essayant d'abord la dernière qui a fonctionné, et se reconnecte dès que le réseau change. Sur Android, un service de premier plan et des wake locks gardent les shells actifs malgré l'écran éteint ; sur iOS, la reconnexion automatique et le rattachement tmux automatique vous ramènent là où vous étiez." },
      { title: "Eternal Terminal", text: "Un transport ET optionnel garde le shell distant actif malgré les coupures réseau, la mise en veille et les changements d'IP. Pas d'etserver sur l'hôte ? Mobile SSH peut l'installer pour vous via SSH." },
      { title: "Extensible par plugins", text: "Parcourez un catalogue public et installez des plugins à la demande pour ajouter de nouveaux workflows. Chaque plugin est téléchargé et vérifié par SHA-256 dans le stockage privé de l'app." }
    ],
    sectionAHead: "Conçu pour l'usage SSH mobile",
    sectionAIntro:
      "Mobile SSH raccourcit le chemin d'administration habituel : enregistrer un serveur, se connecter, garder les sessions vivantes, déplacer des fichiers au besoin et revenir vite aux terminaux actifs.",
    features: [
      { title: "Terminal SSH", text: "Terminal xterm-256color avec couleurs vraies 24 bits, italiques, recherche dans le terminal, intégration shell OSC 133 et zoom du texte par pincement — plus une police et un jeu de couleurs configurables ainsi que les glyphes powerline/d'icônes Nerd Font sur Android et iOS." },
      { title: "Connexions directes (Android)", text: "Accédez à une console via USB/UART ou un appareil Bluetooth Classic associé, ou examinez les rapports USB HID. Réservez Telnet aux réseaux de confiance. Chaque option est désactivée par défaut." },
      { title: "Grille multi-sessions", text: "Jusqu'à huit sessions SSH dans une grille redimensionnable — tapotez un panneau pour le focaliser, double-tapez pour le plein écran, pincez pour redimensionner le texte." },
      { title: "Liens cliquables", text: "Les URL dans le terminal sont soulignées et s'ouvrent dans le navigateur d'un tapotement — pas besoin de copier ni de changer d'application." },
      { title: "Dossiers et noms de serveurs", text: "Organisez les serveurs enregistrés en groupes repliables, et donnez à un serveur un nom qui s'affiche à la place de son adresse. L'adresse revient dès qu'un nom serait ambigu, pour que les lignes ne se confondent jamais." },
      { title: "Alertes agent", text: "Les agents se signalent via le terminal : l'app sait donc lequel est bloqué et sur quoi. Répondez depuis la liste Agents en un tap ; les alertes se remplacent au lieu de s'empiler, et en tapoter une ouvre le panneau qui a sonné." },
      { title: "Clés privées", text: "Utilisez un mot de passe ou une clé privée, et générez des clés Ed25519 ou ECDSA sur l’appareil (également RSA sur Android). Android prend aussi en charge les clés de sécurité FIDO2 USB/NFC et le transfert d’agent SSH par serveur." },
      { title: "Transfert SFTP", text: "Parcourez les fichiers locaux et distants, mettez les transferts en file d'attente, renommez, supprimez et consultez les permissions. Sur Android, reprenez, réessayez ou recommencez les transferts échoués et suivez les envois depuis l'en-tête du terminal." },
      { title: "Redirection de ports", text: "Enregistrez des spécifications de tunnel locales avec un profil de serveur et elles s'ouvrent automatiquement à la connexion — y compris après une reconnexion sur un nouveau réseau, sans avoir à les reconstruire à la main." },
      { title: "Workflow de reconnexion", text: "Changez de réseau et les sessions recomposent aussitôt au lieu d'attendre l'expiration d'une route morte, et une session en backoff se réveille dès qu'un réseau utilisable apparaît. Sur iOS, un serveur qui a cessé de répondre en silence est repéré et reconnecté." },
      { title: "Sauvegarde et restauration", text: "Sauvegardez serveurs, identifiants et réglages, avec chiffrement facultatif par phrase secrète et aperçu Fusionner/Remplacer. Les deux plateformes sauvegardent les profils VPN. Les sauvegardes Android et iOS actuelles partagent un format commun et conservent les réglages propres à chaque plateforme lorsqu’ils sont pris en charge." },
      { title: "Eternal Terminal", text: "Connectez-vous via Eternal Terminal (ET) pour des sessions qui survivent aux coupures réseau, à la mise en veille et aux changements d'IP — avec installation automatique optionnelle d'etserver via SSH." },
      { title: "Gestionnaires de multiplexeurs", text: "Connectez, renommez, créez, divisez, agrandissez ou fermez des sessions avec les gestionnaires tmux, herdr et Zellij sur les deux plateformes. Un bouton commun ouvre les gestionnaires disponibles ; chaque serveur enregistré définit la session à rejoindre à la connexion." },
      { title: "Plugins", text: "Parcourez et installez des extensions vérifiées par somme de contrôle. Sur Android, mettez-les à jour depuis leur catalogue d'origine en conservant réglages et données, puis examinez les modifications de la configuration guidée avant de les approuver." },
      {
        "title": "Identités et hôtes de rebond",
        "text": "Accédez aux serveurs via des bastions enregistrés sur les deux plateformes. Les identités des hôtes SSH sont vérifiées avant l’authentification. Les deux plateformes font automatiquement confiance aux nouvelles clés d’hôte sans certificat par défaut, proposent d’exiger une approbation et refusent les clés modifiées."
      },
      {
        "title": "Bureaux distants",
        "text": "Ouvrez un bureau VNC via SSH sur Android et iOS, avec commandes tactiles, clavier, presse-papiers et réglage de la résolution distante lorsque le serveur le permet."
      },
      {
        "title": "Clients VPN et proxy",
        "text": "Gérez les profils SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks et OpenVPN depuis l’écran d’accueil sur Android et iOS. Android propose aussi une tuile de réglages rapides et le plugin VPN Setup pour votre serveur WireGuard."
      },
      {
        "title": "Chat avec des agents de programmation sur Android",
        "text": "Lisez une conversation Claude Code ou Codex existante et répondez-y, avec réponses mises en forme, code copiable et pièces jointes. Chat partage le brouillon du terminal et ne démarre ni ne redémarre jamais l'agent. Mettez les messages suivants en attente pendant que l’agent travaille."
      },
      {
        "title": "Modèles de prompts planifiés",
        "text": "Expérimental sur Android et désactivé par défaut : planifiez des tâches Claude Code ou Codex en lecture seule sur votre serveur. Consultez les résultats, lancez une exécution immédiate, mettez en pause ou supprimez la planification du serveur."
      },
      {
        "title": "La voix selon vos choix",
        "text": "Utilisez Gemma 4 sur Android ou Apple Intelligence sur un iPhone compatible. Les deux applis peuvent aussi se connecter à un service vocal sur votre propre serveur SSH."
      }
    ],
    multiHead: "Un écran, plusieurs shells actifs",
    multiP1:
      "La vue terminal peut contenir plusieurs sessions SSH actives en grille. Sélectionnez un panneau pour saisir, utilisez la rangée de touches supplémentaires pour les contrôles du terminal, pincez pour ajuster la taille du texte et double-tapez un panneau pour le mettre en plein écran.",
    multiP2:
      "L'écran d'accueil répond à la question « où puis-je reprendre ? » — les connexions actives à l'instant, et les sessions tmux qui attendent sur vos serveurs enregistrés, reconstituées depuis un instantané stocké pour s'afficher même sans aucun réseau.",
    multiAlt:
      "Mobile SSH sur un téléphone affichant deux sessions SSH actives dans une vue côte à côte en écran partagé.",
    sftpHead: "SFTP quand le terminal ne suffit pas",
    sftpBody:
      "Parcourez les dossiers locaux et distants, mettez les transferts en file d’attente, mémorisez le dossier distant de chaque session tmux et ouvrez les fichiers distants dans d’autres applications. Les deux plateformes reçoivent des fichiers partagés dans les sessions de terminal ; iOS peut mémoriser un dossier choisi dans Fichiers.",
    sftpCtaGuide: "Guide du transfert de fichiers",
    sftpCtaAll: "Toutes les fonctionnalités",
    sftpAlt: "Écran de transfert de fichiers de Mobile SSH sur un téléphone avec panneaux local et distant.",
    galleryHead: "Voyez-le sur un vrai appareil",
    galleryIntro:
      "Captures réalisées sur des téléphones Android et des iPhone — les écrans que vous utiliserez pour ajouter des serveurs, travailler dans des terminaux, lancer plusieurs sessions et déplacer des fichiers en SFTP.",
    carouselPrev: "Capture précédente",
    carouselNext: "Capture suivante",
    carouselDot: "Aller à la position {n}",
    videoHead: "Voir en action",
    videoIntro: "Courtes démonstrations sur les deux plateformes. Android : l'écran d'accueil qui montre ce que vous pouvez reprendre, une barre d'outils de session qui n'affiche que ce dont dispose le serveur, l'envoi d'un fichier directement dans l'invite, puis les gestionnaires tmux, herdr et Zellij. iOS : l'ouverture directe sur une session de terminal en direct et l'écran d'accueil auquel vous revenez.",
    videoAlt: "Démonstration Android de l'écran d'accueil listant les sessions tmux à reprendre, de la barre d'outils de session, de l'ajout d'un fichier directement dans l'invite et des gestionnaires de sessions tmux, herdr et Zellij",
    videoIosAlt: "Démonstration iOS de l'ouverture de Mobile SSH sur une session de terminal SSH en direct, puis du retour à l'écran d'accueil, avec le gestionnaire tmux, les Paramètres et les autres écrans de l'application",
    muxHead: "Une vidéo par gestionnaire de sessions",
    muxIntro:
      "Les vidéos de présentation montrent tmux, herdr et Zellij. Ces enregistrements plus longs détaillent les commandes de sessions, fenêtres, onglets et volets sur les deux plateformes, avec un serveur réel.",
    muxItems: [
        {
          text: "Sessions, fenêtres et volets atteints depuis l'écran d'accueil, une session signalée par une cloche parce que quelque chose y réclame de l'attention. Attachez une fenêtre et le terminal en cours la suit ; créez une fenêtre et nommez-la, sans jamais taper de raccourci préfixe.",
          androidAlt: "Démo Android du gestionnaire tmux : la liste de sessions en cache de l'écran d'accueil, puis sessions, fenêtres et volets, l'attachement d'une fenêtre que le terminal suit, et la création d'une fenêtre nommée.",
          iosAlt: "Démo iOS du gestionnaire tmux : les sessions tmux avec leur ancienneté et une cloche sur celle qui attend une saisie, puis fenêtres et volets, chaque ligne proposant Ouvrir, Renommer et Tuer."
        },
        {
          text: "Espaces de travail, onglets et volets portant un véritable état d'agent : l'un travaille, l'autre est bloqué et attend une personne. Prévisualisez le bloqué, répondez-lui depuis le téléphone, et voyez herdr le reclasser en travail, puis en terminé.",
          androidAlt: "Démo Android du gestionnaire herdr : sessions et espaces de travail étiquetés avec l'état de l'agent, un agent marqué « needs you », la réponse envoyée depuis le téléphone, et un nouvel espace de travail créé puis renommé.",
          iosAlt: "Démo iOS du gestionnaire herdr : des espaces de travail portant l'état de l'agent et une feuille de réponse qui envoie la saisie à un agent bloqué, suivie d'Entrée."
        },
        {
          text: "Les sessions avec leur ancienneté, puis les onglets et les volets. Prévisualisez la sortie d'un volet, ajoutez un onglet nommé, mettez au premier plan celui qui compte, et attachez-vous — sans rien taper à l'invite.",
          androidAlt: "Démo Android du gestionnaire Zellij : sessions avec leur ancienneté, onglets et volets, prévisualisation de la sortie d'un volet, création d'un onglet nommé et attachement d'une session.",
          iosAlt: "Démo iOS du gestionnaire Zellij : une session avec attacher, renommer, tuer et supprimer, ses onglets, et un volet proposant la prévisualisation et les deux sens de division."
        }
    ],
    demoHead: "Trois autres, filmées sur Android",
    demoIntro:
      "Il n'en existe pas encore de prise iOS. Le même vrai serveur que dans les démos ci-dessus : une session qui survit quand vous quittez l'application, une clé fabriquée sur le téléphone au lieu d'y être saisie, et des serveurs regroupés comme vous vous les représentez.",
    demoItems: [
      {
        title: "La session survit à l'application",
        text: "Android maintient la connexion dans un service de premier plan ; la notification persistante indique le serveur et propose Tout déconnecter. Quittez l’application pendant qu’un journal défile, puis retrouvez la session active. iOS n’accorde qu’un bref délai en arrière-plan, puis se reconnecte et rejoint le multiplexeur.",
        androidAlt:
          "Démo Android d'une session qui continue de tourner en arrière-plan : un journal HTTP en direct qui défile dans le terminal, la demande d'autorisation de notification, la notification persistante nommant le serveur connecté avec Tout déconnecter, puis le passage à l'écran d'accueil du téléphone et le retour au même flux qui arrive toujours."
      },
      {
        title: "Les clés se fabriquent ici, elles ne se saisissent pas",
        text: "Générez une clé Ed25519 sur le téléphone : un libellé, un utilisateur, une phrase secrète facultative. La feuille qui suit affiche la moitié publique à ajouter au fichier authorized_keys d'un serveur, et permet de partager ou d'enregistrer l'une ou l'autre moitié.",
        androidAlt:
          "Démo Android de la génération de clés : la boîte de dialogue Générer une clé SSH avec un libellé, un utilisateur, le type de clé Ed25519 et une phrase secrète, puis la feuille de clé publique proposant de partager ou d'enregistrer la clé."
      },
      {
        title: "Les serveurs vivent dans des dossiers que vous nommez",
        text: "Regroupez les serveurs enregistrés dans des dossiers et repliez ceux dont vous ne vous servez pas. La même prise se termine dans le terminal, où une URL affichée par une commande est soulignée et tapotable au lieu d'être quelque chose à sélectionner à la main.",
        androidAlt:
          "Démo Android des dossiers de serveurs : des serveurs enregistrés regroupés dans des dossiers nommés qui se déplient et se replient, puis un terminal où les URL de la sortie des commandes sont soulignées et tapotables."
      }
    ],
    graphicsHead: "Un graphique animé, dans le terminal",
    graphicsBody:
      "Un GIF de 36 images diffusé via le protocole graphique de Kitty et décodé par l'application au rythme du fichier lui-même, et non avancé de l'extérieur. Puis les séquences d'échappement sur lesquelles un terminal se juge : OSC 8 transforme numéros de build et noms de tableaux de bord en éléments tactiles, OSC 52 laisse la machine distante écrire dans le presse-papiers du téléphone, et OSC 777 déclenche une vraie notification Android.",
    graphicsAlt:
      "Démo Android d'un graphique de latence animé diffusé dans le terminal via le protocole graphique de Kitty, suivi de liens OSC 8, d'une écriture du presse-papiers en OSC 52 et d'une notification OSC 777.",
    lightboxClose: "Fermer",
    lightboxPrev: "Précédent",
    lightboxNext: "Suivant",
    galleryAlts: [
      "Écran d'accueil de Mobile SSH sur un téléphone Android avec une bannière Sessions actives et une liste Continuer de serveurs enregistrés à reprendre, au-dessus des boutons Serveurs, Identifiants, Réglages, À propos et Extensions.",
      "Boîte de dialogue Ajouter un serveur sur un téléphone avec les champs nom du serveur, hôte et port, adresses supplémentaires, identifiants, clé privée et redirections de ports.",
      "Terminal SSH mono-session sur un téléphone montrant le correctif d'un agent de code et une série de tests réussie, sous la barre d'outils de session.",
      "Deux sessions SSH dans une vue côte à côte en écran partagé sur un téléphone.",
      "Quatre sessions SSH dans une grille sur un téléphone, chacune sur un serveur différent, avec le panneau actif mis en évidence.",
      "Écran de transfert SFTP sur un téléphone avec les panneaux Mon téléphone et Hôte distant.",
      "Boîte de dialogue À propos sur un téléphone montrant la version, l'auteur, la licence et le site web.",
      "Boîte de dialogue Générer une clé SSH sur un téléphone avec les champs libellé, utilisateur, type de clé et phrase secrète.",
      "Boîte de dialogue Clé publique sur un téléphone affichant la clé générée avec des options copier, partager et enregistrer.",
      "Écran Serveurs enregistrés affichant les serveurs organisés en groupes de dossiers Travail et Personnel repliables.",
      "Terminal SSH sur un téléphone avec des URL https:// soulignées comme liens cliquables tapotables.",
      "Gestionnaire Zellij sur un téléphone Android listant les sessions, onglets et panneaux avec des boutons pour les attacher, les renommer, les tuer et les activer.",
      "Gestionnaire tmux sur un téléphone listant les sessions, fenêtres et panneaux tmux avec des boutons pour attacher, renommer et basculer.",
      "Écran Plugins sur un téléphone affichant un catalogue de plugins installables avec Tailscale, WireGuard et Claude Code CLI.",
      "Plugin AI Chat sur un téléphone diffusant en continu une réponse d'un modèle llama3.2 local exécuté sur le serveur distant via SSH.",
      "Boîte de dialogue Ajouter un serveur sur un téléphone avec le transport réglé sur Eternal Terminal pour que les sessions survivent aux coupures réseau."
    ],
    galleryIosAlts: [
      "Formulaire de connexion de Mobile SSH sur un iPhone avec les champs serveur, authentification, dossier et transport.",
      "Serveurs enregistrés sur un iPhone organisés en groupes Production et Staging avec recherche de serveurs.",
      "Terminal SSH en direct sur un iPhone avec une barre d'état tmux et la rangée de touches supplémentaires en bas.",
      "Deux sessions SSH empilées dans une grille sur un iPhone avec panneaux focalisables au tap.",
      "Transfert de fichiers sur un iPhone avec les panneaux Mon téléphone et Hôte distant et un journal de transfert terminé.",
      "Authentification par clé sur un iPhone avec une clé Ed25519 générée sur l'appareil et une clé publique copiable.",
      "Gestionnaire tmux sur un iPhone listant sessions et fenêtres avec des actions ouvrir, renommer et tuer — une cloche signale un agent en attente d'intervention.",
      "Terminal SSH sur un iPhone attaché à une fenêtre tmux affichant du code dans un éditeur distant.",
      "Catalogue de plugins sur un iPhone avec Tailscale, WireGuard, Claude Code CLI, VS Code et AI Chat disponibles à l'installation.",
      "Formulaire de connexion sur un iPhone avec le transport réglé sur Eternal Terminal pour que les sessions survivent aux coupures réseau.",
      "Réglages des alertes agent sur un iPhone avec les options vibration, son et écouteurs uniquement.",
      "Écran d'accueil de Mobile SSH sur un iPhone avec une bannière Sessions actives et une ligne Continuer pour revenir à une session en cours, au-dessus des tuiles Serveurs, Identifiants, Journaux, Paramètres, À propos et Plugins."
    ],
    compareHead: "Comparatif des clients SSH mobiles",
    compareIntro:
      "Comparez les clients SSH, les shells locaux et les applications pour agents de programmation. Vérifiez la compatibilité avec votre matériel, où s’exécute votre agent et quelles fonctions nécessitent un abonnement.",
    compareGuideTitle: "Guide de comparaison",
    compareGuideText: "Comparez Mobile SSH à Termius, ConnectBot, ServerBox, Blink Shell et Termux. Découvrez aussi les terminaux série et les agents de programmation sur mobile.",
    privacyTitle: "Politique de confidentialité",
    privacyText: "Quelles données de connexion restent locales et quelles données sont envoyées à vos serveurs.",
    vpnHead: "Un VPN dans votre propre compte cloud",
    vpnBody: "Sur une version Android compatible, l'extension VPN Setup peut créer un serveur cloud, installer wg-easy et importer un client WireGuard, ou utiliser un serveur public existant. Examinez chaque modification sur votre téléphone. Votre compte cloud détient les ressources et prend en charge leur coût de fonctionnement.",
    vpnAlt: "Vidéo promotionnelle du VPN Mobile SSH avec des écrans de démonstration de la configuration cloud et de la gestion des clients, suivis d'illustrations de réseau et d'une précision sur le DNS chiffré",
    vpnTranscriptLabel: "Lire la description des scènes",
    vpnTranscript: "La vidéo montre le choix d’un fournisseur cloud, l’examen d’un déploiement Hetzner, la gestion de profils WireGuard et l’ouverture d’hôtes enregistrés. Les illustrations de réseau montrent une passerelle VPN reliant des appareils, des tunnels WireGuard et des connexions SSH. La scène DNS précise que le DNS chiffré nécessite une configuration séparée et qu’un résolveur peut voir les requêtes. Ce sont des exemples illustrés, sans garantie que la création d’un VPN relie automatiquement tous les réseaux privés. Le message final est : votre cloud, votre VPN.",
    vpnCtaGuide: "Configurez votre VPN",
    vpnCtaProviders: "Choisissez un fournisseur cloud",
    carHead: "Votre machine de développement, depuis le siège passager",
    carAlt: "Animation d’un passager de voiture accédant à un ordinateur de développement à domicile via une passerelle VPN, avec Gemma fonctionnant sur le téléphone",
    carTranscript: "Une voiture se déplace entre des antennes mobiles, avec un téléphone relié à un ordinateur de développement à domicile via une passerelle VPN. Un modèle Gemma 4 installé est représenté sur le téléphone. Quand le signal disparaît, l’animation illustre l’inférence locale pendant que le VPN se reconnecte ; l’accès distant revient avec la connexion. Les adresses IP sont des exemples. Il s’agit d’une illustration, pas d’un test réel du VPN ou du modèle.",
    featuresPromoHead: "Vos outils, dans une seule app",
    featuresPromoAlt: "Mobile SSH sur Android montrant des grilles de terminaux, Chat avec des agents de programmation, SFTP, des différences Git, des gestionnaires de sessions et des serveurs enregistrés",
    featuresPromoTranscript: "Les écrans Android montrent plusieurs terminaux SSH, Chat avec des agents de programmation, des fichiers locaux et distants dans SFTP, des différences Git, des gestionnaires de sessions et des serveurs enregistrés dans des dossiers. L’écran final renvoie au site web de Mobile SSH.",
    everydayHead: "Vos outils, où que vous soyez",
    everydayAlt: "Scènes animées du quotidien avec Mobile SSH dans un avion, dans un bus, en déplacement, en réunion et dans une file d’attente",
    everydayTranscript: "Les scènes illustrées montrent Gemma fonctionnant localement sur un téléphone pendant un vol, puis l’accès par Wi-Fi et VPN à un ordinateur à domicile. D’autres scènes associent un trajet en bus à des sessions de terminal, une pause en déplacement au gestionnaire tmux, une réunion à des différences Git et une file d’attente à des serveurs enregistrés. Ce sont des usages illustrés, pas des tests réels de connexion ou de modèle."
  },
  features: {
    metaTitle: "Fonctionnalités | Mobile SSH",
    metaDescription:
      "Connectez-vous à vos serveurs avec SSH, des outils Git distants, SFTP, VNC, des clients VPN et des gestionnaires de sessions.",
    eyebrow: "Liste des fonctionnalités",
    h1: "Fonctionnalités de Mobile SSH",
    intro:
      "Connectez-vous à vos serveurs avec SSH, des outils Git distants, SFTP, VNC, des clients VPN et des gestionnaires de sessions. Utilisez Gemma 4 sur Android ou Apple Intelligence sur un iPhone compatible. Les deux applis peuvent aussi se connecter à un service vocal sur votre propre serveur SSH.",
    groups: [
      {
        title: "Plateformes",
        items: [
          "Android 8.0 ou version ultérieure — la disponibilité sur Google Play dépend du canal de diffusion ; les versions de test fermé nécessitent une inscription",
          "iOS 16 ou plus récent sur iPhone et iPad — rejoignez la bêta publique sur TestFlight",
          "Les versions Android et iOS actuelles partagent le format de sauvegarde 2 pour l’inventaire et les réglages ; importer une sauvegarde ne rend pas disponibles les fonctions absentes de la plateforme",
          "Cette liste reflète le code source le plus récent des applications ; la disponibilité varie selon la boutique et la version bêta, et les fonctions expérimentales sont signalées"
        ]
      },
      {
        title: "Connexions",
        items: [
          "Authentification par mot de passe et par clé privée",
          "Clés privées Ed25519, ECDSA (P-256/384/521) et RSA sur Android ; Ed25519 et ECDSA sur iOS. Les deux plateformes ouvrent les clés chiffrées par phrase secrète",
          "Profils de serveur enregistrés avec hôte, port, utilisateur, identifiant, clé privée et tunnels optionnels — clonez un profil pour dupliquer ses réglages dans un nouveau serveur",
          "Donnez un nom à un serveur et la liste l'affiche à la place de son adresse — l'adresse revient dès que deux lignes risqueraient de se ressembler",
          "Recherche parmi les serveurs enregistrés par nom, hôte, port, identifiant ou n'importe laquelle de leurs adresses alternatives",
          "Connectez-vous deux fois à la même machine depuis deux fiches enregistrées et l'application s'en aperçoit : elle compare l'empreinte de la clé d'hôte et propose de les fusionner en un seul serveur multi-adresses",
          "Flux Ajouter une session avec recherche en premier : choisissez un serveur enregistré depuis une page de recherche dédiée et connectez-vous en un tap",
          "Plusieurs adresses par serveur enregistré pour l'itinérance LAN/VPN — composées dans l'ordre, la dernière adresse fonctionnelle essayée en premier, avec reconnexion déclenchée lors d'un changement de réseau",
          "Enregistrements d'identifiants réutilisables sélectionnables lors de la configuration d'un serveur",
          "Un écran d'accueil pensé pour la reprise : les connexions actives à l'instant et les sessions tmux qui attendent sur vos serveurs — issues d'un instantané stocké, elles s'affichent donc sans réseau, chaque ligne portant son âge. Sur iOS, la liste Récents est passée dans l'écran Nouvelle connexion, où un tap préremplit le formulaire",
          "IPv6 de bout en bout : littéraux entre crochets avec port facultatif dans les champs d'adresse, et destinations IPv6 entre crochets dans les règles de redirection de ports",
          "Journal des tentatives de connexion, réussies et échouées, enregistrant l'adresse exacte composée et, en cas d'échec, la raison",
          "Transport proxy Teleport (expérimental, Android) : connectez-vous avec nom d'utilisateur, mot de passe et OTP ou importez un fichier de configuration ou d'identité Teleport, parcourez les nœuds du cluster, puis exécutez terminaux, SFTP, tmux et plugins par le tunnel du proxy",
          "Hôtes de rebond SSH enregistrés sur les deux plateformes, avec chaînes ordonnées jusqu’à huit sauts après expansion ; chaque saut utilise ses propres identifiants et vérifications d’identité",
          "Transfert d’agent SSH sur Android : activez-le par serveur pour permettre aux programmes distants de demander des signatures aux clés enregistrées, avec approbation facultative avant utilisation ; les clés privées restent sur le téléphone",
          "Clés de sécurité FIDO2 sur Android via USB ou NFC : enregistrez ou importez des identifiants de clé de sécurité OpenSSH et répondez aux demandes de contact et de code PIN"
        ]
      },
      {
        title: "Connexions directes (Android)",
        items: [
          "Paramètres → Général → Connexions directes — Activez les terminaux voulus et ouvrez-en un depuis l’accueil. Ils sont désactivés par défaut. Quitter le terminal ou passer l’application en arrière-plan coupe la connexion.",
          "Les connexions USB série et USB HID nécessitent un téléphone compatible avec le mode hôte USB.",
          "USB série / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Choisissez le port et réglez le débit, les bits de données, la parité et les bits d’arrêt selon votre appareil. Le réglage par défaut est 115200 8N1. Autorisez l’accès USB à la demande.",
          "Bluetooth série (SPP) — Associez d’abord un appareil série Bluetooth Classic dans les paramètres Bluetooth.",
          "Telnet transmet les mots de passe et les données sans chiffrement. Utilisez-le uniquement sur un réseau de confiance. Saisissez l’hôte et le port (23 par défaut). Les identifiants SSH enregistrés restent séparés.",
          "Paramètres → Général → USB HID — Affichez USB HID sur l’écran d’accueil pour consulter et envoyer les rapports du périphérique. Les clés de sécurité USB fonctionnent indépendamment de ce réglage."
        ]
      },
      {
        title: "Terminal",
        items: [
          "Comportement de terminal de type VT100/xterm-256color avec couleurs vraies 24 bits et italiques — le shell reçoit TERM=xterm-256color et COLORTERM=truecolor",
          "Choisissez 1,000, 5,000, 10,000 ou 50,000 lignes d'historique, avec 5,000 par défaut. Sur Android, les terminaux SSH et directs partagent une limite de mémoire. Si elle est atteinte, ils gardent les lignes les plus récentes. Les changements concernent les nouveaux volets.",
          "Recherche dans le terminal — cherchez dans le scrollback et l'écran visible et sautez d'une occurrence à l'autre (Android et iOS)",
          "Intégration shell (OSC 133) : passez d'une invite à l'autre, sélectionnez la sortie complète d'une commande — l'erreur de compilation 300 lignes plus haut, pas seulement la dernière — et soyez alerté lorsqu'une commande longue se termine (Android et iOS)",
          "Images en ligne dans le terminal via le protocole graphique Kitty, qui survivent au zoom par pincement et au reformatage au lieu de disparaître (Android et iOS)",
          "L’application dessine les blocs, le braille et les sextants : chafa, timg et l’art ANSI remplissent correctement la grille sur Android et iOS",
          "Le toucher envoie des clics aux programmes de terminal qui suivent la souris sur les deux plateformes, avec glissement facultatif ; iOS propose aussi un réglage pour positionner le curseur à la place",
          "Sur iOS, balayez dans tmux pour faire défiler un programme plein écran qui demande la souris. À l’invite du shell, le geste ouvre le mode copie de tmux.",
          "L'en-tête du panneau indique le répertoire de travail réel du panneau, demandé à tmux ou signalé par le shell via OSC 7 (Android / iOS)",
          "Rangée de treize touches supplémentaires — ESC, TAB, CTRL, flèches, Home, End, PgUp, PgDn, bascule clavier — qui passe à une deuxième ligne plutôt que de défiler, le reste étant replié dans un menu de débordement pour qu'aucune touche ne sorte de l'écran",
          "Personnalisez la rangée sur Android et iOS : ajoutez depuis une palette d'environ 45 préréglages dont F1–F12, des combinaisons Ctrl et des symboles ; supprimez, réorganisez, masquez, définissez vos propres touches de séquences d'échappement et réinitialisez aux valeurs par défaut, avec aperçu en direct",
          "Tap pour focus, option « tap pour afficher le clavier », actions de copie et tout copier",
          "Pincement pour redimensionner le texte avec resize du terminal distant",
          "Mode plein écran d'un panneau au double-tap",
          "Sur Android en mode paysage, touchez le nom d’un serveur pour changer de session ou comparer deux sessions côte à côte. L’ouverture du clavier donne plus de place au terminal actif",
          "Appuyez longuement pour sélectionner du texte dans le terminal, puis choisissez Copier, Coller, Partager ou Tout sélectionner. Android garde Copier et Coller visibles dans la barre de sélection sans redimensionner les volets ; les écrans étroits utilisent des icônes",
          "Presse-papiers OSC 52 — copiez du texte depuis une session tmux ou vim distante directement vers le presse-papiers du téléphone (Android et iOS)",
          "Claviers physiques et dictée vocale sur les deux plateformes ; iOS active Dictée et suggestions par défaut, avec correction automatique. Désactivez ce mode pour saisir directement dans le terminal",
          "Prise en charge des claviers externes et Bluetooth sur Android et iOS, y compris flèches, touches de fonction et combinaisons Ctrl/Alt",
          "Collage entre crochets (bracketed paste) pour que le contenu multi-lignes du presse-papiers ne soit pas exécuté automatiquement",
          "La police Nerd Font intégrée affiche sur Android et iOS les glyphes d'icônes powerline, starship, devicon et Material Design que la police système afficherait autrement comme des cases vides",
          "Les caractères CJK larges, les emoji et les caractères combinants sont mesurés et affichés correctement sur Android et iOS, y compris les grappes de graphèmes et les liants de largeur nulle (zero-width joiners)",
          "Police de terminal configurable (police monospace du système, JetBrains Mono ou Source Code Pro) et jeu de couleurs ANSI (Solarized, Gruvbox, Dracula, Nord) sur Android et iOS, appliqués en direct aux panneaux ouverts",
          "Réglez la taille du texte du terminal dans les réglages ou par pincement. Sur Android et dans les bêtas iOS récentes, les couleurs du terminal suivent par défaut le thème de l’app. Solarized passe du clair au sombre. Désactivez cette option pour garder une palette fixe.",
          "Les indicateurs de débit et de connexion sans réponse aident à distinguer une commande distante occupée d’une connexion bloquée ; assombrissement et vibrations sont facultatifs",
          "Sur Android, le mode connexion lente est activé par défaut pour réduire le délai de saisie. Les sorties volumineuses peuvent mettre plus de temps à s’afficher. Reconnectez-vous après avoir modifié ce réglage",
          "Les réglages contrôlent les notifications distantes, alertes de fin de commande et lectures distantes du presse-papiers ; ces autorisations sont désactivées par défaut",
          "Les jeux de terminal peuvent activer des gestes directionnels envoyant les touches fléchées sur Android et iOS ; le défilement normal reste le comportement par défaut",
          "Sur Android, réorganisez ou masquez les actions de la barre et ajoutez des raccourcis vers les extensions installées dans Icônes du haut. Recherche et Bureau distant sont masqués par défaut. Sur Android et dans les bêtas iOS récentes, réglez séparément le masquage de la barre et des touches supplémentaires en plein écran. Par défaut, la barre se masque et les touches restent visibles."
        ]
      },
      {
        title: "Sessions",
        items: [
          "Jusqu'à huit sessions SSH simultanées",
          "Disposition en grille pour les sessions actives",
          "Résilience en arrière-plan et au verrouillage d'écran : sur Android, un service de premier plan garde shells et agents en marche même après avoir balayé l'application hors des récentes ; sur iOS, le rattachement tmux automatique rattache votre shell",
          "Keepalives et tentatives de reconnexion avec backoff exponentiel — jusqu'à dix essais, et les échecs sur un réseau que vous avez déjà quitté ne comptent pas dans cette limite",
          "Un changement de Wi-Fi, de réseau mobile ou de VPN relance la connexion immédiatement au lieu d'attendre l'expiration de la route morte, et une session déjà en backoff réessaie dès qu'un réseau utilisable apparaît",
          "Les sondes keepalive sans réponse détectent les serveurs qui ne répondent plus et déclenchent la reconnexion sur Android et iOS",
          "Point d'entrée Sessions actives depuis l'écran d'accueil ; la notification persistante liste les sessions — tapotez pour ouvrir",
          "Suivi des commandes tmux et indications de reprise, avec les choix Automatique, Rien, tmux, herdr ou Zellij par serveur sur Android et iOS ; l’identité de session est conservée lors d’un changement de socket tmux",
          "Les agents se signalent eux-mêmes via le terminal : l'application connaît donc l'agent, l'outil qu'il exécute et s'il est bloqué sur vous — le panneau passe à l'ambre, son en-tête affiche « claude · a besoin de vous » et un badge dans la barre d'outils compte ceux qui attendent",
          "Répondez à la question d'un agent en un tap depuis la liste Agents ; la réponse passe par un canal séparé, elle n'est donc jamais saisie dans ce qui est à l'écran",
          "L'intégration des agents s'exécute sur votre serveur. Chat sur Android propose d'installer les hooks de cycle de vie de Claude Code ou Codex ; iOS fournit Installer le hook d'agent dans les réglages des alertes d'agents",
          "Transport Eternal Terminal (ET) pour des sessions qui survivent aux coupures réseau, à la mise en veille et aux changements d'IP, avec installation automatique optionnelle d'etserver via SSH",
          "Gestionnaire tmux : listez et basculez entre sessions, fenêtres et panneaux — attachez, renommez, créez, divisez, zoomez ou tuez, avec tri par nom/date et un 🔔 pour les agents en attente d'intervention",
          "Étiquetez une session tmux sans la renommer. Sur le même socket tmux, Android et iOS peuvent rechercher les mêmes étiquettes.",
          "Un seul bouton de multiplexeur ouvre les gestionnaires tmux, herdr et Zellij ; Herdr propose aperçus, focus et réponses par volet, et Zellij gère les sessions actives et terminées",
          "Recherchez parmi les sessions, sockets, fenêtres/onglets et volets chargés de tmux, herdr et Zellij, en conservant les résultats dans leur hiérarchie ; les branches distantes non ouvertes ne sont pas recherchées",
          "Le nettoyage tmux d'Android supprime les sockets restants des serveurs arrêtés et oublie les sockets enregistrés dont les fichiers ont disparu ; les sockets utilisés par un serveur tmux à l'écoute sont conservés",
          "Sur Android et dans la bêta privée iOS, le nouveau shell SSH ignore les frappes et collages en attente. Actualisez la liste avant de retenter un changement de session."
        ]
      },
      {
        title: "Fichiers et tunnels",
        items: [
          "Explorateur SFTP à deux panneaux pour fichiers locaux et distants, avec un journal de transfert qui affiche chaque transfert et se fait défiler",
          "Sur iOS, touchez Mon téléphone pour choisir un dossier. Saisissez un chemin via Aller au dossier… dans le menu distant. Tirez chaque volet vers le bas pour l’actualiser",
          "Mettez les envois et téléchargements en file d'attente et partagez des fichiers vers Mobile SSH. Android utilise le terminal ouvert et peut poursuivre les envois après reconnexion ; les envois de l'extension de partage iOS ciblent le dernier serveur auquel la connexion a réussi",
          "Sur Android, si le délai d’ouverture du canal d’envoi SFTP expire, l’application fait une seconde tentative avant d’écrire les données",
          "Envoi et téléchargement récursifs de dossiers entre le téléphone et l'hôte distant",
          "Actions distantes renommer, supprimer, créer, éditer, compresser en .tar.gz, permissions (chmod/chown) et détails",
          "Ouvrez un fichier téléchargé dans une autre application sur les deux plateformes — sur iOS, les téléchargements apparaissent aussi dans l'app Fichiers sous « Sur mon iPhone »",
          "Le transfert de fichiers mémorise les dossiers distants par hôte et session tmux sur les deux plateformes ; iOS mémorise aussi un dossier local externe choisi dans Fichiers",
          "Tri par nom ou par date avec persistance par hôte, et retour rapide aux chemins distants récents",
          "Tailles de fichiers en unités binaires, identiques à ce qu'affiche ls -h dans le terminal de l'onglet d'à côté",
          "Redirection locale de ports enregistrée avec le profil du serveur et activée automatiquement à la connexion",
          "Suit le thème clair ou sombre du système dans toute l'application et l'explorateur de fichiers — choisissez Système, Clair ou Sombre sur Android et iOS",
          "Ajoutez, modifiez ou supprimez des redirections de ports locaux dans une session active sur Android et iOS ; les modifications survivent aux reconnexions sans réécrire le profil de serveur enregistré",
          "Lors de l’envoi de pièces jointes, iOS vérifie la fin du transfert et la taille du fichier avant de publier son nom définitif ou d’insérer son chemin, en préservant les fichiers existants",
          "Pour les transferts échoués, Android propose Reprendre, Réessayer, Recommencer et Tout réessayer, en vérifiant les données partielles avant la reprise. Tirez une liste de fichiers vers le bas pour l'actualiser",
          "Les envois du terminal Android affichent dans l'en-tête la progression, la vitesse, l'état d'attente ou de blocage et Arrêter ; partager un fichier réutilise la fenêtre de terminal ouverte"
        ]
      },
      {
        title: "Localisation",
        items: [
          "Vingt langues dans l’application sur les deux plateformes : arabe, arabe égyptien, bengali, chinois (simplifié et traditionnel), anglais, français, allemand, hindi, indonésien, japonais, marathi, pidgin nigérian, portugais, russe, espagnol, tamoul, télougou, turc et ourdou",
          "Suit la langue du système par défaut, et les Réglages proposent un sélecteur de langue si vous voulez l'application dans une autre langue que celle du téléphone"
        ]
      },
      {
        title: "Clés et sauvegarde",
        items: [
          "Générez de nouvelles clés Ed25519 ou ECDSA sur l'appareil (RSA aussi sur Android), avec une phrase secrète facultative",
          "Android et iOS acceptent les fichiers de clé privée jusqu’à 64 KiB. Sur iOS, un fichier plus grand laisse la clé actuelle intacte",
          "Copiez, partagez ou enregistrez une clé publique générée pour l'ajouter au authorized_keys du serveur",
          "Les sauvegardes complètes comprennent les serveurs, identifiants, réglages, langue, tri des multiplexeurs et profils VPN sur les deux plateformes ; Android ne conserve pas les profils VPN iOS gérés lors de la réexportation d’une sauvegarde",
          "Utilisez une exportation sélective ou limitée à l’inventaire pour réduire le contenu ; examinez l’aperçu de la sauvegarde complète et choisissez Fusionner ou Remplacer, avec chiffrement facultatif par phrase secrète",
          "Les sauvegardes non chiffrées contiennent mots de passe et clés privées. La confiance SSH, les sessions actives, les autorisations système et l’accès aux dossiers locaux ne sont pas portables ; les identifiants de clé de sécurité nécessitent toujours la clé physique"
        ]
      },
      {
        title: "Sécurité",
        items: [
          "Écran sécurisé : sur Android, bloquez les captures et l'enregistrement d'écran et masquez l'application de l'aperçu des applications récentes ; sur iOS, masquez l'aperçu du sélecteur d'applications et bloquez l'enregistrement et la recopie d'écran (une capture manuelle ne peut pas être bloquée sur iOS) — une option à activer quand des mots de passe, des clés ou des jetons sont à l'écran",
          "Les serveurs, identifiants et clés enregistrés restent sur l’appareil, sans compte cloud ni synchronisation obligatoires ; consultez la page de confidentialité pour connaître les protections du stockage et leurs limites",
          "Les statistiques d’utilisation facultatives nécessitent un consentement explicite sur Android et iOS ; toutes les fonctions restent disponibles sans elles, et les événements excluent les serveurs, identifiants, commandes et contenus des fichiers",
          "Les identités des hôtes SSH sont vérifiées avant l’authentification. Les deux plateformes font automatiquement confiance aux nouvelles clés d’hôte sans certificat par défaut, proposent d’exiger une approbation et refusent les clés modifiées",
          "Les deux plateformes importent les autorités de certification d’hôtes et révocations de clés d’hôte OpenSSH à portée limitée. iOS prend en charge les certificats d’hôte Ed25519/ECDSA et un nom d’hôte explicite pour le certificat lors des connexions par IP. La confiance SSH reste sur chaque appareil et est exclue des sauvegardes"
        ]
      },
      {
        title: "Plugins",
        items: [
          "Parcourez, recherchez, installez et exécutez les extensions du catalogue. Android affiche Mettre à jour vers lorsqu'une version compatible plus récente est disponible dans le catalogue d'origine, en conservant réglages et données",
          "iOS vérifie la compatibilité des extensions avant installation ou mise à jour. VPN Setup ne peut pas créer de serveur cloud sur iOS",
          "Sur Android, chaque terme recherché doit figurer dans le nom, la description, la catégorie ou l’identifiant court du plugin. Vous pouvez aussi saisir l’identifiant complet exact",
          "Les plugins se téléchargent à la demande depuis un catalogue public et sont vérifiés par SHA-256 dans le stockage privé de l'app",
          "Un plugin déclare ce dont il a besoin — commandes SSH, un tunnel, du stockage — et l'application refuse tout ce qu'il n'a pas demandé",
          "Examinez et approuvez les modifications du serveur avant leur exécution. Les procédures guidées Android présentent des sections de vérification nommées avec accès aux détails bruts, et peuvent être mises en pause puis reprises",
          "Configurez une source de catalogue personnalisée ou privée, ou installez depuis un dossier sur votre propre serveur",
          "Les mises à jour d'extensions Android ne reviennent pas à une version antérieure et demandent confirmation avant d'accorder des accès supplémentaires ; les procédures inachevées conservent la version de l'extension qui les a démarrées",
          "VPN Setup sur les versions Android compatibles peut créer une VM cloud ou utiliser un serveur Ubuntu public existant, installer wg-easy et importer des clients. Les identifiants cloud passent par des formulaires natifs protégés ; les changements de configuration nécessitent une approbation"
        ]
      },
      {
        title: "Bureaux distants",
        items: [
          "Bureaux VNC via un tunnel SSH sur Android et iOS, sans exposer de port VNC à l’internet public",
          "Contrôle tactile du pointeur, claviers physique et virtuel, échange du presse-papiers et prise en charge du signal sonore du bureau",
          "Choisissez une taille prédéfinie ou des dimensions personnalisées si le serveur VNC le permet ; les demandes de redimensionnement non prises en charge sont signalées",
          "iOS prend en charge l’authentification par compte du Partage d’écran Mac avec des identifiants de bureau distincts de ceux de SSH, et utilise votre disposition enregistrée des touches supplémentaires",
          "Sur Android, les résolutions VNC proposées dépendent de la mémoire disponible. Les bureaux masqués libèrent leur mémoire d’affichage et la réservent à nouveau à votre retour"
        ]
      },
      {
        title: "Clients VPN et proxy",
        items: [
          "Gérez les profils SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks et OpenVPN depuis l’écran d’accueil sur Android et iOS",
          "SSH VPN transporte TCP et DNS via un serveur SSH enregistré, avec routage par domaine ; les autres flux UDP affectés à SSH sont bloqués. WireGuard et OpenVPN utilisent leur propre configuration de routage",
          "SOCKS5 sert les applications configurées pour utiliser le proxy local. Android peut l’exécuter avec un autre VPN ; sur iOS, il s’arrête quand Mobile SSH passe en arrière-plan",
          "Importez des fichiers WireGuard .conf, des liens Shadowsocks ss:// pris en charge ou des profils OpenVPN .ovpn autonomes avec vérification des certificats du serveur",
          "Android permet de sélectionner les applications ; le VPN par application sur iOS nécessite une gestion de l’appareil. Les sélections d’applications Android ne peuvent pas sélectionner directement des applications iOS",
          "Sur Android, changez de profil ou utilisez la tuile Mobile SSH VPN des réglages rapides pour arrêter ou démarrer le profil VPN mémorisé ; cette tuile exclut les proxys SOCKS",
          "Android autorise un seul VPN système à la fois ; iOS autorise un seul VPN ou proxy Mobile SSH à la fois. Ces clients ne garantissent ni connexion permanente ni blocage du trafic hors VPN ; Tailscale utilise sa propre application"
        ]
      },
      {
        title: "Outils Git distants",
        items: [
          "Ouvrez lazygit dans un terminal SSH séparé sur Android et iOS, avec le dépôt courant ; iOS accepte aussi un chemin explicite. Git et lazygit doivent être installés sur le serveur",
          "Les différences affichées avec delta, en option, suivent la palette du terminal avec les versions compatibles de lazygit ; votre shell d’origine reste ouvert",
          "Android peut aussi ouvrir le plugin Git installé séparément pour consulter les différences et l’historique, indexer des fichiers entiers, créer des commits, récupérer les références, effectuer un pull en avance rapide et pousser les modifications ; les dépôts restent sur le serveur"
        ]
      },
      {
        title: "Navigateur intégré",
        items: [
          "Ouvrez les services HTTP ou HTTPS redirigés dans Mobile SSH sur Android et iOS ; HTTPS exige toujours un certificat valide",
          "Le navigateur intégré Android est désactivé par défaut : activez-le dans Réglages → Général. Il ajoute des actions sur les liens du terminal, la recherche dans la page, les favoris, l'historique, le mode ordinateur et des préférences par site"
        ]
      },
      {
        title: "Assistant vocal (expérimental, Android)",
        items: [
          "Désactivé par défaut ; activez-le dans les réglages. Gemma 4 peut fonctionner sur le téléphone lui-même : téléchargez un modèle une fois depuis Hugging Face et la parole reste sur l’appareil, sans serveur vocal",
          "Posez des questions sur le serveur ou l’écran, ouvrez des serveurs et des sessions, écoutez la réponse d’un agent de programmation ou dictez-lui un prompt ; hors d’une courte liste de vérifications en lecture seule, les commandes attendent votre accord",
          "Parlez à Gemma sans ouvrir de terminal. Une fois connecté, recherchez une session ou un socket tmux avec une partie de son nom, ou demandez à Gemma de lire l’écran sans rien saisir dans le terminal",
          "Les commandes pour arrêter, reprendre, répéter ou passer une réponse vocale n’apparaissent que si l’action est possible",
          "Ou hébergez la voix sur votre propre serveur SSH Linux, avec des conversations Messages ou En direct et l’assistant du serveur, Codex ou Claude ; la saisie dans le terminal et les modifications des multiplexeurs nécessitent une autorisation distincte",
          "Gemma nécessite un téléphone 64 bits compatible et le téléchargement séparé d'un modèle d'environ 2.6–3.7 GB. Les téléchargements sur une connexion limitée nécessitent une confirmation ; un téléchargement Wi-Fi se met en pause s'il bascule sur une connexion limitée",
          "Reprenez une conversation en pause depuis la page Voix, la notification ou la touche Lecture du casque. Une pause causée par la prise de contrôle de l'audio par une autre app se termine quand cet audio s'arrête",
          "Demandez à Gemma de lire votre brouillon, de nommer le socket tmux actif ou de lire la sortie d’une autre session sans changer de session",
          "Si l’assistant vocal retient la touche Entrée, choisissez « Vérifier et envoyer » dans la minute. Il vérifie l’agent, le terminal et le brouillon avant d’envoyer Entrée sans ressaisir le texte",
          "Après cinq minutes d’inactivité, ou une minute si Android manque de mémoire, Gemma est déchargé. Le modèle se recharge automatiquement à la prochaine demande"
        ]
      },
      {
        "title": "Chat avec des agents de programmation (Android)",
        "items": [
          "Ouvrez Chat pour une conversation Claude Code ou Codex déjà active sur votre serveur ; suivez le volet tmux courant ou recherchez et sélectionnez une conversation par titre",
          "Les réponses mises en forme comprennent du code copiable, des tableaux, des listes de tâches et des liens. Vos prompts sont mis en évidence avec une navigation précédent/suivant",
          "Faites glisser la barre de défilement ou touchez un repère pour revenir à une demande. Sélectionnez et copiez le texte des tableaux",
          "Chat et la saisie du terminal partagent un brouillon. Envoyez des prompts et joignez des fichiers après avoir installé les hooks d'agent proposés ; une autorisation du fournisseur ou un rechargement peut encore être nécessaire",
          "Chat installe un petit utilitaire sur le serveur et nécessite Python 3.8 ou ultérieur. Il ne lance ni ne redémarre jamais l'agent de programmation",
          "Mettez en attente jusqu’à 16 demandes par volet pendant que l’agent travaille ou attend votre accord. Chat les envoie dans l’ordre à la conversation initiale",
          "Changer de conversation ou perdre la connexion suspend l’envoi. Avant de reprendre, vérifiez la conversation et retirez toute demande dont l’envoi est incertain. Fermer le volet ou arrêter l’application vide la file",
          "À l’ouverture de Chat ou de l’assistant vocal, les corrections tardives du clavier ne parviennent plus au terminal"
        ]
      },
      {
        "title": "Modèles de prompts (expérimental, Android)",
        "items": [
          "Désactivé par défaut : activez Réglages → Général → Modèles de prompts, puis ouvrez Prompts sur l'accueil ou dans le menu d'un serveur enregistré",
          "Enregistrez un prompt, un serveur, un dossier de projet, Claude Code ou Codex et un fuseau horaire ; planifiez chaque jour, en semaine, certains jours ou toutes les 1–12 heures",
          "Les exécutions sont en lecture seule et nécessitent Python 3.8 ou ultérieur, cron et un agent connecté à son compte sur le serveur. L'app installe un utilitaire et une entrée crontab",
          "Synchronisez modèles et résultats par SSH, consultez la sortie et l'état, ou choisissez Exécuter maintenant, Pause et Supprimer du serveur. Un modèle Gemma téléchargé peut rédiger ou réviser un prompt",
          "Les modèles sont chiffrés sur le téléphone et exclus des sauvegardes. Désactiver la fonction n'arrête pas les planifications du serveur ; supprimez-les d'abord du serveur"
        ]
      },
      {
        title: "Assistant vocal (iOS)",
        items: [
          "Service vocal SSH · Utilise le service vocal Mobile SSH sur le serveur de ce terminal. Si vous l’autorisez, l’assistant peut lire le terminal actuel, mais il ne peut ni saisir de commandes ni changer de serveur dans cette version.",
          "Sur cet appareil · Dès iOS 26, Apple Intelligence peut répondre localement dans les langues prises en charge après le téléchargement du modèle. Interrompez la réponse à tout moment. Les questions suivantes peuvent tenir compte des six derniers échanges terminés.",
          "Interroger l’assistant hors ligne · Siri peut ouvrir l’assistant. Son action distincte de question hors ligne n’accède pas au terminal. Siri peut traiter votre voix en ligne.",
          "Bêta privée TestFlight · Afficher la sortie du terminal → Lire à voix haute. Lisez ou sélectionnez le texte visible le plus récent sans modèle de langage ni serveur vocal. Rouvrez l’assistant après la reconnexion."
        ]
      }
    ],
    security:
      "Sécurité : l'application actuelle stocke les profils de serveur et les identifiants enregistrés localement sur l'appareil (sur iOS, les secrets sont conservés dans le trousseau système Keychain). Elle ne propose pas de synchronisation cloud. Protégez l'appareil par un verrouillage d'écran solide et évitez d'enregistrer des identifiants sur des appareils partagés."
  },
  compare: {
    metaTitle: "Comparatif des clients SSH mobiles | Mobile SSH",
    metaDescription:
      "Comparez Mobile SSH à Termius, ConnectBot, ServerBox, Blink Shell et Termux. Découvrez aussi les terminaux série et les agents de programmation sur mobile.",
    eyebrow: "Options SSH mobiles",
    h1: "Comparatif des clients SSH mobiles",
    intro:
      "ConnectBot sur Android et Blink Shell sur iOS prennent en charge SSH et Mosh. ServerBox surveille les serveurs, Termius permet de partager des hôtes en équipe et Termux exécute des outils Linux sur Android. Comparez chaque appli à Mobile SSH.",
    need: "Besoin",
    compareWith: "Comparer Mobile SSH à",
    allApps: "Toutes les applications",
    rows: [
      {
        need: "But principal",
        mobileSsh: "SSH, SFTP, VNC et tmux sur Android et iOS. Android propose aussi un chat avec des agents de programmation et des consoles série.",
        termux: "Émulateur de terminal et environnement Linux pour Android avec paquets APT.",
        termius: "SSH, SFTP, Mosh et Telnet sur mobile et sur ordinateur. Mosh nécessite un serveur compatible.",
        connectbot: "Client SSH et Mosh libre pour Android.",
        serverbox: "Surveillance de serveurs avec terminaux SSH et Mosh.",
        blink: "SSH, Mosh et outils Unix locaux sur iPhone et iPad."
      },
      {
        need: "Style de configuration",
        mobileSsh: "Enregistrez un serveur et ses identifiants, choisissez des hôtes de rebond si nécessaire, puis connectez-vous avec vérification de l’identité des serveurs avant l’authentification.",
        termux: "Installer des paquets comme OpenSSH, configurer des outils shell et travailler depuis une ligne de commande à la Linux.",
        termius: "Starter conserve vos connexions dans un coffre local gratuit. Pro ajoute la synchronisation entre appareils et Team un coffre partagé.",
        connectbot: "Enregistrez l’hôte et vérifiez sa clé.",
        serverbox: "Ajoutez un serveur via SSH ou utilisez ServerBox Monitor.",
        blink: "Enregistrez un hôte ou lancez directement ssh."
      },
      {
        need: "Contrôles terminal mobiles",
        mobileSsh: "Pincez pour zoomer ou utilisez un clavier externe. Sur Android et dans les bêtas récentes d’iOS, masquez séparément la barre d’outils et les touches supplémentaires en plein écran.",
        termux: "Environnement de terminal puissant ; le comportement dépend des outils et de la configuration installés.",
        termius: "Module clavier mobile, gestes, onglets, autocomplétion, snippets et UX de terminal soignée.",
        connectbot: "Gardez Ctrl, Échap et les flèches à l’écran.",
        serverbox: "Touchez deux fois une touche de modification pour la verrouiller. Réglez la taille de l’historique du terminal.",
        blink: "Réaffectez les touches et personnalisez les raccourcis."
      },
      {
        need: "Transfert de fichiers",
        mobileSsh: "SFTP à deux volets, historique des dossiers par tmux, partage de fichiers distants et réception de fichiers sur les deux plateformes ; iOS mémorise un dossier externe de Fichiers.",
        termux: "Utilisez des outils CLI comme scp, sftp, rsync ou des utilitaires installés.",
        termius: "SFTP intégré et gestion des hôtes/clés.",
        connectbot: "Envoyez et recevez des fichiers via SSH avec ZMODEM.",
        serverbox: "Collez une image pour la transférer et insérer son chemin, ou parcourez les fichiers en SFTP.",
        blink: "Utilisez SFTP dans l’app Fichiers ou lancez scp."
      },
      {
        need: "Travail multi-sessions",
        mobileSsh: "Jusqu’à huit volets. Sur Android, comparez les sessions en mode paysage. À la reconnexion SSH, Android et les bêtas privées d’iOS écartent les frappes en attente.",
        termux: "Utilisez des multiplexeurs comme tmux dans Termux ou dans les shells distants.",
        termius: "Onglets et vue divisée, selon la plateforme et l'offre.",
        connectbot: "Passez d’un terminal ouvert à un autre.",
        serverbox: "Divisez l’écran et saisissez du texte dans plusieurs volets à la fois.",
        blink: "Utilisez des onglets et plusieurs fenêtres sur iPad."
      },
      {
        need: "Modèle de données",
        mobileSsh: "Les profils et identifiants restent sur l’appareil. Les deux applications peuvent sauvegarder les réglages et les profils VPN. La confiance accordée aux hôtes SSH reste locale.",
        termux: "Système de fichiers à la Linux et paquets à l'intérieur de l'environnement Termux.",
        termius: "Coffres chiffrés pour hôtes, clés, snippets, règles de redirection, known hosts et partage d'équipe.",
        connectbot: "Les réglages locaux des hôtes peuvent figurer dans la sauvegarde Android.",
        serverbox: "Sauvegardes chiffrées et synchronisation via WebDAV ou iCloud.",
        blink: "Synchronisation facultative des hôtes enregistrés via iCloud."
      },
      {
        need: "Cas idéal",
        mobileSsh: "Une app simple sur Android ou iOS pour se connecter à des serveurs, transférer des fichiers et garder les sessions actives.",
        termux: "Un environnement en ligne de commande complet sur Android, avec l'aisance d'installer et configurer des paquets.",
        termius: "Synchronisation multi-appareils, productivité soignée, coffres et collaboration.",
        connectbot: "Vérifier un serveur et ouvrir des tunnels SSH sur Android.",
        serverbox: "Suivre la consommation de ressources et gérer des conteneurs.",
        blink: "Programmer sur iPad avec un clavier externe."
      }
    ],
    cards: [
      {
        title: "Choisissez Mobile SSH si",
        body: "Vous voulez un accès SSH direct depuis votre téléphone ou votre tablette — Android ou iOS — sans monter d'environnement Linux complet ni de compte cloud synchronisé. Particulièrement adapté aux serveurs enregistrés, à SFTP, aux sessions tmux et aux flux rapides de tunnel local."
      },
      {
        title: "Choisissez Termux si",
        body: "Vous avez besoin d'un gestionnaire de paquets, de shells, compilateurs, scripts, rsync, curl, Git, Python, Node.js ou d'autres outils Linux directement sur l'appareil Android."
      },
      {
        title: "Choisissez Termius si",
        body: "Vous voulez un espace de travail SSH commercial et multi-plateformes avec coffre chiffré synchronisé, partage d'équipe, gestion des trousseaux, snippets et une app cohérente sur plusieurs appareils."
      }
    ],
    alternativesHeading: "Quel terminal choisir selon vos besoins ?",
    hardwareHeading: "Terminaux série pour Android",
    alternatives: {
      connectbot: "Pour garder une session ouverte en changeant de réseau sur Android, ConnectBot propose Mosh et Mobile SSH propose Eternal Terminal. Chacun nécessite son propre logiciel serveur.",
      serverbox: "ServerBox réunit supervision, Docker et commandes des volets tmux. Avec Mobile SSH, Android et les bêtas récentes d’iOS partagent les étiquettes de session consultables par recherche si le socket tmux est le même.",
      blink: "Blink Shell synchronise les emplacements SFTP avec Fichiers sur iPhone et iPad. Dans les bêtas récentes de Mobile SSH, tirez un volet SFTP vers le bas pour actualiser uniquement ce côté.",
      serialUsb: "Serial USB Terminal propose une console ligne par ligne pour les microcontrôleurs reliés par USB. Sur Android, Mobile SSH prend aussi en charge USB/UART avec réglage du débit, de la parité et des bits d’arrêt.",
      serialBluetooth: "Sur Android, Mobile SSH se connecte aux appareils Bluetooth Classic SPP associés. Pour un port UART sur BLE, vérifiez si Serial Bluetooth Terminal prend en charge votre adaptateur."
    },
    sources: "Sources",
    yes: "Oui",
    no: "Non",
    featureHeading: "Fonctionnalité par fonctionnalité",
    featureRows: [
      { category: "Connexion",          feature: "Fonctionne sur Android et iOS",                       mobile: "yes",     termux: "Android uniquement", termius: "yes", connectbot: "Android uniquement", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Connexion",          feature: "Profils de serveur enregistrés",                      mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connexion",          feature: "Recherche de serveurs enregistrés",                   mobile: "yes",     termux: "no",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Non documenté" },
      { category: "Connexion",          feature: "Dossiers / groupes de serveurs",                      mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Non documenté", serverbox: "Étiquettes", blink: "Non documenté" },
      { category: "Connexion",          feature: "Sélecteur Ajouter une session avec recherche en premier", mobile: "Android", termux: "no",        termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Connexion",          feature: "Plusieurs adresses par serveur (itinérance LAN/VPN)", mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Connexion",          feature: "Enregistrements d'identifiants réutilisables",        mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Clés SSH", serverbox: "yes", blink: "Clés SSH" },
      { category: "Connexion",          feature: "L'écran d'accueil liste ce qu'on peut reprendre",     mobile: "yes",     termux: "no",            termius: "partiel", connectbot: "partiel", serverbox: "Espaces de travail", blink: "Non documenté" },
      { category: "Connexion",          feature: "Liste hors ligne des sessions tmux (sans connexion)", mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion",          feature: "Serveurs nommés affichés à la place de l'adresse",    mobile: "yes",     termux: "via ssh config",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Connexion",          feature: "Journal des connexions",                              mobile: "yes",     termux: "no",            termius: "Pro", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Connexion",          feature: "Transport proxy Teleport (expérimental)",             mobile: "Android", termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion",          feature: "Hôtes et destinations de redirection IPv6",           mobile: "yes",     termux: "yes",           termius: "partiel", connectbot: "partiel", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion", feature: "Terminal série", mobile: "Android · USB/UART", termux: "termux-usb + outils supplémentaires", termius: "Android", connectbot: "Non documenté", serverbox: "Proxmox VE / libvirt", blink: "Non documenté" },
      { category: "Connexion", feature: "Liaison série Bluetooth Classic (appareils associés, SPP)", mobile: "Android", termux: "Non documenté", termius: "Non documenté", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion", feature: "Telnet (sans chiffrement)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion", feature: "Rapports USB HID en hexadécimal", mobile: "Android", termux: "termux-usb + outils supplémentaires", termius: "Non documenté", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Connexion", feature: "Options pour les connexions lentes", mobile: "Mode connexion lente (activé par défaut sur Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",           feature: "Terminal SSH",                                         mobile: "yes",     termux: "via OpenSSH",   termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Émulation xterm-256color",                            mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",           feature: "Scrollback configurable (1k–50k lignes)",             mobile: "configurable · Limite de mémoire partagée sur Android",     termux: "configurable",  termius: "partiel", connectbot: "configurable", serverbox: "configurable", blink: "Non documenté" },
      { category: "Terminal", feature: "Lecture à voix haute de la sortie du terminal", mobile: "Gemma (Android) · bêta privée iOS", termux: "termux-tts-speak", termius: "Non documenté", connectbot: "Non documenté", serverbox: "Lecteur d’écran", blink: "Non documenté" },
      { category: "Terminal",           feature: "Recherche dans le terminal (scrollback)",             mobile: "yes",     termux: "no",            termius: "no", connectbot: "partiel", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Terminal",           feature: "Rangée de touches supplémentaires (ESC/TAB/CTRL/…)",  mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Zoom du texte par pincement",                         mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Non documenté", blink: "yes" },
      { category: "Terminal",           feature: "Double-tap pour passer un panneau en plein écran",    mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "partiel", blink: "Non documenté" },
      { category: "Terminal",           feature: "URL tapotables dans la sortie terminal",              mobile: "yes",     termux: "partiel",       termius: "yes", connectbot: "yes", serverbox: "Non documenté", blink: "partiel" },
      { category: "Terminal",           feature: "Sélection de texte : copier / partager / tout sélectionner", mobile: "yes", termux: "yes",       termius: "yes", connectbot: "partiel", serverbox: "partiel", blink: "partiel" },
      { category: "Terminal",           feature: "Prise en charge clavier matériel / Bluetooth",        mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Intégration shell (OSC 133)",                         mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Terminal",           feature: "Images en ligne (graphiques Kitty)",                  mobile: "yes",     termux: "no",            termius: "no", connectbot: "yes", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Terminal",           feature: "Glyphes mosaïques dessinés par l'app (chafa, art ANSI)", mobile: "yes", termux: "selon la police", termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Terminal",           feature: "Le tap vaut un clic dans les TUI en mode souris",     mobile: "yes", termux: "yes",           termius: "no", connectbot: "partiel", serverbox: "Non documenté", blink: "partiel" },
      { category: "Terminal",           feature: "Rendu des glyphes Nerd Font / powerline",             mobile: "yes",     termux: "configurable",  termius: "partiel", connectbot: "configurable", serverbox: "configurable", blink: "configurable" },
      { category: "Sessions",           feature: "Sessions SSH simultanées multiples",                  mobile: "jusqu'à 8", termux: "yes",   termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sessions",           feature: "Disposition en grille",                               mobile: "yes",     termux: "via tmux",      termius: "Onglets et vue fractionnée", connectbot: "Non documenté", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sessions",           feature: "Défilement compatible tmux",                          mobile: "yes",     termux: "yes",           termius: "no", connectbot: "Non documenté", serverbox: "partiel", blink: "tmux (mouse on)" },
      { category: "Sessions",           feature: "Indications de reattach tmux à la reconnexion",       mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Rattachement automatique", blink: "tmux attach" },
      { category: "Sessions",           feature: "Alertes agent (Claude Code / Codex)",                 mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "OSC 7501", blink: "Non documenté" },
      { category: "Sessions", feature: "Mise en file des messages de suivi dans Chat pour Claude Code ou Codex", mobile: "Android · 16 par volet", termux: "Non documenté", termius: "Non documenté", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Sessions",           feature: "Notification persistante avec liste de sessions",     mobile: "Android", termux: "partiel",       termius: "no", connectbot: "Android", serverbox: "Android", blink: "Non documenté" },
      { category: "Sessions",           feature: "Service de premier plan et wake lock",                mobile: "Android", termux: "yes",           termius: "partiel", connectbot: "Android", serverbox: "Android", blink: "Non documenté" },
      { category: "Sessions",           feature: "Reconnexion automatique avec backoff",                mobile: "yes",     termux: "via autossh",   termius: "yes", connectbot: "Reconnexion automatique", serverbox: "Reconnexion automatique", blink: "Non documenté" },
      { category: "Fichiers",           feature: "Interface de transfert SFTP intégrée",                mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Z-Modem (sans SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Fichiers",           feature: "Explorateur local + distant à deux panneaux",         mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Non documenté", serverbox: "partiel", blink: "Non documenté" },
      { category: "Fichiers",           feature: "File d'attente d'envois / téléchargements",           mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Non documenté", serverbox: "partiel", blink: "Files.app" },
      { category: "Fichiers",           feature: "Renommer / supprimer / créer à distance",             mobile: "yes",     termux: "sftp",            termius: "yes", connectbot: "via CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Fichiers",           feature: "Vue des permissions de fichiers distants",            mobile: "yes",     termux: "sftp (ls -l)",            termius: "Non documenté", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Fichiers",           feature: "Tri par nom ou par date par hôte",                   mobile: "yes",     termux: "no",            termius: "partiel", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Tunnels",            feature: "Redirection de ports locale",                        mobile: "yes",     termux: "via CLI",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tunnels",            feature: "Tunnels enregistrés avec le profil serveur",         mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tunnels",            feature: "Ajout / suppression de tunnels à chaud",             mobile: "yes",      termux: "OpenSSH (ssh -O)",            termius: "yes", connectbot: "yes", serverbox: "Non documenté", blink: "ControlMaster" },
      { category: "Clés",               feature: "Authentification par mot de passe",                  mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Clés",               feature: "Authentification par clé privée",                    mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Clés",               feature: "Génération de clés sur l'appareil",                  mobile: "yes",     termux: "via ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Clés",               feature: "Partager / enregistrer la clé publique générée",     mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Non documenté", blink: "ssh-copy-id" },
      { category: "Sauvegarde",         feature: "Exporter / importer une sauvegarde de serveurs",     mobile: "yes",     termux: "via termux-backup", termius: "coffre-fort cloud Pro", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Synchronisation facultative)" },
      { category: "Sauvegarde",         feature: "Fichier de sauvegarde local chiffré",                mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Sauvegarde",         feature: "Aucun compte requis",                               mobile: "yes",     termux: "yes",           termius: "partiel", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Confidentialité et coût", feature: "SSH, SFTP et redirection de ports locaux gratuits",                            mobile: "yes",     termux: "OpenSSH",           termius: "Starter", connectbot: "SSH + Tunnels", serverbox: "yes", blink: "Essai gratuit" },
      { category: "Confidentialité et coût", feature: "Pas de publicités",                             mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Non documenté" },
      { category: "Confidentialité et coût", feature: "Désactivation des statistiques",               mobile: "yes", termux: "pas de statistiques", termius: "partiel", connectbot: "GitHub · pas de statistiques", serverbox: "yes", blink: "Non documenté" },
      { category: "Confidentialité et coût", feature: "Données uniquement locales (pas de cloud sync)", mobile: "yes",  termux: "yes",           termius: "Starter", connectbot: "Sauvegarde (Android)", serverbox: "Synchronisation facultative", blink: "Synchronisation facultative" },
      { category: "Confidentialité et coût", feature: "Écran sécurisé (bloque la capture d'écran)",     mobile: "Android · iOS (enregistrement et recopie)",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Sessions",           feature: "Eternal Terminal (sessions résilientes)",            mobile: "yes",     termux: "via CLI",       termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Sessions",           feature: "Installation automatique d'etserver via SSH",        mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Sessions",           feature: "Gestionnaire de sessions tmux",                      mobile: "yes",     termux: "via CLI",       termius: "no", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Sessions", feature: "Recherche de sessions tmux par étiquette", mobile: "Android · iOS (TestFlight)", termux: "Non documenté", termius: "Non documenté", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Sessions",           feature: "Gestionnaires de sessions herdr et Zellij",          mobile: "yes"    , termux: "via CLI",       termius: "no", connectbot: "via CLI", serverbox: "via CLI", blink: "via CLI" },
      { category: "Sessions",           feature: "Réponses en un tap à un agent bloqué",               mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "Non documenté", blink: "Non documenté" },
      { category: "Plugins",            feature: "Prise en charge des plugins",                        mobile: "yes",     termux: "via paquets",   termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" },
      { category: "Plugins",            feature: "Catalogue de plugins à installation à la demande",   mobile: "yes",     termux: "no",            termius: "no", connectbot: "Non documenté", serverbox: "yes", blink: "Non documenté" }
    ],
    agentAppsHeading: "Mobile SSH vs les applications d'agents de codage IA",
    agentAppsIntro:
      "Mobile SSH se connecte directement en SSH. Android et iOS partagent les étiquettes de session tmux sur le même serveur et le même socket. Dans Chat sur Android, vous pouvez mettre des messages en attente pendant que Claude Code ou Codex travaille ou attend votre accord. Chat les envoie dans l’ordre à la conversation initiale et suspend la file si vous changez de conversation ou perdez la connexion.",
    agentAppsRows: [
      { feature: "Discussion avec l’agent ou transcription en direct", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Mettre des messages en attente pendant que l’agent travaille", mobile: "Android · 16 par volet", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Non documenté", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Prise en charge de plusieurs agents de programmation", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Codex uniquement", claude: "Claude Code uniquement", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Fournisseurs pris en charge", paseo: "Fournisseurs pris en charge + ACP" },
      { feature: "S'exécute sur votre propre machine (pas un cloud de fournisseur)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "SSH direct — sans relais cloud", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Sur ordinateur uniquement", paseo: "Ordinateur/CLI uniquement" },
      { feature: "Terminal SSH généraliste (exécute n'importe quelle commande)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal de l’ordinateur associé", t3code: "Terminal de la machine associée", paseo: "Terminal via un démon" },
      { feature: "Transfert de fichiers SFTP", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Non documenté", happy: "no", moshi: "Documentation contradictoire", orca: "Sur ordinateur uniquement", t3code: "Non documenté", paseo: "Non documenté" },
      { feature: "Redirection de ports locale", mobile: "yes", cursor: "Non documenté", copilot: "Non documenté", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Aperçus de développement (Pro)", orca: "Sur ordinateur uniquement", t3code: "Sur ordinateur uniquement", paseo: "Aperçus de services HTTP" },
      { feature: "Gestionnaire de sessions tmux", mobile: "yes", cursor: "Non documenté", copilot: "Non documenté", chatgpt: "no", claude: "no", onepilot: "Non documenté", happy: "no", moshi: "Pro", orca: "Non documenté", t3code: "Non documenté", paseo: "Non documenté" },
      { feature: "Fonctionne avec un agent que vous avez installé vous-même", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Alertes d’agent (quand un agent connecté attend une réponse)", mobile: "yes", cursor: "yes", copilot: "Non documenté", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "Compte T3 Connect", paseo: "yes" },
      { feature: "Approuver/refuser les invites de l'agent en un tap", mobile: "yes", cursor: "Autoriser une fois (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro après l’essai", orca: "Agents pris en charge", t3code: "yes", paseo: "Agents pris en charge" },
      { feature: "Aucune configuration de serveur ou de SSH", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Association avec un ordinateur", moshi: "no", orca: "Association avec un ordinateur", t3code: "Serveur + association", paseo: "Démon + association" },
      { feature: "Android et iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "iOS uniquement", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Aucun compte requis", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale ; Relay exige un compte", t3code: "LAN/Tailscale ; T3 Connect exige un compte", paseo: "yes" },
      { feature: "Pas de paywall Pro (toutes les fonctionnalités gratuites)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "offre gratuite", claude: "no", onepilot: "no", happy: "offre gratuite", moshi: "no", orca: "yes", t3code: "offre gratuite", paseo: "yes" },
      { feature: "Open source", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat nécessite Python 3.8 ou une version ultérieure sur le serveur. L’envoi de messages ou de fichiers requiert aussi les hooks de l’agent. Happy, Orca, T3 Code et Paseo se connectent à un logiciel compagnon. ChatGPT (Codex Remote) et Claude (Remote Control) permettent chacun de piloter leur propre agent sur votre ordinateur.",
    agentAppsSourcesNote: "Grok Build (Cursor) nécessite une offre avec Cloud Agents. Remote Control peut exécuter des outils sur votre ordinateur. Dans GitHub Mobile, vous pouvez approuver les demandes d’une session locale de Copilot CLI. Selon les règles de votre organisation, les offres payantes de Copilot donnent accès aux tâches dans le cloud, aux exécuteurs GitHub Actions auto-hébergés et aux versions préliminaires de Claude et Codex. Moshi mentionne SFTP sur Google Play et décrit les envois par SCP dans sa documentation. Les fournisseurs d’agents peuvent facturer leurs services séparément. Vérifié le 31 décembre 2026.",
  },
  privacy: {
    metaTitle: "Politique de confidentialité | Mobile SSH",
    metaDescription:
      "Comment Mobile SSH traite les données enregistrées, les identités de serveurs, les sauvegardes, le trafic SSH et VPN, les fichiers, la voix, les modèles de prompt, les statistiques et les autorisations sur Android et iOS.",
    eyebrow: "Confidentialité",
    h1: "Politique de confidentialité",
    intro:
      "Mobile SSH conserve votre configuration sur l’appareil et se connecte aux serveurs et services que vous choisissez. Aucun compte Mobile SSH ni synchronisation cloud n’est nécessaire. Les clients VPN facultatifs d’Android et d’iOS acheminent aussi une sélection du trafic de l’appareil via les serveurs configurés. Sur Android, l’assistant vocal expérimental peut exécuter un modèle vocal sur votre téléphone, et les modèles de prompt expérimentaux peuvent s’exécuter selon un calendrier sur vos propres serveurs ; tous deux restent désactivés tant que vous ne les activez pas.",
    sections: [
      {
        heading: "Informations stockées sur votre appareil",
        body: "Les données enregistrées comprennent les profils de serveurs, identifiants, clés privées, identités d’hôtes, hôtes de rebond, règles de tunnels, instantanés de sessions, historique de connexion, chemins, autorisations de dossiers et réglages. Android et iOS conservent aussi les configurations VPN/proxy et leurs secrets. Les secrets iOS utilisent le Keychain. Android chiffre l’inventaire avec une clé protégée par Keystore, mais peut l’enregistrer en clair si le chiffrement est indisponible ; le stockage des profils WireGuard, Shadowsocks et OpenVPN exige le chiffrement. La sauvegarde cloud Android est désactivée. Les journaux de débogage facultatifs restent sur l’appareil. Android stocke aussi les modèles de prompt et les brouillons (chiffrés), les pages récentes de la Discussion avec les agents de programmation et les résultats d’exécution des prompts (conservés jusqu’à 30 jours, exclus des sauvegardes), les favoris et l’historique du navigateur intégré, les identifiants cloud que vous demandez à la Configuration VPN de mémoriser (chiffrés par le Keystore, jamais transmis aux plugins) et tout modèle vocal que vous téléchargez."
      },
      {
        heading: "Informations envoyées sur le réseau",
        body: "L’authentification SSH est envoyée aux serveurs et hôtes de rebond configurés après vérification de leur identité. Le trafic de terminal, SFTP, VNC et de redirection rejoint les destinations choisies. Les catalogues et téléchargements de plugins contactent les sources configurées. Sur Android et iOS, les profils VPN/proxy peuvent acheminer le trafic d’autres applications et le DNS via vos serveurs SSH, WireGuard, Shadowsocks ou OpenVPN selon les routes choisies. Ce trafic n’est pas envoyé aux statistiques ni à un stockage cloud Mobile SSH. Lorsque vous appuyez sur Télécharger pour un modèle vocal sur l’appareil, l’application récupère le fichier depuis Hugging Face ; Hugging Face reçoit une requête de téléchargement ordinaire, pas votre voix, vos serveurs ni vos identifiants. Avec le plugin facultatif Configuration VPN, l’application utilise les identifiants cloud que vous saisissez pour envoyer des requêtes de création, de vérification ou de suppression de serveurs directement du téléphone au fournisseur cloud choisi."
      },
      { heading: "Connexions directes (Android)", body: "Telnet transmet les mots de passe et les données sans chiffrement. Utilisez-le uniquement sur un réseau de confiance. Les identifiants SSH enregistrés restent séparés." },
      { heading: "Assistant vocal sur Android (expérimental)", body: "L’assistant vocal est expérimental et désactivé par défaut ; il ne fait rien tant que vous ne l’activez pas dans les réglages. Le micro n’enregistre que pendant une conversation que vous avez lancée, pendant que vous maintenez un bouton micro ou pendant l’enregistrement d’un profil vocal ; Android affiche une notification tant qu’une conversation peut écouter. Avec Gemma sur ce téléphone, la parole est reconnue et traitée sur l’appareil : l’audio et les transcriptions ne sont envoyés ni à Mobile SSH, ni à un serveur vocal, ni à Google. Les commandes proposées par Gemma ne s’exécutent que sur le serveur contrôlé par la conversation et seulement après votre confirmation, sauf une courte liste de vérifications en lecture seule. Un prompt que vous dictez pour Claude Code ou Codex n’est saisi dans cet agent sur votre serveur qu’après votre confirmation ou un appui sur Envoyer ; l’agent le traite alors comme un prompt saisi dans son terminal et l’envoie à son fournisseur avec votre compte. Les réponses sont lues par les voix de synthèse installées sur votre téléphone ; s’il en manque une, l’application peut demander au moteur vocal du téléphone de la télécharger. Avec un serveur vocal que vous gérez, l’audio, les transcriptions et les réponses vont à ce serveur : par votre connexion SSH si l’application l’a installé sur l’un de vos serveurs enregistrés, ou par une connexion chiffrée (wss) si vous saisissez l’adresse d’un serveur vocal personnalisé. Ce serveur peut les transmettre aux fournisseurs de voix ou d’IA que vous y avez configurés, selon leurs conditions. Si vous utilisez la voix ElevenLabs, le téléphone utilise la clé d’API enregistrée dans le plugin ElevenLabs pour obtenir un jeton à usage unique auprès d’ElevenLabs et ne transmet que ce jeton à votre serveur vocal, qui envoie le texte de la réponse à ElevenLabs pour qu’il soit lu. La reconnaissance vocale d’Android et la saisie vocale du clavier sont gérées par le service vocal de votre téléphone, qui peut utiliser des services en ligne. Un profil vocal servant à reconnaître votre voix n’est envoyé qu’à votre serveur vocal et y est stocké. L’audio vocal n’est jamais envoyé aux statistiques ; les enregistrements de débogage ne l’incluent que si vous l’activez séparément." },
      { heading: "Modèles de prompt sur Android (expérimental)", body: "Les modèles de prompt sont une fonction expérimentale qui reste désactivée tant que vous ne l’activez pas dans les réglages. Les modèles sont stockés chiffrés sur le téléphone et ne sont pas inclus dans les sauvegardes. Lorsqu’un serveur enregistré a des modèles, l’application installe un petit programme d’aide dans votre dossier personnel sur ce serveur et ajoute à votre crontab utilisateur une ligne marquée qui le lance chaque minute. Ce programme conserve sur le serveur des copies des modèles et de leurs résultats, et les exécute avec l’outil en ligne de commande Claude Code ou Codex déjà installé et connecté sur place ; cet outil envoie le prompt et les fichiers qu’il lit à son fournisseur, avec votre compte et selon les conditions de ce fournisseur. Les exécutions sont en lecture seule. Le téléphone synchronise les modèles et lit les résultats via SSH lorsque vous vous connectez, et conserve les résultats chiffrés jusqu’à 30 jours. La rédaction ou la révision d’un modèle avec Gemma se fait sur le téléphone. « Retirer du serveur » supprime le programme d’aide et sa ligne crontab, et peut aussi supprimer les modèles et l’historique d’exécution conservés sur le serveur. Mobile SSH ne reçoit ni vos modèles, ni vos prompts, ni vos résultats." },
      { heading: "Discussion avec les agents de programmation sur Android", body: "Pour afficher les conversations de Claude Code ou Codex, l’application envoie un petit programme d’aide sur votre serveur et y lit via SSH les fichiers de session des agents. Ce programme peut mettre en cache des pages de conversation dans votre dossier personnel, et le téléphone garde les pages récentes dans le stockage privé de l’application jusqu’à 30 jours, hors sauvegardes. Si vous installez les hooks des agents, le programme ajoute des entrées Mobile SSH aux réglages de hooks des agents sur ce serveur. Le texte que vous envoyez depuis la Discussion est remis à cet agent sur votre serveur, qui le traite comme un prompt saisi dans son terminal. Les messages en attente restent en mémoire jusqu’à leur envoi ou leur suppression. Fermer le volet vide sa file." },
      { heading: "Configuration VPN dans le cloud sur Android", body: "Le plugin facultatif Configuration VPN crée un serveur WireGuard dans un compte cloud qui vous appartient. Les identifiants que vous saisissez servent à l’application elle-même pour signer des requêtes destinées uniquement à ce fournisseur ; les plugins ne les reçoivent pas. Si vous choisissez de les mémoriser, ils sont stockés sur cet appareil avec le chiffrement Android Keystore. Le serveur, sa configuration et les frais éventuels relèvent de votre compte cloud jusqu’à ce que vous les supprimiez. Une configuration client exportée ou un code QR contient une clé privée." },
      {
        heading: "Transfert de fichiers et accès au stockage",
        body: "Les transferts utilisent les dossiers et fichiers sélectionnés, sans autorisation générale de stockage. Android conserve l’accès au dossier autorisé. iOS peut utiliser le dossier de l’application ou mémoriser un dossier choisi dans Fichiers, et importe documents, photos et fichiers partagés via les interfaces système. Le fournisseur de fichiers choisi peut conserver des données dans son propre cloud. Ouvrir ou partager un fichier le transmet à l’application ou à la destination choisie."
      },
      {
        heading: "Journaux et dépannage",
        body: "Les tentatives de connexion sont consignées localement lors des connexions. L’enregistrement de débogage est facultatif : l’enregistreur Android avertit que les diagnostics incluent toutes les frappes, même les mots de passe, et exporte une archive. Les journaux iOS consignent adresses, échecs, reconnexions, changements de réseau et diagnostics tmux. Vérifiez-les avant de les partager : ils peuvent révéler des détails de serveurs et, sur Android, des secrets saisis."
      },
      { heading: "Analyse de l'utilisation", body: "Android et iOS exigent votre accord explicite sur chaque appareil. Les sauvegardes ne le transfèrent pas. Lorsque l'analyse est activée, Mobile SSH sur Android envoie à Aptabase les interactions avec les fonctionnalités (y compris l'utilisation des VPN/proxys et le type de multiplexeur de terminal), les diagnostics de connexion, les versions de l'application et du système, le modèle de l'appareil, la langue et un identifiant de session temporaire via HTTPS afin d'améliorer l'application. iOS envoie des données similaires sur l’appareil et la session pour les lancements, connexions, créations de clés, changements de multiplexeur et bureaux distants. L’activité VPN est exclue. Aptabase traite l'adresse IP et le User-Agent de la requête pour déterminer le pays ou la région et un identifiant pseudonyme quotidien ; l'adresse IP d'origine et le User-Agent ne sont pas conservés avec les données d'analyse. Les événements ne contiennent pas de trafic de navigation, de requêtes DNS, d'adresses de serveurs, de noms d'utilisateur, d'identifiants de connexion, de commandes, de contenu de fichiers, d'audio vocal, de transcriptions, de prompts ou de modèles de prompt. Toutes les fonctionnalités sont disponibles sans analyse. Désactiver l’analyse dans les réglages arrête la collecte, efface les événements en attente et tente d’annuler les requêtes en cours. Les données déjà reçues par Aptabase restent enregistrées. Consultez l'[accord de traitement des données d'Aptabase](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Sauvegardes que vous exportez",
        "body": "Sur Android et iOS, les sauvegardes complètes incluent l’inventaire, les réglages et les profils VPN et proxy avec leurs secrets. Une phrase secrète chiffre le fichier ; sans elle, mots de passe et clés privées restent en clair. Vous choisissez où l’enregistrer ou le partager. La confiance SSH, les sessions actives et les accès aux dossiers accordés par le système sont exclus. L’aperçu d’importation montre les sections et préférences de sécurité qui seront appliquées. Les modèles de prompt, les modèles vocaux téléchargés, les réglages de l’hôte vocal, les identifiants de la Configuration VPN et l’historique en cache de la Discussion ou des exécutions ne sont pas inclus. Les réglages du mode connexion lente et de l’USB HID restent sur l’appareil d’origine et sont exclus des sauvegardes Android."
      },
      {
        "heading": "Routage VPN sur Android",
        "body": "Le routage VPN nécessite le consentement Android et continue jusqu’à son arrêt ou sa fermeture par le système. Un seul VPN de l’appareil fonctionne à la fois ; un proxy SOCKS local peut coexister avec un autre VPN. Le routage SSH transporte TCP et DNS, et bloque les autres paquets UDP affectés à SSH. Arrêter, changer de VPN ou forcer l’arrêt de l’application met fin à la protection du VPN précédent ; Mobile SSH ne garantit ni VPN permanent ni blocage des connexions hors VPN."
      },
      { heading: "Assistant vocal (iOS)", body: "En mode local, la dictée et les réponses restent sur l’appareil. En mode serveur, vos messages sont transmis par SSH à votre service vocal. Le partage du texte visible du terminal est activé par défaut. Désactivez-le pour les données sensibles. Siri peut ouvrir l’assistant. Son action distincte de question hors ligne n’accède pas au terminal. Siri peut traiter votre voix en ligne." }
    ],
    permissionsHeading: "Permissions",
    permissions: [
      { label: "Internet", body: "utilisé pour les connexions SSH, transferts de fichiers, bureaux distants, VPN et plugins, ainsi que les statistiques lorsqu’elles sont activées." },
      { label: "Wake lock et Wi-Fi lock", body: "utilisés sur Android pour garder les sessions SSH actives pendant que l'appareil dort." },
      { label: "Service de premier plan et notifications", body: "utilisés sur Android pour gérer les connexions actives en arrière-plan ; sur iOS, les notifications servent aux alertes agent." },
      { label: "Accès aux fichiers", body: "accordé par les sélecteurs système de dossiers, documents et photos ; iOS peut mémoriser un dossier externe de Fichiers. Aucune plateforme ne demande un accès illimité au stockage." },
      {
        "label": "Consentement VPN (Android / iOS)",
        "body": "nécessaire avant qu’un client VPN intégré achemine le trafic de l’appareil. Un proxy SOCKS seul n’occupe pas la connexion VPN de l’appareil. iOS demande séparément l’autorisation d’installer la configuration VPN. La restauration d’une sauvegarde ne vaut pas consentement au VPN."
      },
      {
        "label": "USB et NFC (Android)",
        "body": "utilisés pour communiquer avec une clé de sécurité FIDO2 physique afin d’enregistrer une clé ou de signer pour SSH, avec autorisation USB et confirmation par contact/code PIN si nécessaire."
      },
      { label: "USB série / UART · USB HID (Android)", body: "Android demande l’accès à chaque adaptateur USB ou appareil HID. L’application traite les rapports HID localement et efface l’historique affiché à la déconnexion." },
      { label: "Bluetooth (Android)", body: "L’accès aux appareils à proximité permet de choisir un appareil Bluetooth Classic SPP associé et de s’y connecter. L’application ne recherche pas de nouveaux appareils et ne demande pas votre position." },
      { label: "Micro (Android)", body: "utilisé uniquement pour les conversations vocales et la parole par appui maintenu que vous lancez, ainsi que pour enregistrer un profil vocal. Une notification s’affiche tant qu’une conversation peut écouter." },
      { label: "Paramètres audio (Android)", body: "utilisés pour faire entendre l’assistant via le téléphone, le haut-parleur, le casque ou l’audio de la voiture." },
      { label: "Assistant par défaut (Android, facultatif)", body: "si vous choisissez Mobile SSH comme assistant du téléphone, un appui long sur le casque peut lancer ou reprendre une conversation, même téléphone verrouillé ; le texte de la conversation reste masqué jusqu’au déverrouillage." },
      { label: "Transfert de données en arrière-plan (Android)", body: "maintient une configuration VPN guidée en cours lorsque vous quittez son écran." },
      { label: "Micro (iOS)", body: "Autorisez l’accès au microphone et à la reconnaissance vocale dans les réglages iOS pour dicter, ou saisissez votre message. Service vocal SSH · Vérifiez le texte avant de l’envoyer. La dictée utilise la reconnaissance vocale d’Apple et peut envoyer de l’audio à Apple." }
    ],
    securityHeading: "Responsabilités de sécurité",
    securityBody:
      "Protégez l’appareil et les sauvegardes exportées. Pour vérifier vous-même une nouvelle clé d’hôte SSH, désactivez la confiance automatique sur Android ou iOS avant la première connexion. Confirmez l’empreinte auprès de l’administrateur par un canal fiable. Examinez les changements de clé avant de remplacer une identité enregistrée. Écran sécurisé bloque captures et enregistrement sur Android ; sur iOS, il masque l’aperçu du sélecteur d’applications et l’enregistrement/la recopie, mais ne bloque pas les captures manuelles.",
    contactHeading: "Contact",
    contactBody: "Contact support : [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Documentation | Mobile SSH",
    metaDescription: "Documentation utilisateur de Mobile SSH pour Android et iOS.",
    eyebrow: "Guide utilisateur",
    h1: "Documentation Mobile SSH",
    intro:
      "Des guides sur les identités SSH et hôtes de rebond, terminaux et VNC, gestionnaires de multiplexeurs, SFTP, sauvegardes, tunnels locaux et clients VPN Android, avec les différences entre plateformes expliquées.",
    cards: [
      { slug: "getting-started",  title: "Premiers pas",          text: "Installez l’application, vérifiez les identités de serveurs, configurez hôtes de rebond et clés, puis sauvegardez votre configuration." },
      { slug: "terminal",         title: "Terminal",              text: "Utilisez les commandes du terminal, tmux, herdr, Zellij, les alertes d’agents et les bureaux VNC." },
      { slug: "file-transfer",    title: "Transfert de fichiers", text: "Transférez des fichiers, mémorisez les dossiers et partagez des fichiers avec des sessions ou d’autres applications." },
      { slug: "port-forwarding",  title: "Redirection de ports",  text: "Configurez les tunnels locaux et SSH VPN, SOCKS5, WireGuard, Shadowsocks et OpenVPN sur Android." },
      { slug: "troubleshooting",  title: "Dépannage",             text: "Diagnostiquez les problèmes d’identité, d’hôtes de rebond, de terminal, de transfert, de sauvegarde et de VPN." },
      {"slug":"cloud-vpn","title":"Machines virtuelles cloud et wg-easy","text":"Créez une machine virtuelle avec une IP publique, connectez-vous en SSH et installez wg-easy, avec les précisions sur la disponibilité des plugins et la suppression des ressources."}
    ]
  },
  docsNav: {
    home: "Accueil docs",
    gettingStarted: "Premiers pas",
    terminal: "Terminal",
    fileTransfer: "Transfert de fichiers",
    portForwarding: "Redirection de ports",
    troubleshooting: "Dépannage",
    cloudVpn: "Machines virtuelles cloud et wg-easy"
  },
  about: {
    metaTitle: "À propos | Mobile SSH",
    metaDescription: "À propos de Mobile SSH : version, auteur, licence et mentions open source du client SSH pour Android et iOS.",
    eyebrow: "À propos",
    h1: "À propos de Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC et gestionnaires de multiplexeurs pour Android et iOS, avec sauvegardes locales, identités vérifiées et hôtes de rebond. Android propose aussi la prise en charge des clés de sécurité physiques.",
    appHeading: "À propos de l'app",
    versionLabel: "Version",
    iosChannel: "Bêta privée TestFlight",
    authorLabel: "Auteur",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Licence",
    licenseValue: "Apache 2.0",
    websiteLabel: "Site web",
    privacyLabel: "Politique de confidentialité",
    privacyLinkText: "Politique de confidentialité",
    noticesHeading: "Mentions open source",
    noticesIntro: "Mobile SSH s'appuie sur les bibliothèques open source et composants tiers suivants, chacun utilisé selon sa licence respective.",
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
    openvpnSourceHeading: "Code source d’OpenVPN",
    openvpnSourceBody: "OpenVPN 3 Core est utilisé sous MPL 2.0. Téléchargez le code source couvert et les versions exactes des dépendances, les textes des licences et les informations de compilation native.",
    openvpnSourceLabel: "Télécharger l’archive du code source",
    certificatesHeading: "Certificats",
    apkCertificateLabel: "Certificat de signature de l’APK installé directement (PEM)",
    apkCertificateBody: "Ce certificat public identifie le signataire de l’APK Mobile SSH installé directement. Google Play peut signer les téléchargements avec un autre certificat.",
    serverCertificateBody: "Les certificats des serveurs SSH et VPN doivent provenir de votre administrateur système ou fournisseur VPN. Vérifiez leurs empreintes par un canal de confiance ; ce certificat de signature n’est pas une autorité de certification VPN.",
    signingHelpLabel: "Documentation Android sur la signature",
    contactHeading: "Contact",
    contactBody: "Contact support : [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
