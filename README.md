# LRMD WAL Contest diplomų generatorius

Spausdinimui paruošti **A4 horizontalūs PDF diplomai** Lietuvos radijo mėgėjų draugijos (LRMD)
„Work All Lithuania Contest" varžyboms — su 60 Lietuvos savivaldybių herbų rėmu.

## Kaip paleisti

1. **Paleisk vietinį HTTP serverį** (privaloma, nes naršyklė nemato `assets/` per `file://`):

   ```bash
   cd C:/Users/linut/Documents/LRMD_Diplomai
   python -m http.server 8765
   ```

   Arba per Claude Code: `preview_start` su konfigūracija `LRMD Diplomai (static HTTP)`.

2. **Atidaryk naršyklę:** http://localhost:8765/

3. Pasirink kalbą:
   - **LT** — Lietuvos klubams ir dalyviams
   - **EN** — DX (užsienio) dalyviams

4. **Užpildyk laukus:**
   - Gavėjas (vardas + šaukinys arba klubo pavadinimas)
   - Vieta (I, II, III…)
   - Kategorija (klubų / DX / jaunimo / bendra)
   - Metai
   - Miestas

5. **Spausdinti / PDF** mygtukas → naršyklės dialoge:
   - **Layout:** Landscape
   - **Paper size:** A4
   - **Margins:** None
   - **Background graphics:** Įjungta (svarbu — be jos nematysi herbų!)
   - **Save as PDF** arba pasirink spausdintuvą

## Failų struktūra

```
LRMD_Diplomai/
├── index.html              ← pradinis puslapis (LT/EN pasirinkimas)
├── diploma_lt.html         ← lietuviška versija (forma + diplomas)
├── diploma_en.html         ← angliška versija
├── diploma.css             ← bendras stilius (A4 layout, herbų rėmas, spausdinimo režimas)
├── diploma.js              ← herbų užkrovimas, formos sinchronizavimas, mastelis peržiūrai
├── README.md               ← šis failas
├── assets/
│   ├── lrmd_logo.png       ← LRMD emblema (originalus failas iš LRMD Iždininkas Drive)
│   ├── lrmd_logo.svg       ← perpieštas SVG (atsarginė)
│   ├── lrmd_original.eps   ← originalas iš CorelDRAW (CMYK, spausdinimo poligrafijai)
│   ├── reference_club.jpg  ← originalo nuoroda (Švyturio klubas, III vieta)
│   ├── reference_dx.jpg    ← originalo nuoroda (YL3AD, I vieta DX)
│   ├── herbai/             ← 60 vektorinių SVG (iš Wikimedia Commons)
│   └── herbai_png/         ← 60 PNG thumbnail'ų (200×260px greitam atvaizdavimui)
├── scripts/
│   ├── download_herbai.py        ← parsisiunčia 60 herbų SVG iš Wikimedia
│   ├── svg_to_png.py             ← konvertuoja SVG → PNG per Inkscape
│   └── extract_eps_preview.py    ← išgauna TIFF preview iš DOS EPS (atsarginė)
└── .claude/
    └── launch.json         ← Claude Code preview server konfigūracija
```

## Herbų rėmo struktūra

60 savivaldybių herbai išdėstyti aplink A4 lapą **22+8+22+8** schema (kaip originale):
- **Viršus:** 22 herbai (visa lapo plotis 297mm)
- **Dešinė:** 8 herbai (180mm tarp viršaus ir apačios)
- **Apačia:** 22 herbai
- **Kairė:** 8 herbai

Tvarka: pirmiausia **6 miesto savivaldybės** (Vilnius, Kaunas, Klaipėda, Šiauliai, Panevėžys, Alytus),
po jų **plain savivaldybės** (Birštonas, Druskininkai, …), tada **rajoninės**.

## Šriftai

- `Open Sans` — pagrindinis tekstas (puiki LT diakritikos palaikymas)
- `Montserrat` — „DIPLOMAS" / „DIPLOMA" antraštė

Abu užkraunami iš Google Fonts. **Internetui būtina** spausdinant — be interneto šriftai nukris į
sisteminę alternatyvą.

## Spalvos

- **LRMD mėlyna:** `#1B2575` (visas tekstas, divider, akcentai)
- **LRMD aukso:** `#F2C200` (tik logo, neperkeliama tekste)

## Pakartotinai paleisti scripts

```bash
# Iš naujo parsisiųsti herbus (jei kažkas dingo arba pasiketė)
python scripts/download_herbai.py

# Perkonvertuoti SVG → PNG (jei pakeitei dydį)
python scripts/svg_to_png.py
```

## Žinomi apribojimai

- **Vilniaus herbas** Wikimedia turi `Grand_Coat_of_arms_of_Vilnius.svg` (1.1MB) — tai didelis
  vektorinis failas; PNG thumbnail (~30KB) atrodo gerai bet smulkios detalės dingsta. Spausdinant
  spaustuvėje su griežtais reikalavimais — naudok `assets/herbai/vilnius_miestas.svg` tiesiogiai.
- **EPS originalas** (`lrmd_original.eps`) — CorelDRAW 12 CMYK formato. Konvertuoti į vektorinį
  SVG reikia Ghostscript (admin diegimas). Šiuo metu naudojamas PNG iš `lrmd_logo.png` (kuris yra
  Drive'e išsaugotas iš originalo).

## Žingsniai pridėjimui ateityje

- [ ] CSV batch generavimas (vienu metu N diplomų iš lentelės)
- [ ] LRMD logo SVG iš EPS (kai bus įdiegtas Ghostscript)
- [ ] Aukštesnės rezoliucijos PNG thumbnail'ai (jei spausdinimo kokybė nepakanka)
