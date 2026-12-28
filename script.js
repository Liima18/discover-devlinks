const html = document.documentElement
const botaoTema = document.querySelector("#switch")

botaoTema.addEventListener("click", function () {
  html.classList.toggle("light")
})
