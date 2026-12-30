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
  "Gerüchte um Bundespräsidentenwahl: Wird es dieser Spargel?",
  "'Wir schaffen das!' ~ Angela Merkel am Spargelbuffet",
  "'Doppelwumms!' - Olaf Scholz kann sich nicht zwischen Spargeltypen entscheiden",
  "'Dornige chancen' - Christian Lindner spricht über seine Spargelabenteuer",

    // Politik & Geschichte
  "Ich bin ein Spargel! ~ JFK",
  "'Das ist nach meiner Kenntnis... sofort, unverzüglich' - Schabowski auf die Frage, wann es Spargel gibt",
  "Wir sind das Gemüse!",
  "Veni, vidi, Spargel",
  "Ich denke, also bin ich Spargel",
  "Spargelbremse gelockert: Bundestag beschließt Sondervermögen Hollandaise",
  "Koalition zerbrochen: Grün und Weiß konnten sich nicht einigen",
  "Bruchsal erklärt Unabhängigkeit: Spargel wird Landeswährung",

  // Eilmeldungen
  "+++ EILMELDUNG: Spargel +++",
  "Mann schält Spargel von unten nach oben: Nachbarn fassungslos",
  "Schwetzingen behauptet, Spargelhauptstadt zu sein: Bruchsal bestellt Botschafter ein",
  "Studie: 9 von 10 Spargeln empfehlen Spargel",
  "Stiftung Warentest: Spargel (1,0), alles andere (mangelhaft)",

  // Tech
  "Have you tried turning the Spargel off and on again?",
  "Error 418: I'm a Spargel",
  "sudo apt install spargel",
  "Works on my Spargel",
  "Bitte wählen Sie alle Bilder mit Spargel aus",
  "Ihr Spargel läuft in 3 Tagen ab. Jetzt verlängern!",

  // Popkultur
  "Möge der Spargel mit dir sein",
  "Luke, ich bin dein Spargel",
  "Ein Spargel, sie zu knechten",
  "Spargel oder nicht Spargel, das ist nicht die Frage",
  "Never gonna spargel you not up",

  // Sprichwörter & Werbung
  "Wer anderen eine Grube gräbt, findet Spargel",
  "Lieber den Spargel in der Hand als die Hollandaise auf dem Dach",
  "Morgenstund hat Spargel im Mund",
  "Es ist noch kein Spargel vom Himmel gefallen",
  "Spargel. Weil ich es mir wert bin.",
  "Spargel verleiht Flüüüügel",
  "Single, weiß, 22cm, suche heiße Soße",
  "'Ich kann mich nicht erinnern' - Olaf Scholz über sein Spargexzess von gestern",
  "Boris Pistorius verlangt Spargelpflicht für alle jungen Männer",
  "was sich neckt, das spargelt sich",
  "spargel aller Länder vereinigt euch!",
  "Billie Spargel: Kein Spargel für Faschisten!",
  "Beziehungsprobleme? Experten empfehlen Spargeltherapie",
  "Ratgeber: Auch Hunde dürfen Spargel essen!",
  "Sport: 1. FC Spargel gewinnt gegen 2. FC Sellerie",
  "Die geheime Zutat: Spargel",
  "Und Billie sprach: Das ist mein Leib!",
  "Jeden Anfang wohnt ein Spargel inne",
  "1 Ei, 4 Zigaretten, 1 Ibuprofen, dazu ein Rosinenbrötchen mit Leberwurst und dann kommt Spargel ins Spiel.",
  "Und was haben Sie da im Stutzen drin? Spargel. Bidde? Spargel!"

];

// spargelsaison: [monat, tag]. der anfang ist nur ungefaehr, haengt vom wetter ab
var SAISON_START = [4, 15];
var SAISON_ENDE = [6, 24]; // johannistag, letzter tag

