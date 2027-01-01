<?php
$name = trim($_POST["name"] ?? "");
$email = trim($_POST["email"] ?? "");
$message = trim($_POST["message"] ?? "");
$recipient = getenv("CONTACT_EMAIL");
$error = "";
$sent = false;

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    $error = "Please use the contact form to send a message.";
} elseif ($name === "" || $message === "" || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $error = "Please enter your name, a valid email address, and a message.";
} elseif ($recipient === false || !filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
    $error = "The contact form is not configured yet. Please try again later.";
} else {
    $subject = "New message from the portfolio contact form";
    $body = "Name: " . $name . "\n";
    $body .= "Email: " . $email . "\n\n";
    $body .= $message;
    $headers = "Reply-To: " . $email;
    $sent = mail($recipient, $subject, $body, $headers);

    if (!$sent) {
        $error = "Your message could not be sent right now. Please try again later.";
    }
}
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Contact message | Mikyas</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <main class="section">
        <div class="container">
            <?php if ($sent): ?>
                <h1>Message sent</h1>
                <p>Thanks for reaching out. I will reply by email.</p>
            <?php else: ?>
                <h1>Message not sent</h1>
                <p><?php echo htmlspecialchars($error, ENT_QUOTES, "UTF-8"); ?></p>
            <?php endif; ?>
            <a class="button button-primary" href="index.html#contact">Return to the contact form</a>
        </div>
    </main>
</body>
</html>
