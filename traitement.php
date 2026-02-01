<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="assets/css/formulairephp.css">
    <link rel="stylesheet" href="assets/css/styles.css">
    <link rel="shortcut icon" href="assets/img/favicon.png" type="image/x-icon">

    <title>La Pizzeria Du Sud|Résultat</title>
</head>
<body>
<header class="header">
<header class="header" id="header">
        <nav class="nav container">
           <a href="#" class="nav__logo">La Pizzeria Du Sud</a>
           <div class="nav__menu" id="nav-menu">
              <ul class="nav__list">
                 <li class="nav__item">
                    <a href="index.html" class="nav__link ">Accueil</a>
                 </li>
                 <li class="nav__item">
                    <a href="Meilleurespizzas.html" class="nav__link">Meilleures Pizzas</a>
                 </li>
                 <li class="nav__item">
                    <a href="Apropos.html" class="nav__link">A Propos</a>
                 </li>
                 <li class="nav__item">
                    <a href="Lacarte.html" class="nav__link">La Carte</a>
                 </li>
                 <li class="nav__item">
                    <a href="Formulairedecontact.html" class="nav__link active-link">Résultat</a>
                 </li>
              </ul>

              <div class="nav__close" id="nav-close">
                 <i class="ri-close-line"></i>
              </div>


           </div>

           <div class="nav__toggle" id="nav-toggle">
              <i class="ri-menu-line"></i>
           </div>

        </nav>
     </header>
    </header>
    <div class="container">
        <h2 class="section__title">Résultat du formulaire :</h2>
        <div class="form-result">
            <?php
            // Récupération des données du formulaire
            $nom = $_POST['nom'];
            $email = $_POST['email'];
            $message = $_POST['message'];

            // Affichage des données soumises
            echo "<p class='form-result__item'>Nom : $nom </p>";
            echo "<p class='form-result__item'>Email : $email </p>";
            echo "<p class='form-result__item'>Message : $message </p>";
            ?>
        </div>
    </div>
</body>
</html>
