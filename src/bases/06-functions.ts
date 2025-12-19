function saludar(nombre: string): string {
    return `Hola, ${nombre}`;
}

// Arrow Function Version:
const saludarArrow = (nombre: string): string => {
    return `Hola, ${nombre}`;
};

const mensaje = saludar('Omar');
const mensajeArrow = saludarArrow('Luis Angel');

console.log(mensaje);
console.log(mensajeArrow);

function getUser() {
    return {
        uid: 'ABC123',
        username: 'OmarDev'
    };
}

const getUseArrow = () =>{
    return {
        uid: 'ABC123',
        username: 'OmarDevArrow'
    }
}

const user = getUser();
const userArrow = getUseArrow();
console.log(user);
console.log(userArrow);