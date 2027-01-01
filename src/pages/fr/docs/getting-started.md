---
layout: ../../../layouts/DocLayout.astro
title: "Premiers pas"
description: "Installer Mobile SSH, vérifier les identités, configurer bastions et clés, sauvegarder serveurs, identifiants et réglages."
---

# Premiers pas

Mobile SSH est un client SSH pour Android et iOS permettant de vous connecter à vos propres serveurs Linux, Unix, réseau, IoT ou de développement. Vous fournissez l'adresse du serveur et les identifiants ; l'app ouvre un terminal SSH interactif.

## Prérequis

- Android 8.0 ou plus récent, ou iOS 16 ou plus récent (iPhone ou iPad).
- Un accès réseau de l'appareil vers votre serveur SSH.
- Le nom d'hôte ou l'adresse IP du serveur SSH, le port, le nom d'utilisateur et un mot de passe ou une clé privée.
- Pour les fichiers locaux, choisissez dossiers ou fichiers avec le sélecteur système. Aucune plateforme ne nécessite d'accès global au stockage.

## Installer l'app

- **Android :** installez Mobile SSH depuis Google Play à l'aide du lien de la page d'accueil. La disponibilité dépend du canal de publication. Pour rejoindre un test fermé, ouvrez son lien d'inscription dans un navigateur et inscrivez-vous avec le compte Google utilisé dans Play.
- **iOS :** l'app iOS est proposée en bêta publique sur TestFlight. Installez TestFlight d'Apple, puis ouvrez le lien d'invitation Mobile SSH depuis l'accueil du site pour installer l'app et recevoir les mises à jour.

## Se connecter à un serveur

1. Ouvrez Mobile SSH.
2. Touchez **+ Add Session** et recherchez un serveur enregistré, ou ajoutez-en un nouveau depuis cet écran.
3. Saisissez l'hôte, le port, le nom d'utilisateur et les informations d'authentification si vous ajoutez un nouveau serveur.
4. Touchez le serveur pour ouvrir une session de terminal.
5. Utilisez **Active Sessions** sur l'écran d'accueil pour revenir aux sessions encore en cours.

Le port SSH par défaut est `22`. Si votre serveur utilise un autre port, indiquez-le dans le profil du serveur.

## Vérifier les identités des serveurs

Les deux apps vérifient l'identité SSH avant les identifiants. Une clé modifiée bloque la connexion, y compris avec adresses alternatives et bastions.

- **Android :** **Accepter automatiquement les nouvelles identités SSH** est activé par défaut. La première clé brute est enregistrée ; les suivantes doivent correspondre. Désactivez-le dans **Réglages → Général → Sécurité** pour comparer chaque nouvelle empreinte SHA-256 avec l'administrateur avant acceptation et reconnexion.
- **iOS** — Les nouvelles clés sans certificat sont enregistrées par défaut. Pour vérifier d’abord leur empreinte, désactivez **Réglages → Sécurité → Faire automatiquement confiance aux nouveaux serveurs**.

Les deux plateformes importent les autorités de certification d’hôtes et révocations de clés d’hôte OpenSSH à portée limitée. iOS prend en charge les certificats d’hôte Ed25519/ECDSA et un nom d’hôte explicite pour le certificat lors des connexions par IP. La confiance SSH reste sur chaque appareil et est exclue des sauvegardes. Sur iOS, utilisez **Réglages → Identités des serveurs → Importer des clés révoquées** pour les entrées OpenSSH `@revoked` Ed25519/ECDSA à portée définie. Les clés révoquées sont bloquées lors des nouvelles connexions et reconnexions, même si elles étaient déjà approuvées ; importer une révocation ne ferme pas les connexions existantes. Ne retirez pas une clé modifiée ou révoquée sans avoir vérifié pourquoi elle a été bloquée.

## Choisir un transport

Lors de l'ajout ou de la modification d'un serveur, le sélecteur **Transport** détermine la façon dont Mobile SSH se connecte :

