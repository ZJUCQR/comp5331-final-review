# 历年 Final 2022 真题精讲

2022-12-07，2 小时 30 分钟，8 题 × 25 分 = 200 分。

题目卷缺失，题干根据参考解答还原；Q4 = 2019 Q5，Q5 = 2020 Q8，Q8(b) = 2019 Q7(b)，直接用旧卷英文原题。

**题目总览**

| 题号 | 分值 | 考点 | 知识点 |
|---|---|---|---|
| [Q1](#q1) | 25 | 支持度、置信度；反推唯一交易表 | [L01 关联规则挖掘](../lectures/L01-association-rules.md) |
| [Q2](#q2) | 25 | FP-growth：FP-tree、条件 FP-tree、频繁项集 | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q3(a)](#q3a) | Q3 共 25 | NN 的“记录独立”假设，为什么需要 RNN | [L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q3(b)](#q3b) | （同上） | 线性 SVM：±1 标签、二次规划、求 $w_1,w_2,b$ | [L08 支持向量机](../lectures/L08-svm.md) |
| [Q4](#q4) | 25 | GRU 前向传播 t = 3 与误差 | [L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q5](#q5) | 25 | 稠密单元法、熵方法；链式法则 | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q6](#q6) | 25 | 视图物化 Gain 的三个性质 | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q7(a)–(d)](#q7a) | Q7 共 25 | 随机矩阵、hitting / commute time、嵌入距离 | [L14 Web 数据库](../lectures/L14-web-databases.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md) |
| [Q7(e)](#q7e) | （同上） | 一层 GCN 与嵌入距离 | [L16 图神经网络](../lectures/L16-gnn.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q8(a)](#q8a) | Q8 共 25 | Skyline | [L18 高级专题](../lectures/L18-advanced-topics.md) |
| [Q8(b)](#q8b) | （同上） | Hoeffding tree：ε、分裂条件、信息增益 | [L13 其他数据流模型](../lectures/L13-other-data-stream.md)、[L07 分类](../lectures/L07-classification.md) |

---

## Q1 · 关联规则：支持度、置信度与反推唯一数据集 (25 分) { #q1 }

<span class="src src-final">历年 Final 2022 Q1</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q2](final-2020.md#q2)（(b) 小题）

**知识点**：[L01 关联规则挖掘](../lectures/L01-association-rules.md)

!!! question "题目（根据参考解答还原）"
    具体条件（规则、项集、约束）无法还原。5 个项 A–E、5 笔交易的 binary（0/1）交易表：

    - (a) Yes / No 判断某条关联规则，并给出其**置信度**；
    - (b) 求某个项集或规则的**支持度**；
    - (c) 根据给出的条件写出 5 × 5 二进制交易表（解唯一）。

??? success "分步解析与答案"
    **官方答案**

    - **(a)** Yes. Confidence = 100%
    - **(b)** Support = 1
    - **(c)**

    | A | B | C | D | E |
    |---|---|---|---|---|
    | 0 | 0 | 0 | 1 | 0 |
    | 1 | 1 | 0 | 1 | 1 |
    | 1 | 1 | 1 | 0 | 0 |
    | 0 | 1 | 1 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 1 |

    (There is an exactly one solution.)

    (a) 要**同时**检查 support 与 confidence 两个阈值并写出数字（[L01 · 问题定义：找出所有"有趣"的关联规则（两步法）](../lectures/L01-association-rules.md#s14)）。

    **考场标准答法（English）**

    > (a) Yes. sup(X ∪ Y) = … ≥ the support threshold, and conf(X → Y) = sup(X ∪ Y) / sup(X) = …/… = 100% ≥ the confidence threshold. So X → Y is an association rule. Confidence = 100%.
    >
    > (b) Only one transaction contains all items in the itemset, so Support = 1.
    >
    > (c) (Give the 5 × 5 binary table.) We can verify that it satisfies all given conditions, and there is exactly one solution.

!!! warning "易错点"
    - 课件的支持度是计数；百分比阈值先换算（40% × 5 = 2 笔）。

---

## Q2 · FP-growth：FP-tree、条件 FP-tree 与频繁项集 (25 分) { #q2 }

<span class="src src-final">历年 Final 2022 Q2</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2019 Q2](final-2019.md#q2)。

**知识点**：[L02 FP-树](../lectures/L02-fp-tree.md)

!!! question "题目（根据参考解答还原）"
    数据取自参考解答，支持度阈值 = 2；英文措辞借用 2019 原题。

    Given the following transactions and the support threshold = 2.

    | TID | Items bought |
    |---|---|
    | 1 | a, q |
    | 2 | d, h, j |
    | 3 | i, p |
    | 4 | c, k, p, q |
    | 5 | f, h |
    | 6 | h, n, o |
    | 7 | a, l |
    | 8 | g, p |
    | 9 | h, k, q |
    | 10 | k, q |
    | 11 | m, p |
    | 12 | b, p |
    | 13 | a, h, q |
    | 14 | e, h |

    Follow the steps of the FP-growth algorithm to find all frequent itemsets. Please draw all (conditional) FP-trees generated in the algorithm (e.g., all conditional FP-trees containing single paths). Please show the steps and list all frequent itemsets.

??? success "分步解析与答案"
    **Step 1：数每个项的频率**

    | Item | a | b | c | d | e | f | g | h | i | j | k | l | m | n | o | p | q |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Freq | 3 | 1 | 1 | 1 | 1 | 1 | 1 | 6 | 1 | 1 | 3 | 1 | 1 | 1 | 1 | 5 | 5 |

    频繁项按频率降序、并列按字母序：**h 6, p 5, q 5, a 3, k 3**。

    **Step 2：每笔交易的有序频繁项**

    | TID | Items bought | (ordered) freq items |
    |---|---|---|
    | 1 | a, q | q, a |
    | 2 | d, h, j | h |
    | 3 | i, p | p |
    | 4 | c, k, p, q | p, q, k |
    | 5 | f, h | h |
    | 6 | h, n, o | h |
    | 7 | a, l | a |
    | 8 | g, p | p |
    | 9 | h, k, q | h, q, k |
    | 10 | k, q | q, k |
    | 11 | m, p | p |
    | 12 | b, p | p |
    | 13 | a, h, q | h, q, a |
    | 14 | e, h | h |

    **Step 3：FP-tree**

    ```text
    root
    ├── p:5
    │   └── q:1
    │       └── k:1
    ├── h:6
    │   └── q:2
    │       ├── k:1
    │       └── a:1
    ├── q:2
    │   ├── a:1
    │   └── k:1
    └── a:1
    ```

    node-link：

    - h → h:6
    - p → p:5
    - q → q:1（p 下）→ q:2（h 下）→ q:2（根下）
    - a → a:1（h–q 下）→ a:1（根–q 下）→ a:1（根下）
    - k → k:1（p–q 下）→ k:1（h–q 下）→ k:1（根–q 下）

    **Step 4：条件 FP-tree（自下而上：k → a → q → p → h）**，记法同 [L02 · 条件 FP-tree on “g”](../lectures/L02-fp-tree.md#s23)

    **(i) Conditional FP-tree on “k”**，count(k) = 3

    | 前缀路径（三个 k 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1, k:1) | (k:1, q:1) |
    | (h:1, q:1, k:1) | (k:1, q:1) |
    | (q:1, k:1) | (k:1, q:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    ```text
    root
    └── q:3        头表：q → q:3
    ```

    输出：**{k}:3**，**{k, q}:3**。

    **(ii) Conditional FP-tree on “a”**，count(a) = 3

    | 前缀路径（三个 a 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (h:1, q:1, a:1) | (a:1, q:1) |
    | (q:1, a:1) | (a:1, q:1) |
    | (a:1) | (a:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 0 | 2 | 3 | 0 |

    ```text
    root
    └── q:2        头表：q → q:2
    ```

    输出：**{a}:3**，**{a, q}:2**。

    **(iii) Conditional FP-tree on “q”**，count(q) = 5

    | 前缀路径（三个 q 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1) | (q:1) |
    | (h:2, q:2) | (q:2, h:2) |
    | (q:2) | (q:2) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 2 | 1 | 5 | 0 | 0 |

    ```text
    root
    └── h:2        头表：h → h:2
    ```

    输出：**{q}:5**，**{h, q}:2**。

    **(iv) on “p”**，count(p) = 5：条件树为空（只有 root），输出 **{p}:5**。**(v) on “h”**，count(h) = 6：同样为空，输出 **{h}:6**。

    **Step 5：最终答案**

    $$
    \text{Freq itemsets}=\{\{k\},\{k,q\},\{a\},\{a,q\},\{q\},\{h,q\},\{p\},\{h\}\}
    $$

    带上支持度：{k}:3，{k, q}:3，{a}:3，{a, q}:2，{q}:5，{h, q}:2，{p}:5，{h}:6，共 **8 个**。

    **考场标准答法（English）**

    > Step 1: The frequent items (support ≥ 2) sorted in descending order of frequency are h:6, p:5, q:5, a:3, k:3 (ties are broken by alphabetical order).
    >
    > Step 2: (List the ordered frequent items of each transaction and draw the FP-tree with the header table and node-links.)
    >
    > Step 3: (For k, a, q, p, h in this order, list the prefix paths, the item–frequency table, the conditional pattern base and draw each conditional FP-tree, including the empty ones.)
    >
    > Step 4: Frequent itemsets = {k}, {k, q}, {a}, {a, q}, {q}, {h, q}, {p}, {h}.

!!! warning "易错点"
    - 前缀路径计数改成当前结点的计数：a 的第一条是 (h:1, q:1, a:1)，不是 (h:6, q:2, a:1)。
    - 条件树不含该项本身（k 的是 root → q:3）；空条件树也要画。

---

## Q3 · 神经网络与支持向量机 (25 分) { #q3 }

### (a) 为什么需要 RNN：普通神经网络的“独立”假设 { #q3a }

<span class="src src-final">历年 Final 2022 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q6](final-2020.md#q6d) 的 (d) 小题（2020 无官方答案，本题答案通用）。

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md)

!!! question "题目（根据参考解答还原）"
    原题措辞未知，应与 Final 2020 Q6(d) 同问：

    What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

??? success "分步解析与答案"
    **官方答案**

    > The neural network has an assumption that records in the training set are "independent".
    >
    > In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    出处：[L10 · NN 的隐含假设：记录相互独立](../lectures/L10-rnn.md#s8)、[L10 · 记录之间有依赖：引出 RNN](../lectures/L10-rnn.md#s9)。

    **考场标准答法（English）**

    > The traditional neural network assumes that the records in the training set are "independent": training the model with one record is independent of training it with another record. However, in some cases (e.g., time-series or sequential data), a record is related to (dependent on) the previous records in the training set. The traditional neural network cannot capture this "dependent" scenario well, while the recurrent neural network can capture the dependency by feeding the information of the previous records (the previous output / internal state) into the current step.

!!! warning "易错点"
    - 依赖是**记录（行）之间**的，不是属性之间；关键词 **"independent" assumption**、**"dependent" records**。
    - [L10 · RNN 的局限 (Limitation)](../lectures/L10-rnn.md#s18) 是 RNN 自己的缺点，不是本题答案。

### (b) 线性 SVM：标签、二次规划与最优解 { #q3b }

<span class="src src-final">历年 Final 2022 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q6](final-2020.md#q6) 的 (a)(b) 小题（坐标各大 3）；[Final 2019 Q8(b)](final-2019.md#q8b)；[2026 HW2 Q5(b)](../lectures/L08-svm.md#HW26-2-Q5b)。

**知识点**：[L08 支持向量机](../lectures/L08-svm.md)

!!! question "题目（根据参考解答还原）"
    8 个点的坐标和类别取自官方答案，确定；类名与措辞为推测。

    *[Reconstructed]* The following shows 8 data points with two input attributes $x_1$, $x_2$ and a target attribute $y$ with two classes.

    | ID | $x_1$ | $x_2$ | class |
    |---|---|---|---|
    | a | 10 | 10 | Yes |
    | b | 16 | 6 | Yes |
    | c | 18 | 12 | Yes |
    | d | 12 | 16 | Yes |
    | e | 4 | 6 | No |
    | f | 2 | 4 | No |
    | g | 6 | 6 | No |
    | h | 4 | 2 | No |

    (i) Transform the table so that the target attribute $y$ contains numeric values (1 and −1).

    (ii) Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints.

    (iii) Can we find the optimal $w_1$, $w_2$ and $b$? If yes, what are their values?

??? success "分步解析与答案"
    **官方答案**

    **(i)**

    | ID | $x_1$ | $x_2$ | $y$ |
    |---|---|---|---|
    | a | 10 | 10 | 1 |
    | b | 16 | 6 | 1 |
    | c | 18 | 12 | 1 |
    | d | 12 | 16 | 1 |
    | e | 4 | 6 | -1 |
    | f | 2 | 4 | -1 |
    | g | 6 | 6 | -1 |
    | h | 4 | 2 | -1 |

    **(ii)** minimize $w_1^2+w_2^2$ subject to

    $$
    \begin{aligned}
    10w_1+10w_2+b&\ge1\\
    16w_1+6w_2+b&\ge1\\
    18w_1+12w_2+b&\ge1\\
    12w_1+16w_2+b&\ge1\\
    -4w_1-6w_2-b&\ge1\\
    -2w_1-4w_2-b&\ge1\\
    -6w_1-6w_2-b&\ge1\\
    -4w_1-2w_2-b&\ge1
    \end{aligned}
    $$

    $w_1$, $w_2$ and $b$ are real numbers.

    **(iii)** Yes. $w_1=0.25$，$w_2=0.25$，$b=-4$

    ---

    **(iii) 推导（官方答案只给结果）**

    **Step 1：线性可分**：正类 $x_1+x_2$ 为 20、22、30、28，负类为 10、6、12、6。

    **Step 2：最近的异类点对**（候选支持向量）：

    | 点对 | 距离 |
    |---|---|
    | a $(10,10)$ – g $(6,6)$ | $\sqrt{4^2+4^2}=\sqrt{32}\approx5.657$ |
    | a – e $(4,6)$ | $\sqrt{6^2+4^2}=\sqrt{52}\approx7.211$ |
    | b $(16,6)$ – g | $\sqrt{10^2+0^2}=10$ |

    **Step 3**：a、g 约束相加 ⇒ $4w_1+4w_2\ge2$，$w_1+w_2\ge0.5$ ⇒ $w_1^2+w_2^2\ge\frac{(w_1+w_2)^2}{2}\ge0.125$，等号当且仅当 $w_1=w_2=0.25$。

    **Step 4**：代回 a 得 $b\ge-4$，代回 g 得 $b\le-4$ ⇒ $b=-4$。

    **Step 5：8 个约束全部代回**（$y(0.25x_1+0.25x_2-4)$）：

    | 点 | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | $y(0.25x_1+0.25x_2-4)$ | 1 | 1.5 | 3.5 | 3 | 1.5 | 2.5 | 1 | 2.5 |

    全部 $\ge1$ ✓，目标值 $0.125$ 达到下界，所以最优。分隔线 $x_1+x_2=16$，支持向量 a、g，间隔 $=\dfrac{2}{\sqrt{0.125}}=4\sqrt2\approx5.657$。

    **考场标准答法（English）**

    > (i) (Table with $y$ = 1 for a, b, c, d and $y$ = −1 for e, f, g, h.)
    >
    > (ii) Minimize $w_1^2+w_2^2$ subject to $y(w_1x_1+w_2x_2+b)\ge1$ for each data point, i.e., the 8 constraints $10w_1+10w_2+b\ge1$, …, $-4w_1-2w_2-b\ge1$, where $w_1$, $w_2$ and $b$ are real numbers.
    >
    > (iii) Yes. The two classes are linearly separable. The closest pair of points from different classes is a (10, 10) and g (6, 6), which are the support vectors. Adding their two constraints gives $w_1+w_2\ge0.5$, so $w_1^2+w_2^2\ge0.125$, with equality when $w_1=w_2=0.25$. Then $b=-4$, and all 8 constraints are satisfied. Hence $w_1=0.25$, $w_2=0.25$, $b=-4$ (the hyperplane is $x_1+x_2=16$).

!!! warning "易错点"
    - 负类约束整体乘 −1：$-4w_1-6w_2-b\ge1$（b 也变号）；最后写 “$w_1$, $w_2$ and $b$ are real numbers”。
    - 最近异类点对只是猜测，求出后必须把所有约束代回检查。

---

## Q4 · GRU 前向传播 (t = 3) 与误差 (25 分) { #q4 }

<span class="src src-final">历年 Final 2022 Q4</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q5](final-2019.md#q5)（逐字相同）。类似题：[2026 课堂练习 Ex.7 Q1(b)](../lectures/L10-rnn.md#EX26-30Oct-2)（另一组参数）。

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md)

!!! question "题目（根据参考解答还原）"
    官方解答与 Final 2019 Q5 逐字相同，下为 2019 英文原题。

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
    **官方答案**：$r_3=0.6548$，$a_3=0.3905$，$u_3=0.7110$，$y_3=0.5089$；error $=y_3-y=0.5089-0.5=0.0089$。

    t = 3 只需 $x_3$ 和题目给的 $y_2$（[L10 · GRU 没有内部状态变量](../lectures/L10-rnn.md#s77)），$[x_3,y_2]=(0.4,0.6,0.8)$。

    $$
    \begin{aligned}
    r_3&=\sigma(0.1\times0.4+0.3\times0.6+0.4\times0.8+0.1)=\sigma(0.64)=0.654753\approx0.6548\\
    a_3&=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)=\tanh(0.4124)=0.390492\approx0.3905\\
    u_3&=\sigma(0.5\times0.4+0.4\times0.6+0.2\times0.8+0.3)=\sigma(0.9)=0.71095\approx0.7110\\
    y_3&=(1-u_3)\cdot y_2+u_3\cdot a_3=0.231240+0.277620=0.508860\approx0.5089
    \end{aligned}
    $$

    $a_3$ 的第三个分量是 $r_3\cdot y_2=0.5238$，**不是** $y_2$；$y_3$ 用**未四舍五入**的 $u_3=0.710950$、$a_3=0.390492$（直接用 4 位小数得 0.5088）。(b) error $=0.5089-0.5=0.0089$。

    **考场标准答法（English）**

    > Consider t = 3. Since $y_2=0.8$ is given, the input is $[x_3,y_2]=(0.4,0.6,0.8)$.
    >
    > $r_3=\sigma(W_r\cdot[x_3,y_2]+b_r)=\sigma(0.64)=0.6548$;
    >
    > $a_3=\tanh(W_a\cdot[x_3,r_3\cdot y_2]+b_a)=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)=\tanh(0.4124)=0.3905$;
    >
    > $u_3=\sigma(W_u\cdot[x_3,y_2]+b_u)=\sigma(0.9)=0.7110$;
    >
    > $y_3=(1-u_3)\cdot y_2+u_3\cdot a_3=0.5089$.
    >
    > (b) error = $y_3-y$ = 0.5089 − 0.5 = 0.0089.

!!! warning "易错点"
    - 只有 $a_t$ 用 $r_t\cdot y_{t-1}$，$r_t$、$u_t$ 用原始 $y_{t-1}$；$x_t$ 不乘 $r_t$。
    - $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$，别把 $u_t$、$1-u_t$ 写反；t = 1、2 的数据是干扰项。

---

## Q5 · 子空间聚类：稠密单元法、熵方法与链式法则 (25 分) { #q5 }

<span class="src src-final">历年 Final 2022 Q5</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q8](final-2020.md#q8)。(b) 同 2026 课堂练习 [证明链式法则](../lectures/L06-subspace-clustering.md#EX26-2Oct-5)，本题只解 (a)。

类似题：[Final 2019 Q9(b)](final-2019.md#q9b)；2026 课堂练习 [Ex.4 Q1](../lectures/L06-subspace-clustering.md#EX26-30Sept-1)、[Ex.4 Q5](../lectures/L06-subspace-clustering.md#EX26-7Oct-1)（同一组点）。

**知识点**：[L06 子空间聚类](../lectures/L06-subspace-clustering.md)

!!! question "题目（根据参考解答还原）"
    官方答案与 Final 2020 Q8 的 10 个点完全吻合，下为 2020 英文原题。

    (a) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40. Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.

    (i) Consider the density-based subspace clustering. Suppose the density threshold is 40%.

    - (1) Does the subspace {X, Y} contain dense units? Why?
    - (2) Does the subspace {X, Z} contain dense units? Why?

    (ii) Consider the entropy-based subspace clustering. Suppose the entropy threshold is 2.0.

    - (1) Does the subspace {X, Y} contain good clusters? Why?
    - (2) Does the subspace {X, Z} contain good clusters? Why?

    (b) Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X.

    Prove that H(X, Y) = H(X) + H(Y | X).

??? success "分步解析与答案：(a)"
    **Step 0：把每个点放进网格**（1 = [1, 10]，2 = [11, 20]，3 = [21, 30]，4 = [31, 40]）

    | # | 点 (X, Y, Z) | X 单元 | Y 单元 | Z 单元 |
    |---|---|---|---|---|
    | 1 | (11, 13, 5) | X2 | Y2 | Z1 |
    | 2 | (12, 11, 21) | X2 | Y2 | Z3 |
    | 3 | (11, 17, 27) | X2 | Y2 | Z3 |
    | 4 | (13, 14, 38) | X2 | Y2 | Z4 |
    | 5 | (22, 37, 36) | X3 | Y4 | Z4 |
    | 6 | (24, 31, 27) | X3 | Y4 | Z3 |
    | 7 | (25, 35, 21) | X3 | Y4 | Z3 |
    | 8 | (29, 34, 4) | X3 | Y4 | Z1 |
    | 9 | (35, 5, 4) | X4 | Y1 | Z1 |
    | 10 | (36, 6, 5) | X4 | Y1 | Z1 |

    二维单元格的点数：

    - **子空间 {X, Y}**：(X2, Y2) = 4，(X3, Y4) = 4，(X4, Y1) = 2，其余为 0。
    - **子空间 {X, Z}**：(X2, Z1) = 1，(X2, Z3) = 2，(X2, Z4) = 1，(X3, Z1) = 1，(X3, Z3) = 2，(X3, Z4) = 1，(X4, Z1) = 2，其余为 0。

    ---

    **(a)(i) 稠密单元法**

    **官方答案**：

    > (1) Threshold = 10 × 40% = 4. Yes. It contains two dense units, (X2, Y2) and (X3, Y4). Both have frequency = 4.
    >
    > (2) No. It does not contain any dense units. This is because the frequency of each unit wrt XZ is less than 4.

    **(a)(ii) 熵方法**

    **官方答案**：

    **(1)** Yes.

    | XY | Y1 | Y2 | Y3 | Y4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | | 0.4 | | |
    | X3 | | | | 0.4 |
    | X4 | 0.2 | | | |

    $$
    H(XY)=-0.4\log0.4-0.4\log0.4-0.2\log0.2=1.52<2.0
    $$

    **(2)** No.

    | XZ | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | 0.1 | | 0.2 | 0.1 |
    | X3 | 0.1 | | 0.2 | 0.1 |
    | X4 | 0.2 | | | |

    $$
    H(XZ)=-0.1\log0.1\times4-0.2\log0.2\times3=2.72>2
    $$

    （[L06 · 用单元格密度定义子空间的熵](../lectures/L06-subspace-clustering.md#s37)、[L06 · Good clustering 的定义：H ≤ ω](../lectures/L06-subspace-clustering.md#s38)）精确值 $H(X,Y)=1.521928$，$H(X,Z)=2.721928$。

    **考场标准答法（English）**

    > (a)(i) The threshold is 10 × 40% = 4 points.
    >
    > (1) Yes. Subspace {X, Y} contains two dense units, (X2, Y2) and (X3, Y4), each containing 4 points (≥ 4).
    >
    > (2) No. Each unit in subspace {X, Z} contains at most 2 points (< 4), so there are no dense units.
    >
    > (a)(ii) (1) Yes. The densities of the non-empty cells in {X, Y} are 0.4, 0.4 and 0.2, so H(X, Y) = −0.4 log 0.4 − 0.4 log 0.4 − 0.2 log 0.2 = 1.52 ≤ 2.0. It has good clustering.
    >
    > (2) No. The densities in {X, Z} are 0.1 (four cells) and 0.2 (three cells), so H(X, Z) = 4 × (−0.1 log 0.1) + 3 × (−0.2 log 0.2) = 2.72 > 2.0.

!!! tip "同题"
    (b) 见 [2026 课堂练习（2 Oct）· 证明链式法则](../lectures/L06-subspace-clustering.md#EX26-2Oct-5)。

!!! warning "易错点"
    - 40% × 10 = 4 个点，含等号。
    - 熵用 $\log_2$：误用 ln 得 $H(X,Z)=1.8867<2.0$，结论反过来。

---

## Q6 · 数据仓库视图选择：Gain 函数的三个性质 (25 分) { #q6 }

<span class="src src-final">历年 Final 2022 Q6</span> <span class="ans ans-official">有官方解答</span>

相关练习：[2026 课堂练习 Ex.8 Q1](../lectures/L11-data-warehouse.md#EX26-30Oct-3)（计算 Gain）、[2026 课堂练习 Ex.8 Q2](../lectures/L11-data-warehouse.md#EX26-4Nov-1)（贪心选视图）。

**知识点**：[L11 数据仓库](../lectures/L11-data-warehouse.md)

!!! question "题目（根据参考解答还原）"
    三个命题的式子取自官方答案，确定；英文措辞为补写。

    *[Reconstructed]* Consider the selective materialization problem in a data warehouse (data cube with a lattice of views). The top view is always materialized. Gain(S′, S) denotes the reduction of the total cost of answering the queries on all views when we materialize the views in S′ instead of S. For each of the following statements, state whether it is (always) true. If yes, explain why; if no, give a counterexample.

    (a) For a set V of views and a view A,
    Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).

    (b) For a view P and a view C which is a child of P (C can be computed from P),
    Gain({view P} ∪ {top view}, {top view}) ≥ Gain({view C} ∪ {top view}, {top view}).

    (c) For two sets S and T of views with S ⊆ T and a view x,
    Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view}) ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view}).

??? success "分步解析与答案"
    $\text{cost}(u,S)$ = $S$ 中 $u$ 的祖先（含 $u$）里**最小**的大小；$\text{Gain}(S',S)=\sum_{u}\big(\text{cost}(u,S)-\text{cost}(u,S')\big)$，对**所有视图**求和（[L11 · Gain 的定义与选择性物化问题](../lectures/L11-data-warehouse.md#s13)）。

    ---

    **(a) 答案：Yes**

    **官方答案**

    > Yes.
    >
    > We can regard "Gain(V ∪ {top view}, {top view})" as the cost reduction of materializing views in V compared with that of materializing the top view only.
    >
    > Similarly, we can regard "Gain(V ∪ {top view, view A}, {top view, view A})" as the cost reduction of materializing views in V compared with that of materializing the top view and the view A only.
    >
    > Since materializing view A reduces the cost of accessing views which could be affected by the views in V, we know that Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).

    例：[L11 · 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241](../lectures/L11-data-warehouse.md#s43) 中选了 c 后 b 的 benefit 从 4100 降到 2100。

    ---

    **(b) 答案：No**

    **官方答案**

    > No.
    >
    > Consider the following example. Let P = "view b" and C = "view c".
    >
    > We know that Gain({view P} ∪ {top view}, {top view}) = 0 and Gain({view C} ∪ {top view}, {top view}) = 92.
    >
    > Thus, Gain({view P} ∪ {top view}, {top view}) < Gain({view C} ∪ {top view}, {top view})

    官方答案画的格（视图名后面是大小）：

    ```text
              a 100          ← top view
             /     \
         b 100     d 100
           |         |
         c 2       e 100
             \     /
              f 1
    ```

    边：a–b、a–d、b–c、d–e、c–f、e–f。

    注：按定义逐视图相加应为 $(100-2)\times2=196$（不计最底层为 98），官方写 92；都 > 0，结论不变。

    ---

    **(c) 答案：Yes**

    **官方答案**

    > Yes.
    >
    > We can regard "Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in S only.
    >
    > Similarly, we can regard "Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in T only.
    >
    > Since S ⊆ T, materializing views in S reduces the cost of accessing views which could be affected by the views in T, we know that Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view}) ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})

    左边 $=\text{Gain}(\{x\}\cup S\cup\{\text{top}\},\ S\cup\{\text{top}\})=B(x,S\cup\{\text{top}\})$（[L11 · 贪心算法：benefit 的定义](../lectures/L11-data-warehouse.md#s24)），右边是 $B(x,T\cup\{\text{top}\})$；即次模性，贪心 ≥ 0.63 最优的保证依赖它（[L11 · 贪心 / 最优 = 0.7611；下界 0.63](../lectures/L11-data-warehouse.md#s46)）。

    **考场标准答法（English）**

    > (a) Yes. Gain(V ∪ {top}, {top}) is the cost reduction of materializing the views in V when only the top view is materialized, while Gain(V ∪ {top, A}, {top, A}) is the cost reduction of materializing V when the top view and view A are already materialized. Since view A has already reduced the costs of some views that could be affected by V, the additional reduction from V can only be smaller or equal. Hence the inequality holds.
    >
    > (b) No. Counterexample: in a lattice with top view a (size 100), its child b (size 100) and b's child c (size 2), let P = b and C = c. Materializing b reduces no cost because b has the same size as the top view, so Gain({b} ∪ {a}, {a}) = 0, while materializing c reduces the costs of c and its descendants, so Gain({c} ∪ {a}, {a}) > 0. Thus Gain(P) < Gain(C).
    >
    > (c) Yes. The left side is the benefit of materializing x given S ∪ {top}, and the right side is the benefit of x given T ∪ {top}. Since S ⊆ T, every view has a cost under T ∪ {top} no larger than under S ∪ {top}, so x can reduce less (or equal) cost given T. This is the submodularity (diminishing marginal benefit) of the Gain function.

!!! warning "易错点"
    - 答 No 必须举反例并给出数值；已物化的越多，再加一个视图的收益**越小**。

---

## Q7 · 图：随机游走距离、节点嵌入与 GCN (25 分) { #q7 }

!!! question "题目（根据参考解答还原）· 公共数据"
    边由官方答案的随机矩阵唯一确定；嵌入只知道用到的 5 个；英文措辞为补写。

    *[Reconstructed]* Consider the following directed graph with 7 nodes a, b, c, d, e, f and g. The directed edges are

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

    Each node is associated with a 2-dimensional vertex embedding. The embeddings used in the reference answer are:

    | node | a | c | d | e | f |
    |---|---|---|---|---|---|
    | embedding | (0.3, 0.5) | (−0.1, 0.7) | (0.6, 0.5) | (0.9, 0.1) | (0.4, 0.8) |

    (The embeddings of b and g are not shown in the reference answer.)

### (a)–(d) 随机矩阵、hitting time、commute time、节点嵌入距离 { #q7a }
<span id="q7b"></span><span id="q7c"></span><span id="q7d"></span>

<span class="src src-final">历年 Final 2022 Q7(a)–(d)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q9](final-2020.md#q9)（(b) 小题：PageRank 的随机矩阵）。

**知识点**：[L14 Web 数据库](../lectures/L14-web-databases.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md)

!!! question "题目（根据参考解答还原）"
    *[Reconstructed]* Using the graph and the embeddings above:

    (a) What is the stochastic matrix of this graph?

    (b) What is the hitting time from node a to node e?

    (c) What is the commute time between node a and node e?

    (d) What is the vertex embedding distance between node a and node e?

??? success "分步解析与答案"
    **官方答案**

    **(a)** Stochastic matrix（行 = 到达，列 = 出发）

    $$
    \begin{array}{c|ccccccc}
     & a & b & c & d & e & f & g\\\hline
    a & 0 & 0 & 0 & 0 & 0 & 1 & 0\\
    b & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    c & 0 & 1 & 0 & 0 & 0 & 0 & 0\\
    d & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    e & 0 & 0 & 1 & 1 & 0 & 0 & 0\\
    f & 0 & 0 & 0 & 0 & 0 & 0 & 1\\
    g & 0 & 0 & 0 & 0 & 1 & 0 & 0
    \end{array}
    $$

    **(b)** Hitting time = (3+2)/2 = 2.5

    **(c)** Hitting time from node a to node e = 2.5；Hitting time from node e to node a = 3；Commute time = 2.5 + 3 = 5.5

    **(d)** Vertex embedding distance between node a and node e $=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=0.721110$

    ---

    (a) 若 $j$ 指向 $i$，$M_{ij}=1/\text{out-degree}(j)$（[L14 · 随机矩阵 (Stochastic matrix)](../lectures/L14-web-databases.md#s22)）。(b) 路径 a → b → c → e（概率 1/2，长 3）、a → d → e（1/2，长 2）。(c) e → a 只有 e → g → f → a；有向图两个方向的 hitting time 一般不等，不能直接乘 2。

    **考场标准答法（English）**

    > (a) The stochastic matrix M is defined by $M_{ij}=1/\text{out-degree}(j)$ if node j links to node i, and 0 otherwise (columns = from, rows = to). (Give the 7 × 7 matrix.) Each column sums to 1.
    >
    > (b) The hitting time from a to e is the expected length of a random path from a to e. There are two random paths, a→b→c→e (probability 1/2, length 3) and a→d→e (probability 1/2, length 2). Hitting time = (3 + 2)/2 = 2.5.
    >
    > (c) The only random path from e to a is e→g→f→a (length 3), so the hitting time from e to a is 3. Commute time = hitting time(a, e) + hitting time(e, a) = 2.5 + 3 = 5.5.
    >
    > (d) Vertex embedding distance = $\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}$ = 0.721110.

!!! warning "易错点"
    - 随机矩阵**按列**填（列 = 出发），与 HITS 邻接矩阵（行 = 出发）别混。

### (e) 一层 GCN 后的新嵌入与距离 { #q7e }

<span class="src src-final">历年 Final 2022 Q7(e)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L16 图神经网络](../lectures/L16-gnn.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md)、[L09 神经网络](../lectures/L09-neural-network.md)

!!! question "题目（根据参考解答还原）"
    *[Reconstructed]* (e) Consider one layer of the graph convolution network (GCN) model learnt in class, with the learnable parameter

    $$
    W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}
    $$

    and the sigmoid function $\sigma$ in the update operation. The embeddings above are the embeddings of layer $l-1$.

    (i) What are the new embeddings of node a and node e after this layer?

    (ii) What is the vertex embedding distance between node a and node e after this layer?

