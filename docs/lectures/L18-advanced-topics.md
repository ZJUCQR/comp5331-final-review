# L18 · 高级专题 (Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q6](../papers/final-2019.md#q6) · [2019 Q7(a)](../papers/final-2019.md#q7a) · [2020 Q10(a)](../papers/final-2020.md#q10a) · [2020 Q10(b)](../papers/final-2020.md#q10b) · [2020 Q10(c)](../papers/final-2020.md#q10c) · [2022 Q8(a)](../papers/final-2022.md#q8a)

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### 关联分析与聚类的进阶问题 { #s2 }

![L18 Slide 2](../assets/slides/L18/s002.jpg){ .slide loading=lazy }

#### （1）为什么频繁项集需要“更紧凑的表示”

频繁项集的每个子集都频繁（100 项的频繁项集有 $2^{100}-1$ 个频繁子集），需要紧凑表示。

**极大频繁项集 (maximal frequent itemset)**：频繁，且**任何真超集都不频繁**；所有频繁项集 = 极大频繁项集的子集之并（不丢失哪些项集频繁），但丢失**具体 support**。

**闭频繁项集 (closed frequent itemset)**：频繁，且没有真超集的 support 与它相同：

$$
X\text{ is closed}\iff\forall Y\supsetneq X:\ \text{sup}(Y)<\text{sup}(X)
$$

可还原准确 support：$\text{sup}(X)$ = 包含 $X$ 的闭频繁项集 support 的最大值。$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$。

#### （2）子空间聚类：怎样找“有意思的子空间”

聚类结构只在**部分维度（子空间）**出现；$d$ 维有 $2^d-1$ 个非空子空间，不能逐个检查。L06 的两种方法都用 Apriori 式**向下封闭 (downward closure)** 剪枝：

