# 历年 Final 2025 真题精讲

2025-12-09，2 小时 30 分钟，Part A 7 题共 160 分 + Part B 8 道选择题共 40 分 = 200 分，可用计算器。

**题目总览**

| 题号 | 分值 | 考点 | 知识点 |
|---|---|---|---|
| [Q1(a)](#q1a) | Q1 共 25 | 由 closed / maximal frequent itemset 能否反推 F、Fc | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q1(b)](#q1b) | （同上） | 由 FP-tree 反推交易 | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q2](#q2) | 25 | 乘积量化 PQ：质心、PQ code、压缩比、距离估计 | [L17 向量数据库](../lectures/L17-vector-db.md) |
| [Q3](#q3) | 25 | 稠密单元法、熵方法，链式法则证明 | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q4](#q4) | 25 | 线性 SVM：±1 标签、二次规划、手解 | [L08 支持向量机](../lectures/L08-svm.md) |
| [Q5](#q5) | 20 | 传统挖掘 vs 数据流挖掘，Sticky Sampling 证明 | [L12 数据流](../lectures/L12-data-stream.md) |
| [Q6](#q6) | 20 | 视图物化 Gain 的三个性质 | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q7](#q7) | 20 | PageRank：邻接矩阵、随机矩阵、spider trap、总和守恒 | [L14 Web 数据库](../lectures/L14-web-databases.md) |

---

## Q1 · 闭频繁项集、极大频繁项集与 FP-tree 反推交易 (25 分) { #q1 }

<span class="src src-final">历年 Final 2025 Q1</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L02 FP-树](../lectures/L02-fp-tree.md)

### (a) 由 C、M、Cc、Mc 能否反推 F、Fc { #q1a }

!!! question "题目（原文）· (a)"
    (a) An itemset X is said to be a frequent itemset if the frequency count of X is at least a given support threshold.
    An itemset Y is a proper super-itemset of X if X ⊆ Y and X ≠ Y.

    An itemset X is said to be a closed frequent itemset if (1) X is frequent and (2) there exists no proper super-itemset Y of X such that Y is frequent and Y has the same frequency count as X.

    An itemset X is said to be a maximal frequent itemset if (1) X is frequent and (2) there exists no proper super-itemset Y of X such that Y is frequent.

    Let F be the set of (traditional) frequent itemsets without specifying the frequency of itemsets. Let Fc be the set of (traditional) frequent itemsets each of which is associated with a frequency in the dataset. For example, if we are given that there are three frequent itemsets, {I1} with frequency 4, {I2} with frequency 5 and {I1, I2} with frequency 3, F = {{I1}, {I2}, {I1, I2}} and Fc = {<{I1}, 4>, <{I2}, 5>, <{I1, I2}, 3>}.

    Similarly, let C be the set of closed frequent itemsets without specifying the frequency of itemsets. Let Cc be the set of closed frequent itemsets each of which is associated with a frequency in the dataset.

    Let M be the set of maximal frequent itemsets without specifying the frequency of itemsets. Let Mc be the set of maximal frequent itemsets each of which is associated with a frequency in the dataset.

    (i) Let C = {{I1}, {I1, I2}}. Can we deduce exactly F from C? If yes, please state the content of F. Otherwise, please give reasons why we cannot deduce exactly.<br>
    (ii) Let M = {{I1, I2}}. Can we deduce exactly F from M? If yes, please state the content of F. Otherwise, please give reasons why we cannot deduce exactly.<br>
    (iii) Let Cc = {<{I1}, 7>, <{I1, I2}, 5>, <{I1, I2, I3}, 4>}. Can we deduce exactly Fc from Cc? If yes, please state the content of Fc. Otherwise, please give reasons why we cannot deduce exactly.<br>
    (iv) Let Mc = {<{I1, I2}, 5>}. Can we deduce exactly Fc from Mc? If yes, please state the content of Fc. Otherwise, please give reasons why we cannot deduce exactly.

??? success "分步解析与答案"
    **先弄懂几个概念**

    - **频繁项集 (frequent)**：出现次数（frequency count）≥ 支持度阈值的项集。
    - **closed 频繁项集**：频繁，且**没有**哪个更大的项集和它出现次数一样多。比如 {I1} 出现 7 次、{I1, I2} 出现 5 次，次数不同，{I1} 就是 closed。如果 {I2} 出现 5 次、{I1, I2} 也出现 5 次，说明每次出现 I2 都有 I1，{I2} 就**不是** closed，它的信息已经被 {I1, I2} 包含。
    - **maximal 频繁项集**：频繁，且**任何**更大的项集都不频繁，也就是“最大的”频繁项集。maximal 一定是 closed，反之不一定。
    - **F / C / M** 只列项集，**Fc / Cc / Mc** 还带上每个项集的出现次数。

    **两条反推规则**

    1. **反推 F**：一个项集出现的地方，它的子集一定也出现，所以频繁项集的子集都频繁。反过来，每个频繁项集都包含在某个 closed（也包含在某个 maximal）项集里。所以 F = C（或 M）中各项集的**全部非空子集**。
    2. **反推次数**：X 的次数 = 包含 X 的 closed 项集里**最大**的次数。分三步理解：
        - **越大的项集出现越少**：含 {I1, I2} 的交易一定含 {I1}，所以 {I1} 的次数 ≥ {I1, I2} 的次数。X 的次数不小于它任何超集的次数。
        - **不是 closed 就有“同次数”的超集**：按定义，X 不是 closed，说明某个更大的项集和 X 次数**一样**。如果那个项集也不是 closed，再往大找，最后一定停在一个 closed 项集上，它的次数就等于 X 的次数。
        - 两点合起来：X 的次数等于某个 closed 超集的次数，又不小于所有超集的次数，所以就是 closed 超集里**最大**的那个。

        例：(iii) 中 {I2} 不在 C 里，不是 closed。包含它的 closed 项集是 {I1, I2}:5 和 {I1, I2, I3}:4，取最大，{I2} 出现 5 次。

        **Mc 为什么不行**：Mc = {<{I1, I2}, 5>} 只说明 {I1, I2} 出现 5 次。{I1} 的次数只知道 ≥ 5，可能是 5，也可能是 10，Mc 里没有任何信息能区分。

    **(i)** 取 {I1}、{I1, I2} 的全部非空子集。

    *Yes. F = {{I1}, {I2}, {I1, I2}}*

    **(ii)** {I1, I2} 的全部非空子集。

    *Yes. F = {{I1}, {I2}, {I1, I2}}*

    **(iii)** 先列出 {I1, I2, I3} 的 7 个非空子集，再对每个子集取包含它的 closed 项集的最大计数：

    | 项集 | 包含它的 closed 项集 | 计数 |
    |---|---|---|
    | {I1} | {I1}:7、{I1,I2}:5、{I1,I2,I3}:4 | 7 |
    | {I2}、{I1, I2} | {I1,I2}:5、{I1,I2,I3}:4 | 5 |
    | {I3}、{I1, I3}、{I2, I3}、{I1, I2, I3} | {I1,I2,I3}:4 | 4 |

    *Yes. Fc = {<{I1}, 7>, <{I2}, 5>, <{I3}, 4>, <{I1, I2}, 5>, <{I2, I3}, 4>, <{I1, I3}, 4>, <{I1, I2, I3}, 4>}*

    **(iv)** F 可以反推，但子集的计数只知道 ≥ 5，不能确定。

    *No. The definition of maximal frequent itemset does not involve the "exact" count of a super-itemset. Thus, the count information cannot be deduced.*

    *e.g., Suppose the support threshold = 5. If itemset {I1, I2} has count = 5 and itemset {I1} has count = 10, we know that Mc = {<{I1, I2}, 5>}. Since we do not store <{I1}, 10>, we cannot deduce the count of {I1} according to Mc.*

### (b) 由 FP-tree 反推交易 { #q1b }

!!! question "题目（原文）· (b)"
    (b) The following shows an FP-tree which is constructed from a set of transactions. Let the support threshold be 1. Please write down the corresponding transactions which are used to generate the FP-tree.

    *Figure:* header table a, b, c（带 node-link）。root 有两个孩子 a:6 和 b:3。a:6 有两个孩子 b:2 和 c:3。b:2 有一个孩子 c:1。

    ```text
              root
             /    \
          a:6      b:3
         /   \
       b:2   c:3
        |
       c:1
    ```

??? success "分步解析与答案"
    **思路**：支持度阈值为 1，没有项被删。每个结点的计数减去它所有孩子的计数，就是**恰好在这个结点结束**的交易数。

    | 结点（路径） | 计数 − 孩子计数 | 交易 |
    |---|---|---|
    | c:1（a, b, c） | 1 − 0 = 1 | a, b, c ×1 |
    | b:2（a, b） | 2 − 1 = 1 | a, b ×1 |
    | c:3（a, c） | 3 − 0 = 3 | a, c ×3 |
    | a:6（a） | 6 − 2 − 3 = 1 | a ×1 |
    | b:3（b） | 3 − 0 = 3 | b ×3 |

    共 9 笔交易。

    | TID | Items |
    |---|---|
    | 1 | a, b, c |
    | 2 | a, b |
    | 3 | a, c |
    | 4 | a, c |
    | 5 | a, c |
    | 6 | a |
    | 7 | b |
    | 8 | b |
    | 9 | b |

---

## Q2 · 乘积量化 PQ (25 分) { #q2 }

<span class="src src-final">历年 Final 2025 Q2</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L17 向量数据库](../lectures/L17-vector-db.md)

!!! question "题目（原文）"
    Consider the following eight 4-dimenional points.

    | Point | Original Vector |
    |---|---|
    | a | (8, 16, 16, 16) |
    | b | (4, 18, 14, 18) |
    | c | (18, 8, 16, 14) |
    | d | (16, 4, 18, 16) |
    | e | (6, 16, 6, 6) |
    | f | (18, 6, 4, 4) |
    | g | (20, 4, 2, 4) |
    | h | (4, 14, 6, 2) |

    Suppose that we want to perform the product quantization (PQ). We split each vector into 2 segments where each segment involves 2 dimensions only. In the codebook generation, we plan to use k-means where k is set to 2. Suppose that, among the 2 clusters, the first cluster has the smallest first coordinate value of its centroid and the second cluster has the largest first coordinate value of its centroid. In this question, please express all fractional numbers up to 2 decimal places.

    (a) Consider the first segment. There are 2 clusters. What is the coordinate of the centroid of each of these 2 clusters? Please show your steps.<br>
    (b) Consider the second segment. There are 2 clusters too. What is the coordinate of the centroid of each of these 2 clusters? Please show your steps.<br>
    (c) Write down the PQ code of each of these eight points.<br>
    (d) Suppose that each coordinate value of the original vector occupies 4 bytes. What is the compression ratio of this PQ code? Please show your steps.<br>
    (e) Consider a query data point q with the original vector (14, 6, 10, 4).<br>
    &nbsp;&nbsp;(i) What is the original distance between q and e (before the product quantization)?<br>
    &nbsp;&nbsp;(ii) Under the product quantization, what is the estimated distance between q and e? Please show your steps.<br>
    &nbsp;&nbsp;(iii) What is the relative error of the estimated distance between q and e? Please show your steps.

??? success "分步解析与答案"
    **(a) Segment 1**（前两维）：a (8,16)、b (4,18)、e (6,16)、h (4,14) 在左上，c (18,8)、d (16,4)、f (18,6)、g (20,4) 在右下，k-means 收敛到这两组。按质心第一坐标从小到大编号 0、1。

    - Cluster 0 = {a, b, e, h}，质心 $=\left(\frac{8+4+6+4}{4},\frac{16+18+16+14}{4}\right)=(5.5,\ 16)$
    - Cluster 1 = {c, d, f, g}，质心 $=\left(\frac{18+16+18+20}{4},\frac{8+4+6+4}{4}\right)=(18,\ 5.5)$

    **(b) Segment 2**（后两维）：e (6,6)、f (4,4)、g (2,4)、h (6,2) 一组，a (16,16)、b (14,18)、c (16,14)、d (18,16) 一组。

    - Cluster 0 = {e, f, g, h}，质心 $=\left(\frac{6+4+2+6}{4},\frac{6+4+4+2}{4}\right)=(4.5,\ 4)$
    - Cluster 1 = {a, b, c, d}，质心 $=\left(\frac{16+14+16+18}{4},\frac{16+18+14+16}{4}\right)=(16,\ 16)$

    **(c)** PQ code = (segment 1 的簇号, segment 2 的簇号)：

    | Point | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | PQ Code | (0, 1) | (0, 1) | (1, 1) | (1, 1) | (0, 0) | (1, 0) | (1, 0) | (0, 0) |

    **(d)** 原向量 4 维 × 4 bytes = 16 bytes = 128 bits。每段 k = 2，簇号占 $\log_2 2=1$ bit，2 段共 2 bits。

    *Compression ratio = 128 / 2 = 64*

    **(e)(i)** 原始欧氏距离：

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{64+100+16+4}=\sqrt{184}=13.56
    $$

    **(e)(ii)** q 保持原值，e 换成它 PQ code (0, 0) 对应的质心，逐段算距离平方再相加：

    - Segment 1：$(14-5.5)^2+(6-16)^2=72.25+100=172.25$
    - Segment 2：$(10-4.5)^2+(4-4)^2=30.25$

    $$
    \hat d(q,e)=\sqrt{172.25+30.25}=\sqrt{202.5}=14.23
    $$

    **(e)(iii)**

    $$
    \text{Relative error}=\frac{|14.23-13.56|}{13.56}=4.91\%
    $$

    用未舍入的 14.2302 和 13.5647 计算，得 4.91%。

---

## Q3 · 子空间聚类：稠密单元法、熵方法与链式法则 (25 分) { #q3 }

<span class="src src-final">历年 Final 2025 Q3</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L06 子空间聚类](../lectures/L06-subspace-clustering.md)

!!! question "题目（原文）"
    (a) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40. Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively. For each fractional number, please write down the number up to 2 decimal places.

    (i) Consider the density-based subspace clustering. Suppose the density threshold is 40%.<br>
    &nbsp;&nbsp;(1) Does the subspace {X, Y} contain dense units? Why?<br>
    &nbsp;&nbsp;(2) Does the subspace {X, Z} contain dense units? Why?<br>
    (ii) Consider the entropy-based subspace clustering. Suppose the entropy threshold is 2.0.<br>
    &nbsp;&nbsp;(1) Does the subspace {X, Y} contain good clusters? Why?<br>
    &nbsp;&nbsp;(2) Does the subspace {X, Z} contain good clusters? Why?

    (b) Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X.
    Prove that H(X, Y) = H(X) + H(Y | X).
    (Hints: Let A be the set of all possible outcomes of random variable X. Let B be the set of all possible outcomes of random variable Y.
    $H(X,Y)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y)$ and $H(Y|X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y|x)$)

