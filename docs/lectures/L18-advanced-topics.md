# L18 · 高级专题 (Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q6](../papers/final-2019.md#q6) · [2019 Q7(a)](../papers/final-2019.md#q7a) · [2020 Q10(a)](../papers/final-2020.md#q10a) · [2020 Q10(b)](../papers/final-2020.md#q10b) · [2020 Q10(c)](../papers/final-2020.md#q10c) · [2022 Q8(a)](../papers/final-2022.md#q8a)

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### 关联分析与聚类的进阶问题 { #s2 }

![L18 Slide 2](../assets/slides/L18/s002.jpg){ .slide loading=lazy }

#### （1）为什么频繁项集需要“更紧凑的表示”

**极大频繁项集 (maximal)**：频繁，且真超集都不频繁。能推出哪些项集频繁，但丢失 support。

**闭频繁项集 (closed)**：频繁，且没有真超集与它 support 相同。可还原 support：$\text{sup}(X)$ = 包含 $X$ 的闭频繁项集 support 的最大值。$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$。

#### （2）子空间聚类：怎样找“有意思的子空间”

L06 的两种方法都用 Apriori 式**向下封闭**剪枝：定义度量，找单调性质，自底向上生成、剪枝。

| 方法 | “有意思”的标准 | 向下封闭 |
|---|---|---|
| Dense unit-based | 单元内点的比例 $\ge$ 阈值 | [L06 · Step 1 的关键性质：向下封闭](L06-subspace-clustering.md#s14) |
| Entropy-based | $H(X_1,\dots,X_k)\le\omega$ | [L06 · 性质（引理）：good clustering 向下封闭](L06-subspace-clustering.md#s47) |

### 分类与数据仓库的进阶问题 { #s3 }

![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }

#### （1）集成分类器 (ensemble) 与多数投票

集成：训练多个分类器，**多数投票 (majority voting)**。

**多数投票反推**（2019 Final Q3(b)）：income = low 时 Classifier 3 投 Yes，ensemble 预测 No ⇒ Classifier 1、2 **都投 No** ⇒ **child = no**（C1），**gender = female, race = white**（C2）。married 只在 Classifier 3 的 income = high 分支，**无法确定**。

**多任务学习 (multi-task learning)**：同时学多个相关任务并共享部分知识。

#### （2）不同类型数据上的数据仓库

原始数据是**图**时，可按属性（如性别）合并结点为超级结点、边上记数量，得到“图视图”，同样要选择物化哪些图视图。

### 数据流与 Web 数据库的进阶问题 { #s4 }

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

#### （1）数据流上的“新任务”

把其他挖掘问题搬到流上（一遍扫描、内存有限），例：**滑动窗口上的 skyline**（历年 HW3 Q11）。

#### （2）Web 数据库的热门话题：同名歧义

课件 “name ambiguation” 即 **name disambiguation**：同一名字对应多个真人（板书例 “Wei WANG”），按合作者、会议等特征聚类同名记录，每簇一人。

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

#### Skyline

**支配**（越小越好）：

$$
p\prec q\iff\big(\forall i:\ p_i\le q_i\big)\ \text{and}\ \big(\exists j:\ p_j<q_j\big)
$$

“a larger value is more preferable” 时把 $\le$、$<$ 换成 $\ge$、$>$。

**Skyline**：

$$
\text{SKY}(D)=\{\,p\in D\mid\nexists q\in D:\ q\prec p\,\}
$$

散点图读 skyline：越大越好找**右上方阶梯边界**，越小越好找**左下方**。

**子空间 skyline**：把点投影到 $D'\subseteq D$ 上求 skyline，得 $\text{SKY}(D')$。

**三个结论**（历年必考）：

1. 全空间 skyline 点不一定在子空间 skyline。
2. 子空间 skyline 点不一定在全空间 skyline（反例一定来自投影相等）。
3. 每个子空间 skyline 至少有一个点在全空间 skyline 里（2019 Q6(iv) 官方用反证法，分 “$D'$ 是否包含 $q$ 严格更好的那一维” 两种情况）。

**算法**：

- 两两比较：$O(n^2d)$，手算用此法。
- 排序扫描：按各维之和升序处理，不被 $S$ 中点支配就加入 $S$（支配者之和更小、必先处理）。
- BBS（R-tree）：最小堆按 mindist（到原点的 L1 距离，MBR 取左下角）取项，被 $S$ 支配则丢弃（整棵子树不必读取），内部结点展开子项，数据点加入 $S$。

**支配图**：$p\prec q$ 则画边 $p\to q$，**入度为 0 的结点 = skyline**。删去能由传递性推出的边得 *concise dominance graph*（2020 Q10），skyline 不变。

#### 周期模式 (periodic patterns)

时间序列中每隔固定周期重复出现的模式。

!!! tip "考点（skyline，历年 Final 高频）"
    先确认 *smaller* / *larger is more preferable*。全空间 vs 子空间判断题都答 **No** 并举反例，“there exists a point p in S′ such that p is in S” 用反证法。

!!! warning "易错点"
    - 相同的点（或投影）**互不支配**，都可能在 skyline 中（2019 Q6(b)(i)）。
    - 支配图删点后要把被它隔开的支配关系重新连上，再去掉冗余边。

### ✍️ 练习 · 历年课堂练习 EX12 Q1 · Skyline（越大越好）与 R*-tree 算法的修改 { #PEX12-Q1 }

<span class="src src-expast">历年课堂练习 EX12 Q1（Fall 2022）</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)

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
    **(a)** 按 x 降序扫描，y 严格大于目前最大 y 即为 skyline：l (10, 4) ✓，k ✗，e (8, 6) ✓，n ✗，f ✗，d (6, 7) ✓，m ✗，g ✗，c (4, 8) ✓，h ✗，i ✗，b (2, 10) ✓，a ✗。

    **答案：Skyline = {b, c, d, e, l}**

    **(b) 答案**（任写其一）：

    - **Approach 1**：multiply all coordinates by −1，然后直接使用原有的 skyline 算法。
    - **Approach 2**：modify the algorithm with the following steps:
        - use a **max-heap** instead of a min-heap（键值为 MBR **右上角**坐标之和）
        - the definition of dominance is changed to a reverse meaning (i.e., a larger value is more preferable).

