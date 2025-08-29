import {Engine} from "./Basicas.js"
import { 
    Entrada, 
    Biblioteca, 
    Escritorio, 
    SalaSecreta, 
    Laboratorio, 
    Jardim,
    Sotao 
} from "./SalasMansao.js";

export class JogoMansao extends Engine{
    constructor(){
        super();
    }

    criaCenario(){
        // Define as 7 salas da mansão
        let entrada = new Entrada(this);
        let biblioteca = new Biblioteca(this);
        let escritorio = new Escritorio(this);
        let salaSecreta = new SalaSecreta(this);
        let laboratorio = new Laboratorio(this);
        let jardim = new Jardim(this);
        let sotao = new Sotao(this);

        // Conecta as salas conforme mapa original
        entrada.portas.set(biblioteca.nome, biblioteca);
        entrada.portas.set(jardim.nome, jardim);
        
        biblioteca.portas.set(entrada.nome, entrada);
        biblioteca.portas.set(escritorio.nome, escritorio);
        
        escritorio.portas.set(biblioteca.nome, biblioteca);
        escritorio.portas.set(sotao.nome, sotao);
        // Sala secreta só é acessível após resolver puzzle
        
        jardim.portas.set(entrada.nome, entrada);
        jardim.portas.set(laboratorio.nome, laboratorio);
        
        laboratorio.portas.set(jardim.nome, jardim);
        
        sotao.portas.set(escritorio.nome, escritorio);

        // Define a sala inicial
        this.salaCorrente = entrada;
    }

    // Método especial para revelar sala secreta
    revelaSalaSecreta() {
        let escritorio = this.encontraSala("Escritorio");
        let salaSecreta = this.encontraSala("Sala_Secreta");
        
        if (escritorio && salaSecreta) {
            escritorio.portas.set(salaSecreta.nome, salaSecreta);
            salaSecreta.portas.set(escritorio.nome, escritorio);
            console.log("🔓 Uma passagem secreta se abriu no escritório!");
        }
    }

    encontraSala(nome) {
        // Método auxiliar para encontrar salas
        const salas = [this.salaCorrente];
        const visitadas = new Set();
        
        while (salas.length > 0) {
            const sala = salas.pop();
            if (visitadas.has(sala.nome)) continue;
            visitadas.add(sala.nome);
            
            if (sala.nome === nome) return sala;
            
            for (let [_, salaConectada] of sala.portas) {
                if (!visitadas.has(salaConectada.nome)) {
                    salas.push(salaConectada);
                }
            }
        }
        return null;
    }
}