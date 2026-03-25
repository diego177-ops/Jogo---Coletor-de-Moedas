let jogador = document.getElementById("jogador");
let moeda = document.getElementById("moeda");
let pausado = false;

let inimigo1 = document.getElementById("inimigo1");
let inimigo2 = document.getElementById("inimigo2");
let inimigo3 = document.getElementById("inimigo3");
let inimigo4 = document.getElementById("inimigo4");
let boss = document.getElementById("boss");

let somMoeda = document.getElementById("somMoeda");
let somDano = document.getElementById("somDano");

let todos = [inimigo1, inimigo2, inimigo3, inimigo4, boss];

let pontuacao = 0;
let vida = 3;
let nivel = 1;
let velocidadeInimigo = 3;

let painel = document.getElementById("pontuacao");
let cronometroTela = document.getElementById("cronometro");

let posX = 380;
let posY = 280;
let velocidade = 10;

let tempo = 45;
let intervaloTempo;
let jogoAtivo = false;
let podeTomarDano = true;

let direita = false;
let esquerda = false;
let cima = false;
let baixo = false;

document.addEventListener("keydown", (e) => {
    if(e.key == "d" || e.key == "ArrowRight") direita = true;
    if(e.key == "a" || e.key == "ArrowLeft") esquerda = true;
    if(e.key == "w" || e.key == "ArrowUp") cima = true;
    if(e.key == "s" || e.key == "ArrowDown") baixo = true;
});

document.addEventListener("keyup", (e) => {
    if(e.key == "d" || e.key == "ArrowRight") direita = false;
    if(e.key == "a" || e.key == "ArrowLeft") esquerda = false;
    if(e.key == "w" || e.key == "ArrowUp") cima = false;
    if(e.key == "s" || e.key == "ArrowDown") baixo = false;
});

function iniciarJogo(){
    document.getElementById("menu").style.display = "none";

    document.getElementById("areaJogo").style.display = "block";
    document.getElementById("hud").style.display = "block";

    criarNivel();
    iniciarNivel();
}

function iniciarNivel(){
    tempo = 45;
    jogoAtivo = true;

    clearInterval(intervaloTempo);

    intervaloTempo = setInterval(() => {

        if(!jogoAtivo || pausado) return;

        tempo--;
        cronometroTela.textContent = tempo;

        if(tempo <= 0){
            gameOverTempo();
        }

    }, 1000);
}

function criarNivel(){

    todos.forEach(i => i.style.display = "none");

    if(nivel == 2){
        inimigo1.style.display = "block";
        inimigo1.style.left = "100px";
        inimigo1.style.top = "100px";
    }

    if(nivel == 3){
        inimigo1.style.display = "block";
        inimigo2.style.display = "block";

        inimigo1.style.left = "100px";
        inimigo1.style.top = "100px";

        inimigo2.style.left = "600px";
        inimigo2.style.top = "400px";
    }

    if(nivel == 4){
        inimigo1.style.display = "block";
        inimigo2.style.display = "block";
        inimigo3.style.display = "block";

        inimigo1.style.left = "100px";
        inimigo1.style.top = "100px";

        inimigo2.style.left = "600px";
        inimigo2.style.top = "400px";

        inimigo3.style.left = "300px";
        inimigo3.style.top = "200px";
    }

    if(nivel == 5){
        inimigo1.style.display = "block";
        inimigo2.style.display = "block";
        inimigo3.style.display = "block";
        inimigo4.style.display = "block";
        boss.style.display = "block";

        inimigo1.style.left = "100px";
        inimigo1.style.top = "100px";

        inimigo2.style.left = "600px";
        inimigo2.style.top = "400px";

        inimigo3.style.left = "300px";
        inimigo3.style.top = "200px";

        inimigo4.style.left = "500px";
        inimigo4.style.top = "100px";

        boss.style.left = "450px";
        boss.style.top = "250px";
    }
}

function novaMoeda(){
    moeda.style.left = Math.random() * 760 + "px";
    moeda.style.top = Math.random() * 560 + "px";
}
novaMoeda();

