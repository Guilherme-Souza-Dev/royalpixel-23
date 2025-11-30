// Sistema de Cadastro com Animações
document.addEventListener('DOMContentLoaded', function() {
    const registerForm = document.getElementById('register-form');
    const registerMessage = document.getElementById('register-message');
    const floatingPixels = document.querySelector('.floating-pixels');
    
    // Criar pixels flutuantes
    createFloatingPixels();
    
    // Processar cadastro
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const username = formData.get('username');
        const email = formData.get('email');
        const password = formData.get('password');
        const confirmPassword = formData.get('confirm-password');
        
        // Validações
        if (!validateForm(username, email, password, confirmPassword)) {
            return;
        }
        
        // Animação de carregamento
        showLoadingAnimation();
        
        try {
            const response = await fetch('api/register.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username, email, fullname: registerForm.querySelector('[name="fullname"]').value, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                showMessage('Cadastro realizado com sucesso! 🎉', 'success');
                animateSuccess();
                setTimeout(() => {
                    window.location.href = 'index.html?registered=true';
                }, 2000);
            } else {
                showMessage(data.error || 'Erro ao realizar cadastro', 'error');
                animateError();
            }
        } catch (error) {
            showMessage('Erro de conexão. Tente novamente.', 'error');
            animateError();
        }
    });
    
    // Validação do formulário
    function validateForm(username, email, password, confirmPassword) {
        if (!username || username.length < 3) {
            showMessage('Usuário deve ter pelo menos 3 caracteres', 'error');
            return false;
        }
        
        if (!email || !isValidEmail(email)) {
            showMessage('Email inválido', 'error');
            return false;
        }
        
        if (!password || password.length < 6) {
            showMessage('Senha deve ter pelo menos 6 caracteres', 'error');
            return false;
        }
        
        if (password !== confirmPassword) {
            showMessage('Senhas não coincidem', 'error');
            return false;
        }
        
        return true;
    }
    
    // Validar email
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // Mostrar mensagem
    function showMessage(message, type) {
        registerMessage.textContent = message;
        registerMessage.className = `register-message ${type}`;
        registerMessage.style.display = 'block';
        
        // Animação de entrada
        registerMessage.style.animation = 'slideInUp 0.5s ease-out';
    }
    
    // Animação de carregamento
    function showLoadingAnimation() {
        const btn = registerForm.querySelector('.register-btn');
        const originalText = btn.querySelector('.btn-text').textContent;
        
        btn.querySelector('.btn-text').textContent = 'Criando...';
        btn.disabled = true;
        btn.style.opacity = '0.7';
        
        // Restaurar após timeout (será interrompido pela resposta)
        setTimeout(() => {
            btn.querySelector('.btn-text').textContent = originalText;
            btn.disabled = false;
            btn.style.opacity = '1';
        }, 5000);
    }
    
    // Animação de sucesso
    function animateSuccess() {
        const character = document.querySelector('.character-sprite');
        character.style.animation = 'successJump 1s ease-out';
        
        // Criar confetes
        createConfetti();
        
        // Restaurar animação
        setTimeout(() => {
            character.style.animation = 'characterBounce 2s ease-in-out infinite';
        }, 1000);
    }
    
    // Animação de erro
    function animateError() {
        const character = document.querySelector('.character-sprite');
        character.style.animation = 'errorShake 0.5s ease-out';
        
        setTimeout(() => {
            character.style.animation = 'characterBounce 2s ease-in-out infinite';
        }, 500);
    }
    
    // Criar pixels flutuantes
    function createFloatingPixels() {
        setInterval(() => {
            const pixel = document.createElement('div');
            pixel.className = 'floating-pixel';
            pixel.style.left = Math.random() * 100 + '%';
            pixel.style.animationDelay = Math.random() * 2 + 's';
            pixel.style.background = getRandomColor();
            
            floatingPixels.appendChild(pixel);
            
            // Remover após animação
            setTimeout(() => {
                pixel.remove();
            }, 8000);
        }, 500);
    }
    
    // Cores aleatórias para pixels
    function getRandomColor() {
        const colors = ['#ffd700', '#6a4c93', '#ffffff', '#87ceeb', '#98fb98'];
        return colors[Math.floor(Math.random() * colors.length)];
    }
    
    // Criar confetes
    function createConfetti() {
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.style.cssText = `
                    position: fixed;
                    width: 10px;
                    height: 10px;
                    background: ${getRandomColor()};
                    left: ${Math.random() * 100}%;
                    top: -10px;
                    z-index: 1000;
                    animation: confettiFall 3s linear forwards;
                `;
                
                document.body.appendChild(confetti);
                
                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 100);
        }
    }
    
    // Validação em tempo real
    const inputs = registerForm.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
    const termsCheckbox = document.getElementById('terms');
    const submitBtn = registerForm.querySelector('.register-btn');
    const progressFill = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');
    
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
    
    termsCheckbox.addEventListener('change', function() {
        checkFormCompletion();
    });
    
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
                isValid = value.length >= 6;
                message = isValid ? `✓ Senha ${strength.text}` : 'Mínimo 6 caracteres';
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
        
        // Atualizar visual do input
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
    
    // Verificar força da senha
    function getPasswordStrength(password) {
        let score = 0;
        if (password.length >= 6) score++;
        if (password.length >= 8) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        if (score <= 2) return { level: 'weak', text: 'fraca' };
        if (score <= 3) return { level: 'medium', text: 'média' };
        return { level: 'strong', text: 'forte' };
    }
    
    // Atualizar indicador de força da senha
    function updatePasswordStrength(strength) {
        const strengthBar = document.querySelector('.strength-bar');
        const strengthText = document.querySelector('.strength-text');
        
        strengthBar.className = `strength-bar ${strength.level}`;
        strengthText.textContent = `Força: ${strength.text}`;
    }
    
    // Atualizar progresso do formulário
    function updateProgress() {
        let filledFields = 0;
        const totalFields = 5;
        
        inputs.forEach(input => {
            if (input.value.length > 0 && validateInput(input)) {
                filledFields++;
            }
        });
        
        const percentage = (filledFields / totalFields) * 100;
        progressFill.style.width = percentage + '%';
        progressText.textContent = `${filledFields}/${totalFields} campos preenchidos`;
    }
    
    // Verificar se formulário está completo
    function checkFormCompletion() {
        let allValid = true;
        
        inputs.forEach(input => {
            if (!input.value || !validateInput(input)) {
                allValid = false;
            }
        });
        
        const termsAccepted = termsCheckbox.checked;
        
        submitBtn.disabled = !(allValid && termsAccepted);
        
        if (allValid && termsAccepted) {
            submitBtn.style.background = 'linear-gradient(45deg, var(--gold), #FFE55C)';
        } else {
            submitBtn.style.background = 'rgba(255, 215, 0, 0.5)';
        }
    }
    
    // Adicionar animações CSS
    const style = document.createElement('style');
    style.textContent = `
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
        
        @keyframes successJump {
            0%, 100% { transform: translateY(0) scale(1); }
            50% { transform: translateY(-30px) scale(1.1); }
        }
        
        @keyframes errorShake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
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
        
        .form-group.focused .pixel-label {
            color: #ffd700;
            text-shadow: 0 0 10px #ffd700;
        }
        
        .register-btn:disabled {
            cursor: not-allowed;
            transform: none !important;
        }
    `;
    document.head.appendChild(style);
    
    // Easter egg - Konami Code
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.keyCode);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (konamiCode.length === konamiSequence.length && 
            konamiCode.every((code, index) => code === konamiSequence[index])) {
            activateEasterEgg();
        }
    });
    
    // Ativar easter egg
    function activateEasterEgg() {
        showMessage('🎮 Código Konami ativado! Modo desenvolvedor habilitado! 🎮', 'success');
        
        // Efeitos especiais
        document.body.style.animation = 'rainbow 2s linear infinite';
        
        setTimeout(() => {
            document.body.style.animation = '';
        }, 5000);
    }
    
    // Adicionar animação rainbow
    const rainbowStyle = document.createElement('style');
    rainbowStyle.textContent = `
        @keyframes rainbow {
            0% { filter: hue-rotate(0deg); }
            100% { filter: hue-rotate(360deg); }
        }
    `;
    document.head.appendChild(rainbowStyle);
});