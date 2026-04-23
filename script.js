//zadanie 1
function zadanie1() {
    document.getElementById('przycisk-zadanie-1').disabled = true;
    const wynik1 = document.getElementById('wynik1');

    let tab1 = [7, 3, 1, 6, 9, 5, 4, 10, 2, 2];
    wynik1.innerHTML += "<b>Piąta komórka pierwszej tablicy (tab1): </b>" + tab1[4] + "<br>";
    tab1[6] = 12;
    wynik1.innerHTML += "<b>Tab1 po zmianie 7. komórki: </b>" + tab1 + "<br><br>";

    let tab2 = [];
    for (let i = 0; i < tab1.length; i++) {
        tab2[i] = tab1[i];
    }
    wynik1.innerHTML += "<b>Druga tablica (tab2): </b>" + tab2 + "<br>";

    let tab3 = [];
    for (let i = 0; i < tab1.length; i++) {
        tab3[i] = tab1[i] + tab2[i];
    }
    wynik1.innerHTML += "<b>Trzecia tablica (tab3): </b>" + tab3 + "<br><br>";

    for (let i = 0; i < tab1.length; i++) {
        tab2[i] = tab1[tab1.length - 1 - i];
    }
    wynik1.innerHTML += "<b>Tab2 (odwrotna kolejność tab1): </b>" + tab2 + "<br>";
}

//zadanie 2
function zadanie2() {
    document.getElementById('przycisk-zadanie-2').disabled = true;
    const wynik2 = document.getElementById('wynik2');
    let liczby = document.getElementById('liczby').value;
    let oddzieloneLiczby = liczby.split(' ');
    let tab = [];
    for (let i = 0; i < oddzieloneLiczby.length; i++) {
        tab[i] = Number(oddzieloneLiczby[i]);
    }
    wynik2.innerHTML += "<b>Twoja tablica: </b>" + tab + "<br>";

    let min = tab[0];
    let max = tab[0];
    for (let i = 1; i < tab.length; i++) {
        if (tab[i] < min) min = tab[i];
        if (tab[i] > max) max = tab[i];
    }
    wynik2.innerHTML += "<b>Minimum: </b>" + min + "<br><b>Maximum: </b>" + max + "<br>";

    let suma = 0;
    for (let i = 0; i < tab.length; i++) {
        suma += tab[i];
    }
    let srednia = suma / tab.length;
    wynik2.innerHTML += "<b>Średnia: </b>" + srednia.toFixed(2) + "<br>";

    let ileTrójek = 0;
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] === 3) ileTrójek++;
    }
    wynik2.innerHTML += "<b>Ilość trójek: </b>" + ileTrójek + "<br>";

    tab.sort((a, b) => a - b);
    wynik2.innerHTML += "<b>Posortowana tablica: </b>" + tab + "<br>";

    let mediana;
    let srodek = Math.floor(tab.length / 2);
    if (tab.length % 2 === 0) {
        mediana = (tab[srodek - 1] + tab[srodek]) / 2;
    } else {
        mediana = tab[srodek];
    }
    wynik2.innerHTML += "<b>Mediana: </b>" + mediana + "<br>";

    wynik2.innerHTML += "<b>3 najmniejsze: </b>" + tab.slice(0, 3) + "<br>";
    wynik2.innerHTML += "<b>3 największe: </b>" + tab.slice(-3) + "<br>";

    let parzyste = 0, nieparzyste = 0, przezTrzy = 0;
    for (let i = 0; i < tab.length; i++) {
        if (tab[i] % 2 === 0) parzyste++; else nieparzyste++;
        if (tab[i] % 3 === 0) przezTrzy++;
    }
    wynik2.innerHTML += "<b>Parzyste: </b>" + parzyste + "<br><b>Nieparzyste: </b>" + nieparzyste + "<br>";
    wynik2.innerHTML += "<b>Podzielne przez 3: </b>" + przezTrzy + "<br>";

    let tabKwadrat = [];
    for (let i = 0; i < tab.length; i++) {
        tabKwadrat[i] = tab[i] * tab[i];
    }
    wynik2.innerHTML += "<b>Elementy do kwadratu: </b>" + tabKwadrat + "<br>";
}