??? success "分步解析与答案"
    **Step 0：把点映射到单元**

    | 点 | X | Y | Z |
    |---|---|---|---|
    | (11, 13, 5) | X2 | Y2 | Z1 |
    | (12, 11, 21) | X2 | Y2 | Z3 |
    | (11, 17, 27) | X2 | Y2 | Z3 |
    | (13, 14, 38) | X2 | Y2 | Z4 |
    | (22, 37, 36) | X3 | Y4 | Z4 |
    | (24, 31, 27) | X3 | Y4 | Z3 |
    | (25, 35, 21) | X3 | Y4 | Z3 |
    | (29, 34, 4) | X3 | Y4 | Z1 |
    | (35, 5, 4) | X4 | Y1 | Z1 |
    | (36, 6, 5) | X4 | Y1 | Z1 |

    **(a)(i)** 阈值 = 10 × 40% = 4 个点。

    - (1) *Yes. It contains two dense units, (X2, Y2) and (X3, Y4). Both have frequency = 4.*
    - (2) {X, Z} 的非空单元：(X2, Z1) 1、(X2, Z3) 2、(X2, Z4) 1、(X3, Z1) 1、(X3, Z3) 2、(X3, Z4) 1、(X4, Z1) 2。*No. It does not contain any dense units. This is because the frequency of each unit wrt XZ is less than 4.*

    **(a)(ii)** 熵 $H=-\sum d\log_2 d$，只对非空单元求和，$H\le\omega$ 才有 good clusters。

    - (1) {X, Y} 的密度：(X2, Y2) 0.4、(X3, Y4) 0.4、(X4, Y1) 0.2。

        $$
        H(XY)=-0.4\log0.4-0.4\log0.4-0.2\log0.2=1.52<2.0
        $$

        *Yes.*

    - (2) {X, Z} 的密度：4 个单元 0.1，3 个单元 0.2。

        $$
        H(XZ)=-0.1\log0.1\times4-0.2\log0.2\times3=1.33+1.39=2.72>2
        $$

        *No.*

    **(b)** 关键一步是 $p(x,y)=p(x)\,p(y|x)$，以及对 y 求和得 $\sum_{y\in B}p(x,y)=p(x)$：

    $$
    \begin{aligned}
    H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log[p(x)\,p(y|x)]\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y|x)\\
    &=-\sum_{x\in A}p(x)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y|x)\\
    &=H(X)+H(Y|X)
    \end{aligned}
    $$

