# L04 · 其他聚类方法 (Other Clustering Techniques)

!!! abstract "历年 Final 考到本章"
    [2020 Q5(b)](../papers/final-2020.md#q5b) · [2020 Q5(c)](../papers/final-2020.md#q5c)

## 开篇：回顾与路线图 { #sec-1-opening }

### 本章路线图：三类其他聚类模型（当前：EM） { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

!!! tip "考点"
    "Name three other clustering models and one algorithm for each"：*Model-based clustering (e.g., EM algorithm), density-based clustering (e.g., DBSCAN), and scalable clustering (e.g., BIRCH).*

## EM 算法：基于模型的聚类 { #sec-1-em-algorithm }

### EM 的动机：从"硬分配"到"概率归属" { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What is the drawback of K-means / hierarchical clustering that the EM algorithm addresses?"

    *In K-means and hierarchical clustering, each point belongs to a single cluster only; there is no representation that a point can belong to different clusters with different probabilities. The EM algorithm uses probability densities, so each point is associated with every cluster with a probability.*

### 每个簇服从一个分布：一维高斯分布 { #s5 }

![L04 Slide 5](../assets/slides/L04/s005.jpg){ .slide loading=lazy }

$k$ 事先给定；每簇一个 Gaussian $\langle\mu,\sigma\rangle$，$p(x\mid\langle\mu,\sigma\rangle)$ 是密度。

### k 个簇就有 k 个高斯分布 { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

聚类 = 参数估计：求 $\mu_1,\sigma_1,\dots,\mu_k,\sigma_k$。

### EM 算法：初始化 → E 步 → M 步 → 迭代 { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

- **Step 1**：Initialize all $\mu_i$ and $\sigma_i$。
- **Step 2 (Expectation)**：

    $$
    p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_{j}p(x\mid\langle\mu_j,\sigma_j\rangle)}
    $$

- **Step 3 (Maximization)**：

    $$
    \mu_i=\sum_{x}x\cdot\frac{p(x\in C_i)}{\sum_{y}p(y\in C_i)}
    $$

- Repeat Step 2 and Step 3 until the parameters converge.

