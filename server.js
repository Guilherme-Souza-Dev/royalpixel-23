const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const nodemailer = require('nodemailer');
const cors = require('cors');
const path = require('path');
const multer = require('multer');
const fs = require('fs');
const https = require('https');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('.'));
app.use('/uploads', express.static('uploads'));

// Configuração do multer para upload de imagens
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        if (!fs.existsSync('uploads')) {
            fs.mkdirSync('uploads');
        }
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage });

// Configuração do banco de dados
const db = new sqlite3.Database('pixelroyal.db');

// Criar tabelas
db.serialize(() => {
    // Tabela de usuários
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabela de contatos
    db.run(`CREATE TABLE IF NOT EXISTS contacts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Tabela de notícias
    db.run(`CREATE TABLE IF NOT EXISTS news (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        content TEXT NOT NULL,
        image_url TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`);

    // Inserir algumas notícias de exemplo
    db.get("SELECT COUNT(*) as count FROM news", (err, row) => {
        if (row.count === 0) {
            const sampleNews = [
                {
                    title: "Nova Era da Pixel Art",
                    content: "A pixel art está vivendo um renascimento com jogos indie modernos abraçando este estilo nostálgico.",
                    image_url: null
                },
                {
                    title: "JavaScript ES2024",
                    content: "Novas funcionalidades chegando ao JavaScript que vão revolucionar o desenvolvimento web.",
                    image_url: null
                },
                {
                    title: "IA e Desenvolvimento",
                    content: "Como a inteligência artificial está transformando a forma como desenvolvemos software.",
                    image_url: null
                }
            ];

            sampleNews.forEach(news => {
                db.run("INSERT INTO news (title, content, image_url) VALUES (?, ?, ?)",
                    [news.title, news.content, news.image_url]);
            });
        }
    });
});

// Configuração do email
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER || 'seu-email@gmail.com',
        pass: process.env.EMAIL_PASS || 'sua-senha-app'
    }
});

// Rotas

// Cadastro de usuário
app.post('/api/register', (req, res) => {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    db.run("INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, password], function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ error: 'Usuário ou email já existe' });
                }
                return res.status(500).json({ error: 'Erro interno do servidor' });
            }
            res.json({ message: 'Usuário cadastrado com sucesso', id: this.lastID });
        });
});

// Login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;

    db.get("SELECT * FROM users WHERE username = ? AND password = ?",
        [username, password], (err, row) => {
            if (err) {
                return res.status(500).json({ error: 'Erro interno do servidor' });
            }
            if (row) {
                res.json({ message: 'Login realizado com sucesso', user: { id: row.id, username: row.username, email: row.email } });
            } else {
                res.status(401).json({ error: 'Credenciais inválidas' });
            }
        });
});

// Envio de contato
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
    }

    // Salvar no banco
    db.run("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
        [name, email, message], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Erro ao salvar mensagem' });
            }

            // Enviar email
            const mailOptions = {
                from: email,
                to: process.env.CONTACT_EMAIL || 'guilherme@pixelroyal.com',
                subject: `Contato PixelRoyal - ${name}`,
                html: `
                    <h2>Nova mensagem do site PixelRoyal</h2>
                    <p><strong>Nome:</strong> ${name}</p>
                    <p><strong>Email:</strong> ${email}</p>
                    <p><strong>Mensagem:</strong></p>
                    <p>${message}</p>
                    <hr>
                    <p><em>Enviado em: ${new Date().toLocaleString('pt-BR')}</em></p>
                `
            };

            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    console.log('Erro ao enviar email:', error);
                    return res.json({ message: 'Mensagem salva, mas erro ao enviar email' });
                }
                res.json({ message: 'Mensagem enviada com sucesso!' });
            });
        });
});

// Buscar notícias da web
app.get('/api/news', async (req, res) => {
    try {
        const webNews = await fetchTechNews();
        res.json(webNews);
    } catch (error) {
        console.error('Erro ao buscar notícias:', error);
        // Fallback para notícias locais
        db.all("SELECT * FROM news ORDER BY created_at DESC LIMIT 10", (err, rows) => {
            if (err) {
                return res.status(500).json({ error: 'Erro ao buscar notícias' });
            }
            res.json(rows || []);
        });
    }
});

// Função para buscar notícias de tecnologia
async function fetchTechNews() {
    // Sempre usar fallback por enquanto para garantir funcionamento
    return getFallbackNews();
    
    /* Código para API real (descomentado quando configurado)
    if (!process.env.NEWS_API_KEY || process.env.NEWS_API_KEY === 'demo-key') {
        return getFallbackNews();
    }
    
    return new Promise((resolve) => {
        const options = {
            hostname: 'newsapi.org',
            path: '/v2/everything?q=(javascript OR react OR nodejs OR python OR "web development")&language=en&sortBy=publishedAt&pageSize=8',
            headers: {
                'X-API-Key': process.env.NEWS_API_KEY,
                'User-Agent': 'PixelRoyal/1.0'
            },
            timeout: 5000
        };

        const req = https.request(options, (response) => {
            let data = '';
            
            response.on('data', (chunk) => {
                data += chunk;
            });
            
            response.on('end', () => {
                try {
                    const newsData = JSON.parse(data);
                    if (newsData.articles && newsData.articles.length > 0) {
                        const formattedNews = newsData.articles
                            .filter(article => article.title && article.description)
                            .map((article, index) => ({
                                id: `web-${index}`,
                                title: article.title,
                                content: article.description || 'Clique para ler mais...',
                                image_url: article.urlToImage,
                                source_url: article.url,
                                source_name: article.source.name,
                                created_at: article.publishedAt
                            }));
                        resolve(formattedNews.length > 0 ? formattedNews : getFallbackNews());
                    } else {
                        resolve(getFallbackNews());
                    }
                } catch (error) {
                    console.log('Parse error:', error.message);
                    resolve(getFallbackNews());
                }
            });
        });
        
        req.on('error', () => {
            resolve(getFallbackNews());
        });
        
        req.on('timeout', () => {
            req.destroy();
            resolve(getFallbackNews());
        });
        
        req.setTimeout(5000);
        req.end();
    });
    */
}

// Notícias de fallback com imagens
function getFallbackNews() {
    return [
        {
            id: 'fallback-1',
            title: 'JavaScript ES2024: Novas Funcionalidades',
            content: 'As últimas adições ao JavaScript trazem melhorias significativas para desenvolvedores, incluindo novos métodos de array e melhor suporte a tipos.',
            image_url: 'https://via.placeholder.com/300x150/6a4c93/ffffff?text=JavaScript+ES2024',
            source_url: 'https://developer.mozilla.org/pt-BR/docs/Web/JavaScript',
            source_name: 'MDN Web Docs',
            created_at: new Date().toISOString()
        },
        {
            id: 'fallback-2',
            title: 'React 18: Performance e Concurrent Features',
            content: 'O React 18 introduz recursos de concorrência que melhoram a experiência do usuário com Suspense e renderização automática.',
            image_url: 'https://via.placeholder.com/300x150/61dafb/000000?text=React+18',
            source_url: 'https://react.dev/',
            source_name: 'React.dev',
            created_at: new Date(Date.now() - 3600000).toISOString()
        },
        {
            id: 'fallback-3',
            title: 'Node.js: Tendências de Desenvolvimento Backend',
            content: 'Exploração das últimas tendências e melhores práticas no desenvolvimento backend com Node.js e suas novas funcionalidades.',
            image_url: 'https://via.placeholder.com/300x150/339933/ffffff?text=Node.js',
            source_url: 'https://nodejs.org/',
            source_name: 'Node.js',
            created_at: new Date(Date.now() - 7200000).toISOString()
        },
        {
            id: 'fallback-4',
            title: 'Python para Desenvolvimento Web Moderno',
            content: 'Como Python continua sendo uma escolha popular para desenvolvimento web e IA, com frameworks como Django e FastAPI.',
            image_url: 'https://via.placeholder.com/300x150/3776ab/ffffff?text=Python+Web',
            source_url: 'https://www.python.org/',
            source_name: 'Python.org',
            created_at: new Date(Date.now() - 10800000).toISOString()
        },
        {
            id: 'fallback-5',
            title: 'CSS Grid e Flexbox: Layout Moderno',
            content: 'Técnicas avançadas de layout com CSS Grid e Flexbox para criar interfaces responsivas e modernas.',
            image_url: 'https://via.placeholder.com/300x150/1572b6/ffffff?text=CSS+Layout',
            source_url: 'https://developer.mozilla.org/pt-BR/docs/Web/CSS',
            source_name: 'MDN CSS',
            created_at: new Date(Date.now() - 14400000).toISOString()
        },
        {
            id: 'fallback-6',
            title: 'TypeScript: Tipagem Estática para JavaScript',
            content: 'Como TypeScript melhora a produtividade e reduz bugs em projetos JavaScript de grande escala.',
            image_url: 'https://via.placeholder.com/300x150/3178c6/ffffff?text=TypeScript',
            source_url: 'https://www.typescriptlang.org/',
            source_name: 'TypeScript',
            created_at: new Date(Date.now() - 18000000).toISOString()
        }
    ];
}

// Adicionar notícia (admin)
app.post('/api/news', upload.single('image'), (req, res) => {
    const { title, content } = req.body;
    const image_url = req.file ? `/uploads/${req.file.filename}` : null;

    db.run("INSERT INTO news (title, content, image_url) VALUES (?, ?, ?)",
        [title, content, image_url], function(err) {
            if (err) {
                return res.status(500).json({ error: 'Erro ao adicionar notícia' });
            }
            res.json({ message: 'Notícia adicionada com sucesso', id: this.lastID });
        });
});

// Upload de foto do engenheiro
app.post('/api/upload-photo', upload.single('photo'), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ error: 'Nenhuma foto enviada' });
    }
    
    res.json({ 
        message: 'Foto enviada com sucesso',
        filename: req.file.filename,
        url: `/uploads/${req.file.filename}`
    });
});

// Servir arquivos estáticos
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});