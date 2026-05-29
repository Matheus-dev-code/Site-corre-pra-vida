// ============================================
// CONFIGURAÇÃO DO CORRE PRA VIDA
// EDITE AQUI OS DADOS MANUALMENTE
// ============================================

// LINK DO GRUPO DO WHATSAPP - COLOQUE SEU LINK AQUI!
const LINK_GRUPO_WHATSAPP = "https://chat.whatsapp.com/SEUCODIGODOGUPOAQUI";

// ADMINISTRADORES (Equipe do evento)
const ADMINISTRADORES = [
    { nome: "Leonardo Jaques", insta: "@leonardojaquesoficial", avatar: "Leo", funcao: "Coordenador", link: "https://www.instagram.com/leonardojaquesoficial/" },
    { nome: "Layra Dias", insta: "@eu.layrasantos", avatar: "LD", funcao: "Educador Físico", link: "https://www.instagram.com/eu.layrasantos/" },
    { nome: "Corre pra vida", insta: "@01_correpravida", avatar: "CP", funcao: "Influencer", link: "https://www.instagram.com/p/DYkORPTxMzi/" },

];

// ============================================
// POSTS DO INSTAGRAM - COLE AQUI MANUALMENTE
// ============================================
const INSTAGRAM_POSTS = [
    {
        imagem: "./IMG/Superaçao do leo.png",
        link: "https://www.instagram.com/p/DSFvL0GFfqv/?img_index=1",
        legenda: "#foco #fé #determinação #dieta #fitness #superação"
    },
    {
        imagem: "./IMG/reconhecimento.png",
        link: "https://www.instagram.com/p/DYuzvZYlZAS/?img_index=1",
        legenda: "Esse reconhecimento de honra ao meritório é de todos vcs. 🤝"
    },
    {
        imagem: "./IMG/65km.png",
        link: "https://www.instagram.com/p/DX5af1wMNi_/",
        legenda: "Desafio da superação. 65 Km"
    },
    {
        imagem: "./IMG/ipase x barra da tijuca.png",
        link: "https://www.instagram.com/p/DYVIzTuzeFn/",
        legenda: "IPASE x Barra Da Tijuca,Superação o tempo todo 🦾🚀🌅"
    },
    {
        imagem: "./IMG/ipase x copacabana.png",
        link: "https://www.instagram.com/p/DWt6ChJE6SU/",
        legenda: "IPASE 🔁 Copacabana,Superação o tempo todo 🏃🏾‍♂️‍➡️🚀✅"
    },
    {
        imagem: "./IMG/ipase x leme.png",
        link: "https://www.instagram.com/p/DXjq5tvk6QF/",
        legenda: "Ipase X Leme 30km, Superação o tempo todo 🏆🥇"
    }
];

// PERFIL DO INSTAGRAM
const INSTAGRAM_PERFIL = "https://www.instagram.com/p/DYuzvZYlZAS/?img_index=1";

// DIAS E HORÁRIOS DO EVENTO
const DIA_DO_EVENTO = 3; // 3 = Quarta-feira
const HORARIO_EVENTO = 20; // 20h (nova hora)
const MINUTO_EVENTO = 0; // 0 minutos

// ============================================
// NÃO MEXA DAQUI PARA BAIXO
// ============================================

function configurarWhatsApp() {
    const btnWhatsApp = document.getElementById('btnParticipar');
    if (btnWhatsApp) {
        btnWhatsApp.href = https://chat.whatsapp.com/J28U6WQLkMXE4AOONIQoUr?mode=hq1tcli&utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAZXh0bgNhZW0CMTEAc3J0YwZhcHBfaWQPOTM2NjE5NzQzMzkyNDU5AAGnx8QsM6CGe1Wavop2-hshrh2Dac1iHyaXoj1Sk-WbDWFlIiDsyXIZZkPr4ME_aem_3X3mokDbHqOHtTBhxQ3uBA;
    }
}

function getProximaQuarta() {
    const hoje = new Date();
    const diaSemana = hoje.getDay();
    let diasParaEvento = (DIA_DO_EVENTO - diaSemana + 7) % 7;
    if (diasParaEvento === 0 && hoje.getHours() >= HORARIO_EVENTO && hoje.getMinutes() >= MINUTO_EVENTO) {
        diasParaEvento = 7;
    }
    const proxima = new Date(hoje);
    proxima.setDate(hoje.getDate() + diasParaEvento);
    proxima.setHours(HORARIO_EVENTO, MINUTO_EVENTO, 0, 0);
    return { dataString: proxima.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), dataObj: proxima };
}

