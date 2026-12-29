// newsticker, wird beim laden einmal gemischt
var news = [
  "heute wieder spargel",
  "spargel spargel spargel",
  "dank des SPARGELS",
  "Jetzt: jar based legacy spargel",
  "Heute Abend: spargel slushie",
  "on demand: spargel kaffee",
  "spargel? spargel!",
  "darfs noch ein spargel mehr sein?",
  "innerhalb von 3 Tagen verbrauchen",
  "schmeckt besser mit Freund:innen",
  "Skandal: Speisesalz in konserviertem spargel entdeckt",
  "Spargel: Wesen identifiziert sich mit Stangengemüse",
  "Schon gewusst: kirschen rot - spargel tot",
  "das weiße Gold",
  "'Das gesündeste Gemüse überhaupt!' ~ Radio Regenbogen",
  "Asparagus officinalis",
  "Selbsthilfegruppe für Spargarophobie um 18 Uhr",
  "schon von den Römern verehrt: Aphrodisiakum",
  "verträgt sich gut mit hollandaise",
  "ein Leben ohne Spargel ist möglich, aber sinnlos!",
  "Jugendwort des Jahres 1736: Spargel",
  "Jugendwort des Jahres 2027: Spargel",
  "Warum liegt hier eigentlich Spargel rum?",
  "Spargel gegen Schlafprobleme? Neue Studie macht Hoffnung!",
  "Die Erfahrung zeigt: Spargel macht glücklich!",
  "Spargelexport schließt Haushaltslücke",
  "Papst verkündet: 'asparagus sancti!'",
  "Günter Jauch empfiehlt: Spargel slushie!",
  "Ist das ein Spargel oder freust du dich mich zu sehen?",
  "Mit saft? Mit Saft!",
  "Der muss stinken!",
  "Free Spargelstine!",
  "Abgestochen und trotzdem da: Brusler Spargelantifa!",
  "Spargel und Korn bringt uns nach vorn!",
  "Auch die Brigitte empfiehlt Spargel",
  "Hit my spargel one more time",
  "Asparagus as a Service (AaaS) für nur 9,99€!*",
  "*terms and conditions may apply",
  "Wenn Sie einen Spargel essen sind sie in 10 min da!",
  "ETFs waren gestern: Gebrauchtwarenhändler C.L. investiert in Spargel",
  "Um BIP-Beitrag zu würdigen: Neue Bundesfarben sind Weiß-Grün-Schwarz",
  "Neue Gerüchte um Merz' Vermögen: Hat er gespargelt?",
  "Eskaliert der Konflikt? Ist der Anfang oben oder unten?",
  "Spargel ist mein zweiter Vorname",
  "Ist spitz und macht spitz: Spargel erhöht die Potenz",
  "Spargel royale: Wenn sie keinen Kuchen haben sollen sie halt Spargel essen!",
  "Ist unser Geld noch sicher? Die Spargelblase ist geplatzt!",
  "Das 0. Gebot: Du solltst den Spagel ehren",
  "Weihrauch, Myrre und Spargel",
  "Übrigens: Billie Eilish und Bille Spargel sind keine Geschwister",
  "Landwirtschaftsminister entrüstet: 'Einige meiner besten Freunde sind Spargel!'",
  "Ist er auferstanden? Spargel am 3. Tag am Besten.",
  "Neues Heilmittel gegen Welthunger? Könnte Spargel helfen?",
  "Der Spargeltrick: Wie du mit diesem einfachen Mittel reich wirst!",
  "Hat er den langen Lulatsch nicht erkannt? Rentner fällt auf Spargeltrick rein",
  "Schaft oder Knospe: Konflikt eskaliert!",
  "Zwei Enden in Sicht? Der Konflikt wird heißer gekocht als er gegessen wird",
  "Um 16 Jahre vertan? Jahr des Spargels steht bevor!",
  "Polizei konfisziert Milliardenfund: Bruchsaler Polizei gelingt coup",
  "Großes Spargelfest: Die Bruchsaler Polizei lädt zum Benefizessen",
  "Mit Spargel zu mehr Selbstliebe",
  "Niemand hat die Absicht einen Spargel zu pflanzen",
  "Mr. Gorbartschow: Tear down this spargel!",
  "Spargel-Sirup: Könnte dieses Startup aus Bruchsal Einhorn werden?",
  "Ein Schnapper: mit Code 'Spargel15' zum Glück",
  "Neuer Geschmack von Holy: Spargel",
  "Bibelforscher entsetzt: Baum der Erkenntnis trug wohl Spargel statt Äpfel",
  "Heißer Spargel in deiner Nähe...",
  "Wo gestochen wird fällt Spargel!",

];

