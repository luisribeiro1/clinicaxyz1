console.log("Olá mundo")

const nome = "Luis"
const idade = 23
const cidade = "Limeira"

console.log(nome + " tem " + idade + " anos e mora em " + cidade)

// Usando template string
console.log(`${nome} tem ${idade} anos e mora em ${cidade}`)

// Javascript usa camelCase
// PascalCase   MinhaVariavel   C#, Java para nomes de Classes e Métodos
// camelCase    minhaVariavel   Js e outras linguagens. geralmente em variáveis
// kebab-case   minha-variavel  - HTML e CSS
// snake_case   minha_variavel  Python

const listaDeFrutas = ["Laranja","Uva","Limão","Pera","Maça","Goiaba"]
console.log(listaDeFrutas[3])

// percorrer um array
listaDeFrutas.forEach(fruta => {
    console.log(fruta)
})

// Objeto em Javascript
const pessoa = {
    nome: "Luis",
    idade: 17,
    cidade: "São Paulo",
    salario: 3000,
    habilidades: ["HTML", "CSS", "JS", "C#"],
    endereco: {
        rua: "Rua Exemplo",
        numero: 123,
        bairro: "Centro",
        cep: "99999-99"
    }
}
console.log(pessoa.nome)
console.log(pessoa.endereco.rua)
console.log(pessoa.habilidades[2])

// Funções em Javascript
function somar(numero1,numero2){
    // const numero1 = 50
    // const numero2 = 60
    const resultado = numero1 + numero2
    return resultado
}

const multiplicar = function(n1,n2){
    return n1 * n2
}
console.log("O resultado da soma é: " + somar(32,69))
console.log("O resultado da multiplicação é: " + multiplicar(32,69))