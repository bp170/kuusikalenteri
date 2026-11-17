const sisalto = [
  {
    emoji: "🎓",
    otsikko: "Pilko isot tehtävät",
    teksti: "Valitse yksi iso kurssityö ja pilko se kolmeen osaan. Tee ensimmäinen osa tänään."
  },
  {
    emoji: "🍚",
    otsikko: "Riisipuuro",
    teksti: "1 dl puuroriisiä, 4 dl maitoa, 1 dl vettä ja ripaus suolaa. Keitä miedolla lämmöllä noin 40 minuuttia ja sekoita välillä. Kaurajuomalla saat kasvisversion."
  },
  {
    emoji: "🧩",
    otsikko: "Arvoitus",
    teksti: "Mikä menee rikki, kun sen sanoo ääneen? Vastaus: hiljaisuus."
  },
  {
    emoji: "💻",
    otsikko: "Koodarin vitsi",
    teksti: "Miksi ohjelmoija sekoittaa joulun ja halloweenin? Koska Oct 31 on sama kuin Dec 25. Oktaaliluku 31 on kymmenjärjestelmässä 25."
  },
  {
    emoji: "💌",
    otsikko: "Kuulumiset",
    teksti: "Lähetä viesti jollekulle, jonka kanssa et ole puhunut pitkään aikaan."
  },
  {
    emoji: "🇫🇮",
    otsikko: "Itsenäisyyspäivä",
    teksti: "Suomi viettää tänään itsenäisyyspäivää. Perinteen mukaan ikkunaan sytytetään kaksi kynttilää."
  },
  {
    emoji: "🤸",
    otsikko: "Liiku hetki",
    teksti: "Nouse ylös ja venyttele kaksi minuuttia. Kierrä hartioita ja kaulaa."
  },
  {
    emoji: "🎨",
    otsikko: "Piirrä",
    teksti: "Piirrä minuutissa lumiukko, jolla on ammatti. Esimerkiksi kokki, sukeltaja tai data-analyytikko."
  },
  {
    emoji: "🧠",
    otsikko: "Tiesitkö?",
    teksti: "Suomalaisen perinteen mukaan Joulupukki asuu Korvatunturilla."
  },
  {
    emoji: "🍪",
    otsikko: "Piparkakut",
    teksti: "Leivo piparkakkuja tai osta valmiita ja ota ne mukaan kouluun jaettavaksi."
  },
  {
    emoji: "📵",
    otsikko: "Puhelin pois",
    teksti: "Pidä puhelin 30 minuuttia poissa näkyviltä. Lue, kävele tai tee jotain käsilläsi."
  },
  {
    emoji: "🧮",
    otsikko: "Laskutehtävä",
    teksti: "Kuusi maksaa 45 €. Kaupassa on 20 % alennus ja kassalla vielä 10 % alennus. Onko kokonaisalennus 30 %? Ei ole, se on 28 %, koska toinen alennus lasketaan jo alennetusta hinnasta. Loppuhinta on 32,40 €."
  },
  {
    emoji: "🌌",
    otsikko: "Ulos taivaan alle",
    teksti: "Mene ulos pimeän aikaan ja katso taivasta pari minuuttia."
  },
  {
    emoji: "⏱️",
    otsikko: "Pomodoro",
    teksti: "Opiskele 25 minuuttia keskeytyksettä ja pidä sitten 5 minuutin tauko. Toista neljä kertaa."
  },
  {
    emoji: "🎵",
    otsikko: "Soittolista",
    teksti: "Tee kolmen kappaleen soittolista ja jaa se kaverille."
  },
  {
    emoji: "🧦",
    otsikko: "Rauhoitu",
    teksti: "Laita villasukat jalkaan ja juo jotain lämmintä. Se on tämän päivän ainoa tehtävä."
  },
  {
    emoji: "💡",
    otsikko: "Koodihaaste",
    teksti: "Kirjoita selaimen konsoliin: for (let i = 1; i <= 24; i++) { console.log('Luukku ' + i); } Muuta tekstiä ja katso, mitä tapahtuu."
  },
  {
    emoji: "🕯️",
    otsikko: "Hiljainen hetki",
    teksti: "Sytytä kynttilä turvallisesti ja istu viisi minuuttia ilman puhelinta ja tietokonetta."
  },
  {
    emoji: "🥕",
    otsikko: "Jääkaappikeitto",
    teksti: "Keitä jääkaapin vihanneksista keitto. Se vähentää ruokahävikkiä ja säästää rahaa."
  },
  {
    emoji: "🌍",
    otsikko: "Valon juhla",
    teksti: "Vuoden pimeimpänä aikana monissa kulttuureissa juhlitaan valoa kynttilöillä ja lyhdyillä."
  },
  {
    emoji: "💬",
    otsikko: "Kiitos",
    teksti: "Kirjoita lyhyt kiitos opettajalle, ryhmäläiselle tai ystävälle."
  },
  {
    emoji: "😴",
    otsikko: "Nuku",
    teksti: "Nuku tänä yönä riittävästi. Uni auttaa muistamaan ja jaksamaan."
  },
  {
    emoji: "🎲",
    otsikko: "Peli-ilta",
    teksti: "Pelaa kavereiden kanssa lautapeliä, korttipeliä tai tietovisaa."
  },
  {
    emoji: "⭐",
    otsikko: "Hyvää joulua",
    teksti: "Kaikki luukut on avattu. Hyvää joulua ja hyvää uutta vuotta."
  }
];

