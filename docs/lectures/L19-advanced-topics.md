# L19 · 高级专题 (Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q6](../papers/final-2019.md#q6) · [2019 Q7(a)](../papers/final-2019.md#q7a) · [2020 Q10(a)](../papers/final-2020.md#q10a) · [2020 Q10(b)](../papers/final-2020.md#q10b) · [2020 Q10(c)](../papers/final-2020.md#q10c) · [2022 Q8(a)](../papers/final-2022.md#q8a)

## 本章导学 { #intro }

**本章内容**：最后一讲，没有新算法。按课程主题（关联、聚类、分类、数据仓库、数据流、Web 数据库）各提一个前沿问题，再列出热门方向（社交网络、隐私、图数据、深度学习、聊天机器人、看图说话）。可能考概念简答（如 “What is a chatbot?”、“Why is removing names not enough to protect privacy?”）。

**真正有计算量的考点**：

1. **Skyline**：2026 课件只在 [决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5) 点名，但历年 Final 每年都考（2019 Q6、2019 Q7(a)、2020 Q10、2022 Q8(a)），历年作业 HW3 Q10–Q12、课堂练习 EX12 也有。[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5) 下整理了定义、手算、子空间 skyline、证明、算法和支配图。
2. **Ensemble 多数投票反推**：2019 Final Q3(b)，见 [分类与数据仓库的进阶问题](#s3)。

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### 关联分析与聚类的进阶问题 { #s2 }

![L19 Slide 2](../assets/slides/L19/s002.jpg){ .slide loading=lazy }

- **Association / Frequent Itemset** → “How to represent frequent itemsets? (e.g., maximal frequent itemsets and regular itemsets)”
- **Clustering** → “How to perform subspace clustering? (e.g., how to find some interesting subspaces)”

#### （1）为什么频繁项集需要“更紧凑的表示”

Apriori / FP-growth 输出**所有**频繁项集。由 Property 1（频繁项集的每个真子集都频繁），一个 100 项的频繁项集就有 $2^{100}-1\approx1.27\times10^{30}$ 个频繁的非空子集，根本输出不完。所以要用一小部分“代表”表示全部频繁项集。

**极大频繁项集 (maximal frequent itemset)**：自己是频繁的，但它的**任何真超集都不频繁**。

$$
X\text{ is maximal frequent}\iff\text{sup}(X)\ge\text{threshold}\ \text{and}\ \forall Y\supsetneq X:\ \text{sup}(Y)<\text{threshold}
$$

由 Property 1，所有频繁项集 = 所有极大频繁项集的非空子集之并。所以只存极大频繁项集，就**不丢失“哪些项集是频繁的”这一信息**。代价是丢失了每个项集的**具体 support**。

**闭频繁项集 (closed frequent itemset)**：自己是频繁的，并且**没有任何真超集的 support 和它相同**。

$$
X\text{ is closed}\iff\forall Y\supsetneq X:\ \text{sup}(Y)<\text{sup}(X)
$$

闭频繁项集可以还原出每个频繁项集的**准确 support**：$\text{sup}(X)$ 等于“包含 $X$ 的闭频繁项集里 support 的最大值”。

!!! example "手算演示：用 L02 的 5 笔交易找极大 / 闭频繁项集（阈值 3）"
    数据就是 [L02 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](L02-association-rules.md#s9) 的表：t1 = {A, D}，t2 = {A, B, D, E}，t3 = {B, C}，t4 = {A, B, C, D, E}，t5 = {B, C, E}。阈值与 L02 一样取 support $\ge3$。

    **Step 1：1-项集。** A 出现在 t1, t2, t4 → 3；B 出现在 t2, t3, t4, t5 → 4；C：t3, t4, t5 → 3；D：t1, t2, t4 → 3；E：t2, t4, t5 → 3。五个全部频繁。

    **Step 2：2-项集**（逐个数同时包含两项的交易）：

    | 项集 | 出现在 | support | 频繁？ |
    |---|---|---|---|
    | {A, B} | t2, t4 | 2 | ✗ |
    | {A, C} | t4 | 1 | ✗ |
    | {A, D} | t1, t2, t4 | 3 | ✓ |
    | {A, E} | t2, t4 | 2 | ✗ |
    | {B, C} | t3, t4, t5 | 3 | ✓ |
    | {B, D} | t2, t4 | 2 | ✗ |
    | {B, E} | t2, t4, t5 | 3 | ✓ |
    | {C, D} | t4 | 1 | ✗ |
    | {C, E} | t4, t5 | 2 | ✗ |
    | {D, E} | t2, t4 | 2 | ✗ |

    **Step 3：3-项集。** 用 Apriori 的 join：只有 {B, C} 和 {B, E} 前缀相同，join 出 {B, C, E}；prune 时它的子集 {C, E} 不频繁，被剪掉。所以没有频繁 3-项集（直接数也一样：{B, C, E} 只在 t4, t5 出现，support 为 2）。

    **全部频繁项集共 8 个**：{A}, {B}, {C}, {D}, {E}, {A, D}, {B, C}, {B, E}。

    **Step 4：极大频繁项集。** {A, D}、{B, C}、{B, E} 都没有频繁的超集，是极大的。{A} 有频繁超集 {A, D}，不是极大的；C、D、E 同理；{B} 有频繁超集 {B, C}，也不是。
    → **Maximal = {A, D}, {B, C}, {B, E}**，共 3 个。核对：它们的非空子集分别有 3、3、3 个，{B} 被数了两次，$3+3+3-1=8$，正好还原出全部 8 个频繁项集。

    **Step 5：闭频繁项集。**

    - {B}：support 4，超集 {A, B} = 2、{B, C} = 3、{B, D} = 2、{B, E} = 3 都小于 4，是**闭**的。
    - {A}：support 3，超集 {A, D} 也是 3，**不闭**。{D} 同样被 {A, D} 挡住，{C} 被 {B, C} 挡住，{E} 被 {B, E} 挡住。
    - {A, D}、{B, C}、{B, E}：support 3，所有超集都 $\le2$，是闭的。

    → **Closed = {B}, {A, D}, {B, C}, {B, E}**，共 4 个。还原 support 举例：$\text{sup}(\{A\})=\max\{\text{sup}(\{A,D\})\}=3$；$\text{sup}(\{B\})=\max\{4,3,3\}=4$。都与 Step 1 一致。

    **结论**：$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$，个数 $3\le4\le8$。

**regular itemsets**：课件没有展开，可理解为普通的（全部）频繁项集（与极大频繁项集这种压缩表示相对照），或指以较规则间隔反复出现的 regular pattern（与 [决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5) 的周期模式同类）。

#### （2）子空间聚类：怎样找“有意思的子空间”

即 [L07](L07-subspace-clustering.md) 的内容：高维数据的聚类结构只在**部分维度（子空间）**里出现，$d$ 维数据有 $2^d-1$ 个非空子空间（$d=10$ 时是 1023 个），不可能逐个检查。L07 的两种办法都借用 Apriori 的**向下封闭 (downward closure)** 剪枝：

| 方法 | “有意思”的标准 | 可剪枝的性质 |
|---|---|---|
| Dense unit-based（网格 + 稠密单元） | 单元内点的比例 $\ge$ 阈值（如 20%）；簇 = 相连稠密单元的**极大**集合 | [L07 · Step 1 的关键性质：向下封闭](L07-subspace-clustering.md#s14)：$k$ 维里的簇，在任意 $(k-1)$ 维投影中仍是某个簇的一部分 |
| Entropy-based（熵） | $H(X_1,\dots,X_k)\le\omega$ 称为 good clustering（熵越小越“聚”） | [L07 · 性质（引理）：good clustering 向下封闭](L07-subspace-clustering.md#s47)：$k$ 维子空间 good，则其每个 $(k-1)$ 维投影也 good（因为 $H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_k)$） |

答法：**先定义“有意思”的度量（密度、熵……），再找出一条单调性质，像 Apriori 一样自底向上生成、剪枝。**

!!! tip "考点"
    - 本页是概念页，可能的简答：“Why do we need maximal frequent itemsets?” → *Because the number of frequent itemsets can be exponentially large (every subset of a frequent itemset is frequent), we store only the maximal ones; all frequent itemsets can be derived from them, though their exact supports are lost.*
    - 定义（英文）：*A frequent itemset X is maximal if none of its proper supersets is frequent.* / *A frequent itemset X is closed if none of its proper supersets has the same support as X.*
    - 子空间聚类计算题（dense unit、entropy）请到 [L07](L07-subspace-clustering.md) 练，历年 2019 Q9(b)、2020 Q8、2022 Q5 都考过。

!!! warning "易错点"
    - “极大”不是“最大”：极大 (maximal) 指不能再扩展，可以有多个，大小也可以不同。
    - 只给极大频繁项集时，**不能**得到 {A} 的准确 support，只知道它 $\ge$ 阈值。
    - 判断闭项集时比较的是“超集的 support 是否**等于**自己的 support”，不是和阈值比。

### 分类与数据仓库的进阶问题 { #s3 }

![L19 Slide 3](../assets/slides/L19/s003.jpg){ .slide loading=lazy }

- **Classification** → “How to train a ‘group’ of classifiers (or ensemble)? (e.g., multi-task learning)”
- **Data Warehouse** → “How to create the data warehouse over different types of data (e.g., graph data)?”

#### （1）集成分类器 (ensemble) 与多数投票

集成：训练**多个**分类器 $C_1,\dots,C_m$，对新样本各自预测，再**多数投票 (majority voting)** 得到最终结果。

!!! example "2026-11-27 课堂板书：5 个分类器投票"
    | 分类器 | C1 | C2 | C3 | C4 | C5 |
    |---|---|---|---|---|---|
    | 预测 | Yes | No | No | Yes | Yes |

    Yes 有 3 票，No 有 2 票，$3>2$，最终为 **Yes**。

**为什么“一群”比“一个”好**：只要每个分类器比瞎猜强、且犯错不太相关，多数同时犯错的概率远小于单个犯错。例：5 个**独立**分类器、每个错误率 0.3，至少 3 票错集成才错（二项分布 $P(k)=\binom{n}{k}e^k(1-e)^{n-k}$）：

$$
\begin{aligned}
P(\text{wrong})&=\binom{5}{3}0.3^3\,0.7^2+\binom{5}{4}0.3^4\,0.7+\binom{5}{5}0.3^5\\
&=10\times0.027\times0.49+5\times0.0081\times0.7+0.00243\\
&=0.1323+0.02835+0.00243=0.16308
\end{aligned}
$$

错误率从 30% 降到约 16.3%。**前提是分类器相互独立**（实际会用不同训练子集或属性制造差异）。

**多数投票的“反推”**是历年考过的题型。2019 Final Q3(b)：3 棵决策树组成 ensemble。已知新顾客 income = low，ensemble 预测 No，问能否反推出他的其他属性。思路：

1. Classifier 3 在 income = low 时直接输出 Yes，已经投了 1 票 Yes；
2. 3 票中要有 $\ge2$ 票 No，Classifier 1 和 Classifier 2 **都必须**投 No；
3. Classifier 1 在 income = low 时看 child：只有 child = no 才输出 No → **child = no**；
4. Classifier 2 只有在 gender = female 且 race = white 时输出 No → **gender = female, race = white**；
5. married 只出现在 Classifier 3 的 income = high 分支里，这位顾客走不到，所以**无法确定**。

官方答案正是：gender = female, race = white, child = no；married 无法得知。完整题目见 [2019 Final](../papers/final-2019.md)。

**多任务学习 (multi-task learning)**：一组模型同时学**多个相关**任务并**共享**部分知识，例如共享神经网络的隐藏层，同时预测“会不会买保险”和“会不会买车”。

| | Ensemble（集成） | Multi-task learning（多任务学习） |
|---|---|---|
| 任务数 | 1 个 | 多个相关任务 |
| 模型之间 | 相互独立训练，最后投票 | 共享部分参数 / 表示，联合训练 |
| 目的 | 提高同一任务的准确率 | 利用任务间的相关性互相帮助 |

#### （2）不同类型数据上的数据仓库

[L12](L12-data-warehouse.md) 的数据仓库建立在**关系表**上（GROUP BY 汇总 → data cube 视图 → 视图格 → 选物化视图）。本页问：原始数据是**图**（如社交网络）时，“汇总”是什么？例如按性别把同性别的结点合并成“超级结点”、边上记数量，得到“图视图”，同样会出现“该物化哪些图视图”的问题。

!!! tip "考点"
    - 多数投票：*An ensemble combines the predictions of several classifiers; the final class label is the one predicted by the majority of the classifiers.*
    - 反推题的套路：先把**已经确定**的票数算出来，再看剩下的分类器**必须**怎样投票，最后沿决策树路径读出属性值。路径上没出现的属性，答“cannot be determined”。
    - 区分：ensemble 是 *multiple classifiers for the same task*，multi-task learning 是 *one (group of) model(s) learning several related tasks jointly with shared parameters*。

!!! warning "易错点"
    - 反推时别忘了**已经投出的票**：2019 Q3(b) 里 Classifier 3 已投 Yes，所以另外两票必须**都**是 No，而不是“至少一票 No”。
    - 偶数个分类器可能平票，题目一般用奇数个分类器来避免这种情况。

### 数据流与 Web 数据库的进阶问题 { #s4 }

![L19 Slide 4](../assets/slides/L19/s004.jpg){ .slide loading=lazy }

- **Data Streams** → “How to perform new data mining tasks over data streams?”
- **Web DB** → “A hot topic (e.g., name ambiguation)”

#### （1）数据流上的“新任务”

数据流约束：数据**无限**到来、只能**扫描一遍**、**内存有限**并要求实时响应。已学过：频繁项（Sticky Sampling、Lossy Counting、Space-Saving）与滑动窗口（[L13](L13-data-stream.md)），Hoeffding Tree 与流聚类（[L14](L14-other-data-stream.md)）。“新任务”= 把其他挖掘问题搬到流上，并在“一遍扫描 + 有限内存”下给出算法和误差保证。例：**滑动窗口上的 skyline**（历年 HW3 Q11：用支配图维护最近 $N$ 个点的 skyline，输出代价为 $O(\lvert S\rvert)$）。

#### （2）Web 数据库的热门话题：同名歧义

课件写 “name ambiguation”，通常叫 **name disambiguation（姓名消歧）**：网上（论文库、网页）同一个名字可能对应**多个不同的真人**（2026-11-27 板书例子 “Wei WANG”：DBLP 里很多位研究者都叫 Wei Wang），也可能同一个人有多种写法。任务：判断**哪些记录属于同一个人**。做法：用合作者、会议、题目关键词等特征（如合作者集合的 Jaccard 相似度 $J(A,B)=\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}$）把同名记录聚类（[L04](L04-clustering.md)），每个簇对应一个人。

!!! tip "考点"
    - 简答：*Name disambiguation: the same name may refer to different real-world persons (e.g., many researchers are called “Wei Wang”); the task is to partition the records with the same name into groups so that each group corresponds to one person, typically by clustering with features such as co-authors, venues and topics.*
    - 数据流“新任务”可能结合 skyline 考设计题（历年 HW3 Q11）：说清用什么数据结构（支配图 + 入度为 0 的结点表）、新点到达 / 旧点过期时怎么更新、输出的复杂度。

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L19 Slide 5](../assets/slides/L19/s005.jpg){ .slide loading=lazy }

**Decision-Making** → “Pattern-based mining (e.g., skyline and periodic patterns)”。多准则决策 (multi-criteria decision making) 中，skyline 告诉你“哪些选项值得考虑”，周期模式告诉你“什么事会周期性地发生”。

历年 Final 的 skyline 题：2019 Q6（20 分，全空间 / 子空间 skyline + 证明）、2019 Q7(a)（散点图读 skyline，larger is better）、2020 Q10（支配图）、2022 Q8(a)（求 skyline）。下面按历年题目和官方解答采用的定义整理。

#### Skyline

**① 动机**：选酒店要**价格低**、**离海滩近**，没有一家两项都最好；但若 A 比 B 又便宜又近，B 就被淘汰。所有**没被淘汰**的就是 skyline，无论更看重哪一项，最终选中的一定在 skyline 里。

**支配 (dominate)**（以越小越好为例）：$p$ 支配 $q$，记作 $p\prec q$，当且仅当 $p$ 在**每一维都不比 $q$ 差**，并且**至少有一维严格比 $q$ 好**：

$$
p\prec q\iff\big(\forall i:\ p_i\le q_i\big)\ \text{and}\ \big(\exists j:\ p_j<q_j\big)
$$

- 题目会说明 “**a smaller value is more preferable**” 或 “a larger value is more preferable”；越大越好就把 $\le$、$<$ 换成 $\ge$、$>$。
- 两个点**完全相同**时，谁也不支配谁（缺少“至少一维严格更好”）。
- 支配有**传递性**：$p\prec q$ 且 $q\prec r$，则 $p\prec r$。

**② 定义。** 数据集 $D$ 的 skyline 是所有**不被任何其他点支配**的点的集合：

$$
\text{SKY}(D)=\{\,p\in D\mid\nexists q\in D:\ q\prec p\,\}
$$

英文标准表述：*A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point.*

!!! example "手算演示 1：6 家酒店的 skyline（越小越好）"
    | 酒店 | 价格 | 距离 (km) | 被谁支配？（逐个检查） | 在 skyline？ |
    |---|---|---|---|---|
    | h1 | 100 | 5 | 价格 $\le100$ 的只有 h6，但 h6 距离 $6>5$ → 无人支配 | ✓ |
    | h2 | 200 | 1 | 没有别的酒店距离 $\le1$ → 无人支配 | ✓ |
    | h3 | 150 | 3 | 价格 $\le150$ 的有 h1（距离 5）、h6（6）、h4（4），距离都 $>3$ → 无人支配 | ✓ |
    | h4 | 150 | 4 | h3：$150\le150$ 且 $3<4$ → **被 h3 支配** | ✗ |
    | h5 | 250 | 2 | h2：$200<250$ 且 $1<2$ → **被 h2 支配** | ✗ |
    | h6 | 100 | 6 | h1：$100\le100$ 且 $5<6$ → **被 h1 支配** | ✗ |

    **Skyline = {h1, h2, h3}**。

    检查技巧：判断 $q$ 是否被支配，只需在“某一维不比它差”的候选里继续比较其他维。

    性质：对任何“每一维都严格单调”的评分函数，最优点一定在 skyline 中。

!!! example "手算演示 2：越大越好"
    5 个点 u1 (2, 9)、u2 (5, 5)、u3 (9, 1)、u4 (4, 4)、u5 (2, 8)，两维都是越大越好。

    - u4 (4, 4)：u2 (5, 5) 满足 $5\ge4$、$5\ge4$ 且有严格大于 → u4 被 u2 支配。
    - u5 (2, 8)：u1 (2, 9) 满足 $2\ge2$、$9>8$ → u5 被 u1 支配。
    - u1（y 最大，且唯一）、u3（x 最大，且唯一）都不可能被支配；u2：x 比它大的只有 u3（y = 1 < 5），y 比它大的只有 u1、u5（x = 2 < 5）→ 不被支配。

    **Skyline = {u1, u2, u3}**。

    历年 2019 Q7(a)、EX12 Q1(a) 都是“从散点图读坐标、越大越好”。读图时要找**右上方的“阶梯边界”**；越小越好时找**左下方**的阶梯边界。

**③ 子空间 skyline (subspace skyline)。** 只看部分维度 $D'\subseteq D$：把所有点投影到 $D'$ 上，投影不被其他点的投影支配的点，组成子空间 skyline $\text{SKY}(D')$。这和 [L07](L07-subspace-clustering.md) 的“子空间”是同一个思路。

!!! example "手算演示 3：3 维数据的全空间与子空间 skyline（越小越好）"
    5 个点：p1 (1, 3, 2)、p2 (2, 2, 2)、p3 (2, 3, 1)、p4 (3, 3, 3)、p5 (1, 3, 3)，维度为 $D_1, D_2, D_3$。

    **全空间 $D=\{D_1,D_2,D_3\}$**：

    - p5 (1, 3, 3) 被 p1 (1, 3, 2) 支配（前两维相等，第 3 维 $2<3$）。
    - p4 (3, 3, 3) 被 p2 (2, 2, 2) 支配（三维都更小；其实 p1、p3、p5 也都支配 p4）。
    - p1 vs p2：p1 在 $D_1$ 更好 ($1<2$)，p2 在 $D_2$ 更好 ($2<3$) → 互不支配。p1 vs p3：p1 在 $D_1$ 更好，p3 在 $D_3$ 更好 → 互不支配。p2 vs p3：p2 在 $D_2$ 更好，p3 在 $D_3$ 更好 → 互不支配。

    → $\text{SKY}(D)=\{p1,p2,p3\}$。

    **三个 2 维子空间**（先写投影，再找 skyline）：

    | 子空间 | p1 | p2 | p3 | p4 | p5 | 子空间 skyline |
    |---|---|---|---|---|---|---|
    | $\{D_1,D_2\}$ | (1, 3) | (2, 2) | (2, 3) | (3, 3) | (1, 3) | {p1, p2, p5} |
    | $\{D_2,D_3\}$ | (3, 2) | (2, 2) | (3, 1) | (3, 3) | (3, 3) | {p2, p3} |
    | $\{D_1,D_3\}$ | (1, 2) | (2, 2) | (2, 1) | (3, 3) | (1, 3) | {p1, p3} |

    逐个说明：

    - $\{D_1,D_2\}$：p1 和 p5 的投影**完全相同** (1, 3)，互不支配，又没有别的点能支配它们（$D_1$ 只有它们取 1），所以**两个都在**；p2 (2, 2) 是 $D_2$ 上唯一的最小值，也在；p3 (2, 3) 被 p1 (1, 3) 支配；p4 被支配。
    - $\{D_2,D_3\}$：p2 (2, 2) 是 $D_2$ 上唯一的最小值，p3 (3, 1) 是 $D_3$ 上唯一的最小值，都在；p1 (3, 2) 被 p2 (2, 2) 支配；p4、p5 都是 (3, 3)，被 p2 支配。
    - $\{D_1,D_3\}$：p1 (1, 2) 在，因为 $D_1\le1$ 的只有 p5 (1, 3)，它在 $D_3$ 上更差；p3 (2, 1) 是 $D_3$ 上唯一的最小值，也在；p2 (2, 2) 被 p1 支配（也被 p3 支配）；p5 (1, 3) 被 p1 支配；p4 被支配。

    **观察（历年必考的三个结论）**：

    1. **全空间 skyline 的点不一定在子空间 skyline 里**：p3 ∈ SKY(D)，但 p3 ∉ SKY({D1, D2})。
    2. **子空间 skyline 的点也不一定在全空间 skyline 里**：p5 ∈ SKY({D1, D2})，但 p5 ∉ SKY(D)。原因是投影后 p5 与 p1 “打平”。
    3. 但**每个子空间 skyline 至少有一个点在全空间 skyline 里**：{p1, p2, p5} ∩ {p1, p2, p3} = {p1, p2}；{p2, p3} 和 {p1, p3} 本身就全在里面。

**④ 结论 3 的证明。** 设 $D'\subseteq D$，$S'=\text{SKY}(D')$，$S=\text{SKY}(D)$，数据集有限且非空。要证存在 $p\in S'$ 使 $p\in S$。

1. 在 $S'$ 中选出“**全部维度之和最小**”的点 $p^*$，即 $f(p)=\sum_{i\in D}p_i$ 最小。$S'$ 非空：$D'$ 上各维之和最小的点在 $D'$ 中不可能被支配。
2. 反证：假设 $p^*\notin S$，则存在 $q$ 在全空间 $D$ 支配 $p^*$，即 $\forall i\in D:\ q_i\le p^*_i$，且至少一维严格小于。
3. 若 $q$ 在 $D'$ 的某一维上严格小于 $p^*$，那么 $q$ 在 $D'$ 中也支配 $p^*$，与 $p^*\in S'$ 矛盾。所以 $q$ 和 $p^*$ 在 $D'$ 上**完全相等**。
4. 于是 $q\in S'$：如果有点在 $D'$ 中支配 $q$，它也会支配投影与 $q$ 相同的 $p^*$，矛盾。
5. 但 $q$ 在每一维都 $\le p^*$ 且至少一维更小，所以 $f(q)<f(p^*)$，与 $p^*$ 是 $S'$ 中 $f$ 最小的点矛盾。故 $p^*\in S$。∎

历年官方解答（2019 Q6(iv)）用另一种反证法，分“$D'$ 是否包含 $q$ 严格更好的那一维”两种情况讨论，见 [2019 Final](../papers/final-2019.md)。若数据在**每一维上取值互不相同**（没有“打平”），则 $\text{SKY}(D')\subseteq\text{SKY}(D)$，所以结论 2 的反例**一定**来自投影相等。

**⑤ 怎么算 skyline：三种算法。**

*(a) 两两比较 (nested loop)*：每个点与其他所有点比较，看是否被支配。$n$ 个点、$d$ 维，代价是 $O(n^2d)$。考试手算一般就用这个方法。

*(b) 先排序再扫描（“without R-tree” 方法）*：

```text
输入：数据集 D（越小越好）；S ← ∅
按“距离”（如各维之和）从小到大排序
依次取出点 p：
    若 p 不被 S 中任何点支配，则把 p 加入 S
    （否则丢弃 p）
输出 S
```

为什么只和 $S$ 比较就够了？若 $q\prec p$，则 $q$ 的各维之和**严格更小**，一定比 $p$ 先处理。若 $q$ 自己被丢弃了，那么由传递性，支配 $q$ 的某个 skyline 点也支配 $p$，并且它也更早进入 $S$。所以一个点一旦进入 $S$，就**永远不会被踢出**。

!!! example "手算演示 4：用排序扫描法算 6 家酒店"
    各维之和（价格 + 距离）：h1 = 105，h6 = 106，h3 = 153，h4 = 154，h2 = 201，h5 = 252。按此顺序处理：

    | 步 | 取出 | 与 S 比较 | 动作 | S |
    |---|---|---|---|---|
    | 1 | h1 (100, 5) | S 为空 | 加入 | {h1} |
    | 2 | h6 (100, 6) | 被 h1 支配 | 丢弃 | {h1} |
    | 3 | h3 (150, 3) | h1 距离 $5>3$，不支配 | 加入 | {h1, h3} |
    | 4 | h4 (150, 4) | 被 h3 支配 | 丢弃 | {h1, h3} |
    | 5 | h2 (200, 1) | h1、h3 的距离都 $>1$ | 加入 | {h1, h3, h2} |
    | 6 | h5 (250, 2) | 被 h2 支配 | 丢弃 | {h1, h3, h2} |

    结果 {h1, h2, h3}。

*(c) 用 R-tree 的分支限界法 (BBS, Branch-and-Bound Skyline)*：

- **MBR (minimum bounding rectangle，最小外接矩形)**：包住一组点的最小轴平行矩形；**R-tree / R\*-tree**：叶子存数据点、内部结点存“子结点 + 子结点的 MBR”的空间索引；**最小堆 (min-heap)**：每次取出 key 最小的元素。
- **mindist**：点或 MBR 到原点的最小 L1 距离。对点是各维之和；对 MBR 是**左下角**坐标之和（MBR 里任何点的坐标和都不会比它小）。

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

BBS 快的原因：一个 MBR 的左下角如果已经被某个 skyline 点支配，那么整个矩形里的点都被支配，**整棵子树不必读取**。

!!! example "手算演示 5：BBS（6 家酒店 + 两家明显差的酒店 h7 (220, 5)、h8 (240, 6)）"
    R-tree 的根有 3 个子结点：N1 = {h1, h6, h3}，MBR 为价格 [100, 150]、距离 [3, 6]，左下角 (100, 3)，mindist = 103；N2 = {h4, h2, h5}，MBR 为 [150, 250] × [1, 4]，左下角 (150, 1)，mindist = 151；N3 = {h7, h8}，MBR 为 [220, 240] × [5, 6]，左下角 (220, 5)，mindist = 225。

    | 步 | 取出 (mindist) | 判断 | 堆中剩余（按 mindist） | S |
    |---|---|---|---|---|
    | 0 | — | 初始化 | N1 103, N2 151, N3 225 | ∅ |
    | 1 | N1 (103) | S 空，展开；h1 105、h6 106、h3 153 都入堆 | h1, h6, N2, h3, N3 | ∅ |
    | 2 | h1 (105) | 不被支配，是数据点 | h6, N2, h3, N3 | {h1} |
    | 3 | h6 (106) | 被 h1 支配 | N2, h3, N3 | {h1} |
    | 4 | N2 (151) | 左下角 (150, 1)：h1 距离 $5>1$，不支配 → 展开；h4 154、h2 201、h5 252 都不被 h1 支配，全部入堆 | h3 153, h4 154, h2 201, N3 225, h5 252 | {h1} |
    | 5 | h3 (153) | 不被 h1 支配 | h4, h2, N3, h5 | {h1, h3} |
    | 6 | h4 (154) | 被 h3 支配 | h2, N3, h5 | {h1, h3} |
    | 7 | h2 (201) | 不被支配 | N3, h5 | {h1, h3, h2} |
    | 8 | N3 (225) | 左下角 (220, 5) 被 h2 (200, 1) 支配 → **整块丢弃**，h7、h8 都不用读 | h5 | {h1, h3, h2} |
    | 9 | h5 (252) | 被 h2 支配 | 空 | {h1, h3, h2} |

    结果仍为 {h1, h2, h3}。第 8 步体现了 BBS 的剪枝威力。

**越大越好时怎么改？**（历年 EX12 Q1(b)，课堂板书给出两种方法）

- **方法 1**：把所有坐标乘以 $-1$（或用“最大值减去当前值”），变成越小越好，再直接用原算法。
- **方法 2**：修改算法：用**最大堆 (max-heap)** 代替最小堆（key 取 MBR 右上角的坐标和），并把支配的定义反过来（越大越好）。

**⑥ 支配图 (dominance graph)。** 每个点是一个结点，若 $p\prec q$ 就画一条有向边 $p\to q$。**入度为 0 的结点（没有箭头指向它）正好是 skyline。** 由于支配有传递性，可以删掉“能由别的路径推出来”的边，得到更简洁的图（2020 Q10 称为 *concise dominance graph*），skyline 仍是入度为 0 的结点。历年 HW3 Q11 用这个结构做滑动窗口 skyline：维护一个“入度为 0 的结点表”，输出 skyline 的代价就是 $O(\lvert S\rvert)$。

#### 周期模式 (periodic patterns)

在按时间排列的事件序列里，**每隔固定周期就重复出现**的模式。例如“每周一早上都买咖啡”的周期是 7 天。

!!! example "周期为 3 的部分周期模式"
    序列 a b c a d c a b c，按周期 3 切成 3 段：[a b c]、[a d c]、[a b c]。用 `*` 表示“该位置任意”：

    - 模式 “a \* c”：3 段都匹配 → 出现比例 $3/3=100\%$；
    - 模式 “a b c”：第 1、3 段匹配 → $2/3\approx66.7\%$；
    - 模式 “\* b \*”：同样是 $2/3$。

    给定比例阈值（如 60%），这些都算“周期模式”。它和频繁项集类似，只是计数单位换成了“周期段”。

!!! tip "考点（skyline，历年 Final 高频）"
    1. **求 skyline**：逐点检查是否被支配；先确认题目是 *smaller* 还是 *larger is more preferable*。答案写成集合，如 “Skyline = {a, c}”。
    2. **子空间 skyline**：先写出每个点在子空间上的投影，再求 skyline；投影相同的点**都**保留。
    3. **判断题 + 反例**：
        - *“Is a skyline object in the full space always a skyline object in a subspace?” → No. 举一个在 D 中是 skyline、在某子空间中被支配的点。*
        - *“Is a skyline object in a subspace always a skyline object in the full space?” → No. 举一个因投影打平而进入子空间 skyline、在 D 中却被支配的点。*
    4. **证明** “there exists a point p in S′ such that p is in S”：用反证法（官方）或上面的“和最小”证法。
    5. **算法**：为什么排序后只需与当前 skyline 比较；BBS 用 min-heap 按 mindist 处理，越大越好时取反坐标，或改用 max-heap 并反转支配定义。
    6. **支配图**：skyline = 入度为 0 的结点；删点后要把“被它隔开的”支配关系重新连上，再去掉冗余边。

!!! warning "易错点"
    - 相同的点（或相同的投影）**互不支配**，所以都可能在 skyline 中。这是 2019 Q6(b)(i) 的陷阱。
    - 支配需要“至少一维**严格**更好”。只有“$\le$”不够。
    - 某一维的最小值点**只有在唯一时**才保证在 skyline 中：h1、h6 价格都是 100，但 h6 被 h1 支配。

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

    自查：b 的 y = 10 最大，l 的 x = 10 最大；c (4, 8)：y ≥ 8 的只有 a、b，它们的 x 都 < 4；d (6, 7)：x ≥ 6 的 e、f、k、l、m、n，y 都 < 7；e (8, 6)：x ≥ 8 的 k、l、n，y 都 < 6 ✓。

    **(b) 把“越小越好”的 R\*-tree 算法改成“越大越好”**

    R\*-tree skyline 算法即 BBS（见上文 [决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)），要改两处：它用 **min-heap** 按 mindist（MBR **左下角**坐标之和）取项，以及按“越小越好”做支配判断。

    **答案**：两种方法，任写其一。

    - **Approach 1**：multiply all coordinates by −1（把每个坐标乘以 −1），越大越好就变成了越小越好，然后直接使用原有的 skyline 算法（也可以用 “最大值 − 坐标” 做同样的变换，避免负数）。
    - **Approach 2**：modify the algorithm with the following steps:
        - use a **max-heap** instead of a min-heap（键值改为 MBR **右上角**，即最好的那个角的坐标之和）；
        - the definition of dominance is changed to a reverse meaning (i.e., a larger value is more preferable).

    **考场标准答法（English）**：(a) Skyline = {b, c, d, e, l}. (b) Approach 1: multiply every coordinate by −1 (or replace each value v by max − v), so that a smaller value is more preferable, and run the original R*-tree (BBS) skyline algorithm. Approach 2: modify the algorithm to use a max-heap instead of a min-heap (keyed by the sum of the coordinates of the upper-right corner of each MBR) and reverse the definition of dominance so that a larger value is more preferable.

!!! warning "易错点"
    - 先看清题目是 **smaller** 还是 **larger is better**。本题和 [Final 2019 Q7(a)](../papers/final-2019.md#q7a) 都是越大越好，[Final 2019 Q6](../papers/final-2019.md#q6) 是越小越好。
    - 同一 x 上的点：y 大的支配 y 小的（e 支配 n，d 支配 m，c 支配 h）。
    - (b) 只改 heap 不改支配定义（或只改支配定义不改 heap）都不完整，两处都要改。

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
    **先读懂题目设定**

    - 有偏好集合 P 时的支配关系（由题目的三个例子可以反推出来）：酒店 h 支配 h′，当且仅当 h 的价格 ≤ h′，**且** h 的品牌与 h′ 相同、或 (h 的品牌, h′ 的品牌) ∈ P，**且**至少有一项严格更好（价格严格更低，或品牌在 P 中被严格偏好）。没有写进 P 的两个不同品牌互相**不可比**。
    - 用三个例子验证：
        - P = {}：h2 (200, M) 支配 h3 (250, M)（同品牌、更便宜）；h1 与 h2 品牌不同且不可比，互不支配，所以 SKY = {h1, h2} ✓。
        - P = {(Royal, Marriott)}：h1 价格更低、品牌更受偏好，支配 h2、h3，所以 SKY = {h1} ✓。
        - P = {(Marriott, Royal)}：h1 便宜但品牌较差，与 h2 互不支配，所以 SKY = {h1, h2} ✓。
    - 三个偏好集合的含义：
        - $P_a$：a 比其他所有品牌都好；
        - $P_b$：b 比其他所有品牌都好；
        - $P_{a\lt b}$：a 最好，b 第二，其余在后（排名 a 先于 b）。
    - 关键观察：$P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$，即并集比 $P_{a\lt b}$ 只多一对 (b, a)。

    **(a) Yes（官方解答）**

    It is sufficient to prove "$SKY(P_{a\lt b})\subseteq SKY(P_a)$" (because $X\subseteq SKY(P_{a\lt b})$). Note that $P_a\subseteq P_{a\lt b}$. It is easy to verify that for any two sets P and P′ containing preferences, if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$, since there are more dominance relationships in the data set for P′ and thus more points in the dataset are dominated. Since $P_a\subseteq P_{a\lt b}$, we have $SKY(P_{a\lt b})\subseteq SKY(P_a)$. Thus, $X\subseteq SKY(P_a)$.

    讲解：**单调性引理**：偏好越多 → 支配关系越多 → 被支配的点越多 → skyline 越小，即 $P\subseteq P'\Rightarrow SKY(P')\subseteq SKY(P)$；$P_a$ 的每一对 (a, y) 都在 $P_{a\lt b}$ 的第一部分里，所以 $P_a\subseteq P_{a\lt b}$；而 $X\subseteq SKY(P_{a\lt b})$。

    **(b) No（官方解答）**

    Counter-example：h1: (100, Royal)，h2: (200, Marriott)，h3: (250, Marriott)。Let a = "Marriott" and b = "Royal". We have:

    - $SKY(P_a)=\{h_1,h_2\}$
    - $SKY(P_b)=\{h_1\}$
    - $SKY(P_{a\lt b})=\{h_1,h_2\}$
    - $SKY(P_a)\cap SKY(P_b)=\{h_1\}$

    So, $X=SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]=\{h_2\}$. Note that $X\not\subseteq SKY(P_b)$.

    讲解：C = {Royal, Marriott}；$P_a$ = {(Marriott, Royal)}（题目第三个例子），SKY = {h1, h2}；$P_b$ = {(Royal, Marriott)}（第二个例子），SKY = {h1}；$P_{a\lt b}$ = {(Marriott, Royal)} ∪ ∅，SKY = {h1, h2}。于是 X = {h2}，而 h2 ∉ $SKY(P_b)$。

    **(c) Yes（官方解答）**

    Note that the major difference between $P_a\cup P_b$ and $P_{a\lt b}$ is that $P_a\cup P_b$ is equal to $P_{a\lt b}$ but contains one more pair (b, a). Also note that $SKY(P_a)\cap SKY(P_b)$ corresponds to $SKY(P_a\cup P_b)$. (Note that $P_a\cup P_b$ can contain a contradictory order, but it doesn't matter.)

    In (a), we know that if $P\subseteq P'$, then $SKY(P')\subseteq SKY(P)$. We deduce that for each point $q\in SKY(P)-SKY(P')$, there exists a pair $(x,y)\in P'-P$ such that the C value of q is y.

    In our case, where P′ = $P_a\cup P_b$ and P = $P_{a\lt b}$ (原文此处写作 “$P_a\cap P_b$”，按上下文应为 ∪，属笔误), we conclude that for each point $q\in SKY(P_{a\lt b})-SKY(P_a\cup P_b)$, we have the pair (b, a) ($\in[P_a\cup P_b-P_{a\lt b}]$) such that the C value of q is a.

    Note that $X=SKY(P_{a\lt b})-SKY(P_a\cup P_b)$ (or $SKY(P_{a\lt b})-[SKY(P_a)\cap SKY(P_b)]$). We conclude that each point in X has the C value equal to a. From (a), we know that $X\subseteq SKY(P_a)$. We deduce that $X\subseteq K(SKY(P_a),a)$.

    讲解：$P_b$ 里的 (b, y)（y ≠ a）已在 $P_{a\lt b}$ 的第二部分，$P_a$ 整个在 $P_{a\lt b}$ 里，所以 $P_a\cup P_b$ 只多出 (b, a)。X 中的点 q 在 $P_{a\lt b}$ 下没人支配，加上 (b, a) 后却被支配，所以支配它必须用到 “b 优于 a”，q 的品牌只能是 a；再由 (a)，$q\in SKY(P_a)$，即 $q\in K(SKY(P_a),a)$。

    **(d) No（官方解答）**

    We can use the counter example in (b). $X=\{h_2\}$. The C value of $h_2$ is a. Thus, $h_2\notin K(SKY(P_b),b)$. Thus, $X\not\subseteq K(SKY(P_b),b)$.

    讲解：h2 的品牌是 Marriott = a，不是 b，所以不可能在 “品牌为 b 的点” 这个集合里。（h2 本来也不在 $SKY(P_b)$ 中。）

    **考场标准答法（English）**：(a) Yes. Since $P_a\subseteq P_{a\lt b}$ and more preferences give more dominance relationships, $SKY(P_{a\lt b})\subseteq SKY(P_a)$, and $X\subseteq SKY(P_{a\lt b})$. (b) No. Counterexample: h1 (100, Royal), h2 (200, Marriott), h3 (250, Marriott) with a = Marriott and b = Royal gives X = {h2}, but h2 ∉ SKY(P_b). (c) Yes. $P_a\cup P_b=P_{a\lt b}\cup\{(b,a)\}$ and $SKY(P_a)\cap SKY(P_b)=SKY(P_a\cup P_b)$, so every point of X is dominated only because of the extra pair (b, a); hence its brand is a, and together with (a), $X\subseteq K(SKY(P_a),a)$. (d) No. Same counterexample: h2 has brand a, so h2 ∉ K(SKY(P_b), b).

!!! warning "易错点"
    - 单调性方向别搞反：偏好集合**变大**，skyline **变小**。
    - 题目定义 $P_{a\lt b}$ 的第二部分排除了 a 和 b，所以只有两个品牌时它是空集，$P_{a\lt b}=P_a$。
    - 反例题要把每个 SKY 都具体算出来，并明确指出 “X = {h2}，h2 ∉ …”。

### ✍️ 练习 · 历年作业 HW3 Q11 · 滑动窗口上的 Skyline（dominance graph） { #PHW3-Q11 }

<span class="src src-hwpast">历年作业 HW3 Q11</span> <span class="ans ans-official">有官方解答</span> 知识点：[决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](#s5)；滑动窗口见 [L13 · 滑动窗口中的频繁项集挖掘](L13-data-stream.md#s44)–[按批 (batch) 维护滑动窗口](L13-data-stream.md#s46)

相关真题：[Final 2020 Q10](../papers/final-2020.md#q10)（concise dominance graph：in-degree 为 0 的结点就是 skyline）。

!!! question "题目（原文）"
    Suppose that we want to find the skyline with a sliding window of size N where N is a positive integer and a user parameter. In order to achieve this purpose, we can use a data structure D to find the skyline with a sliding window of size N.

    Please suggest an algorithm with data structure D for this problem. You can design data structure D with the following requirement.

    - Suppose that S is the skyline over the most recent N points. The time complexity to output the skyline over the most recent N points (if needed) is O(|S|).
    - D should include a graph where each vertice/node in the graph corresponds to a point in the sliding window (which has not been removed for the previous requirement).

??? success "分步解析与答案"
    **O(|S|)**：运行时间与 skyline 的大小 |S| 成正比，与窗口里的总点数 N 无关。

    **核心想法**：用 “u → v 表示 u 支配 v” 建一张**支配图 (dominance graph)**。一个点在 skyline 中 ⟺ 窗口里没有点支配它 ⟺ 它的**入度为 0**。再额外维护一个列表 L，专门存入度为 0 的结点；输出时直接把 L 打印出来，代价就是 O(|L|) = O(|S|)。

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

    **逐行讲解**：第 6–10 行旧点过期：删掉它的结点和相关边，入度因此变成 0 的点加入 L（成为 skyline 点）；第 12–15 行：新点支配的每个 q 加边 P_new → q，q 若在 L 中则删除；第 16–17 行：支配新点的 q 加边 q → P_new；第 18 行：L 恰好是入度为 0 的点 = skyline S，输出代价 O(|S|)。

    **隐含细节**：

    - 若 P_new 入度为 0（没有点支配它），P_new 也要放进 L；删除 P_old 时若它在 L 中，也要从 L 删掉。
    - 插入新点要和窗口中所有点比较，代价 O(|V|)；题目只要求**输出**是 O(|S|)，这正是维护 L 的目的。
    - 被**更新**的点支配的点在过期前不可能回到 skyline（支配它的点比它晚过期），可直接删掉，即题目 “(which has not been removed for the previous requirement)” 暗示的裁剪。

    **考场标准答法（English）**：Maintain a dominance graph G = (V, E) over the points in the window, where an edge (u, v) means u dominates v, and a list L of nodes with in-degree 0. When a new point arrives, delete the expired point and its edges, inserting into L any node whose in-degree drops to 0. Insert the new point, add edges from it to the points it dominates (removing those points from L) and edges from the points that dominate it (adding the new point to L if its in-degree is 0). The skyline is exactly the set of nodes with in-degree 0, so outputting L takes O(|S|) time.

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### 社交网络与隐私问题 { #s6 }

![L19 Slide 6](../assets/slides/L19/s006.jpg){ .slide loading=lazy }

- **Social Network** → “How people are connected (e.g., facebook)?”
- **Privacy Issues** → “How to protect privacy for data mining?”

#### （1）社交网络

社交网络 = 图（人是结点，朋友关系是边），可用前面章节的工具：两人多“近” / 可能认识吗（[L16](L16-graph-advanced.md) 结点相似度：最短距离、hitting time、commute time、personalized PageRank、embedding 距离）；有哪些“圈子”（图划分）；谁更有影响力（[L15](L15-web-databases.md) PageRank / HITS）；预测属性或兴趣（[L17](L17-gnn.md) GNN）。

#### （2）隐私问题：去掉姓名还不够

!!! example "2026-11-27 课堂板书：隐私保护的数据发布"
    原始数据（Name 一列被划掉，Disease 是敏感属性），表下写着 **87%**：

    | ~~Name~~ | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|---|
    | ~~Trump~~ | M | 11234 | President | HIV |
    | ~~Ray~~ | M | 11222 | Prof. | none |

    修改后的数据 (Modified Data)：

    | Gender | Zipcode | Occupation | Disease |
    |---|---|---|---|
    | M | 112\*\* | any | HIV |
    | M | 112\*\* | any | none |

1. **只删掉姓名不能保护隐私**：剩下的 Gender、Zipcode、Occupation 组合起来仍能**唯一确定一个人**，与公开资料（如选民名册）一对照就知道他的疾病，即**链接攻击 (linking attack)**。**87%** 指约 87% 的美国人可仅凭 {5 位邮编、性别、出生日期} 被唯一识别（Sweeney）。
2. **泛化 (generalize)** 这些准标识符 (quasi-identifier)：邮编 11234、11222 都变成 112\*\*，职业都变成 “any”，两行无法区分。每条记录至少和另外 $k-1$ 条“长得一样”，即 **k-anonymity（k-匿名）**，这里 $k=2$。
3. 代价：数据变“粗”，挖掘结果没那么精确，即**隐私与数据可用性的权衡 (privacy–utility trade-off)**。

!!! tip "考点"
    - 简答：*Removing explicit identifiers (e.g., names) is not enough, because the remaining attributes such as gender, zip code and occupation can be linked with external data to re-identify a person and reveal the sensitive attribute (e.g., disease). We can generalize these attributes (e.g., zip code 11234 → 112\*\*, occupation → “any”) so that each record is indistinguishable from at least k−1 other records.*
    - 社交网络问题通常只需答出“图 + 对应方法”（相似度、划分、GNN）。

### 图数据与深度学习 { #s7 }

![L19 Slide 7](../assets/slides/L19/s007.jpg){ .slide loading=lazy }

- **Graph Data** → “How to analyze the graph data in a meaningful way?”（相关：[L16](L16-graph-advanced.md) 图相似度与图划分、[L17](L17-gnn.md) GNN）
- **Deep Learning** → “How to use deep learning in different applications?”（相关：[L10](L10-neural-network.md) 神经网络、[L11](L11-rnn.md) RNN、[L17](L17-gnn.md) GNN；应用例子：聊天机器人、看图说话）

### 聊天机器人 (Chatbot) 的定义 { #s8 }

![L19 Slide 8](../assets/slides/L19/s008.jpg){ .slide loading=lazy }

> *A chatbot is a computer program or an artificial intelligence which conducts a conversation.*
> 聊天机器人是一个能**进行对话**的计算机程序或人工智能。

对话是“输入词序列 → 输出词序列”，即 [L11](L11-rnn.md) 的 RNN / LSTM / GRU 擅长的序列建模。

!!! tip "考点"
    定义可能以简答形式出现，背下英文原句即可：*A chatbot is a computer program or an artificial intelligence which conducts a conversation.*

### 看图说话：人类 vs 机器人 { #s11 }

![L19 Slide 11](../assets/slides/L19/s011.jpg){ .slide loading=lazy }

**Picture Description**：给一张图片，自动生成一句描述它的自然语言，即 **image captioning（图像描述生成）**。课件例子：人和机器人对同一张照片都说出 “A person riding a motor cycle on a dirt road.”，机器生成的句子已经和人写的一样好。典型做法是“编码器–解码器”：CNN 提取图像特征向量 → 作为初始隐藏状态 → RNN / LSTM 逐词生成句子。

## 本章知识点速查 { #summary }

**公式与定义表**

| 概念 | 定义 / 公式 | 本章例子 |
|---|---|---|
| 极大频繁项集 | 频繁，且所有真超集都不频繁 | L02 数据阈值 3：{A, D}, {B, C}, {B, E} |
| 闭频繁项集 | 频繁，且所有真超集的 support 都**严格小于**自己 | 阈值 3：{B}, {A, D}, {B, C}, {B, E} |
| 三者关系 | $\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$ | $3\le4\le8$ |
| 子空间个数 | $d$ 维有 $2^d-1$ 个非空子空间 | $d=10$：1023 |
| 多数投票 | 得票最多的类别为最终预测 | C1–C5：Yes, No, No, Yes, Yes → **Yes** |
| 独立分类器的集成错误率 | $\sum_{k>m/2}\binom{m}{k}e^k(1-e)^{m-k}$ | $m=5$，$e=0.3$ → 0.16308 |
| 支配（越小越好） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ | h3 (150, 3) $\prec$ h4 (150, 4) |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$ | 酒店：{h1, h2, h3} |
| 子空间 skyline | 投影到 $D'$ 后不被支配的点 | p1–p5：{D1, D2} → {p1, p2, p5} |
| 支配图 | 边 $p\to q$ 表示 $p\prec q$；skyline = 入度为 0 的结点 | 滑动窗口 skyline 输出 $O(\lvert S\rvert)$ |
| 名称消歧相似度 | Jaccard：$\frac{\lvert A\cap B\rvert}{\lvert A\cup B\rvert}$ | 合作者集合 |

**Skyline 算法清单**

1. **两两比较**：每个点与其余所有点比较，$O(n^2d)$。
2. **排序扫描**：按各维之和（或任一严格单调的评分）升序处理，若不被当前 $S$ 中的点支配就加入 $S$；进入 $S$ 的点不会再被移出。
3. **BBS（R-tree）**：按 mindist 用最小堆处理；被 $S$ 支配的项丢弃（MBR 用左下角判断，整棵子树一起剪掉）；内部结点展开，只把不被支配的子项入堆；数据点直接加入 $S$。
4. **越大越好**：坐标取负后套用原算法；或改用最大堆并反转支配定义。

**关键英文表述**

- *A frequent itemset is maximal if none of its proper supersets is frequent.*
- *An ensemble predicts the class label voted by the majority of its classifiers.*
- *Name disambiguation partitions the records sharing the same name into groups, each corresponding to one real person.*
- *Removing names is not enough to protect privacy; quasi-identifiers (gender, zip code, occupation) can re-identify individuals, so they should be generalized.*
- *A chatbot is a computer program or an artificial intelligence which conducts a conversation.*
- *p dominates q if p is no worse than q in all dimensions and strictly better in at least one dimension; the skyline is the set of points not dominated by any other point.*

**常见陷阱**

1. 只给极大频繁项集时，丢失的是**各子集的 support**，并没有丢失“哪些项集是频繁的”。
2. 反推多数投票时，要先数清**已经确定的票**。
3. Skyline 题先看偏好方向（*smaller* 还是 *larger is more preferable*）。
4. 相同的点 / 相同的投影互不支配，都要保留；支配要求“至少一维**严格**更好”。
5. 全空间 skyline 与子空间 skyline 互不包含（两个方向都可举反例），但二者交集一定非空。
6. 某维最小值点只有在**唯一**时才一定属于 skyline。
7. 去掉姓名 ≠ 匿名；泛化会降低数据可用性（privacy–utility trade-off）。
