# L04 · 其他聚类方法 (Other Clustering Techniques)

!!! abstract "历年 Final 考到本章"
    [2020 Q5(b)](../papers/final-2020.md#q5b) · [2020 Q5(c)](../papers/final-2020.md#q5c)

## 开篇：回顾与路线图 { #sec-1-opening }

### 本章路线图：三类其他聚类模型（当前：EM） { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

- **Model-Based Clustering** → **EM Algorithm**：每簇一个概率分布，软分配；
- **Density-Based Clustering** → **DBSCAN**：任意形状簇 + 识别噪声；
- **Scalable Clustering Method** → **BIRCH**：每簇存小摘要，incremental + scalable。

!!! tip "考点"
    "Name three other clustering models and one algorithm for each"：*Model-based clustering (e.g., EM algorithm), density-based clustering (e.g., DBSCAN), and scalable clustering (e.g., BIRCH).*

## EM 算法：基于模型的聚类 { #sec-1-em-algorithm }

### EM 的动机：从"硬分配"到"概率归属" { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

- **Drawback of the K-means/Dendrogram**：
    - Each point belongs to a single cluster；
    - There is no representation that a point can belong to different clusters with different probabilities。
- **解决**：Use probability density to associate to each point（软分配：每簇一个概率，和为 1）。

2026 课堂图：交界点 $x_1$ 处 $C_1$ 密度 0.2、$C_2$ 密度 0.4 → 1/3 属于 $C_1$，2/3 属于 $C_2$。

!!! tip "考点"
    "What is the drawback of K-means / hierarchical clustering that the EM algorithm addresses?"

    *In K-means and hierarchical clustering, each point belongs to a single cluster only; there is no representation that a point can belong to different clusters with different probabilities. The EM algorithm uses probability densities, so each point is associated with every cluster with a probability.*

### 每个簇服从一个分布：一维高斯分布 { #s5 }

![L04 Slide 5](../assets/slides/L04/s005.jpg){ .slide loading=lazy }

- Assume that we know there are $k$ clusters（$k$ 事先给定）。
- Each cluster follows a distribution (e.g., Gaussian Distribution)。
- 1D Gaussian：Mean $\mu$、Standard deviation $\sigma$：

    $$
    p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}
    $$

!!! warning "易错点"
    $p(x\mid\langle\mu,\sigma\rangle)$ 是**密度**，不是"$x$ 属于该簇的概率"，后者要在 E 步归一化后得到。

### k 个簇就有 k 个高斯分布 { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

Since there are $k$ clusters, we have $k$ distributions：Cluster $i$ 为高斯分布 $\langle\mu_i,\sigma_i\rangle$，$i=1,\dots,k$。聚类变成**参数估计**：求 $\mu_1,\sigma_1,\dots,\mu_k,\sigma_k$。

### EM 算法：初始化 → E 步 → M 步 → 迭代 { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

EM = **Expectation-Maximization**：

- **Step 1 (Parameter Initialization)**：Initialize all $\mu_i$ and $\sigma_i$。
- **Step 2 (Expectation)**：For each point $x$, for each cluster $i$, calculate the probability that $x$ belongs to cluster $i$。One possible implementation：

    $$
    p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_{j}p(x\mid\langle\mu_j,\sigma_j\rangle)}
    $$

- **Step 3 (Maximization)**：For each cluster $i$, calculate the mean $\mu_i$ according to the probabilities that all points belong to cluster $i$。One possible implementation：

    $$
    \mu_i=\sum_{x}x\cdot\frac{p(x\in C_i)}{\sum_{y}p(y\in C_i)}
    $$

- **Repeat Step 2 and Step 3 until the parameters converge.**

E 步 = 等先验 $P(C_i)=\frac1k$ 下的贝叶斯后验：$x$ 处各簇密度按比例分成概率。M 步 = **所有点**按归属概率的加权平均（K-means 是 0/1 权重）。

