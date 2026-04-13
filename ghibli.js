const contenedorPeliculas = document.getElementById("peliculas");
const contenedorFavoritas = document.getElementById("favoritas");
const buscador = document.getElementById("buscador");

let peliculas = [];
let favoritas = [];

const favoritasGuardadas = localStorage.getItem("favoritas");

if (favoritasGuardadas) {
  favoritas = JSON.parse(favoritasGuardadas);
}

function mostrarFavoritas() {
  contenedorFavoritas.innerHTML = "";

  if (favoritas.length === 0) {
    contenedorFavoritas.innerHTML = "<p>No hay favoritas guardadas</p>";
    return;
  }

  favoritas.forEach((peli) => {
    contenedorFavoritas.innerHTML += `
      <div class="card shadow" style="width: 18rem;">
        <img src="${peli.image}" class="card-img-top">
        <div class="card-body d-flex flex-column">
          <h5>${peli.title}</h5>

          <p>
            Director: ${peli.director}<br>
            Año: ${peli.release_date}<br>
            Puntuación: ${peli.rt_score}
          </p>

          <button class="btn btn-secondary mt-auto"
            onclick="eliminarFavorita('${peli.id}')">
            ❌ Quitar
          </button>
        </div>
      </div>
    `;
  });
}

function guardarFavorita(id) {
  const pelicula = peliculas.find(p => p.id === id);

  const existe = favoritas.some(p => p.id === id);

  if (existe) {
    alert("Ya está en favoritas");
    return;
  }

  favoritas.push(pelicula);
  localStorage.setItem("favoritas", JSON.stringify(favoritas));
  mostrarFavoritas();
}

function eliminarFavorita(id) {
  favoritas = favoritas.filter(p => p.id !== id);
  localStorage.setItem("favoritas", JSON.stringify(favoritas));
  mostrarFavoritas();
}

function crearCard(pelicula) {
  return `
    <div class="card shadow" style="width: 18rem;">
      <img src="${pelicula.image}" class="card-img-top">
      <div class="card-body d-flex flex-column">
        <h5>${pelicula.title}</h5>

        <p>
          Director: ${pelicula.director}<br>
          Año: ${pelicula.release_date}<br>
          Puntuación: ${pelicula.rt_score}
        </p>

        <button class="btn btn-success mt-auto"
          onclick="guardarFavorita('${pelicula.id}')">
          Favorita
        </button>
      </div>
    </div>
  `;
}

function mostrarPeliculas(lista) {
  contenedorPeliculas.innerHTML = "";

  if (lista.length === 0) {
    contenedorPeliculas.innerHTML = "<p>No se encontraron películas</p>";
    return;
  }

  lista.forEach(pelicula => {
    contenedorPeliculas.innerHTML += crearCard(pelicula);
  });
}

fetch("https://ghibliapi.vercel.app/films")
  .then(res => res.json())
  .then(data => {
    peliculas = data;
    mostrarPeliculas(peliculas);
  })
  .catch(error => console.log(error));

buscador.addEventListener("input", (e) => {
  const texto = e.target.value.toLowerCase();

  const filtradas = peliculas.filter(p =>
    p.title.toLowerCase().includes(texto)
  );

  mostrarPeliculas(filtradas);
});
mostrarFavoritas();