const puunRivit = [
  [24],
  [7, 14],
  [3, 19, 11],
  [2, 16, 9, 20],
  [5, 12, 1, 17, 8],
  [13, 4, 18, 10, 6, 15]
];

const lahjaNumerot = [21, 22, 23];
const tallennusAvain = "avatutLuukut";

let avatut = [];
let ilmoitusAjastin;
const napit = {};

const tausta = document.getElementById("tausta");

function haeTanaan() {
  const valinta = document.getElementById("testi").value;

  if (valinta !== "oikea") {
    return Number(valinta);
  }

  const nyt = new Date();

  if (nyt.getMonth() === 11) {
    return nyt.getDate();
  }

  return 0;
}

function haeTyyppi(numero) {
  if (numero === 24) {
    return "tahti";
  }

  if (numero >= 21) {
    return "lahja";
  }

  return "pallo";
}

function onAvattu(numero) {
  return avatut.includes(numero);
}

function tallenna() {
  localStorage.setItem(tallennusAvain, avatut.join(","));
}

function lataa() {
  const teksti = localStorage.getItem(tallennusAvain);

  if (teksti === null || teksti === "") {
    return;
  }

  const osat = teksti.split(",");

  for (let i = 0; i < osat.length; i++) {
    avatut.push(Number(osat[i]));
  }
}

function luoNappi(numero) {
  const nappi = document.createElement("button");
  nappi.type = "button";
  nappi.setAttribute("aria-label", "Luukku " + numero);

  nappi.onclick = function () {
    klikkaa(numero);
  };

  napit[numero] = nappi;
  return nappi;
}

function rakennaKuusi() {
  const puu = document.getElementById("puu");

  for (let r = 0; r < puunRivit.length; r++) {
    const rivi = document.createElement("div");
    rivi.className = "rivi";

    for (let i = 0; i < puunRivit[r].length; i++) {
      rivi.appendChild(luoNappi(puunRivit[r][i]));
    }

    puu.appendChild(rivi);
  }

  const lahjat = document.getElementById("lahjat");

  for (let i = 0; i < lahjaNumerot.length; i++) {
    lahjat.appendChild(luoNappi(lahjaNumerot[i]));
  }
}

