<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
$name = trim($_POST['name'] ?? '');
$email = trim($_POST['email'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$subject = trim($_POST['subject'] ?? '');
$message = trim($_POST['message'] ?? '');
if ($message === '' && $name === '') { http_response_code(400); echo json_encode(['ok'=>false,'error'=>'Empty']); exit; }
$f = '/home/tdfaripf/messages.json';
$list = [];
if (file_exists($f)) { $list = json_decode(file_get_contents($f), true) ?: []; }
$item = ['id'=>uniqid('m'),'name'=>$name,'email'=>$email,'phone'=>$phone,'subject'=>$subject,'message'=>$message,'date'=>date('c'),'read'=>false];
array_unshift($list, $item);
file_put_contents($f, json_encode($list, JSON_PRETTY_PRINT|JSON_UNESCAPED_UNICODE), LOCK_EX);
echo json_encode(['ok'=>true]);
?>