!!! example "课堂小例子（2026 年 25 Sept 笔记 p.2）"
    两个簇，读图得 $p(x_1\mid C_1)=0.2$，$p(x_1\mid C_2)=0.4$：

    $$
    p(x_1\in C_1)=\frac{0.2}{0.2+0.4}=\frac13\approx 0.333,\qquad p(x_1\in C_2)=\frac{0.4}{0.2+0.4}=\frac23\approx 0.667
    $$

    对点 $x_2$ 同理算出 $p(x_2\in C_1)$、$p(x_2\in C_2)$。若只有 $x_1,x_2$ 两个点，M 步：

    $$
    \mu_1=\frac{p(x_1\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_1+\frac{p(x_2\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_2
    $$

!!! warning "易错点"
    - E 步分母 $\sum_j$ 对**簇**求和；M 步分母 $\sum_y$ 对**点**求和。
    - E 步用**密度**；M 步用 E 步得到的**归属概率**。
    - 各簇 $\sigma$ 不同时，系数 $\frac{1}{\sqrt{2\pi}\sigma_i}$ **不能约掉**。
    - 收敛条件是"parameters converge"。

!!! tip "考点"
    - 手算：给定点和初始 $\mu_i,\sigma_i$，算一轮 E 步和 M 步。
    - "Describe the EM algorithm."：*Step 1: initialize all $\mu_i$ and $\sigma_i$. Step 2 (Expectation): for each point x and each cluster i, compute the probability that x belongs to cluster i, e.g., $p(x\in C_i)=p(x\mid\mu_i,\sigma_i)/\sum_j p(x\mid\mu_j,\sigma_j)$. Step 3 (Maximization): for each cluster i, recompute the mean $\mu_i$ as the probability-weighted average of all points. Repeat Steps 2 and 3 until the parameters converge.*

## DBSCAN：基于密度的聚类 { #sec-1-dbscan }

### DBSCAN 的动机：传统聚类只能找球形簇 { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

- **Traditional Clustering（如 K-means）**：
    - Can only represent sphere clusters；
    - Cannot handle irregular shaped clusters。
- **DBSCAN** = **D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise。

思路：簇 = **密度足够高且相连的区域**，形状任意；邻居极少的点是**噪声 (noise)**。

!!! tip "考点"
    "Why do we need DBSCAN?"：*Traditional clustering (e.g., K-means) can only represent sphere clusters and cannot handle irregular shaped clusters. DBSCAN is density-based: it can find clusters of arbitrary shape and can identify noise points.* 可补充：*It does not need the number of clusters k in advance.*

### ε-邻域 (ε-neighborhood) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

Given a point $p$ and a non-negative real number $\varepsilon$, the **ε-neighborhood** of point $p$, denoted by $N(p)$, is the set of points $q$ (**including point $p$ itself**) such that the distance between $p$ and $q$ is within $\varepsilon$.

$$
N(p)=\{\,q\ :\ \operatorname{dist}(p,q)\le\varepsilon\,\}
$$

!!! warning "易错点"
    - $N(p)$ **包含 $p$ 自己**：孤立点 $\lvert N(p)\rvert=1$，不是 0。
    - "within ε" 取 $\le$；ε 是**半径**。

### 三类点：核心点、边界点、噪声点 { #s11 }

![L04 Slide 11](../assets/slides/L04/s011.jpg){ .slide loading=lazy }

According to ε-neighborhood of point $p$, we classify all points into three types：

- **core points（核心点）**：Given a point $p$ and a non-negative integer **MinPts**, if the size of $N(p)$ is at least MinPts, then $p$ is said to be a core point. 即 $\lvert N(p)\rvert\ge\text{MinPts}$。
- **border points（边界点）**：Given a point $p$, $p$ is said to be a border point if it is **not a core point** but $N(p)$ **contains at least one core point**.
- **noise points（噪声点）**：Given a point $p$, $p$ is said to be a noise point if it is **neither a core point nor a border point**.

先找出全部核心点，再判边界点，其余为噪声。

!!! example "手算演示：图中 a–e 的分类（MinPts = 4，历年 Final 2020 Q5(b) 的设定）"
    | 点 | $N(p)$ | $\lvert N(p)\rvert$ | $\ge 4$? | $N(p)$ 中的核心点 | 类型 |
    |---|---|---|---|---|---|
    | a | {a} | 1 | 否 | 无 | **noise** |
    | b | {b, c, e} | 3 | 否 | c, e | **border** |
    | c | {b, c, d, e} | 4 | 是 | — | **core** |
    | d | {c, d, e} | 3 | 否 | c, e | **border** |
    | e | {b, c, d, e} | 4 | 是 | — | **core** |

    结果：核心点 {c, e}，边界点 {b, d}，噪声点 {a}。

!!! warning "易错点"
    - $\lvert N(p)\rvert\ge$ MinPts 就是核心点，即使它在别的核心点邻域里，也不是边界点。
    - "at least" 即 $\ge$：MinPts=4 时 c 恰好 4 个，达标。

!!! tip "考点"
    英文定义要会默写：
    *p is a core point if $\lvert N(p)\rvert\ge$ MinPts. p is a border point if it is not a core point but N(p) contains at least one core point. p is a noise point if it is neither a core point nor a border point.*

### DBSCAN 的四条成簇原则 { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

- **Principle 1**：Each cluster contains at least one core point.
- **Principle 2**：Given any two core points $p$ and $q$, if $N(p)$ contains $q$ (or $N(q)$ contains $p$), then $p$ and $q$ are in the same cluster.
- **Principle 3**：Consider a border point $p$ to be assigned to one of the clusters formed by Principle 1 and Principle 2. Suppose $N(p)$ contains multiple core points. A border point $p$ is assigned **arbitrarily** to one of the clusters containing these core points.
- **Principle 4**：All noise points do not belong to any clusters.

**要点：**

1. Principle 2 有传递性：核心点为结点、距离 $\le\varepsilon$ 为边，**每个连通分量是一个簇的骨架**，故能找任意形状。
2. **边界点不连接两个簇**：Principle 2 只对核心点对生效；边界点按 Principle 3 **任意**归入一个簇，故边界点结果可能不唯一。

!!! example "手算演示 1：图中 a–e，MinPts = 4（= 历年 Final 2020 Q5(b)）"
    核心点 c、e；边界点 b、d；噪声点 a。

    1. Principle 1 & 2：$e\in N(c)$，c、e 同簇 $C_1=\{c,e\}$。
    2. Principle 3：b、d 的邻域含 c、e → 归入 $C_1$。
    3. Principle 4：a 是噪声。

    **答案：(i) 1 个簇；(ii) 该簇为 {b, c, d, e}（a 是噪声，不在任何簇中）。**

!!! example "手算演示 2：历年作业 A09(g)，ε = 10，MinPts = 3"
    8 个点的两两距离矩阵（只给下三角）：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | | |
    | 2 | 11 | 0 | | | | | | |
    | 3 | 5 | 13 | 0 | | | | | |
    | 4 | 12 | 2 | 14 | 0 | | | | |
    | 5 | 7 | 17 | 1 | 18 | 0 | | | |
    | 6 | 13 | 4 | 15 | 5 | 20 | 0 | | |
    | 7 | 9 | 15 | 12 | 16 | 15 | 19 | 0 | |
    | 8 | 11 | 20 | 12 | 21 | 17 | 22 | 30 | 0 |

    **第 1 步：求 $N(p)$（距离 $\le 10$，含自己），判核心点（$\lvert N(p)\rvert\ge 3$）。**

    | $p$ | 与其他点距离 $\le 10$ 的 | $N(p)$ | $\lvert N(p)\rvert$ | 类型 |
    |---|---|---|---|---|
    | 1 | 3(5), 5(7), 7(9) | {1, 3, 5, 7} | 4 | core |
    | 2 | 4(2), 6(4) | {2, 4, 6} | 3 | core |
    | 3 | 1(5), 5(1) | {1, 3, 5} | 3 | core |
    | 4 | 2(2), 6(5) | {2, 4, 6} | 3 | core |
    | 5 | 1(7), 3(1) | {1, 3, 5} | 3 | core |
    | 6 | 2(4), 4(5) | {2, 4, 6} | 3 | core |
    | 7 | 1(9) | {1, 7} | 2 | border（$N(7)$ 含核心点 1） |
    | 8 | 无（最近的是 1 和 2：11，均 $>10$） | {8} | 1 | noise |

    **第 2 步：** 为每个核心点建一个簇 $C_1,\dots,C_6$。

    **第 3 步（Principle 2 合并）：** {1, 3, 5}、{2, 4, 6} 各自合并；两组间最小距离 $d(1,2)=11>10$，不合并。

    **第 4 步（Principle 3 & 4）：** 边界点 7 的邻域含核心点 1 → 归入 {1, 3, 5}；8 是噪声。

    **结果：$C_1=\{1,3,5,7\}$，$C_2=\{2,4,6\}$，点 8 为噪声**。

**伪代码（历年作业 A09(f) 官方解答的写法）：**

```text
1. For each data point p
       Perform a range query from p with radius ε;  N(p) ← result
       If |N(p)| >= MinPts, mark p as a core point
2. For each core point p, generate a cluster C for p
3. While there exist two clusters C1, C2 and p1 ∈ C1, p2 ∈ C2 (core points)
       such that N(p1) contains p2:
       merge C1 and C2
4. For each point p with |N(p)| < MinPts:
       if N(p) contains a core point q, assign p to the cluster q belongs to
   (remaining points are noise)
```

**复杂度**（官方）：第 1 步 $n$ 次 $O(n)$ 范围查询，$O(n^2)$；第 3 步朴素实现 $O(n^4)$，总 $O(n^4)$。

!!! warning "易错点"
    - 只有**核心点之间**传递连接；边界点不合并两个簇，归属任意时要说明。
    - 噪声点**不属于任何簇**，也不算单独一簇。
    - 簇数 = 核心点图的连通分量数，不是核心点数。

!!! tip "考点"
    - 计算：图或距离矩阵 + ε + MinPts → $N(p)$ → 分类 → 按四原则成簇（Final 2020 Q5(b)、历年作业 A09(g)）。
    - "State the differences between density-based clustering and hierarchical clustering."：*(1) Hierarchical clustering produces a dendrogram showing how points are connected at different levels, while density-based clustering is flat (a single level). (2) Hierarchical clustering is heavily based on "closest" distances, while density-based clustering is heavily based on the neighborhood (a set of close points).* 还可补充：*DBSCAN identifies noise points and handles arbitrary shapes.*

### ✍️ 练习 · 2026 课堂练习（25 Sept）· DBSCAN：MinPts = 4 时把 a–e 分为核心点 / 边界点 / 噪声点 { #EX26-25Sept-1 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[ε-邻域 (ε-neighborhood)](#s10)、[三类点：核心点、边界点、噪声点](#s11)、[DBSCAN 的四条成簇原则](#s12)

相关历年真题：历年 Final 2020 Q5(b) 使用同一张 a–e 图、同样 MinPts = 4，进一步问"有几个簇、每个簇有哪些点"，见 [Final 2020 Q5](../papers/final-2020.md#q5)。

!!! question "题目（课堂板书，无印刷题目；以下为根据板书整理的题意）"
    （图为 [ε-邻域 (ε-neighborhood)](#s10) 的 a–e 图：点 a 孤立在左边，b、c、d、e 挤在右边，每个点都画了半径为 ε 的圆；**MinPts = 4**。）

    With MinPts = 4, give the ε-neighborhood $N(p)$ of each of the points a, b, c, d and e in the figure, and classify each point as a core point, a border point or a noise point.

??? success "分步解析与答案"
    **官方板书（MinPts = 4）**

    | ε-neighborhood | type |
    |---|---|
    | $N(a)=\{a\}$ | noise |
    | $N(b)=\{b,c,e\}$ | border |
    | $N(c)=\{b,c,d,e\}$ | core |
    | $N(d)=\{c,d,e\}$ | border |
    | $N(e)=\{b,c,d,e\}$ | core |

    **Step 1：读图写出每个点的 ε-邻域**（**包含 p 自己**）：b 的圆盖住 c、e，够不到 d；d 的圆盖住 c、e，够不到 b；c、e 的圈内四个点都在；a 的圈里只有自己。

    **Step 2：先找核心点。** 核心点要求 $\lvert N(p)\rvert\ge\text{MinPts}=4$（[三类点：核心点、边界点、噪声点](#s11)）：

    - $\lvert N(c)\rvert=\lvert N(e)\rvert=4\ge 4$ → c、e 是 **core**；
    - $\lvert N(b)\rvert=\lvert N(d)\rvert=3$，$\lvert N(a)\rvert=1$ → 都不是核心点。

    **Step 3：再判边界点。** 不是核心点、但 $N(p)$ 里**至少有一个核心点**：

    - $N(b)=\{b,c,e\}$ 含核心点 c、e → b 是 **border**；
    - $N(d)=\{c,d,e\}$ 含核心点 c、e → d 是 **border**。

    **Step 4：剩下的是噪声点。** $N(a)=\{a\}$ 里没有核心点 → a 是 **noise**。

    板书下半部分画了 Principle 3 的情形：一个边界点的邻域里有分属不同簇的核心点时，**任意 (arbitrarily)** 归入其中一个簇。

    **顺带得到成簇结果**：c、e 是互为邻居的核心点 → 同一簇；b、d 是边界点，邻域里的核心点都在这个簇 → 归入；a 是噪声。所以只有 **1 个簇 {b, c, d, e}**，这正是 Final 2020 Q5(b) 的答案。

    **考场标准答法（English）**：*With MinPts = 4: N(a) = {a}, N(b) = {b, c, e}, N(c) = {b, c, d, e}, N(d) = {c, d, e}, N(e) = {b, c, d, e} (each neighborhood includes the point itself). c and e are core points since |N(c)| = |N(e)| = 4 ≥ MinPts. b and d are border points: they are not core points (|N| = 3), but their neighborhoods contain core points c and e. a is a noise point since it is neither a core point nor a border point.*

## BIRCH：可扩展的聚类 { #sec-1-birch }

### BIRCH 的动机与全称 { #s14 }

![L04 Slide 14](../assets/slides/L04/s014.jpg){ .slide loading=lazy }

- **Disadvantage of Previous Algorithms**：
    - Most previous algorithms **cannot handle update**（新点来了要全部重跑）；
    - Most previous algorithms are **not scalable**（所有点放内存，大量两两距离）。
- **BIRCH** = **B**alanced **I**terative **R**educing and **C**lustering using **H**ierarchies。课程把原版 CF-tree 简化为"簇列表 L"，按课件版本作答。

### BIRCH 的优点：增量、可扩展 { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

- **Incremental**：新点只更新受影响簇的摘要，不从头重算；
- **Scalable**：每簇常数大小摘要，每点常数时间。

!!! tip "考点"
    "What are the disadvantages of previous clustering algorithms that BIRCH addresses / What are the advantages of BIRCH?"
    *Most previous algorithms cannot handle updates and are not scalable. BIRCH is incremental (a new point can be inserted by updating the clustering feature of a cluster) and scalable (each cluster only stores a constant-size CF = ⟨n, LS, SS⟩, which can be updated in O(1) time).*

### 每个簇的三个量：均值、半径、直径 { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

Each cluster has the following three terms（簇内 $n$ 个点 $x_1,\dots,x_n$）：

- **Mean（均值）**：

    $$
    \mu=\frac{\sum_{i=1}^{n}x_i}{n}
    $$

- **Radius（半径）**："Average distance from member objects to the mean"：

    $$
    R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}}
    $$

- **Diameter（直径）**："Average pairwise distance within a cluster"：

    $$
    D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}
    $$

- D 的分母 $n(n-1)$ = $i\neq j$ 的**有序**点对数（$i=j$ 项为 0）。
- 多维时 $(x_i-\mu)^2$、$(x_i-x_j)^2$ 为欧氏距离平方。R、D 越小簇越紧凑。

!!! warning "易错点"
    R、D 是**均方根**，不是 $\frac{1}{n}\sum\lvert x_i-\mu\rvert$。$n=1$ 时 D 的分母为 0。

!!! example "手算演示：一维簇 {2, 4, 6} 与二维簇 {(1,2), (3,4)}"
    **一维 {2, 4, 6}**，$n=3$：

    - $\mu=\frac{2+4+6}{3}=4$
    - $R=\sqrt{\frac{(2-4)^2+(4-4)^2+(6-4)^2}{3}}=\sqrt{\frac{4+0+4}{3}}=\sqrt{\frac83}\approx 1.633$
    - 有序对平方距离：$(2,4)$ 与 $(4,2)$ 各 4，$(2,6)$ 与 $(6,2)$ 各 16，$(4,6)$ 与 $(6,4)$ 各 4，合计 $2\times(4+16+4)=48$；$D=\sqrt{\frac{48}{3\times 2}}=\sqrt8\approx 2.828$

    **二维 {(1,2), (3,4)}**，$n=2$：

    - $\mu=\left(\frac{1+3}{2},\frac{2+4}{2}\right)=(2,3)$
    - 每点到 $\mu$ 的平方距离：$(1-2)^2+(2-3)^2=2$，$(3-2)^2+(4-3)^2=2$；$R=\sqrt{\frac{2+2}{2}}=\sqrt2\approx 1.414$
    - 两点平方距离 $(1-3)^2+(2-4)^2=8$，有序对共 2 个；$D=\sqrt{\frac{8+8}{2\times 1}}=\sqrt8\approx 2.828$

### BIRCH 算法思想（课程简化版） { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

$L$ is to store a list of clusters. Idea of the Algorithm：

```text
L ← {}
When there is a new data point x:
    If L = {}:
        Create cluster C containing x only
        Insert C into L
    Else:
        Find the closest cluster C from x
        Insert x into C
        If C has diameter D greater than a given threshold:
            Split cluster C into two sub-clusters C1 and C2
            Remove C from L
            Insert C1 and C2 into L
```

- "最近的簇"：比较 $x$ 到各簇均值 $\mu$ 的距离。阈值 $T$ 越大，簇越少越粗。
- 课件未规定拆分方法；原版 BIRCH 选**相距最远的两个成员**作种子，其余归入较近的种子（演示用此规则）。

例（2026 课堂）：$C=\{x_1,x_2\}$ 插入很远的 $x_3$ 后直径过大，拆成 $C_1=\{x_1,x_2\}$、$C_2=\{x_3\}$。

### 没有高效数据结构时：算 D 要 O(n²) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

If there is no efficient data structure, the computation of D is very slow. Running time = $O(N^2)$（$N$ 为簇内点数）：双重求和 $n^2$ 项，且须存所有原始点。

!!! tip "考点"
    "What is the running time of computing D directly?" *$O(n^2)$, where n is the number of points in the cluster, because the double summation has $n^2$ terms.*

### 聚类特征 CF = ⟨n, LS, SS⟩ { #s19 }

![L04 Slide 19](../assets/slides/L04/s019.jpg){ .slide loading=lazy }

BIRCH stores the following for each cluster **instead of $\mu$, R and D**：

**clustering feature (CF)** $=\langle n,\ LS,\ SS\rangle$

- $n$：no. of points in the cluster；
- $LS$：the **linear sum** of the $n$ points，$LS=\sum_{i=1}^{n}x_i$；
- $SS$：the **square sum** of the $n$ points，$SS=\sum_{i=1}^{n}x_i^2$。

CF 可 O(1) 吸收新点、O(1) 算出 $\mu=\frac{LS}{n}$、R、D；存储从 $O(n)$ 降到 $O(1)$。

**多维**（2026 课堂）：簇里有 $(1,2)$ 和 $(3,4)$：

$$
LS=\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}4\\6\end{bmatrix},\qquad SS=\begin{bmatrix}1^2+3^2\\2^2+4^2\end{bmatrix}=\begin{bmatrix}10\\20\end{bmatrix}
$$

老师 **LS、SS 都逐维计算**（SS 也是向量）；原论文 SS 为标量 $\sum_i\lVert x_i\rVert^2$（此处 30），R、D 结果相同，按老师写法作答。

一维：{2, 4, 6} 的 $CF=\langle 3,\ 2+4+6,\ 4+16+36\rangle=\langle 3,12,56\rangle$。

**可加性**：$CF_1+CF_2=\langle n_1+n_2,\ LS_1+LS_2,\ SS_1+SS_2\rangle$。

!!! warning "易错点"
    - $SS=\sum x_i^2\neq LS^2$（{2,4,6}：56 vs 144）。
    - 多维 SS 逐维平方：$(1,2)^2$ 指 $(1^2,2^2)$。

### R 和 D 都能由 CF 推出 { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

It is easy to verify that R and D can be derived from CF。推导引用的四个事实：

| 编号 | 事实 |
|---|---|
| ① | $SS=\sum_{i=1}^{n}x_i^2$ |
| ② | $LS=\sum_{i=1}^{n}x_i$ |
| ③ | $\sum_{i=1}^{n}c=cn$（$c$ 与 $i$ 无关） |
| ④ | $\mu=\frac{LS}{n}$ |

### 白板推导：用 n、LS、SS 表示 R 和 D { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

**左栏：半径 R**

$$
\begin{aligned}
R^2&=\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}\\
&=\frac{\sum_{i=1}^{n}\left(x_i^2-2x_i\mu+\mu^2\right)}{n}&&\text{完全平方展开}\\
&=\frac{\sum_{i=1}^{n}x_i^2-2\mu\sum_{i=1}^{n}x_i+\sum_{i=1}^{n}\mu^2}{n}&&\text{拆开求和，提出常数}\\
&=\frac{SS-2\mu\cdot LS+n\mu^2}{n}&&\text{由 ①②③}\\
&=\frac{SS-2\cdot\frac{LS}{n}\cdot LS+n\left(\frac{LS}{n}\right)^2}{n}&&\text{由 ④}\\
&=\frac{SS-\frac{2LS^2}{n}+\frac{LS^2}{n}}{n}=\frac{SS-\frac{LS^2}{n}}{n}\\
&=\frac{SS}{n}-\frac{LS^2}{n^2}=\frac{n\cdot SS-LS^2}{n^2}
\end{aligned}
$$

所以

$$
R=\sqrt{\frac{SS}{n}-\left(\frac{LS}{n}\right)^2}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}
$$

**右栏：直径 D**

$$
\begin{aligned}
D^2&=\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}\\
&=\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}\left(x_i^2-2x_ix_j+x_j^2\right)}{n(n-1)}&&\text{完全平方展开}\\
&=\frac{\sum_{i=1}^{n}\left[\sum_{j=1}^{n}x_i^2-2x_i\sum_{j=1}^{n}x_j+\sum_{j=1}^{n}x_j^2\right]}{n(n-1)}&&\text{对 }j\text{ 求和，}x_i\text{ 是常数}\\
&=\frac{\sum_{i=1}^{n}\left[n\cdot x_i^2-2x_i\cdot LS+SS\right]}{n(n-1)}&&\text{由 ③②①}\\
&=\frac{n\sum_{i=1}^{n}x_i^2-2\cdot LS\sum_{i=1}^{n}x_i+\sum_{i=1}^{n}SS}{n(n-1)}&&\text{再对 }i\text{ 求和}\\
&=\frac{n\cdot SS-2\cdot LS\cdot LS+n\cdot SS}{n(n-1)}&&\text{由 ①②③}\\
&=\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}
\end{aligned}
$$

