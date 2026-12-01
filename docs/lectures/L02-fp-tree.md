# L02 · FP-树 (FP-Tree)

!!! abstract "历年 Final 考到本章"
    [2019 Q2](../papers/final-2019.md#q2) · [2020 Q1(a)](../papers/final-2020.md#q1a) · [2020 Q1(b)](../papers/final-2020.md#q1b) · [2022 Q2](../papers/final-2022.md#q2)

## 问题回顾与动机：为什么需要 FP-tree { #sec-1-motivation }

### 频繁项集挖掘问题回顾 (Large Itemset Mining) { #s2 }

![L02 Slide 2](../assets/slides/L02/s002.jpg){ .slide loading=lazy }

项总出现次数 $8+3+5+5+4=25$。

### Apriori 的两个缺点 { #s3 }

![L02 Slide 3](../assets/slides/L02/s003.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"What are the disadvantages of Apriori? How does FP-growth overcome them?"*
    *"(1) Apriori may generate a huge number of candidate itemsets, which is costly to generate, store and count. (2) Apriori needs to scan the database repeatedly (once per level). FP-growth scans the database only twice to build a compact FP-tree, and then mines frequent itemsets directly from it by recursively building conditional FP-trees, without candidate generation."*

### FP-tree 的核心思想 { #s4 }

![L02 Slide 4](../assets/slides/L02/s004.jpg){ .slide loading=lazy }

相同前缀的事务共用路径；建树后不再扫库（解决缺点 2），不生成候选（解决缺点 1）。

!!! warning "易错点：到底扫描几次？"
    本页说 "scan **once**"，但建树需 **two scans**（数频率 + 插入建树）。问扫描次数答 **two**。

## FP-tree 方法四步总览 { #sec-1-four-steps }

### FP-tree 方法的四个步骤 { #s5 }

![L02 Slide 5](../assets/slides/L02/s005.jpg){ .slide loading=lazy }

Step 1–2 建树（两次扫库），Step 3–4 挖掘（FP-growth，只用树）。

!!! tip "考点"
    官方答案格式（2019、2022）：Item–Frequency 表 + ordered frequent items 表 → FP-tree + header table → 每个项的 conditional pattern base、频率表、conditional FP-tree → 全部频繁项集及支持度。

## Step 1：求有序频繁项 { #sec-1-step1-ordered-items }

### Step 1 逐步演示：数频率 → 删不频繁项 → 排序 { #s9 }
<span id="s10"></span><span id="s11"></span><span id="s12"></span>

![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 9–12 页原图（逐步展示）"
    ![L02 Slide 9](../assets/slides/L02/s009.jpg){ .slide loading=lazy }
    ![L02 Slide 10](../assets/slides/L02/s010.jpg){ .slide loading=lazy }
    ![L02 Slide 11](../assets/slides/L02/s011.jpg){ .slide loading=lazy }
    ![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

**第 1 次扫描**：a 4, b 4, d 3, e 3, f 3, g 3；c, h, i, j, k 各 1（删掉）。频繁项按**频率降序、并列按字母序**：

$$
a\succ b\succ d\succ e\succ f\succ g
$$

有序频繁项共 20 个（原 25 个）。频率降序让高频项靠近根、多共享前缀；并列按字母序使答案唯一。

!!! warning "易错点"
    - 本例降序恰好等于字母序，是巧合。2022 Final：a 3, h 6, k 3, p 5, q 5 → 正确顺序 **h, p, q, a, k**。
    - 某条事务的项全被删光则不插入树，但仍计入事务总数。

!!! tip "考点"
    写法：*Item–Frequency* 全表 → *Sorted frequent items* → *TID / Items bought / (ordered) frequent items* 三列表。*"Scan the database once to count the frequency of each item; remove infrequent items; sort the frequent items in each transaction in descending order of frequency (ties broken alphabetically)."*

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

1. **FP-tree**：root 不存项；结点写 "项:计数"（a:4 = 4 条事务经过此结点）。
2. **头表 (header table)**（Item / Head of node-link）：按全局顺序列出频繁项，指针指向该项**第一个**结点；同名结点用 **node-link** 串成链表。

项 x 的支持度 = node-link 上所有 x 结点计数之和（b = 3 + 1 = 4）。

!!! warning "易错点"
    只有**从根开始相同的前缀**才共享（TID 300 以 b 开头，须在 root 下新开 b:1）；共享时沿途**每个**结点 +1。

!!! tip "考点"
    画图要点：root；结点写 item:count；画头表 (Item / Head of node-link) 并用箭头串起同名结点；头表顺序 = 全局排序。*"Scan the database the second time. For each transaction, insert its sorted frequent items into the tree as a path from the root: if a prefix already exists, increase the counts of the nodes along the shared prefix by 1; otherwise create new nodes with count 1 and link them to the node-links of the corresponding items."*

## Step 3：为每个项构造条件 FP-tree { #sec-1-step3-conditional-trees }

### 最终的 FP-tree 与头表 { #s21 }
<span id="s22"></span>

![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21–22 页原图（逐步展示）"
    ![L02 Slide 21](../assets/slides/L02/s021.jpg){ .slide loading=lazy }
    ![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

此后只用头表 + FP-tree，不再需要原数据库。挖掘顺序：从头表**最下面**往上，g → f → e → d → b → a。

### 条件 FP-tree on “g” { #s23 }
<span id="s24"></span><span id="s25"></span><span id="s26"></span>

![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 23–26 页原图（逐步展示）"
    ![L02 Slide 23](../assets/slides/L02/s023.jpg){ .slide loading=lazy }
    ![L02 Slide 24](../assets/slides/L02/s024.jpg){ .slide loading=lazy }
    ![L02 Slide 25](../assets/slides/L02/s025.jpg){ .slide loading=lazy }
    ![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

!!! abstract "通用方法：对项 x 构造条件 FP-tree 的五步"
    1. 沿 node-link 找到所有 x 结点。
    2. 对每个 x 结点取**前缀路径 (prefix path)**，路径上**每个结点的计数改成该 x 结点的计数**；本课程把 x 也写进去，如 (a:1, b:1, …, x:1)。
    3. **数频率**：x 的频率 = sup({x})，其他项 y 的频率 = sup({x, y})。
    4. **筛选并重排**：保留频率 ≥ 阈值的项，按此表中的频率降序（并列按字母序）重排，得 x 的**条件模式基 (conditional pattern base)**。
    5. **建条件 FP-tree**：元组**去掉 x**，像 Step 2 一样插入新树（带头表），标注 sup({x})。

g：三条前缀路径 (a, b, d, e, f, g)、(a, b, e, g)、(a, f, g) 各计 1；频率 a 3, b 2, d 1, e 2, f 2, g 3 → 只留 a、g，条件模式基 {(a:1, g:1) ×3} → **root → a:3**；sup({g}) = 3。输出 {g}:3，{a, g}:3。

!!! warning "易错点"
    前缀路径计数一律改成**该 x 结点的计数**（不能照抄 a:4、b:3），只**向上**取；条件树**不含 x 本身**。

### 条件 FP-tree on “f” { #s27 }
<span id="s28"></span><span id="s29"></span><span id="s30"></span>

![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 27–30 页原图（逐步展示）"
    ![L02 Slide 27](../assets/slides/L02/s027.jpg){ .slide loading=lazy }
    ![L02 Slide 28](../assets/slides/L02/s028.jpg){ .slide loading=lazy }
    ![L02 Slide 29](../assets/slides/L02/s029.jpg){ .slide loading=lazy }
    ![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

前缀路径 (a, b, d, e, f)、(a, f)、(b, d, e, f)；频率 a 2, b 2, d 2, e 2 → 只有 f 达标，条件树**只有 root**；只输出 {f}:3。

### 条件 FP-tree on “e” { #s31 }
<span id="s32"></span>

![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

??? abstract "查看第 31–32 页原图（逐步展示）"
    ![L02 Slide 31](../assets/slides/L02/s031.jpg){ .slide loading=lazy }
    ![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

前缀路径 (a, b, d, e)、(a, b, e)、(b, d, e)；频率 a 2, b 3, d 2 → 保留 b，条件树 **root → b:3**；输出 {e}:3，{b, e}:3。

### 条件 FP-tree on “d” { #s33 }
<span id="s34"></span>

![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 33–34 页原图（逐步展示）"
    ![L02 Slide 33](../assets/slides/L02/s033.jpg){ .slide loading=lazy }
    ![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

前缀路径：d:2 → **(a:2, b:2, d:2)**（不是 (a:4, b:3, d:2)）；d:1 → (b:1, d:1)。频率 a 2, b 3 → 删 a，合并为 **root → b:3**；输出 {d}:3，{b, d}:3。

### 条件 FP-tree on “b” { #s35 }
<span id="s36"></span>

![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L02 Slide 35](../assets/slides/L02/s035.jpg){ .slide loading=lazy }
    ![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

前缀路径 (a:3, b:3)、(b:1)；频率 a 3, b 4 → 按条件频率重排为 {(b:3, a:3), (b:1)}，条件树 **root → a:3**；输出 {b}:4，{a, b}:3。

!!! warning "易错点：条件树内部要按条件频率重新排序"
    按**条件频率**重新降序（并列按字母序），不沿用全局顺序。2020 Final Q1 的 {b} 条件树头表为 g, f, a, d（g 9 > f 8 > a 6 = d 6），与全局顺序 f 28 > g 19 > d 14 > a 13 不同；2019、2022 亦如此，如 (h:2, q:2) ⇒ (q:2, h:2)。

### 条件 FP-tree on “a” { #s37 }
<span id="s38"></span>

![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L02 Slide 37](../assets/slides/L02/s037.jpg){ .slide loading=lazy }
    ![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

a:4 挂在 root 下，条件树**只有 root**；只输出 {a}:4（头表第一个项的条件树一定为空）。

!!! tip "考点：官方答案的标准格式"
    官方答案（2019、2022）以 g 为例：

    ```text
    Conditional FP-tree on "g"          count(g) = 3
    (a:1, b:1, d:1, e:1, f:1, g:1)          (a:1, g:1)
    (a:1, b:1, e:1, g:1)              =>    (a:1, g:1)
    (a:1, f:1, g:1)                         (a:1, g:1)

    Item  Freq                Item  Freq
    a     3                   a     3
    b     2          =>       g     3
    d     1
    e     2                   Item | Head        root
    f     2                   a    | ------>      |
    g     3                                      a:3          {a, g}:3
    ```

    *"For item g, we follow the node-links of g to collect all prefix paths of g, setting the count of every node in a prefix path to the count of the g node. The items whose frequencies in the conditional pattern base are below the threshold are removed. The remaining prefix paths are inserted into a new tree, which is the conditional FP-tree of g."*

## Step 4：读出频繁模式 { #sec-1-step4-frequent-patterns }

### 由条件 FP-tree 生成频繁项集 { #s45 }

![L02 Slide 45](../assets/slides/L02/s045.jpg){ .slide loading=lazy }

**Before**：处理 x 时先输出 {x}（条件树为空也要输出）；**After**：条件树中结点 y:c ⇒ 输出 {y, x}:c（取 y 结点计数，不是 sup({x})）；多结点单路径或有分叉时按 [伪代码](#s50) 组合或递归。

**最终答案（10 个）**：{a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3，{a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3。

!!! tip "考点"
    最后**汇总列出所有频繁项集**（官方 2019、2022："Freq itemsets = {{g}, {a,g}, {f}, {e}, {b,e}, {d}, {b,d}, {b}, {a,b}, {a}}"），最好带支持度；"draw all (conditional) FP-trees"（2019 Final）时空条件树也要画（只画 root）。

## FP-tree 的复杂度与性质 { #sec-1-complexity }

### 复杂度 (Complexity) { #s46 }

![L02 Slide 46](../assets/slides/L02/s046.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"What is the complexity of building an FP-tree?"* → *"It needs only two scans of the database: the first scan collects the frequent items (and their frequencies); the second scan constructs the FP-tree. The cost of inserting a transaction is proportional to the number of frequent items in that transaction."*

### FP-tree 的大小 (Size of the FP-tree) { #s47 }

![L02 Slide 47](../assets/slides/L02/s047.jpg){ .slide loading=lazy }

$$
\#\text{nodes}(\text{FP-tree})\le\sum_{t\in D}\lvert t'\rvert
$$

每条事务最多新建 $\lvert t'\rvert$ 个结点；本例 14 ≤ 20，无公共前缀时取等号。

### 树的高度 (Height of the Tree) { #s48 }

![L02 Slide 48](../assets/slides/L02/s048.jpg){ .slide loading=lazy }

$$
\text{height}(\text{FP-tree})\le\max_{t\in D}\lvert t'\rvert
$$

每条根路径都是某事务的有序频繁项（或其前缀）；本例高度 6。

!!! quote "2026 课上老师补充（12 Sept）：FP-tree 的术语与树高"
    **horizontal link** = node-link；depth / height of the tree ⇒ max. # of freq. items in a trans.（TID 100 有 6 个，树高 ≤ 6）。

### 压缩性 (Compression) { #s49 }

![L02 Slide 49](../assets/slides/L02/s049.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"Yes, in terms of the number of items stored. The number of nodes is at most the total occurrences of frequent items, which is at most the total number of items in the original database, because infrequent items are removed and transactions sharing a common prefix share the same path. In the worst case (no common prefixes) there is no compression, and since each node also stores a count and pointers, the FP-tree may not save memory in bytes."*

## FP-growth 算法细节 { #sec-1-fp-growth-algorithm }

### FP-growth(Tree, α) 伪代码 { #s50 }

![L02 Slide 50](../assets/slides/L02/s050.jpg){ .slide loading=lazy }

Tree 为当前（条件）FP-tree，α 为当前后缀；最初调用 FP-growth(FP-tree, null)。**单路径**：直接输出全部 $2^k-1$ 个非空组合 β ∪ α，支持度 = β 中结点计数的**最小值**。**否则**头表从下往上对每个 $a_i$：输出 $\beta=a_i\cup\alpha$（支持度 = $a_i$ 在当前树中所有结点计数之和）→ 构造 β 的条件模式基与 $\text{Tree}_\beta$（[五步法](#s23)）→ 非空则递归。

!!! warning "易错点"
    单路径组合的支持度取所选结点计数的**最小值**（不是求和），共 $2^k-1$ 个，别漏多结点组合；递归时 α 变大（在 $\text{Tree}_{\{d\}}$ 里处理 c 得 β = {c, d}）。

!!! tip "考点"
    - 典型题：*"Apply FP-growth(T, NULL) … generate all the conditional FP-trees. What are the frequent patterns generated?"*（EX02）；*"Continue to generate all conditional FP-trees starting from the conditional FP-tree on {b}"*（2020 Final）。每棵条件树标出条件项集及支持度。
    - *"FP-growth is a divide-and-conquer, pattern-growth method. For each frequent item (from the bottom of the header table), it outputs the item appended to the current suffix, builds the item's conditional pattern base and conditional FP-tree, and recursively mines it. If a tree is a single path, all combinations of its nodes are output directly, with support equal to the minimum count among the chosen nodes."*

!!! quote "2026 课上老师补充（12 Sept）：单路径条件 FP-tree 怎么一次输出所有模式"
    假想 Cond. FP-tree on "g"（sup({g}) = 14），树 root — a:7 — b:5 — c:4：Step 1 输出 {g}:14；Step 2 枚举 {a, b, c} 的全部非空组合并加上 g：{a, g}:7，{b, g}:5，{c, g}:4，{a, b, g}:5，{a, c, g}:4，{b, c, g}:4，{a, b, c, g}:4（支持度 = 所选结点计数最小值，$2^3-1=7$ 个）。

!!! quote "2026 课上老师补充（12 Sept）：条件 FP-tree 不是单路径时——继续递归"
    假想 Cond. FP-tree on "g"（sup = 14，阈值 3），非单路径 → else 分支，从下往上 c、b、a 建条件树：

    ```text
                   root
            /        |        \
         a:10       b:2       c:1
         /   \       |
      b:6    c:1    c:1
       |
      c:3
    ```

    {c, g}（6）的条件树 root→a:4→b:3、root→b:1 仍非单路径，再递归：{b, c, g}（4）→ root—a:3；{a, c, g}（4）空；{b, g}（8）→ root—a:6；{a, g}（10）空。含 g 的频繁项集：{g}:14，{c, g}:6，{b, c, g}:4，{a, b, c, g}:3，{a, c, g}:4，{b, g}:8，{a, b, g}:6，{a, g}:10。

### ✍️ 练习 · 2026 课堂练习（16 Sept）· In-class Exercise 2 Q1：在给定 FP-tree 上执行 FP-growth(T, NULL) { #EX26-16Sept-1 }

<span class="src src-ex26">2026 课堂练习（16 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[最终的 FP-tree 与头表](#s21)、[条件 FP-tree on “g”](#s23)、[由条件 FP-tree 生成频繁项集](#s45)、[由条件 FP-tree 生成频繁项集](#s45)、[FP-growth(Tree, α) 伪代码](#s50)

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
    官方第一句："The given tree does NOT contain a single path"（根有 f、c、b 三个孩子），走 else 分支，头表从下往上 a → b → c → f。每棵条件树按 ① 条件模式基（含条件项，计数 = 条件项结点计数）② 频率 ③ 去掉 < 3 的项 ④ 按频率降序 ⑤ 条件项集支持度 ⑥ 划掉条件项后的路径 ⑦ 条件 FP-tree（含头表）写；另写输出 **①** = 建树前输出的 β 及支持度，**②** = 单路径组合输出的模式（没有写 ✗）。各项支持度：f 10，c 3 + 6 = 9，b 4 + 4 = 8，a 3 + 4 = 7。

    ---

    **(1) Cond. FP-tree on {a}**，⑤ support = **7**。输出：① {a}:7；② ✗（不是单路径，要递归）。

    - ① {a, c, f}:3 ; {a, b, c}:4
    - ② item | freq：a 7，b 4，c 3 + 4 = 7，f 3
    - ③ 全部 ≥ 3，保留
    - ④ a 7，c 7，b 4，f 3（按条件频率重新排序，c 排到最前）
    - ⑥ {~~a~~, c, f}:3 ; {~~a~~, c, b}:4
    - ⑦ 插入 (c, f):3、(c, b):4，共享前缀 c：

    ```text
    头表: c → c:7,  b → b:4,  f → f:3

          root
           |
          c:7
         /   \
       f:3   b:4
    ```

    不是单路径 → 调用 FP-growth(Tree_a, {a})，从下往上处理 f、b、c：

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

    共 11 个频繁模式。

    **考场标准答法（English）**：*The tree is not a single path, so we process the header items from the bottom: a, b, c, f.*

    - *a (support 7): conditional pattern base {(c, f):3, (c, b):4}; counts c 7, b 4, f 3; conditional FP-tree root–c:7 with children f:3 and b:4 (not a single path). Recursively: on {f, a} (support 3) the tree is root–c:3, giving {a, c, f}:3; on {b, a} (support 4) the tree is root–c:4, giving {a, b, c}:4; on {c, a} (support 7) the tree is empty.*
    - *b (support 8): base {(c):4}; tree root–c:4, giving {b, c}:4.*
    - *c (support 9): base {(f):3}; tree root–f:3, giving {c, f}:3.*
    - *f (support 10): empty tree.*
    - *Frequent patterns: a:7, af:3, acf:3, ab:4, abc:4, ac:7, b:8, bc:4, c:9, cf:3, f:10.*

!!! warning "易错点"
    前缀路径计数取**条件项结点**的计数（a:3 的前缀 (f, c) 计 3）；按**条件频率**重排（{a} 条件树中 c 7 在最前）；f 和 b 不在同一路径，没有 {a, b, f}；{c, a} 条件树为空但 {c, a}:7 仍要输出。

### ✍️ 练习 · 2026 HW1 Q2 · 改造 FP-growth 求 Top-K 闭项集 (closed itemsets) { #HW26-1-Q2 }

<span class="src src-hw26">2026 HW1 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[FP-tree 方法的四个步骤](#s5)、[Step 1 逐步演示：数频率 → 删不频繁项 → 排序](#s9)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[由条件 FP-tree 生成频繁项集](#s45)、[FP-growth(Tree, α) 伪代码](#s50)、[L01 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](L01-association-rules.md#s9)、[L18 · 关联分析与聚类的进阶问题](L18-advanced-topics.md#s2)

!!! note "前置知识：闭项集 (closed itemset) 与极大频繁项集 (maximal frequent itemset)"
    - **闭项集**：X 是闭的 ⇔ **不存在**真超集 Y 与 X 的支持度**相同**；**闭频繁项集**：既频繁又闭。
    - **极大频繁项集 (maximal frequent itemset)**：X 频繁，且**不存在**任何频繁的真超集。极大 ⊆ 闭频繁 ⊆ 频繁。
    - 闭项集是频繁项集的无损压缩：任一频繁项集的支持度 = 包含它的闭项集支持度的最大值；极大项集做不到。
    - **K-th greatest in a multi-set**：重复值分开算（{4, 4, 3, 2} 第 2 大是 4，{4, 3, 3, 2} 第 2 大是 3）。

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

    **segment**：单路径上计数相同的连续结点（如 a:5 → b:5 → c:3 → d:3 → e:1 分为 {a, b}:5、{c, d}:3、{e}:1）。缺祖先、或段内没选最深结点的组合，补上后支持度不变，都不闭；所以每段只取最深结点 N 到根的所有结点，候选从 $2^k-1$ 降到段数。**thr**：A 中已有闭项集的第 K 大支持度是真实阈值的下界，只升不降，低于它的项集可提前丢弃。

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

    读法：2026 版 PDF 两处 "If ∄ …" 印成了 "If ∃ …"，应读作 ∄（官方演示中 A:3 正是**因为存在** DA:3 而**不**插入）；main 第 3 步的 "(β∪α).count" 指当前 $I_B$ 的支持度；A、B、thr 是全局变量，只初始化一次。

    ---

    **(a)(ii) 官方演示（K = 2）**

    **Step 1**：A 3，B 1，C 2，D 3 → 排序 A 3，D 3，C 2，B 1（thr 初始为 1，全部保留）。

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
        - 解释：C 的条件树为单路径 root → A:2 → D:2，一段，生成 {C, D, A}:2（官方说该段 support 为 3，是原 FP-tree 上的计数；条件树中为 2）。A 为空，2 ≥ thr = 1，插入。
    - **处理 D**：官方 "When processing item D, we first generate pattern β = (D:3) and put it into B. Along the conditional FP-tree of β, which is a single path A-root, we have only one segment, i.e., A, with the corresponding support equal to 3. Thus, we generate pattern (DA:3) and put it into A. At this moment, A = {DA:3, CDA:2} and B = {D:3, C:2, B:1}."
        - 解释：条件树 root → A:3，生成 {D, A}:3；A 中 CDA:2 虽是超集但支持度不同，插入。
    - **处理 A**：官方 "When processing item A, we first generate pattern β = (A:3) and put it into B. Along the conditional FP-tree of β, which is a single path root, we have no segments. At this moment, A = {DA:3, CDA:2} and B = {A:3, D:3, C:2, B:1}."

    **Post-processing on B**（main 第 3 步）：官方原文：

    - (A:3) is not included in A since (DA:3) is in A, which is a superset of (A:3), has the same support of (A:3).
    - (D:3) is not included in A for the same reason.
    - (C:2) is not included in A for the same reason.（CDA:2 是它的超集，支持度同为 2）
    - (B:1) is included in A since it is closed.
    - As a result, A becomes {DA:3, CDA:2, B:1}.

    **Final filtering**：Finally, we perform to remove some closed itemsets from A each of which has its support less than the k-th greatest support of the closed itemsets (thr = 2). This step excludes (B:1) from A and thus the final result is {DA:3, CDA:2}.

    解释：支持度多重集 {3, 2, 1}，K = 2 时第 2 大是 2，删 B:1（若按伪代码的动态阈值，B:1 当场就不会插入，结果相同）。

    ---

    **(a)(iii) 官方：Ans: {ACD: 2, AD: 3, B:1}.** The illustration for the case of k=3 is similar to that for the case of k=2 except for the last step.

    解释：A 同上，K = 3 时第 3 大是 1，不删。

    ---

    **(b) 官方答案**

    Advantages:

    1. The number of possible frequent closed itemsets is much smaller than that of frequent itemsets, so the storage is smaller.
    2. We do not need to generate all possible frequent itemsets, so the execution time is shorter.
    3. Parameter K is more user-friendly compared with the support threshold parameter.

    Disadvantages:

    1. We need to expand the closed frequent itemset in order to check whether an itemset is frequent or not.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    **考场标准答法（English，(a)(i) 要点）**：*We adapt FP-growth in two ways. (1) Segments: when a (conditional) FP-tree is a single path, we partition the path into segments of consecutive nodes with the same count, and for each segment we generate only one pattern: the deepest node of the segment together with all nodes above it, unioned with α. Other combinations cannot be closed, because adding the missing ancestors or the deeper nodes of the same segment keeps the support unchanged. A pattern is inserted into the result set A only if A has no superset with the same count. Patterns $a_i\cup\alpha$ generated in the non-single-path case are kept in a candidate set B and checked at the end, in descending order of size, against A. (2) Dynamic threshold: we maintain thr = the K-th greatest support of the itemsets in A, a lower bound of the true K-th greatest closed support, and discard itemsets with support below thr. Finally we remove from A all itemsets with support below the K-th greatest support and output A.*

### ✍️ 练习 · 历年作业 HW1 Q3 (A03) · 频繁 / 闭频繁 / 极大频繁项集，以及用 FP-growth 求闭频繁项集 { #PHW1-Q3 }

<span class="src src-hwpast">历年作业 HW1 Q3 (A03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[L01 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](L01-association-rules.md#s9)、[FP-tree 方法的四个步骤](#s5)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[FP-growth(Tree, α) 伪代码](#s50)、[L18 · 关联分析与聚类的进阶问题](L18-advanced-topics.md#s2)

闭项集 / 极大项集概念见 [HW26-1-Q2](#HW26-1-Q2) 的前置知识。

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
    交易：{C, D}、{A, B}、{C, D}、{A, C, D}、{A}、{D}；阈值 2。支持度：A 3，B 1，C 3，D 4，CD 3，AB、AC、AD、ACD 均为 1。

    **(a) 官方答案**

    - i. F<sub>c</sub> = {<{A},3>, <{C},3>, <{D},4>, <{C,D},3>}
    - ii. C<sub>c</sub> = {<{A},3>, <{D},4>, <{C,D},3>}
    - iii. M<sub>c</sub> = {<{A},3>, <{C,D},3>}

    {C}:3 不闭（{C, D} 也是 3）；{D}:4 闭但不极大（{C, D} 频繁，支持度 3 ≠ 4）；{A}:3、{C, D}:3 无频繁超集，既闭又极大。

    **(b) 官方答案**

    Advantages:

    1. According to closed frequent itemsets with C<sub>c</sub>, we can generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>). However, according to maximal frequent itemsets with M<sub>c</sub>, we cannot generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>).
    2. Closed frequent itemsets are useful to remove some of the redundant association rules. According to the concept of closed frequent itemsets, we can define redundant association rules as follows. X → Y is redundant if there exists another rule X' → Y' where X' ⊂ X and Y' ⊂ Y, and their support and confidence are the same. Such redundant rules are not generated if closed frequent itemsets are used for rule generation.

    Disadvantages:

    1. The number of possible closed frequent itemsets is much larger than that of frequent itemsets. So the storage is larger.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    解释：由 C<sub>c</sub> 可还原 {C} 的支持度 = sup({C, D}) = 3，M<sub>c</sub> 不知道 D 的支持度是 4；缺点 1 的比较对象是 maximal：M ⊆ C ⊆ F（本例 2 ⊆ 3 ⊆ 4 个），闭频繁项集比极大的多。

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

    读法："an itemset I in A" 指 β∪α 的**超集** I；"β ← a set of nodes N to the root" 指 N 到根路径上的全部结点；结构同 [HW26-1-Q2](#HW26-1-Q2)，无 thr，固定阈值 2。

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

    **Conditional tree on C**：Trans（官方写法含条件项本身）：D:1, A:1, C:1 ／ D:2, C:2。

    | item | freq |
    |---|---|
    | A | 1 |
    | D | 3 |
    | C | 3 |

    去掉 A（1 < 2）后：D 3，C 3。Conditional tree：root → D:3（header D → D:3）。

    B = {<{C},3>}；条件树是单路径，只有一段 {D}:3，生成 {C, D}:3，A 中没有超集，插入：A = {<{C,D},3>}。

    **Conditional tree on A**：Trans：D:1, A:1 ／ A:2。freq：D 1，A 3 → 去掉 D → 条件树只有 root（空）。

    B = {<{C},3>, <{A},3>}，A = {<{C,D},3>}

    **Conditional tree on D**：Trans：D:4 → 条件树为空。

    B = {<{C},3>, <{A},3>, <{D},4>}，A = {<{C,D},3>}

    **Last Step**：B 中都是 1-项集，逐个检查：

    - {C}:3：A 中 {C, D}:3 是超集且支持度相同 → 不闭，不插入；
    - {A}:3：A 中没有它的超集 → 插入；
    - {D}:4：{C, D} 是超集，但支持度 3 ≠ 4 → 插入。

    Finally, A = {<{C,D},3>, <{D},4>, <{A},3>}，与 (a)(ii) 的 C<sub>c</sub> 一致。

    **考场标准答法（English，(a) 与 (c) 要点）**：*(a) F<sub>c</sub> = {⟨{A},3⟩, ⟨{C},3⟩, ⟨{D},4⟩, ⟨{C,D},3⟩}; {C} is not closed because its superset {C,D} has the same count 3, so C<sub>c</sub> = {⟨{A},3⟩, ⟨{D},4⟩, ⟨{C,D},3⟩}; {D} is not maximal because {C,D} is frequent, so M<sub>c</sub> = {⟨{A},3⟩, ⟨{C,D},3⟩}. (c) Run FP-growth processing header items from the bottom; on a single-path conditional tree generate only one pattern per segment of equal counts (the deepest node with all nodes above it) and insert it into A if A has no superset with the same count; keep the patterns $a_i\cup\alpha$ in B; finally check the itemsets of B in descending order of size and insert those without a same-count superset in A.*

!!! warning "易错点"
    "闭"看**支持度相同**的超集，"极大"看有没有**频繁**超集（{D}:4 闭但不极大）；M<sub>c</sub> 不能还原支持度，这是 closed 相对 maximal 的核心优点。

### ✍️ 练习 · 历年作业 HW1 Q5 (A05) · S<sub>K,l</sub>：指定长度项集中支持度前 l 大，FP-growth 改造 { #PHW1-Q5 }

<span class="src src-hwpast">历年作业 HW1 Q5 (A05)</span> <span class="ans ans-official">有官方解答</span> 知识点：[FP-tree 方法的四个步骤](#s5)、[Step 1 逐步演示：数频率 → 删不频繁项 → 排序](#s9)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[由条件 FP-tree 生成频繁项集](#s45)、[FP-growth(Tree, α) 伪代码](#s50)、[L01 · 把 Step 1 改写成"对每个 J 找大 J-项集"](L01-association-rules.md#s16)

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
    **题意**：对每个长度 K 取支持度多重集的第 l = 2 大 $s_2$ 为阈值，输出支持度 ≥ $s_2$ 的 K-项集（每种长度各取前 2 名，并列都算）。

    **交易**：{C, D}、{B, E, F}、{A, C, D}、{A, C, D}。

    **(a) 官方答案**

    - (i) S<sub>1,2</sub> = {C}, {D}
    - (ii) S<sub>2,2</sub> = {C, D}, {A, C}, {A, D}
    - (iii) S<sub>3,2</sub> = {A, C, D}, {B, E, F}

    **逐步核对**：

    | K | 支持度 ≥ 1 的 K-项集 | 支持度多重集 | 第 2 大 $s_2$ | S<sub>K,2</sub> |
    |---|---|---|---|---|
    | 1 | A 2，B 1，C 3，D 3，E 1，F 1 | {3, 3, 2, 1, 1, 1} | 3 | {C}, {D} |
    | 2 | CD 3，AC 2，AD 2，BE 1，BF 1，EF 1 | {3, 2, 2, 1, 1, 1} | 2 | {C,D}, {A,C}, {A,D} |
    | 3 | ACD 2，BEF 1 | {2, 1} | 1 | {A,C,D}, {B,E,F} |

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

    解释：同 HW26-1-Q2 的动态阈值，$x_K$ 是 $s_2$ 的下界，s = min{x1, x2, x3} 用来剪 FP-growth 的搜索。步骤 b 写 "greater than x"，但官方演示 x = 1 时 F:1、BF:1、BEF:1 都被插入，实际按 "≥ x" 执行。

    **官方演示**

    Counting → Sorting（s = 1，全部保留，并列按字母序）：C 3，D 3，A 2，B 1，E 1，F 1。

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

    头表从下往上处理 F、E、B、A、D、C。每处理一个项，就把新生成的 1、2、3-项集按步骤 a–f 更新到 L1、L2、L3（官方每步写出的 L1–L3 如下）：

    | 处理 | 条件树（官方写法含条件项） | 新生成的项集 | L1 | L2 | L3 |
    |---|---|---|---|---|---|
    | F（count 1） | B:1, E:1, F:1 → root→B:1→E:1 | F:1；单路径组合 BF:1、EF:1、BEF:1 | {F:1} | {BF:1, EF:1} | {BEF:1} |
    | E（count 1） | B:1, E:1 → root→B:1 | E:1；BE:1 | {E:1, F:1} | {BE:1, BF:1, EF:1} | {BEF:1} |
    | B（count 1） | B:1 → 空 | B:1 | {B:1, E:1, F:1} | 不变 | 不变 |
    | A（count 2） | C:2, D:2, A:2 → root→C:2→D:2 | A:2；AC:2、AD:2、ACD:2 | {A:2, B:1, E:1, F:1} | {AC:2, AD:2} | {ACD:2, BEF:1} |
    | D（count 3） | C:3, D:3 → root→C:3 | D:3；CD:3 | {A:2, D:3} | {CD:3, AC:2, AD:2} | {ACD:2, BEF:1} |
    | C（count 3） | C:3 → 空 | C:3 | **{C:3, D:3}** | **{CD:3, AC:2, AD:2}** | **{ACD:2, BEF:1}** |

    最后一行即官方框出的 "Final result"（官方在 D、C 两行把 CD:3 印成了 "AD: 3"）。

    处理 A 后 L2 第 2 大为 2，删去 BE、BF、EF；处理 D 后删 B、E、F；处理 C 后 L1 第 2 大变 3，删 A:2。x3 始终为 1，所以 s 一直是 1。

    **(c) 官方答案**

    1. By finding S<sub>k,l</sub>, we control the number of the resulting frequent itemsets (e.g., in case that finding frequent itemsets in the traditional problem returns a huge number of frequent itemsets, finding the frequent itemsets of S<sub>k,l</sub> can reduce the resulting frequent itemsets by returning some top ones only.).
    2. In the traditional problem of finding frequent itemsets, setting the hard threshold of support is not user-friendly. To deal with this issue, instead of specifying a hard "absolute" threshold, we can use a soft "relative" threshold.

    **考场标准答法（English，(b) 要点）**：*Yes. We run FP-growth with a dynamic support threshold s, initially 1, and keep for each K a current-best set $L_K$ and $x_K$, the l-th greatest support in $L_K$ (1 if fewer than l itemsets). Whenever FP-growth generates an itemset of size K, we insert it into $L_K$ if its support is at least $x_K$, recompute the l-th greatest support x of $L_K$, remove the itemsets with support below x, set $x_K$ = max{$x_K$, x}, and update s = min{$x_1, x_2, x_3$}. Conditional FP-trees are built with the current s. At the end, $L_K$ = $S_{K,l}$.*

!!! warning "易错点"
    第 l 大在**多重集**上取（{3, 3, 2, 1, 1, 1} 的第 2 大是 3），每个 K **各自**取阈值；动态阈值 s 取各 $x_K$ 的**最小值**。

## 本章知识点速查 { #summary }

| 量 | 公式 / 规则 |
|---|---|
| 项的支持度（从树上读） | node-link 上所有结点计数之和 |
| 条件模式基 | 前缀路径计数 = 该 x 结点的计数；y 的频率 = sup({x, y}) |
| 单路径组合 | $2^k-1$ 个，支持度取所选结点最小计数 |
| 扫描次数 / 插入代价 | 2 次 / $\lvert t'\rvert$ |
| 大小 / 高度上界 | $\#\text{nodes}\le\sum_t\lvert t'\rvert$ / $\text{height}\le\max_t\lvert t'\rvert$ |

**步骤**：① 扫描 1：数频率 → 删不频繁项 → 频率降序、并列字母序；② 扫描 2：逐条插入，共享前缀 +1，否则新建 x:1，画头表与 node-link；③ 头表从下往上对每个 x：取前缀路径（计数改为 x 结点计数）→ 删不频繁项并按条件频率重排 → 去掉 x 建条件树；④ 先输出 {x}，单路径输出所有组合 ∪ {x}，有分叉则递归，空树停止；最后汇总全部频繁项集。

- **FP-tree**: *A prefix tree storing the sorted frequent items of every transaction as a path from the root; each node stores an item and a count, and nodes with the same item are linked by node-links.*
- **Header table**: *Lists all frequent items in descending order of frequency, each with a pointer (head of node-link) to the first node of that item.*

| 方面 | Apriori | FP-growth |
|---|---|---|
| 扫库次数 | 每层 1 次 | 2 次 |
| 候选项集 | 需要 | 不需要 |
| 搜索方式 | 逐层、广度优先 | 分而治之、递归、深度优先 |

**2020 Final 反推原 FP-tree**：项的支持度 = node-link 计数和；条件树根的孩子计数之和 ≤ 条件项集支持度（差值来自去掉条件项后变空的前缀路径，如 b 的条件树 root → a:3 而 sup({b}) = 4；2020 题中恰好相等，9 + 4 = 13）。
