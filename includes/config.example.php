<?php
/**
 * Copy this file to includes/config.php (gitignored) or set environment variables
 * before deploying to production.
 */
return [
    'recaptcha_secret' => getenv('RECAPTCHA_SECRET_KEY') ?: '',
    'smtp_host'        => getenv('SMTP_HOST') ?: 'smtp.gmail.com',
    'smtp_port'        => (int) (getenv('SMTP_PORT') ?: 465),
    'smtp_secure'      => getenv('SMTP_SECURE') ?: 'ssl',
    'smtp_user'        => getenv('SMTP_USER') ?: '',
    'smtp_pass'        => getenv('SMTP_PASS') ?: '',
    'smtp_from'        => getenv('SMTP_FROM') ?: '',
    'contact_to'       => getenv('CONTACT_TO_EMAIL') ?: 'ceo@aanjaaygroup.com',
];
