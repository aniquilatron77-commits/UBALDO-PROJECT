function alternarimagen(idContenedor) {
    const contenedor = document.getElementById(idContenedor);
    if (contenedor) {
    contenedor.classList.toggle("mostrar-img");
}
}