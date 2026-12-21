# Povești pentru antrenarea modulului de profil

[English](README.md) · [Date de antrenare în engleză](stories.jsonl) · [Rezultate din chestionare](survey-pairs.json)

[train.jsonl](train.jsonl) este fișierul comun pentru antrenare. Conține 2.802 replici distincte, fiecare cu firele rVSS și brainVSS. Am păstrat 2.365 din v1 și 437 dintre cele 438 de replici din [stories.jsonl](stories.jsonl). Pentru o replică despre șoferii care fac livrări, brainVSS nu a produs o formalizare. Replica rămâne în fișierul sursă pentru verificare. Setul combinat include 2.343 de replici cu o axă, 92 cu două axe și 367 de exemple de control. [manifest.json](manifest.json) conține suma de control, ordinea axelor și versiunile formalizatoarelor.

## Povești noi

Un asistent AI a scris individual 438 de replici fictive în engleză. Setul exclude relatări ale participanților la studii, date demografice, discuții ale utilizatorilor și exemple preluate din benchmark. Completează [v1](../v1/). Nu am găsit replici identice cu cele din v1 după transformarea literelor în minuscule, înlocuirea grupurilor de semne cu spații și eliminarea spațiilor de la capete. Poveștile și etichetele originale folosesc [licența proiectului](../../../../../LICENSE).

| Sursa din fișierul JSON | Replici | Ce conțin |
|---|---:|---|
| authored-single | 270 | Câte trei exemple într-un sens și două în celălalt pentru fiecare dintre cele 54 de axe |
| authored-survey-pair | 40 | Zece perechi de axe, fiecare cu toate cele patru combinații de semne |
| authored-multiple | 52 | Alte combinații din muncă, afaceri, timp liber și valori |
| authored-control | 76 | Întrebări, comenzi, ezitări, refuzuri și povești despre alții |
| **Total** | **438** | **454 de etichete, 280 pozitive și 174 negative** |

## Cum citim etichetele

Cheile din `signals` corespund [descrierilor axelor](../../../../../worlds/profiling/discovery/axes.json). Valoarea 1 indică sensul descris de `name`, iar −1 indică sensul descris de `low`. Semnul nu e o judecată despre om sau despre cât de bine se pricepe. Axele omise rămân neevaluate. Un obiect gol înseamnă că replica nu trebuie să modifice profilul.

De exemplu, cuiva îi pot plăcea petrecerile și totuși să prefere să lucreze singur. Din cele 92 de replici cu două etichete, 44 combină semne opuse. Un singur semn pe tot mesajul pierde diferența. Modelul are nevoie de o decizie pe fiecare axă sau de evaluarea separată a propozițiilor. În afaceri etichetăm ce spune omul că a făcut sau că nu a încercat încă. Simplul interes nu dovedește experiență.

## Ce am folosit din chestionare

Am analizat răspunsuri numerice de la [Open Psychometrics](https://openpsychometrics.org/_rawdata/) folosind [codul de citire a datelor](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/models/profiling/training/ratings.py) și [versiunile arhivelor](../../sources.json). Studiul RIASEC include și chestionarul [TIPI al lui Gosling, Rentfrow și Swann](https://gosling.psy.utexas.edu/scales-weve-developed/ten-item-personality-measure-tipi/), așa că am putut verifica ce combinații apar la aceiași participanți. Setul separat BIG5 conține 15.637 de combinații distincte de răspunsuri după filtrare. Nu include interese profesionale, așa că l-am exclus din calculul perechilor.

În datele RIASEC am păstrat persoanele între 18 și 95 de ani care au terminat partea de interese în 30–3.600 de secunde și au dat răspunsuri complete, valide și variate la fiecare chestionar. După eliminarea dublurilor pe baza celor 58 de răspunsuri au rămas 98.515 combinații distincte. Am inversat răspunsurile TIPI 2, 4, 6, 8 și 10. Din media fiecărei perechi am scăzut 4 și am împărțit la 3. Pentru fiecare interes am calculat media a opt răspunsuri, am scăzut 3 și am împărțit la 2. Am calculat corelația Pearson pe toate rândurile. Pentru numărarea semnelor din [survey-pairs.json](survey-pairs.json) am exclus rândurile cu scor exact la mijloc pe oricare dintre cele două axe.

De exemplu, în acest grup de voluntari corelația dintre energia socială și interesul pentru a-i ajuta pe alții a fost 0,238. Totuși, 23.063 de combinații au avut prima valoare sub mijlocul scalei și a doua deasupra. Am scris câte o poveste fictivă pentru fiecare combinație de semne, ca să includem și cazurile mai rare. Cifrele descriu acest eșantion. Nu completăm etichetele unei persoane folosind corelațiile.

## Ce se poate spune pe baza etichetelor

- Cele cinci teme de personalitate pornesc de la [indicatorii Big Five din IPIP](https://ipip.ori.org/newBigFive5broadKey.htm). IPIP publică [întrebările și scalele în domeniul public](https://ipip.ori.org/). Am simplificat unele concepte, în special cooperarea și exprimarea directă.
- Cele șase interese profesionale urmează [temele RIASEC ale lui Holland descrise de O*NET](https://www.onetcenter.org/IP.html). Am adăugat trei interese pentru timpul liber.
- Pentru profilul antreprenorial am folosit câteva idei din [EntreComp al Comisiei Europene](https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/entrecomp-entrepreneurship-competence-framework_en). Pentru prioritățile personale am folosit [teoria valorilor a lui Schwartz](https://doi.org/10.9707/2307-0919.1116). Capetele axelor din demo sunt alese de noi. Unele preferințe pot coexista.
- Munca, experiența în afaceri, perspectiva asupra lumii și interesele culturale sunt [grupări experimentale](../../../../../worlds/profiling/discovery/frameworks.json). Nu distribuim textele chestionarelor sau răspunsurile individuale. Sursele își păstrează propriile condiții de utilizare.

Etichetele reflectă interpretarea autorului și nu au fost verificate de evaluatori umani independenți. Performanța pe aceste replici arată cât de bine reproduce modelul interpretarea aleasă. Nu validează un test de personalitate. La evaluare folosim discuții separate și raportăm distinct indiciile ratate, semnele greșite, interpretările fără susținere și modificările nedorite.
