function escaparHTML(valor) { return String(valor).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c])); }

// funcion para obtener los datos del formulario
function obtenerDato(id) {
    return document.getElementById(id).value;
}

function registrarMascota(event) {
    event.preventDefault();

    let nombre = obtenerDato("nombre");
    let especie = obtenerDato("especie");
    let raza = obtenerDato("raza");
    let edad = obtenerDato("edad");
    let peso = obtenerDato("peso");

    let alimentacion = obtenerDato("alimentacion");
    let horarios = obtenerDato("horarios");
    let cuidados = obtenerDato("cuidados");

    let vacunas = obtenerDato("vacunas");
    let enfermedades = obtenerDato("enfermedades");
    let veterinario = obtenerDato("veterinario");
    let contactoVeterinario = obtenerDato("contactoVeterinario");
    let contacto = obtenerDato("contacto");
    let telefonoEmergencia = obtenerDato("telefonoEmergencia");

    let foto = document.getElementById("foto").files[0];
    let imagen = "";

    if (foto) {
        imagen = URL.createObjectURL(foto);
    }

    mostrarFicha(nombre, especie, raza, edad, peso,
        alimentacion, horarios, cuidados, vacunas,
        enfermedades, veterinario, contactoVeterinario, contacto, telefonoEmergencia, imagen);

    limpiarFormulario();
}

// funcion para crear y mostrar la ficha
function mostrarFicha(nombre, especie, raza, edad, peso, alimentacion, horarios,
    cuidados, vacunas, enfermedades, veterinario, contactoVeterinario, contacto, telefonoEmergencia, imagen) {

    let ficha = document.createElement("div");
    ficha.classList.add("ficha");

    ficha.innerHTML =
        (imagen !== "" ? "<img src='" + imagen + "' width='150'>" : "") +
        "<h3>" + escaparHTML(nombre) + "</h3>" +
        "<p><strong>Especie:</strong> " + escaparHTML(especie) + "</p>" +
        "<p><strong>Raza:</strong> " + escaparHTML(raza) + "</p>" +
        "<p><strong>Edad:</strong> " + escaparHTML(edad) + " años</p>" +
        "<p><strong>Peso:</strong> " + escaparHTML(peso) + " kg</p>" +

        "<h4>Alimentación y cuidados</h4>" +
        "<p><strong>Alimentación:</strong> " + escaparHTML(alimentacion) + "</p>" +
        "<p><strong>Horarios:</strong> " + escaparHTML(horarios) + "</p>" +
        "<p><strong>Cuidados:</strong> " + escaparHTML(cuidados) + "</p>" +

        "<h4>Información médica</h4>" +
        "<p><strong>Vacunas:</strong> " + escaparHTML(vacunas) + "</p>" +
        "<p><strong>Enfermedades:</strong> " + escaparHTML(enfermedades) + "</p>" +

        "<h4>Contactos</h4>" +
        "<p><strong>Veterinario:</strong> " + escaparHTML(veterinario) + "</p>" +
        "<p><strong>Contacto del veterinario:</strong> " + escaparHTML(contactoVeterinario) + "</p>" +
        "<p><strong>Contacto de emergencia:</strong> " + escaparHTML(contacto) + "</p>" +
        "<p><strong>Teléfono de emergencia:</strong> " + escaparHTML(telefonoEmergencia) + "</p>";

    document.getElementById("listaMascotas").appendChild(ficha);
}
// funcion para limpiar los campos del formulario
function limpiarFormulario() {
    document.getElementById("formMascota").reset();
}

document.getElementById("formMascota").addEventListener("submit", registrarMascota);