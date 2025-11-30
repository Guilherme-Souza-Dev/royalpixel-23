// Sistema de Cadastro Integrado
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('register-form');
    const registerMessage = document.getElementById('register-message');
    
    if (!registerForm) return;
    
    // Elementos do formulário
    const inputs = registerForm.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
    const termsCheckbox = document.getElementById('reg-terms');
    const submitBtn = registerForm.querySelector('.register-btn');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
    // Criar partículas flutuantes
    createFloatingPixels();
    
    // Event listeners
    registerForm.addEventListener('submit', handleSubmit);
    
    inputs.forEach(input => {
        input.addEventListener('input', function() {
            validateInput(this);
            updateProgress();
            checkFormCompletion();
        });
        
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            this.parentElement.classList.remove('focused');
        });
    });
    
    if (termsCheckbox) {
        termsCheckbox.addEventListener('change', checkFormCompletion);
    }
    
    // Obter token CSRF
    let csrfToken = null;
    
    async function getCsrfToken() {
        try {
            const response = await fetch('api/csrf.php', {
                credentials: 'include'
            });
            const data = await response.json();
            csrfToken = data.csrf_token;
        } catch (error) {
            console.error('Erro ao obter token CSRF:', error);
        }
    }
    
    // Obter token na inicialização
    getCsrfToken();
    
    // Processar envio
    async function handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const username = sanitizeInput(formData.get('username'));
        const email = sanitizeInput(formData.get('email'));
        const fullname = sanitizeInput(formData.get('fullname'));
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm-password');
        
        if (!validateForm(username, email, fullname, password, confirmPassword)) {
            return;
        }
        
        if (!csrfToken) {
            await getCsrfToken();
        }
        
        showLoadingAnimation();
        
        try {
            const response = await fetch('api/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Requested-With': 'XMLHttpRequest'
                },
                credentials: 'include',
                body: JSON.stringify({ 
                    username, 
                    email, 
                    fullname, 
                    password,
                    csrf_token: csrfToken
                })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showMessage('Cadastro realizado com sucesso! 🎉', 'success');
                animateSuccess();
                setTimeout(() => {
                    registerForm.reset();
                    updateProgress();
                    checkFormCompletion();
                    showMessage('Agora você pode fazer login! 🚀', 'info');
                }, 2000);
            } else {
                showMessage(data.error || 'Erro ao realizar cadastro', 'error');
                animateError();
            }
        } catch (error) {
            showMessage('Erro de conexão. Tente novamente.', 'error');
            animateError();
        }
    }
    
    // Validar formulário
    function validateForm(username, email, fullname, password, confirmPassword) {
        if (!username || username.length < 3) {
            showMessage('Usuário deve ter pelo menos 3 caracteres', 'error');
            return false;
        }
        
        if (!email || !isValidEmail(email)) {
            showMessage('Email inválido', 'error');
            return false;
        }
        
        if (!fullname || fullname.length < 2) {
            showMessage('Nome deve ter pelo menos 2 caracteres', 'error');
            return false;
        }
        
        if (!password || password.length < 8 || !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
            showMessage('Senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula e número', 'error');
            return false;
        }
        
        if (password !== confirmPassword) {
            showMessage('Senhas não coincidem', 'error');
            return false;
        }
        
        if (!termsCheckbox.checked) {
            showMessage('Você deve aceitar os termos de uso', 'error');
            return false;
        }
        
        return true;
    }
    
    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Validar input individual
    function validateInput(input) {
        const value = input.value;
        let isValid = true;
        let message = '';
        const helpElement = input.parentElement.querySelector('.input-help, .match-indicator');
        
        switch (input.name) {
            case 'username':
                isValid = value.length >= 3 && value.length <= 20 && /^[a-zA-Z0-9_]+$/.test(value);
                message = isValid ? '✓ Usuário válido' : 'Apenas letras, números e _';
                break;
            case 'email':
                isValid = isValidEmail(value);
                message = isValid ? '✓ Email válido' : 'Email inválido';
                break;
            case 'fullname':
                isValid = value.length >= 2;
                message = isValid ? '✓ Nome válido' : 'Mínimo 2 caracteres';
                break;
            case 'password':
                const strength = getPasswordStrength(value);
                updatePasswordStrength(strength);
                isValid = value.length >= 8 && /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(value);
                message = isValid ? `✓ Senha ${strength.text}` : 'Mínimo 8 caracteres com maiúscula, minúscula e número';
                break;
            case 'confirm-password':
                const password = registerForm.querySelector('[name="password"]').value;
                isValid = value === password && value.length > 0;
                message = isValid ? '✓ Senhas coincidem' : value.length > 0 ? 'Senhas não coincidem' : 'Digite a senha novamente';
                if (helpElement) {
                    helpElement.classList.toggle('match', isValid && value.length > 0);
                    helpElement.classList.toggle('no-match', !isValid && value.length > 0);
                }
                break;
        }
        
        // Atualizar visual
        if (value.length > 0) {
            input.style.borderColor = isValid ? '#00ff00' : '#ff6b6b';
            if (helpElement && input.name !== 'confirm-password') {
                helpElement.textContent = message;
                helpElement.classList.toggle('valid', isValid);
                helpElement.classList.toggle('invalid', !isValid);
            }
        } else {
            input.style.borderColor = '#6a4c93';
            if (helpElement && input.name !== 'confirm-password') {
                helpElement.classList.remove('valid', 'invalid');
            }
        }
        
        return isValid;
    }
    
    // Força da senha
    // Função para sanitizar inputs
    function sanitizeInput(input) {
        if (typeof input !== 'string') return '';
        return input.trim().replace(/[<>"'&]/g, '');
    }
    
    function getPasswordStrength(password) {
        let score = 0;
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        if (score <= 3) return { level: 'weak', text: 'fraca' };
        if (score <= 4) return { level: 'medium', text: 'média' };
        return { level: 'strong', text: 'forte' };
    }
    
    // Atualizar indicador de força
    function updatePasswordStrength(strength) {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        if (strengthBar && strengthText) {
            strengthBar.className = `strength-bar ${strength.level}`;
            strengthText.textContent = `Força: ${strength.text}`;
        }
    }
    
    // Atualizar progresso
    function updateProgress() {
        let filledFields = 0;
        const totalFields = 5;
        
        inputs.forEach(input => {
            if (input.value.length > 0 && validateInput(input)) {
                filledFields++;
            }
        });
        
        const percentage = (filledFields / totalFields) * 100;
        if (progressFill) progressFill.style.width = percentage + '%';
        if (progressText) progressText.textContent = `${filledFields}/${totalFields} campos preenchidos`;
    }
    
    // Verificar se formulário está completo
    function checkFormCompletion() {
        let allValid = true;
        
        inputs.forEach(input => {
            if (!input.value || !validateInput(input)) {
                allValid = false;
            }
        });
        
        const termsAccepted = termsCheckbox ? termsCheckbox.checked : false;
        
        if (submitBtn) {
            submitBtn.disabled = !(allValid && termsAccepted);
            
            if (allValid && termsAccepted) {
                submitBtn.style.background = 'linear-gradient(45deg, var(--gold), #FFE55C)';
            } else {
                submitBtn.style.background = 'rgba(255, 215, 0, 0.5)';
            }
        }
    }
    
    // Mostrar mensagem
    function showMessage(message, type) {
        if (registerMessage) {
            registerMessage.textContent = message;
            registerMessage.className = `register-message ${type}`;
            registerMessage.style.display = 'block';
            registerMessage.style.animation = 'slideInUp 0.5s ease-out';
        }
    }
    
    // Animação de loading
    function showLoadingAnimation() {
        if (submitBtn) {
            const originalText = submitBtn.querySelector('.btn-text').textContent;
            submitBtn.querySelector('.btn-text').textContent = 'Criando...';
            submitBtn.disabled = true;
            submitBtn.style.opacity = '0.7';
            
            setTimeout(() => {
                submitBtn.querySelector('.btn-text').textContent = originalText;
                submitBtn.disabled = false;
                submitBtn.style.opacity = '1';
            }, 5000);
        }
    }
    
    // Animação de sucesso
    function animateSuccess() {
        const character = document.querySelector('.character-sprite');
        if (character) {
            character.style.animation = 'successJump 1s ease-out';
            setTimeout(() => {
                character.style.animation = 'characterBounce 2s ease-in-out infinite';
            }, 1000);
        }
        createConfetti();
    }
    
    // Animação de erro
    function animateError() {
        const character = document.querySelector('.character-sprite');
        if (character) {
            character.style.animation = 'errorShake 0.5s ease-out';
            setTimeout(() => {
                character.style.animation = 'characterBounce 2s ease-in-out infinite';
            }, 500);
        }
    }
    
    // Criar partículas flutuantes
    function createFloatingPixels() {
        const floatingPixels = document.querySelector('.floating-pixels');
        if (!floatingPixels) return;
        
        setInterval(() => {
            const pixel = document.createElement('div');
            pixel.className = 'floating-pixel';
            pixel.style.left = Math.random() * 100 + '%';
            pixel.style.animationDelay = Math.random() * 2 + 's';
            pixel.style.background = getRandomColor();
            
            floatingPixels.appendChild(pixel);
            
            setTimeout(() => {
                pixel.remove();
            }, 8000);
        }, 800);
    }
    
    // Criar confetes
    function createConfetti() {
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 8px;
                    height: 8px;
                    background: ${getRandomColor()};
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
    
    // Cores aleatórias
    function getRandomColor() {
        const colors = ['#ffd700', '#6a4c93', '#ffffff', '#87ceeb', '#98fb98'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
});