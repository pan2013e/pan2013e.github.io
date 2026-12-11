---
title: "Code Review Agent Benchmark"
layout: paper
tags:
  - paper
type: preprint
venue: arXiv:2603.23448
authors: "Yuntong Zhang, <b>Zhiyuan Pan</b>, Imam Nur Bani Yusuf, Haifeng Ruan, Ridwan Shariffdeen, Abhik Roychoudhury"
date: 2026-03-24 17:19:32
pdf: "https://arxiv.org/pdf/2603.23448"
extra_links:
  - name: arXiv
    url: "https://arxiv.org/abs/2603.23448"
  - name: Dataset & code
    url: "https://github.com/c-CRAB-Benchmark/dataset"
---

## Abstract

Software engineering agents have shown significant promise in writing code. As AI agents permeate code writing, and generate huge volumes of code automatically -- the matter of code quality comes front and centre. As the automatically generated code gets integrated into huge code-bases -- the issue of code review and broadly quality assurance becomes important. In this paper, we take a fresh look at the problem and curate a code review dataset for AI agents to work with. Our dataset called c-CRAB (pronounced see-crab) can evaluate agents for code review tasks. Specifically given a pull-request (which could be coming from code generation agents or humans), if a code review agent produces a review, our evaluation framework can asses the reviewing capability of the code review agents. Our evaluation framework is used to evaluate the state of the art today -- the open-source PR-agent, as well as commercial code review agents from Devin, Claude Code, and Codex.

Our c-CRAB dataset is systematically constructed from human reviews -- given a human review of a pull request instance we generate corresponding tests to evaluate the code review agent generated reviews. Such a benchmark construction gives us several insights. Firstly, the existing review agents taken together can solve only around 40% of the c-CRAB tasks, indicating the potential to close this gap by future research. Secondly, we observe that the agent reviews often consider different aspects from the human reviews -- indicating the potential for human-agent collaboration for code review that could be deployed in future software teams. Last but not the least, the agent generated tests from our data-set act as a held out test-suite and hence quality gate for agent generated reviews. What this will mean for future collaboration of code generation agents, test generation agents and code review agents -- remains to be investigated.

## In brief

- **Question.** Can coding agents review real pull requests and identify issues that can be checked by executable tests?
- **Approach.** c-CRAB builds benchmark tasks from human code reviews and uses tests to assess issues raised by review agents.
- **Results.** The evaluated agents collectively solved around 40% of benchmark tasks. Agent and human reviews often covered different aspects of the same change.

## Resources

The [c-CRAB replication package](https://github.com/c-CRAB-Benchmark/dataset) provides the released benchmark data, evaluation pipeline, and instructions for running the experiments.

## Citation

```bibtex
@misc{zhang2026codereviewagentbenchmark,
  title={{Code Review Agent Benchmark}},
  author={Yuntong Zhang and Zhiyuan Pan and Imam Nur Bani Yusuf and Haifeng Ruan and Ridwan Shariffdeen and Abhik Roychoudhury},
  year={2026},
  eprint={2603.23448},
  archivePrefix={arXiv},
  primaryClass={cs.SE},
  url={https://arxiv.org/abs/2603.23448},
}
```
