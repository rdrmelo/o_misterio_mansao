import { validate } from "bycontract";
import { Objeto, Ferramenta } from "./Basicas.js";
import { 
    Lanterna, 
    ChaveDourada, 
    Lupa, 
    Pocao, 
    Cristal, 
    Pergaminho,
    ChaveMestra 
} from "./FerramentasMansao.js";

// Objetos da Biblioteca
export class EstanteLivros extends Objeto {
    constructor() {
        super(
            "estante_livros",
            "Uma estante antiga cheia de livros empoeirados. Algo brilha entre os volumes.",
            "A estante está organizada. Você encontrou uma lupa escondida!"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Lanterna) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class LivroMisterioso extends Objeto {
    constructor() {
        super(
            "livro_misterioso",
            "Um livro com símbolos estranhos na capa. Parece precisar de algo para ser decifrado.",
            "O livro revela: 'A chave dourada está escondida nesta sala!'"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Lupa) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// Objetos do Escritório
export class MesaEscritorio extends Objeto {
    constructor() {
        super(
            "mesa_escritorio",
            "Uma mesa de mogno com gavetas trancadas. Há marcas de uso recente.",
            "A gaveta secreta se abriu! Dentro há um pergaminho antigo."
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof ChaveDourada) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

export class Quadro extends Objeto {
    constructor() {
        super(
            "quadro_familia",
            "Um retrato de família. Os olhos do patriarca parecem seguir você.",
            "O quadro se moveu! Há uma passagem secreta atrás dele!"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Pergaminho) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// Objetos do Laboratório
export class Caldeirao extends Objeto {
    constructor() {
        super(
            "caldeirao",
            "Um caldeirão antigo com resíduos de poções. Ainda fumega levemente.",
            "A poção está pronta! Um líquido dourado borbulha no caldeirão."
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Cristal) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// Objetos do Jardim
export class FonteAntiga extends Objeto {
    constructor() {
        super(
            "fonte_antiga",
            "Uma fonte de pedra com símbolos gravados. A água está cristalina.",
            "A fonte brilha intensamente! Um cristal de energia emerge das águas!"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Pocao) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}

// Objetos do Sótão
export class Telescopio extends Objeto {
    constructor() {
        super(
            "telescopio",
            "Um telescópio antigo apontado para uma janela. Precisa ser ajustado.",
            "Através do telescópio você vê uma constelação que forma uma chave!"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof Lupa) {
            this.acaoOk = true;
            console.log("🔭 Descoberta: A chave dourada está escondida no jardim!");
            return true;
        }
        return false;
    }
}

// Objeto final da Sala Secreta
export class BauTesouro extends Objeto {
    constructor() {
        super(
            "bau_tesouro",
            "Um baú ornamentado com fechaduras mágicas. É o tesouro da mansão!",
            "O baú se abriu! Dentro há o lendário Amuleto da Eternidade! Você venceu!"
        );
    }

    usar(ferramenta) {
        validate(ferramenta, Ferramenta);
        if (ferramenta instanceof ChaveMestra) {
            this.acaoOk = true;
            return true;
        }
        return false;
    }
}