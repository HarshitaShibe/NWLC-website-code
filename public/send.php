<?php
/**
 * NWLC form handler — PHPMailer + SMTP + file attachments.
 * Place at: public_html/send.php
 *
 * SETUP (one time):
 * 1) Download PHPMailer:  https://github.com/PHPMailer/PHPMailer/releases  (Source code zip)
 *    From its src/ folder copy these 3 files into  public_html/phpmailer/ :
 *       Exception.php,  PHPMailer.php,  SMTP.php
 * 2) In cPanel -> Email Accounts, create a mailbox (e.g. no-reply@nwlc.in) and set its password.
 * 3) Fill the CONFIG block below (host / user / password / port).
 * 4) Forms POST multipart FormData here (see Contact.tsx / DiscussYourMatter.tsx).
 */

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/phpmailer/Exception.php';
require __DIR__ . '/phpmailer/PHPMailer.php';
require __DIR__ . '/phpmailer/SMTP.php';

/* ================= CONFIG — EDIT THESE ================= */
$SMTP_HOST   = 'mail.nwlc.in';              // cPanel -> Email -> Connect Devices shows the exact host
$SMTP_USER   = 'no-reply@nwlc.in';          // a real mailbox you created
$SMTP_PASS   = 'YOUR_MAILBOX_PASSWORD';     // that mailbox's password
$SMTP_PORT   = 465;                          // 465 = SSL, 587 = TLS
$SMTP_SECURE = 'ssl';                        // 'ssl' for 465, 'tls' for 587
$FROM_EMAIL  = 'no-reply@nwlc.in';
$FROM_NAME   = 'NWLC Website';

$RECIPIENTS = [
  'general' => 'legal@nwlc.in',
  'contact' => 'legal@nwlc.in',
  'matter'  => 'legal@nwlc.in',
  'connect' => 'legal@nwlc.in',
  'careers' => 'careers@nwlc.in',
];

$MAX_FILE_BYTES  = 10 * 1024 * 1024;   // 10 MB per file
$MAX_TOTAL_BYTES = 20 * 1024 * 1024;   // 20 MB total
$ALLOWED_EXT     = ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'];
$ALLOWED_HOSTS   = ['nwlc.in', 'www.nwlc.in'];
/* ====================================================== */

header('Content-Type: application/json; charset=utf-8');

function respond($ok, $message = '') {
  if (!$ok && $message === '') { $message = 'Could not send right now. Please email legal@nwlc.in.'; }
  echo json_encode($ok ? ['success' => true] : ['success' => false, 'message' => $message]);
  exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') { http_response_code(405); respond(false, 'Method not allowed.'); }

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
  $h = parse_url($origin, PHP_URL_HOST);
  if (!in_array($h, $ALLOWED_HOSTS, true)) { http_response_code(403); respond(false, 'Forbidden.'); }
}

// Fields: multipart ($_POST) — with a JSON fallback for non-file clients
$data = $_POST;
if (empty($data)) {
  $raw = file_get_contents('php://input');
  $j = json_decode($raw, true);
  if (is_array($j)) { $data = $j; }
}

// Honeypot
if (!empty($data['website'])) { respond(true); }

$email  = trim((string)($data['email']   ?? ''));
$msg    = trim((string)($data['message'] ?? ''));
$matter = trim((string)($data['matter']  ?? ''));

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) { http_response_code(422); respond(false, 'Please enter a valid email address.'); }
if ($msg === '' && $matter === '') { http_response_code(422); respond(false, 'Please describe your enquiry.'); }

$form = strtolower(trim((string)($data['form'] ?? 'general')));
$to   = $RECIPIENTS[$form] ?? 'legal@nwlc.in';

$labels = [
  'fullName' => 'Full Name', 'name' => 'Name', 'company' => 'Company / Organisation',
  'designation' => 'Designation', 'email' => 'Email', 'mobile' => 'Mobile', 'phone' => 'Phone',
  'location' => 'Location', 'enquiryType' => 'Enquiry Type', 'isInternational' => 'International Matter',
  'practiceArea' => 'Practice Area', 'matter' => 'Matter Details', 'message' => 'Message',
  'counterparty' => 'Counterparty', 'jurisdiction' => 'Jurisdiction', 'hasExistingCase' => 'Existing Case',
  'caseNo' => 'Case Number', 'value' => 'Approx. Value', 'urgency' => 'Urgency',
];
$skip = ['website', 'form'];

function nwlc_prettify($k) { return ucfirst(preg_replace('/([a-z])([A-Z])/', '$1 $2', $k)); }

$lines = [];
foreach ($data as $k => $v) {
  if (in_array($k, $skip, true)) { continue; }
  if (is_array($v)) { $v = implode(', ', $v); }
  $v = trim((string)$v);
  if ($v === '') { continue; }
  $lines[] = ($labels[$k] ?? nwlc_prettify($k)) . ': ' . $v;
}

$formTitles = [
  'contact' => 'Contact enquiry', 'matter' => 'Discuss Your Matter enquiry',
  'careers' => 'Careers enquiry', 'connect' => 'Contact enquiry', 'general' => 'Website enquiry',
];
$title = $formTitles[$form] ?? 'Website enquiry';

$bodyText  = "New {$title} from nwlc.in\n" . str_repeat('-', 42) . "\n";
$bodyText .= implode("\n", $lines) . "\n" . str_repeat('-', 42) . "\n";
$bodyText .= 'IP: ' . ($_SERVER['REMOTE_ADDR'] ?? '-') . "\n";
$bodyText .= 'Time: ' . date('Y-m-d H:i:s') . "\n";

$name = trim((string)($data['fullName'] ?? $data['name'] ?? ''));

$mail = new PHPMailer(true);
try {
  $mail->isSMTP();
  $mail->Host       = $SMTP_HOST;
  $mail->SMTPAuth   = true;
  $mail->Username   = $SMTP_USER;
  $mail->Password   = $SMTP_PASS;
  $mail->SMTPSecure = $SMTP_SECURE;   // 'ssl' or 'tls'
  $mail->Port       = $SMTP_PORT;
  $mail->CharSet    = 'UTF-8';

  $mail->setFrom($FROM_EMAIL, $FROM_NAME);
  $mail->addAddress($to);
  $mail->addReplyTo($email, $name !== '' ? $name : $email);

  $mail->Subject = 'NWLC — ' . $title;
  $mail->Body    = $bodyText;

  // Attachments (Discuss Your Matter: <input name="documents[]" ...>)
  if (isset($_FILES['documents']) && is_array($_FILES['documents']['name'])) {
    $f = $_FILES['documents'];
    $n = count($f['name']);
    $total = 0;
    for ($i = 0; $i < $n; $i++) {
      if (($f['error'][$i] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) { continue; }
      $fname = $f['name'][$i];
      $tmp   = $f['tmp_name'][$i];
      $size  = (int)$f['size'][$i];
      $ext   = strtolower(pathinfo($fname, PATHINFO_EXTENSION));
      if (!in_array($ext, $ALLOWED_EXT, true)) { continue; }
      if ($size <= 0 || $size > $MAX_FILE_BYTES) { continue; }
      $total += $size;
      if ($total > $MAX_TOTAL_BYTES) { break; }
      if (is_uploaded_file($tmp)) { $mail->addAttachment($tmp, $fname); }
    }
  }

  $mail->send();
  respond(true);
} catch (Exception $e) {
  error_log('NWLC mail error: ' . $mail->ErrorInfo);
  http_response_code(500);
  respond(false, 'Could not send right now. Please email legal@nwlc.in.');
}