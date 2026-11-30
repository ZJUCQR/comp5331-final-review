# L15 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(a)-(d)](../papers/final-2022.md#q7a) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 图的基本概念与应用 { #sec-1-graph-basics }

### 什么是图：节点、边、关键词 { #s3 }

![L15 Slide 3](../assets/slides/L15/s003.jpg){ .slide loading=lazy }

例图（贯穿全章）：7 个节点、8 条无向边，每个节点带一个**关键词 (keyword)**：

| 节点 | 关键词 | 邻居 (neighbors) | 度 (degree) |
|---|---|---|---|
| a | k1 | b, d, f | 3 |
| b | k2 | a, c | 2 |
| c | k1 | b, e | 2 |
| d | k3 | a, e | 2 |
| e | k2 | c, d, g | 3 |
| f | k1 | a, g | 2 |
| g | k2 | f, e | 2 |

a、e 之间有三条路：a–b–c–e、a–d–e、a–f–g–e。

```text
            b(k2) ───── c(k1)
           /                \
   a(k1) ───── d(k3) ───── e(k2)
           \                /
            f(k1) ───── g(k2)
```

!!! tip "考点"
    给小图算节点/图相似度时，先写邻接表。*"A graph $G=(V,E)$ consists of a set of nodes (vertices) $V$ and a set of edges $E$. Each node may be associated with keywords (labels)."*

### 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L15 Slide 4](../assets/slides/L15/s004.jpg){ .slide loading=lazy }

- **Protein Interaction**：节点 = 蛋白质，边 = 相互作用；
- **Molecule**：节点 = 原子，边 = 化学键；
- **Social Network**（Facebook、LinkedIn、Twitter、Pinterest）：节点 = 用户，边 = 好友 / 关注。

!!! tip "考点"
    “Give some real-life applications of graph data.”：*protein–protein interaction networks (nodes = proteins, edges = interactions), molecules (nodes = atoms, edges = chemical bonds), social networks such as Facebook / LinkedIn / Twitter (nodes = users, edges = friendships / follow relationships).* 要说清节点和边各代表什么。

## 相似度总览 { #sec-1-similarity-overview }

