<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
$dir = __DIR__.'/audio';
$files = [];
if (is_dir($dir)) { foreach (scandir($dir) as $f) { if ($f === '.' || $f === '..') continue; if (preg_match('/\.(mp3|m4a|ogg|wav)$/i', $f)) $files[] = ['name'=>$f,'size'=>filesize($dir.'/'.$f),'url'=>'audio/'.$f]; } }
$sf = '/home/tdfaripf/music-settings.json';
$settings = file_exists($sf) ? (json_decode(file_get_contents($sf), true) ?: []) : [];
echo json_encode(['ok'=>true,'files'=>$files,'settings'=>$settings]);
?>