# 历年 Final 2019 真题精讲

本页是 **COMP5331 Knowledge Discovery in Databases 2019 年秋季学期期末考试（Final Examination, Fall 2019）** 的逐题精讲。题目原文照抄原卷（所有数据一字不改），答案全部来自老师发布的 **Suggested Answer（官方参考答案）**。官方答案往往只写结论或跳步，本页把省略的中间步骤补全，说明每一步为什么这样做、用到哪页课件，最后给出可以直接写在考卷上的英文答法。

!!! abstract "考试信息"
    - **时间**：2019 年 12 月 13 日（周五）16:30–18:30，时长 2 小时。
    - **形式**：线上考试（Online Final Examination）。全程用 Zoom 开摄像头监考，可以查阅所有在线资料，但不能以任何形式与他人交流。手写作答，18:30 前把清晰的 PDF 上传到 Canvas（另有 10 分钟上传缓冲，看不清的部分不给分）。
    - **题量与分值**：共 10 题，每题 20 分，满分 200 分，全部必答（Answer ALL questions）。
    - **两个版本**：Q2（FP-growth 的交易数据）和 Q10（内存 4096 / 8176 bytes）各有两个版本。我们拿到的题目卷是版本 1（Paper A），本页以它为主；版本 2 的数据取自参考答案，放在对应题目下方的折叠块「另一版本试卷」里。
    - **提醒**：2019 年是特殊情况下的线上开卷考试，2026 年（12 月 12 日）的考试形式可能不同，但题型和出题风格很有参考价值。

!!! tip "怎么用这一页"
    1. **先自己做**：只看「题目（原文）」，在纸上限时作答。2 小时 200 分，平均每道 20 分的题约 12 分钟。
    2. **再展开对照**：点开「分步解析与答案」，逐步对照。每一步都注明了课件页码，点「用到的知识点」里的链接可以跳回讲义复习。
    3. **注意小数位数**：Q3、Q5 要求保留 4 位小数，Q7(b)、Q10 要求 6 位，Q9(b) 要求 2 位。位数写错会被扣分。
    4. **考前扫一遍「易错点」**，那里是最容易丢分的地方。

