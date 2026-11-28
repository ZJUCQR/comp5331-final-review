# L01 · 课程概览 (KDD Overview)

## 本章导学 { #intro }

本学期共 **8 大主题 (Major Topics)**，每个主题用一个迷你例子说明它要解决什么问题。

**8 大主题分三类**：

| 类别 | 主题 | 一句话 |
|---|---|---|
| 挖什么（挖掘任务） | 1. Association、2. Clustering、3. Classification | 找“一起出现”的规律 / 无标签分组 / 有标签预测 |
| 怎么快速查（系统） | 4. Data Warehouse | 预先算好汇总结果，查询立刻返回 |
| 在什么数据上挖（数据类型） | 5. Data Streams、6. Web Databases、7. Graph Databases、8. Vector Database | 无限流数据 / 网页 / 图 / 高维向量 |


## 主题 1 · 关联分析 (Association) { #sec-1-association }

### 频繁模式 (Frequent Pattern) { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

顾客购物表：每行是一笔**交易 (transaction)**，每列是一种**商品 (item)**，格子里写了商品名表示买了：

| Customer | Apple | Orange | Milk |
|---|---|---|---|
| Raymond | Apple | Orange | |
| Ada | | Orange | Milk |
| Grace | Apple | Orange | |
| … | … | … | … |

"We are interested in the items/itemsets with frequency >= 2"：只关心**出现次数 ≥ 2** 的单个商品或商品组合。频数：Apple **2**、Orange **3**、Milk **1**、{Apple, Orange} **2**、{Orange, Milk} **1**。频数 ≥ 2 的 Apple、Orange 是 **Frequent Pattern (or Frequent Item)**，{Apple, Orange} 是 **Frequent Pattern (or Frequent Itemset)**。

!!! note "前置知识：项集 (itemset)"
    - **项 (item)**：一种商品；**项集 (itemset)**：若干 item 组成的集合（无顺序）。含 k 个 item 的叫 **k-itemset**；每笔交易本身也是一个项集。
    - **子集**：$X\subseteq T$ 表示 $X$ 的每个元素都在 $T$ 里。
    - 若共有 $n$ 种商品，非空项集一共有 $2^n-1$ 个（每种商品“选 / 不选”两种可能，再去掉“全不选”）。本例 $n=3$，共 $2^3-1=7$ 个。

**频数 = 支持度 (support)**：交易数据库 $D$ 中**包含 $X$ 全部 item** 的交易个数：

$$
\text{sup}(X)=\lvert\{T\in D\mid X\subseteq T\}\rvert
$$

若 $\text{sup}(X)\ge$ 阈值（本页是 2），$X$ 就是**频繁模式 (frequent pattern)**；单个 item 叫 frequent item，多个 item 的组合叫 frequent itemset（L02 里也叫 **large itemset**）。

!!! example "手算：7 个项集的频数（只用表中可见的 3 位顾客）"
    | 项集 | 包含它的顾客 | 频数 | 频数 ≥ 2？ |
    |---|---|---|---|
    | {Apple} | Raymond、Grace | 2 | 是，frequent item |
    | {Orange} | Raymond、Ada、Grace | 3 | 是，frequent item |
    | {Milk} | Ada | 1 | 否 |
    | {Apple, Orange} | Raymond、Grace | 2 | 是，frequent itemset |
    | {Orange, Milk} | Ada | 1 | 否 |
    | {Apple, Milk} | 无 | 0 | 否（课件表中省略） |
    | {Apple, Orange, Milk} | 无 | 0 | 否（课件表中省略） |

    频繁模式恰好是 {Apple}、{Orange}、{Apple, Orange}。

!!! tip "考点"
    - 典型题型：给一张交易表和 support threshold，列出所有 frequent (large) itemsets 及其 support（2019 Q1、Q2，2020 Q1，2022 Q2 都从这一步开始）。
    - 英文定义：*“The support of an itemset X is the number of transactions containing X. X is a frequent (large) itemset if its support is at least the given support threshold.”*

