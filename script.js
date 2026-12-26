const botao = document.getElementById("Abrir");
const inicio = document.getElementById("inicio");
const tela = document.getElementById("tela")
const ctx = tela.getContext("2d");
const estrelas = [];
let quantidade = 0;
let mostrarCarta = false;
const borda_c = `             ####@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@####
             ####@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@####
            ##########################################################################@@@@@#####
        ################################################################################@@@@########
       #########                                                                    ####@@@@@@@@####
      ##########                                                                    ########@@@@@@@@
####################                 #####                 ####                 ###############@@@@@
#########   ##########              #######              ########              #########   #####@@@@
@@@@####      ####@####            ####@@###            ####@@####            ####@####     ####@@@@
@@@@####       ##########          ####@@##################@@@####         ##########       ####@@@@
@@@@####           ##########      ####@@@################@@@@####      #########           ####@@@@
@@@@####             ####@####     ####@@@@@@@@@@@@@@@@@@@@@@@####     ####@####            ####@@@@
@@@@####              #######      ####@@@@@@@@@@@@@@@@@@@@@@@####      #######             ####@@@@
@@@@####                           ####@@@@@@@@@@@@@@@@@@@@@@@####                          ####@@@@
@@@@####                           ####@@@@@@@@@@@@@@@@@@@@@@@####                          ####@@@@
@@@@####                            #######@@@@@@@@@@@@@@########                            #######
@@@@####                              #######@@@@@@@@@@#######                                  ####
@@@@####                                  ####@@@@@@@@@####
########                                   ###############
######                                       ###########





`
const borda_c2 = `       ########
       ########
       #######
##########
########
#######
####









                                                                                               #####
                                                                                             #######
                                                                                             #######
####                                                                                         #######
#######                                                                                      #######
########                                                                                     #######
########                                                                                    ########
       #######################################################################################
       ######################################################################################
       ######################################################################################`

const hearth = `



                                     #####                 ####
                                    #######              ########
                                   #########            ##########
                               ######################################
                             ########     ################     ########
                            ####@####     ################      ########
                            ####@####       ############        ########
                            ####@####                           ########
                            ####@####                           ########
                            ####@####                           ########
                            ####@####                           ########
                            ####@####                           ########
                             ########                          ########
                                ##########                 ##########
                                   ########              ########
                                    ########            ########
                                      ########################
                                          ################
                                          ################
                                            ############



`

const layer4_c = `


                 @@@@@@@@@@@@@@@@             @@@@@@@@             @@@@@@@@@@@@@@@@
               @@@@@@@@@@@@@@@@@@@@         @@@@@@@@@@@@@        @@@@@@@@@@@@@@@@@@@@
               @@@@@@@@@@@@@@@@@@@@         @@@@@@@@@@@@@        @@@@@@@@@@@@@@@@@@@@@
                  @@@@@@@@@@@@@@                                    @@@@@@@@@@@@@@
        @@@@@@       @@@@@@@@@                                         @@@@@@@@@      @@@@@@
        @@@@@@@       @@@@@@@                                           @@@@@@@       @@@@@@@
        @@@@@@@@@     @@@@@                                               @@@@@       @@@@@
        @@@@@@@@@@@@@                                                          @@@@@@@
        @@@@@@@@@@@@@                                                          @@@@@@@
         @@@@@@@@@@@@@@                                                      @@@@@@@@@
            @@@@@@@@@@@@@@@                                               @@@@@@@@@@@@
              @@@@@@@@@@@@@@@                                           @@@@@@@@@@@@@@
                @@@@@@@@@@@@@                                           @@@@@@@@@@@@@
                             @@@@                                  @@@@
                             @@@@@@                              @@@@@@
                             @@@@@@                              @@@@@@





`

