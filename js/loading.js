// Sistema de Loading com OldBaron
class LoadingSystem {
    constructor() {
        this.loadingScreen = document.getElementById('loading-screen');
        this.loadingMessage = document.querySelector('.loading-message');
        this.messages = [
            'Aguarde um momento...',
            'OldBaron está preparando tudo...',
            'Carregando recursos...',
            'Quase pronto...',
            'Bem-vindo ao PixelRoyal!'
        ];
        this.currentMessage = 0;
        this.init();
    }

    init() {
        this.startLoading();
        this.changeMessages();
        this.simulateLoading();
    }

    startLoading() {
        // Garantir que a tela de loading seja visível
        if (this.loadingScreen) {
            this.loadingScreen.style.display = 'flex';
        }
    }

    changeMessages() {
        const messageInterval = setInterval(() => {
            if (this.currentMessage < this.messages.length - 1) {
                this.currentMessage++;
                if (this.loadingMessage) {
                    this.loadingMessage.textContent = this.messages[this.currentMessage];
                }
            } else {
                clearInterval(messageInterval);
            }
        }, 800);
    }

    simulateLoading() {
        // Simular tempo de carregamento realista
        const loadingTime = 4000; // 4 segundos
        
        setTimeout(() => {
            this.hideLoading();
        }, loadingTime);
    }

    hideLoading() {
        if (this.loadingScreen) {
            this.loadingScreen.classList.add('fade-out');
            
            setTimeout(() => {
                this.loadingScreen.style.display = 'none';
                this.onLoadingComplete();
            }, 1000);
        }
    }

    onLoadingComplete() {
        // Disparar evento personalizado quando loading terminar
        document.dispatchEvent(new CustomEvent('loadingComplete'));
        
        // Inicializar outros sistemas
        if (typeof initializeApp === 'function') {
            initializeApp();
        }
    }
}

// Inicializar loading imediatamente
document.addEventListener('DOMContentLoaded', function() {
    new LoadingSystem();
});

// Prevenir interações durante loading
document.addEventListener('click', function(e) {
    if (document.getElementById('loading-screen').style.display !== 'none') {
        e.preventDefault();
        e.stopPropagation();
    }
}, true);

document.addEventListener('keydown', function(e) {
    if (document.getElementById('loading-screen').style.display !== 'none') {
        e.preventDefault();
        e.stopPropagation();
    }
}, true);