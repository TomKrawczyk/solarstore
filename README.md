# SolarStore — platforma PV + magazyny energii (HTML + JavaScript)

Działający prototyp sprzedażowy: katalog zestawów, sześcioetapowy konfigurator, silnik cenowy z regułami kompatybilności, moduł dotacji, koszyk, zamówienia i panel administratora.

## Uruchomienie

Bez instalacji: otwórz `index.html` w przeglądarce (działa też z dysku, dane w localStorage).
Z serwerem: `python3 -m http.server 8000` i wejdź na `http://localhost:8000`.

## Pliki

- `index.html` — strona główna, zestawy, aktywne programy
- `kalkulator.html` — konfigurator 6 kroków z podsumowaniem na żywo
- `dotacje.html` — programy, warunki, kalkulator wsparcia
- `koszyk.html` — koszyk, dane klienta, zamówienia
- `admin.html` — produkty, zestawy, dotacje, zamówienia, eksport i import JSON
- `assets/data.js` — produkty, zestawy, reguły, programy dotacji (ceny netto)
- `assets/engine.js` — silnik: ceny, VAT, kompatybilność, UPS, dotacje
- `assets/store.js` — koszyk, zamówienia, nadpisania bazy w localStorage
- `assets/app.css` — wygląd

## Reguły biznesowe (egzekwowane w silniku)

1. Zakup z montażem wymusza UPS; wyłączenie jest odrzucane walidacją.
2. Magazyn musi zgadzać się napięciem z falownikiem (LV/HV).
3. Falownik bez funkcji backup nie pozwala włączyć UPS.
4. Moc PV w zakresie 2–50 kWp i w granicach falownika.
5. Zgodność liczby faz falownika z wyborem klienta.
6. Program dotacji po dacie końca nie liczy kwoty.
7. Dotacja nie przekracza limitu kwotowego i procentowego.
8. Zakup samego sprzętu wyklucza programy wymagające montażu.
9. Ceny i reguły pochodzą z `data.js` i panelu, nie z HTML.
10. Netto + VAT = brutto, sprawdzane testem.

## Testy

`node test_engine.js` — 12 testów: ceny, VAT, UPS, kompatybilność, dotacje, zakresy. Wszystkie przechodzą.

## Co jest celowo lokalne

Dane siedzą w `localStorage`, bo to prototyp bez serwera. Przed wdrożeniem komercyjnym trzeba dołożyć backend (walidacja po stronie serwera, baza, konta), płatności i wysyłkę e-mail. Silnik jest już oddzielony od interfejsu, więc przenosi się do backendu bez przepisywania logiki.

## Przepływ (wersja 2, styl nexbe)

1. `index.html` — strona zahaczkowa: jedna obietnica, jedno CTA, liczby zaufania, zestawy.
2. `konfigurator.html` — krok 1 falownik (z mocą PV), krok 2 magazyn; jeden wybór na ekran, cena w dolnym pasku.
3. `zakup.html` — dopiero tutaj wybór: z montażem albo sam sprzęt, UPS, dotacja, podsumowanie i koszyk.
4. `koszyk.html`, `dotacje.html`, `admin.html` — jak wcześniej.

Styl: biel, czarna typografia, cienkie linie, zielony akcent, sticky pasek z ceną. Plik `assets/nex.css`.
