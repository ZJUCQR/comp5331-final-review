# L04 · 其他聚类方法 (Other Clustering Techniques)

!!! abstract "历年 Final 考到本章"
    [2020 Q5(b)](../papers/final-2020.md#q5b) · [2020 Q5(c)](../papers/final-2020.md#q5c)

## 开篇：回顾与路线图 { #sec-1-opening }

### 本章路线图：三类其他聚类模型（当前：EM） { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

本章讲三类"其他"聚类模型，每类一个代表算法：

- **Model-Based Clustering（基于模型）** → **EM Algorithm**：每个簇是一个概率分布，点按概率归属各簇。
- **Density-Based Clustering（基于密度）** → **DBSCAN**：簇是密度足够高、彼此相连的区域，形状可以任意，并能识别噪声。
- **Scalable Clustering Method（可扩展）** → **BIRCH**：每个簇只存一个常数大小的摘要，可以增量更新，适合大数据。

虚线圈表示当前讲 EM。

## EM 算法：基于模型的聚类 { #sec-1-em-algorithm }

### EM 的动机：从"硬分配"到"概率归属" { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

- **Drawback of the K-means/Dendrogram**：K-means 和层次聚类（dendrogram）都是**硬分配**。每个点只属于一个簇 (Each point belongs to a single cluster)，无法表示"一个点以不同概率属于不同簇"。
- **EM 的做法**：Use probability density to associate to each point，用概率密度给每个点算出它属于每个簇的概率（软分配），这些概率之和为 1。

### 每个簇服从一个分布：一维高斯分布 { #s5 }

![L04 Slide 5](../assets/slides/L04/s005.jpg){ .slide loading=lazy }

- 假设事先知道有 $k$ 个簇 (Assume that we know there are k clusters)。
- 每个簇服从一个分布 (Each cluster follows a distribution)。课件用**一维高斯分布 (1D Gaussian Distribution)**，参数是均值 **Mean** $\mu$ 和标准差 $\sigma$（课件写作 Standard derivation，即 standard deviation）。

密度公式：

$$
p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}
$$

$p(x\mid\langle\mu,\sigma\rangle)$ 是点 $x$ 在这个簇的分布下的**密度**，还不是"$x$ 属于该簇的概率"，后者要到 E 步对各簇归一化后才得到。

### k 个簇就有 k 个高斯分布 { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

有 $k$ 个簇就有 $k$ 个高斯分布 (Since there are k clusters, we have k distributions)：Cluster $i$ 的分布是 $\langle\mu_i,\sigma_i\rangle$，$i=1,\dots,k$。于是聚类变成**参数估计**：求出 $\mu_1,\sigma_1,\dots,\mu_k,\sigma_k$，再由它们算出每个点属于各簇的概率。

### EM 算法：初始化 → E 步 → M 步 → 迭代 { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

EM = **Expectation-Maximization**，算法步骤：

- **Step 1 (Parameter Initialization)**：给所有 $\mu_i$、$\sigma_i$ 赋初值。
- **Step 2 (Expectation, E 步)**：对每个点 $x$、每个簇 $i$，算 $x$ 属于簇 $i$ 的概率。课件给的一种实现 (One possible implementation) 是把 $x$ 在各簇的密度按比例归一化：

    $$
    p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_{j}p(x\mid\langle\mu_j,\sigma_j\rangle)}
    $$

    分母对**所有簇** $j$ 求和。

- **Step 3 (Maximization, M 步)**：对每个簇 $i$，按"所有点属于簇 $i$ 的概率"重新算均值 $\mu_i$。一种实现是加权平均：

    $$
    \mu_i=\sum_{x}x\cdot\frac{p(x\in C_i)}{\sum_{y}p(y\in C_i)}
    $$

    分母对**所有点** $y$ 求和，每个点的权重是它属于簇 $i$ 的概率所占的比例。K-means 相当于权重只取 0 或 1。

- **Repeat Step 2 and Step 3 until the parameters converge**：重复 E 步和 M 步，直到参数不再变化。

2026 课堂例子：两个簇，读图得 $p(x_1\mid C_1)=0.2$，$p(x_1\mid C_2)=0.4$，E 步得

$$
p(x_1\in C_1)=\frac{0.2}{0.2+0.4}=\frac13,\qquad p(x_1\in C_2)=\frac{0.4}{0.2+0.4}=\frac23
$$

