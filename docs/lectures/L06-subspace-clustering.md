# L06 · 子空间聚类 (Subspace Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q9(b)](../papers/final-2019.md#q9b) · [2020 Q8(a)(i)](../papers/final-2020.md#q8ai) · [2020 Q8(a)(ii)](../papers/final-2020.md#q8aii) · [2020 Q8(b)](../papers/final-2020.md#q8b) · [2022 Q5](../papers/final-2022.md#q5)

## 引入：从全空间聚类到子空间聚类 { #sec-1-motivation-subspace }

### 传统聚类只看全空间 (Full Space) { #s2 }

![L06 Slide 2](../assets/slides/L06/s002.jpg){ .slide loading=lazy }

传统聚类只考虑**全空间 (full space)**，即用所有维度算距离。

**子空间 (subspace)**：维度的非空子集，$d$ 维共 $2^d-1$ 个，所以要用 Apriori 式剪枝。

### 子空间聚类的例子：簇只和 Computer 有关 { #s3 }
<span id="s4"></span><span id="s5"></span>

![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–5 页原图（逐步展示）"
    ![L06 Slide 3](../assets/slides/L06/s003.jpg){ .slide loading=lazy }
    ![L06 Slide 4](../assets/slides/L06/s004.jpg){ .slide loading=lazy }
    ![L06 Slide 5](../assets/slides/L06/s005.jpg){ .slide loading=lazy }

簇是 "Middle Score in Computer"，"Any Score in History" 被划掉：History 是与簇**无关的维度**，只会给距离加噪声，全空间找不到这个簇。

### 投影到 Computer 维度：有簇 { #s6 }

![L06 Slide 6](../assets/slides/L06/s006.jpg){ .slide loading=lazy }

**投影 (project)** 到 Computer：点都落在 40–60 的窄区间 → 子空间 $\{\text{Computer}\}$ 有簇。

$k$ 维子空间去掉一个维度得到一个 **$(k-1)$ 维投影**，共 $k$ 个。

### 投影到 History 维度：没有簇 { #s7 }

![L06 Slide 7](../assets/slides/L06/s007.jpg){ .slide loading=lazy }

投影到 History：点铺开，**No Cluster!**

> **Problem: to find all clusters in the subspace (i.e. some of the dimensions)**

!!! tip "考点"
    "What is subspace clustering? How is it different from traditional clustering?"：
    
    - *Traditional clustering finds clusters in the **full space**, i.e., using all dimensions.*
    - *Subspace clustering finds clusters that exist in **subspaces**, i.e., in a subset of the dimensions. A cluster may be compact in some dimensions (e.g., Computer) but spread out in the other dimensions (e.g., History), so it cannot be found in the full space.*
    - *Problem: to find all clusters in all subspaces.*

### 维度灾难 (Curse of Dimensionality) { #s9 }

![L06 Slide 9](../assets/slides/L06/s009.jpg){ .slide loading=lazy }

**When the number of dimensions increases, the distance between any two points is nearly the same.** This is the reason why we need to study subspace clustering.

距离都差不多时，基于距离的聚类失效；只在相关维度上算距离，远近对比才恢复。

!!! tip "考点"
    "Why do we need subspace clustering?"：
    
    *Curse of dimensionality: when the number of dimensions increases, the distance between any two points becomes nearly the same, so clustering in the full space is not meaningful. Besides, clusters may exist only in some of the dimensions (a subspace), while the other dimensions are irrelevant and spread the points out. Therefore we find clusters in subspaces.*

!!! quote "2026 课上老师补充（30 Sept）"
    **维度灾难的黑板例子**（右边还有很多列）：

    | | Computer | Chinese | … |
    |---|---|---|---|
    | Ray | 100 | 70 | |
    | Peter | 95 | 5 | |
    | Mary | 40 | 71 | |

    $$
    \text{dist(Ray, Peter)}=\sqrt{(100-95)^2+(70-5)^2+\cdots}=\text{large}\ (=10{,}000)
    $$

    $$
    \text{dist(Ray, Mary)}=\sqrt{(100-40)^2+(70-71)^2+\cdots}=\text{large}\ (=10{,}005)
    $$

    列多时所有距离都很大且几乎一样（示意数字）；只看 Computer，Ray 与 Peter 只差 5。

    **英文表述**：*When the number of dimensions is large, the distance between any two points becomes large and nearly the same (e.g., 10,000 vs 10,005), so we cannot tell which points are close. Clustering in the full space becomes meaningless, which is why we study subspace clustering.*

---

## 方法一：基于稠密单元的方法 (Dense Unit-based Method) { #sec-1-dense-unit-method }

### 稠密单元 (Dense Unit) 的定义 { #s11 }

![L06 Slide 11](../assets/slides/L06/s011.jpg){ .slide loading=lazy }

**Dense unit: a unit if the fraction of data points contained in it is at least a threshold, T.** 每维切成等长区间，$k$ 维子空间中各维各取一个区间构成**单元 (unit)**：

$$
\text{density}(u)=\frac{\text{number of points in }u}{N}\ge T
$$

**手算核对**（Age 从左到右 A1–A6，Income 从上到下 I1–I4）：

| Income（行）/ Age（列） | A1 | A2 | A3 | A4 | A5 | A6 | 行合计 |
|---|---|---|---|---|---|---|---|
| I1（最上） | 0 | 0 | 0 | **2** | 0 | 0 | 2 |
| I2 | 1 | 0 | 0 | 0 | 0 | 1 | 2 |
| I3 | 0 | 0 | **2** | **3** | 1 | 0 | 6 |
| I4（最下） | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 列合计 | 1 | 0 | 2 | 5 | 1 | 1 | **10** |

$N=10$，$T=20\%$ → 需 $\ge 2$ 点：(A4, I1) 20%、(A3, I3) 20%、(A4, I3) 30%，共三个稠密单元。

!!! warning "易错点"
    - **at least** 即 $\ge T$：恰好 20% 也算稠密。
    - 阈值是**比例**，所需点数为 $T\times N$。

### 簇 (Cluster) = 最大的连通稠密单元集合 { #s12 }

![L06 Slide 12](../assets/slides/L06/s012.jpg){ .slide loading=lazy }

**Cluster: a maximal set of connected dense units in k-dimensions.**

T = 20% 时 $\{\text{Age},\text{Income}\}$ 有 **2 个簇**：$\{(A3,I3),(A4,I3)\}$（共边相邻）和 $\{(A4,I1)\}$（与其他稠密单元不相邻）。

1. **The problem is to find which sub-spaces contain dense units.**
2. **The second problem is to find clusters from each sub-space containing dense units.**

!!! tip "考点"
    英文定义要会默写：
    
    - *A unit is **dense** if the fraction of data points contained in it is at least a threshold $T$.*
    - *A **cluster** is a maximal set of connected dense units in $k$ dimensions.*

### 稠密单元法的两大步骤 { #s13 }

![L06 Slide 13](../assets/slides/L06/s013.jpg){ .slide loading=lazy }

- **Step 1: Identify sub-spaces that contain dense units.**（找出所有子空间里的稠密单元，靠 Apriori。）
- **Step 2: Identify clusters in each sub-spaces that contain dense units.**（把稠密单元连成簇。）

### Step 1 的关键性质：向下封闭 { #s14 }

![L06 Slide 14](../assets/slides/L06/s014.jpg){ .slide loading=lazy }

**Property**：**If a set S of points is a cluster in a k-dimensional space, then S is also part of a cluster in any (k−1)-dimensional projections of the space.**

**推导**：$k$ 维单元 $u=I_1\times\cdots\times I_k$ 中的点都落在投影单元 $u'=I_1\times\cdots\times I_{k-1}$ 中，所以

$$
\text{count}(u')\ge\text{count}(u)\quad\Rightarrow\quad\frac{\text{count}(u')}{N}\ge\frac{\text{count}(u)}{N}\ge T
$$

即 **$k$ 维单元稠密 ⇒ 每个 $(k-1)$ 维投影单元都稠密**；相连的稠密单元投影后仍相连，故 $S$ 是投影中某簇的 **part of**（该簇可能还含别的点）。

!!! warning "易错点"
    **只能往下推**：投影都稠密，$k$ 维单元不一定稠密（A3、I1 都稠密，(A3, I1) 却没有点），候选单元一定要数点确认。

### 把点投影到每一维：一维稠密单元 { #s15 }

![L06 Slide 15](../assets/slides/L06/s015.jpg){ .slide loading=lazy }

T = 20%（列合计 / 行合计）：

- Age：A1–A6 点数 1、0、2、5、1、1 → A3（20%）、A4（50%）稠密。
- Income：I1–I4 点数 2、2、6、0 → I1（20%）、I2（20%）、I3（60%）稠密。

I2 一维稠密，但其两点落在 (A1, I2)、(A6, I2)，各 10%：一维稠密 ⇏ 二维稠密。

### 用 Apriori 思路求解 Step 1 { #s16 }

![L06 Slide 16](../assets/slides/L06/s016.jpg){ .slide loading=lazy }

**We can make use of apriori approach to solve the problem.**

**对应关系表（核心）**

| Apriori（关联规则） | 稠密单元法 |
|---|---|
| 项 (item) | 一个一维单元：某个维度上的某个区间，如 A3、I1 |
| $k$ 项集 | $k$ 维单元：从 $k$ 个**不同**维度各取一个区间，如 A3I3 |
| 支持度 | 单元的密度（点数 / $N$） |
| min_sup | 阈值 $T$ |
| 频繁 | 稠密 |
| Apriori 性质 | 向下封闭性质 |
| $L_k$ / $C_k$ | $k$ 维稠密单元集合 / $k$ 维候选单元集合 |

!!! warning "易错点"
    **同一维度的两个区间不能连接**（"A3A4" 不是合法单元），连接时必须来自不同维度。

!!! quote "2026 课上老师补充（30 Sept）"
    **Apriori 性质**：if X (itemset of size k) is freq., X' (any proper subset of X) is freq.；剪枝只需检查大小为 $k-1$ 的子集。

    三种方法的对应：

    | L01 Apriori | 稠密单元法（第 14–19 页） | 熵方法（第 47–51 页） |
    |---|---|---|
    | 大小为 $k$ 的项集 | $k$ 维单元 | $k$ 维子空间 |
    | frequent | dense（密度 $\ge T$） | good clustering（$H\le\omega$） |
    | 大小为 $k-1$ 的真子集 | $(k-1)$ 维投影单元 | $(k-1)$ 维投影子空间 |

    **英文表述**：*Apriori property: if an itemset $X$ of size $k$ is frequent, then every proper subset of $X$ (in particular, every subset of size $k-1$) is frequent. Similarly, if a $k$-dimensional unit is dense, then each of its $(k-1)$-dimensional projections is also dense, so we can generate dense units level by level with an Apriori-like algorithm.*

### 给区间命名：一维稠密单元 L1 { #s17 }

![L06 Slide 17](../assets/slides/L06/s017.jpg){ .slide loading=lazy }

- **With respect to dimension Age, A3 and A4 are dense units.**
- **With respect to dimension Income, I1, I2 and I3 are dense units.**

$$
L_1=\{A3,\ A4,\ I1,\ I2,\ I3\}
$$

### Apriori 流程：L1 → C2 → L2 → C3 → L3 { #s18 }
<span id="s19"></span>

