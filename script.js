import { 
    auth, signInWithEmailAndPassword, createUserWithEmailAndPassword, 
    onAuthStateChanged, signOut, updateProfile 
} from './auth.js';

const contentArea = document.getElementById('content-area');
const authModal = document.getElementById('auth-modal');
const authForm = document.getElementById('auth-form');
const groupName = document.getElementById('group-name');
const groupConfirm = document.getElementById('group-confirm');
const authSubmitBtn = document.getElementById('auth-submit');

let authMode = 'login'; // Estado inicial do modal

// ESTRUTURA EDITORIAL COMPLETA (BRIEFING)
// Controla o conteúdo de cada aba dinamicamente
const pages = {
    home: `
        <section id="hero">
            <div class="hero-content">
                <h1>A Voz da Arquibancada,<br>a Alma do Jogo.</h1>
                <p>Memória, Cultura e o Negócio da Bola.</p>
            </div>
        </section>
        <section class="content-section">
            <h2>Destaques Jornalísticos</h2>
            <div class="grid-cards">
                <div class="card"><div class="card-img"></div><div class="card-body"><h3>O Dérbi de 1917</h3><p>Crônica detalhada sobre o confronto que deu origem à rivalidade.</p></div></div>
                <div class="card"><div class="card-img"></div><div class="card-body"><h3>Arquibancada Viva</h3><p>HQ exclusiva e foto-depoimentos contando a história das torcidas.</p></div></div>
            </div>
        </section>`,
    historia: `
        <section class="content-section">
            <h2>Memória & Herança</h2>
            <div class="grid-cards">
                <div class="card"><div class="card-body"><h3>Arquivo da Bola</h3><p>Crônica histórica com scroll telling imersivo.</p></div></div>
                <div class="card"><div class="card-body"><h3>Herança da Bola</h3><p>Reportagem histórica com entrevistas e fotos inéditas.</p></div></div>
                <div class="card"><div class="card-body"><h3>Mapa Interativo</h3><p>Explore os locais históricos do clássico em Campinas.</p></div></div>
            </div>
        </section>`,
    cultura: `
        <section class="content-section">
            <h2>Cultura & Tradição</h2>
            <div class="grid-cards">
                <div class="card"><div class="card-body"><h3>Além do Gramado</h3><p>Reportagem multimídia sobre o impacto social do clássico.</p></div></div>
                <div class="card"><div class="card-body"><h3>Dérbi em HQ</h3><p>A história contada através de traços marcantes.</p></div></div>
                <div class="card"><div class="card-body"><h3>Crônica Narrativa</h3><p>Texto literário explorando a subjetividade do torcedor.</p></div></div>
            </div>
        </section>`,
    economia: `
        <section class="content-section">
            <h2>O Negócio da Bola</h2>
            <div class="grid-cards">
                <div class="card"><div class="card-body"><h3>Cofre do Clube</h3><p>Análise financeira comparativa e projeções simuladas.</p></div></div>
                <div class="card"><div class="card-body"><h3>Mercado da Bola</h3><p>Infográfico comparativo de contratações históricas.</p></div></div>
                <div class="card"><div class="card-body"><h3>Guia Gastronômico</h3><p>O cardápio do Dérbi: onde comer nos arredores.</p></div></div>
            </div>
        </section>`,
    sobre: `
        <section class="content-section">
            <h2>Sobre o Narrativas</h2>
            <p style="max-width: 800px; color: #aaa; font-size: 1.1rem; line-height: 1.8;">Um projeto dedicado à preservação da memória do maior clássico campineiro através do jornalismo multimídia de profundidade. Unindo tecnologia, economia e paixão.</p>
        </section>`
};

// Lógica de Navegação de Abas (Moderna e Suave)
document.querySelectorAll('.tab-link').forEach(link => {
    link.onclick = (e) => {
        e.preventDefault();
        const tab = e.target.dataset.tab;
        
        // Injeta o conteúdo completo da página
        contentArea.innerHTML = pages[tab];
        
        // Atualiza estado ativo na navbar
        document.querySelectorAll('.tab-link').forEach(l => l.classList.remove('active'));
        e.target.classList.add('active');
        
        // Rola suavemente para o topo (UX moderno)
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Recarrega a lógica do olho da senha se o modal foi renderizado na aba
        initTogglePassword(); 
    };
});

