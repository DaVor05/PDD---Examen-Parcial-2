export class ToastMensaje {
    show(mensaje) {
        const container = document.getElementById('message-container');
        const toastId = `toast-${Date.now()}`;
        
        //ESTRUCTURA DE BOOTSTRAP PARA UN TOAST
        const toastHTML = `
            <div id="${toastId}" class="toast align-items-center text-white bg-primary border-0 mb-2" role="alert" aria-live="assertive" aria-atomic="true">
                <div class="d-flex">
                    <div class="toast-body">${mensaje}</div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>`;
            
        container.insertAdjacentHTML('beforeend', toastHTML);
        const element = document.getElementById(toastId);
        const toast = new bootstrap.Toast(element);
        toast.show();
    }
}