![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 18–19 页原图（逐步展示）"
    ![L06 Slide 18](../assets/slides/L06/s018.jpg){ .slide loading=lazy }
    ![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

**Candidate Generation** = 1. Join Step + 2. Prune Step；**Dense Unit Generation** = Counting Step。$L_1\to C_2\to L_2\to C_3\to\cdots$，直到 $L_k$ 为空。

!!! example "手算演示：本例数据（T = 20%，N = 10，需 ≥ 2 点）"
    **Join**：$L_1=\{A3,A4,I1,I2,I3\}$ 中来自不同维度的两两连接：
    
    $$
    C_2=\{A3I1,\ A3I2,\ A3I3,\ A4I1,\ A4I2,\ A4I3\}
    $$
    
    **Prune**：一维投影都在 $L_1$ 中，剪不掉。**Counting**：A3I1 0、A3I2 0、A3I3 2、A4I1 2、A4I2 0、A4I3 3 个点：
    
    $$
    L_2=\{A3I3,\ A4I1,\ A4I3\}
    $$
    
    只有两维，$C_3=\varnothing$。含稠密单元的子空间：$\{\text{Age}\}$、$\{\text{Income}\}$、$\{\text{Age},\text{Income}\}$。

!!! tip "考点"
    "Given the grid and $T$, find all dense units using the Apriori approach. Show $L_1$, $C_2$, $L_2$, …"：
    
    1. 各维投影数点得 $L_1$；
    2. Candidate generation: *join* dense units from **different** dimensions, then *prune* candidates having a non-dense $(k-1)$-dimensional projection；
    3. Counting step: scan the data, count the points in each candidate, keep those with density $\ge T$；
    4. 重复直到没有新的候选。

### Step 2：在子空间里把稠密单元连成簇 { #s21 }

![L06 Slide 21](../assets/slides/L06/s021.jpg){ .slide loading=lazy }

- **Cluster 1: (A3 or A4) and I3**（A3I3、A4I3 共边相邻）。取 A3 = 16–20、A4 = 21–25、I3 = 20k–25k：**Age = 16–25 and Income = 20k–25k**。
- **Cluster 2: A4 and I1**（中间 A4I2 不稠密，单独成簇）：**Age = 21–25 and Income = 10k–15k**。

簇写成区间条件：*Cluster 1: $(16\le\text{Age}\le 25)\wedge(20\text{k}\le\text{Income}\le 25\text{k})$*。

!!! example "按定义补全：每个含稠密单元的子空间里的簇"
    一维里相邻 = 区间首尾相接：
    
    | 子空间 | 稠密单元 | 连通情况 | 簇 |
    |---|---|---|---|
    | $\{\text{Age}\}$ | A3, A4 | A3 与 A4 相邻 | 1 个：$\{A3,A4\}$，即 Age 16–25 |
    | $\{\text{Income}\}$ | I1, I2, I3 | I1–I2、I2–I3 依次相邻 | 1 个：$\{I1,I2,I3\}$ |
    | $\{\text{Age},\text{Income}\}$ | A3I3, A4I3, A4I1 | A3I3–A4I3 相邻；A4I1 孤立 | 2 个：$\{A3I3,A4I3\}$、$\{A4I1\}$ |

!!! warning "易错点"
    A4I1、A4I3 同列但隔着不稠密的 A4I2，**不连通**。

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
    **思路**：**Step 1** 用 Apriori 逐层找每个子空间里的稠密单元 → (a)；**Step 2** 在每个含稠密单元的子空间里把相邻稠密单元连成簇 → (b)。(a) 问子空间，(b) 问簇，别混。

    **Step 0：把每个点映射到单元，算出阈值**

    每一维的区间：$[1,10]\to 1$，$[11,20]\to 2$，$[21,30]\to 3$，$[31,40]\to 4$。注意边界：11 属于第 2 个区间，21 属于第 3 个区间。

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

    阈值 = 40%，共 10 个点，所以一个单元**至少要有 $10\times 40\%=4$ 个点**（密度 $\ge 0.4$）才稠密。定义是 "at least"，恰好 0.4 也算稠密。

    **Step 1（Size 1）：一维稠密单元 $L_1$**

    逐维数点，密度 = 点数 / 10：

    | X 单元 | 包含的点 | 密度 | Y 单元 | 包含的点 | 密度 | Z 单元 | 包含的点 | 密度 |
    |---|---|---|---|---|---|---|---|---|
    | X1 | — | 0 | Y1 | P9, P10 | 0.2 | Z1 | P1, P8, P9, P10 | **0.4** |
    | X2 | P1–P4 | **0.4** | Y2 | P1–P4 | **0.4** | Z2 | — | 0 |
    | X3 | P5–P8 | **0.4** | Y3 | — | 0 | Z3 | P2, P3, P6, P7 | **0.4** |
    | X4 | P9, P10 | 0.2 | Y4 | P5–P8 | **0.4** | Z4 | P4, P5 | 0.2 |

    - 稠密单元：X 上 $\{(X2),(X3)\}$；Y 上 $\{(Y2),(Y4)\}$；Z 上 $\{(Z1),(Z3)\}$。
    - 含稠密单元的一维子空间：$L_1=\{[X],[Y],[Z]\}$。

    **Step 1（Size 2）：二维稠密单元生成**

    *Candidate Generation（Join / Prune Step）*。子空间层面：$C_2=\{[X,Y],[X,Z],[Y,Z]\}$。单元层面：只用 $L_1$ 里的稠密单元，两两来自**不同维度**才能连接。每对维度各有 $2\times 2=4$ 个候选，它们的一维投影都在 $L_1$ 里，Prune 剪不掉任何一个。X1、X4、Y1、Y3、Z2、Z4 在一维就不稠密，所以由它们组成的二维单元连候选都不是。

    *Dense Unit Generation（Counting Step）*。扫描数据，数每个候选单元里的点：

    | 子空间 | 候选单元：密度（包含的点） | 稠密单元 $L_2$ |
    |---|---|---|
    | $[X,Y]$ | (X2, Y2)：**0.4**（P1–P4）；(X2, Y4)：0；(X3, Y2)：0；(X3, Y4)：**0.4**（P5–P8） | (X2, Y2)、(X3, Y4) |
    | $[X,Z]$ | (X2, Z1)：0.1（P1）；(X2, Z3)：0.2（P2, P3）；(X3, Z1)：0.1（P8）；(X3, Z3)：0.2（P6, P7） | 无 |
    | $[Y,Z]$ | (Y2, Z1)：0.1（P1）；(Y2, Z3)：0.2（P2, P3）；(Y4, Z1)：0.1（P8）；(Y4, Z3)：0.2（P6, P7） | 无 |

    所以含稠密单元的二维子空间只有一个：$L_2=\{[X,Y]\}$。

    **Step 1（Size 3）：三维**

    *Candidate Generation（Join Step）*：$C_3=\{\ \}$（空）。原因：唯一可能的三维子空间 $[X,Y,Z]$ 要求它的三个二维投影 $[X,Y]$、$[X,Z]$、$[Y,Z]$ 都含稠密单元（向下封闭），但 $[X,Z]$ 和 $[Y,Z]$ 一个稠密单元都没有。算法到此结束。

    **(a) 的答案**：含稠密单元的子空间 $=\{\{X\},\{Y\},\{Z\},\{X,Y\}\}$。

    **Step 2：(b) 在每个子空间里把稠密单元连成簇**

    簇 = 最大的**连通**稠密单元集合；一维里"连通"就是两个区间首尾相接。

    | 子空间 | 稠密单元 | 是否相邻 | 簇（2026 课上答案） |
    |---|---|---|---|
    | $\{X\}$ | (X2), (X3) | X2 = [11, 20] 与 X3 = [21, 30] 相邻 | cluster 1：$X=[11,30]$ |
    | $\{Y\}$ | (Y2), (Y4) | 中间隔着空的 Y3，不相邻 | cluster 1：$Y\in[11,20]$；cluster 2：$Y\in[31,40]$ |
    | $\{Z\}$ | (Z1), (Z3) | 中间隔着空的 Z2，不相邻 | cluster 1：$Z\in[1,10]$；cluster 2：$Z\in[21,30]$ |
    | $\{X,Y\}$ | (X2, Y2), (X3, Y4) | X 方向相邻，但 Y2 与 Y4 不相邻，没有公共边 | cluster 1：$\{X=[11,20],\ Y=[11,20]\}$；cluster 2：$\{X=[21,30],\ Y=[31,40]\}$ |

    **最终答案**

    - (a) $\{X\}$、$\{Y\}$、$\{Z\}$、$\{X,Y\}$。
    - (b) $\{X\}$：1 个簇 $X\in[11,30]$；$\{Y\}$：2 个簇 $Y\in[11,20]$、$Y\in[31,40]$；$\{Z\}$：2 个簇 $Z\in[1,10]$、$Z\in[21,30]$；$\{X,Y\}$：2 个簇 $\{X\in[11,20],Y\in[11,20]\}$、$\{X\in[21,30],Y\in[31,40]\}$。

    **考场标准答法（English）**

    *Threshold $=10\times 40\%=4$ points.*

    *Size 1: X1 = 0, X2 = 0.4, X3 = 0.4, X4 = 0.2; Y1 = 0.2, Y2 = 0.4, Y3 = 0, Y4 = 0.4; Z1 = 0.4, Z2 = 0, Z3 = 0.4, Z4 = 0.2. Dense units: (X2), (X3), (Y2), (Y4), (Z1), (Z3). $L_1$ = {[X], [Y], [Z]}.*

    *Size 2 (candidate generation by join/prune, then counting): $C_2$ = {[X,Y], [X,Z], [Y,Z]}. For [X,Y]: (X2,Y2) = 0.4, (X2,Y4) = 0, (X3,Y2) = 0, (X3,Y4) = 0.4, so the dense units are (X2,Y2) and (X3,Y4). For [X,Z]: (X2,Z1) = 0.1, (X2,Z3) = 0.2, (X3,Z1) = 0.1, (X3,Z3) = 0.2, no dense unit. For [Y,Z]: (Y2,Z1) = 0.1, (Y2,Z3) = 0.2, (Y4,Z1) = 0.1, (Y4,Z3) = 0.2, no dense unit. $L_2$ = {[X,Y]}.*

    *Size 3: $C_3=\emptyset$, because [X,Z] and [Y,Z] contain no dense units.*

    *(a) The subspaces containing dense units are {X}, {Y}, {Z} and {X, Y}.*

    *(b) For {X}: X2 and X3 are connected, so cluster 1: X = [11, 30]. For {Y}: cluster 1: Y ∈ [11, 20]; cluster 2: Y ∈ [31, 40]. For {Z}: cluster 1: Z ∈ [1, 10]; cluster 2: Z ∈ [21, 30]. For {X, Y}: cluster 1: {X = [11, 20], Y = [11, 20]}; cluster 2: {X = [21, 30], Y = [31, 40]}.*

    [2020 Final Q8](../papers/final-2020.md#q8) 和 [2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(i) 用同一组 10 个点，只问 {X, Y}、{X, Z}。(b) 要把相邻单元合并、把簇写成区间。

!!! warning "易错点"
    - **边界值**：11 在 [11, 20]（第 2 个单元），21 在 [21, 30]（第 3 个单元）。例如 (12, 11, 21) 是 (X2, Y2, Z3)，不是 Z2。
    - **(a) 要列出所有大小的子空间**，包括一维的 {X}、{Y}、{Z}，不能只写 {X, Y}。
    - **(b) 簇要合并相邻单元**：X2、X3 首尾相接，是 **1 个**簇 $X=[11,30]$；而 (X2, Y2) 与 (X3, Y4) 在 Y 方向不相邻，是 **2 个**簇。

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
    **先读懂题目：Generate 在做什么**

    课上的稠密单元法把每一维切成**固定长度**的区间，不管数据长什么样。本题改成**按数据分布**来切：

    1. **SplitValue**：对一组点 $G$ 和一个属性 $A$，把 $G$ 按 $A$ 的值从小到大排好，从正中间切开，左右两半点数相等。$y_1$、$y_2$ 是左半的最小值和最大值，$y_3$、$y_4$ 是右半的最小值和最大值。$\text{SplitValue}=\frac{(y_2-y_1)+(y_4-y_3)}{2}$ 是**左右两半各自宽度的平均值**（不是两半之间的空隙）。
    2. **递归切分**：若 $\lvert G\rvert>4$，选 SplitValue **最大**的属性 $A_i$，把 $G$ 切成 Left、Right 两半，分别递归。
    3. **叶子**：若 $\lvert G\rvert\le 4$，对**每个**属性 $A_i$ 生成区间 $[\min,\max]$（这组点在该属性上的范围）。所以每个叶子组相当于一个"量身定做"的盒子。
    4. 因为 $n=2^k$、$k\ge 2$，每次都恰好对半分（$2^k\to 2^{k-1}\to\cdots\to 4$），所以**每个叶子组正好 4 个点**。这也是 (b)(c) 里"at least 4 data points"的来由。

    **课上 Apriori-like 算法成立的前提（(b)(c) 的判断标准）**：向下封闭性质——如果一个 $k$ 维单元是稠密的，那么它的每个 $(k-1)$ 维投影单元也稠密（等价地：若子空间 $S$ 含稠密单元，则每个 $S'\subseteq S$ 也含稠密单元）。只要能举出一个反例"高维稠密、投影不稠密"，就**不能**用 Apriori 剪枝（否则会把真正的答案剪掉）。

    ---

    **(a) 官方答案：Yes.**

    考虑图 1 中的二维数据点：8 个点分成上下两组，每组 4 个点排成 2×2 的小方阵。上面一组 $X_2$ 值大、$X_1$ 偏左；下面一组 $X_2$ 值小、$X_1$ 向右错开一点，所以两组在 $X_1$ 方向上**部分重叠**，在 $X_2$ 方向上则隔得很开。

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

    按 Generate，先在 $X_2$ 上把两组分开，每组 4 个点成为叶子，各自取 $[\min,\max]$，得到图 2 中的区间：$X_1: p$、$X_1: q$、$X_2: r$、$X_2: s$。**注意 p 和 q 是重叠的。**

    **为什么会重叠**：Generate 只在**被选来切分的那个属性**上保证左右两半不重叠（Left 的值都 $\le y_2$，Right 的值都 $\ge y_3$）。在**其他属性**上，每个叶子组独立地取自己的 $[\min,\max]$，不同组的范围完全可能交叉。

    ---

    **(b) 官方答案：No.**

    官方推理：

    1. 设 $U$ 是一个 $k$ 维的稠密单元。按这里"dense"的定义，$U$ 至少有一个区间的长度 $\le t$。
    2. 完全可能 $U$ **恰好只有一个**这样的短区间，记为 $i_1$；$U$ 的其他区间长度都 $>t$。
    3. 取 $U'$ 为 $U$ 去掉 $i_1$ 后剩下的所有区间构成的单元（$U$ 的一个 $(k-1)$ 维投影）。$U'$ 的区间里**没有一个**长度 $\le t$，所以 $U'$ **一定不稠密**——尽管它包含的点数不少于 $U$。
    4. 于是"$U$ 稠密 $\Rightarrow$ 它的投影都稠密"不成立，**Apriori-like property does not hold**，不能用 Apriori-like 算法。

    **关键理解**："至少 4 个点"这个条件是向下封闭的（投影后点只会多不会少），但"**存在**一个短区间"这个条件不是：把那个短区间投影掉，条件就没了。

    ---

    **(c) 官方答案：No.**

    The Apriori-like algorithm cannot be adopted, because the Apriori property cannot be satisfied. 官方反例：

    - 取 $t=1$。
    - 单元 "$A_1:[1,1.1],\ A_2:[2,3.1]$"（$s=2$）的体积 $=0.1\times 1.1=0.11\le t^2=1$，所以这个二维单元**稠密**（假设点数要求已满足）。官方原文写成 "thus A₁ is dense"，意思是"这个单元是稠密的"。
    - 另一个单元 "$A_2:[2,3.1]$"（$s=1$）的体积 $=3.1-2=1.1>t^1=1$，**不稠密**。
    - 二维单元稠密，它的一维投影却不稠密 → 向下封闭性质被破坏。

    **关键理解**：体积是各边长度的**乘积**。一条特别短的边（0.1）能"拉低"整个乘积，弥补另一条很长的边（1.1 > t）；把短边投影掉以后，剩下的长边单独就超标了。阈值 $t^s$ 随维数变化也救不回来。

    ---

    **(d) 官方答案：两个优点**

    1. 能生成**形状更灵活**的单元，而课上方法的单元是规则的等长网格。区间长度随数据分布自适应：点密的地方区间窄，点稀的地方区间宽。
    2. 能把**很多彼此靠近的点打包进同一个单元**。固定网格可能把一个紧凑的簇切到相邻几个格子里，Generate 则按数据本身切分。

    **最终答案**：(a) Yes；(b) No；(c) No；(d) 单元形状灵活、能把靠近的点装进同一单元。

    **考场标准答法（English）**

    *(a) Yes. Generate only separates the two halves on the splitting attribute $A_i$. On every other attribute, each leaf group takes its own [min, max] independently, so intervals from different groups along the same attribute can overlap. E.g., in the figure the split is on $X_2$; the generated intervals are $X_1$: p, $X_1$: q, $X_2$: r, $X_2$: s, and p and q overlap.*

    *(b) No. Let U be a dense unit with k dimensions. At least one interval of U has length at most t, and it is possible that U contains exactly one such interval $i_1$, while all other intervals have length larger than t. Let U′ be the (k−1)-dimensional unit consisting of all intervals of U except $i_1$. No interval of U′ has length at most t, so U′ is not dense although U is dense. Thus the Apriori-like property does not hold, and the Apriori-like algorithm cannot be adopted.*

    *(c) No. Let t = 1. The unit "A₁: [1, 1.1], A₂: [2, 3.1]" has volume 0.1 × 1.1 = 0.11 ≤ t² = 1, so it is dense (assume it has at least 4 points). But the unit "A₂: [2, 3.1]" has volume 1.1 > t = 1, so it is not dense. The Apriori property is not satisfied, so the Apriori-like algorithm cannot be adopted.*

    *(d) 1. It can generate units with more flexible shapes compared with the regular shapes in the density-based subspace clustering. 2. It can pack a lot of close data points together in a single unit.*

## 方法二（上）：熵的基础知识 { #sec-1-entropy-basics }

### 熵的引例：八匹马的赛马 { #s24 }

![L06 Slide 24](../assets/slides/L06/s024.jpg){ .slide loading=lazy }

8 匹马获胜概率：

$$
\frac{1}{2},\ \frac{1}{4},\ \frac{1}{8},\ \frac{1}{16},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64}
$$

熵 = 平均描述长度（平均要用多少比特传达结果）。

### 方法一：定长 3 比特编码 { #s25 }

![L06 Slide 25](../assets/slides/L06/s025.jpg){ .slide loading=lazy }

定长编码平均 **3 bits**。

### 方法二：变长编码，平均只要 2 比特 { #s26 }

![L06 Slide 26](../assets/slides/L06/s026.jpg){ .slide loading=lazy }

- **变长编码**：0, 10, 110, 1110, 111100, 111101, 111110, 111111。
- **平均描述长度 (average description length)**：

$$
-\frac{1}{2}\log\frac{1}{2}-\frac{1}{4}\log\frac{1}{4}-\frac{1}{8}\log\frac{1}{8}-\frac{1}{16}\log\frac{1}{16}-4\times\frac{1}{64}\log\frac{1}{64}=2\text{ bits}
$$

本章 $\log$ 以 2 为底。每匹马码长恰为 $-\log_2 p$，故平均码长 = 熵 = 2 bits。

!!! info "常用 −p·log₂p 速查（考试手算很有用）"
    | $p$ | $1/2$ | $1/4$ | $1/8$ | $1/16$ | $1/64$ | $3/4$ | $1/3$ | $2/3$ | $3/8$ | $5/8$ |
    |---|---|---|---|---|---|---|---|---|---|---|
    | $-p\log_2 p$ | 0.5 | 0.5 | 0.375 | 0.25 | 0.09375 | 0.3113 | 0.5283 | 0.3900 | 0.5306 | 0.4238 |

!!! quote "2026 课上老师补充（30 Sept）"
    **英文表述**：*With the variable-length code, the code length of each horse equals $-\log_2 p$. The expected length is $\frac12(1)+\frac14(2)+\frac18(3)+\frac1{16}(4)+4\cdot\frac1{64}(6)=2$ bits, which equals the entropy, compared with 3 bits for the fixed-length code.*

### 熵的含义：越小越"有信息量" { #s27 }

![L06 Slide 27](../assets/slides/L06/s027.jpg){ .slide loading=lazy }

- **The entropy is a way to measure the amount of information.**
- **The smaller the entropy (viewed as the average length of description length in the above example), the more informative we have.**

熵小 = 不确定性小、结果好预测。

### 均匀分布：熵 = 3 比特 { #s28 }

![L06 Slide 28](../assets/slides/L06/s028.jpg){ .slide loading=lazy }

$$
H(X)=-\Big(\frac{1}{8}\log_2\frac{1}{8}\Big)\times 8=-\frac{1}{8}\times(-3)\times 8=3\text{ bits}
$$

越均匀，熵越大（偏斜分布 2 bits，均匀 3 bits）。

### 确定分布：熵 = 0；约定 0 log 0 = 0 { #s29 }

![L06 Slide 29](../assets/slides/L06/s029.jpg){ .slide loading=lazy }

概率 $(1,0,0,0,0,0,0,0)$：

$$
H(X)=-1\log_2 1-7\times(0\log_2 0)=-1\times 0-7\times 0=0\text{ bits}
$$

- **We use the convention that $0\log 0=0$**；
- **justified by continuity since $x\log x\to 0$ as $x\to 0$**。

!!! warning "易错点"
    概率为 0 的项（空格子）直接当 0，只对**非空格子**求和。

!!! quote "2026 课上老师补充（2 Oct）"
    **英文表述**：*$\log 0$ is undefined, but $\lim_{x\to 0}x\log x=0$, so by continuity we use the convention $0\log 0=0$; cells with zero probability contribute 0 to the entropy.*

### 熵的正式定义 { #s30 }

![L06 Slide 30](../assets/slides/L06/s030.jpg){ .slide loading=lazy }

$A$：$X$ 的所有可能结果；$p(x)$：$X$ 的 PMF。

$$
H(X)=-\sum_{x\in A}p(x)\log p(x)
$$

**Unit: bit. If the base of log is 2, the unit for entropy is bit.**

!!! tip "考点"
    *The entropy of a discrete random variable $X$ with outcome set $A$ and probability mass function $p(x)$ is $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$ (in bits). It measures the uncertainty of $X$; $0\log 0$ is taken as $0$.*

### 熵非负：H(X) ≥ 0 { #s31 }

![L06 Slide 31](../assets/slides/L06/s031.jpg){ .slide loading=lazy }

$H(X)\ge 0$，因为 $0\le p(x)\le 1$ ⇒ 每项 $-p(x)\log_2 p(x)\ge 0$。等号当且仅当某个结果概率为 1。

条件熵是熵的加权平均，所以也 $\ge 0$（引理证明要用）。

### 多个变量：联合熵 (Joint Entropy) { #s32 }

![L06 Slide 32](../assets/slides/L06/s032.jpg){ .slide loading=lazy }

**联合熵 (joint entropy)**（$A_i$ 为 $X_i$ 的结果集合）：

$$
H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log p(x_1,\dots,x_n)
$$

子空间中 $X_i$ = 点在第 $i$ 维落在哪个区间，$(x_1,\dots,x_k)$ = 一个单元：**子空间的熵就是这些维度的联合熵**。

### 联合熵例子：1.5 比特 { #s33 }

![L06 Slide 33](../assets/slides/L06/s033.jpg){ .slide loading=lazy }

| $X_1$ 行 / $X_2$ 列 | $X_2=1$ | $X_2=2$ |
|---|---|---|
| $X_1=1$ | $1/4$ | $1/2$ |
| $X_1=2$ | $0$ | $1/4$ |

$$
\begin{aligned}
H(X_1,X_2)&=-\frac{1}{4}\log_2\frac{1}{4}-\frac{1}{2}\log_2\frac{1}{2}-0\log_2 0-\frac{1}{4}\log_2\frac{1}{4}\\
&=0.5+0.5+0+0.5=1.5\text{ bits}
\end{aligned}
$$

!!! warning "易错点"
    联合熵对**每一个格子**求 $-p\log_2 p$，不是先求行和再算。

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
    **思路**：表里是联合分布 $p(x,y)$（行 = $X$，列 = $Y$）。$H(X)$ 用**行和**得边缘分布，$H(Y)$ 用**列和**，再套 $H(X)=-\sum_x p(x)\log_2 p(x)$。

    **Step 1：补上边缘概率**

    | X \ Y | 1 | 2 | 行和 $p(x)$ |
    |---|---|---|---|
    | 1 | 3/8 | 1/8 | **1/2** |
    | 2 | 1/8 | 3/8 | **1/2** |
    | 列和 $p(y)$ | **1/2** | **1/2** | 1 |

    **Step 2：算熵**

    $$
    H(X)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=\tfrac12+\tfrac12=1
    $$

    $$
    H(Y)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=1
    $$

    **最终答案**：$H(X)=1$ bit，$H(Y)=1$ bit。

    **考场标准答法（English）**

    *The marginal distribution of X is $P(X=1)=\frac38+\frac18=\frac12$ and $P(X=2)=\frac18+\frac38=\frac12$. So $H(X)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit. Similarly, $P(Y=1)=P(Y=2)=\frac12$, so $H(Y)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit.*

!!! warning "易错点"
    - 不要拿表格里的 4 个格子直接算——那是联合熵 $H(X,Y)$，不是 $H(X)$。

## 方法二（中）：用熵定义"好的子空间聚类" { #sec-1-good-subspace-clustering }

### 把每一维切成长度为 Δ 的区间，形成网格 { #s35 }
<span id="s36"></span>

![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L06 Slide 35](../assets/slides/L06/s035.jpg){ .slide loading=lazy }
    ![L06 Slide 36](../assets/slides/L06/s036.jpg){ .slide loading=lazy }

**We divide each dimension into intervals of equal length $\Delta$, so the subspace is partitioned into a grid.**

切网格把每一维变成离散随机变量（落在第几个区间），一个格子即 $(X_1,X_2)$ 的一个取值。

### 用单元格密度定义子空间的熵 { #s37 }

![L06 Slide 37](../assets/slides/L06/s037.jpg){ .slide loading=lazy }

$A$：所有单元格 (cells)；$d(x)$：格子 $x$ 中数据占全部数据的比例（$X_1$ = Age，$X_2$ = Income）：

$$
H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)
$$

即联合熵中 $p(x_1,x_2)$ 换成 $d(x)$。

!!! warning "易错点"
    $d(x)$ 课件称 "percentage"，代入时用**小数/分数**（0.25），不能用 25。

### Good clustering 的定义：H ≤ ω { #s38 }

![L06 Slide 38](../assets/slides/L06/s038.jpg){ .slide loading=lazy }

> **Given a parameter $\omega$, k dimensions (or random variables) are said to have good clustering if $H(X_1,X_2,\dots,X_k)\le\omega$.**

低熵 ⇔ 数据集中在少数格子 ⇔ 有簇。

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
    **思路**：子空间熵公式

    $$
    H(\text{Age},\text{Rating})=-\sum_{x\in A}d(x)\log_2 d(x)
    $$

    其中 $A$ 是 16 个格子，$d(x)$ = 格子 $x$ 里的点数 / 总点数 16。空格子按 $0\log 0=0$ 跳过。

    **Case (a)**：16 个格子各 1 个点，每格 $d=\frac1{16}$，$-\frac1{16}\log_2\frac1{16}=\frac1{16}\times 4=\frac14$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac1{16}\log\tfrac1{16}\right)\times 16=4\text{ bits}
    $$

    **Case (b)**：4 个非空格子各 4 个点，每格 $d=\frac4{16}=\frac14$，$-\frac14\log_2\frac14=\frac14\times 2=\frac12$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac14\log\tfrac14\right)\times 4=2\text{ bits}
    $$

    **Case (c)**：2 个非空格子各 8 个点，每格 $d=\frac8{16}=\frac12$，$-\frac12\log_2\frac12=\frac12$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac12\log\tfrac12\right)\times 2=1\text{ bit}
    $$

    **老师在三张图上方的批注**：Case (a) "no cluster"，Case (b) "less dense cluster"，Case (c) "dense cluster"。

    - 熵越小 = 簇越密 = 聚类越好（good clustering 用 $H\le\omega$）。
    - 小技巧：如果点**平均**分在 $m$ 个非空格子里，熵就是 $\log_2 m$：(a) $\log_2 16=4$，(b) $\log_2 4=2$，(c) $\log_2 2=1$。16 个格子的熵最大就是 4（完全均匀）。
    - 例如取 $\omega=2$：(b)、(c) 是 good clustering，(a) 不是。

    **最终答案**：(a) 4 bits；(b) 2 bits；(c) 1 bit。

    **考场标准答法（English）**

    *Case (a): each of the 16 cells has density 1/16, so $H(\text{Age},\text{Rating})=(-\frac1{16}\log\frac1{16})\times 16=4$ bits (no cluster). Case (b): 4 cells each have density 1/4, so $H=(-\frac14\log\frac14)\times 4=2$ bits (less dense cluster). Case (c): 2 cells each have density 1/2, so $H=(-\frac12\log\frac12)\times 2=1$ bit (dense cluster). The smaller the entropy, the better the clustering.*