---

## Q4 · 线性 SVM：标签变换、二次规划与手解 (25 分) { #q4 }

<span class="src src-final">历年 Final 2025 Q4</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L08 支持向量机](../lectures/L08-svm.md)

!!! question "题目（原文）"
    The following shows a table where the input attributes are x1 and x2 and y is the target attribute. There are two possible values in the target attribute y, namely "Yes" and "No". Attribute ID corresponds to the ID of each tuple.

    | ID | x1 | x2 | y |
    |---|---|---|---|
    | a | 6 | 6 | Yes |
    | b | 9 | 4 | Yes |
    | c | 10 | 7 | Yes |
    | d | 7 | 9 | Yes |
    | e | 3 | 4 | No |
    | f | 2 | 3 | No |
    | g | 4 | 4 | No |
    | h | 3 | 2 | No |

    Consider a classification task by SVM.

    (a) In order to perform the classification task by SVM, we need to transform the above table T to another table T' such that the target attribute y in the transformed table contains numeric values (i.e., 1 for "Yes" and -1 for "No") instead of categorical values. What is this transformed table T'?<br>
    (b) Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints in this quadratic programming.<br>
    (c) Is it possible to find the solution of the quadratic programming formulated in part (b) by yourself without using any optimization tool for quadratic programming? If yes, please write down the solution of the quadratic programming where each fractional number is written up to 2 decimal places. If no, please explain why we cannot find the solution.