function paivitaOtsikko(tanaan) {
  let teksti;

  if (tanaan === 0) {
    teksti = "Ensimmäinen luukku aukeaa 1.12.";
  } else if (tanaan >= 24) {
    teksti = "Kaikki luukut voi nyt avata.";
  } else {
    teksti = "Tänään on " + tanaan + ".12. Hehkuva koriste on tämän päivän luukku.";
  }

  document.getElementById("tila").textContent = teksti + " Avattu " + avatut.length + "/24.";
}

function paivita() {
  const tanaan = haeTanaan();

  for (let numero = 1; numero <= 24; numero++) {
    const nappi = napit[numero];
    let luokka = "luukku " + haeTyyppi(numero) + " vari" + (numero % 6);

    if (numero > tanaan) {
      luokka += " lukittu";
    }

    if (onAvattu(numero)) {
      luokka += " avattu";
      nappi.textContent = sisalto[numero - 1].emoji;
    } else {
      nappi.textContent = numero;
    }

    if (numero === tanaan) {
      luokka += " tanaan";
    }

    nappi.className = luokka;
  }

  paivitaOtsikko(tanaan);
}

function naytaIlmoitus(teksti) {
  const ilmoitus = document.getElementById("ilmoitus");
  ilmoitus.textContent = teksti;
  ilmoitus.classList.add("nakyvissa");

  clearTimeout(ilmoitusAjastin);
  ilmoitusAjastin = setTimeout(function () {
    ilmoitus.classList.remove("nakyvissa");
  }, 2500);
}

function ravista(nappi) {
  nappi.classList.add("ravistus");

  setTimeout(function () {
    nappi.classList.remove("ravistus");
  }, 400);
}

function naytaKortti(numero) {
  const luukku = sisalto[numero - 1];

  document.getElementById("kortti-emoji").textContent = luukku.emoji;
  document.getElementById("kortti-numero").textContent = "Luukku " + numero + " / 24";
  document.getElementById("kortti-otsikko").textContent = luukku.otsikko;
  document.getElementById("kortti-teksti").textContent = luukku.teksti;

  tausta.classList.add("nakyvissa");
}

function suljeKortti() {
  tausta.classList.remove("nakyvissa");
}

function klikkaa(numero) {
  const tanaan = haeTanaan();

  if (numero > tanaan) {
    ravista(napit[numero]);
    naytaIlmoitus("Luukku " + numero + " aukeaa " + numero + ".12.");
    return;
  }

  if (!onAvattu(numero)) {
    avatut.push(numero);
    tallenna();
  }

  naytaKortti(numero);
  paivita();
}

function nollaa() {
  avatut = [];
  tallenna();
  paivita();
}

function luoTestivalinta() {
  const valinta = document.getElementById("testi");

  for (let paiva = 1; paiva <= 24; paiva++) {
    const vaihtoehto = document.createElement("option");
    vaihtoehto.value = paiva;
    vaihtoehto.textContent = paiva + ".12.";
    valinta.appendChild(vaihtoehto);
  }

  valinta.onchange = paivita;
}

function luoLumi() {
  const lumi = document.getElementById("lumi");

  for (let i = 0; i < 40; i++) {
    const hiutale = document.createElement("span");
    hiutale.textContent = "❄";
    hiutale.style.left = Math.random() * 100 + "%";
    hiutale.style.fontSize = 8 + Math.random() * 12 + "px";
    hiutale.style.animationDuration = 7 + Math.random() * 9 + "s";
    hiutale.style.animationDelay = "-" + Math.random() * 14 + "s";
    lumi.appendChild(hiutale);
  }
}

document.getElementById("sulje").onclick = suljeKortti;
document.getElementById("nollaa").onclick = nollaa;

tausta.onclick = function (tapahtuma) {
  if (tapahtuma.target === tausta) {
    suljeKortti();
  }
};

document.onkeydown = function (tapahtuma) {
  if (tapahtuma.key === "Escape") {
    suljeKortti();
  }
};

lataa();
rakennaKuusi();
luoTestivalinta();
luoLumi();
paivita();