!!! warning "易错点"
    - $d(x)$ 用**比例**（$\frac14$），不能用点数（4）或百分数（25）。
    - 先数清每格的点数：Case (b) 是 4 个格子各 4 个点，Case (c) 是 2 个格子各 8 个点，总数都是 16。

### 问题：找出所有聚类良好的子空间 { #s39 }

![L06 Slide 39](../assets/slides/L06/s039.jpg){ .slide loading=lazy }

- **Problem: We want to find all subspaces with good clustering.**
- **e.g., we want to find sub-spaces with entropy <= 0.2**（$\omega=0.2$）。熵是 **<=**，与密度的 $\ge$ 方向相反。

$2^d-1$ 个子空间暴力枚举是指数级；低熵向下封闭，可用 Apriori 剪枝。

!!! warning "易错点"
    维度越多熵越大，高维子空间更难满足 $H\le\omega$。

---

## 方法二（中）：条件熵与链式法则 { #sec-1-conditional-entropy-chain-rule }

### 条件熵 (Conditional Entropy) 的定义 { #s40 }

![L06 Slide 40](../assets/slides/L06/s040.jpg){ .slide loading=lazy }

条件熵 $H(Y\mid X)$ 定义为

$$
H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)
$$

其中 $H(Y\mid X=x)$ 是"已知 $X=x$ 时，$Y$ 的条件分布的熵"：

$$
H(Y\mid X=x)=-\sum_{y\in B}p(y\mid x)\log_2 p(y\mid x)
$$

（$B$ 是 $Y$ 的结果集合。）即每行 $Y$ 的熵按 $p(x)$ 加权平均，故 $H(Y\mid X)\ge 0$（引理证明要用）。

### 条件熵例子：0.25 比特 { #s41 }

![L06 Slide 41](../assets/slides/L06/s041.jpg){ .slide loading=lazy }

| $X$ 行 / $Y$ 列 | $Y=1$ | $Y=2$ | 行和 $p(x)$ |
|---|---|---|---|
| $X=1$ | $0$ | $3/4$ | $3/4$ |
| $X=2$ | $1/8$ | $1/8$ | $1/4$ |

课件结果：$H(Y\mid X=1)=0$ bit，$H(Y\mid X=2)=1$ bit，$H(Y\mid X)=\frac{3}{4}\times H(Y\mid X=1)+\frac{1}{4}\times H(Y\mid X=2)=0.25$ bit。

!!! example "手算演示"
    条件分布：$X=1$ 行 $(0,1)$，$X=2$ 行 $(\frac{1}{2},\frac{1}{2})$。
    
    - $H(Y\mid X=1)=-0\log_2 0-1\log_2 1=0$；
    - $H(Y\mid X=2)=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=0.5+0.5=1$。

!!! warning "易错点"
    - **先把行归一化**：第 2 行直接用 $(\frac{1}{8},\frac{1}{8})$ 算得 $0.75$ 是错的。
    - 权重是**边缘概率** $p(x)$（$\frac{3}{4}$、$\frac{1}{4}$）。

### 条件熵的等价公式 { #s42 }

![L06 Slide 42](../assets/slides/L06/s042.jpg){ .slide loading=lazy }

$$
H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
$$

!!! warning "易错点"
    权重是**联合概率** $p(x,y)$，对数里是**条件概率** $p(y\mid x)$；写成 $\log p(x,y)$ 就成了联合熵 $H(X,Y)$。

### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明 H(Y|X) = −ΣΣ p(x,y) log p(y|x) { #EX26-2Oct-4 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span> 知识点：[熵的正式定义](#s30)、[条件熵 (Conditional Entropy) 的定义](#s40)、[条件熵的等价公式](#s42)

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    $$

    (given the definition $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$, where A and B are the sets of possible outcomes of X and Y).

??? success "分步解析与答案"
    **思路**：从定义（按 $p(x)$ 加权平均）出发，展开 $H(Y\mid X=x)$，再把 $p(x)p(y\mid x)$ 合成 $p(x,y)$。三条规则：

    - ①（rule 1）条件概率的定义：$p(y\mid x)=\dfrac{p(x,y)}{p(x)}$，即 $p(x)\,p(y\mid x)=p(x,y)$；
    - ②（rule 2）对数运算律：$\log(AB)=\log A+\log B$；
    - ③（rule 3）边缘概率：$\sum_{y\in B}p(x,y)=p(x)$。

    本题只用到 ①；②③ 在下一题（链式法则）里用。

    **证明**

    $$
    \begin{aligned}
    H(Y\mid X)&=\sum_{x\in A}p(x)\,H(Y\mid X=x) &&\text{(by Def}^{\text{n}}\text{)}\\
    &=-\sum_{x\in A}p(x)\cdot\sum_{y\in B}p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x)\,p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x) &&\text{(by rule 1)}
    \end{aligned}
    $$

    - 第 2 行：按熵的定义展开 $H(Y\mid X=x)=-\sum_{y}p(y\mid x)\log p(y\mid x)$；
    - 第 3 行：$p(x)$ 与 $y$ 无关，搬进内层求和；
    - 第 4 行：由 ①，$p(x)\,p(y\mid x)=p(x,y)$。证毕。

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

!!! warning "易错点"
    - $p(x)p(y\mid x)=p(x,y)$ 来自条件概率的**定义**，任何 $X$、$Y$ 都成立，不需要独立。
    - 证明题每一步都要写理由（by definition / by ①）。

### 用等价公式再算一次：仍是 0.25 { #s43 }

![L06 Slide 43](../assets/slides/L06/s043.jpg){ .slide loading=lazy }

$p(Y=1\mid X=1)=0$，$p(Y=2\mid X=1)=1$；$p(Y=1\mid X=2)=\frac{1}{2}$，$p(Y=2\mid X=2)=\frac{1}{2}$：

$$
H(Y\mid X)=-0\log 0-\frac{3}{4}\log 1-\frac{1}{8}\log\frac{1}{2}-\frac{1}{8}\log\frac{1}{2}=0.25\text{ bit}
$$

