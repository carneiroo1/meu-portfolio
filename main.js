// =============================================
// TEMA CLARO / ESCURO
// =============================================

const btn = document.getElementById('themeToggle');

if (btn) {
    const icon = btn.querySelector('.theme-icon');
    const root = document.documentElement;

    // Aplica o tema salvo
    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        root.setAttribute('data-theme', 'dark');
        if (icon) icon.textContent = '☀️';
    }

    btn.addEventListener('click', () => {
        const isDark = root.getAttribute('data-theme') === 'dark';

        if (isDark) {
            root.removeAttribute('data-theme');
            if (icon) icon.textContent = '🌙';
            localStorage.setItem('theme', 'light');
        } else {
            root.setAttribute('data-theme', 'dark');
            if (icon) icon.textContent = '☀️';
            localStorage.setItem('theme', 'dark');
        }
    });
}

// =============================================
// BOTÃO TECNOLOGIAS
// =============================================

const techBtn = document.querySelector('.tech-button');

if (techBtn) {
    techBtn.addEventListener('click', () => {
        document.getElementById('tecnologias')?.scrollIntoView({
            behavior: 'smooth'
        });
    });
}

// =============================================
// PROJETOS — DADOS
// =============================================

// Os projetos de login e chat são full-stack.
// Por isso aparecem nas duas categorias, com foco diferente.
const projetos = {
    frontend: [
        {
            titulo: '🔐 App de Login e Register com Session',
            imagem: 'img/projetos/login.png',
            altImagem: 'Tela do site de login',
            descricao: 'Interface de cadastro e login integrada a um sistema de autenticação, sessões e banco de dados.',
            tecnologias: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'SQLite3'],
            links: [
                { texto: 'Código (GitHub)', url: 'https://github.com/carneiroo1/Login-App' },
                { texto: 'Demo (Render)', url: 'https://login-app-artur.onrender.com' }
            ]
        },
        {
            titulo: '🗨️ Chat-App em tempo real',
            imagem: 'img/projetos/chat.png',
            altImagem: 'Tela do site de conversa',
            descricao: 'Interface de conversa em tempo real com nickname, foto de perfil e atualização instantânea das mensagens.',
            tecnologias: ['HTML', 'CSS', 'JavaScript', 'Python', 'Flask', 'SocketIO'],
            links: [
                { texto: 'Código (GitHub)', url: 'https://github.com/carneiroo1/Chat-app/tree/main' },
                { texto: 'Demo (Render)', url: 'https://chat-app-wqh2.onrender.com' }
            ]
        }
    ],

    backend: [
        {
            titulo: '🤖 Resumidor de Vídeos com IA',
            descricao: 'Aplicação web que extrai transcrições de vídeos do YouTube e gera resumos utilizando Inteligência Artificial.',
            tecnologias: ['Python', 'Flask', 'Ollama'],
            links: [
                { texto: 'Código (GitHub)', url: 'https://github.com/carneiroo1/Projetos-Python/tree/main/Resumo-de-videos' }
            ]
        },
        {
            titulo: '🔐 App de Login e Register com Session',
            descricao: 'Sistema de autenticação com cadastro, validação de usuários, sessões e persistência de dados em banco SQLite.',
            tecnologias: ['Python', 'Flask', 'SQLite3'],
            links: [
                { texto: 'Código (GitHub)', url: 'https://github.com/carneiroo1/Login-App' },
                { texto: 'Demo (Render)', url: 'https://login-app-artur.onrender.com' }
            ]
        },
        {
            titulo: '🗨️ Chat-App em tempo real',
            descricao: 'Aplicação de mensagens instantâneas utilizando comunicação em tempo real com Socket.IO e armazenamento no SQLite.',
            tecnologias: ['Python', 'Flask', 'SocketIO', 'SQLite3'],
            links: [
                { texto: 'Código (GitHub)', url: 'https://github.com/carneiroo1/Chat-app/tree/main' },
                { texto: 'Demo (Render)', url: 'https://chat-app-wqh2.onrender.com' }
            ]
        }
    ]
};