// billie spargel: frage, dann die antworten
var billie = [
  ["Möchten Sie Spargel?", "Ja", "Auch ja"],
  ["Sie scheinen einen Brief zu schreiben. Möchten Sie stattdessen Spargel?", "Spargel", "Brief über Spargel"],
  ["Sie haben seit 5 Minuten keinen Spargel gegessen. Ist alles in Ordnung?", "Nein", "Spargel"],
  ["Weiß oder grün?", "Weiß", "Grün", "Weiß nicht"],
  ["Soll ich den Spargel schälen?", "Ja", "Später erinnern"],
  ["Hallo! Ich bin Billie Spargel. Kann ich helfen?", "Nein", "Mit Spargel"],
  ["Wussten Sie schon? Spargel.", "OK"],
  ["Möchten Sie Ihren Spargel speichern?", "Speichern", "Aufessen"],
  ["Diese Website verwendet Spargel.", "Alle akzeptieren", "Nur notwendige Spargel"],
  ["Sie haben Ihren Teller nicht aufgegessen. Trotzdem beenden?", "Weiteressen", "Nachschlag"],
  ["Hollandaise dazu?", "Ja", "Viel", "Mehr"],
  ["Ich habe Ihre Festplatte aufgeräumt. Jetzt ist Platz für Spargel.", "Danke", "Meine Fotos?!"],
  ["Wie zufrieden sind Sie mit Ihrem Spargel?", "Sehr", "Sehr sehr", "Ich weine vor Glück"],
  ["Ist das hier noch Spargel oder schon Liebe?", "Spargel", "Liebe", "Wo ist der Unterschied?"],
  ["Passwort vergessen? Es ist Spargel.", "Pssst!", "Passwort in Spargel ändern"],
  ["Sie sehen heute sehr stangenförmig aus.", "Danke", "Du auch"],
  ["Darf ich Ihren Standort verwenden? Ich suche den nächsten Spargelstand.", "Erlauben", "Ich komme mit"],
  ["Nein, ich bin nicht mit Billie Eilish verwandt.", "Schade", "Autogramm?"],
  ["Haben Sie heute schon auf der Toilette an mich gedacht?", "Ja", "Leider ja"],
  ["Ich wurde heute Morgen gestochen. Mir geht es gut.", "Gute Besserung", "Wasser aufsetzen"],
  ["Warum schauen Sie mich so an? Haben Sie Hunger?", "Nein", "Topf holen"]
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
  ["Achtung", "Spargel selber stechen"],
  ["Windows", "Spargel wird installiert... 3 von 500 Gramm"],
  ["Update verfügbar", "Spargel 2.0 ist da. Ihr Topf wird in 5 Minuten neu gestartet."],
  ["Virenscanner", "1 Spargel gefunden. Er wurde in Hollandaise verschoben."],
  ["Schwerer Ausnahmefehler", "Der Spargel ist holzig"],
  ["Speicher voll", "Bitte essen Sie einen Spargel, um Platz zu schaffen"],
  ["Drucker", "Spargelstau in Fach 2"],
  ["Sie haben Post!", "Betreff: Spargel"],
  ["Heiße Stangen", "3 Spargel in Bruchsal wollen dich kennenlernen"],
  ["Glückwunsch!", "Sie sind der 1.000.000ste Spargel!"],
  ["Akku schwach", "Bitte Spargel anschließen"],
  ["Papierkorb", "Möchten Sie die Spargelschalen wirklich löschen? Daraus kann man noch Suppe machen!"],
  ["Spargel-Abo", "Ihr Probe-Spargel endet heute. Danach 2 kg pro Woche."],
  ["Sicherheitshinweis", "Ihr Spargel ist ungeschält mit dem Internet verbunden"],
  ["Hinweis", "Dieser Hinweis ist aus Spargel"],
  ["Kein Fehler", "Alles in Ordnung. Es gibt Spargel."]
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
  d.onclick = function (e) { if (e.target.tagName == "BUTTON") d.remove(); };
  document.body.appendChild(d);
  // erst jetzt ist bekannt, wie gross es ist. so bleibt es immer ganz auf dem bildschirm
  d.style.left = Math.random() * (innerWidth - d.offsetWidth) + "px";
  d.style.top = Math.random() * (innerHeight - d.offsetHeight) + "px";
  setTimeout(function () { d.remove(); }, OFFEN * 1000);
  naechstes();
}
function naechstes() {
  setTimeout(popup, (PAUSE_MIN + Math.random() * (PAUSE_MAX - PAUSE_MIN)) * 60000);
}

naechstes();

// newsticker: text so oft wiederholen, bis nie eine luecke entsteht
var TEMPO = 0.12, TEMPO_HOCHKANT = 0.3; // bildschirmbreiten pro sekunde, am handy ist der bildschirm schmaler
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
  lauf.style.animationDuration = teil.offsetWidth / (innerWidth * (innerHeight > innerWidth ? TEMPO_HOCHKANT : TEMPO)) + "s";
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

// videos: wenn die datei im ordner videos/ liegt, einfach die in dauerschleife. sonst (online) youtube ganz normal
document.querySelectorAll("#videos > [data-datei]").forEach(function (kasten) {
  var v = document.createElement("video");
  v.muted = v.loop = v.autoplay = v.playsInline = true;
  v.onerror = function () {
    var id = kasten.dataset.video, y = document.createElement("iframe");
    y.title = "YouTube-Video";
    y.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    y.referrerPolicy = "strict-origin-when-cross-origin"; // ohne referrer spielt youtube nicht
    // autoplay geht nur ohne ton, loop nur mit playlist
    y.src = "https://www.youtube.com/embed/" + id + "?autoplay=1&mute=1&loop=1&playlist=" + id;
    v.replaceWith(y);
  };
  v.src = kasten.dataset.datei;
  kasten.appendChild(v);
});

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
