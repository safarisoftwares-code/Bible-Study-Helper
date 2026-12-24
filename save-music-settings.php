<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
$sf = '/home/tdfaripf/music-settings.json';
$cur = file_exists($sf) ? (json_decode(file_get_contents($sf), true) ?: []) : [];
foreach (['current','volume','autoplay'] as $k) { if (isset($_POST[$k])) $cur[$k] = $_POST[$k]; }
if (isset($cur['volume'])) $cur['volume'] = max(0, min(100, intval($cur['volume'])));
if (isset($cur['autoplay'])) $cur['autoplay'] = ($cur['autoplay'] === '1' || $cur['autoplay'] === 'true' || $cur['autoplay'] === true);
file_put_contents($sf, json_encode($cur, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE), LOCK_EX);
echo json_encode(['ok'=>true,'settings'=>$cur]);
?>