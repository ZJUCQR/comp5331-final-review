# L02 · 关联规则挖掘 (Association Rule Mining)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 2 · `2-rule.ppt` · 共 37 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q1 · Apriori 求大项集 (L1–L3, C4=∅) 与关联规则（支持度 2、置信度 80%）](../papers/final-2019.md#q1)；[历年 Final 2020 Q2(b) / Q2(d) · {R,S}→P 的支持度、置信度；阈值 2 的频繁项集（两版相同）](../papers/final-2020.md#q2b)；[历年 Final 2022 Q1 · 关联规则：支持度、置信度与反推唯一数据集](../papers/final-2022.md#q1)
    - **本章作业 / 课堂练习（6 道，已嵌入讲义对应位置）**：[2026 课堂练习（11 Sept）· 证明两步法正确：S2 = S0](#EX26-11Sept-2)；[2026 课堂练习（12 Sept）· 连接步：按前缀连接 vs 按公共项连接](#EX26-12Sept-2)；[2026 课堂练习（12 Sept）· In-class Exercise 1 Q1：Apriori 求 L1, C2, L2, C3, L3, C4](#EX26-12Sept-1)；[2026 HW1 Q1 · 改造 Apriori 挖掘序列模式 (k-sequences) 与 important ratio](#HW26-1-Q1)；[历年作业 HW1 Q2 (A02) · 项集利润 (profit) 与 Apriori 能否改造](#PHW1-Q2)；[历年课堂练习 EX01 Q2 · Hash tree：插入候选 3-项集与子集匹配](#PEX01-Q2)

## 本章导学 { #intro }

**一句话概括**：超市每天产生成千上万张"购物小票"。每张小票是一笔交易 (transaction)，上面是顾客这次买的商品，即项 (item)。关联规则挖掘 (association rule mining) 要从这些小票里自动找出两类东西：

1. **哪些商品经常一起被买**，即大项集 / 频繁项集 (large / frequent itemset)；
2. **"买了 X 的人往往也买 Y"** 这样的关联规则 (association rule)，记作 $X\Rightarrow Y$。

判断"经常"和"靠谱"用两个数：

- 支持度 (support)：这批商品**一起**出现在多少笔交易里，衡量"常不常见"；
- 置信度 (confidence)：包含 $X$ 的交易中，有多大比例**也**包含 $Y$，衡量"规则准不准"。

课件给的解题框架（[Slide 14](#s14)）分两步：**Step 1 找出所有大项集，Step 2 从大项集生成高置信度规则**。难点全在 Step 1：项集个数随商品数指数增长，课件还证明了"找大项集"是 NP-hard（[Slides 16–21](#s16)）。**Apriori 算法**利用两条性质："大项集的子集一定大"和"非大项集的超集一定不大"。它逐层 (level-wise) 推进：先生成候选，再剪枝，最后扫描数据库计数，把需要检查的项集数量砍掉一大截。

**在数据挖掘里的位置**：数据挖掘的三大经典任务是关联规则 / 频繁模式挖掘、聚类 (clustering)、分类 (classification)，本章是第一个。后续章节会反复用到本章思想：

- L03 FP-tree：针对 Apriori 的两个缺点（候选太多、反复扫库）提出 FP-growth；
- L07 子空间聚类：借用 Apriori 的"逐层 + 剪枝"思想找稠密单元；
- L13 数据流：在滑动窗口里挖频繁项集；
- L19 高级专题：讨论如何精简地表示频繁项集，比如极大频繁项集 (maximal frequent itemsets)。

**学习路线**

| 小节 | 页码 | 你要学会什么 |
|---|---|---|
| 引言 | [1–7](#s1) | 什么是 item / transaction；"尿布与啤酒"故事；应用领域 |
| 问题定义 | [8–14](#s8) | itemset、k-itemset、support、large (frequent) itemset、rule、confidence；"两步法" |
| NP-hardness | [15–21](#s15) | 判定问题；平衡完全二分子图；归约构造；证明 NP-hard 的三步法 |
| Apriori 性质 | [22–25](#s22) | Property 1（子集仍大）、Property 2（超集仍不大） |
| Apriori 算法 | [26–37](#s26) | $L_1\to C_2\to L_2\to C_3\to\cdots$；Join Step、Prune Step、Counting Step |

**前置知识清单**（零基础也能看懂，都在第一次用到的地方补课）

| 前置知识 | 用在哪里 | 补课位置 |
|---|---|---|
| 集合、子集、超集、并集、组合数 $\binom{m}{k}$、$2^m$ | 项集、性质 1/2、候选个数 | [Slide 8](#s8) |
| 条件概率 $P(Y\mid X)$ | 置信度的含义 | [Slides 10–11](#s10) |
| 时间复杂度、P / NP / NP-complete / NP-hard、归约 | NP-hardness 证明 | [Slide 16](#s16) |
| 图、二分图、完全二分图 | Balanced Complete Bipartite Subgraph | [Slide 18](#s18) |
| 逆否命题 (contrapositive) | 性质 2 由性质 1 推出 | [Slide 24](#s24) |
| 字典序、SQL 自连接 (self-join) | Join Step 的 SQL 写法 | [Slide 33](#s33) |

**考试重要程度**（根据课件内容和后续章节的依赖关系判断）：★★★★★，全课程最基础、最容易出计算题的章节之一。典型考法：

- 给一张交易表，计算某个项集的 support、某条规则的 support / confidence；
- 手算 Apriori：逐层写出 $C_k$（Join 后、Prune 后）、每个候选的计数和 $L_k$，并说明每个候选被删掉的原因；
- 从大项集生成满足 minimum confidence 的所有规则；
- 简答：叙述并证明 Property 1/2；解释 Join / Prune 为什么正确；说明证明 NP-hard 的步骤及本章的归约构造。

**全章公共数据（务必熟悉，几乎每页都用它）**：5 笔交易、5 个项 A–E。

| TID | 购买的项 | 0/1 表示 (A B C D E) |
|---|---|---|
| t1 | A, D | 1 0 0 1 0 |
| t2 | A, B, D, E | 1 1 0 1 1 |
| t3 | B, C | 0 1 1 0 0 |
| t4 | A, B, C, D, E | 1 1 1 1 1 |
| t5 | B, C, E | 0 1 1 0 1 |

## 引言：购物篮分析与"尿布和啤酒" { #sec-1-introduction }

### Slide 1 · 封面：关联规则挖掘 (Association Rule Mining) { #s1 }

![L02 Slide 1](../assets/slides/L02/s001.jpg){ .slide loading=lazy }

COMP5331 第二讲的封面，主题是**关联规则挖掘 (Association Rule Mining)**，由 Raymond Wong 教授准备并讲授。本讲是整门课第一个"真正的挖掘算法"，后面 FP-tree（L03）直接建立在本讲之上。

### Slide 2 · 超市应用：项 (Item) 与交易 (Transaction) { #s2 }

![L02 Slide 2](../assets/slides/L02/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：以超市 (Supermarket Application) 为例，介绍两个最基本的概念。

| 顾客 | 课件上显示的购买记录 |
|---|---|
| Raymond | apple, coke, coffee |
| David | diaper, coke, … |
| Emily | milk, biscuit, … |
| Derek | coke, milk, … |

- 蓝色气泡 **"Item"** 指向咖啡 (coffee)：每一种商品就是一个**项 (item)**。
- 蓝色气泡 **"History or Transaction"** 指向 Raymond 那一整行：一位顾客一次购物买的东西合起来，就是一条**购买记录 / 交易 (transaction)**。"…" 表示还买了别的，图里没画全。
- 黄色框 1："We want to find some **associations** between items."：目标是找出**项与项之间的关联**。
- 黄色框 2："An interesting association: **Diaper** and **Beer** are usually bought together."：一个有趣的关联是**尿布和啤酒经常被一起购买**。右下角的尿布、啤酒图片就是这条关联的配图（第 3 页只保留了这两张图和这个框）。
- 小框 "Why? Is it strange?"：为什么会这样？奇怪吗？答案见下一组页面。

**为什么重要**：后面所有定义都建立在"交易 = 一组项"这个抽象上。课件的模型**只关心买没买**（0/1），不关心买了几件、花了多少钱。这类分析在业界叫**购物篮分析 (market basket analysis)**（补充术语）。

!!! tip "考点"
    - 英文定义：*An item is a product (an object). A transaction is the set of items bought by a customer in one purchase (a purchase history record). The goal of association rule mining is to find associations between items, e.g., "customers who buy diapers usually also buy beer".*

### Slides 3–5 · "尿布和啤酒"的故事：为什么会一起买？ { #s3 }
<span id="s4"></span><span id="s5"></span>

![L02 Slide 5](../assets/slides/L02/s005.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L02 Slide 3](../assets/slides/L02/s003.jpg){ .slide loading=lazy }

    ![L02 Slide 4](../assets/slides/L02/s004.jpg){ .slide loading=lazy }

**这三页是同一个动画的分步展示**：

- **第 3 页**：其他顾客的记录都消失，只留下"Diaper and Beer are usually bought together. Why? Is it strange?"以及尿布、啤酒的图片，让大家先思考。
- **第 4 页**：出现绿色的 **Reasons（原因）** 框："This pattern occurs frequently in the **early evening**."，这个模式在**傍晚**特别常见。左边粉色小框写着 **Daytime / Office / Working…**，画着一个小人白天坐在办公室工作。
- **第 5 页**：左边小框变成 **Early Evening / Office**，小人到了傍晚还在办公室。他头上冒出一串"回忆气泡"，回到 **Morning / Home**：早上在家里，妻子抱着孩子说 **"Please buy diapers"**（请买尿布）。

**故事的完整解释**：丈夫白天上班，早上妻子叮嘱他买尿布。傍晚下班回家顺路去超市买尿布，**顺手给自己拿几罐啤酒**。于是"尿布 + 啤酒"同时出现在大量傍晚的小票里。知道背景后，这个关联一点也不奇怪。

**这个例子想让你体会三件事**：

1. 数据里藏着人很难事先想到的模式，需要算法从海量交易中**自动**发现；
2. 算法只发现"**经常一起出现 (co-occurrence)**"，**不解释原因**。原因（傍晚、下班、家里有婴儿）要靠领域知识解读；
3. 发现之后可以用于商业决策，比如把尿布和啤酒摆近、做组合促销（补充：这是该故事常见的商业解读）。

!!! warning "易错点"
    关联 ≠ 因果 (association is not causation)。规则 diaper ⇒ beer 只说明"买尿布的交易里啤酒出现得多"，并不是"买尿布导致买啤酒"。简答题若问 "Does an association rule imply causality?"，答 *No. It only reflects co-occurrence in the data.*

### Slide 6 · 关联规则挖掘的应用领域 { #s6 }

![L02 Slide 6](../assets/slides/L02/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：列出 Applications of Association Rule Mining。关键是：**只要数据能写成"一条条记录，每条是一组东西"，就能套用关联规则挖掘**。下表右列是每个应用里"交易"和"项"分别对应什么（课件只列了名字，下面的解释是补充说明）：

| 应用 | 交易 (transaction) 对应 | 项 (item) 对应 | 可以发现的东西（举例） |
|---|---|---|---|
| Supermarket 超市 | 一张购物小票 | 商品 | 尿布与啤酒一起买 → 货架摆放、捆绑促销 |
| Web Mining 网络挖掘 | 一个用户的一次浏览会话 | 访问的网页 | "看了页面 X 的人也会看页面 Y" → 推荐、网站结构优化 |
| Medical analysis 医疗分析 | 一位病人的病历 | 症状、诊断、用药 | 经常同时出现的症状、药物副作用 |
| Bioinformatics 生物信息学 | 一个样本 / 实验条件 | 基因、蛋白质特征 | 经常一起表达的基因 |
| Network analysis 网络分析（如拒绝服务攻击 Denial-of-service, DoS） | 一个时间窗口内的一条网络连接 | 源 IP、端口、协议标志等属性 | 攻击流量中异常频繁的属性组合 → 入侵检测 |
| Programming Pattern Finding 编程模式发现 | 一个函数 / 文件 | 调用的 API | "调用 lock() 的函数也会调用 unlock()"，违反这个模式的地方可能有 bug |

!!! tip "考点"
    简答题可能问 "Give two applications of association rule mining." 标准答法：说出应用名，**并指明 transaction 和 item 分别是什么**，例如 *In web mining, each user session is a transaction and each visited web page is an item; we can find pages that are frequently visited together.*


!!! quote "2026 课上老师补充（11 Sept）"
    老师在黑板上为本页的三个应用各画了一个小例子：

    **1. 医疗分析 (Medical analysis)**

    | | Gender | Smoker? | Lung Cancer |
    |---|---|---|---|
    | Raymond | M | N | N |
    | Mary | F | N | N |
    | John | M | Y | Y |

    "Smoker?" 和 "Lung Cancer" 两列被红圈圈出，中间画红箭头 Smoker? → Lung Cancer。把每个病人看成一笔"交易"、把属性取值看成"项"，就能挖出 "Smoker = Y ⇒ Lung Cancer = Y" 这样的关联规则。

    **2. 生物信息 (Bioinformatics, DNA)**：Raymond、Mary、John 各画一条长条代表 DNA 序列，三条都在**同一位置**圈出一个 DNA 片段；Lung Cancer 一列为 N、N、Y，红箭头从 John 的片段指向他的 "Y"。意思是找出"某个 DNA 片段 ⇒ 患肺癌"这类关联。

    **3. 网络分析：拒绝服务攻击 (Denial-of-service, DoS)**：正常情况下 "Your PC" 向 "UST Web Server" 发请求，服务器返回 html（绿色箭头）。"Attacker PC" 则向服务器狂发数据包，每个包写成 packet(source IP = **forged ip**, Get Web)，即源 IP 是**伪造的**。从大量数据包记录中挖关联（例如某些包特征总是一起出现），可以帮助识别攻击流量。

    **小白理解**：关联规则挖掘不只用于超市。只要数据能写成"一行 = 一个对象，每行包含若干特征"，就能套用本章的方法。

### Slide 7 · 大纲：先讲"关联规则挖掘"本身 { #s7 }

![L02 Slide 7](../assets/slides/L02/s007.jpg){ .slide loading=lazy }

本讲大纲（橙色虚线圈住了当前要讲的部分 **Association Rule Mining**）：

- Association Rule Mining：**Problem Definition（问题定义）**、**NP-hardness（问题有多难）**
- Algorithm Apriori：**Properties（两条性质）**、**Algorithm（算法步骤）**

这个大纲在第 15、22、26 页还会重复出现，每次圈住下一个要讲的小节。

## 问题定义：项集、支持度、置信度 { #sec-1-problem-definition }

### Slide 8 · 交易数据库、项与项集 (Items & Itemsets) { #s8 }

![L02 Slide 8](../assets/slides/L02/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. **表格**：5 笔交易 t1–t5（TID = Transaction ID），5 个项 A–E。格子里是 1 表示这笔交易买了这个项，0 表示没买。
2. **右侧的列表**：同一份数据的另一种写法，每笔交易直接列出买了的项：t1: A, D；t2: A, B, D, E；t3: B, C；t4: A, B, C, D, E；t5: B, C, E。逐行核对：t1 行 A=1、D=1，其余为 0，所以是 {A, D}；其余各行同理。
3. **Single Items (or simply items)**：A、B、C、D、E，单个的项，简称项。
4. **Itemsets（项集）**：若干个项组成的集合。课件举了 4 个例子，并用气泡标出每个是几项集：

| 项集 | 含几个项 | 名称 |
|---|---|---|
| $\{B,C\}$ | 2 | 2-itemset |
| $\{A,B,C\}$ | 3 | 3-itemset |
| $\{B,C,D\}$ | 3 | 3-itemset |
| $\{A\}$ | 1 | 1-itemset |

**k-itemset（k-项集）** 就是**恰好含 k 个项**的项集。

!!! note "前置知识：集合 (set) 的基本概念"
    - 集合是一堆**互不相同**的元素，**不讲顺序**：$\{B,C\}=\{C,B\}$；写 $\{B,B,C\}$ 也只是 $\{B,C\}$。
    - $\lvert S\rvert$ 表示集合 $S$ 的元素个数（基数, cardinality），如 $\lvert\{A,B,C\}\rvert=3$。
    - **子集 (subset)**：$T\subseteq S$ 表示 $T$ 的每个元素都在 $S$ 里。**真子集 (proper subset)** $T\subset S$ 还要求 $T\neq S$。反过来，$S$ 是 $T$ 的**超集 (superset)**；若 $S\neq T$，称**真超集 (proper superset)**。
    - **并集 (union)** $X\cup Y$：出现在 $X$ 或 $Y$ 中的所有元素，如 $\{B,C\}\cup\{E\}=\{B,C,E\}$。**交集** $X\cap Y$：两者共有的元素；$X\cap Y=\emptyset$ 表示两者不相交 (disjoint)。
    - 一个有 $m$ 个元素的集合共有 $2^m$ 个子集（每个元素"选 / 不选"两种可能），去掉空集剩 $2^m-1$ 个非空子集。
    - **组合数** $\binom{m}{k}=\frac{m!}{k!\,(m-k)!}$：从 $m$ 个元素里选 $k$ 个的方法数，例如 $\binom{5}{2}=\frac{5\times 4}{2\times 1}=10$。

**算一算：5 个项能组成多少个项集？**

$$
\binom{5}{1}+\binom{5}{2}+\binom{5}{3}+\binom{5}{4}+\binom{5}{5}=5+10+10+5+1=31=2^5-1
$$

5 个项还好，但真实超市有上万种商品。只要 $m=100$，非空项集就有 $2^{100}-1\approx 1.27\times 10^{30}$ 个，不可能逐一统计。这就是后面要证明 NP-hard、要发明 Apriori 的根本原因。

**"交易包含项集"**：说交易 $t$ 包含 (contains) 项集 $X$，意思是 $X\subseteq t$，即 $X$ 的**每一个**项，$t$ 都买了。例如 t4 = {A, B, C, D, E} 包含 {A, B, C}；t2 = {A, B, D, E} **不**包含 {B, C}，因为 t2 没有 C。

!!! warning "易错点"
    - 项集是**集合**，不讲顺序。但为了后面的 Join Step，习惯上把项集里的项按字母序（字典序）排好，写成 {B, C} 而不是 {C, B}。
    - "k-itemset" 里的 k 是**项的个数**，不是交易的个数，也不是支持度。

### Slide 9 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets) { #s9 }

![L02 Slide 9](../assets/slides/L02/s009.jpg){ .slide loading=lazy }

**这一页在说什么**（在第 8 页的基础上加了很多气泡）：

- 黄色框：**Large itemsets: itemsets with support >= a threshold (e.g., 3)**，大项集是支持度不小于某个阈值（例如 3）的项集。
- 蓝色气泡：**Frequent itemsets**，大项集的另一个名字，叫频繁项集，两个词完全同义。
- 例子气泡："e.g., {A}, {B}, {B, C} but NOT {A, B, C}"。
- 单个项 A 的 **Support = 3**，B 的 **Support = 4**。
- {B, C} 的 **Support = 3**，并标注它是 **"3-frequent itemset of size 2"**；{A, B, C} 的 **Support = 1**，标注为 **"1-frequent itemset of size 3"**。

**支持度 (support) 的定义**：项集 $X$ 的支持度是数据库 $D$ 中**包含 $X$ 的交易个数**：

$$
\text{sup}(X)=\left\lvert\{\,t\in D\mid X\subseteq t\,\}\right\rvert
$$

**逐个手算（核对课件的每个数字）**：

| 项集 | 怎么数 | 包含它的交易 | 支持度 | 阈值 3 下是否 large |
|---|---|---|---|---|
| $\{A\}$ | 看 A 列哪些行是 1 | t1, t2, t4 | 3 | ✓（3 ≥ 3） |
| $\{B\}$ | 看 B 列哪些行是 1 | t2, t3, t4, t5 | 4 | ✓ |
| $\{B,C\}$ | B 列**和** C 列**同一行都是 1** | t3, t4, t5（t2 的 C=0，不算） | 3 | ✓（恰好等于阈值也算） |
| $\{A,B,C\}$ | A、B、C 三列同一行都是 1 | 只有 t4 | 1 | ✗ |
| $\{B,C,D\}$ | B、C、D 三列同一行都是 1 | 只有 t4 | 1 | ✗ |

所以课件说 {A}、{B}、{B, C} 是 large，而 {A, B, C} 不是。全部与课件一致。

**"f-frequent itemset of size J"** 是什么意思：含 J 个项、支持度为 f 的项集。课件这一页按**实际支持度**给它命名：{B, C} 支持度 3、含 2 项，所以是"3-frequent itemset of size 2"；{A, B, C} 支持度 1、含 3 项，所以是"1-frequent itemset of size 3"。到了 [Slide 17](#s17) 的判定问题里，"f-frequent"应理解为"支持度**至少**为 f"（推测：这是频繁项集复杂度文献中的标准含义，也是归约证明需要的含义）。

!!! info "直观理解"
    支持度回答"这堆东西一起出现了几次"。阈值（最小支持度 minimum support，常记作 minsup）是"多常见才值得关注"的门槛：出现太少的组合可能只是巧合，对商业决策没有价值。

!!! warning "易错点"
    - **绝对支持度 vs 相对支持度**：本课件的 support 是**计数**（如 3）。有的教材 / 题目用比例：$3/5=60\%$。题目若给"minimum support = 60%"，要先换算成 $60\%\times 5=3$ 笔交易。两种写法的判断结果一样。
    - "≥ threshold"包含等号：支持度**恰好等于**阈值的项集也是 large（如 {B, C}）。
    - $\text{sup}(\{B,C\})$ **不能**由 $\text{sup}(\{B\})$、$\text{sup}(\{C\})$ 推出（既不是相加也不是取最小），必须回到数据里数"同一行都为 1"的行数。

!!! tip "考点"
    英文定义：*The support of an itemset X is the number of transactions in the database that contain X (i.e., contain all items of X). An itemset is large (or frequent) if its support is at least a given threshold (minimum support).*

### Slides 10–11 · 规则 \{B, C\} → E 的支持度与置信度 { #s10 }
<span id="s11"></span>

![L02 Slide 11](../assets/slides/L02/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10 页原图（逐步展示）"
    ![L02 Slide 10](../assets/slides/L02/s010.jpg){ .slide loading=lazy }

**这两页在说什么**：引入**关联规则 (association rule)** $\{B,C\}\Rightarrow E$，读作"买了 B 和 C 的顾客，也会买 E"。

- **第 10 页**：黄色虚线圈住 t4、t5 两行的 B、C 和 E，气泡写 **Support = 2**。
- **第 11 页**：虚线改为圈住 t3、t4、t5 三行的 B、C，新增气泡 **Confidence = 2/3 = 66.7%**。

**规则的定义**：关联规则形如 $X\Rightarrow Y$，其中 $X$、$Y$ 都是非空项集，且 $X\cap Y=\emptyset$。$X$ 叫前件 (antecedent / left-hand side)，$Y$ 叫后件 (consequent / right-hand side)。课件里的 E 是 {E} 的简写。

**两个指标**：

$$
\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y),\qquad \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
$$

!!! example "手算：{B, C} ⇒ E"
    **第 1 步，规则的支持度（第 10 页）**：$X\cup Y=\{B,C,E\}$，数 B、C、E **三列同一行都是 1** 的交易：

    | TID | B | C | E | 是否同时含 B、C、E |
    |---|---|---|---|---|
    | t1 | 0 | 0 | 0 | ✗ |
    | t2 | 1 | 0 | 1 | ✗（缺 C） |
    | t3 | 1 | 1 | 0 | ✗（缺 E） |
    | t4 | 1 | 1 | 1 | ✓ |
    | t5 | 1 | 1 | 1 | ✓ |

    所以 $\text{sup}(\{B,C\}\Rightarrow\{E\})=\text{sup}(\{B,C,E\})=2$。这正是第 10 页圈出的 t4、t5。

    **第 2 步，前件的支持度（第 11 页）**：$\text{sup}(\{B,C\})$ 是 t3、t4、t5 共 3 笔，即第 11 页圈出的三行。

    **第 3 步，置信度**：

    $$
    \text{conf}(\{B,C\}\Rightarrow\{E\})=\frac{\text{sup}(\{B,C,E\})}{\text{sup}(\{B,C\})}=\frac{2}{3}\approx 66.7\%
    $$

    大白话：买了 B 和 C 的 3 笔交易里，有 2 笔也买了 E。与课件一致。

!!! note "前置知识：概率与条件概率"
    - 把数据库里的 $N$ 笔交易看成"随机抽一笔"，"抽到的交易包含 $X$"的概率可以用频率估计：$P(X)\approx\text{sup}(X)/N$。
    - **条件概率** $P(Y\mid X)$：在已知 $X$ 发生的前提下，$Y$ 发生的概率：

    $$
    P(Y\mid X)=\frac{P(X\text{ and }Y)}{P(X)}
    $$

    - 套到本页：$P(\text{contains }E\mid\text{contains }B,C)\approx\frac{2/5}{3/5}=\frac{2}{3}$。分子分母里的 $N=5$ 约掉了，所以置信度直接用计数相除即可。也就是说，**置信度就是条件概率 $P(Y\mid X)$ 的估计**。

!!! warning "易错点"
    - $\text{sup}(X\cup Y)$ 中的"并"是**项集的并**：交易要**同时**包含 $X$ 和 $Y$ 的所有项。换成"交易集合"来看反而是**交集**：包含 $X$ 的交易 ∩ 包含 $Y$ 的交易。千万不要理解成"包含 $X$ **或** $Y$ 的交易"。
    - 置信度的分母是 $\text{sup}(X)$（**前件**），不是 $\text{sup}(Y)$，也不是总交易数 $N$。
    - 规则的支持度和它对应项集 $X\cup Y$ 的支持度是同一个数。

### Slides 12–13 · 规则 B → C 的支持度与置信度 { #s12 }
<span id="s13"></span>

![L02 Slide 13](../assets/slides/L02/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 12 页原图（逐步展示）"
    ![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

**这两页在说什么**：在保留 {B, C} → E 两个气泡的同时，再加一条规则 **B → C**（即 $\{B\}\Rightarrow\{C\}$）。

- **第 12 页**：气泡 **Support = 3**，表格上仍圈着 t3–t5 的 B、C。
- **第 13 页**：虚线改为圈住 B 列的 t2、t3、t4、t5，新增气泡 **Confidence = 3/4 = 75%**。

!!! example "手算：B ⇒ C"
    - 支持度：$\text{sup}(\{B\}\Rightarrow\{C\})=\text{sup}(\{B,C\})=3$（t3、t4、t5，见 [Slide 9](#s9)）。
    - 前件支持度：$\text{sup}(\{B\})=4$（t2、t3、t4、t5，正是第 13 页圈住的四格）。
    - 置信度：

    $$
    \text{conf}(\{B\}\Rightarrow\{C\})=\frac{\text{sup}(\{B,C\})}{\text{sup}(\{B\})}=\frac{3}{4}=75\%
    $$

    与课件一致。

**补充对比：反方向的规则 C ⇒ B**：

$$
\text{conf}(\{C\}\Rightarrow\{B\})=\frac{\text{sup}(\{B,C\})}{\text{sup}(\{C\})}=\frac{3}{3}=100\%
$$

可见**支持度是对称的**（B ⇒ C 和 C ⇒ B 的支持度都是 3），**置信度不对称**（75% vs 100%）：分子相同，分母换成了不同的前件。

!!! tip "考点"
    - 英文定义：*The confidence of a rule X ⇒ Y is sup(X ∪ Y) / sup(X), i.e., the fraction of the transactions containing X that also contain Y. It estimates the conditional probability P(Y | X).*
    - 判断题 "sup(X ⇒ Y) = sup(Y ⇒ X)"：True；"conf(X ⇒ Y) = conf(Y ⇒ X)"：False in general。


### ✍️ 练习 · 2026 课堂练习（11 Sept）· supp(\{B,C\}) ≥ 3 能推出 supp(\{B\}) ≥ 3 吗？ { #EX26-11Sept-1 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slides 10–11](#s10)、[Slides 12–13](#s12)、[Slide 23](#s23)

!!! question "题目（原文）"
    （课堂口头提问，没有印刷题目。以下是老师板书 p.2 的原文。）

    $$
    B\to C\quad
    \begin{cases}
    \text{supp}(B\to C)=\text{supp}(\{B,C\})\\
    \text{conf}(B\to C)=\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}
    \end{cases}
    $$

    if supp({B, C}) ≥ 3, supp({B}) ≥ 3 ?

    （即：*Suppose supp({B, C}) ≥ 3. Is supp({B}) ≥ 3 necessarily true?*）

??? success "分步解析与答案"
    **官方答案：是 (Yes)。** 老师板书 p.3 框出 "if supp({B, C}) ≥ 3, supp({B}) ≥ 3"，并画了一张两列表格说明理由：

    | B | C |
    |---|---|
    | 1 | 1 |
    | 1 | 1 |
    | 1 | 1 |
    | … | |

    **Step 1：读懂这张表。** supp({B, C}) ≥ 3 表示至少有 3 笔交易**同时**含有 B 和 C，也就是表里至少有 3 行的 B、C 两列都是 1。

    **Step 2：数 B 出现了几次。** 这 3 行的 B 列当然都是 1，所以含 B 的交易至少有这 3 笔。其他交易里还可能单独出现 B（没有 C），那只会让 supp({B}) 更大。因此

    $$
    \text{supp}(\{B\})\ge\text{supp}(\{B,C\})\ge 3
    $$

    **Step 3：推广到一般情形。** 若 $X\subseteq Y$，每笔含 $Y$ 的交易一定含 $X$，所以 $\text{supp}(X)\ge\text{supp}(Y)$。这就是支持度的**反单调性 (anti-monotonicity)**，也正是后面 [Slide 23](#s23) Property 1 的依据："If an itemset S is large, then any proper subset of S must be large."

    **老师为什么在讲置信度时问这个？** 规则 $B\to C$ 的置信度分母是 supp({B})。只要 {B, C} 是大项集，{B} 就一定也是大项集，它的支持度在"找大项集"那一步已经算好了。所以两步法的 Step 2 算置信度时不用再扫描数据库，见下面 [Slide 14](#s14) 之后的练习 [EX26-11Sept-2](#EX26-11Sept-2)。

    **考场标准答法（English）**：*Yes. Every transaction that contains {B, C} also contains {B}, so supp({B}) ≥ supp({B, C}) ≥ 3. In general, if X ⊆ Y then supp(X) ≥ supp(Y) (the anti-monotone property of support).*

!!! warning "易错点"
    - 反过来**不成立**：supp({B}) ≥ 3 推不出 supp({B, D}) ≥ 3。例如课件数据中 supp({B}) = 4，而 supp({B, D}) = 2（只有 t2、t4）。
    - 置信度的分母是**左边** $X$ 的支持度 supp(X)，不是 supp(X ∪ Y)。

### Slide 14 · 问题定义：找出所有"有趣"的关联规则（两步法） { #s14 }

![L02 Slide 14](../assets/slides/L02/s014.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 黄色 **Problem** 框："We want to find some **'interesting'** association rules"，"interesting"被黄色虚线圈出。
- 上方气泡解释什么叫 interesting：**Association rules with 1. Support >= a threshold (e.g., 3)；2. Confidence >= another threshold (e.g., 50%)**。两个条件都要满足。
- 右侧列出前面算过的两条规则：{B, C} → E（Support = 2，Confidence = 2/3 = 66.7%）；B → C（Support = 3，Confidence = 3/4 = 75%）；"…"表示还有更多规则。
- 左下 **How can we find all "interesting" association rules?**
    - **Step 1**：to find all "large" itemsets (i.e., itemsets with support >= 3)，例如 itemset {B, C} has support = 3；
    - **Step 2**：to find all "interesting" rules after Step 1，from all "large" itemsets find the association rule with confidence >= 50%。
- "Step 1" 被黄色虚线圈出，暗示接下来的重点都在 Step 1。

**用两个阈值判断右侧两条规则**（课件没直接写结论，这里补全）：

| 规则 | 支持度 | ≥ 3？ | 置信度 | ≥ 50%？ | interesting？ |
|---|---|---|---|---|---|
| $\{B,C\}\Rightarrow\{E\}$ | 2 | ✗ | 66.7% | ✓ | **否**（支持度不够） |
| $\{B\}\Rightarrow\{C\}$ | 3 | ✓ | 75% | ✓ | **是** |

注意：{B, C} → E 虽然置信度很高，但只在 2 笔交易中出现，不达支持度门槛，所以**不算** interesting。

**为什么"两步法"是对的（理解透这段，简答题就稳了）**：

1. **规则的支持度 = 项集 $X\cup Y$ 的支持度**。所以"规则满足最小支持度"⇔"$X\cup Y$ 是大项集"。任何 interesting 规则都一定来自某个大项集，Step 1 找全了大项集，就不会漏规则。
2. 置信度 $\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}$ 中，$X$ 是大项集 $X\cup Y$ 的子集。由 [Slide 23](#s23) 的 Property 1，$X$ 也是大项集，**它的支持度在 Step 1 已经算过了**。所以 Step 2 只需查表做除法，**完全不用再扫描数据库**。
3. 因此 Step 2 很便宜，**真正昂贵的是 Step 1**，本讲后面全部内容都在讨论 Step 1。

**Step 2 的具体做法（补充，课件只给了一句话）**：对每个大项集 $I$（$\lvert I\rvert\ge 2$），枚举它的每个非空真子集 $X\subset I$，生成规则 $X\Rightarrow I\setminus X$，若

$$
\text{conf}=\frac{\text{sup}(I)}{\text{sup}(X)}\ge\text{minconf}
$$

就输出。一个 $k$-项集能产生 $2^k-2$ 条候选规则（减去空集和它自身）。例如 {B, C} 产生 B ⇒ C（75%）和 C ⇒ B（100%）。本数据上的完整结果见 [Slide 37](#s37) 的例子。

!!! tip "考点"
    - 英文定义：*Given a minimum support threshold (minsup) and a minimum confidence threshold (minconf), an association rule X ⇒ Y is interesting if sup(X ∪ Y) ≥ minsup and conf(X ⇒ Y) ≥ minconf.*
    - 标准两步：*Step 1: find all large itemsets (support ≥ minsup). Step 2: for each large itemset, generate rules whose confidence ≥ minconf.*
    - 常考判断：一条规则置信度很高但支持度低，**不是** interesting rule。


!!! quote "2026 课上老师补充（11 Sept）：朴素方法 (Naive / Straightforward Approach)"
    老师先在红框里写下目标：**to find all rules with supp ≥ 3 and conf. ≥ 50%**，然后用一个只有 3 个项、4 笔交易的小数据库演示"最笨的做法"：

    | A | B | C |
    |---|---|---|
    | 1 | 1 | 1 |
    | 0 | 1 | 1 |
    | 0 | 1 | 1 |
    | 1 | 1 | 0 |

    **Naive / Straightforward Approach**

    - Step 1: to enumerate all poss. rules（列出所有可能的规则）
    - Step 2: to compute the supp. and conf. of each rule（逐条算支持度和置信度）
    - Step 3: to extract all rules with supp ≥ 3 and conf. ≥ 50% as "interesting" rules（挑出满足两个阈值的）

    | rule | supp. | conf. | interesting? |
    |---|---|---|---|
    | A→B | 2 ✗ | 100% | N |
    | A→C | 1 ✗ | 50% | N |
    | B→A | 1 ✗（按数据核对应为 2，见下） | 50% | N |
    | **B→C** | 3 ✓ | 75% ✓ | **Y** |
    | C→A | ⋮ | ⋮ | |
    | **C→B** | ⋮ | | **Y** |
    | {A,B}→C | ⋮ | | |
    | ⋮ | | | |

    所有 interesting 规则组成的集合老师记作 **S0**（绿字："this set is what we want"）。

    **逐行核对（帮助理解）**：交易依次为 {A,B,C}、{B,C}、{B,C}、{A,B}。

    - B→A：{A, B} 出现在第 1、4 笔，supp = 2（板书此处写成 1，结论不受影响，仍 < 3）；conf = 2/supp({B}) = 2/4 = 50%，与板书一致。
    - B→C：supp({B, C}) = 3，conf = 3/4 = 75%，interesting。
    - C→B：supp = 3，conf = 3/supp({C}) = 3/3 = 100%，interesting。
    - 其余规则都牵涉 A，supp ≤ 2，全部不合格。所以 S0 = {B→C, C→B}。

    **为什么不能这样做**：$m$ 个项能组成的规则数随 $m$ 指数增长（每个项可以在左边、右边或不出现，约 $3^m$ 条），逐条算支持度和置信度根本算不完。这就是本页提出**两步法**的动机。

!!! quote "2026 课上老师补充（11 Sept）：两步法 (Two-Step Approach) 与集合记号"
    老师把本页的两步法画成流程：

    ```text
    数据库 ──Step 1──▶ S1 = a set of all itemsets with supp. ≥ 3       （图中画了 {B}、{B,C}）
           ──Step 2──▶ S2 = a set of rules with conf. ≥ 50%           （图中画了 B→C）
    ```

    **Step 2（板书原文）**

    - for any 2 elts in S1, namely X and Y, where X ⊂ Y,（例：X = {B}，Y = {B, C}）
    - if $\frac{\text{supp}(Y)}{\text{supp}(X)}\ge 50\%$, ———— (\*)
        - generate a rule "X → Y − X"（例：B → C）

    老师用红圈把 $\frac{\text{supp}(Y)}{\text{supp}(X)}$ 连到 $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$，旁边标 "Conf(B→C)"。也就是说，**置信度完全由 S1 里已有的两个支持度相除得到，不需要再扫描数据库**。

    **集合记号复习（板书 p.6）**：设 A = {X, Y, Z}，B = {X, Y}，C = {X, Y, Z}。

    - B ⊂ A：B 是 A 的**真子集 (proper subset)**（B 的元素都在 A 里，且 B ≠ A）；
    - A = C，因此 A ⊆ C（⊆ 允许相等）；
    - A − B = {Z}：**差集 (set minus)**，即在 A 中但不在 B 中的元素。

    所以 Step 2 中 "X → Y − X" 的意思是：左边放 X，右边放 Y 里除去 X 的那些项。例如 X = {B}、Y = {B, C} 时，规则为 B → {C}。

### ✍️ 练习 · 2026 课堂练习（11 Sept）· 证明两步法正确：S2 = S0 { #EX26-11Sept-2 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slides 10–11](#s10)、[Slides 12–13](#s12)、[Slide 14](#s14)、[Slide 23](#s23)

!!! question "题目（原文，由板书 p.4、p.5、p.8 整理）"
    Example database（one row per transaction）:

    | A | B | C |
    |---|---|---|
    | 1 | 1 | 1 |
    | 0 | 1 | 1 |
    | 0 | 1 | 1 |
    | 1 | 1 | 0 |

    Goal: to find all rules with supp ≥ 3 and conf. ≥ 50%.

    - **S0**: a set of all rules with supp ≥ 3 and conf. ≥ 50% (this set is what we want).
    - **Two-Step Approach.** Step 1 produces **S1**: a set of all itemsets with supp. ≥ 3. Step 2 produces **S2**: a set of rules with conf. ≥ 50%, as follows.
    - Step 2: for any 2 elts in S1, namely X and Y, where X ⊂ Y, if $\frac{\text{supp}(Y)}{\text{supp}(X)}\ge 50\%$ ——— (\*), generate a rule "X → Y − X".

    **Show that S2 = S0.**

??? success "分步解析与答案"
    **思路**：要证两个集合相等，标准方法是**双向包含 (double inclusion)**：先证 $S_2\subseteq S_0$，再证 $S_0\subseteq S_2$。老师 p.8 写下的证明计划：

    - ① Claim 1: $S_2\subseteq S_0$ ← "For each rule in S2, it is in S0"
    - ② Claim 2: $S_0\subseteq S_2$ ← "For each rule in S0, it is in S2"

    老师用规则 B → C 作代表（板书标 "e.g."），对任何规则论证完全一样。

    **先在本数据上直观感受一下（本站补算）**：交易为 {A,B,C}、{B,C}、{B,C}、{A,B}，支持度 A 2、B 4、C 3、{A,B} 2、{A,C} 1、{B,C} 3、{A,B,C} 1。

    - S1 = {{B}:4, {C}:3, {B,C}:3}；
    - Step 2 只有两对 X ⊂ Y：({B}, {B,C}) 得 3/4 = 75% ≥ 50%，生成 B → C；({C}, {B,C}) 得 3/3 = 100%，生成 C → B。所以 S2 = {B→C, C→B}；
    - 朴素方法得到的 S0 = {B→C, C→B}（见本页上方的"老师补充"）。两者确实相等。

    下面是老师的一般性证明。

    **Claim 1（p.9）：For each rule (e.g. B→C) in S2, it is in S0.**

    - "Since B → C is in S2, conf(B → C) ≥ 50%"
        - 解释：S2 中的规则都是在 (\*) 处通过了 ≥ 50% 的检查才生成的，而 $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$ 正是 conf(B→C)。
    - "The remaining question is whether B → C (in S2) has its supp. ≥ 3"
        - 解释：进 S0 需要两个条件，置信度已满足，只剩支持度。
    - "Since B → C is in S2, we know that we have to calculate $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$ in Step (\*)"
    - "In other words, {B, C} and {B} are in S1, which means that supp({B, C}) ≥ 3 and supp({B}) ≥ 3"
        - 解释：Step 2 只在 S1 的元素之间配对，所以 X = {B}、Y = {B, C} 都来自 S1，支持度都 ≥ 3。
    - "Since supp(B → C) = supp({B, C}), supp(B → C) ≥ 3"
        - 解释：规则的支持度定义为两边并集的支持度（[Slides 10–11](#s10)）。
    - 两个条件都满足，所以 B → C ∈ S0。

    **Claim 2（p.10）：For each rule (e.g. B→C) in S0, it is in S2.**

    - "Since B → C is in S0, conf(B → C) ≥ 50% ⇒ $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$; supp(B → C) ≥ 3."
    - "Since supp({B, C}) = supp(B → C), supp({B, C}) ≥ 3. Thus, {B, C} is in S1"
    - "Since supp({B, C}) ≥ 3, supp({B}) ≥ 3. Thus, {B} is in S1"
        - 解释：这一步正是上一题 [EX26-11Sept-1](#EX26-11Sept-1) 的结论（Property 1）。没有它，Step 2 就可能在 S1 里找不到分母 supp({B})。
    - "Since {B} is in S1, and {B, C} is in S1, Step 2 must consider {B} and {B, C} together, and must generate B → C (since $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$)"
    - "B → C is in S2"

    **结论**：由 Claim 1 和 Claim 2，$S_2\subseteq S_0$ 且 $S_0\subseteq S_2$，所以 $S_2=S_0$。

    **推广到任意规则**：把 {B} 换成 X、{B, C} 换成 $Y=X\cup Z$，规则 $X\to Z$ 中 $Z=Y-X$，证明逐字不变。

    **考场标准答法（English）**：

    *We show S2 = S0 by proving S2 ⊆ S0 and S0 ⊆ S2.*

    *Claim 1 (S2 ⊆ S0). Let X → Y − X be a rule in S2. It was generated in Step 2 from X, Y ∈ S1 with supp(Y)/supp(X) ≥ 50%, so its confidence is at least 50%. Since Y ∈ S1, supp(Y) ≥ 3, and the support of the rule equals supp(X ∪ (Y − X)) = supp(Y) ≥ 3. Hence the rule is in S0.*

    *Claim 2 (S0 ⊆ S2). Let X → Z be a rule in S0, and let Y = X ∪ Z. Then supp(Y) = supp(X → Z) ≥ 3, so Y ∈ S1. Since X ⊂ Y, supp(X) ≥ supp(Y) ≥ 3, so X ∈ S1. Step 2 considers the pair (X, Y), and supp(Y)/supp(X) = conf(X → Z) ≥ 50%, so it generates X → Y − X = X → Z. Hence the rule is in S2.*

!!! warning "易错点"
    - 只证一个方向不够。"两步法得到的规则都对"（Claim 1）只说明没有多出错误规则；还必须证明"一条都没漏"（Claim 2）。
    - Claim 2 的关键是用 Property 1 说明**左边 X 也在 S1 里**，很多人会漏掉这一句。
    - 老师的答题风格是：先写证明计划（两个 Claim），每个 Claim 以 "For each … in A, it is in B" 开头，逐句给出理由。考试遇到"证明算法输出恰好等于所求集合"的题，照这个格式写。

## NP-hardness：为什么"找大项集"本质上很难 { #sec-1-np-hardness }

### Slide 15 · 大纲：进入 NP-hardness { #s15 }

![L02 Slide 15](../assets/slides/L02/s015.jpg){ .slide loading=lazy }

大纲页，橙色虚线圈住 **NP-hardness**。问题定义讲完，接下来回答：Step 1（找所有大项集）到底有多难？

### Slide 16 · 把 Step 1 改写成"对每个 J 找大 J-项集" { #s16 }

![L02 Slide 16](../assets/slides/L02/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 第一个 Problem 框：**to find all "large" itemsets (i.e., itemsets with support >= 3)**，就是 Step 1 本身。
- 第二个 Problem 框：**to find all "large" J-itemsets for each positive integer J (i.e., J-itemsets with support >= 3)**，对每个正整数 J，找出所有大 J-项集。
- 左下角重复了 Step 1 / Step 2 的框，"Step 1" 被圈出：现在分析的是 Step 1 的难度。

**为什么这样改写**：所有大项集 = 大 1-项集 ∪ 大 2-项集 ∪ … ∪ 大 m-项集，两个问题**等价**。如果只对**某一个** J 找大 J-项集都已经很难，那么对所有 J 都找（即 Step 1）只会更难。下一页把"对某个 J"写成标准的判定问题。

!!! note "前置知识：复杂度、P、NP、NP-complete、NP-hard（零基础版）"
    - **时间复杂度 / 大 O 记号**：$O(n^2)$ 表示输入规模为 $n$ 时，运行步数最多大约与 $n^2$ 成正比。**多项式时间 (polynomial time)** 指 $O(n^c)$（$c$ 为常数），被视为"高效"；$O(2^n)$ 是**指数时间**，$n$ 稍大就算不完。
    - **判定问题 (decision problem)**：答案只有 Yes / No 的问题，例如"是否存在支持度 ≥ f 的 J-项集？"。复杂度理论主要研究判定问题。
    - **P**：能在多项式时间内**求解**的判定问题。
    - **NP**：若答案是 Yes，给你一个"证据 (certificate)"，能在多项式时间内**验证**的判定问题。例如，给你一个 J-项集，扫一遍数据库数出它的支持度就能验证，所以"找大 J-项集"属于 NP。
    - **多项式时间归约 (polynomial-time reduction)**：把问题 Q 的任意实例在多项式时间内转换成问题 P 的实例，并且两者答案相同（Q 答 Yes ⇔ 转换后的 P 答 Yes）。这样"会解 P 就会解 Q"，说明 **P 至少和 Q 一样难**。
    - **NP-hard**：所有 NP 问题都能归约到它，也就是至少和 NP 里最难的问题一样难。**NP-complete** = NP-hard **且**本身属于 NP。
    - 目前没有人找到任何 NP-complete 问题的多项式算法（P vs NP 是著名的未解难题）。所以证明一个问题 NP-hard，就是在说："**别指望有又快、又精确、又通用的算法**"。


!!! quote "2026 课上老师补充（11 Sept）：Step 1 的朴素做法"
    目标（红框）：**to find all itemsets with supp. ≥ 3**。老师在同一个 4 笔交易的小数据库（{A,B,C}、{B,C}、{B,C}、{A,B}）上列出"朴素 / 直接 (Naive / Straightforward) 做法"，即把所有项集逐个列出来数支持度：

    | itemset | supp | large? |
    |---|---|---|
    | {A} | 2 | N |
    | **{B}** | 4 | **Y** |
    | {C} | | |
    | {A,B} | | |
    | {A,C} | | |
    | **{B,C}** | 3 | **Y** |
    | {A,B,C} | | |

    满足条件的项集组成老师所说的 **S1**（"a set of all itemsets with supp. ≥ 3"）。

    **把空着的行补全**：{C} = 3（Y），{A,B} = 2，{A,C} = 1，{A,B,C} = 1，所以 S1 = {{B}, {C}, {B,C}}。

    **问题在哪**：$m$ 个项共有 $2^m-1$ 个非空项集，朴素做法要全部数一遍。3 个项只要数 7 个，100 个项就要数约 $1.27\times 10^{30}$ 个。本页说明这个问题是 NP-hard，所以后面要用 Apriori 的两条性质大量剪枝。

### Slide 17 · 判定问题：Finding Large J-itemsets { #s17 }

![L02 Slide 17](../assets/slides/L02/s017.jpg){ .slide loading=lazy }

**这一页在说什么**：把"找大 J-项集"写成标准的判定问题（教科书 Garey & Johnson 风格的 INSTANCE / QUESTION 格式）：

- **INSTANCE（输入）**：Given a database of transaction records，一个交易数据库（外加整数 f 和 J）。
- **QUESTION（问题）**：Is there an **f-frequent itemset of size J**? 是否存在一个含 J 个项、支持度至少为 f 的项集？

下方给了一个小数据库：4 笔交易，4 个项 Egg、Rice、Oil、Juice：

| 交易 | Egg | Rice | Oil | Juice |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 0 |
| 2 | 0 | 1 | 1 | 0 |
| 3 | 0 | 1 | 1 | 1 |
| 4 | 0 | 1 | 1 | 0 |

课件没有给出具体的 f 和 J。下面补充几组手算，帮助理解这个 Yes / No 问题。

!!! example "手算：这个数据库上的几个判定实例（补充）"
    先把各项集的支持度算出来：

    | 大小 | 项集及支持度 |
    |---|---|
    | 1 | Egg 1，Rice 4，Oil 4，Juice 1 |
    | 2 | Egg+Rice 1，Egg+Oil 1，Egg+Juice 0，**Rice+Oil 4**，Rice+Juice 1，Oil+Juice 1 |
    | 3 | Egg+Rice+Oil 1，Rice+Oil+Juice 1，Egg+Rice+Juice 0，Egg+Oil+Juice 0 |
    | 4 | Egg+Rice+Oil+Juice 0 |

    - J = 2，f = 4：**Yes**，{Rice, Oil} 出现在全部 4 笔交易中。
    - J = 3，f = 2：**No**，所有 3-项集的支持度最大只有 1。
    - J = 3，f = 1：**Yes**，例如 {Egg, Rice, Oil}（第 1 笔交易）。
    - J = 1，f = 2：**Yes**，{Rice} 或 {Oil}。

**为什么这个问题属于 NP**：如果答案是 Yes，别人给你一个具体的 J-项集作为证据，你扫描数据库一遍（$N$ 笔交易，每笔检查 J 个项）就能验证支持度是否 ≥ f，耗时多项式。真正难的是**找**：可能的 J-项集有 $\binom{m}{J}$ 个，J 接近 $m/2$ 时这是指数级。

!!! warning "易错点"
    "f-frequent"中的 f 是**支持度门槛**，"size J"中的 J 是**项的个数**，不要混。课件第 9 页的"3-frequent itemset of size 2"就是"支持度 3、含 2 个项"。

### Slide 18 · 已知的 NP 完全问题：平衡完全二分子图 (Balanced Complete Bipartite Subgraph) { #s18 }

![L02 Slide 18](../assets/slides/L02/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：介绍一个**已知是 NP-complete** 的图论问题（右上气泡 "NP-complete problem"），下一页要用它来证明找大项集也很难。

- **INSTANCE**：Bipartite graph $G=(V,E)$, positive integer $K\le\lvert V\rvert$。给定一个二分图和一个正整数 K。
- **QUESTION**：Are there two disjoint subsets $V_1,V_2\subseteq V$ such that $\lvert V_1\rvert=\lvert V_2\rvert=K$ and such that, for each $u\in V_1$ and each $v\in V_2$, $\{u,v\}\in E$? 能否找到两个不相交的顶点子集，各含 K 个点，并且它们之间**每一对**都有边？

!!! note "前置知识：图、二分图、完全二分图"
    - **图** $G=(V,E)$：$V$ 是顶点集合，$E$ 是边集合，一条无向边 $\{u,v\}$ 连接两个顶点。
    - **二分图 (bipartite graph)**：顶点可以分成两边（本页左边 A–D、右边 E–H），**所有边都横跨两边**，同一边内部没有边。
    - **完全二分图 (complete bipartite graph)**：左边每个点和右边每个点**都**有边相连。左右各 $K$ 个点时记作 $K_{K,K}$，共 $K\times K$ 条边。**Balanced（平衡）**指两边点数相等。
    - 本问题就是：在给定二分图中能不能找到一个"左右各 K 个点、两两全连通"的块。由于边只横跨两边，满足条件的 $V_1$、$V_2$ 必然一个全在左边、一个全在右边。

**读图（放大后逐条核对的边）**：

| 顶点 | 左图的邻居 | 右图的邻居 |
|---|---|---|
| A | E, F, G | F, G |
| B | E, F, G | E, F, G |
| C | E, F, G, H | E, F, G, H |
| D | F | F |

左图共 11 条边，右图共 10 条边。**两图唯一的区别是右图少了边 A–E**。

!!! example "手算：取 K = 3，两个图的答案"
    **左图：Yes**。取 $V_1=\{A,B,C\}$、$V_2=\{E,F,G\}$，检查全部 $3\times 3=9$ 条边：A–E ✓、A–F ✓、A–G ✓、B–E ✓、B–F ✓、B–G ✓、C–E ✓、C–F ✓、C–G ✓。这是一个 $K_{3,3}$，并且是唯一的一个（逐一枚举可验证）。

    **右图：No**。$V_1$ 里每个点都必须和 $V_2$ 的 3 个点相连，所以度数至少为 3。
    
    - 左边各点的度数：A = 2（F, G）、B = 3、C = 4、D = 1，度数 ≥ 3 的只有 B、C 两个，凑不出 3 个；
    - 右边各点的度数：E = 2（B, C）、F = 4、G = 3、H = 1，同样只有 F、G 两个。
    
    所以不存在 $K_{3,3}$。拿掉边 A–E，左图里那个唯一的 $K_{3,3}$ 就被破坏了。

    （课件没有标注两个图的答案。把它们理解为"一个 Yes 实例、一个 No 实例"的对比是推测，但上面的计算本身是确定的。）若取 K = 2，右图仍是 Yes，例如 $\{B,C\}$ 与 $\{E,F\}$：B–E、B–F、C–E、C–F 四条边都在。

!!! info "补充"
    该问题在 Garey & Johnson 的经典 NP-complete 问题目录中编号为 GT24。考试只需记住：**它是已知的 NP-complete 问题**，可作为归约的"起点"。

### Slide 19 · 归约：把图问题变成项集问题 { #s19 }

![L02 Slide 19](../assets/slides/L02/s019.jpg){ .slide loading=lazy }

**这一页在说什么**：We can transform the graph problem into itemset problem。构造规则如下：

- For each vertex in $V_1$, create a **transaction**：一边的每个顶点变成一笔交易；
- For each vertex in $V_2$, create an **item**：另一边的每个顶点变成一个项；
- For each edge $(u,v)$, create a purchase of item $v$ in transaction $u$：每条边表示"交易 u 买了项 v"；
- $f\leftarrow K$：支持度门槛设为 K；
- $J\leftarrow K$：项集大小设为 K。
- 问题变成：**Is there a K-frequent itemset of size K?** 是否存在含 K 个项、支持度 ≥ K 的项集？

!!! warning "符号提醒"
    这一页的 $V_1$、$V_2$ 指二分图的**两边**（课件例子里右边 {E, F, G, H} 当交易、左边 {A, B, C, D} 当项），和上一页 QUESTION 中要找的"两个大小为 K 的子集"不是一回事。课件在这里复用了同一个记号，读题时别被绕晕。

**核对右边的表**（行 = 交易 E–H，列 = 项 A–D，用的是第 18 页的**左图**）：

| 交易 | 邻居（买了的项） | A | B | C | D |
|---|---|---|---|---|---|
| E | A, B, C | 1 | 1 | 1 | 0 |
| F | A, B, C, D | 1 | 1 | 1 | 1 |
| G | A, B, C | 1 | 1 | 1 | 0 |
| H | C | 0 | 0 | 1 | 0 |

与课件完全一致，每个 1 都对应图中一条边，共 11 个 1 = 11 条边。

!!! example "手算：K = 3 时，转换后的问题答案是什么？"
    要找含 3 个项、支持度 ≥ 3 的项集。4 个项的 3-项集共 $\binom{4}{3}=4$ 个：

    | 3-项集 | 包含它的交易 | 支持度 | ≥ 3？ |
    |---|---|---|---|
    | $\{A,B,C\}$ | E, F, G | 3 | ✓ |
    | $\{A,B,D\}$ | F | 1 | ✗ |
    | $\{A,C,D\}$ | F | 1 | ✗ |
    | $\{B,C,D\}$ | F | 1 | ✗ |

    答案 **Yes**，证据是 {A, B, C}，它对应的正是图中的完全二分子图：交易 {E, F, G} × 项 {A, B, C}。图问题答 Yes，项集问题也答 Yes，两者一致。

**构造是多项式时间的**：交易数 + 项数 = $\lvert V\rvert$，数据库中 1 的个数 = 边数 $\lvert E\rvert$。建表最多 $O(\lvert V\rvert^2)$ 步，满足"多项式时间转换"的要求。

### Slide 20 · 结论：Finding Large K-itemsets 是 NP-hard { #s20 }

![L02 Slide 20](../assets/slides/L02/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：

- It is easy to verify that solving the problem **Finding Large K-itemsets** is equal to solving problem **Balanced Complete Bipartite Subgraph**。（因为 $J\leftarrow K$，这里把 J-itemsets 改叫 K-itemsets。）
- 结论：**Finding Large K-itemsets is NP-hard.**

课件说"easy to verify"，但没写出来。下面补全"两个问题答案相同"的双向证明，考试简答可以直接用：

!!! example "证明：图中存在 K×K 完全二分子图 ⇔ 数据库中存在支持度 ≥ K 的 K-项集"
    **(⇒)** 设图中有完全二分子图：交易侧 $K$ 个顶点 $T$，项侧 $K$ 个顶点 $I$，每对之间都有边。由构造，$T$ 中每笔交易都买了 $I$ 中所有项，所以项集 $I$（大小为 $K$）至少被 $K$ 笔交易包含，$\text{sup}(I)\ge K$。

    **(⇐)** 设存在项集 $I$，$\lvert I\rvert=K$，$\text{sup}(I)\ge K$。任取 $K$ 笔包含 $I$ 的交易组成 $T$。对任意 $u\in T$、$v\in I$，交易 $u$ 买了项 $v$，由构造即图中有边 $\{u,v\}$。所以 $T$ 与 $I$ 构成 $K_{K,K}$。

    （图问题里的 $V_1$、$V_2$ 谁在交易侧、谁在项侧都无所谓：完全二分子图关于两侧对称，取落在交易侧的那 K 个点作为 $T$、落在项侧的那 K 个点作为 $I$ 即可。）

**由此推出 NP-hard**：转换是多项式时间的（[Slide 19](#s19)），答案又完全相同。如果有人能在多项式时间内解 Finding Large K-itemsets，就能在多项式时间内解已知 NP-complete 的 Balanced Complete Bipartite Subgraph，从而 P = NP。所以 Finding Large K-itemsets 是 NP-hard。再加上它属于 NP（[Slide 17](#s17)），它其实是 **NP-complete**，这也是这几页标题叫 "NP-Completeness" 的原因。

!!! info "直观理解：这对算法设计意味着什么"
    - 不存在（除非 P = NP）在最坏情况下也能多项式时间找出所有大项集的算法。Apriori 及后面的 FP-growth 在**最坏情况**下都是指数级的，它们的价值在于**实际数据上**通过剪枝大幅减少工作量。
    - 还有一个更朴素的事实（补充）：输出本身就可能是指数级的。比如某笔交易包含全部 $m$ 个项、阈值设为 1，那么全部 $2^m-1$ 个项集都是大项集，光把答案写出来就要指数时间。

### Slide 21 · 证明一个问题 P 是 NP-hard 的通用三步法 { #s21 }

![L02 Slide 21](../assets/slides/L02/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：Methods to prove that a problem P is NP-hard：

- **Step 1**：Find an existing NP-complete problem (e.g., complete bipartite graph)。找一个**已知**的 NP-complete 问题。
- **Step 2**：Transform this NP-complete problem **to P** (in polynomial-time)。把它在多项式时间内**转换成** P 的实例。
- **Step 3**：Show that solving the "transformed" problem is equal to solving "original" NP-complete problem。证明解转换后的问题等价于解原问题，即答案一一对应。

**对应到本讲**：

| 步骤 | 本讲中的内容 |
|---|---|
| Step 1 | Balanced Complete Bipartite Subgraph（[Slide 18](#s18)） |
| Step 2 | 一侧顶点 → 交易，另一侧顶点 → 项，边 → 购买，$f\leftarrow K$，$J\leftarrow K$（[Slide 19](#s19)） |
| Step 3 | 存在 $K_{K,K}$ ⇔ 存在 K-frequent itemset of size K（[Slide 20](#s20)） |

!!! warning "易错点"
    - **方向不能反**：是"已知难题 → 你的问题 P"。逻辑是："如果 P 容易，那么已知难题也容易，矛盾"。若反过来把 P 转换成已知难题，只能说明 P **不比**那个难题更难，证明不了 P 难。
    - 转换必须是**多项式时间**的，否则"转换"本身就可能偷偷完成了全部困难的工作。
    - Step 3 要证明**双向**（Yes ⇔ Yes），只证一个方向不够。
    - NP-hard 只要求"至少一样难"；要说 NP-complete，还需证明问题本身属于 NP（答案可多项式验证）。

!!! tip "考点"
    *To prove that a problem P is NP-hard: (1) pick a known NP-complete problem Q; (2) give a polynomial-time transformation from any instance of Q to an instance of P; (3) show that the instance of Q is a yes-instance if and only if the transformed instance of P is a yes-instance. For large itemset mining, Q is the balanced complete bipartite subgraph problem: vertices on one side become transactions, vertices on the other side become items, each edge (u, v) means transaction u contains item v, and f = J = K.*

## Apriori 的两条性质 { #sec-1-apriori-properties }

### Slide 22 · 大纲：进入 Algorithm Apriori { #s22 }

![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

大纲页，橙色虚线圈住 **Algorithm Apriori**。既然找大项集是 NP-hard，就不追求"最坏情况多项式"，而是设计一个**实际很有效**的算法 Apriori。它的核心是先讲的两条性质 (Properties)，然后才是算法 (Algorithm)。

### Slide 23 · 性质 1：大项集的（真）子集一定是大项集 { #s23 }

![L02 Slide 23](../assets/slides/L02/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：设定仍是"找所有支持度 ≥ 3 的大项集"。

- 已知 Support of {B, C} = 3，所以 {B, C} **is large**。
- 提问：Is {B} large? Is {C} large?
- 给出 **Property 1：If an itemset S is large, then any proper subset of S must be large.** 如果项集 S 是大项集，那么 S 的任何真子集也一定是大项集。

**回答提问**：$\text{sup}(\{B\})=4\ge 3$，$\text{sup}(\{C\})=3\ge 3$，都是 large，与性质 1 吻合。

**为什么性质 1 成立（证明）**：设 $T\subseteq S$。任何包含 $S$ 的交易，一定包含 $S$ 的所有项，也就一定包含 $T$ 的所有项。所以"包含 $S$ 的交易"都在"包含 $T$ 的交易"之中：

$$
\{t\mid S\subseteq t\}\subseteq\{t\mid T\subseteq t\}\quad\Rightarrow\quad\text{sup}(T)\ge\text{sup}(S)
$$

若 $S$ 是大项集，$\text{sup}(S)\ge\text{minsup}$，则 $\text{sup}(T)\ge\text{sup}(S)\ge\text{minsup}$，$T$ 也是大项集。

**用数据看**：包含 {B, C} 的交易是 {t3, t4, t5}，包含 {B} 的交易是 {t2, t3, t4, t5}，后者确实包含前者。项集越小，条件越宽松，包含它的交易只会更多。

!!! info "直观理解"
    "B 和 C 一起被买了 3 次"，那么"B 被买"至少也发生了这 3 次（可能还更多）。**项集越大，支持度只会越小或不变**。这个性质叫**反单调性 (anti-monotonicity)**，也叫**向下封闭 (downward closure)** 或 **Apriori property**。

### Slide 24 · 性质 2：非大项集的（真）超集一定不是大项集 { #s24 }

![L02 Slide 24](../assets/slides/L02/s024.jpg){ .slide loading=lazy }

**这一页在说什么**：

- Support of {B, C, E} = 2，所以 {B, C, E} **is NOT large**（2 < 3）。
- 提问：Is {A, B, C, E} large? Is {B, C, D, E} large?
- 给出 **Property 2：If an itemset S is NOT large, then any proper superset of S must NOT be large.** 如果 S 不是大项集，那么 S 的任何真超集也一定不是大项集。

**回答提问（并用数据验证）**：

| 项集 | 包含它的交易 | 支持度 | large？ |
|---|---|---|---|
| $\{B,C,E\}$ | t4, t5 | 2 | ✗ |
| $\{A,B,C,E\}$ | t4 | 1 | ✗ |
| $\{B,C,D,E\}$ | t4 | 1 | ✗ |

两个超集都不是 large，与性质 2 吻合。**关键是：用性质 2 根本不用数**，一看它们是 {B, C, E} 的超集就知道不可能 large。

!!! note "前置知识：逆否命题 (contrapositive)"
    命题"若 P 则 Q"与它的**逆否命题**"若非 Q 则非 P"**同真同假**。例："如果下雨，地面就湿"⇔"如果地面不湿，就没下雨"。注意，"若 Q 则 P"（逆命题）与"若非 P 则非 Q"（否命题）**不一定**成立。

**性质 2 就是性质 1 的逆否命题**：设 $U$ 是 $S$ 的真超集，则 $S$ 是 $U$ 的真子集。性质 1 说"若 $U$ 是大项集，则 $S$ 是大项集"，其逆否命题是"若 $S$ 不是大项集，则 $U$ 不是大项集"，这正是性质 2。也可以直接从不等式看：$S\subseteq U\Rightarrow\text{sup}(U)\le\text{sup}(S)\lt\text{minsup}$。

**剪枝威力**：{B, C, E} 有 $2^{5-3}-1=3$ 个真超集：{A, B, C, E}、{B, C, D, E}、{A, B, C, D, E}，一次全部排除。在大数据集上，一个小项集不 large，就能一口气排除成千上万个超集。

### Slide 25 · 两条性质汇总 { #s25 }

![L02 Slide 25](../assets/slides/L02/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：把两条性质并排放在一起，这是整个 Apriori 算法的理论基础：

- **Property 1**：If an itemset S is large, then any proper subset of S must be large.
- **Property 2**：If an itemset S is NOT large, then any proper superset of S must NOT be large.

**两条性质在算法里各管什么**（预告）：

| 性质 | 在哪里用 | 作用 |
|---|---|---|
| Property 1 | Join Step 的正确性；两步法中 Step 2 不需要重新扫库 | 保证"只用 $L_{k-1}$ 拼出候选"**不会漏掉**任何大 k-项集 |
| Property 2 | Prune Step | 候选只要有一个 (k−1)-子集不在 $L_{k-1}$ 中，就**直接删除**，不用数 |

!!! warning "易错点：两条性质都不能反过来用"
    - ✗"子集都是 large，所以超集也 large"：反例，{A}、{B} 都是 large（支持度 3 和 4），但 {A, B} 的支持度只有 2；同理 {C}、{E} 都是 large（均为 3），{C, E} 却只有 2。**子集全大 ≠ 超集大**，这正是为什么剪枝之后**仍然要计数**。
    - ✗"超集不 large，所以子集也不 large"：反例，{B, C, E} 不 large，但它的子集 {B, C} 是 large。

!!! tip "考点"
    - 证明题："Prove that if an itemset is large, all its subsets are large." 答：*For any T ⊆ S, every transaction containing S also contains T, so sup(T) ≥ sup(S) ≥ minsup.*
    - 判断题：Property 2 is the contrapositive of Property 1（True）。

## Apriori 算法 { #sec-1-apriori-algorithm }

### Slide 26 · 大纲：进入算法本身 { #s26 }

![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

大纲页，橙色虚线圈住最后一项 **Algorithm**：用前面两条性质，一步一步构造出 Apriori 算法。

### Slides 27–28 · 第一层：统计单个项，得到 L1 { #s27 }
<span id="s28"></span>

![L02 Slide 28](../assets/slides/L02/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（逐步展示）"
    ![L02 Slide 27](../assets/slides/L02/s027.jpg){ .slide loading=lazy }

**这两页在说什么**：

- **第 27 页**：右边新建一张 **Item / Count** 表。表格里圈出 A 列中 t1、t2、t4 的三个 1，于是 A 的 Count 填上 **3**，其他项还空着。
- **第 28 页**：补全全部计数：**A = 3、B = 4、C = 3、D = 3、E = 3**（都被圈出）。结论："Thus, {A}, {B}, {C}, {D} and {E} are 'large' itemsets of size 1 (or, 'large' 1-itemsets). We set $L_1$ = {{A}, {B}, {C}, {D}, {E}}"。

!!! example "手算：每列求和（扫描一遍数据库）"
    | 项 | t1 | t2 | t3 | t4 | t5 | 计数 | ≥ 3？ |
    |---|---|---|---|---|---|---|---|
    | A | 1 | 1 | 0 | 1 | 0 | 3 | ✓ |
    | B | 0 | 1 | 1 | 1 | 1 | 4 | ✓ |
    | C | 0 | 0 | 1 | 1 | 1 | 3 | ✓ |
    | D | 1 | 1 | 0 | 1 | 0 | 3 | ✓ |
    | E | 0 | 1 | 0 | 1 | 1 | 3 | ✓ |

    五个项全部 ≥ 3，所以 $L_1=\{\{A\},\{B\},\{C\},\{D\},\{E\}\}$。

**记号**：$L_k$ 是**所有大 k-项集组成的集合**，它是"集合的集合"，所以写成 {{A}, {B}, …}，有两层大括号。后面 $C_k$ 表示**候选 k-项集 (candidate k-itemsets)** 的集合。

!!! info "直观理解"
    如果某个项的计数小于阈值（比如假设 D 只有 2），它就不进 $L_1$。由性质 2，所有包含 D 的项集都不可能 large，以后各层都不会再出现 D。第一层就把整片搜索空间剪掉了。

### Slides 29–30 · Apriori 的整体流程：候选生成 → 计数 → 下一层 { #s29 }
<span id="s30"></span>

![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（逐步展示）"
    ![L02 Slide 29](../assets/slides/L02/s029.jpg){ .slide loading=lazy }

**这两页在说什么**：右边出现一张流程图（第 29 页），第 30 页再给流程图里的两种操作加上说明气泡。

- **第 29 页**的流程图，自上而下：
    - $L_1$；
    - 第一个绿色大框 **Large 2-itemset Generation**：$L_1$ 经 **Candidate Generation** 得到 $C_2$，$C_2$ 经 **"Large" Itemset Generation** 得到 $L_2$；
    - 第二个绿色大框 **Large 3-itemset Generation**：$L_2$ 经 **Candidate Generation** 得到 $C_3$，$C_3$ 经 **"Large" Itemset Generation** 得到 $L_3$；
    - 底部的"…"表示继续生成 $L_4,L_5,\ldots$
- **第 30 页**新增两个气泡：
    - "Candidate Generation"（被黄圈圈出）分两步：**1. Join Step，2. Prune Step**（红色虚线圈出）；
    - "'Large' Itemset Generation"（黄圈）就是 **Counting Step**。

**核心思想：逐层 (level-wise)、由小到大**。第 k 层只用第 k−1 层的结果 $L_{k-1}$ 来生成候选 $C_k$，再扫描数据库数出候选的真实支持度，留下合格的作为 $L_k$。"Apriori"这个名字（拉丁语"先验的"）就是指利用上一层得到的**先验知识**来限制这一层的候选。

**完整算法（伪代码，按课件流程整理）**：

```text
L1 = { 所有支持度 >= minsup 的 1-项集 }          // 第 1 次扫描数据库
k = 2
while L(k-1) 非空:
    Ck = Join(L(k-1))                            // Join Step：拼出候选
    Ck = Prune(Ck, L(k-1))                       // Prune Step：用性质 2 删候选（不扫库）
    扫描数据库，统计 Ck 中每个候选的支持度          // Counting Step
    Lk = { c in Ck : count(c) >= minsup }
    k = k + 1
输出 L1 ∪ L2 ∪ ... （所有大项集）
```

**$C_k$ 与 $L_k$ 的区别**：$C_k$ 是"**可能** large"的 k-项集（还没数过），$L_k$ 是"**确认** large"的 k-项集（数过并达标），总有 $L_k\subseteq C_k$。每多一层，就多扫描一次数据库。

**预告本数据的结果**：$L_1$（5 个）→ $C_2$（10 个）→ $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$ → $C_3$ 连接得到 {B, C, E}，被剪枝 → $C_3=\emptyset$ → 停止。详细过程见 [Slide 37](#s37)。

### Slide 31 · 候选生成 = 连接步 + 剪枝步 { #s31 }

![L02 Slide 31](../assets/slides/L02/s031.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 Candidate Generation（候选生成），只有两个要点：**Join Step**、**Prune Step**。接下来四页分别讲它们。

- **Join Step（连接步）**：把 $L_{k-1}$ 中"只差最后一个项"的两个项集拼起来，得到 k-项集候选。依据是性质 1：大 k-项集的 (k−1)-子集必然都在 $L_{k-1}$ 里，所以只从 $L_{k-1}$ 出发拼，不会漏。
- **Prune Step（剪枝步）**：检查每个候选的所有 (k−1)-子集，只要有一个不在 $L_{k-1}$ 中就删掉。依据是性质 2。剪枝**只查 $L_{k-1}$，不访问数据库**，因此很便宜。

### Slide 32 · 连接步的直观想法 { #s32 }

![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

**这一页在说什么**：右上角再次贴出 Property 1、Property 2，下方给出例子：

- Suppose we know that itemset {B, C} and itemset {B, E} are large (i.e., $L_2$)：已知 {B, C}、{B, E} 都在 $L_2$ 中。
- It is possible that itemset {B, C, E} is also large (i.e., $C_3$)：那么 {B, C, E} **有可能**也是 large，于是把它放进候选集 $C_3$。

**为什么这样拼**：{B, C} 和 {B, E} 有相同的第一个项 B，只是最后一项不同（C 和 E），合并后恰好得到 3 个项 {B, C, E}。如果 {B, C, E} 真的是大项集，由性质 1，它的子集 {B, C}、{B, E} 必须都 large。现在这两个条件满足了，所以它"有资格"做候选。

**为什么只说"possible"**：两个子集 large 只是**必要条件**，不是充分条件。实际上 $\text{sup}(\{B,C,E\})=2\lt 3$（[Slide 24](#s24)），它并不 large。候选还要经过剪枝和计数两道关。

### Slide 33 · 连接步的形式化（SQL 写法） { #s33 }

![L02 Slide 33](../assets/slides/L02/s033.jpg){ .slide loading=lazy }

**这一页在说什么**：Join Step 的精确定义。

- **Input**：$L_{k-1}$, a set of all large (k−1)-itemsets；
- **Output**：$C_k$, a set of candidate k-itemsets；
- **Algorithm**（SQL 风格）：

```text
insert into Ck
select p.item1, p.item2, ..., p.item(k-1), q.item(k-1)
from   L(k-1) p, L(k-1) q
where  p.item1 = q.item1,
       p.item2 = q.item2,
       ...
       p.item(k-2) = q.item(k-2),
       p.item(k-1) < q.item(k-1)
```

!!! note "前置知识：字典序与 SQL 自连接"
    - **字典序 (lexicographic order)**：每个项集内部的项按固定顺序（这里按字母 A < B < C < D < E）排好。于是 $p.\text{item}_1$ 是 $p$ 中最小的项，$p.\text{item}_{k-1}$ 是 $p$ 中最大的项。
    - **SQL 自连接 (self-join)**：`from L(k-1) p, L(k-1) q` 把同一张表 $L_{k-1}$ 取两个别名 p 和 q，相当于枚举所有有序对 $(p,q)$，再用 `where` 筛选符合条件的对，`select` 输出拼成的新行。不会 SQL 也没关系，把它读成"对 $L_{k-1}$ 中的每一对 $(p,q)$，若……则输出……"即可。

**逐句翻译**：取 $L_{k-1}$ 中两个项集 $p$、$q$。如果它们**前 k−2 个项完全相同**，并且 **$p$ 的最后一项 < $q$ 的最后一项**，就输出新的 k-项集：$p$ 的全部 k−1 个项，再加上 $q$ 的最后一项。新项集仍是按字典序排好的。

**每个条件的作用**：

- **前 k−2 项相同**：保证 $p\cup q$ 恰好有 k 个项（共享 k−2 个，各自多 1 个）。
- **$p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$**（严格小于）：同一对只拼一次（排除 $(q,p)$ 重复输出），并排除 $p$ 和自己拼接。

!!! example "手算：本数据上的 Join"
    **k = 2（$L_1$ 自连接）**：k−2 = 0，没有"前缀相等"的条件，只剩 $p.\text{item}_1\lt q.\text{item}_1$。所以 $L_1$ 中任意两个不同的项都拼一次，得到 $\binom{5}{2}=10$ 个候选：

    $C_2$ = {AB, AC, AD, AE, BC, BD, BE, CD, CE, DE}

    **k = 3（$L_2$ 自连接）**：$L_2=\{AD, BC, BE\}$（计数过程见 [Slide 37](#s37)），按第一个项分组：

    | 第一项 | $L_2$ 中的成员 | 可拼的对（要求最后一项 p 小于 q） | 结果 |
    |---|---|---|---|
    | A | AD | 只有一个成员，无法配对 | 无 |
    | B | BC, BE | (BC, BE)：C < E ✓；(BE, BC)：E < C ✗ | BCE |

    所以 Join 之后 $C_3=\{BCE\}$。

!!! example "补充例子：k = 4（经典教材例子，用来看 Join 与 Prune 的配合）"
    设 $L_3=\{ABC, ABD, ACD, ACE, BCD\}$。

    - **Join**：前缀 AB 的组：ABC + ABD 得 **ABCD**；前缀 AC 的组：ACD + ACE 得 **ACDE**；其他前缀（BC）只有一个成员。Join 结果为 {ABCD, ACDE}。
    - **Prune**：ABCD 的 3-子集 ABC、ABD、ACD、BCD 都在 $L_3$ 中，保留；ACDE 的 3-子集中 ADE（以及 CDE）不在 $L_3$ 中，删除。
    - 最终 $C_4=\{ABCD\}$。

**为什么 Join 不会漏掉任何大 k-项集（正确性 / 完备性证明）**：设 $c=\{i_1\lt i_2\lt\cdots\lt i_k\}$ 是大 k-项集。由性质 1，它的两个 (k−1)-子集

$$
p=\{i_1,\ldots,i_{k-2},i_{k-1}\},\qquad q=\{i_1,\ldots,i_{k-2},i_k\}
$$

都是大项集，所以都在 $L_{k-1}$ 中。它们前 k−2 项相同，且 $i_{k-1}\lt i_k$，满足 where 条件，Join 一定会输出 $c$。

!!! warning "易错点"
    - **不是**"任意两个并起来有 k 个项的 (k−1)-项集都拼"。例如 BC 和 CE 的并也是 BCE，但它们第一个项不同（B ≠ C），按规则**不拼**。BCE 已经由 BC + BE 生成了，若随便拼会产生大量重复。
    - 反过来，若 $L_2$ 只有 {BC, CE}、没有 BE，则 BCE 根本不会被生成。这是对的：BE 不 large，BCE 就不可能 large。
    - 题目若要求"写出 Join 后的 $C_k$"，要写**剪枝前**的结果；"写出 $C_k$"通常指剪枝后的最终候选，答题时最好两者都写清楚。


!!! quote "2026 课上老师补充（12 Sept）：什么是 prefix（前缀）"
    老师给本页的 where 条件起了个好记的名字：**prefix（前缀）**。

    - e.g. 1：{A, B} 的 prefix 是 A（老师在 A 下画线）；
    - e.g. 2：{A, B, C} 的 prefix 是 {A, B}（在 A, B 下画线）。

    也就是说，项按字母序排好后，**(k−1)-项集的前缀 = 前 k−2 个项**（去掉最后一个项剩下的部分）。本页 SQL 条件 $p.\text{item}_1=q.\text{item}_1,\dots,p.\text{item}_{k-2}=q.\text{item}_{k-2}$ 就是说 **p、q 的前缀相同**。老师的口头版 Join 规则：

    > (My) Approach: if these two itemsets have the same prefix, we will generate the candidate.

    这个"按前缀连接"和"只要有公共项就连接"有什么区别，见 [Slide 35](#s35) 之后的练习 [EX26-12Sept-2](#EX26-12Sept-2)。

### Slide 34 · 剪枝步的直观想法 { #s34 }

![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

**这一页在说什么**：沿用上一个例子，{B, C}、{B, E} large，所以 {B, C, E} 进入 $C_3$。新增气泡：**Suppose we know that {C, E} is not large. We can prune {B, C, E} in $C_3$.** 如果已知 {C, E} 不是大项集，就可以把 {B, C, E} 从 $C_3$ 中剪掉。

**为什么可以剪**：{B, C, E} 是 {C, E} 的超集。由性质 2，{C, E} 不 large，那么 {B, C, E} 一定不 large，**不用数**就能删除。

**本数据上 {C, E} 确实不 large**：包含 C、E 的交易只有 t4、t5，$\text{sup}(\{C,E\})=2\lt 3$，所以 CE 不在 $L_2$ 中。这与 [Slide 24](#s24) 中 $\text{sup}(\{B,C,E\})=2$ 的结论一致：剪枝没有误删。

**剪枝的价值**：每剪掉一个候选，Counting Step 就少数一个项集。如果某一层的候选被剪光了，连这一层的数据库扫描都省了（本例正是如此，见 [Slide 37](#s37)）。

### Slide 35 · 剪枝步的伪代码 { #s35 }

![L02 Slide 35](../assets/slides/L02/s035.jpg){ .slide loading=lazy }

**这一页在说什么**：

```text
forall itemsets c ∈ Ck (from Join Step) do
    for all (k-1)-subsets s of c do
        if (s not in L(k-1)) then
            delete c from Ck
```

逐句翻译：对 Join 产生的每个候选 $c$，枚举它的所有 (k−1)-子集 $s$。只要有一个 $s$ 不在 $L_{k-1}$ 中，就把 $c$ 从 $C_k$ 删掉。

!!! example "手算：对 BCE 执行 Prune（k = 3）"
    BCE 的 2-子集共 $\binom{3}{2}=3$ 个：

    | 子集 s | 在 $L_2=\{AD,BC,BE\}$ 中？ |
    |---|---|
    | BC | ✓ |
    | BE | ✓ |
    | CE | ✗，删除 BCE |

    剪枝后 $C_3=\emptyset$。

**几个值得注意的细节**：

- 一个 k-项集有 $\binom{k}{k-1}=k$ 个 (k−1)-子集。其中两个（拼出它的 $p$ 和 $q$）在 Join 时已确认属于 $L_{k-1}$，实际只需检查其余 k−2 个（补充：这是常见的实现优化，结果相同）。
- **k = 2 时 Prune 不会删除任何候选**：$C_2$ 的 1-子集就是拼接它的两个单项，必然都在 $L_1$ 中。
- 剪枝**只查表 $L_{k-1}$**（可存在内存的哈希表里），不扫描数据库。

!!! tip "考点"
    英文答法：Prune step: for each candidate c in $C_k$, if any (k−1)-subset of c is not in $L_{k-1}$, remove c from $C_k$. This is correct because of Property 2 (anti-monotonicity): if a subset of c is not large, c cannot be large.


!!! quote "2026 课上老师补充（12 Sept）：Prune Step 的一般写法"
    老师在 Ex 1 中检查 3-项集时写下：

    - ① to enumerate all possible (2)-itemsets
    - ② if one of these (2)-itemsets is NOT large, remove this (3)-itemset

    接着他用彩笔把圈里的数字推广：在 "(2)" 上方写 "3 / 4 (3)−1"，在 "(3)" 上方写 "4 (3)"。意思是：

    - 检查一个 **k-项集**候选时，枚举它所有的 **(k−1)-子集**（3-项集看 2-子集，4-项集看 3-子集……）；
    - **只要有一个** (k−1)-子集不在 $L_{k-1}$ 里，就删掉这个候选。依据是 Property 2：非大项集的超集一定不是大项集。

    这与本页伪代码 "for all (k−1)-subsets s of c do if (s not in $L_{k-1}$) then delete c from $C_k$" 完全对应。一个 k-项集恰好有 k 个 (k−1)-子集（每次去掉一个项）。

!!! quote "2026 课上老师补充（12 Sept）：假想例子——连接与剪枝到 C4"
    老师举了一个假想的 $L_3$（与 Ex 1 的数据无关）：

    $$
    L_3=\{\{A,B,C\},\{A,B,E\}\}
    $$

    两者的前缀都是 "A, B"（红线标出）。

    - **Join Step**：前缀相同、最后一项 C < E，生成 $C_4=\{\{A,B,C,E\}\}$。
    - **Prune Step**：枚举 {A, B, C, E} 的全部 4 个 3-子集：

    | | 3-子集 | 在 $L_3$ 中？ |
    |---|---|---|
    | ① | {A, B, C} | ✓ |
    | ② | {A, B, E} | ✓ |
    | ③ | {A, C, E} | ✗ |
    | ④ | {B, C, E} | ✗ |

    有不在 $L_3$ 中的子集，所以删除，$C_4=\{\ \}$（板书把 {A, B, C, E} 划掉）。

    **要点**：Join 只保证"拿来连接的两个子集"（这里是 ①、②）是大的。其余子集（③、④）是否大，必须靠 Prune 逐个检查。这就是 Join 之后还要 Prune 的原因。

### ✍️ 练习 · 2026 课堂练习（12 Sept）· 连接步：按前缀连接 vs 按公共项连接 { #EX26-12Sept-2 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 31](#s31)、[Slide 32](#s32)、[Slide 33](#s33)、[Slide 34](#s34)、[Slide 35](#s35)

!!! question "题目（原文，由板书 p.5、p.9、p.10 整理）"
    （课堂讨论题：有同学提出另一种连接方法。下面是板书上的两种方法、例子和两个结论。）

    - **My Approach**: if these two itemsets have the same prefix, we will generate the candidate.
    - **Your Approach** (for 2-itemsets): if these two itemsets have a common item, we will generate the candidate.

    Example: $L_2=\{\{A,E\},\{C,E\}\}$. Compute $C_3$ (after the Join Step) and $C_3'$ (after the Prune Step) under both approaches, and show that

    - Claim 1: $C_3^{(my)}\subseteq C_3^{(your)}$
    - Claim 2: $C_3'^{(my)}=C_3'^{(your)}$

??? success "分步解析与答案"
    **官方板书（p.10）**

    $L_2=\{\{A,E\},\{C,E\}\}$（两个项集的前缀分别是 A 和 C，红线标出）

    | | Join Step 后 | Prune Step 后 |
    |---|---|---|
    | My Approach（同前缀才连） | $C_3^{(my)}=\{\ \}$ | $C_3'^{(my)}=\{\ \}$ |
    | Your Approach（有公共项就连） | $C_3^{(your)}=\{\{A,C,E\}\}$ | $C_3'^{(your)}=\{\ \}$ |

    Your Approach 的剪枝检查：{A, C, E} → ① {A, C} ✗　② {A, E} ✓　③ {C, E} ✓，有一个子集不在 $L_2$ 中，删除。

    板书写出 Claim 1 和 Claim 2，没有写证明。

    **Step 1：按两种方法做 Join。**

    - My Approach：{A, E} 的前缀是 A，{C, E} 的前缀是 C，前缀不同，不连接，$C_3^{(my)}$ 为空。
    - Your Approach：{A, E} 与 {C, E} 有公共项 E，连接得 {A, C, E}。

    **Step 2：Prune。** {A, C, E} 的 2-子集 {A, C} 不在 $L_2$ 中。由 Property 2，{A, C} 不大，{A, C, E} 也不可能大，删除。两种方法剪枝后都为空，Claim 2 在这个例子上成立。

    **板书右侧的绿色批注**：老师又把 {A, C, E} 圈起来，三个子集 ① {A, C} ② {A, E} ③ {C, E} 全部打勾，并在 $C_3'^{(your)}$ 旁写了 $\{\{A,C,E\}\}$。这应该是另一种情形：假如 $L_2$ 里**也有** {A, C}，候选就能通过剪枝。此时 {A, C} 与 {A, E} 前缀同为 A（板书在两个 A 下画红线），My Approach 也会生成 {A, C, E}，两种方法剪枝后都是 {{A, C, E}}，仍然相等。（这是对绿色批注的解读。）

    **Step 3：为什么两个 Claim 总成立（本站补充的证明思路，结论以老师板书为准）。** 下面按老师在 [EX26-11Sept-2](#EX26-11Sept-2) 中示范的"双向包含"格式写。

    *Claim 1：$C_3^{(my)}\subseteq C_3^{(your)}$。* 若 p、q 前缀相同（对 2-项集就是第一个项相同），它们就**有公共项**，Your Approach 也会连接它们，得到同一个候选。所以 My Approach 生成的每个候选，Your Approach 也会生成。反之不然：本例的 {A, C, E} 只有 Your Approach 生成。

    *Claim 2：$C_3'^{(my)}=C_3'^{(your)}$。*

    - ($\subseteq$) 由 Claim 1，My 的候选都是 Your 的候选，而两种方法的剪枝标准完全相同（子集是否都在 $L_2$ 中）。所以 My 中留下来的候选，在 Your 中也会留下来。
    - ($\supseteq$) 设 $c=\{c_1\lt c_2\lt c_3\}$ 在 Your 的剪枝后留了下来，那么它的所有 2-子集都在 $L_2$ 中，特别地 $\{c_1,c_2\}$ 与 $\{c_1,c_3\}$ 都在 $L_2$ 中。这两个项集前缀都是 $c_1$，且 $c_2\lt c_3$，满足 [Slide 33](#s33) 的连接条件，My Approach 一定会生成 $c$。它的子集全在 $L_2$ 中，也能通过剪枝，所以 $c\in C_3'^{(my)}$。

    **结论**：按前缀连接产生的候选**更少**（省去了注定被剪掉的候选，少做无用功），但剪枝之后**一个都不少**。这就是课件采用前缀连接的原因。

    **考场标准答法（English）**：*Under my approach (same prefix), {A, E} and {C, E} have different prefixes (A and C), so $C_3=\varnothing$ and $C_3'=\varnothing$. Under your approach (a common item), {A, E} and {C, E} share E, so $C_3=\{\{A,C,E\}\}$; in the prune step its subset {A, C} is not in $L_2$, so it is removed and $C_3'=\varnothing$. In general, two itemsets with the same prefix always share a common item, so $C_3^{(my)}\subseteq C_3^{(your)}$. After pruning, any surviving candidate {c1, c2, c3} has {c1, c2} and {c1, c3} in $L_2$, which share the prefix c1 and are joined by my approach; hence $C_3'^{(my)}=C_3'^{(your)}$. The prefix join generates fewer candidates but loses nothing after pruning.*

!!! warning "易错点"
    - "前缀"指按字母序排好后的**前 k−2 个项**，不是任意公共项。{A, E} 和 {C, E} 有公共项 E，但前缀不同，按课件规则**不连接**。
    - 别把"Join 之后的 $C_3$"和"Prune 之后的 $C_3'$"混在一起写，题目分开问就分开答。

### Slide 36 · 回到流程图：轮到计数步 { #s36 }

![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

**这一页在说什么**：与 [Slide 30](#s30) 是同一张流程图，但这次红色虚线圈住的是 **Counting Step**（"Large" Itemset Generation），表示 Candidate Generation（Join + Prune）已经讲完，下一页讲如何从 $C_k$ 得到 $L_k$。

### Slide 37 · 计数步 (Counting Step) { #s37 }

![L02 Slide 37](../assets/slides/L02/s037.jpg){ .slide loading=lazy }

**这一页在说什么**：

- After the candidate generation (i.e., Join Step and Prune Step), we are given a set of **candidate** itemsets：候选生成之后，我们手里只有一批"候选"。
- We need to **verify** whether these candidate itemsets are large or not：必须验证它们是否真的 large（剪枝只排除了"肯定不 large"的，剩下的未必 large）。
- We have to scan the database to obtain the count of each itemset in the candidate set：要扫描数据库，得到每个候选的计数。
- **Algorithm**：
    - For each itemset c in $C_k$：obtain the count of c (from the database)；If the count of c is smaller than a given threshold, remove it from $C_k$；
    - The remaining itemsets in $C_k$ correspond to $L_k$：剩下的就是 $L_k$。

**实现上怎么"一次扫描数完所有候选"**（补充）：不是每个候选扫一遍数据库，而是**扫一遍数据库**，对每笔交易 $t$，把 $C_k$ 中所有被 $t$ 包含的候选计数各加 1。原论文用哈希树 (hash tree) 加速"找出 $t$ 包含哪些候选"，本课不要求。

!!! example "手算：Counting Step 求 L2（一次扫描，逐笔交易累加）"
    $C_2$ 共 10 个候选。逐笔看每笔交易包含哪些 2-项集：

    | 交易 | 包含的 2-项集 | 个数 |
    |---|---|---|
    | t1：A, D | AD | 1 |
    | t2：A, B, D, E | AB, AD, AE, BD, BE, DE | $\binom{4}{2}=6$ |
    | t3：B, C | BC | 1 |
    | t4：A, B, C, D, E | 全部 10 个 | $\binom{5}{2}=10$ |
    | t5：B, C, E | BC, BE, CE | 3 |

    累加后得到每个候选的计数（阈值 3）：

    | 候选 | 包含它的交易 | 计数 | 保留？ |
    |---|---|---|---|
    | AB | t2, t4 | 2 | ✗ |
    | AC | t4 | 1 | ✗ |
    | AD | t1, t2, t4 | 3 | ✓ |
    | AE | t2, t4 | 2 | ✗ |
    | BC | t3, t4, t5 | 3 | ✓ |
    | BD | t2, t4 | 2 | ✗ |
    | BE | t2, t4, t5 | 3 | ✓ |
    | CD | t4 | 1 | ✗ |
    | CE | t4, t5 | 2 | ✗ |
    | DE | t2, t4 | 2 | ✗ |

    校验：计数总和 2+1+3+2+3+2+3+1+2+2 = 21，等于上表"个数"列之和 1+6+1+10+3 = 21 ✓。

    所以 $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$。

!!! example "把 Apriori 在本讲数据上完整跑一遍（minsup = 3，minconf = 50%）"
    为书写简便，下面把 {A, D} 简写成 AD，$L_1$ 也直接列出单项（严格写法见 [Slides 27–28](#s27) 的双层大括号）。

    **第 1 层**：扫描 1，计数 A 3、B 4、C 3、D 3、E 3，得 $L_1=\{A,B,C,D,E\}$（[Slides 27–28](#s27)）。

    **第 2 层**：
    
    - Join 得 $C_2$ = 全部 10 个 2-项集；Prune 不删任何候选；
    - 扫描 2，计数见上表，得 $L_2=\{AD,BC,BE\}$。

    **第 3 层**：
    
    - Join：只有 BC + BE 可拼，得 BCE；
    - Prune：子集 CE ∉ $L_2$，删除，得 $C_3=\emptyset$；
    - 候选为空，**不需要第 3 次扫描**，算法结束。
    
    （若没有剪枝，就要为 BCE 单独再扫一遍库，结果它的支持度只有 2，白扫。）

    **Step 1 结果：全部大项集共 5 + 3 = 8 个**：{A}, {B}, {C}, {D}, {E}, {A, D}, {B, C}, {B, E}。

    **Step 2：生成规则**（只有大小 ≥ 2 的大项集能产生规则，每个 2-项集产生 $2^2-2=2$ 条）：

    | 大项集 | 规则 | 置信度计算 | ≥ 50%？ |
    |---|---|---|---|
    | $\{A,D\}$（sup 3） | $A\Rightarrow D$ | $3/\text{sup}(A)=3/3=100\%$ | ✓ |
    | | $D\Rightarrow A$ | $3/\text{sup}(D)=3/3=100\%$ | ✓ |
    | $\{B,C\}$（sup 3） | $B\Rightarrow C$ | $3/\text{sup}(B)=3/4=75\%$ | ✓ |
    | | $C\Rightarrow B$ | $3/\text{sup}(C)=3/3=100\%$ | ✓ |
    | $\{B,E\}$（sup 3） | $B\Rightarrow E$ | $3/\text{sup}(B)=3/4=75\%$ | ✓ |
    | | $E\Rightarrow B$ | $3/\text{sup}(E)=3/3=100\%$ | ✓ |

    6 条规则全部 interesting（支持度都是 3）。其中 B ⇒ C（75%）就是 [Slide 14](#s14) 列出的那条。注意所有分母都直接查 $L_1$ 的计数，**没有再扫数据库**。

!!! question "自测：把 minsup 改成 2，重新跑 Apriori"
    数据不变，minimum support = 2。写出每一层 Join 后、Prune 后的候选，以及每层的 $L_k$。

??? success "分步解析与答案"
    **第 1 层**：所有项计数 ≥ 2，$L_1=\{A,B,C,D,E\}$。

    **第 2 层**：$C_2$ = 10 个 2-项集（计数同上表）。去掉 AC (1)、CD (1)，得 $L_2=\{AB,AD,AE,BC,BD,BE,CE,DE\}$（8 个）。

    **第 3 层**：

    - Join：A 组 {AB, AD, AE} 得 ABD、ABE、ADE；B 组 {BC, BD, BE} 得 BCD、BCE、BDE；C 组、D 组都只有一个成员。Join 结果 = {ABD, ABE, ADE, BCD, BCE, BDE}。
    - Prune：BCD 的子集 CD ∉ $L_2$，删除；其余候选的子集都在 $L_2$ 中。$C_3=\{ABD,ABE,ADE,BCE,BDE\}$。
    - Count：ABD 2（t2, t4）、ABE 2（t2, t4）、ADE 2（t2, t4）、BCE 2（t4, t5）、BDE 2（t2, t4），全部保留，$L_3=C_3$（5 个）。

    **第 4 层**：

    - Join：前缀 AB 的 ABD + ABE 得 ABDE；其他前缀（AD、BC、BD）各只有一个成员。
    - Prune：ABDE 的 3-子集 ABD、ABE、ADE、BDE 都在 $L_3$ 中，保留。
    - Count：ABDE 出现在 t2、t4，计数 2，$L_4=\{ABDE\}$。

    **第 5 层**：$L_4$ 只有一个成员，Join 为空，结束。共 5 + 8 + 5 + 1 = 19 个大项集。

!!! tip "考点"
    - 手算题的标准作答格式：每层依次写 **Join 结果 → Prune 删了谁、因为哪个子集不在 $L_{k-1}$ → 每个候选的计数 → $L_k$**，直到候选为空。
    - 英文要点：Counting step: scan the database once to count the support of every candidate in $C_k$; candidates whose count is below the threshold are removed; the remaining candidates form $L_k$. Apriori needs one database scan per level.
    - Apriori 的两大缺点（L03 开篇总结，见 [L03 Slide 3](L03-fp-tree.md#s3)）：候选集可能非常大；需要反复扫描数据库。FP-growth 就是为解决这两点而提出的。


### ✍️ 练习 · 2026 课堂练习（12 Sept）· In-class Exercise 1 Q1：Apriori 求 L1, C2, L2, C3, L3, C4 { #EX26-12Sept-1 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slides 27–28](#s27)、[Slides 29–30](#s29)、[Slide 33](#s33)、[Slide 35](#s35)、[Slide 37](#s37)、[Slide 23](#s23)、[Slide 24](#s24)

历年同题：历年课堂练习 EX01 Q1（2019，题目逐字相同，参考解答结论相同）。

!!! question "题目（原文）"
    **Q1 Apriori Algorithm**

    Given the following transactions, and the support threshold = 2.

    | A | B | C | D | E |
    |---|---|---|---|---|
    | 1 | 0 | 0 | 1 | 0 |
    | 1 | 0 | 0 | 1 | 1 |
    | 0 | 0 | 1 | 0 | 0 |
    | 1 | 0 | 1 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 1 |

    Follow the steps of the Apriori Algorithm and deduce L<sub>1</sub>, C<sub>2</sub>, L<sub>2</sub>, C<sub>3</sub>, L<sub>3</sub>, C<sub>4</sub>, … until all the large itemsets are discovered.

??? success "分步解析与答案"
    **先把 0/1 表翻译成交易**（表中没有 TID 列，按行编号）：t1 = {A, D}，t2 = {A, D, E}，t3 = {C}，t4 = {A, C, D, E}，t5 = {A, C, E}。阈值 = 2，support ≥ 2 即为 large。

    **Step 1：数单个项，得到 $L_1$**（[Slides 27–28](#s27)）

    | item | 出现在 | count | large? |
    |---|---|---|---|
    | A | t1, t2, t4, t5 | 4 | ✓ |
    | B | 无 | 0 | ✗ |
    | C | t3, t4, t5 | 3 | ✓ |
    | D | t1, t2, t4 | 3 | ✓ |
    | E | t2, t4, t5 | 3 | ✓ |

    $L_1=\{\{A\},\{C\},\{D\},\{E\}\}$

    **Step 2：Large 2-itemset Generation**

    - *Join/Prune Step*：k = 2 时前缀为空，$L_1$ 中任意两项都连接，得到 $\binom{4}{2}=6$ 个候选。它们的 1-子集都在 $L_1$ 中，剪枝不删任何候选：

    $$
    C_2=\{\{A,C\},\{A,D\},\{A,E\},\{C,D\},\{C,E\},\{D,E\}\}
    $$

    - *Counting Step*（扫描数据库，[Slide 37](#s37)）。老师用绿色上标写出计数：

    | 候选 | 出现在 | count | large? |
    |---|---|---|---|
    | {A, C} | t4, t5 | 2 | ✓ |
    | {A, D} | t1, t2, t4 | 3 | ✓ |
    | {A, E} | t2, t4, t5 | 3 | ✓ |
    | {C, D} | t4 | 1 | ✗ |
    | {C, E} | t4, t5 | 2 | ✓ |
    | {D, E} | t2, t4 | 2 | ✓ |

    $$
    L_2=\{\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\}\}
    $$

    （老师在每个项集的第一个项 A, A, A, C, D 下画红线，提醒下一步按**前缀**分组。）

    **Step 3：Large 3-itemset Generation**

    - *Join Step*（[Slide 33](#s33)，前缀 = 前 1 个项）：
        - 前缀 A：{A,C}、{A,D}、{A,E} 两两连接，得 {A,C,D}、{A,C,E}、{A,D,E}；
        - 前缀 C：只有 {C,E}，没有配对；
        - 前缀 D：只有 {D,E}，没有配对。

    $$
    C_3=\{\{A,C,D\},\{A,C,E\},\{A,D,E\}\}
    $$

    - *Prune Step*（[Slide 35](#s35)，老师 p.6 的逐个检查）：

    | 候选 | ① | ② | ③ | 结果 |
    |---|---|---|---|---|
    | {A, C, D} | {A, C} ✓ | {A, D} ✓ | {C, D} ✗ | **删除** |
    | {A, C, E} | {A, C} ✓ | {A, E} ✓ | {C, E} ✓ | 保留 |
    | {A, D, E} | {A, D} ✓ | {A, E} ✓ | {D, E} ✓ | 保留 |

    $$
    C_3=\{\{A,C,E\},\{A,D,E\}\}
    $$

    - *Counting Step*：{A, C, E} 出现在 t4、t5，count = 2 ✓；{A, D, E} 出现在 t2、t4，count = 2 ✓。

    $$
    L_3=\{\{A,C,E\},\{A,D,E\}\}
    $$

    **Step 4：Large 4-itemset Generation**

    - *Join Step*：{A, C, E} 的前缀是 "A, C"，{A, D, E} 的前缀是 "A, D"，前缀不同，不连接，$C_4=\{\ \}$。候选为空，算法结束。

    **最终答案（官方）**：

    $$
    \begin{aligned}
    \text{Large itemsets}&=L_1\cup L_2\cup L_3\\
    &=\{\{A\},\{C\},\{D\},\{E\},\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\},\{A,C,E\},\{A,D,E\}\}
    \end{aligned}
    $$

    共 11 个大项集。

    **与 2019 版参考解答对照**：2019 版没写计数。它在 Join 步写出 {C, D, E} 后又打叉划掉：{C, E} 与 {D, E} 前缀不同，按课件规则根本不会生成 {C, D, E}。2026 版直接不写它，并补上了计数和剪枝的逐个检查。两版结论相同。

    **考场标准答法（English）**：*$L_1$ = {{A},{C},{D},{E}} (B has count 0). $C_2$ = {AC, AD, AE, CD, CE, DE} with counts 2, 3, 3, 1, 2, 2, so $L_2$ = {AC, AD, AE, CE, DE}. Join step: $C_3$ = {ACD, ACE, ADE}. Prune step: ACD is removed because its subset CD is not in $L_2$, so $C_3$ = {ACE, ADE}. Counting: both have count 2, so $L_3$ = {ACE, ADE}. Join step: ACE and ADE do not share the same first two items, so $C_4=\varnothing$ and the algorithm stops. All large itemsets are $L_1\cup L_2\cup L_3$.*

!!! warning "易错点"
    - Join 只连接**前缀相同**的项集。不要把 {C, E} 和 {D, E} 连成 {C, D, E}。
    - 剪枝的理由要写出来："{A, C, D} is pruned because its subset {C, D} is not large." 只写结果不写理由容易丢分。
    - 题目要求"until all the large itemsets are discovered"，最后要写出 $C_4=\varnothing$ 并给出全部大项集的并集。
    - 支持度为 0 的 B 在第一步就被淘汰，后面不要再出现含 B 的候选。

### ✍️ 练习 · 2026 HW1 Q1 · 改造 Apriori 挖掘序列模式 (k-sequences) 与 important ratio { #HW26-1-Q1 }

<span class="src src-hw26">2026 HW1 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 23](#s23)、[Slide 24](#s24)、[Slide 25](#s25)、[Slides 29–30](#s29)、[Slide 33](#s33)、[Slide 35](#s35)、[Slide 37](#s37)

历年同题：历年作业 HW1 Q1 (A01)。(a)(b) 两问与今年逐字相同，官方解答也相同；历年版多一问 (c)（按出现次数定义的支持度），附在本题末尾。

!!! question "题目（原文）"
    **Q1 [20 Marks]**

    (a) In general, we have a number of customers. For illustration, we are given two customers, namely X and Y. The following shows 5 transactions for these two customers. Each transaction contains three kinds of information: (1) customer ID (e.g., X and Y), (2) the time that this transaction occurred, and (3) all the items involved in this transaction.

    ```text
    Customer X, time 1, items A, B, C
    Customer Y, time 2, items A, F
    Customer X, time 3, items D, E
    Customer X, time 4, item G
    Customer Y, time 5, items D, E, G
    ```

    For example, the first transaction corresponds to that customer X bought item A, item B and item C at time 1, while the last transaction corresponds to that customer Y bought item D, item E and item G at time 5.

    A sequence is defined to be a series of itemsets in form of $\langle S_1,S_2,S_3,\ldots,S_m\rangle$ where $S_i$ is an itemset for $i=1,2,\ldots,m$. The above transactions can be transformed into two sequences as follows.

    X: $\langle\{A,B,C\},\{D,E\},\{G\}\rangle$

    Y: $\langle\{A,F\},\{D,E,G\}\rangle$

    After this transformation, each customer is associated with a sequence.

    Given a sequence $S$ in form of $\langle S_1,S_2,S_3,\ldots,S_m\rangle$ and another sequence $S'$ in form of $\langle S_1',S_2',S_3',\ldots,S_n'\rangle$, $S$ is said to be a subsequence of $S'$ if $m\le n$ and there exist $m$ integers, namely $i_1,i_2,\ldots,i_m$, such that (1) $1\le i_1\lt i_2\lt\ldots\lt i_m\le n$, and (2) $S_j\subseteq S'_{i_j}$ for $j=1,2,\ldots,m$. If $S$ is a subsequence of $S'$, then $S'$ is defined to be a super-sequence of $S$.

    The support of a sequence $S$ is defined to be the total number of customers which sequences are super-sequences of $S$.

    Given a positive integer $k$, a sequence in form of $\langle S_1,S_2,S_3,\ldots,S_m\rangle$ is said to be a k-sequence if $\sum_{i=1}^{m}\lvert S_i\rvert=k$.

    Can the Apriori algorithm be adapted to mining all k-sequences with support at least 2 where k = 2, 3, 4, …. ? If yes, please write down the proposed method using the concept of the Apriori algorithm and illustrate your algorithm with the above example. If no, please explain the reason.

    (b) We want to study the same problem setting described in (a). However, each customer is associated to one binary attribute called "Rich" to indicate whether this customer is rich or not. There are only 2 possible values in this attribute, namely "Yes" and "No". In our example, customer X could have "Yes" in attribute "Rich" and customer Y could have "No" in attribute "Rich".

    Given a k-sequence S and a value v in attribute "Rich", the support of a sequence S with respect to value v is defined to be the total number of customers which sequences are super-sequences of S and are associated with value v in attribute "Rich". The important ratio of S is defined to be the support of S with respect to value "Yes" divided by the support of S with respect to value "No".

    Can the Apriori algorithm be adapted to mining all k-sequences with important ratio at least 2 and the support at least 1 where k = 2, 3, 4, ….? If yes, please write down the proposed method using the concept of the Apriori algorithm and illustrate your algorithm with the above example. If no, please explain the reason.

    Note that when we compute the important ratio, if we encounter a division of a non-zero number by zero, we could regard it as a positive infinity value.

??? success "分步解析与答案"
    **先补概念（小白必读）**

    - **序列 (sequence)**：把同一个顾客的所有交易**按时间排好**，每笔交易是一个"元素 (element)"，即一个项集。X 的序列 ⟨{A,B,C}, {D,E}, {G}⟩ 表示"先买 A、B、C，后来买 D、E，再后来买 G"。
    - **子序列 (subsequence)**：S 的每个元素要依次"塞进" S' 的某个元素里，而且塞进去的位置**严格递增**（$i_1\lt i_2\lt\cdots$）。例如 ⟨{A}, {D}⟩ 是 X 的子序列：{A} ⊆ 第 1 个元素，{D} ⊆ 第 2 个元素，位置 1 < 2。
    - **k-序列**：所有元素里项的总个数为 k。⟨{D, E}⟩ 和 ⟨{D}, {E}⟩ 都是 2-序列，但它们**不同**：前者要求 D、E 在**同一次**购物中买，后者要求先买 D、**之后另一次**再买 E。
    - **支持度**：有多少个**顾客**的序列包含它（每个顾客最多算 1 次）。
    - Apriori 能用的前提是**反单调性**：若 S 是 S' 的子序列，则 support(S) ≥ support(S')。因为凡是包含 S' 的顾客也一定包含 S。这与 [Slide 25](#s25) 的 Property 1/2 一模一样，只是把"子集"换成了"子序列"。

    ---

    **(a) 官方答案：Yes. It can be adapted.**

    官方原文：First of all, we obtain the 2-sequence by scanning the database. (NOTE: The 2-sequence contains two kinds of sequences – (1) the sequence contains only one timestamp entry (e.g. ⟨{D, E}⟩) and (2) the sequence contains two or more timestamp entries (e.g. ⟨{D}, {E}⟩).)

    The Apriori-like algorithm is described as follows.

    ```text
    1. k=2
    2. Find all frequent 2-sequences and store them in Lk
    3. repeat
    4.   k=k+1
    5.   Generate candidate k-sequences from Lk-1 (which will be described later) and store them in Ck
    6.   Scan the database and count the support of each candidate in Ck
    7.   Find the k-sequence in Ck with support ≧ minsupport and store them in Lk
    8. until Lk = empty set
    9. return Li for i=2,…k
    ```

    这和课件 [Slides 29–30](#s29) 的流程完全对应：候选生成（Join + Prune）→ 计数 → 得到 $L_k$ → 下一层。

    **Step 1：得到 $L_2$（官方只写"扫描数据库得到"，这里补全计算过程）**

    单个项的支持度：A（X、Y 都有）2，B 1，C 1，D 2，E 2，F 1，G 2。只有 A、D、E、G 可能出现在频繁序列里（反单调性）。在这四个项上检查两种形状的 2-序列：

    | 2-序列 | X = ⟨{A,B,C}, {D,E}, {G}⟩ | Y = ⟨{A,F}, {D,E,G}⟩ | support |
    |---|---|---|---|
    | ⟨{A}, {D}⟩ | ✓（位置 1, 2） | ✓（位置 1, 2） | **2** |
    | ⟨{A}, {E}⟩ | ✓ | ✓ | **2** |
    | ⟨{A}, {G}⟩ | ✓（位置 1, 3） | ✓（位置 1, 2） | **2** |
    | ⟨{D, E}⟩ | ✓（第 2 个元素） | ✓（第 2 个元素） | **2** |
    | ⟨{D}, {G}⟩ | ✓（位置 2, 3） | ✗（D、G 在同一个元素里） | 1 |
    | ⟨{E}, {G}⟩ | ✓ | ✗ | 1 |
    | ⟨{D, G}⟩、⟨{E, G}⟩ | ✗ | ✓ | 1 |
    | ⟨{D}, {E}⟩ 等其他 | ✗ | ✗ | 0 |

    官方结果：

    $$
    L_2=\{\langle\{A\},\{D\}\rangle,\ \langle\{A\},\{E\}\rangle,\ \langle\{A\},\{G\}\rangle,\ \langle\{D,E\}\rangle\}
    $$

    **Step 2：Join（官方给出的连接规则，是课件 [Slide 33](#s33) 的序列版）**

    官方原文：A sequence $s^{(1)}$ is joined with another sequence $s^{(2)}$ only if the subsequence obtained by dropping the first item in $s^{(1)}$ is identical to the subsequence obtained by dropping the last item in $s^{(2)}$. The resulting candidate is the sequence $s^{(1)}$, concatenated with the last item from $s^{(2)}$. The last item from $s^{(2)}$ can either be joined into the same timestamp element as the last item in $s^{(1)}$ or different timestamp elements depending on the following conditions.

    1. If the last two items in $s^{(2)}$ belong the same timestamp element, then the last item in $s^{(2)}$ is part of the last timestamp element in $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C, D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩.)
    2. If the last two items in $s^{(2)}$ belong to different timestamp elements, then the last item in $s^{(2)}$ becomes a separate timestamp element appended to the end of $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C},{D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩.)

    **怎么理解**：和课件"前 k−2 项相同才连接"是同一个想法。两个 (k−1)-序列"错开一位后重叠"，才能拼成一个 k-序列：$s^{(1)}$ 提供开头，$s^{(2)}$ 提供结尾。新加的最后一项是跟在同一个元素里，还是另起一个元素，要看它在 $s^{(2)}$ 中的位置。

    在本例中逐对检查：

    | $s^{(1)}$ | 去掉第一个项 | $s^{(2)}$ | 去掉最后一个项 | 相同？ | 结果 |
    |---|---|---|---|---|---|
    | ⟨{A}, {D}⟩ | ⟨{D}⟩ | ⟨{D, E}⟩ | ⟨{D}⟩ | ✓ | D、E 在 $s^{(2)}$ 中同一元素 → 规则 1 → **⟨{A}, {D, E}⟩** |
    | ⟨{A}, {E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {G}⟩ | ⟨{G}⟩ | 以 G 开头的序列 | — | 无 | — |
    | ⟨{D, E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {x}⟩ | ⟨{x}⟩ | ⟨{A}, {y}⟩ | ⟨{A}⟩ | 仅当 x = A，不存在 | — |

    官方：we obtain one candidate 3-sequence ⟨{A}, {D,E}⟩ (by joining ⟨{A}, {D}⟩ and ⟨{D, E}⟩) after the join step.

    **Step 3：Prune（[Slide 35](#s35) 的序列版）**

    官方原文：A candidate k-sequence is pruned if at least one of its (k-1)-sequence is infrequent. For example, ⟨{A}, {D,E}⟩ is a candidate 3-sequence. We need to check whether ⟨{A}, {E}⟩ is a frequent 2-sequence (NOTE: We do not need to check whether ⟨{A}, {D}⟩ and ⟨{D, E}⟩ are frequent 2-sequence because ⟨{A}, {D,E}⟩ was generated from these two frequent sequences). Since ⟨{A}, {E}⟩ is frequent, ⟨{A}, {D,E}⟩ is also considered as a candidate 3-sequence after the prune step.

    解释：⟨{A}, {D, E}⟩ 每次去掉一个项，得到三个 2-子序列：去 A 得 ⟨{D, E}⟩，去 D 得 ⟨{A}, {E}⟩，去 E 得 ⟨{A}, {D}⟩。其中 ⟨{D, E}⟩ 和 ⟨{A}, {D}⟩ 正是拿来连接的两个序列，必然频繁；只需再查 ⟨{A}, {E}⟩，它在 $L_2$ 中，所以保留。

    **Step 4：Counting（[Slide 37](#s37)）**

    官方：As the support of ⟨{A}, {D,E}⟩ is 2, then it is one of the final results.

    核对：X 中 {A} ⊆ 第 1 个元素，{D, E} ⊆ 第 2 个元素 ✓；Y 中 {A} ⊆ {A, F}，{D, E} ⊆ {D, E, G} ✓，support = 2，所以 $L_3=\{\langle\{A\},\{D,E\}\rangle\}$。

    **Step 5：继续下一层。** $L_3$ 只有一个序列，它去掉第一个项是 ⟨{D, E}⟩，去掉最后一个项是 ⟨{A}, {D}⟩，两者不同，无法连接，$C_4=\varnothing$，循环结束（官方：We repeat the process until $L_k$ is an empty set）。

    **官方最后一句**：In our running example, all sequences with support at least 2 are {⟨{A}, {D,E}⟩}.

    官方算法第 9 行 "return $L_i$ for i = 2, …, k" 返回的是每一层的结果，即 $L_2\cup L_3$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩, ⟨{A},{D,E}⟩}。官方最后一句列出的是新得到的 3-序列。**考场上建议把 $L_2$ 和 $L_3$ 都明确写出来**，最稳妥。

    ---

    **(b) 官方答案：No.** This is because if a k-sequence has its important ratio at least 2, it is not necessarily true that all its sub-sequences have their important ratios at least 2.

    官方反例（新造 4 个顾客）：

    ```text
    Customer W, Rich = Yes, time 1, items A, B, C
    Customer X, Rich = Yes, time 2, items A, B, C
    Customer Y, Rich = No,  time 3, items A, B, C
    Customer Z, Rich = No,  time 4, items A, B
    ```

    对应序列：W, Yes: ⟨{A, B, C}⟩；X, Yes: ⟨{A, B, C}⟩；Y, No: ⟨{A, B, C}⟩；Z, No: ⟨{A, B}⟩。

    | 序列 | 包含它的 Yes 顾客 | 包含它的 No 顾客 | important ratio |
    |---|---|---|---|
    | ⟨{A, B, C}⟩（3-序列） | W, X → 2 | Y → 1 | 2/1 = **2** ≥ 2 ✓ |
    | ⟨{A, B}⟩（它的子序列） | W, X → 2 | Y, Z → 2 | 2/2 = **1** < 2 ✗ |

    官方原文：Note that ⟨{A, B}⟩ is a subsequence of ⟨{A, B, C}⟩ but the important ratio of ⟨{A, B}⟩ is smaller than the important ratio of ⟨{A, B, C}⟩. Thus, the apriori property is not satisfied. Thus, we cannot adapt the Apriori algorithm.

    **为什么会这样**：important ratio 是两个支持度的**比值**。序列变长时分子、分母都会变小，但变小的幅度不同，比值可能变大也可能变小。上例中加入 C 后，"No"组的 Z 不再包含它，分母从 2 掉到 1，比值反而从 1 升到 2。Apriori 的剪枝要求"超序列满足 ⇒ 子序列也满足"，这里被打破了：如果 ⟨{A, B}⟩ 不满足就把它的超序列全剪掉，会漏掉满足条件的 ⟨{A, B, C}⟩。

    **考场标准答法（English）**：

    *(a) Yes. Support is anti-monotone with respect to the subsequence relation: every customer whose sequence contains S' also contains every subsequence of S'. Hence if a sequence is frequent, all its subsequences are frequent, and we can use the Apriori framework: find $L_2$ by scanning the database; then repeatedly generate $C_k$ from $L_{k-1}$ by a join step (join $s^{(1)}$ and $s^{(2)}$ if dropping the first item of $s^{(1)}$ gives the same sequence as dropping the last item of $s^{(2)}$) and a prune step (remove a candidate if any of its (k−1)-subsequences is not in $L_{k-1}$), count the supports by scanning the database, and keep those with support ≥ 2, until $L_k$ is empty. Example: $L_2$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩}; joining ⟨{A},{D}⟩ and ⟨{D,E}⟩ gives ⟨{A},{D,E}⟩, which survives pruning and has support 2, so $L_3$ = {⟨{A},{D,E}⟩}; $C_4=\varnothing$.*

    *(b) No. The important ratio is not anti-monotone. Counterexample: W (Yes) ⟨{A,B,C}⟩, X (Yes) ⟨{A,B,C}⟩, Y (No) ⟨{A,B,C}⟩, Z (No) ⟨{A,B}⟩. The ratio of ⟨{A,B,C}⟩ is 2/1 = 2, but the ratio of its subsequence ⟨{A,B}⟩ is 2/2 = 1 < 2. So the Apriori property does not hold and the Apriori algorithm cannot be adapted.*

    ---

    **历年版 (c)（借自历年作业 HW1 Q1 (A01)，今年未考，作为同类变式练习）**

    题目原文：

    > **(c) Occurrence-based support.** The support of a sequence $S$ is now redefined to be the total number of all possible occurrences of $S$ across all customers divided by the total number of customers whose sequences are super-sequences of $S$.
    >
    > An occurrence of $S=\langle S_1,S_2,\dots,S_m\rangle$ in a customer with sequence $S'=\langle S'_1,S'_2,\dots,S'_n\rangle$ corresponds to one possible choice of $m$ integers $i_1,i_2,\dots,i_m$ such that $1\le i_1\lt i_2\lt\dots\lt i_m\le n$, $S_j\subseteq S'_{i_j}$ $(j=1,2,\dots,m)$. If $S$ is a subsequence of $S'$, there may be multiple possible choices of these integers, hence multiple possible occurrences.
    >
    > For example, suppose that a customer has sequence $S'=\langle\{A\},\{B\},\{B\},\{C\}\rangle$. The sequence $S=\langle\{A\},\{B\},\{C\}\rangle$ has two possible occurrences in this customer, with index choices $\{1,2,4\}$ and $\{1,3,4\}$.
    >
    > Can the Apriori algorithm be adapted to mining all $k$-sequences with support at least 2, where $k=2,3,4,\dots$, under this new definition of support? If yes, write down the proposed method using the concept of the Apriori algorithm and illustrate your algorithm with the above example. If no, explain the reason.

    **官方答案：No. It cannot be adapted. This is because the Apriori property cannot be satisfied.**

    官方反例（三个顾客）：⟨{A}, {B}, {B}, {C}⟩、⟨{A}, {B}⟩、⟨{A}, {B}⟩。

    | 序列 | 每个顾客中的出现次数 | 总出现次数 | 包含它的顾客数 | 新 support |
    |---|---|---|---|---|
    | ⟨{A}, {B}⟩ | 第 1 位：A 配第 2 或第 3 个元素的 B → 2；第 2、3 位各 1 | 4 | 3 | 4/3 ≈ 1.33 |
    | ⟨{A}, {B}, {C}⟩ | 第 1 位：(1,2,4)、(1,3,4) → 2；另外两位 0 | 2 | 1 | 2/1 = 2 |

    官方原文：Since the 3-sequence ⟨{A}, {B}, {C}⟩ can be derived from 2-sequence ⟨{A}, {B}⟩ by appending one element at the end (with a new timestamp), and the support of this 3-sequence is larger than the support of this 2-sequence, the Apriori property cannot be satisfied.

    **为什么**：新定义是一个**平均数**（出现次数 ÷ 顾客数）。序列变长时分子、分母都可能变小，平均数可能变大（1.33 → 2）。超序列满足 support ≥ 2，子序列却不满足，反单调性被打破。

!!! warning "易错点"
    - ⟨{D}, {G}⟩ 和 ⟨{D, G}⟩ 是**两个不同**的 2-序列。Y 在同一次交易里买了 D、G，这只支持 ⟨{D, G}⟩，不支持 ⟨{D}, {G}⟩（子序列要求位置严格递增，同一元素不算"之后"）。很多人把 ⟨{D}, {G}⟩ 的支持度算成 2。
    - 生成 2-序列候选时两种形状都要考虑：⟨{x, y}⟩（同一次买）和 ⟨{x}, {y}⟩（先后买）。理论上 ⟨{x}, {x}⟩（同一商品先后买两次）也是合法的 2-序列，本例中它们的支持度都是 0。
    - 支持度按**顾客**数，不按交易数。X 有 3 笔交易，但对任何序列最多贡献 1。
    - (a) 只写结论不写 Join / Prune / Counting 的演示会丢分。题目要求 "illustrate your algorithm with the above example"。
    - (a) 的最终输出建议写全 $L_2\cup L_3$（见上方解析）。
    - (b) 中 "support ≥ 1" 这一半**是**反单调的，但这救不了比值条件。答案仍是 No，并且必须给出一个"超序列满足、子序列不满足"的具体反例。

### ✍️ 练习 · 历年作业 HW1 Q2 (A02) · 项集利润 (profit) 与 Apriori 能否改造 { #PHW1-Q2 }

<span class="src src-hwpast">历年作业 HW1 Q2 (A02)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 23](#s23)、[Slide 24](#s24)、[Slide 25](#s25)、[Slides 27–28](#s27)、[Slides 29–30](#s29)、[Slide 33](#s33)、[Slide 35](#s35)、[Slide 37](#s37)

!!! question "题目（原文）"
    We are given four items, namely A, B, C and D. Their corresponding unit profits are $p_A$, $p_B$, $p_C$ and $p_D$.

    The following shows five transactions with these items. Each row corresponds to a transaction where a non-negative integer shown in the row corresponds to the total number of occurrences of the correspondence item present in the transaction.

    | A | B | C | D |
    |---|---|---|---|
    | 0 | 0 | 3 | 2 |
    | 3 | 4 | 0 | 0 |
    | 0 | 0 | 1 | 3 |
    | 1 | 0 | 3 | 5 |
    | 6 | 0 | 0 | 0 |

    The frequency of an itemset in a row is defined to be the minimum of the number of occurrences of all items in the itemset. For example, itemset {C, D} in the first row has frequency = 2. But, itemset {C, D} in the third row has frequency = 1.

    The frequency of an itemset in the dataset is defined to be the sum of the frequencies of the itemset in all rows in the dataset. For example, itemset {C, D} has frequency = 2+0+1+3+0 = 6.

    Define a function f on an itemset s. This function will be specified later. One example of this function is $f(s)=\sum_{i\in s}p_i$. In this example, if s = {C, D}, then $f(s)=p_C+p_D$.

    The profit of an itemset s in the dataset is defined to be the product of the frequency of this itemset in the dataset and f(s).

    For example, itemset {C, D} has profit = 6 · f({C, D})

    (a) Assume that we adopt function f such that $f(s)=(\sum_{i\in s}p_i)/\lvert s\rvert$. Suppose that we know that $p_A=10$, $p_B=10$, $p_C=10$ and $p_D=10$. We want to find all itemsets with profit at least 50. Can the Apriori Algorithm be adapted to find these itemsets? If yes, please write down the pseudo-code and illustrate it with the above example. If no, please explain why the Apriori Algorithm cannot be adapted. In this case, please also design an algorithm, write down the pseudo-code and illustrate it with the above example.

    (b) Assume that we adopt function f such that $f(s)=(\sum_{i\in s}p_i)/\lvert s\rvert$. Suppose that we know that $p_A=15$, $p_B=5$, $p_C=6$ and $p_D=12$. We want to find all itemsets with profit at least 50. Can the Apriori Algorithm be adapted to find these itemsets? If yes, please write down the pseudo-code and illustrate it with the above example. If no, please explain why the Apriori Algorithm cannot be adapted. In this case, please also design an algorithm, write down the pseudo-code and illustrate it with the above example.

    (c) Assume that we adopt function f such that $f(s)=\sum_{i\in s}p_i$. Suppose that we know that $p_A=5$, $p_B=10$, $p_C=6$ and $p_D=4$. We want to find all itemsets with profit at least 50. Can the Apriori Algorithm be adapted to find these itemsets? If yes, please write down the pseudo-code and illustrate it with the above example. If no, please explain why the Apriori Algorithm cannot be adapted. In this case, please also design an algorithm, write down the pseudo-code and illustrate it with the above example.

??? success "分步解析与答案"
    **判断思路（三问通用）**：Apriori 能用，当且仅当"满足条件"这件事是**反单调**的：若项集 S 满足（profit ≥ 50），则 S 的任何真子集也满足；等价地，S 不满足则它的任何真超集也不满足（对应 [Slide 25](#s25) 的 Property 1/2）。所以每一问都要：

    1. 看 profit = frequency × f(s) 是否反单调；
    2. 是则写 Apriori 并演示；否则给出反例，再设计别的算法。

    **先算好所有项集的 frequency（各问通用）**。frequency 是每行取最小值再相加：

    | 项集 | 行 1 | 行 2 | 行 3 | 行 4 | 行 5 | frequency |
    |---|---|---|---|---|---|---|
    | A | 0 | 3 | 0 | 1 | 6 | 10 |
    | B | 0 | 4 | 0 | 0 | 0 | 4 |
    | C | 3 | 0 | 1 | 3 | 0 | 7 |
    | D | 2 | 0 | 3 | 5 | 0 | 10 |
    | AB | 0 | min(3,4)=3 | 0 | min(1,0)=0 | 0 | 3 |
    | AC | 0 | 0 | 0 | min(1,3)=1 | 0 | 1 |
    | AD | 0 | 0 | 0 | min(1,5)=1 | 0 | 1 |
    | CD | min(3,2)=2 | 0 | min(1,3)=1 | min(3,5)=3 | 0 | 6 |
    | ACD | 0 | 0 | 0 | min(1,3,5)=1 | 0 | 1 |
    | 其余（BC, BD, ABC, ABD, BCD, ABCD） | | | | | | 0 |

    **frequency 本身是反单调的**：往项集里加一个项，每一行的最小值只会变小或不变，相加后也只会变小或不变。

    ---

    **(a) 官方答案：Yes. The Apriori Algorithm can be adapted.**

    官方原文：The idea is similar to the original Apriori Algorithm learnt in class. However, we use the profit of an itemset in the adapted algorithm instead of the total number of rows containing the itemset in the dataset. The reason why we can follow the framework of the Apriori Algorithm is that we have the following property.

    - if an itemset S has profit >= 50, then any proper subset of S has profit >=50. (Or if an itemset S does not have profit >= 50, then any proper superset of S must not have profit >=50.)

    **为什么这个性质成立**：四个单价都是 10，平均单价 $f(s)=10$ 对任何项集都一样，于是 profit = 10 × frequency。"profit ≥ 50" 等价于 "frequency ≥ 5"，而 frequency 是反单调的。

    官方算法：

    ```text
    1. L1 ← All items with profit >= 50
    2. k ← 2
    3. while L(k-1) ≠ ∅
         • Ck ← Generate candidates from L1 by Join Step and Prune Step discussed in class
         • Perform a counting step on Ck and obtain Lk
    4. Output ∪_i Li
    ```

    （读法提示：第 3 步按课件应理解为由 $L_{k-1}$ 生成候选，每轮结束后 k ← k + 1，与 [Slides 29–30](#s29) 的流程相同。）

    官方演示：

    | | frequency | profit |
    |---|---|---|
    | A | 0+3+0+1+6=10 | 10×10=100 |
    | B | 0+4+0+0+0=4 | 4×10=40 |
    | C | 3+0+1+3+0=7 | 7×10=70 |
    | D | 2+0+3+5+0=10 | 10×10=100 |

    So, $L_1$ = {A, C, D}（B 的 40 < 50 被淘汰），$C_2$ = {AC, AD, CD}

    | | frequency | profit |
    |---|---|---|
    | AC | 0+0+0+1+0=1 | 1×10=10 |
    | AD | 0+0+0+1+0=1 | 1×10=10 |
    | CD | 2+0+1+3+0=6 | 6×10=60 |

    $L_2$ = {CD}。$L_2$ 只有一个项集，Join 得不到 3-候选，$C_3=\varnothing$，结束。

    **Output = {A, C, D, CD}**

    ---

    **(b) 官方答案：No. The Apriori Algorithm cannot be adapted.** In this problem, the following Apriori property cannot be satisfied.

    - If an itemset S has profit >=50, then any proper subset of S has profit >=50. (Or if an itemset S does not have profit >=50, then any proper superset of S must not have profit >=50.)

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×((6+12)/2)=54 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    CD 的 profit = 54 ≥ 50，但它的真子集 C 的 profit = 42 < 50，性质不成立。

    **为什么**：f 是**平均单价**。便宜的 C（6）加上贵的 D（12）后，平均单价从 6 升到 9。虽然 frequency 从 7 降到 6，乘积反而从 42 升到 54。如果照搬 Apriori，第一层就会把 C 淘汰，CD 根本不会被生成，答案就漏了。

    官方给出的替代算法（枚举所有出现过的项集）：

    ```text
    1. O ← ∅
    2. For each possible itemset S with frequency >=1,
         • Find the profit of S
         • If the profit of S >=50,
              O ← O ∪ {S}
    3. Return O.
    ```

    **在例子上演示（官方未写出，本站按官方算法补算）**：frequency ≥ 1 的项集有 A, B, C, D, AB, AC, AD, CD, ACD。

    | S | frequency | f(S)（平均单价） | profit | ≥ 50? |
    |---|---|---|---|---|
    | A | 10 | 15 | 150 | ✓ |
    | B | 4 | 5 | 20 | |
    | C | 7 | 6 | 42 | |
    | D | 10 | 12 | 120 | ✓ |
    | AB | 3 | (15+5)/2 = 10 | 30 | |
    | AC | 1 | (15+6)/2 = 10.5 | 10.5 | |
    | AD | 1 | (15+12)/2 = 13.5 | 13.5 | |
    | CD | 6 | (6+12)/2 = 9 | 54 | ✓ |
    | ACD | 1 | (15+6+12)/3 = 11 | 11 | |

    输出 O = {A, D, CD}。

    ---

    **(c) 官方答案：No. The Apriori Algorithm cannot be adapted.** 同样的 Apriori 性质不成立。

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×(6+4)=60 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    CD 的 profit = 60 ≥ 50，但真子集 C 的 profit = 42 < 50。

    **为什么**：f 是单价之**和**，项集越大 f 越大，可能抵消甚至超过 frequency 的下降。

    替代算法与 (b) 相同（官方原文把步骤编号印成 4–6，内容一样）。

    **在例子上演示（本站按官方算法补算）**：

    | S | frequency | f(S)（单价和） | profit | ≥ 50? |
    |---|---|---|---|---|
    | A | 10 | 5 | 50 | ✓ |
    | B | 4 | 10 | 40 | |
    | C | 7 | 6 | 42 | |
    | D | 10 | 4 | 40 | |
    | AB | 3 | 15 | 45 | |
    | AC | 1 | 11 | 11 | |
    | AD | 1 | 9 | 9 | |
    | CD | 6 | 10 | 60 | ✓ |
    | ACD | 1 | 15 | 15 | |

    输出 O = {A, CD}（A 恰好等于 50，"at least" 包含等号）。

    **考场标准答法（English）**：

    *(a) Yes. Since all unit profits are 10, f(s) = 10 for every itemset, so profit = 10 × frequency. The frequency (sum of row-wise minima) is anti-monotone, so if an itemset has profit ≥ 50, every proper subset also has profit ≥ 50. We use Apriori with profit in place of support: $L_1$ = {A, C, D} (profits 100, 70, 100; B has 40), $C_2$ = {AC, AD, CD} with profits 10, 10, 60, $L_2$ = {CD}, $C_3=\varnothing$. Output {A, C, D, CD}.*

    *(b) No. The property fails: CD has profit 6 × (6+12)/2 = 54 ≥ 50, but its subset C has profit 7 × 6 = 42 < 50. Instead, enumerate every itemset with frequency ≥ 1, compute its profit, and output those with profit ≥ 50: {A, D, CD}.*

    *(c) No. CD has profit 6 × (6+4) = 60 ≥ 50 but C has profit 42 < 50. Using the same enumeration algorithm, the output is {A, CD}.*

!!! warning "易错点"
    - 别以为"frequency 反单调，所以 profit 也反单调"。profit 还乘了一个随项集变化的 f(s)：(a) 中 f 是常数所以没问题；(b) 中平均单价可能升高；(c) 中单价之和一定升高。
    - 举反例时要写清楚"超集满足、子集不满足"的具体数字（54 vs 42、60 vs 42），只说"不满足 Apriori 性质"不够。
    - frequency 是每行取**最小值**再求和，不是"含有该项集的行数"。例如 CD 在第 4 行贡献 min(3, 5) = 3，不是 1。
    - 题目说 "If no … please also design an algorithm … and illustrate it"，答 No 时别忘了给出替代算法并在例子上演示。

### ✍️ 练习 · 历年课堂练习 EX01 Q2 · Hash tree：插入候选 3-项集与子集匹配 { #PEX01-Q2 }

<span class="src src-expast">历年课堂练习 EX01 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 37](#s37)（计数步）；hash tree 本身不在 2026 课件中

⚠️ 2026 课件仅简单提及，优先级较低。[Slide 37](#s37) 只说"扫描数据库，数出每个候选的计数"，没有讲 hash tree；本题了解即可。

!!! note "前置知识：Hash tree（哈希树）是做什么的"
    Apriori 的计数步要对每笔交易回答："$C_k$ 中哪些候选是这笔交易的子集？" 如果把交易的所有 k-子集逐个拿去和 $C_k$ 中的每个候选比对，候选成千上万时会非常慢。**Hash tree** 是 Apriori 原论文用来存放候选的数据结构：

    - **内部结点**：按候选的第 1、2、3……个项做哈希，分出若干分支；
    - **叶结点**：存放若干个候选项集。叶子装满后**分裂**成内部结点，按下一个位置的项继续分流；
    - **匹配一笔交易**：从根开始，按交易中的项选择分支往下走。走不通（没有对应分支）就停；到达叶子时，检查叶子里的候选是否真的包含在交易中，是就计数 +1。

    好处是一笔交易只需访问树中少数几个叶子，不用和全部候选比较。

    本题从官方图推断出的规则（题目原文缺失，属于推断）：每层按**该位置的项值**本身分支（项 1 走分支 1，项 2 走分支 2……），每个叶子**只放 1 个**候选，冲突时向下一层分裂。

!!! question "题目（原文缺失，以下为根据官方解答推断的题意）"
    2019 年题目纸只印了 Q1，但参考解答有 "Q2"，包括 (1)(a)、(1)(b)、(2)。推断的题意如下（**非原文**）：

    (1)(a) Insert the candidate 3-itemsets {1,2,3}, {2,4,5}, {3,4,5} one by one into a hash tree and draw the tree after each insertion.
    (1)(b) Draw the tree after {1,2,4} is also inserted.
    (2) A hash tree holds {1,2,3}, {1,2,4}, {1,3,5}, {2,4,5}, {3,4,5}, {3,5,6}. Match the transaction {1, 2, 4, 5, 7} against the tree. Report the number of leaf nodes visited and the number of branches traversed.

??? success "分步解析与答案"
    **(1)(a) 官方：依次画出四棵树（圈中数字为分支标号）**

    ```text
    ① 空树：root
    ② 插入 {1,2,3}：root ─1─ {1,2,3}
    ③ 插入 {2,4,5}：root ─1─ {1,2,3}
                         └─2─ {2,4,5}
    ④ 插入 {3,4,5}：root ─1─ {1,2,3}
                         ├─2─ {2,4,5}
                         └─3─ {3,4,5}
    ```

    解释：三个候选的第一个项分别是 1、2、3，在根结点就分到不同分支，各占一个叶子，没有冲突。

    **(1)(b) 官方：再插入 {1,2,4} 之后**

    ```text
                   root
                /    |     \
              (1)   (2)     (3)
               |  {2,4,5}  {3,4,5}
              (2)
             /   \
           (3)    (4)
        {1,2,3}  {1,2,4}
    ```

    解释：{1,2,4} 的第一个项是 1，走到叶子 {1,2,3}，叶子已满，必须分裂。按第 2 个项分流：两者都是 2，仍然冲突，再往下一层；按第 3 个项分流：3 和 4 不同，终于分开。所以分支 1 下面先长出分支 2，再分成 3、4 两个叶子。

    **(2) 官方答案：**

    - **# of leaf nodes visited = 2**
    - **# of branches traversed = 4**

    官方所画的树（叶子旁的小数字是匹配这笔交易之后的计数）：

    ```text
                         root
               /           |            \
             (1)          (2)            (3)
            /    \     {2,4,5}  1       /    \
          (2)     (3)                 (4)     (5)
         /   \  {1,3,5}  0        {3,4,5} 0  {3,5,6} 0
       (3)    (4)
    {1,2,3} 0  {1,2,4} 1
    ```

    官方在右下角列出交易 {1, 2, 4, 5, 7} 的全部 $\binom{5}{3}=10$ 个 3-子集，每个旁边写了一个小数字：

    | 子集 | 官方小数字 | 沿树走的过程（本站解读） |
    |---|---|---|
    | 1 2 4 | 3 | root→1→2→4，到达叶子 {1,2,4}，匹配，计数 +1 |
    | 1 2 5 | 2 | root→1→2，没有分支 5，停 |
    | 1 2 7 | 2 | root→1→2，没有分支 7，停 |
    | 1 4 5 | 1 | root→1，结点 1 只有分支 2、3，停 |
    | 1 4 7 | 1 | 同上 |
    | 1 5 7 | 1 | 同上 |
    | 2 4 5 | 1 | root→2，到达叶子 {2,4,5}，匹配，计数 +1 |
    | 2 4 7 | （未写） | root→2，到达同一叶子 {2,4,5}，不相等，不计数 |
    | 2 5 7 | 1 | root→2，到达叶子 {2,4,5}，不相等，不计数 |
    | 4 5 7 | 0 | 根没有分支 4，一步也走不了 |

    （小数字的含义官方没有说明。最自然的解读是"该子集沿树走过的分支数"，上表按此解读；"2 4 7" 旁没有数字。）

    **汇总**：

    - 访问到的**不同叶子**：{1,2,4} 和 {2,4,5}，共 **2** 个；
    - 走过的**不同分支**：root→1、1→2、(1,2)→4、root→2，共 **4** 条；
    - 匹配后计数：{1,2,4} = 1，{2,4,5} = 1，其余为 0（与官方图上的小数字一致）。

    **为什么省时间**：这笔交易有 10 个 3-子集、树里有 6 个候选，暴力比较需要 60 次；用 hash tree 只到了 2 个叶子，{1,3,5}、{3,4,5}、{3,5,6} 所在的分支完全没有进入。

    **考场标准答法（English）**：*Starting from the root, we hash on the items of the transaction {1,2,4,5,7} level by level. Only the paths root→1→2→4 and root→2 lead to leaves, so 2 leaf nodes ({1,2,4} and {2,4,5}) are visited and 4 branches (root→1, 1→2, 2→4, root→2) are traversed. Both {1,2,4} and {2,4,5} are contained in the transaction, so their counts are increased by 1; the other candidates are not visited.*

!!! warning "易错点"
    - 统计"访问的叶子数 / 分支数"时，同一个叶子或分支被多个子集重复经过也只算一次（本题按"不同"的叶子和分支计数，与官方答案 2、4 一致）。
    - 到达叶子后还要**检查叶子里的候选是否真的是交易的子集**，例如 {2,5,7} 走到叶子 {2,4,5} 不能计数。
    - 本题的分支和叶子容量规则是从官方图推断的。考试若出 hash tree，以题目给出的哈希函数和叶子容量为准。

## 本章知识点速查 { #summary }

**核心定义（中英对照）**

| 术语 | 定义（考场英文表述） |
|---|---|
| 项 item | A single product / object, e.g., A, B, C. |
| 交易 transaction | The set of items bought together in one purchase. |
| 项集 itemset / k-itemset | A set of items; a k-itemset contains exactly k items. |
| 支持度 support | The number of transactions containing the itemset (all of its items). |
| 大项集 / 频繁项集 large / frequent itemset | An itemset whose support ≥ a given threshold (minsup). |
| 关联规则 association rule | $X\Rightarrow Y$ with $X$, $Y$ non-empty disjoint itemsets. |
| 置信度 confidence | $\text{sup}(X\cup Y)/\text{sup}(X)$, an estimate of $P(Y\mid X)$. |
| 有趣规则 interesting rule | A rule with support ≥ minsup **and** confidence ≥ minconf. |
| $C_k$ / $L_k$ | Candidate k-itemsets / large k-itemsets. |

**公式表**

| 量 | 公式 |
|---|---|
| 项集支持度 | $\text{sup}(X)=\left\lvert\{t\in D\mid X\subseteq t\}\right\rvert$ |
| 相对支持度 | $\text{sup}(X)/N$（$N$ 为交易总数） |
| 规则支持度 | $\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$ |
| 规则置信度 | $\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$ |
| 反单调性 | $T\subseteq S\Rightarrow\text{sup}(T)\ge\text{sup}(S)$ |
| $m$ 个项的非空项集数 | $2^m-1$；其中 k-项集有 $\binom{m}{k}$ 个 |
| 一个 k-项集可生成的规则数 | $2^k-2$ |

**本讲例题关键数字**（数据 t1 = AD，t2 = ABDE，t3 = BC，t4 = ABCDE，t5 = BCE，minsup = 3）

| 对象 | 数值 |
|---|---|
| 单项支持度 | A 3，B 4，C 3，D 3，E 3 |
| 2-项集支持度 | AB 2，AC 1，**AD 3**，AE 2，**BC 3**，BD 2，**BE 3**，CD 1，CE 2，DE 2 |
| 其他 | {A, B, C} 1，{B, C, D} 1，{B, C, E} 2，{A, B, C, E} 1，{B, C, D, E} 1 |
| $\{B,C\}\Rightarrow\{E\}$ | sup 2，conf 2/3 ≈ 66.7%，不 interesting（sup < 3） |
| $\{B\}\Rightarrow\{C\}$ | sup 3，conf 3/4 = 75%，interesting |
| Apriori 结果 | $L_1$ = {A, B, C, D, E}，$L_2$ = {AD, BC, BE}，$C_3$：Join 得 {BCE}，Prune 后为空 |

**两条性质**

- **Property 1**：If an itemset S is large, then any proper subset of S must be large.（证明：包含 S 的交易必包含其子集，$\text{sup}(T)\ge\text{sup}(S)$。）
- **Property 2**：If an itemset S is NOT large, then any proper superset of S must NOT be large.（Property 1 的逆否命题。）

**Apriori 算法步骤清单**

1. 扫描数据库一次，统计每个单项，得 $L_1$。
2. 对 $k=2,3,\ldots$ 循环，直到 $L_{k-1}$ 或 $C_k$ 为空：
    1. **Join**：$L_{k-1}$ 自连接，前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$，得 $C_k$；
    2. **Prune**：删除任何有 (k−1)-子集不在 $L_{k-1}$ 中的候选（依据 Property 2，不扫库）；
    3. **Count**：扫描数据库一次，统计 $C_k$ 中每个候选的支持度，去掉低于阈值的，剩下的就是 $L_k$。
3. 所有大项集 = $L_1\cup L_2\cup\cdots$；再对每个大项集 $I$ 枚举非空真子集 $X$，输出 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 的规则 $X\Rightarrow I\setminus X$（无需扫库）。

**NP-hardness 证明要点**

- 判定问题 Finding Large J-itemsets：Is there an f-frequent itemset of size J?
- 归约起点：Balanced Complete Bipartite Subgraph（已知 NP-complete）。
- 构造：一侧顶点 → 交易，另一侧顶点 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$。
- 等价：存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集，因此 Finding Large K-itemsets 是 NP-hard（且属于 NP，故 NP-complete）。
- 通用三步：找已知 NP-complete 问题 → 多项式时间转换**到**目标问题 → 证明答案双向等价。

**常见陷阱**

- 支持度阈值"≥"含等号；百分比阈值要先乘以交易总数换算成计数。
- $\text{sup}(X\cup Y)$ 是"同时包含 X 和 Y 的交易数"，不是"包含 X 或 Y"。
- 置信度分母是前件的支持度 $\text{sup}(X)$；置信度不对称，支持度对称。
- 高置信度但支持度不够的规则**不是** interesting rule。
- 两条性质都不能反过来用；"子集全 large"只说明是候选，还必须计数。
- Join 只拼"前 k−2 项相同"的对，不是任意两个并起来有 k 项的对；k = 2 时 Prune 不删任何东西。
- NP-hard 归约方向：已知难题 → 目标问题。

**与其他章节的联系**

- [L03 FP-tree](L03-fp-tree.md#s3)：指出 Apriori 的两大缺点（候选太多、反复扫库），用 FP-tree + FP-growth 避免候选生成。
- [L07 子空间聚类](L07-subspace-clustering.md)：用同样的"逐层 + Join/Prune"思路，在网格单元 / 子空间上找稠密单元。
- [L13 数据流](L13-data-stream.md)：在滑动窗口中挖掘频繁项集。
- [L19 高级专题](L19-advanced-topics.md)：频繁项集的精简表示（如极大频繁项集）。
