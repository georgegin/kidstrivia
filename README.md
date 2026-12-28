# KidsTrivia

Joc de trivia în română pentru copii de la 3 ani și pentru părinți. Se joacă fără scris și fără citit.

- `site/`: jocul, exact cum apare pe https://georgegin.github.io/kidstrivia/. Ramura `gh-pages` este o copie a acestui dosar.
- `aplicatie/`: rama pentru Android. Arată site-ul pe tot ecranul, îl ține în telefon pentru când nu e internet și leagă telefoanele între ele pe același Wi-Fi sau hotspot. Când se schimbă site-ul, aplicația se actualizează singură, fără alt APK.
- Lupta cu dragonul: regulile sunt în `site/dragon.js`, situațiile și contraatacurile în `site/lupta-date.js`, iar cele 144 de scene animate în `site/scene-lupta.js`.
- `date/intrebari.json`: întrebările cu care a fost umplut tabelul `kidstrivia_intrebari` din Supabase.
- `unelte/`: `site.py` face `site/` din dosarul jocului, iar `intrebari.js` face `date/intrebari.json`.

## Adaugă o întrebare

În Supabase, în tabelul `kidstrivia_intrebari`, adaugă un rând:

| Coloană | Ce scrii |
| --- | --- |
| `grup`, `nivel` | `copii` și 1 (3-5 ani), 2 (6-7), 3 (8-10) sau 4 (11-14); la `parinti`, `nivel` rămâne gol |
| `tip` | `c` o variantă corectă, `t` adevărat sau fals, `o` de pus în ordine, `m` mai multe corecte, `p` perechi |
| `raspunsuri` | la `c`, întâi varianta corectă: `["🐶 Câinele","🐱 Pisica","🐮 Vaca"]`; la `t`: `true` sau `false`; la `o`, în ordinea corectă; la `m`: `[["corecte"],["greșite"]]`; la `p`, trei perechi: `[["a","b"],["c","d"],["e","f"]]` |
| `stiai_ca` | curiozitatea arătată la „Știai că?” |

Întrebarea apare în joc la următoarea deschidere. Până i se înregistrează vocea, este doar scrisă. Ca să ascunzi una, pune `activ` pe `false`.

## Design

Regulile de stil și de animație sunt în [DESIGN.md](DESIGN.md). Orice desen nou le respectă.