//zadanie 3
function zadanie3() {
    document.getElementById('przycisk-zadanie-3').disabled = true;
    const wynik3 = document.getElementById('wynik3');

    let poleLiter = document.getElementById('litery').value;
    let poleWyrazu = document.getElementById('wyraz').value;

    let tab = [];
    if (poleWyrazu.length > 0) {
        for (let i = 0; i < poleWyrazu.length; i++) {
            tab[i] = poleWyrazu[i];
        }
    } else {
        let litery = poleLiter.split(' ');
        for (let i = 0; i < litery.length; i++) {
            tab[i] = litery[i].trim();
        }
    }
    wynik3.innerHTML += "<b>Oryginalna tablica:</b> [" + tab.join(", ") + "]<br>";

    let tablicaZamieniona = [];
    for (let i = 0; i < tab.length; i++) {
    let litera = tab[i];
    if (litera === litera.toUpperCase()) {
        tablicaZamieniona[i] = litera.toLowerCase();
    } else {
        tablicaZamieniona[i] = litera.toUpperCase();
    }
    }
    wynik3.innerHTML += "<b>Po zamianie wielkości:</b> [" + tablicaZamieniona.join(", ") + "]<br>";
    
    let tablicaLosowa = [];
    for (let i = 0; i < tab.length; i++) {
        tablicaLosowa[i] = tab[i];
    }

    for (let i = tablicaLosowa.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        let tempVal = tablicaLosowa[i];
        tablicaLosowa[i] = tablicaLosowa[j];
        tablicaLosowa[j] = tempVal;
    }
    wynik3.innerHTML += "<b>W losowej kolejności:</b> [" + tablicaLosowa.join(", ") + "]";
}

