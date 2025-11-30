// Sistema de Notícias em Tempo Real
class NewsSystem {
    constructor() {
        this.newsContainer = null;
        this.refreshInterval = null;
        this.isLoading = false;
        this.init();
    }

    init() {
        this.createNewsSection();
        this.loadNews();
        this.startAutoRefresh();
        this.createParticles();
        this.initParallax();
    }

    createNewsSection() {
        // Criar seção de notícias se não existir
        let newsSection = document.getElementById('noticias');
        if (!newsSection) {
            newsSection = document.createElement('section');
            newsSection.id = 'noticias';
            newsSection.className = 'section news-section';
            
            const mainContent = document.querySelector('.main-content');
            mainContent.appendChild(newsSection);
            
            // Adicionar link na navegação
            const navMenu = document.querySelector('.nav-menu');
            const newsNavItem = document.createElement('li');
            newsNavItem.innerHTML = '<a href="#noticias" class="nav-link">Notícias</a>';
            navMenu.insertBefore(newsNavItem, navMenu.children[navMenu.children.length - 1]);
        }

        newsSection.innerHTML = `
            <div class="parallax-background">
                <div class="parallax-layer stars"></div>
                <div class="parallax-layer planets"></div>
                <div class="parallax-layer meteors"></div>
            </div>
            
            <div class="news-container">
                <div class="news-header">
                    <h2 class="news-title pixel-text">Notícias do Reino Pixel</h2>
                    <p class="news-subtitle">Últimas atualizações em tempo real</p>
                </div>
                
                <div id="news-grid" class="news-grid">
                    <div class="news-loading">
                        <div class="loading-spinner"></div>
                        <p>Carregando notícias...</p>
                    </div>
                </div>
                
                <div class="news-refresh">
                    <button id="refresh-news" class="refresh-btn">
                        🔄 Atualizar Notícias
                    </button>
                </div>
            </div>
            
            <div class="news-particles"></div>
        `;

        this.newsContainer = document.getElementById('news-grid');
        
        // Event listener para refresh manual
        document.getElementById('refresh-news').addEventListener('click', () => {
            this.loadNews();
        });
    }

    async loadNews() {
        if (this.isLoading) return;
        
        this.isLoading = true;
        this.showLoading();

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 10000);
            
            const response = await fetch('/api/news', {
                signal: controller.signal,
                headers: {
                    'Cache-Control': 'no-cache'
                }
            });
            
            clearTimeout(timeoutId);
            
