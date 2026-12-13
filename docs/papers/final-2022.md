# 历年 Final 2022 真题精讲

2022-12-07，2 小时 30 分钟，8 题 × 25 分 = 200 分。

**题目总览**

| 题号 | 分值 | 考点 | 知识点 |
|---|---|---|---|
| [Q1](#q1) | 25 | 支持度、置信度，反推唯一交易表 | [L01 关联规则挖掘](../lectures/L01-association-rules.md) |
| [Q2](#q2) | 25 | FP-growth：FP-tree、条件 FP-tree、频繁项集 | [L02 FP-树](../lectures/L02-fp-tree.md) |
| [Q3(a)](#q3a) | Q3 共 25 | NN 的“记录独立”假设，为什么需要 RNN | [L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q3(b)](#q3b) | （同上） | 线性 SVM：±1 标签、二次规划、求 $w_1,w_2,b$ | [L08 支持向量机](../lectures/L08-svm.md) |
| [Q4](#q4) | 25 | GRU 前向传播 t = 3 与误差 | [L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q5](#q5) | 25 | 稠密单元法、熵方法，链式法则 | [L06 子空间聚类](../lectures/L06-subspace-clustering.md) |
| [Q6](#q6) | 25 | 视图物化 Gain 的三个性质 | [L11 数据仓库](../lectures/L11-data-warehouse.md) |
| [Q7(a)–(d)](#q7a) | Q7 共 25 | 随机矩阵、hitting / commute time、嵌入距离 | [L14 Web 数据库](../lectures/L14-web-databases.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md) |
| [Q7(e)](#q7e) | （同上） | 一层 GCN 与嵌入距离 | [L16 图神经网络](../lectures/L16-gnn.md)、[L15 图：高级专题](../lectures/L15-graph-advanced.md)、[L09 神经网络](../lectures/L09-neural-network.md) |
| [Q8(b)](#q8b) | Q8 共 25 | Hoeffding tree：ε、分裂条件、信息增益 | [L13 其他数据流模型](../lectures/L13-other-data-stream.md)、[L07 分类](../lectures/L07-classification.md) |

---

## Q1 · 关联规则：支持度、置信度与反推唯一数据集 (25 分) { #q1 }

<span class="src src-final">历年 Final 2022 Q1</span> <span class="ans ans-official">有官方解答</span>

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

    ---

    **(a)** 规则 $X\Rightarrow Y$ 的支持度是 $\text{sup}(X\cup Y)$，置信度是

    $$
    \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
    $$

    分母是前件 $X$ 的支持度。置信度 100% ⇔ $\text{sup}(X\cup Y)=\text{sup}(X)$，即每笔含 $X$ 的交易都含 $Y$。判断是否关联规则要同时检查 $\text{sup}(X\cup Y)\ge$ 支持度阈值、$\text{conf}\ge$ 置信度阈值，两者都满足，所以 Yes。

    **(b)** 支持度用计数。5 笔交易中只有一笔同时含所问项集的全部项，所以 Support = 1。

    **(c) 反推交易表**

    1. 把条件翻译成列：$\text{sup}(\{A\})$ = A 列列和，$\text{sup}(\{A,B\})$ = A、B 同行都为 1 的行数，置信度 100% 的 $X\Rightarrow Y$ 表示 $X$ 各列全为 1 的行里 $Y$ 各列也为 1。
    2. 先用最“紧”的条件（支持度 0 或 1、置信度 100%、列和 0 或 5）锁定行，再逐行填，有两种填法时用后面的条件排除。
    3. 把得到的表代回所有条件逐条核对，每一步都只有一种填法，所以解唯一。

---

## Q2 · FP-growth：FP-tree、条件 FP-tree 与频繁项集 (25 分) { #q2 }

<span class="src src-final">历年 Final 2022 Q2</span> <span class="ans ans-official">有官方解答</span>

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

    删去频率 < 2 的项，剩下的**频繁项**按频率降序（Sorted Freq items）：

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 6 | 5 | 5 | 3 | 3 |

    并列（p、q 都是 5，a、k 都是 3）按字母序，顺序是 **h, p, q, a, k**。

    **Step 2：每笔交易的有序频繁项**

    每笔交易只保留频繁项，并按 h, p, q, a, k 的顺序重排：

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

    **Step 3：建 FP-tree**（按 TID 顺序逐笔插入有序频繁项，与已有路径共享前缀时结点计数加 1，否则新开分支）

    - root → p：TID 3、4、8、11、12 以 p 开头，得 p:5。TID 4 继续 q、k，得 q:1 → k:1。
    - root → h：TID 2、5、6、9、13、14 以 h 开头，得 h:6。TID 9、13 继续 q，得 q:2。TID 9 再接 k:1，TID 13 再接 a:1。
    - root → q：TID 1、10 以 q 开头，得 q:2。TID 1 接 a:1，TID 10 接 k:1。
    - root → a：TID 7 只有 a，得 a:1。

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

    检查：同一项各结点计数之和 = 频率（q：1 + 2 + 2 = 5 ✓）。

    **Step 4：条件 FP-tree（自下而上：k → a → q → p → h）**

    对每个项：沿 node-link 找到它的所有结点，取各结点到根的前缀路径，路径上各结点的计数改成该结点的计数 → 求 Item / Freq 表 → 删频率 < 2 的项并按表中频率重排（“⇒” 右边）→ 去掉该项本身建树。条件树是单路径时，该项与路径上结点的每个组合都频繁，支持度取所含结点的最小计数。

    **(i) Conditional FP-tree on “k”**，count(k) = 3

    | 前缀路径（三个 k 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1, k:1) | (k:1, q:1) |
    | (h:1, q:1, k:1) | (k:1, q:1) |
    | (q:1, k:1) | (k:1, q:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    ↓ 删去 h、p、a，剩 k 3、q 3（并列按字母序 k 在前）。去掉 k 后三条路径都只剩 q，合成 q:3：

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

    ↓ 删去 h，只剩 a 3、q 2（a 频率更高，排在前面）。去掉 a 后两条路径合成 q:2，第三条为空：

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

    ↓ 删去 p，只剩 q 5、h 2。去掉 q 后只有 h:2 一个结点：

    ```text
    root
    └── h:2        头表：h → h:2
    ```

    输出：**{q}:5**，**{h, q}:2**。

    **(iv) Conditional FP-tree on “p”**，count(p) = 5

    唯一的 p 结点直接挂在 root 下，前缀路径为空。(p:5) ⇒ (p:5)，条件 FP-tree **为空**（只有 root）。输出：**{p}:5**。

    **(v) Conditional FP-tree on “h”**，count(h) = 6

    同理 h:6 挂在 root 下，(h:6) ⇒ (h:6)，条件 FP-tree 为空（只有 root）。输出：**{h}:6**。

    **Step 5：最终答案**

    $$
    \text{Freq itemsets}=\{\{k\},\{k,q\},\{a\},\{a,q\},\{q\},\{h,q\},\{p\},\{h\}\}
    $$

    带上支持度：{k}:3，{k, q}:3，{a}:3，{a, q}:2，{q}:5，{h, q}:2，{p}:5，{h}:6，共 **8 个**。

---

## Q3 · 神经网络与支持向量机 (25 分) { #q3 }

### (a) 为什么需要 RNN：普通神经网络的“独立”假设 { #q3a }

<span class="src src-final">历年 Final 2022 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

**知识点**：[L10 循环神经网络](../lectures/L10-rnn.md)、[L09 神经网络](../lectures/L09-neural-network.md)

!!! question "题目（根据参考解答还原）"
    原题措辞未知，应与 Final 2020 Q6(d) 同问：

    What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

??? success "分步解析与答案"
    **官方答案**

    > The neural network has an assumption that records in the training set are "independent".
    >
    > In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    ---

    **Step 1：NN 的假设。** 普通神经网络每次只用当前一条记录做前向传播和更新，隐含假设训练集中的记录相互独立。

    **Step 2：假设何时不成立。** 股价、气温、句子等序列数据里，当前记录依赖之前的记录。这里的“依赖”指不同记录（行）之间，不是属性之间的相关性。

    **Step 3：RNN 的改进。** RNN 用“环”把上一时刻的输出 / 状态传给当前时刻，能利用这种依赖。所以 NN 相对 RNN 的主要缺点是处理不好 dependent records。

### (b) 线性 SVM：标签、二次规划与最优解 { #q3b }

<span class="src src-final">历年 Final 2022 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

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

    **(i)** Yes 类记为 $y=1$，No 类记为 $y=-1$。

    **(ii)** 每个点一个约束 $y(w_1x_1+w_2x_2+b)\ge1$。正类点 a $(10,10)$：$1\cdot(10w_1+10w_2+b)\ge1$。负类点 e $(4,6)$：$-1\cdot(4w_1+6w_2+b)\ge1$，即 $-4w_1-6w_2-b\ge1$（$b$ 也变号）。8 个点共 8 个约束。minimize $w_1^2+w_2^2$ ⇔ 最大化间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$，目标二次、约束线性，即二次规划。

    **(iii) 推导（官方答案只给结果）**

    **Step 1：线性可分 → Yes。** 看直线 $x_1+x_2=16$：正类点的 $x_1+x_2$ 为 20、22、30、28，都大于 16，负类点为 10、6、12、6，都小于 16。所以存在可行解，最优解存在。

    **Step 2：找最近的一对异类点**（候选支持向量）：

    | 点对 | 距离 |
    |---|---|
    | a $(10,10)$ – g $(6,6)$ | $\sqrt{4^2+4^2}=\sqrt{32}\approx5.657$ |
    | a – e $(4,6)$ | $\sqrt{6^2+4^2}=\sqrt{52}\approx7.211$ |
    | b $(16,6)$ – g | $\sqrt{10^2+0^2}=10$ |

    其余异类点对更远，最近的是 **a 与 g**。

    **Step 3：a、g 两个约束相加得下界。**

    $$
    (10w_1+10w_2+b)+(-6w_1-6w_2-b)\ge1+1\ \Rightarrow\ 4w_1+4w_2\ge2\ \Rightarrow\ w_1+w_2\ge0.5
    $$

    又因为 $(w_1-w_2)^2\ge0$，展开得 $2(w_1^2+w_2^2)\ge(w_1+w_2)^2$，所以

    $$
    w_1^2+w_2^2\ge\frac{(w_1+w_2)^2}{2}\ge\frac{0.5^2}{2}=0.125
    $$

    等号成立当且仅当 $w_1=w_2=0.25$。

    **Step 4：求 $b$。** 代入 $w_1=w_2=0.25$：

    - a：$10(0.25)+10(0.25)+b\ge1$，即 $5+b\ge1$，$b\ge-4$
    - g：$-6(0.25)-6(0.25)-b\ge1$，即 $-3-b\ge1$，$b\le-4$

    所以 $b=-4$。

    **Step 5：把 8 个约束全部代回检查**（计算 $y(0.25x_1+0.25x_2-4)$）：

    | 点 | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | $y(0.25x_1+0.25x_2-4)$ | 1 | 1.5 | 3.5 | 3 | 1.5 | 2.5 | 1 | 2.5 |

    全部 $\ge1$ ✓。Step 3 的下界对任何可行解都成立，这组解的目标值 $0.125$ 正好达到下界，所以最优。分隔线 $x_1+x_2=16$，支持向量 a、g，间隔 $=\dfrac{2}{\sqrt{0.125}}=4\sqrt2\approx5.657$。

---

## Q4 · GRU 前向传播 (t = 3) 与误差 (25 分) { #q4 }

<span class="src src-final">历年 Final 2022 Q4</span> <span class="ans ans-official">有官方解答</span>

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

答案同 [2019 Q5](final-2019.md#q5)。

---

## Q5 · 子空间聚类：稠密单元法、熵方法与链式法则 (25 分) { #q5 }

<span class="src src-final">历年 Final 2022 Q5</span> <span class="ans ans-official">有官方解答</span>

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

    二维单元格的点数（{X, Z} 用第 1 和第 3 个坐标）：

    - **子空间 {X, Y}**：(X2, Y2) = 4，(X3, Y4) = 4，(X4, Y1) = 2，其余为 0。
    - **子空间 {X, Z}**：(X2, Z1) = 1，(X2, Z3) = 2，(X2, Z4) = 1，(X3, Z1) = 1，(X3, Z3) = 2，(X3, Z4) = 1，(X4, Z1) = 2，其余为 0。

    除以 10 即占比 (density)。

    ---

    **(a)(i) 稠密单元法**

    **官方答案**：

    > (1) Threshold = 10 × 40% = 4. Yes. It contains two dense units, (X2, Y2) and (X3, Y4). Both have frequency = 4.
    >
    > (2) No. It does not contain any dense units. This is because the frequency of each unit wrt XZ is less than 4.

    **解释**：单元稠密 ⇔ 点数 $\ge10\times40\%=4$（含等号）。{X, Y} 的 (X2, Y2)、(X3, Y4) 恰好 $4\ge4$ → Yes。{X, Z} 每个单元最多 2 个点 → No。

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

    **解释**：子空间的熵 $H=-\sum_{x}d(x)\log_2 d(x)$，对所有单元格求和，$d(x)$ 是单元格的密度，空单元格 $0\log0=0$。熵 $\le\omega=2.0$ 即 good clustering。三个常用的项：

    $$
    -0.4\log_2 0.4=0.4\times1.321928=0.528771,\quad
    -0.2\log_2 0.2=0.2\times2.321928=0.464386,\quad
    -0.1\log_2 0.1=0.1\times3.321928=0.332193
    $$

    - {X, Y}：两个 0.4、一个 0.2

    $$
    H(X,Y)=2\times0.528771+0.464386=1.521928\approx1.52<2.0
    $$

    所以 **Yes**。

    - {X, Z}：四个 0.1（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)），三个 0.2（(X2, Z3)、(X3, Z3)、(X4, Z1)）

    $$
    H(X,Z)=4\times0.332193+3\times0.464386=1.328771+1.393157=2.721928\approx2.72>2.0
    $$

    所以 **No**。

(b) 答案同 [2026 课堂练习 · 证明链式法则](../lectures/L06-subspace-clustering.md#EX26-2Oct-5)。

---

## Q6 · 数据仓库视图选择：Gain 函数的三个性质 (25 分) { #q6 }

<span class="src src-final">历年 Final 2022 Q6</span> <span class="ans ans-official">有官方解答</span>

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
    **定义**：$\text{cost}(u,S)$ = $S$ 中能回答 $u$ 的视图（$u$ 本身或其祖先）里**最小**的大小，$\text{Gain}(S',S)=\sum_{u}\big(\text{cost}(u,S)-\text{cost}(u,S')\big)$，对**所有视图**求和。

    ---

    **(a)**

    **官方答案**

    > Yes.
    >
    > We can regard "Gain(V ∪ {top view}, {top view})" as the cost reduction of materializing views in V compared with that of materializing the top view only.
    >
    > Similarly, we can regard "Gain(V ∪ {top view, view A}, {top view, view A})" as the cost reduction of materializing views in V compared with that of materializing the top view and the view A only.
    >
    > Since materializing view A reduces the cost of accessing views which could be affected by the views in V, we know that Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).

    **解释**：两边都是“再物化 V 能省多少”。左边起点只有 top view，右边起点已有 top view 和 A，部分视图已经变便宜。

    逐视图看：设视图 $u$ 的起点代价为 $c$，V 中能回答 $u$ 的最小视图大小为 $v$（没有则 $v=\infty$）。物化 V 后 $u$ 的代价变成 $\min(c,v)$，省下 $c-\min(c,v)=\max(0,\ c-v)$。左边 $c=\text{cost}(u,\{\text{top}\})$，右边 $c=\text{cost}(u,\{\text{top},A\})$，后者不大于前者。$\max(0,\ c-v)$ 随 $c$ 增大不减，所以每个视图在左边省下的 ≥ 右边，对所有视图求和即得不等式。

    ---

    **(b)**

    **官方答案**

    > No.
    >
    > Consider the following example. Let P = "view b" and C = "view c".
    >
    > We know that Gain({view P} ∪ {top view}, {top view}) = 0 and Gain({view C} ∪ {top view}, {top view}) = 92.
    >
    > Thus, Gain({view P} ∪ {top view}, {top view}) < Gain({view C} ∪ {top view}, {top view})

    官方答案的格（数字 = 视图大小）：

    ```text
              a 100          ← top view
             /     \
         b 100     d 100
           |         |
         c 2       e 100
             \     /
              f 1
    ```

    边：a–b、a–d、b–c、d–e、c–f、e–f。P = b 是 C = c 的父视图。

    **解释**：各视图的代价（只物化 top view a 时全是 100）：

    | 视图 | 只物化 a | 物化 a、b | 物化 a、c |
    |---|---|---|---|
    | a | 100 | 100 | 100 |
    | b | 100 | 100 | 100 |
    | c | 100 | 100 | 2 |
    | d | 100 | 100 | 100 |
    | e | 100 | 100 | 100 |
    | f | 100 | 100 | 2 |

    物化 P = b：b 与 top view a 一样大（100），没有视图变便宜，Gain = 0。物化 C = c：c 和后代 f 的代价从 100 降到 2，Gain > 0。所以 Gain(P) < Gain(C)，命题不总成立。

    注：按定义逐视图相加应为 $(100-2)\times2=196$（不计最底层 f 为 98），官方写 92。都 > 0，结论不变。

    ---

    **(c)**

    **官方答案**

    > Yes.
    >
    > We can regard "Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in S only.
    >
    > Similarly, we can regard "Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in T only.
    >
    > Since S ⊆ T, materializing views in S reduces the cost of accessing views which could be affected by the views in T, we know that Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view}) ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})

    **解释**：

    **① 左边的差就是 benefit**（两个 Gain 里的 $\text{cost}(u,\{\text{top}\})$ 项消掉）：

    $$
    \text{Gain}(\{x\}\cup S\cup\{\text{top}\},\{\text{top}\})-\text{Gain}(S\cup\{\text{top}\},\{\text{top}\})
    =\text{Gain}(\{x\}\cup S\cup\{\text{top}\},\ S\cup\{\text{top}\})
    $$

    即在已物化 $S\cup\{\text{top}\}$ 时再物化 x 的 benefit $B(x,S\cup\{\text{top}\})$。同理右边是 $B(x,T\cup\{\text{top}\})$。

    **② 左边 ≥ 右边**：$S\subseteq T$，所以每个视图 $u$ 满足 $\text{cost}(u,T\cup\{\text{top}\})\le\text{cost}(u,S\cup\{\text{top}\})$。x 能回答的视图 $u$（x 本身或其后代）在物化 x 后省下 $\max(0,\ c-\lvert x\rvert)$，$c$ 为 $u$ 原来的代价，其他视图省下 0。与 (a) 同理，$c$ 越大省得越多，所以每个视图在 S 下省下的 ≥ 在 T 下省下的，求和即得。

    **③** 这就是 Gain 的次模性 (submodularity)，即边际收益递减。

---

## Q7 · 图：随机游走距离、节点嵌入与 GCN (25 分) { #q7 }

Final 2026 原题重考，官方答案见 [2026 Q5](final-2026.md#q5)。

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

    **(c)** Hitting time from node a to node e = 2.5

    Hitting time from node e to node a = 3

    Commute time = 2.5 + 3 = 5.5

    **(d)** Vertex embedding distance between node a and node e $=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=0.721110$

    ---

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

---

## Q8 · 数据流上的 Hoeffding 树 (25 分) { #q8 }

### (b) Hoeffding 树：ε、分裂条件与信息增益 { #q8b }

<span class="src src-final">历年 Final 2022 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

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

答案同 [2019 Q7(b)](final-2019.md#q7b)。
