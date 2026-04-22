// ==========================================
// SCRIPT.JS - ANIMAÇÕES PROFISSIONAIS
// ==========================================

// 1. Menu Mobile
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.getElementById('nav-links');
if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
}

// 2. Scroll Suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    });
});

// 3. Header Dinâmico
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    header.style.background = window.scrollY > 50 ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = window.scrollY > 50 ? "0 10px 40px rgba(0, 0, 0, 0.1)" : "0 2px 20px rgba(0, 0, 0, 0.05)";
});

// 4. Intersection Observer para Animações Gerais e Específicas
const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Selecionar todos os elementos animáveis
document.querySelectorAll('.animate-on-scroll, .flow-step, .machine-category, .quality-card, .test-item, .esg-list li, .iso-badge').forEach(el => {
    observer.observe(el);
});

// Observador específico para linhas de tabela (Staggered Effect)
const tableObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const rows = entry.target.querySelectorAll('tr');
            rows.forEach((row, index) => {
                setTimeout(() => {
                    row.classList.add('visible');
                }, index * 100); // Delay de 100ms entre cada linha
            });
            tableObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.tech-table').forEach(table => {
    tableObserver.observe(table);
});

// 5. Contadores Animados (Dashboard)
const counters = document.querySelectorAll('.stat-number');
let animated = false;

window.addEventListener('scroll', () => {
    const section = document.getElementById('capacidade-resumo');
    if (section && window.scrollY > section.offsetTop - 500 && !animated) {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const increment = target / 50;
            const updateCount = () => {
                const count = +counter.innerText.replace(/[^0-9]/g, '');
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment).toLocaleString('pt-BR');
                    setTimeout(updateCount, 20);
                } else {
                    counter.innerText = target.toLocaleString('pt-BR') + (target > 1000 ? '' : '+');
                }
            };
            updateCount();
        });
        animated = true;
    }
});

// 6. Formulário WhatsApp
const whatsappForm = document.getElementById('whatsapp-form');
if (whatsappForm) {
    whatsappForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const nome = document.getElementById('nome').value;
        const msg = document.getElementById('mensagem').value;
        const text = `*NOVO ORÇAMENTO SITE*%0A%0A*Empresa:* ${nome}%0A*Mensagem:* ${msg}`;
        window.open(`https://wa.me/5592999999999?text=${text}`, '_blank');
    });
}

// 7. Chatbot Lógica
const chatBody = document.getElementById('chatBody');
const chatWindow = document.getElementById('chatWindow');
let isChatOpen = false;

function toggleChat() {
    isChatOpen = !isChatOpen;
    chatWindow.style.display = isChatOpen ? 'flex' : 'none';
    if (isChatOpen && chatBody.children.length === 0) startConversation();
}

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.className = `message ${sender}-msg`;
    div.innerHTML = text;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function addOptions(options) {
    const div = document.createElement('div');
    div.className = 'chat-options';
    options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'chat-option-btn';
        btn.innerText = opt.label;
        btn.onclick = () => handleOption(opt);
        div.appendChild(btn);
    });
    chatBody.appendChild(div);
}

function startConversation() {
    setTimeout(() => {
        addMessage("Olá! Sou o assistente virtual da Qualitech. 🤖<br>Como posso ajudar hoje?", "bot");
        setTimeout(() => {
            addOptions([
                { label: "Montagem de Kits", type: "kits" },
                { label: "Capacidade Técnica", type: "cap" },
                { label: "Qualidade/ISO", type: "qual" },
                { label: "Falar com Vendas", type: "human" }
            ]);
        }, 500);
    }, 300);
}

function handleOption(option) {
    addMessage(option.label, "user");
    const old = document.querySelector('.chat-options:last-child');
    if(old) old.remove();
    
    setTimeout(() => {
        let resp = "", next = [];
        if (option.type === "kits") {
            resp = "Realizamos a montagem completa de kits (Cabos, Controles, Pilhas, Manuais) prontos para embalagem. Capacidade de 30k kits/dia.";
            next = [{ label: "Falar com Vendas", type: "human" }];
        } else if (option.type === "cap") {
            resp = "Possuímos 5 linhas SMD (631k comp/h) e linhas PTH avançadas. Tecnologia Fuji e Heller.";
            next = [{ label: "Ver Detalhes", type: "link_cap" }];
        } else if (option.type === "qual") {
            resp = "Somos certificados ISO 9001:2015 com foco total em qualidade e sustentabilidade.";
            next = [{ label: "Ver Detalhes", type: "link_qual" }];
        } else if (option.type === "link_cap") {
             resp = "Acesse nossa página técnica: <a href='capacidade.html' style='color:#0056b3; font-weight:bold;'>Ver Capacidade Industrial</a>";
             next = [{ label: "Voltar", type: "restart" }];
        } else if (option.type === "link_qual") {
             resp = "Saiba mais sobre nossa qualidade: <a href='qualidade.html' style='color:#0056b3; font-weight:bold;'>Ver Qualidade & ESG</a>";
             next = [{ label: "Voltar", type: "restart" }];
        } else if (option.type === "human") {
            resp = "Claro! Fale conosco diretamente:<br><a href='https://wa.me/5592999999999' class='whatsapp-link-chat'>Abrir WhatsApp</a>";
            next = [{ label: "Reiniciar", type: "restart" }];
        } else if (option.type === "restart") {
            chatBody.innerHTML = "";
            startConversation();
            return;
        }
        addMessage(resp, "bot");
        if (next.length) setTimeout(() => addOptions(next), 600);
    }, 600);
}