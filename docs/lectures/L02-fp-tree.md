# L02 · FP-树 (FP-Tree)

!!! abstract "历年 Final 考到本章"
    [2019 Q2](../papers/final-2019.md#q2) · [2020 Q1(a)](../papers/final-2020.md#q1a) · [2020 Q1(b)](../papers/final-2020.md#q1b) · [2022 Q2](../papers/final-2022.md#q2) · [2025 Q1(a)](../papers/final-2025.md#q1a) · [2025 Q1(b)](../papers/final-2025.md#q1b) · [2026 Q1](../papers/final-2026.md#q1)

## 问题回顾与动机：为什么需要 FP-tree { #sec-1-motivation }

### 频繁项集挖掘问题回顾 (Large Itemset Mining) { #s2 }

![L02 Slide 2](../assets/slides/L02/s002.jpg){ .slide loading=lazy }

本章的问题与上一章相同：找出所有 support ≥ 阈值（本章取 3）的 **large (frequent) itemsets**。贯穿本章的数据库有 5 笔交易：

| TID | Items Bought |
|---|---|
| 100 | a, b, c, d, e, f, g, h |
| 200 | a, f, g |
| 300 | b, d, e, f, j |
| 400 | a, b, d, i, k |
| 500 | a, b, e, g |

共 11 种项 a–k，项的总出现次数为 8 + 3 + 5 + 5 + 4 = 25。

### Apriori 的两个缺点 { #s3 }

![L02 Slide 3](../assets/slides/L02/s003.jpg){ .slide loading=lazy }

右侧是 Apriori 的流程（$L_1$ → Candidate Generation → $C_2$ → "Large" Itemset Generation → $L_2$ → …），课件在两个环节标出缺点：

- **Disadvantage 1**（Candidate Generation，即 Join Step + Prune Step）：*It is costly to handle a large number of candidate sets.* 候选集可能非常大，生成、存储、计数都很花时间。
- **Disadvantage 2**（"Large" Itemset Generation，即 Counting Step）：*It is tedious to repeatedly scan the database and check the candidate patterns.* 每一层都要扫一遍数据库，最长的大项集含 k 个项时要扫描 k 到 k+1 次。

### FP-tree 的核心思想 { #s4 }

![L02 Slide 4](../assets/slides/L02/s004.jpg){ .slide loading=lazy }

FP-tree 针对上面两个缺点：

- *Scan the database once to store all essential information in a data structure called FP-tree (Frequent Pattern Tree).* 把挖掘所需的信息存进一棵树，相同前缀的交易共用一条路径。建好树后不再扫数据库，解决缺点 2。
- *The FP-tree is concise and is used in directly generating large itemsets.* 直接从树上生成大项集，不产生候选集，解决缺点 1。

本页的 "scan once" 指插入建树的那一遍，在此之前 Step 1 还要先扫一遍数据库数频率。

## FP-tree 方法四步总览 { #sec-1-four-steps }

### FP-tree 方法的四个步骤 { #s5 }

![L02 Slide 5](../assets/slides/L02/s005.jpg){ .slide loading=lazy }

FP-tree 方法分四步：

- **Step 1**：求每笔交易的 **ordered frequent items（有序频繁项）**。频率相同的项按字母序排。
- **Step 2**：用 Step 1 的结果构建 FP-tree。
- **Step 3**：从 FP-tree 出发，为每个项（或项集）构造 **FP-conditional tree（条件 FP-tree）**。
- **Step 4**：确定所有频繁模式 (frequent patterns)。

Step 1–2 是建树，Step 3–4 是挖掘（即 FP-growth），挖掘时只用树，不再访问数据库。

## Step 1：求有序频繁项 { #sec-1-step1-ordered-items }

### Step 1 逐步演示：数频率 → 删不频繁项 → 排序 { #s9 }
<span id="s10"></span><span id="s11"></span><span id="s12"></span>

![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 9–12 页原图（逐步展示）"
    ![L02 Slide 9](../assets/slides/L02/s009.jpg){ .slide loading=lazy }
    ![L02 Slide 10](../assets/slides/L02/s010.jpg){ .slide loading=lazy }
    ![L02 Slide 11](../assets/slides/L02/s011.jpg){ .slide loading=lazy }
    ![L02 Slide 12](../assets/slides/L02/s012.jpg){ .slide loading=lazy }

第 1 次扫描数据库（阈值 = 3）：

- **第 9 页**：逐笔交易数项 a。a 出现在 TID 100、200、400、500，频率 4。
- **第 10 页**：同样数出全部 11 个项：a 4、b 4、c 1、d 3、e 3、f 3、g 3、h 1、i 1、j 1、k 1。
- **第 11 页**：圈出频率 ≥ 3 的项，删掉不频繁的 c、h、i、j、k。右侧小表按**频率降序、频率相同按字母序**列出频繁项：

$$
a\succ b\succ d\succ e\succ f\succ g
$$

- **第 12 页**：把每笔交易中的频繁项按这个顺序排好，填入 **(Ordered) Frequent Items** 列：

| TID | Items Bought | (Ordered) Frequent Items |
|---|---|---|
| 100 | a, b, c, d, e, f, g, h | a, b, d, e, f, g |
| 200 | a, f, g | a, f, g |
| 300 | b, d, e, f, j | b, d, e, f |
| 400 | a, b, d, i, k | a, b, d |
| 500 | a, b, e, g | a, b, e, g |

有序频繁项共 6 + 3 + 4 + 3 + 4 = 20 个（原来 25 个）。三个处理的作用：

- 删不频繁项：不频繁项的任何超集都不频繁，它们不可能出现在频繁项集里，删掉后树更小。
- 按频率降序：高频项靠近根，更多交易能共享前缀。
- 频率相同按字母序：使排序唯一，树的形状因此确定。本例的降序恰好也是字母序。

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

第 2 次扫描数据库，把每笔交易的有序频繁项逐条插入树中。

- **FP-tree**：root 不存项。每个结点写成"项:计数"，如 a:4 表示有 4 笔交易经过这个结点。
- **Header table（头表）**：两列 Item / Head of node-link，按全局顺序列出频繁项，指针指向该项在树中的第一个结点。同名结点用 **node-link** 串成链表。

插入一笔交易：从 root 出发，按顺序处理它的每个有序频繁项。当前结点已有该项的子结点，就把这个子结点的计数加 1（共享前缀），否则新建子结点"项:1"并把它接到该项的 node-link 链上，然后下移到这个结点。

- **第 14 页 · TID 100 (a, b, d, e, f, g)**：树为空，新建整条路径 a:1 → b:1 → d:1 → e:1 → f:1 → g:1，头表各项指向这些结点。
- **第 15 页 · TID 200 (a, f, g)**：root 下已有 a，变为 **a:2**。a 下没有 f，新建 f:1 → g:1，新的 f、g 结点接到各自的 node-link 链上。
- **第 16 页 · TID 300 (b, d, e, f)**：root 下没有 b（已有的 b 在 a 下面），在 root 下新开分支 b:1 → d:1 → e:1 → f:1。只有从根开始相同的前缀才能共享。
- **第 17 页 · TID 400 (a, b, d)**：整条路径已存在，沿途每个结点加 1，得 **a:3、b:2、d:2**。
- **第 18–19 页 · TID 500 (a, b, e, g)**：**a:4**、**b:3**。b 下没有 e，新建 e:1 → g:1 并接入 e、g 的 node-link 链。第 19 页是插完全部交易后的 FP-tree。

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

沿 node-link 链读出每个项的结点与支持度：

| Item | node-link 链（括号内为路径） | 支持度 |
|---|---|---|
| a | a:4 (a) | 4 |
| b | b:3 (a-b) → b:1 (b) | 3 + 1 = 4 |
| d | d:2 (a-b-d) → d:1 (b-d) | 2 + 1 = 3 |
| e | e:1 (a-b-d-e) → e:1 (a-b-e) → e:1 (b-d-e) | 3 |
| f | f:1 (a-b-d-e-f) → f:1 (a-f) → f:1 (b-d-e-f) | 3 |
| g | g:1 (a-b-d-e-f-g) → g:1 (a-b-e-g) → g:1 (a-f-g) | 3 |

项的支持度是它 node-link 链上所有结点计数之和（b 是 3 + 1，不是第一个结点的计数）：

$$
\text{sup}(x)=\sum_{v\in\text{node-link}(x)}\text{count}(v)
$$

## Step 3：为每个项构造条件 FP-tree { #sec-1-step3-conditional-trees }

### 最终的 FP-tree 与头表 { #s21 }
<span id="s22"></span>

![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21–22 页原图（逐步展示）"
    ![L02 Slide 21](../assets/slides/L02/s021.jpg){ .slide loading=lazy }
    ![L02 Slide 22](../assets/slides/L02/s022.jpg){ .slide loading=lazy }

这是 Step 2 建好的 FP-tree 与头表（第 22 页去掉了交易表）。此后只用头表和树，不再需要原数据库。

Step 3 从头表**最下面**的项开始往上，依次为 g → f → e → d → b → a 构造条件 FP-tree。

### 条件 FP-tree on “g” { #s23 }
<span id="s24"></span><span id="s25"></span><span id="s26"></span>

![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 23–26 页原图（逐步展示）"
    ![L02 Slide 23](../assets/slides/L02/s023.jpg){ .slide loading=lazy }
    ![L02 Slide 24](../assets/slides/L02/s024.jpg){ .slide loading=lazy }
    ![L02 Slide 25](../assets/slides/L02/s025.jpg){ .slide loading=lazy }
    ![L02 Slide 26](../assets/slides/L02/s026.jpg){ .slide loading=lazy }

对项 x 构造 **conditional FP-tree（条件 FP-tree）** 的通用步骤：

1. 沿头表中 x 的 node-link 找到所有 x 结点。
2. 对每个 x 结点取它向上到 root 的**前缀路径 (prefix path)**，路径上每个结点的计数都改成**这个 x 结点的计数**。课件把 x 本身也写进元组，如 (a:1, b:1, …, x:1)。前缀路径只向上取，不含 x 下面的结点。
3. **数频率**：在这些路径里统计每个项的频率。x 的频率就是 sup({x})，其他项 y 的频率是 sup({x, y})。
4. **筛选并重排**：保留频率 ≥ 阈值的项，按这张表的频率降序（相同按字母序）重排，得到 x 的 **conditional pattern base（条件模式基）**。
5. **建条件 FP-tree**：把元组中的 x 去掉，像 Step 2 一样插入一棵新树（带头表），并标注 sup({x})。

以 g 为例逐页演示：

- **第 23 页**：第一个 g 结点在路径 a-b-d-e-f-g 上，计数 1，前缀路径记为 (a:1, b:1, d:1, e:1, f:1, g:1)。路径上的 a:4、b:3、d:2 一律改成 1，不能照抄。
- **第 24 页**：第二个 g 结点在 a-b-e-g 上，得 (a:1, b:1, e:1, g:1)。
- **第 25 页**：第三个 g 结点在 a-f-g 上，得 (a:1, f:1, g:1)，然后统计频率：a 3、b 2、d 1、e 2、f 2、g 3。
- **第 26 页**：只有 a、g 达到 3，保留后得条件模式基 { (a:1, g:1), (a:1, g:1), (a:1, g:1) }。去掉 g 插入新树得 **root → a:3**，头表只有 a。标题旁的 3 是 sup({g})。

条件树不含 x 本身。由 g 的条件树得到 {g}:3 和 {a, g}:3。

### 条件 FP-tree on “f” { #s27 }
<span id="s28"></span><span id="s29"></span><span id="s30"></span>

![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 27–30 页原图（逐步展示）"
    ![L02 Slide 27](../assets/slides/L02/s027.jpg){ .slide loading=lazy }
    ![L02 Slide 28](../assets/slides/L02/s028.jpg){ .slide loading=lazy }
    ![L02 Slide 29](../assets/slides/L02/s029.jpg){ .slide loading=lazy }
    ![L02 Slide 30](../assets/slides/L02/s030.jpg){ .slide loading=lazy }

同样的步骤做 f：

- **第 27–29 页**：沿 node-link 依次取出三个 f 结点的前缀路径 (a:1, b:1, d:1, e:1, f:1)、(a:1, f:1)、(b:1, d:1, e:1, f:1)，统计频率 a 2、b 2、d 2、e 2、f 3、g 0。g 在 f 的下方，不在任何前缀路径上，所以是 0。
- **第 30 页**：只有 f 达到 3，条件模式基为 { (f:1), (f:1), (f:1) }，去掉 f 后条件树**只有 root**，sup({f}) = 3。

所以只得到 {f}:3，没有含 f 的 2-项集。

### 条件 FP-tree on “e” { #s31 }
<span id="s32"></span>

![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

??? abstract "查看第 31–32 页原图（逐步展示）"
    ![L02 Slide 31](../assets/slides/L02/s031.jpg){ .slide loading=lazy }
    ![L02 Slide 32](../assets/slides/L02/s032.jpg){ .slide loading=lazy }

- **第 31 页**：e 的三个结点给出前缀路径 (a:1, b:1, d:1, e:1)、(a:1, b:1, e:1)、(b:1, d:1, e:1)，频率 a 2、b 3、d 2、e 3、f 0、g 0。
- **第 32 页**：保留 b、e，条件模式基为 { (b:1, e:1), (b:1, e:1), (b:1, e:1) }，去掉 e 后得 **root → b:3**，sup({e}) = 3。

由此得到 {e}:3 和 {b, e}:3。

### 条件 FP-tree on “d” { #s33 }
<span id="s34"></span>

![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 33–34 页原图（逐步展示）"
    ![L02 Slide 33](../assets/slides/L02/s033.jpg){ .slide loading=lazy }
    ![L02 Slide 34](../assets/slides/L02/s034.jpg){ .slide loading=lazy }

- **第 33 页**：d 有两个结点。d:2 在路径 a-b-d 上，前缀路径计数改成 2，得 **(a:2, b:2, d:2)**，不是 (a:4, b:3, d:2)。d:1 在右侧分支 b-d 上，得 (b:1, d:1)。频率 a 2、b 3、d 3。
- **第 34 页**：删掉 a，条件模式基为 { (b:2, d:2), (b:1, d:1) }。去掉 d 后两条都从 b 开始，合并为 **root → b:3**，sup({d}) = 3。

由此得到 {d}:3 和 {b, d}:3。

### 条件 FP-tree on “b” { #s35 }
<span id="s36"></span>

![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L02 Slide 35](../assets/slides/L02/s035.jpg){ .slide loading=lazy }
    ![L02 Slide 36](../assets/slides/L02/s036.jpg){ .slide loading=lazy }

- **第 35 页**：b 有两个结点。b:3 的前缀路径是 (a:3, b:3)，b:1 直接挂在 root 下，前缀路径只有 (b:1)。频率 a 3、b 4。
- **第 36 页**：按**条件频率**重新降序，b 4 在前、a 3 在后，所以 (a:3, b:3) 重排成 (b:3, a:3)，条件模式基为 { (b:3, a:3), (b:1) }。条件树内部按这张表的频率排序，不沿用全局顺序。去掉 b 后得 **root → a:3**，sup({b}) = 4。

由此得到 {b}:4 和 {a, b}:3。

### 条件 FP-tree on “a” { #s37 }
<span id="s38"></span>

![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L02 Slide 37](../assets/slides/L02/s037.jpg){ .slide loading=lazy }
    ![L02 Slide 38](../assets/slides/L02/s038.jpg){ .slide loading=lazy }

a 只有一个结点 a:4，直接挂在 root 下，元组只有 (a:4)，频率表只有 a 4。去掉 a 后条件树**只有 root**（空树），sup({a}) = 4，只得到 {a}:4。头表第一个项的前缀路径总是空的，它的条件树一定是空树。

## Step 4：读出频繁模式 { #sec-1-step4-frequent-patterns }

### 由条件 FP-tree 生成频繁项集 { #s45 }

![L02 Slide 45](../assets/slides/L02/s045.jpg){ .slide loading=lazy }

Step 4 汇总六棵条件 FP-tree 的结果。标题旁的数字是条件项的支持度，每个框分两步输出：

| 条件 FP-tree | 1. Before generating this cond. tree, we generate | 2. After generating this cond. tree, we generate |
|---|---|---|
| on "g"（3） | {g} (support = 3) | {a, g} (support = 3) |
| on "f"（3） | {f} (support = 3) | we do not generate any itemset |
| on "e"（3） | {e} (support = 3) | {b, e} (support = 3) |
| on "d"（3） | {d} (support = 3) | {b, d} (support = 3) |
| on "b"（4） | {b} (support = 4) | {a, b} (support = 3) |
| on "a"（4） | {a} (support = 4) | we do not generate any itemset |

- **Before**：处理 x 时先输出 {x}，支持度是 sup({x})。条件树为空时 {x} 也照样输出。
- **After**：条件树中的结点 y:c 给出 {y, x}，支持度取 y 结点的计数 c（如 {a, b} 取 a:3），不是 sup({x})。条件树为空时不再输出。本例每棵条件树最多只有一个结点。

**最终答案（10 个频繁项集）**：{a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3，{a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3。没有频繁 3-项集。

## FP-tree 的复杂度与性质 { #sec-1-complexity }

### 复杂度 (Complexity) { #s46 }

![L02 Slide 46](../assets/slides/L02/s046.jpg){ .slide loading=lazy }

- **Complexity in building FP-tree**：只需 **two scans of the transactions DB**：
    1. *Collect frequent items*：第 1 次扫描数频率（Step 1）。
    2. *Construct the FP-tree*：第 2 次扫描逐条插入（Step 2）。
- **Cost to insert one transaction**：等于这笔交易中频繁项的个数 $\lvert t'\rvert$，每个项沿树向下走一层。本例五笔交易的插入代价依次是 6、3、4、3、4。

### FP-tree 的大小 (Size of the FP-tree) { #s47 }

![L02 Slide 47](../assets/slides/L02/s047.jpg){ .slide loading=lazy }

*The size of the FP-tree is bounded by the overall occurrences of the frequent items in the database.*

$$
\#\text{nodes}(\text{FP-tree})\le\sum_{t\in D}\lvert t'\rvert
$$

$t'$ 是交易 t 中的频繁项。每笔交易最多新建 $\lvert t'\rvert$ 个结点，共享前缀时新建得更少。本例树有 14 个结点，频繁项出现总次数为 20，14 ≤ 20。交易之间没有公共前缀时取等号。

### 树的高度 (Height of the Tree) { #s48 }

![L02 Slide 48](../assets/slides/L02/s048.jpg){ .slide loading=lazy }

*The height of the tree is bounded by the maximum number of frequent items in any transaction in the database.*

$$
\text{height}(\text{FP-tree})\le\max_{t\in D}\lvert t'\rvert
$$

每条从根出发的路径都是某笔交易的有序频繁项（或其前缀），所以路径长度不超过最长的 $\lvert t'\rvert$。本例 $\max\lbrace 6,3,4,3,4\rbrace=6$（TID 100），实际树高正好是 6。

!!! quote "2026 课上老师补充（12 Sept）：FP-tree 的术语与树高"
    **horizontal link** = node-link。

### 压缩性 (Compression) { #s49 }

![L02 Slide 49](../assets/slides/L02/s049.jpg){ .slide loading=lazy }

*With respect to the total number of items stored, is FP-tree more compressed compared with the original databases?*

- **按存储的项数：是。** 先删不频繁项（本例 25 → 20），再共享前缀（20 → 14）。树的结点数 ≤ 频繁项出现总次数 ≤ 原数据库的项总数。
- 最坏情况（所有项都频繁、交易之间没有公共前缀）没有压缩。
- 按字节未必更省：每个结点还要存计数和多个指针（父、子、node-link）。

## FP-growth 算法细节 { #sec-1-fp-growth-algorithm }

### FP-growth(Tree, α) 伪代码 { #s50 }

![L02 Slide 50](../assets/slides/L02/s050.jpg){ .slide loading=lazy }

这页把 Step 3、Step 4 的手算过程写成一个递归函数。**FP-growth(Tree, α) 的任务：找出所有包含 α 的频繁项集。**

| 符号 | 含义 | 本章例子 |
|---|---|---|
| α | 已经固定下来的项集（条件项集） | 最初是 null，处理 g 时是 {g} |
| Tree | α 的条件 FP-tree，只含与 α 同时出现的交易，结点计数 = 与 α 一起出现的次数 | 最初是整棵 FP-tree，α = {g} 时是 root — a:3 |
| $a_i$ | Tree 头表中的一个项，从下往上取 | g、f、e、d、b、a |
| β | $a_i\cup\alpha$，新找到的频繁项集，也是下一层的 α | α = null、$a_i$ = g 时 β = {g} |
| $\text{Tree}_\beta$ | β 的条件 FP-tree | $\text{Tree}_{\lbrace g\rbrace}$ = root — a:3 |

**else 分支（一般情况）**：对头表中每个 $a_i$ 做三件事。

1. **输出 β = $a_i$ ∪ α**。Tree 的计数都是"与 α 一起出现的次数"，所以沿 node-link 把 $a_i$ 所有结点的计数相加（$a_i$.support）就是 β 的支持度。头表里只有达到阈值的项，所以 β 一定频繁。
2. **构造 $\text{Tree}_\beta$**：在 Tree 上做 Step 3 的五步。取 $a_i$ 每个结点向上的前缀路径（计数改成该 $a_i$ 结点的计数），统计频率，删掉不频繁的项，重排后建树。
3. **递归**：$\text{Tree}_\beta$ 非空就调用 FP-growth($\text{Tree}_\beta$, β)，找出所有包含 β 的更大频繁项集。$\text{Tree}_\beta$ 为空说明没有项能和 β 一起频繁，这一支结束。

前缀路径只向上取，所以每个频繁项集只在处理它在 Tree 中排得最低的那个项时生成一次，不重复也不遗漏。

**if 分支（单路径捷径）**：Tree 只有一条路径 P 时不必再建条件树。从 P 上任选几个结点组成 β，它们总是一起出现，次数等于其中最深那个结点的计数。路径往下计数只减不增，所以**支持度 = β 中结点计数的最小值**。P 上的项都频繁，所以每个 β ∪ α 都是频繁项集。k 个结点共 $2^k-1$ 个组合。α 本身已在上一层的 else 分支输出过，这里不再输出。

**用本章例子走一遍**。第 1 层调用 FP-growth(原树, null)，原树 root 下有 a:4、b:1 两个孩子，不是单路径，走 else 分支：

| $a_i$ | 输出 β 与支持度（node-link 求和） | $\text{Tree}_\beta$ | 第 2 层 FP-growth($\text{Tree}_\beta$, β) |
|---|---|---|---|
| g | {g}:3（1 + 1 + 1） | root — a:3 | 单路径，组合 {a}，输出 {a, g}:3 |
| f | {f}:3（1 + 1 + 1） | 空 | 不调用 |
| e | {e}:3（1 + 1 + 1） | root — b:3 | 单路径，输出 {b, e}:3 |
| d | {d}:3（2 + 1） | root — b:3 | 单路径，输出 {b, d}:3 |
| b | {b}:4（3 + 1） | root — a:3 | 单路径，输出 {a, b}:3 |
| a | {a}:4 | 空 | 不调用 |

本例的条件树都是单路径或空树，递归只有两层。条件树有分叉时还要再走 else 分支、再递归一层，本页下面课堂练习中 a 的条件树就是这样。

课上老师的单路径例子：假想 Cond. FP-tree on "g"，sup({g}) = 14，树为 root — a:7 — b:5 — c:4。先输出 {g}:14，再枚举 {a, b, c} 的全部非空组合并加上 g：

| size | itemset | supp |
|---|---|---|
| 1 | {a, g} | 7 |
| | {b, g} | 5 |
| | {c, g} | 4 |
| 2 | {a, b, g} | 5 |
| | {a, c, g} | 4 |
| | {b, c, g} | 4 |
| 3 | {a, b, c, g} | 4 |

支持度取所选结点计数的最小值（{a, c, g} 取 min(7, 4) = 4），3 个结点共 $2^3-1=7$ 个组合。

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
    **思路**：套用 FP-growth(Tree, α)，初始 α = NULL。官方第一句："The given tree does NOT contain a single path"。根有 f、c、b 三个孩子，所以走 else 分支，对头表中每个项从下往上（a → b → c → f）依次处理。

    每棵条件树按官方的 7 步写：

    | 步骤 | 内容 |
    |---|---|
    | ① | 条件模式基：每条前缀路径写成含条件项的集合，计数 = 该条件项结点的计数 |
    | ② | 统计各项频率 |
    | ③ | 去掉频率 < 3 的项 |
    | ④ | 按频率降序排序 |
    | ⑤ | 被条件化的项集的支持度 |
    | ⑥ | 把条件项划掉后的（排好序的）路径 |
    | ⑦ | 画出条件 FP-tree（含头表） |

    另写两个输出：**①** = 建树之前输出的模式（β = 当前项 ∪ α 及其支持度），**②** = 若条件树是单路径，由路径组合输出的模式，没有则写 ✗。

    **先读出各项支持度**（node-link 上计数相加）：f = 10，c = 3 + 6 = 9，b = 4 + 4 = 8，a = 3 + 4 = 7。

    ---

    **(1) Cond. FP-tree on {a}**，⑤ support = **7**。输出：① {a}:7，② ✗（非单路径，递归）。

    - ① 两个 a 结点的前缀路径：a:3 往上是 c:3、f:10，写成 {a, c, f}:3。a:4 往上是 b:4、c:6，写成 {a, b, c}:4。计数都取 a 结点自己的计数。
    - ② item | freq：a 7，b 4，c 3 + 4 = 7，f 3
    - ③ 全部 ≥ 3，保留
    - ④ a 7，c 7，b 4，f 3（按条件频率重新排序，c 排到最前）
    - ⑥ {~~a~~, c, f}:3，{~~a~~, c, b}:4
    - ⑦ 先插入 (c, f):3，再插入 (c, b):4，共享前缀 c：

    ```text
    头表: c → c:7,  b → b:4,  f → f:3

          root
           |
          c:7
         /   \
       f:3   b:4
    ```

    c:7 下有 f:3、b:4 两个孩子，不是单路径 → FP-growth(Tree_a, {a})，在这棵树的头表上从下往上处理 f、b、c：

    - **(1.1) Cond. FP-tree on {f, a}**，⑤ = **3**。输出 ① {f, a}:3。
        - ① {c, f}:3　② / ③ / ④ c 3，f 3　⑥ {c, ~~f~~}:3　⑦ root — c:3（单路径）
        - 单路径上只有 c:3 一个结点，组合只有 {c}，输出 ②：**{f, a, c}:3**
    - **(1.2) Cond. FP-tree on {b, a}**，support = **4**。输出 ① {b, a}:4。
        - b:4 的父结点是 c:7，前缀路径计数取 b 的 4
        - 前缀 {c}:4 → root — c:4（单路径）→ 输出 ②：**{b, a, c}:4**
    - **(1.3) Cond. FP-tree on {c, a}**，support = **7**。输出 ① {c, a}:7。
        - c:7 直接挂在根下，前缀为空 → 空树 → 输出 ② ✗

    f:3 与 b:4 在不同分支，所以不会生成 {a, b, f}。

    ---

    **(2) Cond. FP-tree on {b}**，support = **8**。输出 ① {b}:8。

    - 两个 b 结点：b:4（c:6 的孩子）往上只有 c，b:4（根的孩子）往上没有结点。
    - c 的频率 4 ≥ 3，保留
    - 前缀路径 {c, b}:4 和空前缀 → root — c:4（单路径）→ 输出 ②：**{b, c}:4**

    **(3) Cond. FP-tree on {c}**，support = **9**。输出 ① {c}:9。

    - 两个 c 结点：c:3（f:10 的孩子）往上只有 f，c:6（根的孩子）往上没有结点。
    - f 的频率 3 ≥ 3，保留
    - 前缀路径 {f, c}:3 和空前缀 → root — f:3（单路径）→ 输出 ②：**{c, f}:3**

    **(4) Cond. FP-tree on {f}**，support = **10**。输出 ① {f}:10。

    - f:10 是根的孩子，前缀为空 → 空树 → 输出 ② ✗

    ---

    **最终答案（官方）**：

    freq. patterns = { {a}:7, {f, a}:3, {f, a, c}:3, {b, a}:4, {b, a, c}:4, {c, a}:7, {b}:8, {b, c}:4, {c}:9, {c, f}:3, {f}:10 }

    共 11 个频繁模式。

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

    **理解 segment（段）**：单路径 P 上从根往下计数只减不增，把计数相同的连续结点归为一段。例如路径 a:5 → b:5 → c:3 → d:3 → e:1 分为三段 {a, b}:5、{c, d}:3、{e}:1。

    - 原 FP-growth 在单路径上要输出路径上所有组合（$2^k-1$ 个）。
    - 若组合 β 的最深结点是 N，把 N 的所有祖先都加进来，支持度不变（仍等于 N 的计数）。所以只有"N 加上它到根的全部结点"可能是闭的，缺了任何祖先的组合都不闭。
    - 同一段里，选较浅结点得到的项集，与选该段最深结点得到的项集支持度相同却更小，也不闭。
    - 因此每段只需取最深结点 N，生成 β = N 到根的所有结点，候选个数从 $2^k-1$ 降到段数。

    **理解动态阈值 thr**：A 里存的是已找到的闭项集，只是全体闭项集的一部分。一部分里的第 K 大 ≤ 全体的第 K 大，所以它是真实阈值的下界。支持度低于下界的项集肯定进不了最终答案，可以提前丢掉。随着 A 变大，下界只升不降。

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

    - 官方 PDF 两处印作 "If ∃"，按 ∄ 读。官方演示中 A:3 正是因为存在 DA:3 而不插入。
    - main 第 3 步中的 "If (β∪α).count ≥ thr" 指当前处理的 $I_B$ 的支持度。
    - A、B、thr 是全局变量，只在最开始初始化一次，递归调用时不清空。

    **整体流程**：else 分支照常生成 $\beta=a_i\cup\alpha$，但先放进候选集 B（它是否闭，要等更长的项集都找到才知道）。单路径分支用 segment 直接生成可能闭的长项集，放进结果集 A。最后 main 按项集从大到小检查 B 中每个项集，A 里没有支持度相同的超集，它就是闭的。再用第 K 大的支持度过滤。

    ---

    **(a)(ii) 官方演示（K = 2）**

    **Step 1**：四笔交易为 {A, D}、{B}、{A, C, D}、{A, C, D}。A、D 出现在第 1、3、4 笔，C 在第 3、4 笔，B 在第 2 笔，数频率得 A 3，B 1，C 2，D 3 → 排序 A 3，D 3，C 2，B 1（A、D 同为 3，按字母序 A 在前）。阈值是动态的 thr，初始为 1，所以全部保留。

    **Step 2：建 FP-tree**：四笔交易排序后为 (A, D)、(B)、(A, D, C)、(A, D, C)。依次插入，两笔 (A, D, C) 与 (A, D) 共享前缀 A、D，A、D 计数累加到 3，C 计数为 2。(B) 与已有路径没有公共前缀，从根新建 B:1。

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
        - 解释：B:1 直接挂在根下，前缀为空，条件树为空，所以没有段。
    - **处理 C**：官方 "When processing item C, we first generate pattern β = (C:2) and put it into B. Along the conditional FP-tree of β, which is a single path D-A-root, we have only one segment, i.e., D-A, with the corresponding support equal to 3. Thus, we generate pattern (CDA:2) and put it into A. At this moment, A = {CDA:2} and B = {C:2, B:1}."
        - 解释：C:2 的前缀路径是 A、D，计数取 C 的 2，条件模式基为 {(A:2, D:2)}，条件树是单路径 root → A:2 → D:2。A、D 计数相同，构成一段，最深结点是 D，β = {D, A}，生成 β ∪ {C} = {C, D, A}，支持度 = min = 2。官方说该段 support 为 3，是原 FP-tree 上 A、D 的计数，在 C 的条件树中两者都是 2。此时 A 为空，不存在超集，thr = 1，2 ≥ 1，插入 A。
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

    解释：A 中支持度的多重集为 {3, 2, 1}，K = 2 时第 2 大是 2，所以 thr = 2，删掉 B:1。若严格按伪代码的动态阈值，处理 B:1 时 thr 已是 {3, 2} 中的第 2 大 = 2，B:1 当场就不会插入，结果相同。

    ---

    **(a)(iii) 官方：Ans: {ACD: 2, AD: 3, B:1}.** The illustration for the case of k=3 is similar to that for the case of k=2 except for the last step.

    前面过程完全相同，A = {DA:3, CDA:2, B:1}。最后一步 K = 3，多重集 {3, 2, 1} 第 3 大是 1，thr = 1，不删。

    ---

    **(b) 官方答案**

    Advantages:

    1. The number of possible frequent closed itemsets is much smaller than that of frequent itemsets, so the storage is smaller.
    2. We do not need to generate all possible frequent itemsets, so the execution time is shorter.
    3. Parameter K is more user-friendly compared with the support threshold parameter.

    Disadvantages:

    1. We need to expand the closed frequent itemset in order to check whether an itemset is frequent or not.
    2. It is not easy for users to understand the closed frequent itemsets directly.

    解释：优点 3 是说用户很难凭空给出合适的支持度阈值（设高了没结果，设低了结果爆炸），而"给出最好的前 K 个"更直观。缺点 1 是说要判断任意项集 X 是否频繁，得找包含 X 的闭项集来推出它的支持度，不能直接查表。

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

    **逐个判断**（F<sub>c</sub> 就是上表中打 ✓ 的项集）：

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

    - 优点 1 用本例看：由 C<sub>c</sub> 可知 {C} 的支持度 = 包含它的闭项集中的最大支持度 = {C, D} 的 3，F<sub>c</sub> 能完整还原。M<sub>c</sub> = {A:3, CD:3} 只能告诉你 D 是频繁的（它是 CD 的子集），却不知道 D 的支持度是 4。
    - 缺点 1 要放在本题的比较对象下理解：题目问的是 closed 与 maximal 相比。三者满足 M ⊆ C ⊆ F（本例分别有 2、3、4 个），所以闭频繁项集比极大频繁项集多，存储更大。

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

    读法：单路径分支中 "an itemset I in A" 指 β∪α 的超集 I。"β ← a set of nodes N to the root" 指从 N 到根路径上的全部结点。这里没有动态阈值，用固定阈值 2。

    **官方演示**

    Item counts → remove infrequent → sort：A 3，B 1，C 3，D 4 → 去掉 B → 排序 D 4，A 3，C 3（A、C 同为 3，字母序 A 在前）。

    Trans (ordered frequent items): D,C / A / D,C / D,A,C / A / D

    依次插入：两笔 (D, C)、(D, A, C)、(D) 都从 D 开始，D 累加到 4。两笔 (D, C) 让 D 下的 C 计数为 2。(D, A, C) 在 D 下新开 A:1 → C:1。两笔 (A) 从根新开 A:2。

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

    根有 D、A 两个孩子，不是单路径，头表从下往上处理 C、A、D。

    **Conditional tree on C**：Trans：D:1, A:1, C:1 ／ D:2, C:2。

    两个 C 结点：C:1 的路径是 D → A → C，计数取 C 的 1。C:2 的路径是 D → C，计数 2。

    | item | freq |
    |---|---|
    | A | 1 |
    | D | 3 |
    | C | 3 |

    去掉 A（1 < 2）后：D 3，C 3。Conditional tree：root → D:3（header D → D:3）。

    B = {<{C},3>}（else 分支先把 β = {C}:3 放进 B）。条件树是单路径，只有一段 {D}:3 → 生成 {C, D}:3，A 中没有超集，插入：A = {<{C,D},3>}。

    **Conditional tree on A**：Trans：D:1, A:1 ／ A:2。freq：D 1，A 3 → 去掉 D → 条件树只有 root（空）。

    A:1 的路径是 D → A，A:2 直接挂在根下，所以 D 在条件模式基里只出现 1 次。

    B = {<{C},3>, <{A},3>}，A = {<{C,D},3>}

    **Conditional tree on D**：Trans：D:4 → 条件树为空。

    D:4 直接挂在根下，前缀为空。

    B = {<{C},3>, <{A},3>, <{D},4>}，A = {<{C,D},3>}

    **Last Step**：B 中都是 1-项集，逐个检查 A 中有没有支持度相同的超集。

    - {C}:3：A 中 {C, D}:3 是超集且支持度相同 → 不插入
    - {A}:3：A 中没有它的超集 → 插入
    - {D}:4：{C, D} 是超集，但支持度 3 ≠ 4 → 插入

    Finally, A = {<{C,D},3>, <{D},4>, <{A},3>}

    与 (a) ii 的 C<sub>c</sub> 一致。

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
    **题意**：对每个长度 K，把所有支持度 ≥ 1 的 K-项集的支持度放进一个多重集，取第 l = 2 大的值 $s_2$ 作为阈值，输出支持度 ≥ $s_2$ 的 K-项集。也就是每种长度各自取前 2 名（并列的都算）。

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

    支持度 ≥ 1 的 K-项集只可能是某笔交易的 K-子集：{C, D} 给出 C、D、CD，{B, E, F} 给出 B、E、F、BE、BF、EF、BEF，{A, C, D} 两次给出 A、C、D、AC、AD、CD、ACD，累加即得上表。每行取支持度 ≥ $s_2$ 的项集即得官方答案。K = 1 时 3 出现两次，第 2 大仍是 3，所以 A（2）不入选。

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

    - 思路是动态阈值。$L_K$ 是目前为止的前 2 名，它的第 2 大 $x_K$ 是最终阈值 $s_2$ 的下界。所有 K 中最小的下界 s = min{x1, x2, x3} 可以拿来剪 FP-growth 的搜索，支持度低于 s 的项集不可能进入任何 $L_K$，它的超集支持度只会更低，也不可能。
    - 步骤 b 写的是 "greater than x"，但官方演示中 x = 1 时 F:1、BF:1、BEF:1 都被插入了，所以演示实际按 "≥ x" 执行。

    **官方演示**

    Counting → Sorting：C 3，D 3，A 2，B 1，E 1，F 1（阈值 s = 1，所有项保留。C、D 同为 3，B、E、F 同为 1，均按字母序）。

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

    根有 C、B 两个孩子，不是单路径。头表从下往上处理 F、E、B、A、D、C。每处理一个项，就把新生成的 1、2、3-项集按步骤 a–f 更新到 L1、L2、L3（官方每步的 L1–L3 如下）：

    | 处理 | 条件树（官方写法含条件项） | 新生成的项集 | L1 | L2 | L3 |
    |---|---|---|---|---|---|
    | F（count 1） | B:1, E:1, F:1 → root→B:1→E:1 | F:1，单路径组合 BF:1、EF:1、BEF:1 | {F:1} | {BF:1, EF:1} | {BEF:1} |
    | E（count 1） | B:1, E:1 → root→B:1 | E:1，BE:1 | {E:1, F:1} | {BE:1, BF:1, EF:1} | {BEF:1} |
    | B（count 1） | B:1 → 空 | B:1 | {B:1, E:1, F:1} | 不变 | 不变 |
    | A（count 2） | C:2, D:2, A:2 → root→C:2→D:2 | A:2，AC:2、AD:2、ACD:2 | {A:2, B:1, E:1, F:1} | {AC:2, AD:2} | {ACD:2, BEF:1} |
    | D（count 3） | C:3, D:3 → root→C:3 | D:3，CD:3 | {A:2, D:3} | {CD:3, AC:2, AD:2} | {ACD:2, BEF:1} |
    | C（count 3） | C:3 → 空 | C:3 | **{C:3, D:3}** | **{CD:3, AC:2, AD:2}** | **{ACD:2, BEF:1}** |

    最后一行即官方 Final result（官方 D、C 两行的 "AD: 3" 应为 CD:3）。

    **关键几步**：

    - 处理 A 后 L2 = {AC:2, AD:2, BE:1, BF:1, EF:1}，第 2 大是 2，删掉支持度 < 2 的三个，剩 {AC:2, AD:2}，x2 = 2。
    - 处理 D 后 L1 = {D:3, A:2, B:1, E:1, F:1}，第 2 大是 2，删掉 B、E、F，剩 {A:2, D:3}。
    - 处理 C 后 L1 = {C:3, D:3, A:2}，第 2 大变成 3，A:2 被删掉。
    - x3 一直是 1（L3 只有 {2, 1}），所以 s = min{x1, x2, x3} = 1 始终没变，本例中动态阈值没有剪掉任何搜索。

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
