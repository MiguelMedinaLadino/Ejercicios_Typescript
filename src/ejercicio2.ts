class User {
    constructor(public id: string, public name: string, public email: string) {}

    getInfo(): string {
        return `User: ${this.name} (${this.email})`;
    }
}

class Admin extends User {
    constructor(id: string, name: string, email: string) { 
        super(id, name, email)
    }

    manage(): void{
        console.log(`${this.name} is managing the system.`)
    }
}

class Client extends User{
    constructor(id: string, name: string, email: string) {
        super(id, name, email);
    }

    purchase(): void {
        console.log(`${this.name} made a purchase.`);
    }
}

const user = new User("1","Santiago","santiago@gmail.com",);
const admin = new Admin("2", "Daniela", "daniela@gmail.com");
const client = new Client("3", "Pedro", "pedro@gmail.com");

console.log(user.getInfo());
console.log(admin.getInfo());
console.log(client.getInfo());

admin.manage();
client.purchase();