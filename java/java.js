function enviarFormulario(){

    let nombre = document.getElementById("nombre").value;
    let edad = document.getElementById("edad").value;
    let danza = document.getElementById("danzaFavorita").value;
    let fecha = document.getElementById("ultimaVez").value;
    let cantidad = document.getElementById("cantidadDanzas").value;
    let preferida = document.getElementById("preferida").value;
    let comentario = document.getElementById("comentario").value;

    if(nombre === "" || edad === ""){
        alert("Por favor complete los campos obligatorios.");
        return;
    }

    let entrada = "";

    let opciones = document.getElementsByName("entrada");

    for(let i = 0; i < opciones.length; i++){
        if(opciones[i].checked){
            entrada = opciones[i].value;
        }
    }

    document.getElementById("rNombre").textContent = nombre;
    document.getElementById("rEdad").textContent = edad;
    document.getElementById("rDanza").textContent = danza;
    document.getElementById("rFecha").textContent = fecha;
    document.getElementById("rCantidad").textContent = cantidad;
    document.getElementById("rPreferida").textContent = preferida;
    document.getElementById("rEntrada").textContent = entrada;
    document.getElementById("rComentario").textContent = comentario;

    document.getElementById("resultado").style.display = "block";
}