对 $x_2$ 同样算出 $p(x_2\in C_1)$、$p(x_2\in C_2)$。若只有 $x_1,x_2$ 两个点，M 步

$$
\mu_1=\frac{p(x_1\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_1+\frac{p(x_2\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_2
$$

## DBSCAN：基于密度的聚类 { #sec-1-dbscan }

### DBSCAN 的动机：传统聚类只能找球形簇 { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

- **Traditional Clustering**（如 K-means）只能表示**球形簇** (Can only represent sphere clusters)，处理不了不规则形状的簇 (Cannot handle irregular shaped clusters)。
- **DBSCAN** = **D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise。它把簇看成**密度足够高且相连的区域**，形状可以任意，邻居很少的点当作**噪声 (noise)**，不归入任何簇。

### ε-邻域 (ε-neighborhood) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

给定点 $p$ 和非负实数 $\varepsilon$，$p$ 的 **ε-neighborhood（ε-邻域）** $N(p)$ 是与 $p$ 距离不超过 $\varepsilon$ 的所有点 $q$ 的集合，**包括 $p$ 自己**：

$$
N(p)=\lbrace q:\operatorname{dist}(p,q)\le\varepsilon\rbrace
$$

右上角的图里，每个点都画了以它为圆心、半径为 $\varepsilon$ 的圆，落在圆内的点就是它的 ε-邻域。a 远离其他点，圆内只有自己。b、c、d、e 挤在一起，彼此的圆互相覆盖。所以孤立点的 $\lvert N(p)\rvert=1$，不是 0。

### 三类点：核心点、边界点、噪声点 { #s11 }

![L04 Slide 11](../assets/slides/L04/s011.jpg){ .slide loading=lazy }

先给定一个非负整数 **MinPts**，再按 ε-邻域把所有点分成三类：

- **core point（核心点）**：$\lvert N(p)\rvert\ge\text{MinPts}$，即邻域里（含自己）至少有 MinPts 个点。
- **border point（边界点）**：$p$ 不是核心点，但 $N(p)$ 里**至少有一个核心点**。
- **noise point（噪声点）**：既不是核心点，也不是边界点。

判定顺序：先按点数找出全部核心点，再看其余每个点的邻域里有没有核心点，有的是边界点，没有的是噪声点。一个点只要满足核心点条件就是核心点，即使它落在别的核心点的邻域里，也不算边界点。

### DBSCAN 的四条成簇原则 { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

DBSCAN 按四条原则由三类点形成簇：

- **Principle 1**：每个簇至少含一个核心点。
- **Principle 2**：两个核心点 $p$、$q$，若 $N(p)$ 含 $q$（或 $N(q)$ 含 $p$），则 $p$、$q$ 在同一簇。这条可以传递，一串两两相邻的核心点都在同一簇。所以把核心点当结点、距离 $\le\varepsilon$ 当边，每个连通分量就是一个簇的骨架，形状可以任意。
- **Principle 3**：边界点 $p$ 归入 Principle 1、2 形成的某个簇。若 $N(p)$ 里的核心点分属不同的簇，就**任意 (arbitrarily)** 归入其中一个，所以边界点的归属可能不唯一。边界点不会把两个簇连起来，因为 Principle 2 只对核心点生效。
- **Principle 4**：噪声点不属于任何簇。

套用到图中 a–e（MinPts = 4）：c、e 互在对方邻域内，按 Principle 2 同簇。b、d 的邻域含 c、e，按 Principle 3 归入这个簇。a 是噪声，按 Principle 4 不入簇。最终只有 1 个簇 $\lbrace b,c,d,e\rbrace$。

### ✍️ 练习 · 2026 课堂练习（25 Sept）· DBSCAN：MinPts = 4 时把 a–e 分为核心点 / 边界点 / 噪声点 { #EX26-25Sept-1 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（课堂板书，无印刷题目；以下为根据板书整理的题意）"
    （图为 [ε-邻域 (ε-neighborhood)](#s10) 的 a–e 图：点 a 孤立在左边，b、c、d、e 挤在右边，每个点都画了半径为 ε 的圆；**MinPts = 4**。）

    With MinPts = 4, give the ε-neighborhood $N(p)$ of each of the points a, b, c, d and e in the figure, and classify each point as a core point, a border point or a noise point.

??? success "分步解析与答案"
    **Step 1：读图写出每个点的 ε-邻域**，邻域包含 $p$ 自己。b 的圆盖住 c、e，够不到 d。d 的圆盖住 c、e，够不到 b。c、e 的圆内四个点 b、c、d、e 都在。a 的圆里只有自己。

    **Step 2：先找核心点。** 核心点要求 $\lvert N(p)\rvert\ge\text{MinPts}=4$。

    - $\lvert N(c)\rvert=\lvert N(e)\rvert=4\ge 4$ → c、e 是 **core**。
    - $\lvert N(b)\rvert=\lvert N(d)\rvert=3$，$\lvert N(a)\rvert=1$ → 都不是核心点。

    **Step 3：再判边界点。** 边界点不是核心点，但 $N(p)$ 里至少有一个核心点。

    - $N(b)=\lbrace b,c,e\rbrace$ 含核心点 c、e → b 是 **border**。
    - $N(d)=\lbrace c,d,e\rbrace$ 含核心点 c、e → d 是 **border**。

    **Step 4：剩下的是噪声点。** $N(a)=\lbrace a\rbrace$ 里没有核心点 → a 是 **noise**。

    **官方板书（MinPts = 4）**

    | ε-neighborhood | type |
    |---|---|
    | $N(a)=\{a\}$ | noise |
    | $N(b)=\{b,c,e\}$ | border |
    | $N(c)=\{b,c,d,e\}$ | core |
    | $N(d)=\{c,d,e\}$ | border |
    | $N(e)=\{b,c,d,e\}$ | core |

## BIRCH：可扩展的聚类 { #sec-1-birch }

### BIRCH 的动机与全称 { #s14 }

![L04 Slide 14](../assets/slides/L04/s014.jpg){ .slide loading=lazy }

- **Disadvantage of Previous Algorithms**：
    - 大多数旧算法**不能处理更新 (cannot handle update)**，来一个新点就要整体重新聚类。
    - 大多数旧算法**不可扩展 (not scalable)**，要把所有点放在内存里，并计算大量两两距离。
- **BIRCH** = **B**alanced **I**terative **R**educing and **C**lustering using **H**ierarchies，就是为解决这两个问题设计的。

### BIRCH 的优点：增量、可扩展 { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

BIRCH 的两个优点 (Advantages)，正好对应上一页的两个缺点：

- **Incremental（增量）**：新点到来时只更新它所在簇的摘要，不用从头重算。
- **Scalable（可扩展）**：每个簇只存常数大小的摘要（后面的 CF），每个新点的处理时间也是常数。

### 每个簇的三个量：均值、半径、直径 { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

每个簇（含 $n$ 个点 $x_1,\dots,x_n$）有三个量 (Each cluster has the following three terms)：

- **Mean（均值）**：$\mu=\frac{\sum_{i=1}^{n}x_i}{n}$，簇的中心。
- **Radius（半径）**：$R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}}$，成员到均值的平均距离 (Average distance from member objects to the mean)，按均方根计算。
- **Diameter（直径）**：$D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}$，簇内两两之间的平均距离 (Average pairwise distance within a cluster)。双重求和中 $i=j$ 的项为 0，剩下 $n(n-1)$ 个有序点对，所以分母是 $n(n-1)$。

多维时 $(x_i-\mu)^2$、$(x_i-x_j)^2$ 指欧氏距离的平方。R、D 越小，簇越紧凑。BIRCH 用 D 判断一个簇是否太散。

### BIRCH 算法思想（课程简化版） { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

$L$ 存放当前所有的簇 (L is to store a list of clusters)。算法思想 (Idea of the Algorithm)：

1. 开始时 $L$ 为空。
2. 每来一个新点 $x$：
    - 若 $L$ 为空：建一个只含 $x$ 的簇 $C$，放进 $L$。
    - 否则：找离 $x$ 最近的簇 $C$，把 $x$ 插入 $C$。若插入后 $C$ 的直径 D 超过给定阈值（红色箭头所指），就把 $C$ 拆成两个子簇 $C_1$、$C_2$，从 $L$ 删掉 $C$，再把 $C_1$、$C_2$ 放进 $L$。

阈值越大，簇越少、越粗。2026 课堂例子：$C=\lbrace x_1,x_2\rbrace$ 插入很远的 $x_3$ 后直径超过阈值，拆成 $C_1=\lbrace x_1,x_2\rbrace$ 和 $C_2=\lbrace x_3\rbrace$。每插入一个点都要算一次 D，所以算法的效率取决于算 D 的速度。

### 没有高效数据结构时：算 D 要 O(n²) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

如果没有高效的数据结构，D 的计算很慢 (the computation of D is very slow)。"Running time = O(?)" 旁手写的答案是 **N^2**：直接按定义算 D 要对所有点对做双重求和，共 $n^2$ 项，运行时间 $O(n^2)$，而且必须存下簇内所有原始点。

### 聚类特征 CF = ⟨n, LS, SS⟩ { #s19 }

![L04 Slide 19](../assets/slides/L04/s019.jpg){ .slide loading=lazy }

BIRCH 不再为每个簇存 $\mu$、R、D 和全部点，只存一个**聚类特征 (clustering feature, CF)**：

$$
CF=\langle n,\ LS,\ SS\rangle
$$

- $n$：簇内的点数 (no. of points in the cluster)。
- $LS$：$n$ 个点的**线性和 (linear sum)**，$LS=\sum_{i=1}^{n}x_i$。
- $SS$：$n$ 个点的**平方和 (square sum)**，$SS=\sum_{i=1}^{n}x_i^2$。

这三个数的大小与 $n$ 无关，存储从 $O(n)$ 降到 $O(1)$。均值可直接由 CF 得到：$\mu=\frac{LS}{n}$。注意 $SS=\sum x_i^2$，不等于 $LS^2$。

多维（2026 课堂）：LS、SS 都**逐维**计算，如 $(1,2)$、$(3,4)$ → $LS=(4,6)$，$SS=(1^2+3^2,\ 2^2+4^2)=(10,20)$。

### R 和 D 都能由 CF 推出 { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

本页给出结论：R 和 D 都能只用 CF 的三个数 $n$、LS、SS 算出来 (It is easy to verify that R and D can be derived from CF)，不需要原始点。这样 BIRCH 只存 CF，也能随时检查直径是否超过阈值。

### 白板推导：用 n、LS、SS 表示 R 和 D { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

两张白板照片是课堂上的推导，左边推 R，右边推 D：

- **左栏 R**：把 $(x_i-\mu)^2$ 展开成 $x_i^2-2x_i\mu+\mu^2$，逐项求和得 $SS-2\mu\cdot LS+n\mu^2$，再代入 $\mu=\frac{LS}{n}$ 化简，得 $R=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}}$。
- **右栏 D**：把 $(x_i-x_j)^2$ 展开成 $x_i^2-2x_ix_j+x_j^2$，双重求和后三项分别是 $n\cdot SS$、$2\cdot LS\cdot LS$、$n\cdot SS$，得 $D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}$。