// spargelsaison: [monat, tag]. der anfang ist nur ungefaehr, haengt vom wetter ab
var SAISON_START = [4, 15];
var SAISON_ENDE = [6, 24]; // johannistag, letzter tag

// billie spargel: frage, dann die antworten
var billie = [
  ["Möchten Sie Spargel?", "Ja", "Auch ja"],
  ["Sie scheinen einen Brief zu schreiben. Möchten Sie stattdessen Spargel?", "Spargel", "Brief über Spargel"],
  ["Sie haben seit 5 Minuten keinen Spargel gegessen. Ist alles in Ordnung?", "Nein"],
  ["Weiß oder grün?", "Weiß", "Grün", "Weiß nicht"],
  ["Soll ich den Spargel schälen?", "Ja", "Später erinnern"],
  ["Hallo! Ich bin Billie Spargel. Kann ich helfen?", "Nein", "Mit Spargel"],
  ["Wussten Sie schon? Spargel.", "OK"],
  ["Möchten Sie Ihren Spargel speichern?", "Speichern", "Aufessen"]
];
var BILLIE_MIN = 0.5, BILLIE_MAX = 2; // minuten zwischen den besuchen
var BILLIE_DA = 12;                 // sekunden bis er wieder geht

// hier neue popups rein
var popups = [
  ["Achtung", "spargel"],
  ["Fehler", "Kein Spargel gefunden. Bitte Spargel einlegen."],
  ["GEWONNEN!!!", "Sie haben 1 Spargel gewonnen"],
  ["spargel.exe", "Möchten Sie wirklich Spargel?"],
  ["michmich der Stunde", "Spargeltee ist fertig"],
  ["Adapter", "Dank des Spargels"],
  ["Achtung", "Spargel selber stechen"]
];
var PAUSE_MIN = 2, PAUSE_MAX = 4; // minuten zwischen den popups
var OFFEN = 12;                   // sekunden bis es von allein zugeht

// zieht wie von einem gemischten kartenstapel: alles kommt einmal dran, bevor sich was wiederholt
function ziehen(liste) {
  if (!liste.stapel || !liste.stapel.length) {
    liste.stapel = liste.slice();
    // die letzte karte nicht gleich nochmal
    if (liste.length > 1) liste.stapel = liste.stapel.filter(function (x) { return x != liste.letzte; });
  }
  liste.letzte = liste.stapel.splice(Math.floor(Math.random() * liste.stapel.length), 1)[0];
  return liste.letzte;
}

function popup() {
  var p = ziehen(popups);
  var d = document.createElement("div");
  d.className = "popup";
  d.innerHTML = "<b><button aria-label='zu'>X</button>" + p[0] + "</b><p>" + p[1] + "</p><center><button>OK</button></center>";
  d.style.left = Math.random() * innerWidth * .75 + "px";
  d.style.top = Math.random() * innerHeight * .7 + "px";
  d.onclick = function (e) { if (e.target.tagName == "BUTTON") d.remove(); };
  document.body.appendChild(d);
  setTimeout(function () { d.remove(); }, OFFEN * 1000);
  naechstes();
}
function naechstes() {
  setTimeout(popup, (PAUSE_MIN + Math.random() * (PAUSE_MAX - PAUSE_MIN)) * 60000);
}

naechstes();

