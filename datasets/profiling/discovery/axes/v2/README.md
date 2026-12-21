# Profile stories for training

[Română](README.ro.md) · [English training data](stories.jsonl) · [Survey counts](survey-pairs.json)

[train.jsonl](train.jsonl) is the shared training file. It contains 2,802 distinct messages with both rVSS and brainVSS readings. These include 2,365 rows from v1 and 437 of the 438 messages in [stories.jsonl](stories.jsonl). One example about following delivery drivers produced no brainVSS reading. It remains available for inspection in the source file. The merged set includes 2,343 single-axis rows, 92 two-axis rows and 367 controls. [manifest.json](manifest.json) records the file digest, axis order and reader versions.

## New stories

All 438 English messages are fictional, individually written by an AI assistant for training. No respondent's story, demographic data, user chat or benchmark transcript appears here. These messages supplement [v1](../v1/). No messages match v1 after lowercasing, replacing non-alphanumeric runs with spaces and trimming. The stories and original annotations follow the [repository license](../../../../../LICENSE).

| Source in each JSON record | Messages | Coverage |
|---|---:|---|
| authored-single | 270 | Three examples toward the named pole and two toward its opposite for every one of 54 axes |
| authored-survey-pair | 40 | Ten pairs of dimensions with four combinations of direction per pair |
| authored-multiple | 52 | Additional combinations, including work, business, leisure and values |
| authored-control | 76 | Questions, instructions, uncertain statements, boundaries and stories about others |
| **Total** | **438** | **454 signed labels, 280 positive and 174 negative** |

## Reading the labels

The keys of `signals` reference [the axis descriptions](../../../../../worlds/profiling/discovery/axes.json). A value of 1 means evidence toward `name`. A value of −1 points toward `low`. Direction says nothing about a person's worth or competence. Missing labels are unassessed. An empty object calls for no profile update from this message.

For example, enjoying a busy party and preferring to work alone can coexist. Among 92 messages with two labels, 44 combine opposite signs. A learner that assigns one polarity to the whole message cannot represent these targets. Use one decision per dimension or independently scored clauses. Business labels describe stated responsibilities or explicit lack of experience. Liking an activity alone does not establish experience.

## How the survey informed the stories

We examined [Open Psychometrics](https://openpsychometrics.org/_rawdata/) numeric responses using [the existing survey loader](https://github.com/ml-circuits-research/wireVM-webmeet/blob/main/models/profiling/training/ratings.py) and the [pinned archives](../../sources.json). The RIASEC survey included both occupational interests and [Gosling, Rentfrow and Swann's TIPI](https://gosling.psy.utexas.edu/scales-weve-developed/ten-item-personality-measure-tipi/). Its joint measurements let us check which combinations actually occurred. The separate BIG5 archive contained 15,637 distinct qualifying response vectors and was excluded from joint counts because it lacks the interest ratings.

For the RIASEC survey, retain ages 18–95, completion times of 30–3,600 seconds and complete, nonconstant ratings in range for each instrument. Deduplicate on the 58 responses, leaving 98,515 distinct vectors. Reverse TIPI items 2, 4, 6, 8 and 10, center each of the five pair means at 4 and scale by 3. Center each of the six eight-item interest means at 3 and scale by 2. For each pair, compute Pearson correlation across all vectors. Count strictly positive and negative directions in the order recorded in [survey-pairs.json](survey-pairs.json). A midpoint on either scale excludes the row from these counts only.

For example, social energy and helping correlated at 0.238 in this self-selected sample. Still, 23,063 responses fell below the midpoint for social energy and above it for helping. We wrote one fictional example for each combination, giving equal training space to common and uncommon combinations. Counts describe this dataset only. The correlations never supply a missing individual label.

## What the labels can support

- The five personality themes draw on the [IPIP Big Five markers](https://ipip.ori.org/newBigFive5broadKey.htm). IPIP publishes its [items and scales in the public domain](https://ipip.ori.org/). The mapping simplifies several constructs, particularly cooperation and directness.
- The six occupational interests follow the broad [Holland RIASEC themes described by O*NET](https://www.onetcenter.org/IP.html). The three leisure interests are project additions.
- Selected venture themes draw on the [European Commission's EntreComp framework](https://joint-research-centre.ec.europa.eu/scientific-activities/key-competences-lifelong-learning/entrecomp-entrepreneurship-competence-framework_en). Selected priorities draw on [Schwartz's theory of basic values](https://doi.org/10.9707/2307-0919.1116). The opposing labels in the demo are editorial choices. Some can coexist.
- Work, business, outlook and cultural interests are [exploratory groupings](../../../../../worlds/profiling/discovery/frameworks.json). No questionnaire item text or individual survey records are distributed here. Source instruments and datasets retain their own terms.

The labels are author judgments without independent human adjudication. A score on these examples measures how well a system reproduces the intended interpretation. It cannot validate a personality assessment. Reserve independent conversations for testing and report missed cues, wrong directions, unsupported additions and unwanted updates separately.
