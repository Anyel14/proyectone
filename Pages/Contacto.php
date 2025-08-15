<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Contacto - Mi Web</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="stylos.css/stylecontacto.css">
</head>
<body>

<!-- SECCIÓN CONTACTO -->
<section id="contacto" class="py-5">
  <div class="container">
    <h2 class="text-center mb-4">📞 Contáctanos</h2>
    <p class="text-center mb-5">Estamos aquí para responder tus preguntas y recibir tus sugerencias.</p>

    <div class="row g-4">
      <div class="col-md-4 text-center">
        <div class="p-4 bg-white text-dark rounded shadow contact-card">
          <h5>📍 Dirección</h5>
          <p>Calle Ejemplo 123, Ciudad, País</p>
        </div>
      </div>
      <div class="col-md-4 text-center">
        <div class="p-4 bg-white text-dark rounded shadow contact-card">
          <h5>📧 Correo</h5>
          <p>contacto@miweb.com</p>
        </div>
      </div>
      <div class="col-md-4 text-center">
        <div class="p-4 bg-white text-dark rounded shadow contact-card">
          <h5>📱 Teléfono</h5>
          <p>+51 987 456 790</p>
        </div>
      </div>
    </div>

    <!-- Formulario -->
    <div class="row mt-5 justify-content-center">
      <div class="col-md-8">
        <form class="p-4 bg-white text-dark rounded shadow contact-form">
          <div class="mb-3">
            <label for="nombre" class="form-label">Nombre</label>
            <input type="text" class="form-control form-control-lg" id="nombre" placeholder="Tu nombre">
          </div>
          <div class="mb-3">
            <label for="correo" class="form-label">Correo electrónico</label>
            <input type="email" class="form-control form-control-lg" id="correo" placeholder="Tu correo">
          </div>
          <div class="mb-3">
            <label for="mensaje" class="form-label">Mensaje</label>
            <textarea id="mensaje" rows="5" class="form-control form-control-lg" placeholder="Escribe tu mensaje"></textarea>
          </div>
          <button class="btn btn-primary btn-lg w-100">Enviar Mensaje</button>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- SECCIÓN ENVÍA TU CV -->
<section class="py-5 join-us">
  <div class="container text-center">
    <h2 class="mb-4">¿Buscas trabajo? ¡Únete a nuestro equipo!</h2>
    <p class="lead mb-4">Envíanos tu CV y forma parte de nuestro proyecto.</p>
    <form class="row justify-content-center">
      <div class="col-md-4 mb-3">
        <input type="text" class="form-control form-control-lg" placeholder="Nombre completo">
      </div>
      <div class="col-md-4 mb-3">
        <input type="email" class="form-control form-control-lg" placeholder="Correo electrónico">
      </div>
      <div class="col-md-6 mb-3">
        <input type="file" class="form-control form-control-lg">
      </div>
      <div class="col-md-2 mb-3">
        <button class="btn btn-primary btn-lg w-100">Enviar CV</button>
      </div>
    </form>
  </div>
</section>


<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js"></script>
</body>
</html>
