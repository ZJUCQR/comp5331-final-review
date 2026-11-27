# 历年 Final 2020 真题精讲

<span class="src src-final">历年 Final 2020</span> <span class="ans ans-site">本站解答（无官方答案）</span>

**COMP5331 Knowledge Discovery in Databases · Fall 2020 · Online Final Examination**

| 项目 | 内容 |
|---|---|
| 日期 / 时间 | 2020 年 12 月 17 日（星期三）4:30pm–6:30pm |
| 时长 | 2 小时；另有 15 分钟上传 PDF 的缓冲时间（6:45pm 截止） |
| 形式 | 线上开卷 (online exam)：可以查阅所有在线资料，但考试全程（含考前、考后各 15 分钟）不得与他人交流；在纸上作答后扫描成 PDF 上传 Canvas，第一页必须是签名封面 |
| 题量与分值 | 10 题 × 20 分 = 200 分，全部必答 |
| 两个版本 | Q2、Q3、Q7 各印了 Version A 和 Version B 两个版本（数据不同、方法相同），推测每位同学只做其中一个。本页两个版本都给出完整解答 |
| 答案来源 | 这份试卷**没有官方答案**。本页每一题都由本站从头完整求解，并用第二种方法（程序重算、反向代入、逐项验算）复核过一遍。与更新的试卷 / 作业 / 课堂练习相同的小题按「保留最新版本」的规则，本页只保留题目原文，并用「同题，保留最新版本」框链接到完整解析：Q6(d) → [Final 2022 Q3(a)](final-2022.md#q3a)，Q7(b) → [2026 HW2 Q4(b)](../lectures/L08-classification.md#HW26-2-Q4)，Q8(a) → [Final 2022 Q5](final-2022.md#q5)，Q8(b) → [2026 课堂练习 · 证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5) |

!!! info "怎么用这一页"
    1. **先做题**：只看每题的「题目（原文）」，自己在纸上限时做。2020 年是 2 小时 10 题，平均每题 12 分钟。
    2. **再对答案**：展开「分步解析与答案」。每一步都写了"做什么、为什么这样做、用的是哪页课件"。点「用到的知识点」里的链接，可以跳回讲义的对应 slide 复习。
    3. **背英文答法**：每题最后的「考场标准答法（English）」可以直接照着写到英文卷上。「易错点」列的是最容易丢分的地方。
    4. **和 2026 的关系**：2026 年是线下 2.5 小时、约 8 题 × 25 分（见 [考试指南](../guide.md)）。题型和 2020 高度相似，FP-growth、子空间聚类、数据仓库贪心选视图每年都考。

!!! warning "2026 考纲提示"
    Q10（skyline / dominance graph）的知识点在 2026 课件里只在 [L19 Slide 5](../lectures/L19-advanced-topics.md#s5) 作为专题名出现，没有展开讲，**复习优先级最低**。其余 9 题的知识点都在 2026 课件中有详细讲解。

## 本卷概览 { #overview }

| 题号 | 分值 | 考点 | 用到的知识点（链接） |
|---|---|---|---|
| [Q1](#q1) | 20 | FP-growth：从条件 FP-tree on {b} 继续递归；用附加计数反推原始 FP-tree | [L03 s5 同频按字母序](../lectures/L03-fp-tree.md#s5)、[L03 s35–36 条件树重排](../lectures/L03-fp-tree.md#s35)、[L03 s50 FP-growth 伪代码](../lectures/L03-fp-tree.md#s50) |
| [Q2](#q2) | 20 | CART 决策树（Gini，≤3 条记录停止）+ 预测；规则的支持度、置信度；Apriori 求频繁项集 | [L08 s25–27 CART/Gini](../lectures/L08-classification.md#s25)、[L08 s14–18 建树流程](../lectures/L08-classification.md#s14)、[L02 s10–13 支持度/置信度](../lectures/L02-association-rules.md#s10)、[L02 s27–37 Apriori](../lectures/L02-association-rules.md#s27) |
| [Q3](#q3) | 20 | 凝聚式层次聚类，median linkage，画 dendrogram 并标距离 | [L04 s21 dendrogram](../lectures/L04-clustering.md#s21)、[L04 s24–30 合并步骤](../lectures/L04-clustering.md#s24)、[L04 s45 median linkage](../lectures/L04-clustering.md#s45) |
| [Q4](#q4) | 20 | 数据仓库：贪心算法在视图格上选 4 个物化视图，列 benefit 表 | [L12 s24–25 贪心算法](../lectures/L12-data-warehouse.md#s24)、[L12 s26–37 benefit 表](../lectures/L12-data-warehouse.md#s26)、[L12 s40 不算 none](../lectures/L12-data-warehouse.md#s40) |
| [Q5](#q5) | 20 | 树状图切成 2 簇；DBSCAN（MinPts = 4）；BIRCH 直径 D 用 n、LS、SS 表示 | [L04 s21](../lectures/L04-clustering.md#s21)、[L05 s10–12 DBSCAN](../lectures/L05-other-clustering.md#s10)、[L05 s19–21 CF 与 D](../lectures/L05-other-clustering.md#s19) |
| [Q6](#q6) | 20 | 标签转 ±1；SVM 二次规划；tanh 单神经元训练 6 步；NN 相对 RNN 的缺点 | [L09 s12–17 SVM](../lectures/L09-svm.md#s12)、[L10 s16 tanh](../lectures/L10-neural-network.md#s16)、[L10 s18 学习规则](../lectures/L10-neural-network.md#s18)、[L11 s8–9](../lectures/L11-rnn.md#s8) |
| [Q7](#q7) | 20 | 贝叶斯信念网络：由后验概率反推缺失的 CPT 项 x、y；BBN 的缺点 | [L08 s32 贝叶斯公式](../lectures/L08-classification.md#s32)、[L08 s47 条件独立](../lectures/L08-classification.md#s47)、[L08 s51 带证据的推断](../lectures/L08-classification.md#s51) |
| [Q8](#q8) | 20 | 子空间聚类：稠密单元（40%）、熵方法（阈值 2.0）；证明链式法则 | [L07 s11 dense unit](../lectures/L07-subspace-clustering.md#s11)、[L07 s37–38 熵与 good clustering](../lectures/L07-subspace-clustering.md#s37)、[L07 s42–45 条件熵与链式法则](../lectures/L07-subspace-clustering.md#s42) |
| [Q9](#q9) | 20 | PageRank：邻接矩阵、随机矩阵、spider trap、证明 $0.8Mr+c$ 保持总和为 3 | [L15 s12 邻接矩阵](../lectures/L15-web-databases.md#s12)、[L15 s22 随机矩阵](../lectures/L15-web-databases.md#s22)、[L15 s27 spider trap](../lectures/L15-web-databases.md#s27)、[L15 s28 $0.8Mr+c$](../lectures/L15-web-databases.md#s28) |
| [Q10](#q10) | 20 | Skyline：简洁支配图、删点后更新、用最少维数构造坐标 | [L19 s5（仅提及 skyline）](../lectures/L19-advanced-topics.md#s5) |

## Q1 · FP-growth：条件 FP-tree 递归与反推原始 FP-tree (20 分) { #q1 }

<span class="src src-final">历年 Final 2020 Q1</span> <span class="ans ans-site">本站解答（无官方答案）</span>

类似题：[Final 2019 Q2](final-2019.md#q2)、[Final 2022 Q2](final-2022.md#q2)。那两题都是从原始交易数据开始完整做一遍 FP-growth，本题反过来：从一棵条件树往下递归，再往回倒推原始树。

!!! info "用到的知识点"
    - [L03 Slide 5 · FP-tree 方法的四个步骤（同频按字母序）](../lectures/L03-fp-tree.md#s5)
    - [L03 Slides 9–12 · Step 1：数频率 → 删不频繁项 → 排序](../lectures/L03-fp-tree.md#s9)
    - [L03 Slides 14–19 · 逐条插入事务，建出 FP-tree](../lectures/L03-fp-tree.md#s14)
    - [L03 Slides 21–22 · FP-tree 与头表 (header table)、node-link](../lectures/L03-fp-tree.md#s21)
    - [L03 Slides 23–26 · 条件 FP-tree on "g"：条件模式基 (conditional pattern base)](../lectures/L03-fp-tree.md#s23)
    - [L03 Slides 35–36 · 条件 FP-tree on "b"：按条件频率重新排序 (a:3, b:3) ⇒ (b:3, a:3)](../lectures/L03-fp-tree.md#s35)
    - [L03 Slide 45 · 由条件 FP-tree 生成频繁项集](../lectures/L03-fp-tree.md#s45)
    - [L03 Slide 50 · FP-growth(Tree, α) 伪代码（单路径 / 多路径两种情形）](../lectures/L03-fp-tree.md#s50)

!!! question "题目（原文）· 题干"
    **Q1 (20 Marks)**

    We are given a set S of transactions involving only items a, b, c, d, e, f, g. Suppose that the support threshold is set to 3. We use the FP-growth method learnt in the class to generate the following conditional FP-tree on {b} where the support of {b} is 13.

    *Figure:* a header table with columns "item" and "Head of node-link", listing rows **g, f, a, d** (top to bottom), next to the following tree (solid lines = tree edges):

    ```text
    root
    ├── g:9
    │   ├── f:4
    │   │   └── a:3
    │   └── d:3
    └── f:4
        └── a:3
            └── d:3
    ```

    Dashed node-link arrows in the figure:

    - g (header) → g:9
    - f (header) → f:4 (child of g:9) → f:4 (child of root)
    - a (header) → a:3 (under root→g:9→f:4) → a:3 (under root→f:4)
    - d (header) → d:3 (child of g:9) → d:3 (under root→f:4→a:3)

### (a) 从 b 的条件 FP-tree 继续生成所有条件 FP-tree { #q1a }

!!! question "题目（原文）· (a)"
    (a) Please use the FP-growth method to continue generate all possible conditional FP-trees starting from the above conditional FP-tree (i.e., all conditional FP-trees with the conditional itemset involving {b}). You just need to write down each conditional FP-tree together with its conditional itemset and the support of this conditional itemset. You don't need to show the steps.

??? success "分步解析与答案"
    **思路。** 题目给的树是"在 {b} 条件下"的 FP-tree，它本身就是一棵普通的 FP-tree，只是每条路径都代表"含 b 的事务里、排在 b 前面的频繁项"。我们要对它调用 FP-growth(Tree, {b})（[L03 Slide 50](../lectures/L03-fp-tree.md#s50)）：

    1. 头表从下往上处理：d → a → f → g（课件 [Slides 23–38](../lectures/L03-fp-tree.md#s23) 也是从头表最底下的 g 开始往上做）。
    2. 处理项 x 时，新的条件项集 β = {x} ∪ {b}。β 的支持度 = 当前树里所有 x 结点计数之和（沿 node-link 加起来）。
    3. 收集每个 x 结点的**前缀路径**（root 到 x 的父结点），计数取该 x 结点的计数，这就是 β 的条件模式基。
    4. 统计条件模式基中每个项的频率，删掉 < 3 的项；剩下的项**按条件频率降序重新排序**，同频按字母序（[L03 Slide 36](../lectures/L03-fp-tree.md#s35) 把 (a:3, b:3) 改写成 (b:3, a:3)；[Slide 5](../lectures/L03-fp-tree.md#s5) 规定同频按字母序）。然后插入，得到 β 的条件 FP-tree。
    5. 如果新树为空就停；如果是单一路径，直接枚举路径上结点的所有组合生成项集（支持度取所选结点计数的最小值），不再建更深的树；否则对新树递归。

    **Step 0 · 先把题目给的树读透。**

    头表顺序 g, f, a, d 正是按 {b} 条件下的频率排的：g = 9，f = 4 + 4 = 8，a = 3 + 3 = 6，d = 3 + 3 = 6（a、d 同为 6，按字母序 a 在前）。root 的孩子计数 9 + 4 = 13 = sup({b})。

    一个结点上"在此结束"的路径条数 = 该结点计数 − 它所有孩子的计数之和。按这个规则把整棵树拆成 6 类路径（后面 (b) 也要用）：

    | {b} 树中的路径 | 在此结束的条数 | 对应的含 b 事务（只看频繁项） |
    |---|---|---|
    | g | 9 − 4 − 3 = 2 | {g, b} × 2 |
    | g → f | 4 − 3 = 1 | {g, f, b} × 1 |
    | g → f → a | 3 | {g, f, a, b} × 3 |
    | g → d | 3 | {g, d, b} × 3 |
    | f | 4 − 3 = 1 | {f, b} × 1 |
    | f → a → d | 3 | {f, a, d, b} × 3 |
    | 合计 | 13 | = sup({b}) ✓ |

    （路径 f → a 在 a 处结束 3 − 3 = 0 条，所以没有单独一行。）

    **Step 1 · 处理 d：条件项集 {d, b}，支持度 3 + 3 = 6。**

    d 的两个结点的前缀路径：

    - d:3（g:9 的孩子）→ 前缀 (g:3)
    - d:3（f:4 → a:3 下面）→ 前缀 (f:3, a:3)

    条件模式基里的频率：a = 3，f = 3，g = 3，都 ≥ 3，全部保留。三者同频，按字母序排成 **a, f, g**。用官方解答的写法，就是 (g:3, d:3) ⇒ (d:3, g:3)，(f:3, a:3, d:3) ⇒ (d:3, a:3, f:3)。去掉 d 本身后插入：

    ```text
    Cond. FP-tree on {d, b}   (support = 6)      header: a, f, g
    root
    ├── a:3
    │   └── f:3
    └── g:3
    ```

    这棵树有两个分叉，不是单一路径，所以要继续递归（头表从下往上：g, f, a）：

    - **g** → 条件项集 {g, d, b}，支持度 3。g:3 直接挂在 root 下，前缀路径为空 → **条件 FP-tree 为空**。
    - **f** → 条件项集 {f, d, b}，支持度 3。前缀路径 (a:3)，a 频率 3 ≥ 3 → 条件 FP-tree 为 **root → a:3**。这是单一路径，直接生成 {a, f, d, b}，支持度 3。
    - **a** → 条件项集 {a, d, b}，支持度 3。a:3 直接挂在 root 下，前缀为空 → **条件 FP-tree 为空**。

    **Step 2 · 处理 a：条件项集 {a, b}，支持度 3 + 3 = 6。**

    a 的两个结点的前缀路径：

    - a:3（root → g:9 → f:4 下面）→ 前缀 (g:3, f:3)
    - a:3（root → f:4 下面）→ 前缀 (f:3)

    频率：f = 3 + 3 = 6，g = 3，都 ≥ 3。按频率排序为 **f, g**（注意：在 {b} 树里 g 在 f 上面，到了这里 f 反而排在前面，因为条件频率变了）。重排后的两条路径 (f:3, g:3) 和 (f:3) 插入后共享 f 结点：

    ```text
    Cond. FP-tree on {a, b}   (support = 6)      header: f, g
    root
    └── f:6
        └── g:3
    ```

    单一路径 → 枚举组合（支持度取所选结点计数的最小值）：{f, a, b}:6，{g, a, b}:3，{f, g, a, b}:min(6, 3) = 3。

    **Step 3 · 处理 f：条件项集 {f, b}，支持度 4 + 4 = 8。**

    前缀路径：f:4（g:9 下）→ (g:4)；f:4（root 下）→ 空。频率 g = 4 ≥ 3：

    ```text
    Cond. FP-tree on {f, b}   (support = 8)      header: g
    root
    └── g:4
    ```

    单一路径 → 生成 {g, f, b}:4。

    **Step 4 · 处理 g：条件项集 {g, b}，支持度 9。** g:9 直接挂在 root 下，前缀为空 → **条件 FP-tree 为空**。

    **最终答案（所有含 {b} 的条件 FP-tree）**

    | 处理顺序 | 条件项集 (conditional itemset) | 支持度 | 条件 FP-tree |
    |---|---|---|---|
    | — | {b}（题目给出） | 13 | 题目中的树 |
    | 1 | {d, b} | 6 | root → a:3 → f:3；root → g:3（头表 a, f, g） |
    | 1.1 | {g, d, b} | 3 | 空树（只有 root） |
    | 1.2 | {f, d, b} | 3 | root → a:3 |
    | 1.3 | {a, d, b} | 3 | 空树 |
    | 2 | {a, b} | 6 | root → f:6 → g:3 |
    | 3 | {f, b} | 8 | root → g:4 |
    | 4 | {g, b} | 9 | 空树 |

    由这些树得到的、含 b 的全部频繁项集（共 13 个）：{b}:13，{d, b}:6，{g, d, b}:3，{f, d, b}:3，{a, f, d, b}:3，{a, d, b}:3，{a, b}:6，{f, a, b}:6，{g, a, b}:3，{f, g, a, b}:3，{f, b}:8，{g, f, b}:4，{g, b}:9。

    **自查（换一种方法算）。** 用 Step 0 的 6 类路径直接数：{a, f, b} 出现在 g→f→a（3）和 f→a→d（3）中，共 6 ✓；{f, g, b} = g→f（1）+ g→f→a（3）= 4 ✓；{a, d, f, b} 只在 f→a→d 中，为 3 ✓；{g, f, d, b}、{g, a, d, b} 都是 0，不频繁，所以 FP-growth 没有生成它们 ✓。逐一检查后，13 个项集与上表完全一致。

    **考场标准答法（English）**

    > Process the header table of the conditional FP-tree on {b} from the bottom (d, a, f, g). In each conditional pattern base, items are re-ordered by their frequencies (ties broken alphabetically).
    >
    > 1. Conditional itemset {d, b}, support = 6: root → a:3 → f:3 and root → g:3.
    >     - {g, d, b}, support = 3: empty tree.
    >     - {f, d, b}, support = 3: root → a:3 (single path, gives {a, f, d, b}, support = 3).
    >     - {a, d, b}, support = 3: empty tree.
    > 2. Conditional itemset {a, b}, support = 6: root → f:6 → g:3 (single path, gives {f, a, b}:6, {g, a, b}:3, {f, g, a, b}:3).
    > 3. Conditional itemset {f, b}, support = 8: root → g:4 (single path, gives {g, f, b}:4).
    > 4. Conditional itemset {g, b}, support = 9: empty tree.

!!! warning "易错点"
    - **条件树要按条件频率重新排序。** {a, b} 的树是 f:6 → g:3，不是照搬 {b} 树的 g 在上。{d, b} 的树中 a、f、g 都是 3，按字母序排成 a, f, g。如果照搬 {b} 树的顺序 g, f, a，会画成 root → g:3、root → f:3 → a:3，那样 {f, d, b} 的树变成空树，{a, d, b} 的树变成 root → f:3。得到的项集一样，但树的形状和课程约定不符。
    - **β 的支持度是所有 x 结点计数之和**（沿 node-link），比如 {f, b} = 4 + 4 = 8，不是某一个结点的 4。
    - **空树也要写出来**：{g, b}:9、{g, d, b}:3、{a, d, b}:3 的条件树为空，但它们本身是频繁项集，必须连同支持度一起列出。
    - **单一路径直接枚举**（[L03 Slide 50](../lectures/L03-fp-tree.md#s50)），支持度取所选结点计数的最小值：{f, g, a, b} 取 min(6, 3) = 3。

### (b) 能否反推出原始 FP-tree？ { #q1b }

!!! question "题目（原文）· (b)"
    (b) Suppose that we know the following additional information.

    - The total number of transactions containing item a is 13.
    - The total number of transactions containing item c is 2.
    - The total number of transactions containing item d is 14.
    - The total number of transactions containing item e is 1.
    - The total number of transactions containing item f is 28.
    - The total number of transactions containing item g is 19.
    - Among all transactions containing item f but not containing item b, we know that **only** one of the following cases occurs:
        - f
        - f, g
        - In other words, we say that "among all transactions containing item f but not containing item b, item f occurs itself only or co-occurs with item g only."
    - Among all transactions containing item g but not containing item b, item g occurs itself only or co-occurs with item f.
    - Among all transactions containing item a but not containing item b, item a occurs itself only or co-occurs with item d.
    - Among all transactions containing item d but not containing item b, item d occurs itself only or co-occurs with item a.
    - The total number of transactions containing both item g and item f is 9.
    - The total number of transactions containing both item a and item d is 7.

    Is it possible that we could construct the original FP-tree (i.e., the first FP-tree generated from the set S)? If yes, please draw this original FP-tree. If not, please give the reasons why we could not construct the original FP-tree, and state all possible information sources needed in order to construct this FP-tree.

??? success "分步解析与答案"
    **结论先说：可以，而且原始 FP-tree 是唯一确定的。** 思路是把所有事务分成"含 b"和"不含 b"两部分：含 b 的部分由 {b} 条件树完全确定；不含 b 的部分由附加信息完全确定。

    **Step 1 · 全局频繁项与排序**（[L03 Slides 9–12](../lectures/L03-fp-tree.md#s9)）。

    | 项 | a | b | c | d | e | f | g |
    |---|---|---|---|---|---|---|---|
    | 支持度 | 13 | 13 | 2 | 14 | 1 | 28 | 19 |
    | ≥ 3？ | 是 | 是 | **否** | 是 | **否** | 是 | 是 |

    c（2）和 e（1）不频繁，不会出现在 FP-tree 里，所以根本不需要知道它们出现在哪些事务中。频繁项按支持度降序：**f 28, g 19, d 14, a 13, b 13**。a 和 b 同为 13，按字母序 a 在 b 前（[L03 Slide 5](../lectures/L03-fp-tree.md#s5)）。所以全局顺序是 **f → g → d → a → b**，b 排在最后。

    **Step 2 · 含 b 的事务：由 {b} 条件树完全确定。**

    为什么能完全确定？b 在全局顺序中排**最后**，所以原始树里每个 b 结点的前缀路径，恰好就是该事务中**除 b 外的全部频繁项**。{b} 条件树只是把这些前缀路径重新排序后合并，没有丢失任何项：f、g、d、a 都出现在 {b} 树里，没有一个因为 < 3 被删掉。另外 root 孩子计数之和 9 + 4 = 13 = sup({b})，说明不存在"只含 b 这一个频繁项"的事务。

    把 (a) 的 Step 0 表中每类路径换回全局顺序 f, g, d, a, b：

    | {b} 树中的路径 | 条数 | 事务（全局顺序） |
    |---|---|---|
    | g | 2 | g, b |
    | g → f | 1 | f, g, b |
    | g → f → a | 3 | f, g, a, b |
    | g → d | 3 | g, d, b |
    | f | 1 | f, b |
    | f → a → d | 3 | f, d, a, b |

    在含 b 的事务中数一下各项：f = 1 + 3 + 1 + 3 = **8**，g = 2 + 1 + 3 + 3 = **9**，d = 3 + 3 = **6**，a = 3 + 3 = **6**；{f, g} 同时出现 = 1 + 3 = **4**；{a, d} 同时出现 = **3**。

    **Step 3 · 不含 b 的事务：由附加信息确定。**

    用"总数 − 含 b 的部分"：

    | 项 / 项对 | 总数 | 含 b 的 | 不含 b 的 |
    |---|---|---|---|
    | f | 28 | 8 | 20 |
    | g | 19 | 9 | 10 |
    | d | 14 | 6 | 8 |
    | a | 13 | 6 | 7 |
    | {f, g} | 9 | 4 | 5 |
    | {a, d} | 7 | 3 | 4 |

    附加信息说：不含 b 时，f 只能单独出现或只和 g 一起出现，g 只能单独出现或只和 f 一起出现；a 只能单独出现或只和 d 一起出现，d 只能单独出现或只和 a 一起出现。所以不含 b 的事务只可能是 {f}、{g}、{f, g}、{a}、{d}、{a, d} 这六种（加上只含 c / e 的事务，但它们不进树）。由此：

    - {f, g}：5 条
    - 只有 {f}：20 − 5 = 15 条
    - 只有 {g}：10 − 5 = 5 条
    - {a, d}（全局顺序写成 d, a）：4 条
    - 只有 {a}：7 − 4 = 3 条
    - 只有 {d}：8 − 4 = 4 条

    **Step 4 · 按全局顺序 f, g, d, a, b 插入所有事务**（[L03 Slides 14–19](../lectures/L03-fp-tree.md#s14)）。

    | 排好序的频繁项 | 条数 | | 排好序的频繁项 | 条数 |
    |---|---|---|---|---|
    | f, g, b | 1 | | f, g | 5 |
    | f, g, a, b | 3 | | f | 15 |
    | f, b | 1 | | g | 5 |
    | f, d, a, b | 3 | | d, a | 4 |
    | g, b | 2 | | a | 3 |
    | g, d, b | 3 | | d | 4 |

    从 root 出发逐条插入：所有以 f 开头的事务共享 f 结点（1 + 3 + 1 + 3 + 5 + 15 = 28），其中以 f, g 开头的共享 g 结点（1 + 3 + 5 = 9），依此类推。

    **最终答案：原始 FP-tree**

    ```text
    Item  Head of node-link          root
     f    → f:28                     ├── f:28
     g    → g:9 → g:10               │   ├── g:9
     d    → d:3 → d:3 → d:8          │   │   ├── b:1
     a    → a:3 → a:3 → a:4 → a:3    │   │   └── a:3
     b    → b:1 → b:3 → b:1 → b:3    │   │       └── b:3
            → b:2 → b:3              │   ├── b:1
                                     │   └── d:3
                                     │       └── a:3
                                     │           └── b:3
                                     ├── g:10
                                     │   ├── b:2
                                     │   └── d:3
                                     │       └── b:3
                                     ├── d:8
                                     │   └── a:4
                                     └── a:3
    ```

    node-link 的顺序（左边头表）按树中从上到下、从左到右列出：g 的两个结点是 f 下的 g:9 和 root 下的 g:10；d 的三个结点是 f→d:3、g→d:3、root→d:8；a 的四个结点是 f→g→a:3、f→d→a:3、d→a:4、root→a:3；b 的六个结点依次为 f→g→b:1、f→g→a→b:3、f→b:1、f→d→a→b:3、g→b:2、g→d→b:3。

    **自查。**

    1. 每项的结点计数之和：f = 28 ✓；g = 9 + 10 = 19 ✓；d = 3 + 3 + 8 = 14 ✓；a = 3 + 3 + 4 + 3 = 13 ✓；b = 1 + 3 + 1 + 3 + 2 + 3 = 13 ✓。
    2. {f, g} = f 下的 g:9 = 9 ✓；{a, d} = 树中所有在 d 之下的 a 结点 = 3 + 4 = 7 ✓。
    3. 从这棵树重新求 {b} 条件树：b 的前缀路径为 (f, g):1、(f, g, a):3、(f):1、(f, d, a):3、(g):2、(g, d):3。频率 g 9、f 8、a 6、d 6，排序 g, f, a, d。插入后正好得到题目给的树：g:9 下有 f:4 → a:3 与 d:3，root 下另有 f:4 → a:3 → d:3 ✓。

    **考场标准答法（English）**

    > Yes. Items c (2) and e (1) are infrequent (threshold 3), so they do not appear in the FP-tree. The order of frequent items is f (28), g (19), d (14), a (13), b (13), where a is placed before b by alphabetical order. Since b is the last item, the conditional pattern base of b contains all other frequent items of every transaction containing b, so the conditional FP-tree on {b} gives exactly the transactions containing b: {g,b}×2, {f,g,b}×1, {f,g,a,b}×3, {g,d,b}×3, {f,b}×1, {f,d,a,b}×3. Among them f occurs 8 times, g 9, d 6, a 6, {f,g} 4 and {a,d} 3. Hence, among transactions without b: {f,g} = 9 − 4 = 5, {f} = 28 − 8 − 5 = 15, {g} = 19 − 9 − 5 = 5, {a,d} = 7 − 3 = 4, {a} = 13 − 6 − 4 = 3, {d} = 14 − 6 − 4 = 4. Inserting all these transactions gives the original FP-tree shown above.

!!! warning "易错点"
    - **全局顺序和 {b} 条件树的顺序不同。** 全局是 f, g, d, a, b，{b} 树里是 g, f, a, d。还原时必须把每条条件路径换回全局顺序，例如 {b} 树的 g → f → a 对应原始树的 f → g → a → b。
    - **a、b 同为 13 时按字母序 a 在前**，b 才是最后一项。正因为 b 最后，{b} 条件树才包含 a；如果 b 排在 a 前面，b 的前缀里就不会有 a。这一点也能用来验证排序是否正确。
    - **"在此结束的条数" = 结点计数 − 孩子计数之和**，例如 g:9 有孩子 f:4、d:3，所以只有 {g, b} 的事务有 2 条。漏算这一步会少掉 {g, b}×2、{f, g, b}×1、{f, b}×1 这几类事务。
    - c、e 不频繁，不进树。题目故意给出它们的计数，是为了考你是否知道它们会在第一步被删掉。

## Q2 · CART 决策树 + 关联规则 (20 分) { #q2 }

<span class="src src-final">历年 Final 2020 Q2</span> <span class="ans ans-site">本站解答（无官方答案）</span>

类似题：[2026 HW2 Q3](../lectures/L08-classification.md#HW26-2-Q3)（CART，Income 列和标签列与本题完全相同，同样是"≤ 3 条记录停止"；官方解答的树形、各 Gain 值（0.3、0.32 → 0.0533）和本题一模一样，可以拿来对照），[Final 2019 Q9](final-2019.md#q9)（ID3 与 CART 的不纯度比较），[Final 2019 Q1](final-2019.md#q1)、[Final 2022 Q1](final-2022.md#q1)（支持度、置信度、频繁项集）。

!!! info "用到的知识点"
    - [L08 Slide 8 · 三种决策树算法：ID3、C4.5、CART](../lectures/L08-classification.md#s8)
    - [L08 Slide 14 · 选增益最大的属性分裂根节点](../lectures/L08-classification.md#s14)
    - [L08 Slides 15–17 · 对子节点递归地重复同样的计算](../lectures/L08-classification.md#s15)
    - [L08 Slide 18 · 最终的决策树与新样本的预测](../lectures/L08-classification.md#s18)
    - [L08 Slide 19 · 终止条件 (termination criteria)](../lectures/L08-classification.md#s19)
    - [L08 Slide 25 · CART 的不纯度：Gini $I(P)=1-\sum_j p_j^2$](../lectures/L08-classification.md#s25)
    - [L08 Slides 26–27 · CART 例子：Info(T)、Info(A, T)、Gain(A, T)](../lectures/L08-classification.md#s26)
    - [L02 Slide 9 · 支持度与大项集 / 频繁项集](../lectures/L02-association-rules.md#s9)
    - [L02 Slides 10–13 · 规则的支持度与置信度](../lectures/L02-association-rules.md#s10)
    - [L02 Slides 23–25 · Apriori 两条性质](../lectures/L02-association-rules.md#s23)
    - [L02 Slides 27–37 · Apriori 逐层生成：L1 → C2 → L2 → …（连接、剪枝、计数）](../lectures/L02-association-rules.md#s27)

!!! note "两个版本的关系"
    Version B 只是把 Version A 的属性改了名：Have_iPad ↔ Have_iPhone；Gender 的 male ↔ Income 的 high，female ↔ medium；Age 列和标签列完全一样。所以两版的 Gini 计算、树结构和预测结果一一对应。两版的关联规则小题（Version A 记为 (b)，Version B 记为 (d)）数据和问题完全相同，下面合并在 [(b) / (d)](#q2b) 中解答。

### Version A (a) · CART 决策树：会不会买 AirPods Max { #q2-va }

!!! question "题目（原文）· Version A (a)"
    **Q2 (20 Marks) (Version A)**

    (a) The following shows a history of customers with 3 attributes, namely "Have_iPhone", "Income" and "Age'. Attribute "Have_iPhone" indicates whether they have iPhone. We also indicate whether they will buy AirPods Max or not in the last column.

    | No. | Have_iPhone | Income | Age | Buy_AirPodsMax |
    |---|---|---|---|---|
    | 1 | yes | high | old | yes |
    | 2 | yes | high | young | yes |
    | 3 | no | medium | young | yes |
    | 4 | no | high | old | yes |
    | 5 | no | medium | young | no |
    | 6 | no | medium | young | no |
    | 7 | no | medium | old | no |
    | 8 | no | medium | old | no |

    We want to train a CART decision tree classifier to predict whether a new customer will buy AirPods Max or not. We define the value of attribute Buy_AirPodsMax to be the *label* of a record.

    (i) Please find a CART decision tree according to the above example. In the decision tree, whenever a node contains at most 3 records, we do not continue to process this node for splitting. Please show your steps.

    (ii) Consider a new young customer whose income is medium and he has iPhone. Please predict whether this new customer will buy AirPods Max or not.

??? success "分步解析与答案"
    !!! note "前置知识：Gini 不纯度 (Gini impurity)"
        一个结点里有若干条记录，设标签为 yes 的比例是 $p_1$，为 no 的比例是 $p_2$，则这个结点的 Gini 值为

        $$
        I=1-p_1^2-p_2^2
        $$

        全是同一类时 $I=0$（最"纯"），一半一半时 $I=1-0.25-0.25=0.5$（最"乱"）。CART 的做法和 ID3 完全一样，只是把熵换成 Gini（[L08 Slides 26–27](../lectures/L08-classification.md#s26) 沿用了 Info / Gain 这两个名字）：

        - Info(T)：当前结点 T 的 Gini 值；
        - Info(A, T)：按属性 A 分裂后，各分支 Gini 值按记录数比例的加权平均；
        - Gain(A, T) = Info(T) − Info(A, T)：分裂让不纯度下降了多少，**选 Gain 最大的属性**。

    **(i) Step 1 · 根结点：记录 {1, …, 8}，4 个 yes、4 个 no。**

    $$
    \text{Info}(T)=1-\left(\tfrac48\right)^2-\left(\tfrac48\right)^2=0.5
    $$

    逐个属性试分裂：

    | 属性 | 分支（记录号） | 各分支 yes / no | 各分支 Gini | Info(A, T) | Gain |
    |---|---|---|---|---|---|
    | Have_iPhone | yes {1, 2}；no {3, 4, 5, 6, 7, 8} | 2/0；2/4 | 0；$1-(\frac13)^2-(\frac23)^2=0.4444$ | $\frac28\cdot0+\frac68\cdot0.4444=0.3333$ | **0.1667** |
    | Income | high {1, 2, 4}；medium {3, 5, 6, 7, 8} | 3/0；1/4 | 0；$1-0.2^2-0.8^2=0.32$ | $\frac38\cdot0+\frac58\cdot0.32=0.2$ | **0.3** |
    | Age | old {1, 4, 7, 8}；young {2, 3, 5, 6} | 2/2；2/2 | 0.5；0.5 | $\frac48\cdot0.5+\frac48\cdot0.5=0.5$ | **0** |

    Income 的 Gain 最大（0.3），所以**根结点按 Income 分裂**。

    **Step 2 · 两个子结点。**

    - Income = high：{1, 2, 4}，只有 3 条记录（≤ 3）→ 按题目规定**不再分裂**。3 条全是 yes → 叶子，预测 **yes**（100% yes）。
    - Income = medium：{3, 5, 6, 7, 8}，5 条记录（> 3）→ 继续分裂。其中 1 个 yes（记录 3）、4 个 no。

    $$
    \text{Info}(T_{medium})=1-0.2^2-0.8^2=0.32
    $$

    | 属性 | 分支（记录号） | 各分支 yes / no | 各分支 Gini | Info(A, T) | Gain |
    |---|---|---|---|---|---|
    | Have_iPhone | 只有 no {3, 5, 6, 7, 8} | 1/4 | 0.32 | 0.32 | 0（只有一个取值，分不开） |
    | Income | 只有 medium（已用过） | 1/4 | 0.32 | 0.32 | 0 |
    | Age | young {3, 5, 6}；old {7, 8} | 1/2；0/2 | $1-(\frac13)^2-(\frac23)^2=0.4444$；0 | $\frac35\cdot0.4444+\frac25\cdot0=0.2667$ | **0.0533** |

    只有 Age 能让不纯度下降，**按 Age 分裂**。

    **Step 3 · 孙结点（都 ≤ 3 条，停止）。**

    - Age = young：{3, 5, 6}，3 条（1 yes、2 no）→ 停止分裂，多数为 no → 叶子预测 **no**（33.3% yes, 66.7% no）。
    - Age = old：{7, 8}，2 条，全是 no → 叶子预测 **no**。

    **最终决策树：**

    ```text
                         root  {1,...,8}   4 yes / 4 no
                       /                            \
            Income = high                      Income = medium
            {1, 2, 4}                          {3, 5, 6, 7, 8}   1 yes / 4 no
            100% yes, 0% no                   /                 \
            => yes                     Age = young            Age = old
                                       {3, 5, 6}              {7, 8}
                                       33.3% yes, 66.7% no    0% yes, 100% no
                                       => no                  => no
    ```

    **(ii) 预测。** 新顾客：Have_iPhone = yes，Income = medium，Age = young。沿树走：Income = medium → Age = young → 到达叶子 {3, 5, 6}（1 yes / 2 no）→ 预测 **no：不会买 AirPods Max**。

    注意树里没有用到 Have_iPhone，所以"有 iPhone"不影响预测。训练数据里也没有"有 iPhone 且 income = medium"的记录，但决策树照样能给出预测，这正是用树做预测的方式（[L08 Slide 18](../lectures/L08-classification.md#s18)）。

    **自查。** 根结点三个 Gain 的大小关系 0.3 > 0.1667 > 0 与直觉一致：Income = high 的 3 条全是 yes，分得最干净；Age 两边都是 2:2，完全没用。medium 结点里只有记录 3 是 yes，它在 young 分支，所以 young 分支不纯、old 分支纯。

    **考场标准答法（English）**

    > Root: Info(T) = 1 − 0.5² − 0.5² = 0.5.
    >
    > Have_iPhone: Info = 2/8 × 0 + 6/8 × 0.4444 = 0.3333, Gain = 0.1667.
    >
    > Income: Info = 3/8 × 0 + 5/8 × 0.32 = 0.2, Gain = 0.3.
    >
    > Age: Info = 4/8 × 0.5 + 4/8 × 0.5 = 0.5, Gain = 0.
    >
    > Choose Income. The node Income = high has 3 records (≤ 3), all "yes", so it is a leaf (yes). The node Income = medium has 5 records: Info = 0.32. Have_iPhone gives Gain 0 (only one value), and Age gives Info = 3/5 × 0.4444 + 2/5 × 0 = 0.2667, Gain = 0.0533. Choose Age. Age = young {3, 5, 6} (1 yes, 2 no) and Age = old {7, 8} (0 yes, 2 no) contain at most 3 records, so we stop. Leaves: young → no (majority), old → no.
    >
    > (ii) Income = medium and Age = young, so the prediction is **No** (he will not buy AirPods Max).

!!! warning "易错点"
    - CART 用 **Gini**，不要用 ID3 的熵（$-\sum p\log p$）。
    - 停止条件是"结点记录数 **≤ 3**"就不再分裂，所以 {1, 2, 4}（3 条）和 {3, 5, 6}（3 条）都直接成为叶子。叶子不纯时按**多数类**预测。
    - medium 结点里 Have_iPhone 只有一个取值 no，不能用来分裂（Gain = 0），不要硬画一个空分支出来。
    - 加权平均的权重是**该分支记录数 / 当前结点记录数**：在 medium 结点里分母是 5，不是 8。

### Version B (c) · CART 决策树：会不会买 AirPods Pro { #q2-vb }

!!! question "题目（原文）· Version B (c)"
    **Q2 (20 Marks) (Version B)**

    (c) The following shows a history of customers with 3 attributes, namely "Have_iPad", "Gender" and "Age'. Attribute "Have_iPad" indicates whether they have iPad. We also indicate whether they will buy AirPods Pro or not in the last column.

    | No. | Have_iPad | Gender | Age | Buy_AirPodsPro |
    |---|---|---|---|---|
    | 1 | yes | male | old | yes |
    | 2 | yes | male | young | yes |
    | 3 | no | female | young | yes |
    | 4 | no | male | old | yes |
    | 5 | no | female | young | no |
    | 6 | no | female | young | no |
    | 7 | no | female | old | no |
    | 8 | no | female | old | no |

    We want to train a CART decision tree classifier to predict whether a new customer will buy AirPods Pro or not. We define the value of attribute Buy_AirPodsPro to be the *label* of a record.

    (iii) Please find a CART decision tree according to the above example. In the decision tree, whenever a node contains at most 3 records, we do not continue to process this node for splitting. Please show your steps.

    (iv) Consider a new young female customer with iPad. Please predict whether this new customer will buy AirPods Pro or not.

??? success "分步解析与答案"
    逐行对比可以发现：把 Version A 的 Have_iPhone 换成 Have_iPad，Income 的 high 换成 male、medium 换成 female，就得到 Version B 的表（Age 和标签完全相同）。所以每一步的数字都和 [Version A](#q2-va) 一样，只是属性名不同。考试时仍要把步骤写全：

    **Step 1 · 根结点**：4 yes / 4 no，Info(T) = 0.5。

    | 属性 | 分支（记录号） | 各分支 yes / no | 各分支 Gini | Info(A, T) | Gain |
    |---|---|---|---|---|---|
    | Have_iPad | yes {1, 2}；no {3, …, 8} | 2/0；2/4 | 0；0.4444 | 0.3333 | 0.1667 |
    | Gender | male {1, 2, 4}；female {3, 5, 6, 7, 8} | 3/0；1/4 | 0；0.32 | 0.2 | **0.3** |
    | Age | old {1, 4, 7, 8}；young {2, 3, 5, 6} | 2/2；2/2 | 0.5；0.5 | 0.5 | 0 |

    → 根结点按 **Gender** 分裂。

    **Step 2 · 子结点**：Gender = male {1, 2, 4}，3 条，全是 yes → 叶子 **yes**。Gender = female {3, 5, 6, 7, 8}，5 条，1 yes / 4 no，Info = 0.32，继续分裂：

    | 属性 | 分支 | 各分支 yes / no | Info(A, T) | Gain |
    |---|---|---|---|---|
    | Have_iPad | 只有 no | 1/4 | 0.32 | 0 |
    | Age | young {3, 5, 6}；old {7, 8} | 1/2；0/2 | $\frac35\cdot0.4444+\frac25\cdot0=0.2667$ | **0.0533** |

    → 按 **Age** 分裂；young {3, 5, 6}（3 条，1 yes / 2 no）→ 叶子 **no**；old {7, 8}（2 条，全 no）→ 叶子 **no**。

    ```text
                         root  {1,...,8}   4 yes / 4 no
                       /                            \
            Gender = male                      Gender = female
            {1, 2, 4}                          {3, 5, 6, 7, 8}   1 yes / 4 no
            100% yes, 0% no                   /                 \
            => yes                     Age = young            Age = old
                                       {3, 5, 6}              {7, 8}
                                       33.3% yes, 66.7% no    0% yes, 100% no
                                       => no                  => no
    ```

    **(iv) 预测**：新顾客 young、female、有 iPad → Gender = female → Age = young → 叶子 {3, 5, 6} → **no：不会买 AirPods Pro**（树里没有用到 Have_iPad）。

    **考场标准答法（English）**

    > Root: Info(T) = 0.5. Gain(Have_iPad) = 0.5 − 0.3333 = 0.1667, Gain(Gender) = 0.5 − 0.2 = 0.3, Gain(Age) = 0.5 − 0.5 = 0. Split on Gender. Gender = male {1, 2, 4}: 3 records, all yes → leaf yes. Gender = female {3, 5, 6, 7, 8}: Info = 0.32; Gain(Have_iPad) = 0, Gain(Age) = 0.32 − 0.2667 = 0.0533 → split on Age. Age = young {3, 5, 6} → no (1 yes, 2 no); Age = old {7, 8} → no.
    >
    > (iv) Gender = female, Age = young → **No**.

### (b) / (d) · 支持度、置信度与频繁项集（两版相同） { #q2b }

!!! question "题目（原文）· Version A (b)（Version B 的 (d) 完全相同，小题编号为 (iv)(v)(vi)）"
    (b) Given a dataset with the following transactions in *binary* format, and the support threshold = 2.

    | P | Q | R | S | T |
    |---|---|---|---|---|
    | 0 | 1 | 0 | 1 | 0 |
    | 0 | 1 | 1 | 1 | 0 |
    | 1 | 0 | 0 | 0 | 0 |
    | 1 | 1 | 1 | 1 | 0 |
    | 1 | 0 | 1 | 1 | 0 |

    (i) What is the support of the rule "{R, S} → P"?

    (ii) What is the confidence of the rule "{R, S} → P"?

    (iii) What are the frequent itemsets? You do not need to give the frequency of each frequent itemset.

??? success "分步解析与答案"
    **Step 0 · 把二进制表读成事务。** 每一行是一笔交易，1 表示买了这个物品（[L02 Slide 8](../lectures/L02-association-rules.md#s8)）。按行编号 t1–t5：

    | 事务 | 物品 |
    |---|---|
    | t1 | Q, S |
    | t2 | Q, R, S |
    | t3 | P |
    | t4 | P, Q, R, S |
    | t5 | P, R, S |

    **(i) 支持度。** 规则 $X\rightarrow Y$ 的支持度 = 同时包含 $X\cup Y$ 的事务数（[L02 Slide 10](../lectures/L02-association-rules.md#s10)：{B, C} → E 的 support = 2，就是含 B、C、E 的事务数）。含 {P, R, S} 的事务是 t4、t5，所以

    $$
    \text{support}(\{R,S\}\rightarrow P)=\text{sup}(\{P,R,S\})=2\quad\left(=\tfrac25=40\%\right)
    $$

    **(ii) 置信度。** 含 {R, S} 的事务是 t2、t4、t5，共 3 笔：

    $$
    \text{conf}(\{R,S\}\rightarrow P)=\frac{\text{sup}(\{P,R,S\})}{\text{sup}(\{R,S\})}=\frac23\approx 66.7\%
    $$

    **(iii) 用 Apriori 求所有频繁项集（支持度 ≥ 2）**（[L02 Slides 27–37](../lectures/L02-association-rules.md#s27)）。

    - **L1**：P 3（t3, t4, t5），Q 3（t1, t2, t4），R 3（t2, t4, t5），S 4（t1, t2, t4, t5），T 0 → L1 = {P}, {Q}, {R}, {S}（T 一次都没出现）。
    - **C2 → L2**：

        | 候选 | PQ | PR | PS | QR | QS | RS |
        |---|---|---|---|---|---|---|
        | 支持度 | 1（t4） | 2（t4, t5） | 2（t4, t5） | 2（t2, t4） | 3（t1, t2, t4） | 3（t2, t4, t5） |
        | 频繁？ | 否 | 是 | 是 | 是 | 是 | 是 |

        L2 = {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}。

    - **C3**：连接步（前 1 项相同）：{P, R} + {P, S} → {P, R, S}；{Q, R} + {Q, S} → {Q, R, S}。剪枝步：{P, R, S} 的 2-子集 PR、PS、RS 都在 L2 ✓；{Q, R, S} 的 QR、QS、RS 都在 L2 ✓。计数：{P, R, S} = 2（t4, t5），{Q, R, S} = 2（t2, t4）→ L3 = {P, R, S}, {Q, R, S}。
    - **C4**：{P, R, S} 和 {Q, R, S} 的前 2 项（P, R 与 Q, R）不同，连接不出候选；而且 {P, Q, R, S} 含不频繁的 {P, Q}，按 Apriori 性质 2 也不可能频繁。算法结束。

    **最终答案**

    - (i) support = 2（即 2/5 = 40%）
    - (ii) confidence = 2/3 ≈ 66.7%
    - (iii) 频繁项集共 11 个：{P}, {Q}, {R}, {S}, {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}, {P, R, S}, {Q, R, S}

    **考场标准答法（English）**

    > (i) The support of {R, S} → P is the number of transactions containing {P, R, S}, which is 2 (i.e., 2/5 = 40%).
    >
    > (ii) Confidence = sup({P, R, S}) / sup({R, S}) = 2/3 = 66.7%.
    >
    > (iii) Frequent itemsets: {P}, {Q}, {R}, {S}, {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}, {P, R, S}, {Q, R, S}.

!!! warning "易错点"
    - 规则的支持度看的是 $X\cup Y$（这里是 {P, R, S}），不是只看前件 {R, S}。
    - 置信度的分母是**前件** {R, S} 的支持度（3），不是后件 P 的支持度（3，恰好相等，容易蒙对也容易搞混）。
    - 阈值 2 是**计数**，"≥ 2"就算频繁，{P, R} 等支持度恰好为 2 的都要列。
    - 别忘了 T 列全是 0，T 不是频繁项。

## Q3 · 凝聚式层次聚类：median linkage (20 分) { #q3 }

<span class="src src-final">历年 Final 2020 Q3</span> <span class="ans ans-site">本站解答（无官方答案）</span>

!!! info "用到的知识点"
    - [L04 Slide 20 · 层次聚类的两大类：凝聚式 (agglomerative) 与分裂式](../lectures/L04-clustering.md#s20)
    - [L04 Slide 21 · 树状图 (Dendrogram)：横轴是距离，从右边的 0 向左增大](../lectures/L04-clustering.md#s21)
    - [L04 Slide 22 · 簇间距离的五种定义](../lectures/L04-clustering.md#s22)
    - [L04 Slides 24–30 · 单链接例子：每步合并最近的两个簇、更新距离矩阵、画树状图](../lectures/L04-clustering.md#s24)
    - [L04 Slide 43 · Centroid linkage（质心法）](../lectures/L04-clustering.md#s43)
    - [L04 Slide 45 · Median linkage（中点法）：合并后用两个原簇中心的中点作为新中心](../lectures/L04-clustering.md#s45)

!!! note "前置知识：欧氏距离与中点"
    平面上两点 $(x_1,y_1)$、$(x_2,y_2)$ 的欧氏距离 (Euclidean distance) 是

    $$
    d=\sqrt{(x_1-x_2)^2+(y_1-y_2)^2}
    $$

    两点的中点 (mid-point) 是 $\left(\frac{x_1+x_2}{2},\frac{y_1+y_2}{2}\right)$。题目没有指定距离度量，按课件惯例用欧氏距离，答卷上要写一句 "Euclidean distance is used"。

!!! info "直观理解：median linkage 到底怎么算"
    - 每个簇有一个"中心"：单个点的中心就是它自己。
    - 两个簇之间的距离 = 两个中心之间的距离。
    - 两个簇 A、B 合并后，新簇的中心 = **A 的中心和 B 的中心的中点**，而不是新簇里所有点的平均值（那是 centroid linkage）。课件 [Slide 45](../lectures/L04-clustering.md#s45) 解释了原因：质心法在大簇吞并小簇时，新中心几乎就是大簇的中心，小簇的特征被"淹没"；中点法让两个原簇各占一半权重。

### Version A { #q3-va }

!!! question "题目（原文）· Version A"
    **Q3 (20 Marks) (Version A)**

    Consider eight data points.

    $x_1$: (6, 7), $x_2$: (7, 5), $x_3$: (-5, 0), $x_4$: (0, 3), $x_5$: (15, 17), $x_6$: (13, 11), $x_7$: (-3, -1), $x_8$: (7, 6)

    Please use the agglomerative approach to find the dendrogram by using the median linkage as a distance measurement. Please write down the distances (in the x-axis) in the dendrogram. Please show each step of how you do the computation to know that the two (small) clusters are merged into one cluster in the agglomerative approach.

??? success "分步解析与答案"
    **思路。** 一开始 8 个点各自成簇。每一步：在当前所有簇的两两距离中找最小的一对 → 合并 → 新中心取两个原中心的中点 → 算新簇到其余各簇的距离（其余距离不变）。8 个点共合并 7 次，每次的最小距离就是树状图上该次合并的横坐标。

    **Step 1 · 初始距离矩阵**（欧氏距离，保留 4 位小数；括号里是距离的平方，便于核对）。

    | | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|---|---|
    | $x_2$ | 2.2361 (5) | | | | | | |
    | $x_3$ | 13.0384 (170) | 13.0000 (169) | | | | | |
    | $x_4$ | 7.2111 (52) | 7.2801 (53) | 5.8310 (34) | | | | |
    | $x_5$ | 13.4536 (181) | 14.4222 (208) | 26.2488 (689) | 20.5183 (421) | | | |
    | $x_6$ | 8.0623 (65) | 8.4853 (72) | 21.0950 (445) | 15.2643 (233) | 6.3246 (40) | | |
    | $x_7$ | 12.0416 (145) | 11.6619 (136) | 2.2361 (5) | 5.0000 (25) | 25.4558 (648) | 20.0000 (400) | |
    | $x_8$ | 1.4142 (2) | **1.0000 (1)** | 13.4164 (180) | 7.6158 (58) | 13.6015 (185) | 7.8102 (61) | 12.2066 (149) |

    最小值是 $d(x_2,x_8)=1.0000$（第二小是 $d(x_1,x_8)=1.4142$，没有并列）→ **第 1 次合并：$C_1=\{x_2,x_8\}$，距离 1.0000**。新中心 = $(7,5)$ 与 $(7,6)$ 的中点 = $(7,\ 5.5)$。

    **Step 2 · 新簇 $C_1$ 中心 (7, 5.5) 到其余各点的距离：**

    | | $x_1$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|---|
    | $C_1$ | **1.8028** (3.25) | 13.2004 (174.25) | 7.4330 (55.25) | 14.0089 (196.25) | 8.1394 (66.25) | 11.9269 (142.25) |

    例如 $d(x_1,C_1)=\sqrt{(6-7)^2+(7-5.5)^2}=\sqrt{1+2.25}=\sqrt{3.25}=1.8028$。其余点之间的距离不变，最小的是 $d(x_3,x_7)=2.2361$。当前全局最小 = 1.8028 → **第 2 次合并：$C_2=\{x_1,x_2,x_8\}$，距离 1.8028**。新中心 = $x_1(6,7)$ 与 $C_1(7,5.5)$ 的中点 = $(6.5,\ 6.25)$。

    **Step 3 · $C_2$ 中心 (6.5, 6.25) 到其余各点的距离：**

    | | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|
    | $C_2$ | 13.0886 (171.3125) | 7.2672 (52.8125) | 13.7045 (187.8125) | 8.0506 (64.8125) | 11.9504 (142.8125) |

    当前所有距离中最小的是原来就有的 $d(x_3,x_7)=2.2361$（第二小 $d(x_4,x_7)=5.0000$）→ **第 3 次合并：$C_3=\{x_3,x_7\}$，距离 2.2361**。新中心 = $(-5,0)$ 与 $(-3,-1)$ 的中点 = $(-4,\ -0.5)$。

    **Step 4 · $C_3$ 中心 (−4, −0.5) 到其余各簇的距离：**

    | | $x_4$ | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|---|
    | $C_3$ | **5.3151** (28.25) | 25.8312 (667.25) | 20.5244 (421.25) | 12.4825 (155.8125) |

    当前全部距离：$x_4$–$x_5$ 20.5183，$x_4$–$x_6$ 15.2643，$x_4$–$C_2$ 7.2672，$x_4$–$C_3$ **5.3151**，$x_5$–$x_6$ 6.3246，$x_5$–$C_2$ 13.7045，$x_6$–$C_2$ 8.0506，以及上表其余三个。最小 = 5.3151 → **第 4 次合并：$C_4=\{x_3,x_4,x_7\}$，距离 5.3151**。新中心 = $x_4(0,3)$ 与 $C_3(-4,-0.5)$ 的中点 = $(-2,\ 1.25)$。

    **Step 5 · $C_4$ 中心 (−2, 1.25) 到其余各簇的距离：**

    | | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|
    | $C_4$ | 23.1746 (537.0625) | 17.8903 (320.0625) | 9.8615 (97.25) |

    当前全部距离：$x_5$–$x_6$ **6.3246**，$x_5$–$C_2$ 13.7045，$x_6$–$C_2$ 8.0506，加上上表三个。最小 = 6.3246 → **第 5 次合并：$C_5=\{x_5,x_6\}$，距离 6.3246**。新中心 = $(15,17)$ 与 $(13,11)$ 的中点 = $(14,\ 14)$。

    **Step 6 · 只剩三个簇 $C_2$、$C_4$、$C_5$：**

    | | $C_2$ (6.5, 6.25) | $C_4$ (−2, 1.25) |
    |---|---|---|
    | $C_4$ (−2, 1.25) | **9.8615** (97.25) | |
    | $C_5$ (14, 14) | 10.7848 (116.3125) | 20.4588 (418.5625) |

    最小 = 9.8615 → **第 6 次合并：$C_6=C_2\cup C_4=\{x_1,x_2,x_3,x_4,x_7,x_8\}$，距离 9.8615**。新中心 = $(6.5,6.25)$ 与 $(-2,1.25)$ 的中点 = $(2.25,\ 3.75)$。

    **Step 7 · 最后两个簇：**

    $$
    d(C_5,C_6)=\sqrt{(14-2.25)^2+(14-3.75)^2}=\sqrt{138.0625+105.0625}=\sqrt{243.125}=15.5925
    $$

    **第 7 次合并：全部 8 个点成为一个簇，距离 15.5925**。

    **最终答案：合并顺序与树状图**

    | 次序 | 合并的两个簇 | 合并距离 | 新簇中心 |
    |---|---|---|---|
    | 1 | $\{x_2\}$ + $\{x_8\}$ | 1.0000 | (7, 5.5) |
    | 2 | $\{x_1\}$ + $\{x_2,x_8\}$ | 1.8028 | (6.5, 6.25) |
    | 3 | $\{x_3\}$ + $\{x_7\}$ | 2.2361 | (−4, −0.5) |
    | 4 | $\{x_4\}$ + $\{x_3,x_7\}$ | 5.3151 | (−2, 1.25) |
    | 5 | $\{x_5\}$ + $\{x_6\}$ | 6.3246 | (14, 14) |
    | 6 | $\{x_1,x_2,x_8\}$ + $\{x_3,x_4,x_7\}$ | 9.8615 | (2.25, 3.75) |
    | 7 | $\{x_5,x_6\}$ + $\{x_1,x_2,x_3,x_4,x_7,x_8\}$ | 15.5925 | (8.125, 8.875) |

    按课件 [Slide 21](../lectures/L04-clustering.md#s21) 的画法（叶子在右，距离从右边的 0 向左增大），横轴按比例画；"┤" 旁的数字 k 表示第 k 次合并：

    ```text
                                                                  ┌─── x2
                                                               ┌──┤1
                               ┌───────────────────────────────┤2 └─── x8
                               │                               │
                               │                               └────── x1
        ┌──────────────────────┤6
        │                      │                             ┌──────── x3
        │                      │                 ┌───────────┤3
        │                      └─────────────────┤4          └──────── x7
    ────┤7                                       │
        │                                        └──────────────────── x4
        │
        │                                    ┌──────────────────────── x5
        └────────────────────────────────────┤5
                                             └──────────────────────── x6
      ────┴───────────────────┴───────────────────┴───────────────────┴  Distance
         15                  10                   5                   0
    ```

    合并距离：1 → 1.0000，2 → 1.8028，3 → 2.2361，4 → 5.3151，5 → 6.3246，6 → 9.8615，7 → 15.5925。

    **自查。** (1) 每一步的最小值都唯一，没有并列，所以合并顺序是确定的。(2) 合并距离 1.0000 < 1.8028 < 2.2361 < 5.3151 < 6.3246 < 9.8615 < 15.5925 单调递增，树状图不会出现"倒挂"。(3) 用程序按同样规则重算一遍，7 次合并与距离完全一致。

    **考场标准答法（English）**

    > We use the Euclidean distance. In median linkage, the distance between two clusters is the distance between their centres; after two clusters are merged, the mid-point of the two original cluster centres is used as the centre of the new cluster.
    >
    > Step 1: the smallest distance is d(x2, x8) = 1. Merge {x2, x8}, centre (7, 5.5).
    >
    > Step 2: d(x1, {x2, x8}) = √3.25 = 1.8028 is the smallest. Merge {x1, x2, x8}, centre (6.5, 6.25).
    >
    > Step 3: d(x3, x7) = √5 = 2.2361. Merge {x3, x7}, centre (−4, −0.5).
    >
    > Step 4: d(x4, {x3, x7}) = √28.25 = 5.3151. Merge {x3, x4, x7}, centre (−2, 1.25).
    >
    > Step 5: d(x5, x6) = √40 = 6.3246. Merge {x5, x6}, centre (14, 14).
    >
    > Step 6: d({x1, x2, x8}, {x3, x4, x7}) = √97.25 = 9.8615 (vs 10.7848 and 20.4588). Merge them, centre (2.25, 3.75).
    >
    > Step 7: d({x5, x6}, {x1, x2, x3, x4, x7, x8}) = √243.125 = 15.5925.
    >
    > The dendrogram has merge distances 1.0000, 1.8028, 2.2361, 5.3151, 6.3246, 9.8615 and 15.5925 (shown above).

!!! warning "易错点"
    - **中点 ≠ 质心。** 第 2 次合并后，$\{x_1,x_2,x_8\}$ 的质心（三点平均）是 $(\frac{20}{3},6)\approx(6.667,6)$，而 median linkage 的中心是 $x_1$ 与 $C_1$ 中心的中点 (6.5, 6.25)。用错中心，后面第 4、6、7 步的距离全都会错。
    - **新簇到别的簇的距离要用新中心重算**，不能沿用单链接（取最小）或全链接（取最大）。例如 $d(x_1,\{x_2,x_8\})=1.8028$，不是单链接的 $\min(2.2361,1.4142)=1.4142$。
    - 每一步要在**当前所有簇对**中找最小值，包括之前算过、没有变化的距离（如 Step 3 的 $d(x_3,x_7)$）。
    - 树状图横轴要标出 7 个合并距离；课件的画法是距离从右往左增大。

### Version B { #q3-vb }

!!! question "题目（原文）· Version B"
    **Q3 (20 Marks) (Version B)**

    Consider eight data points.

    $x_1$: (4, 5), $x_2$: (5, 3), $x_3$: (-7, -2), $x_4$: (-2, 1), $x_5$: (13, 15), $x_6$: (11, 9), $x_7$: (-5, -3), $x_8$: (5, 4)

    Please use the agglomerative approach to find the dendrogram by using the median linkage as a distance measurement. Please write down the distances (in the x-axis) in the dendrogram. Please show each step of how you do the computation to know that the two (small) clusters are merged into one cluster in the agglomerative approach.

??? success "分步解析与答案"
    **关键观察。** Version B 的每个点都等于 Version A 的对应点减去 (2, 2)：例如 $x_1$：(6, 7) − (2, 2) = (4, 5)，$x_3$：(−5, 0) − (2, 2) = (−7, −2)。整体平移不改变任何两点之间的距离，中点也跟着平移 (−2, −2)。所以**合并顺序、每次的合并距离、树状图都与 [Version A](#q3-va) 完全相同**，只有簇中心坐标都减 (2, 2)。

    考试时仍要写出每一步的计算。下面给出 Version B 坐标下的完整步骤：

    **Step 1**：初始距离矩阵的数值与 Version A 的表完全相同（例如 $d(x_2,x_8)=\sqrt{(5-5)^2+(3-4)^2}=1$，$d(x_1,x_8)=\sqrt{1+1}=1.4142$）。最小值 $d(x_2,x_8)=1.0000$ → 合并 $\{x_2,x_8\}$，中心 (5, 3.5)。

    **Step 2**：$C_1$ (5, 3.5) 到各点：$x_1$ (4, 5) 为 $\sqrt{1+2.25}=1.8028$，$x_3$ 13.2004，$x_4$ 7.4330，$x_5$ 14.0089，$x_6$ 8.1394，$x_7$ 11.9269。最小 1.8028 → 合并 $\{x_1,x_2,x_8\}$，中心 = (4, 5) 与 (5, 3.5) 的中点 = (4.5, 4.25)。

    **Step 3**：$C_2$ (4.5, 4.25) 到各点：$x_3$ 13.0886，$x_4$ 7.2672，$x_5$ 13.7045，$x_6$ 8.0506，$x_7$ 11.9504。全局最小是 $d(x_3,x_7)=\sqrt{(-7+5)^2+(-2+3)^2}=\sqrt5=2.2361$ → 合并 $\{x_3,x_7\}$，中心 (−6, −2.5)。

    **Step 4**：$C_3$ (−6, −2.5) 到各簇：$x_4$ (−2, 1) 为 $\sqrt{16+12.25}=5.3151$，$x_5$ 25.8312，$x_6$ 20.5244，$C_2$ 12.4825。最小 5.3151 → 合并 $\{x_3,x_4,x_7\}$，中心 = (−2, 1) 与 (−6, −2.5) 的中点 = (−4, −0.75)。

    **Step 5**：$C_4$ (−4, −0.75) 到各簇：$x_5$ 23.1746，$x_6$ 17.8903，$C_2$ 9.8615。全局最小是 $d(x_5,x_6)=\sqrt{4+36}=6.3246$ → 合并 $\{x_5,x_6\}$，中心 (12, 12)。

    **Step 6**：$d(C_2,C_4)=\sqrt{(4.5+4)^2+(4.25+0.75)^2}=\sqrt{72.25+25}=9.8615$，$d(C_2,C_5)=10.7848$，$d(C_4,C_5)=20.4588$。最小 9.8615 → 合并 $C_2\cup C_4$，中心 = (4.5, 4.25) 与 (−4, −0.75) 的中点 = (0.25, 1.75)。

    **Step 7**：$d=\sqrt{(12-0.25)^2+(12-1.75)^2}=\sqrt{243.125}=15.5925$ → 全部合并。

    | 次序 | 合并的两个簇 | 合并距离 | 新簇中心（Version B） |
    |---|---|---|---|
    | 1 | $\{x_2\}$ + $\{x_8\}$ | 1.0000 | (5, 3.5) |
    | 2 | $\{x_1\}$ + $\{x_2,x_8\}$ | 1.8028 | (4.5, 4.25) |
    | 3 | $\{x_3\}$ + $\{x_7\}$ | 2.2361 | (−6, −2.5) |
    | 4 | $\{x_4\}$ + $\{x_3,x_7\}$ | 5.3151 | (−4, −0.75) |
    | 5 | $\{x_5\}$ + $\{x_6\}$ | 6.3246 | (12, 12) |
    | 6 | $\{x_1,x_2,x_8\}$ + $\{x_3,x_4,x_7\}$ | 9.8615 | (0.25, 1.75) |
    | 7 | $\{x_5,x_6\}$ + 其余 6 点 | 15.5925 | (6.125, 6.875) |

    ```text
                                                                  ┌─── x2
                                                               ┌──┤1
                               ┌───────────────────────────────┤2 └─── x8
                               │                               │
                               │                               └────── x1
        ┌──────────────────────┤6
        │                      │                             ┌──────── x3
        │                      │                 ┌───────────┤3
        │                      └─────────────────┤4          └──────── x7
    ────┤7                                       │
        │                                        └──────────────────── x4
        │
        │                                    ┌──────────────────────── x5
        └────────────────────────────────────┤5
                                             └──────────────────────── x6
      ────┴───────────────────┴───────────────────┴───────────────────┴  Distance
         15                  10                   5                   0
    ```

    **考场标准答法（English）**

    > Using the Euclidean distance and median linkage (the centre of a merged cluster is the mid-point of the two original centres):
    >
    > 1. merge {x2, x8} at 1.0000, centre (5, 3.5);
    > 2. merge {x1, x2, x8} at 1.8028, centre (4.5, 4.25);
    > 3. merge {x3, x7} at 2.2361, centre (−6, −2.5);
    > 4. merge {x3, x4, x7} at 5.3151, centre (−4, −0.75);
    > 5. merge {x5, x6} at 6.3246, centre (12, 12);
    > 6. merge {x1, x2, x8} and {x3, x4, x7} at 9.8615, centre (0.25, 1.75);
    > 7. merge all points at 15.5925.

!!! tip "考点"
    两个版本只差一个平移，说明出题人关心的是方法而不是数据。考前至少要亲手把 median linkage 完整算一遍：每步"找最小 → 合并 → 求中点 → 重算新簇到其他簇的距离"。另外要能说出它和 centroid linkage 的区别（[L04 Slide 45](../lectures/L04-clustering.md#s45)）：*"After we have combined two groups, the mid-point of the original two cluster centres is used as the centre of the newly combined group, so that the characteristic properties of a small cluster are not lost when it is merged with a large one."*

## Q4 · 数据仓库：贪心算法选 4 个物化视图 (20 分) { #q4 }

<span class="src src-final">历年 Final 2020 Q4</span> <span class="ans ans-site">本站解答（无官方答案）</span>

类似题：[Final 2022 Q6](final-2022.md#q6)（Gain 函数的性质）、[Final 2019 Q8](final-2019.md#q8)（由物化视图回答查询）。

!!! info "用到的知识点"
    - [L12 Slide 9 · 视图格 (lattice) 与各视图的大小 / 代价](../lectures/L12-data-warehouse.md#s9)
    - [L12 Slides 10–12 · 物化不同视图时，每个查询的访问代价怎么变](../lectures/L12-data-warehouse.md#s10)
    - [L12 Slide 13 · Gain 的定义与选择性物化问题](../lectures/L12-data-warehouse.md#s13)
    - [L12 Slide 24 · 贪心算法：benefit B(v, S) = Gain(S ∪ {v}, S)](../lectures/L12-data-warehouse.md#s24)
    - [L12 Slide 25 · 贪心算法伪代码](../lectures/L12-data-warehouse.md#s25)
    - [L12 Slides 26–31 · 手算第 1 轮 benefit 表](../lectures/L12-data-warehouse.md#s26)
    - [L12 Slides 32–37 · 手算第 2 轮 benefit 表，选出最终视图](../lectures/L12-data-warehouse.md#s32)
    - [L12 Slides 40–42 · 不计 "none" 的 benefit（b 的 benefit = 41 × 100）](../lectures/L12-data-warehouse.md#s40)

!!! question "题目（原文）"
    **Q4 (20 Marks)**

    We are given the following lattice containing nodes where each node corresponds to a possible query. The number associated with each query corresponds to the cost of answering this query.

    *Figure (lattice; each edge joins a view to a view directly below it):*

    ```text
    Level 0:                      a 200
    Level 1:          b 100       c 150          d 120
    Level 2:   e 80      f 70        g 55     h 90     i 40
    Level 3:        j 10       k 15        l 20     m 5
    Level 4:                     none 1
    ```

    | Upper node | Directly connected lower nodes |
    |---|---|
    | a 200 | b, c, d |
    | b 100 | e, f, g |
    | c 150 | e, f, g |
    | d 120 | g, h, i |
    | e 80 | j, k |
    | f 70 | j, k |
    | g 55 | j, k, l |
    | h 90 | l, m |
    | i 40 | m |
    | j 10 | none |
    | k 15 | none |
    | l 20 | none |
    | m 5 | none |

    Assume that we do not consider "none 1". Suppose 4 views are to be materialized (other than the top view). Apply the greedy algorithm and find the resulting views. Please show all steps (e.g., a table showing the benefit of each view for each possible view selection).

??? success "分步解析与答案"
    !!! note "前置知识：视图格里的「代价」与 benefit"
        - 格中上层视图能回答它下面所有视图（直接或间接相连）的查询。例如 d 能回答 d、g、h、i，以及 g、h、i 下面的 j、k、l、m。
        - 某个查询 w 的**当前代价** cur(w) = 已物化视图中、能回答 w 的那个**最便宜**视图的代价。一开始只物化了顶层 a，所以所有查询的代价都是 200（[L12 Slide 11](../lectures/L12-data-warehouse.md#s11)）。
        - 物化视图 v 的 **benefit**（[L12 Slide 24](../lectures/L12-data-warehouse.md#s24)）：对 v 能回答的每个视图 w，如果 v 比 w 当前的代价更便宜，就节省 cur(w) − cost(v)，否则节省 0。全部加起来：

            $$
            B(v,S)=\sum_{w\ \text{answerable by}\ v}\max\bigl(0,\ \text{cur}(w)-\text{cost}(v)\bigr)
            $$

        - 贪心算法（[L12 Slide 25](../lectures/L12-data-warehouse.md#s25)）：S = {顶层视图}；重复 k 次，每次选 benefit 最大的视图加入 S，并更新各查询的当前代价。

    **Step 0 · 列出每个视图能回答的视图（包括自己，不含 none）。** 一定要沿着边一直往下走，把间接相连的也算上：

    | v | v 能回答的视图 | 个数 |
    |---|---|---|
    | b | b, e, f, g, j, k, l | 7 |
    | c | c, e, f, g, j, k, l | 7 |
    | d | d, g, h, i, j, k, l, m | 8 |
    | e | e, j, k | 3 |
    | f | f, j, k | 3 |
    | g | g, j, k, l | 4 |
    | h | h, l, m | 3 |
    | i | i, m | 2 |
    | j / k / l / m | 只有自己 | 1 |

    **Step 1 · 第 1 轮（S = {a}，所有当前代价都是 200）。** benefit = (200 − cost(v)) × 个数：b = 100 × 7 = 700，c = 50 × 7 = 350，d = 80 × 8 = 640，e = 120 × 3 = 360，f = 130 × 3 = 390，g = 145 × 4 = 580，h = 110 × 3 = 330，i = 160 × 2 = 320，j = 190，k = 185，l = 180，m = 195。

    最大是 **b（700）** → 选 b。更新后：b、e、f、g、j、k、l 的当前代价变为 100；a、c、d、h、i、m 仍为 200。

    **Step 2 · 第 2 轮（S = {a, b}）。**

    - c（150）：只有 c 自己从 200 降到 150，省 50；e、f、g、j、k、l 已是 100 < 150，省 0 → **50**。
    - d（120）：d、h、i、m 从 200 降到 120，各省 80；g、j、k、l 已是 100 < 120，省 0 → 80 × 4 = **320**。
    - e（80）：e、j、k 从 100 降到 80 → 20 × 3 = **60**；f（70）：30 × 3 = **90**；g（55）：g、j、k、l 从 100 降到 55 → 45 × 4 = **180**。
    - h（90）：h 200 → 90 省 110，l 100 → 90 省 10，m 200 → 90 省 110 → **230**。
    - i（40）：i、m 从 200 降到 40 → 160 × 2 = **320**。
    - j = 100 − 10 = **90**，k = **85**，l = **80**，m = 200 − 5 = **195**。

    最大值 320 由 **d 和 i 并列**。按字母序先选 **d**（下面会说明选 i 也得到同样的最终结果）。更新后：d、h、i、m 的当前代价变为 120（g、j、k、l 仍为 100，因为 100 < 120）。

    **Step 3 · 第 3 轮（S = {a, b, d}）。**

    - c：50；e：e、j、k 从 100 → 80 → 20 × 3 = 60；f：30 × 3 = 90。
    - g（55）：g、j、k、l 从 100 → 55 → 45 × 4 = **180**。
    - h（90）：h 120 → 90 省 30，l 100 → 90 省 10，m 120 → 90 省 30 → **70**。
    - i（40）：i、m 从 120 → 40 → 80 × 2 = **160**。
    - j = 90，k = 85，l = 80，m = 120 − 5 = 115。

    最大是 **g（180）** → 选 g。更新后：g、j、k、l 的当前代价变为 55。

    **Step 4 · 第 4 轮（S = {a, b, d, g}）。**

    - c：50；e：只有 e 100 → 80 省 20（j、k 已是 55 < 80）→ 20；f：只有 f 省 30 → 30。
    - h（90）：h 120 → 90 省 30，l 已是 55 省 0，m 120 → 90 省 30 → **60**。
    - i（40）：i、m 从 120 → 40 → 80 × 2 = **160**。
    - j = 55 − 10 = 45，k = 40，l = 35，m = 115。

    最大是 **i（160）** → 选 i。

    **Benefit 总表**（与课件 [Slides 26–37](../lectures/L12-data-warehouse.md#s26) 同样的格式；✔ 表示该轮选中，"—" 表示已被选中）

    | View | 1st Choice | 2nd Choice | 3rd Choice | 4th Choice |
    |---|---|---|---|---|
    | b | 100 × 7 = **700** ✔ | — | — | — |
    | c | 50 × 7 = 350 | 50 × 1 = 50 | 50 × 1 = 50 | 50 × 1 = 50 |
    | d | 80 × 8 = 640 | 80 × 4 = **320** ✔ | — | — |
    | e | 120 × 3 = 360 | 20 × 3 = 60 | 20 × 3 = 60 | 20 × 1 = 20 |
    | f | 130 × 3 = 390 | 30 × 3 = 90 | 30 × 3 = 90 | 30 × 1 = 30 |
    | g | 145 × 4 = 580 | 45 × 4 = 180 | 45 × 4 = **180** ✔ | — |
    | h | 110 × 3 = 330 | 110 × 2 + 10 × 1 = 230 | 30 × 2 + 10 × 1 = 70 | 30 × 2 = 60 |
    | i | 160 × 2 = 320 | 160 × 2 = 320（与 d 并列） | 80 × 2 = 160 | 80 × 2 = **160** ✔ |
    | j | 190 × 1 = 190 | 90 × 1 = 90 | 90 × 1 = 90 | 45 × 1 = 45 |
    | k | 185 × 1 = 185 | 85 × 1 = 85 | 85 × 1 = 85 | 40 × 1 = 40 |
    | l | 180 × 1 = 180 | 80 × 1 = 80 | 80 × 1 = 80 | 35 × 1 = 35 |
    | m | 195 × 1 = 195 | 195 × 1 = 195 | 115 × 1 = 115 | 115 × 1 = 115 |

    **关于第 2 轮的并列。** 如果第 2 轮选的是 i 而不是 d：第 3 轮 benefit 为 g = 180、d = 80 × 2 = 160（只有 d、h 从 200 降到 120，i、m 已是 40）、h = 110 + 10 = 120 等，选 g；第 4 轮 d = 160 最大，选 d。最终集合同样是 {b, d, g, i}。所以无论怎么打破并列，答案都一样。

    **最终答案**

    贪心算法选出的 4 个物化视图（不计顶层 a）：**b, d, g, i**（选择顺序 b → d → g → i）。

    总 benefit = 700 + 320 + 180 + 160 = **1360**。

    **自查（直接算总代价）。** 物化 {a, b, d, g, i} 后，各查询的代价：a 200，b 100，c 200（c 只能由 a 回答），d 120，e 100，f 100，g 55，h 120，i 40，j 55，k 55，l 55，m 40，合计 1240。只物化 a 时合计 13 × 200 = 2600。2600 − 1240 = 1360，与总 benefit 一致 ✓。

    **考场标准答法（English）**

    > Initially S = {a}, and every query costs 200. The benefit of v is B(v, S) = Σ max(0, current cost of w − cost of v) over all views w that can be answered by v (v and all its descendants, excluding "none").
    >
    > 1st choice: b = 100 × 7 = 700 (largest; others: c 350, d 640, e 360, f 390, g 580, h 330, i 320, j 190, k 185, l 180, m 195). Select b.
    >
    > 2nd choice: d = 80 × 4 = 320 and i = 160 × 2 = 320 tie (others: c 50, e 60, f 90, g 180, h 230, j 90, k 85, l 80, m 195). Select d (selecting i first leads to the same final result).
    >
    > 3rd choice: g = 45 × 4 = 180 (i 160, m 115, h 70, ...). Select g.
    >
    > 4th choice: i = 80 × 2 = 160 (m 115, h 60, c 50, ...). Select i.
    >
    > The resulting views are **b, d, g and i** (together with the top view a). The total benefit is 1360.

!!! warning "易错点"
    - **后代要算全**：d 能回答 g，所以也能回答 g 下面的 j、k、l。d 的第 1 轮 benefit 是 80 × 8，不是 80 × 4。
    - **"none" 不算**（题目明确说不考虑，和课件 [Slide 40](../lectures/L12-data-warehouse.md#s40) 的 41 × 100 一致）。
    - **每轮之后要更新当前代价**，而且只计正的节省量：第 2 轮 d（120）对 g（当前 100）没有节省，不能算成负数，也不能算成 200 − 120。
    - **并列要写出来**，并说明选哪一个（或说明两种选择结果相同）。只写一个答案、不提并列，容易被扣"步骤不完整"的分。

## Q5 · 树状图切分、DBSCAN、BIRCH 直径 (20 分) { #q5 }

<span class="src src-final">历年 Final 2020 Q5</span> <span class="ans ans-site">本站解答（无官方答案）</span>

同题 / 类似题：

- (a) 类似 [Final 2019 Q4](final-2019.md#q4)：同样的合并距离 2.0、3.0、4.0、5.0，反过来问"能否画出树状图"。
- (b) 同 [2026 课堂练习（25 Sept）DBSCAN](../lectures/L05-other-clustering.md#EX26-25Sept-1)：同一张图、同样 MinPts = 4，老师课上写出了每个点的 ε-邻域和类型（a 噪声、b/d 边界、c/e 核心），与下面 (b) 的 Step 2 表完全一致。
- (c) 同 [2026 课堂练习（25 Sept）BIRCH](../lectures/L05-other-clustering.md#EX26-25Sept-2)：老师推出 $D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}$，与下面 (c) 的结果一致。

!!! info "用到的知识点"
    - [L04 Slide 21 · 树状图 (Dendrogram)：与本题 (a) 是同一张图](../lectures/L04-clustering.md#s21)
    - [L05 Slide 9 · DBSCAN 的动机](../lectures/L05-other-clustering.md#s9)
    - [L05 Slide 10 · ε-邻域 $N_\varepsilon(p)$（包括点 p 自己）](../lectures/L05-other-clustering.md#s10)
    - [L05 Slide 11 · 核心点、边界点、噪声点](../lectures/L05-other-clustering.md#s11)
    - [L05 Slide 12 · DBSCAN 的四条成簇原则](../lectures/L05-other-clustering.md#s12)
    - [L05 Slide 16 · 簇的均值、半径 R、直径 D](../lectures/L05-other-clustering.md#s16)
    - [L05 Slide 19 · 聚类特征 CF = ⟨n, LS, SS⟩](../lectures/L05-other-clustering.md#s19)
    - [L05 Slides 20–21 · R 和 D 都能由 CF 推出（老师的白板推导）](../lectures/L05-other-clustering.md#s20)

### (a) 把树状图切成 2 个簇 { #q5a }

!!! question "题目（原文）· (a)"
    **Q5 (20 Marks)**

    (a) The following shows a dendrogram for clustering five data points, namely a, b, c, d and e.

    *Figure:* a box titled "Dendrogram". The leaves are listed top to bottom on the right as **c, d, e, b, a**. The x-axis is labelled "Distance", with ticks 5.0, 4.0, 3.0, 2.0, 1.0, 0 from left to right (distance grows to the left).

    ```text
                ┌────────────── c
            ┌───┤ (3.0)
            │   └────────────── d
       ┌────┤ (4.0)
       │    └────────────────── e
     ──┤ (~5.1)
       │          ┌──────────── b
       └──────────┤ (2.0)
                  └──────────── a
       5.0  4.0  3.0  2.0  1.0  0   (Distance)
    ```

    Suppose that we are interested in finding two clusters. For each cluster, please state all data points in this cluster.

??? success "分步解析与答案"
    这张图和课件 [L04 Slide 21](../lectures/L04-clustering.md#s21) 是同一张，只是把叶子 3, 4, 5, 2, 1 改名成 c, d, e, b, a：

    ![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

    **读图。** 从右（距离 0）往左看，依次发生的合并是：b 与 a 在 2.0 合并；c 与 d 在 3.0 合并；{c, d} 与 e 在 4.0 合并；最后 {c, d, e} 与 {a, b} 在约 5 处合并成一个簇。

    **切成 k 个簇 = 撤销最后 k − 1 次合并。** 要 2 个簇，就撤销最后 1 次合并（约 5.0 处那次）。等价地，在 4.0 与 5.0 之间（例如距离 4.5）竖着切一刀，这一刀恰好穿过两条横线。

    **最终答案**：Cluster 1 = **{c, d, e}**，Cluster 2 = **{a, b}**。

    **考场标准答法（English）**

    > To obtain two clusters, we cut the dendrogram between distance 4.0 and the last merge (about 5.0), i.e., we undo the last merge. The two clusters are {c, d, e} and {a, b}.

### (b) DBSCAN：MinPts = 4 时有几个簇 { #q5b }

!!! question "题目（原文）· (b)"
    (b) The following shows five data points, namely a, b, c, d and e. Let ε be a non-negative real number. For each data point, we draw a circle centered at this point with radius equal to ε. Consider algorithm DBSCAN. According to ε-neighborhoods, algorithm DBSCAN performs clustering.

    *Figure (same figure as L05 s10–s12):* five small points, each with a circle of radius ε around it. Point **a** is far to the left and its circle contains no other point. Points **b, c, d, e** form a diamond to the right (b on the left, c at the top, d on the right, e at the bottom) and their four circles overlap heavily: b's circle contains c and e but not d; d's circle contains c and e but not b; c's circle contains b, d and e; e's circle contains b, c and d. (Every pair among b, c, d, e is within ε except the pair (b, d).)

    Let MinPts be the threshold used in DBSCAN to determine whether a point is a core point. Suppose MinPts is set to 4.

    (i) According to the cluster definition of DBSCAN, how many clusters are there?

    (ii) For each cluster, please state all data points in this cluster.

??? success "分步解析与答案"
    题目的图就是课件 [L05 Slide 10](../lectures/L05-other-clustering.md#s10) 右上角的图：

    ![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

    **Step 1 · 写出每个点的 ε-邻域。** 定义里 $N_\varepsilon(p)$ **包括 p 自己**（[L05 Slide 10](../lectures/L05-other-clustering.md#s10)："the set of points q (including point p itself) such that the distance between p and q is within ε"）。q 落在"以 p 为圆心的圆"里，就有 $q\in N_\varepsilon(p)$。

    **Step 2 · 按 MinPts = 4 给每个点分类**（[L05 Slide 11](../lectures/L05-other-clustering.md#s11)）：

    | 点 p | $N_\varepsilon(p)$（含自己） | 大小 | ≥ 4？ | 类型 |
    |---|---|---|---|---|
    | a | {a} | 1 | 否 | 噪声点 (noise)：不是核心点，邻域里也没有核心点 |
    | b | {b, c, e} | 3 | 否 | 边界点 (border)：不是核心点，但邻域含核心点 c、e |
    | c | {b, c, d, e} | 4 | 是 | **核心点 (core)** |
    | d | {c, d, e} | 3 | 否 | 边界点：邻域含核心点 c、e |
    | e | {b, c, d, e} | 4 | 是 | **核心点** |

    **Step 3 · 按四条原则成簇**（[L05 Slide 12](../lectures/L05-other-clustering.md#s12)）：

    - 原则 2：c、e 都是核心点，且 $e\in N_\varepsilon(c)$ → c 和 e 在同一个簇。
    - 原则 1：每个簇至少要有一个核心点。这里只有 c、e 两个核心点，且它们在同一簇，所以只有 1 个簇。
    - 原则 3：边界点 b、d 的邻域里含核心点 c、e，它们都在这个簇里，所以 b、d 也归入这个簇，不存在"任意分配"的歧义。
    - 原则 4：噪声点 a 不属于任何簇。

    **最终答案**：(i) **1 个簇**。(ii) 该簇为 **{b, c, d, e}**；a 是噪声点，不属于任何簇。

    **考场标准答法（English）**

    > N(a) = {a}, N(b) = {b, c, e}, N(c) = {b, c, d, e}, N(d) = {c, d, e}, N(e) = {b, c, d, e} (each ε-neighborhood includes the point itself). With MinPts = 4, c and e are core points; b and d are border points (not core, but their neighborhoods contain core points c and e); a is a noise point.
    >
    > Since c and e are core points with e ∈ N(c), they are in the same cluster, and the border points b and d join this cluster.
    >
    > (i) There is 1 cluster. (ii) The cluster is {b, c, d, e}; a does not belong to any cluster (noise).

!!! warning "易错点"
    - **邻域要把自己算进去。** 如果不算自己，c、e 的邻域大小只有 3，就没有任何核心点，会错误地得出"0 个簇"。
    - 边界点不需要自己满足 MinPts，只要邻域里有核心点。b 的圆里没有 d，但这不影响 b 成为边界点。
    - 噪声点 a 不属于任何簇，不要把它写成"单独一个簇"。

### (c) BIRCH：用 n、LS、SS 表示直径 D { #q5c }

!!! question "题目（原文）· (c)"
    (c) Consider algorithm BIRCH. Each cluster is associated with a feature vector in form of <n, LS, SS> where n is the total number of points in the cluster, LS is the linear sum of the n points and SS is the square sum of the n points. Consider a cluster containing n points, namely $x_1, x_2, \ldots, x_n$. The mean $\mu$ of the cluster is defined to be $\frac{1}{n}\sum_{i=1}^{n} x_i$. The diameter D of the cluster is defined to be

    $$
    \sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}
    $$

    It is found that D can be derived from n, LS and SS in the following format.

    $$
    D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}
    $$

    where P, Q, R and S are either constants or expressions in terms of n only.

    What are the contents of P, Q, R and S?

??? success "分步解析与答案"
    这正是老师在白板上推过的式子（[L05 Slide 21](../lectures/L05-other-clustering.md#s21) 右栏）。用到四个事实：

    - ① $SS=\sum_{i=1}^{n}x_i^2$
    - ② $LS=\sum_{i=1}^{n}x_i$
    - ③ 与求和下标无关的常数 c：$\sum_{j=1}^{n}c=nc$
    - ④ 求和时可以把与下标无关的因子提出来：$\sum_j x_ix_j=x_i\sum_j x_j$

    **推导**（先算根号里的部分 $D^2$）：

    $$
    \begin{aligned}
    \sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2
    &=\sum_{i=1}^{n}\sum_{j=1}^{n}\left(x_i^2-2x_ix_j+x_j^2\right)\\
    &=\sum_{i=1}^{n}\left[n\,x_i^2-2x_i\sum_{j=1}^{n}x_j+\sum_{j=1}^{n}x_j^2\right]\\
    &=\sum_{i=1}^{n}\left[n\,x_i^2-2x_i\cdot LS+SS\right]\\
    &=n\cdot SS-2\cdot LS\cdot LS+n\cdot SS\\
    &=2n\cdot SS-2\cdot LS^2
    \end{aligned}
    $$

    第 2 行：对 j 求和时 $x_i^2$ 是常数，用 ③ 得 $n\,x_i^2$，并用 ④ 提出 $x_i$；第 3 行：用 ② 和 ①；第 4 行：再对 i 求和，$\sum_i n\,x_i^2=n\cdot SS$，$\sum_i x_i\cdot LS=LS\cdot LS$，$\sum_i SS=n\cdot SS$。

    于是

    $$
    D^2=\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}=\frac{2}{n-1}\cdot SS+0\cdot SS^2+0\cdot LS-\frac{2}{n(n-1)}\cdot LS^2
    $$

    和题目给的模板 $P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2$ 逐项对照：

    **最终答案**

    $$
    P=\frac{2}{n-1},\qquad Q=0,\qquad R=0,\qquad S=-\frac{2}{n(n-1)}
    $$

    **自查（代一个小例子）。** 簇 {2, 4, 6}：n = 3，LS = 12，SS = 4 + 16 + 36 = 56。

    - 按定义：有序点对的差的平方 $(2-4)^2,(2-6)^2,(4-6)^2$ 各出现两次，和 = 2 × (4 + 16 + 4) = 48，$D^2=\frac{48}{3\times2}=8$。
    - 按公式：$P\cdot SS+S\cdot LS^2=\frac22\times56-\frac{2}{6}\times144=56-48=8$ ✓。

    **考场标准答法（English）**

    > $\sum_i\sum_j(x_i-x_j)^2=\sum_i\sum_j(x_i^2-2x_ix_j+x_j^2)=n\cdot SS-2\cdot LS^2+n\cdot SS=2n\cdot SS-2\cdot LS^2$.
    >
    > Hence $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$.
    >
    > Therefore $P=\frac{2}{n-1}$, $Q=0$, $R=0$, $S=-\frac{2}{n(n-1)}$.

!!! warning "易错点"
    - $SS=\sum x_i^2$（先平方再求和）和 $LS^2=(\sum x_i)^2$（先求和再平方）是两回事，推导时不能混用。
    - Q 和 R 要明确写成 0，不能空着不写。题目故意在模板里放了 $SS^2$ 和 $LS$ 两个"干扰项"。
    - S 是**负数**，别丢掉负号。
    - 多维数据时，按老师的做法对每一维分别计算再相加（$LS^2$ 理解为 $LS\cdot LS$），系数 P、Q、R、S 不变。

## Q6 · 标签变换、SVM 二次规划、tanh 单神经元训练、NN vs RNN (20 分) { #q6 }

<span class="src src-final">历年 Final 2020 Q6</span> <span class="ans ans-site">本站解答（无官方答案）</span>

同题 / 类似题：

- (d) 与 [Final 2022 Q3(a)](final-2022.md#q3a) 同题，问的都是传统神经网络为什么需要 RNN。2022 有官方答案，按「保留最新版本」的规则，(d) 的完整解析放在 2022 卷，本页只保留题目。
- (a)(b) 与 Final 2022 Q3(b) 类似：2022 的 8 个点恰好是本题的点各减 (3, 3)，官方给出了同样格式的 QP。2026 年的同类题是 [2026 HW2 Q5(b)](../lectures/L09-svm.md#HW26-2-Q5b)（标签映射成 1 / −1 后写 QP，官方格式与下面 (b) 相同）。
- (c) 与 [Final 2019 Q3](final-2019.md#q3) 的 (a) 类似，那题用 sigmoid 训练单个神经元。

!!! info "用到的知识点"
    - [L09 Slide 12 · 用标签 y = +1 / −1 写出两类点满足的不等式](../lectures/L09-svm.md#s12)
    - [L09 Slide 13 · 合并成一个约束 $y(w_1x_1+w_2x_2+b)\ge 1$](../lectures/L09-svm.md#s13)
    - [L09 Slide 14 · 间隔 (margin) 公式 $\frac{2}{\sqrt{w_1^2+w_2^2}}$](../lectures/L09-svm.md#s14)
    - [L09 Slides 15–17 · 最大化间隔 ⇔ 最小化 $w_1^2+w_2^2$：二次规划 (quadratic programming)](../lectures/L09-svm.md#s15)
    - [L10 Slide 9 · Front：$net=w_1x_1+w_2x_2+b$](../lectures/L10-neural-network.md#s9)
    - [L10 Slide 16 · tanh 函数 $y=\frac{e^{2net}-1}{e^{2net}+1}$](../lectures/L10-neural-network.md#s16)
    - [L10 Slide 18 · 学习规则 $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$](../lectures/L10-neural-network.md#s18)
    - [L10 Slides 20–25 · 单个神经元逐条训练的完整例子](../lectures/L10-neural-network.md#s20)
    - [L11 Slide 8 · NN 的隐含假设：记录相互独立](../lectures/L11-rnn.md#s8)
    - [L11 Slide 9 · 记录之间有依赖：引出 RNN](../lectures/L11-rnn.md#s9)
    - [L11 Slide 18 · RNN 自身的局限（对比用）](../lectures/L11-rnn.md#s18)

!!! question "题目（原文）· 题干"
    **Q6 (20 Marks)**

    The following shows a table where the input attributes are $x_1$ and $x_2$ and y is the target attribute. There are two possible values in the target attribute y, namely "Yes" and "No". Attribute ID corresponds to the ID of each tuple.

    | ID | $x_1$ | $x_2$ | y |
    |---|---|---|---|
    | a | 13 | 13 | Yes |
    | b | 19 | 9 | Yes |
    | c | 21 | 15 | Yes |
    | d | 15 | 19 | Yes |
    | e | 7 | 9 | No |
    | f | 5 | 7 | No |
    | g | 9 | 9 | No |
    | h | 7 | 5 | No |

### (a) 把标签变成 +1 / −1 { #q6a }

!!! question "题目（原文）· (a)"
    (a) Consider a classification task by a neural network model or SVM. In order to perform the classification task by a neural network model or SVM, we need to transform the above table T to another table T' such that the target attribute y in the transformed table contains numeric values (i.e., 1 for "Yes" and -1 for "No") instead of categorical values. What is this transformed table T'?

??? success "分步解析与答案"
    神经网络和 SVM 只能处理数字，所以要把类别标签换成数。SVM 的约束 $y(w_1x_1+w_2x_2+b)\ge1$ 要求两类分别是 +1 和 −1（[L09 Slide 12](../lectures/L09-svm.md#s12)），题目也指定了 Yes → 1，No → −1。输入属性不变：

    **最终答案：表 T'**

    | ID | $x_1$ | $x_2$ | y |
    |---|---|---|---|
    | a | 13 | 13 | 1 |
    | b | 19 | 9 | 1 |
    | c | 21 | 15 | 1 |
    | d | 15 | 19 | 1 |
    | e | 7 | 9 | −1 |
    | f | 5 | 7 | −1 |
    | g | 9 | 9 | −1 |
    | h | 7 | 5 | −1 |

    **考场标准答法（English）**：写出上表即可，可加一句 *"Yes is mapped to 1 and No is mapped to −1; the input attributes are unchanged."*

### (b) 把 SVM 写成二次规划 { #q6b }

!!! question "题目（原文）· (b)"
    (b) Consider a classification task by SVM. Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints in this quadratic programming.

??? success "分步解析与答案"
    **思路**（[L09 Slides 14–17](../lectures/L09-svm.md#s14)）：

    1. SVM 想最大化间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$。
    2. 最大化它等价于最小化 $w_1^2+w_2^2$（分母越小间隔越大；去掉根号和常数不改变最优解），这样目标函数变成二次函数。
    3. 每个训练点都要被正确分到间隔边界之外：$y(w_1x_1+w_2x_2+b)\ge1$。8 个点就有 **8 个线性约束**。

    目标是二次函数、约束是线性不等式，这正是二次规划 (quadratic programming)（[L09 Slide 17](../lectures/L09-svm.md#s17)）。

    **逐个代入。** 正类 y = 1，约束是 $w_1x_1+w_2x_2+b\ge1$；负类 y = −1，两边乘 −1 后**连 b 一起变号**，写成 $-w_1x_1-w_2x_2-b\ge1$。

    **最终答案**

    $$
    \text{minimize}\quad w_1^2+w_2^2
    $$

    subject to

    $$
    \begin{aligned}
    13w_1+13w_2+b&\ge 1 &&\text{(a)}\\
    19w_1+9w_2+b&\ge 1 &&\text{(b)}\\
    21w_1+15w_2+b&\ge 1 &&\text{(c)}\\
    15w_1+19w_2+b&\ge 1 &&\text{(d)}\\
    -7w_1-9w_2-b&\ge 1 &&\text{(e)}\\
    -5w_1-7w_2-b&\ge 1 &&\text{(f)}\\
    -9w_1-9w_2-b&\ge 1 &&\text{(g)}\\
    -7w_1-5w_2-b&\ge 1 &&\text{(h)}
    \end{aligned}
    $$

    where $w_1$, $w_2$ and $b$ are real numbers.（目标函数也可以写成 [L09 Slide 16](../lectures/L09-svm.md#s16) 的形式 $\frac{\sqrt{w_1^2+w_2^2}}{2}$，最优解相同；[Final 2022 Q3](final-2022.md#q3) 的官方答案写的是 $w_1^2+w_2^2$。）

    !!! info "补充（本题没问）：这个 QP 的解"
        2022 卷的 8 个点就是本题的点各减 (3, 3)，官方答案为 $w_1=w_2=0.25$、$b=-4$。平移回来，本题的最优解是 $w_1=w_2=0.25$，$b=-4-0.25\times3-0.25\times3=-5.5$，即分隔线 $x_1+x_2=22$。验证：a (13, 13) 和 g (9, 9) 恰好满足等号（支持向量），其余点的 $y(w\cdot x+b)$ 分别为 b 1.5、c 3.5、d 3、e 1.5、f 2.5、h 2.5，都 ≥ 1。间隔 = $\frac{2}{\sqrt{0.25^2+0.25^2}}=5.6569$，正好等于 a 与 g 的距离 $\sqrt{32}$。

    **考场标准答法（English）**

    > Minimize $w_1^2+w_2^2$ subject to $y(w_1x_1+w_2x_2+b)\ge1$ for each tuple, i.e.,
    >
    > $13w_1+13w_2+b\ge1$, $19w_1+9w_2+b\ge1$, $21w_1+15w_2+b\ge1$, $15w_1+19w_2+b\ge1$,
    >
    > $-7w_1-9w_2-b\ge1$, $-5w_1-7w_2-b\ge1$, $-9w_1-9w_2-b\ge1$, $-7w_1-5w_2-b\ge1$,
    >
    > where $w_1$, $w_2$ and $b$ are real numbers. The objective function is quadratic and all constraints are linear, so this is a quadratic programming problem.

!!! warning "易错点"
    - 约束要**全部 8 个**都写出来，题目明确要求 "all constraints"。
    - 负类的约束 $-(7w_1+9w_2+b)\ge1$ 展开后 b 也要变号：$-7w_1-9w_2-b\ge1$。常见错误是只改 $w$ 的符号、留下 $+b$。
    - 右边是 1 不是 0（≥ 1 才保证点在间隔边界之外）。

### (c) tanh 单神经元：依次训练 6 个实例 { #q6c }

!!! question "题目（原文）· (c)"
    (c) Consider a classification task by a neural network model containing a single neuron.

    *Figure:* inputs $x_1$ (edge labelled $w_1$) and $x_2$ (edge labelled $w_2$) → a single node labelled "Neuron" → output y.

    Initially, we set the values of $w_1$, $w_2$ and b to be 0.1 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.5.

    Suppose we adopt the hyperbolic tangent function as an activation function.

    Please try to train the neural network with the following first six instances in the given sequence and the answer in Part (a).

    1. $(x_1, x_2)$ = (13, 13)
    2. $(x_1, x_2)$ = (19, 9)
    3. $(x_1, x_2)$ = (21, 15)
    4. $(x_1, x_2)$ = (15, 19)
    5. $(x_1, x_2)$ = (7, 9)
    6. $(x_1, x_2)$ = (5, 7)

    What are the values of $w_1$, $w_2$ and b after **each** of these six instances is processed? Please show each answer up to 4 decimal places.

??? success "分步解析与答案"
    **公式**（与课件 [L10 Slides 20–25](../lectures/L10-neural-network.md#s20) 的 sigmoid 例子流程完全相同，只把激活函数换成 tanh）：

    - Step 1（前向）：$net=w_1x_1+w_2x_2+b$，$y=\tanh(net)=\dfrac{e^{2net}-1}{e^{2net}+1}$（[L10 Slide 16](../lectures/L10-neural-network.md#s16)）
    - Step 2（更新）：$w_1\leftarrow w_1+\alpha(d-y)x_1$，$w_2\leftarrow w_2+\alpha(d-y)x_2$，$b\leftarrow b+\alpha(d-y)$（[L10 Slide 18](../lectures/L10-neural-network.md#s18)）

    期望输出 d 取自 (a) 的表 T'：6 个实例依次是元组 a–f，所以 d = 1, 1, 1, 1, −1, −1。每一步都用**上一步更新后**的权重。中间量保留 6 位小数，只在报告答案时四舍五入到 4 位。

    !!! note "前置知识：用计算器算 tanh"
        先算 $2\cdot net$，按 $e^x$ 得到 $E=e^{2net}$，再算 $\frac{E-1}{E+1}$（有的计算器有 tanh 键，可直接用）。net 很大时 E 非常大，y 非常接近 1；net 很负时 E 接近 0，y 非常接近 −1。这叫"饱和"，是正常现象（见 [L10 讲义](../lectures/L10-neural-network.md#s16)）。

    **实例 1**：(13, 13)，d = 1。

    - $net=0.1\times13+0.1\times13+0.1=2.7$；$E=e^{5.4}=221.4064$；$y=\frac{220.4064}{222.4064}=0.991007$
    - $d-y=0.008993$，$\alpha(d-y)=0.004496$
    - $w_1=0.1+0.004496\times13=0.158452$，$w_2=0.158452$，$b=0.1+0.004496=0.104496$
    - 报告：$w_1=0.1585$，$w_2=0.1585$，$b=0.1045$

    **实例 2**：(19, 9)，d = 1。

    - $net=0.158452\times19+0.158452\times9+0.104496=4.541140$；$E=e^{9.082279}\approx8798$；$y=0.999773$
    - $d-y=0.000227$，$\alpha(d-y)=0.000114$
    - $w_1=0.158452+0.000114\times19=0.160611$，$w_2=0.158452+0.000114\times9=0.159474$，$b=0.104610$
    - 报告：$w_1=0.1606$，$w_2=0.1595$，$b=0.1046$

    **实例 3**：(21, 15)，d = 1。

    - $net=0.160611\times21+0.159474\times15+0.104610=5.869554$；$y=0.999984$
    - $d-y=0.000016$，$\alpha(d-y)=0.000008$
    - $w_1=0.160611+0.000008\times21=0.160778$，$w_2=0.159474+0.000008\times15=0.159594$，$b=0.104618$
    - 报告：$w_1=0.1608$，$w_2=0.1596$，$b=0.1046$

    **实例 4**：(15, 19)，d = 1。

    - $net=0.160778\times15+0.159594\times19+0.104618=5.548580$；$y=0.999970$
    - $d-y=0.000030$，$\alpha(d-y)=0.000015$
    - $w_1=0.160778+0.000015\times15=0.161006$，$w_2=0.159594+0.000015\times19=0.159882$，$b=0.104633$
    - 报告：$w_1=0.1610$，$w_2=0.1599$，$b=0.1046$

    **实例 5**：(7, 9)，**d = −1**（元组 e 是 No）。

    - $net=0.161006\times7+0.159882\times9+0.104633=2.670611$；$E=e^{5.341222}=208.768$；$y=\frac{207.768}{209.768}=0.990466$
    - 神经元输出接近 +1，但期望是 −1，判反了：$d-y=-1-0.990466=-1.990466$，$\alpha(d-y)=-0.995233$
    - $w_1=0.161006-0.995233\times7=0.161006-6.966630=-6.805624$
    - $w_2=0.159882-0.995233\times9=0.159882-8.957095=-8.797213$
    - $b=0.104633-0.995233=-0.890600$
    - 报告：$w_1=-6.8056$，$w_2=-8.7972$，$b=-0.8906$

    **实例 6**：(5, 7)，d = −1。

    - $net=-6.805624\times5-8.797213\times7-0.890600=-34.028120-61.580491-0.890600\approx-96.4992$
    - $E=e^{-192.998}\approx0$，所以 $y=\frac{0-1}{0+1}=-1.000000$
    - $d-y=-1-(-1)=0$，权重和偏置都不变
    - 报告：$w_1=-6.8056$，$w_2=-8.7972$，$b=-0.8906$

    **最终答案**

    | 处理完第几个实例 | $(x_1,x_2)$ | d | y | $w_1$ | $w_2$ | b |
    |---|---|---|---|---|---|---|
    | 1 | (13, 13) | 1 | 0.9910 | 0.1585 | 0.1585 | 0.1045 |
    | 2 | (19, 9) | 1 | 0.9998 | 0.1606 | 0.1595 | 0.1046 |
    | 3 | (21, 15) | 1 | 1.0000 | 0.1608 | 0.1596 | 0.1046 |
    | 4 | (15, 19) | 1 | 1.0000 | 0.1610 | 0.1599 | 0.1046 |
    | 5 | (7, 9) | −1 | 0.9905 | −6.8056 | −8.7972 | −0.8906 |
    | 6 | (5, 7) | −1 | −1.0000 | −6.8056 | −8.7972 | −0.8906 |

    **自查。** (1) 用程序按同样公式全精度重算，结果一致。(2) 符号合理：前 4 个实例输出已接近 +1，更新量很小；第 5 个判反，权重被大幅拉向负方向；第 6 个已正确且饱和，不再更新。

    **考场标准答法（English）**

    > We use net = w1·x1 + w2·x2 + b, y = (e^{2net} − 1)/(e^{2net} + 1), w_i ← w_i + α(d − y)x_i, b ← b + α(d − y) with α = 0.5, and d from T′ (1, 1, 1, 1, −1, −1).
    >
    > Instance 1: net = 2.7, y = 0.9910 → w1 = 0.1585, w2 = 0.1585, b = 0.1045.
    >
    > Instance 2: net = 4.5411, y = 0.9998 → w1 = 0.1606, w2 = 0.1595, b = 0.1046.
    >
    > Instance 3: net = 5.8696, y = 1.0000 → w1 = 0.1608, w2 = 0.1596, b = 0.1046.
    >
    > Instance 4: net = 5.5486, y = 1.0000 → w1 = 0.1610, w2 = 0.1599, b = 0.1046.
    >
    > Instance 5: net = 2.6706, y = 0.9905, d − y = −1.9905 → w1 = −6.8056, w2 = −8.7972, b = −0.8906.
    >
    > Instance 6: net = −96.4992, y = −1.0000, d − y = 0 → w1 = −6.8056, w2 = −8.7972, b = −0.8906.

!!! warning "易错点"
    - **激活函数是 tanh，不是 sigmoid**，期望输出是 ±1（来自 (a)），不是 1/0。
    - **偏置的更新没有 $x$ 因子**：$b\leftarrow b+\alpha(d-y)$。
    - 每个实例都要用**上一步更新后**的 $w_1,w_2,b$，不能每次都从 0.1 开始。
    - 第 5 个实例的 d 是 −1，这一步更新量很大（约 −7 和 −9），属于正常现象，不是算错。
    - **关于四舍五入**：如果像 [Final 2019 Q3](final-2019.md#q3) 的官方解答那样，每一步都先把 y、权重四舍五入到 4 位再往下算，实例 2 的 y 会记成 0.9998，得到 $w_1=0.1604$，$w_2=0.1594$；实例 3、4 的 y 记成 1.0000，权重不再变化；实例 5 得到 $w_1\approx-6.8057$，$w_2\approx-8.7970$，$b\approx-0.8906$。这只是舍入造成的末位差异，方法相同。考试时写清楚每一步代入的数字，两种做法都合理。

### (d) 传统神经网络相对 RNN 的主要缺点 { #q6d }

!!! question "题目（原文）· (d)"
    (d) What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

!!! tip "同题，保留最新版本"
    本题与 [Final 2022 Q3(a)](final-2022.md#q3a) 相同，完整分步解析见该处。

## Q7 · 贝叶斯信念网络：反推缺失的条件概率 (20 分) { #q7 }

<span class="src src-final">历年 Final 2020 Q7</span> <span class="ans ans-site">本站解答（无官方答案）</span>

同题 / 类似题：(b) 与 [2026 HW2 Q4(b)](../lectures/L08-classification.md#HW26-2-Q4) 题干逐字相同，2026 有官方解答，按「保留最新版本」的规则，(b) 的完整解析放在该处，本页只保留题目。(a) 用的网络和 FH、S、LC 三张表也与 2026 HW2 Q4 相同：那题已知 PR 的表、正向求后验；本题反过来，由后验倒推 PR 表里的 x、y。

!!! info "用到的知识点"
    - [L08 Slide 31 · 条件概率 $P(A\mid B)=\frac{P(A\cap B)}{P(B)}$](../lectures/L08-classification.md#s31)
    - [L08 Slide 32 · 贝叶斯公式 (Bayes Rule)](../lectures/L08-classification.md#s32)
    - [L08 Slide 43 · 朴素贝叶斯有独立性假设，BBN 没有](../lectures/L08-classification.md#s43)
    - [L08 Slide 45 · 网络结构与条件概率表 (CPT)](../lectures/L08-classification.md#s45)
    - [L08 Slide 47 · 关键性质：给定父结点，结点与其非后代条件独立](../lectures/L08-classification.md#s47)
    - [L08 Slide 49 · 对未知变量求和（边缘化）](../lectures/L08-classification.md#s49)
    - [L08 Slides 50–51 · 已知证据时用贝叶斯公式求后验概率](../lectures/L08-classification.md#s50)

!!! note "前置知识：互补概率与贝叶斯公式"
    - 一个是/否变量：$P(PR=\text{No}\mid LC)=1-P(PR=\text{Yes}\mid LC)$。CPT 只给了 "PR = Yes" 这一列，"No" 要用 1 减。
    - 贝叶斯公式（[L08 Slide 32](../lectures/L08-classification.md#s32)）：$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$，分母 $P(B)$ 可以对 A 的所有取值求和得到：$P(B)=\sum_a P(B\mid A=a)P(A=a)$。
    - 本题网络 FH → LC ← S，LC → PR：PR 的父结点只有 LC，所以给定 LC 后，PR 与 FH、S 无关（[L08 Slide 47](../lectures/L08-classification.md#s47)），即 $P(PR\mid LC,FH,S)=P(PR\mid LC)$。

### Version A (a) · 由后验 0.765625 反推 x、y { #q7-va }

!!! question "题目（原文）· Version A"
    **Q7 (20 Marks) (Version A)**

    We have the following Bayesian Belief Network.

    *Figure:* nodes **FamilyHistory (FH)**, **Smoker (S)**, **LungCancer (LC)**, **PositiveXRay (PR)**. Arrows: FH → LC, S → LC, LC → PR. Conditional probability tables:

    ```text
      FamilyHistory (FH)      Smoker (S)
                 \              /
                  v            v
                 LungCancer (LC)
                        |
                        v
                PositiveXRay (PR)
    ```

    | | FH = Yes |
    |---|---|
    | | 0.3 |

    | | S = Yes |
    |---|---|
    | | 0.6 |

    | | LC = Yes |
    |---|---|
    | FH = Yes, S = Yes | 0.7 |
    | FH = Yes, S = No | 0.45 |
    | FH = No, S = Yes | 0.55 |
    | FH = No, S = No | 0.2 |

    | | PR = Yes |
    |---|---|
    | LC = Yes | x (grey) |
    | LC = No | y (grey) |

    However, the given network has some missing information marked in grey color. Specifically, we do not know the exact values of variable x and variable y. But, what we know is that y is equal to 2.5x.

    Besides, we know the following patient.

    (1) he has his family history

    (2) he is a smoker

    (3) his result of X-Ray is negative

    According to the concept of Bayesian Belief Network (without the missing information), we could compute the probability that he suffers from Lung Cancer is equal to 0.765625.

    (a) Is it possible to know the values of variable x and variable y? If yes, please write down the values of x and y, and give the derivations/explanations. Otherwise, please describe why it is not possible and give the minimal information so that we could derive the values of x and y.

??? success "分步解析与答案"
    **Step 1 · 把文字翻译成概率式。** 病人：FH = Yes，S = Yes，X 光阴性即 PR = No。题目给的是

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{Yes},PR=\text{No})=0.765625
    $$

    **Step 2 · 用贝叶斯公式展开**（与 [L08 Slide 51](../lectures/L08-classification.md#s51) 的写法相同，把 "FH = Yes, S = Yes" 当作背景条件）：

    $$
    \begin{aligned}
    &P(LC=\text{Y}\mid FH=\text{Y},S=\text{Y},PR=\text{N})\\
    &=\frac{P(PR=\text{N}\mid LC=\text{Y})\,P(LC=\text{Y}\mid FH=\text{Y},S=\text{Y})}{\sum_{v\in\{\text{Y},\text{N}\}}P(PR=\text{N}\mid LC=v)\,P(LC=v\mid FH=\text{Y},S=\text{Y})}\\
    &=\frac{(1-x)\times0.7}{(1-x)\times0.7+(1-y)\times0.3}
    \end{aligned}
    $$

    其中：

    - $P(PR=\text{N}\mid LC,FH,S)=P(PR=\text{N}\mid LC)$，因为 PR 的父结点只有 LC（条件独立）；
    - $P(PR=\text{N}\mid LC=\text{Y})=1-x$，$P(PR=\text{N}\mid LC=\text{N})=1-y$；
    - $P(LC=\text{Y}\mid FH=\text{Y},S=\text{Y})=0.7$（CPT 第一行），$P(LC=\text{N}\mid FH=\text{Y},S=\text{Y})=0.3$；
    - $P(FH=\text{Y})=0.3$ 和 $P(S=\text{Y})=0.6$ **用不到**：FH、S 都已观测，按定义写开时它们同时出现在分子和分母里，约掉了。

    **Step 3 · 代入 y = 2.5x 解方程。** 记 $A=0.7(1-x)$，$B=0.3(1-2.5x)=0.3-0.75x$，则 $\frac{A}{A+B}=0.765625$。

    小技巧：$0.765625=\frac{49}{64}$，于是 $1-0.765625=\frac{15}{64}$。由 $\frac{A}{A+B}=\frac{49}{64}$ 得 $15A=49B$：

    $$
    \begin{aligned}
    15\times0.7(1-x)&=49\times(0.3-0.75x)\\
    10.5-10.5x&=14.7-36.75x\\
    26.25x&=4.2\\
    x&=0.16,\qquad y=2.5x=0.4
    \end{aligned}
    $$

    **Step 4 · 验证。** $A=0.7\times0.84=0.588$，$B=0.3\times0.6=0.18$，$\frac{0.588}{0.588+0.18}=\frac{0.588}{0.768}=0.765625$ ✓。x = 0.16、y = 0.4 都在 [0, 1] 内，是合法概率 ✓。

    **最终答案**：**可以**确定。$x=P(PR=\text{Yes}\mid LC=\text{Yes})=0.16$，$y=P(PR=\text{Yes}\mid LC=\text{No})=0.4$。

    **考场标准答法（English）**

    > Yes. Since PR is conditionally independent of FH and S given LC,
    >
    > P(LC=Y | FH=Y, S=Y, PR=N) = P(PR=N | LC=Y)·P(LC=Y | FH=Y, S=Y) / [P(PR=N | LC=Y)·P(LC=Y | FH=Y, S=Y) + P(PR=N | LC=N)·P(LC=N | FH=Y, S=Y)]
    >
    > = 0.7(1 − x) / [0.7(1 − x) + 0.3(1 − y)] = 0.765625.
    >
    > Substituting y = 2.5x: 0.7(1 − x) / [0.7(1 − x) + 0.3(1 − 2.5x)] = 0.765625 ⇒ 10.5 − 10.5x = 14.7 − 36.75x ⇒ x = 0.16 and y = 0.4.
    >
    > Check: 0.588 / (0.588 + 0.18) = 0.765625.

### Version B (a) · 由后验 0.875 反推 x、y { #q7-vb }

!!! question "题目（原文）· Version B"
    **Q7 (20 Marks) (Version B)**

    We have the following Bayesian Belief Network.

    *Figure:* identical to Version A: nodes FamilyHistory (FH), Smoker (S), LungCancer (LC) and PositiveXRay (PR), with arrows FH → LC, S → LC, LC → PR, and the CPTs

    | | FH = Yes |
    |---|---|
    | | 0.3 |

    | | S = Yes |
    |---|---|
    | | 0.6 |

    | | LC = Yes |
    |---|---|
    | FH = Yes, S = Yes | 0.7 |
    | FH = Yes, S = No | 0.45 |
    | FH = No, S = Yes | 0.55 |
    | FH = No, S = No | 0.2 |

    | | PR = Yes |
    |---|---|
    | LC = Yes | x (grey) |
    | LC = No | y (grey) |

    However, the given network has some missing information marked in grey color. Specifically, we do not know the exact values of variable x and variable y. But, what we know is that y is equal to 2x.

    Besides, we know the following patient.

    (1) he has his family history

    (2) he is a smoker

    (3) his result of X-Ray is negative

    According to the concept of Bayesian Belief Network (without the missing information), we could compute the probability that he suffers from Lung Cancer is equal to 0.875.

    (a) Is it possible to know the values of variable x and variable y? If yes, please write down the values of x and y, and give the derivations/explanations. Otherwise, please describe why it is not possible and give the minimal information so that we could derive the values of x and y.

??? success "分步解析与答案"
    推导与 [Version A](#q7-va) 完全相同，只换了两个数字：

    $$
    P(LC=\text{Y}\mid FH=\text{Y},S=\text{Y},PR=\text{N})=\frac{0.7(1-x)}{0.7(1-x)+0.3(1-y)}=0.875
    $$

    代入 y = 2x。$0.875=\frac78$，$1-0.875=\frac18$，所以 $\frac{A}{A+B}=\frac78\Rightarrow A=7B$：

    $$
    \begin{aligned}
    0.7(1-x)&=7\times0.3(1-2x)\\
    0.7-0.7x&=2.1-4.2x\\
    3.5x&=1.4\\
    x&=0.4,\qquad y=2x=0.8
    \end{aligned}
    $$

    **验证**：$0.7\times0.6=0.42$，$0.3\times(1-0.8)=0.06$，$\frac{0.42}{0.42+0.06}=\frac{0.42}{0.48}=0.875$ ✓；0.4、0.8 都在 [0, 1] 内 ✓。

    **最终答案**：**可以**确定。$x=0.4$，$y=0.8$。

    **考场标准答法（English）**

    > Yes. P(LC=Y | FH=Y, S=Y, PR=N) = 0.7(1 − x) / [0.7(1 − x) + 0.3(1 − y)] = 0.875 (PR depends only on its parent LC). With y = 2x: 0.7(1 − x) = 7 × 0.3(1 − 2x) ⇒ 0.7 − 0.7x = 2.1 − 4.2x ⇒ x = 0.4, y = 0.8. Check: 0.42 / (0.42 + 0.06) = 0.875.

!!! warning "易错点（两个版本通用）"
    - X 光**阴性**，所以要用 $P(PR=\text{No}\mid\cdot)=1-x$、$1-y$，不是 x、y。用错的话方程会解出 x、y 大于 1 之类的不合理结果。
    - 先验 $P(LC\mid FH,S)$ 只取 FH = Yes、S = Yes 那一行（0.7 / 0.3），其他三行用不到。
    - 不要把 $P(FH)=0.3$、$P(S)=0.6$ 乘进去：它们在分子分母中约掉了。
    - 解出后一定要验证 x、y 在 [0, 1] 内，并回代检查后验值。
    - 题目问 "Is it possible…"，要先明确回答 **Yes**，再给数值和推导。

### (b) BBN 分类器的缺点（两版相同） { #q7b }

!!! question "题目（原文）· (b)"
    (b) Although Bayesian Belief Network classifier does not have an independent assumption among all attributes (compared with the naïve Bayesian classifier), what are the disadvantages of this classifier?

!!! tip "同题，保留最新版本"
    本题与 [2026 HW2 Q4(b)](../lectures/L08-classification.md#HW26-2-Q4) 相同，完整分步解析见该处。

## Q8 · 子空间聚类：稠密单元、熵方法、链式法则证明 (20 分) { #q8 }

<span class="src src-final">历年 Final 2020 Q8</span> <span class="ans ans-site">本站解答（无官方答案）</span>

同题：[Final 2022 Q5](final-2022.md#q5)。数据、网格、阈值、问法完全相同，2022 卷有官方解答；(b) 又是 2026 课堂练习 [证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5) 的原题。按「保留最新版本」的规则，(a) 的完整解析见 2022 Q5，(b) 的完整解析见 2026 课堂练习，本页只保留题目。2026 年课上也用这 10 个点做过：[Ex.4 Q1](../lectures/L07-subspace-clustering.md#EX26-30Sept-1)（稠密单元法，40%）、[Ex.4 Q5](../lectures/L07-subspace-clustering.md#EX26-7Oct-1)（熵方法，ω = 2.0；老师算出 H(X, Y) = 1.52、H(X, Z) = 2.72，与本题一致）。另外，[Final 2019 Q9](final-2019.md#q9) 的 (b) 用的也是这 10 个点，问的是"找出所有含 good cluster 的子空间"。

!!! info "用到的知识点"
    - [L07 Slide 11 · 稠密单元 (dense unit)：单元内点数占比 ≥ 阈值 T](../lectures/L07-subspace-clustering.md#s11)
    - [L07 Slide 17 · 给区间命名（A1, A2, …）与一维稠密单元](../lectures/L07-subspace-clustering.md#s17)
    - [L07 Slide 30 · 熵的定义 $H(X)=-\sum_x p(x)\log p(x)$（以 2 为底，单位 bit）](../lectures/L07-subspace-clustering.md#s30)
    - [L07 Slides 32–33 · 联合熵 (joint entropy)](../lectures/L07-subspace-clustering.md#s32)
    - [L07 Slides 35–36 · 把每一维切成等长区间，形成网格](../lectures/L07-subspace-clustering.md#s35)
    - [L07 Slide 37 · 用单元格密度定义子空间的熵 $H=-\sum_{x\in A}d(x)\log d(x)$](../lectures/L07-subspace-clustering.md#s37)
    - [L07 Slide 38 · Good clustering：$H(X_1,\ldots,X_k)\le\omega$](../lectures/L07-subspace-clustering.md#s38)
    - [L07 Slide 40 · 条件熵的定义](../lectures/L07-subspace-clustering.md#s40)
    - [L07 Slide 42 · 条件熵的等价公式 $H(Y\mid X)=-\sum_x\sum_y p(x,y)\log p(y\mid x)$](../lectures/L07-subspace-clustering.md#s42)
    - [L07 Slides 44–45 · 链式法则 (chain rule)](../lectures/L07-subspace-clustering.md#s44)
    - [L07 Slide 47 · 用链式法则证明 good clustering 向下封闭](../lectures/L07-subspace-clustering.md#s47)

!!! question "题目（原文）· 题干"
    **Q8 (20 Marks)**

    (a) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),

    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40. Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.

### (a)(i) 基于稠密单元的方法 { #q8ai }

!!! question "题目（原文）· (a)(i)"
    (i) Consider the density-based subspace clustering. Suppose the density threshold is 40%.

    (1) Does the subspace {X, Y} contain dense units? Why?

    (2) Does the subspace {X, Z} contain dense units? Why?

!!! tip "同题，保留最新版本"
    本题与 [Final 2022 Q5](final-2022.md#q5) 的 (a)(i) 相同，完整分步解析见该处。

### (a)(ii) 基于熵的方法 { #q8aii }

!!! question "题目（原文）· (a)(ii)"
    (ii) Consider the entropy-based subspace clustering. Suppose the entropy threshold is 2.0.

    (1) Does the subspace {X, Y} contain good clusters? Why?

    (2) Does the subspace {X, Z} contain good clusters? Why?

!!! tip "同题，保留最新版本"
    本题与 [Final 2022 Q5](final-2022.md#q5) 的 (a)(ii) 相同，完整分步解析见该处。

### (b) 证明 H(X, Y) = H(X) + H(Y | X) { #q8b }

!!! question "题目（原文）· (b)"
    (b) Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X.

    Prove that H(X, Y) = H(X) + H(Y | X).

!!! tip "同题，保留最新版本"
    本题与 [2026 课堂练习（2 Oct）· 证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5) 相同，完整分步解析见该处。

## Q9 · PageRank：邻接矩阵、随机矩阵、spider trap、总和守恒 (20 分) { #q9 }

<span class="src src-final">历年 Final 2020 Q9</span> <span class="ans ans-site">本站解答（无官方答案）</span>

类似题：[2026 课堂练习（11 Nov）](../lectures/L15-web-databases.md#EX26-11Nov-2)（用同样的记号证明 $r\leftarrow Mr$ 保持各分量之和不变；本题 (d) 是它加上 0.8 和 c 的版本，证明思路相同），[Final 2022 Q7](final-2022.md#q7)（有向图的 stochastic matrix 等）。

!!! info "用到的知识点"
    - [L15 Slide 12 · 邻接矩阵 (adjacency matrix)：行 = 出发页，列 = 目标页](../lectures/L15-web-databases.md#s12)
    - [L15 Slide 16 · 排名向量归一化：所有元素之和 = 3（三个网页）](../lectures/L15-web-databases.md#s16)
    - [L15 Slide 22 · 随机矩阵 (stochastic matrix)：第 j 列 = 页面 j 把重要性平均分给它链向的页面](../lectures/L15-web-databases.md#s22)
    - [L15 Slide 23 · 迭代 $r\leftarrow Mr$](../lectures/L15-web-databases.md#s23)
    - [L15 Slides 25–26 · Microsoft 只链向自己，最终独占全部重要性](../lectures/L15-web-databases.md#s25)
    - [L15 Slide 27 · Spider trap 的定义](../lectures/L15-web-databases.md#s27)
    - [L15 Slides 28–29 · 改进：$r\leftarrow 0.8\cdot M\cdot r+c$，$c=(0.2,0.2,0.2)^T$](../lectures/L15-web-databases.md#s28)

!!! question "题目（原文）· 题干"
    **Q9 (20 Marks)**

    The following shows three sites, namely x, y and z, with their linkage.

    *Figure (directed graph):* x → y, x → z, z → x (curved arrow on the right), z → y, y → x (curved arrow on the left), y → y (self-loop under y).

    | from | to |
    |---|---|
    | x | y, z |
    | y | x, y |
    | z | x, y |

### (a) 邻接矩阵 { #q9a }

!!! question "题目（原文）· (a)"
    (a) What is the adjacency matrix?

??? success "分步解析与答案"
    课程约定（[L15 Slide 12](../lectures/L15-web-databases.md#s12)）：**行 = 出发页 (from)，列 = 目标页 (to)**，有链接记 1，否则记 0。行、列都按 x, y, z 排列：

    | from（行）/ to（列） | x | y | z |
    |---|---|---|---|
    | x | 0 | 1 | 1 |
    | y | 1 | 1 | 0 |
    | z | 1 | 1 | 0 |

    $$
    A=\begin{bmatrix}0&1&1\\1&1&0\\1&1&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

    注意 y → y 自环，所以 (y, y) 位置是 1。

    **考场标准答法（English）**：写出上面的矩阵，并注明 *"Rows and columns are ordered x, y, z; entry (i, j) = 1 if site i links to site j."*

### (b) 随机矩阵 { #q9b }

!!! question "题目（原文）· (b)"
    (b) What is the stochastic matrix?

??? success "分步解析与答案"
    课程约定（[L15 Slide 22](../lectures/L15-web-databases.md#s22)）：随机矩阵 M 是**按列**组织的。第 j 列描述页面 j 的出链：若 j 有 k 条出链，就给每个被链接的页面 $\frac1k$。所以 $m_{ij}=\frac{1}{\text{outdeg}(j)}$（若 j 链向 i），否则为 0。每一列的和都等于 1。

    - x 的出链：y、z（2 条）→ 第 x 列 = (0, 0.5, 0.5)
    - y 的出链：x、y（2 条）→ 第 y 列 = (0.5, 0.5, 0)
    - z 的出链：x、y（2 条）→ 第 z 列 = (0.5, 0.5, 0)

    **最终答案**

    $$
    M=\begin{bmatrix}0&0.5&0.5\\0.5&0.5&0.5\\0.5&0&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

    **自查**：每列之和为 0 + 0.5 + 0.5 = 1，0.5 + 0.5 + 0 = 1，0.5 + 0.5 + 0 = 1 ✓。按行读是"谁链向我"：x 被 y、z 链向；y 被 x、y、z 链向；z 只被 x 链向 ✓。M 也等于把邻接矩阵转置后再把每列归一化。

    **考场标准答法（English）**：写出 M，并注明 *"Column j distributes the importance of site j equally among the sites it links to, so each column sums to 1 (rows/columns ordered x, y, z)."*

!!! warning "易错点"
    邻接矩阵是"行 = from"，随机矩阵是"列 = from"，两者方向相反。最常见的错误是把邻接矩阵直接按行归一化，得到的是 M 的转置。

### (c) 让 x 变成 spider trap { #q9c }

!!! question "题目（原文）· (c)"
    (c) Suppose that site x would like to become a "spider trap". Please list out all possible operations that site x has to do.

??? success "分步解析与答案"
    **定义**（[L15 Slide 27](../lectures/L15-web-databases.md#s27)）：spider trap 是"一个或多个页面组成的小组，**没有任何链接指向组外**"，它最终会吸走整个网络的全部重要性。课件的例子是 Microsoft "decides to link only to itself"（[L15 Slides 23–26](../lectures/L15-web-databases.md#s25)）。

    x 要自己单独成为 spider trap，即组 = {x}，就要让 x 没有指向组外的链接，同时像课件例子那样只链向自己。x 只能控制**自己的出链**（别的网站链向 x 的 y → x、z → x 不受 x 控制，也不需要改，它们正是把重要性送进陷阱的入口）。需要的操作：

    1. **删除链接 x → y**；
    2. **删除链接 x → z**；
    3. **新增自环 x → x**（x 只链向自己）。

    为什么要第 3 步？如果只删不加，x 就没有任何出链，在随机矩阵里 x 那一列全为 0，流进 x 的重要性会直接消失，而不是积累在 x。加上自环后 x 那一列变成 (1, 0, 0)，重要性只进不出。

    **验证**：操作后

    $$
    M'=\begin{bmatrix}1&0.5&0.5\\0&0.5&0.5\\0&0&0\end{bmatrix}
    $$

    从 $r=(1,1,1)^T$ 开始迭代 $r\leftarrow M'r$：(2, 1, 0) → (2.5, 0.5, 0) → (2.75, 0.25, 0) → … → (3, 0, 0)，x 吸走了全部重要性，确实成了 spider trap。

    **考场标准答法（English）**

    > Site x should (1) remove its link to y, (2) remove its link to z, and (3) add a link to itself (a self-loop), i.e., x links only to itself. Then there is no link out of {x}, so x becomes a spider trap and eventually accumulates all the importance (the links y → x and z → x are kept).

### (d) 证明 0.8·M·r + c 保持总和为 3 { #q9d }

!!! question "题目（原文）· (d)"
    (d) In the PageRank algorithm, we need to update a ranking vector r by "0.8·M·r + c" iteratively where M is the stochastic matrix and c is a vector $(0.2, 0.2, \ldots 0.2)^T$. Suppose that $r_n$ is the ranking vector after the update and $r_0$ is the ranking vector before the update. For simplicity, you can assume that there are only three sites in this PageRank algorithm. Prove that if the sum of the values in $r_0$ is equal to 3, then the sum of the values in $r_n$ is equal to 3. In the proof, please use the following notations.

    $$
    r_0=\begin{bmatrix} r_{0,1}\\ r_{0,2}\\ r_{0,3}\end{bmatrix},\qquad
    r_n=\begin{bmatrix} r_{n,1}\\ r_{n,2}\\ r_{n,3}\end{bmatrix},\qquad
    M=\begin{bmatrix} m_{11} & m_{12} & m_{13}\\ m_{21} & m_{22} & m_{23}\\ m_{31} & m_{32} & m_{33}\end{bmatrix}
    $$

??? success "分步解析与答案"
    !!! note "前置知识：矩阵乘向量"
        $Mr$ 的第 i 个分量 = M 的第 i 行与 r 逐项相乘再相加：$(Mr)_i=m_{i1}r_1+m_{i2}r_2+m_{i3}r_3$。

    **关键事实**：M 是随机矩阵，**每一列之和都等于 1**（第 j 列把页面 j 的重要性全部分出去，每份 $\frac{1}{\text{outdeg}(j)}$，共 outdeg(j) 份）：

    $$
    m_{1j}+m_{2j}+m_{3j}=1,\qquad j=1,2,3
    $$

    **证明。** 由 $r_n=0.8Mr_0+c$，逐个分量写出：

    $$
    \begin{aligned}
    r_{n,1}&=0.8\,(m_{11}r_{0,1}+m_{12}r_{0,2}+m_{13}r_{0,3})+0.2\\
    r_{n,2}&=0.8\,(m_{21}r_{0,1}+m_{22}r_{0,2}+m_{23}r_{0,3})+0.2\\
    r_{n,3}&=0.8\,(m_{31}r_{0,1}+m_{32}r_{0,2}+m_{33}r_{0,3})+0.2
    \end{aligned}
    $$

    三式相加，并按 $r_{0,1},r_{0,2},r_{0,3}$ 合并同类项：

    $$
    \begin{aligned}
    r_{n,1}+r_{n,2}+r_{n,3}
    &=0.8\,\bigl[(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}\\
    &\qquad+(m_{13}+m_{23}+m_{33})r_{0,3}\bigr]+3\times0.2\\
    &=0.8\,(1\cdot r_{0,1}+1\cdot r_{0,2}+1\cdot r_{0,3})+0.6\\
    &=0.8\times3+0.6\\
    &=3
    \end{aligned}
    $$

    第 2 行用了"每列之和为 1"，第 3 行用了已知条件 $r_{0,1}+r_{0,2}+r_{0,3}=3$。证毕。

    **直观理解**：$0.8Mr$ 把总量的 80% 重新分配（M 每列和为 1，只是挪来挪去，总量不变），得到 0.8 × 3 = 2.4；c 再给三个网页各补 0.2，共 0.6。2.4 + 0.6 = 3。

    **考场标准答法（English）**

    > Since M is a stochastic matrix, each column sums to 1, i.e., $m_{1j}+m_{2j}+m_{3j}=1$ for j = 1, 2, 3. For i = 1, 2, 3, $r_{n,i}=0.8(m_{i1}r_{0,1}+m_{i2}r_{0,2}+m_{i3}r_{0,3})+0.2$. Summing over i,
    >
    > $\sum_i r_{n,i}=0.8[(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}+(m_{13}+m_{23}+m_{33})r_{0,3}]+0.6=0.8(r_{0,1}+r_{0,2}+r_{0,3})+0.6=0.8\times3+0.6=3$.

!!! warning "易错点"
    - 要明确写出用到了"**每一列**之和为 1"。行和不一定是 1，本题 M 的第 2 行和是 1.5。
    - c 有三个分量，加起来是 0.6，不是 0.2。
    - 用题目指定的记号 $r_{0,i}$、$r_{n,i}$、$m_{ij}$ 来写，题目明确要求了。

## Q10 · Skyline：简洁支配图与最少维数构造 (20 分) { #q10 }

<span class="src src-final">历年 Final 2020 Q10</span> <span class="ans ans-site">本站解答（无官方答案）</span>

类似题：[Final 2019 Q6](final-2019.md#q6)（skyline 与子空间 skyline）、[Final 2019 Q7](final-2019.md#q7)（二维 skyline）、[Final 2022 Q8](final-2022.md#q8)（skyline 查询）。

!!! warning "2026 考纲提示"
    skyline 在 2026 课件里只在 [L19 Slide 5](../lectures/L19-advanced-topics.md#s5)（"Decision-Making: Pattern-based mining (e.g., skyline and periodic patterns)"）作为专题名出现，没有详细讲授。本题题干自带了支配图的定义，但"支配"本身的定义需要自己知道，见下面的前置知识。复习时间紧可以放到最后。

!!! info "用到的知识点"
    - [L19 Slide 5 · Decision-Making：skyline 作为高级专题被提及](../lectures/L19-advanced-topics.md#s5)
    - 支配 (dominance) 与 skyline 的定义（补充，见下方前置知识；历年 [Final 2019 Q6](final-2019.md#q6) 的官方解答用的是同一定义）

!!! note "前置知识（补充）：支配与 skyline"
    设每一维都是"越小越好"。点 p **支配** (dominates) 点 q，当且仅当 p 在**每一维**上都不比 q 差（$\le$），并且**至少在一维**上严格更好（$<$）。

    - 例：(1, 2) 支配 (3, 2)（第 1 维更好，第 2 维相等）；(1, 3) 与 (2, 1) 互不支配（各有一维更好），称为**不可比** (incomparable)；两个完全相同的点也互不支配。
    - **Skyline** = 不被任何其他点支配的点的集合。
    - 支配有**传递性**：p 支配 q、q 支配 r ⇒ p 支配 r。所以"完全支配图"就是"简洁支配图"的传递闭包：在简洁图里 p 能沿箭头走到 q，就表示 p 支配 q。

!!! question "题目（原文）· 题干"
    **Q10 (20 Marks)**

    There are six n-dimensional data points, namely a, b, c, d, e and f, where n is the number of dimensions we use in the dataset. Assume that a smaller dimension value is more preferable. The dominance relationship among data points can be modeled as a graph. Specifically, for each data point, we construct a node representing this point. For any two points a and b such that a dominates b, we create a directed edge from the node for point a to the node for point b. This graph is called a *complete dominance graph*.

    In order to minimize the storage of this graph, whenever there is a *transitive dominance* relationship, we remove some edges related to this relationship. Specifically, given three points a, b and c, these three points are said to have a *transitive dominance* relationship if (1) point a dominates point b, (2) point b dominates point c and (3) point a dominates point c. In this case, the relationship that a dominates c is said to be *redundant*. Given a complete dominance graph, whenever there exist three points a, b and c which have a transitive dominance relationship where the relationship that a dominates c is redundant, we remove the edge from the node for a to the node for c. We repeat this process until there do not exist any three points a, b and c which have a transitive dominance relationship. The resulting graph is called a *concise dominance graph*.

    Suppose that we have the following concise dominance graph.

    *Figure:* edges **e → a**, **f → a**, **a → b**, **a → d**, **b → c**. No other edges.

    ```text
     e ──┐
         ├──> a ──> b ──> c
     f ──┘      │
                └──> d
    ```

### (a) Skyline 有哪些点 { #q10a }

!!! question "题目（原文）· (a)"
    (a) According to the concise dominance graph, which nodes/points are in the skyline?

??? success "分步解析与答案"
    **Step 1 · 还原完全支配关系**（沿箭头能走到的都被支配）：

    | 点 | 它支配的点 |
    |---|---|
    | e | a, b, c, d |
    | f | a, b, c, d |
    | a | b, c, d |
    | b | c |
    | c、d | 无 |

    **Step 2 · 找没有被任何点支配的点**，也就是图中**没有入边**的结点。a 被 e、f 支配；b 被 a 支配；c 被 b 支配；d 被 a 支配；e、f 没有入边。

    **最终答案**：Skyline = **{e, f}**。

    **考场标准答法（English）**

    > A point is in the skyline if it is not dominated by any other point, i.e., its node has no incoming edge in the dominance graph (dominance is transitive, so the concise graph keeps all reachability). Only e and f have no incoming edges, so the skyline is {e, f}.

### (b) 删除 a 之后 { #q10b }

!!! question "题目（原文）· (b)"
    (b) Suppose that data point a is removed and we need to update the concise dominance graph accordingly.

    (i) Please draw the resulting concise dominance graph.

    (ii) Note that the graph obtained in (b)(i) shows the dominance relationship among the 5 data points, namely b, c, d, e and f. But, there is no information about the n dimension values of all these data points. Now, we want to find the n dimension values of all these data points according to the graph obtained in (b)(i). Please write down all dimension values of each of these data points where n is minimized. Note that there may be more than one possible solution, and you just need to give one solution only.

??? success "分步解析与答案"
    **(i) Step 1 · 删点不改变剩余点之间的支配关系。** 支配关系只由坐标决定，删掉 a 不会改变其他点的坐标。所以剩下的 5 个点之间：e 支配 b、c、d；f 支配 b、c、d；b 支配 c；其余点对（e 与 f、b 与 d、c 与 d）互不支配。

    **Step 2 · 去掉冗余边。** e → c 是冗余的（有 e → b → c），f → c 也是冗余的（有 f → b → c）。剩下的边：**e → b，e → d，f → b，f → d，b → c**。

    ```text
         e           f
         │ \       / │
         │   \   /   │
         │     X     │
         │   /   \   │
         v v       v v
         b           d
         │
         v
         c
    ```

    （e 的两条边指向 b 和 d，f 的两条边也指向 b 和 d，中间的 X 是两条斜边交叉；b 再指向 c。）

    直观理解：原来 a 是 e、f 与 b、d 之间的"中转站"；删掉 a 后，e、f 直接连到 a 原来的下游 b、d。

    **(ii) Step 1 · 列出要满足的关系。**

    - 必须成立的支配：e、f 都支配 b、c、d；b 支配 c。
    - 必须**不可比**的点对：e 与 f，b 与 d，c 与 d。

    **Step 2 · 1 维不够。** 在 1 维里，两点要么值不同（小的支配大的），要么值相等（互不支配）。所以"不可比"只能靠**相等**实现。b 与 d 不可比 ⇒ b = d；c 与 d 不可比 ⇒ c = d；于是 b = c，与"b 支配 c"（b < c）矛盾。所以 **n ≥ 2**。

    **Step 3 · 用 2 维构造。** 方法：每一维给出一个"排名"，这个排名必须和所有支配关系一致（支配者排在前面）；两个排名在每对不可比的点上**顺序相反**。

    - 第 1 维排名：e, f, b, c, d → 取值 1, 2, 3, 4, 5
    - 第 2 维排名：f, e, d, b, c → 取值 1, 2, 3, 4, 5

    得到一组解：

    | 点 | $D_1$ | $D_2$ |
    |---|---|---|
    | e | 1 | 2 |
    | f | 2 | 1 |
    | b | 3 | 4 |
    | c | 4 | 5 |
    | d | 5 | 3 |

    **Step 4 · 逐对验证（共 10 对）。**

    | 点对 | 坐标 | 结果 | 应该是 |
    |---|---|---|---|
    | e, f | (1, 2) vs (2, 1) | 不可比 | 不可比 ✓ |
    | e, b | (1, 2) vs (3, 4) | e 支配 b | ✓ |
    | e, c | (1, 2) vs (4, 5) | e 支配 c | ✓ |
    | e, d | (1, 2) vs (5, 3) | e 支配 d | ✓ |
    | f, b | (2, 1) vs (3, 4) | f 支配 b | ✓ |
    | f, c | (2, 1) vs (4, 5) | f 支配 c | ✓ |
    | f, d | (2, 1) vs (5, 3) | f 支配 d | ✓ |
    | b, c | (3, 4) vs (4, 5) | b 支配 c | ✓ |
    | b, d | (3, 4) vs (5, 3) | 不可比（b 的 $D_1$ 小，d 的 $D_2$ 小） | 不可比 ✓ |
    | c, d | (4, 5) vs (5, 3) | 不可比（c 的 $D_1$ 小，d 的 $D_2$ 小） | 不可比 ✓ |

    这组坐标得到的简洁支配图正是 (i) 的图。

    **最终答案**：n = 2，例如 e = (1, 2)，f = (2, 1)，b = (3, 4)，c = (4, 5)，d = (5, 3)。

    **考场标准答法（English）**

    > (i) After removing a, e and f dominate b, c and d, and b dominates c; e→c and f→c are redundant. The concise dominance graph has edges e→b, e→d, f→b, f→d and b→c.
    >
    > (ii) n = 1 is impossible: in one dimension two points are incomparable only if they have the same value, so b = d and c = d would imply b = c, contradicting that b dominates c. With n = 2: e = (1, 2), f = (2, 1), b = (3, 4), c = (4, 5), d = (5, 3). (e and f are incomparable; b, d and c, d are incomparable; e and f dominate b, c, d; b dominates c.)

### (c) 删除 a 和 c 之后 { #q10c }

!!! question "题目（原文）· (c)"
    (c) Suppose that data point a and data point c are removed and we need to update the concise dominance graph accordingly.

    (i) Please draw the resulting concise dominance graph.

    (ii) Please write down all dimension values of each of these data points (i.e., b, d, e, and f) where n is minimized. Note that there may be more than one possible solution, and you just need to give one solution only.

    End of Paper

??? success "分步解析与答案"
    **(i)** 剩下 b, d, e, f。支配关系：e 支配 b、d；f 支配 b、d；e 与 f、b 与 d 互不支配。没有长度为 2 的路径，也就没有冗余边。简洁支配图的边为 **e → b，e → d，f → b，f → d**：

    ```text
         e           f
         │ \       / │
         │   \   /   │
         │     X     │
         │   /   \   │
         v v       v v
         b           d
    ```

    **(ii)** 这次 1 维就够了。不可比的点对只有 e–f 和 b–d，可以分别让它们**取相同的值**，相等的两点互不支配：

    | 点 | $D_1$ |
    |---|---|
    | e | 1 |
    | f | 1 |
    | b | 2 |
    | d | 2 |

    **验证**：e、f 都是 1，b、d 都是 2，所以 e、f 各自支配 b、d（1 < 2）✓；e 与 f 相等，互不支配 ✓；b 与 d 相等，互不支配 ✓。得到的图正是 (i) 的图。n 不可能小于 1，所以 **n = 1 最小**。

    为什么 (b) 不行、(c) 却行？1 维里"不可比"只能靠"相等"实现，而相等具有传递性。(c) 中不可比的点对 {e, f}、{b, d} 互不相交，可以各自相等；(b) 中 b–d、d–c 不可比却 b 支配 c，用"相等"无法同时满足。

    **最终答案**：n = 1，例如 e = (1)，f = (1)，b = (2)，d = (2)。

    （如果阅卷要求点的坐标互不相同，则需要 n = 2，例如 e = (1, 2)，f = (2, 1)，b = (3, 4)，d = (4, 3)。题目没有这样要求，答 n = 1 即可，但可以在答卷上加一句说明。）

    **考场标准答法（English）**

    > (i) The concise dominance graph has edges e→b, e→d, f→b and f→d.
    >
    > (ii) n = 1 is enough: e = 1, f = 1, b = 2, d = 2. Since e and f have the same value, neither dominates the other; similarly for b and d. Both e and f dominate b and d because 1 < 2.

!!! warning "易错点"
    - **删点后要补边**：删掉 a 后，e、f 对 b、d 的支配依然成立，必须直接连上，不能让 e、f 与 b、d"断开"。补边后还要再删冗余边（e → c、f → c）。
    - **不可比的点对必须真的不可比**：(b) 中 d 与 b、c 都没有路径相连，构造坐标时最容易让 d 意外地被 b 支配或支配 c。一定要像上面那样把所有点对逐一检查。
    - **相等的点互不支配**（支配要求至少一维严格更好），这正是 (c) 能用 1 维的原因。
    - 证明"n 最小"时，要说明为什么更少的维数不行（(b) 的 1 维矛盾论证）。