!!! warning "易错点"
    - **“>=” 含等号**：Apple 的频数 2 恰好等于阈值 2，它**是**频繁的。
    - 数项集频数时，交易必须**同时包含**项集里的所有 item（{Apple, Orange} 只数 Raymond 和 Grace，不数只买了 Orange 的 Ada）。
    - 单个 item 也算 pattern（1-itemset）。
    - support 是计数还是比例，看题目给的阈值形式。本例若用比例：Apple 的 support = 2/3 ≈ 66.7%。

### 关联规则与置信度 (Association Rule) { #s15 }

![L01 Slide 15](../assets/slides/L01/s015.jpg){ .slide loading=lazy }

**Association Rule（关联规则）**：

- **Apple → Orange**：100% customers who buy apple will probably buy orange；
- **Orange → Apple**：67% customer who buy orange will probably buy apple。

**Problem: to find all frequent patterns and association rules**：关联分析要找出**所有**频繁模式和关联规则。

**置信度 (confidence)**：规则 $X\Rightarrow Y$（课件写成 X → Y）表示"买了 $X$ 的人很可能也买 $Y$"，$X$、$Y$ 不相交，$X$ 叫前件 (antecedent)，$Y$ 叫后件 (consequent)。置信度 = 包含 $X$ 的交易里也包含 $Y$ 的比例（即条件概率 $P(Y\mid X)=\frac{\#(X\text{ and }Y)}{\#X}$）：

$$
\text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
$$

这里 $X\cup Y$ 是**项集的并**：同时包含 $X$ 和 $Y$ 所有 item 的交易。

!!! example "手算：核对 100% 和 67%"
    **规则 1：Apple → Orange**

    - 分母：买 Apple 的顾客 = Raymond、Grace，$\text{sup}(\{\text{Apple}\})=2$；
    - 分子：其中也买 Orange 的 = Raymond、Grace，$\text{sup}(\{\text{Apple},\text{Orange}\})=2$；

    $$
    \text{conf}(\text{Apple}\Rightarrow\text{Orange})=\frac{2}{2}=100\%
    $$

    **规则 2：Orange → Apple**

    - 分母：买 Orange 的顾客 = Raymond、Ada、Grace，$\text{sup}(\{\text{Orange}\})=3$；
    - 分子：其中也买 Apple 的 = Raymond、Grace（Ada 没买），$\text{sup}(\{\text{Apple},\text{Orange}\})=2$；

    $$
    \text{conf}(\text{Orange}\Rightarrow\text{Apple})=\frac{2}{3}\approx66.67\%\approx67\%
    $$

    **为什么只有这两条规则？** 本例含 ≥ 2 个 item 的频繁项集只有 {Apple, Orange}。一个 k-itemset 能拆出 $2^k-2$ 条规则（前件取任意非空真子集），$k=2$ 时恰好 2 条。

**两个关键观察**

- **方向很重要**：两条规则用的是同一个项集 {Apple, Orange}，规则的 support 都是 $\text{sup}(\{\text{Apple},\text{Orange}\})=2$，但置信度一个 100%、一个 67%，因为**分母是前件的 support**。
- **为什么先看 support 再看 confidence**：规则 Milk → Orange 的置信度是 $\frac{\text{sup}(\{\text{Orange},\text{Milk}\})}{\text{sup}(\{\text{Milk}\})}=\frac{1}{1}=100\%$，看似很强，但只有 Ada 一个人支撑，很可能是巧合。所以 L02 要求“有趣的规则”**同时**满足 support ≥ 阈值、confidence ≥ 阈值；这条规则的 support = 1 < 2，被淘汰。

!!! tip "考点"
    - 计算题：给交易表，求某条规则的 support 与 confidence，并判断是否 “interesting”（2022 Final Q1(a) 的官方答案就是 “Yes. Confidence = 100%” 这种形式）。
    - 课件中的问题定义（L02 会细化成两步）：Step 1 找出所有 large itemsets；Step 2 从中生成 confidence ≥ 阈值的规则。
    - 英文定义：*“The confidence of a rule X → Y is the fraction of transactions containing X that also contain Y, i.e., conf(X → Y) = sup(X ∪ Y) / sup(X).”*

!!! warning "易错点"
    - $X\cup Y$ 不是 “买了 X **或** Y”，而是“**同时**包含 X 和 Y 的全部 item”。
    - 分母是**前件** $X$ 的 support，不是后件 $Y$ 的。Orange → Apple 的分母是 Orange 的 3，不是 Apple 的 2。
    - 四舍五入：2/3 写成 66.67%（或保留分数 2/3），不要写成 66% 或 0.66。

## 主题 2 · 聚类 (Clustering) { #sec-1-clustering }

### 聚类示例：按成绩把学生分组 { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

学生两门成绩，每个学生是平面上的一个点（横轴 Computer，纵轴 History）：

| | Computer | History |
|---|---|---|
| Raymond | 100 | 40 |
| Louis | 90 | 45 |
| Wyman | 20 | 95 |
| … | … | … |

图中明显聚成两团：**Cluster 1**（e.g. High Score in Computer and Low Score in History）、**Cluster 2**（e.g. High Score in History and Low Score in Computer）。**Problem: to find all clusters.**

!!! note "前置知识：欧氏距离 (Euclidean distance)"
    把每个学生看成一个点 $\mathbf{p}=(p_1,p_2)$，$p_1$ 是 Computer 分，$p_2$ 是 History 分。两点间的直线距离（勾股定理）就是**欧氏距离**：

    $$
    d(\mathbf{p},\mathbf{q})=\sqrt{(p_1-q_1)^2+(p_2-q_2)^2}
    $$

    推广到 $m$ 维：$d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i=1}^{m}(p_i-q_i)^2}$。距离越小，两个点越"相似"。

