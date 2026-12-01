# L15 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(a)-(d)](../papers/final-2022.md#q7a) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 图的基本概念与应用 { #sec-1-graph-basics }

### 什么是图：节点、边、关键词 { #s3 }

![L15 Slide 3](../assets/slides/L15/s003.jpg){ .slide loading=lazy }

例图贯穿全章；a、e 之间三条路：a–b–c–e、a–d–e、a–f–g–e。

### 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L15 Slide 4](../assets/slides/L15/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    “Give some real-life applications of graph data.”：*protein–protein interaction networks (nodes = proteins, edges = interactions), molecules (nodes = atoms, edges = chemical bonds), social networks such as Facebook / LinkedIn / Twitter (nodes = users, edges = friendships / follow relationships).* 要说清节点和边各代表什么。

## 相似度总览 { #sec-1-similarity-overview }

### 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }
    ![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

### 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }
    ![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"What are the two instances of similarity in graph data?"*：*(1) similarity between two nodes in the same graph (node similarity); (2) similarity between two graphs (graph similarity).*

## 节点相似度 { #sec-1-node-similarity }

### 方法一：最短距离 (Shortest Distance) { #s10 }

![L15 Slide 10](../assets/slides/L15/s010.jpg){ .slide loading=lazy }

最短路径的**边数**：a→d→e，**Shortest distance = 2**。

!!! tip "考点"
    *"The shortest distance between two nodes is the number of edges on the shortest path between them. A smaller shortest distance means the two nodes are more similar."*

### 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }
    ![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

三个版本：**a. Hitting Time，b. Commute Time，c. Personalized PageRank**。

**Hitting Time**：*expected length of a random path from Node a to Node e.* 从 a 出发，每步在**未走过的**邻居中等概率选：a→b→c→e、a→d→e、a→f→g→e 各 $\frac13$，长度 3、2、3，**Hitting Time = (3+2+3)/3 = 2.67**（越小越相似）。

!!! example "例子：有向图上的 hitting time（2022 Final Q7(b) 同型）"
    有向边：$a\to b$、$a\to d$、$b\to c$、$c\to e$、$d\to e$、$e\to g$、$g\to f$、$f\to a$。

    - $H(a,e)$：a→b→c→e、a→d→e 各 $\frac12$，长度 3、2：$H(a,e)=\frac{3+2}{2}=2.5$。
    - $H(e,a)$：只有 e→g→f→a：$H(e,a)=3$。

!!! warning "易错点"
    按**概率加权**（有向图按**出度**分），不是简单除以路径条数；hitting time **有方向**，$H(a,e)\neq H(e,a)$ 一般成立。

!!! tip "考点"
    - 计算步骤：① 列出 $u$ 到 $v$ 的所有随机路径；② 每条路径概率 = 各步 $\frac{1}{\text{可选数}}$ 相乘；③ 概率 × 长度求和。
    - *"The hitting time from node a to node e is the expected length of a random path from node a to node e. Here there are three random paths a→b→c→e, a→d→e and a→f→g→e, each with probability 1/3, so the hitting time = (3+2+3)/3 = 2.67. A smaller hitting time means the two nodes are more similar."*

### Commute Time（往返时间） { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

$\text{CT}(a,e)=H(a,e)+H(e,a)$，对称，越小越相似。例图：$H(e,a)=\frac83$（e→c→b→a、e→d→a、e→g→f→a），$\text{CT}=\frac{16}{3}\approx 5.33$。

!!! example "例子：2022 Final Q7(c)"
    有向图：$\text{CT}(a,e)=2.5+3=5.5$（两个方向分别算，不能直接 ×2）。

!!! tip "考点"
    *"The commute time between node a and node e is the sum of the hitting time from a to e and the hitting time from e to a, i.e., CT(a,e) = H(a,e) + H(e,a). It is symmetric. A smaller commute time means the two nodes are more similar."*

### Personalized PageRank（个性化 PageRank） { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

课件未给数值。

!!! tip "考点"
    - *"Personalized PageRank between node a and node e is the likelihood (probability) that a random walker starting from node a walks to node e. A larger value means the two nodes are more similar."*
    - 列举题：*"Random walk distance: (a) hitting time, (b) commute time, (c) personalized PageRank."*

!!! warning "易错点"
    同属 random walk distance，hitting time、commute time **越小越相似**，personalized PageRank **越大越相似**。

### 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

常用欧氏距离 $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert$，越小越相似；嵌入由 GNN 学出（[L16](L16-gnn.md)）。

!!! example "手算演示 1：2026 课堂手写笔记（13 Nov）"
    $\mathbf{x}_a=(0.2,0.3,0.5)$，$\mathbf{x}_e=(0.1,0.2,0.6)$：$\text{dist}(a,e)=\sqrt{0.03}\approx 0.1732$。

!!! example "手算演示 2：2022 Final Q7(d)"
    $\mathbf{x}_a=(0.3,0.5)$，$\mathbf{x}_e=(0.9,0.1)$：$\text{dist}(a,e)=\sqrt{0.36+0.16}=\sqrt{0.52}\approx 0.721110$。(e) 一层 GCN 后再算得 0.004764，见 L16。

!!! tip "考点"
    - 小数位按题目要求（2022 官方保留 6 位：0.721110）。
    - *"Give three approaches to measure the similarity between two nodes in a graph."*：*(1) shortest distance; (2) random walk distance, including hitting time, commute time and personalized PageRank; (3) vertex embedding distance — each vertex is associated with a d-dimensional embedding vector and we compute the (Euclidean) distance between the two vectors.*

## 图相似度 { #sec-1-graph-similarity }

### 实例二：图与图之间的相似度 { #s16 }
<span id="s17"></span>

![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }
    ![L15 Slide 17](../assets/slides/L15/s017.jpg){ .slide loading=lazy }

### 数据图 vs 查询图；方法一：最大公共子图 (MCS) { #s18 }

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

Graph 1 = data graph，Graph 2 = query graph（节点只有关键词）。

!!! tip "考点"
    English: *"The maximum common subgraph (MCS) of two graphs is the largest graph that is isomorphic to a subgraph of both graphs (with matching node labels/keywords). The larger the MCS, the more similar the two graphs."*

### 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L15 Slide 19](../assets/slides/L15/s019.jpg){ .slide loading=lazy }

**GED** = 把 Graph 1 变成 Graph 2 的**最少编辑操作次数**（每次代价 1）：node insertion / deletion、edge insertion / deletion、node relabeling、edge relabeling。两图已同构 → **GED = 0**；距离，越小越相似。

### GED 例 2：改一个关键词，GED = 1 { #s20 }

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

**GED = 1**：上界——把 e 的 k2 改成 k1（1 次 relabeling）；下界——关键词多重集合不同，不改不可能同构。

!!! warning "易错点"
    GED 是**最少**操作数（给出改法只是上界，要论证不能更少）；**改标签算 1 次**，不是"删节点和边再插回"的 8 次。

!!! tip "考点"
    - 步骤：① 找最佳对应；② 数要改的标签、要增删的节点和边；③ 论证不能更少。
    - *"The graph edit distance (GED) between two graphs is the minimum number of edit operations (node/edge insertion, deletion and relabeling) needed to transform one graph into the other. Here only the keyword of node e needs to be changed from k2 to k1, so GED = 1. A smaller GED means the two graphs are more similar."*

### 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

!!! warning "易错点：两个 GED 撞名"
    课件把 Graph **Edit** Distance 和 Graph **Embedding** Distance 都缩写成 “GED”，答题**写全称**。

!!! tip "考点"
    *"Give three approaches to measure the similarity between two graphs."*：*(1) maximum common subgraph (MCS); (2) graph edit distance — the minimum number of edit operations to transform one graph into the other; (3) graph embedding distance — each graph is associated with a d-dimensional embedding vector and we compute the distance between the two vectors.*

## 图划分 { #sec-1-graph-partitioning }

### 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

例图 {a,b,d,f} / {c,e,g}：割边 b–c、d–e、f–g，**edge cut = 3**，工作量 4 : 3。

!!! tip "考点"
    *"Graph partitioning divides a graph into a number of partitions. The cut is based on the number of edges crossing different partitions (which should be minimized, to reduce communication) and/or the workload of each partition (which should be balanced)."*

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 | 类型 | 本章例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数 | 距离 | a–e：2 |
| Hitting time $H(a,e)$ | $\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | 2.67；2022 有向图：2.5 和 3 |
| Commute time | $H(a,e)+H(e,a)$ | 距离，对称 | 5.33；2022：5.5 |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 | **相似度** | — |
| Vertex embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert$ | 距离 | 2022：0.721110 |
| MCS | 两图共有的最大（带标签同构）子图 | **相似度** | — |
| Graph edit distance | 最少编辑操作数（增删节点/边、改标签） | 距离 | 0；改 1 个关键词：1 |
| Graph embedding distance | 两个图嵌入向量的距离 | 距离 | — |
| Graph partitioning | 切边数和/或各分区工作量 | — | 切边 3，4 : 3 |