??? success "分步解析与答案"
    **(a)** Yes → 1，No → −1：

    | ID | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | y | 1 | 1 | 1 | 1 | −1 | −1 | −1 | −1 |

    **(b)** 每个点一条约束 $y(w_1x_1+w_2x_2+b)\ge1$，y = −1 的点两边同乘 −1 后写成 $-w_1x_1-w_2x_2-b\ge1$：

    $$
    \begin{aligned}
    \text{minimize}\quad & w_1^2+w_2^2\\
    \text{subject to}\quad & 6w_1+6w_2+b\ge1,\quad 9w_1+4w_2+b\ge1\\
    & 10w_1+7w_2+b\ge1,\quad 7w_1+9w_2+b\ge1\\
    & -3w_1-4w_2-b\ge1,\quad -2w_1-3w_2-b\ge1\\
    & -4w_1-4w_2-b\ge1,\quad -3w_1-2w_2-b\ge1\\
    & w_1,\ w_2,\ b\ \text{are real numbers}
    \end{aligned}
    $$

    **(c)** 看 $x_1+x_2$：Yes 点为 12、13、17、16，最小是 a (6, 6) 的 12。No 点为 7、5、8、5，最大是 g (4, 4) 的 8。两类被直线 $x_1+x_2=12$ 与 $x_1+x_2=8$ 隔开，a、g 是两类最近的点，连线方向正是 (1, 1)，所以最优边界与 (1, 1) 垂直，取中线 $x_1+x_2=10$，a、g 是 support vectors。

    设 $w_1=w_2=w$，由 a、g 的约束取等号：$12w+b=1$，$-(8w+b)=1$，解得 $w=0.5$，$b=-5$。其余约束都成立（如 b：$13\times0.5-5=1.5\ge1$）。

    *Yes. w1 = 0.5, w2 = 0.5, b = −5*