!!! warning "易错点"
    **条件熵不对称**：同一张表 $H(X\mid Y)\approx 0.518$ bit $\ne 0.25$，问哪个就按哪个变量分组。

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
    **思路**：注意方向！课件例子算的是 $H(Y\mid X)$（按**行**分组），本题要的是 $H(X\mid Y)$（按**列**分组）。把公式里的 $X$、$Y$ 对调：

    $$
    H(X\mid Y)=\sum_{y\in B}p(y)\,H(X\mid Y=y)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    **Step 1：列和 = $Y$ 的边缘概率**

    $p(Y=1)=\frac14+\frac14=\frac12$，$p(Y=2)=0+\frac12=\frac12$。

    **Step 2：每列除以列和 = 条件分布 $p(x\mid y)$**

    | | $Y=1$ | $Y=2$ |
    |---|---|---|
    | $P(X=1\mid Y)$ | $\frac{1/4}{1/2}=\frac12$ | $\frac{0}{1/2}=0$ |
    | $P(X=2\mid Y)$ | $\frac{1/4}{1/2}=\frac12$ | $\frac{1/2}{1/2}=1$ |

    **(a) 用定义算**

    - $Y=1$ 时 $X$ 是 $(\frac12,\frac12)$，五五开：$H(X\mid Y=1)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit；
    - $Y=2$ 时 $X$ 一定是 2：$H(X\mid Y=2)=-0\log 0-1\log 1=0$ bit。

    $$
    H(X\mid Y)=\tfrac12\times H(X\mid Y=1)+\tfrac12\times H(X\mid Y=2)=\tfrac12\times 1+\tfrac12\times 0=\tfrac12\text{ bit}
    $$

    **(b) 用双重求和公式算**

    老师先列出四个条件概率：$P(X=1\mid Y=1)=\frac12$，$P(X=2\mid Y=1)=\frac12$，$P(X=1\mid Y=2)=0$，$P(X=2\mid Y=2)=1$。然后：

    $$
    H(X\mid Y)=-\tfrac14\log\tfrac12-\tfrac14\log\tfrac12-0\log 0-\tfrac12\log 1=\tfrac12\text{ bit}
    $$

    两种方法都得 $\frac12$ bit。

    **自查（用链式法则）**：$H(Y)=1$，$H(X,Y)=-\frac14\log\frac14\times 2-\frac12\log\frac12=0.5+0.5+0.5=1.5$，所以 $H(X\mid Y)=H(X,Y)-H(Y)=0.5$ ✓。

    **最终答案**：(a) $H(X\mid Y)=\frac12$ bit；(b) $H(X\mid Y)=\frac12$ bit。

    **考场标准答法（English）**

    *(a) $P(Y=1)=\frac14+\frac14=\frac12$, $P(Y=2)=0+\frac12=\frac12$. Given Y = 1, X is (1/2, 1/2), so $H(X\mid Y=1)=1$ bit; given Y = 2, X = 2 with probability 1, so $H(X\mid Y=2)=0$ bit. $H(X\mid Y)=\frac12\times 1+\frac12\times 0=\frac12$ bit.*

    *(b) $P(X=1\mid Y=1)=\frac12$, $P(X=2\mid Y=1)=\frac12$, $P(X=1\mid Y=2)=0$, $P(X=2\mid Y=2)=1$. $H(X\mid Y)=-\frac14\log\frac12-\frac14\log\frac12-0\log 0-\frac12\log 1=\frac12$ bit.*

!!! warning "易错点"
    - **方向别搞反**：$H(X\mid Y)$ 是"已知 $Y$"，按列归一化、用列和 $p(y)$ 加权。按行算，得到的是 $H(Y\mid X)$。
    - $0\log 0$ 记为 0；$\log 1=0$，所以 $(2,2)$ 那一项也是 0。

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
    **思路**：和上一题 Ex.4 Q4 完全同一个套路，只是表变成 3×3。要求的是 $H(X\mid Y)$，所以按**列**（$Y$）分组：(i) 用定义 $H(X\mid Y)=\sum_y p(y)H(X\mid Y=y)$；(ii) 用双重求和公式。对数以 2 为底。

    **Step 1：列和 $p(y)$**

    - $p(Y=1)=0+\frac12+\frac18=\frac58$
    - $p(Y=2)=\frac18+0+0=\frac18$
    - $p(Y=3)=\frac18+\frac18+0=\frac14$

    （核对：$\frac58+\frac18+\frac28=1$ ✓。）

    **Step 2：每列除以列和，得条件概率**

    | | $Y=1$ | $Y=2$ | $Y=3$ |
    |---|---|---|---|
    | $P(X=1\mid Y)$ | 0 | 1 | 0.5 |
    | $P(X=2\mid Y)$ | 0.8 | 0 | 0.5 |
    | $P(X=3\mid Y)$ | 0.2 | 0 | 0 |

    例如 $P(X=2\mid Y=1)=\frac{1/2}{5/8}=\frac45=0.8$，$P(X=3\mid Y=1)=\frac{1/8}{5/8}=\frac15=0.2$，$P(X=1\mid Y=3)=\frac{1/8}{1/4}=0.5$。

    **(i) 用定义**

    $$
    H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219
    $$

    （$-0.8\log_2 0.8=0.8\times 0.3219=0.2575$，$-0.2\log_2 0.2=0.2\times 2.3219=0.4644$，相加 0.7219。）

    $H(X\mid Y=2)=0$（$Y=2$ 时 $X$ 一定是 1，没有不确定性）；$H(X\mid Y=3)=1$（$X$ 在 1、2 之间五五开）。

    $$
    \begin{aligned}
    H(X\mid Y)&=\tfrac58 H(X\mid Y=1)+\tfrac18 H(X\mid Y=2)+\tfrac14 H(X\mid Y=3)\\
    &=\tfrac58\times 0.7219+\tfrac18\times 0+\tfrac14\times 1\\
    &=0.4512+0+0.25=0.7012
    \end{aligned}
    $$

    **(ii) 用双重求和公式**

    $$
    H(X\mid Y)=-\tfrac12\log 0.8-\tfrac18\log 0.2-\tfrac18\log 1-\tfrac18\log\tfrac12-\tfrac18\log\tfrac12=0.7012
    $$

    只有 5 个非零格子有贡献：

    | $(x,y)$ | $p(x,y)$ | $p(x\mid y)$ | $-p(x,y)\log_2 p(x\mid y)$ |
    |---|---|---|---|
    | $(2,1)$ | $1/2$ | 0.8 | $0.5\times 0.3219=0.1610$ |
    | $(3,1)$ | $1/8$ | 0.2 | $0.125\times 2.3219=0.2902$ |
    | $(1,2)$ | $1/8$ | 1 | $0$（$\log 1=0$） |
    | $(1,3)$ | $1/8$ | 0.5 | $0.125$ |
    | $(2,3)$ | $1/8$ | 0.5 | $0.125$ |
    | 其余 4 格 | 0 | — | 0（$0\log 0=0$） |
    | 合计 | | | **0.7012** |

    两种方法结果相同。

    **自查（用链式法则）**：$H(X,Y)$：4 个 $\frac18$ 格、1 个 $\frac12$ 格，$=4\times 0.375+0.5=2$；$H(Y)=-\frac58\log\frac58-\frac18\log\frac18-\frac14\log\frac14\approx 0.4238+0.375+0.5=1.2988$；$H(X\mid Y)=H(X,Y)-H(Y)\approx 0.7012$ ✓。

    **最终答案**：(i) $H(X\mid Y)=0.7012$ bit；(ii) $H(X\mid Y)=0.7012$ bit。

    **考场标准答法（English）**

    *(i) $P(Y=1)=\frac58$, $P(Y=2)=\frac18$, $P(Y=3)=\frac14$. $P(X=1\mid Y=1)=0$, $P(X=2\mid Y=1)=0.8$, $P(X=3\mid Y=1)=0.2$; $P(X=1\mid Y=2)=1$; $P(X=1\mid Y=3)=P(X=2\mid Y=3)=0.5$. $H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219$, $H(X\mid Y=2)=0$, $H(X\mid Y=3)=1$. Therefore $H(X\mid Y)=\frac58\times 0.7219+\frac18\times 0+\frac14\times 1=0.7012$.*

    *(ii) $H(X\mid Y)=-\frac12\log 0.8-\frac18\log 0.2-\frac18\log 1-\frac18\log\frac12-\frac18\log\frac12=0.7012$.*

### 链式法则 (Chain Rule) { #s44 }
<span id="s45"></span>

![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 44–45 页原图（逐步展示）"
    ![L06 Slide 44](../assets/slides/L06/s044.jpg){ .slide loading=lazy }
    ![L06 Slide 45](../assets/slides/L06/s045.jpg){ .slide loading=lazy }

$$
H(X,Y)=H(X)+H(Y\mid X)
$$

$$
H(X_1,\dots,X_{k-1},X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})
$$

$k$ 变量版即把 $(X_1,\dots,X_{k-1})$ 看成一个变量套两变量版；反复展开：

$$
H(X_1,\dots,X_k)=H(X_1)+H(X_2\mid X_1)+H(X_3\mid X_1,X_2)+\cdots+H(X_k\mid X_1,\dots,X_{k-1})
$$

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
    **思路**：从联合熵的定义出发，把 $p(x,y)$ 拆成 $p(x)\,p(y\mid x)$，对数拆成两项，两项分别凑成 $H(X)$ 和 $H(Y\mid X)$。用到上一题列出的三条规则：

    - ①（rule 1）$p(y\mid x)=\dfrac{p(x,y)}{p(x)}$，即 $p(x,y)=p(x)\,p(y\mid x)$；
    - ②（rule 2）$\log(AB)=\log A+\log B$；
    - ③（rule 3）$\sum_{y\in B}p(x,y)=p(x)$。

    **证明**

    $$
    \begin{aligned}
    H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y) &&\text{(by Def}^{\text{n}}\text{)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log\big[p(x)\cdot p(y\mid x)\big] &&\text{(by rule 1)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\big[\log p(x)+\log p(y\mid x)\big] &&\text{(by rule 2)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=-\sum_{x\in A}p(x)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x) &&\text{(by rule 3)}\\
    &=H(X)+H(Y\mid X) &&\text{(by Def}^{\text{n}}\text{)}
    \end{aligned}
    $$

    - 第 2 行：只替换**对数里面**的 $p(x,y)$，前面的权重不动；
    - 第 5 行：$\log p(x)$ 与 $y$ 无关，提到内层求和外：$\sum_x\big(\sum_y p(x,y)\big)\log p(x)$，再由 ③ 换成 $p(x)$；
    - 第 6 行：第一项是 $H(X)$；第二项是 $H(Y\mid X)$ 的双重求和形式（上一题刚证）。证毕。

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

!!! warning "易错点"
    - $p(x,y)=p(x)\,p(y\mid x)$ 是条件概率的**定义**，不需要也不能假设 $X$、$Y$ 独立；写成 $p(x,y)=p(x)p(y)$ 就错了。
    - 第 5 行要说明用了 $\sum_y p(x,y)=p(x)$（边缘概率），否则第一项凑不成 $H(X)$。

## 方法二（下）：算法——向下封闭性质与 Apriori { #sec-1-entropy-algorithm }

### 性质（引理）：good clustering 向下封闭 { #s47 }

![L06 Slide 47](../assets/slides/L06/s047.jpg){ .slide loading=lazy }

> **Lemma: If a k-dimensional subspace $X_1,\dots,X_k$ has good clustering, then each of the (k−1)-dimensional projections of this space has also good clustering.**

**证明**：已知 $H(X_1,\dots,X_k)\le\omega$。对投影 $X_1,\dots,X_{k-1}$：

$$
\begin{aligned}
H(X_1,\dots,X_{k-1})&\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})\quad(\text{conditional entropy}\ge 0)\\
&=H(X_1,\dots,X_k)\quad(\text{chain rule})\\
&\le\omega\quad(\text{given})
\end{aligned}
$$

所以 $X_1,\dots,X_{k-1}$ 也 good clustering。去掉其他 $X_j$ 时把它换到最后即可（联合熵与顺序无关）。

!!! tip "考点"
    **证明题标准答法（English）：**
    
    *Proof. Since $X_1,\dots,X_k$ has good clustering, $H(X_1,\dots,X_k)\le\omega$. Consider any $(k-1)$-dimensional projection; without loss of generality, let it be $X_1,\dots,X_{k-1}$. Since conditional entropy is non-negative, $H(X_k\mid X_1,\dots,X_{k-1})\ge 0$. By the chain rule,*
    
    $$
    H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})=H(X_1,\dots,X_k)\le\omega
    $$
    
    *Hence $X_1,\dots,X_{k-1}$ also has good clustering.* $\blacksquare$
    
    两步缺一不可：*conditional entropy is non-negative*（第一个 $\le$）；*chain rule*（等号）。

!!! warning "易错点"
    方向是**高维好 ⇒ 低维好**，反之不成立（$H(X)=H(Y)=0.15$ 且独立时 $H(X,Y)=0.3>0.2$），候选仍要真的算熵。

### ✍️ 练习 · 历年作业 HW2 Q3 (B03) · 子空间越大，越不容易有好聚类（证明） { #PHW2-Q3 }

<span class="src src-hwpast">历年作业 HW2 Q3 (B03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[用单元格密度定义子空间的熵](#s37)、[Good clustering 的定义：H ≤ ω](#s38)、[链式法则 (Chain Rule)](#s44)、[性质（引理）：good clustering 向下封闭](#s47)

!!! question "题目（原文）"
    Consider the entropy-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2.

    (a) Is the following statement true? If yes, please give a formal proof. If no, please give a counter example.

    "When the size of the subspace is larger, it is less likely or equally likely that the subspace has a good clustering."

??? success "分步解析与答案"
    **思路**：good clustering 的条件是 $H\le\omega$。只要证明"**子空间越大，熵越大（至少不变小）**"，即对 $S'\subset S$ 有 $H(S')\le H(S)$，那么大子空间满足 $H\le\omega$ 的难度就只会更大，命题成立。官方解答**直接用单元格密度**证明（不用链式法则）。

    **官方答案：Yes.** 证明如下。

    **设定**

    - 子空间 $S$ 的大小为 $k$，含有数据点的单元有 $s$ 个：$u_1,u_2,\dots,u_s$，单元 $u_i$ 的密度为 $d_i$（$i\in[1,s]$）。
    - 子空间 $S'$ 的大小为 $k'$，$k'<k$ 且 $S'\subset S$；含有数据点的单元有 $s'$ 个：$u_1',\dots,u_{s'}'$，密度为 $d_i'$。注意 $s'\le s$。

    **关键观察**：对 $S'$ 的每个单元 $u_i'$，存在 $S$ 中的一组单元 $X_i$，使得 $u_i'$ 里的数据点**恰好等于** $X_i$ 中所有单元的数据点之和。所以

    $$
    d_i'=\sum_{u_j\in X_i}d_j
    $$

    又因为 $d_i'\ge d_j$（对每个 $u_j\in X_i$），且 $d_i',d_j\le 1$，所以 $\log d_i'\ge\log d_j$。

    **熵的比较**

    $$
    \begin{aligned}
    \text{Entropy of }S'&=-\sum_{u_i'}\big(d_i'\log d_i'\big)\\
    &=-\sum_{u_i'}\Big(\big(\sum_{u_j\in X_i}d_j\big)\log d_i'\Big)\\
    &=-\sum_{u_i'}\Big(\sum_{u_j\in X_i}\big(d_j\cdot\log d_i'\big)\Big)\\
    &\le-\sum_{u_i'}\Big(\sum_{u_j\in X_i}\big(d_j\cdot\log d_j\big)\Big)\\
    &=-\sum_{u_j}d_j\log d_j\\
    &=\text{Entropy of }S
    \end{aligned}
    $$

    即 $S'$ 的熵 $\le$ $S$ 的熵。

    **逐步解释**

    - **"恰好等于一组单元的并"**：$S'$ 少了几个维度。$S$ 里的一个格子投影到 $S'$ 上，只会落进 $S'$ 的某一个格子；反过来，$S'$ 的一个格子 $u_i'$ 就是 $S$ 中"在 $S'$ 那几维上取同样区间"的所有格子拼起来。例如 Ex.4 的数据里，$\{X\}$ 的单元 X2（密度 0.4）$=$ $\{X,Z\}$ 中 (X2, Z1) 0.1 + (X2, Z3) 0.2 + (X2, Z4) 0.1。
    - **第 4 行（唯一的不等号）**：$\log d_i'\ge\log d_j$，两边乘以 $-d_j\le 0$，不等号反向：$-d_j\log d_i'\le-d_j\log d_j$。逐项相加即得。直观上，大格子的密度更大，"惊讶程度" $-\log d$ 更小。

    **回到命题**：$S'\subset S\Rightarrow H(S')\le H(S)$。如果大子空间 $S$ good clustering（$H(S)\le\omega$），它的小子空间一定也是；反过来，小子空间是 good 的，大子空间却可能不是。所以子空间越大，满足 $H\le\omega$ 的可能性**更小或相等**，命题为真。

    !!! info "另一种证法（链式法则）"
        也可以用链式法则：把 $S$ 的维度分成 $S'$ 和其余维度 $R$，则

        $$
        H(S)=H(S')+H(R\mid S')\ge H(S')
        $$

        因为条件熵非负。两种证法都可以。

    **最终答案**：True。对任意 $S'\subset S$，$H(S')\le H(S)$，所以子空间越大越不容易（或同样容易）满足 $H\le\omega$。

    **考场标准答法（English）**

    *Yes. Consider a subspace S of size k with s units containing data points, $u_1,\dots,u_s$, where $u_i$ has density $d_i$. Consider a subspace $S'\subset S$ of size $k'<k$ with $s'$ units containing data points, $u_1',\dots,u_{s'}'$, with densities $d_i'$ ($s'\le s$). For each unit $u_i'$ of $S'$, there is a set $X_i$ of units of S such that the data points in $u_i'$ are exactly the data points of all units in $X_i$, so $d_i'=\sum_{u_j\in X_i}d_j$. Hence $d_i'\ge d_j$ and $\log d_i'\ge\log d_j$ for all $u_j\in X_i$. Then*

    $$
    \begin{aligned}
    H(S')&=-\sum_{u_i'}d_i'\log d_i'=-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_i'\\
    &\le-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_j=-\sum_{u_j}d_j\log d_j=H(S)
    \end{aligned}
    $$

    *Since good clustering requires $H\le\omega$ and the entropy of a larger subspace is at least that of its subspaces, a larger subspace is less likely or equally likely to have a good clustering.*

