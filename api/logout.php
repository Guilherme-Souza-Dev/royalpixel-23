<?php
session_start();
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once '../config/database.php';

try {
    if (isset($_SESSION['session_token'])) {
        $database = new Database();
        $db = $database->getConnection();
        
        // Remover sessão do banco
        $query = "DELETE FROM user_sessions WHERE session_token = :token";
        $stmt = $db->prepare($query);
        $stmt->bindParam(':token', $_SESSION['session_token']);
        $stmt->execute();
    }
    
    // Limpar sessão PHP
    session_destroy();
    
    echo json_encode([
        'success' => true,
        'message' => 'Logout realizado com sucesso!'
    ]);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Erro interno do servidor']);
    error_log("Erro no logout: " . $e->getMessage());
}
?>