---

## Q5 · 数据流挖掘：与传统挖掘的区别、Sticky Sampling 证明 (20 分) { #q5 }

<span class="src src-final">历年 Final 2025 Q5</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L12 数据流](../lectures/L12-data-stream.md)

!!! question "题目（原文）"
    (a) What are the differences between traditional data mining and data stream mining? Please list the differences in terms of data type, memory, efficiency and output nature.

    (b) Consider Sticky Sampling Algorithm where ε is an error parameter, δ is a confidence parameter and s is a support threshold. Let $t=\frac1\varepsilon\ln(s^{-1}\delta^{-1})$ and r be the current sampling rate. Let N be the total number of items read so far where N is considered as a very large number.

    Consider an element x stored in the algorithm. Let $f_0$ be the true frequency of element x. Let $\tilde f$ be the estimated frequency of element x stored in the entry (in form of $(x,\tilde f)$) for the algorithm. Suppose we know the following lemma.

    **Lemma:** Let C be a non-negative integer. $\text{Prob}(f_0-\tilde f=C)\le\frac1r\left(1-\frac1r\right)^C$

    Prove that $\text{Prob}(f_0-\tilde f\ge\varepsilon N)\le e^{-\varepsilon t}$.

??? success "分步解析与答案"
    **(a)**

    | | Traditional Data Mining | Data Stream Mining |
    |---|---|---|
    | Data Type | Static data of limited size | Dynamic data of unlimited size (which arrives at high speed) |
    | Memory | Limited | Limited → more challenging |
    | Efficiency | Time-consuming | Efficient |
    | Output | Exact answer | Approximate (or Exact) answer |

    **(b)** 思路分三步：先证 $\frac1r\ge\frac tN$，再把 $\ge\varepsilon N$ 拆成等于 $\varepsilon N,\varepsilon N+1,\dots$ 的概率之和，用 Lemma 放大后是等比级数，最后取极限。

    **Step 1：$\frac1r\ge\frac tN$**。前 2t 个元素全部进入 S。采样率为 r ≥ 2 时，当前处于第 $rt+1\sim2rt$ 个元素，所以 $N=rt+\Delta$，$\Delta\in[1,rt)$：

    $$
    N=rt+\Delta\ \Rightarrow\ 1=\frac{rt}{N}+\frac{\Delta}{N}\ge\frac{rt}{N}\ \Rightarrow\ \frac1r\ge\frac tN
    $$

    **Step 2：等比级数求和**

    $$
    \begin{aligned}
    \text{Prob}(f_0-\tilde f\ge\varepsilon N)&=\text{Prob}(f_0-\tilde f=\varepsilon N)+\text{Prob}(f_0-\tilde f=\varepsilon N+1)+\cdots\\
    &\le\frac1r\Big(1-\frac1r\Big)^{\varepsilon N}+\frac1r\Big(1-\frac1r\Big)^{\varepsilon N+1}+\cdots\\
    &=\frac1r\cdot\frac{\left(1-\frac1r\right)^{\varepsilon N}}{1-\left(1-\frac1r\right)}=\Big(1-\frac1r\Big)^{\varepsilon N}
    \end{aligned}
    $$

    首项 $\frac1r(1-\frac1r)^{\varepsilon N}$，公比 $1-\frac1r<1$，和 = 首项 ÷ (1 − 公比)。

    **Step 3：放大并取极限**

    $$
    \Big(1-\frac1r\Big)^{\varepsilon N}\le\Big(1-\frac tN\Big)^{\varepsilon N}=\left[\Big(1-\frac tN\Big)^{N}\right]^{\varepsilon}\le e^{-\varepsilon t}
    $$

    第一步用 Step 1（$\frac1r$ 越大，$1-\frac1r$ 越小）。

    第二步用一个常用不等式：

    $$
    1-x\le e^{-x}\qquad(\text{对所有实数 }x\text{ 成立})
    $$

    直观理解：$y=1-x$ 是曲线 $y=e^{-x}$ 在 $x=0$ 处的切线，而 $e^{-x}$ 是向上弯的凸函数，曲线始终在切线上方。取 $x=\frac tN$，两边都非负，同时 N 次方：

    $$
    \Big(1-\frac tN\Big)^N\le\big(e^{-\frac tN}\big)^N=e^{-t}
    $$

    再同时 ε 次方就得到 $e^{-\varepsilon t}$。官方写法是取极限 $\lim_{N\to\infty}(1-\frac tN)^N=e^{-t}$（N 很大），用上面的不等式则对任何 N 都成立。

    同类常用结论：$\lim_{N\to\infty}(1+\frac aN)^N=e^{a}$，以及 $(1+\frac aN)^N$ 随 N 增大逐渐逼近 $e^a$。

