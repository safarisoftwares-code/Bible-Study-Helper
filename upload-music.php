<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
include '/home/tdfaripf/private-config.php';
$pass = $_POST['password'] ?? ($_SERVER['HTTP_X_ADMIN_PASS'] ?? '');
if (!(isset($ADMIN_PASSWORD) && $pass !== '' && hash_equals($ADMIN_PASSWORD, $pass))) { http_response_code(401); echo json_encode(['ok'=>false,'error'=>'Unauthorized']); exit; }
if (empty($_FILES['file'])) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'No file']); exit; }
$f = $_FILES['file'];
if ($f['error'] !== UPLOAD_ERR_OK) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Upload error '.$f['error']]); exit; }
if ($f['size'] > 25*1024*1024) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Max 25 MB']); exit; }
$ext = strtolower(pathinfo($f['name'], PATHINFO_EXTENSION));
if (!in_array($ext, ['mp3','m4a','ogg','wav'])) { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Audio only (mp3/m4a/ogg/wav)']); exit; }
$safe = preg_replace('/[^A-Za-z0-9._-]/','_', basename($f['name']));
$name = date('Ymd_His').'_'.$safe;
$dir = __DIR__.'/audio';
if (!is_dir($dir)) mkdir($dir, 0755, true);
if (!move_uploaded_file($f['tmp_name'], $dir.'/'.$name)) { http_response_code(500); echo json_encode(['ok'=>false,'error'=>'Move failed']); exit; }
echo json_encode(['ok'=>true,'file'=>$name]);
?>