class Heroi {
    constructor(name, age, type){
        this.name = name;
        this.age = age;
        this.type = type;
    }

    attack() {

        let magic

        if (this.type === "mago"){
            magic = "magia";
        }else if(this.type === "guerreiro"){
            magic = "espada";
        }else if(this.type === "monge"){
            magic = "artes marciais";
        }else if(this.type === "ninja"){
            magic = "shuriken";
        }

        return `O ${this.type} ${this.name} atacou usando ${magic}`
    }

}

function criarHeroi() {
    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const type = document.getElementById("type").value;

const heroi = new Heroi(name, age, type);
const resultado = heroi.attack()

document.getElementById("demo").innerHTML = resultado

}