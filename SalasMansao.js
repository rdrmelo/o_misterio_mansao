import { validate } from "bycontract";
import { Sala, Engine } from "./Basicas.js";
import { 
    Lanterna, 
    ChaveDourada, 
    Lupa, 
    Pocao, 
    Cristal, 
    Pergaminho,
    ChaveMestra 
} from "./FerramentasMansao.js";
import { 
    EstanteLivros,
    LivroMisterioso,
    MesaEscritorio,
    Quadro,
    Caldeirao,
    FonteAntiga,
    Telescopio,
    BauTesouro
} from "./ObjetosMansao.js";

export class Entrada extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Entrada", engine);
        
        let lanterna = new Lanterna();
        this.ferramentas.set(lanterna.nome, lanterna);
        
        console.log("🏚️ Bem-vindo à Mansão Abandonada!");
        console.log("Sua missão: Encontrar o lendário Amuleto da Eternidade!");
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        return false;
    }
}

export class Biblioteca extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Biblioteca", engine);
        
        let estante = new EstanteLivros();
        let livro = new LivroMisterioso();
        this.objetos.set(estante.nome, estante);
        this.objetos.set(livro.nome, livro);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let usado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        // Adiciona lupa quando estante é usada
        if (obj instanceof EstanteLivros && usado) {
            let lupa = new Lupa();
            this.ferramentas.set(lupa.nome, lupa);
        }
        
        return usado;
    }
}

export class Escritorio extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Escritorio", engine);
        
        let mesa = new MesaEscritorio();
        let quadro = new Quadro();
        this.objetos.set(mesa.nome, mesa);
        this.objetos.set(quadro.nome, quadro);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let usado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        // Adiciona pergaminho quando mesa é usada
        if (obj instanceof MesaEscritorio && usado) {
            let pergaminho = new Pergaminho();
            this.ferramentas.set(pergaminho.nome, pergaminho);
        }
        
        // Revela sala secreta quando quadro é usado
        if (obj instanceof Quadro && usado) {
            this.engine.revelaSalaSecreta();
        }
        
        return usado;
    }
}

export class SalaSecreta extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Sala_Secreta", engine);
        
        let bau = new BauTesouro();
        this.objetos.set(bau.nome, bau);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let usado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        // Termina o jogo quando baú é aberto
        if (obj instanceof BauTesouro && usado) {
            console.log("🏆 PARABÉNS! Você encontrou o Amuleto da Eternidade!");
            console.log("🎉 Você desvendou todos os mistérios da mansão!");
            this.engine.indicaFimDeJogo();
        }
        
        return usado;
    }
}

export class Laboratorio extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Laboratorio", engine);
        
        let caldeirao = new Caldeirao();
        this.objetos.set(caldeirao.nome, caldeirao);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let usado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        // Adiciona poção quando caldeirão é usado
        if (obj instanceof Caldeirao && usado) {
            let pocao = new Pocao();
            this.ferramentas.set(pocao.nome, pocao);
        }
        
        return usado;
    }
}

export class Jardim extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Jardim", engine);
        
        let fonte = new FonteAntiga();
        this.objetos.set(fonte.nome, fonte);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        let usado = obj.usar(this.engine.mochila.pega(ferramenta));
        
        // Adiciona cristal e chave dourada quando fonte é usada
        if (obj instanceof FonteAntiga && usado) {
            let cristal = new Cristal();
            let chaveDourada = new ChaveDourada();
            this.ferramentas.set(cristal.nome, cristal);
            this.ferramentas.set(chaveDourada.nome, chaveDourada);
        }
        
        return usado;
    }
}

export class Sotao extends Sala {
    constructor(engine) {
        validate(engine, Engine);
        super("Sotao", engine);
        
        let telescopio = new Telescopio();
        this.objetos.set(telescopio.nome, telescopio);
        
        let chaveMestra = new ChaveMestra();
        this.ferramentas.set(chaveMestra.nome, chaveMestra);
    }

    usa(ferramenta, objeto) {
        validate(arguments, ["String", "String"]);
        if (!this.engine.mochila.tem(ferramenta)) {
            return false;
        }
        if (!this.objetos.has(objeto)) {
            return false;
        }
        
        let obj = this.objetos.get(objeto);
        return obj.usar(this.engine.mochila.pega(ferramenta));
    }
}