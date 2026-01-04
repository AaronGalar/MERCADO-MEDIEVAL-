function addToCart(producto) {
    alert(`¡"${producto}" añadido a tu bolsa del mercado!`);
}

function aplicarOferta(idElemento, nuevoPrecio) {
    const el = document.getElementById(idElemento);
    if (el) {
        el.innerHTML = `Precio: <del>Original</del> ¡${nuevoPrecio} monedas de oro! (Oferta Real)`;
        el.style.color = "#3a5f0b";
        el.style.fontWeight = "bold";
    }
}