!!! example "手算：为什么 Raymond、Louis 在 Cluster 1，Wyman 在 Cluster 2"
    $$
    \begin{aligned}
    d(\text{Raymond},\text{Louis})&=\sqrt{(100-90)^2+(40-45)^2}=\sqrt{100+25}=\sqrt{125}\approx11.18\\
    d(\text{Raymond},\text{Wyman})&=\sqrt{(100-20)^2+(40-95)^2}=\sqrt{6400+3025}=\sqrt{9425}\approx97.08\\
    d(\text{Louis},\text{Wyman})&=\sqrt{(90-20)^2+(45-95)^2}=\sqrt{4900+2500}=\sqrt{7400}\approx86.02
    \end{aligned}
    $$

    Raymond 与 Louis 只相距约 11.18，而他们离 Wyman 都有 86–97，所以 Raymond、Louis 属于同一簇（Computer 高、History 低 → Cluster 1），Wyman 属于另一簇（History 高、Computer 低 → Cluster 2）。

- 聚类是**无监督 (unsupervised)** 的：数据里**没有**类标签，算法只根据相似度（距离）分组；"Cluster 1 = 计算机高分组"这样的名字是事后由人解释的。
- 好的聚类：**簇内距离小**，**簇间距离大**。簇的个数事先通常不知道（L04 的 k-means 要预先给 k；dendrogram 可在不同高度切出不同个数的簇）。

!!! tip "考点"
    - 计算题（L04 起）：给若干点的坐标，按某种距离 / linkage 做 dendrogram 或 k-means（2019 Q4，2020 Q3、Q5）。第一步永远是**正确算距离**。
    - 英文定义：*“Clustering groups data points into clusters so that points in the same cluster are similar (close) to each other while points in different clusters are dissimilar (far apart). It is unsupervised: no class labels are given.”*