function atualizarCountdown() {
    const agora = new Date();
    const { dataObj: proximaData } = getProximaQuarta();
    const diff = proximaData - agora;
    
    if (diff <= 0) {
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        return;
    }
    
    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (86400000)) / (3600000));
    const minutos = Math.floor((diff % 3600000) / 60000);
    const segundos = Math.floor((diff % 60000) / 1000);
    
    document.getElementById('days').textContent = String(dias).padStart(2, '0');
    document.getElementById('hours').textContent = String(horas).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutos).padStart(2, '0');
    document.getElementById('seconds').textContent = String(segundos).padStart(2, '0');
}

function renderAdms() {
    const admContainer = document.getElementById('admGrid');
    if (!admContainer) return;
    admContainer.innerHTML = '';
    ADMINISTRADORES.forEach(adm => {
        const card = document.createElement('div');
        card.className = 'adm-card';
        card.innerHTML = `
            <div class="adm-avatar">${adm.avatar}</div>
            <div class="adm-nome">${adm.nome}</div>
            <div class="adm-funcao">${adm.funcao}</div>
            <a href="${adm.link}" target="_blank" class="insta-link">
                <i class="fab fa-instagram"></i> ${adm.insta}
            </a>
        `;
        admContainer.appendChild(card);
    });
}

function renderInstagram() {
    const instagramGrid = document.getElementById('postsGrid');
    if (!instagramGrid) return;
    
    if (INSTAGRAM_POSTS.length === 0) {
        instagramGrid.innerHTML = '<div class="loading">📷 Adicione seus posts do Instagram no arquivo script.js</div>';
        return;
    }
    
    let html = '';
    for (let i = 0; i < INSTAGRAM_POSTS.length; i++) {
        const post = INSTAGRAM_POSTS[i];
        html += `
            <div class="post-card" onclick="window.open('${post.link}', '_blank')">
                <div class="post-img">
                    <img src="${post.imagem}" alt="${post.legenda}" onerror="this.src='https://placehold.co/600x600/ffefe3/d45a0a?text=📷+Imagem'">
                </div>
                <div class="post-content">
                    <p><i class="fab fa-instagram"></i> correpravida</p>
                    <p class="post-legenda">${post.legenda}</p>
                    <div class="instagram-hover">
                        <i class="fab fa-instagram"></i> Ver no Instagram
                    </div>
                </div>
            </div>
        `;
    }
    instagramGrid.innerHTML = html;
}

function setupBotoes() {
    const btnLargada = document.getElementById('btnLargada');
    const btnChegada = document.getElementById('btnChegada');
    
    if (btnLargada) {
        btnLargada.addEventListener('click', () => {
            alert("🏁 LARGADA COLETIVA\n\nConcentração às 19h45 no Coreto da Praça seca. Todos saem juntos com alongamento guiado. Não há disparo ou cronômetro — a ideia é começar a atividade em harmonia.\n\n💧 Lembre-se de levar sua bebida de reidratação!");
        });
    }
    
    if (btnChegada) {
        btnChegada.addEventListener('click', () => {
            alert("✅ CHEGADA LIVRE\n\nAssim que completar o percurso, relaxe na área de chegada com água, frutas e conversa. Você pode finalizar caminhando, correndo ou no seu ritmo. O importante é participar!");
        });
    }
}

function exibirData() {
    const dataEl = document.getElementById('dataProxima');
    if (dataEl) {
        const { dataString } = getProximaQuarta();
        dataEl.innerText = dataString;
    }
}

function configurarLinks() {
    const btnInstagram = document.querySelector('.btn-instagram');
    if (btnInstagram) {
        btnInstagram.href = INSTAGRAM_PERFIL;
    }
    
    const instagramLinks = document.querySelectorAll('.footer-social .instagram-link');
    instagramLinks.forEach(link => {
        link.href = INSTAGRAM_PERFIL;
    });
}

function setupScrollSuave() {
    document.querySelectorAll('nav a, .btn-primary, .btn-secondary, .hero-buttons a').forEach(link => {
        link.addEventListener('click', function(e) {
            const hash = this.getAttribute('href');
            if (hash && hash.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(hash);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
}

function iniciarSite() {
    configurarWhatsApp();
    renderAdms();
    renderInstagram();
    setupBotoes();
    exibirData();
    configurarLinks();
    setupScrollSuave();
    atualizarCountdown();
    setInterval(atualizarCountdown, 1000);
    
    console.log('🏃‍♂️ Corre pra Vida - Site inicializado! Novo horário: 20h');
}

document.addEventListener('DOMContentLoaded', iniciarSite);