| 方法 | “有意思”的标准 | 可剪枝的性质 |
|---|---|---|
| Dense unit-based（网格 + 稠密单元） | 单元内点的比例 $\ge$ 阈值（如 20%）；簇 = 相连稠密单元的**极大**集合 | [L06 · Step 1 的关键性质：向下封闭](L06-subspace-clustering.md#s14)：$k$ 维里的簇，在任意 $(k-1)$ 维投影中仍是某个簇的一部分 |
| Entropy-based（熵） | $H(X_1,\dots,X_k)\le\omega$ 称为 good clustering（熵越小越“聚”） | [L06 · 性质（引理）：good clustering 向下封闭](L06-subspace-clustering.md#s47)：$k$ 维子空间 good，则其每个 $(k-1)$ 维投影也 good（因为 $H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_k)$） |

答法：**定义“有意思”的度量（密度、熵），找单调性质，像 Apriori 一样自底向上生成、剪枝。**

!!! tip "考点"
    - *Why do we need maximal frequent itemsets?* → *Because the number of frequent itemsets can be exponentially large, we store only the maximal ones; all frequent itemsets can be derived from them, though their exact supports are lost.*
    - *A frequent itemset X is maximal if none of its proper supersets is frequent.* / *A frequent itemset X is closed if none of its proper supersets has the same support as X.*

!!! warning "易错点"
    判断闭项集比的是超集 support 是否**等于**自己，不是和阈值比；只给极大频繁项集时，子集的准确 support 未知。

### 分类与数据仓库的进阶问题 { #s3 }

![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }

#### （1）集成分类器 (ensemble) 与多数投票

集成：训练**多个**分类器 $C_1,\dots,C_m$，各自预测后**多数投票 (majority voting)**。

!!! example "2026-11-27 课堂板书：5 个分类器投票"
    C1–C5 预测 Yes, No, No, Yes, Yes：Yes 3 票 > No 2 票 → **Yes**。

**多数投票反推**（2019 Final Q3(b)）：3 棵决策树，新顾客 income = low，ensemble 预测 No。Classifier 3 在 income = low 时投 Yes → Classifier 1、2 **都必须**投 No → **child = no**（C1）、**gender = female, race = white**（C2）；married 只在 Classifier 3 的 income = high 分支，**无法确定**。

**多任务学习 (multi-task learning)**：同时学**多个相关**任务并**共享**部分知识（如共享隐藏层）。

#### （2）不同类型数据上的数据仓库

L11 的数据仓库建在**关系表**上；原始数据是**图**时，“汇总”可如按性别合并结点为超级结点、边上记数量，得到“图视图”，同样要选择物化哪些图视图。

!!! tip "考点"
    - *An ensemble combines the predictions of several classifiers; the final class label is the one predicted by the majority of the classifiers.*
    - ensemble 是 *multiple classifiers for the same task*；multi-task learning 是 *one (group of) model(s) learning several related tasks jointly with shared parameters*。

### 数据流与 Web 数据库的进阶问题 { #s4 }

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

#### （1）数据流上的“新任务”

数据流约束：数据**无限**、只能**扫描一遍**、**内存有限**、实时响应；“新任务”= 把其他挖掘问题搬到流上。例：**滑动窗口上的 skyline**（历年 HW3 Q11）。

#### （2）Web 数据库的热门话题：同名歧义

课件 “name ambiguation” 即 **name disambiguation（姓名消歧）**：同一名字对应**多个真人**（板书例 “Wei WANG”），同一人也可能有多种写法；用合作者、会议、关键词等特征聚类同名记录，每簇对应一人。

!!! tip "考点"
    *Name disambiguation: the same name may refer to different real-world persons (e.g., many researchers are called “Wei Wang”); the task is to partition the records with the same name into groups so that each group corresponds to one person, typically by clustering with features such as co-authors, venues and topics.*

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

历年 Final skyline 题：2019 Q6（全空间 / 子空间 skyline + 证明）、2019 Q7(a)（散点图，larger is better）、2020 Q10（支配图）、2022 Q8(a)。

#### Skyline

**支配 (dominate)**（越小越好）：$p\prec q$ ⇔ $p$ 每一维都不比 $q$ 差，且至少一维严格更好：

$$
p\prec q\iff\big(\forall i:\ p_i\le q_i\big)\ \text{and}\ \big(\exists j:\ p_j<q_j\big)
$$

“a larger value is more preferable” 时把 $\le$、$<$ 换成 $\ge$、$>$；**完全相同**的两点互不支配；支配有传递性。

**Skyline** = 不被任何其他点支配的点：

$$
\text{SKY}(D)=\{\,p\in D\mid\nexists q\in D:\ q\prec p\,\}
$$

*A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point.*

散点图读 skyline：越大越好找**右上方阶梯边界**，越小越好找**左下方**。

**子空间 skyline (subspace skyline)**：把点投影到 $D'\subseteq D$ 上，投影不被其他点投影支配的点组成 $\text{SKY}(D')$。

**三个结论**（历年必考）：① 全空间 skyline 点不一定在子空间 skyline；② 子空间 skyline 点不一定在全空间 skyline（投影打平）；③ 每个子空间 skyline 至少有一个点在全空间 skyline 里，官方证明（2019 Q6(iv)）用反证法，分 “$D'$ 是否包含 $q$ 严格更好的那一维” 两种情况。若每维取值互不相同，则 $\text{SKY}(D')\subseteq\text{SKY}(D)$，② 的反例**一定**来自投影相等。

**三种算法**：*(a) 两两比较*：$O(n^2d)$，手算用此法。*(b) 排序扫描（without R-tree）*：按各维之和升序处理，不被 $S$ 中点支配就加入 $S$；支配 $p$ 的点各维之和严格更小、必先处理，所以只需与 $S$ 比较，进入 $S$ 的点永不被踢出。

*(c) BBS (Branch-and-Bound Skyline，用 R-tree)*：MBR = 包住一组点的最小轴平行矩形；mindist = 到原点的 L1 距离（点为各维之和，MBR 为**左下角**坐标之和）。

