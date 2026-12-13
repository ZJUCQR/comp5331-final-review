# L15 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(a)-(d)](../papers/final-2022.md#q7a) · [2022 Q7(e)](../papers/final-2022.md#q7e) · [2026 Q5](../papers/final-2026.md#q5)

## 图的基本概念与应用 { #sec-1-graph-basics }

### 什么是图：节点、边、关键词 { #s3 }

![L15 Slide 3](../assets/slides/L15/s003.jpg){ .slide loading=lazy }

本章的例图（贯穿全章）：7 个**节点 (Node)**、8 条无向**边 (Edge)**，每个节点带一个**关键词 (Keyword)**，即图中粉色标签 k1、k2、k3：

| 节点 | 关键词 | 邻居 | 度 |
|---|---|---|---|
| a | k1 | b, d, f | 3 |
| b | k2 | a, c | 2 |
| c | k1 | b, e | 2 |
| d | k3 | a, e | 2 |
| e | k2 | c, d, g | 3 |
| f | k1 | a, g | 2 |
| g | k2 | f, e | 2 |

a 与 e 之间有三条路：a–b–c–e、a–d–e、a–f–g–e。后面的节点相似度都以 a、e 为例。

### 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L15 Slide 4](../assets/slides/L15/s004.jpg){ .slide loading=lazy }

图数据的应用：

- **Protein Interaction**：节点 = 蛋白质，边 = 蛋白质之间的相互作用。
- **Molecule**：节点 = 原子，边 = 化学键。
- **Social Network**（右上角图标为 Facebook、LinkedIn、Twitter、Pinterest）：节点 = 用户，边 = 好友或关注关系。

## 相似度总览 { #sec-1-similarity-overview }

### 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

“**Similarity** is defined based on two objects.” 相似度总是针对**一对对象**（Object 1 ↔ Object 2）定义的，第 7 页只保留这张示意图。本章后面的方法有的给出**相似度**（值越大越像，如 personalized PageRank、MCS），有的给出**距离**（值越小越像，如 shortest distance、hitting time、GED）。

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }
    ![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

### 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

在图数据中，“两个对象”有两种实例 (Instance)：

- **Instance 1：Node 1 ↔ Node 2**，同一张图中两个节点的相似度（本页圈出，先讲）。
- **Instance 2：Graph 1 ↔ Graph 2**，两张图之间的相似度。

第 9 页单独显示 Node 1 ↔ Node 2，进入实例一。

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }
    ![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

## 节点相似度 { #sec-1-node-similarity }

### 方法一：最短距离 (Shortest Distance) { #s10 }

![L15 Slide 10](../assets/slides/L15/s010.jpg){ .slide loading=lazy }

以例图中的 **Node a** 和 **Node e** 为例（橙色虚线圈），课件用 **Three Approaches** 衡量两个节点的相似度，本页是第一种。

**1. Shortest distance between Node a and Node e**：两节点间最短路径的**边数**。a 到 e 的三条路长度为 3、2、3，最短的是 a → d → e（蓝色粗线），所以 **Shortest distance = 2**。距离越小越相似。它只看一条最短路径，不考虑其他路径。

### 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

第 11 页加入第二种方法 **2. Random walk distance between Node a and Node e**，第 12 页列出它的三个版本 **a. Hitting Time**、**b. Commute Time**、**c. Personalized PageRank**，并先讲 Hitting Time。

**Hitting Time**：“**It is equal to the expected length of a random path from Node a to Node e.**” 即从 a 随机游走到 e 所走路径长度的期望。图中三条彩色路径标出长度：红色 a→b→c→e 长 3，蓝色 a→d→e 长 2，绿色 a→f→g→e 长 3。课件结果 **Hitting Time = (3+2+3)/3 = 2.67**。

计算方式：从 a 出发，每步在**还没走过的**邻居中等概率选一个，直到到达 e。a 有 3 个邻居，之后每步只剩一个选择：

| 随机路径 | 概率 | 长度 |
|---|---|---|
| a→b→c→e | $\frac{1}{3}$ | 3 |
| a→d→e | $\frac{1}{3}$ | 2 |
| a→f→g→e | $\frac{1}{3}$ | 3 |

$$
H(a,e)=\frac{1}{3}\times 3+\frac{1}{3}\times 2+\frac{1}{3}\times 3=\frac{3+2+3}{3}=\frac{8}{3}\approx 2.67
$$

期望按路径概率加权，本例三条路恰好等概率，所以等于简单平均。hitting time 是距离，越小越相似。它有方向，$H(a,e)$ 与 $H(e,a)$ 一般不相等。

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }
    ![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

### Commute Time（往返时间） { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

**b. Commute Time**：“**It is equal to the sum of the hitting time from a to e and the hitting time from e to a.**”

$$
\text{CT}(a,e)=H(a,e)+H(e,a)
$$

本例 $H(a,e)=\frac{8}{3}$。$H(e,a)$ 要从 e 出发重新列路径：e→c→b→a、e→d→a、e→g→f→a 各 $\frac{1}{3}$，长度 3、2、3，$H(e,a)=\frac{3+2+3}{3}=\frac{8}{3}$。所以

$$
\text{CT}(a,e)=\frac{8}{3}+\frac{8}{3}=\frac{16}{3}\approx 5.33
$$

本图对称，所以 $H(e,a)=H(a,e)$，一般要两个方向分别算再相加。commute time **对称**，$\text{CT}(a,e)=\text{CT}(e,a)$。它是距离，越小越相似。

### Personalized PageRank（个性化 PageRank） { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

**c. Personalized PageRank**：“**It is equal to the likelihood that a random walker walks from a to e.**” 即从 a 出发的随机游走者走到 e 的可能性（概率）。它是**相似度**，值越大 a 与 e 越相似，方向与 hitting time、commute time 相反。课件没有给本例的数值。

### 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

第三种方法 **3. Vertex Embedding Distance between Node a and Node e**：“**Each vertex is associated with a d-dimensional vector called “vertex embedding”. We could use this embedding to compute the distance.**” 每个节点对应一个 $d$ 维向量（节点嵌入），用两个向量的距离衡量节点相似度，常用欧氏距离：

$$
\text{dist}(a,e)=\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_{i=1}^{d}\left(x_{a,i}-x_{e,i}\right)^2}
$$

