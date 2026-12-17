<?php
session_start();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Location: contact-us.php');
    exit;
}

$configPath = __DIR__ . '/includes/config.php';
$config = file_exists($configPath)
    ? require $configPath
    : [
        'recaptcha_secret' => getenv('RECAPTCHA_SECRET_KEY') ?: '',
        'smtp_host'        => getenv('SMTP_HOST') ?: 'smtp.gmail.com',
        'smtp_port'        => (int) (getenv('SMTP_PORT') ?: 465),
        'smtp_secure'      => getenv('SMTP_SECURE') ?: 'ssl',
        'smtp_user'        => getenv('SMTP_USER') ?: '',
        'smtp_pass'        => getenv('SMTP_PASS') ?: '',
        'smtp_from'        => getenv('SMTP_FROM') ?: '',
        'contact_to'       => getenv('CONTACT_TO_EMAIL') ?: 'ceo@aanjaaygroup.com',
    ];

function verifyRecaptcha(string $secret, string $responseToken, string $remoteIp): bool
{
    if ($secret === '' || $responseToken === '') {
        return false;
    }

    $curl = curl_init('https://www.google.com/recaptcha/api/siteverify');
    if ($curl === false) {
        return false;
    }

    curl_setopt_array($curl, [
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => http_build_query([
            'secret'   => $secret,
            'response' => $responseToken,
            'remoteip' => $remoteIp,
        ]),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 10,
    ]);

    $raw = curl_exec($curl);
    curl_close($curl);

    if (!is_string($raw) || $raw === '') {
        return false;
    }

    $decoded = json_decode($raw, true);
    return is_array($decoded) && !empty($decoded['success']);
}

$captchaToken = isset($_POST['g-recaptcha-response']) && is_string($_POST['g-recaptcha-response'])
    ? trim($_POST['g-recaptcha-response'])
    : '';

if (!verifyRecaptcha((string) $config['recaptcha_secret'], $captchaToken, $_SERVER['REMOTE_ADDR'] ?? '')) {
    header('Location: contact-us.php?msg=wrong+captcha');
    exit;
}

$rawName    = isset($_POST['name']) && is_string($_POST['name']) ? trim($_POST['name']) : '';
$rawPhone   = isset($_POST['phone']) && is_string($_POST['phone']) ? trim($_POST['phone']) : '';
$rawEmail   = isset($_POST['email']) && is_string($_POST['email']) ? trim($_POST['email']) : '';
$rawMessage = isset($_POST['message']) && is_string($_POST['message']) ? trim($_POST['message']) : '';

// Prevent header injection and validate required fields
$cleanName  = str_replace(["\r", "\n"], ' ', $rawName);
$cleanEmail = filter_var(str_replace(["\r", "\n"], '', $rawEmail), FILTER_VALIDATE_EMAIL);

if ($cleanName === '' || $rawPhone === '' || $cleanEmail === false || $rawMessage === '') {
    header('Location: contact-us.php?msg=failed');
    exit;
}

if ($config['smtp_user'] === '' || $config['smtp_pass'] === '') {
    header('Location: contact-us.php?msg=failed');
    exit;
}

$escName    = htmlspecialchars($cleanName, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$escPhone   = htmlspecialchars($rawPhone, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$escEmail   = htmlspecialchars($cleanEmail, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$escMessage = nl2br(htmlspecialchars($rawMessage, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8'));

$htmlBody = <<<HTML
<html><body>
<table cellpadding="0" cellspacing="0" width="700" style="margin:0 auto;font-family:Open Sans,sans-serif;font-size:13px;line-height:16px;" align="center">
  <tr style="background-color:#eaeaea">
    <td style="padding:10px;">Name</td><td style="padding:10px;">{$escName}</td>
  </tr>
  <tr style="background-color:#f5f5f5">
    <td style="padding:10px;">Mobile</td><td style="padding:10px;">{$escPhone}</td>
  </tr>
  <tr style="background-color:#eaeaea">
    <td style="padding:10px;">E-mail</td><td style="padding:10px;">{$escEmail}</td>
  </tr>
  <tr style="background-color:#f5f5f5">
    <td style="padding:10px;">Your Message</td><td style="padding:10px;">{$escMessage}</td>
  </tr>
</table>
</body></html>
HTML;

require_once __DIR__ . '/mail/src/Exception.php';
require_once __DIR__ . '/mail/src/PHPMailer.php';
require_once __DIR__ . '/mail/src/SMTP.php';

$mail = new \PHPMailer\PHPMailer\PHPMailer(true);

try {
    $mail->isSMTP();
    $mail->SMTPDebug  = 0;
    $mail->SMTPAuth   = true;
    $mail->SMTPSecure = (string) $config['smtp_secure'];
    $mail->Host       = (string) $config['smtp_host'];
    $mail->Port       = (int) $config['smtp_port'];
    $mail->Username   = (string) $config['smtp_user'];
    $mail->Password   = (string) $config['smtp_pass'];
    $mail->CharSet    = 'UTF-8';

    $fromEmail = $config['smtp_from'] !== '' ? (string) $config['smtp_from'] : (string) $config['smtp_user'];
    $mail->setFrom($fromEmail, $cleanName);
    $mail->addReplyTo($cleanEmail, $cleanName);
    $mail->addAddress((string) $config['contact_to']);

    $mail->isHTML(true);
    $mail->Subject = 'Contact Form from Aanjaay Group';
    $mail->Body    = $htmlBody;

    $mail->send();
    header('Location: contact-us.php?msg=success');
} catch (\PHPMailer\PHPMailer\Exception $e) {
    header('Location: contact-us.php?msg=failed');
}
exit;
