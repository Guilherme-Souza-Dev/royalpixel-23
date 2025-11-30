// Sistema de Showcase do Desenvolvedor
document.addEventListener('DOMContentLoaded', function() {
    const developerFrame = document.querySelector('.developer-frame');
    const developerImage = document.querySelector('.developer-image');
    const statBadges = document.querySelectorAll('.stat-badge');
    
    if (!developerFrame) return;
    
    // Efeito de hover na foto
    developerFrame.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05) rotate(2deg)';
        this.style.filter = 'drop-shadow(0 10px 30px rgba(255, 215, 0, 0.6))';
    });
    
    developerFrame.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
        this.style.filter = 'none';
    });
    
    // Clique na foto para efeito especial
    let clickCount = 0;
    developerFrame.addEventListener('click', function() {
        clickCount++;
        
        if (clickCount === 1) {
            // Primeiro clique - efeito de brilho
            this.style.animation = 'developerGlow 0.5s ease-out, rotateGlow 2s linear';
            showDeveloperMessage('👋 Olá! Eu sou o Guilherme!');
        } else if (clickCount === 2) {
            // Segundo clique - efeito de rotação
            this.style.animation = 'spin360 1s ease-out, developerGlow 3s ease-in-out infinite';
            showDeveloperMessage('🚀 Desenvolvedor Full Stack apaixonado por tecnologia!');
        } else if (clickCount >= 3) {
            // Terceiro clique - efeito especial
            this.style.animation = 'rainbow 2s linear, developerGlow 3s ease-in-out infinite';
            showDeveloperMessage('🎉 Easter egg ativado! Obrigado por explorar!');
            createSparkles();
            clickCount = 0; // Reset
        }
        
        // Reset após 3 segundos
        setTimeout(() => {
            this.style.animation = 'developerGlow 3s ease-in-out infinite';
        }, 3000);
    });
    
    // Interatividade com badges
    statBadges.forEach((badge, index) => {
        badge.addEventListener('click', function() {
            const messages = [
                '💻 5+ anos criando soluções inovadoras!',
                '🎯 Mais de 50 projetos entregues com sucesso!',
                '⭐ Especialista em desenvolvimento web moderno!'
            ];
            
            showDeveloperMessage(messages[index] || '🚀 Sempre aprendendo e evoluindo!');
            
            // Efeito visual no badge
            this.style.animation = 'badgeClick 0.5s ease-out';
            setTimeout(() => {
                this.style.animation = '';
            }, 500);
        });
    });
    
    // Mostrar mensagem do desenvolvedor
    function showDeveloperMessage(message) {
        // Remover mensagem anterior
        const existingMessage = document.querySelector('.developer-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = 'developer-message';
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: var(--gold);
            color: var(--black);
            padding: 1rem 2rem;
            border: 3px solid var(--black);
            font-family: 'Press Start 2P', monospace;
            font-size: 0.7rem;
            z-index: 2000;
            max-width: 80%;
            text-align: center;
            animation: messagePopup 3s ease-out forwards;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        `;
        
        document.body.appendChild(messageDiv);
        
        // Remover após 3 segundos
        setTimeout(() => {
            messageDiv.remove();
        }, 3000);
    }
    
    // Criar efeito de faíscas
    function createSparkles() {
        const colors = ['#ffd700', '#ffffff', '#ff6b6b', '#4ecdc4', '#45b7d1'];
        
        for (let i = 0; i < 20; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    width: 6px;
                    height: 6px;
                    background: ${colors[Math.floor(Math.random() * colors.length)]};
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 1500;
                    animation: sparkleAnimation 2s ease-out forwards;
                `;
                
                // Posicionar ao redor da foto
                const rect = developerFrame.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const angle = (Math.PI * 2 * i) / 20;
                const radius = 100;
                
                sparkle.style.left = (centerX + Math.cos(angle) * radius) + 'px';\n                sparkle.style.top = (centerY + Math.sin(angle) * radius) + 'px';\n                \n                document.body.appendChild(sparkle);\n                \n                setTimeout(() => {\n                    sparkle.remove();\n                }, 2000);\n            }, i * 50);\n        }\n    }\n    \n    // Animação de entrada suave\n    const developerShowcase = document.querySelector('.developer-showcase');\n    if (developerShowcase) {\n        // Observar quando entra na viewport\n        const observer = new IntersectionObserver((entries) => {\n            entries.forEach(entry => {\n                if (entry.isIntersecting) {\n                    entry.target.style.animation = 'showcaseEntrance 1s ease-out';\n                    observer.unobserve(entry.target);\n                }\n            });\n        });\n        \n        observer.observe(developerShowcase);\n    }\n    \n    // Adicionar estilos CSS para animações\n    const style = document.createElement('style');\n    style.textContent = `\n        @keyframes spin360 {\n            0% { transform: rotate(0deg) scale(1); }\n            50% { transform: rotate(180deg) scale(1.1); }\n            100% { transform: rotate(360deg) scale(1); }\n        }\n        \n        @keyframes rainbow {\n            0% { filter: hue-rotate(0deg); }\n            100% { filter: hue-rotate(360deg); }\n        }\n        \n        @keyframes messagePopup {\n            0% {\n                opacity: 0;\n                transform: translate(-50%, -50%) scale(0.5);\n            }\n            20% {\n                opacity: 1;\n                transform: translate(-50%, -50%) scale(1.1);\n            }\n            80% {\n                opacity: 1;\n                transform: translate(-50%, -50%) scale(1);\n            }\n            100% {\n                opacity: 0;\n                transform: translate(-50%, -50%) scale(0.8);\n            }\n        }\n        \n        @keyframes badgeClick {\n            0% { transform: scale(1); }\n            50% { transform: scale(1.2) rotate(5deg); }\n            100% { transform: scale(1) rotate(0deg); }\n        }\n        \n        @keyframes sparkleAnimation {\n            0% {\n                opacity: 1;\n                transform: scale(0) rotate(0deg);\n            }\n            50% {\n                opacity: 1;\n                transform: scale(1) rotate(180deg);\n            }\n            100% {\n                opacity: 0;\n                transform: scale(0) rotate(360deg);\n            }\n        }\n        \n        @keyframes showcaseEntrance {\n            0% {\n                opacity: 0;\n                transform: translateY(50px) scale(0.9);\n            }\n            100% {\n                opacity: 1;\n                transform: translateY(0) scale(1);\n            }\n        }\n        \n        .developer-frame {\n            cursor: pointer;\n            transition: all 0.3s ease;\n        }\n        \n        .stat-badge {\n            cursor: pointer;\n        }\n    `;\n    document.head.appendChild(style);\n});