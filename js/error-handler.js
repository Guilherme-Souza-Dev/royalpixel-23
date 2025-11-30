// Sistema de Tratamento de Erros
class ErrorHandler {
    constructor() {
        this.setupGlobalErrorHandling();
        this.setupUnhandledRejectionHandling();
        this.setupNetworkErrorHandling();
    }

    setupGlobalErrorHandling() {
        window.addEventListener('error', (event) => {
            this.logError('JavaScript Error', {
                message: event.message,
                filename: event.filename,
                lineno: event.lineno,
                colno: event.colno,
                stack: event.error?.stack
            });
        });
    }

    setupUnhandledRejectionHandling() {
        window.addEventListener('unhandledrejection', (event) => {
            this.logError('Unhandled Promise Rejection', {
                reason: event.reason,
                promise: event.promise
            });
            event.preventDefault();
        });
    }

    setupNetworkErrorHandling() {
        // Interceptar fetch para tratamento de erros de rede
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            try {
                const response = await originalFetch(...args);
                if (!response.ok) {
                    this.logError('Network Error', {
                        url: args[0],
                        status: response.status,
                        statusText: response.statusText
                    });
                }
                return response;
            } catch (error) {
                this.logError('Fetch Error', {
                    url: args[0],
                    error: error.message
                });
                throw error;
            }
        };
    }

    logError(type, details) {
        const errorData = {
            type,
            details,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            url: window.location.href
        };

        // Log no console para desenvolvimento
        console.error(`[${type}]`, errorData);

        // Enviar para servidor em produção (opcional)
        if (window.location.hostname !== 'localhost') {
            this.sendErrorToServer(errorData);
        }
    }

    async sendErrorToServer(errorData) {
        try {
            await fetch('/api/log-error.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(errorData)
            });
        } catch (error) {
            // Falha silenciosa para não criar loop de erros
        }
    }

    showUserFriendlyError(message = 'Ops! Algo deu errado. Tente novamente.') {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #ff6b6b;
            color: white;
            padding: 1rem 2rem;
            border: 2px solid #ff4757;
            font-family: 'Press Start 2P', monospace;
            font-size: 0.6rem;
            z-index: 9999;
            animation: slideInRight 0.5s ease-out;
            max-width: 300px;
        `;
        errorDiv.textContent = message;
        
        document.body.appendChild(errorDiv);
        
        setTimeout(() => {
            errorDiv.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => errorDiv.remove(), 500);
        }, 5000);
    }
}

// Inicializar tratamento de erros
new ErrorHandler();

// Função global para mostrar erros amigáveis
window.showError = (message) => {
    if (window.errorHandler) {
        window.errorHandler.showUserFriendlyError(message);
    }
};