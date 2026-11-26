// Zadanie 2: Czyszczenie danych meldunkowych i generowanie karty gościa
// Standard wypisu: document.getElementById("wynik").textContent

// KROK 1: Zaimplementuj funkcję oczyscDaneTekstowe(tekstWejsciowy)
// Funkcja powinna użyć metody trim() i zwrócić oczyszczony łańcuch znaków.
function oczyscDaneTekstowe(tekstWejsciowy) {
  // Twoje rozwiazanie: użyj metody trim()
  return tekstWejsciowy.trim();
}

// KROK 2: Zaimplementuj funkcję przygotujKarcieMeldunkowa(imieNazwiskoRaw, numerPokojuRaw, liczbaDni, cenaZaDobe)
// Oczyść dane wejściowe, oblicz koszt i sformatuj raport w szablonie tekstowym z grawisami.
function przygotujKarcieMeldunkowa(imieNazwiskoRaw, numerPokojuRaw, liczbaDni, cenaZaDobe) {
  let imieNazwisko=oczyscDaneTekstowe(imieNazwiskoRaw);
  let numerPokoju=oczyscDaneTekstowe(numerPokojuRaw);
  let koszt = liczbaDni*cenaZaDobe;
  const raport = ` === GRAND HOTEL & SPA — KARTA MELDUNKOWA GOŚCIA HOTELOWEGO ===
  POTWIERDZENIE REJESTRACJI POBYTU: ${imieNazwisko} ${numerPokoju} Dane gościa zostały pomyślnie oczyszczone z białych znaków.
  
  ROZLICZENIE POBYTU: ${koszt} Płatność uregulowana w recepcji przy zameldowaniu.

  Życzymy udanego pobytu i zapraszamy do korzystania ze strefy Wellness!
  `;
  return raport;
}

// KROK 3: Dane testowe
const surowyGosc = "   Janusz Kowalczyk \t\n";
const surowyPokoj = "   304-A   ";
const dniPobytu = 3;
const stawkaDoba = 280.00;

const status=przygotujKarcieMeldunkowa(surowyGosc,surowyPokoj,dniPobytu,stawkaDoba);
// KROK 4: Wypisz rezultat do elementu #wynik oraz konsoli
const elWynik = document.getElementById("wynik");
if (elWynik) {
  elWynik.textContent = status;
}
console.log(status)