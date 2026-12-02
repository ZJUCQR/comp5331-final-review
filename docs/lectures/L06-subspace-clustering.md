# L06 · 子空间聚类 (Subspace Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q9(b)](../papers/final-2019.md#q9b) · [2020 Q8(a)(i)](../papers/final-2020.md#q8ai) · [2020 Q8(a)(ii)](../papers/final-2020.md#q8aii) · [2020 Q8(b)](../papers/final-2020.md#q8b) · [2022 Q5](../papers/final-2022.md#q5)

## 引入：从全空间聚类到子空间聚类 { #sec-1-motivation-subspace }

### 传统聚类只看全空间 (Full Space) { #s2 }

![L06 Slide 2](../assets/slides/L06/s002.jpg){ .slide loading=lazy }

表中每个学生有 Computer 和 History 两科分数，右图以两科分数为坐标画出所有学生，可以看到两个簇：

- **Cluster 1**：Computer 高、History 低的一群（右下）。
- **Cluster 2**：History 高、Computer 低的一群（左上）。

绿框是要解决的问题 **Problem: to find all clusters**。黄框指出这类传统聚类只考虑**全空间 (full space)**，即同时用 Computer 和 History 两个维度算距离。

### 子空间聚类的例子：簇只和 Computer 有关 { #s3 }
<span id="s4"></span><span id="s5"></span>

![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }

换一组数据：Raymond (50, 40)、Louis (60, 45)、Wyman (40, 95)……所有学生的 Computer 分数都在中间一段，History 分数从低到高都有，右图中的点排成一条竖直的长带。

- 第 3 页把这群点圈成 **Cluster 1**，描述为 "Middle Score in Computer and Any Score in History"。
- 第 4 页用红线划掉 "and Any Score in History"：History 取任何值都可以，它是与这个簇**无关的维度**，簇只由 Computer 决定。
- 第 5 页去掉文字框，只留下圈住整条点带的椭圆。

在全空间里这些点沿 History 方向拉得很长，History 给距离加入大量噪声，所以只看全空间找不到这个簇。

??? abstract "查看第 3–5 页原图（逐步展示）"
    ![L06 Slide 3](../assets/slides/L06/s003.jpg){ .slide loading=lazy }
    ![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }
    ![L06 Slide 5](../assets/slides/L06/s005.jpg){ .slide loading=lazy }

### 投影到 Computer 维度：有簇 { #s6 }

![L06 Slide 6](../assets/slides/L06/s006.jpg){ .slide loading=lazy }

把所有点**投影 (project)** 到 Computer 轴上，即只看 Computer 一个维度。点都挤在中间一小段，形成 **Cluster 1 (Middle Score in Computer)**，所以子空间 $\lbrace\text{Computer}\rbrace$ 中有簇。

### 投影到 History 维度：没有簇 { #s7 }

![L06 Slide 7](../assets/slides/L06/s007.jpg){ .slide loading=lazy }

再把所有点投影到 History 轴上，点沿整条 History 轴铺开，**No Cluster! The data points span along history dimension.**

底部绿框给出本章要解决的问题：**Problem: to find all clusters in the subspace (i.e. some of the dimensions)**。**子空间 (subspace)** 就是维度的非空子集，$d$ 维数据共有 $2^d-1$ 个子空间，逐个检查代价太大，后面的方法都用 Apriori 式的逐层搜索来避免。

### 维度灾难 (Curse of Dimensionality) { #s9 }

![L06 Slide 9](../assets/slides/L06/s009.jpg){ .slide loading=lazy }

**Curse of Dimensionality**：**When the number of dimensions increases, the distance between any two points is nearly the same.**（课件称之为 "Surprising results!"）

任意两点的距离都差不多时，分不出谁近谁远，基于距离的全空间聚类就失效。只在相关的几个维度上算距离，远近的差别才会重新出现，所以 **This is the reason why we need to study subspace clustering.**

老师课上的板书例子：Ray (Computer 100, Chinese 70, …)、Peter (95, 5, …)、Mary (40, 71, …)，右边还有很多列。列很多时 dist(Ray, Peter) 和 dist(Ray, Mary) 都很大且几乎一样（示意为 10,000 与 10,005），看不出谁离 Ray 更近。只看 Computer 一列，Ray 与 Peter 只差 5。

---

## 方法一：基于稠密单元的方法 (Dense Unit-based Method) { #sec-1-dense-unit-method }

### 稠密单元 (Dense Unit) 的定义 { #s11 }

![L06 Slide 11](../assets/slides/L06/s011.jpg){ .slide loading=lazy }

**Dense unit: a unit if the fraction of data points contained in it is at least a threshold, T.** 这里的 fraction 就是单元的**密度 (density)**。每个维度切成等长区间，$k$ 维子空间中每维各取一个区间，围成的格子叫一个**单元 (unit)**：

$$
\text{density}(u)=\frac{\text{number of points in }u}{N}\ge T
$$

"at least" 即 $\ge T$，密度恰好等于 $T$ 也算稠密。

图中 Age 从左到右记为 A1–A6，Income 从上到下记为 I1–I4，各格点数如下：

| Income（行）/ Age（列） | A1 | A2 | A3 | A4 | A5 | A6 | 行合计 |
|---|---|---|---|---|---|---|---|
| I1（最上） | 0 | 0 | 0 | **2** | 0 | 0 | 2 |
| I2 | 1 | 0 | 0 | 0 | 0 | 1 | 2 |
| I3 | 0 | 0 | **2** | **3** | 1 | 0 | 6 |
| I4（最下） | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 列合计 | 1 | 0 | 2 | 5 | 1 | 1 | **10** |

$N=10$，$T=20\%$ 即至少 2 个点。满足的只有 (A4, I1) 2 个点、(A3, I3) 2 个点、(A4, I3) 3 个点，就是图中圈出的 "these three units are dense"。

### 簇 (Cluster) = 最大的连通稠密单元集合 { #s12 }

![L06 Slide 12](../assets/slides/L06/s012.jpg){ .slide loading=lazy }

**Cluster: a maximal set of connected dense units in k-dimensions.** connected 指两个稠密单元共用一条边，maximal 指不能再并入别的相连稠密单元。

$T=20\%$ 时子空间 $\lbrace\text{Age},\text{Income}\rbrace$ 有 2 个簇：

- (A3, I3) 和 (A4, I3) 左右相邻，合成一个簇（"these two units form a cluster"）。
- (A4, I1) 不与其他稠密单元相邻，单独成为另一个簇（"This unit forms another cluster"）。它和 (A4, I3) 同列，但中间隔着不稠密的 (A4, I2)，所以不连通。

底部黄框给出稠密单元法要解决的两个问题：

1. **The problem is to find which sub-spaces contain dense units.**
2. **The second problem is to find clusters from each sub-space containing dense units.**

### 稠密单元法的两大步骤 { #s13 }

![L06 Slide 13](../assets/slides/L06/s013.jpg){ .slide loading=lazy }

稠密单元法分两步，正好对应上一页的两个问题：

- **Step 1: Identify sub-spaces that contain dense units.** 找出各个子空间里的稠密单元，含稠密单元的子空间就是答案。第 14–19 页讲这一步，用 Apriori 的思路逐层生成。
- **Step 2: Identify clusters in each sub-spaces that contain dense units.** 在每个这样的子空间里把相连的稠密单元连成簇，第 21 页讲这一步。

### Step 1 的关键性质：向下封闭 { #s14 }

![L06 Slide 14](../assets/slides/L06/s014.jpg){ .slide loading=lazy }

黄框设定 Step 1 的目标：找出所有密度 $\ge 20\%$ 的稠密单元。

**Property: If a set S of points is a cluster in a k-dimensional space, then S is also part of a cluster in any (k−1)-dimensional projections of the space.**

- **$(k-1)$ 维投影**：$k$ 维子空间去掉一个维度得到，共 $k$ 个。例如 $\lbrace\text{Age},\text{Income}\rbrace$ 的投影是 $\lbrace\text{Age}\rbrace$ 和 $\lbrace\text{Income}\rbrace$。
- 理由：$k$ 维单元 $u=I_1\times\cdots\times I_k$ 里的点全部落在投影单元 $u'=I_1\times\cdots\times I_{k-1}$ 里，所以

