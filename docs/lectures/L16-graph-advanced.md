# L16 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 16 · `16-graph-advancedTopic.ppt` · 共 25 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2022 Q7(a)-(d) · 有向图：随机矩阵、hitting time 2.5、commute time 5.5、嵌入距离 0.721110](../papers/final-2022.md#q7a)；[历年 Final 2022 Q7(e) · 一层 GCN 更新节点 a、e 的嵌入，新距离 0.004764](../papers/final-2022.md#q7e)

## 本章导学 { #intro }

**这一章解决什么问题？** 很多数据天然是一张**图 (graph)**：社交网络里人和人之间的好友关系、蛋白质之间的相互作用、分子里原子之间的化学键、网页之间的超链接（[L15](L15-web-databases.md#s22) 的 PageRank 就是在网页图上算的）。本章是“图”专题的**概念导论**，只有 25 页，围绕三个问题展开：

1. **两个东西有多像？（相似度 similarity）** 分两种情况：
    - **同一张图里的两个节点**有多像（node–node）：最短距离 (shortest distance)、随机游走距离 (random walk distance，含 hitting time / commute time / personalized PageRank)、节点嵌入距离 (vertex embedding distance)。
    - **两张图**有多像（graph–graph）：最大公共子图 (maximum common subgraph, MCS)、图编辑距离 (graph edit distance, GED)、图嵌入距离 (graph embedding distance)。
2. **怎样把一张大图切成几块？（图划分 graph partitioning）** 切的时候要看被切断的边数和/或每一块的工作量 (workload)。
3. **图神经网络 (Graph Neural Network, GNN)**：本讲只预告，下一讲（[L17](L17-gnn.md)）详细讲。GNN 的一个主要产物，正是本章第 15、21 页用到的“节点嵌入 / 图嵌入向量”。

**在数据挖掘里的位置（补充）**：前面各章（关联规则、聚类、分类）处理的大多是“一行一条记录”的表格数据。图数据多了一样东西：**对象之间的关系（边）**。聚类、分类、离群点检测都离不开“相似度/距离”，本章要回答的就是：数据是图的时候，相似度该怎么定义。

**学习路线（全章 25 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–4](#s1) | 图的基本概念与应用 | 节点、边、关键词；贯穿全章的 7 节点例图；蛋白质、分子、社交网络 |
| [5–9](#s5) | 相似度总览 | 相似度定义在两个对象之间；两种实例：节点–节点、图–图 |
| [10–15](#s10) | 节点相似度 | 最短距离 = 2；hitting time = (3+2+3)/3 = 2.67；commute time；personalized PageRank；vertex embedding distance |
| [16–21](#s16) | 图相似度 | 数据图 vs 查询图；MCS；GED = 0 与 GED = 1 两个例子；graph embedding distance |
| [22–23](#s22) | 图划分 | 按“被切断的边数”和/或“每块的工作量”来切 |
| [24–25](#s24) | GNN 预告 | 留到下一讲 L17 |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 本站补课位置 |
|---|---|---|
| 图的基本术语：节点、边、无向/有向、邻居、度、路径、路径长度 | 全章 | [Slide 3](#s3) |
| 相似度与距离的关系 | 第 6–21 页 | [Slides 6–7](#s6) |
| 广度优先搜索 (BFS) 求最短路径 | 最短距离 | [Slide 10](#s10) |
| 概率、期望 (expected value)、随机游走 (random walk) | hitting time、commute time | [Slides 11–12](#s11) |
| 随机矩阵 (stochastic matrix)、PageRank 迭代 | personalized PageRank | [Slide 14](#s14)（并链接 L15） |
| 向量、欧氏距离 (Euclidean distance) | vertex / graph embedding distance | [Slide 15](#s15) |
| 子图 (subgraph)、图同构 (isomorphism)、带标签的匹配 | MCS、GED | [Slide 18](#s18)、[Slide 19](#s19) |
| 割 (cut)、负载均衡 (load balancing) | 图划分 | [Slide 23](#s23) |

!!! tip "考试重要度：中（计算部分可能以小题出现，常和 L15、L17 合在一道大题里）"
    根据本站收集的历年材料：

    - **2022 Final Q7(a)–(d)**：给一个**有向图** a–g，要求写随机矩阵（L15）、算 a 到 e 的 **hitting time**（答案 2.5）、a 与 e 的 **commute time**（2.5 + 3 = 5.5）、给定嵌入向量算 **vertex embedding distance**（0.721110）。同一题的 (e) 部分接着用 GCN（L17）更新嵌入，再算一次距离。对应本章 [Slide 12](#s12)、[Slide 13](#s13)、[Slide 15](#s15)。
    - **2026 课堂手写笔记（13 Nov）**：在黑板上用三维向量算了 a、e 两个节点的嵌入欧氏距离（[Slide 15](#s15)）。
    - 往届同学的 cheat sheet 只抄了两行：“Random Walk is the expected length of a random path (Hitting time)”和“Maximum common subgraph, Graph Edit Distance, Embedding distance”。说明本章考点集中在：**会算 hitting / commute time、嵌入距离，会列举并解释节点/图相似度的三类方法，会算简单的 GED**。

---

## 图的基本概念与应用 { #sec-1-graph-basics }

### Slide 1 · 标题页：Graph – Advanced Topics { #s1 }

![L16 Slide 1](../assets/slides/L16/s001.jpg){ .slide loading=lazy }

COMP5331 第 16 讲，主题是 **图：高级专题 (Graph – Advanced Topics)**，由 Raymond Wong 准备并讲授。这一讲很短（25 页），是下一讲**图神经网络 (GNN, L17)** 的铺垫：先建立“节点/图之间怎么算相似度”的概念，再在 L17 用 GNN 来学习节点和图的嵌入向量。

---

### Slide 2 · 大纲：① 图 (Graph) { #s2 }

![L16 Slide 2](../assets/slides/L16/s002.jpg){ .slide loading=lazy }

本讲大纲共四部分，橙色虚线圈表示现在讲第 1 部分：

1. **Graph**（图是什么、有哪些应用）← 当前
2. **Similarity**（相似度：节点之间、图之间）
3. **Graph Partitioning**（图划分）
4. **Graph Neural Network (GNN)**（图神经网络，下一讲细讲）

这张大纲页会在第 5、22、24 页重复出现，每次圈住下一部分。

---

### Slide 3 · 什么是图：节点、边、关键词 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

**这一页在说什么**

页面右侧的图例说明了三种元素：

- **节点 (Node)**：黄色圆圈，名字是 a、b、c、d、e、f、g，共 7 个。
- **边 (Edge)**：连接两个节点的黑线，**没有箭头**，所以这是**无向图 (undirected graph)**，共 8 条边。
- **关键词 (Keyword)**：每个节点旁边粉色方框里的标签 k1、k2 或 k3，表示这个节点带有的关键词（属性）。

这张图会**贯穿整章**（第 10–15、18–21、23 页都用它），务必把它记熟。把图上的信息整理成表（邻接表 adjacency list）：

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

用 ASCII 画出来，结构其实非常规整：a 和 e 之间有**三条互不相交的路**，上面一条经过 b、c，中间一条经过 d，下面一条经过 f、g。

```text
            b(k2) ───── c(k1)
           /                \
   a(k1) ───── d(k3) ───── e(k2)
           \                /
            f(k1) ───── g(k2)
```

**核对**：所有节点的度加起来 $3+2+2+2+3+2+2=16=2\times 8$，等于边数的 2 倍（每条边贡献两个端点各 1 度），说明表格没有漏边。

!!! note "前置知识：图的基本术语"
    - **图 (graph)** $G=(V,E)$：$V$ 是**节点/顶点 (node / vertex)** 的集合，$E$ 是**边 (edge)** 的集合，每条边连接两个节点。本页 $V=\{a,b,c,d,e,f,g\}$，$\lvert V\rvert=7$，$\lvert E\rvert=8$。
    - **无向图 (undirected graph)**：边没有方向，a–b 既可以从 a 走到 b，也可以从 b 走到 a。**有向图 (directed graph)**：边带箭头，$a\to b$ 只能从 a 走到 b（2022 Final Q7 用的就是有向图）。
    - **邻居 (neighbor)**：和 $v$ 有边直接相连的节点，记作 $N(v)$。例如 $N(a)=\{b,d,f\}$。
    - **度 (degree)**：邻居的个数，$\deg(v)=\lvert N(v)\rvert$。有向图里分**出度 (out-degree)** 和**入度 (in-degree)**。
    - **握手定理 (handshake lemma)**：无向图中 $\sum_{v}\deg(v)=2\lvert E\rvert$。
    - **路径 (path)**：沿着边一步一步走出来的节点序列，例如 a→b→c→e。**路径长度 (length)** = 经过的**边数**，a→b→c→e 长度是 3（不是 4 个节点）。
    - **简单路径 (simple path)**：不重复经过任何节点的路径。
    - **带标签的图 (labeled / attributed graph)**：节点（或边）上带有标签、属性。本页的关键词 k1/k2/k3 就是节点标签。

!!! info "直观理解（补充）"
    可以把它想成一个小型社交网络：节点是人，边是好友关系，关键词是这个人的兴趣标签（k1 = 篮球，k2 = 音乐……）。带关键词的图常用于“图上的关键词查询”：找一小块连通的子图，使它覆盖所有要查的关键词。这一用法是补充背景，课件只画了图，没有展开。

!!! tip "考点"
    - 题目常给一张这样的小图，接着让你算节点相似度（第 10–15 页）或图相似度（第 18–21 页）。第一步永远是**把邻接表写出来**，然后用握手定理核对边数，可以避免后面算错。
    - English: *"A graph $G=(V,E)$ consists of a set of nodes (vertices) $V$ and a set of edges $E$. Each node may be associated with keywords (labels)."*

---

### Slide 4 · 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L16 Slide 4](../assets/slides/L16/s004.jpg){ .slide loading=lazy }

**这一页在说什么**

三个真实世界里“天然是图”的例子（每张图下方有绿色标签）：

| 应用 | 图片内容 | 节点是什么 | 边是什么 |
|---|---|---|---|
| **蛋白质相互作用网络 (Protein Interaction)** | 左图：几百个彩色小圆点，用细线密密麻麻连在一起 | 蛋白质 | 两个蛋白质之间存在相互作用 |
| **分子 (Molecule)** | 中图：深蓝色棍状结构，旁边有红色小字（如 Trp76、Tyr71、Gly74、Asn37、Ser36、Ser35、Asp32、Asp228、Wat），红色虚线连接部分原子 | 原子（或氨基酸残基） | 化学键；红色虚线推测表示氢键等相互作用（推测） |
| **社交网络 (Social Network)** | 右图：几个中心节点向外辐射出大量红色和蓝色的边；右上角是 Facebook、LinkedIn、Twitter、Pinterest 的图标 | 用户 | 好友 / 关注关系 |

**为什么重要**：这些领域都需要回答“两个蛋白质/分子/用户是否相似”（例如新药分子和已知药物分子像不像、给用户推荐“可能认识的人”），也需要把超大的社交图切开放到多台机器上处理。这就引出了后面的“相似度”和“图划分”两部分。

!!! tip "考点"
    简答题可能问 “Give some real-life applications of graph data.” 标准答法：*protein–protein interaction networks (nodes = proteins, edges = interactions), molecules (nodes = atoms, edges = chemical bonds), social networks such as Facebook / LinkedIn / Twitter (nodes = users, edges = friendships / follow relationships).* 一定要说清**节点和边分别代表什么**。

---

## 相似度总览 { #sec-1-similarity-overview }

### Slide 5 · 大纲：② 相似度 (Similarity) { #s5 }

![L16 Slide 5](../assets/slides/L16/s005.jpg){ .slide loading=lazy }

大纲页，橙色圈移到第 2 部分 **Similarity**。这是本讲篇幅最大的部分（第 6–21 页）。

---

### Slides 6–7 · 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }
    ![L16 Slide 7](../assets/slides/L16/s007.jpg){ .slide loading=lazy }

**这一页在说什么**

- 第 6 页：*“Similarity” is defined based on two objects.* 相似度是针对**两个对象**定义的。下面画了 Object 1 和 Object 2 两个圆，中间一个双向箭头写着 Similarity。
- 第 7 页：去掉文字，只留下这张示意图。这是过渡动画，下一页会把它展开成两种具体情形。

**为什么**：相似度一定是“两两之间”的量，记作 $\text{sim}(o_1,o_2)$。双向箭头暗示它通常是**对称的**，即 $\text{sim}(o_1,o_2)=\text{sim}(o_2,o_1)$。不过后面会看到 hitting time 在有向图里并不对称。

!!! note "前置知识：相似度 (similarity) 与距离 (distance)"
    - **相似度**：越**大**越像。例如余弦相似度、personalized PageRank（第 14 页）、最大公共子图的大小（第 18 页）。
    - **距离 / 不相似度 (dissimilarity)**：越**小**越像，两者完全相同时通常为 0。例如欧氏距离（L04 聚类用过）、最短距离（第 10 页）、hitting time（第 12 页）、图编辑距离（第 19 页）。
    - 两者可以互相转换（补充），例如 $\text{sim}=\frac{1}{1+\text{dist}}$：距离 0 对应相似度 1，距离越大相似度越接近 0。
    - 本章第 10–21 页列出的方法大多是**距离**。答题时一定要说清楚“值越小越相似”还是“越大越相似”。

---

### Slides 8–9 · 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }
    ![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

**这一页在说什么**

第 8 页把抽象的 “Object 1 ↔ Object 2” 落到图数据上，分成两种**实例 (instance)**，各用一个浅黄色框表示：

| 实例 | 比较的两个对象 | 典型问题 | 本讲页码 |
|---|---|---|---|
| **Instance 1**（第 8 页被橙色虚线圈住） | **Node 1 ↔ Node 2**：同一张图中的两个节点 | 社交网络里 a 和 e 两个用户有多像？要不要推荐他们互加好友？ | 第 9–15 页 |
| **Instance 2** | **Graph 1 ↔ Graph 2**：两张不同的图 | 一个新分子和数据库里的某个分子结构像不像？ | 第 16–21 页 |

第 9 页只保留 “Node 1 ↔ Similarity ↔ Node 2” 这一行，表示接下来先讲 Instance 1。

!!! tip "考点"
    简答题：*"What are the two instances of similarity in graph data?"* 答：*(1) similarity between two nodes in the same graph (node similarity); (2) similarity between two graphs (graph similarity).* 后面再分别列出各自的三种方法（见[本章知识点速查](#summary)）。

---

## 节点相似度 { #sec-1-node-similarity }

### Slide 10 · 方法一：最短距离 (Shortest Distance) { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

**这一页在说什么**

- 顶部：Node 1 ↔ Similarity ↔ Node 2，下面的绿色标签说明例子是 **Node 1 = Node a，Node 2 = Node e**。图中 a 和 e 被橙色虚线圈出。（页面标题 “2. Similarity” 被 Node 1 的圆挡住了，只露出 “2. …arity”。）
- 右侧蓝框 **Three Approaches**（三种方法），本页先出现第 1 种：**1. Shortest distance between Node a and Node e**。
- 图中 a–d–e 这两条边被加粗成深蓝色，气泡写着 **Shortest distance = 2**。

**手算核对：用 BFS 求 a 到 e 的最短距离**

**最短距离 (shortest distance)** = 两点之间所有路径中，**边数最少**那条的边数（无权图）。

| BFS 层 | 节点 | 说明 |
|---|---|---|
| 第 0 层（距离 0） | a | 起点 |
| 第 1 层（距离 1） | b, d, f | a 的邻居 |
| 第 2 层（距离 2） | c（来自 b）、**e（来自 d）**、g（来自 f） | 第 1 层节点的、还没访问过的邻居 |

e 在第 2 层第一次出现，所以 **shortest distance(a, e) = 2**，对应路径 a→d→e，与课件一致 ✓。

也可以把 a 到 e 的三条简单路径全部列出来再取最小值：a→b→c→e（长度 3）、a→d→e（长度 2）、a→f→g→e（长度 3），$\min(3,2,3)=2$ ✓。距离不可能是 1，因为 a 和 e 之间没有直接相连的边。

!!! note "前置知识：广度优先搜索 (Breadth-First Search, BFS)"
    在**无权图**中求一个起点到其他所有节点的最短距离：

    ```text
    1. 起点 s 的距离设为 0，放进队列；其余节点标记为“未访问”
    2. 从队列取出一个节点 u；对 u 的每个未访问邻居 w：
         dist(w) = dist(u) + 1，标记 w 为已访问，把 w 放进队列
    3. 重复 2 直到队列为空
    ```

    时间复杂度 $O(\lvert V\rvert+\lvert E\rvert)$（补充）。如果边有权重（例如道路长度），就要用 Dijkstra 算法，本课不涉及。

**为什么用它、它有什么不足**

- 优点：概念简单、算得快，“离得近 = 像”很符合直觉（社交网络里的“二度好友”）。
- 不足：它**只看一条最短路径**，忽略了其余路径。本例中 a 和 e 之间有**三条**路，而 a 和 c 之间（a→b→c）最短距离也是 2，但两点之间只有“一条短路 + 一条绕远路”。直觉上 a、e 的联系更紧密，最短距离却分不出来。这就是下一页引入**随机游走距离**的动机：它把所有路径都考虑进去。

!!! tip "考点"
    - 计算：给一张小图，写出 shortest distance。注意距离是**边数**，不是节点数。
    - English: *"The shortest distance between two nodes is the number of edges on the shortest path between them. A smaller shortest distance means the two nodes are more similar."*

!!! warning "易错点"
    - a→d→e 经过 3 个节点、2 条边，距离是 **2**，不是 3。
    - 最短距离是**距离**，越小越相似。不要写成“距离大 = 相似度高”。

---

### Slides 11–12 · 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }
    ![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

**这一页在说什么**

- **第 11 页**新增第 2 种方法：**2. Random walk distance between Node a and Node e**（a 与 e 之间的随机游走距离）。
- **第 12 页**列出随机游走距离的三个具体版本：**a. Hitting Time，b. Commute Time，c. Personalized PageRank**。红色箭头指向 a，表示本页先讲 **Hitting Time**：
    - 气泡定义：*It is equal to the expected length of a random path from Node a to Node e.* 即 **从 a 到 e 的一条随机路径的期望长度**。
    - 图中用三种颜色标出 a 到 e 的三条路径，每条旁边写着长度：
        - **红色** a→b→c→e，长度 **3**
        - **蓝色** a→d→e，长度 **2**
        - **绿色** a→f→g→e，长度 **3**
    - 绿框结果：**Hitting Time = (3+2+3)/3 = 2.67**。

!!! note "前置知识：概率、期望 (expected value)、随机游走 (random walk)"
    - **期望**：随机变量 $X$ 的“概率加权平均值”，$E[X]=\sum_{x}x\cdot\Pr(X=x)$。例：掷一枚公平骰子，$E[X]=\frac{1+2+3+4+5+6}{6}=3.5$。当每种结果**等可能**时，期望就是普通的算术平均。
    - **随机游走**：一个“随机游走者 (random walker)”站在某个节点上，每一步从当前节点的邻居中**随机选一个**（通常等概率，每个邻居的概率是 $\frac{1}{\deg(v)}$）走过去，然后重复。有向图中只能沿出边走，每条出边的概率是 $\frac{1}{\text{out-degree}}$。
    - 这和 [L15 的 PageRank](L15-web-databases.md#s22) 是同一个模型：随机矩阵 (stochastic matrix) $M$ 的第 $j$ 列，就是“站在 $j$ 时走到各个节点的概率”。

**手算：hitting time from a to e**

课件的做法（结合定义理解）：随机游走者从 a 出发，每一步在**还没走过的**邻居中等概率选一个，直到第一次到达 e。这样走出来的每条路径叫一条 **random path（随机路径）**，hitting time = 随机路径长度的**期望**。“不走回头路”这一条是根据课件只列了三条简单路径推断出来的（推测）。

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

与课件 **2.67** 一致 ✓（精确值 $8/3=2.6667$，四舍五入到两位小数为 2.67）。

**它比最短距离好在哪里？** 最短距离只认最短的那条路 = 2；hitting time 把三条路都算进来，得到 2.67。如果 a、e 之间的路更多、更短，期望长度就更小，表示两者联系更紧密。**hitting time 越小 → 越相似**。

!!! example "例子：有向图上的 hitting time（2022 Final Q7(b) 同型）"
    2022 Final Q7 的有向图边为：$a\to b$、$a\to d$、$b\to c$、$c\to e$、$d\to e$、$e\to g$、$g\to f$、$f\to a$。

    - **a 到 e**：a 有 2 条出边（到 b、到 d），各以概率 $\frac{1}{2}$ 被选中。
        - a→b→c→e：概率 $\frac{1}{2}$，长度 3
        - a→d→e：概率 $\frac{1}{2}$，长度 2

        $$
        H(a,e)=\frac{1}{2}\times 3+\frac{1}{2}\times 2=\frac{3+2}{2}=2.5
        $$

    - **e 到 a**：e 只有一条出边 e→g，g 只有 g→f，f 只有 f→a，所以只有一条路径 e→g→f→a，长度 3：$H(e,a)=3$。

    官方答案正是 2.5 和 3。**同一对节点，两个方向的 hitting time 不同**：有向图里 hitting time 不对称。完整题解见 [2022 Final 试卷页](../papers/final-2022.md)。

!!! warning "易错点"
    - **分母是概率，不一定是“路径条数”**。课件例子里三条路径的概率都是 $\frac{1}{3}$，所以恰好等于简单平均 $(3+2+3)/3$。如果在路径中途还有分叉（例如走到某个中间节点后又有 2 条可走的路），那么每条路径的概率 = 沿途每一步 $\frac{1}{\text{可选邻居数}}$ 的**乘积**，要做加权平均，不能直接除以路径条数。考试遇到这种图时，写清你的假设。
    - 有向图只能顺着箭头走；概率按**出度**分。
    - hitting time 是**距离**（越小越相似），而且**有方向**：$H(a,e)$ 和 $H(e,a)$ 一般不相等。

??? info "补充：教科书里“严格”的 hitting time（了解即可，考试按课件算）"
    在马尔可夫链 (Markov chain) 理论里，hitting time 的严格定义允许游走者**走回头路、反复经过同一节点**，只要第一次到达 e 就停。设 $h(v)$ 为从 $v$ 出发到达 e 的期望步数，则 $h(e)=0$，其余节点满足“走一步 + 下一个位置的期望”：

    $$
    h(v)=1+\frac{1}{\deg(v)}\sum_{w\in N(v)}h(w)
    $$

    本图关于“a↔e、b↔c、f↔g”对称，上下两条支路一样，所以 $h(f)=h(b)$、$h(g)=h(c)$。依次代入：

    $$
    \begin{aligned}
    h(c)&=1+\tfrac{1}{2}\big(h(b)+0\big)\\
    h(b)&=1+\tfrac{1}{2}\big(h(a)+h(c)\big)\;\Rightarrow\;h(b)=2+\tfrac{2}{3}h(a)\\
    h(d)&=1+\tfrac{1}{2}\big(h(a)+0\big)\\
    h(a)&=1+\tfrac{1}{3}\big(2h(b)+h(d)\big)=\tfrac{8}{3}+\tfrac{11}{18}h(a)\;\Rightarrow\;h(a)=\tfrac{48}{7}\approx 6.86
    \end{aligned}
    $$

    得到 $48/7\approx 6.86$，比课件的 2.67 大得多，因为真实的随机游走会来回绕。**课件和 2022 Final 官方答案都用“随机路径的期望长度”这个简化版本**，考试按课件算即可。看到教科书或维基百科上的数字不同，不要慌。

!!! tip "考点"
    - 计算题：给图（无向或有向），算 $H(u,v)$。步骤：① 从 $u$ 出发列出所有到 $v$ 的随机路径；② 算每条路径的概率（各步 $\frac{1}{\text{可选数}}$ 相乘）；③ 概率 × 长度求和。
    - English: *"The hitting time from node a to node e is the expected length of a random path from node a to node e. Here there are three random paths a→b→c→e, a→d→e and a→f→g→e, each with probability 1/3, so the hitting time = (3+2+3)/3 = 2.67. A smaller hitting time means the two nodes are more similar."*

---

### Slide 13 · Commute Time（往返时间） { #s13 }

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

**这一页在说什么**

红色箭头移到 **b. Commute Time**。气泡定义：*It is equal to the sum of the hitting time from a to e and the hitting time from e to a.* 即

$$
\text{CT}(a,e)=H(a,e)+H(e,a)
$$

“commute” 是“通勤、往返”的意思：从 a 走到 e，再从 e 走回 a，总共要走的期望长度。**本页没有给出数值，下面补算。**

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

本图里 $H(e,a)=H(a,e)$ 是因为图本身左右对称（交换 a↔e、b↔c、f↔g 后图不变），并不是一般规律。

**为什么要有 commute time？** hitting time 有方向，$H(a,e)\neq H(e,a)$ 是常态（见 2022 Final 的有向图：2.5 vs 3）。相似度最好是对称的，所以把两个方向加起来，得到**对称 (symmetric)** 的量：$\text{CT}(a,e)=\text{CT}(e,a)$。commute time 同样是**距离**，越小越相似。

!!! example "例子：2022 Final Q7(c)"
    有向图（边见上一页的例子）：$H(a,e)=2.5$，$H(e,a)=3$，所以

    $$
    \text{CT}(a,e)=2.5+3=5.5
    $$

    与官方答案一致。

??? info "补充：教科书里“严格”的 commute time"
    按严格的马尔可夫链定义（允许回头），本图 $H(a,e)=H(e,a)=\frac{48}{7}$，所以 $\text{CT}=\frac{96}{7}\approx 13.71$。还有一个漂亮的公式：$\text{CT}(u,v)=2\lvert E\rvert\cdot R_{\text{eff}}(u,v)$。把每条边看成 1 欧姆电阻，三条支路（电阻 3、2、3）并联，$R_{\text{eff}}=\frac{1}{1/3+1/2+1/3}=\frac{6}{7}$，于是 $2\times 8\times\frac{6}{7}=\frac{96}{7}$，两种算法吻合。课程不要求，考试按课件的简化定义算。

!!! tip "考点"
    - 计算：先分别算两个方向的 hitting time，再相加。**有向图一定要分别算**，不能直接 ×2。
    - English: *"The commute time between node a and node e is the sum of the hitting time from a to e and the hitting time from e to a, i.e., CT(a,e) = H(a,e) + H(e,a). It is symmetric. A smaller commute time means the two nodes are more similar."*

!!! warning "易错点"
    - 无向且对称的图碰巧满足 $\text{CT}=2H$，有向图（如 2022 Final）不满足：$2.5+3=5.5\neq 2\times 2.5$。
    - 从 e 回 a 时要从 **e 的出边/邻居**开始列路径，别照抄 a→e 的路径反过来。有向图里反向路径可能根本不存在（2022 Final 中 e 只能经 g、f 回到 a）。

---

### Slide 14 · Personalized PageRank（个性化 PageRank） { #s14 }

![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

**这一页在说什么**

红色箭头移到 **c. Personalized PageRank**。气泡定义：*It is equal to the likelihood that a random walker walks from a to e.* 即 **一个从 a 出发的随机游走者走到 e 的可能性（概率）**。本页没有给数值。

**理解**

- 与前两种相反，它是**相似度**：**值越大越相似**。从 a 出发的游走者越容易走到 e，说明 e 对 a 来说越“相关”。
- “Personalized（个性化）”的意思是：普通 PageRank（[L15](L15-web-databases.md#s28)）计算每个网页**对全体用户**的重要性；personalized PageRank 则**以某个起点 a 为中心**，计算每个节点**对 a 而言**的重要性。不同的起点算出不同的结果，所以叫“个性化”。

!!! note "前置知识：PageRank 回顾（L15）"
    - 随机矩阵 $M$：$M_{ij}$ = 站在节点 $j$ 时下一步走到节点 $i$ 的概率，**每一列之和为 1**。
    - 基本迭代 $\mathbf{r}\leftarrow M\mathbf{r}$。为避免 spider trap，L15 第 28 页改为 $\mathbf{r}\leftarrow 0.8\,M\mathbf{r}+\mathbf{c}$，$\mathbf{c}$ 的每个分量都是 0.2，相当于“每一步有 20% 的机会随机跳到任意页面”（课件的初始值是全 1，总和为页面数）。
    - **Personalized PageRank（补充）**：把“随机跳到任意页面”改成“**跳回起点 a**”：

    $$
    \mathbf{r}\leftarrow 0.8\,M\mathbf{r}+0.2\,\mathbf{s},\qquad \mathbf{s}=(1,0,0,\dots,0)^{T}\ (\text{只有 }a\text{ 的位置是 }1)
    $$

    收敛后 $\mathbf{r}$ 的第 $e$ 个分量 $r_e$ 就是“从 a 出发的游走者停留在 e 的概率”，即 PPR(a, e)。（0.8 / 0.2 沿用 L15 的取值；课件本页没有给出计算公式，这里属于补充，推测。）

??? example "补充：在本章例图上算一次 Personalized PageRank（课件未给数字）"
    **Step 1：写随机矩阵 $M$**（列 = 出发节点，行 = 到达节点；度为 3 的节点每个邻居 $\frac{1}{3}$，度为 2 的每个邻居 $\frac{1}{2}$）

    | 行=到，列=从 | a | b | c | d | e | f | g |
    |---|---|---|---|---|---|---|---|
    | a | 0 | 1/2 | 0 | 1/2 | 0 | 1/2 | 0 |
    | b | 1/3 | 0 | 1/2 | 0 | 0 | 0 | 0 |
    | c | 0 | 1/2 | 0 | 0 | 1/3 | 0 | 0 |
    | d | 1/3 | 0 | 0 | 0 | 1/3 | 0 | 0 |
    | e | 0 | 0 | 1/2 | 1/2 | 0 | 0 | 1/2 |
    | f | 1/3 | 0 | 0 | 0 | 0 | 0 | 1/2 |
    | g | 0 | 0 | 0 | 0 | 1/3 | 1/2 | 0 |

    核对：每一列之和都是 1（例如 a 列 $\frac{1}{3}\times 3=1$，b 列 $\frac{1}{2}+\frac{1}{2}=1$）✓。

    **Step 2：迭代** $\mathbf{r}^{(k+1)}=0.8\,M\mathbf{r}^{(k)}+0.2\,\mathbf{s}$，从 $\mathbf{r}^{(0)}=\mathbf{s}$ 开始（游走者一开始在 a）

    | 迭代 | a | b | c | d | e | f | g |
    |---|---|---|---|---|---|---|---|
    | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
    | 1 | 0.2 | 0.2667 | 0 | 0.2667 | 0 | 0.2667 | 0 |
    | 2 | 0.52 | 0.0533 | 0.1067 | 0.0533 | 0.1067 | 0.0533 | 0.1067 |
    | 3 | 0.264 | 0.1813 | 0.0498 | 0.1671 | 0.1067 | 0.1813 | 0.0498 |
    | 收敛 | 0.3499 | 0.1256 | 0.0806 | 0.1237 | **0.1140** | 0.1256 | 0.0806 |

    逐项核对第 1、2 次迭代：

    - 第 1 次：$M\mathbf{r}^{(0)}$ 就是 $M$ 的 a 列，b、d、f 各得 $\frac{1}{3}$，乘 0.8 得 $0.2667$；a 再加 $0.2\times 1=0.2$。e 为 0，因为一步走不到 e。
    - 第 2 次：e 只能从 c、d、g 走来，$M\mathbf{r}^{(1)}$ 的 e 分量 $=\frac{1}{2}\times 0+\frac{1}{2}\times 0.2667+\frac{1}{2}\times 0=0.1333$，乘 0.8 得 $0.1067$。a 分量 $=\frac{1}{2}(0.2667\times 3)=0.4$，乘 0.8 得 $0.32$，加 0.2 得 $0.52$。

    **结论**：PPR(a, e) ≈ 0.114，PPR(a, c) ≈ 0.081。a 到 e、a 到 c 的最短距离**都是 2**，但 a、e 之间有三条路，a、c 之间只有一条短路，所以 PPR 认为 **e 比 c 更接近 a**。这正好弥补了最短距离的不足（第 10 页）。收敛后所有分量之和为 1，是一个概率分布。

!!! tip "考点"
    - 简答：*"Personalized PageRank between node a and node e is the likelihood (probability) that a random walker starting from node a walks to node e. A larger value means the two nodes are more similar."*
    - 与 L15 的区别：普通 PageRank 衡量节点的**全局**重要性；personalized PageRank 衡量节点**相对某个起点**的重要性/相关度。
    - 列举题：*"Random walk distance: (a) hitting time, (b) commute time, (c) personalized PageRank."* 三个名字要拼对。

!!! warning "易错点"
    hitting time、commute time 是**越小越相似**；personalized PageRank 是概率，**越大越相似**。三者虽然都归在 “random walk distance” 下面，方向却不一样。

---

### Slide 15 · 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

**这一页在说什么**

右下角出现第 3 种方法：**3. Vertex Embedding Distance between Node a and Node e**。气泡：*Each vertex is associated with a d-dimensional vector called “vertex embedding”. We could use this embedding to compute the distance.* 即：每个节点对应一个 $d$ 维向量，叫**节点嵌入 (vertex embedding)**，用这两个向量之间的距离来衡量两个节点的相似度。至此，节点相似度的三种方法全部列出。

!!! note "前置知识：向量与欧氏距离 (Euclidean distance)"
    - $d$ 维向量就是 $d$ 个数排成一列：$\mathbf{x}_a=(x_{a,1},x_{a,2},\dots,x_{a,d})$。
    - 两个向量之间的**欧氏距离** = 对应分量差的平方和再开根号（就是 L04 聚类里用的距离）：

    $$
    \text{dist}(a,e)=\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_{i=1}^{d}\left(x_{a,i}-x_{e,i}\right)^2}
    $$

    - 距离越小，两个向量越接近，两个节点越相似。（补充：也可以用余弦相似度 $\frac{\mathbf{x}_a\cdot\mathbf{x}_e}{\lVert\mathbf{x}_a\rVert\,\lVert\mathbf{x}_e\rVert}$，值越大越相似。课件和历年考题用的是欧氏距离。）

**嵌入向量从哪里来？** 课件本页只说“每个节点有一个嵌入”。下一讲 [L17](L17-gnn.md) 的 GNN 就是用来**学习**这些向量的：它根据节点自身的特征和邻居的信息算出 $\mathbf{x}_a$，使图上关系紧密的节点得到相近的向量。（补充：DeepWalk、node2vec 等方法也能生成节点嵌入。）一旦有了向量，算相似度就只需要一次简单的距离计算，比枚举路径快得多。这也是 [L18 向量数据库](L18-vector-db.md) 要解决的问题：在海量向量里快速找最近的那些。

!!! example "手算演示 1：2026 课堂手写笔记（13 Nov）"
    老师在黑板上写了两个三维嵌入（3-dim. vector）：$\mathbf{x}_a=(0.2,0.3,0.5)$，$\mathbf{x}_e=(0.1,0.2,0.6)$。

    $$
    \begin{aligned}
    \text{dist}(a,e)&=\sqrt{(0.2-0.1)^2+(0.3-0.2)^2+(0.5-0.6)^2}\\
    &=\sqrt{0.01+0.01+0.01}=\sqrt{0.03}\approx 0.1732
    \end{aligned}
    $$

    （笔记只写了算式，数值是本站补算的。）同页还举了一个“向量 = 一串数值属性”的例子：Ray 的成绩 (Computer, History) = (100, 40)，Mary = (40, 90)，距离 $\sqrt{60^2+50^2}=\sqrt{6100}\approx 78.10$（本站补算）。

!!! example "手算演示 2：2022 Final Q7(d)"
    $\mathbf{x}_a=(0.3,0.5)$，$\mathbf{x}_e=(0.9,0.1)$：

    $$
    \text{dist}(a,e)=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=\sqrt{0.36+0.16}=\sqrt{0.52}\approx 0.721110
    $$

    与官方答案 0.721110 一致。题目 (e) 部分接着用一层 GCN 更新 $\mathbf{x}_a$、$\mathbf{x}_e$ 后再算距离（得到 0.004764），见 L17。

**节点相似度三种方法对比（以本章例图 a、e 为例）**

| 方法 | 衡量什么 | a 与 e 的值 | 越小越像 / 越大越像 | 是否对称 |
|---|---|---|---|---|
| 1. Shortest distance | 最短路径的边数 | 2 | 越小越像 | 无向图对称 |
| 2a. Hitting time | a 到 e 随机路径的期望长度 | $8/3\approx 2.67$ | 越小越像 | 不一定（有向图常不对称） |
| 2b. Commute time | $H(a,e)+H(e,a)$ | $16/3\approx 5.33$（本站补算） | 越小越像 | 对称 |
| 2c. Personalized PageRank | 从 a 出发的游走者走到 e 的概率 | ≈ 0.114（补充，阻尼 0.8） | **越大越像** | 不一定 |
| 3. Vertex embedding distance | 两个 $d$ 维嵌入向量的距离 | 需给定向量 | 越小越像 | 对称 |

!!! tip "考点"
    - 计算：给两个向量算欧氏距离，保留题目要求的小数位（2022 官方答案保留 6 位：0.721110）。
    - 列举题：*"Give three approaches to measure the similarity between two nodes in a graph."* 答：*(1) shortest distance; (2) random walk distance, including hitting time, commute time and personalized PageRank; (3) vertex embedding distance — each vertex is associated with a d-dimensional embedding vector and we compute the (Euclidean) distance between the two vectors.*

!!! warning "易错点"
    - 平方里的减法别弄错符号：$(0.3-0.9)^2=(-0.6)^2=0.36$，平方后一定是正数。
    - 最后一步别忘了**开根号**：$0.52$ 是距离的平方，不是距离。

---

## 图相似度 { #sec-1-graph-similarity }

### Slides 16–17 · 实例二：图与图之间的相似度 { #s16 }
<span id="s17"></span>

![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }
    ![L16 Slide 17](../assets/slides/L16/s017.jpg){ .slide loading=lazy }

**这一页在说什么**

- 第 16 页与第 8 页相同，只是橙色虚线圈从 Instance 1 移到了 **Instance 2：Graph 1 ↔ Similarity ↔ Graph 2**。节点相似度讲完了，现在讲图相似度。
- 第 17 页只保留 “Graph 1 ↔ Similarity ↔ Graph 2” 这一行，作为过渡。

**和节点相似度的区别**：节点相似度比较的是**同一张图里**的两个点；图相似度比较的是**两张完整的图**，要同时考虑结构（谁连着谁）和标签（关键词）。典型应用：化学数据库里查找和给定分子结构相似的分子，在图数据库里找和“查询图”相似的“数据图”。

---

### Slide 18 · 数据图 vs 查询图；方法一：最大公共子图 (MCS) { #s18 }

![L16 Slide 18](../assets/slides/L16/s018.jpg){ .slide loading=lazy }

**这一页在说什么**

- **Graph 1 = 数据图 (Data graph)**：左边就是第 3 页那张图（节点 a–g，关键词 a:k1、b:k2、c:k1、d:k3、e:k2、f:k1、g:k2）。
- **Graph 2 = 查询图 (Query graph)**：右边的图**节点没有名字**，只有关键词。仔细对照，它的形状（7 个节点、8 条边，上中下三条支路）和每个位置上的关键词（左 k1；上路 k2、k1；中间 k3；右 k2；下路 k1、k2）都和数据图**完全一样**。
- 中间的大箭头 “Similarity” 表示要比较这两张图。
- 左下角 **Three Approaches**，本页先列出两种：**1. Maximum common subgraph (MCS)**，**2. Graph Edit Distance (GED)**。课件只列出 MCS 的名字，没有讲细节，下面补充。

!!! note "前置知识：子图 (subgraph) 与图同构 (graph isomorphism)"
    - **子图**：从一张图里选出一部分节点和一部分边（选中的边，两端点都必须在选中的节点里），得到的图叫原图的子图。
    - **图同构**：两张图只是节点**名字**不同，结构完全一样。也就是存在一个一一对应 (bijection) $\varphi$，使 $u$–$v$ 有边当且仅当 $\varphi(u)$–$\varphi(v)$ 有边。
    - **带标签的同构**：对应的节点还必须标签相同（本章就是关键词相同）。
    - 查询图节点没有名字，这正好说明比较图时只看**结构和标签**，不看名字。

**最大公共子图 (Maximum Common Subgraph, MCS)**

**定义**：同时（同构地）出现在 Graph 1 和 Graph 2 中的**最大**的那个子图。“最大”一般按节点数或边数衡量。MCS 越大，两张图共享的部分越多，**越相似**。所以 MCS 是一种**相似度**。

常见的归一化形式（补充，课件未给）：

$$
\text{sim}_{\text{MCS}}(G_1,G_2)=\frac{\lvert\text{MCS}(G_1,G_2)\rvert}{\max(\lvert G_1\rvert,\lvert G_2\rvert)}
$$

其中 $\lvert\cdot\rvert$ 表示图的大小（节点数或边数），值在 0 到 1 之间，等于 1 表示两张图同构。

!!! example "手算演示：本页两张图的 MCS"
    - **第 18–19 页的情形**（两图完全相同）：把查询图的每个位置对应到数据图同位置的节点，关键词和边全部对得上，所以 MCS 就是**整张图**（7 个节点、8 条边），$\text{sim}_{\text{MCS}}=7/7=1$。
    - **第 20 页的情形**（查询图 e 位置的关键词改成了 k1，见下文）：
        - 数据图关键词：k1 × 3（a, c, f）、k2 × 3（b, e, g）、k3 × 1（d）；查询图：k1 × 4、k2 × 2、k3 × 1。
        - 只有关键词相同的节点才能配对，所以最多配上 $\min(3,4)+\min(3,2)+\min(1,1)=3+2+1=6$ 个节点。数据图的 3 个 k2 节点中必须舍掉一个。
        - 舍掉 e：剩下 a, b, c, d, f, g 按原位置对应，保留的边为 a–b、b–c、a–d、a–f、f–g，共 5 条（e 关联的 3 条边 c–e、d–e、g–e 丢失）。
        - 改为舍掉 b（或对称地舍掉 g）也不会更好：数据图里 d(k3) 与 e(k2) 相连，可查询图里 k3 节点的两个邻居都是 k1，这条边无法保留，所以最多也是 5 条。
        - 结论：MCS = 6 个节点、5 条边（本站用穷举验证过）。按节点数 $\text{sim}=6/7\approx 0.857$，按边数 $5/8=0.625$。
    - 可以看出，只改一个关键词，MCS 就少了一个节点和三条边。

!!! info "补充：为什么还需要别的方法"
    求 MCS（以及下一页的 GED）在一般图上都是 **NP-hard** 问题（补充），图一大就算不动。这也是第 21 页引入“图嵌入距离”的原因：先把图变成向量，再算向量距离，速度快得多。

!!! tip "考点"
    English: *"The maximum common subgraph (MCS) of two graphs is the largest graph that is isomorphic to a subgraph of both graphs (with matching node labels/keywords). The larger the MCS, the more similar the two graphs."*

---

### Slide 19 · 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }

**这一页在说什么**

两张图与第 18 页相同（查询图与数据图结构、关键词完全一样），下方绿框给出 **GED = 0**。

**图编辑距离 (Graph Edit Distance, GED) 的定义**（课件只给了名字和例子，定义为补充，但与课件例子一致）：

> 把 Graph 1 **变成** Graph 2（变成与 Graph 2 同构的图）所需的**最少编辑操作次数**（或最小总代价）。

常用的编辑操作 (edit operations)，每次代价为 1：

| 操作 | 英文 |
|---|---|
| 插入一个节点 / 删除一个节点 | node insertion / node deletion |
| 插入一条边 / 删除一条边 | edge insertion / edge deletion |
| 修改一个节点的标签（关键词） | node relabeling (substitution) |
| 修改一条边的标签（如有） | edge relabeling |

**为什么本页 GED = 0**：查询图和数据图已经（带关键词地）同构，一次操作都不用做，所以 GED = 0。GED 是**距离**：越小越相似，0 表示两张图完全相同（同构）。

!!! info "直观理解"
    GED 是字符串**编辑距离**（Levenshtein distance）在图上的推广：把 “cat” 改成 “cut” 要改 1 个字母，编辑距离是 1。把一张图改成另一张，要增删改几个节点/边，就是 GED。

---

### Slide 20 · GED 例 2：改一个关键词，GED = 1 { #s20 }

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

**这一页在说什么**

与第 19 页相比只有一处不同，两边都用橙色虚线圈了出来：

- 数据图中节点 **e 的关键词是 k2**；
- 查询图中**对应位置的节点关键词变成了 k1**。

结构（节点和边）完全没变，绿框结果：**GED = 1**。

**手算：为什么 GED 恰好是 1**

- **上界 (≤ 1)**：对数据图做 1 次操作，把节点 e 的关键词 k2 改成 k1（node relabeling），就得到与查询图完全相同的图。所以 GED ≤ 1。
- **下界 (≥ 1)**：两张图的关键词多重集合不同，数据图 {k1 × 3, k2 × 3, k3 × 1}，查询图 {k1 × 4, k2 × 2, k3 × 1}，不做任何修改不可能同构，所以 GED ≥ 1。
- 综合：**GED = 1** ✓，与课件一致。

!!! warning "易错点"
    - **GED 必须是“最少”操作数**。随便找一种改法得到的只是上界，要说明没有更少的改法（如上面的下界论证）。
    - 课件的 GED = 1 说明**修改标签算 1 次操作**。如果只允许增删，就得删掉节点 e 和它的 3 条边，再插入一个带 k1 的新节点和 3 条边，共 $1+3+1+3=8$ 次。不要这样算。
    - 只看关键词差异不够：如果两张图连边方式也不同，增删边的次数也要算进去。

!!! tip "考点"
    - 计算题可能给两张小图（结构或标签略有差异），问 GED。步骤：① 找出最佳对应关系；② 数需要改的标签、需要增删的节点和边；③ 论证不能更少。
    - English: *"The graph edit distance (GED) between two graphs is the minimum number of edit operations (node/edge insertion, deletion and relabeling) needed to transform one graph into the other. Here only the keyword of node e needs to be changed from k2 to k1, so GED = 1. A smaller GED means the two graphs are more similar."*
    - MCS 与 GED 的关系（补充）：两图共同部分越大（MCS 大），需要编辑的部分越少（GED 小）。本例从 GED 0 → 1，MCS 从 7 个节点降到 6 个。

---

### Slide 21 · 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L16 Slide 21](../assets/slides/L16/s021.jpg){ .slide loading=lazy }

**这一页在说什么**

左下角新增第 3 种方法：**3. Graph Embedding Distance (GED)**。气泡：*Each graph is associated with a d-dimensional vector called “graph embedding”. We could use this embedding to compute the distance.* 即：每张**图**对应一个 $d$ 维向量，叫**图嵌入 (graph embedding)**，用两张图的嵌入向量之间的距离衡量图相似度。思路和第 15 页的节点嵌入完全一样，只是对象从“节点”换成了“整张图”。

!!! warning "易错点：两个 GED 撞名"
    课件把 **Graph Edit Distance** 和 **Graph Embedding Distance** 都缩写成 “GED”（第 21 页同时出现）。答题时请**写全称**，避免歧义。一般文献里 GED 指 Graph **Edit** Distance。

**图嵌入怎么得到？** 下一讲 [L17](L17-gnn.md) 会讲：先用 GNN 得到每个节点的嵌入，再用**读出操作 (readout)** $R$ 把所有节点向量汇总成一个图向量，例如对所有节点向量逐维取平均 (avg) 或取最大 (max)：$\mathbf{z}_G=R(\{\mathbf{x}_i\mid i\text{ is a node}\})$（L17 第 25 页；2026 课堂笔记 13 Nov 第 2 页也写了 max / avg / neural network）。

!!! example "补充小例子（数字为本站自拟，用来说明计算流程）"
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
| 1. MCS | 两图最大公共子图的大小 | **越大越像** | NP-hard（补充） | 相同图：7 节点 8 边；改一个关键词：6 节点 5 边 |
| 2. Graph Edit Distance | 把一张图改成另一张的最少编辑操作数 | 越小越像 | NP-hard（补充） | GED = 0；GED = 1 |
| 3. Graph Embedding Distance | 两个 $d$ 维图嵌入向量的距离 | 越小越像 | 得到嵌入后只需算一次向量距离 | 需给定向量 |

!!! tip "考点"
    *"Give three approaches to measure the similarity between two graphs."* 答：*(1) maximum common subgraph (MCS); (2) graph edit distance — the minimum number of edit operations to transform one graph into the other; (3) graph embedding distance — each graph is associated with a d-dimensional embedding vector and we compute the distance between the two vectors.*

---

## 图划分 { #sec-1-graph-partitioning }

### Slide 22 · 大纲：③ 图划分 (Graph Partitioning) { #s22 }

![L16 Slide 22](../assets/slides/L16/s022.jpg){ .slide loading=lazy }

大纲页，橙色圈移到第 3 部分 **Graph Partitioning**。相似度部分结束。

---

### Slide 23 · 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L16 Slide 23](../assets/slides/L16/s023.jpg){ .slide loading=lazy }

**这一页在说什么**

- 定义：*Divide the graph into a number of partitions.* 把一张图分成若干个**分区 (partition)**。
- 图：还是第 3 页的例图，一条**深蓝色粗虚线**从上到下把图切成两半。虚线依次穿过 b–c、d–e、f–g 三条边。
- 气泡：*The “cut” is based on the number of edges and/or the workload of each partition.* “切”的好坏看**被切断的边数**和/或**每个分区的工作量**。

**手算：读出图上的划分并评价它**

| | 分区 $P_1$（虚线左侧） | 分区 $P_2$（虚线右侧） |
|---|---|---|
| 节点 | a, b, d, f（4 个） | c, e, g（3 个） |
| 分区内部的边 | a–b、a–d、a–f（3 条） | c–e、e–g（2 条） |
| 节点度之和（补充的另一种工作量度量） | $3+2+2+2=9$ | $2+3+2=7$ |

- **被切断的边 (cut edges)**：b–c、d–e、f–g，**切边数 (edge cut) = 3**。
- 核对：内部边 $3+2$ 加上切边 $3$，共 $8$ 条 = 全图边数 ✓。
- **工作量**：4 个节点 vs 3 个节点。总共 7 个节点，这已经是最均衡的二分。

**这个划分好不好？（本站补算）**

- 在所有“3 个节点 + 4 个节点”的划分中，最少要切断 **3** 条边（本站穷举了全部 $\binom{7}{3}=35$ 种），课件的划分达到了这个最小值，是最优之一。直观原因：只要把 a 和 e 分到两边，就得切断三条支路中的每一条，至少 3 条。
- 如果**只看边数、不管工作量**，可以切得更少：例如把 b 单独分出来，只需切 a–b、b–c 两条边。但两块的大小是 1 和 6，极不均衡，一台机器几乎空闲，另一台累死。
- 所以实际中要**同时**考虑两者：切边少（机器之间通信少）+ 负载均衡（每台机器的工作量差不多）。这就是课件 “number of edges **and/or** workload” 的意思。

!!! note "前置知识：割 (cut) 与负载均衡 (load balancing)"
    - **割**：把节点集合分成互不相交的几块后，两端点在**不同块**里的边叫**割边 (cut edge)**，割边的条数叫**割的大小 (cut size / edge cut)**。
    - **负载均衡**：每一块分配到的工作量（节点数、边数或计算量）尽量相等。
    - 为什么需要图划分（补充）：社交网络之类的图有数十亿节点，一台机器存不下也算不动，要分到多台机器上。割边越多，机器之间的通信就越多；负载越不均衡，整体完成时间就越取决于最慢的那台。均衡划分且最小化割边在一般情况下是 NP-hard 问题，实践中用启发式工具（如 METIS）来做（补充）。

!!! tip "考点"
    - 简答：*"Graph partitioning divides a graph into a number of partitions. The cut is based on the number of edges crossing different partitions (which should be minimized, to reduce communication) and/or the workload of each partition (which should be balanced)."*
    - 可能的小计算：给出一个划分，数割边、数每块的节点数；或者比较两个划分哪个更好，从“割边少”和“负载均衡”两方面答。

!!! warning "易错点"
    - 只追求割边最少，会得到“切下一个小角”这种极不均衡的平凡解。一定要提到 workload balance。
    - 数割边时只数**两端分属不同分区**的边。同一分区内部的边不算。

---

## 图神经网络（预告） { #sec-1-gnn-preview }

### Slide 24 · 大纲：④ 图神经网络 (GNN) { #s24 }

![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

大纲页，橙色圈移到最后一部分 **Graph Neural Network (GNN)**。

---

### Slide 25 · GNN 留到下一讲 { #s25 }

![L16 Slide 25](../assets/slides/L16/s025.jpg){ .slide loading=lazy }

*We will discus this topic in our next set of lecture notes.*（原文 “discus” 是 “discuss” 的笔误。）GNN 在下一讲 [L17 图神经网络](L17-gnn.md) 详细讲。

**与本章的衔接**：GNN 通过“聚合邻居信息 (aggregate) + 更新自身 (update)”反复迭代，为每个节点学到**节点嵌入**（本章 [Slide 15](#s15) 的 vertex embedding），再用读出操作得到**图嵌入**（[Slide 21](#s21) 的 graph embedding）。2022 Final Q7 就把两章串起来考：先用本章方法算 hitting time、commute time 和嵌入距离，再用一层 GCN 更新嵌入后重新算距离。

---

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
| [L15 Web 数据库](L15-web-databases.md#s22) | 随机矩阵、PageRank 迭代 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$。随机游走类相似度（尤其 personalized PageRank）是同一个模型；2022 Final Q7(a) 要先写随机矩阵 |
| [L17 图神经网络](L17-gnn.md) | GNN 学习节点嵌入（第 15 页）、读出得到图嵌入（第 21 页）；2022 Final Q7(e) 用 GCN 更新嵌入后再算距离 |
| [L04 聚类](L04-clustering.md) | 欧氏距离；有了节点相似度/嵌入，就可以对图中节点做聚类 |
| [L18 向量数据库](L18-vector-db.md) | 节点/图嵌入是向量，相似节点/图的查找就是向量最近邻搜索 |
