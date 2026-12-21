# Comprehensive dataset — plan pentru review

**Stare: propunere, 18 decembrie 2026, 22:15.** Scrisă de sesiunea de review, la cererea proprietarului.
Nu e aprobată. Nimic din ea nu se execută până la review-ul proprietarului, iar un agent de cod pornește de aici
doar după aprobare. Directorul conține deocamdată doar acest fișier și nicio dată.

Unde am rămas, pe scurt, e în [secțiunea 11](#11-unde-am-rămas-18-decembrie-seara).

## 1. Pe scurt

- **Problema.** Datele de antrenare de acum nu seamănă cu folosirea reală și nu îi dau modelului contextul pe care
  îl are într-o conversație adevărată.
- **Propunerea.** Un singur set de date, construit din conversații întregi, în limbaj liber, cu lumea reală a
  conversației la fiecare decizie, cu acoperire planificată dinainte și cu fiecare etichetă verificată de executor.
- **Primul experiment.** O curbă de învățare pe limbaj liber. Arată dacă toolVSS și wireVSS pot învăța din astfel de
  date și de câte e nevoie, înainte să cheltuim pe volum.

## 2. De unde pornim (măsurat pe 18 decembrie)

Cifrele de reușită sunt ale sesiunii de lucru, din `PLAN.md` în sop-wireVM. Numărătorile pe texte și programe sunt ale
sesiunii de review, făcute direct pe fișierele din acest repo.

| Ce | Valoare |
|---|---|
| Modelele din demo pe testul generat | desen 77–84%, dialog 61–68% |
| Aceleași modele pe 515 cereri formulate liber (panoul Sol), cu starea proprie | circa 10% |
| La fel, cu starea corectă dată înaintea fiecărei cereri | 27–30% |
| Pe panoul Sol, wireVSS: referințe la ceva spus înainte | 5 din 146 |
| Pe panoul Sol, wireVSS: corecturi / reveniri la subiect | 0 din 39 / 0 din 79 |
| Sesiuni de 12 ture rezolvate integral | 0 din 240 |
| Cereri libere cu text identic cu unul de antrenare | 0 din 670 |
| Cereri libere cu aceeași frază, doar cu alte nume și valori | 3,7% |
| Cereri libere cu cel puțin un cuvânt nevăzut la antrenare | 52% |
| Cereri cu 3 sau mai multe apeluri: antrenare / cereri libere | 33% / 74% |
| Cereri cu 5 sau 6 apeluri: antrenare / cereri libere | 0 / 8,7% |
| „Care e numele lui?” și întrebările de același fel | 28.437 de exemple, 28 de texte |
| Rezolvarea pronumelor | 34.083 de exemple, 647 de texte |
| Situații din catalog fără niciun exemplu de antrenare | 56 din 281 |
| Exemple cu cel puțin zece schimburi înainte și peste 100 de fire de stare | 2,14% cumulat, toate adăugate la sfârșit |
| Aceleași exemple în testul obișnuit | 0 din 28.972 |

Un rezultat încurajator, de la 21:59: cu 680 de exemple de cereri duble în lumi lungi, wireVSS a trecut de la 38 la 175
din 216 cereri duble rezolvate cu starea corectă, inclusiv pe formulări nevăzute. Deci modelul învață un comportament
nou când primește exemple corecte, cu contextul lor. toolVSS nu a învățat (95 → 7).

## 3. Ce e incoerent în felul în care facem date acum

1. **Nu există o singură definiție a exemplului.** În `dataset/assistant` sunt circa 60 de module, făcute pe rând,
   fiecare pentru o ipoteză, cu formate și reguli diferite. Nimeni nu poate spune dintr-o privire ce învață modelul.
2. **Contextul de la antrenare nu e cel de la folosire.**
   - Lumile sunt scurte: starea are la mediană 12 fire și cel mult 32, iar cele mai multe sesiuni au o singură cerere.
   - Lumile lungi sunt lipite din comenzi și fapte fără legătură între ele (50.459 de intrări, 9.099 de texte).
     Ele învață modelul să ignore o tablă plină, nu să folosească ce s-a spus.
   - Lumile lungi intră doar într-o continuare scurtă la sfârșitul antrenării.
   - Starea vine mereu din programele de referință. La folosire, modelul trăiește în lumea făcută de el, cu greșelile lui.
   - Un refuz al executorului nu se vede în fire, deci repararea nu se poate învăța.
3. **Ce situații apar e hotărât de generatoare, nu de ce fac oamenii.** De exemplu, nicio cerere din bază nu creează
   două noduri, iar cererile compuse, selecțiile și reluările lipsesc.
4. **Limbajul vine din șabloane.** De aici cele 28 de texte pentru 28.437 de exemple.
5. **Vocabularul e din liste fixe.** Aceleași etichete și aceleași roluri în antrenare și în scopurile simulărilor.
6. **Alegem și măsurăm pe aceleași generatoare.** Câștigurile de pe testul generat nu s-au văzut pe cererile libere.
7. **Aceeași cerere are uneori mai multe programe corecte.** Modelul primește atunci două ținte pentru aceeași intrare.

## 4. Principii

- **P1. Unitatea e conversația.** Fiecare exemplu aparține unei conversații care începe de la zero. Starea dinaintea
  fiecărei decizii e produsă de executor din turele anterioare ale aceleiași conversații și trece prin același cod care
  construiește intrarea la rulare. Nu lipim lumi din alte sesiuni și nu umplem starea.
- **P2. Contextul lung vine din conversații lungi.** Cu dependențe reale: referințe la ceva spus înainte, corecturi,
  reveniri după o întrerupere, întrebări rămase deschise.
- **P3. Acoperirea se planifică dinainte.** Un catalog de situații, încrucișat cu felul formulării, cu adâncimea
  contextului și cu vocabularul. Țintele se declară înainte de generare, iar golurile se raportează.
- **P4. Limbajul e liber.** Scris de LLM-uri în rolul omului, cu mai multe modele și stiluri, plus reformulări libere
  ale cererilor deja verificate. Șabloanele rămân o parte mică, pentru regresie.
- **P5. Fiecare etichetă e verificată.** Efectul de către executor, scopul conversației pe stare, fiecare tură de un
  LLM judecător, iar un eșantion de un om. Pentru aceeași stare, cerere și efect există un singur program, ales după o
  regulă declarată.
- **P6. Și lumea făcută de model.** Într-o etapă ulterioară, rulăm modelele mici în aceleași conversații și păstrăm
  stările în care ajung, cu continuarea corectă. Dacă vrem exemple de reparare, refuzul devine un fir vizibil.
- **P7. Vocabularul vine din bibliotecă.** Mii de substantive, roluri și locuri din lumile de cunoaștere, nu din
  listele de acum. Ce înseamnă un cuvânt nevăzut îi spune modelului un tool, prin fire cu sursă.
- **P8. Împărțiri independente.** Antrenarea, dezvoltarea și testul diferă prin conversații, scopuri, vocabular și
  modelul care joacă omul. Un set de confirmare rămâne sigilat. Conversațiile proprietarului sunt doar probă privată.
- **P9. Un format, un manifest, proveniență.** Model, prompt, cost, dată, versiunea executorului și a cititorului,
  verificare prin reluare. Modulele vechi rămân ca istoric. Nu se șterge nimic.
- **P10. Regula despre LLM-uri.** LLM-urile sunt permise la date și la judecată. toolVSS și wireVSS nu folosesc niciun
  LLM la rulare.
- **P11. Fără praguri alese din burtă.** Mărimile se fixează din costul măsurat și din curba de învățare.

Setul păstrează lumea întreagă la fiecare decizie. Ce primește modelul din ea (fereastra de 256, una mai mare sau un
tool care aduce doar partea relevantă) hotărăște constructorul de context, care are versiune. Datele nu se taie.

## 5. Ce conține setul

Pornim de la formatul modulelor `simulated-conversation-*`, cel mai complet de acum. El ține deja, pentru fiecare
decizie, lumea publică și lumea salvată, înainte și după.

| Tabel | Ce ține |
|---|---|
| `sessions` | conversația, scopul, modelele folosite, împărțirea |
| `objectives` | scopul privat al omului simulat și verificările pe stare |
| `turns` | cererea, firele de sintaxă, programul confirmat, răspunsul livrat |
| `steps` | fiecare decizie, inclusiv cele refuzate, cu motivul |
| `contexts` | lumea dinaintea și de după fiecare decizie |
| `reviews` | verdictul pe tură: bun, greșit, ambiguu, cu motiv |
| `tags` | situațiile din catalog atinse de fiecare tură |
| `lineage` | pentru reformulări: tura din care provin |
| `prompts`, `catalog`, `manifest`, `edition.json` | proveniență și verificare |

Un exemplu de antrenare e un rând din `contexts` împreună cu următoarea decizie confirmată.

## 6. Cum se produce

- **A. Catalogul și țintele.** Pornim de la cele 281 de rânduri din `experiments/use_cases` (sop-wireVM) și adăugăm
  situațiile de conversație: referință la ceva spus înainte, corectură, revenire după întrerupere, cerere compusă,
  selecție, reluare, clarificare, cunoaștere amestecată cu fapte personale, tablă mare. Fiecare situație are o
  definiție observabilă pe program și pe stare.
- **B. Scopuri private.** Generate din scheme și din bibliotecă: o diagramă de obținut, fapte de spus despre oameni și
  lucruri, întrebări cu răspuns cunoscut. Scopurile cer dependențe între ture, ca să apară context folosit.
- **C. Conversații simulate.** Un LLM joacă omul, vede răspunsul și diagrama, nu vede erori interne. Un LLM profesor
  (Terra sau Sol) alege apelurile, fără acces la scop. Executorul ține lumea. Acceptarea se face pe tură. Buclele de
  refuzuri se opresc.
- **D. Reformulări.** Pentru ture deja verificate, un LLM rescrie cererea liber. Starea și programul rămân aceleași,
  iar cititorul și executorul verifică dovezile și efectul. E drumul cel mai ieftin spre varietate de limbaj.
- **E. Lumea modelului** (după primul experiment). Vezi P6.
- **F. Review.** Doi judecători LLM și un eșantion citit de om. Dezacordurile se păstrează.
- **G. Formă unică și împachetare.** Un program pe efect, manifest, reluare completă.
- **H. Rapoarte.** Acoperirea față de ținte; varietatea (texte, fraze fără nume și valori, vocabular față de bază);
  contextul (adâncime, mărimea stării, de la ce distanță e folosit un fapt, câte decizii încap în fereastră); costul.

## 7. Seturile de evaluare

- Un set de dezvoltare și un set de test din conversații libere, făcute cu alt model în rolul omului și cu alte scopuri
  decât antrenarea. Un set de confirmare sigilat, rulat o singură dată la sfârșitul unei runde.
- Rezultate pe categorii: cerere simplă, referință, corectură, revenire, cerere compusă, selecție, reluare.
- Trei cifre raportate mereu împreună: cu starea proprie, cu starea corectă dată înainte, și corectitudinea afirmației
  sau a răspunsului nou.
- Testul generat de acum rămâne doar control de regresie. Modelele nu se mai aleg pe el.

## 8. Primul experiment pentru agentul de cod

Întrebarea: pot modelele mici să învețe limbaj liber din date verificate, și de câte e nevoie?

1. Fixează măsura: panoul Sol existent (`simulated-conversation-human-sol-new-dialogue-transfer-v1`) și un panou nou,
   sigilat.
2. Produ date libere prin etapele C și D, pentru toate situațiile din catalog, începând cu cele cu puține texte.
   Vocabularul vine din bibliotecă.
3. Antrenează de la început, nu ca o continuare, la câteva volume fixate dinainte după cost (de exemplu de 1, 10 și
   100 de ori cât există acum), cu ponderea datelor libere declarată. Ambele modele, aceeași inițializare.
4. Al doilea braț, în aceeași grilă: observații despre cuvinte date de un tool (categoria din bibliotecă sau WordNet,
   sinonimele cuvintelor declarate ale câmpurilor), ca fire cu sursă.
5. Citește curba pe panoul Sol, pe categorii. Dacă urcă odată cu volumul, știm câte date trebuie. Dacă rămâne plată
   în ambele brațe, modelelor mici le lipsește cunoașterea limbii și se propune reluarea toolLLM.

## 9. Ce nu face planul

- Nu promite un procent. Stabilește cum aflăm, ieftin, dacă drumul duce undeva.
- Nu schimbă modelele din demo și nu șterge modulele existente.
- Nu hotărăște toolurile care lipsesc. Lacunele de tooluri găsite pe drum se raportează separat.
- Un om simulat nu e un om real. Conversațiile proprietarului rămân proba finală.

## 10. Decizii pentru proprietar

1. Numele și locul: `comprehensive-dataset/` în rădăcina acestui repo, cu datele viitoare tot aici?
2. Ce modele joacă omul și profesorul, și ce buget are primul lot.
3. Meniul pe care se generează: cel de 66 sau unul unificat cu selecții și întrebări, cu un singur drum pe situație.
4. Contextul: fereastra de 256, una de 512 (o decizie wireVSS durează 3,65 s pe procesor la 477 de poziții) sau un
   tool care aduce doar partea relevantă din stare.
5. Cât din datele generate vechi rămâne în antrenare.
6. Dacă etapa E (lumea făcută de model) intră în prima versiune.
7. Dacă toolLLM se reia ca al treilea model antrenat pe același set.

## 11. Unde am rămas (18 decembrie, seara)

- **Repo-uri.** sop-wireVM `main` la `37df9e28`, acest repo la `318d4f2`, ambele de la 21:59. Testele din sop-wireVM
  treceau la `cc223459` (74 Python, 37 JavaScript).
- **Demo.** toolVSS „roles” și wireVSS „steps” (ediția `ce85e76758bfaa5d`), cu meniul de 66 de operații.
- **Ultimul rezultat al sesiunii de lucru.** Cererile duble de la secțiunea 2. Variantele nu au intrat în demo, fiindcă
  pierd pe dezvoltarea generată.
- **Review-uri.** Cel de la 19:10 e în `review-feedback.md` (sop-wireVM) și are răspuns în `PLAN.md`. Cel despre
  reprezentativitatea datelor, de la 21:55, a fost dat proprietarului în conversație și nu a ajuns încă la sesiunea
  de lucru. Acest plan îl înlocuiește.
- **Propuneri deschise, nehotărâte.** Un singur drum pe situație în meniul de antrenare; reluarea după întrerupere
  pentru orice operație; fereastra de 512 sau context selectiv; toolLLM e oprit; ramurile
  `experiments/second-opinion`, `experiments/permuted-declarations` și `experiments/language-recovery` din sop-wireVM
  nu sunt unite în `main`.
- **Pasul următor, după weekend.** Proprietarul face review la acest plan. Apoi un agent de cod pornește cu secțiunea 8.