!!! warning "易错点"
    - 不等号的方向：$\log d_i'\ge\log d_j$ 乘以负数 $-d_j$ 后变成 $\le$，写错方向整个证明就反了。
    - 题目要 *formal proof*，不能只举例子说明"维数多了格子多了"。可以用官方的密度证法，也可以用链式法则 + 条件熵非负，两种都要写完整。
    - 结论要落回题目：熵越大越难满足 $H\le\omega$，所以 *less likely or equally likely*。

### 用 Apriori 找出所有低熵子空间 { #s48 }

![L06 Slide 48](../assets/slides/L06/s048.jpg){ .slide loading=lazy }

**Suppose we want to find sub-spaces with entropy <= 0.2**；**We can make use of apriori approach to solve the problem.**（依据：引理。）

**对应关系表**

| Apriori（关联规则） | 熵方法 | 稠密单元法（对比） |
|---|---|---|
| 项 (item) | **一个维度**，如 Age | 一个维度上的**一个区间**，如 A3 |
| $k$ 项集 | $k$ 维子空间（$k$ 个维度的集合） | $k$ 维单元 |
| 频繁：support $\ge$ min_sup | good clustering：$H\le\omega$ | 稠密：density $\ge T$ |
| $L_k$ | 所有 good 的 $k$ 维子空间 | 所有 $k$ 维稠密单元 |
| 计数步骤 | 扫描数据，数候选子空间**每个格子**的点，算出该子空间的熵 | 扫描数据，数候选单元的点 |

**算法步骤**：

1. $H(X_i)\le\omega$ 的维度得 $L_1$；
2. 逐层 Candidate Generation（Join + Prune）+ Counting 得 $L_k$，直到为空；
3. 输出 $L_1\cup L_2\cup\cdots$，再在这些子空间里用 k-means 等找簇。

!!! warning "易错点"
    - 熵方法的"项"是**整个维度**，稠密单元法是**区间**。
    - 熵方法只输出**哪些子空间**聚类良好，不直接给簇。

### 熵方法的 Apriori 例子：先算一维子空间的熵 { #s49 }

![L06 Slide 49](../assets/slides/L06/s049.jpg){ .slide loading=lazy }

$\omega=0.2$：**H(Age) = 0.12，H(Income) = 0.08**（示意值），都 $\le 0.2$ → $L_1=\{\{\text{Age}\},\{\text{Income}\}\}$，下一层候选为 $\{\text{Age},\text{Income}\}$。

!!! warning "易错点"
    先把坐标映射到区间：[1,10]、[11,20]、[21,30]、[31,40] 中 11 属第 2 个、21 属第 3 个区间。

### 熵方法的 Apriori 流程：候选生成 + 好子空间生成 { #s50 }
<span id="s51"></span>

