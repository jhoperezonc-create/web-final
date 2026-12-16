$(function () {
  const loginModal = new bootstrap.Modal(document.getElementById('loginModal'));
  const toast = new bootstrap.Toast(document.getElementById('siteToast'), { delay: 2200 });
  let cart = [];

  // Abre la ventana de inicio de sesión.
  $('#loginOpen').on('click', function () { loginModal.show(); });

  // Comprueba las credenciales solicitadas en el examen.
  $('#loginForm').on('submit', function (event) {
    event.preventDefault();
    const user = $('#username').val().trim();
    const pass = $('#password').val();
    if (user === 'admin' && pass === '123456') {
      $('#loginFeedback').removeClass('text-danger').addClass('text-success').text('¡Bienvenido! Has iniciado sesión correctamente.');
      setTimeout(() => loginModal.hide(), 1100);
    } else {
      $('#loginFeedback').removeClass('text-success').addClass('text-danger').text('Usuario o contraseña incorrectos. Inténtalo nuevamente.');
    }
  });

  // Filtra los productos por categoría.
  function filterProducts(category) {
    $('.filter-btn').removeClass('active').filter(`[data-filter="${category}"]`).addClass('active');
    $('.product-col').each(function () {
      const visible = category === 'Todos' || $(this).data('category') === category;
      $(this).stop(true, true).toggle(visible);
    });
  }
  $('.filter-btn').on('click', function () { filterProducts($(this).data('filter')); });
  $('[data-filter-link]').on('click', function () {
    filterProducts($(this).data('filter-link'));
    $('.navbar-collapse').collapse('hide');
  });

  // Agrega productos a la bolsa y actualiza el contador.
  $('.add-cart').on('click', function () {
    const product = { name: $(this).data('name'), price: Number($(this).data('price')) };
    cart.push(product);
    $('#cartCount').text(cart.length);
    $('#cartMessage').text(`${product.name} se agregó a tu bolsa. Total de artículos: ${cart.length}.`);
    $('#toastText').text(`${product.name} agregado a la bolsa.`);
    toast.show();
  });

  $('#cartButton').on('click', function () {
    if (!cart.length) {
      $('#cartMessage').text('Tu bolsa está vacía. Agrega un producto para comenzar.');
      return;
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const names = cart.map(item => item.name).join(', ');
    $('#cartMessage').text(`Tu bolsa: ${names}. Total: S/ ${total.toFixed(2)}.`);
  });

  // Cierra el menú móvil al seleccionar una sección.
  $('.navbar-nav .nav-link').on('click', function () {
    if (window.innerWidth < 992) $('.navbar-collapse').collapse('hide');
  });
});