---

## Q6 · 数据仓库：Gain 函数的三个性质 (20 分) { #q6 }

<span class="src src-final">历年 Final 2025 Q6</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L11 数据仓库](../lectures/L11-data-warehouse.md)

!!! question "题目（原文）"
    Consider the data warehouse technique we learnt in class. Given a set V of views to be materialized, we know how to compute Gain(V ∪ {top view}, {top view}).

    (a) Let A be a view. Is it always true that
    Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}) ?
    Please write down "yes" or "no". Then, elaborate it briefly.

    (b) Suppose that view P and view C are two nodes where P is a parent node of C (i.e., P is just above C) in the relationship graph. Is it always true that
    Gain({view P} ∪ {top view}, {top view}) ≥ Gain({view C} ∪ {top view}, {top view}) ?
    Please write down "yes" or "no". Then, elaborate it briefly.

    (c) Suppose that S and T are two sets of views to be materialized such that "S ⊆ T". (Note that "S ⊆ T" means that each view in set S can be found in set T.) Is it always true that for any view x,
    Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view})
    ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view}) ?
    Please write down "yes" or "no". Then, elaborate it briefly.

??? success "分步解析与答案"
    **(a) Yes.** 左边是物化 V 相对“只物化 top view”的代价下降，右边是物化 V 相对“已物化 top view 和 A”的代价下降。A 已经让一部分视图变便宜，V 能再省的只会更少。逐个视图看：设视图 u 原代价为 c，V 中能回答 u 的最小视图大小为 v，省下 $\max(0,c-v)$。右边的 c 不大于左边的 c，所以每个视图在左边省得不少于右边，求和即得。

    *官方：Since materializing view A reduces the cost of accessing views which could be affected by the views in V, we know that Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).*

    **(b) No.** 父视图能回答的视图更多，但它可能和 top view 一样大，什么也省不了。反例（官方）：

    ```text
              a 100
             /     \
         b 100     d 100
           |         |
          c 2      e 100
             \     /
               f 1
    ```

    P = b，C = c。b 与 top view a 一样大，物化 b 不省任何代价，Gain = 0。c 只有 2，Gain > 0。所以 Gain({b} ∪ {a}, {a}) < Gain({c} ∪ {a}, {a})。

    官方写 Gain({view C} ∪ {top view}, {top view}) = 98。按 Gain 的定义，f 也改由 c 回答，再省 98，合计应为 196，结论不变。

    **(c) Yes.** 两边分别是“在已物化 S（或 T）的基础上再物化 x”带来的额外代价下降。T 包含 S，已经物化的视图更多，x 能再省的只会更少（与 (a) 同理，把 view A 换成 T − S 中的视图）。

    *官方：Since S ⊆ T, materializing views in S reduces the cost of accessing views which could be affected by the views in T, we know that the inequality holds.*

