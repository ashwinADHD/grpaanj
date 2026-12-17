<?php
session_start();
header('Content-Type: text/plain; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo 'no';
    exit;
}

$val = isset($_POST['val']) && is_string($_POST['val']) ? trim($_POST['val']) : '';
$expected = isset($_SESSION['6_letters_code']) && is_string($_SESSION['6_letters_code'])
    ? $_SESSION['6_letters_code']
    : '';

if ($val !== '' && $expected !== '' && hash_equals($expected, $val)) {
    echo 'yes';
} else {
    echo 'no';
}
