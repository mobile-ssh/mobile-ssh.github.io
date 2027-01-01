import type { Dict } from "../types";

export const de: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Sprache",
    languageSwitcher: "Sprache wechseln"
  },
  nav: {
    blog: "Blog",
    home: "Start",
    features: "Funktionen",
    docs: "Dokumentation",
    compare: "Vergleich",
    about: "Über",
    privacy: "Datenschutz"
  },
  footer: {
    discordCommunity: "Mobile SSH-Community auf Discord",
    beta: "Betatest",
    tagline: "Fokussierte SSH-, SFTP- und Terminal-Workflows für Android- und iOS-Geräte.",
    documentation: "Dokumentation",
    comparison: "Vergleich",
    privacy: "Datenschutz",
    contact: "Kontakt",
    feedback: "Feedback"
  },
  home: {
    metaTitle: "Mobile SSH — SSH-Client für Android & iOS",
    metaDescription:
      "Verwalte SSH-Sitzungen, teile tmux-Labels und übertrage Dateien per SFTP unter Android und iOS. Reihe unter Android Fragen ein oder öffne den Assistenten auf dem iPhone mit Siri.",
    eyebrow: "SSH-Client für Android & iOS",
    h1: "Mobile SSH",
    intro:
      "Verwalte Server mit SSH, SFTP und VNC. Finde tmux-Sitzungen unter Android und iOS anhand ihres Labels. Unter Android kannst du Folgefragen für Claude Code oder Codex einreihen, auf dem iPhone öffnet Siri den Sprachassistenten.",
    versionLine: "{count} Sprachen · Android-Quellstand {version} · iOS {iosVersion} · Private TestFlight-Beta",
    ctaDocs: "Dokumentation lesen",
    ctaPlay: "Jetzt bei Google Play",
    ctaIos: "iOS-Beta auf TestFlight laden",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone & iPad",
    advantagesHead: "Warum Mobile SSH",
    advantagesIntro: "Gebaut um die Stellen herum, an denen mobile SSH-Clients üblicherweise scheitern.",
    advantages: [
      { title: "Keine Pro-Stufe, keine Werbung", text: "Alle Funktionen in derselben App. Keine Paywall, die wesentliche Workflows hinter einem Pro-Upgrade versteckt, keine Werbebanner im Terminal." },
      { title: "Zugangsdaten auf deinem Gerät", text: "Gespeicherte Server und Zugangsdaten bleiben auf deinem Gerät. Mobile SSH erfordert weder ein Konto noch einen Cloud-Tresor; die Server und Cloud-Konten, mit denen du dich verbindest, bleiben deine." },
      { title: "Gespeicherte Hosts, Suche zum Verbinden", text: "Host einmal anlegen, dann suchen und antippen zum Verbinden – Schlüssel, Ports und Tunnel kommen automatisch mit." },
      { title: "Agenten-Benachrichtigungen – und Antworten mit einem Tippen", text: "Erfahre sofort, wenn Claude Code, Codex oder ein anderer Agent dich braucht: Das Panel färbt sich bernsteinfarben, ein Zähler in der Symbolleiste zeigt, wie viele warten, und in der Agenten-Liste beantwortest du die Rückfrage mit einem einzigen Tippen – ganz ohne im Terminal zu tippen." },
      { title: "Terminal-Tasten über der Tastatur", text: "Eine Reihe aus dreizehn Tasten – ESC, TAB, CTRL, Pfeile, Home, End, PgUp, PgDn –, die statt zu scrollen in eine zweite Zeile umbricht, sodass nichts außerhalb des Bildschirms verschwindet. Ergänze F1–F12, Ctrl-Kombinationen oder eigene Escape-Sequenzen aus einer Vorlagen-Palette." },
      { title: "Portweiterleitung ohne Befehle", text: "Tunnel hängen am Server-Profil und gehen beim Verbinden automatisch hoch." },
      { title: "Übersteht Sperre und Netzwechsel", text: "Gib einem gespeicherten Server mehrere Adressen – eine LAN-IP zu Hause und eine VPN-IP – und Mobile SSH wählt diejenige, die antwortet, versucht dabei zuerst die zuletzt funktionierende und verbindet sich neu, sobald sich das Netzwerk ändert. Auf Android halten ein Vordergrunddienst und Wake Locks Shells bei ausgeschaltetem Bildschirm am Leben; auf iOS bringen dich Auto-Reconnect plus tmux-Auto-Attach dorthin zurück, wo du aufgehört hast." },
      { title: "Eternal Terminal", text: "Ein optionaler ET-Transport hält die entfernte Shell über Netzwerkausfälle, Schlafmodus und IP-Wechsel hinweg am Leben. Kein etserver auf dem Host? Mobile SSH kann ihn für dich über SSH installieren." },
      { title: "Erweiterbar mit Plugins", text: "Durchsuche einen öffentlichen Katalog und installiere Plugins bei Bedarf, um neue Workflows hinzuzufügen. Jedes Plugin wird heruntergeladen und per SHA-256 verifiziert im app-privaten Speicher abgelegt." }
    ],
    sectionAHead: "Gebaut für mobile SSH-Arbeit",
    sectionAIntro:
      "Mobile SSH hält den üblichen Admin-Weg kurz: Server speichern, verbinden, Sitzungen am Leben halten, bei Bedarf Dateien bewegen und schnell zu aktiven Terminals zurückkehren.",
    features: [
      { title: "SSH-Terminal", text: "xterm-256color-Terminal mit 24-bit True Color, Kursivschrift, Suche im Terminal, OSC 133-Shell-Integration und Pinch-to-Zoom-Textgröße – plus konfigurierbarer Schriftart und konfigurierbarem Farbschema sowie Nerd-Font-Powerline-/-Icon-Glyphen auf Android und iOS." },
      { title: "Direktverbindungen (Android)", text: "Verbinde dich über USB/UART oder ein gekoppeltes Bluetooth-Classic-Gerät mit einer Konsole oder prüfe USB-HID-Berichte. Für vertrauenswürdige Netze gibt es Telnet. Alle Optionen sind zunächst deaktiviert." },
      { title: "Multi-Session-Raster", text: "Bis zu acht SSH-Sitzungen in einem veränderbaren Raster – Tippen auf ein Panel für Fokus, Doppeltippen für Vollbild, Pinch zum Textgrößen-Anpassen." },
      { title: "Anklickbare Links", text: "URLs im Terminal sind unterstrichen und öffnen sich mit einem Tippen im Browser – kein Kopieren oder Wechseln der App nötig." },
      { title: "Serverordner und Servernamen", text: "Gespeicherte Server in einklappbare Gruppen organisieren und einem Server einen Namen geben, der statt seiner Adresse erscheint. Die Adresse kommt zurück, sobald ein Name mehrdeutig wäre – so verschwimmen Einträge nie ineinander." },
      { title: "Agenten-Benachrichtigungen", text: "Agenten melden sich über das Terminal, deshalb weiß die App, welcher blockiert ist und woran. Antworte mit einem Tippen aus der Agenten-Liste; Benachrichtigungen ersetzen einander, statt sich zu stapeln, und ein Tippen öffnet genau das Panel, das sich gemeldet hat." },
      { title: "Private Schlüssel", text: "Nutze Passwörter oder private Schlüssel und erzeuge Ed25519- oder ECDSA-Schlüssel auf dem Gerät, unter Android auch RSA. Android unterstützt außerdem FIDO2 über USB/NFC und SSH-Agent-Weiterleitung pro Server." },
      { title: "SFTP-Übertragung", text: "Durchsuche lokale und entfernte Dateien, stelle Übertragungen in die Warteschlange, benenne Dateien um, lösche sie und prüfe Berechtigungen. Unter Android kannst du fehlgeschlagene Übertragungen fortsetzen, erneut versuchen oder neu starten und Uploads in der Terminal-Kopfzeile verfolgen." },
      { title: "Portweiterleitung", text: "Lokale Tunnel-Angaben mit einem Serverprofil speichern – sie öffnen sich beim Verbinden automatisch, auch nach einem Reconnect in einem neuen Netzwerk, ohne dass du sie von Hand neu aufbauen musst." },
      { title: "Reconnect-Workflow", text: "Wechselt das Netzwerk, wählen die Sitzungen sofort neu, statt eine tote Route auslaufen zu lassen, und eine Sitzung im Backoff wacht auf, sobald ein nutzbares Netzwerk erscheint. Auf iOS wird ein Server, der stillschweigend nicht mehr antwortet, erkannt und neu verbunden." },
      { title: "Sicherung & Wiederherstellung", text: "Sichere Server, Zugangsdaten und Einstellungen mit optionaler Passphrase und Vorschau für Zusammenführen/Ersetzen. Beide Plattformen sichern VPN-Profile. Aktuelle Android- und iOS-Backups teilen ein Format und bewahren unterstützte plattformspezifische Einstellungen." },
      { title: "Eternal Terminal", text: "Verbinde dich über Eternal Terminal (ET) für Sitzungen, die Netzwerkausfälle, Schlafmodus und IP-Wechsel überstehen – mit optionaler automatischer etserver-Einrichtung über SSH." },
      { title: "Multiplexer-Manager", text: "Über tmux-, herdr- und Zellij-Manager auf beiden Plattformen Sitzungen anhängen, umbenennen, erstellen, teilen, zoomen oder beenden. Eine gemeinsame Multiplexer-Schaltfläche öffnet die verfügbaren Manager; im Serverprofil wählst du das Anhängen beim Verbinden." },
      { title: "Plugins", text: "Durchsuche und installiere Plugins mit Prüfsummenverifizierung. Unter Android kannst du sie aus ihrem ursprünglichen Katalog aktualisieren und dabei Einstellungen und Daten behalten. Prüfe die Änderungen geführter Einrichtungsabläufe, bevor du sie genehmigst." },
      {
        "title": "Serveridentität und Sprungserver",
        "text": "Erreiche Server über gespeicherte Bastionen auf beiden Plattformen. SSH-Serveridentitäten werden vor der Anmeldung geprüft. Beide Plattformen vertrauen neuen Hostschlüsseln ohne Zertifikat standardmäßig automatisch, bieten eine Einstellung zur Bestätigung und lehnen geänderte Schlüssel ab."
      },
      {
        "title": "Entfernte Desktops",
        "text": "Öffne VNC-Desktops durch SSH unter Android/iOS mit Berührung, Tastatur, Zwischenablage und serverseitig unterstützter Größenanpassung."
      },
      {
        "title": "VPN- und Proxy-Clients",
        "text": "Verwalte Profile für SSH VPN, SOCKS5-Proxys, WireGuard, Shadowsocks und OpenVPN auf Android und iOS vom Startbildschirm aus. Unter Android gibt es auch eine Kachel in den Schnelleinstellungen und das Plugin VPN Setup für deinen eigenen WireGuard-Server."
      },
      {
        "title": "Chat mit Programmieragenten unter Android",
        "text": "Lies und beantworte eine bestehende Claude Code- oder Codex-Unterhaltung mit formatierten Antworten, kopierbarem Code und Anhängen. Chat teilt den Terminalentwurf und startet den Agenten niemals neu oder erstmalig. Stelle weitere Anfragen in die Warteschlange, während der Agent arbeitet."
      },
      {
        "title": "Geplante Prompt-Vorlagen",
        "text": "Experimentell unter Android und standardmäßig deaktiviert: Plane ausschließlich lesende Aufgaben für Claude Code oder Codex auf deinem Server. Prüfe Ergebnisse, starte sofort, pausiere oder entferne den Zeitplan vom Server."
      },
      {
        "title": "Sprachsteuerung nach deinen Wünschen",
        "text": "Nutze Gemma 4 unter Android oder Apple Intelligence auf einem unterstützten iPhone. Beide Apps können auch den Sprachdienst auf deinem eigenen SSH-Server nutzen."
      }
    ],
    multiHead: "Ein Bildschirm, mehrere aktive Shells",
    multiP1:
      "Die Terminalansicht kann mehrere aktive SSH-Sitzungen im Raster halten. Panel antippen zum Tippen, Zusatztastenreihe für Terminalsteuerung verwenden, mit Pinch die Textgröße anpassen und ein Panel doppelt antippen, wenn Vollbildfokus nötig ist.",
    multiP2:
      "Der Startbildschirm beantwortet die Frage „Wohin kann ich zurückkehren?“ – die gerade laufenden Verbindungen und die tmux-Sitzungen, die auf deinen gespeicherten Servern warten, aus einem gespeicherten Schnappschuss rekonstruiert, sodass sie auch ganz ohne Netzwerk erscheinen.",
    multiAlt:
      "Mobile SSH auf einem Smartphone mit zwei aktiven SSH-Terminal-Sitzungen in einer nebeneinander angeordneten geteilten Ansicht.",
    sftpHead: "SFTP, wenn das Terminal nicht reicht",
    sftpBody:
      "Lokale und entfernte Ordner durchsuchen, Transfers vormerken, das Verzeichnis jeder tmux-Sitzung merken und entfernte Dateien in anderen Apps öffnen. Beide Plattformen empfangen geteilte Dateien für Terminalsitzungen; iOS merkt sich einen in Dateien gewählten Ordner.",
    sftpCtaGuide: "Dateiübertragungs-Anleitung",
    sftpCtaAll: "Alle Funktionen",
    sftpAlt:
      "Dateiübertragungs-Bildschirm von Mobile SSH auf einem Telefon mit lokalem und entferntem Panel.",
    galleryHead: "Auf einem echten Gerät ansehen",
    galleryIntro:
      "Screenshots von Android-Telefonen und iPhones – dieselben Bildschirme, mit denen du Server hinzufügst, in Terminals arbeitest, mehrere Sitzungen ausführst und Dateien per SFTP überträgst.",
    carouselPrev: "Vorheriger Screenshot",
    carouselNext: "Nächster Screenshot",
    carouselDot: "Zu Position {n} wechseln",
    videoHead: "In Aktion sehen",
    videoIntro: "Kurze Demos auf beiden Plattformen. Android: der Startbildschirm, der zeigt, wo du wieder einsteigen kannst, eine Sitzungs-Symbolleiste, die nur anbietet, was der jeweilige Server kann, das Senden einer Datei direkt in die Eingabezeile sowie die Manager für tmux, herdr und Zellij. iOS: der Start direkt in ein laufendes Terminal und der Startbildschirm, zu dem du zurückkehrst.",
    videoAlt: "Android-Demo mit dem Startbildschirm, der fortsetzbare tmux-Sitzungen auflistet, der Sitzungs-Symbolleiste, dem Anhängen einer Datei an die Eingabezeile und den Sitzungsmanagern für tmux, herdr und Zellij",
    videoIosAlt: "iOS-Demo, in der Mobile SSH direkt in eine laufende SSH-Terminalsitzung startet und danach zum Startbildschirm zurückkehrt, mit dem tmux-Manager, den Einstellungen und den übrigen Bildschirmen der App",
    muxHead: "Ein Video pro Sitzungsmanager",
    muxIntro:
      "Die Übersichtsdemos stellen tmux, herdr und Zellij vor. Diese längeren Aufnahmen zeigen auf beiden Plattformen die Steuerung von Sitzungen, Fenstern, Tabs und Panes an einem laufenden Server.",
    muxItems: [
        {
          text: "Sitzungen, Fenster und Bereiche direkt vom Startbildschirm aus, eine Sitzung mit Glocke markiert, weil dort etwas Aufmerksamkeit verlangt. Hänge ein Fenster an, und das laufende Terminal folgt ihm; lege ein Fenster an und benenne es — ohne ein einziges Präfix-Kürzel zu tippen.",
          androidAlt: "Android-Demo des tmux-Managers: die zwischengespeicherte Sitzungsliste des Startbildschirms, dann Sitzungen, Fenster und Bereiche, das Anhängen eines Fensters, dem das Terminal folgt, und das Anlegen eines benannten Fensters.",
          iosAlt: "iOS-Demo des tmux-Managers: tmux-Sitzungen mit ihrem Alter und einer Glocke an einer, die auf Eingabe wartet, dann Fenster und Bereiche, jede Zeile mit Öffnen, Umbenennen und Beenden."
        },
        {
          text: "Arbeitsbereiche, Tabs und Bereiche, die echten Agentenzustand tragen — ein Agent arbeitet, einer ist blockiert und wartet auf einen Menschen. Sieh dir den blockierten an, antworte ihm vom Telefon aus und beobachte, wie herdr ihn als arbeitend und dann als fertig einstuft.",
          androidAlt: "Android-Demo des herdr-Managers: Sitzungen und Arbeitsbereiche mit Agentenzustand beschriftet, ein Agent als „needs you“ markiert, die Antwort vom Telefon aus, und ein neuer Arbeitsbereich, der angelegt und umbenannt wird.",
          iosAlt: "iOS-Demo des herdr-Managers: Arbeitsbereiche mit Agentenzustand und ein Antwortblatt, das getippte Eingabe an einen blockierten Agenten sendet, gefolgt von Enter."
        },
        {
          text: "Sitzungen mit ihrem Alter, dann Tabs und Bereiche. Sieh dir die Ausgabe eines Bereichs an, füge einen benannten Tab hinzu, hole den wichtigen nach vorn und hänge dich an — ohne irgendetwas an der Eingabeaufforderung zu tippen.",
          androidAlt: "Android-Demo des Zellij-Managers: Sitzungen mit ihrem Alter, Tabs und Bereiche, die Vorschau der Ausgabe eines Bereichs, das Anlegen eines benannten Tabs und das Anhängen einer Sitzung.",
          iosAlt: "iOS-Demo des Zellij-Managers: eine Sitzung mit Anhängen, Umbenennen, Beenden und Löschen, ihre Tabs und ein Bereich mit Vorschau und beiden Teilungsrichtungen."
        }
    ],
    demoHead: "Drei weitere, auf Android gefilmt",
    demoIntro:
      "Von diesen gibt es noch keine iOS-Fassung. Derselbe echte Server wie in den Demos oben: eine Sitzung, die es übersteht, wenn du die App verlässt, ein Schlüssel, der auf dem Telefon entsteht, statt in es hineingetippt zu werden, und Server, gruppiert so, wie du über sie denkst.",
    demoItems: [
      {
        title: "Die Sitzung überlebt die App",
        text: "Android hält die Verbindung in einem Vordergrunddienst; die dauerhafte Benachrichtigung nennt den Server und bietet Alle trennen. Verlasse die App bei laufendem Log und kehre zur aktiven Sitzung zurück. iOS erlaubt nur kurze Hintergrundzeit und verbindet sich danach erneut mit deinem Multiplexer.",
        androidAlt:
          "Android-Demo einer Sitzung, die im Hintergrund weiterläuft: ein HTTP-Log, das live ins Terminal strömt, die Abfrage der Benachrichtigungsberechtigung, die dauerhafte Benachrichtigung, die den verbundenen Server nennt, mit „Alle trennen“, dann der Wechsel zum Startbildschirm des Telefons und die Rückkehr zu demselben Strom, der weiterhin eintrifft."
      },
      {
        title: "Schlüssel entstehen hier, statt getippt zu werden",
        text: "Erzeuge einen Ed25519-Schlüssel auf dem Telefon: eine Bezeichnung, ein Benutzername, eine optionale Passphrase. Das Blatt, das danach erscheint, zeigt die öffentliche Hälfte, die in die authorized_keys eines Servers gehört, und kann jede der beiden Hälften teilen oder speichern.",
        androidAlt:
          "Android-Demo der Schlüsselerzeugung: der Dialog „SSH-Schlüssel erzeugen“ mit einer Bezeichnung, einem Benutzernamen, dem Schlüsseltyp Ed25519 und einer Passphrase, dann das Blatt mit dem öffentlichen Schlüssel, das anbietet, den Schlüssel zu teilen oder zu speichern."
      },
      {
        title: "Server leben in Ordnern, die du benennst",
        text: "Gruppiere gespeicherte Server in Ordner und klappe die zu, die du gerade nicht brauchst. Dieselbe Aufnahme endet im Terminal, wo eine von einem Befehl ausgegebene URL unterstrichen und antippbar ist, statt etwas, das du von Hand markieren musst.",
        androidAlt:
          "Android-Demo der Server-Ordner: gespeicherte Server, gruppiert in benannte Ordner, die sich auf- und zuklappen lassen, dann ein Terminal, in dem URLs in der Befehlsausgabe unterstrichen und antippbar sind."
      }
    ],
    graphicsHead: "Ein animiertes Diagramm, im Terminal",
    graphicsBody:
      "Ein GIF mit 36 Bildern, über das Kitty-Grafikprotokoll gestreamt und von der App im Takt der Datei selbst dekodiert — nicht von außen weitergeschaltet. Danach die Escape-Sequenzen, an denen ein Terminal gemessen wird: OSC 8 macht Build-Nummern und Dashboard-Namen antippbar, OSC 52 lässt die Gegenstelle in die Zwischenablage deines Telefons schreiben, und OSC 777 löst eine echte Android-Benachrichtigung aus.",
    graphicsAlt:
      "Android-Demo eines animierten Latenzdiagramms, das über das Kitty-Grafikprotokoll ins Terminal gestreamt wird, gefolgt von OSC-8-Links, einem OSC-52-Schreibvorgang in die Zwischenablage und einer OSC-777-Benachrichtigung.",
    lightboxClose: "Schließen",
    lightboxPrev: "Zurück",
    lightboxNext: "Weiter",
    galleryAlts: [
      "Startbildschirm von Mobile SSH auf einem Android-Telefon mit einem Banner „Aktive Sitzungen“ und einer Fortsetzen-Liste gespeicherter Server, darüber Schaltflächen für Server, Anmeldedaten, Einstellungen, Über und Plugins.",
      "Dialog „Server hinzufügen“ auf einem Telefon mit Feldern für Servername, Host und Port, weitere Adressen, Anmeldedaten, privaten Schlüssel und Portweiterleitungen.",
      "Einzelnes SSH-Terminal auf einem Telefon mit dem Patch eines Coding-Agenten und einem bestandenen Testlauf, unter der Sitzungs-Symbolleiste.",
      "Zwei SSH-Sitzungen in einer nebeneinander angeordneten geteilten Ansicht auf einem Telefon.",
      "Vier SSH-Sitzungen in einem Raster auf einem Telefon, jede auf einem anderen Server, mit hervorgehobenem aktivem Panel.",
      "SFTP-Dateiübertragungs-Bildschirm auf einem Telefon mit Panels „Mein Telefon“ und „Remote-Host“.",
      "Über-Dialog auf einem Telefon mit Feldern für Version, Autor, Lizenz und Website.",
      "Dialog „SSH-Schlüssel erzeugen“ auf einem Telefon mit Feldern für Bezeichnung, Benutzer, Schlüsseltyp und Passphrase.",
      "Dialog „Öffentlicher Schlüssel“ auf einem Telefon mit dem erzeugten Schlüssel und Optionen zum Kopieren, Teilen und Speichern.",
      "Bildschirm „Gespeicherte Server“ mit Servern, die in einklappbaren Gruppen „Arbeit“ und „Privat“ organisiert sind.",
      "SSH-Terminal auf einem Telefon mit https://-URLs, die als antippbare, anklickbare Links unterstrichen sind.",
      "Zellij-Manager auf einem Android-Telefon mit einer Auflistung von Sitzungen, Tabs und Panels samt Schaltflächen zum Anhängen, Umbenennen, Beenden und Fokussieren.",
      "Tmux-Manager auf einem Telefon mit einer Auflistung von tmux-Sitzungen, -Fenstern und -Panels samt Schaltflächen zum Anhängen, Umbenennen und Wechseln.",
      "Plugins-Bildschirm auf einem Telefon mit einem installierbaren Plugin-Katalog mit Tailscale, WireGuard und Claude Code CLI.",
      "AI-Chat-Plugin auf einem Telefon, das eine Antwort eines lokalen llama3.2-Modells streamt, das über SSH auf dem entfernten Server läuft.",
      "Dialog „Server hinzufügen“ auf einem Telefon mit dem Transport auf Eternal Terminal eingestellt, damit Sitzungen Netzwerkausfälle überstehen."
    ],
    galleryIosAlts: [
      "Verbindungsformular von Mobile SSH auf einem iPhone mit Feldern für Server, Authentifizierung, Ordner und Transport.",
      "Gespeicherte Server auf einem iPhone, organisiert in die Gruppen „Production“ und „Staging“, mit Serversuche.",
      "Aktives SSH-Terminal auf einem iPhone mit tmux-Statusleiste und Zusatztastenreihe unten.",
      "Zwei SSH-Sitzungen übereinander in einem Raster auf einem iPhone mit Panels, die per Tippen fokussiert werden.",
      "Dateiübertragung auf einem iPhone mit Panels „Mein Telefon“ und „Remote-Host“ sowie einem Protokoll abgeschlossener Übertragungen.",
      "Schlüssel-Authentifizierung auf einem iPhone mit einem auf dem Gerät erzeugten Ed25519-Schlüssel und kopierbarem öffentlichem Schlüssel.",
      "Tmux-Manager auf einem iPhone mit einer Auflistung von Sitzungen und Fenstern samt Aktionen zum Öffnen, Umbenennen und Beenden – eine Glocke markiert einen Agenten, der auf Eingabe wartet.",
      "SSH-Terminal auf einem iPhone, verbunden mit einem tmux-Fenster, das Code in einem entfernten Editor zeigt.",
      "Plugin-Katalog auf einem iPhone mit Tailscale, WireGuard, Claude Code CLI, VS Code und AI Chat zur Installation.",
      "Verbindungsformular auf einem iPhone mit dem Transport auf Eternal Terminal eingestellt, damit Sitzungen Netzwerkausfälle überstehen.",
      "Einstellungen für Agenten-Benachrichtigungen auf einem iPhone mit Schaltern für Vibration, Ton und Nur-Kopfhörer.",
      "Startbildschirm von Mobile SSH auf einem iPhone mit einem Banner „Aktive Sitzungen“ und einer Fortsetzen-Zeile, um zu einer laufenden Sitzung zurückzukehren, darunter Kacheln für Server, Anmeldedaten, Logs, Einstellungen, Über und Plugins."
    ],
    compareHead: "Mobile SSH-Clients im Vergleich",
    compareIntro:
      "Vergleiche SSH-Clients, lokale Shells und Apps für Programmieragenten. Prüfe, welche Verbindungen deine Hardware unterstützt, wo dein Agent läuft und welche Funktionen ein Abo erfordern.",
    compareGuideTitle: "Vergleichsleitfaden",
    compareGuideText: "Vergleiche Mobile SSH mit Termius, ConnectBot, ServerBox, Blink Shell und Termux. Entdecke auch serielle Terminals und Programmieragenten für unterwegs.",
    privacyTitle: "Datenschutzerklärung",
    privacyText: "Welche Verbindungsdaten lokal gespeichert werden und was an deine Server gesendet wird.",
    vpnHead: "Ein VPN in deinem eigenen Cloud-Konto",
    vpnBody: "Auf einem kompatiblen Android-Build kann das Plugin VPN Setup einen Cloud-Server erstellen, wg-easy installieren und einen WireGuard-Client importieren oder einen vorhandenen öffentlichen Server verwenden. Prüfe jede Änderung auf deinem Smartphone. Die Ressourcen und ihre laufenden Kosten gehören zu deinem Cloud-Konto.",
    vpnAlt: "Mobile SSH VPN-Werbevideo mit Demo-Bildschirmen zur Cloud-Einrichtung und Client-Verwaltung, gefolgt von Netzwerkillustrationen und einem Hinweis zu verschlüsseltem DNS",
    vpnTranscriptLabel: "Szenenbeschreibung lesen",
    vpnTranscript: "Das Video zeigt die Auswahl eines Cloud-Anbieters, die Prüfung einer Hetzner-Bereitstellung, die Verwaltung von WireGuard-Profilen und das Öffnen gespeicherter Hosts. Netzwerkillustrationen zeigen ein VPN-Gateway, das Geräte verbindet, WireGuard-Tunnel und SSH-Verbindungen. Die DNS-Szene weist darauf hin, dass verschlüsseltes DNS separat eingerichtet werden muss und ein Resolver die Abfragen sehen kann. Dies sind illustrierte Beispiele, keine Garantie dafür, dass die Einrichtung eines VPN automatisch jedes private Netzwerk verbindet. Die Schlussbotschaft lautet: deine Cloud, dein VPN.",
    vpnCtaGuide: "Dein VPN einrichten",
    vpnCtaProviders: "Cloud-Anbieter auswählen",
    carHead: "Dein Entwicklungsrechner, vom Beifahrersitz aus",
    carAlt: "Animation eines Beifahrers, der über ein VPN-Gateway auf einen Entwicklungsrechner zu Hause zugreift, während Gemma auf dem Smartphone läuft",
    carTranscript: "Ein Auto fährt zwischen Mobilfunkmasten, während ein Smartphone über ein VPN-Gateway mit einem Entwicklungsrechner zu Hause verbunden ist. Auf dem Smartphone ist ein installiertes Gemma 4-Modell dargestellt. Wenn das Signal ausfällt, veranschaulicht die Animation lokale Inferenz, während das VPN die Verbindung wiederherstellt; mit der Verbindung kehrt der Fernzugriff zurück. Die IP-Adressen sind Beispiele. Dies ist eine Illustration, kein Live-Test des VPN oder des Modells.",
    featuresPromoHead: "Deine Werkzeuge, in einer App",
    featuresPromoAlt: "Mobile SSH unter Android mit Terminalrastern, Chat mit Programmieragenten, SFTP, Git-Diffs, Sitzungsmanagern und gespeicherten Servern",
    featuresPromoTranscript: "Android-Bildschirme zeigen mehrere SSH-Terminals, Chat mit Programmieragenten, lokale und entfernte Dateien in SFTP, einen Git-Diff, Sitzungsmanager und in Ordnern gespeicherte Server. Der Abschlussbildschirm verlinkt auf die Mobile SSH-Website.",
    everydayHead: "Deine Werkzeuge, wo immer du bist",
    everydayAlt: "Animierte Alltagsszenen mit Mobile SSH im Flugzeug, im Bus, unterwegs, in einer Besprechung und beim Warten in einer Schlange",
    everydayTranscript: "Die illustrierten Szenen zeigen Gemma, das während eines Fluges lokal auf einem Smartphone läuft, gefolgt vom Zugriff über Wi-Fi und VPN auf einen Rechner zu Hause. Weitere Szenen verbinden eine Busfahrt mit Terminalsitzungen, einen Halt unterwegs mit dem tmux-Manager, eine Besprechung mit einem Git-Diff und das Warten in einer Schlange mit gespeicherten Servern. Dies sind illustrierte Arbeitsabläufe, keine Live-Tests von Verbindungen oder Modellen."
  },
  features: {
    metaTitle: "Funktionen | Mobile SSH",
    metaDescription:
      "Verbinde dich mit deinen Servern über SSH, entfernte Git-Werkzeuge, SFTP, VNC, VPN-Clients und Sitzungsmanager.",
    eyebrow: "Funktionsliste",
    h1: "Mobile-SSH-Funktionen",
    intro:
      "Verbinde dich mit deinen Servern über SSH, entfernte Git-Werkzeuge, SFTP, VNC, VPN-Clients und Sitzungsmanager. Nutze Gemma 4 unter Android oder Apple Intelligence auf einem unterstützten iPhone. Beide Apps können auch den Sprachdienst auf deinem eigenen SSH-Server nutzen.",
    groups: [
      {
        title: "Plattformen",
        items: [
          "Android 8.0 oder neuer — die Verfügbarkeit bei Google Play hängt vom Veröffentlichungskanal ab; für geschlossene Testversionen ist eine Anmeldung erforderlich",
          "iOS 16 oder neuer auf iPhone und iPad – öffentliche Beta über TestFlight",
          "Aktuelle Android- und iOS-Versionen nutzen Backupformat 2 für Inventar und Einstellungen; ein Import macht nicht unterstützte Plattformfunktionen nicht verfügbar",
          "Diese Liste entspricht dem neuesten Quellcode der Apps; die Verfügbarkeit hängt vom Store und der Betaversion ab. Experimentelle Funktionen sind gekennzeichnet"
        ]
      },
      {
        title: "Verbindungen",
        items: [
          "Passwort- und Private-Key-Authentifizierung",
          "Private Schlüssel Ed25519, ECDSA (P-256/384/521) und RSA auf Android; Ed25519 und ECDSA auf iOS. Beide Plattformen öffnen passphrasenverschlüsselte Schlüssel",
          "Gespeicherte Serverprofile mit Host, Port, Benutzer, Anmeldedaten, privatem Schlüssel und optionalen Tunneln – klone ein Profil, um seine Einstellungen in einen neuen Server zu übernehmen",
          "Gib einem Server einen Namen, und die Liste zeigt ihn statt der Adresse – die Adresse kommt zurück, sobald zwei Einträge sonst gleich aussähen",
          "Gespeicherte Server nach Name, Host, Port, Anmeldedaten oder einer ihrer Alternativadressen durchsuchen",
          "Verbindest du dich unter zwei gespeicherten Einträgen zweimal mit derselben Maschine, merkt die App das – sie vergleicht den Fingerabdruck des Host-Keys und bietet an, beide zu einem Server mit mehreren Adressen zusammenzuführen",
          "Suche-zuerst-Sitzung-hinzufügen-Ablauf: gespeicherten Server auf einer eigenen Suchseite auswählen und mit einem Tippen verbinden",
          "Mehrere Adressen pro gespeichertem Server für LAN/VPN-Roaming – der Reihe nach gewählt, wobei die zuletzt funktionierende Adresse zuerst versucht wird, und bei Netzwechsel setzt die Wiederverbindung ein",
          "Wiederverwendbare Anmeldedaten, die bei der Servereinrichtung ausgewählt werden können",
          "Ein Startbildschirm rund ums Weitermachen: die gerade laufenden Verbindungen und die tmux-Sitzungen, die auf deinen Servern warten – aus einem gespeicherten Schnappschuss, sodass sie auch ohne Netzwerk erscheinen und jeder Eintrag mit seinem Alter versehen ist. Unter iOS ist die Liste „Zuletzt“ in den Dialog „Neue Verbindung“ umgezogen, wo ein Tippen das Formular vorausfüllt",
          "IPv6 durchgehend: Literale in eckigen Klammern mit optionalem Port in den Adressfeldern und IPv6-Ziele in eckigen Klammern in Portweiterleitungsregeln",
          "Login-Log für erfolgreiche und fehlgeschlagene Versuche, das die genau gewählte Adresse und bei einem Fehlschlag auch den Grund festhält",
          "Teleport-Proxy-Transport (experimentell, Android): mit Benutzername, Passwort und OTP anmelden oder eine Teleport-Konfigurations- oder Identitätsdatei importieren, Cluster-Knoten durchsuchen und dann Terminals, SFTP, tmux und Plugins über den Proxy-Tunnel ausführen",
          "Gespeicherte SSH-Sprungserver auf beiden Plattformen, mit geordneten Ketten bis acht aufgelöste Sprünge; jeder hat eigene Zugangsdaten und Identitätsprüfung",
          "Android-SSH-Agent-Weiterleitung: pro Server aktivieren, damit entfernte Programme Signaturen gespeicherter Schlüssel anfragen; optionale Freigabe, private Schlüssel bleiben am Telefon",
          "Android-FIDO2 über USB/NFC: OpenSSH-Sicherheitsschlüssel registrieren oder importieren und Touch-/PIN-Anfragen beantworten"
        ]
      },
      {
        title: "Direktverbindungen (Android)",
        items: [
          "Einstellungen → Allgemein → Direktverbindungen — Aktiviere die gewünschten Terminals und öffne eines auf dem Startbildschirm. Standardmäßig sind alle deaktiviert. Sobald du das Terminal verlässt oder die App in den Hintergrund schickst, wird die Verbindung getrennt.",
          "USB-Seriell und USB HID erfordern ein Telefon mit USB-Host-Unterstützung.",
          "USB-Seriell / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Wähle den Port und passe Baudrate, Datenbits, Parität und Stoppbits an dein Gerät an. Voreingestellt ist 115200 8N1. Erlaube den USB-Zugriff auf Anfrage.",
          "Bluetooth-Seriell (SPP) — Kopple zuerst in den Bluetooth-Einstellungen ein serielles Bluetooth-Classic-Gerät.",
          "Telnet überträgt Passwörter und Daten unverschlüsselt. Verwende es nur in einem vertrauenswürdigen Netzwerk. Gib Host und Port ein (Standard 23). Gespeicherte SSH-Zugangsdaten bleiben getrennt.",
          "Einstellungen → Allgemein → USB HID — Zeige USB HID auf dem Startbildschirm an, um Geräteberichte anzusehen und zu senden. USB-Sicherheitsschlüssel funktionieren unabhängig von dieser Einstellung."
        ]
      },
      {
        title: "Terminal",
        items: [
          "Terminalverhalten im Stil von VT100/xterm-256color mit 24-bit True Color und Kursivschrift – der Shell werden TERM=xterm-256color und COLORTERM=truecolor mitgeteilt",
          "Wähle 1,000, 5,000, 10,000 oder 50,000 Verlaufszeilen; Standard sind 5,000. Unter Android teilen sich SSH- und Direktverbindungen den Speicher für den Verlauf. Bei Platzmangel bleiben die neuesten Zeilen erhalten. Änderungen gelten für neue Bereiche.",
          "Suche im Terminal – den Scrollback und den sichtbaren Bildschirm durchsuchen und zwischen Treffern springen (Android und iOS)",
          "Shell-Integration (OSC 133): von Prompt zu Prompt springen, die vollständige Ausgabe eines Befehls auswählen – den Build-Fehler von vor 300 Zeilen, nicht nur den letzten – und benachrichtigt werden, wenn ein lang laufender Befehl fertig ist (Android und iOS)",
          "Inline-Bilder im Terminal über das Kitty-Grafikprotokoll, die Pinch-Zoom und Neuumbruch überstehen, statt zu verschwinden (Android und iOS)",
          "Die App zeichnet Block-, Braille- und Sextant-Mosaikglyphen selbst, sodass chafa, timg und ANSI-Kunst auf Android und iOS korrekt ins Raster passen",
          "Berührungen senden auf beiden Plattformen Mausklicks an Terminalprogramme mit Mausverfolgung, mit optionalem Ziehen; iOS bietet zusätzlich eine Einstellung, um stattdessen den Cursor zu platzieren",
          "Unter iOS scrollst du in tmux per Wischgeste durch Vollbildprogramme, die Mauseingaben anfordern. Am Shell-Prompt öffnet die Geste den Kopiermodus von tmux.",
          "Die Bereichskopfzeile nennt das tatsächliche Arbeitsverzeichnis des Bereichs, bei tmux erfragt oder von der Shell über OSC 7 gemeldet (Android / iOS)",
          "Zusatztastenreihe aus dreizehn Tasten – ESC, TAB, CTRL, Pfeile, Home, End, PgUp, PgDn, Tastaturumschaltung –, die statt zu scrollen in eine zweite Zeile umbricht und den Rest in ein Überlaufmenü faltet, sodass keine Taste außerhalb des Bildschirms landet",
          "Die Reihe auf Android und iOS anpassen: aus einer Palette von rund 45 Vorlagen hinzufügen, darunter F1–F12, Ctrl-Kombinationen und Symbole; entfernen, neu anordnen, ausblenden, eigene Escape-Sequenz-Tasten definieren und auf die Standardwerte zurücksetzen, mit Live-Vorschau",
          "Antippen für Fokus, optionales „Tippen zeigt Tastatur“, Aktionen Kopieren und Alles kopieren",
          "Pinch-Zoom-Textgröße mit Größenänderung des entfernten Terminals",
          "Vollbildmodus per Doppeltipp",
          "Tippe unter Android im Querformat auf einen Servernamen, um die Sitzung zu wechseln oder zwei Sitzungen nebeneinander zu vergleichen. Bei geöffneter Tastatur erhält das aktive Terminal mehr Platz",
          "Halte Terminaltext gedrückt, um ihn auszuwählen, und wähle dann Kopieren, Einfügen, Teilen oder Alles auswählen. Android hält Kopieren und Einfügen in der Auswahlleiste sichtbar, ohne die Bereiche zu verkleinern; schmale Bildschirme verwenden Symbole",
          "OSC 52-Zwischenablage – Text aus einer entfernten tmux- oder vim-Sitzung direkt in die Telefon-Zwischenablage kopieren (Android und iOS)",
          "Hardwaretastaturen und Diktat auf beiden Plattformen; iOS aktiviert Diktat und Vorschläge samt Autokorrektur standardmäßig. Für direkte Eingabe ausschalten",
          "Unterstützung externer und Bluetooth-Tastaturen auf Android und iOS, einschließlich Pfeiltasten, Funktionstasten und Ctrl/Alt-Tastenkombinationen",
          "Bracketed Paste, damit mehrzeiliger Zwischenablage-Inhalt nicht automatisch ausgeführt wird",
          "Die mitgelieferte Nerd Font stellt auf Android und iOS Powerline-, Starship-, Devicon- und Material-Design-Icon-Glyphen dar, die die Systemschrift sonst als leere Kästchen zeigen würde",
          "Breite CJK-, Emoji- und kombinierende Zeichen werden auf Android und iOS korrekt vermessen und gezeichnet, einschließlich Graphem-Cluster und Zero-Width-Joiner",
          "Konfigurierbare Terminalschrift (System-Monospace, JetBrains Mono oder Source Code Pro) und ANSI-Farbschema (Solarized, Gruvbox, Dracula, Nord) auf Android und iOS, live auf offene Panels angewendet",
          "Passe die Terminalschriftgröße in den Einstellungen oder mit einer Zwei-Finger-Geste an. Unter Android und in neueren iOS-Betas folgen die Terminalfarben standardmäßig dem App-Design. Solarized wechselt zwischen heller und dunkler Palette. Schalte die Anpassung aus, um eine feste Palette zu verwenden.",
          "Durchsatz und Anzeigen hängender Verbindungen unterscheiden ausgelastete Befehle von fehlender Antwort; optionales Abdunkeln und Vibrieren",
          "Unter Android ist der Modus für langsame Verbindungen standardmäßig aktiv. Er verringert Verzögerungen beim Tippen. Große Ausgaben können länger dauern. Verbinde dich nach einer Änderung erneut",
          "Einstellungen steuern entfernte Meldungen, Befehlsabschlussalarme und entfernte Zwischenablageabfragen; Freigaben sind standardmäßig aus",
          "Terminalspiele können auf Android und iOS Wischgesten aktivieren, die Pfeiltasten senden; standardmäßig dienen Wischgesten weiterhin zum Scrollen",
          "Unter Android kannst du in Obere Symbole Aktionen der Werkzeugleiste umordnen oder ausblenden und Verknüpfungen zu installierten Plugins hinzufügen. Suche und Remote-Desktop sind standardmäßig ausgeblendet. Unter Android und in neueren iOS-Betas kannst du die Werkzeugleiste und die Zusatztasten im Vollbild getrennt ausblenden. Standardmäßig verschwindet die Leiste und die Tasten bleiben sichtbar."
        ]
      },
      {
        title: "Sitzungen",
        items: [
          "Bis zu acht gleichzeitige SSH-Sitzungen",
          "Rasteranordnung für aktive Sitzungen",
          "Hintergrund- und Bildschirmsperre-Stabilität: Auf Android hält ein Vordergrunddienst Shells und Agenten am Laufen, auch nachdem du die App weggewischt hast; auf iOS hängt tmux-Auto-Attach deine Shell wieder an",
          "Keepalives und Reconnect-Versuche mit exponentiellem Backoff – bis zu zehn Versuche, wobei Fehlschläge gegenüber einem Netzwerk, das du längst verlassen hast, nicht auf das Limit angerechnet werden",
          "Ein Wechsel von WLAN, Mobilfunk oder VPN wählt sofort neu, statt die tote Route auslaufen zu lassen, und eine Sitzung, die bereits im Backoff steckt, versucht es erneut, sobald ein nutzbares Netzwerk erscheint",
          "Unbeantwortete Keepalive-Proben erkennen nicht mehr reagierende Server und lösen unter Android und iOS eine Neuverbindung aus",
          "Einstieg „Aktive Sitzungen“ vom Startbildschirm; dauerhafte Benachrichtigung listet Sitzungen auf – tippen zum Öffnen",
          "tmux-Befehlsverfolgung und Wiederanheften mit Auto, Nichts, tmux, herdr oder Zellij pro Server auf Android/iOS; die Sitzungsidentität bleibt beim tmux-Socketwechsel erhalten",
          "Agenten melden sich selbst über das Terminal, sodass die App den Agenten kennt, das Werkzeug, das er ausführt, und ob er auf dich wartet – das Panel färbt sich bernsteinfarben, seine Kopfzeile liest „claude · needs you“, und ein Zähler in der Symbolleiste zeigt, wie viele warten",
          "Beantworte die Frage eines Agenten mit einem Tippen aus der Agenten-Liste; die Antwort läuft über einen eigenen Kanal und tippt daher nie in das hinein, was gerade auf dem Bildschirm steht",
          "Die Agentenintegration läuft auf deinem Server. Android-Chat bietet die Installation von Lebenszyklus-Hooks für Claude Code oder Codex an; iOS bietet Agent-Hook installieren in den Einstellungen für Agentenmeldungen",
          "Eternal-Terminal-Transport (ET) für Sitzungen, die Netzwerkausfälle, Schlafmodus und IP-Wechsel überstehen, mit optionaler automatischer etserver-Einrichtung über SSH",
          "Tmux-Manager: Sitzungen, Fenster und Panels auflisten und wechseln – anhängen, umbenennen, erstellen, teilen, zoomen oder beenden, mit Sortierung nach Name/Datum und einem 🔔 für Agenten, die auf Eingabe warten",
          "Gib einer tmux-Sitzung ein Label, ohne sie umzubenennen. Am selben tmux-Socket lassen sich unter Android und iOS dieselben Labels suchen.",
          "Eine Multiplexer-Schaltfläche öffnet tmux-, herdr- und Zellij-Manager; Herdr bietet Pane-Vorschau, Fokus und Antworten, Zellij aktive und beendete Sitzungen",
          "Durchsuche geladene tmux-, herdr- und Zellij-Sitzungen, Sockets, Fenster/Tabs und Bereiche; Treffer bleiben in ihrer übergeordneten Struktur sichtbar. Noch nicht geöffnete Zweige auf dem Server werden nicht durchsucht",
          "Die tmux-Bereinigung unter Android entfernt übrig gebliebene Sockets gestoppter Server und vergisst gespeicherte Sockets, deren Dateien fehlen; Sockets eines lauschenden tmux-Servers bleiben erhalten",
          "Unter Android und in der privaten iOS-Beta übernimmt eine neue SSH-Shell keine wartenden Tastendrücke oder Einfügungen. Aktualisiere vor einem erneuten Wechsel die Sitzungsliste."
        ]
      },
      {
        title: "Dateien und Tunnel",
        items: [
          "SFTP-Browser mit zwei Panels für lokale und entfernte Dateien, mit einem Übertragungsprotokoll, das jede Übertragung zeigt und scrollt",
          "Tippe unter iOS zur Ordnerwahl auf Mein Telefon. Gib mit Gehe zum Ordner… im Menü der Gegenseite einen Pfad ein. Ziehe zum Aktualisieren den jeweiligen Bereich nach unten",
          "Stelle Uploads und Downloads in die Warteschlange und teile Dateien mit Mobile SSH. Android nutzt das offene Terminal und kann Uploads nach einer erneuten Verbindung fortsetzen; Uploads der iOS-Teilen-Erweiterung gehen an den zuletzt erfolgreich verbundenen Server",
          "Läuft unter Android die Frist zum Öffnen eines SFTP-Uploadkanals ab, versucht es die App vor dem Schreiben der Daten noch einmal",
          "Rekursiver Ordner-Upload und -Download zwischen Telefon und entferntem Host",
          "Entferntes Umbenennen, Löschen, Erstellen, Bearbeiten, Komprimieren zu .tar.gz, Berechtigungen (chmod/chown) und Details",
          "Eine heruntergeladene Datei auf beiden Plattformen in einer anderen App öffnen – auf iOS erscheinen Downloads zusätzlich in der Dateien-App unter „Auf meinem iPhone“",
          "Dateiübertragung merkt entfernte Ordner pro Host und tmux-Sitzung auf beiden Plattformen; iOS merkt zusätzlich einen externen lokalen Dateien-Ordner",
          "Sortieren nach Name oder Datum mit Persistenz pro Host und Rücksprung zu zuletzt verwendeten entfernten Pfaden",
          "Dateigrößen in Binäreinheiten – passend zu dem, was ls -h im Terminal einen Tab weiter anzeigt",
          "Lokale Portweiterleitung im Serverprofil gespeichert und beim Verbinden automatisch aufgebaut",
          "Folgt dem hellen oder dunklen Systemdesign in der gesamten App und im Dateibrowser – wähle System, Hell oder Dunkel auf Android und iOS",
          "Füge in laufenden Sitzungen unter Android und iOS lokale Portweiterleitungen hinzu, bearbeite oder entferne sie; Änderungen bleiben nach einer erneuten Verbindung erhalten, ohne das gespeicherte Serverprofil zu ändern",
          "Beim Hochladen von Anhängen prüft iOS Abschluss und Dateigröße, bevor der endgültige Dateiname bereitgestellt oder der Pfad eingefügt wird; vorhandene Dateien bleiben erhalten",
          "Für fehlgeschlagene Übertragungen bietet Android Fortsetzen, Erneut versuchen, Neu starten und Alle erneut versuchen an und prüft vor dem Fortsetzen die vorhandenen Teildaten. Ziehe eine Dateiliste zum Aktualisieren nach unten",
          "Android-Terminal-Uploads zeigen Fortschritt, Geschwindigkeit, Warte- oder Stillstandsstatus und Stopp in der Kopfzeile; beim Teilen einer Datei wird das offene Terminalfenster verwendet"
        ]
      },
      {
        title: "Lokalisierung",
        items: [
          "Zwanzig App-Sprachen auf beiden Plattformen: Arabisch, Ägyptisch-Arabisch, Bengalisch, vereinfachtes und traditionelles Chinesisch, Englisch, Französisch, Deutsch, Hindi, Indonesisch, Japanisch, Marathi, Nigerianisches Pidgin, Portugiesisch, Russisch, Spanisch, Tamil, Telugu, Türkisch und Urdu",
          "Folgt standardmäßig der Systemsprache, und in den Einstellungen gibt es eine Sprachauswahl, falls du die App in einer anderen Sprache als der des Telefons möchtest"
        ]
      },
      {
        title: "Schlüssel und Sicherung",
        items: [
          "Erzeuge neue Ed25519- oder ECDSA-Schlüssel auf dem Gerät (auf Android auch RSA), mit optionaler Passphrase",
          "Android und iOS akzeptieren private Schlüsseldateien bis 64 KiB. Unter iOS bleibt der vorhandene Schlüssel bei größeren Dateien erhalten",
          "Kopiere, teile oder speichere einen erzeugten öffentlichen Schlüssel für die authorized_keys des Servers",
          "Vollständige Backups enthalten auf beiden Plattformen Server, Zugangsdaten, App-Einstellungen, Sprache, Multiplexer-Sortierung und VPN-Profile; Android erhält verwaltete iOS-VPN-Profile beim erneuten Export eines Backups nicht",
          "Für kleineren Umfang ausgewählte Einträge oder nur Inventar exportieren; Vollbackup vorab prüfen und Zusammenführen oder Ersetzen wählen, optional mit Passphrase verschlüsselt",
          "Unverschlüsselte Backups enthalten Passwörter und private Schlüssel. SSH-Vertrauen, aktive Sitzungen, Systemrechte und Ordnerfreigaben sind nicht übertragbar; Sicherheitsschlüssel-Zugangsdaten benötigen weiterhin den physischen Schlüssel"
        ]
      },
      {
        title: "Sicherheit",
        items: [
          "Sicherer Bildschirm: Auf Android werden Screenshots und Bildschirmaufnahmen blockiert und die App aus der Vorschau der letzten Apps ausgeblendet; auf iOS wird die Vorschau im App-Umschalter geleert und Bildschirmaufnahme und -spiegelung blockiert (ein manueller Screenshot lässt sich auf iOS nicht blockieren) – eine Opt-in-Einstellung für Momente, in denen Passwörter, Schlüssel oder Tokens auf dem Bildschirm sind",
          "Gespeicherte Server, Zugangsdaten und Schlüssel liegen auf dem Gerät, ohne verpflichtendes Cloud-Konto oder Synchronisation; die Datenschutzseite erklärt den Speicherschutz und seine Grenzen",
          "Optionale Nutzungsanalysen erfordern unter Android und iOS eine ausdrückliche Zustimmung; alle Funktionen arbeiten auch ohne Analysen. Ereignisse enthalten keine Server, Zugangsdaten, Befehle oder Dateiinhalte",
          "SSH-Serveridentitäten werden vor der Anmeldung geprüft. Beide Plattformen vertrauen neuen Hostschlüsseln ohne Zertifikat standardmäßig automatisch, bieten eine Einstellung zur Bestätigung und lehnen geänderte Schlüssel ab",
          "Beide Plattformen importieren OpenSSH-Zertifizierungsstellen für Hostzertifikate und Hostschlüsselsperren mit begrenztem Geltungsbereich. iOS unterstützt Ed25519/ECDSA-Hostzertifikate und einen expliziten Zertifikats-Hostnamen für Verbindungen per IP. SSH-Vertrauensdaten bleiben auf dem jeweiligen Gerät und sind nicht in Backups enthalten"
        ]
      },
      {
        title: "Plugins",
        items: [
          "Durchsuche, suche, installiere und starte Katalog-Plugins. Android zeigt Aktualisieren auf an, wenn im ursprünglichen Katalog eine neuere kompatible Version verfügbar ist; Plugin-Einstellungen und Daten bleiben erhalten",
          "iOS prüft Plugins vor Installation oder Update auf Kompatibilität. VPN Setup kann unter iOS keine Cloud-Server anlegen",
          "Unter Android muss jeder Suchbegriff im Namen, in der Beschreibung, der Kategorie oder der Kurz-ID des Plugins vorkommen. Auch die exakte vollständige ID wird erkannt",
          "Plugins werden bei Bedarf aus einem öffentlichen Katalog geladen und per SHA-256 verifiziert im app-privaten Speicher abgelegt",
          "Ein Plugin erklärt, was es braucht – SSH-Befehle, einen Tunnel, Speicher –, und die App verweigert alles, was es nicht angefordert hat",
          "Prüfe und genehmige Änderungen am Server vor ihrer Ausführung. Geführte Android-Abläufe zeigen beschriftete Prüfbereiche und bieten Zugriff auf die Rohdetails; sie lassen sich pausieren und fortsetzen",
          "Konfiguriere eine eigene oder private Katalogquelle oder installiere aus einem Ordner auf deinem eigenen Server",
          "Android-Plugin-Updates installieren keine älteren Versionen und fragen vor zusätzlichen Zugriffsrechten nach; nicht abgeschlossene Abläufe behalten die Plugin-Version, mit der sie begonnen wurden",
          "VPN Setup kann auf kompatiblen Android-Builds eine Cloud-VM erstellen oder einen vorhandenen öffentlichen Ubuntu-Server verwenden, wg-easy installieren und Clients importieren. Cloud-Zugangsdaten werden in geschützten nativen Formularen eingegeben; Einrichtungsänderungen erfordern eine Genehmigung"
        ]
      },
      {
        title: "Entfernte Desktops",
        items: [
          "VNC-Desktops durch SSH-Tunnel auf Android/iOS, ohne einen VNC-Port ins öffentliche Internet zu stellen",
          "Touch-Zeigersteuerung, Hardware-/Bildschirmtastatur, Zwischenablageaustausch und Desktopglocke",
          "Wähle Bildschirmvorgaben oder eigene Maße bei unterstützter VNC-Größenanpassung; nicht unterstützte Anfragen werden gemeldet",
          "iOS unterstützt die Kontoanmeldung für die Mac-Bildschirmfreigabe mit von SSH getrennten Desktop-Zugangsdaten und verwendet deine gespeicherte Zusatztastenbelegung",
          "Unter Android hängen die verfügbaren VNC-Auflösungen vom Arbeitsspeicher ab. Ausgeblendete Desktops geben ihren Bildspeicher frei und bauen ihn bei der Rückkehr wieder auf"
        ]
      },
      {
        title: "VPN- und Proxy-Clients",
        items: [
          "Verwalte Profile für SSH VPN, SOCKS5-Proxys, WireGuard, Shadowsocks und OpenVPN auf Android und iOS vom Startbildschirm aus",
          "SSH VPN überträgt TCP und DNS über einen gespeicherten SSH-Server und unterstützt Routing nach Domain; sonstiger UDP-Verkehr, der SSH zugewiesen ist, wird blockiert. WireGuard und OpenVPN verwenden ihre eigene Routing-Konfiguration",
          "SOCKS5 bedient Apps, die für den lokalen Proxy eingerichtet sind. Unter Android kann es parallel zu einem anderen VPN laufen; unter iOS endet es, sobald Mobile SSH in den Hintergrund wechselt",
          "Import von WireGuard-.conf, unterstützten Shadowsocks-ss://-Links und eigenständigen OpenVPN-.ovpn-Profilen mit geprüften Serverzertifikaten",
          "Android unterstützt die Auswahl einzelner Apps; VPN pro App erfordert unter iOS eine Geräteverwaltung. Eine Android-App-Auswahl kann nicht direkt iOS-Apps auswählen",
          "Wechsle unter Android zwischen Profilen oder nutze die Mobile SSH VPN-Kachel in den Schnelleinstellungen, um das zuletzt verwendete VPN-Profil zu stoppen oder zu starten; SOCKS-Proxys sind von der Kachel ausgeschlossen",
          "Android erlaubt jeweils ein Geräte-VPN; iOS erlaubt jeweils ein VPN oder einen Proxy von Mobile SSH. Diese Clients bieten keine Garantie für Always-on- oder Lockdown-Schutz; Tailscale verwendet seine eigene App"
        ]
      },
      {
        title: "Git-Werkzeuge auf dem Server",
        items: [
          "Öffne lazygit unter Android und iOS in einem separaten SSH-Terminal für das aktuelle Repository; iOS akzeptiert auch einen ausdrücklich angegebenen Pfad. Git und lazygit müssen auf dem Server installiert sein",
          "Optionale delta-Diffs übernehmen bei unterstützten lazygit-Versionen die Terminal-Farbpalette; deine ursprüngliche Shell bleibt geöffnet",
          "Android kann außerdem das separat installierte Git-Plugin für Diffs, Verlauf, Staging ganzer Dateien, Commits, Fetch, Fast-forward-Pull und Push öffnen; die Repositorys bleiben auf dem Server"
        ]
      },
      {
        title: "Integrierter Browser",
        items: [
          "Öffne weitergeleitete HTTP- oder HTTPS-Dienste unter Android und iOS direkt in Mobile SSH; HTTPS benötigt weiterhin ein gültiges Zertifikat",
          "Der integrierte Android-Browser ist standardmäßig deaktiviert: Aktiviere ihn unter Einstellungen → Allgemein. Er ergänzt Aktionen für Terminal-Links, Seitensuche, Lesezeichen, Verlauf, Desktop-Modus und seitenspezifische Browser-Einstellungen"
        ]
      },
      {
        title: "Sprachassistent (experimentell, Android)",
        items: [
          "Standardmäßig aus; aktiviere ihn in den Einstellungen. Gemma 4 kann direkt auf dem Telefon laufen: Lade ein Modell einmal von Hugging Face herunter, und Sprache bleibt auf dem Gerät, ganz ohne Sprachserver",
          "Frage nach dem Server oder dem Bildschirm, öffne Server und Sitzungen, höre die Antwort eines Coding-Agenten oder diktiere ihm einen Prompt; Befehle außerhalb einer kurzen Liste rein lesender Prüfungen brauchen dein Ja",
          "Sprich auch ohne Terminal mit Gemma. Bei aktiver Verbindung kannst du tmux-Sitzungen oder Sockets über einen Teil des Namens suchen oder den Bildschirm vorlesen lassen, ohne dass Gemma etwas ins Terminal eingibt",
          "Bei vorgelesenen Antworten siehst du die Tasten zum Anhalten, Fortsetzen, Wiederholen und Überspringen nur, wenn die jeweilige Aktion verfügbar ist",
          "Oder betreibe die Sprachfunktion auf deinem eigenen Linux-SSH-Server, mit Nachrichten- oder Live-Gesprächen und dem Server-Assistenten, Codex oder Claude; Terminaleingaben und Multiplexer-Änderungen müssen separat erlaubt werden",
          "Gemma benötigt ein unterstütztes 64-Bit-Smartphone und einen separaten Modelldownload von etwa 2.6–3.7 GB. Downloads über getaktete Verbindungen erfordern eine Bestätigung; ein WLAN-Download pausiert beim Wechsel zu einer getakteten Verbindung",
          "Setze eine pausierte Unterhaltung über die Sprachseite, die Benachrichtigung oder die Wiedergabetaste am Headset fort. Eine Pause, die durch die Audioübernahme einer anderen App entsteht, endet, sobald deren Audio endet",
          "Lass dir von Gemma deinen Entwurf vorlesen, den aktuellen tmux-Socket nennen oder die Ausgabe einer anderen Sitzung vorlesen, ohne die Sitzung zu wechseln",
          "Falls der Sprachassistent die Eingabetaste zurückhält, wähle innerhalb einer Minute „Prüfen und senden“. Er prüft Agent, Terminal und Entwurf und sendet dann die Eingabetaste, ohne den Text erneut einzugeben",
          "Nach fünf Minuten Inaktivität entlädt die App Gemma, bei Speicherbedarf von Android bereits nach einer Minute. Die nächste Anfrage lädt das Modell automatisch neu"
        ]
      },
      {
        "title": "Chat mit Programmieragenten (Android)",
        "items": [
          "Öffne Chat für eine bereits auf deinem Server laufende Claude Code- oder Codex-Unterhaltung; folge dem aktuellen tmux-Bereich oder suche und wähle eine Unterhaltung anhand ihres Titels aus",
          "Formatierte Antworten enthalten kopierbaren Code, Tabellen, Aufgabenlisten und Links. Deine Prompts sind hervorgehoben und über Vorherige/Nächste erreichbar",
          "Ziehe die Bildlaufleiste oder tippe auf eine Markierung, um zu einem Prompt zurückzukehren. Text in Tabellen lässt sich auswählen und kopieren",
          "Chat und Terminaleingabe teilen einen Entwurf. Sende Prompts und hänge Dateien an, nachdem du die angebotenen Agent-Hooks installiert hast; eine Vertrauensfreigabe beim Anbieter oder ein Neuladen kann weiterhin nötig sein",
          "Chat installiert ein kleines Hilfsprogramm auf dem Server und benötigt Python 3.8 oder neuer. Es startet den Programmieragenten niemals neu oder erstmalig",
          "Merke bis zu 16 Anfragen pro Bereich vor, während der Agent arbeitet oder auf eine Freigabe wartet. Chat sendet sie der Reihe nach in der ursprünglichen Unterhaltung",
          "Ein Gesprächswechsel oder Verbindungsabbruch pausiert den Versand. Prüfe vor dem Fortsetzen die Unterhaltung und entferne Anfragen mit unklarem Versandstatus. Das Schließen des Bereichs oder Beenden der App leert die Warteschlange",
          "Beim Öffnen von Chat oder Sprachassistent gelangen verspätete Tastaturkorrekturen nicht mehr ins Terminal"
        ]
      },
      {
        "title": "Prompt-Vorlagen (experimentell, Android)",
        "items": [
          "Standardmäßig deaktiviert: Aktiviere Einstellungen → Allgemein → Prompt-Vorlagen und öffne dann Prompts auf der Startseite oder im Menü eines gespeicherten Servers",
          "Speichere einen Prompt, Server, Projektordner, Claude Code oder Codex und eine Zeitzone; plane täglich, an Werktagen, an ausgewählten Tagen oder alle 1–12 Stunden",
          "Ausführungen sind ausschließlich lesend und benötigen Python 3.8 oder neuer, cron und einen angemeldeten Agenten auf dem Server. Die App installiert ein Hilfsprogramm und einen crontab-Eintrag",
          "Synchronisiere Vorlagen und Ergebnisse über SSH, prüfe Ausgabe und Status oder wähle Jetzt ausführen, Pausieren und Vom Server entfernen. Ein heruntergeladenes Gemma-Modell kann einen Prompt entwerfen oder überarbeiten",
          "Vorlagen sind auf dem Smartphone verschlüsselt und von Sicherungen ausgeschlossen. Das Deaktivieren der Funktion stoppt keine Serverzeitpläne; entferne diese zuerst vom Server"
        ]
      },
      {
        title: "Sprachassistent (iOS)",
        items: [
          "SSH-Sprachdienst · Nutzt den Mobile SSH-Sprachdienst auf dem Server dieses Terminals. Wenn aktiviert, kann der Assistent das aktuelle Terminal lesen, in dieser Version jedoch keine Befehle eingeben oder den Server wechseln.",
          "Auf diesem Gerät · Ab iOS 26 kann Apple Intelligence nach dem Modell-Download in unterstützten Sprachen lokal antworten. Stoppe die Ausgabe jederzeit. Folgefragen können bis zu sechs abgeschlossene Frage-Antwort-Paare berücksichtigen.",
          "Offline-Assistenten fragen · Siri kann den Assistenten öffnen. Die separate Aktion für Offline-Fragen hat keinen Terminalzugriff. Siri kann Sprache online verarbeiten.",
          "Private TestFlight-Beta · Terminalausgabe anzeigen → Vorlesen. Lies oder markiere den zuletzt sichtbaren Text ohne Sprachmodell oder Sprachserver. Öffne den Assistenten nach dem Wiederverbinden erneut."
        ]
      }
    ],
    security:
      "Sicherheitshinweis: Die aktuelle App speichert Serverprofile und Anmeldedaten lokal auf dem Gerät (auf iOS liegen Geheimnisse im System-Keychain). Es gibt keine Cloud-Synchronisation. Schütze das Gerät mit einer starken Bildschirmsperre und speichere keine Anmeldedaten auf geteilten Geräten."
  },
  compare: {
    metaTitle: "Mobile SSH-Clients im Vergleich | Mobile SSH",
    metaDescription:
      "Vergleiche Mobile SSH mit Termius, ConnectBot, ServerBox, Blink Shell und Termux. Entdecke auch serielle Terminals und Programmieragenten für unterwegs.",
    eyebrow: "Mobile SSH-Optionen",
    h1: "Mobile SSH-Clients im Vergleich",
    intro:
      "ConnectBot für Android und Blink Shell für iOS unterstützen SSH und Mosh. Mit ServerBox überwachen Sie Server, mit Termius teilen Sie Hosts im Team und mit Termux nutzen Sie Linux-Tools unter Android. Vergleichen Sie die Apps mit Mobile SSH.",
    need: "Bedarf",
    compareWith: "Mobile SSH vergleichen mit",
    allApps: "Alle Apps",
    rows: [
      {
        need: "Hauptzweck",
        mobileSsh: "SSH, SFTP, VNC und tmux unter Android und iOS. Unter Android gibt es auch einen Chat mit Programmieragenten und serielle Konsolen.",
        termux: "Android-Terminalemulator und Linux-Umgebung mit APT-Paketen.",
        termius: "SSH, SFTP, Mosh und Telnet auf Mobilgeräten und Computern. Mosh benötigt einen kompatiblen Server.",
        connectbot: "Quelloffener SSH- und Mosh-Client für Android.",
        serverbox: "Serverüberwachung mit SSH- und Mosh-Terminals.",
        blink: "SSH, Mosh und lokale Unix-Werkzeuge auf iPhone und iPad."
      },
      {
        need: "Einrichtungsstil",
        mobileSsh: "Server und Zugangsdaten speichern, optional Sprungserver auswählen und mit Identitätsprüfung vor Anmeldung verbinden.",
        termux: "Pakete wie OpenSSH installieren, Shell-Werkzeuge konfigurieren und auf einer Linux-ähnlichen Kommandozeile arbeiten.",
        termius: "Starter speichert Verbindungen kostenlos in einem lokalen Tresor. Pro ergänzt die Synchronisierung zwischen Geräten und Team einen gemeinsamen Tresor.",
        connectbot: "Host speichern und Hostschlüssel prüfen.",
        serverbox: "Server per SSH hinzufügen oder ServerBox Monitor nutzen.",
        blink: "Host speichern oder ssh direkt ausführen."
      },
      {
        need: "Mobile Terminalsteuerung",
        mobileSsh: "Zoome mit zwei Fingern oder nutze eine externe Tastatur. Unter Android und in neueren iOS-Betas kannst du im Vollbild Symbolleiste und Zusatztasten getrennt ausblenden.",
        termux: "Mächtige Terminalumgebung; das Verhalten hängt von installierten Werkzeugen und Konfiguration ab.",
        termius: "Mobile-Tastaturzusatz, Gesten, Tabs, Autovervollständigung, Snippets und feinpolierte Terminal-UX.",
        connectbot: "Strg, Esc und Pfeiltasten eingeblendet lassen.",
        serverbox: "Tippe zweimal auf eine Modifikatortaste, um sie festzustellen. Die Länge des Scrollpuffers ist einstellbar.",
        blink: "Tasten neu belegen und Tastenkürzel anpassen."
      },
      {
        need: "Dateiübertragung",
        mobileSsh: "SFTP mit zwei Panes, tmux-Ordnerverlauf sowie eingehende und entfernte Dateifreigaben auf beiden Plattformen; iOS merkt externe Dateien-Ordner.",
        termux: "Kommandozeilenwerkzeuge wie scp, sftp, rsync oder installierte Dateitools verwenden.",
        termius: "Eingebautes SFTP sowie Host-/Schlüsselverwaltung.",
        connectbot: "Dateien mit ZMODEM über SSH senden und empfangen.",
        serverbox: "Füge ein Bild ein, um es hochzuladen und seinen Pfad einzusetzen, oder durchsuche Dateien per SFTP.",
        blink: "SFTP in der Dateien-App nutzen oder scp ausführen."
      },
      {
        need: "Multi-Session-Arbeit",
        mobileSsh: "Bis zu acht Bereiche. Unter Android kannst du Sitzungen im Querformat vergleichen. Beim SSH-Neuaufbau verwerfen Android und private iOS-Betas ausstehende Tasteneingaben.",
        termux: "Multiplexer wie tmux innerhalb von Termux oder in entfernten Shells verwenden.",
        termius: "Tabs und Split-View-artige Workflows, je nach Plattform und Tarif.",
        connectbot: "Zwischen offenen Terminals wechseln.",
        serverbox: "Ansicht teilen und Eingaben an mehrere Bereiche gleichzeitig senden.",
        blink: "Tabs und mehrere Fenster auf dem iPad nutzen."
      },
      {
        need: "Datenmodell",
        mobileSsh: "Profile und Zugangsdaten liegen auf dem Gerät. Beide Apps sichern auf Wunsch Einstellungen und VPN-Profile. Die Vertrauensliste für SSH-Hosts bleibt lokal.",
        termux: "Linux-ähnliches Dateisystem und Pakete innerhalb der Termux-App.",
        termius: "Verschlüsselte Tresore für Hosts, Schlüssel, Snippets, Forwarding-Regeln, Known Hosts und Team-Sharing.",
        connectbot: "Lokale Hosteinstellungen können ins Android-Backup einfließen.",
        serverbox: "Verschlüsselte Backups und Synchronisierung über WebDAV oder iCloud.",
        blink: "Gespeicherte Hosts optional über iCloud synchronisieren."
      },
      {
        need: "Bester Anwendungsfall",
        mobileSsh: "Du willst eine einfache App auf Android oder iOS, um dich mit Servern zu verbinden, Dateien zu übertragen und Sitzungen am Leben zu halten.",
        termux: "Du willst eine vollständige Kommandozeilen-Umgebung auf Android und bist sicher beim Installieren und Konfigurieren von Paketen.",
        termius: "Du willst geräteübergreifende Synchronisation, gepflegte Produktivitätsfunktionen, Tresore und Zusammenarbeit.",
        connectbot: "Unter Android Server prüfen und SSH-Tunnel öffnen.",
        serverbox: "Ressourcenverbrauch überwachen und Container verwalten.",
        blink: "Mit externer Tastatur auf dem iPad programmieren."
      }
    ],
    cards: [
      {
        title: "Wähle Mobile SSH, wenn",
        body: "Du direkten SSH-Zugriff von deinem Smartphone oder Tablet willst – Android oder iOS –, ohne eine vollständige Linux-Umgebung oder ein cloud-synchronisiertes Kontomodell aufzubauen. Besonders geeignet für gespeicherte Server, SFTP, tmux-Sitzungen und schnelle lokale Tunnel-Workflows."
      },
      {
        title: "Wähle Termux, wenn",
        body: "Du Paketverwaltung, Shells, Compiler, Skripte, rsync, curl, Git, Python, Node.js oder andere Linux-Werkzeuge direkt auf dem Android-Gerät brauchst."
      },
      {
        title: "Wähle Termius, wenn",
        body: "Du einen kommerziellen, plattformübergreifenden SSH-Arbeitsraum mit verschlüsselten Tresoren, Team-Sharing, Schlüsselbund-Verwaltung, Snippets und einer konsistenten App auf mehreren Geräten willst."
      }
    ],
    alternativesHeading: "Welches Terminal passt zu deiner Arbeitsweise?",
    hardwareHeading: "Serielle Terminals für Android",
    alternatives: {
      connectbot: "Bei Netzwechseln hält ConnectBot auf Android Sitzungen mit Mosh offen. Mobile SSH bietet dafür Eternal Terminal. Beide benötigen die passende Serversoftware.",
      serverbox: "ServerBox bietet Überwachung, Docker und Steuerelemente für tmux-Bereiche. In Mobile SSH teilen sich Android und neuere iOS-Betas die durchsuchbaren Sitzungslabels, wenn sie denselben tmux-Socket verwenden.",
      blink: "Blink Shell synchronisiert SFTP-Orte mit der Dateien-App auf iPhone und iPad. In neueren Betas von Mobile SSH kannst du einen der beiden SFTP-Bereiche zum Aktualisieren nach unten ziehen.",
      serialUsb: "Für einen per USB angeschlossenen Mikrocontroller bietet Serial USB Terminal eine zeilenorientierte Konsole. Mobile SSH unterstützt auf Android auch USB/UART mit einstellbarer Baudrate, Parität und Stoppbits.",
      serialBluetooth: "Mobile SSH unterstützt unter Android gekoppelte Bluetooth-Classic-Geräte mit SPP. Prüfe bei BLE UART, ob Serial Bluetooth Terminal deinen Adapter unterstützt."
    },
    sources: "Quellen",
    yes: "Ja",
    no: "Nein",
    featureHeading: "Funktion für Funktion",
    featureRows: [
      { category: "Verbindung",        feature: "Läuft auf Android und iOS",                     mobile: "yes",      termux: "nur Android",    termius: "yes", connectbot: "nur Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Verbindung",        feature: "Gespeicherte Serverprofile",                        mobile: "yes",      termux: "über ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Verbindung",        feature: "Gespeicherte Server durchsuchen",                   mobile: "yes",      termux: "no",             termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Serverordner / Gruppen",                            mobile: "yes",      termux: "no",             termius: "yes", connectbot: "Nicht dokumentiert", serverbox: "Tags", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Suche-zuerst-Sitzung-hinzufügen-Auswahl",           mobile: "Android",  termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Mehrere Adressen pro Server (LAN/VPN-Roaming)", mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Wiederverwendbare Anmeldedaten",                    mobile: "yes",      termux: "no",             termius: "yes", connectbot: "SSH-Schlüssel", serverbox: "yes", blink: "SSH-Schlüssel" },
      { category: "Verbindung",        feature: "Startbildschirm listet auf, wo du weitermachen kannst", mobile: "yes",   termux: "no",             termius: "teilweise", connectbot: "teilweise", serverbox: "Arbeitsbereiche", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Offline-Liste der tmux-Sitzungen (ohne Verbindung)", mobile: "yes",     termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Benannte Server statt der Adresse angezeigt",       mobile: "yes",      termux: "über ssh config",             termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Verbindung",        feature: "Login-Log",                                         mobile: "yes",      termux: "no",             termius: "Pro", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "Teleport-Proxy-Transport (experimentell)",          mobile: "Android",  termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung",        feature: "IPv6-Hosts und Weiterleitungsziele",                mobile: "yes",      termux: "yes",            termius: "teilweise", connectbot: "teilweise", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung", feature: "Serielles Terminal", mobile: "Android · USB/UART", termux: "termux-usb + Zusatzwerkzeuge", termius: "Android", connectbot: "Nicht dokumentiert", serverbox: "Proxmox VE / libvirt", blink: "Nicht dokumentiert" },
      { category: "Verbindung", feature: "Serielle Verbindung über Bluetooth Classic (gekoppelte Geräte, SPP)", mobile: "Android", termux: "Nicht dokumentiert", termius: "Nicht dokumentiert", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung", feature: "Telnet (unverschlüsselt)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung", feature: "USB-HID-Berichte im Hexadezimalformat", mobile: "Android", termux: "termux-usb + Zusatzwerkzeuge", termius: "Nicht dokumentiert", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Verbindung", feature: "Optionen für langsame Verbindungen", mobile: "Modus für langsame Verbindungen (unter Android standardmäßig aktiv)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",          feature: "SSH-Terminal",                                      mobile: "yes",      termux: "über OpenSSH",    termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "xterm-256color-Emulation",                          mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",          feature: "Konfigurierbarer Scrollback (1k–50k Zeilen)",       mobile: "konfigurierbar · Gemeinsames Speicherlimit unter Android",      termux: "konfigurierbar", termius: "teilweise", connectbot: "konfigurierbar", serverbox: "konfigurierbar", blink: "Nicht dokumentiert" },
      { category: "Terminal", feature: "Terminalausgabe vorlesen", mobile: "Gemma (Android) · private iOS-Beta", termux: "termux-tts-speak", termius: "Nicht dokumentiert", connectbot: "Nicht dokumentiert", serverbox: "Screenreader", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Suche im Terminal (Scrollback)",                mobile: "yes",      termux: "no",             termius: "no", connectbot: "teilweise", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Zusatztastenreihe (ESC/TAB/CTRL/…)",                mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "Pinch-to-Zoom-Textgröße",                           mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "yes" },
      { category: "Terminal",          feature: "Doppeltipp auf Panel für Vollbild",                 mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "teilweise", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Antippbare URLs in der Terminalausgabe",            mobile: "yes",      termux: "teilweise",      termius: "yes", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "teilweise" },
      { category: "Terminal",          feature: "Textauswahl: Kopieren / Teilen / Alles auswählen",  mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "teilweise", serverbox: "teilweise", blink: "teilweise" },
      { category: "Terminal",          feature: "Hardware- / Bluetooth-Tastaturunterstützung",       mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",          feature: "Shell-Integration (OSC 133)",                       mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Inline-Bilder (Kitty-Grafik)",                      mobile: "yes",      termux: "no",             termius: "no", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Von der App gezeichnete Mosaikglyphen (chafa, ANSI-Art)", mobile: "yes", termux: "schriftabhängig", termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Terminal",          feature: "Tippen wirkt als Klick in TUIs mit Maus-Modus",     mobile: "yes",  termux: "yes",            termius: "no", connectbot: "teilweise", serverbox: "Nicht dokumentiert", blink: "teilweise" },
      { category: "Terminal",          feature: "Nerd-Font-/Powerline-Glyphen-Darstellung",          mobile: "yes",      termux: "konfigurierbar", termius: "teilweise", connectbot: "konfigurierbar", serverbox: "konfigurierbar", blink: "konfigurierbar" },
      { category: "Sitzungen",         feature: "Mehrere gleichzeitige SSH-Sitzungen",               mobile: "bis zu 8",  termux: "yes",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sitzungen",         feature: "Raster-Panel-Anordnung",                            mobile: "yes",      termux: "über tmux",      termius: "Tabs und geteilte Ansicht", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sitzungen",         feature: "tmux-taugliches Scrollen",                          mobile: "yes",      termux: "yes",            termius: "no", connectbot: "Nicht dokumentiert", serverbox: "teilweise", blink: "tmux (mouse on)" },
      { category: "Sitzungen",         feature: "tmux-Reattach-Hinweise beim Reconnect",             mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Automatisch anhängen", blink: "tmux attach" },
      { category: "Sitzungen",         feature: "Agenten-Benachrichtigungen (Claude Code / Codex)",  mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "OSC 7501", blink: "Nicht dokumentiert" },
      { category: "Sitzungen", feature: "Folgeprompts im Chat für Claude Code oder Codex einreihen", mobile: "Android · 16 je Bereich", termux: "Nicht dokumentiert", termius: "Nicht dokumentiert", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "Dauerhafte Benachrichtigung mit Sitzungsliste",     mobile: "Android",  termux: "teilweise",      termius: "no", connectbot: "Android", serverbox: "Android", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "Vordergrunddienst & Wake Lock",                     mobile: "Android",  termux: "yes",            termius: "teilweise", connectbot: "Android", serverbox: "Android", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "Auto-Reconnect mit Backoff",                        mobile: "yes",      termux: "über autossh",   termius: "yes", connectbot: "Automatisch neu verbinden", serverbox: "Automatisch neu verbinden", blink: "Nicht dokumentiert" },
      { category: "Dateien",           feature: "Eingebaute SFTP-Dateiübertragungs-UI",              mobile: "yes",      termux: "no",             termius: "yes", connectbot: "Z-Modem (kein SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Dateien",           feature: "Dual-Panel lokaler + entfernter Browser",           mobile: "yes",      termux: "no",             termius: "yes", connectbot: "Nicht dokumentiert", serverbox: "teilweise", blink: "Nicht dokumentiert" },
      { category: "Dateien",           feature: "Upload-/Download-Warteschlange",                    mobile: "yes",      termux: "no",             termius: "yes", connectbot: "Nicht dokumentiert", serverbox: "teilweise", blink: "Files.app" },
      { category: "Dateien",           feature: "Entferntes Umbenennen / Löschen / Erstellen",       mobile: "yes",      termux: "sftp",             termius: "yes", connectbot: "über CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Dateien",           feature: "Entfernte Dateirechte anzeigen",                    mobile: "yes",      termux: "sftp (ls -l)",             termius: "Nicht dokumentiert", connectbot: "über CLI", serverbox: "yes", blink: "über CLI" },
      { category: "Dateien",           feature: "Sortieren nach Name oder Datum pro Host",           mobile: "yes",      termux: "no",             termius: "teilweise", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Tunnel",            feature: "Lokale Portweiterleitung",                          mobile: "yes",      termux: "über CLI",        termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tunnel",            feature: "Gespeicherte Tunnel mit Serverprofil",              mobile: "yes",      termux: "über ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tunnel",            feature: "Tunnel im Betrieb hinzufügen / entfernen",          mobile: "yes",       termux: "OpenSSH (ssh -O)",             termius: "yes", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "ControlMaster" },
      { category: "Schlüssel",         feature: "Passwort-Authentifizierung",                        mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Schlüssel",         feature: "Private-Key-Authentifizierung",                     mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Schlüssel",         feature: "Schlüsselerzeugung auf dem Gerät",                  mobile: "yes",      termux: "über ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Schlüssel",         feature: "Erzeugten öffentlichen Schlüssel teilen / speichern", mobile: "yes",   termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "Nicht dokumentiert", blink: "ssh-copy-id" },
      { category: "Sicherung",         feature: "Server-Sicherung exportieren / importieren",        mobile: "yes",      termux: "über termux-backup", termius: "Pro-Cloud-Tresor", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Optionaler Abgleich)" },
      { category: "Sicherung",         feature: "Verschlüsselte lokale Sicherungsdatei",             mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Sicherung",         feature: "Kein Konto erforderlich",                           mobile: "yes",      termux: "yes",            termius: "teilweise", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Datenschutz & Kosten", feature: "SSH, SFTP und lokale Portweiterleitung kostenlos",                              mobile: "yes",      termux: "OpenSSH",            termius: "Starter", connectbot: "SSH + Tunnel", serverbox: "yes", blink: "Gratis testen" },
      { category: "Datenschutz & Kosten", feature: "Keine Werbung",                                  mobile: "yes",      termux: "yes",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Datenschutz & Kosten", feature: "Analyse-Opt-out",                                mobile: "yes",  termux: "keine Analyse",  termius: "teilweise", connectbot: "GitHub · keine Analyse", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Datenschutz & Kosten", feature: "Nur lokale Daten (keine Cloud-Synchronisation)", mobile: "yes",      termux: "yes",            termius: "Starter", connectbot: "Sicherung (Android)", serverbox: "Optionaler Abgleich", blink: "Optionaler Abgleich" },
      { category: "Datenschutz & Kosten", feature: "Sicherer Bildschirm (Bildschirmerfassung blockieren)",   mobile: "Android · iOS (Aufnahme und Spiegelung)",  termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "Eternal Terminal (ausfallsichere Sitzungen)",       mobile: "yes",      termux: "über CLI",        termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "Automatische etserver-Installation über SSH",       mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "tmux-Sitzungsmanager",                              mobile: "yes",      termux: "über CLI",        termius: "no", connectbot: "über CLI", serverbox: "yes", blink: "über CLI" },
      { category: "Sitzungen", feature: "Durchsuchbare Labels für tmux-Sitzungen", mobile: "Android · iOS (TestFlight)", termux: "Nicht dokumentiert", termius: "Nicht dokumentiert", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Sitzungen",         feature: "herdr- und Zellij-Sitzungsmanager",                 mobile: "yes"    ,  termux: "über CLI",        termius: "no", connectbot: "über CLI", serverbox: "über CLI", blink: "über CLI" },
      { category: "Sitzungen",         feature: "Ein-Tipp-Antworten an einen blockierten Agenten",   mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "Nicht dokumentiert", blink: "Nicht dokumentiert" },
      { category: "Plugins",           feature: "Plugin-Unterstützung",                              mobile: "yes",      termux: "über Pakete",     termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" },
      { category: "Plugins",           feature: "Plugin-Katalog mit Installation bei Bedarf",        mobile: "yes",      termux: "no",             termius: "no", connectbot: "Nicht dokumentiert", serverbox: "yes", blink: "Nicht dokumentiert" }
    ],
    agentAppsHeading: "Mobile SSH vs. KI-Coding-Agenten-Apps",
    agentAppsIntro:
      "Mobile SSH verbindet sich direkt über SSH. Android und iOS nutzen dieselben tmux-Sitzungslabels, wenn Server und Socket übereinstimmen. Im Android-Chat kannst du weitere Anfragen vormerken, während Claude Code oder Codex arbeitet oder auf eine Freigabe wartet. Chat sendet sie der Reihe nach an die ursprüngliche Unterhaltung. Bei einem Wechsel der Unterhaltung oder einem Verbindungsabbruch pausiert die Warteschlange.",
    agentAppsRows: [
      { feature: "Agentenchat oder Live-Protokoll", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Folgeanfragen vormerken, während der Agent arbeitet", mobile: "Android · 16 pro Bereich", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Nicht dokumentiert", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Unterstützt mehrere Programmieragenten", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "nur Codex", claude: "nur Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Unterstützte Anbieter", paseo: "Unterstützte Anbieter + ACP" },
      { feature: "Läuft auf deinem eigenen Rechner (nicht in einer Anbieter-Cloud)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Direktes SSH – kein Cloud-Relay", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Nur auf dem Computer", paseo: "Nur auf dem Computer/per CLI" },
      { feature: "Allgemeines SSH-Terminal (beliebige Befehle ausführen)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal des gekoppelten Computers", t3code: "Terminal des gekoppelten Hosts", paseo: "Terminal über Daemon" },
      { feature: "SFTP-Dateiübertragung", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Nicht dokumentiert", happy: "no", moshi: "Widersprüchliche Dokumentation", orca: "Nur auf dem Computer", t3code: "Nicht dokumentiert", paseo: "Nicht dokumentiert" },
      { feature: "Lokale Portweiterleitung", mobile: "yes", cursor: "Nicht dokumentiert", copilot: "Nicht dokumentiert", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Entwicklungsvorschauen (Pro)", orca: "Nur auf dem Computer", t3code: "Nur auf dem Computer", paseo: "Vorschauen von HTTP-Diensten" },
      { feature: "tmux-Sitzungsmanager", mobile: "yes", cursor: "Nicht dokumentiert", copilot: "Nicht dokumentiert", chatgpt: "no", claude: "no", onepilot: "Nicht dokumentiert", happy: "no", moshi: "Pro", orca: "Nicht dokumentiert", t3code: "Nicht dokumentiert", paseo: "Nicht dokumentiert" },
      { feature: "Funktioniert mit einem selbst installierten Agenten", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Agentenmeldungen (wenn ein verbundener Agent eine Eingabe benötigt)", mobile: "yes", cursor: "yes", copilot: "Nicht dokumentiert", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect-Konto", paseo: "yes" },
      { feature: "Ein-Tipp-Freigabe/-Ablehnung von Agenten-Anfragen", mobile: "yes", cursor: "Einmal erlauben (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro nach der Testphase", orca: "Unterstützte Agenten", t3code: "yes", paseo: "Unterstützte Agenten" },
      { feature: "Keine Server- oder SSH-Einrichtung", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Kopplung mit einem Computer", moshi: "no", orca: "Kopplung mit einem Computer", t3code: "Server + Kopplung", paseo: "Daemon + Kopplung" },
      { feature: "Android und iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "nur iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Kein Konto erforderlich", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay benötigt ein Konto", t3code: "LAN/Tailscale; T3 Connect benötigt ein Konto", paseo: "yes" },
      { feature: "Keine Pro-Paywall (alle Funktionen kostenlos)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "kostenlose Stufe", claude: "no", onepilot: "no", happy: "kostenlose Stufe", moshi: "no", orca: "yes", t3code: "kostenlose Stufe", paseo: "yes" },
      { feature: "Open Source", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat erfordert Python ab Version 3.8 auf dem Server. Zum Senden von Nachrichten oder Dateien brauchst du zusätzlich Agenten-Hooks. Happy, Orca, T3 Code und Paseo verbinden sich mit einer Begleitsoftware. Mit ChatGPT (Codex Remote) und Claude (Remote Control) kannst du den jeweiligen Agenten auf deinem Rechner steuern.",
    agentAppsSourcesNote: "Grok Build (Cursor) erfordert einen Tarif mit Cloud Agents. Mit Remote Control können Werkzeuge auf deinem Rechner laufen. In GitHub Mobile kannst du Anfragen aus einer lokalen Copilot CLI-Sitzung genehmigen. Je nach Organisationsrichtlinien unterstützen kostenpflichtige Copilot-Tarife Aufgaben in der Cloud, selbst gehostete GitHub Actions-Runner und Vorabversionen von Claude und Codex. Moshi nennt auf Google Play SFTP und beschreibt in der Dokumentation Uploads per SCP. Die Agentenanbieter können zusätzliche Gebühren erheben. Geprüft am 31.12.2026.",
  },
  privacy: {
    metaTitle: "Datenschutzerklärung | Mobile SSH",
    metaDescription:
      "Wie Mobile SSH gespeicherte Daten, Identitäten, Backups, SSH-/VPN-Verkehr, Dateien, Sprache, Prompt-Vorlagen, Analyse und Berechtigungen unter Android und iOS behandelt.",
    eyebrow: "Datenschutz",
    h1: "Datenschutzerklärung",
    intro:
      "Mobile SSH speichert seine Konfiguration auf deinem Gerät und verbindet mit gewählten Servern und Diensten. Kein Mobile-SSH-Konto und keine Cloud-Synchronisierung nötig. Optionale VPN-Clients unter Android und iOS leiten ausgewählten Geräteverkehr durch deine Server. Unter Android kann der experimentelle Sprachassistent ein Sprachmodell auf deinem Telefon ausführen, und experimentelle Prompt-Vorlagen können zeitgesteuert auf deinen eigenen Servern laufen; beides bleibt aus, bis du es einschaltest.",
    sections: [
      {
        heading: "Auf deinem Gerät gespeicherte Informationen",
        body: "Gespeicherte Daten umfassen Serverprofile, Zugangsdaten, private Schlüssel, Host-Identitäten, Sprungserver, Tunnelregeln, Sitzungsstände, Anmeldeverlauf, Dateipfade, Ordnerberechtigungen und App-Einstellungen. Android und iOS speichern auch VPN-/Proxykonfigurationen samt Geheimnissen. iOS nutzt für Geheimnisse die Keychain. Android verschlüsselt das Inventar mit einem Keystore-geschützten Schlüssel, kann es bei nicht verfügbarer Verschlüsselung aber im Klartext speichern; die Speicherung von WireGuard-, Shadowsocks- und OpenVPN-Profilen erfordert Verschlüsselung. Android-Cloudbackup ist deaktiviert. Optionale Debugprotokolle bleiben lokal. Android speichert außerdem Prompt-Vorlagen und Entwürfe (verschlüsselt), zuletzt geladene Chat-Seiten von Coding-Agenten und Ergebnisse von Prompt-Läufen (bis zu 30 Tage, nicht in Backups), Lesezeichen und Verlauf des In-App-Browsers, Cloud-Zugangsdaten, die sich die VPN-Einrichtung merken soll (Keystore-verschlüsselt, nie an Plugins weitergegeben), sowie heruntergeladene Sprachmodelle."
      },
      {
        heading: "Über das Netzwerk gesendete Informationen",
        body: "SSH-Anmeldung geht nach Identitätsprüfung an konfigurierte Server und Sprungserver. Terminal-, SFTP-, VNC- und Weiterleitungsverkehr geht an gewählte Ziele. Pluginkataloge und Downloads kontaktieren konfigurierte Quellen. VPN- und Proxyprofile auf Android und iOS leiten Verkehr anderer Apps und DNS gemäß gewählten Routen über SSH-, WireGuard-, Shadowsocks- oder OpenVPN-Server. Dieser Verkehr geht nicht an Mobile-SSH-Analyse oder Cloudspeicher. Wenn du für ein Sprachmodell auf dem Gerät auf Herunterladen tippst, lädt die App die Datei von Hugging Face; Hugging Face erhält eine gewöhnliche Download-Anfrage, nicht deine Stimme, Server oder Zugangsdaten. Mit dem optionalen Plugin VPN-Einrichtung verwendet die App deine eingegebenen Cloud-Zugangsdaten, um Anfragen zum Erstellen, Prüfen oder Löschen von Servern direkt vom Telefon an den gewählten Cloud-Anbieter zu senden."
      },
      { heading: "Direktverbindungen (Android)", body: "Telnet überträgt Passwörter und Daten unverschlüsselt. Verwende es nur in einem vertrauenswürdigen Netzwerk. Gespeicherte SSH-Zugangsdaten bleiben getrennt." },
      { heading: "Sprachassistent unter Android (experimentell)", body: "Der Sprachassistent ist experimentell und standardmäßig aus; er tut nichts, bis du ihn in den Einstellungen aktivierst. Das Mikrofon nimmt nur auf, während ein von dir gestartetes Gespräch läuft, während du eine Mikrofontaste gedrückt hältst oder während du ein Stimmprofil aufnimmst; Android zeigt eine Benachrichtigung, solange ein Gespräch zuhören kann. Mit Gemma auf diesem Telefon wird Sprache auf dem Gerät erkannt und beantwortet: Audio und Transkripte gehen weder an Mobile SSH noch an einen Sprachserver oder an Google. Befehle, die Gemma vorschlägt, laufen nur auf dem Server, den das Gespräch steuert, und erst nach deiner Bestätigung, außer einer kurzen Liste rein lesender Prüfungen. Einen Prompt, den du für Claude Code oder Codex diktierst, tippt die App erst in diesen Agenten auf deinem Server, nachdem du ihn bestätigt oder auf Senden getippt hast; der Agent behandelt ihn dann wie einen in seinem Terminal getippten Prompt und sendet ihn unter deinem Konto an seinen Anbieter. Antworten werden mit auf deinem Telefon installierten Text-to-Speech-Stimmen gesprochen; fehlt eine, kann die App die Sprachausgabe deines Telefons bitten, sie herunterzuladen. Mit einem eigenen Sprachserver gehen Audio, Transkripte und Antworten an diesen Server: über deine SSH-Verbindung, wenn die App ihn auf einem deiner gespeicherten Server eingerichtet hat, oder über eine verschlüsselte Verbindung (wss), wenn du die Adresse eines eigenen Sprachservers eingibst. Dieser Server kann sie an dort konfigurierte Sprach- oder KI-Anbieter zu deren Bedingungen senden. Wenn du ElevenLabs-Sprache nutzt, holt das Telefon mit dem im ElevenLabs-Plugin gespeicherten API-Schlüssel ein Einmal-Token von ElevenLabs und gibt nur dieses Token an deinen Sprachserver weiter, der den Antworttext zum Sprechen an ElevenLabs sendet. Androids Spracherkennung und die Spracheingabe der Tastatur übernimmt der Sprachdienst deines Telefons, der Onlinedienste nutzen kann. Ein Stimmprofil für den Stimmabgleich geht nur an deinen Sprachserver und wird dort gespeichert. Sprachaudio geht nie an die Analyse; Debugaufnahmen enthalten es nur, wenn du das separat einschaltest." },
      { heading: "Prompt-Vorlagen unter Android (experimentell)", body: "Prompt-Vorlagen sind eine experimentelle Funktion, die aus bleibt, bis du sie in den Einstellungen einschaltest. Vorlagen werden verschlüsselt auf dem Telefon gespeichert und sind nicht in Backups enthalten. Hat ein gespeicherter Server Vorlagen, installiert die App ein kleines Hilfsprogramm in deinem Home-Ordner auf diesem Server und fügt deiner Benutzer-Crontab eine markierte Zeile hinzu, die es jede Minute startet. Das Hilfsprogramm bewahrt Kopien der Vorlagen und ihrer Ergebnisse auf dem Server auf und führt sie mit dem dort bereits installierten und angemeldeten Kommandozeilenwerkzeug Claude Code oder Codex aus; dieses Werkzeug sendet den Prompt und die gelesenen Dateien unter deinem Konto und zu den Bedingungen seines Anbieters an diesen Anbieter. Läufe sind rein lesend. Das Telefon gleicht Vorlagen beim Verbinden über SSH ab, liest Ergebnisse und speichert sie bis zu 30 Tage verschlüsselt. Vorlagen mit Gemma zu schreiben oder zu überarbeiten geschieht auf dem Telefon. „Vom Server entfernen“ löscht das Hilfsprogramm und seine Crontab-Zeile und kann auch die auf dem Server gespeicherten Vorlagen und den Laufverlauf löschen. Mobile SSH erhält weder deine Vorlagen noch Prompts oder Ergebnisse." },
      { heading: "Chat mit Coding-Agenten unter Android", body: "Um Unterhaltungen von Claude Code oder Codex anzuzeigen, lädt die App ein kleines Hilfsprogramm auf deinen Server und liest dort über SSH die Sitzungsdateien der Agenten. Das Hilfsprogramm kann Unterhaltungsseiten in deinem Home-Ordner zwischenspeichern, und das Telefon behält zuletzt geladene Seiten bis zu 30 Tage im privaten App-Speicher, ohne Backup. Wenn du Agent-Hooks installierst, fügt das Hilfsprogramm Mobile-SSH-Einträge zu den Hook-Einstellungen der Agenten auf diesem Server hinzu. Text, den du aus dem Chat sendest, geht an diesen Agenten auf deinem Server, der ihn wie einen im Terminal getippten Prompt behandelt. Nachrichten warten im Arbeitsspeicher des Bereichs, bis sie gesendet oder entfernt werden. Beim Schließen des Bereichs wird die Warteschlange geleert." },
      { heading: "Cloud-VPN-Einrichtung unter Android", body: "Das optionale Plugin VPN-Einrichtung erstellt einen WireGuard-Server in einem Cloud-Konto, das dir gehört. Deine eingegebenen Zugangsdaten nutzt die App selbst, um ausschließlich Anfragen an diesen Anbieter zu signieren; Plugins erhalten sie nicht. Wenn du sie speichern lässt, liegen sie mit Android-Keystore-Verschlüsselung auf diesem Gerät. Server, Konfiguration und alle Kosten gehören zu deinem Cloud-Konto, bis du sie löschst. Eine exportierte Client-Konfiguration oder ein QR-Code enthält einen privaten Schlüssel." },
      {
        heading: "Dateiübertragung und Speicherzugriff",
        body: "Dateitransfer nutzt gewählte Dateien und Ordner ohne umfassendes Speicherrecht. Android behält die erteilte Ordnerfreigabe. iOS nutzt den App-Ordner oder merkt einen Dateien-Ordner und importiert Dokumente, Fotos und geteilte Dateien über Systemschnittstellen. Ein Dateianbieter kann seine eigene Cloud nutzen. Öffnen oder Teilen sendet die Datei an deine gewählte App oder dein Ziel."
      },
      {
        heading: "Logs und Fehlerbehebung",
        body: "Anmeldeversuche werden beim Verbinden lokal erfasst. Debugaufnahme ist optional: Android warnt, dass Terminaldiagnosen jede getippte Taste einschließlich Passwörtern enthalten, und exportiert ein Archiv. iOS-Logs enthalten Verbindungsadressen, Fehler, Wiederverbindungen, Netzwerkwechsel und tmux-Diagnosen. Prüfe Logs vor dem Teilen; sie können Serverdetails und unter Android eingegebene Geheimnisse offenlegen."
      },
      { heading: "Nutzungsanalyse", body: "Android und iOS benötigen auf jedem Gerät deine ausdrückliche Zustimmung. Backups übertragen sie nicht. Wenn die Analyse aktiviert ist, sendet Mobile SSH unter Android Funktionsinteraktionen (einschließlich VPN-/Proxy-Nutzung und Terminal-Multiplexer-Typ), Verbindungsdiagnosen, App-/Betriebssystemversionen, Gerätemodell, Sprache und eine temporäre Sitzungs-ID über HTTPS an Aptabase, um die App zu verbessern. iOS sendet ähnliche Geräte- und Sitzungsdaten für App-Starts, Verbindungen, Schlüsselerstellung, Multiplexerwechsel und Remotedesktops. VPN-Aktivitäten sind ausgeschlossen. Aptabase verarbeitet die IP-Adresse und den User-Agent der Anfrage, um Land/Region und eine tägliche pseudonyme Kennung abzuleiten; die ursprüngliche IP-Adresse und der User-Agent werden nicht mit den Analysedaten gespeichert. Ereignisse enthalten keinen Browserverkehr, keine DNS-Anfragen, Serveradressen, Benutzernamen, Zugangsdaten, Befehle, Dateiinhalte, Sprachaufnahmen, Transkripte, Prompts oder Vorlagen. Alle Funktionen sind ohne Analyse nutzbar. Die Deaktivierung in den Einstellungen stoppt die Erfassung, löscht ausstehende Ereignisse und versucht, laufende Anfragen abzubrechen. Bereits bei Aptabase eingegangene Daten bleiben erhalten. Siehe [Aptabases Vereinbarung zur Datenverarbeitung](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Exportierte Backups",
        "body": "Vollständige Backups enthalten auf Android und iOS Inventar, Einstellungen, VPN- und Proxyprofile samt Zugangsdaten. Eine Passphrase verschlüsselt alles; ohne stehen Passwörter und private Schlüssel im Klartext. Du wählst Speicher- oder Teilziel. SSH-Vertrauen, aktive Sitzungen und Systemordnerfreigaben fehlen. Die Importvorschau zeigt anzuwendende Bereiche und Sicherheitseinstellungen. Prompt-Vorlagen, heruntergeladene Sprachmodelle, Sprachhost-Einstellungen, Zugangsdaten der VPN-Einrichtung sowie zwischengespeicherte Chats oder Laufverläufe sind nicht enthalten. Android-Backups enthalten weder die Einstellung für langsame Verbindungen noch die für USB HID. Beide bleiben auf dem ursprünglichen Gerät."
      },
      {
        "heading": "VPN-Routing unter Android",
        "body": "Geräte-VPN benötigt Androids Zustimmung und läuft bis zum Stoppen oder Systemende. Ein Geräte-VPN gleichzeitig; lokaler SOCKS-Proxy kann ein anderes VPN begleiten. SSH trägt TCP/DNS, anderes SSH zugewiesenes UDP wird blockiert. Stoppen, Wechseln oder App-Ende beendet den bisherigen Schutz; keine Always-on-/Lockdown-Garantie."
      },
      { heading: "Sprachassistent (iOS)", body: "Im lokalen Modus bleiben Diktat und Antworten auf dem Gerät. Im Servermodus gehen Nachrichten per SSH an deinen Sprachdienst. Die Freigabe sichtbarer Terminalausgaben ist standardmäßig aktiv. Schalte sie bei vertraulichen Inhalten aus. Siri kann den Assistenten öffnen. Die separate Aktion für Offline-Fragen hat keinen Terminalzugriff. Siri kann Sprache online verarbeiten." }
    ],
    permissionsHeading: "Berechtigungen",
    permissions: [
      { label: "Internet", body: "für SSH-, Datei-, Desktop-, VPN- und Pluginverbindungen sowie aktivierte Analyse verwendet." },
      { label: "Wake Lock und Wi-Fi Lock", body: "halten auf Android aktive SSH-Sitzungen am Leben, während das Gerät schläft." },
      { label: "Vordergrunddienst und Benachrichtigungen", body: "ermöglichen auf Android die Verwaltung aktiver Verbindungen im Hintergrund; auf iOS werden Benachrichtigungen für Agenten-Benachrichtigungen genutzt." },
      { label: "Dateizugriff", body: "über Systemauswahl für Ordner, Dokumente und Fotos erteilt; iOS kann einen externen Dateien-Ordner merken. Keine Plattform fordert pauschales Speicherrecht." },
      {
        "label": "VPN-Zustimmung (Android / iOS)",
        "body": "erforderlich, bevor integrierte VPN-Clients Geräteverkehr leiten. Reiner SOCKS-Proxy belegt keinen Geräte-VPN-Platz. iOS fragt gesondert, ob es die VPN-Konfiguration installieren darf. Das Wiederherstellen eines Backups erteilt keine VPN-Zustimmung."
      },
      {
        "label": "USB und NFC (Android)",
        "body": "für physische FIDO2-Schlüssel beim Registrieren oder SSH-Signieren, mit USB-Erlaubnis und erforderlicher Touch-/PIN-Bestätigung."
      },
      { label: "USB-Seriell / UART · USB HID (Android)", body: "Android fragt für jeden USB-Adapter und jedes HID-Gerät nach Zugriff. Die App verarbeitet HID-Berichte lokal und löscht den angezeigten Verlauf beim Trennen der Verbindung." },
      { label: "Bluetooth (Android)", body: "Die Berechtigung für Geräte in der Nähe ermöglicht die Auswahl und Verbindung mit einem gekoppelten Bluetooth-Classic-Gerät mit SPP. Die App sucht nicht nach Geräten und fragt keinen Standort ab." },
      { label: "Mikrofon (Android)", body: "nur für von dir gestartete Sprachgespräche und Push-to-Talk sowie zum Aufnehmen eines Stimmprofils verwendet. Eine Benachrichtigung erscheint, solange ein Gespräch zuhören kann." },
      { label: "Audioeinstellungen (Android)", body: "dienen dazu, den Assistenten über Telefon, Lautsprecher, Headset oder Autoaudio wiederzugeben." },
      { label: "Standard-Assistent (Android, optional)", body: "wenn du Mobile SSH als Assistenten des Telefons wählst, kann ein langer Druck am Headset ein Gespräch starten oder fortsetzen, auch bei gesperrtem Telefon; der Gesprächstext bleibt bis zum Entsperren verborgen." },
      { label: "Datenübertragung im Hintergrund (Android)", body: "hält eine geführte VPN-Einrichtung am Laufen, wenn du ihren Bildschirm verlässt." },
      { label: "Mikrofon (iOS)", body: "Erlaube in den iOS-Einstellungen den Zugriff auf Mikrofon und Spracherkennung, um zu diktieren, oder tippe deine Nachricht. SSH-Sprachdienst · Prüfe den Text vor dem Senden. Die Diktierfunktion nutzt Apples Spracherkennung und kann Audiodaten an Apple senden." }
    ],
    securityHeading: "Sicherheitsverantwortung",
    securityBody:
      "Schütze Gerät und exportierte Backups. Schalte unter Android oder iOS vor der ersten Verbindung das automatische Vertrauen aus, um neue SSH-Hostschlüssel selbst zu prüfen. Vergleiche den Fingerabdruck über einen vertrauenswürdigen Kanal mit dem deiner Administration. Kläre Schlüsselwechsel vor dem Ersetzen einer Identität. Sicherer Bildschirm blockiert Android-Screenshots und Aufnahmen; iOS verbirgt Appwechselvorschau, Aufnahme und Spiegelung, kann manuelle Screenshots aber nicht verhindern.",
    contactHeading: "Kontakt",
    contactBody: "Support-Kontakt: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Dokumentation | Mobile SSH",
    metaDescription: "Endbenutzer-Dokumentation für Mobile SSH auf Android und iOS.",
    eyebrow: "Benutzerhandbuch",
    h1: "Mobile-SSH-Dokumentation",
    intro:
      "Anleitungen zu SSH-Identitäten und Sprungservern, Terminals und VNC, Multiplexern, SFTP, Backups, lokalen Tunneln und Android-VPN mit erklärten Plattformunterschieden.",
    cards: [
      { slug: "getting-started",  title: "Erste Schritte",       text: "Installieren, Identitäten prüfen, Sprungserver und Schlüssel einrichten und Konfiguration sichern." },
      { slug: "terminal",         title: "Terminal",             text: "Terminalsteuerung, tmux, herdr, Zellij, Agentenalarme und VNC-Desktops verwenden." },
      { slug: "file-transfer",    title: "Dateiübertragung",     text: "Dateien übertragen, Ordner merken und Dateien mit Sitzungen oder anderen Apps teilen." },
      { slug: "port-forwarding",  title: "Portweiterleitung",    text: "Lokale Tunnel sowie Android SSH VPN, SOCKS5, WireGuard, Shadowsocks und OpenVPN einrichten." },
      { slug: "troubleshooting",  title: "Fehlerbehebung",       text: "Probleme mit Identitäten, Sprungservern, Terminal, Transfers, Backups und VPN untersuchen." },
      {"slug":"cloud-vpn","title":"Cloud-VMs und wg-easy","text":"Erstelle eine VM mit öffentlicher IP, verbinde dich per SSH und installiere wg-easy – mit Erklärungen zur Plugin-Verfügbarkeit und Ressourcenlöschung."}
    ]
  },
  docsNav: {
    home: "Docs-Startseite",
    gettingStarted: "Erste Schritte",
    terminal: "Terminal",
    fileTransfer: "Dateiübertragung",
    portForwarding: "Portweiterleitung",
    troubleshooting: "Fehlerbehebung",
    cloudVpn: "Cloud-VMs und wg-easy"
  },
  about: {
    metaTitle: "Über | Mobile SSH",
    metaDescription: "Über Mobile SSH: Version, Autor, Lizenz und Open-Source-Hinweise für den SSH-Client für Android und iOS.",
    eyebrow: "Über",
    h1: "Über Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC und Multiplexer für Android/iOS, mit lokalen Backups, geprüften Identitäten und Sprungservern. Android ergänzt Hardware-Sicherheitsschlüssel.",
    appHeading: "Über die App",
    versionLabel: "Version",
    iosChannel: "Private TestFlight-Beta",
    authorLabel: "Autor",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Lizenz",
    licenseValue: "Apache 2.0",
    websiteLabel: "Website",
    privacyLabel: "Datenschutzerklärung",
    privacyLinkText: "Datenschutzerklärung",
    noticesHeading: "Open-Source-Hinweise",
    noticesIntro: "Mobile SSH baut auf den folgenden Open-Source-Bibliotheken und Drittanbieter-Komponenten auf. Jede wird unter ihrer jeweiligen Lizenz genutzt.",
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
    openvpnSourceHeading: "OpenVPN-Quellcode",
    openvpnSourceBody: "OpenVPN 3 Core wird unter MPL 2.0 verwendet. Laden Sie den genauen erfassten Quellcode und die Abhängigkeitsversionen, Lizenztexte und Informationen zum nativen Build herunter.",
    openvpnSourceLabel: "Quellcodearchiv herunterladen",
    certificatesHeading: "Zertifikate",
    apkCertificateLabel: "Signaturzertifikat für direkt installierte APKs (PEM)",
    apkCertificateBody: "Dieses öffentliche Zertifikat identifiziert den Unterzeichner der direkt installierten APKs von Mobile SSH. Google Play kann Downloads mit einem anderen Zertifikat signieren.",
    serverCertificateBody: "Zertifikate für SSH- und VPN-Server müssen von Ihrem Serveradministrator oder VPN-Anbieter stammen. Prüfen Sie ihre Fingerabdrücke über einen vertrauenswürdigen Kanal; dieses Signaturzertifikat ist keine VPN-Zertifizierungsstelle.",
    signingHelpLabel: "Android-Dokumentation zur App-Signierung",
    contactHeading: "Kontakt",
    contactBody: "Support-Kontakt: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