---

## Q7 · PageRank：邻接矩阵、随机矩阵、spider trap、总和守恒 (20 分) { #q7 }

<span class="src src-final">历年 Final 2025 Q7</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L14 Web 数据库](../lectures/L14-web-databases.md)

!!! question "题目（原文）"
    The following shows three sites, namely x, y and z, with their linkage. For each fractional number, please express it up to 1 decimal place.

    *Figure (directed graph):* x → y, x → z, y → x, z → x, z → y.

    (a) What is the adjacency matrix?<br>
    (b) What is the stochastic matrix?<br>
    (c) Suppose that site x would like to become a "spider trap". Please list out all possible operations that site x has to do.<br>
    (d) In the PageRank algorithm, we need to update a ranking vector r by "0.6·M·r + c" iteratively where M is the stochastic matrix and c is a vector $(0.4, 0.4, \ldots 0.4)^T$. Suppose that $r_n$ is the ranking vector after the update and $r_0$ is the ranking vector before the update. For simplicity, you can assume that there are only three sites in this PageRank algorithm. Prove that if the sum of the values in $r_0$ is equal to 3, then the sum of the values in $r_n$ is equal to 3. In the proof, please use the following notations.

    $$
    r_0=\begin{bmatrix}r_{0,1}\\r_{0,2}\\r_{0,3}\end{bmatrix},\quad
    r_n=\begin{bmatrix}r_{n,1}\\r_{n,2}\\r_{n,3}\end{bmatrix},\quad
    M=\begin{bmatrix}m_{11}&m_{12}&m_{13}\\m_{21}&m_{22}&m_{23}\\m_{31}&m_{32}&m_{33}\end{bmatrix}
    $$

