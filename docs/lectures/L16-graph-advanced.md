# L16 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(a)-(d)](../papers/final-2022.md#q7a) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 本章导学 { #intro }

**本章解决什么问题？** 图 (graph) 数据（社交网络、蛋白质相互作用、分子、网页链接）比表格数据多了**对象之间的关系（边）**。本章是图专题的概念导论，三部分：

1. **相似度 (similarity)**：
    - **节点–节点**（同一张图中）：最短距离 (shortest distance)、随机游走距离 (random walk distance：hitting time / commute time / personalized PageRank)、节点嵌入距离 (vertex embedding distance)。
    - **图–图**：最大公共子图 (maximum common subgraph, MCS)、图编辑距离 (graph edit distance, GED)、图嵌入距离 (graph embedding distance)。
2. **图划分 (graph partitioning)**：按被切断的边数和/或每块的工作量 (workload) 来切。
3. **图神经网络 (GNN)**：只预告，见 [L17](L17-gnn.md)（GNN 产生节点/图嵌入向量）。

**考法**：2022 Final Q7(a)–(d) 在**有向图**上写随机矩阵（L15）、算 a 到 e 的 **hitting time**（2.5）、**commute time**（2.5 + 3 = 5.5）、**vertex embedding distance**（0.721110），(e) 接着用 GCN（L17）更新嵌入再算距离。另需会列举并解释节点/图相似度的三类方法、会算简单的 GED。

## 图的基本概念与应用 { #sec-1-graph-basics }

### 什么是图：节点、边、关键词 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

例图（贯穿全章）：7 个节点 a–g、8 条**无向**边，每个节点带一个**关键词 (keyword)** k1/k2/k3。邻接表 (adjacency list)：

| 节点 | 关键词 | 邻居 (neighbors) | 度 (degree) |
|---|---|---|---|
| a | k1 | b, d, f | 3 |
| b | k2 | a, c | 2 |
| c | k1 | b, e | 2 |
| d | k3 | a, e | 2 |
| e | k2 | c, d, g | 3 |
| f | k1 | a, g | 2 |
| g | k2 | f, e | 2 |

8 条边：a–b、b–c、c–e、a–d、d–e、a–f、f–g、g–e。

a 和 e 之间有**三条互不相交的路**：上 a–b–c–e、中 a–d–e、下 a–f–g–e。

```text
            b(k2) ───── c(k1)
           /                \
   a(k1) ───── d(k3) ───── e(k2)
           \                /
            f(k1) ───── g(k2)
```

!!! note "前置知识：图的基本术语"
    - **图** $G=(V,E)$：节点/顶点 (node / vertex) 集合 $V$、边 (edge) 集合 $E$。无向图边无方向；有向图边带箭头（2022 Final Q7 用有向图）。
    - **邻居** $N(v)$，**度** $\deg(v)=\lvert N(v)\rvert$（有向图分出度 out-degree、入度 in-degree）。握手定理：$\sum_{v}\deg(v)=2\lvert E\rvert$（本图 $3+2+2+2+3+2+2=16=2\times 8$）。
    - **路径长度** = 经过的**边数**（a→b→c→e 长度 3，不是 4）；简单路径 (simple path) 不重复经过节点。
    - **带标签的图 (labeled graph)**：节点带标签/属性，本图的关键词就是节点标签。

!!! tip "考点"
    题目常给一张这样的小图，接着算节点相似度或图相似度。第一步**写出邻接表**，用握手定理核对边数。English: *"A graph $G=(V,E)$ consists of a set of nodes (vertices) $V$ and a set of edges $E$. Each node may be associated with keywords (labels)."*

### 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L16 Slide 4](../assets/slides/L16/s004.jpg){ .slide loading=lazy }

三个"天然是图"的应用：