//zadanie 4
function zadanie4() {
    document.getElementById('przycisk-zadanie-4').disabled = true;
    let a = Number(document.getElementById('liczba').value);
    const wynik4 = document.getElementById('wynik4');

    let A = [];
    for (let i = 0; i < 100; i++) {
        A[i] = Math.floor(Math.random() * 100);
    }
    wynik4.innerHTML += "<b>Tablica A:</b> " + A.join(", ") + "<br>";

    let max = A[0];
    for (let i = 1; i < 100; i++) {
        if (A[i] > max) max = A[i];
    }
    let ileMax = 0;
    for (let i = 0; i < 100; i++) {
        if (A[i] === max) ileMax++;
    }
    wynik4.innerHTML += "<b>Największa liczba:</b> " + max + " (Występuje: " + ileMax + " razy)<br>";

    let nieparzyste = "";
    for (let i = 0; i < 100; i++) {
        if (A[i] % 2 !== 0) nieparzyste += A[i] + " ";
    }
    wynik4.innerHTML += "<b>Liczby nieparzyste:</b> " + nieparzyste + "<br>";

    let nieparzysteIndeksy = "";
    for (let i = 0; i < 100; i++) {
        if (i % 2 !== 0) nieparzysteIndeksy += A[i] + " ";
    }
    wynik4.innerHTML += "<b>Wartości na nieparzystych indeksach:</b> " + nieparzysteIndeksy + "<br>";

    let liczbyPrzedzial = "";
    let ilePrzedzial = 0;
    for (let i = 0; i < 100; i++) {
        if (A[i] >= 5 && A[i] < 15) {
            liczbyPrzedzial += A[i] + " ";
            ilePrzedzial++;
        }
    }
    wynik4.innerHTML += "<b>Liczby w przedziale [5, 15):</b> (Razem: " + ilePrzedzial + ") -> " + liczbyPrzedzial + "<br>";

    let najblizszy = A[0];
    let roznica = Math.abs(a - A[0]);
    for (let i = 1; i < 100; i++) {
        if (Math.abs(a - A[i]) < roznica) {
            roznica = Math.abs(a - A[i]);
            najblizszy = A[i];
        }
    }
    wynik4.innerHTML += "<b>Element najbliższy liczbie " + a + ":</b> " + najblizszy + "<br>";

    let minWartosc = A[0];
    let minIndex = 0;
    for (let i = 1; i < 100; i++) {
        if (A[i] < minWartosc) {
            minWartosc = A[i];
            minIndex = i;
        }
    }
    let poprzednik;
    if (minIndex > 0) {
        poprzednik = A[minIndex - 1];
    } else {
        poprzednik = "Brak (to pierwszy element)";
    }

    let nastepnik;
    if (minIndex < 99) {
        nastepnik = A[minIndex + 1];
    } else {
        nastepnik = "Brak (to ostatni element)";
    }
    wynik4.innerHTML += "<b>Minimum (" + minWartosc + ") na indeksie " + minIndex + ":</b> Poprzednik: " + poprzednik + ", Następnik: " + nastepnik + "<br>";

    let liczbyWieksze = [];
    let licznik10 = 0;
    for (let i = 0; i < 100; i++) {
        if (A[i] > 10) {
            liczbyWieksze[licznik10] = A[i];
            licznik10++;
        }
    }

    let B = [];
    let sumaB = 0;
    for (let i = 0; i < 100; i++) {
        sumaB += A[i];
        B[i] = sumaB;
    }
    wynik4.innerHTML += "<b>Tablica B:</b> " + B.join(", ") + "<br>";

    var Amalejąco = [...A];
    Amalejąco.sort(function(a, b) {
        return b - a;
    });
    wynik4.innerHTML += "<b>Tablica A malejąco:</b> " + Amalejąco.join(", ") + "<br>";

    let powtorki3 = "";
    let juzSprawdzone = [];
    for (let i = 0; i < 100; i++) {
        let liczba = A[i];
        let czyByla = false;
        for(let k=0; k < juzSprawdzone.length; k++) {
            if(juzSprawdzone[k] === liczba) czyByla = true;
        }
        
        if(!czyByla) {
            let licznik = 0;
            for (let j = 0; j < 100; j++) {
                if (A[j] === liczba) licznik++;
            }
            if (licznik >= 3) {
                powtorki3 += liczba + " (x" + licznik + ") ";
                juzSprawdzone[juzSprawdzone.length] = liczba;
            }
        }
    }
    wynik4.innerHTML += "<b>Elementy występujące min. 3 razy:</b> " + powtorki3 + "<br>";
}

//zadanie 5
function zadanie5(){
    document.getElementById('przycisk-zadanie-5').disabled = true;
    const wynik5 = document.getElementById('wynik5');

    let fibonacci = [];
    fibonacci[0] = 0;
    fibonacci[1] = 1;
    for (let i = 2; i < 100; i++) {
        fibonacci[i] = fibonacci[i - 1] + fibonacci[i - 2];
    }
    wynik5.innerHTML += "<b>Ciąg Fibonacciego: </b>" + fibonacci.join(", ") + "<br>";

    let potegi2 = [];
    for (let i = 0; i < 100; i++) {
        potegi2[i] = Math.pow(2, i);
    }
    wynik5.innerHTML += "<b>Potęgi 2: </b>" + potegi2.join(", ") + "<br>";

    let ciag3 = [];
    for (let i = 0; i < 100; i++) {
        ciag3[i] = (i + 1) * 3;
    }
    wynik5.innerHTML += "<b>Ciąg co 3: </b>" + ciag3.join(", ") + "<br>";

    let ciagMnozenie = [];
    let liczba = 2;
    for (let i = 0; i < 100; i++) {
        ciagMnozenie[i] = liczba;
        liczba = liczba * 2;
    }
    wynik5.innerHTML += "<b>Ciąg 2n: </b>" + ciagMnozenie.join(", ") + "<br>"; 
}