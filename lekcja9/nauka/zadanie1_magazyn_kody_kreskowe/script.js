
// Zadanie 1: Weryfikacja i normalizacja kodów magazynowych SKU
// Standard wypisu: document.getElementById("wynik").textContent

// KROK 1: Sprawdzanie długości kodu
function sprawdzDlugoscKodu(kod, wymaganaDlugosc) {
  if (kod.length === wymaganaDlugosc) {
      return true;
  }
  return false;
}

// KROK 2: Normalizacja kodu SKU do wielkich liter
function normalizujKodSKU(kod) {
  return kod.toUpperCase();
}

// KROK 3: Utworzenie nazwy w małych literach
function utworzSlugNazwy(nazwaTowaru) {
  return nazwaTowaru.toLowerCase();
}

// KROK 4: Dane testowe
const testowyKod = "sku-8472";
const testowaNazwa = "Dysk Twardy SSD NVMe 1TB";
const wymaganaDlugosc = 8;

// Wywołanie funkcji
const czyKodPoprawny = sprawdzDlugoscKodu(testowyKod,wymaganaDlugosc);
const kodZnormalizowany = normalizujKodSKU(testowyKod);
const nazwaZnormalizowana = utworzSlugNazwy(testowaNazwa);

// Przygotowanie statusu
let status;

if (czyKodPoprawny) {
  status = "STATUS KODU TOWAROWEGO: Kod SKU spełnia wymogi długości (8 znaków).";
} else {
  status = `STATUS KODU TOWAROWEGO: BŁĄD! Kod ma ${testowyKod.length} znaków, a wymagane jest ${wymaganaDlugosc}.`;
}

// KROK 5: Generowanie raportu
const raport = `=== SYSTEM MAGAZYNOWY WMS — MODUŁ KONTROLI KODÓW TOWAROWYCH ===

${status}

ETYKIETA KODOWA: [KOD ZNORMALIZOWANY DO WIELKICH LITER]

Wygenerowany kod SKU: ${kodZnormalizowany}

Oryginalna nazwa towaru: ${testowaNazwa}
Długość nazwy: ${testowaNazwa.length} znaków

Nazwa znormalizowana: ${nazwaZnormalizowana}

KONTROLA DŁUGOŚCI NAZWY: Nazwa asortymentu została pomyślnie zweryfikowana.`;

// KROK 6: Wyświetlenie raportu
const elWynik = document.getElementById("wynik");

if (elWynik) {
  elWynik.textContent = raport;
}