$$
\frac{\text{count}(u')}{N}\ge\frac{\text{count}(u)}{N}\ge T
$$

即 **$k$ 维单元稠密 ⇒ 它的每个 $(k-1)$ 维投影单元都稠密**。相连的稠密单元投影后仍相连，所以 $S$ 是投影空间中某个簇的 **part of**（那个簇可能还含有别的点）。这条性质就是 Step 1 能用 Apriori 剪枝的依据。

### 把点投影到每一维：一维稠密单元 { #s15 }

![L06 Slide 15](../assets/slides/L06/s015.jpg){ .slide loading=lazy }

把所有点分别投影到 Age 轴（图上方）和 Income 轴（图左侧），在每个一维子空间里数点，$T=20\%$ 即至少 2 个点：

- Age：A1–A6 依次 1、0、2、5、1、1 个点（上表列合计），A3（20%）、A4（50%）稠密，即上方圈出的 "these two units"。
- Income：I1–I4 依次 2、2、6、0 个点（上表行合计），I1（20%）、I2（20%）、I3（60%）稠密，即左侧圈出的 "these three units"。

这与 Property 一致：二维稠密单元 (A4, I1)、(A3, I3)、(A4, I3) 的投影 A3、A4、I1、I3 在一维都稠密。反方向不成立：I2 在一维稠密，但它的 2 个点分别落在 (A1, I2) 和 (A6, I2)，各只有 10%，所以一维都稠密的组合仍要数点确认。

### 用 Apriori 思路求解 Step 1 { #s16 }

![L06 Slide 16](../assets/slides/L06/s016.jpg){ .slide loading=lazy }

Step 1 可以直接套用关联规则的 Apriori 算法：**We can make use of apriori approach to solve the problem.** 对应关系如下：

| Apriori（关联规则） | 稠密单元法 |
|---|---|
| 项 (item) | 一个一维单元，即某个维度上的某个区间，如 A3、I1 |
| $k$ 项集 | $k$ 维单元，从 $k$ 个**不同**维度各取一个区间，如 A3I3 |
| 支持度 | 单元的密度（点数 / $N$） |
| min_sup | 阈值 $T$ |
| 频繁 | 稠密 |
| Apriori 性质 | 第 14 页的 Property（向下封闭） |
| $L_k$ / $C_k$ | $k$ 维稠密单元集合 / $k$ 维候选单元集合 |

因为单元的每个区间必须来自不同维度，同一维度的两个区间（如 A3、A4）不能连接成单元。

### 给区间命名：一维稠密单元 L1 { #s17 }

![L06 Slide 17](../assets/slides/L06/s017.jpg){ .slide loading=lazy }

给区间命名：Age 从左到右 A1–A6，Income 从上到下 I1–I4。由第 15 页的计数：

- **With respect to dimension Age, A3 and A4 are dense units.**
- **With respect to dimension Income, I1, I2 and I3 are dense units.**

这些一维稠密单元构成 Apriori 的第一层：

$$
L_1=\lbrace A3,\ A4,\ I1,\ I2,\ I3\rbrace
$$

### Apriori 流程：L1 → C2 → L2 → C3 → L3 { #s18 }
<span id="s19"></span>

![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

右侧流程图就是 Apriori 的逐层生成：

- **2-dimensional Dense Unit Generation**：$L_1$ 经 **Candidate Generation** 得二维候选集 $C_2$，再经 **Dense Unit Generation** 得二维稠密单元 $L_2$。
- **3-dimensional Dense Unit Generation**：$L_2\to C_3\to L_3$，如此继续，直到 $L_k$ 为空。

第 19 页标出每一步的具体做法：

1. **Candidate Generation** = **Join Step** + **Prune Step**。Join 把 $L_{k-1}$ 中只差一个维度的两个单元合并成 $k$ 维候选单元（$k=2$ 时就是两个不同维度的一维单元配对）。Prune 删去有某个 $(k-1)$ 维投影不在 $L_{k-1}$ 中的候选，依据是第 14 页的 Property。
2. **Dense Unit Generation** = **Counting Step**：扫描数据，数每个候选单元里的点，密度 $\ge T$ 的进入 $L_k$。

本例（$T=20\%$，需 $\ge 2$ 个点）：

- Join：$L_1$ 中来自不同维度的两两配对，得 $C_2=\lbrace A3I1,\ A3I2,\ A3I3,\ A4I1,\ A4I2,\ A4I3\rbrace$。
- Prune：这些候选的一维投影都在 $L_1$ 中，一个也剪不掉。
- Counting：A3I1 0 个、A3I2 0 个、A3I3 2 个、A4I1 2 个、A4I2 0 个、A4I3 3 个点，得 $L_2=\lbrace A3I3,\ A4I1,\ A4I3\rbrace$。
- 数据只有两维，$C_3$ 为空，算法结束。含稠密单元的子空间是 $\lbrace\text{Age}\rbrace$、$\lbrace\text{Income}\rbrace$、$\lbrace\text{Age},\text{Income}\rbrace$。

??? abstract "查看第 18–19 页原图（逐步展示）"
    ![L06 Slide 18](../assets/slides/L06/s018.jpg){ .slide loading=lazy }
    ![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

### Step 2：在子空间里把稠密单元连成簇 { #s21 }

![L06 Slide 21](../assets/slides/L06/s021.jpg){ .slide loading=lazy }

Step 2 在每个含稠密单元的子空间里把相邻的稠密单元连成簇，再把簇写成各维的区间条件。图中 $\lbrace\text{Age},\text{Income}\rbrace$ 子空间有两个簇：

- **Cluster 1: (A3 or A4) and I3**。A3I3 与 A4I3 相邻，合成一个簇。取 A3 = 16–20、A4 = 21–25、I3 = 20k–25k，写成 **Age = 16–25 and Income = 20k–25k**。
- **Cluster 2: A4 and I1**。A4I1 单独成簇，取 A4 = 21–25、I1 = 10k–15k，写成 **Age = 21–25 and Income = 10k–15k**。

---

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q1 · 稠密单元法：找含稠密单元的子空间与簇 { #EX26-30Sept-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q1（30 Sept 课上讲解）</span> <span class="ans ans-official">有官方解答</span>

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
    *Threshold $=10\times 40\%=4$ points. Size 1: X1 = 0, X2 = 0.4, X3 = 0.4, X4 = 0.2, Y1 = 0.2, Y2 = 0.4, Y3 = 0, Y4 = 0.4, Z1 = 0.4, Z2 = 0, Z3 = 0.4, Z4 = 0.2. Dense units: (X2), (X3), (Y2), (Y4), (Z1), (Z3). $L_1$ = {[X], [Y], [Z]}.*

    *Size 2 (candidate generation by join/prune, then counting): $C_2$ = {[X,Y], [X,Z], [Y,Z]}. For [X,Y]: (X2,Y2) = 0.4, (X2,Y4) = 0, (X3,Y2) = 0, (X3,Y4) = 0.4, so the dense units are (X2,Y2) and (X3,Y4). For [X,Z]: (X2,Z1) = 0.1, (X2,Z3) = 0.2, (X3,Z1) = 0.1, (X3,Z3) = 0.2, no dense unit. For [Y,Z]: (Y2,Z1) = 0.1, (Y2,Z3) = 0.2, (Y4,Z1) = 0.1, (Y4,Z3) = 0.2, no dense unit. $L_2$ = {[X,Y]}.*

    *Size 3: $C_3=\emptyset$, because [X,Z] and [Y,Z] contain no dense units.*

    *(a) The subspaces containing dense units are {X}, {Y}, {Z} and {X, Y}.*

    *(b) For {X}: X2 and X3 are connected, so cluster 1: X = [11, 30]. For {Y}: cluster 1: Y ∈ [11, 20], cluster 2: Y ∈ [31, 40]. For {Z}: cluster 1: Z ∈ [1, 10], cluster 2: Z ∈ [21, 30]. For {X, Y}: cluster 1: {X = [11, 20], Y = [11, 20]}, cluster 2: {X = [21, 30], Y = [31, 40]}.*

### ✍️ 练习 · 2026 HW2 Q1 · 按数据分布划分区间的子空间聚类（函数 Generate） { #HW26-2-Q1 }

<span class="src src-hw26">2026 HW2 Q1</span> <span class="ans ans-official">有官方解答</span>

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
    **(a) 官方答案：Yes.** *The intervals generated are X1: p, X1: q, X2: r, X2: s. Note that p and q are overlapping.*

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

    **(b) 官方答案：No.** *Let U be a dense unit with k dimensions. At least one interval of U has length at most t, and it is possible that U contains exactly one such interval $i_1$, while all other intervals have length larger than t. Let U′ be the (k−1)-dimensional unit consisting of all intervals of U except $i_1$. No interval of U′ has length at most t, so U′ is not dense although U is dense. Thus the Apriori-like property does not hold.*

    **(c) 官方答案：No.** *Let t = 1. The unit "A₁: [1, 1.1], A₂: [2, 3.1]" has volume 0.1 × 1.1 = 0.11 ≤ t² = 1, so it is dense (assume it has at least 4 points). But the unit "A₂: [2, 3.1]" has volume 1.1 > t = 1, so it is not dense. The Apriori property is not satisfied.*

    **(d) 官方答案**：*1. It can generate units with more flexible shapes compared with the regular shapes in the density-based subspace clustering. 2. It can pack a lot of close data points together in a single unit.*

## 方法二（上）：熵的基础知识 { #sec-1-entropy-basics }

### 熵的引例：八匹马的赛马 { #s24 }

![L06 Slide 24](../assets/slides/L06/s024.jpg){ .slide loading=lazy }

用赛马例子引出**熵 (entropy)**。8 匹马参赛，获胜概率分别为

$$
\frac{1}{2},\ \frac{1}{4},\ \frac{1}{8},\ \frac{1}{16},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64}
$$

接下来几页要回答：把"哪匹马赢了"告诉别人，平均要用多少比特。这个平均描述长度就是熵。

### 方法一：定长 3 比特编码 { #s25 }

![L06 Slide 25](../assets/slides/L06/s025.jpg){ .slide loading=lazy }

第一种方法：给 8 匹马编号，用 **3 bit string** 表示获胜马的编号（000–111）。不管哪匹马赢都发 3 位，平均长度就是 **3 bits**。

### 方法二：变长编码，平均只要 2 比特 { #s26 }

![L06 Slide 26](../assets/slides/L06/s026.jpg){ .slide loading=lazy }

第二种方法用**变长编码 (variable length coding)**：0, 10, 110, 1110, 111100, 111101, 111110, 111111 依次分给 8 匹马。越可能赢的马码越短，码长 1、2、3、4、6、6、6、6 恰好等于 $-\log_2 p$。

**平均描述长度 (average description length)** 是各马码长按获胜概率加权：

$$
-\frac{1}{2}\log\frac{1}{2}-\frac{1}{4}\log\frac{1}{4}-\frac{1}{8}\log\frac{1}{8}-\frac{1}{16}\log\frac{1}{16}-4\times\frac{1}{64}\log\frac{1}{64}=2\text{ bits}
$$

即 $\frac12(1)+\frac14(2)+\frac18(3)+\frac1{16}(4)+4\cdot\frac1{64}(6)=2$，比定长编码的 3 bits 短。本章 $\log$ 都以 2 为底。

### 熵的含义：越小越"有信息量" { #s27 }

![L06 Slide 27](../assets/slides/L06/s027.jpg){ .slide loading=lazy }

- **The entropy is a way to measure the amount of information.**
- **The smaller the entropy (viewed as the average length of description length in the above example), the more informative we have.**

熵小说明结果的不确定性小、容易预测，在赛马例子中就是平均只需很短的描述。

### 均匀分布：熵 = 3 比特 { #s28 }

![L06 Slide 28](../assets/slides/L06/s028.jpg){ .slide loading=lazy }

若 8 匹马获胜概率都是 $\frac18$（均匀分布）：

$$
H(X)=-\Big(\frac{1}{8}\log\frac{1}{8}\Big)\times 8=3\text{ bits}
$$

与第 26 页偏斜分布的 2 bits 相比，分布越均匀，熵越大。

### 确定分布：熵 = 0 { #s29 }

![L06 Slide 29](../assets/slides/L06/s029.jpg){ .slide loading=lazy }

若第 1 匹马必赢，概率为 $(1,0,0,0,0,0,0,0)$：

$$
H(X)=-1\log 1-7\,(0\log 0)=0\text{ bits}
$$

结果完全确定，熵为 0。$\log 0$ 没有定义，所以 **We use the convention that $0\log 0=0$**，**justified by continuity since $x\log x\to 0$ as $x\to 0$**。因此概率为 0 的项（如空格子）对熵的贡献为 0。

### 熵的正式定义 { #s30 }

![L06 Slide 30](../assets/slides/L06/s030.jpg){ .slide loading=lazy }

熵的正式定义。$A$ 是随机变量 $X$ 的所有可能结果，$p(x)$ 是 $X$ 的**概率质量函数 (probability mass function)**，离散随机变量 $X$ 的熵为

$$
H(X)=-\sum_{x\in A}p(x)\log p(x)
$$

**Unit: bit. If the base of log is 2, the unit for entropy is bit.** 前几页赛马的 2 bits、3 bits、0 bits 都是代入这个公式的结果。

### 熵非负：H(X) ≥ 0 { #s31 }

![L06 Slide 31](../assets/slides/L06/s031.jpg){ .slide loading=lazy }

**H(X) ≥ 0**（课件中 ≥ 符号显示缺失），**because $0\le p(x)\le 1$**：每个 $\log p(x)\le 0$，所以每一项 $-p(x)\log p(x)\ge 0$，求和也 $\ge 0$。只有某个结果概率为 1 时 $H(X)=0$，即第 29 页的情况。

### 多个变量：联合熵 (Joint Entropy) { #s32 }

![L06 Slide 32](../assets/slides/L06/s032.jpg){ .slide loading=lazy }

有多个变量时，用**联合熵 (joint entropy)** 衡量它们共同的不确定性。$X_i$ 是第 $i$ 个随机变量，$A_i$ 是 $X_i$ 的所有可能结果：

$$
H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log p(x_1,\dots,x_n)
$$

即对所有取值组合 $(x_1,\dots,x_n)$ 求和。用到子空间时，$X_i$ 表示点在第 $i$ 维落在哪个区间，一个取值组合就是一个单元，所以**子空间的熵就是这些维度的联合熵**（第 37 页）。

### 联合熵例子：1.5 比特 { #s33 }

![L06 Slide 33](../assets/slides/L06/s033.jpg){ .slide loading=lazy }

两个变量的例子。表中每格是联合概率 $p(x_1,x_2)$，行为 $X_1$，列为 $X_2$：$p(1,1)=\frac14$，$p(1,2)=\frac12$，$p(2,1)=0$，$p(2,2)=\frac14$。对 4 个格子逐一求 $-p\log p$ 再相加：

$$
\begin{aligned}
H(X_1,X_2)&=-\frac{1}{4}\log\frac{1}{4}-\frac{1}{2}\log\frac{1}{2}-0\log 0-\frac{1}{4}\log\frac{1}{4}\\
&=0.5+0.5+0+0.5=1.5\text{ bits}
\end{aligned}
$$

$p(2,1)=0$ 的一项按 $0\log 0=0$ 处理。

---

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q2 · 由联合分布表求 H(X) 和 H(Y) { #EX26-2Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q2（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q2 Entropy**

    | X \ Y | 1 | 2 |
    |---|---|---|
    | 1 | 3/8 | 1/8 |
    | 2 | 1/8 | 3/8 |

    Consider the above table. What are H(X) and H(Y)?

??? success "分步解析与答案"
    *$P(X=1)=\frac38+\frac18=\frac12$, $P(X=2)=\frac18+\frac38=\frac12$, so $H(X)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit. Similarly, $P(Y=1)=P(Y=2)=\frac12$, so $H(Y)=1$ bit.*

## 方法二（中）：用熵定义"好的子空间聚类" { #sec-1-good-subspace-clustering }

### 把每一维切成长度为 Δ 的区间，形成网格 { #s35 }
<span id="s36"></span>

![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

熵方法先把数据离散化：**We divide each dimension into intervals of equal length $\Delta$, so the subspace is partitioned into a grid.** 第 36 页把 Age 和 Income 各切成等长区间，形成网格，每个点落在某个格子 (cell) 里。这样每个维度就成为一个离散随机变量（点落在第几个区间），一个格子就是 $(X_1,X_2)$ 的一个取值。

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L06 Slide 35](../assets/slides/L06/s035.jpg){ .slide loading=lazy }
    ![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

### 用单元格密度定义子空间的熵 { #s37 }

![L06 Slide 37](../assets/slides/L06/s037.jpg){ .slide loading=lazy }

- **Let A be the set of all cells.**
- **$d(x)$ be the density of a cell $x$ in terms of the percentage of data contained in $x$.** 即格子 $x$ 中的点数占总点数的比例，代入公式时用小数或分数（如 0.25）。
- **We can define the entropy to be:**

$$
H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)
$$

其中 $X_1$ 是 Age，$X_2$ 是 Income。这就是第 32 页的联合熵，只是把 $p(x_1,x_2)$ 换成格子密度 $d(x)$。

### Good clustering 的定义：H ≤ ω { #s38 }

![L06 Slide 38](../assets/slides/L06/s038.jpg){ .slide loading=lazy }

绿框给出 **good clustering** 的定义：**Given a parameter $\omega$, k dimensions (or random variables) are said to have good clustering if $H(X_1,X_2,\dots,X_k)\le\omega$.**

点集中在少数格子里时熵低，说明这几个维度上有簇。$\omega$ 是用户给定的阈值。

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q3 · 三种网格分布的熵 H(Age, Rating) { #EX26-2Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q3（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span>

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
    *Case (a): each of the 16 cells has density 1/16, so $H(\text{Age},\text{Rating})=(-\frac1{16}\log\frac1{16})\times 16=4$ bits (no cluster). Case (b): 4 cells each have density 1/4, so $H=(-\frac14\log\frac14)\times 4=2$ bits (less dense cluster). Case (c): 2 cells each have density 1/2, so $H=(-\frac12\log\frac12)\times 2=1$ bit (dense cluster). The smaller the entropy, the better the clustering.*

### 问题：找出所有聚类良好的子空间 { #s39 }

![L06 Slide 39](../assets/slides/L06/s039.jpg){ .slide loading=lazy }

- **Problem: We want to find all subspaces with good clustering.**
- **e.g., we want to find sub-spaces with entropy <= 0.2**，即 $\omega=0.2$。红圈强调比较符号是 **<=**：熵越小越好，与稠密单元法"密度 $\ge T$"的方向相反。

逐个子空间算熵代价太大。第 47 页的引理说明 good clustering 向下封闭，所以可以像稠密单元法一样用 Apriori 剪枝。

---

## 方法二（中）：条件熵与链式法则 { #sec-1-conditional-entropy-chain-rule }

### 条件熵 (Conditional Entropy) 的定义 { #s40 }

![L06 Slide 40](../assets/slides/L06/s040.jpg){ .slide loading=lazy }

**条件熵 (conditional entropy)** $H(Y\mid X)$ 定义为

$$
H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)
$$

- $H(Y\mid X=x)$：已知 $X=x$ 时 $Y$ 的条件分布的熵，$H(Y\mid X=x)=-\sum_{y\in B}p(y\mid x)\log p(y\mid x)$，$B$ 是 $Y$ 的所有可能结果。
- 外层按 $p(x)$ 对这些熵加权平均。

每个 $H(Y\mid X=x)\ge 0$，所以 $H(Y\mid X)\ge 0$，第 47 页引理的证明要用到这一点。

### 条件熵例子：0.25 比特 { #s41 }

![L06 Slide 41](../assets/slides/L06/s041.jpg){ .slide loading=lazy }

表中是联合概率，行为 $X$，列为 $Y$。先求行和得 $p(X=1)=\frac34$、$p(X=2)=\frac14$，再把每行除以行和得条件分布：

- $X=1$ 行 $(0,\frac34)$ 归一化为 $(0,1)$，$Y$ 一定是 2，$H(Y\mid X=1)=0$ bit。
- $X=2$ 行 $(\frac18,\frac18)$ 归一化为 $(\frac12,\frac12)$，$H(Y\mid X=2)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit。

再按 $p(x)$ 加权：

$$
H(Y\mid X)=\frac{3}{4}\times H(Y\mid X=1)+\frac{1}{4}\times H(Y\mid X=2)=\frac34\times 0+\frac14\times 1=0.25\text{ bit}
$$

### 条件熵的等价公式 { #s42 }

![L06 Slide 42](../assets/slides/L06/s042.jpg){ .slide loading=lazy }

条件熵的等价公式（右上角绿框也写着它），$A$、$B$ 分别是 $X$、$Y$ 的所有可能结果：

$$
H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
$$

把定义中的 $H(Y\mid X=x)$ 展开，再用 $p(x)\,p(y\mid x)=p(x,y)$ 合并就得到它。权重是**联合概率** $p(x,y)$，对数里是**条件概率** $p(y\mid x)$。

### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明 H(Y|X) = −ΣΣ p(x,y) log p(y|x) { #EX26-2Oct-4 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    $$

    (given the definition $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$, where A and B are the sets of possible outcomes of X and Y).

??? success "分步解析与答案"
    *Let A and B be the sets of all possible outcomes of X and Y.*

    $$
    \begin{aligned}
    H(Y\mid X)&=\sum_{x\in A}p(x)H(Y\mid X=x)\\
    &=-\sum_{x\in A}p(x)\sum_{y\in B}p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x)p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    \end{aligned}
    $$

    *The last step uses $p(x,y)=p(x)\,p(y\mid x)$.*

### 用等价公式再算一次：仍是 0.25 { #s43 }

![L06 Slide 43](../assets/slides/L06/s043.jpg){ .slide loading=lazy }

用等价公式重算第 41 页的表。先求四个条件概率：$p(Y=1\mid X=1)=0$，$p(Y=2\mid X=1)=1$，$p(Y=1\mid X=2)=\frac12$，$p(Y=2\mid X=2)=\frac12$。再用对应格子的联合概率 $0,\frac34,\frac18,\frac18$ 加权：

$$
H(Y\mid X)=-0\log 0-\frac{3}{4}\log 1-\frac{1}{8}\log\frac{1}{2}-\frac{1}{8}\log\frac{1}{2}=0+0+\frac18+\frac18=0.25\text{ bit}
$$

与按定义算出的结果相同。

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q4 · 条件熵 H(X|Y) 的两种算法 { #EX26-2Oct-3 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q4（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span>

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
    *(a) $P(Y=1)=\frac14+\frac14=\frac12$, $P(Y=2)=0+\frac12=\frac12$. Given Y = 1, X is (1/2, 1/2), so $H(X\mid Y=1)=1$ bit. Given Y = 2, X = 2 with probability 1, so $H(X\mid Y=2)=0$ bit. $H(X\mid Y)=\frac12\times 1+\frac12\times 0=\frac12$ bit.*

    *(b) $P(X=1\mid Y=1)=\frac12$, $P(X=2\mid Y=1)=\frac12$, $P(X=1\mid Y=2)=0$, $P(X=2\mid Y=2)=1$. $H(X\mid Y)=-\frac14\log\frac12-\frac14\log\frac12-0\log 0-\frac12\log 1=\frac12$ bit.*

### ✍️ 练习 · 2026 HW2 Q2(a) · 3×3 联合分布表求条件熵 H(X|Y)（两种方法） { #HW26-2-Q2a }

<span class="src src-hw26">2026 HW2 Q2(a)</span> <span class="ans ans-official">有官方解答</span>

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
    *(i) $P(Y=1)=\frac58$, $P(Y=2)=\frac18$, $P(Y=3)=\frac14$. $P(X=1\mid Y=1)=0$, $P(X=2\mid Y=1)=0.8$, $P(X=3\mid Y=1)=0.2$, $P(X=1\mid Y=2)=1$, $P(X=1\mid Y=3)=P(X=2\mid Y=3)=0.5$. $H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219$, $H(X\mid Y=2)=0$, $H(X\mid Y=3)=1$. Therefore $H(X\mid Y)=\frac58\times 0.7219+\frac18\times 0+\frac14\times 1=0.7012$.*

    *(ii) $H(X\mid Y)=-\frac12\log 0.8-\frac18\log 0.2-\frac18\log 1-\frac18\log\frac12-\frac18\log\frac12=0.7012$.*

### 链式法则 (Chain Rule) { #s44 }
<span id="s45"></span>

![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

**链式法则 (chain rule)**：

$$
H(X,Y)=H(X)+H(Y\mid X)
$$

两个变量的联合熵等于 $X$ 的熵加上已知 $X$ 后 $Y$ 剩下的熵。第 45 页推广到 $k$ 个变量，把 $(X_1,\dots,X_{k-1})$ 看成一个整体套用两变量版：

$$
H(X_1,\dots,X_{k-1},X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})
$$

第 47 页的引理就是用这个 $k$ 变量版证明的。

??? abstract "查看第 44–45 页原图（逐步展示）"
    ![L06 Slide 44](../assets/slides/L06/s044.jpg){ .slide loading=lazy }
    ![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

---

### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明链式法则 H(X,Y) = H(X) + H(Y|X) { #EX26-2Oct-5 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(X,Y)=H(X)+H(Y\mid X)
    $$

    （历年 Final 的问法：*Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X. Prove that H(X, Y) = H(X) + H(Y | X).*）

??? success "分步解析与答案"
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

    *(Step 2 uses $p(x,y)=p(x)\,p(y\mid x)$. Step 4 uses $\sum_{y\in B}p(x,y)=p(x)$.)*

## 方法二（下）：算法——向下封闭性质与 Apriori { #sec-1-entropy-algorithm }

### 性质（引理）：good clustering 向下封闭 { #s47 }

![L06 Slide 47](../assets/slides/L06/s047.jpg){ .slide loading=lazy }

**Lemma: If a k-dimensional subspace $X_1,\dots,X_k$ has good clustering, then each of the (k−1)-dimensional projections of this space has also good clustering.**

课件的证明：已知 $H(X_1,\dots,X_k)\le\omega$，考虑投影 $X_1,\dots,X_{k-1}$：

$$
\begin{aligned}
H(X_1,\dots,X_{k-1})&\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})\\
&=H(X_1,\dots,X_k)\\
&\le\omega
\end{aligned}
$$

- 第一行的 $\le$：条件熵 $\ge 0$。
- 第二行的 $=$：链式法则。
- 第三行的 $\le$：已知条件。

所以 $X_1,\dots,X_{k-1}$ 也有 good clustering。去掉的是其他维度 $X_j$ 时，把 $X_j$ 换到最后一个位置同样可证（联合熵与变量顺序无关）。这条引理在熵方法中的作用与第 14 页的 Property 相同，保证可以用 Apriori 剪枝。

### ✍️ 练习 · 历年作业 HW2 Q3 (B03) · 子空间越大，越不容易有好聚类（证明） { #PHW2-Q3 }

<span class="src src-hwpast">历年作业 HW2 Q3 (B03)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Consider the entropy-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2.

    (a) Is the following statement true? If yes, please give a formal proof. If no, please give a counter example.

    "When the size of the subspace is larger, it is less likely or equally likely that the subspace has a good clustering."

??? success "分步解析与答案"
    **官方答案：Yes.** *Consider a subspace S of size k with s units containing data points, $u_1,\dots,u_s$, where $u_i$ has density $d_i$. Consider a subspace $S'\subset S$ of size $k'<k$ with $s'$ units containing data points, $u_1',\dots,u_{s'}'$, with densities $d_i'$ ($s'\le s$). For each unit $u_i'$ of $S'$, there is a set $X_i$ of units of S such that the data points in $u_i'$ are exactly the data points of all units in $X_i$, so $d_i'=\sum_{u_j\in X_i}d_j$. Hence $d_i'\ge d_j$ and $\log d_i'\ge\log d_j$ for all $u_j\in X_i$. Then*

    $$
    \begin{aligned}
    H(S')&=-\sum_{u_i'}d_i'\log d_i'=-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_i'\\
    &\le-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_j=-\sum_{u_j}d_j\log d_j=H(S)
    \end{aligned}
    $$

### 用 Apriori 找出所有低熵子空间 { #s48 }

![L06 Slide 48](../assets/slides/L06/s048.jpg){ .slide loading=lazy }

黄框设定目标：找出所有熵 $\le 0.2$ 的子空间。**We can make use of apriori approach to solve the problem.** 依据就是上一页的引理。与稠密单元法不同，这里 Apriori 的"项"是**整个维度**：

| Apriori（关联规则） | 熵方法 |
|---|---|
| 项 (item) | 一个维度，如 Age |
| $k$ 项集 | $k$ 维子空间（$k$ 个维度的集合） |
| 频繁：support $\ge$ min_sup | good clustering：$H\le\omega$ |
| $L_k$ / $C_k$ | 所有 good 的 $k$ 维子空间 / $k$ 维候选子空间 |
| 计数 | 扫描数据，数候选子空间每个格子的点，算出该子空间的熵 |

### 熵方法的 Apriori 例子：先算一维子空间的熵 { #s49 }

![L06 Slide 49](../assets/slides/L06/s049.jpg){ .slide loading=lazy }

先算每个一维子空间的熵。图上方和左侧分别是点在 Age 和 Income 上的投影，课件给的示意值是 **H(Age) = 0.12**、**H(Income) = 0.08**，都 $\le 0.2$，所以

$$
L_1=\lbrace\lbrace\text{Age}\rbrace,\lbrace\text{Income}\rbrace\rbrace
$$

下一层的候选就是 $\lbrace\text{Age},\text{Income}\rbrace$。

### 熵方法的 Apriori 流程：候选生成 + 好子空间生成 { #s50 }
<span id="s51"></span>

![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

流程与稠密单元法相同，只是每一层生成的是子空间：

- **Size 2 subspace Generation**：$L_1$ 经 **Candidate Generation** 得 $C_2$，再经 **Good Subspace Generation** 得 $L_2$。
- **Size 3 subspace Generation**：$L_2\to C_3\to L_3$，直到 $L_k$ 为空。

第 51 页标出每一步的做法：

1. **Candidate Generation** = **Join Step** + **Prune Step**。Join 把 $L_{k-1}$ 中前 $k-2$ 个维度相同的两个子空间合并，如 $\lbrace A,B\rbrace$ 与 $\lbrace A,C\rbrace$ 得 $\lbrace A,B,C\rbrace$。Prune 删去有某个 $(k-1)$ 维投影不在 $L_{k-1}$ 中的候选，由引理，投影的熵 $>\omega$ 则整体的熵也 $>\omega$。
2. **Good Subspace Generation** = **Counting Step**：扫描数据，数候选子空间每个格子的点得 $d(x)$，算出联合熵，$H\le\omega$ 的进入 $L_k$。

最后输出 $L_1\cup L_2\cup\cdots$，即所有 good clustering 的子空间。

??? abstract "查看第 50–51 页原图（逐步展示）"
    ![L06 Slide 50](../assets/slides/L06/s050.jpg){ .slide loading=lazy }
    ![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

### 找到低熵子空间后，再用现有方法找真正的簇 { #s52 }

![L06 Slide 52](../assets/slides/L06/s052.jpg){ .slide loading=lazy }

- **After finding the subspaces with entropy <= 0.2,**
- **We can find the real clusters by existing methods (e.g., k-mean) in each of the subspaces found.**

所以熵方法分两阶段：先用熵和 Apriori 选出子空间，再把数据投影到每个选中的子空间，用 k-means 等现有方法找出真正的簇。

!!! quote "2026 课上老师补充（7 Oct）：两种方法对比"
    - Dense unit：Adv *can find clusters (wrt subspaces) directly*，Disadv *inefficient if we are only interested in finding subspaces only (without clusters)*。
    - Entropy：Adv *efficient if we are only interested in finding subspaces only (without clusters)*，Disadv *cannot find clusters (wrt subspaces) directly*。

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q5 · 熵方法找出所有好子空间（ω = 2.0） { #EX26-7Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q5（7 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span>

数据同 [Ex.4 Q1](#EX26-30Sept-1)，$\omega=2.0$。

??? success "2026 课上老师解答要点（7 Oct）"
    - **Size 1**：X：X1 0、X2 0.4、X3 0.4、X4 0.2，Y：Y1 0.2、Y2 0.4、Y3 0、Y4 0.4，Z：Z1 0.4、Z2 0、Z3 0.4、Z4 0.2。

    $$
    H(X)=H(Y)=H(Z)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0
    $$

    $L_1=\{\{X\},\{Y\},\{Z\}\}$。

    - **Size 2 subspace Generation**：Candidate Generation（Join / Prune Step）得 $C_2=\{\{X,Y\},\{X,Z\},\{Y,Z\}\}$。Good Subspace Generation（Counting Step）：

    | 子空间 | 非空格子的密度 | 熵 | good？ |
    |---|---|---|---|
    | $\{X,Y\}$ | (X2, Y2) 0.4、(X3, Y4) 0.4、(X4, Y1) 0.2 | $1.52$ | ✓ |
    | $\{X,Z\}$ | 0.1 ×4（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)），0.2 ×3（(X2, Z3)、(X3, Z3)、(X4, Z1)） | $-(0.1\log 0.1)\times 4-(0.2\log 0.2)\times 3=2.72$ | ✗ |
    | $\{Y,Z\}$ | 0.1 ×4（(Y2, Z1)、(Y2, Z4)、(Y4, Z1)、(Y4, Z4)），0.2 ×3（(Y1, Z1)、(Y2, Z3)、(Y4, Z3)） | $2.72$ | ✗ |

    $L_2=\{\{X,Y\}\}$。

    - **Size 3 subspace Generation**：Join Step 得 $C_3=\{\ \}$（$L_2$ 只有一个元素，无法连接）。

    **答案**：subspaces containing good clusters $=\{\{X\},\{Y\},\{Z\},\{X,Y\}\}$。

## 方法三：基于变换的方法——KL 变换 { #sec-2-kl-transform }

### KL 变换：把数据变换到新的维度 { #s54 }

![L06 Slide 54](../assets/slides/L06/s054.jpg){ .slide loading=lazy }

**KL-Transform** 全称 **Karhunen-Loeve Transform**。

- **The two previous approaches find the sub-space in the original dimensions.** 稠密单元法和熵方法找的子空间都由原始维度组成。
- **KL-Transform "transforms" the data points from the original dimensions into other dimensions.** 新维度是原始维度的线性组合，方向由协方差矩阵的特征向量给出。

### KL 变换的输入与输出：L 维 → K 维 { #s55 }
<span id="s56"></span>

![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }

KL 变换的输入是 **L-dimensional vectors**，输出是 **K-dimensional vectors**，$K<L$。图中例子是 2 维向量变成 1 维向量，即 $L=2$、$K=1$。"K-L" 是两位人名的首字母，与维数 $K$、$L$ 无关。

??? abstract "查看第 55–56 页原图（逐步展示）"
    ![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }
    ![L06 Slide 56](../assets/slides/L06/s056.jpg){ .slide loading=lazy }

### KL 变换的 6 个步骤 { #s57 }

![L06 Slide 57](../assets/slides/L06/s057.jpg){ .slide loading=lazy }

KL 变换的 6 个步骤：

| 步骤 | 课件原文 | 数学写法 |
|---|---|---|
| Step 1 | For each dimension $i$, calculate the mean $e_i$ (expected value). For each L-dimensional data $\lbrace x_1,\dots,x_L\rbrace$, find $\lbrace x_1-e_1,\dots,x_L-e_L\rbrace$ | $e_i=\frac{1}{N}\sum_{n=1}^{N}x_i^{(n)}$ |
| Step 2 | Obtain the covariance matrix $\Sigma$ | $\Sigma=\frac{1}{N}YY^{T}$ |
| Step 3 | Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths | $\det(\Sigma-\lambda I)=0$，$\lVert\boldsymbol{\phi}\rVert=1$ |
| Step 4 | Arrange the eigenvectors in **descending** order of the eigenvalues | $\Phi=[\boldsymbol{\phi}_1\ \cdots\ \boldsymbol{\phi}_L]$，$\lambda_1\ge\cdots\ge\lambda_L$ |
| Step 5 | Transform the given L-dimensional vectors by eigenvector matrix | $\mathbf{y}=\Phi^{T}\mathbf{x}$ |
| Step 6 | For each "transformed" L-dimensional vector, keep only the K values $\lbrace y_1,\dots,y_K\rbrace$ corresponding to the **smallest** K eigenvalues | 保留 $y_{L-K+1},\dots,y_L$ |

- $x_i^{(n)}$ 是第 $n$ 个点的第 $i$ 维，共 $N$ 个点。$Y$ 是 $L\times N$ 矩阵，每**列**是一个减去均值后的点。
- $\Sigma$ 对称，对角线是各维的方差，非对角线是两维之间的协方差。
- Step 4 按特征值**降序**排列，Step 6 保留**最小** $K$ 个特征值对应的分量，也就是排序后的**最后** $K$ 个分量（课件写的 $\lbrace y_1,\dots,y_K\rbrace$ 只表示 K 个值）。

---

### ✍️ 练习 · 历年作业 HW2 Q1 (B01) · 网格子空间：维数、阈值与网格划分 { #PHW2-Q1 }

<span class="src src-hwpast">历年作业 HW2 Q1 (B01)</span> <span class="ans ans-official">有官方解答</span>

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
    **(a) 官方答案：No.** *Counter example: 4 points lie on a diagonal line in a 2 × 2 grid (2 in the lower-left cell and 2 in the upper-right cell), and the threshold is 4 points. In the original coordinate system, no grid unit is involved in any cluster. In the new coordinate system, all 4 points have the same y′ value, so we can find one dense grid unit on the 1-dimensional axis y′ with the same threshold. Thus, the total number of grid units involved in all clusters based on the new coordinate system is greater than that based on the original one.*

    **(b) 官方答案**：When the size of the subspace is larger, the no. of grid units is larger. The probability that a grid unit contains a sufficient number of points is smaller.

    **(c)(i) 官方答案：No.** *The Apriori-like algorithm is valid only if: whenever there is a dense unit w.r.t. a subspace S, there is a dense unit w.r.t. every subspace S′ ⊆ S. Counter example: $T_2=4$, $T_1=5$ (in counts), so Condition 1 holds. 4 points lie in the upper-right cell of the 2-D grid {x, y}, which is dense. In subspace {x}, the right unit contains these 4 points only, and 4 < 5, so it is not dense. There is a dense unit in {x, y} but not in {x}.*

    **(c)(ii) 官方答案：$\alpha=1$.** *α = 1 corresponds to Condition 2, under which the Apriori-like algorithm works. If α is slightly larger than 1, e.g., α = 5/4 with $T_2=4$ and $T_1=5$, the same example has a dense unit in {x, y} but not in {x}.*

    **(d) 官方两种答案都接受**：

    - **Option 1：No.** *Counter example with T = 4 and N = 4: 4 points lie in the upper-right cell of the 2-D grid {x, y}, so it is dense. In the 1-D subspace {x} (4 units), these points are split 2 and 2 into two units, so no unit is dense. There is a dense unit in {x, y} but not in {x}.*
    - **Option 2：Yes**（所有维度单元长度相同的前提下）：低维里把两个相邻常规单元合并成"大单元"，则有

    > If a grid in (k+1)-dimension space is dense, then a larger grid (formed from two adjacent regular grids) in any k-subset of (k+1)-dimension is also dense.

## KL 变换完整算例：四个二维点降到一维 { #sec-2-kl-worked-example }

### 算例总览：四个二维点变成四个一维值 { #s58 }

![L06 Slide 58](../assets/slides/L06/s058.jpg){ .slide loading=lazy }

完整算例：$L=2$、$K=1$，输入 4 个二维点，输出 4 个一维值：

| 输入（2 维） | 输出（1 维） |
|---|---|
| (3, 3) | (0) |
| (0, 2) | (−1.41) |
| (−1, −1) | (0) |
| (2, 0) | (1.41) |

(3, 3)、(−1, −1) 和均值 (1, 1) 都在直线 $x_1=x_2$ 上，(0, 2)、(2, 0) 在与之垂直的直线 $x_1+x_2=2$ 上。输出就是各点在 ↘ 方向上的坐标，(3, 3) 和 (−1, −1) 变成同一个值 0。第 59–82 页逐步算出这个结果。

### Step 1（上）：求每一维的均值 { #s59 }
<span id="s60"></span>

![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }

**Step 1** 前半：对每个维度求均值 $e_i$。图中黄圈圈出各点的第 1 维，红圈圈出第 2 维：

$$
e_1=\frac{3+0+(-1)+2}{4}=\frac44=1,\qquad e_2=\frac{3+2+(-1)+0}{4}=\frac44=1
$$

得 **mean vector = (1, 1)**。

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }
    ![L06 Slide 60](../assets/slides/L06/s060.jpg){ .slide loading=lazy }

### Step 1（下）：每个点减去均值向量 { #s61 }
<span id="s62"></span>

![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }

**Step 1** 后半：每个点减去均值向量，得 **difference from mean vector**：

| 数据 | 原坐标 | 减去均值 | difference from mean vector |
|---|---|---|---|
| data 1 | (3, 3) | (3−1, 3−1) | (2, 2) |
| data 2 | (0, 2) | (0−1, 2−1) | (−1, 1) |
| data 3 | (−1, −1) | (−1−1, −1−1) | (−2, −2) |
| data 4 | (2, 0) | (2−1, 0−1) | (1, −1) |

??? abstract "查看第 61–62 页原图（逐步展示）"
    ![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }
    ![L06 Slide 62](../assets/slides/L06/s062.jpg){ .slide loading=lazy }

### Step 2：协方差矩阵 Σ { #s63 }
<span id="s64"></span><span id="s65"></span><span id="s66"></span>

![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }

**Step 2: Obtain the covariance matrix $\Sigma$.** 把 4 个差向量**按列**排成 $2\times 4$ 矩阵 $Y$，再除以点数 $N=4$：

$$
Y=\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}
$$

$$
\Sigma=\frac{1}{4}YY^{T}=\frac{1}{4}\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}\begin{bmatrix}2&2\\-1&1\\-2&-2\\1&-1\end{bmatrix}=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}
$$

$YY^{T}$ 的对角元是 $4+1+4+1=10$，非对角元是 $4-1+4-1=6$，除以 4 得 $\frac52$ 和 $\frac32$。协方差 $\frac32>0$，说明两维同增同减，点沿 ↗ 方向分布。

??? abstract "查看第 63–66 页原图（逐步展示）"
    ![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }
    ![L06 Slide 64](../assets/slides/L06/s064.jpg){ .slide loading=lazy }
    ![L06 Slide 65](../assets/slides/L06/s065.jpg){ .slide loading=lazy }
    ![L06 Slide 66](../assets/slides/L06/s066.jpg){ .slide loading=lazy }

### Step 3（上）：解特征方程求特征值 { #s67 }
<span id="s68"></span>

![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }

**Step 3: Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths.** 先解特征方程 $\det(\Sigma-\lambda I)=0$ 求特征值：

$$
\begin{vmatrix}5/2-\lambda&3/2\\3/2&5/2-\lambda\end{vmatrix}=0
$$

$$
\begin{aligned}
(5/2-\lambda)^2-(3/2)^2&=0\\
25/4-5\lambda+\lambda^2-9/4&=0\\
4-5\lambda+\lambda^2&=0\\
(\lambda-4)(\lambda-1)&=0
\end{aligned}
$$

所以 $\lambda=4$ 或 $\lambda=1$。

??? abstract "查看第 67–68 页原图（逐步展示）"
    ![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }
    ![L06 Slide 68](../assets/slides/L06/s068.jpg){ .slide loading=lazy }

### Step 3（中）：λ = 4 的单位特征向量 { #s69 }
<span id="s70"></span>

![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }

**When $\lambda=4$**，解 $(\Sigma-4I)\mathbf{x}=\mathbf{0}$：

$$
\begin{bmatrix}5/2-4&3/2\\3/2&5/2-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\quad\Rightarrow\quad
\begin{bmatrix}-3/2&3/2\\3/2&-3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\quad\Rightarrow\quad
\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

得 $x_1-x_2=0$，即 $x_1=x_2$，通解 $(a,a)$，$a\in\mathbb{R}$。**We choose the eigenvector of unit length**，取 $a=\sqrt{1/2}$：

$$
\boldsymbol{\phi}_1=\begin{bmatrix}\sqrt{1/2}\\\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\0.7071\end{bmatrix}
$$

它指向 ↗ 方向。

??? abstract "查看第 69–70 页原图（逐步展示）"
    ![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }
    ![L06 Slide 70](../assets/slides/L06/s070.jpg){ .slide loading=lazy }

### Step 3（下）：λ = 1 的单位特征向量 { #s71 }
<span id="s72"></span><span id="s73"></span>

![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }

**When $\lambda=1$**，同样解 $(\Sigma-I)\mathbf{x}=\mathbf{0}$：

$$
\begin{bmatrix}5/2-1&3/2\\3/2&5/2-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\quad\Rightarrow\quad
\begin{bmatrix}3/2&3/2\\3/2&3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\quad\Rightarrow\quad
\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

得 $x_1+x_2=0$，即 $x_1=-x_2$，通解 $(a,-a)$，单位化取 $a=\sqrt{1/2}$：

$$
\boldsymbol{\phi}_2=\begin{bmatrix}\sqrt{1/2}\\-\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\-0.7071\end{bmatrix}
$$

它指向 ↘ 方向，与 $\boldsymbol{\phi}_1$ 垂直。第 72–73 页把两个单位特征向量并列：$\lambda=4$ 对应 $(\sqrt{1/2},\sqrt{1/2})$，$\lambda=1$ 对应 $(\sqrt{1/2},-\sqrt{1/2})$。

??? abstract "查看第 71–73 页原图（逐步展示）"
    ![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }
    ![L06 Slide 72](../assets/slides/L06/s072.jpg){ .slide loading=lazy }
    ![L06 Slide 73](../assets/slides/L06/s073.jpg){ .slide loading=lazy }

### Step 4：按特征值从大到小排列特征向量 { #s74 }
<span id="s75"></span>

![L06 Slide 74](../assets/slides/L06/s074.jpg){ .slide loading=lazy }

**Step 4: Arrange the eigenvectors in descending order of the eigenvalues.** 黄圈圈出的两个单位特征向量作为 $\Phi$ 的**列**，$\lambda=4$ 的放第 1 列，$\lambda=1$ 的放第 2 列：

$$
\Phi=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}
$$

??? abstract "查看第 74–75 页原图（逐步展示）"
    ![L06 Slide 74](../assets/slides/L06/s074.jpg){ .slide loading=lazy }
    ![L06 Slide 75](../assets/slides/L06/s075.jpg){ .slide loading=lazy }

### Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX { #s76 }
<span id="s77"></span><span id="s78"></span>

![L06 Slide 76](../assets/slides/L06/s076.jpg){ .slide loading=lazy }

**Step 5: Transform the given L-dimensional vectors by eigenvector matrix.**

$$
Y=\Phi^{T}X,\qquad Y=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}X
$$

$\Phi^{T}$ 的每一**行**是一个单位特征向量，所以 $y_i$ 就是 $\mathbf{x}$ 在 $\boldsymbol{\phi}_i$ 方向上的坐标：

$$
y_1=\sqrt{1/2}\,x_1+\sqrt{1/2}\,x_2,\qquad y_2=\sqrt{1/2}\,x_1-\sqrt{1/2}\,x_2
$$

本例 $\Phi$ 对称，$\Phi^{T}=\Phi$，所以写出来的矩阵与 Step 4 相同。$X$ 是**原始**数据点（如 (3, 3)），不是减去均值后的差向量。

??? abstract "查看第 76–78 页原图（逐步展示）"
    ![L06 Slide 76](../assets/slides/L06/s076.jpg){ .slide loading=lazy }
    ![L06 Slide 77](../assets/slides/L06/s077.jpg){ .slide loading=lazy }
    ![L06 Slide 78](../assets/slides/L06/s078.jpg){ .slide loading=lazy }

### Step 5（下）：逐点计算变换结果 { #s79 }
<span id="s80"></span><span id="s81"></span>

![L06 Slide 79](../assets/slides/L06/s079.jpg){ .slide loading=lazy }

把 4 个原始点逐一代入 $Y=\Phi^{T}X$，记 $s=\sqrt{1/2}$：

| $X$ | $y_1=s(x_1+x_2)$ | $y_2=s(x_1-x_2)$ | 结果 |
|---|---|---|---|
| (3, 3) | $6s=3\sqrt{2}\approx 4.24$ | $0$ | (4.24, 0) |
| (0, 2) | $2s=\sqrt{2}\approx 1.41$ | $-2s=-\sqrt{2}\approx -1.41$ | (1.41, −1.41) |
| (−1, −1) | $-2s=-\sqrt{2}\approx -1.41$ | $0$ | (−1.41, 0) |
| (2, 0) | $2s=\sqrt{2}\approx 1.41$ | $2s=\sqrt{2}\approx 1.41$ | (1.41, 1.41) |

第 80–81 页把结果汇总成右侧一列。

??? abstract "查看第 79–81 页原图（逐步展示）"
    ![L06 Slide 79](../assets/slides/L06/s079.jpg){ .slide loading=lazy }
    ![L06 Slide 80](../assets/slides/L06/s080.jpg){ .slide loading=lazy }
    ![L06 Slide 81](../assets/slides/L06/s081.jpg){ .slide loading=lazy }

### Step 6：只保留最小特征值对应的分量 { #s82 }

![L06 Slide 82](../assets/slides/L06/s082.jpg){ .slide loading=lazy }

**Step 6: For each "transformed" L-dimensional vector, keep only the K values $\lbrace y_1,\dots,y_K\rbrace$ corresponding to the smallest k eigenvalues.**

$K=1$，最小特征值 $\lambda=1$ 对应 $\Phi$ 的第 2 列，所以每个点只保留第 2 个分量（图中黄圈）：(3, 3) → **(0)**，(0, 2) → **(−1.41)**，(−1, −1) → **(0)**，(2, 0) → **(1.41)**。

特征值等于数据沿该特征向量方向的方差：

- $y_1$ 的取值 $3\sqrt2,\sqrt2,-\sqrt2,\sqrt2$，均值 $\sqrt2$，方差 $\frac{8+0+8+0}{4}=4=\lambda_1$。
- $y_2$ 的取值 $0,-\sqrt2,0,\sqrt2$，均值 0，方差 $\frac{0+2+0+2}{4}=1=\lambda_2$。

老师课上把两条新轴画出来：$Y_1$ 轴上 ③(−1.41)、②④(1.41)、①(4.24) 散开，$Y_2$ 轴上 ②(−1.41)、①③(0)、④(1.41) 挤在一起，圈成一个簇。保留最小特征值的分量，变换后的点最靠近。

### ✍️ 练习 · 2026 HW2 Q2(b) · KL 变换（L = 2, K = 1）完整手算与作图 { #HW26-2-Q2b }

<span class="src src-hw26">2026 HW2 Q2(b)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    (b) Consider the four 2-dimensional data points:

    (2, 2), (4, 4), (1, 5) and (5, 1)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1. Also, shows your results in a diagram indicating all the points in the original coordinate system and the two transformed axes.

??? success "分步解析与答案"
    **官方解答**

    1. For each dimension i, calculate the mean $e_i$ (expected value). For each L-dimensional data $\{x_1,x_2,\dots,x_L\}$, find $\{x_1-e_1,x_2-e_2,\dots,x_L-e_L\}$.
    2. Obtain the covariance matrix Σ.
    3. Find the eigenvalues and eigenvectors of Σ, choose the eigenvectors of unit lengths.
    4. Arrange the eigenvectors in descending order of eigenvalues.
    5. Transform the given L-dimensional vectors by eigenvector matrix.
    6. For each "transformed" L-dimensional vector, keep only the K values $\{y_1,y_2,\dots,y_K\}$ corresponding to the smallest K eigenvalues.

    官方 Step 5 中 (1, 5)、(5, 1) 的第一个分量印成 2.83、−2.83（误乘 $\Phi$），下面已按 $\Phi^T$ 更正。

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
    Diagram: the 4 points in the original x1-x2 plane and the two new axes
             through the origin along e1 = (√2/2, -√2/2) and e2 = (√2/2, √2/2)
    ```

### ✍️ 练习 · 历年作业 HW2 Q5 (B05) · KL 变换：平移缩放后的数据与重复数据 { #PHW2-Q5 }

<span class="src src-hwpast">历年作业 HW2 Q5 (B05)</span> <span class="ans ans-official">有官方解答</span>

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
    *(a) Mean vector = (7, 7). Differences: (−1,−1), (1,1), (−2,2), (2,−2). Σ = (1/4)YYᵀ = [[5/2, −3/2], [−3/2, 5/2]]. λ = 4 or 1. λ = 4: unit eigenvector (√2/2, −√2/2). λ = 1: unit eigenvector (√2/2, √2/2). Φ = [[√2/2, √2/2], [−√2/2, √2/2]]. Y = ΦᵀX: (6,6) → (0, 8.49), (8,8) → (0, 11.31), (5,9) → (−2.83, 9.90), (9,5) → (2.83, 9.90). Keeping the value of the smallest eigenvalue: (6,6) is reduced to (8.49), (8,8) to (11.31), (5,9) to (9.90), (9,5) to (9.90).*

    *(a) 作图*（官方）：原坐标系 0–10。(6, 6)、(8, 8) 在过原点的 45° 实线上，标 "$v_{\min}=(1,1)/\sqrt2,\ \lambda_{\min}=1$"。(5, 9)、(9, 5) 用垂直于它的虚线连接，交于约 (7, 7)。另一条过原点的 −45° 实线标 "$v_{\max}=(1,-1)/\sqrt2,\ \lambda_{\max}=4$"。

    *(b)(i) α = 2, β = −7.*

    *(b)(ii) Yes. Since $x_q=2x_p-7$ and $y_q=2y_p-7$, substituting them into the derivation of Part (a) gives the same matrix Φ. Then Y = ΦᵀX: (5,5) → (0, 7.07), (9,9) → (0, 12.73), (3,11) → (−5.66, 9.90), (11,3) → (5.66, 9.90). So (5,5) is reduced to (7.07), (9,9) to (12.73), (3,11) to (9.90) and (11,3) to (9.90).*

    *(c) Yes. With the 8 points we obtain the same mean and the same covariance matrix Σ as in Part (a), so the remaining steps are the same: (6,6) (two occurrences) is reduced to (8.49), (8,8) (two occurrences) to (11.31), (5,9) (two occurrences) to (9.90), (9,5) (two occurrences) to (9.90).*

    *(d)* 答案同 [2026 HW2 Q2(c)](#HW26-2-Q2c)。

## 为什么保留最小特征值：降维 vs 子空间聚类 { #sec-2-why-smallest-eigenvalue }

### 两个问题：为什么要做 KL 变换？为什么选最小特征值？ { #s83 }

![L06 Slide 83](../assets/slides/L06/s083.jpg){ .slide loading=lazy }

本节回答两个问题：

- **Why do we need to do this KL-transform?** 老师课上补充：点沿一条斜线分布时，任何原始维度上都看不出簇。把坐标轴旋转到特征向量方向后，投影到与点带垂直的新轴上，点就挤在一起。
- **Why do we choose the eigenvectors with the smallest eigenvalues?** 第 84–95 页用一个数据集，比较投影到大特征值方向和小特征值方向来回答。

### 一个数据集和它的两个特征向量 { #s84 }
<span id="s85"></span><span id="s86"></span>

![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

第 84 页给出一组沿斜线分布的二维点。第 85–86 页根据数据求出两个特征向量（红色箭头）：

- **e1** 沿着点带方向，是 **Eigenvector with a large eigenvalue**。
- **e2** 垂直于点带，是 **Eigenvector with a small eigenvalue**。

课件注明这两点可以证明（"The proof is not shown here."）。数据沿 e1 方向散得很开，沿 e2 方向很窄，与"特征值 = 沿该方向的方差"一致。

??? abstract "查看第 84–86 页原图（逐步展示）"
    ![L06 Slide 84](../assets/slides/L06/s084.jpg){ .slide loading=lazy }
    ![L06 Slide 85](../assets/slides/L06/s085.jpg){ .slide loading=lazy }
    ![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

### 两种情况：投影到 e1 还是投影到 e2 { #s87 }

![L06 Slide 87](../assets/slides/L06/s087.jpg){ .slide loading=lazy }

分两种情况讨论：

- **Case 1**：把点投影到 **e1** 上，**It corresponds to dimension reduction.**
- **Case 2**：把点投影到 **e2** 上，**It corresponds to subspace clustering.**

### 投影到 e1 时，每个点的信息损失 { #s89 }

![L06 Slide 89](../assets/slides/L06/s089.jpg){ .slide loading=lazy }

**Suppose all data points are projected on vector e1.** 每个点沿垂直于 e1 的方向落到 e1 上，点到投影点的距离（图中绿色小箭头）就是这个点的**信息损失 (information loss)**。点都贴近 e1，每个点的信息损失都很小。

### 投影到 e1 之后：总信息损失最小 { #s90 }

![L06 Slide 90](../assets/slides/L06/s090.jpg){ .slide loading=lazy }

投影后所有点都落在 e1 上，排成一条线，彼此仍然分得开。

- **Thus, the total information loss is small.**
- **It can be shown that the total information loss is minimized if we project to the eigenvector with a large eigenvalue. (The proof is not shown here.)**

### 降维的目标 { #s91 }

![L06 Slide 91](../assets/slides/L06/s091.jpg){ .slide loading=lazy }

**Objective of Dimension Reduction**：

- To **reduce** the total number of dimensions.
- At the same time, we want to keep information as much as possible，即 **minimize** the information loss.

本例从二维降到一维，采用大特征值的特征向量 e1 所在的维度，信息损失最小。课件第 91、95 页写的 "large eigenvector"、"small eigenvector" 都指特征值的大小。老师课上补充：这种保留最大特征值方向的降维就是 **PCA (Principal Component Analysis)**。

### 投影到 e2 时，每个点的信息损失 { #s93 }

![L06 Slide 93](../assets/slides/L06/s093.jpg){ .slide loading=lazy }

**Suppose all data points are projected on vector e2.** 每个点沿平行于 e1 的方向落到 e2 上，丢掉的是 e1 方向的坐标。点带两端的点离 e2 很远，信息损失（绿色箭头）很大。

### 投影到 e2 之后：总信息损失最大，但点挤成一团 { #s94 }

![L06 Slide 94](../assets/slides/L06/s094.jpg){ .slide loading=lazy }

投影后所有点都挤在原点附近的一小段 e2 上。

- **Thus, the total information loss is large.**
- **It can be shown that the total information loss is maximized if we project to the eigenvector with a small eigenvalue. (The proof is not shown here.)**
- **Note that the data points are very close (which form a cluster).**

对降维来说这是最差的选择，对找簇来说却正合适。

### 子空间聚类（KL 变换）的目标 { #s95 }

![L06 Slide 95](../assets/slides/L06/s095.jpg){ .slide loading=lazy }

**Objective of Subspace Clustering (KL-Transform)**：

- To **reduce** the total number of dimensions.
- At the same time, we want to find a cluster. **A cluster is a group of "close" data points**，即变换后的点彼此很靠近。**In KL-transform, you can see that the information loss is maximized.**

本例从二维降到一维，采用小特征值的特征向量 e2 所在的维度，信息损失最大，点最集中。两种目标对比：

| | 降维 (PCA) | 子空间聚类 (KL-Transform) |
|---|---|---|
| 另一个目标 | 尽量保留信息 | 找到簇（点靠得近） |
| 信息损失 | **最小化** | **最大化** |
| 保留的特征向量 | **最大**特征值 | **最小**特征值 |
| 本例 | 投影到 e1 | 投影到 e2 |

---

### ✍️ 练习 · 2026 HW2 Q2(c) · 把 KL 变换推广到多个簇（伪代码） { #HW26-2-Q2c }

<span class="src src-hw26">2026 HW2 Q2(c)</span> <span class="ans ans-official">有官方解答</span>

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

## 本章知识点速查 { #summary }

### 公式表 { #summary-formulas }

| 名称 | 公式 |
|---|---|
| 子空间（网格）熵 | $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$，$d(x)$ = 格子 $x$ 中点的比例 |
| 条件熵 | $H(Y\mid X)=\sum_{x}p(x)\,H(Y\mid X=x)=-\sum_{x}\sum_{y}p(x,y)\log_2 p(y\mid x)$ |
| 链式法则 | $H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$ |

### 算法步骤清单 { #summary-algorithms }

- **稠密单元**：各维数点得 $L_1$ → join（不同维度）+ prune → counting（density $\ge T$）→ $L_k$。再把**相邻**稠密单元连成簇，写成区间条件。
- **熵**：$H\le\omega$ 的一维子空间为 $L_1$ → join + prune → counting（数每个格子、算联合熵）→ $L_k$。输出 $L_1\cup L_2\cup\cdots$，再用 k-means 等找簇。
- **KL**：减均值 → $\Sigma=\frac1N YY^T$ → 单位特征向量 → 按特征值**降序**排成 $\Phi$ 的列 → $Y=\Phi^{T}X$（原始 $X$）→ 保留**最小** $K$ 个特征值的分量。
