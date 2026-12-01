# L01 · 关联规则挖掘 (Association Rule Mining)

!!! abstract "历年 Final 考到本章"
    [2019 Q1](../papers/final-2019.md#q1) · [2020 Q2(b) / Q2(d)](../papers/final-2020.md#q2b) · [2022 Q1](../papers/final-2022.md#q1)

## 引言：购物篮分析与"尿布和啤酒" { #sec-1-introduction }

### 超市应用：项 (Item) 与交易 (Transaction) { #s2 }

![L01 Slide 2](../assets/slides/L01/s002.jpg){ .slide loading=lazy }

### 关联规则挖掘的应用领域 { #s6 }

![L01 Slide 6](../assets/slides/L01/s006.jpg){ .slide loading=lazy }

## 问题定义：项集、支持度、置信度 { #sec-1-problem-definition }

### 交易数据库、项与项集 (Items & Itemsets) { #s8 }

![L01 Slide 8](../assets/slides/L01/s008.jpg){ .slide loading=lazy }

### 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets) { #s9 }

![L01 Slide 9](../assets/slides/L01/s009.jpg){ .slide loading=lazy }

large 与 frequent 同义，含等号。百分比阈值先换算成交易数（$60\%\times 5=3$）。

### 规则 \{B, C\} → E 的支持度与置信度 { #s10 }
<span id="s11"></span>

![L01 Slide 11](../assets/slides/L01/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10 页原图（逐步展示）"
    ![L01 Slide 10](../assets/slides/L01/s010.jpg){ .slide loading=lazy }

### 规则 B → C 的支持度与置信度 { #s12 }
<span id="s13"></span>

![L01 Slide 13](../assets/slides/L01/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 12 页原图（逐步展示）"
    ![L01 Slide 12](../assets/slides/L01/s012.jpg){ .slide loading=lazy }

支持度对称，置信度不对称：$\text{conf}(\{C\}\Rightarrow\{B\})=100\%$，$\text{conf}(\{B\}\Rightarrow\{C\})=75\%$。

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

    *Every transaction that contains {B, C} also contains {B}, so supp({B}) ≥ supp({B, C}) ≥ 3.*

### 问题定义：找出所有"有趣"的关联规则（两步法） { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（11 Sept）：朴素方法 (Naive / Straightforward Approach)"
    枚举所有规则再逐条算 supp、conf：规则数约 $3^m$（每个项在左、右或不出现），所以用两步法。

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
    S1 = {{B}:4, {C}:3, {B,C}:3}，S2 = {B→C (75%), C→B (100%)} = S0。

    **Claim 1：For each rule (e.g. B→C) in S2, it is in S0.**

    - "Since B → C is in S2, conf(B → C) ≥ 50%"
    - "The remaining question is whether B → C (in S2) has its supp. ≥ 3"
    - "Since B → C is in S2, we know that we have to calculate $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}$ in Step (\*)"
    - "In other words, {B, C} and {B} are in S1, which means that supp({B, C}) ≥ 3 and supp({B}) ≥ 3"
    - "Since supp(B → C) = supp({B, C}), supp(B → C) ≥ 3"

    **Claim 2：For each rule (e.g. B→C) in S0, it is in S2.**

    - "Since B → C is in S0, conf(B → C) ≥ 50% ⇒ $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$; supp(B → C) ≥ 3."
    - "Since supp({B, C}) = supp(B → C), supp({B, C}) ≥ 3. Thus, {B, C} is in S1"
    - "Since supp({B, C}) ≥ 3, supp({B}) ≥ 3. Thus, {B} is in S1"
    - "Since {B} is in S1, and {B, C} is in S1, Step 2 must consider {B} and {B, C} together, and must generate B → C (since $\frac{\text{supp}(\{B,C\})}{\text{supp}(\{B\})}\ge 50\%$)"
    - "B → C is in S2"

## NP-hardness：为什么"找大项集"本质上很难 { #sec-1-np-hardness }

### 把 Step 1 改写成"对每个 J 找大 J-项集" { #s16 }

![L01 Slide 16](../assets/slides/L01/s016.jpg){ .slide loading=lazy }

### 判定问题：Finding Large J-itemsets { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

### 已知的 NP 完全问题：平衡完全二分子图 (Balanced Complete Bipartite Subgraph) { #s18 }

![L01 Slide 18](../assets/slides/L01/s018.jpg){ .slide loading=lazy }

### 归约：把图问题变成项集问题 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

$V_1$、$V_2$ 指二分图的两边，不是 QUESTION 中要找的两个 K 元子集。

### 结论：Finding Large K-itemsets 是 NP-hard { #s20 }

![L01 Slide 20](../assets/slides/L01/s020.jpg){ .slide loading=lazy }

### 证明一个问题 P 是 NP-hard 的通用三步法 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

## Apriori 的两条性质 { #sec-1-apriori-properties }

### 性质 1：大项集的（真）子集一定是大项集 { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

### 性质 2：非大项集的（真）超集一定不是大项集 { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

### 两条性质汇总 { #s25 }

![L01 Slide 25](../assets/slides/L01/s025.jpg){ .slide loading=lazy }

Property 1 保证 Join 不漏、Step 2 不扫库。Property 2 用于 Prune。

!!! warning "易错点"
    两条性质都不能反用：子集全 large 的候选剪枝后仍要计数。

## Apriori 算法 { #sec-1-apriori-algorithm }

### 第一层：统计单个项，得到 L1 { #s27 }
<span id="s28"></span>

![L01 Slide 28](../assets/slides/L01/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（逐步展示）"
    ![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

### Apriori 的整体流程：候选生成 → 计数 → 下一层 { #s29 }
<span id="s30"></span>

![L01 Slide 30](../assets/slides/L01/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（逐步展示）"
    ![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

### 连接步的直观想法 { #s32 }

![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }

### 连接步的形式化（SQL 写法） { #s33 }

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - 只拼前缀相同的对：BC 与 CE **不拼**。
    - Join 后的 $C_k$ 与 Prune 后的分开写。

!!! quote "2026 课上老师补充（12 Sept）：前缀 (prefix)"
    **(k−1)-项集的前缀 = 前 k−2 个项**（{A, B, C} 的 prefix 是 {A, B}）：

    > (My) Approach: if these two itemsets have the same prefix, we will generate the candidate.

### 剪枝步的直观想法 { #s34 }

![L01 Slide 34](../assets/slides/L01/s034.jpg){ .slide loading=lazy }

### 剪枝步的伪代码 { #s35 }

![L01 Slide 35](../assets/slides/L01/s035.jpg){ .slide loading=lazy }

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

    *Two itemsets with the same prefix always share an item, so $C_3^{(my)}\subseteq C_3^{(your)}$. A candidate {c1, c2, c3} that survives pruning has {c1, c2} and {c1, c3} in $L_2$, which share the prefix c1 and are joined by my approach, so $C_3'^{(my)}=C_3'^{(your)}$.*

### 计数步 (Counting Step) { #s37 }

![L01 Slide 37](../assets/slides/L01/s037.jpg){ .slide loading=lazy }

!!! tip "考点"
    手算格式：每层写 **Join 结果 → Prune 删了谁（哪个子集不在 $L_{k-1}$）→ 各候选计数 → $L_k$**，直到候选为空。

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
    t1 = {A, D}，t2 = {A, D, E}，t3 = {C}，t4 = {A, C, D, E}，t5 = {A, C, E}。

    - **$L_1$**：A 4、B 0、C 3、D 3、E 3 → $L_1=\{\{A\},\{C\},\{D\},\{E\}\}$。
    - **$C_2$** = {AC, AD, AE, CD, CE, DE}，计数 2、3、3、1、2、2 → $L_2=\{\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\}\}$。
    - **$C_3$**：Join 得 {ACD, ACE, ADE}，Prune 删 ACD（{C, D} ∉ $L_2$）→ $C_3=\{\{A,C,E\},\{A,D,E\}\}$，计数均为 2 → $L_3=C_3$。
    - **$C_4$**：ACE 与 ADE 前缀不同 → $C_4=\{\ \}$。

    **最终答案（官方）**：

    $$
    \begin{aligned}
    \text{Large itemsets}&=L_1\cup L_2\cup L_3\\
    &=\{\{A\},\{C\},\{D\},\{E\},\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\},\{A,C,E\},\{A,D,E\}\}
    \end{aligned}
    $$

    共 11 个大项集。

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

    单项 support：A、D、E、G 为 2，其余 1。⟨{D}, {G}⟩、⟨{E}, {G}⟩、⟨{D, G}⟩、⟨{E, G}⟩ 均为 1。

    官方结果：

    $$
    L_2=\{\langle\{A\},\{D\}\rangle,\ \langle\{A\},\{E\}\rangle,\ \langle\{A\},\{G\}\rangle,\ \langle\{D,E\}\rangle\}
    $$

    **Step 2：Join**

    官方原文：A sequence $s^{(1)}$ is joined with another sequence $s^{(2)}$ only if the subsequence obtained by dropping the first item in $s^{(1)}$ is identical to the subsequence obtained by dropping the last item in $s^{(2)}$. The resulting candidate is the sequence $s^{(1)}$, concatenated with the last item from $s^{(2)}$. The last item from $s^{(2)}$ can either be joined into the same timestamp element as the last item in $s^{(1)}$ or different timestamp elements depending on the following conditions.

    1. If the last two items in $s^{(2)}$ belong the same timestamp element, then the last item in $s^{(2)}$ is part of the last timestamp element in $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C, D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩.)
    2. If the last two items in $s^{(2)}$ belong to different timestamp elements, then the last item in $s^{(2)}$ becomes a separate timestamp element appended to the end of $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C},{D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩.)

    官方：we obtain one candidate 3-sequence ⟨{A}, {D,E}⟩ (by joining ⟨{A}, {D}⟩ and ⟨{D, E}⟩) after the join step.

    **Step 3：Prune**

    官方原文：A candidate k-sequence is pruned if at least one of its (k-1)-sequence is infrequent. For example, ⟨{A}, {D,E}⟩ is a candidate 3-sequence. We need to check whether ⟨{A}, {E}⟩ is a frequent 2-sequence (NOTE: We do not need to check whether ⟨{A}, {D}⟩ and ⟨{D, E}⟩ are frequent 2-sequence because ⟨{A}, {D,E}⟩ was generated from these two frequent sequences). Since ⟨{A}, {E}⟩ is frequent, ⟨{A}, {D,E}⟩ is also considered as a candidate 3-sequence after the prune step.

    **Step 4：Counting**

    官方：As the support of ⟨{A}, {D,E}⟩ is 2, then it is one of the final results.

    **Step 5**：$C_4=\varnothing$（官方：We repeat the process until $L_k$ is an empty set）。

    **官方最后一句**：In our running example, all sequences with support at least 2 are {⟨{A}, {D,E}⟩}.

    算法第 9 行返回每一层，答题时 $L_2$、$L_3$ 都写出。

    ---

    **(b) 官方答案：No.** This is because if a k-sequence has its important ratio at least 2, it is not necessarily true that all its sub-sequences have their important ratios at least 2.

    官方反例：

    ```text
    Customer W, Rich = Yes, time 1, items A, B, C
    Customer X, Rich = Yes, time 2, items A, B, C
    Customer Y, Rich = No,  time 3, items A, B, C
    Customer Z, Rich = No,  time 4, items A, B
    ```

    官方原文：Note that ⟨{A, B}⟩ is a subsequence of ⟨{A, B, C}⟩ but the important ratio of ⟨{A, B}⟩ is smaller than the important ratio of ⟨{A, B, C}⟩. Thus, the apriori property is not satisfied. Thus, we cannot adapt the Apriori algorithm.

    ⟨{A,B,C}⟩：2/1 = 2，⟨{A,B}⟩：2/2 = 1。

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

    | 序列 | 总出现次数 | 包含它的顾客数 | 新 support |
    |---|---|---|---|
    | ⟨{A}, {B}⟩ | 2 + 1 + 1 = 4 | 3 | 4/3 ≈ 1.33 |
    | ⟨{A}, {B}, {C}⟩ | 2（(1,2,4)、(1,3,4)） | 1 | 2/1 = 2 |

    官方原文：Since the 3-sequence ⟨{A}, {B}, {C}⟩ can be derived from 2-sequence ⟨{A}, {B}⟩ by appending one element at the end (with a new timestamp), and the support of this 3-sequence is larger than the support of this 2-sequence, the Apriori property cannot be satisfied.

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
    frequency：A 10、B 4、C 7、D 10、AB 3、AC 1、AD 1、CD 6、ACD 1，其余 0。

    ---

    **(a) 官方答案：Yes. The Apriori Algorithm can be adapted.**

    官方原文：The idea is similar to the original Apriori Algorithm learnt in class. However, we use the profit of an itemset in the adapted algorithm instead of the total number of rows containing the itemset in the dataset. The reason why we can follow the framework of the Apriori Algorithm is that we have the following property.

    - if an itemset S has profit >= 50, then any proper subset of S has profit >=50. (Or if an itemset S does not have profit >= 50, then any proper superset of S must not have profit >=50.)

    官方算法：

    ```text
    1. L1 ← All items with profit >= 50
    2. k ← 2
    3. while L(k-1) ≠ ∅
         • Ck ← Generate candidates from L1 by Join Step and Prune Step discussed in class
         • Perform a counting step on Ck and obtain Lk
    4. Output ∪_i Li
    ```

    （第 3 步应为由 $L_{k-1}$ 生成候选，每轮后 k ← k + 1。）

    官方演示：

    | | frequency | profit |
    |---|---|---|
    | A | 0+3+0+1+6=10 | 10×10=100 |
    | B | 0+4+0+0+0=4 | 4×10=40 |
    | C | 3+0+1+3+0=7 | 7×10=70 |
    | D | 2+0+3+5+0=10 | 10×10=100 |

    So, $L_1$ = {A, C, D}，$C_2$ = {AC, AD, CD}

    | | frequency | profit |
    |---|---|---|
    | AC | 0+0+0+1+0=1 | 1×10=10 |
    | AD | 0+0+0+1+0=1 | 1×10=10 |
    | CD | 2+0+1+3+0=6 | 6×10=60 |

    $L_2$ = {CD}，$C_3=\varnothing$。

    **Output = {A, C, D, CD}**

    ---

    **(b) 官方答案：No. The Apriori Algorithm cannot be adapted.** In this problem, the following Apriori property cannot be satisfied.

    - If an itemset S has profit >=50, then any proper subset of S has profit >=50. (Or if an itemset S does not have profit >=50, then any proper superset of S must not have profit >=50.)

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×((6+12)/2)=54 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    官方给出的替代算法：

    ```text
    1. O ← ∅
    2. For each possible itemset S with frequency >=1,
         • Find the profit of S
         • If the profit of S >=50,
              O ← O ∪ {S}
    3. Return O.
    ```

    **演示**：A 10 × 15 = 150 ✓，B 4 × 5 = 20，C 7 × 6 = 42，D 10 × 12 = 120 ✓，AB 3 × 10 = 30，AC 1 × 10.5 = 10.5，AD 1 × 13.5 = 13.5，CD 6 × 9 = 54 ✓，ACD 1 × 11 = 11 → 输出 O = {A, D, CD}。

    ---

    **(c) 官方答案：No. The Apriori Algorithm cannot be adapted.**

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×(6+4)=60 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    替代算法与 (b) 相同。

    **演示**：A 10 × 5 = 50 ✓，B 4 × 10 = 40，C 7 × 6 = 42，D 10 × 4 = 40，AB 3 × 15 = 45，AC 1 × 11 = 11，AD 1 × 9 = 9，CD 6 × 10 = 60 ✓，ACD 1 × 15 = 15 → 输出 O = {A, CD}（A 恰好 50，含等号）。

!!! warning "易错点"
    frequency 反单调 ≠ profit 反单调：(a) f 为常数，(b) 平均单价可升，(c) 单价和必升。

### ✍️ 练习 · 历年课堂练习 EX01 Q2 · Hash tree：插入候选 3-项集与子集匹配 { #PEX01-Q2 }

<span class="src src-expast">历年课堂练习 EX01 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[计数步 (Counting Step)](#s37)（计数步），hash tree 本身不在 2026 课件中

!!! note "前置知识：Hash tree（哈希树）"
    第 i 层按候选的第 i 个项分支，叶子存候选（本题每叶 1 个，满了按下一位置分裂）。匹配时按交易中的项往下走，到叶子再检查候选是否包含于交易。

!!! question "题目（根据官方解答推断，非原文）"
    (1)(a) Insert the candidate 3-itemsets {1,2,3}, {2,4,5}, {3,4,5} one by one into a hash tree and draw the tree after each insertion.
    (1)(b) Draw the tree after {1,2,4} is also inserted.
    (2) A hash tree holds {1,2,3}, {1,2,4}, {1,3,5}, {2,4,5}, {3,4,5}, {3,5,6}. Match the transaction {1, 2, 4, 5, 7} against the tree. Report the number of leaf nodes visited and the number of branches traversed.

??? success "分步解析与答案"
    **(1)(a) 官方**

    ```text
    ① 空树：root
    ② 插入 {1,2,3}：root ─1─ {1,2,3}
    ③ 插入 {2,4,5}：root ─1─ {1,2,3}
                         └─2─ {2,4,5}
    ④ 插入 {3,4,5}：root ─1─ {1,2,3}
                         ├─2─ {2,4,5}
                         └─3─ {3,4,5}
    ```

    **(1)(b) 官方**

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

    **(2) 官方答案：**

    - **# of leaf nodes visited = 2**
    - **# of branches traversed = 4**

    官方所画的树（叶旁数字为匹配后的计数）：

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

    官方为交易的 10 个 3-子集各写了走过的分支数：

    | 子集 | 官方小数字 | 路径 |
    |---|---|---|
    | 1 2 4 | 3 | root→1→2→4，匹配 +1 |
    | 1 2 5 / 1 2 7 | 2 | root→1→2，停 |
    | 1 4 5 / 1 4 7 / 1 5 7 | 1 | root→1，停 |
    | 2 4 5 | 1 | root→2，匹配 +1 |
    | 2 4 7 | （未写） | root→2，不匹配 |
    | 2 5 7 | 1 | root→2，不匹配 |
    | 4 5 7 | 0 | 无分支 4 |

    *Only the paths root→1→2→4 and root→2 reach leaves, so 2 leaf nodes ({1,2,4} and {2,4,5}) are visited and 4 branches (root→1, 1→2, 2→4, root→2) are traversed.*

## 本章知识点速查 { #summary }

| 量 | 公式 / 规则 |
|---|---|
| support / large itemset | $\text{sup}(X)$ = 含 $X$ 的交易数，large ⇔ sup ≥ minsup |
| 规则 $X\Rightarrow Y$ | sup = $\text{sup}(X\cup Y)$，conf = $\text{sup}(X\cup Y)/\text{sup}(X)$，interesting ⇔ 两者都达标 |
| Property 1 / 2 | large 的真子集必 large / 非 large 的真超集必非 large |
| 非空项集数 / 一个 k-项集的规则数 | $2^m-1$ / $2^k-2$ |

**Apriori**：扫库得 $L_1$，对 k = 2, 3, … 直到候选为空：**Join**（前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$）→ **Prune**（有 (k−1)-子集 ∉ $L_{k-1}$ 则删，不扫库）→ **Count**（扫库一次，≥ minsup 得 $L_k$）。规则：大项集 $I$ 的非空真子集 $X$ 满足 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 则输出 $X\Rightarrow I\setminus X$（不扫库）。

**NP-hardness**：由 Balanced Complete Bipartite Subgraph 归约到 Finding Large J-itemsets：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$。存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集。
