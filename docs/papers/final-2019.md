# 历年 Final 2019 真题精讲

2019-12-13 线上开卷 · 2 小时 · 10 题 × 20 分。

**题目总览**

| 题号 | 分值 | 考点 | 知识点 |
|---|---|---|---|
| [Q1](#q1) | 20 | Apriori + 关联规则（80%） | [L01 关联规则挖掘](../lectures/L01-association-rules.md) |
| [Q2](#q2) | 20 | FP-growth 全过程 | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q3(a)](#q3a) | 20 中的一部分 | sigmoid 单神经元训练 | [L09 神经网络](../lectures/L09-neural-network.md) |
| [Q3(b)](#q3b) | 20 中的一部分 | 集成投票反推属性 | [L07 分类](../lectures/L07-classification.md)、[L18 高级专题](../lectures/L18-advanced-topics.md) |
| [Q4(a)](#q4a) | 20 中的一部分 | 树状图信息是否足够 | [L03 聚类](../lectures/L03-clustering.md) |
| [Q4(b)](#q4b) | 20 中的一部分 | 3-NN 分类（欧氏距离） | [L07 分类](../lectures/L07-classification.md) |
| [Q5](#q5) | 20 | GRU 在 t = 3 的前向传播与误差 | [L10 循环神经网络](../lectures/L10-rnn.md) |
| [Q7(b)](#q7b) | 20 中的一部分 | Hoeffding tree：ε、分裂条件、Gain(Race)、是否分裂 | [L13 其他数据流模型](../lectures/L13-other-data-stream.md)、[L07 分类](../lectures/L07-classification.md) |
| [Q8(a)](#q8a) | 20 中的一部分 | 由物化视图推 COUNT / AVG | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q8(b)](#q8b) | 20 中的一部分 | SVM：为什么改成最小化 $w_1^2+w_2^2$，约束个数 | [L08 支持向量机](../lectures/L08-svm.md) |
| [Q9(a)](#q9a) | 20 中的一部分 | ID3 vs CART 反例 | [L07 分类](../lectures/L07-classification.md) |
| [Q9(b)](#q9b) | 20 中的一部分 | 熵子空间聚类（阈值 2.0） | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q10](#q10) | 20 | Space-Saving 滑动窗口误差 | [L12 数据流](../lectures/L12-data-stream.md) |

---

## Q1 · Apriori 求大项集与关联规则 (20 分) { #q1 }

<span class="src src-final">历年 Final 2019 Q1</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L01 关联规则挖掘](../lectures/L01-association-rules.md)

!!! question "题目（原文）"
    **Q1 (20 Marks)**

    (a) Given the following transactions and the support threshold = 2. Assume that the game names are sorted in lexicographic ordering (or alphabetical ordering).

    | AngryBird | CandyCrush | ClashOfClans | DespicableMe | PuzzleAndDragons | WalkBand |
    |:-:|:-:|:-:|:-:|:-:|:-:|
    | 1 | 1 | 1 | 0 | 0 | 1 |
    | 1 | 1 | 0 | 1 | 0 | 0 |
    | 1 | 0 | 1 | 0 | 1 | 0 |
    | 0 | 1 | 0 | 1 | 0 | 0 |
    | 0 | 0 | 1 | 1 | 1 | 0 |
    | 0 | 0 | 1 | 1 | 1 | 0 |
    | 1 | 0 | 0 | 0 | 1 | 0 |

    Follow the steps of the Apriori Algorithm and deduce L1, C2, L2, C3, L3, C4, … until all the large itemsets are discovered. Please show the steps and list all large itemsets.

    (b) Find all association rules where the support threshold is 2 and the confidence threshold is 80%. You just need to list all association rules in the form of "X → Y" where X is an itemset of any size and Y is a single item only.

??? success "分步解析与答案"

    **Step 0：把表格翻译成交易**

    每行一笔交易，记作 T1–T7。缩写：AB = AngryBird，CC = CandyCrush，CoC = ClashOfClans，DM = DespicableMe，PD = PuzzleAndDragons，WB = WalkBand。字典序中 CandyCrush < ClashOfClans。

    | 交易 | 包含的项 |
    |---|---|
    | T1 | AB, CC, CoC, WB |
    | T2 | AB, CC, DM |
    | T3 | AB, CoC, PD |
    | T4 | CC, DM |
    | T5 | CoC, DM, PD |
    | T6 | CoC, DM, PD |
    | T7 | AB, PD |

    **Step 1：L1**（数每一列的 1）

    | Item | 出现在哪些交易 | Count |
    |---|---|---|
    | AngryBird | T1, T2, T3, T7 | 4 |
    | CandyCrush | T1, T2, T4 | 3 |
    | ClashOfClans | T1, T3, T5, T6 | 4 |
    | DespicableMe | T2, T4, T5, T6 | 4 |
    | PuzzleAndDragons | T3, T5, T6, T7 | 4 |
    | WalkBand | T1 | 1 |

    WalkBand 只有 1 < 2，淘汰：

    L1 = {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons}}

    **Step 2：生成 L2**

    *Join + Prune*：L1 两两组合，共 $\binom{5}{2}=10$ 个。每个候选的 1-子集都在 L1 中，无可剪：

    C2 = {{AB, CC}, {AB, CoC}, {AB, DM}, {AB, PD}, {CC, CoC}, {CC, DM}, {CC, PD}, {CoC, DM}, {CoC, PD}, {DM, PD}}

    *Counting step*：对照 Step 0 的交易表数每个候选的支持度。

    | C2 候选 | 出现在哪些交易 | 支持度 | ≥ 2？ |
    |---|---|---|---|
    | {AB, CC} | T1, T2 | 2 | ✓ |
    | {AB, CoC} | T1, T3 | 2 | ✓ |
    | {AB, DM} | T2 | 1 | ✗ |
    | {AB, PD} | T3, T7 | 2 | ✓ |
    | {CC, CoC} | T1 | 1 | ✗ |
    | {CC, DM} | T2, T4 | 2 | ✓ |
    | {CC, PD} | 无 | 0 | ✗ |
    | {CoC, DM} | T5, T6 | 2 | ✓ |
    | {CoC, PD} | T3, T5, T6 | 3 | ✓ |
    | {DM, PD} | T5, T6 | 2 | ✓ |

    L2 = {{AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons}, {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons}}

    **Step 3：生成 L3**

    *Join step*：L2 中第 1 项相同的 2-项集两两连接。

    - 以 AB 开头：{AB, CC}、{AB, CoC}、{AB, PD}，两两连接得 {AB, CC, CoC}、{AB, CC, PD}、{AB, CoC, PD}。
    - 以 CC 开头：只有 {CC, DM}，没有配对。
    - 以 CoC 开头：{CoC, DM}、{CoC, PD}，连接得 {CoC, DM, PD}。
    - 以 DM 开头：只有 {DM, PD}，没有配对。

    C3（Join 之后）= {{AngryBird, CandyCrush, ClashOfClans}, {AngryBird, CandyCrush, PuzzleAndDragons}, {AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Prune step*：候选的每个 2-子集都必须在 L2 中，有一个不在就删除。

    | 候选 | 2-子集 | 结果 |
    |---|---|---|
    | {AB, CC, CoC} | {AB, CC} ✓，{AB, CoC} ✓，{CC, CoC} ✗ | 删除 |
    | {AB, CC, PD} | {AB, CC} ✓，{AB, PD} ✓，{CC, PD} ✗ | 删除 |
    | {AB, CoC, PD} | {AB, CoC} ✓，{AB, PD} ✓，{CoC, PD} ✓ | 保留 |
    | {CoC, DM, PD} | {CoC, DM} ✓，{CoC, PD} ✓，{DM, PD} ✓ | 保留 |

    C3（Prune 之后）= {{AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Counting step*：{AB, CoC, PD} 只出现在 T3，支持度 1 < 2，删除。{CoC, DM, PD} 出现在 T5、T6，支持度 2，保留。

    L3 = {{ClashOfClans, DespicableMe, PuzzleAndDragons}}

    **Step 4：C4**

    L3 只有一个 3-项集，没有可连接的另一个 3-项集，C4 = ∅，算法结束。

    **(a) 答案**

    Large itemsets = L1 ∪ L2 ∪ L3 =
    {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons},
    {AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons},
    {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons},
    {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    共 5 + 7 + 1 = 13 个大项集。

    **(b) 关联规则**

    规则 $X\Rightarrow Y$ 的支持度是 $\text{sup}(X\cup Y)$，置信度是

    $$
    \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
    $$

    支持度 ≥ 2 要求 $X\cup Y$ 是大项集。Y 只能是单项，所以在每个大小 ≥ 2 的大项集里轮流把一个项放到右边，其余项作 X。分母 $\text{sup}(X)$ 取 Step 1、Step 2 的计数：sup(AB) = 4，sup(CC) = 3，sup(CoC) = sup(DM) = sup(PD) = 4，sup({CoC, DM}) = 2，sup({CoC, PD}) = 3，sup({DM, PD}) = 2。

    | 大项集（支持度） | 规则 | 置信度 | ≥ 80%？ |
    |---|---|---|---|
    | {AB, CC} (2) | AB → CC | 2/4 = 50% | ✗ |
    | | CC → AB | 2/3 = 66.7% | ✗ |
    | {AB, CoC} (2) | AB → CoC | 2/4 = 50% | ✗ |
    | | CoC → AB | 2/4 = 50% | ✗ |
    | {AB, PD} (2) | AB → PD | 2/4 = 50% | ✗ |
    | | PD → AB | 2/4 = 50% | ✗ |
    | {CC, DM} (2) | CC → DM | 2/3 = 66.7% | ✗ |
    | | DM → CC | 2/4 = 50% | ✗ |
    | {CoC, DM} (2) | CoC → DM | 2/4 = 50% | ✗ |
    | | DM → CoC | 2/4 = 50% | ✗ |
    | {CoC, PD} (3) | CoC → PD | 3/4 = 75% | ✗ |
    | | PD → CoC | 3/4 = 75% | ✗ |
    | {DM, PD} (2) | DM → PD | 2/4 = 50% | ✗ |
    | | PD → DM | 2/4 = 50% | ✗ |
    | {CoC, DM, PD} (2) | {CoC, DM} → PD | 2/2 = 100% | ✓ |
    | | {CoC, PD} → DM | 2/3 = 66.7% | ✗ |
    | | {DM, PD} → CoC | 2/2 = 100% | ✓ |

    只有两条规则置信度 ≥ 80%。

    **最终答案（官方）**：

    - {ClashOfClans, DespicableMe} → PuzzleAndDragons
    - {DespicableMe, PuzzleAndDragons} → ClashOfClans

---

## Q2 · FP-growth 求全部频繁项集 (20 分) { #q2 }

<span class="src src-final">历年 Final 2019 Q2</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L02 FP-树](../lectures/L02-fp-tree.md)

!!! question "题目（原文）"
    **Q2 (20 Marks)**

    Given the following transactions and the support threshold = 2.

    | TID | Items bought |
    |---|---|
    | 1 | c, m |
    | 2 | b, d, f |
    | 3 | a, d, f |
    | 4 | e, f |
    | 5 | f, h |
    | 6 | b, d |
    | 7 | a, l |
    | 8 | c, g |
    | 9 | c, k |
    | 10 | f, n, o |
    | 11 | b, c, d, p |
    | 12 | f, j, q |
    | 13 | c, i |
    | 14 | a, d |

    Follow the steps of the FP-growth algorithm to find all frequent itemsets. Please draw all (conditional) FP-trees generated in the algorithm (e.g., all conditional FP-trees containing single paths). Please show the steps and list all frequent itemsets.

??? success "分步解析与答案"
    **Step 1：数每个项的频率**

    | Item | a | b | c | d | e | f | g | h | i | j | k | l | m | n | o | p | q |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Freq | 3 | 3 | 5 | 5 | 1 | 6 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |

    阈值是 2，频繁项只有 a 3、b 3、c 5、d 5、f 6，其余项频率都是 1，删去。

    **Step 2：排序**：按频率降序 f 6、c 5、d 5、a 3、b 3，同频按字母序（c 在 d 前，a 在 b 前）→ **f, c, d, a, b**

    **Step 3：每笔交易的有序频繁项**（删不频繁项，按 f, c, d, a, b 排序）

    | TID | Items bought | (ordered) freq items |
    |---|---|---|
    | 1 | c, m | c |
    | 2 | b, d, f | f, d, b |
    | 3 | a, d, f | f, d, a |
    | 4 | e, f | f |
    | 5 | f, h | f |
    | 6 | b, d | d, b |
    | 7 | a, l | a |
    | 8 | c, g | c |
    | 9 | c, k | c |
    | 10 | f, n, o | f |
    | 11 | b, c, d, p | c, d, b |
    | 12 | f, j, q | f |
    | 13 | c, i | c |
    | 14 | a, d | d, a |

    **Step 4：逐条插入，构造 FP-tree**

    每笔交易的有序频繁项从 root 往下插入，与已有路径前缀相同就沿路径走并把结点计数加 1，否则新开分支。按第一个项分组：

    | 第一个项 | 交易（有序频繁项） | 得到的分支 |
    |---|---|---|
    | c | 1, 8, 9, 13（c），11（c, d, b） | c:5 → d:1 → b:1 |
    | f | 4, 5, 10, 12（f），2（f, d, b），3（f, d, a） | f:6 → d:2 → b:1 和 a:1 |
    | d | 6（d, b），14（d, a） | d:2 → b:1 和 a:1 |
    | a | 7（a） | a:1 |

    FP-tree：

    ```text
    root
    ├── c:5
    │   └── d:1
    │       └── b:1
    ├── f:6
    │   └── d:2
    │       ├── b:1
    │       └── a:1
    ├── d:2
    │   ├── a:1
    │   └── b:1
    └── a:1
    ```

    Header table：

    | Item | node-link 依次连接的节点 |
    |---|---|
    | f | f:6 |
    | c | c:5 |
    | d | d:1（在 c 下）→ d:2（在 f 下）→ d:2（root 的孩子） |
    | a | a:1（在 f–d 下）→ a:1（在 root–d 下）→ a:1（root 的孩子） |
    | b | b:1（在 c–d 下）→ b:1（在 f–d 下）→ b:1（在 root–d 下） |

    **Step 5：从 header table 最底部开始，逐个构造条件 FP-tree**（处理顺序 b → a → d → c → f）

    每个项：沿 node-link 收集条件模式基（路径上各结点计数改成该项结点的计数）→ 数频率，删次数 < 2 的项 → 建条件 FP-tree → 输出 {该项}，以及条件树中每个组合加上该项。

    *(1) Conditional FP-tree on "b"*，count(b) = 3

    | b 所在的路径（模式基） | 只保留频繁项 |
    |---|---|
    | (c:1, d:1, b:1) | (b:1, d:1) |
    | (f:1, d:1, b:1) | (b:1, d:1) |
    | (d:1, b:1) | (b:1, d:1) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    f 1、c 1 < 2 删去，只保留 b 3、d 3。三条路径去掉 b 后都只剩 d，合成 d:3。条件 FP-tree：

    ```text
    root
    └── d:3          header table: d → d:3
    ```

    建树之前输出 {b}:3。条件树只有 d:3，加上 b 得 **{b, d}:3**。

    *(2) Conditional FP-tree on "a"*，count(a) = 3

    | a 所在的路径 | 只保留频繁项 |
    |---|---|
    | (f:1, d:1, a:1) | (a:1, d:1) |
    | (d:1, a:1) | (a:1, d:1) |
    | (a:1) | (a:1) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 0 | 2 | 3 | 0 |

    f 1 < 2 删去，只保留 a 3、d 2。去掉 a 后前两条路径合成 d:2，第三条为空。条件 FP-tree：

    ```text
    root
    └── d:2          header table: d → d:2
    ```

    输出 {a}:3 和 **{a, d}:2**。

    *(3) Conditional FP-tree on "d"*，count(d) = 5

    | d 所在的路径 | 只保留频繁项 |
    |---|---|
    | (c:1, d:1) | (d:1) |
    | (f:2, d:2) | (d:2, f:2) |
    | (d:2) | (d:2) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 2 | 1 | 5 | 0 | 0 |

    c 1 < 2 删去，只保留 d 5、f 2。去掉 d 后只有 f:2 一个结点。条件 FP-tree：

    ```text
    root
    └── f:2          header table: f → f:2
    ```

    输出 {d}:5 和 **{d, f}:2**。

    *(4) Conditional FP-tree on "c"*，count(c) = 5：唯一的 c 结点 c:5 直接挂在 root 下，前缀为空，模式基 (c:5) ⇒ (c:5)，频率表只有 c 5。条件树只有 root（空树），输出 {c}:5。

    *(5) Conditional FP-tree on "f"*，count(f) = 6：f:6 同样直接挂在 root 下，(f:6) ⇒ (f:6)，条件树只有 root，输出 {f}:6。

    **最终答案（官方）**

    Freq itemsets = {{b}, {b, d}, {a}, {a, d}, {d}, {d, f}, {c}, {f}}

    带上支持度：{f}:6，{c}:5，{d}:5，{a}:3，{b}:3，{b, d}:3，{a, d}:2，{d, f}:2，共 8 个。

---

## Q3 · 单个神经元训练 + 决策树集成推理 (20 分) { #q3 }

### (a) 单个神经元 + sigmoid：逐条训练 5 个样本 { #q3a }

<span class="src src-final">历年 Final 2019 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L09 神经网络](../lectures/L09-neural-network.md)

!!! question "题目（原文）"
    **Q3 (20 Marks)**

    (a) Consider the following table with three attributes where "No. of Phones" and "No. of Laptops" are input attributes and "Buy_NintendoSwtich" is the target attribute. Each tuple corresponds to a customer. An attribute "Record ID" denotes the ID of each record.

    | Record ID | No. of Phones | No. of Laptops | Buy_ NintendoSwtich |
    |---|---|---|---|
    | 1 | 0 | 0 | No |
    | 2 | 0 | 1 | No |
    | 3 | 1 | 0 | No |
    | 4 | 1 | 1 | Yes |

    (i) Rewrite the above table such that values "Yes" and "No" in attribute "Buy_NintendoSwtich" are mapped to values 1 and 0, respectively.

    (ii) Consider a neural network containing a single neuron where x1 = "No. of Phones", x2 = "No. of Laptops" and y = "Buy_NintendoSwtich".

    [Figure: "input" with $x_1$ —($w_1$)→ and $x_2$ —($w_2$)→ into an oval labelled "Neuron", one arrow out to "output" $y$.]

    Initially, we set the values of w1, w2 and b to be 0.1 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.5.
    Suppose we adopt the sigmoid function as an activation function.
    Please try to train the neural network with five instances by the following inputs in the given sequence and the answer in Part (a)(i).

    1. (x1, x2) = (0, 0)
    2. (x1, x2) = (0, 1)
    3. (x1, x2) = (1, 0)
    4. (x1, x2) = (1, 1)
    5. (x1, x2) = (0, 0)

    What are the values of w1, w2 and b after **each** of these five instances is processed? Please show each answer up to 4 decimal places.

??? success "分步解析与答案"
    **(i) 改写表格**：Yes → 1，No → 0

    | No. of Phones | No. of Laptops | Buy_NintendoSwtich |
    |---|---|---|
    | 0 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 0 | 0 |
    | 1 | 1 | 1 |

    **(ii) 用到的公式**

    $$
    net=w_1x_1+w_2x_2+b,\qquad y=\frac{1}{1+e^{-net}}
    $$

    $$
    w_1\leftarrow w_1+\alpha(d-y)x_1,\qquad w_2\leftarrow w_2+\alpha(d-y)x_2,\qquad b\leftarrow b+\alpha(d-y)
    $$

    $d$ 为 (i) 表中的期望输出。每个样本先前向算 $net$ 和 $y$，再算修正量 $\alpha(d-y)$ 更新参数，下一个样本用更新后的值。每步保留 4 位小数。

    **Iteration 1**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=0.1$，$w_1=0.1$，$w_2=0.1$

    - $net=0\times 0.1+0\times 0.1+0.1=0.1$
    - $y=1/(1+e^{-0.1})=1/1.9048=0.5250$
    - 修正量 $\alpha(d-y)=0.5\times(0-0.5250)=-0.2625$
    - $w_1=0.1+(-0.2625)\times 0=0.1$
    - $w_2=0.1+(-0.2625)\times 0=0.1$
    - $b=0.1+(-0.2625)=-0.1625$

    **Iteration 2**：$(x_1,x_2,d)=(0,1,0)$，当前 $b=-0.1625$，$w_1=0.1$，$w_2=0.1$

    - $net=0\times 0.1+1\times 0.1+(-0.1625)=-0.0625$
    - $y=1/(1+e^{0.0625})=1/2.0645=0.4844$
    - 修正量 $=0.5\times(0-0.4844)=-0.2422$
    - $w_1=0.1+(-0.2422)\times 0=0.1$
    - $w_2=0.1+(-0.2422)\times 1=-0.1422$
    - $b=-0.1625+(-0.2422)=-0.4047$

    **Iteration 3**：$(x_1,x_2,d)=(1,0,0)$，当前 $b=-0.4047$，$w_1=0.1$，$w_2=-0.1422$

    - $net=1\times 0.1+0\times(-0.1422)+(-0.4047)=-0.3047$
    - $y=1/(1+e^{0.3047})=1/2.3562=0.4244$
    - 修正量 $=0.5\times(0-0.4244)=-0.2122$
    - $w_1=0.1+(-0.2122)\times 1=-0.1122$
    - $w_2=-0.1422+(-0.2122)\times 0=-0.1422$
    - $b=-0.4047+(-0.2122)=-0.6169$

    **Iteration 4**：$(x_1,x_2,d)=(1,1,1)$，当前 $b=-0.6169$，$w_1=-0.1122$，$w_2=-0.1422$

    - $net=1\times(-0.1122)+1\times(-0.1422)+(-0.6169)=-0.8713$
    - $y=1/(1+e^{0.8713})=1/3.3900=0.2950$
    - 修正量 $=0.5\times(1-0.2950)=0.3525$
    - $w_1=-0.1122+0.3525\times 1=0.2403$
    - $w_2=-0.1422+0.3525\times 1=0.2103$
    - $b=-0.6169+0.3525=-0.2644$

    **Iteration 5**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=-0.2644$，$w_1=0.2403$，$w_2=0.2103$

    - $net=0\times 0.2403+0\times 0.2103+(-0.2644)=-0.2644$
    - $y=1/(1+e^{0.2644})=1/2.3026=0.4343$
    - 修正量 $=0.5\times(0-0.4343)=-0.21715$
    - $w_1=0.2403$（$x_1=0$，不变）
    - $w_2=0.2103$（$x_2=0$，不变）
    - $b=-0.2644-0.21715=-0.48155\approx-0.4816$

    **最终答案（官方）**

    | After instance | $w_1$ | $w_2$ | $b$ |
    |---|---|---|---|
    | 1 | 0.1 | 0.1 | −0.1625 |
    | 2 | 0.1 | −0.1422 | −0.4047 |
    | 3 | −0.1122 | −0.1422 | −0.6169 |
    | 4 | 0.2403 | 0.2103 | −0.2644 |
    | 5 | 0.2403 | 0.2103 | −0.4816 |

### (b) 三棵决策树的集成（多数投票）：反推顾客的属性值 { #q3b }

<span class="src src-final">历年 Final 2019 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L07 分类](../lectures/L07-classification.md)、[L18 高级专题](../lectures/L18-advanced-topics.md)

!!! question "题目（原文）"
    (b) The insurance company is given a table with five input attributes, namely Race, Gender, Married, Income and Child, and one target attribute, namely Insurance. Based on this table, the insurance company constructed three classifiers based on different criteria, namely Classifier 1, Classifier 2 and Classifier 3.

    Classifier 1 (decision tree):

    ```text
    root
    ├── income=high → Prediction: 0% Yes, 100% No
    └── income=low
        ├── child=yes → Prediction: 100% Yes, 0% No
        └── child=no  → Prediction: 0% Yes, 100% No
    ```

    Classifier 2:

    ```text
    root
    ├── gender=male → Prediction: 100% Yes, 0% No
    └── gender=female
        ├── race=white → Prediction: 0% Yes, 100% No
        └── race=black → Prediction: 100% Yes, 0% No
    ```

    Classifier 3:

    ```text
    root
    ├── income=high
    │   ├── Married=yes → Prediction: 100% Yes, 0% No
    │   └── Married=no  → Prediction: 0% Yes, 100% No
    └── income=low → Prediction: 100% Yes, 0% No
    ```

    Consider a group of 3 classifiers called an "ensemble" studied in class. Consider a new customer. **All input attribute values of this new customer are known to the insurance company. The company uses this "ensemble" to do the prediction and predicts that this new customer will not buy an insurance policy.** Suppose that we are very "curious" about the input attribute values of this new customer. What we know about the new customer is that he or she has a low income and the "predicted" result is that this new customer will not buy an insurance policy. We also know the 3 exact classifiers used in the insurance company. Is it possible for us to find the values of some input attribute values of this customer? If yes, please state (1) all these input attribute values and (2) all input attribute(s) that could not be found with their values. Otherwise, please write down the reason why we could not find those values.

??? success "分步解析与答案"
    集成由 3 个分类器多数投票，结果为 No ⇒ 至少 2 个分类器投 No。

    **Step 1**：income = low 在 Classifier 3 中直接到叶子 "100% Yes"，Classifier 3 投 Yes。要使结果为 No，Classifier 1 和 Classifier 2 都必须投 No。

    **Step 2**：Classifier 1 在 income = low 下按 child 分，投 No ⇔ child = no。Classifier 2 中 male 直接投 Yes，所以 gender = female。female 下再按 race 分，white 才投 No，所以 race = white。

    **Step 3**：Married 只在 Classifier 3 的 income = high 分支出现，本顾客走不到，取值不影响任何一票 ⇒ Married 推不出来。

    **最终答案（官方）**

    Yes. It is possible.

    (1) gender = female，race = white，child = no

    (2) However, we could not know the exact value of the input attribute "married".

---

## Q4 · 树状图信息是否足够 + 3-NN 分类 (20 分) { #q4 }

### (a) 已知部分簇间距离，能否画出树状图？ { #q4a }

<span class="src src-final">历年 Final 2019 Q4(a)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L03 聚类](../lectures/L03-clustering.md)

!!! question "题目（原文）"
    **Q4 (20 Marks)**

    (a) We are doing clustering with a dendrogram according to a distance measurement. Given a set A of points and another set B of points, we denote the distance between A and B by D(A, B) which is calculated based on the given distance measurement.

    Suppose that we have the following information.

    - There are 5 data points, namely a, b, c, d, and e.
    - According to this dendrogram, if we want to find two clusters, we find that the two clusters are {a, b} and {c, d, e} where the distance between these two clusters according to the distance measurement is 5.0
    - D({c, d}, {e}) = 4.0,  D({c}, {d}) = 3.0,  and  D({a}, {b}) = 2.0

    Is it always true that we can draw the corresponding dendrogram? If yes, please draw the dendrogram. In this case, you are required to specify the distance metric in the dendrogram. If no, please explain what additional information we need to draw the dendrogram. In this case, please give the minimum possible sources of additional information.

??? success "分步解析与答案"
    **Step 1：已经能确定的部分**

    - 树根：{a, b} 和 {c, d, e} 在距离 5.0 合并（题目给出）。
    - {a, b} 内部只有两个点，只能是 a 和 b 直接合并，距离 D({a}, {b}) = 2.0。

    **Step 2：{c, d, e} 内部的合并顺序确定不了**

    只给了 D({c}, {d}) = 3.0，没给 D({c}, {e})、D({d}, {e})。若其中有比 3.0 小的，最先合并的就不是 c、d，D({c, d}, {e}) = 4.0 也就不是树中的合并距离。所以答案是 No。

    **Step 3：需要的最少额外信息**

    需要 D({c}, {e}) 和 D({d}, {e}) 两个距离。有了它们，就能和 D({c}, {d}) = 3.0 比较，确定 c、d、e 中谁先合并。

    **最终答案（官方）**

    No.
    We know that the whole dataset can be split into two clusters, {a, b} and {c, d, e}.
    Consider cluster {c, d, e}. We do not know the hierarchy for points c, d, and e.
    We need two kinds of additional information, D({c}, {e}) and D({d}, {e}), to draw the dendrogram.

### (b) 3-NN 分类：预测化学反应 { #q4b }

<span class="src src-final">历年 Final 2019 Q4(b)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L07 分类](../lectures/L07-classification.md)

!!! question "题目（原文）"
    (b) Consider that we want to conduct an experiment on a particular chemical. We want to test whether this chemical will have any reaction with another chemical of a fixed amount when the temperature is kept to be a certain value and the weight of this chemical is adjusted to be another certain value. The following table shows the experimental results. This table contains 2 numeric attributes, namely temperature and weight, and one binary attribute, namely react. Each record in the following table corresponds to a chemical test.

    | Record ID | Temperature | Weight | React |
    |---|---|---|---|
    | 1 | 2 | 18 | Yes |
    | 2 | 4 | 20 | Yes |
    | 3 | 8 | 16 | No |
    | 4 | 12 | 14 | No |
    | 5 | 16 | 12 | No |
    | 6 | 14 | 10 | No |
    | 7 | 10 | 12 | No |
    | 8 | 8 | 6 | No |
    | 9 | 6 | 4 | Yes |
    | 10 | 8 | 18 | No |
    | 11 | 18 | 2 | Yes |
    | 12 | 20 | 8 | Yes |
    | 13 | 12 | 4 | Yes |
    | 14 | 16 | 6 | Yes |

    We want to predict whether the chemical will have any reaction when the temperature is equal to 10 and the weight of this chemical is equal to 4. Suppose that we want to use a 3-nearest neighbor classifier and we adopt the Euclidean distance as a distance measurement between two given points/records. What is the prediction? Please write down the prediction (i.e., Yes or No) and the record IDs of the corresponding 3 nearest neighbors. Please explain how to come up with this prediction.

??? success "分步解析与答案"
    3-NN：算查询点 (10, 4) 到每条记录的欧氏距离 $\sqrt{(\text{Temp}-10)^2+(\text{Weight}-4)^2}$，取最近的 3 个，按它们的 React 多数投票。

    **Step 1：到 (10, 4) 的距离**（按距离从小到大）

    | Record | (Temp, Weight) | 差值平方和 | 距离 | React |
    |---|---|---|---|---|
    | 13 | (12, 4) | 4 + 0 = 4 | 2.00 | Yes |
    | 8 | (8, 6) | 4 + 4 = 8 | 2.83 | No |
    | 9 | (6, 4) | 16 + 0 = 16 | 4.00 | Yes |
    | 14 | (16, 6) | 36 + 4 = 40 | 6.32 | Yes |
    | 6 | (14, 10) | 16 + 36 = 52 | 7.21 | No |
    | 7 | (10, 12) | 0 + 64 = 64 | 8.00 | No |
    | 11 | (18, 2) | 64 + 4 = 68 | 8.25 | Yes |
    | 5 | (16, 12) | 36 + 64 = 100 | 10.00 | No |
    | 4 | (12, 14) | 4 + 100 = 104 | 10.20 | No |
    | 12 | (20, 8) | 100 + 16 = 116 | 10.77 | Yes |
    | 3 | (8, 16) | 4 + 144 = 148 | 12.17 | No |
    | 10 | (8, 18) | 4 + 196 = 200 | 14.14 | No |
    | 1 | (2, 18) | 64 + 196 = 260 | 16.12 | Yes |
    | 2 | (4, 20) | 36 + 256 = 292 | 17.09 | Yes |

    **Step 2：取最近的 3 个**：Record 13（2.00，Yes）、Record 8（2.83，No）、Record 9（4.00，Yes）。第 4 近的 Record 14（6.32）与第 3 名不并列，没有歧义。

    **Step 3：多数投票**：2 个 Yes、1 个 No，预测 **Yes**。

    **最终答案（官方）**

    We predict that the chemical will have a reaction when the temperature is equal to 10 and the weight of this chemical is equal to 4. The 3 nearest neighbors are 8, 9 and 13.

---

## Q5 · GRU 在 t = 3 的前向传播与误差 (20 分) { #q5 }

<span class="src src-final">历年 Final 2019 Q5</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)

!!! question "题目（原文）"
    **Q5 (20 Marks)**

    We are given two data points with 3 different timestamps.
    At the timestamp t = 1, we have a data point (x1, x2, y) where (x1, x2) = (0.3, 0.6) and y = 0.2.
    At the timestamp t = 2, we have a data point (x1, x2, y) where (x1, x2) = (0.1, 1.0) and y = 0.5.
    At the timestamp t = 3, we have a data point (x1, x2, y) where (x1, x2) = (0.4, 0.6) and y = 0.5.
    Here, x1 and x2 are 2 input variables. y is the output variable.

    Consider the GRU model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_r=\begin{bmatrix}0.1\\0.3\\0.4\end{bmatrix}\quad b_r=0.1
    \qquad
    W_a=\begin{bmatrix}0.2\\0.3\\0.1\end{bmatrix}\quad b_a=0.1
    \qquad
    W_u=\begin{bmatrix}0.5\\0.4\\0.2\end{bmatrix}\quad b_u=0.3
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. reset gate variable $r_t$
    2. input activation variable $a_t$
    3. update gate variable $u_t$
    4. final output variable $y_t$

    Suppose that $y_2$ = 0.8.

    Consider the input forward propagation step only.

    (a) What are the values of the above status variables when t = 3? Please show each answer up to 4 decimal places.

    (b) What are the errors of the final output variables when t = 3? Please show each answer up to 4 decimal places. Here, the error is defined to the estimated value minus the exact value.

??? success "分步解析与答案"
    GRU 没有内部状态变量，t = 3 只需 $x_3$ 和题目给的 $y_2=0.8$，t = 1、2 的数据用不到。拼接向量 $[x_3,y_2]=(0.4,0.6,0.8)$，$W\cdot[\ldots]$ 是点积。

    **Step 1：重置门 $r_3$**

    $$
    \begin{aligned}
    r_3&=\sigma(W_r\cdot[x_3,y_2]+b_r)\\
    &=\sigma(0.1\times0.4+0.3\times0.6+0.4\times0.8+0.1)\\
    &=\sigma(0.04+0.18+0.32+0.1)=\sigma(0.64)\\
    &=\frac{1}{1+e^{-0.64}}=\frac{1}{1+0.527292}=0.654753\approx0.6548
    \end{aligned}
    $$

    **Step 2：输入激活 $a_3$**：第三个分量是 $r_3\cdot y_2=0.654753\times0.8=0.523803\approx0.5238$，不是 $y_2$。

    $$
    \begin{aligned}
    a_3&=\tanh(W_a\cdot[x_3,\ r_3\cdot y_2]+b_a)\\
    &=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)\\
    &=\tanh(0.08+0.18+0.05238+0.1)=\tanh(0.4124)\\
    &=0.390492\approx0.3905
    \end{aligned}
    $$

    **Step 3：更新门 $u_3$**：用原始的 $y_2$。

    $$
    \begin{aligned}
    u_3&=\sigma(W_u\cdot[x_3,y_2]+b_u)\\
    &=\sigma(0.5\times0.4+0.4\times0.6+0.2\times0.8+0.3)\\
    &=\sigma(0.2+0.24+0.16+0.3)=\sigma(0.9)\\
    &=\frac{1}{1+e^{-0.9}}=\frac{1}{1+0.406570}=0.710950\approx0.7110
    \end{aligned}
    $$

    **Step 4：最终输出 $y_3$**

    $$
    \begin{aligned}
    y_3&=(1-u_3)\cdot y_2+u_3\cdot a_3\\
    &=(1-0.710950)\times0.8+0.710950\times0.390492\\
    &=0.231240+0.277620=0.508860\approx0.5089
    \end{aligned}
    $$

    这里用未四舍五入的 $u_3$、$a_3$。若用 4 位小数的 0.7110、0.3905 会得 0.5088。

    **Step 5：(b) 误差**：误差 = 估计值 − 真实值 = $y_3-y$，t = 3 的真实值 $y=0.5$。

    **最终答案（官方）**：$r_3=0.6548$，$a_3=0.3905$，$u_3=0.7110$，$y_3=0.5089$，error $=y_3-y=0.5089-0.5=0.0089$。

---

## Q7 · Hoeffding tree (20 分) { #q7 }

### (b) Hoeffding tree：ε、分裂条件、信息增益、是否分裂 { #q7b }

<span class="src src-final">历年 Final 2019 Q7(b)</span> <span class="ans ans-official">有官方解答</span>

Final 2026 原题重考，官方答案见 [2026 Q4(c)](final-2026.md#q4c)。

**知识点**：[L13 其他数据流模型](../lectures/L13-other-data-stream.md)、[L07 分类](../lectures/L07-classification.md)

!!! question "题目（原文）"
    (b) Consider a classification over a data stream where each incoming record has 3 input attributes, namely "Race", "Income" and "Child", and 1 target attribute "Insurance". The goal is to build an ID3 decision tree over this data stream. We learnt in class that the data stream algorithm called "Hoeffding Tree Algorithm" stores the following variables starting from the beginning. Assume that up to the current moment, there is no node splitting in the decision tree. That is, there is only one root node in the tree at this moment.

    ```text
    n(Race, black, yes) = 14
    n(Race, black, no) = 55
    n(Race, white, yes) = 40
    n(Race, white, no) = 10
    n(Income, high, yes) = 49
    n(Income, high, no) = 30
    n(Income, low, yes) = 5
    n(Income, low, no) = 35
    n(child, yes, yes) = 29
    n(child, yes, no) = 10
    n(child, no, yes) = 25
    n(child, no, no) = 55
    ```

    Note that variable "n(Race, black, yes)" denotes the total number of records where "Race" = "black" and "Insurance" = "yes". The other variables have similar meanings.

    Next, we have a new coming record r with (Race, Income, Child, Insurance) = (black, high, yes, yes). We have to update the above variables. Based on the updated variables, we need to determine whether we need to perform a splitting operation on the root node or not. Besides, we know that the splitting condition is related to an error ε which could be computed based on the following formula.

    $$
    \varepsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}
    $$

    where N is the total number of records read and δ is a user parameter. Let δ = 0.1. In this formula, "ln(·)" refers to a natural logarithm (with base equal to 2.718). But, the logarithm used in the ID3 decision tree has the base equal to 2.

    (i) What is the value of ε? Please show the answer up to 6 decimal places.

    (ii) Please state the condition such that if this condition is satisfied, we know we need to perform this splitting operation.

    (iii) Find the information gain of attribute "Race" based on the updated variables. Please show your steps and each answer up to 6 decimal places.

    (iv) You are given that the information gain of attribute "Income" and the information gain of attribute "Child" computed based on the updated variables are 0.1775 and 0.1272, respectively. Please state whether we need to perform this splitting operation and explain it.

??? success "分步解析与答案"
    **Step 0：更新计数器**：r = (black, high, yes, yes) 使三个计数器各加 1。

    | 计数器 | 更新前 | 更新后 |
    |---|---|---|
    | n(Race, black, yes) | 14 | **15** |
    | n(Income, high, yes) | 49 | **50** |
    | n(child, yes, yes) | 29 | **30** |

    由 Race 的四个计数器得：

    - 总记录数 $N=15+55+40+10=120$（更新前是 119）
    - yes 类共 $15+40=55$ 条，no 类共 $55+10=65$ 条
    - Race = black 共 $15+55=70$ 条，Race = white 共 $40+10=50$ 条

    **Step 1：(i) 求 ε**：δ = 0.1 ⇒ ln(1/δ) = ln 10，N = 120 ⇒ 2N = 240。

    $$
    \epsilon=\sqrt{\frac{\ln10}{240}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.0095941}=0.097950
    $$

    **Step 2：(ii) 分裂条件**：Hoeffding bound 保证，若最大与第二大的增益之差超过 ε，则以至少 $1-\delta$ 的概率，增益最大的属性在整个数据流上也是最好的，可以按它分裂。

    **Step 3：(iii) Gain(Race)**：ID3 的 log 以 2 为底。Info(T) 用 yes 55、no 65（共 120），Info(T_black) 用 yes 15、no 55（共 70），Info(T_white) 用 yes 40、no 10（共 50）。各项 $-p\log_2 p$：

    | 比例 $p$ | $\log_2 p$ | $-p\log_2 p$ |
    |---|---|---|
    | $55/120=0.458333$ | $-1.125531$ | 0.515868 |
    | $65/120=0.541667$ | $-0.884523$ | 0.479117 |
    | $15/70=0.214286$ | $-2.222392$ | 0.476227 |
    | $55/70=0.785714$ | $-0.347923$ | 0.273368 |
    | $40/50=0.8$ | $-0.321928$ | 0.257542 |
    | $10/50=0.2$ | $-2.321928$ | 0.464386 |

    Info(T) = 前两行之和，Info(T_black) = 中间两行之和，Info(T_white) = 后两行之和。Info(Race, T) 按分支大小加权：$\tfrac{70}{120}\times0.749595=0.437264$，$\tfrac{50}{120}\times0.721928=0.300803$。

    **Step 4：(iv) 是否分裂**：三个增益 Race 0.256918、Income 0.1775、Child 0.1272，最大的是 Race，第二大的是 Income。二者之差严格大于 ε 才分裂。

    **最终答案（官方）**

    **(i)** $\epsilon=\sqrt{\dfrac{\ln(1/\delta)}{2N}}=\sqrt{\dfrac{\ln(1/0.1)}{2\cdot120}}=0.097950$

    **(ii)** Let A be the attribute where the information gain of this attribute calculated based on the updated variables, says Gain(A), is the greatest. Let B be the attribute where the information gain of this attribute calculated based on the updated variables, says Gain(B), is the second greatest. The condition is "Gain(A) − Gain(B) > ε".

    **(iii)**

    $$
    \begin{aligned}
    \text{Info}(T)&=-(55/120)\log(55/120)-(65/120)\log(65/120)=0.994985\\
    \text{Info}(T_{black})&=-(15/70)\log(15/70)-(55/70)\log(55/70)=0.749595\\
    \text{Info}(T_{white})&=-(40/50)\log(40/50)-(10/50)\log(10/50)=0.721928\\
    \text{Info}(\text{Race},T)&=(70/120)\,\text{Info}(T_{black})+(50/120)\,\text{Info}(T_{white})=0.738067\\
    \text{Gain}(\text{Race},T)&=0.994985-0.738067=0.256918
    \end{aligned}
    $$

    **(iv)** Attribute Race has the greatest Gain (0.256918). We call this attribute as A. Attribute Income has the second greatest Gain (0.177507). We call this attribute as B.
    Gain(A) − Gain(B) = 0.256918 − 0.177507 = 0.079411 < 0.097950 = ε. Thus, we do not perform any node splitting operation.

---

## Q8 · 数据仓库物化视图 + SVM 目标函数 (20 分) { #q8 }

### (a) 由物化视图推出 COUNT 与 AVG 查询 { #q8a }

<span class="src src-final">历年 Final 2019 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L11 数据仓库](../lectures/L11-data-warehouse.md)

!!! question "题目（原文）"
    **Q8 (20 Marks)**

    Consider a table T: (part, supplier, customer, price) where "part" is an attribute for parts, "supplier" is an attribute for suppliers, "customer" is an attribute for customers and "price" is an attribute for prices. A record (p, s, c, x) means that the part p, supplied by supplier s and bought by customer c, has its price x. Suppose that the total size of this table is 10GB. We materialize this table.

    (a) Consider the following six queries, namely Q1, Q2, Q3, Q4, Q5 and Q6.

    Q1: We want to find the total price (or the sum of the prices) for each combination of part and customer.
    Q2: We want to find the total price (or the sum of the prices) for each part.

    Q3: We want to find the total number of records in T for each combination of part and customer.
    Q4: We want to find the total number of records in T for each part.

    Q5: We want to find the average price for each combination of part and customer.
    Q6: We want to find the average price for each part.

    Suppose that we materialize the answers of Q1, Q3 and Q5. Each of these answers occupies 1GB storage.
    We know that we can find the answer of Q2 from the answer of Q1 only in class.

    (i) Is it a must that we can find the answer of Q4 from the answer of Q3 only? If yes, please explain it. Otherwise, please give what kinds of additional information (in addition to the answer of Q3) we can use with the minimum overall access cost (in terms of the total size of all materialized views accessed) and explain it.

    (ii) Is it a must that we can find the answer of Q6 from the answer of Q5 only? If yes, please explain it. Otherwise, please give what kinds of additional information (in addition to the answer of Q5) we can use with the minimum overall access cost (in terms of the total size of all materialized views accessed) and explain it.

??? success "分步解析与答案"
    Q1、Q3、Q5 按 (part, customer) 分组（细），Q2、Q4、Q6 只按 part 分组（粗）。SUM、COUNT 可把细分组的值直接相加得到粗分组，AVG 不行。

    **(i) Q4 能否只由 Q3 得到？能。**

    Q3 的答案每行是 (p, c, C)，C 是 T 中 part = p 且 customer = c 的记录条数。T 中 part = p 的记录按 customer 分成互不重叠的几组，所以

    $$
    \text{COUNT}(p)=\sum_{c}C_{p,c}
    $$

    即把 Q3 中 part = p 的各行的 C 相加，只读 Q3（1GB）。

    **(ii) Q6 能否只由 Q5 得到？不能。**

    各 (p, c) 组的记录数不同，part p 的平均价必须按记录数加权，不能对 Q5 的平均值再取平均。只有 Q5 不知道每组的记录数 $C_{p,c}$，而 $C_{p,c}$ 正是 Q3 的答案。$A_{p,c}\times C_{p,c}$ 还原出这一组的价格总和，于是

    $$
    \text{AVG}(p)=\frac{\sum_c A_{p,c}\times C_{p,c}}{\sum_c C_{p,c}}
    $$

    访问代价：只读 Q5（1GB）不够，直接读原表 T 要 10GB，读 Q5 + Q3 共 1GB + 1GB = 2GB，是最小代价。下面官方伪代码中 SUM 累加 $A\times C$，TOTAL 累加 C，最后相除。

    **最终答案（官方）**

    - (i) Yes. For each part p, we count the total number of records in the answer of Q3 and insert a record (p, C) into the answer of Q4.
    - (ii) No. We need one additional kind of information, the answer of Q3, in addition to the answer of Q5. The total access cost is 2GB only (the minimum access cost).

    ```text
    For each part p, we do the following.
      we initialize the SUM variable to be 0.
      we initialize the TOTAL variable to be 0.
      For each combination of part and customer c where the part is equal to p,
          we obtain the average price A for (c, p) from the answer of Q5
              and the total number of records in T for (c, p) from the answer of Q3.
          we increment SUM by A x C.
          we increment TOTAL by C.
      we construct a record (p, AVG) where AVG = SUM/TOTAL
      we insert this record into the answer of Q6.
    ```

### (b) SVM：为什么要改写目标函数，约束有多少个 { #q8b }

<span class="src src-final">历年 Final 2019 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L08 支持向量机](../lectures/L08-svm.md)

!!! question "题目（原文）"
    (b) Consider a classification problem for the table with two input attributes, namely A1 and A2, and one target attribute Y, containing 200 records.

    (i) In the support vector machine, we learnt that we want to maximize the margin in a classification problem. We learnt that the margin is equal to

    $$
    \frac{2}{\sqrt{w_1^2+w_2^2}}
    $$

    where w1 and w2 are two variables to be found. In class, we learnt that we need to re-write the objective function as $w_1^2 + w_2^2$ and then we want to minimize this objective function. Why do we need to re-write this objective function?

    (ii) In the support vector machine, how many constraints are there in form of $Y(w_1A_1 + w_2A_2 + b) \ge 1$ where w1, w2 and b are three variables to be found?

??? success "分步解析与答案"
    **(i) 为什么改写**

    1. 最优解不变：$\dfrac{2}{\sqrt{w_1^2+w_2^2}}$ 越大 ⇔ $w_1^2+w_2^2$ 越小，所以最大化间隔等价于最小化 $w_1^2+w_2^2$。
    2. 变成二次规划：原目标含分式和根号，是非线性 (non-linear) 的。$w_1^2+w_2^2$ 是二次 (quadratic) 的，约束对 $w_1,w_2,b$ 是线性的，问题成为 quadratic programming，有成熟高效的解法。

    **(ii) 约束个数**

    每条记录 $(A_1,A_2,Y)$ 都要满足一个约束 $Y(w_1A_1+w_2A_2+b)\ge 1$，200 条记录 ⇒ 200 个约束。

    **最终答案（官方）**

    - (i) We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.
    - (ii) 200

---

## Q9 · ID3 vs CART 反例 + 基于熵的子空间聚类 (20 分) { #q9 }

### (a) Imp-CART(A) > Imp-CART(B) 是否一定推出 Imp-ID3(A) > Imp-ID3(B)？ { #q9a }

<span class="src src-final">历年 Final 2019 Q9(a)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L07 分类](../lectures/L07-classification.md)

!!! question "题目（原文）"
    **Q9 (20 Marks)**

    (a) We know how to compute the impurity measurement of an attribute A under the ID3 decision tree, denoted by Imp-ID3(A) (where Imp-ID3(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under ID3)). We also know how to compute the impurity measurement of an attribute A under the CART decision tree, denoted by Imp-CART(A) (where Imp-CART(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under CART)). Consider two attributes A and B. Is it always true that if **Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?** If yes, please show that it is true. Otherwise, please give a counter example showing that this is not true and then explain it.

??? success "分步解析与答案"
    ID3 用熵、CART 用 Gini，两种不纯度对属性的排序不一定相同。思路是构造一个反例，使 CART 下 A 更好、ID3 下 B 更好。

    **最终答案（官方）**：No. 反例：

    | 量 | 值 |
    |---|---|
    | P(Insurance = Yes)，P(Insurance = No) | 1/2，1/2 |
    | P(A = 0)，P(A = 1) | 1/2，1/2 |
    | P(Yes \| A = 0)，P(No \| A = 0) | 3/4，1/4 |
    | P(Yes \| A = 1)，P(No \| A = 1) | 3/4，1/4 |
    | P(B = 0)，P(B = 1) | 1/8，7/8 |
    | P(Yes \| B = 0)，P(No \| B = 0) | 1，0 |
    | P(Yes \| B = 1)，P(No \| B = 1) | 1/3，2/3 |

    **Step 1：按 ID3（熵）计算**，log 以 2 为底，$0\log 0=0$。

    $$
    \text{Info}(T)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=1
    $$

    属性 A：两个分支都是 (3/4, 1/4)。

    $$
    \begin{aligned}
    \text{Info}(T_0)&=-\tfrac34\log\tfrac34-\tfrac14\log\tfrac14=0.3113+0.5=0.8113\\
    \text{Info}(T_1)&=0.8113\\
    \text{Info}(A,T)&=\tfrac12\times 0.8113+\tfrac12\times 0.8113=0.8113\\
    \text{Gain}(A,T)&=1-0.8113=0.1887
    \end{aligned}
    $$

    属性 B：B = 0 分支是 (1, 0)，B = 1 分支是 (1/3, 2/3)。

    $$
    \begin{aligned}
    \text{Info}(T_0)&=-1\log 1-0\log 0=0\\
    \text{Info}(T_1)&=-\tfrac13\log\tfrac13-\tfrac23\log\tfrac23=0.5283+0.3900=0.9183\\
    \text{Info}(B,T)&=\tfrac18\times 0+\tfrac78\times 0.9183=0.8035\\
    \text{Gain}(B,T)&=1-0.8035=0.1965
    \end{aligned}
    $$

    所以 ID3 下 Gain(A, T) = 0.1887 < Gain(B, T) = 0.1965，即 **Imp-ID3(A) < Imp-ID3(B)**。

    **Step 2：按 CART（Gini）计算**，$\text{Gini}=1-\sum_j p_j^2$。

    $$
    \text{Info}(T)=1-\left(\tfrac12\right)^2-\left(\tfrac12\right)^2=\tfrac12
    $$

    属性 A：

    $$
    \begin{aligned}
    \text{Info}(T_0)&=1-\left(\tfrac34\right)^2-\left(\tfrac14\right)^2=1-\tfrac{9}{16}-\tfrac{1}{16}=0.375\\
    \text{Info}(T_1)&=0.375\\
    \text{Info}(A,T)&=\tfrac12\times 0.375+\tfrac12\times 0.375=0.375\\
    \text{Gain}(A,T)&=\tfrac12-0.375=0.125
    \end{aligned}
    $$

    属性 B：

    $$
    \begin{aligned}
    \text{Info}(T_0)&=1-1^2-0^2=0\\
    \text{Info}(T_1)&=1-\left(\tfrac13\right)^2-\left(\tfrac23\right)^2=1-\tfrac19-\tfrac49=0.444\\
    \text{Info}(B,T)&=\tfrac18\times 0+\tfrac78\times 0.444=0.3885\\
    \text{Gain}(B,T)&=\tfrac12-0.3885=0.1115
    \end{aligned}
    $$

    所以 CART 下 Gain(A, T) = 0.125 > Gain(B, T) = 0.1115，即 **Imp-CART(A) > Imp-CART(B)**。

    **Step 3：结论**：同一对属性，CART 认为 A 更好，ID3 却认为 B 更好。所以「Imp-CART(A) > Imp-CART(B) ⇒ Imp-ID3(A) > Imp-ID3(B)」不总是成立。

### (b) 基于熵的子空间聚类（网格 4×4×4，阈值 2.0） { #q9b }

<span class="src src-final">历年 Final 2019 Q9(b)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L06 子空间聚类](../lectures/L06-subspace-clustering.md)

!!! question "题目（原文）"
    (b) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40.
    Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.
    Consider the entropy-based subspace clustering. Let the entropy threshold be 2.0.
    Find all subspaces containing good clusters. Please show your steps. All fractional numbers are required to be shown up to 2 decimal places.

??? success "分步解析与答案"
    熵越小，子空间里的聚类越好，熵 ≤ 2.0 的子空间含有好的聚类。若一个子空间熵 ≤ 2.0，它的所有低维子空间也满足（向下封闭），所以像 Apriori 一样逐层做：一维熵 ≤ 2.0 的进 L1 → 由 L1 生成二维候选 → 算熵得 L2 → …

    常用值：$-0.1\log_2 0.1=0.1\times 3.3219=0.3322$，$-0.2\log_2 0.2=0.2\times 2.3219=0.4644$，$-0.4\log_2 0.4=0.4\times 1.3219=0.5288$，密度为 0 的格子不计入（$0\log 0=0$）。

    **Step 1：把每个点放进格子**：X1 = [1, 10]，X2 = [11, 20]，X3 = [21, 30]，X4 = [31, 40]，Y、Z 同理。

    | Point | Cell |
    |---|---|
    | (11, 13, 5) | (X2, Y2, Z1) |
    | (12, 11, 21) | (X2, Y2, Z3) |
    | (11, 17, 27) | (X2, Y2, Z3) |
    | (13, 14, 38) | (X2, Y2, Z4) |
    | (22, 37, 36) | (X3, Y4, Z4) |
    | (24, 31, 27) | (X3, Y4, Z3) |
    | (25, 35, 21) | (X3, Y4, Z3) |
    | (29, 34, 4) | (X3, Y4, Z1) |
    | (35, 5, 4) | (X4, Y1, Z1) |
    | (36, 6, 5) | (X4, Y1, Z1) |

    **Step 2：一维子空间（size 1）**：每个格子的密度 = 落在里面的点数 / 10。

    | 维度 | 单元 1 | 单元 2 | 单元 3 | 单元 4 | 熵 |
    |---|---|---|---|---|---|
    | X | X1: 0 | X2: 0.4 | X3: 0.4 | X4: 0.2 | 1.52 |
    | Y | Y1: 0.2 | Y2: 0.4 | Y3: 0 | Y4: 0.4 | 1.52 |
    | Z | Z1: 0.4 | Z2: 0 | Z3: 0.4 | Z4: 0.2 | 1.52 |

    以 X 为例：

    $$
    H(X)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=0.5288+0.5288+0.4644=1.52
    $$

    Y、Z 的密度也是两个 0.4、一个 0.2，熵同为 1.52。三个都 ≤ 2.0 ⇒ L1 = {{X}, {Y}, {Z}}

    **Step 3：二维子空间（size 2）**：C2 = {XY, XZ, YZ}（L1 两两组合，所有一维子集都在 L1 中，不剪枝）。二维格子的密度由 Step 1 的表数出。

    *XY*：

    | | Y1 | Y2 | Y3 | Y4 |
    |---|---|---|---|---|
    | X1 | 0 | 0 | 0 | 0 |
    | X2 | 0 | 0.4 | 0 | 0 |
    | X3 | 0 | 0 | 0 | 0.4 |
    | X4 | 0.2 | 0 | 0 | 0 |

    $$
    H(XY)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0
    $$

    *XZ*（空格表示 0）：

    | | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | 0.1 | | 0.2 | 0.1 |
    | X3 | 0.1 | | 0.2 | 0.1 |
    | X4 | 0.2 | | | |

    有 4 个格子是 0.1，3 个格子是 0.2：

    $$
    H(XZ)=-0.1\log 0.1\times 4-0.2\log 0.2\times 3=1.3288+1.3932=2.72>2.0
    $$

    *YZ*：

    | | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | Y1 | 0.2 | | | |
    | Y2 | 0.1 | | 0.2 | 0.1 |
    | Y3 | | | | |
    | Y4 | 0.1 | | 0.2 | 0.1 |

    同样是 4 个 0.1、3 个 0.2：

    $$
    H(YZ)=-0.1\log 0.1\times 4-0.2\log 0.2\times 3=2.72>2.0
    $$

    所以 L2 = {XY}。

    **Step 4：三维子空间（size 3）**：唯一候选 XYZ 的二维子集 XZ、YZ 不在 L2，Prune 删除，C3 = ∅，算法结束。

    **最终答案（官方）**：Subspaces = {{X}, {Y}, {Z}, {X, Y}}

---

## Q10 · 用 Space-Saving 做滑动窗口：最大相对误差 (20 分) { #q10 }

<span class="src src-final">历年 Final 2019 Q10</span> <span class="ans ans-official">有官方解答</span>

Final 2026 原题重考，官方答案见 [2026 Q6](final-2026.md#q6)。

**知识点**：[L12 数据流](../lectures/L12-data-stream.md)

!!! question "题目（原文）"
    **Q10 (20 Marks)**

    We are given a sequence of data points (where each data point is a *single* item) which come in real time. Let s be the support threshold (in fraction) for finding frequent items (e.g., 20%). That is, consider a sequence of n data points, if the frequency of an item over this sequence is at least sn, then this item is a frequent item.

    Consider the first problem of finding frequent *items* on the sequence from the first data point to the k-th data point where k is a positive integer.

    We are given an algorithm called SpaceSaving. Given a sequence S of data points, the *summary* stored in the Space-Saving algorithm for this set is denoted by SpaceSaving(S). Let X = SpaceSaving(S). X contains two components. The first component denoted by X.E contains a list of entries each in the form of (e, f, Δ) where e is the item number, f is the frequency of the item (recorded after this entry is created in the summary) and Δ is the maximum possible error in f. The second component denoted by X.p is equal to the variable $p_e$ used in algorithm Space-Saving (which is the greatest possible frequency error (i.e., the greatest possible difference between f and $f_o$ where f is the frequency stored in the entry of an item and $f_o$ is the (actual) frequency of the item over the sequence S)).

    For each item stored in the summary X in the form of (e, f, Δ), the estimated frequency of this item is defined to be f + Δ. For each item not stored in the summary X, the estimated frequency of this item is defined to be X.p. For each item, the *relative error* in the estimated frequency of this item for algorithm SpaceSaving is defined to be $(f' - f_o)/f_o$ where f' is the estimated frequency of this item and $f_o$ is the (actual) frequency of the item over the sequence S.

    Let Y be the greatest possible number of entries stored in the memory used by algorithm SpaceSaving. It is shown that the greatest relative error in the estimated frequency of an item for algorithm SpaceSaving is equal to 1/Y.

    We want to make use of the result from the first problem to address the second problem to be described next.

    Consider the second problem of finding frequent items over a sliding window (i.e., finding frequent items on the sequence from the k-th data point to the k'-th data point where k and k' are two positive integers and k < k'). Assume that we use the *batch-based approach* (which will be elaborated next) for this purpose. Let B be the batch size. The first B-th data points form the first batch. The next B-th data points form the second batch. We can also form other batches for the remaining data points. Let $B_i$ be the i-th batch. Whenever we reach the boundary of the batch (i.e., whenever we finish reading the last data point in the batch and are ready to read the first data point in the next batch), we want to return all frequent items over the 4 recent batches. Define N = 4B.

    Suppose that we want to re-use the Space-Saving algorithm.

    We have the following algorithm for this purpose.

    - Let X1 be the summary stored in the oldest batch among the 4 recent batches.
    - Let X2 be the summary stored in the 2nd oldest batch among the 4 recent batches.
    - Let X3 be the summary stored in the 3rd oldest batch among the 4 recent batches.
    - Let X4 be the summary stored in the 4th oldest batch among the 4 recent batches.
    - Assume the whole memory M is divided into two parts, namely M1 and M2. Memory M1 can store all data points in a single batch while memory M2 is used to store X1, X2, X3 and X4.
    - Suppose that M2 is divided into four equal parts such that each part stores a summary Xi where i = 1, 2, 3 and 4.
    - For the first four batches,
        - X1 ← SpaceSaving(B1)
        - X2 ← SpaceSaving(B2)
        - X3 ← SpaceSaving(B3)
        - X4 ← SpaceSaving(B4)
    - For the each of the other remaining batches, says Bi, where i = 5, 6, …
        - Discard the content of X1
        - X1 ← X2
        - X2 ← X3
        - X3 ← X4
        - X4 ← SpaceSaving(Bi)
    - We output the frequency of each item e such that g(e) ≥ sN where g(e) is defined below and is regarded as the estimated frequency of e.

        Given an item e, g(e) is defined to be $\sum_{i=1}^{4} h(e, X_i)$

        Given an item e and a summary X, h(e, X) is equal to f + Δ if there exists an entry (e, f, Δ) for e in X.E. It is equal to X.p otherwise.

    Note that the above symbol "←" means that the content at the right hand side of this symbol is assigned to the content at the left hand side of this symbol.

    Suppose that the memory size for M2 is 4096 bytes. (Note: You can regard that "byte" is a storage unit in the memory). Consider a summary X. Each entry in the form of (e, f, Δ) which is stored in the first component of X (i.e., X.E) occupies 12 bytes. The second component of X (i.e., X.p) occupies 4 bytes.

    For each item, what is the greatest *relative error* in the estimated frequency of this item for the above algorithm? Please show your steps and show your answer up to 6 decimal places. Given an item e in an entry, the *relative error* in the estimated frequency of this item is defined to be $(g(e) - f_o)/f_o$ where $f_o$ is the (actual) frequency of this item over the sequence of the 4 recent batches.

    **End of Paper**

??? success "分步解析与答案"
    题目给出：Space-Saving 最多存 Y 个条目时，估计频率的最大相对误差是 1/Y。所以先由内存算出每个摘要的 Y，再看 g(e) 把 4 个摘要相加后误差怎样累积。

    **Step 1：每个摘要能存的条目数 Y**：M2 平分成 4 份，每份存一个摘要 $X_i$。每份先扣掉 X.p 的 4 bytes，其余空间按每个条目 12 bytes 存 X.E。

    **Step 2：单批误差**：一个摘要只覆盖一批（长度 B），误差比例最多 1/Y，即频率最多多估 B/Y。

    **Step 3：4 批合并**：$g(e)=\sum_{i=1}^{4}h(e,X_i)$ 是 4 个单批估计之和，误差最多是 4 个单批误差之和，再除以窗口长度 N = 4B，得到按窗口长度折算的误差比例。

    **最终答案（官方）**

    Since the memory is divided into four equal parts, each part occupies 4096/4 = 1024 bytes.
    Consider a single part. This part stores a summary X which contains two components. The second component X.p occupies 4 bytes. Thus, the first component X.E occupies 1024 − 4 = 1020 bytes. Since each entry occupies 12 bytes, the first component X.E can store 1020/12 = 85 entries. The greatest error in any estimated frequency (in fraction) within this summary X is equal to 1/85 = 0.011765.
    Consider 4 parts together. The greatest error in any estimated frequency (in count) is equal to 1/85 × 4B = 4B/85. The greatest error in any estimated frequency (in fraction) is equal to 4B/85 × 1/4B = 1/85 = **0.011765**.

