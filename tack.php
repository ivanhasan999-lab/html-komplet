<?php
$name = isset($_POST["name"]) ? $_POST["name"] : "Gäst";
$email = isset($_POST["email"]) ? $_POST["email"] : "";
?>
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Tack – Alan Turing Portfolio</title>
  <meta name="description" content="Tack för ditt meddelande.">
  <link rel="stylesheet" href="css/style.css">
  <script src="js/script.js" defer></script>
</head>
<body>
  <header class="page-header">
    <nav class="site-nav" aria-label="Huvudmeny">
      <a href="index.html" class="site-nav__link">Om mig</a>
      <a href="kompetenser.html" class="site-nav__link">Kompetenser</a>
      <a href="projekt.html" class="site-nav__link">Projekt</a>
      <a href="utbildning.html" class="site-nav__link">Utbildning</a>
      <a href="ai.html" class="site-nav__link">AI &amp; Etik</a>
      <a href="kontakt.html" class="site-nav__link">Kontakt</a>
    </nav>
    <h1 class="page-header__title">Tack för ditt meddelande!</h1>
    <p class="page-header__summary">
      Hej <strong><?php echo htmlspecialchars($name); ?></strong>, vi har tagit emot din förfrågan och återkommer via e-post till <?php echo htmlspecialchars($email); ?> inom kort.
    </p>
  </header>

  <footer class="site-footer">
    <p>&copy; 2026 Alan Turing Portfolio</p>
  </footer>
</body>
</html>