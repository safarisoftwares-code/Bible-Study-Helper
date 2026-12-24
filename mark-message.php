<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
$id = $_POST['id'] ?? '';
$action = $_POST['action'] ?? '';
$f = '/home/tdfaripf/messages.json';
$list = file_exists($f) ? (json_decode(file_get_contents($f), true) ?: []) : [];
$out = [];
foreach ($list as $m) {
  if (($m['id'] ?? '') === $id) {
    if ($action === 'delete') { continue; }
    if ($action === 'read') { $m['read'] = true; }
    if ($action === 'unread') { $m['read'] = false; }
  }
  $out[] = $m;
}
file_put_contents($f, json_encode($out, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE), LOCK_EX);
echo json_encode(['ok'=>true]);
?>