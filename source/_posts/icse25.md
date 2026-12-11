---
title: "Reasoning Runtime Behavior of a Program with LLM: How Far Are We?"
layout: paper
tags:
  - paper
type: conference
venue: ICSE'25
selected: true
tldr: >-
  REval tests whether code models can reason about intermediate program
  behavior and answer related questions consistently. The models evaluated
  averaged 44.4% accuracy on runtime behavior reasoning and scored poorly
  on consistency.
authors: "Junkai Chen*, <b>Zhiyuan Pan</b>*, Xing Hu, Zhenhao Li, Ge Li, Xin Xia<br><small>* Equal Contribution</small>"
date: 2025-04-27 00:00:00
pdf: "/assets/icse25.pdf"
code: "https://github.com/pan2013e/dreval"
extra_links:
  - name: Leaderboard
    url: "https://r-eval.github.io"
  - name: Slides
    url: "/assets/icse25_talk.pdf"
  - name: DOI
    url: "https://doi.org/10.1109/ICSE55347.2025.00012"
---

## Abstract

Large language models for code (i.e., code LLMs) have shown strong code understanding and generation capabilities. To evaluate the capabilities of code LLMs in various aspects, many benchmarks have been proposed (e.g., HumanEval and ClassEval). Code reasoning is one of the most essential abilities of code LLMs (i.e., predicting code execution behaviors such as program output and execution path), but existing benchmarks for code reasoning are not sufficient. Typically, they focus on predicting the input and output of a program, ignoring the evaluation of the intermediate behavior during program execution, as well as the logical consistency (e.g., the model should not give the correct output if the prediction of execution path is wrong) when performing the reasoning. To address these problems, in this paper, we propose a framework, namely REval, for evaluating code reasoning abilities and consistency of code LLMs with program execution. We utilize existing code benchmarks and adapt them to new benchmarks within our framework. A large-scale empirical study is conducted and most LLMs show unsatisfactory performance on both Runtime Behavior Reasoning (i.e., an average accuracy of 44.4%) and Incremental Consistency Evaluation (i.e., an average IC score of 10.3). Evaluation results of current code LLMs reflect the urgent need for the community to strengthen the code reasoning capability of code LLMs. Our code, data and REval leaderboard are available at <https://r-eval.github.io>.

## In brief

- **Question.** Can a code model reason about what happens during program execution and give answers that agree with one another?
- **Approach.** REval adapts existing code benchmarks to ask about runtime behavior, including execution paths and intermediate values, and evaluates consistency across related answers.
- **Results.** The evaluated models averaged 44.4% on runtime behavior reasoning and had an average incremental consistency score of 10.3.

## Resources

The [REval leaderboard](https://r-eval.github.io/) compares the evaluated models. The [repository](https://github.com/pan2013e/dreval) provides the code and data, and the [conference slides](/assets/icse25_talk.pdf) explain the tasks and results.

## Citation

```bibtex
@inproceedings{11029885,
  author = { Chen, Junkai and Pan, Zhiyuan and Hu, Xing and Li, Zhenhao and Li, Ge and Xia, Xin },
  booktitle = { 2025 IEEE/ACM 47th International Conference on Software Engineering (ICSE) },
  title = {{ Reasoning Runtime Behavior of a Program with LLM: How Far are We? }},
  year = {2025},
  pages = {1869-1881},
  keywords = {Code Reasoning, Large Language Model, Benchmark},
  doi = {10.1109/ICSE55347.2025.00012},
  url = {https://doi.ieeecomputersociety.org/10.1109/ICSE55347.2025.00012},
  publisher = {IEEE Computer Society},
  address = {Los Alamitos, CA, USA},
  month = May
}
```
