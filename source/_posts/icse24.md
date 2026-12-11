---
title: "PPT4J: Patch Presence Test for Java Binaries"
layout: paper
tags:
  - paper
type: conference
venue: ICSE'24
authors: "<b>Zhiyuan Pan</b>, Xing Hu, Xin Xia, David Lo, Xiaohu Yang"
date: 2024-04-14 00:00:00
pdf: "/assets/icse24.pdf"
code: "https://github.com/pan2013e/ppt4j"
extra_links:
  - name: Slides
    url: "/assets/icse24_talk.pdf"
  - name: DOI
    url: "https://doi.org/10.1145/3597503.3639231"
---

## Abstract

The number of vulnerabilities reported in open source software has increased substantially in recent years. Security patches provide the necessary measures to protect software from attacks and vulnerabilities. In practice, it is difficult to identify whether patches have been integrated into software, especially if we only have binary files. Therefore, the ability to test whether a patch is applied to the target binary, a.k.a. patch presence test, is crucial for practitioners. However, it is challenging to obtain accurate semantic information from patches, which could lead to incorrect results.

In this paper, we propose a new patch presence test framework named Ppt4J (Patch Presence Test for Java Binaries). Ppt4J is designed for open-source Java libraries. It takes Java binaries (i.e. bytecode files) as input, extracts semantic information from patches, and uses feature-based techniques to identify patch lines in the binaries. To evaluate the effectiveness of our proposed approach Ppt4J, we construct a dataset with binaries that include 110 vulnerabilities. The results show that Ppt4J achieves an F1 score of 98.5% with reasonable efficiency, improving the baseline by 14.2%. Furthermore, we conduct an in-the-wild evaluation of Ppt4J on JetBrains IntelliJ IDEA. The results suggest that a third-party library included in the software is not patched for two CVEs, and we have reported this potential security problem to the vendor.

## In brief

- **Question.** Can you tell whether a security patch is present when all you have is a compiled Java library?
- **Approach.** PPT4J compares features derived from the source patch with features in JVM bytecode to determine whether the patched lines are present.
- **Results.** On a dataset covering 110 vulnerabilities, PPT4J reached an F1 score of 98.5%. The study also used it to assess third-party libraries bundled with IntelliJ IDEA.

## Resources

The [PPT4J repository](https://github.com/pan2013e/ppt4j) contains the implementation. The [conference slides](/assets/icse24_talk.pdf) walk through the motivating problem and evaluation.

## Citation

```bibtex
@inproceedings{10.1145/3597503.3639231,
  author = {Pan, Zhiyuan and Hu, Xing and Xia, Xin and Lo, David and Yang, Xiaohu},
  title = {{PPT4J: Patch Presence Test for Java Binaries}},
  year = {2024},
  isbn = {9798400702174},
  publisher = {Association for Computing Machinery},
  address = {New York, NY, USA},
  url = {https://doi.org/10.1145/3597503.3639231},
  doi = {10.1145/3597503.3639231},
  booktitle = {Proceedings of the IEEE/ACM 46th International Conference on Software Engineering},
  articleno = {225},
  numpages = {12},
  keywords = {patch presence test, binary analysis, software security},
  location = {Lisbon, Portugal},
  series = {ICSE '24}
}
```