```text
输入：R-tree；S ← ∅                     // S 存放 skyline
把根结点的所有项 (entry) 按 mindist 放入最小堆
while 堆非空:
    取出 mindist 最小的项 e
    if e 被 S 中某点支配:  丢弃 e         // 对 MBR 用其左下角判断
    else if e 是内部结点:
        for e 的每个子项 e_i:
            if e_i 不被 S 中任何点支配:  把 e_i 放入堆
    else:                                 // e 是数据点
        把 e 加入 S
输出 S
```

MBR 左下角被 skyline 点支配 → 整个矩形都被支配，**整棵子树不必读取**。

**支配图 (dominance graph)**：$p\prec q$ 则画边 $p\to q$；**入度为 0 的结点 = skyline**。删去能由传递性推出的边得 *concise dominance graph*（2020 Q10），skyline 不变。

#### 周期模式 (periodic patterns)

时间序列中**每隔固定周期重复出现**的模式。

!!! tip "考点（skyline，历年 Final 高频）"
    1. 先确认 *smaller* / *larger is more preferable*，答案写成集合；子空间 skyline 先写投影，投影相同的点**都**保留。
    2. 判断题都答 **No** 并举反例：全空间 skyline 点在子空间中被支配；子空间 skyline 点因投影打平进入、在 D 中被支配。
    3. 证明 “there exists a point p in S′ such that p is in S” 用反证法；支配图删点后要把被它隔开的支配关系重新连上，再去掉冗余边。

!!! warning "易错点"
    相同的点（或投影）**互不支配**，都可能在 skyline 中（2019 Q6(b)(i) 陷阱）；支配需“至少一维**严格**更好”。

### ✍️ 练习 · 历年课堂练习 EX12 Q1 · Skyline（越大越好）与 R*-tree 算法的修改 { #PEX12-Q1 }

<span class="src src-expast">历年课堂练习 EX12 Q1（Fall 2022）</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)

二维手算法（越大越好）：按 x 从大到小扫描（x 相同时先看 y 大的），记住“目前见过的最大 y”；某点的 y **严格大于**它，该点就在 skyline 里并更新最大 y，否则它被前面的某个点支配。

!!! question "题目（原文）"
    COMP5331 Knowledge Discovery in Databases (Fall Semester 2022) — Exercise 12 — Multi-Criteria Decision Making

    **Q1 Skyline**

    Suppose we are given the following points. Their x coordinates and y coordinates are shown as follows.

    *[原题是 0–10 × 0–10 网格上的散点图（没有点 j），下表为从图中读出的坐标]*

    | Point | x | y |
    |---|---|---|
    | a | 1 | 9 |
    | b | 2 | 10 |
    | c | 4 | 8 |
    | d | 6 | 7 |
    | e | 8 | 6 |
    | f | 7 | 5 |
    | g | 5 | 6 |
    | h | 4 | 3 |
    | i | 3 | 2 |
    | m | 6 | 2 |
    | n | 8 | 3 |
    | k | 9 | 1 |
    | l | 10 | 4 |

    Suppose that, for each coordinate, a larger value is more preferable.

    (a) What is the skyline in this example?

    (b) In the lecture notes, we learnt that we can make use of R*-tree for finding the skyline when the data has the feature that a smaller value is more preferable. How can we modify the algorithm so that the algorithm can handle the data where a larger value is more preferable?

