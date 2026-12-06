class CustomNavbar extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <nav class="bg-white/90 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div class="container mx-auto px-4">
                <div class="flex justify-between items-center py-4">
                    <a href="#" class="text-2xl font-bold text-primary-700 flex items-center gap-2">
                        <span class="text-3xl">🌸</span>
                        <span>Raquelry</span>
                    </a>
                    <div class="hidden md:flex items-center gap-8">
                        <a href="#about" class="text-gray-700 hover:text-primary-600 font-medium transition-colors">Sobre</a>
                        <a href="#projects" class="text-gray-700 hover:text-primary-600 font-medium transition-colors">Projetos</a>
                        <a href="#contact" class="text-gray-700 hover:text-primary-600 font-medium transition-colors">Contato</a>
                        <a href="https://www.linkedin.com/in/raquelryfonseca/" target="_blank" rel="noopener noreferrer" class="bg-[#0A66C2] hover:bg-[#084d94] text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5">
                            <i data-feather="linkedin" class="w-4 h-4"></i>
                            <span>LinkedIn</span>
                        </a>
                    </div>
                    <button id="mobile-menu-btn" class="md:hidden text-gray-700 p-2 rounded-lg hover:bg-primary-50 transition-colors">
                        <i data-feather="menu"></i>
                    </button>
                </div>
                <div id="mobile-menu" class="hidden md:hidden pb-4 space-y-2">
                    <a href="#about" class="block text-gray-700 hover:text-primary-600 hover:bg-primary-50 px-4 py-2 rounded-lg font-medium transition-colors">Sobre</a>
                    <a href="#projects" class="block text-gray-700 hover:text-primary-600 hover:bg-primary-50 px-4 py-2 rounded-lg font-medium transition-colors">Projetos</a>
                    <a href="#contact" class="block text-gray-700 hover:text-primary-600 hover:bg-primary-50 px-4 py-2 rounded-lg font-medium transition-colors">Contato</a>
                    <a href="https://www.linkedin.com/in/raquelryfonseca/" target="_blank" rel="noopener noreferrer" class="block bg-[#0A66C2] hover:bg-[#084d94] text-white px-4 py-2 rounded-lg font-medium transition-all text-center">
                        LinkedIn
                    </a>
                </div>
            </div>
        </nav>
        `;
        
        const menuBtn = this.querySelector('#mobile-menu-btn');
        const mobileMenu = this.querySelector('#mobile-menu');
        if (menuBtn && mobileMenu) {
            menuBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
                feather.replace();
            });
        }
        feather.replace();
    }
}

class CustomFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
        <footer class="bg-primary-700 text-white py-12 relative z-10">
            <div class="container mx-auto px-4">
                <div class="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div class="text-center md:text-left">
                        <div class="text-2xl font-bold mb-2 flex items-center justify-center md:justify-start gap-2">
                            <span class="text-3xl">🌸</span>
                            <span>Raquelry Fonseca</span>
                        </div>
                        <p class="text-primary-200">Estudante de Engenharia de Software</p>
                    </div>
                    <div class="flex gap-4">
                        <a href="https://www.linkedin.com/in/raquelryfonseca/" target="_blank" rel="noopener noreferrer" class="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all hover:-translate-y-1" title="LinkedIn">
                            <i data-feather="linkedin"></i>
                        </a>
                        <a href="https://github.com/Rquelry" target="_blank" rel="noopener noreferrer" class="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all hover:-translate-y-1" title="GitHub">
                            <i data-feather="github"></i>
                        </a>
                        <a href="https://wa.link/9xthv6" target="_blank" rel="noopener noreferrer" class="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all hover:-translate-y-1" title="WhatsApp">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-6 h-6"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>
                        </a>
                    </div>
                </div>
                <div class="border-t border-primary-600 mt-8 pt-8 text-center text-primary-200 text-sm">
                    <p>&copy; ${new Date().getFullYear()} Raquelry Fonseca. Feito com 💖 e muito café.</p>
                </div>
            </div>
        </footer>
        `;
        feather.replace();
    }
}

