const fs = require("node:fs");
const path = require("node:path");
const arquivo = path.join(__dirname, "materiais.json");

const texto = fs.readFileSync(arquivo, "utf8");
const recuprrados = JSON.parse(texo);
console.log(recuperados[0].nome);
console.log(`quantidade: ${recuperados[0].quantidade}`)

try {
    JSON.parse('[{"id :1 "nome":')
}