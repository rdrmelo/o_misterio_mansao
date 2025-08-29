import { JogoMansao } from "./JogoMansao.js";

console.log("🏚️ ===== O MISTÉRIO DA MANSÃO ABANDONADA ===== 🏚️");
console.log("Uma aventura épica te aguarda!");
console.log("Comandos disponíveis:");
console.log("  • pega [item] - Coleta ferramentas");
console.log("  • usa [ferramenta] [objeto] - Interage com objetos");
console.log("  • sai [sala] - Move-se entre salas");
console.log("  • inventario - Mostra itens na mochila");
console.log("  • fim - Encerra o jogo");
console.log("=".repeat(55));
console.log("");

let jogo = new JogoMansao();
jogo.joga();