            if (response.ok) {
                const news = await response.json();
                this.displayNews(news);
            } else {
                this.showOfflineNews();
            }
        } catch (error) {
            console.log('Carregando notícias offline:', error.message);
            this.showOfflineNews();
        } finally {
            this.isLoading = false;
        }
    }

    displayNews(newsArray) {
        if (!newsArray || newsArray.length === 0) {
            this.newsContainer.innerHTML = `
                <div class="news-card">
                    <h3>Nenhuma notícia disponível</h3>
                    <p>Não há notícias para exibir no momento.</p>
                </div>
            `;
            return;
        }

        this.newsContainer.innerHTML = newsArray.map((news, index) => {
            const timeAgo = this.getTimeAgo(news.created_at);
            const status = this.getNewsStatus(news.created_at);
            
            return `
                <div class="news-card" style="animation-delay: ${index * 0.1}s">
                    <div class="news-card-header">
                        <div class="news-date">${timeAgo}</div>
                        <div class="news-status ${status.class}">${status.text}</div>
                    </div>
                    
                    <div class="news-image">
                        ${news.image_url ? `
                            <img src="${news.image_url}" alt="${news.title}" loading="lazy" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="image-fallback" style="display:none;">📰 Tech News</div>
                        ` : `
                            <div class="image-placeholder">📰 ${news.title.substring(0, 30)}...</div>
                        `}
                    </div>
                    
                    <h3>${news.title}</h3>
                    <p>${news.content}</p>
                    
                    ${news.source_name ? `
                        <div class="news-source">
                            🔗 Fonte: ${news.source_name}
                        </div>
                    ` : ''}
                    
                    <div class="news-tags">
                        ${this.generateTags(news.title, news.content)}
                    </div>
                    
                    <div class="news-actions">
                        ${news.source_url ? `
                            <a href="${news.source_url}" target="_blank" class="news-btn news-link">
                                🔗 Ler Completa
                            </a>
                        ` : ''}
                        <button class="news-btn" onclick="newsSystem.shareNews('${news.id}', '${news.source_url || ''}')">
                            📤 Compartilhar
                        </button>
                        <button class="news-btn" onclick="newsSystem.likeNews('${news.id}')">
                            ❤️ Curtir
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        // Animar entrada dos cards
        this.animateNewsCards();
    }

    showOfflineNews() {
        const offlineNews = [
            {
                id: 'offline-1',
                title: 'Modo Offline Ativado',
                content: 'Você está visualizando notícias em cache. Conecte-se à internet para ver as últimas atualizações.',
                created_at: new Date().toISOString()
            },
            {
                id: 'offline-2',
                title: 'Pixel Art: Uma Arte Atemporal',
                content: 'A pixel art continua sendo uma forma de expressão artística popular, especialmente em jogos indie e design digital.',
                created_at: new Date(Date.now() - 3600000).toISOString()
            },
            {
                id: 'offline-3',
                title: 'Desenvolvimento Web Moderno',
                content: 'As tecnologias web continuam evoluindo rapidamente, oferecendo novas possibilidades para desenvolvedores criativos.',
                created_at: new Date(Date.now() - 7200000).toISOString()
            }
        ];

        this.displayNews(offlineNews);
    }

    showLoading() {
        this.newsContainer.innerHTML = `
            <div class="news-loading">
                <div class="loading-spinner"></div>
                <p>Carregando notícias...</p>
            </div>
        `;
    }

    showError(message) {
        this.newsContainer.innerHTML = `
            <div class="news-card">
                <h3>❌ Erro</h3>
                <p>${message}</p>
                <div class="news-actions">
                    <button class="news-btn" onclick="newsSystem.loadNews()">
                        🔄 Tentar Novamente
                    </button>
                </div>
            </div>
        `;
    }

    getTimeAgo(dateString) {
        const now = new Date();
        const date = new Date(dateString);
        const diffInSeconds = Math.floor((now - date) / 1000);

        if (diffInSeconds < 60) return 'Agora mesmo';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m atrás`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h atrás`;
        if (diffInSeconds < 2592000) return `${Math.floor(diffInSeconds / 86400)}d atrás`;
        
        return date.toLocaleDateString('pt-BR');
    }

    getNewsStatus(dateString) {
        const now = new Date();
        const date = new Date(dateString);
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));

        if (diffInMinutes < 30) {
            return { class: 'live', text: 'AO VIVO' };
        } else if (diffInMinutes < 1440) { // 24 horas
            return { class: 'recent', text: 'RECENTE' };
        }
        
        return { class: 'old', text: 'ARQUIVO' };
    }

    generateTags(title, content) {
        const text = (title + ' ' + content).toLowerCase();
        const tags = [];

        if (text.includes('pixel') || text.includes('art')) tags.push('Pixel Art');
        if (text.includes('javascript') || text.includes('js')) tags.push('JavaScript');
        if (text.includes('web') || text.includes('desenvolvimento')) tags.push('Web Dev');
        if (text.includes('game') || text.includes('jogo')) tags.push('Games');
        if (text.includes('ia') || text.includes('inteligência')) tags.push('IA');
        if (text.includes('tech') || text.includes('tecnologia')) tags.push('Tech');

        if (tags.length === 0) tags.push('Geral');

        return tags.map(tag => `<span class="news-tag">${tag}</span>`).join('');
    }

    animateNewsCards() {
        const cards = document.querySelectorAll('.news-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    shareNews(newsId, sourceUrl = '') {
        const shareUrl = sourceUrl || window.location.href;
        const shareText = sourceUrl ? 'Confira esta notícia de tecnologia!' : 'Confira o PixelRoyal!';
        
        if (navigator.share) {
            navigator.share({
                title: 'PixelRoyal - Notícia Tech',
                text: shareText,
                url: shareUrl
            });
        } else {
            navigator.clipboard.writeText(shareUrl).then(() => {
                this.showNotification('Link copiado para a área de transferência!');
            }).catch(() => {
                // Fallback se clipboard não funcionar
                window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`, '_blank');
            });
        }
    }

    likeNews(newsId) {
        // Simular like (em produção, enviaria para o servidor)
        this.showNotification('❤️ Obrigado pelo like!');
        
        // Adicionar efeito visual
        const button = event.target;
        button.style.animation = 'heartBeat 0.5s ease-out';
        
        setTimeout(() => {
            button.style.animation = '';
        }, 500);
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: var(--gold);
            color: var(--black);
            padding: 1rem 2rem;
            border: 2px solid var(--gold-dark);
            font-family: 'Press Start 2P', monospace;
            font-size: 0.6rem;
            z-index: 2000;
            animation: slideInRight 0.5s ease-out;
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease-in';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }

    startAutoRefresh() {
        // Atualizar a cada 10 minutos para reduzir carga
        this.refreshInterval = setInterval(() => {
            if (document.visibilityState === 'visible') {
                this.loadNews();
            }
        }, 10 * 60 * 1000);
        
        // Pausar quando a aba não está visível
        document.addEventListener('visibilitychange', () => {
            if (document.visibilityState === 'visible' && this.refreshInterval) {
                // Recarregar quando voltar à aba
                setTimeout(() => this.loadNews(), 1000);
            }
        });
    }

    createParticles() {
        const particlesContainer = document.querySelector('.news-particles');
        if (!particlesContainer) return;
        
        // Reduzir frequência de partículas para melhor performance
        const particleInterval = setInterval(() => {
            if (document.visibilityState !== 'visible') return;
            
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 2 + 's';
            
            const colors = ['#ffd700', '#ffffff', '#6a4c93'];
            particle.style.background = colors[Math.floor(Math.random() * colors.length)];
            
            particlesContainer.appendChild(particle);
            
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.remove();
                }
            }, 6000);
        }, 1500); // Menos partículas
        
        // Limpar ao destruir
        this.particleInterval = particleInterval;
    }

    initParallax() {
        // Efeito parallax no scroll
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallaxLayers = document.querySelectorAll('.parallax-layer');
            
            parallaxLayers.forEach((layer, index) => {
                const speed = (index + 1) * 0.5;
                layer.style.transform = `translateX(${scrolled * speed * 0.1}px)`;
            });
        });
    }

    destroy() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
        }
        if (this.particleInterval) {
            clearInterval(this.particleInterval);
        }
    }
}

// Adicionar animações CSS
const newsStyles = document.createElement('style');
newsStyles.textContent = `
    @keyframes heartBeat {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.2); }
    }
    
    .news-card {
        animation: fadeInUp 0.6s ease-out forwards;
        opacity: 0;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(newsStyles);

// Inicializar sistema de notícias
let newsSystem;
document.addEventListener('DOMContentLoaded', function() {
    // Aguardar um pouco para garantir que outros scripts carregaram
    setTimeout(() => {
        newsSystem = new NewsSystem();
    }, 1000);
});

// Limpar ao sair da página
window.addEventListener('beforeunload', () => {
    if (newsSystem) {
        newsSystem.destroy();
    }
});