customElements.define('custom-navbar', CustomNavbar);
customElements.define('custom-footer', CustomFooter);

feather.replace();

// Script para adicionar flores ao clicar na página
document.addEventListener('click', function(e) {
    const flowers = ['🌸', '🌺', '🌻', '🌹', '🌷', '💮'];
    const randomFlower = flowers[Math.floor(Math.random() * flowers.length)];
    
    const el = document.createElement('div');
    el.innerHTML = randomFlower;
    el.style.position = 'absolute';
    el.style.left = (e.pageX - 15) + 'px'; // Centralizar no cursor
    el.style.top = (e.pageY - 15) + 'px';
    el.style.fontSize = '30px';
    el.style.pointerEvents = 'none';
    el.style.zIndex = '9999';
    el.style.animation = 'float-up 1.5s ease-out forwards';
    
    document.body.appendChild(el);

    // Remover elemento após animação
    setTimeout(() => {
        el.remove();
    }, 1500);
});

// Animação Parallax para as flores da Hero Section
document.addEventListener('mousemove', (e) => {
    const flowers = document.querySelectorAll('.hero-flower');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    flowers.forEach((flower, index) => {
        const speed = (index + 1) * 20; // Velocidades diferentes para profundidade
        const moveX = (x * speed) - (speed / 2);
        const moveY = (y * speed) - (speed / 2);
        flower.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });
});

