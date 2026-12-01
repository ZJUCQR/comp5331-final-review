# L06 · 子空间聚类 (Subspace Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q9(b)](../papers/final-2019.md#q9b) · [2020 Q8(a)(i)](../papers/final-2020.md#q8ai) · [2020 Q8(a)(ii)](../papers/final-2020.md#q8aii) · [2020 Q8(b)](../papers/final-2020.md#q8b) · [2022 Q5](../papers/final-2022.md#q5)

## 引入：从全空间聚类到子空间聚类 { #sec-1-motivation-subspace }

### 传统聚类只看全空间 (Full Space) { #s2 }

![L06 Slide 2](../assets/slides/L06/s002.jpg){ .slide loading=lazy }

**Subspace**：维度的非空子集，$d$ 维共 $2^d-1$ 个，所以要用 Apriori 式剪枝。

### 子空间聚类的例子：簇只和 Computer 有关 { #s3 }
<span id="s4"></span><span id="s5"></span>

![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–5 页原图（逐步展示）"
    ![L06 Slide 3](../assets/slides/L06/s003.jpg){ .slide loading=lazy }
    ![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }
    ![L06 Slide 5](../assets/slides/L06/s005.jpg){ .slide loading=lazy }

History 是与簇**无关的维度**，只给距离加噪声 → 全空间找不到 "Middle Score in Computer" 这个簇。

### 投影到 Computer 维度：有簇 { #s6 }

![L06 Slide 6](../assets/slides/L06/s006.jpg){ .slide loading=lazy }

### 投影到 History 维度：没有簇 { #s7 }

![L06 Slide 7](../assets/slides/L06/s007.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What is subspace clustering? How is it different from traditional clustering?"：

    - *Traditional clustering finds clusters in the **full space**, i.e., using all dimensions.*
    - *Subspace clustering finds clusters that exist in **subspaces**, i.e., in a subset of the dimensions. A cluster may be compact in some dimensions (e.g., Computer) but spread out in the other dimensions (e.g., History), so it cannot be found in the full space.*
    - *Problem: to find all clusters in all subspaces.*

### 维度灾难 (Curse of Dimensionality) { #s9 }

![L06 Slide 9](../assets/slides/L06/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    "Why do we need subspace clustering?"：

    *Curse of dimensionality: when the number of dimensions increases, the distance between any two points becomes nearly the same, so clustering in the full space is not meaningful. Besides, clusters may exist only in some of the dimensions (a subspace), while the other dimensions are irrelevant and spread the points out. Therefore we find clusters in subspaces.*

!!! quote "2026 课上老师补充（30 Sept）"
    板书：Ray (Computer 100, Chinese 70, …)、Peter (95, 5, …)、Mary (40, 71, …)，列多时 dist(Ray, Peter) ≈ 10,000、dist(Ray, Mary) ≈ 10,005，所有距离都大且几乎一样；只看 Computer，Ray 与 Peter 只差 5。

---

## 方法一：基于稠密单元的方法 (Dense Unit-based Method) { #sec-1-dense-unit-method }

### 稠密单元 (Dense Unit) 的定义 { #s11 }

![L06 Slide 11](../assets/slides/L06/s011.jpg){ .slide loading=lazy }

每维切成等长区间，$k$ 维**单元 (unit)** = 各维各取一个区间；$\text{density}(u)=\frac{\#\text{points in }u}{N}\ge T$ 即 dense（**at least**，恰好 $T$ 也算）。

本例（Age 从左到右 A1–A6，Income 从上到下 I1–I4）$N=10$，$T=20\%$ → 需 $\ge 2$ 点：(A4, I1) 2、(A3, I3) 2、(A4, I3) 3，共三个稠密单元。

### 簇 (Cluster) = 最大的连通稠密单元集合 { #s12 }

![L06 Slide 12](../assets/slides/L06/s012.jpg){ .slide loading=lazy }

$T=20\%$ 时 $\{\text{Age},\text{Income}\}$ 有 **2 个簇**：$\{(A3,I3),(A4,I3)\}$（共边相邻）和 $\{(A4,I1)\}$。

!!! tip "考点"
    英文定义要会默写：

    - *A unit is **dense** if the fraction of data points contained in it is at least a threshold $T$.*
    - *A **cluster** is a maximal set of connected dense units in $k$ dimensions.*

### 稠密单元法的两大步骤 { #s13 }

![L06 Slide 13](../assets/slides/L06/s013.jpg){ .slide loading=lazy }

**Step 1: Identify sub-spaces that contain dense units**（Apriori）；**Step 2: Identify clusters in each sub-space that contain dense units**（连通稠密单元）。

### Step 1 的关键性质：向下封闭 { #s14 }

![L06 Slide 14](../assets/slides/L06/s014.jpg){ .slide loading=lazy }

**Property**：*If a set S of points is a cluster in a k-dimensional space, then S is also part of a cluster in any (k−1)-dimensional projections of the space.* 依据：$k$ 维单元的点都落在其投影单元里，count 只增不减 ⇒ $k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影稠密。

!!! warning "易错点"
    **只能往下推**：A3、I1 都稠密，(A3, I1) 却没有点；候选单元一定要数点确认。

### 把点投影到每一维：一维稠密单元 { #s15 }

![L06 Slide 15](../assets/slides/L06/s015.jpg){ .slide loading=lazy }

Age A1–A6：1、0、2、5、1、1 → A3、A4 稠密；Income I1–I4：2、2、6、0 → I1、I2、I3 稠密。I2 一维稠密，但两点分在 (A1, I2)、(A6, I2)，二维不稠密。

### 用 Apriori 思路求解 Step 1 { #s16 }

![L06 Slide 16](../assets/slides/L06/s016.jpg){ .slide loading=lazy }

**项 (item)** = 一个一维单元（某维的某个区间，如 A3）；$k$ 项集 = 从 $k$ 个**不同**维度各取一个区间的 $k$ 维单元（"A3A4" 不合法）；support = density；min_sup = $T$；Apriori 性质 = 向下封闭。

!!! quote "2026 课上老师补充（30 Sept）"
    | L01 Apriori | 稠密单元法（第 14–19 页） | 熵方法（第 47–51 页） |
    |---|---|---|
    | 大小为 $k$ 的项集 | $k$ 维单元 | $k$ 维子空间 |
    | frequent | dense（密度 $\ge T$） | good clustering（$H\le\omega$） |
    | 大小为 $k-1$ 的真子集 | $(k-1)$ 维投影单元 | $(k-1)$ 维投影子空间 |

### 给区间命名：一维稠密单元 L1 { #s17 }

![L06 Slide 17](../assets/slides/L06/s017.jpg){ .slide loading=lazy }

$$
L_1=\{A3,\ A4,\ I1,\ I2,\ I3\}
$$

### Apriori 流程：L1 → C2 → L2 → C3 → L3 { #s18 }
<span id="s19"></span>

![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 18–19 页原图（逐步展示）"
    ![L06 Slide 18](../assets/slides/L06/s018.jpg){ .slide loading=lazy }
    ![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

Candidate Generation = Join + Prune；Dense Unit Generation = Counting；$L_1\to C_2\to L_2\to C_3\to\cdots$，直到 $L_k$ 为空。

!!! example "手算演示：本例数据（T = 20%，N = 10，需 ≥ 2 点）"
    $C_2=\{A3I1,A3I2,A3I3,A4I1,A4I2,A4I3\}$（不同维度两两 join，prune 剪不掉）；counting 0、0、2、2、0、3 → $L_2=\{A3I3,A4I1,A4I3\}$；只有两维，$C_3=\varnothing$。

!!! tip "考点"
    "Find all dense units using the Apriori approach. Show $L_1$, $C_2$, $L_2$, …"：*join dense units from **different** dimensions, then prune candidates having a non-dense $(k-1)$-dimensional projection; counting step: scan the data, count the points in each candidate, keep those with density $\ge T$*；重复直到没有新候选。

### Step 2：在子空间里把稠密单元连成簇 { #s21 }

![L06 Slide 21](../assets/slides/L06/s021.jpg){ .slide loading=lazy }

- **Cluster 1: (A3 or A4) and I3**（A3 = 16–20、A4 = 21–25、I3 = 20k–25k）→ **Age = 16–25 and Income = 20k–25k**。
- **Cluster 2: A4 and I1**（中间 A4I2 不稠密，不连通）→ **Age = 21–25 and Income = 10k–15k**。

---

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q1 · 稠密单元法：找含稠密单元的子空间与簇 { #EX26-30Sept-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q1（30 Sept 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[稠密单元 (Dense Unit) 的定义](#s11)、[簇 (Cluster) = 最大的连通稠密单元集合](#s12)、[Step 1 的关键性质：向下封闭](#s14)、[Apriori 流程：L1 → C2 → L2 → C3 → L3](#s18)、[Step 2：在子空间里把稠密单元连成簇](#s21)

!!! question "题目（原文）"
    **Q1 Density-Based Subspace Clustering**

    Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40.
    Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.

    Consider the density-based subspace clustering. Let the density threshold be 40%.

    (a) Find all subspaces containing the dense units.

    (b) Identify clusters in each subspace containing dense units

??? success "分步解析与答案"
    **点 → 单元**（[1,10]→1，[11,20]→2，[21,30]→3，[31,40]→4；阈值 $10\times 40\%=4$ 点，at least）

    | 编号 | 点 $(X,Y,Z)$ | X 单元 | Y 单元 | Z 单元 |
    |---|---|---|---|---|
    | P1 | (11, 13, 5) | X2 | Y2 | Z1 |
    | P2 | (12, 11, 21) | X2 | Y2 | Z3 |
    | P3 | (11, 17, 27) | X2 | Y2 | Z3 |
    | P4 | (13, 14, 38) | X2 | Y2 | Z4 |
    | P5 | (22, 37, 36) | X3 | Y4 | Z4 |
    | P6 | (24, 31, 27) | X3 | Y4 | Z3 |
    | P7 | (25, 35, 21) | X3 | Y4 | Z3 |
    | P8 | (29, 34, 4) | X3 | Y4 | Z1 |
    | P9 | (35, 5, 4) | X4 | Y1 | Z1 |
    | P10 | (36, 6, 5) | X4 | Y1 | Z1 |

    **考场标准答法（English）**

    *Threshold $=10\times 40\%=4$ points.*

    *Size 1: X1 = 0, X2 = 0.4, X3 = 0.4, X4 = 0.2; Y1 = 0.2, Y2 = 0.4, Y3 = 0, Y4 = 0.4; Z1 = 0.4, Z2 = 0, Z3 = 0.4, Z4 = 0.2. Dense units: (X2), (X3), (Y2), (Y4), (Z1), (Z3). $L_1$ = {[X], [Y], [Z]}.*

    *Size 2 (candidate generation by join/prune, then counting): $C_2$ = {[X,Y], [X,Z], [Y,Z]}. For [X,Y]: (X2,Y2) = 0.4, (X2,Y4) = 0, (X3,Y2) = 0, (X3,Y4) = 0.4, so the dense units are (X2,Y2) and (X3,Y4). For [X,Z]: (X2,Z1) = 0.1, (X2,Z3) = 0.2, (X3,Z1) = 0.1, (X3,Z3) = 0.2, no dense unit. For [Y,Z]: (Y2,Z1) = 0.1, (Y2,Z3) = 0.2, (Y4,Z1) = 0.1, (Y4,Z3) = 0.2, no dense unit. $L_2$ = {[X,Y]}.*

    *Size 3: $C_3=\emptyset$, because [X,Z] and [Y,Z] contain no dense units.*

    *(a) The subspaces containing dense units are {X}, {Y}, {Z} and {X, Y}.*

    *(b) For {X}: X2 and X3 are connected, so cluster 1: X = [11, 30]. For {Y}: cluster 1: Y ∈ [11, 20]; cluster 2: Y ∈ [31, 40]. For {Z}: cluster 1: Z ∈ [1, 10]; cluster 2: Z ∈ [21, 30]. For {X, Y}: cluster 1: {X = [11, 20], Y = [11, 20]}; cluster 2: {X = [21, 30], Y = [31, 40]}.*

    [2020 Final Q8](../papers/final-2020.md#q8) 和 [2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(i) 用同一组 10 个点，只问 {X, Y}、{X, Z}。(b) 要把相邻单元合并、把簇写成区间。

!!! warning "易错点"
    - 边界：11 属 [11, 20]，21 属 [21, 30]（(12, 11, 21) 是 (X2, Y2, Z3)）。
    - (a) 列出**所有大小**的子空间，包括 {X}、{Y}、{Z}。
    - (b) 合并相邻单元：X2、X3 是 **1 个**簇 $X=[11,30]$；(X2, Y2) 与 (X3, Y4) 不相邻，是 **2 个**簇。

### ✍️ 练习 · 2026 HW2 Q1 · 按数据分布划分区间的子空间聚类（函数 Generate） { #HW26-2-Q1 }

<span class="src src-hw26">2026 HW2 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[稠密单元 (Dense Unit) 的定义](#s11)、[簇 (Cluster) = 最大的连通稠密单元集合](#s12)、[Step 1 的关键性质：向下封闭](#s14)、[用 Apriori 思路求解 Step 1](#s16)、[Apriori 流程：L1 → C2 → L2 → C3 → L3](#s18)

!!! question "题目（原文）"
    Q1 [20 Marks]

    We are given $l$ attributes, namely A₁, A₂, …, A_l, and n data points. Suppose that $n = 2^k$ where k is a positive integer $\ge 2$. Given a data point x, we denote the value of attribute A for x to be x.A. Assume that two different data points have different attribute values for each attribute.

    In the density-based subspace clustering, we learnt that each (grid) unit can be represented by p intervals if we consider p attributes only where $p \le l$. "A₂=[1, 10], A₆=[21, 30]" is an example of the representation of a unit if we consider two attributes, A₂ and A₆. The number of attributes involved for this unit is 2. Besides, the length of the interval "A_i=[a, b]" is defined to be b-a where a and b are two real numbers. The volume of a unit is defined to be the product of the lengths of all intervals involved for this unit. Recall that in this density-based subspace clustering, we want to find all subspaces which contain dense units. Formally, given a subspace S in the result, there exists a unit such that the attributes involved for this unit are the attributes involved for S and this unit is dense.

    However, in this density-based subspace clustering, the length of each interval along an attribute is fixed. Motivated by this observation, we want to define some intervals with varying lengths along an attribute according to the data distribution. In this way, we can define a unit based on these intervals.

    According to the data, we can generate a set of intervals according to a function Generate (to be described). According to these intervals, we can define units. Before we describe function Generate, we give some concepts as follows.

    We split a set G of points into two parts according to an attribute A such that there exist four numbers y₁, y₂, y₃, y₄ ∈ A where

    - $y_1 < y_2 < y_3 < y_4$
    - $y_1 = \min_{x\in G} x.A$
    - y₂ is equal to the attribute value of a data point in G
    - y₃ is also equal to the attribute value of a data point in G
    - $y_4 = \max_{x\in G} x.A$
    - the total number of data points in G which attribute values on A are at most y₂ is equal to the total number of data points in G which attribute values on A are at least y₃
    - there are no data points in G which attribute values on A are greater than y₂ and smaller than y₃

    Let Left(G, A) be a set of data points in G which attribute values on A are at most y₂ (described above).
    Let Right(G, A) be a set of data points in G which attribute values on A are at least y₃ (described above).
    Let SplitValue(G, A) be $[(y_2-y_1)+(y_4-y_3)]/2$ (where y₁, y₂, y₃ and y₄ were described above).

    Now, we define a function Generate which takes a set G of data points as an input and outputs a set of intervals.

    ```text
    Function Generate(G)

        if |G| ≤ 4
            X ← ∅
            for each i ∈ [1, l] do
                y1 ← min_{x∈G} x.Ai
                y4 ← max_{x∈G} x.Ai
                interval_i ← [y1, y4]
                X ← X ∪ "Ai = interval_i"
        else
            Ai ← the attribute A which has the greatest value of SplitValue(G, A) (among all attributes)
            G_left ← Left(G, Ai)
            G_right ← Right(G, Ai)
            X_left ← Generate(G_left)
            X_right ← Generate(G_right)
            X ← X_left ∪ X_right
        return X
    ```

    (a) Is it possible that the intervals along a single attribute which are generated by function Generate are overlapping? Why?

    (b) Under this new definition of intervals, we have a new definition of "dense" as follows.
    Suppose that we define that a unit is dense if this unit contains at least 4 data points and there exists an interval of this unit where the length of this interval is smaller than or equal to a support threshold t where t is a non-negative real number and a user parameter. Can we still adopt the Apriori-like algorithm for finding all subsapces containing dense units? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (c) This part is independent of part (b).
    Under this new definition of intervals, we have a new definition of "dense" as follows.
    Suppose that we define that a unit is dense if this unit contains at least 4 data points and the volume of this unit is smaller than or equal to $t^s$ where t is a non-negative real number and a user parameter, and s is the number of attributes involved for this unit. Can we still adopt the Apriori-like algorithm for finding all subsapces containing dense units? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (d) What are the advantages of using this approach for subspace clustering compared with the density-based subspace clustering you learnt in class?

??? success "分步解析与答案"
    **读题**：$\text{SplitValue}=\frac{(y_2-y_1)+(y_4-y_3)}{2}$ 是左右两半**各自宽度的平均**；$\lvert G\rvert>4$ 时选 SplitValue 最大的属性对半切并递归；$n=2^k$，每个叶子正好 4 点，叶子在**每个**属性上取 $[\min,\max]$。(b)(c) 的判据：向下封闭（$k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影稠密）是否成立，一个反例即可否定 Apriori。

    **(a) 官方答案：Yes.** 8 个点分上下两组（各 4 点），先在 $X_2$ 上分开；两组在 $X_1$ 上部分重叠：

    ```text
     X2
      ^
      |   o   o          ┐
      |                  │ r（上组的 X2 区间）
      |   o   o          ┘
      |
      |
      |     o   o        ┐
      |                  │ s（下组的 X2 区间）
      |     o   o        ┘
      +-------------------> X1
          |-p-|            p：上组的 X1 区间
            |-q-|          q：下组的 X1 区间（与 p 部分重叠）
    ```

    **(b) 官方答案：No.** "至少 4 点"向下封闭，但"**存在**一个长度 $\le t$ 的区间"不是：把唯一的短区间投影掉，条件就没了。

    **(c) 官方答案：No.** 体积是边长**乘积**，短边（0.1）拉低乘积；投影掉短边后，长边（1.1 > t）单独超标。

    **(d) 官方答案**：单元形状更灵活；能把很多靠近的点装进同一单元。

    **考场标准答法（English）**

    *(a) Yes. Generate only separates the two halves on the splitting attribute $A_i$. On every other attribute, each leaf group takes its own [min, max] independently, so intervals from different groups along the same attribute can overlap. E.g., in the figure the split is on $X_2$; the generated intervals are $X_1$: p, $X_1$: q, $X_2$: r, $X_2$: s, and p and q overlap.*

    *(b) No. Let U be a dense unit with k dimensions. At least one interval of U has length at most t, and it is possible that U contains exactly one such interval $i_1$, while all other intervals have length larger than t. Let U′ be the (k−1)-dimensional unit consisting of all intervals of U except $i_1$. No interval of U′ has length at most t, so U′ is not dense although U is dense. Thus the Apriori-like property does not hold, and the Apriori-like algorithm cannot be adopted.*

    *(c) No. Let t = 1. The unit "A₁: [1, 1.1], A₂: [2, 3.1]" has volume 0.1 × 1.1 = 0.11 ≤ t² = 1, so it is dense (assume it has at least 4 points). But the unit "A₂: [2, 3.1]" has volume 1.1 > t = 1, so it is not dense. The Apriori property is not satisfied, so the Apriori-like algorithm cannot be adopted.*

    *(d) 1. It can generate units with more flexible shapes compared with the regular shapes in the density-based subspace clustering. 2. It can pack a lot of close data points together in a single unit.*

## 方法二（上）：熵的基础知识 { #sec-1-entropy-basics }

### 熵的引例：八匹马的赛马 { #s24 }

![L06 Slide 24](../assets/slides/L06/s024.jpg){ .slide loading=lazy }

### 方法一：定长 3 比特编码 { #s25 }

![L06 Slide 25](../assets/slides/L06/s025.jpg){ .slide loading=lazy }

### 方法二：变长编码，平均只要 2 比特 { #s26 }

![L06 Slide 26](../assets/slides/L06/s026.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（30 Sept）"
    **英文表述**：*With the variable-length code, the code length of each horse equals $-\log_2 p$. The expected length is $\frac12(1)+\frac14(2)+\frac18(3)+\frac1{16}(4)+4\cdot\frac1{64}(6)=2$ bits, which equals the entropy, compared with 3 bits for the fixed-length code.*

### 熵的含义：越小越"有信息量" { #s27 }

![L06 Slide 27](../assets/slides/L06/s027.jpg){ .slide loading=lazy }

### 均匀分布：熵 = 3 比特 { #s28 }

![L06 Slide 28](../assets/slides/L06/s028.jpg){ .slide loading=lazy }

### 确定分布：熵 = 0；约定 0 log 0 = 0 { #s29 }

![L06 Slide 29](../assets/slides/L06/s029.jpg){ .slide loading=lazy }

### 熵的正式定义 { #s30 }

![L06 Slide 30](../assets/slides/L06/s030.jpg){ .slide loading=lazy }

!!! tip "考点"
    *The entropy of a discrete random variable $X$ with outcome set $A$ and probability mass function $p(x)$ is $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$ (in bits). It measures the uncertainty of $X$; $0\log 0$ is taken as $0$.*

### 熵非负：H(X) ≥ 0 { #s31 }

![L06 Slide 31](../assets/slides/L06/s031.jpg){ .slide loading=lazy }

### 多个变量：联合熵 (Joint Entropy) { #s32 }

![L06 Slide 32](../assets/slides/L06/s032.jpg){ .slide loading=lazy }

$$
H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log p(x_1,\dots,x_n)
$$

子空间中 $X_i$ = 点在第 $i$ 维落在哪个区间：**子空间的熵就是这些维度的联合熵**。

### 联合熵例子：1.5 比特 { #s33 }

![L06 Slide 33](../assets/slides/L06/s033.jpg){ .slide loading=lazy }

$H(X_1,X_2)=0.5+0.5+0+0.5=1.5$ bits。

---

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q2 · 由联合分布表求 H(X) 和 H(Y) { #EX26-2Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q2（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[熵的正式定义](#s30)、[多个变量：联合熵 (Joint Entropy)](#s32)、[联合熵例子：1.5 比特](#s33)

!!! question "题目（原文）"
    **Q2 Entropy**

    | X \ Y | 1 | 2 |
    |---|---|---|
    | 1 | 3/8 | 1/8 |
    | 2 | 1/8 | 3/8 |

    Consider the above table. What are H(X) and H(Y)?

??? success "分步解析与答案"
    **考场标准答法（English）**

    *The marginal distribution of X is $P(X=1)=\frac38+\frac18=\frac12$ and $P(X=2)=\frac18+\frac38=\frac12$. So $H(X)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit. Similarly, $P(Y=1)=P(Y=2)=\frac12$, so $H(Y)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit.*

## 方法二（中）：用熵定义"好的子空间聚类" { #sec-1-good-subspace-clustering }

### 把每一维切成长度为 Δ 的区间，形成网格 { #s35 }
<span id="s36"></span>

![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L06 Slide 35](../assets/slides/L06/s035.jpg){ .slide loading=lazy }
    ![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

### 用单元格密度定义子空间的熵 { #s37 }

![L06 Slide 37](../assets/slides/L06/s037.jpg){ .slide loading=lazy }

$A$：所有单元格；$d(x)$：格子 $x$ 中数据的比例：

$$
H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)
$$

!!! warning "易错点"
    $d(x)$ 课件称 "percentage"，代入时用**小数/分数**（0.25），不能用 25。

### Good clustering 的定义：H ≤ ω { #s38 }

![L06 Slide 38](../assets/slides/L06/s038.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Given a parameter $\omega$, $k$ dimensions $X_1,\dots,X_k$ have **good clustering** if $H(X_1,\dots,X_k)\le\omega$, where $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$, $A$ is the set of all cells of the subspace, and $d(x)$ is the fraction of data in cell $x$.*

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q3 · 三种网格分布的熵 H(Age, Rating) { #EX26-2Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q3（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[把每一维切成长度为 Δ 的区间，形成网格](#s35)、[用单元格密度定义子空间的熵](#s37)、[Good clustering 的定义：H ≤ ω](#s38)

!!! question "题目（原文）"
    **Q3 Density-Based Entropy**

    [Figure: three 4 × 4 grids, each with "Rating" on the vertical axis and "Age" on the horizontal axis, labelled Case (a), Case (b) and Case (c). Each case contains 16 points. The number of points in each cell is transcribed below (rows = Rating from top to bottom, columns = Age from left to right).]

    Case (a):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 1 | 1 | 1 | 1 |
    | row 2 | 1 | 1 | 1 | 1 |
    | row 3 | 1 | 1 | 1 | 1 |
    | row 4 (bottom) | 1 | 1 | 1 | 1 |

    Case (b):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 4 | 0 | 0 | 0 |
    | row 2 | 0 | 0 | 4 | 0 |
    | row 3 | 0 | 0 | 4 | 0 |
    | row 4 (bottom) | 4 | 0 | 0 | 0 |

    Case (c):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 0 | 0 | 0 | 0 |
    | row 2 | 0 | 0 | 0 | 0 |
    | row 3 | 0 | 8 | 0 | 0 |
    | row 4 (bottom) | 0 | 8 | 0 | 0 |

    In each of the above three cases, what is the entropy H(Age, Rating)?

??? success "分步解析与答案"
    **考场标准答法（English）**

    *Case (a): each of the 16 cells has density 1/16, so $H(\text{Age},\text{Rating})=(-\frac1{16}\log\frac1{16})\times 16=4$ bits (no cluster). Case (b): 4 cells each have density 1/4, so $H=(-\frac14\log\frac14)\times 4=2$ bits (less dense cluster). Case (c): 2 cells each have density 1/2, so $H=(-\frac12\log\frac12)\times 2=1$ bit (dense cluster). The smaller the entropy, the better the clustering.*

### 问题：找出所有聚类良好的子空间 { #s39 }

![L06 Slide 39](../assets/slides/L06/s039.jpg){ .slide loading=lazy }

**Problem: find all subspaces with good clustering**，如 entropy **<=** 0.2（$\omega=0.2$），与 density $\ge T$ 方向相反。

---

## 方法二（中）：条件熵与链式法则 { #sec-1-conditional-entropy-chain-rule }

### 条件熵 (Conditional Entropy) 的定义 { #s40 }

![L06 Slide 40](../assets/slides/L06/s040.jpg){ .slide loading=lazy }

$$
H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x),\qquad H(Y\mid X=x)=-\sum_{y\in B}p(y\mid x)\log_2 p(y\mid x)
$$

### 条件熵例子：0.25 比特 { #s41 }

![L06 Slide 41](../assets/slides/L06/s041.jpg){ .slide loading=lazy }

$H(Y\mid X=1)=0$，$H(Y\mid X=2)=1$，$H(Y\mid X)=\frac34\times 0+\frac14\times 1=0.25$ bit。

!!! warning "易错点"
    **先把行归一化**（第 2 行用 $(\frac12,\frac12)$；直接用 $(\frac18,\frac18)$ 得 0.75 是错的），权重是边缘概率 $p(x)$。

### 条件熵的等价公式 { #s42 }

![L06 Slide 42](../assets/slides/L06/s042.jpg){ .slide loading=lazy }

$$
H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
$$

!!! warning "易错点"
    权重是**联合概率** $p(x,y)$，对数里是**条件概率** $p(y\mid x)$；写成 $\log p(x,y)$ 就成了联合熵。

### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明 H(Y|X) = −ΣΣ p(x,y) log p(y|x) { #EX26-2Oct-4 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span> 知识点：[熵的正式定义](#s30)、[条件熵 (Conditional Entropy) 的定义](#s40)、[条件熵的等价公式](#s42)

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    $$

    (given the definition $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$, where A and B are the sets of possible outcomes of X and Y).

??? success "分步解析与答案"
    **考场标准答法（English）**

    *Let A and B be the sets of all possible outcomes of X and Y.*

    $$
    \begin{aligned}
    H(Y\mid X)&=\sum_{x\in A}p(x)H(Y\mid X=x)\\
    &=-\sum_{x\in A}p(x)\sum_{y\in B}p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x)p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    \end{aligned}
    $$

    *The last step uses $p(x,y)=p(x)\,p(y\mid x)$ (definition of conditional probability).*

### 用等价公式再算一次：仍是 0.25 { #s43 }

![L06 Slide 43](../assets/slides/L06/s043.jpg){ .slide loading=lazy }

$H(Y\mid X)=-0\log 0-\frac34\log 1-\frac18\log\frac12-\frac18\log\frac12=0.25$ bit。

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q4 · 条件熵 H(X|Y) 的两种算法 { #EX26-2Oct-3 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q4（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[条件熵 (Conditional Entropy) 的定义](#s40)、[条件熵例子：0.25 比特](#s41)、[条件熵的等价公式](#s42)、[用等价公式再算一次：仍是 0.25](#s43)

!!! question "题目（原文）"
    **Q4 Conditional Entropy**

    | X \ Y | 1 | 2 |
    |---|---|---|
    | 1 | 1/4 | 0 |
    | 2 | 1/4 | 1/2 |

    (a) Calculate the conditional entropy of H(X|Y).

    (b) Calculate H(X|Y) as

    $$
    -\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    where A = {1, 2} and B = {1, 2}.

??? success "分步解析与答案"
    **考场标准答法（English）**

    *(a) $P(Y=1)=\frac14+\frac14=\frac12$, $P(Y=2)=0+\frac12=\frac12$. Given Y = 1, X is (1/2, 1/2), so $H(X\mid Y=1)=1$ bit; given Y = 2, X = 2 with probability 1, so $H(X\mid Y=2)=0$ bit. $H(X\mid Y)=\frac12\times 1+\frac12\times 0=\frac12$ bit.*

    *(b) $P(X=1\mid Y=1)=\frac12$, $P(X=2\mid Y=1)=\frac12$, $P(X=1\mid Y=2)=0$, $P(X=2\mid Y=2)=1$. $H(X\mid Y)=-\frac14\log\frac12-\frac14\log\frac12-0\log 0-\frac12\log 1=\frac12$ bit.*

### ✍️ 练习 · 2026 HW2 Q2(a) · 3×3 联合分布表求条件熵 H(X|Y)（两种方法） { #HW26-2-Q2a }

<span class="src src-hw26">2026 HW2 Q2(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[熵的正式定义](#s30)、[多个变量：联合熵 (Joint Entropy)](#s32)、[条件熵 (Conditional Entropy) 的定义](#s40)、[条件熵的等价公式](#s42)、[用等价公式再算一次：仍是 0.25](#s43)

!!! question "题目（原文）"
    Q2 [20 Marks]

    (a) Consider two random variables X and Y with the following probabilistic table.

    | X \ Y | 1 | 2 | 3 |
    |---|---|---|---|
    | 1 | 0 | 1/8 | 1/8 |
    | 2 | 1/2 | 0 | 1/8 |
    | 3 | 1/8 | 0 | 0 |

    (i) Calculate the conditional entropy of H(X|Y) by using the original definition of the conditional entropy.

    (ii) Calculate H(X|Y) as

    $$
    -\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    where A = {1, 2, 3} and B = {1, 2, 3}.

??? success "分步解析与答案"
    **考场标准答法（English）**

    *(i) $P(Y=1)=\frac58$, $P(Y=2)=\frac18$, $P(Y=3)=\frac14$. $P(X=1\mid Y=1)=0$, $P(X=2\mid Y=1)=0.8$, $P(X=3\mid Y=1)=0.2$; $P(X=1\mid Y=2)=1$; $P(X=1\mid Y=3)=P(X=2\mid Y=3)=0.5$. $H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219$, $H(X\mid Y=2)=0$, $H(X\mid Y=3)=1$. Therefore $H(X\mid Y)=\frac58\times 0.7219+\frac18\times 0+\frac14\times 1=0.7012$.*

    *(ii) $H(X\mid Y)=-\frac12\log 0.8-\frac18\log 0.2-\frac18\log 1-\frac18\log\frac12-\frac18\log\frac12=0.7012$.*

### 链式法则 (Chain Rule) { #s44 }
<span id="s45"></span>

![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 44–45 页原图（逐步展示）"
    ![L06 Slide 44](../assets/slides/L06/s044.jpg){ .slide loading=lazy }
    ![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Chain rule: $H(X,Y)=H(X)+H(Y\mid X)$; more generally $H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$.* 可由两个量求第三个（如 $H(Y\mid X)=H(X,Y)-H(X)$）。

---

### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明链式法则 H(X,Y) = H(X) + H(Y|X) { #EX26-2Oct-5 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span> 知识点：[熵的正式定义](#s30)、[多个变量：联合熵 (Joint Entropy)](#s32)、[条件熵的等价公式](#s42)、[链式法则 (Chain Rule)](#s44)、[性质（引理）：good clustering 向下封闭](#s47)

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(X,Y)=H(X)+H(Y\mid X)
    $$

    （历年 Final 的问法：*Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X. Prove that H(X, Y) = H(X) + H(Y | X).*）

??? success "分步解析与答案"
    **考场标准答法（English）**

    *Let A be the set of all possible outcomes of random variable X. Let B be the set of all possible outcomes of random variable Y.*

    $$
    \begin{aligned}
    H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log[p(x)\,p(y\mid x)]\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=-\sum_{x\in A}p(x)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=H(X)+H(Y\mid X)
    \end{aligned}
    $$

    *(Step 2 uses $p(x,y)=p(x)p(y\mid x)$; step 4 uses $\sum_{y\in B}p(x,y)=p(x)$; the last step uses the definitions of $H(X)$ and $H(Y\mid X)=-\sum_{x}\sum_{y}p(x,y)\log p(y\mid x)$.)*

    **历年 Final 同题**：[2020 Final Q8](../papers/final-2020.md#q8) (b)、[2022 Final Q5](../papers/final-2022.md#q5) (b)。本章**最可能原样再考**的证明。

## 方法二（下）：算法——向下封闭性质与 Apriori { #sec-1-entropy-algorithm }

### 性质（引理）：good clustering 向下封闭 { #s47 }

![L06 Slide 47](../assets/slides/L06/s047.jpg){ .slide loading=lazy }

> **Lemma: If a k-dimensional subspace $X_1,\dots,X_k$ has good clustering, then each of the (k−1)-dimensional projections of this space has also good clustering.**

!!! tip "考点"
    **证明题标准答法（English）：**

    *Proof. Since $X_1,\dots,X_k$ has good clustering, $H(X_1,\dots,X_k)\le\omega$. Consider any $(k-1)$-dimensional projection; without loss of generality, let it be $X_1,\dots,X_{k-1}$. Since conditional entropy is non-negative, $H(X_k\mid X_1,\dots,X_{k-1})\ge 0$. By the chain rule,*

    $$
    H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})=H(X_1,\dots,X_k)\le\omega
    $$

    *Hence $X_1,\dots,X_{k-1}$ also has good clustering.* $\blacksquare$

    两步缺一不可：*conditional entropy is non-negative*（第一个 $\le$）；*chain rule*（等号）。

!!! warning "易错点"
    方向是**高维好 ⇒ 低维好**，反之不成立，候选仍要真的算熵。

### ✍️ 练习 · 历年作业 HW2 Q3 (B03) · 子空间越大，越不容易有好聚类（证明） { #PHW2-Q3 }

<span class="src src-hwpast">历年作业 HW2 Q3 (B03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[用单元格密度定义子空间的熵](#s37)、[Good clustering 的定义：H ≤ ω](#s38)、[链式法则 (Chain Rule)](#s44)、[性质（引理）：good clustering 向下封闭](#s47)

!!! question "题目（原文）"
    Consider the entropy-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2.

    (a) Is the following statement true? If yes, please give a formal proof. If no, please give a counter example.

    "When the size of the subspace is larger, it is less likely or equally likely that the subspace has a good clustering."

??? success "分步解析与答案"
    **官方答案：Yes.**

    **考场标准答法（English）**

    *Yes. Consider a subspace S of size k with s units containing data points, $u_1,\dots,u_s$, where $u_i$ has density $d_i$. Consider a subspace $S'\subset S$ of size $k'<k$ with $s'$ units containing data points, $u_1',\dots,u_{s'}'$, with densities $d_i'$ ($s'\le s$). For each unit $u_i'$ of $S'$, there is a set $X_i$ of units of S such that the data points in $u_i'$ are exactly the data points of all units in $X_i$, so $d_i'=\sum_{u_j\in X_i}d_j$. Hence $d_i'\ge d_j$ and $\log d_i'\ge\log d_j$ for all $u_j\in X_i$. Then*

    $$
    \begin{aligned}
    H(S')&=-\sum_{u_i'}d_i'\log d_i'=-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_i'\\
    &\le-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_j=-\sum_{u_j}d_j\log d_j=H(S)
    \end{aligned}
    $$

    *Since good clustering requires $H\le\omega$ and the entropy of a larger subspace is at least that of its subspaces, a larger subspace is less likely or equally likely to have a good clustering.*

    !!! info "另一种证法（链式法则）"
        把 $S$ 的维度分成 $S'$ 和其余 $R$：$H(S)=H(S')+H(R\mid S')\ge H(S')$（条件熵非负）。

### 用 Apriori 找出所有低熵子空间 { #s48 }

![L06 Slide 48](../assets/slides/L06/s048.jpg){ .slide loading=lazy }

依据引理用 Apriori：**项 = 一个维度**（稠密单元法是一个区间）；$k$ 项集 = $k$ 维子空间；"频繁" = $H\le\omega$；counting = 扫描数据，数候选子空间**每个格子**的点，算熵。

1. $H(X_i)\le\omega$ 的维度得 $L_1$；
2. 逐层 Candidate Generation（Join + Prune）+ Counting 得 $L_k$，直到为空；
3. 输出 $L_1\cup L_2\cup\cdots$（只给**哪些子空间**），再在这些子空间里用 k-means 等找簇。

### 熵方法的 Apriori 例子：先算一维子空间的熵 { #s49 }

![L06 Slide 49](../assets/slides/L06/s049.jpg){ .slide loading=lazy }

$\omega=0.2$：H(Age) = 0.12，H(Income) = 0.08，都 $\le 0.2$ → $L_1=\{\{\text{Age}\},\{\text{Income}\}\}$，下一层候选 $\{\text{Age},\text{Income}\}$。

### 熵方法的 Apriori 流程：候选生成 + 好子空间生成 { #s50 }
<span id="s51"></span>

![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

??? abstract "查看第 50–51 页原图（逐步展示）"
    ![L06 Slide 50](../assets/slides/L06/s050.jpg){ .slide loading=lazy }
    ![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

1. **Join**：$L_{k-1}$ 中前 $k-2$ 维相同的两个子空间合并，如 $\{A,B\}$、$\{A,C\}$ → $\{A,B,C\}$。
2. **Prune**：有一个 $(k-1)$ 维投影不在 $L_{k-1}$ 就删（引理逆否）。
3. **Counting**：扫描数据数每个格子得 $d(x)$，算联合熵，$\le\omega$ 进入 $L_k$。

!!! tip "考点：历年 Final 的标准题型（2019 Final Q9(b)，2020、2022 Final 也有同类题）"
    10 个三维点 $(X,Y,Z)$，每维 [1,40] 切 4 个区间，$\omega=2.0$，"Find all subspaces containing good clusters. Please show your steps."（数字见下方 Ex.4 Q5；小数位按题目，2019 保留 2 位）。

    **English answer template**：*"For size 1, H(X) = …, H(Y) = …, H(Z) = …, all ≤ ω, so L1 = {…}. Candidate generation (join and prune): C2 = {…}. Counting step: H(XY) = … ≤ ω, H(XZ) = … > ω, … Thus L2 = {…}. C3 = ∅. Therefore, the subspaces with good clustering are …"*

### 找到低熵子空间后，再用现有方法找真正的簇 { #s52 }

![L06 Slide 52](../assets/slides/L06/s052.jpg){ .slide loading=lazy }

!!! tip "考点"
    "How can we obtain the clusters after finding the subspaces with good clustering?"

    *Answer: The entropy-based method only identifies the subspaces with good clustering (entropy ≤ ω). After that, we project the data points onto each subspace found and apply an existing clustering algorithm (e.g., k-means) in that subspace to find the real clusters.*

---

!!! quote "2026 课上老师补充（7 Oct）"
    **稠密单元法 vs 熵方法：优缺点对比**

    | | dense unit | entropy |
    |---|---|---|
    | **Adv** | can find clusters (wrt subspaces) directly | efficient if we are only interested in finding subspaces only (without clusters) |
    | **Disadv** | inefficient if we are only interested in finding subspaces only (without clusters) | cannot find clusters (wrt subspaces) directly |

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q5 · 熵方法找出所有好子空间（ω = 2.0） { #EX26-7Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q5（7 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[用单元格密度定义子空间的熵](#s37)、[Good clustering 的定义：H ≤ ω](#s38)、[性质（引理）：good clustering 向下封闭](#s47)、[熵方法的 Apriori 流程：候选生成 + 好子空间生成](#s50)

!!! info "此题与历年 Final 同题"
    与 [Final 2019 Q9(b)](../papers/final-2019.md#q9b) 相同（同样的 10 个点、网格、$\omega=2.0$）；[2020 Final Q8](../papers/final-2020.md#q8)、[2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(ii) 只问 {X, Y}、{X, Z}。数据与 [Ex.4 Q1](#EX26-30Sept-1) 相同，点到单元的映射表可直接用。

??? success "2026 课上老师解答要点（7 Oct）"
    - **Size 1**：X：X1 0、X2 0.4、X3 0.4、X4 0.2；Y：Y1 0.2、Y2 0.4、Y3 0、Y4 0.4；Z：Z1 0.4、Z2 0、Z3 0.4、Z4 0.2。

    $$
    H(X)=H(Y)=H(Z)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0
    $$

    $L_1=\{\{X\},\{Y\},\{Z\}\}$。

    - **Size 2 subspace Generation**：Candidate Generation（Join / Prune Step）得 $C_2=\{\{X,Y\},\{X,Z\},\{Y,Z\}\}$；Good Subspace Generation（Counting Step）：

    | 子空间 | 非空格子的密度 | 熵 | good？ |
    |---|---|---|---|
    | $\{X,Y\}$ | (X2, Y2) 0.4、(X3, Y4) 0.4、(X4, Y1) 0.2 | $1.52$ | ✓ |
    | $\{X,Z\}$ | 0.1 ×4（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)），0.2 ×3（(X2, Z3)、(X3, Z3)、(X4, Z1)） | $-(0.1\log 0.1)\times 4-(0.2\log 0.2)\times 3=2.72$ | ✗ |
    | $\{Y,Z\}$ | 0.1 ×4（(Y2, Z1)、(Y2, Z4)、(Y4, Z1)、(Y4, Z4)），0.2 ×3（(Y1, Z1)、(Y2, Z3)、(Y4, Z3)） | $2.72$ | ✗ |

    $L_2=\{\{X,Y\}\}$。

    - **Size 3 subspace Generation**：Join Step 得 $C_3=\{\ \}$（$L_2$ 只有一个元素，无法连接；$\{X,Y,Z\}$ 的投影 $\{X,Z\}$、$\{Y,Z\}$ 也不在 $L_2$ 中）。

    **答案**：subspaces containing good clusters $=\{\{X\},\{Y\},\{Z\},\{X,Y\}\}$。

!!! warning "易错点"
    - 最终答案列出**所有大小**的好子空间（$L_1\cup L_2$），不是只写 {X, Y}。
    - 沿用老师的步骤名：*Candidate Generation (Join / Prune Step)*、*Good Subspace Generation (Counting Step)*。

## 方法三：基于变换的方法——KL 变换 { #sec-2-kl-transform }

### KL 变换：把数据变换到新的维度 { #s54 }

![L06 Slide 54](../assets/slides/L06/s054.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Q: What is the difference between the KL-transform method and the other two subspace clustering methods?*

    *A: The dense unit-based method and the entropy-based method find subspaces formed by the **original dimensions**. The KL-transform **transforms** the data points from the original dimensions into **other (new) dimensions**, each of which is a linear combination of the original dimensions, and then finds the subspace in the transformed space.*

!!! quote "2026 课上老师补充（7 Oct）"
    点带斜着时原始维度都看不出簇；转轴后投影到垂直点带的 $Y_2$（**最小特征值**）上点挤在一起。

### KL 变换的输入与输出：L 维 → K 维 { #s55 }
<span id="s56"></span>

![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }

??? abstract "查看第 55–56 页原图（逐步展示）"
    ![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }
    ![L06 Slide 56](../assets/slides/L06/s056.jpg){ .slide loading=lazy }

**L-dimensional vectors** → **K-L transform** → **K-dimensional vectors**（$K<L$；例 $L=2\to K=1$）。

### KL 变换的 6 个步骤 { #s57 }

![L06 Slide 57](../assets/slides/L06/s057.jpg){ .slide loading=lazy }

**必须能默写**：

| 步骤 | 课件原文 | 数学写法 |
|---|---|---|
| Step 1 | For each dimension $i$, calculate the mean $e_i$ (expected value). For each L-dimensional data $\{x_1,\dots,x_L\}$, find $\{x_1-e_1,\dots,x_L-e_L\}$ | $e_i=\frac{1}{N}\sum_{n=1}^{N}x_i^{(n)}$ |
| Step 2 | Obtain the covariance matrix $\Sigma$ | $\Sigma=\frac{1}{N}YY^{T}$ |
| Step 3 | Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths | $\det(\Sigma-\lambda I)=0$，$\lVert\boldsymbol{\phi}\rVert=1$ |
| Step 4 | Arrange the eigenvectors in **descending** order of the eigenvalues | $\Phi=[\boldsymbol{\phi}_1\ \cdots\ \boldsymbol{\phi}_L]$，$\lambda_1\ge\cdots\ge\lambda_L$ |
| Step 5 | Transform the given L-dimensional vectors by eigenvector matrix | $\mathbf{y}=\Phi^{T}\mathbf{x}$ |
| Step 6 | For each "transformed" L-dimensional vector, keep only the K values $\{y_1,\dots,y_K\}$ corresponding to the **smallest** K eigenvalues | 保留 $y_{L-K+1},\dots,y_L$ |

$x_i^{(n)}$：第 $n$ 个点的第 $i$ 维；$Y$：$L\times N$，每**列**一个中心化后的点。

!!! warning "易错点"
    Step 4 **降序**，Step 6 保留**最小** $K$ 个特征值的分量，即排序后**最后** $K$ 个；与 PCA（保留最大）相反。

!!! tip "考点"
    KL 手算题先写出 6 步英文原文，再逐步代数字（官方解答也如此）。

---

### ✍️ 练习 · 历年作业 HW2 Q1 (B01) · 网格子空间：维数、阈值与网格划分 { #PHW2-Q1 }

<span class="src src-hwpast">历年作业 HW2 Q1 (B01)</span> <span class="ans ans-official">有官方解答</span> 知识点：[维度灾难 (Curse of Dimensionality)](#s9)、[稠密单元 (Dense Unit) 的定义](#s11)、[Step 1 的关键性质：向下封闭](#s14)、[用 Apriori 思路求解 Step 1](#s16)、[Apriori 流程：L1 → C2 → L2 → C3 → L3](#s18)、[KL 变换：把数据变换到新的维度](#s54)、[KL 变换的 6 个步骤](#s57)

!!! question "题目（原文）"
    Consider the density-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2. For each single dimension, the number of grid units is fixed to a constant c where c is a positive integer greater than 1.

    (a) In class, we learnt that the major idea in the KL-transform is to transform the original coordinate system to a new coordinate system such that we could find clusters in subspaces from the new coordinate system. Suppose that we use the KL-transform to transform all data points from the original coordinate system to a new coordinate system (without using Step 6 of the KL-transform (i.e., choosing a subset of attribute values)). Then, all points are now represented in the new coordinate system. Based on the new coordinate system, we adopt the density-based subspace clustering to find clusters in some subspaces. Is it always true that the total number of grid units involved in all clusters based on the new coordinate system is smaller than that based on the original coordinate system? If yes, please give some justifications without any formal proof. If no, similarly, please give some counter examples for illustration.

    (b) When the size of the subspace is larger, it is less likely that a grid unit with respect to the subspace is dense. Please explain it.

    (c) In order to overcome the weakness described in (b), instead of setting a fixed density threshold for the subspace of any size, we use a smaller density threshold for the subspace of larger size. Specifically, let $T_i$ be the density threshold for the subspace of size i. If i < j, then $T_i > T_j$. Let Condition 1 be "$T_i > T_j$ for any i < j".
    Let Condition 2 be "for any i and j, $T_i = T_j$". We know that if Condition 2 is satisfied, then the original Apriori-like algorithm studied in class can find all subspaces containing dense units.

    (i) Under Condition 1, is it always true that we can still adopt the Apriori-like algorithm? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (ii) Suppose that we modify Condition 1 to the following form. Let Condition 1 be "$T_i = \alpha T_{i+1}$ for each positive integer i" where $\alpha$ is a positive real number at least 1 and is given by users. Assume that we adopt this new form of Condition 1. If we set $\alpha$ to some values, we cannot adopt the Apriori-like algorithm. If we set $\alpha$ to other values, we can adopt the Apriori-like algorithm. What is the greatest possible value of $\alpha$ such that we can adopt the Apriori-like algorithm? Please explain it.

    (d) In order to overcome the weakness described in (b), we use the same number of grid units for any subspace, says N, and thus the density threshold is set to a fixed value T for any subspace. For example, if N = 4, the total number of grid units with respect to a subspace of size 2 is 4 (Figure 1a) and the total number of grid units with respect to a subspace of size 1 is also 4 (Figure 1b). Let n be the total number of dimensions. Suppose we set $N = 2^{n!}$. Same as before, we want to find all subspaces containing dense units under Condition 2. Can we still adopt the Apriori-like algorithm? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    ```text
    Figure 1a (subspace of size 2: 4 grid units)    Figure 1b (subspace of size 1: 4 grid units)
    +-----+-----+
    |     |     |                                   |-----|-----|-----|-----|
    +-----+-----+
    |     |     |
    +-----+-----+
    ```

??? success "分步解析与答案"
    主线：Apriori 依赖向下封闭（$S$ 有稠密单元 ⇒ 每个 $S'\subseteq S$ 有）；(c)(d) 问改阈值/网格后它是否仍成立。官方反例用**点数**代替密度。

    **(a) 官方答案：No.** KL 变换让一根新轴对准方差最小的方向，点在 $y'$ 上全挤进一个单元，反而**多出**稠密单元（反例见下方英文）。

    **(b) 官方答案**：When the size of the subspace is larger, the no. of grid units is larger. The probability that a grid unit contains a sufficient number of points is smaller.（大小为 $k$ 的子空间有 $c^k$ 个单元。）

    **(c)(i) 官方答案：No.** $T_2=4$、$T_1=5$（点数）：投影只保证低维单元点数 $\ge$ 高维，但 Condition 1 让低维阈值更高。

    **(c)(ii) 官方答案：$\alpha=1$.** $\alpha=1$ 即 Condition 2；任何 $\alpha>1$（如 $\frac54$，$T_2=4$、$T_1=5$）都有 (c)(i) 的反例。

    **(d) 官方两种答案都接受**（每个子空间都是 $N$ 个单元，维数越低每维切得越细）：

    - **Option 1：No.** $T=4$、$N=4$：二维右上格 4 点稠密；一维里该范围被切成第 3、4 两段，各 2 点，都不稠密。
    - **Option 2：Yes**（所有维度单元长度相同的前提下）：低维里把两个相邻常规单元合并成"大单元"，则有

    > If a grid in (k+1)-dimension space is dense, then a larger grid (formed from two adjacent regular grids) in any k-subset of (k+1)-dimension is also dense.

    有了这个性质，Apriori 算法仍然适用。

    **考场标准答法（English）**

    *(a) No. Counter example: 4 points lie on a diagonal line in a 2 × 2 grid (2 in the lower-left cell and 2 in the upper-right cell), and the threshold is 4 points. In the original coordinate system, no unit in any subspace contains 4 points, so no grid unit is involved in any cluster. In the new coordinate system, all 4 points have the same y′ value, so we can find one dense grid unit on the 1-dimensional axis y′ with the same threshold. Thus, the total number of grid units involved in all clusters based on the new coordinate system is greater than that based on the original one.*

    *(b) When the size of the subspace is larger, the number of grid units ($c^k$) is larger, so the probability that a grid unit contains a sufficient number of points is smaller.*

    *(c)(i) No. The Apriori-like algorithm is valid only if: whenever there is a dense unit w.r.t. a subspace S, there is a dense unit w.r.t. every subspace S′ ⊆ S. Counter example: $T_2=4$, $T_1=5$ (in counts), so Condition 1 holds. 4 points lie in the upper-right cell of the 2-D grid {x, y}, which is dense. In subspace {x}, the right unit contains these 4 points only, and 4 < 5, so it is not dense. There is a dense unit in {x, y} but not in {x}.*

    *(c)(ii) α = 1. α = 1 corresponds to Condition 2, under which the Apriori-like algorithm works. If α is slightly larger than 1, e.g., α = 5/4 with $T_2=4$ and $T_1=5$, the same example has a dense unit in {x, y} but not in {x}. Hence the greatest α is 1.*

    *(d) No. Counter example with T = 4 and N = 4: 4 points lie in the upper-right cell of the 2-D grid {x, y}, so it is dense; in the 1-D subspace {x} (4 units), these points are split 2 and 2 into two units, so no unit is dense. There is a dense unit in {x, y} but not in {x}. (Alternatively — Yes: in lower dimensions we merge adjacent regular grids into larger grids, so that if a grid in (k+1)-dimension space is dense, a larger grid in any k-subset is also dense, and the Apriori algorithm still applies.)*

!!! warning "易错点"
    (a) 题目**不做 Step 6**，所有新维度都保留；(c)(i) 反例要同时说明 Condition 1 成立（$T_2<T_1$）。

## KL 变换完整算例：四个二维点降到一维 { #sec-2-kl-worked-example }

### 算例总览：四个二维点变成四个一维值 { #s58 }

![L06 Slide 58](../assets/slides/L06/s058.jpg){ .slide loading=lazy }

### Step 1（上）：求每一维的均值 { #s59 }
<span id="s60"></span>

![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }
    ![L06 Slide 60](../assets/slides/L06/s060.jpg){ .slide loading=lazy }

### Step 1（下）：每个点减去均值向量 { #s61 }
<span id="s62"></span>

![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }

??? abstract "查看第 61–62 页原图（逐步展示）"
    ![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }
    ![L06 Slide 62](../assets/slides/L06/s062.jpg){ .slide loading=lazy }

### Step 2：协方差矩阵 Σ { #s63 }
<span id="s64"></span><span id="s65"></span><span id="s66"></span>

![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }

??? abstract "查看第 63–66 页原图（逐步展示）"
    ![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }
    ![L06 Slide 64](../assets/slides/L06/s064.jpg){ .slide loading=lazy }
    ![L06 Slide 65](../assets/slides/L06/s065.jpg){ .slide loading=lazy }
    ![L06 Slide 66](../assets/slides/L06/s066.jpg){ .slide loading=lazy }

$$
\Sigma=\frac{1}{4}YY^{T}=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}
$$

!!! warning "易错点"
    - **按课件除以 $N$**（2026 HW2 官方同），不是 $N-1$；用**中心化后**的差向量。
    - $Y$ 每**列**一个点，用 $YY^{T}$；若点按行排成 $Z$，用 $\frac{1}{N}Z^{T}Z$。

### Step 3（上）：解特征方程求特征值 { #s67 }
<span id="s68"></span>

![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }

??? abstract "查看第 67–68 页原图（逐步展示）"
    ![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }
    ![L06 Slide 68](../assets/slides/L06/s068.jpg){ .slide loading=lazy }

$(5/2-\lambda)^2-(3/2)^2=0\Rightarrow(\lambda-4)(\lambda-1)=0\Rightarrow\lambda=4$ 或 $\lambda=1$。

### Step 3（中）：λ = 4 的单位特征向量 { #s69 }
<span id="s70"></span>

![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }

??? abstract "查看第 69–70 页原图（逐步展示）"
    ![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }
    ![L06 Slide 70](../assets/slides/L06/s070.jpg){ .slide loading=lazy }

$\lambda=4$：$x_1=x_2$，单位化得 $\boldsymbol{\phi}_1=(\sqrt{1/2},\sqrt{1/2})\approx(0.7071,0.7071)$（官方也写 $\frac{\sqrt2}{2}$）。

!!! warning "易错点"
    必须单位化（用 $(1,1)$ 会放大 $\sqrt2$ 倍）；$(-\sqrt{1/2},-\sqrt{1/2})$ 也可但结果符号翻转，按课件让第一个分量取正。

### Step 3（下）：λ = 1 的单位特征向量 { #s71 }
<span id="s72"></span><span id="s73"></span>

![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 71–73 页原图（逐步展示）"
    ![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }
    ![L06 Slide 72](../assets/slides/L06/s072.jpg){ .slide loading=lazy }
    ![L06 Slide 73](../assets/slides/L06/s073.jpg){ .slide loading=lazy }

$\lambda=1$：$x_1=-x_2$，$\boldsymbol{\phi}_2=(\sqrt{1/2},-\sqrt{1/2})\approx(0.7071,-0.7071)$。

### Step 4：按特征值从大到小排列特征向量 { #s74 }
<span id="s75"></span>

![L06 Slide 74](../assets/slides/L06/s074.jpg){ .slide loading=lazy }

??? abstract "查看第 74–75 页原图（逐步展示）"
    ![L06 Slide 74](../assets/slides/L06/s074.jpg){ .slide loading=lazy }
    ![L06 Slide 75](../assets/slides/L06/s075.jpg){ .slide loading=lazy }

**Step 4: Arrange the eigenvectors in descending order of the eigenvalues.**（$\lambda=4$ 第 1 列，$\lambda=1$ 第 2 列）

$$
\Phi=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}
$$

!!! warning "易错点"
    特征向量放在 $\Phi$ 的**列**上，按特征值**降序**；排错则 Step 6 取错分量。

### Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX { #s76 }
<span id="s77"></span><span id="s78"></span>

![L06 Slide 76](../assets/slides/L06/s076.jpg){ .slide loading=lazy }

??? abstract "查看第 76–78 页原图（逐步展示）"
    ![L06 Slide 76](../assets/slides/L06/s076.jpg){ .slide loading=lazy }
    ![L06 Slide 77](../assets/slides/L06/s077.jpg){ .slide loading=lazy }
    ![L06 Slide 78](../assets/slides/L06/s078.jpg){ .slide loading=lazy }

$Y=\Phi^{T}X$：$y_1=\sqrt{1/2}\,(x_1+x_2)$，$y_2=\sqrt{1/2}\,(x_1-x_2)$（本例 $\Phi^{T}=\Phi$ 只是巧合）。

!!! warning "易错点"
    - **一定要转置**：如 2026 HW2 Q2(b) 中 $\Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$，$\Phi^{T}=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$。
    - $X$ 是**原始**数据向量（如 (3,3)），不是中心化后的（课件和官方都如此）。

### Step 5（下）：逐点计算变换结果 { #s79 }
<span id="s80"></span><span id="s81"></span>

![L06 Slide 79](../assets/slides/L06/s079.jpg){ .slide loading=lazy }

??? abstract "查看第 79–81 页原图（逐步展示）"
    ![L06 Slide 79](../assets/slides/L06/s079.jpg){ .slide loading=lazy }
    ![L06 Slide 80](../assets/slides/L06/s080.jpg){ .slide loading=lazy }
    ![L06 Slide 81](../assets/slides/L06/s081.jpg){ .slide loading=lazy }

### Step 6：只保留最小特征值对应的分量 { #s82 }

![L06 Slide 82](../assets/slides/L06/s082.jpg){ .slide loading=lazy }

**特征值 = 沿该特征向量方向的方差**：$y_2$ 方差 $=\frac{0+2+0+2}{4}=1=\lambda_2$，$y_1$ 方差 $=\frac{8+0+8+0}{4}=4=\lambda_1$。保留最小特征值方向，点最挤，形成簇。

!!! tip "考点：KL 变换完整答题模板（照此写，L=2，K=1）"
    ```text
    Step 1: mean vector = ((3+0-1+2)/4, (3+2-1+0)/4) = (1, 1)
            differences from mean: (2,2), (-1,1), (-2,-2), (1,-1)
    Step 2: Y = [ 2 -1 -2  1 ]      Σ = (1/4) Y Y^T = [ 5/2 3/2 ]
                [ 2  1 -2 -1 ]                        [ 3/2 5/2 ]
    Step 3: |Σ - λI| = 0 => (5/2-λ)^2 - (3/2)^2 = 0 => (λ-4)(λ-1) = 0 => λ = 4 or 1
            λ = 4: x1 - x2 = 0 => unit eigenvector ( √(1/2),  √(1/2) )
            λ = 1: x1 + x2 = 0 => unit eigenvector ( √(1/2), -√(1/2) )
    Step 4: Φ = [ √(1/2)  √(1/2) ]
                [ √(1/2) -√(1/2) ]
    Step 5: Y = Φ^T X
            (3,3) -> (4.24, 0)      (0,2) -> (1.41, -1.41)
            (-1,-1) -> (-1.41, 0)   (2,0) -> (1.41, 1.41)
    Step 6: keep the value of the smallest eigenvalue (λ = 1), i.e. the 2nd component:
            (3,3) -> (0)   (0,2) -> (-1.41)   (-1,-1) -> (0)   (2,0) -> (1.41)
    ```

    要求画图时（2026 HW2 Q2(b)）：原坐标系画出所有点，再画两条**过原点**、沿两个单位特征向量的直线，标明保留的最小特征值轴。

---

!!! quote "2026 课上老师补充（7 Oct）"
    $Y_1$ 沿 $x_2=x_1$（λ = 4），$Y_2$ 垂直、指向右下（λ = 1）：

    ```text
    Y1 轴：   ③(-1.41)        ②④(1.41)                ①(4.24)       → 散开
    Y2 轴：             ②(-1.41)   ①③(0)   ④(1.41)                  → 挤在一起（绿圈：簇）
    ```

### ✍️ 练习 · 2026 HW2 Q2(b) · KL 变换（L = 2, K = 1）完整手算与作图 { #HW26-2-Q2b }

<span class="src src-hw26">2026 HW2 Q2(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[KL 变换的 6 个步骤](#s57)、[Step 1（上）：求每一维的均值](#s59)、[Step 2：协方差矩阵 Σ](#s63)、[Step 3（上）：解特征方程求特征值](#s67)、[Step 4：按特征值从大到小排列特征向量](#s74)、[Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX](#s76)、[Step 6：只保留最小特征值对应的分量](#s82)、[一个数据集和它的两个特征向量](#s84)、[子空间聚类（KL 变换）的目标](#s95)

!!! question "题目（原文）"
    (b) Consider the four 2-dimensional data points:

    (2, 2), (4, 4), (1, 5) and (5, 1)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1. Also, shows your results in a diagram indicating all the points in the original coordinate system and the two transformed axes.

??? success "分步解析与答案"
    本题协方差为**负**，两个特征向量方向与课件例子**对调**。

    **Algorithm**（官方先写出）

    1. For each dimension i, calculate the mean $e_i$ (expected value); for each L-dimensional data $\{x_1,x_2,\dots,x_L\}$, find $\{x_1-e_1,x_2-e_2,\dots,x_L-e_L\}$;
    2. Obtain the covariance matrix Σ;
    3. Find the eigenvalues and eigenvectors of Σ, choose the eigenvectors of unit lengths;
    4. Arrange the eigenvectors in descending order of eigenvalues;
    5. Transform the given L-dimensional vectors by eigenvector matrix;
    6. For each "transformed" L-dimensional vector, keep only the K values $\{y_1,y_2,\dots,y_K\}$ corresponding to the smallest K eigenvalues.

    官方 Step 5 在 (1, 5)、(5, 1) 两行误把 $\Phi$ 当 $\Phi^T$ 乘，第一个分量印成 $(2.83, 4.24)$、$(-2.83, 4.24)$；按 $\Phi^T$ 应为 $(-2.83, 4.24)$、$(2.83, 4.24)$。保留的 4.24 不受影响。

    **作图**

    ```text
      x2 ^
       6 |  .   .   .   .   .   .   /      / 与 O、A、M、B 连成的斜线 = e2 轴（λ = 1，保留）
       5 |  .   C   .   .   .   /   .
       4 |  .   .   \   .   B   .   .      \ = C、D 到 e2 轴的垂线（投影方向）
       3 |  .   .   .   M   .   .   .      M = (3, 3)：C、D 在 e2 轴上的共同投影点
       2 |  .   .   A   .   \   .   .
       1 |  .   /   .   .   .   D   .
       0 +--O---+---+---+---+---+---+--> x1
            0   1   2   3   4   5   6
      A = (2, 2)   B = (4, 4)   C = (1, 5)   D = (5, 1)
      e1 轴（λ = 4，舍弃）：过原点 O，沿 (√2/2, −√2/2) 方向指向右下方（第四象限）
    ```

    **考场标准答法（English）**

    ```text
    Step 1: mean vector = ((2+4+1+5)/4, (2+4+5+1)/4) = (3, 3)
            differences from mean: (-1,-1), (1,1), (-2,2), (2,-2)
    Step 2: Y = [ -1  1 -2  2 ]     Σ = (1/4) Y Y^T = (1/4)[ 10 -6 ] = [  5/2 -3/2 ]
                [ -1  1  2 -2 ]                         [ -6 10 ]   [ -3/2  5/2 ]
    Step 3: |Σ - λI| = 0 => (5/2 - λ)^2 - (3/2)^2 = 0 => λ = 4 or λ = 1
            λ = 4: x1 + x2 = 0 => unit eigenvector ( √2/2, -√2/2 )
            λ = 1: x1 - x2 = 0 => unit eigenvector ( √2/2,  √2/2 )
    Step 4: Φ = [  √2/2  √2/2 ]
                [ -√2/2  √2/2 ]
    Step 5: Y = Φ^T X,  Φ^T = [ √2/2 -√2/2 ]
                              [ √2/2  √2/2 ]
            (2,2) -> (0, 2.83)    (4,4) -> (0, 5.66)
            (1,5) -> (-2.83, 4.24)    (5,1) -> (2.83, 4.24)
    Step 6: keep the value corresponding to the smallest eigenvalue (λ = 1):
            (2,2) -> (2.83), (4,4) -> (5.66), (1,5) -> (4.24), (5,1) -> (4.24)
    Diagram: plot the 4 points in the original x1-x2 plane, and draw the two new
             axes through the origin along e1 = (√2/2, -√2/2) and e2 = (√2/2, √2/2);
             the points projected on e2 (the kept axis) are close and form a cluster.
    ```

### ✍️ 练习 · 历年作业 HW2 Q5 (B05) · KL 变换：平移缩放后的数据与重复数据 { #PHW2-Q5 }

<span class="src src-hwpast">历年作业 HW2 Q5 (B05)</span> <span class="ans ans-official">有官方解答</span> 知识点：[KL 变换的 6 个步骤](#s57)、[Step 2：协方差矩阵 Σ](#s63)、[Step 3（上）：解特征方程求特征值](#s67)、[Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX](#s76)、[Step 6：只保留最小特征值对应的分量](#s82)、[子空间聚类（KL 变换）的目标](#s95)

!!! question "题目（原文）"
    (a) Consider a set P containing the following four 2-dimensional data points.

    a:(6, 6), b:(8, 8), c:(5, 9), d:(9, 5)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1.

    Also show all four points and both transformed axes in the original coordinate system.

    (b) Consider a set Q containing the following four 2-dimensional data points.

    e:(5, 5), f:(9, 9), g:(3, 11), h:(11, 3)

    (i) Let p = (x_p, y_p) be a point in P and q = (x_q, y_q) be a point in Q. In fact, we could express x_q in a linear form involving x_p such that x_q = α · x_p + β where α and β are 2 real numbers. Similarly, we could express y_q in the same linear form involving y_p. Please write down the values of α and β.

    (ii) Similar to Part (a), we want to make use of the KL-Transform to find a transformed subspace containing a cluster for the set Q where L = 2 and K = 1. One "straightforward" or "naïve" method is to use the same method in Part (a) to obtain the answer. Is it possible to make use of the result in Part (a) and the result in Part (b)(i) to obtain the answer very quickly? If yes, please explain briefly and give the answer. There is no need to give a formal proof. A brief description it accepted. If no, please give an explanation briefly. In this case, derive the answer by using the method in Part (a).

    (c) Consider Part (a). It is independent of Part (b). In Part (a), we know that there are 4 points.
    Suppose that we have 4 additional points which are identical to the original 4 points. That is, we have the following 4 additional points. Totally, we have 8 data points.

    (6, 6), (8, 8), (5, 9), (9, 5)

    One "straightforward" or "naïve" method is to use the same method in Part (a) to obtain the answer. Is it possible to make use of the result in Part (a) to obtain the answer very quickly? If yes, please explain briefly and give the answer. There is no need to give a formal proof. A brief description it accepted. If no, please give an explanation briefly. In this case, derive the answer by using the method in Part (a).

    (d) The KL-transform technique discussed in class only focuses on finding a single cluster along a "transformed" subspace. In many cases, there are multiple clusters along multiple "transformed" subspaces. In the example shown in Figure 1 containing a single cluster along a "transformed" subspace, the KL-transform technique discussed in class can find the cluster projected on the new axis e₂. However, in the example shown in Figure 2 containing two clusters (one cluster containing all blue points along the new axis e₂ and the other cluster containing all white points along the new axis e₃), the original KL-transform technique discussed in class cannot find these two clusters. Suppose that we know that there are n clusters (along the "transformed" subspaces). Please extend the KL-transform technique so that we can find multiple clusters along multiple "transformed" subspaces. Please write the pseudo-code and explain it.

    [Figure 1: about 14 blue points lie in a narrow band from near the origin up and to the right; red arrow e₁ points along the band and red arrow e₂ points perpendicular to it (down-right); green arrows show the points projected onto e₂, where they land in a small region.]

    [Figure 2: the same blue cluster with e₁ and e₂, plus a second group of white points in the upper middle lying in a band running down and to the right; red arrow e₄ points along that band and e₃ is perpendicular to it (up-right); green arrows show the white points projected onto e₃.]

??? success "分步解析与答案"
    *(a) 作图*（官方）：原坐标系 0–10；(6, 6)、(8, 8) 在过原点的 45° 实线上，标 "$v_{\min}=(1,1)/\sqrt2,\ \lambda_{\min}=1$"（保留的轴）；(5, 9)、(9, 5) 用垂直于它的虚线连接，交于约 (7, 7)；另一条过原点的 −45° 实线标 "$v_{\max}=(1,-1)/\sqrt2,\ \lambda_{\max}=4$"。

    **(d)** 与 2026 HW2 Q2(c) 完全相同（题干、图和官方答案都一样），见 [2026 HW2 Q2(c)](#HW26-2-Q2c)：先在全空间用已有聚类方法（如 DBSCAN）找出 n 个簇，再对每个簇**分别**做 KL 变换。

    **考场标准答法（English）**

    *(a) mean vector = (7, 7); differences: (−1,−1), (1,1), (−2,2), (2,−2); Σ = (1/4)YYᵀ = [[5/2, −3/2], [−3/2, 5/2]]; λ = 4 or 1; λ = 4: unit eigenvector (√2/2, −√2/2); λ = 1: unit eigenvector (√2/2, √2/2); Φ = [[√2/2, √2/2], [−√2/2, √2/2]]; Y = ΦᵀX: (6,6) → (0, 8.49), (8,8) → (0, 11.31), (5,9) → (−2.83, 9.90), (9,5) → (2.83, 9.90). Keeping the value of the smallest eigenvalue: (6,6) is reduced to (8.49), (8,8) to (11.31), (5,9) to (9.90), (9,5) to (9.90).*

    *(b)(i) α = 2, β = −7.*

    *(b)(ii) Yes. Since $x_q=2x_p-7$ and $y_q=2y_p-7$, substituting them into the derivation of Part (a) gives the same matrix Φ (the translation is removed by subtracting the mean, and the scaling only multiplies Σ by 4, which does not change the unit eigenvectors). Then Y = ΦᵀX: (5,5) → (0, 7.07), (9,9) → (0, 12.73), (3,11) → (−5.66, 9.90), (11,3) → (5.66, 9.90). So (5,5) is reduced to (7.07), (9,9) to (12.73), (3,11) to (9.90) and (11,3) to (9.90).*

    *(c) Yes. With the 8 points we obtain the same mean and the same covariance matrix Σ as in Part (a), so the remaining steps are the same: (6,6) (two occurrences) is reduced to (8.49); (8,8) (two occurrences) to (11.31); (5,9) (two occurrences) to (9.90); (9,5) (two occurrences) to (9.90).*

!!! warning "易错点"
    (b)(ii) 中 $\Phi$ 不变，但**最终数值会变**（7.07 而不是 8.49），因为 Step 5 用的是 Q 的原始坐标。

## 为什么保留最小特征值：降维 vs 子空间聚类 { #sec-2-why-smallest-eigenvalue }

### 两个问题：为什么要做 KL 变换？为什么选最小特征值？ { #s83 }

![L06 Slide 83](../assets/slides/L06/s083.jpg){ .slide loading=lazy }

### 一个数据集和它的两个特征向量 { #s84 }
<span id="s85"></span><span id="s86"></span>

![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

??? abstract "查看第 84–86 页原图（逐步展示）"
    ![L06 Slide 84](../assets/slides/L06/s084.jpg){ .slide loading=lazy }
    ![L06 Slide 85](../assets/slides/L06/s085.jpg){ .slide loading=lazy }
    ![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

### 两种情况：投影到 e1 还是投影到 e2 { #s87 }

![L06 Slide 87](../assets/slides/L06/s087.jpg){ .slide loading=lazy }

### 投影到 e1 时，每个点的信息损失 { #s89 }

![L06 Slide 89](../assets/slides/L06/s089.jpg){ .slide loading=lazy }

### 投影到 e1 之后：总信息损失最小 { #s90 }

![L06 Slide 90](../assets/slides/L06/s090.jpg){ .slide loading=lazy }

### 降维的目标 { #s91 }

![L06 Slide 91](../assets/slides/L06/s091.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Objective of dimension reduction: to reduce the number of dimensions while keeping as much information as possible, i.e., to **minimize** the information loss. Therefore, we project the data points onto the eigenvector(s) with the **largest** eigenvalue(s).*

### 投影到 e2 时，每个点的信息损失 { #s93 }

![L06 Slide 93](../assets/slides/L06/s093.jpg){ .slide loading=lazy }

### 投影到 e2 之后：总信息损失最大，但点挤成一团 { #s94 }

![L06 Slide 94](../assets/slides/L06/s094.jpg){ .slide loading=lazy }

### 子空间聚类（KL 变换）的目标 { #s95 }

![L06 Slide 95](../assets/slides/L06/s095.jpg){ .slide loading=lazy }

| | 降维 (PCA) | 子空间聚类 (KL-Transform) |
|---|---|---|
| 另一个目标 | 尽量保留信息 | 找到簇（点靠得近） |
| 信息损失 | **最小化** | **最大化** |
| 保留的特征向量 | **最大**特征值 | **最小**特征值 |
| 本课例子 | 投影到 e1 | 投影到 e2 |
| Step 6 | 保留前 $K$ 个分量 | 保留最后 $K$ 个分量 |

!!! tip "考点：两个“为什么”的标准答法"
    **Q1: Why do we need the KL-transform?**

    *A: A cluster may exist in a subspace that is not parallel to the original axes (e.g., the data points lie along a diagonal line). The dense unit-based and entropy-based methods only consider subspaces formed by the original dimensions, so they cannot find such a cluster. The KL-transform rotates the coordinate system to the eigenvectors of the covariance matrix, so that such a cluster can be found in the transformed space.*

    **Q2: Why do we choose the eigenvectors with the smallest eigenvalues?**

    *A: The eigenvalue of an eigenvector equals the variance of the data points along that eigenvector. If we project the data points onto the eigenvectors with the smallest eigenvalues, the transformed data points are very close to one another (i.e., the information loss is maximized), so they form a cluster in the transformed subspace. This is opposite to dimension reduction, which keeps the eigenvectors with the largest eigenvalues to minimize the information loss.*

!!! warning "易错点"
    课件 "large/small eigenvector" 是笔误，写 "the eigenvector with the smallest eigenvalue"；别与 PCA 搞混而保留最大特征值。

---

### ✍️ 练习 · 2026 HW2 Q2(c) · 把 KL 变换推广到多个簇（伪代码） { #HW26-2-Q2c }

<span class="src src-hw26">2026 HW2 Q2(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[KL 变换：把数据变换到新的维度](#s54)、[KL 变换的 6 个步骤](#s57)、[Step 6：只保留最小特征值对应的分量](#s82)、[投影到 e2 之后：总信息损失最大，但点挤成一团](#s94)、[子空间聚类（KL 变换）的目标](#s95)、[L04 DBSCAN](L04-other-clustering.md#sec-1-dbscan)

!!! question "题目（原文）"
    [Figure 1: original axes with the origin at the lower left. About 13 blue (filled) points lie in a narrow band running from near the origin up and to the right at about 45°. A red arrow e₁ starts at the origin and runs along this band; a red arrow e₂ starts at the origin, perpendicular to e₁, and points down-right. Two short green arrows show the points being projected onto the e₂ axis, where they all land close together.]

    [Figure 2: the same blue cluster with e₁, e₂ and the green arrows. In addition, about 15 white (hollow) points form a second, elongated cluster in the upper right, running from upper-left to lower-right, roughly perpendicular to the blue band. A red arrow e₄ starts at the upper-left end of the white band and points down-right along it; a red arrow e₃ starts at the same point, perpendicular to e₄, and points up-right. Green arrows show the white points being projected onto e₃.]

    (c) The KL-transform technique discussed in class only focuses on finding a single cluster along a "transformed" subspace. In many cases, there are multiple clusters along multiple "transformed" subspaces. In the example shown in Figure 1 containing a single cluster along a "transformed" subspace, the KL-transform technique discussed in class can find the cluster projected on the new axis e₂. However, in the example shown in Figure 2 containing two clusters (one cluster containing all blue points along the new axis e₂ and the other cluster containing all white points along the new axis e₃), the original KL-transform technique discussed in class cannot find these two clusters. Suppose that we know that there are n clusters (along the "transformed" subspaces). Please extend the KL-transform technique so that we can find multiple clusters along multiple "transformed" subspaces. Please write the pseudo-code and explain it.

??? success "分步解析与答案"

    **官方答案（伪代码）**

    ```text
    O ← {};
    According to the full space, we can make use of some existing clustering
        (e.g., DBSCAN) to find n clusters.
    For each cluster found,
        Let X be the set of data points in this cluster;
        Perform a KL-transform method over X;
        Obtain the "transformed" vectors in X;
        Insert these vectors into a new cluster C;
        Insert C into O;
    Return O.
    ```

    **考场标准答法（English）**

    *Explanation: The original KL-transform computes one covariance matrix for all data points, so it finds only one set of transformed axes, which cannot fit clusters lying along different directions. We first use an existing clustering algorithm such as DBSCAN in the full space to separate the data into n clusters. Then, for each cluster, we perform the KL-transform using only the points in that cluster, so each cluster gets its own eigenvectors (e.g., e₂ for the blue cluster and e₃ for the white cluster), and we keep the values corresponding to the smallest eigenvalues, along which the points of this cluster are very close. The n transformed clusters are returned in O.*

## 本章知识点速查 { #summary }

### 一张表看全章 { #summary-overview }

| | 方法一：稠密单元 (Dense Unit-based) | 方法二：熵 (Entropy-based) | 方法三：KL 变换 (Transformation-based) |
|---|---|---|---|
| 子空间由什么构成 | 原始维度的子集 | 原始维度的子集 | **新**维度（原维度的线性组合） |
| "好"的标准 | 单元密度 $\ge T$ | 子空间的熵 $\le\omega$ | 保留**最小**特征值的方向 |
| 关键性质 | $k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影也稠密 | $k$ 维 good ⇒ 每个 $(k-1)$ 维投影也 good | 特征值 = 沿该方向的方差 |
| 怎么得到簇 | Step 2：连通相邻稠密单元 | 在选出的子空间里跑 k-means 等 | 变换后的点在保留维度上靠得近，形成簇 |

### 公式表 { #summary-formulas }

| 名称 | 公式 |
|---|---|
| 子空间（网格）熵 | $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$，$d(x)$ = 格子 $x$ 中点的比例 |
| 条件熵 | $H(Y\mid X)=\sum_{x}p(x)\,H(Y\mid X=x)=-\sum_{x}\sum_{y}p(x,y)\log_2 p(y\mid x)$ |
| 链式法则 | $H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$ |
| KL 变换 | $Y=\Phi^{T}X$，$\Phi$ 的列为按特征值降序排列的单位特征向量 |

### 算法步骤清单 { #summary-algorithms }

- **稠密单元**：各维数点得 $L_1$ → join（不同维度）+ prune → counting（density $\ge T$）→ $L_k$；再把**相邻**稠密单元连成簇，写成区间条件。
- **熵**：$H\le\omega$ 的一维子空间为 $L_1$ → join + prune → counting（数每个格子、算联合熵）→ $L_k$；输出 $L_1\cup L_2\cup\cdots$，再用 k-means 等找簇。
- **KL**：减均值 → $\Sigma=\frac1N YY^T$ → 单位特征向量 → 按特征值**降序**排成 $\Phi$ 的列 → $Y=\Phi^{T}X$（原始 $X$）→ 保留**最小** $K$ 个特征值的分量。

### 课件例子的关键数字 { #summary-numbers }

| 例子 | 结果 |
|---|---|
| 稠密单元（$T=20\%$，10 点） | $L_1=\{A3,A4,I1,I2,I3\}$；簇：(A3 or A4) and I3；A4 and I1 |
| KL 算例 | $\Sigma=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$，$\lambda=4,1$；Step 6 → (0)、(−1.41)、(0)、(1.41) |

### 关键英文定义（考场直接写） { #summary-definitions }

- **Entropy** measures the amount of information; the smaller the entropy, the more informative the data are.

### 常见陷阱 { #summary-traps }

1. density $\ge T$，$H\le\omega$；Apriori 的"项"：稠密单元法是区间（同维不能连接），熵方法是整个维度。
2. KL：除以 $N$；$\Phi$ 的列降序；$Y=\Phi^{T}X$ 作用在原始 $X$ 上；保留**最小**特征值分量。
