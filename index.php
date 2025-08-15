<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Mi Web Informativa</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    
</head>
<body>

<!-- NAVBAR -->
<nav class="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm">
  <div class="container">
    <a class="navbar-brand fw-bold" href="#">Mi Web</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-controls="menu" aria-expanded="false" aria-label="Menú">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="menu">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#">Inicio</a></li>
        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#ayuda-section" id="navbarDropdownAyuda" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Ayuda
            </a>
            <ul class="dropdown-menu" aria-labelledby="navbarDropdownAyuda">
                <li><a class="dropdown-item" href="#iniciar-proyecto">🚀 Iniciar un Proyecto Online</a></li>
                <li><a class="dropdown-item" href="#conseguir-visitas">📈 Cómo conseguir más visitas</a></li>
                <li><a class="dropdown-item" href="#atraer-clientes">🎯 Cómo atraer clientes potenciales</a></li>
                <li><a class="dropdown-item" href="#crear-marca">💎 Crear o potenciar una marca online</a></li>
                <li><a class="dropdown-item" href="#analisis-mercado">📊 Análisis de mercado: tendencias</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#ayuda-section">💡 Cómo podemos ayudarte</a></li>
            </ul>
        </li>
        <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle" href="#servicios-section" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                Servicios
            </a>
            <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                <li><a class="dropdown-item" href="#seo">🔍 Posicionamiento SEO</a></li>
                <li><a class="dropdown-item" href="#web">💻 Diseño WEB WordPress</a></li>
                <li><a class="dropdown-item" href="#consultoria">📊 Consultoría estratégica</a></li>
                <li><hr class="dropdown-divider"></li>
                <li><a class="dropdown-item" href="#servicios-section">📋 Ver todos los servicios</a></li>
            </ul>
        </li>
        <li class="nav-item"><a class="nav-link" href="Pages/Contacto.php">Contactos</a></li>
      </ul>
    </div>
  </div>
</nav>

<!-- HERO -->
<section class="bg-dark text-light text-center p-5">
  <div class="container">
    <h1 class="display-4">Bienvenido a Nuestra Web</h1>
    <p class="lead">Información clara y actualizada a tu alcance</p>
    <a href="#noticias" class="btn btn-warning btn-lg shadow">Ver Noticias</a>
  </div>
</section>


<!-- SECCIÓN QUIÉNES SOMOS -->
<section class="container my-5">
  <div class="row align-items-center">
    <div class="col-md-6">
      <h2>¿Quiénes somos?</h2>
      <p>Somos un equipo dedicado a informar y mantenerte actualizado con las últimas novedades.</p>
    </div>
    <div class="col-md-6">
      <img src="imagenes/quienes-somos-5.jpg" alt="Quiénes somos" class="img-fluid rounded shadow-lg">
    </div>
  </div>
</section>

<!-- SECCIÓN NOTICIAS -->
<section id="noticias" class="bg-light py-5">
  <div class="container">
    <h2 class="text-center mb-4">Últimas Noticias</h2>

    <div id="carouselNoticias" class="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
      <div class="carousel-inner">

        <div class="carousel-item active">
          <img src="imagenes/quienes-somos-5.jpg" class="d-block w-100 rounded shadow-lg" alt="Noticia 1">
          <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h5>Título Noticia 1</h5>
            <p>Descripción breve de la noticia.</p>
          </div>
        </div>

        <div class="carousel-item">
          <img src="imagenes/quienes-somos-5.jpg" class="d-block w-100 rounded shadow-lg" alt="Noticia 2">
          <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h5>Título Noticia 2</h5>
            <p>Otra breve descripción.</p>
          </div>
        </div>

        <div class="carousel-item">
          <img src="imagenes/quienes-somos-5.jpg" class="d-block w-100 rounded shadow-lg" alt="Noticia 3">
          <div class="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-3">
            <h5>Título Noticia 3</h5>
            <p>Más información breve.</p>
          </div>
        </div>

      </div>

      <!-- Controles con iconos personalizados -->
      <button class="carousel-control-prev" type="button" data-bs-target="#carouselNoticias" data-bs-slide="prev" style="background-color: rgba(0,0,0,0.3); border-radius: 50%;">
        <span class="carousel-control-prev-icon"></span>
      </button>
      <button class="carousel-control-next" type="button" data-bs-target="#carouselNoticias" data-bs-slide="next" style="background-color: rgba(0,0,0,0.3); border-radius: 50%;">
        <span class="carousel-control-next-icon"></span>
      </button>
    </div>
  </div>
