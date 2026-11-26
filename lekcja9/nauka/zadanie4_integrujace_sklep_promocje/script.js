// Zadanie 4: Weryfikacja kodów rabatowych i fakturowanie koszyka zakupowego
// Standard wypisu: document.getElementById("wynik").textContent

// KROK 1: Zdefiniuj funkcję obliczRabat(kodRaw)
// Oczyść kod, zamień na wielkie litery, sprawdź długość (4-8 znaków)
// oraz pierwszy znak (R -> 0.20, V -> 0.30, inne -> 0.10; zły kod -> 0)
function obliczRabat(kodRaw) {
  // Twoje rozwiazanie
  kod=kodRaw.trim();
  kod=kod.toUpperCase();
  if(kod.length >= 4 && kod.length <= 8){
    switch(kod[0]){
      case 'R':
        rabat=0.2;
        return rabat;
      case 'V':
        rabat=0.3;
        return rabat;
      default:
        rabat=0.1;
        return rabat;
    }
  } else {
    rabat=0;
    return rabat;
  }
}

// KROK 2: Zdefiniuj funkcję generujRozliczenieKoszyka(klientRaw, koszykNetto, kodRaw)
// Oblicz kwoty, podatek VAT (23%) i sformatuj wielowierszowy paragon w szablonie tekstowym.
function generujRozliczenieKoszyka(klientRaw, koszykNetto, kodRaw) {
  // Twoje rozwiazanie
  let klient = klientRaw.trim();
  rabat=obliczRabat(kodRaw);
  let kwotaRabatu=koszykNetto*rabat;
  let nettoPoRabacie=koszykNetto-kwotaRabatu;
  let kwotaVat=nettoPoRabacie*0.23;
  let brutto=nettoPoRabacie+kwotaVat;
  brutto=brutto.toFixed(2);

  raport=`=== SKLEP INTERNETOWY ELEKTRO-MAX — PODSUMOWANIE KOSZYKA ZAKUPOWEGO ===

  WERYFIKACJA KODU RABATOWEGO: ${kodRaw}Kod promocyjny pomyślnie zweryfikowany i naliczony.
  
  SZCZEGÓŁOWE ROZLICZENIE FINANSOWE ZAMÓWIENIA KLIENTA: ${koszykNetto} Netto ${kwotaRabatu} Rabat ${nettoPoRabacie} Netto po Rabacie ${brutto} Brutto

  Dziękujemy za zakupy w naszym sklepie internetowym ${klient}! Zapraszamy ponownie.
  `
  return raport;
}

// KROK 3: Dane testowe
// Dane testowe wczytywane z pliku dane.js (stałe DANE_KOSZYKA_KLIENT, DANE_KOSZYKA_NETTO, DANE_KOSZYKA_KOD)
const klientTest = DANE_KOSZYKA_KLIENT;
const nettoTest = DANE_KOSZYKA_NETTO;
const kodTest = DANE_KOSZYKA_KOD;

// KROK 4: Wypisz rezultat do elementu #wynik oraz konsoli
const elWynik = document.getElementById("wynik");
if (elWynik) {
  elWynik.textContent = generujRozliczenieKoszyka(klientTest,nettoTest,kodTest);
}
