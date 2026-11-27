# 考前速查

汇总各章末尾的「本章知识点速查」，考前快速过一遍；点击链接可跳回讲义对应页。

## L01 · 课程概览 (KDD Overview)

[→ 回到 L01 讲义](lectures/L01-overview.md)

**8 大主题一句话（中英对照）**

| # | 主题 | 中文要点 | English one-liner | 详见 |
|---|---|---|---|---|
| 1 | Association | 找经常一起出现的项集和规则 | Find all frequent itemsets (support ≥ threshold) and association rules (confidence ≥ threshold). | L02、L03 |
| 2 | Clustering | 无标签，按距离把相似点分组 | Group similar data points into clusters without class labels (unsupervised). | L04–L07 |
| 3 | Classification | 有标签训练模型，预测新记录类别 | Learn a model from labeled training data and predict the class of new records (supervised). | L08–L11 |
| 4 | Data Warehouse | 预计算汇总结果，查询快 | Store pre-computed (materialized) results for fast query response (OLAP). | L12 |
| 5 | Data Streams | 无界、一遍扫描、实时、近似 | Mine unbounded, fast-arriving data in one pass with limited memory in real time. | L13、L14 |
| 6 | Web Databases | 网页排序 | Rank webpages using the link structure (HITS, PageRank). | L15 |
| 7 | Graph Databases | 图上的预测与相似度 | Analyze graph data, e.g., predict protein interactions, protein types, potential friends. | L16、L17 |
| 8 | Vector Database | 数据→高维向量→检索 / 训练 | Store high-dimensional vectors and support (approximate) nearest neighbor search for retrieval and AI training. | L18 |

**公式表**

| 名称 | 公式 | 本章例子 |
|---|---|---|
| 支持度（计数） | $\text{sup}(X)=\lvert\{T\in D\mid X\subseteq T\}\rvert$ | $\text{sup}(\{\text{Orange}\})=3$ |
| 频繁项集条件 | $\text{sup}(X)\ge\text{threshold}$ | 阈值 2：{Apple}、{Orange}、{Apple, Orange} |
| 置信度 | $\text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}$ | Apple→Orange $=\frac{2}{2}=100\%$；Orange→Apple $=\frac{2}{3}\approx66.7\%$ |
| 一个 k-itemset 可生成的规则数（补充） | $2^k-2$ | $k=2$ 时 2 条 |
| 欧氏距离 | $d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$ | $d(\text{Raymond},\text{Louis})=\sqrt{125}\approx11.18$ |
| 余弦相似度（补充） | $\frac{\mathbf{p}\cdot\mathbf{q}}{\lVert\mathbf{p}\rVert\,\lVert\mathbf{q}\rVert}$ | $\cos(\mathbf{q},\mathbf{v}_2)\approx0.8299$ |
| 换底公式 | $\log_2 x=\frac{\ln x}{\ln 2}$ | $\log_2 3\approx1.5850$ |
| 向量库存储量 | 向量数 × 维数 × 每维字节数 | $10^9\times10^3\times4\text{ B}=4\text{ TB}$ |

**本章手算结果一览**

- 频数：Apple 2、Orange 3、Milk 1、{Apple, Orange} 2、{Orange, Milk} 1、{Apple, Milk} 0、{Apple, Orange, Milk} 0；阈值 2 下的频繁模式：{Apple}、{Orange}、{Apple, Orange}。
- 置信度：Apple → Orange = 100%；Orange → Apple = 2/3 ≈ 66.67%（课件写 67%）；Milk → Orange 虽 100% 但 support = 1 < 2，不算有趣规则。
- 距离：Raymond–Louis ≈ 11.18，Raymond–Wyman ≈ 97.08，Louis–Wyman ≈ 86.02 → Raymond、Louis 同簇（Cluster 1），Wyman 在 Cluster 2。
- 决策树：(white, high, no) → child=no → income=high → **Insurance = Yes**；L08 训练集验证各叶子百分比全部正确。
- Project 满分上限折算到总评：Survey 24%、Implementation 27%、Research 30%。

**课程规则速记**：Assignment 30% + Project 30% + Final 40%；课堂答对一题得一张 coupon，每份作业最多免一题；project 5–6 人一组，展示 ≤ 20 分钟（不含 Q&A）；期末为现场考试，**带 HKEAA 核准的计算器**。

**常见陷阱**

1. “frequency >= 2” 含等号：频数恰为 2 也是频繁的。
2. 项集频数要求交易**同时**包含全部 item；$X\cup Y$ 是“都包含”，不是“或”。
3. 置信度的分母是**前件**的 support；规则有方向，$X\Rightarrow Y$ 与 $Y\Rightarrow X$ 的置信度一般不同。
4. support 是计数还是比例要看题目（课件 L02 用计数）。
5. 分类有标签（supervised）、聚类无标签（unsupervised），这是最常考的概念区分。
6. 数据流改变的是数据条件（无界、一遍扫描、有限内存、实时），任务仍是关联 / 聚类 / 分类。
7. 数据仓库的代价是存储与维护，所以只能选择性地物化部分视图。
8. 计算时中间值多留几位小数，最后按题目要求（常为 4 位）四舍五入。

**与其他章节的联系**