所以

$$
D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}
$$

只含 $n$、LS、SS → **O(1)**。

!!! example "验算：用 [每个簇的三个量：均值、半径、直径](#s16) 的例子核对"
    **{2, 4, 6}**：$CF=\langle 3,12,56\rangle$。

    - $R^2=\frac{56}{3}-\left(\frac{12}{3}\right)^2=18.667-16=2.667=\frac83$，$R\approx 1.633$ ✓
    - $D^2=\frac{2\times 3\times 56-2\times 12^2}{3\times 2}=\frac{336-288}{6}=8$，$D\approx 2.828$ ✓

    **{(1,2), (3,4)}**：$n=2$，$LS=(4,6)$，$SS=(10,20)$，**逐维计算再相加**：

    - $R^2$：第 1 维 $\frac{10}{2}-\left(\frac42\right)^2=5-4=1$，第 2 维 $\frac{20}{2}-\left(\frac62\right)^2=10-9=1$，合计 2，$R=\sqrt2$ ✓
    - $D^2$：第 1 维 $\frac{2\times 2\times 10-2\times 16}{2\times 1}=\frac{40-32}{2}=4$，第 2 维 $\frac{2\times 2\times 20-2\times 36}{2}=\frac{80-72}{2}=4$，合计 8，$D=\sqrt8$ ✓

