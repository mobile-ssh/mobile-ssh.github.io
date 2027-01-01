import type { Dict } from "../types";

export const pt: Dict = {
  meta: {
    siteName: "Mobile SSH",
    languageLabel: "Idioma",
    languageSwitcher: "Mudar idioma"
  },
  nav: {
    blog: "Blog",
    home: "Início",
    features: "Recursos",
    docs: "Documentação",
    compare: "Comparar",
    about: "Sobre",
    privacy: "Privacidade"
  },
  footer: {
    discordCommunity: "Comunidade do Mobile SSH no Discord",
    beta: "Teste beta",
    tagline: "Fluxos focados de SSH, SFTP e terminal para dispositivos Android e iOS.",
    documentation: "Documentação",
    comparison: "Comparação",
    privacy: "Privacidade",
    contact: "Contato",
    feedback: "Feedback"
  },
  home: {
    metaTitle: "Mobile SSH — Cliente SSH para Android e iOS",
    metaDescription:
      "Gerencie sessões SSH, compartilhe etiquetas do tmux e transfira arquivos por SFTP no Android e iOS. Enfileire mensagens no Android ou abra o assistente com a Siri no iPhone.",
    eyebrow: "Cliente SSH para Android e iOS",
    h1: "Mobile SSH",
    intro:
      "Gerencie servidores com SSH, SFTP e VNC. Encontre sessões do tmux pela etiqueta no Android ou iOS. No Android, coloque mensagens na fila para Claude Code ou Codex. No iPhone, peça à Siri para abrir o assistente de voz.",
    versionLine: "{count} idiomas · Código-fonte Android {version} · iOS {iosVersion} · Beta privado no TestFlight",
    ctaDocs: "Ler a documentação",
    ctaPlay: "Disponível no Google Play",
    ctaIos: "Baixe a beta para iOS no TestFlight",
    platformAndroid: "Android",
    platformIos: "iOS — iPhone e iPad",
    advantagesHead: "Por que Mobile SSH",
    advantagesIntro: "Pensado a partir das falhas comuns dos clientes SSH para celular.",
    advantages: [
      { title: "Sem nível Pro, sem anúncios", text: "Todas as funções estão no mesmo app. Sem paywall escondendo fluxos essenciais atrás de um upgrade Pro, sem banners de anúncio no terminal." },
      { title: "Credenciais no seu dispositivo", text: "Os servidores e as credenciais guardados permanecem no seu dispositivo. O Mobile SSH não exige uma conta nem um cofre na nuvem; os servidores e as contas na nuvem a que se liga continuam a ser seus." },
      { title: "Hosts salvos, conexão com um toque", text: "Adicione o host uma vez e reconecte com um toque — chave, porta e túneis configurados incluídos." },
      { title: "Alertas de agente e resposta com um toque", text: "Saiba no exato momento em que o Claude Code, o Codex ou outro agente precisa de você: o painel fica âmbar, um selo na barra de ferramentas conta quantos estão esperando e a lista de Agentes responde ao prompt com um toque — sem digitar nada no terminal." },
      { title: "Teclas de terminal sobre o teclado", text: "Uma linha de treze teclas — ESC, TAB, CTRL, setas, Home, End, PgUp, PgDn — que quebra para uma segunda linha em vez de rolar, de modo que nada fica escondido fora da tela. Acrescente F1–F12, combinações com Ctrl ou suas próprias sequências de escape a partir de uma paleta de predefinições." },
      { title: "Encaminhamento de portas sem comandos", text: "Os túneis ficam vinculados ao perfil do servidor e sobem automaticamente ao conectar." },
      { title: "Sobrevive a bloqueio e mudança de rede", text: "Dê a um servidor salvo vários endereços — um IP na LAN de casa e um IP na VPN — e o Mobile SSH disca o que responder, tentando primeiro o último que funcionou, e reconecta assim que a rede muda. No Android, um serviço em primeiro plano e wake locks mantêm os shells vivos com a tela apagada; no iOS, a reconexão automática mais o auto-attach do tmux devolvem você exatamente onde parou." },
      { title: "Eternal Terminal", text: "Um transporte ET opcional mantém o shell remoto vivo mesmo com quedas de rede, suspensão e mudanças de IP. Sem etserver no host? O Mobile SSH pode instalá-lo por SSH para você." },
      { title: "Estenda com plugins", text: "Navegue por um catálogo público e instale plugins sob demanda para adicionar novos fluxos. Cada plugin é baixado e verificado por SHA-256 no armazenamento privado do app." }
    ],
    sectionAHead: "Feito para trabalho SSH móvel",
    sectionAIntro:
      "O Mobile SSH encurta o caminho comum de administração: salve um servidor, conecte, mantenha as sessões vivas, mova arquivos quando precisar e volte rápido aos terminais ativos.",
    features: [
      { title: "Terminal SSH", text: "Terminal xterm-256color com cores reais de 24 bits, itálicos, pesquisa dentro do terminal, integração de shell via OSC 133 e ajuste de tamanho do texto por pinça — além de fonte e esquema de cores configuráveis e glifos powerline/de ícones da Nerd Font no Android e no iOS." },
      { title: "Conexões diretas (Android)", text: "Acesse um console via USB/UART ou por um dispositivo Bluetooth Classic pareado, ou examine relatórios USB HID. Use Telnet apenas em redes confiáveis. Todas as opções começam desativadas." },
      { title: "Grade multi-sessão", text: "Até oito sessões SSH em uma grade redimensionável — toque em um painel para focar, toque duplo para tela cheia, faça pinça para redimensionar o texto." },
      { title: "Links clicáveis", text: "URLs na saída do terminal ficam sublinhados e abrem no navegador com um toque — sem precisar copiar ou trocar de app." },
      { title: "Pastas e nomes de servidores", text: "Organize servidores salvos em grupos recolhíveis e dê a um servidor um nome que aparece no lugar do endereço. O endereço volta sempre que um nome ficaria ambíguo, para que as linhas nunca se confundam." },
      { title: "Alertas de agente", text: "Os agentes se reportam pelo terminal, então o app sabe qual deles está bloqueado e em quê. Responda pela lista de Agentes com um toque; os alertas se substituem em vez de se acumular, e tocar em um abre o painel que chamou." },
      { title: "Chaves privadas", text: "Use senhas ou chaves privadas e gere chaves Ed25519 ou ECDSA no dispositivo (também RSA no Android). O Android ainda oferece chaves de segurança FIDO2 por USB/NFC e encaminhamento de agente SSH por servidor." },
      { title: "Transferência SFTP", text: "Explore ficheiros locais e remotos, coloque transferências em fila, mude nomes, elimine e consulte permissões. No Android, retome, tente novamente ou reinicie transferências falhadas e acompanhe os envios no cabeçalho do terminal." },
      { title: "Encaminhamento de portas", text: "Salve especificações de túnel local com um perfil de servidor e eles abrem automaticamente ao conectar — inclusive depois de uma reconexão em uma nova rede, sem que você precise reconstruí-los à mão." },
      { title: "Fluxo de reconexão", text: "Troque de rede e as sessões rediscam na hora, em vez de esperar uma rota morta expirar, e uma sessão em backoff acorda assim que surge uma rede utilizável. No iOS, um servidor que parou de responder em silêncio é detectado e reconectado." },
      { title: "Backup e restauração", text: "Faça backup de servidores, credenciais e configurações, com criptografia opcional por frase secreta e prévia de Mesclar/Substituir. Ambas as plataformas incluem perfis VPN. Os backups atuais de Android e iOS compartilham um formato, preservando configurações específicas onde são suportadas." },
      { title: "Eternal Terminal", text: "Conecte por Eternal Terminal (ET) para sessões que sobrevivem a quedas de rede, suspensão e mudanças de IP — com configuração automática opcional do etserver por SSH." },
      { title: "Gerenciadores de multiplexadores", text: "Conecte, renomeie, crie, divida, amplie ou encerre sessões pelos gerenciadores de tmux, herdr e Zellij nas duas plataformas. Um botão compartilhado de multiplexador abre os gerenciadores disponíveis; cada servidor salvo define o que anexar ao conectar." },
      { title: "Plugins", text: "Explore e instale plugins verificados por soma de verificação. No Android, atualize-os a partir do catálogo original, mantendo as definições e os dados, e reveja as alterações da configuração guiada antes de as aprovar." },
      {
        "title": "Identidade e hosts intermediários",
        "text": "Acesse servidores por bastiões salvos nas duas plataformas. As identidades dos hosts SSH são verificadas antes da autenticação. As duas plataformas confiam automaticamente em novas chaves de host sem certificado por padrão, oferecem uma opção para exigir aprovação e rejeitam chaves alteradas."
      },
      {
        "title": "Desktops remotos",
        "text": "Abra um desktop VNC por SSH no Android e iOS, com controles por toque, teclado, área de transferência e ajuste da resolução remota quando o servidor permitir."
      },
      {
        "title": "Clientes VPN e proxy",
        "text": "Gerencie perfis de SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks e OpenVPN pela tela inicial no Android e iOS. O Android também oferece um bloco nos ajustes rápidos e o plugin VPN Setup para seu próprio servidor WireGuard."
      },
      {
        "title": "Chat com agentes de programação no Android",
        "text": "Leia e responda a uma conversa existente do Claude Code ou Codex, com respostas formatadas, código que pode copiar e anexos. O Chat partilha o rascunho do terminal e nunca inicia nem reinicia o agente. Coloque novas mensagens na fila enquanto o agente trabalha."
      },
      {
        "title": "Modelos de prompts agendados",
        "text": "Experimental no Android e desativado por predefinição: agende tarefas só de leitura do Claude Code ou Codex no seu servidor. Reveja resultados, execute agora, pause ou remova o agendamento do servidor."
      },
      {
        "title": "Voz à sua maneira",
        "text": "Use o Gemma 4 no Android ou a Apple Intelligence em um iPhone compatível. Os dois apps também podem usar um serviço de voz no seu próprio servidor SSH."
      }
    ],
    multiHead: "Uma tela, vários shells ativos",
    multiP1:
      "A vista do terminal pode conter várias sessões SSH ativas em uma grade. Selecione um painel para digitar, use a linha de teclas extras para controles, faça pinça para ajustar o tamanho do texto e dê toque duplo para tela cheia.",
    multiP2:
      "A tela inicial responde à pergunta \"ao que eu posso voltar?\" — as conexões ativas neste momento e as sessões tmux que aguardam nos seus servidores salvos, reconstruídas a partir de um instantâneo armazenado, de modo que aparecem mesmo sem rede alguma.",
    multiAlt:
      "Mobile SSH em um celular mostrando duas sessões SSH ativas em uma visualização dividida lado a lado.",
    sftpHead: "SFTP quando o terminal não basta",
    sftpBody:
      "Navegue por pastas locais e remotas, enfileire transferências, lembre o diretório remoto de cada sessão tmux e abra arquivos remotos em outros aplicativos. As duas plataformas recebem arquivos compartilhados em sessões de terminal; o iOS pode lembrar uma pasta escolhida no app Arquivos.",
    sftpCtaGuide: "Guia de transferência de arquivos",
    sftpCtaAll: "Todos os recursos",
    sftpAlt:
      "Tela de transferência de arquivos do Mobile SSH em um celular com painéis local e remoto.",
    galleryHead: "Veja em um aparelho real",
    galleryIntro:
      "Capturas de celulares Android e iPhones — as mesmas telas que você vai usar para adicionar servidores, trabalhar em terminais, rodar várias sessões e mover arquivos por SFTP.",
    carouselPrev: "Captura anterior",
    carouselNext: "Próxima captura",
    carouselDot: "Ir para a posição {n}",
    videoHead: "Veja em ação",
    videoIntro: "Demonstrações rápidas nas duas plataformas. Android: a tela inicial mostrando ao que você pode voltar, uma barra de ferramentas de sessão que exibe apenas o que aquele servidor oferece, o envio de um arquivo direto para o prompt e os gerenciadores de tmux, herdr e Zellij. iOS: abrir o app direto em um terminal ao vivo e a tela inicial para onde você volta.",
    videoAlt: "Demo no Android da tela inicial listando sessões do tmux para retomar, da barra de ferramentas da sessão, do envio de um arquivo para o prompt e dos gerenciadores de sessões do tmux, do herdr e do Zellij",
    videoIosAlt: "Demo no iOS abrindo o Mobile SSH direto em uma sessão de terminal SSH ao vivo e voltando para a tela inicial, com o gerenciador de tmux, as Configurações e as demais telas do app",
    muxHead: "Um vídeo por gerenciador de sessões",
    muxIntro:
      "Os vídeos gerais apresentam tmux, herdr e Zellij. Estas gravações mais longas mostram os controles de sessões, janelas, abas e painéis nas duas plataformas, usando um servidor ativo.",
    muxItems: [
        {
          text: "Sessões, janelas e painéis alcançados a partir da tela inicial, com uma sessão sinalizada por uma campainha porque algo nela pede atenção. Anexe uma janela e o terminal ao vivo a acompanha; crie uma janela e dê um nome a ela — sem digitar nenhuma combinação de prefixo.",
          androidAlt: "Demo no Android do gerenciador de tmux: a lista de sessões em cache da tela inicial, depois sessões, janelas e painéis, anexando uma janela para que o terminal a acompanhe, e criando uma janela com nome.",
          iosAlt: "Demo no iOS do gerenciador de tmux: sessões do tmux com a idade de cada uma e uma campainha naquela que está aguardando entrada, depois janelas e painéis, cada linha com Abrir, Renomear e Encerrar."
        },
        {
          text: "Workspaces, abas e painéis com o status real do agente — um agente trabalhando, outro bloqueado esperando por uma pessoa. Pré-visualize o bloqueado, responda a ele pelo celular e veja o herdr reclassificá-lo como trabalhando e depois como concluído.",
          androidAlt: "Demo no Android do gerenciador de herdr: sessões e workspaces rotulados com o status do agente, um agente marcado como \"needs you\", a resposta enviada pelo celular, e um novo workspace criado e renomeado.",
          iosAlt: "Demo no iOS do gerenciador de herdr: workspaces com o status do agente e uma folha de resposta que envia o texto digitado a um agente bloqueado, seguido de Enter."
        },
        {
          text: "Sessões com a idade de cada uma, depois abas e painéis. Pré-visualize a saída de um painel, adicione uma aba com nome, foque a que interessa e anexe — sem digitar nada no prompt.",
          androidAlt: "Demo no Android do gerenciador de Zellij: sessões com a idade de cada uma, abas e painéis, pré-visualizando a saída de um painel, criando uma aba com nome e anexando uma sessão.",
          iosAlt: "Demo no iOS do gerenciador de Zellij: uma sessão com anexar, renomear, encerrar e excluir, suas abas, e um painel com pré-visualização e ambas as direções de divisão."
        }
    ],
    demoHead: "Mais três, filmadas no Android",
    demoIntro:
      "Ainda não existe uma versão iOS destas. O mesmo servidor ao vivo das demos acima: uma sessão que sobrevive a você sair do app, uma chave criada no celular em vez de digitada nele, e servidores agrupados do jeito que você pensa neles.",
    demoItems: [
      {
        title: "A sessão sobrevive ao app",
        text: "O Android mantém a conexão em um serviço em primeiro plano; a notificação permanente identifica o servidor e oferece Desconectar tudo. Saia enquanto um log é transmitido e volte à sessão ainda ativa. O iOS permite apenas um breve período em segundo plano, depois reconecta e retoma o multiplexador.",
        androidAlt:
          "Demo no Android de uma sessão que continua rodando em segundo plano: um log HTTP ao vivo transmitido no terminal, o pedido de permissão de notificações, a notificação contínua nomeando o servidor conectado com Desconectar tudo, depois a saída para a tela inicial e a volta ao mesmo fluxo, que continua chegando."
      },
      {
        title: "As chaves são criadas aqui, não digitadas",
        text: "Gere uma chave Ed25519 no celular: um rótulo, um usuário, uma frase-senha opcional. A caixa de diálogo seguinte mostra a metade pública para adicionar ao authorized_keys de um servidor, e pode compartilhar ou salvar qualquer uma das duas metades.",
        androidAlt:
          "Demo no Android da geração de chaves: a caixa de diálogo Gerar chave SSH com um rótulo, um usuário, o tipo de chave Ed25519 e uma frase-senha, depois a caixa de diálogo Chave pública oferecendo compartilhar ou salvar a chave."
      },
      {
        title: "Os servidores ficam em pastas que você nomeia",
        text: "Agrupe servidores salvos em pastas e recolha as que você não está usando. A mesma gravação termina no terminal, onde um URL impresso por um comando fica sublinhado e tocável, em vez de ser algo para selecionar à mão.",
        androidAlt:
          "Demo no Android das pastas de servidores: servidores salvos agrupados em pastas com nome que expandem e recolhem, depois um terminal onde os URLs na saída dos comandos ficam sublinhados e podem ser tocados."
      }
    ],
    graphicsHead: "Um gráfico animado, dentro do terminal",
    graphicsBody:
      "Um GIF de 36 quadros transmitido pelo protocolo gráfico do Kitty e decodificado pelo app no ritmo do próprio arquivo — não avançado de fora. Depois, as sequências de escape pelas quais um terminal é julgado: OSC 8 transforma números de compilação e nomes de dashboards em algo que se toca, OSC 52 deixa a máquina remota escrever na área de transferência do celular, e OSC 777 dispara uma notificação Android de verdade.",
    graphicsAlt:
      "Demo no Android de um gráfico de latência animado transmitido para o terminal pelo protocolo gráfico do Kitty, seguido de links OSC 8, uma escrita na área de transferência por OSC 52 e uma notificação OSC 777.",
    lightboxClose: "Fechar",
    lightboxPrev: "Anterior",
    lightboxNext: "Próximo",
    galleryAlts: [
      "Tela inicial do Mobile SSH em um celular Android com um aviso de Sessões ativas e uma lista Continuar de servidores salvos para retomar, acima dos botões Servidores, Credenciais, Configurações, Sobre e Plugins.",
      "Caixa de diálogo Adicionar servidor em um celular com campos de nome do servidor, host e porta, endereços adicionais, credenciais, chave privada e encaminhamento de portas.",
      "Terminal SSH de sessão única em um celular mostrando o patch de um agente de programação e uma bateria de testes aprovada, sob a barra da sessão.",
      "Duas sessões SSH em visualização dividida lado a lado em um celular.",
      "Quatro sessões SSH em uma grade em um celular, cada uma em um servidor diferente, com o painel ativo destacado.",
      "Tela de transferência SFTP em um celular com os painéis Meu telefone e Host remoto.",
      "Caixa de diálogo Sobre em um celular mostrando versão, autor, licença e site.",
      "Caixa de diálogo Gerar chave SSH em um celular com campos de rótulo, usuário, tipo de chave e frase-senha.",
      "Caixa de diálogo Chave pública em um celular mostrando a chave gerada com opções de copiar, compartilhar e salvar.",
      "Tela de Servidores salvos mostrando servidores organizados em grupos de pastas Trabalho e Pessoal recolhíveis.",
      "Terminal SSH em um celular com URLs https:// sublinhados como links clicáveis tocáveis.",
      "Gerenciador de Zellij em um celular Android listando sessões, abas e painéis com botões para anexar, renomear, encerrar e focar.",
      "Gerenciador de tmux em um celular listando sessões, janelas e painéis do tmux com botões para anexar, renomear e alternar.",
      "Tela de Plugins em um celular mostrando um catálogo de plugins instaláveis com Tailscale, WireGuard e Claude Code CLI.",
      "Plugin AI Chat em um celular transmitindo uma resposta de um modelo llama3.2 local rodando no servidor remoto via SSH.",
      "Caixa de diálogo Adicionar servidor em um celular com o transporte definido como Eternal Terminal para que as sessões sobrevivam a quedas de rede."
    ],
    galleryIosAlts: [
      "Formulário de conexão do Mobile SSH em um iPhone com campos de servidor, autenticação, pasta e transporte.",
      "Servidores salvos em um iPhone organizados nos grupos Production e Staging com pesquisa de servidores.",
      "Terminal SSH ao vivo em um iPhone com a barra de status do tmux e a linha de teclas extras embaixo.",
      "Duas sessões SSH empilhadas em uma grade em um iPhone com painéis que focam ao toque.",
      "Transferência de arquivos em um iPhone com os painéis Meu telefone e Host remoto e um log de transferência concluída.",
      "Autenticação por chave em um iPhone com uma chave Ed25519 gerada no dispositivo e uma chave pública copiável.",
      "Gerenciador de tmux em um iPhone listando sessões e janelas com ações de abrir, renomear e encerrar — uma campainha sinaliza um agente aguardando entrada.",
      "Terminal SSH em um iPhone anexado a uma janela do tmux mostrando código em um editor remoto.",
      "Catálogo de plugins em um iPhone com Tailscale, WireGuard, Claude Code CLI, VS Code e AI Chat disponíveis para instalar.",
      "Formulário de conexão em um iPhone com o transporte definido como Eternal Terminal para que as sessões sobrevivam a quedas de rede.",
      "Configurações de alertas de agente em um iPhone com opções de vibração, som e somente fones de ouvido.",
      "Tela inicial do Mobile SSH em um iPhone com um aviso de Sessões ativas e uma linha Continuar para voltar a uma sessão em andamento, acima dos botões Servidores, Credenciais, Logs, Configurações, Sobre e Plugins."
    ],
    compareHead: "Comparação de clientes SSH para celular",
    compareIntro:
      "Compare clientes SSH, shells locais e aplicativos para agentes de programação. Confira quais conexões funcionam com seu equipamento, onde o agente é executado e quais recursos exigem assinatura.",
    compareGuideTitle: "Guia de comparação",
    compareGuideText: "Compare o Mobile SSH com Termius, ConnectBot, ServerBox, Blink Shell e Termux. Conheça também os terminais seriais e agentes de programação para celular.",
    privacyTitle: "Política de privacidade",
    privacyText: "Quais dados de conexão ficam locais e o que é enviado aos seus servidores.",
    vpnHead: "Uma VPN na sua própria conta na nuvem",
    vpnBody: "Numa compilação Android compatível, o plugin VPN Setup pode criar um servidor na nuvem, instalar o wg-easy e importar um cliente WireGuard, ou usar um servidor público existente. Reveja cada alteração no telemóvel. Os recursos e os seus custos de funcionamento ficam na sua conta na nuvem.",
    vpnAlt: "Vídeo promocional da VPN do Mobile SSH com ecrãs de demonstração da configuração na nuvem e gestão de clientes, seguidos de ilustrações de redes e uma ressalva sobre DNS cifrado",
    vpnTranscriptLabel: "Ler a descrição das cenas",
    vpnTranscript: "O vídeo mostra a escolha de um fornecedor de nuvem, a revisão de uma implementação na Hetzner, a gestão de perfis WireGuard e a abertura de hosts guardados. As ilustrações de redes mostram um gateway VPN a ligar dispositivos, túneis WireGuard e ligações SSH. A cena de DNS indica que o DNS cifrado exige configuração separada e que um resolvedor pode ver as consultas. São exemplos ilustrados, não uma garantia de que criar uma VPN liga automaticamente todas as redes privadas. A mensagem final é: a sua nuvem, a sua VPN.",
    vpnCtaGuide: "Configure a sua VPN",
    vpnCtaProviders: "Escolha um fornecedor de nuvem",
    carHead: "O seu computador de desenvolvimento, a partir do banco do passageiro",
    carAlt: "Animação de um passageiro de automóvel a aceder a um computador de desenvolvimento em casa através de um gateway VPN, com o Gemma a funcionar no telemóvel",
    carTranscript: "Um automóvel desloca-se entre antenas de rede móvel, com um telemóvel ligado a um computador de desenvolvimento em casa através de um gateway VPN. É mostrado um modelo Gemma 4 instalado no telemóvel. Quando o sinal se perde, a animação ilustra a inferência local enquanto a VPN volta a ligar; o acesso remoto regressa com a ligação. Os endereços IP são exemplos. Trata-se de uma ilustração, não de um teste real da VPN ou do modelo.",
    featuresPromoHead: "As suas ferramentas, numa só app",
    featuresPromoAlt: "Mobile SSH no Android a mostrar grelhas de terminais, Chat com agentes de programação, SFTP, diferenças Git, gestores de sessões e servidores guardados",
    featuresPromoTranscript: "Os ecrãs Android mostram vários terminais SSH, Chat com agentes de programação, ficheiros locais e remotos em SFTP, diferenças Git, gestores de sessões e servidores guardados em pastas. O ecrã final apresenta uma ligação ao site do Mobile SSH.",
    everydayHead: "As suas ferramentas, onde quer que esteja",
    everydayAlt: "Cenas animadas do dia a dia com o Mobile SSH num avião, num autocarro, em deslocação, numa reunião e enquanto se espera numa fila",
    everydayTranscript: "As cenas ilustradas mostram o Gemma a funcionar localmente num telemóvel durante um voo e, depois, o acesso por Wi-Fi e VPN a um computador em casa. Outras cenas combinam uma viagem de autocarro com sessões de terminal, uma paragem em deslocação com o gestor tmux, uma reunião com diferenças Git e a espera numa fila com servidores guardados. São exemplos de utilização ilustrados, não testes reais de ligação ou do modelo."
  },
  features: {
    metaTitle: "Recursos | Mobile SSH",
    metaDescription:
      "Ligue-se aos seus servidores com SSH, ferramentas Git remotas, SFTP, VNC, clientes VPN e gestores de sessões.",
    eyebrow: "Lista de recursos",
    h1: "Recursos do Mobile SSH",
    intro:
      "Ligue-se aos seus servidores com SSH, ferramentas Git remotas, SFTP, VNC, clientes VPN e gestores de sessões. Use o Gemma 4 no Android ou a Apple Intelligence em um iPhone compatível. Os dois apps também podem usar um serviço de voz no seu próprio servidor SSH.",
    groups: [
      {
        title: "Plataformas",
        items: [
          "Android 8.0 ou mais recente — a disponibilidade no Google Play depende do canal de distribuição; versões de teste fechado exigem inscrição",
          "iOS 16 ou mais recente no iPhone e iPad — participe da beta pública no TestFlight",
          "As versões atuais de Android e iOS compartilham o formato de backup 2 para inventário e configurações; importar um backup não disponibiliza recursos que a plataforma não suporta",
          "Esta lista acompanha o código-fonte mais recente dos aplicativos; a disponibilidade varia conforme a loja e a versão beta, e os recursos experimentais estão identificados"
        ]
      },
      {
        title: "Conexões",
        items: [
          "Autenticação por senha e por chave privada",
          "Chaves privadas Ed25519, ECDSA (P-256/384/521) e RSA no Android; Ed25519 e ECDSA no iOS. As duas plataformas abrem chaves criptografadas com frase-senha",
          "Perfis de servidor salvos com host, porta, usuário, credencial, chave privada e especificações de túnel opcionais — clone um perfil para duplicar suas configurações em um novo servidor",
          "Dê um nome ao servidor e a lista passa a mostrar esse nome no lugar do endereço — o endereço volta sempre que duas linhas ficariam parecidas demais",
          "Pesquise servidores salvos por nome, host, porta, credencial ou qualquer um dos seus endereços alternativos",
          "Conecte-se duas vezes à mesma máquina por duas linhas salvas e o app percebe — ele compara a impressão digital da chave do host e propõe mesclá-las em um único servidor com vários endereços",
          "Fluxo de Adicionar sessão com pesquisa: selecione um servidor salvo em uma página de pesquisa dedicada e conecte com um toque",
          "Vários endereços por servidor salvo para roaming entre LAN e VPN — discados em ordem, com o último endereço que funcionou testado primeiro, e a reconexão entra em ação em mudanças de rede",
          "Registros de credenciais reutilizáveis selecionáveis no setup do servidor",
          "Uma tela inicial pensada para retomar o trabalho: as conexões ativas neste momento e as sessões tmux que aguardam nos seus servidores — vindas de um instantâneo armazenado, então elas são listadas sem rede alguma e cada linha traz a idade do registro. No iOS, a lista de Recentes passou para a tela Nova conexão, onde um toque preenche o formulário",
          "IPv6 de ponta a ponta: literais entre colchetes com porta opcional nos campos de endereço e destinos IPv6 entre colchetes nas regras de encaminhamento de portas",
          "Log de tentativas de login bem-sucedidas e falhas, registrando o endereço exato discado e, em caso de falha, o motivo",
          "Transporte de proxy Teleport (experimental, Android): faça login com usuário, senha e OTP ou importe um arquivo de configuração ou de identidade do Teleport, navegue pelos nós do cluster e execute terminais, SFTP, tmux e plugins pelo túnel do proxy",
          "Hosts intermediários SSH salvos nas duas plataformas, incluindo cadeias ordenadas de até oito saltos expandidos; cada salto usa credenciais e verificações de identidade próprias",
          "Encaminhamento de agente SSH no Android: habilite por servidor para programas remotos solicitarem assinaturas das chaves salvas, com aprovação opcional antes do uso; as chaves privadas ficam no celular",
          "Chaves de segurança FIDO2 no Android por USB ou NFC: registre ou importe credenciais de chave de segurança OpenSSH e responda às solicitações de toque e PIN"
        ]
      },
      {
        title: "Conexões diretas (Android)",
        items: [
          "Configurações → Geral → Conexões diretas — Ative os terminais desejados e abra um deles na tela inicial. Por padrão, todos estão desativados. Sair do terminal ou colocar o app em segundo plano encerra a conexão.",
          "A serial USB e o USB HID exigem um telefone com suporte ao modo host USB.",
          "Serial USB / UART (FTDI, CH340/CH341, CP210x, PL2303, CDC-ACM) — Selecione a porta e ajuste a taxa de transmissão, os bits de dados, a paridade e os bits de parada conforme o dispositivo. O padrão é 115200 8N1. Autorize o acesso USB quando solicitado.",
          "Serial Bluetooth (SPP) — Primeiro, pareie um dispositivo serial Bluetooth Classic nas configurações de Bluetooth.",
          "O Telnet envia senhas e dados sem criptografia. Use-o apenas em uma rede confiável. Informe o host e a porta (padrão 23). As credenciais SSH salvas ficam separadas.",
          "Configurações → Geral → USB HID — Mostre USB HID na tela inicial para ver e enviar relatórios do dispositivo. As chaves de segurança USB funcionam independentemente desta configuração."
        ]
      },
      {
        title: "Terminal",
        items: [
          "Comportamento de terminal estilo VT100/xterm-256color com cores reais de 24 bits e itálicos — o shell recebe TERM=xterm-256color e COLORTERM=truecolor",
          "Escolha 1,000, 5,000, 10,000 ou 50,000 linhas de histórico, com 5,000 por predefinição. No Android, os terminais SSH e diretos partilham um limite de memória. Se faltar espaço, conservam as linhas mais recentes. As alterações aplicam-se aos novos painéis.",
          "Pesquisar no terminal — busque no scrollback e na tela visível e pule entre as correspondências (Android e iOS)",
          "Integração de shell (OSC 133): avance de um prompt a outro, selecione a saída inteira de um comando — o erro de compilação de 300 linhas atrás, não só o do último — e receba um alerta quando um comando de longa duração termina (Android e iOS)",
          "Imagens em linha no terminal via o protocolo gráfico Kitty, que sobrevivem ao zoom por pinça e à reorganização das linhas em vez de sumir (Android e iOS)",
          "O aplicativo desenha os símbolos de blocos, braille e sextantes, para que chafa, timg e arte ANSI preencham a grade corretamente no Android e iOS",
          "Toques enviam cliques a programas de terminal com rastreamento de mouse nas duas plataformas, com arraste opcional; o iOS também oferece uma configuração para posicionar o cursor em vez de clicar",
          "No iOS, deslize o dedo no tmux para percorrer um programa de ecrã inteiro que solicite eventos do rato. Na linha de comandos da shell, o gesto abre o modo de cópia do tmux.",
          "O cabeçalho do painel mostra o diretório de trabalho real daquele painel, obtido do tmux ou informado pelo shell via OSC 7 (Android / iOS)",
          "Linha de teclas extras com treze teclas — ESC, TAB, CTRL, setas, Home, End, PgUp, PgDn e alternar teclado — que quebra para uma segunda linha em vez de rolar, recolhendo o que sobrar em um menu de excedentes para que nenhuma tecla fique fora da tela",
          "Personalize a linha no Android e no iOS: acrescente teclas de uma paleta com cerca de 45 predefinições, incluindo F1–F12, combinações com Ctrl e símbolos; remova, reordene, oculte, defina suas próprias teclas de sequência de escape e redefina para os padrões, com pré-visualização ao vivo",
          "Toque para focar, opção de mostrar teclado ao toque, ações de copiar e copiar tudo",
          "Pinça para zoom de texto com redimensionamento do terminal remoto",
          "Modo tela cheia de painel por toque duplo",
          "No Android, com a tela na horizontal, toque no nome do servidor para trocar de sessão ou comparar duas lado a lado. Ao abrir o teclado, o terminal ativo ganha mais espaço",
          "Prima continuamente para selecionar texto do terminal e depois escolha Copiar, Colar, Partilhar ou Selecionar tudo. O Android mantém Copiar e Colar visíveis na barra de seleção sem redimensionar os painéis; os ecrãs estreitos usam ícones",
          "Área de transferência via OSC 52 — copie texto de uma sessão remota de tmux ou vim direto para a área de transferência do celular (Android e iOS)",
          "Teclados físicos e ditado por voz nas duas plataformas; o iOS ativa Ditado e sugestões por padrão, incluindo autocorreção. Desative para entrada direta no terminal",
          "Suporte a teclados externos e Bluetooth no Android e no iOS, incluindo setas, teclas de função e combinações Ctrl/Alt",
          "Colagem entre colchetes (bracketed paste) para que conteúdo de várias linhas da área de transferência não seja executado automaticamente",
          "A Nerd Font incluída renderiza glifos de ícones powerline, starship, devicon e Material Design no Android e no iOS que a fonte do sistema mostraria como quadrados vazios",
          "Caracteres CJK largos, emojis e caracteres combinantes são medidos e desenhados corretamente no Android e no iOS, incluindo clusters de grafemas e juntores de largura zero (zero-width joiners)",
          "Fonte de terminal configurável (monoespaçada do sistema, JetBrains Mono ou Source Code Pro) e esquema de cores ANSI (Solarized, Gruvbox, Dracula, Nord) no Android e no iOS, aplicados ao vivo aos painéis abertos",
          "Ajuste o tamanho do texto do terminal nas Definições ou com um gesto de pinça. No Android e nas versões beta recentes do iOS, o terminal segue o tema da app por predefinição. Solarized alterna entre as paletas clara e escura. Desative esta opção para manter uma paleta fixa.",
          "Indicadores de velocidade e conexão sem resposta ajudam a distinguir um comando remoto ocupado de uma conexão travada; escurecimento e vibração são opcionais",
          "No Android, o modo de conexão lenta vem ativado para reduzir o atraso na digitação. Saídas extensas podem levar mais tempo para aparecer. Reconecte após alterar essa opção",
          "As configurações controlam notificações remotas, alertas de fim de comando e leitura remota da área de transferência; essas permissões vêm desativadas",
          "Jogos de terminal podem ativar gestos direcionais que enviam teclas de seta no Android e iOS; a rolagem normal continua sendo o padrão",
          "No Android, reordene ou oculte ações da barra e adicione atalhos para plugins instalados em Ícones superiores. Pesquisa e Ambiente de trabalho remoto estão ocultos por predefinição. No Android e nas versões beta recentes do iOS, configure em separado a ocultação da barra e das teclas adicionais em ecrã inteiro. Por predefinição a barra desaparece e as teclas ficam visíveis."
        ]
      },
      {
        title: "Sessões",
        items: [
          "Até oito sessões SSH simultâneas",
          "Layout em grade para sessões ativas",
          "Resiliência em segundo plano e com tela bloqueada: no Android, um serviço em primeiro plano mantém shells e agentes em execução depois que você fecha o app na lista de recentes; no iOS, o auto-attach do tmux reanexa seu shell",
          "Keepalives e tentativas de reconexão com backoff exponencial — até dez tentativas, e as falhas contra uma rede que você já deixou não contam para esse limite",
          "Trocar de Wi-Fi, rede celular ou VPN faz rediscar na hora, em vez de esperar a rota morta expirar, e uma sessão que já está em backoff tenta de novo assim que surge uma rede utilizável",
          "Sondas keepalive sem resposta detectam servidores que pararam de responder e iniciam a reconexão no Android e iOS",
          "Entrada Sessões ativas a partir da tela inicial; notificação contínua lista as sessões — toque para abrir",
          "Rastreamento de comandos tmux e dicas para retomar sessões, com opções Automático, Nada, tmux, herdr ou Zellij por servidor no Android e iOS; a identidade da sessão é preservada ao trocar sockets tmux",
          "Os agentes se reportam pelo terminal, então o app sabe qual é o agente, a ferramenta que ele está executando e se ele está bloqueado esperando por você — o painel fica âmbar, o cabeçalho dele mostra \"claude · needs you\" e um selo na barra de ferramentas conta quantos estão esperando",
          "Responda à pergunta de um agente com um toque a partir da lista de Agentes; a resposta segue por um canal separado, então ela nunca é digitada no que está na tela",
          "A integração com agentes é executada no seu servidor. O Chat no Android oferece a instalação de hooks de ciclo de vida do Claude Code ou Codex; o iOS disponibiliza Instalar hook do agente nas definições de Alertas de agentes",
          "Transporte Eternal Terminal (ET) para sessões que sobrevivem a quedas de rede, suspensão e mudanças de IP, com configuração automática opcional do etserver por SSH",
          "Gerenciador de tmux: liste e alterne sessões, janelas e painéis — anexe, renomeie, crie, divida, amplie ou encerre, com ordenação por nome/data e um 🔔 para agentes aguardando entrada",
          "Adicione uma etiqueta à sessão do tmux sem mudar o nome. No mesmo socket do tmux, o Android e o iOS compartilham as etiquetas pesquisáveis.",
          "Um único botão de multiplexador abre os gerenciadores de tmux, herdr e Zellij; Herdr oferece prévias, foco e respostas por painel, e Zellij gerencia sessões ativas e encerradas",
          "Pesquise sessões, sockets, janelas/abas e painéis carregados de tmux, herdr e Zellij, mantendo os resultados em sua hierarquia; ramificações remotas ainda não abertas não são pesquisadas",
          "A limpeza do tmux no Android remove sockets remanescentes de servidores parados e esquece sockets guardados cujos ficheiros já não existem; mantém os sockets usados por um servidor tmux à escuta",
          "No Android e no beta privado do iOS, o novo shell SSH descarta teclas e colagens pendentes. Atualize a lista antes de tentar trocar de sessão novamente."
        ]
      },
      {
        title: "Arquivos e túneis",
        items: [
          "Navegador SFTP de painel duplo para arquivos locais e remotos, com um log de transferências que mostra todas elas e pode ser rolado",
          "No iOS, toque em Meu telefone para escolher a pasta. Digite o caminho em Ir para a pasta… no menu remoto. Puxe cada painel para baixo para atualizá-lo",
          "Coloque envios e transferências em fila e partilhe ficheiros para o Mobile SSH. O Android usa o terminal aberto e pode continuar os envios após voltar a ligar; os envios da extensão de partilha do iOS destinam-se ao último servidor a que se ligou com êxito",
          "No Android, se o tempo de abertura do canal de envio SFTP se esgotar, o app faz mais uma tentativa antes de gravar os dados",
          "Upload e download recursivos de pastas entre o celular e o host remoto",
          "Renomear, apagar, criar, editar, compactar em .tar.gz, permissões (chmod/chown) e detalhes remotos",
          "Abra um arquivo baixado em outro app nas duas plataformas — no iOS, os downloads também aparecem no app Arquivos em \"No meu iPhone\"",
          "A transferência de arquivos lembra diretórios remotos por host e sessão tmux nas duas plataformas; o iOS também lembra uma pasta local externa escolhida pelo app Arquivos",
          "Ordenar por nome ou data com persistência por host, e voltar rapidamente a caminhos remotos recentes",
          "Tamanhos de arquivo em unidades binárias, iguais ao que o ls -h mostra no terminal a uma aba de distância",
          "Encaminhamento local de portas salvo com perfis de servidor e ativado automaticamente ao conectar",
          "Segue o tema claro ou escuro do sistema em todo o app e no navegador de arquivos — escolha Sistema, Claro ou Escuro no Android e no iOS",
          "Adicione, edite ou remova encaminhamentos de portas locais em uma sessão ativa no Android e iOS; as alterações sobrevivem às reconexões sem regravar o perfil de servidor salvo",
          "Ao enviar anexos, o iOS verifica a conclusão e o tamanho do arquivo antes de publicar o nome definitivo ou inserir seu caminho, preservando os arquivos existentes",
          "As transferências falhadas no Android oferecem Retomar, Tentar novamente, Reiniciar e Tentar todas novamente, verificando os dados parciais antes de retomar. Puxe uma lista de ficheiros para baixo para a atualizar",
          "Os envios do terminal Android mostram progresso, velocidade, estado de espera ou bloqueio e Parar no cabeçalho; partilhar um ficheiro reutiliza a janela do terminal aberto"
        ]
      },
      {
        title: "Localização",
        items: [
          "Vinte idiomas do aplicativo nas duas plataformas: árabe, árabe egípcio, bengali, chinês (simplificado e tradicional), inglês, francês, alemão, hindi, indonésio, japonês, marata, pidgin nigeriano, português, russo, espanhol, tâmil, telugu, turco e urdu",
          "Segue o idioma do sistema por padrão, e as Configurações têm um seletor de idioma caso você queira o app em um idioma diferente do celular"
        ]
      },
      {
        title: "Chaves e backup",
        items: [
          "Gere novas chaves Ed25519 ou ECDSA no dispositivo (RSA também no Android), com uma frase-senha opcional",
          "Android e iOS aceitam arquivos de chave privada de até 64 KiB. No iOS, escolher um arquivo maior preserva a chave atual",
          "Copie, compartilhe ou salve uma chave pública gerada para adicioná-la ao authorized_keys do servidor",
          "Backups completos incluem servidores, credenciais, configurações, idioma, ordenação dos multiplexadores e perfis VPN nas duas plataformas; o Android não preserva perfis VPN gerenciados do iOS ao exportar um backup novamente",
          "Use exportações selecionadas ou apenas de inventário para reduzir o escopo; confira a prévia do backup completo e escolha Mesclar ou Substituir, com criptografia opcional por frase secreta",
          "Backups sem criptografia contêm senhas e chaves privadas. Confiança em hosts SSH, sessões ativas, permissões do sistema e acesso a pastas locais não são portáteis; credenciais de chaves de segurança ainda exigem a chave física"
        ]
      },
      {
        title: "Segurança",
        items: [
          "Tela segura: no Android, bloqueia capturas e gravação de tela e oculta o app da miniatura de recentes; no iOS, deixa em branco a pré-visualização do alternador de apps e bloqueia a gravação e o espelhamento de tela (uma captura de tela manual não pode ser bloqueada no iOS) — uma opção que você ativa para quando senhas, chaves ou tokens estão na tela",
          "Servidores, credenciais e chaves salvos ficam no dispositivo, sem exigir conta na nuvem nem sincronização; consulte a página de privacidade para conhecer as proteções do armazenamento e seus limites",
          "As estatísticas de uso opcionais exigem consentimento explícito no Android e iOS; todos os recursos funcionam sem elas, e os eventos não incluem servidores, credenciais, comandos ou conteúdo de arquivos",
          "As identidades dos hosts SSH são verificadas antes da autenticação. As duas plataformas confiam automaticamente em novas chaves de host sem certificado por padrão, oferecem uma opção para exigir aprovação e rejeitam chaves alteradas",
          "As duas plataformas importam autoridades certificadoras de hosts e revogações de chaves de host OpenSSH com escopo limitado. O iOS aceita certificados de host Ed25519/ECDSA e um nome de host explícito para o certificado ao conectar por IP. A confiança SSH permanece em cada dispositivo e fica fora dos backups"
        ]
      },
      {
        title: "Plugins",
        items: [
          "Explore, pesquise, instale e execute plugins do catálogo. O Android mostra Atualizar para quando existe uma versão compatível mais recente no catálogo original, preservando as definições e os dados do plugin",
          "O iOS verifica a compatibilidade dos plugins antes de instalar ou atualizar. O VPN Setup não cria servidores na nuvem no iOS",
          "No Android, cada termo da busca de plugins deve aparecer no nome, na descrição, na categoria ou no ID curto. Você também pode inserir o ID completo exato",
          "Os plugins são baixados sob demanda de um catálogo público e verificados por SHA-256 no armazenamento privado do app",
          "Um plugin declara do que precisa — comandos SSH, um túnel, armazenamento — e o app recusa tudo o que ele não pediu",
          "Reveja e aprove as alterações ao servidor antes de serem executadas. Os processos guiados do Android mostram secções de revisão identificadas, com acesso aos detalhes originais, e podem ser pausados e retomados",
          "Configure uma fonte de catálogo personalizada ou privada, ou instale a partir de uma pasta no seu próprio servidor",
          "As atualizações de plugins do Android não instalam versões anteriores e pedem autorização antes de conceder acesso adicional; os processos por terminar mantêm a versão do plugin com que começaram",
          "O VPN Setup em compilações Android compatíveis pode criar uma VM na nuvem ou usar um servidor Ubuntu público existente, instalar o wg-easy e importar clientes. As credenciais da nuvem usam formulários nativos protegidos; as alterações de configuração exigem aprovação"
        ]
      },
      {
        title: "Desktops remotos",
        items: [
          "Desktops VNC por túnel SSH no Android e iOS, sem expor uma porta VNC à internet pública",
          "Controle do ponteiro por toque, teclados físico e virtual, troca da área de transferência e suporte ao sinal sonoro do desktop",
          "Escolha um tamanho predefinido ou dimensões personalizadas se o servidor VNC permitir; solicitações de redimensionamento não suportadas são informadas",
          "O iOS aceita autenticação por conta do Compartilhamento de Tela do Mac, com credenciais de desktop separadas das credenciais SSH, e usa seu layout salvo de teclas extras",
          "No Android, as resoluções de VNC oferecidas dependem da memória do dispositivo. As áreas de trabalho ocultas liberam o buffer de exibição e o recriam quando você volta"
        ]
      },
      {
        title: "Clientes VPN e proxy",
        items: [
          "Gerencie perfis de SSH VPN, proxy SOCKS5, WireGuard, Shadowsocks e OpenVPN pela tela inicial no Android e iOS",
          "SSH VPN transporta TCP e DNS por um servidor SSH salvo, com roteamento por domínio; outros fluxos UDP atribuídos ao SSH são bloqueados. WireGuard e OpenVPN usam sua própria configuração de rotas",
          "SOCKS5 atende aplicativos configurados para usar o proxy local. No Android, pode funcionar junto com outra VPN; no iOS, para quando o Mobile SSH entra em segundo plano",
          "Importe arquivos WireGuard .conf, links Shadowsocks ss:// suportados ou perfis OpenVPN .ovpn autossuficientes com verificação de certificados do servidor",
          "O Android permite selecionar aplicativos; VPN por aplicativo no iOS exige gerenciamento do dispositivo. As seleções de aplicativos do Android não podem selecionar diretamente aplicativos do iOS",
          "No Android, alterne entre perfis ou use o bloco Mobile SSH VPN nas configurações rápidas para parar ou iniciar o perfil VPN lembrado; o bloco não inclui proxies SOCKS",
          "O Android permite uma VPN do dispositivo por vez; o iOS permite uma VPN ou proxy do Mobile SSH por vez. Esses clientes não garantem conexão permanente nem bloqueio de tráfego fora da VPN; o Tailscale usa seu próprio aplicativo"
        ]
      },
      {
        title: "Ferramentas Git remotas",
        items: [
          "Abra o lazygit em um terminal SSH separado no Android e iOS, usando o repositório atual; o iOS também aceita um caminho explícito. Git e lazygit precisam estar instalados no servidor",
          "Diffs opcionais com delta acompanham a paleta do terminal nas versões compatíveis do lazygit; seu shell original permanece aberto",
          "O Android também pode abrir o plugin Git instalado separadamente para diffs, histórico, preparação de arquivos inteiros, commits, fetch, pull fast-forward e push; os repositórios permanecem no servidor"
        ]
      },
      {
        title: "Navegador integrado",
        items: [
          "Abra serviços HTTP ou HTTPS encaminhados dentro do Mobile SSH no Android e iOS; HTTPS continua exigindo um certificado válido",
          "O navegador integrado do Android está desativado por predefinição: ative-o em Definições → Geral. Acrescenta ações para ligações do terminal, pesquisa na página, marcadores, histórico, modo de computador e preferências por site"
        ]
      },
      {
        title: "Assistente de voz (experimental, Android)",
        items: [
          "Desativado por padrão; ative nas Configurações. O Gemma 4 pode rodar no próprio telefone: baixe um modelo uma vez do Hugging Face e a fala fica no dispositivo, sem servidor de voz",
          "Pergunte sobre o servidor ou a tela, abra servidores e sessões, ouça a resposta de um agente de programação ou dite um prompt para ele; comandos fora de uma lista curta de verificações somente leitura precisam do seu sim",
          "Converse com o Gemma sem abrir um terminal. Com uma conexão ativa, procure sessões ou sockets do tmux por parte do nome ou peça ao Gemma para ler a tela sem digitar no terminal",
          "Os controles para parar, continuar, repetir ou pular uma resposta falada aparecem apenas quando a ação está disponível",
          "Ou hospede a voz no seu próprio servidor SSH Linux, com conversas por Mensagens ou Ao vivo e o assistente do servidor, Codex ou Claude; a entrada no terminal e as alterações nos multiplexadores exigem uma autorização separada",
          "O Gemma requer um telemóvel compatível de 64 bits e a transferência separada de um modelo de cerca de 2.6–3.7 GB. As transferências em ligações com tráfego limitado exigem confirmação; uma transferência por Wi-Fi pausa se passar para uma ligação com tráfego limitado",
          "Continue uma conversa pausada na página Voz, na notificação ou no botão Reproduzir dos auscultadores. Uma pausa causada por outra app assumir o áudio termina quando esse áudio acaba",
          "Peça ao Gemma para ler seu rascunho, dizer o nome do socket atual do tmux ou ler a saída de outra sessão sem mudar de sessão",
          "Se o assistente de voz não enviar Enter, escolha “Revisar e enviar” em até um minuto. Ele verifica o agente, o terminal e o rascunho antes de enviar Enter sem redigitar o texto",
          "O Gemma sai da memória após cinco minutos de inatividade, ou um minuto se o Android precisar de memória. O próximo pedido recarrega o modelo automaticamente"
        ]
      },
      {
        "title": "Chat com agentes de programação (Android)",
        "items": [
          "Abra o Chat para uma conversa do Claude Code ou Codex já em execução no seu servidor; acompanhe o painel atual do tmux ou pesquise e selecione uma conversa pelo título",
          "As respostas formatadas incluem código que pode copiar, tabelas, listas de tarefas e ligações. Os seus prompts ficam destacados, com navegação anterior/seguinte",
          "Arraste a barra de rolagem ou toque em uma marca para voltar a uma instrução. Selecione e copie texto de tabelas",
          "O Chat e a entrada do terminal partilham um rascunho. Envie prompts e anexe ficheiros depois de instalar os hooks do agente propostos; ainda poderá ser necessário autorizar o fornecedor ou recarregar",
          "O Chat instala um pequeno auxiliar no servidor e necessita de Python 3.8 ou mais recente. Nunca inicia nem reinicia o agente de programação",
          "Coloque até 16 pedidos por painel na fila enquanto o agente trabalha ou aguarda aprovação. O Chat os envia em ordem para a conversa original",
          "Trocar de conversa ou perder a conexão pausa o envio. Antes de retomar, confira a conversa e remova da fila os pedidos cujo envio não foi confirmado. Fechar o painel ou parar o aplicativo limpa a fila",
          "Ao abrir o Chat ou o assistente de voz, as correções atrasadas do teclado deixam de chegar ao terminal"
        ]
      },
      {
        "title": "Modelos de prompts (experimental, Android)",
        "items": [
          "Desativado por predefinição: ative Definições → Geral → Modelos de prompts e depois abra Prompts no Início ou no menu de um servidor guardado",
          "Guarde um prompt, servidor, pasta do projeto, Claude Code ou Codex e fuso horário; agende diariamente, nos dias úteis, em dias selecionados ou a cada 1–12 horas",
          "As execuções são só de leitura e necessitam de Python 3.8 ou mais recente, cron e um agente com sessão iniciada no servidor. A app instala um auxiliar e uma entrada no crontab",
          "Sincronize modelos e resultados por SSH, consulte a saída e o estado, ou escolha Executar agora, Pausar e Remover do servidor. Um modelo Gemma transferido pode redigir ou rever um prompt",
          "Os modelos são cifrados no telemóvel e excluídos das cópias de segurança. Desativar a funcionalidade não interrompe os agendamentos do servidor; remova-os primeiro do servidor"
        ]
      },
      {
        title: "Assistente de voz (iOS)",
        items: [
          "Serviço de voz SSH · Usa o serviço de voz do Mobile SSH no servidor deste terminal. Quando permitido, o assistente pode ler o terminal atual, mas nesta versão não pode digitar comandos nem trocar de servidor.",
          "Neste dispositivo · A partir do iOS 26, a Apple Intelligence pode responder no dispositivo nos idiomas compatíveis após o download do modelo. Interrompa a resposta quando quiser. As próximas perguntas podem usar até seis trocas completas.",
          "Perguntar ao assistente offline · A Siri pode abrir o assistente. A ação separada para perguntas offline não acessa o terminal. A Siri pode processar a fala online.",
          "Beta privado no TestFlight · Mostrar saída do terminal → Ler em voz alta. Leia ou selecione o texto visível mais recente sem modelo de linguagem nem servidor de voz. Reabra o assistente após reconectar."
        ]
      }
    ],
    security:
      "Aviso de segurança: o app atual armazena perfis de servidor e credenciais localmente no dispositivo (no iOS, os segredos ficam no Keychain do sistema). Não há sincronização em nuvem. Proteja o dispositivo com bloqueio de tela forte e evite salvar credenciais em aparelhos compartilhados."
  },
  compare: {
    metaTitle: "Comparação de clientes SSH para celular | Mobile SSH",
    metaDescription:
      "Compare o Mobile SSH com Termius, ConnectBot, ServerBox, Blink Shell e Termux. Conheça também os terminais seriais e agentes de programação para celular.",
    eyebrow: "Opções de SSH no celular",
    h1: "Comparação de clientes SSH para celular",
    intro:
      "O ConnectBot no Android e o Blink Shell no iOS oferecem SSH e Mosh. O ServerBox monitora servidores, o Termius permite compartilhar hosts com a equipe e o Termux executa ferramentas Linux no Android. Compare cada app com o Mobile SSH.",
    need: "Necessidade",
    compareWith: "Comparar o Mobile SSH com",
    allApps: "Todos os apps",
    rows: [
      {
        need: "Propósito principal",
        mobileSsh: "SSH, SFTP, VNC e tmux no Android e no iOS. O Android também oferece chat com agentes de programação e consoles seriais.",
        termux: "Emulador de terminal Android e ambiente Linux com pacotes APT.",
        termius: "SSH, SFTP, Mosh e Telnet no celular e no computador. O Mosh requer um servidor compatível.",
        connectbot: "Cliente SSH e Mosh de código aberto para Android.",
        serverbox: "Monitoramento de servidores com terminais SSH e Mosh.",
        blink: "SSH, Mosh e ferramentas Unix locais no iPhone e iPad."
      },
      {
        need: "Estilo de configuração",
        mobileSsh: "Salve um servidor e suas credenciais, escolha hosts intermediários se necessário e conecte com verificação da identidade dos servidores antes da autenticação.",
        termux: "Instale pacotes como OpenSSH, configure ferramentas de shell e trabalhe a partir de uma linha de comando estilo Linux.",
        termius: "O plano Starter guarda suas conexões gratuitamente em um cofre local. O Pro adiciona a sincronização entre dispositivos e o Team inclui um cofre compartilhado.",
        connectbot: "Salve o servidor e verifique a chave dele.",
        serverbox: "Adicione um servidor via SSH ou use o ServerBox Monitor.",
        blink: "Salve um servidor ou execute ssh diretamente."
      },
      {
        need: "Controles de terminal no celular",
        mobileSsh: "Use a pinça para ampliar ou conecte um teclado externo. No Android e nas betas recentes do iOS, oculte a barra e as teclas extras separadamente em tela cheia.",
        termux: "Ambiente de terminal poderoso; o comportamento depende das ferramentas e configuração instaladas.",
        termius: "Complemento de teclado móvel, gestos, abas, autocompletar, snippets e UX de terminal polida.",
        connectbot: "Mantenha Ctrl, Esc e as setas visíveis.",
        serverbox: "Toque duas vezes em uma tecla modificadora para travá-la. Ajuste o limite do histórico do terminal.",
        blink: "Remapeie teclas e personalize atalhos."
      },
      {
        need: "Transferência de arquivos",
        mobileSsh: "SFTP com dois painéis, histórico de pastas por tmux, compartilhamento de arquivos remotos e recebimento de arquivos nas duas plataformas; o iOS lembra uma pasta externa do app Arquivos.",
        termux: "Use ferramentas de linha de comando como scp, sftp, rsync ou utilitários instalados.",
        termius: "SFTP e gerenciamento de hosts e chaves embutidos.",
        connectbot: "Envie e receba arquivos por SSH com ZMODEM.",
        serverbox: "Cole uma imagem para enviá-la e inserir seu caminho ou navegue pelos arquivos via SFTP.",
        blink: "Use SFTP no app Arquivos ou execute scp."
      },
      {
        need: "Trabalho multi-sessão",
        mobileSsh: "Até oito painéis. No Android, compare sessões na horizontal. Ao reconectar o SSH, o Android e as betas privadas do iOS descartam teclas ainda não enviadas.",
        termux: "Use multiplexadores como tmux dentro do Termux ou em shells remotos.",
        termius: "Abas e visualização dividida, dependendo da plataforma e do plano.",
        connectbot: "Alterne entre terminais abertos.",
        serverbox: "Divida a tela e digite em vários painéis ao mesmo tempo.",
        blink: "Use abas e várias janelas no iPad."
      },
      {
        need: "Modelo de dados",
        mobileSsh: "Perfis e credenciais ficam no aparelho. Os dois apps permitem fazer backup de ajustes e perfis VPN. A confiança nos hosts SSH permanece local.",
        termux: "Sistema de arquivos estilo Linux e pacotes dentro do ambiente do app Termux.",
        termius: "Cofres criptografados para hosts, chaves, snippets, regras de encaminhamento, known hosts e compartilhamento em equipe.",
        connectbot: "O backup do Android pode incluir as configurações locais dos servidores.",
        serverbox: "Backups criptografados e sincronização via WebDAV ou iCloud.",
        blink: "Sincronização opcional dos servidores salvos pelo iCloud."
      },
      {
        need: "Melhor caso de uso",
        mobileSsh: "Você quer um app simples no Android ou no iOS para conectar a servidores, transferir arquivos e manter sessões vivas.",
        termux: "Você quer um ambiente de linha de comando completo no Android e está confortável instalando e configurando pacotes.",
        termius: "Você quer sincronização entre dispositivos, recursos polidos de produtividade, cofres e colaboração.",
        connectbot: "Verificar servidores e abrir túneis SSH no Android.",
        serverbox: "Acompanhar o uso de recursos e gerenciar contêineres.",
        blink: "Programar no iPad com teclado externo."
      }
    ],
    cards: [
      {
        title: "Escolha o Mobile SSH quando",
        body: "Você quer acesso SSH direto a partir do seu celular ou tablet — Android ou iOS — sem montar um ambiente Linux completo ou um modelo de conta sincronizada na nuvem. Especialmente adequado para servidores salvos, SFTP, sessões tmux e fluxos rápidos de túnel local."
      },
      {
        title: "Escolha o Termux quando",
        body: "Você precisa de gerenciamento de pacotes, shells, compiladores, scripting, rsync, curl, Git, Python, Node.js ou outras ferramentas Linux diretamente no dispositivo Android."
      },
      {
        title: "Escolha o Termius quando",
        body: "Você quer um espaço de trabalho SSH comercial e multiplataforma com cofre criptografado sincronizado, compartilhamento em equipe, gerenciamento de chaveiros, snippets e um app consistente em vários dispositivos."
      }
    ],
    alternativesHeading: "Qual terminal combina com seu trabalho?",
    hardwareHeading: "Terminais seriais para Android",
    alternatives: {
      connectbot: "Para manter a sessão ao mudar de rede no Android, o ConnectBot oferece Mosh e o Mobile SSH oferece Eternal Terminal. Cada um requer seu próprio software no servidor.",
      serverbox: "O ServerBox reúne monitoramento, Docker e controles de painéis do tmux. No Mobile SSH, o Android e as betas recentes do iOS compartilham etiquetas de sessão pesquisáveis quando usam o mesmo socket do tmux.",
      blink: "O Blink Shell sincroniza locais SFTP com o app Arquivos no iPhone e iPad. Nas betas recentes do Mobile SSH, puxe um painel SFTP para baixo para atualizar só aquele lado.",
      serialUsb: "O Serial USB Terminal oferece um console orientado a linhas para microcontroladores ligados por USB. O Mobile SSH também aceita USB/UART no Android, com taxa de transmissão, paridade e bits de parada ajustáveis.",
      serialBluetooth: "O Mobile SSH se conecta a dispositivos Bluetooth Classic SPP pareados no Android. Para UART via BLE, confira se o Serial Bluetooth Terminal aceita seu adaptador."
    },
    sources: "Fontes",
    yes: "Sim",
    no: "Não",
    featureHeading: "Recurso por recurso",
    featureRows: [
      { category: "Conexão",            feature: "Funciona no Android e no iOS",                       mobile: "yes",     termux: "Apenas Android", termius: "yes", connectbot: "Apenas Android", serverbox: "yes", blink: "iOS / iPadOS" },
      { category: "Conexão",            feature: "Perfis de servidor salvos",                         mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Conexão",            feature: "Pesquisar servidores salvos",                        mobile: "yes",     termux: "no",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Pastas / grupos de servidores",                      mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sem documentação", serverbox: "Etiquetas", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Seletor de Adicionar sessão com pesquisa",           mobile: "Android", termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Múltiplos endereços por servidor (roaming LAN/VPN)", mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Registros de credenciais reutilizáveis",             mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Chaves SSH", serverbox: "yes", blink: "Chaves SSH" },
      { category: "Conexão",            feature: "A tela inicial lista o que retomar",                 mobile: "yes",     termux: "no",           termius: "parcial", connectbot: "parcial", serverbox: "Espaços de trabalho", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Lista de sessões tmux offline (sem precisar conectar)", mobile: "yes",  termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Servidores com nome exibido no lugar do endereço",   mobile: "yes",     termux: "via ssh config",           termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Conexão",            feature: "Log de logins",                                      mobile: "yes",     termux: "no",           termius: "Pro", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Transporte de proxy Teleport (experimental)",        mobile: "Android", termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão",            feature: "Hosts IPv6 e destinos de encaminhamento",            mobile: "yes",     termux: "yes",          termius: "parcial", connectbot: "parcial", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão", feature: "Terminal serial", mobile: "Android · USB/UART", termux: "termux-usb + ferramentas adicionais", termius: "Android", connectbot: "Sem documentação", serverbox: "Proxmox VE / libvirt", blink: "Sem documentação" },
      { category: "Conexão", feature: "Conexão serial via Bluetooth Classic (dispositivos pareados, SPP)", mobile: "Android", termux: "Sem documentação", termius: "Sem documentação", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão", feature: "Telnet (sem criptografia)", mobile: "Android", termux: "BusyBox", termius: "yes", connectbot: "yes", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão", feature: "Relatórios USB HID em hexadecimal", mobile: "Android", termux: "termux-usb + ferramentas adicionais", termius: "Sem documentação", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Conexão", feature: "Opções para conexões lentas", mobile: "Modo de conexão lenta (ativado por padrão no Android)", termux: "ssh -C / Mosh", termius: "Mosh", connectbot: "Mosh", serverbox: "Mosh", blink: "Mosh" },
      { category: "Terminal",           feature: "Terminal SSH",                                        mobile: "yes",     termux: "via OpenSSH",  termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Emulação xterm-256color",                            mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "xterm_plus", blink: "yes" },
      { category: "Terminal",           feature: "Scrollback configurável (1 mil–50 mil linhas)",      mobile: "configurável · Limite de memória compartilhado no Android",     termux: "configurável", termius: "parcial", connectbot: "configurável", serverbox: "configurável", blink: "Sem documentação" },
      { category: "Terminal", feature: "Ler a saída do terminal em voz alta", mobile: "Gemma (Android) · beta privada do iOS", termux: "termux-tts-speak", termius: "Sem documentação", connectbot: "Sem documentação", serverbox: "Leitor de tela", blink: "Sem documentação" },
      { category: "Terminal",           feature: "Pesquisa no terminal (scrollback)",                  mobile: "yes",     termux: "no",           termius: "no", connectbot: "parcial", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Terminal",           feature: "Linha de teclas extras (ESC/TAB/CTRL/…)",            mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Zoom por pinça",                                     mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Sem documentação", blink: "yes" },
      { category: "Terminal",           feature: "Toque duplo para tela cheia",                        mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "parcial", blink: "Sem documentação" },
      { category: "Terminal",           feature: "URLs tocáveis na saída do terminal",                 mobile: "yes",     termux: "parcial",      termius: "yes", connectbot: "yes", serverbox: "Sem documentação", blink: "parcial" },
      { category: "Terminal",           feature: "Seleção de texto: copiar / compartilhar / selecionar tudo", mobile: "yes", termux: "yes",   termius: "yes", connectbot: "parcial", serverbox: "parcial", blink: "parcial" },
      { category: "Terminal",           feature: "Suporte a teclado físico / Bluetooth",               mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Terminal",           feature: "Integração de shell (OSC 133)",                      mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Terminal",           feature: "Imagens em linha (gráficos Kitty)",                  mobile: "yes",     termux: "no",           termius: "no", connectbot: "yes", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Terminal",           feature: "Glifos de mosaico desenhados pelo app (chafa, arte ANSI)", mobile: "yes", termux: "depende da fonte", termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Terminal",           feature: "O toque age como clique em TUIs com modo de mouse",  mobile: "yes", termux: "yes",          termius: "no", connectbot: "parcial", serverbox: "Sem documentação", blink: "parcial" },
      { category: "Terminal",           feature: "Renderização de glifos Nerd Font / powerline",       mobile: "yes",     termux: "configurável", termius: "parcial", connectbot: "configurável", serverbox: "configurável", blink: "configurável" },
      { category: "Sessões",            feature: "Múltiplas sessões SSH simultâneas",                  mobile: "até 8", termux: "yes",        termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Sessões",            feature: "Layout de painéis em grade",                         mobile: "yes",     termux: "via tmux",     termius: "Abas e tela dividida", connectbot: "Sem documentação", serverbox: "yes", blink: "iPadOS Split View" },
      { category: "Sessões",            feature: "Rolagem compatível com tmux",                        mobile: "yes",     termux: "yes",          termius: "no", connectbot: "Sem documentação", serverbox: "parcial", blink: "tmux (mouse on)" },
      { category: "Sessões",            feature: "Dicas de reanexação do tmux na reconexão",           mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Anexação automática", blink: "tmux attach" },
      { category: "Sessões",            feature: "Alertas de agente (Claude Code / Codex)",            mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "OSC 7501", blink: "Sem documentação" },
      { category: "Sessões", feature: "Enfileirar mensagens no Chat para Claude Code ou Codex", mobile: "Android · 16 por painel", termux: "Sem documentação", termius: "Sem documentação", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Notificação contínua com lista de sessões",          mobile: "Android", termux: "parcial",      termius: "no", connectbot: "Android", serverbox: "Android", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Serviço em primeiro plano e wake lock",              mobile: "Android", termux: "yes",          termius: "parcial", connectbot: "Android", serverbox: "Android", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Reconexão automática com backoff",                   mobile: "yes",     termux: "via autossh",  termius: "yes", connectbot: "Reconexão automática", serverbox: "Reconexão automática", blink: "Sem documentação" },
      { category: "Arquivos",           feature: "Interface de transferência SFTP embutida",           mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Z-Modem (sem SFTP)", serverbox: "yes", blink: "Files.app" },
      { category: "Arquivos",           feature: "Navegador local + remoto de painel duplo",           mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sem documentação", serverbox: "parcial", blink: "Sem documentação" },
      { category: "Arquivos",           feature: "Fila de upload e download",                          mobile: "yes",     termux: "no",           termius: "yes", connectbot: "Sem documentação", serverbox: "parcial", blink: "Files.app" },
      { category: "Arquivos",           feature: "Renomear / excluir / criar remotamente",             mobile: "yes",     termux: "sftp",           termius: "yes", connectbot: "via CLI", serverbox: "yes", blink: "Files.app" },
      { category: "Arquivos",           feature: "Visualização de permissões de arquivos remotos",     mobile: "yes",     termux: "sftp (ls -l)",           termius: "Sem documentação", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Arquivos",           feature: "Ordenar por nome ou data por host",                  mobile: "yes",     termux: "no",           termius: "parcial", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Túneis",             feature: "Encaminhamento local de portas",                     mobile: "yes",     termux: "via CLI",      termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Túneis",             feature: "Túneis salvos com perfil de servidor",               mobile: "yes",     termux: "via ssh config", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "LocalForward" },
      { category: "Túneis",             feature: "Adicionar / remover túneis em tempo real",           mobile: "yes",      termux: "OpenSSH (ssh -O)",           termius: "yes", connectbot: "yes", serverbox: "Sem documentação", blink: "ControlMaster" },
      { category: "Chaves",             feature: "Autenticação por senha",                             mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Chaves",             feature: "Autenticação por chave privada",                     mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Chaves",             feature: "Geração de chaves no dispositivo",                   mobile: "yes",     termux: "via ssh-keygen", termius: "yes", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Chaves",             feature: "Compartilhar / salvar chave pública gerada",         mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "Sem documentação", blink: "ssh-copy-id" },
      { category: "Backup",             feature: "Exportar / importar backup de servidores",           mobile: "yes",     termux: "via termux-backup", termius: "cofre na nuvem Pro", connectbot: "JSON", serverbox: "yes", blink: "iCloud (Sincronização opcional)" },
      { category: "Backup",             feature: "Arquivo de backup local criptografado",              mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Backup",             feature: "Sem conta obrigatória",                              mobile: "yes",     termux: "yes",          termius: "parcial", connectbot: "yes", serverbox: "yes", blink: "yes" },
      { category: "Privacidade e custo", feature: "SSH, SFTP e encaminhamento de portas locais gratuitos",                                   mobile: "yes",     termux: "OpenSSH",          termius: "Starter", connectbot: "SSH + Túneis", serverbox: "yes", blink: "Teste grátis" },
      { category: "Privacidade e custo", feature: "Sem anúncios",                                      mobile: "yes",     termux: "yes",          termius: "yes", connectbot: "yes", serverbox: "yes", blink: "Sem documentação" },
      { category: "Privacidade e custo", feature: "Opção de desativar analytics",                      mobile: "yes", termux: "sem analytics", termius: "parcial", connectbot: "GitHub · sem analytics", serverbox: "yes", blink: "Sem documentação" },
      { category: "Privacidade e custo", feature: "Dados apenas locais (sem sincronização em nuvem)",  mobile: "yes",     termux: "yes",          termius: "Starter", connectbot: "Backup (Android)", serverbox: "Sincronização opcional", blink: "Sincronização opcional" },
      { category: "Privacidade e custo", feature: "Tela segura (bloquear captura de tela)",            mobile: "Android · iOS (gravação e espelhamento)",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Eternal Terminal (sessões resilientes)",             mobile: "yes",     termux: "via CLI",      termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Instalação automática do etserver via SSH",          mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Gerenciador de sessões tmux",                        mobile: "yes",     termux: "via CLI",      termius: "no", connectbot: "via CLI", serverbox: "yes", blink: "via CLI" },
      { category: "Sessões", feature: "Busca de sessões do tmux por etiqueta", mobile: "Android · iOS (TestFlight)", termux: "Sem documentação", termius: "Sem documentação", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Sessões",            feature: "Gerenciadores de sessões herdr e Zellij",            mobile: "yes"    , termux: "via CLI",      termius: "no", connectbot: "via CLI", serverbox: "via CLI", blink: "via CLI" },
      { category: "Sessões",            feature: "Respostas com um toque a um agente bloqueado",       mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "Sem documentação", blink: "Sem documentação" },
      { category: "Plugins",            feature: "Suporte a plugins",                               mobile: "yes",     termux: "via pacotes",  termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" },
      { category: "Plugins",            feature: "Catálogo de plugins com instalação sob demanda",     mobile: "yes",     termux: "no",           termius: "no", connectbot: "Sem documentação", serverbox: "yes", blink: "Sem documentação" }
    ],
    agentAppsHeading: "Mobile SSH vs apps de agentes de programação de IA",
    agentAppsIntro:
      "O Mobile SSH se conecta diretamente por SSH. Android e iOS compartilham as etiquetas das sessões do tmux quando usam o mesmo servidor e socket. No Chat do Android, coloque mensagens na fila enquanto o Claude Code ou o Codex trabalha ou aguarda aprovação. O Chat envia as mensagens em ordem para a conversa original e pausa a fila se você trocar de conversa ou perder a conexão.",
    agentAppsRows: [
      { feature: "Chat com o agente ou transcrição ao vivo", mobile: "Android · Claude Code, Codex", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "Pro", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Enfileirar mensagens enquanto o agente trabalha", mobile: "Android · 16 por painel", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "claude.ai/code", onepilot: "Não documentado", happy: "Happy Agent", moshi: "Cursor CLI · Pro", orca: "Chat", t3code: "yes", paseo: "yes" },
      { feature: "Compatível com vários agentes de programação", mobile: "yes", cursor: "Grok Build", copilot: "Copilot, Claude, Codex", chatgpt: "Apenas Codex", claude: "Apenas Claude Code", onepilot: "yes", happy: "Claude Code, Codex, Gemini, Grok + ACP", moshi: "yes", orca: "yes", t3code: "Provedores compatíveis", paseo: "Provedores compatíveis + ACP" },
      { feature: "Executa na sua própria máquina (não na nuvem de um fornecedor)", mobile: "yes", cursor: "Grok Build TUI", copilot: "Copilot CLI", chatgpt: "Codex Remote", claude: "Remote Control", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "SSH direto — sem retransmissão na nuvem", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "no", t3code: "Somente no computador", paseo: "Somente no computador/CLI" },
      { feature: "Terminal SSH de uso geral (executa qualquer comando)", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "yes", orca: "Terminal do computador pareado", t3code: "Terminal da máquina pareada", paseo: "Terminal pelo daemon" },
      { feature: "Transferência de arquivos SFTP", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "Não documentado", happy: "no", moshi: "Documentação contraditória", orca: "Somente no computador", t3code: "Não documentado", paseo: "Não documentado" },
      { feature: "Encaminhamento local de portas", mobile: "yes", cursor: "Não documentado", copilot: "Não documentado", chatgpt: "no", claude: "no", onepilot: "yes", happy: "no", moshi: "Prévias de desenvolvimento (Pro)", orca: "Somente no computador", t3code: "Somente no computador", paseo: "Prévias de serviços HTTP" },
      { feature: "Gerenciador de sessões tmux", mobile: "yes", cursor: "Não documentado", copilot: "Não documentado", chatgpt: "no", claude: "no", onepilot: "Não documentado", happy: "no", moshi: "Pro", orca: "Não documentado", t3code: "Não documentado", paseo: "Não documentado" },
      { feature: "Funciona com um agente que você mesmo instalou", mobile: "yes", cursor: "Grok Build", copilot: "Copilot CLI", chatgpt: "Codex", claude: "Claude Code", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Alertas do agente (quando um agente conectado precisa de uma resposta)", mobile: "yes", cursor: "yes", copilot: "Não documentado", chatgpt: "yes", claude: "yes", onepilot: "yes", happy: "yes", moshi: "yes", orca: "yes", t3code: "Conta T3 Connect", paseo: "yes" },
      { feature: "Aprovar/negar prompts do agente com um toque", mobile: "yes", cursor: "Permitir uma vez (TUI)", copilot: "Copilot CLI", chatgpt: "yes", claude: "yes", onepilot: "Claude Code", happy: "yes", moshi: "Pro após o período de teste", orca: "Agentes compatíveis", t3code: "yes", paseo: "Agentes compatíveis" },
      { feature: "Zero configuração de servidor ou SSH", mobile: "no", cursor: "Cloud Agents", copilot: "yes", chatgpt: "Codex Cloud", claude: "claude.ai/code", onepilot: "no", happy: "Pareamento com computador", moshi: "no", orca: "Pareamento com computador", t3code: "Servidor + pareamento", paseo: "Daemon + pareamento" },
      { feature: "Android e iOS", mobile: "yes", cursor: "yes", copilot: "yes", chatgpt: "yes", claude: "yes", onepilot: "Apenas iOS", happy: "yes", moshi: "yes", orca: "yes", t3code: "yes", paseo: "yes" },
      { feature: "Sem conta obrigatória", mobile: "yes", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "yes", happy: "yes", moshi: "yes", orca: "LAN/Tailscale; Relay exige conta", t3code: "LAN/Tailscale; T3 Connect exige conta", paseo: "yes" },
      { feature: "Sem paywall Pro (todos os recursos gratuitos)", mobile: "yes", cursor: "no", copilot: "Copilot Free · Chat", chatgpt: "nível gratuito", claude: "no", onepilot: "no", happy: "nível gratuito", moshi: "no", orca: "yes", t3code: "nível gratuito", paseo: "yes" },
      { feature: "Código aberto", mobile: "Apache 2.0", cursor: "no", copilot: "no", chatgpt: "no", claude: "no", onepilot: "no", happy: "MIT", moshi: "no", orca: "MIT", t3code: "MIT", paseo: "Apache 2.0" }
    ],
    agentAppsNote:
      "O Chat exige Python 3.8 ou posterior no servidor. Para enviar mensagens ou arquivos, você também precisa dos hooks do agente. Happy, Orca, T3 Code e Paseo se conectam a um software auxiliar. O ChatGPT (Codex Remote) e o Claude (Remote Control) permitem controlar seus respectivos agentes em execução no seu computador.",
    agentAppsSourcesNote: "O Grok Build (Cursor) exige um plano com Cloud Agents. O Remote Control pode executar ferramentas no seu computador. No GitHub Mobile, você pode aprovar solicitações de uma sessão local do Copilot CLI. Conforme as políticas da organização, os planos pagos do Copilot permitem tarefas na nuvem, executores auto-hospedados do GitHub Actions e versões prévias do Claude e do Codex. O Moshi cita SFTP no Google Play e documenta o envio de arquivos por SCP. Os provedores de agentes podem cobrar à parte. Verificado em 31 de dezembro de 2026.",
  },
  privacy: {
    metaTitle: "Política de Privacidade | Mobile SSH",
    metaDescription:
      "Como o Mobile SSH trata dados salvos, identidades de servidores, backups, tráfego SSH e VPN, arquivos, voz, modelos de prompt, análises e permissões no Android e iOS.",
    eyebrow: "Privacidade",
    h1: "Política de Privacidade",
    intro:
      "O Mobile SSH guarda sua configuração no dispositivo e conecta aos servidores e serviços que você escolhe. Não exige conta Mobile SSH nem sincronização em nuvem. Os clientes VPN opcionais do Android e do iOS também encaminham tráfego selecionado do dispositivo pelos servidores configurados. No Android, o assistente de voz experimental pode executar um modelo de fala no seu telefone, e os modelos de prompt experimentais podem rodar de forma agendada nos seus próprios servidores; ambos ficam desligados até você ativá-los.",
    sections: [
      {
        heading: "Informações armazenadas no seu dispositivo",
        body: "Os dados salvos incluem perfis de servidores, credenciais, chaves privadas, identidades de hosts, hosts intermediários, regras de túneis, snapshots de sessões, histórico de login, caminhos, permissões de pastas e configurações. O Android e o iOS também armazenam configurações VPN/proxy e seus segredos. Os segredos do iOS usam o Keychain. O Android criptografa o inventário com uma chave protegida pelo Keystore, mas pode salvá-lo em texto simples se a criptografia estiver indisponível; o armazenamento de perfis WireGuard, Shadowsocks e OpenVPN exige criptografia. O backup em nuvem do Android está desativado. Logs de depuração opcionais ficam armazenados localmente. O Android também armazena modelos de prompt e rascunhos (criptografados), páginas recentes do Chat com agentes de programação e resultados de execuções de prompts (guardados por até 30 dias, fora dos backups), favoritos e histórico do navegador integrado, credenciais de nuvem que você pede para a Configuração de VPN lembrar (criptografadas com Keystore, nunca entregues a plugins) e qualquer modelo de fala que você baixar."
      },
      {
        heading: "Informações enviadas pela rede",
        body: "A autenticação SSH vai aos servidores e hosts intermediários configurados após a verificação de suas identidades. O tráfego de terminal, SFTP, VNC e encaminhamento vai aos destinos escolhidos. Catálogos e downloads de plugins acessam suas fontes configuradas. Perfis VPN/proxy no Android e iOS podem enviar tráfego de outros aplicativos e DNS pelos seus servidores SSH, WireGuard, Shadowsocks ou OpenVPN, conforme as rotas escolhidas. Esse tráfego não é enviado à análise ou ao armazenamento em nuvem do Mobile SSH. Quando você toca em Baixar para um modelo de fala no dispositivo, o app busca o arquivo no Hugging Face; o Hugging Face recebe uma solicitação de download comum, não sua voz, seus servidores nem suas credenciais. Com o plugin opcional Configuração de VPN, o app usa as credenciais de nuvem que você informa para enviar solicitações que criam, verificam ou excluem servidores diretamente do telefone para o provedor de nuvem escolhido."
      },
      { heading: "Conexões diretas (Android)", body: "O Telnet envia senhas e dados sem criptografia. Use-o apenas em uma rede confiável. As credenciais SSH salvas ficam separadas." },
      { heading: "Assistente de voz no Android (experimental)", body: "O assistente de voz é experimental e vem desativado; ele não faz nada até você ativá-lo nas Configurações. O microfone grava somente enquanto uma conversa iniciada por você está ativa, enquanto você segura um botão de microfone ou enquanto grava um perfil de voz; o Android mostra uma notificação enquanto uma conversa pode ouvir. Com o Gemma neste telefone, a fala é reconhecida e respondida no dispositivo: áudio e transcrições não são enviados ao Mobile SSH, a um servidor de voz nem ao Google. Os comandos que o Gemma propõe rodam apenas no servidor que a conversa controla e só depois da sua confirmação, exceto uma lista curta de verificações somente leitura. Um prompt que você dita para o Claude Code ou o Codex só é digitado nesse agente no seu servidor depois que você o confirma ou toca em Enviar; o agente então o trata como um prompt digitado no terminal dele e o envia ao provedor dele, com a sua conta. As respostas são faladas por vozes de conversão de texto em fala instaladas no seu telefone; se faltar alguma, o app pode pedir ao mecanismo de fala do telefone que a baixe. Com um servidor de voz seu, áudio, transcrições e respostas vão para esse servidor: pela sua conexão SSH se o app o instalou em um dos seus servidores salvos, ou por uma conexão criptografada (wss) se você digitar o endereço de um servidor de voz personalizado. Esse servidor pode enviá-los aos provedores de fala ou de IA configurados nele, sob os termos deles. Se você usar a voz da ElevenLabs, o telefone usa a chave de API salva no plugin ElevenLabs para obter um token de uso único da ElevenLabs e repassa apenas esse token ao seu servidor de voz, que envia o texto da resposta à ElevenLabs para ser falado. O reconhecimento de fala do Android e a digitação por voz do teclado são feitos pelo provedor de fala do seu telefone, que pode usar serviços online. Um perfil de voz para reconhecer sua voz é enviado apenas ao seu servidor de voz e fica guardado lá. O áudio de voz nunca vai para as análises; gravações de depuração só o incluem se você ativar isso separadamente." },
      { heading: "Modelos de prompt no Android (experimental)", body: "Os modelos de prompt são um recurso experimental que fica desligado até você ativá-lo nas Configurações. Os modelos são armazenados criptografados no telefone e não entram nos backups. Quando um servidor salvo tem modelos, o app instala um pequeno programa auxiliar na sua pasta pessoal desse servidor e adiciona uma linha marcada ao seu crontab de usuário, que o executa a cada minuto. O auxiliar guarda cópias dos modelos e dos resultados no servidor e os executa com a ferramenta de linha de comando Claude Code ou Codex já instalada e conectada lá; essa ferramenta envia o prompt e os arquivos que lê ao provedor dela, com a sua conta e sob os termos desse provedor. As execuções são somente leitura. O telefone sincroniza os modelos e lê os resultados por SSH quando você se conecta, e guarda os resultados criptografados por até 30 dias. Escrever ou revisar um modelo com o Gemma acontece no telefone. Remover do servidor apaga o auxiliar e sua linha do crontab, e também pode apagar os modelos e o histórico de execuções guardados no servidor. O Mobile SSH não recebe seus modelos, prompts nem resultados." },
      { heading: "Chat com agentes de programação no Android", body: "Para mostrar conversas do Claude Code ou do Codex, o app envia um pequeno programa auxiliar ao seu servidor e lê lá, por SSH, os arquivos de sessão dos agentes. O auxiliar pode guardar em cache páginas de conversa na sua pasta pessoal, e o telefone mantém as páginas recentes no armazenamento privado do app por até 30 dias, fora dos backups. Se você instalar os hooks dos agentes, o auxiliar adiciona entradas do Mobile SSH às configurações de hooks dos agentes nesse servidor. O texto que você envia pelo Chat é entregue a esse agente no seu servidor, que o trata como um prompt digitado no terminal dele. As mensagens ficam na memória do painel até serem enviadas ou removidas. Fechar o painel limpa a fila." },
      { heading: "Configuração de VPN na nuvem no Android", body: "O plugin opcional Configuração de VPN cria um servidor WireGuard em uma conta de nuvem sua. As credenciais que você informa são usadas pelo próprio app para assinar solicitações apenas para esse provedor; plugins não as recebem. Se você escolher lembrá-las, elas ficam guardadas neste dispositivo com criptografia do Android Keystore. O servidor, a configuração dele e eventuais cobranças pertencem à sua conta de nuvem até você excluí-los. Uma configuração de cliente exportada ou um código QR contém uma chave privada." },
      {
        heading: "Transferência de arquivos e acesso ao armazenamento",
        body: "A transferência usa pastas e arquivos selecionados, sem permissão ampla de armazenamento. O Android mantém acesso à pasta autorizada. O iOS pode usar a pasta do aplicativo ou lembrar uma pasta escolhida em Arquivos, e importa documentos, fotos e arquivos compartilhados pelas interfaces do sistema. O provedor de arquivos escolhido pode guardar dados em sua própria nuvem. Abrir ou compartilhar um arquivo o envia ao aplicativo ou destino que você escolher."
      },
      {
        heading: "Logs e solução de problemas",
        body: "As tentativas de login são registradas localmente durante as conexões. A gravação de depuração é opcional: o gravador Android avisa que os diagnósticos incluem todas as teclas digitadas, inclusive senhas, e exporta um arquivo compactado. Os logs iOS registram endereços, falhas, reconexões, mudanças de rede e diagnósticos tmux. Revise-os antes de compartilhar: podem revelar detalhes dos servidores e, no Android, segredos digitados."
      },
      { heading: "Análise de uso", body: "Android e iOS exigem consentimento explícito em cada dispositivo. Os backups não transferem essa autorização. Quando a análise está ativada, o Mobile SSH no Android envia ao Aptabase interações com recursos (incluindo uso de VPN/proxy e tipo de multiplexador de terminal), diagnósticos de conexão, versões do aplicativo e do sistema operacional, modelo do dispositivo, idioma e um ID temporário de sessão por HTTPS para melhorar o aplicativo. O iOS envia dados semelhantes do dispositivo e da sessão ao abrir o app, iniciar conexões, gerar chaves, trocar de multiplexador ou abrir áreas de trabalho remotas. A atividade da VPN fica de fora. O Aptabase processa o endereço IP e o User-Agent da solicitação para determinar o país ou a região e um identificador pseudônimo diário; ele não armazena o endereço IP original nem o User-Agent com os dados de análise. Os eventos não incluem tráfego de navegação, consultas DNS, endereços de servidores, nomes de usuário, credenciais, comandos, conteúdo de arquivos, áudio de voz, transcrições, prompts nem modelos de prompt. Todos os recursos funcionam sem análise. Desativar a análise nas configurações interrompe a coleta, limpa eventos pendentes e tenta cancelar solicitações em andamento. Os dados já recebidos pelo Aptabase permanecem. Consulte o [acordo de processamento de dados do Aptabase](https://aptabase.com/legal/dpa)." },
      {
        "heading": "Backups que você exporta",
        "body": "No Android e no iOS, backups completos incluem inventário, configurações e perfis de VPN e proxy com seus segredos. Uma frase secreta criptografa o arquivo; sem ela, senhas e chaves privadas ficam em texto simples. Você escolhe onde salvá-lo ou compartilhá-lo. Confiança em hosts SSH, sessões ativas e acesso a pastas concedido pelo sistema são excluídos. A prévia de importação mostra quais seções e preferências de segurança serão aplicadas. Modelos de prompt, modelos de fala baixados, configurações do host de voz, credenciais da Configuração de VPN e o histórico em cache do Chat ou das execuções não são incluídos. As configurações do modo de conexão lenta e de USB HID ficam no aparelho original e não entram nos backups do Android."
      },
      {
        "heading": "Roteamento VPN no Android",
        "body": "O roteamento VPN requer consentimento do Android e continua até ser parado ou encerrado pelo sistema. Só um VPN do dispositivo funciona por vez; um proxy SOCKS local pode coexistir com outro VPN. O roteamento SSH transporta TCP e DNS, bloqueando outros pacotes UDP atribuídos a SSH. Parar, trocar ou encerrar o aplicativo termina a proteção do VPN anterior; o Mobile SSH não garante VPN sempre ativo nem bloqueio de conexões fora do VPN."
      },
      { heading: "Assistente de voz (iOS)", body: "No modo local, o ditado e as respostas ficam no dispositivo. No modo servidor, as mensagens vão por SSH ao seu serviço de voz. O compartilhamento da saída visível do terminal vem ativado. Desative-o para dados confidenciais. A Siri pode abrir o assistente. A ação separada para perguntas offline não acessa o terminal. A Siri pode processar a fala online." }
    ],
    permissionsHeading: "Permissões",
    permissions: [
      { label: "Internet", body: "usada para conexões SSH, transferência de arquivos, desktops, VPN e plugins, além da análise quando ativada." },
      { label: "Wake lock e Wi-Fi lock", body: "usados no Android para manter as sessões SSH ativas enquanto o dispositivo dorme." },
      { label: "Serviço em primeiro plano e notificações", body: "usados no Android para gerenciar conexões ativas em segundo plano; no iOS, as notificações são usadas para os alertas de agente." },
      { label: "Acesso a arquivos", body: "concedido pelos seletores de pastas, documentos e fotos do sistema; o iOS pode lembrar uma pasta externa em Arquivos. Nenhuma plataforma pede acesso irrestrito ao armazenamento." },
      {
        "label": "Consentimento VPN (Android / iOS)",
        "body": "necessário antes de um cliente VPN integrado encaminhar tráfego do dispositivo. Um proxy apenas SOCKS não ocupa a conexão VPN do dispositivo. O iOS pede permissão à parte para instalar a configuração da VPN. Restaurar um backup não concede consentimento para usar a VPN."
      },
      {
        "label": "USB e NFC (Android)",
        "body": "usados para comunicação com uma chave de segurança FIDO2 física para registro ou assinatura SSH, com autorização USB e confirmação por toque/PIN quando necessárias."
      },
      { label: "Serial USB / UART · USB HID (Android)", body: "O Android pede acesso a cada adaptador USB ou dispositivo HID. O app processa os relatórios HID localmente e apaga o histórico exibido ao desconectar." },
      { label: "Bluetooth (Android)", body: "A permissão de dispositivos próximos permite selecionar e conectar um dispositivo Bluetooth Classic SPP pareado. O app não procura novos dispositivos nem solicita sua localização." },
      { label: "Microfone (Android)", body: "usado apenas em conversas por voz e no apertar para falar que você inicia, e para gravar um perfil de voz. Uma notificação aparece enquanto uma conversa pode ouvir." },
      { label: "Configurações de áudio (Android)", body: "usadas para tocar o assistente pelo telefone, alto-falante, fone de ouvido ou áudio do carro." },
      { label: "Assistente padrão (Android, opcional)", body: "se você escolher o Mobile SSH como assistente do telefone, um toque longo no fone pode iniciar ou retomar uma conversa, inclusive com o telefone bloqueado; o texto da conversa fica oculto até você desbloquear." },
      { label: "Transferência de dados em segundo plano (Android)", body: "mantém uma configuração de VPN guiada em andamento quando você sai da tela dela." },
      { label: "Microfone (iOS)", body: "Permita o acesso ao microfone e ao reconhecimento de fala nos Ajustes do iOS para usar o ditado ou digite sua mensagem. Serviço de voz SSH · Revise o texto antes de enviar. O ditado usa o reconhecimento de fala da Apple e pode enviar áudio à Apple." }
    ],
    securityHeading: "Responsabilidades de segurança",
    securityBody:
      "Proteja o dispositivo e os backups exportados. Para verificar uma nova chave de host SSH, desative a confiança automática no Android ou iOS antes da primeira conexão. Confirme a impressão digital com o administrador por um canal confiável. Investigue mudanças de chave antes de substituir uma identidade salva. Tela segura bloqueia capturas e gravação no Android; no iOS, oculta a prévia no seletor de apps e gravação/espelhamento, mas não bloqueia capturas manuais.",
    contactHeading: "Contato",
    contactBody: "Contato de suporte: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  },
  docsIndex: {
    metaTitle: "Documentação | Mobile SSH",
    metaDescription: "Documentação para usuários finais do Mobile SSH no Android e no iOS.",
    eyebrow: "Guia do usuário",
    h1: "Documentação do Mobile SSH",
    intro:
      "Guias para identidades SSH e hosts intermediários, terminais e VNC, gerenciadores de multiplexadores, SFTP, backups, túneis locais e clientes VPN Android, com as diferenças entre plataformas explicadas.",
    cards: [
      { slug: "getting-started",  title: "Primeiros passos",           text: "Instale, verifique identidades de servidores, configure hosts intermediários e chaves e faça backup da sua configuração." },
      { slug: "terminal",         title: "Terminal",                   text: "Use controles de terminal, tmux, herdr, Zellij, alertas de agentes e desktops VNC." },
      { slug: "file-transfer",    title: "Transferência de arquivos",  text: "Transfira arquivos, lembre pastas e compartilhe arquivos com sessões ou outros aplicativos." },
      { slug: "port-forwarding",  title: "Encaminhamento de portas",   text: "Configure túneis locais e SSH VPN, SOCKS5, WireGuard, Shadowsocks e OpenVPN no Android." },
      { slug: "troubleshooting",  title: "Solução de problemas",       text: "Diagnostique problemas de identidade, hosts intermediários, terminal, transferência, backup e VPN." },
      {"slug":"cloud-vpn","title":"Máquinas virtuais na nuvem e wg-easy","text":"Crie uma máquina virtual com IP público, conecte-se por SSH e instale o wg-easy, com explicações sobre disponibilidade dos plugins e remoção dos recursos."}
    ]
  },
  docsNav: {
    home: "Início dos docs",
    gettingStarted: "Primeiros passos",
    terminal: "Terminal",
    fileTransfer: "Transferência de arquivos",
    portForwarding: "Encaminhamento de portas",
    troubleshooting: "Solução de problemas",
    cloudVpn: "Máquinas virtuais na nuvem e wg-easy"
  },
  about: {
    metaTitle: "Sobre | Mobile SSH",
    metaDescription: "Sobre o Mobile SSH: versão, autor, licença e avisos de código aberto do cliente SSH para Android e iOS.",
    eyebrow: "Sobre",
    h1: "Sobre o Mobile SSH",
    intro: "SSH, SFTP, VPN, VNC e gerenciadores de multiplexadores para Android e iOS, com backups locais, identidades verificadas e hosts intermediários. O Android também inclui suporte a chaves de segurança físicas.",
    appHeading: "Sobre o app",
    versionLabel: "Versão",
    iosChannel: "Beta privado no TestFlight",
    authorLabel: "Autor",
    authorValue: "Dmitry Kozlov",
    licenseLabel: "Licença",
    licenseValue: "Apache 2.0",
    websiteLabel: "Site",
    privacyLabel: "Política de Privacidade",
    privacyLinkText: "Política de Privacidade",
    noticesHeading: "Avisos de código aberto",
    noticesIntro: "O Mobile SSH é construído sobre as bibliotecas de código aberto e os componentes de terceiros a seguir. Cada um é usado sob a respectiva licença.",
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
    openvpnSourceHeading: "Código-fonte do OpenVPN",
    openvpnSourceBody: "O OpenVPN 3 Core é usado sob MPL 2.0. Baixe o código-fonte coberto e as versões exatas das dependências, os textos das licenças e as informações de compilação nativa.",
    openvpnSourceLabel: "Baixar arquivo de código-fonte",
    certificatesHeading: "Certificados",
    apkCertificateLabel: "Certificado de assinatura do APK de instalação direta (PEM)",
    apkCertificateBody: "Este certificado público identifica quem assina o APK de instalação direta do Mobile SSH. O Google Play pode assinar os downloads com outro certificado.",
    serverCertificateBody: "Os certificados dos servidores SSH e VPN devem vir do administrador do servidor ou provedor de VPN. Verifique suas impressões digitais por um canal confiável; este certificado de assinatura não é uma CA de VPN.",
    signingHelpLabel: "Documentação de assinatura do Android",
    contactHeading: "Contato",
    contactBody: "Contato de suporte: [mobile.ssh.info@gmail.com](mailto:mobile.ssh.info@gmail.com)."
  }
};