![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

??? abstract "查看第 50–51 页原图（逐步展示）"
    ![L06 Slide 50](../assets/slides/L06/s050.jpg){ .slide loading=lazy }
    ![L06 Slide 51](../assets/slides/L06/s051.jpg){ .slide loading=lazy }

Size $k$ subspace Generation = **Candidate Generation**（Join + Prune）+ **Good Subspace Generation**（Counting）：

1. **Join**：$L_{k-1}$ 中前 $k-2$ 维相同的两个子空间合并，如 $\{A,B\}$、$\{A,C\}$ → $\{A,B,C\}$。
2. **Prune**：有一个 $(k-1)$ 维投影不在 $L_{k-1}$ 就删（引理逆否：投影熵 $>\omega$ ⇒ 整体熵 $>\omega$）。
3. **Counting**：扫描数据数每个格子得 $d(x)$，算联合熵，$\le\omega$ 进入 $L_k$。

!!! tip "考点：历年 Final 的标准题型（2019 Final Q9(b)，2020、2022 Final 也有同类题）"
    10 个三维点 $(X,Y,Z)$，每维 [1,40] 切 4 个区间，$\omega=2.0$，"Find all subspaces containing good clusters. Please show your steps."。官方骨架：

    1. 把每个点映射到格子，例如 $(12,11,21)\to(X2,Y2,Z3)$。
    2. **Size 1**：$H(X)=H(Y)=H(Z)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0$，所以 $L_1=\{\{X\},\{Y\},\{Z\}\}$。
    3. **Size 2**：$C_2=\{XY,XZ,YZ\}$。算得 $H(XY)=1.52$，$H(XZ)=H(YZ)=-4(0.1\log 0.1)-3(0.2\log 0.2)=2.72>2.0$，所以 $L_2=\{XY\}$。
    4. **Size 3**：$C_3=\varnothing$。$L_2$ 只有一个元素，无法 join；即使硬造出 XYZ，它的投影 XZ、YZ 也不在 $L_2$ 里，会被 prune。
    5. 答案：$\{X\},\{Y\},\{Z\},\{X,Y\}$。

    核对：$-0.4\log_2 0.4=0.5288$，$-0.2\log_2 0.2=0.4644$，$-0.1\log_2 0.1=0.3322$；$2(0.5288)+0.4644\approx 1.52$，$4(0.3322)+3(0.4644)\approx 2.72$。$H(XY)=H(X)$ 因为 X 的区间决定 Y 的区间，$H(Y\mid X)=0$。

    **English answer template**：*"For size 1, H(X) = …, H(Y) = …, H(Z) = …, all ≤ ω, so L1 = {…}. Candidate generation (join and prune): C2 = {…}. Counting step: H(XY) = … ≤ ω, H(XZ) = … > ω, … Thus L2 = {…}. C3 = ∅. Therefore, the subspaces with good clustering are …"*

!!! warning "易错点"
    - Counting 对候选子空间**每个格子**数点再算熵。
    - 小数位按题目要求（2019 保留 2 位）。
    - 题目写 "entropy < threshold" 时以题目为准，等于阈值时写明比较方式。

### 找到低熵子空间后，再用现有方法找真正的簇 { #s52 }

![L06 Slide 52](../assets/slides/L06/s052.jpg){ .slide loading=lazy }

- **After finding the subspaces with entropy <= 0.2,**
- **We can find the real clusters by existing methods (e.g., k-mean) in each of the subspaces found.**

两阶段：① 熵 + Apriori 选子空间；② 投影到每个选中的子空间，跑 k-means 等找簇。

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

    **英文表述**（比较题直接用）：*Dense unit-based method — advantage: it can find the clusters (w.r.t. subspaces) directly; disadvantage: it is inefficient if we are only interested in finding the subspaces (without clusters). Entropy-based method — advantage: it is efficient if we are only interested in finding the subspaces; disadvantage: it cannot find the clusters directly (we need an existing method such as k-means afterwards).*

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q5 · 熵方法找出所有好子空间（ω = 2.0） { #EX26-7Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q5（7 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[用单元格密度定义子空间的熵](#s37)、[Good clustering 的定义：H ≤ ω](#s38)、[性质（引理）：good clustering 向下封闭](#s47)、[熵方法的 Apriori 流程：候选生成 + 好子空间生成](#s50)

!!! info "此题与历年 Final 同题"
    此题与 **历年 Final 2019 Q9(b)** 相同（同样的 10 个三维点、同样的网格、熵阈值同为 2.0，问法都是 "Find all subspaces containing good clusters"），完整题目与解析见 [Final 2019 Q9(b)](../papers/final-2019.md#q9b)。

    [2020 Final Q8](../papers/final-2020.md#q8)、[2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(ii) 用同一组数据，只问 {X, Y}、{X, Z} 两个子空间。数据与本页 [Ex.4 Q1](#EX26-30Sept-1) 相同，点到单元的映射表可以直接拿来用。

??? success "2026 课上老师解答要点（7 Oct）"
    $\omega=2.0$，对数以 2 为底。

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

    数值核对：$-0.4\log_2 0.4=0.5288$，$-0.2\log_2 0.2=0.4644$，$-0.1\log_2 0.1=0.3322$，所以 $2(0.5288)+0.4644=1.522$，$4(0.3322)+3(0.4644)=2.722$。

!!! warning "易错点"
    - 最终答案要列出**所有大小**的好子空间（$L_1\cup L_2$），不是只写最大的 {X, Y}。
    - 计数步骤要对候选子空间的**每一个格子**数点再算熵；条件是 $H\le\omega$（熵越小越好）。
    - 作答时沿用老师的步骤名：*Candidate Generation (Join / Prune Step)*、*Good Subspace Generation (Counting Step)*。

## 方法三：基于变换的方法——KL 变换 { #sec-2-kl-transform }

### KL 变换：把数据变换到新的维度 { #s54 }

![L06 Slide 54](../assets/slides/L06/s054.jpg){ .slide loading=lazy }

- **Karhunen-Loeve Transform**。
- **The two previous approaches find the sub-space in the original dimensions.**
- **KL-Transform "transforms" the data points from the original dimensions into other dimensions.**

!!! tip "考点"
    *Q: What is the difference between the KL-transform method and the other two subspace clustering methods?*

    *A: The dense unit-based method and the entropy-based method find subspaces formed by the **original dimensions**. The KL-transform **transforms** the data points from the original dimensions into **other (new) dimensions**, each of which is a linear combination of the original dimensions, and then finds the subspace in the transformed space.*

!!! quote "2026 课上老师补充（7 Oct）"
    点带斜着时原始维度都看不出簇；转轴后投影到垂直点带的 $Y_2$（**最小特征值**）上点挤在一起。

    **英文表述**：*The dense unit-based and entropy-based methods only find subspaces formed by the original dimensions. If the data points lie along a slanted line, no original dimension shows a cluster. The KL-transform transforms the points into new dimensions; after projecting onto the new axis perpendicular to the line (the direction with the smallest spread), the points become very close and form a cluster.*

### KL 变换的输入与输出：L 维 → K 维 { #s55 }
<span id="s56"></span>

![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }

??? abstract "查看第 55–56 页原图（逐步展示）"
    ![L06 Slide 55](../assets/slides/L06/s055.jpg){ .slide loading=lazy }
    ![L06 Slide 56](../assets/slides/L06/s056.jpg){ .slide loading=lazy }

**L-dimensional vectors** → **K-L transform** → **K-dimensional vectors**（$L$：原维数，$K<L$：保留维数；例 $L=2\to K=1$）。

!!! warning "易错点"
    "K-L" 是人名首字母，与维数 $K$、$L$ 无关。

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

$x_i^{(n)}$：第 $n$ 个点的第 $i$ 维；$Y$：$L\times N$，每**列**一个中心化后的点。$\Sigma$ 对称，对角线为各维方差，非对角线为协方差。

!!! warning "易错点"
    - Step 4 **降序**，Step 6 保留**最小** $K$ 个特征值的分量，即排序后**最后** $K$ 个（课件 $\{y_1,\dots,y_K\}$ 只表示 K 个值）。
    - 与 PCA（保留最大特征值）相反。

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
    **先抓住整道题的主线**：课上稠密单元法能用 Apriori，靠的是向下封闭性质——**若子空间 $S$ 中有稠密单元，则每个 $S'\subseteq S$ 中也有稠密单元**（高维稠密 ⇒ 低维投影稠密）。(c)(d) 都是在问：改了阈值或网格以后，这个性质还在不在？在，就能用 Apriori；不在，举一个"高维稠密、低维不稠密"的反例即可。官方反例都用**点数**代替密度（"in count instead of density"），更直观。

    ---

    **(a) 官方答案：No.**

    **反例**：原坐标系里有 4 个点，阈值设为 4（个点）。

    ```text
    原坐标系 (x, y)                         新坐标系 (x', y')（KL 变换后，不做 Step 6）
     y                                       y'
     +---------+---------+                   +---------+---------+
     |         |   o  o  |                   |         |         |
     |         |         |                   |         |         |
     +---------+---------+                   +---------+---------+
     |  o  o   |         |                   |  o   o  |  o   o  |   ← 4 个点 y' 值相同
     |         |         |                   |         |         |
     +---------+---------+ x                 +---------+---------+ x'
    ```

    - **原坐标系**：4 个点沿左下到右上的对角线分布，左下格 2 个、右上格 2 个。二维里没有哪个格子有 4 个点；投影到 $x$ 上左右各 2 个，投影到 $y$ 上上下也各 2 个。**任何子空间都找不到簇，涉及的网格单元数 = 0。**
    - **新坐标系**：KL 变换把一根轴 $x'$ 转到对角线方向，另一根轴 $y'$ 垂直于它。4 个点的 $y'$ 值**完全相同**，在 $x'$ 方向上左右各 2 个。于是在一维子空间 $\{y'\}$ 上，4 个点全落在同一个单元里，达到阈值 4，用同样的阈值可以找到**1 个**网格单元。
    - 所以新坐标系下所有簇涉及的网格单元总数（1）**大于**原坐标系（0），"总是更小"不成立。

    **为什么会这样**：KL 变换会让一根新轴对准**方差最小**的方向。这里点在 $y'$ 方向上方差为 0，全部挤进一个单元，反而**多出**了稠密单元。

    ---

    **(b) 官方答案**

    When the size of the subspace is larger, the no. of grid units is larger. The probability that a grid unit contains a sufficient number of points is smaller.

    **展开解释**：大小为 $k$ 的子空间有 $c^k$ 个单元，随 $k$ **指数增长**；点数不变，平均每格只有总数的 $1/c^k$，固定阈值在高维越来越难达到。

    ---

    **(c)(i) 官方答案：No.**

    取 $T_2=4$、$T_1=5$（用点数代替密度）。因为 $T_2<T_1$，Condition 1 成立。

    ```text
    二维子空间 {x, y}（阈值 T2 = 4）           一维子空间 {x}（阈值 T1 = 5）
     y
     +---------+---------+
     |         |  o  o   |                     |---------|--o--oo--o-|
     |         |  o  o   |                          左单元      右单元：4 个点
     +---------+---------+
     |         |         |
     |         |         |
     +---------+---------+ x
     右上格：4 个点 ≥ T2 = 4 → 稠密           右单元：4 个点 < T1 = 5 → 不稠密
    ```

    子空间 $\{x,y\}$ 中有稠密单元（右上格），子空间 $\{x\}$ 中却没有。Apriori 会因为 $\{x\}$ 没有稠密单元而把 $\{x,y\}$ 剪掉，漏掉正确答案，所以**不能**用。

    **本质原因**：投影只保证"低维单元的点数 $\ge$ 高维单元的点数"，但 Condition 1 让低维阈值**更高**，点数多了一点也可能还是够不上。

    ---

    **(c)(ii) 官方答案：$\alpha=1$.**

    - $\alpha=1$ 时 $T_i=T_{i+1}$，就是 Condition 2（课上讲的情况），可以用 Apriori-like 算法。
    - 反证：若 $\alpha$ 比 1 稍大一点，例如 $\alpha=\frac54$，取 $T_2=4$、$T_1=\alpha T_2=5$。用 (c)(i) 的同一个例子：$\{x,y\}$ 中有稠密单元，$\{x\}$ 中却没有。所以任何 $\alpha>1$ 都不行。
    - 题目规定 $\alpha\ge 1$，所以能用 Apriori 的**最大**（其实也是唯一）取值是 $\alpha=1$。

    ---

    **(d) 官方给出两种都可接受的答案**

    **先读懂设定**：每个子空间都用**同样多**的单元 $N$，阈值固定为 $T$。例如 $N=4$：二维子空间是 2×2 = 4 个格子（每维 2 段），一维子空间也是 4 个格子（这一维切 4 段）。所以**维数越低，每一维切得越细**。

    **Option 1：No.**

    反例：$T=4$（点数），$N=4$。

    ```text
    二维 {x, y}：N = 4（每维 2 段），T = 4       一维 {x}：N = 4（切 4 段），T = 4
     +---------+---------+
     |         | oo   oo |                       |-----|-----|-oo--|-oo--|
     +---------+---------+                          1     2     3     4
     |         |         |
     +---------+---------+
     右上格 4 个点 → 稠密                         第 3、4 段各 2 个点 → 都不稠密
    ```

    右上格里 2 个点靠左、2 个点靠右。到了一维，右上格对应的 $x$ 范围被切成第 3、4 两段，每段只有 2 个点。$\{x,y\}$ 中有稠密单元，$\{x\}$ 中却没有。

    **Option 2：Yes**（在所有维度上使用相同的单元长度的前提下）。

    和 Option 1 不同，可以这样改造 Apriori：**在低维里，用两个相邻的常规单元合并成的"大单元"**。例如左边是二维子空间、右边是一维子空间，在一维里把最左边两个常规单元合并成一个大单元、最右边两个合并成一个大单元：

    ```text
    合并前：|-----|-----|-oo--|-oo--|      合并后：|-----------|---oo---oo-|
              1     2     3     4                    大单元 1     大单元 2：4 个点 → 稠密
    ```

    这样一维里就有两个大单元，所有 4 个点都在右边的大单元里。变换之后有如下性质：

    > If a grid in (k+1)-dimension space is dense, then a larger grid (formed from two adjacent regular grids) in any k-subset of (k+1)-dimension is also dense.

    有了这个性质，Apriori 算法仍然适用。

    **最终答案**：(a) No（给出上面的反例）；(b) 单元数 $c^k$ 指数增长，每个单元点数够阈值的概率变小；(c)(i) No；(c)(ii) $\alpha=1$；(d) Option 1：No（反例），或 Option 2：Yes（低维合并相邻单元后性质成立），任选一种并说明理由。

    **考场标准答法（English）**

    *(a) No. Counter example: 4 points lie on a diagonal line in a 2 × 2 grid (2 in the lower-left cell and 2 in the upper-right cell), and the threshold is 4 points. In the original coordinate system, no unit in any subspace contains 4 points, so no grid unit is involved in any cluster. In the new coordinate system, all 4 points have the same y′ value, so we can find one dense grid unit on the 1-dimensional axis y′ with the same threshold. Thus, the total number of grid units involved in all clusters based on the new coordinate system is greater than that based on the original one.*

    *(b) When the size of the subspace is larger, the number of grid units ($c^k$) is larger, so the probability that a grid unit contains a sufficient number of points is smaller.*

    *(c)(i) No. The Apriori-like algorithm is valid only if: whenever there is a dense unit w.r.t. a subspace S, there is a dense unit w.r.t. every subspace S′ ⊆ S. Counter example: $T_2=4$, $T_1=5$ (in counts), so Condition 1 holds. 4 points lie in the upper-right cell of the 2-D grid {x, y}, which is dense. In subspace {x}, the right unit contains these 4 points only, and 4 < 5, so it is not dense. There is a dense unit in {x, y} but not in {x}.*

    *(c)(ii) α = 1. α = 1 corresponds to Condition 2, under which the Apriori-like algorithm works. If α is slightly larger than 1, e.g., α = 5/4 with $T_2=4$ and $T_1=5$, the same example has a dense unit in {x, y} but not in {x}. Hence the greatest α is 1.*

    *(d) No. Counter example with T = 4 and N = 4: 4 points lie in the upper-right cell of the 2-D grid {x, y}, so it is dense; in the 1-D subspace {x} (4 units), these points are split 2 and 2 into two units, so no unit is dense. There is a dense unit in {x, y} but not in {x}. (Alternatively — Yes: in lower dimensions we merge adjacent regular grids into larger grids, so that if a grid in (k+1)-dimension space is dense, a larger grid in any k-subset is also dense, and the Apriori algorithm still applies.)*

!!! warning "易错点"
    - (a) 问的是"**总是**更小吗"，只要一个反例就能答 No；注意题目说**不做 Step 6**，所有新维度都保留。
    - (c)(i) Apriori 需要的性质是对**每个**子集 $S'\subseteq S$ 都成立；反例要同时说明 Condition 1 成立（$T_2<T_1$）。
    - (d) 两种答案官方都接受：答 No 要给反例；答 Yes 要说清"低维合并相邻单元"以及合并后成立的性质。

## KL 变换完整算例：四个二维点降到一维 { #sec-2-kl-worked-example }

### 算例总览：四个二维点变成四个一维值 { #s58 }

![L06 Slide 58](../assets/slides/L06/s058.jpg){ .slide loading=lazy }

$L=2$、$K=1$：

| 输入（2 维） | 输出（1 维） |
|---|---|
| (3, 3) | (0) |
| (0, 2) | (−1.41) |
| (−1, −1) | (0) |
| (2, 0) | (1.41) |

(3,3)、(−1,−1) 与均值 (1,1) 在 ↗ 直线 $x_1=x_2$ 上（特征值 4，散得开）；(0,2)、(2,0) 在与之垂直的 ↘ 直线 $x_1+x_2=2$ 上（特征值 1，散得窄）。输出即各点在 ↘ 方向的坐标。

### Step 1（上）：求每一维的均值 { #s59 }
<span id="s60"></span>

![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L06 Slide 59](../assets/slides/L06/s059.jpg){ .slide loading=lazy }
    ![L06 Slide 60](../assets/slides/L06/s060.jpg){ .slide loading=lazy }

**Step 1**：

$$
\text{mean vector}=\Big(\frac{3+0+(-1)+2}{4},\ \frac{3+2+(-1)+0}{4}\Big)=(1,\,1)
$$

### Step 1（下）：每个点减去均值向量 { #s61 }
<span id="s62"></span>

![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }

??? abstract "查看第 61–62 页原图（逐步展示）"
    ![L06 Slide 61](../assets/slides/L06/s061.jpg){ .slide loading=lazy }
    ![L06 Slide 62](../assets/slides/L06/s062.jpg){ .slide loading=lazy }

Step 1 后半 "find $\{x_1-e_1,\dots,x_L-e_L\}$"：

| 数据 | 原坐标 | difference from mean vector |
|---|---|---|
| data 1 | (3, 3) | **(2, 2)** |
| data 2 | (0, 2) | **(−1, 1)** |
| data 3 | (−1, −1) | **(−2, −2)** |
| data 4 | (2, 0) | **(1, −1)** |

自查：每一维之和为 0。

### Step 2：协方差矩阵 Σ { #s63 }
<span id="s64"></span><span id="s65"></span><span id="s66"></span>

![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }

??? abstract "查看第 63–66 页原图（逐步展示）"
    ![L06 Slide 63](../assets/slides/L06/s063.jpg){ .slide loading=lazy }
    ![L06 Slide 64](../assets/slides/L06/s064.jpg){ .slide loading=lazy }
    ![L06 Slide 65](../assets/slides/L06/s065.jpg){ .slide loading=lazy }
    ![L06 Slide 66](../assets/slides/L06/s066.jpg){ .slide loading=lazy }

**Step 2**：4 个差向量**按列**排成矩阵 $Y$，$\Sigma=\frac{1}{4}YY^{T}$：

$$
Y=\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}
$$

$$
\Sigma=\frac{1}{4}YY^{T}=\frac{1}{4}\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}\begin{bmatrix}2&2\\-1&1\\-2&-2\\1&-1\end{bmatrix}=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}
$$

$YY^{T}$：对角 $4+1+4+1=10$，非对角 $4-1+4-1=6$，除以 4 得 5/2、3/2。协方差 $>0$，数据沿 ↗ 分布。

!!! warning "易错点"
    - **按课件除以 $N$**（2026 HW2 官方同），不是 $N-1$；除以 $N-1$ 特征向量不变但中间数字对不上。
    - $Y$ 每**列**一个点，用 $YY^{T}$；若点按行排成 $Z$，用 $\frac{1}{N}Z^{T}Z$。
    - 用**中心化后**的差向量，不是原始坐标。

### Step 3（上）：解特征方程求特征值 { #s67 }
<span id="s68"></span>

![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }

??? abstract "查看第 67–68 页原图（逐步展示）"
    ![L06 Slide 67](../assets/slides/L06/s067.jpg){ .slide loading=lazy }
    ![L06 Slide 68](../assets/slides/L06/s068.jpg){ .slide loading=lazy }

**Step 3**：Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths.

$$
\begin{vmatrix}5/2-\lambda&3/2\\3/2&5/2-\lambda\end{vmatrix}=0
$$

$$
\begin{aligned}
(5/2-\lambda)^2-(3/2)^2&=0\\
25/4-5\lambda+\lambda^2-9/4&=0\\
4-5\lambda+\lambda^2&=0\\
(\lambda-4)(\lambda-1)&=0\\
\lambda=4\quad&\text{or}\quad\lambda=1
\end{aligned}
$$

检验：$4+1=5$ = 迹，$4\times 1=4$ = 行列式。

### Step 3（中）：λ = 4 的单位特征向量 { #s69 }
<span id="s70"></span>

![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }

??? abstract "查看第 69–70 页原图（逐步展示）"
    ![L06 Slide 69](../assets/slides/L06/s069.jpg){ .slide loading=lazy }
    ![L06 Slide 70](../assets/slides/L06/s070.jpg){ .slide loading=lazy }

**When $\lambda=4$**，解 $(\Sigma-4I)\mathbf{x}=\mathbf{0}$。

$$
\begin{bmatrix}5/2-4&3/2\\3/2&5/2-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}-3/2&3/2\\3/2&-3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

$x_1=x_2$，通解 $(a,a)$。**We choose the eigenvector of unit length**：$a=\sqrt{1/2}$（$=\frac{\sqrt{2}}{2}$，官方写法）：

$$
\boldsymbol{\phi}_1=\begin{bmatrix}\sqrt{1/2}\\\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\0.7071\end{bmatrix}
$$

!!! warning "易错点"
    - $(-\sqrt{1/2},-\sqrt{1/2})$ 也可，但结果符号翻转；按课件习惯让第一个分量取正。
    - 必须单位化：用 $(1,1)$ 会把坐标放大 $\sqrt{2}$ 倍。

### Step 3（下）：λ = 1 的单位特征向量 { #s71 }
<span id="s72"></span><span id="s73"></span>

![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 71–73 页原图（逐步展示）"
    ![L06 Slide 71](../assets/slides/L06/s071.jpg){ .slide loading=lazy }
    ![L06 Slide 72](../assets/slides/L06/s072.jpg){ .slide loading=lazy }
    ![L06 Slide 73](../assets/slides/L06/s073.jpg){ .slide loading=lazy }

**When $\lambda=1$**：

$$
\begin{bmatrix}5/2-1&3/2\\3/2&5/2-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}3/2&3/2\\3/2&3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

$x_1=-x_2$，通解 $(a,-a)$，单位化 $a=\sqrt{1/2}$：

$$
\boldsymbol{\phi}_2=\begin{bmatrix}\sqrt{1/2}\\-\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\-0.7071\end{bmatrix}
$$

$\boldsymbol{\phi}_1\perp\boldsymbol{\phi}_2$（$\Sigma$ 对称），KL 变换即坐标系旋转（可能带一次翻转）。$\boldsymbol{\phi}_1$ 指向 ↗，$\boldsymbol{\phi}_2$ 指向 ↘。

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

**Step 5: Transform the given L-dimensional vectors by eigenvector matrix.**

$$
Y=\Phi^{T}X,\qquad Y=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}X
$$

本例 $\Phi^{T}=\Phi$ 只是巧合。$\Phi^{T}$ 每**行**是一个单位特征向量，$y_i$ 即 $\mathbf{x}$ 在 $\boldsymbol{\phi}_i$ 上的投影坐标：

$$
y_1=\boldsymbol{\phi}_1\cdot\mathbf{x}=\sqrt{1/2}\,x_1+\sqrt{1/2}\,x_2,\qquad y_2=\boldsymbol{\phi}_2\cdot\mathbf{x}=\sqrt{1/2}\,x_1-\sqrt{1/2}\,x_2
$$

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

记 $s=\sqrt{1/2}$：

| $X$ | $y_1=s(x_1+x_2)$ | $y_2=s(x_1-x_2)$ | 结果 |
|---|---|---|---|
| (3, 3) | $6s=3\sqrt{2}\approx 4.24$ | $0$ | (4.24, 0) |
| (0, 2) | $2s=\sqrt{2}\approx 1.41$ | $-2s=-\sqrt{2}\approx -1.41$ | (1.41, −1.41) |
| (−1, −1) | $-2s=-\sqrt{2}\approx -1.41$ | $0$ | (−1.41, 0) |
| (2, 0) | $2s=\sqrt{2}\approx 1.41$ | $2s=\sqrt{2}\approx 1.41$ | (1.41, 1.41) |

!!! info "对中心化后的数据做变换会怎样？"
    结果整体平移 $\Phi^{T}\mathbf{e}$（本例 $y_2$ 不变，$y_1$ 平移 $\sqrt{2}$），簇结构不变。**考试按课件对原始 $X$ 变换。**

### Step 6：只保留最小特征值对应的分量 { #s82 }

![L06 Slide 82](../assets/slides/L06/s082.jpg){ .slide loading=lazy }

**Step 6: For each "transformed" L-dimensional vector, keep only the K values $\{y_1,\dots,y_K\}$ corresponding to the smallest k eigenvalues.**

$K=1$，最小特征值 $\lambda=1$ 对应 $\Phi$ 第 2 列，即保留 $y_2$：(3, 3) → **(0)**，(0, 2) → **(−1.41)**，(−1, −1) → **(0)**，(2, 0) → **(1.41)**。

**特征值 = 数据沿该特征向量方向的方差**：$y_2$ 方差 $=\frac{0^2+(-\sqrt2)^2+0^2+(\sqrt2)^2}{4}=1=\lambda_2$；$y_1$ 方差 $=\frac{8+0+8+0}{4}=4=\lambda_1$。保留最小特征值方向，点最挤，形成簇（(3,3) 与 (−1,−1) 都变成 0）。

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

!!! warning "易错点"
    - 保留**最小**特征值的分量（本例第 2 个）。
    - 先写精确值（如 $-\sqrt{2}$）再按要求保留小数（1.41、4.24）。

---

