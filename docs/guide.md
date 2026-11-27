# 考试指南

## 2026 期末考试安排

| 项目 | 安排 |
|---|---|
| 日期 | 2026 年 12 月 12 日（周六） |
| 时间 | 4:30pm – 7:00pm（2.5 小时）；**4:15pm 前到场**，4:30pm 准时开考 |
| 地点 | LT A（Lift 19），Academic Building |
| 形式 | 线下（face-to-face on-site）考试 |
| 范围 | Lecture Notes No. 1–19、所有 In-class Exercises、所有 HWs |
| 查卷（可选） | 2026 年 12 月 15 日（周二）11:30am – 12:30pm，Room 1409（Lift 25/26），Academic Building |

<span class="countdown" data-countdown="2026-12-12T16:30:00+08:00"></span>

!!! warning "可以带什么"
    根据课件 [L01 Slide 12](lectures/L01-overview.md#s12)：**线下考试，可以带计算器**，型号须在香港考评局 (HKEAA) 认可的计算器清单（CAL2026）内，记得提前准备。课件没有提到能否带 cheat sheet，以老师通知为准。期末考试占总成绩 **40%**（[L01 Slide 4](lectures/L01-overview.md#s4)：Assignment 30%、Project 30%、Final Exam 40%）。

## 历年试卷形式对比

| 年份 | 形式 | 时长 | 题量与分值 | 本站页面 |
|---|---|---|---|---|
| 2022 | 线下 | 2.5 小时 | 8 题 × 25 分 = 200 | [Final 2022](papers/final-2022.md) |
| 2020 | 线上开卷 | 2 小时 | 10 题 × 20 分 = 200 | [Final 2020](papers/final-2020.md) |
| 2019 | 线上开卷 | 2 小时 | 10 题 × 20 分 = 200 | [Final 2019](papers/final-2019.md) |

2026 年同样是线下、2.5 小时，**最接近 2022 年的形式**（约 8 道大题，每题约 25 分，平均每题不到 19 分钟）。

## 历年 Final 考点分布（高频优先） { #topics }

| 知识点 | 2019 | 2020 | 2022 | 频率 | 章节 |
|---|---|---|---|---|---|
| FP-growth（FP-tree、条件 FP-tree、频繁项集） | Q2 | Q1 | Q2 | ★★★ 每年都考 | [L03](lectures/L03-fp-tree.md) |
| 子空间聚类（dense unit、熵、链式法则证明） | Q9(b) | Q8 | Q5 | ★★★ 每年都考 | [L07](lectures/L07-subspace-clustering.md) |
| 数据仓库 view 选择 / 贪心物化 / 由 view 推导查询 | Q8(a) | Q4 | Q6 | ★★★ 每年都考 | [L12](lectures/L12-data-warehouse.md) |
| RNN / GRU 前向计算、为什么需要 RNN | Q5 | Q6 | Q3(a)、Q4 | ★★★ | [L11](lectures/L11-rnn.md) |
| 分类：决策树（ID3/CART/Gini）、贝叶斯网络、kNN、集成 | Q3(b)、Q4(b)、Q9(a) | Q2、Q7 | — | ★★★ | [L08](lectures/L08-classification.md) |
| Apriori / 关联规则（support、confidence） | Q1 | Q2（部分） | Q1 | ★★ | [L02](lectures/L02-association-rules.md) |
| SVM（为什么最小化 $\lVert w\rVert^2$、QP 形式、线性 SVM 求解） | Q8(b) | Q6 | Q3(b) | ★★ | [L09](lectures/L09-svm.md) |
| 神经网络（单神经元训练，sigmoid / tanh） | Q3(a) | Q6 | — | ★★ | [L10](lectures/L10-neural-network.md) |
| 层次聚类 / dendrogram / DBSCAN | Q4(a) | Q3、Q5 | — | ★★ | [L04](lectures/L04-clustering.md)、[L05](lectures/L05-other-clustering.md) |
| Hoeffding tree（数据流上的决策树） | Q7(b) | — | Q8(b) | ★★ | [L14](lectures/L14-other-data-stream.md) |
| 数据流（Space-Saving、滑动窗口） | Q10 | — | — | ★ | [L13](lectures/L13-data-stream.md) |
| PageRank / 随机游走 / hitting time | — | Q9 | Q7(a–d) | ★★ | [L15](lectures/L15-web-databases.md)、[L16](lectures/L16-graph-advanced.md) |
| GNN（GCN 一层计算） | — | — | Q7(e) | ★ | [L17](lectures/L17-gnn.md) |
| Skyline（2026 课件只在 L19 提到） | Q6、Q7(a) | Q10 | Q8(a) | ★★（历年常考，今年课件没有详细讲） | [L19](lectures/L19-advanced-topics.md) |

!!! tip "2026 新内容"
    L17 GNN、L18 Vector Database（乘积量化 PQ）是近年新增的内容。2026 HW3 Q5 和 25 Nov 的课堂练习都考了 PQ，复习时不要漏掉。

## 答题策略

1. **先抄题给的精度**：历年试卷会写明保留 4 位或 6 位小数，中间结果多保留几位，最后再四舍五入。
2. **过程分**：计算题把每一步写出来，包括表格、候选集、树、矩阵。官方解答都是逐步列出的。
3. **固定套路**：FP-growth、Apriori、子空间聚类、view 贪心选择、GRU 前向、Hoeffding bound 都有固定格式。本站解析末尾的「考场标准答法（English）」可以直接参考。
4. **证明题**：子空间聚类的链式法则证明、Skyline 的交集证明在历年中反复出现，要背熟结构。
5. **时间分配**：2.5 小时约 8 道大题，先做熟悉的固定套路题，最后再处理证明和开放题。

## 资料说明与来源标注 { #sources }

本站内容全部来自以下课程资料。今年（2026）的资料与历年资料分开标注。

| 资料 | 年份 | 内容 | 本站处理方式 | 徽章 |
|---|---|---|---|---|
| Lecture Notes No. 1–19（课件） | 2026 | 19 份 PPT，共 818 页 | 每个 PPT 一个页面，逐页精讲 | — |
| HW1、HW2（题目 + 官方解答） | 2026 | 各 5 题 × 20 分 | 嵌入对应章节，按官方解答讲解 | <span class="src src-hw26">2026 HW</span> <span class="ans ans-official">有官方解答</span> |
| HW3（题目，官方解答未发布） | 2026 | 数据仓库、数据流、HITS、乘积量化 | 嵌入对应章节，本站求解并复核 | <span class="src src-hw26">2026 HW</span> <span class="ans ans-site">本站解答（无官方答案）</span> |
| 课上手写笔记 WrittenNotes（24 份，9 Sept – 27 Nov） | 2026 | 课堂练习的老师解答 + 课上补充讲解 | 练习嵌入对应章节；补充讲解以「2026 课上老师补充」引用块放在相应课件页后 | <span class="src src-ex26">2026 课堂练习</span> |
| 历年作业题库（3 份，含官方解答） | 历年 | 关联规则与聚类 / 子空间与分类 / 数据流与其他专题 | 与 2026 题重复的只保留 2026 版本，其余嵌入对应章节 | <span class="src src-hwpast">历年作业</span> |
| 历年课堂练习 EX01–EX12（含参考解答） | 2019（EX12 为 2022） | 每章一份课堂练习 | 与 2026 课堂练习重复的只保留 2026 版本 | <span class="src src-expast">历年课堂练习</span> |
| Final 2019（题目 + 参考解答） | 2019 | 10 题 × 20 分，2 小时，线上开卷 | 单独成页 | <span class="src src-final">历年 Final</span> <span class="ans ans-official">有官方解答</span> |
| Final 2020（仅题目） | 2020 | 10 题 × 20 分，2 小时，线上开卷 | 单独成页，本站求解并复核 | <span class="src src-final">历年 Final</span> <span class="ans ans-site">本站解答（无官方答案）</span> |
| Final 2022（仅参考解答） | 2022 | 8 题 × 25 分，2.5 小时，线下 | 单独成页，题干根据参考解答还原 | <span class="src src-final">历年 Final</span> <span class="ans ans-official">有官方解答</span> |
| 学长版 Cheat Sheet | 2022 | 2 页公式汇总 | 作为速查参考 | — |

### 处理原则

- **官方答案为准**：作业官方解答、老师课上手写解答、历年 Final 参考解答都按原样讲解，并补全中间步骤和背后的道理。
- **去重保留最新**：同一道题（数据和问法基本相同）出现在多个来源时，只保留最新版本（2026 > 历年），在解析中注明「历年同题」。
- **历年 Final 不拆散**：每份试卷完整成页，每题标注「用到的知识点」并链接到讲义对应页；各章开头也列出了本章在历年 Final 中的考题。
- **2026 课件未详细讲授的历年考点**（例如 Skyline 只在 L19 中提到）：题目照常收录，并标注优先级较低。
