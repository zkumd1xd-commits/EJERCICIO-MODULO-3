let cesta = [];

function mostrarMenu() {
  return prompt(
    "🛒 MENÚ DE COMPRA\n" +
    "1️⃣ AGREGAR un nuevo elemento \n" +
    "2️⃣ MOSTRAR el contenido de la cesta \n" +
    "3️⃣ ELIMINAR un elemento \n" +
    "4️⃣ CALCULAR el total de la compra \n" +
    "5️⃣ RENUNCIAR \n\n" +
    "Elige una opción (1-5):"
  );
}

function agregarElemento() {
  let nombre = prompt("Nombre del producto:");
  let precio = parseFloat(prompt("Precio del producto:"));
  if (!isNaN(precio)) {
    cesta.push({ nombre, precio });
    alert(`"${nombre}" agregado con precio $${precio.toFixed(2)}.`);
  } else {
    alert("❌ Precio inválido.");
  }
}

function mostrarCesta() {
  if (cesta.length === 0) {
    alert(" La cesta está vacía.");
  } else {
    let contenido = " Contenido de la cesta:\n";
    cesta.forEach((item, index) => {
      contenido += `${index + 1}. ${item.nombre} - $${item.precio.toFixed(2)}\n`;
    });
    alert(contenido);
  }
}

function eliminarElemento() {
  mostrarCesta();
  let indice = parseInt(prompt("Número del producto a eliminar:")) - 1;
  if (indice >= 0 && indice < cesta.length) {
    let eliminado = cesta.splice(indice, 1)[0];
    alert(`❌ "${eliminado.nombre}" eliminado de la cesta.`);
  } else {
    alert("Índice inválido.");
  }
}

function calcularTotal() {
  let total = cesta.reduce((sum, item) => sum + item.precio, 0);
  alert(` Total de la compra: $${total.toFixed(2)}`);
}

// Bucle principal
let opcion;
do {
  opcion = mostrarMenu();
  switch (opcion) {
    case "1":
      agregarElemento();
      break;
    case "2":
      mostrarCesta();
      break;
    case "3":
      eliminarElemento();
      break;
    case "4":
      calcularTotal();
      break;
    case "5":
      alert(" Has renunciado. ¡Hasta pronto!");
      break;
    default:
      alert(" Opción inválida. Intenta de nuevo.");
  }
} while (opcion !== "5");