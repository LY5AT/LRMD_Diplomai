# LRMD WAL Contest diplomai — naudojimo instrukcija

## Greitas paleidimas (Windows)

1. **Dukart paspausk `start.bat`** (šiame aplanke).
2. Po ~2 sek. automatiškai atsidarys naršyklė su diplomu.
3. Užpildyk laukus → spausk **Spausdinti / PDF**.
4. Naršyklės dialoge nustatyk:
   - **Layout:** Landscape
   - **Paper size:** A4
   - **Margins:** **None** ⚠️ (svarbu!)
   - **Background graphics:** Įjungta ⚠️ (svarbu!)
5. Spausk **Save as PDF** arba pasirink spausdintuvą.

## Sustabdyti serverį

Tiesiog uždaryk juodą langą („Command Prompt"), kuris atsidarė kartu.

## Reikalavimai

- **Windows 10/11** (kitos OS — žr. žemiau)
- **Python 3** įdiegtas su PATH (jei nėra — `start.bat` pasakys kur atsisiųsti)
- Bet kuri moderni naršyklė (Chrome, Edge, Firefox)

## Jei kompiuteryje nėra Python

1. Eik į https://www.python.org/downloads/
2. Atsisiųsk ir paleisk diegimo programą
3. **SVARBU:** diegiant pažymėk varnele „Add Python to PATH"
4. Užbaigus diegimą — paleisk `start.bat` iš naujo

## Mac / Linux

Atidaryk Terminal'ą šiame aplanke ir paleisk:

```bash
python3 -m http.server 8765
```

Tada naršyklėje atidaryk: http://localhost:8765/

## Dažniausi klausimai

**Klausimas:** Spausdinant ant A4 diplomas yra mažas / herbai apkarpyti.
**Atsakymas:** Naršyklės print dialoge nustatyk **Margins: None** (Paraštės: Nėra).
Standartinė reikšmė „Default" prideda paraštes ir traukia diplomą sumažintą.

**Klausimas:** Nesimato herbų rėmo PDF'e.
**Atsakymas:** Print dialoge įjunk **Background graphics** (Fonas/Grafika).
Be jo herbai laikomi „dekoratyviu fonu" ir nespausdinami.

**Klausimas:** Šriftai atrodo skirtingai nei naršyklėje.
**Atsakymas:** Šriftai užkraunami iš Google Fonts. Reikia interneto ryšio kai
generuojami diplomai. Be interneto naudoja sisteminius alternatyvus.

**Klausimas:** Norėčiau pakeisti pavadinimą / metus / datą.
**Atsakymas:** Visi laukai keičiami formoje viršuje. Pakeitimas matosi iškart
peržiūroje. Kiti tekstai (pvz. „Lietuvos mobiliųjų portabiliųjų radijo stočių
čempionatas") yra fiksuoti — jei reikia juos keisti, redaguok `diploma_lt.html`
arba `diploma_en.html` failą.

## Kontaktai

Įrankį paruošė LRMD iždininkas LY1EA, 2026.
Klausimai: https://hq.lrmd.lt/
