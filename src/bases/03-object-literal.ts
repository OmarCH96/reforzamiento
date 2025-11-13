const ironman = {
    firtName: 'Omar',
    lastName: 'Cárcamo',
    age: 29,
    address: {
        street: 'Av. siempre viva',
        city: 'Springfield',
        zip: '12345',   
    }
}

const otroPersonaje = structuredClone(ironman);

otroPersonaje.firtName = 'Peter';
otroPersonaje.address.city = 'Puebla';
otroPersonaje.age = 35;

console.log({ironman, otroPersonaje});