- **SSH** — une connexion SSH standard (par défaut).
- **Eternal Terminal** — une session résiliente qui survit aux coupures réseau, à la mise en veille et aux changements d'IP. Si l'hôte n'a pas d'`etserver`, Mobile SSH peut en installer un pour vous via SSH. Voyez le guide **Terminal** pour les détails.

Android propose aussi des connexions expérimentales par proxy **Teleport**. Les routes par bastions nécessitent SSH et ne se combinent pas avec Eternal Terminal.

## Connexions directes (Android)

**Paramètres → Général → Connexions directes**

Activez les terminaux voulus et ouvrez-en un depuis l’accueil. Ils sont désactivés par défaut. Quitter le terminal ou passer l’application en arrière-plan coupe la connexion. Les connexions USB série et USB HID nécessitent un téléphone compatible avec le mode hôte USB.

- **USB série / UART** (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Branchez un adaptateur USB vers série avec un câble de données ou un adaptateur OTG. Choisissez le port et réglez le débit, les bits de données, la parité et les bits d’arrêt selon votre appareil. Le réglage par défaut est `115200 8N1`. Autorisez l’accès USB à la demande.
- **Bluetooth série (SPP)** — Associez d’abord un appareil série Bluetooth Classic dans les paramètres Bluetooth. Autorisez l’accès aux appareils à proximité pour voir les appareils Bluetooth associés.
- **Telnet** — Saisissez l’hôte et le port (`23` par défaut). Les identifiants SSH enregistrés restent séparés. **Telnet transmet les mots de passe et les données sans chiffrement. Utilisez-le uniquement sur un réseau de confiance.**

Pour les deux liaisons série, choisissez CR, LF ou CRLF pour Entrée. Désactivez l’écho local avant de saisir un mot de passe.

### USB HID

**Paramètres → Général → USB HID → Activer USB HID**

Affichez USB HID sur l’écran d’accueil pour consulter et envoyer les rapports du périphérique. Les clés de sécurité USB fonctionnent indépendamment de ce réglage. Choisissez un périphérique USB pour afficher ses rapports HID en hexadécimal. Les claviers, souris et clés de sécurité sont exclus. Choisissez l’interface, appuyez sur **Connecter** et autorisez l’accès USB.

Le bouton d’envoi apparaît uniquement si l’interface accepte les rapports de sortie. Saisissez les octets hexadécimaux indiqués dans le manuel, avec l’identifiant de rapport si l’appareil en utilise un.

## Enregistrer des serveurs

Les serveurs enregistrés conservent la cible de connexion et la configuration de tunnels facultative. Un serveur enregistré peut inclure :

- Le nom d'hôte ou l'adresse IP.
- Le port SSH.
- Le nom d'utilisateur.
- Les informations de mot de passe ou de clé privée.
- Des règles facultatives de redirection de ports locale.
- Des adresses supplémentaires facultatives pour la même machine (voir ci-dessous).
- Bastions enregistrés facultatifs et choix **Rattacher à la connexion** : Auto, Rien, tmux, herdr ou Zellij.

Utilisez les serveurs enregistrés pour les hôtes auxquels vous accédez régulièrement. Si un serveur enregistré pointe vers un hôte différent de votre session active actuelle, Mobile SSH démarre une nouvelle connexion pour la cible sélectionnée.

### Plusieurs adresses (itinérance LAN/VPN)

La même machine est souvent joignable à différentes adresses selon l'endroit où vous vous trouvez — une IP Wi-Fi domestique ou une IP VPN. Ajoutez les alternatives dans la boîte de dialogue d'édition du serveur, chacune avec son propre port si nécessaire. Lors de la connexion, Mobile SSH essaie les adresses dans l'ordre jusqu'à ce que l'une réponde, et il mémorise l'adresse qui a fonctionné en dernier pour la composer en premier la fois suivante. Un changement de réseau (par exemple en quittant le VPN) déclenche une reconnexion immédiate vers l'adresse désormais joignable, au lieu d'attendre l'expiration de la route morte.

### Bastions

Enregistrez d'abord les bastions, puis choisissez leur ordre dans les réglages du serveur cible. Les deux plateformes acceptent huit sauts SSH développés maximum. Chaque saut a ses identifiants et vérifications ; la cible doit être accessible depuis le saut précédent. Hôtes absents, boucles et échecs arrêtent la route sans connexion directe silencieuse. Terminal, SFTP, redirections locales et fonctions SSH compatibles utilisent cette route.

## Enregistrer des identifiants

L'écran **Credentials** stocke des enregistrements réutilisables utilisateur/mot de passe ou utilisateur/clé privée. Les identifiants enregistrés peuvent être sélectionnés dans la boîte de dialogue de configuration du serveur, pour ne pas resaisir les mêmes informations de connexion pour chaque hôte.

Les enregistrements d'identifiants sont stockés localement sur l'appareil — sur iOS, les secrets sont conservés dans le Keychain du système. Protégez l'appareil par un verrouillage d'écran si vous enregistrez des mots de passe, des phrases secrètes ou des clés privées.

## Utiliser des clés privées

Mobile SSH prend en charge les clés privées collées et l'importation de clés via le sélecteur de fichiers du système. Sur Android, l'app prend en charge les clés Ed25519, ECDSA (P-256/384/521) et RSA ; sur iOS, elle prend en charge les clés Ed25519 et ECDSA (P-256/384/521). DSA (`ssh-dss`) n'est pris en charge sur aucune des deux plateformes. Les deux plateformes savent ouvrir une clé chiffrée par phrase secrète — saisissez la phrase secrète dans le champ mot de passe/phrase secrète.

Pour utiliser une clé privée :

1. Ouvrez **Credentials** ou la boîte de dialogue d'édition du serveur.
2. Collez le texte de la clé privée, ou choisissez **Import from file**.
3. Saisissez la phrase secrète de la clé dans le champ mot de passe/phrase secrète si la clé est chiffrée.
4. Enregistrez l'identifiant ou le serveur.

L'importation d'une clé privée utilise le sélecteur de fichiers du système. Android et iOS refusent les fichiers de clé de plus de 64 KiB. L'importation ne donne pas accès au reste du stockage ; le transfert de fichiers dispose de ses propres sélections de dossiers et de fichiers.

Android accepte les **clés de sécurité FIDO2** par USB/NFC : enregistrez une clé ou importez son identifiant OpenSSH, puis suivez les demandes de toucher/PIN. La clé physique reste nécessaire après export/restauration. **Transfert d'agent SSH** s'active par serveur : les clés enregistrées répondent aux demandes de signature, avec approbation facultative par usage. N'activez que pour des serveurs auxquels vous faites confiance pour signer. iOS ne prend en charge ni ces clés ni le transfert d'agent.

## L'écran d'accueil

L'écran d'accueil est conçu pour répondre à la question « où puis-je reprendre ? » plutôt que pour ouvrir un formulaire de connexion vierge :

- **Continue** liste les connexions actives à l'instant, avec un compteur de panneaux lorsqu'une connexion en compte plusieurs. Touchez une ligne pour y revenir.
- **Tmux sessions** liste ce qui tourne sur vos serveurs enregistrés. La liste provient d'un instantané que l'app a déjà stocké : elle s'affiche donc instantanément, sans aucun réseau — chaque ligne porte l'âge de l'instantané, et en toucher une connecte puis attache cette session. Les instantanés s'estompent au bout de quelques heures et sont supprimés après une semaine.
- Sur iOS, **Récents** se trouve dans **Nouvelle connexion** ; choisir une entrée remplit le formulaire.

La tuile **VPN** d'Android ouvre les clients intégrés ; **À propos** se trouve dans les réglages. Le guide VPN fait partie de **Redirection de ports** sur ce site.

Si rien n'est actif et que rien n'est en cache, l'écran le signale et vous renvoie vers **Servers**.

## Nommer et rechercher des serveurs enregistrés

Un serveur enregistré peut porter un nom — « NAS maison », « Web prod » — et la liste l'affiche à la place de l'adresse. L'adresse revient d'elle-même dès que le nom serait ambigu : deux lignes portant le même nom, ou une recherche en cours, pour que vous puissiez toujours distinguer les lignes.

Touchez le champ de recherche sur la page **Saved Servers** pour filtrer. La recherche porte sur le nom, l'utilisateur, l'hôte, le port, l'identifiant et toutes les adresses alternatives. L'écran **+ Add Session** s'ouvre également avec une recherche, ce qui vous permet de trouver et de vous connecter à un serveur enregistré en une seule étape.

Les serveurs peuvent être classés dans des dossiers. Un dossier se replie, se souvient qu'il était replié, et peut être réordonné ou renommé ; en supprimer un déplace ses serveurs vers **Ungrouped** au lieu de les supprimer.

## Exporter une partie de votre configuration

**Export selected…** sur les écrans Servers et Credentials transforme la liste en sélecteur à cases à cocher : vous pouvez transmettre trois serveurs sans tout exporter. Toucher l'en-tête d'un dossier prend tout le dossier. Les exports sont chiffrés si vous fournissez une phrase secrète — sans elle, le fichier contient les mots de passe et les clés privées en clair, et l'app vous le dit avant d'écrire.

Pour une sauvegarde complète, choisissez **Tout exporter (sauvegarde)** sur Android ou **Sauvegarde et restauration** sur iOS. Les sauvegardes complètes comprennent les serveurs, identifiants, réglages, langue, tri des multiplexeurs et profils VPN sur les deux plateformes ; Android ne conserve pas les profils VPN iOS gérés lors de la réexportation d’une sauvegarde. Protégez le fichier entier avec une phrase de passe.

Les deux apps lisent le format 2 et les anciens inventaires. Vérifiez l'aperçu : **Fusionner** applique les sections en conservant les éléments existants ; **Remplacer** remplace les sections incluses et rétablit les valeurs par défaut des préférences omises dans une section de réglages fournie. Les sections absentes restent intactes. Les options incompatibles sont signalées ; les importer ne crée pas ces fonctions dans l'autre app. Aucun VPN ne démarre à l'import.

Identités, sessions actives, permissions système et accès aux dossiers ne sont pas restaurés. Vérifiez les hôtes et autorisez les dossiers sur le nouvel appareil. Les anciennes versions ne lisent pas le nouveau format complet.

Les sauvegardes Android excluent aussi les modèles de prompts et leurs brouillons, les modèles téléchargés, les réglages de l'hôte vocal, les identifiants cloud de VPN Setup et les caches de Chat ou d'exécutions de prompts. Configurez-les à nouveau sur un autre téléphone ; une sauvegarde ne déplace ni ne supprime les planifications déjà installées sur un serveur.

Les réglages du mode connexion lente et de l’USB HID restent sur l’appareil d’origine et sont exclus des sauvegardes Android.

## Sessions actives

Lorsque des sessions tournent, **Sessions actives** affiche leur nombre et ouvre la grille. Sur Android, une notification persistante liste aussi les hôtes et ouvre les commandes de connexion.

Revenir à l'écran d'accueil ne déconnecte pas les sessions SSH actives ; fermer des volets ou terminer l'activité de terminal les déconnecte.

## Premiers réglages utiles

Ouvrez **Settings** depuis l'écran d'accueil (il dispose de sa propre page) :

- Décidez si toucher le terminal ouvre le clavier. Les valeurs par défaut sont opposées : sur Android, seul le bouton ⌨ l'affiche ; sur iOS, un toucher l'ouvre.
- Réglez la **taille du texte**, la **police**, la **palette de couleurs** et la taille de l'**historique** du terminal, puis choisissez un **thème** pour l'app (Système, Clair ou Sombre).
- Activez **Alertes d'agents** si vous lancez de longues tâches en arrière-plan (Claude Code, Codex, scripts shell) et souhaitez être averti quand l'agent attend votre intervention. Le guide **Terminal** explique comment les agents signalent leur état.
- Sur Android, **Maintenir les sessions en arrière-plan** est activé par défaut : shells et agents continuent après avoir balayé l'app pour la fermer.
- Les deux plateformes ont un interrupteur d'analyse anonyme de l'utilisation dans les réglages. Le désactiver arrête la collecte de nouveaux événements.
- Sur iOS, **Dictée et suggestions** est activé par défaut. Désactivez-le et ouvrez un nouveau volet si vous préférez une saisie directe sans dictée ni correction automatique.
- Les notifications distantes, alertes de fin de commande et lectures distantes du presse-papiers sont des options indépendantes à activer. N'activez que les actions distantes souhaitées.
- Sur Android, **Assistant vocal**, **Modèles de prompts** et **Navigateur intégré** sont facultatifs et désactivés par défaut. La voix a sa propre page de réglages ; les deux autres se trouvent sous **Général**.

## Assistant vocal sur Android

L'assistant vocal est expérimental et désactivé par défaut. Il peut utiliser Gemma 4 sur un téléphone 64 bits compatible ou un service vocal sur votre propre serveur SSH Linux.

1. Ouvrez **Réglages → Assistant vocal** et activez l'assistant.
2. Pour traiter la parole localement, activez **Utiliser Gemma sur ce téléphone (sans serveur vocal)**, choisissez un modèle proposé et touchez **Télécharger**. Vous pouvez aussi choisir un hôte vocal Linux enregistré et suivre la configuration du service ; il nécessite Python 3.11–3.13, des services utilisateur systemd et plusieurs GB d'espace libre.
3. Lancez une conversation vocale pour le terminal à contrôler. Choisissez **Messages** pour enregistrer, vérifier et envoyer, ou **En direct** pour converser les mains libres avec des réponses parlées. Une adresse personnalisée de serveur vocal utilise le mode En direct.
4. Vérifiez les commandes proposées avant de les confirmer. Gemma peut effectuer une courte liste de vérifications en lecture seule sans confirmation ; les autres commandes et les prompts envoyés à Claude Code ou Codex nécessitent votre confirmation ou **Envoyer**.

Une fois le terminal connecté, demandez à Gemma de lire à voix haute le résultat affiché sans rien saisir dans le volet. Vous pouvez aussi retrouver une session ou un socket tmux en prononçant une partie de son nom.

Gemma peut lire une autre session tmux ou votre brouillon. Si la touche Entrée reste en attente, vérifiez le texte et la destination avant de toucher **Vérifier et envoyer** dans la minute. Après cinq minutes d’inactivité, le rechargement de Gemma peut prendre un instant.

Les modèles pour téléphone téléchargent environ 2.6–3.7 GB depuis Hugging Face uniquement après avoir touché Télécharger. Les téléchargements sur connexion limitée nécessitent une confirmation ; un téléchargement commencé en Wi-Fi se met en pause si la connexion devient limitée. Avec Gemma, la parole reste sur le téléphone ; l'option serveur transmet l'audio à votre service vocal configuré. L'autorisation du microphone est demandée lors de l'utilisation d'une fonction vocale. Si une voix de synthèse hors ligne manque, l'app propose de la télécharger via le moteur vocal du téléphone.

Si une autre app prend le contrôle de l'audio ou qu'un casque envoie Arrêter, la conversation se met en pause en conservant mode et contexte. Utilisez **Continuer la conversation** sur la page Voix ou la notification, ou appuyez sur Lecture au casque. Une pause due à l'audio d'une autre app se termine lorsque cet audio s'arrête.

## iOS — Assistant vocal

Ouvrez **Assistant vocal** depuis l’accueil ou un terminal. Choisissez un service vocal SSH existant ou **Sur cet appareil**. Les réponses locales nécessitent iOS 26 ou ultérieur, Apple Intelligence activé, une langue prise en charge et les modèles téléchargés. L’action Siri **Interroger l’assistant hors ligne** répond aux questions isolées.

Écrivez ou dictez, puis relisez avant l’envoi. Le partage du terminal est facultatif et en lecture seule. Les réponses locales peuvent tenir compte de six échanges complets au maximum.

Dans les versions proposant **Afficher la sortie du terminal**, utilisez **Lire à voix haute** pour écouter l’écran partagé sans Apple Intelligence. Rouvrez l’assistant après reconnexion.

## Modèles de prompts sur Android

Les modèles de prompts sont expérimentaux et désactivés par défaut. Ils planifient des exécutions Claude Code ou Codex en lecture seule sur votre propre serveur. Celui-ci nécessite Python 3.8 ou ultérieur, cron et un agent de programmation connecté à son compte.

1. Activez **Réglages → Général → Modèles de prompts**.
2. Ouvrez **Prompts** sur l'accueil ou l'entrée des modèles de prompts dans le menu d'un serveur enregistré.
3. Créez un modèle avec un prompt, un serveur, un dossier de projet et Claude Code ou Codex. Choisissez un fuseau horaire et planifiez les exécutions chaque jour, en semaine, certains jours ou toutes les 1–12 heures.
4. Enregistrez le modèle, puis connectez-vous à son serveur pour le synchroniser. Mobile SSH installe un petit utilitaire et une entrée crontab ; les planifications s'exécutent sur le serveur même lorsque le téléphone est déconnecté.
5. Consultez la sortie et l'état de chaque exécution, ou choisissez **Exécuter maintenant**, **Pause** ou **Supprimer du serveur**.

Les modèles et leurs brouillons sont chiffrés sur le téléphone et exclus des sauvegardes. Un modèle Gemma téléchargé peut aider à rédiger et réviser un prompt. Désactiver la fonction masque ses commandes et arrête la synchronisation côté téléphone ; cela n'arrête ni ne supprime les planifications déjà installées sur un serveur. Mettez-les d'abord en pause ou supprimez-les dans Modèles de prompts.

## Plugins

Les plugins étendent Mobile SSH avec des flux de travail supplémentaires. Ouvrez **Plugins** depuis l'écran d'accueil pour :

- Parcourez le catalogue par catégorie et recherchez des plugins. Sur Android, séparez les termes par des espaces. Chaque terme doit correspondre au plugin, par exemple l’un à son nom et l’autre à sa catégorie.
- Installer ceux que vous voulez — chaque plugin est téléchargé à la demande et vérifié par somme de contrôle SHA-256 dans le stockage privé de l'app.
- Exécuter les plugins installés depuis le même écran.

Les plugins sont récupérés depuis un catalogue public par défaut. Si vous maintenez le vôtre, vous pouvez pointer Mobile SSH vers une source de catalogue personnalisée ou privée. N'installez que des plugins provenant de sources de confiance.

Sur Android, les extensions du catalogue affichent **Mettre à jour vers** lorsqu'une version plus récente est disponible. Les mises à jour utilisent le catalogue d'origine, conservent réglages et données et demandent une approbation si des accès supplémentaires sont nécessaires. Elles ne reviennent pas à une version antérieure.

iOS vérifie la compatibilité des extensions avant installation ou mise à jour. VPN Setup ne peut pas créer de serveur cloud sur iOS.

## Langues

Mobile SSH suit la langue système par défaut. Les deux apps proposent vingt langues : arabe, arabe égyptien, bengali, chinois simplifié et traditionnel, anglais, français, allemand, hindi, indonésien, japonais, marathi, pidgin nigérian, portugais, russe, espagnol, tamoul, télougou, turc et ourdou.

Si vous voulez l'app dans une autre langue que celle du téléphone, **Settings → Language** propose un sélecteur avec une option « System default ». Vous pouvez aussi toujours en changer dans **Settings → System → Languages** d'Android ou dans **Settings → General → Language & Region** sur iOS.

## Note de sécurité

Connectez-vous uniquement à des serveurs fiables. Les données restent sur l'appareil sauf export ou partage ; Mobile SSH n'a ni coffre cloud ni synchronisation automatique. Protégez appareil et sauvegardes, vérifiez les empreintes inconnues et examinez les changements de clé avant reconnexion.
