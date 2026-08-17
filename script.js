// Controle do Menu Mobile Responsivo
function toggleMenuMobile() {
    const nav = document.getElementById('navContainer');
    nav.classList.toggle('active');
}

function fecharMenuMobile() {
    const nav = document.getElementById('navContainer');
    if (nav.classList.contains('active')) {
        nav.classList.remove('active');
    }
}

// Dicionário Multilíngue (PT, EN, ES, JA)
const traducoes = {
    pt: {
        "nav-home": "Início", "nav-destaques": "Ofertas", "nav-sobre": "Empresa", "nav-feed": "Feed", "nav-orcamento": "Orçamento",
        "btn-add": "Publicar Carro", "btn-share": "Compartilhar", "btn-login": "Entrar",
        "hero-title": "O Futuro do Design Automotivo",
        "hero-subtitle": "Transformando conceitos em realidade com precisão, aerodinâmica e elegância.",
        "hero-btn": "Solicitar Orçamento",
        "ads-badge": "Serviços & Parcerias", "ads-title": "Destaques e Pacotes Exclusivos",
        "sobre-title": "Sobre a Apex Design",
        "sobre-desc1": "Fundada em 2020, a Apex Design Automotivo é um estúdio especializado em desenvolvimento conceitual, modelagem 3D, simulação aerodinâmica CFD e customização de alta performance.",
        "sobre-desc2": "Unimos a engenharia de precisão com a arte automotiva, entregando projetos sob medida para marcas e colecionadores.",
        "stat-1": "Projetos Entregues", "stat-2": "Modelagem em 3D", "stat-3": "No Mercado",
        "feed-title": "Feed de Conceitos e Membros", "orcamento-title": "Solicite um Orçamento de Projeto",
        "orcamento-subtitle": "Preencha os detalhes abaixo e nossa equipe de designers entrará em contato.",
        "lbl-nome": "Seu Nome", "lbl-contato": "Seu E-mail / WhatsApp", "lbl-tipo": "Tipo de Projeto",
        "opt-select": "Selecione uma opção...", "lbl-detalhes": "Detalhes da Ideia", "btn-enviar-orc": "Enviar Solicitação",
        "login-title": "Área do Cliente", "lbl-senha": "Senha", "btn-entrar": "Acessar Conta",
        "pub-title": "Publicar Seu Veículo", "pub-nome": "Nome / Modelo do Carro", "pub-potencia": "Potência (cv)",
        "pub-ano": "Ano do Modelo", "pub-desc": "Descrição do Projeto", "pub-file": "Carregar Imagem",
        "pub-url": "Ou cole a URL da Imagem", "pub-btn": "Publicar no Feed", "config-title": "Painel de Configurações",
        "cfg-pref": "Preferências do Sistema", "config-theme": "Aparência / Tema", "theme-dark": "Escuro", "theme-light": "Claro", "config-lang": "Idioma do Site",
        "share-title": "Compartilhar Site", "share-subtitle": "Escolha como deseja compartilhar:", "btn-copy": "Copiar Link", "ai-btn": "Suporte IA"
    },
    en: {
        "nav-home": "Home", "nav-destaques": "Offers", "nav-sobre": "About", "nav-feed": "Feed", "nav-orcamento": "Quote",
        "btn-add": "Post Car", "btn-share": "Share", "btn-login": "Login",
        "hero-title": "The Future of Automotive Design",
        "hero-subtitle": "Transforming concepts into reality with precision, aerodynamics, and elegance.",
        "hero-btn": "Request a Quote",
        "ads-badge": "Services & Deals", "ads-title": "Featured Packages & Offers",
        "sobre-title": "About Apex Design",
        "sobre-desc1": "Founded in 2020, Apex Automotive Design is a studio specialized in conceptual development, 3D modeling, CFD aerodynamics, and performance customization.",
        "sobre-desc2": "We combine precision engineering with automotive art, delivering custom projects for global clients.",
        "stat-1": "Projects Delivered", "stat-2": "3D Modeling", "stat-3": "Years Active",
        "feed-title": "Concepts & Member Feed", "orcamento-title": "Request a Project Quote",
        "orcamento-subtitle": "Fill in the details below and our design team will contact you.",
        "lbl-nome": "Your Name", "lbl-contato": "Email / WhatsApp", "lbl-tipo": "Project Type",
        "opt-select": "Select an option...", "lbl-detalhes": "Project Details", "btn-enviar-orc": "Send Request",
        "login-title": "Client Portal", "lbl-senha": "Password", "btn-entrar": "Sign In",
        "pub-title": "Publish Your Vehicle", "pub-nome": "Car Name / Model", "pub-potencia": "Power (hp)",
        "pub-ano": "Model Year", "pub-desc": "Project Description", "pub-file": "Upload Image",
        "pub-url": "Or paste Image URL", "pub-btn": "Publish to Feed", "config-title": "Settings Panel",
        "cfg-pref": "System Preferences", "config-theme": "Appearance / Theme", "theme-dark": "Dark", "theme-light": "Light", "config-lang": "Website Language",
        "share-title": "Share Website", "share-subtitle": "Choose how you want to share:", "btn-copy": "Copy Link", "ai-btn": "AI Support"
    },
    es: {
        "nav-home": "Inicio", "nav-destaques": "Ofertas", "nav-sobre": "Empresa", "nav-feed": "Feed", "nav-orcamento": "Presupuesto",
        "btn-add": "Publicar Coche", "btn-share": "Compartir", "btn-login": "Entrar",
        "hero-title": "El Futuro del Diseño Automotriz",
        "hero-subtitle": "Transformando conceptos en realidad con precisión, aerodinámica y elegancia.",
        "hero-btn": "Solicitar Presupuesto",
        "ads-badge": "Servicios & Ofertas", "ads-title": "Paquetes y Destacados",
        "sobre-title": "Sobre Apex Design",
        "sobre-desc1": "Fundada en 2020, Apex Design Automotriz es un estudio especializado en desarrollo conceptual, modelado 3D e ingeniería aerodinámica.",
        "sobre-desc2": "Combinamos la ingeniería de precisión con el arte automotriz, entregando proyectos a medida.",
        "stat-1": "Proyectos Entregados", "stat-2": "Modelado 3D", "stat-3": "Años Activos",
        "feed-title": "Feed de Conceptos y Miembros", "orcamento-title": "Solicite un Presupuesto",
        "orcamento-subtitle": "Complete los detalles a continuación y nos pondremos en contacto.",
        "lbl-nome": "Su Nombre", "lbl-contato": "Correo / WhatsApp", "lbl-tipo": "Tipo de Proyecto",
        "opt-select": "Seleccione una opción...", "lbl-detalhes": "Detalles de la Idea", "btn-enviar-orc": "Enviar Solicitud",
        "login-title": "Área de Clientes", "lbl-senha": "Contraseña", "btn-entrar": "Iniciar Sesión",
        "pub-title": "Publicar su Vehículo", "pub-nome": "Nombre / Modelo", "pub-potencia": "Potencia (CV)",
        "pub-ano": "Año del Modelo", "pub-desc": "Descripción del Proyecto", "pub-file": "Subir Imagen",
        "pub-url": "O pegar URL de Imagen", "pub-btn": "Publicar en el Feed", "config-title": "Panel de Configuración",
        "cfg-pref": "Preferencias del Sistema", "config-theme": "Apariencia / Tema", "theme-dark": "Oscuro", "theme-light": "Claro", "config-lang": "Idioma del Sitio",
        "share-title": "Compartir Sitio", "share-subtitle": "Elija cómo desea compartir:", "btn-copy": "Copiar Enlace", "ai-btn": "Soporte IA"
    },
    ja: {
        "nav-home": "ホーム", "nav-destaques": "オファー", "nav-sobre": "会社概要", "nav-feed": "フィード", "nav-orcamento": "お見積り",
        "btn-add": "車を投稿", "btn-share": "共有", "btn-login": "ログイン",
        "hero-title": "自動車デザインの未来",
        "hero-subtitle": "精度、空力性能、優雅さを備えたコンセプトの実現。",
        "hero-btn": "見積もりを依頼",
        "ads-badge": "サービス＆プロモーション", "ads-title": "注目の限定パッケージ",
        "sobre-title": "Apex Designについて",
        "sobre-desc1": "2020年に設立されたApex Designは、コンセプト開発、3Dモデリング、CFD流体解析を専門とするスタジオです。",
        "sobre-desc2": "精密工学と自動車アートを融合させ、お客様専用のカスタムプロジェクトを提供します。",
        "stat-1": "実績件数", "stat-2": "3Dモデリング", "stat-3": "創業年数",
        "feed-title": "コンセプト＆メンバーフィード", "orcamento-title": "プロジェクト見積もり依頼",
        "orcamento-subtitle": "詳細を入力してください。デザインチームよりご連絡いたします。",
        "lbl-nome": "お名前", "lbl-contato": "メール / WhatsApp", "lbl-tipo": "プロジェクトの種類",
        "opt-select": "選択してください...", "lbl-detalhes": "詳細アイデア", "btn-enviar-orc": "送信する",
        "login-title": "クライアントエリア", "lbl-senha": "パスワード", "btn-entrar": "ログイン",
        "pub-title": "愛車を投稿", "pub-nome": "車種 / モデル名", "pub-potencia": "馬力 (hp)",
        "pub-ano": "年式", "pub-desc": "プロジェクト説明", "pub-file": "画像をアップロード",
        "pub-url": "または画像URLを貼り付け", "pub-btn": "フィードに投稿", "config-title": "設定パネル",
        "cfg-pref": "システム設定", "config-theme": "外観 / テーマ", "theme-dark": "ダーク", "theme-light": "ライト", "config-lang": "言語設定",
        "share-title": "サイトを共有", "share-subtitle": "共有方法を選択してください:", "btn-copy": "リンクをコピー", "ai-btn": "AIサポート"
    }
};

