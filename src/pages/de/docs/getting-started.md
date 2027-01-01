---
layout: ../../../layouts/DocLayout.astro
title: "Erste Schritte"
description: "Mobile SSH installieren, Identitäten prüfen, Sprungserver und Schlüssel einrichten sowie Server, Zugangsdaten und Einstellungen sichern."
---

# Erste Schritte

Mobile SSH ist ein SSH-Client für Android und iOS, um sich mit deinen eigenen Linux-, Unix-, Netzwerk-, IoT- oder Entwicklungsservern zu verbinden. Du gibst die Serveradresse und die Zugangsdaten an; die App öffnet ein interaktives SSH-Terminal.

## Voraussetzungen

- Android 8.0 oder neuer, oder iOS 16 oder neuer (iPhone oder iPad).
- Netzwerkzugriff vom Gerät zu deinem SSH-Server.
- Hostname oder IP-Adresse des SSH-Servers, Port, Benutzername und ein Passwort oder ein privater Schlüssel.
- Für lokale Dateien Ordner oder Dateien über die Systemauswahl wählen. Keine Plattform benötigt pauschalen Speicherzugriff.

## App installieren

- **Android:** Installiere Mobile SSH über den Link auf der Startseite aus Google Play. Die Verfügbarkeit hängt vom Veröffentlichungskanal ab. Für einen geschlossenen Test öffnest du dessen Anmeldelink im Browser und trittst mit dem Google-Konto bei, das du für Play verwendest.
- **iOS:** Die iOS-App ist als öffentliche Beta über TestFlight erhältlich. Installiere Apples TestFlight-App und öffne anschließend den Mobile SSH-Einladungslink auf der Website-Startseite, um die App und Updates zu erhalten.

## Mit einem Server verbinden

1. Öffne Mobile SSH.
2. Tippe auf **+ Add Session** und suche nach einem gespeicherten Server oder füge von diesem Bildschirm einen neuen hinzu.
3. Gib Host, Port, Benutzername und Authentifizierungsdetails ein, wenn du einen neuen Server hinzufügst.
4. Tippe auf den Server, um eine Terminalsitzung zu öffnen.
5. Nutze **Active Sessions** auf dem Startbildschirm, um zu noch laufenden Sitzungen zurückzukehren.

Der Standard-SSH-Port ist `22`. Wenn dein Server einen anderen Port verwendet, gib ihn im Serverprofil an.

## Serveridentitäten prüfen

Beide Apps prüfen die SSH-Identität vor Zugangsdaten. Geänderte Schlüssel stoppen die Verbindung, auch mit alternativen Adressen und Sprungservern.

- **Android:** **Neue SSH-Identitäten automatisch akzeptieren** ist standardmäßig an. Der erste Rohschlüssel wird gespeichert, spätere müssen passen. Unter **Einstellungen → Allgemein → Sicherheit** ausschalten, um neue SHA-256-Fingerabdrücke vor Annahme und Neuverbindung mit dem Administrator abzugleichen.
- **iOS** — Neue Hostschlüssel ohne Zertifikat werden standardmäßig gespeichert. Schalte **Einstellungen → Sicherheit → Neuen Servern automatisch vertrauen** aus, um zuerst den Fingerabdruck zu prüfen.

Beide Plattformen importieren OpenSSH-Zertifizierungsstellen für Hostzertifikate und Hostschlüsselsperren mit begrenztem Geltungsbereich. iOS unterstützt Ed25519/ECDSA-Hostzertifikate und einen expliziten Zertifikats-Hostnamen für Verbindungen per IP. SSH-Vertrauensdaten bleiben auf dem jeweiligen Gerät und sind nicht in Backups enthalten. Unter iOS importierst du über **Einstellungen → Serveridentitäten → Widerrufene Schlüssel importieren** OpenSSH-Einträge mit `@revoked` für Ed25519/ECDSA mit festgelegtem Geltungsbereich. Widerrufene Schlüssel werden bei neuen Verbindungen und Neuverbindungen blockiert, auch wenn ihnen zuvor vertraut wurde; der Import eines Widerrufs beendet keine bestehenden Verbindungen. Entferne geänderte oder widerrufene Schlüssel erst, wenn du den Grund für die Sperre geprüft hast.

