# Open questions v1

Keep this optional 95-operation edition separate from the 66-operation releases. [Implementation, checks and counts by family](https://github.com/ml-circuits-research/sop-wireVM/tree/050d3279/experiments/questions/training).

The [manifest](manifest.csv) locates 2,976 training requests, 372 development requests and 372 test requests. The scenarios cover zero to three intervening turns, multiple questions, old answers, invalidations, cancellations and confirmations. Rebuild state by executing earlier turns in order. The expected last result is insufficient for questions with multiple answers. The checker also reconstructs the delivered messages and verifies the individual facts.
