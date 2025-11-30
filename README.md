# PixelRoyal - Portfólio Pixel Art 🎮

Um portfólio moderno em estilo pixel art com funcionalidades avançadas incluindo sistema de email em tempo real, banco de dados, cadastro de usuários e notícias dinâmicas.

## 🚀 Funcionalidades

### ✨ Principais
- **Design Pixel Art**: Interface completamente em estilo retrô
- **Sistema de Email**: Contato funcional com notificações em tempo real
- **Banco de Dados**: SQLite integrado para persistência de dados
- **Cadastro de Usuários**: Página de registro com animações personalizadas
- **Notícias em Tempo Real**: Feed dinâmico com efeito parallax
- **Upload de Foto**: Área personalizada para foto do engenheiro
- **Animações Avançadas**: Efeitos visuais e transições suaves

### 🎨 Características Visuais
- Personagens animados em JavaScript
- Efeito parallax no fundo
- Partículas flutuantes
- Animações de hover e clique
- Design responsivo
- Tema escuro com cores vibrantes

## 🛠️ Tecnologias Utilizadas

### Frontend
- HTML5 semântico
- CSS3 com animações avançadas
- JavaScript ES6+ vanilla
- Design responsivo
- Pixel art CSS

### Backend
- Node.js
- Express.js
- SQLite3
- Nodemailer
- Multer (upload de arquivos)
- CORS

## 📦 Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/seu-usuario/pixelroyal.git
cd pixelroyal
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o ambiente**
```bash
cp .env.example .env
# Edite o arquivo .env com suas configurações
```

4. **Configure o email (Gmail)**
   - Acesse sua conta Google
   - Vá em "Gerenciar sua Conta Google" → "Segurança"
   - Ative a "Verificação em duas etapas"
   - Gere uma "Senha de app" para este projeto
   - Adicione as credenciais no arquivo `.env`

5. **Inicie o servidor**
```bash
npm start
# ou para desenvolvimento:
npm run dev
```

6. **Acesse o projeto**
```
http://localhost:3000
```

## 📁 Estrutura do Projeto

```
pixelroyal/
├── css/
│   ├── style.css          # Estilos principais
│   ├── register.css       # Estilos da página de cadastro
│   ├── engineer.css       # Estilos da seção do engenheiro
│   └── news.css          # Estilos das notícias
├── js/
│   ├── main.js           # JavaScript principal
│   ├── login.js          # Sistema de login
│   ├── register.js       # Sistema de cadastro
│   ├── contact.js        # Sistema de contato
│   ├── engineer.js       # Gerenciamento da foto
│   └── news.js           # Sistema de notícias
├── images/               # Imagens do projeto
├── uploads/              # Uploads de usuários
├── server.js             # Servidor backend
├── index.html            # Página principal
├── register.html         # Página de cadastro
├── package.json          # Dependências
├── .env.example          # Exemplo de configuração
└── README.md            # Este arquivo
```

## 🎮 Como Usar

### Navegação
- **Home**: Apresentação principal com personagem animado
- **Portfólio**: Projetos e trabalhos
- **Sobre**: Informações do engenheiro com foto personalizável
- **Curiosidades**: Artigos e dicas técnicas
- **Notícias**: Feed em tempo real com parallax
- **Contato**: Formulário funcional com email
- **Cadastro**: Registro de novos usuários

### Funcionalidades Especiais
- **Upload de Foto**: Clique na foto do engenheiro para alterar
- **Drag & Drop**: Arraste imagens diretamente para a área da foto
- **Easter Eggs**: Código Konami e cliques especiais
- **Auto-save**: Formulários salvam automaticamente
- **Notificações**: Feedback visual para todas as ações

## 🔧 API Endpoints

### Usuários
- `POST /api/register` - Cadastrar usuário
- `POST /api/login` - Fazer login

### Contato
- `POST /api/contact` - Enviar mensagem

### Notícias
- `GET /api/news` - Buscar notícias
- `POST /api/news` - Adicionar notícia (admin)

### Upload
- `POST /api/upload-photo` - Upload de foto do engenheiro

## 🎨 Personalização

### Cores
As cores principais estão definidas em CSS custom properties:
```css
:root {
    --purple-primary: #6a4c93;
    --purple-dark: #4a2c5a;
    --gold: #ffd700;
    --gold-dark: #b8860b;
    --white: #ffffff;
    --black: #000000;
}
```

### Animações
Todas as animações podem ser customizadas nos arquivos CSS correspondentes.

### Conteúdo
- Edite `index.html` para alterar textos e estrutura
- Modifique `server.js` para ajustar funcionalidades backend
- Personalize `js/` para comportamentos específicos

## 🚀 Deploy

### Heroku
1. Crie um app no Heroku
2. Configure as variáveis de ambiente
3. Faça o deploy:
```bash
git add .
git commit -m "Deploy inicial"
git push heroku main
```

### Netlify (Frontend apenas)
1. Faça build dos arquivos estáticos
2. Configure redirects para SPA
3. Deploy via Git ou drag & drop

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 👨‍💻 Autor

**Guilherme Souza Santos**
- GitHub: [@Guilherme-Souza-Dev](https://github.com/Guilherme-Souza-Dev)
- Email: guilherme@pixelroyal.com

## 🙏 Agradecimentos

- Inspiração em jogos retrô e pixel art
- Comunidade de desenvolvedores indie
- Ferramentas open source utilizadas

---

⭐ Se este projeto te ajudou, considere dar uma estrela no GitHub!

🎮 **Feito com ❤️ e muito pixel art**