!!! example "课堂小例子（2026 年 25 Sept 笔记 p.2）"
    两个簇，读图得 $p(x_1\mid C_1)=0.2$，$p(x_1\mid C_2)=0.4$：$p(x_1\in C_1)=\frac{0.2}{0.2+0.4}=\frac13$，$p(x_1\in C_2)=\frac23$。若只有 $x_1,x_2$ 两个点，M 步：

    $$
    \mu_1=\frac{p(x_1\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_1+\frac{p(x_2\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_2
    $$

!!! warning "易错点"
    - E 步分母 $\sum_j$ 对**簇**求和、用**密度**；M 步分母 $\sum_y$ 对**点**求和、用 E 步的**归属概率**。
    - 各簇 $\sigma$ 不同时，系数 $\frac{1}{\sqrt{2\pi}\sigma_i}$ **不能约掉**。

!!! tip "考点"
    - 手算：给定点和初始 $\mu_i,\sigma_i$，算一轮 E 步和 M 步。
    - "Describe the EM algorithm."：*Step 1: initialize all $\mu_i$ and $\sigma_i$. Step 2 (Expectation): for each point x and each cluster i, compute the probability that x belongs to cluster i, e.g., $p(x\in C_i)=p(x\mid\mu_i,\sigma_i)/\sum_j p(x\mid\mu_j,\sigma_j)$. Step 3 (Maximization): for each cluster i, recompute the mean $\mu_i$ as the probability-weighted average of all points. Repeat Steps 2 and 3 until the parameters converge.*

## DBSCAN：基于密度的聚类 { #sec-1-dbscan }

### DBSCAN 的动机：传统聚类只能找球形簇 { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

DBSCAN = **D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise。

!!! tip "考点"
    "Why do we need DBSCAN?"：*Traditional clustering (e.g., K-means) can only represent sphere clusters and cannot handle irregular shaped clusters. DBSCAN is density-based: it can find clusters of arbitrary shape and can identify noise points.* 可补充：*It does not need the number of clusters k in advance.*

### ε-邻域 (ε-neighborhood) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

Given a point $p$ and a non-negative real number $\varepsilon$, the **ε-neighborhood** of point $p$, denoted by $N(p)$, is the set of points $q$ (**including point $p$ itself**) such that the distance between $p$ and $q$ is within $\varepsilon$.

$$
N(p)=\{\,q\ :\ \operatorname{dist}(p,q)\le\varepsilon\,\}
$$

!!! warning "易错点"
    $N(p)$ **包含 $p$ 自己**（孤立点 $\lvert N(p)\rvert=1$）；"within ε" 取 $\le$。

### 三类点：核心点、边界点、噪声点 { #s11 }

![L04 Slide 11](../assets/slides/L04/s011.jpg){ .slide loading=lazy }

先找出全部核心点，再判边界点，其余为噪声。

!!! warning "易错点"
    $\lvert N(p)\rvert\ge$ MinPts（"at least"）就是核心点，即使它在别的核心点邻域里，也不是边界点。

!!! tip "考点"
    英文定义要会默写：
    *p is a core point if $\lvert N(p)\rvert\ge$ MinPts. p is a border point if it is not a core point but N(p) contains at least one core point. p is a noise point if it is neither a core point nor a border point.*

### DBSCAN 的四条成簇原则 { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

P1 每簇至少一个核心点；P2 互在 ε-邻域内的核心点同簇（传递 → 核心点图的连通分量 = 簇，故形状任意）；P3 边界点**任意**归入其邻域内某核心点的簇；P4 噪声点不属于任何簇。

!!! example "历年作业 A09(g)：ε = 10，MinPts = 3"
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

    | $p$ | $N(p)$ | $\lvert N(p)\rvert$ | 类型 |
    |---|---|---|---|
    | 1 | {1, 3, 5, 7} | 4 | core |
    | 2 | {2, 4, 6} | 3 | core |
    | 3 | {1, 3, 5} | 3 | core |
    | 4 | {2, 4, 6} | 3 | core |
    | 5 | {1, 3, 5} | 3 | core |
    | 6 | {2, 4, 6} | 3 | core |
    | 7 | {1, 7} | 2 | border（$N(7)$ 含核心点 1） |
    | 8 | {8} | 1 | noise |

    每个核心点建簇 $C_1,\dots,C_6$ → {1, 3, 5}、{2, 4, 6} 各自合并（$d(1,2)=11>10$，两组不合并）→ 边界点 7 归入 {1, 3, 5}。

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
    - 噪声点**不属于任何簇**，也不算单独一簇；簇数 = 核心点图的连通分量数。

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

    $\lvert N(c)\rvert=\lvert N(e)\rvert=4\ge 4$ → core；b、d 的 $\lvert N\rvert=3$ 但邻域含 c、e → border；a 两者都不是 → noise。

    板书下半部分画了 Principle 3：边界点邻域里有分属不同簇的核心点时，**任意 (arbitrarily)** 归入其中一个簇。

    成簇结果：c、e 互为邻居 → 同簇，b、d 归入，a 是噪声 → **1 个簇 {b, c, d, e}**（Final 2020 Q5(b) 的答案）。

    **考场标准答法（English）**：*With MinPts = 4: N(a) = {a}, N(b) = {b, c, e}, N(c) = {b, c, d, e}, N(d) = {c, d, e}, N(e) = {b, c, d, e} (each neighborhood includes the point itself). c and e are core points since |N(c)| = |N(e)| = 4 ≥ MinPts. b and d are border points: they are not core points (|N| = 3), but their neighborhoods contain core points c and e. a is a noise point since it is neither a core point nor a border point.*

## BIRCH：可扩展的聚类 { #sec-1-birch }

### BIRCH 的动机与全称 { #s14 }

![L04 Slide 14](../assets/slides/L04/s014.jpg){ .slide loading=lazy }

**BIRCH** = **B**alanced **I**terative **R**educing and **C**lustering using **H**ierarchies。课程把原版 CF-tree 简化为"簇列表 L"，按课件版本作答。

### BIRCH 的优点：增量、可扩展 { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What are the disadvantages of previous clustering algorithms that BIRCH addresses / What are the advantages of BIRCH?"
    *Most previous algorithms cannot handle updates and are not scalable. BIRCH is incremental (a new point can be inserted by updating the clustering feature of a cluster) and scalable (each cluster only stores a constant-size CF = ⟨n, LS, SS⟩, which can be updated in O(1) time).*

### 每个簇的三个量：均值、半径、直径 { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

$$
\mu=\frac{\sum_{i=1}^{n}x_i}{n},\qquad
R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}},\qquad
D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}
$$

R = average distance from member objects to the mean；D = average pairwise distance（分母 $n(n-1)$ = $i\neq j$ 的有序对数）。

### BIRCH 算法思想（课程简化版） { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

新点 $x$：$L$ 为空则新建只含 $x$ 的簇；否则插入最近簇 $C$（比较到各簇均值的距离），若 $C$ 的直径 $D$ 超过阈值，则把 $C$ 拆成 $C_1,C_2$ 并替换 $C$。课件未规定拆分方法（原版 BIRCH 以相距最远的两个成员为种子）。

例（2026 课堂）：$C=\{x_1,x_2\}$ 插入很远的 $x_3$ 后直径过大，拆成 $C_1=\{x_1,x_2\}$、$C_2=\{x_3\}$。

### 没有高效数据结构时：算 D 要 O(n²) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What is the running time of computing D directly?" *$O(n^2)$, where n is the number of points in the cluster, because the double summation has $n^2$ terms.*

### 聚类特征 CF = ⟨n, LS, SS⟩ { #s19 }

![L04 Slide 19](../assets/slides/L04/s019.jpg){ .slide loading=lazy }

**clustering feature (CF)** $=\langle n,\ LS=\sum_{i}x_i,\ SS=\sum_{i}x_i^2\rangle$，代替 $\mu$、R、D 存储；可加：$CF_1+CF_2=\langle n_1+n_2,\ LS_1+LS_2,\ SS_1+SS_2\rangle$。

**多维**（2026 课堂）：$(1,2)$、$(3,4)$ → $LS=(4,6)$，$SS=(1^2+3^2,\ 2^2+4^2)=(10,20)$。老师 LS、SS 都**逐维**计算（原论文 SS 为标量 $\sum_i\lVert x_i\rVert^2$，R、D 结果相同），按老师写法作答。

!!! warning "易错点"
    $SS=\sum x_i^2\neq LS^2$；多维 SS 逐维平方。

### R 和 D 都能由 CF 推出 { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

### 白板推导：用 n、LS、SS 表示 R 和 D { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

$$
R=\sqrt{\frac{SS}{n}-\left(\frac{LS}{n}\right)^2}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}},\qquad
D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}
$$