!!! info "本卷题目在其他年份的重复情况（老师会重复出题）"
    - Q2 版本 2 的交易数据，与 [Final 2022 Q2](final-2022.md#q2) 完全相同。
    - Q5（GRU 前向传播）与 [Final 2022 Q4](final-2022.md#q4) 数据完全相同。
    - Q7(b)（Hoeffding tree）与 [Final 2022 Q8(b)](final-2022.md#q8b) 数据完全相同。
    - Q9(b)（基于熵的子空间聚类）就是 2026 年课堂练习 Exercise 4 Q5；同一组 10 个点还出现在 [Final 2020 Q8](final-2020.md#q8) 和 [Final 2022 Q5](final-2022.md#q5)。
    - Q6（skyline 与子空间 skyline）、Q8(b)（SVM 改写目标函数）、Q9(a)（ID3 vs CART）在历年作业题库里有原题。

    按「重复题只保留最新版本」的规则，Q2 版本 2、Q5、Q7(b) 在本页只保留题目原文，完整分步解析放在 2022 卷对应题目里。

    同一道题在多个年份出现，说明它是老师的「保留题目」，务必做到滚瓜烂熟。

**题目总览**

| 题号 | 分值 | 考点 | 用到的知识点（链接） |
|---|---|---|---|
| [Q1](#q1) | 20 | Apriori 求 L1、C2、L2、C3、L3；支持度 2、置信度 80% 的关联规则 | [L02 s25 Apriori 性质](../lectures/L02-association-rules.md#s25)、[L02 s33 Join](../lectures/L02-association-rules.md#s33)、[L02 s35 Prune](../lectures/L02-association-rules.md#s35)、[L02 s37 Counting](../lectures/L02-association-rules.md#s37)、[L02 s13 置信度](../lectures/L02-association-rules.md#s13) |
| [Q2](#q2) | 20 | FP-growth：建 FP-tree、条件 FP-tree、列出全部频繁项集（另有版本 2） | [L03 s5 四步法](../lectures/L03-fp-tree.md#s5)、[L03 s22 FP-tree](../lectures/L03-fp-tree.md#s22)、[L03 s26 条件模式基](../lectures/L03-fp-tree.md#s26)、[L03 s45 条件树](../lectures/L03-fp-tree.md#s45)、[L03 s50 FP-growth](../lectures/L03-fp-tree.md#s50) |
| [Q3(a)](#q3a) | 20 中的一部分 | 单个神经元 + sigmoid，逐条训练 5 个样本 | [L10 s15 Sigmoid](../lectures/L10-neural-network.md#s15)、[L10 s18 学习规则](../lectures/L10-neural-network.md#s18)、[L10 s20 手算例子](../lectures/L10-neural-network.md#s20) |
| [Q3(b)](#q3b) | 20 中的一部分 | 3 棵决策树的集成（多数投票），反推顾客的属性值 | [L08 s14 读决策树](../lectures/L08-classification.md#s14)、[L19 s3 Ensemble](../lectures/L19-advanced-topics.md#s3) |
| [Q4(a)](#q4a) | 20 中的一部分 | 树状图 (dendrogram) 能否画出、还缺哪些距离信息 | [L04 s21 Dendrogram](../lectures/L04-clustering.md#s21)、[L04 s24 Single linkage 例子](../lectures/L04-clustering.md#s24) |
| [Q4(b)](#q4b) | 20 中的一部分 | 3-NN 分类（欧氏距离） | [L08 s56 k-NN](../lectures/L08-classification.md#s56) |
| [Q5](#q5) | 20 | GRU 在 t = 3 的前向传播与误差 | [L11 s85–s88 GRU 四个公式](../lectures/L11-rnn.md#s85)、[L11 s103 误差](../lectures/L11-rnn.md#s103) |
| [Q6](#q6) | 20 | Skyline、二维子空间 skyline、两个判断题与一个反证法证明 | [L19 s5 Skyline（仅点名）](../lectures/L19-advanced-topics.md#s5) |
| [Q7(a)](#q7a) | 20 中的一部分 | 从散点图读 skyline（越大越好） | [L19 s5](../lectures/L19-advanced-topics.md#s5) |
| [Q7(b)](#q7b) | 20 中的一部分 | Hoeffding tree：ε、分裂条件、Gain(Race)、是否分裂 | [L14 s9 计数器](../lectures/L14-other-data-stream.md#s9)、[L14 s14 分裂条件](../lectures/L14-other-data-stream.md#s14)、[L14 s15 ε 公式](../lectures/L14-other-data-stream.md#s15)、[L08 s12 信息增益](../lectures/L08-classification.md#s12) |
| [Q8(a)](#q8a) | 20 中的一部分 | 数据仓库：由物化视图推出 COUNT / AVG，以及最小访问代价 | [L12 s8 group-by 视图](../lectures/L12-data-warehouse.md#s8)、[L12 s10 访问代价](../lectures/L12-data-warehouse.md#s10) |
| [Q8(b)](#q8b) | 20 中的一部分 | SVM：为什么改成最小化 $w_1^2+w_2^2$；约束个数 | [L09 s15–s17](../lectures/L09-svm.md#s15) |
| [Q9(a)](#q9a) | 20 中的一部分 | ID3 与 CART 的增益排序不一定一致：构造反例 | [L08 s12 ID3](../lectures/L08-classification.md#s12)、[L08 s25–s26 CART Gini](../lectures/L08-classification.md#s25) |
| [Q9(b)](#q9b) | 20 中的一部分 | 基于熵的子空间聚类（4×4×4 网格，阈值 2.0） | [L07 s37–s38 网格熵](../lectures/L07-subspace-clustering.md#s37)、[L07 s47 引理](../lectures/L07-subspace-clustering.md#s47)、[L07 s51 Apriori](../lectures/L07-subspace-clustering.md#s51) |
| [Q10](#q10) | 20 | 用 Space-Saving 做 4 批滑动窗口：最大相对误差（另有版本 2） | [L13 s39 Space-Saving](../lectures/L13-data-stream.md#s39)、[L13 s40 E ≤ 1/M](../lectures/L13-data-stream.md#s40)、[L13 s45 滑动窗口](../lectures/L13-data-stream.md#s45) |

---

## Q1 · Apriori 求大项集与关联规则 (20 分) { #q1 }

<span class="src src-final">历年 Final 2019 Q1</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2022 Q1](final-2022.md#q1)（同样考支持度、置信度与大项集）。

!!! info "用到的知识点"
    - [L02 Slide 8 · 交易表、项 (item) 与项集 (itemset)](../lectures/L02-association-rules.md#s8)
    - [L02 Slide 9 · 支持度 (support) 与大项集 (large itemset)](../lectures/L02-association-rules.md#s9)
    - [L02 Slides 12–13 · 关联规则的支持度与置信度 (confidence)](../lectures/L02-association-rules.md#s12)
    - [L02 Slide 14 · 挖掘关联规则的两步法：先找全部大项集，再从中生成规则](../lectures/L02-association-rules.md#s14)
    - [L02 Slide 25 · Apriori 的两条性质：大项集的子集一定大；非大项集的超集一定不大](../lectures/L02-association-rules.md#s25)
    - [L02 Slides 29–30 · L1 → C2 → L2 → C3 → L3 → … 的整体流程](../lectures/L02-association-rules.md#s29)
    - [L02 Slide 33 · Join Step（前 k−2 项相同、最后一项按字典序 p < q）](../lectures/L02-association-rules.md#s33)
    - [L02 Slide 35 · Prune Step（任一 (k−1)-子集不在 L(k−1) 中就删掉）](../lectures/L02-association-rules.md#s35)
    - [L02 Slide 37 · Counting Step（扫描数据库计数，删掉低于阈值的候选）](../lectures/L02-association-rules.md#s37)

!!! question "题目（原文）"
    **Q1 (20 Marks)**

    (a) Given the following transactions and the support threshold = 2. Assume that the game names are sorted in lexicographic ordering (or alphabetical ordering).

    | AngryBird | CandyCrush | ClashOfClans | DespicableMe | PuzzleAndDragons | WalkBand |
    |:-:|:-:|:-:|:-:|:-:|:-:|
    | 1 | 1 | 1 | 0 | 0 | 1 |
    | 1 | 1 | 0 | 1 | 0 | 0 |
    | 1 | 0 | 1 | 0 | 1 | 0 |
    | 0 | 1 | 0 | 1 | 0 | 0 |
    | 0 | 0 | 1 | 1 | 1 | 0 |
    | 0 | 0 | 1 | 1 | 1 | 0 |
    | 1 | 0 | 0 | 0 | 1 | 0 |

    Follow the steps of the Apriori Algorithm and deduce L1, C2, L2, C3, L3, C4, … until all the large itemsets are discovered. Please show the steps and list all large itemsets.

    (b) Find all association rules where the support threshold is 2 and the confidence threshold is 80%. You just need to list all association rules in the form of "X → Y" where X is an itemset of any size and Y is a single item only.

??? success "分步解析与答案"
    **思路**：这是 L02 Apriori 的标准计算题。逐层做：数 1-项集得到 L1；用 L1 生成候选 C2（Join + Prune），数支持度得到 L2；再生成 C3，以此类推，直到候选集为空。(b) 再从所有大项集里生成规则，筛掉置信度低于 80% 的。

    **Step 0：把表格翻译成交易**

    表格每一行是一笔交易 (transaction)，1 表示买了这个游戏。原表没有行号，下面从上到下记作 T1–T7。为了书写方便，先约定缩写（考试时写全名，或先写一句 "Let AB = AngryBird, …" 再用缩写）：

    AB = AngryBird，CC = CandyCrush，CoC = ClashOfClans，DM = DespicableMe，PD = PuzzleAndDragons，WB = WalkBand。

    字典序：AngryBird < CandyCrush < ClashOfClans < DespicableMe < PuzzleAndDragons < WalkBand。注意 CandyCrush 排在 ClashOfClans 前面，因为第二个字母 a < l。

    | 交易 | 包含的项 |
    |---|---|
    | T1 | AB, CC, CoC, WB |
    | T2 | AB, CC, DM |
    | T3 | AB, CoC, PD |
    | T4 | CC, DM |
    | T5 | CoC, DM, PD |
    | T6 | CoC, DM, PD |
    | T7 | AB, PD |

    **Step 1：数单个项，得到 L1**（[L02 s27](../lectures/L02-association-rules.md#s27) 的做法：每一列数 1 的个数）

    | Item | Count |
    |---|---|
    | AngryBird | 4 |
    | CandyCrush | 3 |
    | ClashOfClans | 4 |
    | DespicableMe | 4 |
    | PuzzleAndDragons | 4 |
    | WalkBand | 1 |

    支持度阈值是 2，WalkBand 只出现 1 次，被淘汰：

    L1 = {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons}}

    **Step 2：生成 L2**

    *Join step*：k = 2 时，L1 里任意两个不同的 1-项集都能连接（前 k−2 = 0 项相同的条件自动满足），按字典序两两组合，共 $\binom{5}{2}=10$ 个。

    *Prune step*：每个候选的 1-子集都在 L1 里，一个也删不掉。所以

    C2 = {{AB, CC}, {AB, CoC}, {AB, DM}, {AB, PD}, {CC, CoC}, {CC, DM}, {CC, PD}, {CoC, DM}, {CoC, PD}, {DM, PD}}

    *Counting step*：逐个数支持度（官方答案只写了结果，下面把每个计数补上）：

    | C2 候选 | 出现在哪些交易 | 支持度 | ≥ 2？ |
    |---|---|---|---|
    | {AB, CC} | T1, T2 | 2 | ✓ |
    | {AB, CoC} | T1, T3 | 2 | ✓ |
    | {AB, DM} | T2 | 1 | ✗ |
    | {AB, PD} | T3, T7 | 2 | ✓ |
    | {CC, CoC} | T1 | 1 | ✗ |
    | {CC, DM} | T2, T4 | 2 | ✓ |
    | {CC, PD} | 无 | 0 | ✗ |
    | {CoC, DM} | T5, T6 | 2 | ✓ |
    | {CoC, PD} | T3, T5, T6 | 3 | ✓ |
    | {DM, PD} | T5, T6 | 2 | ✓ |

    L2 = {{AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons}, {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons}}

    **Step 3：生成 L3**

    *Join step*（[L02 s33](../lectures/L02-association-rules.md#s33)）：两个 2-项集能连接，当且仅当它们的第 1 项相同、第 2 项不同（p.item2 < q.item2）。把 L2 按第一项分组：

    - 以 AB 开头：{AB, CC}、{AB, CoC}、{AB, PD}，两两连接得 {AB, CC, CoC}、{AB, CC, PD}、{AB, CoC, PD}。
    - 以 CC 开头：只有 {CC, DM}，没有配对。
    - 以 CoC 开头：{CoC, DM}、{CoC, PD}，连接得 {CoC, DM, PD}。
    - 以 DM 开头：只有 {DM, PD}，没有配对。

    C3（Join 之后）= {{AngryBird, CandyCrush, ClashOfClans}, {AngryBird, CandyCrush, PuzzleAndDragons}, {AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Prune step*（[L02 s35](../lectures/L02-association-rules.md#s35)）：检查每个候选的全部 2-子集是否都在 L2 中：

    | 候选 | 2-子集 | 结果 |
    |---|---|---|
    | {AB, CC, CoC} | {AB, CC} ✓，{AB, CoC} ✓，{CC, CoC} ✗ | 删除 |
    | {AB, CC, PD} | {AB, CC} ✓，{AB, PD} ✓，{CC, PD} ✗ | 删除 |
    | {AB, CoC, PD} | {AB, CoC} ✓，{AB, PD} ✓，{CoC, PD} ✓ | 保留 |
    | {CoC, DM, PD} | {CoC, DM} ✓，{CoC, PD} ✓，{DM, PD} ✓ | 保留 |

    C3（Prune 之后）= {{AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Counting step*：{AB, CoC, PD} 只出现在 T3，支持度 1，删除；{CoC, DM, PD} 出现在 T5、T6，支持度 2，保留。

    L3 = {{ClashOfClans, DespicableMe, PuzzleAndDragons}}

    **Step 4：C4**

    L3 只有一个 3-项集，找不到另一个前两项相同的 3-项集和它连接，所以 C4 = ∅，算法结束。（官方答案没有写出这一行，但题目要求 "deduce … C4, …"，考试时建议写上 "C4 = ∅, so the algorithm stops"。）

    **(a) 最终答案**

    Large itemsets = L1 ∪ L2 ∪ L3 =
    {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons},
    {AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons},
    {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons},
    {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    共 5 + 7 + 1 = 13 个大项集。

    **(b) 关联规则**

    规则 $X\Rightarrow Y$ 的支持度是 $\text{sup}(X\cup Y)$，置信度是（[L02 s13](../lectures/L02-association-rules.md#s13)）：

    $$
    \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
    $$

    规则的支持度要 ≥ 2，所以 $X\cup Y$ 必须是大项集；又因为 Y 只能是单个项，所以只需在每个大小 ≥ 2 的大项集里轮流把一个项放到右边（[L02 s14](../lectures/L02-association-rules.md#s14) 的「第二步」）。逐一计算：

    | 大项集 | 规则 | 置信度 | ≥ 80%？ |
    |---|---|---|---|
    | {AB, CC} (2) | AB → CC；CC → AB | 2/4 = 50%；2/3 = 66.7% | ✗；✗ |
    | {AB, CoC} (2) | AB → CoC；CoC → AB | 2/4；2/4 | ✗；✗ |
    | {AB, PD} (2) | AB → PD；PD → AB | 2/4；2/4 | ✗；✗ |
    | {CC, DM} (2) | CC → DM；DM → CC | 2/3 = 66.7%；2/4 | ✗；✗ |
    | {CoC, DM} (2) | CoC → DM；DM → CoC | 2/4；2/4 | ✗；✗ |
    | {CoC, PD} (3) | CoC → PD；PD → CoC | 3/4 = 75%；3/4 = 75% | ✗；✗ |
    | {DM, PD} (2) | DM → PD；PD → DM | 2/4；2/4 | ✗；✗ |
    | {CoC, DM, PD} (2) | {CoC, DM} → PD | 2/2 = 100% | ✓ |
    | | {CoC, PD} → DM | 2/3 = 66.7% | ✗ |
    | | {DM, PD} → CoC | 2/2 = 100% | ✓ |

    **最终答案（官方）**：

    - {ClashOfClans, DespicableMe} → PuzzleAndDragons
    - {DespicableMe, PuzzleAndDragons} → ClashOfClans

    **考场标准答法（English）**

    > (a) Counting 1-itemsets: AngryBird 4, CandyCrush 3, ClashOfClans 4, DespicableMe 4, PuzzleAndDragons 4, WalkBand 1. So L1 = {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons}}.
    >
    > Join/prune: C2 = all 10 pairs of items in L1. Counting: L2 = {{AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons}, {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons}}.
    >
    > Join: C3 = {{AngryBird, CandyCrush, ClashOfClans}, {AngryBird, CandyCrush, PuzzleAndDragons}, {AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}. Prune ({CandyCrush, ClashOfClans} and {CandyCrush, PuzzleAndDragons} are not in L2): C3 = {{AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}. Counting: L3 = {{ClashOfClans, DespicableMe, PuzzleAndDragons}}. C4 = ∅, so we stop.
    >
    > Large itemsets = L1 ∪ L2 ∪ L3 (13 itemsets listed above).
    >
    > (b) {ClashOfClans, DespicableMe} → PuzzleAndDragons (conf = 2/2 = 100%); {DespicableMe, PuzzleAndDragons} → ClashOfClans (conf = 2/2 = 100%). All other rules have confidence below 80% (e.g., ClashOfClans → PuzzleAndDragons has 3/4 = 75%).

!!! warning "易错点"
    - **字典序**：CandyCrush 在 ClashOfClans 前面。Join 步骤要求项按字典序排列，顺序错了会漏掉或重复候选。
    - **Prune 要检查全部 (k−1)-子集**：{AB, CC, CoC} 的前两个子集都在 L2 里，只有 {CC, CoC} 不在，也必须删掉。
    - **Prune 之后还要 Counting**：{AB, CoC, PD} 通过了 Prune，但真实支持度只有 1，在 Counting 步骤被删。Prune 只是「必要条件」检查。
    - **75% 的陷阱**：ClashOfClans ↔ PuzzleAndDragons 的置信度 3/4 = 75%，看起来很高，但没到 80%。
    - **置信度分母是 sup(X)**（规则左边），不是 sup(Y)。

---

## Q2 · FP-growth 求全部频繁项集 (20 分) { #q2 }

<span class="src src-final">历年 Final 2019 Q2</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q1](final-2020.md#q1)（由条件 FP-tree 反推）、[Final 2022 Q2](final-2022.md#q2)（就是本题的版本 2，见本节末尾折叠块）。

!!! info "用到的知识点"
    - [L03 Slide 5 · FP-growth 四步法；频率相同的项按字母序排](../lectures/L03-fp-tree.md#s5)
    - [L03 Slides 9–12 · 求每笔交易的有序频繁项 (ordered frequent items)](../lectures/L03-fp-tree.md#s9)
    - [L03 Slides 14–21 · 逐条插入交易，构造 FP-tree](../lectures/L03-fp-tree.md#s14)
    - [L03 Slide 22 · 完整 FP-tree 与 header table / node-link](../lectures/L03-fp-tree.md#s22)
    - [L03 Slides 23–26 · 沿 node-link 收集条件模式基 (conditional pattern base) 并统计频率](../lectures/L03-fp-tree.md#s23)
    - [L03 Slides 40–45 · 画条件 FP-tree；「生成条件树之前 / 之后」各产生哪些频繁项集](../lectures/L03-fp-tree.md#s40)
    - [L03 Slide 50 · FP-growth 递归过程（条件树是单一路径时，枚举路径上节点的组合）](../lectures/L03-fp-tree.md#s50)

!!! question "题目（原文）"
    **Q2 (20 Marks)**

    Given the following transactions and the support threshold = 2.

    | TID | Items bought |
    |---|---|
    | 1 | c, m |
    | 2 | b, d, f |
    | 3 | a, d, f |
    | 4 | e, f |
    | 5 | f, h |
    | 6 | b, d |
    | 7 | a, l |
    | 8 | c, g |
    | 9 | c, k |
    | 10 | f, n, o |
    | 11 | b, c, d, p |
    | 12 | f, j, q |
    | 13 | c, i |
    | 14 | a, d |

    Follow the steps of the FP-growth algorithm to find all frequent itemsets. Please draw all (conditional) FP-trees generated in the algorithm (e.g., all conditional FP-trees containing single paths). Please show the steps and list all frequent itemsets.

??? success "分步解析与答案"
    **思路**：按 [L03 s5](../lectures/L03-fp-tree.md#s5) 的四步走：(1) 数频率，得到有序频繁项；(2) 建 FP-tree；(3) 从 header table 最底部的项开始，逐个构造条件 FP-tree；(4) 输出频繁项集。题目明确要求「画出所有（条件）FP-tree」，包括只有一条路径甚至只有 root 的树，一棵都不能省。

    **Step 1：数每个项的频率**

    | Item | a | b | c | d | e | f | g | h | i | j | k | l | m | n | o | p | q |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Freq | 3 | 3 | 5 | 5 | 1 | 6 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

    阈值是 2，频繁项 (frequent items) 只有 a 3、b 3、c 5、d 5、f 6。

    **Step 2：按频率从大到小排序，同频按字母序**（[L03 s5](../lectures/L03-fp-tree.md#s5)）

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 6 | 5 | 5 | 3 | 3 |

    c 和 d 都是 5，按字母序 c 在前；a 和 b 都是 3，a 在前。所以顺序是 **f, c, d, a, b**。

    **Step 3：每笔交易的有序频繁项**：删掉不频繁的项，剩下的按 f, c, d, a, b 排序。

    | TID | Items bought | (ordered) freq items |
    |---|---|---|
    | 1 | c, m | c |
    | 2 | b, d, f | f, d, b |
    | 3 | a, d, f | f, d, a |
    | 4 | e, f | f |
    | 5 | f, h | f |
    | 6 | b, d | d, b |
    | 7 | a, l | a |
    | 8 | c, g | c |
    | 9 | c, k | c |
    | 10 | f, n, o | f |
    | 11 | b, c, d, p | c, d, b |
    | 12 | f, j, q | f |
    | 13 | c, i | c |
    | 14 | a, d | d, a |

    **Step 4：逐条插入，构造 FP-tree**（[L03 s14–s21](../lectures/L03-fp-tree.md#s14)）：从 root 开始沿着与交易前缀相同的路径走，经过的节点计数 +1；走不下去时新建子节点（计数 1）。

    | 插入 | 有序频繁项 | 树的变化 |
    |---|---|---|
    | TID 1 | c | 新建 root→c:1 |
    | TID 2 | f, d, b | 新建 root→f:1→d:1→b:1 |
    | TID 3 | f, d, a | 共享前缀 f、d：f:2、d:2；在该 d 下新建 a:1 |
    | TID 4、5 | f | f:3、f:4 |
    | TID 6 | d, b | root 下没有 d 子节点，新建 root→d:1→b:1 |
    | TID 7 | a | 新建 root→a:1 |
    | TID 8、9 | c | c:2、c:3 |
    | TID 10 | f | f:5 |
    | TID 11 | c, d, b | 共享 c：c:4；在 c 下新建 d:1→b:1 |
    | TID 12 | f | f:6 |
    | TID 13 | c | c:5 |
    | TID 14 | d, a | 共享 root→d：d:2；在该 d 下新建 a:1 |

    最终的 FP-tree（官方图中 root 的四个孩子从左到右是 c:5、f:6、d:2、a:1）：

    ```text
    root
    ├── c:5
    │   └── d:1
    │       └── b:1
    ├── f:6
    │   └── d:2
    │       ├── b:1
    │       └── a:1
    ├── d:2
    │   ├── a:1
    │   └── b:1
    └── a:1
    ```

    Header table（Item / Head of node-link），node-link 把同名节点串起来：

    | Item | node-link 依次连接的节点 |
    |---|---|
    | f | f:6 |
    | c | c:5 |
    | d | d:1（在 c 下）→ d:2（在 f 下）→ d:2（root 的孩子） |
    | a | a:1（在 f–d 下）→ a:1（在 root–d 下）→ a:1（root 的孩子） |
    | b | b:1（在 c–d 下）→ b:1（在 f–d 下）→ b:1（在 root–d 下） |

    检查：每个项在树中的计数之和应等于它的频率。d：1 + 2 + 2 = 5 ✓；a：1 + 1 + 1 = 3 ✓；b：1 + 1 + 1 = 3 ✓。

    **Step 5：从 header table 最底部开始，逐个构造条件 FP-tree**（处理顺序 b → a → d → c → f）

    每个项的做法都一样（[L03 s23–s26](../lectures/L03-fp-tree.md#s23)）：

    1. 沿 node-link 找到该项的每个节点，写出从 root 到它的路径，路径上每个节点的计数都改成该节点的计数，这就是条件模式基 (conditional pattern base)。
    2. 统计模式基里每个项的总次数，删掉次数 < 2 的项。官方写法 "(b:1, d:1)" 就是「被条件的项 b + 剩下的频繁项」。
    3. 用剩下的项建一棵小 FP-tree，这就是条件 FP-tree。
    4. 生成条件树之前先输出 {该项}；生成之后，把条件树里的各种组合加上该项输出（[L03 s45](../lectures/L03-fp-tree.md#s45)、[L03 s50](../lectures/L03-fp-tree.md#s50)）。

    *(1) Conditional FP-tree on "b"*，count(b) = 3

    | b 所在的路径（模式基） | 只保留频繁项 |
    |---|---|
    | (c:1, d:1, b:1) | (b:1, d:1) |
    | (f:1, d:1, b:1) | (b:1, d:1) |
    | (d:1, b:1) | (b:1, d:1) |

    （官方手稿第二行笔误写成 "(f:1,d:1,d:1)"，对应的是 TID 2 的路径 f–d–b。）

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    只有 d（3）≥ 2 → 保留 b 3、d 3。条件 FP-tree：

    ```text
    root
    └── d:3          header table: d → d:3
    ```

    生成之前输出 {b}:3；生成之后输出 **{b, d}:3**。

    *(2) Conditional FP-tree on "a"*，count(a) = 3

    | a 所在的路径 | 只保留频繁项 |
    |---|---|
    | (f:1, d:1, a:1) | (a:1, d:1) |
    | (d:1, a:1) | (a:1, d:1) |
    | (a:1) | (a:1) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 0 | 2 | 3 | 0 |

    保留 a 3、d 2。条件 FP-tree：

    ```text
    root
    └── d:2          header table: d → d:2
    ```

    输出 {a}:3 和 **{a, d}:2**。

    *(3) Conditional FP-tree on "d"*，count(d) = 5

    | d 所在的路径 | 只保留频繁项 |
    |---|---|
    | (c:1, d:1) | (d:1) |
    | (f:2, d:2) | (d:2, f:2) |
    | (d:2) | (d:2) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 2 | 1 | 5 | 0 | 0 |

    保留 d 5、f 2。条件 FP-tree：

    ```text
    root
    └── f:2          header table: f → f:2
    ```

    输出 {d}:5 和 **{d, f}:2**。

    *(4) Conditional FP-tree on "c"*，count(c) = 5：唯一的 c 节点 c:5 直接挂在 root 下，前缀为空，模式基 (c:5) ⇒ (c:5)，频率表只有 c 5。条件树只有 root（空树），输出 {c}:5。

    *(5) Conditional FP-tree on "f"*，count(f) = 6：同理 (f:6) ⇒ (f:6)，条件树只有 root，输出 {f}:6。

    **最终答案（官方）**

    Freq itemsets = {{b}, {b, d}, {a}, {a, d}, {d}, {d, f}, {c}, {f}}

    带上支持度：{f}:6，{c}:5，{d}:5，{a}:3，{b}:3，{b, d}:3，{a, d}:2，{d, f}:2，共 8 个。

    **考场标准答法（English）**

    > Item frequencies: f 6, c 5, d 5, a 3, b 3; all other items have frequency 1 and are removed. Sorted frequent items (ties broken alphabetically): f, c, d, a, b.
    >
    > (Then give the ordered-frequent-items table, the FP-tree with the header table and node-links, and for each item b, a, d, c, f its conditional pattern base, frequency table and conditional FP-tree, as above.)
    >
    > Conditional FP-tree on b: root–d:3, giving {b} and {b, d}:3. On a: root–d:2, giving {a} and {a, d}:2. On d: root–f:2, giving {d} and {d, f}:2. On c and f: empty trees, giving {c} and {f}.
    >
    > All frequent itemsets: {b}, {b, d}, {a}, {a, d}, {d}, {d, f}, {c}, {f}.

<span id="q2-v2"></span>

??? example "另一版本试卷：Q2（版本 2）· 同题：Final 2022 Q2"
    <span class="src src-final">历年 Final 2019 Q2（版本2）</span> <span class="ans ans-official">有官方解答</span>

    同题：[Final 2022 Q2](final-2022.md#q2)（2022 年原样重考了这组数据）。

    **题目**：我们没有版本 2 的题目卷。根据参考答案，交易数据如下；题目文字应与版本 1 相同（support threshold = 2，"Follow the steps of the FP-growth algorithm to find all frequent itemsets. Please draw all (conditional) FP-trees …"），这一点是推断。

    | TID | Items bought |
    |---|---|
    | 1 | a, q |
    | 2 | d, h, j |
    | 3 | i, p |
    | 4 | c, k, p, q |
    | 5 | f, h |
    | 6 | h, n, o |
    | 7 | a, l |
    | 8 | g, p |
    | 9 | h, k, q |
    | 10 | k, q |
    | 11 | m, p |
    | 12 | b, p |
    | 13 | a, h, q |
    | 14 | e, h |

    !!! tip "同题，保留最新版本"
        本题与 [Final 2022 Q2](final-2022.md#q2) 相同，完整分步解析见该处。

!!! warning "易错点"
    - **同频排序**：c、d 都是 5，必须按字母序排成 c 在前；TID 11 的有序频繁项是 **c, d, b**，不是 d, b, c（原卷上有前人的手写批注写成 "d b c"，是错的）。
    - **root 下可以有多个同名节点的「分身」**：d 在树里出现 3 次（c 下、f 下、root 下），因为它们的前缀不同。node-link 要把三个都串起来。
    - **条件模式基里的计数**：用的是条件项节点的计数，不是路径上原节点的计数。例如 d 在 f 下的路径写成 (f:2, d:2)，因为 d 节点是 d:2。
    - **空条件树也要画**：c 和 f 的条件树只有 root，题目要求画出所有条件树，要写上 "root only (empty)"。
    - **别漏单个项**：最后的列表包括 {a}、{b}、{c}、{d}、{f}，它们是「生成条件树之前」输出的。

---

## Q3 · 单个神经元训练 + 决策树集成推理 (20 分) { #q3 }

本题两个小题考的是不同章节：(a) 是神经网络（L10），(b) 是决策树和集成分类器（L08、L19）。两小题合计 20 分。

### (a) 单个神经元 + sigmoid：逐条训练 5 个样本 { #q3a }

<span class="src src-final">历年 Final 2019 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q6](final-2020.md#q6)（单个神经元用 tanh 训练 6 次）。

!!! info "用到的知识点"
    - [L10 Slide 15 · Sigmoid 激活函数 y = 1/(1 + e^(−net))](../lectures/L10-neural-network.md#s15)
    - [L10 Slide 17 · 单神经元网络：net = w1x1 + w2x2 + b，再过激活函数](../lectures/L10-neural-network.md#s17)
    - [L10 Slide 18 · 学习规则 wi ← wi + α(d − y)xi，b ← b + α(d − y)](../lectures/L10-neural-network.md#s18)
    - [L10 Slides 19–23 · 手算例子：Step 1 前向算 y，Step 2 更新权重](../lectures/L10-neural-network.md#s19)
    - [L10 Slide 24 · epoch：所有数据处理一遍](../lectures/L10-neural-network.md#s24)

!!! question "题目（原文）"
    **Q3 (20 Marks)**

    (a) Consider the following table with three attributes where "No. of Phones" and "No. of Laptops" are input attributes and "Buy_NintendoSwtich" is the target attribute. Each tuple corresponds to a customer. An attribute "Record ID" denotes the ID of each record.

    | Record ID | No. of Phones | No. of Laptops | Buy_ NintendoSwtich |
    |---|---|---|---|
    | 1 | 0 | 0 | No |
    | 2 | 0 | 1 | No |
    | 3 | 1 | 0 | No |
    | 4 | 1 | 1 | Yes |

    (i) Rewrite the above table such that values "Yes" and "No" in attribute "Buy_NintendoSwtich" are mapped to values 1 and 0, respectively.

    (ii) Consider a neural network containing a single neuron where x1 = "No. of Phones", x2 = "No. of Laptops" and y = "Buy_NintendoSwtich".

    [Figure: "input" with $x_1$ —($w_1$)→ and $x_2$ —($w_2$)→ into an oval labelled "Neuron", one arrow out to "output" $y$.]

    Initially, we set the values of w1, w2 and b to be 0.1 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.5.
    Suppose we adopt the sigmoid function as an activation function.
    Please try to train the neural network with five instances by the following inputs in the given sequence and the answer in Part (a)(i).

    1. (x1, x2) = (0, 0)
    2. (x1, x2) = (0, 1)
    3. (x1, x2) = (1, 0)
    4. (x1, x2) = (1, 1)
    5. (x1, x2) = (0, 0)

    What are the values of w1, w2 and b after **each** of these five instances is processed? Please show each answer up to 4 decimal places.

??? success "分步解析与答案"
    **思路**：(i) 只是把 Yes/No 换成 1/0，这样才能和神经元的输出（0 到 1 之间的实数）相减，算误差 d − y。(ii) 是 [L10 s19–s23](../lectures/L10-neural-network.md#s19) 例子的翻版：每来一个样本，先前向 (input forward propagation) 算输出 y，再反向 (error backward propagation) 用学习规则更新 w1、w2、b；下一个样本使用更新后的值。

    !!! note "前置知识：sigmoid 怎么按计算器"
        $e\approx 2.718$ 是自然常数。sigmoid 函数把任意实数压到 0 和 1 之间：

        $$
        y=\sigma(net)=\frac{1}{1+e^{-net}}
        $$

        按计算器的顺序：先算 $-net$，再按 $e^x$，加 1，取倒数。例如 $net=0.1$：$e^{-0.1}=0.9048$，$1+0.9048=1.9048$，$1/1.9048=0.5250$。$net$ 越大 $y$ 越接近 1；$net=0$ 时 $y=0.5$；$net$ 为负时 $y<0.5$。

    **(i) 改写表格**

    | No. of Phones | No. of Laptops | Buy_NintendoSwtich |
    |---|---|---|
    | 0 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 0 | 0 |
    | 1 | 1 | 1 |

    （这其实就是 AND 函数：两个输入都为 1 时输出 1。）

    **(ii) 用到的公式**（[L10 s17](../lectures/L10-neural-network.md#s17)、[L10 s18](../lectures/L10-neural-network.md#s18)）

    $$
    net=w_1x_1+w_2x_2+b,\qquad y=\frac{1}{1+e^{-net}}
    $$

    $$
    w_1\leftarrow w_1+\alpha(d-y)x_1,\qquad w_2\leftarrow w_2+\alpha(d-y)x_2,\qquad b\leftarrow b+\alpha(d-y)
    $$

    其中 $d$ 是期望输出（表格里的 0/1），$y$ 是神经元的实际输出。可以把 $\alpha(d-y)$ 当成每步的「修正量」：先算出它，再乘 $x_1$、$x_2$ 分别加到 $w_1$、$w_2$ 上，直接加到 $b$ 上。每步都保留 4 位小数。

    **Iteration 1**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=0.1$，$w_1=0.1$，$w_2=0.1$

    - $net=0\times 0.1+0\times 0.1+0.1=0.1$
    - $y=1/(1+e^{-0.1})=1/1.9048=0.5250$
    - 修正量 $\alpha(d-y)=0.5\times(0-0.5250)=-0.2625$
    - $w_1=0.1+(-0.2625)\times 0=0.1$
    - $w_2=0.1+(-0.2625)\times 0=0.1$
    - $b=0.1+(-0.2625)=-0.1625$

    **Iteration 2**：$(x_1,x_2,d)=(0,1,0)$，当前 $b=-0.1625$，$w_1=0.1$，$w_2=0.1$

    - $net=0\times 0.1+1\times 0.1+(-0.1625)=-0.0625$
    - $y=1/(1+e^{0.0625})=1/2.0645=0.4844$
    - 修正量 $=0.5\times(0-0.4844)=-0.2422$
    - $w_1=0.1+(-0.2422)\times 0=0.1$
    - $w_2=0.1+(-0.2422)\times 1=-0.1422$
    - $b=-0.1625+(-0.2422)=-0.4047$

    **Iteration 3**：$(x_1,x_2,d)=(1,0,0)$，当前 $b=-0.4047$，$w_1=0.1$，$w_2=-0.1422$

    - $net=1\times 0.1+0\times(-0.1422)+(-0.4047)=-0.3047$
    - $y=1/(1+e^{0.3047})=1/2.3562=0.4244$
    - 修正量 $=0.5\times(0-0.4244)=-0.2122$
    - $w_1=0.1+(-0.2122)\times 1=-0.1122$
    - $w_2=-0.1422+(-0.2122)\times 0=-0.1422$
    - $b=-0.4047+(-0.2122)=-0.6169$

    **Iteration 4**：$(x_1,x_2,d)=(1,1,1)$，当前 $b=-0.6169$，$w_1=-0.1122$，$w_2=-0.1422$

    - $net=1\times(-0.1122)+1\times(-0.1422)+(-0.6169)=-0.8713$
    - $y=1/(1+e^{0.8713})=1/3.3900=0.2950$
    - 修正量 $=0.5\times(1-0.2950)=0.3525$（这次期望是 1，输出偏小，所以修正量为正，权重变大）
    - $w_1=-0.1122+0.3525\times 1=0.2403$
    - $w_2=-0.1422+0.3525\times 1=0.2103$
    - $b=-0.6169+0.3525=-0.2644$

    **Iteration 5**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=-0.2644$，$w_1=0.2403$，$w_2=0.2103$

    - $net=0\times 0.2403+0\times 0.2103+(-0.2644)=-0.2644$
    - $y=1/(1+e^{0.2644})=1/2.3026=0.4343$
    - 修正量 $=0.5\times(0-0.4343)=-0.21715$
    - $w_1=0.2403$（$x_1=0$，不变）
    - $w_2=0.2103$（$x_2=0$，不变）
    - $b=-0.2644-0.21715=-0.48155\approx-0.4816$

    **最终答案（官方）**

    | After instance | $w_1$ | $w_2$ | $b$ |
    |---|---|---|---|
    | 1 | 0.1 | 0.1 | −0.1625 |
    | 2 | 0.1 | −0.1422 | −0.4047 |
    | 3 | −0.1122 | −0.1422 | −0.6169 |
    | 4 | 0.2403 | 0.2103 | −0.2644 |
    | 5 | 0.2403 | 0.2103 | −0.4816 |

    **考场标准答法（English）**

    > (i) Mapping Yes → 1 and No → 0: (0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1).
    >
    > (ii) For each instance, Step 1 (input forward propagation): net = w1·x1 + w2·x2 + b and y = 1/(1 + e^(−net)). Step 2 (error backward propagation): w1 ← w1 + α(d − y)x1, w2 ← w2 + α(d − y)x2, b ← b + α(d − y), where d is the desired output.
    >
    > Instance 1: net = 0.1, y = 0.5250 → w1 = 0.1, w2 = 0.1, b = −0.1625.
    >
    > Instance 2: net = −0.0625, y = 0.4844 → w1 = 0.1, w2 = −0.1422, b = −0.4047.
    >
    > Instance 3: net = −0.3047, y = 0.4244 → w1 = −0.1122, w2 = −0.1422, b = −0.6169.
    >
    > Instance 4: net = −0.8713, y = 0.2950 → w1 = 0.2403, w2 = 0.2103, b = −0.2644.
    >
    > Instance 5: net = −0.2644, y = 0.4343 → w1 = 0.2403, w2 = 0.2103, b = −0.4816.

!!! warning "易错点"
    - **b 的更新没有乘 x**：$b\leftarrow b+\alpha(d-y)$，相当于 b 对应一个恒为 1 的输入。
    - **输入为 0 的权重不变**：Iteration 1 和 5 里 $x_1=x_2=0$，只有 b 在变。
    - **必须用更新后的值算下一个样本**（逐条更新，不是攒到最后一起更新）。
    - **题目要求「每一个」样本之后的值**：5 组 (w1, w2, b) 都要写出来，只写最后一组会丢分。
    - **$e^{-net}$ 的符号**：net 为负时，$-net$ 为正，例如 $net=-0.8713$ 时要算 $e^{0.8713}$。

### (b) 三棵决策树的集成（多数投票）：反推顾客的属性值 { #q3b }

<span class="src src-final">历年 Final 2019 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

!!! info "用到的知识点"
    - [L08 Slides 2–3 · 分类问题：用已知属性 (Race, Income, Child) 预测 Insurance](../lectures/L08-classification.md#s2)
    - [L08 Slide 14 · 读一棵决策树：从根沿分支走到叶子，叶子给出 Yes/No 比例](../lectures/L08-classification.md#s14)
    - [L19 Slide 3 · 训练「一组」分类器 (ensemble)](../lectures/L19-advanced-topics.md#s3)
    - 补充：2026 年 11 月 27 日的课堂笔记里，老师画了 5 个分类器 C1–C5 投票（Yes, No, No, Yes, Yes），按多数得到最终结果 Yes。这就是本题说的 "ensemble studied in class"：**多数投票 (majority voting)**。

!!! question "题目（原文）"
    (b) The insurance company is given a table with five input attributes, namely Race, Gender, Married, Income and Child, and one target attribute, namely Insurance. Based on this table, the insurance company constructed three classifiers based on different criteria, namely Classifier 1, Classifier 2 and Classifier 3.

    Classifier 1 (decision tree):

    ```text
    root
    ├── income=high → Prediction: 0% Yes, 100% No
    └── income=low
        ├── child=yes → Prediction: 100% Yes, 0% No
        └── child=no  → Prediction: 0% Yes, 100% No
    ```

    Classifier 2:

    ```text
    root
    ├── gender=male → Prediction: 100% Yes, 0% No
    └── gender=female
        ├── race=white → Prediction: 0% Yes, 100% No
        └── race=black → Prediction: 100% Yes, 0% No
    ```

    Classifier 3:

    ```text
    root
    ├── income=high
    │   ├── Married=yes → Prediction: 100% Yes, 0% No
    │   └── Married=no  → Prediction: 0% Yes, 100% No
    └── income=low → Prediction: 100% Yes, 0% No
    ```

    Consider a group of 3 classifiers called an "ensemble" studied in class. Consider a new customer. **All input attribute values of this new customer are known to the insurance company. The company uses this "ensemble" to do the prediction and predicts that this new customer will not buy an insurance policy.** Suppose that we are very "curious" about the input attribute values of this new customer. What we know about the new customer is that he or she has a low income and the "predicted" result is that this new customer will not buy an insurance policy. We also know the 3 exact classifiers used in the insurance company. Is it possible for us to find the values of some input attribute values of this customer? If yes, please state (1) all these input attribute values and (2) all input attribute(s) that could not be found with their values. Otherwise, please write down the reason why we could not find those values.

    （加粗部分在原卷 PDF 中是黄色高亮。）

??? success "分步解析与答案"
    **思路**：集成 (ensemble) 由 3 个分类器多数投票，最终结果是 No，说明**至少 2 个分类器投了 No**。已知 income = low，先看哪个分类器的票已经确定，再倒推其余分类器要投 No 需要什么条件。

    **Step 1：Classifier 3 的票已经确定**

    Classifier 3 的根按 income 分：income = low 直接到叶子 "100% Yes"。所以 Classifier 3 投 **Yes**。

    **Step 2：剩下两个必须都投 No**

    3 票里已经有 1 票 Yes，最终结果要是 No，就需要 No 至少 2 票，所以 **Classifier 1 和 Classifier 2 都必须投 No**。

    **Step 3：Classifier 1 投 No 的条件**

    income = low 走右分支，再按 child 分：child = yes → Yes，child = no → No。要投 No，必须 **child = no**。

    **Step 4：Classifier 2 投 No 的条件**

    gender = male → Yes，不行；所以 **gender = female**。再按 race 分：white → No，black → Yes，所以 **race = white**。

    **Step 5：哪个属性推不出来**

    五个输入属性是 Race、Gender、Married、Income、Child。Income 已知是 low，Race、Gender、Child 已推出。Married 只出现在 Classifier 3 的 income = high 分支里，而这位顾客 income = low，根本不会走到 Married 节点，Married 取什么值都不影响任何一个分类器的投票。所以 **Married 推不出来**。

    **最终答案（官方）**

    Yes. It is possible.

    (1) gender = female，race = white，child = no

    (2) However, we could not know the exact value of the input attribute "married".

    **考场标准答法（English）**

    > Yes, it is possible. The ensemble uses majority voting over the 3 classifiers. Since income = low, Classifier 3 predicts Yes. For the ensemble to predict No, at least 2 classifiers must predict No, so both Classifier 1 and Classifier 2 must predict No.
    >
    > Classifier 1 (income = low) predicts No only if child = no. Classifier 2 predicts No only if gender = female and race = white.
    >
    > (1) gender = female, race = white, child = no (and income = low is given).
    >
    > (2) The attribute "married" cannot be found: it is only tested in Classifier 3 under income = high, so it does not affect any prediction for this customer.

!!! warning "易错点"
    - **先找票已经确定的分类器**：Classifier 3 在 income = low 时一定投 Yes，这是整个推理的起点。忘了这一点，就会以为「只要有一个分类器投 No」就够了。
    - **第 (2) 问要写出属性名**：题目问 "all input attribute(s) that could not be found"，答案是 Married，并说明原因。
    - Income = low 是题目给的，不算「推出来的」，但写上也没问题。

---

## Q4 · 树状图信息是否足够 + 3-NN 分类 (20 分) { #q4 }

本题两个小题：(a) 层次聚类的树状图（L04），(b) k 近邻分类（L08）。两小题合计 20 分。

### (a) 已知部分簇间距离，能否画出树状图？ { #q4a }

<span class="src src-final">历年 Final 2019 Q4(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q5(a)](final-2020.md#q5)（给出的正是 a、b、c、d、e 在 2.0、3.0、4.0、5.0 处合并的树状图）。

!!! info "用到的知识点"
    - [L04 Slide 20 · 层次聚类：凝聚式 (agglomerative) 与分裂式 (divisive)](../lectures/L04-clustering.md#s20)
    - [L04 Slide 21 · 树状图 (dendrogram)：横轴是合并时的距离](../lectures/L04-clustering.md#s21)
    - [L04 Slide 22 · 簇间距离的几种定义 (linkage)](../lectures/L04-clustering.md#s22)
    - [L04 Slides 24–30 · Single linkage 手算例子：每次合并距离最小的两个簇，并更新距离矩阵](../lectures/L04-clustering.md#s24)

!!! question "题目（原文）"
    **Q4 (20 Marks)**

    (a) We are doing clustering with a dendrogram according to a distance measurement. Given a set A of points and another set B of points, we denote the distance between A and B by D(A, B) which is calculated based on the given distance measurement.

    Suppose that we have the following information.

    - There are 5 data points, namely a, b, c, d, and e.
    - According to this dendrogram, if we want to find two clusters, we find that the two clusters are {a, b} and {c, d, e} where the distance between these two clusters according to the distance measurement is 5.0
    - D({c, d}, {e}) = 4.0,  D({c}, {d}) = 3.0,  and  D({a}, {b}) = 2.0

    Is it always true that we can draw the corresponding dendrogram? If yes, please draw the dendrogram. In this case, you are required to specify the distance metric in the dendrogram. If no, please explain what additional information we need to draw the dendrogram. In this case, please give the minimum possible sources of additional information.

??? success "分步解析与答案"
    **思路**：凝聚式层次聚类每一步都合并**当前距离最小**的两个簇。要画出树状图，必须知道每一次合并是哪两个簇、在什么距离合并。逐个检查已知信息能确定哪些合并、哪些还确定不了。

    **Step 1：已经能确定的部分**

    - 最后一步（树根）：{a, b} 和 {c, d, e} 在距离 5.0 合并（题目给出）。
    - {a, b} 内部只有两个点，只能是 a 和 b 直接合并，距离 D({a}, {b}) = 2.0。

    **Step 2：确定不了的部分：{c, d, e} 内部的合并顺序**

    三个点 c、d、e 合成一个簇，第一步可能是 c–d、c–e 或 d–e 中**距离最小**的那一对先合并。题目只给了 D({c}, {d}) = 3.0，没给 D({c}, {e}) 和 D({d}, {e})：

    - 如果 c–e 或 d–e 的距离比 3.0 小，先合并的就不是 c 和 d，树状图的形状完全不同，题目给的 D({c, d}, {e}) = 4.0 也根本用不上。
    - 只有当 c、d 的距离 3.0 是三对中最小的，才会先合并 c、d，再在 4.0 和 e 合并。

    所以只凭题目信息，不能确定 {c, d, e} 内部的层次，答案是 **No**。

    **Step 3：需要的最少额外信息**

    需要 D({c}, {e}) 和 D({d}, {e}) 两个距离。有了它们，就能和 D({c}, {d}) = 3.0 比较，确定 c、d、e 中谁先合并。

    **直观理解**：如果补充的两个距离都大于 3.0，就会得到下面的树状图。它和 [L04 s24–s30](../lectures/L04-clustering.md#s24) single linkage 例子最后得到的树状图结构完全相同（1–2 在 2.0、4–5 在 3.0、3 在 4.0 并入、根在 5.0）：

    ```text
                                        ┌──────────────────── a
          ┌─────────────────────────────┤
          │                             └──────────────────── b
      ────┤
          │                   ┌────────────────────────────── c
          │         ┌─────────┤
          └─────────┤         └────────────────────────────── d
                    │
                    └──────────────────────────────────────── e
         5.0       4.0       3.0       2.0       1.0        0
                          Distance
    ```

    **最终答案（官方）**

    No.
    We know that the whole dataset can be split into two clusters, {a, b} and {c, d, e}.
    Consider cluster {c, d, e}. We do not know the hierarchy for points c, d, and e.
    We need two kinds of additional information, D({c}, {e}) and D({d}, {e}), to draw the dendrogram.

    **考场标准答法（English）**

    > No. From the given information, the whole dataset is split into {a, b} and {c, d, e} at distance 5.0, and a and b are merged at 2.0. However, we do not know the hierarchy inside {c, d, e}: we only know D({c}, {d}) = 3.0, so we cannot tell whether c and d are merged first, or c and e, or d and e. We need two additional pieces of information, D({c}, {e}) and D({d}, {e}), to draw the dendrogram.

!!! warning "易错点"
    - **不要直接画图**：题目给的信息「看起来」够画出 a–b 2.0、c–d 3.0、{c,d}–e 4.0、根 5.0 的树，但前提是 c–d 最先合并，而这一点没有被保证。题目问的是 "Is it always true"，只要存在反例就答 No。
    - **「最少」额外信息是两个**：D({c}, {e}) 和 D({d}, {e})。只补一个不足以和 3.0 比出最小值。

### (b) 3-NN 分类：预测化学反应 { #q4b }

<span class="src src-final">历年 Final 2019 Q4(b)</span> <span class="ans ans-official">有官方解答</span>

!!! info "用到的知识点"
    - [L08 Slide 53 · 最近邻分类器的思想：用离新点最近的已知记录来预测](../lectures/L08-classification.md#s53)
    - [L08 Slide 55 · 1-NN 两步：找最近邻，用它的标签](../lectures/L08-classification.md#s55)
    - [L08 Slide 56 · k-NN 两步：找 k 个最近邻，取多数标签](../lectures/L08-classification.md#s56)

!!! question "题目（原文）"
    (b) Consider that we want to conduct an experiment on a particular chemical. We want to test whether this chemical will have any reaction with another chemical of a fixed amount when the temperature is kept to be a certain value and the weight of this chemical is adjusted to be another certain value. The following table shows the experimental results. This table contains 2 numeric attributes, namely temperature and weight, and one binary attribute, namely react. Each record in the following table corresponds to a chemical test.

    | Record ID | Temperature | Weight | React |
    |---|---|---|---|
    | 1 | 2 | 18 | Yes |
    | 2 | 4 | 20 | Yes |
    | 3 | 8 | 16 | No |
    | 4 | 12 | 14 | No |
    | 5 | 16 | 12 | No |
    | 6 | 14 | 10 | No |
    | 7 | 10 | 12 | No |
    | 8 | 8 | 6 | No |
    | 9 | 6 | 4 | Yes |
    | 10 | 8 | 18 | No |
    | 11 | 18 | 2 | Yes |
    | 12 | 20 | 8 | Yes |
    | 13 | 12 | 4 | Yes |
    | 14 | 16 | 6 | Yes |

    We want to predict whether the chemical will have any reaction when the temperature is equal to 10 and the weight of this chemical is equal to 4. Suppose that we want to use a 3-nearest neighbor classifier and we adopt the Euclidean distance as a distance measurement between two given points/records. What is the prediction? Please write down the prediction (i.e., Yes or No) and the record IDs of the corresponding 3 nearest neighbors. Please explain how to come up with this prediction.

??? success "分步解析与答案"
    **思路**：按 [L08 s56](../lectures/L08-classification.md#s56) 的两步：(1) 算新点 (10, 4) 到 14 条记录的欧氏距离，取最近的 3 个；(2) 这 3 个邻居的标签取多数。

    !!! note "前置知识：欧氏距离 (Euclidean distance)"
        平面上两点 $(x_1,y_1)$、$(x_2,y_2)$ 的欧氏距离就是直线距离：

        $$
        \text{dist}=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}
        $$

        只比较远近时，可以先比较平方距离（不开根号），排序结果一样，计算更快。

    **Step 1：算到查询点 (10, 4) 的距离**（官方答案省略了这一步，题目要求 "explain how"，考试时要写出来）

    | Record | (Temp, Weight) | 差值平方和 | 距离 | React |
    |---|---|---|---|---|
    | 13 | (12, 4) | 4 + 0 = 4 | 2.00 | Yes |
    | 8 | (8, 6) | 4 + 4 = 8 | 2.83 | No |
    | 9 | (6, 4) | 16 + 0 = 16 | 4.00 | Yes |
    | 14 | (16, 6) | 36 + 4 = 40 | 6.32 | Yes |
    | 6 | (14, 10) | 16 + 36 = 52 | 7.21 | No |
    | 7 | (10, 12) | 0 + 64 = 64 | 8.00 | No |
    | 11 | (18, 2) | 64 + 4 = 68 | 8.25 | Yes |
    | 5 | (16, 12) | 36 + 64 = 100 | 10.00 | No |
    | 4 | (12, 14) | 4 + 100 = 104 | 10.20 | No |
    | 12 | (20, 8) | 100 + 16 = 116 | 10.77 | Yes |
    | 3 | (8, 16) | 4 + 144 = 148 | 12.17 | No |
    | 10 | (8, 18) | 4 + 196 = 200 | 14.14 | No |
    | 1 | (2, 18) | 64 + 196 = 260 | 16.12 | Yes |
    | 2 | (4, 20) | 36 + 256 = 292 | 17.09 | Yes |

    **Step 2：取最近的 3 个**：Record 13（2.00，Yes）、Record 8（2.83，No）、Record 9（4.00，Yes）。第 4 近的是 Record 14（6.32），和第 3 名不并列，没有歧义。

    **Step 3：多数投票**：2 个 Yes、1 个 No，预测 **Yes**。

    **最终答案（官方）**

    We predict that the chemical will have a reaction when the temperature is equal to 10 and the weight of this chemical is equal to 4. The 3 nearest neighbors are 8, 9 and 13.

    **考场标准答法（English）**

    > Prediction: Yes. We compute the Euclidean distance from the query (10, 4) to every record. The three smallest are record 13 (12, 4) with distance 2, record 8 (8, 6) with distance √8 ≈ 2.83, and record 9 (6, 4) with distance 4 (the next one, record 14, has distance √40 ≈ 6.32). Their labels are Yes, No and Yes, so by majority voting the 3-NN classifier predicts Yes (a reaction occurs).

!!! warning "易错点"
    - **最近的一个邻居 (Record 8) 是 No**，但 3-NN 看的是多数，不是最近的那一个。
    - 题目要求同时写 **预测结果** 和 **3 个邻居的 Record ID**，还要解释过程，三样都要有。

---

## Q5 · GRU 在 t = 3 的前向传播与误差 (20 分) { #q5 }

<span class="src src-final">历年 Final 2019 Q5</span> <span class="ans ans-official">有官方解答</span>

同题：[Final 2022 Q4](final-2022.md#q4)（参数、$x_3$、$y_2$、目标值完全相同，2022 年原样重考）。

!!! info "用到的知识点"
    - [L11 Slide 74 · GRU 是传统 LSTM 的简化变体](../lectures/L11-rnn.md#s74)
    - [L11 Slide 85 · 重置门 (reset gate) r_t：用 sigmoid 决定保留多少上一时刻输出](../lectures/L11-rnn.md#s85)
    - [L11 Slide 86 · 输入激活门 (input activation gate) a_t：tanh，上一时刻输出先乘 r_t](../lectures/L11-rnn.md#s86)
    - [L11 Slide 87 · 更新门 (update gate) u_t：sigmoid](../lectures/L11-rnn.md#s87)
    - [L11 Slide 88 · 最终输出 (final output gate) y_t：按 u_t 混合 y_(t−1) 与 a_t](../lectures/L11-rnn.md#s88)
    - [L11 Slide 90 · 两步：Input Forward Propagation 与 Error Backward Propagation](../lectures/L11-rnn.md#s90)
    - [L11 Slides 91–103 · GRU 手算例子（t = 1、2）以及 Error = y_t − y](../lectures/L11-rnn.md#s91)

!!! question "题目（原文）"
    **Q5 (20 Marks)**

    We are given two data points with 3 different timestamps.
    At the timestamp t = 1, we have a data point (x1, x2, y) where (x1, x2) = (0.3, 0.6) and y = 0.2.
    At the timestamp t = 2, we have a data point (x1, x2, y) where (x1, x2) = (0.1, 1.0) and y = 0.5.
    At the timestamp t = 3, we have a data point (x1, x2, y) where (x1, x2) = (0.4, 0.6) and y = 0.5.
    Here, x1 and x2 are 2 input variables. y is the output variable.

    Consider the GRU model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_r=\begin{bmatrix}0.1\\0.3\\0.4\end{bmatrix}\quad b_r=0.1
    \qquad
    W_a=\begin{bmatrix}0.2\\0.3\\0.1\end{bmatrix}\quad b_a=0.1
    \qquad
    W_u=\begin{bmatrix}0.5\\0.4\\0.2\end{bmatrix}\quad b_u=0.3
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. reset gate variable $r_t$
    2. input activation variable $a_t$
    3. update gate variable $u_t$
    4. final output variable $y_t$

    Suppose that $y_2$ = 0.8.

    Consider the input forward propagation step only.

    (a) What are the values of the above status variables when t = 3? Please show each answer up to 4 decimal places.

    (b) What are the errors of the final output variables when t = 3? Please show each answer up to 4 decimal places. Here, the error is defined to the estimated value minus the exact value.

!!! tip "同题，保留最新版本"
    本题与 [Final 2022 Q4](final-2022.md#q4) 相同，完整分步解析见该处。

---

## Q6 · Skyline 与子空间 skyline（含证明） (20 分) { #q6 }

<span class="src src-final">历年 Final 2019 Q6</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 C10（[PHW3-Q10](../lectures/L19-advanced-topics.md#PHW3-Q10)，数据与问法完全相同）。类似题：[Final 2020 Q10](final-2020.md#q10)、[Final 2022 Q8(a)](final-2022.md#q8)。

!!! info "用到的知识点"
    - [L19 Slide 5 · Decision-Making：pattern-based mining（skyline 只在这一页被点名）](../lectures/L19-advanced-topics.md#s5)
    - 2026 年的课件没有专门讲 skyline 的页面，但 2019、2020、2022 三份 Final 都考了 skyline，定义很简单，下面的「前置知识」把需要的内容讲全。

!!! question "题目（原文）"
    **Q6 (20 Marks)**

    Consider three dimensions (D1, D2, D3). Let D = {D1, D2, D3}.
    There are the following five data points:

    a: (4, 2, 1), b: (6, 5, 5), c: (1, 2, 2), d: (7, 2, 1), e: (1, 2, 3)

    Suppose that a smaller value is more preferable.

    (a) Which points are in the skyline?

    (b) If we project all data points to a subspace D' (D' ⊂ D), then we can determine the subspace skyline in D' (an object whose projection is not dominated by the projections of other objects is in the subspace skyline). We call D the full space.

    (i) For the above data set, determine the skyline for each of the 2-dimensional subspaces, which are {D1, D2}, {D2, D3} and {D1, D3}. That is, which points are in the subspace skyline in each subspace?

    (ii) Is it true that a skyline object in the full space D is always a skyline object in a subspace D' ⊂ D? Why?

    (iii) Is it true that a skyline object in a subspace D' (D' ⊂ D) is always a skyline object in the full space D? Why?

    (iv) Let S' be the subspace skyline for a subspace D' and S be the skyline for the full space D. Prove that there exists a point p in S' such that p is in S.

??? success "分步解析与答案"
    !!! note "前置知识：支配 (dominance) 与 skyline"
        以「越小越好」为例。点 q **支配** (dominates) 点 p，当且仅当：

        1. 在**每一个**维度上 q 都不比 p 差（$q.D_i\le p.D_i$），并且
        2. 在**至少一个**维度上 q 严格比 p 好（存在 $D_j$ 使 $q.D_j<p.D_j$）。

        **Skyline** = 不被任何其他点支配的点的集合。直观上，它们是「无法被别人全面碾压」的候选，比如选酒店时既便宜又近的那些。

        两点完全相同（每维都相等）时谁也不支配谁。如果 q 在某维更好、在另一维更差，两者「不可比」，也谁都不支配谁。

    **(a) 全空间 skyline**

    逐个检查每个点是否被支配：

    | 点 | 是否被支配 | 理由 |
    |---|---|---|
    | a (4, 2, 1) | 否 | 只有 c 的 D1 比 a 小，但 c 的 D3 = 2 > 1；没有点在三维上都不差于 a |
    | b (6, 5, 5) | 是 | a (4, 2, 1) 三维都更小 |
    | c (1, 2, 2) | 否 | D1 = 1 已是最小；与 a 相比 D3 更差但 D1 更好，不可比 |
    | d (7, 2, 1) | 是 | a (4, 2, 1)：D1 4 < 7，D2、D3 相等 |
    | e (1, 2, 3) | 是 | c (1, 2, 2)：D1、D2 相等，D3 2 < 3 |

    Skyline = **{a, c}**

    **(b)(i) 三个二维子空间**：把每个点投影到两个维度上，再求 skyline。

    | 点 | {D1, D2} | {D2, D3} | {D1, D3} |
    |---|---|---|---|
    | a | (4, 2) | (2, 1) | (4, 1) |
    | b | (6, 5) | (5, 5) | (6, 5) |
    | c | (1, 2) | (2, 2) | (1, 2) |
    | d | (7, 2) | (2, 1) | (7, 1) |
    | e | (1, 2) | (2, 3) | (1, 3) |

    - **{D1, D2}**：c、e 都投影成 (1, 2)，相同的点互不支配；(1, 2) 支配 a (4, 2)、d (7, 2)、b (6, 5)。Skyline = **{c, e}**。
    - **{D2, D3}**：a、d 都投影成 (2, 1)，互不支配；(2, 1) 支配 c (2, 2)、e (2, 3)、b (5, 5)。Skyline = **{a, d}**。
    - **{D1, D3}**：a (4, 1) 支配 d (7, 1) 和 b；c (1, 2) 支配 e (1, 3) 和 b；a 和 c 不可比。Skyline = **{a, c}**。

    **(b)(ii)** 不一定。例如 a 在全空间 D 中是 skyline 点，但在 {D1, D2} 中，a 的投影 (4, 2) 被 c 的投影 (1, 2) 支配，不是 skyline 点。

    直观理解：a 能进全空间 skyline，靠的是 D3 = 1 这个优势；投影时把 D3 去掉，优势就没了。

    **(b)(iii)** 不一定。例如 e 在 {D1, D2} 中是 skyline 点（它和 c 投影相同），但在全空间中 e 被 c 支配（D3 上 2 < 3），不是 skyline 点。

    直观理解：e 在子空间里「看起来」不输任何人，是因为把它唯一输给 c 的那个维度 D3 藏起来了。

    **(b)(iv) 证明：S' 和 S 至少有一个公共点**（官方证明，用反证法）

    设 $p.D_i$ 表示点 p 在维度 $D_i$ 上的值。

    假设不存在同时属于 $S'$ 和 $S$ 的点，即对所有 $p\in S'$，都有 $p\notin S$。取一个 $p\in S'$。

    因为 $p\notin S$，所以存在一个点 $q\in S$ 在全空间 $D$ 中支配 $p$，即

    $$
    \forall D_i\in D,\ q.D_i\le p.D_i\quad\text{and}\quad\exists D_i'\in D,\ q.D_i'<p.D_i'
    $$

    分两种情况：

    **情况 (1)**：$D'$ 包含某个 $D_i'$（即 q 严格优于 p 的维度）。那么

    $$
    \forall D_i\in D',\ q.D_i\le p.D_i\quad\text{and}\quad\exists D_i'\in D',\ q.D_i'<p.D_i'
    $$

    即 q 在 $D'$ 中支配 p，所以 $p\notin S'$，矛盾。

    **情况 (2)**：$D'$ 不包含任何 $D_i'$。那么 $\forall D_i\in D',\ q.D_i\le p.D_i$。因为 $p\in S'$，在 $D'$ 中没有任何点（包括 q）能支配 p。于是只能是

    $$
    \forall D_i\in D',\ q.D_i=p.D_i
    $$

    从而 $q\in S'$。又因为 $q\in S$，所以存在点 q 同时在 $S'$ 和 $S$ 中，这也与假设矛盾。

    两种情况都矛盾，所以假设不成立：存在一个点同时属于 $S'$ 和 $S$。∎

    **证明中两处跳步的解释**（帮助理解，不改变官方证明）：

    - 「$p\notin S$，所以存在 $q\in S$ 支配 p」：p 不在 skyline，就有某个点支配它；如果那个点也不在 skyline，又有别的点支配那个点……支配关系可以传递，而点的个数有限，这条链最终会停在某个 skyline 点上，它支配 p。
    - 情况 (2) 中「$q\in S'$」：q 和 p 在 $D'$ 上的投影完全相同。如果有点在 $D'$ 中支配 q，它也就支配 p，与 $p\in S'$ 矛盾。所以 q 在 $D'$ 中也不被支配，$q\in S'$。

    **最终答案（官方）**

    - (a) Skyline = {a, c}
    - (b)(i) {D1, D2}：{c, e}；{D2, D3}：{a, d}；{D1, D3}：{a, c}
    - (b)(ii) No. For example, a is a skyline point w.r.t. D, but not a skyline point w.r.t. {D1, D2}.
    - (b)(iii) No. For example, e is a skyline point w.r.t. {D1, D2}, but not a skyline point w.r.t. D.
    - (b)(iv) 上面的反证法。

    **考场标准答法（English）**

    > (a) Skyline = {a, c}. (a dominates b and d; c dominates e; a and c do not dominate each other.)
    >
    > (b)(i) Subspace {D1, D2}: skyline = {c, e}. Subspace {D2, D3}: skyline = {a, d}. Subspace {D1, D3}: skyline = {a, c}.
    >
    > (ii) No. For example, a is a skyline point w.r.t. D, but it is not a skyline point w.r.t. {D1, D2} because its projection (4, 2) is dominated by c's projection (1, 2).
    >
    > (iii) No. For example, e is a skyline point w.r.t. {D1, D2}, but it is not a skyline point w.r.t. D because it is dominated by c.
    >
    > (iv) Proof by contradiction. Suppose that for every p ∈ S', p ∉ S. Take p ∈ S'. Since p ∉ S, there exists q ∈ S which dominates p w.r.t. D, i.e., q.Di ≤ p.Di for all Di ∈ D and q.Di' < p.Di' for some Di' ∈ D.
    >
    > Case 1: D' contains such a Di'. Then q dominates p w.r.t. D', so p ∉ S', a contradiction.
    >
    > Case 2: D' contains no such Di'. Then q.Di ≤ p.Di for all Di ∈ D'. Since p ∈ S', no point (including q) dominates p w.r.t. D', so q.Di = p.Di for all Di ∈ D'. Hence q ∈ S'. Since q ∈ S, q is in both S' and S, a contradiction.
    >
    > Therefore, there exists a point p in S' such that p is in S.

!!! warning "易错点"
    - **投影相同的点互不支配**：{D1, D2} 中 c、e 都是 (1, 2)，**两个都在** skyline；{D2, D3} 中 a、d 同理。只写一个会丢分。
    - **支配要求「所有维不差 + 至少一维严格更好」**：只在一维上更好、其他维更差，不算支配。
    - (ii)(iii) 是判断题，必须**举出具体反例**，光写 "No" 不给满分。
    - 本题是「越小越好」，下一题 Q7(a) 是「越大越好」，方向别搞反。

---

## Q7 · 散点图 skyline + Hoeffding tree (20 分) { #q7 }

本题两个小题：(a) skyline（越大越好），(b) 数据流上的决策树 Hoeffding tree（L14 + L08）。两小题合计 20 分。

### (a) 从散点图读出 skyline（越大越好） { #q7a }

<span class="src src-final">历年 Final 2019 Q7(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：历年课堂练习 Exercise 12 Q1（[PEX12-Q1](../lectures/L19-advanced-topics.md#PEX12-Q1)，同样是散点图、越大越好）、[Final 2022 Q8(a)](final-2022.md#q8)。

!!! info "用到的知识点"
    - [L19 Slide 5 · Decision-Making：pattern-based mining（skyline）](../lectures/L19-advanced-topics.md#s5)
    - 支配与 skyline 的定义见上面 [Q6](#q6) 的「前置知识」，这里把「越小越好」换成「越大越好」。

!!! question "题目（原文）"
    **Q7 (20 Marks)**

    (a) Suppose we are given the following points. Their x coordinates and y coordinates are shown as follows.

    [Figure: a scatter plot with x-axis ticks 1–10 and y-axis ticks 1–10, showing 13 points labelled a, b, c, d, e, f, g, h, i, k, l, m, n (there is no point "j").]

    原卷只给了散点图，没有给数值坐标。下面是从图上读出的**近似坐标**（仅供参考）：

    | Point | a | b | c | d | e | f | g | h | i | k | l | m | n |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | x | 1 | ≈2 | 3.6 | 6.4 | 4.4 | 5.4 | 5.8 | 4 | 3 | 9.1 | 8 | 5.9 | 7.9 |
    | y | 9 | 10 | 6.6 | 8.1 | 5.5 | 4.3 | 6.9 | 2.8 | 2 | 3.7 | 1 | 3 | 3 |

    按坐标四舍五入后画成示意图：

    ```text
    10 | .  b  .  .  .  .  .  .  .  .
     9 | a  .  .  .  .  .  .  .  .  .
     8 | .  .  .  .  .  d  .  .  .  .
     7 | .  .  .  c  .  g  .  .  .  .
     6 | .  .  .  e  .  .  .  .  .  .
     5 | .  .  .  .  .  .  .  .  .  .
     4 | .  .  .  .  f  .  .  .  k  .
     3 | .  .  .  h  .  m  .  n  .  .
     2 | .  .  i  .  .  .  .  .  .  .
     1 | .  .  .  .  .  .  .  l  .  .
       +------------------------------
         1  2  3  4  5  6  7  8  9 10
    ```

    Suppose that, for each coordinate, a larger value is more preferable. What is the skyline in this example?

??? success "分步解析与答案"
    **思路**：「越大越好」时，q 支配 p 当且仅当 q 的 x、y 都不小于 p，且至少一个严格更大。在图上，一个点被支配，就是它的**右上方**（含正右、正上）还有别的点。Skyline 就是从右上角往左下看时最外面的那一圈「阶梯」。

    **Step 1：y 最大的点一定在 skyline 里**：b 的 y = 10 最大，没有点的 y ≥ 10 且 x 更大，所以 b 在 skyline 里。

    **Step 2：x 最大的点一定在 skyline 里**：k 的 x ≈ 9.1 最大，同理 k 在 skyline 里。

    **Step 3：检查中间的点**：d (6.4, 8.1)：x 比它大的只有 k、l、n，它们的 y 都远小于 8.1，所以 d 不被支配，在 skyline 里。

    **Step 4：其余点都被支配**

    | 点 | 被谁支配 |
    |---|---|
    | a (1, 9) | b (2, 10) |
    | c、e、f、g | d（右上方） |
    | h、i、m | d（也被其他点支配） |
    | l (8, 1)、n (7.9, 3) | k (9.1, 3.7) |

    答案对读图误差不敏感：b 的 y 最大，k 的 x 最大，d 的 x 比 b 大、y 比 k 大。

    **最终答案（官方）**：Skyline = **{b, d, k}**

    **考场标准答法（English）**

    > Skyline = {b, d, k}. With larger values preferred, b has the largest y and k has the largest x, so neither is dominated; d is not dominated because every point with a larger x (k, l, n) has a much smaller y. Every other point has some point with both a larger (or equal) x and a larger (or equal) y, e.g., a is dominated by b, c/e/f/g are dominated by d, and l/n are dominated by k.

!!! warning "易错点"
    - **方向**：本题越大越好，和 Q6 的越小越好相反。
    - **不要漏掉 d**：只盯着 x 最大和 y 最大的两个「极端点」，会漏掉中间不被支配的点。

### (b) Hoeffding tree：ε、分裂条件、信息增益、是否分裂 { #q7b }

<span class="src src-final">历年 Final 2019 Q7(b)</span> <span class="ans ans-official">有官方解答</span>

同题：[Final 2022 Q8(b)](final-2022.md#q8b)（更新后的计数、δ、答案完全相同）。类似题：2026 年课堂练习「用计数器表示 Info(T_black)」（[EX26-11Nov-1](../lectures/L14-other-data-stream.md#EX26-11Nov-1)）。

!!! info "用到的知识点"
    - [L14 Slide 9 · 每个叶节点只存计数器 n(属性, 取值, 类别)，新数据来了就加 1](../lectures/L14-other-data-stream.md#s9)
    - [L14 Slide 11 · 只用部分数据时，信息增益不准](../lectures/L14-other-data-stream.md#s11)
    - [L14 Slide 13 · 读「足够多」数据再决定是否分裂](../lectures/L14-other-data-stream.md#s13)
    - [L14 Slide 14 · 分裂条件 Gain(A, T) − Gain(B, T) > ε](../lectures/L14-other-data-stream.md#s14)
    - [L14 Slide 15 · ε 的公式，R = log c（c 为类别数）](../lectures/L14-other-data-stream.md#s15)
    - [L14 Slides 16–18 · Hoeffding tree 算法：更新计数器 → 算每个属性的增益 → 判断是否分裂](../lectures/L14-other-data-stream.md#s16)
    - [L08 Slide 10 · 熵 I(P)，对数以 2 为底](../lectures/L08-classification.md#s10)
    - [L08 Slide 12 · Info(T)、Info(Race, T)、Gain(Race, T) 的计算](../lectures/L08-classification.md#s12)

!!! question "题目（原文）"
    (b) Consider a classification over a data stream where each incoming record has 3 input attributes, namely "Race", "Income" and "Child", and 1 target attribute "Insurance". The goal is to build an ID3 decision tree over this data stream. We learnt in class that the data stream algorithm called "Hoeffding Tree Algorithm" stores the following variables starting from the beginning. Assume that up to the current moment, there is no node splitting in the decision tree. That is, there is only one root node in the tree at this moment.

    ```text
    n(Race, black, yes) = 14
    n(Race, black, no) = 55
    n(Race, white, yes) = 40
    n(Race, white, no) = 10
    n(Income, high, yes) = 49
    n(Income, high, no) = 30
    n(Income, low, yes) = 5
    n(Income, low, no) = 35
    n(child, yes, yes) = 29
    n(child, yes, no) = 10
    n(child, no, yes) = 25
    n(child, no, no) = 55
    ```

    Note that variable "n(Race, black, yes)" denotes the total number of records where "Race" = "black" and "Insurance" = "yes". The other variables have similar meanings.

    Next, we have a new coming record r with (Race, Income, Child, Insurance) = (black, high, yes, yes). We have to update the above variables. Based on the updated variables, we need to determine whether we need to perform a splitting operation on the root node or not. Besides, we know that the splitting condition is related to an error ε which could be computed based on the following formula.

    $$
    \varepsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}
    $$

    where N is the total number of records read and δ is a user parameter. Let δ = 0.1. In this formula, "ln(·)" refers to a natural logarithm (with base equal to 2.718). But, the logarithm used in the ID3 decision tree has the base equal to 2.

    (i) What is the value of ε? Please show the answer up to 6 decimal places.

    (ii) Please state the condition such that if this condition is satisfied, we know we need to perform this splitting operation.

    (iii) Find the information gain of attribute "Race" based on the updated variables. Please show your steps and each answer up to 6 decimal places.

    (iv) You are given that the information gain of attribute "Income" and the information gain of attribute "Child" computed based on the updated variables are 0.1775 and 0.1272, respectively. Please state whether we need to perform this splitting operation and explain it.

!!! tip "同题，保留最新版本"
    本题与 [Final 2022 Q8(b)](final-2022.md#q8b) 相同，完整分步解析见该处。

---

## Q8 · 数据仓库物化视图 + SVM 目标函数 (20 分) { #q8 }

本题两个小题：(a) 数据仓库（L12），(b) 支持向量机（L09）。两小题合计 20 分。

### (a) 由物化视图推出 COUNT 与 AVG 查询 { #q8a }

<span class="src src-final">历年 Final 2019 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：2026 HW3 Q1（[HW26-3-Q1](../lectures/L12-data-warehouse.md#HW26-3-Q1)，同一张表 T，换成 7 个查询、每个物化答案 4GB；历年作业 C07 与该题题干相同，已并入该题）。

!!! info "用到的知识点"
    - [L12 Slide 6 · 表 T(part, supplier, customer, SP)](../lectures/L12-data-warehouse.md#s6)
    - [L12 Slide 8 · group-by 视图：SUM(SP)，以及 AVG(SP)、MAX(SP)、MIN(SP) 等聚合](../lectures/L12-data-warehouse.md#s8)
    - [L12 Slide 9 · 视图格 (lattice) 与各视图大小：小视图可以从大视图算出](../lectures/L12-data-warehouse.md#s9)
    - [L12 Slides 10–12 · 访问代价 (access cost) = 回答查询时读取的物化视图的大小](../lectures/L12-data-warehouse.md#s10)

!!! question "题目（原文）"
    **Q8 (20 Marks)**

    Consider a table T: (part, supplier, customer, price) where "part" is an attribute for parts, "supplier" is an attribute for suppliers, "customer" is an attribute for customers and "price" is an attribute for prices. A record (p, s, c, x) means that the part p, supplied by supplier s and bought by customer c, has its price x. Suppose that the total size of this table is 10GB. We materialize this table.

    (a) Consider the following six queries, namely Q1, Q2, Q3, Q4, Q5 and Q6.

    Q1: We want to find the total price (or the sum of the prices) for each combination of part and customer.
    Q2: We want to find the total price (or the sum of the prices) for each part.

    Q3: We want to find the total number of records in T for each combination of part and customer.
    Q4: We want to find the total number of records in T for each part.

    Q5: We want to find the average price for each combination of part and customer.
    Q6: We want to find the average price for each part.

    Suppose that we materialize the answers of Q1, Q3 and Q5. Each of these answers occupies 1GB storage.
    We know that we can find the answer of Q2 from the answer of Q1 only in class.

    (i) Is it a must that we can find the answer of Q4 from the answer of Q3 only? If yes, please explain it. Otherwise, please give what kinds of additional information (in addition to the answer of Q3) we can use with the minimum overall access cost (in terms of the total size of all materialized views accessed) and explain it.

    (ii) Is it a must that we can find the answer of Q6 from the answer of Q5 only? If yes, please explain it. Otherwise, please give what kinds of additional information (in addition to the answer of Q5) we can use with the minimum overall access cost (in terms of the total size of all materialized views accessed) and explain it.

??? success "分步解析与答案"
    **思路**：Q1/Q3/Q5 是按 (part, customer) 分组的「细」视图，Q2/Q4/Q6 是只按 part 分组的「粗」视图。课上讲过 SUM 可以由细到粗直接合并（Q2 由 Q1 得到）：把同一个 part 下各个 customer 的和加起来就行。关键在于判断 COUNT 和 AVG 能否同样直接合并。

    **(i) Q4 能否只由 Q3 得到？能。**

    Q3 的答案每行是 (p, c, C)，C 是 T 中 part = p 且 customer = c 的记录条数。T 中 part = p 的记录，按 customer 分成互不重叠的几组，所以

    $$
    \text{COUNT}(p)=\sum_{c}C_{p,c}
    $$

    做法：对每个 part p，把 Q3 答案中所有 part = p 的行的 C 加起来，得到总数 C，把 (p, C) 插入 Q4 的答案。只读 Q3（1GB）。

    （官方原文 "count the total number of records" 指的是 T 中的记录总数，也就是把 Q3 里的计数值加起来，而不是数 Q3 答案有多少行。）

    **(ii) Q6 能否只由 Q5 得到？不能。**

    *为什么不能*：平均数不能直接「平均平均数」。举个小例子：part p1 卖给 c1 一次，价格 10，平均 10；卖给 c2 三次，价格都是 2，平均 2。p1 的真实平均价格是 $(10+2+2+2)/4=4$，但两个平均数的平均是 $(10+2)/2=6$，错了。原因是每个 (p, c) 组的记录数不同，必须**按记录数加权**。只有 Q5 时不知道每组有几条记录。

    *需要什么*：每个 (p, c) 组的记录数 $C_{p,c}$，这正是 Q3 的答案。于是

    $$
    \text{AVG}(p)=\frac{\sum_c A_{p,c}\times C_{p,c}}{\sum_c C_{p,c}}
    $$

    其中 $A_{p,c}\times C_{p,c}$ 还原出这一组的价格总和。需要读 Q5 和 Q3，总访问代价 1GB + 1GB = **2GB**，是最小代价（只读一个视图不够，而直接读原表要 10GB）。

    官方给的伪代码：

    ```text
    For each part p, we do the following.
      we initialize the SUM variable to be 0.
      we initialize the TOTAL variable to be 0.
      For each combination of part and customer c where the part is equal to p,
          we obtain the average price A for (c, p) from the answer of Q5
              and the total number of records in T for (c, p) from the answer of Q3.
          we increment SUM by A x C.
          we increment TOTAL by C.
      we construct a record (p, AVG) where AVG = SUM/TOTAL
      we insert this record into the answer of Q6.
    ```

    **最终答案（官方）**

    - (i) Yes. For each part p, we count the total number of records in the answer of Q3 and insert a record (p, C) into the answer of Q4.
    - (ii) No. We need one additional kind of information, the answer of Q3, in addition to the answer of Q5. The total access cost is 2GB only (the minimum access cost). 然后是上面的伪代码。

    **考场标准答法（English）**

    > (i) Yes. Each row of the answer of Q3 is (p, c, C), where C is the number of records in T with part p and customer c. For each part p, we sum up the counts C over all customers c with part p, obtaining the total number of records for p, and insert (p, total) into the answer of Q4. Only the answer of Q3 (1GB) is accessed.
    >
    > (ii) No. AVG is not distributive: the average price of a part is not the average of the per-(part, customer) averages, because different combinations have different numbers of records. We need one additional kind of information, the answer of Q3 (the count C for each combination). For each part p, AVG(p) = Σ_c (A × C) / Σ_c C, where A comes from Q5 and C comes from Q3. The total access cost is 1GB + 1GB = 2GB, which is the minimum.

!!! warning "易错点"
    - **COUNT 可以由细到粗合并，但合并方式是「求和」**：把 Q3 里的计数加起来，不是数 Q3 有多少行（那样得到的是 part 有多少个不同 customer）。
    - **AVG 不能直接合并**：平均数的平均 ≠ 总平均，需要用计数加权。这是数据仓库里 distributive（SUM、COUNT、MAX、MIN）与 algebraic（AVG = SUM/COUNT）的区别。
    - (ii) 要写清楚**用哪些视图**和**总代价 2GB**，并说明这是最小的。

### (b) SVM：为什么要改写目标函数；约束有多少个 { #q8b }

<span class="src src-final">历年 Final 2019 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 B10（[PHW2-Q10](../lectures/L09-svm.md#PHW2-Q10)，题目与官方答案完全相同）。类似题：[Final 2020 Q6](final-2020.md#q6)（SVM 是二次规划）、[Final 2022 Q3(b)](final-2022.md#q3)（写出线性 SVM 的二次规划）。

!!! info "用到的知识点"
    - [L09 Slides 12–13 · 每个点的约束 y(w1x1 + w2x2 + b) ≥ 1（y 取 +1/−1）](../lectures/L09-svm.md#s12)
    - [L09 Slide 15 · 最大化 margin = 2/√(w1² + w2²)，约束对每个数据点成立](../lectures/L09-svm.md#s15)
    - [L09 Slide 16 · 改写成最小化 (w1² + w2²)/2](../lectures/L09-svm.md#s16)
    - [L09 Slide 17 · 二次目标 (quadratic objective) + 线性约束 (linear constraints) = 二次规划 (quadratic programming)](../lectures/L09-svm.md#s17)

!!! question "题目（原文）"
    (b) Consider a classification problem for the table with two input attributes, namely A1 and A2, and one target attribute Y, containing 200 records.

    (i) In the support vector machine, we learnt that we want to maximize the margin in a classification problem. We learnt that the margin is equal to

    $$
    \frac{2}{\sqrt{w_1^2+w_2^2}}
    $$

    where w1 and w2 are two variables to be found. In class, we learnt that we need to re-write the objective function as $w_1^2 + w_2^2$ and then we want to minimize this objective function. Why do we need to re-write this objective function?

    (ii) In the support vector machine, how many constraints are there in form of $Y(w_1A_1 + w_2A_2 + b) \ge 1$ where w1, w2 and b are three variables to be found?

??? success "分步解析与答案"
    **思路**：(i) 考的是 [L09 s15 → s16 → s17](../lectures/L09-svm.md#s15) 这三页的逻辑；(ii) 考的是约束从哪里来。

    **(i) 为什么改写**

    1. **改写不改变最优解**：$\dfrac{2}{\sqrt{w_1^2+w_2^2}}$ 越大 ⇔ $\sqrt{w_1^2+w_2^2}$ 越小 ⇔ $w_1^2+w_2^2$ 越小（分母越小分数越大；对非负数开方不改变大小顺序）。所以「最大化 margin」和「最小化 $w_1^2+w_2^2$」得到同一组 $w_1,w_2,b$。
    2. **改写后变成标准问题**：原目标带分式和根号，是非线性 (non-linear) 函数，不好求解。$w_1^2+w_2^2$ 是二次 (quadratic) 函数，约束 $y(w_1x_1+w_2x_2+b)\ge 1$ 对未知数 $w_1,w_2,b$ 是线性的。「二次目标 + 线性约束」就是**二次规划 (quadratic programming)**，已有很多成熟高效的求解方法（[L09 s17](../lectures/L09-svm.md#s17)）。

    （课件 s16 写的是 $(w_1^2+w_2^2)/2$，多一个 1/2 只是为了求导方便，不影响最优解。）

    **(ii) 约束个数**

    [L09 s15](../lectures/L09-svm.md#s15) 写的是约束 "for each data point (x1, x2, y)"：每个训练点都要被分到间隔带的正确一侧，所以每条记录贡献一个约束。表中有 200 条记录，所以有 **200** 个约束。

    **最终答案（官方）**

    - (i) We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.
    - (ii) 200

    **考场标准答法（English）**

    > (i) Maximizing 2/sqrt(w1² + w2²) is equivalent to minimizing w1² + w2², so the optimal solution is unchanged. We re-write it to transform the objective function from a non-linear form into a quadratic form. Since the constraints y(w1x1 + w2x2 + b) ≥ 1 are linear, the problem becomes a quadratic programming problem, which has many existing efficient techniques.
    >
    > (ii) 200. There is one constraint for each record (data point), and there are 200 records.

!!! warning "易错点"
    - (i) 的关键词是 **non-linear → quadratic** 和 **quadratic programming**，答题时一定要写出这两个词。
    - (ii) 不是 2（属性个数），也不是 3（未知数个数），而是记录个数 200。

---

## Q9 · ID3 vs CART 反例 + 基于熵的子空间聚类 (20 分) { #q9 }

本题两个小题：(a) 决策树的两种不纯度指标（L08），(b) 子空间聚类（L07）。两小题合计 20 分。

### (a) Imp-CART(A) > Imp-CART(B) 是否一定推出 Imp-ID3(A) > Imp-ID3(B)？ { #q9a }

<span class="src src-final">历年 Final 2019 Q9(a)</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 B07(d)（[PHW2-Q7](../lectures/L08-classification.md#PHW2-Q7)，题目与官方答案相同）。类似题：[Final 2020 Q2](final-2020.md#q2)（CART 建树）。

!!! info "用到的知识点"
    - [L08 Slide 10 · 熵 (entropy) I(P) = −Σ p log p，以 2 为底](../lectures/L08-classification.md#s10)
    - [L08 Slides 12–14 · ID3：Info(T)、Info(A, T)、Gain(A, T) = Info(T) − Info(A, T)](../lectures/L08-classification.md#s12)
    - [L08 Slide 25 · CART 的不纯度指标 Gini：I(P) = 1 − Σ p²](../lectures/L08-classification.md#s25)
    - [L08 Slides 26–27 · CART 下的 Gain 计算例子](../lectures/L08-classification.md#s26)

!!! question "题目（原文）"
    **Q9 (20 Marks)**

    (a) We know how to compute the impurity measurement of an attribute A under the ID3 decision tree, denoted by Imp-ID3(A) (where Imp-ID3(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under ID3)). We also know how to compute the impurity measurement of an attribute A under the CART decision tree, denoted by Imp-CART(A) (where Imp-CART(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under CART)). Consider two attributes A and B. Is it always true that if **Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?** If yes, please show that it is true. Otherwise, please give a counter example showing that this is not true and then explain it.

    （加粗部分在原卷 PDF 中是黄色高亮。）

??? success "分步解析与答案"
    **思路**：ID3 用熵、CART 用 Gini，两者都衡量「不纯度」，但函数形状不同，对同一组数据给出的属性排序不一定相同。要说明「不一定成立」，只需构造一个反例：属性 A、B 在 CART 下 A 更好，在 ID3 下 B 更好。官方答案用概率描述反例，然后分别按 ID3 和 CART 计算两个属性的 Gain。

    **Step 1：官方给出的反例（用概率描述）**

    | 量 | 值 |
    |---|---|
    | P(Insurance = Yes)，P(Insurance = No) | 1/2，1/2 |
    | P(A = 0)，P(A = 1) | 1/2，1/2 |
    | P(Yes \| A = 0)，P(No \| A = 0) | 3/4，1/4 |
    | P(Yes \| A = 1)，P(No \| A = 1) | 3/4，1/4 |
    | P(B = 0)，P(B = 1) | 1/8，7/8 |
    | P(Yes \| B = 0)，P(No \| B = 0) | 1，0 |
    | P(Yes \| B = 1)，P(No \| B = 1) | 1/3，2/3 |

    （A 的两个分支和 [L08 s12](../lectures/L08-classification.md#s12) 里 Race 的两个分支一样，都是「3:1」的分布；B 的一个分支是纯的，另一个分支是「1:2」，和 [L08 s13](../lectures/L08-classification.md#s13) 里的 Income 类似。）

    **Step 2：按 ID3（熵）计算**，log 以 2 为底，约定 $0\log 0=0$。

    $$
    \text{Info}(T)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=1
    $$

    属性 A：两个分支都是 (3/4, 1/4)。

    $$
    \begin{aligned}
    \text{Info}(T_0)&=-\tfrac34\log\tfrac34-\tfrac14\log\tfrac14=0.3113+0.5=0.8113\\
    \text{Info}(T_1)&=0.8113\\
    \text{Info}(A,T)&=\tfrac12\times 0.8113+\tfrac12\times 0.8113=0.8113\\
    \text{Gain}(A,T)&=1-0.8113=0.1887
    \end{aligned}
    $$

    属性 B：

    $$
    \begin{aligned}
    \text{Info}(T_0)&=-1\log 1-0\log 0=0\\
    \text{Info}(T_1)&=-\tfrac13\log\tfrac13-\tfrac23\log\tfrac23=0.5283+0.3900=0.9183\\
    \text{Info}(B,T)&=\tfrac18\times 0+\tfrac78\times 0.9183=0.8035\\
    \text{Gain}(B,T)&=1-0.8035=0.1965
    \end{aligned}
    $$

    所以 ID3 下 Gain(A, T) = 0.1887 < Gain(B, T) = 0.1965，即 **Imp-ID3(A) < Imp-ID3(B)**。

    **Step 3：按 CART（Gini）计算**，Gini $I(P)=1-\sum_j p_j^2$（[L08 s25](../lectures/L08-classification.md#s25)）。

    $$
    \text{Info}(T)=1-\left(\tfrac12\right)^2-\left(\tfrac12\right)^2=\tfrac12
    $$

    属性 A：

    $$
    \begin{aligned}
    \text{Info}(T_0)&=1-\left(\tfrac34\right)^2-\left(\tfrac14\right)^2=1-\tfrac{9}{16}-\tfrac{1}{16}=0.375\\
    \text{Info}(T_1)&=0.375\\
    \text{Info}(A,T)&=\tfrac12\times 0.375+\tfrac12\times 0.375=0.375\\
    \text{Gain}(A,T)&=\tfrac12-0.375=0.125
    \end{aligned}
    $$

    属性 B：

    $$
    \begin{aligned}
    \text{Info}(T_0)&=1-1^2-0^2=0\\
    \text{Info}(T_1)&=1-\left(\tfrac13\right)^2-\left(\tfrac23\right)^2=1-\tfrac19-\tfrac49=0.444\\
    \text{Info}(B,T)&=\tfrac18\times 0+\tfrac78\times 0.444=0.3885\\
    \text{Gain}(B,T)&=\tfrac12-0.3885=0.1115
    \end{aligned}
    $$

    所以 CART 下 Gain(A, T) = 0.125 > Gain(B, T) = 0.1115，即 **Imp-CART(A) > Imp-CART(B)**。

    **Step 4：结论**：同一对属性，CART 认为 A 更好，ID3 却认为 B 更好。所以「Imp-CART(A) > Imp-CART(B) ⇒ Imp-ID3(A) > Imp-ID3(B)」**不总是成立**。

    **直观理解**：B 有一个完全纯的小分支（占 1/8）。熵对「纯」特别敏感（$-p\log p$ 在 p 接近 0 或 1 时变化很陡），所以 ID3 更偏爱 B；Gini 是平方函数，曲线更平缓，对这个小纯分支奖励较少，于是 CART 更偏爱分布均匀改善的 A。

    **最终答案（官方）**：No. 给出上面的反例，在该例中 "Imp-CART(A) > Imp-CART(B)" but "Imp-ID3(A) < Imp-ID3(B)"。

    **考场标准答法（English）**

    > No. Counter example: P(Insurance = Yes) = P(Insurance = No) = 1/2. For attribute A: P(A = 0) = P(A = 1) = 1/2, P(Yes | A = 0) = P(Yes | A = 1) = 3/4. For attribute B: P(B = 0) = 1/8 with P(Yes | B = 0) = 1, and P(B = 1) = 7/8 with P(Yes | B = 1) = 1/3.
    >
    > ID3: Info(T) = 1. Info(A, T) = 1/2·0.8113 + 1/2·0.8113 = 0.8113, so Gain(A, T) = 0.1887. Info(B, T) = 1/8·0 + 7/8·0.9183 = 0.8035, so Gain(B, T) = 0.1965. Thus Imp-ID3(A) < Imp-ID3(B).
    >
    > CART: Info(T) = 1 − (1/2)² − (1/2)² = 1/2. Info(A, T) = 0.375, so Gain(A, T) = 0.125. Info(B, T) = 7/8·0.444 = 0.3885, so Gain(B, T) = 0.1115. Thus Imp-CART(A) > Imp-CART(B).
    >
    > In conclusion, it is possible that Imp-CART(A) > Imp-CART(B) but Imp-ID3(A) < Imp-ID3(B).

!!! warning "易错点"
    - **「是否总成立」类题目**：答 No 时必须给出**具体反例并算出数值**，只说「两个公式不同」拿不到分。
    - **CART 的 Info(T) 是 1/2，不是 1**：两类各半时 Gini = 1 − 1/4 − 1/4 = 1/2。
    - Gain 是「整体不纯度 − 加权分支不纯度」，ID3 和 CART 都用同样的结构，只是把熵换成 Gini。

### (b) 基于熵的子空间聚类（网格 4×4×4，阈值 2.0） { #q9b }

<span class="src src-final">历年 Final 2019 Q9(b)</span> <span class="ans ans-official">有官方解答</span>

同题：2026 年课堂练习 Exercise 4 Q5（[EX26-7Oct-1](../lectures/L07-subspace-clustering.md#EX26-7Oct-1)，题目与数据完全相同）、历年课堂练习 EX04 Q5。类似题（同一组 10 个点）：[Final 2020 Q8](final-2020.md#q8)、[Final 2022 Q5](final-2022.md#q5)。

!!! info "用到的知识点"
    - [L07 Slide 30 · 熵 H(X) = −Σ p(x) log p(x)，以 2 为底，单位 bit](../lectures/L07-subspace-clustering.md#s30)
    - [L07 Slides 32–33 · 多个变量的联合熵 (joint entropy)](../lectures/L07-subspace-clustering.md#s32)
    - [L07 Slides 35–37 · 每维等长划分成网格；格子密度 d(x)；H(X1, X2) = −Σ d(x) log d(x)](../lectures/L07-subspace-clustering.md#s35)
    - [L07 Slides 38–39 · good clustering：H(X1, …, Xk) ≤ ω；目标是找出所有有 good clustering 的子空间](../lectures/L07-subspace-clustering.md#s38)
    - [L07 Slide 47 · 引理：k 维子空间有 good clustering ⇒ 它的每个 (k−1) 维投影也有](../lectures/L07-subspace-clustering.md#s47)
    - [L07 Slides 48–51 · 用 Apriori 思路逐层生成子空间（Join + Prune）](../lectures/L07-subspace-clustering.md#s48)

!!! question "题目（原文）"
    (b) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40.
    Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.
    Consider the entropy-based subspace clustering. Let the entropy threshold be 2.0.
    Find all subspaces containing good clusters. Please show your steps. All fractional numbers are required to be shown up to 2 decimal places.

??? success "分步解析与答案"
    **思路**：熵越小，数据越集中在少数几个格子里，聚类越「好」。按 Apriori 的套路逐层做：先算每个一维子空间的熵，≤ 2.0 的进入 L1；再由 L1 生成二维候选，算联合熵得到 L2；再生成三维候选……直到候选为空（[L07 s48–s51](../lectures/L07-subspace-clustering.md#s48)）。能这样剪枝，是因为引理（[L07 s47](../lectures/L07-subspace-clustering.md#s47)）：加一维熵不会变小，高维好则低维一定好。

    !!! note "前置知识：本题会反复用到的三个熵值"
        熵的每一项是 $-p\log_2 p$。本题的概率只有 0.1、0.2、0.4 三种，先算好：

        - $-0.1\log_2 0.1=0.1\times 3.3219=0.3322$
        - $-0.2\log_2 0.2=0.2\times 2.3219=0.4644$
        - $-0.4\log_2 0.4=0.4\times 1.3219=0.5288$

        概率为 0 的格子贡献 0（约定 $0\log 0=0$）。

    **Step 1：把每个点放进格子**：X1 = [1, 10]，X2 = [11, 20]，X3 = [21, 30]，X4 = [31, 40]，Y、Z 同理。

    | Point | Cell |
    |---|---|
    | (11, 13, 5) | (X2, Y2, Z1) |
    | (12, 11, 21) | (X2, Y2, Z3) |
    | (11, 17, 27) | (X2, Y2, Z3) |
    | (13, 14, 38) | (X2, Y2, Z4) |
    | (22, 37, 36) | (X3, Y4, Z4) |
    | (24, 31, 27) | (X3, Y4, Z3) |
    | (25, 35, 21) | (X3, Y4, Z3) |
    | (29, 34, 4) | (X3, Y4, Z1) |
    | (35, 5, 4) | (X4, Y1, Z1) |
    | (36, 6, 5) | (X4, Y1, Z1) |

    **Step 2：一维子空间（size 1）**：每个格子的密度 = 落在里面的点数 / 10。

    | 维度 | 单元 1 | 单元 2 | 单元 3 | 单元 4 | 熵 |
    |---|---|---|---|---|---|
    | X | X1: 0 | X2: 0.4 | X3: 0.4 | X4: 0.2 | 1.52 |
    | Y | Y1: 0.2 | Y2: 0.4 | Y3: 0 | Y4: 0.4 | 1.52 |
    | Z | Z1: 0.4 | Z2: 0 | Z3: 0.4 | Z4: 0.2 | 1.52 |

    以 X 为例：

    $$
    H(X)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=0.5288+0.5288+0.4644=1.52
    $$

    Y、Z 的密度也是两个 0.4、一个 0.2，熵同为 1.52。三个都 ≤ 2.0：

    L1 = {{X}, {Y}, {Z}}

    **Step 3：二维子空间（size 2）**：C2 = {XY, XZ, YZ}（L1 两两组合，所有一维子集都在 L1 中，不剪枝）。

    *XY*：

    | | Y1 | Y2 | Y3 | Y4 |
    |---|---|---|---|---|
    | X1 | 0 | 0 | 0 | 0 |
    | X2 | 0 | 0.4 | 0 | 0 |
    | X3 | 0 | 0 | 0 | 0.4 |
    | X4 | 0.2 | 0 | 0 | 0 |

    $$
    H(XY)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0
    $$

    *XZ*（空格表示 0）：

    | | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | 0.1 | | 0.2 | 0.1 |
    | X3 | 0.1 | | 0.2 | 0.1 |
    | X4 | 0.2 | | | |

    有 4 个格子是 0.1，3 个格子是 0.2：

    $$
    H(XZ)=-0.1\log 0.1\times 4-0.2\log 0.2\times 3=1.3288+1.3932=2.72>2.0
    $$

    *YZ*：

    | | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | Y1 | 0.2 | | | |
    | Y2 | 0.1 | | 0.2 | 0.1 |
    | Y3 | | | | |
    | Y4 | 0.1 | | 0.2 | 0.1 |

    $$
    H(YZ)=-0.1\log 0.1\times 4-0.2\log 0.2\times 3=2.72>2.0
    $$

    所以 L2 = {XY}。

    **Step 4：三维子空间（size 3）**：唯一可能的候选是 XYZ，但它的二维子集 XZ、YZ 不在 L2 中，Prune 后被删掉。由引理，XZ 已经不好，加上 Y 后熵只会更大，XYZ 不可能好。所以 C3 = ∅，算法结束。

    **最终答案（官方）**：Subspaces = {{X}, {Y}, {Z}, {X, Y}}

    **考场标准答法（English）**

    > Cells: (11,13,5) → (X2,Y2,Z1), (12,11,21) → (X2,Y2,Z3), (11,17,27) → (X2,Y2,Z3), (13,14,38) → (X2,Y2,Z4), (22,37,36) → (X3,Y4,Z4), (24,31,27) → (X3,Y4,Z3), (25,35,21) → (X3,Y4,Z3), (29,34,4) → (X3,Y4,Z1), (35,5,4) → (X4,Y1,Z1), (36,6,5) → (X4,Y1,Z1).
    >
    > Size 1: densities of X are X1 0, X2 0.4, X3 0.4, X4 0.2, so H(X) = −0.4 log 0.4 − 0.4 log 0.4 − 0.2 log 0.2 = 1.52. Similarly H(Y) = 1.52 and H(Z) = 1.52. All ≤ 2.0, so L1 = {{X}, {Y}, {Z}}.
    >
    > Size 2: C2 = {XY, XZ, YZ}. H(XY) = 1.52 (cells 0.4, 0.4, 0.2). H(XZ) = −0.1 log 0.1 × 4 − 0.2 log 0.2 × 3 = 2.72. H(YZ) = 2.72. So L2 = {XY}.
    >
    > Size 3: the only candidate XYZ is pruned because XZ and YZ are not in L2, so C3 = ∅.
    >
    > Subspaces containing good clusters: {X}, {Y}, {Z}, {X, Y}.

!!! warning "易错点"
    - **格子边界**：[11, 20] 是第 2 格，21 属于第 3 格（如 (12, 11, 21) 的 Z = 21 → Z3），5 和 4 都在第 1 格。
    - **熵 ≤ ω 才是好的**：熵越小越好，不要反过来。
    - **答案包含一维子空间**：{X}、{Y}、{Z} 也是答案的一部分，只写 {X, Y} 会丢分。
    - 题目要求 **2 位小数**。
    - Size 3 要写出「XZ、YZ 不在 L2，所以 C3 = ∅」的理由。

---

## Q10 · 用 Space-Saving 做滑动窗口：最大相对误差 (20 分) { #q10 }

<span class="src src-final">历年 Final 2019 Q10</span> <span class="ans ans-official">有官方解答</span>

类似题：2026 HW3 Q3（[HW26-3-Q3](../lectures/L13-data-stream.md#HW26-3-Q3)，同样是 batch-based 滑动窗口复用 Space-Saving；历年作业 C03 与该题逐字相同，已并入该题）。

!!! info "用到的知识点"
    - [L13 Slide 37 · Space-Saving：输入支持度阈值 s 和内存参数 M](../lectures/L13-data-stream.md#s37)
    - [L13 Slide 38 · M = 内存中最多能存的条目 (entry) 数](../lectures/L13-data-stream.md#s38)
    - [L13 Slide 39 · 算法：条目 (e, f, Δ)、变量 p_e、输出 f + Δ ≥ sN 的项](../lectures/L13-data-stream.md#s39)
    - [L13 Slide 40 · 最大误差 E ≤ 1/M（以占数据流长度的比例计）](../lectures/L13-data-stream.md#s40)
    - [L13 Slides 44–46 · 滑动窗口：按批 (batch) 存储，只保留最近 4 批，旧批整批删除](../lectures/L13-data-stream.md#s44)

!!! question "题目（原文）"
    **Q10 (20 Marks)**

    We are given a sequence of data points (where each data point is a *single* item) which come in real time. Let s be the support threshold (in fraction) for finding frequent items (e.g., 20%). That is, consider a sequence of n data points, if the frequency of an item over this sequence is at least sn, then this item is a frequent item.

    Consider the first problem of finding frequent *items* on the sequence from the first data point to the k-th data point where k is a positive integer.

    We are given an algorithm called SpaceSaving. Given a sequence S of data points, the *summary* stored in the Space-Saving algorithm for this set is denoted by SpaceSaving(S). Let X = SpaceSaving(S). X contains two components. The first component denoted by X.E contains a list of entries each in the form of (e, f, Δ) where e is the item number, f is the frequency of the item (recorded after this entry is created in the summary) and Δ is the maximum possible error in f. The second component denoted by X.p is equal to the variable $p_e$ used in algorithm Space-Saving (which is the greatest possible frequency error (i.e., the greatest possible difference between f and $f_o$ where f is the frequency stored in the entry of an item and $f_o$ is the (actual) frequency of the item over the sequence S)).

    For each item stored in the summary X in the form of (e, f, Δ), the estimated frequency of this item is defined to be f + Δ. For each item not stored in the summary X, the estimated frequency of this item is defined to be X.p. For each item, the *relative error* in the estimated frequency of this item for algorithm SpaceSaving is defined to be $(f' - f_o)/f_o$ where f' is the estimated frequency of this item and $f_o$ is the (actual) frequency of the item over the sequence S.

    Let Y be the greatest possible number of entries stored in the memory used by algorithm SpaceSaving. It is shown that the greatest relative error in the estimated frequency of an item for algorithm SpaceSaving is equal to 1/Y.

    We want to make use of the result from the first problem to address the second problem to be described next.

    Consider the second problem of finding frequent items over a sliding window (i.e., finding frequent items on the sequence from the k-th data point to the k'-th data point where k and k' are two positive integers and k < k'). Assume that we use the *batch-based approach* (which will be elaborated next) for this purpose. Let B be the batch size. The first B-th data points form the first batch. The next B-th data points form the second batch. We can also form other batches for the remaining data points. Let $B_i$ be the i-th batch. Whenever we reach the boundary of the batch (i.e., whenever we finish reading the last data point in the batch and are ready to read the first data point in the next batch), we want to return all frequent items over the 4 recent batches. Define N = 4B.

    Suppose that we want to re-use the Space-Saving algorithm.

    We have the following algorithm for this purpose.

    - Let X1 be the summary stored in the oldest batch among the 4 recent batches.
    - Let X2 be the summary stored in the 2nd oldest batch among the 4 recent batches.
    - Let X3 be the summary stored in the 3rd oldest batch among the 4 recent batches.
    - Let X4 be the summary stored in the 4th oldest batch among the 4 recent batches.
    - Assume the whole memory M is divided into two parts, namely M1 and M2. Memory M1 can store all data points in a single batch while memory M2 is used to store X1, X2, X3 and X4.
    - Suppose that M2 is divided into four equal parts such that each part stores a summary Xi where i = 1, 2, 3 and 4.
    - For the first four batches,
        - X1 ← SpaceSaving(B1)
        - X2 ← SpaceSaving(B2)
        - X3 ← SpaceSaving(B3)
        - X4 ← SpaceSaving(B4)
    - For the each of the other remaining batches, says Bi, where i = 5, 6, …
        - Discard the content of X1
        - X1 ← X2
        - X2 ← X3
        - X3 ← X4
        - X4 ← SpaceSaving(Bi)
    - We output the frequency of each item e such that g(e) ≥ sN where g(e) is defined below and is regarded as the estimated frequency of e.

        Given an item e, g(e) is defined to be $\sum_{i=1}^{4} h(e, X_i)$

        Given an item e and a summary X, h(e, X) is equal to f + Δ if there exists an entry (e, f, Δ) for e in X.E. It is equal to X.p otherwise.

    Note that the above symbol "←" means that the content at the right hand side of this symbol is assigned to the content at the left hand side of this symbol.

    Suppose that the memory size for M2 is 4096 bytes. (Note: You can regard that "byte" is a storage unit in the memory). Consider a summary X. Each entry in the form of (e, f, Δ) which is stored in the first component of X (i.e., X.E) occupies 12 bytes. The second component of X (i.e., X.p) occupies 4 bytes.

    For each item, what is the greatest *relative error* in the estimated frequency of this item for the above algorithm? Please show your steps and show your answer up to 6 decimal places. Given an item e in an entry, the *relative error* in the estimated frequency of this item is defined to be $(g(e) - f_o)/f_o$ where $f_o$ is the (actual) frequency of this item over the sequence of the 4 recent batches.

    **End of Paper**

??? success "分步解析与答案"
    **思路**：题目很长，但核心只有一句：Space-Saving 最多存 Y 个条目时，最大误差是 1/Y（[L13 s40](../lectures/L13-data-stream.md#s40) 的 $E\le 1/M$）。所以只要算出**每个摘要 Xi 最多能存多少个条目**，再说明 4 个批次合起来误差比例不变。

    !!! note "前置知识：Space-Saving 在做什么（L13 s39）"
        - 内存里最多存 M 个条目 (e, f, Δ)：e 是项，f 是这个条目建立后 e 出现的次数，Δ 是 f 可能少算的最大值。
        - 新项到来时，若已有条目就 f + 1；若没有且内存已满，就把 $p_e$ 设为当前最小的 f + Δ，删掉 f + Δ ≤ $p_e$ 的条目，再加入 (e, 1, $p_e$)。
        - 估计频率 = f + Δ，它不会低估真实频率，最多高估 $p_e$。
        - 结论：长度为 n 的流上，任何估计频率的误差都不超过 n/M，**占流长度的比例**不超过 1/M。

    **Step 1：每个摘要分到多少内存**：M2 = 4096 bytes 平均分成 4 份：

    $$
    4096/4=1024\ \text{bytes}
    $$

    **Step 2：每个摘要最多存多少个条目**：一份 1024 bytes 里，X.p 固定占 4 bytes，剩下的给条目：

    $$
    1024-4=1020\ \text{bytes},\qquad 1020/12=85\ \text{entries}
    $$

    所以 Y = 85。单个摘要（一个批次，长度 B）里，任何估计频率的最大误差（in fraction）是

    $$
    1/85=0.011765
    $$

    也就是说，单个批次上的误差次数不超过 $B/85$。

    **Step 3：4 个批次合起来**：g(e) 是 4 个摘要的估计值相加，误差也最多相加。4 个批次的误差次数最多为

    $$
    4\times\frac{B}{85}=\frac{4B}{85}
    $$

    窗口长度 N = 4B，所以误差占窗口长度的比例是

    $$
    \frac{4B}{85}\times\frac{1}{4B}=\frac{1}{85}=0.011765
    $$

    直观理解：每个批次的误差都是「本批长度的 1/85」，四批加起来就是「总长度的 1/85」，比例不变。

    （官方解答把这里的 relative error 按「误差占窗口长度 N 的比例 (in fraction)」来算，这和题目引用的结论「greatest relative error = 1/Y」以及课件 $E\le 1/M$ 的口径一致。考试时照这个口径写即可。）

    **最终答案（官方）**

    Since the memory is divided into four equal parts, each part occupies 4096/4 = 1024 bytes.
    Consider a single part. This part stores a summary X which contains two components. The second component X.p occupies 4 bytes. Thus, the first component X.E occupies 1024 − 4 = 1020 bytes. Since each entry occupies 12 bytes, the first component X.E can store 1020/12 = 85 entries. The greatest error in any estimated frequency (in fraction) within this summary X is equal to 1/85 = 0.011765.
    Consider 4 parts together. The greatest error in any estimated frequency (in count) is equal to 1/85 × 4B = 4B/85. The greatest error in any estimated frequency (in fraction) is equal to 4B/85 × 1/4B = 1/85 = **0.011765**.

    **考场标准答法（English）**

    > Each of the four parts of M2 has 4096/4 = 1024 bytes. In one part, X.p takes 4 bytes, so X.E has 1024 − 4 = 1020 bytes and can store 1020/12 = 85 entries (Y = 85). Hence the greatest error in any estimated frequency (in fraction) within one summary is 1/85, i.e., at most B/85 in count for one batch.
    >
    > Over the 4 recent batches, the greatest error in count is 4 × B/85 = 4B/85, and in fraction it is (4B/85)/(4B) = 1/85 = 0.011765.

<span id="q10-v2"></span>

??? example "另一版本试卷：Q10（版本 2，M2 = 8176 bytes）"
    <span class="src src-final">历年 Final 2019 Q10（版本2）</span> <span class="ans ans-official">有官方解答</span>

    **题目**：我们没有版本 2 的题目卷。根据参考答案，版本 2 与上面完全相同，只是 **M2 的大小为 8176 bytes**（每个条目仍占 12 bytes，X.p 仍占 4 bytes，平均分成 4 份，仍是最近 4 个批次）。

    **解答（官方）**

    1. 每份内存：$8176/4=2044$ bytes。
    2. 去掉 X.p 的 4 bytes：$2044-4=2040$ bytes。
    3. 条目数：$2040/12=170$ entries。
    4. 单个摘要的最大误差（in fraction）：$1/170=0.005882$。
    5. 4 个批次合起来，误差次数最多 $\frac{1}{170}\times 4B=\frac{4B}{170}$；除以 N = 4B，比例仍为 $1/170=$ **0.005882**。

    内存翻倍（约），条目数翻倍，误差减半：这正是 $E\le 1/M$ 的含义。

!!! warning "易错点"
    - **先减 X.p 的 4 bytes 再除以 12**：直接 1024/12 = 85.33 是错的。版本 1 的 1020/12 = 85、版本 2 的 2040/12 = 170 恰好整除，这是出题人刻意设计的，如果你算出小数，多半漏减了 4。
    - **4 个批次合并不改变误差比例**：不要写成 4/85。误差次数是 4 倍，窗口长度也是 4 倍。
    - **要有步骤**：题目要求 "show your steps"，内存划分、条目数、单批误差、四批合并四步都要写。
    - 题目要求 **6 位小数**：0.011765（版本 2：0.005882）。

---

!!! abstract "本页小结"
    - **计算题占大头**：Apriori（Q1）、FP-growth（Q2）、单神经元训练（Q3a）、kNN（Q4b）、GRU（Q5）、Hoeffding tree 增益（Q7b）、熵子空间聚类（Q9b）都是课件例子的直接翻版，按课件步骤一步一步写就能拿满分。
    - **推理 / 概念题要写理由**：集成投票反推（Q3b）、树状图信息是否足够（Q4a）、AVG 不能直接合并（Q8a）、SVM 改写目标（Q8b）、ID3 vs CART 反例（Q9a）、skyline 判断与证明（Q6）。答 "No" 时一定要给反例或原因。
    - **常用公式速查**：
        - 置信度 conf(X → Y) = sup(X ∪ Y) / sup(X)
        - Sigmoid $\sigma(z)=1/(1+e^{-z})$；更新 $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$
        - GRU：$r_t=\sigma(W_r[x_t,y_{t-1}]+b_r)$，$a_t=\tanh(W_a[x_t,r_t\cdot y_{t-1}]+b_a)$，$u_t=\sigma(W_u[x_t,y_{t-1}]+b_u)$，$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$
        - Hoeffding：$\varepsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$，分裂条件 Gain(A) − Gain(B) > ε
        - 熵 $-\sum p\log_2 p$；Gini $1-\sum p^2$；good clustering：$H\le\omega$
        - Space-Saving：$E\le 1/M$（M = 能存的条目数）
    - **高频重考题**：Q5、Q7(b)、Q2 版本 2 在 2022 年原样重考；Q9(b) 的数据出现在 2020、2022 Final 和 2026 课堂练习中。
