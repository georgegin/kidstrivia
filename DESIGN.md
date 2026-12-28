# KidsTrivia: regulile de design

Orice desen, animație sau ecran nou respectă regulile de aici. Dacă o regulă trebuie schimbată, se schimbă întâi în acest fișier, apoi în joc.

## 1. Stilul: hârtie decupată

- Lumea este făcută din straturi de hârtie: cer pastel, soare cu halou, dealuri suprapuse, copaci rotunzi, margarete.
- Fiecare actor și obiect este un **abțibild**: contur alb gros și o singură umbră moale dedesubt.
- Forme pline, rotunjite, fără linii negre de contur, fără degradeuri lucioase, fără texturi.
- Conturul alb și umbra nu se desenează în obiect. Le pune motorul (`hartie.js`) sau clasa CSS `contur`.

| Rol | Culoare |
|---|---|
| Cer | `#bfe8ee` |
| Soare | `#ffd25a`, halou `#fff3b0` |
| Dealuri, din spate în față | `#a9d8b0`, `#8bcb92`, `#7cc47f`, `#4fa565` |
| Potecă | `#f7e3b5` |
| Lemn | `#94603a`, `#c08a52` |
| Roșu, roz, galben, portocaliu | `#ef5350`, `#ff6fa5`, `#ffc53d`, `#ff9d3d` |
| Albastru, mov, verde | `#3f9bdc`, `#7a5cf0`, `#4fa565` |
| Ochi și guri | `#2a160a` |
| Umbre | `#1d3a4a`, foarte transparent |

## 2. Fără emoji

- Nicio poză de pe ecran nu este emoji. Toate sunt desenate de noi, în `obiecte.js`, `obiecte2.js` și `obiecte3.js`.
- Un desen intră într-un pătrat de 60 × 60, cu centrul în 0,0. Animalele și vehiculele se uită spre stânga.
- În datele jocului se poate scrie un emoji; `poze.js` îl înlocuiește cu desenul nostru înainte să apară.
- Pentru un emoji nou în date: se desenează obiectul în `obiecte3.js` și se adaugă perechea în `poze.js`.
- Nu desenăm personaje cunoscute din filme, jocuri sau cărți.

## 3. Personajele

- În orice animație apar **exact personajele alese de jucători** (`ACUM[0]` copilul, `ACUM[1]` părintele), niciodată unele generice.
- Pălăria, ochelarii, mustața, coada sau geanta rămân pe ele tot timpul.
- `hartie.js` le desface automat în bucăți (cap, corp, brațe, picioare, față) din același desen folosit în profil. Un personaj nou merge în animații fără cod în plus, dacă are clasele `a1`, `a2`, `l1`, `l2`, `ochi`, `vesel`, `trist`.
- Dragonul are trei culori: verde, portocaliu, mov. Forma nu se schimbă.

## 4. Mișcarea

- **Fețele joacă.** Orice moment important schimbă expresia: mirat, panicat, vesel, scârbit, înghețat, amețit, îndrăgostit.
- **Brațele joacă.** Mâna merge la obiectul pe care îl ține.
- Orice săritură are avânt, întindere în aer și turtire la aterizare.
- Orice lovitură are cutremur scurt, inel, bucățele de hârtie și sunet.
- Camera se apropie de cine face gluma, cel mult de 1,2 ori, apoi revine.
- O scenă are o singură idee, spusă în 3 până la 6 secunde: problemă, încercare, poantă.
- Scenele diferă între ele. Obiectul nu iese mereu din buzunar: vine cu mașina, cade din cer, crește din pământ.
- Fiecare mișcare a dragonului are decorul ei (`DEC` din `hartie.js`) și o poantă de final (`GLUME` din `dragon.js`).
- Nimic violent: dragonul amețește, strănută, râde, se îndrăgostește. Nu este rănit.
- Respectăm setarea telefonului „mișcare redusă”.

## 5. Trecerile

- Niciun ecran gol și niciun salt între două stări.
- Scena mică de deasupra întrebării și arena sunt același teatru. La atac, scena se mărește până umple ecranul; la final se întoarce la locul ei, cu întrebarea următoare deja pregătită.
- Ordinea la răspuns corect: personajul sare de bucurie, apare foaia cu rezultatul, „Oprește dragonul!”, scena crește, dragonul acționează, cartonașele apar și se citesc, copilul alege, scena, rezultatul, întrebarea următoare.
- Panourile intră de jos și ies pe unde au venit.

## 6. Așezarea în pagină

