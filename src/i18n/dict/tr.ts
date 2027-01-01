import type { Dict } from "../types";

export const tr: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Dil",
    languageSwitcher: "Dili değiştir"
  },
  nav: {
    blog: "Blog",
    home: "Ana sayfa",
    features: "Özellikler",
    docs: "Belgeler",
    compare: "Karşılaştır",
    about: "Hakkında",
    privacy: "Gizlilik"
  },
  footer: {
    discordCommunity: "Discord'daki Mobile SSH topluluğu",
    beta: "Beta testi",
    tagline: "Android ve iOS cihazlar için odaklanmış SSH, SFTP ve terminal akışları.",
    documentation: "Belgeler",
    comparison: "Karşılaştırma",
    privacy: "Gizlilik",
    contact: "İletişim",
    feedback: "Geri Bildirim"
  },
  home: {
    metaTitle: "Mobile SSH — Android ve iOS için SSH istemcisi",
    metaDescription:
      "Android ve iOS’ta SSH oturumlarını yönetin, tmux etiketlerini paylaşın ve SFTP ile dosya aktarın. Android’de mesajları sıraya alın veya iPhone’da Siri ile asistanı açın.",
    eyebrow: "Android ve iOS için SSH istemcisi",
    h1: "Mobile SSH",
    intro:
      "Sunucuları SSH, SFTP ve VNC ile yönetin. Android ve iOS’ta tmux oturumlarını etikete göre bulun. Android’de Claude Code veya Codex için mesajları sıraya alın. iPhone’da Siri’den sesli asistanı açmasını isteyin.",
    versionLine: "{count} dil · Android kaynak sürümü {version} · iOS {iosVersion} · Özel TestFlight betası",
    ctaDocs: "Belgeleri oku",
    ctaPlay: "Google Play'den indirin",
    ctaIos: "iOS betasını TestFlight'tan edinin",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone ve iPad",
    advantagesHead: "Neden Mobile SSH",
    advantagesIntro: "Mobil SSH istemcilerinin tipik olarak takıldığı noktalar düşünülerek tasarlandı.",
    advantages: [
      { title: "Pro seviyesi yok, reklam yok", text: "Tüm özellikler aynı uygulamada. Temel akışları bir Pro yükseltmesinin ardına saklayan bir paywall yok, terminalde reklam afişi yok." },
      { title: "Kimlik bilgileri cihazınızda", text: "Kaydedilen sunucular ve kimlik bilgileri cihazınızda kalır. Mobile SSH hesap veya bulut kasası gerektirmez; bağlandığınız sunucular ve bulut hesapları size ait olmaya devam eder." },
      { title: "Kayıtlı sunucular, arayarak bağlan", text: "Sunucuyu bir kez ekleyin, arayın ve dokunarak bağlanın — anahtar, port ve tüneller birlikte gelir." },
      { title: "Ajan uyarıları ve tek dokunuşla yanıt", text: "Claude Code, Codex veya başka bir ajanın size ihtiyaç duyduğu anı öğrenin: bölme kehribar rengine döner, araç çubuğundaki bir rozet kaç ajanın beklediğini sayar ve Ajanlar listesi istemi tek dokunuşla yanıtlar — terminale hiçbir şey yazmadan." },
      { title: "Klavyenin üstünde terminal tuşları", text: "On üç tuşluk bir satır — ESC, TAB, CTRL, yön tuşları, Home, End, PgUp, PgDn — kaydırmak yerine ikinci bir satıra sarar; böylece hiçbir şey ekran dışında kalmaz. Hazır bir tuş paletinden F1–F12, Ctrl kombinasyonları veya kendi kaçış dizilerinizi ekleyin." },
      { title: "Komut yazmadan port yönlendirme", text: "Tüneller sunucu profiline bağlıdır ve bağlandığınız anda otomatik olarak yükselir." },
      { title: "Kilit ve ağ değişimine dayanıklı", text: "Kaydedilen bir sunucuya birden çok adres verin — bir ev LAN IP'si ve bir VPN IP'si — Mobile SSH hangisi yanıt verirse ona bağlanır, en son çalışan adresi önce dener ve ağ değiştiği anda yeniden bağlanır. Android'de bir ön plan servisi ve wake lock'lar, ekran kapalıyken oturumları canlı tutar; iOS'ta otomatik yeniden bağlanma ve tmux otomatik ekleme sizi kaldığınız yere geri getirir." },
      { title: "Eternal Terminal", text: "İsteğe bağlı ET aktarımı, uzak kabuğu ağ kesintileri, uyku modu ve IP değişiklikleri boyunca canlı tutar. Ana bilgisayarda etserver yok mu? Mobile SSH, SSH üzerinden onu sizin için kurabilir." },
      { title: "Eklentilerle genişletin", text: "Yeni iş akışları eklemek için genel bir katalogu gözden geçirin ve eklentileri istek üzerine kurun. Her eklenti indirilir ve uygulamaya özel depolamaya SHA-256 ile doğrulanarak kaydedilir." }
    ],
    sectionAHead: "Mobilde SSH çalışması için tasarlandı",
    sectionAIntro:
      "Mobile SSH yaygın yönetim yolunu kısaltır: sunucuyu kaydet, bağlan, oturumları canlı tut, gerektiğinde dosya taşı ve hızlıca etkin terminallere geri dön.",
    features: [
      { title: "SSH terminali", text: "24-bit gerçek renk, italik, terminal içi arama, OSC 133 kabuk entegrasyonu ve sıkıştırarak metin boyutlandırmayla xterm-256color terminali — ayrıca Android ve iOS'ta yapılandırılabilir yazı tipi ve renk şeması ile Nerd Font powerline/simge glifleri." },
      { title: "Doğrudan bağlantılar (Android)", text: "USB/UART veya eşleştirilmiş bir Bluetooth Classic cihazıyla konsola bağlanın ya da USB HID raporlarını inceleyin. Telnet’i yalnızca güvendiğiniz ağlarda kullanın. Tüm seçenekler başlangıçta kapalıdır." },
      { title: "Çoklu oturum ızgarası", text: "Yeniden boyutlandırılabilir ızgarada sekiz SSH oturumuna kadar — odaklanmak için bölmeye dokun, tam ekran için çift dokun, metni boyutlandırmak için sıkıştır." },
      { title: "Tıklanabilir bağlantılar", text: "Terminaldeki URL'ler altı çizili olur ve bir dokunuşla tarayıcıda açılır — kopyalamaya veya uygulama değiştirmeye gerek kalmaz." },
      { title: "Sunucu klasörleri ve adları", text: "Kaydedilen sunucuları daraltılabilir gruplara düzenle ve bir sunucuya adresi yerine görünecek bir ad ver. Bir ad belirsiz kalacak olduğunda adres yeniden görünür; böylece satırlar birbirine karışmaz." },
      { title: "Ajan uyarıları", text: "Ajanlar kendilerini terminal üzerinden bildirir; böylece uygulama hangisinin ne yüzünden takıldığını bilir. Ajanlar listesinden tek dokunuşla yanıtla; uyarılar üst üste birikmek yerine birbirinin yerini alır ve birine dokunmak zili çalan bölmeyi açar." },
      { title: "Özel anahtarlar", text: "Parola veya özel anahtar kullanın; cihazda Ed25519/ECDSA, Android'de ayrıca RSA üretin. Android USB/NFC FIDO2 ve sunucu başına SSH ajan yönlendirmesini destekler." },
      { title: "SFTP aktarımı", text: "Yerel ve uzak dosyalara göz atın, aktarımları kuyruğa alın, yeniden adlandırın, silin ve izinleri inceleyin. Android'de başarısız aktarımları sürdürün, yeniden deneyin veya baştan başlatın; yüklemeleri terminal başlığından izleyin." },
      { title: "Port yönlendirme", text: "Yerel tünel tanımlarını sunucu profiliyle kaydet; bağlandığında otomatik olarak açılırlar — yeni bir ağda yeniden bağlandıktan sonra bile, elle yeniden kurmana gerek kalmadan." },
      { title: "Yeniden bağlanma akışı", text: "Ağ değiştirdiğinde oturumlar ölü rotanın zaman aşımına uğramasını beklemeden hemen yeniden bağlanır; bekleme süresindeki bir oturum da kullanılabilir bir ağ belirir belirmez uyanır. iOS'ta sessizce yanıt vermeyi bırakmış bir sunucu fark edilir ve yeniden bağlanılır." },
      { title: "Yedekleme ve geri yükleme", text: "Sunucu, kimlik bilgisi ve ayarları isteğe bağlı parola şifrelemesi ve Birleştir/Değiştir önizlemesiyle yedekleyin. Her iki platform da VPN profillerini yedekler. Güncel iki platform ortak biçim kullanır ve desteklenen özel ayarları korur." },
      { title: "Eternal Terminal", text: "Ağ kesintileri, uyku modu ve IP değişikliklerine dayanan oturumlar için Eternal Terminal (ET) üzerinden bağlanın — isteğe bağlı olarak SSH üzerinden otomatik etserver kurulumuyla." },
      { title: "Çoğullayıcı yöneticileri", text: "İki platformun tmux, herdr ve Zellij yöneticileriyle oturumlara bağlanın, yeniden adlandırın, oluşturun, bölün, yakınlaştırın veya sonlandırın. Ortak çoklayıcı düğmesi mevcut yöneticileri açar; sunucu profili bağlanınca eklenecek oturumu seçer." },
      { title: "Eklentiler", text: "Sağlama toplamları doğrulanan eklentilere göz atın ve yükleyin. Android'de ayarları ve verileri koruyarak özgün kataloglarından güncelleyin; yönlendirmeli kurulum değişikliklerini onaylamadan önce inceleyin." },
      {
        "title": "Sunucu kimliği ve atlama sunucuları",
        "text": "İki platformda kayıtlı bastionlarla erişin. SSH sunucu kimlikleri kimlik doğrulamadan önce denetlenir. Her iki platform da varsayılan olarak yeni, sertifikasız sunucu anahtarlarına otomatik güvenir, onay gerektiren bir ayar sunar ve değişen anahtarları reddeder."
      },
      {
        "title": "Uzak masaüstleri",
        "text": "Android/iOS'ta SSH üzerinden VNC açın; dokunma, klavye, pano ve sunucu destekliyorsa uzak ekran boyutlandırma kullanın."
      },
      {
        "title": "VPN ve proxy istemcileri",
        "text": "Android ve iOS üzerinde ana ekrandan SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks ve OpenVPN profillerini yönetin. Android ayrıca Hızlı Ayarlar kutucuğu ve kendi WireGuard sunucunuz için VPN Setup eklentisi sunar."
      },
      {
        "title": "Android'de kodlama ajanı Sohbeti",
        "text": "Biçimlendirilmiş yanıtlar, kopyalanabilir kod ve eklerle mevcut bir Claude Code veya Codex konuşmasını okuyup yanıtlayın. Sohbet, terminal taslağını paylaşır ve ajanı asla başlatmaz veya yeniden başlatmaz. Ajan çalışırken sonraki mesajları sıraya alın."
      },
      {
        "title": "Zamanlanmış istem şablonları",
        "text": "Android'de deneyseldir ve varsayılan olarak kapalıdır: sunucunuzda salt okunur Claude Code veya Codex işleri zamanlayın. Sonuçları inceleyin, hemen çalıştırın, duraklatın veya sunucu zamanlamasını kaldırın."
      },
      {
        "title": "Ses kullanımında seçim sizin",
        "text": "Android’de Gemma 4, desteklenen iPhone’larda Apple Intelligence kullanın. Her iki uygulama da kendi SSH sunucunuzdaki ses hizmetine bağlanabilir."
      }
    ],
    multiHead: "Tek ekran, birkaç canlı kabuk",
    multiP1:
      "Terminal görünümü ızgarada birden çok etkin SSH oturumunu tutabilir. Yazmak için bir bölmeyi seç, terminal denetimleri için ek tuş satırını kullan, metin boyutunu sıkıştırarak ayarla ve tam ekran odaklanmak için bir bölmeye çift dokun.",
    multiP2:
      "Ana ekran «neye geri dönebilirim?» sorusunu yanıtlar — şu anda canlı olan bağlantılar ve kayıtlı sunucularında seni bekleyen tmux oturumları; saklanan bir anlık görüntüden yeniden oluşturuldukları için hiç ağ olmadan bile görünürler.",
    multiAlt:
      "Bir telefonda Mobile SSH, yan yana iki canlı SSH terminal oturumunu bölünmüş görünümde gösteriyor.",
    sftpHead: "Terminal yetmediğinde SFTP",
    sftpBody:
      "Yerel ve uzak klasörleri gezin, aktarımları sıraya alın, her tmux oturumunun dizinini hatırlayın ve uzak dosyaları başka uygulamada açın. İki platform terminale paylaşılan dosyaları kabul eder; iOS Dosyalar'dan seçilen klasörü hatırlar.",
    sftpCtaGuide: "Dosya aktarımı kılavuzu",
    sftpCtaAll: "Tüm özellikler",
    sftpAlt: "Bir telefonda Mobile SSH dosya aktarımı ekranı; yerel ve uzak bölmelerle.",
    galleryHead: "Gerçek bir cihazda gör",
    galleryIntro:
      "Android telefonlardan ve iPhone'lardan ekran görüntüleri — sunucu eklemek, terminallerde çalışmak, birden çok oturum yürütmek ve SFTP ile dosya taşımak için kullanacağın aynı ekranlar.",
    carouselPrev: "Önceki ekran görüntüsü",
    carouselNext: "Sonraki ekran görüntüsü",
    carouselDot: "{n}. konuma git",
    videoHead: "Çalışırken görün",
    videoIntro: "Her iki platformda kısa demolar. Android: nereye geri dönebileceğinizi gösteren ana ekran, yalnızca o sunucuda bulunanları gösteren oturum araç çubuğu, bir dosyayı doğrudan komut istemine gönderme ve tmux, herdr ile Zellij yöneticileri. iOS: doğrudan canlı bir terminalde açılış ve geri döndüğünüz ana ekran.",
    videoAlt: "Android demosu: sürdürülecek tmux oturumlarını listeleyen ana ekran, oturum araç çubuğu, komut istemine dosya ekleme ve tmux, herdr ile Zellij oturum yöneticileri",
    videoIosAlt: "iOS demosu: Mobile SSH uygulamasını açıp doğrudan canlı bir SSH terminal oturumuna girme ve ana ekrana dönme; tmux yöneticisi, Ayarlar ve uygulamanın diğer ekranları da görünüyor",
    muxHead: "Her oturum yöneticisi için bir video",
    muxIntro:
      "Genel demolar tmux, herdr ve Zellij'i tanıtır. Bu uzun kayıtlar iki platformda canlı sunucuyla oturum, pencere, sekme ve bölme kontrollerini gösterir.",
    muxItems: [
        {
          text: "Ana ekrandan doğrudan oturumlara, pencerelere ve bölmelere. Bir oturum zille işaretli, çünkü orada bir şey yanıt bekliyor. Bir pencereye bağlanın, çalışan terminal onu izlesin; pencere oluşturup adlandırın — hiçbir noktada önek kısayolu yazmadan.",
          androidAlt: "tmux yöneticisinin Android demosu: ana ekrandaki önbelleğe alınmış oturum listesi, ardından oturumlar, pencereler ve bölmeler, terminalin izlediği bir pencereye bağlanma ve adlandırılmış bir pencere oluşturma.",
          iosAlt: "tmux yöneticisinin iOS demosu: yaşlarıyla birlikte tmux oturumları ve girdi bekleyenin üzerindeki zil, ardından pencereler ve bölmeler; her satırda Aç, Yeniden adlandır ve Sonlandır."
        },
        {
          text: "Gerçek ajan durumu taşıyan çalışma alanları, sekmeler ve bölmeler — biri çalışıyor, biri engellenmiş ve bir insanı bekliyor. Engellenmiş olanı önizleyin, telefondan yanıtlayın ve herdr'ın onu önce çalışıyor, sonra bitti olarak yeniden sınıflandırmasını izleyin.",
          androidAlt: "herdr yöneticisinin Android demosu: ajan durumuyla etiketlenmiş oturumlar ve çalışma alanları, needs you olarak işaretlenmiş bir ajan, telefondan yanıtlanması ve yeni bir çalışma alanının oluşturulup yeniden adlandırılması.",
          iosAlt: "herdr yöneticisinin iOS demosu: ajan durumu taşıyan çalışma alanları ve yazılan girdiyi Enter ile birlikte engellenmiş bir ajana gönderen bir yanıt sayfası."
        },
        {
          text: "Yaşlarıyla birlikte oturumlar, ardından sekmeler ve bölmeler. Bir bölmenin çıktısını bağlanmadan önizleyin, adlandırılmış bir sekme ekleyin, önemli olanı öne getirin ve bağlanın — komut isteminde hiçbir şey yazmadan.",
          androidAlt: "Zellij yöneticisinin Android demosu: yaşlarıyla oturumlar, sekmeler ve bölmeler, bir bölmenin çıktısının önizlenmesi, adlandırılmış bir sekme oluşturulması ve bir oturuma bağlanılması.",
          iosAlt: "Zellij yöneticisinin iOS demosu: bağlanma, yeniden adlandırma, sonlandırma ve silme eylemleri olan bir oturum, sekmeleri ve önizleme ile her iki bölme yönünü sunan bir bölme."
        }
    ],
    demoHead: "Android'de çekilmiş üç demo daha",
    demoIntro:
      "Bunların henüz iOS çekimi yok. Yukarıdaki demolarla aynı canlı sunucu: uygulamadan çıkınca hayatta kalan bir oturum, telefona yazılmak yerine telefonda oluşturulan bir anahtar ve sunuculardan, onları zihninizde nasıl grupluyorsanız öyle gruplanmış bir liste.",
    demoItems: [
      {
        title: "Oturum uygulamadan uzun yaşar",
        text: "Android bağlantıyı ön plan hizmetinde tutar; kalıcı bildirim sunucuyu belirtir ve Tümünü kes sunar. Günlük akarken çıkıp çalışan oturuma dönün. iOS kısa arka plan süresinden sonra yeniden bağlanıp çoklayıcınıza eklenir.",
        androidAlt:
          "Arka planda çalışmayı sürdüren bir oturumun Android demosu: terminale canlı akan bir HTTP günlüğü, bildirim izni istemi, bağlı sunucunun adını yazan ve «Tümünün bağlantısını kes» sunan süregelen bildirim, ardından ana ekrana geçiş ve hâlâ akmakta olan aynı akışa dönüş."
      },
      {
        title: "Anahtarlar burada oluşturulur, yazılmaz",
        text: "Telefonda bir Ed25519 anahtarı oluşturun: bir etiket, bir kullanıcı adı ve isteğe bağlı bir parola. Ardından gelen sayfa, bir sunucunun authorized_keys dosyasına eklenecek genel yarıyı gösterir ve iki yarıdan da paylaşabilir ya da kaydedebilir.",
        androidAlt:
          "Anahtar oluşturmanın Android demosu: bir etiket, bir kullanıcı adı, Ed25519 anahtar türü ve bir parola içeren «SSH Anahtarı Oluştur» iletişim kutusu, ardından anahtarı paylaşmayı veya kaydetmeyi sunan genel anahtar sayfası."
      },
      {
        title: "Sunucular, adını sizin verdiğiniz klasörlerde yaşar",
        text: "Kaydedilen sunucuları klasörlerde gruplayın ve kullanmadıklarınızı daraltın. Aynı çekim terminalde biter: bir komutun yazdırdığı URL, elle seçilecek bir şey olmak yerine altı çizili ve dokunulabilirdir.",
        androidAlt:
          "Sunucu klasörlerinin Android demosu: adlandırılmış, açılıp daraltılabilen klasörlerde gruplanmış kayıtlı sunucular, ardından komut çıktısındaki URL'lerin altının çizili olduğu ve dokunulabildiği bir terminal."
      }
    ],
    graphicsHead: "Terminalin içinde, hareketli bir grafik",
    graphicsBody:
      "Kitty grafik protokolü üzerinden akıtılan ve uygulamanın dosyanın kendi kare zamanlamasıyla çözdüğü 36 karelik bir GIF — dışarıdan kare kare ilerletilmiyor. Ardından bir terminalin sınandığı kaçış dizileri: OSC 8 yapı numaralarını ve pano adlarını dokunulabilir şeylere çevirir, OSC 52 uzaktaki makinenin telefonunuzun panosuna yazmasına izin verir, OSC 777 ise gerçek bir Android bildirimi yükseltir.",
    graphicsAlt:
      "Kitty grafik protokolü üzerinden terminale akıtılan hareketli bir gecikme grafiğinin Android demosu; ardından OSC 8 bağlantıları, OSC 52 ile pano yazımı ve bir OSC 777 bildirimi.",
    lightboxClose: "Kapat",
    lightboxPrev: "Önceki",
    lightboxNext: "Sonraki",
    galleryAlts: [
      "Bir Android telefonda Mobile SSH ana ekranı; Etkin Oturumlar başlığı ve kaldığı yerden devam edilebilecek kayıtlı sunucuların listesi, Sunucular, Kimlik Bilgileri, Ayarlar, Hakkında ve Eklentiler düğmelerinin üzerinde.",
      "Bir telefonda Sunucu Ekle iletişim kutusu; sunucu adı, ana bilgisayar ve port, ek adresler, kimlik bilgileri, özel anahtar ve port yönlendirme alanlarıyla.",
      "Bir telefonda tek oturumlu SSH terminali; oturum araç çubuğunun altında bir kodlama ajanının yaması ve geçen test koşusu görünüyor.",
      "Bir telefonda yan yana iki SSH oturumu bölünmüş görünümde.",
      "Bir telefonda ızgarada dört SSH oturumu; her biri farklı bir sunucuda, etkin bölme vurgulu.",
      "Bir telefonda SFTP dosya aktarımı ekranı; Telefonum ve Uzak Sunucu bölmeleri.",
      "Bir telefonda Hakkında iletişim kutusu; sürüm, yazar, lisans ve web sitesi alanları.",
      "Telefonda etiket, kullanıcı, anahtar türü ve parola alanlarını içeren SSH Anahtarı Oluştur iletişim kutusu.",
      "Telefonda oluşturulan anahtarı kopyalama, paylaşma ve kaydetme seçenekleriyle gösteren Genel Anahtar iletişim kutusu.",
      "Kaydedilen sunucuların daraltılabilir İş ve Kişisel klasör gruplarında düzenlendiğini gösteren Kaydedilen Sunucular ekranı.",
      "Bir telefonda SSH terminali; https:// URL'leri dokunulabilir tıklanabilir bağlantılar olarak altı çizili şekilde görünüyor.",
      "Bir Android telefonda Zellij yöneticisi; oturumları, sekmeleri ve bölmeleri bağlan, yeniden adlandır, sonlandır ve odaklan düğmeleriyle listeliyor.",
      "Bir telefonda tmux yöneticisi; tmux oturumlarını, pencerelerini ve bölmelerini listeliyor, bağlan, yeniden adlandır ve geçiş yap düğmeleriyle.",
      "Bir telefonda Eklentiler ekranı; Tailscale, WireGuard ve Claude Code CLI içeren, kurulabilir bir eklenti kataloğu gösteriyor.",
      "Bir telefonda AI Chat eklentisi; uzak sunucuda SSH üzerinden çalışan yerel bir llama3.2 modelinden gelen yanıtı akıtıyor.",
      "Bir telefonda Sunucu Ekle iletişim kutusu; oturumların ağ kopmalarına dayanması için aktarım Eternal Terminal olarak ayarlanmış."
    ],
    galleryIosAlts: [
      "Bir iPhone'da Mobile SSH bağlantı formu; sunucu, kimlik doğrulama, klasör ve aktarım alanlarıyla.",
      "Bir iPhone'da Kaydedilen Sunucular; sunucu aramasıyla Production ve Staging gruplarına düzenlenmiş.",
      "Bir iPhone'da canlı SSH terminali; tmux durum çubuğu ve en altta ek tuş satırıyla.",
      "Bir iPhone'da ızgarada alt alta iki SSH oturumu; dokunarak odaklanılan bölmelerle.",
      "Bir iPhone'da Dosya Aktarımı; Telefonum ve Uzak Sunucu bölmeleri ve tamamlanmış bir aktarım günlüğüyle.",
      "Bir iPhone'da anahtarla kimlik doğrulama; cihazda oluşturulmuş bir Ed25519 anahtarı ve kopyalanabilir genel anahtarla.",
      "Bir iPhone'da tmux yöneticisi; oturumları ve pencereleri aç, yeniden adlandır ve sonlandır eylemleriyle listeliyor — girdi bekleyen bir ajanı zil simgesi işaretliyor.",
      "Bir iPhone'da bir tmux penceresine bağlı SSH terminali; uzak bir düzenleyicide kod gösteriyor.",
      "Bir iPhone'da Eklentiler kataloğu; kurulmaya hazır Tailscale, WireGuard, Claude Code CLI, VS Code ve AI Chat ile.",
      "Bir iPhone'da bağlantı formu; oturumların ağ kopmalarına dayanması için aktarım Eternal Terminal olarak ayarlanmış.",
      "Bir iPhone'da ajan uyarısı ayarları; titreşim, ses ve yalnızca kulaklık anahtarlarıyla.",
      "Bir iPhone'da Mobile SSH ana ekranı; Etkin Oturumlar başlığı ve canlı bir oturuma dönmek için bir Devam satırı, altında Sunucular, Kimlik Bilgileri, Günlükler, Ayarlar, Hakkında ve Eklentiler kutucukları."
    ],
    compareHead: "Mobil SSH istemcilerini karşılaştırın",
    compareIntro:
      "SSH istemcilerini, yerel kabukları ve kodlama ajanı uygulamalarını karşılaştırın. Donanımınızın hangi bağlantıları desteklediğini, ajanın nerede çalıştığını ve hangi özelliklerin abonelik gerektirdiğini görün.",
    compareGuideTitle: "Karşılaştırma kılavuzu",
    compareGuideText: "Mobile SSH’yi Termius, ConnectBot, ServerBox, Blink Shell ve Termux ile karşılaştırın. Telefonda seri port terminallerini ve kodlama ajanlarını inceleyin.",
    privacyTitle: "Gizlilik politikası",
    privacyText: "Hangi bağlantı verilerinin yerel kaldığını ve sunucularına ne gönderildiğini incele.",
    vpnHead: "Kendi bulut hesabınızda bir VPN",
    vpnBody: "Uyumlu bir Android derlemesinde VPN Setup eklentisi bir bulut sunucusu oluşturabilir, wg-easy kurabilir ve bir WireGuard istemcisini içe aktarabilir ya da mevcut bir genel sunucuyu kullanabilir. Her değişikliği telefonunuzda inceleyin. Kaynaklar ve işletim maliyetleri kendi bulut hesabınıza aittir.",
    vpnAlt: "Bulut kurulumu ve istemci yönetimi demo ekranlarını, ardından ağ çizimlerini ve şifreli DNS hakkında bir açıklamayı gösteren Mobile SSH VPN tanıtım videosu",
    vpnTranscriptLabel: "Sahne açıklamasını okuyun",
    vpnTranscript: "Video, bulut sağlayıcısı seçimini, bir Hetzner dağıtımının incelenmesini, WireGuard profillerinin yönetimini ve kayıtlı sunucuların açılmasını gösterir. Ağ çizimleri, cihazları birleştiren bir VPN ağ geçidini, WireGuard tünellerini ve SSH bağlantılarını gösterir. DNS sahnesi, şifreli DNS’nin ayrı kurulum gerektirdiğini ve bir çözümleyicinin sorguları görebildiğini belirtir. Bunlar açıklayıcı örneklerdir; VPN oluşturmanın her özel ağı otomatik olarak bağlayacağına dair bir garanti değildir. Kapanış mesajı: sizin bulutunuz, sizin VPN’iniz.",
    vpnCtaGuide: "VPN'inizi kurun",
    vpnCtaProviders: "Bir bulut sağlayıcısı seçin",
    carHead: "Geliştirme bilgisayarınız, yolcu koltuğundan",
    carAlt: "Telefonda Gemma çalışırken bir yolcunun VPN ağ geçidi üzerinden evdeki geliştirme bilgisayarına eriştiğini gösteren animasyon",
    carTranscript: "Bir araç baz istasyonları arasında ilerlerken telefon, VPN ağ geçidi üzerinden evdeki geliştirme bilgisayarına bağlanır. Telefonda yüklü bir Gemma 4 modeli gösterilir. Sinyal kesildiğinde animasyon, VPN yeniden bağlanırken yerel çıkarımı gösterir; bağlantıyla birlikte uzaktan erişim de geri gelir. IP adresleri örnektir. Bu bir canlandırmadır; canlı VPN veya model testi değildir.",
    featuresPromoHead: "Araçlarınız, tek uygulamada",
    featuresPromoAlt: "Android’de Mobile SSH: terminal ızgaraları, kodlama ajanı Sohbeti, SFTP, Git farkları, oturum yöneticileri ve kayıtlı sunucular",
    featuresPromoTranscript: "Android ekranları birden çok SSH terminalini, kodlama ajanı Sohbetini, SFTP’de yerel ve uzak dosyaları, bir Git farkını, oturum yöneticilerini ve klasörlerde kayıtlı sunucuları gösterir. Kapanış ekranı Mobile SSH web sitesine bağlantı verir.",
    everydayHead: "Araçlarınız, nerede olursanız olun",
    everydayAlt: "Uçakta, otobüste, hareket hâlindeyken, toplantıda ve sırada beklerken Mobile SSH kullanımını gösteren günlük yaşam animasyonları",
    everydayTranscript: "Canlandırılan sahnelerde uçuş sırasında telefonda yerel olarak çalışan Gemma, ardından Wi-Fi ve VPN üzerinden evdeki bilgisayara erişim gösterilir. Diğer sahneler otobüs yolculuğunu terminal oturumlarıyla, yol üzerindeki bir molayı tmux yöneticisiyle, toplantıyı bir Git farkıyla ve sırada beklemeyi kayıtlı sunucularla eşleştirir. Bunlar canlandırılmış iş akışlarıdır; canlı bağlantı veya model testleri değildir."
  },
  features: {
    metaTitle: "Özellikler | Mobile SSH",
    metaDescription:
      "SSH, uzak Git araçları, SFTP, VNC, VPN istemcileri ve oturum yöneticileriyle sunucularınıza bağlanın.",
    eyebrow: "Özellik listesi",
    h1: "Mobile SSH özellikleri",
    intro:
      "SSH, uzak Git araçları, SFTP, VNC, VPN istemcileri ve oturum yöneticileriyle sunucularınıza bağlanın. Android’de Gemma 4, desteklenen iPhone’larda Apple Intelligence kullanın. Her iki uygulama da kendi SSH sunucunuzdaki ses hizmetine bağlanabilir.",
    groups: [
      {
        title: "Platformlar",
        items: [
          "Android 8.0 veya üzeri — Google Play kullanılabilirliği yayın kanalına bağlıdır; kapalı test sürümleri için katılım gerekir",
          "iPhone ve iPad'de iOS 16 veya üzeri — TestFlight'taki genel betaya katılın",
          "Güncel Android/iOS sürümleri envanter ve ayarlar için yedek biçimi 2 kullanır; içe aktarma desteklenmeyen platform özelliklerini kullanılabilir yapmaz",
          "Bu liste uygulamaların en güncel kaynak kodunu yansıtır; kullanılabilirlik mağazaya ve beta sürümüne göre değişir, deneysel özellikler ayrıca belirtilir"
        ]
      },
      {
        title: "Bağlantılar",
        items: [
          "Parola ve özel anahtarla kimlik doğrulama",
          "Android'de Ed25519, ECDSA (P-256/384/521) ve RSA özel anahtarları; iOS'ta Ed25519 ve ECDSA. Her iki platform da parola tümcesiyle şifrelenmiş anahtarları açar",
          "Ana bilgisayar, port, kullanıcı, kimlik bilgisi, özel anahtar ve isteğe bağlı tünel tanımlarıyla kaydedilmiş sunucu profilleri — ayarlarını yeni bir sunucuya kopyalamak için bir profili klonlayın",
          "Bir sunucuya ad verin; liste adresi yerine o adı gösterir — iki satır birbirine benzeyecek olduğunda adres yeniden ortaya çıkar",
          "Kaydedilen sunucuları ada, ana bilgisayara, porta, kimlik bilgisine veya alternatif adreslerinden herhangi birine göre arayın",
          "Aynı makineye iki ayrı kayıtlı satır üzerinden bağlanırsanız uygulama bunu fark eder — ana bilgisayar anahtarının parmak izini alır ve ikisini çok adresli tek bir sunucuda birleştirmeyi önerir",
          "Arama öncelikli Oturum Ekle akışı: ayrılmış bir arama sayfasından kayıtlı sunucu seç ve tek dokunuşla bağlan",
          "LAN/VPN dolaşımı için kayıtlı sunucu başına birden çok adres — sırayla denenir, en son çalışan adres önce denenir ve ağ değişiminde yeniden bağlanma devreye girer",
          "Sunucu kurulumunda seçilebilen yeniden kullanılabilir kimlik bilgisi kayıtları",
          "Kaldığınız yerden devam etmek üzere kurulmuş bir ana ekran: şu anda canlı olan bağlantılar ve sunucularınızda bekleyen tmux oturumları — saklanan bir anlık görüntüden alınır, bu yüzden ağ olmadan da listelenir ve her satırda anlık görüntünün yaşı yazar. iOS'ta Son Oturumlar listesi Yeni Bağlantı ekranına taşındı; bir dokunuş formu dolduruyor",
          "Baştan sona IPv6: adres alanlarında isteğe bağlı portuyla birlikte köşeli parantezli adresler ve port yönlendirme kurallarında köşeli parantezli IPv6 hedefleri",
          "Başarılı ve başarısız giriş denemeleri günlüğü; tam olarak hangi adrese bağlanıldığını ve başarısızlık durumunda nedenini kaydeder",
          "Teleport proxy aktarımı (deneysel, Android): kullanıcı adı, parola ve OTP ile giriş yapın veya bir Teleport yapılandırma ya da kimlik dosyasını içe aktarın, küme düğümlerine göz atın, ardından proxy tüneli üzerinden terminaller, SFTP, tmux ve eklentiler çalıştırın",
          "İki platformda kayıtlı SSH atlama sunucuları, sekiz genişletilmiş atlamaya kadar sıralı zincir; her atlamanın kimlik bilgisi ve kontrolü ayrı",
          "Android SSH ajan yönlendirmesi: sunucu başına açın, uzak programlar kayıtlı anahtarla imza istesin; isteğe bağlı kullanım onayı, özel anahtar telefonda kalır",
          "USB/NFC Android FIDO2: OpenSSH güvenlik anahtarı kaydedin/aktarın, dokunma/PIN isteğini yanıtlayın"
        ]
      },
      {
        title: "Doğrudan bağlantılar (Android)",
        items: [
          "Ayarlar → Genel → Doğrudan bağlantılar — İstediğiniz terminalleri etkinleştirip ana ekrandan birini açın. Varsayılan olarak hepsi kapalıdır. Terminalden çıktığınızda veya uygulamayı arka plana aldığınızda bağlantı kapanır.",
          "USB seri port ve USB HID için telefonun USB ana bilgisayar modunu desteklemesi gerekir.",
          "USB seri port / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Bağlantı noktasını seçip baud hızını, veri bitlerini, eşliği ve durdurma bitlerini cihaza göre ayarlayın. Varsayılan ayar 115200 8N1’dir. İstendiğinde USB erişimine izin verin.",
          "Bluetooth seri port (SPP) — Önce Bluetooth ayarlarında Bluetooth Classic seri port cihazını eşleştirin.",
          "Telnet, parolaları ve verileri şifrelemeden gönderir. Yalnızca güvendiğiniz ağlarda kullanın. Sunucuyu ve bağlantı noktasını (varsayılan 23) girin. Kayıtlı SSH kimlik bilgileri ayrı tutulur.",
          "Ayarlar → Genel → USB HID — Cihaz raporlarını görüntülemek ve göndermek için ana ekranda USB HID’yi göster. USB güvenlik anahtarları bu ayardan bağımsız çalışır."
        ]
      },
      {
        title: "Terminal",
        items: [
          "24-bit gerçek renk ve italik ile VT100/xterm-256color terminal davranışı — kabuğa TERM=xterm-256color ve COLORTERM=truecolor bildirilir",
          "1,000, 5,000, 10,000 veya 50,000 satırlık geçmiş seçin; varsayılan 5,000 satırdır. Android’de SSH ve doğrudan bağlantı terminalleri aynı bellek sınırını paylaşır. Yer daralınca en yeni satırlar korunur. Değişiklikler yeni bölmelere uygulanır.",
          "Terminalde bul — geri kaydırmayı ve görünür ekranı ara, eşleşmeler arasında atla (Android ve iOS)",
          "Kabuk entegrasyonu (OSC 133): istemler arasında adım adım gez, bir komutun çıktısının tamamını seç — yalnızca sonuncusunu değil, 300 satır geriden gelen derleme hatasını — ve uzun süren bir komut bittiğinde uyarı al (Android ve iOS)",
          "Kitty grafik protokolü aracılığıyla terminalde satır içi görüntüler; sıkıştırarak yakınlaştırma ve satır yeniden sarmalarında kaybolmak yerine yerinde kalır (Android ve iOS)",
          "Uygulamanın çizdiği blok, braille ve altılı mozaik glifleri sayesinde chafa, timg ve ANSI sanatı Android/iOS ızgarasına doğru oturur",
          "İki platformda da dokunma, fare izleyen terminal programlarına tıklama gönderir; sürükleme isteğe bağlıdır. iOS ayrıca bunun yerine imleci yerleştirme ayarı sunar",
          "iOS’ta tmux içinde parmağınızı kaydırarak fare girdisi isteyen tam ekran programlarda gezinin. Kabuk isteminde aynı hareket tmux kopyalama modunu açar.",
          "Bölme başlığı, tmux'tan sorulan veya kabuk tarafından OSC 7 ile bildirilen gerçek çalışma dizinini gösterir (Android / iOS)",
          "On üç tuşluk ek tuş satırı — ESC, TAB, CTRL, oklar, Home, End, PgUp, PgDn, klavye geçişi — kaydırmak yerine ikinci bir satıra sarar ve artakalanları bir taşma menüsüne katlar; böylece hiçbir tuş ekran dışında kalmaz",
          "Satırı Android ve iOS'ta özelleştir: F1–F12, Ctrl kombinasyonları ve simgeler dahil yaklaşık 45 hazır tuşluk bir paletten ekle; tuş kaldır, yeniden sırala, gizle, kendi kaçış dizisi tuşlarını tanımla ve canlı önizlemeyle varsayılanlara sıfırla",
          "Dokunarak odaklan, isteğe bağlı «dokununca klavyeyi göster», kopyala ve tümünü kopyala eylemleri",
          "Sıkıştırarak metin boyutunu değiştir ve uzak terminali yeniden boyutlandır",
          "Çift dokunarak bölme tam ekran modu",
          "Android’de yatay modda sunucu adına dokunup oturum değiştirin veya iki oturumu yan yana karşılaştırın. Klavye açılınca etkin terminale daha fazla alan ayrılır",
          "Terminal metnini seçmek için uzun basın, ardından Kopyala, Yapıştır, Paylaş veya Tümünü seç'i kullanın. Android, bölmeleri yeniden boyutlandırmadan Kopyala ve Yapıştır'ı seçim araç çubuğunda görünür tutar; dar ekranlarda simgeler kullanılır",
          "OSC 52 pano — uzak bir tmux veya vim oturumundaki metni doğrudan telefon panosuna kopyala (Android ve iOS)",
          "İki platformda fiziksel klavye ve sesle dikte; iOS Dikte ve önerileri otomatik düzeltmeyle varsayılan açar. Doğrudan giriş için kapatın",
          "Android ve iOS'ta harici ve Bluetooth klavye desteği; oklar, işlev tuşları ve Ctrl/Alt akorları dahil",
          "Köşeli parantezli yapıştırma (bracketed paste); böylece çok satırlı pano içeriği otomatik çalıştırılmaz",
          "Yerleşik Nerd Font, sistem yazı tipinin aksi halde boş kutular olarak göstereceği powerline, starship, devicon ve Material Design simge gliflerini Android ve iOS'ta işler",
          "Geniş CJK, emoji ve birleşen karakterler Android ve iOS'ta doğru şekilde ölçülür ve çizilir; grafem kümeleri ve sıfır genişlikli birleştiriciler dahil",
          "Android ve iOS'ta yapılandırılabilir terminal yazı tipi (sistem tek aralıklı, JetBrains Mono veya Source Code Pro) ve ANSI renk şeması (Solarized, Gruvbox, Dracula, Nord); açık bölmelere anında uygulanır",
          "Terminal metin boyutunu Ayarlar'dan veya iki parmakla yakınlaştırıp uzaklaştırarak ayarlayın. Android’de ve son iOS beta sürümlerinde terminal renkleri varsayılan olarak uygulama temasını izler. Solarized açık ve koyu paletler arasında geçiş yapar. Sabit bir palet için bu seçeneği kapatın.",
          "Trafik hızı ve takılma göstergeleri meşgul komutla yanıtsız bağlantıyı ayırır; isteğe bağlı karartma/titreşim",
          "Android’de yazma gecikmesini azaltmak için yavaş bağlantı modu varsayılan olarak açıktır. Büyük çıktıların görüntülenmesi daha uzun sürebilir. Ayarı değiştirdikten sonra yeniden bağlanın",
          "Ayarlar uzak bildirim, komut bitişi ve uzak pano okumayı kontrol eder; izinler varsayılan kapalıdır",
          "Terminal oyunları, Android ve iOS üzerinde ok tuşlarını gönderen yönlü kaydırmaları etkinleştirebilir; normal kaydırma varsayılan davranış olarak kalır",
          "Android'de Üst simgeler bölümünden araç çubuğu eylemlerini yeniden sıralayın veya gizleyin ve yüklü eklenti kısayolları ekleyin. Arama ve Uzak masaüstü varsayılan olarak gizlidir. Android’de ve son iOS beta sürümlerinde tam ekranda araç çubuğunun ve ek tuşların gizlenmesini ayrı ayrı ayarlayın. Varsayılan olarak çubuk gizlenir ve tuşlar görünür kalır."
        ]
      },
      {
        title: "Oturumlar",
        items: [
          "Eşzamanlı sekiz SSH oturumuna kadar",
          "Etkin oturumlar için ızgara düzeni",
          "Arka plan ve ekran kilidi dayanıklılığı: Android'de bir ön plan servisi, uygulamayı kaydırıp kapattıktan sonra bile kabukları ve ajanları çalışır tutar; iOS'ta tmux otomatik ekleme kabuğunuzu yeniden bağlar",
          "Üstel gerilemeli keepalive ve yeniden bağlanma denemeleri — en fazla on deneme; zaten ayrıldığınız bir ağda yaşanan başarısızlıklar bu sınıra sayılmaz",
          "Wi-Fi, hücresel veri veya VPN arasında geçmek, ölü rotanın zaman aşımını beklemek yerine anında yeniden bağlanmayı başlatır; bekleme süresindeki bir oturum da kullanılabilir bir ağ belirir belirmez yeniden dener",
          "Yanıtsız keepalive yoklamaları duran sunucuyu algılayıp Android/iOS'ta yeniden bağlantıyı başlatır",
          "Başlangıç ekranından Etkin Oturumlar girişi; süregelen bildirim oturumları listeler — açmak için dokunun",
          "tmux komut takibi ve yeniden ekleme; iki platformda sunucu başına Otomatik, Hiçbiri, tmux, herdr, Zellij seçenekleri; soket değişiminde oturum kimliği korunur",
          "Ajanlar kendilerini terminal üzerinden bildirir; böylece uygulama hangi ajanın çalıştığını, hangi aracı kullandığını ve sizin yüzünüzden takılıp takılmadığını bilir — bölme kehribar rengine döner, başlığında «claude · sizi bekliyor» yazar ve araç çubuğundaki bir rozet kaç ajanın beklediğini sayar",
          "Bir ajanın sorusunu Ajanlar listesinden tek dokunuşla yanıtlayın; yanıt ayrı bir kanaldan gider, bu yüzden ekranda olanın içine hiçbir şey yazılmaz",
          "Ajan entegrasyonu sunucunuzda çalışır. Android Sohbet, Claude Code veya Codex yaşam döngüsü kancalarını yüklemeyi önerir; iOS, Ajan uyarıları ayarlarında Ajan Kancasını Yükle seçeneğini sunar",
          "Ağ kesintileri, uyku modu ve IP değişikliklerine dayanan oturumlar için Eternal Terminal (ET) aktarımı; isteğe bağlı olarak SSH üzerinden otomatik etserver kurulumuyla",
          "Tmux yöneticisi: oturumları, pencereleri ve bölmeleri listele ve aralarında geçiş yap — bağlan, yeniden adlandır, oluştur, böl, yakınlaştır veya sonlandır; ada/tarihe göre sıralama ve girdi bekleyen ajanlar için 🔔",
          "tmux oturumunun adını değiştirmeden etiket ekleyin. Android ve iOS aynı tmux soketini kullanırken aynı etiketlerde arama yapabilir.",
          "Tek çoklayıcı düğmesi tmux, herdr ve Zellij'i açar; Herdr bölme önizleme, odak ve yanıtı, Zellij canlı ve çıkılmış oturumları destekler",
          "Yüklenmiş tmux, herdr ve Zellij oturumlarında, soketlerinde, pencerelerinde/sekmelerinde ve bölmelerinde arama yapın; sonuçlar üst öğeleriyle birlikte gösterilir. Henüz açılmamış uzak dallarda arama yapılmaz",
          "Android tmux temizliği, durmuş sunuculardan kalan soketleri siler ve dosyaları kaybolan kayıtlı soketleri unutur; dinlemedeki bir tmux sunucusunun kullandığı soketler korunur",
          "Android’de ve iOS özel betasında yeni SSH kabuğu bekleyen tuşları ve yapıştırmaları devralmaz. Oturum değiştirmeyi yeniden denemeden önce listeyi yenileyin."
        ]
      },
      {
        title: "Dosyalar ve tüneller",
        items: [
          "Yerel ve uzak dosyalar için çift bölmeli SFTP gezgini; her aktarımı gösteren ve kaydırılabilen bir aktarım günlüğüyle",
          "iOS’ta klasör seçmek için Telefonum öğesine dokunun. Uzak menüde Klasöre git… ile yol girin. Yenilemek için istediğiniz bölmeyi aşağı çekin",
          "Yüklemeleri ve indirmeleri kuyruğa alın, dosyaları Mobile SSH ile paylaşın. Android açık terminali kullanır ve yeniden bağlandıktan sonra yüklemeleri sürdürebilir; iOS Paylaşım Uzantısı yüklemeleri, en son başarıyla bağlanılan sunucuya gönderilir",
          "Android’de SFTP yükleme kanalı açılırken zaman aşımı olursa uygulama herhangi bir veri yazmadan önce bir kez daha dener",
          "Telefon ve uzak ana bilgisayar arasında özyinelemeli klasör yükleme ve indirme",
          "Uzak yeniden adlandırma, silme, oluşturma, düzenleme, .tar.gz olarak sıkıştırma, izinler (chmod/chown) ve ayrıntılar",
          "İndirilen bir dosyayı her iki platformda da başka bir uygulamada açın — iOS'ta indirilenler ayrıca Dosyalar uygulamasında «iPhone'umda» altında görünür",
          "Dosya Aktarımı iki platformda host ve tmux oturumuna göre dizinleri hatırlar; iOS Dosyalar'dan seçilen dış klasörü de hatırlar",
          "Her ana bilgisayar için kalıcı, ada veya tarihe göre sıralama ve son kullanılan uzak yollara geri dönüş",
          "Dosya boyutları ikili birimlerde gösterilir; bir sekme ötedeki terminalde ls -h ne gösteriyorsa onunla eşleşir",
          "Sunucu profilleriyle kaydedilen ve bağlanıldığında otomatik olarak açılan yerel port yönlendirme",
          "Uygulamanın tamamı ve dosya gezgini sistemin açık veya koyu temasını takip eder — Android ve iOS'ta Sistem, Açık veya Koyu seçin",
          "Android ve iOS üzerinde etkin oturumlarda yerel port yönlendirmelerini ekleyin, düzenleyin veya kaldırın; değişiklikler kayıtlı sunucu profili yeniden yazılmadan tekrar bağlanmalarda korunur",
          "iOS, ekleri yüklerken son dosya adını kullanıma sunmadan veya yolunu eklemeden önce tamamlanmayı ve dosya boyutunu doğrular; mevcut dosyaları korur",
          "Android'de başarısız aktarımlar Sürdür, Yeniden dene, Baştan başlat ve Tümünü yeniden dene seçeneklerini sunar; sürdürmeden önce kısmi verileri denetler. Bir dosya listesini yenilemek için aşağı çekin",
          "Android terminal yüklemeleri başlıkta ilerleme, hız, bekleme veya takılma durumu ve Durdur seçeneğini gösterir; dosya paylaşmak açık terminal penceresini yeniden kullanır"
        ]
      },
      {
        title: "Yerelleştirme",
        items: [
          "İki platformda yirmi dil: Arapça, Mısır Arapçası, Bengalce, Basitleştirilmiş/Geleneksel Çince, İngilizce, Fransızca, Almanca, Hintçe, Endonezce, Japonca, Marathice, Nijerya Pidgin dili, Portekizce, Rusça, İspanyolca, Tamilce, Teluguca, Türkçe ve Urduca",
          "Varsayılan olarak sistem dilini takip eder; uygulamayı telefonun dilinden başka bir dilde kullanmak isterseniz Ayarlar'da bir dil seçici vardır"
        ]
      },
      {
        title: "Anahtarlar ve yedekleme",
        items: [
          "Cihazda yeni Ed25519 veya ECDSA anahtarları oluşturun (Android'de ayrıca RSA), isteğe bağlı parola ile",
          "Android ve iOS en fazla 64 KiB boyutunda özel anahtar dosyalarını kabul eder. iOS’ta daha büyük bir dosya seçildiğinde mevcut anahtar korunur",
          "Oluşturulan genel anahtarı kopyalayın, paylaşın veya kaydedin; sunucunun authorized_keys dosyasına ekleyin",
          "Tam yedekler her iki platformda sunucuları, kimlik bilgilerini, uygulama ayarlarını, dili, çoklayıcı sıralamasını ve VPN profillerini içerir; Android, yedeği yeniden dışa aktarırken yönetilen iOS VPN profillerini korumaz",
          "Dar kapsam için seçili veya yalnız envanter dışa aktarımı; tam yedeği önizleyip Birleştir/Değiştir seçin, isterseniz parolayla şifreleyin",
          "Şifresiz yedek parola ve özel anahtar içerir. SSH güveni, etkin oturum, sistem/klasör izinleri taşınmaz; güvenlik anahtarı kimliği fiziksel anahtar ister"
        ]
      },
      {
        title: "Güvenlik",
        items: [
          "Güvenli ekran: Android'de ekran görüntülerini ve ekran kaydını engelle ve uygulamayı son kullanılanlar küçük resminden gizle; iOS'ta uygulama değiştirici önizlemesini boşalt ve ekran kaydını ve yansıtmayı engelle (iOS'ta elle alınan bir ekran görüntüsü engellenemez) — parolalar, anahtarlar veya belirteçler ekrandayken açılabilen bir ayar",
          "Kaydedilen sunucular, kimlik bilgileri ve anahtarlar cihazda saklanır; bulut hesabı veya eşitleme zorunlu değildir. Depolama korumaları ve sınırları için gizlilik sayfasına bakın",
          "İsteğe bağlı kullanım analizi Android ve iOS üzerinde açık onay gerektirir; tüm özellikler analiz olmadan çalışır ve olaylar sunucu, kimlik bilgisi, komut veya dosya içeriği barındırmaz",
          "SSH sunucu kimlikleri kimlik doğrulamadan önce denetlenir. Her iki platform da varsayılan olarak yeni, sertifikasız sunucu anahtarlarına otomatik güvenir, onay gerektiren bir ayar sunar ve değişen anahtarları reddeder",
          "Her iki platform da kapsamı sınırlanmış OpenSSH sunucu sertifika yetkililerini ve sunucu anahtarı iptallerini içe aktarır. iOS, Ed25519/ECDSA sunucu sertifikalarını ve IP ile bağlanırken açıkça belirtilen sertifika sunucu adını destekler. SSH güven bilgileri her cihazda kalır ve yedeklere dahil edilmez"
        ]
      },
      {
        title: "Eklentiler",
        items: [
          "Katalog eklentilerine göz atın, arayın, yükleyin ve çalıştırın. Özgün katalogda daha yeni uyumlu bir sürüm bulunduğunda Android Güncelle seçeneğini gösterir; eklenti ayarları ve verileri korunur",
          "iOS yükleme veya güncelleme öncesinde eklenti uyumluluğunu denetler. VPN Setup iOS’ta bulut sunucusu oluşturamaz",
          "Android’de her arama sözcüğü eklentinin adında, açıklamasında, kategorisinde veya kısa kimliğinde geçmelidir. Tam kimliği de olduğu gibi girebilirsiniz",
          "Eklentiler genel bir katalogdan istek üzerine indirilir ve uygulamaya özel depolamaya SHA-256 ile doğrulanarak kaydedilir",
          "Bir eklenti neye ihtiyaç duyduğunu bildirir — SSH komutları, bir tünel, depolama — ve uygulama, istemediği hiçbir şeye izin vermez",
          "Sunucu değişikliklerini çalıştırılmadan önce inceleyin ve onaylayın. Android'in yönlendirmeli iş akışları, ham ayrıntıların da açılabildiği etiketli inceleme bölümleri gösterir; duraklatılabilir ve sürdürülebilir",
          "Özel veya kişisel bir katalog kaynağı yapılandırın ya da kendi sunucunuzdaki bir klasörden kurun",
          "Android eklenti güncellemeleri eski sürümlere dönmez ve ek erişim vermeden önce sorar; tamamlanmamış iş akışları, başlatıldıkları eklenti sürümünü kullanmayı sürdürür",
          "Uyumlu Android derlemelerinde VPN Setup, bir bulut VM oluşturabilir veya mevcut bir genel Ubuntu sunucusunu kullanabilir, wg-easy kurabilir ve istemcileri içe aktarabilir. Bulut kimlik bilgileri korumalı yerel formlarla girilir; kurulum değişiklikleri onay gerektirir"
        ]
      },
      {
        title: "Uzak masaüstleri",
        items: [
          "Android/iOS'ta VNC portunu internete açmadan SSH tünelli masaüstü",
          "Dokunmatik işaretçi, fiziksel/ekran klavyesi, pano alışverişi ve masaüstü zili",
          "VNC sunucusu destekliyorsa hazır/özel ekran ölçüsü seçin; desteklenmeyen boyut isteği bildirilir",
          "iOS, SSH bilgilerinden ayrı masaüstü kimlik bilgileriyle Mac Ekran Paylaşımı hesap doğrulamasını destekler ve kaydettiğiniz ek tuş düzenini kullanır",
          "Android’de VNC çözünürlükleri cihazın belleğine göre sunulur. Gizli masaüstleri görüntü arabelleğini serbest bırakır ve geri döndüğünüzde yeniden oluşturur"
        ]
      },
      {
        title: "VPN ve proxy istemcileri",
        items: [
          "Android ve iOS üzerinde ana ekrandan SSH VPN, SOCKS5 proxy, WireGuard, Shadowsocks ve OpenVPN profillerini yönetin",
          "SSH VPN, alan adına göre yönlendirmeyle TCP ve DNS trafiğini kayıtlı bir SSH sunucusu üzerinden taşır; SSH için atanmış diğer UDP trafiği engellenir. WireGuard ve OpenVPN kendi rota yapılandırmalarını kullanır",
          "SOCKS5, yerel proxy kullanacak şekilde yapılandırılan uygulamalara hizmet verir. Android bunu başka bir VPN ile birlikte çalıştırabilir; iOS üzerinde Mobile SSH arka plana geçtiğinde durur",
          "WireGuard .conf, desteklenen Shadowsocks ss:// veya doğrulanmış sertifikalı bağımsız OpenVPN .ovpn aktarın",
          "Android uygulama seçimini destekler; iOS üzerinde uygulama başına VPN, cihaz yönetimi gerektirir. Android uygulama seçimleri doğrudan iOS uygulamalarını seçemez",
          "Android üzerinde profil değiştirin veya hatırlanan VPN profilini durdurup başlatmak için Hızlı Ayarlar’daki Mobile SSH VPN kutucuğunu kullanın; kutucuk SOCKS proxy’lerini kapsamaz",
          "Android aynı anda tek bir cihaz VPN’ine; iOS aynı anda tek bir Mobile SSH VPN veya proxy’sine izin verir. Bu istemciler sürekli açık bağlantı veya VPN dışı trafiği engelleme garantisi sunmaz; Tailscale kendi uygulamasını kullanır"
        ]
      },
      {
        title: "Uzak Git araçları",
        items: [
          "Android ve iOS üzerinde mevcut depoyu kullanarak lazygit’i ayrı bir SSH terminalinde açın; iOS ayrıca açıkça belirtilen bir yolu da kabul eder. Git ve lazygit sunucuda kurulu olmalıdır",
          "İsteğe bağlı delta fark görünümleri, desteklenen lazygit sürümlerinde terminal paletini izler; ilk kabuğunuz açık kalır",
          "Android ayrıca farklar, geçmiş, dosyaların tamamını hazırlama alanına alma, commit, fetch, fast-forward pull ve push için ayrı kurulan Git eklentisini açabilir; depolar sunucuda kalır"
        ]
      },
      {
        title: "Uygulama içi tarayıcı",
        items: [
          "Yönlendirilen HTTP veya HTTPS hizmetlerini Android ve iOS üzerinde Mobile SSH içinde açın; HTTPS yine geçerli bir sertifika gerektirir",
          "Android Uygulama İçi Tarayıcı varsayılan olarak kapalıdır: Ayarlar → Genel'den etkinleştirin. Terminal bağlantı eylemleri, sayfada arama, yer imleri, geçmiş, masaüstü modu ve siteye özel tarayıcı tercihleri ekler"
        ]
      },
      {
        title: "Sesli asistan (deneysel, Android)",
        items: [
          "Varsayılan olarak kapalı; Ayarlar’dan etkinleştirin. Gemma 4 doğrudan telefonda çalışabilir: Hugging Face’ten bir modeli bir kez indirin, konuşma cihazda kalsın, ses sunucusu gerekmez",
          "Sunucuyu veya ekranı sorun, sunucuları ve oturumları açın, bir kodlama ajanının yanıtını dinleyin ya da ona istem dikte edin; kısa bir salt okunur denetim listesi dışındaki komutlar onayınızı bekler",
          "Terminal açmadan Gemma ile konuşun. Bağlandıktan sonra tmux oturumunu veya soketini adının bir kısmıyla arayın ya da Gemma’dan terminale yazmadan ekranı okumasını isteyin",
          "Sesli yanıtlarda durdurma, devam ettirme, tekrarlama ve atlama düğmeleri yalnızca ilgili işlem yapılabildiğinde görünür",
          "Ya da sesi kendi Linux SSH sunucunuzda barındırın: Mesajlar veya Canlı konuşmalarla sunucu asistanını, Codex’i veya Claude’u kullanın; terminal girdisi ve çoklayıcı değişiklikleri için ayrı izin gerekir",
          "Gemma, desteklenen 64 bit bir telefon ve yaklaşık 2.6–3.7 GB boyutunda ayrı bir model indirmesi gerektirir. Tarifeli bağlantıdan indirme onay ister; Wi-Fi üzerinden indirme, tarifeli bağlantıya geçilirse duraklar",
          "Duraklatılmış konuşmayı Ses sayfasından, bildirimden veya kulaklığın Oynat tuşundan sürdürün. Başka bir uygulamanın sesi devralması nedeniyle oluşan duraklama, o ses sona erdiğinde biter",
          "Gemma’dan taslağınızı okumasını, geçerli tmux soketinin adını söylemesini veya oturum değiştirmeden başka bir oturumun çıktısını okumasını isteyin",
          "Sesli asistan Enter’ı göndermediyse bir dakika içinde “Gözden geçir ve gönder”i seçin. Asistan ajanı, terminali ve taslağı kontrol eder ve metni yeniden yazmadan Enter’ı gönderir",
          "Gemma beş dakika boşta kalınca, Android belleğe ihtiyaç duyduğunda ise bir dakika sonra bellekten çıkar. Sonraki istek modeli otomatik olarak yeniden yükler"
        ]
      },
      {
        "title": "Kodlama ajanı Sohbeti (Android)",
        "items": [
          "Sunucunuzda zaten çalışan bir Claude Code veya Codex konuşması için Sohbet'i açın; geçerli tmux bölmesini izleyin veya başlığa göre bir konuşma arayıp seçin",
          "Biçimlendirilmiş yanıtlar kopyalanabilir kod, tablolar, görev listeleri ve bağlantılar içerir. İstemleriniz önceki/sonraki gezintisiyle vurgulanır",
          "Bir isteme dönmek için kaydırma çubuğunu sürükleyin veya bir işarete dokunun. Tablolardan metin seçip kopyalayın",
          "Sohbet ve terminal girişi bir taslağı paylaşır. Sunulan ajan kancalarını yükledikten sonra istem gönderin ve dosya ekleyin; sağlayıcı güven onayı veya yeniden yükleme hâlâ gerekebilir",
          "Sohbet sunucuya küçük bir yardımcı kurar ve Python 3.8 veya üzerini gerektirir. Kodlama ajanını asla başlatmaz veya yeniden başlatmaz",
          "Ajan çalışırken veya onay beklerken panel başına 16 istemi sıraya alın. Sohbet bunları asıl görüşmeye sırayla gönderir",
          "Görüşme değişince veya bağlantı kesilince gönderim duraklar. Devam etmeden önce görüşmeyi kontrol edin ve teslimi belirsiz istemleri kuyruktan çıkarın. Paneli kapatmak veya uygulamayı durdurmak kuyruğu temizler",
          "Sohbet veya sesli asistan açıldığında klavyeden geç gelen düzeltmeler terminale ulaşmaz"
        ]
      },
      {
        "title": "İstem şablonları (deneysel, Android)",
        "items": [
          "Varsayılan olarak kapalıdır: Ayarlar → Genel → İstem şablonları'nı etkinleştirin, ardından Ana Sayfa'da veya kayıtlı sunucu menüsünde İstemler'i açın",
          "Bir istem, sunucu, proje klasörü, Claude Code veya Codex ve saat dilimi kaydedin; her gün, hafta içi, seçili günlerde veya 1–12 saatte bir çalışacak şekilde zamanlayın",
          "Çalıştırmalar salt okunurdur; sunucuda Python 3.8 veya üzeri, cron ve hesabına giriş yapılmış bir ajan gerekir. Uygulama bir yardımcı ve bir crontab girdisi kurar",
          "Şablonları ve sonuçları SSH üzerinden eşitleyin, çıktıyı ve durumu inceleyin ya da Şimdi çalıştır, Duraklat ve Sunucudan kaldır'ı seçin. İndirilmiş bir Gemma modeli istem taslağı hazırlayabilir veya istemi düzenleyebilir",
          "Şablonlar telefonda şifrelenir ve yedeklere dahil edilmez. Özelliği kapatmak sunucu zamanlamalarını durdurmaz; önce bunları sunucudan kaldırın"
        ]
      },
      {
        title: "Sesli asistan (iOS)",
        items: [
          "SSH ses hizmeti · Bu terminalin sunucusundaki Mobile SSH ses hizmetini kullanır. İzin verildiğinde asistan geçerli terminali okuyabilir, ancak bu sürümde komut yazamaz veya sunucu değiştiremez.",
          "Bu aygıtta · iOS 26 ve sonrasında model indirildiğinde Apple Intelligence desteklenen dillerde cihazda yanıt verebilir. Yanıtı istediğiniz an durdurun. Takip sorularında altı tamamlanmış soru ve yanıt çifti kullanılabilir.",
          "Çevrimdışı asistana sor · Siri asistanı açabilir. Ayrı çevrimdışı soru eylemi terminale erişemez. Siri konuşmanızı çevrimiçi işleyebilir.",
          "Özel TestFlight betası · Terminal çıktısını göster → Sesli oku. Dil modeli veya ses sunucusu olmadan ekrandaki en son metni okuyun ya da seçin. Yeniden bağlanınca asistanı tekrar açın."
        ]
      }
    ],
    security:
      "Güvenlik notu: mevcut uygulama, kaydedilen sunucu ve kimlik bilgisi kayıtlarını cihazda yerel olarak saklar (iOS'ta gizli veriler sistem Keychain'inde tutulur). Bulut eşitlemesi sunmaz. Cihazı güçlü bir ekran kilidiyle koru ve paylaşılan cihazlarda kimlik bilgilerini kaydetmekten kaçın."
  },
  compare: {
    metaTitle: "Mobil SSH istemcilerini karşılaştırın | Mobile SSH",
    metaDescription:
      "Mobile SSH’yi Termius, ConnectBot, ServerBox, Blink Shell ve Termux ile karşılaştırın. Telefonda seri port terminallerini ve kodlama ajanlarını inceleyin.",
    eyebrow: "Mobilde SSH seçenekleri",
    h1: "Mobil SSH istemcilerini karşılaştırın",
    intro:
      "Android’de ConnectBot ve iOS’ta Blink Shell hem SSH hem de Mosh destekler. ServerBox ile sunucuları izleyebilir, Termius ile sunucu bilgilerini ekibinizle paylaşabilir, Termux ile Android’de Linux araçlarını çalıştırabilirsiniz. Her uygulamayı Mobile SSH ile karşılaştırın.",
    need: "İhtiyaç",
    compareWith: "Mobile SSH ile karşılaştırılacak uygulama",
    allApps: "Tüm uygulamalar",
    rows: [
      {
        need: "Temel amaç",
        mobileSsh: "Android ve iOS’ta SSH, SFTP, VNC ve tmux. Android’de ayrıca kodlama ajanlarıyla sohbet ve seri konsol desteği var.",
        termux: "APT paketli Android terminal emülatörü ve Linux ortamı.",
        termius: "Telefonda ve bilgisayarda SSH, SFTP, Mosh ve Telnet. Mosh için uyumlu bir sunucu gerekir.",
        connectbot: "Android için açık kaynaklı SSH ve Mosh istemcisi.",
        serverbox: "SSH ve Mosh terminalleriyle sunucu izleme.",
        blink: "iPhone ve iPad’de SSH, Mosh ve yerel Unix araçları."
      },
      {
        need: "Kurulum tarzı",
        mobileSsh: "Sunucu/kimlik bilgilerini kaydedin, isterseniz atlama sunucusu seçin ve girişten önce kimlik kontrolüyle bağlanın.",
        termux: "OpenSSH gibi paketleri yükle, kabuk araçlarını yapılandır ve Linux benzeri komut satırından çalış.",
        termius: "Starter, bağlantılarınızı yerel bir kasada ücretsiz saklar. Pro cihazlar arası eşitleme, Team ise paylaşılan kasa sunar.",
        connectbot: "Sunucuyu kaydet ve anahtarını doğrula.",
        serverbox: "SSH ile sunucu ekle veya ServerBox Monitor kullan.",
        blink: "Sunucuyu kaydet veya ssh komutunu doğrudan çalıştır."
      },
      {
        need: "Mobil terminal denetimleri",
        mobileSsh: "Parmaklarınızla yakınlaştırın veya harici klavye kullanın. Android ve yeni iOS betalarında tam ekranda araç çubuğunu ve ek tuşları ayrı ayrı gizleyebilirsiniz.",
        termux: "Güçlü terminal ortamı; davranış yüklü araçlara ve yapılandırmaya bağlı.",
        termius: "Mobil klavye eklentisi, hareketler, sekmeler, otomatik tamamlama, parçacıklar ve cilalı terminal deneyimi.",
        connectbot: "Ctrl, Esc ve ok tuşlarını görünür tut.",
        serverbox: "Değiştirici tuşu kilitlemek için iki kez dokunun. Kaydırma geçmişi sınırını ayarlayın.",
        blink: "Tuş atamalarını ve kısayolları özelleştir."
      },
      {
        need: "Dosya aktarımı",
        mobileSsh: "İki bölmeli SFTP, tmux klasör geçmişi, uzak ve gelen dosya paylaşımı; iOS dış Dosyalar klasörünü hatırlar.",
        termux: "scp, sftp, rsync gibi komut satırı araçlarını veya yüklü dosya yardımcılarını kullan.",
        termius: "Yerleşik SFTP ile ana bilgisayar/anahtar yönetimi.",
        connectbot: "SSH üzerinden ZMODEM ile dosya gönder ve al.",
        serverbox: "Görseli yükleyip yolunu eklemek için yapıştırın veya SFTP ile dosyalara göz atın.",
        blink: "Dosyalar uygulamasında SFTP kullan veya scp çalıştır."
      },
      {
        need: "Çoklu oturum çalışması",
        mobileSsh: "En fazla sekiz bölme. Android’de oturumları yatay modda karşılaştırın. SSH yeniden bağlandığında Android ve kapalı iOS betaları gönderilmemiş tuş vuruşlarını siler.",
        termux: "Termux içinde veya uzak kabuklarda tmux gibi çoğullayıcıları kullan.",
        termius: "Platform ve plana göre sekmeler ve bölünmüş görünüm akışları.",
        connectbot: "Açık terminaller arasında geçiş yap.",
        serverbox: "Ekranı böl ve birkaç bölmeye aynı anda yaz.",
        blink: "iPad’de sekmeleri ve birden çok pencereyi kullan."
      },
      {
        need: "Veri modeli",
        mobileSsh: "Profiller ve kimlik bilgileri cihazda kalır. İki uygulama da ayarları ve VPN profillerini yedekleyebilir. Güvenilen SSH sunucuları cihazda kalır.",
        termux: "Termux uygulama ortamının içindeki Linux benzeri dosya sistemi ve paketler.",
        termius: "Ana bilgisayar, anahtar, parçacık, yönlendirme kuralları, known hosts ve takım paylaşımı için şifreli kasalar.",
        connectbot: "Yerel sunucu ayarları Android yedeğine dahil edilebilir.",
        serverbox: "Şifreli yedekler ve WebDAV veya iCloud ile eşitleme.",
        blink: "Kayıtlı sunucuları isteğe bağlı olarak iCloud ile eşitleme."
      },
      {
        need: "En uygun durum",
        mobileSsh: "Sunuculara bağlanmak, dosya aktarmak ve oturumları canlı tutmak için Android'de veya iOS'ta basit bir uygulama istiyorsun.",
        termux: "Android'de tam bir komut satırı ortamı istiyorsun ve paket kurmaya/yapılandırmaya hakimsin.",
        termius: "Cihazlar arası eşitleme, cilalı üretkenlik özellikleri, kasalar ve iş birliği istiyorsun.",
        connectbot: "Android’de sunucuları kontrol etmek ve SSH tünelleri açmak.",
        serverbox: "Kaynak kullanımını izlemek ve konteynerleri yönetmek.",
        blink: "Harici klavyeyle iPad’de kod yazmak."
      }
    ],
    cards: [
      {
        title: "Şu durumlarda Mobile SSH'yi seç",
        body: "Tam bir Linux ortamı veya buluta eşitlenen bir hesap modeli kurmadan telefonundan veya tabletinden — Android ya da iOS — doğrudan SSH erişimi istiyorsan. Kaydedilmiş sunucular, SFTP, tmux oturumları ve hızlı yerel tünel akışları için özellikle uygundur."
      },
      {
        title: "Şu durumlarda Termux'u seç",
        body: "Android cihazda doğrudan paket yönetimi, kabuklar, derleyiciler, betikleme, rsync, curl, Git, Python, Node.js veya benzeri Linux araçlarına ihtiyacın varsa."
      },
      {
        title: "Şu durumlarda Termius'u seç",
        body: "Şifreli kasa eşitlemesi, takım paylaşımı, anahtarlık yönetimi, parçacıklar ve birden çok cihazda tutarlı bir uygulamayla ticari, çapraz platform bir SSH çalışma alanı istiyorsan."
      }
    ],
    alternativesHeading: "Hangi terminal işinize uygun?",
    hardwareHeading: "Android için seri port terminalleri",
    alternatives: {
      connectbot: "Android’de ağ değiştiğinde oturumu korumak için ConnectBot Mosh, Mobile SSH ise Eternal Terminal sunar. Her biri sunucuda kendi yazılımını gerektirir.",
      serverbox: "ServerBox izleme, Docker ve tmux bölme denetimlerini bir araya getirir. Mobile SSH’de Android ve yeni iOS betaları aynı tmux soketini kullandıklarında aranabilir oturum etiketlerini paylaşır.",
      blink: "Blink Shell, SFTP konumlarını iPhone ve iPad’de Dosyalar ile eşitler. Yeni Mobile SSH betalarında yalnızca bir SFTP bölmesini yenilemek için o bölmeyi aşağı çekin.",
      serialUsb: "Serial USB Terminal, USB ile bağlı mikrodenetleyiciler için satır tabanlı bir konsol sunar. Android’de Mobile SSH de USB/UART destekler. Baud hızını, eşliği ve durdurma bitlerini ayarlayabilirsiniz.",
      serialBluetooth: "Mobile SSH, Android’de eşleştirilmiş Bluetooth Classic SPP cihazlarına bağlanır. BLE UART için Serial Bluetooth Terminal’in adaptörünüzü destekleyip desteklemediğini kontrol edin."
    },
    sources: "Kaynaklar",
    yes: "Evet",
    no: "Hayır",
    featureHeading: "Özellik karşılaştırması",
    featureRows: [
      { category: "Bağlantı", feature: "Android ve iOS'ta çalışır",                  mobile: "yes",    termux: "yalnızca Android", termius: "yes", connectbot: "yalnızca Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Bağlantı", feature: "Kaydedilmiş sunucu profilleri",              mobile: "yes",    termux: "ssh config ile", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Bağlantı", feature: "Kaydedilen sunucuları arama",                mobile: "yes",    termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Sunucu klasörleri / grupları",               mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Belgelerde belirtilmemiş", serverbox: "Etiketler", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Arama öncelikli Oturum Ekle seçici",         mobile: "Android", termux: "no",          termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Sunucu başına birden çok adres (LAN/VPN dolaşımı)", mobile: "yes", termux: "no",     termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Yeniden kullanılabilir kimlik bilgisi kayıtları", mobile: "yes", termux: "no",         termius: "yes", connectbot: "SSH anahtarları", serverbox: "yes", blink: "SSH anahtarları" },
      { category: "Bağlantı", feature: "Ana ekran neye dönebileceğini listeler",      mobile: "yes",    termux: "no",           termius: "kısmi", connectbot: "kısmi", serverbox: "Çalışma alanları", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Çevrimdışı tmux oturum listesi (bağlantı gerekmez)", mobile: "yes", termux: "no",     termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Adres yerine gösterilen sunucu adları",       mobile: "yes",    termux: "ssh config ile",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Bağlantı", feature: "Giriş günlüğü",                              mobile: "yes",    termux: "no",           termius: "Pro", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Teleport proxy aktarımı (deneysel)",          mobile: "Android", termux: "no",          termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "IPv6 ana bilgisayarlar ve yönlendirme hedefleri", mobile: "yes", termux: "yes",         termius: "kısmi", connectbot: "kısmi", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Seri port terminali", mobile: "Android · USB/UART", termux: "termux-usb + ek araçlar", termius: "Android", connectbot: "Belgelerde belirtilmemiş", serverbox: "Proxmox VE / libvirt", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Bluetooth Classic seri portu (eşleştirilmiş cihazlar, SPP)", mobile: "Android", termux: "Belgelerde belirtilmemiş", termius: "Belgelerde belirtilmemiş", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Telnet (şifrelenmemiş)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Onaltılık biçimde USB HID raporları", mobile: "Android", termux: "termux-usb + ek araçlar", termius: "Belgelerde belirtilmemiş", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Bağlantı", feature: "Yavaş bağlantı seçenekleri", mobile: "Yavaş bağlantı modu (Android’de varsayılan olarak açık)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",  feature: "SSH terminali",                              mobile: "yes",    termux: "OpenSSH ile",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",  feature: "xterm-256color emülasyonu",                  mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",  feature: "Yapılandırılabilir geri kaydırma (1.000–50.000 satır)", mobile: "yapılandırılabilir · Android’de ortak bellek sınırı", termux: "yapılandırılabilir", termius: "kısmi", connectbot: "yapılandırılabilir", serverbox: "yapılandırılabilir", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal", feature: "Terminal çıktısını sesli okuma", mobile: "Gemma (Android) · kapalı iOS betası", termux: "termux-tts-speak", termius: "Belgelerde belirtilmemiş", connectbot: "Belgelerde belirtilmemiş", serverbox: "Ekran okuyucu", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Terminal içi arama (geri kaydırma)",         mobile: "yes",    termux: "no",           termius: "no", connectbot: "kısmi", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Ek tuş satırı (ESC/TAB/CTRL/…)",            mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",  feature: "Sıkıştırarak metin boyutlandırma",           mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "yes" },
      { category: "Terminal",  feature: "Çift dokunarak bölmeyi tam ekrana al",        mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "kısmi", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Terminaldeki tıklanabilir URL'ler",          mobile: "yes",    termux: "kısmi",        termius: "yes", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "kısmi" },
      { category: "Terminal",  feature: "Metin seçimi: kopyala / paylaş / tümünü seç", mobile: "yes", termux: "yes",          termius: "yes", connectbot: "kısmi", serverbox: "kısmi", blink: "kısmi" },
      { category: "Terminal",  feature: "Donanım / Bluetooth klavye desteği",         mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",  feature: "Kabuk entegrasyonu (OSC 133)",               mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Satır içi görüntüler (Kitty grafikleri)",     mobile: "yes",    termux: "no",           termius: "no", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Uygulamanın çizdiği mozaik glifler (chafa, ANSI sanatı)", mobile: "yes", termux: "yazı tipine bağlı", termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Terminal",  feature: "Fare modlu TUI'lerde dokunuş tıklama sayılır", mobile: "yes", termux: "yes",        termius: "no", connectbot: "kısmi", serverbox: "Belgelerde belirtilmemiş", blink: "kısmi" },
      { category: "Terminal",  feature: "Nerd Font / powerline glif oluşturma",       mobile: "yes",     termux: "yapılandırılabilir", termius: "kısmi", connectbot: "yapılandırılabilir", serverbox: "yapılandırılabilir", blink: "yapılandırılabilir" },
      { category: "Oturumlar", feature: "Eşzamanlı birden çok SSH oturumu",          mobile: "en fazla 8", termux: "yes", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Oturumlar", feature: "Izgara bölme düzeni",                       mobile: "yes",    termux: "tmux ile",     termius: "Sekmeler ve bölünmüş görünüm", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Oturumlar", feature: "tmux uyumlu kaydırma",                     mobile: "yes",    termux: "yes",          termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "kısmi", blink: "tmux (mouse on)" },
      { category: "Oturumlar", feature: "Yeniden bağlanmada tmux reattach ipuçları", mobile: "yes",   termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Oturuma otomatik katılma", blink: "tmux attach" },
      { category: "Oturumlar", feature: "Ajan uyarıları (Claude Code / Codex)",      mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "OSC 7501", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "Chat’te Claude Code veya Codex için takip mesajlarını sıraya alma", mobile: "Android · bölme başına 16", termux: "Belgelerde belirtilmemiş", termius: "Belgelerde belirtilmemiş", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "Oturum listesini gösteren süregelen bildirim", mobile: "Android", termux: "kısmi",   termius: "no", connectbot: "Android", serverbox: "Android", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "Ön plan servisi ve wake lock",              mobile: "Android", termux: "yes",         termius: "kısmi", connectbot: "Android", serverbox: "Android", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "Geri çekilmeli otomatik yeniden bağlanma",  mobile: "yes",    termux: "autossh ile",  termius: "yes", connectbot: "Otomatik yeniden bağlanma", serverbox: "Otomatik yeniden bağlanma", blink: "Belgelerde belirtilmemiş" },
      { category: "Dosyalar",  feature: "Yerleşik SFTP dosya aktarımı arayüzü",      mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Z-Modem (SFTP yok)", serverbox: "yes", blink: "Files.app" },
      { category: "Dosyalar",  feature: "Çift bölmeli yerel + uzak gezgin",          mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Belgelerde belirtilmemiş", serverbox: "kısmi", blink: "Belgelerde belirtilmemiş" },
      { category: "Dosyalar",  feature: "Yükleme / indirme kuyruğu",                mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Belgelerde belirtilmemiş", serverbox: "kısmi", blink: "Files.app" },
      { category: "Dosyalar",  feature: "Uzak yeniden adlandır / sil / oluştur",     mobile: "yes",    termux: "sftp",           termius: "yes", connectbot: "CLI ile", serverbox: "yes", blink: "Files.app" },
      { category: "Dosyalar",  feature: "Uzak dosya izinleri görünümü",              mobile: "yes",    termux: "sftp (ls -l)",           termius: "Belgelerde belirtilmemiş", connectbot: "CLI ile", serverbox: "yes", blink: "CLI ile" },
      { category: "Dosyalar",  feature: "Her ana bilgisayar için ada veya tarihe göre sıralama", mobile: "yes", termux: "no", termius: "kısmi", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Tüneller",  feature: "Yerel port yönlendirme",                   mobile: "yes",    termux: "CLI ile",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tüneller",  feature: "Sunucu profiliyle kaydedilen tüneller",     mobile: "yes",    termux: "ssh config ile", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tüneller",  feature: "Çalışma zamanında tünel ekle / kaldır",    mobile: "yes",     termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "ControlMaster" },
      { category: "Anahtarlar", feature: "Parola ile kimlik doğrulama",              mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Anahtarlar", feature: "Özel anahtarla kimlik doğrulama",          mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Anahtarlar", feature: "Cihazda anahtar oluşturma",                mobile: "yes",    termux: "ssh-keygen ile", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Anahtarlar", feature: "Oluşturulan genel anahtarı paylaş / kaydet", mobile: "yes", termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Belgelerde belirtilmemiş", blink: "ssh-copy-id" },
      { category: "Yedekleme", feature: "Sunucu yedeğini dışa / içe aktar",         mobile: "yes",    termux: "termux-backup ile", termius: "Pro bulut kasası", connectbot: "JSON", serverbox: "yes", blink: "iCloud (İsteğe bağlı eşitleme)" },
      { category: "Yedekleme", feature: "Şifreli yerel yedek dosyası",              mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Yedekleme", feature: "Hesap gerekmez",                            mobile: "yes",    termux: "yes",          termius: "kısmi", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Gizlilik ve maliyet", feature: "Ücretsiz SSH, SFTP ve yerel port yönlendirme",                 mobile: "yes",    termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + Tüneller", serverbox: "yes", blink: "Ücretsiz deneme" },
      { category: "Gizlilik ve maliyet", feature: "Reklam yok",                      mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Gizlilik ve maliyet", feature: "Analitikten çıkma seçeneği",      mobile: "yes", termux: "analitik yok", termius: "kısmi", connectbot: "GitHub · analitik yok", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Gizlilik ve maliyet", feature: "Yalnızca yerel veriler (bulut eşitlemesi yok)", mobile: "yes", termux: "yes", termius: "Starter", connectbot: "Yedekleme (Android)", serverbox: "İsteğe bağlı eşitleme", blink: "İsteğe bağlı eşitleme" },
      { category: "Gizlilik ve maliyet", feature: "Güvenli ekran (ekran yakalamayı engelle)", mobile: "Android · iOS (kayıt ve yansıtma)",  termux: "no",         termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "Eternal Terminal (dayanıklı oturumlar)",  mobile: "yes",    termux: "CLI ile",      termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "SSH üzerinden otomatik etserver kurulumu", mobile: "yes",   termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "tmux oturum yöneticisi",                  mobile: "yes",    termux: "CLI ile",      termius: "no", connectbot: "CLI ile", serverbox: "yes", blink: "CLI ile" },
      { category: "Oturumlar", feature: "tmux oturumlarını etikete göre arama", mobile: "Android · iOS (TestFlight)", termux: "Belgelerde belirtilmemiş", termius: "Belgelerde belirtilmemiş", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Oturumlar", feature: "herdr ve Zellij oturum yöneticileri",     mobile: "yes"    , termux: "CLI ile",     termius: "no", connectbot: "CLI ile", serverbox: "CLI ile", blink: "CLI ile" },
      { category: "Oturumlar", feature: "Takılmış bir ajana tek dokunuşla yanıt",  mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "Belgelerde belirtilmemiş", blink: "Belgelerde belirtilmemiş" },
      { category: "Eklentiler", feature: "Eklenti desteği",                        mobile: "yes",    termux: "paketlerle",   termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" },
      { category: "Eklentiler", feature: "İstek üzerine kurulan eklenti kataloğu", mobile: "yes",    termux: "no",           termius: "no", connectbot: "Belgelerde belirtilmemiş", serverbox: "yes", blink: "Belgelerde belirtilmemiş" }
    ],
    agentAppsHeading: "Mobile SSH ile yapay zeka kodlama ajanı uygulamaları",
    agentAppsIntro:
      "Mobile SSH doğrudan SSH üzerinden bağlanır. Android ve iOS aynı sunucuyu ve soketi kullandığında tmux oturum etiketlerini paylaşır. Android’de Chat üzerinden Claude Code veya Codex çalışırken ya da onay beklerken yeni mesajları sıraya alabilirsiniz. Chat mesajları asıl görüşmeye sırayla gönderir. Görüşme değişirse veya bağlantı kesilirse kuyruk duraklar.",
    agentAppsRows: [
      { feature: "Ajanla sohbet veya canlı döküm", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Ajan meşgulken mesajları sıraya alma", mobile: "Android · Panel başına 16", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Belgelenmemiş", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Birden fazla kodlama ajanını destekler", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "yalnızca Codex", claude: "yalnızca Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Desteklenen sağlayıcılar", paseo: "Desteklenen sağlayıcılar + ACP" },
      { feature: "Kendi makinende çalışır (sağlayıcı bulutunda değil)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Doğrudan SSH — bulut aktarımı yok", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Yalnızca bilgisayarda", paseo: "Yalnızca bilgisayarda/CLI ile" },
      { feature: "Genel SSH terminali (herhangi bir komutu çalıştır)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Eşleştirilmiş bilgisayar terminali", t3code: "Eşleştirilmiş makinenin terminali", paseo: "Arka plan hizmeti üzerinden terminal" },
      { feature: "SFTP dosya aktarımı", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Belgelenmemiş", happy: "no", moshi: "Çelişkili belgeler", orca: "Yalnızca bilgisayarda", t3code: "Belgelenmemiş", paseo: "Belgelenmemiş" },
      { feature: "Yerel port yönlendirme", mobile: "yes", cursor: "Belgelenmemiş", copilot: "Belgelenmemiş", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Geliştirme önizlemeleri (Pro)", orca: "Yalnızca bilgisayarda", t3code: "Yalnızca bilgisayarda", paseo: "HTTP hizmet önizlemeleri" },
      { feature: "tmux oturum yöneticisi", mobile: "yes", cursor: "Belgelenmemiş", copilot: "Belgelenmemiş", chatgpt: "no", claude: "no", onepilot: "Belgelenmemiş", happy: "no", moshi: "Pro", orca: "Belgelenmemiş", t3code: "Belgelenmemiş", paseo: "Belgelenmemiş" },
      { feature: "Kendi kurduğunuz bir ajanla çalışır", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Ajan bildirimleri (bağlı ajan girdi beklediğinde)", mobile: "yes", cursor: "yes", copilot: "Belgelenmemiş", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect hesabı", paseo: "yes" },
      { feature: "Ajan istemlerini tek dokunuşla onayla/reddet", mobile: "yes", cursor: "Bir kez izin ver (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Denemeden sonra Pro", orca: "Desteklenen ajanlar", t3code: "yes", paseo: "Desteklenen ajanlar" },
      { feature: "Sıfır sunucu veya SSH kurulumu", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Bilgisayarla eşleştirme", moshi: "no", orca: "Bilgisayarla eşleştirme", t3code: "Sunucu + eşleştirme", paseo: "Arka plan hizmeti + eşleştirme" },
      { feature: "Android ve iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yalnızca iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Hesap gerekmez", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay hesap gerektirir", t3code: "LAN/Tailscale; T3 Connect hesap gerektirir", paseo: "yes" },
      { feature: "Pro paywall yok (tüm özellikler ücretsiz)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "ücretsiz katman", claude: "no", onepilot: "no", happy: "ücretsiz katman", moshi: "no", orca: "yes", t3code: "ücretsiz katman", paseo: "yes" },
      { feature: "Açık kaynak", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat için sunucuda Python 3.8 veya üzeri gerekir. Mesaj veya dosya göndermek için ayrıca ajanın kancaları gerekir. Happy, Orca, T3 Code ve Paseo yardımcı yazılıma bağlanır. ChatGPT (Codex Remote) ve Claude (Remote Control), bilgisayarınızda çalışan kendi ajanlarını yönetmenizi sağlar.",
    agentAppsSourcesNote: "Grok Build (Cursor) için Cloud Agents içeren bir plan gerekir. Remote Control bilgisayarınızda araç çalıştırabilir. GitHub Mobile ile yerel Copilot CLI oturumundan gelen istekleri onaylayabilirsiniz. Kuruluş ilkeleri izin veriyorsa ücretli Copilot planları bulut görevlerini, kendi sunucunuzdaki GitHub Actions çalıştırıcılarını ve Claude ile Codex önizlemelerini destekler. Moshi, Google Play’de SFTP desteğinden söz ederken belgelerinde SCP ile yüklemeyi anlatır. Ajan sağlayıcıları ayrıca ücret alabilir. 31 Aralık 2026 tarihinde kontrol edildi.",
  },
  privacy: {
    metaTitle: "Gizlilik Politikası | Mobile SSH",
    metaDescription:
      "Mobile SSH Android/iOS'ta verileri, kimlikleri, yedekleri, SSH/VPN trafiğini, dosyaları, sesi, istem şablonlarını, analitik ve izinleri nasıl işler.",
    eyebrow: "Gizlilik",
    h1: "Gizlilik Politikası",
    intro:
      "Mobile SSH yapılandırmayı cihazınızda saklar ve seçtiğiniz sunucu/hizmete bağlanır. Mobile SSH hesabı veya bulut eşitlemesi gerekmez. Android ve iOS’ta isteğe bağlı VPN seçilen cihaz trafiğini ayarladığınız sunucudan geçirir. Android'de deneysel sesli asistan telefonunuzda bir konuşma modeli çalıştırabilir, deneysel istem şablonları da kendi sunucularınızda zamanlanmış olarak çalışabilir; ikisi de siz açana kadar kapalı kalır.",
    sections: [
      {
        heading: "Cihazınızda saklanan bilgiler",
        body: "Kayıtlı veriler sunucu profillerini, kimlik bilgilerini, özel anahtarları, host kimliklerini, atlama sunucularını, tünel kurallarını, oturum görüntülerini, giriş geçmişini, dosya yollarını, klasör erişim izinlerini ve uygulama ayarlarını içerir. Android ve iOS ayrıca VPN/proxy yapılandırmalarını ve bunların gizli bilgilerini saklar. iOS gizli bilgiler için Keychain kullanır. Android envanteri Keystore destekli bir anahtarla şifreler; ancak şifreleme kullanılamıyorsa düz metin olarak kaydedebilir. WireGuard, Shadowsocks ve OpenVPN profillerinin saklanması şifreleme gerektirir. Android bulut yedeklemesi kapalıdır. İsteğe bağlı hata ayıklama günlükleri yerel olarak saklanır. Android ayrıca istem şablonlarını ve taslakları (şifreli), kodlama ajanı Sohbet sayfalarının son hallerini ve istem çalıştırma sonuçlarını (en fazla 30 gün tutulur, yedeklere girmez), uygulama içi tarayıcının yer imlerini ve geçmişini, VPN kurulumunun hatırlamasını istediğiniz bulut kimlik bilgilerini (Keystore ile şifreli, eklentilere asla verilmez) ve indirdiğiniz konuşma modellerini saklar."
      },
      {
        heading: "Ağ üzerinden gönderilen bilgiler",
        body: "SSH giriş bilgisi kimlik kontrolünden sonra ayarlı sunucu/bastionlara gider. Terminal, SFTP, VNC ve yönlendirme seçtiğiniz hedefe gider. Eklenti kataloğu/indirme ayarlı kaynağa erişir. Android ve iOS VPN/proxy, başka uygulama trafiği ve DNS'yi rotaya göre SSH, WireGuard, Shadowsocks veya OpenVPN üzerinden taşır. Bu trafik Mobile SSH analitiğine veya bulut depolamaya gönderilmez. Cihaz üzerindeki bir konuşma modeli için İndir'e dokunduğunuzda uygulama dosyayı Hugging Face'ten alır; Hugging Face sesinizi, sunucularınızı veya kimlik bilgilerinizi değil, sıradan bir indirme isteğini alır. İsteğe bağlı VPN kurulumu eklentisiyle uygulama, girdiğiniz bulut kimlik bilgilerini kullanarak sunucu oluşturma, denetleme veya silme isteklerini telefondan doğrudan seçtiğiniz bulut sağlayıcısına gönderir."
      },
      { heading: "Doğrudan bağlantılar (Android)", body: "Telnet, parolaları ve verileri şifrelemeden gönderir. Yalnızca güvendiğiniz ağlarda kullanın. Kayıtlı SSH kimlik bilgileri ayrı tutulur." },
      { heading: "Android'de sesli asistan (deneysel)", body: "Sesli asistan deneyseldir ve varsayılan olarak kapalıdır; Ayarlar'dan etkinleştirene kadar hiçbir şey yapmaz. Mikrofon yalnızca başlattığınız bir konuşma etkinken, bir mikrofon düğmesini basılı tutarken veya bir ses profili kaydederken kayıt yapar; bir konuşma dinleyebildiği sürece Android bir bildirim gösterir. Bu telefondaki Gemma ile konuşma cihazda tanınır ve yanıtlanır: ses ve dökümler Mobile SSH'e, bir ses sunucusuna veya Google'a gönderilmez. Gemma'nın önerdiği komutlar yalnızca konuşmanın denetlediği sunucuda ve yalnızca siz onayladıktan sonra çalışır; kısa bir salt okunur denetim listesi bunun dışındadır. Claude Code veya Codex için dikte ettiğiniz bir istem, sunucunuzdaki o ajana ancak siz onayladıktan veya Gönder'e dokunduktan sonra yazılır; ajan onu terminaline yazılmış bir istem gibi işler ve hesabınızla kendi sağlayıcısına gönderir. Yanıtlar telefonunuzda yüklü metin okuma sesleriyle seslendirilir; bir ses eksikse uygulama telefonunuzun konuşma motorundan onu indirmesini isteyebilir. Kendi çalıştırdığınız bir ses sunucusuyla ses, dökümler ve yanıtlar o sunucuya gider: uygulama onu kayıtlı sunucularınızdan birine kurduysa SSH bağlantınız üzerinden, özel bir ses sunucusu adresi girdiyseniz şifreli bir bağlantı (wss) üzerinden. Bu sunucu bunları orada yapılandırdığınız konuşma veya yapay zekâ sağlayıcılarına, onların koşullarıyla gönderebilir. ElevenLabs sesini kullanırsanız telefon, ElevenLabs eklentisinde kayıtlı API anahtarıyla ElevenLabs'ten tek kullanımlık bir belirteç alır ve ses sunucunuza yalnızca bu belirteci iletir; sunucu yanıt metnini seslendirilmesi için ElevenLabs'e gönderir. Android konuşma tanıma ve klavyeyle sesli yazma, telefonunuzun konuşma sağlayıcısı tarafından yürütülür ve çevrimiçi hizmetler kullanabilir. Ses eşleştirme için bir ses profili yalnızca ses sunucunuza gönderilir ve orada saklanır. Ses kaydı asla analitiğe gönderilmez; hata ayıklama kayıtları onu yalnızca bunu ayrıca açarsanız içerir." },
      { heading: "Android'de istem şablonları (deneysel)", body: "İstem şablonları, Ayarlar'dan açana kadar kapalı kalan deneysel bir özelliktir. Şablonlar telefonda şifreli saklanır ve yedeklere dahil edilmez. Kayıtlı bir sunucuda şablon varsa uygulama o sunucudaki ev klasörünüze küçük bir yardımcı program kurar ve kullanıcı crontab'ınıza, yardımcıyı her dakika çalıştıran işaretli bir satır ekler. Yardımcı, şablonların ve çalıştırma sonuçlarının kopyalarını sunucuda tutar ve onları orada zaten kurulu ve oturum açılmış Claude Code veya Codex komut satırı aracıyla çalıştırır; bu araç istemi ve okuduğu dosyaları hesabınızla ve o sağlayıcının koşullarıyla kendi sağlayıcısına gönderir. Çalıştırmalar salt okunurdur. Telefon bağlandığınızda şablonları SSH üzerinden eşitler, sonuçları okur ve sonuçları en fazla 30 gün şifreli tutar. Gemma ile şablon yazmak veya düzeltmek telefonda gerçekleşir. Sunucudan kaldır, yardımcıyı ve crontab satırını siler; sunucuda tutulan şablonları ve çalıştırma geçmişini de silebilir. Mobile SSH şablonlarınızı, istemlerinizi veya sonuçlarınızı almaz." },
      { heading: "Android'de kodlama ajanı Sohbeti", body: "Claude Code veya Codex konuşmalarını göstermek için uygulama sunucunuza küçük bir yardımcı program yükler ve ajanların oturum dosyalarını orada SSH üzerinden okur. Yardımcı, konuşma sayfalarını ev klasörünüzde önbelleğe alabilir; telefon da son sayfaları uygulamanın özel depolamasında en fazla 30 gün, yedeklerin dışında tutar. Ajan kancalarını kurarsanız yardımcı, o sunucudaki ajanların kanca ayarlarına Mobile SSH girdileri ekler. Sohbet'ten gönderdiğiniz metin sunucunuzdaki o ajana iletilir ve ajan onu terminaline yazılmış bir istem gibi işler. Mesajlar gönderilene veya silinene kadar bölmenin belleğinde bekler. Bölme kapanınca sıra temizlenir." },
      { heading: "Android'de bulut VPN kurulumu", body: "İsteğe bağlı VPN kurulumu eklentisi, size ait bir bulut hesabında WireGuard sunucusu oluşturur. Girdiğiniz kimlik bilgileri, yalnızca o sağlayıcıya giden istekleri imzalamak için uygulamanın kendisi tarafından kullanılır; eklentiler bunları almaz. Hatırlanmasını seçerseniz bu cihazda Android Keystore şifrelemesiyle saklanır. Sunucu, yapılandırması ve tüm ücretler, siz silene kadar bulut hesabınıza aittir. Dışa aktarılan bir istemci yapılandırması veya QR kodu özel anahtar içerir." },
      {
        heading: "Dosya aktarımı ve depolama erişimi",
        body: "Aktarım genel depolama izni olmadan seçilen dosya/klasörleri kullanır. Android verilen klasör erişimini korur. iOS uygulama klasörünü veya hatırlanan Dosyalar klasörünü kullanır; sistem arayüzlerinden belge, fotoğraf ve paylaşım alır. Dosya sağlayıcısı kendi bulutunda saklayabilir. Açma/paylaşma seçtiğiniz uygulama veya hedefe gönderir."
      },
      {
        heading: "Günlükler ve sorun giderme",
        body: "Bağlanırken giriş denemeleri yerel kaydedilir. Hata kaydı isteğe bağlıdır: Android her tuşu, parolaları da içereceğini bildirir ve arşiv çıkarır. iOS adres, hata, yeniden bağlantı, ağ değişimi ve tmux tanısını kaydeder. Paylaşmadan inceleyin; sunucu ayrıntısı ve Android'de yazılmış sırlar içerebilir."
      },
      { heading: "Kullanım analizi", body: "Android ve iOS her cihazda açık onay ister. Yedekler bu onayı taşımaz. Analiz etkinleştirildiğinde Android’de Mobile SSH, uygulamayı geliştirmek için özellik etkileşimlerini (VPN/proxy kullanımı ve terminal çoklayıcı türü dahil), bağlantı tanılama verilerini, uygulama ve işletim sistemi sürümlerini, cihaz modelini, dili ve geçici bir oturum kimliğini HTTPS üzerinden Aptabase'e gönderir. iOS uygulama açılışı, bağlantı, anahtar oluşturma, çoklayıcı değişimi ve uzak masaüstü için benzer cihaz ve oturum bilgileri gönderir. VPN kullanımı hariçtir. Aptabase, ülke veya bölgeyi ve günlük takma adlı bir tanımlayıcıyı belirlemek için isteğin IP adresini ve User-Agent bilgisini işler; orijinal IP adresini veya User-Agent bilgisini analiz verileriyle birlikte saklamaz. Olaylar; gezinme trafiği, DNS sorguları, sunucu adresleri, kullanıcı adları, kimlik bilgileri, komutlar, dosya içerikleri, ses kayıtları, dökümler, istemler veya şablonlar içermez. Tüm özellikler analiz olmadan çalışır. Ayarlardan analizi kapatınca veri toplama durur, bekleyen olaylar silinir ve etkin istekler iptal edilmeye çalışılır. Aptabase’e ulaşan veriler silinmez. [Aptabase'in veri işleme sözleşmesine](https://aptabase.com/legal/dpa) bakın." },
      {
        "heading": "Dışa aktardığınız yedekler",
        "body": "Android ve iOS’ta tam yedekler envanteri, ayarları, VPN ve proxy profillerini ve bunların gizli bilgilerini içerir. Parola dosyayı şifreler; yoksa parola ve özel anahtar açık metindir. Kaydetme/paylaşma hedefini siz seçersiniz. SSH güveni, etkin oturum ve sistem klasör izni dışarıda kalır. Önizleme uygulanacak bölümleri ve güvenlik ayarlarını gösterir. İstem şablonları, indirilen konuşma modelleri, ses sunucusu ayarları, VPN kurulumu kimlik bilgileri ve önbellekteki Sohbet veya çalıştırma geçmişi dahil edilmez. Yavaş bağlantı modu ve USB HID ayarları ilk cihazda kalır ve Android yedeklerine dahil edilmez."
      },
      {
        "heading": "Android VPN yönlendirmesi",
        "body": "Cihaz VPN'i Android onayı ister ve durdurulana veya sistem bitirene kadar sürer. Tek cihaz VPN'i, yanında yerel SOCKS olabilir. SSH TCP/DNS taşır, diğer SSH yönlü UDP engellenir. Durdurma, değiştirme veya uygulamayı bitirme eski VPN korumasını sona erdirir; sürekli açık/kilitleme garantisi yoktur."
      },
      { heading: "Sesli asistan (iOS)", body: "Yerel modda dikte ve yanıtlar cihazda kalır. Sunucu modunda mesajlar ses hizmetinize SSH ile gönderilir. Görünen terminal çıktısının paylaşımı varsayılan olarak açıktır. Hassas veriler için kapatın. Siri asistanı açabilir. Ayrı çevrimdışı soru eylemi terminale erişemez. Siri konuşmanızı çevrimiçi işleyebilir." }
    ],
    permissionsHeading: "İzinler",
    permissions: [
      { label: "İnternet", body: "SSH, dosya, masaüstü, VPN, eklenti bağlantıları ve açık analitik için kullanılır." },
      { label: "Wake lock ve Wi-Fi lock", body: "cihaz uykudayken etkin SSH oturumlarını canlı tutmak için Android'de kullanılır." },
      { label: "Ön plan servisi ve bildirimler", body: "arka planda etkin bağlantıları yönetmek için Android'de kullanılır; iOS'ta bildirimler ajan uyarıları için kullanılır." },
      { label: "Dosya erişimi", body: "sistem klasör/belge/fotoğraf seçicileriyle verilir; iOS dış Dosyalar klasörünü hatırlar. İki platform da genel depolama izni istemez." },
      {
        "label": "VPN onayı (Android / iOS)",
        "body": "yerleşik VPN cihaz trafiğini yönlendirmeden gerekir. Yalnız SOCKS proxy VPN yuvasını kullanmaz. iOS, VPN yapılandırmasını yüklemek için ayrıca izin ister. Yedeği geri yüklemek VPN izni vermez."
      },
      {
        "label": "USB ve NFC (Android)",
        "body": "FIDO2 fiziksel anahtarla kayıt veya SSH imzası için kullanılır; gerektiğinde USB izni, dokunma/PIN onayı istenir."
      },
      { label: "USB seri port / UART · USB HID (Android)", body: "Android her USB adaptörü veya HID cihazı için erişim ister. Uygulama HID raporlarını cihazda işler ve bağlantı kesildiğinde görüntülenen geçmişi siler." },
      { label: "Bluetooth (Android)", body: "Yakındaki cihazlar izni, eşleştirilmiş bir Bluetooth Classic SPP cihazını seçip bağlanmanızı sağlar. Uygulama cihaz taraması yapmaz ve konum istemez." },
      { label: "Mikrofon (Android)", body: "yalnızca başlattığınız sesli konuşmalar ve bas-konuş için ve bir ses profili kaydetmek için kullanılır. Bir konuşma dinleyebildiği sürece bir bildirim gösterilir." },
      { label: "Ses ayarları (Android)", body: "asistanı telefon, hoparlör, kulaklık veya araç sesi üzerinden çalmak için kullanılır." },
      { label: "Varsayılan asistan (Android, isteğe bağlı)", body: "Mobile SSH'i telefonun asistanı olarak seçerseniz kulaklıkta uzun basış, telefon kilitliyken de bir konuşmayı başlatabilir veya sürdürebilir; konuşma metni kilidi açana kadar gizli kalır." },
      { label: "Arka planda veri aktarımı (Android)", body: "ekranından ayrıldığınızda rehberli bir VPN kurulumunun çalışmaya devam etmesini sağlar." },
      { label: "Mikrofon (iOS)", body: "Dikteyi kullanmak için iOS Ayarları’nda mikrofon ve konuşma tanıma erişimine izin verin veya mesajınızı yazın. SSH ses hizmeti · Göndermeden önce metni gözden geçirin. Dikte, Apple’ın konuşma tanıma özelliğini kullanır ve Apple’a ses gönderebilir." }
    ],
    securityHeading: "Güvenlik sorumlulukları",
    securityBody:
      "Cihazı ve dışa aktarılan yedekleri koruyun. Yeni SSH sunucu anahtarını kendiniz doğrulamak için ilk bağlantıdan önce Android veya iOS’ta otomatik güveni kapatın. Parmak izini güvenilir bir kanaldan yöneticinizle karşılaştırın. Kaydı değiştirmeden anahtar değişimini araştırın. Güvenli ekran Android'de ekran görüntülerini ve kaydı engeller; iOS uygulama geçiş önizlemesi ve kayıt/yansıtmayı gizler, elle ekran görüntüsünü engelleyemez.",
    contactHeading: "İletişim",
    contactBody: "Destek iletişimi: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Belgeler | Mobile SSH",
    metaDescription: "Android ve iOS'taki Mobile SSH için son kullanıcı belgeleri.",
    eyebrow: "Kullanıcı kılavuzu",
    h1: "Mobile SSH belgeleri",
    intro:
      "Platform farklarıyla SSH kimliği/atlamalar, terminal/VNC, çoklayıcı, SFTP, yedek, yerel tünel ve Android VPN kılavuzları.",
    cards: [
      { slug: "getting-started",  title: "Başlarken",        text: "Kurun, kimlik doğrulayın, atlama/anahtar ayarlayın ve yapılandırmayı yedekleyin." },
      { slug: "terminal",         title: "Terminal",          text: "Terminal, tmux, herdr, Zellij, ajan uyarısı ve VNC masaüstü kullanın." },
      { slug: "file-transfer",    title: "Dosya aktarımı",   text: "Dosya aktarın, klasörleri hatırlayın, oturuma veya başka uygulamaya paylaşın." },
      { slug: "port-forwarding",  title: "Port yönlendirme", text: "Yerel tünel ve Android SSH VPN, SOCKS5, WireGuard, Shadowsocks, OpenVPN ayarlayın." },
      { slug: "troubleshooting",  title: "Sorun giderme",    text: "Kimlik, atlama, terminal, aktarım, yedek ve VPN sorunlarını tanılayın." },
      {"slug":"cloud-vpn","title":"Bulut sanal makineleri ve wg-easy","text":"Genel IP adresli bir sanal makine oluştur, SSH ile bağlan ve wg-easy kur; eklenti kullanılabilirliği ve kaynak silme işlemleri de açıklanıyor."}
    ]
  },
  docsNav: {
    home: "Belgeler ana sayfa",
    gettingStarted: "Başlarken",
    terminal: "Terminal",
    fileTransfer: "Dosya aktarımı",
    portForwarding: "Port yönlendirme",
    troubleshooting: "Sorun giderme",
    cloudVpn: "Bulut sanal makineleri ve wg-easy"
  },
  about: {
    metaTitle: "Hakkında | Mobile SSH",
    metaDescription: "Mobile SSH hakkında: Android ve iOS SSH istemcisinin sürümü, yazarı, lisansı ve açık kaynak bildirimleri.",
    eyebrow: "Hakkında",
    h1: "Mobile SSH hakkında",
    intro: "Android/iOS için SSH, SFTP, VPN, VNC ve çoklayıcılar; yerel yedek, doğrulanmış kimlikler ve atlama sunucuları. Android donanım güvenlik anahtarlarını da içerir.",
    appHeading: "Uygulama hakkında",
    versionLabel: "Sürüm",
    iosChannel: "Özel TestFlight betası",
    authorLabel: "Yazar",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Lisans",
    licenseValue: "Apache 2.0",
    websiteLabel: "Web sitesi",
    privacyLabel: "Gizlilik politikası",
    privacyLinkText: "Gizlilik politikası",
    noticesHeading: "Açık kaynak bildirimleri",
    noticesIntro: "Mobile SSH aşağıdaki açık kaynak kütüphaneler ve üçüncü taraf bileşenler üzerine kurulmuştur. Her biri kendi lisansı kapsamında kullanılır.",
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
    openvpnSourceHeading: "OpenVPN kaynak kodu",
    openvpnSourceBody: "OpenVPN 3 Core, MPL 2.0 kapsamında kullanılır. Kapsanan kaynak kodunu ve bağımlılıkların tam sürümlerini, lisans metinlerini ve yerel derleme bilgilerini indirin.",
    openvpnSourceLabel: "Kaynak kodu arşivini indir",
    certificatesHeading: "Sertifikalar",
    apkCertificateLabel: "Doğrudan yüklenen APK'nın imzalama sertifikası (PEM)",
    apkCertificateBody: "Bu genel sertifika, Mobile SSH'nin doğrudan yüklenen APK'sını imzalayanı tanımlar. Google Play, indirmeleri farklı bir sertifikayla imzalayabilir.",
    serverCertificateBody: "SSH ve VPN sunucu sertifikaları, sunucu yöneticinizden veya VPN sağlayıcınızdan gelmelidir. Parmak izlerini güvenilir bir kanal üzerinden doğrulayın; bu imzalama sertifikası bir VPN CA'sı değildir.",
    signingHelpLabel: "Android imzalama belgeleri",
    contactHeading: "İletişim",
    contactBody: "Destek iletişimi: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