### ✍️ 练习 · 历年作业 HW3 Q10 · 全空间与子空间 Skyline（同 Final 2019 Q6） { #PHW3-Q10 }

<span class="src src-hwpast">历年作业 HW3 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)

数据 a: (4, 2, 1), b: (6, 5, 5), c: (1, 2, 2), d: (7, 2, 1), e: (1, 2, 3)（smaller is better），完整解析见 [Final 2019 Q6](../papers/final-2019.md#q6)。

速查（官方答案）：

- (a) Skyline = {a, c}
- (b)(i) {D1, D2}：{c, e}，{D2, D3}：{a, d}，{D1, D3}：{a, c}
- (ii) No（a 在全空间 skyline 中，但不在 {D1, D2} 的 skyline 中）
- (iii) No（e 在 {D1, D2} 的 skyline 中，但不在全空间 skyline 中）
- (iv) 反证法，分 “D′ 含 / 不含 q 严格更好的那一维” 两种情况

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

    In our case, where P′ = $P_a\cup P_b$ and P = $P_{a\lt b}$ (原文写作 “$P_a\cap P_b$”，应为 ∪), we conclude that for each point $q\in SKY(P_{a\lt b})-SKY(P_a\cup P_b)$, we have the pair (b, a) ($\in[P_a\cup P_b-P_{a\lt b}]$) such that the C value of q is a.

    Note that $X=SKY(P_{a\lt b})-SKY(P_a\cup P_b)$ (or $SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$). We conclude that each point in X has the C value equal to a. From (a), we know that $X\subseteq SKY(P_a)$. We deduce that $X\subseteq K(SKY(P_a),a)$.

    **(d) No（官方解答）**

    We can use the counter example in (b). $X=\{h_2\}$. The C value of $h_2$ is a. Thus, $h_2\notin K(SKY(P_b),b)$. Thus, $X\not\subseteq K(SKY(P_b),b)$.

!!! warning "易错点"
    - 偏好集合**变大**，skyline **变小**。
    - 只有两个品牌时 $P_{a\lt b}=P_a$。

### ✍️ 练习 · 历年作业 HW3 Q11 · 滑动窗口上的 Skyline（dominance graph） { #PHW3-Q11 }

<span class="src src-hwpast">历年作业 HW3 Q11</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)，滑动窗口见 [L12 · 滑动窗口中的频繁项集挖掘](L12-data-stream.md#s44)–[按批 (batch) 维护滑动窗口](L12-data-stream.md#s46)

相关真题：[Final 2020 Q10](../papers/final-2020.md#q10)。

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

    - 补充：P_new 入度为 0 时也要放进 L，过期的 P_old 若在 L 中也要删。
    - 被**更新**的点支配的点在过期前不会回到 skyline，可直接删掉（即题目 “which has not been removed” 的暗示）。

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### 社交网络与隐私问题 { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

#### （1）社交网络

社交网络 = 图：结点相似度、图划分、PageRank / HITS、GNN。

#### （2）隐私问题：去掉姓名还不够

- 准标识符（Gender、Zipcode、Occupation）组合仍能与公开数据链接，重识别个人并得知其疾病（**linking attack**）。板书 87%：约 87% 美国人可凭 {5 位邮编、性别、出生日期} 唯一识别。
- 对策：**泛化**准标识符（11234 → 112\*\*，Occupation → any），使每条记录至少与另外 $k-1$ 条相同（**k-anonymity**）。

### 图数据与深度学习 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

### 聊天机器人 (Chatbot) 的定义 { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

### 看图说话：人类 vs 机器人 { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 |
|---|---|
| 极大频繁项集 | 频繁，所有真超集都不频繁（丢失 support） |
| 闭频繁项集 | 频繁，所有真超集 support **严格小于**自己（可还原 support） |
| 支配（越小越好） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$，子空间 skyline 用投影判断 |
| 支配图 | $p\to q$ 表示 $p\prec q$，skyline = 入度为 0 的结点（滑动窗口输出 $O(\lvert S\rvert)$） |

**Skyline 算法**：两两比较 $O(n^2d)$。排序扫描（各维之和升序，不被 $S$ 支配就加入）。BBS（最小堆按 mindist 取项，被 $S$ 支配的 MBR 整棵子树剪掉）。越大越好：坐标取负套原算法，或改最大堆并反转支配定义。