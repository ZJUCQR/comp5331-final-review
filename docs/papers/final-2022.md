# 历年 Final 2022 真题精讲

2022-12-07，2 小时 30 分钟，8 题 × 25 分 = 200 分。

题目卷缺失，题干根据参考解答还原；Q2 = 2019 Q2（版本 2），Q4 = 2019 Q5，Q5 = 2020 Q8，Q8(b) = 2019 Q7(b)，直接用旧卷英文原题。

**题目总览**

| 题号 | 分值 | 考点 | 用到的知识点（链接） |
|---|---|---|---|
| [Q1](#q1) | 25 | 支持度、置信度；反推唯一交易表 | [L02 · 支持度与大项集 / 频繁项集 (Support, Large / Frequent Itemsets)](../lectures/L02-association-rules.md#s9)、[L02 · 规则 \{B, C\} → E 的支持度与置信度](../lectures/L02-association-rules.md#s10) |
| [Q2](#q2) | 25 | FP-growth：FP-tree、条件 FP-tree、频繁项集 | [L03 · FP-tree 方法的四个步骤](../lectures/L03-fp-tree.md#s5)、[L03 · 逐条插入事务，建出 FP-tree](../lectures/L03-fp-tree.md#s14)、[L03 · 条件 FP-tree on “g”](../lectures/L03-fp-tree.md#s23)、[L03 · 由条件 FP-tree 生成频繁项集](../lectures/L03-fp-tree.md#s45) |
| [Q3(a)](#q3a) | Q3 共 25 | NN 的“记录独立”假设，为什么需要 RNN | [L11 · NN 的隐含假设：记录相互独立](../lectures/L11-rnn.md#s8)、[L11 · 记录之间有依赖：引出 RNN](../lectures/L11-rnn.md#s9) |
| [Q3(b)](#q3b) | （同上） | 线性 SVM：±1 标签、二次规划、求 $w_1,w_2,b$ | [L09 · 把两个不等式合并成一个约束](../lectures/L09-svm.md#s13)、[L09 · 最小化 w1²+w2²：二次规划 (Quadratic Programming)](../lectures/L09-svm.md#s17) |
| [Q4](#q4) | 25 | GRU 前向传播 t = 3 与误差 | [L11 · GRU 第 1 个门：重置门 r_t](../lectures/L11-rnn.md#s85)、[L11 · GRU 例子 t=1：重置门 r1](../lectures/L11-rnn.md#s93) |
| [Q5](#q5) | 25 | 稠密单元法、熵方法；链式法则 | [L07 · 稠密单元 (Dense Unit) 的定义](../lectures/L07-subspace-clustering.md#s11)、[L07 · 用单元格密度定义子空间的熵](../lectures/L07-subspace-clustering.md#s37)、[L07 · 链式法则 (Chain Rule)](../lectures/L07-subspace-clustering.md#s44) |
| [Q6](#q6) | 25 | 视图物化 Gain 的三个性质 | [L12 · Gain 的定义与选择性物化问题](../lectures/L12-data-warehouse.md#s13)、[L12 · 贪心算法：benefit 的定义](../lectures/L12-data-warehouse.md#s24) |
| [Q7(a)–(d)](#q7a) | Q7 共 25 | 随机矩阵、hitting / commute time、嵌入距离 | [L15 · 随机矩阵 (Stochastic matrix)](../lectures/L15-web-databases.md#s22)、[L16 · 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time](../lectures/L16-graph-advanced.md#s11)、[L16 · 方法三：节点嵌入距离 (Vertex Embedding Distance)](../lectures/L16-graph-advanced.md#s15) |
| [Q7(e)](#q7e) | （同上） | 一层 GCN 与嵌入距离 | [L17 · GCN：按度数归一化的加权求和](../lectures/L17-gnn.md#s32)、[L17 · 在 GCN 公式上标出两点差别](../lectures/L17-gnn.md#s37) |
| [Q8(a)](#q8a) | Q8 共 25 | Skyline | [L19 · 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](../lectures/L19-advanced-topics.md#s5) |
| [Q8(b)](#q8b) | （同上） | Hoeffding tree：ε、分裂条件、信息增益 | [L14 · Hoeffding Tree Algorithm：分裂条件](../lectures/L14-other-data-stream.md#s14)、[L08 · 根节点：Info(T) 与属性 Race 的信息增益](../lectures/L08-classification.md#s12) |

---

## Q1 · 关联规则：支持度、置信度与反推唯一数据集 (25 分) { #q1 }

<span class="src src-final">历年 Final 2022 Q1</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q2](final-2020.md#q2)（(b) 小题）

!!! info "用到的知识点"
    - [L02 · 交易数据库、项与项集](../lectures/L02-association-rules.md#s8)：二进制交易表
    - [L02 · 支持度与大项集](../lectures/L02-association-rules.md#s9)：support = 交易个数
    - [L02 · 规则 B, C → E 的支持度与置信度](../lectures/L02-association-rules.md#s10)：$\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$，$\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$
    - [L02 · 规则 B → C 的支持度与置信度](../lectures/L02-association-rules.md#s12)：置信度 100%
    - [L02 · 问题定义：找出所有“有趣”的关联规则](../lectures/L02-association-rules.md#s14)：两个阈值
    - [L02 · 性质 1：大项集的子集一定是大项集](../lectures/L02-association-rules.md#s23)：支持度单调性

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

    **(a)** 置信度 100% ⇔ $\text{sup}(X\cup Y)=\text{sup}(X)$，即每笔含 $X$ 的交易都含 $Y$。判断是否关联规则要**同时**检查 $\text{sup}(X\cup Y)\ge$ 支持度阈值、$\text{conf}\ge$ 置信度阈值（[L02 · 问题定义：找出所有"有趣"的关联规则（两步法）](../lectures/L02-association-rules.md#s14)），并写出数字。

    **(b)** 只有一笔交易同时含所问项集的全部项（支持度用计数）。

    **(c) 反推交易表的思路**

    1. 把条件翻译成列：$\text{sup}(\{A\})$ = A 列列和；$\text{sup}(\{A,B\})$ = A、B 同行都为 1 的行数；置信度 100% 的 $X\Rightarrow Y$：$X$ 各列全为 1 的行，$Y$ 各列也为 1。
    2. 先用最“紧”的条件（支持度 0 或 1、置信度 100%、列和 0 或 5）锁定行，再逐行填，有两种填法时用后面的条件排除。
    3. 把答案代回所有条件逐条核对。

    **考场标准答法（English）**

    > (a) Yes. sup(X ∪ Y) = … ≥ the support threshold, and conf(X → Y) = sup(X ∪ Y) / sup(X) = …/… = 100% ≥ the confidence threshold. So X → Y is an association rule. Confidence = 100%.
    >
    > (b) Only one transaction contains all items in the itemset, so Support = 1.
    >
    > (c) (Give the 5 × 5 binary table.) We can verify that it satisfies all given conditions, and there is exactly one solution.

!!! warning "易错点"
    - 规则 $X\Rightarrow Y$ 的支持度是 $\text{sup}(X\cup Y)$，**不是** $\text{sup}(X)$。
    - 置信度的分母是**前件** $X$ 的支持度，不是 $Y$ 的，也不是交易总数 5。
    - 课件的支持度是计数。题目若给百分比阈值（如 40%），先换算成 $40\%\times5=2$ 笔交易。

---

## Q2 · FP-growth：FP-tree、条件 FP-tree 与频繁项集 (25 分) { #q2 }

<span class="src src-final">历年 Final 2022 Q2</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q2（版本 2）](final-2019.md#q2-v2)（数据与官方解答完全相同）。

!!! info "用到的知识点"
    - [L03 · FP-tree 的核心思想](../lectures/L03-fp-tree.md#s4)
    - [L03 · FP-tree 方法的四个步骤](../lectures/L03-fp-tree.md#s5)：同频按字母序
    - [L03 · Step 1：数频率 → 删不频繁项 → 排序](../lectures/L03-fp-tree.md#s9)
    - [L03 · Step 2：逐条插入事务，建出 FP-tree](../lectures/L03-fp-tree.md#s14)
    - [L03 · 最终的 FP-tree 与头表 (header table)](../lectures/L03-fp-tree.md#s21)：node-link
    - [L03 · 条件 FP-tree on “g”](../lectures/L03-fp-tree.md#s23)：条件树记法
    - [L03 · 条件 FP-tree 汇总](../lectures/L03-fp-tree.md#s45)
    - [L03 · 由条件 FP-tree 生成频繁项集](../lectures/L03-fp-tree.md#s45)：输出 $\{x\}$、$\{y,x\}$
    - [L03 · FP-growth(Tree, α) 伪代码](../lectures/L03-fp-tree.md#s50)

!!! question "题目（根据参考解答还原）"
    数据取自参考解答（= Final 2019 Q2 版本 2），支持度阈值 = 2；英文措辞借用 2019 原题。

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

    **频繁项**（Freq ≥ 2）按频率降序（Sorted Freq items）：

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 6 | 5 | 5 | 3 | 3 |

    并列（p、q 都是 5；a、k 都是 3）按字母序，顺序是 **h, p, q, a, k**。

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

    **Step 3：建 FP-tree**（逐笔插入；头表 h, p, q, a, k）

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

    记法同 [L03 · 条件 FP-tree on “g”](../lectures/L03-fp-tree.md#s23)：前缀路径计数改成该结点的计数 → 求 Item / Freq 表 → 删频率 < 2 的项并按表中频率重排（“⇒” 右边）→ 去掉该项本身建树。

    **(i) Conditional FP-tree on “k”**，count(k) = 3

    | 前缀路径（三个 k 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1, k:1) | (k:1, q:1) |
    | (h:1, q:1, k:1) | (k:1, q:1) |
    | (q:1, k:1) | (k:1, q:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    ↓ 删去 h、p、a，剩 k 3、q 3（并列按字母序 k 在前）。去掉 k 后合成 q:3：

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

    ↓ 只剩 a 3、q 2（a 频率更高，排在前面）。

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

    ↓ 只剩 q 5、h 2。

    ```text
    root
    └── h:2        头表：h → h:2
    ```

    输出：**{q}:5**，**{h, q}:2**。

    **(iv) Conditional FP-tree on “p”**，count(p) = 5

    (p:5) ⇒ (p:5)，条件 FP-tree **为空**（只有 root）。输出：**{p}:5**。

    **(v) Conditional FP-tree on “h”**，count(h) = 6

    (h:6) ⇒ (h:6)，条件 FP-tree 为空（只有 root）。输出：**{h}:6**。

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
    - **并列排序**：必须按字母序排成 h, p, q, a, k。
    - **前缀路径的计数**要改成当前结点的计数，例如 a 的第一条路径是 (h:1, q:1, a:1)，不是 (h:6, q:2, a:1)。
    - **条件树不含该项本身**：k 的条件树是 root → q:3，不是 root → q:3 → k:3。
    - **空的条件树也要画**（只画 root），{p}、{h} 照样输出。

---

## Q3 · 神经网络与支持向量机 (25 分) { #q3 }

### (a) 为什么需要 RNN：普通神经网络的“独立”假设 { #q3a }

<span class="src src-final">历年 Final 2022 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q6](final-2020.md#q6d) 的 (d) 小题（2020 无官方答案，本题答案通用）。

!!! info "用到的知识点"
    - [L11 · 回顾：神经网络一条一条地训练记录](../lectures/L11-rnn.md#s3)
    - [L11 · NN 的隐含假设：记录相互独立](../lectures/L11-rnn.md#s8)：官方答案出处
    - [L11 · 记录之间有依赖：引出 RNN](../lectures/L11-rnn.md#s9)
    - [L11 · RNN = 带环的神经网络](../lectures/L11-rnn.md#s13)
    - [L10 · 学习规则](../lectures/L10-neural-network.md#s18)：只用当前记录

!!! question "题目（根据参考解答还原）"
    原题措辞未知，应与 Final 2020 Q6(d) 同问：

    What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

??? success "分步解析与答案"
    **官方答案**

    > The neural network has an assumption that records in the training set are "independent".
    >
    > In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    **要点**：NN 每次更新只看当前一条记录（[L11 · NN 的隐含假设：记录相互独立](../lectures/L11-rnn.md#s8)）；但股价、气温、句子等数据里当前记录依赖之前的记录（[L11 · 记录之间有依赖：引出 RNN](../lectures/L11-rnn.md#s9)）；RNN 用“环”把上一时刻的输出 / 状态传给当前时刻（[L11 · RNN = 带环的神经网络 (Neural Network with a Loop)](../lectures/L11-rnn.md#s13)）。

    **考场标准答法（English）**

    > The traditional neural network assumes that the records in the training set are "independent": training the model with one record is independent of training it with another record. However, in some cases (e.g., time-series or sequential data), a record is related to (dependent on) the previous records in the training set. The traditional neural network cannot capture this "dependent" scenario well, while the recurrent neural network can capture the dependency by feeding the information of the previous records (the previous output / internal state) into the current step.

!!! warning "易错点"
    - “依赖”是**不同记录（行）之间**的依赖，不是属性之间的相关性。
    - 得分关键词：**"independent" assumption**、**"dependent" records**。
    - 别答反：[L11 · RNN 的局限 (Limitation)](../lectures/L11-rnn.md#s18) 是 RNN 自己的缺点，不是本题答案。

### (b) 线性 SVM：标签、二次规划与最优解 { #q3b }

<span class="src src-final">历年 Final 2022 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q6](final-2020.md#q6) 的 (a)(b) 小题（坐标各大 3）；[Final 2019 Q8(b)](final-2019.md#q8b)；[2026 HW2 Q5(b)](../lectures/L09-svm.md#HW26-2-Q5b)。

!!! info "用到的知识点"
    - [L09 · 支持向量与间隔](../lectures/L09-svm.md#s10)
    - [L09 · 用标签 y 写出两类点满足的不等式](../lectures/L09-svm.md#s12)：标签 ±1
    - [L09 · 把两个不等式合并成一个约束](../lectures/L09-svm.md#s13)：$y(w_1x_1+w_2x_2+b)\ge1$
    - [L09 · 间隔公式的推导](../lectures/L09-svm.md#s14)：$\text{Margin}=\dfrac{2}{\sqrt{w_1^2+w_2^2}}$
    - [L09 · 优化问题：在约束下最大化间隔](../lectures/L09-svm.md#s15)
    - [L09 · 等价改写：最大化间隔 = 最小化它的倒数](../lectures/L09-svm.md#s16)
    - [L09 · 最小化 w1²+w2²：二次规划](../lectures/L09-svm.md#s17)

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

    **(ii)** 每个点一个约束 $y(w_1x_1+w_2x_2+b)\ge1$（[L09 · 把两个不等式合并成一个约束](../lectures/L09-svm.md#s13)）。负类点 e $(4,6)$：$-1\cdot(4w_1+6w_2+b)\ge1$，即 $-4w_1-6w_2-b\ge1$（$b$ 也变号）。minimize $w_1^2+w_2^2$ ⇔ 最大化间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$；目标二次、约束线性，即二次规划。

    **(iii) 推导（官方答案只给结果）**

    **Step 1：线性可分 → Yes。** 直线 $x_1+x_2=16$：正类点的 $x_1+x_2$ 为 20、22、30、28，负类点为 10、6、12、6。

    **Step 2：找最近的一对异类点**（候选支持向量）：

    | 点对 | 距离 |
    |---|---|
    | a $(10,10)$ – g $(6,6)$ | $\sqrt{4^2+4^2}=\sqrt{32}\approx5.657$ |
    | a – e $(4,6)$ | $\sqrt{6^2+4^2}=\sqrt{52}\approx7.211$ |
    | b $(16,6)$ – g | $\sqrt{10^2+0^2}=10$ |

    最近的是 **a 与 g**。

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

    - a：$10(0.25)+10(0.25)+b\ge1$，即 $5+b\ge1$，$b\ge-4$；
    - g：$-6(0.25)-6(0.25)-b\ge1$，即 $-3-b\ge1$，$b\le-4$。

    所以 $b=-4$。

    **Step 5：把 8 个约束全部代回检查**（计算 $y(0.25x_1+0.25x_2-4)$）：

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
    - 负类点的约束要**整体**乘 −1：$-4w_1-6w_2-b\ge1$，$b$ 前面也是负号。
    - 约束个数 = 记录个数（8 个），最后写上 “$w_1$, $w_2$ and $b$ are real numbers”。
    - “最近异类点对”只是猜测，求出后**必须把所有约束代回检查**。

---

## Q4 · GRU 前向传播 (t = 3) 与误差 (25 分) { #q4 }

<span class="src src-final">历年 Final 2022 Q4</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q5](final-2019.md#q5)（逐字相同）。类似题：[2026 课堂练习 Ex.7 Q1(b)](../lectures/L11-rnn.md#EX26-30Oct-2)（另一组参数）。

!!! info "用到的知识点"
    - [L11 · GRU 的 4 个组件](../lectures/L11-rnn.md#s80)
    - [L11 · 重置门 r_t](../lectures/L11-rnn.md#s85)：$r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)$
    - [L11 · 输入激活门 a_t](../lectures/L11-rnn.md#s86)：$a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$
    - [L11 · 更新门 u_t](../lectures/L11-rnn.md#s87)：$u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)$
    - [L11 · 最终输出 y_t](../lectures/L11-rnn.md#s88)：$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$
    - [L11 · GRU 例子 t = 1：r1、a1、u1、y1 与误差](../lectures/L11-rnn.md#s93)
    - [L11 · GRU 例子 t = 2](../lectures/L11-rnn.md#s99)
    - [L10 · Sigmoid 函数](../lectures/L10-neural-network.md#s15)、[L10 · tanh 函数](../lectures/L10-neural-network.md#s16)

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

    题目已给 $y_2=0.8$，t = 3 只需 $x_3$ 和 $y_2$（GRU 无内部状态，[L11 · GRU 没有内部状态变量](../lectures/L11-rnn.md#s77)）。$[x_3,y_2]=(0.4,0.6,0.8)$，$W\cdot[\ldots]$ 是点积。

    **Step 1：重置门 $r_3$**（[L11 · GRU 第 1 个门：重置门 r_t](../lectures/L11-rnn.md#s85)）

    $$
    \begin{aligned}
    r_3&=\sigma(W_r\cdot[x_3,y_2]+b_r)\\
    &=\sigma(0.1\times0.4+0.3\times0.6+0.4\times0.8+0.1)\\
    &=\sigma(0.04+0.18+0.32+0.1)=\sigma(0.64)\\
    &=\frac{1}{1+e^{-0.64}}=\frac{1}{1+0.527292}=0.654753\approx0.6548
    \end{aligned}
    $$

    **Step 2：输入激活门 $a_3$**（[L11 · GRU 第 2 个门：输入激活门 a_t](../lectures/L11-rnn.md#s86)）

    第三个分量是 $r_3\cdot y_2=0.654753\times0.8=0.523803\approx0.5238$，**不是** $y_2$。

    $$
    \begin{aligned}
    a_3&=\tanh(W_a\cdot[x_3,\ r_3\cdot y_2]+b_a)\\
    &=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)\\
    &=\tanh(0.08+0.18+0.05238+0.1)=\tanh(0.4124)\\
    &=0.390492\approx0.3905
    \end{aligned}
    $$

    **Step 3：更新门 $u_3$**（[L11 · GRU 第 3 个门：更新门 u_t](../lectures/L11-rnn.md#s87)，用的是**原始的** $y_2$）

    $$
    \begin{aligned}
    u_3&=\sigma(W_u\cdot[x_3,y_2]+b_u)\\
    &=\sigma(0.5\times0.4+0.4\times0.6+0.2\times0.8+0.3)\\
    &=\sigma(0.2+0.24+0.16+0.3)=\sigma(0.9)\\
    &=\frac{1}{1+e^{-0.9}}=\frac{1}{1+0.406570}\approx0.71095\approx0.7110
    \end{aligned}
    $$

    **Step 4：最终输出 $y_3$**（[L11 · GRU 第 4 个门：最终输出门 y_t（完整结构）](../lectures/L11-rnn.md#s88)）

    $$
    \begin{aligned}
    y_3&=(1-u_3)\cdot y_2+u_3\cdot a_3\\
    &=(1-0.7110)\times0.8+0.7110\times0.3905\\
    &=0.231240+0.277620=0.508860\approx0.5089
    \end{aligned}
    $$

    第三行用的是**未四舍五入**的 $u_3=0.710950$、$a_3=0.390492$；直接用 4 位小数会得 0.5088。中间步骤至少保留 6 位。

    **Step 5：(b) 误差**（estimated − exact，$y=0.5$）

    $$
    \text{error}=y_3-y=0.5089-0.5=0.0089
    $$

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
    - 只有 $a_t$ 里用 $r_t\cdot y_{t-1}$；$r_t$ 和 $u_t$ 用原始的 $y_{t-1}$。$x_t$ 的两个分量都不乘 $r_t$。
    - 输出公式是 $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$，别把 $u_t$ 和 $1-u_t$ 的位置写反。
    - 误差 = 估计值 − 真实值。
    - $r_3$、$u_3$ 用 σ（$e^{-z}$ 带负号），$a_3$ 用 tanh。
    - t = 1、2 的数据是干扰项，不要从 t = 1 重算。

---

## Q5 · 子空间聚类：稠密单元法、熵方法与链式法则 (25 分) { #q5 }

<span class="src src-final">历年 Final 2022 Q5</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q8](final-2020.md#q8)。(b) 同 2026 课堂练习 [证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5)，本题只解 (a)。

类似题：[Final 2019 Q9(b)](final-2019.md#q9b)；2026 课堂练习 [Ex.4 Q1](../lectures/L07-subspace-clustering.md#EX26-30Sept-1)、[Ex.4 Q5](../lectures/L07-subspace-clustering.md#EX26-7Oct-1)（同一组点）。

!!! info "用到的知识点"
    - [L07 · 稠密单元 (Dense Unit) 的定义](../lectures/L07-subspace-clustering.md#s11)：占比 ≥ T
    - [L07 · 簇 = 最大的连通稠密单元集合](../lectures/L07-subspace-clustering.md#s12)
    - [L07 · 稠密单元法的两大步骤](../lectures/L07-subspace-clustering.md#s13)
    - [L07 · 约定 0 log 0 = 0](../lectures/L07-subspace-clustering.md#s29)
    - [L07 · 熵的正式定义](../lectures/L07-subspace-clustering.md#s30)：以 2 为底
    - [L07 · 联合熵 (Joint Entropy)](../lectures/L07-subspace-clustering.md#s32)
    - [L07 · 把每一维切成区间，形成网格](../lectures/L07-subspace-clustering.md#s35)
    - [L07 · 用单元格密度定义子空间的熵](../lectures/L07-subspace-clustering.md#s37)：$H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)$
    - [L07 · Good clustering 的定义：H ≤ ω](../lectures/L07-subspace-clustering.md#s38)
    - [L07 · 条件熵的定义](../lectures/L07-subspace-clustering.md#s40)、[L07 · 条件熵的等价公式](../lectures/L07-subspace-clustering.md#s42)
    - [L07 · 链式法则 (Chain Rule)](../lectures/L07-subspace-clustering.md#s44)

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

    除以 10 即占比 (density)。

    ---

    **(a)(i) 稠密单元法**

    **官方答案**：

    > (1) Threshold = 10 × 40% = 4. Yes. It contains two dense units, (X2, Y2) and (X3, Y4). Both have frequency = 4.
    >
    > (2) No. It does not contain any dense units. This is because the frequency of each unit wrt XZ is less than 4.

    **解释**：稠密 ⇔ 点数 $\ge10\times40\%=4$（[L07 · 稠密单元 (Dense Unit) 的定义](../lectures/L07-subspace-clustering.md#s11)）。{X, Y} 两个单元恰好 $4\ge4$ → Yes；{X, Z} 最多 2 个点 → No。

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

    **解释**：$H=-\sum_{x\in A}d(x)\log d(x)$（[L07 · 用单元格密度定义子空间的熵](../lectures/L07-subspace-clustering.md#s37)），空单元格 $0\log0=0$，log 以 2 为底。三个常用的项：

    $$
    -0.4\log_2 0.4=0.4\times1.321928=0.528771,\quad
    -0.2\log_2 0.2=0.2\times2.321928=0.464386,\quad
    -0.1\log_2 0.1=0.1\times3.321928=0.332193
    $$

    - {X, Y}：两个 0.4、一个 0.2：

    $$
    H(X,Y)=2\times0.528771+0.464386=1.521928\approx1.52<2.0
    $$

    熵 $\le\omega=2.0$ 即 good clustering（[L07 · Good clustering 的定义：H ≤ ω](../lectures/L07-subspace-clustering.md#s38)），**Yes**。

    - {X, Z}：四个 0.1（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)）、三个 0.2（(X2, Z3)、(X3, Z3)、(X4, Z1)）：

    $$
    H(X,Z)=4\times0.332193+3\times0.464386=1.328771+1.393157=2.721928\approx2.72>2.0
    $$

    所以 **No**。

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
    (b) 见 [2026 课堂练习（2 Oct）· 证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5)。

!!! warning "易错点"
    - 40% × 10 = 4 个点，“at least” 含等号。
    - 熵用 **log 以 2 为底**。误用自然对数得 $H(X,Z)=1.8867<2.0$，结论反过来。
    - {X, Z} 用的是第 1 和第 3 个坐标。
    - good clustering 是**熵 ≤ 阈值**，熵越小越好。

---

## Q6 · 数据仓库视图选择：Gain 函数的三个性质 (25 分) { #q6 }

<span class="src src-final">历年 Final 2022 Q6</span> <span class="ans ans-official">有官方解答</span>

相关练习：[2026 课堂练习 Ex.8 Q1](../lectures/L12-data-warehouse.md#EX26-30Oct-3)（计算 Gain）、[2026 课堂练习 Ex.8 Q2](../lectures/L12-data-warehouse.md#EX26-4Nov-1)（贪心选视图）。

!!! info "用到的知识点"
    - [L12 · 视图格 (Lattice) 与各视图大小](../lectures/L12-data-warehouse.md#s9)
    - [L12 · 只物化顶层视图](../lectures/L12-data-warehouse.md#s11)、[L12 · 物化顶层视图 + ps](../lectures/L12-data-warehouse.md#s12)：查询代价
    - [L12 · Gain 的定义与选择性物化问题](../lectures/L12-data-warehouse.md#s13)
    - [L12 · 贪心算法：benefit 的定义](../lectures/L12-data-warehouse.md#s24)：$B(v,S)=\text{Gain}(S\cup\{v\},S)$
    - [L12 · 贪心算法伪代码](../lectures/L12-data-warehouse.md#s25)
    - [L12 · 反例第 2 轮](../lectures/L12-data-warehouse.md#s43)：benefit 递减
    - [L12 · 贪心 / 最优 ≥ 0.63](../lectures/L12-data-warehouse.md#s46)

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
    $\text{cost}(u,S)$ = $S$ 中 $u$ 的祖先（含 $u$）里**最小**的大小；$\text{Gain}(S',S)=\sum_{u}\big(\text{cost}(u,S)-\text{cost}(u,S')\big)$，对**所有视图**求和（[L12 · Gain 的定义与选择性物化问题](../lectures/L12-data-warehouse.md#s13)）。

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

    **解释**：两边都是“再物化 V 能省多少”，右边起点已有 A，部分视图已变便宜。**起点越好，再改进的空间越小**（[L12 · 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241](../lectures/L12-data-warehouse.md#s43)：选了 c 后 b 的 benefit 从 4100 降到 2100）。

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

    边：a–b、a–d、b–c、d–e、c–f、e–f。P = b 是 C = c 的父视图。

    **解释**：物化 P = b：b 与 top view a 一样大（100），没有视图变便宜，Gain = 0。物化 C = c：c 和后代 f 的代价从 100 降到 2，Gain > 0。答 “No” 必须给反例和两个 Gain 的值。

    注：按定义逐视图相加应为 $(100-2)\times2=196$（不计最底层为 98），官方写 92；都 > 0，结论不变。自己构造反例时按定义相加。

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

    **解释**：

    **① 左边的差就是 benefit**（$\text{cost}(u,\{\text{top}\})$ 项消掉）：

    $$
    \text{Gain}(\{x\}\cup S\cup\{\text{top}\},\{\text{top}\})-\text{Gain}(S\cup\{\text{top}\},\{\text{top}\})
    =\text{Gain}(\{x\}\cup S\cup\{\text{top}\},\ S\cup\{\text{top}\})
    $$

    即 $B(x,S\cup\{\text{top}\})$（[L12 · 贪心算法：benefit 的定义](../lectures/L12-data-warehouse.md#s24)），右边是 $B(x,T\cup\{\text{top}\})$。

    **② 左边 ≥ 右边**：$S\subseteq T$，每个视图在 T 下的代价不高于在 S 下，x 能再省的更少（同 (a)）。

    **③** 这就是 **次模性 (submodularity)**（边际收益递减），贪心 ≥ 0.63 最优的保证依赖它（[L12 · 贪心 / 最优 = 0.7611；下界 0.63](../lectures/L12-data-warehouse.md#s46)）。

    **考场标准答法（English）**

    > (a) Yes. Gain(V ∪ {top}, {top}) is the cost reduction of materializing the views in V when only the top view is materialized, while Gain(V ∪ {top, A}, {top, A}) is the cost reduction of materializing V when the top view and view A are already materialized. Since view A has already reduced the costs of some views that could be affected by V, the additional reduction from V can only be smaller or equal. Hence the inequality holds.
    >
    > (b) No. Counterexample: in a lattice with top view a (size 100), its child b (size 100) and b's child c (size 2), let P = b and C = c. Materializing b reduces no cost because b has the same size as the top view, so Gain({b} ∪ {a}, {a}) = 0, while materializing c reduces the costs of c and its descendants, so Gain({c} ∪ {a}, {a}) > 0. Thus Gain(P) < Gain(C).
    >
    > (c) Yes. The left side is the benefit of materializing x given S ∪ {top}, and the right side is the benefit of x given T ∪ {top}. Since S ⊆ T, every view has a cost under T ∪ {top} no larger than under S ∪ {top}, so x can reduce less (or equal) cost given T. This is the submodularity (diminishing marginal benefit) of the Gain function.

!!! warning "易错点"
    - 答 “No” 必须**举反例并给出数值**。
    - Gain 是**所有受影响视图**的代价下降之和。
    - (a)、(c) 方向别记反：已物化的越多，再加一个视图的收益**越小**。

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

!!! info "用到的知识点"
    - [L15 · PageRank 用随机方法 (Stochastic approach)](../lectures/L15-web-databases.md#s21)
    - [L15 · 随机矩阵 (Stochastic matrix)](../lectures/L15-web-databases.md#s22)：列 = 出发，行 = 到达
    - [L16 · 随机游走距离与 Hitting Time](../lectures/L16-graph-advanced.md#s11)：期望路径长度
    - [L16 · Commute Time](../lectures/L16-graph-advanced.md#s13)：$\text{CT}(a,e)=H(a,e)+H(e,a)$
    - [L16 · 节点嵌入距离 (Vertex Embedding Distance)](../lectures/L16-graph-advanced.md#s15)：欧氏距离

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

    **(a)** 若 $j$ 指向 $i$，$M_{ij}=\dfrac{1}{\text{out-degree}(j)}$，否则为 0（[L15 · 随机矩阵 (Stochastic matrix)](../lectures/L15-web-databases.md#s22)）。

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

    **(b) Hitting time from a to e**（随机路径的期望长度，每条出边概率 $1/\text{out-degree}$）

    | 随机路径 | 概率 | 长度 |
    |---|---|---|
    | a → b → c → e | $\frac12\times1\times1=\frac12$ | 3 |
    | a → d → e | $\frac12\times1=\frac12$ | 2 |

    $$
    H(a,e)=\frac12\times3+\frac12\times2=\frac{3+2}{2}=2.5
    $$

    **(c) Commute time**

    e → a 只有一条路径 e → g → f → a，长度 3：$H(e,a)=3$。

    $$
    \text{CT}(a,e)=H(a,e)+H(e,a)=2.5+3=5.5
    $$

    有向图两个方向的 hitting time 一般不等，不能直接乘 2。

    **(d) 节点嵌入距离**（欧氏距离）

    $$
    \text{dist}(a,e)=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=\sqrt{0.36+0.16}=\sqrt{0.52}=0.721110
    $$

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
    - 有向图只能沿箭头走：e 回 a 只能 e → g → f → a。
    - hitting time 是按路径概率**加权**的平均。
    - 嵌入距离要**开根号**。

### (e) 一层 GCN 后的新嵌入与距离 { #q7e }

<span class="src src-final">历年 Final 2022 Q7(e)</span> <span class="ans ans-official">有官方解答</span>

!!! info "用到的知识点"
    - [L17 · 两个操作：聚合 A(l) 与更新 U(l)](../lectures/L17-gnn.md#s26)
    - [L17 · 以节点 a 为例：消息 → 聚合 → 更新的通用框架](../lectures/L17-gnn.md#s27)
    - [L17 · GCN：按度数归一化的加权求和](../lectures/L17-gnn.md#s32)：$M^{(l)}=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$，$U^{(l)}=\sigma(\text{agg}_a^{(l)})$
    - [L17 · GCN 的权重固定、对自己没有权重](../lectures/L17-gnn.md#s34)
    - [L17 · 在 GCN 公式上标出两点差别](../lectures/L17-gnn.md#s37)：不含 a 自己
    - [L16 · 节点嵌入距离](../lectures/L16-graph-advanced.md#s15)
    - [L10 · Sigmoid 函数](../lectures/L10-neural-network.md#s15)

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

    **(ii)** Vertex embedding distance $=\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}=0.004764$

    ---

    **Step 1：** $N(\cdot)$ = 指向该结点的结点（入邻居），如 c → e、d → e 得 $N(e)=\{c,d\}$。

    **Step 2：节点 a**

    $N(a)=\{f\}$，系数 $\dfrac{1}{\sqrt{\lvert N(f)\rvert\times\lvert N(a)\rvert}}=\dfrac{1}{\sqrt{1\times1}}=1$。

    $$
    W^{(l)}x_f=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}
    =\begin{bmatrix}0.1\times0.4+0.5\times0.8\\0.4\times0.4+0.3\times0.8\end{bmatrix}
    =\begin{bmatrix}0.04+0.4\\0.16+0.24\end{bmatrix}=\begin{bmatrix}0.44\\0.4\end{bmatrix}
    $$

    sigmoid 逐分量计算：

    $$
    \sigma(0.44)=\frac{1}{1+e^{-0.44}}=\frac{1}{1+0.644036}=0.608259,\qquad
    \sigma(0.4)=\frac{1}{1+e^{-0.4}}=\frac{1}{1+0.670320}=0.598688
    $$

    $$
    x_a^{(l)}=\begin{bmatrix}0.608259\\0.598688\end{bmatrix}
    $$

    a 自己的旧嵌入 $(0.3,0.5)$ 不参与（[L17 · 在 GCN 公式上标出两点差别](../lectures/L17-gnn.md#s37)）。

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

    $$
    x_e^{(l)}=\begin{bmatrix}0.612924\\0.597721\end{bmatrix}
    $$

    **Step 4：(ii) 新的距离**

    $$
    \begin{aligned}
    \text{dist}(a,e)&=\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}\\
    &=\sqrt{(-0.004665)^2+(0.000967)^2}=\sqrt{0.00002176+0.00000094}\\
    &=\sqrt{0.00002270}\approx0.004764
    \end{aligned}
    $$

    **考场标准答法（English）**

    > In GCN, $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ and $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$, where N(v) is the set of nodes with an edge pointing to v. Here N(a) = {f}, N(e) = {c, d}, N(c) = {b}, N(d) = {a}, N(f) = {g}.
    >
    > Node a: $\text{agg}_a^{(l)}=\frac{1}{\sqrt{1\times1}}W^{(l)}x_f=(0.44,0.4)$, so $x_a^{(l)}=\sigma(0.44,0.4)=(0.608259,0.598688)$.
    >
    > Node e: $\text{agg}_e^{(l)}=\frac{1}{\sqrt{1\times2}}W^{(l)}x_c+\frac{1}{\sqrt{1\times2}}W^{(l)}x_d=(0.459619,0.395980)$, so $x_e^{(l)}=(0.612924,0.597721)$.
    >
    > (ii) Distance = $\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}$ = 0.004764.

!!! warning "易错点"
    - 有向图上 $N(v)$ 取**指向 v 的结点**：$N(a)=\{f\}$，不是 $\{b,d\}$。
    - 归一化系数：$\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}$。
    - GCN **不包括结点自己**，更新时不用 $x_a^{(l-1)}$。
    - $x_c$ 的第一个分量是 **−0.1**。

---

## Q8 · Skyline 与数据流上的 Hoeffding 树 (25 分) { #q8 }

### (a) Skyline { #q8a }

<span class="src src-final">历年 Final 2022 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2019 Q7(a)](final-2019.md#q7a)（散点图，越大越好）、[Final 2019 Q6](final-2019.md#q6)（子空间 skyline）、[Final 2020 Q10](final-2020.md#q10)（支配图）。

!!! info "用到的知识点"
    - [L19 · 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](../lectures/L19-advanced-topics.md#s5)：支配与 skyline

!!! question "题目（根据参考解答还原）"
    原题数据无法还原（官方答案只有一行）：给出一组字母标记的点，求 skyline。同类题见 [Final 2019 Q7(a)](final-2019.md#q7a)。

??? success "分步解析与答案"
    **官方答案**：Skyline = {b, d, k, q}

    **定义**：$p$ **支配** $q$ ⇔ $p$ 每一维都不比 $q$ 差，且至少一维严格更好。**Skyline** = 不被任何点支配的点。

    **手算（二维）**：按 x 从好到差排序（x 相同按 y），依次扫描，y **严格好于**目前最好值的点进入 skyline；否则被前面的点支配。越大越好时 skyline 是右上方的阶梯边界。

    **考场标准答法（English）**

    > A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point. (For each non-skyline point, name a point that dominates it.) Skyline = {b, d, k, q}.

!!! warning "易错点"
    - 先确认偏好方向（larger / smaller is better）。
    - 两个完全相同的点互不支配。
    - 简要说明被排除的点被谁支配。

### (b) Hoeffding 树：ε、分裂条件与信息增益 { #q8b }

<span class="src src-final">历年 Final 2022 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q7(b)](final-2019.md#q7b)（完全相同）。相关练习：[2026 课堂练习（11 Nov）· 用计数器表示 Info(T_black)](../lectures/L14-other-data-stream.md#EX26-11Nov-1)。

!!! info "用到的知识点"
    - [L08 · 熵的定义](../lectures/L08-classification.md#s10)：$\text{Info}(T)=-\sum_j p_j\log_2 p_j$
    - [L08 · 根节点：Info(T) 与属性 Race 的信息增益](../lectures/L08-classification.md#s12)：计算格式相同
    - [L14 · 每个叶节点的存储：计数器 n(属性, 取值, 类别)](../lectures/L14-other-data-stream.md#s9)：计数器加 1
    - [L14 · 只读一部分数据时，估计的增益可能选错属性](../lectures/L14-other-data-stream.md#s11)
    - [L14 · Hoeffding Tree Algorithm：分裂条件](../lectures/L14-other-data-stream.md#s14)：$\text{Gain}(A,T)-\text{Gain}(B,T)>\epsilon$
    - [L14 · ε 的公式与 R = log c](../lectures/L14-other-data-stream.md#s15)：$\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$
    - [L14 · 算法伪代码](../lectures/L14-other-data-stream.md#s16)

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

    **Step 0：先更新计数器**（r = (black, high, yes, yes)，三个计数器各加 1）

    | 计数器 | 更新前 | 更新后 |
    |---|---|---|
    | n(Race, black, yes) | 14 | **15** |
    | n(Income, high, yes) | 49 | **50** |
    | n(child, yes, yes) | 29 | **30** |

    - 总记录数 $N=14+55+40+10+1=120$（更新前是 119）；
    - yes 类共 $15+40=55$ 条，no 类共 $55+10=65$ 条；
    - Race = black 共 $15+55=70$ 条，Race = white 共 $40+10=50$ 条。

    **(i) 计算 ε**

    $$
    \epsilon=\sqrt{\frac{\ln(1/0.1)}{2\times120}}=\sqrt{\frac{\ln10}{240}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.0095941}=0.097950
    $$

    两类时 $R=\log_2 2=1$，即 [L14 · ε 的公式与 R = log c](../lectures/L14-other-data-stream.md#s15) 公式省略 $R^2$。

    **(ii)** 若 $\text{Gain}(A,T)-\text{Gain}(B,T)>\epsilon$，则以至少 $1-\delta$ 的概率 A 真的是最好属性，按 A 分裂（[L14 · Hoeffding Tree Algorithm：分裂条件](../lectures/L14-other-data-stream.md#s14)）。

    **(iii) 计算 Gain(Race)**（log 以 2 为底）

    | 比例 $p$ | $\log_2 p$ | $-p\log_2 p$ |
    |---|---|---|
    | $55/120=0.458333$ | $-1.125531$ | 0.515868 |
    | $65/120=0.541667$ | $-0.884523$ | 0.479117 |
    | $15/70=0.214286$ | $-2.222392$ | 0.476227 |
    | $55/70=0.785714$ | $-0.347923$ | 0.273368 |
    | $40/50=0.8$ | $-0.321928$ | 0.257542 |
    | $10/50=0.2$ | $-2.321928$ | 0.464386 |

    $$
    \begin{aligned}
    \text{Info}(T)&=0.515868+0.479117=0.994985\\
    \text{Info}(T_{black})&=0.476227+0.273368=0.749595\\
    \text{Info}(T_{white})&=0.257542+0.464386=0.721928\\
    \text{Info}(\text{Race},T)&=\tfrac{70}{120}\times0.749595+\tfrac{50}{120}\times0.721928=0.437264+0.300803=0.738067\\
    \text{Gain}(\text{Race},T)&=0.994985-0.738067=0.256918
    \end{aligned}
    $$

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
    - **先更新计数器**：N 是 120，不是 119；black-yes 是 15，不是 14。
    - ε 用**自然对数** ln，信息增益用 **log 以 2 为底**，两者不要混。
    - 比较的是**最大与第二大增益之差**与 ε，严格 “>”。
    - $c>2$ 类时必须用 $R=\log_2 c$ 代入 [L14 · ε 的公式与 R = log c](../lectures/L14-other-data-stream.md#s15) 的完整公式。

