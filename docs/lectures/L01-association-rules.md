# L01 · 关联规则挖掘 (Association Rule Mining)

!!! abstract "历年 Final 考到本章"
    [2019 Q1](../papers/final-2019.md#q1) · [2020 Q2(b) / Q2(d)](../papers/final-2020.md#q2b) · [2022 Q1](../papers/final-2022.md#q1)

## 引言：购物篮分析与"尿布和啤酒" { #sec-1-introduction }

### 超市应用：项 (Item) 与交易 (Transaction) { #s2 }

![L01 Slide 2](../assets/slides/L01/s002.jpg){ .slide loading=lazy }

- **项 (item)**：一种商品。
- **交易 (transaction)**：顾客一次购物买的所有项；只记买没买（0/1），即**购物篮分析 (market basket analysis)**。
- 目标：找出项之间的关联（共现，不是因果）。

!!! tip "考点"
    *An item is a product (an object). A transaction is the set of items bought by a customer in one purchase (a purchase history record). The goal of association rule mining is to find associations between items, e.g., "customers who buy diapers usually also buy beer".*

### 关联规则挖掘的应用领域 { #s6 }

![L01 Slide 6](../assets/slides/L01/s006.jpg){ .slide loading=lazy }

| 应用 | transaction | item |
|---|---|---|
| Supermarket | 一张购物小票 | 商品 |
| Web Mining | 一次浏览会话 | 访问的网页 |
| Medical analysis | 一位病人的病历 | 症状、诊断、用药 |
| Bioinformatics | 一个样本 / 实验条件 | 基因、蛋白质特征 |
| Network analysis（如 DoS 攻击） | 一个时间窗口内的一条连接 | 源 IP、端口、协议标志等 |
| Programming Pattern Finding | 一个函数 / 文件 | 调用的 API |

!!! tip "考点"
    "Give two applications…"：说出应用名并**指明 transaction 和 item**，如 *In web mining, each user session is a transaction and each visited web page is an item; we can find pages that are frequently visited together.*

## 问题定义：项集、支持度、置信度 { #sec-1-problem-definition }

### 交易数据库、项与项集 (Items & Itemsets) { #s8 }

![L01 Slide 8](../assets/slides/L01/s008.jpg){ .slide loading=lazy }

- **Itemset（项集）**：项的集合；**k-itemset** 恰好含 k 个项（如 {B, C} 是 2-itemset）。
- 交易 $t$ **包含 (contains)** 项集 $X$ ⇔ $X\subseteq t$。例：t4 = {A, B, C, D, E} 包含 {A, B, C}；t2 = {A, B, D, E} 不包含 {B, C}。
- $m$ 个项有 $2^m-1$ 个非空项集（$m=5$ 时 31；$m=100$ 时 $\approx 1.27\times 10^{30}$），无法逐一统计。

!!! warning "易错点"
    - 项集无序，但习惯按字典序写（{B, C} 而非 {C, B}），为 Join Step 做准备。
    - k-itemset 的 k 是**项数**，不是交易数或支持度。

### 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets) { #s9 }

![L01 Slide 9](../assets/slides/L01/s009.jpg){ .slide loading=lazy }

**支持度 (support)**：包含 $X$ 的交易个数。**大项集 / 频繁项集 (large / frequent itemset)**：support ≥ 阈值（如 3），两词同义。

$$
\text{sup}(X)=\left\lvert\{\,t\in D\mid X\subseteq t\,\}\right\rvert
$$

| 项集 | 包含它的交易 | 支持度 | 阈值 3 下 large？ |
|---|---|---|---|
| $\{A\}$ | t1, t2, t4 | 3 | ✓ |
| $\{B\}$ | t2, t3, t4, t5 | 4 | ✓ |
| $\{B,C\}$ | t3, t4, t5 | 3 | ✓（等于阈值也算） |
| $\{A,B,C\}$ | t4 | 1 | ✗ |
| $\{B,C,D\}$ | t4 | 1 | ✗ |

**"f-frequent itemset of size J"**：含 J 个项、支持度至少为 f。例：{B, C} 是 3-frequent itemset of size 2。

!!! warning "易错点"
    - 本课 support 是**计数**；题目给比例（如 60%）要先换算：$60\%\times 5=3$ 笔。
    - "≥ threshold" 含等号。
    - $\text{sup}(\{B,C\})$ 不能由 $\text{sup}(\{B\})$、$\text{sup}(\{C\})$ 推出，必须回数据里数。

!!! tip "考点"
    *The support of an itemset X is the number of transactions in the database that contain X (i.e., contain all items of X). An itemset is large (or frequent) if its support is at least a given threshold (minimum support).*

### 规则 \{B, C\} → E 的支持度与置信度 { #s10 }
<span id="s11"></span>

![L01 Slide 11](../assets/slides/L01/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10 页原图（逐步展示）"
    ![L01 Slide 10](../assets/slides/L01/s010.jpg){ .slide loading=lazy }

**规则** $X\Rightarrow Y$：$X$、$Y$ 非空且 $X\cap Y=\emptyset$；$X$ 为前件 (antecedent)，$Y$ 为后件 (consequent)。

$$
\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y),\qquad \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
$$

!!! example "手算：{B, C} ⇒ E"
    $\{B,C,E\}$ 只出现在 t4、t5，故 $\text{sup}(\{B,C\}\Rightarrow\{E\})=2$；$\text{sup}(\{B,C\})=3$（t3、t4、t5）。

    $$
    \text{conf}(\{B,C\}\Rightarrow\{E\})=\frac{\text{sup}(\{B,C,E\})}{\text{sup}(\{B,C\})}=\frac{2}{3}\approx 66.7\%
    $$

!!! warning "易错点"
    - $\text{sup}(X\cup Y)$：交易须**同时**含 $X$ 和 $Y$ 的所有项，不是"含 $X$ 或 $Y$"。
    - 置信度分母是**前件** $\text{sup}(X)$，不是 $\text{sup}(Y)$ 或 $N$。

### 规则 B → C 的支持度与置信度 { #s12 }
<span id="s13"></span>

![L01 Slide 13](../assets/slides/L01/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 12 页原图（逐步展示）"
    ![L01 Slide 12](../assets/slides/L01/s012.jpg){ .slide loading=lazy }

!!! example "手算：B ⇒ C 与 C ⇒ B"
    $\text{sup}(\{B\}\Rightarrow\{C\})=\text{sup}(\{B,C\})=3$，$\text{sup}(\{B\})=4$：

    $$
    \text{conf}(\{B\}\Rightarrow\{C\})=\frac{\text{sup}(\{B,C\})}{\text{sup}(\{B\})}=\frac{3}{4}=75\%,\qquad
    \text{conf}(\{C\}\Rightarrow\{B\})=\frac{\text{sup}(\{B,C\})}{\text{sup}(\{C\})}=\frac{3}{3}=100\%
    $$

**支持度对称，置信度不对称**（分母是各自的前件）。

!!! tip "考点"
    - *The confidence of a rule X ⇒ Y is sup(X ∪ Y) / sup(X), i.e., the fraction of the transactions containing X that also contain Y. It estimates the conditional probability P(Y | X).*
    - 判断题 "sup(X ⇒ Y) = sup(Y ⇒ X)"：True；"conf(X ⇒ Y) = conf(Y ⇒ X)"：False in general。

### ✍️ 练习 · 2026 课堂练习（11 Sept）· supp(\{B,C\}) ≥ 3 能推出 supp(\{B\}) ≥ 3 吗？ { #EX26-11Sept-1 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[规则 \{B, C\} → E 的支持度与置信度](#s10)、[规则 B → C 的支持度与置信度](#s12)、[性质 1：大项集的（真）子集一定是大项集](#s23)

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

    **Step 1–2**：supp({B, C}) ≥ 3 ⇒ 至少 3 行 B、C 同为 1，这些行的 B 都是 1；其他行还可能单独有 B，只会更多。因此

    $$
    \text{supp}(\{B\})\ge\text{supp}(\{B,C\})\ge 3
    $$

    **Step 3：推广到一般情形。** 若 $X\subseteq Y$，每笔含 $Y$ 的交易一定含 $X$，所以 $\text{supp}(X)\ge\text{supp}(Y)$。这就是支持度的**反单调性 (anti-monotonicity)**，也正是后面 [性质 1：大项集的（真）子集一定是大项集](#s23) Property 1 的依据："If an itemset S is large, then any proper subset of S must be large."

    **用途**：{B, C} 大 ⇒ {B} 大，所以两步法 Step 2 算置信度的分母 supp({B}) 在 Step 1 已算好，不用再扫库（见 [EX26-11Sept-2](#EX26-11Sept-2)）。

    **考场标准答法（English）**：*Yes. Every transaction that contains {B, C} also contains {B}, so supp({B}) ≥ supp({B, C}) ≥ 3. In general, if X ⊆ Y then supp(X) ≥ supp(Y) (the anti-monotone property of support).*

!!! warning "易错点"
    - 反过来**不成立**：课件数据中 supp({B}) = 4，但 supp({B, D}) = 2。

### 问题定义：找出所有"有趣"的关联规则（两步法） { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

**Interesting 规则**：同时满足 **Support ≥ 阈值（如 3）且 Confidence ≥ 阈值（如 50%）**。例：$\{B,C\}\Rightarrow\{E\}$ conf 66.7% 但 sup 2 ✗；$\{B\}\Rightarrow\{C\}$ sup 3、conf 75% ✓。

**两步法**：**Step 1** 找所有 large 项集；**Step 2** 从大项集生成 confidence ≥ minconf 的规则。

- 规则支持度 = $\text{sup}(X\cup Y)$，所以 interesting 规则必来自某个大项集，Step 1 不漏。
- 由 [性质 1](#s23)，前件 $X\subset X\cup Y$ 也是大项集，其支持度 Step 1 已算好 → Step 2 只查表做除法，**不扫库**；昂贵的是 Step 1。

**Step 2 做法**：对每个大项集 $I$（$\lvert I\rvert\ge 2$）的每个非空真子集 $X$，若

$$
\text{conf}=\frac{\text{sup}(I)}{\text{sup}(X)}\ge\text{minconf}
$$

则输出 $X\Rightarrow I\setminus X$。一个 $k$-项集产生 $2^k-2$ 条候选规则。

!!! tip "考点"
    - *An association rule X ⇒ Y is interesting if sup(X ∪ Y) ≥ minsup and conf(X ⇒ Y) ≥ minconf.*
    - *Step 1: find all large itemsets (support ≥ minsup). Step 2: for each large itemset, generate rules whose confidence ≥ minconf.*
    - 高置信度但低支持度的规则**不是** interesting rule。

!!! quote "2026 课上老师补充（11 Sept）：朴素方法 (Naive / Straightforward Approach)"
    数据库 {A,B,C}、{B,C}、{B,C}、{A,B}，求 supp ≥ 3 且 conf ≥ 50% 的规则。

    - Step 1: enumerate all possible rules；Step 2: compute supp. and conf. of each rule；Step 3: extract rules with supp ≥ 3 and conf. ≥ 50%。
    - 结果 **S0** = {B→C（75%）, C→B（100%）}；含 A 的规则 supp ≤ 2。
    - **缺点**：规则数约 $3^m$（每个项在左、右或不出现）→ 两步法。

### ✍️ 练习 · 2026 课堂练习（11 Sept）· 证明两步法正确：S2 = S0 { #EX26-11Sept-2 }

<span class="src src-ex26">2026 课堂练习（11 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[规则 \{B, C\} → E 的支持度与置信度](#s10)、[规则 B → C 的支持度与置信度](#s12)、[问题定义：找出所有"有趣"的关联规则（两步法）](#s14)、[性质 1：大项集的（真）子集一定是大项集](#s23)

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
    **思路**：先证 $S_2\subseteq S_0$，再证 $S_0\subseteq S_2$。证明计划：

    - ① Claim 1: $S_2\subseteq S_0$ ← "For each rule in S2, it is in S0"
    - ② Claim 2: $S_0\subseteq S_2$ ← "For each rule in S0, it is in S2"

    以规则 B → C 作代表，对任何规则论证完全一样。

    **本例验证**：支持度 A 2、B 4、C 3、{A,B} 2、{A,C} 1、{B,C} 3、{A,B,C} 1 ⇒ S1 = {{B}:4, {C}:3, {B,C}:3}；Step 2 只有两对：({B}, {B,C}) 得 3/4 = 75%，({C}, {B,C}) 得 3/3 = 100%，所以 S2 = {B→C, C→B} = S0。

    **Claim 1：For each rule (e.g. B→C) in S2, it is in S0.**

    - "Since B → C is in S2, conf(B → C) ≥ 50%"
    - "The remaining question is whether B → C (in S2) has its supp. ≥ 3"
    - "Since B → C is in S2, we know that we have to calculate $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$ in Step (\*)"
    - "In other words, {B, C} and {B} are in S1, which means that supp({B, C}) ≥ 3 and supp({B}) ≥ 3"
    - "Since supp(B → C) = supp({B, C}), supp(B → C) ≥ 3"
    - 两个条件都满足，所以 B → C ∈ S0。

    **Claim 2：For each rule (e.g. B→C) in S0, it is in S2.**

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
    - 必须双向：Claim 1 说明没多出规则，Claim 2 说明没漏规则。
    - Claim 2 关键一句：由 Property 1，**左边 X 也在 S1 里**。
    - 格式：先写两个 Claim，每个以 "For each … in A, it is in B" 开头，逐句给理由。

## NP-hardness：为什么"找大项集"本质上很难 { #sec-1-np-hardness }

### 把 Step 1 改写成"对每个 J 找大 J-项集" { #s16 }

![L01 Slide 16](../assets/slides/L01/s016.jpg){ .slide loading=lazy }

Step 1 改写为：**to find all "large" J-itemsets for each positive integer J**。只对某一个 J 找就已很难，Step 1 只会更难。

### 判定问题：Finding Large J-itemsets { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

- **INSTANCE**：Given a database of transaction records（外加整数 f、J）。
- **QUESTION**：Is there an **f-frequent itemset of size J**?

属于 NP：给定一个 J-项集，扫一遍库即可多项式时间验证支持度 ≥ f；难在**找**（$\binom{m}{J}$ 个候选）。

!!! warning "易错点"
    f 是**支持度门槛**，J 是**项数**："3-frequent itemset of size 2" = 支持度 3、含 2 个项。

### 已知的 NP 完全问题：平衡完全二分子图 (Balanced Complete Bipartite Subgraph) { #s18 }

![L01 Slide 18](../assets/slides/L01/s018.jpg){ .slide loading=lazy }

**已知 NP-complete**，作为归约起点：

- **INSTANCE**：Bipartite graph $G=(V,E)$, positive integer $K\le\lvert V\rvert$.
- **QUESTION**：Are there two disjoint subsets $V_1,V_2\subseteq V$ such that $\lvert V_1\rvert=\lvert V_2\rvert=K$ and such that, for each $u\in V_1$ and each $v\in V_2$, $\{u,v\}\in E$?

即找一个 $K_{K,K}$（两边各 K 个点、两两有边的完全二分子图）。

### 归约：把图问题变成项集问题 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

- For each vertex in $V_1$, create a **transaction**；
- For each vertex in $V_2$, create an **item**；
- For each edge $(u,v)$, create a purchase of item $v$ in transaction $u$；
- $f\leftarrow K$，$J\leftarrow K$。
- 问题变成：**Is there a K-frequent itemset of size K?**

!!! warning "符号提醒"
    这里 $V_1$、$V_2$ 指二分图的**两边**（例中右边 {E, F, G, H} 当交易、左边 {A, B, C, D} 当项），不是 QUESTION 中要找的两个 K 元子集。

| 交易 | A | B | C | D |
|---|---|---|---|---|
| E | 1 | 1 | 1 | 0 |
| F | 1 | 1 | 1 | 1 |
| G | 1 | 1 | 1 | 0 |
| H | 0 | 0 | 1 | 0 |

!!! example "手算：K = 3"
    3-项集中只有 $\{A,B,C\}$ 支持度为 3（E、F、G），其余 $\{A,B,D\}$、$\{A,C,D\}$、$\{B,C,D\}$ 都只在 F 中（支持度 1）。答案 **Yes**，对应完全二分子图 {E, F, G} × {A, B, C}。

构造是多项式时间：建表最多 $O(\lvert V\rvert^2)$ 步。

### 结论：Finding Large K-itemsets 是 NP-hard { #s20 }

![L01 Slide 20](../assets/slides/L01/s020.jpg){ .slide loading=lazy }

- It is easy to verify that solving the problem **Finding Large K-itemsets** is equal to solving problem **Balanced Complete Bipartite Subgraph**（$J\leftarrow K$，故称 K-itemsets）。
- 结论：**Finding Large K-itemsets is NP-hard.**

!!! example "证明：存在 K×K 完全二分子图 ⇔ 存在支持度 ≥ K 的 K-项集"
    **(⇒)** 设交易侧 $K$ 个点 $T$ 与项侧 $K$ 个点 $I$ 两两有边，则 $T$ 中每笔交易都买了 $I$ 的所有项，$\text{sup}(I)\ge K$。

    **(⇐)** 设 $\lvert I\rvert=K$、$\text{sup}(I)\ge K$，任取 $K$ 笔含 $I$ 的交易为 $T$。对任意 $u\in T$、$v\in I$，$u$ 买了 $v$，即有边 $\{u,v\}$，故 $T$、$I$ 构成 $K_{K,K}$。

转换多项式时间且答案相同，若 Finding Large K-itemsets 有多项式算法，则已知 NP-complete 问题也有 → NP-hard；又属于 NP（[判定问题](#s17)），故 **NP-complete**。

### 证明一个问题 P 是 NP-hard 的通用三步法 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

- **Step 1**：Find an existing NP-complete problem (e.g., complete bipartite graph).
- **Step 2**：Transform this NP-complete problem **to P** (in polynomial-time).
- **Step 3**：Show that solving the "transformed" problem is equal to solving "original" NP-complete problem.

| 步骤 | 本讲 |
|---|---|
| Step 1 | Balanced Complete Bipartite Subgraph |
| Step 2 | 一侧顶点 → 交易，另一侧 → 项，边 → 购买，$f\leftarrow K$，$J\leftarrow K$ |
| Step 3 | 存在 $K_{K,K}$ ⇔ 存在 K-frequent itemset of size K |

!!! warning "易错点"
    - **方向**：已知难题 → P（若 P 容易则已知难题也容易，矛盾）。反过来只能说明 P 不比它难。
    - 转换必须是**多项式时间**；Step 3 须证**双向**（Yes ⇔ Yes）。
    - NP-complete 还需证明 P 本身属于 NP。

!!! tip "考点"
    *To prove that P is NP-hard: (1) pick a known NP-complete problem Q; (2) give a polynomial-time transformation from any instance of Q to an instance of P; (3) show that the Q instance is a yes-instance iff the transformed P instance is. For large itemset mining, Q is balanced complete bipartite subgraph: vertices on one side become transactions, the other side become items, edge (u, v) means transaction u contains item v, and f = J = K.*

## Apriori 的两条性质 { #sec-1-apriori-properties }

### 性质 1：大项集的（真）子集一定是大项集 { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

**Property 1：If an itemset S is large, then any proper subset of S must be large.** 例：{B, C}（3）large ⇒ {B}（4）、{C}（3）large。

**证明**：设 $T\subseteq S$，含 $S$ 的交易必含 $T$：

$$
\{t\mid S\subseteq t\}\subseteq\{t\mid T\subseteq t\}\quad\Rightarrow\quad\text{sup}(T)\ge\text{sup}(S)\ge\text{minsup}
$$

### 性质 2：非大项集的（真）超集一定不是大项集 { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

**Property 2：If an itemset S is NOT large, then any proper superset of S must NOT be large.** 例：{B, C, E}（2）不 large ⇒ 它的 $2^{5-3}-1=3$ 个真超集 {A, B, C, E}、{B, C, D, E}、{A, B, C, D, E} 都不用数。

性质 2 是性质 1 的**逆否命题**；直接看：$S\subseteq U\Rightarrow\text{sup}(U)\le\text{sup}(S)\lt\text{minsup}$。

### 两条性质汇总 { #s25 }

![L01 Slide 25](../assets/slides/L01/s025.jpg){ .slide loading=lazy }

| 性质 | 用在哪 | 作用 |
|---|---|---|
| Property 1 | Join Step 正确性；Step 2 不扫库 | 只用 $L_{k-1}$ 拼候选**不漏**大 k-项集 |
| Property 2 | Prune Step | 有一个 (k−1)-子集不在 $L_{k-1}$ 就**直接删**，不用数 |

!!! warning "易错点：两条性质都不能反过来用"
    - ✗"子集都 large ⇒ 超集 large"：{A}（3）、{B}（4）large，但 {A, B} 只有 2。所以剪枝后**仍要计数**。
    - ✗"超集不 large ⇒ 子集不 large"：{B, C, E} 不 large，但 {B, C} large。

!!! tip "考点"
    - "Prove that if an itemset is large, all its subsets are large." *For any T ⊆ S, every transaction containing S also contains T, so sup(T) ≥ sup(S) ≥ minsup.*
    - Property 2 is the contrapositive of Property 1（True）。

## Apriori 算法 { #sec-1-apriori-algorithm }

### 第一层：统计单个项，得到 L1 { #s27 }
<span id="s28"></span>

![L01 Slide 28](../assets/slides/L01/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（逐步展示）"
    ![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

扫描一遍，计数 A 3、B 4、C 3、D 3、E 3，全部 ≥ 3：$L_1=\{\{A\},\{B\},\{C\},\{D\},\{E\}\}$。

**记号**：$L_k$ = 大 k-项集的集合（两层大括号）；$C_k$ = 候选 k-项集 (candidate k-itemsets) 的集合。

### Apriori 的整体流程：候选生成 → 计数 → 下一层 { #s29 }
<span id="s30"></span>

![L01 Slide 30](../assets/slides/L01/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（逐步展示）"
    ![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

**流程**：$L_1$ →（Candidate Generation = **Join Step + Prune Step**）→ $C_2$ →（"Large" Itemset Generation = **Counting Step**）→ $L_2$ → $C_3$ → $L_3$ → …

**逐层 (level-wise)**：用 $L_{k-1}$ 生成 $C_k$，扫库计数得 $L_k$。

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

$L_k\subseteq C_k$（$C_k$ 未计数，$L_k$ 已确认）；每层扫描一次数据库。

**本数据**：$L_1$（5 个）→ $C_2$（10 个）→ $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$ → Join 得 {B, C, E}，被剪枝 → $C_3=\emptyset$ → 停止。

### 连接步的直观想法 { #s32 }

![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }

{B, C}、{B, E} ∈ $L_2$（第一项相同）⇒ {B, C, E} **可能** large，放进 $C_3$。这只是必要条件（实际 $\text{sup}(\{B,C,E\})=2\lt 3$），还要过剪枝和计数。

### 连接步的形式化（SQL 写法） { #s33 }

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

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

项集内按字典序排好。取 $p,q\in L_{k-1}$，若**前 k−2 项相同**且 **$p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$**，输出 $p$ 的全部项加 $q$ 的最后一项。

- 前 k−2 项相同：保证 $p\cup q$ 恰有 k 个项。
- 严格小于：同一对只拼一次，且不与自己拼。

!!! example "手算：本数据上的 Join"
    **k = 2**：无前缀条件，任意两项都拼，得 $\binom{5}{2}=10$ 个：$C_2$ = {AB, AC, AD, AE, BC, BD, BE, CD, CE, DE}。

    **k = 3**：$L_2=\{AD, BC, BE\}$。前缀 A 只有 AD，无法配对；前缀 B 的 BC + BE（C < E）得 BCE。Join 后 $C_3=\{BCE\}$。

**Join 不漏（完备性）**：设 $c=\{i_1\lt i_2\lt\cdots\lt i_k\}$ 是大 k-项集。由性质 1，它的两个 (k−1)-子集

$$
p=\{i_1,\ldots,i_{k-2},i_{k-1}\},\qquad q=\{i_1,\ldots,i_{k-2},i_k\}
$$

都在 $L_{k-1}$ 中，前 k−2 项相同且 $i_{k-1}\lt i_k$，Join 一定输出 $c$。

!!! warning "易错点"
    - **不是**"并起来有 k 项就拼"：BC 与 CE 第一项不同，**不拼**（BCE 已由 BC + BE 生成）。
    - 若 $L_2$ 只有 {BC, CE}，BCE 不会生成，这是对的：BE 不 large，BCE 不可能 large。
    - "Join 后的 $C_k$" 是剪枝前的结果，答题时两者分开写清楚。

!!! quote "2026 课上老师补充（12 Sept）：前缀 (prefix)"
    **(k−1)-项集的前缀 = 前 k−2 个项**：{A, B} 的 prefix 是 A，{A, B, C} 的 prefix 是 {A, B}。where 条件即 **p、q 前缀相同**：

    > (My) Approach: if these two itemsets have the same prefix, we will generate the candidate.

### 剪枝步的直观想法 { #s34 }

![L01 Slide 34](../assets/slides/L01/s034.jpg){ .slide loading=lazy }

{C, E} 不 large（$\text{sup}=2\lt 3$）⇒ 由性质 2，{B, C, E} 不用数直接从 $C_3$ 剪掉。某层候选被剪光，就省掉这层扫库。

### 剪枝步的伪代码 { #s35 }

![L01 Slide 35](../assets/slides/L01/s035.jpg){ .slide loading=lazy }

```text
forall itemsets c ∈ Ck (from Join Step) do
    for all (k-1)-subsets s of c do
        if (s not in L(k-1)) then
            delete c from Ck
```

!!! example "手算：对 BCE 执行 Prune（k = 3）"
    2-子集 BC ✓、BE ✓、CE ✗（不在 $L_2=\{AD,BC,BE\}$）→ 删除 BCE，$C_3=\emptyset$。

- k-项集有 k 个 (k−1)-子集；拼出它的 $p$、$q$ 已在 $L_{k-1}$，只需查其余 k−2 个。
- **k = 2 时 Prune 不删任何候选**。
- 剪枝只查表 $L_{k-1}$，不扫库。

!!! tip "考点"
    *Prune step: for each candidate c in $C_k$, if any (k−1)-subset of c is not in $L_{k-1}$, remove c from $C_k$. This is correct because of Property 2 (anti-monotonicity): if a subset of c is not large, c cannot be large.*

!!! quote "2026 课上老师补充（12 Sept）：假想例子——连接与剪枝到 C4"
    假想 $L_3=\{\{A,B,C\},\{A,B,E\}\}$，前缀都是 "A, B"。

    - **Join**：C < E，得 $C_4=\{\{A,B,C,E\}\}$。
    - **Prune**：3-子集 ① {A, B, C} ✓ ② {A, B, E} ✓ ③ {A, C, E} ✗ ④ {B, C, E} ✗ → 删除，$C_4=\{\ \}$。

    **要点**：Join 只保证拿来连接的 ①、② 是大的，其余子集须靠 Prune 检查。

### ✍️ 练习 · 2026 课堂练习（12 Sept）· 连接步：按前缀连接 vs 按公共项连接 { #EX26-12Sept-2 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[连接步的直观想法](#s32)、[连接步的直观想法](#s32)、[连接步的形式化（SQL 写法）](#s33)、[剪枝步的直观想法](#s34)、[剪枝步的伪代码](#s35)

!!! question "题目"
    - **My Approach**: if these two itemsets have the same prefix, we will generate the candidate.
    - **Your Approach** (for 2-itemsets): if these two itemsets have a common item, we will generate the candidate.

    Example: $L_2=\{\{A,E\},\{C,E\}\}$. Compute $C_3$ (after the Join Step) and $C_3'$ (after the Prune Step) under both approaches, and show that

    - Claim 1: $C_3^{(my)}\subseteq C_3^{(your)}$
    - Claim 2: $C_3'^{(my)}=C_3'^{(your)}$

??? success "分步解析与答案"
    **官方答案**

    $L_2=\{\{A,E\},\{C,E\}\}$（前缀分别是 A 和 C）

    | | Join Step 后 | Prune Step 后 |
    |---|---|---|
    | My Approach（同前缀才连） | $C_3^{(my)}=\{\ \}$ | $C_3'^{(my)}=\{\ \}$ |
    | Your Approach（有公共项就连） | $C_3^{(your)}=\{\{A,C,E\}\}$ | $C_3'^{(your)}=\{\ \}$ |

    Your Approach 的剪枝检查：{A, C, E} → ① {A, C} ✗　② {A, E} ✓　③ {C, E} ✓，有一个子集不在 $L_2$ 中，删除。

    **证明两个 Claim（一般情形）：**

    *Claim 1：$C_3^{(my)}\subseteq C_3^{(your)}$。* 若 p、q 前缀相同（对 2-项集就是第一个项相同），它们就**有公共项**，Your Approach 也会连接它们，得到同一个候选。所以 My Approach 生成的每个候选，Your Approach 也会生成。反之不然：本例的 {A, C, E} 只有 Your Approach 生成。

    *Claim 2：$C_3'^{(my)}=C_3'^{(your)}$。*

    - ($\subseteq$) 由 Claim 1，My 的候选都是 Your 的候选，而两种方法的剪枝标准完全相同（子集是否都在 $L_2$ 中）。所以 My 中留下来的候选，在 Your 中也会留下来。
    - ($\supseteq$) 设 $c=\{c_1\lt c_2\lt c_3\}$ 在 Your 的剪枝后留了下来，那么它的所有 2-子集都在 $L_2$ 中，特别地 $\{c_1,c_2\}$ 与 $\{c_1,c_3\}$ 都在 $L_2$ 中。这两个项集前缀都是 $c_1$，且 $c_2\lt c_3$，满足 [连接步的形式化（SQL 写法）](#s33) 的连接条件，My Approach 一定会生成 $c$。它的子集全在 $L_2$ 中，也能通过剪枝，所以 $c\in C_3'^{(my)}$。

    **结论**：按前缀连接产生的候选**更少**（省去了注定被剪掉的候选，少做无用功），但剪枝之后**一个都不少**。这就是课件采用前缀连接的原因。

    **考场标准答法（English）**：*Under my approach (same prefix), {A, E} and {C, E} have different prefixes (A and C), so $C_3=\varnothing$ and $C_3'=\varnothing$. Under your approach (a common item), {A, E} and {C, E} share E, so $C_3=\{\{A,C,E\}\}$; in the prune step its subset {A, C} is not in $L_2$, so it is removed and $C_3'=\varnothing$. In general, two itemsets with the same prefix always share a common item, so $C_3^{(my)}\subseteq C_3^{(your)}$. After pruning, any surviving candidate {c1, c2, c3} has {c1, c2} and {c1, c3} in $L_2$, which share the prefix c1 and are joined by my approach; hence $C_3'^{(my)}=C_3'^{(your)}$. The prefix join generates fewer candidates but loses nothing after pruning.*

!!! warning "易错点"
    - "前缀"是排序后的**前 k−2 个项**，不是任意公共项：{A, E} 与 {C, E} **不连接**。
    - Join 后的 $C_3$ 与 Prune 后的 $C_3'$ 分开答。

### 计数步 (Counting Step) { #s37 }

![L01 Slide 37](../assets/slides/L01/s037.jpg){ .slide loading=lazy }

- For each itemset c in $C_k$：obtain the count of c (from the database)；If the count of c is smaller than a given threshold, remove it from $C_k$；
- The remaining itemsets in $C_k$ correspond to $L_k$。

实现：**扫一遍库**，每笔交易 $t$ 把 $C_k$ 中被 $t$ 包含的候选各加 1（原论文用 hash tree 加速，本课不要求）。

!!! example "手算：Counting Step 求 L2（阈值 3）"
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

    所以 $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$。

!!! example "把 Apriori 在本讲数据上完整跑一遍（minsup = 3，minconf = 50%）"
    **Step 1**：$L_1=\{A,B,C,D,E\}$ → $C_2$ 10 个（Prune 不删）→ $L_2=\{AD,BC,BE\}$ → Join 得 BCE，CE ∉ $L_2$ 被剪 → $C_3=\emptyset$，**不需第 3 次扫描**。共 5 + 3 = 8 个大项集。

    **Step 2：生成规则**（每个 2-项集产生 $2^2-2=2$ 条）：

    | 大项集 | 规则 | 置信度计算 | ≥ 50%？ |
    |---|---|---|---|
    | $\{A,D\}$（sup 3） | $A\Rightarrow D$ | $3/\text{sup}(A)=3/3=100\%$ | ✓ |
    | | $D\Rightarrow A$ | $3/\text{sup}(D)=3/3=100\%$ | ✓ |
    | $\{B,C\}$（sup 3） | $B\Rightarrow C$ | $3/\text{sup}(B)=3/4=75\%$ | ✓ |
    | | $C\Rightarrow B$ | $3/\text{sup}(C)=3/3=100\%$ | ✓ |
    | $\{B,E\}$（sup 3） | $B\Rightarrow E$ | $3/\text{sup}(B)=3/4=75\%$ | ✓ |
    | | $E\Rightarrow B$ | $3/\text{sup}(E)=3/3=100\%$ | ✓ |

    6 条全部 interesting；分母直接查 $L_1$ 计数，**不扫库**。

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
    - 手算格式：每层写 **Join 结果 → Prune 删了谁（哪个子集不在 $L_{k-1}$）→ 各候选计数 → $L_k$**，直到候选为空。
    - *Counting step: scan the database once to count the support of every candidate in $C_k$; candidates below the threshold are removed; the rest form $L_k$. Apriori needs one database scan per level.*
    - Apriori 两大缺点（[L02](L02-fp-tree.md#s3)）：候选集可能很大；反复扫库。

### ✍️ 练习 · 2026 课堂练习（12 Sept）· In-class Exercise 1 Q1：Apriori 求 L1, C2, L2, C3, L3, C4 { #EX26-12Sept-1 }

<span class="src src-ex26">2026 课堂练习（12 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[第一层：统计单个项，得到 L1](#s27)、[Apriori 的整体流程：候选生成 → 计数 → 下一层](#s29)、[连接步的形式化（SQL 写法）](#s33)、[剪枝步的伪代码](#s35)、[计数步 (Counting Step)](#s37)、[性质 1：大项集的（真）子集一定是大项集](#s23)、[性质 2：非大项集的（真）超集一定不是大项集](#s24)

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

    **Step 1：数单个项，得到 $L_1$**（[第一层：统计单个项，得到 L1](#s27)）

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

    - *Counting Step*（扫描数据库，[计数步 (Counting Step)](#s37)）：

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

    - *Join Step*（[连接步的形式化（SQL 写法）](#s33)，前缀 = 前 1 个项）：
        - 前缀 A：{A,C}、{A,D}、{A,E} 两两连接，得 {A,C,D}、{A,C,E}、{A,D,E}；
        - 前缀 C：只有 {C,E}，没有配对；
        - 前缀 D：只有 {D,E}，没有配对。

    $$
    C_3=\{\{A,C,D\},\{A,C,E\},\{A,D,E\}\}
    $$

    - *Prune Step*（[剪枝步的伪代码](#s35)）：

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

    **考场标准答法（English）**：*$L_1$ = {{A},{C},{D},{E}} (B has count 0). $C_2$ = {AC, AD, AE, CD, CE, DE} with counts 2, 3, 3, 1, 2, 2, so $L_2$ = {AC, AD, AE, CE, DE}. Join step: $C_3$ = {ACD, ACE, ADE}. Prune step: ACD is removed because its subset CD is not in $L_2$, so $C_3$ = {ACE, ADE}. Counting: both have count 2, so $L_3$ = {ACE, ADE}. Join step: ACE and ADE do not share the same first two items, so $C_4=\varnothing$ and the algorithm stops. All large itemsets are $L_1\cup L_2\cup L_3$.*

!!! warning "易错点"
    - 只连**前缀相同**的项集：{C, E} 与 {D, E} 不连。
    - 写出剪枝理由："{A, C, D} is pruned because its subset {C, D} is not large."
    - 结尾写出 $C_4=\varnothing$ 并给出全部大项集的并集。

### ✍️ 练习 · 2026 HW1 Q1 · 改造 Apriori 挖掘序列模式 (k-sequences) 与 important ratio { #HW26-1-Q1 }

<span class="src src-hw26">2026 HW1 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[性质 1：大项集的（真）子集一定是大项集](#s23)、[性质 2：非大项集的（真）超集一定不是大项集](#s24)、[两条性质汇总](#s25)、[Apriori 的整体流程：候选生成 → 计数 → 下一层](#s29)、[连接步的形式化（SQL 写法）](#s33)、[剪枝步的伪代码](#s35)、[计数步 (Counting Step)](#s37)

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
    **概念**

    - **序列 (sequence)**：把同一个顾客的所有交易**按时间排好**，每笔交易是一个"元素 (element)"，即一个项集。X 的序列 ⟨{A,B,C}, {D,E}, {G}⟩ 表示"先买 A、B、C，后来买 D、E，再后来买 G"。
    - **子序列 (subsequence)**：S 的每个元素要依次"塞进" S' 的某个元素里，而且塞进去的位置**严格递增**（$i_1\lt i_2\lt\cdots$）。例如 ⟨{A}, {D}⟩ 是 X 的子序列：{A} ⊆ 第 1 个元素，{D} ⊆ 第 2 个元素，位置 1 < 2。
    - **k-序列**：所有元素里项的总个数为 k。⟨{D, E}⟩ 和 ⟨{D}, {E}⟩ 都是 2-序列，但它们**不同**：前者要求 D、E 在**同一次**购物中买，后者要求先买 D、**之后另一次**再买 E。
    - **支持度**：有多少个**顾客**的序列包含它（每个顾客最多算 1 次）。
    - Apriori 能用的前提是**反单调性**：若 S 是 S' 的子序列，则 support(S) ≥ support(S')。因为凡是包含 S' 的顾客也一定包含 S。这与 [两条性质汇总](#s25) 的 Property 1/2 一模一样，只是把"子集"换成了"子序列"。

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

    **Step 1：得到 $L_2$**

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

    **Step 2：Join（[连接步的形式化（SQL 写法）](#s33) 的序列版）**

    官方原文：A sequence $s^{(1)}$ is joined with another sequence $s^{(2)}$ only if the subsequence obtained by dropping the first item in $s^{(1)}$ is identical to the subsequence obtained by dropping the last item in $s^{(2)}$. The resulting candidate is the sequence $s^{(1)}$, concatenated with the last item from $s^{(2)}$. The last item from $s^{(2)}$ can either be joined into the same timestamp element as the last item in $s^{(1)}$ or different timestamp elements depending on the following conditions.

    1. If the last two items in $s^{(2)}$ belong the same timestamp element, then the last item in $s^{(2)}$ is part of the last timestamp element in $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C, D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩.)
    2. If the last two items in $s^{(2)}$ belong to different timestamp elements, then the last item in $s^{(2)}$ becomes a separate timestamp element appended to the end of $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C},{D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩.)

    在本例中逐对检查：

    | $s^{(1)}$ | 去掉第一个项 | $s^{(2)}$ | 去掉最后一个项 | 相同？ | 结果 |
    |---|---|---|---|---|---|
    | ⟨{A}, {D}⟩ | ⟨{D}⟩ | ⟨{D, E}⟩ | ⟨{D}⟩ | ✓ | D、E 在 $s^{(2)}$ 中同一元素 → 规则 1 → **⟨{A}, {D, E}⟩** |
    | ⟨{A}, {E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {G}⟩ | ⟨{G}⟩ | 以 G 开头的序列 | — | 无 | — |
    | ⟨{D, E}⟩ | ⟨{E}⟩ | 以 E 开头的序列 | — | 无 | — |
    | ⟨{A}, {x}⟩ | ⟨{x}⟩ | ⟨{A}, {y}⟩ | ⟨{A}⟩ | 仅当 x = A，不存在 | — |

    官方：we obtain one candidate 3-sequence ⟨{A}, {D,E}⟩ (by joining ⟨{A}, {D}⟩ and ⟨{D, E}⟩) after the join step.

    **Step 3：Prune（[剪枝步的伪代码](#s35) 的序列版）**

    官方原文：A candidate k-sequence is pruned if at least one of its (k-1)-sequence is infrequent. For example, ⟨{A}, {D,E}⟩ is a candidate 3-sequence. We need to check whether ⟨{A}, {E}⟩ is a frequent 2-sequence (NOTE: We do not need to check whether ⟨{A}, {D}⟩ and ⟨{D, E}⟩ are frequent 2-sequence because ⟨{A}, {D,E}⟩ was generated from these two frequent sequences). Since ⟨{A}, {E}⟩ is frequent, ⟨{A}, {D,E}⟩ is also considered as a candidate 3-sequence after the prune step.

    **Step 4：Counting（[计数步 (Counting Step)](#s37)）**

    官方：As the support of ⟨{A}, {D,E}⟩ is 2, then it is one of the final results.

    核对：X 中 {A} ⊆ 第 1 个元素，{D, E} ⊆ 第 2 个元素 ✓；Y 中 {A} ⊆ {A, F}，{D, E} ⊆ {D, E, G} ✓，support = 2，所以 $L_3=\{\langle\{A\},\{D,E\}\rangle\}$。

    **Step 5：继续下一层。** $L_3$ 只有一个序列，它去掉第一个项是 ⟨{D, E}⟩，去掉最后一个项是 ⟨{A}, {D}⟩，两者不同，无法连接，$C_4=\varnothing$，循环结束（官方：We repeat the process until $L_k$ is an empty set）。

    **官方最后一句**：In our running example, all sequences with support at least 2 are {⟨{A}, {D,E}⟩}.

    官方算法第 9 行 "return $L_i$ for i = 2, …, k" 返回的是每一层的结果，即 $L_2\cup L_3$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩, ⟨{A},{D,E}⟩}。**考场上建议把 $L_2$ 和 $L_3$ 都明确写出来**。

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

    **为什么**：important ratio 是两个支持度的**比值**，不反单调：加入 C 后 "No" 组的 Z 不再包含它，分母 2 → 1，比值从 1 升到 2。若因 ⟨{A, B}⟩ 不满足就剪掉其超序列，会漏掉 ⟨{A, B, C}⟩。

    **考场标准答法（English）**：

    *(a) Yes. Support is anti-monotone with respect to the subsequence relation: every customer whose sequence contains S' also contains every subsequence of S'. Hence if a sequence is frequent, all its subsequences are frequent, and we can use the Apriori framework: find $L_2$ by scanning the database; then repeatedly generate $C_k$ from $L_{k-1}$ by a join step (join $s^{(1)}$ and $s^{(2)}$ if dropping the first item of $s^{(1)}$ gives the same sequence as dropping the last item of $s^{(2)}$) and a prune step (remove a candidate if any of its (k−1)-subsequences is not in $L_{k-1}$), count the supports by scanning the database, and keep those with support ≥ 2, until $L_k$ is empty. Example: $L_2$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩}; joining ⟨{A},{D}⟩ and ⟨{D,E}⟩ gives ⟨{A},{D,E}⟩, which survives pruning and has support 2, so $L_3$ = {⟨{A},{D,E}⟩}; $C_4=\varnothing$.*

    *(b) No. The important ratio is not anti-monotone. Counterexample: W (Yes) ⟨{A,B,C}⟩, X (Yes) ⟨{A,B,C}⟩, Y (No) ⟨{A,B,C}⟩, Z (No) ⟨{A,B}⟩. The ratio of ⟨{A,B,C}⟩ is 2/1 = 2, but the ratio of its subsequence ⟨{A,B}⟩ is 2/2 = 1 < 2. So the Apriori property does not hold and the Apriori algorithm cannot be adapted.*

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

    官方反例（三个顾客）：⟨{A}, {B}, {B}, {C}⟩、⟨{A}, {B}⟩、⟨{A}, {B}⟩。

    | 序列 | 每个顾客中的出现次数 | 总出现次数 | 包含它的顾客数 | 新 support |
    |---|---|---|---|---|
    | ⟨{A}, {B}⟩ | 第 1 位：A 配第 2 或第 3 个元素的 B → 2；第 2、3 位各 1 | 4 | 3 | 4/3 ≈ 1.33 |
    | ⟨{A}, {B}, {C}⟩ | 第 1 位：(1,2,4)、(1,3,4) → 2；另外两位 0 | 2 | 1 | 2/1 = 2 |

    官方原文：Since the 3-sequence ⟨{A}, {B}, {C}⟩ can be derived from 2-sequence ⟨{A}, {B}⟩ by appending one element at the end (with a new timestamp), and the support of this 3-sequence is larger than the support of this 2-sequence, the Apriori property cannot be satisfied.

    **为什么**：新定义是一个**平均数**（出现次数 ÷ 顾客数）。序列变长时分子、分母都可能变小，平均数可能变大（1.33 → 2）。超序列满足 support ≥ 2，子序列却不满足，反单调性被打破。

### ✍️ 练习 · 历年作业 HW1 Q2 (A02) · 项集利润 (profit) 与 Apriori 能否改造 { #PHW1-Q2 }

<span class="src src-hwpast">历年作业 HW1 Q2 (A02)</span> <span class="ans ans-official">有官方解答</span> 知识点：[性质 1：大项集的（真）子集一定是大项集](#s23)、[性质 2：非大项集的（真）超集一定不是大项集](#s24)、[两条性质汇总](#s25)、[第一层：统计单个项，得到 L1](#s27)、[Apriori 的整体流程：候选生成 → 计数 → 下一层](#s29)、[连接步的形式化（SQL 写法）](#s33)、[剪枝步的伪代码](#s35)、[计数步 (Counting Step)](#s37)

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
    **判断思路（三问通用）**：Apriori 能用，当且仅当"满足条件"这件事是**反单调**的：若项集 S 满足（profit ≥ 50），则 S 的任何真子集也满足；等价地，S 不满足则它的任何真超集也不满足（对应 [两条性质汇总](#s25) 的 Property 1/2）。所以每一问都要：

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

    （注：第 3 步应理解为由 $L_{k-1}$ 生成候选，每轮结束后 k ← k + 1。）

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

    **在例子上演示**：frequency ≥ 1 的项集有 A, B, C, D, AB, AC, AD, CD, ACD。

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

    替代算法与 (b) 相同。

    **在例子上演示**：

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
    - frequency 反单调 ≠ profit 反单调：(a) f 是常数；(b) 平均单价可能升高；(c) 单价之和一定升高。
    - 反例要写具体数字（54 vs 42、60 vs 42）。
    - frequency 是每行取**最小值**再求和，不是行数（CD 在第 4 行贡献 min(3, 5) = 3）。
    - 答 No 时还要给替代算法并演示。

### ✍️ 练习 · 历年课堂练习 EX01 Q2 · Hash tree：插入候选 3-项集与子集匹配 { #PEX01-Q2 }

<span class="src src-expast">历年课堂练习 EX01 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[计数步 (Counting Step)](#s37)（计数步）；hash tree 本身不在 2026 课件中

!!! note "前置知识：Hash tree（哈希树）"
    Apriori 原论文用 hash tree 存放候选，加速计数步回答"$C_k$ 中哪些候选是这笔交易的子集"：

    - **内部结点**：按候选的第 1、2、3……个项做哈希分支；
    - **叶结点**：存放若干候选，装满后**分裂**，按下一个位置的项继续分流；
    - **匹配一笔交易**：从根开始按交易中的项选分支往下走，走不通就停；到达叶子时检查叶子里的候选是否真的包含在交易中，是则计数 +1。

    本题规则（从官方图推断）：每层按该位置的项值分支（项 1 走分支 1……），每个叶子只放 1 个候选，冲突时向下一层分裂。

!!! question "题目（根据官方解答推断，非原文）"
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

    官方列出交易 {1, 2, 4, 5, 7} 的全部 $\binom{5}{3}=10$ 个 3-子集，每个旁边写了一个小数字：

    | 子集 | 官方小数字 | 沿树走的过程 |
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

    （小数字解读为该子集沿树走过的分支数。）

    **汇总**：

    - 访问到的**不同叶子**：{1,2,4} 和 {2,4,5}，共 **2** 个；
    - 走过的**不同分支**：root→1、1→2、(1,2)→4、root→2，共 **4** 条；
    - 匹配后计数：{1,2,4} = 1，{2,4,5} = 1，其余为 0。

    **考场标准答法（English）**：*Starting from the root, we hash on the items of the transaction {1,2,4,5,7} level by level. Only the paths root→1→2→4 and root→2 lead to leaves, so 2 leaf nodes ({1,2,4} and {2,4,5}) are visited and 4 branches (root→1, 1→2, 2→4, root→2) are traversed. Both {1,2,4} and {2,4,5} are contained in the transaction, so their counts are increased by 1; the other candidates are not visited.*

!!! warning "易错点"
    - 叶子数 / 分支数按**不同**的计，重复经过只算一次。
    - 到达叶子后还要检查候选是否真是交易的子集：{2,5,7} 走到 {2,4,5} 不计数。

## 本章知识点速查 { #summary }

**核心定义（中英对照）**

| 术语 | 定义（考场英文表述） |
|---|---|
| item / transaction | A product; the set of items bought in one purchase. |
| itemset / k-itemset | A set of items; a k-itemset contains exactly k items. |
| support | The number of transactions containing the itemset. |
| large / frequent itemset | An itemset whose support ≥ minsup. |
| association rule | $X\Rightarrow Y$ with $X$, $Y$ non-empty disjoint itemsets. |
| interesting rule | Support ≥ minsup **and** confidence ≥ minconf. |
| $C_k$ / $L_k$ | Candidate / large k-itemsets. |

**公式表**

| 量 | 公式 |
|---|---|
| 项集支持度 | $\text{sup}(X)=\left\lvert\{t\in D\mid X\subseteq t\}\right\rvert$（相对支持度 $\text{sup}(X)/N$） |
| 规则支持度 / 置信度 | $\text{sup}(X\cup Y)$ / $\text{sup}(X\cup Y)/\text{sup}(X)$（估计 $P(Y\mid X)$） |
| 反单调性 | $T\subseteq S\Rightarrow\text{sup}(T)\ge\text{sup}(S)$ |
| 非空项集数 / 一个 k-项集的规则数 | $2^m-1$ / $2^k-2$ |

**两条性质**

- **Property 1**：If an itemset S is large, then any proper subset of S must be large.
- **Property 2**：If an itemset S is NOT large, then any proper superset of S must NOT be large.（逆否命题）

**Apriori 步骤**

1. 扫库一次得 $L_1$。
2. 对 $k=2,3,\ldots$ 直到候选为空：
    1. **Join**：前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$，得 $C_k$；
    2. **Prune**：删除有 (k−1)-子集不在 $L_{k-1}$ 的候选（Property 2，不扫库）；
    3. **Count**：扫库一次，留下 ≥ minsup 的得 $L_k$。
3. 对每个大项集 $I$ 的非空真子集 $X$，输出 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 的 $X\Rightarrow I\setminus X$（不扫库）。

**NP-hardness**

- Finding Large J-itemsets：Is there an f-frequent itemset of size J?
- 从 Balanced Complete Bipartite Subgraph 归约：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$；存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集。
- 通用三步：已知 NP-complete 问题 → 多项式时间转换**到**目标问题 → 证明答案双向等价。

**常见陷阱**

- 阈值"≥"含等号；百分比阈值先换算成计数。
- $\text{sup}(X\cup Y)$ 是同时含 X 和 Y；置信度分母是前件，不对称。
- 高置信度低支持度**不是** interesting rule。
- 两条性质不能反用：子集全 large 仍须计数。
- Join 只拼前缀相同的对；k = 2 时 Prune 不删任何候选。
