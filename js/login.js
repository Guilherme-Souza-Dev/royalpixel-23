// Sistema de Login
document.addEventListener('DOMContentLoaded', function() {
    // Elementos
    const loginBtn = document.getElementById('login-btn');
    const loginModal = document.getElementById('login-modal');
    const closeBtn = document.querySelector('.close');
    const loginForm = document.getElementById('login-form');
    const loginMessage = document.getElementById('login-message');
    
    // Usuários válidos (em produção, viria do backend)
    const validUsers = {
        'admin': 'admin123',
        'guilherme': 'pixel2024',
        'guest': 'guest123'
    };
    
    // Estado do login
    let isLoggedIn = false;
    let currentUser = null;
    
    // Verificar se já está logado (localStorage)
    checkLoginStatus();
    
    // Abrir modal de login
    loginBtn.addEventListener('click', function() {
        if (isLoggedIn) {
            logout();
        } else {
            loginModal.style.display = 'block';
            document.getElementById('username').focus();
        }
    });
    
    // Fechar modal
    closeBtn.addEventListener('click', function() {
        loginModal.style.display = 'none';
        clearLoginForm();
    });
    
    // Fechar modal clicando fora
    window.addEventListener('click', function(e) {
        if (e.target === loginModal) {
            loginModal.style.display = 'none';
            clearLoginForm();
        }
    });
    
    // Processar login
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = document.getElementById('username').value.trim();
        const password = document.getElementById('password').value;
        
        if (!username || !password) {
            showMessage('Preencha todos os campos!', 'error');
            return;
        }
        
        // Simular delay de autenticação
        showMessage('Verificando credenciais...', 'info');
        
        // Login via PHP
        fetch('api/login.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password })
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                login(data.user, data.session_token);
            } else {
                showMessage(data.error || 'Erro no login', 'error');
                document.getElementById('password').value = '';
                document.getElementById('password').focus();
            }
        })
        .catch(error => {
            showMessage('Erro de conexão', 'error');
            console.error('Erro:', error);
        });
    });
    
    // Função de login
    function login(user, sessionToken) {
        isLoggedIn = true;
        currentUser = user;
        
        // Salvar no localStorage
        localStorage.setItem('pixelroyal_user', JSON.stringify(user));
        localStorage.setItem('pixelroyal_session_token', sessionToken);
        localStorage.setItem('pixelroyal_login_time', Date.now());
        
        // Atualizar interface
        updateLoginButton();
        showMessage('Login realizado com sucesso!', 'success');
        
        // Fechar modal após 1 segundo
        setTimeout(() => {
            loginModal.style.display = 'none';
            clearLoginForm();
            
            // Mostrar mensagem de boas-vindas
            showWelcomeMessage(user.fullname || user.username);
            
            // Mostrar painel do usuário
            showUserPanel(user);
        }, 1000);
    }
    
    // Função de logout
    function logout() {
        fetch('api/logout.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        })
        .then(response => response.json())
        .then(data => {
            isLoggedIn = false;
            currentUser = null;
            
            // Remover do localStorage
            localStorage.removeItem('pixelroyal_user');
            localStorage.removeItem('pixelroyal_session_token');
            localStorage.removeItem('pixelroyal_login_time');
            
            // Atualizar interface
            updateLoginButton();
            hideUserPanel();
            
            // Mostrar mensagem
            showNotification('Logout realizado com sucesso!');
        })
        .catch(error => {
            console.error('Erro no logout:', error);
            // Fazer logout local mesmo com erro
            isLoggedIn = false;
            currentUser = null;
            localStorage.clear();
            updateLoginButton();
            hideUserPanel();
        });
    }
    
    // Verificar status do login
    function checkLoginStatus() {
        const savedUser = localStorage.getItem('pixelroyal_user');
        const sessionToken = localStorage.getItem('pixelroyal_session_token');
        const loginTime = localStorage.getItem('pixelroyal_login_time');
        
        if (savedUser && sessionToken && loginTime) {
            // Verificar se o login não expirou (24 horas)
            const now = Date.now();
            const timeDiff = now - parseInt(loginTime);
            const hoursElapsed = timeDiff / (1000 * 60 * 60);
            
            if (hoursElapsed < 24) {
                try {
                    isLoggedIn = true;
                    currentUser = JSON.parse(savedUser);
                    updateLoginButton();
                    showUserPanel(currentUser);
                } catch (e) {
                    // Dados corrompidos, limpar
                    localStorage.clear();
                }
            } else {
                // Login expirado
                logout();
            }
        }
        
        // Verificar se veio de cadastro
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('registered') === 'true') {
            showNotification('🎉 Cadastro realizado! Faça login para continuar.');
            setTimeout(() => {
                loginBtn.click();
            }, 2000);
        }
    }
    
    // Atualizar botão de login
    function updateLoginButton() {
        if (isLoggedIn && currentUser) {
            const displayName = currentUser.username || currentUser;
            loginBtn.textContent = `Sair (${displayName})`;
            loginBtn.style.background = '#ff6b6b';
            loginBtn.style.borderColor = '#ff6b6b';
        } else {
            loginBtn.textContent = 'Logar';
            loginBtn.style.background = '#ffd700';
            loginBtn.style.borderColor = '#ffd700';
        }
    }
    
    // Mostrar mensagem no modal
    function showMessage(message, type) {
        loginMessage.textContent = message;
        loginMessage.className = `login-message ${type}`;
        loginMessage.style.display = 'block';
    }
    
    // Limpar formulário
    function clearLoginForm() {
        loginForm.reset();
        loginMessage.style.display = 'none';
    }
    
    // Mostrar painel do usuário
    function showUserPanel(user) {
        let userPanel = document.getElementById('user-panel');
        if (!userPanel) {
            userPanel = document.createElement('div');
            userPanel.id = 'user-panel';
            userPanel.className = 'user-panel';
            document.body.appendChild(userPanel);
        }
        
        userPanel.innerHTML = `
            <div class="user-panel-content">
                <div class="user-avatar">
                    <div class="avatar-pixel"></div>
                </div>
                <div class="user-info">
                    <h3 class="pixel-text">${user.fullname}</h3>
                    <p>@${user.username}</p>
                    <p>${user.email}</p>
                </div>
                <button class="logout-btn" onclick="logout()">
                    🚪 Sair
                </button>
            </div>
        `;
        
        userPanel.style.display = 'block';
    }
    
    function hideUserPanel() {
        const userPanel = document.getElementById('user-panel');
        if (userPanel) {
            userPanel.style.display = 'none';
        }
    }
    
    // Mostrar mensagem de boas-vindas
    function showWelcomeMessage(username) {
        const welcomeDiv = document.createElement('div');
        welcomeDiv.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(45deg, #6a4c93, #4a2c5a);
            color: #ffd700;
            padding: 1rem 2rem;
            border: 3px solid #ffd700;
            font-family: 'Press Start 2P', monospace;
            font-size: 0.7rem;
            z-index: 1500;
            animation: slideInRight 0.5s ease-out;
        `;
        
        welcomeDiv.textContent = `Bem-vindo, ${username}!`;
        document.body.appendChild(welcomeDiv);
        
        // Remover após 3 segundos
        setTimeout(() => {
            welcomeDiv.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => {
                welcomeDiv.remove();
            }, 500);
        }, 3000);
    }
    
    // Mostrar notificação
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: #333;
            color: #ffd700;
            padding: 1rem 2rem;
            border: 2px solid #ffd700;
            font-family: 'Press Start 2P', monospace;
            font-size: 0.6rem;
            z-index: 1500;
            animation: slideInRight 0.5s ease-out;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }, 2000);
    }
    
    // Adicionar animações CSS
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        .login-message.info {
            color: #87ceeb;
            border: 1px solid #87ceeb;
        }
    `;
    document.head.appendChild(style);
    
    // Atalho de teclado para login (Ctrl + L)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'l') {
            e.preventDefault();
            if (!isLoggedIn) {
                loginBtn.click();
            }
        }
        
        // ESC para fechar modal
        if (e.key === 'Escape' && loginModal.style.display === 'block') {
            closeBtn.click();
        }
    });
    
    // Auto-logout após inatividade (30 minutos)
    let inactivityTimer;
    
    function resetInactivityTimer() {
        clearTimeout(inactivityTimer);
        if (isLoggedIn) {
            inactivityTimer = setTimeout(() => {
                logout();
                showNotification('Sessão expirada por inatividade');
            }, 30 * 60 * 1000); // 30 minutos
        }
    }
    
    // Eventos que resetam o timer de inatividade
    ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(event => {
        document.addEventListener(event, resetInactivityTimer, true);
    });
    
    // Iniciar timer se já estiver logado
    if (isLoggedIn) {
        resetInactivityTimer();
    }
});