??? success "分步解析与答案"
    **(a) 用“按 x 从大到小扫描”求 skyline（越大越好）**

    | 顺序 | 点 (x, y) | 目前最大 y | y 是否严格更大？ | 结论 |
    |---|---|---|---|---|
    | 1 | l (10, 4) | −∞ | 是 | **skyline**，最大 y ← 4 |
    | 2 | k (9, 1) | 4 | 否 | 被 l 支配 |
    | 3 | e (8, 6) | 4 | 是 | **skyline**，最大 y ← 6 |
    | 4 | n (8, 3) | 6 | 否 | 被 e 支配（x 相同、y 更小） |
    | 5 | f (7, 5) | 6 | 否 | 被 e 支配 |
    | 6 | d (6, 7) | 6 | 是 | **skyline**，最大 y ← 7 |
    | 7 | m (6, 2) | 7 | 否 | 被 d 支配 |
    | 8 | g (5, 6) | 7 | 否 | 被 d 支配 |
    | 9 | c (4, 8) | 7 | 是 | **skyline**，最大 y ← 8 |
    | 10 | h (4, 3) | 8 | 否 | 被 c 支配 |
    | 11 | i (3, 2) | 8 | 否 | 被 c 支配 |
    | 12 | b (2, 10) | 8 | 是 | **skyline**，最大 y ← 10 |
    | 13 | a (1, 9) | 10 | 否 | 被 b 支配 |

    **答案：Skyline = {b, c, d, e, l}**

    **(b) 把“越小越好”的 R\*-tree 算法改成“越大越好”**

    R\*-tree skyline 算法即 BBS，要改两处：min-heap（按 MBR 左下角坐标和取项）与“越小越好”的支配判断。

    **答案**：两种方法，任写其一。

    - **Approach 1**：multiply all coordinates by −1（把每个坐标乘以 −1），越大越好就变成了越小越好，然后直接使用原有的 skyline 算法（也可以用 “最大值 − 坐标” 做同样的变换，避免负数）。
    - **Approach 2**：modify the algorithm with the following steps:
        - use a **max-heap** instead of a min-heap（键值改为 MBR **右上角**，即最好的那个角的坐标之和）；
        - the definition of dominance is changed to a reverse meaning (i.e., a larger value is more preferable).

    **考场标准答法（English）**：(a) Skyline = {b, c, d, e, l}. (b) Approach 1: multiply every coordinate by −1 (or replace each value v by max − v), so that a smaller value is more preferable, and run the original R*-tree (BBS) skyline algorithm. Approach 2: modify the algorithm to use a max-heap instead of a min-heap (keyed by the sum of the coordinates of the upper-right corner of each MBR) and reverse the definition of dominance so that a larger value is more preferable.

!!! warning "易错点"
    本题和 [Final 2019 Q7(a)](../papers/final-2019.md#q7a) 越大越好，[Final 2019 Q6](../papers/final-2019.md#q6) 越小越好。

### ✍️ 练习 · 历年作业 HW3 Q10 · 全空间与子空间 Skyline（同 Final 2019 Q6） { #PHW3-Q10 }

<span class="src src-hwpast">历年作业 HW3 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)

同 Final 2019 Q6：数据 a: (4, 2, 1), b: (6, 5, 5), c: (1, 2, 2), d: (7, 2, 1), e: (1, 2, 3)（smaller is better），完整解析见 [Final 2019 Q6](../papers/final-2019.md#q6)。

速查（官方答案）：(a) Skyline = {a, c}；(b)(i) {D1, D2}：{c, e}，{D2, D3}：{a, d}，{D1, D3}：{a, c}；(ii) No（a 在全空间 skyline 中，但不在 {D1, D2} 的 skyline 中）；(iii) No（e 在 {D1, D2} 的 skyline 中，但不在全空间 skyline 中）；(iv) 反证法，分 “D′ 含 / 不含 q 严格更好的那一维” 两种情况。

### ✍️ 练习 · 历年作业 HW3 Q12 · 类别属性偏好下的 Skyline 集合关系 { #PHW3-Q12 }

<span class="src src-hwpast">历年作业 HW3 Q12</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)

