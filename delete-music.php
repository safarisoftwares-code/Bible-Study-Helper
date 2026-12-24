<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
$name = basename($_POST['file'] ?? '');
if ($name === '' || !preg_match('/\.(mp3|m4a|ogg|wav)$/i', $name)) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Bad file']); exit; }
$path = __DIR__.'/audio/'.$name;
if (is_file($path)) unlink($path);
echo json_encode(['ok'=>true]);
?>