---
title: "CATCODER: Repository-Level Code Generation with Relevant Code and Type Context"
layout: paper
tags:
  - paper
type: journal
venue: TOSEM
authors: "<b>Zhiyuan Pan</b>, Xing Hu, Xin Xia, Xiaohu Yang"
date: 2025-11-14 00:00:00
pdf: "/assets/tosem25.pdf"
code: "https://github.com/pan2013e/catcoder"
extra_links:
  - name: DOI
    url: "https://doi.org/10.1145/3779217"
---

## Abstract

Large language models (LLMs) have demonstrated remarkable capabilities in code generation tasks. However, repository-level code generation presents unique challenges, particularly due to the need to utilize information spread across multiple files within a repository. Specifically, successful generation depends on a solid grasp of both general, context-agnostic knowledge and specific, context-dependent knowledge. While LLMs are widely used for the context-agnostic aspect, existing retrieval-based approaches sometimes fall short as they are limited in obtaining a broader and deeper repository context. In this paper, we present CatCoder, a novel code generation framework designed for statically typed programming languages. CatCoder enhances repository-level code generation by integrating relevant code and type context. Specifically, it leverages static analyzers to extract type dependencies and merges this information with retrieved code to create comprehensive prompts for LLMs. To evaluate the effectiveness of CatCoder, we adapt and construct benchmarks that include 199 Java tasks and 90 Rust tasks. The results show that CatCoder outperforms the RepoCoder baseline by up to 14.44% and 17.35%, in terms of compile@𝑘 and pass@𝑘 scores. In addition, the generalizability of CatCoder is assessed using various LLMs, including both code-specialized models and general-purpose models. Our findings indicate consistent performance improvements across all models, which underlines the practicality of CatCoder. Furthermore, we evaluate the time consumption of CatCoder in a large open source repository, and the results demonstrate the scalability of CatCoder.

## In brief

- **Question.** How much does information about related types help a model generate code that works within an existing repository?
- **Approach.** CatCoder combines retrieved source code with type dependencies extracted by static analysis and supplies both as context when generating code.
- **Results.** Across benchmarks of 199 Java tasks and 90 Rust tasks, the study reports gains over RepoCoder of up to 14.44% on compile@k and 17.35% on pass@k.

## Resources

The [CatCoder repository](https://github.com/pan2013e/catcoder) contains the implementation. The [journal paper](https://doi.org/10.1145/3779217) describes the benchmark construction, results across models, and analysis of runtime costs.

## Citation

```bibtex
@article{10.1145/3779217,
author = {Pan, Zhiyuan and Hu, Xing and Xia, Xin and Yang, Xiaohu},
title = {CATCODER: Repository-Level Code Generation with Relevant Code and Type Context},
year = {2025},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
issn = {1049-331X},
url = {https://doi.org/10.1145/3779217},
doi = {10.1145/3779217},
journal = {ACM Trans. Softw. Eng. Methodol.},
month = dec,
keywords = {Large Language Model, Code Generation, Repository Context}
}
```
