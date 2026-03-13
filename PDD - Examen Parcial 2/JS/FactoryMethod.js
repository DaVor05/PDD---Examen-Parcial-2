//PATRON FACTORY METHOD: IMPORTA LAS CLASES CONCRETAS DE MENSAJES
import { ToastMensaje } from './FactoryMethod/ToastMensaje.js';
import { AlertMensaje } from './FactoryMethod/AlertMensaje.js';

//CLASE FACTORY PARA CREAR LOS OBJETOS DE MENSAJES
class MessageFactory {
    getObjectInstance(type) {
        if (type === 'toast') {
            return new ToastMensaje();
        } else if (type === 'alert') {
            return new AlertMensaje();
        }
        return null;
    }
}

const myFactory = new MessageFactory();

//EXPONER LA FUNCIÓN AL OBJETO WINDOW PARA QUE EL HTML PUEDA VERLAS
window.createMessage = function(type) {
    const myMsg = myFactory.getObjectInstance(type);
    if (myMsg) {
        myMsg.show(`Este es un mensaje de tipo ${type}`);
    } else {
        console.error("Tipo de mensaje no reconocido");
    }
};