!!! quote "2026 课上老师补充（7 Oct）"
    $Y_1$ 沿 $x_2=x_1$（λ = 4），$Y_2$ 垂直、指向右下（λ = 1）：

    ```text
    Y1 轴：   ③(-1.41)        ②④(1.41)                ①(4.24)       → 散开
    Y2 轴：             ②(-1.41)   ①③(0)   ④(1.41)                  → 挤在一起（绿圈：簇）
    ```

    **英文表述**：*After the transformation, the points spread out along $Y_1$ (eigenvalue 4) but are close together along $Y_2$ (eigenvalue 1). For subspace clustering we keep the component of the smallest eigenvalue, $Y_2$, so the points become (0), (−1.41), (0), (1.41) and form a cluster.*

### ✍️ 练习 · 2026 HW2 Q2(b) · KL 变换（L = 2, K = 1）完整手算与作图 { #HW26-2-Q2b }

<span class="src src-hw26">2026 HW2 Q2(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[KL 变换的 6 个步骤](#s57)、[Step 1（上）：求每一维的均值](#s59)、[Step 2：协方差矩阵 Σ](#s63)、[Step 3（上）：解特征方程求特征值](#s67)、[Step 4：按特征值从大到小排列特征向量](#s74)、[Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX](#s76)、[Step 6：只保留最小特征值对应的分量](#s82)、[一个数据集和它的两个特征向量](#s84)、[子空间聚类（KL 变换）的目标](#s95)

!!! question "题目（原文）"
    (b) Consider the four 2-dimensional data points:

    (2, 2), (4, 4), (1, 5) and (5, 1)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1. Also, shows your results in a diagram indicating all the points in the original coordinate system and the two transformed axes.

??? success "分步解析与答案"
    **思路**：照 6 步做（先抄 6 步英文原文，再逐步代数字）。本题协方差为**负**，两个特征向量的方向与课件例子**对调**。

    **Algorithm**（官方先写出）

    1. For each dimension i, calculate the mean $e_i$ (expected value); for each L-dimensional data $\{x_1,x_2,\dots,x_L\}$, find $\{x_1-e_1,x_2-e_2,\dots,x_L-e_L\}$;
    2. Obtain the covariance matrix Σ;
    3. Find the eigenvalues and eigenvectors of Σ, choose the eigenvectors of unit lengths;
    4. Arrange the eigenvectors in descending order of eigenvalues;
    5. Transform the given L-dimensional vectors by eigenvector matrix;
    6. For each "transformed" L-dimensional vector, keep only the K values $\{y_1,y_2,\dots,y_K\}$ corresponding to the smallest K eigenvalues.

    **Step 1：均值与差向量**

    $$
    \text{mean vector}=\begin{bmatrix}\frac{2+4+1+5}{4}\\ \frac{2+4+5+1}{4}\end{bmatrix}=\begin{bmatrix}3\\3\end{bmatrix}
    $$

    | 数据 | difference from mean vector |
    |---|---|
    | (2, 2) | $(2-3,\ 2-3)=(-1,-1)$ |
    | (4, 4) | $(4-3,\ 4-3)=(1,1)$ |
    | (1, 5) | $(1-3,\ 5-3)=(-2,2)$ |
    | (5, 1) | $(5-3,\ 1-3)=(2,-2)$ |

    **Step 2：协方差矩阵**（每个差向量占 $Y$ 的一列）

    $$
    Y=\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix}
    $$

    $$
    \Sigma=\frac14YY^T=\frac14\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix}\begin{bmatrix}-1&-1\\1&1\\-2&2\\2&-2\end{bmatrix}=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\begin{bmatrix}\frac52&-\frac32\\-\frac32&\frac52\end{bmatrix}
    $$

    矩阵乘法逐项：左上 $=(-1)^2+1^2+(-2)^2+2^2=10$；右上 $=(-1)(-1)+1\cdot1+(-2)(2)+2(-2)=1+1-4-4=-6$；右下 $=1+1+4+4=10$。非对角是 $-\frac32$（**负**协方差：$x_1$ 大时 $x_2$ 倾向小，因为 (1, 5)、(5, 1) 这两个点离均值最远）。

    **Step 3：特征值与单位特征向量**

    $$
    \det\begin{bmatrix}\frac52-\lambda&-\frac32\\-\frac32&\frac52-\lambda\end{bmatrix}=0\ \Rightarrow\ \left(\frac52-\lambda\right)^2-\left(-\frac32\right)^2=0\ \Rightarrow\ \lambda=4\ \text{or}\ \lambda=1
    $$

    （$\frac52-\lambda=\pm\frac32$，所以 $\lambda=1$ 或 $4$。）

    When $\lambda=4$：

    $$
    \begin{bmatrix}\frac52-4&-\frac32\\-\frac32&\frac52-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}-\frac32&-\frac32\\-\frac32&-\frac32\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow x_1+x_2=0
    $$

    We choose the eigenvector of unit length：$\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}\end{bmatrix}$。

    When $\lambda=1$：

    $$
    \begin{bmatrix}\frac52-1&-\frac32\\-\frac32&\frac52-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}\frac32&-\frac32\\-\frac32&\frac32\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow x_1-x_2=0
    $$

    We choose the eigenvector of unit length：$\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}\end{bmatrix}$。

    **Step 4：按特征值降序排成 $\Phi$**（$\lambda=4$ 放第 1 列，$\lambda=1$ 放第 2 列）

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}
    $$

    **Step 5：$Y=\Phi^TX$**（$X$ 是**原始**点，不减均值）

    $$
    Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    即 $y_1=\frac{\sqrt2}{2}(x_1-x_2)$，$y_2=\frac{\sqrt2}{2}(x_1+x_2)$。

    | 数据 | $y_1=\frac{\sqrt2}{2}(x_1-x_2)$ | $y_2=\frac{\sqrt2}{2}(x_1+x_2)$ | 官方结果 |
    |---|---|---|---|
    | (2, 2) | 0 | $2\sqrt2\approx 2.83$ | $(0,\ 2.83)$ |
    | (4, 4) | 0 | $4\sqrt2\approx 5.66$ | $(0,\ 5.66)$ |
    | (1, 5) | $-2\sqrt2\approx -2.83$ | $3\sqrt2\approx 4.24$ | 官方印作 $(2.83,\ 4.24)$ |
    | (5, 1) | $2\sqrt2\approx 2.83$ | $3\sqrt2\approx 4.24$ | 官方印作 $(-2.83,\ 4.24)$ |

    （官方解答在 (1, 5)、(5, 1) 两行误把 $\Phi$ 当成 $\Phi^T$ 来乘，第一个分量的正负号印反了；按 $\Phi^T$ 计算应为 $(-2.83, 4.24)$ 和 $(2.83, 4.24)$。被保留的第二个分量 4.24 不受影响，最终答案不变。）

    **Step 6：只保留最小特征值（$\lambda=1$）对应的分量，即第 2 个分量**

    - (2, 2) is reduced to (2.83)；
    - (4, 4) is reduced to (5.66)；
    - (1, 5) is reduced to (4.24)；
    - (5, 1) is reduced to (4.24)。

    **作图**（题目要求：原坐标系中的所有点 + 两根变换后的轴）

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

    - 两根新轴都**过原点**（因为 $Y=\Phi^TX$ 作用在未中心化的点上，新坐标从原点量起），方向就是两个单位特征向量：$e_1=(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$（$\lambda=4$，↘）和 $e_2=(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$（$\lambda=1$，↗）。
    - (2, 2)、(4, 4) 本来就在 $e_2$ 轴上；(1, 5)、(5, 1) 沿垂线投影到 $e_2$ 轴上的**同一点** (3, 3)，坐标 $3\sqrt2\approx 4.24$。

    保留的一维坐标在 $e_2$ 轴上：

    ```text
    e2 轴：  0 ------- 2.83 (A) ------- 4.24 (C, D) ------- 5.66 (B) ----->
    ```

    **为什么说找到了簇**：沿 $e_1$ 方向（舍弃的）坐标是 $0,0,-2.83,2.83$，方差 4；沿 $e_2$ 方向（保留的）坐标是 $2.83,5.66,4.24,4.24$，方差 1，点更挤，(1, 5) 和 (5, 1) 甚至重合。

    **最终答案**：$\lambda_1=4$，$e_1=(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$；$\lambda_2=1$，$e_2=(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$；保留 $e_2$ 分量：(2, 2) → 2.83，(4, 4) → 5.66，(1, 5) → 4.24，(5, 1) → 4.24（精确值 $2\sqrt2,4\sqrt2,3\sqrt2,3\sqrt2$）。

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
    **思路**：(a) 是标准 6 步手算；(b)(c) 考你能否看出"平移、缩放、重复数据"对协方差矩阵和特征向量的影响，从而**不用重算**；(d) 与 2026 HW2 Q2(c) 完全相同。

    **(a) 官方解答**

    *Step 1*：

    $$
    \text{mean vector}=\begin{bmatrix}\frac{6+8+5+9}{4}\\ \frac{6+8+9+5}{4}\end{bmatrix}=\begin{bmatrix}7\\7\end{bmatrix}
    $$

    差向量：(6, 6) → $(-1,-1)$；(8, 8) → $(1,1)$；(5, 9) → $(-2,2)$；(9, 5) → $(2,-2)$。

    *Step 2*：

    $$
    Y=\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix},\qquad \Sigma=\frac14YY^T=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\begin{bmatrix}\frac52&-\frac32\\-\frac32&\frac52\end{bmatrix}
    $$

    *Step 3*：$\left(\frac52-\lambda\right)^2-\left(-\frac32\right)^2=0\Rightarrow\lambda=4$ 或 $\lambda=1$。$\lambda=4$：$x_1+x_2=0$，单位特征向量 $(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$；$\lambda=1$：$x_1-x_2=0$，单位特征向量 $(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$。

    *Step 4–5*：

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix},\qquad Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    | 数据 | $Y=\Phi^TX$ | Step 6：保留第 2 个分量（$\lambda=1$） |
    |---|---|---|
    | (6, 6) | $(0,\ 8.49)$ | (8.49) |
    | (8, 8) | $(0,\ 11.31)$ | (11.31) |
    | (5, 9) | $(-2.83,\ 9.90)$ | (9.90) |
    | (9, 5) | $(2.83,\ 9.90)$ | (9.90) |

    （$6\sqrt2\approx 8.49$，$8\sqrt2\approx 11.31$，$7\sqrt2\approx 9.90$，$2\sqrt2\approx 2.83$。）

    *作图*：原坐标系 0–10；(6, 6)、(8, 8) 在过原点的 45° 实线上，这条线标 "$v_{\min}=(1,1)/\sqrt2,\ \lambda_{\min}=1$"，是保留的轴；(5, 9)、(9, 5) 用一条垂直于它的虚线连接，虚线与 45° 线交于约 (7, 7)；另一条过原点的 −45° 实线标 "$v_{\max}=(1,-1)/\sqrt2,\ \lambda_{\max}=4$"。

    ---

    **(b)(i) 官方答案：$\alpha=2$，$\beta=-7$。**

    求法：用两组对应点列方程。$a(6,6)\to e(5,5)$：$5=6\alpha+\beta$；$b(8,8)\to f(9,9)$：$9=8\alpha+\beta$。相减得 $2\alpha=4$，$\alpha=2$，$\beta=5-12=-7$。核对：$c(5,9)\to(2\cdot5-7,\ 2\cdot9-7)=(3,11)=g$ ✓；$d(9,5)\to(11,3)=h$ ✓。

    **(b)(ii) 官方答案：Yes. It is possible.**

    我们有 $x_q=2x_p-7$ ……(\*)，$y_q=2y_p-7$ ……(\*\*)。把 (\*)(\*\*) 代入 (a) 的推导，容易验证得到**同一个** $\Phi$：

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix},\qquad Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    | 数据 | $Y=\Phi^TX$ | 保留第 2 个分量 |
    |---|---|---|
    | (5, 5) | $(0,\ 7.07)$ | (7.07) |
    | (9, 9) | $(0,\ 12.73)$ | (12.73) |
    | (3, 11) | $(-5.66,\ 9.90)$ | (9.90) |
    | (11, 3) | $(5.66,\ 9.90)$ | (9.90) |

    **为什么 $\Phi$ 不变（展开官方的"容易验证"）**

    - 均值变成 $2\times(7,7)-7=(7,7)$；每个差向量变成原来的 **2 倍**：$(-2,-2),(2,2),(-4,4),(4,-4)$。$\beta$（平移）在减均值时被消掉了。
    - 差向量乘 2，$\Sigma=\frac14YY^T$ 就乘 $2^2=4$：$\begin{bmatrix}10&-6\\-6&10\end{bmatrix}$，特征值变成 16 和 4（各乘 4），但**特征向量方向不变**，单位化后完全相同，排序也不变。所以 $\Phi$ 相同。
    - 有了 $\Phi$，直接对 Q 的原始点算 $\Phi^TX$ 即可：$5\sqrt2\approx 7.07$，$9\sqrt2\approx 12.73$，$7\sqrt2\approx 9.90$，$4\sqrt2\approx 5.66$。

    ---

    **(c) 官方答案：Yes. It is possible.**

    按 (a) 的步骤，用这 8 个点算出的 $\Sigma$ **和 (a) 相同**，其余步骤也都相同。答案：

    - (6, 6)（两次）is reduced to (8.49)；
    - (8, 8)（两次）is reduced to (11.31)；
    - (5, 9)（两次）is reduced to (9.90)；
    - (9, 5)（两次）is reduced to (9.90)。

    **为什么 $\Sigma$ 不变**：每个点复制一份，均值不变，仍是 (7, 7)；$YY^T$ 的每一项都变成 2 倍，但分母也从 4 变成 8，$\Sigma=\frac18\times 2\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}$，和 (a) 一样。所以 $\Phi$ 不变，每个点的结果也不变。

    ---

    **(d)** 与 2026 HW2 Q2(c) 完全相同（题干、图和官方答案都一样），完整解析见本页 [2026 HW2 Q2(c)](#HW26-2-Q2c)。官方思路：先在全空间用已有聚类方法（如 DBSCAN）找出 n 个簇，再对每个簇**分别**做 KL 变换。

    **最终答案**：(a) 均值 (7, 7)，$\Sigma=\begin{bmatrix}5/2&-3/2\\-3/2&5/2\end{bmatrix}$，$\lambda=4,1$，保留 $\lambda=1$ 的分量：8.49、11.31、9.90、9.90；(b)(i) $\alpha=2$，$\beta=-7$；(b)(ii) Yes，$\Phi$ 相同，结果 7.07、12.73、9.90、9.90；(c) Yes，结果与 (a) 相同（每个值出现两次）；(d) 见 2026 HW2 Q2(c)。

    **考场标准答法（English）**

    *(a) mean vector = (7, 7); differences: (−1,−1), (1,1), (−2,2), (2,−2); Σ = (1/4)YYᵀ = [[5/2, −3/2], [−3/2, 5/2]]; λ = 4 or 1; λ = 4: unit eigenvector (√2/2, −√2/2); λ = 1: unit eigenvector (√2/2, √2/2); Φ = [[√2/2, √2/2], [−√2/2, √2/2]]; Y = ΦᵀX: (6,6) → (0, 8.49), (8,8) → (0, 11.31), (5,9) → (−2.83, 9.90), (9,5) → (2.83, 9.90). Keeping the value of the smallest eigenvalue: (6,6) is reduced to (8.49), (8,8) to (11.31), (5,9) to (9.90), (9,5) to (9.90).*

    *(b)(i) α = 2, β = −7.*

    *(b)(ii) Yes. Since $x_q=2x_p-7$ and $y_q=2y_p-7$, substituting them into the derivation of Part (a) gives the same matrix Φ (the translation is removed by subtracting the mean, and the scaling only multiplies Σ by 4, which does not change the unit eigenvectors). Then Y = ΦᵀX: (5,5) → (0, 7.07), (9,9) → (0, 12.73), (3,11) → (−5.66, 9.90), (11,3) → (5.66, 9.90). So (5,5) is reduced to (7.07), (9,9) to (12.73), (3,11) to (9.90) and (11,3) to (9.90).*

    *(c) Yes. With the 8 points we obtain the same mean and the same covariance matrix Σ as in Part (a), so the remaining steps are the same: (6,6) (two occurrences) is reduced to (8.49); (8,8) (two occurrences) to (11.31); (5,9) (two occurrences) to (9.90); (9,5) (two occurrences) to (9.90).*

!!! warning "易错点"
    - (b)(ii) 中 $\Phi$ 不变，但**最终数值会变**（7.07 而不是 8.49），因为 Step 5 用的是 Q 的原始坐标。只说"答案和 (a) 一样"是错的。
    - (c) 重复数据：均值和 $\Sigma$（用 $\frac1N$ 归一化）都不变，所以结果完全相同。

## 为什么保留最小特征值：降维 vs 子空间聚类 { #sec-2-why-smallest-eigenvalue }

### 两个问题：为什么要做 KL 变换？为什么选最小特征值？ { #s83 }

![L06 Slide 83](../assets/slides/L06/s083.jpg){ .slide loading=lazy }

- **Why do we need to do this KL-transform?** 簇可能沿斜方向分布，原始维度看不出，要旋转坐标系。
- **Why do we choose the eigenvectors with the smallest eigenvalues?** 最小特征值方向上方差最小，投影后点最挤，形成簇（PCA 则选最大）。

### 一个数据集和它的两个特征向量 { #s84 }
<span id="s85"></span><span id="s86"></span>

![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

??? abstract "查看第 84–86 页原图（逐步展示）"
    ![L06 Slide 84](../assets/slides/L06/s084.jpg){ .slide loading=lazy }
    ![L06 Slide 85](../assets/slides/L06/s085.jpg){ .slide loading=lazy }
    ![L06 Slide 86](../assets/slides/L06/s086.jpg){ .slide loading=lazy }

**e1** 沿斜窄带：**Eigenvector with a large eigenvalue**；**e2** 垂直于带子：**Eigenvector with a small eigenvalue**。

### 两种情况：投影到 e1 还是投影到 e2 { #s87 }

![L06 Slide 87](../assets/slides/L06/s087.jpg){ .slide loading=lazy }

- **Case 1**：projected on **e1**：**It corresponds to dimension reduction.**
- **Case 2**：projected on **e2**：**It corresponds to subspace clustering.**

### 投影到 e1 时，每个点的信息损失 { #s89 }

![L06 Slide 89](../assets/slides/L06/s089.jpg){ .slide loading=lazy }

**Suppose all data points are projected on vector e1.** 点到投影点的距离 = **信息损失 (information loss)**，此时每个点都很小。

### 投影到 e1 之后：总信息损失最小 { #s90 }

![L06 Slide 90](../assets/slides/L06/s090.jpg){ .slide loading=lazy }

- **Thus, the total information loss is small.**
- **It can be shown that the total information loss is minimized if we project to the eigenvector with a large eigenvalue. (The proof is not shown here.)**

### 降维的目标 { #s91 }

![L06 Slide 91](../assets/slides/L06/s091.jpg){ .slide loading=lazy }

**Objective of Dimension Reduction**：To **reduce** the total number of dimensions; at the same time, keep information as much as possible (i.e., **minimize** the information loss).

!!! tip "考点"
    *Objective of dimension reduction: to reduce the number of dimensions while keeping as much information as possible, i.e., to **minimize** the information loss. Therefore, we project the data points onto the eigenvector(s) with the **largest** eigenvalue(s).*

!!! quote "2026 课上老师补充（9 Oct）"
    **英文表述**：*Projecting the data onto the eigenvectors with the largest eigenvalues is Principal Component Analysis (PCA), used for dimension reduction because it minimizes the information loss. For subspace clustering, the KL-transform keeps the eigenvectors with the smallest eigenvalues, so that the transformed points are very close and form a cluster.*

### 投影到 e2 时，每个点的信息损失 { #s93 }

![L06 Slide 93](../assets/slides/L06/s093.jpg){ .slide loading=lazy }

**Suppose all data points are projected on vector e2.** 丢掉 e1 方向坐标，带子两端的点损失很大。

### 投影到 e2 之后：总信息损失最大，但点挤成一团 { #s94 }

![L06 Slide 94](../assets/slides/L06/s094.jpg){ .slide loading=lazy }

- **Thus, the total information loss is large.**
- **It can be shown that the total information loss is maximized if we project to the eigenvector with a small eigenvalue. (The proof is not shown here.)**
- **Note that the data points are very close (which form a cluster).**

对降维最坏，对找簇最好。

### 子空间聚类（KL 变换）的目标 { #s95 }

![L06 Slide 95](../assets/slides/L06/s095.jpg){ .slide loading=lazy }

**Objective of Subspace Clustering (KL-Transform)**：To **reduce** the total number of dimensions; at the same time, find a cluster — a group of "close" data points, i.e., after transformation the points are very close. In KL-transform the information loss is **maximized**.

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
    - 最常见错误：与 PCA 搞混而保留最大特征值。
    - 课件 "large/small eigenvector" 是笔误，写 "the eigenvector with the smallest eigenvalue"。
    - "信息损失最大化"是"点靠近形成簇"的等价说法，两句都写更稳。

---

### ✍️ 练习 · 2026 HW2 Q2(c) · 把 KL 变换推广到多个簇（伪代码） { #HW26-2-Q2c }

<span class="src src-hw26">2026 HW2 Q2(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[KL 变换：把数据变换到新的维度](#s54)、[KL 变换的 6 个步骤](#s57)、[Step 6：只保留最小特征值对应的分量](#s82)、[投影到 e2 之后：总信息损失最大，但点挤成一团](#s94)、[子空间聚类（KL 变换）的目标](#s95)、[L04 DBSCAN](L04-other-clustering.md#sec-1-dbscan)

!!! question "题目（原文）"
    [Figure 1: original axes with the origin at the lower left. About 13 blue (filled) points lie in a narrow band running from near the origin up and to the right at about 45°. A red arrow e₁ starts at the origin and runs along this band; a red arrow e₂ starts at the origin, perpendicular to e₁, and points down-right. Two short green arrows show the points being projected onto the e₂ axis, where they all land close together.]

    [Figure 2: the same blue cluster with e₁, e₂ and the green arrows. In addition, about 15 white (hollow) points form a second, elongated cluster in the upper right, running from upper-left to lower-right, roughly perpendicular to the blue band. A red arrow e₄ starts at the upper-left end of the white band and points down-right along it; a red arrow e₃ starts at the same point, perpendicular to e₄, and points up-right. Green arrows show the white points being projected onto e₃.]

    (c) The KL-transform technique discussed in class only focuses on finding a single cluster along a "transformed" subspace. In many cases, there are multiple clusters along multiple "transformed" subspaces. In the example shown in Figure 1 containing a single cluster along a "transformed" subspace, the KL-transform technique discussed in class can find the cluster projected on the new axis e₂. However, in the example shown in Figure 2 containing two clusters (one cluster containing all blue points along the new axis e₂ and the other cluster containing all white points along the new axis e₃), the original KL-transform technique discussed in class cannot find these two clusters. Suppose that we know that there are n clusters (along the "transformed" subspaces). Please extend the KL-transform technique so that we can find multiple clusters along multiple "transformed" subspaces. Please write the pseudo-code and explain it.

??? success "分步解析与答案"
    **为什么原来的 KL 变换不行**：课上的 KL 变换对**全部**数据只算**一个**协方差矩阵、得到**一组**新坐标轴。图 2 里蓝色簇沿 ↗ 方向排开，需要投影到 $e_2$；白色簇沿 ↘ 方向排开，需要投影到 $e_3$。两个簇需要的"最挤方向"不同，一组共同的坐标轴不可能同时把两个簇都压紧。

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

    **要点**：先在全空间分出 $n$ 个簇；再对每个簇**只用它自己的点**跑完整的 KL 6 步，得到该簇专属的坐标轴（蓝色簇保留 $e_2$，白色簇保留 $e_3$）。

    **最终答案**：先用现有聚类方法（如 DBSCAN）在全空间找出 n 个簇，再对每个簇分别执行 KL 变换，得到每个簇各自的变换后子空间；伪代码如上。

    **考场标准答法（English）**

    *Pseudo-code:*

    ```text
    O ← {};
    According to the full space, use an existing clustering method (e.g., DBSCAN)
        to find n clusters.
    For each cluster found,
        Let X be the set of data points in this cluster;
        Perform a KL-transform method over X;
        Obtain the "transformed" vectors in X;
        Insert these vectors into a new cluster C;
        Insert C into O;
    Return O.
    ```

    *Explanation: The original KL-transform computes one covariance matrix for all data points, so it finds only one set of transformed axes, which cannot fit clusters lying along different directions. We first use an existing clustering algorithm such as DBSCAN in the full space to separate the data into n clusters. Then, for each cluster, we perform the KL-transform using only the points in that cluster, so each cluster gets its own eigenvectors (e.g., e₂ for the blue cluster and e₃ for the white cluster), and we keep the values corresponding to the smallest eigenvalues, along which the points of this cluster are very close. The n transformed clusters are returned in O.*

## 本章知识点速查 { #summary }

### 一张表看全章 { #summary-overview }

| | 方法一：稠密单元 (Dense Unit-based) | 方法二：熵 (Entropy-based) | 方法三：KL 变换 (Transformation-based) |
|---|---|---|---|
| 子空间由什么构成 | 原始维度的子集 | 原始维度的子集 | **新**维度（原维度的线性组合） |
| "好"的标准 | 单元密度 $\ge T$ | 子空间的熵 $\le\omega$ | 保留**最小**特征值的方向 |
| 关键性质 | $k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影也稠密 | $k$ 维 good ⇒ 每个 $(k-1)$ 维投影也 good | 特征值 = 沿该方向的方差 |
| 搜索方法 | Apriori，"项" = 某一维的某个**区间** | Apriori，"项" = 一个**维度** | 协方差矩阵特征分解 |
| 怎么得到簇 | Step 2：连通相邻稠密单元 | 在选出的子空间里跑 k-means 等 | 变换后的点在保留维度上靠得近，形成簇 |

### 公式表 { #summary-formulas }

| 名称 | 公式 |
|---|---|
| 稠密单元 | density = 单元内点数 / 总点数 $\ge T$ |
| 熵 | $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$，bit；$0\log 0=0$；$H(X)\ge 0$ |
| 子空间（网格）熵 | $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$（即联合熵），$d(x)$ = 格子 $x$ 中点的比例 |
| good clustering | $H(X_1,\dots,X_k)\le\omega$ |
| 条件熵 | $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)$ |
| 链式法则 | $H(X,Y)=H(X)+H(Y\mid X)$；$H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$ |
| 协方差矩阵 | $\Sigma=\frac{1}{N}YY^{T}$（$Y$ 每列一个中心化后的点） |
| KL 变换 | $Y=\Phi^{T}X$，$\Phi$ 的列为按特征值降序排列的单位特征向量 |
| 特征值含义 | $\operatorname{Var}(\boldsymbol{\phi}^{T}\mathbf{x})=\boldsymbol{\phi}^{T}\Sigma\boldsymbol{\phi}=\lambda$ |

### 算法步骤清单 { #summary-algorithms }

**方法一：稠密单元法**

1. Step 1（Apriori）：各维投影数点得 $L_1$ → join（不同维度）+ prune（有 $(k-1)$ 维投影不稠密则删）→ counting（density $\ge T$）→ $L_k$，直到为空。
2. Step 2：**相邻**稠密单元连成簇，写成区间条件（如 Age = 16–25 and Income = 20k–25k）。

**方法二：熵方法**

1. 一维子空间 $H\le\omega$ 的进入 $L_1$；
2. join + prune 得 $C_k$；counting：数每个格子、算联合熵，$H\le\omega$ 进入 $L_k$；
3. 直到 $L_k$ 为空，输出 $L_1\cup L_2\cup\cdots$；再用 k-means 等找簇。

**方法三：KL 变换**

1. 每维均值，各点减均值；
2. $\Sigma=\frac{1}{N}YY^{T}$；
3. $\det(\Sigma-\lambda I)=0$ 求特征值，解 $(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$ 并单位化；
4. 按特征值**降序**排成 $\Phi$ 的**列**；
5. $Y=\Phi^{T}X$（原始 $X$）；
6. 保留**最小** $K$ 个特征值的分量（最后 $K$ 个）。

### 课件例子的关键数字 { #summary-numbers }

| 例子 | 结果 |
|---|---|
| 稠密单元（$T=20\%$，10 个点） | Age：A3、A4 稠密；Income：I1、I2、I3 稠密 |
| 稠密单元的簇 | Cluster 1：(A3 or A4) and I3；Cluster 2：A4 and I1 |
| 赛马 | 变长编码 = 熵 = 2 bits（定长 3）；均匀 3 bits；(1, 0, …, 0) 0 bits |
| 联合熵表 (1/4, 1/2, 0, 1/4) | 1.5 bits |
| 条件熵表 | $H(Y\mid X)=0.25$ bit |
| KL 算例：均值、$\Sigma$ | (1, 1)；$\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$ |
| KL 算例：特征值/特征向量 | $\lambda=4$：$(\sqrt{1/2},\sqrt{1/2})$；$\lambda=1$：$(\sqrt{1/2},-\sqrt{1/2})$ |
| KL 算例：Step 5 → Step 6 | (4.24, 0)、(1.41, −1.41)、(−1.41, 0)、(1.41, 1.41) → (0)、(−1.41)、(0)、(1.41) |

### 关键英文定义（考场直接写） { #summary-definitions }

- **Subspace clustering**: to find all clusters in the subspaces (i.e., some of the dimensions) of the data.
- **Curse of dimensionality**: when the number of dimensions increases, the distance between any two points is nearly the same.
- **Dense unit**: a unit is dense if the fraction of data points contained in it is at least a threshold $T$.
- **Cluster (dense unit-based)**: a maximal set of connected dense units in $k$ dimensions.
- **Property (dense unit)**: if a set $S$ of points is a cluster in a $k$-dimensional space, then $S$ is also part of a cluster in any $(k-1)$-dimensional projection of the space.
- **Entropy**: $H(X)=-\sum_{x\in A}p(x)\log p(x)$; it measures the amount of information (uncertainty). The smaller the entropy, the more informative (more concentrated) the data are.
- **Good clustering**: given $\omega$, $k$ dimensions have good clustering if $H(X_1,\dots,X_k)\le\omega$.
- **Lemma**: if a $k$-dimensional subspace has good clustering, then each of its $(k-1)$-dimensional projections also has good clustering. (Proof: conditional entropy $\ge 0$ + chain rule.)
- **KL-transform**: transforms the data points from the original dimensions into other dimensions (the eigenvectors of the covariance matrix), and keeps the $K$ values corresponding to the smallest $K$ eigenvalues.

### 常见陷阱 { #summary-traps }

1. **比较方向**：density $\ge T$；$H\le\omega$。
2. **Apriori 的"项"**：稠密单元法是区间（同维不能连接）；熵方法是整个维度。
3. **引理方向**：高维 good ⇒ 低维 good，反之不成立；证明需条件熵非负 + 链式法则。
4. **熵的计算**：$\log_2$；$0\log 0=0$；$d(x)$ 用小数；区间边界（11 属于 [11, 20]）。
5. **稠密单元的簇**：中间隔着不稠密单元就**不连通**。
6. **KL 协方差**：除以 $N$；用中心化后的差向量；$YY^{T}$。
7. **KL 特征向量**：单位化；降序放进 $\Phi$ 的**列**；$Y=\Phi^{T}X$ 要**转置**，作用在**原始** $X$ 上。
8. **KL 第 6 步保留最小特征值**的分量，与 PCA 相反。
