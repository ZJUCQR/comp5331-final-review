# L03 · FP-树 (FP-Tree)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 3 · `3-fp-tree.ppt` · 共 50 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q2 · FP-growth：FP-tree、条件 FP-tree、全部频繁项集（版本 1）](../papers/final-2019.md#q2)；[历年 Final 2019 Q2（版本2） · FP-growth 版本 2（折叠块「另一版本试卷」，同题 Final 2022 Q2）](../papers/final-2019.md#q2-v2)；[历年 Final 2020 Q1(a) · 从 b 的条件 FP-tree 继续生成所有条件 FP-tree（{d,b}:6、{g,d,b}:3、{f,d,b}:3、{a,d,b}:3、{a,b}:6、{f,b}:8、{g,b}:9）](../papers/final-2020.md#q1a)；[历年 Final 2020 Q1(b) · 由附加计数反推原始 FP-tree（可以，且唯一）](../papers/final-2020.md#q1b)；[历年 Final 2022 Q2 · FP-growth：FP-tree、条件 FP-tree（k, a, q, p, h）与频繁项集](../papers/final-2022.md#q2)
    - **本章作业 / 课堂练习（4 道，已嵌入讲义对应位置）**：[2026 课堂练习（16 Sept）· In-class Exercise 2 Q1：在给定 FP-tree 上执行 FP-growth(T, NULL)](#EX26-16Sept-1)；[2026 HW1 Q2 · 改造 FP-growth 求 Top-K 闭项集 (closed itemsets)](#HW26-1-Q2)；[历年作业 HW1 Q3 (A03) · 频繁 / 闭频繁 / 极大频繁项集，以及用 FP-growth 求闭频繁项集](#PHW1-Q3)；[历年作业 HW1 Q5 (A05) · S<sub>K,l</sub>：指定长度项集中支持度前 l 大，FP-growth 改造](#PHW1-Q5)

## 本章导学 { #intro }

**这一章解决什么问题？** 和 L02 完全一样：给定一个事务数据库 (transaction database) 和一个支持度阈值 (support threshold)，找出**所有**频繁项集 (frequent itemsets，本课程也叫 "large" itemsets)。L02 用的是 Apriori（逐层生成候选项集 + 每层扫描一遍数据库计数）；本章介绍另一种算法：**FP-tree（Frequent Pattern Tree，频繁模式树）+ FP-growth（频繁模式增长）**。它的思路是：

1. 只扫描数据库**两次**，把数据库里"有用的信息"压缩进一棵前缀树 (prefix tree)，即 FP-tree；
2. 之后**不再扫描数据库、也不生成候选项集**，而是对每个项构造"条件 FP-tree (conditional FP-tree)"，递归地把频繁项集"长"出来。

**在数据挖掘里的位置**：属于关联规则挖掘 (association rule mining) 的第一步，即求频繁项集。频繁项集求出来以后，生成关联规则的方法和 L02 一样。（补充：FP-growth 由 Han、Pei、Yin 在 2000 年提出，和 Apriori 并列为两大经典频繁项集挖掘算法。）

**学习路线**（按课件页码）：

| 小节 | 课件页 | 内容 |
|---|---|---|
| 问题与动机 | 1–4 | 频繁项集挖掘问题回顾；Apriori 的两个缺点；FP-tree 的核心思想 |
| 四步总览 | 5 | Step 1 求有序频繁项 → Step 2 建 FP-tree → Step 3 建条件 FP-tree → Step 4 得到频繁模式 |
| Step 1 | 6–12 | 数每个项的频率，删掉不频繁项，按频率降序（并列按字母序）重排每条事务 |
| Step 2 | 13–19 | 逐条插入事务建 FP-tree；头表 (header table) 与结点链 (node-link) |
| Step 3 | 20–38 | 依次对 g、f、e、d、b、a 求条件模式基 (conditional pattern base) 与条件 FP-tree |
| Step 4 | 39–45 | 汇总 6 棵条件 FP-tree，读出全部 10 个频繁项集 |
| 复杂度与性质 | 46–49 | 两次扫描、插入代价、树的大小上界、高度上界、压缩性 |
| 算法伪代码 | 50 | 递归过程 FP-growth(Tree, α)：单路径分支与一般分支 |

**需要的前置知识**（零基础不用怕，都会在第一次用到时就地补课）：

- 项、项集、事务、支持度、阈值 → 在 [Slide 2](#s2) 补课；
- Apriori 算法与两条性质（Property 1/2）→ 在 [Slide 3](#s3) 补课（详见 [L02](L02-association-rules.md#s25)）；
- 树 (tree) 的基本术语：根、结点、父子、路径、前缀、高度 → 在 [Slide 4](#s4) 补课；
- 链表 (linked list) 与指针 (pointer) → 在 [Slides 14–19](#s14) 补课；
- 复杂度记号 O(·) → 在 [Slide 46](#s46) 补课；
- 递归 (recursion)、子集个数 $2^k-1$ → 在 [Slide 50](#s50) 补课。

**考试重要程度：★★★★★（必考大题）。** 我们手头的历年 Final 每一份都有一道 FP-growth 大题：2019 Q2（20 分，阈值 2，要求画出所有（条件）FP-tree 并列出全部频繁项集）、2020 Q1（20 分，从给定的 {b} 条件 FP-tree 继续递归，并反推原始 FP-tree）、2022 Q2（25 分，完整建树 + 每个项的条件 FP-tree + 频繁项集）；历年课堂练习 EX02 考 "Apply FP-growth(T, NULL)"；2026 HW1 考"改造 FP-growth 求闭项集 (closed itemsets)"。所以本章例子的**每一步都要会手算、会画图、会按官方格式写**。

## 问题回顾与动机：为什么需要 FP-tree { #sec-1-motivation }

### Slide 1 · 标题页：FP-Tree { #s1 }

![L03 Slide 1](../assets/slides/L03/s001.jpg){ .slide loading=lazy }

标题页：COMP5331 第 3 讲 **FP-Tree**，由 Raymond Wong 准备并讲授。本讲紧接 L02 的关联规则与 Apriori，讲解另一种求频繁项集的算法。

### Slide 2 · 频繁项集挖掘问题回顾 (Large Itemset Mining) { #s2 }

![L03 Slide 2](../assets/slides/L03/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：标题是 Large Itemset Mining（大项集挖掘），小标题 Frequent Itemset Mining（频繁项集挖掘），两者是同一回事。绿色框给出问题定义：

> **Problem**: to find all "large" (or frequent) itemsets with support at least a threshold (i.e., itemsets with support >= 3)

下面是本章**贯穿始终**的例子数据库（5 条事务，阈值 = 3）：

| TID | Items Bought |
|---|---|
| 100 | a, b, c, d, e, f, g, h |
| 200 | a, f, g |
| 300 | b, d, e, f, j |
| 400 | a, b, d, i, k |
| 500 | a, b, e, g |

一共出现了 11 种不同的项 a–k，项的总出现次数为 $8+3+5+5+4=25$。

!!! note "前置知识：项、项集、事务、支持度、阈值"
    - **项 (item)**：一个商品，例如 a。
    - **项集 (itemset)**：若干个项组成的集合，例如 {a, g}。含 k 个项的叫 **k-项集 (k-itemset)**。
    - **事务 (transaction)**：一次购物买下的项的集合，用编号 TID (transaction ID) 标识。全部事务构成数据库 $D$。
    - **支持度 (support)**：数据库中**包含**该项集的事务个数（本课程用"个数"而不是百分比）：

    $$
    \text{sup}(X)=\lvert\{t\in D\mid X\subseteq t\}\rvert
    $$

    - 例：{a, g} 被 TID 100（含 a 和 g）、200（a, f, g）、500（a, b, e, g）包含，所以 $\text{sup}(\{a,g\})=3$。
    - **频繁项集 / 大项集 (frequent / large itemset)**：支持度 ≥ 阈值的项集。本例阈值为 3，所以 {a, g} 是频繁的。"large" 是本课程的叫法，与 "frequent" 同义，考试两种说法都会出现。

!!! tip "考点"
    英文定义要会写：*"An itemset X is large (frequent) if its support, i.e., the number of transactions containing X, is at least the given support threshold. The problem is to find all large itemsets."* 本章所有算法题的输入都是"一张事务表 + 一个支持度阈值"，输出是"所有频繁项集及其支持度"。

### Slide 3 · Apriori 的两个缺点 { #s3 }

![L03 Slide 3](../assets/slides/L03/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：右侧绿色区域是 L02 中 Apriori 的流程图：

- 从 $L_1$（频繁 1-项集）出发，进入 "Large 2-itemset Generation"：
    - **Candidate Generation（候选生成）**：右上角气泡说明它包含 1. Join Step（连接步）和 2. Prune Step（剪枝步），产生候选集 $C_2$；
    - **"Large" Itemset Generation**：气泡标注为 **Counting Step（计数步）**——扫描数据库，数出 $C_2$ 中每个候选的支持度，留下频繁的，得到 $L_2$；
- 再进入 "Large 3-itemset Generation"：由 $L_2$ 生成 $C_3$，再计数得到 $L_3$，以此类推（底部的 "…"）。

左侧两个蓝色气泡指出 Apriori 的两个缺点：

- **Disadvantage 1**（指向 Candidate Generation）：*It is costly to handle a large number of candidate sets.* 候选集可能非常多，生成和存储它们代价很高。
- **Disadvantage 2**（指向 "Large" Itemset Generation / Counting）：*It is tedious to repeatedly scan the database and check the candidate patterns.* 每一层都要重新扫描整个数据库，并逐条检查事务包含哪些候选。

!!! note "前置知识：Apriori 回顾（详见 L02）"
    - **Property 1**：若项集 S 是频繁的，则 S 的任何真子集都是频繁的。
    - **Property 2**（反单调性 anti-monotone）：若 S 不频繁，则 S 的任何真超集都不频繁。见 [L02 Slide 25](L02-association-rules.md#s25)。
    - **Join Step**：把两个只有最后一项不同的频繁 (k−1)-项集合并成一个 k-项集候选。
    - **Prune Step**：如果候选的某个 (k−1)-子集不在 $L_{k-1}$ 中，就由 Property 2 删掉该候选。
    - **Counting Step**：扫描数据库，数出每个候选的支持度，保留 ≥ 阈值者得到 $L_k$。
    - 循环直到 $C_k$ 为空。

!!! example "手算演示：用 Apriori 跑一遍本章的数据库（便于和 FP-tree 对比）"
    - **第 1 次扫描**：数单项频率（具体数法见 [Slides 9–12](#s9)），得 $L_1$ = {a}:4, {b}:4, {d}:3, {e}:3, {f}:3, {g}:3。
    - **生成 $C_2$**：6 个频繁项两两组合，共 $\binom{6}{2}=15$ 个候选：ab, ad, ae, af, ag, bd, be, bf, bg, de, df, dg, ef, eg, fg。
    - **第 2 次扫描**：逐个数支持度（完整表见 [Slide 45](#s45)），只有 4 个达到 3：{a, b}:3、{a, g}:3、{b, d}:3、{b, e}:3。**15 个候选里 11 个白算了**。
    - **生成 $C_3$**：Join 步，{a, b}+{a, g} → {a, b, g}；{b, d}+{b, e} → {b, d, e}。Prune 步，{a, b, g} 的子集 {b, g} 不频繁 → 删除；{b, d, e} 的子集 {d, e} 不频繁 → 删除。$C_3=\varnothing$，结束。
    - 结果：6 个频繁 1-项集 + 4 个频繁 2-项集，共 10 个。后面 FP-tree 方法会得到**完全相同**的 10 个项集。

    小例子里 Apriori 还算轻松，但规模一大就会爆炸（补充，数字来自 FP-growth 原论文的论证）：若有 $10^4$ 个频繁单项，光 $C_2$ 就有 $\binom{10^4}{2}=\frac{10^4\times(10^4-1)}{2}\approx5\times10^7$ 个候选；若存在长度为 100 的频繁项集，它的所有非空子集都是频繁的，约有 $2^{100}\approx10^{30}$ 个，逐层生成候选根本不可行。而且若最长频繁项集长度为 k，Apriori 大约要扫描数据库 k 或 k+1 次。

!!! tip "考点"
    简答题常问 *"What are the disadvantages of Apriori? How does FP-growth overcome them?"* 标准答法：
    *"(1) Apriori may generate a huge number of candidate itemsets, which is costly to generate, store and count. (2) Apriori needs to scan the database repeatedly (once per level) to count the supports of the candidates. FP-growth scans the database only twice to build a compact FP-tree, and then mines frequent itemsets directly from the FP-tree by recursively building conditional FP-trees, without candidate generation."*

### Slide 4 · FP-tree 的核心思想 { #s4 }

![L03 Slide 4](../assets/slides/L03/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：两句话概括 FP-tree：

1. *Scan the database once to store all essential information in a data structure called FP-tree (Frequent Pattern Tree).* 扫描数据库，把挖频繁项集所需的全部"关键信息"存进一种叫 FP-tree 的数据结构。
2. *The FP-tree is concise and is used in directly generating large itemsets.* FP-tree 很紧凑（相同前缀的事务共用路径），并且可以**直接**从它生成大项集，不需要候选。

**为什么这样做能克服 Apriori 的缺点**：针对 Disadvantage 2，建好树以后就再也不用回去扫描数据库；针对 Disadvantage 1，FP-growth 从树上"长出"频繁项集，不做"先猜候选、再数支持度"。

!!! warning "易错点：到底扫描几次？"
    本页说 "scan the database **once**"，但 [Slide 46](#s46) 明确说建树需要 **two scans**：第 1 次数单项频率，第 2 次插入事务建树。两者不矛盾："once" 指"把数据装进树"的那一遍（或理解为"建好树之后再也不扫描数据库"）。考试问 *"How many database scans does FP-growth need?"* 要答 **two**。

!!! note "前置知识：树 (tree) 的基本术语"
    - **树**：由**结点 (node)** 和连接结点的**边 (edge)** 组成、没有环的结构。最上面的结点叫**根 (root)**。
    - **父结点 / 子结点 (parent / child)**：边上方的是父，下方的是子。每个非根结点恰有一个父结点。没有子结点的叫**叶 (leaf)**。
    - **路径 (path)**：从一个结点沿边一路往下（或往上）走过的结点序列。
    - **前缀 (prefix)**：从根往下到某结点**之前**的那一段路径。FP-tree 是一棵**前缀树 (prefix tree / trie)**：开头相同的序列共用同一段路径，只在开始不同的地方分叉。
    - **高度 (height)**：从根到最深结点经过的边数。

## FP-tree 方法四步总览 { #sec-1-four-steps }

### Slide 5 · FP-tree 方法的四个步骤 { #s5 }

![L03 Slide 5](../assets/slides/L03/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：黄色框列出 FP-tree 方法的四步，其中 "Step 1" 被虚线圈出，表示接下来先讲 Step 1：

- **Step 1**: *Deduce the ordered frequent items. For items with the same frequency, the order is given by the alphabetical order.* 求出每条事务的"有序频繁项"；频率相同的项按字母序排。→ [Slides 6–12](#s6)
- **Step 2**: *Construct the FP-tree from the above data.* 用上一步的数据建 FP-tree。→ [Slides 13–19](#s13)
- **Step 3**: *From the FP-tree above, construct the FP-conditional tree for each item (or itemset).* 对每个项（递归时是每个项集）构造条件 FP-tree。→ [Slides 20–38](#s20)
- **Step 4**: *Determine the frequent patterns.* 确定频繁模式（频繁项集）。→ [Slides 39–45](#s39)

这四步在后面会反复出现（第 13、20、39 页分别把 Step 2、3、4 圈出来），起"路标"作用。Step 1–2 是**建树**（两次扫描数据库），Step 3–4 是**挖掘**（只在树上操作，即 FP-growth）。

!!! tip "考点"
    答题时按这四步组织答案，阅卷最清楚：先写 Item–Frequency 表和 ordered frequent items 表（Step 1），再画 FP-tree 和 header table（Step 2），然后对每个项写 conditional pattern base、频率表和 conditional FP-tree（Step 3），最后列出全部频繁项集及支持度（Step 4）。历年官方答案（2019、2022）就是这个格式。

## Step 1：求有序频繁项 { #sec-1-step1-ordered-items }

### Slides 6–8 · 回到示例数据库（过渡动画） { #s6 }
<span id="s7"></span><span id="s8"></span>

![L03 Slide 8](../assets/slides/L03/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 6–8 页原图（逐步展示）"
    ![L03 Slide 6](../assets/slides/L03/s006.jpg){ .slide loading=lazy }
    ![L03 Slide 7](../assets/slides/L03/s007.jpg){ .slide loading=lazy }
    ![L03 Slide 8](../assets/slides/L03/s008.jpg){ .slide loading=lazy }

这三页是同一段过渡动画，没有新知识：

- **第 6 页**：和 [Slide 2](#s2) 内容完全相同（同一个问题定义、同一张 5 行事务表、阈值 3），只是标题换成了 "FP-tree"，表示"现在用 FP-tree 方法来解同一个问题"。
- **第 7 页**：问题框消失，只剩事务表。
- **第 8 页**：事务表移到左上角，为接下来在右边加 "(Ordered) Frequent Items" 列、在下面加频率表腾出空间。

### Slides 9–12 · Step 1 逐步演示：数频率 → 删不频繁项 → 排序 { #s9 }
<span id="s10"></span><span id="s11"></span><span id="s12"></span>

![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 9–12 页原图（逐步展示）"
    ![L03 Slide 9](../assets/slides/L03/s009.jpg){ .slide loading=lazy }
    ![L03 Slide 10](../assets/slides/L03/s010.jpg){ .slide loading=lazy }
    ![L03 Slide 11](../assets/slides/L03/s011.jpg){ .slide loading=lazy }
    ![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

**第 9 页：开始数频率（第 1 次扫描数据库）。** 事务表右边多了一列 "(Ordered) Frequent Items"（暂时为空），右上角是 "Threshold = 3"，下方是 Item–Frequency 表（a 到 k 共 11 行）。动画用虚线圈出 TID 100、200、400、500 中的 a，所以 a 的频率填 **4**。

**第 10 页：数完所有项。** 圈出 TID 100、300、400、500 中的 b，b = **4**；然后整张表填满。逐项核对如下：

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

核对：频率之和 $4+4+1+3+3+3+3+1+1+1+1=25$，等于项的总出现次数 25 ✓。课件上的数字全部正确。

**第 11 页：用阈值筛选并排序。** "Threshold = 3" 被圈出，频率 ≥ 3 的 6 个数（a 4、b 4、d 3、e 3、f 3、g 3）被圈出；右边新表只保留这 6 个**频繁项 (frequent items)**，并按**频率降序**排列：a 4, b 4, d 3, e 3, f 3, g 3。a 和 b 并列 4 → 按字母序 a 在前；d、e、f、g 并列 3 → 按字母序。所以全局顺序是

$$
a\succ b\succ d\succ e\succ f\succ g
$$

（$\succ$ 表示"排在前面"。）

**第 12 页：得到每条事务的有序频繁项。** 以 TID 100 为例，动画圈出其中的频繁项 a, b, d, e, f, g（c、h 不频繁被丢掉），再按上面的全局顺序排列。整列结果：

| TID | Items Bought | 删掉的不频繁项 | (Ordered) Frequent Items | 个数 |
|---|---|---|---|---|
| 100 | a, b, c, d, e, f, g, h | c, h | a, b, d, e, f, g | 6 |
| 200 | a, f, g | 无 | a, f, g | 3 |
| 300 | b, d, e, f, j | j | b, d, e, f | 4 |
| 400 | a, b, d, i, k | i, k | a, b, d | 3 |
| 500 | a, b, e, g | 无 | a, b, e, g | 4 |

有序频繁项总数 $6+3+4+3+4=20$（原来 25 个，删掉了 c, h, j, i, k 共 5 个）。这两个数 25、20 在 [Slide 47](#s47)、[Slide 49](#s49) 讨论树的大小和压缩性时会用到。

**为什么要这样做？**

- **为什么可以删掉不频繁项？** 由 Apriori 的 Property 2：含有不频繁项（如 c，支持度 1）的任何项集支持度都 ≤ 1，不可能频繁。所以 c, h, i, j, k 对结果毫无贡献，提前删掉能让树更小。
- **为什么按频率降序？** 频率越高的项越可能被很多事务共有，把它们放在前面（靠近根），不同事务就更容易共享同一段前缀路径，树就更小、更紧凑（这是一个启发式，不保证最小，补充）。
- **为什么并列时按字母序？** 为了让结果**唯一确定**：顺序不同会建出形状不同的树（虽然最终频繁项集相同）。考试要求按此规则，否则树画得和标准答案不一样会被扣分。

!!! warning "易错点"
    - 本例的降序结果 a, b, d, e, f, g **恰好**和字母序一样，这是巧合！一般情况必须**先按频率降序、频率相同再按字母序**。例如 2022 Final 中频繁项为 a 3, h 6, k 3, p 5, q 5，正确顺序是 **h, p, q, a, k**，而不是 a, h, k, p, q。
    - 删项和排序要对**每条**事务做；不要漏掉"整条事务的频繁项都被删光"的情况（那条事务就不插入树，但它仍然算在事务总数里）。
    - 阈值是 "≥ 3"，频率恰好等于 3 的 d、e、f、g 也是频繁的。

!!! tip "考点"
    Step 1 的标准写法：先列 *Item–Frequency* 全表，再列 *Sorted frequent items*（按频率降序、同频按字母序），最后列 *TID / Items bought / (ordered) frequent items* 三列表。英文要点：*"Scan the database once to count the frequency of each item; remove infrequent items; sort the frequent items in each transaction in descending order of frequency (ties broken alphabetically)."*

## Step 2：构建 FP-tree { #sec-1-step2-build-tree }

### Slide 13 · 进入 Step 2：构建 FP-tree { #s13 }

![L03 Slide 13](../assets/slides/L03/s013.jpg){ .slide loading=lazy }

又是四步总览，这次 "Step 2" 被虚线圈出：*Construct the FP-tree from the above data*，即用 [Slide 12](#s12) 得到的 5 条有序频繁项序列建树（第 2 次扫描数据库）。

### Slides 14–19 · 逐条插入事务，建出 FP-tree { #s14 }
<span id="s15"></span><span id="s16"></span><span id="s17"></span><span id="s18"></span><span id="s19"></span>

![L03 Slide 19](../assets/slides/L03/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 14–19 页原图（逐步展示）"
    ![L03 Slide 14](../assets/slides/L03/s014.jpg){ .slide loading=lazy }
    ![L03 Slide 15](../assets/slides/L03/s015.jpg){ .slide loading=lazy }
    ![L03 Slide 16](../assets/slides/L03/s016.jpg){ .slide loading=lazy }
    ![L03 Slide 17](../assets/slides/L03/s017.jpg){ .slide loading=lazy }
    ![L03 Slide 18](../assets/slides/L03/s018.jpg){ .slide loading=lazy }
    ![L03 Slide 19](../assets/slides/L03/s019.jpg){ .slide loading=lazy }

**图里有两样东西：**

1. **FP-tree 本身**（右边）：根结点 root 不存项；其余每个结点写成 "项:计数"，例如 a:4 表示"有 4 条事务从根出发经过这个 a 结点"，即这 4 条事务的有序频繁项序列都以 a 开头。
2. **头表 (header table)**（左下，列名 "Item" 和 "Head of node-link"）：按全局顺序 a, b, d, e, f, g 列出所有频繁项；每行有一个指针指向树中**第一个**该项的结点。树中所有同名结点再用带箭头的弯线（**node-link，结点链**）串成一条链。

!!! note "前置知识：指针与链表 (pointer & linked list)"
    - **指针**：存放"另一个对象在哪里"的变量，图上画成箭头。
    - **链表**：一串对象，每个对象有一个 next 指针指向下一个，最后一个的 next 为空；只要知道**表头 (head)** 就能顺着箭头遍历全部对象。
    - 在 FP-tree 中，头表的 "Head of node-link" 就是表头指针；每个树结点除了 item、count、指向父/子结点的指针外，还多一个 node-link 指针，指向**下一个同名结点**。作用：给定一个项（如 g），沿链能**立刻找到树中所有 g 结点**，Step 3 正是靠它工作的。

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

下面逐页手算（"新"表示本步新建的结点）。

**第 14 页：插入 TID 100 的 a, b, d, e, f, g。** 树是空的（只有 root），所以新建一整条路径，每个结点计数为 1。头表每一项的指针指向它唯一的结点。现在共 6 个结点。

```text
root
└── a:1
    └── b:1
        └── d:1
            └── e:1
                └── f:1
                    └── g:1
```

**第 15 页：插入 TID 200 的 a, f, g。** 从 root 出发：root 已有子结点 a → **a 变成 a:2**（图中虚线圈出）；当前在 a，a 的子结点只有 b，没有 f → 在 a 下新建 f:1；再在这个 f 下新建 g:1。node-link：f 的链变为"左边的 f:1 → 新 f:1"，g 的链变为"左边的 g:1 → 新 g:1"。现在共 8 个结点。

```text
root
└── a:2
    ├── b:1
    │   └── d:1
    │       └── e:1
    │           └── f:1
    │               └── g:1
    └── f:1          ← 新
        └── g:1      ← 新
```

**第 16 页：插入 TID 300 的 b, d, e, f。** 从 root 出发：root 的子结点只有 a，**没有 b** → 必须在 root 下新开一条分支 b:1 → d:1 → e:1 → f:1（全是新结点）。注意：虽然 a 下面已经有一个 b，但这条事务不以 a 开头，前缀不同，**不能共用**。node-link 相应延长：b 链"a 下的 b:1 → 新 b:1"，d 链、e 链同理，f 链变为"左 f:1 → a 下的 f:1 → 新 f:1"。现在共 12 个结点。

```text
root
├── a:2
│   ├── b:1
│   │   └── d:1
│   │       └── e:1
│   │           └── f:1
│   │               └── g:1
│   └── f:1
│       └── g:1
└── b:1              ← 新分支
    └── d:1
        └── e:1
            └── f:1
```

**第 17 页：插入 TID 400 的 a, b, d。** 路径 root → a → b → d 已经存在，所以**不新建任何结点**，只把沿途计数各加 1：**a:3、b:2、d:2**（图中三个虚线圈）。仍是 12 个结点。

**第 18 页：插入 TID 500 的 a, b, e, g。** root → a 存在 → **a:4**；a → b 存在 → **b:3**（两处虚线圈）；b 的子结点只有 d，没有 e → 在 b 下新建 e:1，再在其下新建 g:1。新 e 结点接入 e 的 node-link 链，新 g 结点接入 g 的链。现在共 14 个结点。

**第 19 页：最终的 FP-tree**（去掉了动画圈）：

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

**头表与 node-link 链（按课件画的链顺序）：**

| Item | node-link 链上的结点（括号内为从根到该结点的路径） | 计数之和 = 支持度 |
|---|---|---|
| a | a:4 (a) | 4 |
| b | b:3 (a-b) → b:1 (b) | 3 + 1 = 4 |
| d | d:2 (a-b-d) → d:1 (b-d) | 2 + 1 = 3 |
| e | e:1 (a-b-d-e) → e:1 (a-b-e) → e:1 (b-d-e) | 1 + 1 + 1 = 3 |
| f | f:1 (a-b-d-e-f) → f:1 (a-f) → f:1 (b-d-e-f) | 1 + 1 + 1 = 3 |
| g | g:1 (a-b-d-e-f-g) → g:1 (a-b-e-g) → g:1 (a-f-g) | 1 + 1 + 1 = 3 |

**自检**：每个项在树中所有结点的计数之和，正好等于它在 Step 1 中的频率（a 4, b 4, d 3, e 3, f 3, g 3）✓。原因：每条含 x 的事务在插入时恰好让**一个** x 结点的计数加 1。一般地：

$$
\text{sup}(x)=\sum_{v\in\text{node-link}(x)}\text{count}(v)
$$

!!! info "直观理解：FP-tree 为什么不丢信息"
    每条事务的有序频繁项序列，都对应树中一条从根出发的路径；结点计数记录"有多少条事务走过这里"。5 条事务里，100 和 400 共用前缀 a-b-d，100、400、500 共用前缀 a-b，100、200、400、500 共用前缀 a，所以 20 个项出现只需要 14 个结点。只要树在手，任何项集的支持度都能从树上算出来，挖频繁项集再也不需要原数据库。

!!! warning "易错点"
    - **只有"从根开始完全相同的前缀"才能共享**。TID 300 以 b 开头，即使 a 下面已有 b，也必须在 root 下新开 b:1。
    - 共享前缀时**沿途每个结点都要加 1**（第 17 页一次加了 a、b、d 三个结点）。
    - 一个项的支持度是它**所有**结点计数之和（b = 3 + 1 = 4），不是第一个结点的计数。
    - 补充：node-link 链里结点的先后顺序（课件把 TID 500 新建的 e、g 结点画在链的中间，原论文是接在链尾）**不影响**任何结果，考试画出"同名结点被串起来"即可。

!!! tip "考点"
    几乎每年都考"Construct the FP-tree"。画图要点：(1) 根结点写 root；(2) 每个结点写 item:count；(3) 必须画头表 (Item / Head of node-link)，并用箭头把同名结点串起来；(4) 头表的行顺序 = 全局排序顺序。英文描述：*"Scan the database the second time. For each transaction, insert its sorted frequent items into the tree as a path from the root: if a prefix already exists, increase the counts of the nodes along the shared prefix by 1; otherwise create new nodes with count 1 and link them to the node-links of the corresponding items."*

## Step 3：为每个项构造条件 FP-tree { #sec-1-step3-conditional-trees }

### Slide 20 · 进入 Step 3：构造条件 FP-tree { #s20 }

![L03 Slide 20](../assets/slides/L03/s020.jpg){ .slide loading=lazy }

四步总览，"Step 3" 被圈出：*From the FP-tree above, construct the FP-conditional tree for each item (or itemset).* 从这里开始进入挖掘阶段（FP-growth）。"(or itemset)" 的意思是：在递归时，条件 FP-tree 还可以针对一个**项集**（如 {e, g}）来构造，见 [Slide 50](#s50)。本例中每棵条件树都很小，不需要第二层递归。

### Slides 21–22 · 最终的 FP-tree 与头表 { #s21 }
<span id="s22"></span>

![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21–22 页原图（逐步展示）"
    ![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }
    ![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

- **第 21 页**：与 [Slide 19](#s19) 完全相同（事务表 + 头表 + 最终 FP-tree），作为 Step 3 的起点。
- **第 22 页**：把事务表删掉，只留下头表和 FP-tree。含义：**建好树之后，原数据库就不再需要了**，后面所有计算只用这棵树。

**挖掘顺序**：从头表的**最下面**往上处理，即 g → f → e → d → b → a（频率最低的先处理）。

!!! info "直观理解：为什么从下往上、每个项只看它上面的部分"
    把所有频繁项集按"其中排得最靠后的项"分类：含 g 的；含 f 但不含 g 的；含 e 但不含 f、g 的；……；只含 a 的。这几类互不重叠，合起来覆盖全部频繁项集。
    处理 g 时，沿 node-link 找到所有 g 结点，取它们**上方**的路径，就得到所有含 g 的事务（只看频繁项）；处理 f 时只取 f 结点上方的路径，路径里自然不会出现排在 f 后面的 g，于是"含 f 也含 g"的项集不会被重复计算（它们已在处理 g 时找到）。这就是**分而治之 (divide-and-conquer)**：每个频繁项集恰好被找到一次。

### Slides 23–26 · 条件 FP-tree on “g” { #s23 }
<span id="s24"></span><span id="s25"></span><span id="s26"></span>

![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 23–26 页原图（逐步展示）"
    ![L03 Slide 23](../assets/slides/L03/s023.jpg){ .slide loading=lazy }
    ![L03 Slide 24](../assets/slides/L03/s024.jpg){ .slide loading=lazy }
    ![L03 Slide 25](../assets/slides/L03/s025.jpg){ .slide loading=lazy }
    ![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

!!! abstract "通用方法：对项 x 构造条件 FP-tree 的五步（本页起反复使用）"
    1. **沿 node-link 找到所有 x 结点**（从头表 x 行的指针出发）。
    2. **对每个 x 结点，取从根到它的路径**（前缀路径 prefix path），并把路径上**每个结点的计数都改成这个 x 结点的计数**。课件把 x 本身也写进去，记成形如 (a:1, b:1, …, x:1) 的元组。
    3. **数频率**：把所有元组里同一项的计数加起来，得 Item–Frequency 表。其中 x 自己的频率 = sup({x})；其他项 y 的频率 = sup({x, y})。
    4. **筛选并重排**：只保留频率 ≥ 阈值的项，并按"在这张表里的频率"降序（并列按字母序）重排每个元组。课件把筛选后的结果称为 x 的**条件模式基 (conditional pattern base)**。
    5. **建条件 FP-tree**：把筛选后的元组**去掉 x 本身**，像 Step 2 一样插入一棵新树，并配上头表。这棵树就是 "Cond. FP-tree on x"，旁边的橙色数字是 sup({x})。

**第 23 页：第一个 g 结点。** 头表中的 g 被圈出，标题 "Cond. FP-tree on "g""。沿 g 的头指针找到第一个 g 结点：最左边路径最底部的 g:1。从根到它的路径是 a:4 → b:3 → d:2 → e:1 → f:1 → g:1（全部被虚线圈出）。g 的计数 "1" 被红圈圈出，表示**整条路径的计数都按 1 记**。记下第一个元组：

$$
(a{:}1,\ b{:}1,\ d{:}1,\ e{:}1,\ f{:}1,\ g{:}1)
$$

为什么不能写 a:4、b:3、d:2？因为 a:4 表示有 4 条事务经过 a，但其中只有 1 条事务继续走到这个 g 结点（就是 TID 100）。我们关心的是"和 g 一起出现"的次数，所以只能算 1。

**第 24 页：第二个 g 结点。** 沿 node-link 到下一个 g：中间分支 a:4 → b:3 → e:1 → g:1 中的 g:1（对应 TID 500）。圈出 a:4、b:3、e:1、g:1，红圈在 g 的计数 1 上。第二个元组：(a:1, b:1, e:1, g:1)。

**第 25 页：第三个 g 结点，并数频率。** 下一个 g：a:4 → f:1 → g:1 中的 g:1（对应 TID 200），元组 (a:1, f:1, g:1)。三个元组开头的 a:1 都被虚线圈出，说明 a 的频率是 1+1+1 = 3。完整的 Item–Frequency 表：

| Item | 在三个元组中的计数 | Frequency | 含义 |
|---|---|---|---|
| a | 1 + 1 + 1 | 3 | = sup({a, g}) |
| b | 1 + 1 + 0 | 2 | = sup({b, g}) |
| d | 1 + 0 + 0 | 1 | = sup({d, g}) |
| e | 1 + 1 + 0 | 2 | = sup({e, g}) |
| f | 1 + 0 + 1 | 2 | = sup({f, g}) |
| g | 1 + 1 + 1 | 3 | = sup({g}) |

与课件完全一致。可以回原数据库验证：b 和 g 同时出现在 TID 100、500，正好 2 次 ✓。

**第 26 页：筛选、建条件树。** "Threshold = 3" 被圈出，表中 a 的 3 和 g 的 3 被圈出：只有 a、g 达到阈值，b、d、e、f 被删掉。每个元组只保留 a 和 g，得到

```text
{ (a:1, g:1),
  (a:1, g:1),
  (a:1, g:1) }     ← 课件标注为 conditional pattern base of "g"
```

新的频率表：a 3, g 3（并列，按字母序 a 在前）。去掉 g 本身后，三个元组都只剩 a:1，插入新树得到 **root → a:3**，头表只有一行 a。标题旁出现橙色数字 **3** = sup({g})。

**由此得到的频繁项集**：{g}（支持度 3），以及树里的 a 和 g 组合出的 {a, g}（支持度 3，取 a:3 的计数）。具体怎么"读"见 [Slide 45](#s45)。

!!! info "补充：课件记法与教科书记法的区别"
    教科书（Han 等）中，g 的条件模式基写成"前缀路径（不含 g 本身）+ 计数"，即 {abdef:1, abe:1, af:1}，且指的是**筛选前**的路径集合。本课程的写法把 g 也写进每个元组，并把**筛选后**的集合叫作 conditional pattern base。两种写法本质相同。考试按本课程（课件和官方答案）的写法最稳妥：写出全部元组、频率表、筛选后的元组，再画条件树。

!!! warning "易错点"
    - 前缀路径上的计数一律改成**该 x 结点的计数**（这里都是 1）。最常见的错误是照抄 a:4、b:3。
    - 前缀路径只**向上**取到根，绝不包括 x 结点下面的结点。
    - 条件树里**不包含 x 本身**：g 的条件树是 root → a:3，不是 root → a:3 → g:3。

### Slides 27–30 · 条件 FP-tree on “f” { #s27 }
<span id="s28"></span><span id="s29"></span><span id="s30"></span>

![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

??? abstract "查看第 27–30 页原图（逐步展示）"
    ![L03 Slide 27](../assets/slides/L03/s027.jpg){ .slide loading=lazy }
    ![L03 Slide 28](../assets/slides/L03/s028.jpg){ .slide loading=lazy }
    ![L03 Slide 29](../assets/slides/L03/s029.jpg){ .slide loading=lazy }
    ![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

**第 27 页：第一个 f 结点。** 头表中的 f 被圈出。f 链上的第一个结点是最左路径上的 f:1，从根到它：a:4 → b:3 → d:2 → e:1 → f:1（圈出），红圈在 f 的计数 1 上。元组：(a:1, b:1, d:1, e:1, f:1)。注意：f 下面的 g:1 **不**包括在内（只取上方）。

**第 28 页：第二个 f 结点。** a:4 下面的 f:1，路径 a:4 → f:1，元组 (a:1, f:1)。

**第 29 页：第三个 f 结点，并数频率。** 右侧分支 b:1 → d:1 → e:1 → f:1（四个结点被圈出），元组 (b:1, d:1, e:1, f:1)。前两个元组中的 a:1 被圈出（a 的频率为 2）。频率表：

| Item | 计数 | Frequency |
|---|---|---|
| a | 1 + 1 + 0 | 2 |
| b | 1 + 0 + 1 | 2 |
| d | 1 + 0 + 1 | 2 |
| e | 1 + 0 + 1 | 2 |
| f | 1 + 1 + 1 | 3 |
| g | 0 | 0 |

g 的频率是 0：所有 f 结点的前缀路径里都没有 g（g 排在 f 后面，只会出现在 f 的**下方**）。课件特意列出 g = 0，正好印证了 [Slides 21–22](#s21) 的"只看上方"。

**第 30 页：筛选，条件树为空。** 阈值 3 被圈出，只有 f 的频率 3 达标（被圈出），a、b、d、e 都只有 2，全部删掉。筛选后：{ (f:1), (f:1), (f:1) }，频率表只剩 f 3。去掉 f 本身后什么都不剩，所以条件 FP-tree **只有一个 root**（空树）。橙色数字 **3** = sup({f})。

**结论**：只得到 {f}（支持度 3），没有任何包含 f 的 2-项集（且不含 g，含 g 的已在上一步处理）。验证：{a, f} 只在 TID 100、200 出现，支持度 2 < 3 ✓。

### Slides 31–32 · 条件 FP-tree on “e” { #s31 }
<span id="s32"></span>

![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

??? abstract "查看第 31–32 页原图（逐步展示）"
    ![L03 Slide 31](../assets/slides/L03/s031.jpg){ .slide loading=lazy }
    ![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

**第 31 页：一次性列出 e 的三条前缀路径并数频率。** 头表中的 e 被圈出。e 链上有 3 个结点，每个计数都是 1：

| e 结点 | 从根到它的路径 | 元组 |
|---|---|---|
| 第 1 个 | a:4 → b:3 → d:2 → e:1 | (a:1, b:1, d:1, e:1) |
| 第 2 个 | a:4 → b:3 → e:1 | (a:1, b:1, e:1) |
| 第 3 个 | b:1 → d:1 → e:1 | (b:1, d:1, e:1) |

频率表：a = 1+1+0 = **2**，b = 1+1+1 = **3**，d = 1+0+1 = **2**，e = **3**，f = **0**，g = **0**（f、g 都在 e 的下方）。与课件一致。

**第 32 页：筛选与建树。** 阈值 3 被圈出，b 的 3 和 e 的 3 被圈出。只保留 b、e（b、e 并列 3，按字母序 b 在前）：{ (b:1, e:1), (b:1, e:1), (b:1, e:1) }，新表 b 3, e 3。去掉 e 后三个元组都是 b:1，建树得 **root → b:3**，头表一行 b。橙色数字 **3** = sup({e})。

**结论**：{e}:3，{b, e}:3。验证：b、e 同时出现在 TID 100、300、500 ✓；{a, e} 只在 100、500，支持度 2 ✓；{d, e} 只在 100、300，支持度 2 ✓。

### Slides 33–34 · 条件 FP-tree on “d” { #s33 }
<span id="s34"></span>

![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 33–34 页原图（逐步展示）"
    ![L03 Slide 33](../assets/slides/L03/s033.jpg){ .slide loading=lazy }
    ![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

**第 33 页：d 的前缀路径。** 头表中的 d 被圈出。d 链上有 2 个结点：

- **d:2**（路径 a:4 → b:3 → d:2）：计数是 **2**，所以整条路径都改成 2，元组 **(a:2, b:2, d:2)**。这是本例第一次出现计数不为 1 的前缀路径：TID 100 和 400 都经过这个 d 结点。
- **d:1**（路径 b:1 → d:1）：元组 (b:1, d:1)（TID 300）。

频率表：a = **2**，b = 2+1 = **3**，d = 2+1 = **3**，e = f = g = **0**。

**第 34 页：筛选与建树。** 阈值圈出，b 3、d 3 圈出（中间画了等号表示两者相等）。删掉 a（2 < 3）：{ (b:2, d:2), (b:1, d:1) }，新表 b 3, d 3。去掉 d 后插入 b:2、b:1 → 合并为 **root → b:3**。橙色数字 **3** = sup({d})。

**结论**：{d}:3，{b, d}:3。验证：b、d 同时出现在 TID 100、300、400 ✓；{a, d} 在 100、400，支持度 2 ✓。

!!! warning "易错点"
    d:2 的前缀路径要写成 (a:2, b:2, d:2)，**不是** (a:4, b:3, d:2)，也不是 (a:1, b:1, d:1)。前缀路径上的计数 = 这个 d 结点的计数。

### Slides 35–36 · 条件 FP-tree on “b” { #s35 }
<span id="s36"></span>

![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }
    ![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

**第 35 页：b 的前缀路径。** 头表中的 b 被圈出。b 链上有 2 个结点：

- **b:3**（路径 a:4 → b:3）：元组 **(a:3, b:3)**（TID 100、400、500）。
- **b:1**（直接挂在 root 下）：前缀为空，元组只有 **(b:1)**（TID 300）。

频率表：a = **3**，b = 3+1 = **4**，d = e = f = g = **0**。

**第 36 页：筛选、重排与建树。** a 3 和 b 4 都 ≥ 3，都保留。注意新频率表的顺序是 **b 4, a 3**：按"在这张表里的频率"降序，b（4）排在 a（3）前面。所以元组被**重排**为 { (b:3, a:3), (b:1) }。去掉 b 后插入 a:3（第二个元组去掉 b 后为空，不插入任何东西），得到 **root → a:3**。橙色数字 **4** = sup({b})。

**结论**：{b}:4，{a, b}:3。验证：a、b 同时出现在 TID 100、400、500 ✓。

!!! warning "易错点：条件树内部要按条件频率重新排序"
    第 36 页把 (a:3, b:3) 写成 (b:3, a:3)，说明本课程在条件模式基里会**按该表中的频率重新降序排列**（并列按字母序），而**不是**沿用全局顺序。本例中条件树都只有一个项，看不出区别；但在 2020 Final Q1 的 {b} 条件 FP-tree 中，头表顺序是 g, f, a, d（条件频率 g 9 > f 8 > a 6 = d 6），和全局顺序（f 28 > g 19 > d 14 > a 13）完全不同。2019、2022 官方答案也是这样写的，例如 (h:2, q:2) ⇒ (q:2, h:2)。多项的条件树一定要按条件频率排序再插入。

### Slides 37–38 · 条件 FP-tree on “a” { #s37 }
<span id="s38"></span>

![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }
    ![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

**第 37 页**：头表中的 a 被圈出。a 只有一个结点 a:4，直接挂在 root 下，前缀为空，元组 **(a:4)**。频率表：a = **4**，其余全是 0。

**第 38 页**：阈值圈出，a 的 4 圈出。筛选后 { (a:4) }，新表 a 4。去掉 a 后为空，条件 FP-tree **只有 root**。橙色数字 **4** = sup({a})。

**结论**：只得到 {a}:4。头表中第一个项（全局最频繁的项）的条件树**一定为空**，因为它的结点都直接挂在 root 下，上方没有任何项。

!!! abstract "本页小结：六棵条件 FP-tree 一览（Step 3 全部结果）"
    | 项 x | 前缀路径（课件记法） | 频率表 | 保留的项 | 条件 FP-tree | sup(x) |
    |---|---|---|---|---|---|
    | g | (a:1,b:1,d:1,e:1,f:1,g:1), (a:1,b:1,e:1,g:1), (a:1,f:1,g:1) | a3 b2 d1 e2 f2 g3 | a, g | root → a:3 | 3 |
    | f | (a:1,b:1,d:1,e:1,f:1), (a:1,f:1), (b:1,d:1,e:1,f:1) | a2 b2 d2 e2 f3 g0 | f | 空（只有 root） | 3 |
    | e | (a:1,b:1,d:1,e:1), (a:1,b:1,e:1), (b:1,d:1,e:1) | a2 b3 d2 e3 f0 g0 | b, e | root → b:3 | 3 |
    | d | (a:2,b:2,d:2), (b:1,d:1) | a2 b3 d3 e0 f0 g0 | b, d | root → b:3 | 3 |
    | b | (a:3,b:3), (b:1) | a3 b4 d0 e0 f0 g0 | b, a | root → a:3 | 4 |
    | a | (a:4) | a4 其余 0 | a | 空（只有 root） | 4 |

!!! tip "考点：官方答案的标准格式"
    历年官方答案（2019、2022）对每个项都写成下面的样子，照着写最安全（以 g 为例）：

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

### Slide 39 · 进入 Step 4：确定频繁模式 { #s39 }

![L03 Slide 39](../assets/slides/L03/s039.jpg){ .slide loading=lazy }

四步总览，"Step 4" 被圈出：*Determine the frequent patterns*。下面把 Step 3 得到的 6 棵条件 FP-tree 汇总，并从中读出所有频繁项集。

### Slides 40–44 · 六棵条件 FP-tree 汇总（逐步展示） { #s40 }
<span id="s41"></span><span id="s42"></span><span id="s43"></span><span id="s44"></span>

![L03 Slide 44](../assets/slides/L03/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 40–44 页原图（逐步展示）"
    ![L03 Slide 40](../assets/slides/L03/s040.jpg){ .slide loading=lazy }
    ![L03 Slide 41](../assets/slides/L03/s041.jpg){ .slide loading=lazy }
    ![L03 Slide 42](../assets/slides/L03/s042.jpg){ .slide loading=lazy }
    ![L03 Slide 43](../assets/slides/L03/s043.jpg){ .slide loading=lazy }
    ![L03 Slide 44](../assets/slides/L03/s044.jpg){ .slide loading=lazy }

这 5 页是同一个动画，把 Step 3 的结果按处理顺序逐个摆出来。每个粉色标签 "Cond. FP-tree on "x"" 旁的橙色数字是 **sup({x})**：

- **第 40 页**：只出现标签 "Cond. FP-tree on "g"" 3。
- **第 41 页**：g 的条件树出现：头表 (Item: a) + root → a:3。随后出现 "Cond. FP-tree on "f"" 3 及其条件树（**只有 root**），以及 "Cond. FP-tree on "e"" 3 的标签。
- **第 42 页**：e 的条件树出现：头表 (b) + root → b:3；右上角出现 "Cond. FP-tree on "d"" 3 的标签。
- **第 43 页**：d 的条件树出现：头表 (b) + root → b:3；出现 "Cond. FP-tree on "b"" 4 的标签。
- **第 44 页**：b 的条件树出现：头表 (a) + root → a:3；最后是 "Cond. FP-tree on "a"" 4，条件树只有 root。

汇总：

| 条件项 | 支持度（橙色数字） | 条件 FP-tree |
|---|---|---|
| g | 3 | root → a:3 |
| f | 3 | 只有 root（空） |
| e | 3 | root → b:3 |
| d | 3 | root → b:3 |
| b | 4 | root → a:3 |
| a | 4 | 只有 root（空） |

### Slide 45 · 由条件 FP-tree 生成频繁项集 { #s45 }

![L03 Slide 45](../assets/slides/L03/s045.jpg){ .slide loading=lazy }

**这一页在说什么**：在每棵条件树旁加了两个绿色文本框，说明"什么时候输出哪个项集"（关键项集被虚线圈出）：

| 条件 FP-tree | 1. Before generating this cond. tree, we generate | 2. After generating this cond. tree, we generate |
|---|---|---|
| on "g"（3） | {g} (support = 3) | {a, g} (support = 3) |
| on "f"（3） | {f} (support = 3) | we do not generate any itemset |
| on "e"（3） | {e} (support = 3) | {b, e} (support = 3) |
| on "d"（3） | {d} (support = 3) | {b, d} (support = 3) |
| on "b"（4） | {b} (support = 4) | {a, b} (support = 3) |
| on "a"（4） | {a} (support = 4) | we do not generate any itemset |

**规则解释**：

1. **"Before"**：处理项 x 时，x 本身的支持度 sup({x}) ≥ 阈值（它在头表里就说明它频繁），所以**先输出 {x}**。
2. **"After"**：建好 x 的条件 FP-tree 后，树中的每个结点 y:c 表示"y 和 x 一起出现 c 次"，于是输出 {y, x}，支持度 c。若条件树为空（f、a），就不再输出。
    - g 的树 root → a:3 ⇒ {a, g}:3；
    - e 的树 root → b:3 ⇒ {b, e}:3；
    - d 的树 root → b:3 ⇒ {b, d}:3；
    - b 的树 root → a:3 ⇒ {a, b}:3。

（本例每棵条件树最多只有一个结点。如果条件树是多个结点的单路径，或者有分叉，就要用 [Slide 50](#s50) 的"组合"或"递归"规则。）

**最终答案（共 10 个频繁项集）：**

| 大小 | 频繁项集 : 支持度 |
|---|---|
| 1-项集 | {a}:4，{b}:4，{d}:3，{e}:3，{f}:3，{g}:3 |
| 2-项集 | {a, b}:3，{a, g}:3，{b, d}:3，{b, e}:3 |
| 3-项集及以上 | 无 |

!!! example "手算核对：直接数全部 15 个 2-项集的支持度"
    | 2-项集 | 包含它的 TID | 支持度 | 频繁？ | 在哪张频率表里出现 |
    |---|---|---|---|---|
    | a, b | 100, 400, 500 | 3 | ✓ | b 的表中 a = 3 |
    | a, d | 100, 400 | 2 | ✗ | d 的表中 a = 2 |
    | a, e | 100, 500 | 2 | ✗ | e 的表中 a = 2 |
    | a, f | 100, 200 | 2 | ✗ | f 的表中 a = 2 |
    | a, g | 100, 200, 500 | 3 | ✓ | g 的表中 a = 3 |
    | b, d | 100, 300, 400 | 3 | ✓ | d 的表中 b = 3 |
    | b, e | 100, 300, 500 | 3 | ✓ | e 的表中 b = 3 |
    | b, f | 100, 300 | 2 | ✗ | f 的表中 b = 2 |
    | b, g | 100, 500 | 2 | ✗ | g 的表中 b = 2 |
    | d, e | 100, 300 | 2 | ✗ | e 的表中 d = 2 |
    | d, f | 100, 300 | 2 | ✗ | f 的表中 d = 2 |
    | d, g | 100 | 1 | ✗ | g 的表中 d = 1 |
    | e, f | 100, 300 | 2 | ✗ | f 的表中 e = 2 |
    | e, g | 100, 500 | 2 | ✗ | g 的表中 e = 2 |
    | f, g | 100, 200 | 2 | ✗ | g 的表中 f = 2 |

    结论：(1) 正好 4 个频繁 2-项集，与 FP-growth 的结果一致；(2) Step 3 各频率表中的 15 个"非自身"数字，**一一对应**这 15 个 2-项集的支持度，印证了"条件模式基里 y 的频率 = sup({x, y})"；(3) 3-项集：由 Apriori 性质，任何频繁 3-项集的三个 2-子集都必须频繁，而 {a, b}、{a, g}、{b, d}、{b, e} 中找不到三个两两组合都频繁的项，所以没有频繁 3-项集。课件结果完全正确。

!!! tip "考点"
    - 最后一定要**汇总列出所有频繁项集**。官方答案（2019、2022）按处理顺序写成 "Freq itemsets = {{g}, {a,g}, {f}, {e}, {b,e}, {d}, {b,d}, {b}, {a,b}, {a}}" 这种形式；建议同时写上支持度（如 {a,g}:3），信息更完整。
    - 题目若说 "draw all (conditional) FP-trees"（2019 Final），空条件树也要画出来（只画一个 root），并标注条件项集和它的支持度。

!!! warning "易错点"
    - 条件树为空**不代表**没有输出：{f}、{a} 本身仍是频繁项集，在 "Before" 阶段已经输出。
    - {y, x} 的支持度取**条件树中 y 结点的计数**（如 {a, b} 取 a:3 的 3），而不是 sup({x})（b 的 4）。

## FP-tree 的复杂度与性质 { #sec-1-complexity }

### Slide 46 · 复杂度 (Complexity) { #s46 }

![L03 Slide 46](../assets/slides/L03/s046.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Complexity in building FP-tree**：建 FP-tree 需要 **two scans of the transactions DB（扫描两次事务数据库）**：
    1. *Collect frequent items*：第 1 次扫描，数每个项的频率，确定频繁项及其顺序（Step 1）；
    2. *Construct the FP-tree*：第 2 次扫描，把每条事务的有序频繁项插入树（Step 2）。
- **Cost to insert one transaction**：插入一条事务的代价 = *Number of frequent items in this transaction*（该事务中频繁项的个数）。

!!! note "前置知识：复杂度记号 O(·)"
    O(n) 表示"运行步数随 n 至多线性增长"，忽略常数因子。比如"插入代价为 $O(\lvert t'\rvert)$"意思是：插入事务 t 所需步数和它的频繁项个数 $\lvert t'\rvert$ 成正比。

**为什么插入代价等于频繁项个数**：插入时从 root 出发，每处理一个项就向下走一层（找到已有子结点并加 1，或新建子结点），所以 $\lvert t'\rvert$ 个项正好走 $\lvert t'\rvert$ 步。本例：

| TID | 频繁项个数（插入步数） | 新建结点数 |
|---|---|---|
| 100 | 6 | 6 |
| 200 | 3 | 2 |
| 300 | 4 | 4 |
| 400 | 3 | 0 |
| 500 | 4 | 2 |
| 合计 | 20 | 14 |

所以第 2 次扫描的总插入代价是 $\sum_t\lvert t'\rvert=20$ 步；第 1 次扫描读了全部 25 个项。（补充：严格来说，每条事务还要先把频繁项排序，代价 $O(\lvert t'\rvert\log\lvert t'\rvert)$；在每层查找子结点若用哈希表则为 O(1)。课件只看主项。）

!!! tip "考点"
    *"What is the complexity of building an FP-tree?"* → *"It needs only two scans of the database: the first scan collects the frequent items (and their frequencies); the second scan constructs the FP-tree. The cost of inserting a transaction is proportional to the number of frequent items in that transaction."*

### Slide 47 · FP-tree 的大小 (Size of the FP-tree) { #s47 }

![L03 Slide 47](../assets/slides/L03/s047.jpg){ .slide loading=lazy }

**这一页在说什么**：*The size of the FP-tree is bounded by the overall occurrences of the frequent items in the database.* FP-tree 的结点数不超过数据库中频繁项的总出现次数。

$$
\#\text{nodes}(\text{FP-tree})\le\sum_{t\in D}\lvert t'\rvert
$$

其中 $t'$ 是事务 t 中的频繁项。

**为什么**：每条事务 t 插入时最多新建 $\lvert t'\rvert$ 个结点（前缀能共享时更少），所以全部结点数 ≤ 所有事务的 $\lvert t'\rvert$ 之和。

**本例验证**：右边 = $6+3+4+3+4=20$，实际结点数（不计 root）= 14 ≤ 20 ✓。等号成立的最坏情况是任何两条事务都没有公共前缀（例如它们的第一个项各不相同）。

### Slide 48 · 树的高度 (Height of the Tree) { #s48 }

![L03 Slide 48](../assets/slides/L03/s048.jpg){ .slide loading=lazy }

**这一页在说什么**：*The height of the tree is bounded by the maximum number of frequent items in any transaction in the database.* 树高不超过单条事务中频繁项个数的最大值。

$$
\text{height}(\text{FP-tree})\le\max_{t\in D}\lvert t'\rvert
$$

**为什么**：树中每条从根出发的路径都是某条事务的有序频繁项序列（或其前缀），而一条事务的序列长度就是 $\lvert t'\rvert$，所以任何路径都不会比最长的那条事务更长。

**本例验证**：$\max\{6,3,4,3,4\}=6$（TID 100）；实际最长路径 root → a → b → d → e → f → g 有 6 条边，高度 = 6，恰好取到上界。

!!! info "直观理解：这两个上界有什么用"
    - 大小上界保证 FP-tree **不会比（删掉不频繁项后的）数据库更大**，所以通常能放进内存。
    - 高度上界保证挖掘时沿 node-link 向上取前缀路径的代价不大：每条前缀路径最多 $\max\lvert t'\rvert$ 个结点。


!!! quote "2026 课上老师补充（12 Sept）：FP-tree 的术语与树高"
    老师板书（p.11）：

    - **header table**（头表）
    - **horizontal link**（"横向链接"）：老师对 node-link 的叫法。头表中每个项有一条链，把树里所有同名结点**横着**串起来（课件图中的虚线箭头）。
    - **depth / height of the tree ⇒ max. # of freq. items in a trans.**（树的深度 / 高度 ⇒ 单笔交易中频繁项个数的最大值）
    - {a, b, d, e, f, g}: 1
    - {a, b, d}: 1

    **解释**：后两行是本章例子中 TID 100 和 TID 400 的**有序频繁项**（[Slides 9–12](#s9)）。每笔交易插入 FP-tree 时，正好走出一条从根往下的路径，路径长度 = 这笔交易的频繁项个数。TID 100 有 6 个频繁项（a, b, d, e, f, g），是所有交易里最多的，所以树高不超过 6，这就是本页 "The height of the tree is bounded by the maximum number of frequent items in any transaction" 的含义。TID 400 只有 3 个频繁项，它的路径 a→b→d 与 TID 100 共用前缀。

### Slide 49 · 压缩性 (Compression) { #s49 }

![L03 Slide 49](../assets/slides/L03/s049.jpg){ .slide loading=lazy }

**这一页在说什么**：一个思考题——*With respect to the total number of items stored, is FP-tree more compressed compared with the original databases?* 就"存储的项的总个数"而言，FP-tree 是否比原数据库更紧凑？

**答案与分析**（课件未给出答案，以下为最合理的答法，（推测）与课堂讲解一致）：

- **从"存储的项的个数"来看：是的，FP-tree 不会比原数据库多，通常少得多。** 因为
    1. 不频繁项被删掉了：原数据库 25 个项 → 只剩 20 个频繁项出现；
    2. 共享前缀只存一次：20 个频繁项出现 → 只需 14 个结点。

    即 $14\le20\le25$。一般地：结点数 ≤ 频繁项出现总次数 ≤ 原数据库项的总出现次数。
- **但并不总是"严格"更小**：最坏情况下（所有项都频繁，且事务之间没有任何公共前缀），结点数 = 原数据库项的总数，没有压缩。
- **补充：若按实际内存（字节）算，未必更省**：每个结点除了项名，还要存 count、父指针、子指针、node-link 指针，所以前缀共享很少时，FP-tree 占用的字节甚至可能比原数据库更多。

!!! tip "考点"
    英文答法：*"Yes, in terms of the number of items stored. The number of nodes in the FP-tree is at most the total number of occurrences of frequent items in the database, which is at most the total number of items in the original database, because infrequent items are removed and transactions sharing a common prefix share the same path. In the worst case (no common prefixes) there is no compression, and since each node also stores a count and several pointers, the FP-tree may not save memory in bytes."*

## FP-growth 算法细节 { #sec-1-fp-growth-algorithm }

### Slide 50 · FP-growth(Tree, α) 伪代码 { #s50 }

![L03 Slide 50](../assets/slides/L03/s050.jpg){ .slide loading=lazy }

**这一页在说什么**：把 Step 3–4 写成一个**递归过程** Procedure FP-growth(Tree, α)，其中 Tree 是当前的（条件）FP-tree，α 是当前的"条件项集"（后缀）。最初调用 FP-growth(FP-tree, null)，即 α 为空集（EX02 的题面就写成 "Apply the algorithm of FP-growth(T, NULL)"）。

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

!!! note "前置知识：递归 (recursion)"
    递归 = 一个过程在执行中**调用它自己**去解决一个更小的同类问题，直到遇到可以直接解决的**基本情况 (base case)**。这里：
    - 更小的问题：在条件 FP-tree $\text{Tree}_\beta$ 上找"包含 β 的频繁项集"；条件树总比原树小。
    - 基本情况：树为空（不再调用），或树是单路径（直接用组合枚举输出，不再递归）。

!!! note "前置知识：组合与子集个数"
    一条单路径上有 k 个结点，从中选出若干个（至少 1 个）组成"组合 (combination)"，共有 $2^k-1$ 种（每个结点"选/不选"两种可能，减去全都不选的 1 种）。例如 k = 2 的路径 a:3 → b:2，组合为 {a}、{b}、{a, b}，共 $2^2-1=3$ 种。

**逐行解释：**

- **单路径分支 (if)**：如果 Tree 只是一条链（没有分叉），那么链上任意几个结点的组合 β 都和 α 一起出现过，**支持度 = β 中结点计数的最小值**（因为这几个项同时出现的次数，受限于其中最少的那个：路径越往下，计数只会越小或相等）。直接把所有 $2^k-1$ 个 β ∪ α 输出即可，不必再建条件树。
- **一般分支 (else)**：对头表中的每个项 $a_i$（实际做法：从头表最下面往上）：
    1. 输出 $\beta=a_i\cup\alpha$，支持度 = $a_i$.support（头表中 $a_i$ 所有结点计数之和）——这就是 [Slide 45](#s45) 的 "Before"；
    2. 构造 β 的条件模式基和条件 FP-tree $\text{Tree}_\beta$（即 [Slides 23–38](#s23) 的五步法）；
    3. 若 $\text{Tree}_\beta$ 非空，递归调用 FP-growth($\text{Tree}_\beta$, β)——这就是 [Slide 45](#s45) 的 "After"。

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
    共输出 10 个项集，与 [Slide 45](#s45) 完全一致。

!!! example "补充例 1（自拟）：单路径上有 2 个结点时的"组合"规则"
    数据库（阈值 2）：T1 = a, b, c；T2 = a, b, c；T3 = a, b；T4 = a, c。

    - Step 1：a 4，b 3，c 3 → 顺序 a, b, c（b、c 并列按字母序）。
    - Step 2：T1、T2 建出 a:2 → b:2 → c:2；T3 使 a:3、b:3；T4 使 a:4，并在 a 下新建 c:1。树为 root → a:4，a 的孩子 b:3（其下 c:2）和 c:1。
    - 处理 c：前缀路径 (a:2, b:2, c:2)、(a:1, c:1)；频率 a 3、b 2、c 3，全部 ≥ 2；条件树为 **root → a:3 → b:2（单路径）**。
    - FP-growth($\text{Tree}_c$, {c}) 走单路径分支，3 个组合：
        - β = {a}：{a, c}，支持度 3；
        - β = {b}：{b, c}，支持度 2；
        - β = {a, b}：{a, b, c}，支持度 min(3, 2) = 2。
    - 处理 b：前缀 (a:3, b:3) → 条件树 root → a:3 → {a, b}:3。处理 a：条件树为空。
    - 全部频繁项集：{a}:4，{b}:3，{c}:3，{a, b}:3，{a, c}:3，{b, c}:2，{a, b, c}:2。直接数验证：{a, b, c} 只在 T1、T2 中 → 2 ✓；{a, c} 在 T1、T2、T4 中 → 3 ✓。

!!! example "补充例 2（自拟）：条件树有分叉时需要再递归一层"
    数据库（阈值 2）：T1 = a, b, d；T2 = a, c, d；T3 = a, b, c, d；T4 = a, b；T5 = b, c。

    - Step 1：a 4，b 4，c 3，d 3 → 顺序 a, b, c, d。
    - Step 2 的 FP-tree：

    ```text
    root
    ├── a:4
    │   ├── b:3
    │   │   ├── d:1        (T1)
    │   │   └── c:1        (T3)
    │   │       └── d:1
    │   └── c:1            (T2)
    │       └── d:1
    └── b:1                (T5)
        └── c:1
    ```

    - 处理 d（输出 {d}:3）：三条前缀路径 (a:1, b:1, d:1)、(a:1, b:1, c:1, d:1)、(a:1, c:1, d:1)；频率 a 3、b 2、c 2、d 3，全部 ≥ 2。按条件频率排序 a, b, c 后插入，去掉 d，得到**有分叉**的条件树 $\text{Tree}_{d}$：root → a:3，a 下有 b:2（其下 c:1）和 c:1。
    - 调用 FP-growth($\text{Tree}_{d}$, {d})：不是单路径 → else 分支，头表 a 3、b 2、c 2，从下往上：
        - c：输出 {c, d}:2（c 的两个结点 1 + 1）；在 $\text{Tree}_{d}$ 中 c 的前缀路径 (a:1, b:1, c:1)、(a:1, c:1)，频率 a 2、b 1、c 2 → 删 b → $\text{Tree}_{cd}$ = root → a:2 → 递归后输出 {a, c, d}:2。
        - b：输出 {b, d}:2；前缀 (a:2, b:2) → $\text{Tree}_{bd}$ = root → a:2 → 输出 {a, b, d}:2。
        - a：输出 {a, d}:3；前缀为空 → 不递归。
    - 含 d 的频繁项集：{d}:3，{c, d}:2，{a, c, d}:2，{b, d}:2，{a, b, d}:2，{a, d}:3。验证：{b, c, d} 只在 T3 中出现（支持度 1），确实在 $\text{Tree}_{cd}$ 那一步因 b 频率为 1 被删掉 ✓。

    这就是 Step 3 里 "(or itemset)" 的含义：第二层的条件树是针对**项集** {c, d}、{b, d} 构造的。2020 Final Q1 正是从一棵有分叉的 {b} 条件树开始，要求继续这样递归。

!!! warning "易错点"
    - 单路径分支中，支持度取**所选结点计数的最小值**，不是求和，也不是整条路径最底部结点的计数（除非选中了它）。因为计数沿路径向下不会增加，这个最小值就等于所选结点中最靠下那个的计数。
    - "combination" 指**非空**组合，共 $2^k-1$ 个；别漏掉多结点的组合（如 {a, b, c}）。
    - else 分支中输出 $a_i\cup\alpha$ 时，支持度是 $a_i$ 在**当前树**里所有结点计数之和（即条件支持度），不是它在原数据库里的支持度。
    - 递归时 α 会越变越大：在 $\text{Tree}_{\{d\}}$ 里处理 c 得到的 β 是 {c, d}，而不是 {c}。

!!! tip "考点"
    - 典型题：*"Apply FP-growth(T, NULL) on the given FP-tree and generate all the conditional FP-trees. What are the frequent patterns generated?"*（EX02）；*"Continue to generate all conditional FP-trees starting from the conditional FP-tree on {b}"*（2020 Final）。答题时每棵条件树都要标出"条件项集 + 其支持度"。
    - 改造题（2026 HW1、历年 HW）：如何改 FP-growth 求闭项集 (closed itemsets) / Top-K 等。前提是先吃透这页伪代码中"输出模式"和"递归"的位置。
    - 英文概括：*"FP-growth is a divide-and-conquer, pattern-growth method. For each frequent item (from the bottom of the header table), it outputs the item (appended to the current suffix), builds the item's conditional pattern base and conditional FP-tree, and recursively mines the conditional FP-tree. If a tree consists of a single path, all combinations of the nodes on the path are output directly, with support equal to the minimum count among the chosen nodes."*


!!! quote "2026 课上老师补充（12 Sept）：单路径条件 FP-tree 怎么一次输出所有模式"
    老师用两个**假想**的条件树（不是课件例子里的数据）演示本页伪代码的 "if Tree contains a single path P" 分支。阈值 = 3。

    **例 1**：Cond. FP-tree on "g"，方框里写 **14**（即 {g} 的支持度为 14）。头表 a, b；树为 root — a:7 — b:5（红字 "single path"）。

    - **Step 1**：{g}:14（处理 g 时先输出它自己，对应伪代码 else 分支中的 "generate pattern β = a_i ∪ α"）
    - **Step 2**：
        - (a) to enumerate all poss. itemsets from {a, b}（列出路径上结点的所有非空组合）
        - (b) to append item "g" to each poss. itemset（每个组合都加上后缀 g，g 用红笔写）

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
    - 按 size 分组逐行列出，可以保证不漏组合。

!!! quote "2026 课上老师补充（12 Sept）：条件 FP-tree 不是单路径时——继续递归"
    老师给出另一棵假想的 Cond. FP-tree on "g"，方框为 **14**，阈值 = 3：

    ```text
                   root
            /        |        \
         a:10       b:2       c:1
         /   \       |
      b:6    c:1    c:1
       |
      c:3
    ```

    头表 a, b, c（node-link：a → a:10；b → b:6 → b:2；c → c:3 → c:1 → c:1 → c:1）。红字 "✗ single path"：根有三个孩子，不是单路径，必须走伪代码的 **else 分支**，对头表中每个项（从下往上：c、b、a）分别建更深一层的条件树。

    老师用编号 ①–⑦ 的固定模板建每棵条件树（与 Ex 2 相同）：① 条件模式基（前缀路径，写成**包含**条件项的集合）② 统计频率 ③ 去掉不频繁项 ④ 按频率降序排序 ⑤ 被条件化的项集的支持度（蓝框）⑥ 划掉条件项后的路径 ⑦ 画出条件树。

    **Cond. FP-tree on {c, g}**，⑤ = **6**（c 的 4 个结点 3 + 1 + 1 + 1）

    - ① {a, b, c}:3 ; {a, c}:1 ; {b, c}:1 ; {c}:1
    - ② / ③ item | freq：a 4，b 4，c 6（都 ≥ 3，全部保留）
    - ④ c 6，a 4，b 4（a、b 同为 4，按字母序 a 在前）
    - ⑥ {a, b}:3 ; {a}:1 ; {b}:1 ; { }:1（c 用绿笔划掉）
    - ⑦ 头表 a, b；树：root → a:4 → b:3，以及 root → b:1（node-link b:3 → b:1）

    这棵树仍然不是单路径（根有 a、b 两个孩子），所以还要再递归一层：

    **Cond. FP-tree on {b, c, g}**，⑤ = **4**（b:3 + b:1）

    - ① {a, b}:3 ; {b}:1
    - ② / ③ a 3，b 4
    - ④ b 4，a 3
    - ⑥ {a}:3 ; { }:1
    - ⑦ 头表 a；树：root — a:3（单路径）

    之后三页只写了标题："Cond FP-tree on {a, c, g}"、"Cond. FP-tree on {b, g}"、"Cond. FP-tree on {a, g}"，内容空白。

    **本站按同样方法补全剩余结果**（板书没有写出）：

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

<span class="src src-ex26">2026 课堂练习（16 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slides 21–22](#s21)、[Slides 23–26](#s23)、[Slides 40–44](#s40)、[Slide 45](#s45)、[Slide 50](#s50)

历年同题：历年课堂练习 EX02 Q1（2019，题目逐字相同，参考解答的 11 个频繁模式完全相同）。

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
    **思路**：直接套用 [Slide 50](#s50) 的 FP-growth(Tree, α)，初始 α = NULL（空集）。官方第一句："The given tree does NOT contain a single path"（根有 f、c、b 三个孩子），所以走 else 分支：对头表中每个项，从**最下面往上**（a → b → c → f）依次处理。

    **老师的答题模板**（红笔编号，每棵条件树都按这 7 步写）：

    | 步骤 | 内容 |
    |---|---|
    | ① | 条件模式基：每条前缀路径写成**含条件项**的集合，计数 = 该条件项结点的计数 |
    | ② | 统计各项频率 |
    | ③ | 去掉频率 < 3 的项 |
    | ④ | 按频率降序排序 |
    | ⑤ | 被条件化的项集的支持度（蓝框） |
    | ⑥ | 把条件项划掉后的（排好序的）路径 |
    | ⑦ | 画出条件 FP-tree（含头表） |

    右侧绿笔再写两个输出：**①** = 建树**之前**输出的模式（β = 当前项 ∪ α，及其支持度），对应 [Slide 45](#s45) 的 "Before generating this cond. tree"；**②** = 若条件树是单路径，由路径组合输出的模式；没有则写 ✗。

    **先读出各项支持度（node-link 上计数相加）**：f = 10；c = 3 + 6 = 9；b = 4 + 4 = 8；a = 3 + 4 = 7。

    ---

    **(1) Cond. FP-tree on {a}**，⑤ support = **7**。绿笔：① {a}:7；② ✗（不是单路径，要递归）。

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

    红字 "✗ single path"：c:7 下有两个孩子，不是单路径，于是调用 FP-growth(Tree_a, {a})，在这棵树的头表上从下往上处理 f、b、c：

    - **(1.1) Cond. FP-tree on {f, a}**，⑤ = **3**。绿笔 ① {f, a}:3。
        - ① {c, f}:3　② / ③ / ④ c 3，f 3　⑥ {c, ~~f~~}:3　⑦ root — c:3（单路径）
        - 绿笔 ②：单路径上只有 c:3 一个结点，组合 {c}，输出 **{f, a, c}:3**
    - **(1.2) Cond. FP-tree on {b, a}**，support = **4**。绿笔 ① {b, a}:4。
        - b:4 的前缀是 c:7 中属于它的那部分，计数为 4 → 树 root — c:4（单路径）
        - 绿笔 ②：输出 **{b, a, c}:4**
    - **(1.3) Cond. FP-tree on {c, a}**，support = **7**。绿笔 ① {c, a}:7。
        - c:7 直接挂在根下，前缀为空 → 树只有 root（空）→ 绿笔 ② ✗

    ---

    **(2) Cond. FP-tree on {b}**，support = **8**。绿笔 ① {b}:8。

    - 前缀路径：b:4（c:6 的孩子）往上是 c，得 {c, b}:4；b:4（根的孩子）前缀为空。
    - c 的频率 4 ≥ 3 → 树 root — c:4（单路径）
    - 绿笔 ②：输出 **{b, c}:4**

    **(3) Cond. FP-tree on {c}**，support = **9**。绿笔 ① {c}:9。

    - 前缀路径：c:3（f:10 的孩子）往上是 f，得 {f, c}:3；c:6（根的孩子）前缀为空。
    - f 的频率 3 ≥ 3 → 树 root — f:3（单路径）
    - 绿笔 ②：输出 **{c, f}:3**

    **(4) Cond. FP-tree on {f}**，support = **10**。绿笔 ① {f}:10。

    - f:10 是根的孩子，前缀为空 → 树只有 root → 绿笔 ② ✗

    ---

    **最终答案（官方）**：

    freq. patterns = { {a}:7, {f, a}:3, {f, a, c}:3, {b, a}:4, {b, a, c}:4, {c, a}:7, {b}:8, {b, c}:4, {c}:9, {c, f}:3, {f}:10 }

    共 11 个频繁模式。2019 版参考解答写作 a, af, afc, ab, abc, ac, b, bc, c, cf, f，内容相同。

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

<span class="src src-hw26">2026 HW1 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)、[Slides 9–12](#s9)、[Slides 14–19](#s14)、[Slides 23–26](#s23)、[Slide 45](#s45)、[Slide 50](#s50)、[L02 Slide 9](L02-association-rules.md#s9)、[L19 Slide 2](L19-advanced-topics.md#s2)

历年同题：历年作业 HW1 Q4 (A04)。题目、数据、官方解答与今年完全相同；下面的伪代码采用历年版排印更清楚的写法（差异已注明）。

!!! note "前置知识：闭项集 (closed itemset) 与极大频繁项集 (maximal frequent itemset)"
    2026 课件只在 [L19 Slide 2](L19-advanced-topics.md#s2) 提到"如何表示频繁项集（如 maximal frequent itemsets）"，没有展开讲；但**闭项集是 2026 HW1 Q2 的考点**，必须掌握。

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

    - 课件 [Slide 50](#s50) 原本要输出路径上**所有组合**（$2^k-1$ 个）。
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

    **读伪代码时注意（排印说明）**：

    - 2026 版 PDF 在两处 "If ∄ …" 都印成了 "If ∃ …"。按插入逻辑和下面的官方演示（A:3 正是**因为存在** DA:3 而**不**插入），应读作 ∄（不存在）；历年版 (A04) 的同一份解答印的就是 ∄。
    - main 第 3 步中的 "If (β∪α).count ≥ thr" 指当前处理的 $I_B$ 的支持度。
    - A、B、thr 是全局变量，只在最开始初始化一次，递归调用时不清空。
    - 2026 版把 Tree_β 印成了 "Tree_I2"，二者是同一棵条件树。

    **整个流程一句话概括**：else 分支照常生成 $\beta=a_i\cup\alpha$，但先放进候选集 **B**（它是否闭，要等更长的项集都找到才知道）；单路径分支用 segment 直接生成"可能闭"的长项集并放进结果集 **A**；最后 main 按项集**从大到小**检查 B 中每个项集：A 里没有支持度相同的超集，它就是闭的；再用第 K 大的支持度过滤。

    ---

    **(a)(ii) 官方演示（K = 2）**

    **Step 1：数频率并排序**（[Slides 9–12](#s9)）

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

    **Illustration**（官方原文，配逐步解释）：We process the headers B, C, D and A in order.（根有 A、B 两个孩子，不是单路径，走 else 分支，头表从下往上处理。）

    - **处理 B**：官方 "When processing item B, we first generate pattern β = (B:1) and put it into B. Along the conditional FP-tree of β, we have no segments and thus we generate nothing in A. At this moment, A = {} and B = {B:1}."
        - 解释：B:1 直接挂在根下，前缀路径为空，条件树为空，所以 A 中什么也不加。
    - **处理 C**：官方 "When processing item C, we first generate pattern β = (C:2) and put it into B. Along the conditional FP-tree of β, which is a single path D-A-root, we have only one segment, i.e., D-A, with the corresponding support equal to 3. Thus, we generate pattern (CDA:2) and put it into A. At this moment, A = {CDA:2} and B = {C:2, B:1}."
        - 解释：C:2 的前缀路径是 A、D，计数取 C 的 2，条件模式基为 {(A:2, D:2)}，条件树是单路径 root → A:2 → D:2。A、D 计数相同，构成**一段**，最深结点是 D，β = {D, A}，生成 β ∪ {C} = {C, D, A}，支持度 = min = 2。（官方原文说这一段 support 为 3，是原 FP-tree 上 A、D 结点的计数；在 C 的条件树中两者都是 2，所以生成的是 CDA:2，与官方结果一致。）此时 A 为空，不存在超集，thr = 1，2 ≥ 1，插入 A。
    - **处理 D**：官方 "When processing item D, we first generate pattern β = (D:3) and put it into B. Along the conditional FP-tree of β, which is a single path A-root, we have only one segment, i.e., A, with the corresponding support equal to 3. Thus, we generate pattern (DA:3) and put it into A. At this moment, A = {DA:3, CDA:2} and B = {D:3, C:2, B:1}."
        - 解释：D:3 的前缀是 A，条件树 root → A:3，一段 {A}，生成 {D, A}:3。A 中的 CDA:2 虽是 DA 的超集，但支持度不同（2 ≠ 3），所以 DA:3 可能是闭的，插入。
    - **处理 A**：官方 "When processing item A, we first generate pattern β = (A:3) and put it into B. Along the conditional FP-tree of β, which is a single path root, we have no segments. At this moment, A = {DA:3, CDA:2} and B = {A:3, D:3, C:2, B:1}."
        - 解释：A:3 挂在根下，条件树为空。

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

<span class="src src-hwpast">历年作业 HW1 Q3 (A03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[L02 Slide 9](L02-association-rules.md#s9)、[Slide 5](#s5)、[Slides 14–19](#s14)、[Slides 23–26](#s23)、[Slide 50](#s50)、[L19 Slide 2](L19-advanced-topics.md#s2)

⚠️ 2026 课件仅简单提及，优先级较低：极大频繁项集 (maximal) 只在 [L19 Slide 2](L19-advanced-topics.md#s2) 出现过一次。但闭项集是 2026 HW1 Q2 的考点，本题 (a)(c) 中闭项集的部分值得练（概念补课见上一题 [HW26-1-Q2](#HW26-1-Q2) 的"前置知识"）。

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

    （题干示例中 {I<sub>2</sub>} 先说 frequency 5，F<sub>c</sub> 里却写成 4，是原题笔误，不影响作答。）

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
    - 缺点 2：闭项集只是一种压缩表示，用户想知道某个项集的支持度还得自己推。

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

    读法提示：单路径分支中 "an itemset I in A" 指 β∪α 的**超集** I（HW26-1-Q2 的同类伪代码写全了："β∪α is a subset of I"）。"β ← a set of nodes N to the root" 指从 N 到根路径上的全部结点。这个结构与 [HW26-1-Q2](#HW26-1-Q2) 的伪代码相同，只是没有 Top-K 的阈值 thr，改用固定支持度阈值 2。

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

<span class="src src-hwpast">历年作业 HW1 Q5 (A05)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 5](#s5)、[Slides 9–12](#s9)、[Slides 14–19](#s14)、[Slides 23–26](#s23)、[Slide 45](#s45)、[Slide 50](#s50)、[L02 Slides 16–17](L02-association-rules.md#s16)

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
| 主要代价 | 候选太多、反复扫库 | 建树与递归构造条件树（补充：树需能放入内存） |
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
11. 建树是 **two scans**，不要被 Slide 4 的 "once" 误导。

**七、与其他章节 / 作业的联系**

- **L02 关联规则**：同一个问题的另一种解法；删除不频繁项的依据就是 L02 的 Property 2（[L02 Slide 25](L02-association-rules.md#s25)）；用 FP-growth 求出频繁项集后，生成关联规则 (X ⇒ Y，看置信度) 的方法与 L02 相同。
- **作业与考试**：2026 HW1 和历年 HW 都考"改造 FP-growth"（求闭项集 / Top-K），要求理解伪代码中"何时输出模式、何时递归"；2020 Final 考"从条件 FP-tree 反推原 FP-tree"，需要熟悉"项的支持度 = node-link 计数和"、"条件树中根的孩子计数之和 ≤ 条件项集的支持度"等性质。后者的差值来自过滤后变空的前缀路径：本章 b 的条件树 root → a:3，而 sup({b}) = 4，因为 (b:1) 去掉 b 后为空；2020 题中则恰好相等，9 + 4 = 13。
