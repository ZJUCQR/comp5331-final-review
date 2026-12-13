# 历年 Final 2026 真题精讲

2026-12-12，2 小时 30 分钟，Part A 6 题共 160 分 + Part B 8 道选择题共 40 分 = 200 分。

**题目总览**

| 题号 | 分值 | 考点 |
|---|---|---|
| [Q1](#q1) | 25 | FP-growth：条件 FP-tree 递归、反推原始 FP-tree |
| [Q2](#q2) | 25 | Polythetic 分裂式层次聚类 |
| [Q3](#q3) | 25 | ±1 标签、SVM 二次规划、tanh 单神经元、NN vs RNN |
| [Q4(a)(b)](#q4ab) | Q4 共 25 | 随机矩阵、网页集合 |
| [Q4(c)](#q4c) | （同上） | Hoeffding tree |
| [Q5](#q5) | 30 | 随机游走、hitting / commute time、节点嵌入、GCN |
| [Q6](#q6) | 30 | Space-Saving 滑动窗口的最大误差 |
| [Q7](#q7) | 5 | PQ：质心、PQ code、压缩比判断 |
| [Q8](#q8) | 5 | PQ：查询点估计距离的相对误差 |
| [Q9](#q9)–[Q11](#q11) | 15 | GRU：重置门、输出、误差 |
| [Q12](#q12) | 5 | k-NN、C4.5、ID3 概念判断 |
| [Q13](#q13) | 5 | Sticky Sampling、Lossy Counting、Space-Saving 判断 |
| [Q14](#q14) | 5 | LOF、lrd 判断 |

---

## Q1 · FP-growth：条件 FP-tree 与反推原始 FP-tree (25 分) { #q1 }

<span class="src src-final">Final 2026 Q1</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L02 FP-树](../lectures/L02-fp-tree.md)

!!! question "题目"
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

    (a) Please use the FP-growth method to continue generate all possible conditional FP-trees starting from the above conditional FP-tree (i.e., all conditional FP-trees with the conditional itemset involving {b}). You just need to write down each conditional FP-tree together with its conditional itemset and the support of this conditional itemset. You don't need to show the steps.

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
    **(a)**

    **思路**：对 {b} 条件树继续做 FP-growth。头表从下往上处理 d → a → f → g。条件项集的支持度 = 树中该项所有结点计数之和。前缀路径删掉条件频率 < 3 的项，再按条件频率降序重排（同频按字母序）后插入新树。条件树是单一路径时直接枚举组合。

    **Step 0 · 拆路径**：结点上"在此结束"的路径条数 = 结点计数 − 孩子计数之和。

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

    **(b)**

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

    **最终答案**

    (a)

    | 条件项集 | 支持度 | 条件 FP-tree |
    |---|---|---|
    | {b, d} | 6 | root → g:3，root → a:3 → f:3 |
    | {b, d, g} | 3 | 空 |
    | {b, d, f} | 3 | root → a:3 |
    | {b, d, a} | 3 | 空 |
    | {b, a} | 6 | root → f:6 → g:3 |
    | {b, f} | 8 | root → g:4 |
    | {b, g} | 9 | 空 |

    (b) Yes. It is possible. 原始 FP-tree 如 Step 4 所示。

---

## Q2 · Polythetic 分裂式层次聚类 (25 分) { #q2 }

<span class="src src-final">Final 2026 Q2</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L03 聚类](../lectures/L03-clustering.md)

!!! question "题目"
    We are given the following distance matrix of 7 objects, namely 1, 2, …, 7.

    |   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|
    | **1** | 0 | | | | | | |
    | **2** | 10 | 0 | | | | | |
    | **3** | 7 | 7 | 0 | | | | |
    | **4** | 30 | 23 | 21 | 0 | | | |
    | **5** | 29 | 25 | 22 | 7 | 0 | | |
    | **6** | 38 | 34 | 31 | 10 | 11 | 0 | |
    | **7** | 42 | 36 | 36 | 13 | 17 | 9 | 0 |

    Please use the polythetic approach of the divisive method learnt in class (with the group average linkage) to divide the 7 objects into two groups, namely A and B. Please show your steps and express each fractional number up to 1 decimal place.

??? success "分步解析与答案"
    **Step 1 · 找最"不合群"的对象**：$D(i,*)$ = $i$ 到其余 6 个对象的平均距离（不含自身）。

    | $i$ | 到其余对象的距离 | 和 | $D(i,*)$ |
    |---|---|---|---|
    | 1 | 10, 7, 30, 29, 38, 42 | 156 | **26.0** |
    | 2 | 10, 7, 23, 25, 34, 36 | 135 | 22.5 |
    | 3 | 7, 7, 21, 22, 31, 36 | 124 | 20.7 |
    | 4 | 30, 23, 21, 7, 10, 13 | 104 | 17.3 |
    | 5 | 29, 25, 22, 7, 11, 17 | 111 | 18.5 |
    | 6 | 38, 34, 31, 10, 11, 9 | 133 | 22.2 |
    | 7 | 42, 36, 36, 13, 17, 9 | 153 | 25.5 |

    最大的是 1，把 1 分出去：A = {1}，B = {2, 3, 4, 5, 6, 7}。

    **Step 2 · 逐个看 B 中对象该不该移到 A**：$\Delta_i=D(i,B)-D(i,A)$，$D(i,B)$ 不含 $i$ 自身。$\Delta_i>0$ 说明 $i$ 离 A 更近，取最大的正 $\Delta_i$ 移过去。

    | $i$ | $D(i,A)$ | $D(i,B)$ | $\Delta_i$ |
    |---|---|---|---|
    | 2 | 10 | (7+23+25+34+36)/5 = 25.0 | 15.0 |
    | 3 | 7 | (7+21+22+31+36)/5 = 23.4 | **16.4** |
    | 4 | 30 | (23+21+7+10+13)/5 = 14.8 | −15.2 |
    | 5 | 29 | (25+22+7+11+17)/5 = 16.4 | −12.6 |
    | 6 | 38 | (34+31+10+11+9)/5 = 19.0 | −19.0 |
    | 7 | 42 | (36+36+13+17+9)/5 = 22.2 | −19.8 |

    3 移入 A：A = {1, 3}，B = {2, 4, 5, 6, 7}。

    **Step 3 · 重新计算**

    | $i$ | $D(i,A)$ | $D(i,B)$ | $\Delta_i$ |
    |---|---|---|---|
    | 2 | (10+7)/2 = 8.5 | (23+25+34+36)/4 = 29.5 | **21.0** |
    | 4 | (30+21)/2 = 25.5 | (23+7+10+13)/4 = 13.2 | −12.3 |
    | 5 | (29+22)/2 = 25.5 | (25+7+11+17)/4 = 15.0 | −10.5 |
    | 6 | (38+31)/2 = 34.5 | (34+10+11+9)/4 = 16.0 | −18.5 |
    | 7 | (42+36)/2 = 39.0 | (36+13+17+9)/4 = 18.8 | −20.2 |

    2 移入 A：A = {1, 3, 2}，B = {4, 5, 6, 7}。

    **Step 4 · 重新计算**

    | $i$ | $D(i,A)$ | $D(i,B)$ | $\Delta_i$ |
    |---|---|---|---|
    | 4 | (30+23+21)/3 = 24.7 | (7+10+13)/3 = 10.0 | −14.7 |
    | 5 | (29+25+22)/3 = 25.3 | (7+11+17)/3 = 11.7 | −13.6 |
    | 6 | (38+34+31)/3 = 34.3 | (10+11+9)/3 = 10.0 | −24.3 |
    | 7 | (42+36+36)/3 = 38.0 | (13+17+9)/3 = 13.0 | −25.0 |

    全部为负，没有对象要移动，停止。

    **最终答案**：A = {1, 3, 2}，B = {4, 5, 6, 7}。

---

## Q3 · 标签变换、SVM 二次规划、tanh 单神经元、NN vs RNN (25 分) { #q3 }

<span class="src src-final">Final 2026 Q3</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L08 支持向量机](../lectures/L08-svm.md)、[L09 神经网络](../lectures/L09-neural-network.md)、[L10 循环神经网络](../lectures/L10-rnn.md)

!!! question "题目"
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

    (a) Consider a classification task by a neural network model or SVM. In order to perform the classification task by a neural network model or SVM, we need to transform the above table T to another table T' such that the target attribute y in the transformed table contains numeric values (i.e., 1 for "Yes" and -1 for "No") instead of categorical values. What is this transformed table T'?

    (b) Consider a classification task by SVM. Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints in this quadratic programming.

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

    (d) What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?


??? success "分步解析与答案"
    **(a)** Yes → 1，No → −1，输入属性 $x_1$、$x_2$ 不变：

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

    **(b)** **目标函数**：SVM 找分隔超平面 $w_1x_1+w_2x_2+b=0$，间隔为 $\frac{2}{\sqrt{w_1^2+w_2^2}}$。最大化间隔 ⇔ 最小化 $w_1^2+w_2^2$。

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

    **(c)** 单神经元：$net=w_1x_1+w_2x_2+b$，$y=\tanh(net)$，d 是 (a) 中的目标值。每个实例训练完立刻更新，下一个实例用新权重：

    $$
    w_1\leftarrow w_1+\alpha(d-y)x_1,\qquad w_2\leftarrow w_2+\alpha(d-y)x_2,\qquad b\leftarrow b+\alpha(d-y)
    $$

    **实例 1** (13, 13)，d = 1：$net=0.1\times13+0.1\times13+0.1=2.7$，$y=\tanh(2.7)=0.9910$

    $w_1=0.1+0.5\times(1-0.9910)\times13=0.1585$，$w_2=0.1585$，$b=0.1+0.5\times(1-0.9910)=0.1045$

    **实例 2** (19, 9)，d = 1：$net=0.1585\times19+0.1585\times9+0.1045=4.5425$，$y=0.9998$

    $w_1=0.1585+0.5\times(1-0.9998)\times19=0.1604$，$w_2=0.1585+0.5\times(1-0.9998)\times9=0.1594$，$b=0.1046$

    **实例 3** (21, 15)，d = 1：$net=0.1604\times21+0.1594\times15+0.1046=5.864$，$y=1$，$d-y=0$，权重不变。

    **实例 4** (15, 19)，d = 1：$net=0.1604\times15+0.1594\times19+0.1046=5.5392$，$y=1$，权重不变。

    **实例 5** (7, 9)，d = −1：$net=0.1604\times7+0.1594\times9+0.1046=2.662$，$y=0.9903$，预测错了，大幅更新：

    $w_1=0.1604+0.5\times(-1-0.9903)\times7=-6.8057$，$w_2=0.1594+0.5\times(-1-0.9903)\times9=-8.7970$，$b=0.1046+0.5\times(-1-0.9903)=-0.8906$

    **实例 6** (5, 7)，d = −1：$net=-6.8057\times5-8.7970\times7-0.8906=-96.4981$，$y=-1$，权重不变。

    **(d)** 传统神经网络把每条训练记录当作互相独立，RNN 会把前一时刻的输出接回来，能处理前后相关的记录。

    **最终答案**

    (a) 见上表，Yes → 1，No → −1。

    (b) minimize $w_1^2+w_2^2$，subject to 上面 8 条约束，$w_1$、$w_2$、$b$ 为实数。

    (c) 训练完 6 个实例后 $w_1=-6.8057$，$w_2=-8.7970$，$b=-0.8906$。

    (d) The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

---

## Q4 · 随机矩阵、网页集合、Hoeffding tree (25 分) { #q4 }

<span class="src src-final">Final 2026 Q4</span> <span class="ans ans-official">有官方解答</span>

### (a)(b) 随机矩阵、网页集合 { #q4ab }

**知识点**：[L14 Web 数据库](../lectures/L14-web-databases.md)

!!! question "题目"
    (a) The following shows three sites, namely x, y and z, with their linkage: x → y, x → z, y → x, z → x, z → y.

    ```text
      ┌──────────────────┐
      ▼                  │
      x ───────────────► y
      │ ▲                ▲
      ▼ │                │
      z ─────────────────┘
    ```

    Is it true that every site in this example has at least one out-link (i.e., there is no dead end)? If yes, please write down the stochastic matrix used in the PageRank algorithm. For each fractional number, please express it up to 1 decimal place.

    (b) We are given the following 9 webpages, namely w1, w2, …, w9.

    | Page | Text on page |
    |---|---|
    | w1 | Raymond Wong |
    | w2 | Raymond Lee |
    | w3 | BTS |
    | w4 | Lady Gaga |
    | w5 | Chi Wing |
    | w6 | Jason Wong |
    | w7 | Raymond Chan |
    | w8 | Libin Wong |
    | w9 | Adele |

    Hyperlinks: w3 → w2, w8 → w9, w4 → w5, w1 → w7, w7 → w1.

    The query terms typed by the user are "Raymond" and "Wong".

    (i) What is the root set in this query? Please list the webpages in this set.<br>
    (ii) What is the base set in this query? Please list the webpages in this set.

??? success "分步解析与答案"
    **(a)** 看每个网站有没有出链：x → y、z，y → x，z → x、y，都至少有一条，没有 dead end，所以 Yes。随机矩阵的列 = 出发网站，j 有 k 条出链就在它指向的每一行填 $\frac1k$。x 有 2 条出链，y 有 1 条，z 有 2 条：列 = 出发网站，j 有 k 条出链就在它指向的每一行填 $\frac1k$：

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 0.5\\
    y & 0.5 & 0 & 0.5\\
    z & 0.5 & 0 & 0
    \end{array}
    $$

    **(b)(i)** Root set = 含查询词 Raymond 或 Wong 的网页：**w1, w2, w6, w7, w8**

    **(b)(ii)** Base set = root set + 指向 root set 的网页 + root set 指向的网页。w3 → w2 加入 w3，w8 → w9 加入 w9，w4、w5 与 root set 无链接：**w1, w2, w3, w6, w7, w8, w9**

    **最终答案**

    (a) Yes，随机矩阵如上。

    (b)(i) w1, w2, w6, w7, w8　(ii) w1, w2, w3, w6, w7, w8, w9

### (c) Hoeffding tree { #q4c }

**知识点**：[L07 分类](../lectures/L07-classification.md)、[L13 其他数据流模型](../lectures/L13-other-data-stream.md)

!!! question "题目"
    (c) Consider a classification over a data stream where each incoming record has 3 input attributes, namely "Race", "Income" and "Child", and 1 target attribute "Insurance". The goal is to build an ID3 decision tree over this data stream. We learnt in class that the data stream algorithm called "Hoeffding Tree Algorithm" stores the following variables starting from the beginning. Assume that up to the current moment, there is no node splitting in the decision tree. That is, there is only one root node in the tree at this moment.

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

    **最终答案**

    (i) ε = 0.097950

    (ii) Let A be the attribute with the greatest Gain(A) and B the attribute with the second greatest Gain(B), both calculated based on the updated variables. The condition is "Gain(A) − Gain(B) > ε".

    (iii) Gain(Race, T) = 0.256918

    (iv) Gain(A) − Gain(B) = 0.256918 − 0.177507 = 0.079411 < 0.097950 = ε. Thus, we do not perform any node splitting operation.

---

## Q5 · 随机游走距离、节点嵌入与 GCN (30 分) { #q5 }

<span class="src src-final">Final 2026 Q5</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L15 图数据库进阶](../lectures/L15-graph-advanced.md)、[L16 图神经网络](../lectures/L16-gnn.md)

!!! question "题目"
    Consider the following directed graph with 7 nodes a, b, c, d, e, f and g. The directed edges are

    a → b, a → d, b → c, c → e, d → e, e → g, g → f, f → a.

    ```text
       f ────────► a ────────► b
       ▲           │           │
       │           ▼           ▼
       g           d           c
       ▲           │           │
       │           ▼           │
       └────────── e ◄─────────┘
    ```

    Each node is associated with a 2-dimensional vertex embedding. The embeddings are:

    | node | a | c | d | e | f |
    |---|---|---|---|---|---|
    | embedding | (0.3, 0.5) | (−0.1, 0.7) | (0.6, 0.5) | (0.9, 0.1) | (0.4, 0.8) |

    Using the graph and the embeddings above:

    (a) What is the stochastic matrix of this graph?

    (b) What is the hitting time from node a to node e?

    (c) What is the commute time between node a and node e?

    (d) What is the vertex embedding distance between node a and node e?

    (e) Consider one layer of the graph convolution network (GCN) model learnt in class, with the learnable parameter

    $$
    W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}
    $$

    and the sigmoid function $\sigma$ in the update operation. The embeddings above are the embeddings of layer $l-1$.

    (i) What are the new embeddings of node a and node e after this layer?

    (ii) What is the vertex embedding distance between node a and node e after this layer?


??? success "分步解析与答案"
    **(a)–(d)**

    **(a)** 若 $j$ 指向 $i$，$M_{ij}=\dfrac{1}{\text{out-degree}(j)}$，否则为 0。所以逐列（按出发结点）填：

    | 出发结点 $j$ | 出边 | 出度 | 第 $j$ 列的非零元素 |
    |---|---|---|---|
    | a | a → b，a → d | 2 | b 行 0.5，d 行 0.5 |
    | b | b → c | 1 | c 行 1 |
    | c | c → e | 1 | e 行 1 |
    | d | d → e | 1 | e 行 1 |
    | e | e → g | 1 | g 行 1 |
    | f | f → a | 1 | a 行 1 |
    | g | g → f | 1 | f 行 1 |

    检查：每一**列**之和都是 1（行和无要求）。

    **(b) Hitting time from a to e** = 从 a 出发随机游走、第一次到达 e 的期望步数。每步沿出边走，每条出边概率 $1/\text{out-degree}$：

    | 随机路径 | 概率 | 长度 |
    |---|---|---|
    | a → b → c → e | $\frac12\times1\times1=\frac12$ | 3 |
    | a → d → e | $\frac12\times1=\frac12$ | 2 |

    $$
    H(a,e)=\frac12\times3+\frac12\times2=\frac{3+2}{2}=2.5
    $$

    **(c) Commute time** = $H(a,e)+H(e,a)$。有向图只能沿箭头走，e 回到 a 只有一条路径 e → g → f → a，概率 1，长度 3，所以 $H(e,a)=3$。有向图两个方向的 hitting time 一般不等，要分别算。

    $$
    \text{CT}(a,e)=H(a,e)+H(e,a)=2.5+3=5.5
    $$

    **(d) 节点嵌入距离** = 两个嵌入向量的欧氏距离，a = (0.3, 0.5)，e = (0.9, 0.1)：

    $$
    \text{dist}(a,e)=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=\sqrt{0.36+0.16}=\sqrt{0.52}=0.721110
    $$

    **(e)**

    **Step 1：找邻居。** $N(v)$ = 指向 $v$ 的结点（入邻居）。由边 f → a 得 $N(a)=\{f\}$，由 c → e、d → e 得 $N(e)=\{c,d\}$。系数还要用到邻居自己的 $\lvert N(\cdot)\rvert$：$N(f)=\{g\}$，$N(c)=\{b\}$，$N(d)=\{a\}$，大小都是 1。

    **Step 2：节点 a**

    $N(a)=\{f\}$，系数 $\dfrac{1}{\sqrt{\lvert N(f)\rvert\times\lvert N(a)\rvert}}=\dfrac{1}{\sqrt{1\times1}}=1$。

    $$
    W^{(l)}x_f=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}
    =\begin{bmatrix}0.1\times0.4+0.5\times0.8\\0.4\times0.4+0.3\times0.8\end{bmatrix}
    =\begin{bmatrix}0.04+0.4\\0.16+0.24\end{bmatrix}=\begin{bmatrix}0.44\\0.4\end{bmatrix}
    $$

    所以 $\text{agg}_a^{(l)}=1\times(0.44,\ 0.4)$。sigmoid 逐分量计算：

    $$
    \sigma(0.44)=\frac{1}{1+e^{-0.44}}=\frac{1}{1+0.644036}=0.608259,\qquad
    \sigma(0.4)=\frac{1}{1+e^{-0.4}}=\frac{1}{1+0.670320}=0.598688
    $$

    a 自己的旧嵌入 $(0.3,0.5)$ 不参与，这一层 GCN 只聚合邻居。

    **Step 3：节点 e**

    $N(e)=\{c,d\}$，两个系数都是 $\dfrac{1}{\sqrt{1\times2}}=\dfrac{1}{\sqrt2}=0.707107$。

    $$
    W^{(l)}x_c=\begin{bmatrix}0.1\times(-0.1)+0.5\times0.7\\0.4\times(-0.1)+0.3\times0.7\end{bmatrix}=\begin{bmatrix}-0.01+0.35\\-0.04+0.21\end{bmatrix}=\begin{bmatrix}0.34\\0.17\end{bmatrix}
    $$

    $$
    W^{(l)}x_d=\begin{bmatrix}0.1\times0.6+0.5\times0.5\\0.4\times0.6+0.3\times0.5\end{bmatrix}=\begin{bmatrix}0.06+0.25\\0.24+0.15\end{bmatrix}=\begin{bmatrix}0.31\\0.39\end{bmatrix}
    $$

    $$
    \text{agg}_e^{(l)}=\frac{1}{\sqrt2}\begin{bmatrix}0.34\\0.17\end{bmatrix}+\frac{1}{\sqrt2}\begin{bmatrix}0.31\\0.39\end{bmatrix}=\frac{1}{\sqrt2}\begin{bmatrix}0.65\\0.56\end{bmatrix}=\begin{bmatrix}0.459619\\0.395980\end{bmatrix}
    $$

    $$
    \sigma(0.459619)=\frac{1}{1+0.631524}=0.612924,\qquad
    \sigma(0.395980)=\frac{1}{1+0.673020}=0.597721
    $$

    **Step 4：(ii) 新的距离**

    $$
    \begin{aligned}
    \text{dist}(a,e)&=\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}\\
    &=\sqrt{(-0.004665)^2+(0.000967)^2}=\sqrt{0.00002176+0.00000094}\\
    &=\sqrt{0.00002270}\approx0.004764
    \end{aligned}
    $$

    **最终答案**

    (a) 随机矩阵如上表。(b) 2.5　(c) 5.5　(d) 0.721110

    (e)(i) $x_a^{(l)}=(0.608259,\ 0.598688)$，$x_e^{(l)}=(0.612924,\ 0.597721)$　(ii) 0.004764

---

## Q6 · Space-Saving 滑动窗口的最大误差 (30 分) { #q6 }

<span class="src src-final">Final 2026 Q6</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L12 数据流](../lectures/L12-data-stream.md)

!!! question "题目"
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


??? success "分步解析与答案"
    由题意，Space-Saving 最多存 Y 个条目时，估计频率的最大相对误差是 1/Y。所以先由内存算出每个摘要的 Y，再看 g(e) 把 4 个摘要相加后误差怎样累积。

    **Step 1：每个摘要能存的条目数 Y**：M2 平分成 4 份，每份存一个摘要 $X_i$。每份先扣掉 X.p 的 4 bytes，其余空间按每个条目 12 bytes 存 X.E。

    **Step 2：单批误差**：一个摘要只覆盖一批（长度 B），误差比例最多 1/Y，即频率最多多估 B/Y。

    **Step 3：4 批合并**：$g(e)=\sum_{i=1}^{4}h(e,X_i)$ 是 4 个单批估计之和，误差最多是 4 个单批误差之和，再除以窗口长度 N = 4B，得到按窗口长度折算的误差比例。

    **Step 4：代入数字**：每份 4096 / 4 = 1024 bytes，X.E 占 1024 − 4 = 1020 bytes，Y = 1020 / 12 = 85 个条目。单批误差最多 B/85，4 批共 4B/85，除以 N = 4B 得 1/85。

    **最终答案**：greatest relative error = 1/85 = **0.011765**

---

## Part B · Multiple-Choice (MC) Questions (40 分) { #part-b }

!!! note "Instructions"
    For each question in this part, you just need to circle one of the five possible choices (i.e., A, B, C, D or E). The total scores in this part are 40 scores. Each question in this part weighs 5 scores.

### Q7 { #q7 }

**知识点**：[L17 向量数据库](../lectures/L17-vector-db.md)

!!! question "Q7"
    Consider the following eight 4-dimensional points.

    | Point | Original Vector |
    |---|---|
    | a | (8, 16, 16, 16) |
    | b | (4, 18, 14, 18) |
    | c | (18, 8, 16, 14) |
    | d | (16, 4, 18, 16) |
    | e | (6, 16, 6, 6) |
    | f | (18, 6, 4, 4) |
    | g | (20, 4, 2, 4) |
    | h | (4, 14, 6, 2) |

    Suppose that we want to perform the product quantization (PQ). We split each vector into 2 segments where each segment involves 2 dimensions only. In the codebook generation, we plan to use k-means where k is set to 2. Suppose that, among the 2 clusters, the first cluster (with cluster number 0) has the smallest first coordinate value of its centroid and the second cluster (with cluster number 1) has the largest first coordinate value of its centroid. Suppose that each coordinate value of the original vector occupies 4 bytes.

    Consider the following three statements.

    1. In the first segment, the coordinate of the centroid of the first cluster is (18, 5.5).
    2. The PQ code of point f is (0, 1).
    3. The compression ratio of this PQ code is 128.

    Which of the following is correct?

    A. Only Statements 1 and 2 are correct.<br>
    B. Only Statements 2 and 3 are correct.<br>
    C. Only Statements 1 and 3 are correct.<br>
    D. All statements are correct.<br>
    E. None of the statements is correct.

??? success "分步解析与答案"
    **Step 1 · Segment 1**（前两维）：a (8,16)、b (4,18)、e (6,16)、h (4,14) 在左上，c (18,8)、d (16,4)、f (18,6)、g (20,4) 在右下，k-means 收敛到这两组。按质心第一坐标从小到大编号 0、1，第一个 cluster 就是 0。

    - Cluster 0 = {a, b, e, h}，质心 $=\left(\frac{8+4+6+4}{4},\frac{16+18+16+14}{4}\right)=(5.5,\ 16)$
    - Cluster 1 = {c, d, f, g}，质心 $=\left(\frac{18+16+18+20}{4},\frac{8+4+6+4}{4}\right)=(18,\ 5.5)$

    **Step 2 · Segment 2**（后两维）：e (6,6)、f (4,4)、g (2,4)、h (6,2) 一组，a (16,16)、b (14,18)、c (16,14)、d (18,16) 一组。

    - Cluster 0 = {e, f, g, h}，质心 $=\left(\frac{6+4+2+6}{4},\frac{6+4+4+2}{4}\right)=(4.5,\ 4)$
    - Cluster 1 = {a, b, c, d}，质心 $=\left(\frac{16+14+16+18}{4},\frac{16+18+14+16}{4}\right)=(16,\ 16)$

    **Step 3 · PQ code** = (segment 1 的簇号, segment 2 的簇号)：

    | Point | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | PQ Code | (0, 1) | (0, 1) | (1, 1) | (1, 1) | (0, 0) | (1, 0) | (1, 0) | (0, 0) |

    **Step 4 · 压缩比**：原向量 4 维 × 4 bytes = 16 bytes = 128 bits。每段 k = 2，簇号占 $\log_2 2=1$ bit，2 段共 2 bits。

    *Compression ratio = 128 / 2 = 64*

    **Step 5 · 逐句判断**

    1. 第一段第一个 cluster（编号 0）的质心是 (5.5, 16)，(18, 5.5) 是第二个 cluster 的质心，错。
    2. f 的 PQ code 是 (1, 0)，不是 (0, 1)，错。
    3. 压缩比是 128 / 2 = 64，不是 128，错。

    **答案：E**

### Q8 { #q8 }

**知识点**：[L17 向量数据库](../lectures/L17-vector-db.md)

!!! question "Q8"
    Consider the eight points and the product quantization in Q7. Consider a query data point q with the original vector (14, 6, 10, 4). What is the relative error of the estimated distance between q and e under the product quantization?

    A. [1%, 2%)<br>
    B. [2%, 3%)<br>
    C. [3%, 4%)<br>
    D. [4%, 5%)<br>
    E. None of the above

??? success "分步解析与答案"
    **Step 1 · 原始距离**：原始欧氏距离：

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{64+100+16+4}=\sqrt{184}=13.56
    $$

    **Step 2 · 估计距离**：q 保持原值，e 换成它 PQ code (0, 0) 对应的质心，逐段算距离平方再相加：

    - Segment 1：$(14-5.5)^2+(6-16)^2=72.25+100=172.25$
    - Segment 2：$(10-4.5)^2+(4-4)^2=30.25$

    $$
    \hat d(q,e)=\sqrt{172.25+30.25}=\sqrt{202.5}=14.23
    $$

    **Step 3 · 相对误差**

    $$
    \text{Relative error}=\frac{|14.23-13.56|}{13.56}=4.91\%
    $$

    用未舍入的 14.2302 和 13.5647 计算，得 4.91%。

    4.91% 落在 [4%, 5%)。

    **答案：D**

### Q9 { #q9 }

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)

!!! question "Q9"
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

    In the model, we have the reset gate variable $r_t$, the input activation variable $a_t$, the update gate variable $u_t$ and the final output variable $y_t$. Suppose that $y_2$ = 0.8. Consider the input forward propagation step only.

    What is the value of the reset gate variable $r_3$ when t = 3?

    A. Smaller than 0.6<br>
    B. At least 0.6 and smaller than 0.7<br>
    C. At least 0.7 and smaller than 0.8<br>
    D. At least 0.8 and smaller than 0.9<br>
    E. At least 0.9

??? success "分步解析与答案"
    GRU 没有内部状态变量，t = 3 只需 $x_3$ 和给定的 $y_2=0.8$，t = 1、2 的数据用不到。拼接向量 $[x_3,y_2]=(0.4,0.6,0.8)$，$W\cdot[\ldots]$ 是点积。

    **Step 1：重置门 $r_3$**

    $$
    \begin{aligned}
    r_3&=\sigma(W_r\cdot[x_3,y_2]+b_r)\\
    &=\sigma(0.1\times0.4+0.3\times0.6+0.4\times0.8+0.1)\\
    &=\sigma(0.04+0.18+0.32+0.1)=\sigma(0.64)\\
    &=\frac{1}{1+e^{-0.64}}=\frac{1}{1+0.527292}=0.654753\approx0.6548
    \end{aligned}
    $$

    0.6548 落在 [0.6, 0.7)。

    **答案：B**

### Q10 { #q10 }

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)

!!! question "Q10"
    Consider the GRU model in Q9. What is the value of the final output variable $y_3$ when t = 3?

    A. Smaller than 0.2<br>
    B. At least 0.2 and smaller than 0.3<br>
    C. At least 0.3 and smaller than 0.5<br>
    D. At least 0.5 and smaller than 0.6<br>
    E. At least 0.6

??? success "分步解析与答案"
    GRU 没有内部状态变量，t = 3 只需 $x_3$ 和给定的 $y_2=0.8$，t = 1、2 的数据用不到。拼接向量 $[x_3,y_2]=(0.4,0.6,0.8)$，$W\cdot[\ldots]$ 是点积。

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

    0.5089 落在 [0.5, 0.6)。

    **答案：D**

### Q11 { #q11 }

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)

!!! question "Q11"
    Consider the GRU model in Q9. What is the error of the final output variable when t = 3? Here, the error is defined to be the estimated value minus the exact value.

    A. Smaller than −0.01<br>
    B. At least −0.01 and smaller than 0<br>
    C. At least 0 and smaller than 0.01<br>
    D. At least 0.01 and smaller than 0.1<br>
    E. At least 0.1

??? success "分步解析与答案"
    GRU 没有内部状态变量，t = 3 只需 $x_3$ 和给定的 $y_2=0.8$，t = 1、2 的数据用不到。拼接向量 $[x_3,y_2]=(0.4,0.6,0.8)$，$W\cdot[\ldots]$ 是点积。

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

    **Step 5：误差**：误差 = 估计值 − 真实值 = $y_3-y$，t = 3 的真实值 $y=0.5$。

    0.0089 落在 [0, 0.01)。

    **答案：C**

### Q12 { #q12 }

**知识点**：[L07 分类](../lectures/L07-classification.md)

!!! question "Q12"
    Consider the following three statements.

    1. In the k-nearest neighbor classifier for a binary classification, k is usually set to an odd number.
    2. In the C4.5 decision tree, SplitInfo is used to penalize an attribute containing more values.
    3. In the ID3 decision tree, the information gain of an attribute A is defined to be Gain(A, T) = Info(T) − Info(A, T).

    Which of the following is correct?

    A. Only Statements 1 and 2 are correct.<br>
    B. Only Statements 2 and 3 are correct.<br>
    C. Only Statements 1 and 3 are correct.<br>
    D. All statements are correct.<br>
    E. None of the statements is correct.

??? success "分步解析与答案"
    1. k-NN 用 k 个最近邻多数投票。二分类时 k 取奇数，两类票数不会打平，对。
    2. C4.5 的增益 = ID3 的增益 ÷ SplitInfo。ID3 偏好取值多的属性（如 ID、HKID），SplitInfo 随取值个数变大，除以它就是惩罚，对。
    3. ID3 的信息增益 = 分裂前的熵 Info(T) − 按 A 分裂后的加权熵 Info(A, T)，对。

    **答案：D**

### Q13 { #q13 }

**知识点**：[L12 数据流](../lectures/L12-data-stream.md)

!!! question "Q13"
    Consider the following three statements.

    1. In Sticky Sampling, the probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$ is at least δ.
    2. Lossy Counting is a deterministic algorithm. It generates an ε-deficient synopsis with 100% confidence.
    3. In Space-Saving with M entries in the memory, the greatest error in the estimated frequency (in fraction) is at most 1/M.

    Which of the following is correct?

    A. Only Statements 1 and 2 are correct.<br>
    B. Only Statements 2 and 3 are correct.<br>
    C. Only Statements 1 and 3 are correct.<br>
    D. All statements are correct.<br>
    E. None of the statements is correct.

??? success "分步解析与答案"
    1. Sticky Sampling 是概率算法。每个频繁项被低估 εN 以上的概率 ≤ $e^{-\varepsilon t}$，频繁项最多 $\frac1s$ 个，所以至少一个出错的概率 ≤ $\frac1s e^{-\varepsilon t}=\delta$。原句把 at most 写成 at least，错。
    2. Lossy Counting 不抛硬币，是确定性算法，输出一定满足 ε-deficient（100% confidence），对。
    3. Space-Saving 用 M 个条目时误差 $E\le\frac1M$，对。

    **答案：B**

### Q14 { #q14 }

**知识点**：[L05 离群点检测](../lectures/L05-outlier.md)

!!! question "Q14"
    Consider the following three statements about the local outlier factor (LOF).

    1. If $\operatorname{LOF}_k(p)$ is much smaller than 1, p is regarded as an outlier.
    2. If the neighborhood of p is sparse, the local reachability density $\operatorname{lrd}_k(p)$ is small.
    3. $\operatorname{LOF}_k(p)$ is equal to the average of $\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}$ over all o in $N_k(p)$.

    Which of the following is correct?

    A. Only Statements 1 and 2 are correct.<br>
    B. Only Statements 2 and 3 are correct.<br>
    C. Only Statements 1 and 3 are correct.<br>
    D. All statements are correct.<br>
    E. None of the statements is correct.

??? success "分步解析与答案"
    1. LOF 是"邻居密度 ÷ 自己密度"的平均。离群点自己稀疏、邻居稠密，比值远**大于** 1。LOF ≈ 1 是正常点，原句说远小于 1，错。
    2. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$。邻域稀疏时 $\varepsilon_k(p)$ 大，lrd 小，对。
    3. $\operatorname{LOF}_k(p)=\frac1k\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}$，正是 k 个比值的平均，对。

    **答案：B**

### 答案汇总 { #mc-answer }

| Q7 | Q8 | Q9 | Q10 | Q11 | Q12 | Q13 | Q14 |
|---|---|---|---|---|---|---|---|
| E | D | B | D | C | D | B | B |