const layer5_c = `









                                                                                        @@@
                                                                                      @@@@@@@
                                                                                      @@@@@@@
          @@                                                                          @@@@@@@
        @@@@@@                                                                        @@@@@@@
        @@@@@@@                                                                      @@@@@@@@
        @@@@@@@@@@@@@@@@@                                                  @@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@                                            @@@@@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@@                                          @@@@@@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@@@@@                                     @@@@@@@@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                 @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
        @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@
          @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@                   @@@@@@@@@@@@@@@@@@@@@@@@@@@@@@@`

const QAC1 = ``
tela.width = window.innerWidth;
tela.height = window.innerHeight;
let x = (tela.width - 550) / 2;
let y = (tela.height - 260) / 2;
const yoriginal = y;


function desenharBorda() {
    ctx.font = "10px monospace";
    ctx.fillStyle = "#ffb8f0";

    const linhas = borda_c.split("\n");
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 20;

    quantidade += 0.2;

    for (let i = 0; i < linhas.length && i < quantidade; i++) {
        ctx.fillText(linhas[i], x, y + i * 10);
    }
    ctx.shadowBlur = 0;
    
}

function desenharBorda2() {
    ctx.font = "10px monospace";
    ctx.fillStyle = "#a34b85";

    const linhas = borda_c2.split("\n");
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;

    quantidade += 0.2;

    for (let i = 0; i < linhas.length && i < quantidade; i++) {
        ctx.fillText(linhas[i], x, y + i * 10);
    }
    ctx.shadowBlur = 0;
}

function dhearth() {
    ctx.font = "10px monospace";
    ctx.fillStyle = "#ff4595";

    const linhas = hearth.split("\n");
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;

    quantidade += 0.2;

    for (let i = 0; i < linhas.length && i < quantidade; i++) {
        ctx.fillText(linhas[i], x, y + i * 10);
    }
    ctx.shadowBlur = 0;
}

function layer_c() {
    ctx.font = "10px monospace";
    ctx.fillStyle = "#ffffff";

    const linhas = layer4_c.split("\n");
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;

    quantidade += 0.2;

    for (let i = 0; i < linhas.length && i < quantidade; i++) {
        ctx.fillText(linhas[i], x, y + i * 10);
    }
    ctx.shadowBlur = 0;
}

function dlayer5_c() {
    ctx.font = "10px monospace";
    ctx.fillStyle = "#ffddfa";

    const linhas = layer5_c.split("\n");
    ctx.shadowColor = ctx.fillStyle;
    ctx.shadowBlur = 10;

    quantidade += 0.2;

    for (let i = 0; i < linhas.length && i < quantidade; i++) {
        ctx.fillText(linhas[i], x, y + i * 10);
    }
    ctx.shadowBlur = 0;
}

for (let i = 0; i < 300; i++) {
        estrelas.push({
            x: Math.random() * tela.width,
            y: Math.random() * tela.height,
            tam: Math.random() * 15,
            fase: Math.random() * 6.28,
            velocidade: Math.random() * 2 + 0.5
        });
}

function desenharEstrelas(tempo) {
    for (const estrela of estrelas) {

        ctx.font = `${estrela.tam}px monospace`;

        ctx.fillStyle = "white";

        ctx.globalAlpha = (
            Math.sin(tempo * estrela.velocidade + estrela.fase) + 1
        ) / 2;

        ctx.fillText("+", estrela.x, estrela.y);
    }

    ctx.globalAlpha = 1;
}

function animar(tempo) {

    ctx.clearRect(0, 0, tela.width, tela.height);

    desenharEstrelas(tempo / 1000);
    y = yoriginal + Math.sin(tempo / 1000 * 2) * 15;
    
    if (mostrarCarta) {
        desenharBorda2();
        layer_c();
        dlayer5_c();
        
        desenharBorda();
        dhearth();
    }

    requestAnimationFrame(animar);
}

botao.addEventListener("click", function() {
    console.log("aberto!!")
    inicio.style.display = "none";
    tela.style.display = "block"

    requestAnimationFrame(animar);
    setTimeout(() => {
        mostrarCarta = true;
    }, 3000);
    
});

