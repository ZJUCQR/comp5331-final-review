# 历年 Final 2019 真题精讲

2019-12-13 线上开卷 · 2 小时 · 10 题 × 20 分 · 有官方答案。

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
| [Q6](#q6) | 20 | Skyline、子空间 skyline、证明 | [L18 高级专题](../lectures/L18-advanced-topics.md) |
| [Q7(a)](#q7a) | 20 中的一部分 | 从散点图读 skyline（越大越好） | [L18 高级专题](../lectures/L18-advanced-topics.md) |
| [Q7(b)](#q7b) | 20 中的一部分 | Hoeffding tree：ε、分裂条件、Gain(Race)、是否分裂 | [L13 其他数据流模型](../lectures/L13-other-data-stream.md)、[L07 分类](../lectures/L07-classification.md) |
| [Q8(a)](#q8a) | 20 中的一部分 | 由物化视图推 COUNT / AVG | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q8(b)](#q8b) | 20 中的一部分 | SVM：为什么改成最小化 $w_1^2+w_2^2$；约束个数 | [L08 支持向量机](../lectures/L08-svm.md) |
| [Q9(a)](#q9a) | 20 中的一部分 | ID3 vs CART 反例 | [L07 分类](../lectures/L07-classification.md) |
| [Q9(b)](#q9b) | 20 中的一部分 | 熵子空间聚类（阈值 2.0） | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q10](#q10) | 20 | Space-Saving 滑动窗口误差 | [L12 数据流](../lectures/L12-data-stream.md) |

---

## Q1 · Apriori 求大项集与关联规则 (20 分) { #q1 }

<span class="src src-final">历年 Final 2019 Q1</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2022 Q1](final-2022.md#q1)（同样考支持度、置信度与大项集）。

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

    缩写：AB = AngryBird，CC = CandyCrush，CoC = ClashOfClans，DM = DespicableMe，PD = PuzzleAndDragons，WB = WalkBand（考试写全名或先声明缩写）；Ti = 第 i 行交易。

    **Step 1**：AB 4、CC 3、CoC 4、DM 4、PD 4、WB 1（< 2，淘汰）⇒ L1 = {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons}}

    **Step 2**：C2 = L1 两两组合（10 个，无可剪）= {{AB, CC}, {AB, CoC}, {AB, DM}, {AB, PD}, {CC, CoC}, {CC, DM}, {CC, PD}, {CoC, DM}, {CoC, PD}, {DM, PD}}

    *Counting step*：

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

    *Join step*（[L01 · 连接步的形式化（SQL 写法）](../lectures/L01-association-rules.md#s33)）：第 1 项相同的 2-项集两两连接（AB 开头 3 个、CoC 开头 2 个）：

    C3（Join 之后）= {{AngryBird, CandyCrush, ClashOfClans}, {AngryBird, CandyCrush, PuzzleAndDragons}, {AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Prune step*（[L01 · 剪枝步的伪代码](../lectures/L01-association-rules.md#s35)）：

    | 候选 | 2-子集 | 结果 |
    |---|---|---|
    | {AB, CC, CoC} | {AB, CC} ✓，{AB, CoC} ✓，{CC, CoC} ✗ | 删除 |
    | {AB, CC, PD} | {AB, CC} ✓，{AB, PD} ✓，{CC, PD} ✗ | 删除 |
    | {AB, CoC, PD} | {AB, CoC} ✓，{AB, PD} ✓，{CoC, PD} ✓ | 保留 |
    | {CoC, DM, PD} | {CoC, DM} ✓，{CoC, PD} ✓，{DM, PD} ✓ | 保留 |

    C3（Prune 之后）= {{AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    *Counting step*：{AB, CoC, PD} 只出现在 T3，支持度 1，删除；{CoC, DM, PD} 出现在 T5、T6，支持度 2，保留。

    L3 = {{ClashOfClans, DespicableMe, PuzzleAndDragons}}

    **Step 4**：L3 只有一个 3-项集，C4 = ∅，结束（写上 "C4 = ∅, so the algorithm stops"）。

    **(a) 最终答案**

    Large itemsets = L1 ∪ L2 ∪ L3 =
    {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons},
    {AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons},
    {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons},
    {ClashOfClans, DespicableMe, PuzzleAndDragons}}

    共 5 + 7 + 1 = 13 个大项集。

    **(b) 关联规则**：每个大小 ≥ 2 的大项集里轮流把一个项放到右边，$\text{conf}=\text{sup}(X\cup Y)/\text{sup}(X)$（[L01 · 规则 B → C 的支持度与置信度](../lectures/L01-association-rules.md#s13)）：

    | 大项集 | 规则 | 置信度 | ≥ 80%？ |
    |---|---|---|---|
    | {AB, CC} (2) | AB → CC；CC → AB | 2/4 = 50%；2/3 = 66.7% | ✗；✗ |
    | {AB, CoC} (2) | AB → CoC；CoC → AB | 2/4；2/4 | ✗；✗ |
    | {AB, PD} (2) | AB → PD；PD → AB | 2/4；2/4 | ✗；✗ |
    | {CC, DM} (2) | CC → DM；DM → CC | 2/3 = 66.7%；2/4 | ✗；✗ |
    | {CoC, DM} (2) | CoC → DM；DM → CoC | 2/4；2/4 | ✗；✗ |
    | {CoC, PD} (3) | CoC → PD；PD → CoC | 3/4 = 75%；3/4 = 75% | ✗；✗ |
    | {DM, PD} (2) | DM → PD；PD → DM | 2/4；2/4 | ✗；✗ |
    | {CoC, DM, PD} (2) | {CoC, DM} → PD | 2/2 = 100% | ✓ |
    | | {CoC, PD} → DM | 2/3 = 66.7% | ✗ |
    | | {DM, PD} → CoC | 2/2 = 100% | ✓ |

    **最终答案（官方）**：

    - {ClashOfClans, DespicableMe} → PuzzleAndDragons
    - {DespicableMe, PuzzleAndDragons} → ClashOfClans

    **考场标准答法（English）**

    > (a) Counting 1-itemsets: AngryBird 4, CandyCrush 3, ClashOfClans 4, DespicableMe 4, PuzzleAndDragons 4, WalkBand 1. So L1 = {{AngryBird}, {CandyCrush}, {ClashOfClans}, {DespicableMe}, {PuzzleAndDragons}}.
    >
    > Join/prune: C2 = all 10 pairs of items in L1. Counting: L2 = {{AngryBird, CandyCrush}, {AngryBird, ClashOfClans}, {AngryBird, PuzzleAndDragons}, {CandyCrush, DespicableMe}, {ClashOfClans, DespicableMe}, {ClashOfClans, PuzzleAndDragons}, {DespicableMe, PuzzleAndDragons}}.
    >
    > Join: C3 = {{AngryBird, CandyCrush, ClashOfClans}, {AngryBird, CandyCrush, PuzzleAndDragons}, {AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}. Prune ({CandyCrush, ClashOfClans} and {CandyCrush, PuzzleAndDragons} are not in L2): C3 = {{AngryBird, ClashOfClans, PuzzleAndDragons}, {ClashOfClans, DespicableMe, PuzzleAndDragons}}. Counting: L3 = {{ClashOfClans, DespicableMe, PuzzleAndDragons}}. C4 = ∅, so we stop.
    >
    > Large itemsets = L1 ∪ L2 ∪ L3 (13 itemsets listed above).
    >
    > (b) {ClashOfClans, DespicableMe} → PuzzleAndDragons (conf = 2/2 = 100%); {DespicableMe, PuzzleAndDragons} → ClashOfClans (conf = 2/2 = 100%). All other rules have confidence below 80% (e.g., ClashOfClans → PuzzleAndDragons has 3/4 = 75%).

!!! warning "易错点"
    - 字典序 CandyCrush < ClashOfClans；Prune 后仍要 Counting（{AB, CoC, PD} 支持度只有 1）。
    - CoC ↔ PD 置信度 3/4 = 75% < 80%。

---

## Q2 · FP-growth 求全部频繁项集 (20 分) { #q2 }

<span class="src src-final">历年 Final 2019 Q2</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q1](final-2020.md#q1)（由条件 FP-tree 反推）、[Final 2022 Q2](final-2022.md#q2)。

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

    **Step 2：排序**（[L02 · FP-tree 方法的四个步骤](../lectures/L02-fp-tree.md#s5)）：f 6, c 5, d 5, a 3, b 3，同频按字母序 → **f, c, d, a, b**。

    **Step 3：每笔交易的有序频繁项**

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

    **Step 4：逐条插入，构造 FP-tree**（[L02 · 逐条插入事务，建出 FP-tree](../lectures/L02-fp-tree.md#s14)）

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

    **Step 5：条件 FP-tree**（自下而上 b → a → d → c → f；[L02 · 条件 FP-tree on “g”](../lectures/L02-fp-tree.md#s23)）

    *(1) Conditional FP-tree on "b"*，count(b) = 3

    | b 所在的路径（模式基） | 只保留频繁项 |
    |---|---|
    | (c:1, d:1, b:1) | (b:1, d:1) |
    | (f:1, d:1, b:1) | (b:1, d:1) |
    | (d:1, b:1) | (b:1, d:1) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    ```text
    root
    └── d:3          header table: d → d:3
    ```

    输出 {b}:3、**{b, d}:3**。

    *(2) Conditional FP-tree on "a"*，count(a) = 3

    | a 所在的路径 | 只保留频繁项 |
    |---|---|
    | (f:1, d:1, a:1) | (a:1, d:1) |
    | (d:1, a:1) | (a:1, d:1) |
    | (a:1) | (a:1) |

    | Item | f | c | d | a | b |
    |---|---|---|---|---|---|
    | Freq | 1 | 0 | 2 | 3 | 0 |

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

    ```text
    root
    └── f:2          header table: f → f:2
    ```

    输出 {d}:5 和 **{d, f}:2**。

    *(4) Conditional FP-tree on "c"*，count(c) = 5：c:5 挂在 root 下，前缀为空 → 条件树只有 root，输出 {c}:5。

    *(5) Conditional FP-tree on "f"*，count(f) = 6：同理只有 root，输出 {f}:6。

    **最终答案（官方）**

    Freq itemsets = {{b}, {b, d}, {a}, {a, d}, {d}, {d, f}, {c}, {f}}

    带上支持度：{f}:6，{c}:5，{d}:5，{a}:3，{b}:3，{b, d}:3，{a, d}:2，{d, f}:2，共 8 个。

    **考场标准答法（English）**

    > Item frequencies: f 6, c 5, d 5, a 3, b 3; all other items have frequency 1 and are removed. Sorted frequent items (ties broken alphabetically): f, c, d, a, b.
    >
    > (Then give the ordered-frequent-items table, the FP-tree with the header table and node-links, and for each item b, a, d, c, f its conditional pattern base, frequency table and conditional FP-tree, as above.)
    >
    > Conditional FP-tree on b: root–d:3, giving {b} and {b, d}:3. On a: root–d:2, giving {a} and {a, d}:2. On d: root–f:2, giving {d} and {d, f}:2. On c and f: empty trees, giving {c} and {f}.
    >
    > All frequent itemsets: {b}, {b, d}, {a}, {a, d}, {d}, {d, f}, {c}, {f}.

!!! warning "易错点"
    - 同频按字母序：TID 11 是 **c, d, b**；模式基计数取条件项结点的计数，如 (f:2, d:2)。
    - 空条件树也要画（c、f：root only）；别漏单项集。

---

## Q3 · 单个神经元训练 + 决策树集成推理 (20 分) { #q3 }

### (a) 单个神经元 + sigmoid：逐条训练 5 个样本 { #q3a }

<span class="src src-final">历年 Final 2019 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q6](final-2020.md#q6)（单个神经元用 tanh 训练 6 次）。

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
    **(ii)**（[L09 · 选定 Sigmoid 激活函数的 OR 神经元](../lectures/L09-neural-network.md#s17)、[L09 · 学习规则 (Learning)](../lectures/L09-neural-network.md#s18)；先算 $\alpha(d-y)$，每步保留 4 位）

    1. $(0,0,0)$：$net=0.1$，$y=0.5250$，$\alpha(d-y)=-0.2625$ ⇒ $w_1=0.1$，$w_2=0.1$，$b=-0.1625$
    2. $(0,1,0)$：$net=-0.0625$，$y=0.4844$，$\alpha(d-y)=-0.2422$ ⇒ $w_1=0.1$，$w_2=-0.1422$，$b=-0.4047$
    3. $(1,0,0)$：$net=-0.3047$，$y=0.4244$，$\alpha(d-y)=-0.2122$ ⇒ $w_1=-0.1122$，$w_2=-0.1422$，$b=-0.6169$
    4. $(1,1,1)$：$net=-0.8713$，$y=0.2950$，$\alpha(d-y)=0.3525$ ⇒ $w_1=0.2403$，$w_2=0.2103$，$b=-0.2644$
    5. $(0,0,0)$：$net=-0.2644$，$y=0.4343$，$\alpha(d-y)=-0.21715$ ⇒ $w_1=0.2403$，$w_2=0.2103$，$b=-0.48155\approx-0.4816$

    **最终答案（官方）**

    | After instance | $w_1$ | $w_2$ | $b$ |
    |---|---|---|---|
    | 1 | 0.1 | 0.1 | −0.1625 |
    | 2 | 0.1 | −0.1422 | −0.4047 |
    | 3 | −0.1122 | −0.1422 | −0.6169 |
    | 4 | 0.2403 | 0.2103 | −0.2644 |
    | 5 | 0.2403 | 0.2103 | −0.4816 |

    **考场标准答法（English）**

    > (i) Mapping Yes → 1 and No → 0: (0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1).
    >
    > (ii) For each instance, Step 1 (input forward propagation): net = w1·x1 + w2·x2 + b and y = 1/(1 + e^(−net)). Step 2 (error backward propagation): w1 ← w1 + α(d − y)x1, w2 ← w2 + α(d − y)x2, b ← b + α(d − y), where d is the desired output.
    >
    > Instance 1: net = 0.1, y = 0.5250 → w1 = 0.1, w2 = 0.1, b = −0.1625.
    >
    > Instance 2: net = −0.0625, y = 0.4844 → w1 = 0.1, w2 = −0.1422, b = −0.4047.
    >
    > Instance 3: net = −0.3047, y = 0.4244 → w1 = −0.1122, w2 = −0.1422, b = −0.6169.
    >
    > Instance 4: net = −0.8713, y = 0.2950 → w1 = 0.2403, w2 = 0.2103, b = −0.2644.
    >
    > Instance 5: net = −0.2644, y = 0.4343 → w1 = 0.2403, w2 = 0.2103, b = −0.4816.

!!! warning "易错点"
    - b 的更新不乘 x；用**更新后**的值算下一个样本，5 组 (w1, w2, b) 都要写。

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
    **最终答案（官方）**

    Yes. It is possible.

    (1) gender = female，race = white，child = no

    (2) However, we could not know the exact value of the input attribute "married".

    **考场标准答法（English）**

    > Yes, it is possible. The ensemble uses majority voting over the 3 classifiers. Since income = low, Classifier 3 predicts Yes. For the ensemble to predict No, at least 2 classifiers must predict No, so both Classifier 1 and Classifier 2 must predict No.
    >
    > Classifier 1 (income = low) predicts No only if child = no. Classifier 2 predicts No only if gender = female and race = white.
    >
    > (1) gender = female, race = white, child = no (and income = low is given).
    >
    > (2) The attribute "married" cannot be found: it is only tested in Classifier 3 under income = high, so it does not affect any prediction for this customer.

!!! warning "易错点"
    - 先找票已确定的分类器（Classifier 3 在 income = low 时必投 Yes）；(2) 要写出 Married 及原因。

---

## Q4 · 树状图信息是否足够 + 3-NN 分类 (20 分) { #q4 }

### (a) 已知部分簇间距离，能否画出树状图？ { #q4a }

<span class="src src-final">历年 Final 2019 Q4(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q5(a)](final-2020.md#q5)（给出的正是 a、b、c、d、e 在 2.0、3.0、4.0、5.0 处合并的树状图）。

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
    **最终答案（官方）**

    No.
    We know that the whole dataset can be split into two clusters, {a, b} and {c, d, e}.
    Consider cluster {c, d, e}. We do not know the hierarchy for points c, d, and e.
    We need two kinds of additional information, D({c}, {e}) and D({d}, {e}), to draw the dendrogram.

    **考场标准答法（English）**

    > No. From the given information, the whole dataset is split into {a, b} and {c, d, e} at distance 5.0, and a and b are merged at 2.0. However, we do not know the hierarchy inside {c, d, e}: we only know D({c}, {d}) = 3.0, so we cannot tell whether c and d are merged first, or c and e, or d and e. We need two additional pieces of information, D({c}, {e}) and D({d}, {e}), to draw the dendrogram.

!!! warning "易错点"
    - 不要直接画图：D({c}, {e})、D({d}, {e}) 未知，c–d 最先合并没有保证，答 No。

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
    **到 (10, 4) 的距离**

    | Record | (Temp, Weight) | 差值平方和 | 距离 | React |
    |---|---|---|---|---|
    | 13 | (12, 4) | 4 + 0 = 4 | 2.00 | Yes |
    | 8 | (8, 6) | 4 + 4 = 8 | 2.83 | No |
    | 9 | (6, 4) | 16 + 0 = 16 | 4.00 | Yes |
    | 14 | (16, 6) | 36 + 4 = 40 | 6.32 | Yes |
    | 6 | (14, 10) | 16 + 36 = 52 | 7.21 | No |

    最近 3 个：13（Yes）、8（No）、9（Yes），第 4 名 14（6.32）不并列 ⇒ 预测 **Yes**。

    **最终答案（官方）**

    We predict that the chemical will have a reaction when the temperature is equal to 10 and the weight of this chemical is equal to 4. The 3 nearest neighbors are 8, 9 and 13.

    **考场标准答法（English）**

    > Prediction: Yes. We compute the Euclidean distance from the query (10, 4) to every record. The three smallest are record 13 (12, 4) with distance 2, record 8 (8, 6) with distance √8 ≈ 2.83, and record 9 (6, 4) with distance 4 (the next one, record 14, has distance √40 ≈ 6.32). Their labels are Yes, No and Yes, so by majority voting the 3-NN classifier predicts Yes (a reaction occurs).

---

## Q5 · GRU 在 t = 3 的前向传播与误差 (20 分) { #q5 }

<span class="src src-final">历年 Final 2019 Q5</span> <span class="ans ans-official">有官方解答</span>

同题：[Final 2022 Q4](final-2022.md#q4)（参数、$x_3$、$y_2$、目标值完全相同，2022 年原样重考）。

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

!!! tip "同题"
    本题与 [Final 2022 Q4](final-2022.md#q4) 相同，完整分步解析见该处。

---

## Q6 · Skyline 与子空间 skyline（含证明） (20 分) { #q6 }

<span class="src src-final">历年 Final 2019 Q6</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 C10（[PHW3-Q10](../lectures/L18-advanced-topics.md#PHW3-Q10)，数据与问法完全相同）。类似题：[Final 2020 Q10](final-2020.md#q10)、[Final 2022 Q8(a)](final-2022.md#q8)。

**知识点**：[L18 高级专题](../lectures/L18-advanced-topics.md)

!!! question "题目（原文）"
    **Q6 (20 Marks)**

    Consider three dimensions (D1, D2, D3). Let D = {D1, D2, D3}.
    There are the following five data points:

    a: (4, 2, 1), b: (6, 5, 5), c: (1, 2, 2), d: (7, 2, 1), e: (1, 2, 3)

    Suppose that a smaller value is more preferable.

    (a) Which points are in the skyline?

    (b) If we project all data points to a subspace D' (D' ⊂ D), then we can determine the subspace skyline in D' (an object whose projection is not dominated by the projections of other objects is in the subspace skyline). We call D the full space.

    (i) For the above data set, determine the skyline for each of the 2-dimensional subspaces, which are {D1, D2}, {D2, D3} and {D1, D3}. That is, which points are in the subspace skyline in each subspace?

    (ii) Is it true that a skyline object in the full space D is always a skyline object in a subspace D' ⊂ D? Why?

    (iii) Is it true that a skyline object in a subspace D' (D' ⊂ D) is always a skyline object in the full space D? Why?

    (iv) Let S' be the subspace skyline for a subspace D' and S be the skyline for the full space D. Prove that there exists a point p in S' such that p is in S.

??? success "分步解析与答案"
    **(a)** a 支配 b、d；c 支配 e；a、c 不可比 ⇒ Skyline = **{a, c}**

    **(b)(i) 三个二维子空间**

    | 点 | {D1, D2} | {D2, D3} | {D1, D3} |
    |---|---|---|---|
    | a | (4, 2) | (2, 1) | (4, 1) |
    | b | (6, 5) | (5, 5) | (6, 5) |
    | c | (1, 2) | (2, 2) | (1, 2) |
    | d | (7, 2) | (2, 1) | (7, 1) |
    | e | (1, 2) | (2, 3) | (1, 3) |

    - **{D1, D2}**：c、e 都投影成 (1, 2)，相同的点互不支配；(1, 2) 支配 a (4, 2)、d (7, 2)、b (6, 5)。Skyline = **{c, e}**。
    - **{D2, D3}**：a、d 都投影成 (2, 1)，互不支配；(2, 1) 支配 c (2, 2)、e (2, 3)、b (5, 5)。Skyline = **{a, d}**。
    - **{D1, D3}**：a (4, 1) 支配 d (7, 1) 和 b；c (1, 2) 支配 e (1, 3) 和 b；a 和 c 不可比。Skyline = **{a, c}**。

    **最终答案（官方）**

    - (a) Skyline = {a, c}
    - (b)(i) {D1, D2}：{c, e}；{D2, D3}：{a, d}；{D1, D3}：{a, c}
    - (b)(ii) No. For example, a is a skyline point w.r.t. D, but not a skyline point w.r.t. {D1, D2}.
    - (b)(iii) No. For example, e is a skyline point w.r.t. {D1, D2}, but not a skyline point w.r.t. D.
    - (b)(iv) 反证法（分 D' 是否含 q 严格优于 p 的维度两种情况），见下方英文答法。

    **考场标准答法（English）**

    > (a) Skyline = {a, c}. (a dominates b and d; c dominates e; a and c do not dominate each other.)
    >
    > (b)(i) Subspace {D1, D2}: skyline = {c, e}. Subspace {D2, D3}: skyline = {a, d}. Subspace {D1, D3}: skyline = {a, c}.
    >
    > (ii) No. For example, a is a skyline point w.r.t. D, but it is not a skyline point w.r.t. {D1, D2} because its projection (4, 2) is dominated by c's projection (1, 2).
    >
    > (iii) No. For example, e is a skyline point w.r.t. {D1, D2}, but it is not a skyline point w.r.t. D because it is dominated by c.
    >
    > (iv) Proof by contradiction. Suppose that for every p ∈ S', p ∉ S. Take p ∈ S'. Since p ∉ S, there exists q ∈ S which dominates p w.r.t. D, i.e., q.Di ≤ p.Di for all Di ∈ D and q.Di' < p.Di' for some Di' ∈ D.
    >
    > Case 1: D' contains such a Di'. Then q dominates p w.r.t. D', so p ∉ S', a contradiction.
    >
    > Case 2: D' contains no such Di'. Then q.Di ≤ p.Di for all Di ∈ D'. Since p ∈ S', no point (including q) dominates p w.r.t. D', so q.Di = p.Di for all Di ∈ D'. Hence q ∈ S'. Since q ∈ S, q is in both S' and S, a contradiction.
    >
    > Therefore, there exists a point p in S' such that p is in S.

!!! warning "易错点"
    - 投影相同的点互不支配：{D1, D2} 中 c、e 都是 (1, 2)，**都在** skyline；{D2, D3} 中 a、d 同理。
    - (ii)(iii) 必须举具体反例。

---

## Q7 · 散点图 skyline + Hoeffding tree (20 分) { #q7 }

### (a) 从散点图读出 skyline（越大越好） { #q7a }

<span class="src src-final">历年 Final 2019 Q7(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：历年课堂练习 Exercise 12 Q1（[PEX12-Q1](../lectures/L18-advanced-topics.md#PEX12-Q1)，同样是散点图、越大越好）、[Final 2022 Q8(a)](final-2022.md#q8)。

**知识点**：[L18 高级专题](../lectures/L18-advanced-topics.md)

!!! question "题目（原文）"
    **Q7 (20 Marks)**

    (a) Suppose we are given the following points. Their x coordinates and y coordinates are shown as follows.

    [Figure: a scatter plot with x-axis ticks 1–10 and y-axis ticks 1–10, showing 13 points labelled a, b, c, d, e, f, g, h, i, k, l, m, n (there is no point "j").]

    原卷只给散点图，下面是读图所得的**近似坐标**：

    | Point | a | b | c | d | e | f | g | h | i | k | l | m | n |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | x | 1 | ≈2 | 3.6 | 6.4 | 4.4 | 5.4 | 5.8 | 4 | 3 | 9.1 | 8 | 5.9 | 7.9 |
    | y | 9 | 10 | 6.6 | 8.1 | 5.5 | 4.3 | 6.9 | 2.8 | 2 | 3.7 | 1 | 3 | 3 |

    示意图：

    ```text
    10 | .  b  .  .  .  .  .  .  .  .
     9 | a  .  .  .  .  .  .  .  .  .
     8 | .  .  .  .  .  d  .  .  .  .
     7 | .  .  .  c  .  g  .  .  .  .
     6 | .  .  .  e  .  .  .  .  .  .
     5 | .  .  .  .  .  .  .  .  .  .
     4 | .  .  .  .  f  .  .  .  k  .
     3 | .  .  .  h  .  m  .  n  .  .
     2 | .  .  i  .  .  .  .  .  .  .
     1 | .  .  .  .  .  .  .  l  .  .
       +------------------------------
         1  2  3  4  5  6  7  8  9 10
    ```

    Suppose that, for each coordinate, a larger value is more preferable. What is the skyline in this example?

??? success "分步解析与答案"
    越大越好：一个点被支配 ⇔ 它的**右上方**（含正右、正上）还有别的点。

    | 点 | 被谁支配 |
    |---|---|
    | a (1, 9) | b (2, 10) |
    | c、e、f、g | d（右上方） |
    | h、i、m | d（也被其他点支配） |
    | l (8, 1)、n (7.9, 3) | k (9.1, 3.7) |

    **最终答案（官方）**：Skyline = **{b, d, k}**

    **考场标准答法（English）**

    > Skyline = {b, d, k}. With larger values preferred, b has the largest y and k has the largest x, so neither is dominated; d is not dominated because every point with a larger x (k, l, n) has a much smaller y. Every other point has some point with both a larger (or equal) x and a larger (or equal) y, e.g., a is dominated by b, c/e/f/g are dominated by d, and l/n are dominated by k.

!!! warning "易错点"
    - 越大越好；不要漏掉中间的 d。

### (b) Hoeffding tree：ε、分裂条件、信息增益、是否分裂 { #q7b }

<span class="src src-final">历年 Final 2019 Q7(b)</span> <span class="ans ans-official">有官方解答</span>

同题：[Final 2022 Q8(b)](final-2022.md#q8b)（更新后的计数、δ、答案完全相同）。类似题：2026 年课堂练习「用计数器表示 Info(T_black)」（[EX26-11Nov-1](../lectures/L13-other-data-stream.md#EX26-11Nov-1)）。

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

!!! tip "同题"
    本题与 [Final 2022 Q8(b)](final-2022.md#q8b) 相同，完整分步解析见该处。

---

## Q8 · 数据仓库物化视图 + SVM 目标函数 (20 分) { #q8 }

### (a) 由物化视图推出 COUNT 与 AVG 查询 { #q8a }

<span class="src src-final">历年 Final 2019 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：2026 HW3 Q1（[HW26-3-Q1](../lectures/L11-data-warehouse.md#HW26-3-Q1)，同一张表 T）。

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
    Q1/Q3/Q5 按 (part, customer) 分组（细），Q2/Q4/Q6 只按 part 分组（粗）。SUM、COUNT 可由细到粗直接相加；AVG 不行。

    **(i) 能**：$\text{COUNT}(p)=\sum_{c}C_{p,c}$，只读 Q3（1GB）。

    **(ii) 不能**：各 (p, c) 组记录数不同，须按记录数 $C_{p,c}$（来自 Q3）加权：

    $$
    \text{AVG}(p)=\frac{\sum_c A_{p,c}\times C_{p,c}}{\sum_c C_{p,c}}
    $$

    读 Q5 + Q3 = **2GB**，最小（单个视图不够，原表要 10GB）。

    官方给的伪代码：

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

    **最终答案（官方）**

    - (i) Yes. For each part p, we count the total number of records in the answer of Q3 and insert a record (p, C) into the answer of Q4.
    - (ii) No. We need one additional kind of information, the answer of Q3, in addition to the answer of Q5. The total access cost is 2GB only (the minimum access cost). 然后是上面的伪代码。

    **考场标准答法（English）**

    > (i) Yes. Each row of the answer of Q3 is (p, c, C), where C is the number of records in T with part p and customer c. For each part p, we sum up the counts C over all customers c with part p, obtaining the total number of records for p, and insert (p, total) into the answer of Q4. Only the answer of Q3 (1GB) is accessed.
    >
    > (ii) No. AVG is not distributive: the average price of a part is not the average of the per-(part, customer) averages, because different combinations have different numbers of records. We need one additional kind of information, the answer of Q3 (the count C for each combination). For each part p, AVG(p) = Σ_c (A × C) / Σ_c C, where A comes from Q5 and C comes from Q3. The total access cost is 1GB + 1GB = 2GB, which is the minimum.

!!! warning "易错点"
    - COUNT 合并是把 Q3 的计数**相加**，不是数 Q3 有多少行。

### (b) SVM：为什么要改写目标函数；约束有多少个 { #q8b }

<span class="src src-final">历年 Final 2019 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 B10（[PHW2-Q10](../lectures/L08-svm.md#PHW2-Q10)，题目与官方答案完全相同）。类似题：[Final 2020 Q6](final-2020.md#q6)（SVM 是二次规划）、[Final 2022 Q3(b)](final-2022.md#q3)（写出线性 SVM 的二次规划）。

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
    **最终答案（官方）**

    - (i) We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.
    - (ii) 200

    **考场标准答法（English）**

    > (i) Maximizing 2/sqrt(w1² + w2²) is equivalent to minimizing w1² + w2², so the optimal solution is unchanged. We re-write it to transform the objective function from a non-linear form into a quadratic form. Since the constraints y(w1x1 + w2x2 + b) ≥ 1 are linear, the problem becomes a quadratic programming problem, which has many existing efficient techniques.
    >
    > (ii) 200. There is one constraint for each record (data point), and there are 200 records.

!!! warning "易错点"
    - (i) 关键词 **non-linear → quadratic**、**quadratic programming**；(ii) 是记录数 200，不是属性数 2 或变量数 3。

---

## Q9 · ID3 vs CART 反例 + 基于熵的子空间聚类 (20 分) { #q9 }

### (a) Imp-CART(A) > Imp-CART(B) 是否一定推出 Imp-ID3(A) > Imp-ID3(B)？ { #q9a }

<span class="src src-final">历年 Final 2019 Q9(a)</span> <span class="ans ans-official">有官方解答</span>

同题：历年作业 B07(d)（[PHW2-Q7](../lectures/L07-classification.md#PHW2-Q7)，题目与官方答案相同）。类似题：[Final 2020 Q2](final-2020.md#q2)（CART 建树）。

**知识点**：[L07 分类](../lectures/L07-classification.md)

!!! question "题目（原文）"
    **Q9 (20 Marks)**

    (a) We know how to compute the impurity measurement of an attribute A under the ID3 decision tree, denoted by Imp-ID3(A) (where Imp-ID3(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under ID3)). We also know how to compute the impurity measurement of an attribute A under the CART decision tree, denoted by Imp-CART(A) (where Imp-CART(A) is defined to be the information gain used with attribute A for splitting (i.e., Gain(A, T) defined under CART)). Consider two attributes A and B. Is it always true that if **Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?** If yes, please show that it is true. Otherwise, please give a counter example showing that this is not true and then explain it.

??? success "分步解析与答案"
    ID3 用熵、CART 用 Gini，属性排序不一定相同；构造反例：CART 下 A 更好、ID3 下 B 更好。

    **官方反例**

    | 量 | 值 |
    |---|---|
    | P(Insurance = Yes)，P(Insurance = No) | 1/2，1/2 |
    | P(A = 0)，P(A = 1) | 1/2，1/2 |
    | P(Yes \| A = 0)，P(No \| A = 0) | 3/4，1/4 |
    | P(Yes \| A = 1)，P(No \| A = 1) | 3/4，1/4 |
    | P(B = 0)，P(B = 1) | 1/8，7/8 |
    | P(Yes \| B = 0)，P(No \| B = 0) | 1，0 |
    | P(Yes \| B = 1)，P(No \| B = 1) | 1/3，2/3 |

    **ID3**：Info(T) = 1；A 两支都是 (3/4, 1/4)，Info = 0.8113，Gain(A, T) = 0.1887；B：Info(T₀) = 0，Info(T₁) = 0.9183，Info(B, T) = 7/8 × 0.9183 = 0.8035，Gain(B, T) = 0.1965 ⇒ **Imp-ID3(A) < Imp-ID3(B)**。

    **CART**（[L07 · CART 的不纯度度量：Gini](../lectures/L07-classification.md#s25)）：Info(T) = 1/2；A：1 − 9/16 − 1/16 = 0.375，Gain(A, T) = 0.125；B：Info(T₁) = 1 − 1/9 − 4/9 = 0.444，Info(B, T) = 0.3885，Gain(B, T) = 0.1115 ⇒ **Imp-CART(A) > Imp-CART(B)**。

    **最终答案（官方）**：No. 给出上面的反例，在该例中 "Imp-CART(A) > Imp-CART(B)" but "Imp-ID3(A) < Imp-ID3(B)"。

    **考场标准答法（English）**

    > No. Counter example: P(Insurance = Yes) = P(Insurance = No) = 1/2. For attribute A: P(A = 0) = P(A = 1) = 1/2, P(Yes | A = 0) = P(Yes | A = 1) = 3/4. For attribute B: P(B = 0) = 1/8 with P(Yes | B = 0) = 1, and P(B = 1) = 7/8 with P(Yes | B = 1) = 1/3.
    >
    > ID3: Info(T) = 1. Info(A, T) = 1/2·0.8113 + 1/2·0.8113 = 0.8113, so Gain(A, T) = 0.1887. Info(B, T) = 1/8·0 + 7/8·0.9183 = 0.8035, so Gain(B, T) = 0.1965. Thus Imp-ID3(A) < Imp-ID3(B).
    >
    > CART: Info(T) = 1 − (1/2)² − (1/2)² = 1/2. Info(A, T) = 0.375, so Gain(A, T) = 0.125. Info(B, T) = 7/8·0.444 = 0.3885, so Gain(B, T) = 0.1115. Thus Imp-CART(A) > Imp-CART(B).
    >
    > In conclusion, it is possible that Imp-CART(A) > Imp-CART(B) but Imp-ID3(A) < Imp-ID3(B).

!!! warning "易错点"
    - 答 No 必须给具体反例并算出数值；CART 的 Info(T) 是 1/2，不是 1。

### (b) 基于熵的子空间聚类（网格 4×4×4，阈值 2.0） { #q9b }

<span class="src src-final">历年 Final 2019 Q9(b)</span> <span class="ans ans-official">有官方解答</span>

同题：2026 课堂练习 Exercise 4 Q5（[EX26-7Oct-1](../lectures/L06-subspace-clustering.md#EX26-7Oct-1)）。同一组 10 个点：[Final 2020 Q8](final-2020.md#q8)、[Final 2022 Q5](final-2022.md#q5)。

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
    按 Apriori 逐层，熵 ≤ 2.0 进 $L_k$（[L06 · 用 Apriori 找出所有低熵子空间](../lectures/L06-subspace-clustering.md#s48)）。

    各点所在格子见英文答法首段。

    **Size 1**

    | 维度 | 单元 1 | 单元 2 | 单元 3 | 单元 4 | 熵 |
    |---|---|---|---|---|---|
    | X | X1: 0 | X2: 0.4 | X3: 0.4 | X4: 0.2 | 1.52 |
    | Y | Y1: 0.2 | Y2: 0.4 | Y3: 0 | Y4: 0.4 | 1.52 |
    | Z | Z1: 0.4 | Z2: 0 | Z3: 0.4 | Z4: 0.2 | 1.52 |

    $H(X)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52$，Y、Z 同为 1.52，都 ≤ 2.0 ⇒ L1 = {{X}, {Y}, {Z}}

    **Size 2**：C2 = {XY, XZ, YZ}。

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

    $$
    H(YZ)=-0.1\log 0.1\times 4-0.2\log 0.2\times 3=2.72>2.0
    $$

    所以 L2 = {XY}。

    **Size 3**：XYZ 的子集 XZ、YZ 不在 L2，被 Prune，C3 = ∅。

    **最终答案（官方）**：Subspaces = {{X}, {Y}, {Z}, {X, Y}}

    **考场标准答法（English）**

    > Cells: (11,13,5) → (X2,Y2,Z1), (12,11,21) → (X2,Y2,Z3), (11,17,27) → (X2,Y2,Z3), (13,14,38) → (X2,Y2,Z4), (22,37,36) → (X3,Y4,Z4), (24,31,27) → (X3,Y4,Z3), (25,35,21) → (X3,Y4,Z3), (29,34,4) → (X3,Y4,Z1), (35,5,4) → (X4,Y1,Z1), (36,6,5) → (X4,Y1,Z1).
    >
    > Size 1: densities of X are X1 0, X2 0.4, X3 0.4, X4 0.2, so H(X) = −0.4 log 0.4 − 0.4 log 0.4 − 0.2 log 0.2 = 1.52. Similarly H(Y) = 1.52 and H(Z) = 1.52. All ≤ 2.0, so L1 = {{X}, {Y}, {Z}}.
    >
    > Size 2: C2 = {XY, XZ, YZ}. H(XY) = 1.52 (cells 0.4, 0.4, 0.2). H(XZ) = −0.1 log 0.1 × 4 − 0.2 log 0.2 × 3 = 2.72. H(YZ) = 2.72. So L2 = {XY}.
    >
    > Size 3: the only candidate XYZ is pruned because XZ and YZ are not in L2, so C3 = ∅.
    >
    > Subspaces containing good clusters: {X}, {Y}, {Z}, {X, Y}.

!!! warning "易错点"
    - 格子边界：Z = 21 → Z3；答案要包含一维子空间 {X}、{Y}、{Z}。

---

## Q10 · 用 Space-Saving 做滑动窗口：最大相对误差 (20 分) { #q10 }

<span class="src src-final">历年 Final 2019 Q10</span> <span class="ans ans-official">有官方解答</span>

类似题：2026 HW3 Q3（[HW26-3-Q3](../lectures/L12-data-stream.md#HW26-3-Q3)，同样是 batch-based 滑动窗口复用 Space-Saving）。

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
    核心：最多存 Y 个条目时最大误差是 1/Y（[L12 · 最大误差 E ≤ 1/M](../lectures/L12-data-stream.md#s40)）；算出每个摘要的条目数，再说明 4 批合起来误差比例不变。

    **最终答案（官方）**

    Since the memory is divided into four equal parts, each part occupies 4096/4 = 1024 bytes.
    Consider a single part. This part stores a summary X which contains two components. The second component X.p occupies 4 bytes. Thus, the first component X.E occupies 1024 − 4 = 1020 bytes. Since each entry occupies 12 bytes, the first component X.E can store 1020/12 = 85 entries. The greatest error in any estimated frequency (in fraction) within this summary X is equal to 1/85 = 0.011765.
    Consider 4 parts together. The greatest error in any estimated frequency (in count) is equal to 1/85 × 4B = 4B/85. The greatest error in any estimated frequency (in fraction) is equal to 4B/85 × 1/4B = 1/85 = **0.011765**.

    **考场标准答法（English）**

    > Each of the four parts of M2 has 4096/4 = 1024 bytes. In one part, X.p takes 4 bytes, so X.E has 1024 − 4 = 1020 bytes and can store 1020/12 = 85 entries (Y = 85). Hence the greatest error in any estimated frequency (in fraction) within one summary is 1/85, i.e., at most B/85 in count for one batch.
    >
    > Over the 4 recent batches, the greatest error in count is 4 × B/85 = 4B/85, and in fraction it is (4B/85)/(4B) = 1/85 = 0.011765.

!!! warning "易错点"
    - 先减 X.p 的 4 bytes 再除以 12（1020/12 = 85）；4 批合并不改变误差比例，不是 4/85。

---

!!! abstract "小结"
    - GRU：$r_t=\sigma(W_r[x_t,y_{t-1}]+b_r)$，$a_t=\tanh(W_a[x_t,r_t\cdot y_{t-1}]+b_a)$，$u_t=\sigma(W_u[x_t,y_{t-1}]+b_u)$，$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$
    - Hoeffding：$\varepsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$，分裂条件 Gain(A) − Gain(B) > ε
    - Space-Saving：$E\le 1/M$（M = 能存的条目数）