只含 $n$、LS、SS → **O(1)**。

!!! tip "考点：历年 Final 2020 Q5(c)"
    已知 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$（P、Q、R、S 为常数或只含 $n$），求 P、Q、R、S。由 $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$：

    $$
    P=\frac{2}{n-1},\qquad Q=0,\qquad R=0,\qquad S=-\frac{2}{n(n-1)}
    $$

    题中 R 是**系数**；Q、R 为 0 要写出；附上推导。

!!! warning "易错点"
    $\sum_{i}\sum_{j}x_i^2=n\cdot SS$（不是 SS）；$\sum_i\sum_j x_ix_j=LS^2$。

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
    老师先列出四个事实，推导时用编号引用：

    | 编号 | 事实 |
    |---|---|
    | ① | $SS=\sum_{i=1}^{n}x_i^2$ |
    | ② | $LS=\sum_{i=1}^{n}x_i$ |
    | ③ | $\sum_{i=1}^{n}4=4n$ |
    | ④ | $\mu=\frac{LS}{n}$ |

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

    **板书 p.4 的 CF 例子**：(1, 2)、(3, 4) → $LS=(4,6)$，$SS=(1^2+3^2,\ 2^2+4^2)=(10,20)$（逐维）。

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

$$
n\leftarrow n+1,\qquad LS\leftarrow LS+x,\qquad SS\leftarrow SS+x^2
$$

!!! tip "考点"
    "Why is BIRCH efficient?"：*BIRCH stores for each cluster only its clustering feature CF = ⟨n, LS, SS⟩. When a new point x is inserted into a cluster, the CF can be updated in O(1) time: n ← n + 1, LS ← LS + x, SS ← SS + x². Moreover, the mean (LS/n), the radius R and the diameter D can all be derived from the CF in O(1) time, whereas computing D directly from the points takes O(n²) time.*

## 本章知识点速查 { #summary }

| | EM | DBSCAN | BIRCH |
|---|---|---|---|
| 类别 | Model-based | Density-based | Scalable |
| 解决的问题 | 硬分配 → 软分配 | 球形簇 → 任意形状 + 噪声 | 不能更新、不可扩展 |
| 参数 | $k$、初始 $\mu_i,\sigma_i$ | $\varepsilon$、MinPts | 直径阈值 $T$ |

| 名称 | 公式 |
|---|---|
| E 步 / M 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$；$\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| DBSCAN | $N(p)$ 含 $p$，$\le\varepsilon$；core $\lvert N(p)\rvert\ge$ MinPts；核心点传递合并，边界点任意归入，噪声不入簇 |
| CF | $\langle n,LS,SS\rangle$ → $\langle n+1,LS+x,SS+x^2\rangle$，O(1)；$\mu=\frac{LS}{n}$ |
| R / D | $R=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}}$；$D=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$（直接算 $O(n^2)$） |
| Final 2020 Q5(c) | $P=\frac{2}{n-1},\ Q=0,\ R=0,\ S=-\frac{2}{n(n-1)}$ |
