<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
$f = '/home/tdfaripf/messages.json';
$list = file_exists($f) ? (json_decode(file_get_contents($f), true) ?: []) : [];
echo json_encode(['ok'=>true,'messages'=>$list]);
?>