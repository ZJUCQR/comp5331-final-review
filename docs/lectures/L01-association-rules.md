# L01 · 关联规则挖掘 (Association Rule Mining)

!!! abstract "历年 Final 考到本章"
    [2019 Q1](../papers/final-2019.md#q1) · [2020 Q2(b) / Q2(d)](../papers/final-2020.md#q2b) · [2022 Q1](../papers/final-2022.md#q1)

## 引言：购物篮分析与"尿布和啤酒" { #sec-1-introduction }

### 超市应用：项 (Item) 与交易 (Transaction) { #s2 }

![L01 Slide 2](../assets/slides/L01/s002.jpg){ .slide loading=lazy }

- 课件用超市数据引入问题：每位顾客（Raymond、David、Emily、Derek）的一次购物记录是一条 **history / transaction（交易）**，记录中的每件商品（apple、coke、coffee、diaper 等）是一个 **item（项）**。
- 交易只记录买了哪些项，不记数量，所以后面的数据库都写成 0/1 表。
- 目标是找出项之间的 **associations（关联）**，即哪些项经常出现在同一笔交易里。
- 课件举的有趣关联是 **Diaper and Beer are usually bought together**（Derek 的记录里同时有 diaper 和 beer）。关联规则只描述共现，不说明因果。

### 关联规则挖掘的应用领域 { #s6 }

![L01 Slide 6](../assets/slides/L01/s006.jpg){ .slide loading=lazy }

课件列出关联规则挖掘的六类应用。用到某个应用时，先说清什么是 transaction、什么是 item：

| 应用 | transaction | item |
|---|---|---|
| Supermarket | 一张购物小票 | 商品 |
| Web Mining | 一次浏览会话 | 访问的网页 |
| Medical analysis | 一位病人的病历 | 症状、诊断、用药 |
| Bioinformatics | 一个样本 / 实验条件 | 基因、蛋白质特征 |
| Network analysis（如 Denial-of-service (DoS) 攻击检测） | 一个时间窗口内的一条连接 | 源 IP、端口、协议标志等 |
| Programming Pattern Finding | 一个函数 / 文件 | 调用的 API |

## 问题定义：项集、支持度、置信度 { #sec-1-problem-definition }

### 交易数据库、项与项集 (Items & Itemsets) { #s8 }

![L01 Slide 8](../assets/slides/L01/s008.jpg){ .slide loading=lazy }

- 表格是本讲贯穿使用的交易数据库：5 笔交易 t1–t5，5 个项 A–E，1 表示该交易买了这个项。右侧把每行写成项的集合，如 t1 = {A, D}，t4 = {A, B, C, D, E}。
- **Single items（项）**：A、B、C、D、E。
- **Itemset（项集）**：若干项组成的集合。含 k 个项的项集叫 **k-itemset**：{B, C} 是 2-itemset，{A, B, C} 和 {B, C, D} 是 3-itemset，{A} 是 1-itemset。k 指项数，不是交易数。
- 交易 $t$ **包含 (contains)** 项集 $X$ 指 $X\subseteq t$。例：t4 包含 {A, B, C}，t2 = {A, B, D, E} 不包含 {B, C}。
- 项集内的项按字母序书写（写 {B, C} 而不写 {C, B}），后面 Apriori 的 Join Step 依赖这个顺序。
- $m$ 个项共有 $2^m-1$ 个非空项集（$m=5$ 时 31 个，$m=100$ 时约 $1.27\times 10^{30}$ 个），项一多就无法逐一统计。

### 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets) { #s9 }

![L01 Slide 9](../assets/slides/L01/s009.jpg){ .slide loading=lazy }

**Support（支持度）**：数据库中包含项集 $X$ 的交易个数。

$$
\text{sup}(X)=\left\lvert\lbrace\,t\in D\mid X\subseteq t\,\rbrace\right\rvert
$$

**Large itemset（大项集）**：support ≥ 给定阈值（课件取 3）的项集，也叫 **frequent itemset（频繁项集）**，两个词同义。课件标出 {A}、{B}、{B, C} 是 large，{A, B, C} 不是：

| 项集 | 包含它的交易 | 支持度 | 阈值 3 下 large？ |
|---|---|---|---|
| {A} | t1, t2, t4 | 3 | ✓ |
| {B} | t2, t3, t4, t5 | 4 | ✓ |
| {B, C} | t3, t4, t5 | 3 | ✓（等于阈值也算） |
| {A, B, C} | t4 | 1 | ✗ |
| {B, C, D} | t4 | 1 | ✗ |

**f-frequent itemset of size J**：含 J 个项、支持度至少为 f 的项集。课件标注 {B, C} 是 3-frequent itemset of size 2，{A, B, C} 是 1-frequent itemset of size 3。

### 规则 \{B, C\} → E 的支持度与置信度 { #s10 }
<span id="s11"></span>

![L01 Slide 11](../assets/slides/L01/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10 页原图（逐步展示）"
    ![L01 Slide 10](../assets/slides/L01/s010.jpg){ .slide loading=lazy }

**Association rule（关联规则）** $X\to Y$：$X$、$Y$ 都是非空项集且 $X\cap Y=\emptyset$。$X$ 叫前件 (antecedent)，$Y$ 叫后件 (consequent)。

$$
\text{sup}(X\to Y)=\text{sup}(X\cup Y),\qquad \text{conf}(X\to Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
$$

课件以规则 {B, C} → E 为例：

- **第 10 页（support）**：圈出同时含 B、C、E 的交易 t4、t5，所以 $\text{sup}(\lbrace B,C\rbrace\to E)=\text{sup}(\lbrace B,C,E\rbrace)=2$。交易必须同时含前件和后件的全部项，不是只含其中之一。
- **第 11 页（confidence）**：分母圈出含前件 {B, C} 的交易 t3、t4、t5，共 3 笔。

$$
\text{conf}(\lbrace B,C\rbrace\to E)=\frac{\text{sup}(\lbrace B,C,E\rbrace)}{\text{sup}(\lbrace B,C\rbrace)}=\frac{2}{3}\approx 66.7\%
$$

即含 {B, C} 的交易中有 66.7% 也含 E。置信度的分母是前件的支持度，不是后件的支持度，也不是交易总数。

### 规则 B → C 的支持度与置信度 { #s12 }
<span id="s13"></span>

![L01 Slide 13](../assets/slides/L01/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 12 页原图（逐步展示）"
    ![L01 Slide 12](../assets/slides/L01/s012.jpg){ .slide loading=lazy }

同一数据库上的第二条规则 B → C：

- **第 12 页（support）**：B、C 同时出现在 t3、t4、t5，$\text{sup}(B\to C)=\text{sup}(\lbrace B,C\rbrace)=3$。
- **第 13 页（confidence）**：圈出含前件 B 的交易 t2、t3、t4、t5，$\text{sup}(\lbrace B\rbrace)=4$，所以 $\text{conf}(B\to C)=3/4=75\%$。

反过来 $\text{conf}(C\to B)=\text{sup}(\lbrace B,C\rbrace)/\text{sup}(\lbrace C\rbrace)=3/3=100\%$。支持度对前后件对称，置信度不对称，因为分母是各自的前件。

### ✍️ 练习 · 2026 课堂练习（11 Sept）· supp(\{B,C\}) ≥ 3 能推出 supp(\{B\}) ≥ 3 吗？ { #EX26-11Sept-1 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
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
    **官方答案：是 (Yes)。** 理由（板书表格）：

    | B | C |
    |---|---|
    | 1 | 1 |
    | 1 | 1 |
    | 1 | 1 |
    | … | |

    **Step 1**：supp({B, C}) ≥ 3 说明至少有 3 行 B、C 同为 1（表中前三行），这些行里 B 都是 1。

    **Step 2**：其余行（表中 …）还可能只含 B 不含 C，只会让 supp({B}) 更大，不会更小。所以

    *Every transaction that contains {B, C} also contains {B}, so supp({B}) ≥ supp({B, C}) ≥ 3.*

    **Step 3：推广。** 若 $X\subseteq Y$，每笔含 $Y$ 的交易都含 $X$，所以 $\text{supp}(X)\ge\text{supp}(Y)$。这就是支持度的反单调性 (anti-monotonicity)。

### 问题定义：找出所有"有趣"的关联规则（两步法） { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

**Problem**：找出所有 **"interesting" association rules**，即同时满足以下两个条件的规则：

1. **Support ≥ 一个阈值**（如 3）
2. **Confidence ≥ 另一个阈值**（如 50%）

课件右侧两例：{B, C} → E 置信度 66.7% 但支持度只有 2，不 interesting。B → C 支持度 3、置信度 75%，是 interesting rule。

**两步法**：

- **Step 1**：找出所有 large itemsets（support ≥ 3，例如 {B, C} 的 support 为 3）。
- **Step 2**：从这些大项集出发，找出 confidence ≥ 50% 的规则。

两步法不会漏：规则 $X\to Y$ 的支持度就是 $\text{sup}(X\cup Y)$，所以每条 interesting rule 的 $X\cup Y$ 都是大项集，Step 1 一定能找到。前件 $X\subset X\cup Y$，含 $X\cup Y$ 的交易都含 $X$，所以 $X$ 也是大项集，它的支持度在 Step 1 已经算好。Step 2 只需查表做除法，不扫数据库，昂贵的是 Step 1。

**Step 2 的具体做法**：对每个大项集 $I$（$\lvert I\rvert\ge 2$）的每个非空真子集 $X$，若

$$
\frac{\text{sup}(I)}{\text{sup}(X)}\ge\text{minconf}
$$

则输出规则 $X\to I\setminus X$。一个 k-项集最多产生 $2^k-2$ 条规则。

!!! quote "2026 课上老师补充（11 Sept）：朴素方法 (Naive / Straightforward Approach)"
    枚举所有规则再逐条算 supp、conf：规则数约 $3^m$（每个项在左、右或不出现），所以用两步法。

### ✍️ 练习 · 2026 课堂练习（11 Sept）· 证明两步法正确：S2 = S0 { #EX26-11Sept-2 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目"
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
    **思路**：集合相等要双向证明。Claim 1 证 $S_2\subseteq S_0$（S2 没有多出规则），Claim 2 证 $S_0\subseteq S_2$（S2 没有漏掉规则）。以规则 B → C 作代表，对任何规则论证完全一样。

    **本例验证**：

    - Step 1：各项集支持度为 A 2、B 4、C 3、{A,B} 2、{A,C} 1、{B,C} 3、{A,B,C} 1，留下 ≥ 3 的。
    - Step 2：S1 中满足 X ⊂ Y 的只有两对，({B}, {B,C}) 得 3/4 = 75%，({C}, {B,C}) 得 3/3 = 100%，都 ≥ 50%。
    - 直接按定义求 S0：含 A 的规则支持度都 ≤ 2，不含 A 的只有 B→C（支持度 3，置信度 75%）和 C→B（支持度 3，置信度 100%）。

    S1 = {{B}:4, {C}:3, {B,C}:3}，S2 = {B→C (75%), C→B (100%)} = S0。

    **Claim 1：For each rule (e.g. B→C) in S2, it is in S0.**

    - "Since B → C is in S2, conf(B → C) ≥ 50%"
    - "The remaining question is whether B → C (in S2) has its supp. ≥ 3"
    - "Since B → C is in S2, we know that we have to calculate $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$ in Step (\*)"
    - "In other words, {B, C} and {B} are in S1, which means that supp({B, C}) ≥ 3 and supp({B}) ≥ 3"
    - "Since supp(B → C) = supp({B, C}), supp(B → C) ≥ 3"
    - 置信度和支持度两个条件都满足，所以 B → C ∈ S0。

    **Claim 2：For each rule (e.g. B→C) in S0, it is in S2.**

    - "Since B → C is in S0, conf(B → C) ≥ 50% ⇒ $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$; supp(B → C) ≥ 3."
    - "Since supp({B, C}) = supp(B → C), supp({B, C}) ≥ 3. Thus, {B, C} is in S1"
    - "Since supp({B, C}) ≥ 3, supp({B}) ≥ 3. Thus, {B} is in S1"
        - 理由：含 {B, C} 的交易都含 B，所以 supp({B}) ≥ supp({B, C})。没有这一步，Step 2 就可能在 S1 里找不到分母 supp({B})。
    - "Since {B} is in S1, and {B, C} is in S1, Step 2 must consider {B} and {B, C} together, and must generate B → C (since $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$)"
    - "B → C is in S2"

    **结论**：由 Claim 1 和 Claim 2，$S_2\subseteq S_0$ 且 $S_0\subseteq S_2$，所以 $S_2=S_0$。

    **推广到任意规则**：把 {B} 换成 X，{B, C} 换成 $Y=X\cup Z$，规则 $X\to Z$ 中 $Z=Y-X$，证明逐字不变。

## NP-hardness：为什么"找大项集"本质上很难 { #sec-1-np-hardness }

### 把 Step 1 改写成"对每个 J 找大 J-项集" { #s16 }

![L01 Slide 16](../assets/slides/L01/s016.jpg){ .slide loading=lazy }

本页把 Step 1 改写成等价的形式：

- 原问题：找出所有 large itemsets（support ≥ 3）。
- 改写后：**对每个正整数 J，找出所有 large J-itemsets**（含 J 个项且 support ≥ 3 的项集）。

把所有 J 的结果合起来就是原问题的答案。接下来只看某一个固定的 J，证明这已经是 NP-hard，所以 Step 1 只会更难。

### 判定问题：Finding Large J-itemsets { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

把"找大 J-项集"写成判定问题 **Finding Large J-itemsets**：

- **INSTANCE**：一个交易数据库（外加整数 f 和 J）。
- **QUESTION**：Is there an **f-frequent itemset of size J**?（是否存在含 J 个项、支持度至少为 f 的项集？）

f 是支持度门槛，J 是项数。课件的小表有 4 笔交易、4 个项（Egg、Rice、Oil、Juice）。Rice 和 Oil 在 4 笔交易里都出现，{Rice, Oil} 是一个 4-frequent itemset of size 2。

该问题属于 NP：给定一个 J-项集，扫一遍数据库就能在多项式时间内验证其支持度是否 ≥ f。难在从 $\binom{m}{J}$ 个候选中把它找出来。

### 已知的 NP 完全问题：平衡完全二分子图 (Balanced Complete Bipartite Subgraph) { #s18 }

![L01 Slide 18](../assets/slides/L01/s018.jpg){ .slide loading=lazy }

**Balanced Complete Bipartite Subgraph** 是已知的 **NP-complete** 问题，作为归约的起点：

- **INSTANCE**：二分图 $G=(V,E)$，正整数 $K\le\lvert V\rvert$。
- **QUESTION**：是否存在两个不相交的子集 $V_1,V_2\subseteq V$，$\lvert V_1\rvert=\lvert V_2\rvert=K$，且对每个 $u\in V_1$ 和每个 $v\in V_2$ 都有边 $\lbrace u,v\rbrace\in E$？

即图中是否有两边各 K 个点、两两相连的完全二分子图 $K_{K,K}$。课件的两张图左侧是 A–D，右侧是 E–H，取 K = 3：

- 左图中 A、B、C 都和 E、F、G 相连，{A, B, C} 与 {E, F, G} 构成 $K_{3,3}$，答案 Yes。
- 右图比左图少了边 A–E。A 只连 F、G，D 只连一个点，只有 B、C 两个点连到 3 个以上的点，凑不出 $K_{3,3}$，答案 No。

### 归约：把图问题变成项集问题 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

把图问题在多项式时间内转换成项集问题：

- $V_1$ 中每个顶点 → 一笔 **transaction**。
- $V_2$ 中每个顶点 → 一个 **item**。
- 每条边 (u, v) → 交易 u 买了项 v。
- $f\leftarrow K$，$J\leftarrow K$。
- 问题变成：**Is there a K-frequent itemset of size K?**

这里 $V_1$、$V_2$ 指二分图的两侧，不是 QUESTION 中要找的两个 K 元子集。课件例子用右侧 E、F、G、H 当交易，左侧 A、B、C、D 当项，得到右边的 0/1 表：

| 交易 | A | B | C | D |
|---|---|---|---|---|
| E | 1 | 1 | 1 | 0 |
| F | 1 | 1 | 1 | 1 |
| G | 1 | 1 | 1 | 0 |
| H | 0 | 0 | 1 | 0 |

取 K = 3：3-项集中只有 {A, B, C} 的支持度为 3（E、F、G），{A, B, D}、{A, C, D}、{B, C, D} 都只出现在 F 中。答案 Yes，对应完全二分子图 {E, F, G} × {A, B, C}。建表最多 $O(\lvert V\rvert^2)$ 步，是多项式时间。

### 结论：Finding Large K-itemsets 是 NP-hard { #s20 }

![L01 Slide 20](../assets/slides/L01/s020.jpg){ .slide loading=lazy }

- 课件结论：解 **Finding Large K-itemsets**（J = K 的情形）等价于解 **Balanced Complete Bipartite Subgraph**，所以 **Finding Large K-itemsets is NP-hard**。
- 等价性（存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集）的证明：
    - (⇒) 设交易侧 K 个点 $T$ 与项侧 K 个点 $I$ 两两有边，则 $T$ 中每笔交易都买了 $I$ 的全部项，$\text{sup}(I)\ge K$。
    - (⇐) 设 $\lvert I\rvert=K$ 且 $\text{sup}(I)\ge K$，任取 K 笔含 $I$ 的交易组成 $T$。对任意 $u\in T$、$v\in I$，u 买了 v，即有边 $\lbrace u,v\rbrace$，所以 $T$ 与 $I$ 构成 $K_{K,K}$。
- 转换是多项式时间且答案相同。若 Finding Large K-itemsets 有多项式算法，已知的 NP-complete 问题也就有多项式算法，所以它是 NP-hard。它又属于 NP，因此是 NP-complete。

### 证明一个问题 P 是 NP-hard 的通用三步法 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

证明问题 P 是 NP-hard 的通用三步：

- **Step 1**：找一个已知的 NP-complete 问题（如 complete bipartite graph）。
- **Step 2**：把这个 NP-complete 问题在多项式时间内**转换成 P**。方向是"已知难题 → P"，反过来只能说明 P 不比它难。
- **Step 3**：证明解转换后的问题等价于解原 NP-complete 问题，即两边答案同为 Yes 或同为 No。

本讲的对应关系：

| 步骤 | 本讲 |
|---|---|
| Step 1 | Balanced Complete Bipartite Subgraph |
| Step 2 | 一侧顶点 → 交易，另一侧 → 项，边 → 购买，$f\leftarrow K$，$J\leftarrow K$ |
| Step 3 | 存在 $K_{K,K}$ ⇔ 存在 K-frequent itemset of size K |

## Apriori 的两条性质 { #sec-1-apriori-properties }

### 性质 1：大项集的（真）子集一定是大项集 { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

阈值取 3。{B, C} 的支持度为 3，是 large。课件接着问 {B} 和 {C} 是否 large：{B} 支持度 4，{C} 支持度 3，都是 large。

**Property 1：If an itemset S is large, then any proper subset of S must be large.**

证明：设 $T\subset S$，含 $S$ 的交易一定含 $T$，所以

$$
\lbrace t\mid S\subseteq t\rbrace\subseteq\lbrace t\mid T\subseteq t\rbrace\quad\Rightarrow\quad\text{sup}(T)\ge\text{sup}(S)\ge\text{minsup}
$$

### 性质 2：非大项集的（真）超集一定不是大项集 { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

{B, C, E} 的支持度为 2，不是 large。课件问 {A, B, C, E}、{B, C, D, E} 是否 large：它们都是 {B, C, E} 的真超集，支持度不会超过 2，都不是 large，不用去数。

**Property 2：If an itemset S is NOT large, then any proper superset of S must NOT be large.**

Property 2 是 Property 1 的逆否命题。也可直接看：$S\subset U\Rightarrow\text{sup}(U)\le\text{sup}(S)\lt\text{minsup}$。

### 两条性质汇总 { #s25 }

![L01 Slide 25](../assets/slides/L01/s025.jpg){ .slide loading=lazy }

两条性质并列，Apriori 的各个步骤都靠它们：

| 性质 | 用在哪 | 作用 |
|---|---|---|
| Property 1 | Join Step 的正确性，规则生成 | 只用 $L_{k-1}$ 拼候选也不会漏掉大 k-项集 |
| Property 2 | Prune Step | 候选有一个 (k−1)-子集不在 $L_{k-1}$ 中就直接删，不用数 |

## Apriori 算法 { #sec-1-apriori-algorithm }

### 第一层：统计单个项，得到 L1 { #s27 }
<span id="s28"></span>

![L01 Slide 28](../assets/slides/L01/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（逐步展示）"
    ![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

Apriori 从单个项开始，扫描一遍数据库统计每个项的出现次数。第 27 页先数 A（t1、t2、t4，计数 3），第 28 页填完整张表：A 3、B 4、C 3、D 3、E 3，全部 ≥ 3。所以 {A}、{B}、{C}、{D}、{E} 都是 large 1-itemsets：

$$
L_1=\lbrace\lbrace A\rbrace,\lbrace B\rbrace,\lbrace C\rbrace,\lbrace D\rbrace,\lbrace E\rbrace\rbrace
$$

**记号**：$L_k$ = 所有大 k-项集组成的集合（元素本身是项集，所以有两层大括号）。$C_k$ = 候选 k-项集 (candidate k-itemsets) 的集合。

### Apriori 的整体流程：候选生成 → 计数 → 下一层 { #s29 }
<span id="s30"></span>

![L01 Slide 30](../assets/slides/L01/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（逐步展示）"
    ![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

右侧流程图是 Apriori 的**逐层 (level-wise)** 结构：

- **Large 2-itemset Generation**：$L_1$ →（**Candidate Generation**）→ $C_2$ →（**"Large" Itemset Generation**）→ $L_2$。
- **Large 3-itemset Generation**：$L_2$ → $C_3$ → $L_3$，依此类推。
- 第 30 页补充：Candidate Generation 由 **Join Step** 和 **Prune Step** 组成，"Large" Itemset Generation 就是 **Counting Step**。

```text
L1 = { 所有支持度 >= minsup 的 1-项集 }          // 第 1 次扫描数据库
k = 2
while L(k-1) 非空:
    Ck = Join(L(k-1))                            // Join Step：拼出候选
    Ck = Prune(Ck, L(k-1))                       // Prune Step：删掉不可能 large 的候选（不扫库）
    扫描数据库，统计 Ck 中每个候选的支持度          // Counting Step
    Lk = { c in Ck : count(c) >= minsup }
    k = k + 1
输出 L1 ∪ L2 ∪ ...（所有大项集）
```

$L_k\subseteq C_k$：$C_k$ 是尚未计数的候选，$L_k$ 是计数后确认的大项集。每一层扫描一次数据库。

### 连接步的直观想法 { #s32 }

![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }

Join Step 的出发点：已知 {B, C} 和 {B, E} 都是 large（属于 $L_2$），那么合起来的 {B, C, E} **可能**也是 large，于是把它放进 $C_3$。

这只是必要条件。由 Property 1，大 3-项集的 2-子集都在 $L_2$ 中，所以只用 $L_2$ 拼候选不会漏。但拼出来的候选未必真的 large（这里 $\text{sup}(\lbrace B,C,E\rbrace)=2\lt 3$），还要经过剪枝和计数。

### 连接步的形式化（SQL 写法） { #s33 }

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

- **Input**：$L_{k-1}$，所有大 (k−1)-项集。
- **Output**：$C_k$，候选 k-项集。
- **Algorithm**：把 $L_{k-1}$ 和自己连接 (self-join)。取 $p,q\in L_{k-1}$（项集内已按字母序排好），若**前 k−2 个项相同**且 **$p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$**，就输出 p 的全部 k−1 个项再加上 q 的最后一项。

两个条件的作用：

- 前 k−2 项相同：保证 $p\cup q$ 恰好有 k 个项。
- 最后一项严格小于：同一对只拼一次，也不会和自己拼。

k = 2 时前缀为空，任意两个项都拼。本数据 $L_1$ 有 5 个项，得 $\binom{5}{2}=10$ 个候选：$C_2$ = {AB, AC, AD, AE, BC, BD, BE, CD, CE, DE}。

**Join 不漏**：设 $c=\lbrace i_1\lt i_2\lt\cdots\lt i_k\rbrace$ 是大 k-项集。由 Property 1，它的两个 (k−1)-子集

$$
p=\lbrace i_1,\ldots,i_{k-2},i_{k-1}\rbrace,\qquad q=\lbrace i_1,\ldots,i_{k-2},i_k\rbrace
$$

都在 $L_{k-1}$ 中，前 k−2 项相同且 $i_{k-1}\lt i_k$，Join 一定会输出 c。

!!! quote "2026 课上老师补充（12 Sept）：前缀 (prefix)"
    **(k−1)-项集的前缀 = 前 k−2 个项**（{A, B, C} 的 prefix 是 {A, B}）。

### 剪枝步的直观想法 { #s34 }

![L01 Slide 34](../assets/slides/L01/s034.jpg){ .slide loading=lazy }

沿用 Join Step 的例子：若已知 {C, E} 不是 large（支持度 2 < 3），由 Property 2，它的真超集 {B, C, E} 也不可能 large，不用计数就能把它从 $C_3$ 中删掉 (prune)。剪枝只查 $L_{k-1}$，不扫数据库。某一层的候选若被剪光，这一层的扫库也省掉了。

### 剪枝步的伪代码 { #s35 }

![L01 Slide 35](../assets/slides/L01/s035.jpg){ .slide loading=lazy }

对 Join Step 得到的每个候选 c，逐个检查它的 (k−1)-子集 s，只要有一个 s 不在 $L_{k-1}$ 中，就把 c 从 $C_k$ 删除。

- 一个 k-项集有 k 个 (k−1)-子集。拼出它的 p、q 已在 $L_{k-1}$ 中，实际只需查其余 k−2 个。
- k = 2 时所有子集都是 $L_1$ 中的单项，Prune 不删任何候选。

课上老师的例子：假想 $L_3=\lbrace\lbrace A,B,C\rbrace,\lbrace A,B,E\rbrace\rbrace$，两者前缀都是 A, B，Join 得 $C_4=\lbrace\lbrace A,B,C,E\rbrace\rbrace$。Prune 检查四个 3-子集：{A, B, C} ✓、{A, B, E} ✓、{A, C, E} ✗、{B, C, E} ✗，所以删除，$C_4=\lbrace\ \rbrace$。Join 只保证拿来连接的两个子集是大的，其余子集要靠 Prune 检查。

### ✍️ 练习 · 2026 课堂练习（12 Sept）· 连接步：按前缀连接 vs 按公共项连接 { #EX26-12Sept-2 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目"
    - **My Approach**: if these two itemsets have the same prefix, we will generate the candidate.
    - **Your Approach** (for 2-itemsets): if these two itemsets have a common item, we will generate the candidate.

    Example: $L_2=\{\{A,E\},\{C,E\}\}$. Compute $C_3$ (after the Join Step) and $C_3'$ (after the Prune Step) under both approaches, and show that

    - Claim 1: $C_3^{(my)}\subseteq C_3^{(your)}$
    - Claim 2: $C_3'^{(my)}=C_3'^{(your)}$

??? success "分步解析与答案"
    **官方答案**

    $L_2=\{\{A,E\},\{C,E\}\}$（前缀分别是 A 和 C）

    **Join Step**：2-项集的前缀就是排序后的第一个项。My Approach 要求前缀相同，A ≠ C，不连接，没有候选。Your Approach 只要求有公共项，{A, E} 与 {C, E} 共有 E，连接得 {A, C, E}。

    **Prune Step**：候选的任一 2-子集不在 $L_2$ 中就删除。My Approach 没有候选，剪枝后仍为空。

    | | Join Step 后 | Prune Step 后 |
    |---|---|---|
    | My Approach（同前缀才连） | $C_3^{(my)}=\{\ \}$ | $C_3'^{(my)}=\{\ \}$ |
    | Your Approach（有公共项就连） | $C_3^{(your)}=\{\{A,C,E\}\}$ | $C_3'^{(your)}=\{\ \}$ |

    Your Approach 的剪枝检查：{A, C, E} → ① {A, C} ✗　② {A, E} ✓　③ {C, E} ✓，有一个子集不在 $L_2$ 中，删除。

    **证明两个 Claim（一般情形）**：下面这句英文证明了 Claim 1 和 Claim 2 的 ⊇ 方向。

    *Two itemsets with the same prefix always share an item, so $C_3^{(my)}\subseteq C_3^{(your)}$. A candidate {c1, c2, c3} that survives pruning has {c1, c2} and {c1, c3} in $L_2$, which share the prefix c1 and are joined by my approach, so $C_3'^{(my)}=C_3'^{(your)}$.*

    - ⊇ 方向的细节：$c_1\lt c_2\lt c_3$ 按字母序排好，{c1, c2} 与 {c1, c3} 前缀相同且 $c_2\lt c_3$，满足连接条件，生成的候选就是 c。c 的 2-子集全在 $L_2$ 中，在 My Approach 下也能通过剪枝。
    - ⊆ 方向：由 Claim 1，My 的候选都是 Your 的候选，两种方法的剪枝标准相同，所以 My 剪枝后留下的候选在 Your 中也会留下。

    **结论**：按前缀连接产生的候选更少（本例 Your 多出的 {A, C, E} 注定被剪），剪枝之后一个都不少。

### 计数步 (Counting Step) { #s37 }

![L01 Slide 37](../assets/slides/L01/s037.jpg){ .slide loading=lazy }

Join 和 Prune 之后得到的只是 **candidate itemsets**，还要 **verify** 它们是否真的 large，为此扫描数据库得到每个候选的计数：

- 对 $C_k$ 中每个项集 c，从数据库得到它的计数。计数小于阈值就把 c 从 $C_k$ 删除。
- $C_k$ 中剩下的项集就是 $L_k$。

实现上整层只扫一遍数据库：每读一笔交易 t，就把 $C_k$ 中被 t 包含的候选各加 1。

本数据上对 $C_2$ 计数（阈值 3）：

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

所以 $L_2=\lbrace\lbrace A,D\rbrace,\lbrace B,C\rbrace,\lbrace B,E\rbrace\rbrace$。下一层 Join 只能由 BC 和 BE 拼出 {B, C, E}（前缀 A 只有 AD，无法配对），它的子集 {C, E} 不在 $L_2$ 中，被 Prune 删掉，$C_3=\emptyset$，算法停止，不需要第 3 次扫描。全部大项集是 $L_1$ 的 5 个加 $L_2$ 的 3 个，共 8 个。

### ✍️ 练习 · 2026 课堂练习（12 Sept）· In-class Exercise 1 Q1：Apriori 求 L1, C2, L2, C3, L3, C4 { #EX26-12Sept-1 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span>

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
    **Step 0：把 0/1 表翻译成交易**（按行编号，support ≥ 2 即为 large）：

    t1 = {A, D}，t2 = {A, D, E}，t3 = {C}，t4 = {A, C, D, E}，t5 = {A, C, E}。

    **Step 1：数单个项，得到 $L_1$**

    | item | 出现在 | count | large? |
    |---|---|---|---|
    | A | t1, t2, t4, t5 | 4 | ✓ |
    | B | 无 | 0 | ✗ |
    | C | t3, t4, t5 | 3 | ✓ |
    | D | t1, t2, t4 | 3 | ✓ |
    | E | t2, t4, t5 | 3 | ✓ |

    $$
    L_1=\{\{A\},\{C\},\{D\},\{E\}\}
    $$

    **Step 2：Large 2-itemset Generation**

    - *Join/Prune Step*：k = 2 时前缀为空，$L_1$ 中任意两项都连接，得到 $\binom{4}{2}=6$ 个候选。它们的 1-子集都在 $L_1$ 中，剪枝不删任何候选。

    $$
    C_2=\{\{A,C\},\{A,D\},\{A,E\},\{C,D\},\{C,E\},\{D,E\}\}
    $$

    - *Counting Step*（扫描数据库）：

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

    **Step 3：Large 3-itemset Generation**

    - *Join Step*（前缀 = 前 1 个项，同前缀的两两连接）：
        - 前缀 A：{A,C}、{A,D}、{A,E} 两两连接，得 {A,C,D}、{A,C,E}、{A,D,E}
        - 前缀 C：只有 {C,E}，没有配对
        - 前缀 D：只有 {D,E}，没有配对

    $$
    C_3=\{\{A,C,D\},\{A,C,E\},\{A,D,E\}\}
    $$

    - *Prune Step*：逐个检查候选的 2-子集是否都在 $L_2$ 中。

    | 候选 | ① | ② | ③ | 结果 |
    |---|---|---|---|---|
    | {A, C, D} | {A, C} ✓ | {A, D} ✓ | {C, D} ✗ | **删除** |
    | {A, C, E} | {A, C} ✓ | {A, E} ✓ | {C, E} ✓ | 保留 |
    | {A, D, E} | {A, D} ✓ | {A, E} ✓ | {D, E} ✓ | 保留 |

    $$
    C_3=\{\{A,C,E\},\{A,D,E\}\}
    $$

    - *Counting Step*：{A, C, E} 出现在 t4、t5，count = 2 ✓。{A, D, E} 出现在 t2、t4，count = 2 ✓。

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

    共 4 + 5 + 2 = 11 个大项集。

### ✍️ 练习 · 2026 HW1 Q1 · 改造 Apriori 挖掘序列模式 (k-sequences) 与 important ratio { #HW26-1-Q1 }

<span class="src src-hw26">2026 HW1 Q1</span> <span class="ans ans-official">有官方解答</span>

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
    **题意**

    - 序列：同一顾客的所有交易按时间排好，每笔交易是一个元素（一个项集）。X 的序列 ⟨{A,B,C}, {D,E}, {G}⟩ 表示先买 A、B、C，后来买 D、E，再后来买 G。
    - 子序列：S 的每个元素依次包含于 S' 的某个元素，且位置严格递增。例如 ⟨{A}, {D}⟩ 是 X 的子序列，{A} ⊆ 第 1 个元素，{D} ⊆ 第 2 个元素，1 < 2。
    - k-序列：所有元素里项的总数为 k。⟨{D, E}⟩ 和 ⟨{D}, {E}⟩ 都是 2-序列，但两者不同。前者要求 D、E 在同一次购物中买，后者要求先买 D、之后另一次再买 E。
    - 支持度：有多少个顾客的序列包含它，每个顾客最多算 1 次。

    ---

    **(a) 官方答案：Yes. It can be adapted.**

    **为什么能改造**：Apriori 的前提是反单调性。若 S 是 S' 的子序列，凡是包含 S' 的顾客也包含 S，所以 support(S) ≥ support(S')。频繁序列的子序列一定频繁，可以照搬 Apriori 的 Join、Prune、Count 框架，只是把"子集"换成"子序列"。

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

    **Step 1：得到 $L_2$**

    单个项的支持度：A（X、Y 都有）2，B 1，C 1，D 2，E 2，F 1，G 2。由反单调性，含 B、C、F 的序列支持度都 ≤ 1，只需在 A、D、E、G 上检查两种形状的 2-序列：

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

    **Step 2：Join**

    官方原文：A sequence $s^{(1)}$ is joined with another sequence $s^{(2)}$ only if the subsequence obtained by dropping the first item in $s^{(1)}$ is identical to the subsequence obtained by dropping the last item in $s^{(2)}$. The resulting candidate is the sequence $s^{(1)}$, concatenated with the last item from $s^{(2)}$. The last item from $s^{(2)}$ can either be joined into the same timestamp element as the last item in $s^{(1)}$ or different timestamp elements depending on the following conditions.

    1. If the last two items in $s^{(2)}$ belong the same timestamp element, then the last item in $s^{(2)}$ is part of the last timestamp element in $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C, D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩.)
    2. If the last two items in $s^{(2)}$ belong to different timestamp elements, then the last item in $s^{(2)}$ becomes a separate timestamp element appended to the end of $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C},{D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩.)

    在本例中逐对检查：

    | $s^{(1)}$ | 去掉第一个项 | $s^{(2)}$ | 去掉最后一个项 | 相同？ | 结果 |
    |---|---|---|---|---|---|
    | ⟨{A}, {D}⟩ | ⟨{D}⟩ | ⟨{D, E}⟩ | ⟨{D}⟩ | ✓ | D、E 在 $s^{(2)}$ 中同一元素，按条件 1 → **⟨{A}, {D, E}⟩** |
    | ⟨{A}, {E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {G}⟩ | ⟨{G}⟩ | 以 G 开头的序列 | — | 无 | — |
    | ⟨{D, E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {x}⟩ | ⟨{x}⟩ | ⟨{A}, {y}⟩ | ⟨{A}⟩ | 仅当 x = A，不存在 | — |

    官方：we obtain one candidate 3-sequence ⟨{A}, {D,E}⟩ (by joining ⟨{A}, {D}⟩ and ⟨{D, E}⟩) after the join step.

    **Step 3：Prune**

    ⟨{A}, {D,E}⟩ 去掉任一个项得到它的三个 2-子序列：去掉 A 得 ⟨{D, E}⟩，去掉 D 得 ⟨{A}, {E}⟩，去掉 E 得 ⟨{A}, {D}⟩。

    官方原文：A candidate k-sequence is pruned if at least one of its (k-1)-sequence is infrequent. For example, ⟨{A}, {D,E}⟩ is a candidate 3-sequence. We need to check whether ⟨{A}, {E}⟩ is a frequent 2-sequence (NOTE: We do not need to check whether ⟨{A}, {D}⟩ and ⟨{D, E}⟩ are frequent 2-sequence because ⟨{A}, {D,E}⟩ was generated from these two frequent sequences). Since ⟨{A}, {E}⟩ is frequent, ⟨{A}, {D,E}⟩ is also considered as a candidate 3-sequence after the prune step.

    **Step 4：Counting**

    扫描两个顾客：X 中 {A} ⊆ 第 1 个元素，{D, E} ⊆ 第 2 个元素 ✓。Y 中 {A} ⊆ {A, F}，{D, E} ⊆ {D, E, G} ✓。support = 2，所以 $L_3=\{\langle\{A\},\{D,E\}\rangle\}$。

    官方：As the support of ⟨{A}, {D,E}⟩ is 2, then it is one of the final results.

    **Step 5**：$L_3$ 只有一个序列，它去掉第一个项是 ⟨{D, E}⟩，去掉最后一个项是 ⟨{A}, {D}⟩，两者不同，无法连接，所以 $C_4=\varnothing$，循环结束（官方：We repeat the process until $L_k$ is an empty set）。

    **官方最后一句**：In our running example, all sequences with support at least 2 are {⟨{A}, {D,E}⟩}.

    按官方算法第 9 行，返回的是各层结果 $L_2\cup L_3$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩, ⟨{A},{D,E}⟩}。

    ---

    **(b) 官方答案：No.** This is because if a k-sequence has its important ratio at least 2, it is not necessarily true that all its sub-sequences have their important ratios at least 2.

    官方反例：

    ```text
    Customer W, Rich = Yes, time 1, items A, B, C
    Customer X, Rich = Yes, time 2, items A, B, C
    Customer Y, Rich = No,  time 3, items A, B, C
    Customer Z, Rich = No,  time 4, items A, B
    ```

    对应序列：W (Yes) ⟨{A, B, C}⟩，X (Yes) ⟨{A, B, C}⟩，Y (No) ⟨{A, B, C}⟩，Z (No) ⟨{A, B}⟩。

    | 序列 | 包含它的 Yes 顾客 | 包含它的 No 顾客 | important ratio |
    |---|---|---|---|
    | ⟨{A, B, C}⟩（3-序列） | W, X → 2 | Y → 1 | 2/1 = **2** ≥ 2 ✓ |
    | ⟨{A, B}⟩（它的子序列） | W, X → 2 | Y, Z → 2 | 2/2 = **1** < 2 ✗ |

    官方原文：Note that ⟨{A, B}⟩ is a subsequence of ⟨{A, B, C}⟩ but the important ratio of ⟨{A, B}⟩ is smaller than the important ratio of ⟨{A, B, C}⟩. Thus, the apriori property is not satisfied. Thus, we cannot adapt the Apriori algorithm.

    **为什么**：important ratio 是两个支持度的比值，不反单调。加入 C 后 No 组的 Z 不再包含它，分母从 2 降到 1，比值从 1 升到 2。若因 ⟨{A, B}⟩ 不满足就剪掉它的超序列，会漏掉 ⟨{A, B, C}⟩。

    ---

    **历年版 (c)（历年作业 HW1 Q1 (A01)）**

    题目原文：

    > **(c) Occurrence-based support.** The support of a sequence $S$ is now redefined to be the total number of all possible occurrences of $S$ across all customers divided by the total number of customers whose sequences are super-sequences of $S$.
    >
    > An occurrence of $S=\langle S_1,S_2,\dots,S_m\rangle$ in a customer with sequence $S'=\langle S'_1,S'_2,\dots,S'_n\rangle$ corresponds to one possible choice of $m$ integers $i_1,i_2,\dots,i_m$ such that $1\le i_1\lt i_2\lt\dots\lt i_m\le n$, $S_j\subseteq S'_{i_j}$ $(j=1,2,\dots,m)$. If $S$ is a subsequence of $S'$, there may be multiple possible choices of these integers, hence multiple possible occurrences.
    >
    > For example, suppose that a customer has sequence $S'=\langle\{A\},\{B\},\{B\},\{C\}\rangle$. The sequence $S=\langle\{A\},\{B\},\{C\}\rangle$ has two possible occurrences in this customer, with index choices $\{1,2,4\}$ and $\{1,3,4\}$.
    >
    > Can the Apriori algorithm be adapted to mining all $k$-sequences with support at least 2, where $k=2,3,4,\dots$, under this new definition of support? If yes, write down the proposed method using the concept of the Apriori algorithm and illustrate your algorithm with the above example. If no, explain the reason.

    **官方答案：No. It cannot be adapted. This is because the Apriori property cannot be satisfied.**

    官方反例：⟨{A}, {B}, {B}, {C}⟩、⟨{A}, {B}⟩、⟨{A}, {B}⟩。

    | 序列 | 每个顾客中的出现次数 | 总出现次数 | 包含它的顾客数 | 新 support |
    |---|---|---|---|---|
    | ⟨{A}, {B}⟩ | 第 1 位 A 配第 2 或第 3 个元素的 B，得 2，第 2、3 位各 1 | 2 + 1 + 1 = 4 | 3 | 4/3 ≈ 1.33 |
    | ⟨{A}, {B}, {C}⟩ | 第 1 位 (1,2,4)、(1,3,4)，得 2，另外两位 0 | 2 | 1 | 2/1 = 2 |

    官方原文：Since the 3-sequence ⟨{A}, {B}, {C}⟩ can be derived from 2-sequence ⟨{A}, {B}⟩ by appending one element at the end (with a new timestamp), and the support of this 3-sequence is larger than the support of this 2-sequence, the Apriori property cannot be satisfied.

    **为什么**：新定义是一个平均数（出现次数 ÷ 顾客数）。序列变长时分子、分母都可能变小，平均数可能变大（1.33 → 2）。超序列满足 support ≥ 2，子序列却不满足，反单调性被打破。

### ✍️ 练习 · 历年作业 HW1 Q2 (A02) · 项集利润 (profit) 与 Apriori 能否改造 { #PHW1-Q2 }

<span class="src src-hwpast">历年作业 HW1 Q2 (A02)</span> <span class="ans ans-official">有官方解答</span>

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
    **判断思路（三问通用）**：Apriori 能用，当且仅当"profit ≥ 50"是反单调的，即项集 S 满足时 S 的任何真子集也满足（等价地，S 不满足时它的任何真超集也不满足）。每一问先看 profit = frequency × f(s) 是否反单调，是则写 Apriori 并演示，否则给出反例，再设计别的算法。

    **frequency 本身是反单调的**：往项集里加一个项，每一行的最小值只会变小或不变，相加后也只会变小或不变。所以关键看 f(s) 随项集变大怎么变。

    ---

    **(a) 官方答案：Yes. The Apriori Algorithm can be adapted.**

    官方原文：The idea is similar to the original Apriori Algorithm learnt in class. However, we use the profit of an itemset in the adapted algorithm instead of the total number of rows containing the itemset in the dataset. The reason why we can follow the framework of the Apriori Algorithm is that we have the following property.

    - if an itemset S has profit >= 50, then any proper subset of S has profit >=50. (Or if an itemset S does not have profit >= 50, then any proper superset of S must not have profit >=50.)

    **为什么这个性质成立**：四个单价都是 10，平均单价 f(s) = 10 对任何项集都一样，于是 profit = 10 × frequency。"profit ≥ 50" 等价于 "frequency ≥ 5"，而 frequency 是反单调的。

    官方算法：

    ```text
    1. L1 ← All items with profit >= 50
    2. k ← 2
    3. while L(k-1) ≠ ∅
         • Ck ← Generate candidates from L1 by Join Step and Prune Step discussed in class
         • Perform a counting step on Ck and obtain Lk
    4. Output ∪_i Li
    ```

    第 3 步应理解为由 $L_{k-1}$ 生成候选，每轮结束后 k ← k + 1。

    官方演示：

    | | frequency | profit |
    |---|---|---|
    | A | 0+3+0+1+6=10 | 10×10=100 |
    | B | 0+4+0+0+0=4 | 4×10=40 |
    | C | 3+0+1+3+0=7 | 7×10=70 |
    | D | 2+0+3+5+0=10 | 10×10=100 |

    So, $L_1$ = {A, C, D}，$C_2$ = {AC, AD, CD}

    B 的 profit 40 < 50 被淘汰。$L_1$ 三个项两两连接得 $C_2$，1-子集都在 $L_1$ 中，剪枝不删。对 $C_2$ 计数，2-项集的 frequency 是每行取两项的最小值再相加，例如 CD = min(3,2) + 0 + min(1,3) + min(3,5) + 0 = 6：

    | | frequency | profit |
    |---|---|---|
    | AC | 0+0+0+1+0=1 | 1×10=10 |
    | AD | 0+0+0+1+0=1 | 1×10=10 |
    | CD | 2+0+1+3+0=6 | 6×10=60 |

    $L_2$ = {CD}，$C_3=\varnothing$。

    AC、AD 的 profit 10 < 50，只剩 CD。$L_2$ 只有一个项集，Join 得不到 3-候选，算法结束。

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

    **为什么**：f 是平均单价。便宜的 C（6）加上贵的 D（12）后，平均单价从 6 升到 9。frequency 虽然从 7 降到 6，乘积反而从 42 升到 54。若照搬 Apriori，第一层就会淘汰 C，CD 根本不会被生成，答案就漏了。

    官方给出的替代算法（枚举所有出现过的项集）：

    ```text
    1. O ← ∅
    2. For each possible itemset S with frequency >=1,
         • Find the profit of S
         • If the profit of S >=50,
              O ← O ∪ {S}
    3. Return O.
    ```

    **演示**：先找 frequency ≥ 1 的项集。B 只出现在第 2 行，那一行 C、D 都是 0，所以含 B 的只有 B 和 AB（第 2 行 min(3,4) = 3）。不含 B 的有 A、C、D、AC、AD、CD 和 ACD（只在第 4 行，min(1,3,5) = 1）。其余 BC、BD、ABC、ABD、BCD、ABCD 的 frequency 为 0。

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

    **(c) 官方答案：No. The Apriori Algorithm cannot be adapted.**

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×(6+4)=60 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    CD 的 profit = 60 ≥ 50，但真子集 C 的 profit = 42 < 50，性质不成立。

    **为什么**：f 是单价之和，项集越大 f 越大，可能抵消甚至超过 frequency 的下降。

    替代算法与 (b) 相同。

    **演示**：frequency ≥ 1 的项集与 (b) 相同，只换单价。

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

## 本章知识点速查 { #summary }

| 量 | 公式 / 规则 |
|---|---|
| support / large itemset | $\text{sup}(X)$ = 含 $X$ 的交易数，large ⇔ sup ≥ minsup |
| 规则 $X\Rightarrow Y$ | sup = $\text{sup}(X\cup Y)$，conf = $\text{sup}(X\cup Y)/\text{sup}(X)$，interesting ⇔ 两者都达标 |
| Property 1 / 2 | large 的真子集必 large / 非 large 的真超集必非 large |
| 非空项集数 / 一个 k-项集的规则数 | $2^m-1$ / $2^k-2$ |

**Apriori**：扫库得 $L_1$，对 k = 2, 3, … 直到候选为空：**Join**（前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$）→ **Prune**（有 (k−1)-子集 ∉ $L_{k-1}$ 则删，不扫库）→ **Count**（扫库一次，≥ minsup 得 $L_k$）。规则：大项集 $I$ 的非空真子集 $X$ 满足 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 则输出 $X\Rightarrow I\setminus X$（不扫库）。

**NP-hardness**：由 Balanced Complete Bipartite Subgraph 归约到 Finding Large J-itemsets：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$。存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集。
