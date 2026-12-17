# AI Engineering Lab

**Taha Asadi · December 2026** · [Interactive evaluation](https://tahaasadi.com/lab/evaluation/) · [Similarity demo](https://tahaasadi.com/lab/set-similarity/)

A stricter cutoff can make the remaining answers less accurate. In this eight-case example, raising the threshold from 70 to 85 drops accuracy from 80% to 66.7%. The wrong date scores 91, so it survives while two correct answers disappear.

[![Interactive evaluation showing answers, errors and abstentions](preview.jpg)](https://tahaasadi.com/lab/evaluation/)

## Reproduce it

Run with Node.js 22 or later. No installation, API key or network connection is needed.

```sh
node experiment.mjs
node --test
```

| Minimum score | Returned | Wrong | Accuracy on returned answers |
| --- | ---: | ---: | ---: |
| 70 | 5/8 | 1 | 80% |
| 85 | 3/8 | 1 | 66.7% |
| 92 | 2/8 | 0 | 100% |
| 100 | 0/8 | 0 | Undefined |

```mermaid
flowchart LR
  A[Scored examples] --> B{Meets threshold?}
  B -->|Yes| C[Compare answer to label]
  B -->|No| D[Count abstention]
  C --> E[Accuracy and coverage]
  D --> E
```

The scores are synthetic ranking signals. No model performance is implied. With real data I would separate calibration from evaluation, measure harm by task, and inspect disagreements before choosing a cutoff. For the date error, test filtering by release ID before withholding more answers.

## A second failure mode

The Jaccard experiment assigns identical scores to sentences with the same word set, even when swapping subject and object reverses the meaning. See [the worked comparison](https://tahaasadi.com/research/overlap/).

[lab.mjs](lab.mjs) contains the independent reference functions. [Evaluation.astro](Evaluation.astro) and [Demo.astro](Demo.astro) are snapshots of the interactive portfolio components. They inherit styles from the website.

## License

Original code © 2026 Taha Asadi, released under the [MIT License](LICENSE). Third-party dependencies retain their own terms. Website screenshots and portraits are excluded from the code license.