!!! question "题目（原文）"
    In the skyline analysis we learnt in class, we assume that each attribute follows a particular ordering. For example, in attribute Price, a smaller value is more preferable. However, some categorical attributes (e.g., brand name) do not have this pre-defined ordering. Some customers prefer one brand name a to another brand name b while some prefer b to a. If a customer prefers a to b, we denote it by a pair (a, b). A customer can specify a set P of preferences which include multiple pairs. Denote the skyline for a set P of preferences to be SKY(P). Consider three hotels with two attributes, Price and Brand Name: h1 (100, Royal), h2 (200, Marriott) and h3 (250, Marriott). If P = {}, then SKY(P) = {h1, h2}. If P = {(Royal, Marriott)}, then SKY(P) = {h1}. If P = {(Marriott, Royal)}, then SKY(P) = {h1, h2}. Suppose that C is a set containing all values (e.g., Royal and Marriott) in the categorical attribute (e.g., Brand Name). Let $P_a=\{(a,y)\mid y\in C\setminus\{a\}\}$, $P_b=\{(b,y)\mid y\in C\setminus\{b\}\}$, and $P_{a\lt b}=\{(a,y)\mid y\in C\setminus\{a\}\}\cup\{(b,y)\mid y\in C\setminus\{a,b\}\}$.
    Let $X=SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$. Given a set S of points and a in C, we denote K(S, a) to be the set of points in S which categorical attribute value is a.

    (a) Is "$X\subseteq SKY(P_a)$" true? If yes, prove it formally. If no, please give a counter example.

    (b) Is "$X\subseteq SKY(P_b)$" true? If yes, prove it formally. If no, please give a counter example.

    (c) Is "$X\subseteq K(SKY(P_a),a)$" true? If yes, prove it formally. If no, please give a counter example.

    (d) Is "$X\subseteq K(SKY(P_b),b)$" true? If yes, prove it formally. If no, please give a counter example.

