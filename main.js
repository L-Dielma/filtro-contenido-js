const filtro = document.getElementById("filtro");
const items = document.querySelectorAll(".item");

function mostrarItems(valor) {
  items.forEach(item => {
    if (valor === "todos" || item.dataset.tipo === valor) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

// estado inicial
mostrarItems("todos");

filtro.addEventListener("change", () => {
  mostrarItems(filtro.value);
});

//Uso una función reutilizable para manejar el filtrado y el evento solo se encarga de dispararla
//Defino un estado inicial para que la UI tenga un comportamiento consistente al cargar