</section>

<!-- SECCIÓN SERVICIOS -->
<section class="py-5 bg-white">
  <div class="container">
    <h2 class="text-center mb-4">Nuestros Servicios</h2>
    <div class="row g-4 text-center">
      
      <div class="col-md-3">
        <div class="card p-3 shadow">
          <img src="imagenes/quienes-somos-5.jpg" alt="Servicio 1" class="mb-3 img-fluid rounded">
          <h5>Servicio 1</h5>
          <p>Descripción breve.</p>
        </div>
      </div>
      
      <div class="col-md-3">
        <div class="card p-3 shadow">
          <img src="imagenes/quienes-somos-5.jpg" alt="Servicio 2" class="mb-3 img-fluid rounded">
          <h5>Servicio 2</h5>
          <p>Descripción breve.</p>
        </div>
      </div>
      
      <div class="col-md-3">
        <div class="card p-3 shadow">
          <img src="imagenes/quienes-somos-5.jpg" alt="Servicio 3" class="mb-3 img-fluid rounded">
          <h5>Servicio 3</h5>
          <p>Descripción breve.</p>
        </div>
      </div>
      
      <div class="col-md-3">
        <div class="card p-3 shadow">
          <img src="imagenes/quienes-somos-5.jpg" alt="Servicio 4" class="mb-3 img-fluid rounded">
          <h5>Servicio 4</h5>
          <p>Descripción breve.</p>
        </div>
      </div>

    </div>
  </div>
</section>

<!-- SECCIÓN SUSCRIPCIÓN -->
<section class="py-5 text-center" style="background: linear-gradient(135deg, #007bff, #00bcd4); color: white;">
  <div class="container">
    <h2 class="mb-4">📩 Suscríbete a nuestro boletín</h2>
    <p class="lead">Recibe las últimas noticias y novedades directamente en tu correo.</p>
    <form class="row justify-content-center mt-4">
      <div class="col-md-4">
        <input type="email" class="form-control form-control-lg shadow" placeholder="Tu correo electrónico">
      </div>
      <div class="col-md-2 mt-2 mt-md-0">
        <button class="btn btn-warning btn-lg w-100 shadow">Suscribirme</button>
      </div>
    </form>
  </div>
</section>

<!-- SECCIÓN PORTAFOLIO -->
<section class="py-5 bg-light">
  <div class="container">
    <h2 class="text-center mb-4">Nuestro Portafolio</h2>
    <div class="showcase">
      <div class="card"><img src="imagenes/quienes-somos-5.jpg" class="img-fluid" alt="Trabajo 1"></div>
      <div class="card"><img src="imagenes/quienes-somos-5.jpg" class="img-fluid" alt="Trabajo 2"></div>
      <div class="card"><img src="imagenes/quienes-somos-5.jpg" class="img-fluid" alt="Trabajo 3"></div>
      <div class="card"><img src="imagenes/quienes-somos-5.jpg" class="img-fluid" alt="Trabajo 4"></div>
    </div>
  </div>
</section>

<!-- SECCIÓN MARCADORES / LOGOS -->
<section class="section-ambient">
  <div class="showcase">
    <div class="card"><img src="imagenes/quienes-somos-5.jpg" alt="Logo 1"></div>
    <div class="card"><img src="imagenes/quienes-somos-5.jpg" alt="Logo 2"></div>
    <div class="card"><img src="imagenes/quienes-somos-5.jpg" alt="Logo 3"></div>
    <div class="card"><img src="imagenes/quienes-somos-5.jpg" alt="Logo 4"></div>
  </div>
</section>

<!-- FOOTER -->
<footer class="bg-primary text-white text-center p-3 mt-4 shadow-lg">
  &copy; <?php echo date("Y"); ?> Mi Web Informativa
</footer>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
<script src="js/Protect.js"></script>
</body>
</html>
