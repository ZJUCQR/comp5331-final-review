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

<span class="src src-final">历年 Final 2020 Q1</span> <span class="ans ans-site">无官方答案</span>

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
    | {b} 树中的路径 | 在此结束的条数 | 对应的含 b 事务（只看频繁项） |
    |---|---|---|
    | g | 9 − 4 − 3 = 2 | {g, b} × 2 |
    | g → f | 4 − 3 = 1 | {g, f, b} × 1 |
    | g → f → a | 3 | {g, f, a, b} × 3 |
    | g → d | 3 | {g, d, b} × 3 |
    | f | 4 − 3 = 1 | {f, b} × 1 |
    | f → a → d | 3 | {f, a, d, b} × 3 |
    | 合计 | 13 | = sup({b}) ✓ |

    头表自下而上 d → a → f → g：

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
    Yes。c (2)、e (1) 不频繁，顺序 f 28、g 19、d 14、a 13、b 13。含 b 的事务中 f 8、g 9、d 6、a 6、{f, g} 4、{a, d} 3。不含 b 的事务：

    | 事务 | {f, g} | {f} | {g} | {a, d} | {a} | {d} |
    |---|---|---|---|---|---|---|
    | 个数 | 9 − 4 = 5 | 28 − 8 − 5 = 15 | 19 − 9 − 5 = 5 | 7 − 3 = 4 | 13 − 6 − 4 = 3 | 14 − 6 − 4 = 4 |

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
    Info(T) = 1 − 0.5² − 0.5² = 0.5

    | 属性 | Info(A, T) | Gain |
    |---|---|---|
    | Have_iPhone | 2/8 × 0 + 6/8 × 0.4444 = 0.3333 | 0.1667 |
    | Income | 3/8 × 0 + 5/8 × 0.32 = 0.2 | **0.3** |
    | Age | 4/8 × 0.5 + 4/8 × 0.5 = 0.5 | 0 |

    Income = high {1, 2, 4}：3 条 → 叶 yes。Income = medium {3, 5, 6, 7, 8}：Info = 0.32，Gain(Have_iPhone) = 0，Gain(Age) = 0.32 − 3/5 × 0.4444 = 0.0533 → 按 Age 分，子节点 ≤ 3 条 → 叶。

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

    (ii) Income = medium，Age = young ⇒ **No**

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
    答案同 [Version A](#q2-va)（Income 换成 Gender：high ↔ male，medium ↔ female）。(iv) **No**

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
    事务 t1–t5：{Q, S}、{Q, R, S}、{P}、{P, Q, R, S}、{P, R, S}

    - **L1**：P 3，Q 3，R 3，S 4，T 0
    - **C2**：PQ 1 ✗，PR 2，PS 2，QR 2，QS 3，RS 3
    - **C3**：{P, R, S} 2，{Q, R, S} 2
    - **C4**：前 2 项不同，无候选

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

    → $C_1=\{x_2,x_8\}$

    **Step 2**

    | | $x_1$ | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|---|
    | $C_1$ | **1.8028** (3.25) | 13.2004 (174.25) | 7.4330 (55.25) | 14.0089 (196.25) | 8.1394 (66.25) | 11.9269 (142.25) |

    → $C_2=\{x_1,x_2,x_8\}$（$d(x_3,x_7)=2.2361$ 更大）

    **Step 3**

    | | $x_3$ | $x_4$ | $x_5$ | $x_6$ | $x_7$ |
    |---|---|---|---|---|---|
    | $C_2$ | 13.0886 (171.3125) | 7.2672 (52.8125) | 13.7045 (187.8125) | 8.0506 (64.8125) | 11.9504 (142.8125) |

    → $C_3=\{x_3,x_7\}$

    **Step 4**

    | | $x_4$ | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|---|
    | $C_3$ | **5.3151** (28.25) | 25.8312 (667.25) | 20.5244 (421.25) | 12.4825 (155.8125) |

    → $C_4=\{x_3,x_4,x_7\}$

    **Step 5**

    | | $x_5$ | $x_6$ | $C_2$ |
    |---|---|---|---|
    | $C_4$ | 23.1746 (537.0625) | 17.8903 (320.0625) | 9.8615 (97.25) |

    → $C_5=\{x_5,x_6\}$（6.3246 更小）

    **Step 6**

    | | $C_2$ (6.5, 6.25) | $C_4$ (−2, 1.25) |
    |---|---|---|
    | $C_4$ (−2, 1.25) | **9.8615** (97.25) | |
    | $C_5$ (14, 14) | 10.7848 (116.3125) | 20.4588 (418.5625) |

    → $C_6=C_2\cup C_4$，中心 (2.25, 3.75)

    **Step 7**：$d(C_5,C_6)=$ **15.5925** (243.125) → 合并为一簇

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
    每个视图能回答的视图（不含 none）：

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

    N(a) = {a}，N(b) = {b, c, e}，N(c) = {b, c, d, e}，N(d) = {c, d, e}，N(e) = {b, c, d, e} ⇒ 核心点 c、e，边界点 b、d，噪声 a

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
    $\sum_i\sum_j(x_i-x_j)^2=\sum_i\sum_j(x_i^2-2x_ix_j+x_j^2)=2n\cdot SS-2\cdot LS^2$ ⇒ $D^2=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$

    $P=\frac{2}{n-1}$，$Q=0$，$R=0$，$S=-\frac{2}{n(n-1)}$

## Q6 · 标签变换、SVM 二次规划、tanh 单神经元训练、NN vs RNN (20 分) { #q6 }

<span class="src src-final">历年 Final 2020 Q6</span> <span class="ans ans-site">无官方答案</span>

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
    d = 1, 1, 1, 1, −1, −1，中间量保留 6 位。

    1. $net=2.7$，$y=0.991007$，$\alpha(d-y)=0.004496$
    2. $net=4.541140$，$y=0.999773$，$\alpha(d-y)=0.000114$
    3. $net=5.869554$，$y=0.999984$，$\alpha(d-y)=0.000008$
    4. $net=5.548580$，$y=0.999970$，$\alpha(d-y)=0.000015$
    5. $net=2.670611$，$y=0.990466$，$\alpha(d-y)=-0.995233$
    6. $net\approx-96.4992$，$y=-1.000000$，$d-y=0$ ⇒ 不变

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

    0.7(1 − x) / [0.7(1 − x) + 0.3(1 − 2.5x)] = 0.765625 ⇒ 10.5 − 10.5x = 14.7 − 36.75x ⇒ **x = 0.16，y = 0.4**（验算 0.588 / (0.588 + 0.18) = 0.765625）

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
    Yes。0.7(1 − x) / [0.7(1 − x) + 0.3(1 − 2x)] = 0.875 ⇒ 0.7(1 − x) = 7 × 0.3(1 − 2x) ⇒ **x = 0.4，y = 0.8**（验算 0.42 / (0.42 + 0.06) = 0.875）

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
    $$
    A=\begin{bmatrix}0&1&1\\1&1&0\\1&1&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

### (b) 随机矩阵 { #q9b }

!!! question "题目（原文）· (b)"
    (b) What is the stochastic matrix?

??? success "分步解析与答案"
    $$
    M=\begin{bmatrix}0&0.5&0.5\\0.5&0.5&0.5\\0.5&0&0\end{bmatrix}\qquad(\text{rows/columns: }x,y,z)
    $$

### (c) 让 x 变成 spider trap { #q9c }

!!! question "题目（原文）· (c)"
    (c) Suppose that site x would like to become a "spider trap". Please list out all possible operations that site x has to do.

??? success "分步解析与答案"
    删 x → y、x → z，加自环 x → x

### (d) 证明 0.8·M·r + c 保持总和为 3 { #q9d }

!!! question "题目（原文）· (d)"
    (d) In the PageRank algorithm, we need to update a ranking vector r by "0.8·M·r + c" iteratively where M is the stochastic matrix and c is a vector $(0.2, 0.2, \ldots 0.2)^T$. Suppose that $r_n$ is the ranking vector after the update and $r_0$ is the ranking vector before the update. For simplicity, you can assume that there are only three sites in this PageRank algorithm. Prove that if the sum of the values in $r_0$ is equal to 3, then the sum of the values in $r_n$ is equal to 3. In the proof, please use the following notations.

    $$
    r_0=\begin{bmatrix} r_{0,1}\\ r_{0,2}\\ r_{0,3}\end{bmatrix},\qquad
    r_n=\begin{bmatrix} r_{n,1}\\ r_{n,2}\\ r_{n,3}\end{bmatrix},\qquad
    M=\begin{bmatrix} m_{11} & m_{12} & m_{13}\\ m_{21} & m_{22} & m_{23}\\ m_{31} & m_{32} & m_{33}\end{bmatrix}
    $$

??? success "分步解析与答案"
    M 每列和为 1：$m_{1j}+m_{2j}+m_{3j}=1$。$r_{n,i}=0.8(m_{i1}r_{0,1}+m_{i2}r_{0,2}+m_{i3}r_{0,3})+0.2$，对 i 求和：

    $\sum_i r_{n,i}=0.8[(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}+(m_{13}+m_{23}+m_{33})r_{0,3}]+0.6=0.8(r_{0,1}+r_{0,2}+r_{0,3})+0.6=0.8\times3+0.6=3$
