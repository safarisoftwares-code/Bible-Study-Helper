<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
$sf = '/home/tdfaripf/music-settings.json';
$s = file_exists($sf) ? (json_decode(file_get_contents($sf), true) ?: []) : [];
$out = ['current'=>$s['current'] ?? '', 'volume'=>$s['volume'] ?? 40, 'autoplay'=>!empty($s['autoplay'])];
echo json_encode($out);
?>