!!! warning "易错点"
    - 欧氏距离要**先平方再求和再开方**；$(40-45)^2=25$，负号平方后消失。
    - 不要把聚类与分类混为一谈：聚类没有训练标签（见 [分类示例：用决策树预测是否买保险](#s19) 的对比表）。

## 主题 3 · 分类 (Classification) { #sec-1-classification }

### 分类示例：用决策树预测是否买保险 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

新人：

| Race | Income | Child | Insurance |
|---|---|---|---|
| white | high | no | **?** |

Race、Income、Child 是**输入属性**，Insurance 是要预测的**目标属性**。**决策树 (Decision tree)**：

```text
                    root
          child=yes /    \ child=no
                   /      \
   [100% Yes, 0% No]     (node)
               Income=high /   \ Income=low
                          /     \
          [100% Yes, 0% No]     [0% Yes, 100% No]
```

!!! note "前置知识：树的术语"
    - **根 (root)**：最上面的起点；
    - **内部结点 (internal node)**：对某个属性做测试（如 “Child 是 yes 还是 no？”）；
    - **分支 (branch / edge)**：测试的一个取值（如 child=no）；
    - **叶子 (leaf)**：不再分裂的终点，写着到达这里的训练记录中各类别的比例，预测时取占多数的类别；
    - 从根走到叶子的一条路线叫一条**路径 (path)**，对应一条 “if … and … then …” 规则。

!!! example "手算：沿树预测这个人"
    1. 从 root 开始，测试 Child：这个人 Child = **no** → 走右分支；
    2. 到达内部结点，测试 Income：Income = **high** → 走左分支；
    3. 到达叶子 “100% Yes, 0% No” → **预测 Insurance = Yes**。

    对应规则：*if child = no and income = high then insurance = yes*。注意 **Race 根本没被用到**：这棵树认为只看 Child 和 Income 就足够了。

这棵树由带标签的**训练集 (training set)** 学出（训练数据见 [L08](L08-classification.md)），要预测的这个人叫**测试集 (test set)**。为什么先按 Child 分：L08 用**熵 / 信息增益**（ID3）或 Gini（CART）选"最能把类别分干净"的属性。

**分类 vs 聚类（必背对比）**

| | 分类 Classification | 聚类 Clustering |
|---|---|---|
| 训练数据有无标签 | **有**（如 Insurance 列） | **无** |
| 学习类型 | 有监督 (supervised) | 无监督 (unsupervised) |
| 类别 | 事先给定（yes / no） | 事先未知，由算法发现 |
| 目标 | 预测新记录的类别 | 把相似的点分成组 |
| 本讲例子 | 预测某人是否买保险 | 按成绩把学生分两组 |

!!! tip "考点"
    - 简答题：*“What is the difference between classification and clustering?”* 标准答法：*“Classification is supervised: it learns a model from a training set whose records have known class labels, and predicts the class label of new records. Clustering is unsupervised: there are no class labels; it groups similar data points into clusters.”*
    - 计算题：给一棵树或训练集，对一条新记录走路径给出预测。

!!! warning "易错点"
    - 叶子里的百分比是**到达该叶子的训练记录**中各类所占比例，不是全体数据的比例。
    - 预测时要严格按树的测试顺序走，不在树里的属性（本例的 Race）直接忽略。

## 主题 4 · 数据仓库 (Data Warehouse) { #sec-1-data-warehouse }

### 为什么需要数据仓库：用预计算换速度 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

- **没有数据仓库**：Users 向 Databases 发 Query，现场计算："Need to wait for a long time (e.g., 1 day to 1 week)"。
- **有数据仓库**：数据先导入 **Data Warehouse**，存的是 **Pre-computed results（预先算好的结果）**，查询立刻返回。

粗粒度的查询可以由细粒度的预计算结果再汇总得到（例如各 part 的总价相加得到全部总价），这是 L12 "view lattice（视图格）" 的核心思想。

- 优点：**Fast Query Response（查询响应快）**。数据仓库又称 **OLAP (Online Analytical Processing，联机分析处理)**，许多公司用它做业务分析。
- 代价：预计算结果要占**存储空间**，而且原始数据更新后要**维护（刷新）**。如果把所有可能的组合（如 part、supplier、customer 的各种分组）都预先算好，空间会爆炸（L12：“Suppose we materialize all views. This wastes a lot of space.”）。所以 L12 研究：**只能物化 k 个视图时，选哪 k 个能让查询总成本降得最多？**（贪心算法 Greedy，用 Gain 衡量收益）。

!!! tip "考点"
    - 历年必考：2019 Q8（表 T(part, supplier, customer, price) 上的 6 个查询）、2020 Q4（查询格上的成本）、2022 Q6（Gain 的性质）。
    - 简答题：*“Why do we need a data warehouse?”* 标准答法：*“Answering analytical queries directly on the operational databases may take a long time (e.g., 1 day to 1 week). A data warehouse stores pre-computed (materialized) results so that queries can be answered quickly (fast query response). The cost is extra storage and maintenance, so we usually materialize only a selected set of views.”*

!!! quote "2026 课上老师补充（9 Sept）"
    板书：一张标注 **stored** 的"问题—答案"清单（q1: to find a list of students living in UST → a1: Ray, Peter, Mary；…；q1000 → a1000）。数据仓库事先把预计会被问到的查询的答案算好并存起来，用户提问时直接读取，不必等原始数据库现场计算。

    **英文考场表述**：*A data warehouse stores pre-computed answers (materialized results) of queries, so that users can obtain the answers directly from the warehouse instead of waiting for the query to be computed over the original databases.*

## 主题 5 · 数据流上的数据挖掘 (Data Mining over Data Streams) { #sec-1-data-streams }

### 静态数据上的挖掘 (Data Mining over Static Data) { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

Association、Clustering、Classification 默认在**静态数据 (static data)** 上做：Static Data → 挖掘算法 → Output (Data Mining Results)。

**静态数据**：数据量有限、已全部存好、挖掘期间不变，所以算法可以**反复扫描**数据库（如 Apriori 每层扫一次，FP-tree 扫两次），结果可以是**精确的 (exact)**。

### 数据流上的挖掘 (Data Mining over Data Streams) { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

同样是 Association、Clustering、Classification，但输入变成源源不断的 **Unbounded Data（无界数据）**，要求 **Real-time Processing（实时处理）**。

**为什么难**：

- **数据无界**：不可能把所有数据存下来，只能在**有限内存**里保留摘要；
- **只能看一遍 (one pass)**：数据点来了就处理，过去的数据通常无法再读一次；
- **实时**：随时都要能给出当前的挖掘结果，处理每个点必须很快；
- 因此常常接受**近似答案 (approximate answer)**，但要有误差保证（例如 L13 的 Lossy Counting 引入误差参数 ε，保证在已处理 N 个数据点后，每个 item 的估计频数与真实频数之差不超过 εN）。

| | 传统数据挖掘 Traditional | 数据流挖掘 Data Stream Mining |
|---|---|---|
| 数据类型 | 有限大小的静态数据 | 无限大小、高速到达的动态数据 |
| 内存 | 有限 | 有限，且更有挑战 |
| 效率 | 可以耗时 | 必须高效 |
| 输出 | 精确答案 | 近似（或精确）答案 |

!!! tip "考点"
    - 计算题：2019 Final Q10（实时到来的数据点，支持度阈值 $s$ 为比例，频繁条件 “frequency ≥ sn”）、2019 Q7(b) 与 2022 Q8(b)（Hoeffding Tree）。
    - 简答题：*“What are the challenges of mining data streams compared with static data?”* 标准答法：*“A data stream is unbounded and arrives continuously at high speed. We cannot store all data points, we can scan each point only once (one pass), memory is limited, and results must be produced in real time. Hence we often output approximate answers with an error guarantee.”*

!!! warning "易错点"
    数据流挖掘的任务**并没有变**（仍是 association / clustering / classification），变的是**数据的性质和计算条件**。不要把“data stream”当成一种新的挖掘任务。

## 主题 6 · Web 数据库 (Web Databases) { #sec-1-web-databases }

### 网页如何排序？(How to rank the webpages?) { #s27 }

![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

搜索 "Raymond Wong" 约有 354,000 个结果，但第一页只显示 10 条。核心问题：**"How to rank the webpages?"（网页该如何排序？）**

- 用户通常只看前 10 条，**排序**决定能否找到想要的页面；
- 光看网页**内容**是否包含关键词，无法区分哪个页面更重要。

!!! note "前置知识：把 Web 看成有向图"
    - **有向图 (directed graph)**：由**结点 (node)** 和**有向边 (directed edge)** 组成。把每个网页看成结点，网页 A 上有指向 B 的超链接，就画一条边 A → B。
    - 一个结点的**入度 (in-degree)** = 指向它的边数。

**课程后续（L15）**：利用网页之间的**链接结构**排序。

- **HITS 算法**：每个网页有 authority weight（权威度）和 hub weight（枢纽度）；“A good hub has many outgoing edges to good authorities; a good authority has many edges from good hubs.”
- **PageRank 算法**：不只数有多少链接指向你，还看**指向你的网页本身有多重要**；用随机游走 (random walk) 与 stochastic matrix 计算。

!!! tip "考点"
    2020 Final Q9 和 2022 Final Q7 都要求写出 adjacency matrix / stochastic matrix 并迭代计算 PageRank，是送分大题，L15 务必练熟。简答可写：*“Search engines rank webpages not only by content but also by the link structure of the web graph, e.g., HITS (hubs and authorities) and PageRank.”*

## 主题 7 · 图数据库 (Graph Databases) { #sec-1-graph-databases }

### 图数据的三类应用 { #s29 }

![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

| 图数据 | 结点 / 边 | 课件中的预测任务 |
|---|---|---|
| **Protein Interaction（蛋白质相互作用网络）** | 结点 = 蛋白质，边 = 两种蛋白质会相互作用 | To predict interaction among proteins |
| **Molecule（分子）** | 结点 = 原子 / 残基，边 = 相互作用 | To predict the type of the protein |
| **Social Network（社交网络）** | 结点 = 人，边 = 朋友关系 | To predict some potential friends |

!!! note "前置知识：图 (graph)"
    - 图 $G=(V,E)$：$V$ 是结点 (node / vertex) 集合，$E$ 是边 (edge) 集合，边连接两个结点。边可以无向（朋友关系是相互的）或有向（网页链接 A → B）。
    - 结点的**度 (degree)** = 与它相连的边数；与它相连的结点叫**邻居 (neighbors)**。

图数据的信息很大一部分在"谁和谁相连"的结构里。后续：[L16](L16-graph-advanced.md) 讲图相似度（Graph Edit Distance、Maximum Common Subgraph、随机游走）与图划分；[L17](L17-gnn.md) 讲图神经网络 (GNN)。

!!! tip "考点"
    本页以概念为主。可能的简答：*“Give examples of graph data and the prediction tasks on them.”* 答：*“Protein interaction networks (predict interactions between proteins), molecules (predict the type of a protein), and social networks (predict potential friends).”*

## 主题 8 · 向量数据库 (Vector Database) { #sec-1-vector-database }

### 数据如何喂给 AI：高维向量与向量数据库 { #s32 }
<span id="s33"></span>

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 32–33 页原图（逐步展示）"
    ![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }
    ![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

**How could the data be fed to the AI models?** Data → **High-dimensional vectors（高维向量）**，存放在 **Vector database** 里 → AI Systems (e.g., LLMs)。每条数据（一张图、一段文字……）变成一个向量。向量的两种用途：

1. **Retrieval（检索）**：Recommendation（推荐）、Information Retrieval（信息检索）、RAG 等；
2. **Training（训练）**：Fed to AI models (e.g., LLMs) for some tasks (e.g., generation)。

!!! note "前置知识：向量与嵌入"
    - **向量 (vector)**：一串有序的数字，如 $\mathbf{v}=[0.3,0.2,0.7]$。数字的个数叫**维度 (dimension)**；“高维”通常指几百到几千维（L18 的例子是 1k 维）。
    - **嵌入 (embedding)**：用模型把一张图片 / 一段文字映射成一个向量，使**内容相似的数据，向量也相近**；"找相似内容"就变成"找相近的向量"（最近邻检索 nearest neighbor search）。
    - **欧氏距离**：见 [聚类示例：按成绩把学生分组](#s17)，$d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$，越小越相似。
    - **点积 (dot product)**：$\mathbf{p}\cdot\mathbf{q}=\sum_{i}p_iq_i$；**范数 (norm，向量长度)**：$\lVert\mathbf{p}\rVert=\sqrt{\mathbf{p}\cdot\mathbf{p}}$。

**RAG (Retrieval-Augmented Generation，检索增强生成)**：用户提问时，先在向量数据库里检索出最相关的若干文档，再和问题一起交给 LLM 生成回答。

**为什么需要专门的向量数据库**：规模太大。10 亿个向量、每个 1k 维、每维 4 字节：

$$
10^9\times10^3\times4\text{ B}=4\times10^{12}\text{ B}=4\text{ TB}
$$

每次最近邻检索都要和海量向量算距离，所以 L18 讲**压缩**（vector quantization、product quantization）和**快速（近似）检索**。

!!! tip "考点"
    向量数据库是今年的新内容，历年卷没有对应题，复习以 L18 为准。英文概念答法：*“A vector database stores high-dimensional vectors (embeddings) of data such as images, texts and audio, and supports efficient nearest neighbor search: given a query vector, find the vector whose distance to the query is the smallest. It is used for retrieval (recommendation, information retrieval, RAG) and for feeding data to AI models for training.”*

!!! warning "易错点"
    “Retrieval” 与 “Training” 是两种不同的用法：检索是**不改模型参数**、只把找到的数据交给模型；训练是**用数据更新模型参数**。

## 本章知识点速查 { #summary }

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
| 一个 k-itemset 可生成的规则数 | $2^k-2$ | $k=2$ 时 2 条 |
| 欧氏距离 | $d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$ | $d(\text{Raymond},\text{Louis})=\sqrt{125}\approx11.18$ |
| 换底公式 | $\log_2 x=\frac{\ln x}{\ln 2}$ | $\log_2 3\approx1.5850$ |
| 向量库存储量 | 向量数 × 维数 × 每维字节数 | $10^9\times10^3\times4\text{ B}=4\text{ TB}$ |

**本章手算结果一览**

- 频数：Apple 2、Orange 3、Milk 1、{Apple, Orange} 2、{Orange, Milk} 1、{Apple, Milk} 0、{Apple, Orange, Milk} 0；阈值 2 下的频繁模式：{Apple}、{Orange}、{Apple, Orange}。
- 置信度：Apple → Orange = 100%；Orange → Apple = 2/3 ≈ 66.67%（课件写 67%）；Milk → Orange 虽 100% 但 support = 1 < 2，不算有趣规则。
- 距离：Raymond–Louis ≈ 11.18，Raymond–Wyman ≈ 97.08，Louis–Wyman ≈ 86.02 → Raymond、Louis 同簇（Cluster 1），Wyman 在 Cluster 2。
- 决策树：(white, high, no) → child=no → income=high → **Insurance = Yes**。

**常见陷阱**

1. “frequency >= 2” 含等号：频数恰为 2 也是频繁的。
2. 项集频数要求交易**同时**包含全部 item；$X\cup Y$ 是“都包含”，不是“或”。
3. 置信度的分母是**前件**的 support；规则有方向，$X\Rightarrow Y$ 与 $Y\Rightarrow X$ 的置信度一般不同。
4. support 是计数还是比例要看题目（课件 L02 用计数）。
5. 分类有标签（supervised）、聚类无标签（unsupervised），这是最常考的概念区分。
6. 数据流改变的是数据条件（无界、一遍扫描、有限内存、实时），任务仍是关联 / 聚类 / 分类。
7. 数据仓库的代价是存储与维护，所以只能选择性地物化部分视图。
8. 计算时中间值多留几位小数，最后按题目要求（常为 4 位）四舍五入。
