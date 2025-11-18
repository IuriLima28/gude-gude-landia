// sisteminha de FABRICA muito show-----------------------------
let fb_gudes = document.getElementById("fabrica_gudes")
let fb_fama = document.getElementById("fabrica_fama")
let fb_funcionarios = document.getElementById("fabrica_funcionarios")
let fb_territorio = document.getElementById("fabrica_territorio")

let vl_fb_gudes = 0
let vl_fb_fama = 0
let vl_fb_funcionarios = 0
let vl_fb_territorio = 0


// sisteminha de stats muito show-----------------------------
let div_stats = document.getElementById("stats")
let dinheiro = document.getElementById("stat_dinheiro")
let fome = document.getElementById("stat_fome")
let fama = document.getElementById("stat_fama")
let amor = document.getElementById("stat_amor")
let crimes = document.getElementById("stat_crimes")

let poderes = false

let vl_dinheiro = 0
let vl_fome = 0
let vl_fama = 0
let vl_amor = 0
let vl_crimes = 0

function atualizarAtributos() {
    dinheiro.innerText = "Dinheiro: " + vl_dinheiro + "G";
    fome.innerText = "Fome: " + vl_fome;
    fama.innerText = "Fama: " + vl_fama;
    amor.innerText = "Amor: " + vl_amor;
    crimes.innerText = 'Crimes: ' + vl_crimes;
    if(vl_fome == 100){
        morrer()
    }
    fb_gudes = "Gude-pontos: " + vl_fb_gudes
    fb_fama = "Popularidade: " + vl_fb_fama
    fb_funcionarios = "Funcionários: " + vl_fb_funcionarios
    fb_territorio = "Território: " + vl_fb_territorio
    
}

// -------------- morte

let tudo = document.getElementById("tudo")
function morrer(){
    alert("Você morreu.")
    tudo.style.display = 'none'
    tudo.style.backgroundColor = 'black'
}


// -------------------------- fabrica de gudes

function fabricar(){
    var x = input("Quantos gudes gostaria de fabricar? Cada um é 10 dinheiros.")
    var y = dinheiro-x
    if(y < 0){
        alert("Erro! Sem dinheiro o bastante.")
    }
    else{
        dinheiro = dinheiro - x*10
        vl_fb_gudes = x
        atualizarAtributos()
        alert("Gudes fabricados!")
    }
}

function vender(){
    var vendas = Math.floor(Math.random() * vl_fb_gudes) + 1;
    if(vl_fb_fama <= 50){
        alert("Você não é muito famoso, seus gudes não venderam tanto.")
        alert("Você vendeu "+vendas+" gudes!")
        vl_dinheiro = vl_dinheiro + vendas*15
        vl_fb_gudes = 0

    }
    else if(vl_fb_fama >= 51){
        alert("Sua fabrica é famosa! Seus bonecos venderam muito bem.")
        alert("Você vendeu "+vl_fb_gudes+" gudes!")
        vl_dinheiro = vl_dinheiro + vl_fb_gudes * 10
        vl_fb_gudes = 0
    }
}

function comercial(){
    var comercialFenomenal = Math.floor(Math.random() * 100) + 1;

    if(comercialFenomenal < 10){
        alert("Você fez um comercial se cortando, destinado ao publico emo.")
        alert("Foi uma falha total, ninguem gostou.")
        alert("Um de seus funcionarios pegou depressão e se matou.")
        alert("Não é uma fase, mãe!")
        document.getElementById("hamster").src = "gude-faces/emo.jpg"
        vl_fb_fama = vl_fb_fama = - 20
        vl_fb_funcionarios = vl_fb_funcionarios - 1
        vl_fome = vl_fome + 5
        vl_dinheiro = vl_dinheiro - 10
        atualizarAtributos()

    }
    else if(comercialFenomenal >= 11 && comercialFenomenal <= 20){
        alert("Um programa copiando a Ana Maria Braga foi a ar, o show do Gude-Gude.")
        alert("Ninguém assistiu, acharam o mascote Jouro Losé muito chato.")
        alert("Além de que você queimou a comida.")
        alert("Mandou Gude-mal!")
        document.getElementById("hamster").src = "gude-faces/cozinha.jpg"
        vl_fb_fama = vl_fb_fama - 10
        vl_fome = vl_fome + 5
        vl_dinheiro = vl_dinheiro - 5
        atualizarAtributos()

    }
    else if(comercialFenomenal >= 21 && comercialFenomenal <= 30){
        alert("Gude-gude foi em uma entrevista para promover sua fábrica.")
        alert("No meio da entrevista você se exaltou e deu um tiro no Danilo Gentili.")
        alert("Sociedade.")
        vl_fb_fama = vl_fb_fama + 20
        vl_crimes = vl_crimes + 10
        document.getElementById("hamster").src = "gude-faces/coringa.jpg"
        atualizarAtributos()
    }
    else if(comercialFenomenal >= 31 && comercialFenomenal <= 40){
        alert("Você resolveu fingir estar fazendo uma campanha publicitária para gudes com doença terminal.")
        alert("Só tem um problema...")
        alert(". . . você não tem nenhuma doença terminal.")
        alert("Então você fingiu ter!")
        alert("Doaram muito dinheiro! Mas agora todos te odeiam.")
        vl_dinheiro = vl_dinheiro + 100
        vl_fb_fama = vl_fb_fama - 20
        vl_fama = vl_fama - 30
        document.getElementById("hamster").src = "gude-faces/doente.jpg"
        atualizarAtributos()
    }
    else if(comercialFenomenal >= 41 && comercialFenomenal <= 50){
        alert("Você fez videos de maquiagem no tiktok para promover sua fábrica.")
        alert("Infelizmente você é horrivel em maquiagem.")
        alert("Ficou parecendo o papa-figo.")
        vl_dinheiro = vl_dinheiro - 5
        vl_fb_fama = vl_fb_fama + 5

    }

}