- **蛋白质相互作用网络 (Protein Interaction)**：节点 = 蛋白质，边 = 两个蛋白质之间存在相互作用；
- **分子 (Molecule)**：节点 = 原子（或氨基酸残基），边 = 化学键；
- **社交网络 (Social Network)**（Facebook、LinkedIn、Twitter、Pinterest）：节点 = 用户，边 = 好友 / 关注关系。

!!! tip "考点"
    简答题可能问 “Give some real-life applications of graph data.” 标准答法：*protein–protein interaction networks (nodes = proteins, edges = interactions), molecules (nodes = atoms, edges = chemical bonds), social networks such as Facebook / LinkedIn / Twitter (nodes = users, edges = friendships / follow relationships).* 一定要说清**节点和边分别代表什么**。

## 相似度总览 { #sec-1-similarity-overview }

### 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }
    ![L16 Slide 7](../assets/slides/L16/s007.jpg){ .slide loading=lazy }

*“Similarity” is defined based on two objects.* 相似度针对**两个对象**定义，记作 $\text{sim}(o_1,o_2)$。

!!! note "相似度 (similarity) vs 距离 (distance)"
    - **相似度**越**大**越像（如 personalized PageRank、MCS 的大小）；**距离 / 不相似度 (dissimilarity)** 越**小**越像，完全相同时通常为 0（如 shortest distance、hitting time、GED）。
    - 本章方法大多是**距离**，答题时说清"越小越相似"还是"越大越相似"。

