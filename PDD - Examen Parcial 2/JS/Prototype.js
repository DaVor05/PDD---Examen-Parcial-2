//PATRON PROTOTIPO
class Tarjeta {
    constructor(banco, tipo, titular, numero) {
        this.banco = banco;
        this.tipo = tipo;
        this.titular = titular;
        this.numero = numero;
    }

    //MÉTODO DE CLONACIÓN
    clonar() {
        // Retornamos una nueva instancia con los mismos valores actuales
        return new Tarjeta(this.banco, this.tipo, this.titular, this.numero);
    }

    //MÉTODO PARA RENDERIZAR LA TARJETA EN HTML
    renderHTML() {
        return `
            <div class="card-preview animate__animated animate__slideInRight">
                <div class="d-flex justify-content-between mb-4">
                    <small>${this.banco}</small>
                    <small>${this.tipo}</small>
                </div>
                <h4 class="mb-3">**** **** **** ${this.numero}</h4>
                <p class="mb-0 text-uppercase">${this.titular}</p>
            </div>`;
    }
}


//USO DEL CLIENTE: DEFINIMOS UNA TARJETA "PROTOTIPO" BASE CON DATOS FIJOS
const prototipoBase = new Tarjeta("BANCO CESUN", "VISA PLATINUM", "CLIENTE NUEVO", "0000");

//FUNCION PARA CLONAR LA TARJETA PROTOTIPO Y PERSONALIZARLA CON LOS DATOS DEL USUARIO
window.cloneCard = function() {
    const nameInput = document.getElementById('owner-input');
    const container = document.getElementById('card-container');

    if (nameInput.value.trim() === "") {
        alert("Por favor, ingresa un nombre para el titular.");
        return;
    }

    //CLONACIÓN: EN LUGAR DE CREAR UN OBJETO COMPLEJO DESDE CERO, CLONAMOS EL PROTOTIPO
    const nuevaTarjeta = prototipoBase.clonar();
    
    nuevaTarjeta.titular = nameInput.value;
    nuevaTarjeta.numero = Math.floor(1000 + Math.random() * 9000);

    // SI ES LA PRIMERA TARJETA, LIMPIAMOS EL MENSAJE DE "NO HAY TARJETAS"
    if (container.querySelector('p')) container.innerHTML = "";

    // AGREGAMOS LA TARJETA AL VISUALIZADOR
    container.insertAdjacentHTML('afterbegin', nuevaTarjeta.renderHTML());
    nameInput.value = "";
};

//FUNCION PARA RESETEAR
window.resetApp = function() {
    document.getElementById('card-container').innerHTML = '<p class="text-muted text-center">No hay tarjetas clonadas aún.</p>';
};