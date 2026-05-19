//DOM - MODELO DE OBJETOS DEL DOCUMENTO

document.getElementById('toggleInfo').addEventListener('click', function(){
    const infoSection = document.querySelector('.info');

    if(infoSection.classList.contains('oculto')){
        infoSection.classList.remove('oculto');
        this.textContent = 'Ocultar Información Personal';
    } else {
        infoSection.classList.add('oculto')
        this.textContent = "Mostrar Información Personal"
    }
});

  const selectorArchivo = document.getElementById('selectorArchivo');
    const vistaPrevia = document.getElementById('vistaPrevia');

    // Detecta cuando seleccionas una foto nueva
    selectorArchivo.addEventListener('change', function(evento) {
        const archivo = evento.target.files[0]; // Captura la imagen
        
        if (archivo) {
            const lector = new FileReader(); // Lector de archivos nativo
            
            lector.onload = function(e) {
                vistaPrevia.src = e.target.result; // Muestra la foto en pantalla
            }
            
            lector.readAsDataURL(archivo); // Convierte la imagen a formato visible
        }
    });