### 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }
    ![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

两种**实例 (instance)**：

- **Instance 1：Node 1 ↔ Node 2**，同一张图中的两个节点（如社交网络里 a、e 两个用户有多像，要不要推荐互加好友）；
- **Instance 2：Graph 1 ↔ Graph 2**，两张不同的图（如新分子与数据库里某个分子的结构像不像）。

!!! tip "考点"
    简答题：*"What are the two instances of similarity in graph data?"* 答：*(1) similarity between two nodes in the same graph (node similarity); (2) similarity between two graphs (graph similarity).* 后面再分别列出各自的三种方法（见[本章知识点速查](#summary)）。

## 节点相似度 { #sec-1-node-similarity }

### 方法一：最短距离 (Shortest Distance) { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

**方法一：Shortest distance**（例：Node a 与 Node e，课件结果 **Shortest distance = 2**，路径 a→d→e）。

**最短距离 (shortest distance)** = 两点之间所有路径中，**边数最少**那条的边数（无权图）。

| BFS 层 | 节点 | 说明 |
|---|---|---|
| 第 0 层（距离 0） | a | 起点 |
| 第 1 层（距离 1） | b, d, f | a 的邻居 |
| 第 2 层（距离 2） | c（来自 b）、**e（来自 d）**、g（来自 f） | 第 1 层节点的、还没访问过的邻居 |

e 在第 2 层第一次出现，所以 **shortest distance(a, e) = 2**。也可列出 a 到 e 的三条简单路径取最小：a→b→c→e（3）、a→d→e（2）、a→f→g→e（3），$\min(3,2,3)=2$。

**不足**：只看一条最短路径，忽略其余路径。a、e 之间有三条路，a、c 之间只有一条短路，最短距离却都是 2，分不出来 → 引出把所有路径都考虑进去的**随机游走距离**。

!!! tip "考点"
    - 计算：给一张小图，写出 shortest distance。注意距离是**边数**，不是节点数。
    - English: *"The shortest distance between two nodes is the number of edges on the shortest path between them. A smaller shortest distance means the two nodes are more similar."*

!!! warning "易错点"
    a→d→e 经过 3 个节点、2 条边，距离是 **2**，不是 3；最短距离越小越相似。

### 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }
    ![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

**方法二：Random walk distance**，三个版本：**a. Hitting Time，b. Commute Time，c. Personalized PageRank**。

**Hitting Time**：*It is equal to the expected length of a random path from Node a to Node e.*（从 a 到 e 的一条随机路径的**期望长度**。）课件：三条路径 a→b→c→e（3）、a→d→e（2）、a→f→g→e（3），**Hitting Time = (3+2+3)/3 = 2.67**。

!!! note "前置知识：期望与随机游走"
    - **期望** $E[X]=\sum_{x}x\cdot\Pr(X=x)$；各结果等可能时就是算术平均。
    - **随机游走 (random walk)**：每一步从当前节点的邻居中等概率选一个（概率 $\frac{1}{\deg(v)}$）走过去；有向图只能沿出边走，每条出边概率 $\frac{1}{\text{out-degree}}$。与 [L15 的 PageRank](L15-web-databases.md#s22) 同一模型（随机矩阵 $M$ 的第 $j$ 列 = 站在 $j$ 时走到各节点的概率）。

**手算：hitting time from a to e**

课件的做法：从 a 出发，每一步在**还没走过的**邻居中等概率选一个，直到第一次到达 e；每条这样的路径是一条 **random path**，hitting time = 随机路径长度的**期望**。

**Step 1：列出所有随机路径及其概率**

| 随机路径 | 第 1 步 | 之后每一步 | 路径概率 | 长度 |
|---|---|---|---|---|
| a→b→c→e（红） | a 有 3 个邻居 b, d, f，选 b 的概率 $\frac{1}{3}$ | 到 b 后未走过的邻居只剩 c（概率 1）；到 c 后只剩 e（概率 1） | $\frac{1}{3}$ | 3 |
| a→d→e（蓝） | 选 d，$\frac{1}{3}$ | 到 d 后只剩 e（概率 1） | $\frac{1}{3}$ | 2 |
| a→f→g→e（绿） | 选 f，$\frac{1}{3}$ | 之后只剩 g，再只剩 e | $\frac{1}{3}$ | 3 |

三条路径的概率和 $=\frac{1}{3}+\frac{1}{3}+\frac{1}{3}=1$ ✓，说明没有漏掉路径。

**Step 2：求期望长度**

$$
H(a,e)=\frac{1}{3}\times 3+\frac{1}{3}\times 2+\frac{1}{3}\times 3=\frac{3+2+3}{3}=\frac{8}{3}\approx 2.67
$$

（精确值 $8/3=2.6667$。）把三条路都算进来；路更多、更短，期望长度就更小。**hitting time 越小 → 越相似**。

!!! example "例子：有向图上的 hitting time（2022 Final Q7(b) 同型）"
    2022 Final Q7 的有向图边为：$a\to b$、$a\to d$、$b\to c$、$c\to e$、$d\to e$、$e\to g$、$g\to f$、$f\to a$。

    - **a 到 e**：a 有 2 条出边（到 b、到 d），各以概率 $\frac{1}{2}$ 被选中。
        - a→b→c→e：概率 $\frac{1}{2}$，长度 3
        - a→d→e：概率 $\frac{1}{2}$，长度 2

        $$
        H(a,e)=\frac{1}{2}\times 3+\frac{1}{2}\times 2=\frac{3+2}{2}=2.5
        $$

    - **e 到 a**：e 只有一条出边 e→g，g 只有 g→f，f 只有 f→a，所以只有一条路径 e→g→f→a，长度 3：$H(e,a)=3$。

    官方答案正是 2.5 和 3。**同一对节点，两个方向的 hitting time 不同**：有向图里 hitting time 不对称。

!!! warning "易错点"
    - **按概率加权，不一定是除以"路径条数"**：课件例子三条路径概率都是 $\frac{1}{3}$，恰好等于简单平均；若中途还有分叉，每条路径概率 = 沿途每一步 $\frac{1}{\text{可选邻居数}}$ 的**乘积**，要做加权平均。
    - 有向图只能顺着箭头走；概率按**出度**分。
    - hitting time 是**距离**（越小越相似），而且**有方向**：$H(a,e)$ 和 $H(e,a)$ 一般不相等。

!!! tip "考点"
    - 计算题：给图（无向或有向），算 $H(u,v)$。步骤：① 从 $u$ 出发列出所有到 $v$ 的随机路径；② 算每条路径的概率（各步 $\frac{1}{\text{可选数}}$ 相乘）；③ 概率 × 长度求和。
    - English: *"The hitting time from node a to node e is the expected length of a random path from node a to node e. Here there are three random paths a→b→c→e, a→d→e and a→f→g→e, each with probability 1/3, so the hitting time = (3+2+3)/3 = 2.67. A smaller hitting time means the two nodes are more similar."*

### Commute Time（往返时间） { #s13 }

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

**Commute Time**：*It is equal to the sum of the hitting time from a to e and the hitting time from e to a.*

$$
\text{CT}(a,e)=H(a,e)+H(e,a)
$$

**手算：本图 a 与 e 的 commute time**

- $H(a,e)=\frac{8}{3}$（上一页已算）。
- $H(e,a)$：e 有 3 个邻居 c、d、g，各以概率 $\frac{1}{3}$ 被选中：

| 随机路径 | 概率 | 长度 |
|---|---|---|
| e→c→b→a | $\frac{1}{3}$ | 3 |
| e→d→a | $\frac{1}{3}$ | 2 |
| e→g→f→a | $\frac{1}{3}$ | 3 |

$$
H(e,a)=\frac{3+2+3}{3}=\frac{8}{3}
$$

$$
\text{CT}(a,e)=\frac{8}{3}+\frac{8}{3}=\frac{16}{3}\approx 5.33
$$

本图 $H(e,a)=H(a,e)$ 只是因为图左右对称，不是一般规律。hitting time 有方向；commute time 把两个方向加起来，**对称 (symmetric)**：$\text{CT}(a,e)=\text{CT}(e,a)$，同样是**距离**，越小越相似。

!!! example "例子：2022 Final Q7(c)"
    有向图（边见上一页的例子）：$H(a,e)=2.5$，$H(e,a)=3$，所以

    $$
    \text{CT}(a,e)=2.5+3=5.5
    $$

!!! tip "考点"
    - 计算：先分别算两个方向的 hitting time，再相加。**有向图一定要分别算**，不能直接 ×2。
    - English: *"The commute time between node a and node e is the sum of the hitting time from a to e and the hitting time from e to a, i.e., CT(a,e) = H(a,e) + H(e,a). It is symmetric. A smaller commute time means the two nodes are more similar."*

!!! warning "易错点"
    - 无向且对称的图碰巧满足 $\text{CT}=2H$，有向图（如 2022 Final）不满足：$2.5+3=5.5\neq 2\times 2.5$。
    - 从 e 回 a 时要从 **e 的出边/邻居**开始列路径，别照抄 a→e 的路径反过来。有向图里反向路径可能根本不存在（2022 Final 中 e 只能经 g、f 回到 a）。

### Personalized PageRank（个性化 PageRank） { #s14 }

![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

**Personalized PageRank**：*It is equal to the likelihood that a random walker walks from a to e.*（从 a 出发的随机游走者走到 e 的可能性。）课件本页没有给数值。

- 它是**相似度**：**值越大越相似**。
- "Personalized"：普通 PageRank（[L15](L15-web-databases.md#s28)）衡量每个节点的**全局**重要性；personalized PageRank **以起点 a 为中心**，衡量每个节点对 a 的重要性（起点不同结果不同）。类比 L15 的迭代，把"随机跳到任意页面"改成"跳回起点 a"：$\mathbf{r}\leftarrow 0.8\,M\mathbf{r}+0.2\,\mathbf{s}$（$\mathbf{s}$ 只有 a 的位置是 1），收敛后的 $r_e$ 即 PPR(a, e)。

!!! tip "考点"
    - 简答：*"Personalized PageRank between node a and node e is the likelihood (probability) that a random walker starting from node a walks to node e. A larger value means the two nodes are more similar."*
    - 与普通 PageRank 的区别：普通 PageRank 衡量节点的**全局**重要性；personalized PageRank 衡量节点**相对某个起点**的重要性/相关度。
    - 列举题：*"Random walk distance: (a) hitting time, (b) commute time, (c) personalized PageRank."* 三个名字要拼对。

!!! warning "易错点"
    hitting time、commute time 是**越小越相似**；personalized PageRank 是概率，**越大越相似**。三者虽然都归在 “random walk distance” 下面，方向却不一样。

### 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

**方法三：Vertex Embedding Distance**：*Each vertex is associated with a d-dimensional vector called “vertex embedding”. We could use this embedding to compute the distance.* 常用欧氏距离：

$$
\text{dist}(a,e)=\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_{i=1}^{d}\left(x_{a,i}-x_{e,i}\right)^2}
$$

距离越小越相似。嵌入向量由下一讲 [L17](L17-gnn.md) 的 GNN 学出（关系紧密的节点得到相近的向量）；有了向量，相似度只需一次距离计算，比枚举路径快得多。

!!! example "手算演示 1：2026 课堂手写笔记（13 Nov）"
    老师在黑板上写了两个三维嵌入（3-dim. vector）：$\mathbf{x}_a=(0.2,0.3,0.5)$，$\mathbf{x}_e=(0.1,0.2,0.6)$。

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

    题目 (e) 接着用一层 GCN 更新 $\mathbf{x}_a$、$\mathbf{x}_e$ 后再算距离（得到 0.004764），见 L17。

**节点相似度三种方法对比（以本章例图 a、e 为例）**

| 方法 | 衡量什么 | a 与 e 的值 | 越小越像 / 越大越像 | 是否对称 |
|---|---|---|---|---|
| 1. Shortest distance | 最短路径的边数 | 2 | 越小越像 | 无向图对称 |
| 2a. Hitting time | a 到 e 随机路径的期望长度 | $8/3\approx 2.67$ | 越小越像 | 不一定（有向图常不对称） |
| 2b. Commute time | $H(a,e)+H(e,a)$ | $16/3\approx 5.33$ | 越小越像 | 对称 |
| 2c. Personalized PageRank | 从 a 出发的游走者走到 e 的概率 | 课件未给 | **越大越像** | 不一定 |
| 3. Vertex embedding distance | 两个 $d$ 维嵌入向量的距离 | 需给定向量 | 越小越像 | 对称 |

!!! tip "考点"
    - 计算：给两个向量算欧氏距离，保留题目要求的小数位（2022 官方答案保留 6 位：0.721110）。
    - 列举题：*"Give three approaches to measure the similarity between two nodes in a graph."* 答：*(1) shortest distance; (2) random walk distance, including hitting time, commute time and personalized PageRank; (3) vertex embedding distance — each vertex is associated with a d-dimensional embedding vector and we compute the (Euclidean) distance between the two vectors.*

!!! warning "易错点"
    - 平方里的减法别弄错符号：$(0.3-0.9)^2=(-0.6)^2=0.36$，平方后一定是正数。
    - 最后一步别忘了**开根号**：$0.52$ 是距离的平方，不是距离。

## 图相似度 { #sec-1-graph-similarity }

### 实例二：图与图之间的相似度 { #s16 }
<span id="s17"></span>

![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }
    ![L16 Slide 17](../assets/slides/L16/s017.jpg){ .slide loading=lazy }

**Instance 2：Graph 1 ↔ Graph 2**：比较**两张完整的图**，同时考虑结构（谁连着谁）和标签（关键词）。应用：化学数据库里找与给定分子结构相似的分子；图数据库里找与查询图相似的数据图。

### 数据图 vs 查询图；方法一：最大公共子图 (MCS) { #s18 }

![L16 Slide 18](../assets/slides/L16/s018.jpg){ .slide loading=lazy }

- **Graph 1 = 数据图 (Data graph)**：第 3 页的例图（a:k1、b:k2、c:k1、d:k3、e:k2、f:k1、g:k2）。
- **Graph 2 = 查询图 (Query graph)**：节点没有名字只有关键词（比较图时只看**结构和标签**），形状和每个位置的关键词都与数据图**完全一样**。
- 三种方法：**1. Maximum common subgraph (MCS)**，**2. Graph Edit Distance (GED)**，**3. Graph Embedding Distance**。

!!! note "前置知识：子图与图同构"
    - **子图 (subgraph)**：选出一部分节点和一部分边（边的两端点都在选中的节点里）。
    - **图同构 (graph isomorphism)**：存在一一对应 $\varphi$，使 $u$–$v$ 有边当且仅当 $\varphi(u)$–$\varphi(v)$ 有边；**带标签的同构**还要求对应节点标签相同。

**最大公共子图 (Maximum Common Subgraph, MCS)**

**定义**：同时（同构地）出现在 Graph 1 和 Graph 2 中的**最大**的那个子图。“最大”一般按节点数或边数衡量。MCS 越大，两张图共享的部分越多，**越相似**。所以 MCS 是一种**相似度**。

!!! example "本例的 MCS"
    - **两图完全相同**（第 18–19 页）：MCS 就是**整张图**（7 个节点、8 条边）。
    - **查询图 e 位置关键词改成 k1**（第 20 页）：关键词多重集合数据图 {k1 × 3, k2 × 3, k3 × 1}、查询图 {k1 × 4, k2 × 2, k3 × 1}，只有关键词相同的节点才能配对，最多配上 $\min(3,4)+\min(3,2)+\min(1,1)=3+2+1=6$ 个节点。舍掉 e，保留边 a–b、b–c、a–d、a–f、f–g，**MCS = 6 个节点、5 条边**（舍掉 b 或 g 也不会更好）。
    - MCS 与下面的 GED 在一般图上都是 **NP-hard**。

!!! tip "考点"
    English: *"The maximum common subgraph (MCS) of two graphs is the largest graph that is isomorphic to a subgraph of both graphs (with matching node labels/keywords). The larger the MCS, the more similar the two graphs."*

### 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }

两图与第 18 页相同，课件结果 **GED = 0**。

**图编辑距离 (Graph Edit Distance, GED)**：把 Graph 1 **变成**（与 Graph 2 同构的）Graph 2 所需的**最少编辑操作次数**（或最小总代价）。

常用的编辑操作 (edit operations)，每次代价为 1：

| 操作 | 英文 |
|---|---|
| 插入一个节点 / 删除一个节点 | node insertion / node deletion |
| 插入一条边 / 删除一条边 | edge insertion / edge deletion |
| 修改一个节点的标签（关键词） | node relabeling (substitution) |
| 修改一条边的标签（如有） | edge relabeling |

两图已经（带关键词地）同构，一次操作都不用做，所以 GED = 0。GED 是**距离**：越小越相似，0 表示两张图完全相同。

### GED 例 2：改一个关键词，GED = 1 { #s20 }

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

与第 19 页只有一处不同：数据图中节点 **e 的关键词是 k2**，查询图对应位置变成 **k1**；结构完全没变，课件结果 **GED = 1**。

**手算：为什么 GED 恰好是 1**

- **上界 (≤ 1)**：对数据图做 1 次操作，把节点 e 的关键词 k2 改成 k1（node relabeling），就得到与查询图完全相同的图。所以 GED ≤ 1。
- **下界 (≥ 1)**：两张图的关键词多重集合不同，数据图 {k1 × 3, k2 × 3, k3 × 1}，查询图 {k1 × 4, k2 × 2, k3 × 1}，不做任何修改不可能同构，所以 GED ≥ 1。
- 综合：**GED = 1**。

!!! warning "易错点"
    - **GED 必须是“最少”操作数**。随便找一种改法得到的只是上界，要说明没有更少的改法（如上面的下界论证）。
    - 课件的 GED = 1 说明**修改标签算 1 次操作**。如果只允许增删，就得删掉节点 e 和它的 3 条边，再插入一个带 k1 的新节点和 3 条边，共 $1+3+1+3=8$ 次。不要这样算。
    - 只看关键词差异不够：如果两张图连边方式也不同，增删边的次数也要算进去。

!!! tip "考点"
    - 计算题可能给两张小图（结构或标签略有差异），问 GED。步骤：① 找出最佳对应关系；② 数需要改的标签、需要增删的节点和边；③ 论证不能更少。
    - English: *"The graph edit distance (GED) between two graphs is the minimum number of edit operations (node/edge insertion, deletion and relabeling) needed to transform one graph into the other. Here only the keyword of node e needs to be changed from k2 to k1, so GED = 1. A smaller GED means the two graphs are more similar."*
    - MCS 与 GED：共同部分越大（MCS 大），需要编辑的越少（GED 小）。本例 GED 0 → 1，MCS 从 7 个节点降到 6 个。

### 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L16 Slide 21](../assets/slides/L16/s021.jpg){ .slide loading=lazy }

**方法三：Graph Embedding Distance**：*Each graph is associated with a d-dimensional vector called “graph embedding”. We could use this embedding to compute the distance.* 思路同节点嵌入，对象换成整张图。

!!! warning "易错点：两个 GED 撞名"
    课件把 **Graph Edit Distance** 和 **Graph Embedding Distance** 都缩写成 “GED”（第 21 页同时出现）。答题时请**写全称**，避免歧义。一般文献里 GED 指 Graph **Edit** Distance。

图嵌入：先用 GNN 得到每个节点的嵌入，再用**读出操作 (readout)** $R$ 汇总成一个图向量（逐维 avg 或 max）：$\mathbf{z}_G=R(\{\mathbf{x}_i\mid i\text{ is a node}\})$（见 L17）。

!!! example "小例子：avg 读出 + 欧氏距离"
    设 $G_1$ 有 3 个节点，嵌入为 $(1,0)$、$(0,1)$、$(1,1)$；$G_2$ 有 2 个节点，嵌入为 $(1,0)$、$(1,1)$。用 avg 读出：

    $$
    \mathbf{z}_{G_1}=\left(\tfrac{1+0+1}{3},\tfrac{0+1+1}{3}\right)=\left(\tfrac{2}{3},\tfrac{2}{3}\right),\qquad \mathbf{z}_{G_2}=\left(\tfrac{1+1}{2},\tfrac{0+1}{2}\right)=(1,0.5)
    $$

    $$
    \text{dist}(G_1,G_2)=\sqrt{\left(\tfrac{2}{3}-1\right)^2+\left(\tfrac{2}{3}-0.5\right)^2}=\sqrt{\tfrac{1}{9}+\tfrac{1}{36}}=\sqrt{\tfrac{5}{36}}\approx 0.3727
    $$

    即使两张图节点数不同，读出后也都是同样维度的向量，可以直接比较。

**图相似度三种方法对比**

| 方法 | 衡量什么 | 越小越像 / 越大越像 | 计算难度 | 第 18–20 页例子 |
|---|---|---|---|---|
| 1. MCS | 两图最大公共子图的大小 | **越大越像** | NP-hard | 相同图：7 节点 8 边；改一个关键词：6 节点 5 边 |
| 2. Graph Edit Distance | 把一张图改成另一张的最少编辑操作数 | 越小越像 | NP-hard | GED = 0；GED = 1 |
| 3. Graph Embedding Distance | 两个 $d$ 维图嵌入向量的距离 | 越小越像 | 得到嵌入后只需算一次向量距离 | 需给定向量 |

!!! tip "考点"
    *"Give three approaches to measure the similarity between two graphs."* 答：*(1) maximum common subgraph (MCS); (2) graph edit distance — the minimum number of edit operations to transform one graph into the other; (3) graph embedding distance — each graph is associated with a d-dimensional embedding vector and we compute the distance between the two vectors.*

## 图划分 { #sec-1-graph-partitioning }

### 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L16 Slide 23](../assets/slides/L16/s023.jpg){ .slide loading=lazy }

*Divide the graph into a number of partitions.* 把图分成若干**分区 (partition)**。*The “cut” is based on the number of edges and/or the workload of each partition.*（切的好坏看**被切断的边数**和/或**每个分区的工作量**。）课件例图被一条虚线切成两半，切断 b–c、d–e、f–g：

| | 分区 $P_1$（虚线左侧） | 分区 $P_2$（虚线右侧） |
|---|---|---|
| 节点 | a, b, d, f（4 个） | c, e, g（3 个） |
| 分区内部的边 | a–b、a–d、a–f（3 条） | c–e、e–g（2 条） |

- **被切断的边 (cut edges)**：b–c、d–e、f–g，**切边数 (edge cut) = 3**。
- **工作量**：4 个节点 vs 3 个节点，已是最均衡的二分。

在所有"3 + 4 个节点"的划分中最少要切 **3** 条边（a、e 分在两边就必须切断三条支路），课件划分是最优之一。若**只看边数**可以切得更少（把 b 单独分出，只切 a–b、b–c 两条），但 1 : 6 极不均衡。实际要**同时**考虑：切边少（机器之间通信少）+ 负载均衡（每台机器工作量差不多）——即 "number of edges **and/or** workload"。

!!! note "割与负载均衡"
    - **割边 (cut edge)**：两端点在**不同块**里的边；割边条数 = cut size / edge cut。
    - **负载均衡 (load balancing)**：每块的工作量（节点数、边数或计算量）尽量相等。
    - 图太大（数十亿节点）要分到多台机器：割边多 → 通信多；负载不均 → 整体时间取决于最慢的机器。

!!! tip "考点"
    - 简答：*"Graph partitioning divides a graph into a number of partitions. The cut is based on the number of edges crossing different partitions (which should be minimized, to reduce communication) and/or the workload of each partition (which should be balanced)."*
    - 可能的小计算：给出一个划分，数割边、数每块的节点数；或者比较两个划分哪个更好，从“割边少”和“负载均衡”两方面答。

!!! warning "易错点"
    - 只追求割边最少，会得到“切下一个小角”这种极不均衡的平凡解。一定要提到 workload balance。
    - 数割边时只数**两端分属不同分区**的边。同一分区内部的边不算。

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
└── 4. GNN → 下一讲 L17
```

**2. 公式与定义表**

| 概念 | 定义 / 公式 | 类型 | 本章例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数（BFS） | 距离 | a–e：2（a→d→e） |
| Hitting time $H(a,e)$ | a 到 e 随机路径长度的期望：$\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | $(3+2+3)/3=2.67$；2022 有向图：2.5 和 3 |
| Commute time | $\text{CT}(a,e)=H(a,e)+H(e,a)$ | 距离，对称 | 本图 $16/3\approx 5.33$；2022：$2.5+3=5.5$ |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 | **相似度**（越大越像） | 课件未给数值 |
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
4. hitting time 按课件的"随机路径（不走回头路）的期望长度"算（本图 2.67），不用教科书马尔可夫链的严格定义。
5. 方向别弄反：shortest distance、hitting time、commute time、embedding distance、GED 都是**越小越像**；personalized PageRank、MCS 是**越大越像**。
6. 欧氏距离最后要开根号；负数平方后是正数。
7. GED 是**最少**操作数，并且改标签算 1 次操作（课件 GED = 1）。
8. “GED” 在课件里同时指 Graph Edit Distance 和 Graph Embedding Distance，答题写全称。
9. 图划分不能只看切边数，还要看 workload 均衡。
