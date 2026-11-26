
// KROK 1: Funkcja analizująca kod zlecenia
function analizujZlecenie(kodRaw, modelPojazdu) {

  // Oczyszczenie kodu z białych znaków
  const kod = kodRaw.trim();

  // Sprawdzenie minimalnej długości kodu
  if (kod.length < 5) {
    return `BŁĄD: Kod zlecenia "${kod}" jest za krótki.
Wymagana minimalna długość to 5 znaków.
Aktualna długość: ${kod.length}`;
  }

  // Odczytanie pierwszego znaku i zamiana na wielką literę
  const prefiks = kod[0].toUpperCase();

  // Ustalenie kategorii pojazdu
  let kategoria;

  switch (prefiks) {
    case 'O':
      kategoria = "Pojazd Osobowy";
      break;

    case 'C':
      kategoria = "Pojazd Ciężarowy";
      break;

    case 'M':
      kategoria = "Motocykl / Jednoślad";
      break;

    default:
      kategoria = "Pojazd Specjalny / Inny";
  }

  // Odczytanie ostatniego znaku i zamiana na wielką literę
  const sufiks = kod[kod.length - 1].toUpperCase();

  // Ustalenie priorytetu
  let priorytet;

  switch (sufiks) {
    case 'P':
      priorytet = "Pilny (Ekspres 24h)";
      break;

    case 'S':
      priorytet = "Standardowy (termin do 3 dni)";
      break;

    default:
      priorytet = "Kolejkowy (termin do 7 dni)";
  }

  // Przygotowanie raportu diagnostycznego
  const raport = `=== AUTORYZOWANY SERWIS POJAZDÓW — DIAGNOSTYKA ZLECEŃ NAPRAWCZYCH ===

ANALIZA KODU ZLECENIA: Kod pojazdu został pomyślnie zweryfikowany pod kątem prefiksu i sufiksu.

Kod oryginalny: "${kodRaw}"
Kod po trim(): "${kod}"
Długość kodu: ${kod.length} znaków

Model pojazdu: ${modelPojazdu}

KWALIFIKACJA POJAZDU DO STANOWISKA SERWISOWEGO: Przydzielono mechanika dyżurnego.

Kategoria pojazdu: ${kategoria}
Symbol prefiksu: ${prefiks}

Priorytet zlecenia: ${priorytet}
Symbol sufiksu: ${sufiks}

STATUS PILNOŚCI: Zlecenie przyjęte do harmonogramu napraw bieżących.`;

  return raport;
}

// KROK 2: Pobranie danych testowych z dane.js
const kodWejsciowy = DANE_ZLECENIA_KOD;
const pojazdModel = DANE_ZLECENIA_MODEL;

// KROK 3: Wywołanie funkcji
const wynikAnalizy = analizujZlecenie(kodWejsciowy, pojazdModel);

// KROK 4: Wyświetlenie raportu na stronie i w konsoli
const elWynik = document.getElementById("wynik");

if (elWynik) {
  elWynik.textContent = wynikAnalizy;
}

console.log(wynikAnalizy);