### 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }
    ![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

*“Similarity” is defined based on two objects.*

!!! note "相似度 (similarity) vs 距离 (distance)"
    相似度越**大**越像（personalized PageRank、MCS）；距离越**小**越像（shortest distance、hitting time、GED 等）。答题要说清方向。

### 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }
    ![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

- **Instance 1：Node 1 ↔ Node 2**（同一张图中的两个节点）；
- **Instance 2：Graph 1 ↔ Graph 2**（两张图）。

!!! tip "考点"
    *"What are the two instances of similarity in graph data?"*：*(1) similarity between two nodes in the same graph (node similarity); (2) similarity between two graphs (graph similarity).*

## 节点相似度 { #sec-1-node-similarity }

### 方法一：最短距离 (Shortest Distance) { #s10 }

![L15 Slide 10](../assets/slides/L15/s010.jpg){ .slide loading=lazy }

**Shortest distance** = 最短路径的**边数**。a、e：$\min(3,2,3)=2$（a→d→e），课件结果 **Shortest distance = 2**。

**不足**：只看一条最短路径（a、e 有三条路，a、c 只有一条，最短距离都是 2）→ 引出考虑所有路径的随机游走距离。

!!! tip "考点"
    *"The shortest distance between two nodes is the number of edges on the shortest path between them. A smaller shortest distance means the two nodes are more similar."*

!!! warning "易错点"
    距离是**边数**不是节点数：a→d→e 距离是 **2**，不是 3。

### 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }
    ![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

**方法二：Random walk distance**，三个版本：**a. Hitting Time，b. Commute Time，c. Personalized PageRank**。

**Hitting Time**：*It is equal to the expected length of a random path from Node a to Node e.* 课件：**Hitting Time = (3+2+3)/3 = 2.67**。

**手算**：从 a 出发，每步在**还没走过的**邻居中等概率选一个，直到到达 e。a 有 3 个邻居，之后每步只剩一个选择：

| 随机路径 | 概率 | 长度 |
|---|---|---|
| a→b→c→e | $\frac{1}{3}$ | 3 |
| a→d→e | $\frac{1}{3}$ | 2 |
| a→f→g→e | $\frac{1}{3}$ | 3 |

$$
H(a,e)=\frac{1}{3}\times 3+\frac{1}{3}\times 2+\frac{1}{3}\times 3=\frac{3+2+3}{3}=\frac{8}{3}\approx 2.67
$$

hitting time 越小越相似。

!!! example "例子：有向图上的 hitting time（2022 Final Q7(b) 同型）"
    有向边：$a\to b$、$a\to d$、$b\to c$、$c\to e$、$d\to e$、$e\to g$、$g\to f$、$f\to a$。

    - **a 到 e**：a 有 2 条出边，a→b→c→e（概率 $\frac{1}{2}$，长度 3）、a→d→e（概率 $\frac{1}{2}$，长度 2）：

        $$
        H(a,e)=\frac{1}{2}\times 3+\frac{1}{2}\times 2=\frac{3+2}{2}=2.5
        $$

    - **e 到 a**：只有 e→g→f→a，长度 3：$H(e,a)=3$。

    官方答案 2.5 和 3：有向图里 hitting time 不对称。

!!! warning "易错点"
    - 按**概率加权**，不是简单除以路径条数（课件例子恰好等概率）。
    - 有向图只能顺着箭头走，概率按**出度**分。
    - hitting time 是距离且**有方向**：$H(a,e)$ 与 $H(e,a)$ 一般不等。

!!! tip "考点"
    - 计算步骤：① 列出 $u$ 到 $v$ 的所有随机路径；② 每条路径概率 = 各步 $\frac{1}{\text{可选数}}$ 相乘；③ 概率 × 长度求和。
    - *"The hitting time from node a to node e is the expected length of a random path from node a to node e. Here there are three random paths a→b→c→e, a→d→e and a→f→g→e, each with probability 1/3, so the hitting time = (3+2+3)/3 = 2.67. A smaller hitting time means the two nodes are more similar."*

### Commute Time（往返时间） { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

**Commute Time**：*It is equal to the sum of the hitting time from a to e and the hitting time from e to a.*

$$
\text{CT}(a,e)=H(a,e)+H(e,a)
$$

**手算**：$H(a,e)=\frac{8}{3}$；$H(e,a)$：e→c→b→a、e→d→a、e→g→f→a 各 $\frac{1}{3}$，长度 3、2、3，$H(e,a)=\frac{3+2+3}{3}=\frac{8}{3}$。

$$
\text{CT}(a,e)=\frac{8}{3}+\frac{8}{3}=\frac{16}{3}\approx 5.33
$$

本图 $H(e,a)=H(a,e)$ 只因图对称。commute time **对称**：$\text{CT}(a,e)=\text{CT}(e,a)$；是距离，越小越相似。

!!! example "例子：2022 Final Q7(c)"
    有向图：$H(a,e)=2.5$，$H(e,a)=3$，所以

    $$
    \text{CT}(a,e)=2.5+3=5.5
    $$

!!! tip "考点"
    *"The commute time between node a and node e is the sum of the hitting time from a to e and the hitting time from e to a, i.e., CT(a,e) = H(a,e) + H(e,a). It is symmetric. A smaller commute time means the two nodes are more similar."*

!!! warning "易错点"
    - 两个方向**分别算**再相加，不能直接 ×2：2022 Final $2.5+3=5.5\neq 2\times 2.5$。
    - $H(e,a)$ 从 **e 的出边/邻居**开始列路径，别把 a→e 的路径反过来；有向图里反向路径可能不存在。

### Personalized PageRank（个性化 PageRank） { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

**Personalized PageRank**：*It is equal to the likelihood that a random walker walks from a to e.* 课件未给数值。

- 是**相似度**，越大越相似。
- 普通 PageRank 衡量**全局**重要性；personalized PageRank 以起点 a 为中心（随机跳转改为跳回 a）：$\mathbf{r}\leftarrow 0.8\,M\mathbf{r}+0.2\,\mathbf{s}$（$\mathbf{s}$ 只有 a 的位置是 1），收敛后 $r_e$ 即 PPR(a, e)。

!!! tip "考点"
    - *"Personalized PageRank between node a and node e is the likelihood (probability) that a random walker starting from node a walks to node e. A larger value means the two nodes are more similar."*
    - 列举题：*"Random walk distance: (a) hitting time, (b) commute time, (c) personalized PageRank."*

!!! warning "易错点"
    同属 random walk distance，hitting time、commute time **越小越相似**，personalized PageRank **越大越相似**。

### 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

**方法三：Vertex Embedding Distance**：*Each vertex is associated with a d-dimensional vector called “vertex embedding”. We could use this embedding to compute the distance.* 常用欧氏距离：

$$
\text{dist}(a,e)=\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_{i=1}^{d}\left(x_{a,i}-x_{e,i}\right)^2}
$$

距离越小越相似；嵌入由 GNN 学出（[L16](L16-gnn.md)）。

!!! example "手算演示 1：2026 课堂手写笔记（13 Nov）"
    $\mathbf{x}_a=(0.2,0.3,0.5)$，$\mathbf{x}_e=(0.1,0.2,0.6)$：

    $$
    \begin{aligned}
    \text{dist}(a,e)&=\sqrt{(0.2-0.1)^2+(0.3-0.2)^2+(0.5-0.6)^2}\\
    &=\sqrt{0.01+0.01+0.01}=\sqrt{0.03}\approx 0.1732
    \end{aligned}
    $$

!!! example "手算演示 2：2022 Final Q7(d)"
    $\mathbf{x}_a=(0.3,0.5)$，$\mathbf{x}_e=(0.9,0.1)$：

    $$
    \text{dist}(a,e)=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=\sqrt{0.36+0.16}=\sqrt{0.52}\approx 0.721110
    $$

    (e) 用一层 GCN 更新后再算距离得 0.004764，见 L16。

**节点相似度三种方法对比（例图 a、e）**

| 方法 | 衡量什么 | a 与 e 的值 | 方向 | 是否对称 |
|---|---|---|---|---|
| 1. Shortest distance | 最短路径的边数 | 2 | 越小越像 | 无向图对称 |
| 2a. Hitting time | 随机路径的期望长度 | $8/3\approx 2.67$ | 越小越像 | 不一定 |
| 2b. Commute time | $H(a,e)+H(e,a)$ | $16/3\approx 5.33$ | 越小越像 | 对称 |
| 2c. Personalized PageRank | 游走者从 a 走到 e 的概率 | 课件未给 | **越大越像** | 不一定 |
| 3. Vertex embedding distance | 两个嵌入向量的距离 | 需给定向量 | 越小越像 | 对称 |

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

**Instance 2：Graph 1 ↔ Graph 2**：比较两张图，同时考虑结构和标签（关键词）。

### 数据图 vs 查询图；方法一：最大公共子图 (MCS) { #s18 }

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

- **Graph 1 = 数据图 (Data graph)**：第 3 页的例图。
- **Graph 2 = 查询图 (Query graph)**：节点只有关键词，结构和关键词与数据图完全一样。
- 三种方法：**1. Maximum common subgraph (MCS)**，**2. Graph Edit Distance (GED)**，**3. Graph Embedding Distance**。

**MCS**：同时（带标签同构地）出现在两图中的**最大**子图（按节点数或边数）。MCS 越大越相似，是**相似度**。

!!! example "本例的 MCS"
    - **两图相同**：MCS = 整张图（7 个节点、8 条边）。
    - **查询图 e 位置改成 k1**（第 20 页）：关键词数据图 {k1 × 3, k2 × 3, k3 × 1}、查询图 {k1 × 4, k2 × 2, k3 × 1}，最多配对 $\min(3,4)+\min(3,2)+\min(1,1)=3+2+1=6$ 个节点。舍掉 e，保留 a–b、b–c、a–d、a–f、f–g，**MCS = 6 个节点、5 条边**。
    - MCS 与 GED 在一般图上都是 **NP-hard**。

!!! tip "考点"
    English: *"The maximum common subgraph (MCS) of two graphs is the largest graph that is isomorphic to a subgraph of both graphs (with matching node labels/keywords). The larger the MCS, the more similar the two graphs."*

### 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L15 Slide 19](../assets/slides/L15/s019.jpg){ .slide loading=lazy }

**GED**：把 Graph 1 变成（与之同构的）Graph 2 所需的**最少编辑操作次数**。编辑操作（每次代价 1）：node insertion / deletion、edge insertion / deletion、node relabeling (substitution)、edge relabeling。

两图已同构，课件结果 **GED = 0**。GED 是**距离**，越小越相似。

### GED 例 2：改一个关键词，GED = 1 { #s20 }

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

查询图 e 位置由 k2 变成 **k1**，结构不变，课件结果 **GED = 1**：

- **上界 (≤ 1)**：把 e 的关键词 k2 改成 k1（node relabeling），1 次即同构。
- **下界 (≥ 1)**：关键词多重集合不同（{k1 × 3, k2 × 3, k3 × 1} vs {k1 × 4, k2 × 2, k3 × 1}），不改不可能同构。

!!! warning "易错点"
    - GED 是**最少**操作数：给出一种改法只是上界，还要论证不能更少。
    - **改标签算 1 次操作**；不要按"删 e 及 3 条边、再插新节点及 3 条边"算成 $1+3+1+3=8$。
    - 连边方式也不同时，增删边的次数也要算。

!!! tip "考点"
    - 步骤：① 找最佳对应；② 数要改的标签、要增删的节点和边；③ 论证不能更少。
    - *"The graph edit distance (GED) between two graphs is the minimum number of edit operations (node/edge insertion, deletion and relabeling) needed to transform one graph into the other. Here only the keyword of node e needs to be changed from k2 to k1, so GED = 1. A smaller GED means the two graphs are more similar."*
    - 本例 GED 0 → 1，MCS 从 7 个节点降到 6 个。

### 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

**方法三：Graph Embedding Distance**：*Each graph is associated with a d-dimensional vector called “graph embedding”. We could use this embedding to compute the distance.*

!!! warning "易错点：两个 GED 撞名"
    课件把 Graph **Edit** Distance 和 Graph **Embedding** Distance 都缩写成 “GED”，答题**写全称**。

图嵌入：GNN 得到节点嵌入后用**读出 (readout)** $R$ 汇总（逐维 avg 或 max）：$\mathbf{z}_G=R(\{\mathbf{x}_i\mid i\text{ is a node}\})$（见 L16）。

**图相似度三种方法对比**

| 方法 | 衡量什么 | 方向 | 计算难度 | 第 18–20 页例子 |
|---|---|---|---|---|
| 1. MCS | 最大公共子图的大小 | **越大越像** | NP-hard | 7 节点 8 边；6 节点 5 边 |
| 2. Graph Edit Distance | 最少编辑操作数 | 越小越像 | NP-hard | 0；1 |
| 3. Graph Embedding Distance | 两个图嵌入向量的距离 | 越小越像 | 有嵌入后只算一次距离 | 需给定向量 |

!!! tip "考点"
    *"Give three approaches to measure the similarity between two graphs."*：*(1) maximum common subgraph (MCS); (2) graph edit distance — the minimum number of edit operations to transform one graph into the other; (3) graph embedding distance — each graph is associated with a d-dimensional embedding vector and we compute the distance between the two vectors.*

## 图划分 { #sec-1-graph-partitioning }

### 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

*Divide the graph into a number of partitions. The “cut” is based on the number of edges and/or the workload of each partition.* 课件例图切成两半：

| | 分区 $P_1$ | 分区 $P_2$ |
|---|---|---|
| 节点 | a, b, d, f（4 个） | c, e, g（3 个） |
| 分区内部的边 | a–b、a–d、a–f | c–e、e–g |

- **割边 (cut edges)**：两端在不同分区的边，即 b–c、d–e、f–g，**edge cut = 3**。
- **工作量**：4 : 3，已是最均衡的二分。

只看边数可以切得更少（单独分出 b，只切 2 条），但 1 : 6 极不均衡；要同时考虑切边少（通信少）和负载均衡。

!!! tip "考点"
    - *"Graph partitioning divides a graph into a number of partitions. The cut is based on the number of edges crossing different partitions (which should be minimized, to reduce communication) and/or the workload of each partition (which should be balanced)."*
    - 小计算：数割边、数每块节点数；比较两个划分时从割边和负载均衡两方面答。

!!! warning "易错点"
    - 只追求割边最少会得到极不均衡的平凡解，要提 workload balance。
    - 同一分区内部的边不算割边。

## 本章知识点速查 { #summary }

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
└── 4. GNN → 下一讲 L16
```

**2. 公式与定义表**

| 概念 | 定义 / 公式 | 类型 | 本章例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数 | 距离 | a–e：2 |
| Hitting time $H(a,e)$ | 随机路径长度的期望：$\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | $(3+2+3)/3=2.67$；2022 有向图：2.5 和 3 |
| Commute time | $\text{CT}(a,e)=H(a,e)+H(e,a)$ | 距离，对称 | $16/3\approx 5.33$；2022：$2.5+3=5.5$ |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 | **相似度** | 课件未给数值 |
| Vertex embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_i(x_{a,i}-x_{e,i})^2}$ | 距离 | 2022：$\sqrt{0.52}=0.721110$；2026：$\sqrt{0.03}\approx 0.1732$ |
| MCS | 两图共有的最大（带标签同构）子图 | **相似度** | 7 节点 8 边；改 1 个关键词：6 节点 5 边 |
| Graph edit distance | 最少编辑操作数（增删节点/边、改标签） | 距离 | 0；改 1 个关键词：1 |
| Graph embedding distance | 两个图嵌入向量的距离（由节点嵌入 readout） | 距离 | 需给定向量 |
| Edge cut | 两端分属不同分区的边数 | 划分标准 | {a,b,d,f} / {c,e,g}：切边 3，4 : 3 |

**3. 手算步骤清单**

```text
Hitting time H(u, v)：
  1. 从 u 出发列出所有到 v 的随机路径（有向图沿出边，不走回头路）
  2. 每条路径概率 = 各步 1/(可选邻居数) 的乘积
  3. H(u, v) = Σ 概率 × 路径长度（边数）
Commute time：分别算 H(u, v)、H(v, u) 再相加
GED：找最佳对应 → 数增/删/改标签操作 → 论证不能更少
Graph partitioning：数割边 + 比较各分区工作量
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

1. 路径长度 = **边数**（a→d→e 长度 2）。
2. hitting time **有方向**（2022：2.5 vs 3），按**概率加权**（有分叉时不能直接除以路径条数）；commute time 对称。
3. hitting time 按课件"随机路径（不走回头路）的期望长度"算，不用马尔可夫链的严格定义。
4. personalized PageRank、MCS **越大越像**；其余都**越小越像**。
5. GED 是**最少**操作数，改标签算 1 次。
6. “GED” 同时指 Graph Edit / Embedding Distance，写全称。
7. 图划分还要看 workload 均衡。
