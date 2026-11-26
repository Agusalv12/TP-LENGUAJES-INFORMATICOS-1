const formContacto = document.querySelector(".formulario-contacto form");
const mensajeFormulario = document.getElementById("mensajeFormulario");



if(formContacto && mensajeFormulario){
    formContacto.addEventListener("submit" , (event) => {
        event.preventDefault();
        const nombre = document.getElementById("nombre").value.trim();
        const email = document.getElementById("email").value.trim();
        const mensaje = document.getElementById("mensaje").value.trim();
        mensajeFormulario.classList.remove("d-none" , "alert-success","alert-danger");

        if(nombre === "" || email === "" || mensaje === ""){
            mensajeFormulario.classList.add("alert-danger");
            mensajeFormulario.textContent = "COMPLETA NOMBRE , CORREO Y MENSAJE ANTES DE ENVIAR.";
            return;
        }else if(!email.includes("@") || email.length < 3){
            mensajeFormulario.classList.add("alert-danger");
            mensajeFormulario.textContent = "Ingresa un correo electronico valido.";
            return;
        }
        mensajeFormulario.classList.add("alert-success");
        mensajeFormulario.textContent = `Consulta recibida , ${nombre}. Nuestra oficina de turismo le respondera a ${email}.`;
        formContacto.reset();
        }); 
    }



const btnProtocolo = document.getElementById("btnProtocolo");
if (btnProtocolo && textoProtocolo) {
    btnProtocolo.addEventListener("click", () => {
        textoProtocolo.classList.toggle("d-none");

        if (textoProtocolo.classList.contains("d-none")) {
            btnProtocolo.textContent = "Ver protocolo de emergencia";
        } else {
            btnProtocolo.textContent = "Ocultar protocolo";
        }
    });
}