// Controle dos Modais
function abrirModal() { document.getElementById('modalLogin').style.display = 'flex'; }
function fecharModal() { document.getElementById('modalLogin').style.display = 'none'; }

function abrirModalCarro() { document.getElementById('modalCarro').style.display = 'flex'; }
function fecharModalCarro() { 
    document.getElementById('modalCarro').style.display = 'none'; 
    document.getElementById('imagePreviewContainer').style.display = 'none';
}

function abrirModalConfig() { document.getElementById('modalConfig').style.display = 'flex'; }
function fecharModalConfig() { document.getElementById('modalConfig').style.display = 'none'; }

function abrirModalShare() { document.getElementById('modalShare').style.display = 'flex'; }
function fecharModalShare() { document.getElementById('modalShare').style.display = 'none'; }

window.onclick = function(event) {
    ['modalLogin', 'modalCarro', 'modalConfig', 'modalShare'].forEach(id => {
        const m = document.getElementById(id);
        if (event.target === m) m.style.display = 'none';
    });
}

// Prévia de Imagem
function previewImagem(event) {
    const previewContainer = document.getElementById('imagePreviewContainer');
    const previewImg = document.getElementById('imagePreview');
    const file = event.target.files[0];

    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            previewContainer.style.display = 'block';
        }
        reader.readAsDataURL(file);
    }
}

