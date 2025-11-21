"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    constructor(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    getInfo() {
        return `User: ${this.name} (${this.email})`;
    }
}
class Admin extends User {
    constructor(id, name, email) {
        super(id, name, email);
    }
    manage() {
        console.log(`${this.name} is managing the system.`);
    }
}
class Client extends User {
    constructor(id, name, email) {
        super(id, name, email);
    }
    purchase() {
        console.log(`${this.name} made a purchase.`);
    }
}
const user = new User("1", "Santiago", "santiago@gmail.com");
const admin = new Admin("2", "Daniela", "daniela@gmail.com");
const client = new Client("3", "Pedro", "pedro@gmail.com");
console.log(user.getInfo());
console.log(admin.getInfo());
console.log(client.getInfo());
admin.manage();
client.purchase();