距离越小越相似。课上（13 Nov）手写笔记的例子：$\mathbf{x}_a=(0.2,0.3,0.5)$，$\mathbf{x}_e=(0.1,0.2,0.6)$，

$$
\begin{aligned}
\text{dist}(a,e)&=\sqrt{(0.2-0.1)^2+(0.3-0.2)^2+(0.5-0.6)^2}\\
&=\sqrt{0.01+0.01+0.01}=\sqrt{0.03}\approx 0.1732
\end{aligned}
$$

## 图相似度 { #sec-1-graph-similarity }

### 实例二：图与图之间的相似度 { #s16 }
<span id="s17"></span>

![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }

第 16 页圈出 **Instance 2：Graph 1 ↔ Graph 2**，第 17 页单独显示它：比较两张图的相似度，同时考虑结构和节点关键词。

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }
    ![L15 Slide 17](../assets/slides/L15/s017.jpg){ .slide loading=lazy }

### 数据图 vs 查询图，方法一：最大公共子图 (MCS) { #s18 }

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

- **Graph 1 = Data graph（数据图）**：即第 3 页的例图，节点有名字 a–g 和关键词。
- **Graph 2 = Query graph（查询图）**：节点只有关键词、没有名字。本页中它的结构和关键词与数据图完全一样。

**Three Approaches** 本页先列出前两种：**1. Maximum common subgraph (MCS)**，**2. Graph Edit Distance (GED)**，第三种在第 21 页。

**MCS（最大公共子图）**：同时（带关键词、同构地）出现在两张图中的**最大**子图，按节点数或边数衡量。MCS 越大两图越相似，所以它是**相似度**。

### 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L15 Slide 19](../assets/slides/L15/s019.jpg){ .slide loading=lazy }

**GED（图编辑距离）**：把 Graph 1 变成与 Graph 2 同构所需的**最少编辑操作次数**。编辑操作每次代价 1，包括节点插入或删除 (node insertion / deletion)、边插入或删除 (edge insertion / deletion)、改节点标签 (node relabeling)、改边标签 (edge relabeling)。

本页两图结构和关键词完全相同，不需要任何编辑，所以 **GED = 0**。GED 是**距离**，越小越相似。

### GED 例 2：改一个关键词，GED = 1 { #s20 }

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

查询图中对应数据图 e 的节点（橙圈）关键词由 k2 变成 **k1**，结构不变，课件结果 **GED = 1**：

- **最多 1 次**：把 e 的关键词 k2 改成 k1，改标签只算 1 次操作，之后两图同构。
- **至少 1 次**：两图的关键词多重集合不同（数据图 {k1 × 3, k2 × 3, k3 × 1}，查询图 {k1 × 4, k2 × 2, k3 × 1}），不做任何编辑不可能同构。

所以最少操作数恰好是 1。

### 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

第三种方法 **3. Graph Embedding Distance**：“**Each graph is associated with a d-dimensional vector called “graph embedding”. We could use this embedding to compute the distance.**” 每张图对应一个 $d$ 维向量（图嵌入），用两张图嵌入向量的距离衡量相似度，距离越小越相似。课件把 Graph Edit Distance 和 Graph Embedding Distance 都缩写成 (GED)，要注意区分。

## 图划分 { #sec-1-graph-partitioning }

### 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

**Divide the graph into a number of partitions**：把图切成若干分区。气泡 “**The “cut” is based on the number of edges and/or the workload of each partition**” 给出切法的两个依据：被切断的边要少，各分区的工作量要均衡。课件例图沿蓝色虚线切成两半：

| | 分区 $P_1$ | 分区 $P_2$ |
|---|---|---|
| 节点 | a, b, d, f（4 个） | c, e, g（3 个） |
| 分区内部的边 | a–b、a–d、a–f | c–e、e–g |

- **割边 (cut edges)**：两端在不同分区的边，即 b–c、d–e、f–g，共 3 条。
- **工作量**：两个分区的节点数为 4 : 3，比较均衡。

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 | 类型 | 课件例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数 | 距离 | a–e：2 |
| Hitting time $H(a,e)$ | $\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | 2.67 |
| Commute time | $H(a,e)+H(e,a)$ | 距离，对称 | 5.33 |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 | **相似度** | — |
| Vertex embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert$ | 距离 | — |
| MCS | 两图共有的最大（带标签同构）子图 | **相似度** | — |
| Graph edit distance | 最少编辑操作数（增删节点/边、改标签） | 距离 | 0，改 1 个关键词：1 |
| Graph embedding distance | 两个图嵌入向量的距离 | 距离 | — |
| Graph partitioning | 切边数（最少）和/或各分区工作量（均衡） | — | 切边 3，4 : 3 |