// newsticker: text so oft wiederholen, bis nie eine luecke entsteht
var TEMPO = 0.12; // bildschirmbreiten pro sekunde
for (var i = news.length - 1; i > 0; i--) {
  var j = Math.floor(Math.random() * (i + 1)), x = news[i];
  news[i] = news[j]; news[j] = x;
}
var ticker = document.getElementById("ticker");
var text = news.map(function (n) { return "+++ " + n + " "; }).join("");
function tickerBauen() {
  ticker.innerHTML = "<div><span></span></div>";
  var lauf = ticker.firstChild, teil = lauf.firstChild;
  teil.textContent = text;
  teil.textContent = text.repeat(Math.ceil(innerWidth / teil.offsetWidth));
  lauf.appendChild(teil.cloneNode(true));
  lauf.style.animationDuration = teil.offsetWidth / (innerWidth * TEMPO) + "s";
}
tickerBauen();
addEventListener("resize", tickerBauen);

function billieKommt() {
  var b = document.getElementById("billie"), blase = document.getElementById("blase");
  var f = ziehen(billie);
  blase.textContent = f[0];
  f.slice(1).forEach(function (a) {
    var k = document.createElement("button");
    k.textContent = "● " + a;
    k.onclick = function () { b.className = ""; };
    blase.appendChild(k);
  });
  b.className = "da";
  setTimeout(function () { b.className = ""; billieWartet(); }, BILLIE_DA * 1000);
}
function billieWartet() {
  setTimeout(billieKommt, (BILLIE_MIN + Math.random() * (BILLIE_MAX - BILLIE_MIN)) * 60000);
}
billieWartet();

// michmich der stunde: zeigt die bilder aus dem ordner der reihe nach (nach dateiname), zur vollen stunde
// kommt das naechste, nach dem letzten geht es von vorne los. die liste kommt vom python server
var MICHMICH = "bilder/michmich/";
var michmichGezeigt;
function michmich() {
  fetch(MICHMICH, { cache: "no-store" }).then(function (r) {
    if (!r.ok) throw new Error("ordner fehlt: " + MICHMICH);
    return r.text();
  }).then(function (html) {
    var bilder = Array.from(html.matchAll(/href="([^"\/?]+\.(?:png|jpe?g|gif|webp))"/gi), function (m) { return decodeURIComponent(m[1]); });
    function vergleich(a, b) { return a.localeCompare(b, "de", { numeric: true }); } // 2 kommt vor 10
    bilder.sort(vergleich);
    if (!bilder.length) return;
    // gemerkt wird im browser, damit neu laden nichts weiterschaltet
    var stunde = Math.floor(Date.now() / 3600000);
    var merk = JSON.parse(localStorage.getItem("michmich") || "{}");
    if (merk.stunde != stunde || !bilder.includes(merk.name)) {
      var weiter = merk.name && bilder.find(function (b) { return vergleich(b, merk.name) > 0; });
      merk = { name: weiter || bilder[0], stunde: stunde };
      localStorage.setItem("michmich", JSON.stringify(merk));
    }
    if (merk.name != michmichGezeigt) michmichZeigen(merk.name);
  }).catch(console.error);
}
function michmichZeigen(name) {
  var bild = new Image();
  // erst tauschen, wenn das neue fertig geladen ist
  bild.onload = function () {
    var kasten = document.getElementById("michmich"), alt = kasten.querySelector("img");
    if (alt) alt.remove();
    kasten.prepend(bild);
    michmichGezeigt = name;
  };
  // kaputtes bild: in einer minute kommt das naechste dran
  bild.onerror = function () { localStorage.setItem("michmich", JSON.stringify({ name: name, stunde: 0 })); };
  bild.src = MICHMICH + encodeURIComponent(name) + "?" + Date.now(); // sonst kommt das alte aus dem cache
}
michmich();
setInterval(michmich, 60000); // jede minute schauen, ob eine neue stunde ist

// videos: wenn die datei im ordner videos/ liegt, einfach die in dauerschleife. sonst youtube
var ohneDatei = [];
document.querySelectorAll("#videos > [data-datei]").forEach(function (kasten) {
  var v = document.createElement("video");
  v.muted = v.loop = v.autoplay = v.playsInline = true;
  v.onerror = function () {
    v.remove();
    ohneDatei.push(kasten);
    if (window.YT && YT.Player) return youtube(kasten);
    if (ohneDatei.length > 1) return; // api laedt schon
    var s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.body.appendChild(s);
  };
  v.src = kasten.dataset.datei;
  kasten.appendChild(v);
});
function onYouTubeIframeAPIReady() { ohneDatei.forEach(youtube); }