!!! info "顺带得到的关系式"
    $D^2=\frac{2(n\cdot SS-LS^2)}{n(n-1)}=\frac{2n^2R^2}{n(n-1)}=\frac{2n}{n-1}R^2$。

!!! tip "考点：历年 Final 2020 Q5(c)"
    已知 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$（P、Q、R、S 为常数或只含 $n$），求 P、Q、R、S。由 $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$：

    $$
    P=\frac{2}{n-1},\qquad Q=0,\qquad R=0,\qquad S=-\frac{2}{n(n-1)}
    $$

    题中 R 是**系数**；Q、R 为 0 要写出；附上推导。

!!! warning "易错点"
    - $\sum_{i}\sum_{j}x_i^2=n\cdot SS$，不是 $SS$；$\sum_i\sum_j x_ix_j=LS^2$，不是 SS。
    - R 中 $LS^2$ 除以 $n^2$；D 的分母是 $n(n-1)$。

### ✍️ 练习 · 2026 课堂练习（25 Sept）· BIRCH：用 n、LS、SS 表示半径 R 和直径 D { #EX26-25Sept-2 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[每个簇的三个量：均值、半径、直径](#s16)、[没有高效数据结构时：算 D 要 O(n²)](#s18)、[聚类特征 CF = ⟨n, LS, SS⟩](#s19)、[R 和 D 都能由 CF 推出](#s20)、[白板推导：用 n、LS、SS 表示 R 和 D](#s21)、[为什么高效：新点到来时 O(1) 更新 CF](#s22)

