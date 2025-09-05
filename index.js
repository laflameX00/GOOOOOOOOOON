
const mycheckbox = document.getElementById("mycheckbox");
const rice = document.getElementById("rice");
const brown = document.getElementById("brown");
const latina = document.getElementById("latina");
const mysubmit = document.getElementById("mysubmit");
const goonresult = document.getElementById("goonresult");
const badresult = document.getElementById("badresult");

mysubmit.onclick = function () {
    if (mycheckbox.checked) {
        goonresult.textContent = `YAY YOU ARE GOONIN...`
    }
    else {
        goonresult.textContent = `YOU FUKIN CUNT`
    }

    if (rice.checked) {
        badresult.textContent = `YOU CHOSE THE HUZZ OF DRAGON WARRIORS.`
    }
    else if (brown.checked) {
        badresult.textContent = `YOU CHOSE THE HUZZ OF MIGHTY KINGDOMS OF INDIANS.`
    }
    else if (latina.checked) {
        badresult.textContent = `YOU CHOSE THE HUZZ OF MEXICAN CARTELS.`
    }
    else{
                badresult.textContent = `CHOOSE THE BADDIE LIL BRO.`

    }
}