// ------------------- Lugares: praça

function banhar() {
    var banharMar = Math.floor(Math.random() * 100) + 1;

    if (banharMar < 10) {
        alert("Você mergulhou com tudo na fonte da praça aliviando seu calor!");
        alert("Quando você menos esperava...");
        document.getElementById("hamster").src = "gude-faces/peixe.jpg";
        alert("Um peixe te engoliu.");
        alert("Você agora é procurado pela policia por ser uma aberração.")

        vl_fama = vl_fama - 100;
        vl_fome = 0;
        vl_crimes = vl_crimes + 70
        atualizarAtributos();
    }
    else if (banharMar >= 11 && banharMar <= 20) {
        alert("Na hora que ia pular você tropeçou e caiu no chão.");
        alert("Você se quebrou todo e riram da sua cara.")
        alert("Gude-Gude se lembrará disso.")
        vl_fama = vl_fama - 50
        vl_fome = vl_fome + 10
        vl_dinheiro = 0
        document.getElementById("hamster").src = "gude-faces/desespero.jpg"
        atualizarAtributos();
    }
    else if (banharMar >= 21 && banharMar <= 30) {
        alert("Enquanto caminhava na direção d afonte você viu alguem familiar.");
        alert("Sua gude-ex.")
        alert("Toda a vontade de nadar sumiu, começou a tocar Pericles no fundo.")
        alert("Você sente gude-saudades.")
        vl_fama = vl_fama - 30
        vl_fome = vl_fome + 20
        vl_amor = vl_amor - 30
        document.getElementById("hamster").src = "gude-faces/sofrendo.jpg"
        atualizarAtributos();
    }
    else if(banharMar >= 31 && banharMar <= 40){
        alert("Assim que pulou pra dentro você sentiu algo tocando seu braço.")
        alert("Tem um toletão flutuando na água.")
        alert("Ele te manchou.")
        alert("Mandou gude-mal!")
        vl_fama = vl_fama - 20
        vl_fome = vl_fome + 5
        document.getElementById("hamster").src = "gude-faces/que.jpg"
        atualizarAtributos();
    }
    else if(banharMar >= 41 && banharMar <= 50){
        alert("Você sem querer pulou na água de boca aberta.")
        alert("Toda a água da fonte foi pra sua boca.")
        alert("Você ficou gude-gordo.")
        alert("Imenso!")
        vl_fama = vl_fama - 40
        vl_fome = vl_fome + 10
        document.getElementById("hamster").src = "gude-faces/gordo.jpg"
        atualizarAtributos();
    }
    else if(banharMar >= 51 && banharMar <= 60){
        alert("Você botou suas boinhas infantis nos braços e deu um mergulhão na água.")
        alert("Espirrou pra todo lado!")
        alert("Enquanto brincava na água, você sentiu algo embaixo do seu pé...")
        alert("Um monte de moedas!")
        alert("Você pegou todas como o mendingo que é.")
        vl_dinheiro = vl_dinheiro + 40
        document.getElementById("hamster").src = "gude-faces/boia.jpg"
        atualizarAtributos();

    }
    else if(banharMar >= 61 && banharMar <= 70){
        alert("Enquanto nadava, cientistas belgas te avisaram que sorrir pro sol por 2 horas seguidas clareava os dentes.")
        alert("Você foi burro de testar.")
        alert("Funcionou!")
        alert("Gatinhas amam gude-sorrisos.")
        vl_dinheiro = vl_dinheiro + 20
        vl_amor = vl_amor + 20
        vl_fama = vl_fama + 20
        document.getElementById("hamster").src = "gude-faces/dente.jpg"
        atualizarAtributos();
    }
    else if(banharMar >= 71 && banharMar <= 80){
        alert("Você botou o biquini mais sensual que tinha e desfilou até a fonte.")
        alert("Todo mundo assobiou, te achando mo gude-gato.")
        alert("Você ficou famoso no tiktok por ser bonito e ganhou dinheiro.")
        alert("Até o presidente republicou o video de você desfilando de sunguinha.")
        vl_dinheiro = vl_dinheiro + 50
        vl_fama = vl_fama + 30
        alert("Uma gude gatinha pediu seu número...")
        vl_amor = vl_amor + 20
        document.getElementById("hamster").src = "gude-faces/bikini.jpg"
        atualizarAtributos();

    }
    else if(banharMar >= 81 && banharMar <= 90){
        alert("Você mergulhou e lindamente saiu da água com seus cabelos ao vento.")
        alert("Você é careca.")
        alert("Sua careca refletiu a luz lindamente, cegando pessoas e permitindo que você roubasse suas carteiras.")
        vl_dinheiro = vl_dinheiro + 150
        vl_crimes = vl_crimes + 20
        document.getElementById("hamster").src = "gude-faces/careca.jpg"

        atualizarAtributos();

    }
    else{
        alert("Você deu um salto mortal carpado e caiu de modo estiloso na fonte.")
        alert("Postaram no tiktok, o Whindersson Nunes reagiu a seu vídeo.")
        alert("Ele fez um video de gude-gude rico vs gude-gude pobre.")
        alert("Agora você é famoso e rico!")
        vl_dinheiro = vl_dinheiro + 100
        vl_fama = vl_fama + 50
        document.getElementById("hamster").src = "gude-faces/feliz.jpg"


    }
}

