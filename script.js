function mostrar(id) {
    document.querySelectorAll(".seccion").forEach(sec => {
        sec.classList.remove("activa");
    });

    document.getElementById(id).classList.add("activa");
}

function setRespuesta(valor) {
    document.getElementById("respuesta").value = valor;
}
