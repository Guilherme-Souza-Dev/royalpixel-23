// Sistema de Gerenciamento da Foto do Engenheiro
document.addEventListener('DOMContentLoaded', function() {
    const uploadBtn = document.getElementById('upload-photo-btn');
    const photoInput = document.getElementById('photo-input');
    const engineerPhoto = document.getElementById('engineer-photo');
    const photoFrame = document.querySelector('.photo-frame');
    
    // Event listeners
    uploadBtn.addEventListener('click', () => {
        photoInput.click();
    });
    
    photoFrame.addEventListener('click', () => {
        photoInput.click();
    });
    
    photoInput.addEventListener('change', handlePhotoUpload);
    
    // Carregar foto salva
    loadSavedPhoto();
    
    // Função para upload da foto
    async function handlePhotoUpload(event) {
        const file = event.target.files[0];
        if (!file) return;
        
        // Validar arquivo
        if (!validateFile(file)) return;
        
        // Mostrar loading
        showLoading(true);
        
        try {
            // Criar preview local imediatamente
            const reader = new FileReader();
            reader.onload = function(e) {
                engineerPhoto.src = e.target.result;
                // Salvar no localStorage para persistência
                localStorage.setItem('engineer_photo', e.target.result);
            };
            reader.readAsDataURL(file);
            
            // Upload para servidor (se disponível)
            await uploadToServer(file);
            
            showMessage('Foto atualizada com sucesso! 📸', 'success');
            
        } catch (error) {
            console.error('Erro no upload:', error);
            showMessage('Erro ao fazer upload. Foto salva localmente.', 'warning');
        } finally {
            showLoading(false);
        }
    }
    
    // Validar arquivo
    function validateFile(file) {
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
        
        if (!allowedTypes.includes(file.type)) {
            showMessage('Formato não suportado. Use JPG, PNG, GIF ou WebP.', 'error');
            return false;
        }
        
        if (file.size > maxSize) {
            showMessage('Arquivo muito grande. Máximo 5MB.', 'error');
            return false;
        }
        
        return true;
    }
    
    // Upload para servidor
    async function uploadToServer(file) {
        const formData = new FormData();
        formData.append('photo', file);
        
        const response = await fetch('/api/upload-photo', {
            method: 'POST',
            body: formData
        });
        
        if (!response.ok) {
            throw new Error('Erro no servidor');
        }
        
        const result = await response.json();
        
        // Salvar URL do servidor
        localStorage.setItem('engineer_photo_url', result.url);
        
        return result;
    }
    
    // Carregar foto salva
    function loadSavedPhoto() {
        // Tentar carregar do servidor primeiro
        const serverUrl = localStorage.getItem('engineer_photo_url');
        if (serverUrl) {
            engineerPhoto.src = serverUrl;
            return;
        }
        
        // Fallback para localStorage
        const localPhoto = localStorage.getItem('engineer_photo');
        if (localPhoto) {
            engineerPhoto.src = localPhoto;
            return;
        }
        
        // Usar avatar padrão
        createDefaultAvatar();
    }
    
    // Criar avatar padrão em pixel art
    function createDefaultAvatar() {
        const canvas = document.createElement('canvas');
        canvas.width = 250;
        canvas.height = 250;
        const ctx = canvas.getContext('2d');
        
        // Fundo
        ctx.fillStyle = '#6a4c93';
        ctx.fillRect(0, 0, 250, 250);
        
        // Cabeça
        ctx.fillStyle = '#ffd700';
        ctx.fillRect(75, 50, 100, 100);
        
        // Olhos
        ctx.fillStyle = '#000000';
        ctx.fillRect(90, 80, 15, 15);
        ctx.fillRect(145, 80, 15, 15);
        
        // Boca
        ctx.fillStyle = '#000000';
        ctx.fillRect(110, 120, 30, 8);
        
        // Corpo
        ctx.fillStyle = '#4a2c5a';
        ctx.fillRect(85, 150, 80, 100);
        
        // Converter para data URL
        const dataUrl = canvas.toDataURL();
        engineerPhoto.src = dataUrl;
        
        // Salvar como padrão
        localStorage.setItem('engineer_photo', dataUrl);
    }
    
    // Mostrar loading
    function showLoading(show) {
        if (show) {
            photoFrame.classList.add('photo-uploading');
            uploadBtn.textContent = '⏳ Enviando...';
            uploadBtn.disabled = true;
        } else {
            photoFrame.classList.remove('photo-uploading');
            uploadBtn.textContent = '📷 Alterar Foto';
            uploadBtn.disabled = false;
        }
    }
    
    // Mostrar mensagem
    function showMessage(message, type = 'info') {
        // Remover mensagem anterior
        const existingMessage = document.querySelector('.upload-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `upload-message ${type}`;
        messageDiv.textContent = message;
        
        photoFrame.appendChild(messageDiv);
        
        // Mostrar com animação
        setTimeout(() => {
            messageDiv.classList.add('show');
        }, 100);
        
        // Remover após 3 segundos
        setTimeout(() => {
            messageDiv.classList.remove('show');
            setTimeout(() => {
                messageDiv.remove();
            }, 300);
        }, 3000);
    }
    
    // Animação de entrada para as estatísticas
    function animateStats() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = entry.target;
                    const finalValue = target.textContent;
                    
                    // Extrair número
                    const numMatch = finalValue.match(/\d+/);
                    if (numMatch) {
                        const num = parseInt(numMatch[0]);
                        animateNumber(target, 0, num, finalValue);
                    }
                    
                    observer.unobserve(target);
                }
            });
        });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
    
    // Animar números
    function animateNumber(element, start, end, suffix) {
        const duration = 2000;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const current = Math.floor(start + (end - start) * easeOutCubic(progress));
            element.textContent = suffix.replace(/\d+/, current);
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    // Função de easing
    function easeOutCubic(t) {
        return 1 - Math.pow(1 - t, 3);
    }
    
    // Inicializar animações
    animateStats();
    
    // Efeito de hover nas skills
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.animation = 'skillPulse 0.5s ease-out';
        });
        
        tag.addEventListener('animationend', function() {
            this.style.animation = '';
        });
    });
    
    // Adicionar animação CSS para skills
    const skillStyle = document.createElement('style');
    skillStyle.textContent = `
        @keyframes skillPulse {
            0% { transform: translateY(-2px) scale(1); }
            50% { transform: translateY(-2px) scale(1.1); }
            100% { transform: translateY(-2px) scale(1); }
        }
    `;
    document.head.appendChild(skillStyle);
    
    // Drag and drop para foto
    photoFrame.addEventListener('dragover', function(e) {
        e.preventDefault();
        this.style.borderColor = '#ffd700';
        this.style.backgroundColor = 'rgba(255, 215, 0, 0.1)';
    });
    
    photoFrame.addEventListener('dragleave', function(e) {
        e.preventDefault();
        this.style.borderColor = '#ffd700';
        this.style.backgroundColor = '';
    });
    
    photoFrame.addEventListener('drop', function(e) {
        e.preventDefault();
        this.style.borderColor = '#ffd700';
        this.style.backgroundColor = '';
        
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            photoInput.files = files;
            handlePhotoUpload({ target: { files: files } });
        }
    });
    
    // Easter egg - clique triplo na foto
    let clickCount = 0;
    let clickTimer = null;
    
    engineerPhoto.addEventListener('click', function(e) {
        e.stopPropagation();
        clickCount++;
        
        if (clickTimer) {
            clearTimeout(clickTimer);
        }
        
        clickTimer = setTimeout(() => {
            if (clickCount === 3) {
                activatePhotoEasterEgg();
            }
            clickCount = 0;
        }, 500);
    });
    
    // Easter egg da foto
    function activatePhotoEasterEgg() {
        showMessage('🎨 Modo Pixel Art ativado! 🎨', 'success');
        
        // Aplicar filtro pixel art
        engineerPhoto.style.filter = 'contrast(1.2) saturate(1.5)';
        engineerPhoto.style.imageRendering = 'pixelated';
        engineerPhoto.style.animation = 'pixelGlitch 2s ease-in-out';
        
        setTimeout(() => {
            engineerPhoto.style.filter = '';
            engineerPhoto.style.imageRendering = '';
            engineerPhoto.style.animation = '';
        }, 2000);
    }
    
    // Adicionar animação de glitch
    const glitchStyle = document.createElement('style');
    glitchStyle.textContent = `
        @keyframes pixelGlitch {
            0%, 100% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
        }
    `;
    document.head.appendChild(glitchStyle);
});