// youtube zeigt bei jedem start 4 sekunden lang seine knoepfe. deshalb gibt es jedes video doppelt:
// waehrend das eine laeuft, startet das andere unsichtbar und ganz langsam, bis die knoepfe weg sind.
// dann wird umgeschaltet.
var VORLAUF = 6;       // so viele sekunden vor schluss faengt das andere an
var KNOEPFE_WEG = 5000; // millisekunden

function youtube(kasten) {
  var player = [], bereit = 0, dran = -1, naechster = -1, seit = 0;

  function anlaufen(i) {
    naechster = i; seit = 0;
    player[i].seekTo(0, true);
    player[i].setPlaybackRate(0.25);
    player[i].playVideo();
  }
  function umschalten() {
    var alt = dran;
    dran = naechster; naechster = -1;
    player[dran].setPlaybackRate(1);
    player[dran].getIframe().className = "an";
    if (alt >= 0) { player[alt].getIframe().className = ""; player[alt].pauseVideo(); }
  }
  function schauen() {
    if (naechster >= 0) {
      if (!seit && player[naechster].getPlayerState() == 1) seit = Date.now();
    }
    var fertig = seit && Date.now() - seit > KNOEPFE_WEG;
    if (dran < 0) { if (fertig) umschalten(); return; }
    var rest = player[dran].getDuration() - player[dran].getCurrentTime();
    if (naechster < 0 && rest < VORLAUF) anlaufen(1 - dran);
    else if (naechster >= 0 && rest < 0.4 && fertig) umschalten();
    else if (player[dran].getPlayerState() == 0) player[dran].seekTo(0, true); // notfall: internet zu lahm
  }

  [0, 1].forEach(function (i) {
    var platz = document.createElement("div");
    kasten.appendChild(platz);
    player[i] = new YT.Player(platz, {
      videoId: kasten.dataset.video,
      playerVars: { controls: 0, disablekb: 1, fs: 0, playsinline: 1, rel: 0, iv_load_policy: 3 },
      events: { onReady: function () {
        player[i].mute();
        if (++bereit == 2) { anlaufen(0); setInterval(schauen, 50); }
      } }
    });
  });
}

// countdown mit klappanzeige wie am bahnhof
document.getElementById("countdown").innerHTML = "<div class='titel'></div>" +
  [["TAGE", 3], ["STD", 2], ["MIN", 2], ["SEK", 2]].map(function (g) {
    return "<div class='gruppe'>" + "<div class='ziffer'></div>".repeat(g[1]) + "<small>" + g[0] + "</small></div>";
  }).join("");

function klappen(ziffern) {
  document.querySelectorAll("#countdown .ziffer").forEach(function (z, i) {
    var neu = ziffern[i], alt = z.dataset.zeigt;
    if (neu == alt) return;
    z.dataset.zeigt = neu;
    function blatt(klasse, n) { return "<div class='" + klasse + "'><span>" + n + "</span></div>"; }
    z.innerHTML = alt === undefined
      ? blatt("o", neu) + blatt("u", neu)
      : blatt("o", neu) + blatt("u", alt) + blatt("o klapp", alt) + blatt("u klapp", neu);
  });
}
function countdown() {
  var jetzt = new Date(), jahr = jetzt.getFullYear();
  var start = new Date(jahr, SAISON_START[0] - 1, SAISON_START[1]);
  var ende = new Date(jahr, SAISON_ENDE[0] - 1, SAISON_ENDE[1] + 1); // mitternacht nach dem letzten tag
  var saison = jetzt >= start && jetzt < ende;
  if (jetzt >= ende) start = new Date(jahr + 1, SAISON_START[0] - 1, SAISON_START[1]);
  var s = Math.ceil(((saison ? ende : start) - jetzt) / 1000);
  function stellen(n, wieviele) { return String(n).padStart(wieviele, "0"); }
  document.querySelector("#countdown .titel").textContent = saison ? "SPARGEL NOCH" : "SAISONBEGINN IN";
  klappen(stellen(Math.floor(s / 86400), 3) + stellen(Math.floor(s / 3600) % 24, 2) +
    stellen(Math.floor(s / 60) % 60, 2) + stellen(s % 60, 2));
}
countdown();
setInterval(countdown, 1000);