相关历年真题：历年 Final 2020 Q5(c) 用同一个推导，要求把 D 写成 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$ 并求 P、Q、R、S，见 [Final 2020 Q5](../papers/final-2020.md#q5)。

!!! question "题目（原文，板书 p.5 方框）"
    Express R and D in terms of n, LS, and SS

    （定义来自 [每个簇的三个量：均值、半径、直径](#s16) 与 [聚类特征 CF = ⟨n, LS, SS⟩](#s19)：）

    $$
    \mu=\frac{\sum_{i=1}^{n}x_i}{n},\quad
    R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}},\quad
    D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}},\quad
    LS=\sum_{i=1}^{n}x_i,\quad
    SS=\sum_{i=1}^{n}x_i^2
    $$

??? success "分步解析与答案"
    **思路**：把平方展开，拆开求和，再把每一块换成 SS、LS 或"常数 × n"。老师先列出四个事实，推导时用编号引用：

    | 编号 | 事实 | 说明 |
    |---|---|---|
    | ① | $SS=\sum_{i=1}^{n}x_i^2$ | 平方和 |
    | ② | $LS=\sum_{i=1}^{n}x_i$ | 线性和 |
    | ③ | $\sum_{i=1}^{n}4=4n$ | 常数（与求和下标无关）加 n 次 = 常数 × n：$\underbrace{4+4+\dots+4}_{n}$ |
    | ④ | $\mu=\frac{LS}{n}$ | 均值 |

    **R 的推导（官方，p.5）**

    $$
    \begin{aligned}
    R&=\sqrt{\frac{\sum_{i=1}^n (x_i-\mu)^2}{n}}\\
    &=\sqrt{\frac{\sum_{i=1}^n (x_i^2-2x_i\mu+\mu^2)}{n}}\\
    &=\sqrt{\frac{\sum_{i=1}^n x_i^2-2\mu\sum_{i=1}^n x_i+\sum_{i=1}^n \mu^2}{n}}\\
    &=\sqrt{\frac{SS-2\mu\cdot LS+n\mu^2}{n}} &&\text{(by ① and ② and ③)}\\
    &=\sqrt{\frac{SS-2\cdot\frac{LS}{n}\cdot LS+n\left(\frac{LS}{n}\right)^2}{n}} &&\text{(by ④)}\\
    &=\sqrt{\frac{SS-2\cdot\frac{LS^2}{n}+\frac{LS^2}{n}}{n}}\\
    &=\sqrt{\frac{SS-\frac{LS^2}{n}}{n}}\\
    &=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}} &&O(1)
    \end{aligned}
    $$

    **D 的推导（官方，p.6）**

    $$
    \begin{aligned}
    D&=\sqrt{\frac{\sum_{i=1}^n\sum_{j=1}^n (x_i-x_j)^2}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\sum_{j=1}^n (x_i^2-2x_ix_j+x_j^2)}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\left[\sum_{j=1}^n x_i^2-2x_i\sum_{j=1}^n x_j+\sum_{j=1}^n x_j^2\right]}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\left[n\cdot x_i^2-2x_i\cdot LS+SS\right]}{n(n-1)}} &&\text{(by ① and ② and ③)}\\
    &=\sqrt{\frac{n\sum_{i=1}^n x_i^2-2\cdot LS\sum_{i=1}^n x_i+\sum_{i=1}^n SS}{n(n-1)}}\\
    &=\sqrt{\frac{n\cdot SS-2\cdot LS\cdot LS+n\cdot SS}{n(n-1)}} &&\text{(by ①, ② and ③)}\\
    &=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}} &&O(1)
    \end{aligned}
    $$

    **最终答案**：

    $$
    R=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}},\qquad
    D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}
    $$

    **板书 p.4 的 CF 例子**：两个二维点 (1, 2)、(3, 4)：

    $$
    LS=\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}4\\6\end{bmatrix},\qquad
    SS=\begin{bmatrix}1\\2\end{bmatrix}^2+\begin{bmatrix}3\\4\end{bmatrix}^2=\begin{bmatrix}1^2\\2^2\end{bmatrix}+\begin{bmatrix}3^2\\4^2\end{bmatrix}=\begin{bmatrix}1^2+3^2\\2^2+4^2\end{bmatrix}
    $$

    即老师按**逐维**的方式计算 SS，$SS=(10,20)$。

    **考场标准答法（English）**：*Using $SS=\sum x_i^2$, $LS=\sum x_i$, $\sum_{i=1}^{n}c=nc$ for a constant c, and $\mu=LS/n$:*

    $$
    R^2=\frac{\sum_i(x_i^2-2x_i\mu+\mu^2)}{n}=\frac{SS-2\mu LS+n\mu^2}{n}=\frac{SS}{n}-\frac{LS^2}{n^2}
    $$

    $$
    D^2=\frac{\sum_i\sum_j(x_i^2-2x_ix_j+x_j^2)}{n(n-1)}=\frac{n\cdot SS-2LS^2+n\cdot SS}{n(n-1)}=\frac{2n\cdot SS-2LS^2}{n(n-1)}
    $$

    *Both R and D can therefore be computed in O(1) time from the clustering feature ⟨n, LS, SS⟩.*