两个结果只含 $n$、LS、SS，计算时间是 $O(1)$。

### ✍️ 练习 · 2026 课堂练习（25 Sept）· BIRCH：用 n、LS、SS 表示半径 R 和直径 D { #EX26-25Sept-2 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span>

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
    | ③ | $\sum_{i=1}^{n}4=4n$ | 与求和下标无关的常数加 $n$ 次 = 常数 × $n$ |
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

    第 4 行：$\mu$ 与 $i$ 无关，可以提到求和号外，$\sum_i\mu^2$ 按 ③ 得 $n\mu^2$。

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

    第 4 行：内层对 $j$ 求和时 $x_i$ 是常数，所以 $\sum_j x_i^2=n\,x_i^2$（③），$\sum_j x_j=LS$（②），$\sum_j x_j^2=SS$（①）。第 6 行对外层 $i$ 求和，同理得 $n\cdot SS$、$2\cdot LS\cdot LS$、$n\cdot SS$。两个结果都只含 $n$、LS、SS，所以由 CF 计算 R、D 只要 $O(1)$。

### 为什么高效：新点到来时 O(1) 更新 CF { #s22 }

![L04 Slide 22](../assets/slides/L04/s022.jpg){ .slide loading=lazy }

**Why Efficient?** 新点到来时 CF 可以高效更新 (When a new data point comes, we can update the CF structure efficiently)，"O(?)" 旁手写的答案是 **O(1)**。新点 $x$ 插入簇时：

$$
n\leftarrow n+1,\qquad LS\leftarrow LS+x,\qquad SS\leftarrow SS+x^2
$$

更新只做三次加法，与簇的大小无关。更新后再用 CF 公式在 $O(1)$ 时间内求出 D，与阈值比较。所以 BIRCH 处理每个新点只需常数时间。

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
