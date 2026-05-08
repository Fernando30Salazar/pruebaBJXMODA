emailjs.init("r7m33IQ-38yOzTwWE");

const formulario = document.querySelector("form");

formulario.addEventListener("submit", function(e){

    e.preventDefault();

    emailjs.send("service_w7gj3hm", "template_davwbae", {

        nombre: document.getElementById("nombre-completo").value,

        apellidoP: document.getElementById("apellido-paterno").value,

        apellidoM: document.getElementById("apellido-materno").value,

        colaborador: document.getElementById("colaborador").value,

        telefono: document.getElementById("telefono").value,

        correo: document.getElementById("correo").value

    })

    .then(() => {

        alert("Formulario enviado correctamente");

        formulario.reset();

    })

    .catch((error) => {

        console.log(error);

        alert("Ocurrió un error");

    });

});