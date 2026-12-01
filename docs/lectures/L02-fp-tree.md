# L02 · FP-树 (FP-Tree)

!!! abstract "历年 Final 考到本章"
    [2019 Q2](../papers/final-2019.md#q2) · [2020 Q1(a)](../papers/final-2020.md#q1a) · [2020 Q1(b)](../papers/final-2020.md#q1b) · [2022 Q2](../papers/final-2022.md#q2)

## 问题回顾与动机：为什么需要 FP-tree { #sec-1-motivation }

### 频繁项集挖掘问题回顾 (Large Itemset Mining) { #s2 }

![L02 Slide 2](../assets/slides/L02/s002.jpg){ .slide loading=lazy }

### Apriori 的两个缺点 { #s3 }

![L02 Slide 3](../assets/slides/L02/s003.jpg){ .slide loading=lazy }

### FP-tree 的核心思想 { #s4 }

![L02 Slide 4](../assets/slides/L02/s004.jpg){ .slide loading=lazy }

## FP-tree 方法四步总览 { #sec-1-four-steps }

### FP-tree 方法的四个步骤 { #s5 }

![L02 Slide 5](../assets/slides/L02/s005.jpg){ .slide loading=lazy }

## Step 1：求有序频繁项 { #sec-1-step1-ordered-items }

### Step 1 逐步演示：数频率 → 删不频繁项 → 排序 { #s9 }
<span id="s10"></span><span id="s11"></span><span id="s12"></span>

![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 9–12 页原图（逐步展示）"
    ![L02 Slide 9](../assets/slides/L02/s009.jpg){ .slide loading=lazy }
    ![L02 Slide 10](../assets/slides/L02/s010.jpg){ .slide loading=lazy }
    ![L02 Slide 11](../assets/slides/L02/s011.jpg){ .slide loading=lazy }
    ![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

## Step 2：构建 FP-tree { #sec-1-step2-build-tree }

### 逐条插入事务，建出 FP-tree { #s14 }
<span id="s15"></span><span id="s16"></span><span id="s17"></span><span id="s18"></span><span id="s19"></span>

![L02 Slide 19](../assets/slides/L02/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 14–19 页原图（逐步展示）"
    ![L02 Slide 14](../assets/slides/L02/s014.jpg){ .slide loading=lazy }
    ![L02 Slide 15](../assets/slides/L02/s015.jpg){ .slide loading=lazy }
    ![L02 Slide 16](../assets/slides/L02/s016.jpg){ .slide loading=lazy }
    ![L02 Slide 17](../assets/slides/L02/s017.jpg){ .slide loading=lazy }
    ![L02 Slide 18](../assets/slides/L02/s018.jpg){ .slide loading=lazy }
    ![L02 Slide 19](../assets/slides/L02/s019.jpg){ .slide loading=lazy }

## Step 3：为每个项构造条件 FP-tree { #sec-1-step3-conditional-trees }

### 最终的 FP-tree 与头表 { #s21 }
<span id="s22"></span>

![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21–22 页原图（逐步展示）"
    ![L02 Slide 21](../assets/slides/L02/s021.jpg){ .slide loading=lazy }
    ![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

### 条件 FP-tree on “g” { #s23 }
<span id="s24"></span><span id="s25"></span><span id="s26"></span>

![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 23–26 页原图（逐步展示）"
    ![L02 Slide 23](../assets/slides/L02/s023.jpg){ .slide loading=lazy }
    ![L02 Slide 24](../assets/slides/L02/s024.jpg){ .slide loading=lazy }
    ![L02 Slide 25](../assets/slides/L02/s025.jpg){ .slide loading=lazy }
    ![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

### 条件 FP-tree on “f” { #s27 }
<span id="s28"></span><span id="s29"></span><span id="s30"></span>

![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 27–30 页原图（逐步展示）"
    ![L02 Slide 27](../assets/slides/L02/s027.jpg){ .slide loading=lazy }
    ![L02 Slide 28](../assets/slides/L02/s028.jpg){ .slide loading=lazy }
    ![L02 Slide 29](../assets/slides/L02/s029.jpg){ .slide loading=lazy }
    ![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

### 条件 FP-tree on “e” { #s31 }
<span id="s32"></span>

![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

??? abstract "查看第 31–32 页原图（逐步展示）"
    ![L02 Slide 31](../assets/slides/L02/s031.jpg){ .slide loading=lazy }
    ![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

### 条件 FP-tree on “d” { #s33 }
<span id="s34"></span>

![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 33–34 页原图（逐步展示）"
    ![L02 Slide 33](../assets/slides/L02/s033.jpg){ .slide loading=lazy }
    ![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

### 条件 FP-tree on “b” { #s35 }
<span id="s36"></span>

![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L02 Slide 35](../assets/slides/L02/s035.jpg){ .slide loading=lazy }
    ![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

### 条件 FP-tree on “a” { #s37 }
<span id="s38"></span>

![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L02 Slide 37](../assets/slides/L02/s037.jpg){ .slide loading=lazy }
    ![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

## Step 4：读出频繁模式 { #sec-1-step4-frequent-patterns }

### 由条件 FP-tree 生成频繁项集 { #s45 }

![L02 Slide 45](../assets/slides/L02/s045.jpg){ .slide loading=lazy }

## FP-tree 的复杂度与性质 { #sec-1-complexity }

### 复杂度 (Complexity) { #s46 }

![L02 Slide 46](../assets/slides/L02/s046.jpg){ .slide loading=lazy }

### FP-tree 的大小 (Size of the FP-tree) { #s47 }

![L02 Slide 47](../assets/slides/L02/s047.jpg){ .slide loading=lazy }

### 树的高度 (Height of the Tree) { #s48 }

![L02 Slide 48](../assets/slides/L02/s048.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（12 Sept）：FP-tree 的术语与树高"
    **horizontal link** = node-link。

### 压缩性 (Compression) { #s49 }

![L02 Slide 49](../assets/slides/L02/s049.jpg){ .slide loading=lazy }

## FP-growth 算法细节 { #sec-1-fp-growth-algorithm }

### FP-growth(Tree, α) 伪代码 { #s50 }

![L02 Slide 50](../assets/slides/L02/s050.jpg){ .slide loading=lazy }

### ✍️ 练习 · 2026 课堂练习（16 Sept）· In-class Exercise 2 Q1：在给定 FP-tree 上执行 FP-growth(T, NULL) { #EX26-16Sept-1 }

<span class="src src-ex26">2026 课堂练习（16 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q1 FP-tree**

    [Figure: header table and FP-tree T]

    Header table (dashed arrows are node-links):

    | item | Head of node-link |
    |---|---|
    | f | → f:10 |
    | c | → c:3 (child of f:10) → c:6 (child of root) |
    | b | → b:4 (child of c:6) → b:4 (child of root) |
    | a | → a:3 (child of c:3) → a:4 (child of b:4) |

    FP-tree T (solid lines are parent-child edges):

    ```text
                        root
             /           |            \
           f:10         c:6           b:4
            |            |
           c:3          b:4
            |            |
           a:3          a:4
    ```

    Consider the above FP-tree T and given the support threshold of 3.
    Apply the algorithm of FP-growth(T, NULL) and generate all the conditional FP-trees.
    What are the frequent patterns generated?

??? success "分步解析与答案"
    官方第一句："The given tree does NOT contain a single path"。头表从下往上 a → b → c → f。步骤：① 条件模式基 ② 频率 ③ 删 < 3 ④ 降序 ⑤ 支持度 ⑥ 划掉条件项 ⑦ 条件 FP-tree。输出：**①** = β，**②** = 单路径组合（✗ = 无）。

    ---

    **(1) Cond. FP-tree on {a}**，⑤ support = **7**。输出：① {a}:7，② ✗（非单路径，递归）。

    - ① {a, c, f}:3，{a, b, c}:4
    - ② item | freq：a 7，b 4，c 3 + 4 = 7，f 3
    - ③ 全部 ≥ 3，保留
    - ④ a 7，c 7，b 4，f 3
    - ⑥ {~~a~~, c, f}:3，{~~a~~, c, b}:4
    - ⑦ 共享前缀 c：

    ```text
    头表: c → c:7,  b → b:4,  f → f:3

          root
           |
          c:7
         /   \
       f:3   b:4
    ```

    非单路径 → FP-growth(Tree_a, {a})：

    - **(1.1) Cond. FP-tree on {f, a}**，⑤ = **3**。输出 ① {f, a}:3。
        - ① {c, f}:3　② / ③ / ④ c 3，f 3　⑥ {c, ~~f~~}:3　⑦ root — c:3（单路径）
        - 输出 ②：**{f, a, c}:3**
    - **(1.2) Cond. FP-tree on {b, a}**，support = **4**。输出 ① {b, a}:4。
        - 前缀 {c}:4 → root — c:4（单路径）→ 输出 ②：**{b, a, c}:4**
    - **(1.3) Cond. FP-tree on {c, a}**，support = **7**。输出 ① {c, a}:7。
        - 前缀为空 → 空树 → 输出 ② ✗

    ---

    **(2) Cond. FP-tree on {b}**，support = **8**。输出 ① {b}:8。

    - 前缀路径 {c, b}:4 和空前缀 → root — c:4（单路径）→ 输出 ②：**{b, c}:4**

    **(3) Cond. FP-tree on {c}**，support = **9**。输出 ① {c}:9。

    - 前缀路径 {f, c}:3 和空前缀 → root — f:3（单路径）→ 输出 ②：**{c, f}:3**

    **(4) Cond. FP-tree on {f}**，support = **10**。输出 ① {f}:10。

    - 前缀为空 → 空树 → 输出 ② ✗

    ---

    **最终答案（官方）**：

    freq. patterns = { {a}:7, {f, a}:3, {f, a, c}:3, {b, a}:4, {b, a, c}:4, {c, a}:7, {b}:8, {b, c}:4, {c}:9, {c, f}:3, {f}:10 }

### ✍️ 练习 · 2026 HW1 Q2 · 改造 FP-growth 求 Top-K 闭项集 (closed itemsets) { #HW26-1-Q2 }

<span class="src src-hw26">2026 HW1 Q2</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q2 [20 Marks]**

    An itemset Y is a proper super-itemset of X if $X\subset Y$.

    An itemset X is said to be closed if there exists no proper super-itemset Y such that Y has the same support count as X.

    Consider the following transactions. Each row corresponds to a transaction where 1 corresponds to a presence of an item and 0 corresponds to an absence.

    | A | B | C | D |
    |---|---|---|---|
    | 1 | 0 | 0 | 1 |
    | 0 | 1 | 0 | 0 |
    | 1 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 1 |

    (a) Please adapt algorithm FP-growth with the use of the FP-tree to find all closed itemset which support is at least the K-th greatest support among the multi-set containing the supports of all closed itemsets where K is a positive integer.

    (i) Please write down how to adapt algorithm FP-growth.

    (ii) Please illustrate the algorithm in (i) with the above example when K is set to 2.

    (iii) Repeat (ii) when K is set to 3.

    (b) What are the advantages and the disadvantages of using these closed itemsets compared with traditional frequent itemsets you leant in class?

??? success "分步解析与答案"
    **(a)(i) 官方：Adaptions**

    1. The major adaption is that we define a new concept of "segment" which corresponds to a sequence of several consecutive items *with the same support* along a path in a conditioned FP-tree. This helps to prune a lot of pattern candidates which cannot be "closed" itemsets.
    2. Another adaption is that we maintain a set containing the set generated closed itemsets, based on which, we can obtain a lower bound of the k-th greatest support of the closed itemsets. Also note that this lower bound is used to prune some closed itemsets and is *dynamically* maintained.

    **官方伪代码**（First, we will give a procedure FP-growth and then give the main algorithm.）

    ```text
    Algorithm FP-growth (Tree, α)
    A ← ∅;          //The set containing the final results.
    B ← ∅;          //The set containing some candidates of the final results.
    thr ← 1;        //The k-th greatest support of closed itemsets, which is dynamically maintained.
    if Tree contains a single path P
      Partition P into different segments such that all nodes in each segment have the same node support;
      for each segment S
        Choose the node N in S at the deepest;
        β ← The set of nodes from N to the root;
        Generate the pattern β∪α with support equal to min.support of nodes in β;
        If ∄ an itemset I in A such that β∪α is a subset of I and I.count = (β∪α).count
            thr ← max{thr, the k-th greatest support of the itemsets in A};
            If (β∪α).count ≥ thr
                Insert β∪α into A;
    else
      for each ai in the header of Tree
        Generate pattern β = ai ∪ α with support = ai.support;
        Insert β into B;
        Construct β's conditional pattern base and β's conditional FP-tree Treeβ;
        if Treeβ ≠ ∅
          FP-growth (Treeβ, β);

    Algorithm main
    1. Build an FP-tree Tree
    2. Call FP-growth (Tree, ∅)
    3. Perform the following
       Process itemsets in B in descending order of the size of the itemsets;
       for each itemset IB in B
       if ∄ an itemset IA in A such that IA is superset of IB and IA.count = IB.count
           thr ← max{thr, the k-th greatest support of the itemsets in A};
           If (β∪α).count ≥ thr
               Insert IB into A;
       thr ← the k-th greatest support of the itemsets in A;
       Remove from A all those itemsets with support smaller than thr.
       Output A.
    ```

    官方 PDF 两处印作 "If ∃"，按 ∄ 读。

    ---

    **(a)(ii) 官方演示（K = 2）**

    **Step 1**：A 3，B 1，C 2，D 3 → 排序 A 3，D 3，C 2，B 1（thr = 1，全部保留）。

    **Step 2：建 FP-tree**：四笔交易排序后为 (A, D)、(B)、(A, D, C)、(A, D, C)。

    ```text
    Header: A -> A:3,  D -> D:3,  C -> C:2,  B -> B:1

    root
    ├── A:3
    │    └── D:3
    │         └── C:2
    └── B:1
    ```

    **Ans: {ACD: 2, AD: 3}.**

    **Illustration**：We process the headers B, C, D and A in order.

    - **处理 B**：官方 "When processing item B, we first generate pattern β = (B:1) and put it into B. Along the conditional FP-tree of β, we have no segments and thus we generate nothing in A. At this moment, A = {} and B = {B:1}."
    - **处理 C**：官方 "When processing item C, we first generate pattern β = (C:2) and put it into B. Along the conditional FP-tree of β, which is a single path D-A-root, we have only one segment, i.e., D-A, with the corresponding support equal to 3. Thus, we generate pattern (CDA:2) and put it into A. At this moment, A = {CDA:2} and B = {C:2, B:1}."
    - **处理 D**：官方 "When processing item D, we first generate pattern β = (D:3) and put it into B. Along the conditional FP-tree of β, which is a single path A-root, we have only one segment, i.e., A, with the corresponding support equal to 3. Thus, we generate pattern (DA:3) and put it into A. At this moment, A = {DA:3, CDA:2} and B = {D:3, C:2, B:1}."
    - **处理 A**：官方 "When processing item A, we first generate pattern β = (A:3) and put it into B. Along the conditional FP-tree of β, which is a single path root, we have no segments. At this moment, A = {DA:3, CDA:2} and B = {A:3, D:3, C:2, B:1}."

    **Post-processing on B**（main 第 3 步）：官方原文：

    - (A:3) is not included in A since (DA:3) is in A, which is a superset of (A:3), has the same support of (A:3).
    - (D:3) is not included in A for the same reason.
    - (C:2) is not included in A for the same reason.
    - (B:1) is included in A since it is closed.
    - As a result, A becomes {DA:3, CDA:2, B:1}.

    **Final filtering**：Finally, we perform to remove some closed itemsets from A each of which has its support less than the k-th greatest support of the closed itemsets (thr = 2). This step excludes (B:1) from A and thus the final result is {DA:3, CDA:2}.

    ---

    **(a)(iii) 官方：Ans: {ACD: 2, AD: 3, B:1}.** The illustration for the case of k=3 is similar to that for the case of k=2 except for the last step.

    {3, 2, 1} 第 3 大是 1，不删。

    ---

    **(b) 官方答案**

    Advantages:

    1. The number of possible frequent closed itemsets is much smaller than that of frequent itemsets, so the storage is smaller.
    2. We do not need to generate all possible frequent itemsets, so the execution time is shorter.
    3. Parameter K is more user-friendly compared with the support threshold parameter.

    Disadvantages:

    1. We need to expand the closed frequent itemset in order to check whether an itemset is frequent or not.
    2. It is not easy for users to understand the closed frequent itemsets directly.

### ✍️ 练习 · 历年作业 HW1 Q3 (A03) · 频繁 / 闭频繁 / 极大频繁项集，以及用 FP-growth 求闭频繁项集 { #PHW1-Q3 }

<span class="src src-hwpast">历年作业 HW1 Q3 (A03)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    An itemset X is said to be a *frequent itemset* if the frequency count of X is at least a given support threshold.

    An itemset Y is a *proper super-itemset* of X if X ⊂ Y and X ≠ Y.

    An itemset X is said to be a *closed frequent itemset* if (1) X is frequent and (2) there exists no proper super-itemset Y of X such that Y is frequent and Y has the same frequency count as X.

    An itemset X is said to be a *maximal frequent itemset* if (1) X is frequent and (2) there exists no proper super-itemset Y of X such that Y is frequent.

    Let F be the set of (traditional) frequent itemsets without specifying the frequency of itemsets.
    Let F<sub>c</sub> be the set of (traditional) frequent itemsets each of which is associated with a frequency in the dataset.
    For example, if there are three frequent itemsets, {I<sub>1</sub>} with frequency 4, {I<sub>2</sub>} with frequency 5, and {I<sub>1</sub>, I<sub>2</sub>} with frequency 3, F = {{I<sub>1</sub>}, {I<sub>2</sub>}, {I<sub>1</sub>, I<sub>2</sub>}} and F<sub>c</sub> = {<{I<sub>1</sub>}, 4>, <{I<sub>2</sub>}, 4>, <{I<sub>1</sub>, I<sub>2</sub>}, 3>}.

    Similarly, let C be the set of closed frequent itemsets without specifying the frequency of itemsets.
    Let C<sub>c</sub> be the set of closed frequent itemsets each of which is associated with a frequency in the dataset.

    Let M be the set of maximal frequent itemsets without specifying the frequency of itemsets.
    Let M<sub>c</sub> be the set of maximal frequent itemsets each of which is associated with a frequency in the dataset.

    The following shows six transactions with four items. Each row corresponds to a transaction where 1 corresponds to a presence of an item and 0 corresponds to an absence.

    | A | B | C | D |
    |---|---|---|---|
    | 0 | 0 | 1 | 1 |
    | 1 | 1 | 0 | 0 |
    | 0 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 1 |
    | 1 | 0 | 0 | 0 |
    | 0 | 0 | 0 | 1 |

    Suppose that the support threshold is 2.

    (a) (i) What is F<sub>c</sub>?
    (ii) What is C<sub>c</sub>?
    (iii) What is M<sub>c</sub>?

    (b) What are the advantages and the disadvantages of using closed frequent itemsets compared with maximal frequent itemsets?

    (c) Please adapt algorithm FP-growth with the use of the FP-tree to find all closed frequent itemset. Please write down how to adapt algorithm FP-growth and illustrate the adapted algorithm with the above example.

??? success "分步解析与答案"
    支持度：A 3，B 1，C 3，D 4，CD 3，AB、AC、AD、ACD 均为 1。

    **(a) 官方答案**

    - i. F<sub>c</sub> = {<{A},3>, <{C},3>, <{D},4>, <{C,D},3>}
    - ii. C<sub>c</sub> = {<{A},3>, <{D},4>, <{C,D},3>}
    - iii. M<sub>c</sub> = {<{A},3>, <{C,D},3>}

    **(b) 官方答案**

    Advantages:

    1. According to closed frequent itemsets with C<sub>c</sub>, we can generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>). However, according to maximal frequent itemsets with M<sub>c</sub>, we cannot generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>).
    2. Closed frequent itemsets are useful to remove some of the redundant association rules. According to the concept of closed frequent itemsets, we can define redundant association rules as follows. X → Y is redundant if there exists another rule X' → Y' where X' ⊂ X and Y' ⊂ Y, and their support and confidence are the same. Such redundant rules are not generated if closed frequent itemsets are used for rule generation.

    Disadvantages:

    1. The number of possible closed frequent itemsets is much larger than that of frequent itemsets. So the storage is larger.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    **(c) 官方答案**

    We can use the same FP-growth approach to mine closed frequent itemset. We just need to make the following adaptions.

    1. When we generate conditional FP-trees, we process the items in the header table from the bottom to the top.
    2. Whenever we generate an itemset, we have to check whether this itemset is in the set of itemsets generated before.

    ```text
    Algorithm FP-growth (Tree, α)
    1. A ← ∅; B ← ∅
    2. If tree contains a single path P
         • Partition the path into different segments such that all nodes in each segment have the same node support
         • For each segment S
             o Choose the node N in S at the deepest height
             o β ← a set of nodes N to the root
             o Generate the pattern β∪α with support equal to minimum support of nodes in β
             o If there does NOT exist an itemset I in A s.t. I.count = (β∪α).count,
                   Insert β∪α into A
       else
         • For each ai in the header of Tree,
             o Generate pattern β = ai ∪ α with support equal to ai.support
             o Insert this pattern into B
             o Construct β's conditional pattern base and then β's conditional FP-tree Treeβ
             o If Treeβ ≠ ∅
                   Call FP-growth(Treeβ, β)
    3. Last Step
       (a) Process itemsets in B in descending order of the size of the itemsets
       (b) For each itemset IB in B,
       (c) Check whether there exists an itemset IA in A s.t. IA is a super-itemset of IB and IA.count = IB.count. If no, insert IB into A
       (d) Output A.
    ```

    **官方演示**

    Item counts → remove infrequent → sort：A 3，B 1，C 3，D 4 → 去掉 B → 排序 D 4，A 3，C 3。

    Trans (ordered frequent items): D,C / A / D,C / D,A,C / A / D

    ```text
    Header   node-link chain
    D  ->  D:4
    A  ->  A:2 -> A:1
    C  ->  C:2 -> C:1

    root
    ├── D:4
    │   ├── C:2
    │   └── A:1
    │       └── C:1
    └── A:2
    ```

    **Conditional tree on C**：Trans：D:1, A:1, C:1 ／ D:2, C:2。

    | item | freq |
    |---|---|
    | A | 1 |
    | D | 3 |
    | C | 3 |

    去掉 A（1 < 2）后：D 3，C 3。Conditional tree：root → D:3（header D → D:3）。

    B = {<{C},3>}。单路径一段 {D}:3 → 生成 {C, D}:3 插入：A = {<{C,D},3>}。

    **Conditional tree on A**：Trans：D:1, A:1 ／ A:2。freq：D 1，A 3 → 去掉 D → 条件树只有 root（空）。

    B = {<{C},3>, <{A},3>}，A = {<{C,D},3>}

    **Conditional tree on D**：Trans：D:4 → 条件树为空。

    B = {<{C},3>, <{A},3>, <{D},4>}，A = {<{C,D},3>}

    **Last Step**：

    - {C}:3：A 中 {C, D}:3 是超集且支持度相同 → 不插入
    - {A}:3：A 中没有它的超集 → 插入
    - {D}:4：{C, D} 是超集，但支持度 3 ≠ 4 → 插入

    Finally, A = {<{C,D},3>, <{D},4>, <{A},3>}

### ✍️ 练习 · 历年作业 HW1 Q5 (A05) · S<sub>K,l</sub>：指定长度项集中支持度前 l 大，FP-growth 改造 { #PHW1-Q5 }

<span class="src src-hwpast">历年作业 HW1 Q5 (A05)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Given a positive integer K, we denote S<sub>K</sub> to be a set of K-itemsets with support at least 1.

    Given a positive integer K and a positive integer *l*, we define a set S<sub>K, *l*</sub> which is a subset of S<sub>K</sub> such that each K-itemset in S<sub>K, *l*</sub> has its support at least s<sub>*l*</sub> where s<sub>*l*</sub> is the *l*-th greatest value in the multi-set of the supports of all K-itemsets in S<sub>K</sub>. For example, the second greatest value in a multi-set of {4, 4, 3, 2} is 4 while the second greatest value of another multi-set of {4, 3, 3, 2} is 3.

    We are given six items, namely A, B, C, D, E and F.

    Suppose *l* is fixed and is set to 2.
    We want to find S<sub>K, *l*</sub> for K = 1, 2 and 3.

    The following shows four transactions with six items. Each row corresponds to a transaction where 1 corresponds to a presence of an item and 0 corresponds to an absence.

    | A | B | C | D | E | F |
    |---|---|---|---|---|---|
    | 0 | 0 | 1 | 1 | 0 | 0 |
    | 0 | 1 | 0 | 0 | 1 | 1 |
    | 1 | 0 | 1 | 1 | 0 | 0 |
    | 1 | 0 | 1 | 1 | 0 | 0 |

    (a) (i) What is S<sub>1, 2</sub>?
    (ii) What is S<sub>2, 2</sub>?
    (iii) What is S<sub>3, 2</sub>?

    (b) Can algorithm FP-growth be adapted to finding S<sub>1, 2</sub>, S<sub>2, 2</sub> and S<sub>3, 2</sub>. If yes, please write down how to adapt algorithm FP-growth and illustrate the adapted algorithm with the above example. If no, please explain the reason.

    (c) There are two parameters of finding S<sub>K, *l*</sub>. They are K and *l*. In the traditional problem of finding frequent itemsets, we need to provide only one parameter, a support threshold.

    It seems that it is troublesome to set one more parameter in the problem of finding S<sub>K, *l*</sub> (compared with the traditional frequent itemset mining you learnt). What are the advantages of the problem of finding S<sub>K, *l*</sub> compared with the traditional problem?

??? success "分步解析与答案"
    **交易**：{C, D}、{B, E, F}、{A, C, D}、{A, C, D}。

    **(a) 官方答案**

    - (i) S<sub>1,2</sub> = {C}, {D}
    - (ii) S<sub>2,2</sub> = {C, D}, {A, C}, {A, D}
    - (iii) S<sub>3,2</sub> = {A, C, D}, {B, E, F}

    | K | 支持度 ≥ 1 的 K-项集 | 支持度多重集 | 第 2 大 $s_2$ |
    |---|---|---|---|
    | 1 | A 2，B 1，C 3，D 3，E 1，F 1 | {3, 3, 2, 1, 1, 1} | 3 |
    | 2 | CD 3，AC 2，AD 2，BE 1，BF 1，EF 1 | {3, 2, 2, 1, 1, 1} | 2 |
    | 3 | ACD 2，BEF 1 | {2, 1} | 1 |

    **(b) 官方答案：Yes. It can be adapted.**

    官方原文：There is a support threshold s which changes over time. Initially, it is set to 1. According to the current threshold value equal to 1, we build an FP-tree.

    Initially, we have three variables, L1, L2 and L3. L1 is a variable storing the current-best S<sub>1, 2</sub>. L2 is a variable storing the current-best S<sub>2, 2</sub>. L3 is a variable storing the current-best S<sub>3, 2</sub>. Initially, each of these variables is set to an empty set.

    We also have three variables, x1, x2 and x3. x1 is a variable storing the 2<sup>nd</sup> (or l-th) greatest value of the multi-set containing the supports of all itemsets in L1; x2 … in L2; x3 … in L3. Initially, each of these variables is set to 1.

    From the FP-tree above, construct the FP-conditional tree for each item (or itemset) according to the current value of the support threshold s. The method is the same as the original FP-growth algorithm. However, there is the following modification. Whenever we generate the frequent itemsets from the current conditional FP-tree according to the current threshold s (which is being updated), for each frequent itemset just generated, if the size of the itemset is K where K = 1, 2 and 3, we do the following. (Otherwise, we do nothing).

    - a. Set a variable x to the 2<sup>nd</sup> (or l-th) greatest value of the multi-set containing the supports of all itemsets in LK (If there are fewer than 2 (or l) values in this multi-set, x is set to 1.)
    - b. If the support of this itemset is greater than x, we insert it into LK.
    - c. Update variable x again to be the 2<sup>nd</sup> (or l-th) greatest value of the multi-set containing the supports of all itemsets in the updated LK
    - d. Remove all itemsets in LK with support smaller than x
    - e. Update xK to max{xK, x}
    - f. Update the support threshold s to be min{x1, x2, x3}

    **官方演示**

    Counting → Sorting：C 3，D 3，A 2，B 1，E 1，F 1。

    | Items | (Ordered) frequent items |
    |---|---|
    | C, D | C, D |
    | B, E, F | B, E, F |
    | A, C, D | C, D, A |
    | A, C, D | C, D, A |

    ```text
    Header: C -> C:3, D -> D:3, A -> A:2, B -> B:1, E -> E:1, F -> F:1

    root
    ├── C:3
    │   └── D:3
    │       └── A:2
    └── B:1
        └── E:1
            └── F:1
    ```

    头表从下往上处理（官方每步的 L1–L3）：

    | 处理 | 条件树（官方写法含条件项） | 新生成的项集 | L1 | L2 | L3 |
    |---|---|---|---|---|---|
    | F（count 1） | B:1, E:1, F:1 → root→B:1→E:1 | F:1，单路径组合 BF:1、EF:1、BEF:1 | {F:1} | {BF:1, EF:1} | {BEF:1} |
    | E（count 1） | B:1, E:1 → root→B:1 | E:1，BE:1 | {E:1, F:1} | {BE:1, BF:1, EF:1} | {BEF:1} |
    | B（count 1） | B:1 → 空 | B:1 | {B:1, E:1, F:1} | 不变 | 不变 |
    | A（count 2） | C:2, D:2, A:2 → root→C:2→D:2 | A:2，AC:2、AD:2、ACD:2 | {A:2, B:1, E:1, F:1} | {AC:2, AD:2} | {ACD:2, BEF:1} |
    | D（count 3） | C:3, D:3 → root→C:3 | D:3，CD:3 | {A:2, D:3} | {CD:3, AC:2, AD:2} | {ACD:2, BEF:1} |
    | C（count 3） | C:3 → 空 | C:3 | **{C:3, D:3}** | **{CD:3, AC:2, AD:2}** | **{ACD:2, BEF:1}** |

    最后一行即官方 Final result（官方 D、C 两行的 "AD: 3" 应为 CD:3）。

    **(c) 官方答案**

    1. By finding S<sub>k,l</sub>, we control the number of the resulting frequent itemsets (e.g., in case that finding frequent itemsets in the traditional problem returns a huge number of frequent itemsets, finding the frequent itemsets of S<sub>k,l</sub> can reduce the resulting frequent itemsets by returning some top ones only.).
    2. In the traditional problem of finding frequent itemsets, setting the hard threshold of support is not user-friendly. To deal with this issue, instead of specifying a hard "absolute" threshold, we can use a soft "relative" threshold.

## 本章知识点速查 { #summary }

| 量 | 公式 / 规则 |
|---|---|
| 项的支持度（从树上读） | node-link 上所有结点计数之和 |
| 条件模式基 | 前缀路径计数 = 该 x 结点的计数，y 的频率 = sup({x, y}) |
| 单路径组合 | $2^k-1$ 个，支持度取所选结点最小计数 |
| 扫描次数 / 插入代价 | 2 次 / $\lvert t'\rvert$ |
| 大小 / 高度上界 | $\#\text{nodes}\le\sum_t\lvert t'\rvert$ / $\text{height}\le\max_t\lvert t'\rvert$ |

**步骤**：

1. 扫描 1：数频率 → 删不频繁项 → 频率降序、并列字母序。
2. 扫描 2：逐条插入，共享前缀 +1，否则新建 x:1，画头表与 node-link。
3. 头表从下往上对每个 x：取前缀路径 → 删不频繁项并按条件频率重排 → 去掉 x 建条件树。
4. 先输出 {x}，单路径输出所有组合 ∪ {x}，有分叉则递归，空树停止。最后汇总全部频繁项集。