### 为什么高效：新点到来时 O(1) 更新 CF { #s22 }

![L04 Slide 22](../assets/slides/L04/s022.jpg){ .slide loading=lazy }

Why Efficient? When a new data point comes, we can update the CF structure efficiently. Running time = O(1)。

**更新规则**：新点 $x$ 插入簇 $C$ 时

$$
n\leftarrow n+1,\qquad LS\leftarrow LS+x,\qquad SS\leftarrow SS+x^2
$$

与簇大小无关 → **O(1)**；再用 CF 公式 O(1) 求 D 与阈值比较（直接算要 $O(n^2)$）。

!!! example "手算演示：用 CF 重做 BIRCH 流（T = 3，依次到来 2, 4, 6, 11, 12）"
    $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}$，最近簇用均值 $LS/n$ 判断。

    | 到来的点 | 更新的簇 | 更新后 CF | $D^2$（由 CF 算） | D | > 3? |
    |---|---|---|---|---|---|
    | 2 | 新建 A | ⟨1, 2, 4⟩ | —（单点） | — | — |
    | 4 | A | ⟨2, 6, 20⟩ | $\frac{2\cdot2\cdot20-2\cdot36}{2\cdot1}=\frac{80-72}{2}=4$ | 2 | 否 |
    | 6 | A | ⟨3, 12, 56⟩ | $\frac{2\cdot3\cdot56-2\cdot144}{3\cdot2}=\frac{336-288}{6}=8$ | 2.828 | 否 |
    | 11 | A | ⟨4, 23, 177⟩ | $\frac{2\cdot4\cdot177-2\cdot529}{4\cdot3}=\frac{1416-1058}{12}=29.83$ | 5.462 | **是** |
    | 12 | $C_2$ | ⟨2, 23, 265⟩ | $\frac{2\cdot2\cdot265-2\cdot529}{2\cdot1}=\frac{1060-1058}{2}=1$ | 1 | 否 |

    - 插入 11 后 A 超阈值，拆成 $C_1=\{2,4,6\}$：⟨3, 12, 56⟩ 与 $C_2=\{11\}$：⟨1, 11, 121⟩。验证可加性：⟨3+1, 12+11, 56+121⟩ = ⟨4, 23, 177⟩ ✓。
    - 12 到来：$C_1$ 均值 $12/3=4$（距离 8），$C_2$ 均值 $11/1=11$（距离 1）→ 插入 $C_2$：⟨1+1, 11+12, 121+144⟩ = ⟨2, 23, 265⟩。

    最终 $L=\{C_1:\langle 3,12,56\rangle,\ C_2:\langle 2,23,265\rangle\}$。