??? success "分步解析与答案"
    **官方答案**

    **(i)** N(a) = {f}，N(c) = {b}，N(d) = {a}，N(e) = {c, d}，N(f) = {g}

    The following shows the details of the graph convolution network model. Consider the aggregation operation.

    $$
    \text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}),\qquad
    A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
    $$

    $$
    M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
    $$

    It could be simplified as follows.

    $$
    \text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
    $$

    Consider the update operation: $x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$. It could be simplified as $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$.

    Node a：$\text{agg}_a^{(l)}=\begin{bmatrix}0.44\\0.4\end{bmatrix}$，$x_a^{(l)}=\begin{bmatrix}0.608259\\0.598688\end{bmatrix}$

    Node e：$\text{agg}_e^{(l)}=\begin{bmatrix}0.459619\\0.395980\end{bmatrix}$，$x_e^{(l)}=\begin{bmatrix}0.612924\\0.597721\end{bmatrix}$

    **(ii)** Vertex embedding distance

    $$\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}=0.004764$$

    ---

    $N(\cdot)$ = 入邻居。节点 a：系数 $1/\sqrt{1\times1}=1$，$W^{(l)}x_f=(0.44,0.4)$；a 自己的旧嵌入不参与（[L16 · 在 GCN 公式上标出两点差别](../lectures/L16-gnn.md#s37)）。节点 e：系数都是 $1/\sqrt{1\times2}$，$W^{(l)}x_c=(0.34,0.17)$，$W^{(l)}x_d=(0.31,0.39)$，$\text{agg}_e^{(l)}=\frac{1}{\sqrt2}(0.65,0.56)$。

    **考场标准答法（English）**

    > In GCN, $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ and $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$, where N(v) is the set of nodes with an edge pointing to v. Here N(a) = {f}, N(e) = {c, d}, N(c) = {b}, N(d) = {a}, N(f) = {g}.
    >
    > Node a: $\text{agg}_a^{(l)}=\frac{1}{\sqrt{1\times1}}W^{(l)}x_f=(0.44,0.4)$, so $x_a^{(l)}=\sigma(0.44,0.4)=(0.608259,0.598688)$.
    >
    > Node e: $\text{agg}_e^{(l)}=\frac{1}{\sqrt{1\times2}}W^{(l)}x_c+\frac{1}{\sqrt{1\times2}}W^{(l)}x_d=(0.459619,0.395980)$, so $x_e^{(l)}=(0.612924,0.597721)$.
    >
    > (ii) Distance =
    >
    > $$\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2} = 0.004764.$$