// =============================================
// PROJETOS — TROCA DE TELAS
// =============================================

const categorias = document.getElementById('categories');
const telaProjetos = document.getElementById('projects');
const tituloCategoria = document.getElementById('category-title');
const descricaoCategoria = document.getElementById('category-description');
const listaProjetos = document.getElementById('project-list');


function criarCardProjeto(projeto) {
    const card = document.createElement('article');
    card.className = 'card-projetos';

    // Título
    const titulo = document.createElement('h2');
    titulo.textContent = projeto.titulo;
    card.appendChild(titulo);

    // Imagem (opcional)
    if (projeto.imagem) {
        const imagem = document.createElement('img');

        imagem.className = 'imagem-projeto';
        imagem.src = projeto.imagem;
        imagem.alt = projeto.altImagem || `Imagem do projeto ${projeto.titulo}`;
        imagem.loading = 'lazy';

        imagem.addEventListener('error', () => imagem.remove(), {
            once: true
        });

        card.appendChild(imagem);
    }

    // Descrição
    const descricao = document.createElement('p');
    descricao.textContent = projeto.descricao;
    card.appendChild(descricao);

    // Tecnologias
    const listaTecnologias = document.createElement('ul');

    projeto.tecnologias.forEach(tecnologia => {
        const item = document.createElement('li');
        const tag = document.createElement('span');

        tag.textContent = tecnologia;
        item.appendChild(tag);
        listaTecnologias.appendChild(item);
    });

    card.appendChild(listaTecnologias);

    // Botões
    const botoes = document.createElement('div');
    botoes.className = 'projetos-buttons';

    projeto.links.forEach(link => {
        const ancora = document.createElement('a');

        ancora.href = link.url;
        ancora.textContent = link.texto;
        ancora.target = '_blank';
        ancora.rel = 'noopener noreferrer';

        botoes.appendChild(ancora);
    });

    card.appendChild(botoes);

    return card;
}

let ultimoBotaoCategoria = null;
function abrirProjetos(categoria) {
    if (!categorias || !telaProjetos || !projetos[categoria]) return;
    ultimoBotaoCategoria = document.activeElement;
    const ehFrontend = categoria === 'frontend';

    tituloCategoria.textContent = ehFrontend
        ? 'Projetos Front-end'
        : 'Projetos Back-end';

    descricaoCategoria.textContent = ehFrontend
        ? 'Interfaces, experiências e aplicações web.'
        : 'Lógica de aplicações, bancos de dados e comunicação entre sistemas.';

    // Limpa a lista anterior e cria os cards da categoria escolhida.
    listaProjetos.replaceChildren();

    projetos[categoria].forEach((projeto, index) => {
        console.log('Projeto:', projeto.titulo);

        const card = criarCardProjeto(projeto);

        console.log('Elemento criado:', card);
        console.log('É um elemento HTML?', card instanceof Node);

        if (!(card instanceof Node)) {
            console.error('Erro ao criar o card:', projeto);
            return;
        }

        listaProjetos.appendChild(card);
    });

    // Prepara a tela de projetos antes de iniciar a transição.
    telaProjetos.style.visibility = 'visible';
    telaProjetos.removeAttribute('inert');
    telaProjetos.setAttribute('aria-hidden', 'false');

    requestAnimationFrame(() => {
        requestAnimationFrame(() => {
            categorias.classList.add('exit');
            telaProjetos.classList.add('active');
        });
    });
}


function voltarCategorias() {
    if (!categorias || !telaProjetos) return;


    // Devolve o foco ao botão que abriu os projetos.
    if (ultimoBotaoCategoria) {
        ultimoBotaoCategoria.focus();
    }

    // Desativa a tela de projetos.
    telaProjetos.setAttribute('inert', '');
    telaProjetos.setAttribute('aria-hidden', 'true');

    telaProjetos.classList.remove('active');
    categorias.classList.remove('exit');

    // Esconde a tela após a animação.
    window.setTimeout(() => {
        if (!telaProjetos.classList.contains('active')) {
            telaProjetos.style.visibility = 'hidden';
        }
    }, 450);
}
