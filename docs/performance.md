# Prestanda

*Skrivs i M10. Siffrorna kommer ur `npm run perf`: Lighthouse mot den körande appen, som en mobil på långsamt 4G. En mätning per rad, avrundad. Ni ska kunna säga vad ni ändrade, vilken siffra det flyttade och hur mycket – inte mäta samma sak fem gånger.*

## Före

*Klistra in tabellen från `npm run perf -- --fore`, körd innan ni ändrade något. Filen `perf-fore.json` committas.*

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 2,9 s | 0 | 210 kB | 5261 kB | 5507 kB |
| En guide | 3 s | 0 | 208 kB | 1099 kB | 1319 kB |
| En tur | 3,5 s | 0,01 | 334 kB | 0 kB | 350 kB |

**Vad som är LCP-elementet på startsidan:** *(DevTools → Performance → Local metrics)*

## Optimeringarna

*Minst tre. En rad per ändring, mätt direkt efter den. "Siffran" är den ni ville flytta, inte alla.*

| # | Vad vi ändrade | Siffran vi ville flytta | Före | Efter | PR |
|---|---|---|---|---|---|
| 1 | optimizerade bilder | bilder kB | 5261 kB i startsidan | 273 kB| (-95%) |
| 2 | gzip compression i nginx | javascript kB, sifror ifrån en tur | 334 kB | 121 kB | (-64%) |
| 3 | | | | | |

## Efter

*Tabellen från den sista `npm run perf`, med procenten mot före-värdet.*

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 2 s (−31 %) | 0 | 82 kB (−61 %) | 23 kB (−100 %) | 141 kB (−97 %) |
| En guide | 2 s (−33 %) | 0 | 81 kB (−61 %) | 7 kB (−99 %) | 100 kB (−92 %) |
| En tur | 2,4 s (−31 %) | 0,01 | 121 kB (−64 %) | 0 kB | 132 kB (−62 %) |

## Budgeten

*Vad som står i `lighthouserc.json` under `assert`, i ord: vilka gränser, och varför just de. Vilka är `error` (stoppar en merge) och vilka är `warn`? Länk till en pipelinekörning där budgeten sa nej.*

Det är 4 saker som mäts
1. Sidans totala vikt: Error vid en sida som väger mer än 300000 bytes. En sida som väger mycket tar längre tid att hämta ned och är därför långsamare.
2. script size: Error när totalt antal script väger mer än 150000 bytes. En separat mätning från totalen som ser till att script inte kan ta upp mer än 50% av vår budget.
3. layout shift: Error när det får ett score högre än 0.1, googles rekommendation. Ser till att innehåll inte hoppar omkring när sidan laddar.
4. largest-contentful-paint: warning bara, när det tar mer än 2.5s innan det största på sidan ritas in. anledning till warning är för att den är beroende på miljön på ett sätt de andra inte är.
## Det vi lät vara

*En eller två saker ni såg men inte lagade, och varför. En flaskhals man känner till och har valt att leva med är också ett beslut.*

1. lcp: jag kan se att på home sidan så laddar navbar in nästan direkt medans det tar lite tid innan resten av sidan kommer. måste investigera varför det påverkar den statiska html också och inte bara bilder och content som behövs fetchas.
2. CLS, mycket behöver refactoreras för att lättare supporta skeletons istället för "loading" paragrapher.