- Toate distanțele sunt multipli de 4 px. Marginea panourilor: 16 sau 20 px.
- Fundal galben `#ffd23f`, cartonașe albe, text `#39305c`, font Baloo 2.
- Rotunjimi: panouri 32 px, butoane și rânduri 24 px, căsuțe mici 16 px.
- Butoanele mari au 64 px înălțime și lățimea întreagă a panoului. Zona de atins nu coboară sub 44 px la butoanele principale.
- Verde înseamnă adevărat sau corect, roșu înseamnă fals sau greșit. Nu le folosim invers.

### Rândul „Știai că?”

- Aceeași piesă peste tot: `STIAI` din `joc.js`, stilurile `.stb` și `.stbt`.
- Are lățimea butonului principal și aceleași margini. De la stânga la dreapta: becul în căsuța galbenă, titlul, săgeata.
- La atingere, textul se deschide lipit sub rând, în același fundal, iar săgeata devine difuzor. O nouă atingere citește textul încă o dată.

## 7. Pentru copiii care nu citesc

- Tot ce trebuie ales are poză și este citit cu voce tare. Elementul citit este luminat.
- Nu se poate alege nimic până nu s-a terminat cititul. Cronometrul pornește după citire.
- Regula e valabilă în toate modurile: titlul jocului, ferestrele, întrebările și variantele (și la rândul părinților), rezultatul și ecranul de final. Replicile din jurul jocurilor stau în `voce-date.js`.
- Un text fără înregistrare este citit de vocea telefonului, dacă știe românește. În probe, `window.faraVoce` arată ce nu are înregistrare și trebuie să fie goală.
- Nu cerem răspunsuri scrise.
- Obiectele din luptă sunt lucruri pe care le știe un copil de 3 ani.
- Puterea unui atac nu se arată înainte de alegere.

## 8. Unde este fiecare lucru

| Fișier | Ce face |
|---|---|
| `hartie.js` | motorul: abțibilduri, fețe, personaje, dragon, lume, cele 24 de decoruri |
| `teatru.js` | scena luptei: recuzită, mișcări, cameră, trecerea dintre scena mică și arenă |
| `magazin.js` | „Magazinul”: scena zilei de magazin, intrările clienților, cererile, surprizele, îmbunătățirile |
| `magazin-date.js` | marfa, rețetele, prețurile și textele citite în magazin |
| `scena.js` | scena comună a jocurilor lucrate cu degetul: unelte trase din tavă, lucruri de apucat, cameră, sunete |
| `bucatarie.js` | „Bucătăria mea”: orașul, ziua din pizzerie (8–22), seara cu numărat și cumpărături |
| `burgeri.js` | bucătăria de burgeri: grătar, turn, friteuză; ziua de lucru rămâne în `bucatarie.js` |
| `bucatarie-date.js` | rețetele, economia și replicile; prețurile sunt ca în realitate |
| `bucatarie-desen.js` | ingredientele, pizza și bancnotele de joacă |
| `plata.js` | plata comună: sertar cu bancnote, rest, POS |
| `doctor.js` | „Doctorul de jucării”: cabinetul, ursulețul și toată vizita lui |
| `gradina.js` | „Grădina mea”: grădina, roșia, ariciul și toți pașii până la cules |
| `doctor-date.js` | replicile rostite în cele două jocuri |
| `scene-lupta.js` | cele 144 de scene, câte una pentru fiecare pereche mișcare–obiect |
| `dragon.js` | regulile luptei, povestea fiecărei runde, poantele de final |
| `lupta-date.js` | ce face dragonul și ce obiecte îl opresc |
| `obiecte*.js`, `poze.js` | desenele și înlocuirea emoji-urilor |
| `personaje.js` | cele opt personaje |

### Banii

- Peste tot plata se face cu `plata.js`. Nu există monede: doar bancnote de 1, 5, 10, 20, 50, 100, 200 și 500 de lei.
- Culoarea fiecărei bancnote este cea reală. Desenul este al nostru, fără portrete.
- Până la 4 ani clientul plătește exact; la 5–6 ani restul se numără mai departe; de la 7 ani copilul îl socotește singur.

## 9. Verificarea înainte de publicare

1. Scena nouă rulează cu `index.html#proba` și comanda `proba('obiect', situație)`.
2. Se văd corect cel puțin trei perechi diferite de personaje.
3. Ecranele sunt verificate la 390 × 760, 820 × 1100, 1366 × 768 și 1920 × 1080.
4. O luptă întreagă se termină fără erori, pe un ecran și pe două dispozitive.