function verificarColisao(){

    let j = jogador.getBoundingClientRect();
    let m = moeda.getBoundingClientRect();

    

    if(
    j.left < m.right &&
    j.right > m.left &&
    j.top < m.bottom &&
    j.bottom > m.top
){
    pontuacao++;
    painel.textContent = pontuacao;

    somMoeda.currentTime = 0;
    somMoeda.play();

    moeda.style.transform = "scale(1.5)";
    setTimeout(() => {
        moeda.style.transform = "scale(1)";
    }, 100);

    novaMoeda();

    if(pontuacao >= 5){
        jogoAtivo = false;
        clearInterval(intervaloTempo);

        document.getElementById("telaNivel").style.display = "flex";
        document.getElementById("textoNivel").textContent =
        "Nível " + nivel + " concluído!";
    }
}

            moeda.style.transform = "scale(1.5)";
        setTimeout(() => {
          moeda.style.transform = "scale(1)";
            }, 100);
}

function moverInimigos(){

    if(!jogoAtivo || pausado) return;

    if(!jogoAtivo) return;

    todos.forEach(i => {

        if(i.style.display == "none") return;

        let x = i.offsetLeft;
        let y = i.offsetTop;

        let vel = (i.id == "boss") ? 2 : 1.5;

        if(x < posX) x += vel;
        if(x > posX) x -= vel;

        if(y < posY) y += vel;
        if(y > posY) y -= vel;

        i.style.left = x + "px";
        i.style.top = y + "px";

        colisao(i);

        if(!jogoAtivo || pausado) return;
    });
}

function loopInimigos(){

    if(jogoAtivo){
        moverInimigos();
    }

    requestAnimationFrame(loopInimigos);
}

loopInimigos();

function colisao(i){

    let j = jogador.getBoundingClientRect();
    let inim = i.getBoundingClientRect();

    if(
        j.left < inim.right &&
        j.right > inim.left &&
        j.top < inim.bottom &&
        j.bottom > inim.top
    ){
        perderVida();
    }
}

function perderVida(){

    if(!podeTomarDano) return;

    podeTomarDano = false;
    vida--;
    somDano.currentTime = 0;
    somDano.play();

    if(vida == 2) vida3.textContent = "🖤";
    if(vida == 1) vida2.textContent = "🖤";

    if(vida <= 0){
        vida1.textContent = "🖤";
        jogoAtivo = false;
        document.getElementById("telaGameOver").style.display = "flex";
    }

    setTimeout(() => podeTomarDano = true, 1000);

    jogador.style.opacity = "0.5";

    setTimeout(() => {
    jogador.style.opacity = "1";
    }, 200);
}

function gameOverTempo(){
    jogoAtivo = false;
    jogoAtivo = false;
    document.getElementById("telaTempo").style.display = "flex";
}

function proximoNivel(){

    nivel++;

    if(nivel > 5){
        alert("Você zerou!");
        location.reload();
        return;
    }

    pontuacao = 0;
    painel.textContent = pontuacao;

    vida = 3;
    vida1.textContent = "❤️";
    vida2.textContent = "❤️";
    vida3.textContent = "❤️";

    posX = 380;
    posY = 280;

    jogador.style.left = posX + "px";
    jogador.style.top = posY + "px";

    document.getElementById("telaNivel").style.display = "none";

    criarNivel();
    iniciarNivel();
}

function moverJogador(){

    if(!jogoAtivo){
        requestAnimationFrame(moverJogador);
        return;
    }

    if(pausado){
        requestAnimationFrame(moverJogador);
        return;
    }

    let vel = velocidade;

    if(direita) posX += vel;
    if(esquerda) posX -= vel;
    if(cima) posY -= vel;
    if(baixo) posY += vel;

    if(posX < 0) posX = 0;
    if(posX > 760) posX = 760;
    if(posY < 0) posY = 0;
    if(posY > 560) posY = 560;

    jogador.style.left = posX + "px";
    jogador.style.top = posY + "px";

    verificarColisao();

    requestAnimationFrame(moverJogador);
}

moverJogador();

document.addEventListener("keydown", (e) => {

    if(e.key.toLowerCase() == "p"){

        // começa o jogo
        if(!jogoAtivo){
            iniciarJogo();
            return;
        }

        pausado = !pausado;

        let tela = document.getElementById("telaPause");

        if(pausado){
            tela.style.display = "flex";
        }else{
            tela.style.display = "none";
        }
    }

});

function reiniciarJogo(){

    nivel = 1;
    pontuacao = 0;
    vida = 3;

    painel.textContent = pontuacao;

    vida1.textContent = "❤️";
    vida2.textContent = "❤️";
    vida3.textContent = "❤️";

    document.getElementById("telaGameOver").style.display = "none";
    document.getElementById("telaTempo").style.display = "none";

    posX = 380;
    posY = 280;

    jogador.style.left = posX + "px";
    jogador.style.top = posY + "px";

    criarNivel();
    iniciarNivel();
}