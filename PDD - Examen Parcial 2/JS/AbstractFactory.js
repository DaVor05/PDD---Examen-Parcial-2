//PRODUCTOS ABSTRACTOS Y CONCRETOS
class StandardInput {
    constructor(id, label) { this.id = id; this.label = label; }
    render() {
        return `
            <div class="mb-3">
                <label for="${this.id}" class="form-label">${this.label}</label>
                <input id="${this.id}" type="text" class="form-control" placeholder="Escribe aquí...">
            </div>`;
    }
}

//OTRO PRODUCTO ABSTRACTO Y CONCRETO PARA LOS BOTONES
class StandardButton {
    constructor(text) { this.text = text; }
    render() {
        return `<button class="btn btn-primary w-100 mt-3">${this.text}</button>`;
    }
}

//FÁBRICAS CONCRETAS
class NeobrutalismoFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text) { return new StandardButton(text); }
    getStyle() { return '../CSS/Abstract/neobrutalismo.css'; }
}

class GlassmorphismFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text) { return new StandardButton(text); }
    getStyle() { return '../CSS/Abstract/glassmorphism.css'; }
}

class DarktechFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text) { return new StandardButton(text); }
    getStyle() { return '../CSS/Abstract/darktech.css'; }
}

class MinimalistFactory {
    createInput(id, label) { return new StandardInput(id, label); }
    createButton(text) { return new StandardButton(text); }
    getStyle() { return '../CSS/Abstract/minimalista-style.css'; }
}

//LÓGICA DE CONTROL
function renderForm(factory) {
    const container = document.getElementById('dynamic-form');
    const styleTag = document.getElementById('theme-stylesheet');
    
    //CAMBIAR EL CSS DINÁMICAMENTE
    styleTag.href = factory.getStyle();

    //CREAR LOS COMPONENTES USANDO LA FÁBRICA
    const nameInput = factory.createInput('name', 'Nombre completo');
    const emailInput = factory.createInput('email', 'Correo Electrónico');
    const submitBtn = factory.createButton('Enviar Datos');

    container.innerHTML = `
        <h3 class="text-center mb-4">Formulario de Datos</h3>
        ${nameInput.render()}
        ${emailInput.render()}
        ${submitBtn.render()}
    `;
}

//FUNCIONES PARA LOS BOTONES DE SELECCIÓN DE FAMILIA DE DISEÑO
window.changeFamily = function(type) {
    if (type === 'neo') renderForm(new NeobrutalismoFactory());
    if (type === 'glass') renderForm(new GlassmorphismFactory());
    if (type === 'dark') renderForm(new DarktechFactory());
    if (type === 'mini') renderForm(new MinimalistFactory());
};

//RENDERIZAR UNA FAMILIA POR DEFECTO AL CARGAR LA PÁGINA
document.addEventListener('DOMContentLoaded', () => {
    window.changeFamily('mini');
});