export class AlertMensaje {
    show(mensaje) {
        const container = document.getElementById('message-container');
        
        //ESTRUCTURA DE BOOTSTRAP PARA UNA ALERTA
        const alertHTML = `
            <div class="alert alert-warning alert-dismissible fade show mb-2" role="alert">
                <strong>Aviso:</strong> ${mensaje}
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>`;
            
        container.insertAdjacentHTML('beforeend', alertHTML);
    }
}