??? success "分步解析与答案"
    **(a)** 行 = 出发网站，列 = 目标网站，i → j 时 (i, j) = 1：

    $$
    A=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 1\\
    y & 1 & 0 & 0\\
    z & 1 & 1 & 0
    \end{array}
    $$

    **(b)** 列 = 出发网站，j 有 k 条出链就在它指向的每个网站那一行填 $\frac1k$，每列之和 = 1。x 出链 y、z，y 出链 x，z 出链 x、y：

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 0.5\\
    y & 0.5 & 0 & 0.5\\
    z & 0.5 & 0 & 0
    \end{array}
    $$

    **(c)** spider trap 是没有链接指向组外的一组网页。x 只能改自己的出链：

    1. *Site x has to remove the link from site x to site y*
    2. *Site x has to remove the link from site x to z*
    3. *[Optional] Site x has to create a link from site x to itself*

    **(d)** 先按行展开 $r_n=0.6Mr_0+c$，再把三行相加，按 $r_{0,j}$ 合并同类项。关键是 M 每列之和为 1：

    $$
    \begin{aligned}
    r_{n,1}+r_{n,2}+r_{n,3}&=0.6\,(m_{11}r_{0,1}+m_{12}r_{0,2}+m_{13}r_{0,3}+m_{21}r_{0,1}+\cdots+m_{33}r_{0,3})+(0.4+0.4+0.4)\\
    &=0.6\,[(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}+(m_{13}+m_{23}+m_{33})r_{0,3}]+0.4\times3\\
    &=0.6\,(1\cdot r_{0,1}+1\cdot r_{0,2}+1\cdot r_{0,3})+0.4\times3\\
    &=0.6\times3+0.4\times3=3
    \end{aligned}
    $$

---

## Part B · 选择题 Q8–Q15 (40 分) { #part-b }

题目未收录，官方答案：

| Q8 | Q9 | Q10 | Q11 | Q12 | Q13 | Q14 | Q15 |
|---|---|---|---|---|---|---|---|
| D | E | E | C | B | B | B | C |
