<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? '';
if (isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass)) {
  echo json_encode(['ok' => true]);
} else {
  http_response_code(401);
  echo json_encode(['ok' => false, 'error' => 'Wrong password']);
}
?>