const boton = document.getElementById("boton-saludo");
const titulo = document.querySelector("h1");

boton.addEventListener("click", () => {
  titulo.textContent = "¡Bienvenido a mi CV!";
});