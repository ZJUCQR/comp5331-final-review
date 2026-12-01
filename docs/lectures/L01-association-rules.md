# L01 · 关联规则挖掘 (Association Rule Mining)

!!! abstract "历年 Final 考到本章"
    [2019 Q1](../papers/final-2019.md#q1) · [2020 Q2(b) / Q2(d)](../papers/final-2020.md#q2b) · [2022 Q1](../papers/final-2022.md#q1)

## 引言：购物篮分析与"尿布和啤酒" { #sec-1-introduction }

### 超市应用：项 (Item) 与交易 (Transaction) { #s2 }

![L01 Slide 2](../assets/slides/L01/s002.jpg){ .slide loading=lazy }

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

**k-itemset**：含 k 个项（项集按字典序写，Join Step 需要）。交易 $t$ **contains** $X$ ⇔ $X\subseteq t$。$m$ 个项有 $2^m-1$ 个非空项集，无法逐一统计。

### 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets) { #s9 }

![L01 Slide 9](../assets/slides/L01/s009.jpg){ .slide loading=lazy }

**support**：包含 $X$ 的交易**个数**；**large / frequent itemset**：support ≥ 阈值（两词同义，含等号）。题目给比例要先换算：$60\%\times 5=3$ 笔。

**f-frequent itemset of size J**：含 J 个项、支持度至少为 f（如 {B, C} 是 3-frequent itemset of size 2）。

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

置信度分母是**前件** $\text{sup}(X)$；$\text{sup}(X\cup Y)$ 要求交易**同时**含 $X$、$Y$ 的所有项。

### 规则 B → C 的支持度与置信度 { #s12 }
<span id="s13"></span>

![L01 Slide 13](../assets/slides/L01/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 12 页原图（逐步展示）"
    ![L01 Slide 12](../assets/slides/L01/s012.jpg){ .slide loading=lazy }

$\text{conf}(\{C\}\Rightarrow\{B\})=3/3=100\%$，而 $\text{conf}(\{B\}\Rightarrow\{C\})=75\%$：**支持度对称，置信度不对称**。

!!! tip "考点"
    *The confidence of a rule X ⇒ Y is sup(X ∪ Y) / sup(X), i.e., the fraction of the transactions containing X that also contain Y. It estimates the conditional probability P(Y | X).*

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

    supp({B, C}) ≥ 3 ⇒ 至少 3 行 B = 1，故 $\text{supp}(\{B\})\ge\text{supp}(\{B,C\})\ge 3$。一般地 $X\subseteq Y\Rightarrow\text{supp}(X)\ge\text{supp}(Y)$（anti-monotonicity，即 [Property 1](#s23)）。

    **考场标准答法（English）**：*Yes. Every transaction that contains {B, C} also contains {B}, so supp({B}) ≥ supp({B, C}) ≥ 3. In general, if X ⊆ Y then supp(X) ≥ supp(Y) (the anti-monotone property of support).*

### 问题定义：找出所有"有趣"的关联规则（两步法） { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

**Interesting rule**：support ≥ minsup **且** confidence ≥ minconf（如 $\{B,C\}\Rightarrow\{E\}$ conf 66.7% 但 sup 2 ✗；$\{B\}\Rightarrow\{C\}$ ✓）。

**两步法**：**Step 1** 找所有 large 项集（昂贵）；**Step 2** 对每个大项集 $I$ 的每个非空真子集 $X$，若 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 则输出 $X\Rightarrow I\setminus X$（$2^k-2$ 条候选）。由 [Property 1](#s23)，$\text{sup}(X)$ 在 Step 1 已算好，Step 2 **不扫库**。

!!! tip "考点"
    *An association rule X ⇒ Y is interesting if sup(X ∪ Y) ≥ minsup and conf(X ⇒ Y) ≥ minconf. Step 1: find all large itemsets (support ≥ minsup). Step 2: for each large itemset, generate rules whose confidence ≥ minconf.*

!!! quote "2026 课上老师补充（11 Sept）：朴素方法 (Naive / Straightforward Approach)"
    Step 1: enumerate all possible rules；Step 2: compute supp. and conf. of each rule；Step 3: extract rules with supp ≥ 3 and conf. ≥ 50%。缺点：规则数约 $3^m$（每个项在左、右或不出现）→ 两步法。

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
    先证 $S_2\subseteq S_0$，再证 $S_0\subseteq S_2$（以 B → C 为代表）。本例 S1 = {{B}:4, {C}:3, {B,C}:3}，S2 = {B→C (75%), C→B (100%)} = S0。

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

    由 Claim 1、2 得 $S_2=S_0$。

    **考场标准答法（English）**：

    *We show S2 = S0 by proving S2 ⊆ S0 and S0 ⊆ S2.*

    *Claim 1 (S2 ⊆ S0). Let X → Y − X be a rule in S2. It was generated in Step 2 from X, Y ∈ S1 with supp(Y)/supp(X) ≥ 50%, so its confidence is at least 50%. Since Y ∈ S1, supp(Y) ≥ 3, and the support of the rule equals supp(X ∪ (Y − X)) = supp(Y) ≥ 3. Hence the rule is in S0.*

    *Claim 2 (S0 ⊆ S2). Let X → Z be a rule in S0, and let Y = X ∪ Z. Then supp(Y) = supp(X → Z) ≥ 3, so Y ∈ S1. Since X ⊂ Y, supp(X) ≥ supp(Y) ≥ 3, so X ∈ S1. Step 2 considers the pair (X, Y), and supp(Y)/supp(X) = conf(X → Z) ≥ 50%, so it generates X → Y − X = X → Z. Hence the rule is in S2.*

!!! warning "易错点"
    必须双向证明（Claim 1 不多、Claim 2 不漏），每个 Claim 以 "For each … in A, it is in B" 开头；Claim 2 关键是由 Property 1 得 X ∈ S1。

## NP-hardness：为什么"找大项集"本质上很难 { #sec-1-np-hardness }

### 把 Step 1 改写成"对每个 J 找大 J-项集" { #s16 }

![L01 Slide 16](../assets/slides/L01/s016.jpg){ .slide loading=lazy }

### 判定问题：Finding Large J-itemsets { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

属于 NP：给定 J-项集，扫库一遍即可多项式时间验证支持度 ≥ f。

### 已知的 NP 完全问题：平衡完全二分子图 (Balanced Complete Bipartite Subgraph) { #s18 }

![L01 Slide 18](../assets/slides/L01/s018.jpg){ .slide loading=lazy }

已知 NP-complete，作为归约起点：即找一个 $K_{K,K}$（两边各 K 个点、两两有边）。

### 归约：把图问题变成项集问题 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

$V_1$、$V_2$ 指二分图的**两边**（例中右边 {E, F, G, H} 当交易、左边 {A, B, C, D} 当项），不是 QUESTION 中要找的两个 K 元子集。K = 3 时只有 $\{A,B,C\}$ 支持度为 3（E、F、G）→ **Yes**，对应 {E, F, G} × {A, B, C}。构造为多项式时间（$O(\lvert V\rvert^2)$）。

### 结论：Finding Large K-itemsets 是 NP-hard { #s20 }

![L01 Slide 20](../assets/slides/L01/s020.jpg){ .slide loading=lazy }

转换多项式时间且答案相同（存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集）⇒ **Finding Large K-itemsets is NP-hard**；又属于 NP（[判定问题](#s17)）⇒ **NP-complete**。

### 证明一个问题 P 是 NP-hard 的通用三步法 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

!!! tip "考点"
    *To prove that P is NP-hard: (1) pick a known NP-complete problem Q; (2) give a polynomial-time transformation from any instance of Q to an instance of P; (3) show that the Q instance is a yes-instance iff the transformed P instance is. For large itemset mining, Q is balanced complete bipartite subgraph: vertices on one side become transactions, the other side become items, edge (u, v) means transaction u contains item v, and f = J = K.*

## Apriori 的两条性质 { #sec-1-apriori-properties }

### 性质 1：大项集的（真）子集一定是大项集 { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

**Property 1：If an itemset S is large, then any proper subset of S must be large.**

### 性质 2：非大项集的（真）超集一定不是大项集 { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

**Property 2：If an itemset S is NOT large, then any proper superset of S must NOT be large.**（Property 1 的逆否命题）例：{B, C, E}（2）不 large ⇒ 其真超集都不用数。

### 两条性质汇总 { #s25 }

![L01 Slide 25](../assets/slides/L01/s025.jpg){ .slide loading=lazy }

| 性质 | 用在哪 | 作用 |
|---|---|---|
| Property 1 | Join Step 正确性；Step 2 不扫库 | 只用 $L_{k-1}$ 拼候选**不漏**大 k-项集 |
| Property 2 | Prune Step | 有一个 (k−1)-子集不在 $L_{k-1}$ 就**直接删**，不用数 |

!!! warning "易错点：两条性质都不能反过来用"
    {A}、{B} large 但 {A, B} 只有 2（剪枝后**仍要计数**）；{B, C, E} 不 large 但 {B, C} large。

!!! tip "考点"
    "Prove that if an itemset is large, all its subsets are large." *For any T ⊆ S, every transaction containing S also contains T, so sup(T) ≥ sup(S) ≥ minsup.*

## Apriori 算法 { #sec-1-apriori-algorithm }

### 第一层：统计单个项，得到 L1 { #s27 }
<span id="s28"></span>

![L01 Slide 28](../assets/slides/L01/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（逐步展示）"
    ![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

扫描一遍，计数 A 3、B 4、C 3、D 3、E 3，全部 ≥ 3：$L_1=\{\{A\},\{B\},\{C\},\{D\},\{E\}\}$。

**记号**：$L_k$ = 大 k-项集的集合；$C_k$ = 候选 k-项集 (candidate k-itemsets) 的集合。

### Apriori 的整体流程：候选生成 → 计数 → 下一层 { #s29 }
<span id="s30"></span>

![L01 Slide 30](../assets/slides/L01/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（逐步展示）"
    ![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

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

每层扫库一次。**本数据**：$L_1$（5 个）→ $C_2$（10 个）→ $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$ → Join 得 {B, C, E}，被剪枝 → $C_3=\emptyset$ → 停止。

### 连接步的直观想法 { #s32 }

![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }

{B, C}、{B, E} ∈ $L_2$（第一项相同）⇒ {B, C, E} **可能** large，放进 $C_3$（只是必要条件，仍需剪枝和计数）。

### 连接步的形式化（SQL 写法） { #s33 }

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

项集内按字典序排好；**前 k−2 项（前缀）相同**保证 $p\cup q$ 恰有 k 项，**$p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$** 保证同一对只拼一次、不与自己拼。本数据：k = 2 时任意两项都拼，$C_2$ 共 $\binom{5}{2}=10$ 个；k = 3 时 $L_2=\{AD,BC,BE\}$，只有 BC + BE → $C_3=\{BCE\}$。

**完备性**：大 k-项集 $\{i_1\lt\cdots\lt i_k\}$ 的两个 (k−1)-子集 $\{i_1,\ldots,i_{k-2},i_{k-1}\}$、$\{i_1,\ldots,i_{k-2},i_k\}$ 都在 $L_{k-1}$（Property 1），Join 必生成它。

!!! warning "易错点"
    不是"并起来有 k 项就拼"：BC 与 CE 第一项不同，**不拼**；Join 后的 $C_k$ 与 Prune 后的分开写。

!!! quote "2026 课上老师补充（12 Sept）：前缀 (prefix)"
    **(k−1)-项集的前缀 = 前 k−2 个项**（{A, B} 的 prefix 是 A，{A, B, C} 的 prefix 是 {A, B}）：

    > (My) Approach: if these two itemsets have the same prefix, we will generate the candidate.

### 剪枝步的直观想法 { #s34 }

![L01 Slide 34](../assets/slides/L01/s034.jpg){ .slide loading=lazy }

{C, E} 不 large ⇒ 由 Property 2，{B, C, E} 不用数直接从 $C_3$ 剪掉；某层候选被剪光就省掉这层扫库。

### 剪枝步的伪代码 { #s35 }

![L01 Slide 35](../assets/slides/L01/s035.jpg){ .slide loading=lazy }

对 BCE（k = 3）：子集 CE ∉ $L_2$ → 删除，$C_3=\emptyset$。k = 2 时 Prune 不删任何候选；剪枝只查表 $L_{k-1}$，不扫库。

!!! tip "考点"
    *Prune step: for each candidate c in $C_k$, if any (k−1)-subset of c is not in $L_{k-1}$, remove c from $C_k$. This is correct because of Property 2 (anti-monotonicity): if a subset of c is not large, c cannot be large.*

!!! quote "2026 课上老师补充（12 Sept）：假想例子——连接与剪枝到 C4"
    假想 $L_3=\{\{A,B,C\},\{A,B,E\}\}$：Join 得 $C_4=\{\{A,B,C,E\}\}$；Prune 时 {A, C, E}、{B, C, E} ∉ $L_3$ → 删除，$C_4=\{\ \}$。Join 只保证拿来连接的两个子集是大的，其余子集靠 Prune 检查。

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

    **结论**：按前缀连接产生的候选**更少**，但剪枝之后**一个都不少**。

    **考场标准答法（English）**：*Under my approach (same prefix), {A, E} and {C, E} have different prefixes (A and C), so $C_3=\varnothing$ and $C_3'=\varnothing$. Under your approach (a common item), {A, E} and {C, E} share E, so $C_3=\{\{A,C,E\}\}$; in the prune step its subset {A, C} is not in $L_2$, so it is removed and $C_3'=\varnothing$. In general, two itemsets with the same prefix always share a common item, so $C_3^{(my)}\subseteq C_3^{(your)}$. After pruning, any surviving candidate {c1, c2, c3} has {c1, c2} and {c1, c3} in $L_2$, which share the prefix c1 and are joined by my approach; hence $C_3'^{(my)}=C_3'^{(your)}$. The prefix join generates fewer candidates but loses nothing after pruning.*

### 计数步 (Counting Step) { #s37 }

![L01 Slide 37](../assets/slides/L01/s037.jpg){ .slide loading=lazy }

扫库一遍，每笔交易给 $C_k$ 中被它包含的候选各 +1（原论文用 hash tree 加速，本课不要求）。本数据 $C_2$ 计数：AB 2、AC 1、AD 3、AE 2、BC 3、BD 2、BE 3、CD 1、CE 2、DE 2 → $L_2=\{\{A,D\},\{B,C\},\{B,E\}\}$。

!!! tip "考点"
    - 手算格式：每层写 **Join 结果 → Prune 删了谁（哪个子集不在 $L_{k-1}$）→ 各候选计数 → $L_k$**，直到候选为空。
    - *Counting step: scan the database once to count the support of every candidate in $C_k$; candidates below the threshold are removed; the rest form $L_k$. Apriori needs one database scan per level.*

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
    t1 = {A, D}，t2 = {A, D, E}，t3 = {C}，t4 = {A, C, D, E}，t5 = {A, C, E}；support ≥ 2。

    - **$L_1$**：A 4、B 0、C 3、D 3、E 3 → $L_1=\{\{A\},\{C\},\{D\},\{E\}\}$。
    - **$C_2$**（k = 2 前缀为空，Prune 不删）= {AC, AD, AE, CD, CE, DE}，计数 2、3、3、1、2、2 → $L_2=\{\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\}\}$。
    - **$C_3$**：前缀 A 的三个两两连接得 {ACD, ACE, ADE}；Prune 删 ACD（{C, D} ∉ $L_2$）→ $C_3=\{\{A,C,E\},\{A,D,E\}\}$；计数均为 2 → $L_3=C_3$。
    - **$C_4$**：ACE（前缀 A, C）与 ADE（前缀 A, D）前缀不同，$C_4=\{\ \}$，结束。

    **最终答案（官方）**：

    $$
    \begin{aligned}
    \text{Large itemsets}&=L_1\cup L_2\cup L_3\\
    &=\{\{A\},\{C\},\{D\},\{E\},\{A,C\},\{A,D\},\{A,E\},\{C,E\},\{D,E\},\{A,C,E\},\{A,D,E\}\}
    \end{aligned}
    $$

    共 11 个大项集。

    **考场标准答法（English）**：*$L_1$ = {{A},{C},{D},{E}} (B has count 0). $C_2$ = {AC, AD, AE, CD, CE, DE} with counts 2, 3, 3, 1, 2, 2, so $L_2$ = {AC, AD, AE, CE, DE}. Join step: $C_3$ = {ACD, ACE, ADE}. Prune step: ACD is removed because its subset CD is not in $L_2$, so $C_3$ = {ACE, ADE}. Counting: both have count 2, so $L_3$ = {ACE, ADE}. Join step: ACE and ADE do not share the same first two items, so $C_4=\varnothing$ and the algorithm stops. All large itemsets are $L_1\cup L_2\cup L_3$.*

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
    **要点**：⟨{D, E}⟩（同一次购物）≠ ⟨{D}, {E}⟩（先后两次）；support 按**顾客**计；若 S 是 S′ 的子序列则 support(S) ≥ support(S′)（反单调，同 [Property 1/2](#s25)），所以 Apriori 可用。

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

    单项 support：A 2、B 1、C 1、D 2、E 2、F 1、G 2，只看 A、D、E、G。⟨{D}, {G}⟩、⟨{E}, {G}⟩ 只在 X 中，⟨{D, G}⟩、⟨{E, G}⟩ 只在 Y 中（support 1），support 为 2 的 2-序列只有 ⟨{A},{D}⟩、⟨{A},{E}⟩、⟨{A},{G}⟩、⟨{D, E}⟩。

    官方结果：

    $$
    L_2=\{\langle\{A\},\{D\}\rangle,\ \langle\{A\},\{E\}\rangle,\ \langle\{A\},\{G\}\rangle,\ \langle\{D,E\}\rangle\}
    $$

    **Step 2：Join（[连接步的形式化（SQL 写法）](#s33) 的序列版）**

    官方原文：A sequence $s^{(1)}$ is joined with another sequence $s^{(2)}$ only if the subsequence obtained by dropping the first item in $s^{(1)}$ is identical to the subsequence obtained by dropping the last item in $s^{(2)}$. The resulting candidate is the sequence $s^{(1)}$, concatenated with the last item from $s^{(2)}$. The last item from $s^{(2)}$ can either be joined into the same timestamp element as the last item in $s^{(1)}$ or different timestamp elements depending on the following conditions.

    1. If the last two items in $s^{(2)}$ belong the same timestamp element, then the last item in $s^{(2)}$ is part of the last timestamp element in $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C, D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C, D}⟩.)
    2. If the last two items in $s^{(2)}$ belong to different timestamp elements, then the last item in $s^{(2)}$ becomes a separate timestamp element appended to the end of $s^{(1)}$ in the joined sequence. (e.g. Suppose we have frequent sequences ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩ in $L_{k-1}$. Candidate ⟨{A},{B},{C},{D}⟩ is obtained by joining ⟨{A},{B},{C}⟩ and ⟨{B},{C},{D}⟩.)

    本例只有 ⟨{A}, {D}⟩（去首得 ⟨{D}⟩）与 ⟨{D, E}⟩（去尾得 ⟨{D}⟩）可连；D、E 在 $s^{(2)}$ 中同一元素 → 规则 1 → **⟨{A}, {D, E}⟩**。

    官方：we obtain one candidate 3-sequence ⟨{A}, {D,E}⟩ (by joining ⟨{A}, {D}⟩ and ⟨{D, E}⟩) after the join step.

    **Step 3：Prune（[剪枝步的伪代码](#s35) 的序列版）**

    官方原文：A candidate k-sequence is pruned if at least one of its (k-1)-sequence is infrequent. For example, ⟨{A}, {D,E}⟩ is a candidate 3-sequence. We need to check whether ⟨{A}, {E}⟩ is a frequent 2-sequence (NOTE: We do not need to check whether ⟨{A}, {D}⟩ and ⟨{D, E}⟩ are frequent 2-sequence because ⟨{A}, {D,E}⟩ was generated from these two frequent sequences). Since ⟨{A}, {E}⟩ is frequent, ⟨{A}, {D,E}⟩ is also considered as a candidate 3-sequence after the prune step.

    **Step 4：Counting（[计数步 (Counting Step)](#s37)）**

    官方：As the support of ⟨{A}, {D,E}⟩ is 2, then it is one of the final results.

    **Step 5**：$L_3$ 只有一个序列，无法连接，$C_4=\varnothing$，结束（官方：We repeat the process until $L_k$ is an empty set）。

    **官方最后一句**：In our running example, all sequences with support at least 2 are {⟨{A}, {D,E}⟩}.

    官方算法第 9 行返回每一层结果，即 $L_2\cup L_3$ = {⟨{A},{D}⟩, ⟨{A},{E}⟩, ⟨{A},{G}⟩, ⟨{D,E}⟩, ⟨{A},{D,E}⟩}；答题时 $L_2$、$L_3$ 都写出。

    ---

    **(b) 官方答案：No.** This is because if a k-sequence has its important ratio at least 2, it is not necessarily true that all its sub-sequences have their important ratios at least 2.

    官方反例（新造 4 个顾客）：

    ```text
    Customer W, Rich = Yes, time 1, items A, B, C
    Customer X, Rich = Yes, time 2, items A, B, C
    Customer Y, Rich = No,  time 3, items A, B, C
    Customer Z, Rich = No,  time 4, items A, B
    ```

    官方原文：Note that ⟨{A, B}⟩ is a subsequence of ⟨{A, B, C}⟩ but the important ratio of ⟨{A, B}⟩ is smaller than the important ratio of ⟨{A, B, C}⟩. Thus, the apriori property is not satisfied. Thus, we cannot adapt the Apriori algorithm.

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
    Apriori 能用 ⇔ "profit ≥ 50" 反单调（对应 [Property 1/2](#s25)）；能则写 Apriori 并演示，否则给反例并设计别的算法。frequency（每行取最小值再相加）本身反单调：A 10、B 4、C 7、D 10、AB 3、AC 1、AD 1、CD 6、ACD 1，其余 0。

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

    官方给出的替代算法（枚举所有出现过的项集）：

    ```text
    1. O ← ∅
    2. For each possible itemset S with frequency >=1,
         • Find the profit of S
         • If the profit of S >=50,
              O ← O ∪ {S}
    3. Return O.
    ```

    **演示**（frequency ≥ 1 的项集，f = 平均单价）：A 10 × 15 = 150 ✓，B 4 × 5 = 20，C 7 × 6 = 42，D 10 × 12 = 120 ✓，AB 3 × 10 = 30，AC 1 × 10.5 = 10.5，AD 1 × 13.5 = 13.5，CD 6 × 9 = 54 ✓，ACD 1 × 11 = 11 → 输出 O = {A, D, CD}。

    ---

    **(c) 官方答案：No. The Apriori Algorithm cannot be adapted.** 同样的 Apriori 性质不成立。

    官方反例：

    | | frequency | profit |
    |---|---|---|
    | CD | 2+0+1+3+0=6 | 6×(6+4)=60 |
    | C | 3+0+1+3+0=7 | 7×6=42 |

    CD 的 profit = 60 ≥ 50，但真子集 C 的 profit = 42 < 50。

    替代算法与 (b) 相同。

    **演示**（f = 单价和）：A 10 × 5 = 50 ✓，B 4 × 10 = 40，C 7 × 6 = 42，D 10 × 4 = 40，AB 3 × 15 = 45，AC 1 × 11 = 11，AD 1 × 9 = 9，CD 6 × 10 = 60 ✓，ACD 1 × 15 = 15 → 输出 O = {A, CD}（A 恰好 50，"at least" 含等号）。

    **考场标准答法（English）**：

    *(a) Yes. Since all unit profits are 10, f(s) = 10 for every itemset, so profit = 10 × frequency. The frequency (sum of row-wise minima) is anti-monotone, so if an itemset has profit ≥ 50, every proper subset also has profit ≥ 50. We use Apriori with profit in place of support: $L_1$ = {A, C, D} (profits 100, 70, 100; B has 40), $C_2$ = {AC, AD, CD} with profits 10, 10, 60, $L_2$ = {CD}, $C_3=\varnothing$. Output {A, C, D, CD}.*

    *(b) No. The property fails: CD has profit 6 × (6+12)/2 = 54 ≥ 50, but its subset C has profit 7 × 6 = 42 < 50. Instead, enumerate every itemset with frequency ≥ 1, compute its profit, and output those with profit ≥ 50: {A, D, CD}.*

    *(c) No. CD has profit 6 × (6+4) = 60 ≥ 50 but C has profit 42 < 50. Using the same enumeration algorithm, the output is {A, CD}.*

!!! warning "易错点"
    frequency 反单调 ≠ profit 反单调（(a) f 为常数；(b) 平均单价可升；(c) 单价和必升）；答 No 时要给具体反例数字、替代算法并演示。

### ✍️ 练习 · 历年课堂练习 EX01 Q2 · Hash tree：插入候选 3-项集与子集匹配 { #PEX01-Q2 }

<span class="src src-expast">历年课堂练习 EX01 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[计数步 (Counting Step)](#s37)（计数步）；hash tree 本身不在 2026 课件中

!!! note "前置知识：Hash tree（哈希树）"
    Apriori 原论文用 hash tree 存候选以加速计数：内部结点按候选第 1、2、3… 个项哈希分支；叶子存候选，满了按下一位置分裂；匹配交易时按交易中的项往下走，到叶子再检查候选是否真包含于交易。本题规则（从官方图推断）：按该位置的项值分支，每叶只放 1 个候选。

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

    {1,2,4} 与 {1,2,3} 前两项相同，叶子分裂两次，按第 3 项才分开。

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

    （小数字 = 该子集沿树走过的分支数；不同叶子、不同分支各只计一次。）

    **考场标准答法（English）**：*Starting from the root, we hash on the items of the transaction {1,2,4,5,7} level by level. Only the paths root→1→2→4 and root→2 lead to leaves, so 2 leaf nodes ({1,2,4} and {2,4,5}) are visited and 4 branches (root→1, 1→2, 2→4, root→2) are traversed. Both {1,2,4} and {2,4,5} are contained in the transaction, so their counts are increased by 1; the other candidates are not visited.*

## 本章知识点速查 { #summary }

| 量 | 公式 / 规则 |
|---|---|
| support / large itemset | $\text{sup}(X)$ = 含 $X$ 的交易数；large ⇔ sup ≥ minsup |
| 规则 $X\Rightarrow Y$ | sup = $\text{sup}(X\cup Y)$，conf = $\text{sup}(X\cup Y)/\text{sup}(X)$；interesting ⇔ 两者都达标 |
| Property 1 / 2 | large 的真子集必 large；非 large 的真超集必非 large（反单调） |
| 非空项集数 / 一个 k-项集的规则数 | $2^m-1$ / $2^k-2$ |

**Apriori**：扫库得 $L_1$；对 k = 2, 3, … 直到候选为空：**Join**（前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$）→ **Prune**（有 (k−1)-子集 ∉ $L_{k-1}$ 则删，不扫库）→ **Count**（扫库一次，≥ minsup 得 $L_k$）。规则：大项集 $I$ 的非空真子集 $X$ 满足 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 则输出 $X\Rightarrow I\setminus X$（不扫库）。

**NP-hardness**：Finding Large J-itemsets（Is there an f-frequent itemset of size J?）；由 Balanced Complete Bipartite Subgraph 归约：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → 交易 u 买了项 v，$f\leftarrow K$，$J\leftarrow K$；存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集。

**陷阱**：百分比阈值先换算成计数；conf 分母是前件；两条性质不能反用（剪枝后仍须计数）；Join 只拼前缀相同的对；k = 2 时 Prune 不删。
