const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

function validarNombre() {
    const nombre = document.getElementById('nombre').value.trim();
    const errorContenedor = document.getElementById('errorNombre');
    
    if (nombre.length >= 3 && regexLetras.test(nombre)) {
        errorContenedor.innerHTML = "";
        return true;
    } else {
        errorContenedor.innerHTML = "El nombre y apellido debe tener al menos 3 caracteres y contener solo letras.";
        return false;
    }
}

function validarDni() {
    const dni = document.getElementById('dni').value.trim();
    const errorContenedor = document.getElementById('errorDni');
    
    if (dni.length === 8 && !isNaN(dni)) {
        errorContenedor.innerHTML = "";
        return true;
    } else {
        errorContenedor.innerHTML = "El DNI debe tener exactamente 8 caracteres numéricos.";
        return false;
    }
}

function validarEdad() {
    const fechaInput = document.getElementById('fechaNacimiento').value;
    const errorContenedor = document.getElementById('errorFecha');
    
    if (!fechaInput) {
        errorContenedor.innerHTML = "Debe ingresar su fecha de nacimiento.";
        return false;
    }

    const fechaNacimiento = new Date(fechaInput);
    const hoy = new Date();
    
    let edad = hoy.getFullYear() - fechaNacimiento.getFullYear();
    const meses = hoy.getMonth() - fechaNacimiento.getMonth();
    
    if (meses < 0 || (meses === 0 && hoy.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    if (edad >= 18) {
        errorContenedor.innerHTML = "";
        return true;
    } else {
        errorContenedor.innerHTML = "El alumno debe ser mayor de 18 años.";
        return false;
    }
}

function procesarFormulario() {
    const mensajeExito = document.getElementById('mensajeExito');

    const esNombreValido = validarNombre();
    const esDniValido = validarDni();
    const esEdadValida = validarEdad();

    if (esNombreValido && esDniValido && esEdadValida) {
        mensaje.innerHTML = "Formulario validado y enviado correctamente";
        mensaje.style.color = "green";
    } else {
        mensaje.innerHTML = "";
    }
}

document.getElementById('btnEnviar').addEventListener('click', procesarFormulario);

function realizarPreguntas() {
    const contenedorRespuestas = document.getElementById('respuestasPreguntas');
    
    const preguntaNacionalidad = prompt("¿Cuál es tu nacionalidad?");
    if (preguntaNacionalidad === null) {
        contenedorRespuestas.innerHTML = "<span class='error'>No respondiste (se canceló la pregunta).</span>";
        return;
    }

    const preguntaConocimientoProgramacion = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    if (preguntaConocimientoProgramacion === null) {
        contenedorRespuestas.innerHTML = "<span class='error'>No respondiste (se canceló la pregunta).</span>";
        return;
    }

    const preguntaCarrera = prompt("¿Por qué elegiste esta carrera?");
    if (preguntaCarrera === null) {
        contenedorRespuestas.innerHTML = "<span class='error'>No respondiste (se canceló la pregunta).</span>";
        return;
    }

    contenedorRespuestas.innerHTML = `
        <strong>Pregunta 1:</strong> ${preguntaNacionalidad} <br>
        <strong>Pregunta 2:</strong> ${preguntaConocimientoProgramacion} <br>
        <strong>Pregunta 3:</strong> ${preguntaCarrera}
    `;
}

document.getElementById('btnPreguntas').addEventListener('click', realizarPreguntas);