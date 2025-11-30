# 🎮 PixelRoyal - Demonstração das Funcionalidades

## 🚀 Como Testar Todas as Funcionalidades

### 1. 📧 Sistema de Email Funcional

**Para testar o email:**
1. Configure o arquivo `.env` com suas credenciais Gmail
2. Vá para a seção "Contato"
3. Preencha o formulário
4. Clique em "Enviar"
5. ✅ O email chegará em tempo real no seu Gmail!

**Configuração do Gmail:**
```
EMAIL_USER=seu-email@gmail.com
EMAIL_PASS=sua-senha-de-app-gmail
CONTACT_EMAIL=destino@gmail.com
```

### 2. 🗄️ Banco de Dados Integrado

**O que é salvo automaticamente:**
- ✅ Usuários cadastrados
- ✅ Mensagens de contato
- ✅ Notícias do sistema
- ✅ Logs de atividades

**Para verificar:**
1. Cadastre um usuário em `/register.html`
2. Envie uma mensagem de contato
3. Os dados ficam salvos em `pixelroyal.db`

### 3. 🎨 Página de Cadastro com Pixel Art

**Funcionalidades especiais:**
- ✨ Personagem animado que reage às ações
- 🌟 Partículas flutuantes no fundo
- 🎊 Confetes quando cadastro é bem-sucedido
- 🎮 Easter egg com código Konami (↑↑↓↓←→←→BA)

**Para testar:**
1. Acesse `/register.html`
2. Preencha o formulário
3. Veja as animações em tempo real
4. Teste o código Konami!

### 4. 📰 Notícias em Tempo Real com Parallax

**Efeitos visuais:**
- 🌌 Fundo parallax com estrelas, planetas e meteoros
- ⚡ Atualização automática a cada 5 minutos
- 🎯 Status "AO VIVO" para notícias recentes
- ✨ Partículas animadas

**Para testar:**
1. Vá para a seção "Notícias"
2. Observe o efeito parallax ao rolar a página
3. Clique em "🔄 Atualizar Notícias"
4. Veja as animações de entrada dos cards

### 5. 📸 Área da Foto do Engenheiro

**Funcionalidades:**
- 📤 Upload por clique ou drag & drop
- 🎨 Avatar padrão em pixel art
- 💾 Salvamento local e no servidor
- 🎮 Easter egg com clique triplo

**Para testar:**
1. Vá para a seção "Sobre"
2. Clique na foto ou arraste uma imagem
3. Veja o upload em tempo real
4. Teste o clique triplo na foto!

## 🎯 Easter Eggs e Funcionalidades Ocultas

### 🎮 Código Konami
- **Onde:** Página de cadastro
- **Como:** Digite ↑↑↓↓←→←→BA
- **Efeito:** Modo arco-íris ativado!

### 🖱️ Clique Triplo na Foto
- **Onde:** Seção "Sobre"
- **Como:** Clique 3 vezes rápido na foto
- **Efeito:** Filtro pixel art + animação glitch

### 🔊 Sons de Clique
- **Onde:** Em todos os botões
- **Como:** Clique em qualquer botão
- **Efeito:** Som retrô de 8-bits

### ⌨️ Atalhos de Teclado
- **Ctrl + L:** Abrir modal de login
- **ESC:** Fechar modais
- **Enter:** Confirmar ações

## 🎨 Animações e Efeitos Especiais

### ✨ Partículas Flutuantes
- Partículas douradas que sobem pela tela
- Cores aleatórias nas páginas especiais
- Velocidades e tamanhos variados

### 🌊 Efeito Parallax
- Múltiplas camadas de movimento
- Estrelas, planetas e meteoros
- Velocidades diferentes por camada

### 🎭 Personagens Animados
- Personagem principal que "flutua"
- Reações às ações do usuário
- Animações de sucesso e erro

### 🎊 Sistema de Confetes
- Ativado em cadastros bem-sucedidos
- Cores temáticas do projeto
- Física realista de queda

## 📱 Responsividade

**Testado em:**
- 📱 Mobile (320px+)
- 📱 Tablet (768px+)
- 💻 Desktop (1024px+)
- 🖥️ Telas grandes (1440px+)

**Adaptações automáticas:**
- Menu hambúrguer no mobile
- Grid responsivo
- Textos escaláveis
- Botões touch-friendly

## 🔧 Modo Desenvolvedor

**Para ativar:**
1. Abra o console do navegador (F12)
2. Digite: `localStorage.setItem('dev_mode', 'true')`
3. Recarregue a página

**Funcionalidades extras:**
- Logs detalhados no console
- Informações de performance
- Debug de animações
- Estatísticas de uso

## 🎯 Testes Recomendados

### ✅ Checklist Completo

**Funcionalidades Básicas:**
- [ ] Navegação entre seções
- [ ] Responsividade em diferentes telas
- [ ] Formulário de contato
- [ ] Sistema de login
- [ ] Cadastro de usuário

**Funcionalidades Avançadas:**
- [ ] Upload de foto
- [ ] Notícias em tempo real
- [ ] Efeito parallax
- [ ] Partículas animadas
- [ ] Sons de interação

**Easter Eggs:**
- [ ] Código Konami
- [ ] Clique triplo na foto
- [ ] Atalhos de teclado
- [ ] Modo desenvolvedor

**Email e Banco:**
- [ ] Envio de email funcional
- [ ] Salvamento no banco
- [ ] Notificações em tempo real
- [ ] Persistência de dados

## 🚨 Solução de Problemas

### Email não funciona?
1. Verifique as credenciais no `.env`
2. Certifique-se de usar senha de app do Gmail
3. Ative a verificação em duas etapas
4. Teste com outro provedor se necessário

### Banco de dados com erro?
1. Verifique se o SQLite está instalado
2. Confirme permissões de escrita na pasta
3. Delete `pixelroyal.db` para recriar
4. Reinicie o servidor

### Animações lentas?
1. Desative extensões do navegador
2. Teste em modo incógnito
3. Verifique a performance da GPU
4. Reduza a qualidade das animações

### Upload não funciona?
1. Verifique o tamanho do arquivo (máx 5MB)
2. Use formatos suportados (JPG, PNG, GIF, WebP)
3. Confirme permissões da pasta `uploads/`
4. Teste com imagem menor

---

🎮 **Divirta-se explorando todas as funcionalidades!**

💡 **Dica:** Mantenha o console aberto para ver logs detalhados de todas as ações.