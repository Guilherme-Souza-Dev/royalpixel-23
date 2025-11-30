// Sistema de Contato com Email Funcional
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    const contactMessage = document.getElementById('contact-message');
    
    // Processar envio do formulário
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');
        
        // Validações
        if (!validateContactForm(name, email, message)) {
            return;
        }
        
        // Mostrar loading
        showContactLoading(true);
        
        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, message })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showContactMessage('✅ Mensagem enviada com sucesso! Responderemos em breve.', 'success');
                contactForm.reset();
                animateSuccessContact();
            } else {
                showContactMessage('❌ ' + (data.error || 'Erro ao enviar mensagem'), 'error');
            }
        } catch (error) {
            console.error('Erro ao enviar contato:', error);
            // Fallback para email direto
            showContactMessage('⚠️ Erro de conexão. Redirecionando para email...', 'warning');
            setTimeout(() => {
                window.location.href = `mailto:guilherme@pixelroyal.com?subject=Contato PixelRoyal - ${name}&body=${encodeURIComponent(message)}%0A%0ADe: ${email}`;
            }, 2000);
        } finally {
            showContactLoading(false);
        }
    });
    
    // Validar formulário de contato
    function validateContactForm(name, email, message) {
        if (!name || name.trim().length < 2) {
            showContactMessage('Nome deve ter pelo menos 2 caracteres', 'error');
            return false;
        }
        
        if (!email || !isValidEmail(email)) {
            showContactMessage('Email inválido', 'error');
            return false;
        }
        
        if (!message || message.trim().length < 10) {
            showContactMessage('Mensagem deve ter pelo menos 10 caracteres', 'error');
            return false;
        }
        
        return true;
    }
    
    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Mostrar mensagem de contato
    function showContactMessage(message, type) {
        contactMessage.textContent = message;
        contactMessage.className = `contact-message ${type}`;
        contactMessage.style.display = 'block';
        contactMessage.style.animation = 'slideInUp 0.5s ease-out';
    }
    
    // Mostrar loading no contato
    function showContactLoading(show) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        
        if (show) {
            submitBtn.textContent = '📤 Enviando...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
        } else {
            submitBtn.textContent = 'Enviar';
            submitBtn.disabled = false;
            submitBtn.style.opacity = '1';
        }
    }
    
    // Animação de sucesso
    function animateSuccessContact() {
        // Criar efeito de confetes
        createContactConfetti();
        
        // Animar formulário
        contactForm.style.animation = 'successBounce 1s ease-out';
        
        setTimeout(() => {
            contactForm.style.animation = '';
        }, 1000);
    }
    
    // Criar confetes para contato
    function createContactConfetti() {
        const colors = ['#ffd700', '#6a4c93', '#ffffff', '#87ceeb'];
        
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    z-index: 1000;
                    animation: confettiFall 2s linear forwards;
                `;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 2000);
            }, i * 50);
        }
    }
    
    // Validação em tempo real
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateContactInput(this);
        });
        
        input.addEventListener('focus', function() {
            this.style.borderColor = '#ffd700';
        });
        
        input.addEventListener('blur', function() {
            if (this.value.trim() === '') {
                this.style.borderColor = '#6a4c93';
            }
        });
    });
    
    // Validar input individual
    function validateContactInput(input) {
        const value = input.value.trim();
        let isValid = true;
        
        switch (input.name) {
            case 'name':
                isValid = value.length >= 2;
                break;
            case 'email':
                isValid = isValidEmail(value);
                break;
            case 'message':
                isValid = value.length >= 10;
                break;
        }
        
        // Atualizar visual
        if (value.length > 0) {
            input.style.borderColor = isValid ? '#00ff00' : '#ff6b6b';
        } else {
            input.style.borderColor = '#6a4c93';
        }
    }
    
    // Contador de caracteres para textarea
    const messageTextarea = contactForm.querySelector('textarea[name="message"]');
    if (messageTextarea) {
        const counter = document.createElement('div');
        counter.className = 'char-counter';
        counter.style.cssText = `
            font-size: 0.6rem;
            color: #ffd700;
            text-align: right;
            margin-top: 0.5rem;
        `;
        
        messageTextarea.parentNode.appendChild(counter);
        
        messageTextarea.addEventListener('input', function() {
            const length = this.value.length;
            const maxLength = 500;
            counter.textContent = `${length}/${maxLength} caracteres`;
            
            if (length > maxLength) {
                counter.style.color = '#ff6b6b';
                this.value = this.value.substring(0, maxLength);
            } else {
                counter.style.color = '#ffd700';
            }
        });
        
        // Inicializar contador
        messageTextarea.dispatchEvent(new Event('input'));
    }
    
    // Auto-save do formulário
    function saveFormData() {
        const formData = {
            name: contactForm.querySelector('[name="name"]').value,
            email: contactForm.querySelector('[name="email"]').value,
            message: contactForm.querySelector('[name="message"]').value
        };
        
        localStorage.setItem('contact_form_draft', JSON.stringify(formData));
    }
    
    function loadFormData() {
        const saved = localStorage.getItem('contact_form_draft');
        if (saved) {
            const data = JSON.parse(saved);
            contactForm.querySelector('[name="name"]').value = data.name || '';
            contactForm.querySelector('[name="email"]').value = data.email || '';
            contactForm.querySelector('[name="message"]').value = data.message || '';
        }
    }
    
    // Salvar automaticamente
    inputs.forEach(input => {
        input.addEventListener('input', saveFormData);
    });
    
    // Carregar dados salvos
    loadFormData();
    
    // Limpar dados salvos após envio bem-sucedido
    contactForm.addEventListener('submit', function() {
        setTimeout(() => {
            localStorage.removeItem('contact_form_draft');
        }, 1000);
    });
    
    // Adicionar estilos CSS
    const contactStyles = document.createElement('style');
    contactStyles.textContent = `
        .contact-message {
            margin-top: 1rem;
            padding: 1rem;
            text-align: center;
            font-size: 0.7rem;
            border: 2px solid transparent;
            display: none;
        }
        
        .contact-message.success {
            color: #ffd700;
            border-color: #ffd700;
            background: rgba(255, 215, 0, 0.1);
        }
        
        .contact-message.error {
            color: #ff6b6b;
            border-color: #ff6b6b;
            background: rgba(255, 107, 107, 0.1);
        }
        
        .contact-message.warning {
            color: #ffa500;
            border-color: #ffa500;
            background: rgba(255, 165, 0, 0.1);
        }
        
        @keyframes slideInUp {
            from {
                transform: translateY(20px);
                opacity: 0;
            }
            to {
                transform: translateY(0);
                opacity: 1;
            }
        }
        
        @keyframes successBounce {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.02); }
        }
        
        @keyframes confettiFall {
            0% {
                transform: translateY(0) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) rotate(720deg);
                opacity: 0;
            }
        }
        
        .char-counter {
            animation: fadeIn 0.3s ease-out;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
    `;
    document.head.appendChild(contactStyles);
    
    // Notificação de email em tempo real (simulação)
    function simulateEmailNotification() {
        setTimeout(() => {
            if (document.querySelector('.contact-message.success')) {
                showEmailNotification();
            }
        }, 3000);
    }
    
    function showEmailNotification() {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: #4CAF50;
            color: white;
            padding: 1rem 2rem;
            border-radius: 0;
            font-family: 'Press Start 2P', monospace;
            font-size: 0.6rem;
            z-index: 2000;
            animation: slideInRight 0.5s ease-out;
            border: 2px solid #45a049;
        `;
        
        notification.innerHTML = `
            📧 Email enviado!<br>
            <small>Guilherme foi notificado</small>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => notification.remove(), 500);
        }, 4000);
    }
    
    // Adicionar animações de notificação
    const notificationStyles = document.createElement('style');
    notificationStyles.textContent = `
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
    `;
    document.head.appendChild(notificationStyles);
    
    // Interceptar envio bem-sucedido para mostrar notificação
    const originalShowContactMessage = showContactMessage;
    showContactMessage = function(message, type) {
        originalShowContactMessage(message, type);
        if (type === 'success') {
            simulateEmailNotification();
        }
    };
});