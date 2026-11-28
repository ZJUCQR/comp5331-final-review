# L03 · FP-树 (FP-Tree)

!!! abstract "历年 Final 考到本章"
    [2019 Q2](../papers/final-2019.md#q2) · [2019 Q2（版本2）](../papers/final-2019.md#q2-v2) · [2020 Q1(a)](../papers/final-2020.md#q1a) · [2020 Q1(b)](../papers/final-2020.md#q1b) · [2022 Q2](../papers/final-2022.md#q2)

## 本章导学 { #intro }

**本章解决什么问题？** 与 L02 相同：给定事务数据库和支持度阈值，找出**所有**频繁项集 (frequent / "large" itemsets)。方法是 **FP-tree（Frequent Pattern Tree）+ FP-growth**：

1. 只扫描数据库**两次**，把有用信息压缩进一棵前缀树 (prefix tree)，即 FP-tree；
2. 之后**不再扫描数据库、也不生成候选项集**，对每个项构造条件 FP-tree (conditional FP-tree)，递归地把频繁项集"长"出来。

**考试重要程度：★★★★★（必考大题）。** 历年 Final 每份都有 FP-growth 大题：2019 Q2（阈值 2，画出所有（条件）FP-tree 并列出全部频繁项集）、2020 Q1（从给定的 {b} 条件 FP-tree 继续递归，并反推原始 FP-tree）、2022 Q2（完整建树 + 每个项的条件 FP-tree + 频繁项集）；课堂练习考 "Apply FP-growth(T, NULL)"；HW1 考"改造 FP-growth 求闭项集 (closed itemsets)"。每一步都要会手算、会画图、会按官方格式写。

## 问题回顾与动机：为什么需要 FP-tree { #sec-1-motivation }

### 频繁项集挖掘问题回顾 (Large Itemset Mining) { #s2 }

![L03 Slide 2](../assets/slides/L03/s002.jpg){ .slide loading=lazy }

> **Problem**: to find all "large" (or frequent) itemsets with support at least a threshold (i.e., itemsets with support >= 3)

本章贯穿始终的例子（5 条事务，阈值 = 3）：

| TID | Items Bought |
|---|---|
| 100 | a, b, c, d, e, f, g, h |
| 200 | a, f, g |
| 300 | b, d, e, f, j |
| 400 | a, b, d, i, k |
| 500 | a, b, e, g |

一共出现了 11 种不同的项 a–k，项的总出现次数为 $8+3+5+5+4=25$。

!!! note "前置知识：项集、事务、支持度"
    - **项集 (itemset)**：若干项的集合，含 k 个项的叫 **k-项集**；**事务 (transaction)**：一次购物的项集，用 TID 标识，全部事务构成数据库 $D$。
    - **支持度 (support)**：包含该项集的事务**个数**（本课程用个数，不用百分比）：

    $$
    \text{sup}(X)=\lvert\{t\in D\mid X\subseteq t\}\rvert
    $$

    - 例：{a, g} 被 TID 100、200、500 包含，$\text{sup}(\{a,g\})=3$。支持度 ≥ 阈值即**频繁 / 大项集 (frequent / large itemset)**，两种说法考试都会出现。

!!! tip "考点"
    英文定义：*"An itemset X is large (frequent) if its support, i.e., the number of transactions containing X, is at least the given support threshold. The problem is to find all large itemsets."*

### Apriori 的两个缺点 { #s3 }

![L03 Slide 3](../assets/slides/L03/s003.jpg){ .slide loading=lazy }

Apriori（L02）每层先做 **Candidate Generation**（Join + Prune 生成 $C_k$），再做 **Counting Step**（扫描数据库数支持度得 $L_k$）。两个缺点：

- **Disadvantage 1**（Candidate Generation）：*It is costly to handle a large number of candidate sets.* 候选集可能非常多，生成和存储代价很高。
- **Disadvantage 2**（Counting）：*It is tedious to repeatedly scan the database and check the candidate patterns.* 每一层都要重新扫描整个数据库，逐条检查事务包含哪些候选。

!!! note "前置知识：Apriori"
    **Property 2**（反单调性 anti-monotone）：若 S 不频繁，则 S 的任何真超集都不频繁。见 [L02 · 两条性质汇总](L02-association-rules.md#s25)。

!!! example "手算对比：用 Apriori 跑本章数据库"
    - 第 1 次扫描：$L_1$ = {a}:4, {b}:4, {d}:3, {e}:3, {f}:3, {g}:3。
    - $C_2$：6 个频繁项两两组合，共 $\binom{6}{2}=15$ 个候选；第 2 次扫描后只有 4 个达到 3：{a, b}:3、{a, g}:3、{b, d}:3、{b, e}:3。**15 个候选里 11 个白算了**。
    - $C_3$：Join 得 {a, b, g}、{b, d, e}；Prune：子集 {b, g}、{d, e} 不频繁 → 都删掉，$C_3=\varnothing$，结束。共 10 个频繁项集，与 FP-tree 方法**完全相同**。
    - 规模大时：若有 $10^4$ 个频繁单项，光 $C_2$ 就有 $\binom{10^4}{2}=\frac{10^4\times(10^4-1)}{2}\approx5\times10^7$ 个候选；若最长频繁项集长度为 k，Apriori 大约要扫描数据库 k 或 k+1 次。

!!! tip "考点"
    简答题常问 *"What are the disadvantages of Apriori? How does FP-growth overcome them?"* 标准答法：
    *"(1) Apriori may generate a huge number of candidate itemsets, which is costly to generate, store and count. (2) Apriori needs to scan the database repeatedly (once per level) to count the supports of the candidates. FP-growth scans the database only twice to build a compact FP-tree, and then mines frequent itemsets directly from the FP-tree by recursively building conditional FP-trees, without candidate generation."*

### FP-tree 的核心思想 { #s4 }

![L03 Slide 4](../assets/slides/L03/s004.jpg){ .slide loading=lazy }

1. *Scan the database once to store all essential information in a data structure called FP-tree (Frequent Pattern Tree).*
2. *The FP-tree is concise and is used in directly generating large itemsets.* FP-tree 很紧凑（相同前缀的事务共用路径），可以**直接**生成大项集，不需要候选。

**如何克服 Apriori 的缺点**：建好树后不再扫描数据库（针对 Disadvantage 2）；从树上"长出"频繁项集，不做"先猜候选、再数支持度"（针对 Disadvantage 1）。

!!! warning "易错点：到底扫描几次？"
    本页说 "scan the database **once**"，但建树实际需要 **two scans**（第 1 次数单项频率，第 2 次插入事务建树）。考试问 *"How many database scans does FP-growth need?"* 要答 **two**。

!!! note "前置知识：树的基本术语"
    根 (root)、父/子结点 (parent/child)、叶 (leaf)、路径 (path)。**前缀 (prefix)**：从根往下到某结点之前的一段路径；FP-tree 是**前缀树 (prefix tree / trie)**：开头相同的序列共用同一段路径，只在开始不同处分叉。**高度 (height)**：从根到最深结点经过的边数。

## FP-tree 方法四步总览 { #sec-1-four-steps }

### FP-tree 方法的四个步骤 { #s5 }

![L03 Slide 5](../assets/slides/L03/s005.jpg){ .slide loading=lazy }

- **Step 1**: *Deduce the ordered frequent items. For items with the same frequency, the order is given by the alphabetical order.* 求每条事务的"有序频繁项"；频率相同的项按字母序排。
- **Step 2**: *Construct the FP-tree from the above data.*
- **Step 3**: *From the FP-tree above, construct the FP-conditional tree for each item (or itemset).* 对每个项（递归时是每个项集）构造条件 FP-tree。
- **Step 4**: *Determine the frequent patterns.*

Step 1–2 是**建树**（两次扫描数据库），Step 3–4 是**挖掘**（只在树上操作，即 FP-growth）。

!!! tip "考点"
    按这四步组织答案（历年官方答案 2019、2022 的格式）：Item–Frequency 表 + ordered frequent items 表（Step 1）→ FP-tree + header table（Step 2）→ 每个项的 conditional pattern base、频率表、conditional FP-tree（Step 3）→ 全部频繁项集及支持度（Step 4）。

## Step 1：求有序频繁项 { #sec-1-step1-ordered-items }

### Step 1 逐步演示：数频率 → 删不频繁项 → 排序 { #s9 }
<span id="s10"></span><span id="s11"></span><span id="s12"></span>

![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 9–12 页原图（逐步展示）"
    ![L03 Slide 9](../assets/slides/L03/s009.jpg){ .slide loading=lazy }
    ![L03 Slide 10](../assets/slides/L03/s010.jpg){ .slide loading=lazy }
    ![L03 Slide 11](../assets/slides/L03/s011.jpg){ .slide loading=lazy }
    ![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

**第 1 次扫描：数每个项的频率。**

| Item | 出现在哪些 TID | Frequency | ≥ 3？ |
|---|---|---|---|
| a | 100, 200, 400, 500 | 4 | ✓ |
| b | 100, 300, 400, 500 | 4 | ✓ |
| c | 100 | 1 | ✗ |
| d | 100, 300, 400 | 3 | ✓ |
| e | 100, 300, 500 | 3 | ✓ |
| f | 100, 200, 300 | 3 | ✓ |
| g | 100, 200, 500 | 3 | ✓ |
| h | 100 | 1 | ✗ |
| i | 400 | 1 | ✗ |
| j | 300 | 1 | ✗ |
| k | 400 | 1 | ✗ |

**删掉不频繁项并排序。** 只保留频率 ≥ 3 的 6 个**频繁项 (frequent items)**，按**频率降序**、并列按字母序：a 4, b 4, d 3, e 3, f 3, g 3。全局顺序：

$$
a\succ b\succ d\succ e\succ f\succ g
$$

**每条事务的有序频繁项**（删掉不频繁项，再按全局顺序排列）：

| TID | Items Bought | 删掉的不频繁项 | (Ordered) Frequent Items | 个数 |
|---|---|---|---|---|
| 100 | a, b, c, d, e, f, g, h | c, h | a, b, d, e, f, g | 6 |
| 200 | a, f, g | 无 | a, f, g | 3 |
| 300 | b, d, e, f, j | j | b, d, e, f | 4 |
| 400 | a, b, d, i, k | i, k | a, b, d | 3 |
| 500 | a, b, e, g | 无 | a, b, e, g | 4 |

有序频繁项总数 $6+3+4+3+4=20$（原来 25 个，删掉了 c, h, j, i, k 共 5 个）。

**为什么？**

- **删不频繁项**：由 Property 2，含不频繁项（如 c，支持度 1）的项集不可能频繁，提前删掉让树更小。
- **按频率降序**：高频项靠近根，不同事务更容易共享前缀路径，树更紧凑（启发式，不保证最小）。
- **并列按字母序**：让结果**唯一确定**；顺序不同树形就不同，考试按此规则，否则与标准答案不一致会扣分。

!!! warning "易错点"
    - 本例的降序结果 a, b, d, e, f, g **恰好**和字母序一样，这是巧合！一般情况必须**先按频率降序、频率相同再按字母序**。例如 2022 Final 中频繁项为 a 3, h 6, k 3, p 5, q 5，正确顺序是 **h, p, q, a, k**，而不是 a, h, k, p, q。
    - 删项和排序要对**每条**事务做；不要漏掉"整条事务的频繁项都被删光"的情况（那条事务就不插入树，但它仍然算在事务总数里）。
    - 阈值是 "≥ 3"，频率恰好等于 3 的 d、e、f、g 也是频繁的。

!!! tip "考点"
    标准写法：*Item–Frequency* 全表 → *Sorted frequent items* → *TID / Items bought / (ordered) frequent items* 三列表。英文要点：*"Scan the database once to count the frequency of each item; remove infrequent items; sort the frequent items in each transaction in descending order of frequency (ties broken alphabetically)."*

## Step 2：构建 FP-tree { #sec-1-step2-build-tree }

### 逐条插入事务，建出 FP-tree { #s14 }
<span id="s15"></span><span id="s16"></span><span id="s17"></span><span id="s18"></span><span id="s19"></span>

![L03 Slide 19](../assets/slides/L03/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 14–19 页原图（逐步展示）"
    ![L03 Slide 14](../assets/slides/L03/s014.jpg){ .slide loading=lazy }
    ![L03 Slide 15](../assets/slides/L03/s015.jpg){ .slide loading=lazy }
    ![L03 Slide 16](../assets/slides/L03/s016.jpg){ .slide loading=lazy }
    ![L03 Slide 17](../assets/slides/L03/s017.jpg){ .slide loading=lazy }
    ![L03 Slide 18](../assets/slides/L03/s018.jpg){ .slide loading=lazy }
    ![L03 Slide 19](../assets/slides/L03/s019.jpg){ .slide loading=lazy }

1. **FP-tree 本身**：root 不存项；其余结点写成 "项:计数"，如 a:4 表示"有 4 条事务从根出发经过这个 a 结点"。
2. **头表 (header table)**（列 "Item" 和 "Head of node-link"）：按全局顺序列出所有频繁项，每行一个指针指向树中**第一个**该项的结点；所有同名结点用 **node-link（结点链）** 串成一条链表（每个结点的 node-link 指向**下一个同名结点**），沿链即可找到某项的所有结点，Step 3 靠它工作。

**插入规则（每条事务都这样做）：**

```text
for each transaction t (按 TID 顺序):
    t' = t 的有序频繁项序列          # Step 1 的结果
    cur = root
    for each item x in t'（从左到右）:
        if cur 已有一个项为 x 的子结点 child:
            child.count += 1           # 共享前缀，计数加 1
        else:
            新建子结点 x:1 挂在 cur 下面
            把新结点接到 x 的 node-link 链上
        cur = 这个 x 结点
```

逐条手算：

- **TID 100 (a, b, d, e, f, g)**：树为空，新建一整条路径，计数都为 1（6 个结点）。
- **TID 200 (a, f, g)**：root 已有 a → **a:2**；a 下没有 f → 新建 f:1，再在其下新建 g:1，并接入 f、g 的 node-link（8 个结点）。
- **TID 300 (b, d, e, f)**：root 下**没有 b** → 新开分支 b:1 → d:1 → e:1 → f:1。虽然 a 下已有 b，但前缀不同，**不能共用**（12 个结点）。
- **TID 400 (a, b, d)**：路径 root → a → b → d 已存在，不新建结点，沿途计数各加 1：**a:3、b:2、d:2**。
- **TID 500 (a, b, e, g)**：**a:4**、**b:3**；b 下没有 e → 新建 e:1，再新建 g:1，接入 node-link（14 个结点）。

**最终的 FP-tree：**

```text
root
├── a:4
│   ├── b:3
│   │   ├── d:2
│   │   │   └── e:1
│   │   │       └── f:1
│   │   │           └── g:1
│   │   └── e:1
│   │       └── g:1
│   └── f:1
│       └── g:1
└── b:1
    └── d:1
        └── e:1
            └── f:1
```

**头表与 node-link 链：**

| Item | node-link 链上的结点（括号内为从根到该结点的路径） | 计数之和 = 支持度 |
|---|---|---|
| a | a:4 (a) | 4 |
| b | b:3 (a-b) → b:1 (b) | 3 + 1 = 4 |
| d | d:2 (a-b-d) → d:1 (b-d) | 2 + 1 = 3 |
| e | e:1 (a-b-d-e) → e:1 (a-b-e) → e:1 (b-d-e) | 1 + 1 + 1 = 3 |
| f | f:1 (a-b-d-e-f) → f:1 (a-f) → f:1 (b-d-e-f) | 1 + 1 + 1 = 3 |
| g | g:1 (a-b-d-e-f-g) → g:1 (a-b-e-g) → g:1 (a-f-g) | 1 + 1 + 1 = 3 |

**自检**：每个项所有结点计数之和 = 它在 Step 1 中的频率（每条含 x 的事务插入时恰好让**一个** x 结点计数加 1）：

$$
\text{sup}(x)=\sum_{v\in\text{node-link}(x)}\text{count}(v)
$$

!!! info "直观理解：FP-tree 为什么不丢信息"
    每条事务的有序频繁项序列对应一条从根出发的路径，计数记录"多少条事务走过这里"。20 个项出现只需 14 个结点，任何项集的支持度都能从树上算出，挖掘不再需要原数据库。

!!! warning "易错点"
    - **只有"从根开始完全相同的前缀"才能共享**。TID 300 以 b 开头，即使 a 下面已有 b，也必须在 root 下新开 b:1。
    - 共享前缀时**沿途每个结点都要加 1**（TID 400 一次加了 a、b、d 三个结点）。
    - 一个项的支持度是它**所有**结点计数之和（b = 3 + 1 = 4），不是第一个结点的计数。

!!! tip "考点"
    几乎每年都考"Construct the FP-tree"。画图要点：(1) 根结点写 root；(2) 每个结点写 item:count；(3) 必须画头表 (Item / Head of node-link)，并用箭头把同名结点串起来；(4) 头表的行顺序 = 全局排序顺序。英文描述：*"Scan the database the second time. For each transaction, insert its sorted frequent items into the tree as a path from the root: if a prefix already exists, increase the counts of the nodes along the shared prefix by 1; otherwise create new nodes with count 1 and link them to the node-links of the corresponding items."*

## Step 3：为每个项构造条件 FP-tree { #sec-1-step3-conditional-trees }

### 最终的 FP-tree 与头表 { #s21 }
<span id="s22"></span>

![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21–22 页原图（逐步展示）"
    ![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }
    ![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

建好树后**原数据库就不再需要**，后面所有计算只用头表 + FP-tree。

**挖掘顺序**：从头表**最下面**往上，g → f → e → d → b → a（频率最低的先处理）。

!!! info "直观理解：为什么从下往上、每个项只看它上面的部分"
    把所有频繁项集按"其中排得最靠后的项"分类（含 g 的；含 f 不含 g 的；……；只含 a 的），各类互不重叠且覆盖全部。处理 x 时只取 x 结点**上方**的前缀路径，排在 x 后面的项不会出现，所以每个频繁项集恰好被找到一次——**分而治之 (divide-and-conquer)**。

### 条件 FP-tree on “g” { #s23 }
<span id="s24"></span><span id="s25"></span><span id="s26"></span>

![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 23–26 页原图（逐步展示）"
    ![L03 Slide 23](../assets/slides/L03/s023.jpg){ .slide loading=lazy }
    ![L03 Slide 24](../assets/slides/L03/s024.jpg){ .slide loading=lazy }
    ![L03 Slide 25](../assets/slides/L03/s025.jpg){ .slide loading=lazy }
    ![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

!!! abstract "通用方法：对项 x 构造条件 FP-tree 的五步"
    1. **沿 node-link 找到所有 x 结点**（从头表 x 行的指针出发）。
    2. **对每个 x 结点，取从根到它的路径**（前缀路径 prefix path），并把路径上**每个结点的计数都改成这个 x 结点的计数**。本课程把 x 本身也写进去，记成形如 (a:1, b:1, …, x:1) 的元组。
    3. **数频率**：把所有元组里同一项的计数加起来，得 Item–Frequency 表。其中 x 自己的频率 = sup({x})；其他项 y 的频率 = sup({x, y})。
    4. **筛选并重排**：只保留频率 ≥ 阈值的项，并按"在这张表里的频率"降序（并列按字母序）重排每个元组。筛选后的结果称为 x 的**条件模式基 (conditional pattern base)**。
    5. **建条件 FP-tree**：把筛选后的元组**去掉 x 本身**，像 Step 2 一样插入一棵新树，并配上头表。这棵树就是 "Cond. FP-tree on x"，并标注 sup({x})。

**第 1 个 g 结点**（TID 100）：路径 a:4 → b:3 → d:2 → e:1 → f:1 → g:1，计数全部按 g 的 1 记：

$$
(a{:}1,\ b{:}1,\ d{:}1,\ e{:}1,\ f{:}1,\ g{:}1)
$$

不能写 a:4、b:3、d:2：a:4 的 4 条事务中只有 1 条继续走到这个 g 结点。

**第 2 个 g 结点**（TID 500）：a:4 → b:3 → e:1 → g:1，元组 (a:1, b:1, e:1, g:1)。

**第 3 个 g 结点**（TID 200）：a:4 → f:1 → g:1，元组 (a:1, f:1, g:1)。Item–Frequency 表：

| Item | 在三个元组中的计数 | Frequency | 含义 |
|---|---|---|---|
| a | 1 + 1 + 1 | 3 | = sup({a, g}) |
| b | 1 + 1 + 0 | 2 | = sup({b, g}) |
| d | 1 + 0 + 0 | 1 | = sup({d, g}) |
| e | 1 + 1 + 0 | 2 | = sup({e, g}) |
| f | 1 + 0 + 1 | 2 | = sup({f, g}) |
| g | 1 + 1 + 1 | 3 | = sup({g}) |

**筛选、建条件树**：只有 a、g 达到阈值 3，b、d、e、f 删掉，得到

```text
{ (a:1, g:1),
  (a:1, g:1),
  (a:1, g:1) }     ← 课件标注为 conditional pattern base of "g"
```

新频率表 a 3, g 3。去掉 g 后三个元组都只剩 a:1，插入新树得 **root → a:3**，头表只有 a；sup({g}) = 3。

**得到的频繁项集**：{g}:3，{a, g}:3（取 a:3 的计数）。

!!! warning "易错点"
    - 前缀路径上的计数一律改成**该 x 结点的计数**（这里都是 1）。最常见的错误是照抄 a:4、b:3。
    - 前缀路径只**向上**取到根，绝不包括 x 结点下面的结点。
    - 条件树里**不包含 x 本身**：g 的条件树是 root → a:3，不是 root → a:3 → g:3。

### 条件 FP-tree on “f” { #s27 }
<span id="s28"></span><span id="s29"></span><span id="s30"></span>

![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 27–30 页原图（逐步展示）"
    ![L03 Slide 27](../assets/slides/L03/s027.jpg){ .slide loading=lazy }
    ![L03 Slide 28](../assets/slides/L03/s028.jpg){ .slide loading=lazy }
    ![L03 Slide 29](../assets/slides/L03/s029.jpg){ .slide loading=lazy }
    ![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

f 链上三个结点的前缀路径（只取上方，f 下面的 g:1 不算）：(a:1, b:1, d:1, e:1, f:1)、(a:1, f:1)、(b:1, d:1, e:1, f:1)。频率表：

| Item | 计数 | Frequency |
|---|---|---|
| a | 1 + 1 + 0 | 2 |
| b | 1 + 0 + 1 | 2 |
| d | 1 + 0 + 1 | 2 |
| e | 1 + 0 + 1 | 2 |
| f | 1 + 1 + 1 | 3 |
| g | 0 | 0 |

g 的频率为 0：g 排在 f 后面，只会出现在 f 的**下方**。

**筛选**：只有 f（3）达标，a、b、d、e 都是 2，全部删掉 → { (f:1), (f:1), (f:1) }；去掉 f 后为空，条件 FP-tree **只有 root**；sup({f}) = 3。

**结论**：只得到 {f}:3。

### 条件 FP-tree on “e” { #s31 }
<span id="s32"></span>

![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

??? abstract "查看第 31–32 页原图（逐步展示）"
    ![L03 Slide 31](../assets/slides/L03/s031.jpg){ .slide loading=lazy }
    ![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

e 链上有 3 个结点，计数都是 1：

| e 结点 | 从根到它的路径 | 元组 |
|---|---|---|
| 第 1 个 | a:4 → b:3 → d:2 → e:1 | (a:1, b:1, d:1, e:1) |
| 第 2 个 | a:4 → b:3 → e:1 | (a:1, b:1, e:1) |
| 第 3 个 | b:1 → d:1 → e:1 | (b:1, d:1, e:1) |

频率表：a = 1+1+0 = **2**，b = 1+1+1 = **3**，d = 1+0+1 = **2**，e = **3**，f = **0**，g = **0**（f、g 都在 e 的下方）。

**筛选与建树**：只保留 b、e（并列 3，b 在前）：{ (b:1, e:1), (b:1, e:1), (b:1, e:1) }；去掉 e 后建树得 **root → b:3**；sup({e}) = 3。

**结论**：{e}:3，{b, e}:3。

### 条件 FP-tree on “d” { #s33 }
<span id="s34"></span>

![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 33–34 页原图（逐步展示）"
    ![L03 Slide 33](../assets/slides/L03/s033.jpg){ .slide loading=lazy }
    ![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

d 链上有 2 个结点：

- **d:2**（路径 a:4 → b:3 → d:2）：计数是 **2**，所以整条路径都改成 2，元组 **(a:2, b:2, d:2)**（TID 100 和 400 都经过这个 d 结点）。
- **d:1**（路径 b:1 → d:1）：元组 (b:1, d:1)（TID 300）。

频率表：a = **2**，b = 2+1 = **3**，d = 2+1 = **3**，e = f = g = **0**。

**筛选与建树**：删掉 a（2 < 3）：{ (b:2, d:2), (b:1, d:1) }；去掉 d 后 b:2、b:1 合并为 **root → b:3**；sup({d}) = 3。

**结论**：{d}:3，{b, d}:3。

!!! warning "易错点"
    d:2 的前缀路径要写成 (a:2, b:2, d:2)，**不是** (a:4, b:3, d:2)，也不是 (a:1, b:1, d:1)。前缀路径上的计数 = 这个 d 结点的计数。

### 条件 FP-tree on “b” { #s35 }
<span id="s36"></span>

![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }
    ![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

b 链上有 2 个结点：

- **b:3**（路径 a:4 → b:3）：元组 **(a:3, b:3)**（TID 100、400、500）。
- **b:1**（直接挂在 root 下）：前缀为空，元组只有 **(b:1)**（TID 300）。

频率表：a = **3**，b = 3+1 = **4**，d = e = f = g = **0**。

**筛选、重排与建树**：a 3、b 4 都保留。新频率表按条件频率降序为 **b 4, a 3**，元组**重排**为 { (b:3, a:3), (b:1) }。去掉 b 后插入 a:3（第二个元组为空），得 **root → a:3**；sup({b}) = 4。

**结论**：{b}:4，{a, b}:3。

!!! warning "易错点：条件树内部要按条件频率重新排序"
    条件模式基要**按该表中的条件频率重新降序排列**（并列按字母序），**不是**沿用全局顺序：(a:3, b:3) 写成 (b:3, a:3)。2020 Final Q1 的 {b} 条件 FP-tree 头表顺序是 g, f, a, d（条件频率 g 9 > f 8 > a 6 = d 6），与全局顺序（f 28 > g 19 > d 14 > a 13）完全不同；2019、2022 官方答案亦如此，例如 (h:2, q:2) ⇒ (q:2, h:2)。

### 条件 FP-tree on “a” { #s37 }
<span id="s38"></span>

![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }
    ![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

a 只有一个结点 a:4，直接挂在 root 下，前缀为空，元组 **(a:4)**；条件 FP-tree **只有 root**；sup({a}) = 4。

**结论**：只得到 {a}:4。头表第一个项（全局最频繁）的条件树**一定为空**。

!!! abstract "Step 3 全部结果：六棵条件 FP-tree 一览"
    | 项 x | 前缀路径 | 频率表 | 保留的项 | 条件 FP-tree | sup(x) |
    |---|---|---|---|---|---|
    | g | (a:1,b:1,d:1,e:1,f:1,g:1), (a:1,b:1,e:1,g:1), (a:1,f:1,g:1) | a3 b2 d1 e2 f2 g3 | a, g | root → a:3 | 3 |
    | f | (a:1,b:1,d:1,e:1,f:1), (a:1,f:1), (b:1,d:1,e:1,f:1) | a2 b2 d2 e2 f3 g0 | f | 空（只有 root） | 3 |
    | e | (a:1,b:1,d:1,e:1), (a:1,b:1,e:1), (b:1,d:1,e:1) | a2 b3 d2 e3 f0 g0 | b, e | root → b:3 | 3 |
    | d | (a:2,b:2,d:2), (b:1,d:1) | a2 b3 d3 e0 f0 g0 | b, d | root → b:3 | 3 |
    | b | (a:3,b:3), (b:1) | a3 b4 d0 e0 f0 g0 | b, a | root → a:3 | 4 |
    | a | (a:4) | a4 其余 0 | a | 空（只有 root） | 4 |

!!! tip "考点：官方答案的标准格式"
    官方答案（2019、2022）对每个项的写法（以 g 为例）：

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

    英文表述：*"For item g, we follow the node-links of g to collect all prefix paths of g, setting the count of every node in a prefix path to the count of the g node. The items whose frequencies in the conditional pattern base are below the threshold are removed. The remaining prefix paths are inserted into a new tree, which is the conditional FP-tree of g."*

## Step 4：读出频繁模式 { #sec-1-step4-frequent-patterns }

### 由条件 FP-tree 生成频繁项集 { #s45 }

![L03 Slide 45](../assets/slides/L03/s045.jpg){ .slide loading=lazy }

每棵条件树何时输出哪个项集：

| 条件 FP-tree | 1. Before generating this cond. tree, we generate | 2. After generating this cond. tree, we generate |
|---|---|---|
| on "g"（3） | {g} (support = 3) | {a, g} (support = 3) |
| on "f"（3） | {f} (support = 3) | we do not generate any itemset |
| on "e"（3） | {e} (support = 3) | {b, e} (support = 3) |
| on "d"（3） | {d} (support = 3) | {b, d} (support = 3) |
| on "b"（4） | {b} (support = 4) | {a, b} (support = 3) |
| on "a"（4） | {a} (support = 4) | we do not generate any itemset |

**规则**：

1. **"Before"**：处理项 x 时先输出 {x}（它在头表里就说明 sup({x}) ≥ 阈值）。
2. **"After"**：条件树中每个结点 y:c 表示"y 和 x 一起出现 c 次"，输出 {y, x}:c；条件树为空（f、a）则不再输出。

（条件树为多结点单路径或有分叉时，用 [FP-growth(Tree, α) 伪代码](#s50) 的"组合"或"递归"规则。）

**最终答案（共 10 个频繁项集）：**

| 大小 | 频繁项集 : 支持度 |
|---|---|
| 1-项集 | {a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3 |
| 2-项集 | {a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3 |
| 3-项集及以上 | 无 |

!!! tip "考点"
    - 最后一定要**汇总列出所有频繁项集**。官方答案（2019、2022）按处理顺序写成 "Freq itemsets = {{g}, {a,g}, {f}, {e}, {b,e}, {d}, {b,d}, {b}, {a,b}, {a}}"；建议同时写上支持度（如 {a,g}:3）。
    - 题目若说 "draw all (conditional) FP-trees"（2019 Final），空条件树也要画出来（只画一个 root），并标注条件项集和它的支持度。

!!! warning "易错点"
    - 条件树为空**不代表**没有输出：{f}、{a} 本身仍是频繁项集，在 "Before" 阶段已经输出。
    - {y, x} 的支持度取**条件树中 y 结点的计数**（如 {a, b} 取 a:3 的 3），而不是 sup({x})（b 的 4）。

## FP-tree 的复杂度与性质 { #sec-1-complexity }

### 复杂度 (Complexity) { #s46 }

![L03 Slide 46](../assets/slides/L03/s046.jpg){ .slide loading=lazy }

- **Complexity in building FP-tree**：建 FP-tree 需要 **two scans of the transactions DB（扫描两次事务数据库）**：
    1. *Collect frequent items*：第 1 次扫描，数每个项的频率，确定频繁项及其顺序（Step 1）；
    2. *Construct the FP-tree*：第 2 次扫描，把每条事务的有序频繁项插入树（Step 2）。
- **Cost to insert one transaction**：插入一条事务的代价 = *Number of frequent items in this transaction*（该事务中频繁项的个数）。

**为什么**：插入时从 root 出发，每处理一个项向下走一层（已有子结点则加 1，否则新建），$\lvert t'\rvert$ 个项正好走 $\lvert t'\rvert$ 步。本例：

| TID | 频繁项个数（插入步数） | 新建结点数 |
|---|---|---|
| 100 | 6 | 6 |
| 200 | 3 | 2 |
| 300 | 4 | 4 |
| 400 | 3 | 0 |
| 500 | 4 | 2 |
| 合计 | 20 | 14 |

所以第 2 次扫描的总插入代价是 $\sum_t\lvert t'\rvert=20$ 步；第 1 次扫描读了全部 25 个项。

!!! tip "考点"
    *"What is the complexity of building an FP-tree?"* → *"It needs only two scans of the database: the first scan collects the frequent items (and their frequencies); the second scan constructs the FP-tree. The cost of inserting a transaction is proportional to the number of frequent items in that transaction."*

### FP-tree 的大小 (Size of the FP-tree) { #s47 }

![L03 Slide 47](../assets/slides/L03/s047.jpg){ .slide loading=lazy }

*The size of the FP-tree is bounded by the overall occurrences of the frequent items in the database.* FP-tree 的结点数不超过数据库中频繁项的总出现次数。

$$
\#\text{nodes}(\text{FP-tree})\le\sum_{t\in D}\lvert t'\rvert
$$

其中 $t'$ 是事务 t 中的频繁项。

**为什么**：每条事务插入时最多新建 $\lvert t'\rvert$ 个结点（共享前缀时更少）。

**本例**：右边 = $6+3+4+3+4=20$，实际结点数（不计 root）= 14 ≤ 20。等号成立的最坏情况：任何两条事务都没有公共前缀。

### 树的高度 (Height of the Tree) { #s48 }

![L03 Slide 48](../assets/slides/L03/s048.jpg){ .slide loading=lazy }

*The height of the tree is bounded by the maximum number of frequent items in any transaction in the database.* 树高不超过单条事务中频繁项个数的最大值。

$$
\text{height}(\text{FP-tree})\le\max_{t\in D}\lvert t'\rvert
$$

**为什么**：每条从根出发的路径都是某条事务的有序频繁项序列（或其前缀），长度不超过 $\lvert t'\rvert$。

**本例**：$\max\{6,3,4,3,4\}=6$（TID 100），实际高度 = 6，恰好取到上界。

!!! info "直观理解：这两个上界有什么用"
    - 大小上界保证 FP-tree **不会比（删掉不频繁项后的）数据库更大**，所以通常能放进内存。
    - 高度上界保证挖掘时沿 node-link 向上取前缀路径的代价不大：每条前缀路径最多 $\max\lvert t'\rvert$ 个结点。

!!! quote "2026 课上老师补充（12 Sept）：FP-tree 的术语与树高"
    - **header table**（头表）；**horizontal link**：老师对 node-link 的叫法，把树里所有同名结点横着串起来。
    - **depth / height of the tree ⇒ max. # of freq. items in a trans.**（树高 ⇒ 单笔交易中频繁项个数的最大值）。例：{a, b, d, e, f, g}: 1（TID 100）有 6 个频繁项，是最多的，所以树高 ≤ 6；{a, b, d}: 1（TID 400）的路径 a→b→d 与 TID 100 共用前缀。

### 压缩性 (Compression) { #s49 }

![L03 Slide 49](../assets/slides/L03/s049.jpg){ .slide loading=lazy }

*With respect to the total number of items stored, is FP-tree more compressed compared with the original databases?*

**答案：**

- **从"存储的项的个数"来看：是的，FP-tree 不会比原数据库多，通常少得多。** 因为
    1. 不频繁项被删掉了：原数据库 25 个项 → 只剩 20 个频繁项出现；
    2. 共享前缀只存一次：20 个频繁项出现 → 只需 14 个结点。

    即 $14\le20\le25$。一般地：结点数 ≤ 频繁项出现总次数 ≤ 原数据库项的总出现次数。
- **但并不总是"严格"更小**：最坏情况下（所有项都频繁，且事务之间没有任何公共前缀），结点数 = 原数据库项的总数，没有压缩。
- **按实际内存（字节）算，未必更省**：每个结点除了项名，还要存 count、父指针、子指针、node-link 指针，所以前缀共享很少时，FP-tree 占用的字节甚至可能比原数据库更多。

!!! tip "考点"
    英文答法：*"Yes, in terms of the number of items stored. The number of nodes in the FP-tree is at most the total number of occurrences of frequent items in the database, which is at most the total number of items in the original database, because infrequent items are removed and transactions sharing a common prefix share the same path. In the worst case (no common prefixes) there is no compression, and since each node also stores a count and several pointers, the FP-tree may not save memory in bytes."*

## FP-growth 算法细节 { #sec-1-fp-growth-algorithm }

### FP-growth(Tree, α) 伪代码 { #s50 }

![L03 Slide 50](../assets/slides/L03/s050.jpg){ .slide loading=lazy }

Step 3–4 的**递归过程** FP-growth(Tree, α)：Tree 是当前（条件）FP-tree，α 是当前条件项集（后缀）。最初调用 FP-growth(FP-tree, null)（题面写作 "Apply the algorithm of FP-growth(T, NULL)"）。

```text
Procedure FP-growth(Tree, α)
    if Tree contains a single path P
        for each combination (denoted by β) of the nodes in the path P do
            generate pattern β ∪ α with support = minimum support of nodes in β
    else
        for each a_i in the header table of Tree do
            generate pattern β = a_i ∪ α with support = a_i.support
            construct β's conditional pattern base and then β's conditional FP-tree Tree_β
            if Tree_β ≠ ∅
                call FP-growth(Tree_β, β)
```

!!! note "前置知识：递归与组合个数"
    - 递归：在更小的条件树 $\text{Tree}_\beta$ 上找"包含 β 的频繁项集"；基本情况是树为空或树是单路径（直接组合枚举，不再递归）。
    - 单路径上有 k 个结点，非空组合 (combination) 共 $2^k-1$ 种。例如路径 a:3 → b:2 的组合为 {a}、{b}、{a, b}。

**逐行解释：**

- **单路径分支 (if)**：链上任意几个结点的组合 β 都和 α 一起出现过，**支持度 = β 中结点计数的最小值**（路径越往下计数只减不增）。直接输出全部 $2^k-1$ 个 β ∪ α，不必再建条件树。
- **一般分支 (else)**：对头表中的每个项 $a_i$（实际做法：从头表最下面往上）：
    1. 输出 $\beta=a_i\cup\alpha$，支持度 = $a_i$.support（头表中 $a_i$ 所有结点计数之和）——这就是 [由条件 FP-tree 生成频繁项集](#s45) 的 "Before"；
    2. 构造 β 的条件模式基和条件 FP-tree $\text{Tree}_\beta$（即 [条件 FP-tree on “g”](#s23) 的五步法）；
    3. 若 $\text{Tree}_\beta$ 非空，递归调用 FP-growth($\text{Tree}_\beta$, β)——这就是 [由条件 FP-tree 生成频繁项集](#s45) 的 "After"。

!!! example "手算演示：用伪代码重新走一遍本章例子"
    ```text
    FP-growth(T, null)
      T 不是单路径（root 有 a:4、b:1 两个孩子）→ else 分支，头表从下往上：
      a_i = g : 输出 {g}:3 ；Tree_{g} = root─a:3（非空）→ FP-growth(Tree_{g}, {g})
                → 单路径 P = (a:3)，组合 β = {a} → 输出 {a,g}:3
      a_i = f : 输出 {f}:3 ；Tree_{f} = 空 → 不递归
      a_i = e : 输出 {e}:3 ；Tree_{e} = root─b:3 → 单路径 → 输出 {b,e}:3
      a_i = d : 输出 {d}:3 ；Tree_{d} = root─b:3 → 单路径 → 输出 {b,d}:3
      a_i = b : 输出 {b}:4 ；Tree_{b} = root─a:3 → 单路径 → 输出 {a,b}:3
      a_i = a : 输出 {a}:4 ；Tree_{a} = 空 → 不递归
    ```

!!! warning "易错点"
    - 单路径分支中，支持度取**所选结点计数的最小值**（= 所选结点中最靠下那个的计数），不是求和，也不是整条路径最底部结点的计数。
    - "combination" 指**非空**组合，共 $2^k-1$ 个；别漏掉多结点的组合（如 {a, b, c}）。
    - else 分支中输出 $a_i\cup\alpha$ 时，支持度是 $a_i$ 在**当前树**里所有结点计数之和（即条件支持度），不是它在原数据库里的支持度。
    - 递归时 α 会越变越大：在 $\text{Tree}_{\{d\}}$ 里处理 c 得到的 β 是 {c, d}，而不是 {c}。

!!! tip "考点"
    - 典型题：*"Apply FP-growth(T, NULL) on the given FP-tree and generate all the conditional FP-trees. What are the frequent patterns generated?"*（EX02）；*"Continue to generate all conditional FP-trees starting from the conditional FP-tree on {b}"*（2020 Final）。答题时每棵条件树都要标出"条件项集 + 其支持度"。
    - 改造题（2026 HW1、历年 HW）：改 FP-growth 求闭项集 (closed itemsets) / Top-K，关键是伪代码中"输出模式"和"递归"的位置。
    - 英文概括：*"FP-growth is a divide-and-conquer, pattern-growth method. For each frequent item (from the bottom of the header table), it outputs the item (appended to the current suffix), builds the item's conditional pattern base and conditional FP-tree, and recursively mines the conditional FP-tree. If a tree consists of a single path, all combinations of the nodes on the path are output directly, with support equal to the minimum count among the chosen nodes."*

!!! quote "2026 课上老师补充（12 Sept）：单路径条件 FP-tree 怎么一次输出所有模式"
    单路径分支示例（假想条件树，阈值 = 3）。

    **例 1**：Cond. FP-tree on "g"，sup({g}) = **14**。头表 a, b；树为 root — a:7 — b:5（single path）。

    - **Step 1**：{g}:14（先输出 g 本身）
    - **Step 2**：
        - (a) to enumerate all poss. itemsets from {a, b}（列出路径上结点的所有非空组合）
        - (b) to append item "g" to each poss. itemset（每个组合都加上后缀 g）

    | size | itemset | supp |
    |---|---|---|
    | 1 | {a, g} | 7 |
    | | {b, g} | 5 |
    | 2 | {a, b, g} | 5 |

    **例 2**：同样的 "g" [14]，路径加长为 root — a:7 — b:5 — c:4。Step 1：{g}:14。Step 2：

    | size | itemset | supp |
    |---|---|---|
    | 1 | {a, g} | 7 |
    | | {b, g} | 5 |
    | | {c, g} | 4 |
    | 2 | {a, b, g} | 5 |
    | | {a, c, g} | 4 |
    | | {b, c, g} | 4 |
    | 3 | {a, b, c, g} | 4 |

    **要点**：

    - 每个组合的支持度 = 所选结点计数的**最小值**。路径越往下计数越小，所以也就是所选结点中**最深**那个的计数，例如 {a, c, g} 取 min(7, 4) = 4。
    - 路径上有 k 个结点，就输出 $2^k-1$ 个组合模式，再加上 Step 1 的 {g} 本身。例 2 中 k = 3，$2^3-1=7$ 个。

!!! quote "2026 课上老师补充（12 Sept）：条件 FP-tree 不是单路径时——继续递归"
    假想的 Cond. FP-tree on "g"（sup = **14**，阈值 = 3）：

    ```text
                   root
            /        |        \
         a:10       b:2       c:1
         /   \       |
      b:6    c:1    c:1
       |
      c:3
    ```

    头表 a, b, c（node-link：a → a:10；b → b:6 → b:2；c → c:3 → c:1 → c:1 → c:1）。根有三个孩子，不是单路径，必须走伪代码的 **else 分支**，对头表中每个项（从下往上：c、b、a）分别建更深一层的条件树。

    用 ①–⑦ 模板建每棵条件树（与 Ex 2 相同）：① 条件模式基（前缀路径，写成**包含**条件项的集合）② 统计频率 ③ 去掉不频繁项 ④ 按频率降序排序 ⑤ 被条件化的项集的支持度⑥ 划掉条件项后的路径 ⑦ 画出条件树。

    **Cond. FP-tree on {c, g}**，⑤ = **6**（c 的 4 个结点 3 + 1 + 1 + 1）

    - ① {a, b, c}:3 ; {a, c}:1 ; {b, c}:1 ; {c}:1
    - ② / ③ item | freq：a 4，b 4，c 6（都 ≥ 3，全部保留）
    - ④ c 6，a 4，b 4（a、b 同为 4，按字母序 a 在前）
    - ⑥ {a, b}:3 ; {a}:1 ; {b}:1 ; { }:1（划掉 c）
    - ⑦ 头表 a, b；树：root → a:4 → b:3，以及 root → b:1（node-link b:3 → b:1）

    这棵树仍然不是单路径（根有 a、b 两个孩子），所以还要再递归一层：

    **Cond. FP-tree on {b, c, g}**，⑤ = **4**（b:3 + b:1）

    - ① {a, b}:3 ; {b}:1
    - ② / ③ a 3，b 4
    - ④ b 4，a 3
    - ⑥ {a}:3 ; { }:1
    - ⑦ 头表 a；树：root — a:3（单路径）

    **全部结果：**

    | 条件项集 | 支持度 | 条件树 | 继续输出 |
    |---|---|---|---|
    | {g} | 14 | 上图（非单路径） | — |
    | {c, g} | 6 | root→a:4→b:3，root→b:1（非单路径） | — |
    | {b, c, g} | 4 | root—a:3（单路径） | {a, b, c, g}:3 |
    | {a, c, g} | 4 | 空（a:4 直接挂在根下，前缀为空） | — |
    | {b, g} | 8（6 + 2） | 前缀 {a}:6、{ }:2 → root—a:6（单路径） | {a, b, g}:6 |
    | {a, g} | 10 | 空 | — |

    所以含 g 的频繁项集为：{g}:14，{c, g}:6，{b, c, g}:4，{a, b, c, g}:3，{a, c, g}:4，{b, g}:8，{a, b, g}:6，{a, g}:10。

    **要点**：每深入一层，条件项集就多一个项（{g} → {c, g} → {b, c, g}）。一旦遇到单路径或空树就停止递归，这正是本页伪代码的结构。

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
    **思路**：套用 FP-growth(Tree, α)，初始 α = NULL。官方第一句："The given tree does NOT contain a single path"（根有 f、c、b 三个孩子），所以走 else 分支：对头表中每个项，从**最下面往上**（a → b → c → f）依次处理。

    **答题模板**（每棵条件树按这 7 步写）：

    | 步骤 | 内容 |
    |---|---|
    | ① | 条件模式基：每条前缀路径写成**含条件项**的集合，计数 = 该条件项结点的计数 |
    | ② | 统计各项频率 |
    | ③ | 去掉频率 < 3 的项 |
    | ④ | 按频率降序排序 |
    | ⑤ | 被条件化的项集的支持度 |
    | ⑥ | 把条件项划掉后的（排好序的）路径 |
    | ⑦ | 画出条件 FP-tree（含头表） |

    另写两个输出：**①** = 建树**之前**输出的模式（β = 当前项 ∪ α 及其支持度）；**②** = 若条件树是单路径，由路径组合输出的模式；没有则写 ✗。

    **先读出各项支持度（node-link 上计数相加）**：f = 10；c = 3 + 6 = 9；b = 4 + 4 = 8；a = 3 + 4 = 7。

    ---

    **(1) Cond. FP-tree on {a}**，⑤ support = **7**。输出：① {a}:7；② ✗（不是单路径，要递归）。

    - ① 两个 a 结点的前缀路径：a:3 往上是 c:3、f:10，写成 {a, c, f}:3；a:4 往上是 b:4、c:6，写成 {a, b, c}:4。
    - ② item | freq：a 7，b 4，c 3 + 4 = 7，f 3
    - ③ 全部 ≥ 3，保留
    - ④ a 7，c 7，b 4，f 3（按条件频率重新排序，c 排到最前）
    - ⑥ {~~a~~, c, f}:3 ; {~~a~~, c, b}:4
    - ⑦ 先插入 (c, f):3，再插入 (c, b):4，共享前缀 c：

    ```text
    头表: c → c:7,  b → b:4,  f → f:3

          root
           |
          c:7
         /   \
       f:3   b:4
    ```

    c:7 下有两个孩子，不是单路径，于是调用 FP-growth(Tree_a, {a})，在这棵树的头表上从下往上处理 f、b、c：

    - **(1.1) Cond. FP-tree on {f, a}**，⑤ = **3**。输出 ① {f, a}:3。
        - ① {c, f}:3　② / ③ / ④ c 3，f 3　⑥ {c, ~~f~~}:3　⑦ root — c:3（单路径）
        - 输出 ②：单路径上只有 c:3 一个结点，组合 {c}，输出 **{f, a, c}:3**
    - **(1.2) Cond. FP-tree on {b, a}**，support = **4**。输出 ① {b, a}:4。
        - b:4 的前缀是 c:7 中属于它的那部分，计数为 4 → 树 root — c:4（单路径）
        - 输出 ②：**{b, a, c}:4**
    - **(1.3) Cond. FP-tree on {c, a}**，support = **7**。输出 ① {c, a}:7。
        - c:7 直接挂在根下，前缀为空 → 树只有 root（空）→ 输出 ② ✗

    ---

    **(2) Cond. FP-tree on {b}**，support = **8**。输出 ① {b}:8。

    - 前缀路径：b:4（c:6 的孩子）往上是 c，得 {c, b}:4；b:4（根的孩子）前缀为空。
    - c 的频率 4 ≥ 3 → 树 root — c:4（单路径）
    - 输出 ②：**{b, c}:4**

    **(3) Cond. FP-tree on {c}**，support = **9**。输出 ① {c}:9。

    - 前缀路径：c:3（f:10 的孩子）往上是 f，得 {f, c}:3；c:6（根的孩子）前缀为空。
    - f 的频率 3 ≥ 3 → 树 root — f:3（单路径）
    - 输出 ②：**{c, f}:3**

    **(4) Cond. FP-tree on {f}**，support = **10**。输出 ① {f}:10。

    - f:10 是根的孩子，前缀为空 → 树只有 root → 输出 ② ✗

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
    - 项的支持度是 node-link 上**所有**同名结点计数之和：b = 4 + 4 = 8，c = 3 + 6 = 9，不要只看一个结点。
    - 前缀路径的计数取**条件项结点**的计数，不是路径上祖先的计数。例如 a:3 的前缀路径 (f, c) 计为 3，而不是 f:10、c:3。
    - 建条件树前要按**条件频率**重新排序：在 {a} 的条件树中 c（7）排在 b（4）、f（3）前面，所以 f:3 挂在 c:7 下，而不是反过来。
    - f 和 b 从未出现在同一条路径上，所以没有 {a, b, f}。不要凭空组合。
    - {c, a} 的条件树为空，但 {c, a}:7 本身是要输出的（它在建树之前就输出了）。

### ✍️ 练习 · 2026 HW1 Q2 · 改造 FP-growth 求 Top-K 闭项集 (closed itemsets) { #HW26-1-Q2 }

<span class="src src-hw26">2026 HW1 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[FP-tree 方法的四个步骤](#s5)、[Step 1 逐步演示：数频率 → 删不频繁项 → 排序](#s9)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[由条件 FP-tree 生成频繁项集](#s45)、[FP-growth(Tree, α) 伪代码](#s50)、[L02 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](L02-association-rules.md#s9)、[L19 · 关联分析与聚类的进阶问题](L19-advanced-topics.md#s2)

!!! note "前置知识：闭项集 (closed itemset) 与极大频繁项集 (maximal frequent itemset)"
    - **真超集 (proper super-itemset)**：$X\subset Y$ 且 $X\neq Y$。
    - **闭项集**：X 是闭的 ⇔ **不存在**真超集 Y 与 X 的支持度**相同**。换句话说，往 X 里再加任何一个项，支持度都会严格下降。
    - **闭频繁项集 (closed frequent itemset)**：既频繁又闭。
    - **极大频繁项集 (maximal frequent itemset)**：X 频繁，且**不存在**任何频繁的真超集（不管支持度是否相同）。
    - 三者关系：极大 ⊆ 闭频繁 ⊆ 频繁。

    **用本题数据举例**：交易 T1 = {A, D}，T2 = {B}，T3 = {A, C, D}，T4 = {A, C, D}。

    | 项集 | 支持度 | 闭吗？ | 理由 |
    |---|---|---|---|
    | {A} | 3 | ✗ | 超集 {A, D} 也是 3 |
    | {D} | 3 | ✗ | 超集 {A, D} 也是 3 |
    | {A, D} | 3 | ✓ | 再加 C 变 2，加 B 变 0 |
    | {C} | 2 | ✗ | 超集 {A, C, D} 也是 2 |
    | {A, C}、{C, D} | 2 | ✗ | 超集 {A, C, D} 也是 2 |
    | {A, C, D} | 2 | ✓ | 再加 B 变 0 |
    | {B} | 1 | ✓ | 加任何项都变 0 |

    **为什么有用**：闭项集是频繁项集的"无损压缩"。任何频繁项集的支持度 = 包含它的闭项集中支持度的最大值。例如 {C} 的支持度 = max(supp{A, C, D}) = 2。所以只存闭项集就能还原全部频繁项集及其支持度，而极大项集做不到。

    **K-th greatest in a multi-set（多重集中第 K 大的值）**：重复的值要分开算。例如 {4, 4, 3, 2} 中第 2 大是 4，{4, 3, 3, 2} 中第 2 大是 3。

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

    **理解 "segment"（段）**：在单路径 P 上，从根往下计数只减不增。把**计数相同的连续结点**归为一段。例如路径 a:5 → b:5 → c:3 → d:3 → e:1 分为三段 {a, b}:5、{c, d}:3、{e}:1。

    - 课件 [FP-growth(Tree, α) 伪代码](#s50) 原本要输出路径上**所有组合**（$2^k-1$ 个）。
    - 但若组合 β 的最深结点是 N，再把 N 的所有祖先都加进来，支持度不变（仍等于 N 的计数）。所以只有"N + 它到根的全部结点"可能是闭的，缺了任何祖先的组合都不闭。
    - 同一段里，选较浅的结点得到的项集，与选该段最深结点得到的项集支持度相同、却更小，也不闭。
    - 因此**每段只需取最深结点 N，生成 β = N 到根的所有结点**，候选个数从 $2^k-1$ 降到"段数"。

    **理解动态阈值 thr**：A 里存的是已找到的闭项集，只是全体闭项集的一部分。一部分里的第 K 大 ≤ 全体的第 K 大，所以它是真实阈值的一个**下界**。支持度低于下界的项集肯定进不了最终答案，可以提前丢掉。随着 A 变大，下界只升不降（动态维护）。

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

    **读伪代码时注意**：

    - 2026 版 PDF 两处 "If ∄ …" 印成了 "If ∃ …"，应读作 ∄（不存在）：官方演示中 A:3 正是**因为存在** DA:3 而**不**插入。
    - main 第 3 步中的 "If (β∪α).count ≥ thr" 指当前处理的 $I_B$ 的支持度。
    - A、B、thr 是全局变量，只在最开始初始化一次，递归调用时不清空。

    **整个流程一句话概括**：else 分支照常生成 $\beta=a_i\cup\alpha$，但先放进候选集 **B**（它是否闭，要等更长的项集都找到才知道）；单路径分支用 segment 直接生成"可能闭"的长项集并放进结果集 **A**；最后 main 按项集**从大到小**检查 B 中每个项集：A 里没有支持度相同的超集，它就是闭的；再用第 K 大的支持度过滤。

    ---

    **(a)(ii) 官方演示（K = 2）**

    **Step 1：数频率并排序**

    | Item | Freq. |
    |---|---|
    | A | 3 |
    | B | 1 |
    | C | 2 |
    | D | 3 |

    按频率降序（A、D 同为 3，按字母序 A 在前）：A 3，D 3，C 2，B 1。阈值是动态的 thr，初始为 1，所以 4 个项都保留。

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

    **Illustration**：We process the headers B, C, D and A in order.（根有 A、B 两个孩子，不是单路径，走 else 分支，头表从下往上处理。）

    - **处理 B**：官方 "When processing item B, we first generate pattern β = (B:1) and put it into B. Along the conditional FP-tree of β, we have no segments and thus we generate nothing in A. At this moment, A = {} and B = {B:1}."
    - **处理 C**：官方 "When processing item C, we first generate pattern β = (C:2) and put it into B. Along the conditional FP-tree of β, which is a single path D-A-root, we have only one segment, i.e., D-A, with the corresponding support equal to 3. Thus, we generate pattern (CDA:2) and put it into A. At this moment, A = {CDA:2} and B = {C:2, B:1}."
        - 解释：C:2 的前缀路径是 A、D，计数取 C 的 2，条件模式基为 {(A:2, D:2)}，条件树是单路径 root → A:2 → D:2。A、D 计数相同，构成**一段**，最深结点是 D，β = {D, A}，生成 β ∪ {C} = {C, D, A}，支持度 = min = 2。（官方说该段 support 为 3，是原 FP-tree 上 A、D 的计数；在 C 的条件树中两者都是 2。）此时 A 为空，不存在超集，thr = 1，2 ≥ 1，插入 A。
    - **处理 D**：官方 "When processing item D, we first generate pattern β = (D:3) and put it into B. Along the conditional FP-tree of β, which is a single path A-root, we have only one segment, i.e., A, with the corresponding support equal to 3. Thus, we generate pattern (DA:3) and put it into A. At this moment, A = {DA:3, CDA:2} and B = {D:3, C:2, B:1}."
        - 解释：D:3 的前缀是 A，条件树 root → A:3，一段 {A}，生成 {D, A}:3。A 中的 CDA:2 虽是 DA 的超集，但支持度不同（2 ≠ 3），所以 DA:3 可能是闭的，插入。
    - **处理 A**：官方 "When processing item A, we first generate pattern β = (A:3) and put it into B. Along the conditional FP-tree of β, which is a single path root, we have no segments. At this moment, A = {DA:3, CDA:2} and B = {A:3, D:3, C:2, B:1}."

    **Post-processing on B**（main 第 3 步）：官方原文：

    - (A:3) is not included in A since (DA:3) is in A, which is a superset of (A:3), has the same support of (A:3).
    - (D:3) is not included in A for the same reason.
    - (C:2) is not included in A for the same reason.（CDA:2 是它的超集，支持度同为 2）
    - (B:1) is included in A since it is closed.
    - As a result, A becomes {DA:3, CDA:2, B:1}.

    **Final filtering**：Finally, we perform to remove some closed itemsets from A each of which has its support less than the k-th greatest support of the closed itemsets (thr = 2). This step excludes (B:1) from A and thus the final result is {DA:3, CDA:2}.

    解释：A 中支持度的多重集为 {3, 2, 1}，K = 2 时第 2 大是 2，所以 thr = 2，删掉 B:1。（若严格按伪代码的动态阈值，处理 B:1 时 thr 已是 max{1, {3, 2} 中第 2 大} = 2，B:1 当场就不会插入。官方演示先插入、最后统一删除，结果相同。）

    ---

    **(a)(iii) 官方：Ans: {ACD: 2, AD: 3, B:1}.** The illustration for the case of k=3 is similar to that for the case of k=2 except for the last step.

    解释：前面过程完全相同，A = {DA:3, CDA:2, B:1}。最后一步 K = 3，多重集 {3, 2, 1} 中第 3 大是 1，thr = 1，没有项集被删除。

    ---

    **(b) 官方答案**

    Advantages:

    1. The number of possible frequent closed itemsets is much smaller than that of frequent itemsets, so the storage is smaller.
    2. We do not need to generate all possible frequent itemsets, so the execution time is shorter.
    3. Parameter K is more user-friendly compared with the support threshold parameter.

    Disadvantages:

    1. We need to expand the closed frequent itemset in order to check whether an itemset is frequent or not.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    解释：优点 3 是说用户很难凭空给出合适的支持度阈值（设高了没结果，设低了结果爆炸），而"给我最好的前 K 个"更直观。缺点 1 是说要判断任意项集 X 是否频繁，得去找包含 X 的闭项集来推出它的支持度，不能直接查表。

    **考场标准答法（English，(a)(i) 要点）**：*We adapt FP-growth in two ways. (1) Segments: when a (conditional) FP-tree is a single path, we partition the path into segments of consecutive nodes with the same count, and for each segment we generate only one pattern: the deepest node of the segment together with all nodes above it, unioned with α. Other combinations cannot be closed, because adding the missing ancestors or the deeper nodes of the same segment keeps the support unchanged. A pattern is inserted into the result set A only if A has no superset with the same count. Patterns $a_i\cup\alpha$ generated in the non-single-path case are kept in a candidate set B and checked at the end, in descending order of size, against A. (2) Dynamic threshold: we maintain thr = the K-th greatest support of the itemsets in A, a lower bound of the true K-th greatest closed support, and discard itemsets with support below thr. Finally we remove from A all itemsets with support below the K-th greatest support and output A.*

!!! warning "易错点"
    - **"segment" 是官方明确说的 major adaptation。** 不用它、改用别的闭包检查方法，即使最终集合对了，(i) 也可能丢分。
    - 第 K 大是在**多重集**上取，重复值分开数。输出的项集个数可以多于 K（多个项集支持度并列时）。
    - 官方约定只考虑**非空**且支持度 ≥ 1 的项集。不要把空集 ∅（支持度 4）或 {A, B, C, D}（支持度 0、没有真超集）算作闭项集，否则 K = 2、3 的答案会和官方不同。如果在答案中讨论这些边界情况，要写明假设。
    - 判断"闭"必须比较**支持度相同的超集**。CDA:2 是 DA:3 的超集，但支持度不同，不影响 DA 闭。
    - B 中的项集要按**从大到小**的顺序处理，保证检查某个项集时它所有可能的闭超集都已在 A 中。

### ✍️ 练习 · 历年作业 HW1 Q3 (A03) · 频繁 / 闭频繁 / 极大频繁项集，以及用 FP-growth 求闭频繁项集 { #PHW1-Q3 }

<span class="src src-hwpast">历年作业 HW1 Q3 (A03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[L02 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](L02-association-rules.md#s9)、[FP-tree 方法的四个步骤](#s5)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[FP-growth(Tree, α) 伪代码](#s50)、[L19 · 关联分析与聚类的进阶问题](L19-advanced-topics.md#s2)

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
    **先把数据翻译成交易**：{C, D}、{A, B}、{C, D}、{A, C, D}、{A}、{D}。阈值 = 2。

    所有出现过的项集及其支持度：

    | 项集 | 支持度 | 频繁 (≥ 2)？ |
    |---|---|---|
    | A | 3（第 2、4、5 行） | ✓ |
    | B | 1 | ✗ |
    | C | 3（第 1、3、4 行） | ✓ |
    | D | 4（第 1、3、4、6 行） | ✓ |
    | AB | 1 | ✗ |
    | AC、AD | 1 | ✗ |
    | CD | 3（第 1、3、4 行） | ✓ |
    | ACD | 1 | ✗ |

    **(a) 官方答案**

    - i. F<sub>c</sub> = {<{A},3>, <{C},3>, <{D},4>, <{C,D},3>}
    - ii. C<sub>c</sub> = {<{A},3>, <{D},4>, <{C,D},3>}
    - iii. M<sub>c</sub> = {<{A},3>, <{C,D},3>}

    **逐个判断**：

    | 频繁项集 | 闭？（有无支持度相同的频繁真超集） | 极大？（有无频繁真超集） |
    |---|---|---|
    | {A}:3 | ✓ 超集 AB、AC、AD 都只有 1，不频繁 | ✓ 没有频繁超集 |
    | {C}:3 | ✗ 超集 {C, D} 也是 3 | ✗ |
    | {D}:4 | ✓ 超集 {C, D} 是 3 ≠ 4 | ✗ {C, D} 频繁 |
    | {C, D}:3 | ✓ 超集 ACD 只有 1 | ✓ |

    **(b) 官方答案**

    Advantages:

    1. According to closed frequent itemsets with C<sub>c</sub>, we can generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>). However, according to maximal frequent itemsets with M<sub>c</sub>, we cannot generate all traditional frequent itemsets associated with frequencies (i.e. F<sub>c</sub>).
    2. Closed frequent itemsets are useful to remove some of the redundant association rules. According to the concept of closed frequent itemsets, we can define redundant association rules as follows. X → Y is redundant if there exists another rule X' → Y' where X' ⊂ X and Y' ⊂ Y, and their support and confidence are the same. Such redundant rules are not generated if closed frequent itemsets are used for rule generation.

    Disadvantages:

    1. The number of possible closed frequent itemsets is much larger than that of frequent itemsets. So the storage is larger.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    **解释**：

    - 优点 1 用本例看最清楚：由 C<sub>c</sub> 可知 {C} 的支持度 = 包含它的闭项集中的最大支持度 = {C, D} 的 3，F<sub>c</sub> 能完整还原。M<sub>c</sub> = {A:3, CD:3} 只能告诉你 D 是频繁的（它是 CD 的子集），却不知道 D 的支持度是 4。
    - 缺点 1 要放在本题的比较对象下理解：题目问的是 closed 与 **maximal** 相比。三者满足 M ⊆ C ⊆ F（本例 2 ⊆ 3 ⊆ 4 个），所以闭频繁项集比极大频繁项集**多**，存储更大。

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

    读法：单路径分支中 "an itemset I in A" 指 β∪α 的**超集** I；"β ← a set of nodes N to the root" 指从 N 到根路径上的全部结点。结构与 [HW26-1-Q2](#HW26-1-Q2) 相同，只是没有 thr，改用固定阈值 2。

    **官方演示**

    Item counts → remove infrequent → sort：A 3，B 1，C 3，D 4 → 去掉 B → 排序 D 4，A 3，C 3（A、C 同为 3，字母序 A 在前）。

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

    （根有 D、A 两个孩子，不是单路径，头表从下往上处理 C、A、D。）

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
    - "闭"比较的是**支持度相同**的超集，"极大"只看有没有**频繁**超集。{D}:4 是闭的，但不是极大的。
    - 本题的定义写了 "Y is frequent"，HW26-1-Q2 的"闭项集"定义没有这个条件。但 X 频繁时，与 X 支持度相同的超集 Y 自然也频繁，所以对频繁的 X 两种定义等价。答题时照抄所给题目的定义即可。
    - 用 M<sub>c</sub> 不能还原所有频繁项集的**支持度**，这是 closed 相对 maximal 的核心优点。

### ✍️ 练习 · 历年作业 HW1 Q5 (A05) · S<sub>K,l</sub>：指定长度项集中支持度前 l 大，FP-growth 改造 { #PHW1-Q5 }

<span class="src src-hwpast">历年作业 HW1 Q5 (A05)</span> <span class="ans ans-official">有官方解答</span> 知识点：[FP-tree 方法的四个步骤](#s5)、[Step 1 逐步演示：数频率 → 删不频繁项 → 排序](#s9)、[逐条插入事务，建出 FP-tree](#s14)、[条件 FP-tree on “g”](#s23)、[由条件 FP-tree 生成频繁项集](#s45)、[FP-growth(Tree, α) 伪代码](#s50)、[L02 · 把 Step 1 改写成"对每个 J 找大 J-项集"](L02-association-rules.md#s16)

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
    **题意翻译**：对每个长度 K，把所有支持度 ≥ 1 的 K-项集的支持度放进一个多重集，取第 l = 2 大的值 $s_2$ 作为阈值，输出支持度 ≥ $s_2$ 的 K-项集。也就是"每种长度各自取前 2 名（并列的都算）"。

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

    注意 K = 1 时 3 出现两次，第 2 大仍是 3，所以 A（2）不入选。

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

    **解释**：

    - 和 HW26-1-Q2 一样用**动态阈值**：$L_K$ 是"目前为止的前 2 名"，它的第 2 大 $x_K$ 是最终阈值 $s_2$ 的下界。所有 K 中最小的下界 s = min{x1, x2, x3} 可以拿来剪 FP-growth 的搜索：支持度低于 s 的项集不可能进入任何 $L_K$，它的超集也不可能（支持度只会更低）。
    - 步骤 b 写的是 "greater than x"，但官方演示中 x = 1 时 F:1、BF:1、BEF:1 都被插入了，所以演示实际按 "≥ x" 执行。照演示理解即可。

    **官方演示**

    Counting → Sorting（阈值 s = 1，所有项保留；C、D 同为 3，B、E、F 同为 1，均按字母序）：C 3，D 3，A 2，B 1，E 1，F 1。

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

    最后一行即官方框出的 "Final result"。（官方在 D、C 两行把 L2 中的 CD:3 印成了 "AD: 3"，按上下文应为 CD:3。）

    **关键几步的解释**：

    - 处理 A 后 L2 = {AC:2, AD:2, BE:1, BF:1, EF:1}，第 2 大是 2，删掉支持度 < 2 的三个，剩 {AC:2, AD:2}，x2 = 2。
    - 处理 D 后 L1 = {D:3, A:2, B:1, E:1, F:1}，第 2 大是 2，删掉 B、E、F，剩 {A:2, D:3}。
    - 处理 C 后 L1 = {C:3, D:3, A:2}，第 2 大变成 3，A:2 被删掉。
    - x3 一直是 1（L3 只有 {2, 1}），所以 s = min{x1, x2, x3} = 1 始终没变。本例中动态阈值没有剪掉任何搜索，但数据大时它能剪掉大量低支持度的分支。

    **(c) 官方答案**

    1. By finding S<sub>k,l</sub>, we control the number of the resulting frequent itemsets (e.g., in case that finding frequent itemsets in the traditional problem returns a huge number of frequent itemsets, finding the frequent itemsets of S<sub>k,l</sub> can reduce the resulting frequent itemsets by returning some top ones only.).
    2. In the traditional problem of finding frequent itemsets, setting the hard threshold of support is not user-friendly. To deal with this issue, instead of specifying a hard "absolute" threshold, we can use a soft "relative" threshold.

    **考场标准答法（English，(b) 要点）**：*Yes. We run FP-growth with a dynamic support threshold s, initially 1, and keep for each K a current-best set $L_K$ and $x_K$, the l-th greatest support in $L_K$ (1 if fewer than l itemsets). Whenever FP-growth generates an itemset of size K, we insert it into $L_K$ if its support is at least $x_K$, recompute the l-th greatest support x of $L_K$, remove the itemsets with support below x, set $x_K$ = max{$x_K$, x}, and update s = min{$x_1, x_2, x_3$}. Conditional FP-trees are built with the current s. At the end, $L_K$ = $S_{K,l}$.*

!!! warning "易错点"
    - 第 l 大在**多重集**上取：K = 1 时多重集 {3, 3, 2, 1, 1, 1} 的第 2 大是 3，不是 2。
    - 每个 K **各自**取阈值，不是所有长度混在一起取。
    - 动态阈值 s 必须取各个 $x_K$ 的**最小值**：只要还有某个长度的阈值低，就不能剪掉对应的低支持度项集。

## 本章知识点速查 { #summary }

**一、公式与数值速查**

| 量 | 公式 / 规则 | 本章例子 |
|---|---|---|
| 支持度 | $\text{sup}(X)=\lvert\{t\in D\mid X\subseteq t\}\rvert$ | sup({a, g}) = 3 |
| 频繁 | $\text{sup}(X)\ge$ 阈值 | 阈值 3 |
| 项的支持度（从树上读） | x 的 node-link 链上所有结点计数之和 | b：3 + 1 = 4 |
| 条件模式基中 y 的频率 | = sup({x, y}) | g 的表中 a = 3 = sup({a, g}) |
| 前缀路径的计数 | 一律等于该 x 结点的计数 | d:2 → (a:2, b:2, d:2) |
| 单路径组合的个数 | $2^k-1$ | k = 2 → 3 |
| 单路径组合的支持度 | 所选结点计数的最小值 | min(3, 2) = 2 |
| 扫描次数 | 2 次 | 第 1 次数频率，第 2 次建树 |
| 插入一条事务的代价 | $\lvert t'\rvert$（频繁项个数） | TID 100：6 |
| 树的大小上界 | $\#\text{nodes}\le\sum_t\lvert t'\rvert$ | 14 ≤ 20 |
| 树的高度上界 | $\text{height}\le\max_t\lvert t'\rvert$ | 6 ≤ 6 |
| 压缩 | 结点数 ≤ 频繁项出现次数 ≤ 原项总数 | 14 ≤ 20 ≤ 25 |

**二、算法步骤清单（考试照此作答）**

1. **Step 1（第 1 次扫描）**：数每个项的频率 → 删掉频率 < 阈值的项 → 剩余项按频率降序、并列按字母序排序 → 写出每条事务的 ordered frequent items。
2. **Step 2（第 2 次扫描）**：从空 root 开始逐条插入；共享前缀则计数 +1，否则新建 x:1；画头表 (Item / Head of node-link)，用 node-link 串起同名结点。
3. **Step 3（从头表最下面往上，对每个项 x）**：
    1. 沿 node-link 找到所有 x 结点；
    2. 取每个结点的前缀路径，计数改成该 x 结点的计数，写成 (…, x:c)；
    3. 数频率（x 自己的频率 = sup({x})）；
    4. 删掉频率 < 阈值的项，剩下的按条件频率降序（并列按字母序）重排；
    5. 去掉 x，插入新树得到条件 FP-tree（可能为空），标注 "Cond. FP-tree on x" 和 sup({x})。
4. **Step 4**：处理 x 时先输出 {x}；条件树为单路径时，输出所有非空组合 ∪ {x}（支持度取最小计数）；条件树有分叉时，以 {x} 为后缀递归调用 FP-growth；条件树为空则停止。最后汇总列出全部频繁项集及支持度。

**三、本章例子的最终答案**（阈值 3）：{a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3，{a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3，共 10 个；没有频繁 3-项集。

**四、关键英文定义**

- **FP-tree (Frequent Pattern Tree)**: *A prefix tree that stores the sorted frequent items of every transaction as a path from the root; each node stores an item and a count (the number of transactions sharing that prefix), and nodes with the same item are linked by node-links.*
- **Header table**: *A table listing all frequent items in descending order of frequency, each with a pointer (head of node-link) to the first node of that item in the tree.*
- **Node-link**: *A pointer from a node to the next node in the tree carrying the same item.*
- **Conditional pattern base of x**: *The set of prefix paths of x in the FP-tree, with the count of each path equal to the count of the corresponding x node (in this course, infrequent items are then removed).*
- **Conditional FP-tree of x**: *The FP-tree constructed from the conditional pattern base of x after removing items whose frequencies are below the threshold.*
- **FP-growth**: *A divide-and-conquer, pattern-growth algorithm that mines frequent itemsets from the FP-tree by recursively constructing conditional FP-trees, without candidate generation.*

**五、Apriori 与 FP-growth 对比**

| 方面 | Apriori（L02） | FP-growth（L03） |
|---|---|---|
| 扫描数据库次数 | 每层 1 次，最长频繁项集长度为 k 时约 k 或 k+1 次 | 2 次 |
| 候选项集 | 需要（Join + Prune + Counting） | 不需要 |
| 数据结构 | 候选集 + 原数据库 | FP-tree + 头表 |
| 搜索方式 | 逐层、广度优先 | 分而治之、递归、深度优先 |
| 主要代价 | 候选太多、反复扫库 | 建树与递归构造条件树（树需能放入内存） |
| 结果 | 相同的全部频繁项集 | 相同的全部频繁项集 |

**六、常见陷阱**

1. 排序必须**先按频率降序**，并列才按字母序（本例与字母序巧合相同，2022 Final 就不同）。
2. 删除不频繁项要在排序、插入**之前**做。
3. 只有从根开始完全相同的前缀才能共享；不同分支上的同名项是不同结点。
4. 共享前缀时沿途**每个**结点计数都要 +1。
5. 前缀路径的计数 = 该 x 结点的计数（d:2 → a:2, b:2），绝不能照抄 a:4、b:3。
6. 前缀路径只向上取；排在 x 后面的项在 x 的频率表里必为 0。
7. 项的支持度 = node-link 上所有结点计数之和。
8. 条件模式基要按**条件频率**重新排序（课件 (b:3, a:3)、2020 Final 的 g, f, a, d 顺序）。
9. 条件树为空时 {x} 本身仍要输出；{y, x} 的支持度取条件树中 y 结点的计数。
10. 单路径组合要列出**全部非空组合**，支持度取最小计数。
11. 建树是 **two scans**，不要被 "scan once" 误导。

**七、常考变形**

- **改造题**（HW）：求闭项集 / Top-K，关键是"何时输出模式、何时递归"。
- **2020 Final 反推原 FP-tree**：项的支持度 = node-link 计数和；条件树中根的孩子计数之和 ≤ 条件项集的支持度（差值来自过滤后变空的前缀路径：b 的条件树 root → a:3 而 sup({b}) = 4，因 (b:1) 去掉 b 后为空；2020 题中恰好相等，9 + 4 = 13）。
