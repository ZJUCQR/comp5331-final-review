# 历年 Final 2020 真题精讲

<span class="src src-final">历年 Final 2020</span> <span class="ans ans-site">无官方答案</span>

2020-12-17 线上开卷 · 2 小时 · 10 题 × 20 分（Q2、Q3、Q7 有 A/B 两版）。

## 本卷概览 { #overview }

| 题号 | 分值 | 考点 | 知识点 |
|---|---|---|---|
| [Q1](#q1) | 20 | FP-growth 条件树递归，反推原始 FP-tree | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q2](#q2) | 20 | CART（Gini）+ 预测，支持度、置信度，Apriori | [L07 分类](../lectures/L07-classification.md)、[L01 关联规则挖掘](../lectures/L01-association-rules.md) |
| [Q3](#q3) | 20 | median linkage 层次聚类 + dendrogram | [L03 聚类](../lectures/L03-clustering.md) |
| [Q4](#q4) | 20 | 贪心选 4 个物化视图（benefit 表） | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q5](#q5) | 20 | 树状图切 2 簇，DBSCAN，BIRCH 直径 D | [L03 聚类](../lectures/L03-clustering.md)、[L04 其他聚类方法](../lectures/L04-other-clustering.md) |
| [Q6](#q6) | 20 | SVM 二次规划，tanh 单神经元训练，NN vs RNN | [L08 支持向量机](../lectures/L08-svm.md)、[L09 神经网络](../lectures/L09-neural-network.md)、[L10 循环神经网络](../lectures/L10-rnn.md) |
| [Q7](#q7) | 20 | BBN 由后验反推 x、y，BBN 缺点 | [L07 分类](../lectures/L07-classification.md) |
| [Q8](#q8) | 20 | 稠密单元、熵方法，链式法则证明 | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q9](#q9) | 20 | PageRank：随机矩阵、spider trap、总和守恒 | [L14 Web 数据库](../lectures/L14-web-databases.md) |

## Q1 · FP-growth：条件 FP-tree 递归与反推原始 FP-tree (20 分) { #q1 }

<span class="src src-final">历年 Final 2020 Q1</span> <span class="ans ans-official">有官方解答</span>

Final 2026 原题重考，官方答案见 [2026 Q1](final-2026.md#q1)。

**知识点**：[L02 FP-树](../lectures/L02-fp-tree.md)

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
    **思路**：对 {b} 条件树继续做 FP-growth。头表从下往上处理 d → a → f → g。条件项集的支持度 = 树中该项所有结点计数之和。前缀路径删掉条件频率 < 3 的项，再按条件频率降序重排（同频按字母序）后插入新树。条件树是单一路径时直接枚举组合。

    **Step 0 · 拆路径**（(b) 也要用）：结点上"在此结束"的路径条数 = 结点计数 − 孩子计数之和。

    | {b} 树中的路径 | 在此结束的条数 | 对应的含 b 事务（只看频繁项） |
    |---|---|---|
    | g | 9 − 4 − 3 = 2 | {g, b} × 2 |
    | g → f | 4 − 3 = 1 | {g, f, b} × 1 |
    | g → f → a | 3 | {g, f, a, b} × 3 |
    | g → d | 3 | {g, d, b} × 3 |
    | f | 4 − 3 = 1 | {f, b} × 1 |
    | f → a → d | 3 | {f, a, d, b} × 3 |
    | 合计 | 13 | = sup({b}) ✓ |

    **Step 1 · 处理 d：条件项集 {d, b}，支持度 3 + 3 = 6**

    d 的两个结点的前缀路径：

    - d:3（g:9 的孩子）→ 前缀 (g:3)
    - d:3（f:4 → a:3 下面）→ 前缀 (f:3, a:3)

    条件频率 a = 3，f = 3，g = 3，都 ≥ 3。同频按字母序排成 a, f, g，插入后：

    ```text
    Cond. FP-tree on {d, b}   (support = 6)      header: a, f, g
    root
    ├── a:3
    │   └── f:3
    └── g:3
    ```

    不是单一路径，继续递归，头表从下往上 g, f, a：

    - g → {g, d, b}，支持度 3。g:3 直接挂在 root 下，前缀路径为空 → 条件 FP-tree 为空。
    - f → {f, d, b}，支持度 3。前缀路径 (a:3)，a 频率 3 ≥ 3 → 条件 FP-tree 为 root → a:3。单一路径，直接生成 {a, f, d, b}:3。
    - a → {a, d, b}，支持度 3。a:3 直接挂在 root 下，前缀为空 → 条件 FP-tree 为空。

    **Step 2 · 处理 a：条件项集 {a, b}，支持度 3 + 3 = 6**

    a 的两个结点的前缀路径：

    - a:3（root → g:9 → f:4 下面）→ 前缀 (g:3, f:3)
    - a:3（root → f:4 下面）→ 前缀 (f:3)

    条件频率 f = 3 + 3 = 6，g = 3，按条件频率重排为 f, g，两条路径共享 f 结点：

    ```text
    Cond. FP-tree on {a, b}   (support = 6)      header: f, g
    root
    └── f:6
        └── g:3
    ```

    单一路径 → 枚举组合，支持度取所选结点计数的最小值：{f, a, b}:6，{g, a, b}:3，{f, g, a, b}:min(6, 3) = 3。

    **Step 3 · 处理 f：条件项集 {f, b}，支持度 4 + 4 = 8**

    前缀路径：f:4（g:9 下）→ (g:4)，f:4（root 下）→ 空。g 频率 4 ≥ 3：

    ```text
    Cond. FP-tree on {f, b}   (support = 8)      header: g
    root
    └── g:4
    ```

    单一路径 → 生成 {g, f, b}:4。

    **Step 4 · 处理 g：条件项集 {g, b}，支持度 9**。g:9 直接挂在 root 下，前缀为空 → 条件 FP-tree 为空。

    **汇总**：头表自下而上 d → a → f → g：

    | 条件项集:支持度 | 条件 FP-tree | 单路径输出 |
    |---|---|---|
    | {d, b}:6 | root → a:3 → f:3，root → g:3 | |
    | {g, d, b}:3 | 空 | |
    | {f, d, b}:3 | root → a:3 | {a, f, d, b}:3 |
    | {a, d, b}:3 | 空 | |
    | {a, b}:6 | root → f:6 → g:3 | {f, a, b}:6，{g, a, b}:3，{f, g, a, b}:3 |
    | {f, b}:8 | root → g:4 | {g, f, b}:4 |
    | {g, b}:9 | 空 | |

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
    **结论**：Yes，原始 FP-tree 唯一确定。把所有事务分成"含 b"和"不含 b"两部分，含 b 的部分由 {b} 条件树确定，不含 b 的部分由附加信息确定。

    **Step 1 · 全局频繁项与排序**

    | 项 | a | b | c | d | e | f | g |
    |---|---|---|---|---|---|---|---|
    | 支持度 | 13 | 13 | 2 | 14 | 1 | 28 | 19 |
    | ≥ 3？ | 是 | 是 | 否 | 是 | 否 | 是 | 是 |

    c (2)、e (1) 不频繁，不进树。频繁项按支持度降序为 f 28、g 19、d 14、a 13、b 13（a、b 同为 13 按字母序），全局顺序 f → g → d → a → b，b 排最后。

    **Step 2 · 含 b 的事务由 {b} 条件树确定**

    b 在全局顺序中排最后，所以每个 b 结点的前缀路径就是该事务除 b 外的全部频繁项。{b} 条件树里 f、g、d、a 都 ≥ 3，没有项被删，且 9 + 4 = 13 = sup({b})，所以它完整记录了所有含 b 的事务。把 (a) Step 0 的路径换回全局顺序：

    | {b} 树中的路径 | 条数 | 事务（全局顺序） |
    |---|---|---|
    | g | 2 | g, b |
    | g → f | 1 | f, g, b |
    | g → f → a | 3 | f, g, a, b |
    | g → d | 3 | g, d, b |
    | f | 1 | f, b |
    | f → a → d | 3 | f, d, a, b |

    在含 b 的事务中数：f = 1 + 3 + 1 + 3 = 8，g = 2 + 1 + 3 + 3 = 9，d = 3 + 3 = 6，a = 3 + 3 = 6，{f, g} 同时出现 1 + 3 = 4 次，{a, d} 同时出现 3 次。

    **Step 3 · 不含 b 的事务由附加信息确定**

    附加信息说明不含 b 时 f 只单独出现或与 g 同现，g 只单独出现或与 f 同现，a、d 同理。所以不含 b 的事务（只看频繁项）只能是下面 6 种。每种的条数 = 总数 − 含 b 的部分 − 已算进项对的部分：

    | 事务 | {f, g} | {f} | {g} | {a, d} | {a} | {d} |
    |---|---|---|---|---|---|---|
    | 个数 | 9 − 4 = 5 | 28 − 8 − 5 = 15 | 19 − 9 − 5 = 5 | 7 − 3 = 4 | 13 − 6 − 4 = 3 | 14 − 6 − 4 = 4 |

    **Step 4 · 按全局顺序 f, g, d, a, b 插入所有事务**

    | 排好序的频繁项 | 条数 | | 排好序的频繁项 | 条数 |
    |---|---|---|---|---|
    | f, g, b | 1 | | f, g | 5 |
    | f, g, a, b | 3 | | f | 15 |
    | f, b | 1 | | g | 5 |
    | f, d, a, b | 3 | | d, a | 4 |
    | g, b | 2 | | a | 3 |
    | g, d, b | 3 | | d | 4 |

    f 开头的 1 + 3 + 1 + 3 + 5 + 15 = 28 条共享 f:28，其中第二项是 g 的 1 + 3 + 5 = 9 条共享 g:9。g 开头的 2 + 3 + 5 = 10 条共享 g:10。d 开头的 4 + 4 = 8 条共享 d:8，其中 4 条继续到 a:4。只有 a 的 3 条形成 a:3。原始 FP-tree：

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

## Q2 · CART 决策树 + 关联规则 (20 分) { #q2 }

<span class="src src-final">历年 Final 2020 Q2</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L07 分类](../lectures/L07-classification.md)、[L01 关联规则挖掘](../lectures/L01-association-rules.md)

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
    **思路**：CART 用 Gini 指数 $I=1-p_{yes}^2-p_{no}^2$。Info(A, T) = 按属性 A 分裂后各分支 Gini 按记录数的加权平均，Gain(A, T) = Info(T) − Info(A, T)，选 Gain 最大的属性分裂。

    **(i) Step 1 · 根结点**：记录 {1, …, 8}，4 yes / 4 no。

    Info(T) = 1 − 0.5² − 0.5² = 0.5

    逐个属性试分裂，先算各分支的 Gini：

    | 属性 | 分支（记录号） | yes / no | 分支 Gini |
    |---|---|---|---|
    | Have_iPhone | yes {1, 2} | 2 / 0 | 0 |
    | Have_iPhone | no {3, 4, 5, 6, 7, 8} | 2 / 4 | $1-(\frac13)^2-(\frac23)^2=0.4444$ |
    | Income | high {1, 2, 4} | 3 / 0 | 0 |
    | Income | medium {3, 5, 6, 7, 8} | 1 / 4 | $1-0.2^2-0.8^2=0.32$ |
    | Age | old {1, 4, 7, 8} | 2 / 2 | $1-0.5^2-0.5^2=0.5$ |
    | Age | young {2, 3, 5, 6} | 2 / 2 | 0.5 |

    再按分支记录数加权，求 Gain：

    | 属性 | Info(A, T) | Gain |
    |---|---|---|
    | Have_iPhone | 2/8 × 0 + 6/8 × 0.4444 = 0.3333 | 0.1667 |
    | Income | 3/8 × 0 + 5/8 × 0.32 = 0.2 | **0.3** |
    | Age | 4/8 × 0.5 + 4/8 × 0.5 = 0.5 | 0 |

    Income 的 Gain 最大，根结点按 Income 分裂。

    **Step 2 · 两个子结点**

    - Income = high {1, 2, 4}：3 条，≤ 3，按题目规定不再分裂。3 条全是 yes → 叶 yes。
    - Income = medium {3, 5, 6, 7, 8}：5 条，继续分裂。1 yes（记录 3）/ 4 no，Info = 0.32。

    在 medium 结点上试分裂，加权分母是本结点的 5 条：

    - Have_iPhone：5 条都是 no，只有一个取值，分不开，Gain(Have_iPhone) = 0。Income 在本结点也只剩 medium，Gain 同样为 0。
    - Age：young {3, 5, 6} 为 1 yes / 2 no，Gini = 0.4444。old {7, 8} 为 0 yes / 2 no，Gini = 0。Gain(Age) = 0.32 − 3/5 × 0.4444 = 0.0533 > 0 → 按 Age 分。

    **Step 3 · 孙结点**：两个子节点都 ≤ 3 条 → 叶。Age = young {3, 5, 6} 为 1 yes / 2 no，按多数预测 no。Age = old {7, 8} 全是 no → no。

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

    (ii) 新顾客 Have_iPhone = yes，Income = medium，Age = young。树中没有用到 Have_iPhone，沿树走：Income = medium，Age = young ⇒ 叶 {3, 5, 6}（多数 no）⇒ **No**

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
    答案同 [Version A](#q2-va)（Income 换成 Gender：high ↔ male，medium ↔ female）。(iv) 新顾客 female、young，树中没有用到 Have_iPad：Gender = female → Age = young → 叶 {3, 5, 6}（多数 no）⇒ **No**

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
    **Step 0 · 读成事务**（1 = 含该项）：事务 t1–t5：{Q, S}、{Q, R, S}、{P}、{P, Q, R, S}、{P, R, S}

    **(i) 支持度**：规则 X → Y 的支持度 = 同时含 X ∪ Y 的事务数。{R, S} → P 看 {P, R, S}，它出现在 t4、t5 两笔。

    **(ii) 置信度** = sup(X ∪ Y) / sup(X) = sup({P, R, S}) / sup({R, S})，分母是前件 {R, S} 的支持度。含 {R, S} 的事务是 t2、t4、t5 共 3 笔，其中含 P 的是 t4、t5 两笔。

    **(iii) Apriori**，支持度 ≥ 2 为频繁：

    - **L1**：P 3（t3, t4, t5），Q 3（t1, t2, t4），R 3（t2, t4, t5），S 4（t1, t2, t4, t5），T 0 → L1 = {P}, {Q}, {R}, {S}
    - **C2**：L1 两两组合后计数，PQ 1（t4）✗，PR 2（t4, t5），PS 2（t4, t5），QR 2（t2, t4），QS 3（t1, t2, t4），RS 3（t2, t4, t5）→ L2 = {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}
    - **C3**：连接 L2 中首项相同的两项，{P, R} + {P, S} → {P, R, S}，{Q, R} + {Q, S} → {Q, R, S}。剪枝：两者的 2-子集都在 L2 中，保留。计数 {P, R, S} 2（t4, t5），{Q, R, S} 2（t2, t4）→ L3 = {P, R, S}, {Q, R, S}
    - **C4**：{P, R, S} 与 {Q, R, S} 前 2 项不同，无候选，算法结束。频繁项集 = L1 ∪ L2 ∪ L3

    (i) 2 (ii) 2/3 = 66.7% (iii) {P}, {Q}, {R}, {S}, {P, R}, {P, S}, {Q, R}, {Q, S}, {R, S}, {P, R, S}, {Q, R, S}

## Q3 · 凝聚式层次聚类：median linkage (20 分) { #q3 }

<span class="src src-final">历年 Final 2020 Q3</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L03 聚类](../lectures/L03-clustering.md)

### Version A { #q3-va }

!!! question "题目（原文）· Version A"
    **Q3 (20 Marks) (Version A)**

    Consider eight data points.

    $x_1$: (6, 7), $x_2$: (7, 5), $x_3$: (-5, 0), $x_4$: (0, 3), $x_5$: (15, 17), $x_6$: (13, 11), $x_7$: (-3, -1), $x_8$: (7, 6)

    Please use the agglomerative approach to find the dendrogram by using the median linkage as a distance measurement. Please write down the distances (in the x-axis) in the dendrogram. Please show each step of how you do the computation to know that the two (small) clusters are merged into one cluster in the agglomerative approach.

??? success "分步解析与答案"
    **思路**：用欧氏距离。median linkage 中簇间距离 = 两簇中心的距离，合并后新中心 = 两个原簇中心的中点（不是簇内所有点的平均）。每步在当前所有簇对中找最小距离 → 合并 → 求新中心 → 只重算新簇到其余簇的距离，其余距离不变。合并距离就是树状图横坐标。

    **Step 1**（括号内为距离平方）

    | | $x_1$ | $x_2$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|---|---|
    | $x_2$ | 2.2361 (5) | | | | | | |
    | $x_3$ | 13.0384 (170) | 13.0000 (169) | | | | | |
    | $x_4$ | 7.2111 (52) | 7.2801 (53) | 5.8310 (34) | | | | |
    | $x_5$ | 13.4536 (181) | 14.4222 (208) | 26.2488 (689) | 20.5183 (421) | | | |
    | $x_6$ | 8.0623 (65) | 8.4853 (72) | 21.0950 (445) | 15.2643 (233) | 6.3246 (40) | | |
    | $x_7$ | 12.0416 (145) | 11.6619 (136) | 2.2361 (5) | 5.0000 (25) | 25.4558 (648) | 20.0000 (400) | |
    | $x_8$ | 1.4142 (2) | **1.0000 (1)** | 13.4164 (180) | 7.6158 (58) | 13.6015 (185) | 7.8102 (61) | 12.2066 (149) |

    最小值是 $d(x_2,x_8)$，第二小 $d(x_1,x_8)=1.4142$，无并列 → $C_1=\{x_2,x_8\}$，合并距离 1.0000。新中心 = $(7,5)$ 与 $(7,6)$ 的中点 = $(7,\ 5.5)$。

    **Step 2**：$C_1$ 中心 (7, 5.5) 到其余各点的距离

    | | $x_1$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|---|
    | $C_1$ | **1.8028** (3.25) | 13.2004 (174.25) | 7.4330 (55.25) | 14.0089 (196.25) | 8.1394 (66.25) | 11.9269 (142.25) |

    例如 $d(x_1,C_1)=\sqrt{(6-7)^2+(7-5.5)^2}=\sqrt{1+2.25}=\sqrt{3.25}=1.8028$。其余点之间的距离不变，其中最小的是 $d(x_3,x_7)$。全局最小为 $d(x_1,C_1)$ → $C_2=\{x_1,x_2,x_8\}$（$d(x_3,x_7)=2.2361$ 更大），合并距离 1.8028。新中心 = $x_1(6,7)$ 与 $C_1(7,5.5)$ 的中点 = $(6.5,\ 6.25)$。

    **Step 3**：$C_2$ 中心 (6.5, 6.25) 到其余各点的距离

    | | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|
    | $C_2$ | 13.0886 (171.3125) | 7.2672 (52.8125) | 13.7045 (187.8125) | 8.0506 (64.8125) | 11.9504 (142.8125) |

    表中各值都大于未变的 $d(x_3,x_7)$，它是全局最小，第二小 $d(x_4,x_7)=5.0000$ → $C_3=\{x_3,x_7\}$，合并距离 2.2361。新中心 = $(-5,0)$ 与 $(-3,-1)$ 的中点 = $(-4,\ -0.5)$。

    **Step 4**：$C_3$ 中心 (−4, −0.5) 到其余各簇的距离

    | | $x_4$ | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|---|
    | $C_3$ | **5.3151** (28.25) | 25.8312 (667.25) | 20.5244 (421.25) | 12.4825 (155.8125) |

    未变的距离中最小的是 $d(x_5,x_6)=6.3246$，大于表中的 $d(C_3,x_4)$ → $C_4=\{x_3,x_4,x_7\}$，合并距离 5.3151。新中心 = $x_4(0,3)$ 与 $C_3(-4,-0.5)$ 的中点 = $(-2,\ 1.25)$。

    **Step 5**：$C_4$ 中心 (−2, 1.25) 到其余各簇的距离

    | | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|
    | $C_4$ | 23.1746 (537.0625) | 17.8903 (320.0625) | 9.8615 (97.25) |

    表中最小为 $d(C_4,C_2)$，未变的距离有 $d(x_5,x_6)$、$d(C_2,x_6)=8.0506$、$d(C_2,x_5)=13.7045$ → $C_5=\{x_5,x_6\}$（6.3246 更小），合并距离 6.3246。新中心 = $(15,17)$ 与 $(13,11)$ 的中点 = $(14,\ 14)$。

    **Step 6**：只剩三个簇 $C_2$、$C_4$、$C_5$

    | | $C_2$ (6.5, 6.25) | $C_4$ (−2, 1.25) |
    |---|---|---|
    | $C_4$ (−2, 1.25) | **9.8615** (97.25) | |
    | $C_5$ (14, 14) | 10.7848 (116.3125) | 20.4588 (418.5625) |

    最小为 $d(C_2,C_4)$ → $C_6=C_2\cup C_4$，中心 (2.25, 3.75)，即 $(6.5,6.25)$ 与 $(-2,1.25)$ 的中点，合并距离 9.8615。

    **Step 7**：只剩 $C_5$、$C_6$，$d(C_5,C_6)=\sqrt{(14-2.25)^2+(14-3.75)^2}=\sqrt{138.0625+105.0625}=$ **15.5925** (243.125) → 合并为一簇

    树状图（"┤" 旁的 k 表示第 k 次合并）：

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

### Version B { #q3-vb }

!!! question "题目（原文）· Version B"
    **Q3 (20 Marks) (Version B)**

    Consider eight data points.

    $x_1$: (4, 5), $x_2$: (5, 3), $x_3$: (-7, -2), $x_4$: (-2, 1), $x_5$: (13, 15), $x_6$: (11, 9), $x_7$: (-5, -3), $x_8$: (5, 4)

    Please use the agglomerative approach to find the dendrogram by using the median linkage as a distance measurement. Please write down the distances (in the x-axis) in the dendrogram. Please show each step of how you do the computation to know that the two (small) clusters are merged into one cluster in the agglomerative approach.

??? success "分步解析与答案"
    Version B = Version A 各点 − (2, 2)：合并顺序、距离、树状图与 [Version A](#q3-va) 相同，中心坐标减 (2, 2)。

    原因：平移不改变任意两点间的距离，两中心的中点也同样平移 (2, 2)，所以每一步的距离表与 Version A 完全一样。各次合并的新中心（Version B）：

    | 次序 | 合并的两个簇 | 合并距离 | 新簇中心 |
    |---|---|---|---|
    | 1 | $\{x_2\}$ + $\{x_8\}$ | 1.0000 | (5, 3.5) |
    | 2 | $\{x_1\}$ + $\{x_2,x_8\}$ | 1.8028 | (4.5, 4.25) |
    | 3 | $\{x_3\}$ + $\{x_7\}$ | 2.2361 | (−6, −2.5) |
    | 4 | $\{x_4\}$ + $\{x_3,x_7\}$ | 5.3151 | (−4, −0.75) |
    | 5 | $\{x_5\}$ + $\{x_6\}$ | 6.3246 | (12, 12) |
    | 6 | $\{x_1,x_2,x_8\}$ + $\{x_3,x_4,x_7\}$ | 9.8615 | (0.25, 1.75) |
    | 7 | $\{x_5,x_6\}$ + 其余 6 点 | 15.5925 | — |

## Q4 · 数据仓库：贪心算法选 4 个物化视图 (20 分) { #q4 }

<span class="src src-final">历年 Final 2020 Q4</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L11 数据仓库](../lectures/L11-data-warehouse.md)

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
    **思路**：cur(w) = 已物化视图中能回答 w 的最便宜代价。初始只物化顶层 a，所有 cur(w) = 200。v 能回答的视图是 v 自己及其所有直接、间接后代。每轮对每个未选视图 v 算 benefit，选最大者，再更新 cur：

    $$
    B(v,S)=\sum_{w\ \text{answerable by}\ v}\max\bigl(0,\ \text{cur}(w)-\text{cost}(v)\bigr)
    $$

    **Step 0** · 每个视图能回答的视图（不含 none）：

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

    **Step 1 · 第 1 轮（S = {a}）**：所有 cur(w) = 200，benefit = (200 − cost(v)) × 个数，例如 d = 80 × 8 = 640。最大是 b（700）→ 选 b。更新：b、e、f、g、j、k、l 的 cur 变为 100，a、c、d、h、i、m 仍为 200。

    **Step 2 · 第 2 轮（S = {a, b}）**：只计 cur(w) > cost(v) 的视图。

    - d（120）：d、h、i、m 从 200 降到 120，各省 80。g、j、k、l 的 cur 已是 100 < 120，省 0 → 80 × 4 = 320
    - i（40）：i、m 从 200 降到 40 → 160 × 2 = 320
    - h（90）：h、m 从 200 降到 90 各省 110，l 从 100 降到 90 省 10 → 230
    - c（150）：只有 c 自己从 200 降到 150 → 50

    最大 320 由 d 和 i 并列，按字母序选 d。更新：d、h、i、m 的 cur 变为 120。

    **Step 3 · 第 3 轮（S = {a, b, d}）**：g（55）让 g、j、k、l 从 100 降到 55 → 45 × 4 = 180。i（40）让 i、m 从 120 降到 40 → 80 × 2 = 160。h（90）让 h、m 各省 30，l 省 10 → 70。选 g，更新 g、j、k、l 的 cur 为 55。

    **Step 4 · 第 4 轮（S = {a, b, d, g}）**：i 仍是 80 × 2 = 160，大于 m 115、h 60（l 的 cur 已是 55，h 对 l 省 0）、c 50 → 选 i。

    若第 2 轮先选 i：第 3 轮 g = 180 最大（d 只能让 d、h 各省 80，为 160），选 g。第 4 轮 d = 160 最大，选 d。结果同样是 {b, d, g, i}，并列怎么打破都不影响答案。

    **Benefit 总表**（✔ 该轮选中，— 已选）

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

    结果 **b、d、g、i**，总 benefit = 700 + 320 + 180 + 160 = 1360

## Q5 · 树状图切分、DBSCAN、BIRCH 直径 (20 分) { #q5 }

<span class="src src-final">历年 Final 2020 Q5</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L03 聚类](../lectures/L03-clustering.md)、[L04 其他聚类方法](../lectures/L04-other-clustering.md)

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
    同 L03 树状图（叶子 3, 4, 5, 2, 1 → c, d, e, b, a）：

    ![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }

    **读图**：从右（距离 0）往左看，b 与 a 在 2.0 合并，c 与 d 在 3.0 合并，{c, d} 与 e 在 4.0 合并，最后 {c, d, e} 与 {a, b} 在约 5 处合并成一个簇。

    **切分**：切成 k 个簇要撤销最后 k − 1 次合并。k = 2，在 4.0 与 5.0 之间切一刀。

    撤销最后一次合并：**{c, d, e}**，**{a, b}**

### (b) DBSCAN：MinPts = 4 时有几个簇 { #q5b }

!!! question "题目（原文）· (b)"
    (b) The following shows five data points, namely a, b, c, d and e. Let ε be a non-negative real number. For each data point, we draw a circle centered at this point with radius equal to ε. Consider algorithm DBSCAN. According to ε-neighborhoods, algorithm DBSCAN performs clustering.

    *Figure:* five small points, each with a circle of radius ε around it. Point **a** is far to the left and its circle contains no other point. Points **b, c, d, e** form a diamond to the right (b on the left, c at the top, d on the right, e at the bottom) and their four circles overlap heavily: b's circle contains c and e but not d; d's circle contains c and e but not b; c's circle contains b, d and e; e's circle contains b, c and d. (Every pair among b, c, d, e is within ε except the pair (b, d).)

    Let MinPts be the threshold used in DBSCAN to determine whether a point is a core point. Suppose MinPts is set to 4.

    (i) According to the cluster definition of DBSCAN, how many clusters are there?

    (ii) For each cluster, please state all data points in this cluster.

??? success "分步解析与答案"
    题图即 L04 ε-邻域的图：

    ![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

    **Step 1 · 邻域与分类规则**：$N_\varepsilon(p)$ = 以 p 为圆心、半径 ε 的圆内的点，**包括 p 自己**。MinPts = 4 时，|N(p)| ≥ 4 为核心点，不是核心点但邻域含核心点为边界点，其余为噪声点。从图上读出邻域：

    N(a) = {a}，N(b) = {b, c, e}，N(c) = {b, c, d, e}，N(d) = {c, d, e}，N(e) = {b, c, d, e} ⇒ 核心点 c、e，边界点 b、d，噪声 a

    依据：|N(c)| = |N(e)| = 4 ≥ 4。|N(b)| = |N(d)| = 3 < 4，但都含核心点 c、e。|N(a)| = 1，且不含核心点。

    **Step 2 · 成簇**：c、e 是核心点且 $e\in N_\varepsilon(c)$ → 同一簇。只有这两个核心点，所以只有 1 个簇。边界点 b、d 的邻域含 c、e → 归入该簇。噪声点 a 不属于任何簇。

    (i) 1 个 (ii) {b, c, d, e}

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
    记 $LS=\sum_{i=1}^{n}x_i$，$SS=\sum_{i=1}^{n}x_i^2$。

    **Step 1 · 展开根号里的分子**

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

    第 2 行：对 j 求和时 $x_i$ 是常数，$x_i^2$ 被加 n 次。第 4 行：对 i 求和，$\sum_i n\,x_i^2=n\cdot SS$，$\sum_i 2x_i\cdot LS=2\cdot LS^2$，常数 SS 被加 n 次得 $n\cdot SS$。

    **Step 2 · 除以 $n(n-1)$，按题目格式写**

    $$
    D^2=\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}=\frac{2}{n-1}\cdot SS+0\cdot SS^2+0\cdot LS-\frac{2}{n(n-1)}\cdot LS^2
    $$

    与 $D^2=P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2$ 逐项对比系数：

    $P=\frac{2}{n-1}$，$Q=0$，$R=0$，$S=-\frac{2}{n(n-1)}$

## Q6 · 标签变换、SVM 二次规划、tanh 单神经元训练、NN vs RNN (20 分) { #q6 }

<span class="src src-final">历年 Final 2020 Q6</span> <span class="ans ans-official">有官方解答</span>

Final 2026 原题重考，官方答案见 [2026 Q3](final-2026.md#q3)。

**知识点**：[L08 支持向量机](../lectures/L08-svm.md)、[L09 神经网络](../lectures/L09-neural-network.md)、[L10 循环神经网络](../lectures/L10-rnn.md)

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
    Yes → 1，No → −1，输入属性 $x_1$、$x_2$ 不变：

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

### (b) 把 SVM 写成二次规划 { #q6b }

!!! question "题目（原文）· (b)"
    (b) Consider a classification task by SVM. Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints in this quadratic programming.

??? success "分步解析与答案"
    **目标函数**：SVM 找分隔超平面 $w_1x_1+w_2x_2+b=0$，间隔为 $\frac{2}{\sqrt{w_1^2+w_2^2}}$。最大化间隔 ⇔ 最小化 $w_1^2+w_2^2$。

    **约束**：用 (a) 的表 T'，每个点满足 $y(w_1x_1+w_2x_2+b)\ge1$。y = 1 的 a–d 直接得 $w_1x_1+w_2x_2+b\ge1$。y = −1 的 e–h 得 $-(w_1x_1+w_2x_2+b)\ge1$，展开时 b 也变号。目标函数是二次的，约束是线性的，所以是二次规划：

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

    where $w_1$, $w_2$ and $b$ are real numbers.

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
    **公式**（激活函数 tanh）：

    - 前向：$net=w_1x_1+w_2x_2+b$，$y=\tanh(net)=\dfrac{e^{2net}-1}{e^{2net}+1}$
    - 更新：$w_1\leftarrow w_1+\alpha(d-y)x_1$，$w_2\leftarrow w_2+\alpha(d-y)x_2$，$b\leftarrow b+\alpha(d-y)$，其中 α = 0.5

    期望输出 d 取自 (a) 的表 T'，6 个实例依次是元组 a–f：d = 1, 1, 1, 1, −1, −1，中间量保留 6 位。每个实例都用上一步更新后的权重。计算全程用未舍入的值，所以手算末位可能差 1。

    **实例 1**：(13, 13)，d = 1

    - $net=0.1\times13+0.1\times13+0.1=2.7$，$y=\frac{e^{5.4}-1}{e^{5.4}+1}=\frac{220.4064}{222.4064}=0.991007$
    - $d-y=0.008993$，$\alpha(d-y)=0.004496$
    - $w_1=0.1+0.058452=0.158452$（增量 $\alpha(d-y)\times13$），$w_2$ 同理 $=0.158452$，$b=0.1+0.004496=0.104496$

    **实例 2**：(19, 9)，d = 1

    - $net=0.158452\times19+0.158452\times9+0.104496=4.541140$，$e^{2net}\approx8798$，$y=0.999773$
    - $d-y=0.000227$，$\alpha(d-y)=0.000114$
    - $w_1=0.158452+0.002159=0.160611$（增量 $\alpha(d-y)\times19$），$w_2=0.158452+0.001023=0.159474$（增量 $\alpha(d-y)\times9$），$b=0.104496+0.000114=0.104610$

    **实例 3**：(21, 15)，d = 1

    - $net=0.160611\times21+0.159474\times15+0.104610=5.869554$，$y=0.999984$
    - $d-y=0.000016$，$\alpha(d-y)=0.000008$
    - $w_1=0.160611+0.000167=0.160778$（增量 $\alpha(d-y)\times21$），$w_2=0.159474+0.000120=0.159594$（增量 $\alpha(d-y)\times15$），$b=0.104610+0.000008=0.104618$

    **实例 4**：(15, 19)，d = 1

    - $net=0.160778\times15+0.159594\times19+0.104618=5.548580$，$y=0.999970$
    - $d-y=0.000030$，$\alpha(d-y)=0.000015$
    - $w_1=0.160778+0.000227=0.161006$（增量 $\alpha(d-y)\times15$），$w_2=0.159594+0.000288=0.159882$（增量 $\alpha(d-y)\times19$），$b=0.104618+0.000015=0.104633$

    **实例 5**：(7, 9)，d = −1（元组 e 是 No）

    - $net=0.161006\times7+0.159882\times9+0.104633=2.670611$，$y=\frac{e^{5.341222}-1}{e^{5.341222}+1}=\frac{207.768}{209.768}=0.990466$
    - 输出接近 +1，但期望是 −1：$d-y=-1-0.990466=-1.990466$，$\alpha(d-y)=-0.995233$
    - $w_1=0.161006-6.966630=-6.805624$（增量 $\alpha(d-y)\times7$）
    - $w_2=0.159882-8.957095=-8.797213$（增量 $\alpha(d-y)\times9$）
    - $b=0.104633-0.995233=-0.890600$

    **实例 6**：(5, 7)，d = −1

    - $net=-6.805624\times5-8.797213\times7-0.890600=-34.028120-61.580491-0.890600\approx-96.4992$
    - $e^{2net}=e^{-192.998}\approx0$，所以 $y=\frac{0-1}{0+1}=-1.000000$
    - $d-y=-1-(-1)=0$ ⇒ 权重和偏置都不变

    **每个实例处理后的结果**（四舍五入到 4 位）：

    | 实例 | $w_1$ | $w_2$ | b |
    |---|---|---|---|
    | 1 | 0.1585 | 0.1585 | 0.1045 |
    | 2 | 0.1606 | 0.1595 | 0.1046 |
    | 3 | 0.1608 | 0.1596 | 0.1046 |
    | 4 | 0.1610 | 0.1599 | 0.1046 |
    | 5 | −6.8056 | −8.7972 | −0.8906 |
    | 6 | −6.8056 | −8.7972 | −0.8906 |

### (d) 传统神经网络相对 RNN 的主要缺点 { #q6d }

!!! question "题目（原文）· (d)"
    (d) What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

答案同 [2022 Q3(a)](final-2022.md#q3a)。

## Q7 · 贝叶斯信念网络：反推缺失的条件概率 (20 分) { #q7 }

<span class="src src-final">历年 Final 2020 Q7</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L07 分类](../lectures/L07-classification.md)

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
    Yes。P(LC=Y | FH=Y, S=Y, PR=N) = P(PR=N | LC=Y)·P(LC=Y | FH=Y, S=Y) / [P(PR=N | LC=Y)·P(LC=Y | FH=Y, S=Y) + P(PR=N | LC=N)·P(LC=N | FH=Y, S=Y)]

    **Step 1 · 公式从哪来**：病人 FH = Yes、S = Yes，X 光阴性即 PR = No，题目给出的是上式左边 = 0.765625。PR 的父结点只有 LC，给定 LC 后 PR 与 FH、S 条件独立，所以把 FH = Y、S = Y 当背景条件，对 LC 用贝叶斯公式即得上式。

    **Step 2 · 代入各项**：PR = No 是 PR = Yes 的补，$P(PR=\text{N}\mid LC=\text{Y})=1-x$，$P(PR=\text{N}\mid LC=\text{N})=1-y=1-2.5x$。CPT 中 FH = Yes、S = Yes 那一行给 $P(LC=\text{Y}\mid FH=\text{Y},S=\text{Y})=0.7$，所以 $P(LC=\text{N}\mid FH=\text{Y},S=\text{Y})=0.3$。$P(FH=\text{Y})=0.3$、$P(S=\text{Y})=0.6$ 在分子分母中约掉，用不到。

    **Step 3 · 解方程**：

    0.7(1 − x) / [0.7(1 − x) + 0.3(1 − 2.5x)] = 0.765625 ⇒ 10.5 − 10.5x = 14.7 − 36.75x ⇒ **x = 0.16，y = 0.4**（验算 0.588 / (0.588 + 0.18) = 0.765625）

    第一个 ⇒：0.765625 = 49/64。记 A = 0.7(1 − x)，B = 0.3(1 − 2.5x)，A / (A + B) = 49/64 ⇔ 64A = 49A + 49B ⇔ 15A = 49B。展开 15 × 0.7 = 10.5，49 × 0.3 = 14.7，49 × 0.3 × 2.5 = 36.75。第二个 ⇒：移项 26.25x = 4.2，x = 0.16，y = 2.5x = 0.4。验算中 0.588 = 0.7 × (1 − 0.16)，0.18 = 0.3 × (1 − 0.4)。x、y 都在 [0, 1] 内，是合法概率。

### Version B (a) · 由后验 0.875 反推 x、y { #q7-vb }

!!! question "题目（原文）· Version B"
    **Q7 (20 Marks) (Version B)**

    We have the following Bayesian Belief Network.

    *Figure:* identical to Version A (same network and CPTs, with x and y unknown).

    However, the given network has some missing information marked in grey color. Specifically, we do not know the exact values of variable x and variable y. But, what we know is that y is equal to 2x.

    Besides, we know the following patient.

    (1) he has his family history

    (2) he is a smoker

    (3) his result of X-Ray is negative

    According to the concept of Bayesian Belief Network (without the missing information), we could compute the probability that he suffers from Lung Cancer is equal to 0.875.

    (a) Is it possible to know the values of variable x and variable y? If yes, please write down the values of x and y, and give the derivations/explanations. Otherwise, please describe why it is not possible and give the minimal information so that we could derive the values of x and y.

??? success "分步解析与答案"
    推导同 Version A 的 Step 1–2：P(LC=Y | FH=Y, S=Y, PR=N) = 0.7(1 − x) / [0.7(1 − x) + 0.3(1 − y)]，这里后验为 0.875，代入 y = 2x：

    Yes。0.7(1 − x) / [0.7(1 − x) + 0.3(1 − 2x)] = 0.875 ⇒ 0.7(1 − x) = 7 × 0.3(1 − 2x) ⇒ **x = 0.4，y = 0.8**（验算 0.42 / (0.42 + 0.06) = 0.875）

    第一个 ⇒：0.875 = 7/8。记 A = 0.7(1 − x)，B = 0.3(1 − 2x)，A / (A + B) = 7/8 ⇔ 8A = 7A + 7B ⇔ A = 7B。第二个 ⇒：展开 0.7 − 0.7x = 2.1 − 4.2x，移项 3.5x = 1.4，x = 0.4，y = 2x = 0.8。验算中 0.42 = 0.7 × (1 − 0.4)，0.06 = 0.3 × (1 − 0.8)。x、y 都在 [0, 1] 内，是合法概率。

### (b) BBN 分类器的缺点（两版相同） { #q7b }

!!! question "题目（原文）· (b)"
    (b) Although Bayesian Belief Network classifier does not have an independent assumption among all attributes (compared with the naïve Bayesian classifier), what are the disadvantages of this classifier?

答案同 [2026 HW2 Q4(b)](../lectures/L07-classification.md#HW26-2-Q4)。

## Q8 · 子空间聚类：稠密单元、熵方法、链式法则证明 (20 分) { #q8 }

<span class="src src-final">历年 Final 2020 Q8</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L06 子空间聚类](../lectures/L06-subspace-clustering.md)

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

答案同 [2022 Q5](final-2022.md#q5) (a)(i)。

### (a)(ii) 基于熵的方法 { #q8aii }

!!! question "题目（原文）· (a)(ii)"
    (ii) Consider the entropy-based subspace clustering. Suppose the entropy threshold is 2.0.

    (1) Does the subspace {X, Y} contain good clusters? Why?

    (2) Does the subspace {X, Z} contain good clusters? Why?

答案同 [2022 Q5](final-2022.md#q5) (a)(ii)。

### (b) 证明 H(X, Y) = H(X) + H(Y | X) { #q8b }

!!! question "题目（原文）· (b)"
    (b) Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X.

    Prove that H(X, Y) = H(X) + H(Y | X).

答案同 [2026 课堂练习 · 证明链式法则](../lectures/L06-subspace-clustering.md#EX26-2Oct-5)。

## Q9 · PageRank：邻接矩阵、随机矩阵、spider trap、总和守恒 (20 分) { #q9 }

<span class="src src-final">历年 Final 2020 Q9</span> <span class="ans ans-site">无官方答案</span>

**知识点**：[L14 Web 数据库](../lectures/L14-web-databases.md)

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
    邻接矩阵行 = from，列 = to，行列按 x, y, z 排。site i 链向 site j 时 (i, j) = 1：

    - x → y、z：第 x 行 (0, 1, 1)
    - y → x、y：第 y 行 (1, 1, 0)，自环 y → y 使 (y, y) = 1
    - z → x、y：第 z 行 (1, 1, 0)

    $$
    A=\begin{bmatrix}0&1&1\\1&1&0\\1&1&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

### (b) 随机矩阵 { #q9b }

!!! question "题目（原文）· (b)"
    (b) What is the stochastic matrix?

??? success "分步解析与答案"
    随机矩阵按列组织：第 j 列表示网站 j 的重要性分给谁。j 有 k 条出链，就给每个被链接的网站 $\frac1k$，每列和为 1。

    - x 的出链 y、z（2 条）→ 第 x 列 = (0, 0.5, 0.5)
    - y 的出链 x、y（2 条）→ 第 y 列 = (0.5, 0.5, 0)
    - z 的出链 x、y（2 条）→ 第 z 列 = (0.5, 0.5, 0)

    也就是把邻接矩阵 A 每行除以该行 1 的个数，再转置：

    $$
    M=\begin{bmatrix}0&0.5&0.5\\0.5&0.5&0.5\\0.5&0&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

### (c) 让 x 变成 spider trap { #q9c }

!!! question "题目（原文）· (c)"
    (c) Suppose that site x would like to become a "spider trap". Please list out all possible operations that site x has to do.

??? success "分步解析与答案"
    **定义**：spider trap 是一组没有任何链接指向组外的页面，随机游走进去后出不来，最终吸走全部重要性。

    x 只能控制自己的出链，y → x、z → x 是别人的链接，保留。要让 {x} 没有出组的链接：

    删 x → y、x → z，加自环 x → x

    加自环是必要的：只删不加时 x 那一列全为 0，流入 x 的重要性会消失而不是积累。

    **验证**：操作后

    $$
    M'=\begin{bmatrix}1&0.5&0.5\\0&0.5&0.5\\0&0&0\end{bmatrix}
    $$

    从 $r=(1,1,1)^T$ 迭代 $r\leftarrow M'r$：(2, 1, 0) → (2.5, 0.5, 0) → (2.75, 0.25, 0) → … → (3, 0, 0)，x 吸走全部重要性。

### (d) 证明 0.8·M·r + c 保持总和为 3 { #q9d }

!!! question "题目（原文）· (d)"
    (d) In the PageRank algorithm, we need to update a ranking vector r by "0.8·M·r + c" iteratively where M is the stochastic matrix and c is a vector $(0.2, 0.2, \ldots 0.2)^T$. Suppose that $r_n$ is the ranking vector after the update and $r_0$ is the ranking vector before the update. For simplicity, you can assume that there are only three sites in this PageRank algorithm. Prove that if the sum of the values in $r_0$ is equal to 3, then the sum of the values in $r_n$ is equal to 3. In the proof, please use the following notations.

    $$
    r_0=\begin{bmatrix} r_{0,1}\\ r_{0,2}\\ r_{0,3}\end{bmatrix},\qquad
    r_n=\begin{bmatrix} r_{n,1}\\ r_{n,2}\\ r_{n,3}\end{bmatrix},\qquad
    M=\begin{bmatrix} m_{11} & m_{12} & m_{13}\\ m_{21} & m_{22} & m_{23}\\ m_{31} & m_{32} & m_{33}\end{bmatrix}
    $$

??? success "分步解析与答案"
    **Step 1 · 关键事实**：M 是随机矩阵，第 j 列把网站 j 的重要性平均分给它链向的网站，所以 M 每列和为 1：$m_{1j}+m_{2j}+m_{3j}=1$（j = 1, 2, 3）。

    **Step 2 · 写出分量**：由 $r_n=0.8Mr_0+c$，第 i 个分量为 $r_{n,i}=0.8(m_{i1}r_{0,1}+m_{i2}r_{0,2}+m_{i3}r_{0,3})+0.2$（i = 1, 2, 3）。

    **Step 3 · 对 i 求和**，按 $r_{0,1},r_{0,2},r_{0,3}$ 合并同类项：

    $$
    \begin{aligned}
    \sum_i r_{n,i}
    &=0.8\,\bigl[(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}\\
    &\qquad+(m_{13}+m_{23}+m_{33})r_{0,3}\bigr]+0.6\\
    &=0.8(r_{0,1}+r_{0,2}+r_{0,3})+0.6\\
    &=0.8\times3+0.6=3
    \end{aligned}
    $$

    第一个等号中的 0.6 是 c 三个分量之和 3 × 0.2。第二个等号用 Step 1 的每列和为 1。第三个等号用已知 $r_{0,1}+r_{0,2}+r_{0,3}=3$。证毕。