!!! warning "易错点"
    - 有向图上 $N(v)$ 取**指向 v 的结点**：$N(a)=\{f\}$，不是 $\{b,d\}$；GCN 不含结点自己。

---

## Q8 · Skyline 与数据流上的 Hoeffding 树 (25 分) { #q8 }

### (a) Skyline { #q8a }

<span class="src src-final">历年 Final 2022 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2019 Q7(a)](final-2019.md#q7a)（散点图，越大越好）、[Final 2019 Q6](final-2019.md#q6)（子空间 skyline）、[Final 2020 Q10](final-2020.md#q10)（支配图）。

**知识点**：[L18 高级专题](../lectures/L18-advanced-topics.md)

!!! question "题目（根据参考解答还原）"
    原题数据无法还原（官方答案只有一行）：给出一组字母标记的点，求 skyline。同类题见 [Final 2019 Q7(a)](final-2019.md#q7a)。

??? success "分步解析与答案"
    **官方答案**：Skyline = {b, d, k, q}

    **考场标准答法（English）**

    > A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point. (For each non-skyline point, name a point that dominates it.) Skyline = {b, d, k, q}.

!!! warning "易错点"
    - 先确认偏好方向；相同的点互不支配。

### (b) Hoeffding 树：ε、分裂条件与信息增益 { #q8b }

<span class="src src-final">历年 Final 2022 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q7(b)](final-2019.md#q7b)（完全相同）。相关练习：[2026 课堂练习（11 Nov）· 用计数器表示 Info(T_black)](../lectures/L13-other-data-stream.md#EX26-11Nov-1)。

**知识点**：[L07 分类](../lectures/L07-classification.md)、[L13 其他数据流模型](../lectures/L13-other-data-stream.md)

!!! question "题目（根据参考解答还原）"
    官方解答与 Final 2019 Q7(b) 逐字逐数相同，下为 2019 英文原题。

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
    **官方答案**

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

    先更新计数器：black-yes 15，high-yes 50，child-yes 30，$N=120$；yes 55 / no 65，black 70 / white 50。两类时 $R=\log_2 2=1$，即 [L13 · ε 的公式与 R = log c](../lectures/L13-other-data-stream.md#s15) 省略 $R^2$；分裂条件见 [L13 · Hoeffding Tree Algorithm：分裂条件](../lectures/L13-other-data-stream.md#s14)。

    **考场标准答法（English）**

    > After updating the variables with r, N = 120, n(Race, black, yes) = 15, n(Income, high, yes) = 50 and n(child, yes, yes) = 30.
    >
    > (i) ε = sqrt(ln(1/0.1) / (2 × 120)) = 0.097950.
    >
    > (ii) Let A be the attribute with the greatest information gain and B the attribute with the second greatest information gain, both computed from the updated variables. We split the node by A if Gain(A) − Gain(B) > ε.
    >
    > (iii) Info(T) = 0.994985, Info(T_black) = 0.749595, Info(T_white) = 0.721928, Info(Race, T) = (70/120)(0.749595) + (50/120)(0.721928) = 0.738067, so Gain(Race, T) = 0.994985 − 0.738067 = 0.256918.
    >
    > (iv) Race has the greatest gain (A) and Income has the second greatest gain (B). Gain(A) − Gain(B) = 0.256918 − 0.177507 = 0.079411 < ε = 0.097950. Thus, we do not perform the splitting operation.

!!! warning "易错点"
    - 先更新计数器（N = 120，不是 119）；ε 用 ln，信息增益用 $\log_2$。
    - 最大与第二大增益之差与 ε 比较，严格 “>”；$c>2$ 类时 $R=\log_2 c\neq1$。

