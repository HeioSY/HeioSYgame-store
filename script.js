/*popup*/

$(document).ready(function(){
    $('#open').click(function(){
        $('.popup').css('transform', 'translate(-50%, -50%) scale(1)');
    })
})
$(document).ready(function(){
    $('#carpi').click(function(){
        $('.popup').css('transform', 'translate(-50%, -50%) scale(0)');
    })
})

/*game1*/
function game1(){
    var gamename = [
        "Assassin's Creed Mirage",
        "Conter Strike 2",
        "EA SPORTS FC™ 24",
        "Valorant",
        "PUBG: BATTLEGROUNDS",
        "Euro Truck Simulator 2",]
        var gamelink = [
            "ac_mirage.html",
            "cs_2.html",
            "fc_24.html",
            "valorant.html",
            "pubg.html",
            "ets2.html"]


    kutu1 = Math.floor( Math.random()*6);
    document.getElementById("h3").innerHTML = "Şanslı oyunuz: " + gamename[kutu1];
    document.getElementById("kutu1foto").setAttribute("src", "game1/" + kutu1 + ".jpg");
    document.getElementById("game_link").setAttribute("href", gamelink[kutu1]);
}

//Geri Sayım

let day = document.getElementById("day");
let hrs = document.getElementById("hrs");  
let min = document.getElementById("min");
let sec = document.getElementById("sec");
let endDate = '02/10/2024 00:00:00';

let x = setInterval(function(){
    let now = new Date(endDate).getTime();
    let countDown = new Date().getTime();
    let distance = now - countDown;

    let d = Math.floor(distance / (1000 * 60 * 60 * 24));
    let h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    let m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    let s = Math.floor((distance % (1000 * 60)) / (1000));


     
    document.getElementById("day").innerHTML = d ;
    document.getElementById("hrs").innerHTML = h ;
    document.getElementById("min").innerHTML = m ;
    document.getElementById("sec").innerHTML = s ;
})
/*game1*/

let container = document.querySelector(".container_cark");
let btn = document.getElementById("spin");
let number = Math.ceil(Math.random() * 10000);

btn.onclick = function(){
    container.style.transform = "rotate("+ number + "deg)"
    number += Math.ceil(Math.random() * 10000);
}

