document.addEventListener("DOMContentLoaded", function () {

  // ===== FORMULARIO =====
  const formulario = document.getElementById("formulario");

  if (formulario) {

    formulario.addEventListener("submit", function (e) {

      e.preventDefault();

      const nombre = document.getElementById("nombre").value;
      const correo = document.getElementById("correo").value;
      const mensaje = document.getElementById("mensaje").value;

      if (nombre === "" || correo === "" || mensaje === "") {
        alert("Complete todos los campos");
      } else {
        alert("Mensaje enviado correctamente ✅");
        formulario.reset();
      }

    });

  }

  // ===== MODO OSCURO =====
  const modoOscuro = document.getElementById("modoOscuro");

  if (modoOscuro) {

    modoOscuro.addEventListener("click", () => {
      document.body.classList.toggle("dark");
    });

  }

  // ===== BUSCADOR =====
  const buscar = document.getElementById("buscar");

  if (buscar) {

    buscar.addEventListener("keyup", () => {

      let filtro = buscar.value.toLowerCase();
      let cards = document.querySelectorAll(".card");

      cards.forEach(card => {

        let texto = card.textContent.toLowerCase();

        if (texto.includes(filtro)) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }

      });

    });

  }

  // ===== SLIDER =====
  const slides = document.querySelectorAll(".slide");
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");

  let index = 0;

  if (slides.length > 0) {

    slides[0].classList.add("active");

    function mostrarSlide(i) {

      slides.forEach(slide => slide.classList.remove("active"));

      slides[i].classList.add("active");

    }

    if (next && prev) {

      next.addEventListener("click", () => {

        index++;

        if (index >= slides.length) {
          index = 0;
        }

        mostrarSlide(index);

      });

      prev.addEventListener("click", () => {

        index--;

        if (index < 0) {
          index = slides.length - 1;
        }

        mostrarSlide(index);

      });

    }

    // AUTOMÁTICO
    setInterval(() => {

      index++;

      if (index >= slides.length) {
        index = 0;
      }

      mostrarSlide(index);

    }, 4000);

  }

});