??? success "分步解析与答案"
    - 有偏好集合 P 时：h 支配 h′ ⇔ 价格 ≤、品牌相同或 (h 的品牌, h′ 的品牌) ∈ P，且至少一项严格更好；没写进 P 的不同品牌**不可比**（可由题目三个例子验证）。
    - $P_a$：a 最好；$P_b$：b 最好；$P_{a\lt b}$：a 第一、b 第二。关键观察：$P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$。

    **(a) Yes（官方解答）**

    It is sufficient to prove "$SKY(P_{a\lt b})\subseteq SKY(P_a)$" (because $X\subseteq SKY(P_{a\lt b})$). Note that $P_a\subseteq P_{a\lt b}$. It is easy to verify that for any two sets P and P′ containing preferences, if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$, since there are more dominance relationships in the data set for P′ and thus more points in the dataset are dominated. Since $P_a\subseteq P_{a\lt b}$, we have $SKY(P_{a\lt b})\subseteq SKY(P_a)$. Thus, $X\subseteq SKY(P_a)$.

    **(b) No（官方解答）**

    Counter-example：h1: (100, Royal)，h2: (200, Marriott)，h3: (250, Marriott)。Let a = "Marriott" and b = "Royal". We have:

    - $SKY(P_a)=\{h_1,h_2\}$
    - $SKY(P_b)=\{h_1\}$
    - $SKY(P_{a\lt b})=\{h_1,h_2\}$
    - $SKY(P_a)\cap SKY(P_b)=\{h_1\}$

    So, $X=SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]=\{h_2\}$. Note that $X\not\subseteq SKY(P_b)$.

    **(c) Yes（官方解答）**

    Note that the major difference between $P_a\cup P_b$ and $P_{a\lt b}$ is that $P_a\cup P_b$ is equal to $P_{a\lt b}$ but contains one more pair (b, a). Also note that $SKY(P_a)\cap SKY(P_b)$ corresponds to $SKY(P_a\cup P_b)$. (Note that $P_a\cup P_b$ can contain a contradictory order, but it doesn't matter.)

    In (a), we know that if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$. We deduce that for each point $q\in SKY(P)-SKY(P')$, there exists a pair $(x,y)\in P'-P$ such that the C value of q is y.

    In our case, where P′ = $P_a\cup P_b$ and P = $P_{a\lt b}$ (原文此处写作 “$P_a\cap P_b$”，按上下文应为 ∪，属笔误), we conclude that for each point $q\in SKY(P_{a\lt b})-SKY(P_a\cup P_b)$, we have the pair (b, a) ($\in[P_a\cup P_b-P_{a\lt b}]$) such that the C value of q is a.

    Note that $X=SKY(P_{a\lt b})-SKY(P_a\cup P_b)$ (or $SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$). We conclude that each point in X has the C value equal to a. From (a), we know that $X\subseteq SKY(P_a)$. We deduce that $X\subseteq K(SKY(P_a),a)$.

    **(d) No（官方解答）**

    We can use the counter example in (b). $X=\{h_2\}$. The C value of $h_2$ is a. Thus, $h_2\notin K(SKY(P_b),b)$. Thus, $X\not\subseteq K(SKY(P_b),b)$.

    **考场标准答法（English）**：(a) Yes. Since $P_a\subseteq P_{a\lt b}$ and more preferences give more dominance relationships, $SKY(P_{a\lt b})\subseteq SKY(P_a)$, and $X\subseteq SKY(P_{a\lt b})$. (b) No. Counterexample: h1 (100, Royal), h2 (200, Marriott), h3 (250, Marriott) with a = Marriott and b = Royal gives X = {h2}, but h2 ∉ SKY(P_b). (c) Yes. $P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$ and $SKY(P_a)\cap SKY(P_b)=SKY(P_a\cup P_b)$, so every point of X is dominated only because of the extra pair (b, a); hence its brand is a, and together with (a), $X\subseteq K(SKY(P_a),a)$. (d) No. Same counterexample: h2 has brand a, so h2 ∉ K(SKY(P_b), b).

!!! warning "易错点"
    偏好集合**变大**，skyline **变小**；只有两个品牌时 $P_{a\lt b}$ 第二部分为空，$P_{a\lt b}=P_a$；反例题要把每个 SKY 都算出来，明确写 “X = {h2}，h2 ∉ …”。

### ✍️ 练习 · 历年作业 HW3 Q11 · 滑动窗口上的 Skyline（dominance graph） { #PHW3-Q11 }

<span class="src src-hwpast">历年作业 HW3 Q11</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)；滑动窗口见 [L12 · 滑动窗口中的频繁项集挖掘](L12-data-stream.md#s44)–[按批 (batch) 维护滑动窗口](L12-data-stream.md#s46)

相关真题：[Final 2020 Q10](../papers/final-2020.md#q10)（concise dominance graph：in-degree 为 0 的结点就是 skyline）。

!!! question "题目（原文）"
    Suppose that we want to find the skyline with a sliding window of size N where N is a positive integer and a user parameter. In order to achieve this purpose, we can use a data structure D to find the skyline with a sliding window of size N.

    Please suggest an algorithm with data structure D for this problem. You can design data structure D with the following requirement.

    - Suppose that S is the skyline over the most recent N points. The time complexity to output the skyline over the most recent N points (if needed) is O(|S|).
    - D should include a graph where each vertice/node in the graph corresponds to a point in the sliding window (which has not been removed for the previous requirement).

??? success "分步解析与答案"
    **官方解答**

    a. We propose a dominance graph G for the data structure. V is a set of points in the sliding window which may become a skyline point currently or later. E is a set of edges where each edge corresponds to a dominance relationship, e.g., an edge (u, v) corresponds to that point u dominates point v. Besides, we maintain a list L containing all points (or nodes) with in-degree = 0.

    Algorithm:

    ```text
    1.  -L ← Φ
    2.  -V ← Φ
    3.  -E ← Φ
    4.  -G ← (V, E)
    5.  -When there is a new point P_new,
    6.      -if there is a point P_old which expires,
    7.          -remove point P_old from V
    8.          -remove all edges involving P_old from E
    9.          -for each edge removal, update L if ∃ a point has in-degree = 0
    10.             (by inserting this point with in-degree = 0 into L)
    11.     -V ← V ∪ {P_new}
    12.     -for each point q ∈ V which is dominated by P_new,
    13.         -E ← E ∪ {P_new, q}
    14.         -for each edge addition, update L if ∃ a point in L has in-degree updated to non-zero
    15.             (by deleting this point from L)
    16.     -for each point q ∈ V which dominates P_new,
    17.         -E ← E ∪ {q, P_new}
    18. -Output all points (or nodes) with in-degree = 0 (by using L).
    ```

    It is easy to see that the output cost is O(L) = O(|S|).

    隐含细节：P_new 入度为 0 时也要放进 L，删除的 P_old 若在 L 中也要删；插入代价 O(|V|)，题目只要求**输出** O(|S|)；被**更新**的点支配的点在过期前不可能回到 skyline，可直接删掉（即题目 “which has not been removed” 的暗示）。

    **考场标准答法（English）**：Maintain a dominance graph G = (V, E) over the points in the window, where an edge (u, v) means u dominates v, and a list L of nodes with in-degree 0. When a new point arrives, delete the expired point and its edges, inserting into L any node whose in-degree drops to 0. Insert the new point, add edges from it to the points it dominates (removing those points from L) and edges from the points that dominate it (adding the new point to L if its in-degree is 0). The skyline is exactly the set of nodes with in-degree 0, so outputting L takes O(|S|) time.

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### 社交网络与隐私问题 { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

#### （1）社交网络

社交网络 = 图（人是结点，朋友关系是边）：结点相似度、图划分（圈子）、PageRank / HITS（影响力）、GNN（预测属性）。

#### （2）隐私问题：去掉姓名还不够

!!! example "2026-11-27 课堂板书：隐私保护的数据发布"
    原始数据（Name 划掉，Disease 为敏感属性），表下写 **87%**：

    | ~~Name~~ | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|---|
    | ~~Trump~~ | M | 11234 | President | HIV |
    | ~~Ray~~ | M | 11222 | Prof. | none |

    修改后的数据 (Modified Data)：

    | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|
    | M | 112\*\* | any | HIV |
    | M | 112\*\* | any | none |

1. **只删姓名不够**：Gender、Zipcode、Occupation 组合仍能唯一确定一个人，与公开资料对照即知其疾病（**linking attack**）；**87%**：约 87% 美国人可凭 {5 位邮编、性别、出生日期} 被唯一识别（Sweeney）。
2. **泛化 (generalize)** 准标识符 (quasi-identifier)：每条记录至少与另外 $k-1$ 条相同，即 **k-anonymity**（这里 $k=2$）；代价是 privacy–utility trade-off。

!!! tip "考点"
    *Removing explicit identifiers (e.g., names) is not enough, because the remaining attributes such as gender, zip code and occupation can be linked with external data to re-identify a person and reveal the sensitive attribute (e.g., disease). We can generalize these attributes (e.g., zip code 11234 → 112\*\*, occupation → “any”) so that each record is indistinguishable from at least k−1 other records.*

### 图数据与深度学习 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

### 聊天机器人 (Chatbot) 的定义 { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

!!! tip "考点"
    背定义原句：*A chatbot is a computer program or an artificial intelligence which conducts a conversation.*

### 看图说话：人类 vs 机器人 { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

**Picture Description**（image captioning）：CNN 提取图像特征 → 作为初始隐藏状态 → RNN / LSTM 逐词生成。

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 |
|---|---|
| 极大频繁项集 | 频繁，所有真超集都不频繁（丢失子集的 support） |
| 闭频繁项集 | 频繁，所有真超集 support **严格小于**自己（可还原 support） |
| 支配（越小越好） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$；子空间 skyline 用投影判断 |
| 支配图 | $p\to q$ 表示 $p\prec q$；skyline = 入度为 0 的结点（滑动窗口输出 $O(\lvert S\rvert)$） |

**Skyline 算法**：两两比较 $O(n^2d)$；排序扫描（各维之和升序，不被 $S$ 支配就加入）；BBS（最小堆按 mindist 取项，被 $S$ 支配的 MBR 整棵子树剪掉）；越大越好：坐标取负套原算法，或改最大堆并反转支配定义。

**陷阱**：相同的点 / 投影互不支配；全空间与子空间 skyline 互不包含，但交集一定非空；去掉姓名 ≠ 匿名。