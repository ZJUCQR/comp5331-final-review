# L04 · 其他聚类方法 (Other Clustering Techniques)

!!! abstract "历年 Final 考到本章"
    [2020 Q5(b)](../papers/final-2020.md#q5b) · [2020 Q5(c)](../papers/final-2020.md#q5c)

## 开篇：回顾与路线图 { #sec-1-opening }

### 本章路线图：三类其他聚类模型（当前：EM） { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

## EM 算法：基于模型的聚类 { #sec-1-em-algorithm }

### EM 的动机：从"硬分配"到"概率归属" { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Drawback of K-means / hierarchical clustering that EM addresses:* *each point belongs to a single cluster only. EM uses probability densities, so each point is associated with every cluster with a probability.*

### 每个簇服从一个分布：一维高斯分布 { #s5 }

![L04 Slide 5](../assets/slides/L04/s005.jpg){ .slide loading=lazy }

### k 个簇就有 k 个高斯分布 { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

### EM 算法：初始化 → E 步 → M 步 → 迭代 { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - E 步分母 $\sum_j$ 对**簇**求和、用**密度**，M 步分母 $\sum_y$ 对**点**求和、用 E 步的**归属概率**。
    - 各簇 $\sigma$ 不同时，系数 $\frac{1}{\sqrt{2\pi}\sigma_i}$ **不能约掉**。

!!! tip "考点"
    手算一轮 E 步和 M 步。*Describe EM: initialize all $\mu_i,\sigma_i$. E-step: compute $p(x\in C_i)$ for every point x and cluster i. M-step: recompute each $\mu_i$ as the probability-weighted average of all points. Repeat until the parameters converge.*

## DBSCAN：基于密度的聚类 { #sec-1-dbscan }

### DBSCAN 的动机：传统聚类只能找球形簇 { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Why DBSCAN: K-means can only represent sphere clusters. DBSCAN is density-based, so it finds clusters of arbitrary shape and identifies noise points.*

### ε-邻域 (ε-neighborhood) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

!!! warning "易错点"
    $N(p)$ **包含 $p$ 自己**（孤立点 $\lvert N(p)\rvert=1$），“within ε” 取 $\le$。

### 三类点：核心点、边界点、噪声点 { #s11 }

![L04 Slide 11](../assets/slides/L04/s011.jpg){ .slide loading=lazy }

!!! warning "易错点"
    $\lvert N(p)\rvert\ge$ MinPts 就是核心点，即使它在别的核心点邻域里。

### DBSCAN 的四条成簇原则 { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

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

**复杂度**（官方）：第 1 步 $n$ 次 $O(n)$ 范围查询，$O(n^2)$。第 3 步朴素实现 $O(n^4)$，总 $O(n^4)$。

!!! warning "易错点"
    - 只有**核心点之间**传递连接，边界点不合并两个簇。
    - 噪声点**不属于任何簇**，也不算单独一簇。

!!! tip "考点"
    - 计算：ε + MinPts → $N(p)$ → 分类 → 按四原则成簇（Final 2020 Q5(b)、历年作业 A09(g)）。
    - *Hierarchical clustering produces a dendrogram (multiple levels) and is based on "closest" distances. Density-based clustering is flat (a single level) and is based on the neighborhood.*

### ✍️ 练习 · 2026 课堂练习（25 Sept）· DBSCAN：MinPts = 4 时把 a–e 分为核心点 / 边界点 / 噪声点 { #EX26-25Sept-1 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[ε-邻域 (ε-neighborhood)](#s10)、[三类点：核心点、边界点、噪声点](#s11)、[DBSCAN 的四条成簇原则](#s12)

同图历年题：[Final 2020 Q5](../papers/final-2020.md#q5)。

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

    成簇：**1 个簇 {b, c, d, e}**，a 为噪声（Final 2020 Q5(b) 的答案）。

## BIRCH：可扩展的聚类 { #sec-1-birch }

### BIRCH 的动机与全称 { #s14 }

![L04 Slide 14](../assets/slides/L04/s014.jpg){ .slide loading=lazy }

### BIRCH 的优点：增量、可扩展 { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Most previous algorithms cannot handle updates and are not scalable. BIRCH is incremental (a new point is inserted by updating a cluster's CF) and scalable (each cluster stores only a constant-size CF = ⟨n, LS, SS⟩, updated in O(1) time).*

### 每个簇的三个量：均值、半径、直径 { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

### BIRCH 算法思想（课程简化版） { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

### 没有高效数据结构时：算 D 要 O(n²) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Computing D directly takes $O(n^2)$ time, because the double summation has $n^2$ terms.*

### 聚类特征 CF = ⟨n, LS, SS⟩ { #s19 }

![L04 Slide 19](../assets/slides/L04/s019.jpg){ .slide loading=lazy }

多维（2026 课堂）：LS、SS 都**逐维**计算，如 $(1,2)$、$(3,4)$ → $LS=(4,6)$，$SS=(1^2+3^2,\ 2^2+4^2)=(10,20)$。

!!! warning "易错点"
    $SS=\sum x_i^2\neq LS^2$。

### R 和 D 都能由 CF 推出 { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

### 白板推导：用 n、LS、SS 表示 R 和 D { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

!!! tip "考点：历年 Final 2020 Q5(c)"
    已知 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$，求 P、Q、R、S。由 $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$：

    $$
    P=\frac{2}{n-1},\qquad Q=0,\qquad R=0,\qquad S=-\frac{2}{n(n-1)}
    $$

!!! warning "易错点"
    $\sum_{i}\sum_{j}x_i^2=n\cdot SS$（不是 SS），$\sum_i\sum_j x_ix_j=LS^2$。

### ✍️ 练习 · 2026 课堂练习（25 Sept）· BIRCH：用 n、LS、SS 表示半径 R 和直径 D { #EX26-25Sept-2 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[每个簇的三个量：均值、半径、直径](#s16)、[没有高效数据结构时：算 D 要 O(n²)](#s18)、[聚类特征 CF = ⟨n, LS, SS⟩](#s19)、[R 和 D 都能由 CF 推出](#s20)、[白板推导：用 n、LS、SS 表示 R 和 D](#s21)、[为什么高效：新点到来时 O(1) 更新 CF](#s22)

同一推导的历年题：[Final 2020 Q5](../papers/final-2020.md#q5)。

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

### 为什么高效：新点到来时 O(1) 更新 CF { #s22 }

![L04 Slide 22](../assets/slides/L04/s022.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Why is BIRCH efficient?* *Each cluster stores only CF = ⟨n, LS, SS⟩. Inserting x updates it in O(1): n ← n + 1, LS ← LS + x, SS ← SS + x². μ, R and D are derived from the CF in O(1), whereas computing D directly takes O(n²).*

## 本章知识点速查 { #summary }

| | EM | DBSCAN | BIRCH |
|---|---|---|---|
| 类别 | Model-based | Density-based | Scalable |
| 解决的问题 | 硬分配 → 软分配 | 球形簇 → 任意形状 + 噪声 | 不能更新、不可扩展 |
| 参数 | $k$、初始 $\mu_i,\sigma_i$ | $\varepsilon$、MinPts | 直径阈值 $T$ |

| 名称 | 公式 |
|---|---|
| E 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$ |
| M 步 | $\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| DBSCAN | $N(p)$ 含 $p$，$\le\varepsilon$，core $\lvert N(p)\rvert\ge$ MinPts，核心点传递合并，边界点任意归入，噪声不入簇 |
| CF | $\langle n,LS,SS\rangle$ → $\langle n+1,LS+x,SS+x^2\rangle$，O(1)，$\mu=\frac{LS}{n}$ |
| R / D | $R=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}}$，$D=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$（直接算 $O(n^2)$） |
| Final 2020 Q5(c) | $P=\frac{2}{n-1},\ Q=0,\ R=0,\ S=-\frac{2}{n(n-1)}$ |