// Tema Claro / Escuro
function alterarTema(tema) {
    const btnDark = document.getElementById('btnThemeDark');
    const btnLight = document.getElementById('btnThemeLight');

    if (tema === 'light') {
        document.body.classList.add('light-theme');
        btnLight.classList.add('active');
        btnDark.classList.remove('active');
    } else {
        document.body.classList.remove('light-theme');
        btnDark.classList.add('active');
        btnLight.classList.remove('active');
    }
}

// Idioma
function alterarIdioma(lang) {
    const dicionario = traducoes[lang];
    if (!dicionario) return;

    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const chave = elem.getAttribute('data-i18n');
        if (dicionario[chave]) {
            elem.innerText = dicionario[chave];
        }
    });
}

// Funções de Suporte nas Configurações
function salvarConfiguracoes() {
    alert('Configurações salvas com sucesso!');
    fecharModalConfig();
}

function abrirAtendimentoSuporte() {
    fecharModalConfig();
    toggleChatIA();
}

function abrirFAQ() {
    alert('FAQ Apex Design:\n\n1. Como solicitar um orçamento? Vá até a aba Orçamento.\n2. Quais formatos 3D aceitos? OBJ, FBX, STL e STEP.\n3. Prazo médio de projeto: 2 a 4 semanas dependendo da complexidade.');
}

function reportarProblema() {
    const problema = prompt('Descreva o problema encontrado na plataforma:');
    if (problema) {
        alert('Obrigado pelo feedback! Nossa equipe técnica analisará o relato.');
    }
}

// Compartilhamento
function copiarLink() {
    navigator.clipboard.writeText(window.location.href);
    alert('Link copiado com sucesso!');
    fecharModalShare();
}

function compartilharWhatsApp() {
    const texto = encodeURIComponent(`Confira a Apex Design: ${window.location.href}`);
    window.open(`https://api.whatsapp.com/send?text=${texto}`, '_blank');
}

function compartilharTwitter() {
    const texto = encodeURIComponent(`Confira os incríveis conceitos automotivos na Apex Design!`);
    const url = encodeURIComponent(window.location.href);
    window.open(`https://twitter.com/intent/tweet?text=${texto}&url=${url}`, '_blank');
}

// Postagens do Feed
document.getElementById('carroForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const nome = document.getElementById('nomeCarro').value;
    const potencia = document.getElementById('potenciaCarro').value;
    const ano = document.getElementById('anoCarro').value;
    const motor = document.getElementById('motorCarro').value;
    const categoria = document.getElementById('categoriaCarro').value;
    const descricao = document.getElementById('descricaoCarro').value;
    const arquivoInput = document.getElementById('arquivoImagem');
    const urlInput = document.getElementById('imagemCarro').value;

    let defaultImg = 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=800';

    if (arquivoInput.files && arquivoInput.files[0]) {
        const leitor = new FileReader();
        leitor.onload = function(evento) {
            criarCardPublicacao(nome, potencia, ano, motor, categoria, descricao, evento.target.result);
        };
        leitor.readAsDataURL(arquivoInput.files[0]);
    } else if (urlInput.trim() !== '') {
        criarCardPublicacao(nome, potencia, ano, motor, categoria, descricao, urlInput);
    } else {
        criarCardPublicacao(nome, potencia, ano, motor, categoria, descricao, defaultImg);
    }

    document.getElementById('carroForm').reset();
    fecharModalCarro();
});

