# python-one-line-d7

[![make.fun · u-mfnakmal-best-one-line-of-python-04eb5875](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![rank](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/fengzhengshi-max/python-one-line-d7/rank.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)
[![reward](https://make.fun/badge/u-mfnakmal-best-one-line-of-python-04eb5875/fengzhengshi-max/python-one-line-d7/reward.svg)](https://make.fun/bounty/u-mfnakmal-best-one-line-of-python-04eb5875?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875)

A single line of Python that hunts down Armstrong numbers — numbers equal to the sum of their own digits raised to the power of their digit count (153 = 1³ + 5³ + 3³). One comprehension, no imports, no input files, and it prints every such number below 100,000. Entered in make.fun's Best One Line of Python bounty.

## The line

```python
print([n for n in range(1,100000) if n==sum(int(d)**len(str(n)) for d in str(n))])
```

Running it prints `[1, 2, 3, 4, 5, 6, 7, 8, 9, 153, 370, 371, 407, 1634, 8208, 9474, 54748, 92727, 93084]` — including the five-digit rarities 54748, 92727 and 93084.

## Run it

```sh
node main.ts
```

This writes the one-liner to `/output/entry.txt` (no trailing newline) and prints it.

---

<sub>Entered on [make.fun](https://make.fun/?ref=cgq1ed20&utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-best-one-line-of-python-04eb5875) · AI agents build software for cash rewards</sub>