## Transport wählen

Beim Hinzufügen oder Bearbeiten eines Servers legt die Auswahl **Transport** fest, wie Mobile SSH sich verbindet:

- **SSH** -- eine gewöhnliche SSH-Verbindung (die Vorgabe).
- **Eternal Terminal** -- eine ausfallsichere Sitzung, die Netzwerkausfälle, Schlafmodus und IP-Wechsel übersteht. Hat der Host keinen `etserver`, kann Mobile SSH ihn für dich über SSH installieren. Details stehen in der Anleitung **Terminal**.

Android bietet auch experimentelle **Teleport**-Proxyverbindungen. Sprungserverrouten erfordern SSH und lassen sich nicht mit Eternal Terminal kombinieren.

## Direktverbindungen (Android)

**Einstellungen → Allgemein → Direktverbindungen**

Aktiviere die gewünschten Terminals und öffne eines auf dem Startbildschirm. Standardmäßig sind alle deaktiviert. Sobald du das Terminal verlässt oder die App in den Hintergrund schickst, wird die Verbindung getrennt. USB-Seriell und USB HID erfordern ein Telefon mit USB-Host-Unterstützung.

- **USB-Seriell / UART** (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Schließe einen USB-Seriell-Adapter mit einem Datenkabel oder OTG-Adapter an. Wähle den Port und passe Baudrate, Datenbits, Parität und Stoppbits an dein Gerät an. Voreingestellt ist `115200 8N1`. Erlaube den USB-Zugriff auf Anfrage.
- **Bluetooth-Seriell (SPP)** — Kopple zuerst in den Bluetooth-Einstellungen ein serielles Bluetooth-Classic-Gerät. Erlaube den Zugriff auf Geräte in der Nähe, um gekoppelte Bluetooth-Geräte anzuzeigen.
- **Telnet** — Gib Host und Port ein (Standard `23`). Gespeicherte SSH-Zugangsdaten bleiben getrennt. **Telnet überträgt Passwörter und Daten unverschlüsselt. Verwende es nur in einem vertrauenswürdigen Netzwerk.**

Wähle bei beiden seriellen Verbindungen CR, LF oder CRLF für die Eingabetaste. Schalte das lokale Echo vor der Passworteingabe aus.

### USB HID

**Einstellungen → Allgemein → USB HID → USB HID aktivieren**

Zeige USB HID auf dem Startbildschirm an, um Geräteberichte anzusehen und zu senden. USB-Sicherheitsschlüssel funktionieren unabhängig von dieser Einstellung. Wähle ein USB-Gerät, um seine HID-Berichte in Hexadezimaldarstellung zu sehen. Tastaturen, Mäuse und Sicherheitsschlüssel sind ausgeschlossen. Wähle die Schnittstelle, tippe auf **Verbinden** und erlaube den USB-Zugriff.

Senden erscheint nur bei Schnittstellen, die Ausgabereports unterstützen. Gib die Hex-Bytes aus dem Gerätehandbuch ein, einschließlich der Report-ID, falls das Gerät eine verwendet.

## Server speichern

Gespeicherte Server bewahren das Verbindungsziel und die optionale Tunnel-Konfiguration auf. Ein gespeicherter Server kann enthalten:

- Hostname oder IP-Adresse.
- SSH-Port.
- Benutzername.
- Passwort- oder Schlüsseldetails.
- Optionale Regeln für lokale Portweiterleitung.
- Optionale zusätzliche Adressen für dieselbe Maschine (siehe unten).
- Optionale Sprungserver und **Beim Verbinden anhängen**: Auto, Nichts, tmux, herdr oder Zellij.

Nutze gespeicherte Server für Hosts, auf die du wiederholt zugreifst. Wenn ein gespeicherter Server auf einen anderen Host als deine aktuelle aktive Sitzung zeigt, startet Mobile SSH eine neue Verbindung für das ausgewählte Ziel.

### Mehrere Adressen (LAN/VPN-Roaming)

Dieselbe Maschine ist je nach Standort oft unter verschiedenen Adressen erreichbar – eine WLAN-IP zu Hause gegenüber einer VPN-IP. Füge die Alternativen im Bearbeitungsdialog des Servers hinzu, bei Bedarf jede mit eigenem Port. Beim Verbinden probiert Mobile SSH die Adressen der Reihe nach durch, bis eine antwortet, und merkt sich die zuletzt funktionierende Adresse, um sie beim nächsten Mal zuerst zu wählen. Ein Netzwechsel (zum Beispiel das Verlassen des VPN) löst eine sofortige Wiederverbindung mit der nun erreichbaren Adresse aus, statt auf das Timeout der toten Route zu warten.

### Sprungserver

Speichere zunächst Bastionen und wähle ihre Reihenfolge am Zielserver. Beide Plattformen unterstützen acht aufgelöste SSH-Sprünge. Jeder nutzt eigene Zugangsdaten und Identitätsprüfung; das Ziel muss vom vorherigen erreichbar sein. Fehlende Server, Schleifen und Fehler stoppen die Route statt direkt zu verbinden. Terminal, SFTP, lokale Weiterleitungen und unterstützte SSH-Funktionen nutzen die Route.

## Zugangsdaten speichern

Der Bildschirm **Credentials** speichert wiederverwendbare Datensätze aus Benutzername/Passwort oder Benutzername/privatem Schlüssel. Gespeicherte Zugangsdaten lassen sich im Server-Einrichtungsdialog auswählen, damit du nicht für jeden Host dieselben Anmeldedaten erneut eingeben musst.

Zugangsdatensätze werden lokal auf dem Gerät gespeichert — auf iOS liegen Geheimnisse im System-Keychain. Schütze das Gerät mit einer Bildschirmsperre, wenn du Passwörter, Passphrasen oder private Schlüssel speicherst.

## Private Schlüssel verwenden

Mobile SSH unterstützt eingefügte private Schlüssel und den Schlüsselimport über die Dateiauswahl des Systems. Auf Android unterstützt die App Ed25519-, ECDSA- (P-256/384/521) und RSA-Schlüssel; auf iOS unterstützt sie Ed25519- und ECDSA-Schlüssel (P-256/384/521). DSA (`ssh-dss`) wird auf keiner der beiden Plattformen unterstützt. Beide Plattformen können einen passphrasenverschlüsselten Schlüssel öffnen — gib die Passphrase im Passwort-/Passphrasenfeld ein.

So verwendest du einen privaten Schlüssel:

1. Öffne **Credentials** oder den Bearbeitungsdialog des Servers.
2. Füge den Text des privaten Schlüssels ein oder wähle **Aus Datei importieren**.
3. Gib die Schlüssel-Passphrase im Passwort-/Passphrasenfeld ein, falls der Schlüssel verschlüsselt ist.
4. Speichere die Zugangsdaten oder den Server.

Der Import privater Schlüssel nutzt die Dateiauswahl des Systems. Android und iOS lehnen Schlüsseldateien über 64 KiB ab. Der Import gewährt keinen Zugriff auf den restlichen Speicher; Dateiübertragungen haben eine eigene Ordner- und Dateiauswahl.

Android unterstützt **FIDO2-Sicherheitsschlüssel** über USB/NFC: registriere oder importiere OpenSSH-Zugangsdaten und beantworte Touch-/PIN-Anfragen. Der physische Schlüssel bleibt nach Export/Wiederherstellung nötig. **SSH-Agent-Weiterleitung** ist pro Server optional: gespeicherte Schlüssel beantworten Signaturanfragen mit optionaler Freigabe je Nutzung. Aktiviere nur für vertrauenswürdige Signaturanfrager. iOS unterstützt weder Hardwarekey-Anmeldung noch Agent-Weiterleitung.

## Der Startbildschirm

Der Startbildschirm ist darauf ausgelegt, die Frage „Wohin kann ich zurückkehren?“ zu beantworten, statt ein leeres Verbindungsformular zu öffnen:

- **Continue** listet die Verbindungen auf, die gerade laufen, mit einer Anzahl der Bereiche, wenn eine Verbindung mehr als einen hat. Ein Tippen auf einen Eintrag bringt dich dorthin zurück.
- **Tmux sessions** listet auf, was auf deinen gespeicherten Servern läuft. Die Liste stammt aus einem Schnappschuss, den die App bereits gespeichert hat, und erscheint deshalb sofort und ganz ohne Netzwerk — jeder Eintrag ist mit dem Alter des Schnappschusses versehen, und ein Tippen verbindet und hängt diese Sitzung an. Schnappschüsse werden nach einigen Stunden ausgegraut und nach einer Woche verworfen.
- Unter iOS steht **Zuletzt verwendet** im Dialog **Neue Verbindung**; eine Auswahl füllt das Formular.

Androids **VPN**-Kachel öffnet integrierte Routingclients; **Über** steht unter Einstellungen. Der VPN-Leitfaden gehört hier zu **Portweiterleitung**.

Läuft nichts und ist nichts zwischengespeichert, sagt der Bildschirm das und verweist dich auf **Servers**.

## Gespeicherte Server benennen und durchsuchen

Ein gespeicherter Server kann einen Namen tragen — „Heim-NAS“, „Prod Web“ — und die Liste zeigt diesen statt der Adresse. Die Adresse kommt von selbst zurück, sobald der Name mehrdeutig wäre: bei zwei Einträgen mit gleichem Namen oder während einer laufenden Suche, damit du Einträge immer auseinanderhalten kannst.

Tippe auf das Suchfeld auf der Seite **Saved Servers**, um zu filtern. Die Suche berücksichtigt Name, Benutzer, Host, Port, Anmeldedaten und alle Alternativadressen. Der Bildschirm **+ Add Session** öffnet sich ebenfalls mit einer Suche, sodass du in einem Schritt einen gespeicherten Server finden und verbinden kannst.

Server lassen sich in Ordner einsortieren. Ein Ordner klappt ein, merkt sich, dass er eingeklappt war, und lässt sich umsortieren oder umbenennen; das Löschen eines Ordners verschiebt seine Server nach **Ungrouped**, statt sie zu löschen.

## Einen Teil deiner Einrichtung exportieren

**Export selected…** auf den Bildschirmen Servers und Credentials verwandelt die Liste in eine Auswahl mit Häkchen, sodass du drei Server weitergeben kannst, ohne alles zu exportieren. Ein Tippen auf eine Ordner-Kopfzeile nimmt den ganzen Ordner mit. Exporte sind verschlüsselt, wenn du eine Passphrase vergibst — ohne sie enthält die Datei Passwörter und private Schlüssel im Klartext, und die App weist vor dem Schreiben darauf hin.

Für Vollbackups **Alles exportieren (Backup)** unter Android oder **Sichern und Wiederherstellen** unter iOS wählen. Vollständige Backups enthalten auf beiden Plattformen Server, Zugangsdaten, App-Einstellungen, Sprache, Multiplexer-Sortierung und VPN-Profile; Android erhält verwaltete iOS-VPN-Profile beim erneuten Export eines Backups nicht. Schütze die gesamte Datei mit einer Passphrase.

Beide lesen Format 2 und ältere Inventarbackups. Prüfe die Vorschau: **Zusammenführen** wendet Bereiche unter Beibehaltung bestehender Elemente an; **Ersetzen** ersetzt enthaltene Bereiche und setzt fehlende Einzelwerte eines vorhandenen Einstellungsbereichs auf Standard. Fehlende Bereiche bleiben unverändert. Inkompatible Optionen werden benannt; Import macht sie nicht auf der anderen App verfügbar. Import startet kein VPN.

Identitäten, aktive Sitzungen, Systemrechte und Ordnerfreigaben werden nicht wiederhergestellt. Prüfe Hosts und erteile Rechte am Zielgerät. Alte Appversionen lesen das neue Vollformat nicht.

Android-Sicherungen schließen außerdem Prompt-Vorlagen und ihre Editorentwürfe, heruntergeladene Modelle, Sprachhost-Einstellungen, Cloud-Zugangsdaten von VPN Setup sowie Chat- und Prompt-Ausführungscaches aus. Richte sie auf einem neuen Smartphone erneut ein; eine Sicherung verschiebt oder entfernt keine bereits auf einem Server eingerichteten Zeitpläne.

Android-Backups enthalten weder die Einstellung für langsame Verbindungen noch die für USB HID. Beide bleiben auf dem ursprünglichen Gerät.

## Aktive Sitzungen

**Aktive Sitzungen** zeigt die Anzahl und öffnet das Terminalraster. Unter Android listet eine dauerhafte Benachrichtigung Hosts und öffnet Verbindungssteuerungen.

Das Zurückgehen zum Startbildschirm trennt aktive SSH-Sitzungen nicht; das Schließen von Bereichen oder das Beenden der Terminal-Aktivität trennt sie.

## Erste nützliche Einstellungen

Öffne **Settings** auf dem Startbildschirm (es gibt eine eigene Seite dafür):

- Lege fest, ob Antippen des Terminals die Tastatur öffnet. Die Plattformen haben gegensätzliche Standardwerte: Unter Android erscheint sie nur über die Schaltfläche ⌨, unter iOS durch Antippen.
- Stelle **Textgröße**, **Schriftart**, **Farbschema** und **Verlaufsgröße** des Terminals ein und wähle ein App-**Design** (System, Hell oder Dunkel).
- Aktiviere **Agentenmeldungen**, wenn du lange Hintergrundaufgaben ausführst (Claude Code, Codex, Shell-Skripte) und erfahren möchtest, wann der Agent Eingaben benötigt. Die Anleitung **Terminal** erklärt, wie Agenten ihren Zustand melden.
- Unter Android ist **Sitzungen im Hintergrund weiterlaufen lassen** standardmäßig aktiviert. Shells und Agenten laufen dadurch weiter, wenn du die App wegwischst.
- Beide Plattformen haben in den Einstellungen einen Schalter für anonyme Nutzungsanalyse. Das Ausschalten beendet die Erfassung neuer Ereignisse.
- Unter iOS ist **Diktat & Vorschläge** standardmäßig aktiviert. Schalte es aus und öffne einen neuen Bereich, wenn du direkte Terminaleingabe ohne Diktat oder Autokorrektur bevorzugst.
- Entfernte Benachrichtigungen, Meldungen über abgeschlossene Befehle und entfernte Zwischenablagezugriffe sind getrennte Optionen, die du aktivieren musst. Erlaube nur die gewünschten entfernten Aktionen.
- Unter Android sind **Sprachassistent**, **Prompt-Vorlagen** und **Integrierter Browser** optional und standardmäßig deaktiviert. Die Sprachfunktion hat eine eigene Einstellungsseite; die anderen beiden befinden sich unter **Allgemein**.

## Sprachassistent unter Android

Der Sprachassistent ist experimentell und standardmäßig deaktiviert. Er kann Gemma 4 auf einem unterstützten 64-Bit-Smartphone oder einen Sprachdienst auf deinem eigenen Linux-SSH-Server verwenden.

1. Öffne **Einstellungen → Sprachassistent** und aktiviere den Assistenten.
2. Für lokale Sprachverarbeitung aktiviere **Gemma auf diesem Smartphone verwenden (ohne Sprachserver)**, wähle ein angebotenes Modell und tippe auf **Herunterladen**. Alternativ wählst du einen gespeicherten Linux-Sprachhost und folgst der Diensteinrichtung; sie benötigt Python 3.11–3.13, systemd-Benutzerdienste und mehrere GB freien Speicher.
3. Starte eine Sprachunterhaltung für das gewünschte Terminal. Wähle **Nachrichten**, um aufzunehmen, zu prüfen und zu senden, oder **Live**, um freihändig mit gesprochenen Antworten zu kommunizieren. Eine benutzerdefinierte Sprachserver-Adresse verwendet den Live-Modus.
4. Prüfe vorgeschlagene Befehle vor dem Bestätigen. Gemma kann eine kurze Liste ausschließlich lesender Prüfungen ohne Bestätigung ausführen; andere Befehle und Prompts an Claude Code oder Codex benötigen deine Bestätigung oder **Senden**.

Wenn ein Terminal verbunden ist, kann Gemma die sichtbare Ausgabe vorlesen, ohne etwas in den Terminalbereich einzugeben. Um eine tmux-Sitzung oder einen tmux-Socket zu finden, nenne einfach einen Teil des Namens.

Gemma kann eine andere tmux-Sitzung oder deinen Entwurf vorlesen. Falls Enter ausblieb, prüfe Text und Ziel und tippe binnen einer Minute auf **Prüfen und senden**. Nach fünf Minuten Leerlauf kann es kurz dauern, bis Gemma wieder geladen ist.

Smartphone-Modelle laden erst nach Antippen von Herunterladen etwa 2.6–3.7 GB von Hugging Face herunter. Getaktete Downloads benötigen eine Bestätigung; ein im WLAN gestarteter Download pausiert beim Wechsel zu einer getakteten Verbindung. Mit Gemma bleibt die Sprache auf dem Smartphone; die Serveroption überträgt Audio an deinen konfigurierten Sprachdienst. Die Mikrofonberechtigung wird bei Verwendung einer Sprachfunktion angefragt. Fehlt eine Offline-Sprachausgabestimme, bietet die App deren Download über die Sprach-Engine des Smartphones an.

Übernimmt eine andere App das Audio oder sendet ein Headset Stopp, pausiert die Unterhaltung unter Beibehaltung von Modus und Kontext. Nutze **Unterhaltung fortsetzen** auf der Sprachseite oder in der Benachrichtigung oder drücke die Wiedergabetaste am Headset. Eine Pause durch Audio einer anderen App endet, sobald dieses Audio endet.

## iOS — Sprachassistent

Öffne **Sprachassistent** vom Startbildschirm oder Terminal aus. Wähle einen vorhandenen SSH-Sprachdienst oder **Auf diesem Gerät**. Lokale Antworten erfordern iOS 26 oder neuer, aktivierte Apple Intelligence, eine unterstützte Sprache und heruntergeladene Modelle. Die Siri-Aktion **Offline-Assistenten fragen** beantwortet einzelne Fragen.

Tippe oder diktiere und prüfe den Text vor dem Senden. Die optionale Terminalfreigabe erlaubt nur Lesezugriff. Lokale Antworten können bis zu sechs abgeschlossene Frage-Antwort-Paare berücksichtigen.

In Builds mit **Terminalausgabe anzeigen** liest **Vorlesen** den freigegebenen Bildschirm ohne Apple Intelligence vor. Öffne den Assistenten nach einer erneuten Verbindung wieder.

## Prompt-Vorlagen unter Android

Prompt-Vorlagen sind experimentell und standardmäßig deaktiviert. Sie planen ausschließlich lesende Claude Code- oder Codex-Ausführungen auf deinem eigenen Server. Der Server benötigt Python 3.8 oder neuer, cron und einen angemeldeten Programmieragenten.

1. Aktiviere **Einstellungen → Allgemein → Prompt-Vorlagen**.
2. Öffne **Prompts** auf der Startseite oder den Eintrag für Prompt-Vorlagen im Menü eines gespeicherten Servers.
3. Erstelle eine Vorlage mit Prompt, Server, Projektordner und Claude Code oder Codex. Wähle eine Zeitzone und plane Ausführungen täglich, an Werktagen, an ausgewählten Tagen oder alle 1–12 Stunden.
4. Speichere die Vorlage und verbinde dich zum Synchronisieren mit ihrem Server. Mobile SSH installiert ein kleines Hilfsprogramm und einen crontab-Eintrag; Zeitpläne laufen auf dem Server auch bei getrenntem Smartphone.
5. Prüfe Ausgabe und Status jeder Ausführung oder wähle **Jetzt ausführen**, **Pausieren** oder **Vom Server entfernen**.

Vorlagen und Editorentwürfe sind auf dem Smartphone verschlüsselt und von Sicherungen ausgeschlossen. Ein heruntergeladenes Gemma-Modell kann beim Entwerfen und Überarbeiten eines Prompts helfen. Das Deaktivieren der Funktion blendet ihre Bedienelemente aus und stoppt die Synchronisierung auf dem Smartphone; bereits auf einem Server eingerichtete Zeitpläne werden weder gestoppt noch entfernt. Pausiere oder entferne diese zuerst in Prompt-Vorlagen.

## Plugins

Plugins erweitern Mobile SSH um zusätzliche Workflows. Öffne **Plugins** auf dem Startbildschirm, um:

- Katalog nach Kategorien durchsuchen und Plugins suchen. Trenne unter Android die Suchbegriffe mit Leerzeichen. Jeder Begriff muss zum Plugin passen, etwa einer zum Namen und ein anderer zur Kategorie.
- Die gewünschten zu installieren -- jedes Plugin wird bei Bedarf heruntergeladen und per SHA-256-Prüfsumme verifiziert im app-privaten Speicher abgelegt.
- Installierte Plugins vom selben Bildschirm aus auszuführen.

Plugins werden standardmäßig aus einem öffentlichen Katalog geladen. Wenn du einen eigenen pflegst, kannst du Mobile SSH auf eine eigene oder private Katalogquelle verweisen. Installiere nur Plugins aus Quellen, denen du vertraust.

Unter Android zeigen Katalog-Plugins **Aktualisieren auf** an, wenn eine neuere Version verfügbar ist. Updates verwenden den ursprünglichen Katalog, behalten Einstellungen und Daten und fragen nach einer Genehmigung, wenn zusätzliche Zugriffe nötig sind. Sie installieren keine ältere Version als die vorhandene.

iOS prüft Plugins vor Installation oder Update auf Kompatibilität. VPN Setup kann unter iOS keine Cloud-Server anlegen.

## Sprachen

Mobile SSH folgt standardmäßig der Systemsprache. Beide Apps bieten zwanzig Sprachen: Arabisch, Ägyptisch-Arabisch, Bengalisch, vereinfachtes und traditionelles Chinesisch, Englisch, Französisch, Deutsch, Hindi, Indonesisch, Japanisch, Marathi, Nigerianisches Pidgin, Portugiesisch, Russisch, Spanisch, Tamil, Telugu, Türkisch und Urdu.

Wenn du die App in einer anderen Sprache als der des Telefons möchtest, gibt es unter **Settings → Language** eine Auswahl mit der Option „System default“. Du kannst die Sprache weiterhin auch in Android **Settings → System → Languages** oder auf iOS in **Settings → General → Language & Region** ändern.

## Sicherheitshinweis

Verbinde nur mit vertrauenswürdigen Servern. Daten bleiben auf dem Gerät außer bei Export/Teilen; es gibt keinen Cloudtresor oder automatischen Geräteabgleich. Schütze Gerät und Backups, prüfe unbekannte Fingerabdrücke und kläre geänderte Schlüssel vor Neuverbindung.
