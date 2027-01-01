import type { Dict } from "../types";

export const zh: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "语言",
    languageSwitcher: "切换语言"
  },
  nav: {
    blog: "博客",
    home: "首页",
    features: "功能",
    docs: "文档",
    compare: "对比",
    about: "关于",
    privacy: "隐私"
  },
  footer: {
    discordCommunity: "Discord 上的 Mobile SSH 社区",
    beta: "参与测试",
    tagline: "为 Android 和 iOS 设备打造的专注 SSH、SFTP 与终端工作流。",
    documentation: "文档",
    comparison: "对比",
    privacy: "隐私",
    contact: "联系",
    feedback: "反馈"
  },
  home: {
    metaTitle: "Mobile SSH — 适用于 Android 和 iOS 的 SSH 客户端",
    metaDescription:
      "在 Android 和 iOS 上管理 SSH 会话、共享 tmux 标签并通过 SFTP 传输文件。在 Android 上将消息排队，或在 iPhone 上用 Siri 打开助手。",
    eyebrow: "适用于 Android 和 iOS 的 SSH 客户端",
    h1: "Mobile SSH",
    intro:
      "通过 SSH、SFTP 和 VNC 管理服务器，在 Android 和 iOS 上按标签查找 tmux 会话。用 Android 给 Claude Code 或 Codex 的后续消息排队，或在 iPhone 上让 Siri 打开语音助手。",
    versionLine: "{count} 种语言 · Android 源码 {version} · iOS {iosVersion} · TestFlight 内测版",
    ctaDocs: "阅读文档",
    ctaPlay: "在 Google Play 上获取",
    ctaIos: "在 TestFlight 上获取 iOS 测试版",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone 和 iPad",
    advantagesHead: "为什么选择 Mobile SSH",
    advantagesIntro: "针对手机 SSH 客户端常见的痛点而设计。",
    advantages: [
      { title: "无 Pro 版本，无广告", text: "所有功能都在同一个应用里。没有把核心工作流锁在 Pro 升级背后的付费墙，终端上也不会出现广告横幅。" },
      { title: "凭据保存在你的设备上", text: "保存的服务器和凭据留在你的设备上。Mobile SSH 不强制注册账户，也没有云端凭据库；你连接的服务器和云账户始终归你所有。" },
      { title: "保存主机，搜索连接", text: "添加一次主机后，搜索并点按即可连接——密钥、端口和隧道一并带上。" },
      { title: "智能体提醒，一键作答", text: "Claude Code、Codex 或其他智能体一需要你，你立刻就会知道：窗格变为琥珀色，工具栏角标统计有多少个正在等待，在「智能体」列表里一键即可回答提示——无需在终端里打字。" },
      { title: "键盘上方的终端键", text: "一排十三个按键——ESC、TAB、CTRL、方向键、Home、End、PgUp、PgDn——放不下时会换到第二行而不是横向滚动，因此不会有按键被挤出屏幕。还可以从预设面板中添加 F1–F12、Ctrl 组合键或你自己的转义序列。" },
      { title: "无需命令的端口转发", text: "隧道附加在服务器配置上，连接时自动建立。" },
      { title: "锁屏和切网仍在线", text: "为一个已保存的服务器设置多个地址——家庭 LAN IP 和 VPN IP——Mobile SSH 会连上其中能响应的那个，优先尝试上次成功的地址，并在网络变化的瞬间重连。在 Android 上，前台服务和唤醒锁让会话穿过锁屏；在 iOS 上，自动重连加上 tmux 自动附加让你回到离开时的位置。" },
      { title: "Eternal Terminal", text: "可选的 ET 传输让远程 shell 在网络中断、休眠和 IP 变化后仍然存活。主机上没有 etserver？Mobile SSH 可以通过 SSH 为你安装。" },
      { title: "用插件扩展", text: "浏览公开目录并按需安装插件，添加新的工作流。每个插件下载后都会经 SHA-256 校验并存入应用私有存储。" }
    ],
    sectionAHead: "围绕移动端 SSH 工作而设计",
    sectionAIntro:
      "Mobile SSH 缩短了常见的运维路径：保存服务器、连接、保持会话存活、必要时移动文件，并快速回到正在使用的终端。",
    features: [
      { title: "SSH 终端", text: "xterm-256color 终端，支持 24-bit 真彩色、斜体、终端内查找、OSC 133 shell 集成以及捏合缩放文字大小——此外在 Android 和 iOS 上还提供可配置的字体与配色方案，以及 Nerd Font powerline/图标字形。" },
      { title: "直接连接 (Android)", text: "通过 USB/UART 或已配对的经典蓝牙设备连接控制台，也可以查看 USB HID 报告。请仅在可信网络中使用 Telnet。这些选项默认关闭。" },
      { title: "多会话网格", text: "在可调整大小的网格中同时运行多达八个 SSH 会话——点按窗格聚焦，双击进入全屏，捏合调整文字大小。" },
      { title: "可点击链接", text: "终端输出中的 URL 会带下划线，点击即可在浏览器中打开——无需复制或切换应用。" },
      { title: "服务器文件夹与名称", text: "将保存的服务器整理到可折叠的分组中，还可以给服务器起一个名称，列表里显示名称而不是地址。一旦名称可能产生歧义，地址就会自动出现，各行不会混作一团。" },
      { title: "智能体提醒", text: "智能体通过终端主动上报，因此应用知道是哪一个被阻塞、卡在什么事情上。在「智能体」列表里一键即可作答；提醒会相互替换而不是层层堆积，点按提醒即可打开发出提醒的那个窗格。" },
      { title: "私钥", text: "使用密码或私钥，并在设备生成 Ed25519、ECDSA 密钥（Android 也支持 RSA）。Android 还支持 USB/NFC FIDO2 安全密钥及按服务器启用的 SSH 代理转发。" },
      { title: "SFTP 传输", text: "浏览本地和远程文件、排队传输、重命名、删除和查看权限。Android 可继续、重试或重新开始失败的传输，并在终端顶部查看上传情况。" },
      { title: "端口转发", text: "在服务器配置中保存本地隧道描述，它们会在连接时自动建立——包括在新网络上重连之后，也无需你再手动搭一遍。" },
      { title: "重连流程", text: "切换网络后会话会立刻重新连接，而不是干等一条已经失效的链路；处于退避等待中的会话，一旦出现可用网络就会被唤醒。在 iOS 上，如果服务器已经悄无声息地停止响应，应用会察觉并重新连接。" },
      { title: "备份与恢复", text: "备份服务器、凭据和应用设置，可选密码加密并预览合并／替换结果。两个平台均包含 VPN 配置。两个平台共用备份格式，在受支持时保留平台专属设置。" },
      { title: "Eternal Terminal", text: "通过 Eternal Terminal（ET）连接，会话可在网络中断、休眠和 IP 变化后存活——还可选择通过 SSH 自动部署 etserver。" },
      { title: "复用器管理器", text: "两个平台均可通过 tmux、herdr、Zellij 管理器附加、改名、创建、分割、缩放或结束会话。共用工具栏按钮打开可用管理器，保存服务器可指定连接时附加的程序。" },
      { title: "插件", text: "浏览并安装经过校验和验证的插件。Android 可从原始目录更新插件并保留设置和数据，向导中的设置变更需先审查再批准。" },
      {
        "title": "服务器身份与跳板机",
        "text": "两个平台均可通过保存的堡垒机访问服务器。SSH 主机身份会在身份验证之前进行检查。两个平台默认自动信任新的原始主机密钥，也可设置为必须批准；已变更的密钥会被拒绝。"
      },
      {
        "title": "远程桌面",
        "text": "Android 和 iOS 通过 SSH 打开 VNC 桌面，支持触摸、键盘、剪贴板，并在服务器支持时调整远程屏幕大小。"
      },
      {
        "title": "VPN 与代理客户端",
        "text": "在 Android 和 iOS 主屏幕上管理 SSH VPN、SOCKS5 代理、WireGuard、Shadowsocks 和 OpenVPN 配置。Android 还提供快捷设置磁贴和 VPN Setup 插件，可用于搭建自己的 WireGuard 服务器。"
      },
      {
        "title": "Android 编程代理聊天",
        "text": "阅读并回复现有 Claude Code 或 Codex 对话，支持格式化回复、可复制的代码和附件。聊天与终端共享草稿，不会启动或重启代理。智能体工作时，可以将后续消息加入队列。"
      },
      {
        "title": "定时提示词模板",
        "text": "Android 实验性功能，默认关闭：在自己的服务器上安排 Claude Code 或 Codex 只读任务。可查看结果、立即运行、暂停或删除服务器上的计划。"
      },
      {
        "title": "按你的方式使用语音",
        "text": "在 Android 上使用 Gemma 4，或在支持的 iPhone 上使用 Apple Intelligence。两款应用也都能连接到你自己 SSH 服务器上的语音服务。"
      }
    ],
    multiHead: "一屏多个活动 Shell",
    multiP1:
      "终端视图可在网格中容纳多个活动的 SSH 会话。点按窗格进行输入，使用扩展按键栏进行终端控制，捏合手势调整文字大小，双击窗格进入全屏聚焦。",
    multiP2:
      "主界面回答的是「我可以回到哪里继续」——当前仍然活动的连接，以及在你保存的服务器上等待的 tmux 会话；后者由本地保存的快照重建，因此完全没有网络时也能列出来。",
    multiAlt:
      "手机上的 Mobile SSH，以左右分屏视图并排显示两个活动的 SSH 终端会话。",
    sftpHead: "终端不够用时的 SFTP",
    sftpBody:
      "浏览本地和远程文件夹、排队传输、记忆各 tmux 会话目录，并用其他应用打开远程文件。两个平台均可分享文件到终端会话；iOS 可记住“文件”中选择的文件夹。",
    sftpCtaGuide: "文件传输指南",
    sftpCtaAll: "全部功能",
    sftpAlt: "手机上的 Mobile SSH 文件传输界面，包含本地与远程窗格。",
    galleryHead: "在真实设备上的实际效果",
    galleryIntro:
      "来自 Android 手机和 iPhone 的截图——你将用于添加服务器、在终端中工作、运行多个会话以及通过 SFTP 移动文件的相同界面。",
    carouselPrev: "上一张截图",
    carouselNext: "下一张截图",
    carouselDot: "跳到第 {n} 张",
    videoHead: "观看实际效果",
    videoIntro: "两个平台上的简短演示。Android：主界面直接告诉你可以回到哪些会话、会话工具栏只显示这台服务器实际支持的功能、把文件直接发送到提示符里，以及 tmux、herdr 与 Zellij 管理器。iOS：启动后直接进入实时终端，以及随后返回的主界面。",
    videoAlt: "Android 演示：主界面列出可恢复的 tmux 会话、会话工具栏、将文件附加到提示符中，以及 tmux、herdr 与 Zellij 会话管理器",
    videoIosAlt: "iOS 演示：打开 Mobile SSH 直接进入实时 SSH 终端会话，再返回主界面，展示 tmux 管理器、设置与应用的其他界面",
    muxHead: "每个会话管理器一段视频",
    muxIntro:
      "概览演示介绍 tmux、herdr 和 Zellij。较长录像展示两个平台连接真实服务器时的会话、窗口、标签页和窗格操作。",
    muxItems: [
        {
          text: "从主界面直达会话、窗口和窗格，其中一个会话带着铃铛，因为那里有东西在等人回应。附加一个窗口，正在运行的终端就跟过去；新建一个窗口并命名——全程不必敲任何前缀组合键。",
          androidAlt: "Android 上 tmux 管理器的演示：主界面缓存的会话列表，然后是会话、窗口和窗格，附加一个窗口让终端跟随，以及创建一个命名窗口。",
          iosAlt: "iOS 上 tmux 管理器的演示：带创建时长的 tmux 会话，其中一个用铃铛标出正在等待输入，然后是窗口和窗格，每行都有打开、重命名和终止。"
        },
        {
          text: "工作区、标签页和窗格承载着真实的智能体状态——一个在工作，一个被阻塞、正等着人回答。预览被阻塞的那个，从手机上回复它，然后看着 herdr 把它重新标为工作中，再标为完成。",
          androidAlt: "Android 上 herdr 管理器的演示：标注了智能体状态的会话与工作区，一个被标为 needs you 的智能体，从手机上回复它，以及新建并重命名一个工作区。",
          iosAlt: "iOS 上 herdr 管理器的演示：承载智能体状态的工作区，以及一张回复表单，把输入的内容连同回车发给被阻塞的智能体。"
        },
        {
          text: "带创建时长的会话，然后是标签页和窗格。不附加就能预览某个窗格的输出，添加一个命名标签页，把要紧的那个调到前面，然后附加——提示符上什么都不用敲。",
          androidAlt: "Android 上 Zellij 管理器的演示：带创建时长的会话、标签页和窗格，预览窗格输出，创建命名标签页，以及附加会话。",
          iosAlt: "iOS 上 Zellij 管理器的演示：一个可附加、重命名、终止和删除的会话，它的标签页，以及一个提供预览和两个分割方向的窗格。"
        }
    ],
    demoHead: "还有三段，在 Android 上拍摄",
    demoIntro:
      "这三段目前还没有 iOS 版本。和上面的演示用的是同一台真实服务器：一个离开应用后依然活着的会话、一把在手机上生成而不是敲进去的密钥，以及按你自己的思路分好组的服务器。",
    demoItems: [
      {
        title: "会话比应用活得更久",
        text: "Android 用前台服务保持连接，常驻通知显示服务器并提供全部断开。离开日志流后再回来，会话仍在运行。iOS 仅允许短暂后台运行，随后通过重连并重新附加多路复用器恢复。",
        androidAlt:
          "Android 演示：会话在后台持续运行——终端里实时滚动的 HTTP 日志、通知权限提示、写着已连接服务器名字并带「全部断开」的常驻通知，然后切回主界面再返回，同一条日志流仍在源源不断地到达。"
      },
      {
        title: "密钥在这里生成，而不是敲进来",
        text: "在手机上生成一把 Ed25519 密钥：一个标签、一个用户名、一个可选的口令。随后弹出的表单会显示公钥部分，供你添加到服务器的 authorized_keys；公钥和私钥都可以分享或保存。",
        androidAlt:
          "Android 演示：生成密钥——「生成 SSH 密钥」对话框里的标签、用户名、Ed25519 密钥类型和口令，然后是提供分享或保存密钥的公钥表单。"
      },
      {
        title: "服务器住在你自己命名的文件夹里",
        text: "把保存的服务器分组放进文件夹，把当下用不到的折叠起来。同一段视频最后进到终端里：命令打印出的 URL 带着下划线、可以直接点，而不必用手去选。",
        androidAlt:
          "Android 演示：服务器文件夹——保存的服务器按命名的文件夹分组，可展开也可折叠，然后是终端里命令输出中的 URL 带下划线并且可以点击。"
      }
    ],
    graphicsHead: "终端里的动态图表",
    graphicsBody:
      "一段 36 帧的 GIF，通过 Kitty 图形协议流式传入，由应用按文件自身的帧时序解码——不是从外部一帧帧推的。接着是衡量一个终端的那些转义序列：OSC 8 把构建号和仪表盘名字变成可以点的东西，OSC 52 让远端写入手机的剪贴板，OSC 777 弹出一条真正的 Android 通知。",
    graphicsAlt:
      "Android 演示：通过 Kitty 图形协议流入终端的动态延迟图表，随后是 OSC 8 链接、OSC 52 写入剪贴板和一条 OSC 777 通知。",
    lightboxClose: "关闭",
    lightboxPrev: "上一张",
    lightboxNext: "下一张",
    galleryAlts: [
      "Android 手机上的 Mobile SSH 主界面，顶部是「活动会话」提示条和可继续的已保存服务器列表，下方是服务器、凭据、设置、关于与插件按钮。",
      "手机上的「添加服务器」对话框，包含服务器名称、主机与端口、附加地址、凭据、私钥与端口转发字段。",
      "手机上的单会话 SSH 终端，会话工具栏下方显示编程智能体的补丁和一次通过的测试运行。",
      "手机上以左右分屏视图显示的两个 SSH 会话。",
      "手机上以网格显示的四个 SSH 会话，每个连接到不同的服务器，活动窗格被高亮。",
      "手机上的 SFTP 文件传输界面，包含「我的手机」与「远程主机」窗格。",
      "手机上的「关于」对话框，显示版本、作者、许可与网站字段。",
      "手机上的「生成 SSH 密钥」对话框，包含标签、用户、密钥类型和口令字段。",
      "手机上的「公钥」对话框，显示生成的密钥以及复制、分享和保存选项。",
      "「已保存服务器」界面，显示整理到可折叠的「工作」与「个人」文件夹分组中的服务器。",
      "手机上的 SSH 终端，https:// 网址带下划线，可点击打开链接。",
      "Android 手机上的 Zellij 管理器，列出会话、标签页与窗格，并带有附加、重命名、结束与聚焦按钮。",
      "手机上的 tmux 管理器，列出 tmux 会话、窗口与窗格，并带有附加、重命名与切换按钮。",
      "手机上的插件界面，显示包含 Tailscale、WireGuard 与 Claude Code CLI 的可安装插件目录。",
      "手机上的 AI Chat 插件，通过 SSH 从远程服务器上运行的本地 llama3.2 模型流式输出回复。",
      "手机上的「添加服务器」对话框，传输方式设为 Eternal Terminal，使会话在网络中断后仍能存活。"
    ],
    galleryIosAlts: [
      "iPhone 上的 Mobile SSH 连接表单，包含服务器、认证、文件夹与传输方式字段。",
      "iPhone 上的「已保存服务器」，按 Production 与 Staging 分组整理，并带服务器搜索。",
      "iPhone 上的实时 SSH 终端，带 tmux 状态栏，底部有扩展按键栏。",
      "iPhone 上网格中上下排列的两个 SSH 会话，点按窗格即可聚焦。",
      "iPhone 上的文件传输，包含「我的手机」与「远程主机」窗格以及已完成的传输日志。",
      "iPhone 上的密钥认证，显示在设备上生成的 Ed25519 密钥与可复制的公钥。",
      "iPhone 上的 tmux 管理器，列出会话与窗口，带打开、重命名与结束操作——铃铛标记等待输入的智能体。",
      "iPhone 上的 SSH 终端，已附加到 tmux 窗口，显示远程编辑器中的代码。",
      "iPhone 上的插件目录，可安装 Tailscale、WireGuard、Claude Code CLI、VS Code 与 AI Chat。",
      "iPhone 上的连接表单，传输方式设为 Eternal Terminal，使会话在网络中断后仍能存活。",
      "iPhone 上的智能体提醒设置，包含振动、声音与仅耳机播放开关。",
      "iPhone 上的 Mobile SSH 主界面，带「活动会话」提示条和可返回实时会话的「继续」一行，下方是服务器、凭据、日志、设置、关于与插件磁贴。"
    ],
    compareHead: "移动 SSH 客户端对比",
    compareIntro:
      "比较 SSH 客户端、本地 Shell 和编程智能体应用，了解哪些连接方式适合你的硬件、智能体在哪里运行，以及哪些功能需要订阅。",
    compareGuideTitle: "对比指南",
    compareGuideText: "对比 Mobile SSH、Termius、ConnectBot、ServerBox、Blink Shell 和 Termux，了解手机上的串口终端和编程智能体。",
    privacyTitle: "隐私政策",
    privacyText: "查看哪些连接数据保存在本地，哪些会发往你的服务器。",
    vpnHead: "在自己的云账户中运行 VPN",
    vpnBody: "在兼容的 Android 版本上，VPN Setup 插件可创建云服务器、安装 wg-easy 并导入 WireGuard 客户端，也可使用现有公网服务器。每项变更都在手机上审查。资源归你的云账户所有，运行费用也由你承担。",
    vpnAlt: "Mobile SSH VPN 宣传视频，先演示云端设置和客户端管理界面，再展示网络示意图及加密 DNS 的注意事项",
    vpnTranscriptLabel: "阅读场景说明",
    vpnTranscript: "视频展示选择云服务商、查看 Hetzner 部署、管理 WireGuard 配置文件和打开已保存的主机。网络示意图展示连接各台设备的 VPN 网关、WireGuard 隧道和 SSH 连接。DNS 场景说明，加密 DNS 需要单独设置，且解析器可以看到查询。这些是示意示例，并不保证创建 VPN 就能自动连通所有私有网络。结尾的信息是：你的云，你的 VPN。",
    vpnCtaGuide: "设置你的 VPN",
    vpnCtaProviders: "选择云服务商",
    carHead: "坐在副驾驶，也能访问开发机",
    carAlt: "动画中的汽车乘客通过 VPN 网关访问家中开发电脑，手机上运行着 Gemma",
    carTranscript: "汽车在移动通信基站之间行驶，手机通过 VPN 网关连接家中的开发电脑。画面展示手机上已安装的 Gemma 4 模型。信号中断时，动画演示 VPN 重连期间的本地推理；连接恢复后，远程访问随之恢复。IP 地址仅为示例。这是示意动画，并非实际 VPN 或模型测试。",
    featuresPromoHead: "你的工具，尽在一个应用",
    featuresPromoAlt: "Android 上的 Mobile SSH，展示终端网格、编程代理 Chat、SFTP、Git 差异、会话管理器和已保存的服务器",
    featuresPromoTranscript: "Android 屏幕展示多个 SSH 终端、编程代理 Chat、SFTP 中的本地和远程文件、Git 差异、会话管理器，以及按文件夹保存的服务器。结尾画面提供 Mobile SSH 网站链接。",
    everydayHead: "你的工具，随你到任何地方",
    everydayAlt: "日常生活动画场景，展示在飞机上、公交车上、外出途中、开会时和排队等候时使用 Mobile SSH",
    everydayTranscript: "示意场景先展示飞行途中在手机本地运行 Gemma，随后展示通过 Wi-Fi 和 VPN 访问家中的电脑。其他场景将乘公交车与终端会话、外出途中停留与 tmux 管理器、开会与 Git 差异，以及排队等候与已保存的服务器对应起来。这些是工作流程示意，并非实际连接或模型测试。"
  },
  features: {
    metaTitle: "功能 | Mobile SSH",
    metaDescription:
      "通过 SSH、远程 Git 工具、SFTP、VNC、VPN 客户端和会话管理器连接你的服务器。",
    eyebrow: "功能清单",
    h1: "Mobile SSH 功能",
    intro:
      "通过 SSH、远程 Git 工具、SFTP、VNC、VPN 客户端和会话管理器连接你的服务器。在 Android 上使用 Gemma 4，或在支持的 iPhone 上使用 Apple Intelligence。两款应用也都能连接到你自己 SSH 服务器上的语音服务。",
    groups: [
      {
        title: "平台",
        items: [
          "Android 8.0 或更新版本 — Google Play 的可用版本取决于发布渠道；封闭测试版本需要先加入测试",
          "iPhone 和 iPad 上的 iOS 16 或更高版本——在 TestFlight 上加入公测",
          "当前 Android 和 iOS 共用版本 2 清单及设置备份格式；导入备份不会启用目标平台不支持的功能",
          "此列表以最新应用源码为准；功能可用性因商店和测试版本而异，实验性功能均有标注"
        ]
      },
      {
        title: "连接",
        items: [
          "密码认证与私钥认证",
          "Android 上支持 Ed25519、ECDSA（P-256/384/521）与 RSA 私钥；iOS 上支持 Ed25519 与 ECDSA。两个平台都能打开带口令加密的密钥",
          "保存的服务器配置，包含主机、端口、用户名、凭据、私钥与可选的隧道描述——克隆某个配置即可将其设置复制到新服务器",
          "给服务器起个名称，列表就会显示名称而不是地址——一旦两行看起来会难以区分，地址便会自动回到列表中",
          "可按名称、主机、端口、凭据或任意备用地址搜索已保存的服务器",
          "如果你用两条不同的记录连到了同一台机器，应用会察觉——它会比对主机密钥指纹，并提议把它们合并成一个多地址服务器",
          "搜索优先的添加会话流程：从专用搜索页面选择已保存的服务器，一键连接",
          "每个已保存的服务器可设置多个地址，用于 LAN/VPN 漫游——按顺序尝试，优先使用上次成功的地址，网络变化时自动重连",
          "可在服务器配置中选择的可复用凭据记录",
          "围绕「继续未完成的工作」设计的主界面：当前活动的连接，以及在你的服务器上等待的 tmux 会话——后者取自本地保存的快照，因此没有网络也能列出，每一行都标注了快照的新旧程度。iOS 上「最近」列表已经移进「新建连接」面板，点一下就把内容预先填进表单",
          "端到端的 IPv6 支持：地址字段可填写方括号包裹的字面地址并附带可选端口，端口转发规则中也可使用方括号包裹的 IPv6 目标",
          "成功与失败的登录日志，记录实际连通的地址；失败时还会记录原因",
          "Teleport 代理传输（实验性，Android）：使用用户名、密码和 OTP 登录，或导入 Teleport 配置或身份文件，浏览集群节点，然后通过代理隧道运行终端、SFTP、tmux 与插件",
          "两个平台支持保存 SSH 跳板机，展开有序链最多八跳；每跳使用自己的凭据并检查服务器身份",
          "Android SSH 代理转发按服务器启用，让远程程序请求保存密钥签名，可设每次先批准；私钥留在手机",
          "Android 通过 USB 或 NFC 支持 FIDO2：注册或导入 OpenSSH 安全密钥凭据，再按提示触摸及输入 PIN"
        ]
      },
      {
        title: "直接连接 (Android)",
        items: [
          "设置 → 通用 → 直接连接 — 这些终端默认关闭。启用所需的终端后，从主屏幕打开。离开终端或将应用切到后台会断开连接。",
          "USB 串口和 USB HID 需要手机支持 USB 主机模式。",
          "USB 串口 / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — 选择端口，按设备要求设置波特率、数据位、奇偶校验和停止位。默认值为 115200 8N1。出现提示时允许 USB 访问。",
          "蓝牙串口 (SPP) — 请先在蓝牙设置中与经典蓝牙串口设备配对。",
          "Telnet 以明文传输密码和数据。请仅在可信网络中使用。输入主机和端口（默认 23）。应用不会使用已保存的 SSH 凭据。",
          "设置 → 通用 → USB HID — 在主屏幕上显示 USB HID，以便查看和发送设备报告。USB 安全密钥不受此设置影响。"
        ]
      },
      {
        title: "终端",
        items: [
          "VT100/xterm-256color 风格的终端行为，支持 24-bit 真彩色与斜体——会向 shell 声明 TERM=xterm-256color 与 COLORTERM=truecolor",
          "可选 1,000、5,000、10,000 或 50,000 行回滚记录，默认为 5,000 行。在 Android 上，SSH 和直连终端共用内存上限。空间不足时优先保留最近的行。更改对新窗格生效。",
          "在终端中查找——搜索回滚缓冲区与可见屏幕，并在匹配项之间跳转（Android 与 iOS）",
          "Shell 集成（OSC 133）：在提示符之间逐个跳转、选中某条命令的整段输出——包括 300 行之前那次构建的报错，而不只是最后一条命令——并在长时间运行的命令完成时收到提醒（Android 与 iOS）",
          "通过 Kitty graphics 协议在终端中内嵌显示图像，捏合缩放与重新换行后依然保留，而不会凭空消失（Android 与 iOS）",
          "应用自行绘制方块、盲文和六分格，使 chafa、timg 和 ANSI 字符画在 Android 与 iOS 上准确显示",
          "两个平台的触摸操作可向跟踪鼠标的终端程序发送单击，并可选拖动；iOS 还提供改为放置光标的设置",
          "在 iOS 的 tmux 中滑动，可以滚动请求鼠标输入的全屏程序。在 shell 提示符处滑动则进入 tmux 复制模式。",
          "窗格标题显示该窗格真实的工作目录，来源是向 tmux 查询或 shell 通过 OSC 7 上报（Android / iOS）",
          "由十三个按键组成的扩展按键栏——ESC、TAB、CTRL、方向键、Home、End、PgUp、PgDn 与键盘切换——放不下时换到第二行而不是横向滚动，仍然多出来的按键会收进溢出菜单，因此不会有按键跑到屏幕外",
          "在 Android 和 iOS 上均可自定义这一按键栏：从约 45 个预设（含 F1–F12、Ctrl 组合键与符号）中添加；也可移除、重新排序、隐藏、定义你自己的转义序列按键并恢复默认，全程带实时预览",
          "点按聚焦、可选的「点按显示键盘」设置、复制与全部复制操作",
          "捏合缩放文字大小，并同步调整远程终端尺寸",
          "窗格双击全屏",
          "在 Android 上横屏时，点按服务器名称即可切换会话或并排比较两个会话。打开键盘后，当前终端的显示区域会扩大",
          "长按选择终端文字，然后复制、粘贴、分享或全选。Android 始终在选择工具栏中显示复制和粘贴，不改变窗格大小；窄屏使用图标",
          "OSC 52 剪贴板——将远程 tmux 或 vim 会话中的文本直接复制到手机剪贴板（Android 与 iOS）",
          "两个平台支持硬件键盘与语音听写；iOS 默认开启听写和建议，含自动更正。关闭可使用直接终端输入",
          "Android 和 iOS 上支持外接与 Bluetooth 键盘，包括方向键、功能键以及 Ctrl/Alt 组合键",
          "括号粘贴（bracketed paste），使多行剪贴板内容不会被自动执行",
          "内置的 Nerd Font 可在 Android 和 iOS 上渲染 powerline、starship、devicon 与 Material Design 图标字形，否则系统字体只会将其显示为空白方框",
          "宽 CJK、emoji 与组合字符在 Android 与 iOS 上都能被正确测量和绘制，包括字素簇（grapheme cluster）与零宽连接符（zero-width joiner）",
          "在 Android 和 iOS 上可配置终端字体（系统等宽字体、JetBrains Mono 或 Source Code Pro）与 ANSI 配色方案（Solarized、Gruvbox、Dracula、Nord），并实时应用到已打开的窗格",
          "在设置中或通过双指缩放调整终端字号。在 Android 和近期的 iOS 测试版中，终端配色默认跟随应用主题，Solarized 会在浅色和深色之间切换。关闭主题匹配即可固定配色。",
          "连接速度与停滞标记区分繁忙命令和无响应连接，可选调暗及振动",
          "Android 默认开启慢速连接模式，以减少输入延迟。显示大量输出可能需要更长时间。更改设置后请重新连接",
          "远程通知、命令完成提醒和远程读取剪贴板由设置控制，默认关闭",
          "终端游戏可在 Android 和 iOS 上主动启用方向滑动，将滑动转换为方向键；默认仍为普通滚动",
          "Android 可在“顶部图标”中重排或隐藏工具栏操作，并添加已安装插件的快捷入口。“搜索”和“远程桌面”默认隐藏。在 Android 和近期的 iOS 测试版中，可分别设置全屏时是否自动隐藏工具栏和附加按键。默认隐藏工具栏，保留附加按键。"
        ]
      },
      {
        title: "会话",
        items: [
          "最多八个并发 SSH 会话",
          "活动会话的网格布局",
          "后台与锁屏期间的稳定性：在 Android 上，前台服务让 shell 与智能体在你把应用从最近任务中划掉之后继续运行；在 iOS 上，tmux 自动附加会重新接回你的 shell",
          "Keepalive 与带指数退避的重连尝试——最多十次，而针对你已经离开的那个网络所产生的失败不计入次数上限",
          "切换 Wi-Fi、移动数据或 VPN 时会立刻重新连接，而不是干等已经失效的链路；已处于退避等待中的会话，一旦出现可用网络就会立即重试",
          "Android 和 iOS 通过无回应的保活探测识别停止响应的服务器并重连",
          "主界面的「活动会话」入口；常驻通知列出会话——点按即可打开",
          "两个平台跟踪 tmux 命令并提供重连提示，每台服务器可选自动、不附加、tmux、herdr 或 Zellij；切换 tmux 套接字保留会话身份",
          "智能体通过终端主动上报，因此应用知道是哪个智能体、它正在运行什么工具，以及它是否正卡在你这里——窗格会变为琥珀色，标题显示「claude · needs you」，工具栏角标统计有多少个正在等待",
          "在「智能体」列表中一键回答智能体的提问；回复通过单独的通道送达，绝不会往屏幕上正在显示的内容里打字",
          "代理集成在你的服务器上运行。Android 聊天可安装 Claude Code 或 Codex 生命周期钩子；iOS 在“代理提醒”设置中提供“安装代理钩子”",
          "Eternal Terminal（ET）传输，使会话在网络中断、休眠和 IP 变化后仍能存活，可选择通过 SSH 自动部署 etserver",
          "Tmux 管理器：列出并切换会话、窗口与窗格——附加、重命名、创建、拆分、缩放或结束，支持按名称/日期排序，🔔 标记等待输入的智能体",
          "无需重命名即可为 tmux 会话添加标签。连接到同一个 tmux 套接字时，Android 和 iOS 可以搜索相同的标签。",
          "一个多路复用器按钮打开 tmux、herdr 和 Zellij 管理器；Herdr 支持窗格预览、聚焦及回复，Zellij 支持运行中与已退出会话",
          "搜索已加载的 tmux、herdr 和 Zellij 会话、套接字、窗口/标签页和窗格，匹配结果保留上级层次；不会搜索尚未打开的远程分支",
          "Android tmux 清理会移除已停止服务器遗留的套接字，并忘记文件已不存在的已保存套接字；正在监听的 tmux 服务器所使用的套接字会保留",
          "在 Android 和 iOS 内测版中，新建的 SSH shell 不会收到待发送的按键或粘贴内容。切换中断后，请先刷新会话列表再重试。"
        ]
      },
      {
        title: "文件与隧道",
        items: [
          "本地与远程双窗格 SFTP 浏览器，并带有可滚动、逐条显示每一次传输的传输日志",
          "在 iOS 上点按我的手机选择文件夹，在远程菜单中选择前往文件夹…输入路径。下拉任一窗格即可单独刷新",
          "将上传和下载加入队列，也可把文件分享到 Mobile SSH。Android 使用已打开的终端，重连后可继续上传；iOS 分享扩展上传到最近成功连接的服务器",
          "在 Android 上，如果打开 SFTP 上传通道时超时，应用会在写入数据前重试一次",
          "在手机与远程主机之间递归上传和下载文件夹",
          "远程重命名、删除、创建、编辑、压缩为 .tar.gz、权限（chmod/chown）与详情等操作",
          "两个平台都可以用其他应用打开已下载的文件——在 iOS 上，下载内容还会出现在「文件」应用的「我的 iPhone」下",
          "两个平台按主机和 tmux 会话记忆远程目录；iOS 还可记住通过“文件”选择的外部本地文件夹",
          "按名称或日期排序并按主机持久化，还可快速跳回最近访问过的远程路径",
          "文件大小以二进制单位显示，与隔壁标签页终端里 ls -h 的输出保持一致",
          "随服务器配置保存的本地端口转发，连接时自动建立",
          "整个应用与文件浏览器都跟随系统的浅色或深色主题——在 Android 和 iOS 上均可选择「跟随系统」、「浅色」或「深色」",
          "在 Android 和 iOS 的活动会话中添加、编辑或移除本地端口转发；更改在重新连接后保留，不会改写已保存的服务器配置",
          "iOS 附件上传会在确定最终文件名或插入路径前验证传输完成情况和文件大小，并保留已有文件",
          "Android 传输失败后提供继续、重试、重新开始和全部重试，并在续传前检查已有的部分数据。下拉文件列表即可刷新",
          "Android 终端上传会在顶部显示进度、速度、等待或停滞状态及停止操作；分享文件会复用已打开的终端窗口"
        ]
      },
      {
        title: "本地化",
        items: [
          "两个平台都有二十种语言：阿拉伯语、埃及阿拉伯语、孟加拉语、简繁中文、英语、法语、德语、印地语、印度尼西亚语、日语、马拉地语、尼日利亚皮钦语、葡萄牙语、俄语、西班牙语、泰米尔语、泰卢固语、土耳其语和乌尔都语",
          "默认跟随系统语言；如果你希望应用使用与手机不同的语言，「设置」中也提供了语言选择器"
        ]
      },
      {
        title: "密钥与备份",
        items: [
          "在设备上生成新的 Ed25519 或 ECDSA 密钥（Android 上还支持 RSA），可选口令",
          "Android 和 iOS 均可导入最大 64 KiB 的私钥文件。在 iOS 上选择更大的文件时，原密钥保持不变",
          "复制、分享或保存生成的公钥，以添加到服务器的 authorized_keys",
          "两个平台的完整备份均包含服务器、凭据、应用设置、语言、多路复用器排序和 VPN 配置；Android 重新导出备份时不会保留受管理的 iOS VPN 配置",
          "可只导出所选项目或清单；完整备份有预览及合并／替换选择，并可用密码加密",
          "未加密备份含密码和私钥。SSH 主机信任、活动会话、系统权限和本地文件夹授权不可移植；安全密钥凭据仍需实体密钥"
        ]
      },
      {
        title: "安全",
        items: [
          "安全屏幕：在 Android 上，阻止截图与屏幕录制，并在最近任务缩略图中隐藏应用；在 iOS 上，遮盖应用切换器的预览并阻止屏幕录制与镜像（iOS 上无法阻止手动截图）——在密码、密钥或令牌显示在屏幕上时可选择开启的设置",
          "已保存服务器、凭据和密钥存储在设备，无需云账户或同步；存储保护及其限制请参阅隐私页面",
          "Android 和 iOS 上的可选使用分析均须获得明确同意；关闭分析不影响任何功能，事件不包含服务器、凭据、命令或文件内容",
          "SSH 主机身份会在身份验证之前进行检查。两个平台默认自动信任新的原始主机密钥，也可设置为必须批准；已变更的密钥会被拒绝",
          "两个平台均可导入限定作用范围的 OpenSSH 主机证书颁发机构和主机密钥吊销记录。iOS 支持 Ed25519/ECDSA 主机证书，也可指定证书主机名以通过 IP 连接。SSH 信任记录仅保存在各自设备上，不包含在备份中"
        ]
      },
      {
        title: "插件",
        items: [
          "浏览、搜索、安装并运行目录中的插件。原始目录提供较新的兼容版本时，Android 显示“更新至”，并保留插件设置和数据",
          "iOS 会在安装或更新插件前检查兼容性。iOS 上的 VPN Setup 无法创建云服务器",
          "在 Android 上搜索插件时，每个关键词都须匹配名称、描述、类别或短 ID 中的内容。也可输入完整 ID 进行精确匹配",
          "插件从公开目录按需下载，经 SHA-256 校验后存入应用私有存储",
          "插件必须声明自己需要什么——SSH 命令、隧道、存储——应用会拒绝一切它没有申请过的能力",
          "服务器变更执行前需审查并批准。Android 向导显示带标签的审查区块，也可查看原始详情；工作流支持暂停和继续",
          "可配置自定义或私有的目录源，也可以从你自己服务器上的某个文件夹安装",
          "Android 插件更新不会降级版本，新增权限需先询问；未完成的工作流继续使用启动它的插件版本",
          "兼容 Android 版本上的 VPN Setup 可创建云 VM 或使用现有公网 Ubuntu 服务器，安装 wg-easy 并导入客户端。云凭据通过受保护的原生表单填写；设置变更需批准"
        ]
      },
      {
        title: "远程桌面",
        items: [
          "两个平台通过 SSH 隧道使用 VNC 桌面，无需向公网暴露 VNC 端口",
          "触摸指针、硬件与软键盘输入、剪贴板交换和桌面响铃",
          "VNC 服务器支持时选择屏幕预设或自定义尺寸；不支持的调整请求会报告",
          "iOS 支持使用 Mac 屏幕共享账户进行身份验证，桌面凭据与 SSH 凭据分开保存，并使用已保存的附加按键布局",
          "Android 根据设备内存提供可选的 VNC 分辨率。隐藏桌面会释放显示缓冲区，返回时会重新创建"
        ]
      },
      {
        title: "VPN 与代理客户端",
        items: [
          "在 Android 和 iOS 主屏幕上管理 SSH VPN、SOCKS5 代理、WireGuard、Shadowsocks 和 OpenVPN 配置",
          "SSH VPN 通过已保存的 SSH 服务器传输 TCP 和 DNS，并支持域名路由；分配给 SSH 的其他 UDP 流量会被阻止。WireGuard 和 OpenVPN 使用各自的路由配置",
          "SOCKS5 为配置为使用本地代理的应用提供服务。Android 可将其与另一个 VPN 同时运行；iOS 上 Mobile SSH 进入后台时代理会停止",
          "导入 WireGuard .conf、支持的 Shadowsocks ss://，或内含已验证服务器证书的自包含 OpenVPN .ovpn",
          "Android 支持选择应用；iOS 的按应用 VPN 需要设备管理。Android 的应用选择无法直接用于选择 iOS 应用",
          "在 Android 上切换配置，或使用 Mobile SSH VPN 快捷设置图块停止或启动记住的 VPN 配置；该图块不适用于 SOCKS 代理",
          "Android 同一时间只允许运行一个设备 VPN；iOS 同一时间只允许运行一个 Mobile SSH VPN 或代理。这些客户端不保证始终在线或锁定保护；Tailscale 使用其独立应用"
        ]
      },
      {
        title: "远程 Git 工具",
        items: [
          "在 Android 和 iOS 上，使用当前仓库在独立 SSH 终端中打开 lazygit；iOS 也可手动指定路径。服务器须已安装 Git 和 lazygit",
          "使用受支持的 lazygit 版本时，可选的 delta 差异视图会跟随终端配色；原始 shell 保持打开",
          "Android 还可打开单独安装的 Git 插件，查看差异和历史、暂存整个文件、提交、获取、快进拉取和推送；仓库始终保留在服务器上"
        ]
      },
      {
        title: "应用内浏览器",
        items: [
          "在 Android 和 iOS 的 Mobile SSH 内打开转发的 HTTP 或 HTTPS 服务；HTTPS 仍须使用有效证书",
          "Android 的“应用内浏览器”默认关闭，可在“设置 → 通用”中启用。它提供终端链接操作、页面搜索、书签、历史记录、桌面模式和各网站的浏览器偏好设置"
        ]
      },
      {
        title: "语音助手（实验性，Android）",
        items: [
          "默认关闭；在设置中启用。Gemma 4 可以直接在手机上运行：从 Hugging Face 下载一次模型，语音就留在设备上，无需语音服务器",
          "询问服务器或屏幕上的内容，打开服务器和会话，收听编程代理的回复，或向它口述提示词；除一小份只读检查清单外，命令都需要你同意",
          "无需打开终端即可与 Gemma 交谈。连接后，可按部分名称查找 tmux 会话或套接字，也可以让 Gemma 朗读屏幕内容，期间不会向终端输入任何内容",
          "朗读回复时，停止、继续、重复和跳过按钮仅在相应操作可用时显示",
          "也可以在你自己的 Linux SSH 服务器上运行语音服务，通过消息或实时对话使用服务器助手、Codex 或 Claude；向终端输入或更改多路复用器需要另行启用",
          "Gemma 需要受支持的 64 位手机，并单独下载约 2.6–3.7 GB 的模型。按流量计费的下载需确认；通过 Wi-Fi 开始的下载在切换到计费网络后会暂停",
          "可从语音页面、通知或耳机播放键继续暂停的对话。因其他应用占用音频而暂停的对话，会在该音频结束后恢复",
          "让 Gemma 朗读草稿、说出当前 tmux 套接字的名称，也可以在不切换会话的情况下朗读另一会话的输出",
          "如果语音助手暂未发送回车键，请在一分钟内点按“检查并发送”。助手核对智能体、终端和草稿后只发送回车键，无需重新输入文字",
          "Gemma 闲置五分钟后会释放模型占用的内存，Android 需要内存时缩短为一分钟。下次请求时会自动重新加载模型"
        ]
      },
      {
        "title": "编程代理聊天（Android）",
        "items": [
          "为服务器上已经运行的 Claude Code 或 Codex 对话打开聊天；可跟随当前 tmux 窗格，或按标题搜索并选择对话",
          "格式化回复支持可复制代码、表格、任务列表和链接。你的提示词会高亮显示，并可跳转到上一条或下一条",
          "拖动滚动条或点按标记可返回之前的提示词。可以选择并复制表格中的文字",
          "聊天和终端输入共享草稿。安装提供的代理钩子后，可发送提示词并附加文件；仍可能需要在代理提供方确认信任或重新加载",
          "聊天会在服务器上安装一个小型辅助程序，需要 Python 3.8 或更新版本。它不会启动或重启编程代理",
          "智能体工作或等待批准时，每个窗格可将最多 16 条提示词加入队列。聊天功能会按顺序将它们发到原来的对话",
          "切换对话或断开连接会暂停发送。恢复前请检查对话，从队列中移除送达状态不明的提示词。关闭窗格或停止应用会清空队列",
          "打开聊天或语音助手后，键盘延迟送达的修改不会再传入终端"
        ]
      },
      {
        "title": "提示词模板（实验性，Android）",
        "items": [
          "默认关闭：在“设置 → 通用 → 提示词模板”中启用，再从首页或已保存服务器的菜单打开“提示词”",
          "保存提示词、服务器、项目文件夹、Claude Code 或 Codex 和时区；可按每天、工作日、指定日期或每 1–12 小时运行",
          "任务以只读方式运行，服务器需有 Python 3.8 或更新版本、cron 和已登录的代理。应用会安装辅助程序并添加一条 crontab 记录",
          "通过 SSH 同步模板和结果，查看输出及状态，或选择立即运行、暂停、从服务器移除。已下载的 Gemma 模型可起草或修改提示词",
          "模板在手机上加密保存，不纳入备份。关闭功能不会停止服务器上的计划；请先从服务器移除计划"
        ]
      },
      {
        title: "语音助手 (iOS)",
        items: [
          "SSH 语音服务 · 使用此终端所在服务器上的 Mobile SSH 语音服务。获得授权后，助手可以读取当前终端，但在此版本中无法输入命令或切换服务器。",
          "在此设备上 · 在 iOS 26 或更高版本上下载模型后，Apple Intelligence 可用支持的语言在本机回答。可随时停止生成，追问时最多参考六轮完整对话。",
          "询问离线助手 · Siri 可打开助手。单独的离线提问操作无法访问终端。Siri 可能在线处理你的语音。",
          "TestFlight 内测版 · 显示终端输出 → 朗读。无需语言模型或语音服务器，即可阅读或选取屏幕上最新的文字。重新连接后，请重新打开助手。"
        ]
      }
    ],
    security:
      "安全提示：当前应用将保存的服务器与凭据记录存储在设备本地（iOS 上的机密保存在系统 Keychain 中），不提供云同步。请使用强锁屏保护设备，避免在共享设备上保存凭据。"
  },
  compare: {
    metaTitle: "移动 SSH 客户端对比 | Mobile SSH",
    metaDescription:
      "对比 Mobile SSH、Termius、ConnectBot、ServerBox、Blink Shell 和 Termux，了解手机上的串口终端和编程智能体。",
    eyebrow: "移动端 SSH 选择",
    h1: "移动 SSH 客户端对比",
    intro:
      "Android 上的 ConnectBot 和 iOS 上的 Blink Shell 都支持 SSH 和 Mosh。ServerBox 可监控服务器，Termius 方便团队共享主机配置，Termux 则能在 Android 上运行 Linux 工具。看看这些应用与 Mobile SSH 有哪些区别。",
    need: "需求",
    compareWith: "选择要与 Mobile SSH 对比的应用",
    allApps: "全部应用",
    rows: [
      {
        need: "主要定位",
        mobileSsh: "Android 和 iOS 均支持 SSH、SFTP、VNC 和 tmux。Android 还提供编程智能体聊天和串口控制台。",
        termux: "带 APT 包管理的 Android 终端模拟器与 Linux 环境。",
        termius: "手机和电脑均可使用 SSH、SFTP、Mosh 和 Telnet。使用 Mosh 需要服务器支持。",
        connectbot: "适用于 Android 的开源 SSH 和 Mosh 客户端。",
        serverbox: "提供 SSH 和 Mosh 终端的服务器监控工具。",
        blink: "在 iPhone 和 iPad 上使用 SSH、Mosh 和本地 Unix 工具。"
      },
      {
        need: "配置方式",
        mobileSsh: "保存服务器和凭据，可选跳板机；认证前检查服务器身份再连接。",
        termux: "安装 OpenSSH 等软件包，配置 shell 工具，并在类 Linux 命令行中工作。",
        termius: "Starter 可将连接信息免费保存在本地保险库中。Pro 增加了跨设备同步功能，Team 还提供共享保险库。",
        connectbot: "保存主机并验证主机密钥。",
        serverbox: "通过 SSH 添加服务器，或使用 ServerBox Monitor。",
        blink: "保存主机，或直接运行 ssh 命令。"
      },
      {
        need: "移动端终端控制",
        mobileSsh: "双指缩放或使用外接键盘。Android 和近期的 iOS 测试版支持在全屏时分别隐藏工具栏和附加按键。",
        termux: "强大的终端环境；终端行为取决于已安装的工具与配置。",
        termius: "移动键盘扩展、手势、标签页、自动补全、片段与打磨过的终端 UX。",
        connectbot: "让 Ctrl、Esc 和方向键常驻屏幕。",
        serverbox: "双击修饰键即可锁定。可调整终端回滚行数上限。",
        blink: "重新映射按键，自定义快捷键。"
      },
      {
        need: "文件传输",
        mobileSsh: "两个平台有双窗格 SFTP、tmux 文件夹历史、远程分享及接收分享文件；iOS 可记住外部 Files 文件夹。",
        termux: "使用 scp、sftp、rsync 等命令行工具或已安装的文件工具。",
        termius: "内置 SFTP 以及主机/密钥管理功能。",
        connectbot: "通过 SSH 使用 ZMODEM 收发文件。",
        serverbox: "粘贴图片即可上传并插入文件路径，也可以通过 SFTP 浏览文件。",
        blink: "在“文件”应用中使用 SFTP，或运行 scp 命令。"
      },
      {
        need: "多会话工作",
        mobileSsh: "最多八个窗格。Android 横屏时可并排比较会话。SSH 重连时，Android 和 iOS 内测版会丢弃尚未发送的按键输入。",
        termux: "在 Termux 内或远程 shell 中使用 tmux 等终端复用器。",
        termius: "根据平台与套餐提供标签页与分屏样式的工作流。",
        connectbot: "在已打开的终端之间切换。",
        serverbox: "分屏操作，可同时向多个窗格输入。",
        blink: "在 iPad 上使用标签页和多个窗口。"
      },
      {
        need: "数据模型",
        mobileSsh: "配置和凭据保存在设备上。两款应用都能备份设置和 VPN 配置。SSH 主机信任记录仅保留在本机。",
        termux: "Termux 应用环境内的类 Linux 文件系统与包。",
        termius: "用于主机、密钥、片段、转发规则、known hosts 与团队共享的加密保险库。",
        connectbot: "本地保存的主机设置可纳入 Android 备份。",
        serverbox: "支持加密备份，可通过 WebDAV 或 iCloud 同步。",
        blink: "可选择通过 iCloud 同步已保存的主机。"
      },
      {
        need: "最佳场景",
        mobileSsh: "想要一款 Android 或 iOS 上的简单应用，用来连接服务器、传输文件并保持会话存活。",
        termux: "想要在 Android 上拥有完整的命令行环境，并乐于自行安装与配置软件包。",
        termius: "想要跨设备同步、精致的生产力功能、保险库与协作。",
        connectbot: "在 Android 上快速检查服务器、建立 SSH 隧道。",
        serverbox: "监控资源用量并管理容器。",
        blink: "在 iPad 上用外接键盘编程。"
      }
    ],
    cards: [
      {
        title: "何时选择 Mobile SSH",
        body: "你希望直接从手机或平板（Android 或 iOS）进行 SSH 访问，而不必搭建完整的 Linux 环境或采用云端同步的账户模型。尤其适合保存服务器、SFTP、tmux 会话以及快速的本地隧道工作流。"
      },
      {
        title: "何时选择 Termux",
        body: "你需要在 Android 设备上直接获得包管理、shell、编译器、脚本、rsync、curl、Git、Python、Node.js 等类 Linux 工具。"
      },
      {
        title: "何时选择 Termius",
        body: "你需要一款商业化的跨平台 SSH 工作空间，具备加密保险库同步、团队共享、密钥串管理、片段以及在多设备上一致的应用体验。"
      }
    ],
    alternativesHeading: "哪款终端适合你的工作？",
    hardwareHeading: "Android 串口终端",
    alternatives: {
      connectbot: "在 Android 上切换网络时，ConnectBot 可用 Mosh 保持会话，Mobile SSH 则提供 Eternal Terminal。两者都需要在服务器上安装相应的软件。",
      serverbox: "ServerBox 集成了服务器监控、Docker 和 tmux 窗格控制。使用同一个 tmux 套接字时，Mobile SSH 的 Android 版和近期的 iOS 测试版可以共享和搜索会话标签。",
      blink: "Blink Shell 可将 SFTP 位置同步到 iPhone 和 iPad 上的“文件”应用。在近期的 Mobile SSH 测试版中，下拉任一 SFTP 窗格即可单独刷新该侧。",
      serialUsb: "使用 USB 连接微控制器时，Serial USB Terminal 提供逐行收发数据的控制台。Android 版 Mobile SSH 也支持 USB/UART，可设置波特率、奇偶校验和停止位。",
      serialBluetooth: "Mobile SSH 可在 Android 上连接已配对的经典蓝牙 SPP 设备。如需通过 BLE 使用 UART，请查看 Serial Bluetooth Terminal 是否支持你的适配器。"
    },
    sources: "资料来源",
    yes: "是",
    no: "否",
    featureHeading: "功能逐项对比",
    featureRows: [
      { category: "连接", feature: "在 Android 和 iOS 上运行",       mobile: "yes",    termux: "仅 Android",   termius: "yes", connectbot: "仅 Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "连接", feature: "保存的服务器配置",               mobile: "yes",    termux: "通过 ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "连接", feature: "搜索已保存的服务器",             mobile: "yes",    termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "文档未说明" },
      { category: "连接", feature: "服务器文件夹/分组",              mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文档未说明", serverbox: "标签", blink: "文档未说明" },
      { category: "连接", feature: "搜索优先的添加会话选择器",       mobile: "Android", termux: "no",          termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "连接", feature: "每个服务器多个地址（LAN/VPN 漫游）", mobile: "yes", termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "连接", feature: "可复用凭据记录",                  mobile: "yes",    termux: "no",           termius: "yes", connectbot: "SSH 密钥", serverbox: "yes", blink: "SSH 密钥" },
      { category: "连接", feature: "主界面列出可继续的内容",          mobile: "yes",    termux: "no",           termius: "部分", connectbot: "部分", serverbox: "工作区", blink: "文档未说明" },
      { category: "连接", feature: "离线的 tmux 会话列表（无需连接）", mobile: "yes",   termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "显示服务器名称而非地址",          mobile: "yes",    termux: "通过 ssh config",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "连接", feature: "登录日志",                        mobile: "yes",    termux: "no",           termius: "Pro", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "连接", feature: "Teleport 代理传输（实验性）",      mobile: "Android", termux: "no",          termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "IPv6 主机与转发目标",             mobile: "yes",    termux: "yes",          termius: "部分", connectbot: "部分", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "串口终端", mobile: "Android · USB/UART", termux: "termux-usb + 额外工具", termius: "Android", connectbot: "文档未说明", serverbox: "Proxmox VE / libvirt", blink: "文档未说明" },
      { category: "连接", feature: "Bluetooth Classic 串口（已配对设备，SPP）", mobile: "Android", termux: "文档未说明", termius: "文档未说明", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "Telnet（未加密）", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "以十六进制显示 USB HID 报告", mobile: "Android", termux: "termux-usb + 额外工具", termius: "文档未说明", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "连接", feature: "慢速网络选项", mobile: "慢速连接模式（Android 默认开启）", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "终端", feature: "SSH 终端",                        mobile: "yes",    termux: "通过 OpenSSH",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "终端", feature: "xterm-256color 仿真",             mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "终端", feature: "可配置回滚缓冲区（1 千–5 万行）", mobile: "可配置 · Android 上各终端共用内存限额",    termux: "可配置",       termius: "部分", connectbot: "可配置", serverbox: "可配置", blink: "文档未说明" },
      { category: "终端", feature: "朗读终端输出", mobile: "Gemma (Android) · iOS 内测版", termux: "termux-tts-speak", termius: "文档未说明", connectbot: "文档未说明", serverbox: "屏幕阅读器", blink: "文档未说明" },
      { category: "终端", feature: "终端内搜索（回滚缓冲区）",        mobile: "yes",    termux: "no",           termius: "no", connectbot: "部分", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "终端", feature: "扩展按键栏（ESC/TAB/CTRL/…）",   mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "终端", feature: "捏合缩放文字大小",                mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "文档未说明", blink: "yes" },
      { category: "终端", feature: "双击窗格全屏",                    mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "部分", blink: "文档未说明" },
      { category: "终端", feature: "终端输出中的可点击 URL",          mobile: "yes",    termux: "部分",         termius: "yes", connectbot: "yes", serverbox: "文档未说明", blink: "部分" },
      { category: "终端", feature: "文本选择：复制/分享/全选",        mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "部分", serverbox: "部分", blink: "部分" },
      { category: "终端", feature: "硬件 / Bluetooth 键盘支持",       mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "终端", feature: "Shell 集成（OSC 133）",            mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "终端", feature: "内嵌图像（Kitty graphics）",       mobile: "yes",    termux: "no",           termius: "no", connectbot: "yes", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "终端", feature: "应用自绘马赛克字形（chafa、ANSI 字符画）", mobile: "yes", termux: "取决于字体", termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "终端", feature: "鼠标模式 TUI 中轻点即点击",       mobile: "yes", termux: "yes",         termius: "no", connectbot: "部分", serverbox: "文档未说明", blink: "部分" },
      { category: "终端", feature: "Nerd Font / powerline 字形渲染",   mobile: "yes",     termux: "可配置",      termius: "部分", connectbot: "可配置", serverbox: "可配置", blink: "可配置" },
      { category: "会话", feature: "多个并发 SSH 会话",               mobile: "最多 8 个", termux: "yes",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "会话", feature: "网格窗格布局",                    mobile: "yes",    termux: "通过 tmux",    termius: "标签页和分屏", connectbot: "文档未说明", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "会话", feature: "tmux 友好滚动",                   mobile: "yes",    termux: "yes",          termius: "no", connectbot: "文档未说明", serverbox: "部分", blink: "tmux (mouse on)" },
      { category: "会话", feature: "重连时的 tmux 重新附加提示",     mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "自动附加", blink: "tmux attach" },
      { category: "会话", feature: "智能体提醒（Claude Code / Codex）", mobile: "yes", termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "OSC 7501", blink: "文档未说明" },
      { category: "会话", feature: "在 Chat 中为 Claude Code 或 Codex 排队发送后续消息", mobile: "Android · 每个窗格 16 条", termux: "文档未说明", termius: "文档未说明", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "会话", feature: "带会话列表的常驻通知",            mobile: "Android", termux: "部分",        termius: "no", connectbot: "Android", serverbox: "Android", blink: "文档未说明" },
      { category: "会话", feature: "前台服务与唤醒锁",                mobile: "Android", termux: "yes",         termius: "部分", connectbot: "Android", serverbox: "Android", blink: "文档未说明" },
      { category: "会话", feature: "带退避的自动重连",                mobile: "yes",    termux: "通过 autossh", termius: "yes", connectbot: "自动重连", serverbox: "自动重连", blink: "文档未说明" },
      { category: "文件", feature: "内置 SFTP 文件传输界面",          mobile: "yes",    termux: "no",           termius: "yes", connectbot: "Z-Modem（无 SFTP）", serverbox: "yes", blink: "Files.app" },
      { category: "文件", feature: "本地+远程双窗格浏览器",           mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文档未说明", serverbox: "部分", blink: "文档未说明" },
      { category: "文件", feature: "上传/下载队列",                   mobile: "yes",    termux: "no",           termius: "yes", connectbot: "文档未说明", serverbox: "部分", blink: "Files.app" },
      { category: "文件", feature: "远程重命名/删除/创建",            mobile: "yes",    termux: "sftp",           termius: "yes", connectbot: "通过 CLI", serverbox: "yes", blink: "Files.app" },
      { category: "文件", feature: "远程文件权限查看",                mobile: "yes",    termux: "sftp (ls -l)",           termius: "文档未说明", connectbot: "通过 CLI", serverbox: "yes", blink: "通过 CLI" },
      { category: "文件", feature: "按名称或日期排序（按主机保存）",  mobile: "yes",    termux: "no",           termius: "部分", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "隧道", feature: "本地端口转发",                    mobile: "yes",    termux: "通过 CLI",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "隧道", feature: "随服务器配置保存的隧道",          mobile: "yes",    termux: "通过 ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "隧道", feature: "运行时添加/移除隧道",             mobile: "yes",     termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "文档未说明", blink: "ControlMaster" },
      { category: "密钥", feature: "密码认证",                        mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "密钥", feature: "私钥认证",                        mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "密钥", feature: "设备上生成密钥",                  mobile: "yes",    termux: "通过 ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "密钥", feature: "分享/保存生成的公钥",             mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "文档未说明", blink: "ssh-copy-id" },
      { category: "备份", feature: "导出/导入服务器备份",             mobile: "yes",    termux: "通过 termux-backup", termius: "Pro 云端保险库", connectbot: "JSON", serverbox: "yes", blink: "iCloud (可选同步)" },
      { category: "备份", feature: "加密本地备份文件",                mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "备份", feature: "无需账户",                        mobile: "yes",    termux: "yes",          termius: "部分", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "隐私与费用", feature: "免费使用 SSH、SFTP 和本地端口转发",             mobile: "yes",    termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + 隧道", serverbox: "yes", blink: "免费试用" },
      { category: "隐私与费用", feature: "无广告",                    mobile: "yes",    termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "文档未说明" },
      { category: "隐私与费用", feature: "分析数据退出选项",          mobile: "yes", termux: "无分析",      termius: "部分", connectbot: "GitHub · 无分析", serverbox: "yes", blink: "文档未说明" },
      { category: "隐私与费用", feature: "仅本地数据（无云同步）",    mobile: "yes",    termux: "yes",          termius: "Starter", connectbot: "备份 (Android)", serverbox: "可选同步", blink: "可选同步" },
      { category: "隐私与费用", feature: "安全屏幕（阻止屏幕捕获）",  mobile: "Android · iOS (录屏和镜像)",     termux: "no",          termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "会话", feature: "Eternal Terminal（抗断线会话）",  mobile: "yes",    termux: "通过 CLI",      termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "会话", feature: "通过 SSH 自动安装 etserver",      mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "会话", feature: "tmux 会话管理器",                 mobile: "yes",    termux: "通过 CLI",      termius: "no", connectbot: "通过 CLI", serverbox: "yes", blink: "通过 CLI" },
      { category: "会话", feature: "按标签搜索 tmux 会话", mobile: "Android · iOS (TestFlight)", termux: "文档未说明", termius: "文档未说明", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "会话", feature: "herdr 与 Zellij 会话管理器",      mobile: "yes"    , termux: "通过 CLI",     termius: "no", connectbot: "通过 CLI", serverbox: "通过 CLI", blink: "通过 CLI" },
      { category: "会话", feature: "一键回复被阻塞的智能体",          mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "文档未说明", blink: "文档未说明" },
      { category: "插件", feature: "插件支持",                        mobile: "yes",    termux: "通过软件包",    termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" },
      { category: "插件", feature: "按需安装的插件目录",              mobile: "yes",    termux: "no",           termius: "no", connectbot: "文档未说明", serverbox: "yes", blink: "文档未说明" }
    ],
    agentAppsHeading: "Mobile SSH 与 AI 编码智能体应用对比",
    agentAppsIntro:
      "Mobile SSH 通过 SSH 直连服务器。Android 和 iOS 使用同一台服务器和同一个套接字时，可共享 tmux 会话标签。在 Android 聊天界面，Claude Code 或 Codex 正在工作或等待批准时，你可以将后续消息加入队列。消息会按顺序发到原来的对话。切换对话或断开连接时，队列会暂停。",
    agentAppsRows: [
      { feature: "与智能体聊天或实时查看对话记录", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "智能体忙碌时将后续消息加入队列", mobile: "Android · 每个窗格 16 条", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "文档未说明", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "支持多种编程智能体", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "仅 Codex", claude: "仅 Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "支持的提供商", paseo: "支持的提供商 + ACP" },
      { feature: "在你自己的机器上运行（而非厂商云端）", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "直连 SSH——无云端中继", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "仅限桌面端", paseo: "仅限桌面端或 CLI" },
      { feature: "通用 SSH 终端（运行任意命令）", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "已配对电脑的终端", t3code: "已配对主机的终端", paseo: "通过守护进程使用终端" },
      { feature: "SFTP 文件传输", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "文档未说明", happy: "no", moshi: "文档说法不一致", orca: "仅桌面端", t3code: "文档未说明", paseo: "文档未说明" },
      { feature: "本地端口转发", mobile: "yes", cursor: "文档未说明", copilot: "文档未说明", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "开发预览（Pro）", orca: "仅桌面端", t3code: "仅限桌面端", paseo: "HTTP 服务预览" },
      { feature: "tmux 会话管理器", mobile: "yes", cursor: "文档未说明", copilot: "文档未说明", chatgpt: "no", claude: "no", onepilot: "文档未说明", happy: "no", moshi: "Pro", orca: "文档未说明", t3code: "文档未说明", paseo: "文档未说明" },
      { feature: "支持你自行安装的智能体", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "代理提醒（已连接的代理需要输入时）", mobile: "yes", cursor: "yes", copilot: "文档未说明", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "T3 Connect 账户", paseo: "yes" },
      { feature: "一键批准/拒绝智能体提示", mobile: "yes", cursor: "允许一次（TUI）", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "试用后需 Pro", orca: "支持的智能体", t3code: "yes", paseo: "支持的智能体" },
      { feature: "无需服务器或 SSH 配置", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "需与电脑配对", moshi: "no", orca: "需与电脑配对", t3code: "服务器 + 配对", paseo: "守护进程 + 配对" },
      { feature: "Android 和 iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "仅 iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "无需账户", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale；Relay 需要账户", t3code: "LAN/Tailscale；T3 Connect 需要账户", paseo: "yes" },
      { feature: "无 Pro 付费墙（所有功能免费）", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "免费套餐", claude: "no", onepilot: "no", happy: "免费套餐", moshi: "no", orca: "yes", t3code: "免费套餐", paseo: "yes" },
      { feature: "开源", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "聊天功能要求服务器安装 Python 3.8 或更高版本。发送消息或文件还需要安装智能体钩子。Happy、Orca、T3 Code 和 Paseo 需要连接配套软件。通过 ChatGPT（Codex Remote）和 Claude（Remote Control），你可以分别控制它们在你电脑上运行的智能体。",
    agentAppsSourcesNote: "Grok Build（Cursor）需要包含 Cloud Agents 的套餐。Remote Control 可以在你的电脑上运行工具。GitHub Mobile 可以批准来自本地 Copilot CLI 会话的请求。在组织策略允许的情况下，Copilot 付费套餐支持云端任务、自托管的 GitHub Actions 运行器以及预览版的 Claude 和 Codex。Moshi 在 Google Play 上列出了 SFTP，文档则介绍了如何通过 SCP 上传文件。智能体提供商可能另行收费。核查日期为 2026 年 12 月 31 日。",
  },
  privacy: {
    metaTitle: "隐私政策 | Mobile SSH",
    metaDescription:
      "Mobile SSH 如何在 Android 与 iOS 处理保存数据、服务器身份、备份、SSH 和 VPN 流量、文件、语音、提示词模板、分析与权限。",
    eyebrow: "隐私",
    h1: "隐私政策",
    intro:
      "Mobile SSH 把配置保存在设备，连接你选择的服务器和服务，无需账户或云同步。Android 和 iOS 的可选 VPN 客户端还通过配置的服务器传送选定设备流量。在 Android 上，实验性语音助手可以在你的手机上运行语音模型，实验性提示词模板可以在你自己的服务器上定时运行；两者在你开启之前都保持关闭。",
    sections: [
      {
        heading: "存储在你设备上的信息",
        body: "保存的数据包括服务器配置、凭据、私钥、主机身份、跳板机、隧道规则、会话快照、登录历史、文件路径、文件夹授权和应用设置。Android 和 iOS 另存 VPN／代理配置及机密。iOS 使用 Keychain 保存机密。Android 使用 Keystore 支持的密钥加密清单，但加密不可用时可能以明文保存；WireGuard、Shadowsocks 和 OpenVPN 配置存储则必须加密。Android 云备份已关闭，可选调试日志保存在本地。Android 还会保存提示词模板和草稿（加密）、编程代理聊天的近期页面和提示词运行结果（最多保留 30 天，不纳入备份）、应用内浏览器的书签和历史记录、你让 VPN 设置记住的云凭据（经 Keystore 加密，绝不交给插件），以及你下载的语音模型。"
      },
      {
        heading: "通过网络发送的信息",
        body: "SSH 认证先检查身份，再发送至配置的服务器和跳板机。终端、SFTP、VNC 和转发流量发送至所选端点；插件目录及下载访问各自来源。Android 和 iOS VPN／代理可按路由把其他应用流量及 DNS 传至你的 SSH、WireGuard、Shadowsocks 或 OpenVPN 服务器。这些流量不发送至 Mobile SSH 分析或云存储。当你为设备端语音模型点按“下载”时，应用会从 Hugging Face 获取文件；Hugging Face 收到的只是普通下载请求，不包含你的语音、服务器或凭据。使用可选的 VPN 设置插件时，应用会用你输入的云凭据，从手机直接向你选择的云服务商发送创建、检查或删除服务器的请求。"
      },
      { heading: "直接连接 (Android)", body: "Telnet 以明文传输密码和数据。请仅在可信网络中使用。应用不会使用已保存的 SSH 凭据。" },
      { heading: "Android 语音助手（实验性）", body: "语音助手是实验性功能，默认关闭；在你于设置中启用之前，它不会做任何事。麦克风只在你发起的对话进行中、你按住麦克风按钮时或你录制声音档案时录音；对话可以收听期间，Android 会显示通知。在这台手机上使用 Gemma 时，语音在设备上识别并作答：音频和转写文本不会发送给 Mobile SSH、语音服务器或 Google。Gemma 提出的命令只会在对话所控制的服务器上运行，并且只在你确认之后运行，一小份只读检查清单除外。你为 Claude Code 或 Codex 口述的提示词，只有在你确认或点按“发送”之后，才会输入到你服务器上的该代理；之后代理会像对待在其终端中输入的提示词一样处理它，并以你的账户发送给其服务商。回复由手机上安装的文字转语音声音朗读；如果缺少某个声音，应用可以请手机的语音引擎下载。使用你自己运行的语音服务器时，音频、转写文本和回复会传到该服务器：如果是应用在你某台已保存服务器上设置的，就通过你的 SSH 连接；如果是你输入的自定义语音服务器地址，就通过加密连接（wss）。该服务器可能按照相应条款把它们发送给你在那里配置的语音或 AI 服务商。如果你使用 ElevenLabs 语音，手机会用 ElevenLabs 插件中保存的 API 密钥向 ElevenLabs 获取一次性令牌，并只把该令牌交给你的语音服务器，由服务器把回复文本发送给 ElevenLabs 朗读。Android 语音识别和键盘语音输入由手机的语音服务提供方处理，可能会使用在线服务。用于声音匹配的声音档案只发送到你的语音服务器并保存在那里。语音音频绝不会发送到分析服务；只有在你另外开启时，调试录制才会包含它。" },
      { heading: "Android 提示词模板（实验性）", body: "提示词模板是实验性功能，在你于设置中开启之前保持关闭。模板加密保存在手机上，不纳入备份。当某台已保存的服务器有模板时，应用会在该服务器的主目录中安装一个小型辅助程序，并在你的用户 crontab 中添加一行带标记的条目，每分钟运行一次辅助程序。辅助程序在服务器上保存模板及其运行结果的副本，并用那里已安装且已登录的 Claude Code 或 Codex 命令行工具运行它们；该工具会以你的账户、按其服务商的条款，把提示词和它读取的文件发送给该服务商。运行是只读的。手机在你连接时通过 SSH 同步模板并读取结果，并将结果加密保存最多 30 天。用 Gemma 编写或修改模板在手机上完成。“从服务器移除”会删除辅助程序及其 crontab 条目，也可以一并删除服务器上保存的模板和运行历史。Mobile SSH 不会收到你的模板、提示词或结果。" },
      { heading: "Android 编程代理聊天", body: "为了显示 Claude Code 或 Codex 的对话，应用会把一个小型辅助程序上传到你的服务器，并通过 SSH 读取那里的代理会话文件。辅助程序可能会在你的主目录中缓存对话页面，手机会把近期页面保存在应用私有存储中最多 30 天，不纳入备份。如果你安装代理钩子，辅助程序会在该服务器上代理的钩子设置中添加 Mobile SSH 条目。你从聊天发送的文字会送达你服务器上的该代理，代理会像对待在其终端中输入的提示词一样处理它。 排队的消息在发送或移除前保存在窗格内存中。关闭窗格会清空队列。" },
      { heading: "Android 云端 VPN 设置", body: "可选的 VPN 设置插件会在你拥有的云账户中创建一台 WireGuard 服务器。你输入的凭据由应用本身用于签署只发给该服务商的请求；插件不会收到它们。如果你选择记住凭据，它们会以 Android Keystore 加密保存在此设备上。服务器、其配置以及产生的任何费用都属于你的云账户，直到你删除它们。导出的客户端配置或二维码包含私钥。" },
      {
        heading: "文件传输与存储访问",
        body: "文件传输只用所选文件夹和文件，不要求全面存储权限。Android 保留授权文件夹访问。iOS 使用应用文件夹或记住 Files 中所选位置，并通过系统界面导入文档、照片和分享文件。文件提供方可能使用自己的云服务。打开或分享会把文件交给你选择的应用或目的地。"
      },
      {
        heading: "日志与故障排查",
        body: "连接时登录尝试记录在本地。调试记录可选；Android 会警告诊断包含每个输入按键（含密码），并导出归档。iOS 记录连接地址、失败、重连、网络变化和 tmux 诊断。分享前检查日志，因为可能暴露服务器细节，Android 还可能暴露输入的机密。"
      },
      { heading: "使用情况分析", body: "Android 和 iOS 均需你在每台设备上明确同意，备份不会恢复此授权。启用分析后，Android 版 Mobile SSH 会通过 HTTPS 向 Aptabase 发送功能交互（包括 VPN/代理使用情况和终端复用器类型）、连接诊断数据、应用和操作系统版本、设备型号、语言以及临时会话 ID，以改进应用。iOS 在启动应用、建立连接、生成密钥、切换终端复用器和打开远程桌面时发送类似的设备及会话信息。分析不包括 VPN 使用情况。Aptabase 会处理请求的 IP 地址和 User-Agent，以推导国家或地区以及每日假名标识符；它不会将原始 IP 地址或 User-Agent 与分析数据一起存储。事件不包含浏览流量、DNS 查询、服务器地址、用户名、凭据、命令、文件内容、语音音频、转写文本、提示词或模板。关闭分析后所有功能仍然可用。在设置中关闭分析后，应用会停止收集数据，清除待发送事件并尝试取消正在进行的请求。Aptabase 已收到的数据不会被删除。请参阅 [Aptabase 的数据处理协议](https://aptabase.com/legal/dpa)。" },
      {
        "heading": "导出的备份",
        "body": "Android 和 iOS 的完整备份包括清单、应用设置、VPN 和代理配置及其机密信息。密码可加密文件；不设则明文包含密码和私钥。保存或分享位置由你选择。不含 SSH 信任、活动会话和系统文件夹授权。导入预览显示将应用的区域及安全偏好。提示词模板、已下载的语音模型、语音主机设置、VPN 设置凭据以及缓存的聊天或运行历史不包含在内。慢速连接模式和 USB HID 设置只保留在原设备上，不包含在 Android 备份中。"
      },
      {
        "heading": "Android VPN 路由",
        "body": "设备 VPN 需 Android 同意，运行至手动停止或系统结束。同一时间仅一个设备 VPN，本地 SOCKS 可与其他 VPN 共存。SSH 承载 TCP 和 DNS，分配给 SSH 的其他 UDP 被阻止。停止、切换或终止应用会结束原 VPN 保护；Mobile SSH 不保证始终开启或锁定模式。"
      },
      { heading: "语音助手 (iOS)", body: "本机模式下，听写和回复都留在设备上。服务器模式通过 SSH 将消息发送到你的语音服务。默认共享终端上可见的输出。涉及敏感信息时请关闭共享。 Siri 可打开助手。单独的离线提问操作无法访问终端。Siri 可能在线处理你的语音。" }
    ],
    permissionsHeading: "权限",
    permissions: [
      { label: "互联网", body: "用于 SSH、文件传输、桌面、VPN、插件连接和已启用的分析。" },
      { label: "Wake lock 与 Wi-Fi lock", body: "在 Android 上用于在设备休眠时保持活动的 SSH 会话。" },
      { label: "前台服务与通知", body: "在 Android 上用于在后台处理活动连接；在 iOS 上，通知用于智能体提醒。" },
      { label: "文件访问", body: "通过系统文件夹、文档和照片选择器授权；iOS 可记住外部 Files 文件夹。两个平台均不请求全面存储权限。" },
      {
        "label": "VPN 同意（Android / iOS）",
        "body": "内置 VPN 为设备路由前必需；仅 SOCKS 代理不占设备 VPN 位置。iOS 会单独请求安装 VPN 配置的权限。恢复备份不会授予 VPN 使用权限。"
      },
      {
        "label": "USB 和 NFC（Android）",
        "body": "用于与实体 FIDO2 密钥通信以注册或 SSH 签名，并按需请求 USB 权限、触摸及 PIN 确认。"
      },
      { label: "USB 串口 / UART · USB HID (Android)", body: "Android 会逐个请求访问 USB 适配器或 HID 设备。应用在本地处理 HID 报告，并在断开连接时清除显示的历史记录。" },
      { label: "Bluetooth (Android)", body: "“附近的设备”权限用于选择并连接已配对的经典蓝牙 SPP 设备。应用不会扫描设备或请求位置信息。" },
      { label: "麦克风（Android）", body: "仅用于你发起的语音对话和按住说话，以及录制声音档案。对话可以收听期间会显示通知。" },
      { label: "音频设置（Android）", body: "用于通过手机、扬声器、耳机或车载音响播放助手的声音。" },
      { label: "默认助手（Android，可选）", body: "如果你把 Mobile SSH 设为手机的助手，长按耳机按键即可开始或继续对话，手机锁定时也可以；对话文字在解锁前保持隐藏。" },
      { label: "后台数据传输（Android）", body: "在你离开引导式 VPN 设置的界面后，让它继续运行。" },
      { label: "麦克风（iOS）", body: "要使用听写，请在 iOS 设置中允许访问麦克风和语音识别，或直接键入消息。 SSH 语音服务 · 请在发送前检查文本。听写使用 Apple 的语音识别功能，可能会将音频发送给 Apple。" }
    ],
    securityHeading: "安全责任",
    securityBody:
      "保护设备和导出备份。若要自行验证新的 SSH 主机密钥，请在首次连接前关闭 Android 或 iOS 的自动信任选项，并通过可信渠道与管理员核对指纹。替换已保存身份前查明密钥变化原因。安全屏幕在 Android 阻止截图和录屏；iOS 隐藏应用切换预览和录屏／镜像，但不能阻止手动截图。",
    contactHeading: "联系",
    contactBody: "支持联系方式：[mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)。"
  },
  docsIndex: {
    metaTitle: "文档 | Mobile SSH",
    metaDescription: "Android 和 iOS 上 Mobile SSH 的终端用户文档。",
    eyebrow: "用户指南",
    h1: "Mobile SSH 文档",
    intro:
      "涵盖 SSH 身份、跳板机、终端、VNC、多路复用器、SFTP、备份、本地隧道和 Android VPN 的指南，并说明平台差异。",
    cards: [
      { slug: "getting-started",  title: "快速开始",       text: "安装、验证服务器身份、配置跳板机与密钥，并备份设置。" },
      { slug: "terminal",         title: "终端",           text: "使用终端控件、tmux、herdr、Zellij、智能体提醒和 VNC 桌面。" },
      { slug: "file-transfer",    title: "文件传输",       text: "传输文件、记忆文件夹，并向会话或其他应用分享。" },
      { slug: "port-forwarding",  title: "端口转发",       text: "配置本地隧道及 Android SSH VPN、SOCKS5、WireGuard、Shadowsocks 和 OpenVPN。" },
      { slug: "troubleshooting",  title: "故障排查",       text: "排查身份、跳板机、终端、传输、备份及 VPN 问题。" },
      {
        "slug": "cloud-vpn",
        "title": "云端虚拟机与 wg-easy",
        "text": "创建具有公网 IP 的虚拟机，通过 SSH 连接并安装 wg-easy，同时说明插件可用情况和资源清理。"
      }
    ]
  },
  docsNav: {
    home: "文档主页",
    gettingStarted: "快速开始",
    terminal: "终端",
    fileTransfer: "文件传输",
    portForwarding: "端口转发",
    troubleshooting: "故障排查",
    cloudVpn: "云端虚拟机与 wg-easy"
  },
  about: {
    metaTitle: "关于 | Mobile SSH",
    metaDescription: "关于 Mobile SSH：Android 和 iOS SSH 客户端的版本、作者、许可证以及开源声明。",
    eyebrow: "关于",
    h1: "关于 Mobile SSH",
    intro: "Android 与 iOS 的 SSH、SFTP、VPN、VNC 和多路复用器管理器，含本地备份、身份验证与跳板机。Android 另有 硬件安全密钥。",
    appHeading: "关于应用",
    versionLabel: "版本",
    iosChannel: "TestFlight 内测版",
    authorLabel: "作者",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "许可证",
    licenseValue: "Apache 2.0",
    websiteLabel: "网站",
    privacyLabel: "隐私政策",
    privacyLinkText: "隐私政策",
    noticesHeading: "开源声明",
    noticesIntro: "Mobile SSH 基于以下开源库和第三方组件构建，每一个均按其相应许可证使用。",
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
    openvpnSourceHeading: "OpenVPN 源代码",
    openvpnSourceBody: "OpenVPN 3 Core 按 MPL 2.0 使用。下载所涵盖的确切源代码及依赖版本、许可证文本和原生构建信息。",
    openvpnSourceLabel: "下载源代码归档",
    certificatesHeading: "证书",
    apkCertificateLabel: "直接安装的 APK 签名证书（PEM）",
    apkCertificateBody: "此公开证书用于识别直接安装的 Mobile SSH APK 的签名者。Google Play 可能使用其他证书对下载的应用签名。",
    serverCertificateBody: "SSH 和 VPN 服务器证书应由您的服务器管理员或 VPN 提供商提供。请通过可信渠道验证其指纹；此签名证书不是 VPN 证书颁发机构。",
    signingHelpLabel: "Android 应用签名文档",
    contactHeading: "联系",
    contactBody: "支持联系方式：[mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)。"
  }
};
