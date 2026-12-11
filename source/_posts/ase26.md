---
title: "ExplainBench: Evaluating Code Explanations from Agents"
layout: paper
tags:
  - paper
type: conference
venue: ASE'26
selected: true
tldr: >-
  ExplainBench measures how accurately coding agents explain both an intended
  change and what their patch actually does. Patch success and explanation
  quality rank agents differently, and an audit agent that runs extra tests
  improved explanations for every agent evaluated.
authors: "<b>Zhiyuan Pan</b>, Sungmin Kang, Imam Nur Bani Yusuf, Abhik Roychoudhury"
date: 2026-10-12 00:00:00
pdf: "https://arxiv.org/pdf/2607.26451"
code: "https://github.com/pan2013e/explainbench"
extra_links:
  - name: Project page
    url: "https://explainbench.github.io/"
  - name: arXiv
    url: "https://arxiv.org/abs/2607.26451"
  - name: Artifact
    url: "https://doi.org/10.5281/zenodo.19230708"
---

## Abstract

Large Language Model (LLM) agents have seen rapid adoption in software engineering. As agents take a greater role in the actual generation of code, they are making larger changes, spanning tens to hundreds of lines. This makes manual review of agent results increasingly infeasible, leading developers to turn to explanations to understand enacted changes. Despite this, there are no benchmarks that evaluate the trustworthiness of agent-generated explanations. To bridge this gap, we propose ExplainBench, a benchmark to automatically evaluate explanations from coding agents. ExplainBench is based on the intuition that informative explanations should enable an LLM to correctly answer questions, allowing quantitative comparison of explanation quality between agents. With this observation, we construct a suite of questions that evaluates whether explanations accurately describe (1) the intended behavior of buggy code and (2) the effect of applying the agent patch itself. Experiments first reveal that explanation quality is a distinct axis of agent evaluation: ExplainBench ranks agents differently from the widely-used SWE-bench Verified benchmark. A deeper breakdown of explanation quality in agents shows frequent problems in explanations, such that explanations often claim that a patch is correct when it is not. Based on this insight, we implement and evaluate an explanation audit agent which runs additional tests to validate and refine explanations. This agent improved the explanations of all evaluated agents, demonstrating agent explanations can be automatically made more trustworthy.

## In brief

- **The problem.** Agent patches now span tens to hundreds of lines, so developers increasingly rely on the agent's own explanation of what it changed. No benchmark measured whether those explanations can be trusted.
- **The idea.** A good explanation should let an LLM answer questions about the change correctly. ExplainBench asks about (1) the intended behavior of the buggy code and (2) the actual effect of the agent's patch, turning explanation quality into a number you can compare across agents.
- **What we found.** Explanation quality is its own axis: ExplainBench ranks agents differently from SWE-bench Verified. Explanations frequently claim a patch is correct when it is not.
- **A fix.** An explanation audit agent that runs extra tests to check and refine explanations improved the explanations of every agent we evaluated.

## Try it

The [ExplainBench CLI](https://github.com/explainbench/explainbench-cli) checks the format of a submission, runs a lite evaluation of patch explanations, and builds the question files needed for a full evaluation. The [replication package](https://github.com/pan2013e/explainbench) contains the dataset, evaluation scripts, and the audit agent from the paper.

**Cite as**

```bibtex
@inproceedings{pan2026explainbench,
  title={{ExplainBench}: Evaluating Code Explanations from Agents},
  author={Pan, Zhiyuan and Kang, Sungmin and Yusuf, Imam Nur Bani and Roychoudhury, Abhik},
  booktitle={Proceedings of the 41st IEEE/ACM International Conference on Automated Software Engineering (ASE)},
  year={2026},
}
```

## Links

- [Project page](https://explainbench.github.io/)
- [Full text (arXiv:2607.26451)](https://arxiv.org/abs/2607.26451)
- [Replication package (GitHub)](https://github.com/pan2013e/explainbench) · [archived on Zenodo](https://doi.org/10.5281/zenodo.19230708)
- [ExplainBench CLI](https://github.com/explainbench/explainbench-cli)
