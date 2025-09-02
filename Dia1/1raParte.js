/*1. Uso de literales de objeto
En JavaScript, puedes crear un objeto utilizando un literal de objeto, que es la forma más sencilla de definir objetos.*/

const car = {
    brand: "Toyota",
    model: "Corolla",
    year: 2020,
    start: function () {
        console.log(`el ${this.model} se esta iniciando.`);
    }
};
car.start(); 

class Car {
    // Función constructora
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
    }
    // Agregar métodos
    start() {
        console.log(`el ${this.model} se esta iniciando.`);
    }
}
// Creando una instancia del objeto Car
const myCar = new Car("Ford", "Mustang", 2023);

myCar.start();