// LÓGICA DE VISUALIZAÇÃO DE SENHA (UX REFINADA)
function initTogglePassword() {
    document.querySelectorAll('.toggle-password').forEach(icon => {
        // Remove listeners antigos para não duplicar
        icon.onclick = null; 
        
        icon.onclick = function() {
            const input = document.getElementById(this.dataset.target);
            if (input.type === "password") {
                input.type = "text";
                this.classList.replace('fa-eye', 'fa-eye-slash'); // Muda ícone moderno
            } else {
                input.type = "password";
                this.classList.replace('fa-eye-slash', 'fa-eye');
            }
        };
    });
}
// Inicializa na carga da página
initTogglePassword();


// INTERFACE DO MODAL DE AUTENTICAÇÃO
const loginOpenBtn = document.getElementById('btn-login-open');
const modalCloseBtn = document.querySelector('.close-modal');

loginOpenBtn.onclick = () => authModal.style.display = 'block';
modalCloseBtn.onclick = () => authModal.style.display = 'none';

// Fecha modal clicando fora (UX moderna)
window.onclick = (e) => {
    if (e.target == authModal) {
        authModal.style.display = 'none';
    }
}

// Troca entre Login e Cadastro dentro do Modal
document.getElementById('tab-login').onclick = () => {
    authMode = 'login'; 
    authSubmitBtn.innerText = 'Entrar';
    groupName.classList.add('hidden'); // Esconde campo nome
    groupConfirm.classList.add('hidden'); // Esconde confirmação senha
    document.getElementById('tab-login').classList.add('active');
    document.getElementById('tab-register').classList.remove('active');
};

document.getElementById('tab-register').onclick = () => {
    authMode = 'register'; 
    authSubmitBtn.innerText = 'Criar Perfil Narrativas';
    groupName.classList.remove('hidden'); // Mostra campo nome
    groupConfirm.classList.remove('hidden'); // Mostra confirmação senha
    document.getElementById('tab-register').classList.add('active');
    document.getElementById('tab-login').classList.remove('active');
};

// SUBMISSÃO DO FORMULÁRIO PARA FIREBASE AUTH
authForm.onsubmit = async (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const pass = document.getElementById('password').value;
    
    // Feedback visual moderno no botão
    authSubmitBtn.innerText = "Processando...";
    authSubmitBtn.disabled = true;

    try {
        if(authMode === 'login') {
            // Tenta Login
            await signInWithEmailAndPassword(auth, email, pass);
        } else {
            // Tenta Cadastro
            const name = document.getElementById('reg-name').value;
            const confirmPass = document.getElementById('confirm-password').value;
            
            // Validações básicas modernas
            if(pass.length < 6) throw new Error("A senha deve ter pelo menos 6 caracteres.");
            if(pass !== confirmPass) throw new Error("As senhas não coincidem!");
            if(name.length < 3) throw new Error("Por favor, digite seu nome completo.");
            
            // Cria usuário
            const userCred = await createUserWithEmailAndPassword(auth, email, pass);
            // Atualiza o displayName (Nome) imediatamente no Auth
            await updateProfile(userCred.user, { displayName: name });
        }
        // Fecha modal e limpa form se der certo
        authModal.style.display = 'none';
        authForm.reset();
        
    } catch (err) {
        // Alert nativo sutil
        alert("Erro na autenticação: " + err.message);
    } finally {
        // Restaura estado do botão
        authSubmitBtn.disabled = false;
        authSubmitBtn.innerText = authMode === 'login' ? 'Entrar' : 'Criar Perfil Narrativas';
    }
};

// Lógica do Botão Sair
document.getElementById('btn-logout').onclick = () => {
    signOut(auth).then(() => {
        // Redireciona para home ao deslogar (UX moderno)
        window.location.href = 'index.html';
    });
};

// OBSERVADOR GLOBAL DE ESTADO DE AUTENTICAÇÃO (O CORAÇÃO DO SISTEMA)
onAuthStateChanged(auth, (user) => {
    const loginBtn = document.getElementById('btn-login-open');
    const logoutBtn = document.getElementById('btn-logout');
    const userDisplay = document.getElementById('user-display-name');

    if (user) {
        // ESTADO LOGADO
        loginBtn.classList.add('hidden'); // Esconde botão acessar
        logoutBtn.classList.remove('hidden'); // Mostra botão sair
        
        // UX Refinada: Prioriza o displayName cadastrado. Senão, quebra o email.
        const userName = user.displayName || user.email.split('@')[0];
        
        // Atualiza o link do perfil moderno na navbar
        userDisplay.innerText = userName; 
        userDisplay.classList.remove('hidden');
    } else {
        // ESTADO DESLOGADO
        loginBtn.classList.remove('hidden'); // Mostra botão acessar
        logoutBtn.classList.add('hidden'); // Esconde botão sair
        userDisplay.classList.add('hidden'); // Esconde link perfil
    }
});