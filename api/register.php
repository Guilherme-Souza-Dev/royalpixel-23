<?php
session_start();
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: http://localhost');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type, X-Requested-With');
header('Access-Control-Allow-Credentials: true');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: DENY');
header('X-XSS-Protection: 1; mode=block');

require_once '../config/database.php';

// Rate limiting
if (!isset($_SESSION['register_attempts'])) {
    $_SESSION['register_attempts'] = 0;
    $_SESSION['register_last_attempt'] = time();
}

if ($_SESSION['register_attempts'] >= 5 && (time() - $_SESSION['register_last_attempt']) < 300) {
    http_response_code(429);
    echo json_encode(['error' => 'Muitas tentativas. Tente novamente em 5 minutos.']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Método não permitido']);
    exit;
}

$input = json_decode(file_get_contents('php://input'), true);

$username = filter_var(trim($input['username'] ?? ''), FILTER_SANITIZE_STRING);
$email = filter_var(trim($input['email'] ?? ''), FILTER_SANITIZE_EMAIL);
$fullname = filter_var(trim($input['fullname'] ?? ''), FILTER_SANITIZE_STRING);
$password = $input['password'] ?? '';

// CSRF Protection
if (!isset($input['csrf_token']) || !hash_equals($_SESSION['csrf_token'] ?? '', $input['csrf_token'])) {
    http_response_code(403);
    echo json_encode(['error' => 'Token de segurança inválido']);
    exit;
}

if (empty($username) || empty($email) || empty($fullname) || empty($password)) {
    http_response_code(400);
    echo json_encode(['error' => 'Todos os campos são obrigatórios']);
    exit;
}

if (strlen($username) < 3 || strlen($username) > 20 || !preg_match('/^[a-zA-Z0-9_]+$/', $username)) {
    $_SESSION['register_attempts']++;
    $_SESSION['register_last_attempt'] = time();
    http_response_code(400);
    echo json_encode(['error' => 'Usuário deve ter entre 3 e 20 caracteres (apenas letras, números e _)']);
    exit;
}

if (strlen($password) < 8 || !preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/', $password)) {
    $_SESSION['register_attempts']++;
    $_SESSION['register_last_attempt'] = time();
    http_response_code(400);
    echo json_encode(['error' => 'Senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula e número']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode(['error' => 'Email inválido']);
    exit;
}

try {
    $database = new Database();
    $db = $database->getConnection();
    
    $query = "SELECT id FROM users WHERE username = :username OR email = :email";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':username', $username);
    $stmt->bindParam(':email', $email);
    $stmt->execute();
    
    if ($stmt->rowCount() > 0) {
        http_response_code(400);
        echo json_encode(['error' => 'Usuário ou email já existe']);
        exit;
    }
    
    $hashedPassword = password_hash($password, PASSWORD_ARGON2ID, ['memory_cost' => 65536, 'time_cost' => 4, 'threads' => 3]);
    
    $query = "INSERT INTO users (username, email, fullname, password) VALUES (:username, :email, :fullname, :password)";
    $stmt = $db->prepare($query);
    $stmt->bindParam(':username', $username);
    $stmt->bindParam(':email', $email);
    $stmt->bindParam(':fullname', $fullname);
    $stmt->bindParam(':password', $hashedPassword);
    
    if ($stmt->execute()) {
        $_SESSION['register_attempts'] = 0;
        unset($_SESSION['register_last_attempt']);
        
        // Log de auditoria
        error_log("Usuário cadastrado: {$username} - IP: {$_SERVER['REMOTE_ADDR']}");
        
        echo json_encode([
            'success' => true,
            'message' => 'Usuário cadastrado com sucesso!'
        ]);
    } else {
        $_SESSION['register_attempts']++;
        $_SESSION['register_last_attempt'] = time();
        http_response_code(500);
        echo json_encode(['error' => 'Erro ao cadastrar usuário']);
    }
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro interno do servidor']);
    error_log("Erro no cadastro: " . $e->getMessage());
}
?>