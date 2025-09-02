/*4. Herencia en JavaScript con clases
La herencia permite que una clase extienda otra, heredando sus propiedades y métodos.*/

class Vehicle {
    constructor(brand, model) {
        this.brand = brand;
        this.model = model;
    }
    info() {
        console.log(`Brand: ${this.brand}, Model: ${this.model}`);
    }
}

class Car extends Vehicle {
    constructor(brand, model, year) {
        super(brand, model);  // Llama al constructor de la clase padre
        this.year = year;
    }
    start() {
        console.log(`el ${this.year} ${this.model} se esta iniciando.`);
    }
}

const myCar = new Car("Tesla", "Model 3", 2024);

myCar.info(); // Salida: Marca: Tesla, Modelo: Model 3

myCar.start();  // Salida: El Model 3 2024 está arrancando.


/*5. Encapsulación en clases de JavaScript
La encapsulación en JavaScript se puede lograr mediante campos privados, que se indican con el símbolo #. Estos campos no son accesibles fuera de la clase.*/

class BankAccount {
    #balance;
    constructor(balance) {
        this.#balance = balance;
    }
    deposit(amount) {
        this.#balance += amount;
        console.log(`Depósito exitoso. Nuevo saldo: $${this.#balance}`);
    }
    get balance() {
        return this.#balance;
    }
}
const account = new BankAccount(1000);
account.deposit(500); // Resultado: Depósito exitoso. Nuevo saldo: $150
console.log(account.balance());// Salida: 1500

// console.log(account.#balance); // Error: El campo privado '#balance' debe declararse en una clase contenedora


/*6. Polimorfismo en JavaScript
El polimorfismo permite que objetos de diferentes tipos respondan al mismo método de forma única. En JavaScript, esto suele lograrse mediante la sobreescritura de métodos.*/

class Animal {
    sound() {
        console.log("Algún sonido animal genérico.");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Woof! Woof!");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Meow! Meow!");
    }
}
const myDog = new Dog();

const myCat = new Cat();

myDog.sound();  // Salida: Woof! Woof!

myCat.sound();  // Salida: Meow! Meow!