function parar() {
    var pararVoar = Math.floor(Math.random() * 100) + 1;

    if (pararVoar < 10) {
        alert("Você ficou parado por um tempinho do lado de fora.")
        alert("Bateu um ventinho frio na sua cara.")
        alert("Você ficou gripado.")
        vl_fome += 60
        document.getElementById("hamster").src = "gude-faces/gripe.jpg"
        atualizarAtributos()
    }

    else if (pararVoar >= 11 && pararVoar <= 20) {
        alert("Você ficou parado tanto tempo que quando percebeu já não era gude-gude...")
        alert("ERA UM GUDE-MONSTRO!!!")
        alert("VOCÊ TEM FOME DE SANGUE!!!!")
        vl_fome += 40
        vl_fama -= 30
        vl_crimes += 30
        tudo.style.backgroundColor = 'rgb(179, 80, 80)'
        document.getElementById("hamster").src = "gude-faces/monstro.jpg"
        atualizarAtributos()
        poderes = true
    }

    else if (pararVoar >= 21 && pararVoar <= 30) {
        alert("Você pegou num gude-sono brabo.")
        alert("Quando acordou roubaram sua carteira.")
        vl_dinheiro = 0
        document.getElementById("hamster").src = "gude-faces/mimimimi.jpg"
        atualizarAtributos()
    }

    else if (pararVoar >= 31 && pararVoar <= 40) {
        alert("Você farmou uma baita aura ficando parado sem fazer nada.")
        alert("Moggou os betas.")
        alert("Se tornou um verdadeiro ADM!")
        document.getElementById("hamster").src = "gude-faces/adm.jpg"
        vl_fama = vl_fama + 40
        vl_amor = vl_amor - 30
        vl_fome = vl_fome + 5
        vl_dinheiro = vl_dinheiro + 10
        atualizarAtributos()
    }
    else if(pararVoar >= 41 && pararVoar >= 50){
        alert("Você fez careta e o vento bateu na sua cara.")
        alert("Agora tá assim pra sempre.")
        document.getElementById("hamster").src = "gude-faces/careta.jpg"
        vl_fama = vl_fama - 20
        vl_fome = vl_fome + 5
        atualizarAtributos()


    }
    else if(pararVoar >= 51 && pararVoar <= 60){
        alert("Uma aranha radioativa te mordeu!")
        alert("Você se descobriu...")
        alert("Agora você é o Gude-Aranha!")
        poderes = true
        vl_fama = vl_fama + 30
        vl_fome = 0
        vl_amor = vl_amor + 10
        document.getElementById("hamster").src = "gude-faces/aranha.jpg"
        atualizarAtributos()
    }
    else if(pararVoar >= 61 && pararVoar <= 70){
        alert("Você lentamente construiu musculos de tanto ficar parado.")
        alert("Você descobriu a arte da pu-")
        vl_fama = vl_fama + 10
        vl_fome = vl_fome + 20
        vl_amor = vl_amor + 40
        document.getElementById("hamster").src = "gude-faces/punheta.jpg"
        atualizarAtributos()

    }

}

