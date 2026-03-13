//PATRON BUILDER: CLASE CONSTRUCTORA PARA FORMULARIOS DINÁMICOS
class BuilderForm {
    constructor() {
        this.reset();
    }

    reset() {
        this.fields = "";
        return this;
    }

    //MÉTODO GENÉRICO PARA AGREGAR CAMPOS DE TEXTO
    addField(label, placeholder, type = "text") {
        this.fields += `
            <div class="mb-3">
                <label class="form-label fw-bold">${label}</label>
                <input type="${type}" class="form-control" placeholder="${placeholder}">
            </div>`;
        return this;
    }

    //MÉTODO PARA AGREGAR LISTAS DE OPCIONES (RADIO O CHECKBOX)
    addList(label, items) {
        let listHtml = `<label class="form-label fw-bold">${label}</label>`;
        listHtml += '<ul class="list-group mb-3 shadow-sm">';
        items.forEach(item => {
            listHtml += `<li class="list-group-item">${item}</li>`;
        });
        listHtml += '</ul>';
        this.fields += listHtml;
        return this;
    }

    //MÉTODO PARA CONSTRUIR EL FORMULARIO FINAL
    build(title = "Formulario Generado") {
        const finalHtml = `
            <div class="card shadow animate__animated animate__fadeIn">
                <div class="card-body">
                    <h5 class="card-title mb-4 text-primary border-bottom pb-2">${title}</h5>
                    <form>
                        ${this.fields}
                        <button type="button" class="btn btn-dark w-100 mt-2">Enviar Datos</button>
                    </form>
                </div>
            </div>`;
        this.reset();
        return finalHtml;
    }
}

//LÓGICA PARA INTERACTUAR CON EL HTML: ASIGNAR EVENTOS A LOS BOTONES Y RENDERIZAR LOS FORMULARIOS
document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("form-container");
    const builder = new BuilderForm();

    //LÓGICA PARA FORMULARIO A (BÁSICO)
    document.getElementById("btn-form-a")?.addEventListener("click", () => {
        const html = builder
            .addField("Nombre(s)", "Ingresa tu nombre")
            .addField("Apellidos", "Ingresa tus apellidos")
            .addField("Correo Electrónico", "Ingresa tu email")
            .build("Formulario A - Contacto");
        container.innerHTML = html;
    });

    //LÓGICA PARA FORMULARIO B (COMPLETO)
    document.getElementById("btn-form-b")?.addEventListener("click", () => {
        const html = builder
            .addField("Nombre(s)", "Ingresa nombre")
            .addField("Apellidos", "Ingresa apellidos")
            .addField("Teléfono", "Ingresa número")
            .addField("Correo Electrónico", "Ingresa email")
            .addField("Domicilio", "Ingresa Domicilio")
            .addList("Genero", ["Hombre", "Mujer"])
            .build("Formulario B - Registro Completo");
        container.innerHTML = html;
    });

    //LÓGICA PARA BOTÓN REINICIAR
    document.getElementById("btn-reset")?.addEventListener("click", () => {
        container.innerHTML = '<p class="text-center text-muted">Presiona un botón para construir un formulario...</p>';
    });
});