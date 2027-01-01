import type { Dict } from "../types";

export const yue: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "語言",
    languageSwitcher: "切換語言"
  },
  nav: {
    blog: "網誌",
    home: "首頁",
    features: "功能",
    docs: "說明文件",
    compare: "對比",
    about: "關於",
    privacy: "私隱"
  },
  footer: {
    discordCommunity: "Discord 上嘅 Mobile SSH 社群",
    beta: "參與測試",
    tagline: "為 Android 同 iOS 裝置而設嘅集中式 SSH、SFTP 同終端機工作流程。",
    documentation: "說明文件",
    comparison: "對比",
    privacy: "私隱",
    contact: "聯絡",
    feedback: "意見回饋"
  },
  home: {
    metaTitle: "Mobile SSH — Android 同 iOS 嘅 SSH 用戶端",
    metaDescription:
      "喺 Android 同 iOS 管理 SSH 工作階段、共享 tmux 標籤同埋用 SFTP 傳檔。喺 Android 排隊發訊息，或者喺 iPhone 用 Siri 開助理。",
    eyebrow: "Android 同 iOS 嘅 SSH 用戶端",
    h1: "Mobile SSH",
    intro:
      "用 SSH、SFTP 同 VNC 管理伺服器，喺 Android 同 iOS 按標籤搵 tmux 工作階段。喺 Android 可以將畀 Claude Code 或 Codex 嘅跟進訊息排隊，喺 iPhone 可以叫 Siri 開語音助理。",
    versionLine: "{count} 種語言 · Android 原始碼 {version} · iOS {iosVersion} · TestFlight 內測版",
    ctaDocs: "睇說明文件",
    ctaPlay: "喺 Google Play 下載",
    ctaIos: "喺 TestFlight 下載 iOS 公測版",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone 同 iPad",
    advantagesHead: "點解揀 Mobile SSH",
    advantagesIntro: "針對手機 SSH 用戶端慣常出嘅問題嚟設計。",
    advantages: [
      { title: "冇 Pro 級數，冇廣告", text: "所有功能都喺同一個 App 入面。冇 paywall 將主要功能擺喺 Pro 升級後面，終端機上面亦冇廣告 banner。" },
      { title: "憑證留喺你嘅裝置", text: "儲存嘅伺服器同憑證都留喺你嘅裝置。Mobile SSH 唔強制開帳戶，亦冇雲端憑證庫；連接嘅伺服器同雲端帳戶仍然係你嘅。" },
      { title: "儲存主機，一撳就連", text: "主機加一次，下次搜尋撳一下就再連 —— 連金鑰、連接埠同已設定好嘅通道都齊。" },
      { title: "代理提示，一撳就答到", text: "Claude Code、Codex 或者其他代理一需要你，你即刻知：個窗格會變琥珀色，工具列個徽章會數住有幾多個等緊你，喺 Agents 清單一撳就答到個提問 —— 唔使喺終端機度打字。" },
      { title: "鍵盤上面嘅終端機按鍵", text: "十三個鍵嘅一行 —— ESC、TAB、CTRL、方向鍵、Home、End、PgUp、PgDn —— 唔夠位嗰陣會換去第二行，而唔係要滑動，所以冇按鍵會匿埋喺畫面外。仲可以由預設面板加入 F1–F12、Ctrl 組合鍵，或者你自己嘅跳脫序列。" },
      { title: "唔使打指令嘅連接埠轉發", text: "通道黐喺伺服器設定檔度，連線即自動開。" },
      { title: "熄屏漫遊都頂得住", text: "俾一個已儲存嘅伺服器設幾個位址 —— 譬如屋企 LAN IP 同 VPN IP —— Mobile SSH 會撥邊個有回應就用邊個，仲會優先試上次連得通嗰個，網絡一變就即刻重連。喺 Android，前景服務同 wake lock 令 shell 喺熄屏時都唔斷；喺 iOS，自動重連加 tmux 自動 attach 令你返返去頭先停低嘅位置。" },
      { title: "Eternal Terminal", text: "可選嘅 ET 傳輸令遠端 shell 喺斷網、休眠同 IP 轉變之間都唔斷。主機上冇 etserver？Mobile SSH 可以經 SSH 幫你裝好。" },
      { title: "用插件擴充", text: "瀏覽公開目錄，按需要安裝插件嚟加入新工作流。每個插件都會下載並經 SHA-256 驗證後放入 App 專屬儲存。" }
    ],
    sectionAHead: "為流動裝置上嘅 SSH 工作而設計",
    sectionAIntro:
      "Mobile SSH 幫你縮短常見嘅管理路徑：儲存伺服器、連線、保持工作階段、需要嗰陣搬檔案、然後快速返去仲開緊嘅終端機。",
    features: [
      { title: "SSH 終端機", text: "xterm-256color 終端機，支援 24-bit 真彩色、斜體、終端機內搜尋、OSC 133 shell 整合，仲有捏住調文字大細 —— Android 同 iOS 上仲有可設定嘅字型同配色，以及 Nerd Font powerline／圖示字形。" },
      { title: "直接連線 (Android)", text: "用 USB/UART 或者已配對嘅傳統藍牙裝置連接主控台，亦可以睇 USB HID 報告。只好喺可信嘅網絡用 Telnet。呢幾個選項預設都係關閉嘅。" },
      { title: "多工作階段格網", text: "同時最多八個 SSH 工作階段喺可調大小嘅格網入面 —— 撳窗格聚焦、雙撳入全螢幕、捏住調文字大細。" },
      { title: "撳得嘅連結", text: "終端機輸出裡面嘅 URL 會有底線，撳一下就喺瀏覽器打開 —— 唔使複製或者切換 App。" },
      { title: "伺服器資料夾同名稱", text: "將已儲存嘅伺服器整理入可摺疊嘅群組，仲可以幫伺服器改個名，清單就顯示個名而唔係位址。一旦個名會有歧義，位址就會自動走返出嚟，所以每一行都唔會撈亂。" },
      { title: "代理提示", text: "代理會經終端機報告自己，所以個 App 知道邊個卡住咗、卡喺乜嘢。喺 Agents 清單一撳就答到；提示係取代而唔會疊埋一堆，撳一下就會打開響嗰個窗格。" },
      { title: "私鑰", text: "用密碼或者私鑰登入，喺裝置產生 Ed25519 或 ECDSA（Android 亦有 RSA）。Android 仲支援 USB/NFC FIDO2 金鑰同按伺服器開啟嘅 SSH 代理轉發。" },
      { title: "SFTP 傳輸", text: "瀏覽本機同遠端檔案、排隊傳輸、重新命名、刪除同檢查權限。Android 可以繼續、重試或重新開始失敗嘅傳輸，亦可以喺終端頂部跟進上載。" },
      { title: "連接埠轉發", text: "將本機通道規格同伺服器設定檔一齊儲存，連線時就會自動開 —— 就算喺新網絡上重連之後都會返嚟，唔使你自己再手動起過。" },
      { title: "重連工作流", text: "一轉網絡，工作階段就即刻重撥，唔使等死咗嘅路由逾時；正喺退避等候嘅工作階段，一有可用網絡就即刻醒返。喺 iOS，靜靜雞停咗回應嘅伺服器都會俾偵測到並重新連線。" },
      { title: "備份與還原", text: "備份伺服器、憑證同設定，可揀密碼加密並預覽合併／取代。兩個平台都包括 VPN 設定。目前兩個平台共用格式，支援嘅平台專用設定都會保留。" },
      { title: "Eternal Terminal", text: "用 Eternal Terminal（ET）連線，令工作階段喺斷網、休眠同 IP 轉變之間都唔斷 —— 仲可以選擇經 SSH 自動裝好 etserver。" },
      { title: "多工器管理器", text: "兩個平台用 tmux、herdr 同 Zellij 管理器附加、改名、建立、分割、縮放或結束工作階段。共用工具列掣開可用管理器，儲存伺服器可揀連線時附加邊個。" },
      { title: "插件", text: "瀏覽同安裝經校驗和驗證嘅外掛。Android 可以由原本目錄更新外掛並保留設定同資料，設定精靈嘅變更要先檢視再批准。" },
      {
        "title": "伺服器身份同跳板機",
        "text": "兩個平台都可經儲存堡壘機連伺服器。SSH 主機身份會喺登入驗證之前檢查。兩個平台預設都會自動信任新嘅原始主機金鑰，亦可以設定為要先批准；變更咗嘅金鑰會被拒絕。"
      },
      {
        "title": "遠端桌面",
        "text": "Android 同 iOS 經 SSH 開 VNC 桌面，支援觸控、鍵盤、剪貼簿同伺服器支援嘅遠端尺寸調整。"
      },
      {
        "title": "VPN 同代理客戶端",
        "text": "喺 Android 同 iOS 主畫面管理 SSH VPN、SOCKS5 代理、WireGuard、Shadowsocks 同 OpenVPN 設定。Android 仲有快速設定磚同 VPN Setup 外掛，可以用嚟架設自己嘅 WireGuard 伺服器。"
      },
      {
        "title": "Android 編程代理聊天",
        "text": "閱讀同回覆現有 Claude Code 或 Codex 對話，支援格式化回覆、可複製程式碼同附件。聊天同終端共用草稿，唔會啟動或重新啟動代理。代理做緊嘢嗰陣，可以將之後嘅訊息加入佇列。"
      },
      {
        "title": "提示詞範本排程",
        "text": "Android 實驗性功能，預設關閉：喺自己伺服器安排 Claude Code 或 Codex 唯讀工作。可以檢視結果、即刻執行、暫停或移除伺服器排程。"
      },
      {
        "title": "按你嘅方式用語音",
        "text": "喺 Android 用 Gemma 4，或者喺支援嘅 iPhone 用 Apple Intelligence。兩個程式都可以連去你自己 SSH 伺服器上面嘅語音服務。"
      }
    ],
    multiHead: "一個畫面，幾個使用中嘅 Shell",
    multiP1:
      "終端機畫面可以喺格網入面同時擺幾個使用中嘅 SSH 工作階段。揀窗格嚟打字，用額外按鍵列做終端機控制，捏住調文字大細，需要全螢幕聚焦嗰陣就雙撳窗格。",
    multiP2:
      "主畫面答嘅係「我可以返返去邊度？」—— 而家仲連緊嘅連線，同埋喺你已儲存伺服器上面等緊你嘅 tmux 工作階段；佢哋由已儲存嘅快照重建，所以完全冇網絡都照樣顯示得到。",
    multiAlt:
      "Mobile SSH 喺電話上顯示兩個使用中 SSH 終端機工作階段並排分屏嘅畫面。",
    sftpHead: "當終端機唔夠用 — SFTP",
    sftpBody:
      "瀏覽本機同遠端資料夾、排隊傳檔、記住各 tmux 工作階段目錄，同用其他應用程式開遠端檔案。兩個平台都可分享檔案入終端；iOS 可記住「檔案」揀嘅資料夾。",
    sftpCtaGuide: "檔案傳輸指南",
    sftpCtaAll: "所有功能",
    sftpAlt: "電話上嘅 Mobile SSH 檔案傳輸畫面，包含本機同遠端窗格。",
    galleryHead: "睇吓真機效果",
    galleryIntro:
      "Android 電話同 iPhone 嘅截圖 — 你會用嚟新增伺服器、喺終端機做嘢、跑多個工作階段，同埋用 SFTP 搬檔案嘅同一啲畫面。",
    carouselPrev: "上一張截圖",
    carouselNext: "下一張截圖",
    carouselDot: "去第 {n} 個位置",
    videoHead: "睇佢實際運作",
    videoIntro: "兩個平台嘅短片示範。Android：主畫面話你知有咩工作階段可以續返、工作階段工具列淨係顯示嗰部伺服器真係有嘅功能、將檔案直接送入提示符，仲有 tmux、herdr 同 Zellij 管理器。iOS：一開 app 就入到運行中嘅終端機，同埋你之後返返去嘅主畫面。",
    videoAlt: "Android 示範：主畫面列出可以續返嘅 tmux 工作階段、工作階段工具列、將檔案附加入提示符，同埋 tmux、herdr 同 Zellij 工作階段管理器",
    videoIosAlt: "iOS 示範：打開 Mobile SSH 直接入到運行中嘅 SSH 終端機工作階段，跟住返去主畫面，睇到 tmux 管理器、設定同 app 其他畫面",
    muxHead: "每個工作階段管理器一段片",
    muxIntro:
      "概覽介紹 tmux、herdr 同 Zellij，較長錄影展示兩個平台連真實伺服器時嘅工作階段、視窗、分頁同窗格操作。",
    muxItems: [
        {
          text: "由主畫面直接去到工作階段、視窗同窗格，其中一個工作階段有個鈴，因為嗰度有嘢等緊人應。附加一個視窗，行緊嘅終端就跟住過去；開一個視窗再改名——全程唔使撳任何前綴組合鍵。",
          androidAlt: "Android tmux 管理器示範：主畫面快取嘅工作階段清單，跟住係工作階段、視窗同窗格，附加一個視窗令終端跟住行，同埋開一個有名嘅視窗。",
          iosAlt: "iOS tmux 管理器示範：有建立時間嘅 tmux 工作階段，其中一個用鈴標住等緊輸入，跟住係視窗同窗格，每行都有開啟、改名同終止。"
        },
        {
          text: "工作區、分頁同窗格帶住真實嘅代理狀態——一個做緊嘢，一個被阻塞緊等人答。預覽被阻塞嗰個，喺電話度回覆佢，然後睇住 herdr 將佢改為做緊，再改為完成。",
          androidAlt: "Android herdr 管理器示範：標住代理狀態嘅工作階段同工作區，一個標住 needs you 嘅代理，喺電話度回覆佢，同埋新建再改名一個工作區。",
          iosAlt: "iOS herdr 管理器示範：帶代理狀態嘅工作區，同埋一張回覆表，將打好嘅內容連 Enter 一齊送畀被阻塞嘅代理。"
        },
        {
          text: "有建立時間嘅工作階段，跟住係分頁同窗格。唔使附加都預覽到某個窗格嘅輸出，加一個有名嘅分頁，將重要嗰個擺去前面，然後附加——喺提示符度乜都唔使打。",
          androidAlt: "Android Zellij 管理器示範：有建立時間嘅工作階段、分頁同窗格，預覽窗格輸出，開一個有名嘅分頁，同埋附加一個工作階段。",
          iosAlt: "iOS Zellij 管理器示範：一個可以附加、改名、終止同刪除嘅工作階段，佢嘅分頁，同埋一個有預覽同兩個分割方向嘅窗格。"
        }
    ],
    demoHead: "再多三段，喺 Android 上面拍",
    demoIntro:
      "呢三段暫時仲未有 iOS 版本。同上面啲示範用同一部真實伺服器：一個就算你撥走個 App 都仲行緊嘅工作階段、一條喺電話上面產生而唔係打入去嘅金鑰，同埋按你自己諗嘢嗰個分法歸類好嘅伺服器。",
    demoItems: [
      {
        title: "撥走個 App，工作階段照樣行",
        text: "Android 用前景服務維持連線，常駐通知寫明伺服器並提供全部斷開。日誌串流緊時離開，再返嚟會話仲喺度跑。iOS 只准短暫背景時間，之後重連同重新附加多工器。",
        androidAlt:
          "Android 示範一個喺背景繼續行嘅工作階段：終端機入面串流緊嘅即時 HTTP 日誌、通知權限提示、寫住已連線伺服器名同「全部中斷連線」嘅持續通知，跟住返去電話主畫面，返嚟見到同一條串流仲喺度到緊。"
      },
      {
        title: "金鑰喺呢度產生，唔係打入去",
        text: "喺電話上面產生一條 Ed25519 金鑰：一個標籤、一個用戶名、一個可選嘅密碼短語。跟住彈出嘅面板會顯示公鑰嗰半，畀你加入伺服器嘅 authorized_keys；公鑰同私鑰兩半都可以分享或者儲存。",
        androidAlt:
          "Android 示範產生金鑰：「產生 SSH 金鑰」對話框有標籤、用戶名、Ed25519 金鑰類型同密碼短語，跟住係公鑰面板，可以分享或者儲存條金鑰。"
      },
      {
        title: "伺服器擺喺你自己改名嘅資料夾入面",
        text: "將已儲存嘅伺服器整理入資料夾，唔用嗰啲就摺埋佢。同一段片最後去到終端機：指令印出嚟嘅 URL 會有底線，撳一下就得，唔使自己用手揀。",
        androidAlt:
          "Android 示範伺服器資料夾：已儲存嘅伺服器分入有名嘅資料夾，可以展開同摺埋，跟住係終端機，指令輸出入面嘅 URL 有底線，可以撳。"
      }
    ],
    graphicsHead: "終端機入面郁緊嘅圖表",
    graphicsBody:
      "一段 36 格嘅 GIF，經 Kitty 圖形協定串流入去，由 App 按檔案本身嘅格速解碼——唔係由外面逐格推。跟住係考驗一個終端機嘅轉義序列：OSC 8 將建置編號同儀表板名變成撳得嘅嘢，OSC 52 畀遠端寫入電話嘅剪貼簿，OSC 777 彈出一個真正嘅 Android 通知。",
    graphicsAlt:
      "Android 示範：經 Kitty 圖形協定串流入終端機嘅動態延遲圖表，跟住係 OSC 8 連結、OSC 52 寫入剪貼簿同一個 OSC 777 通知。",
    lightboxClose: "關閉",
    lightboxPrev: "上一張",
    lightboxNext: "下一張",
    galleryAlts: [
      "Android 電話上嘅 Mobile SSH 主畫面，有「使用中工作階段」橫幅同可以繼續嘅已儲存伺服器清單，下面係伺服器、憑證、設定、關於同插件嘅掣。",
      "電話上嘅新增伺服器對話框，有伺服器名稱、主機同連接埠、額外位址、憑證、私鑰同連接埠轉發欄位。",
      "電話上嘅單工作階段 SSH 終端機，工作階段工具列下面顯示編程代理嘅修補同埋通過咗嘅測試。",
      "電話上兩個並排嘅 SSH 工作階段，並排分屏顯示。",
      "電話上四個 SSH 工作階段喺格網入面，每個連住唔同嘅伺服器，使用中嘅窗格有 highlight。",
      "電話上嘅 SFTP 檔案傳輸畫面，包括「我嘅電話」同「遠端主機」窗格。",
      "電話上嘅關於對話框，顯示版本、作者、授權同網站。",
      "電話上嘅「產生 SSH 金鑰」對話框，有標籤、用戶、金鑰類型同密碼短語欄位。",
      "電話上嘅「公鑰」對話框，顯示產生咗嘅金鑰，連同複製、分享同儲存嘅選項。",
      "已儲存伺服器畫面，顯示伺服器整理入可摺疊嘅「工作」同「個人」資料夾群組。",
      "電話上嘅 SSH 終端機，https:// URL 帶底線成為撳得嘅連結。",
      "Android 電話上嘅 Zellij 管理器，列出工作階段、分頁同窗格，仲有 attach、重新命名、kill 同聚焦嘅掣。",
      "電話上嘅 tmux 管理器，列出 tmux 工作階段、視窗同窗格，仲有附加、重新命名同切換嘅掣。",
      "電話上嘅插件畫面，顯示可安裝嘅插件目錄，包括 Tailscale、WireGuard 同 Claude Code CLI。",
      "電話上嘅 AI Chat 插件，正經 SSH 串流播放遠端伺服器上跑緊嘅本機 llama3.2 模型嘅回覆。",
      "電話上嘅新增伺服器對話框，傳輸方式設定為 Eternal Terminal，等工作階段喺斷網之後都唔斷。"
    ],
    galleryIosAlts: [
      "iPhone 上嘅 Mobile SSH 連線表單，包含伺服器、驗證、資料夾同傳輸方式欄位。",
      "iPhone 上嘅已儲存伺服器，整理入 Production 同 Staging 群組，仲有伺服器搜尋。",
      "iPhone 上運行中嘅 SSH 終端機，有 tmux 狀態列，下面係額外按鍵列。",
      "iPhone 上兩個 SSH 工作階段上下排列喺格網入面，撳一下窗格就聚焦。",
      "iPhone 上嘅檔案傳輸，有「我嘅電話」同「遠端主機」窗格，仲有已完成嘅傳輸日誌。",
      "iPhone 上嘅金鑰驗證，顯示裝置上產生嘅 Ed25519 金鑰同可以複製嘅公鑰。",
      "iPhone 上嘅 tmux 管理器，列出工作階段同視窗，有開啟、重新命名同 kill 操作 —— 響鈴標示等緊輸入嘅代理。",
      "iPhone 上嘅 SSH 終端機，attach 咗一個 tmux 視窗，顯示遠端編輯器入面嘅代碼。",
      "iPhone 上嘅插件目錄，有 Tailscale、WireGuard、Claude Code CLI、VS Code 同 AI Chat 可以安裝。",
      "iPhone 上嘅連線表單，傳輸方式設定為 Eternal Terminal，等工作階段喺斷網之後都唔斷。",
      "iPhone 上嘅代理提示設定，有震動、聲音同「淨係耳機」開關。",
      "iPhone 上嘅 Mobile SSH 主畫面，有「使用中工作階段」橫幅同一行「繼續」可以返返去運行中嘅工作階段，下面係伺服器、憑證、日誌、設定、關於同插件嘅磚。"
    ],
    compareHead: "手機 SSH 用戶端比較",
    compareIntro:
      "比較 SSH 用戶端、本機 Shell 同編程代理 App，睇吓邊種連線啱你嘅硬件、代理喺邊度運行，同埋邊啲功能要訂閱。",
    compareGuideTitle: "對比指南",
    compareGuideText: "比較 Mobile SSH、Termius、ConnectBot、ServerBox、Blink Shell 同 Termux，睇埋手機上嘅序列埠終端機同編程代理。",
    privacyTitle: "私隱政策",
    privacyText: "睇吓邊啲連線資料留喺本機，邊啲會送去你嘅伺服器。",
    vpnHead: "喺自己嘅雲端帳戶運行 VPN",
    vpnBody: "喺兼容嘅 Android 版本，VPN Setup 外掛可以建立雲端伺服器、安裝 wg-easy 同匯入 WireGuard 用戶端，亦可以用現有公網伺服器。每項變更都喺手機檢視。資源屬於你嘅雲端帳戶，運行費用亦由你負責。",
    vpnAlt: "Mobile SSH VPN 宣傳片，先展示雲端設定同用戶端管理示範畫面，再展示網絡示意圖同加密 DNS 嘅注意事項",
    vpnTranscriptLabel: "閱讀場景說明",
    vpnTranscript: "影片展示選擇雲端供應商、查看 Hetzner 部署、管理 WireGuard 設定檔同開啟已儲存主機。網絡示意圖展示連接各部裝置嘅 VPN 閘道、WireGuard 通道同 SSH 連線。DNS 場景指出加密 DNS 要另外設定，而解析器睇得到查詢。呢啲係示意例子，唔代表建立 VPN 就一定會自動連通所有私人網絡。片尾訊息係：你嘅雲端，你嘅 VPN。",
    vpnCtaGuide: "設定你嘅 VPN",
    vpnCtaProviders: "選擇雲端供應商",
    carHead: "坐喺乘客位，都連到你嘅開發機",
    carAlt: "動畫中嘅汽車乘客經 VPN 閘道存取屋企嘅開發電腦，手機上運行緊 Gemma",
    carTranscript: "架車喺流動通訊基站之間行駛，手機經 VPN 閘道連到屋企嘅開發電腦。畫面展示手機已安裝嘅 Gemma 4 模型。訊號中斷時，動畫示意 VPN 重新連線期間嘅本機推理；連線恢復後，遠端存取亦會恢復。IP 地址只係例子。呢段係示意動畫，唔係實際 VPN 或模型測試。",
    featuresPromoHead: "你嘅工具，一個 App 就有齊",
    featuresPromoAlt: "Android 上嘅 Mobile SSH，展示終端機網格、編碼代理 Chat、SFTP、Git 差異、工作階段管理器同已儲存伺服器",
    featuresPromoTranscript: "Android 畫面展示多個 SSH 終端機、編碼代理 Chat、SFTP 入面嘅本機同遠端檔案、Git 差異、工作階段管理器，同埋按資料夾儲存嘅伺服器。片尾畫面有 Mobile SSH 網站連結。",
    everydayHead: "你嘅工具，去到邊都跟住你",
    everydayAlt: "日常生活動畫場景，展示喺飛機上、巴士上、外出途中、開會同排隊等候嗰陣用 Mobile SSH",
    everydayTranscript: "示意場景先展示搭飛機嗰陣喺手機本機運行 Gemma，之後展示經 Wi-Fi 同 VPN 存取屋企嘅電腦。其他場景將搭巴士同終端機工作階段、外出途中停低同 tmux 管理器、開會同 Git 差異，以及排隊等候同已儲存伺服器配搭起嚟。呢啲係工作流程示意，唔係實際連線或模型測試。"
  },
  features: {
    metaTitle: "功能 | Mobile SSH",
    metaDescription:
      "用 SSH、遠端 Git 工具、SFTP、VNC、VPN 用戶端同工作階段管理器連接你嘅伺服器。",
    eyebrow: "功能清單",
    h1: "Mobile SSH 功能",
    intro:
      "用 SSH、遠端 Git 工具、SFTP、VNC、VPN 用戶端同工作階段管理器連接你嘅伺服器。喺 Android 用 Gemma 4，或者喺支援嘅 iPhone 用 Apple Intelligence。兩個程式都可以連去你自己 SSH 伺服器上面嘅語音服務。",
    groups: [
      {
        title: "平台",
        items: [
          "Android 8.0 或更新版本 — Google Play 有邊個版本視乎發佈渠道；封閉測試版本要先加入測試",
          "iPhone 同 iPad 上嘅 iOS 16 或以上 —— 喺 TestFlight 加入公測",
          "目前 Android 同 iOS 共用清單同設定備份格式 2；匯入唔會令目標平台原本唔支援嘅功能變成可用",
          "呢個列表跟最新應用程式原始碼；功能供應會因商店同測試版本而唔同，實驗性功能都有標明"
        ]
      },
      {
        title: "連線",
        items: [
          "密碼驗證同私鑰驗證",
          "Android 支援 Ed25519、ECDSA（P-256/384/521）同 RSA 私鑰；iOS 支援 Ed25519 同 ECDSA。兩個平台都開得到有密碼短語加密嘅金鑰",
          "儲存嘅伺服器設定檔，包括主機、連接埠、用戶、憑證、私鑰同可選通道規格 —— 複製一個設定檔，就可以將佢嘅設定複製到一個新伺服器",
          "幫伺服器改個名，清單就會顯示個名而唔係位址 —— 一旦兩行會撈亂，位址就會自動走返出嚟",
          "可以按名稱、主機、連接埠、憑證，或者任何一個備用位址嚟搜尋已儲存嘅伺服器",
          "如果你用兩行唔同嘅已儲存項目連咗同一部機，個 App 會察覺到 —— 佢會計主機金鑰嘅指紋，然後建議你將兩者合併做一個多位址伺服器",
          "搜尋優先嘅「新增工作階段」流程：喺專屬搜尋頁揀已儲存嘅伺服器，一撳就連",
          "每個已儲存伺服器可設多個位址，方便 LAN/VPN 漫遊 —— 按次序逐個撥，優先試上次連得通嗰個，網絡一變就自動重連",
          "可由伺服器設定畫面揀返用嘅可重用憑證紀錄",
          "以「續返之前嘅嘢」為中心嘅主畫面：而家仲連緊嘅連線，同埋喺你伺服器上面等緊嘅 tmux 工作階段 —— 佢哋由已儲存嘅快照嚟，所以冇網絡都列得出，每一行仲會標明個快照幾耐之前。喺 iOS，「最近」清單搬咗入「新連線」面板，撳一下就會預先填好表單",
          "由頭到尾支援 IPv6：位址欄位可以用方括號寫字面位址，後面仲可以加連接埠，連接埠轉發規則入面亦可以用方括號寫 IPv6 目標",
          "成功同失敗嘅登入嘗試日誌，會記低實際撥咗嘅位址，失敗嗰陣仲會記低原因",
          "Teleport 代理伺服器傳輸（實驗性，Android）：用用戶名、密碼同 OTP 登入，或者匯入 Teleport 設定檔或身分檔案，瀏覽叢集節點，然後經代理伺服器嘅通道運行終端機、SFTP、tmux 同插件",
          "兩個平台有儲存 SSH 跳板機，展開有序鏈最多八跳，每跳用自己憑證同身份檢查",
          "Android SSH 代理轉發按伺服器開，遠端程式可要求保存金鑰簽署，可設每次先批准；私鑰留喺手機",
          "Android 經 USB 或 NFC 用 FIDO2，註冊或匯入 OpenSSH 安全金鑰憑證，再按提示觸摸同輸入 PIN"
        ]
      },
      {
        title: "直接連線 (Android)",
        items: [
          "設定 → 一般 → 直接連線 — 呢啲終端機預設都係關閉嘅。啟用你要用嘅終端機，再喺主畫面打開。離開終端機或者將 App 切到背景就會斷線。",
          "USB 序列埠同 USB HID 要用支援 USB 主機模式嘅手機。",
          "USB 序列埠 / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — 揀好連接埠，按裝置要求設定鮑率、資料位元、同位檢查同停止位元。預設係 115200 8N1。見到提示時允許 USB 存取。",
          "藍牙序列埠 (SPP) — 請先在藍牙設定中與傳統藍牙序列埠裝置配對。",
          "Telnet 會以未加密的方式傳送密碼和資料。請只在可信任的網絡上使用。輸入主機同連接埠（預設 23）。App 唔會用儲存咗嘅 SSH 憑證。",
          "設定 → 一般 → USB HID — 在主畫面顯示 USB HID，以便查看和傳送裝置報告。USB 安全密鑰不受此設定影響。"
        ]
      },
      {
        title: "終端機",
        items: [
          "VT100/xterm-256color 終端機行為，支援 24-bit 真彩色同斜體 —— 會向 shell 報 TERM=xterm-256color 同 COLORTERM=truecolor",
          "可揀 1,000、5,000、10,000 或 50,000 行回捲記錄，預設 5,000 行。喺 Android，SSH 同直連終端共用記憶體上限。唔夠位嗰陣會保留最新嘅行。改動會套用到新窗格。",
          "終端機內尋找 —— 搜尋捲動緩衝區同可見畫面，並喺各個匹配之間跳轉（Android 同 iOS）",
          "Shell 整合（OSC 133）：喺各個提示符之間逐個跳、揀選成段指令輸出 —— 譬如 300 行之前嗰個 build 錯誤，唔止係最後嗰個 —— 仲會喺長時間指令完成時提示你（Android 同 iOS）",
          "終端機內經 Kitty graphics protocol 內嵌顯示圖片，捏住縮放同重新換行之後圖片都仲喺度，唔會消失（Android 同 iOS）",
          "應用程式自己畫方塊、點字同六分格，令 chafa、timg 同 ANSI 字符畫喺 Android 同 iOS 都準確鋪格",
          "兩個平台都可用觸控向追蹤滑鼠嘅終端程式發送單擊，亦可選拖曳；iOS 仲有改為放置游標嘅設定",
          "喺 iOS 嘅 tmux 入面，滑動就可以捲動要求滑鼠輸入嘅全螢幕程式。喺 shell 提示符滑動就會進入 tmux 複製模式。",
          "窗格標題會顯示嗰個窗格真正嘅工作目錄，由 tmux 問返嚟或者由 shell 經 OSC 7 報上嚟（Android / iOS）",
          "十三個鍵嘅額外按鍵列 —— ESC、TAB、CTRL、方向鍵、Home、End、PgUp、PgDn、鍵盤切換 —— 唔夠位嗰陣會換去第二行而唔係要滑動，仲擺唔落嘅會收入溢出選單，所以冇一個鍵會走出畫面外",
          "喺 Android 同 iOS 都可以自訂呢一列：由大約 45 個預設按鍵嘅面板加入，包括 F1–F12、Ctrl 組合鍵同符號；亦可以移除、重新排序、隱藏、自訂你自己嘅跳脫序列按鍵，同埋重設做預設，仲有即時預覽",
          "撳一下聚焦、可選嘅「撳一下顯示鍵盤」、複製同全部複製",
          "捏住調文字大細，連同遠端終端機重設大細",
          "雙撳窗格入全螢幕模式",
          "喺 Android 橫向畫面撳伺服器名，可以切換工作階段，或者將兩個工作階段並排比較。開鍵盤時，用緊嘅終端機會有更多顯示空間",
          "長按選取終端文字，再複製、貼上、分享或者全選。Android 會喺選取工具列保留複製同貼上，唔會改變窗格大小；窄螢幕會用圖示",
          "OSC 52 剪貼簿 —— 由遠端 tmux 或者 vim 工作階段直接將文字複製到電話剪貼簿（Android 同 iOS）",
          "兩個平台支援實體鍵盤同聽寫；iOS 預設開聽寫同建議，連自動更正。關閉可用直接終端輸入",
          "Android 同 iOS 都支援外接同 Bluetooth 鍵盤，包括方向鍵、功能鍵同 Ctrl/Alt 組合鍵",
          "括號貼上（bracketed paste），令多行剪貼簿內容唔會被自動執行",
          "內置嘅 Nerd Font 喺 Android 同 iOS 上顯示 powerline、starship、devicon 同 Material Design 圖示字形 —— 系統字型本來會將佢哋顯示成空白方格",
          "寬 CJK、emoji 同組合字元喺 Android 同 iOS 上會正確量度同繪製，包括字素叢集（grapheme clusters）同零寬連接符（zero-width joiners）",
          "可設定嘅終端機字型（系統等寬字型、JetBrains Mono 或 Source Code Pro）同 ANSI 配色（Solarized、Gruvbox、Dracula、Nord），喺 Android 同 iOS 上即時套用到開住嘅窗格",
          "喺設定或者用雙指縮放調整終端字體大小。喺 Android 同近期嘅 iOS 測試版，終端配色預設跟應用程式主題，Solarized 會喺淺色同深色之間切換。關閉主題配對就可以固定配色。",
          "連線速度同停頓標記分清繁忙指令同冇回應連線，可選調暗同震動",
          "Android 預設開啟慢速連線模式，減少打字延遲。顯示大量輸出可能要耐啲。改完設定請重新連線",
          "設定控制遠端通知、完成提示同讀取剪貼簿，呢啲權限預設關閉",
          "終端遊戲可以喺 Android 同 iOS 主動啟用方向滑動，將手指滑動變成方向鍵；預設仍然係一般捲動",
          "Android 可以喺「頂部圖示」重排或隱藏工具列操作，加入已安裝外掛嘅捷徑。「搜尋」同「遠端桌面」預設隱藏。喺 Android 同近期嘅 iOS 測試版，可以分開設定全螢幕時係咪自動隱藏工具列同額外按鍵。預設會隱藏工具列，額外按鍵就繼續顯示。"
        ]
      },
      {
        title: "工作階段",
        items: [
          "同時最多八個 SSH 工作階段",
          "使用中工作階段採用格網佈局",
          "背景同鎖屏都頂得住：喺 Android，前景服務令你就算撥走咗個 App，shell 同代理都照樣跑落去；喺 iOS，tmux 自動 attach 幫你將個 shell 駁返",
          "Keepalive 同帶指數退避嘅重連嘗試 —— 最多試十次，而喺你已經離開咗嘅網絡上失敗嗰啲唔會計入呢個上限",
          "轉 Wi-Fi、流動數據或者 VPN 會即刻重撥，唔使等死咗嘅路由逾時；已經喺退避等候嘅工作階段，一有可用網絡就即刻再試",
          "Android 同 iOS 用冇回應嘅保活探測發現伺服器停止回應並重連",
          "起始畫面入面有「使用中工作階段」入口；持續通知列出工作階段 —— 撳就開",
          "兩個平台追蹤 tmux 指令同提供重新附加提示，每台可揀自動、唔附加、tmux、herdr 或 Zellij；轉 tmux socket 會保留工作階段身份",
          "代理會經終端機報告自己，所以個 App 知道係邊個代理、佢跑緊咩工具、又係咪卡住等緊你 —— 個窗格會變琥珀色，標題會寫住「claude · needs you」，工具列個徽章會數住有幾多個等緊你",
          "喺 Agents 清單一撳就答到代理嘅問題；回覆行另一條通道，所以永遠唔會打落你畫面上面嗰啲嘢度",
          "代理整合喺你嘅伺服器運行。Android 聊天可安裝 Claude Code 或 Codex 生命週期掛鈎；iOS 喺「代理提示」設定提供「安裝代理掛鈎」",
          "Eternal Terminal（ET）傳輸令工作階段喺斷網、休眠同 IP 轉變之間都唔斷，仲可以選擇經 SSH 自動裝好 etserver",
          "Tmux 管理器：列出並切換工作階段、視窗同窗格 —— attach、重新命名、新建、分割、放大或者 kill，可按名稱／日期排序，🔔 標示等緊輸入嘅代理",
          "幫 tmux 工作階段加標籤，唔使改名。連到同一個 tmux socket，Android 同 iOS 就可以搵到相同嘅標籤。",
          "一個多工器工具列掣開 tmux、herdr 同 Zellij；Herdr 有窗格預覽、聚焦同回覆，Zellij 支援執行緊同已退出工作階段",
          "搜尋已載入嘅 tmux、herdr 同 Zellij 工作階段、socket、視窗／分頁同窗格，符合結果會保留上層結構；唔會搜尋未開啟嘅遠端分支",
          "Android tmux 清理會移除已停止伺服器留下嘅 socket，並忘記檔案已消失嘅已儲存 socket；仍有 tmux 伺服器監聽嘅 socket 會保留",
          "喺 Android 同 iOS 內測版，未送出嘅按鍵同貼上內容唔會傳去新嘅 SSH shell。切換中斷咗，請先重新整理工作階段清單再試。"
        ]
      },
      {
        title: "檔案同通道",
        items: [
          "本機同遠端雙窗格 SFTP 瀏覽器，仲有一個會列出每一次傳輸、可以捲動嘅傳輸日誌",
          "喺 iOS 撳我的手機揀資料夾，喺遠端選單揀前往檔案夾…輸入路徑。向下拉邊個窗格就更新邊個",
          "將上載同下載排隊，亦可分享檔案去 Mobile SSH。Android 用已開啟嘅終端，重新連線後可繼續上載；iOS 分享延伸功能會上載去最近成功連接嘅伺服器",
          "喺 Android，如果開啟 SFTP 上載通道時逾時，程式會喺寫入資料之前再試一次",
          "喺手機同遠端主機之間遞迴上載同下載成個資料夾",
          "遠端重新命名、刪除、新增、編輯、壓縮做 .tar.gz、權限（chmod/chown）同詳細資料",
          "兩個平台都可以用另一個 App 開啟已下載嘅檔案 —— 喺 iOS，下載嘅檔案仲會喺「檔案」App 嘅 On My iPhone 入面見到",
          "兩個平台按主機同 tmux 工作階段記住遠端目錄；iOS 仲記住經「檔案」揀嘅外部本機資料夾",
          "每部主機個別記住按名或日期排序，仲可以一撳返去最近用過嘅遠端路徑",
          "檔案大細用二進位單位顯示，同你隔籬個分頁終端機入面 ls -h 見到嘅一樣",
          "本機連接埠轉發隨伺服器設定檔一齊儲存，連線時自動開起",
          "整個 App 同檔案瀏覽器都會跟隨系統嘅淺色或者深色主題 —— 喺 Android 同 iOS 都可以揀 System、Light 或者 Dark",
          "喺 Android 同 iOS 嘅連線中工作階段新增、編輯或移除本機通訊埠轉發；重連後仍然保留改動，唔會改寫已儲存嘅伺服器設定",
          "iOS 上傳附件會先核實傳輸完成同檔案大小，先至確定最終檔名或插入路徑，已有檔案會保留",
          "Android 傳輸失敗時提供繼續、重試、重新開始同全部重試，續傳前會檢查已有嘅部分資料。下拉檔案清單可以重新整理",
          "Android 終端上載會喺頂部顯示進度、速度、等候或停滯狀態同停止操作；分享檔案會沿用已開啟嘅終端視窗"
        ]
      },
      {
        title: "本地化",
        items: [
          "兩個平台都有二十種語言：阿拉伯文、埃及阿拉伯文、孟加拉文、簡繁中文、英文、法文、德文、印地文、印尼文、日文、馬拉地文、尼日利亞皮欽文、葡萄牙文、俄文、西班牙文、泰米爾文、泰盧固文、土耳其文同烏爾都文",
          "預設跟住系統語言；如果你想個 App 用電話語言以外嘅語言，設定入面有語言選擇器"
        ]
      },
      {
        title: "金鑰與備份",
        items: [
          "喺裝置上產生新嘅 Ed25519 或 ECDSA 金鑰（Android 仲支援 RSA），可選密碼短語",
          "Android 同 iOS 都可以匯入最大 64 KiB 嘅私鑰檔案。喺 iOS 揀更大嘅檔案，原本金鑰會保留",
          "複製、分享或儲存產生嘅公鑰，以加入伺服器嘅 authorized_keys",
          "兩個平台嘅完整備份都包括伺服器、憑證、應用程式設定、語言、多工器排序同 VPN 設定；Android 再匯出備份時唔會保留受管理嘅 iOS VPN 設定",
          "可只匯出選取項目或清單；完整備份有合併／取代預覽，可用密碼加密",
          "冇加密備份含密碼同私鑰。SSH 主機信任、活動工作階段、系統權限同資料夾授權唔可以搬；安全金鑰憑證仍要實體金鑰"
        ]
      },
      {
        title: "保安",
        items: [
          "Secure screen：喺 Android，阻止截圖同螢幕錄影，並喺最近應用程式縮圖入面收埋個 App；喺 iOS，將 App 切換器嘅預覽變空白，並阻止螢幕錄影同鏡像輸出（喺 iOS 冇辦法阻止手動截圖）—— 當畫面上有密碼、金鑰或者 token 嗰陣用嘅可選設定",
          "儲存嘅伺服器、憑證同金鑰留喺裝置，唔使雲端帳戶或同步；儲存保護同限制請睇私隱頁面",
          "Android 同 iOS 嘅選用使用分析都要明確同意先會啟用；唔開分析都用到全部功能，事件唔會包含伺服器、憑證、指令或檔案內容",
          "SSH 主機身份會喺登入驗證之前檢查。兩個平台預設都會自動信任新嘅原始主機金鑰，亦可以設定為要先批准；變更咗嘅金鑰會被拒絕",
          "兩個平台都可以匯入限定範圍嘅 OpenSSH 主機證書認證機構同主機金鑰撤銷記錄。iOS 支援 Ed25519/ECDSA 主機證書，亦可以指定證書主機名稱嚟用 IP 連線。SSH 信任記錄只留喺各自裝置，唔包括喺備份入面"
        ]
      },
      {
        title: "插件",
        items: [
          "瀏覽、搜尋、安裝同執行目錄外掛。原本目錄有較新嘅兼容版本時，Android 會顯示「更新至」，並保留外掛設定同資料",
          "iOS 安裝或者更新外掛程式之前會檢查相容性。喺 iOS 上，VPN Setup 唔可以建立雲端伺服器",
          "喺 Android 搵外掛程式時，每個搜尋字詞都要喺名稱、描述、分類或者短 ID 入面搵到。亦可以輸入完整 ID 精確搜尋",
          "插件由公開目錄按需下載，經 SHA-256 驗證後放入 App 專屬儲存",
          "插件要聲明佢需要乜嘢 —— SSH 指令、通道、儲存空間 —— 冇聲明過嘅嘢，個 App 一律唔畀",
          "伺服器變更執行前要先檢視同批准。Android 設定流程有清楚標示嘅審閱區塊，亦可睇原始詳情，並支援暫停同繼續",
          "可以配置自訂或者私人目錄來源，亦可以由你自己伺服器上面嘅資料夾安裝",
          "Android 外掛更新唔會降級版本，新增存取權會先問你；未完成流程保留最初啟動佢嘅外掛版本",
          "兼容 Android 版本嘅 VPN Setup 可以建立雲端 VM 或用現有公網 Ubuntu 伺服器，安裝 wg-easy 同匯入用戶端。雲端憑證透過受保護原生表格輸入；設定變更要批准"
        ]
      },
      {
        title: "遠端桌面",
        items: [
          "兩個平台用 SSH 隧道連 VNC 桌面，唔使向公網暴露 VNC 連接埠",
          "觸控指標、實體及螢幕鍵盤、剪貼簿交換同桌面響鈴",
          "VNC 伺服器支援時揀螢幕預設或自訂尺寸；唔支援嘅請求會顯示錯誤",
          "iOS 支援用 Mac 螢幕共享帳戶驗證，桌面憑證同 SSH 憑證分開儲存，並使用你儲存咗嘅額外按鍵排列",
          "喺 Android，可以揀嘅 VNC 解像度視乎裝置嘅記憶體容量。收埋桌面會釋放顯示緩衝區，返去嗰陣會重新建立"
        ]
      },
      {
        title: "VPN 同代理客戶端",
        items: [
          "喺 Android 同 iOS 主畫面管理 SSH VPN、SOCKS5 代理、WireGuard、Shadowsocks 同 OpenVPN 設定",
          "SSH VPN 經已儲存嘅 SSH 伺服器傳送 TCP 同 DNS，支援網域路由；分配畀 SSH 嘅其他 UDP 流量會被封鎖。WireGuard 同 OpenVPN 用自己嘅路由設定",
          "SOCKS5 供設定咗用本機代理嘅應用程式使用。Android 可以同另一個 VPN 一齊行；iOS 上 Mobile SSH 一入背景，代理就會停止",
          "匯入 WireGuard .conf、支援嘅 Shadowsocks ss://，或者自包含且驗證伺服器憑證嘅 OpenVPN .ovpn",
          "Android 支援揀應用程式；iOS 按應用程式分配 VPN 要有裝置管理。Android 揀咗嘅應用程式唔可以直接用嚟揀 iOS 應用程式",
          "喺 Android 切換設定，或者用 Mobile SSH VPN 快速設定圖塊停止或啟動記住咗嘅 VPN 設定；圖塊唔包括 SOCKS 代理",
          "Android 同一時間只容許一個裝置 VPN；iOS 同一時間只容許一個 Mobile SSH VPN 或代理。呢啲客戶端唔保證永遠連線或鎖定保護；Tailscale 用佢自己嘅應用程式"
        ]
      },
      {
        title: "遠端 Git 工具",
        items: [
          "喺 Android 同 iOS，用目前嘅儲存庫喺獨立 SSH 終端開 lazygit；iOS 仲可以手動指定路徑。伺服器要先裝好 Git 同 lazygit",
          "用支援嘅 lazygit 版本時，可選用嘅 delta 差異畫面會跟終端配色；原本嘅 shell 會繼續開住",
          "Android 仲可以開另外安裝嘅 Git 插件，用嚟睇差異同歷史、暫存成個檔案、提交、擷取、快轉拉取同推送；儲存庫會留喺伺服器"
        ]
      },
      {
        title: "應用程式內瀏覽器",
        items: [
          "喺 Android 同 iOS 嘅 Mobile SSH 入面開轉發嘅 HTTP 或 HTTPS 服務；HTTPS 仍然要有效證書",
          "Android「應用程式內瀏覽器」預設關閉，可喺「設定 → 一般」啟用。佢提供終端連結操作、頁面搜尋、書籤、歷史記錄、桌面模式同個別網站偏好設定"
        ]
      },
      {
        title: "語音助手（實驗性，Android）",
        items: [
          "預設關閉；喺設定啟用。Gemma 4 可以直接喺手機上運行：由 Hugging Face 下載一次模型，語音就留喺裝置上，唔使語音伺服器",
          "問伺服器或者畫面上嘅嘢，打開伺服器同工作階段，聽編程代理嘅回覆，或者向佢口述提示詞；一小份唯讀檢查清單以外嘅指令都要你同意",
          "唔使開終端機都可以同 Gemma 傾偈。連線之後，可以用部分名稱搵 tmux 工作階段或者 socket，亦可以叫 Gemma 讀出畫面內容，期間唔會喺終端機打字",
          "讀出回覆時，停止、繼續、重複同跳過掣只會喺用得嗰陣先出現",
          "或者喺你自己嘅 Linux SSH 伺服器運行語音服務，用訊息或即時對話使用伺服器助手、Codex 或 Claude；向終端輸入或更改多工器要另外啟用",
          "Gemma 要用受支援嘅 64 位元手機，並另外下載約 2.6–3.7 GB 模型。計流量下載要確認；Wi-Fi 下載切換去計流量連線會暫停",
          "可以由語音頁面、通知或者耳機播放鍵繼續暫停嘅對話。因其他應用程式佔用音訊而暫停，會喺該音訊結束後恢復",
          "可以叫 Gemma 讀出草稿、講出而家個 tmux 通訊端嘅名，或者唔使轉工作階段就讀出另一個工作階段嘅輸出",
          "如果語音助手未送出 Enter，可以喺一分鐘內撳「檢查並傳送」。助手核對代理、終端同草稿之後，只會送出 Enter，唔使再打一次啲字",
          "Gemma 閒置五分鐘之後會釋放模型用緊嘅記憶體。如果 Android 需要記憶體，就縮短到一分鐘。下次有要求時會自動載入返模型"
        ]
      },
      {
        "title": "編程代理聊天（Android）",
        "items": [
          "為伺服器上已經運行嘅 Claude Code 或 Codex 對話開啟聊天；可以跟住目前 tmux 窗格，或者按標題搜尋同選擇對話",
          "格式化回覆有可複製程式碼、表格、工作清單同連結。你嘅提示詞會醒目顯示，並可跳去上一條或下一條",
          "拖曳捲動條或者撳標記就可以睇返之前嘅提示詞。亦可以揀選同複製表格入面嘅文字",
          "聊天同終端輸入共用草稿。安裝提供嘅代理掛鈎後，可以發送提示詞同附加檔案；仍可能要確認提供者信任或重新載入",
          "聊天會喺伺服器安裝小型輔助程式，需要 Python 3.8 或更新版本。佢唔會啟動或重新啟動編程代理",
          "代理做緊嘢或者等緊批准嗰陣，每個窗格最多可以將 16 條提示詞加入佇列。聊天功能會順序傳去原本嘅對話",
          "轉對話或者斷線會暫停傳送。繼續之前睇返對話，將唔肯定有冇送到嘅提示詞移出佇列。關閉窗格或者停止應用程式就會清空佇列",
          "開咗聊天或者語音助手之後，鍵盤遲咗送到嘅修改唔會再傳入終端"
        ]
      },
      {
        "title": "提示詞範本（實驗性，Android）",
        "items": [
          "預設關閉：啟用「設定 → 一般 → 提示詞範本」，再喺首頁或已儲存伺服器選單開啟「提示詞」",
          "儲存提示詞、伺服器、專案資料夾、Claude Code 或 Codex 同時區；可每日、平日、指定日子或每 1–12 小時執行",
          "工作係唯讀，伺服器要有 Python 3.8 或更新版本、cron 同已登入嘅代理。應用程式會安裝輔助程式同一條 crontab 記錄",
          "透過 SSH 同步範本同結果、檢視輸出同狀態，或者揀即刻執行、暫停同從伺服器移除。已下載 Gemma 模型可以起草或修改提示詞",
          "範本喺手機加密儲存，唔包含喺備份。關閉功能唔會停止伺服器排程；要先喺伺服器移除"
        ]
      },
      {
        title: "語音助理 (iOS)",
        items: [
          "SSH 語音服務 · 使用此終端機所在伺服器上的 Mobile SSH 語音服務。獲得授權後，助理可以讀取目前的終端機，但在此版本中無法輸入指令或切換伺服器。",
          "在此裝置上 · 喺 iOS 26 或以上版本下載模型之後，Apple Intelligence 可以用支援嘅語言喺裝置上回答。可以隨時停止生成，追問嗰陣最多用到六輪完整對話。",
          "詢問離線助理 · Siri 可以開語音助理。獨立嘅離線提問動作冇權存取終端機。Siri 可能會上網處理你嘅語音。",
          "TestFlight 內測版 · 顯示終端機輸出 → 朗讀。唔使語言模型或者語音伺服器，都可以睇或者揀畫面上最新嘅文字。重新連線之後，請再開語音助理。"
        ]
      }
    ],
    security:
      "保安提示：而家嘅 App 將儲存嘅伺服器同憑證紀錄擺喺裝置本機（iOS 上嘅秘密會放入系統 Keychain），並無雲端同步。請用強力螢幕鎖保護裝置，唔好喺共用裝置上儲憑證。"
  },
  compare: {
    metaTitle: "手機 SSH 用戶端比較 | Mobile SSH",
    metaDescription:
      "比較 Mobile SSH、Termius、ConnectBot、ServerBox、Blink Shell 同 Termux，睇埋手機上嘅序列埠終端機同編程代理。",
    eyebrow: "流動 SSH 選擇",
    h1: "手機 SSH 用戶端比較",
    intro:
      "Android 嘅 ConnectBot 同 iOS 嘅 Blink Shell 都支援 SSH 同 Mosh。用 ServerBox 可以監察伺服器，用 Termius 可以同團隊共享主機設定，Termux 就可以喺 Android 行 Linux 工具。睇下呢啲程式同 Mobile SSH 有咩分別。",
    need: "需要",
    compareWith: "揀個 App 同 Mobile SSH 比較",
    allApps: "所有 App",
    rows: [
      {
        need: "主要用途",
        mobileSsh: "Android 同 iOS 都支援 SSH、SFTP、VNC 同 tmux。喺 Android 仲可以同編程代理傾偈同埋用串列主控台。",
        termux: "帶 APT 套件嘅 Android 終端機模擬器同 Linux 環境。",
        termius: "手機同電腦都用到 SSH、SFTP、Mosh 同 Telnet。用 Mosh 要有支援佢嘅伺服器。",
        connectbot: "Android 上開源嘅 SSH 同 Mosh 用戶端。",
        serverbox: "監察伺服器，亦有 SSH 同 Mosh 終端機。",
        blink: "喺 iPhone 同 iPad 用 SSH、Mosh 同本機 Unix 工具。"
      },
      {
        need: "設定方式",
        mobileSsh: "儲存伺服器同憑證，可選跳板機，認證前先檢查身份再連線。",
        termux: "裝 OpenSSH 等套件，配置 shell 工具，喺類 Linux 命令列上做嘢。",
        termius: "Starter 可以免費將連線資料儲喺本機保險庫。Pro 加埋跨裝置同步，Team 仲有共用保險庫。",
        connectbot: "儲存主機，再核對主機金鑰。",
        serverbox: "經 SSH 加入伺服器，或者用 ServerBox Monitor。",
        blink: "儲存主機，或者直接執行 ssh 指令。"
      },
      {
        need: "流動終端機控制",
        mobileSsh: "可以用兩隻手指縮放，亦可以用外接鍵盤。Android 同近期嘅 iOS 測試版喺全螢幕時可以分開隱藏工具列同額外按鍵。",
        termux: "終端機環境好強大；行為睇你裝咗咩工具同點配置。",
        termius: "手機鍵盤插件、手勢、分頁、自動完成、snippet，仲有打磨過嘅終端機 UX。",
        connectbot: "令 Ctrl、Esc 同方向鍵一直顯示喺畫面。",
        serverbox: "撳兩下修飾鍵就可以鎖定。可以設定終端機嘅回捲行數上限。",
        blink: "更改按鍵功能，自訂快捷鍵。"
      },
      {
        need: "檔案傳輸",
        mobileSsh: "兩個平台有雙窗格 SFTP、tmux 資料夾歷史、遠端分享同接收分享檔案；iOS 可記住外部 Files 資料夾。",
        termux: "用 scp、sftp、rsync 等命令列或者裝咗嘅檔案工具。",
        termius: "內建 SFTP 同主機／金鑰管理。",
        connectbot: "經 SSH 用 ZMODEM 收發檔案。",
        serverbox: "貼上圖片就會上載同插入檔案路徑，亦可以用 SFTP 瀏覽檔案。",
        blink: "喺「檔案」App 用 SFTP，或者執行 scp 指令。"
      },
      {
        need: "多工作階段工作",
        mobileSsh: "最多八個窗格。Android 橫向時可以並排比較工作階段。SSH 重新連線時，Android 同 iOS 內測版會清走未送出嘅按鍵輸入。",
        termux: "喺 Termux 內或者遠端 shell 用 tmux 等多工器。",
        termius: "視乎平台同 plan 提供分頁同分屏工作流。",
        connectbot: "喺已開啟嘅終端機之間切換。",
        serverbox: "分割畫面，同時喺幾個窗格輸入。",
        blink: "喺 iPad 用分頁同多個視窗。"
      },
      {
        need: "資料模型",
        mobileSsh: "設定檔同憑證儲喺裝置。兩個版本都可以備份設定同 VPN 設定檔。SSH 主機信任記錄只會留喺本機。",
        termux: "Termux App 環境入面嘅類 Linux 檔案系統同套件。",
        termius: "為主機、金鑰、snippet、轉發規則、known hosts 同團隊分享提供加密保險庫。",
        connectbot: "Android 備份可以包括儲喺裝置嘅主機設定。",
        serverbox: "支援加密備份，可以經 WebDAV 或 iCloud 同步。",
        blink: "可以揀用 iCloud 同步儲低咗嘅主機。"
      },
      {
        need: "最啱嘅場合",
        mobileSsh: "你想喺 Android 或者 iOS 上用一個簡單 App 連伺服器、傳檔案、保持工作階段。",
        termux: "你想喺 Android 上有完整命令列環境，又識自己裝同配置套件。",
        termius: "你想要跨裝置同步、打磨過嘅生產力功能、保險庫同團隊協作。",
        connectbot: "喺 Android 快速檢查伺服器同開 SSH 通道。",
        serverbox: "監察資源用量同管理容器。",
        blink: "喺 iPad 駁外置鍵盤寫程式。"
      }
    ],
    cards: [
      {
        title: "幾時揀 Mobile SSH",
        body: "你想直接由你部電話或者平板 —— Android 或者 iOS —— 用 SSH，又唔想搞完整 Linux 環境或者雲端同步帳戶。對儲存咗嘅伺服器、SFTP、tmux 工作階段同快速本機通道工作流尤其啱用。"
      },
      {
        title: "幾時揀 Termux",
        body: "你需要喺 Android 裝置上直接用套件管理、shell、編譯器、scripting、rsync、curl、Git、Python、Node.js 或者其他 Linux 風格工具。"
      },
      {
        title: "幾時揀 Termius",
        body: "你想要一個商業、跨平台嘅 SSH 工作空間，有加密保險庫同步、團隊分享、金鑰管理、snippet，同埋多裝置上一致嘅 App。"
      }
    ],
    alternativesHeading: "邊款終端機啱你用？",
    hardwareHeading: "Android 序列埠終端機",
    alternatives: {
      connectbot: "喺 Android 轉網絡嗰陣，ConnectBot 可以用 Mosh 保持工作階段，Mobile SSH 就提供 Eternal Terminal。兩者都要喺伺服器裝相應嘅軟件。",
      serverbox: "ServerBox 集齊伺服器監察、Docker 同 tmux 窗格控制。用同一個 tmux socket 嘅話，Mobile SSH 嘅 Android 版同近期嘅 iOS 測試版可以共用同搜尋工作階段標籤。",
      blink: "Blink Shell 會將 SFTP 位置同步到 iPhone 同 iPad 嘅「檔案」。喺近期嘅 Mobile SSH 測試版，向下拉其中一邊嘅 SFTP 窗格，就可以淨係更新嗰邊。",
      serialUsb: "用 USB 接駁微控制器時，Serial USB Terminal 提供逐行收發資料嘅主控台。Android 版 Mobile SSH 亦支援 USB/UART，可以設定鮑率、同位檢查同停止位元。",
      serialBluetooth: "Mobile SSH 可以喺 Android 連接配對咗嘅傳統藍牙 SPP 裝置。如果用 BLE UART，可以睇吓 Serial Bluetooth Terminal 支唔支援你嘅轉接器。"
    },
    sources: "資料來源",
    yes: "係",
    no: "唔係",
    featureHeading: "逐項功能對比",
    featureRows: [
      { category: "連線", feature: "喺 Android 同 iOS 上運行",             mobile: "yes",    termux: "淨係 Android", termius: "yes", connectbot: "淨係 Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "連線", feature: "已儲存嘅伺服器設定檔",               mobile: "yes",    termux: "經由 ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "連線", feature: "搜尋已儲存嘅伺服器",                  mobile: "yes",    termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "文件冇提及" },
      { category: "連線", feature: "伺服器資料夾／群組",                  mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文件冇提及", serverbox: "標籤", blink: "文件冇提及" },
      { category: "連線", feature: "搜尋優先嘅「新增工作階段」選擇器",        mobile: "Android", termux: "no",          termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "連線", feature: "每個伺服器多個位址（LAN／VPN 漫遊）", mobile: "yes", termux: "no",     termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "連線", feature: "可重用憑證紀錄",                      mobile: "yes",    termux: "no",           termius: "yes", connectbot: "SSH 金鑰", serverbox: "yes", blink: "SSH 金鑰" },
      { category: "連線", feature: "主畫面列出可以續返嘅嘢",              mobile: "yes",    termux: "no",           termius: "部分", connectbot: "部分", serverbox: "工作區", blink: "文件冇提及" },
      { category: "連線", feature: "離線 tmux 工作階段清單（唔使連線）",      mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "顯示伺服器名稱而唔係位址",            mobile: "yes",    termux: "經由 ssh config",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "連線", feature: "登入日誌",                            mobile: "yes",    termux: "no",           termius: "Pro", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "連線", feature: "Teleport 代理伺服器傳輸（實驗性）",          mobile: "Android", termux: "no",          termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "IPv6 主機同轉發目標",                  mobile: "yes",    termux: "yes",          termius: "部分", connectbot: "部分", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "序列埠終端機", mobile: "Android · USB/UART", termux: "termux-usb + 額外工具", termius: "Android", connectbot: "文件冇提及", serverbox: "Proxmox VE / libvirt", blink: "文件冇提及" },
      { category: "連線", feature: "Bluetooth Classic 序列埠（已配對裝置，SPP）", mobile: "Android", termux: "文件冇提及", termius: "文件冇提及", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "Telnet（冇加密）", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "用十六進制顯示 USB HID 報告", mobile: "Android", termux: "termux-usb + 額外工具", termius: "文件冇提及", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "連線", feature: "慢速網絡選項", mobile: "慢速連線模式（Android 預設開啟）", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "終端機", feature: "SSH 終端機",                        mobile: "yes",    termux: "經由 OpenSSH",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "終端機", feature: "xterm-256color 模擬",               mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "終端機", feature: "可設定嘅捲動緩衝區（1k–50k 行）",     mobile: "可設定 · Android 上各個終端機共用記憶體限額",    termux: "可設定",       termius: "部分", connectbot: "可設定", serverbox: "可設定", blink: "文件冇提及" },
      { category: "終端機", feature: "讀出終端機輸出", mobile: "Gemma (Android) · iOS 內測版", termux: "termux-tts-speak", termius: "文件冇提及", connectbot: "文件冇提及", serverbox: "螢幕閱讀器", blink: "文件冇提及" },
      { category: "終端機", feature: "終端機內搜尋（捲動緩衝區）",              mobile: "yes",    termux: "no",           termius: "no", connectbot: "部分", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "終端機", feature: "額外按鍵列（ESC/TAB/CTRL/…）",     mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "終端機", feature: "捏住調文字大細",                    mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "文件冇提及", blink: "yes" },
      { category: "終端機", feature: "雙撳窗格入全螢幕",                  mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "部分", blink: "文件冇提及" },
      { category: "終端機", feature: "終端機輸出入面撳得嘅 URL",        mobile: "yes",    termux: "部分",         termius: "yes", connectbot: "yes", serverbox: "文件冇提及", blink: "部分" },
      { category: "終端機", feature: "文字選擇：複製／分享／全選",        mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "部分", serverbox: "部分", blink: "部分" },
      { category: "終端機", feature: "硬件／Bluetooth 鍵盤支援",         mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "終端機", feature: "Shell 整合（OSC 133）",             mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "終端機", feature: "內嵌圖片（Kitty graphics）",        mobile: "yes",    termux: "no",           termius: "no", connectbot: "yes", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "終端機", feature: "App 自繪嘅馬賽克字形（chafa、ANSI art）", mobile: "yes", termux: "睇字型",  termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "終端機", feature: "喺滑鼠模式 TUI 入面撳一下即係撳滑鼠", mobile: "yes", termux: "yes",       termius: "no", connectbot: "部分", serverbox: "文件冇提及", blink: "部分" },
      { category: "終端機", feature: "Nerd Font／powerline 字形顯示",     mobile: "yes",     termux: "可設定",      termius: "部分", connectbot: "可設定", serverbox: "可設定", blink: "可設定" },
      { category: "工作階段", feature: "多個同時 SSH 工作階段",                   mobile: "最多 8 個", termux: "yes",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "工作階段", feature: "格網窗格佈局",                        mobile: "yes",    termux: "經由 tmux",    termius: "分頁同分割畫面", connectbot: "文件冇提及", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "工作階段", feature: "識 tmux 嘅捲動",                      mobile: "yes",    termux: "yes",          termius: "no", connectbot: "文件冇提及", serverbox: "部分", blink: "tmux (mouse on)" },
      { category: "工作階段", feature: "重連時嘅 tmux reattach 提示",         mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "自動連返工作階段", blink: "tmux attach" },
      { category: "工作階段", feature: "代理提示（Claude Code / Codex）",   mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "OSC 7501", blink: "文件冇提及" },
      { category: "工作階段", feature: "喺 Chat 排隊傳送後續訊息畀 Claude Code 或 Codex", mobile: "Android · 每個窗格 16 條", termux: "文件冇提及", termius: "文件冇提及", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "工作階段", feature: "持續通知列出工作階段清單",                mobile: "Android", termux: "部分",        termius: "no", connectbot: "Android", serverbox: "Android", blink: "文件冇提及" },
      { category: "工作階段", feature: "前景服務同 wake lock",                mobile: "Android", termux: "yes",         termius: "部分", connectbot: "Android", serverbox: "Android", blink: "文件冇提及" },
      { category: "工作階段", feature: "帶退避嘅自動重連",                    mobile: "yes",    termux: "經由 autossh", termius: "yes", connectbot: "自動重新連線", serverbox: "自動重新連線", blink: "文件冇提及" },
      { category: "檔案", feature: "內建 SFTP 檔案傳輸介面",              mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Z-Modem（冇 SFTP）", serverbox: "yes", blink: "Files.app" },
      { category: "檔案", feature: "本機加遠端雙窗格瀏覽器",              mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文件冇提及", serverbox: "部分", blink: "文件冇提及" },
      { category: "檔案", feature: "上載／下載排隊",                      mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文件冇提及", serverbox: "部分", blink: "Files.app" },
      { category: "檔案", feature: "遠端重新命名／刪除／新增",            mobile: "yes",    termux: "sftp",           termius: "yes", connectbot: "經由 CLI", serverbox: "yes", blink: "Files.app" },
      { category: "檔案", feature: "遠端檔案權限查看",                    mobile: "yes",    termux: "sftp (ls -l)",           termius: "文件冇提及", connectbot: "經由 CLI", serverbox: "yes", blink: "經由 CLI" },
      { category: "檔案", feature: "每部主機個別按名或日期排序",        mobile: "yes",    termux: "no",           termius: "部分", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "通道", feature: "本機連接埠轉發",                        mobile: "yes",    termux: "經由 CLI",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "通道", feature: "通道隨伺服器設定檔儲存",              mobile: "yes",    termux: "經由 ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "通道", feature: "執行時加／刪通道",                    mobile: "yes",     termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "文件冇提及", blink: "ControlMaster" },
      { category: "金鑰", feature: "密碼驗證",                            mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "金鑰", feature: "私鑰驗證",                            mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "金鑰", feature: "裝置上產生金鑰",                      mobile: "yes",    termux: "經由 ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "金鑰", feature: "分享／儲存產生嘅公鑰",                mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "文件冇提及", blink: "ssh-copy-id" },
      { category: "備份", feature: "匯出／匯入伺服器備份",                mobile: "yes",    termux: "經由 termux-backup", termius: "Pro 雲端保險庫", connectbot: "JSON", serverbox: "yes", blink: "iCloud (可選擇同步)" },
      { category: "備份", feature: "加密本機備份檔案",                    mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "備份", feature: "唔需要帳號",                          mobile: "yes",    termux: "yes",          termius: "部分", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "私隱與費用", feature: "免費用 SSH、SFTP 同本機連接埠轉送",                mobile: "yes",    termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + 通道", serverbox: "yes", blink: "免費試用" },
      { category: "私隱與費用", feature: "冇廣告",                        mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "文件冇提及" },
      { category: "私隱與費用", feature: "可選退出分析",                  mobile: "yes", termux: "冇分析",      termius: "部分", connectbot: "GitHub · 冇分析", serverbox: "yes", blink: "文件冇提及" },
      { category: "私隱與費用", feature: "只係本機資料（冇雲端同步）",    mobile: "yes",    termux: "yes",          termius: "Starter", connectbot: "備份 (Android)", serverbox: "可選擇同步", blink: "可選擇同步" },
      { category: "私隱與費用", feature: "Secure screen（阻止螢幕擷取）",   mobile: "Android · iOS (錄屏同鏡像)",     termux: "no",          termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "工作階段", feature: "Eternal Terminal（彈性工作階段）",         mobile: "yes",    termux: "經由 CLI",      termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "工作階段", feature: "經 SSH 自動安裝 etserver",             mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "工作階段", feature: "tmux 工作階段管理器",                      mobile: "yes",    termux: "經由 CLI",      termius: "no", connectbot: "經由 CLI", serverbox: "yes", blink: "經由 CLI" },
      { category: "工作階段", feature: "用標籤搵 tmux 工作階段", mobile: "Android · iOS (TestFlight)", termux: "文件冇提及", termius: "文件冇提及", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "工作階段", feature: "herdr 同 Zellij 工作階段管理器",           mobile: "yes"    , termux: "經由 CLI",     termius: "no", connectbot: "經由 CLI", serverbox: "經由 CLI", blink: "經由 CLI" },
      { category: "工作階段", feature: "一撳回覆卡住咗嘅代理",               mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "文件冇提及", blink: "文件冇提及" },
      { category: "插件", feature: "插件支援",                             mobile: "yes",    termux: "經由套件",      termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" },
      { category: "插件", feature: "按需安裝嘅插件目錄",                   mobile: "yes",    termux: "no",           termius: "no", connectbot: "文件冇提及", serverbox: "yes", blink: "文件冇提及" }
    ],
    agentAppsHeading: "Mobile SSH 同 AI 編碼代理 App 嘅對比",
    agentAppsIntro:
      "Mobile SSH 透過 SSH 直接連線。Android 同 iOS 用同一部伺服器同同一個通訊端，就可以共用 tmux 工作階段標籤。喺 Android 聊天畫面，當 Claude Code 或者 Codex 做緊嘢或者等緊批准，你可以將之後嘅訊息排好隊。訊息會順序傳去原本嘅對話。轉去另一個對話或者斷線，隊列就會暫停。",
    agentAppsRows: [
      { feature: "同代理傾偈或者即時睇對話記錄", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "代理忙緊嗰陣將之後嘅訊息排隊", mobile: "Android · 每個窗格 16 條", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "文件冇講明", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "支援多款編程代理", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "淨係 Codex", claude: "淨係 Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "支援嘅供應商", paseo: "支援嘅供應商 + ACP" },
      { feature: "喺你自己嘅機器上運行（唔係供應商雲端）", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "直連 SSH —— 冇雲端中繼", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "淨係桌面版", paseo: "淨係桌面版或者 CLI" },
      { feature: "通用 SSH 終端機（運行任何命令）", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "已配對電腦嘅終端", t3code: "已配對主機嘅終端", paseo: "經背景服務用終端" },
      { feature: "SFTP 檔案傳輸", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "文件冇講明", happy: "no", moshi: "文件講法唔一致", orca: "淨係桌面版", t3code: "文件冇講明", paseo: "文件冇講明" },
      { feature: "本機連接埠轉發", mobile: "yes", cursor: "文件冇講明", copilot: "文件冇講明", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "開發預覽（Pro）", orca: "淨係桌面版", t3code: "淨係桌面版", paseo: "HTTP 服務預覽" },
      { feature: "tmux 工作階段管理器", mobile: "yes", cursor: "文件冇講明", copilot: "文件冇講明", chatgpt: "no", claude: "no", onepilot: "文件冇講明", happy: "no", moshi: "Pro", orca: "文件冇講明", t3code: "文件冇講明", paseo: "文件冇講明" },
      { feature: "適用於你自己裝嘅代理", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "代理通知（已連線嘅代理需要你輸入時）", mobile: "yes", cursor: "yes", copilot: "文件冇講明", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect 帳戶", paseo: "yes" },
      { feature: "一撳批准／拒絕代理提示", mobile: "yes", cursor: "允許一次（TUI）", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "試用完要 Pro", orca: "支援嘅代理", t3code: "yes", paseo: "支援嘅代理" },
      { feature: "零伺服器或 SSH 設定", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "要同電腦配對", moshi: "no", orca: "要同電腦配對", t3code: "伺服器 + 配對", paseo: "背景服務 + 配對" },
      { feature: "Android 同 iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "淨係 iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "唔需要帳號", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale；Relay 要帳戶", t3code: "LAN/Tailscale；T3 Connect 要帳戶", paseo: "yes" },
      { feature: "冇 Pro paywall（所有功能免費）", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "免費版", claude: "no", onepilot: "no", happy: "免費版", moshi: "no", orca: "yes", t3code: "免費版", paseo: "yes" },
      { feature: "開源", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "要用聊天功能，伺服器要裝 Python 3.8 或以上版本。要傳訊息或者檔案，仲要裝代理嘅掛鈎。Happy、Orca、T3 Code 同 Paseo 會連去配套軟件。用 ChatGPT（Codex Remote）同 Claude（Remote Control），你可以分別控制佢哋喺你部電腦上面運行嘅代理。",
    agentAppsSourcesNote: "用 Grok Build（Cursor）要有包 Cloud Agents 嘅計劃。Remote Control 可以喺你部電腦上面執行工具。喺 GitHub Mobile，你可以批准本機 Copilot CLI 工作階段發出嘅要求。如果機構政策允許，Copilot 付費計劃支援雲端任務、自己託管嘅 GitHub Actions 執行器，同埋預覽版嘅 Claude 同 Codex。Moshi 喺 Google Play 列出 SFTP，文件就講解點樣用 SCP 上載。代理供應商可能會另外收費。2026 年 12 月 31 日核對。",
  },
  privacy: {
    metaTitle: "私隱政策 | Mobile SSH",
    metaDescription:
      "Mobile SSH 喺 Android 同 iOS 點處理儲存資料、身份、備份、SSH 同 VPN 流量、檔案、語音、提示詞範本、分析同權限。",
    eyebrow: "私隱",
    h1: "私隱政策",
    intro:
      "Mobile SSH 將設定存喺裝置，連你揀嘅伺服器同服務，唔使帳戶或雲端同步。Android 同 iOS 嘅可選 VPN 仲會經設定伺服器傳送指定裝置流量。喺 Android，實驗性語音助手可以喺你部手機度運行語音模型，實驗性提示詞範本可以喺你自己嘅伺服器定時運行；兩樣喺你開啟之前都係關閉。",
    sections: [
      {
        heading: "儲喺你裝置上嘅資料",
        body: "儲存資料有伺服器設定、憑證、私鑰、主機身份、跳板機、隧道規則、工作階段快照、登入記錄、路徑、資料夾授權同偏好。Android 同 iOS 仲儲 VPN／代理設定同秘密。iOS 用 Keychain 保護秘密。Android 用 Keystore 支援嘅金鑰加密清單，但加密用唔到時可能改用明文；WireGuard、Shadowsocks 同 OpenVPN 設定就一定要加密先儲存。Android 雲端備份關閉，可選除錯日誌留喺本機。Android 仲會儲存提示詞範本同草稿（加密）、編程代理聊天嘅最近頁面同提示詞運行結果（最多保留 30 日，唔納入備份）、App 內瀏覽器嘅書籤同瀏覽記錄、你叫 VPN 設定記住嘅雲端憑證（用 Keystore 加密，永遠唔會交俾插件），同埋你下載嘅語音模型。"
      },
      {
        heading: "經網絡送出嘅資料",
        body: "SSH 先查身份，再將認證送去設定嘅伺服器同跳板機。終端、SFTP、VNC 同轉發流量送去所選目的地。插件目錄同下載聯絡所設來源。Android 同 iOS VPN／代理可按路由將其他應用程式流量同 DNS 經你嘅 SSH、WireGuard、Shadowsocks 或 OpenVPN 伺服器傳送，唔會交畀 Mobile SSH 分析或雲端儲存。當你為裝置上嘅語音模型撳「下載」，App 會由 Hugging Face 攞檔案；Hugging Face 收到嘅只係普通下載請求，唔包括你把聲、伺服器或者憑證。用可選嘅 VPN 設定插件時，App 會用你輸入嘅雲端憑證，由手機直接向你揀嘅雲端供應商發出建立、檢查或者刪除伺服器嘅請求。"
      },
      { heading: "直接連線 (Android)", body: "Telnet 會以未加密的方式傳送密碼和資料。請只在可信任的網絡上使用。App 唔會用儲存咗嘅 SSH 憑證。" },
      { heading: "Android 語音助手（實驗性）", body: "語音助手係實驗性功能，預設關閉；喺你喺設定啟用之前，佢乜都唔會做。咪高峰只會喺你開始嘅對話進行緊、你撳住咪高峰掣，或者你錄緊聲音檔案嘅時候錄音；對話可以收聽期間，Android 會顯示通知。用呢部手機上嘅 Gemma 時，語音喺裝置上辨識同回答：音訊同轉錄文字唔會傳俾 Mobile SSH、語音伺服器或者 Google。Gemma 建議嘅指令只會喺對話控制緊嘅伺服器上運行，而且要你確認之後先運行，一小份唯讀檢查清單除外。你為 Claude Code 或 Codex 口述嘅提示詞，要你確認或者撳「傳送」之後，先會輸入你伺服器上嘅嗰個代理；之後代理會當係喺佢終端機輸入嘅提示詞咁處理，並用你嘅帳戶傳俾佢嘅供應商。回覆由手機安裝咗嘅文字轉語音聲音讀出；如果缺少某把聲，App 可以叫手機嘅語音引擎下載。用你自己運行嘅語音伺服器時，音訊、轉錄文字同回覆會傳去嗰部伺服器：如果係 App 喺你一部已儲存伺服器上設定嘅，就經你嘅 SSH 連線；如果係你輸入嘅自訂語音伺服器地址，就經加密連線（wss）。嗰部伺服器可能按相關條款將佢哋傳俾你喺嗰度設定嘅語音或者 AI 供應商。如果你用 ElevenLabs 語音，手機會用 ElevenLabs 插件入面儲存嘅 API 金鑰向 ElevenLabs 攞一次性權杖，只將呢個權杖交俾你嘅語音伺服器，再由伺服器將回覆文字傳俾 ElevenLabs 讀出。Android 語音辨識同鍵盤語音輸入由手機嘅語音服務供應商處理，可能會用網上服務。用嚟配對聲音嘅聲音檔案只會傳去你嘅語音伺服器並儲存喺嗰度。語音音訊永遠唔會傳去分析；只有你另外開啟，除錯錄製先會包括佢。" },
      { heading: "Android 提示詞範本（實驗性）", body: "提示詞範本係實驗性功能，喺你喺設定開啟之前都係關閉。範本加密儲存喺手機，唔納入備份。當某部已儲存嘅伺服器有範本，App 會喺嗰部伺服器你嘅主目錄安裝一個細嘅輔助程式，並喺你嘅用戶 crontab 加一行有標記嘅項目，每分鐘運行一次輔助程式。輔助程式喺伺服器保存範本同運行結果嘅副本，再用嗰度已經安裝同登入咗嘅 Claude Code 或 Codex 命令列工具運行佢哋；呢個工具會用你嘅帳戶、按佢供應商嘅條款，將提示詞同佢讀取嘅檔案傳俾嗰個供應商。運行係唯讀嘅。手機喺你連線時經 SSH 同步範本同讀取結果，並將結果加密保存最多 30 日。用 Gemma 撰寫或者修改範本喺手機上進行。「由伺服器移除」會刪除輔助程式同佢嘅 crontab 項目，亦可以一併刪除伺服器上保存嘅範本同運行記錄。Mobile SSH 唔會收到你嘅範本、提示詞或者結果。" },
      { heading: "Android 編程代理聊天", body: "為咗顯示 Claude Code 或 Codex 嘅對話，App 會將一個細嘅輔助程式上載到你嘅伺服器，並經 SSH 讀取嗰度嘅代理工作階段檔案。輔助程式可能會喺你嘅主目錄快取對話頁面，手機會將最近嘅頁面保存喺 App 私人儲存空間最多 30 日，唔納入備份。如果你安裝代理鈎子，輔助程式會喺嗰部伺服器代理嘅鈎子設定加入 Mobile SSH 項目。你由聊天傳送嘅文字會送到你伺服器上嘅嗰個代理，佢會當係喺佢終端機輸入嘅提示詞咁處理。 排隊嘅訊息會留喺窗格記憶體，直到送出或者移除。閂窗格就會清空隊列。" },
      { heading: "Android 雲端 VPN 設定", body: "可選嘅 VPN 設定插件會喺你擁有嘅雲端帳戶建立一部 WireGuard 伺服器。你輸入嘅憑證由 App 本身用嚟簽署只發俾嗰個供應商嘅請求；插件唔會收到。如果你揀記住佢哋，憑證會用 Android Keystore 加密儲存喺呢部裝置。伺服器、佢嘅設定同任何收費都屬於你嘅雲端帳戶，直至你刪除為止。匯出嘅用戶端設定或者 QR 碼包含私密金鑰。" },
      {
        heading: "檔案傳輸同儲存權限",
        body: "傳檔只用所選資料夾同檔案，唔要全面儲存權限。Android 保留授權資料夾；iOS 可用應用程式資料夾或記住 Files 選擇，經系統介面匯入文件、相片同分享檔案。所選供應商可能用自己雲端。開啟或分享就將檔案交畀你揀嘅應用程式或目的地。"
      },
      {
        heading: "日誌同疑難排解",
        body: "登入嘗試喺連線時記錄喺本機。除錯錄製可選；Android 會先警告包含每個輸入按鍵，包括密碼，再匯出歸檔。iOS 記錄地址、失敗、重連、網絡變化同 tmux 診斷。分享前檢查日誌，因為可能洩露伺服器資料，Android 仲可能有輸入秘密。"
      },
      { heading: "使用情況分析", body: "Android 同 iOS 都要你喺每部裝置明確同意。還原備份唔會帶埋授權。開啟分析後，Android 版 Mobile SSH 會經 HTTPS 向 Aptabase 傳送功能互動（包括 VPN／代理使用情況同終端機多工器類型）、連線診斷資料、應用程式同系統版本、裝置型號、語言，以及臨時工作階段 ID，用嚟改善應用程式。iOS 喺開啟應用程式、開始連線、產生密鑰、切換終端機多工器同開啟遠端桌面嗰陣會傳送類似嘅裝置同工作階段資料，唔包括 VPN 使用情況。Aptabase 會處理請求嘅 IP 位址同 User-Agent，以推算國家／地區同每日化名識別碼；佢唔會將原本嘅 IP 位址或 User-Agent 同分析資料一齊儲存。事件唔包括瀏覽流量、DNS 查詢、伺服器位址、用戶名、登入憑證、指令、檔案內容、語音音訊、轉錄文字、提示詞或範本。所有功能都可以喺冇分析嘅情況下使用。喺設定關閉分析之後，應用程式會停止收集資料、清除未傳送嘅事件，並嘗試取消處理緊嘅要求。Aptabase 收到嘅資料唔會刪除。詳情請睇 [Aptabase 嘅資料處理協議](https://aptabase.com/legal/dpa)。" },
      {
        "heading": "你匯出嘅備份",
        "body": "Android 同 iOS 嘅完整備份包括清單、偏好、VPN 同代理設定，以及相關機密資料。密碼會加密，冇密碼就明文含登入密碼同私鑰。你揀儲存或分享位置。不含 SSH 信任、活動工作階段同系統資料夾授權。預覽會顯示套用嘅區域同安全偏好。提示詞範本、已下載嘅語音模型、語音主機設定、VPN 設定憑證，同埋快取咗嘅聊天或運行記錄都唔包括在內。慢速連線模式同 USB HID 設定會留喺原本部機，唔會放入 Android 備份。"
      },
      {
        "heading": "Android VPN 路由",
        "body": "裝置 VPN 要 Android 同意，直到你停止或系統結束。同時得一個裝置 VPN，本機 SOCKS 可同其他 VPN 並存。SSH 承載 TCP 同 DNS，其他分配畀佢嘅 UDP 被擋。停止、切換或結束應用程式會終止舊 VPN 保護；Mobile SSH 唔保證永久開啟或鎖定模式。"
      },
      { heading: "語音助理 (iOS)", body: "本機模式嘅聽寫同回覆都留喺裝置。伺服器模式會經 SSH 將訊息傳去你嘅語音服務。預設會分享終端機畫面上嘅文字。有敏感資料就請關閉分享。 Siri 可以開語音助理。獨立嘅離線提問動作冇權存取終端機。Siri 可能會上網處理你嘅語音。" }
    ],
    permissionsHeading: "權限",
    permissions: [
      { label: "互聯網", body: "用於 SSH、傳檔、桌面、VPN、插件連線同已開啟嘅分析。" },
      { label: "Wake lock 同 Wi-Fi lock", body: "喺 Android 上用嚟喺裝置瞓覺時維持使用中嘅 SSH 工作階段。" },
      { label: "前景服務同通知", body: "喺 Android 上用嚟喺背景處理使用中嘅連線；喺 iOS，通知用嚟做代理提示。" },
      { label: "檔案存取", body: "經系統資料夾、文件同相片選擇器授權；iOS 可記住外部 Files 資料夾。兩個平台都唔要求全面儲存權限。" },
      {
        "label": "VPN 同意（Android / iOS）",
        "body": "內置 VPN 路由裝置流量前必需；純 SOCKS 代理唔佔裝置 VPN 位。iOS 會另外問你准唔准安裝 VPN 設定。還原備份唔代表你同意用 VPN。"
      },
      {
        "label": "USB 同 NFC（Android）",
        "body": "用嚟同實體 FIDO2 金鑰通訊，做註冊或 SSH 簽署，按需要取得 USB 權限同觸摸／PIN 確認。"
      },
      { label: "USB 序列埠 / UART · USB HID (Android)", body: "Android 會逐個要求存取 USB 轉接器或 HID 裝置。App 喺手機處理 HID 報告，斷線嗰陣會清除畫面上嘅記錄。" },
      { label: "Bluetooth (Android)", body: "「附近的裝置」權限用嚟揀同連接已配對嘅傳統藍牙 SPP 裝置。App 唔會掃描裝置，亦唔會要求你提供位置。" },
      { label: "咪高峰（Android）", body: "只用嚟進行你開始嘅語音對話同撳住講嘢，同埋錄製聲音檔案。對話可以收聽期間會顯示通知。" },
      { label: "音訊設定（Android）", body: "用嚟經手機、喇叭、耳機或者車載音響播放助手嘅聲音。" },
      { label: "預設助手（Android，可選）", body: "如果你揀 Mobile SSH 做手機嘅助手，長撳耳機掣就可以開始或者繼續對話，手機鎖咗都得；對話文字喺解鎖之前會保持隱藏。" },
      { label: "背景數據傳輸（Android）", body: "你離開引導式 VPN 設定嘅畫面之後，令佢繼續運行。" },
      { label: "咪高峰（iOS）", body: "若要使用聽寫，請在 iOS「設定」中允許存取麥克風和語音辨識，或直接輸入訊息。 SSH 語音服務 · 請在傳送前檢查文字。聽寫使用 Apple 的語音辨識功能，可能會將音訊傳送給 Apple。" }
    ],
    securityHeading: "保安責任",
    securityBody:
      "保護裝置同匯出備份。如果想自己核對新嘅 SSH 主機金鑰，請喺第一次連線之前關閉 Android 或 iOS 嘅自動信任，再經可信渠道同管理員核對指紋。換儲存身份之前查清金鑰點解變。安全螢幕喺 Android 阻止截圖同錄影；iOS 隱藏切換預覽同錄影／鏡像，但擋唔到手動截圖。",
    contactHeading: "聯絡",
    contactBody: "客服聯絡：[mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)。"
  },
  docsIndex: {
    metaTitle: "說明文件 | Mobile SSH",
    metaDescription: "Android 同 iOS 上 Mobile SSH 嘅終端用戶說明文件。",
    eyebrow: "用戶指南",
    h1: "Mobile SSH 說明文件",
    intro:
      "SSH 身份、跳板機、終端、VNC、多工器、SFTP、備份、本機隧道同 Android VPN 指南，會解釋平台差異。",
    cards: [
      { slug: "getting-started",  title: "開始使用",       text: "安裝、驗證身份、設定跳板機同金鑰，並備份設定。" },
      { slug: "terminal",         title: "終端機",         text: "用終端控制、tmux、herdr、Zellij、智能體提示同 VNC 桌面。" },
      { slug: "file-transfer",    title: "檔案傳輸",       text: "傳檔、記住資料夾，同分享檔案去工作階段或其他應用程式。" },
      { slug: "port-forwarding",  title: "連接埠轉發",      text: "設定本機隧道同 Android SSH VPN、SOCKS5、WireGuard、Shadowsocks 同 OpenVPN。" },
      { slug: "troubleshooting",  title: "疑難排解",       text: "排查身份、跳板機、終端、傳檔、備份同 VPN 問題。" },
      {
        "slug": "cloud-vpn",
        "title": "雲端虛擬機同 wg-easy",
        "text": "建立有公網 IP 嘅虛擬機，用 SSH 連線再安裝 wg-easy，並說明插件供應情況同資源清理。"
      }
    ]
  },
  docsNav: {
    home: "說明文件主頁",
    gettingStarted: "開始使用",
    terminal: "終端機",
    fileTransfer: "檔案傳輸",
    portForwarding: "連接埠轉發",
    troubleshooting: "疑難排解",
    cloudVpn: "雲端虛擬機同 wg-easy"
  },
  about: {
    metaTitle: "關於 | Mobile SSH",
    metaDescription: "關於 Mobile SSH：Android 同 iOS SSH 用戶端嘅版本、作者、授權同開源聲明。",
    eyebrow: "關於",
    h1: "關於 Mobile SSH",
    intro: "Android 同 iOS 嘅 SSH、SFTP、VPN、VNC 同多工器，含本機備份、身份驗證同跳板機。Android 仲有 硬件安全金鑰。",
    appHeading: "關於應用程式",
    versionLabel: "版本",
    iosChannel: "TestFlight 內測版",
    authorLabel: "作者",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "授權",
    licenseValue: "Apache 2.0",
    websiteLabel: "網站",
    privacyLabel: "私隱政策",
    privacyLinkText: "私隱政策",
    noticesHeading: "開源軟件聲明",
    noticesIntro: "Mobile SSH 用咗以下嘅開源庫同第三方元件，每個都係按各自嘅授權使用。",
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
    openvpnSourceHeading: "OpenVPN 原始碼",
    openvpnSourceBody: "OpenVPN 3 Core 係按 MPL 2.0 使用。你可以下載所涵蓋嘅確切原始碼同相依套件版本、授權條款同原生建置資料。",
    openvpnSourceLabel: "下載原始碼壓縮檔",
    certificatesHeading: "憑證",
    apkCertificateLabel: "直接安裝 APK 嘅簽署憑證（PEM）",
    apkCertificateBody: "呢個公開憑證用嚟識別直接安裝嘅 Mobile SSH APK 簽署者。Google Play 可能會用另一個憑證簽署下載嘅應用程式。",
    serverCertificateBody: "SSH 同 VPN 伺服器憑證要由你嘅伺服器管理員或者 VPN 供應商提供。請透過可信嘅渠道核對指紋；呢個簽署憑證唔係 VPN 憑證授權單位。",
    signingHelpLabel: "Android 應用程式簽署文件",
    contactHeading: "聯絡",
    contactBody: "客服聯絡：[mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)。"
  }
};
