// // Luukkujen sisällöt:
const sisalto = [
  {
    otsikko: "Ensimmäinen tekstiviesti",
    teksti: "Maailman ensimmäinen tekstiviesti (SMS) lähetettiin 3. joulukuuta 1992 Britanniassa, kun insinööri Neil Papworth lähetti tietokoneelta matkapuhelimeen viestin Merry Christmas."
  },
  {
    otsikko: "Riisipuuro ja manteli",
    teksti: "Monessa suomalaiskodissa jouluaatto alkaa riisipuurolla. Perinteen mukaan puuroon piilotettu manteli tuo löytäjälle onnea."
  },
  {
    otsikko: "Rudolf syntyi mainoskampanjasta",
    teksti: "Montgomery Wardin mainostekstittäjä Robert L. May loi Rudolf-poron vuonna 1939. Tavaratalo jakoi hänen tarinavihkoaan lapsiasiakkaille joululahjana."
  },
  {
    otsikko: "Huntley & Palmersin hedelmäkakku",
    teksti: "Tutkijat löysivät vuonna 2017 Robert Falcon Scottin retkikunnan n.1910 jäljiltä 106 vuotta vanhan Huntley & Palmersin hedelmäkakun, joka oli säilynyt pakkasessa lähes koskemattomana."
  },
  {
    otsikko: "Joulupukki on vuohi",
    teksti: "Joulupukki tarkoittaa kirjaimellisesti joulun pukkia: pukki on urospuolinen vuohi. Nuuttipukit kiersivät taloissa Nuutinpäivänä 13. tammikuuta pyytämässä ruokaa ja juomaa; nykyinen lahjoja jakava hahmo yhdistyi myöhemmin Pyhän Nikolauksen perinteeseen."
  },
  {
    otsikko: "Itsenäisyyspäivän kynttilät",
    teksti: "Eduskunta hyväksyi Suomen itsenäisyysjulistuksen 6.12.1917."
  },
  {
    otsikko: "Ensimmäinen joulukortti",
    teksti: "Henry Cole tilasi ensimmäisen kaupallisen joulukortin Lontoossa vuonna 1843. John Callcott Horsleyn kuvittamaa korttia painettiin tuhat kappaletta, ja niitä myytiin shillingillä."
  },
  {
    otsikko: "13 peikkoa",
    teksti: "Islannissa joululahjoja tuo 13 peikkoa: Islantilaisen kansanperinteen Jólasveinar-hahmot saapuvat vuorilta yksi kerrallaan 13 joulua edeltävänä yönä ja jättävät kilteille lapsille lahjan kenkään ja tuhmille lapsille mädän perunan."
  },
  {
    otsikko: "Maailman korkein joulukuusi",
    teksti: "Maailman korkein leikattu joulukuusi oli yli 67-metrinen: Guinnessin ennätysten kirjan mukaan korkein pystytetty luonnonkuusi oli 67,36 metriä korkea douglaskuusi Seattlessa vuonna 1950."
  },
  {
    otsikko: "Joulukuusi Britanniaan",
    teksti: "Kuningatar Charlotten ansioksi luetaan joulukuusen tuominen Britannian hoviin 1700-luvun lopulla. Silloin koristeltiin marjakuusi; nykyinen kuusiperinne yleistyi prinssi Albertin aikana 1840-luvulla."
  },
  {
    otsikko: "Sähkövalot kuuseen",
    teksti: "Edward Johnson sytytti ensimmäiset sähköiset joulukuusen valot New Yorkissa vuonna 1882. Hän oli Thomas Edisonin työtoveri."
  },
  {
    otsikko: "Santa Claus rally",
    teksti: "Santa Claus rallyksi kutsutaan osakemarkkinoiden historiallista taipumusta nousta vuoden viitenä viimeisenä ja uuden vuoden kahtena ensimmäisenä pörssipäivänä. Ilmiö ei toistu varmasti joka vuosi."
  },
  {
    otsikko: "Lucian päivä",
    teksti: "Lucian päivää vietetään 13. joulukuuta. Ruotsista Suomeen levinnyt kynttiläkruunuperinne tunnettiin jo vuonna 1898."
  },
  {
    otsikko: "Punainen joulupukki",
    teksti: "Punapukuinen joulupukki esiintyi jo ennen Coca-Cola-mainoksia. Kuvittaja Haddon Sundblomin vuonna 1931 alkaneet joulupukki-kuvat auttoivat vakiinnuttamaan nykyisen hyväntuulisen hahmon."
  },
  {
    otsikko: "Ensimmäiset lasiset kuusenkoristeet",
    teksti: "Saksalainen lasinpuhaltaja Hans Greiner valmisti ensimmäiset lasiset kuusenkoristeet Lauschan kaupungissa vuonna 1847, koska hänellä ei ollut varaa koristella kuusta aidoilla omenoilla ja pähkinöillä."
  },
  {
    otsikko: "Jingle Bells avaruudessa",
    teksti: "Gemini 6 -aluksen miehistö soitti Jingle Bellsin huuliharpulla ja kulkusilla joulukuussa 1965. NASA kertoo soittimien olleen ensimmäiset avaruudessa soitetut instrumentit."
  },
  {
    otsikko: "Code freeze",
    teksti: "Code freeze on ajanjakso, jolloin ohjelmiston julkaisuhaaraan ei hyväksytä uusia muutoksia. Jotkin tiimit ajoittavat sen joulupyhiin, jotta ylläpidettäviä muutoksia olisi vähemmän."
  },
  {
    otsikko: "Joulurauha 1914",
    teksti: "Ensimmäisen maailmansodan joulurauha 1914: Länsirintamalla saksalaiset ja brittiläiset sotilaat lopettivat taistelut oma-aloitteisesti jouluaattona, lauloivat joululauluja, vaihtoivat lahjoja ja pelasivat jalkapalloa."
  },
  {
    otsikko: "Pähkinänsärkijän ensi-ilta",
    teksti: "Tšaikovskin Pähkinänsärkijä-baletin kantaesitys oli Pietarin Mariinski-teatterissa 18. joulukuuta 1892. Venäjän silloisen juliaanisen kalenterin mukaan päivä oli 6. joulukuuta."
  },
  {
    otsikko: "Joulupukin lentolupa",
    teksti: "Yhdysvaltain kauppaministeriön ilmailuosasto myönsi joulupukille virallisen lentolupakirjan ja ilmailukarttoja joulukuussa 1927."
  },
  {
    otsikko: "Vuoden lyhyin päivä",
    teksti: "Talvipäivänseisaus osuu 21. tai 22. joulukuuta. Suomessa päivä on silloin vuoden lyhyimmillään, ja se alkaa sen jälkeen taas pidentyä."
  },
  {
    otsikko: "Joulupukin posti",
    teksti: "Joulupukin Pääposti toimii Napapiirillä Rovaniemellä. Sinne saapuu kirjeitä joulupukille eri puolilta maailmaa."
  },
  {
    otsikko: "Jouluaaton sauna",
    teksti: "Joulusauna on suomalainen joulun perinne."
  },
  {
    otsikko: "Hyvää joulua",
    teksti: "Turun joulurauhan julistus on radioitu vuodesta 1935. Julistus jäi väliin vuonna 1917 ja 1939. Rauhallista joulua ja hyvää uutta vuotta!"
  }
];
//// Kuusen rivit ylhäältä alas.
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
// Kertoo, onko luukku jo avattu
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
    }

    nappi.textContent = numero;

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
