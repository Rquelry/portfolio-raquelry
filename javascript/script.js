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
                        <a href="https://wa.me/5562994321999" target="_blank" rel="noopener noreferrer" class="bg-white/10 hover:bg-white/20 text-white p-3 rounded-full transition-all hover:-translate-y-1" title="WhatsApp">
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
            const name = document.getElementById('name').value.trim();
            const message = document.getElementById('message').value.trim();
            const whatsappMessage = `Olá Raquelry! 🌸\n\nNome: ${name}\n\nMensagem:\n${message}`;
            const whatsappUrl = `https://wa.me/5562994321999?text=${encodeURIComponent(whatsappMessage)}`;
            window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
    }

    // Jogo embutido: expandir e tela cheia
    const aboutWrap = document.querySelector('.about-with-music');
    const gameExpandBtn = document.getElementById('game-expand-btn');
    const gameFullscreenBtn = document.getElementById('game-fullscreen-btn');
    const gameFrameWrap = document.getElementById('game-frame-wrap');

    function setExpandIcon(expanded) {
        if (!gameExpandBtn) return;
        const icon = expanded ? 'minimize-2' : 'maximize-2';
        gameExpandBtn.innerHTML = `<i data-feather="${icon}" aria-hidden="true"></i>`;
        gameExpandBtn.setAttribute('aria-label', expanded ? 'Recolher jogo' : 'Expandir jogo');
        gameExpandBtn.title = expanded ? 'Recolher' : 'Expandir';
        if (window.feather) window.feather.replace();
    }

    if (gameExpandBtn && aboutWrap) {
        gameExpandBtn.addEventListener('click', function() {
            const expanded = aboutWrap.classList.toggle('is-game-expanded');
            setExpandIcon(expanded);
        });
    }

    if (gameFullscreenBtn && gameFrameWrap) {
        gameFullscreenBtn.addEventListener('click', function() {
            if (!document.fullscreenElement && !document.webkitFullscreenElement) {
                const req = gameFrameWrap.requestFullscreen || gameFrameWrap.webkitRequestFullscreen;
                if (req) req.call(gameFrameWrap);
            } else {
                const exit = document.exitFullscreen || document.webkitExitFullscreen;
                if (exit) exit.call(document);
            }
        });
    }

    const musicAudio = document.getElementById('music-audio');
    const musicCover = document.getElementById('music-cover');
    if (musicAudio && musicCover) {
        const musicTracks = [
            {
                title: 'A Town With An Ocean View',
                artist: "Kiki's Delivery Service OST",
                src: 'assets/music/a-town-with-an-ocean-view.mp3',
                cover: 'assets/music/covers/a-town-with-an-ocean-view.png'
            },
            {
                title: 'Garota de Ipanema',
                artist: 'Tom Jobim',
                src: 'musica garota ipanema.mp3',
                cover: 'assets/garota ipanema.jpeg'
            },
            {
                title: 'Carolina Carol Bela',
                artist: 'Toquinho',
                src: 'assets/musica 3.mp3',
                cover: 'assets/musica 3.avif'
            }
        ];
        const trackButtons = Array.from(document.querySelectorAll('[data-music-track]'));
        const currentTitle = document.getElementById('music-current-title');
        const currentArtist = document.getElementById('music-current-artist');
        const coverTitle = document.getElementById('music-cover-title');
        const coverArtist = document.getElementById('music-cover-artist');
        const playButton = document.getElementById('music-play');
        const playIcon = document.getElementById('music-play-icon');
        const progress = document.getElementById('music-progress');
        const currentTime = document.getElementById('music-current-time');
        const duration = document.getElementById('music-duration');
        const status = document.getElementById('music-status');
        const shuffleButton = document.getElementById('music-shuffle');
        const repeatButton = document.getElementById('music-repeat');
        let selectedTrackIndex = 0;
        let shuffleEnabled = false;
        let repeatEnabled = false;

        function formatMusicTime(seconds) {
            if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
            const minutes = Math.floor(seconds / 60);
            const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, '0');
            return `${minutes}:${remainingSeconds}`;
        }

        function setMusicPlaying(isPlaying) {
            const iconName = isPlaying ? 'pause' : 'play';
            playIcon.innerHTML = `<i data-feather="${iconName}" aria-hidden="true"></i>`;
            if (window.feather) window.feather.replace();
            playButton.setAttribute('aria-label', isPlaying ? 'Pausar música' : 'Tocar música');
        }

        function updateMusicProgress() {
            const hasDuration = Number.isFinite(musicAudio.duration) && musicAudio.duration > 0;
            if (hasDuration) {
                progress.value = String((musicAudio.currentTime / musicAudio.duration) * 100);
                duration.textContent = formatMusicTime(musicAudio.duration);
            } else {
                progress.value = '0';
                duration.textContent = '0:00';
            }
            currentTime.textContent = formatMusicTime(musicAudio.currentTime);
        }

        function renderSelectedTrack() {
            const track = musicTracks[selectedTrackIndex];
            musicCover.dataset.trackIndex = String(selectedTrackIndex);
            musicCover.style.backgroundImage =
                `linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(131, 24, 67, 0.16)), url("${track.cover}")`;
            musicCover.setAttribute('aria-label', `Capa de ${track.title}`);
            coverTitle.textContent = track.title.replace(' [letra]', '');
            coverArtist.textContent = track.artist;
            currentTitle.textContent = track.title;
            currentArtist.textContent = track.artist;
            trackButtons.forEach((button, index) => {
                const isSelected = index === selectedTrackIndex;
                button.classList.toggle('is-active', isSelected);
                if (isSelected) {
                    button.setAttribute('aria-current', 'true');
                } else {
                    button.removeAttribute('aria-current');
                }
            });
            updateMusicProgress();
            setMusicPlaying(false);
        }

        function selectMusicTrack(index, playAfterSelection) {
            selectedTrackIndex = (index + musicTracks.length) % musicTracks.length;
            musicAudio.pause();
            musicAudio.removeAttribute('src');
            delete musicAudio.dataset.source;
            musicAudio.load();
            renderSelectedTrack();
            status.textContent = playAfterSelection
                ? 'Preparando a faixa selecionada...'
                : 'As músicas serão adicionadas em breve.';
            if (playAfterSelection) playSelectedMusic();
        }

        function playSelectedMusic() {
            const track = musicTracks[selectedTrackIndex];
            if (musicAudio.dataset.source !== track.src) {
                musicAudio.src = track.src;
                musicAudio.dataset.source = track.src;
                musicAudio.load();
            }
            musicAudio.loop = repeatEnabled;
            musicAudio.play().then(() => {
                status.textContent = `Tocando: ${track.title}`;
                setMusicPlaying(true);
            }).catch(() => {
                status.textContent = 'Essa faixa ainda será adicionada ao cantinho musical.';
                setMusicPlaying(false);
            });
        }

        function getNextMusicIndex() {
            return shuffleEnabled
                ? (selectedTrackIndex + 1 + Math.floor(Math.random() * (musicTracks.length - 1))) % musicTracks.length
                : selectedTrackIndex + 1;
        }

        trackButtons.forEach((button) => {
            button.addEventListener('click', () => {
                selectMusicTrack(Number(button.dataset.musicTrack), true);
            });
        });

        playButton.addEventListener('click', () => {
            if (musicAudio.paused) {
                playSelectedMusic();
            } else {
                musicAudio.pause();
                setMusicPlaying(false);
            }
        });

        document.getElementById('music-previous').addEventListener('click', () => {
            if (musicAudio.currentTime > 3) {
                musicAudio.currentTime = 0;
                return;
            }
            selectMusicTrack(selectedTrackIndex - 1, true);
        });

        document.getElementById('music-next').addEventListener('click', () => {
            selectMusicTrack(getNextMusicIndex(), true);
        });

        shuffleButton.addEventListener('click', () => {
            shuffleEnabled = !shuffleEnabled;
            shuffleButton.setAttribute('aria-pressed', String(shuffleEnabled));
            shuffleButton.classList.toggle('is-enabled', shuffleEnabled);
            status.textContent = shuffleEnabled ? 'Modo aleatório ativado.' : 'Modo aleatório desativado.';
        });

        repeatButton.addEventListener('click', () => {
            repeatEnabled = !repeatEnabled;
            musicAudio.loop = repeatEnabled;
            repeatButton.setAttribute('aria-pressed', String(repeatEnabled));
            repeatButton.classList.toggle('is-enabled', repeatEnabled);
            status.textContent = repeatEnabled ? 'Repetição ativada.' : 'Repetição desativada.';
        });

        progress.addEventListener('input', () => {
            if (Number.isFinite(musicAudio.duration) && musicAudio.duration > 0) {
                musicAudio.currentTime = (Number(progress.value) / 100) * musicAudio.duration;
            }
        });

        musicAudio.addEventListener('timeupdate', updateMusicProgress);
        musicAudio.addEventListener('loadedmetadata', updateMusicProgress);
        musicAudio.addEventListener('ended', () => {
            if (!repeatEnabled) selectMusicTrack(getNextMusicIndex(), true);
        });
        musicAudio.addEventListener('error', () => {
            status.textContent = 'Essa faixa ainda será adicionada ao cantinho musical.';
            setMusicPlaying(false);
        });
        renderSelectedTrack();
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
            welcome: 'Oii! Tudo bem? 😊 Em que posso ajudar?',
            optionsLabel: 'Sugestões:',
            langBtn: 'EN',
            fallback: 'Essa informação não está na minha biblioteca ainda. 🌸 Posso conversar sobre a trajetória da Raquelry, os projetos e suas funções, tecnologias que ela usa, o que ainda está estudando, UI/UX, hospedagem, o chatbot e como entrar em contato. Você pode perguntar, por exemplo: “para que serve o Florescer?”, “o que é o Crow Bird 🐦‍⬛?” ou “ela já domina apps Android?”.',
            quickOptions: [
                'Quem é a Raquelry?',
                'Quais são os projetos?',
                'Quais tecnologias ela usa?',
                'Para que serve o Florescer?',
                'O que ela ainda está estudando?',
                'Como entrar em contato?'
            ],
            library: [
                {
                    intent: 'greeting',
                    keywords: ['oi', 'ola', 'oie', 'opa', 'e ai', 'eai', 'tudo bem', 'tudo bom', 'como vai', 'beleza', 'fala', 'falae', 'salve', 'bom dia', 'boa tarde', 'boa noite', 'hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening'],
                    answer: 'Oii! Tudo bem? 😊 Em que posso ajudar?'
                },
                {
                    keywords: ['quem e a raquelry', 'quem e ela', 'quem e', 'sobre a raquelry', 'sobre ela', 'perfil', 'se apresente', 'apresente', 'fale sobre ela'],
                    answer: 'A Raquelry Fonseca é estudante de Engenharia de Software, apaixonada por tecnologia e com foco em desenvolvimento web. Também está aperfeiçoando seus conhecimentos em apps mobile e Android, com o objetivo de atuar nessa área futuramente. 💖'
                },
                {
                    keywords: ['curso', 'faculdade', 'estuda', 'formacao', 'graduacao', 'periodo', 'engenharia de software', 'estudando'],
                    answer: 'Ela faz Engenharia de Software e está no 4º período (em andamento). 🎓'
                },
                {
                    keywords: ['habilidades', 'skills', 'tecnologias', 'ferramentas', 'stack', 'linguagens', 'o que ela sabe', 'conhecimentos'],
                    answer: 'A Raquelry tem foco em desenvolvimento web e conhecimentos em HTML, CSS, JavaScript, React, Next.js e Tailwind CSS, além de SQL, JSON, Supabase e UI/UX. Ela está aperfeiçoando seus conhecimentos em Ionic e desenvolvimento de apps mobile e Android. Também usa VS Code, Figma, Git/GitHub e Vercel. 🛠️'
                },
                {
                    keywords: ['ionic', 'android', 'aplicativo', 'aplicativos', 'app', 'apps', 'mobile', 'celular'],
                    answer: 'A Raquelry está aperfeiçoando seus conhecimentos em desenvolvimento de apps mobile e Android, especialmente com Ionic. 🌱 Essa área ainda está em aprendizado, e ela pretende se desenvolver nela futuramente. 📱'
                },
                {
                    keywords: ['projetos', 'portfolio', 'trabalhos', 'sites', 'o que ela criou', 'desenvolveu', 'quais sites'],
                    answer: 'Ela tem projetos de estudo, gestão, e-commerce e jogos, como Florescer, Empréstimo Jardim Colorado, Ateliê Lumiar, Virtuosa Laços, Crow Bird, Lifestyle Fit e Oficina de Costura. Qual deles você quer conhecer primeiro? 🌸'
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
                    answer: 'O processo dela: primeiro o design no Figma (UI/UX), depois o desenvolvimento web com HTML, CSS e JavaScript, usando React e Tailwind CSS na interface. Ela versiona os projetos com Git/GitHub e publica na Vercel. Em paralelo, está aperfeiçoando os conhecimentos em Ionic e apps mobile/Android; para dados, estuda e usa ferramentas como Supabase e SQL. 💻'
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
                },
                {
                    keywords: ['portfolio da raquelry', 'site da raquelry', 'este site', 'portfolio pessoal', 'sobre este portfolio'],
                    answer: 'Este portfólio apresenta a trajetória, os estudos, as ferramentas e os projetos da Raquelry Fonseca. Você pode navegar pelos cards para abrir os projetos, conhecer um pouco sobre a jornada dela e usar o formulário para falar com ela pelo WhatsApp. 🌸'
                },
                {
                    keywords: ['para quem', 'publico alvo', 'quem usa', 'clientes', 'comercio local', 'pequenas empresas'],
                    answer: 'A Raquelry tem interesse em criar sistemas gerenciais para empresas e comércios locais. A ideia é desenvolver ferramentas que ajudem a organizar tarefas do dia a dia, como pedidos, estoque, empréstimos e chamados técnicos. 🎯'
                },
                {
                    keywords: ['por que ela programa', 'motivacao', 'inspiracao', 'desde crianca', 'paixao por tecnologia'],
                    answer: 'A curiosidade por tecnologia vem desde a infância: ela gosta de entender como as coisas funcionam por trás das telas. Essa curiosidade a levou a estudar Engenharia de Software e explorar desenvolvimento web, design de interfaces e soluções para problemas reais. 💖'
                },
                {
                    keywords: ['como ela aprende', 'aprendizado', 'estudando', 'em andamento', 'iniciante', 'o que esta aprendendo'],
                    answer: 'A Raquelry cursa Engenharia de Software e amplia seus conhecimentos com projetos práticos. Seu foco atual é desenvolvimento web; em paralelo, está aperfeiçoando conhecimentos em Ionic e apps mobile/Android, área em que deseja se desenvolver futuramente. 🌱'
                },
                {
                    keywords: ['ela ainda esta aprendendo android apps', 'ainda esta aprendendo android', 'ela ainda estuda apps android', 'ela ja domina apps android', 'ja domina apps android', 'domina apps android', 'android ela sabe', 'domina android', 'ja sabe ionic', 'experiencia com ionic', 'ja criou app mobile', 'app android publicado'],
                    answer: 'A Raquelry está aperfeiçoando os conhecimentos em Ionic e desenvolvimento mobile/Android. Ainda está aprendendo essa área e pretende se desenvolver nela futuramente; o foco atual e os projetos do portfólio são principalmente web. 📱'
                },
                {
                    keywords: ['projeto para estudar', 'organizar estudos', 'estuda com florescer', 'como funciona florescer', 'pomodoro florescer'],
                    answer: 'O Florescer foi pensado para ajudar a organizar estudos para concursos e faculdade. Reúne painel, calendário, cronograma, matérias, Pomodoro com registro de horas, relatórios mensais e recompensas com pétalas. As informações ficam salvas no próprio navegador, sem login. 🌸 Link: https://organiza-o-estudo.vercel.app/'
                },
                {
                    keywords: ['estoque', 'emprestimo de equipamento', 'chamado tecnico', 'sistema do sesi', 'jardim colorado funcionalidades'],
                    answer: 'O Empréstimo Jardim Colorado atende equipes de TI de escolas da rede SESI. Ajuda a acompanhar empréstimos de equipamentos e periféricos, estoque, chamados técnicos, tarefas e credenciais. É um projeto de gestão, não uma loja virtual. 🧰 Link: https://jardim-colorado.vercel.app/'
                },
                {
                    keywords: ['comprar laco', 'pedido de laco', 'carrinho virtuosa', 'como comprar virtuosa', 'presilhas infantis'],
                    answer: 'Na Virtuosa Laços, a pessoa pode conhecer os laços e presilhas infantis artesanais, escolher produtos, adicionar ao carrinho e combinar a finalização do pedido pelo WhatsApp ou Instagram. 🎀 Link: https://virtuosalacos.vercel.app/'
                },
                {
                    keywords: ['como joga crow bird', 'jogabilidade', 'pontuacao crow', 'recorde crow', 'jogo de halloween'],
                    answer: 'No Crow Bird, você controla um corvo mágico com chapéu de bruxa e tenta voar o mais longe possível, desviando dos pilares para bater seu recorde. É um jogo arcade feito em JavaScript com tema de Halloween. 🐦‍⬛ Link: https://crow-bird-rquelry.vercel.app/'
                },
                {
                    keywords: ['luma', 'assistente do atelie', 'o que luma faz', 'atrasado pedido', 'pedido de costura'],
                    answer: 'A Luma é a assistente do Ateliê Lumiar, não a assistente deste portfólio. O sistema ajuda a cadastrar clientes, acompanhar peças e prazos e visualizar o lucro; a Luma resume o que está atrasado ou pendente. 🧵'
                },
                {
                    keywords: ['sites ou aplicativos', 'sites publicados', 'projetos web', 'tem app publicado', 'portfolio projetos web'],
                    answer: 'Os projetos apresentados no portfólio são sites e aplicações web: há um organizador de estudos, sistemas de gestão, uma loja virtual e um jogo. A Raquelry também está aperfeiçoando conhecimentos em Ionic para, futuramente, desenvolver apps mobile e Android. 🌐'
                },
                {
                    keywords: ['html css javascript', 'front end', 'frontend', 'interface dos sites', 'como monta a interface'],
                    answer: 'No desenvolvimento web, a Raquelry usa HTML, CSS e JavaScript e também trabalha com React, Next.js e Tailwind CSS. Essas tecnologias ajudam a construir a estrutura, o comportamento e a apresentação das interfaces dos projetos. 💻'
                },
                {
                    keywords: ['banco de dados supabase', 'para que serve supabase', 'sql json', 'dados dos projetos'],
                    answer: 'SQL e JSON fazem parte dos conhecimentos listados no portfólio, e o Supabase é uma das ferramentas que a Raquelry usa para trabalhar com dados. A escolha do armazenamento depende do projeto: por exemplo, o Florescer informa que salva os dados no navegador. 🗄️'
                },
                {
                    keywords: ['como escolhe cores', 'figma antes de programar', 'prototipo', 'design antes do codigo'],
                    answer: 'A Raquelry se interessa por UI/UX e usa o Figma para pensar e prototipar interfaces antes de programar. A intenção é considerar tanto a aparência quanto a experiência de quem vai usar o site. 🎨'
                },
                {
                    keywords: ['como ver os projetos', 'visitar os projetos', 'abrir portfolio', 'links dos projetos', 'quero conhecer os sites'],
                    answer: 'Role até a seção “Meus Projetos” e escolha “Acessar Site” no card que quiser conhecer. Cada card apresenta um resumo e abre o projeto correspondente em outra página. 🚀'
                },
                {
                    keywords: ['o que ela busca', 'oportunidade', 'colaboracao', 'trabalhar com ela', 'proposta de trabalho'],
                    answer: 'A seção de contato diz que a Raquelry está aberta a novas oportunidades e colaborações. Para conversar com ela, use o formulário do site: ele prepara a mensagem para envio pelo WhatsApp. 💌'
                },
                {
                    keywords: ['whatsapp contato', 'mandar mensagem', 'falar diretamente', 'como contratar'],
                    answer: 'O WhatsApp é o meio oficial de contato da Raquelry. Use o formulário na seção “Vamos Conversar” para preencher seu nome e mensagem; ao enviar, o site abre o WhatsApp com o texto preparado. Link direto: https://wa.me/5562994321999'
                },
                {
                    keywords: ['github vercel diferenca', 'onde esta o codigo', 'onde esta o site', 'github pages portfolio'],
                    answer: 'O GitHub guarda o código do portfólio, enquanto o GitHub Pages publica este site estático. Os projetos individuais do portfólio estão publicados na Vercel. Assim, código e site publicado podem ficar em serviços diferentes. 🚀'
                },
                {
                    keywords: ['sem internet', 'dados enviados', 'privacidade chatbot', 'guarda minhas perguntas', 'salva conversa'],
                    answer: 'Este chatbot consulta uma biblioteca que já está no próprio site. Ele não usa API de IA nem envia a pergunta para um serviço de IA; também não foi configurado para guardar o histórico da conversa. A resposta fica limitada às informações cadastradas no portfólio. 🔒'
                },
                {
                    keywords: ['me conta mais', 'fale mais', 'mais detalhes', 'pode explicar melhor', 'continua', 'e depois'],
                    intent: 'follow-up',
                    answer: 'Claro! Posso detalhar a trajetória da Raquelry, as funções de cada projeto, as tecnologias que ela usa, o processo de criação dos sites ou o que ainda está estudando. Qual desses assuntos você quer explorar? 😊'
                },
                {
                    keywords: ['tchau', 'ate mais', 'ate logo', 'vou embora', 'bye', 'goodbye'],
                    answer: 'Foi um prazer conversar com você! 🌸 Se quiser conhecer os projetos ou falar com a Raquelry, é só voltar ao portfólio. Até mais!'
                }
            ]
        },
        en: {
            title: "Raquelry's Assistant",
            status: 'Online now',
            welcome: 'Hi! How are you? 😊 What can I help you with?',
            optionsLabel: 'Suggestions:',
            langBtn: 'PT',
            fallback: "That information isn't in my library yet. 🌸 I can talk about Raquelry's journey, project features, technologies she uses, what she is still learning, UI/UX, hosting, this chatbot and how to contact her. Try asking: “what is Florescer for?”, “what is Crow Bird? 🐦‍⬛” or “has she mastered Android apps?”",
            quickOptions: [
                'Who is Raquelry?',
                'What are the projects?',
                'What technologies does she use?',
                'What is Florescer for?',
                'What is she still learning?',
                'How can I get in touch?'
            ],
            library: [
                {
                    intent: 'greeting',
                    keywords: ['hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening', 'how are you', 'how s it going', 'whats up', 'what s up'],
                    answer: 'Hi! How are you? 😊 What can I help you with?'
                },
                {
                    keywords: ['who is raquelry', 'who is she', 'about raquelry', 'about her', 'profile', 'introduce'],
                    answer: "Raquelry Fonseca is a Software Engineering student passionate about technology and focused on web development. She is also improving her knowledge of mobile and Android apps, with the goal of working in this area in the future. 💖"
                },
                {
                    keywords: ['course', 'college', 'university', 'studies', 'degree', 'studying'],
                    answer: "She studies Software Engineering and is in her 4th semester (in progress). 🎓"
                },
                {
                    keywords: ['skills', 'technologies', 'tools', 'stack', 'languages'],
                    answer: "Raquelry focuses on web development and has knowledge of HTML, CSS, JavaScript, React, Next.js and Tailwind CSS, as well as SQL, JSON, Supabase and UI/UX. She is improving her knowledge of Ionic and mobile/Android app development. She also uses VS Code, Figma, Git/GitHub and Vercel. 🛠️"
                },
                {
                    keywords: ['ionic', 'android', 'app', 'apps', 'mobile', 'phone'],
                    answer: "Raquelry is improving her knowledge of mobile and Android app development, especially with Ionic. 🌱 She is still learning this area and hopes to develop her skills further in the future. 📱"
                },
                {
                    keywords: ['projects', 'portfolio', 'work', 'sites', 'what did she build'],
                    answer: "Her portfolio includes study, management, e-commerce and game projects, such as Florescer, Empréstimo Jardim Colorado, Ateliê Lumiar, Virtuosa Laços, Crow Bird, Lifestyle Fit and Oficina de Costura. Which one would you like to explore first? 🌸"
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
                    answer: "Her process starts with design in Figma (UI/UX), followed by web development with HTML, CSS and JavaScript, using React and Tailwind CSS for interfaces. She versions projects with Git/GitHub and deploys them on Vercel. Alongside that, she is improving her knowledge of Ionic and mobile/Android apps; she also studies and uses tools such as Supabase and SQL for data. 💻"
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
                },
                {
                    keywords: ['raquelry portfolio', 'her website', 'this website', 'personal portfolio', 'about this portfolio'],
                    answer: "This portfolio presents Raquelry Fonseca's journey, studies, tools and projects. You can open projects from their cards, learn about her background and use the form to contact her through WhatsApp. 🌸"
                },
                {
                    keywords: ['who is it for', 'target audience', 'local businesses', 'small businesses', 'who uses'],
                    answer: "Raquelry is interested in building management systems for companies and local businesses. The idea is to create tools that help organize everyday work, such as orders, inventory, equipment loans and technical requests. 🎯"
                },
                {
                    keywords: ['why does she code', 'motivation', 'inspiration', 'passion for technology', 'since childhood'],
                    answer: "Her curiosity about technology started in childhood: she likes understanding what happens behind the screens. That curiosity led her to study Software Engineering and explore web development, interface design and practical solutions. 💖"
                },
                {
                    keywords: ['how is she learning', 'learning journey', 'beginner', 'what is she studying', 'still learning'],
                    answer: "Raquelry is studying Software Engineering and expanding her knowledge through practical projects. Her current focus is web development; alongside that, she is improving her knowledge of Ionic and mobile/Android apps, an area she hopes to develop further in the future. 🌱"
                },
                {
                    keywords: ['is she still learning android apps', 'still learning android apps', 'has she mastered android apps', 'does she already know android', 'does she know android', 'does she know ionic', 'ionic experience', 'published android app', 'already built mobile app'],
                    answer: "Raquelry is improving her knowledge of Ionic and mobile/Android development. She is still learning this area and hopes to develop it further in the future; her current focus and portfolio projects are mainly web. 📱"
                },
                {
                    keywords: ['study project', 'how does florescer work', 'pomodoro florescer', 'study planner features'],
                    answer: "Florescer was designed to help organize studying for exams and college. It includes a dashboard, calendar, schedule, subjects, a Pomodoro timer that tracks hours, monthly reports and petal rewards. Information is saved in the browser, with no login. 🌸 Link: https://organiza-o-estudo.vercel.app/"
                },
                {
                    keywords: ['inventory', 'equipment loans', 'technical tickets', 'sesi system', 'jardim colorado features'],
                    answer: "Empréstimo Jardim Colorado is for school IT teams in the SESI network. It helps track equipment and peripheral loans, inventory, technical requests, tasks and credentials. It is a management project, not an online store. 🧰 Link: https://jardim-colorado.vercel.app/"
                },
                {
                    keywords: ['buy bows', 'virtuosa cart', 'how to order virtuosa', 'handmade bows', 'kids hair clips'],
                    answer: "On Virtuosa Laços, customers can browse handmade children's bows and hair clips, choose products, add them to a cart and arrange checkout via WhatsApp or Instagram. 🎀 Link: https://virtuosalacos.vercel.app/"
                },
                {
                    keywords: ['how to play crow bird', 'crow bird gameplay', 'crow bird score', 'halloween game'],
                    answer: "In Crow Bird, you control a magical crow wearing a witch hat and try to fly as far as possible while dodging pillars to beat your record. It is a JavaScript arcade game with a Halloween theme. 🐦‍⬛ Link: https://crow-bird-rquelry.vercel.app/"
                },
                {
                    keywords: ['luma', 'atelier assistant', 'what does luma do', 'sewing orders', 'late orders'],
                    answer: "Luma is the assistant inside Ateliê Lumiar, not this portfolio's assistant. The system helps register clients, track pieces and deadlines, and view profit; Luma summarizes what is late or pending. 🧵"
                },
                {
                    keywords: ['websites or apps', 'published websites', 'web projects', 'published app', 'portfolio web projects'],
                    answer: "The portfolio projects are websites and web apps: a study organizer, management systems, an online store and a game. Raquelry is also improving her Ionic knowledge so she can develop mobile and Android apps in the future. 🌐"
                },
                {
                    keywords: ['html css javascript', 'front end', 'frontend', 'website interface', 'build the interface'],
                    answer: "For web development, Raquelry uses HTML, CSS and JavaScript, and also works with React, Next.js and Tailwind CSS. These technologies help build the structure, behavior and presentation of project interfaces. 💻"
                },
                {
                    keywords: ['supabase database', 'what is supabase for', 'sql json', 'project data'],
                    answer: "SQL and JSON are among the skills listed in the portfolio, and Supabase is one of the tools Raquelry uses to work with data. Storage depends on the project; for example, Florescer says it saves information in the browser. 🗄️"
                },
                {
                    keywords: ['choose colors', 'figma before coding', 'prototype', 'design before code'],
                    answer: "Raquelry is interested in UI/UX and uses Figma to think through and prototype interfaces before coding. The goal is to consider both how a site looks and how it feels to use. 🎨"
                },
                {
                    keywords: ['see the projects', 'visit projects', 'open portfolio', 'project links', 'explore the websites'],
                    answer: "Scroll to the “Meus Projetos” section and choose “Acessar Site” on the card you want to explore. Each card has a short description and opens its project in another page. 🚀"
                },
                {
                    keywords: ['opportunity', 'collaboration', 'work with her', 'job proposal', 'what is she looking for'],
                    answer: "The contact section says Raquelry is open to new opportunities and collaborations. To reach her, use the site form; it prepares your message to send through WhatsApp. 💌"
                },
                {
                    keywords: ['whatsapp contact', 'send a message', 'contact her directly', 'how to hire'],
                    answer: "WhatsApp is Raquelry's official contact channel. Use the form in the “Vamos Conversar” section to enter your name and message; submitting it opens WhatsApp with the text prepared. Direct link: https://wa.me/5562994321999"
                },
                {
                    keywords: ['github vs vercel', 'where is the code', 'where is the website', 'github pages portfolio'],
                    answer: "GitHub stores the portfolio code, while GitHub Pages publishes this static site. The individual portfolio projects are deployed on Vercel. Code and published websites can live on different services. 🚀"
                },
                {
                    keywords: ['offline', 'data sent', 'chatbot privacy', 'store my questions', 'save conversation'],
                    answer: "This chatbot searches a knowledge library included in the site. It does not use an AI API or send questions to an AI service, and it is not configured to save conversation history. Its answers are limited to information stored in the portfolio. 🔒"
                },
                {
                    keywords: ['tell me more', 'more details', 'explain more', 'go on', 'what else'],
                    intent: 'follow-up',
                    answer: "Sure! I can tell you more about Raquelry's journey, each project's features, the technologies she uses, how she builds websites, or what she is still learning. Which topic would you like to explore? 😊"
                },
                {
                    keywords: ['bye', 'goodbye', 'see you', 'talk later'],
                    answer: "It was lovely chatting with you! 🌸 Come back to explore the projects or contact Raquelry through the portfolio. See you!"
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
        const normalizedQuestion = normalizeText(question);
        const q = ' ' + normalizedQuestion + ' ';
        let best = null;
        let bestScore = 0;

        library.forEach((entry) => {
            if (entry.intent === 'greeting') {
                const isStandaloneGreeting = entry.keywords.some((keyword) => {
                    const greeting = normalizeText(keyword);
                    const allowedFollowUps = currentLang === 'pt'
                        ? ['tudo bem', 'tudo bom', 'como vai']
                        : ['how are you', 'how s it going'];
                    return normalizedQuestion === greeting || allowedFollowUps.some((suffix) =>
                        normalizedQuestion === `${greeting} ${suffix}`
                    );
                });
                if (!isStandaloneGreeting) return;
            }

            if (entry.intent === 'follow-up') {
                const hasSpecificTopic = library.some((otherEntry) =>
                    otherEntry !== entry && otherEntry.keywords.some((keyword) => {
                        const k = normalizeText(keyword);
                        return k && q.includes(' ' + k + ' ');
                    })
                );
                if (hasSpecificTopic) return;
            }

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

    // Mantém cada resposta curta e focada em um único tópico.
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
