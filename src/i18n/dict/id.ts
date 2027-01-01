import type { Dict } from "../types";

export const id: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Bahasa",
    languageSwitcher: "Ubah bahasa"
  },
  nav: {
    blog: "Blog",
    home: "Beranda",
    features: "Fitur",
    docs: "Dokumentasi",
    compare: "Perbandingan",
    about: "Tentang",
    privacy: "Privasi"
  },
  footer: {
    discordCommunity: "Komunitas Mobile SSH di Discord",
    beta: "Uji coba beta",
    tagline: "Alur kerja SSH, SFTP, dan terminal yang fokus untuk perangkat Android dan iOS.",
    documentation: "Dokumentasi",
    comparison: "Perbandingan",
    privacy: "Privasi",
    contact: "Kontak",
    feedback: "Umpan Balik"
  },
  home: {
    metaTitle: "Mobile SSH — Klien SSH untuk Android & iOS",
    metaDescription:
      "Kelola sesi SSH, bagikan label tmux, dan transfer berkas melalui SFTP di Android dan iOS. Antrekan pesan di Android atau buka asisten dengan Siri di iPhone.",
    eyebrow: "Klien SSH untuk Android & iOS",
    h1: "Mobile SSH",
    intro:
      "Kelola server dengan SSH, SFTP, dan VNC. Temukan sesi tmux berdasarkan label di Android atau iOS. Antrekan pesan lanjutan untuk Claude Code atau Codex di Android, atau minta Siri membuka asisten suara di iPhone.",
    versionLine: "{count} bahasa · Kode sumber Android {version} · iOS {iosVersion} · Beta privat TestFlight",
    ctaDocs: "Baca dokumentasi",
    ctaPlay: "Dapatkan di Google Play",
    ctaIos: "Dapatkan beta iOS di TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone & iPad",
    advantagesHead: "Mengapa Mobile SSH",
    advantagesIntro: "Dirancang untuk menjawab hal-hal yang biasa keliru pada klien SSH ponsel.",
    advantages: [
      { title: "Tanpa tingkatan Pro, tanpa iklan", text: "Semua fitur ada di aplikasi yang sama. Tidak ada paywall yang menyembunyikan alur kerja penting di balik upgrade Pro, tidak ada banner iklan di terminal." },
      { title: "Kredensial di perangkat Anda", text: "Server dan kredensial tersimpan tetap berada di perangkat Anda. Mobile SSH tidak mewajibkan akun atau brankas cloud; server dan akun cloud yang Anda hubungkan tetap milik Anda." },
      { title: "Host tersimpan, terhubung dengan satu ketuk", text: "Tambahkan host sekali dan hubungkan kembali dengan satu ketuk — termasuk kunci, port, dan tunnel yang sudah dikonfigurasi." },
      { title: "Peringatan agen, dan satu ketuk untuk menjawab", text: "Ketahui persis saat Claude Code, Codex, atau agen lain membutuhkan Anda: panel berubah kuning amber, lencana di bilah alat menghitung siapa saja yang menunggu, dan daftar Agents menjawab pertanyaannya dengan satu ketuk — tanpa perlu mengetik di terminal." },
      { title: "Tombol terminal di atas keyboard", text: "Baris berisi tiga belas tombol — ESC, TAB, CTRL, panah, Home, End, PgUp, PgDn — yang membungkus ke baris kedua alih-alih digulir, jadi tidak ada yang tersembunyi di luar layar. Tambahkan F1–F12, kombinasi Ctrl, atau escape sequence buatan Anda sendiri dari palet preset." },
      { title: "Penerusan port tanpa perintah", text: "Tunnel melekat pada profil server dan otomatis aktif saat tersambung." },
      { title: "Bertahan saat layar terkunci dan roaming", text: "Beri satu server tersimpan beberapa alamat — IP LAN rumah dan IP VPN — dan Mobile SSH menghubungi mana pun yang merespons, mencoba alamat terakhir yang berhasil lebih dulu, lalu menyambung ulang begitu jaringan berubah. Di Android, layanan latar depan dan wake lock menjaga shell tetap hidup saat layar mati; di iOS, penyambungan ulang otomatis plus attach otomatis tmux mengembalikan Anda ke tempat terakhir Anda bekerja." },
      { title: "Eternal Terminal", text: "Transport ET opsional menjaga shell jarak jauh tetap hidup saat koneksi jaringan terputus, perangkat tidur, dan IP berubah. Tidak ada etserver di host? Mobile SSH dapat memasangnya untuk Anda melalui SSH." },
      { title: "Perluas dengan plugin", text: "Telusuri katalog publik dan pasang plugin sesuai kebutuhan untuk menambah alur kerja baru. Setiap plugin diunduh dan diverifikasi SHA-256 ke penyimpanan privat aplikasi." }
    ],
    sectionAHead: "Dirancang untuk pekerjaan SSH seluler",
    sectionAIntro:
      "Mobile SSH memendekkan jalur administrasi umum: simpan server, sambungkan, jaga sesi tetap hidup, pindahkan berkas saat diperlukan, dan kembali cepat ke terminal aktif.",
    features: [
      { title: "Terminal SSH", text: "Terminal xterm-256color dengan warna sejati 24-bit, huruf miring, pencarian di dalam terminal, integrasi shell OSC 133, dan penyesuaian ukuran teks dengan cubit — plus font dan skema warna yang dapat dikonfigurasi serta glyph powerline/ikon Nerd Font di Android dan iOS." },
      { title: "Koneksi langsung (Android)", text: "Akses konsol melalui USB/UART atau perangkat Bluetooth Classic yang disandingkan, atau periksa laporan USB HID. Gunakan Telnet hanya di jaringan tepercaya. Semua opsi ini awalnya nonaktif." },
      { title: "Kisi multi-sesi", text: "Hingga delapan sesi SSH dalam kisi yang dapat diubah ukurannya — ketuk panel untuk fokus, ketuk ganda untuk layar penuh, cubit untuk ubah ukuran teks." },
      { title: "Tautan yang dapat diklik", text: "URL di terminal digarisbawahi dan terbuka di peramban dengan satu ketuk — tanpa menyalin atau berpindah aplikasi." },
      { title: "Folder dan nama server", text: "Atur server tersimpan ke dalam grup yang dapat diciutkan, dan beri sebuah server nama yang ditampilkan menggantikan alamatnya. Alamatnya muncul kembali setiap kali sebuah nama menjadi ambigu, sehingga barisnya tidak pernah tampak seragam." },
      { title: "Peringatan agen", text: "Agen melapor lewat terminal, jadi aplikasi tahu agen mana yang tertahan dan karena apa. Jawab dari daftar Agents dengan satu ketuk; peringatan saling menggantikan alih-alih menumpuk, dan mengetuknya membuka panel yang berbunyi." },
      { title: "Kunci privat", text: "Gunakan sandi atau kunci privat; buat Ed25519 atau ECDSA di perangkat, juga RSA di Android. Android mendukung FIDO2 USB/NFC dan penerusan agen SSH per server." },
      { title: "Transfer SFTP", text: "Jelajahi file lokal dan jarak jauh, antrekan transfer, ubah nama, hapus, dan periksa izin. Di Android, lanjutkan, coba lagi, atau mulai ulang transfer yang gagal dan pantau unggahan melalui header terminal." },
      { title: "Penerusan port", text: "Simpan spesifikasi tunnel lokal bersama profil server dan tunnel itu terbuka otomatis saat tersambung — termasuk setelah penyambungan ulang di jaringan baru, tanpa perlu Anda bangun ulang secara manual." },
      { title: "Alur penyambungan ulang", text: "Ganti jaringan dan semua sesi langsung menghubungi ulang alih-alih menunggu rute mati kehabisan waktu, dan sesi yang sedang dalam backoff bangun begitu jaringan yang dapat dipakai muncul. Di iOS, server yang diam-diam berhenti menjawab akan terdeteksi dan disambungkan ulang." },
      { title: "Cadangan & pemulihan", text: "Cadangkan server, kredensial dan pengaturan dengan enkripsi frasa sandi opsional serta pratinjau Gabungkan/Ganti. Android dan iOS menyertakan profil VPN. Cadangan terbaru Android/iOS berbagi format dan mempertahankan pengaturan khusus platform yang didukung." },
      { title: "Eternal Terminal", text: "Sambung melalui Eternal Terminal (ET) untuk sesi yang bertahan saat koneksi jaringan terputus, perangkat tidur, dan IP berubah — dengan opsi penyiapan etserver otomatis melalui SSH." },
      { title: "Pengelola multiplexer", text: "Lampirkan, ganti nama, buat, bagi, perbesar atau hentikan sesi lewat pengelola tmux, herdr dan Zellij pada kedua platform. Satu tombol multiplexer membuka pengelola yang tersedia; server tersimpan menentukan lampiran saat terhubung." },
      { title: "Plugin", text: "Jelajahi dan pasang plugin yang diverifikasi dengan checksum. Di Android, perbarui plugin dari katalog asalnya dengan mempertahankan pengaturan dan data, lalu tinjau perubahan penyiapan terpandu sebelum menyetujuinya." },
      {
        "title": "Identitas server dan host perantara",
        "text": "Capai server lewat bastion tersimpan pada kedua platform. Identitas host SSH diverifikasi sebelum autentikasi. Kedua platform secara bawaan otomatis memercayai kunci host baru tanpa sertifikat, menyediakan pengaturan untuk meminta persetujuan, dan menolak kunci yang berubah."
      },
      {
        "title": "Desktop jarak jauh",
        "text": "Buka VNC melalui SSH pada Android/iOS, dengan sentuhan, papan ketik, papan klip dan ukuran layar jarak jauh jika didukung server."
      },
      {
        "title": "Klien VPN dan proxy",
        "text": "Kelola profil SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks, dan OpenVPN dari layar utama di Android dan iOS. Android juga menyediakan ubin Setelan Cepat dan plugin VPN Setup untuk server WireGuard Anda sendiri."
      },
      {
        "title": "Chat agen pemrograman di Android",
        "text": "Baca dan balas percakapan Claude Code atau Codex yang sudah ada dengan balasan berformat, kode yang dapat disalin, dan lampiran. Chat berbagi draf terminal dan tidak pernah memulai atau memulai ulang agen. Antrekan pesan berikutnya saat agen bekerja."
      },
      {
        "title": "Templat prompt terjadwal",
        "text": "Eksperimental di Android dan nonaktif secara bawaan: jadwalkan pekerjaan hanya-baca Claude Code atau Codex di server Anda. Tinjau hasil, jalankan sekarang, jeda, atau hapus jadwal server."
      },
      {
        "title": "Suara sesuai pilihan Anda",
        "text": "Gunakan Gemma 4 di Android atau Apple Intelligence di iPhone yang didukung. Kedua aplikasi juga dapat memakai layanan suara di server SSH Anda sendiri."
      }
    ],
    multiHead: "Satu layar, beberapa shell aktif",
    multiP1:
      "Tampilan terminal dapat menampung beberapa sesi SSH aktif dalam kisi. Pilih panel untuk mengetik, gunakan baris tombol tambahan untuk kontrol terminal, cubit untuk menyesuaikan ukuran teks, dan ketuk ganda panel saat butuh fokus layar penuh.",
    multiP2:
      "Layar beranda menjawab pertanyaan \"apa yang bisa saya lanjutkan?\" — koneksi yang aktif saat ini, dan sesi tmux yang menunggu di server tersimpan Anda, disusun ulang dari snapshot tersimpan sehingga muncul bahkan tanpa jaringan sama sekali.",
    multiAlt:
      "Mobile SSH di ponsel yang menampilkan dua sesi SSH terminal aktif dalam tampilan terbagi berdampingan.",
    sftpHead: "SFTP saat terminal tidak cukup",
    sftpBody:
      "Jelajahi folder lokal/jarak jauh, antrekan transfer, ingat direktori tiap sesi tmux dan buka berkas jarak jauh di aplikasi lain. Kedua platform menerima berkas bersama ke terminal; iOS dapat mengingat folder pilihan di Files.",
    sftpCtaGuide: "Panduan transfer berkas",
    sftpCtaAll: "Semua fitur",
    sftpAlt: "Layar transfer berkas Mobile SSH di ponsel dengan panel lokal dan jarak jauh.",
    galleryHead: "Lihat di perangkat nyata",
    galleryIntro:
      "Tangkapan layar dari ponsel Android dan iPhone — layar yang sama yang akan Anda gunakan untuk menambahkan server, bekerja di terminal, menjalankan beberapa sesi, dan memindahkan berkas via SFTP.",
    carouselPrev: "Tangkapan layar sebelumnya",
    carouselNext: "Tangkapan layar berikutnya",
    carouselDot: "Pergi ke posisi {n}",
    videoHead: "Lihat dalam aksi",
    videoIntro: "Demo singkat di kedua platform. Android: layar beranda yang langsung menunjukkan apa saja yang bisa Anda lanjutkan, bilah alat sesi yang hanya menampilkan fitur yang tersedia di server itu, mengirim berkas langsung ke prompt, serta pengelola tmux, herdr, dan Zellij. iOS: membuka aplikasi langsung ke terminal aktif dan layar beranda tempat Anda kembali.",
    videoAlt: "Demo Android: layar beranda yang menampilkan daftar sesi tmux untuk dilanjutkan, bilah alat sesi, melampirkan berkas ke prompt, serta pengelola sesi tmux, herdr, dan Zellij",
    videoIosAlt: "Demo iOS: membuka Mobile SSH langsung ke sesi terminal SSH aktif lalu kembali ke layar beranda, dengan pengelola tmux, Pengaturan, dan layar-layar lain di aplikasi",
    muxHead: "Satu video untuk tiap pengelola sesi",
    muxIntro:
      "Demo ringkasan memperkenalkan tmux, herdr dan Zellij. Rekaman lebih panjang menunjukkan kontrol sesi, jendela, tab dan panel pada kedua platform dengan server hidup.",
    muxItems: [
        {
          text: "Sesi, jendela, dan panel yang dijangkau langsung dari layar beranda, dengan satu sesi ditandai lonceng karena ada sesuatu di sana yang menunggu jawaban. Attach sebuah jendela dan terminal yang sedang berjalan ikut berpindah; buat jendela lalu beri nama — tanpa sekali pun mengetik kord prefix.",
          androidAlt: "Demo pengelola tmux di Android: daftar sesi tersimpan di layar beranda, lalu sesi, jendela, dan panel, meng-attach jendela sehingga terminal mengikutinya, dan membuat jendela bernama.",
          iosAlt: "Demo pengelola tmux di iOS: sesi tmux beserta usianya dan lonceng pada sesi yang menunggu input, lalu jendela dan panel, tiap baris menawarkan Buka, Ganti nama, dan Kill."
        },
        {
          text: "Ruang kerja, tab, dan panel yang membawa keadaan agen yang sebenarnya — satu agen bekerja, satu lagi terblokir menunggu manusia. Pratinjau yang terblokir, jawab dari ponsel, lalu lihat herdr menggolongkannya kembali menjadi bekerja, kemudian selesai.",
          androidAlt: "Demo pengelola herdr di Android: sesi dan ruang kerja berlabel keadaan agen, satu agen ditandai needs you, menjawabnya dari ponsel, serta ruang kerja baru yang dibuat dan diganti namanya.",
          iosAlt: "Demo pengelola herdr di iOS: ruang kerja yang membawa keadaan agen dan lembar balasan yang mengirim ketikan ke agen yang terblokir, diikuti Enter."
        },
        {
          text: "Sesi beserta usianya, lalu tab dan panel. Pratinjau keluaran sebuah panel, tambahkan tab bernama, bawa yang penting ke depan, lalu attach — tanpa mengetik apa pun di prompt.",
          androidAlt: "Demo pengelola Zellij di Android: sesi beserta usianya, tab dan panel, pratinjau keluaran panel, membuat tab bernama, dan meng-attach sesi.",
          iosAlt: "Demo pengelola Zellij di iOS: sebuah sesi dengan tindakan attach, ganti nama, kill, dan hapus, tab-tabnya, serta panel yang menawarkan pratinjau dan kedua arah pembagian."
        }
    ],
    demoHead: "Tiga lagi, difilmkan di Android",
    demoIntro:
      "Belum ada rekaman iOS untuk ketiganya. Server sungguhan yang sama seperti demo di atas: sesi yang bertahan meski Anda keluar dari aplikasi, kunci yang dibuat di ponsel alih-alih diketikkan ke dalamnya, dan server yang dikelompokkan sesuai cara Anda memikirkannya.",
    demoItems: [
      {
        title: "Sesi hidup lebih lama daripada aplikasinya",
        text: "Android mempertahankan koneksi melalui layanan latar depan; notifikasi tetap menamai server dan menawarkan Putuskan semua. Tinggalkan log yang mengalir lalu kembali ke sesi berjalan. iOS hanya mendapat waktu latar belakang singkat sebelum menyambung dan melampirkan ulang multiplexer.",
        androidAlt:
          "Demo Android tentang sesi yang terus berjalan di latar belakang: log HTTP langsung yang mengalir di terminal, permintaan izin notifikasi, notifikasi yang terus tampil menyebutkan server yang tersambung beserta Putuskan semua, lalu beralih ke layar beranda ponsel dan kembali ke aliran yang sama yang masih terus berdatangan."
      },
      {
        title: "Kunci dibuat di sini, bukan diketikkan",
        text: "Buat kunci Ed25519 di ponsel: sebuah label, nama pengguna, dan frasa sandi opsional. Lembar yang muncul setelahnya menampilkan bagian publik untuk ditambahkan ke authorized_keys sebuah server, dan dapat membagikan atau menyimpan bagian mana pun dari keduanya.",
        androidAlt:
          "Demo Android tentang pembuatan kunci: dialog Buat Kunci SSH dengan label, nama pengguna, jenis kunci Ed25519, dan frasa sandi, lalu lembar kunci publik yang menawarkan untuk membagikan atau menyimpan kunci."
      },
      {
        title: "Server tinggal di folder yang Anda beri nama",
        text: "Kelompokkan server tersimpan ke dalam folder dan ciutkan yang sedang tidak Anda pakai. Rekaman yang sama berakhir di terminal, tempat URL yang dicetak oleh sebuah perintah tampil digarisbawahi dan dapat diketuk, bukan sesuatu yang harus diseleksi dengan tangan.",
        androidAlt:
          "Demo Android tentang folder server: server tersimpan yang dikelompokkan ke dalam folder bernama yang bisa dibentangkan dan diciutkan, lalu terminal tempat URL pada keluaran perintah digarisbawahi dan dapat diketuk."
      }
    ],
    graphicsHead: "Grafik bergerak, di dalam terminal",
    graphicsBody:
      "GIF 36 bingkai yang dialirkan lewat protokol grafis Kitty dan didekode aplikasi pada tempo bingkai berkas itu sendiri — bukan dimajukan dari luar. Lalu escape sequence yang menjadi ukuran sebuah terminal: OSC 8 mengubah nomor build dan nama dasbor menjadi sesuatu yang bisa diketuk, OSC 52 membiarkan sisi jauh menulis clipboard ponsel Anda, dan OSC 777 memunculkan notifikasi Android yang sungguhan.",
    graphicsAlt:
      "Demo Android berupa grafik latensi bergerak yang dialirkan ke terminal lewat protokol grafis Kitty, disusul tautan OSC 8, penulisan clipboard OSC 52, dan notifikasi OSC 777.",
    lightboxClose: "Tutup",
    lightboxPrev: "Sebelumnya",
    lightboxNext: "Berikutnya",
    galleryAlts: [
      "Layar beranda Mobile SSH di ponsel Android dengan spanduk Sesi Aktif dan daftar Lanjutkan berisi server tersimpan yang bisa dilanjutkan, di atas tombol Server, Kredensial, Pengaturan, Tentang, dan Plugin.",
      "Dialog Tambah Server di ponsel dengan kolom nama server, host dan port, alamat tambahan, kredensial, kunci privat, dan penerusan port.",
      "Terminal SSH satu sesi di ponsel yang menampilkan tambalan dari agen pemrograman dan uji coba yang lulus, di bawah bilah alat sesi.",
      "Dua sesi SSH dalam tampilan terbagi berdampingan di ponsel.",
      "Empat sesi SSH dalam kisi di ponsel, masing-masing terhubung ke server yang berbeda, dengan panel aktif disorot.",
      "Layar transfer SFTP di ponsel dengan panel Ponsel Saya dan Host Jarak Jauh.",
      "Dialog Tentang di ponsel menampilkan kolom versi, penulis, lisensi, dan situs web.",
      "Dialog Buat Kunci SSH di ponsel dengan kolom label, pengguna, jenis kunci, dan frasa sandi.",
      "Dialog Kunci Publik di ponsel yang menampilkan kunci yang dibuat dengan opsi salin, bagikan, dan simpan.",
      "Layar Server Tersimpan yang menampilkan server yang diatur dalam grup folder Kerja dan Pribadi yang dapat diciutkan.",
      "Terminal SSH di ponsel dengan URL https:// digarisbawahi sebagai tautan yang dapat diklik.",
      "Pengelola Zellij di ponsel Android yang menampilkan daftar sesi, tab, dan panel dengan tombol untuk attach, ganti nama, kill, dan fokus.",
      "Pengelola tmux di ponsel yang menampilkan daftar sesi, jendela, dan panel tmux dengan tombol untuk attach, ganti nama, dan beralih.",
      "Layar Plugin di ponsel yang menampilkan katalog plugin yang dapat dipasang dengan Tailscale, WireGuard, dan Claude Code CLI.",
      "Plugin AI Chat di ponsel yang menampilkan aliran balasan dari model llama3.2 lokal yang berjalan di server jarak jauh melalui SSH.",
      "Dialog Tambah Server di ponsel dengan transport disetel ke Eternal Terminal agar sesi bertahan saat koneksi jaringan terputus."
    ],
    galleryIosAlts: [
      "Formulir koneksi Mobile SSH di iPhone dengan kolom server, autentikasi, folder, dan transport.",
      "Server Tersimpan di iPhone yang diatur dalam grup Production dan Staging dengan pencarian server.",
      "Terminal SSH langsung di iPhone dengan bilah status tmux dan baris tombol tambahan di bagian bawah.",
      "Dua sesi SSH tersusun atas-bawah dalam kisi di iPhone dengan panel ketuk-untuk-fokus.",
      "Transfer Berkas di iPhone dengan panel Ponsel Saya dan Host Jarak Jauh serta log transfer yang selesai.",
      "Autentikasi kunci di iPhone dengan kunci Ed25519 yang dibuat di perangkat dan kunci publik yang dapat disalin.",
      "Pengelola tmux di iPhone yang menampilkan daftar sesi dan jendela dengan aksi buka, ganti nama, dan kill — ikon bel menandai agen yang menunggu input.",
      "Terminal SSH di iPhone yang ter-attach ke jendela tmux menampilkan kode di editor jarak jauh.",
      "Katalog plugin di iPhone dengan Tailscale, WireGuard, Claude Code CLI, VS Code, dan AI Chat yang dapat dipasang.",
      "Formulir koneksi di iPhone dengan transport disetel ke Eternal Terminal agar sesi bertahan saat koneksi jaringan terputus.",
      "Pengaturan peringatan agen di iPhone dengan sakelar getaran, suara, dan hanya-headphone.",
      "Layar beranda Mobile SSH di iPhone dengan spanduk Sesi Aktif dan baris Lanjutkan untuk kembali ke sesi yang sedang berjalan, di atas ubin Server, Kredensial, Log, Pengaturan, Tentang, dan Plugin."
    ],
    compareHead: "Perbandingan klien SSH seluler",
    compareIntro:
      "Bandingkan klien SSH, shell lokal, dan aplikasi agen pemrograman. Periksa koneksi yang cocok untuk perangkat Anda, tempat agen berjalan, dan fitur yang memerlukan langganan.",
    compareGuideTitle: "Panduan perbandingan",
    compareGuideText: "Bandingkan Mobile SSH dengan Termius, ConnectBot, ServerBox, Blink Shell, dan Termux. Jelajahi juga terminal serial dan agen pemrograman di ponsel.",
    privacyTitle: "Kebijakan privasi",
    privacyText: "Lihat data koneksi mana yang disimpan lokal dan apa yang dikirim ke server Anda.",
    vpnHead: "VPN di akun cloud Anda sendiri",
    vpnBody: "Pada build Android yang kompatibel, plugin VPN Setup dapat membuat server cloud, memasang wg-easy, dan mengimpor klien WireGuard, atau menggunakan server publik yang sudah ada. Tinjau setiap perubahan di ponsel Anda. Sumber daya beserta biaya operasionalnya berada di akun cloud Anda.",
    vpnAlt: "Video promosi VPN Mobile SSH dengan layar demo penyiapan cloud dan pengelolaan klien, diikuti ilustrasi jaringan serta penjelasan batasan DNS terenkripsi",
    vpnTranscriptLabel: "Baca deskripsi adegan",
    vpnTranscript: "Video menampilkan pemilihan penyedia cloud, peninjauan deployment Hetzner, pengelolaan profil WireGuard, dan pembukaan host tersimpan. Ilustrasi jaringan menunjukkan gateway VPN yang menghubungkan perangkat, tunnel WireGuard, dan koneksi SSH. Adegan DNS menjelaskan bahwa DNS terenkripsi perlu disiapkan secara terpisah dan resolver dapat melihat kueri. Semua ini merupakan contoh ilustrasi, bukan jaminan bahwa membuat VPN otomatis menghubungkan setiap jaringan privat. Pesan penutupnya: cloud Anda, VPN Anda.",
    vpnCtaGuide: "Siapkan VPN Anda",
    vpnCtaProviders: "Pilih penyedia cloud",
    carHead: "Komputer pengembangan Anda, dari kursi penumpang",
    carAlt: "Animasi penumpang mobil yang mengakses komputer pengembangan di rumah melalui gateway VPN, dengan Gemma berjalan di ponsel",
    carTranscript: "Mobil bergerak di antara menara seluler, dengan ponsel terhubung melalui gateway VPN ke komputer pengembangan di rumah. Model Gemma 4 yang sudah terpasang ditampilkan di ponsel. Saat sinyal hilang, animasi menggambarkan inferensi lokal sementara VPN menyambung kembali; akses jarak jauh pulih bersama koneksi. Alamat IP hanyalah contoh. Ini merupakan ilustrasi, bukan pengujian langsung VPN atau model.",
    featuresPromoHead: "Alat Anda, dalam satu aplikasi",
    featuresPromoAlt: "Mobile SSH di Android yang menampilkan kisi terminal, Chat agen pemrograman, SFTP, perbedaan Git, pengelola sesi, dan server tersimpan",
    featuresPromoTranscript: "Layar Android menampilkan beberapa terminal SSH, Chat agen pemrograman, file lokal dan jarak jauh di SFTP, perbedaan Git, pengelola sesi, serta server yang disimpan dalam folder. Layar penutup menautkan ke situs web Mobile SSH.",
    everydayHead: "Alat Anda, di mana pun Anda berada",
    everydayAlt: "Animasi keseharian dengan Mobile SSH di pesawat, di bus, saat bepergian, dalam rapat, dan saat mengantre",
    everydayTranscript: "Adegan ilustrasi menunjukkan Gemma berjalan secara lokal di ponsel selama penerbangan, kemudian akses Wi-Fi dan VPN ke komputer di rumah. Adegan lain memasangkan perjalanan bus dengan sesi terminal, berhenti sejenak saat bepergian dengan pengelola tmux, rapat dengan perbedaan Git, dan mengantre dengan server tersimpan. Ini adalah ilustrasi alur kerja, bukan pengujian langsung koneksi atau model."
  },
  features: {
    metaTitle: "Fitur | Mobile SSH",
    metaDescription:
      "Hubungkan ke server Anda melalui SSH, alat Git jarak jauh, SFTP, VNC, klien VPN, dan pengelola sesi.",
    eyebrow: "Daftar fitur",
    h1: "Fitur Mobile SSH",
    intro:
      "Hubungkan ke server Anda melalui SSH, alat Git jarak jauh, SFTP, VNC, klien VPN, dan pengelola sesi. Gunakan Gemma 4 di Android atau Apple Intelligence di iPhone yang didukung. Kedua aplikasi juga dapat memakai layanan suara di server SSH Anda sendiri.",
    groups: [
      {
        title: "Platform",
        items: [
          "Android 8.0 atau lebih baru — ketersediaan di Google Play bergantung pada jalur rilis; versi pengujian tertutup memerlukan pendaftaran",
          "iOS 16 atau lebih baru di iPhone dan iPad — ikuti beta publik di TestFlight",
          "Versi Android/iOS terbaru memakai format cadangan 2 untuk inventaris dan pengaturan; impor tidak menyediakan fitur platform yang tidak didukung",
          "Daftar ini mengikuti kode sumber aplikasi terbaru; ketersediaan berbeda menurut toko dan versi beta, dan fitur eksperimental diberi tanda"
        ]
      },
      {
        title: "Koneksi",
        items: [
          "Autentikasi kata sandi dan kunci privat",
          "Kunci privat Ed25519, ECDSA (P-256/384/521), dan RSA di Android; Ed25519 dan ECDSA di iOS. Kedua platform dapat membuka kunci yang terenkripsi frasa sandi",
          "Profil server tersimpan dengan host, port, pengguna, kredensial, kunci privat, dan spesifikasi tunnel opsional — klon profil untuk menggandakan pengaturannya ke server baru",
          "Beri sebuah server nama dan daftarnya menampilkan nama itu alih-alih alamatnya — alamatnya kembali muncul setiap kali dua baris akan terlihat serupa",
          "Cari server tersimpan berdasarkan nama, host, port, kredensial, atau salah satu alamat alternatifnya",
          "Sambung dua kali ke mesin yang sama lewat dua baris tersimpan dan aplikasi menyadarinya — ia mencocokkan sidik jari kunci host lalu menawarkan untuk menggabungkannya menjadi satu server multi-alamat",
          "Alur Tambah Sesi berbasis pencarian: pilih server tersimpan dari halaman pencarian khusus dan sambung dengan satu ketuk",
          "Beberapa alamat per server tersimpan untuk roaming LAN/VPN — dihubungi berurutan dengan alamat terakhir yang berhasil dicoba lebih dulu, dan penyambungan ulang aktif saat jaringan berubah",
          "Catatan kredensial yang dapat dipakai ulang dan dipilih dari penyetelan server",
          "Layar beranda yang dirancang untuk melanjutkan pekerjaan: koneksi yang aktif saat ini, dan sesi tmux yang menunggu di server Anda — diambil dari snapshot tersimpan, sehingga tetap terdaftar tanpa jaringan dan setiap baris ditandai umurnya. Di iOS, daftar Terkini pindah ke lembar Koneksi Baru, tempat satu ketuk langsung mengisi formulirnya",
          "IPv6 dari ujung ke ujung: literal dalam kurung siku dengan port opsional di kolom alamat, dan tujuan IPv6 dalam kurung siku pada aturan penerusan port",
          "Log upaya masuk berhasil dan gagal, mencatat alamat persis yang dihubungi dan, saat gagal, alasannya",
          "Transport proxy Teleport (eksperimental, Android): masuk dengan nama pengguna, kata sandi, dan OTP atau impor berkas konfigurasi atau identitas Teleport, telusuri node klaster, lalu jalankan terminal, SFTP, tmux, dan plugin melalui tunnel proxy",
          "Host perantara SSH tersimpan pada kedua platform, dengan urutan maksimal delapan lompatan diperluas; setiapnya punya kredensial dan pemeriksaan identitas",
          "Penerusan agen SSH Android: aktifkan per server agar program meminta tanda tangan kunci tersimpan, dengan persetujuan opsional; kunci privat tetap di ponsel",
          "FIDO2 Android lewat USB/NFC: daftarkan atau impor kredensial OpenSSH lalu jawab permintaan sentuhan/PIN"
        ]
      },
      {
        title: "Koneksi langsung (Android)",
        items: [
          "Pengaturan → Umum → Koneksi langsung — Aktifkan terminal yang diperlukan dan buka salah satunya dari layar utama. Semuanya nonaktif secara default. Keluar dari terminal atau memindahkan aplikasi ke latar belakang akan menutup koneksi.",
          "Serial USB dan USB HID memerlukan ponsel yang mendukung mode host USB.",
          "Serial USB / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Pilih port dan sesuaikan laju baud, bit data, paritas, serta bit stop dengan perangkat. Setelan awalnya 115200 8N1. Izinkan akses USB saat diminta.",
          "Serial Bluetooth (SPP) — Sandingkan perangkat serial Bluetooth Classic terlebih dahulu di setelan Bluetooth.",
          "Telnet mengirim sandi dan data tanpa enkripsi. Gunakan hanya di jaringan tepercaya. Masukkan host dan port (default 23). Kredensial SSH tersimpan tetap terpisah.",
          "Pengaturan → Umum → USB HID — Tampilkan USB HID di layar utama untuk melihat dan mengirim laporan perangkat. Kunci keamanan USB tetap berfungsi meski setelan ini dinonaktifkan."
        ]
      },
      {
        title: "Terminal",
        items: [
          "Perilaku terminal bergaya VT100/xterm-256color dengan warna sejati 24-bit dan huruf miring — shell diberi tahu TERM=xterm-256color dan COLORTERM=truecolor",
          "Pilih 1,000, 5,000, 10,000, atau 50,000 baris riwayat gulir, dengan bawaan 5,000. Di Android, terminal SSH dan terminal langsung berbagi batas memori. Saat ruang menipis, baris terbaru dipertahankan. Perubahan berlaku untuk panel baru.",
          "Cari di terminal — telusuri buffer scrollback dan layar yang terlihat serta lompat antar kecocokan (Android dan iOS)",
          "Integrasi shell (OSC 133): melangkah antar prompt, pilih seluruh keluaran sebuah perintah — galat build dari 300 baris ke belakang, bukan hanya yang terakhir — dan dapatkan peringatan saat perintah yang berjalan lama selesai (Android dan iOS)",
          "Gambar inline di terminal melalui protokol grafis Kitty, yang bertahan saat zoom cubit dan pembungkusan ulang alih-alih lenyap (Android dan iOS)",
          "Aplikasi menggambar blok, braille dan glif mosaik sekstan sendiri sehingga chafa, timg dan seni ANSI pas di Android/iOS",
          "Sentuhan mengirim klik ke program terminal yang melacak tetikus di kedua platform, dengan seret opsional; iOS juga menawarkan pengaturan untuk menempatkan kursor sebagai gantinya",
          "Di iOS, usap di dalam tmux untuk menggulir program layar penuh yang meminta masukan tetikus. Di prompt shell, usapan membuka mode salin tmux.",
          "Header panel menyebutkan direktori kerja sebenarnya dari panel itu, ditanyakan ke tmux atau dilaporkan shell melalui OSC 7 (Android / iOS)",
          "Baris tombol tambahan berisi tiga belas tombol — ESC, TAB, CTRL, panah, Home, End, PgUp, PgDn, toggle keyboard — yang membungkus ke baris kedua alih-alih digulir, dan melipat sisanya ke menu luapan sehingga tidak ada tombol yang berada di luar layar",
          "Sesuaikan barisnya di Android dan iOS: tambahkan dari palet berisi sekitar 45 preset termasuk F1–F12, kombinasi Ctrl, dan simbol; hapus, susun ulang, sembunyikan, tentukan tombol escape sequence Anda sendiri, dan reset ke default, dengan pratinjau langsung",
          "Sentuh untuk fokus, opsi sentuh-untuk-tampilkan-keyboard, aksi salin dan salin semua",
          "Cubit untuk ukuran teks dengan resize terminal jarak jauh",
          "Mode layar penuh panel dengan ketuk ganda",
          "Di Android dalam mode lanskap, ketuk nama server untuk beralih sesi atau membandingkan dua sesi berdampingan. Saat papan ketik dibuka, terminal aktif mendapat lebih banyak ruang",
          "Tekan lama untuk memilih teks terminal, lalu pilih Salin, Tempel, Bagikan, atau Pilih semua. Android mempertahankan Salin dan Tempel di bilah pilihan tanpa mengubah ukuran panel; layar sempit menggunakan ikon",
          "Clipboard OSC 52 — salin teks dari sesi tmux atau vim jarak jauh langsung ke clipboard ponsel (Android dan iOS)",
          "Papan ketik fisik dan dikte pada kedua platform; iOS mengaktifkan Dikte dan saran termasuk koreksi otomatis secara bawaan. Matikan untuk masukan langsung",
          "Dukungan keyboard eksternal dan Bluetooth di Android dan iOS, termasuk panah, tombol fungsi, dan kombinasi Ctrl/Alt",
          "Bracketed paste agar konten clipboard multi-baris tidak dieksekusi otomatis",
          "Nerd Font bawaan menampilkan glyph ikon powerline, starship, devicon, dan Material Design di Android dan iOS yang jika tidak akan ditampilkan sebagai kotak kosong oleh font sistem",
          "Karakter CJK lebar, emoji, dan karakter penggabung diukur dan digambar dengan benar di Android dan iOS, termasuk klaster grafem dan zero-width joiner",
          "Font terminal yang dapat dikonfigurasi (monospace sistem, JetBrains Mono, atau Source Code Pro) dan skema warna ANSI (Solarized, Gruvbox, Dracula, Nord) di Android dan iOS, diterapkan secara langsung ke panel yang terbuka",
          "Atur ukuran teks terminal di Setelan atau dengan gerakan mencubit. Di Android dan versi beta iOS terbaru, warna terminal mengikuti tema aplikasi secara bawaan. Solarized beralih antara palet terang dan gelap. Matikan opsi ini untuk mempertahankan palet tetap.",
          "Laju trafik dan indikator koneksi macet membedakan perintah sibuk dari koneksi tanpa respons; peredupan/getaran opsional",
          "Di Android, mode koneksi lambat aktif secara bawaan untuk mengurangi jeda saat mengetik. Keluaran yang panjang bisa lebih lama ditampilkan. Hubungkan ulang setelah mengubah pengaturan ini",
          "Pengaturan mengontrol notifikasi jarak jauh, perintah selesai dan pembacaan papan klip jarak jauh; izin tersebut nonaktif secara bawaan",
          "Gim terminal dapat mengaktifkan usapan berarah yang mengirim tombol panah di Android dan iOS; pengguliran biasa tetap menjadi perilaku bawaan",
          "Di Android, urutkan ulang atau sembunyikan tindakan bilah alat dan tambahkan pintasan plugin terpasang di Ikon atas. Pencarian dan Desktop jarak jauh disembunyikan secara bawaan. Di Android dan versi beta iOS terbaru, atur secara terpisah apakah bilah alat dan tombol tambahan disembunyikan dalam layar penuh. Secara bawaan, bilah disembunyikan dan tombol tetap terlihat."
        ]
      },
      {
        title: "Sesi",
        items: [
          "Hingga delapan sesi SSH bersamaan",
          "Tata letak kisi untuk sesi aktif",
          "Ketahanan latar belakang dan kunci layar: di Android, layanan latar depan menjaga shell dan agen tetap berjalan setelah Anda menggeser aplikasi dari daftar terkini; di iOS, attach otomatis tmux menyambungkan kembali shell Anda",
          "Keepalive dan upaya penyambungan ulang dengan backoff eksponensial — hingga sepuluh percobaan, dan kegagalan pada jaringan yang sudah Anda tinggalkan tidak dihitung ke batas itu",
          "Beralih Wi-Fi, seluler, atau VPN langsung memicu penyambungan ulang alih-alih menunggu rute mati kehabisan waktu, dan sesi yang sudah dalam backoff mencoba lagi begitu jaringan yang dapat dipakai muncul",
          "Probe keepalive tanpa balasan mendeteksi server yang tidak merespons dan memicu penyambungan ulang di Android/iOS",
          "Titik masuk Sesi Aktif dari layar beranda; notifikasi berkelanjutan menampilkan daftar sesi — ketuk untuk membuka",
          "Pelacakan perintah tmux dan lampiran ulang, dengan pilihan Otomatis, Tidak ada, tmux, herdr atau Zellij per server pada Android/iOS; identitas sesi bertahan saat berpindah soket",
          "Agen melaporkan dirinya sendiri lewat terminal, sehingga aplikasi tahu agennya, alat yang sedang dijalankannya, dan apakah ia tertahan menunggu Anda — panel berubah kuning amber, headernya berbunyi \"claude · needs you\", dan lencana di bilah alat menghitung siapa saja yang menunggu",
          "Jawab pertanyaan agen dengan satu ketuk dari daftar Agents; balasannya dikirim melalui kanal terpisah, jadi ia tidak pernah mengetik ke apa pun yang sedang tampil di layar",
          "Integrasi agen berjalan di server Anda. Chat Android menawarkan pemasangan hook siklus hidup Claude Code atau Codex; iOS menyediakan Pasang Hook Agen di setelan Peringatan agen",
          "Transport Eternal Terminal (ET) untuk sesi yang bertahan saat koneksi jaringan terputus, perangkat tidur, dan IP berubah, dengan opsi penyiapan etserver otomatis melalui SSH",
          "Pengelola tmux: lihat daftar dan beralih antar sesi, jendela, dan panel — attach, ganti nama, buat, pisah, zoom, atau kill, dengan pengurutan nama/tanggal dan 🔔 untuk agen yang menunggu input",
          "Beri label pada sesi tmux tanpa mengubah namanya. Android dan iOS dapat mencari label yang sama jika terhubung ke soket tmux yang sama.",
          "Satu tombol multiplexer membuka tmux, herdr dan Zellij; Herdr mendukung pratinjau panel, fokus dan balasan, Zellij sesi aktif maupun berhenti",
          "Cari sesi, soket, jendela/tab, dan panel tmux, herdr, serta Zellij yang sudah dimuat sambil mempertahankan hasil dalam hierarki induknya; cabang jarak jauh yang belum dibuka tidak dicari",
          "Pembersihan tmux Android menghapus socket sisa server yang berhenti dan melupakan socket tersimpan yang filenya sudah hilang; socket yang digunakan server tmux yang masih mendengarkan tetap dipertahankan",
          "Di Android dan beta privat iOS, shell SSH baru membuang ketikan dan tempelan yang tertunda. Segarkan daftar sebelum mencoba berpindah sesi lagi."
        ]
      },
      {
        title: "Berkas dan tunnel",
        items: [
          "Penjelajah SFTP dua panel untuk berkas lokal dan jarak jauh, dengan log transfer yang menampilkan setiap transfer dan dapat digulir",
          "Di iOS, ketuk Ponsel saya untuk memilih folder. Masukkan jalur melalui Pergi ke Folder… di menu jarak jauh. Tarik panel ke bawah untuk menyegarkannya",
          "Antrekan unggahan dan unduhan serta bagikan file ke Mobile SSH. Android menggunakan terminal yang terbuka dan dapat melanjutkan unggahan setelah tersambung kembali; unggahan Ekstensi Berbagi iOS menuju server terakhir yang berhasil tersambung",
          "Di Android, jika waktu tunggu untuk membuka kanal unggahan SFTP habis, aplikasi mencoba sekali lagi sebelum menulis data",
          "Unggah dan unduh folder rekursif antara ponsel dan host jarak jauh",
          "Aksi jarak jauh: ganti nama, hapus, buat, edit, kompres ke .tar.gz, izin (chmod/chown), dan detail",
          "Buka berkas yang diunduh di aplikasi lain di kedua platform — di iOS, unduhan juga muncul di aplikasi Files di bawah \"On My iPhone\"",
          "Transfer Berkas mengingat direktori per host dan sesi tmux pada kedua platform; iOS juga mengingat folder lokal eksternal pilihan Files",
          "Urutkan berdasarkan nama atau tanggal dengan persistensi per host, dan lompat kembali ke jalur jarak jauh terbaru",
          "Ukuran berkas dalam satuan biner, sesuai dengan yang ditampilkan ls -h di terminal satu tab di sebelahnya",
          "Penerusan port lokal yang disimpan bersama profil server dan otomatis aktif saat tersambung",
          "Mengikuti tema terang atau gelap sistem di seluruh aplikasi dan penjelajah berkas — pilih Sistem, Terang, atau Gelap di Android dan iOS",
          "Tambahkan, edit, atau hapus penerusan port lokal dalam sesi aktif di Android dan iOS; perubahan tetap berlaku setelah tersambung kembali tanpa menulis ulang profil server tersimpan",
          "Unggahan lampiran iOS memeriksa penyelesaian dan ukuran berkas sebelum menerbitkan nama akhir berkas atau menyisipkan jalurnya, sehingga berkas yang sudah ada tetap terjaga",
          "Transfer Android yang gagal menyediakan Lanjutkan, Coba lagi, Mulai ulang, dan Coba semua lagi, dengan memeriksa data parsial sebelum melanjutkan. Tarik daftar file ke bawah untuk menyegarkannya",
          "Unggahan terminal Android menampilkan progres, kecepatan, status menunggu atau macet, dan Hentikan di header; berbagi file menggunakan kembali jendela terminal yang terbuka"
        ]
      },
      {
        title: "Pelokalan",
        items: [
          "Dua puluh bahasa pada kedua platform: Arab, Arab Mesir, Bengali, Mandarin Sederhana dan Tradisional, Inggris, Prancis, Jerman, Hindi, Indonesia, Jepang, Marathi, Pidgin Nigeria, Portugis, Rusia, Spanyol, Tamil, Telugu, Turki dan Urdu",
          "Mengikuti bahasa sistem secara bawaan, dan Pengaturan menyediakan pemilih bahasa jika Anda ingin aplikasi dalam bahasa selain bahasa ponsel"
        ]
      },
      {
        title: "Kunci dan cadangan",
        items: [
          "Buat kunci Ed25519 atau ECDSA baru di perangkat (RSA juga di Android), dengan frasa sandi opsional",
          "Android dan iOS menerima berkas kunci privat hingga 64 KiB. Di iOS, memilih berkas lebih besar tidak mengubah kunci saat ini",
          "Salin, bagikan, atau simpan kunci publik yang dibuat untuk ditambahkan ke authorized_keys server",
          "Cadangan lengkap mencakup server, kredensial, pengaturan aplikasi, bahasa, urutan multiplexer, dan profil VPN pada kedua platform; Android tidak mempertahankan profil VPN iOS yang dikelola saat mengekspor ulang cadangan",
          "Pilih ekspor sebagian atau inventaris saja untuk lingkup lebih kecil; pratinjau cadangan lengkap lalu Gabungkan/Ganti, dengan enkripsi frasa sandi opsional",
          "Cadangan tanpa enkripsi memuat sandi dan kunci privat. Kepercayaan SSH, sesi aktif, izin sistem dan folder tidak portabel; kredensial kunci keamanan tetap perlu kunci fisik"
        ]
      },
      {
        title: "Keamanan",
        items: [
          "Layar aman: di Android, memblokir tangkapan layar dan perekaman layar serta menyembunyikan aplikasi dari thumbnail aplikasi terkini; di iOS, mengosongkan pratinjau pengalih aplikasi dan memblokir perekaman serta mirroring layar (tangkapan layar manual tidak dapat diblokir di iOS) — pengaturan opt-in untuk saat kata sandi, kunci, atau token ada di layar",
          "Server, kredensial, dan kunci tersimpan berada di perangkat, tanpa akun awan atau sinkronisasi wajib; lihat halaman privasi untuk perlindungan penyimpanan dan batasannya",
          "Analitik penggunaan opsional memerlukan persetujuan eksplisit di Android dan iOS; semua fitur berfungsi tanpa analitik, dan peristiwa tidak memuat server, kredensial, perintah, atau isi berkas",
          "Identitas host SSH diverifikasi sebelum autentikasi. Kedua platform secara bawaan otomatis memercayai kunci host baru tanpa sertifikat, menyediakan pengaturan untuk meminta persetujuan, dan menolak kunci yang berubah",
          "Kedua platform mengimpor otoritas sertifikat host dan pencabutan kunci host OpenSSH dengan cakupan terbatas. iOS mendukung sertifikat host Ed25519/ECDSA serta nama host sertifikat eksplisit untuk koneksi melalui IP. Kepercayaan SSH tetap pada setiap perangkat dan tidak disertakan dalam cadangan"
        ]
      },
      {
        title: "Plugin",
        items: [
          "Jelajahi, cari, pasang, dan jalankan plugin katalog. Android menampilkan Perbarui ke saat versi kompatibel yang lebih baru tersedia dari katalog asal, sambil mempertahankan pengaturan dan data plugin",
          "iOS memeriksa kompatibilitas plugin sebelum instalasi atau pembaruan. VPN Setup tidak bisa membuat server cloud di iOS",
          "Di Android, setiap kata pencarian harus ada di nama, deskripsi, kategori, atau ID singkat plugin. Anda juga bisa memasukkan ID lengkap yang persis sama",
          "Plugin diunduh sesuai kebutuhan dari katalog publik dan diverifikasi SHA-256 ke penyimpanan privat aplikasi",
          "Sebuah plugin mendeklarasikan apa yang dibutuhkannya — perintah SSH, sebuah tunnel, penyimpanan — dan aplikasi menolak apa pun yang tidak dimintanya",
          "Tinjau dan setujui perubahan server sebelum dijalankan. Alur kerja terpandu Android menampilkan bagian tinjauan berlabel dengan rincian mentah yang dapat dibuka, serta bisa dijeda dan dilanjutkan",
          "Konfigurasikan sumber katalog khusus atau privat, atau pasang dari sebuah folder di server Anda sendiri",
          "Pembaruan plugin Android tidak menurunkan versi dan meminta izin sebelum memberikan akses tambahan; alur kerja yang belum selesai mempertahankan versi plugin yang digunakan saat memulainya",
          "VPN Setup pada build Android yang kompatibel dapat membuat VM cloud atau menggunakan server Ubuntu publik yang sudah ada, memasang wg-easy, dan mengimpor klien. Kredensial cloud menggunakan formulir native yang terlindungi; perubahan penyiapan memerlukan persetujuan"
        ]
      },
      {
        title: "Desktop jarak jauh",
        items: [
          "Desktop VNC lewat terowongan SSH Android/iOS tanpa membuka port VNC ke internet publik",
          "Kontrol penunjuk sentuh, papan ketik fisik/layar, pertukaran papan klip dan bel desktop",
          "Pilih ukuran layar siap pakai atau khusus jika server VNC mendukungnya; permintaan tak didukung dilaporkan",
          "iOS mendukung autentikasi akun Berbagi Layar Mac dengan kredensial desktop yang terpisah dari SSH, serta menggunakan tata letak tombol tambahan yang Anda simpan",
          "Di Android, pilihan resolusi VNC mengikuti kapasitas memori perangkat. Desktop tersembunyi melepas penyangga tampilan dan membuatnya lagi saat Anda kembali"
        ]
      },
      {
        title: "Klien VPN dan proxy",
        items: [
          "Kelola profil SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks, dan OpenVPN dari layar utama di Android dan iOS",
          "SSH VPN membawa TCP dan DNS melalui server SSH tersimpan, dengan perutean domain; UDP lain yang diarahkan ke SSH diblokir. WireGuard dan OpenVPN menggunakan konfigurasi rute masing-masing",
          "SOCKS5 melayani aplikasi yang dikonfigurasi untuk menggunakan proxy lokal. Android dapat menjalankannya bersama VPN lain; di iOS, layanan ini berhenti ketika Mobile SSH masuk ke latar belakang",
          "Impor WireGuard .conf, tautan Shadowsocks ss:// yang didukung atau OpenVPN .ovpn mandiri dengan sertifikat server terverifikasi",
          "Android mendukung pemilihan aplikasi; VPN per aplikasi di iOS memerlukan pengelolaan perangkat. Pilihan aplikasi Android tidak dapat langsung memilih aplikasi iOS",
          "Di Android, ganti profil atau gunakan ubin Mobile SSH VPN pada Setelan Cepat untuk menghentikan atau memulai profil VPN yang diingat; ubin ini tidak mencakup proxy SOCKS",
          "Android mengizinkan satu VPN perangkat pada satu waktu; iOS mengizinkan satu VPN atau proxy Mobile SSH pada satu waktu. Klien ini tidak menjamin koneksi selalu aktif atau pemblokiran lalu lintas di luar VPN; Tailscale menggunakan aplikasinya sendiri"
        ]
      },
      {
        title: "Alat Git jarak jauh",
        items: [
          "Buka lazygit di terminal SSH terpisah pada Android dan iOS menggunakan repositori saat ini; iOS juga menerima jalur eksplisit. Git dan lazygit harus terpasang di server",
          "Tampilan perbedaan opsional dengan delta mengikuti palet terminal pada versi lazygit yang didukung; shell awal Anda tetap terbuka",
          "Android juga dapat membuka plugin Git yang dipasang terpisah untuk melihat perbedaan dan riwayat, memasukkan seluruh berkas ke staging, membuat commit, fetch, pull fast-forward, serta push; repositori tetap berada di server"
        ]
      },
      {
        title: "Peramban dalam aplikasi",
        items: [
          "Buka layanan HTTP atau HTTPS yang diteruskan di dalam Mobile SSH pada Android dan iOS; HTTPS tetap memerlukan sertifikat yang valid",
          "Browser Dalam Aplikasi Android nonaktif secara bawaan: aktifkan melalui Setelan → Umum. Fitur ini menambahkan tindakan tautan terminal, pencarian halaman, bookmark, riwayat, mode desktop, dan preferensi browser per situs"
        ]
      },
      {
        title: "Asisten suara (eksperimental, Android)",
        items: [
          "Mati secara bawaan; aktifkan di Pengaturan. Gemma 4 dapat berjalan di ponsel itu sendiri: unduh model sekali dari Hugging Face dan ucapan tetap di perangkat, tanpa server suara",
          "Tanyakan tentang server atau layar, buka server dan sesi, dengarkan balasan agen pemrograman, atau diktekan prompt untuknya; perintah di luar daftar pendek pemeriksaan hanya-baca memerlukan persetujuan Anda",
          "Bicaralah dengan Gemma tanpa membuka terminal. Saat terhubung, cari sesi atau soket tmux dengan sebagian namanya, atau minta Gemma membacakan isi layar tanpa mengetik di terminal",
          "Tombol untuk menghentikan, melanjutkan, mengulang, atau melewati balasan suara hanya muncul saat tindakannya tersedia",
          "Atau jalankan suara di server SSH Linux Anda sendiri, dengan percakapan Pesan atau Langsung dan asisten server, Codex, atau Claude; masukan terminal dan perubahan multiplexer memerlukan izin terpisah",
          "Gemma memerlukan ponsel 64-bit yang didukung dan unduhan model terpisah sekitar 2.6–3.7 GB. Unduhan melalui koneksi berkuota memerlukan konfirmasi, dan unduhan Wi-Fi dijeda jika berpindah ke koneksi berkuota",
          "Lanjutkan percakapan yang dijeda melalui halaman Suara, notifikasi, atau tombol Putar headset. Jeda karena aplikasi lain mengambil alih audio akan berakhir saat audio tersebut selesai",
          "Minta Gemma membacakan draf, menyebutkan nama soket tmux saat ini, atau membacakan keluaran sesi lain tanpa berpindah sesi",
          "Jika asisten suara menahan Enter, pilih “Tinjau dan kirim” dalam satu menit. Asisten memeriksa agen, terminal, dan draf sebelum mengirim Enter tanpa mengetik ulang teks",
          "Gemma keluar dari memori setelah lima menit tidak aktif, atau satu menit jika Android membutuhkan memori. Permintaan berikutnya otomatis memuat ulang model"
        ]
      },
      {
        "title": "Chat agen pemrograman (Android)",
        "items": [
          "Buka Chat untuk percakapan Claude Code atau Codex yang sudah berjalan di server Anda; ikuti panel tmux saat ini atau cari dan pilih percakapan berdasarkan judul",
          "Balasan berformat mencakup kode yang dapat disalin, tabel, daftar tugas, dan tautan. Prompt Anda disorot dengan navigasi sebelumnya/berikutnya",
          "Seret bilah gulir atau ketuk penanda untuk kembali ke perintah sebelumnya. Pilih dan salin teks dari tabel",
          "Chat dan input terminal berbagi draf. Kirim prompt dan lampirkan file setelah memasang hook agen yang ditawarkan; persetujuan kepercayaan penyedia atau pemuatan ulang mungkin masih diperlukan",
          "Chat memasang helper kecil di server dan memerlukan Python 3.8 atau lebih baru. Chat tidak pernah menjalankan atau memulai ulang agen pemrograman",
          "Antrekan hingga 16 perintah per panel saat agen bekerja atau menunggu persetujuan. Chat mengirimnya berurutan ke percakapan semula",
          "Berpindah percakapan atau kehilangan koneksi menjeda pengiriman. Periksa percakapan dan hapus perintah yang status pengirimannya belum jelas sebelum melanjutkan. Menutup panel atau menghentikan aplikasi mengosongkan antrean",
          "Saat Chat atau asisten suara dibuka, koreksi papan ketik yang terlambat tidak lagi diteruskan ke terminal"
        ]
      },
      {
        "title": "Templat prompt (eksperimental, Android)",
        "items": [
          "Nonaktif secara bawaan: aktifkan Setelan → Umum → Templat prompt, lalu buka Prompt di Beranda atau menu server tersimpan",
          "Simpan prompt, server, folder proyek, Claude Code atau Codex, dan zona waktu; jadwalkan setiap hari, hari kerja, hari pilihan, atau setiap 1–12 jam",
          "Eksekusi bersifat hanya-baca dan memerlukan Python 3.8 atau lebih baru, cron, serta agen yang sudah masuk ke akun di server. Aplikasi memasang helper dan satu entri crontab",
          "Sinkronkan templat dan hasil melalui SSH, periksa keluaran dan status, atau pilih Jalankan sekarang, Jeda, dan Hapus dari server. Model Gemma yang sudah diunduh dapat membuat atau merevisi prompt",
          "Templat dienkripsi di ponsel dan tidak disertakan dalam cadangan. Menonaktifkan fitur tidak menghentikan jadwal server; hapus jadwal tersebut dari server terlebih dahulu"
        ]
      },
      {
        title: "Asisten suara (iOS)",
        items: [
          "Layanan suara SSH · Menggunakan layanan suara Mobile SSH di server terminal ini. Jika diaktifkan, asisten dapat membaca terminal saat ini, tetapi tidak dapat mengetik perintah atau mengganti server dalam versi ini.",
          "Di perangkat ini · Di iOS 26 atau lebih baru, Apple Intelligence dapat menjawab secara lokal dalam bahasa yang didukung setelah model diunduh. Hentikan jawaban kapan saja. Pertanyaan lanjutan dapat memakai hingga enam pasang tanya jawab yang selesai.",
          "Tanya asisten offline · Siri dapat membuka asisten. Tindakan terpisah untuk pertanyaan luring tidak mengakses terminal. Siri mungkin memproses suara secara daring.",
          "Beta privat TestFlight · Tampilkan keluaran terminal → Bacakan. Baca atau pilih teks terbaru yang terlihat tanpa model bahasa atau server suara. Buka kembali asisten setelah tersambung lagi."
        ]
      }
    ],
    security:
      "Catatan keamanan: aplikasi saat ini menyimpan profil server dan kredensial yang tersimpan secara lokal di perangkat (di iOS, rahasia disimpan di Keychain sistem). Tidak ada sinkronisasi awan. Lindungi perangkat dengan kunci layar yang kuat dan hindari menyimpan kredensial di perangkat bersama."
  },
  compare: {
    metaTitle: "Perbandingan klien SSH seluler | Mobile SSH",
    metaDescription:
      "Bandingkan Mobile SSH dengan Termius, ConnectBot, ServerBox, Blink Shell, dan Termux. Jelajahi juga terminal serial dan agen pemrograman di ponsel.",
    eyebrow: "Pilihan SSH seluler",
    h1: "Perbandingan klien SSH seluler",
    intro:
      "ConnectBot di Android dan Blink Shell di iOS mendukung SSH dan Mosh. ServerBox memantau server, Termius memungkinkan tim berbagi host, dan Termux menjalankan alat Linux di Android. Bandingkan tiap aplikasi dengan Mobile SSH.",
    need: "Kebutuhan",
    compareWith: "Bandingkan Mobile SSH dengan",
    allApps: "Semua aplikasi",
    rows: [
      {
        need: "Tujuan utama",
        mobileSsh: "SSH, SFTP, VNC, dan tmux di Android dan iOS. Android juga menyediakan obrolan dengan agen pemrograman dan konsol serial.",
        termux: "Emulator terminal Android dan lingkungan Linux dengan paket APT.",
        termius: "SSH, SFTP, Mosh, dan Telnet di ponsel dan komputer. Mosh memerlukan server yang kompatibel.",
        connectbot: "Klien SSH dan Mosh sumber terbuka untuk Android.",
        serverbox: "Pemantauan server dengan terminal SSH dan Mosh.",
        blink: "SSH, Mosh, dan alat Unix lokal di iPhone dan iPad."
      },
      {
        need: "Gaya penyetelan",
        mobileSsh: "Simpan server/kredensial, pilih host perantara bila perlu, lalu hubungkan dengan pemeriksaan identitas sebelum autentikasi.",
        termux: "Pasang paket seperti OpenSSH, konfigurasi alat shell, dan bekerja dari baris perintah ala Linux.",
        termius: "Starter menyimpan koneksi di brankas lokal secara gratis. Pro menambahkan sinkronisasi antarperangkat dan Team menyediakan brankas bersama.",
        connectbot: "Simpan server dan verifikasi kuncinya.",
        serverbox: "Tambahkan server melalui SSH atau gunakan ServerBox Monitor.",
        blink: "Simpan server atau jalankan ssh langsung."
      },
      {
        need: "Kontrol terminal seluler",
        mobileSsh: "Cubit untuk memperbesar atau gunakan papan ketik eksternal. Di Android dan beta iOS terbaru, sembunyikan bilah alat dan tombol tambahan secara terpisah dalam layar penuh.",
        termux: "Lingkungan terminal yang kuat; perilakunya tergantung pada alat dan konfigurasi terpasang.",
        termius: "Add-on keyboard seluler, gestur, tab, autocomplete, snippet, dan UX terminal yang rapi.",
        connectbot: "Biarkan Ctrl, Esc, dan tombol panah terlihat.",
        serverbox: "Ketuk dua kali tombol pengubah untuk menguncinya. Atur batas riwayat gulir.",
        blink: "Atur ulang fungsi tombol dan sesuaikan pintasan."
      },
      {
        need: "Transfer berkas",
        mobileSsh: "SFTP dua panel, riwayat folder tmux, berbagi berkas jarak jauh dan menerima berbagi pada kedua platform; iOS dapat mengingat folder Files eksternal.",
        termux: "Gunakan alat baris perintah seperti scp, sftp, rsync, atau utilitas berkas yang terpasang.",
        termius: "Fitur SFTP bawaan dan manajemen host/kunci.",
        connectbot: "Kirim dan terima berkas melalui SSH dengan ZMODEM.",
        serverbox: "Tempel gambar untuk mengunggahnya dan menyisipkan jalurnya, atau telusuri file melalui SFTP.",
        blink: "Gunakan SFTP di aplikasi File atau jalankan scp."
      },
      {
        need: "Kerja multi-sesi",
        mobileSsh: "Hingga delapan panel. Di Android, bandingkan sesi dalam mode lanskap. Saat SSH tersambung kembali, Android dan beta privat iOS membuang ketikan yang belum terkirim.",
        termux: "Gunakan multiplexer seperti tmux di dalam Termux atau shell jarak jauh.",
        termius: "Tab dan tampilan terbagi tergantung platform dan paket.",
        connectbot: "Beralih di antara terminal yang terbuka.",
        serverbox: "Bagi layar dan ketik di beberapa panel sekaligus.",
        blink: "Gunakan tab dan beberapa jendela di iPad."
      },
      {
        need: "Model data",
        mobileSsh: "Profil dan kredensial disimpan di perangkat. Kedua aplikasi dapat mencadangkan pengaturan dan profil VPN. Daftar host SSH tepercaya tetap lokal.",
        termux: "Sistem berkas ala Linux dan paket di dalam lingkungan aplikasi Termux.",
        termius: "Brankas terenkripsi untuk host, kunci, snippet, aturan penerusan, known hosts, dan berbagi tim.",
        connectbot: "Pengaturan server tersimpan di perangkat dan bisa masuk cadangan Android.",
        serverbox: "Cadangan terenkripsi dan sinkronisasi melalui WebDAV atau iCloud.",
        blink: "Pilihan sinkronisasi server tersimpan melalui iCloud."
      },
      {
        need: "Kasus terbaik",
        mobileSsh: "Anda ingin aplikasi sederhana di Android atau iOS untuk menyambung ke server, memindahkan berkas, dan menjaga sesi tetap hidup.",
        termux: "Anda ingin lingkungan baris perintah lengkap di Android dan nyaman memasang/mengonfigurasi paket.",
        termius: "Anda ingin sinkronisasi lintas perangkat, fitur produktivitas rapi, brankas, dan kolaborasi.",
        connectbot: "Memeriksa server dan membuka terowongan SSH di Android.",
        serverbox: "Memantau penggunaan sumber daya dan mengelola kontainer.",
        blink: "Menulis kode di iPad dengan papan ketik eksternal."
      }
    ],
    cards: [
      {
        title: "Pilih Mobile SSH bila",
        body: "Anda ingin akses SSH langsung dari ponsel atau tablet — Android atau iOS — tanpa menyiapkan lingkungan Linux penuh atau model akun yang disinkronkan ke awan. Sangat cocok untuk server tersimpan, SFTP, sesi tmux, dan alur tunnel lokal yang cepat."
      },
      {
        title: "Pilih Termux bila",
        body: "Anda butuh manajemen paket, shell, kompilator, scripting, rsync, curl, Git, Python, Node.js, atau alat ala Linux lainnya langsung di perangkat Android."
      },
      {
        title: "Pilih Termius bila",
        body: "Anda ingin ruang kerja SSH komersial lintas platform dengan sinkronisasi brankas terenkripsi, berbagi tim, manajemen keyring, snippet, dan aplikasi yang konsisten di beberapa perangkat."
      }
    ],
    alternativesHeading: "Terminal mana yang sesuai dengan cara kerja Anda?",
    hardwareHeading: "Terminal serial untuk Android",
    alternatives: {
      connectbot: "Agar sesi tetap aktif saat berganti jaringan di Android, ConnectBot menawarkan Mosh dan Mobile SSH menawarkan Eternal Terminal. Masing-masing memerlukan perangkat lunak tersendiri di server.",
      serverbox: "ServerBox memadukan pemantauan, Docker, dan kontrol panel tmux. Di Mobile SSH, Android dan beta iOS terbaru berbagi label sesi yang dapat dicari bila keduanya memakai soket tmux yang sama.",
      blink: "Blink Shell menyinkronkan lokasi SFTP dengan File di iPhone dan iPad. Di Mobile SSH beta terbaru, tarik salah satu panel SFTP ke bawah untuk menyegarkan sisi itu saja.",
      serialUsb: "Serial USB Terminal menyediakan konsol berbasis baris untuk mikrokontroler yang tersambung lewat USB. Mobile SSH juga mendukung USB/UART di Android dengan laju baud, paritas, dan bit stop yang bisa diatur.",
      serialBluetooth: "Mobile SSH terhubung ke perangkat Bluetooth Classic SPP yang disandingkan di Android. Untuk UART lewat BLE, periksa apakah Serial Bluetooth Terminal mendukung adaptor Anda."
    },
    sources: "Sumber",
    yes: "Ya",
    no: "Tidak",
    featureHeading: "Fitur per fitur",
    featureRows: [
      { category: "Koneksi",          feature: "Berjalan di Android dan iOS",                    mobile: "yes",     termux: "Android saja",  termius: "yes", connectbot: "Android saja", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Koneksi",          feature: "Profil server tersimpan",                        mobile: "yes",     termux: "melalui ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Koneksi",          feature: "Cari server tersimpan",                          mobile: "yes",     termux: "no",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Folder / grup server",                           mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Tidak didokumentasikan", serverbox: "Tag", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Pemilih Tambah Sesi berbasis pencarian",         mobile: "Android", termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Beberapa alamat per server (roaming LAN/VPN)",   mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Catatan kredensial yang dapat dipakai ulang",    mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Kunci SSH", serverbox: "yes", blink: "Kunci SSH" },
      { category: "Koneksi",          feature: "Layar beranda menampilkan apa yang bisa dilanjutkan", mobile: "yes", termux: "no",            termius: "sebagian", connectbot: "sebagian", serverbox: "Ruang kerja", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Daftar sesi tmux luring (tanpa perlu koneksi)",  mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Server bernama ditampilkan menggantikan alamat", mobile: "yes",     termux: "melalui ssh config",            termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Koneksi",          feature: "Log masuk",                                      mobile: "yes",     termux: "no",            termius: "Pro", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Transport proxy Teleport (eksperimental)",       mobile: "Android", termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi",          feature: "Host IPv6 dan tujuan penerusan",                 mobile: "yes",     termux: "yes",           termius: "sebagian", connectbot: "sebagian", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi", feature: "Terminal serial", mobile: "Android · USB/UART", termux: "termux-usb + alat tambahan", termius: "Android", connectbot: "Tidak didokumentasikan", serverbox: "Proxmox VE / libvirt", blink: "Tidak didokumentasikan" },
      { category: "Koneksi", feature: "Serial Bluetooth Classic (perangkat yang disandingkan, SPP)", mobile: "Android", termux: "Tidak didokumentasikan", termius: "Tidak didokumentasikan", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi", feature: "Telnet (tanpa enkripsi)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi", feature: "Laporan USB HID dalam heksadesimal", mobile: "Android", termux: "termux-usb + alat tambahan", termius: "Tidak didokumentasikan", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Koneksi", feature: "Opsi untuk koneksi lambat", mobile: "Mode koneksi lambat (aktif secara bawaan di Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",         feature: "Terminal SSH",                                   mobile: "yes",     termux: "melalui OpenSSH",   termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "Emulasi xterm-256color",                         mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",         feature: "Scrollback dapat dikonfigurasi (1.000–50.000 baris)", mobile: "dapat dikonfigurasi · Batas memori bersama di Android", termux: "dapat dikonfigurasi", termius: "sebagian", connectbot: "dapat dikonfigurasi", serverbox: "dapat dikonfigurasi", blink: "Tidak didokumentasikan" },
      { category: "Terminal", feature: "Membacakan keluaran terminal", mobile: "Gemma (Android) · beta privat iOS", termux: "termux-tts-speak", termius: "Tidak didokumentasikan", connectbot: "Tidak didokumentasikan", serverbox: "Pembaca layar", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "Pencarian di terminal (scrollback)",             mobile: "yes",     termux: "no",            termius: "no", connectbot: "sebagian", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "Baris tombol tambahan (ESC/TAB/CTRL/…)",         mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "Ukuran teks dengan cubit",                       mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "yes" },
      { category: "Terminal",         feature: "Ketuk ganda panel ke layar penuh",               mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "sebagian", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "URL yang dapat diklik di keluaran terminal",     mobile: "yes",     termux: "sebagian",      termius: "yes", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "sebagian" },
      { category: "Terminal",         feature: "Seleksi teks: salin / bagikan / pilih semua",   mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "sebagian", serverbox: "sebagian", blink: "sebagian" },
      { category: "Terminal",         feature: "Dukungan keyboard hardware / Bluetooth",         mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",         feature: "Integrasi shell (OSC 133)",                      mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "Gambar inline (grafis Kitty)",                   mobile: "yes",     termux: "no",            termius: "no", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "Glyph mosaik yang digambar aplikasi (chafa, ANSI art)", mobile: "yes", termux: "tergantung font", termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Terminal",         feature: "Ketukan berfungsi sebagai klik di TUI mode mouse", mobile: "yes", termux: "yes",         termius: "no", connectbot: "sebagian", serverbox: "Tidak didokumentasikan", blink: "sebagian" },
      { category: "Terminal",         feature: "Perenderan glyph Nerd Font / powerline",         mobile: "yes",     termux: "dapat dikonfigurasi", termius: "sebagian", connectbot: "dapat dikonfigurasi", serverbox: "dapat dikonfigurasi", blink: "dapat dikonfigurasi" },
      { category: "Sesi",             feature: "Beberapa sesi SSH bersamaan",                    mobile: "hingga 8", termux: "yes",     termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sesi",             feature: "Tata letak panel kisi",                          mobile: "yes",     termux: "melalui tmux",  termius: "Tab dan tampilan terbagi", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sesi",             feature: "Gulir ramah tmux",                               mobile: "yes",     termux: "yes",           termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "sebagian", blink: "tmux (mouse on)" },
      { category: "Sesi",             feature: "Petunjuk reattach tmux saat penyambungan ulang", mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Otomatis bergabung ke sesi", blink: "tmux attach" },
      { category: "Sesi",             feature: "Peringatan agen (Claude Code / Codex)",          mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "OSC 7501", blink: "Tidak didokumentasikan" },
      { category: "Sesi", feature: "Antrekan pesan lanjutan di Chat untuk Claude Code atau Codex", mobile: "Android · 16 per panel", termux: "Tidak didokumentasikan", termius: "Tidak didokumentasikan", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Notifikasi berkelanjutan dengan daftar sesi",    mobile: "Android", termux: "sebagian",      termius: "no", connectbot: "Android", serverbox: "Android", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Layanan latar depan & wake lock",                mobile: "Android", termux: "yes",           termius: "sebagian", connectbot: "Android", serverbox: "Android", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Penyambungan ulang otomatis dengan backoff",     mobile: "yes",     termux: "melalui autossh", termius: "yes", connectbot: "Koneksi ulang otomatis", serverbox: "Koneksi ulang otomatis", blink: "Tidak didokumentasikan" },
      { category: "Berkas",           feature: "UI transfer berkas SFTP bawaan",                 mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Z-Modem (tanpa SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Berkas",           feature: "Penjelajah dua panel lokal + jarak jauh",        mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Tidak didokumentasikan", serverbox: "sebagian", blink: "Tidak didokumentasikan" },
      { category: "Berkas",           feature: "Antrean unggah / unduh",                         mobile: "yes",     termux: "no",            termius: "yes", connectbot: "Tidak didokumentasikan", serverbox: "sebagian", blink: "Files.app" },
      { category: "Berkas",           feature: "Ganti nama / hapus / buat jarak jauh",           mobile: "yes",     termux: "sftp",            termius: "yes", connectbot: "melalui CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Berkas",           feature: "Tampilan izin berkas jarak jauh",                mobile: "yes",     termux: "sftp (ls -l)",            termius: "Tidak didokumentasikan", connectbot: "melalui CLI", serverbox: "yes", blink: "melalui CLI" },
      { category: "Berkas",           feature: "Urutkan berdasarkan nama atau tanggal per host", mobile: "yes",     termux: "no",            termius: "sebagian", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Tunnel",           feature: "Penerusan port lokal",                           mobile: "yes",     termux: "melalui CLI",       termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Tunnel",           feature: "Tunnel tersimpan bersama profil server",         mobile: "yes",     termux: "melalui ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Tunnel",           feature: "Tambah / hapus tunnel saat runtime",             mobile: "yes",      termux: "OpenSSH (ssh -O)",            termius: "yes", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "ControlMaster" },
      { category: "Kunci",            feature: "Autentikasi kata sandi",                         mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Kunci",            feature: "Autentikasi kunci privat",                       mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Kunci",            feature: "Pembuatan kunci di perangkat",                   mobile: "yes",     termux: "melalui ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Kunci",            feature: "Bagikan / simpan kunci publik yang dibuat",      mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "Tidak didokumentasikan", blink: "ssh-copy-id" },
      { category: "Cadangan",         feature: "Ekspor / impor cadangan server",                 mobile: "yes",     termux: "melalui termux-backup", termius: "brankas awan Pro", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Sinkronisasi opsional)" },
      { category: "Cadangan",         feature: "Berkas cadangan lokal terenkripsi",              mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Cadangan",         feature: "Tidak perlu akun",                               mobile: "yes",     termux: "yes",           termius: "sebagian", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Privasi & biaya",  feature: "SSH, SFTP, dan penerusan port lokal gratis",                              mobile: "yes",     termux: "OpenSSH",           termius: "Starter", connectbot: "SSH + Tunnel", serverbox: "yes", blink: "Uji coba gratis" },
      { category: "Privasi & biaya",  feature: "Tanpa iklan",                                   mobile: "yes",     termux: "yes",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Privasi & biaya",  feature: "Opsi keluar analitik",                           mobile: "yes", termux: "tanpa analitik", termius: "sebagian", connectbot: "GitHub · tanpa analitik", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Privasi & biaya",  feature: "Data hanya lokal (tanpa sinkronisasi awan)",     mobile: "yes",     termux: "yes",           termius: "Starter", connectbot: "Cadangan (Android)", serverbox: "Sinkronisasi opsional", blink: "Sinkronisasi opsional" },
      { category: "Privasi & biaya",  feature: "Layar aman (blokir penangkapan layar)",          mobile: "Android · iOS (perekaman dan pencerminan)",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Eternal Terminal (sesi tangguh)",                mobile: "yes",     termux: "melalui CLI",   termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Pasang etserver otomatis melalui SSH",           mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Pengelola sesi tmux",                            mobile: "yes",     termux: "melalui CLI",   termius: "no", connectbot: "melalui CLI", serverbox: "yes", blink: "melalui CLI" },
      { category: "Sesi", feature: "Pencarian sesi tmux berdasarkan label", mobile: "Android · iOS (TestFlight)", termux: "Tidak didokumentasikan", termius: "Tidak didokumentasikan", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Sesi",             feature: "Pengelola sesi herdr dan Zellij",                mobile: "yes"    , termux: "melalui CLI",   termius: "no", connectbot: "melalui CLI", serverbox: "melalui CLI", blink: "melalui CLI" },
      { category: "Sesi",             feature: "Balasan satu ketuk untuk agen yang tertahan",    mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "Tidak didokumentasikan", blink: "Tidak didokumentasikan" },
      { category: "Plugin",           feature: "Dukungan plugin",                                mobile: "yes",     termux: "melalui paket", termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" },
      { category: "Plugin",           feature: "Katalog plugin pasang-sesuai-kebutuhan",         mobile: "yes",     termux: "no",            termius: "no", connectbot: "Tidak didokumentasikan", serverbox: "yes", blink: "Tidak didokumentasikan" }
    ],
    agentAppsHeading: "Mobile SSH vs aplikasi agen pemrograman AI",
    agentAppsIntro:
      "Mobile SSH terhubung langsung melalui SSH. Android dan iOS berbagi label sesi tmux saat menggunakan server dan soket yang sama. Di Chat pada Android, Anda dapat mengantrekan pesan saat Claude Code atau Codex bekerja atau menunggu persetujuan. Chat mengirimnya secara berurutan ke percakapan semula dan menjeda antrean jika Anda berpindah percakapan atau koneksi terputus.",
    agentAppsRows: [
      { feature: "Obrolan agen atau transkrip langsung", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Antrekan pesan saat agen sibuk", mobile: "Android · 16 per panel", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Tidak didokumentasikan", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Mendukung beberapa agen pemrograman", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Codex saja", claude: "Claude Code saja", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Penyedia yang didukung", paseo: "Penyedia yang didukung + ACP" },
      { feature: "Berjalan di mesin Anda sendiri (bukan awan vendor)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "SSH langsung — tanpa relay awan", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Hanya di komputer", paseo: "Hanya di komputer/CLI" },
      { feature: "Terminal SSH umum (jalankan perintah apa pun)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal komputer yang dipasangkan", t3code: "Terminal mesin yang dipasangkan", paseo: "Terminal melalui daemon" },
      { feature: "Transfer berkas SFTP", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Tidak didokumentasikan", happy: "no", moshi: "Dokumentasi bertentangan", orca: "Hanya di komputer", t3code: "Tidak didokumentasikan", paseo: "Tidak didokumentasikan" },
      { feature: "Penerusan port lokal", mobile: "yes", cursor: "Tidak didokumentasikan", copilot: "Tidak didokumentasikan", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Pratinjau pengembangan (Pro)", orca: "Hanya di komputer", t3code: "Hanya di komputer", paseo: "Pratinjau layanan HTTP" },
      { feature: "Pengelola sesi tmux", mobile: "yes", cursor: "Tidak didokumentasikan", copilot: "Tidak didokumentasikan", chatgpt: "no", claude: "no", onepilot: "Tidak didokumentasikan", happy: "no", moshi: "Pro", orca: "Tidak didokumentasikan", t3code: "Tidak didokumentasikan", paseo: "Tidak didokumentasikan" },
      { feature: "Bekerja dengan agen yang Anda pasang sendiri", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Peringatan agen (saat agen yang terhubung membutuhkan masukan)", mobile: "yes", cursor: "yes", copilot: "Tidak didokumentasikan", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "Akun T3 Connect", paseo: "yes" },
      { feature: "Setujui/tolak prompt agen dengan satu ketuk", mobile: "yes", cursor: "Izinkan sekali (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro setelah masa uji coba", orca: "Agen yang didukung", t3code: "yes", paseo: "Agen yang didukung" },
      { feature: "Tanpa penyiapan server atau SSH", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Pemasangan dengan komputer", moshi: "no", orca: "Pemasangan dengan komputer", t3code: "Server + pemasangan", paseo: "Daemon + pemasangan" },
      { feature: "Android dan iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "iOS saja", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Tidak perlu akun", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay memerlukan akun", t3code: "LAN/Tailscale; T3 Connect memerlukan akun", paseo: "yes" },
      { feature: "Tanpa paywall Pro (semua fitur gratis)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "paket gratis", claude: "no", onepilot: "no", happy: "paket gratis", moshi: "no", orca: "yes", t3code: "paket gratis", paseo: "yes" },
      { feature: "Sumber terbuka", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "Chat memerlukan Python 3.8 atau yang lebih baru di server. Untuk mengirim pesan atau berkas, Anda juga memerlukan hook agen. Happy, Orca, T3 Code, dan Paseo terhubung ke perangkat lunak pendamping. ChatGPT (Codex Remote) dan Claude (Remote Control) dapat mengendalikan agen masing-masing yang berjalan di komputer Anda.",
    agentAppsSourcesNote: "Grok Build (Cursor) memerlukan paket dengan Cloud Agents. Remote Control dapat menjalankan alat di komputer Anda. Di GitHub Mobile, Anda dapat menyetujui permintaan dari sesi Copilot CLI lokal. Jika kebijakan organisasi mengizinkan, paket Copilot berbayar mendukung tugas di cloud, runner GitHub Actions di server sendiri, serta pratinjau Claude dan Codex. Moshi mencantumkan SFTP di Google Play dan menjelaskan pengunggahan melalui SCP dalam dokumentasinya. Penyedia agen mungkin mengenakan biaya terpisah. Diperiksa pada 31 Desember 2026.",
  },
  privacy: {
    metaTitle: "Kebijakan Privasi | Mobile SSH",
    metaDescription:
      "Cara Mobile SSH menangani data, identitas, cadangan, trafik SSH/VPN, berkas, suara, templat prompt, analitik dan izin di Android/iOS.",
    eyebrow: "Privasi",
    h1: "Kebijakan Privasi",
    intro:
      "Mobile SSH menyimpan konfigurasi di perangkat dan menghubungi server/layanan pilihan Anda. Tidak perlu akun Mobile SSH atau sinkronisasi awan. VPN opsional Android dan iOS merutekan trafik perangkat terpilih melalui server yang diatur. Di Android, asisten suara eksperimental dapat menjalankan model ucapan di ponsel Anda, dan templat prompt eksperimental dapat berjalan terjadwal di server Anda sendiri; keduanya tetap mati sampai Anda menyalakannya.",
    sections: [
      {
        heading: "Informasi yang tersimpan di perangkat Anda",
        body: "Data tersimpan mencakup profil server, kredensial, kunci privat, identitas host, host perantara, aturan terowongan, snapshot sesi, riwayat login, jalur berkas, izin akses folder, dan pengaturan aplikasi. Android dan iOS juga menyimpan konfigurasi VPN/proxy beserta rahasianya. Rahasia iOS memakai Keychain. Android mengenkripsi inventaris dengan kunci yang dilindungi Keystore, tetapi dapat menyimpannya sebagai teks biasa jika enkripsi tidak tersedia; penyimpanan profil WireGuard, Shadowsocks, dan OpenVPN mewajibkan enkripsi. Cadangan awan Android dinonaktifkan. Log debug opsional disimpan secara lokal. Android juga menyimpan templat prompt dan draf (terenkripsi), halaman Chat agen pemrograman terbaru dan hasil eksekusi prompt (disimpan hingga 30 hari, tidak masuk cadangan), markah dan riwayat peramban dalam aplikasi, kredensial awan yang Anda minta diingat oleh Penyiapan VPN (dienkripsi Keystore, tidak pernah diberikan ke plugin), serta model ucapan yang Anda unduh."
      },
      {
        heading: "Informasi yang dikirim melalui jaringan",
        body: "Autentikasi SSH menuju server/bastion pilihan setelah verifikasi identitas. Trafik terminal, SFTP, VNC dan penerusan menuju titik akhir pilihan. Katalog dan unduhan plugin menghubungi sumbernya. Profil VPN/proxy Android dan iOS dapat membawa trafik aplikasi lain dan DNS melalui SSH, WireGuard, Shadowsocks atau OpenVPN sesuai rute. Trafik ini tidak dikirim ke analitik atau penyimpanan awan Mobile SSH. Saat Anda mengetuk Unduh untuk model ucapan di perangkat, aplikasi mengambil berkas dari Hugging Face; Hugging Face menerima permintaan unduhan biasa, bukan suara, server, atau kredensial Anda. Dengan plugin opsional Penyiapan VPN, aplikasi memakai kredensial awan yang Anda masukkan untuk mengirim permintaan membuat, memeriksa, atau menghapus server langsung dari ponsel ke penyedia awan yang Anda pilih."
      },
      { heading: "Koneksi langsung (Android)", body: "Telnet mengirim sandi dan data tanpa enkripsi. Gunakan hanya di jaringan tepercaya. Kredensial SSH tersimpan tetap terpisah." },
      { heading: "Asisten suara di Android (eksperimental)", body: "Asisten suara bersifat eksperimental dan mati secara bawaan; asisten ini tidak melakukan apa pun sampai Anda mengaktifkannya di Pengaturan. Mikrofon hanya merekam selama percakapan yang Anda mulai sedang aktif, selama Anda menahan tombol mikrofon, atau selama Anda merekam profil suara; Android menampilkan notifikasi selama percakapan dapat mendengarkan. Dengan Gemma di ponsel ini, ucapan dikenali dan dijawab di perangkat: audio dan transkrip tidak dikirim ke Mobile SSH, ke server suara, atau ke Google. Perintah yang diusulkan Gemma hanya berjalan di server yang dikendalikan percakapan dan hanya setelah Anda mengonfirmasinya, kecuali daftar pendek pemeriksaan hanya-baca. Prompt yang Anda diktekan untuk Claude Code atau Codex baru diketik ke agen itu di server Anda setelah Anda mengonfirmasinya atau mengetuk Kirim; agen lalu memperlakukannya seperti prompt yang diketik di terminalnya dan mengirimkannya ke penyedianya dengan akun Anda. Balasan diucapkan oleh suara teks-ke-ucapan yang terpasang di ponsel Anda; jika ada yang belum terpasang, aplikasi dapat meminta mesin ucapan ponsel untuk mengunduhnya. Dengan server suara milik Anda, audio, transkrip, dan balasan dikirim ke server itu: melalui koneksi SSH Anda jika aplikasi memasangnya di salah satu server tersimpan Anda, atau melalui koneksi terenkripsi (wss) jika Anda memasukkan alamat server suara kustom. Server itu dapat meneruskannya ke penyedia ucapan atau AI yang Anda atur di sana, sesuai ketentuan mereka. Jika Anda memakai suara ElevenLabs, ponsel memakai kunci API yang tersimpan di plugin ElevenLabs untuk mendapatkan token sekali pakai dari ElevenLabs dan hanya meneruskan token itu ke server suara Anda, yang mengirim teks balasan ke ElevenLabs untuk diucapkan. Pengenalan ucapan Android dan pengetikan suara keyboard ditangani oleh penyedia ucapan ponsel Anda, yang mungkin memakai layanan online. Profil suara untuk pencocokan suara hanya dikirim ke server suara Anda dan disimpan di sana. Audio suara tidak pernah dikirim ke analitik; rekaman debug hanya menyertakannya jika Anda menyalakannya secara terpisah." },
      { heading: "Templat prompt di Android (eksperimental)", body: "Templat prompt adalah fitur eksperimental yang tetap mati sampai Anda menyalakannya di Pengaturan. Templat disimpan terenkripsi di ponsel dan tidak masuk cadangan. Jika server tersimpan memiliki templat, aplikasi memasang program pembantu kecil di folder home Anda di server itu dan menambahkan satu baris bertanda ke crontab pengguna Anda, yang menjalankan pembantu setiap menit. Pembantu menyimpan salinan templat dan hasil eksekusinya di server, lalu menjalankannya dengan alat baris perintah Claude Code atau Codex yang sudah terpasang dan masuk di sana; alat itu mengirim prompt dan berkas yang dibacanya ke penyedianya dengan akun Anda dan sesuai ketentuan penyedia tersebut. Eksekusi bersifat hanya-baca. Ponsel menyinkronkan templat dan membaca hasil melalui SSH saat Anda terhubung, dan menyimpan hasil terenkripsi hingga 30 hari. Menulis atau merevisi templat dengan Gemma dilakukan di ponsel. Hapus dari server menghapus pembantu dan baris crontab-nya, dan juga dapat menghapus templat serta riwayat eksekusi yang disimpan di server. Mobile SSH tidak menerima templat, prompt, atau hasil Anda." },
      { heading: "Chat agen pemrograman di Android", body: "Untuk menampilkan percakapan Claude Code atau Codex, aplikasi mengunggah program pembantu kecil ke server Anda dan membaca berkas sesi agen di sana melalui SSH. Pembantu dapat menyimpan cache halaman percakapan di folder home Anda, dan ponsel menyimpan halaman terbaru di penyimpanan pribadi aplikasi hingga 30 hari, tidak masuk cadangan. Jika Anda memasang hook agen, pembantu menambahkan entri Mobile SSH ke pengaturan hook agen di server itu. Teks yang Anda kirim dari Chat dikirim ke agen tersebut di server Anda, yang memperlakukannya seperti prompt yang diketik di terminalnya. Pesan antrean disimpan di memori panel sampai dikirim atau dihapus. Menutup panel mengosongkan antreannya." },
      { heading: "Penyiapan VPN awan di Android", body: "Plugin opsional Penyiapan VPN membuat server WireGuard di akun awan milik Anda. Kredensial yang Anda masukkan dipakai oleh aplikasi itu sendiri untuk menandatangani permintaan hanya ke penyedia tersebut; plugin tidak menerimanya. Jika Anda memilih untuk mengingatnya, kredensial disimpan di perangkat ini dengan enkripsi Android Keystore. Server, konfigurasinya, dan biaya apa pun menjadi milik akun awan Anda sampai Anda menghapusnya. Konfigurasi klien yang diekspor atau kode QR berisi kunci privat." },
      {
        heading: "Transfer berkas dan akses penyimpanan",
        body: "Transfer memakai berkas/folder pilihan tanpa izin penyimpanan menyeluruh. Android mempertahankan izin folder. iOS memakai folder aplikasi atau mengingat folder Files, serta mengimpor dokumen, foto dan berkas bersama melalui antarmuka sistem. Penyedia berkas dapat memakai awannya sendiri. Membuka atau berbagi mengirim berkas ke aplikasi/tujuan pilihan."
      },
      {
        heading: "Log dan pemecahan masalah",
        body: "Percobaan login dicatat lokal saat menyambung. Perekaman debug opsional: Android memperingatkan diagnostik memuat setiap tombol termasuk sandi, lalu mengekspor arsip. Log iOS mencatat alamat, kegagalan, penyambungan ulang, pergantian jaringan dan diagnostik tmux. Periksa sebelum berbagi karena dapat mengungkap detail server dan rahasia ketikan Android."
      },
      { heading: "Analitik penggunaan", body: "Android dan iOS memerlukan persetujuan tegas di tiap perangkat. Cadangan tidak memindahkan persetujuan. Saat diaktifkan, Mobile SSH di Android mengirim interaksi fitur (termasuk penggunaan VPN/proksi dan jenis multiplekser terminal), diagnostik koneksi, versi aplikasi/OS, model perangkat, bahasa, dan ID sesi sementara melalui HTTPS ke Aptabase untuk meningkatkan aplikasi. iOS mengirim data perangkat dan sesi serupa saat aplikasi dibuka, koneksi dimulai, kunci dibuat, multiplekser diganti, atau desktop jarak jauh dibuka. Aktivitas VPN dikecualikan. Aptabase memproses alamat IP permintaan dan User-Agent untuk memperoleh negara/wilayah dan pengenal pseudonim harian; alamat IP asli atau User-Agent tidak disimpan bersama analitik. Peristiwa tidak mencakup lalu lintas penelusuran, kueri DNS, alamat server, nama pengguna, kredensial, perintah, isi berkas, audio suara, transkrip, prompt, dan templat. Semua fitur berfungsi tanpa analitik. Menonaktifkan analitik di Pengaturan menghentikan pengumpulan, menghapus peristiwa tertunda dan mencoba membatalkan permintaan aktif. Data yang telah diterima Aptabase tetap tersimpan. Lihat [perjanjian pemrosesan data Aptabase](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Cadangan yang Anda ekspor",
        "body": "Di Android dan iOS, cadangan lengkap memuat inventaris, pengaturan, profil VPN dan proxy beserta rahasianya. Frasa sandi mengenkripsi berkas; tanpa itu sandi dan kunci privat berupa teks biasa. Anda memilih lokasi simpan/bagikan. Kepercayaan SSH, sesi aktif dan izin folder sistem dikecualikan. Pratinjau impor menunjukkan bagian dan preferensi keamanan yang diterapkan. Templat prompt, model ucapan yang diunduh, pengaturan host suara, kredensial Penyiapan VPN, serta riwayat Chat atau eksekusi yang di-cache tidak disertakan. Setelan mode koneksi lambat dan USB HID tetap di perangkat asal dan tidak masuk dalam cadangan Android."
      },
      {
        "heading": "Perutean VPN di Android",
        "body": "VPN perangkat memerlukan persetujuan Android dan berlanjut sampai dihentikan atau diakhiri sistem. Satu VPN perangkat sekaligus; proxy SOCKS lokal dapat bersama VPN lain. SSH membawa TCP/DNS, UDP lain yang ditugaskan diblokir. Berhenti, berganti atau mengakhiri aplikasi mengakhiri perlindungan VPN lama; tanpa jaminan selalu aktif/penguncian."
      },
      { heading: "Asisten suara (iOS)", body: "Dalam mode lokal, dikte dan jawaban tetap di perangkat. Mode server mengirim pesan lewat SSH ke layanan suara Anda. Berbagi keluaran terminal yang terlihat aktif secara bawaan. Nonaktifkan untuk data sensitif. Siri dapat membuka asisten. Tindakan terpisah untuk pertanyaan luring tidak mengakses terminal. Siri mungkin memproses suara secara daring." }
    ],
    permissionsHeading: "Izin",
    permissions: [
      { label: "Internet", body: "dipakai untuk koneksi SSH, transfer, desktop, VPN, plugin dan analitik yang diaktifkan." },
      { label: "Wake lock dan Wi-Fi lock", body: "digunakan di Android untuk menjaga sesi SSH tetap aktif saat perangkat tidur." },
      { label: "Layanan latar depan dan notifikasi", body: "digunakan di Android untuk menangani koneksi aktif di latar belakang; di iOS, notifikasi digunakan untuk peringatan agen." },
      { label: "Akses berkas", body: "diberikan lewat pemilih folder, dokumen dan foto sistem; iOS dapat mengingat folder Files eksternal. Tidak ada permintaan izin penyimpanan menyeluruh." },
      {
        "label": "Persetujuan VPN (Android / iOS)",
        "body": "diperlukan sebelum klien VPN bawaan merutekan trafik perangkat. Proxy SOCKS saja tidak menempati slot VPN. iOS meminta izin terpisah untuk memasang konfigurasi VPN. Memulihkan cadangan tidak memberikan persetujuan VPN."
      },
      {
        "label": "USB dan NFC (Android)",
        "body": "untuk berbicara dengan kunci FIDO2 fisik saat pendaftaran atau tanda tangan SSH, dengan izin USB dan konfirmasi sentuhan/PIN sesuai kebutuhan."
      },
      { label: "Serial USB / UART · USB HID (Android)", body: "Android meminta akses untuk setiap adaptor USB atau perangkat HID. Aplikasi memproses laporan HID secara lokal dan menghapus riwayat yang ditampilkan saat koneksi terputus." },
      { label: "Bluetooth (Android)", body: "Izin perangkat di sekitar memungkinkan Anda memilih dan terhubung ke perangkat Bluetooth Classic SPP yang sudah disandingkan. Aplikasi tidak memindai perangkat atau meminta lokasi." },
      { label: "Mikrofon (Android)", body: "hanya dipakai untuk percakapan suara dan tekan-untuk-bicara yang Anda mulai, serta untuk merekam profil suara. Notifikasi ditampilkan selama percakapan dapat mendengarkan." },
      { label: "Pengaturan audio (Android)", body: "dipakai untuk memutar asisten melalui ponsel, speaker, headset, atau audio mobil." },
      { label: "Asisten default (Android, opsional)", body: "jika Anda memilih Mobile SSH sebagai asisten ponsel, tekan lama pada headset dapat memulai atau melanjutkan percakapan, juga saat ponsel terkunci; teks percakapan tetap tersembunyi sampai Anda membuka kunci." },
      { label: "Transfer data di latar belakang (Android)", body: "menjaga penyiapan VPN terpandu tetap berjalan saat Anda meninggalkan layarnya." },
      { label: "Mikrofon (iOS)", body: "Izinkan akses mikrofon dan pengenalan ucapan di Pengaturan iOS untuk menggunakan dikte, atau ketik pesan Anda. Layanan suara SSH · Periksa teks sebelum mengirimnya. Dikte menggunakan pengenalan ucapan Apple dan dapat mengirim audio ke Apple." }
    ],
    securityHeading: "Tanggung jawab keamanan",
    securityBody:
      "Lindungi perangkat dan cadangan ekspor. Untuk memeriksa sendiri kunci host SSH baru, matikan kepercayaan otomatis di Android atau iOS sebelum koneksi pertama. Konfirmasikan sidik jari dengan administrator lewat saluran tepercaya. Periksa perubahan sebelum mengganti identitas. Layar aman memblokir tangkapan/rekaman Android; iOS menyembunyikan pratinjau pengalih serta rekaman/pencerminan, tetapi tidak dapat memblokir tangkapan manual.",
    contactHeading: "Kontak",
    contactBody: "Kontak dukungan: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Dokumentasi | Mobile SSH",
    metaDescription: "Dokumentasi pengguna akhir untuk Mobile SSH di Android dan iOS.",
    eyebrow: "Panduan pengguna",
    h1: "Dokumentasi Mobile SSH",
    intro:
      "Panduan identitas SSH, host perantara, terminal/VNC, multiplexer, SFTP, cadangan, terowongan lokal dan VPN Android dengan perbedaan platform.",
    cards: [
      { slug: "getting-started",  title: "Memulai",           text: "Pasang, verifikasi identitas, atur host perantara/kunci dan cadangkan konfigurasi." },
      { slug: "terminal",         title: "Terminal",          text: "Gunakan kontrol terminal, tmux, herdr, Zellij, peringatan agen dan desktop VNC." },
      { slug: "file-transfer",    title: "Transfer berkas",   text: "Transfer berkas, ingat folder dan bagikan ke sesi atau aplikasi lain." },
      { slug: "port-forwarding",  title: "Penerusan port",    text: "Atur terowongan lokal dan SSH VPN, SOCKS5, WireGuard, Shadowsocks, OpenVPN Android." },
      { slug: "troubleshooting",  title: "Pemecahan masalah", text: "Diagnosis masalah identitas, host perantara, terminal, transfer, cadangan dan VPN." },
      {"slug":"cloud-vpn","title":"VM cloud dan wg-easy","text":"Buat VM ber-IP publik, hubungkan melalui SSH, lalu instal wg-easy, dengan penjelasan ketersediaan plugin dan penghapusan sumber daya."}
    ]
  },
  docsNav: {
    home: "Beranda dokumentasi",
    gettingStarted: "Memulai",
    terminal: "Terminal",
    fileTransfer: "Transfer berkas",
    portForwarding: "Penerusan port",
    troubleshooting: "Pemecahan masalah",
    cloudVpn: "VM cloud dan wg-easy"
  },
  about: {
    metaTitle: "Tentang | Mobile SSH",
    metaDescription: "Tentang Mobile SSH: versi, penulis, lisensi, dan pemberitahuan open-source untuk klien SSH Android dan iOS.",
    eyebrow: "Tentang",
    h1: "Tentang Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC dan multiplexer Android/iOS, dengan cadangan lokal, identitas terverifikasi dan host perantara. Android juga memiliki kunci keamanan fisik.",
    appHeading: "Tentang aplikasi",
    versionLabel: "Versi",
    iosChannel: "Beta privat TestFlight",
    authorLabel: "Penulis",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Lisensi",
    licenseValue: "Apache 2.0",
    websiteLabel: "Situs",
    privacyLabel: "Kebijakan privasi",
    privacyLinkText: "Kebijakan privasi",
    noticesHeading: "Pemberitahuan open source",
    noticesIntro: "Mobile SSH dibangun di atas pustaka open-source dan komponen pihak ketiga berikut. Setiap komponen digunakan menurut lisensinya masing-masing.",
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
    openvpnSourceHeading: "Kode sumber OpenVPN",
    openvpnSourceBody: "OpenVPN 3 Core digunakan dengan lisensi MPL 2.0. Unduh kode sumber yang tercakup dan versi dependensi yang persis digunakan, teks lisensi, serta informasi build native.",
    openvpnSourceLabel: "Unduh arsip kode sumber",
    certificatesHeading: "Sertifikat",
    apkCertificateLabel: "Sertifikat penandatanganan APK yang dipasang langsung (PEM)",
    apkCertificateBody: "Sertifikat publik ini mengidentifikasi penanda tangan APK Mobile SSH yang dipasang langsung. Google Play dapat menandatangani unduhan dengan sertifikat berbeda.",
    serverCertificateBody: "Sertifikat server SSH dan VPN harus berasal dari administrator server atau penyedia VPN Anda. Verifikasi sidik jarinya melalui saluran tepercaya; sertifikat penandatanganan ini bukan CA VPN.",
    signingHelpLabel: "Dokumentasi penandatanganan Android",
    contactHeading: "Kontak",
    contactBody: "Kontak dukungan: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