function criarCardPublicacao(nome, potencia, ano, motor, categoria, descricao, imagem) {
    const noPostsMsg = document.getElementById('noPostsMessage');
    if (noPostsMsg) {
        noPostsMsg.style.display = 'none';
    }

    const novoCard = document.createElement('div');
    novoCard.classList.add('card');
    
    const potenciaTag = potencia ? `<span class="spec-tag"><i class="fas fa-bolt"></i> ${potencia} cv</span>` : '';
    const anoTag = ano ? `<span class="spec-tag"><i class="fas fa-calendar-alt"></i> ${ano}</span>` : '';
    const motorTag = motor ? `<span class="spec-tag"><i class="fas fa-gas-pump"></i> ${motor}</span>` : '';
    const categoriaTag = categoria ? `<span class="spec-tag"><i class="fas fa-car-side"></i> ${categoria}</span>` : '';

    novoCard.innerHTML = `
        <div class="card-img" style="background-image: url('${imagem}');"></div>
        <div class="card-body">
            <h3>${nome}</h3>
            <div class="card-specs">
                ${potenciaTag}
                ${anoTag}
                ${motorTag}
                ${categoriaTag}
            </div>
            <p>${descricao}</p>
            <div class="social-actions">
                <button class="btn-like" onclick="curtir(this)"><i class="far fa-heart"></i> <span class="like-count">0</span></button>
            </div>
            <div class="comments-section">
                <div class="comments-list"></div>
                <div class="comment-input-box">
                    <input type="text" placeholder="Escreva um comentário..." onkeypress="adicionarComentario(event, this)">
                </div>
            </div>
        </div>
    `;

    document.getElementById('gridProjetos').prepend(novoCard);
    alert('Publicação enviada com sucesso!');
}

// Interações de Feed
function curtir(btn) {
    const icon = btn.querySelector('i');
    const countSpan = btn.querySelector('.like-count');
    let count = parseInt(countSpan.innerText);

    if (icon.classList.contains('far')) {
        icon.classList.remove('far');
        icon.classList.add('fas');
        countSpan.innerText = count + 1;
    } else {
        icon.classList.remove('fas');
        icon.classList.add('far');
        countSpan.innerText = count - 1;
    }
}

function adicionarComentario(e, input) {
    if (e.key === 'Enter' && input.value.trim() !== '') {
        const commentsList = input.parentElement.parentElement.querySelector('.comments-list');
        const p = document.createElement('p');
        p.innerHTML = `<strong>Você:</strong> ${input.value}`;
        commentsList.appendChild(p);
        input.value = '';
        commentsList.scrollTop = commentsList.scrollHeight;
    }
}

// Formulários
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Acesso realizado com sucesso!');
    fecharModal();
});

document.getElementById('orcamentoForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Solicitação de orçamento enviada com sucesso!');
    this.reset();
});

// IA Chat
function toggleChatIA() {
    const chat = document.getElementById('aiChatBox');
    chat.style.display = (chat.style.display === 'flex') ? 'none' : 'flex';
}

function enviarMensagemIA(e) {
    if (e.key === 'Enter') processarMensagemIA();
}

function processarMensagemIA() {
    const input = document.getElementById('aiInput');
    const texto = input.value.trim();
    if (!texto) return;

    const chatMessages = document.getElementById('aiChatMessages');
    const userMsg = document.createElement('div');
    userMsg.classList.add('msg', 'user');
    userMsg.innerText = texto;
    chatMessages.appendChild(userMsg);

    input.value = '';
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const aiMsg = document.createElement('div');
        aiMsg.classList.add('msg', 'ai');
        
        const txt = texto.toLowerCase();
        if (txt.includes('orcamento') || txt.includes('orçamento') || txt.includes('preco')) {
            aiMsg.innerText = 'Você pode solicitar um orçamento personalizado na aba "Orçamento" no menu superior!';
        } else if (txt.includes('oferta') || txt.includes('promocao') || txt.includes('promoção')) {
            aiMsg.innerText = 'Temos ofertas ativas para modelagem 3D e CFD logo abaixo da introdução.';
        } else {
            aiMsg.innerText = 'Entendido! Como posso ajudar você com os projetos da Apex Design?';
        }

        chatMessages.appendChild(aiMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 600);
}