- [Slide 14](lectures/L01-overview.md#s14)–[15](lectures/L01-overview.md#s15) → [L02](lectures/L02-association-rules.md)（Apriori、support/confidence 两个阈值）、[L03](lectures/L03-fp-tree.md)（FP-tree）；
- [Slide 17](lectures/L01-overview.md#s17) → [L04](lectures/L04-clustering.md)（k-means、dendrogram）、[L05](lectures/L05-other-clustering.md)、[L06](lectures/L06-outlier.md)、[L07](lectures/L07-subspace-clustering.md)；
- [Slide 19](lectures/L01-overview.md#s19) → [L08](lectures/L08-classification.md)（ID3/C4.5/CART、Bayesian、最近邻）、[L09](lectures/L09-svm.md)、[L10](lectures/L10-neural-network.md)、[L11](lectures/L11-rnn.md)，以及 [L14](lectures/L14-other-data-stream.md) 的 Hoeffding Tree；
- [Slide 21](lectures/L01-overview.md#s21) → [L12](lectures/L12-data-warehouse.md)（视图格、贪心选择物化视图）；
- [Slide 23](lectures/L01-overview.md#s23)–[24](lectures/L01-overview.md#s24) → [L13](lectures/L13-data-stream.md)（Lossy Counting、Sticky Sampling、Space-Saving）、[L14](lectures/L14-other-data-stream.md)；
- [Slide 26](lectures/L01-overview.md#s26)–[27](lectures/L01-overview.md#s27) → [L15](lectures/L15-web-databases.md)（HITS、PageRank）；
- [Slide 29](lectures/L01-overview.md#s29) → [L16](lectures/L16-graph-advanced.md)、[L17](lectures/L17-gnn.md)；
- [Slides 31–33](lectures/L01-overview.md#s31) → [L18](lectures/L18-vector-db.md)（最近邻检索、向量量化 / 乘积量化）；
- 课程最后的 [L19](lectures/L19-advanced-topics.md) 按同样的主题顺序列出各方向的前沿问题（如 skyline、同名消歧）。

## L02 · 关联规则挖掘 (Association Rule Mining)

[→ 回到 L02 讲义](lectures/L02-association-rules.md)

**核心定义（中英对照）**

| 术语 | 定义（考场英文表述） |
|---|---|
| 项 item | A single product / object, e.g., A, B, C. |
| 交易 transaction | The set of items bought together in one purchase. |
| 项集 itemset / k-itemset | A set of items; a k-itemset contains exactly k items. |
| 支持度 support | The number of transactions containing the itemset (all of its items). |
| 大项集 / 频繁项集 large / frequent itemset | An itemset whose support ≥ a given threshold (minsup). |
| 关联规则 association rule | $X\Rightarrow Y$ with $X$, $Y$ non-empty disjoint itemsets. |
| 置信度 confidence | $\text{sup}(X\cup Y)/\text{sup}(X)$, an estimate of $P(Y\mid X)$. |
| 有趣规则 interesting rule | A rule with support ≥ minsup **and** confidence ≥ minconf. |
| $C_k$ / $L_k$ | Candidate k-itemsets / large k-itemsets. |

**公式表**

| 量 | 公式 |
|---|---|
| 项集支持度 | $\text{sup}(X)=\left\lvert\{t\in D\mid X\subseteq t\}\right\rvert$ |
| 相对支持度 | $\text{sup}(X)/N$（$N$ 为交易总数） |
| 规则支持度 | $\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$ |
| 规则置信度 | $\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$ |
| 反单调性 | $T\subseteq S\Rightarrow\text{sup}(T)\ge\text{sup}(S)$ |
| $m$ 个项的非空项集数 | $2^m-1$；其中 k-项集有 $\binom{m}{k}$ 个 |
| 一个 k-项集可生成的规则数 | $2^k-2$ |

**本讲例题关键数字**（数据 t1 = AD，t2 = ABDE，t3 = BC，t4 = ABCDE，t5 = BCE，minsup = 3）

| 对象 | 数值 |
|---|---|
| 单项支持度 | A 3，B 4，C 3，D 3，E 3 |
| 2-项集支持度 | AB 2，AC 1，**AD 3**，AE 2，**BC 3**，BD 2，**BE 3**，CD 1，CE 2，DE 2 |
| 其他 | {A, B, C} 1，{B, C, D} 1，{B, C, E} 2，{A, B, C, E} 1，{B, C, D, E} 1 |
| $\{B,C\}\Rightarrow\{E\}$ | sup 2，conf 2/3 ≈ 66.7%，不 interesting（sup < 3） |
| $\{B\}\Rightarrow\{C\}$ | sup 3，conf 3/4 = 75%，interesting |
| Apriori 结果 | $L_1$ = {A, B, C, D, E}，$L_2$ = {AD, BC, BE}，$C_3$：Join 得 {BCE}，Prune 后为空 |

**两条性质**

- **Property 1**：If an itemset S is large, then any proper subset of S must be large.（证明：包含 S 的交易必包含其子集，$\text{sup}(T)\ge\text{sup}(S)$。）
- **Property 2**：If an itemset S is NOT large, then any proper superset of S must NOT be large.（Property 1 的逆否命题。）

**Apriori 算法步骤清单**

1. 扫描数据库一次，统计每个单项，得 $L_1$。
2. 对 $k=2,3,\ldots$ 循环，直到 $L_{k-1}$ 或 $C_k$ 为空：
    1. **Join**：$L_{k-1}$ 自连接，前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$，得 $C_k$；
    2. **Prune**：删除任何有 (k−1)-子集不在 $L_{k-1}$ 中的候选（依据 Property 2，不扫库）；
    3. **Count**：扫描数据库一次，统计 $C_k$ 中每个候选的支持度，去掉低于阈值的，剩下的就是 $L_k$。
3. 所有大项集 = $L_1\cup L_2\cup\cdots$；再对每个大项集 $I$ 枚举非空真子集 $X$，输出 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 的规则 $X\Rightarrow I\setminus X$（无需扫库）。

**NP-hardness 证明要点**

- 判定问题 Finding Large J-itemsets：Is there an f-frequent itemset of size J?
- 归约起点：Balanced Complete Bipartite Subgraph（已知 NP-complete）。
- 构造：一侧顶点 → 交易，另一侧顶点 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$。
- 等价：存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集，因此 Finding Large K-itemsets 是 NP-hard（且属于 NP，故 NP-complete）。
- 通用三步：找已知 NP-complete 问题 → 多项式时间转换**到**目标问题 → 证明答案双向等价。

**常见陷阱**

- 支持度阈值"≥"含等号；百分比阈值要先乘以交易总数换算成计数。
- $\text{sup}(X\cup Y)$ 是"同时包含 X 和 Y 的交易数"，不是"包含 X 或 Y"。
- 置信度分母是前件的支持度 $\text{sup}(X)$；置信度不对称，支持度对称。
- 高置信度但支持度不够的规则**不是** interesting rule。
- 两条性质都不能反过来用；"子集全 large"只说明是候选，还必须计数。
- Join 只拼"前 k−2 项相同"的对，不是任意两个并起来有 k 项的对；k = 2 时 Prune 不删任何东西。
- NP-hard 归约方向：已知难题 → 目标问题。

**与其他章节的联系**

- [L03 FP-tree](lectures/L03-fp-tree.md#s3)：指出 Apriori 的两大缺点（候选太多、反复扫库），用 FP-tree + FP-growth 避免候选生成。
- [L07 子空间聚类](lectures/L07-subspace-clustering.md)：用同样的"逐层 + Join/Prune"思路，在网格单元 / 子空间上找稠密单元。
- [L13 数据流](lectures/L13-data-stream.md)：在滑动窗口中挖掘频繁项集。
- [L19 高级专题](lectures/L19-advanced-topics.md)：频繁项集的精简表示（如极大频繁项集）。

## L03 · FP-树 (FP-Tree)

[→ 回到 L03 讲义](lectures/L03-fp-tree.md)

**一、公式与数值速查**

| 量 | 公式 / 规则 | 本章例子 |
|---|---|---|
| 支持度 | $\text{sup}(X)=\lvert\{t\in D\mid X\subseteq t\}\rvert$ | sup({a, g}) = 3 |
| 频繁 | $\text{sup}(X)\ge$ 阈值 | 阈值 3 |
| 项的支持度（从树上读） | x 的 node-link 链上所有结点计数之和 | b：3 + 1 = 4 |
| 条件模式基中 y 的频率 | = sup({x, y}) | g 的表中 a = 3 = sup({a, g}) |
| 前缀路径的计数 | 一律等于该 x 结点的计数 | d:2 → (a:2, b:2, d:2) |
| 单路径组合的个数 | $2^k-1$ | k = 2 → 3 |
| 单路径组合的支持度 | 所选结点计数的最小值 | min(3, 2) = 2 |
| 扫描次数 | 2 次 | 第 1 次数频率，第 2 次建树 |
| 插入一条事务的代价 | $\lvert t'\rvert$（频繁项个数） | TID 100：6 |
| 树的大小上界 | $\#\text{nodes}\le\sum_t\lvert t'\rvert$ | 14 ≤ 20 |
| 树的高度上界 | $\text{height}\le\max_t\lvert t'\rvert$ | 6 ≤ 6 |
| 压缩 | 结点数 ≤ 频繁项出现次数 ≤ 原项总数 | 14 ≤ 20 ≤ 25 |

**二、算法步骤清单（考试照此作答）**

1. **Step 1（第 1 次扫描）**：数每个项的频率 → 删掉频率 < 阈值的项 → 剩余项按频率降序、并列按字母序排序 → 写出每条事务的 ordered frequent items。
2. **Step 2（第 2 次扫描）**：从空 root 开始逐条插入；共享前缀则计数 +1，否则新建 x:1；画头表 (Item / Head of node-link)，用 node-link 串起同名结点。
3. **Step 3（从头表最下面往上，对每个项 x）**：
    1. 沿 node-link 找到所有 x 结点；
    2. 取每个结点的前缀路径，计数改成该 x 结点的计数，写成 (…, x:c)；
    3. 数频率（x 自己的频率 = sup({x})）；
    4. 删掉频率 < 阈值的项，剩下的按条件频率降序（并列按字母序）重排；
    5. 去掉 x，插入新树得到条件 FP-tree（可能为空），标注 "Cond. FP-tree on x" 和 sup({x})。
4. **Step 4**：处理 x 时先输出 {x}；条件树为单路径时，输出所有非空组合 ∪ {x}（支持度取最小计数）；条件树有分叉时，以 {x} 为后缀递归调用 FP-growth；条件树为空则停止。最后汇总列出全部频繁项集及支持度。

**三、本章例子的最终答案**（阈值 3）：{a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3，{a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3，共 10 个；没有频繁 3-项集。

**四、关键英文定义**

- **FP-tree (Frequent Pattern Tree)**: *A prefix tree that stores the sorted frequent items of every transaction as a path from the root; each node stores an item and a count (the number of transactions sharing that prefix), and nodes with the same item are linked by node-links.*
- **Header table**: *A table listing all frequent items in descending order of frequency, each with a pointer (head of node-link) to the first node of that item in the tree.*
- **Node-link**: *A pointer from a node to the next node in the tree carrying the same item.*
- **Conditional pattern base of x**: *The set of prefix paths of x in the FP-tree, with the count of each path equal to the count of the corresponding x node (in this course, infrequent items are then removed).*
- **Conditional FP-tree of x**: *The FP-tree constructed from the conditional pattern base of x after removing items whose frequencies are below the threshold.*
- **FP-growth**: *A divide-and-conquer, pattern-growth algorithm that mines frequent itemsets from the FP-tree by recursively constructing conditional FP-trees, without candidate generation.*

**五、Apriori 与 FP-growth 对比**

| 方面 | Apriori（L02） | FP-growth（L03） |
|---|---|---|
| 扫描数据库次数 | 每层 1 次，最长频繁项集长度为 k 时约 k 或 k+1 次 | 2 次 |
| 候选项集 | 需要（Join + Prune + Counting） | 不需要 |
| 数据结构 | 候选集 + 原数据库 | FP-tree + 头表 |
| 搜索方式 | 逐层、广度优先 | 分而治之、递归、深度优先 |
| 主要代价 | 候选太多、反复扫库 | 建树与递归构造条件树（补充：树需能放入内存） |
| 结果 | 相同的全部频繁项集 | 相同的全部频繁项集 |

**六、常见陷阱**

1. 排序必须**先按频率降序**，并列才按字母序（本例与字母序巧合相同，2022 Final 就不同）。
2. 删除不频繁项要在排序、插入**之前**做。
3. 只有从根开始完全相同的前缀才能共享；不同分支上的同名项是不同结点。
4. 共享前缀时沿途**每个**结点计数都要 +1。
5. 前缀路径的计数 = 该 x 结点的计数（d:2 → a:2, b:2），绝不能照抄 a:4、b:3。
6. 前缀路径只向上取；排在 x 后面的项在 x 的频率表里必为 0。
7. 项的支持度 = node-link 上所有结点计数之和。
8. 条件模式基要按**条件频率**重新排序（课件 (b:3, a:3)、2020 Final 的 g, f, a, d 顺序）。
9. 条件树为空时 {x} 本身仍要输出；{y, x} 的支持度取条件树中 y 结点的计数。
10. 单路径组合要列出**全部非空组合**，支持度取最小计数。
11. 建树是 **two scans**，不要被 Slide 4 的 "once" 误导。

**七、与其他章节 / 作业的联系**

- **L02 关联规则**：同一个问题的另一种解法；删除不频繁项的依据就是 L02 的 Property 2（[L02 Slide 25](lectures/L02-association-rules.md#s25)）；用 FP-growth 求出频繁项集后，生成关联规则 (X ⇒ Y，看置信度) 的方法与 L02 相同。
- **作业与考试**：2026 HW1 和历年 HW 都考"改造 FP-growth"（求闭项集 / Top-K），要求理解伪代码中"何时输出模式、何时递归"；2020 Final 考"从条件 FP-tree 反推原 FP-tree"，需要熟悉"项的支持度 = node-link 计数和"、"条件树中根的孩子计数之和 ≤ 条件项集的支持度"等性质。后者的差值来自过滤后变空的前缀路径：本章 b 的条件树 root → a:3，而 sup({b}) = 4，因为 (b:1) 去掉 b 后为空；2020 题中则恰好相等，9 + 4 = 13。

## L04 · 聚类 (Clustering)

[→ 回到 L04 讲义](lectures/L04-clustering.md)

#### 本章结构一览

```text
Clustering（L04）
├── K-means Clustering
│   ├── Original k-means            Slides 6–10
│   ├── Sequential k-means          Slides 12–13
│   └── Forgetful sequential k-means Slides 15–18
└── Hierarchical Clustering（结果画成 dendrogram）
    ├── Agglomerative（自底向上合并）  Slides 20–45
    │   └── 簇间距离：single / complete / group average / centroid / median
    └── Divisive（自顶向下分裂）       Slides 46–67
        ├── Polythetic（基于全部属性的距离，Δ = D(i,B) − D(i,A)）
        └── Monothetic（基于单个二值属性，χ² 选属性）
```

#### 公式表

| 内容 | 公式 |
|---|---|
| k-means 分配规则 | x 归入使 $\lVert\mathbf{x}-\mathbf{m}_i\rVert$ 最小的簇 i |
| k-means 均值更新 | $\mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}$ |
| Sequential k-means | $n_i\leftarrow n_i+1$，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ |
| Forgetful sequential k-means | $\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\mathbf{x}$，$0<a<1$ |
| Forgetful 展开式 | $\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single linkage | $d(A,B)=\min_{i\in A,j\in B}d_{ij}$ |
| Complete linkage | $d(A,B)=\max_{i\in A,j\in B}d_{ij}$ |
| Group average | $d(A,B)=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid | $d(A,B)=\lVert\mathbf{a}-\mathbf{b}\rVert$；合并后中心 $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ |
| Median | 距离同 centroid；合并后中心 $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Polythetic | $\Delta_i=D(i,B)-D(i,A)$，最大且 > 0 的移入 A |
| Monothetic χ² | $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |

#### 算法步骤清单

**Original k-means**（[Slide 7](lectures/L04-clustering.md#s7)）：

1. 猜初始均值 $\mathbf{m}_1,\dots,\mathbf{m}_k$（常用：随机选 k 个样本，[Slide 9](lectures/L04-clustering.md#s9)）。
2. 重复直到所有均值不再变化：把每个点分给最近的均值所在的簇；对每个簇 i，用簇内所有点的平均替换 $\mathbf{m}_i$。

**Sequential k-means**（[Slide 13](lectures/L04-clustering.md#s13)）：初始均值 + 计数 $n_1,\dots,n_k$ 置 0；每来一个样本 x，找最近的 $\mathbf{m}_i$，$n_i$ 加 1，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$。它等于“到目前为止分到该簇的样本的平均值”（第一个样本到来时 $n_i=1$，初始猜测被完全替换）。

**Forgetful sequential k-means**（[Slide 15](lectures/L04-clustering.md#s15)–[Slide 18](lectures/L04-clustering.md#s18)）：把 $1/n_i$ 换成常数 a；第 k 个样本的权重 $a(1-a)^{n-k}$ 随“年龄” n − k 指数衰减，所有权重之和 $(1-a)^n+a\sum_{k=1}^{n}(1-a)^{n-k}=1$；初始值 $\mathbf{m}_0$ 最终被遗忘，适合簇中心随时间漂移 (drift) 的情况。

**Agglomerative**：每点一簇 → 重复“找距离矩阵最小值 → 合并这两簇 → 按所选 linkage 更新新簇那一行” → 直到只剩一簇；每次合并的距离就是树状图上的高度。

**Polythetic divisive**：选 $D(i,*)$ 最大的对象作为 A 的第一个成员 → 每轮对 B 中各对象算 $\Delta_i=D(i,B)-D(i,A)$，把 Δ 最大且为正的移入 A → 全部 Δ ≤ 0 时停止 → 对两个子组递归。

**Monothetic divisive**：对每对属性算 2×2 列联表和 χ² → 每个属性把它参与的 χ² 相加 → 选总和最大的属性 → 按该属性取 1 / 取 0 分成两组 → 对子组递归。

#### 本章例子结果速查

| 例子 | 结果 |
|---|---|
| 5 点矩阵 · single linkage（Slides 24–30） | 合并高度 2.0、3.0、4.0、5.0：(12)、(45)、(3 45)、全部 |
| 5 点矩阵 · complete linkage（Slides 33–39） | 合并高度 2.0、3.0、5.0、10.0（树形与 single 相同） |
| 5 点矩阵 · group average（本站补充） | 合并高度 2.0、3.0、4.5、7.83 |
| 7 对象 · polythetic（Slides 49–60） | A 依次加入 1 → 3 → 2，第一次分裂 {1,2,3} 与 {4,5,6,7} |
| 5 记录 · monothetic（Slides 62–67） | χ²：AB 1.875，AC 2.22，BC 0.83；A 4.09 最大 → {2,3,4} 与 {1,5} |

#### 关键英文定义（考场可直接用）

- **Clustering**: grouping data objects so that objects in the same cluster are similar and objects in different clusters are dissimilar（课件：Problem: to find all clusters）。用途：clustering for utility（summarization, compression）与 clustering for understanding（biology, psychology and medicine, business, network, software）。
- **k-means**: *"x is in cluster i if the distance from x to $m_i$ is the minimum of all the k distances."*
- **Disadvantages of k-means**: *"In a bad initial guess, there may be no points assigned to the cluster with the initial mean $m_i$; the value of k is not user-friendly because we do not know the number of clusters in advance."* 结果依赖初始值，可能得到次优划分 (suboptimal partition)，标准对策是 *"try a number of different starting points"*。
- **Hierarchical clustering**: *"The partition of data is not done at a single step. Agglomerative methods successively fuse the data into groups; divisive methods separate the data successively into finer groups."*
- **Dendrogram**: *"a two-dimensional diagram that represents the hierarchic grouping; the merge position on the distance axis shows the distance at which two clusters are combined."*
- **Single / Complete / Group average / Centroid / Median linkage**：分别是 closest pair（nearest neighbor technique）/ most distant members / average over all cross-cluster pairs / distance between mean vectors / mid-point of the two original centres used as the new centre。
- **Polythetic vs Monothetic**: *"Polythetic divides the data based on the values of all attributes; monothetic divides the data on the basis of the possession of a single specified attribute (usually binary)."*

#### 常见陷阱

1. Complete linkage 用 max **计算距离**，但每步仍然**合并距离最小**的两簇。
2. Group average 合并后更新要**按簇大小加权**（或回原矩阵求所有点对平均），不能把两个旧距离简单平均。
3. Centroid 新中心 = 加权平均（所有点的平均）；Median 新中心 = 两旧中心的**中点**；二者在两个单点合并时相同。Centroid / median 需要坐标，且可能出现树状图倒挂。
4. 画树状图一定要在距离轴上标出合并高度（*"specify the distance metric in the dendrogram"*）。
5. Polythetic：$D(i,*)$ 除以 n − 1；$D(i,B)$ 不含 i 自己；每轮只移一个 Δ 最大且 > 0 的对象，然后全部重算。
6. Monothetic：列联表中 a = 都为 1，d = 都为 0；分子 $(ad-bc)^2$ 别忘乘 N；按“属性的 χ² 之和”而不是单个 χ² 选属性；平局按题目给的顺序。
7. Sequential k-means 中 $n_i$ 先加 1 再更新；forgetful 版本用常数 a，越新的样本权重越大。
8. 课件个别数字有舍入：Slide 55 的 13.2（精确 13.25）、Slide 56 的 −12.3（精确 −12.25）、Slide 60 的 −13.6（精确 −13.67）、Slide 66 的 4.09 / 2.70 / 3.05（精确 4.10 / 2.71 / 3.06），均不影响结论。

#### 与其他章节的联系

- [L05 其他聚类](lectures/L05-other-clustering.md#s4)：EM 算法针对 k-means / dendrogram “每个点只能属于一个簇”的缺点，改用概率表示；还有 DBSCAN（基于密度）和 BIRCH（可扩展）。
- [L06 离群点](lectures/L06-outlier.md#s2)：离群点 (outlier) 就是不属于任何簇的点；complete linkage 对离群点敏感也与此相关。
- [L07 子空间聚类](lectures/L07-subspace-clustering.md#s2)：本章的聚类都在全部属性（full space）上算距离；子空间聚类只在部分属性上找簇（与 monothetic “只看一个属性”的思路可以对照理解）。
- [L13 数据流](lectures/L13-data-stream.md#s2) / [L14 其他数据流模型](lectures/L14-other-data-stream.md#s3)：sequential / forgetful k-means 是“边到边算、不存全部数据”的增量式聚类，与数据流聚类（如 BIRCH 的 incremental、scalable 特性）思想一致；forgetful 版本的“旧数据权重指数衰减”也是数据流里处理概念漂移的常见手法。

## L05 · 其他聚类方法 (Other Clustering Techniques)

[→ 回到 L05 讲义](lectures/L05-other-clustering.md)

**三种方法一览**

| | EM | DBSCAN | BIRCH |
|---|---|---|---|
| 类别 | Model-based | Density-based | Scalable |
| 解决的问题 | 硬分配 → 概率（软）分配 | 只能找球形簇 → 任意形状 + 噪声 | 不能更新、不可扩展 → 增量 + 可扩展 |
| 需要的参数 | 簇数 $k$、初始 $\mu_i,\sigma_i$ | $\varepsilon$、MinPts | 直径阈值 $T$ |
| 输出 | 每点对每簇的概率；各簇 $\mu_i$（$\sigma_i$） | 簇 + 噪声点 | 簇列表 L，每簇一个 CF |
| 关键计算 | E 步、M 步 | $N(p)$、点分类、四原则 | CF 更新、由 CF 求 R/D |

**公式表**

| 名称 | 公式 |
|---|---|
| 一维高斯密度 | $p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ |
| E 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$ |
| M 步 | $\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| ε-邻域 | $N(p)=\{q:\operatorname{dist}(p,q)\le\varepsilon\}$（含 $p$ 自己） |
| 核心点 | $\lvert N(p)\rvert\ge\text{MinPts}$ |
| 均值 | $\mu=\frac{\sum x_i}{n}=\frac{LS}{n}$ |
| 半径 | $R=\sqrt{\frac{\sum(x_i-\mu)^2}{n}}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}$ |
| 直径 | $D=\sqrt{\frac{\sum_i\sum_j(x_i-x_j)^2}{n(n-1)}}=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$ |
| CF | $\langle n,\ LS=\sum x_i,\ SS=\sum x_i^2\rangle$ |
| CF 更新 | $\langle n+1,\ LS+x,\ SS+x^2\rangle$，O(1) |
| R 与 D 的关系 | $D^2=\frac{2n}{n-1}R^2$ |
| Final 2020 Q5(c) | $P=\frac{2}{n-1},\ Q=0,\ R=0,\ S=-\frac{2}{n(n-1)}$ |

**算法步骤清单**

- **EM**：① 初始化所有 $\mu_i,\sigma_i$ → ② E 步：每点对每簇算 $p(x\in C_i)$（各簇密度按比例归一化）→ ③ M 步：每簇用概率加权平均更新 $\mu_i$ → 重复 ②③ 直到参数收敛。
- **DBSCAN**：① 每点做半径 ε 的范围查询得 $N(p)$ → ② $\lvert N(p)\rvert\ge$ MinPts 的为核心点 → ③ 互在 ε 内的核心点合并成同一簇（传递）→ ④ 非核心点若 $N(p)$ 含核心点则为边界点，任意归入其中一个核心点的簇 → ⑤ 其余为噪声，不属于任何簇。
- **BIRCH（课程版）**：$L\leftarrow\{\}$；新点 $x$：L 空则新建簇；否则插入最近簇 $C$，O(1) 更新 CF，O(1) 求 D；若 $D>T$，把 $C$ 拆成 $C_1,C_2$ 替换之。

**关键英文定义 / 答法**

- *EM: each point belongs to different clusters with different probabilities, computed from probability densities (e.g., Gaussian).*
- *ε-neighborhood N(p): the set of points q (including p itself) such that the distance between p and q is within ε.*
- *Core point: $\lvert N(p)\rvert\ge$ MinPts. Border point: not a core point but N(p) contains at least one core point. Noise point: neither core nor border.*
- *BIRCH: Balanced Iterative Reducing and Clustering using Hierarchies; incremental and scalable; stores CF = ⟨n, LS, SS⟩; CF update is O(1); R and D derivable from CF in O(1); computing D directly is O(n²).*

**常见陷阱**

1. $N(p)$ 包含 $p$ 自己；"within ε" 取 $\le$。
2. 边界点不能把两个簇连起来；只有核心点之间传递。噪声点不属于任何簇，也不单独成簇。
3. EM 的 E 步分母对**簇**求和、M 步分母对**点**求和；$\sigma$ 不同时高斯系数不能约掉；密度值可以大于 1。
4. $SS=\sum x_i^2\neq LS^2$；$\sum_i\sum_j x_i^2=n\cdot SS$；$\sum_i\sum_j x_ix_j=LS^2$。
5. D 的分母 $n(n-1)$ 对应有序点对；单点簇 D 无定义（取 0）。
6. 多维时 LS、SS 逐维计算（老师写法），R²、D² 各维结果相加。
7. 课件 "Standard derivation" 是 "standard deviation" 的笔误；"K-mean" 即 K-means。

**与其他章节的联系**

- [L04 聚类](lectures/L04-clustering.md#intro)：K-means（硬分配、球形簇）与 dendrogram 是本章三种方法的对照对象。
- [L06 离群点](lectures/L06-outlier.md#intro)：其基于密度的模型同样使用 ε-邻域 $N(p)$；DBSCAN 的噪声点与"离群点"思想相通。
- [L07 子空间聚类](lectures/L07-subspace-clustering.md#intro)：基于密度的子空间聚类延续了"高密度区域 = 簇"的思路。
- [L13 数据流](lectures/L13-data-stream.md#intro)：BIRCH 的"增量、常数大小摘要、O(1) 更新"正是数据流算法的核心要求。

## L06 · 离群点检测 (Outlier)

[→ 回到 L06 讲义](lectures/L06-outlier.md)

**三种模型对比**

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小（落在尾部）的值为离群点，如 $x>10000$ 或 $x<5$ | 分布类型、阈值 | 补充：有概率解释 | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$ | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点（Slide 13 的 $b$） |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)$ 很大（$\gg 1$） | $k$ | 能找到一些局部离群点 | 补充：计算量较大、要选 $k$ |

**公式表（课件定义）**

| 名称 | 公式 | 备注 |
|---|---|---|
| ε-邻域（距离模型） | $N(p)=\lbrace q\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace$ | **含** $p$ 自己 |
| 距离模型离群条件 | $\lvert N(p)\rvert\le N_o$ | 小于**等于** |
| 第 k 近邻距离 | $\varepsilon_k(p)=\operatorname{dist}(p,\ \text{第 k 近邻})$ | 在 $p$ 以外的点中排序 |
| k 近邻邻域 | $N_k(p)=\lbrace q\neq p\mid \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace$ | **不含** $p$；有并列时大小可 $>k$ |
| 可达距离 | $\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$ | 用 $p$ 的 $\varepsilon_k$；不对称 |
| 平均可达距离 | $=\varepsilon_k(p)$ | 因为邻居都在圆内，max 都取到 $\varepsilon_k(p)$ |
| 局部可达密度 | $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ | 半径越小越密 |
| 局部离群因子 | $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$ | $\approx 1$ 正常，$\gg 1$ 离群 |

**LOF 手算步骤清单**

1. 对每个点 $p$，算出到其他所有点的距离并排序。
2. 记下第 $k$ 个距离 $\varepsilon_k(p)$，写出 $N_k(p)$（所有距离 $\le\varepsilon_k(p)$ 的点，不含 $p$，注意并列）。
3. 算 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（若题目要求 reach_dist，逐个写 $\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
4. 对要判断的点 $p$，把每个邻居 $o\in N_k(p)$ 的 $\operatorname{lrd}_k(o)/\operatorname{lrd}_k(p)$ 相加，再除以 $k$。
5. LOF 明显大于 1 的点（或 LOF 最大的若干点）就是离群点。

**关键英文定义（考场直接用）**

- *Statistical model: assume the data follows a particular distribution (e.g., normal); an observation is an outlier if the probability of such an extreme value is very small. Disadvantage: it assumes a particular distribution.*
- *Distance-based model: the ε-neighborhood N(p) is the set of points q (including p) with dist(p, q) ≤ ε; p is an outlier if |N(p)| ≤ N_o. Advantage: it does not assume any distribution.*
- *Density-based model: N_k(p) is the ε-neighborhood of p excluding p, where ε is the distance between p and its k-th nearest neighbor; Reach_dist_k(p, o) = max{dist(p, o), ε}; lrd_k(p) = 1/ε; LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k. Advantage: it can find some local outliers.*

**常见陷阱**

1. 距离模型的 $N(p)$ **含**自己，密度模型的 $N_k(p)$ **不含**自己。
2. 距离模型条件是 $\le N_o$，不是 $<N_o$。
3. 有并列时 $\lvert N_k(p)\rvert$ 可能大于 $k$，但课件 LOF 公式的分母仍是 $k$。
4. 课件的 reach_dist 用的是 $p$ 的第 k 近邻距离，所以 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$；原论文 / Han 教材用 $o$ 的，结论不同。按课件答，题目另给定义则按题目。
5. 可达距离不对称：$\text{reach\_dist}_k(p,o)\neq\text{reach\_dist}_k(o,p)$（一般情况下）。
6. LOF 的比值是"邻居 lrd ÷ 自己 lrd"，别倒过来。
7. 判断离群看的是"与邻居密度**相近**与否"，不是"密度高不高"（Slide 19）。
8. 统计模型中正态分布对称，课件的 5 和 10000 只是示意数字。

**与其他章节的联系**

- [L05 DBSCAN](lectures/L05-other-clustering.md#s10)：ε-邻域定义相同；距离模型离群点 ⇔ $\lvert N(p)\rvert\le N_o$ ⇔ 不是 MinPts $=N_o+1$ 的核心点；DBSCAN 的噪声点可视为离群点。
- [L04 聚类](lectures/L04-clustering.md)：聚类找"群"，离群点检测找"不属于群的点"；补充：k-means 等基于均值的方法对离群点敏感。
- 统计模型用到的正态分布、参数估计，与 L05 的 EM 算法（混合高斯模型）背景相通。
- k 近邻距离的思想在后面的分类（如 k-NN 类方法）中还会再出现（补充）。

## L07 · 子空间聚类 (Subspace Clustering)

[→ 回到 L07 讲义](lectures/L07-subspace-clustering.md)

#### 一张表看全章
| | 方法一：稠密单元 (Dense Unit-based) | 方法二：熵 (Entropy-based) | 方法三：KL 变换 (Transformation-based) |
|---|---|---|---|
| 课件页 | [11–21](lectures/L07-subspace-clustering.md#s11) | [22–52](lectures/L07-subspace-clustering.md#s22) | [53–95](lectures/L07-subspace-clustering.md#s53) |
| 子空间由什么构成 | 原始维度的子集 | 原始维度的子集 | **新**维度（原维度的线性组合） |
| "好"的标准 | 单元密度 $\ge T$ | 子空间的熵 $\le\omega$ | 保留**最小**特征值的方向 |
| 关键性质 | $k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影也稠密 | $k$ 维 good ⇒ 每个 $(k-1)$ 维投影也 good | 特征值 = 沿该方向的方差 |
| 搜索方法 | Apriori，"项" = 某一维的某个**区间** | Apriori，"项" = 一个**维度** | 协方差矩阵特征分解 |
| 怎么得到簇 | Step 2：连通相邻稠密单元 | 在选出的子空间里跑 k-means 等 | 变换后的点在保留维度上靠得近，形成簇 |

#### 公式表
| 名称 | 公式 | 页 |
|---|---|---|
| 熵 | $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$，单位 bit | [30](lectures/L07-subspace-clustering.md#s30) |
| 约定与性质 | $0\log 0=0$；$H(X)\ge 0$ | [29](lectures/L07-subspace-clustering.md#s29)、[31](lectures/L07-subspace-clustering.md#s31) |
| 联合熵 | $H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log_2 p(x_1,\dots,x_n)$ | [32](lectures/L07-subspace-clustering.md#s32) |
| 子空间（网格）熵 | $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$，$d(x)$ = 格子 $x$ 中点的比例 | [37](lectures/L07-subspace-clustering.md#s37) |
| good clustering | $H(X_1,\dots,X_k)\le\omega$ | [38](lectures/L07-subspace-clustering.md#s38) |
| 条件熵（定义） | $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$ | [40](lectures/L07-subspace-clustering.md#s40) |
| 条件熵（等价式） | $H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)$ | [42](lectures/L07-subspace-clustering.md#s42) |
| 链式法则 | $H(X,Y)=H(X)+H(Y\mid X)$；$H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$ | [44–45](lectures/L07-subspace-clustering.md#s44) |
| 稠密单元 | density = 单元内点数 / 总点数 $\ge T$ | [11](lectures/L07-subspace-clustering.md#s11) |
| 均值 | $e_i=\frac{1}{N}\sum_n x_i^{(n)}$ | [57](lectures/L07-subspace-clustering.md#s57) |
| 协方差矩阵 | $\Sigma=\frac{1}{N}YY^{T}$（$Y$ 每列一个中心化后的点） | [63](lectures/L07-subspace-clustering.md#s63) |
| 特征方程 | $\det(\Sigma-\lambda I)=0$；$(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$；$\lVert\mathbf{v}\rVert=1$ | [67](lectures/L07-subspace-clustering.md#s67)、[69](lectures/L07-subspace-clustering.md#s69) |
| KL 变换 | $Y=\Phi^{T}X$，$\Phi$ 的列为按特征值降序排列的单位特征向量 | [74](lectures/L07-subspace-clustering.md#s74)、[76](lectures/L07-subspace-clustering.md#s76) |
| 特征值含义（补充） | $\operatorname{Var}(\boldsymbol{\phi}^{T}\mathbf{x})=\boldsymbol{\phi}^{T}\Sigma\boldsymbol{\phi}=\lambda$ | [86](lectures/L07-subspace-clustering.md#s86) |
| 总信息损失（补充） | 丢掉的方向的特征值之和 $\times N$ | [90](lectures/L07-subspace-clustering.md#s90) |

#### 算法步骤清单
**方法一：稠密单元法**（[第 13 页](lectures/L07-subspace-clustering.md#s13)）

1. Step 1：用 Apriori 找出所有含稠密单元的子空间。各维投影数点得 $L_1$ → join（不同维度的单元才能连接）+ prune（有 $(k-1)$ 维投影不稠密就删掉）→ counting（数点，density $\ge T$）→ 得到 $L_k$，直到 $L_k$ 为空。
2. Step 2：在每个子空间里，把**相邻**（共享一条边/面）的稠密单元连成簇；簇 = maximal set of connected dense units，写成区间条件（如 Age = 16–25 and Income = 20k–25k）。

**方法二：熵方法**（[第 46–52 页](lectures/L07-subspace-clustering.md#s46)）

1. 每维切成等长区间，算每个一维子空间的熵，$H\le\omega$ 的进入 $L_1$；
2. Candidate generation（join + prune）得 $C_k$；
3. Counting：对每个候选数每个格子的点、算联合熵，$H\le\omega$ 的进入 $L_k$；
4. 重复直到 $L_k$ 为空；输出 $L_1\cup L_2\cup\cdots$；
5. 在每个选出的子空间里用 k-means 等方法找真正的簇。

**方法三：KL 变换**（[第 57 页](lectures/L07-subspace-clustering.md#s57)）

1. 求每维均值，每个点减去均值向量；
2. $\Sigma=\frac{1}{N}YY^{T}$；
3. 解 $\det(\Sigma-\lambda I)=0$ 得特征值，对每个特征值解 $(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$ 并单位化；
4. 按特征值**降序**把特征向量排成 $\Phi$ 的**列**；
5. $Y=\Phi^{T}X$（对原始向量 $X$）；
6. 只保留**最小** $K$ 个特征值对应的 $K$ 个分量（排序后的最后 $K$ 个）。

#### 课件例子的关键数字
| 例子 | 结果 | 页 |
|---|---|---|
| 稠密单元（$T=20\%$，10 个点） | Age：A3、A4 稠密；Income：I1、I2、I3 稠密 | [17](lectures/L07-subspace-clustering.md#s17) |
| 稠密单元的簇 | Cluster 1：(A3 or A4) and I3；Cluster 2：A4 and I1 | [21](lectures/L07-subspace-clustering.md#s21) |
| 赛马变长编码 | 平均描述长度 = 熵 = 2 bits（定长编码要 3 bits） | [25–26](lectures/L07-subspace-clustering.md#s25) |
| 八匹马均匀分布 | 3 bits | [28](lectures/L07-subspace-clustering.md#s28) |
| (1, 0, …, 0) | 0 bits | [29](lectures/L07-subspace-clustering.md#s29) |
| 联合熵表 (1/4, 1/2, 0, 1/4) | 1.5 bits | [33](lectures/L07-subspace-clustering.md#s33) |
| 条件熵表 | $H(Y\mid X)=0.25$ bit（两种算法结果相同） | [41](lectures/L07-subspace-clustering.md#s41)、[43](lectures/L07-subspace-clustering.md#s43) |
| 熵方法示例（$\omega=0.2$） | $H(\text{Age})=0.12$，$H(\text{Income})=0.08$，都 good | [49](lectures/L07-subspace-clustering.md#s49) |
| KL 算例：均值 | (1, 1) | [59](lectures/L07-subspace-clustering.md#s59) |
| KL 算例：协方差矩阵 | $\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$ | [63](lectures/L07-subspace-clustering.md#s63) |
| KL 算例：特征值/特征向量 | $\lambda=4$：$(\sqrt{1/2},\sqrt{1/2})$；$\lambda=1$：$(\sqrt{1/2},-\sqrt{1/2})$ | [67–73](lectures/L07-subspace-clustering.md#s67) |
| KL 算例：Step 5 | (4.24, 0)、(1.41, −1.41)、(−1.41, 0)、(1.41, 1.41) | [81](lectures/L07-subspace-clustering.md#s81) |
| KL 算例：Step 6 | (0)、(−1.41)、(0)、(1.41) | [82](lectures/L07-subspace-clustering.md#s82) |

#### 关键英文定义（考场直接写）
- **Subspace clustering**: to find all clusters in the subspaces (i.e., some of the dimensions) of the data.
- **Curse of dimensionality**: when the number of dimensions increases, the distance between any two points is nearly the same.
- **Dense unit**: a unit is dense if the fraction of data points contained in it is at least a threshold $T$.
- **Cluster (dense unit-based)**: a maximal set of connected dense units in $k$ dimensions.
- **Property (dense unit)**: if a set $S$ of points is a cluster in a $k$-dimensional space, then $S$ is also part of a cluster in any $(k-1)$-dimensional projection of the space.
- **Entropy**: $H(X)=-\sum_{x\in A}p(x)\log p(x)$; it measures the amount of information (uncertainty). The smaller the entropy, the more informative (more concentrated) the data are.
- **Good clustering**: given $\omega$, $k$ dimensions have good clustering if $H(X_1,\dots,X_k)\le\omega$.
- **Lemma**: if a $k$-dimensional subspace has good clustering, then each of its $(k-1)$-dimensional projections also has good clustering. (Proof: conditional entropy $\ge 0$ + chain rule.)
- **KL-transform**: transforms the data points from the original dimensions into other dimensions (the eigenvectors of the covariance matrix), and keeps the $K$ values corresponding to the smallest $K$ eigenvalues.

#### 常见陷阱
1. **比较方向**：稠密单元是 density $\ge T$；熵方法是 $H\le\omega$。一个越大越好，一个越小越好。
2. **Apriori 的"项"**：稠密单元法是"某维的某个区间"（同一维的两个区间不能连接）；熵方法是"整个维度"。
3. **引理方向**：高维 good ⇒ 低维 good；反过来不成立。两个一维都 good，二维仍要真的算熵。
4. **证明两步**：条件熵非负（解释 $\le$）+ 链式法则（解释 $=$），缺一不可。
5. **熵的计算**：$\log$ 以 2 为底；$0\log 0=0$；$d(x)$ 用小数不用百分数；区间边界（11 属于 [11, 20]）。
6. **稠密单元的簇**：同一列的两个稠密单元中间隔着不稠密的单元，就**不连通**，是两个簇。
7. **熵方法本身不直接给出簇**，要再跑 k-means 等。
8. **KL 协方差**：除以 $N$（不是 $N-1$）；用中心化后的差向量；$Y$ 每列一个点，所以是 $YY^{T}$。
9. **KL 特征向量**：一定要单位化；按特征值**降序**放进 $\Phi$ 的**列**；$Y=\Phi^{T}X$ 要**转置**（本例 $\Phi$ 对称只是巧合）；作用在**原始** $X$ 上。
10. **KL 第 6 步保留最小特征值**的分量，与 PCA 相反；课件 "large/small eigenvector" 是笔误，应为 eigenvalue；"smallest k" 中的 k 即 $K$。
11. **K-L transform 的 K、L** 是人名首字母，不是维数 $K$、$L$。

#### 与其他章节的联系
- **L02 关联规则**（[L02](lectures/L02-association-rules.md)）：方法一、二都直接套用 Apriori 的向下封闭性质与 join / prune / counting 流程。
- **L04 / L05 聚类**（[L04](lectures/L04-clustering.md)、[L05](lectures/L05-other-clustering.md)）：传统聚类只在全空间里找簇；熵方法选出子空间后用 k-means 找簇（[第 52 页](lectures/L07-subspace-clustering.md#s52)）；2026 HW2 Q2(c) 用 DBSCAN 先找簇，再对每个簇做 KL 变换。稠密单元法"格子 + 密度阈值"的思路与基于密度、基于网格的聚类一脉相承。
- **L08 分类**（[L08](lectures/L08-classification.md)）：决策树 ID3 的信息增益用的是同一个熵公式 $-\sum p\log_2 p$，条件熵的"按 $x$ 加权平均"也和 Info(A, T) 的写法一致。
- **降维 / PCA（补充）**：KL 变换与 PCA 数学相同，只是本课为了找簇保留最小特征值。
- **补充（课件未提名字）**：方法一对应文献中的 CLIQUE 算法，方法二对应 ENCLUS 算法。课件没有提这两个名字，了解即可。

## L08 · 分类 (Classification)

[→ 回到 L08 讲义](lectures/L08-classification.md)

**1. 公式表**

| 名称 | 公式 | 页码 |
|---|---|---|
| 熵 (entropy) | $I(P)=-\sum_i p_i\log_2 p_i$，约定 $0\log 0=0$ | [10](lectures/L08-classification.md#s10) |
| 分裂后的期望熵 | $\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ | [12](lectures/L08-classification.md#s12) |
| ID3 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ | [12](lectures/L08-classification.md#s12) |
| C4.5 SplitInfo | $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ | [21](lectures/L08-classification.md#s21) |
| C4.5 增益（率） | $\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$ | [21](lectures/L08-classification.md#s21) |
| CART Gini | $I(P)=1-\sum_j p_j^2$；Gain = 父节点 Gini − 子节点加权 Gini | [25](lectures/L08-classification.md#s25) |
| 条件概率 | $P(A\mid B)=\frac{P(AB)}{P(B)}$ | [31](lectures/L08-classification.md#s31) |
| 贝叶斯公式 | $P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$ | [32](lectures/L08-classification.md#s32) |
| 朴素贝叶斯 | $P(x_1,\dots,x_m\mid C)=\prod_i P(x_i\mid C)$；选 $\arg\max_C P(C)\prod_i P(x_i\mid C)$ | [33](lectures/L08-classification.md#s33)、[39](lectures/L08-classification.md#s39) |
| 条件独立 | $P(X\mid Y,Z)=P(X\mid Z)\Rightarrow P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ | [46](lectures/L08-classification.md#s46) |
| 全概率公式 | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ | [49](lectures/L08-classification.md#s49) |
| 带条件的贝叶斯 | $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$ | [51](lectures/L08-classification.md#s51) |
| 欧氏距离 | $d(p,q)=\sqrt{\sum_i(p_i-q_i)^2}$ | [55](lectures/L08-classification.md#s55) |

**2. 本章例子的关键数值（必须能独立重算）**

| 例子 | 结果 |
|---|---|
| 熵：$(0.5,0.5)$、$(\frac{2}{3},\frac{1}{3})$、$(1,0)$ | 1、0.9183（≈ 0.92）、0 |
| 常用熵：$H(\frac{1}{4},\frac{3}{4})$、$H(\frac{1}{5},\frac{4}{5})$、$H(\frac{3}{8},\frac{5}{8})$ | 0.8113、0.7219、0.9544 |
| ID3 根节点 Gain：Race / Income / Child | 0.1887 / 0.3113 / **0.5488** |
| ID3 第二层（child=no）Gain：Race / Income | 0.0729 / **0.7219** |
| C4.5 根节点：Race / Income / Child | 0.1887 / 0.3837 / **0.5750** |
| CART 根节点：Race / Income / Child | 0.125 / 0.1667 / **0.3** |
| 最终树 | 根 Child；child=yes → Yes；child=no → Income（high → Yes，low → No） |
| 朴素贝叶斯 (white, high, no) | $P(X\mid\text{Yes})=0.09375$，$P(X\mid\text{No})=0$，预测 Yes |
| 信念网络 ①②③ | $P(\text{HD=Yes})=0.49$；$\mid$BP=High：0.8033；$\mid$E=Yes, D=Healthy, BP=High：0.5862 |
| 1-NN (95, 35) | 最近 (100, 40)，距离 $\sqrt{50}\approx 7.07$，预测 No |

**3. 算法步骤清单**

- **决策树（ID3 / C4.5 / CART 通用）**：检查终止条件（纯、无属性、无记录、题目给的深度 / 准确率 / 记录数阈值），满足就成为叶子并标多数类；否则对每个候选属性算 Gain（三种公式之一），选最大的分裂，对每个子节点递归。
- **朴素贝叶斯**：先验 $P(C)$ → 条件概率 $P(x_i\mid C)$ → 相乘得 $P(X\mid C)P(C)$ → 比较，选最大。
- **贝叶斯信念网络推断**：带条件的贝叶斯公式 → 用"给定父节点，与非后代条件独立"化简 → 分母用全概率公式 → 代数，用 $1-$ 得另一类 → 比较。
- **k-NN**：算到所有训练点的距离 → 取最近的 $k$ 个 → 多数投票（1-NN 直接用最近邻的标签）。

**4. 关键英文定义 / 答题句**

- *Classification is supervised: the training records have class labels, and the goal is to predict the class label of new records. Clustering is unsupervised: there are no class labels, and the goal is to group similar records.*
- *Entropy $I(P)=-\sum_i p_i\log_2 p_i$ measures the impurity of a node. The smaller the entropy, the more informative the node.*
- *We choose the attribute with the largest gain for splitting.*
- *C4.5 divides the ID3 gain by SplitInfo to penalize attributes with many values, because ID3 tends to choose such attributes (e.g., an identifier).*
- *CART uses the Gini index $1-\sum_j p_j^2$ as the impurity measurement.*
- *Naïve Bayes assumes that the attributes are conditionally independent given the class.*
- *In a Bayesian belief network, a node is conditionally independent of its non-descendants given its parents.*
- *Disadvantages of a BBN classifier: it requires predefined knowledge of the network, and it cannot work directly when the network contains cycles.*
- *k-NN: find the k nearest neighbors and use the majority of their labels.*

**5. 常见陷阱**

1. 熵用 $\log_2$；Hoeffding bound 里的 $\ln$ 是另一回事。
2. 子节点的 Info(T) 要用**当前节点**的记录重算，权重分母也是当前节点的记录数。
3. C4.5 要除以 SplitInfo，而 SplitInfo 算的是**属性值**的比例，不是类的比例。
4. CART 根节点的 $\text{Info}(T)$ 在 50/50 时是 0.5，不是 1。
5. 三种度量的排序**不一定一致**（2019 Final Q9a），本章小表上恰好一致。
6. 第 27 页把 Income 错写成 Race 两处，结果数值本身是对的。
7. 朴素贝叶斯的条件概率分母是**类内记录数**；一个 0 就让整个乘积为 0。
8. 比较后验时 $P(X)$ 可以约掉，但写答案时要说明理由。
9. 信念网络里条件独立是对**非后代**、且以**父节点已知**为前提；对后代不独立。
10. 信念网络推断时，分母要用与已知条件对应的 CPT 行，不能用边缘概率。
11. k-NN：题目通常要求写出邻居编号；两类问题 $k$ 取奇数避免平票。

**6. 与其他章节的联系**

- 熵与 L07 子空间聚类的熵是同一个定义：[L07 Slide 30](lectures/L07-subspace-clustering.md#s30)。
- 数据流上的决策树 **Hoeffding Tree** 复用本章的 ID3 信息增益：[L14 Slide 14](lectures/L14-other-data-stream.md#s14)。
- 第 53 页的 Computer / History 数据与聚类章节相同，对比"无标签聚类"和"有标签分类"：[L04 聚类](lectures/L04-clustering.md)。
- 更多分类器：[L09 SVM](lectures/L09-svm.md)、[L10 神经网络](lectures/L10-neural-network.md)、[L11 RNN](lectures/L11-rnn.md)；多个分类器投票（集成）见 [L19](lectures/L19-advanced-topics.md)。

## L09 · 支持向量机 (SVM)

[→ 回到 L09 讲义](lectures/L09-svm.md)

**核心公式**

| 内容 | 公式 / 结论 | 课件页 |
|---|---|---|
| 分隔线（2 维） | $w_1x_1+w_2x_2+b=0$ | [6](lectures/L09-svm.md#s6) |
| 分类规则 | $w_1x_1+w_2x_2+b>0$ 判为 $+1$，$<0$ 判为 $-1$ | [6](lectures/L09-svm.md#s6) |
| 两条边界虚线 | $w_1x_1+w_2x_2+b=\pm D$，缩放后为 $\pm 1$ | [11](lectures/L09-svm.md#s11)、[12](lectures/L09-svm.md#s12) |
| 两类各自的条件 | $+1$：$w_1x_1+w_2x_2+b-1\ge 0$；$-1$：$w_1x_1+w_2x_2+b+1\le 0$ | [12](lectures/L09-svm.md#s12) |
| 统一约束 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个 | [13](lectures/L09-svm.md#s13) |
| 支持向量 | 满足 $y(w_1x_1+w_2x_2+b)=1$ 的点（落在虚线上） | [10](lectures/L09-svm.md#s10)、[13](lectures/L09-svm.md#s13) |
| 间隔 | $\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$（与 $b$ 无关） | [14](lectures/L09-svm.md#s14) |
| 原始优化问题 | maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$ s.t. 统一约束 | [15](lectures/L09-svm.md#s15) |
| 等价改写 1 | minimize $\frac{\sqrt{w_1^2+w_2^2}}{2}$ s.t. 统一约束 | [16](lectures/L09-svm.md#s16) |
| 等价改写 2（QP） | minimize $w_1^2+w_2^2$ s.t. 统一约束 | [17](lectures/L09-svm.md#s17) |
| n 维推广 | $\sum_{i=1}^{n}w_ix_i+b=0$；minimize $\sum_{i=1}^{n}w_i^2$ | [18](lectures/L09-svm.md#s18) |
| 平行线距离 | $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$ | [14](lectures/L09-svm.md#s14) |

**写出 SVM 二次规划的标准步骤（必会）**

1. 标签映射：Yes → $1$，No → $-1$（按题目指定）。
2. 目标函数：minimize $w_1^2+w_2^2$（n 个属性则为 $\sum w_i^2$）。
3. 每条记录写一个约束：$y=+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$y=-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$（$b$ 也要变号）。
4. 注明 $w_1,w_2,b$ are real numbers。约束个数 = 记录条数；变量个数 = 属性个数 + 1。
5. （若要求解）找最近的异类点对作为候选支持向量，把它们的约束取等号解出 $w_1,w_2,b$，再把**所有**约束逐个代回检查。

**非线性 SVM 两步法**：Step 1 用非线性映射把数据变换到高维空间；Step 2 在高维空间用线性 SVM。

**关键英文表述**

- *Support vectors are the training points lying on the margin boundaries $w_1x_1+w_2x_2+b=\pm 1$; they are the points closest to the separating hyperplane.*
- *The margin is the distance between the two margin boundaries, which equals $\frac{2}{\sqrt{w_1^2+w_2^2}}$.*
- *We maximize the margin so that the classifier is more robust and generalizes better to unseen data.*
- *We re-write the objective as $w_1^2+w_2^2$ to transform it from a non-linear form to a quadratic form, so that the problem becomes quadratic programming, which has many existing efficient techniques.*
- *Quadratic programming: quadratic objective function with linear constraints.*
- *Advantages of SVM: it can be visualized; it is accurate when the data is well partitioned.*

**常见陷阱**

- 课件图中多处 “$\ge$” 显示为空白（字体缺字），不要误读为 “$=$”。
- 负类约束要整体乘 $-1$：$-x_1w_1-x_2w_2-b\ge 1$，**$b$ 也要变号**。
- 间隔是 $\frac{2}{\lVert\mathbf{w}\rVert}$ 不是 $\frac{1}{\lVert\mathbf{w}\rVert}$；分母不含 $b$。
- SVM 标签用 $+1/-1$，不是 $1/0$（$1/0$ 是 L10 中阈值激活函数用的）。
- 约束在 $w_1,w_2,b$ 上是线性的（$x_1,x_2,y$ 是已知数据），目标是二次的 → 二次规划，不是线性规划。
- 约束个数等于记录条数（200 条记录 → 200 个约束），不要漏写任何一条记录。
- 线性 SVM 要求数据线性可分，否则二次规划无可行解，需要非线性 SVM。

**与其他章节的联系**

- [L08 分类](lectures/L08-classification.md)：同属分类任务；决策树、贝叶斯、最近邻是“已学过的分类方法”。
- [L10 神经网络](lectures/L10-neural-network.md)：单个神经元的 $net=w_1x_1+w_2x_2+b$ 与 SVM 分隔线形式相同；考试常把“标签换成 $1/-1$、写 SVM 二次规划、训练单个神经元”放在同一道大题里（如 2020 Final Q6）。
- [L11 循环神经网络](lectures/L11-rnn.md)：同属“其他分类模型”。

## L10 · 神经网络 (Neural Network)

[→ 回到 L10 讲义](lectures/L10-neural-network.md)

**1. 公式表**

| 内容 | 公式 / 定义 | 课件页 |
|---|---|---|
| Front：加权和 | $\text{net}=w_1x_1+w_2x_2+b=\sum_i w_ix_i+b$ | [9](lectures/L10-neural-network.md#s9) |
| 阈值 / 阶跃函数 | $y=1$（若 $\text{net}\ge0$），$y=0$（若 $\text{net}<0$） | [12](lectures/L10-neural-network.md#s12) |
| 线性 / 恒等函数 | $y=\text{net}$，变体 $y=a\cdot\text{net}$ | [10](lectures/L10-neural-network.md#s10)、[13](lectures/L10-neural-network.md#s13) |
| ReLU | $y=\text{net}$（若 $\text{net}\ge0$），否则 $0$；即 $\max(0,\text{net})$ | [14](lectures/L10-neural-network.md#s14) |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$，值域 $(0,1)$，$\sigma(0)=0.5$ | [15](lectures/L10-neural-network.md#s15) |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$，值域 $(-1,1)$，$\tanh(0)=0$ | [16](lectures/L10-neural-network.md#s16) |
| 权重更新 | $w_i\leftarrow w_i+\alpha(d-y)x_i$ | [18](lectures/L10-neural-network.md#s18) |
| 偏置更新 | $b\leftarrow b+\alpha(d-y)$ | [18](lectures/L10-neural-network.md#s18) |
| epoch | 数据集中所有数据点各处理一次 = 1 个 epoch | [24](lectures/L10-neural-network.md#s24) |
| 停止条件 | 例如 epoch 数达到 100 | [26](lectures/L10-neural-network.md#s26) |

**2. 单个神经元训练题答题模板**（2019 Final、2020 Final、2026 HW2、EX06 都是这个套路）

```text
(i)  先把标签映射成数字：Sigmoid / 阈值函数用 Yes→1, No→0；tanh 用 Yes→1, No→-1（以题目要求为准）
(ii) 对第 k 个实例 (x1, x2, d)，按给定顺序逐个处理：
     当前值:  b = …, w1 = …, w2 = …
     Step 1:  net = w1*x1 + w2*x2 + b = …
              y   = f(net) = …            (4 位小数)
     Step 2:  w1 = w1 + α(d - y)x1 = …
              w2 = w2 + α(d - y)x2 = …
              b  = b  + α(d - y)    = …
     用新值处理下一个实例；题目若说"after each instance"，每个实例后都要写出 w1, w2, b
```

计算技巧：先算 $\alpha(d-y)$；$x_i=0$ 的那一项权重直接抄下来不变；每一步保留 4 位小数再往下算（和课件、官方答案一致）。

**3. 关键英文定义**

- *Neural network: a computing system made up of simple and highly interconnected processing elements.*
- *Neurons (units, cells, nodes) are the simple processing elements; synaptic weights (interneuron connection strengths) store the knowledge.*
- *Advantages: parallel processing (each neuron operates individually); fault tolerance (if a small number of neurons break down, the system still operates with slight degradation in performance).*
- *Learning rate α; desired output d; output y of the neural network.*
- *Epoch: all data points in the whole dataset have been processed once.*
- *Limitation of a single neuron: it can only solve linearly separable problems (cannot solve XOR).*
- *MLP: input layer, hidden layer(s), output layer; can solve linearly and non-linearly separable problems; a universal approximator.*
- *Deep network: a neural network whose total number of layers is very large. Deep learning: training with a deep network and then performing prediction or classification.*
- *Step 1 (Input Forward Propagation): compute the output y from the input and the current weight and bias values. Step 2 (Error Backward Propagation): compute the error d − y and update the variables.*
- *MLP order: Step 1 for hidden-layer nodes → Step 1 for output-layer nodes → Step 2 for output-layer nodes → Step 2 for hidden-layer nodes.*

**4. 常见陷阱**

| 陷阱 | 正确做法 |
|---|---|
| 写成 $y-d$ | 一律用 $d-y$（期望减实际） |
| $b$ 的更新也乘了 $x$ | $b\leftarrow b+\alpha(d-y)$，不乘 $x$ |
| 自己加上导数因子 $y(1-y)$ | 课件和官方答案都**不乘**，直接用 $\alpha(d-y)x_i$ |
| 阈值函数在 $\text{net}=0$ 时输出 0 | $\text{net}\ge0$ 时输出 **1** |
| 用 $e=2.718$ 手算 | 用计算器 `e^x` 键，否则第 4 位小数会差 |
| tanh 指数写成 $e^{\text{net}}$ | 课件形式是 $e^{2\,\text{net}}$；或直接按计算器的 `tanh` 键 |
| 用更新后的权重去算同一个实例的 $y$ | 算 $y$ 用**更新前**的值，更新完再处理下一个实例 |
| 标签没先映射 | Sigmoid/阈值用 1/0，tanh 用 1/−1，以题目要求为准 |
| 以为 Linear Function 是非线性激活函数 | 第 11 页标题写法有误，线性函数不是非线性的 |
| 以为反向是"先隐藏层再输出层" | 前向：隐藏 → 输出；反向：输出 → 隐藏 |

**5. 与其他章节的联系**

- [L08 分类](lectures/L08-classification.md)：同属监督学习的分类器；考题常要求先把类别标签数值化。
- [L09 SVM](lectures/L09-svm.md)：线性 SVM 的边界同样是 $w_1x_1+w_2x_2+b=0$，标签用 ±1 编码。2020 Final Q6 把"SVM 二次规划"和"单神经元 tanh 训练"放在同一题里。
- [L11 RNN](lectures/L11-rnn.md)：传统神经网络假设训练记录相互独立 (independent)，不能刻画记录之间的依赖（序列数据），所以需要 RNN。这是 2020 Final Q6(d)、2022 Final Q3(a) 的考点。LSTM/GRU 的门用 Sigmoid，候选值和输出用 tanh，本章 [Slide 15](lectures/L10-neural-network.md#s15)、[Slide 16](lectures/L10-neural-network.md#s16) 的计算要熟练。
- [L17 GNN](lectures/L17-gnn.md)：GCN 每一层也是"加权聚合 + 激活函数（如 Sigmoid）"，本质上就是本章神经元的推广。

## L11 · 循环神经网络 (RNN)

[→ 回到 L11 讲义](lectures/L11-rnn.md)

#### 1. 本章主线

| 课件页 | 内容 | 一句话 |
|---|---|---|
| 1–9 | 为什么需要 RNN | 普通神经网络假设记录相互**独立**（逐条训练、互不影响）；当前记录与之前的记录**相关**（dependent）时，用 RNN 捕捉这种依赖 |
| 10–14 | RNN = 带环的神经网络 | 输入向量 $x_t$ → RNN → 输出 $y_t$，输出/状态绕回到下一时刻 |
| 15–17 | 展开表示 | Timestamp 1, 2, …, t 依次处理；时刻之间传递**内部状态变量** $s_t$ |
| 18 | 局限 | 可能“记住”太多过去的事件/值；结构复杂，训练更耗时 |
| 19–31 | Basic RNN | 只有一个激活函数（tanh 或 ReLU）；例子 |
| 32–67 | 传统 LSTM | 6 个组件；例子 |
| 68–72 | 多层 RNN/LSTM | 多层、每层多个记忆单元 |
| 73–103 | GRU | LSTM 的简化变体，4 个组件；例子 |
| 104–108 | 多层 GRU | 同上 |

#### 2. 激活函数

| 函数 | 公式 | 值域 | 在本章的用途 |
|---|---|---|---|
| Sigmoid $\sigma$ | $\sigma(z)=\dfrac{1}{1+e^{-z}}$ | $(0,1)$ | 各种“门”（比例）：$f_t,i_t,o_t,r_t,u_t$ |
| tanh | $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$ | $(-1,1)$ | basic RNN 的 $s_t$；LSTM/GRU 的候选内容 $a_t$；LSTM 输出前压缩 $s_t$ |
| ReLU（[Slide 20](lectures/L11-rnn.md#s20) 提及） | $\max(0,z)$（补充：课件只提名字） | $[0,\infty)$ | basic RNN 的另一种可选激活函数 |

#### 3. 三个模型的公式

**Basic RNN**（参数 $W,b$）：

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b),\qquad y_t=s_t
$$

**传统 LSTM**（参数 $W_f,b_f,W_i,b_i,W_a,b_a,W_o,b_o$）：

$$
\begin{aligned}
f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f) &&\text{forget gate}\\
i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i) &&\text{input gate}\\
a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a) &&\text{input activation gate}\\
s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t &&\text{internal state gate}\\
o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o) &&\text{output gate}\\
y_t&=o_t\cdot\tanh(s_t) &&\text{final output gate}
\end{aligned}
$$

**GRU**（参数 $W_r,b_r,W_a,b_a,W_u,b_u$）：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r) &&\text{reset gate}\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a) &&\text{input activation gate}\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u) &&\text{update gate}\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t &&\text{final output gate}
\end{aligned}
$$

误差（三个模型相同）：$\text{Error}=y_t-y$（预测值 − 真实值）。

#### 4. 三个模型对比

| | Basic RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 组件/门 | 1 个激活函数 | 6 个：forget, input, input activation, internal state, output, final output | 4 个：reset, input activation, update, final output |
| 内部状态 $s_t$ | 有（且 $y_t=s_t$） | 有（与 $y_t$ 不同） | **无** |
| 传给下一时刻 | $s_t$ | $s_t$ 和 $y_t$ | $y_t$ |
| 门的输入向量 | $[x_t,s_{t-1}]$ | $[x_t,y_{t-1}]$ | $[x_t,y_{t-1}]$（$a_t$ 用 $[x_t,r_t\cdot y_{t-1}]$） |
| 初始值 | $s_0$ | $y_0,s_0$ | $y_0$ |
| 本例参数个数（补充） | 4 | 16 | 12 |
| 优点 | 非常简单 | 表达能力强、通常更准确、能记更长序列 | 训练更快、需要的数据更少 |
| 缺点 | 太简单、不能很好模拟人脑、难收敛（训练很久） | 结构复杂、训练慢 | 准确度、记忆长度通常不如 LSTM |

#### 5. 前向传播（Step 1）手算清单

1. 写出初始值：basic RNN 写 $s_0$；LSTM 写 $y_0,s_0$；GRU 写 $y_0$（题目没说通常为 0）。
2. 对每个时刻 t：拼出输入向量 $[x_{t,1},x_{t,2},\text{上一时刻的量}]$——basic RNN 用 $s_{t-1}$，LSTM/GRU 用 $y_{t-1}$。
3. 按顺序算各门：每一步都写“点积 + 偏置 = 净输入”，再套 σ 或 tanh。
    - LSTM：$f\to i\to a\to s\to o\to y$；
    - GRU：$r\to(r\cdot y_{t-1})\to a\to u\to y$。
4. 算误差 $y_t-y$。
5. 把需要传递的量（basic RNN：$s_t$；LSTM：$s_t,y_t$；GRU：$y_t$）带到下一时刻，重复。
6. 保留 4 位小数；末位 ±0.0001 的差异来自舍入（本章课件的 $y_1=0.2107$、GRU 的 $y_1=0.2690$、$a_2=0.6606$ 都是用未舍入中间值得到的）。

Step 2（误差反向传播、更新权重）课件说交给现成优化工具，不要求手算。

#### 6. 三个例子的标准答案（同一份数据：t=1 为 (0.1, 0.4)，y=0.3；t=2 为 (0.7, 0.9)，y=0.5）

| 模型 | 参数 | t=1 | t=2 |
|---|---|---|---|
| Basic RNN | $W=(0.7,0.3,0.4)$，$b=0.4$ | $s_1=\tanh(0.59)=0.5299$，Error 0.2299 | $s_2=\tanh(1.3720)=0.8791$，Error 0.3791 |
| LSTM | $W_f=(0.7,0.3,0.4),b_f=0.4$；$W_i=(0.2,0.3,0.4),b_i=0.2$；$W_a=(0.4,0.2,0.1),b_a=0.5$；$W_o=(0.8,0.9,0.2),b_o=0.3$ | $f_1=0.6434,i_1=0.5842,a_1=0.5511,s_1=0.3220,o_1=0.6770,y_1=0.2107$，Error −0.0893 | $f_2=0.7763,i_2=0.6669,a_2=0.7535,s_2=0.7525,o_2=0.8471,y_2=0.5393$，Error 0.0393 |
| GRU | $W_r=(0.7,0.3,0.4),b_r=0.4$；$W_a=(0.2,0.3,0.4),b_a=0.3$；$W_u=(0.4,0.2,0.1),b_u=0.5$ | $r_1=0.6434,a_1=0.4136,u_1=0.6502,y_1=0.2690$，Error −0.0310 | $r_2=0.7803,a_2=0.6606,u_2=0.7285,y_2=0.5543$，Error 0.0543 |

#### 7. 关键英文表述（简答题直接用）

- **Why RNN**: *A neural network assumes that records are independent: training the model with one record is independent of training with another. In some cases the current record is related to the previous records (records are dependent). A recurrent neural network (a neural network with a loop) captures this dependency.*
- **Internal state**: *The RNN keeps an internal state variable $s_t$ to store the memory, which is passed from timestamp t to timestamp t+1.*
- **Limitation of RNN**: *It may memorize a lot of past events/values, and due to its complex structure, training is more time-consuming.*
- **Basic RNN disadvantage**: *It is too simple, cannot simulate the human brain well, and is not easy to converge (training may take a very long time).*
- **LSTM features**: *Forget feature — decides to forget a portion of the internal state; input feature — decides to input a portion of the input and the strength of the input (activation function); output feature — decides to output a portion of the output and its strength.*
- **GRU**: *GRU is a variation of the traditional LSTM with a simpler structure. It has no internal state variable; it regards the predicted target value of the previous record, with a reset operation, as the reference to store memory. The update gate determines the ratio between the portion of the previous predicted value and the portion of the processed input.*
- **LSTM vs GRU**: *LSTM is usually more accurate and can memorize longer sequences; GRU has shorter training time and needs fewer data points.*
- **Training**: *Step 1 input forward propagation; Step 2 error backward propagation, which can be solved by an existing optimization tool.*

#### 8. 常见陷阱

- LSTM/GRU 的门用 $y_{t-1}$，**不是** $s_{t-1}$；只有 LSTM 的 $s_t=f_t s_{t-1}+i_t a_t$ 用 $s_{t-1}$。Basic RNN 用 $s_{t-1}$（它的 $y=s$）。
- GRU 只有输入激活门用 $r_t\cdot y_{t-1}$；重置门和更新门都用原始 $y_{t-1}$。
- GRU 输出：$(1-u_t)$ 配 $y_{t-1}$，$u_t$ 配 $a_t$；外面没有 tanh。
- LSTM 输出：$y_t=o_t\cdot\tanh(s_t)$，别忘了 tanh。
- 门（$f,i,o,r,u$）用 σ；候选内容 $a_t$ 用 tanh。
- 每个门用自己的 $W,b$；本例有几组参数数值相同（$W_f=W_r=W_{\text{basic}}$；LSTM 的 $W_a,b_a$ = GRU 的 $W_u,b_u$；LSTM 的 $W_i$ = GRU 的 $W_a$ 但偏置不同），抄题时要对准。
- $W\cdot[\ldots]$ 是点积（结果是一个数），$s_t,y_t$ 公式里的 “·” 是逐元素乘法。
- 误差 = 预测 − 真实，注意符号。
- “GRU 没有 internal state variable”“LSTM 有 6 个组件、GRU 有 4 个”是判断/简答高频点。
- 名称小坑：[Slide 37](lectures/L11-rnn.md#s37) 把 internal state component 的门标成 “Input state gate”，[Slide 45](lectures/L11-rnn.md#s45) 写作 “Internal state gate”，[Slide 47](lectures/L11-rnn.md#s47)/[Slide 48](lectures/L11-rnn.md#s48) 又写 “Output state gate”“Final Output state gate”——都分别指同一个组件，答题时用 internal state gate / output gate / final output gate 即可。

#### 9. 与其他章节的联系

- [L10 神经网络](lectures/L10-neural-network.md)：RNN 是“带环的神经网络”，前向传播 / 反向传播两步训练、输入层-隐藏层-输出层结构都直接沿用 L10；σ 激活函数、加权求和也来自 L10。
- [L09 SVM](lectures/L09-svm.md)：与 SVM、神经网络一起属于 [Slide 2](lectures/L11-rnn.md#s2) 列出的“其他分类模型 (Other Classification Models)”，都是在 [L08 分类](lectures/L08-classification.md) 的框架下根据输入属性预测目标属性。
- 补充：RNN 处理的是**按时间先后排列、前后相关**的记录，这与后面 [L13 数据流](lectures/L13-data-stream.md) 关注的“持续到达的数据”在“有先后顺序”这一点上相通，但两章的方法完全不同。

## L12 · 数据仓库 (Data Warehouse)

[→ 回到 L12 讲义](lectures/L12-data-warehouse.md)

**1. 核心概念（中英对照）**

| 概念 | 英文考场表述 |
|---|---|
| 数据仓库 / OLAP | *A data warehouse (OLAP) stores pre-computed results of aggregate queries for fast query response.* |
| 物化视图 | *A materialized view is a view whose query result is pre-computed and stored.* |
| 数据立方体 | *Each dimension (part, supplier, customer) is an axis; each cell stores the measure (SP).* |
| 视图格 | *Views are the $2^d$ group-by combinations; u can be computed from v iff attrs(u) ⊆ attrs(v).* |
| top view | *The view grouping by all dimensions (psc); it must always be materialized.* |
| 访问代价 | *The cost of answering a query on u is the size of the smallest materialized ancestor of u.* |
| Gain | *Gain(S', S) = total reduction of the query cost over all views (excluding "none").* |
| 选择性物化问题 | *Select a set V of k views such that Gain(V ∪ {top view}, {top view}) is maximized.* |
| benefit | *B(v, S) = Gain(S ∪ {v}, S).* |
| 难度 | *The problem is NP-hard (reduction from Exact Cover by 3-Sets).* |
| 贪心保证 | *Greedy gain ≥ 0.63 (≈ 1 − 1/e) × optimal gain.* |

**2. 公式表**

$$
\begin{aligned}
\operatorname{cost}(u,S)&=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}\\
\text{Gain}(S',S)&=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)\\
B(v,S)&=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)\\
\text{Gain}(S_2,S_0)&=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)\quad(S_0\subseteq S_1\subseteq S_2)
\end{aligned}
$$

AVG 上卷：

$$
\text{AVG}(p)=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}
$$

**3. 贪心算法步骤清单**

```text
1. S ← {top view}；所有视图当前代价 = top view 的大小
2. 重复 k 次：
   a. 对每个 v ∉ S：找出 v 的后代（含 v，不含 none）中当前代价 > |v| 的那些
      B(v,S) = Σ (当前代价 − |v|)
   b. 选 B 最大的 v（平局取任一，注明）
   c. S ← S ∪ {v}；更新 v 的后代的当前代价 = min(原代价, |v|)
3. 输出 S；总 Gain = 各轮被选 benefit 之和
```

**4. 本章三个例子的答案**

| 例子 | 数据 | 结果 |
|---|---|---|
| Slide 13 | 原始格，物化 top + ps | Gain = 5.2 × 3 = 15.6M |
| Slides 26–37 | pc = sc = 6M，k = 2 | 第 1 轮 ps（15.6），第 2 轮 c（5.9），V = {ps, c}，Gain = 21.5M（也是最优） |
| Slides 40–46 | a 200；b 100, c 99, d 100；4 组 × 20 个 97；k = 2 | 贪心 {c, b}：4141 + 2100 = 6241；最优 {b, d}：8200；比值 0.7611 |

**5. NP-hardness 归约要点（XC → SMD）**

| 元素 | 构造 |
|---|---|
| root（第 1 层） | size 200 |
| 每个三元组 $a\in C$（第 2 层） | $N_a$ size 100，连 root 与它的 3 个元素节点 |
| 每个元素 $x\in X$（第 3 层） | $N_x$ size 50，连 bottom |
| bottom（第 4 层） | size 1 |
| 参数 | $k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100=400$） |

**6. 常见陷阱**

- **不计 none**（课件第 13 页划掉；历年题也写明 “do not consider none 1”）。
- 代价取**已物化**祖先中**最小**的那个，没物化的视图不能用。
- 每一轮都要**更新当前代价**、重新算 benefit。已被更小视图服务的后代不再受益，受益个数会变少（如 × 3 变 × 2，41 变 21），当前代价不同时要分段相加（如 21 × 101 + 20 × 1）。
- 贪心例子用的是**修改后**的大小（pc = sc = 6M）。
- 父视图不一定比子视图 benefit 大（pc 的 benefit 是 0，p 是 5.8）。
- AVG 不能直接平均，要用 COUNT 加权；被聚合掉的维度（如 supplier）只能回原表。
- 归约方向：**已知难题 XC 归约到新问题 SMD**，不是反过来。
- 0.63 是**下界**（保证），0.7611 只是**一个例子**的比值。

**7. 与其他章节的联系**

- **L02 关联规则**：视图格与项集格结构相同（$\{p,s,c\}$ 的全部子集按包含关系排列，$2^d$ 个节点）。“能由祖先算出”对应项集格里的上下位关系。
- **算法思想**：NP-hard 问题用带近似保证的贪心来解，是数据挖掘中处理组合优化问题的常见套路；边际收益递减（次模性）是贪心有 $1-1/e$ 保证的关键。

## L13 · 数据流 (Data Stream)

[→ 回到 L13 讲义](lectures/L13-data-stream.md)

**1. 基本量与 ε-deficient synopsis**

| 符号 | 含义 |
|---|---|
| $N$ | 当前流长度（已读数据个数 = 项的总出现次数） |
| $s$ | 支持度阈值（分数），频繁 ⇔ 真实频率 $\ge sN$ |
| $\varepsilon$ | 误差参数，允许误差 $\le\varepsilon N$ |
| $\delta$ | 置信参数（仅 Sticky Sampling），成功概率 $\ge 1-\delta$ |
| $M$ | 最多存储的条目数（仅 Space-Saving） |

三个条件（[Slide 18](lectures/L13-data-stream.md#s18)）：(1) 无漏报；(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$；(3) $f_0<(s-\varepsilon)N$ 的项判为不频繁。灰色地带 $[(s-\varepsilon)N,sN)$ 允许误报。

**2. 公式表**

| 算法 | 关键公式 |
|---|---|
| Sticky Sampling | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$；编号 $1\sim 2t$ 时 $r=1$，$2t+1\sim 4t$ 时 $r=2$，$4t+1\sim 8t$ 时 $r=4$，… |
| Sticky Sampling | 输出 $f+\varepsilon N\ge sN$；内存平均 $\le\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（与 $N$ 无关） |
| Lossy Counting | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$；新条目 $(e,1,b_{\text{current}}-1)$ |
| Lossy Counting | 边界 $N\equiv 0\bmod w$ 时删 $f+\Delta\le b_{\text{current}}$；输出 $f+\varepsilon N\ge sN$；内存 $\le\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（log 为 ln） |
| Space-Saving | D 满时 $p_e\leftarrow\min\{f+\Delta\}$，删所有 $f+\Delta\le p_e$；加 $(e,1,p_e)$ |
| Space-Saving | 输出 $f+\Delta\ge sN$；$E\le\frac{1}{M}$；$E\le\varepsilon$ 时 ε-deficient |
| 按批滑动窗口 | $g(e)=\sum_{i=1}^{4}h(e,X_i)\ge sN$，$N=4B$；Space-Saving 摘要下误差仍 $\le\frac{1}{M}$ |

**3. 课件数值（$s=0.02,\ \varepsilon=0.01,\ \delta=0.1$）**

- $t=\lceil 100\ln 500\rceil=\lceil 621.46\rceil=622$；采样率分段 1~1244、1245~2488、2489~4976。
- Sticky 内存 $\lceil 200\ln 500\rceil=1243$（任何 $N$）。
- Lossy 内存：$N=10^3$ 时 231，$N=10^6$ 时 922，$N=10^9$ 时 1612。
- 另一组参数 $s=0.5,\ \varepsilon=0.35,\ \delta=0.5$：$t=\lceil 1.3863/0.35\rceil=4$；分段 1~8、9~16、17~32。

**4. 三算法对比**

| | Sticky Sampling | Lossy Counting | Space-Saving |
|---|---|---|---|
| 输入 | $s,\varepsilon,\delta$ | $s,\varepsilon$ | $s,M$ |
| 类型 | 随机 (probabilistic) | 确定 (deterministic) | 确定 (deterministic) |
| 条目 | $(e,f)$ | $(e,f,\Delta)$ | $(e,f,\Delta)$ |
| 估计值 | $f$（下界） | $f$（下界），$f+\Delta$ 为上界 | $f+\Delta$（上界） |
| 输出规则 | $f+\varepsilon N\ge sN$ | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
| ε-deficient | 概率 $\ge 1-\delta$ | 100% | 100%（当 $E\le\varepsilon$） |
| 内存 | 平均 $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，与 $N$ 无关 | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$，随 $N$ 增长 | 固定 $M$ |
| 误差 | $\le\varepsilon N$（以 $1-\delta$ 概率） | $\le\varepsilon N$ | $\le N/M$ |

**5. 算法步骤清单**

```text
Sticky Sampling(s, ε, δ):
  t = ceil((1/ε) ln(1/(sδ)));  r = 1 for data 1..2t, 2 for 2t+1..4t, 4 for 4t+1..8t, ...
  S = empty
  for each arriving e:
      if e in S: f(e) += 1
      else: add (e, 1) with probability 1/r
      if r has just changed:
          for each (e, f) in S:
              toss coin with P(head) = 1/r until head; each tail: f -= 1; if f == 0: delete, stop
  output e with f + εN >= sN

Lossy Counting(s, ε):
  w = ceil(1/ε);  D = empty
  for each arriving e (N = number read so far, b = ceil(N/w)):
      if e in D: f(e) += 1
      else: add (e, 1, b - 1)
      if N mod w == 0: delete every (e, f, Δ) with f + Δ <= b
  output e with f + εN >= sN

Space-Saving(s, M):
  D = empty;  p = 0
  for each arriving e:
      if e in D: f(e) += 1
      else:
          if |D| == M:
              p = min over D of (f + Δ)
              delete every entry with f + Δ <= p
          add (e, 1, p)
  output e with f + Δ >= sN
```

**6. 关键英文定义（考场直接用）**

- *False positive: an item which is classified as a frequent item by the algorithm, but in fact it is infrequent.*
- *False negative: an item which is classified as an infrequent item by the algorithm, but in fact it is frequent.*
- *ε-deficient synopsis: (1) there is no false negative; (2) the difference between the estimated frequency and the true frequency is at most εN; (3) all items whose true frequencies are less than (s−ε)N are classified as infrequent items.*
- *Sticky Sampling computes an ε-deficient synopsis with probability at least 1−δ and occupies at most ⌈(2/ε) ln(s⁻¹δ⁻¹)⌉ entries on average.*
- *Lossy Counting computes an ε-deficient synopsis (100% confidence) and occupies at most ⌈(1/ε) log(εN)⌉ entries.*
- *Space-Saving: the greatest error E ≤ 1/M; it computes an ε-deficient synopsis if E ≤ ε.*

**7. 常见陷阱**

1. 对数一律用**自然对数**；$t$、$w$、内存公式都要**上取整**，而且是算完再取整。
2. Sticky Sampling：已在 S 中的项**每次都计数**（不再抽样）。抛硬币时 $f$ 减到 0 立即删除并停止。硬币结果按顺序连续使用。
3. Lossy Counting：新条目 $\Delta=b_{\text{current}}-1$（按包含新数据的 $N$ 计算）；被删过的项再出现按新项处理；删除只在桶边界做，条件 "$\le$" 含等号。
4. Space-Saving：一次删**所有** $f+\Delta\le p_e$ 的条目；新条目 $\Delta=p_e$（当前值）；输出用 $f+\Delta$，不是 $f+\varepsilon N$。
5. 输出时的 $N$ 是**到目前为止读到的个数**，不是题目列出的数据总数。
6. ε-deficient 允许误报（灰色地带），不允许漏报。条件 3 是严格的 "<"。
7. Sticky Sampling 的内存"与 $N$ 无关"，不是"与 ε 无关"。
8. 按批滑动窗口用 Space-Saving：分数误差仍是 $1/M$；字节换算时先扣除 $p$ 占的空间。
9. 课件小瑕疵：Slide 7 标题应为 Sliding Window；Slide 17 的 $N=20$ 与 $10+8+12=30$ 不符。

**8. 与其他章节的联系**

- [L02 关联规则](lectures/L02-association-rules.md)：支持度、频繁项 / 项集的定义。本章的 $sN$ 就是"分数阈值 × 事务数"。
- [L03 FP-tree](lectures/L03-fp-tree.md)：静态数据上的频繁项集算法要多次扫描，数据流上做不到，这正是本章的出发点。
- [L14 其他数据流算法](lectures/L14-other-data-stream.md)：数据流上的聚类和分类（如 Hoeffding tree）。Hoeffding tree 同样用一个置信参数 $\delta$ 来控制"以高概率正确"，思路与 Sticky Sampling 的 $1-\delta$ 相通。

## L14 · 其他数据流模型 (Other Data Stream Models)

[→ 回到 L14 讲义](lectures/L14-other-data-stream.md)

**1. 公式表**

| 量 | 公式 | 备注 |
|---|---|---|
| 熵 | $\text{Info}(T)=-\sum_{k}p_k\log_2 p_k$ | $\log_2$；$0\log 0=0$ |
| 分裂后的期望熵 | $\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ | 加权平均 |
| 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ | 范围 $[0,\log_2 c]$ |
| 子集大小（由计数器） | $\lvert T_v\rvert=\sum_{k}n(A,v,k)$ | 例：$\lvert T_{black}\rvert=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$ |
| 类别 $k$ 的个数（由计数器） | $\sum_{v}n(A,v,k)$，任选一个属性 $A$ | 各属性的计数器之和都等于 $N$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$ | $\ln$ 是自然对数 |
| 范围 | $R=\log c$（以 2 为底） | 两类时 $R=1$ |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$ | $A$ 第一，$B$ 第二 |
| 保证 | $P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ | 真实值，不带横线 |
| 所需点数（补充） | $N>\frac{R^2\ln(1/\delta)}{2g^2}$，$g$ 为领先幅度 | 由分裂条件反解 |
| BIRCH 的 CF | $\langle n,LS,SS\rangle$，新点：$n+1$，$LS+x$，$SS+x^2$ | $O(1)$ 增量更新 |

**2. Hoeffding 树算法步骤**

```text
1. 为根节点建立 storage（全 0 计数器 n(attr, value, class)）
2. 每来一个数据点：
   a. 沿树走到它所属的叶子；把该叶子的对应计数器各 +1（每个属性一个）
   b. 只用计数器算该叶子每个剩余属性的 Gain‾
   c. 找出最大 Gain‾(A) 和第二大 Gain‾(B)
   d. 用当前 N、δ、R 算 ε
   e. 若 Gain‾(A) − Gain‾(B) > ε：按 A 分裂，为每个新叶子建立新的（全 0）storage
      否则：不分裂，等待更多数据
```

**3. 关键英文定义 / 表述**

- *Entire data stream model*: the mining result is computed from all data points read so far.
- *BIRCH is suitable for data streams because it is incremental (the CF of a cluster is updated in O(1) when a new point arrives) and scalable (one scan; memory independent of the number of points).*
- *Storage of a leaf node*: counters n(A, v, k) = number of data points at the leaf with attribute A = v and class k; when a new point arrives, increment the corresponding counters.
- *$\overline{\text{Gain}}(A,T)$ is the information gain estimated from the N data points read so far; it approaches the true $\text{Gain}(A,T)$ as N becomes large.*
- *If $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$, where A and B have the greatest and second greatest estimated gains, then with probability at least $1-\delta$, $\text{Gain}(A,T)-\text{Gain}(B,T)>0$; hence we split on A.*
- *$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$, R = log c (c = number of classes); a larger N gives a smaller ε.*

**4. 课件中的关键数字（8 条记录的例子）**

| 场景 | Race | Income | Child | 选谁 |
|---|---|---|---|---|
| 静态，根节点（Slide 6，也是前 8 个点的估计值） | 0.1887 | 0.3113 | **0.5488** | Child |
| 静态，child=no 节点（Slide 7） | 0.0729 | **0.7219** | — | Income |
| 整个数据流的真实值（Slides 11–12） | 0.2624 | 0.3513 | **0.4180** | Child |
| 另外 8 个点的估计值（Slide 12，示意值） | 0.1287 | **0.4113** | 0.3488 | Income（选错） |

**5. 常见陷阱**

1. $\epsilon$ 里用自然对数 $\ln$，信息增益里用 $\log_2$。两者不能混用。
2. 先用新记录**更新计数器和 $N$**，再算 $\epsilon$ 和 Gain。
3. 分裂条件比较的是“最大减第二大”与 $\epsilon$，而且是严格大于；不满足就**不分裂**。
4. 类别数 $c>2$ 时 $R=\log_2 c\neq1$，公式里的 $R^2$ 不能丢。
5. $c$ 是**目标属性**的类别个数。
6. 用计数器算 $\text{Info}(T_v)$ 时，分母是 $\lvert T_v\rvert$（该取值的点数），不是 $N$。
7. 新叶子的 storage 从 0 开始，因为父节点的计数器无法推出子集内其他属性的分布。
8. Slide 12 的计数器是动画遗留，与那页的 Gain 数字不对应；Slide 23 “8 个点就分裂”也只是示意。
9. $\delta$ 小表示要求高，$\epsilon$ 会变大，需要更多数据才会分裂。

**6. 与其他章节的联系**

- **L08 Classification**：ID3、熵、信息增益，以及同一个 Race/Income/Child/Insurance 例子（[L08 Slide 12](lectures/L08-classification.md#s12) 起）。Hoeffding 树就是“流式 ID3”。
- **L05 Other Clustering**：BIRCH 与 CF $\langle n,LS,SS\rangle$（[L05 Slide 14](lectures/L05-other-clustering.md#s14) 起）。本章 Slide 3 直接引用它的两个优点。
- **L13 Data Stream**：数据流的特点与 Entire / Sliding Window 两种模型（[L13 Slide 5](lectures/L13-data-stream.md#s5)–[Slide 8](lectures/L13-data-stream.md#s8)）；Sticky Sampling 同样用“置信度 $1-\delta$”的概率保证，Lossy Counting 则是 100% 确定的。本章的 Hoeffding 树和 Sticky Sampling 一样，是**以高概率正确**的算法。
- **通用思想**：数据流算法 = **只存可增量更新的摘要统计量**（CF、计数器）+ **用概率界控制近似误差**（$\epsilon$、$\delta$）。

## L15 · Web 数据库 (Web Databases)

[→ 回到 L15 讲义](lectures/L15-web-databases.md)

**一、核心公式表**

| 内容 | 公式 / 规则 | 出处 |
|---|---|---|
| authority 定义 | $a(v)=\sum_{u\to v}h(u)$（指向 $v$ 的网页的 hub 之和） | [Slide 7](lectures/L15-web-databases.md#s7) |
| hub 定义 | $h(v)=\sum_{v\to u}a(u)$（$v$ 指向的网页的 authority 之和） | [Slide 7](lectures/L15-web-databases.md#s7) |
| 邻接矩阵 | $M_{ij}=1$ 当且仅当 $i\to j$（行 = from，列 = to） | [Slide 12](lectures/L15-web-databases.md#s12) |
| HITS 矩阵式 | $h=Ma$，$a=M^Th$ | [Slides 12–13](lectures/L15-web-databases.md#s12) |
| HITS 迭代式 | $h=MM^Th$，$a=M^TMa$ | [Slide 14](lectures/L15-web-databases.md#s14) |
| HITS 归一化 | 每轮把向量缩放到“各分量之和 = 网页个数” | [Slide 16](lectures/L15-web-databases.md#s16) |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from，行 = to），每列和为 1 | [Slide 22](lectures/L15-web-databases.md#s22) |
| 基本 PageRank | $r=Mr$，初值 $(1,1,1)^T$，总和自动保持为 3 | [Slide 23](lectures/L15-web-databases.md#s23) |
| 带 taxation 的 PageRank | $r=0.8Mr+c$，$c=(0.2,0.2,0.2)^T$，总和仍为 $0.8\times3+0.6=3$ | [Slide 28](lectures/L15-web-databases.md#s28) |

**二、课件例子的答案（背下来用于自查）**

| 例子 | N | MS | A |
|---|---|---|---|
| HITS hub（[Slide 16](lectures/L15-web-databases.md#s16)） | 1.5 | 0.402 | 1.098 |
| HITS authority（[Slide 17](lectures/L15-web-databases.md#s17)） | 1.098 | 1.098 | 0.804 |
| hub + authority（[Slide 18](lectures/L15-web-databases.md#s18)） | 2.598 | 1.500 | 1.902 |
| PageRank $r=Mr$（[Slide 23](lectures/L15-web-databases.md#s23)） | 1.2 | 0.6 | 1.2 |
| spider trap $r=Mr$（[Slide 26](lectures/L15-web-databases.md#s26)） | 0 | 3 | 0 |
| spider trap $r=0.8Mr+c$（[Slide 29](lectures/L15-web-databases.md#s29)） | 7/11 ≈ 0.636 | 21/11 ≈ 1.909 | 5/11 ≈ 0.455 |

**三、算法步骤清单**

```text
HITS
Step 1 Sampling:
  root set   = pages containing the query terms
  link pages = pages linking to a root page, or linked from a root page (one hop only)
  base set   = root set ∪ link pages
Step 2 Iteration (on the base set):
  1. adjacency matrix M (row = from, column = to)
  2. compute MM^T and M^T M
  3. h = a = (1, ..., 1)
  4. repeat: h <- MM^T h ; a <- M^T M a ;
             scale each vector so that its elements sum to n (number of pages)
     until convergence
  5. rank by hub, by authority, or by hub + authority

PageRank
  1. stochastic matrix M: column j = out-links of page j, each 1/out-degree(j)
  2. r = (1, ..., 1)
  3. repeat r <- M r   (or r <- 0.8 M r + c, c = (0.2, ..., 0.2)) until convergence
  4. rank pages in descending order of r
  (fixed point: solve r = Mr together with sum(r) = n, or solve r = 0.8Mr + c directly)
```

**四、关键英文定义（考场原句）**

- *HITS is a ranking algorithm which ranks hubs and authorities. Each page has an authority weight $a(v)$ and a hub weight $h(v)$.*
- *A good authority has many edges from good hubs; a good hub has many outgoing edges to good authorities.*
- *Root set: all webpages that contain the query terms. Link pages: pages with a hyperlink to some page in the root set, or pages that some page in the root set links to. Base set: all pages found.*
- *Disadvantage of HITS: there are two concepts (hubs and authorities), so we do not know which one is more important for ranking. PageRank involves only one concept.*
- *Stochastic matrix: entry $(i,j)$ is $1/\text{out-degree}(j)$ if page $j$ links to page $i$, otherwise 0; each column sums to 1.*
- *Spider trap: a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web. Solution: $r=0.8Mr+c$.*

**五、常见陷阱**

1. 邻接矩阵是**行 = from**，随机矩阵是**列 = from**。两个都叫 $M$，但不是同一个矩阵。
2. HITS：hub 用 $MM^T$，authority 用 $M^TM$，不要对调。
3. HITS 归一化是“**和 = 网页数**”，不是和 = 1。
4. 迭代表里 Iteration 1 = 初始值 $(1,1,1)$。
5. 要迭代到收敛。有的网页即使有入链，最终值也可能是 0（2026 HW3 Q4）。
6. $r=Mr$ 要加上“总和 = 网页数”才能解出唯一值；$r=0.8Mr+c$ 本身就有唯一解。
7. 证明总和守恒的关键是 **每列之和为 1**，要按列归并；$c$ 的分量之和是 0.6。
8. HITS 例子的图（有 N → MS）和 PageRank 例子的图（没有 N → MS）不同。
9. 课件 [Slide 23](lectures/L15-web-databases.md#s23) 标为 Iteration 5 的列实际是第 6 次迭代，真正的第 5 列是 (1.25, 0.6875, 1.0625)。
10. Spider trap 是“组外没有出链”，可以是多个网页组成的一组；完全没有出链的 dead end 是另一回事（补充）。

**六、与其他章节的联系**

- [L16 图的高级话题](lectures/L16-graph-advanced.md)：随机游走、hitting time、commute time、personalized PageRank 都要用到本章的**列随机矩阵**（2022 Final Q7(a) 要求写出随机矩阵，约定与本章相同）。
- L17 GNN：每个节点从邻居收集信息、迭代更新，与 HITS / PageRank“从邻居累加分数”的思路相通（补充）。
- 线性代数视角（补充）：HITS 是对 $MM^T$、$M^TM$ 做**幂迭代**求主特征向量；PageRank 求的是随机矩阵特征值 1 对应的特征向量（马尔可夫链的平稳分布）。

## L16 · 图：高级专题 (Graph – Advanced Topics)

[→ 回到 L16 讲义](lectures/L16-graph-advanced.md)

**1. 本章结构一览**

```text
Graph – Advanced Topics
├── 1. Graph：节点 + 边 + 关键词；应用：蛋白质相互作用、分子、社交网络
├── 2. Similarity（定义在两个对象之间）
│   ├── Instance 1：Node ↔ Node（同一张图中）
│   │   ├── ① Shortest distance
│   │   ├── ② Random walk distance：a. Hitting time  b. Commute time  c. Personalized PageRank
│   │   └── ③ Vertex embedding distance
│   └── Instance 2：Graph ↔ Graph（两张图之间）
│       ├── ① Maximum common subgraph (MCS)
│       ├── ② Graph edit distance (GED)
│       └── ③ Graph embedding distance
├── 3. Graph partitioning：按切边数和/或各分区工作量来切
└── 4. GNN → 下一讲 L17
```

**2. 公式与定义表**

| 概念 | 定义 / 公式 | 类型 | 本章例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数（BFS） | 距离 | a–e：2（a→d→e） |
| Hitting time $H(a,e)$ | a 到 e 随机路径长度的期望：$\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | $(3+2+3)/3=2.67$；2022 有向图：2.5 和 3 |
| Commute time | $\text{CT}(a,e)=H(a,e)+H(e,a)$ | 距离，对称 | 本图 $16/3\approx 5.33$；2022：$2.5+3=5.5$ |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性；补充：$\mathbf{r}=0.8M\mathbf{r}+0.2\mathbf{s}$，取 $r_e$ | **相似度**（越大越像） | 补充：≈ 0.114 |
| Vertex embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_i(x_{a,i}-x_{e,i})^2}$ | 距离 | 2022：$\sqrt{0.52}=0.721110$；2026 笔记：$\sqrt{0.03}\approx 0.1732$ |
| MCS | 两图共有的最大（带标签同构的）子图 | **相似度**（越大越像） | 相同图：7 节点 8 边；改 1 个关键词：6 节点 5 边 |
| Graph edit distance | 把 $G_1$ 变成 $G_2$ 的最少编辑操作数（增删节点/边、改标签） | 距离 | 相同：0；改 1 个关键词：1 |
| Graph embedding distance | 两个 $d$ 维图嵌入向量的距离（图嵌入由节点嵌入读出，如 avg/max） | 距离 | 需给定向量 |
| Edge cut | 两端分属不同分区的边数 | 划分的评价标准 | 课件划分 {a,b,d,f} / {c,e,g}：切边 3，节点数 4 : 3 |

**3. 手算步骤清单**

```text
Hitting time H(u, v)：
  1. 从 u 出发，列出所有走到 v 的随机路径（无向图沿邻居走、有向图沿出边走，不走回头路）
  2. 每条路径概率 = 沿途每一步 1/(可选邻居数) 的乘积；核对概率和 = 1
  3. H(u, v) = Σ 概率 × 路径长度（长度 = 边数）
Commute time：分别算 H(u, v) 和 H(v, u)，相加（有向图不能直接 ×2）
Embedding distance：对应分量相减 → 平方 → 求和 → 开根号
GED：找最佳对应 → 数需要的增/删/改标签操作 → 论证不能更少
Graph partitioning：数割边（两端在不同分区）+ 比较各分区工作量
```

**4. 关键英文表述**

- *Similarity is defined based on two objects. In graph data there are two instances: similarity between two nodes, and similarity between two graphs.*
- *The hitting time from node a to node e is the expected length of a random path from node a to node e.*
- *The commute time between a and e is the sum of the hitting time from a to e and the hitting time from e to a.*
- *Personalized PageRank is the likelihood that a random walker walks from a to e.*
- *Each vertex (graph) is associated with a d-dimensional vector called a vertex (graph) embedding; we use these vectors to compute the distance.*
- *The graph edit distance is the minimum number of edit operations needed to transform one graph into another.*
- *Graph partitioning divides a graph into a number of partitions; the cut is based on the number of edges and/or the workload of each partition.*

**5. 常见陷阱**

1. 路径长度 = **边数**，不是节点数（a→d→e 长度 2）。
2. hitting time **有方向**；有向图中 $H(a,e)\neq H(e,a)$（2022：2.5 vs 3）。commute time 对称。
3. 期望要按**概率加权**。课件例子恰好等概率，所以等于简单平均；中途有分叉时不能直接除以路径条数。
4. 课件的 hitting time 是“随机路径期望长度”的简化版（本图 2.67），与教科书严格定义（本图 48/7 ≈ 6.86）不同。考试按课件算。
5. 方向别弄反：shortest distance、hitting time、commute time、embedding distance、GED 都是**越小越像**；personalized PageRank、MCS 是**越大越像**。
6. 欧氏距离最后要开根号；负数平方后是正数。
7. GED 是**最少**操作数，并且改标签算 1 次操作（课件 GED = 1）。
8. “GED” 在课件里同时指 Graph Edit Distance 和 Graph Embedding Distance，答题写全称。
9. 图划分不能只看切边数，还要看 workload 均衡。

**6. 与其他章节的联系**

| 章节 | 联系 |
|---|---|
| [L15 Web 数据库](lectures/L15-web-databases.md#s22) | 随机矩阵、PageRank 迭代 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$。随机游走类相似度（尤其 personalized PageRank）是同一个模型；2022 Final Q7(a) 要先写随机矩阵 |
| [L17 图神经网络](lectures/L17-gnn.md) | GNN 学习节点嵌入（第 15 页）、读出得到图嵌入（第 21 页）；2022 Final Q7(e) 用 GCN 更新嵌入后再算距离 |
| [L04 聚类](lectures/L04-clustering.md) | 欧氏距离；有了节点相似度/嵌入，就可以对图中节点做聚类 |
| [L18 向量数据库](lectures/L18-vector-db.md) | 节点/图嵌入是向量，相似节点/图的查找就是向量最近邻搜索 |

## L17 · 图神经网络 (Graph Neural Network)

[→ 回到 L17 讲义](lectures/L17-gnn.md)

**1. 公式表**

| 名称 | 公式 |
|---|---|
| LeakyReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=m\cdot\text{net}$（$\text{net}<0$），$m$ 为小正数 |
| softmax | $\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}$ |
| 读出 readout | $z_G=R(\{x_i^{(l)}\mid i\text{ is a node}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| 聚合 aggregate | $\text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\})$ |
| 更新 update | $x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$ |
| MPNN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}]$；$U$ 为神经网络 |
| GCN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GAN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；$\alpha_{ja}^{(l)}=\operatorname{softmax}(\operatorname{LeakyReLU}((u^{(l)})^{T}[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}]))$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GraphSAGE | $\text{agg}_a^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}x_j^{(l-1)}$（$N(a)$ 为采样邻居）；$x_a^{(l)}=\sigma(W\cdot\text{agg}_a^{(l)})$ |
| RecGNN (GGNN) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}Wx_j^{(l-1)}$（无归一化）；$x_a^{(l)}=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$；各层共用 $A$、$U$ |

**2. 手算一层 GNN 的标准步骤**

1. 写出目标节点的邻居集合 $N(a)$（有向图取入邻居），以及要用到的度 $\lvert N(j)\rvert$、$\lvert N(a)\rvert$；
2. 确认模型的求和 / 平均范围：GCN、MPNN、RecGNN 用 $N(a)$；GAN、GraphSAGE 用 $N(a)\cup\{a\}$（GraphSAGE 还要按采样数取子集）；
3. 先算好每个需要的 $W x_j$（矩阵乘向量，“行 · 列”）；
4. 算每个邻居的系数：GCN 用 $1/\sqrt{\text{度}\times\text{度}}$；GAN 用拼接 → 与 $u$ 点积 → LeakyReLU → softmax；GraphSAGE 用 $1/(\lvert S(a)\rvert+1)$；RecGNN 系数为 1；
5. 加权求和得到 $\text{agg}_a^{(l)}$；
6. 按模型做更新：$\sigma(\text{agg})$、$\sigma(W\cdot\text{agg})$ 或 GRU，$\sigma$ 逐分量计算；
7. 若题目接着问距离，就对两个新嵌入算欧氏距离；若问图嵌入，就做 readout。

**3. 关键英文表述**

- *A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*
- *Node-level task: predict whether a node is in one group. Edge-level task: predict whether two nodes are connected with strong strength. Graph-level task: predict whether a whole graph belongs to one category.*
- *Three types of embedding: node embedding, edge embedding, graph embedding.*
- *Initially, each node has an initialized embedding vector (the feature vector or a randomized vector); after each layer, the embedding of each node is updated.*
- *Readout: z_G = R({x_i^(l) | i is a node}); R could be max, min, avg or a neural network.*
- *Each node embedding is updated with an aggregate operation A^(l) and an update operation U^(l) according to the neighborhood of the node.*
- *GCN vs GAN: (1) fixed weight from degrees vs learnable attention weight; (2) no weight to itself vs a weight to itself.*
- *GraphSAGE is scalable due to its sampling technique (a user parameter specifies the number of sampled neighbors).*
- *RecGNN vs GCN: (1) same module in all layers vs different modules; (2) no normalization vs degree normalization.*
- *GGNN is an instance of RecGNN that uses GRU in the update operation.*

**4. 常见陷阱**

- LeakyReLU 的 $m$ 是**小正数**；net < 0 时输出是小的负数。
- softmax 的分母包含所有项（GAN 中包括 $j=a$ 自己）；先 LeakyReLU 再 softmax。
- 拼接 ‖ ≠ 加法；拼接顺序按课件：MPNN 是 $x_j\,\Vert\,x_a$，GAN 是 $Wx_a\,\Vert\,Wx_j$。
- GCN **不含自己**，更新不用 $x_a^{(l-1)}$；系数要用**两个**度并开根号。课程版本不加自环。
- GraphSAGE 求平均时分母要 **+1**（算上自己），且只用采样到的邻居。
- RecGNN **没有归一化**；“共用模块”指 $A$、$U$、$W$ 相同，不是指嵌入相同。
- readout 的 max / min / avg 都是**逐维**计算，用的是最后一层的嵌入。
- “GAN” 在本课 = Graph Attention Network，不是生成对抗网络。
- 同一层内所有节点都用**上一层**的嵌入计算（同步更新）。
- 字母 $l$ 既表示总层数，也表示当前层号；小写 l 和数字 1 别混。

**5. 与其他章节的联系**

- **L10 神经网络**：激活函数（sigmoid、tanh、ReLU）、可学习参数、反向传播训练。GNN 的每次更新本质上就是“加权求和 + 激活”。
- **L11 RNN / GRU**：RecGNN 像 RNN 一样在各层共用模块；GGNN 的更新直接调用 GRU。
- **L15 网页数据库**：web data 是 GNN 的典型应用。补充：PageRank 的迭代 $r\leftarrow Mr$ 也是“每个网页从入链邻居收集按出度归一化的分数”，与 GCN 的“按度归一化地聚合邻居”思想相近。
- **L16 图**：同一张例图；vertex embedding distance 和 graph embedding distance 所用的嵌入就是 GNN 的 $x_v^{(l)}$ 和 $z_G$。2022 Final Q7 把 L16 的随机游走 / 嵌入距离和本章的 GCN 放在同一道大题里考。
- **L18 向量数据库**：GNN 等模型产出的嵌入向量，正是向量数据库存储和做相似度检索的对象。

## L18 · 向量数据库 (Vector Database)

[→ 回到 L18 讲义](lectures/L18-vector-db.md)

**1. 公式表**

| 内容 | 公式 / 结论 | 课件例子 |
|---|---|---|
| 单个向量大小 | $D\times4$ bytes（float32，每维 32 bits） | 1024 维 → 4096 B（[S8](lectures/L18-vector-db.md#s8)） |
| 数据库大小 | $N\times D\times4$ bytes | $10^9\times10^3\times4\text{ B}=4$ TB（[S7](lectures/L18-vector-db.md#s7)） |
| 欧氏距离 | $d(\mathbf{o},\mathbf{q})=\sqrt{\sum_{i}(o_i-q_i)^2}$ | $\sqrt{(2-0)^2+(2-1)^2}=\sqrt5$（[S13](lectures/L18-vector-db.md#s13)） |
| 压缩率 | 原始大小 / 量化后大小（单位统一成 bits） | 4096 B / 128 B = 32x（[S8](lectures/L18-vector-db.md#s8)） |
| 表示 $K$ 个取值所需 bits | $\lceil\log_2K\rceil$ | 4 个取值 → 2 bits（[S11](lectures/L18-vector-db.md#s11)） |
| SQ 压缩率 | 每维 $b$ bits：$32/b$，每维 $2^b$ 个取值 | 2 bits/维 → 16x（[S12](lectures/L18-vector-db.md#s12)） |
| PQ code 长度 | $M\log_2k$ bits（$M$ 段，每段 $k$ 个质心） | $k=4$ → 每段 2 bits（[S17](lectures/L18-vector-db.md#s17)） |
| PQ 压缩率 | $\dfrac{32D}{M\log_2k}$（码本不计入） | 2 floats → 2 bits = 32x（[S17](lectures/L18-vector-db.md#s17)） |
| PQ 估计距离（Option 2 / ADC） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$ | 查表 + 相加，最后开一次根号（[S18](lectures/L18-vector-db.md#s18)） |
| 相对误差 | $\dfrac{\lvert\hat{d}-d\rvert}{d}$，分母为真实距离 | |
| 召回率 | $\dfrac{\lvert R\cap T\rvert}{\lvert T\rvert}$ | PQ 在 MSong 上 < 60%（[S20](lectures/L18-vector-db.md#s20)） |
| RaBitQ 码本 | 超立方体顶点 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，量化 = 取符号 | 3 维 8 个顶点（[S23](lectures/L18-vector-db.md#s23)） |
| RaBitQ 压缩率 | 1 bit/维 → 32x | （[S21](lectures/L18-vector-db.md#s21)、[S23](lectures/L18-vector-db.md#s23)） |
| RaBitQ 误差 | $O(1/\sqrt{D})$（测度集中） | （[S26](lectures/L18-vector-db.md#s26)，原图被遮挡，推测） |

**2. 三种量化方法对比**

| | SQ | PQ | RaBitQ |
|---|---|---|---|
| 码本 | 均匀网格的格点 | 每段 k-means 的质心 | 随机旋转后的超立方体顶点（单位球面上） |
| 是否利用数据分布 | 否 | **是**（核心思想） | 否（靠归一化 + 随机旋转） |
| 存储的 code | 每维的整数坐标 | 每段最近质心的 ID | 每维的符号位 |
| 每向量 bits | $bD$ | $M\log_2k$ | $D$（1 bit/维） |
| 课件例子压缩率 | 16x（2 bits/维） | 32x（2 floats → 2 bits） | 32x |
| 距离计算加速方式 | 整数运算 | 查表复用 + 加法 | 只用加法 / 位运算；直接用原始 query |
| 理论保证 | 课件未讨论 | **无** | **有**（渐近最优） |
| 擅长 | 低压缩率 | 高压缩率 | 所有压缩率 |

**3. PQ 计算题标准步骤（2026 HW3 Q5 / Ex.13 Q1 模板）**

```text
(a)(b) 对每一段分别做 k-means（k 由题给）：
       写出初始质心 → 计算各点到各质心的平方距离 → 分配 → 求均值更新质心
       → 重复直到分组不变；按题目约定给簇编号（如“第一个坐标较小的为第一个簇”）
(c)    每个点的 PQ code = (段1 的簇号, 段2 的簇号, ...)
(d)    原始大小 = 维数 × 4 bytes × 8 = ? bits；code = 段数 × log2(k) bits；
       压缩率 = 原始 bits / code bits（码本不计）
(e)(i)   原始距离：直接对两个原始向量算欧氏距离
(e)(ii)  估计距离：查询 q 保持原始坐标，数据点 o 每段换成其所属质心；
         各段平方距离相加，最后开一次根号
(e)(iii) 相对误差 = |估计 − 原始| / 原始 × 100%
```

**4. 关键英文定义**

- *Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
- *Vector quantization: transforming a raw vector into a quantized vector such that the total error of the transformation is as small as possible; usually the quantized vector is smaller than the raw vector.*
- *Codebook: the mapping from a raw vector to its quantized vector (the set of representative vectors).*
- *Scalar quantization: each dimension is divided into a number of intervals (a grid); a vector is mapped to the closest grid point and its integer-valued coordinates are used as the code.*
- *Product quantization: split a vector into segments; for each segment, the codebook is the set of centroids produced by k-means and the code is the ID of the closest centroid (code length $\log_2 k$ per segment).*
- *RaBitQ: normalize vectors onto the unit sphere, use the vertices of a randomly rotated hypercube as the codebook, 1 bit per dimension (32x), with a theoretical error bound of $O(1/\sqrt{D})$.*

**5. 常见陷阱**

- 压缩率忘记把 bytes 换成 bits（16 B = 128 bits，不是 16）。
- $\log k$ 是以 2 为底；$k=2$ 时每段 1 bit。
- PQ 每段**各自**做 k-means，有各自的码本；不同段里相同的簇号不是同一个质心。
- 估计距离：查询用**原始**坐标（Option 2），各段平方距离**先相加再开根号**。
- 相对误差的分母是**真实距离**。
- 压缩率一般**不计码本**的存储（码本全库共享）。
- SQ 压缩率 = 32 / 每维 bits，与格点个数无直接关系。
- “SQ 低压缩率好、PQ 高压缩率好、RaBitQ 全面更好”，不要把 SQ / PQ 的优劣说反。
- PQ 的弱点是“没有理论保证”；RaBitQ 的卖点是“有理论误差界 + 全压缩率最优”。

**6. 与其他章节的联系**

- **L04 聚类**：PQ 码本就是每段 k-means 的质心，k-means 的分配/更新步骤直接复用（[L04 Slide 7](lectures/L04-clustering.md#s7)）。
- **L16 / L17**：顶点嵌入、图嵌入就是“对象 → 向量”，这些向量正是向量数据库要存、要检索的东西。
- **L08 等分类章节**：kNN 等基于距离的方法都依赖最近邻搜索；向量量化让它们在海量数据上可行。

## L19 · 高级专题 (Advanced Topics)

[→ 回到 L19 讲义](lectures/L19-advanced-topics.md)

**本章地图（第 2–11 页的每个前沿问题 → 课程章节）**

| 页 | 方向 | 课件上的问题 | 对应章节 / 关键词 |
|---|---|---|---|
| [2](lectures/L19-advanced-topics.md#s2) | Association | How to represent frequent itemsets? (maximal / regular itemsets) | [L02](lectures/L02-association-rules.md)、[L03](lectures/L03-fp-tree.md)；Property 1；极大 / 闭频繁项集 |
| [2](lectures/L19-advanced-topics.md#s2) | Clustering | How to perform subspace clustering? (find interesting subspaces) | [L07](lectures/L07-subspace-clustering.md)；dense unit、entropy $\le\omega$、向下封闭 |
| [3](lectures/L19-advanced-topics.md#s3) | Classification | How to train a group of classifiers (ensemble)? (multi-task learning) | [L08](lectures/L08-classification.md)–[L11](lectures/L11-rnn.md)；多数投票；共享隐藏层 |
| [3](lectures/L19-advanced-topics.md#s3) | Data Warehouse | Data warehouse over other data types (graph data)? | [L12](lectures/L12-data-warehouse.md)；data cube、视图格、图汇总 |
| [4](lectures/L19-advanced-topics.md#s4) | Data Streams | New data mining tasks over data streams? | [L13](lectures/L13-data-stream.md)、[L14](lectures/L14-other-data-stream.md)；滑动窗口 skyline |
| [4](lectures/L19-advanced-topics.md#s4) | Web DB | Name ambiguation（同名消歧） | [L15](lectures/L15-web-databases.md)、[L04](lectures/L04-clustering.md)；“Wei WANG” |
| [5](lectures/L19-advanced-topics.md#s5) | Decision-Making | Pattern-based mining: skyline, periodic patterns | 历年 Final 必考 skyline（补充讲解） |
| [6](lectures/L19-advanced-topics.md#s6) | Social Network / Privacy | How people are connected? / How to protect privacy? | [L16](lectures/L16-graph-advanced.md)、[L17](lectures/L17-gnn.md)；去名不够、泛化、k-anonymity |
| [7](lectures/L19-advanced-topics.md#s7) | Graph Data / Deep Learning | Analyze graphs meaningfully? / DL applications? | [L10](lectures/L10-neural-network.md)、[L11](lectures/L11-rnn.md)、[L16](lectures/L16-graph-advanced.md)、[L17](lectures/L17-gnn.md) |
| [8](lectures/L19-advanced-topics.md#s8)–[9](lectures/L19-advanced-topics.md#s9) | Chatbot | A program / AI which conducts a conversation | RNN 序列建模；Georgia Tech 机器人助教 |
| [10](lectures/L19-advanced-topics.md#s10)–[11](lectures/L19-advanced-topics.md#s11) | Picture Description | 图片 → 一句描述 | CNN + RNN（image captioning） |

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

- [Slide 2](lectures/L19-advanced-topics.md#s2) ← [L02 Slide 23](lectures/L02-association-rules.md#s23)（Property 1）、[L07 Slide 14](lectures/L07-subspace-clustering.md#s14)、[L07 Slide 47](lectures/L07-subspace-clustering.md#s47)（向下封闭性质）；
- [Slide 3](lectures/L19-advanced-topics.md#s3) ← [L08](lectures/L08-classification.md)（决策树路径读取、[L08 Slide 56](lectures/L08-classification.md#s56) 多数投票）、[L10](lectures/L10-neural-network.md)（共享隐藏层）、[L12](lectures/L12-data-warehouse.md)（数据立方体）；
- [Slide 4](lectures/L19-advanced-topics.md#s4) ← [L13](lectures/L13-data-stream.md)（滑动窗口）、[L15](lectures/L15-web-databases.md)（HITS 查询 “Raymond Wong” 的同名问题）、[L04](lectures/L04-clustering.md)（聚类做消歧）；
- [Slide 5](lectures/L19-advanced-topics.md#s5) ← [L07](lectures/L07-subspace-clustering.md)（子空间思想）、[L13](lectures/L13-data-stream.md)（滑动窗口），以及历年 [2019 Final](papers/final-2019.md)、[2020 Final](papers/final-2020.md)、[2022 Final](papers/final-2022.md) 的 skyline 题；
- [Slides 6–7](lectures/L19-advanced-topics.md#s6) ← [L16](lectures/L16-graph-advanced.md)、[L17](lectures/L17-gnn.md)；
- [Slides 8–11](lectures/L19-advanced-topics.md#s8) ← [L10](lectures/L10-neural-network.md)、[L11](lectures/L11-rnn.md)（序列生成）。