// Intersection Observer para animações de entrada (Scroll)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Animar apenas uma vez
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.classList.add('fade-in-section');
    observer.observe(section);
});

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
            const whatsappMessage = `*Olá Raquelry!* 🌸%0A%0A*Nome:* ${encodeURIComponent(name)}%0A%0A*Mensagem:*%0A${encodeURIComponent(message)}`;
            window.open(`https://wa.link/9xthv6?text=${whatsappMessage}`, '_blank');
        });
    }

    // Chatbot Logic
    const chatBubble = document.getElementById('chat-bubble');
    const chatWindow = document.getElementById('chat-window');
    const closeChat = document.getElementById('close-chat');
    const chatMessages = document.getElementById('chat-messages');
    const chatOptionsContainer = document.getElementById('chat-options');
    const langToggle = document.getElementById('lang-toggle');
    const welcomeMsg = document.getElementById('welcome-msg');
    const chatTitle = document.getElementById('chat-title');
    const chatStatus = document.getElementById('chat-status');
    const optionsLabel = document.getElementById('options-label');

    let currentLang = 'pt';

    // =====================================================================
    //  BIBLIOTECA DE CONHECIMENTO (a "base" que a assistente consulta)
    //  Sem API e sem chaves: tudo roda no navegador. Cada item tem
    //  palavras-chave e a resposta. Para cada pergunta, a assistente
    //  procura na biblioteca a informação que mais combina e responde.
    // =====================================================================
    const translations = {
        pt: {
            title: 'Assistente da Raquelry',
            status: 'Online agora',
            welcome: 'Olá. Sou a assistente da Raquelry. Pode perguntar o que quiser sobre ela, os projetos, as tecnologias ou o contato dela. 🌸',
            optionsLabel: 'Sugestões:',
            langBtn: 'EN',
            fallback: 'Hmm, não encontrei essa informação na minha base. 🌸 Mas eu sei bastante sobre: quem é a Raquelry, os projetos dela, tecnologias (incluindo Ionic/Android), onde os sites ficam hospedados, como ela cria os sites e como entrar em contato. Pode reformular a pergunta ou tocar numa das sugestões abaixo!',
            quickOptions: [
                'Quem é a Raquelry?',
                'Quais são os projetos?',
                'Quais tecnologias ela usa?',
                'Ela estuda apps Android?',
                'Como entrar em contato?'
            ],
            library: [
                {
                    keywords: ['oi', 'ola', 'oie', 'opa', 'e ai', 'eai', 'tudo bem', 'tudo bom', 'como vai', 'beleza', 'fala', 'falae', 'salve', 'bom dia', 'boa tarde', 'boa noite', 'hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
                    answer: 'Oi, tudo bem? 🌸 Que bom falar com você! Eu sou a assistente da Raquelry Fonseca — pode me ver como sua guia por aqui. Deixa eu te contar um pouco sobre ela:<br><br>👩💻 <b>Quem é:</b> estudante de Engenharia de Software (4º período), apaixonada por tecnologia desde criança, com foco em desenvolvimento web, UI/UX e aplicativos.<br>🎯 <b>Objetivo:</b> criar sistemas gerenciais que ajudem empresas e comércios locais a crescer.<br>🛠️ <b>Tecnologias:</b> HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, SQL, JSON, Supabase e Ionic (que ela está estudando, para apps web e Android).<br>🎨 <b>Design:</b> UI/UX, com protótipos feitos no Figma.<br><br>📦 <b>Projetos:</b><br>• Lifestyle Fit — site de academia<br>• Florescer — organizador de estudos<br>• Empréstimo Jardim Colorado — gestão para o SESI<br>• Virtuosa Laços — e-commerce de laços<br>• Crow Bird — jogo arcade<br>• Ateliê Lumiar — gestão com a assistente Luma<br>• Oficina de Costura — aplicação web<br><br>📬 <b>Contato:</b> WhatsApp (formulário aqui do site), LinkedIn (linkedin.com/in/raquelryfonseca) e GitHub (github.com/Rquelry).<br><br>Quer que eu detalhe algo? É só perguntar, por exemplo: "quem é a Raquelry?", "quais são os projetos?", "quais tecnologias ela usa?", "ela está estudando apps Android?" ou "como entro em contato?". 😊'
                },
                {
                    keywords: ['quem e a raquelry', 'quem e ela', 'quem e', 'sobre a raquelry', 'sobre ela', 'perfil', 'se apresente', 'apresente', 'fale sobre ela'],
                    answer: 'A Raquelry Fonseca é estudante de Engenharia de Software, no 4º período. Apaixonada por tecnologia desde criança, ela foca em desenvolvimento web, UI/UX e aplicativos. O objetivo dela é criar sistemas gerenciais que ajudem empresas e comércios locais a crescer. 💖'
                },
                {
                    keywords: ['curso', 'faculdade', 'estuda', 'formacao', 'graduacao', 'periodo', 'engenharia de software', 'estudando'],
                    answer: 'Ela faz Engenharia de Software e está no 4º período (em andamento). 🎓'
                },
                {
                    keywords: ['habilidades', 'skills', 'tecnologias', 'ferramentas', 'stack', 'linguagens', 'o que ela sabe', 'conhecimentos'],
                    answer: 'A Raquelry trabalha com: HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, SQL, JSON, Supabase (banco de dados) e design/UI-UX — e está estudando Ionic para apps mobile. Ferramentas: VS Code, Figma, Git/GitHub e Vercel. 🛠️'
                },
                {
                    keywords: ['ionic', 'android', 'aplicativo', 'aplicativos', 'app', 'apps', 'mobile', 'celular'],
                    answer: 'Ela ainda está estudando isso! 🌱 A Raquelry está aprendendo a usar o Ionic para criar aplicativos Android e mobile que também se adaptam para web com um único código — a ideia é desenvolver o app uma vez e ele rodar tanto no navegador quanto no celular Android. Por enquanto é um aprendizado em andamento, ainda sem apps publicados. 📱'
                },
                {
                    keywords: ['projetos', 'portfolio', 'trabalhos', 'sites', 'o que ela criou', 'desenvolveu', 'quais sites'],
                    answer: 'Ela tem vários projetos: Lifestyle Fit (site de academia), Florescer (organizador de estudos), Empréstimo Jardim Colorado (sistema de gestão para o SESI), Virtuosa Laços (e-commerce), Crow Bird (jogo), Ateliê Lumiar (gestão com a assistente Luma) e Oficina de Costura. Quer saber de algum específico? É só perguntar pelo nome. 🌸'
                },
                {
                    keywords: ['lifestyle'],
                    answer: 'Lifestyle Fit é um site demonstrativo de academia com tema escuro e verde neon: contadores animados, cards de treinos interativos, planos com toggle, FAQ e formulário de day pass. Feito com React, Tailwind e Vercel. Link: https://lifestyle-life.vercel.app/'
                },
                {
                    keywords: ['florescer', 'organizador de estudos', 'pomodoro'],
                    answer: 'Florescer 🌸 é um organizador de estudos fofo e floral para concursos e faculdade. Tem Painel, Calendário, Cronograma, Matérias, Pomodoro (que registra as horas sozinho), Relatórios mensais e Recompensas com pétalas. Tudo salvo no navegador, sem login. Link: https://organiza-o-estudo.vercel.app/'
                },
                {
                    keywords: ['jardim colorado', 'colorado', 'emprestimo', 'sesi', 'estoque'],
                    answer: 'Empréstimo Jardim Colorado é um sistema de gestão para a rede SESI, voltado às equipes de TI das escolas: controle de empréstimo de equipamentos e periféricos, gestão de estoque, chamados técnicos, organização de tarefas e armazenamento seguro de credenciais. Feito com React, Next.js e Vercel. Link: https://jardim-colorado.vercel.app/'
                },
                {
                    keywords: ['virtuosa', 'laços', 'presilha', 'loja', 'ecommerce'],
                    answer: 'Virtuosa Laços 🎀 é um e-commerce de laços e presilhas infantis artesanais: o cliente navega pela coleção, adiciona ao carrinho e finaliza o pedido pelo WhatsApp ou Instagram. Link: https://virtuosalacos.vercel.app/'
                },
                {
                    keywords: ['crow', 'corvo', 'jogo', 'flappy', 'game'],
                    answer: 'Crow Bird 🐦‍⬛ é um jogo arcade inspirado no Flappy Bird com tema de Halloween: você comanda um corvo mágico de chapéu de bruxa e desvia dos pilares de mármore para bater recorde. Feito em JavaScript. Link: https://crow-bird-rquelry.vercel.app/'
                },
                {
                    keywords: ['lumiar', 'atelie', 'luma'],
                    answer: 'Ateliê Lumiar 🧵 organiza a criação de peças e as entregas: cadastro de clientes, acompanhamento de cada pedido até o prazo e visualização do lucro. Tem a assistente Luma, que responde em poucas frases o que está atrasado ou pendente. (Acesso de teste: TESTE22@)'
                },
                {
                    keywords: ['oficina', 'oficina de costura', 'costura'],
                    answer: 'Oficina de Costura é uma aplicação web com tela de login, feita com React e publicada na Vercel. Link: https://oficina-de-costura-phi.vercel.app/login'
                },
                {
                    keywords: ['hospedado', 'hospedados', 'hospedagem', 'vercel', 'onde ficam', 'onde estao', 'publicado', 'publicados'],
                    answer: 'Os projetos dela estão hospedados na Vercel, o que garante estabilidade e bom carregamento. O código fica no GitHub. Para ver cada projeto, clique no ícone de link em cada card na seção "Meus Projetos". 🚀'
                },
                {
                    keywords: ['como ela cria', 'como ela faz', 'como desenvolve', 'processo', 'como ela constroi', 'como cria os sites', 'como faz os sites'],
                    answer: 'O processo dela: primeiro o design no Figma (UI/UX), depois o desenvolvimento com HTML, CSS e JavaScript, usando React e Tailwind CSS na interface. Ela versiona tudo com Git/GitHub e publica na Vercel. Para apps, está aprendendo Ionic (web + Android) e usa Supabase/SQL para o banco de dados. 💻'
                },
                {
                    keywords: ['como acessar', 'como ver', 'acessar os sites', 'abrir os sites', 'link', 'links', 'ver os projetos'],
                    answer: 'É fácil: role até a seção "Meus Projetos" e clique no ícone de link externo em cada card. Cada link abre o site correspondente em uma nova aba. 🔗'
                },
                {
                    keywords: ['banco de dados', 'database', 'sql', 'supabase', 'json', 'dados'],
                    answer: 'Sim, ela trabalha com banco de dados! Tem conhecimentos em SQL e JSON e usa o Supabase para gerenciar bancos de dados, tanto em ambiente local quanto online. 🗄️'
                },
                {
                    keywords: ['obrigado', 'obrigada', 'valeu', 'vlw', 'brigado', 'thanks'],
                    answer: 'De nada! 🌸 Se precisar de mais alguma coisa sobre a Raquelry, é só perguntar.'
                },
                {
                    keywords: ['contato', 'email', 'e mail', 'linkedin', 'github', 'whatsapp', 'falar com', 'telefone', 'curriculo', 'zap'],
                    answer: 'O contato da Raquelry é pelo WhatsApp — é só preencher o formulário de contato aqui do site. Você também pode encontrá-la no LinkedIn (linkedin.com/in/raquelryfonseca) e no GitHub (github.com/Rquelry). 💌'
                },
                {
                    keywords: ['objetivo', 'meta', 'futuro', 'carreira', 'sonho', 'planos', 'pretende'],
                    answer: 'O objetivo da Raquelry é se especializar em aplicativos gerenciais para empresas e comércios locais, criando ferramentas que facilitem a gestão e o crescimento desses negócios. 🎯'
                },
                {
                    keywords: ['figma', 'vs code', 'vscode', 'ferramentas', 'git'],
                    answer: 'As ferramentas que ela usa no dia a dia: VS Code (código), Figma (design), GitHub/Git (versionamento) e Vercel (publicação). 🧰'
                },
                {
                    keywords: ['ui', 'ux', 'design', 'interface'],
                    answer: 'Ela se interessa bastante por UI/UX Design: pensa na experiência e na aparência das interfaces, prototipando no Figma antes de programar. 🎨'
                },
                {
                    keywords: ['ia', 'ai', 'inteligencia artificial', 'api', 'chatbot', 'como voce funciona', 'voce e uma ia', 'assistente'],
                    answer: 'Boa pergunta! Hoje eu funciono como uma assistente com a base de conhecimento do portfólio, rodando 100% no navegador (nada é enviado para fora). Dá para evoluir para uma IA generativa de verdade (tipo GPT ou Gemini), porém, como o site está hospedado no GitHub Pages — que é estático —, por segurança a chave da API da IA não é integrada aqui no site, evitando que ela fique exposta. 😉'
                }
            ]
        },
        en: {
            title: "Raquelry's Assistant",
            status: 'Online now',
            welcome: "Hi! I'm Raquelry's assistant. Ask me anything about her, her projects, technologies or how to get in touch. 🌸",
            optionsLabel: 'Suggestions:',
            langBtn: 'PT',
            fallback: "Hmm, I couldn't find that in my knowledge base. 🌸 But I know a lot about: who Raquelry is, her projects, technologies (including Ionic/Android), where the sites are hosted, how she builds them, and how to get in touch. Try rephrasing or tap one of the options below!",
            quickOptions: [
                'Who is Raquelry?',
                'What are the projects?',
                'What technologies does she use?',
                'Is she studying Android apps?',
                'How can I get in touch?'
            ],
            library: [
                {
                    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'how are you', 'how s it going', 'whats up', 'what s up'],
                    answer: "Hi, how are you? 🌸 So nice to talk to you! I'm Raquelry Fonseca's assistant — think of me as your guide here. Let me tell you a bit about her:<br><br>👩💻 <b>Who she is:</b> a Software Engineering student (4th semester), passionate about technology since childhood, focused on web development, UI/UX and apps.<br>🎯 <b>Goal:</b> to build management systems that help companies and local businesses grow.<br>🛠️ <b>Technologies:</b> HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, SQL, JSON, Supabase and Ionic (which she's currently studying, for web + Android apps).<br>🎨 <b>Design:</b> UI/UX, with prototypes made in Figma.<br><br>📦 <b>Projects:</b><br>• Lifestyle Fit — gym website<br>• Florescer — study organizer<br>• Empréstimo Jardim Colorado — management for SESI<br>• Virtuosa Laços — bow e-commerce<br>• Crow Bird — arcade game<br>• Ateliê Lumiar — management with the Luma assistant<br>• Oficina de Costura — web app<br><br>📬 <b>Contact:</b> WhatsApp (form on this site), LinkedIn (linkedin.com/in/raquelryfonseca) and GitHub (github.com/Rquelry).<br><br>Want more details? Just ask, for example: who is Raquelry?, what are her projects?, what technologies does she use?, is she studying Android apps?, or how can I get in touch? 😊"
                },
                {
                    keywords: ['who is raquelry', 'who is she', 'about raquelry', 'about her', 'profile', 'introduce'],
                    answer: "Raquelry Fonseca is a Software Engineering student in her 4th semester. Passionate about technology since childhood, she focuses on web development, UI/UX and apps. Her goal is to build management systems that help companies and local businesses grow. 💖"
                },
                {
                    keywords: ['course', 'college', 'university', 'studies', 'degree', 'studying'],
                    answer: "She studies Software Engineering and is in her 4th semester (in progress). 🎓"
                },
                {
                    keywords: ['skills', 'technologies', 'tools', 'stack', 'languages'],
                    answer: "Raquelry works with: HTML, CSS, JavaScript, React, Next.js, Tailwind CSS, SQL, JSON, Supabase (database) and UI/UX design — and she's studying Ionic for mobile apps. Tools: VS Code, Figma, Git/GitHub and Vercel. 🛠️"
                },
                {
                    keywords: ['ionic', 'android', 'app', 'apps', 'mobile', 'phone'],
                    answer: "She's still studying that! 🌱 Raquelry is learning to use Ionic to build Android and mobile apps that also adapt to the web from a single codebase — the idea is to develop the app once and have it run in the browser and on Android phones. For now it's a work in progress, with no published apps yet. 📱"
                },
                {
                    keywords: ['projects', 'portfolio', 'work', 'sites', 'what did she build'],
                    answer: "She has several projects: Lifestyle Fit (gym site), Florescer (study organizer), Empréstimo Jardim Colorado (management system for SESI), Virtuosa Laços (e-commerce), Crow Bird (a game), Ateliê Lumiar (management with the Luma assistant) and Oficina de Costura. Ask me about any of them by name! 🌸"
                },
                {
                    keywords: ['lifestyle'],
                    answer: "Lifestyle Fit is a demo gym website with a dark and neon-green theme: animated counters, interactive workout cards, plan toggle, FAQ and a day-pass form. Built with React, Tailwind and Vercel. Link: https://lifestyle-life.vercel.app/"
                },
                {
                    keywords: ['florescer', 'study organizer', 'pomodoro'],
                    answer: "Florescer 🌸 is a cute floral study organizer for exams and college. It has a Dashboard, Calendar, Schedule, Subjects, Pomodoro (auto-tracks hours), monthly Reports and petal Rewards. Everything is saved in the browser, no login. Link: https://organiza-o-estudo.vercel.app/"
                },
                {
                    keywords: ['jardim colorado', 'colorado', 'loan', 'sesi', 'inventory'],
                    answer: "Empréstimo Jardim Colorado is a management system for the SESI network, for school IT teams: equipment and peripherals loan control, inventory management, technical tickets, task organization and secure credential storage. Built with React, Next.js and Vercel. Link: https://jardim-colorado.vercel.app/"
                },
                {
                    keywords: ['virtuosa', 'bows', 'shop', 'ecommerce', 'store'],
                    answer: "Virtuosa Laços 🎀 is an e-commerce of handmade kids' bows and hair clips: customers browse the collection, add to cart and check out via WhatsApp or Instagram. Link: https://virtuosalacos.vercel.app/"
                },
                {
                    keywords: ['crow', 'game', 'flappy'],
                    answer: "Crow Bird 🐦‍⬛ is an arcade game inspired by Flappy Bird with a Halloween theme: you control a magical crow with a witch hat and dodge marble pillars to beat your record. Built in JavaScript. Link: https://crow-bird-rquelry.vercel.app/"
                },
                {
                    keywords: ['lumiar', 'atelier', 'luma'],
                    answer: "Ateliê Lumiar 🧵 organizes the creation of pieces and deliveries: client registration, tracking each order until the deadline and viewing profit. It has the Luma assistant, which answers in a few sentences what is late or pending. (Test access: TESTE22@)"
                },
                {
                    keywords: ['oficina', 'sewing', 'tailor'],
                    answer: "Oficina de Costura is a web app with a login screen, built with React and deployed on Vercel. Link: https://oficina-de-costura-phi.vercel.app/login"
                },
                {
                    keywords: ['hosted', 'hosting', 'vercel', 'where are', 'published'],
                    answer: "Her projects are hosted on Vercel, which ensures stability and fast loading. The code lives on GitHub. To view each project, click the link icon on each card in the 'Meus Projetos' section. 🚀"
                },
                {
                    keywords: ['how does she build', 'how does she make', 'process', 'how does she create'],
                    answer: "Her process: design first in Figma (UI/UX), then development with HTML, CSS and JavaScript, using React and Tailwind CSS for the interface. She versions everything with Git/GitHub and deploys on Vercel. For apps, she's learning Ionic (web + Android) and uses Supabase/SQL for the database. 💻"
                },
                {
                    keywords: ['how to access', 'how to see', 'view the projects', 'link', 'links'],
                    answer: "Easy: scroll to the 'Meus Projetos' section and click the external-link icon on each card. Each link opens the corresponding site in a new tab. 🔗"
                },
                {
                    keywords: ['database', 'sql', 'supabase', 'json', 'data'],
                    answer: "Yes, she works with databases! She knows SQL and JSON and uses Supabase to manage databases, both locally and online. 🗄️"
                },
                {
                    keywords: ['thanks', 'thank you'],
                    answer: "You're welcome! 🌸 If you need anything else about Raquelry, just ask."
                },
                {
                    keywords: ['contact', 'email', 'linkedin', 'github', 'whatsapp', 'reach', 'phone', 'resume'],
                    answer: "You can reach Raquelry via WhatsApp — just fill in the contact form right here on the site. You can also find her on LinkedIn (linkedin.com/in/raquelryfonseca) and GitHub (github.com/Rquelry). 💌"
                },
                {
                    keywords: ['goal', 'future', 'career', 'dream', 'plans'],
                    answer: "Raquelry's goal is to specialize in management apps for companies and local businesses, creating tools that make managing and growing those businesses easier. 🎯"
                },
                {
                    keywords: ['figma', 'vs code', 'vscode', 'tools', 'git'],
                    answer: "Her everyday tools: VS Code (code), Figma (design), GitHub/Git (versioning) and Vercel (deployment). 🧰"
                },
                {
                    keywords: ['ui', 'ux', 'design', 'interface'],
                    answer: "She's really into UI/UX Design: she thinks about the experience and look of interfaces, prototyping in Figma before coding. 🎨"
                },
                {
                    keywords: ['ai', 'artificial intelligence', 'api', 'chatbot', 'how do you work', 'are you an ai', 'assistant'],
                    answer: "Great question! Today I work as an assistant with the portfolio's knowledge base, running 100% in the browser (nothing is sent out). It can be upgraded to a real generative AI (like GPT or Gemini), but since the site is hosted on GitHub Pages — which is static — for security the AI API key is not integrated here, so it never gets exposed. 😉"
                }
            ]
        }
    };

    // Normaliza o texto para comparar (minúsculo, sem acentos, sem pontuação
    // e com letras repetidas reduzidas: "oiii" -> "oi", "tudoo" -> "tudo")
    function normalizeText(text) {
        return String(text)
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^a-z0-9\s]/g, ' ')
            .replace(/(.)\1+/g, '$1')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Procura na biblioteca a informação que melhor combina com a pergunta
    function findBestEntry(question, library) {
        const q = ' ' + normalizeText(question) + ' ';
        let best = null;
        let bestScore = 0;

        library.forEach((entry) => {
            let score = 0;
            entry.keywords.forEach((keyword) => {
                const k = normalizeText(keyword);
                // casa a palavra/frase inteira (evita falsos positivos como "oi" em "foi")
                if (k && q.includes(' ' + k + ' ')) {
                    score += k.length; // palavras mais específicas pesam mais
                }
            });
            if (score > bestScore) {
                bestScore = score;
                best = entry;
            }
        });

        return bestScore > 0 ? best : null;
    }

    // Responde a pergunta buscando na biblioteca do idioma atual
    function answerFromLibrary(question) {
        const t = translations[currentLang];
        const entry = findBestEntry(question, t.library);
        return entry ? entry.answer : t.fallback;
    }

    function updateChatLanguage() {
        const t = translations[currentLang];
        chatTitle.textContent = t.title;
        chatStatus.textContent = t.status;
        welcomeMsg.textContent = t.welcome;
        optionsLabel.textContent = t.optionsLabel;
        langToggle.textContent = t.langBtn;

        chatOptionsContainer.innerHTML = '';
        t.quickOptions.forEach((question) => {
            const btn = document.createElement('button');
            btn.className = 'chat-option-btn text-xs bg-primary-50 text-primary-700 px-3 py-2 rounded-full border border-primary-100 hover:bg-primary-600 hover:text-white transition-all';
            btn.textContent = question;
            btn.onclick = () => handleOptionClick(question);
            chatOptionsContainer.appendChild(btn);
        });
    }

    function handleOptionClick(question) {
        addMessage(question, true);
        respondTo(question);
    }

    // Mostra um "digitando..." e depois a resposta da biblioteca
    function respondTo(userQuestion) {
        const thinkingDiv = document.createElement('div');
        thinkingDiv.className = 'flex gap-2 chat-message-appear';
        thinkingDiv.innerHTML = `
            <div class="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center text-sm shrink-0">🌸</div>
            <div class="bg-white text-gray-700 border border-gray-100 p-3 rounded-2xl rounded-tl-none shadow-sm text-sm">
                <span class="inline-block animate-pulse">...</span>
            </div>
        `;
        chatMessages.appendChild(thinkingDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        const answer = answerFromLibrary(userQuestion);
        const delay = Math.min(900, 300 + answer.length * 5);

        setTimeout(() => {
            thinkingDiv.remove();
            addMessage(answer, false);
        }, delay);
    }

    function addMessage(text, isUser = false) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `flex gap-2 ${isUser ? 'flex-row-reverse' : ''} chat-message-appear`;
        
        const icon = isUser ? '👤' : '🌸';
        const bgClass = isUser ? 'bg-primary-600 text-white rounded-tr-none' : 'bg-white text-gray-700 rounded-tl-none border border-gray-100';
        
        messageDiv.innerHTML = `
            <div class="w-8 h-8 ${isUser ? 'bg-primary-700' : 'bg-primary-100'} rounded-full flex items-center justify-center text-sm shrink-0 shadow-sm">${icon}</div>
            <div class="${bgClass} p-3 rounded-2xl shadow-sm text-sm max-w-[80%]">
                ${text}
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    if (chatBubble && chatWindow && closeChat) {
        chatBubble.addEventListener('click', () => {
            chatWindow.classList.toggle('hidden');
            chatWindow.classList.toggle('show');
            if (!chatWindow.classList.contains('hidden')) {
                updateChatLanguage();
            }
            feather.replace();
        });

        closeChat.addEventListener('click', () => {
            chatWindow.classList.add('hidden');
            chatWindow.classList.remove('show');
        });

        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'pt' ? 'en' : 'pt';
            updateChatLanguage();
            
            const msg = currentLang === 'pt' ? 'Idioma alterado para Português' : 'Language changed to English';
            addMessage(msg, false);
        });

        const chatForm = document.getElementById('chat-form');
        const chatInput = document.getElementById('chat-input');
        if (chatForm && chatInput) {
            chatForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const question = chatInput.value.trim();
                if (question) {
                    addMessage(question, true);
                    respondTo(question);
                    chatInput.value = '';
                }
            });
        }
    }
});