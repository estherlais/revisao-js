
/*
! Para editarmos o HTML precisamos descobrir as TAGS
! Const - COnstante (Não muda após o valor inicial)
! Poderia ser "let" (Variável normal) mas const é mais seguro para TAGS
*/

const btn1 = document.querySelector ("#btn1");
const btn2 = document.querySelector ("#btn2");
const btn3 = document.querySelector ("#btn3");
const btn4 = document.querySelector ("#btn4");

// & querySelectorAll (seleciona várias TAGS um vetor) e seleciona igual o css
// & .pratos > li (Está selecionando todos os <li> dentro do ul.pratos)
const todosOsPratos = document.querySelectorAll (".pratos > li")
// & const btn2 = document.getElementById ("btn2");

// ? Agora temos o btn2 (A TAG) para controlarmos aqui no JS

function mudarLetra(){
    // ! Pegando a tag (btn2) e mexendo no style (css) e usando Style
    // ! JavaScript DOM
    btn2.getElementsByClassName.fontSize = "22px";
}

function mudarCor(){
    // ? Mudaremos a cor dos itens <li> que estão na váriavel 'todosOsPratos'
    // ? forEach - Para cada (você quer fazer uma coisa com CADA ITEM DO VETOR)
    // ? Ele é um loop que faz algo para cada item do 1* até o último
    // ! (prato) - como chamaremos cada item 'prato'
    // ! ... =>
    todosOsPratos.forEach (prato => {
        prato.style.color = "white"
    })
    todosOsPratos[0].style.color = "yellow"
}

function trocaClasse(){
    // ? Aqui eu estou mexendo na TAG DIRETAMENTE sem colocar em uma variável
    // ! toggle (se tiver a classe TIRA ou se não tiver, ADICIONA)
    document.querySelector("ul.pratos").classList.toggle ("transformando")
}

// & Associando o botão à função

btn2.addEventListener ('click', mudarLetra);

// ? Terceira forma de conectar um TAG a uma função
btn3.addEventListener('click', () => {
    setInterval(trocaClasse, 500)
})