!!! warning "易错点"
    CF **不能决定怎么拆分**（需要成员）；答"为什么高效"只答 O(1) 更新和 O(1) 求 R、D。

!!! tip "考点"
    "Why is BIRCH efficient?"：*BIRCH stores for each cluster only its clustering feature CF = ⟨n, LS, SS⟩. When a new point x is inserted into a cluster, the CF can be updated in O(1) time: n ← n + 1, LS ← LS + x, SS ← SS + x². Moreover, the mean (LS/n), the radius R and the diameter D can all be derived from the CF in O(1) time, whereas computing D directly from the points takes O(n²) time.*

## 本章知识点速查 { #summary }

**三种方法一览**

| | EM | DBSCAN | BIRCH |
|---|---|---|---|
| 类别 | Model-based | Density-based | Scalable |
| 解决的问题 | 硬分配 → 软分配 | 球形簇 → 任意形状 + 噪声 | 不能更新、不可扩展 |
| 参数 | $k$、初始 $\mu_i,\sigma_i$ | $\varepsilon$、MinPts | 直径阈值 $T$ |

**公式表**

| 名称 | 公式 |
|---|---|
| E 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$ |
| M 步 | $\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| ε-邻域 / 核心点 | $N(p)=\{q:\operatorname{dist}(p,q)\le\varepsilon\}$（含 $p$）；核心点 $\lvert N(p)\rvert\ge\text{MinPts}$ |
| 半径 | $R=\sqrt{\frac{\sum(x_i-\mu)^2}{n}}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}$ |
| 直径 | $D=\sqrt{\frac{\sum_i\sum_j(x_i-x_j)^2}{n(n-1)}}=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$ |
| CF 与更新 | $\langle n,\ LS=\sum x_i,\ SS=\sum x_i^2\rangle$ → $\langle n+1,\ LS+x,\ SS+x^2\rangle$，O(1)；$\mu=\frac{LS}{n}$ |
| Final 2020 Q5(c) | $P=\frac{2}{n-1},\ Q=0,\ R=0,\ S=-\frac{2}{n(n-1)}$ |

