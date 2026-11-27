# L19 · 高级专题 (Advanced Topics)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 19 · `19-advancedTopic.ppt` · 共 14 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q3(b) · 三棵决策树多数投票集成：反推低收入、预测为 No 的顾客属性](../papers/final-2019.md#q3b)；[历年 Final 2019 Q6 · Skyline、二维子空间 skyline、两个判断题与 S'∩S≠∅ 的反证法证明](../papers/final-2019.md#q6)；[历年 Final 2019 Q7(a) · 从散点图读 skyline（越大越好）](../papers/final-2019.md#q7a)；[历年 Final 2020 Q10(a) · 由简洁支配图求 skyline（{e, f}）](../papers/final-2020.md#q10a)；[历年 Final 2020 Q10(b) · 删除 a 后更新支配图，用最少维数（n=2）构造坐标](../papers/final-2020.md#q10b)；[历年 Final 2020 Q10(c) · 删除 a、c 后更新支配图，用最少维数（n=1，靠相等取值）构造坐标](../papers/final-2020.md#q10c)；[历年 Final 2022 Q8(a) · Skyline（答案 {b, d, k, q}）](../papers/final-2022.md#q8a)
    - **本章作业 / 课堂练习（4 道，已嵌入讲义对应位置）**：[历年课堂练习 EX12 Q1 · Skyline（越大越好）与 R*-tree 算法的修改](#PEX12-Q1)；[历年作业 HW3 Q10 · 全空间与子空间 Skyline（同 Final 2019 Q6）](#PHW3-Q10)；[历年作业 HW3 Q12 · 类别属性偏好下的 Skyline 集合关系](#PHW3-Q12)；[历年作业 HW3 Q11 · 滑动窗口上的 Skyline（dominance graph）](#PHW3-Q11)

## 本章导学 { #intro }

**一句话概括**：L19 是整门 COMP 5331 的**最后一讲**，没有新算法。它沿着 L01 的主题顺序（关联、聚类、分类、数据仓库、数据流、Web 数据库），给每个主题提一个**前沿研究问题**（第 2–5 页），再列出课程之外的**热门方向**（社交网络、隐私、图数据、深度学习、聊天机器人、看图说话，第 6–11 页），最后是**课程收尾**（作业、project、课堂参与、“好好复习”，第 12–14 页）。

这一章本身很“轻”，但有两点要特别注意：

1. **第 5 页的 skyline** 在 2026 课件里只出现了一个词，但它在**历年 Final 里考过多次**（2019 Q6、2019 Q7(a)、2020 Q10、2022 Q8(a)），历年作业 HW3 Q10–Q12 和课堂练习 EX12 也有。当年课程有专门的 skyline 讲义，今年的课件里没有。本站在 [Slide 5](#s5) 补齐了应考需要的全部知识：定义、手算、子空间 skyline、证明、算法，并标明哪些是“补充”。
2. **第 3 页的 ensemble（集成分类器，多数投票）** 在 2019 Final Q3(b) 考过反推题，2026 年 11 月 27 日的课堂板书也画了 5 个分类器投票的例子。

**学习路线（按课件页）**

| 小节 | 课件页 | 本节要掌握什么 | 关联章节 |
|---|---|---|---|
| 开场 | [1](#s1) | 标题页 | — |
| 课程主题的前沿问题 | [2](#s2)–[4](#s4) | 极大频繁项集、子空间选择、集成 / 多任务学习、图数据仓库、新的流挖掘任务、同名消歧 | [L02](L02-association-rules.md)、[L07](L07-subspace-clustering.md)、[L08](L08-classification.md)、[L12](L12-data-warehouse.md)、[L13](L13-data-stream.md)、[L15](L15-web-databases.md) |
| 决策支持：skyline 与周期模式 | [5](#s5) | **支配 (dominance)、skyline、子空间 skyline、三种 skyline 算法**、周期模式 | 历年 Final / HW3 / EX12 |
| 其他热门方向 | [6](#s6)–[11](#s11) | 社交网络、隐私保护（去掉姓名不够）、图数据、深度学习、聊天机器人、看图说话 | [L10](L10-neural-network.md)、[L11](L11-rnn.md)、[L16](L16-graph-advanced.md)、[L17](L17-gnn.md) |
| 课程收尾 | [12](#s12)–[14](#s14) | 3 份作业 + 1 个 project + 课堂参与 | [L01](L01-overview.md) |

**前置知识清单**（每项都在第一次用到的那一页就地补课）

| 前置知识 | 在哪里用到 | 补课位置 |
|---|---|---|
| 子集 / 超集、$2^k-1$ 个非空子集 | 极大频繁项集、闭频繁项集 | [Slide 2](#s2) |
| 二项分布（$n$ 次独立试验恰好 $k$ 次发生的概率） | 为什么多数投票能降低错误率 | [Slide 3](#s3) |
| “对所有 $\forall$ / 存在 $\exists$” 记号、偏好方向 | 支配关系与 skyline | [Slide 5](#s5) |
| R-tree、最小外接矩形 (MBR)、最小堆 (min-heap) | 带 R-tree 的 skyline 算法 (BBS) | [Slide 5](#s5) |
| 图的结点、有向边、入度 | 支配图、社交网络 | [Slide 5](#s5)、[Slide 6](#s6) |

**考试中的重要程度**：L19 课件本身多为概念性介绍，可能考简答（例如 “What is a chatbot?”、“Why is removing names not enough to protect privacy?”）。真正有计算量的是 **skyline**（历年每年都有一道，常为 20 分级别），以及 **ensemble 多数投票反推**。2026 课件对 skyline 只是点名，今年是否考请以老师公布的考试范围为准；为保险起见，建议把 [Slide 5](#s5) 的补充内容练熟。

## 开场 { #sec-1-opening }

### Slide 1 · 标题页：高级专题 (Advanced Topics) { #s1 }

![L19 Slide 1](../assets/slides/L19/s001.jpg){ .slide loading=lazy }

标题页：COMP5331，“Advanced Topics（高级专题）”，由 Raymond Wong 准备并讲授（邮箱 raywong@cse）。

这是本学期最后一讲。它回顾我们学过的每个主题，再指出“下一步可以研究什么”，所以读这一章时，最好同时在脑子里回放对应章节的核心算法。

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### Slide 2 · 关联分析与聚类的进阶问题 { #s2 }

![L19 Slide 2](../assets/slides/L19/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Topics”，两个要点，每个下面挂一个浅蓝色对话框：

- **Association / Frequent Itemset（关联 / 频繁项集）** → “How to represent frequent itemsets? (e.g., maximal frequent itemsets and regular itemsets)”：频繁项集应该怎样**表示**？例如用极大频繁项集 (maximal frequent itemsets) 或 regular itemsets 来表示。
- **Clustering（聚类）** → “How to perform subspace clustering? (e.g., how to find some interesting subspaces)”：怎样做子空间聚类？例如怎样找出“有意思的”子空间。

#### （1）为什么频繁项集需要“更紧凑的表示”

[L02](L02-association-rules.md) 的 Apriori 和 [L03](L03-fp-tree.md) 的 FP-growth 会输出**所有**频繁项集。问题是：一个大的频繁项集会“拖出”海量的子集。

!!! note "前置知识：子集、超集与 $2^k-1$"
    - 若集合 $X$ 的每个元素都在 $Y$ 里，称 $X$ 是 $Y$ 的**子集** (subset)，记 $X\subseteq Y$；反过来 $Y$ 是 $X$ 的**超集** (superset)。$X\subsetneq Y$ 表示“真子集”（$X\ne Y$），$Y\supsetneq X$ 表示“真超集”。
    - 一个含 $k$ 个元素的集合共有 $2^k$ 个子集（每个元素“选或不选”两种可能），去掉空集剩 $2^k-1$ 个**非空子集**。例：$\{A,B,C\}$ 的非空子集有 $2^3-1=7$ 个：$\{A\},\{B\},\{C\},\{A,B\},\{A,C\},\{B,C\},\{A,B,C\}$。
    - [L02 Slide 23](L02-association-rules.md#s23) 的 **Property 1**：如果一个项集是 large（频繁）的，那么它的每个真子集也都是 large 的。

所以只要有一个 100 项的频繁项集，它的 $2^{100}-1\approx1.27\times10^{30}$ 个非空子集**全都是频繁的**，根本输出不完。于是要问：能不能只存“一小部分代表”，就能还原出全部频繁项集？

**极大频繁项集 (maximal frequent itemset)**：自己是频繁的，但它的**任何真超集都不频繁**。

$$
X\text{ is maximal frequent}\iff\text{sup}(X)\ge\text{threshold}\ \text{and}\ \forall Y\supsetneq X:\ \text{sup}(Y)<\text{threshold}
$$

由 Property 1，所有频繁项集 = 所有极大频繁项集的非空子集之并。所以只存极大频繁项集，就**不丢失“哪些项集是频繁的”这一信息**。代价是丢失了每个项集的**具体 support**。

**闭频繁项集 (closed frequent itemset)**（补充，课件没有点名，但教材 Han 等常与 maximal 一起讲）：自己是频繁的，并且**没有任何真超集的 support 和它相同**。

$$
X\text{ is closed}\iff\forall Y\supsetneq X:\ \text{sup}(Y)<\text{sup}(X)
$$

闭频繁项集可以还原出每个频繁项集的**准确 support**：$\text{sup}(X)$ 等于“包含 $X$ 的闭频繁项集里 support 的最大值”。

!!! example "手算演示：用 L02 的 5 笔交易找极大 / 闭频繁项集（阈值 3）"
    数据就是 [L02 Slide 9](L02-association-rules.md#s9) 的表：t1 = {A, D}，t2 = {A, B, D, E}，t3 = {B, C}，t4 = {A, B, C, D, E}，t5 = {B, C, E}。阈值与 L02 一样取 support $\ge3$。

    **Step 1：1-项集。** A 出现在 t1, t2, t4 → 3；B 出现在 t2, t3, t4, t5 → 4；C：t3, t4, t5 → 3；D：t1, t2, t4 → 3；E：t2, t4, t5 → 3。五个全部频繁。

    **Step 2：2-项集**（逐个数同时包含两项的交易）：

    | 项集 | 出现在 | support | 频繁？ |
    |---|---|---|---|
    | {A, B} | t2, t4 | 2 | ✗ |
    | {A, C} | t4 | 1 | ✗ |
    | {A, D} | t1, t2, t4 | 3 | ✓ |
    | {A, E} | t2, t4 | 2 | ✗ |
    | {B, C} | t3, t4, t5 | 3 | ✓ |
    | {B, D} | t2, t4 | 2 | ✗ |
    | {B, E} | t2, t4, t5 | 3 | ✓ |
    | {C, D} | t4 | 1 | ✗ |
    | {C, E} | t4, t5 | 2 | ✗ |
    | {D, E} | t2, t4 | 2 | ✗ |

    **Step 3：3-项集。** 用 Apriori 的 join：只有 {B, C} 和 {B, E} 前缀相同，join 出 {B, C, E}；prune 时它的子集 {C, E} 不频繁，被剪掉。所以没有频繁 3-项集（直接数也一样：{B, C, E} 只在 t4, t5 出现，support 为 2）。

    **全部频繁项集共 8 个**：{A}, {B}, {C}, {D}, {E}, {A, D}, {B, C}, {B, E}。

    **Step 4：极大频繁项集。** {A, D}、{B, C}、{B, E} 都没有频繁的超集，是极大的。{A} 有频繁超集 {A, D}，不是极大的；C、D、E 同理；{B} 有频繁超集 {B, C}，也不是。
    → **Maximal = {A, D}, {B, C}, {B, E}**，共 3 个。核对：它们的非空子集分别有 3、3、3 个，{B} 被数了两次，$3+3+3-1=8$，正好还原出全部 8 个频繁项集。

    **Step 5：闭频繁项集。**

    - {B}：support 4，超集 {A, B} = 2、{B, C} = 3、{B, D} = 2、{B, E} = 3 都小于 4，是**闭**的。
    - {A}：support 3，超集 {A, D} 也是 3，**不闭**。{D} 同样被 {A, D} 挡住，{C} 被 {B, C} 挡住，{E} 被 {B, E} 挡住。
    - {A, D}、{B, C}、{B, E}：support 3，所有超集都 $\le2$，是闭的。

    → **Closed = {B}, {A, D}, {B, C}, {B, E}**，共 4 个。还原 support 举例：$\text{sup}(\{A\})=\max\{\text{sup}(\{A,D\})\}=3$；$\text{sup}(\{B\})=\max\{4,3,3\}=4$。都与 Step 1 一致。

    **结论**：$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$，个数 $3\le4\le8$。

??? example "再练一个：同一数据、阈值改为 2（点开看答案）"
    - 频繁 1-项集 5 个；频繁 2-项集 8 个：{A, B}, {A, D}, {A, E}, {B, C}, {B, D}, {B, E}, {C, E}, {D, E}（{A, C}、{C, D} 只有 1）；频繁 3-项集 5 个：{A, B, D}, {A, B, E}, {A, D, E}, {B, D, E}, {B, C, E}（都是 2）；频繁 4-项集 1 个：{A, B, D, E}（t2, t4）。{A, B, C, D, E} 只有 t4，不频繁。共 $5+8+5+1=19$ 个。
    - **Maximal** = {A, B, D, E}, {B, C, E}。核对：$(2^4-1)+(2^3-1)-(2^2-1)=15+7-3=19$，减去的是两者交集 {B, E} 的 3 个非空子集。
    - **Closed** = {B}(4), {A, D}(3), {B, C}(3), {B, E}(3), {A, B, D, E}(2), {B, C, E}(2)，共 6 个。小技巧：$X$ 的“闭包”等于所有包含 $X$ 的交易的交集。例如包含 {A, E} 的交易是 t2、t4，交集为 {A, B, D, E}，所以 {A, E} 不闭。

**“regular itemsets” 是什么？**（推测）课件没有展开，有两种合理理解：

1. 指**普通的（全部）频繁项集**，与“极大频繁项集”这种压缩表示相对照。这与本页 “How to represent frequent itemsets?” 的问法最吻合。
2. 指数据挖掘文献中的 **regular pattern**：在带时间戳的交易里**以较规则的间隔反复出现**的项集。它和 [Slide 5](#s5) 的 “periodic patterns（周期模式）” 是同一类思想。

#### （2）子空间聚类：怎样找“有意思的子空间”

这正是 [L07](L07-subspace-clustering.md) 的内容。高维数据里，在全部维度上看，点往往“处处稀疏”，聚类结构只在**部分维度（子空间）**里出现。$d$ 维数据有 $2^d-1$ 个非空子空间：$d=3$ 时是 7 个（{X}, {Y}, {Z}, {X, Y}, {X, Z}, {Y, Z}, {X, Y, Z}）；$d=10$ 时是 1023 个；$d=100$ 时约 $1.27\times10^{30}$ 个，不可能逐个检查。

L07 的两种办法都借用了 Apriori 的**向下封闭 (downward closure)** 思想，用来剪枝：

| 方法 | “有意思”的标准 | 可剪枝的性质 |
|---|---|---|
| Dense unit-based（网格 + 稠密单元） | 单元内点的比例 $\ge$ 阈值（如 20%）；簇 = 相连稠密单元的**极大**集合 | [L07 Slide 14](L07-subspace-clustering.md#s14)：$k$ 维里的簇，在任意 $(k-1)$ 维投影中仍是某个簇的一部分 |
| Entropy-based（熵） | $H(X_1,\dots,X_k)\le\omega$ 称为 good clustering（熵越小越“聚”） | [L07 Slide 47](L07-subspace-clustering.md#s47)：$k$ 维子空间 good，则其每个 $(k-1)$ 维投影也 good（因为 $H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_k)$） |

所以本页的问题 “how to find some interesting subspaces” 可以这样回答：**先定义“有意思”的度量（密度、熵……），再找出一条单调性质，像 Apriori 一样自底向上生成、剪枝。** 新的研究方向则是设计更好的度量和更快的搜索方法。注意，L07 的“簇 = 极大连通稠密单元集合”和本页上半部分的“极大频繁项集”用的是同一个“极大 (maximal)”概念：不能再往外扩。

!!! tip "考点"
    - 本页是概念页，可能的简答：“Why do we need maximal frequent itemsets?” → *Because the number of frequent itemsets can be exponentially large (every subset of a frequent itemset is frequent), we store only the maximal ones; all frequent itemsets can be derived from them, though their exact supports are lost.*
    - 定义（英文）：*A frequent itemset X is maximal if none of its proper supersets is frequent.* / *A frequent itemset X is closed if none of its proper supersets has the same support as X.*（closed 为补充）
    - 子空间聚类计算题（dense unit、entropy）请到 [L07](L07-subspace-clustering.md) 练，历年 2019 Q9(b)、2020 Q8、2022 Q5 都考过。

!!! warning "易错点"
    - “极大”不是“最大”：极大 (maximal) 指不能再扩展，可以有多个，大小也可以不同。上例阈值 2 时，{A, B, D, E}（4 项）和 {B, C, E}（3 项）**都是**极大的。
    - 只给极大频繁项集时，**不能**得到 {A} 的准确 support，只知道它 $\ge$ 阈值。
    - 判断闭项集时比较的是“超集的 support 是否**等于**自己的 support”，不是和阈值比。

### Slide 3 · 分类与数据仓库的进阶问题 { #s3 }

![L19 Slide 3](../assets/slides/L19/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Classification（分类）** → “How to train a ‘group’ of classifiers (or ensemble)? (e.g., multi-task learning)”：怎样训练“一组”分类器（即集成, ensemble）？例如多任务学习 (multi-task learning)。
- **Data Warehouse（数据仓库）** → “How to create the data warehouse over different types of data (e.g., graph data)?”：怎样在不同类型的数据（例如图数据）上建数据仓库？

#### （1）集成分类器 (ensemble) 与多数投票

[L08](L08-classification.md)–[L11](L11-rnn.md) 学的都是“训练**一个**分类器”。集成的想法是：训练**多个**分类器 $C_1,\dots,C_m$，对新样本让它们各自预测，再**多数投票 (majority voting)** 得到最终结果。[L08 Slide 56](L08-classification.md#s56) 的最近邻分类器 “use the majority of the labels” 也是多数投票，只是投票的是邻居，而不是分类器。

!!! example "2026-11-27 课堂板书：5 个分类器投票"
    老师画了 5 个方框 C1–C5，每个箭头指向它的预测：

    | 分类器 | C1 | C2 | C3 | C4 | C5 |
    |---|---|---|---|---|---|
    | 预测 | Yes | No | No | Yes | Yes |

    一个绿色大括号把 5 个结果合起来，指向最终的 **Yes**：Yes 有 3 票，No 有 2 票，$3>2$，多数票为 Yes。

**为什么“一群”比“一个”好？** 直观上，“三个臭皮匠，顶个诸葛亮”：只要每个分类器比瞎猜强，并且它们犯错的情况不太相关，多数人同时犯错的概率会比单个人犯错小得多。

!!! note "前置知识：二项分布 (binomial distribution)"
    做 $n$ 次**相互独立**的试验，每次“出事”的概率都是 $e$，那么恰好 $k$ 次出事的概率是

    $$
    P(k)=\binom{n}{k}e^k(1-e)^{n-k},\qquad\binom{n}{k}=\frac{n!}{k!\,(n-k)!}
    $$

    $\binom{n}{k}$ 是“从 $n$ 次里挑出哪 $k$ 次出事”的组合数，例如 $\binom{5}{3}=\frac{5\cdot4\cdot3}{3\cdot2\cdot1}=10$，$\binom{5}{4}=5$，$\binom{5}{5}=1$。

!!! example "补充手算：5 个独立分类器、每个错误率 0.3，多数投票的错误率"
    5 票里至少 3 票错，集成结果才会错：

    $$
    \begin{aligned}
    P(\text{wrong})&=\binom{5}{3}0.3^3\,0.7^2+\binom{5}{4}0.3^4\,0.7+\binom{5}{5}0.3^5\\
    &=10\times0.027\times0.49+5\times0.0081\times0.7+0.00243\\
    &=0.1323+0.02835+0.00243=0.16308
    \end{aligned}
    $$

    错误率从 30% 降到约 16.3%。**前提是分类器相互独立**；如果 5 个分类器一模一样，投票毫无用处。所以实际的集成方法会刻意制造“差异”，例如每个分类器用不同的训练子集或不同的属性（补充：bagging、random forest 就是这样做的，本课程未讲）。

**多数投票的“反推”**是历年考过的题型。2019 Final Q3(b)：3 棵决策树组成 ensemble。已知新顾客 income = low，ensemble 预测 No，问能否反推出他的其他属性。思路：

1. Classifier 3 在 income = low 时直接输出 Yes，已经投了 1 票 Yes；
2. 3 票中要有 $\ge2$ 票 No，Classifier 1 和 Classifier 2 **都必须**投 No；
3. Classifier 1 在 income = low 时看 child：只有 child = no 才输出 No → **child = no**；
4. Classifier 2 只有在 gender = female 且 race = white 时输出 No → **gender = female, race = white**；
5. married 只出现在 Classifier 3 的 income = high 分支里，这位顾客走不到，所以**无法确定**。

官方答案正是：gender = female, race = white, child = no；married 无法得知。完整题目见 [2019 Final](../papers/final-2019.md)。

**多任务学习 (multi-task learning)**（课件只给了名字，以下为补充解释）：ensemble 是“多个分类器做**同一个**任务”；multi-task learning 是“一组模型同时学**多个相关**任务，并**共享**部分知识”。例如用同一批顾客数据（Race, Income, Child）同时预测“会不会买保险”和“会不会买车”，两个任务共享神经网络（[L10](L10-neural-network.md)）的隐藏层：

```text
          输入：Race, Income, Child
                     │
          共享隐藏层 (shared hidden layer)
             ┌───────┴───────┐
   输出 1：买保险? (Task 1)   输出 2：买车? (Task 2)
   训练目标：两个任务的误差之和最小（补充）
```

共享层学到的“顾客特征”对两个任务都有用，数据少的任务可以“借”数据多的任务的知识。

| | Ensemble（集成） | Multi-task learning（多任务学习） |
|---|---|---|
| 任务数 | 1 个 | 多个相关任务 |
| 模型之间 | 相互独立训练，最后投票 | 共享部分参数 / 表示，联合训练 |
| 目的 | 提高同一任务的准确率 | 利用任务间的相关性互相帮助 |

#### （2）不同类型数据上的数据仓库

[L12](L12-data-warehouse.md) 的数据仓库建立在**关系表**上：对表 T 按不同属性组合做 GROUP BY 汇总，得到数据立方体 (data cube) 里的各个视图，组成视图格 (lattice)，再用贪心算法挑选要物化 (materialize) 的视图。本页问：如果原始数据不是表，而是**图**（例如社交网络），“汇总”应该是什么？

!!! example "补充小例子：图数据的“汇总视图”（推测老师所指的方向）"
    4 个人：a（男）、b（男）、c（女）、d（女）；朋友关系 a–b、a–c、b–c、b–d、c–d，共 5 条边。

    按“性别”汇总，就把同性别的人合并成一个“超级结点”，边上记数量：

    | 汇总后的边 | 来自哪些原始边 | 数量 |
    |---|---|---|
    | 男 – 男 | a–b | 1 |
    | 男 – 女 | a–c、b–c、b–d | 3 |
    | 女 – 女 | c–d | 1 |

    合计 $1+3+1=5$，与原图边数一致。类似 L12 的 GROUP BY：按不同属性（性别、城市……）汇总就得到不同的“图视图”，于是又会出现“该预先物化哪些图视图”的问题。

!!! tip "考点"
    - 多数投票：*An ensemble combines the predictions of several classifiers; the final class label is the one predicted by the majority of the classifiers.*
    - 反推题的套路：先把**已经确定**的票数算出来，再看剩下的分类器**必须**怎样投票，最后沿决策树路径读出属性值。路径上没出现的属性，答“cannot be determined”。
    - 区分：ensemble 是 *multiple classifiers for the same task*，multi-task learning 是 *one (group of) model(s) learning several related tasks jointly with shared parameters*。

!!! warning "易错点"
    - 反推时别忘了**已经投出的票**：2019 Q3(b) 里 Classifier 3 已投 Yes，所以另外两票必须**都**是 No，而不是“至少一票 No”。
    - 偶数个分类器可能平票，题目一般用奇数个分类器来避免这种情况。

### Slide 4 · 数据流与 Web 数据库的进阶问题 { #s4 }

![L19 Slide 4](../assets/slides/L19/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Data Streams（数据流）** → “How to perform new data mining tasks over data streams?”：怎样在数据流上做**新的**数据挖掘任务？
- **Web DB（Web 数据库）** → “A hot topic (e.g., name ambiguation)”：一个热门话题，例如“同名歧义”问题。

#### （1）数据流上的“新任务”

回顾数据流的三大约束（[L13](L13-data-stream.md)）：数据**无限**到来、只能**扫描一遍**、**内存有限**并要求实时响应。我们已经在流上做过：

- 频繁项 (frequent items)：Sticky Sampling（[L13 Slide 19](L13-data-stream.md#s19) 起）、Lossy Counting（[L13 Slide 27](L13-data-stream.md#s27) 起）、Space-Saving（[L13 Slide 37](L13-data-stream.md#s37) 起），以及滑动窗口 (sliding window)（[L13 Slide 42](L13-data-stream.md#s42) 起）；
- 分类：Hoeffding Tree（[L14 Slide 14](L14-other-data-stream.md#s14) 起）；聚类：[L14](L14-other-data-stream.md) 的流聚类。

“新任务”就是把其他挖掘问题也搬到流上，并在“一遍扫描 + 有限内存”的约束下给出算法和误差保证。一个历年真实出现的例子：**滑动窗口上的 skyline**（历年 HW3 Q11）。每来一个新点，就用“支配图”维护最近 $N$ 个点的 skyline，输出代价为 $O(\lvert S\rvert)$（$S$ 为 skyline）。skyline 的含义见下一页 [Slide 5](#s5)。

#### （2）Web 数据库的热门话题：同名歧义

课件写的是 “name ambiguation”，学术界通常叫 **name disambiguation（姓名消歧）**，要解决的问题是 **name ambiguity（同名歧义）**：网上（论文库、网页）的同一个名字可能对应**多个不同的真人**，也可能同一个人有多种写法。

!!! example "2026-11-27 课堂板书：“Wei WANG”"
    老师在板书上只写了一个名字 “Wei WANG”。这是计算机科学论文库（如 DBLP）里最典型的同名例子：有许多位不同的研究者都叫 Wei Wang。在论文库里搜 “Wei Wang”，会把这些人的论文混在一起。消歧要回答：**哪些论文属于同一个人？**（板书没有更多文字，以上解读为推测。）

    11 月 11 日讲 [L15](L15-web-databases.md) 的 HITS 时，板书用的查询词正好是 “Raymond Wong”。网上同样有很多位 Raymond Wong，搜索结果的根集 (root set) 里很可能混入别人的网页，这也是同名问题。

!!! example "补充小例子：把同名论文聚成“不同的人”"
    4 条作者都写着 “Wei Wang” 的论文记录（虚构）：

    | 记录 | 合作者 | 会议 | 题目关键词 |
    |---|---|---|---|
    | r1 | Li | SIGMOD | skyline query |
    | r2 | Li, Chen | VLDB | top-k query |
    | r3 | Zhang | CVPR | image segmentation |
    | r4 | Zhang, Liu | ICCV | object detection |

    用合作者集合的 Jaccard 相似度 $J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}$（补充）：$J(r1,r2)=\frac{1}{2}$（共同合作者 Li），$J(r3,r4)=\frac{1}{2}$（共同合作者 Zhang），r1/r2 与 r3/r4 之间都是 0。再结合会议（数据库类 vs 视觉类）和关键词，用 [L04](L04-clustering.md) 的层次聚类把相似的记录合并，得到两个簇 {r1, r2}、{r3, r4}，即两位不同的 Wei Wang。也可以把记录和合作者建成图，用 [L16](L16-graph-advanced.md) 的结点相似度来做。

!!! tip "考点"
    - 简答：*Name disambiguation: the same name may refer to different real-world persons (e.g., many researchers are called “Wei Wang”); the task is to partition the records with the same name into groups so that each group corresponds to one person, typically by clustering with features such as co-authors, venues and topics.*
    - 数据流“新任务”可能结合 skyline 考设计题（历年 HW3 Q11）：说清用什么数据结构（支配图 + 入度为 0 的结点表）、新点到达 / 旧点过期时怎么更新、输出的复杂度。

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### Slide 5 · 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L19 Slide 5](../assets/slides/L19/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：只有一个要点 **Decision-Making（决策）**，对话框写着 “Pattern-based mining (e.g., skyline and periodic patterns)”：基于模式的挖掘，例如 **skyline** 和**周期模式 (periodic patterns)**。

**为什么叫“决策”**：前面的挖掘结果（规则、簇、分类器）是“知识”；这里的目标是直接**帮人做选择**。面对很多个选项、每个选项有多个评价标准时（多准则决策, multi-criteria decision making；历年课堂练习 EX12 的标题就是这个），skyline 告诉你“哪些选项值得考虑”。周期模式告诉你“什么事情会周期性地发生”，可以据此安排排班、备货等。

!!! warning "范围说明（务必读）"
    2026 课件对 skyline **只在本页点了名**，没有定义和算法。但历年课程讲过 skyline 的完整内容，并且**每年 Final 都考过**：2019 Q6（20 分，全空间 / 子空间 skyline + 证明）、2019 Q7(a)（散点图读 skyline，larger is better）、2020 Q10（支配图）、2022 Q8(a)（求 skyline）；历年作业 HW3 Q10–Q12、课堂练习 EX12 也有。下面的内容全部标为**补充**，按照历年题目和官方解答采用的定义来写，足以应对这些题型。今年是否考，以老师公布的范围为准。

#### Skyline（补充）

**① 动机：没有“唯一最好”的选项。** 你要订海边酒店，希望**价格低**、**离海滩近**。便宜的往往远，近的往往贵，没有一家同时在两项上都最好。但有些酒店明显不值得考虑：如果 A 比 B 又便宜又近，B 就被“淘汰”了。所有**没被淘汰**的酒店就是 skyline。无论你更看重价格还是距离，最终选中的酒店一定在 skyline 里。

!!! note "前置知识：∀ / ∃ 记号与“支配 (dominance)”"
    - $\forall i$ 读作“对所有的 $i$”，$\exists j$ 读作“存在某个 $j$”。
    - 每个对象是一个 $d$ 维的点 $p=(p_1,\dots,p_d)$，每一维是一个评价标准。题目会说明偏好方向：“**a smaller value is more preferable**”（越小越好，如价格、距离）或 “a larger value is more preferable”（越大越好，如评分）。
    - **支配 (dominate)**（以越小越好为例）：$p$ 支配 $q$，记作 $p\prec q$，当且仅当 $p$ 在**每一维都不比 $q$ 差**，并且**至少有一维严格比 $q$ 好**：

    $$
    p\prec q\iff\big(\forall i:\ p_i\le q_i\big)\ \text{and}\ \big(\exists j:\ p_j<q_j\big)
    $$

    - 如果越大越好，就把 $\le$、$<$ 换成 $\ge$、$>$。
    - 两个点**完全相同**时，谁也不支配谁（缺少“至少一维严格更好”）。
    - 支配有**传递性**：$p\prec q$ 且 $q\prec r$，则 $p\prec r$。

**② 定义。** 数据集 $D$ 的 skyline 是所有**不被任何其他点支配**的点的集合：

$$
\text{SKY}(D)=\{\,p\in D\mid\nexists q\in D:\ q\prec p\,\}
$$

英文标准表述：*A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point.*

!!! example "手算演示 1：6 家酒店的 skyline（越小越好）"
    | 酒店 | 价格 | 距离 (km) | 被谁支配？（逐个检查） | 在 skyline？ |
    |---|---|---|---|---|
    | h1 | 100 | 5 | 价格 $\le100$ 的只有 h6，但 h6 距离 $6>5$ → 无人支配 | ✓ |
    | h2 | 200 | 1 | 没有别的酒店距离 $\le1$ → 无人支配 | ✓ |
    | h3 | 150 | 3 | 价格 $\le150$ 的有 h1（距离 5）、h6（6）、h4（4），距离都 $>3$ → 无人支配 | ✓ |
    | h4 | 150 | 4 | h3：$150\le150$ 且 $3<4$ → **被 h3 支配** | ✗ |
    | h5 | 250 | 2 | h2：$200<250$ 且 $1<2$ → **被 h2 支配** | ✗ |
    | h6 | 100 | 6 | h1：$100\le100$ 且 $5<6$ → **被 h1 支配** | ✗ |

    **Skyline = {h1, h2, h3}**。

    检查技巧：判断 $q$ 是否被支配，只需在“某一维不比它差”的候选里继续比较其他维。

    验证“任何偏好都只会选中 skyline 中的点”：

    - 用户 A 的评分 = 价格 + 20 × 距离：h1 = 200，h2 = 220，h3 = 210，h4 = 230，h5 = 290，h6 = 220。最小的是 **h1** ∈ skyline。
    - 用户 B 的评分 = 价格 + 50 × 距离：h1 = 350，h2 = 250，h3 = 300，h4 = 350，h5 = 350，h6 = 400。最小的是 **h2** ∈ skyline。

    （补充性质：对任何“每一维都严格单调”的评分函数，最优点一定在 skyline 中。）

!!! example "手算演示 2：越大越好"
    5 个点 u1 (2, 9)、u2 (5, 5)、u3 (9, 1)、u4 (4, 4)、u5 (2, 8)，两维都是越大越好。

    - u4 (4, 4)：u2 (5, 5) 满足 $5\ge4$、$5\ge4$ 且有严格大于 → u4 被 u2 支配。
    - u5 (2, 8)：u1 (2, 9) 满足 $2\ge2$、$9>8$ → u5 被 u1 支配。
    - u1（y 最大，且唯一）、u3（x 最大，且唯一）都不可能被支配；u2：x 比它大的只有 u3（y = 1 < 5），y 比它大的只有 u1、u5（x = 2 < 5）→ 不被支配。

    **Skyline = {u1, u2, u3}**。

    历年 2019 Q7(a)、EX12 Q1(a) 都是“从散点图读坐标、越大越好”。读图时要找**右上方的“阶梯边界”**；越小越好时找**左下方**的阶梯边界。

**③ 子空间 skyline (subspace skyline)。** 只看部分维度 $D'\subseteq D$：把所有点投影到 $D'$ 上，投影不被其他点的投影支配的点，组成子空间 skyline $\text{SKY}(D')$。这和 [L07](L07-subspace-clustering.md) 的“子空间”是同一个思路。

!!! example "手算演示 3：3 维数据的全空间与子空间 skyline（越小越好）"
    5 个点：p1 (1, 3, 2)、p2 (2, 2, 2)、p3 (2, 3, 1)、p4 (3, 3, 3)、p5 (1, 3, 3)，维度为 $D_1, D_2, D_3$。

    **全空间 $D=\{D_1,D_2,D_3\}$**：

    - p5 (1, 3, 3) 被 p1 (1, 3, 2) 支配（前两维相等，第 3 维 $2<3$）。
    - p4 (3, 3, 3) 被 p2 (2, 2, 2) 支配（三维都更小；其实 p1、p3、p5 也都支配 p4）。
    - p1 vs p2：p1 在 $D_1$ 更好 ($1<2$)，p2 在 $D_2$ 更好 ($2<3$) → 互不支配。p1 vs p3：p1 在 $D_1$ 更好，p3 在 $D_3$ 更好 → 互不支配。p2 vs p3：p2 在 $D_2$ 更好，p3 在 $D_3$ 更好 → 互不支配。

    → $\text{SKY}(D)=\{p1,p2,p3\}$。

    **三个 2 维子空间**（先写投影，再找 skyline）：

    | 子空间 | p1 | p2 | p3 | p4 | p5 | 子空间 skyline |
    |---|---|---|---|---|---|---|
    | $\{D_1,D_2\}$ | (1, 3) | (2, 2) | (2, 3) | (3, 3) | (1, 3) | {p1, p2, p5} |
    | $\{D_2,D_3\}$ | (3, 2) | (2, 2) | (3, 1) | (3, 3) | (3, 3) | {p2, p3} |
    | $\{D_1,D_3\}$ | (1, 2) | (2, 2) | (2, 1) | (3, 3) | (1, 3) | {p1, p3} |

    逐个说明：

    - $\{D_1,D_2\}$：p1 和 p5 的投影**完全相同** (1, 3)，互不支配，又没有别的点能支配它们（$D_1$ 只有它们取 1），所以**两个都在**；p2 (2, 2) 是 $D_2$ 上唯一的最小值，也在；p3 (2, 3) 被 p1 (1, 3) 支配；p4 被支配。
    - $\{D_2,D_3\}$：p2 (2, 2) 是 $D_2$ 上唯一的最小值，p3 (3, 1) 是 $D_3$ 上唯一的最小值，都在；p1 (3, 2) 被 p2 (2, 2) 支配；p4、p5 都是 (3, 3)，被 p2 支配。
    - $\{D_1,D_3\}$：p1 (1, 2) 在，因为 $D_1\le1$ 的只有 p5 (1, 3)，它在 $D_3$ 上更差；p3 (2, 1) 是 $D_3$ 上唯一的最小值，也在；p2 (2, 2) 被 p1 支配（也被 p3 支配）；p5 (1, 3) 被 p1 支配；p4 被支配。

    **观察（历年必考的三个结论）**：

    1. **全空间 skyline 的点不一定在子空间 skyline 里**：p3 ∈ SKY(D)，但 p3 ∉ SKY({D1, D2})。
    2. **子空间 skyline 的点也不一定在全空间 skyline 里**：p5 ∈ SKY({D1, D2})，但 p5 ∉ SKY(D)。原因是投影后 p5 与 p1 “打平”。
    3. 但**每个子空间 skyline 至少有一个点在全空间 skyline 里**：{p1, p2, p5} ∩ {p1, p2, p3} = {p1, p2}；{p2, p3} 和 {p1, p3} 本身就全在里面。

**④ 结论 3 的证明（补充，给出一种简洁写法）。** 设 $D'\subseteq D$，$S'=\text{SKY}(D')$，$S=\text{SKY}(D)$，数据集有限且非空。要证存在 $p\in S'$ 使 $p\in S$。

1. 在 $S'$ 中选出“**全部维度之和最小**”的点 $p^*$，即 $f(p)=\sum_{i\in D}p_i$ 最小。$S'$ 非空：$D'$ 上各维之和最小的点在 $D'$ 中不可能被支配。
2. 反证：假设 $p^*\notin S$，则存在 $q$ 在全空间 $D$ 支配 $p^*$，即 $\forall i\in D:\ q_i\le p^*_i$，且至少一维严格小于。
3. 若 $q$ 在 $D'$ 的某一维上严格小于 $p^*$，那么 $q$ 在 $D'$ 中也支配 $p^*$，与 $p^*\in S'$ 矛盾。所以 $q$ 和 $p^*$ 在 $D'$ 上**完全相等**。
4. 于是 $q\in S'$：如果有点在 $D'$ 中支配 $q$，它也会支配投影与 $q$ 相同的 $p^*$，矛盾。
5. 但 $q$ 在每一维都 $\le p^*$ 且至少一维更小，所以 $f(q)<f(p^*)$，与 $p^*$ 是 $S'$ 中 $f$ 最小的点矛盾。故 $p^*\in S$。∎

历年官方解答（2019 Q6(iv)）用的是另一种反证法，分“$D'$ 是否包含 $q$ 严格更好的那一维”两种情况讨论，逻辑等价，完整版见 [2019 Final](../papers/final-2019.md)。补充一点：如果数据在**每一维上取值互不相同**（没有“打平”），就有 $\text{SKY}(D')\subseteq\text{SKY}(D)$，因为第 3 步不可能出现“投影完全相等”。所以结论 2 的反例**一定**来自投影相等。

**⑤ 怎么算 skyline：三种算法（补充）。**

*(a) 两两比较 (nested loop)*：每个点与其他所有点比较，看是否被支配。$n$ 个点、$d$ 维，代价是 $O(n^2d)$。考试手算一般就用这个方法。

*(b) 先排序再扫描（历年笔记里的 “without R-tree” 方法）*：

```text
输入：数据集 D（越小越好）；S ← ∅
按“距离”（如各维之和）从小到大排序
依次取出点 p：
    若 p 不被 S 中任何点支配，则把 p 加入 S
    （否则丢弃 p）
输出 S
```

为什么只和 $S$ 比较就够了？若 $q\prec p$，则 $q$ 的各维之和**严格更小**，一定比 $p$ 先处理。若 $q$ 自己被丢弃了，那么由传递性，支配 $q$ 的某个 skyline 点也支配 $p$，并且它也更早进入 $S$。所以一个点一旦进入 $S$，就**永远不会被踢出**。

!!! example "手算演示 4：用排序扫描法算 6 家酒店"
    各维之和（价格 + 距离）：h1 = 105，h6 = 106，h3 = 153，h4 = 154，h2 = 201，h5 = 252。按此顺序处理：

    | 步 | 取出 | 与 S 比较 | 动作 | S |
    |---|---|---|---|---|
    | 1 | h1 (100, 5) | S 为空 | 加入 | {h1} |
    | 2 | h6 (100, 6) | 被 h1 支配 | 丢弃 | {h1} |
    | 3 | h3 (150, 3) | h1 距离 $5>3$，不支配 | 加入 | {h1, h3} |
    | 4 | h4 (150, 4) | 被 h3 支配 | 丢弃 | {h1, h3} |
    | 5 | h2 (200, 1) | h1、h3 的距离都 $>1$ | 加入 | {h1, h3, h2} |
    | 6 | h5 (250, 2) | 被 h2 支配 | 丢弃 | {h1, h3, h2} |

    结果 {h1, h2, h3}，与手算演示 1 一致。

*(c) 用 R-tree 的分支限界法 (BBS, Branch-and-Bound Skyline)*：

!!! note "前置知识：R-tree、MBR、最小堆、mindist"
    - **MBR (minimum bounding rectangle，最小外接矩形)**：能包住一组点的最小的、边与坐标轴平行的矩形，用左下角 $(x_{\min},y_{\min})$ 和右上角 $(x_{\max},y_{\max})$ 表示。
    - **R-tree / R\*-tree**：一种空间索引树。叶子存数据点，内部结点存“子结点 + 子结点的 MBR”，相近的点放在同一个结点里。R\*-tree 是 R-tree 的改进版，用法相同。
    - **最小堆 (min-heap)**：一种数据结构，每次都能取出 key 最小的元素。
    - **mindist**：一个点或 MBR 到原点的最小 L1 距离。对点是各维之和；对 MBR 是**左下角**坐标之和（MBR 里任何点的坐标和都不会比它小）。

```text
输入：R-tree；S ← ∅                     // S 存放 skyline
把根结点的所有项 (entry) 按 mindist 放入最小堆
while 堆非空:
    取出 mindist 最小的项 e
    if e 被 S 中某点支配:  丢弃 e         // 对 MBR 用其左下角判断
    else if e 是内部结点:
        for e 的每个子项 e_i:
            if e_i 不被 S 中任何点支配:  把 e_i 放入堆
    else:                                 // e 是数据点
        把 e 加入 S
输出 S
```

（历年学长笔记里最后一行写成 “insert $e_i$ into S”，应为 “insert **e** into S”，因为此时 $e$ 本身就是数据点。）

BBS 快的原因：一个 MBR 的左下角如果已经被某个 skyline 点支配，那么整个矩形里的点都被支配，**整棵子树不必读取**。

!!! example "手算演示 5：BBS（6 家酒店 + 两家明显差的酒店 h7 (220, 5)、h8 (240, 6)）"
    R-tree 的根有 3 个子结点：N1 = {h1, h6, h3}，MBR 为价格 [100, 150]、距离 [3, 6]，左下角 (100, 3)，mindist = 103；N2 = {h4, h2, h5}，MBR 为 [150, 250] × [1, 4]，左下角 (150, 1)，mindist = 151；N3 = {h7, h8}，MBR 为 [220, 240] × [5, 6]，左下角 (220, 5)，mindist = 225。

    | 步 | 取出 (mindist) | 判断 | 堆中剩余（按 mindist） | S |
    |---|---|---|---|---|
    | 0 | — | 初始化 | N1 103, N2 151, N3 225 | ∅ |
    | 1 | N1 (103) | S 空，展开；h1 105、h6 106、h3 153 都入堆 | h1, h6, N2, h3, N3 | ∅ |
    | 2 | h1 (105) | 不被支配，是数据点 | h6, N2, h3, N3 | {h1} |
    | 3 | h6 (106) | 被 h1 支配 | N2, h3, N3 | {h1} |
    | 4 | N2 (151) | 左下角 (150, 1)：h1 距离 $5>1$，不支配 → 展开；h4 154、h2 201、h5 252 都不被 h1 支配，全部入堆 | h3 153, h4 154, h2 201, N3 225, h5 252 | {h1} |
    | 5 | h3 (153) | 不被 h1 支配 | h4, h2, N3, h5 | {h1, h3} |
    | 6 | h4 (154) | 被 h3 支配 | h2, N3, h5 | {h1, h3} |
    | 7 | h2 (201) | 不被支配 | N3, h5 | {h1, h3, h2} |
    | 8 | N3 (225) | 左下角 (220, 5) 被 h2 (200, 1) 支配 → **整块丢弃**，h7、h8 都不用读 | h5 | {h1, h3, h2} |
    | 9 | h5 (252) | 被 h2 支配 | 空 | {h1, h3, h2} |

    结果仍为 {h1, h2, h3}。第 8 步体现了 BBS 的剪枝威力。

**越大越好时怎么改？**（历年 EX12 Q1(b)，课堂板书给出两种方法）

- **方法 1**：把所有坐标乘以 $-1$（或用“最大值减去当前值”），变成越小越好，再直接用原算法。
- **方法 2**：修改算法：用**最大堆 (max-heap)** 代替最小堆（key 取 MBR 右上角的坐标和），并把支配的定义反过来（越大越好）。

**⑥ 支配图 (dominance graph)。** 每个点是一个结点，若 $p\prec q$ 就画一条有向边 $p\to q$。**入度为 0 的结点（没有箭头指向它）正好是 skyline。** 由于支配有传递性，可以删掉“能由别的路径推出来”的边，得到更简洁的图（2020 Q10 称为 *concise dominance graph*），skyline 仍是入度为 0 的结点。历年 HW3 Q11 用这个结构做滑动窗口 skyline：维护一个“入度为 0 的结点表”，输出 skyline 的代价就是 $O(\lvert S\rvert)$。

!!! note "前置知识：有向图与入度"
    有向图由结点和带方向的边（箭头）组成。一个结点的**入度 (in-degree)** = 指向它的箭头数。例如边 e→a、f→a、a→b 中，a 的入度为 2，b 的入度为 1，e、f 的入度为 0。

#### 周期模式 (periodic patterns)（补充）

在按时间排列的事件序列里，**每隔固定周期就重复出现**的模式。例如“每周一早上都买咖啡”的周期是 7 天。

!!! example "补充小例子：周期为 3 的部分周期模式"
    序列 a b c a d c a b c，按周期 3 切成 3 段：[a b c]、[a d c]、[a b c]。用 `*` 表示“该位置任意”：

    - 模式 “a \* c”：3 段都匹配 → 出现比例 $3/3=100\%$；
    - 模式 “a b c”：第 1、3 段匹配 → $2/3\approx66.7\%$；
    - 模式 “\* b \*”：同样是 $2/3$。

    给定比例阈值（如 60%），这些都算“周期模式”。可以发现它和频繁项集很像：都是“出现次数够多的模式”，只是计数单位换成了“周期段”。

!!! tip "考点（skyline，历年 Final 高频）"
    1. **求 skyline**：逐点检查是否被支配；先确认题目是 *smaller* 还是 *larger is more preferable*。答案写成集合，如 “Skyline = {a, c}”。
    2. **子空间 skyline**：先写出每个点在子空间上的投影，再求 skyline；投影相同的点**都**保留。
    3. **判断题 + 反例**：
        - *“Is a skyline object in the full space always a skyline object in a subspace?” → No. 举一个在 D 中是 skyline、在某子空间中被支配的点。*
        - *“Is a skyline object in a subspace always a skyline object in the full space?” → No. 举一个因投影打平而进入子空间 skyline、在 D 中却被支配的点。*
    4. **证明** “there exists a point p in S′ such that p is in S”：用反证法（官方）或上面的“和最小”证法。
    5. **算法**：为什么排序后只需与当前 skyline 比较；BBS 用 min-heap 按 mindist 处理，越大越好时取反坐标，或改用 max-heap 并反转支配定义。
    6. **支配图**：skyline = 入度为 0 的结点；删点后要把“被它隔开的”支配关系重新连上，再去掉冗余边。

!!! warning "易错点"
    - 相同的点（或相同的投影）**互不支配**，所以都可能在 skyline 中。这是 2019 Q6(b)(i) 的陷阱。
    - 支配需要“至少一维**严格**更好”。只有“$\le$”不够。
    - 某一维的最小值点**只有在唯一时**才保证在 skyline 中：h1、h6 价格都是 100，但 h6 被 h1 支配。
    - 判断一个点是否被支配时，只和 skyline 点比较就够了：若它被某个非 skyline 点支配，由传递性，它也被某个 skyline 点支配。手算时和所有点逐一比较，结果也一样。


### ✍️ 练习 · 历年课堂练习 EX12 Q1 · Skyline（越大越好）与 R*-tree 算法的修改 { #PEX12-Q1 }

<span class="src src-expast">历年课堂练习 EX12 Q1（Fall 2022）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)

（官方解答来源：Fall 2022 课堂上老师写在白板上的答案，学长拍照附在练习纸里。白板只写了结论，下面的逐步推导是本站补全的。）

⚠️ 2026 课件仅简单提及，优先级较低。（Skyline 在 2026 年的课件里只在 [Slide 5](#s5) 出现了一个词 “skyline”，没有讲定义和算法；但历年 Final 2019、2020、2022 都考过 skyline。）

!!! note "前置知识：Skyline 三句话（完整补课见上文 Slide 5 的“Skyline（补充）”）"
    - **支配 (dominate)**：p 在**每一维**都不比 q 差，并且至少**一维**严格更好，就说 p 支配 q。越小越好时用 ≤ 和 <，**越大越好**时把不等号反过来（≥ 和 >）。
    - **Skyline** = 不被任何其他点支配的点的集合。完全相同的两点互不支配。
    - **二维手算法（越大越好）**：按 x 从大到小扫描（x 相同时先看 y 大的），记住“目前见过的最大 y”。某点的 y **严格大于**它，该点就在 skyline 里，并更新最大 y；否则它被前面的某个点支配。

!!! question "题目（原文）"
    COMP5331 Knowledge Discovery in Databases (Fall Semester 2022) — Exercise 12 — Multi-Criteria Decision Making

    **Q1 Skyline**

    Suppose we are given the following points. Their x coordinates and y coordinates are shown as follows.

    *[原题是 0–10 × 0–10 网格上的散点图（没有点 j），下表为从图中读出的坐标]*

    | Point | x | y |
    |---|---|---|
    | a | 1 | 9 |
    | b | 2 | 10 |
    | c | 4 | 8 |
    | d | 6 | 7 |
    | e | 8 | 6 |
    | f | 7 | 5 |
    | g | 5 | 6 |
    | h | 4 | 3 |
    | i | 3 | 2 |
    | m | 6 | 2 |
    | n | 8 | 3 |
    | k | 9 | 1 |
    | l | 10 | 4 |

    Suppose that, for each coordinate, a larger value is more preferable.

    (a) What is the skyline in this example?

    (b) In the lecture notes, we learnt that we can make use of R*-tree for finding the skyline when the data has the feature that a smaller value is more preferable. How can we modify the algorithm so that the algorithm can handle the data where a larger value is more preferable?

??? success "分步解析与答案"
    **(a) 用“按 x 从大到小扫描”求 skyline（越大越好）**

    | 顺序 | 点 (x, y) | 目前最大 y | y 是否严格更大？ | 结论 |
    |---|---|---|---|---|
    | 1 | l (10, 4) | −∞ | 是 | **skyline**，最大 y ← 4 |
    | 2 | k (9, 1) | 4 | 否 | 被 l 支配 |
    | 3 | e (8, 6) | 4 | 是 | **skyline**，最大 y ← 6 |
    | 4 | n (8, 3) | 6 | 否 | 被 e 支配（x 相同、y 更小） |
    | 5 | f (7, 5) | 6 | 否 | 被 e 支配 |
    | 6 | d (6, 7) | 6 | 是 | **skyline**，最大 y ← 7 |
    | 7 | m (6, 2) | 7 | 否 | 被 d 支配 |
    | 8 | g (5, 6) | 7 | 否 | 被 d 支配 |
    | 9 | c (4, 8) | 7 | 是 | **skyline**，最大 y ← 8 |
    | 10 | h (4, 3) | 8 | 否 | 被 c 支配 |
    | 11 | i (3, 2) | 8 | 否 | 被 c 支配 |
    | 12 | b (2, 10) | 8 | 是 | **skyline**，最大 y ← 10 |
    | 13 | a (1, 9) | 10 | 否 | 被 b 支配 |

    **答案：Skyline = {b, c, d, e, l}**

    自查（逐个确认 skyline 点确实不被支配）：b 的 y = 10 最大，没有点 y ≥ 10 且 x ≥ 2；l 的 x = 10 最大；c (4, 8)：y ≥ 8 的只有 a、b，它们的 x 都 < 4；d (6, 7)：x ≥ 6 的 e、f、k、l、m、n，y 都 < 7；e (8, 6)：x ≥ 8 的 k、l、n，y 都 < 6 ✓。读图时坐标有一点误差也不影响结论。这与 Fall 2022 课堂白板上的答案（b, c, d, e, l，学长在图上也圈出了这 5 个点）一致。

    **(b) 把“越小越好”的 R\*-tree 算法改成“越大越好”**

    *背景*：课上（历年）讲的 R\*-tree skyline 算法是 BBS（Branch-and-Bound Skyline），算法框架和手算演示见上文 [Slide 5](#s5) 的补充部分。要改的只有两处：它用 **min-heap** 按 mindist（MBR **左下角**坐标之和）取项，以及它的支配判断按“越小越好”来做。

    **答案（与 Fall 2022 课堂白板一致）**：两种方法，任写其一。

    - **Approach 1**：multiply all coordinates by −1（把每个坐标乘以 −1），越大越好就变成了越小越好，然后直接使用原有的 skyline 算法（也可以用 “最大值 − 坐标” 做同样的变换，避免负数）。
    - **Approach 2**：modify the algorithm with the following steps:
        - use a **max-heap** instead of a min-heap（键值改为 MBR **右上角**，即最好的那个角的坐标之和）；
        - the definition of dominance is changed to a reverse meaning (i.e., a larger value is more preferable).

    **考场标准答法（English）**：(a) Skyline = {b, c, d, e, l}. (b) Approach 1: multiply every coordinate by −1 (or replace each value v by max − v), so that a smaller value is more preferable, and run the original R*-tree (BBS) skyline algorithm. Approach 2: modify the algorithm to use a max-heap instead of a min-heap (keyed by the sum of the coordinates of the upper-right corner of each MBR) and reverse the definition of dominance so that a larger value is more preferable.

!!! warning "易错点"
    - 先看清题目是 **smaller** 还是 **larger is better**。本题和 [Final 2019 Q7(a)](../papers/final-2019.md#q7a) 都是越大越好，[Final 2019 Q6](../papers/final-2019.md#q6) 是越小越好。
    - 同一 x 上的点：y 大的支配 y 小的（e 支配 n，d 支配 m，c 支配 h）。
    - (b) 只改 heap 不改支配定义（或只改支配定义不改 heap）都不完整，两处都要改。


### ✍️ 练习 · 历年作业 HW3 Q10 · 全空间与子空间 Skyline（同 Final 2019 Q6） { #PHW3-Q10 }

<span class="src src-hwpast">历年作业 HW3 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)

⚠️ 2026 课件仅简单提及，优先级较低。

此题与 历年 Final 2019 Q6 相同：数据都是 a: (4, 2, 1), b: (6, 5, 5), c: (1, 2, 2), d: (7, 2, 1), e: (1, 2, 3)（smaller is better），(a)、(b)(i)–(iv) 的问法逐字一致，官方答案也相同。完整解析见 [Final 2019 Q6](../papers/final-2019.md#q6)。

速查（官方答案）：(a) Skyline = {a, c}；(b)(i) {D1, D2}：{c, e}，{D2, D3}：{a, d}，{D1, D3}：{a, c}；(ii) No（a 在全空间 skyline 中，但不在 {D1, D2} 的 skyline 中）；(iii) No（e 在 {D1, D2} 的 skyline 中，但不在全空间 skyline 中）；(iv) 反证法，分 “D′ 含 / 不含 q 严格更好的那一维” 两种情况。


### ✍️ 练习 · 历年作业 HW3 Q12 · 类别属性偏好下的 Skyline 集合关系 { #PHW3-Q12 }

<span class="src src-hwpast">历年作业 HW3 Q12</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)

⚠️ 2026 课件仅简单提及，优先级较低。（支配与 skyline 的定义见上文 [Slide 5](#s5) 的补充部分，或上面 [EX12 Q1](#PEX12-Q1) 的“三句话”。）

!!! question "题目（原文）"
    In the skyline analysis we learnt in class, we assume that each attribute follows a particular ordering. For example, in attribute Price, a smaller value is more preferable. However, some categorical attributes (e.g., brand name) do not have this pre-defined ordering. Some customers prefer one brand name a to another brand name b while some prefer b to a. If a customer prefers a to b, we denote it by a pair (a, b). A customer can specify a set P of preferences which include multiple pairs. Denote the skyline for a set P of preferences to be SKY(P). Consider three hotels with two attributes, Price and Brand Name: h1 (100, Royal), h2 (200, Marriott) and h3 (250, Marriott). If P = {}, then SKY(P) = {h1, h2}. If P = {(Royal, Marriott)}, then SKY(P) = {h1}. If P = {(Marriott, Royal)}, then SKY(P) = {h1, h2}. Suppose that C is a set containing all values (e.g., Royal and Marriott) in the categorical attribute (e.g., Brand Name). Let $P_a=\{(a,y)\mid y\in C\setminus\{a\}\}$, $P_b=\{(b,y)\mid y\in C\setminus\{b\}\}$, and $P_{a\lt b}=\{(a,y)\mid y\in C\setminus\{a\}\}\cup\{(b,y)\mid y\in C\setminus\{a,b\}\}$.
    Let $X=SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$. Given a set S of points and a in C, we denote K(S, a) to be the set of points in S which categorical attribute value is a.

    (a) Is "$X\subseteq SKY(P_a)$" true? If yes, prove it formally. If no, please give a counter example.

    (b) Is "$X\subseteq SKY(P_b)$" true? If yes, prove it formally. If no, please give a counter example.

    (c) Is "$X\subseteq K(SKY(P_a),a)$" true? If yes, prove it formally. If no, please give a counter example.

    (d) Is "$X\subseteq K(SKY(P_b),b)$" true? If yes, prove it formally. If no, please give a counter example.

??? success "分步解析与答案"
    **先读懂题目设定**

    - 有偏好集合 P 时的支配关系（由题目的三个例子可以反推出来）：酒店 h 支配 h′，当且仅当 h 的价格 ≤ h′，**且** h 的品牌与 h′ 相同、或 (h 的品牌, h′ 的品牌) ∈ P，**且**至少有一项严格更好（价格严格更低，或品牌在 P 中被严格偏好）。没有写进 P 的两个不同品牌互相**不可比**。
    - 用三个例子验证：
        - P = {}：h2 (200, M) 支配 h3 (250, M)（同品牌、更便宜）；h1 与 h2 品牌不同且不可比，互不支配，所以 SKY = {h1, h2} ✓。
        - P = {(Royal, Marriott)}：h1 价格更低、品牌更受偏好，支配 h2、h3，所以 SKY = {h1} ✓。
        - P = {(Marriott, Royal)}：h1 便宜但品牌较差，与 h2 互不支配，所以 SKY = {h1, h2} ✓。
    - 三个偏好集合的含义：
        - $P_a$：a 比其他所有品牌都好；
        - $P_b$：b 比其他所有品牌都好；
        - $P_{a\lt b}$：a 最好，b 第二，其余在后（排名 a 先于 b）。
    - 关键观察：$P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$，即并集比 $P_{a\lt b}$ 只多一对 (b, a)。

    **(a) Yes（官方解答）**

    It is sufficient to prove "$SKY(P_{a\lt b})\subseteq SKY(P_a)$" (because $X\subseteq SKY(P_{a\lt b})$). Note that $P_a\subseteq P_{a\lt b}$. It is easy to verify that for any two sets P and P′ containing preferences, if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$, since there are more dominance relationships in the data set for P′ and thus more points in the dataset are dominated. Since $P_a\subseteq P_{a\lt b}$, we have $SKY(P_{a\lt b})\subseteq SKY(P_a)$. Thus, $X\subseteq SKY(P_a)$.

    讲解：

    - 第一句：X 是 $SKY(P_{a\lt b})$ 减去一部分，所以 $X\subseteq SKY(P_{a\lt b})$。只要证 $SKY(P_{a\lt b})\subseteq SKY(P_a)$，由传递性就得到结论。
    - **单调性引理**：偏好越多，支配关系越多，被支配的点越多，skyline 越小。即 $P\subseteq P'\Rightarrow SKY(P')\subseteq SKY(P)$。
    - $P_a$ 的每一对 (a, y) 都在 $P_{a\lt b}$ 的第一部分里，所以 $P_a\subseteq P_{a\lt b}$。

    **(b) No（官方解答）**

    Counter-example：h1: (100, Royal)，h2: (200, Marriott)，h3: (250, Marriott)。Let a = "Marriott" and b = "Royal". We have:

    - $SKY(P_a)=\{h_1,h_2\}$
    - $SKY(P_b)=\{h_1\}$
    - $SKY(P_{a\lt b})=\{h_1,h_2\}$
    - $SKY(P_a)\cap SKY(P_b)=\{h_1\}$

    So, $X=SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]=\{h_2\}$. Note that $X\not\subseteq SKY(P_b)$.

    讲解（逐个算出来）：C = {Royal, Marriott}。

    - $P_a$ = {(Marriott, Royal)}，就是题目第三个例子，SKY = {h1, h2}。
    - $P_b$ = {(Royal, Marriott)}，就是第二个例子，SKY = {h1}。
    - $P_{a\lt b}$ = {(Marriott, Royal)} ∪ {(Royal, y) | y ∈ C∖{Marriott, Royal}} = {(Marriott, Royal)} ∪ ∅，所以 SKY = {h1, h2}。
    - 于是 X = {h2}，而 h2 ∉ $SKY(P_b)$。

    **(c) Yes（官方解答）**

    Note that the major difference between $P_a\cup P_b$ and $P_{a\lt b}$ is that $P_a\cup P_b$ is equal to $P_{a\lt b}$ but contains one more pair (b, a). Also note that $SKY(P_a)\cap SKY(P_b)$ corresponds to $SKY(P_a\cup P_b)$. (Note that $P_a\cup P_b$ can contain a contradictory order, but it doesn't matter.)

    In (a), we know that if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$. We deduce that for each point $q\in SKY(P)-SKY(P')$, there exists a pair $(x,y)\in P'-P$ such that the C value of q is y.

    In our case, where P′ = $P_a\cup P_b$ and P = $P_{a\lt b}$ (原文此处写作 “$P_a\cap P_b$”，按上下文应为 ∪，属笔误), we conclude that for each point $q\in SKY(P_{a\lt b})-SKY(P_a\cup P_b)$, we have the pair (b, a) ($\in[P_a\cup P_b-P_{a\lt b}]$) such that the C value of q is a.

    Note that $X=SKY(P_{a\lt b})-SKY(P_a\cup P_b)$ (or $SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$). We conclude that each point in X has the C value equal to a. From (a), we know that $X\subseteq SKY(P_a)$. We deduce that $X\subseteq K(SKY(P_a),a)$.

    讲解（直观版）：

    - 为什么 $P_a\cup P_b$ 只比 $P_{a\lt b}$ 多 (b, a)：$P_b$ 里的 (b, y)（y ≠ a）已经在 $P_{a\lt b}$ 的第二部分里，$P_a$ 整个在 $P_{a\lt b}$ 里，唯一多出来的是 (b, a)。
    - X 中的点 q：在 $P_{a\lt b}$ 下没人能支配它，加上 (b, a) 后却被支配了。所以支配它的那一步**必须用到 (b, a)**，即某个品牌为 b 的点因为 “b 优于 a” 而支配了 q，于是 q 的品牌只能是 a。
    - 再由 (a)，$q\in SKY(P_a)$。品牌为 a 又在 $SKY(P_a)$ 中，即 $q\in K(SKY(P_a),a)$。

    **(d) No（官方解答）**

    We can use the counter example in (b). $X=\{h_2\}$. The C value of $h_2$ is a. Thus, $h_2\notin K(SKY(P_b),b)$. Thus, $X\not\subseteq K(SKY(P_b),b)$.

    讲解：h2 的品牌是 Marriott = a，不是 b，所以不可能在 “品牌为 b 的点” 这个集合里。（h2 本来也不在 $SKY(P_b)$ 中。）

    **考场标准答法（English）**：(a) Yes. Since $P_a\subseteq P_{a\lt b}$ and more preferences give more dominance relationships, $SKY(P_{a\lt b})\subseteq SKY(P_a)$, and $X\subseteq SKY(P_{a\lt b})$. (b) No. Counterexample: h1 (100, Royal), h2 (200, Marriott), h3 (250, Marriott) with a = Marriott and b = Royal gives X = {h2}, but h2 ∉ SKY(P_b). (c) Yes. $P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$ and $SKY(P_a)\cap SKY(P_b)=SKY(P_a\cup P_b)$, so every point of X is dominated only because of the extra pair (b, a); hence its brand is a, and together with (a), $X\subseteq K(SKY(P_a),a)$. (d) No. Same counterexample: h2 has brand a, so h2 ∉ K(SKY(P_b), b).

!!! warning "易错点"
    - 单调性方向别搞反：偏好集合**变大**，skyline **变小**。
    - 题目定义 $P_{a\lt b}$ 的第二部分排除了 a 和 b，所以只有两个品牌时它是空集，$P_{a\lt b}=P_a$。
    - 反例题要把每个 SKY 都具体算出来，并明确指出 “X = {h2}，h2 ∉ …”。


### ✍️ 练习 · 历年作业 HW3 Q11 · 滑动窗口上的 Skyline（dominance graph） { #PHW3-Q11 }

<span class="src src-hwpast">历年作业 HW3 Q11</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)；滑动窗口见 [L13 Slide 44](L13-data-stream.md#s44)–[Slide 46](L13-data-stream.md#s46)

⚠️ 2026 课件仅简单提及，优先级较低。相关真题：[Final 2020 Q10](../papers/final-2020.md#q10)（concise dominance graph：in-degree 为 0 的结点就是 skyline）。

!!! question "题目（原文）"
    Suppose that we want to find the skyline with a sliding window of size N where N is a positive integer and a user parameter. In order to achieve this purpose, we can use a data structure D to find the skyline with a sliding window of size N.

    Please suggest an algorithm with data structure D for this problem. You can design data structure D with the following requirement.

    - Suppose that S is the skyline over the most recent N points. The time complexity to output the skyline over the most recent N points (if needed) is O(|S|).
    - D should include a graph where each vertice/node in the graph corresponds to a point in the sliding window (which has not been removed for the previous requirement).

??? success "分步解析与答案"
    前置知识：有向图与入度见上文 [Slide 5](#s5) 的补充部分。**O(|S|)** 表示运行时间与 skyline 的大小 |S| 成正比，与窗口里的总点数 N 无关。

    **核心想法**：用 “u → v 表示 u 支配 v” 建一张**支配图 (dominance graph)**。一个点在 skyline 中 ⟺ 窗口里没有点支配它 ⟺ 它的**入度为 0**。再额外维护一个列表 L，专门存入度为 0 的结点；输出时直接把 L 打印出来，代价就是 O(|L|) = O(|S|)。

    **官方解答**

    a. We propose a dominance graph G for the data structure. V is a set of points in the sliding window which may become a skyline point currently or later. E is a set of edges where each edge corresponds to a dominance relationship, e.g., an edge (u, v) corresponds to that point u dominates point v. Besides, we maintain a list L containing all points (or nodes) with in-degree = 0.

    Algorithm:

    ```text
    1.  -L ← Φ
    2.  -V ← Φ
    3.  -E ← Φ
    4.  -G ← (V, E)
    5.  -When there is a new point P_new,
    6.      -if there is a point P_old which expires,
    7.          -remove point P_old from V
    8.          -remove all edges involving P_old from E
    9.          -for each edge removal, update L if ∃ a point has in-degree = 0
    10.             (by inserting this point with in-degree = 0 into L)
    11.     -V ← V ∪ {P_new}
    12.     -for each point q ∈ V which is dominated by P_new,
    13.         -E ← E ∪ {P_new, q}
    14.         -for each edge addition, update L if ∃ a point in L has in-degree updated to non-zero
    15.             (by deleting this point from L)
    16.     -for each point q ∈ V which dominates P_new,
    17.         -E ← E ∪ {q, P_new}
    18. -Output all points (or nodes) with in-degree = 0 (by using L).
    ```

    It is easy to see that the output cost is O(L) = O(|S|).

    **逐行讲解**

    - 第 1–4 行：初始化空图和空列表。
    - 第 6–10 行（旧点过期）：窗口大小为 N，每来一个新点最多有一个旧点滑出窗口。删掉它的结点和所有相关边。它原来支配的点少了一条入边，若某点入度因此变成 0，说明它不再被任何点支配，加入 L（成为 skyline 点）。
    - 第 11 行：把新点加入图。
    - 第 12–15 行：新点支配的每个点 q 加一条边 P_new → q。q 的入度变成非 0，若它原来在 L 中（原来是 skyline 点），从 L 删除。
    - 第 16–17 行：每个支配新点的旧点 q 加一条边 q → P_new，所以新点入度非 0，不在 skyline 中。
    - 第 18 行：输出 L 中的所有点。L 恰好就是入度为 0 的点，也就是 skyline S，所以输出代价为 O(|S|)。

    **官方算法里隐含的细节（理解即可）**

    - 若第 16–17 行之后 P_new 的入度为 0（没有点支配它），P_new 也要放进 L。
    - 第 8 行删除 P_old 时，若 P_old 本身在 L 中，也要把它从 L 中删掉。
    - 插入新点需要和窗口中所有点比较支配关系，代价是 O(|V|)。题目只要求**输出**是 O(|S|)，这正是维护 L 的目的。
    - 题目说 V 是 “may become a skyline point currently or later” 的点。若一个点被**更新**的点支配，它在过期前永远不可能回到 skyline（支配它的点比它晚过期），可以直接删掉以节省空间。题目里 “(which has not been removed for the previous requirement)” 暗示了这种裁剪。

    **考场标准答法（English）**：Maintain a dominance graph G = (V, E) over the points in the window, where an edge (u, v) means u dominates v, and a list L of nodes with in-degree 0. When a new point arrives, delete the expired point and its edges, inserting into L any node whose in-degree drops to 0. Insert the new point, add edges from it to the points it dominates (removing those points from L) and edges from the points that dominate it (adding the new point to L if its in-degree is 0). The skyline is exactly the set of nodes with in-degree 0, so outputting L takes O(|S|) time.

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### Slide 6 · 社交网络与隐私问题 { #s6 }

![L19 Slide 6](../assets/slides/L19/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：标题从 “Topics” 变成了 “Other Hot Topics”，即课程主题之外的热门方向：

- **Social Network（社交网络）** → “How people are connected (e.g., facebook)?”：人与人是怎样连接的？（例如 Facebook）
- **Privacy Issues（隐私问题）** → “How to protect privacy for data mining?”：做数据挖掘时怎样保护隐私？

#### （1）社交网络

把每个人看成**结点**，朋友关系看成**边**，社交网络就是一张图。“人与人怎样连接”可以拆成几个可计算的问题，前面的章节都有对应工具：

| 问题 | 对应方法 |
|---|---|
| 两个人有多“近”？可能认识吗？ | [L16](L16-graph-advanced.md) 的结点相似度：最短距离、hitting time、commute time、personalized PageRank、vertex embedding 距离（[L16 Slide 6](L16-graph-advanced.md#s6)–[Slide 15](L16-graph-advanced.md#s15)） |
| 网络里有哪些“圈子”？ | [L16 Slide 23](L16-graph-advanced.md#s23) 的图划分 (graph partitioning) |
| 谁更有影响力？ | [L15](L15-web-databases.md) 的 PageRank / HITS 思想同样适用于人际网络 |
| 预测某人的属性或兴趣 | [L17](L17-gnn.md) 的图神经网络 (GNN)：聚合邻居信息 |

#### （2）隐私问题：去掉姓名还不够

!!! example "2026-11-27 课堂板书：隐私保护的数据发布"
    上半部分：一个 “Dataset” 方框，里面有红字 “Conf. Inf”（confidential information，机密信息），绿色箭头指向 “Data Analyst”（数据分析师）。下面是数据表，**Name 一列被蓝色大叉划掉**，Disease 前有一条双竖线，表示它是敏感属性：

    | ~~Name~~ | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|---|
    | ~~Trump~~ | M | 11234 | President | HIV |
    | ~~Ray~~ | M | 11222 | Prof. | none |

    表下方用绿色写着 **87%**。

    下半部分：“Modified Data” 方框，里面的红字 “Conf” 被打叉（不再含机密信息），箭头指向 Data Analyst。修改后的表：

    | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|
    | M | 112\*\* | any | HIV |
    | M | 112\*\* | any | none |

**板书的含义**（解释部分为推测，板书只有图表）：

1. **只删掉姓名不能保护隐私。** 剩下的 Gender、Zipcode、Occupation 组合起来仍能**唯一确定一个人**：“邮编 11234、职业 President 的男性”在现实中几乎只有一个人。分析师把这几列和公开资料（如选民名册）一对照，就知道这一行是谁，也就知道了他的疾病。这叫**链接攻击 (linking attack)**（补充术语）。
2. **87%** 很可能指 Sweeney 的著名研究：约 87% 的美国人可以仅凭 {5 位邮编、性别、出生日期} 被唯一识别（补充，推测）。
3. **修改后的数据**把这些“准标识符 (quasi-identifier)”**泛化 (generalize)** 或抹去：邮编 11234、11222 都变成 112\*\*，职业都变成 “any”。现在两行的 Gender、Zipcode、Occupation 完全一样，分析师无法分辨哪一行是谁，也就不知道谁得了 HIV。每条记录至少和另外 $k-1$ 条“长得一样”，这就是 **k-anonymity（k-匿名）** 的思想，这里 $k=2$（补充术语，课件和板书都没写这个词）。
4. 代价：数据变“粗”了，挖掘出的规律会没那么精确。**隐私与数据可用性之间需要权衡 (privacy–utility trade-off)**。

!!! tip "考点"
    - 简答：*Removing explicit identifiers (e.g., names) is not enough, because the remaining attributes such as gender, zip code and occupation can be linked with external data to re-identify a person and reveal the sensitive attribute (e.g., disease). We can generalize these attributes (e.g., zip code 11234 → 112\*\*, occupation → “any”) so that each record is indistinguishable from at least k−1 other records.*
    - 社交网络问题通常只需答出“图 + 对应方法”（相似度、划分、GNN）。

### Slide 7 · 图数据与深度学习 { #s7 }

![L19 Slide 7](../assets/slides/L19/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Graph Data（图数据）** → “How to analyze the graph data in a meaningful way?”：怎样有意义地分析图数据？
- **Deep Learning（深度学习）** → “How to use deep learning in different applications?”：怎样把深度学习用到不同的应用中？

**和课程的联系**：

- 图数据：[L16](L16-graph-advanced.md) 讲了结点与结点、图与图之间的相似度（最大公共子图 MCS、图编辑距离 GED、embedding 距离）和图划分；[L17](L17-gnn.md) 讲了图神经网络 (GNN)，用“聚合邻居的消息”学习结点 / 图的向量表示，再做分类或预测。“有意义地分析”指的就是把这些结构信息转化成能回答实际问题的结果，例如分子性质预测、社交推荐。
- 深度学习：[L10](L10-neural-network.md) 的神经网络（感知机、激活函数、梯度下降训练）、[L11](L11-rnn.md) 的 RNN / LSTM / GRU（处理序列）、[L17](L17-gnn.md) 的 GNN（处理图）。接下来的 [Slide 8](#s8)–[Slide 11](#s11) 给出两个深度学习的具体应用：**聊天机器人**和**看图说话**。

!!! info "直观理解"
    深度学习的套路是“把任何数据变成向量，再用多层网络学出规律”：表格 → 普通神经网络，句子 → RNN，图 → GNN，图片 → 卷积神经网络（补充，本课程未讲）。这些向量还能存进 [L18](L18-vector-db.md) 的向量数据库里做相似检索。

### Slide 8 · 聊天机器人 (Chatbot) 的定义 { #s8 }

![L19 Slide 8](../assets/slides/L19/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：热门方向 **Chatbot（聊天机器人）**，对话框给出定义：

> *A chatbot is a computer program or an artificial intelligence which conducts a conversation.*
> 聊天机器人是一个能**进行对话**的计算机程序或人工智能。

**和课程的联系（补充）**：对话是“输入一个词序列，输出一个词序列”的问题，正是 [L11](L11-rnn.md) 的 RNN / LSTM / GRU 擅长的序列建模：读入问题的每个词并更新隐藏状态，再逐词生成回答。今天的大语言模型聊天机器人（如 ChatGPT、Claude）基于更新的 Transformer 架构，思想一脉相承。

!!! tip "考点"
    定义可能以简答形式出现，背下英文原句即可：*A chatbot is a computer program or an artificial intelligence which conducts a conversation.*

### Slide 9 · 聊天机器人：从真人助教到机器人助教 { #s9 }

![L19 Slide 9](../assets/slides/L19/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Chatbot”，用对比图说明聊天机器人能做什么：

- **上半部分 “In the past,”（过去）**：左边是一位**真人助教**的照片（推测是老师本人），通过红色双向箭头 “email or whatsapp” 与右边的火柴人 **student** 交流。
- **下半部分（最近）**：左边换成了一个**绿色机器人**，同样通过 “email or whatsapp” 与 student 交流。（抽取的文字里有 “Recently,” 字样，但在图中被大对话框挡住了。）
- 机器人的大对话框写着：
    - “I am the robot teaching assistant.”（我是机器人助教。）
    - “I do not need to be ‘visible’ to students.”（我不需要让学生“看见”。）
    - “In Georgia Tech, I am very successful. No students know that I am a robot. Students like me a lot compared with other ‘human’ teaching assistant.”（在佐治亚理工学院我非常成功，没有学生知道我是机器人，学生们比起其他“人类”助教更喜欢我。）

**背景（补充）**：这说的是 2016 年佐治亚理工学院一门在线 AI 课程里的机器人助教 “Jill Watson”。它在课程论坛上回答学生的常见问题（作业截止日期、格式要求等），整个学期大多数学生都没察觉它是机器人。

**为什么能做到**：学生的问题大量重复，历年问答记录就是训练数据。机器人学到“什么问题对应什么回答”，就能 24 小时即时回复。通过文字（email / WhatsApp）交流时，学生看不到对方，所以机器人“不需要被看见”。这就是本页想说明的：**数据挖掘 + 深度学习让机器能替代一部分重复性的人类沟通工作。**

### Slide 10 · 看图说话 (Picture Description)（过渡页） { #s10 }

![L19 Slide 10](../assets/slides/L19/s010.jpg){ .slide loading=lazy }

过渡页：标题 “Other Hot Topics”，只有一个要点 **Picture Description（看图说话 / 图像描述）**，具体内容在下一页。

### Slide 11 · 看图说话：人类 vs 机器人 { #s11 }

![L19 Slide 11](../assets/slides/L19/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Picture Description”，同样是“过去 vs 最近”的对比：

- **In the past（过去）**：一张越野摩托车照片（一位骑手在尘土飞扬的土路上骑摩托，背景还有另一位骑手），旁边的火柴人 **Human** 说出描述：“A person riding a motor cycle on a dirt road.”（一个人在土路上骑摩托车。）
- **Recently（最近）**：同一张照片交给绿色的 **Robot**，它说出**完全相同**的句子：“A person riding a motor cycle on a dirt road.”

**要点**：给一张图片，自动生成一句描述它的自然语言。这个任务叫 **image captioning（图像描述生成）**。机器生成的句子已经和人写的一样好。

**它是怎么做的（补充）**：典型做法是“编码器–解码器”：

```text
图片 ──> 卷积神经网络 (CNN，提取图像特征向量)
                 │
                 ▼  作为初始隐藏状态
        RNN / LSTM 逐词生成：
        "A" → "person" → "riding" → "a" → "motor cycle" → ... → "road" → <结束>
```

后半段正是 [L11](L11-rnn.md) 的 RNN：每一步根据隐藏状态和上一个词输出下一个词，直到生成结束符。这句示例很可能来自 Google 2015 年的 “Show and Tell” 图像描述论文（推测）。

!!! info "直观理解"
    第 9 页和第 11 页结构相同：同一件事，“过去要人来做”，“现在机器也能做，而且做得和人一样好”。老师想说明，深度学习已经能处理对话、图像这类过去被认为只有人能做的任务，这是数据挖掘的热门前沿。

## 课程收尾 (Final Issues) { #sec-1-final-issues }

### Slide 12 · 收尾：作业与 project { #s12 }

![L19 Slide 12](../assets/slides/L19/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Final Issues”：

- **3 Assignments（3 份作业）** → 子问题 “Enough?”（够不够？）→ 对话框：“With a lot of in-class exercises.”（再加上大量的课堂练习。）
- **1 Project（1 个项目）** → 子问题 “Difficult?”（难不难？）→ 对话框：“Depends on you!”（取决于你自己！）

**对复习的意义**：老师明确说，作业之外还有**大量课堂练习**作为训练。所以期末复习的题源应当是：3 份作业 + 课堂练习 + 历年 Final。本站在各章讲义里对应的知识点后面嵌入了这些题目。评分规则（作业 30%、project 30%、Final 40%）见 [L01](L01-overview.md)。

### Slide 13 · 收尾：课堂参与 { #s13 }

![L19 Slide 13](../assets/slides/L19/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：“Final Issues” 的第二项 **In-class Participation（课堂参与）** → “Enough?”（够不够？）→ 对话框：“Please continue!”（请继续保持！）

课堂上答对问题可以得到 coupon（规则见 [L01](L01-overview.md)），老师鼓励大家一直参与到最后。

### Slide 14 · 最后一件事：好好复习 { #s14 }

![L19 Slide 14](../assets/slides/L19/s014.jpg){ .slide loading=lazy }

标题 “One final issue”（最后一件事），唯一要点：“Work hard for your exam! ☺”（为考试努力吧！）

全课结束。接下来请按 [本章知识点速查](#summary) 和各章的速查表系统复习，并把历年 Final 逐题做一遍。

## 本章知识点速查 { #summary }

**本章地图（第 2–11 页的每个前沿问题 → 课程章节）**

| 页 | 方向 | 课件上的问题 | 对应章节 / 关键词 |
|---|---|---|---|
| [2](#s2) | Association | How to represent frequent itemsets? (maximal / regular itemsets) | [L02](L02-association-rules.md)、[L03](L03-fp-tree.md)；Property 1；极大 / 闭频繁项集 |
| [2](#s2) | Clustering | How to perform subspace clustering? (find interesting subspaces) | [L07](L07-subspace-clustering.md)；dense unit、entropy $\le\omega$、向下封闭 |
| [3](#s3) | Classification | How to train a group of classifiers (ensemble)? (multi-task learning) | [L08](L08-classification.md)–[L11](L11-rnn.md)；多数投票；共享隐藏层 |
| [3](#s3) | Data Warehouse | Data warehouse over other data types (graph data)? | [L12](L12-data-warehouse.md)；data cube、视图格、图汇总 |
| [4](#s4) | Data Streams | New data mining tasks over data streams? | [L13](L13-data-stream.md)、[L14](L14-other-data-stream.md)；滑动窗口 skyline |
| [4](#s4) | Web DB | Name ambiguation（同名消歧） | [L15](L15-web-databases.md)、[L04](L04-clustering.md)；“Wei WANG” |
| [5](#s5) | Decision-Making | Pattern-based mining: skyline, periodic patterns | 历年 Final 必考 skyline（补充讲解） |
| [6](#s6) | Social Network / Privacy | How people are connected? / How to protect privacy? | [L16](L16-graph-advanced.md)、[L17](L17-gnn.md)；去名不够、泛化、k-anonymity |
| [7](#s7) | Graph Data / Deep Learning | Analyze graphs meaningfully? / DL applications? | [L10](L10-neural-network.md)、[L11](L11-rnn.md)、[L16](L16-graph-advanced.md)、[L17](L17-gnn.md) |
| [8](#s8)–[9](#s9) | Chatbot | A program / AI which conducts a conversation | RNN 序列建模；Georgia Tech 机器人助教 |
| [10](#s10)–[11](#s11) | Picture Description | 图片 → 一句描述 | CNN + RNN（image captioning） |

**公式与定义表**

| 概念 | 定义 / 公式 | 本章例子 |
|---|---|---|
| 极大频繁项集 | 频繁，且所有真超集都不频繁 | L02 数据阈值 3：{A, D}, {B, C}, {B, E} |
| 闭频繁项集（补充） | 频繁，且所有真超集的 support 都**严格小于**自己 | 阈值 3：{B}, {A, D}, {B, C}, {B, E} |
| 三者关系 | $\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$ | $3\le4\le8$；阈值 2 时 $2\le6\le19$ |
| 子空间个数 | $d$ 维有 $2^d-1$ 个非空子空间 | $d=10$：1023 |
| 多数投票 | 得票最多的类别为最终预测 | C1–C5：Yes, No, No, Yes, Yes → **Yes** |
| 独立分类器的集成错误率（补充） | $\sum_{k>m/2}\binom{m}{k}e^k(1-e)^{m-k}$ | $m=5$，$e=0.3$ → 0.16308 |
| 支配（越小越好） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ | h3 (150, 3) $\prec$ h4 (150, 4) |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$ | 酒店：{h1, h2, h3} |
| 子空间 skyline | 投影到 $D'$ 后不被支配的点 | p1–p5：{D1, D2} → {p1, p2, p5} |
| 支配图 | 边 $p\to q$ 表示 $p\prec q$；skyline = 入度为 0 的结点 | 滑动窗口 skyline 输出 $O(\lvert S\rvert)$ |
| 名称消歧相似度（补充） | Jaccard：$\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}$ | $J(r1,r2)=\frac{1}{2}$ |

**Skyline 算法清单（补充）**

1. **两两比较**：每个点与其余所有点比较，$O(n^2d)$。
2. **排序扫描**：按各维之和（或任一严格单调的评分）升序处理，若不被当前 $S$ 中的点支配就加入 $S$；进入 $S$ 的点不会再被移出。
3. **BBS（R-tree）**：按 mindist 用最小堆处理；被 $S$ 支配的项丢弃（MBR 用左下角判断，整棵子树一起剪掉）；内部结点展开，只把不被支配的子项入堆；数据点直接加入 $S$。
4. **越大越好**：坐标取负后套用原算法；或改用最大堆并反转支配定义。

**关键英文表述**

- *A frequent itemset is maximal if none of its proper supersets is frequent.*
- *An ensemble predicts the class label voted by the majority of its classifiers.*
- *Name disambiguation partitions the records sharing the same name into groups, each corresponding to one real person.*
- *Removing names is not enough to protect privacy; quasi-identifiers (gender, zip code, occupation) can re-identify individuals, so they should be generalized.*
- *A chatbot is a computer program or an artificial intelligence which conducts a conversation.*
- *p dominates q if p is no worse than q in all dimensions and strictly better in at least one dimension; the skyline is the set of points not dominated by any other point.*

**常见陷阱**

1. 只给极大频繁项集时，丢失的是**各子集的 support**，并没有丢失“哪些项集是频繁的”。
2. 反推多数投票时，要先数清**已经确定的票**。
3. Skyline 题先看偏好方向（*smaller* 还是 *larger is more preferable*）。
4. 相同的点 / 相同的投影互不支配，都要保留；支配要求“至少一维**严格**更好”。
5. 全空间 skyline 与子空间 skyline 互不包含（两个方向都可举反例），但二者交集一定非空。
6. 某维最小值点只有在**唯一**时才一定属于 skyline。
7. 去掉姓名 ≠ 匿名；泛化会降低数据可用性（privacy–utility trade-off）。

**与其他章节的联系**

- [Slide 2](#s2) ← [L02 Slide 23](L02-association-rules.md#s23)（Property 1）、[L07 Slide 14](L07-subspace-clustering.md#s14)、[L07 Slide 47](L07-subspace-clustering.md#s47)（向下封闭性质）；
- [Slide 3](#s3) ← [L08](L08-classification.md)（决策树路径读取、[L08 Slide 56](L08-classification.md#s56) 多数投票）、[L10](L10-neural-network.md)（共享隐藏层）、[L12](L12-data-warehouse.md)（数据立方体）；
- [Slide 4](#s4) ← [L13](L13-data-stream.md)（滑动窗口）、[L15](L15-web-databases.md)（HITS 查询 “Raymond Wong” 的同名问题）、[L04](L04-clustering.md)（聚类做消歧）；
- [Slide 5](#s5) ← [L07](L07-subspace-clustering.md)（子空间思想）、[L13](L13-data-stream.md)（滑动窗口），以及历年 [2019 Final](../papers/final-2019.md)、[2020 Final](../papers/final-2020.md)、[2022 Final](../papers/final-2022.md) 的 skyline 题；
- [Slides 6–7](#s6) ← [L16](L16-graph-advanced.md)、[L17](L17-gnn.md)；
- [Slides 8–11](#s8) ← [L10](L10-neural-network.md)、[L11](L11-rnn.md)（序列生成）。