**算法步骤清单**

- **EM**：初始化 $\mu_i,\sigma_i$ → E 步算 $p(x\in C_i)$ → M 步加权平均更新 $\mu_i$ → 重复至参数收敛。
- **DBSCAN**：范围查询得 $N(p)$ → 判核心点 → 互在 ε 内的核心点合并（传递）→ 边界点任意归入邻域内核心点的簇 → 其余为噪声。
- **BIRCH（课程版）**：新点插入最近簇，O(1) 更新 CF、求 D；$D>T$ 则拆成 $C_1,C_2$。

**关键英文定义 / 答法**

- *ε-neighborhood N(p): the set of points q (including p itself) such that the distance between p and q is within ε.*
- *Core point: $\lvert N(p)\rvert\ge$ MinPts. Border point: not a core point but N(p) contains at least one core point. Noise point: neither core nor border.*
- *BIRCH: incremental and scalable; stores CF = ⟨n, LS, SS⟩; CF update is O(1); R and D derivable from CF in O(1); computing D directly is O(n²).*

**常见陷阱**

1. $N(p)$ 含 $p$ 自己；"within ε" 取 $\le$。
2. 只有核心点之间传递；噪声点不属于任何簇。
3. E 步分母对**簇**求和、M 步对**点**求和；$\sigma$ 不同时系数不能约掉。
4. $SS\neq LS^2$；$\sum_i\sum_j x_i^2=n\cdot SS$；$\sum_i\sum_j x_ix_j=LS^2$。
5. 多维时 LS、SS 逐维计算，R²、D² 各维相加。
