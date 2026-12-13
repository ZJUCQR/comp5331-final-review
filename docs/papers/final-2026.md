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


??? success "官方答案"
    **(a)** 从 {b} 的条件 FP-tree 出发，头表自下而上 d → a → f → g：

    | 条件项集 | 支持度 | 条件 FP-tree |
    |---|---|---|
    | {b, d} | 6 | root → g:3，root → a:3 → f:3 |
    | {b, d, g} | 3 | 空 |
    | {b, d, f} | 3 | root → a:3 |
    | {b, d, a} | 3 | 空 |
    | {b, a} | 6 | root → f:6 → g:3 |
    | {b, f} | 8 | root → g:4 |
    | {b, g} | 9 | 空 |

    **(b)** Yes. It is possible. 原始 FP-tree（头表 f, g, d, a, b）：

    ```text
    root
    ├── f:28
    │   ├── b:1
    │   ├── g:9
    │   │   ├── a:3
    │   │   │   └── b:3
    │   │   └── b:1
    │   └── d:3
    │       └── a:3
    │           └── b:3
    ├── g:10
    │   ├── b:2
    │   └── d:3
    │       └── b:3
    ├── a:3
    └── d:8
        └── a:4
    ```

    **分析**：条件项集的支持度 = 树里该项所有结点的计数之和。前缀路径去掉条件频率 < 3 的项后重新建树，前缀为空则条件树为空。(b) 先把 {b} 条件树拆成含 b 的事务，再用各项总数补出不含 b 的事务。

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

??? success "官方答案"
    **Step 1**：$D(i,*)$ = $i$ 到其余 6 个点的平均距离（不含自身）。

    | $i$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|---|
    | $D(i,*)$ | **26.0** | 22.5 | 20.7 | 17.3 | 18.5 | 22.2 | 25.5 |

    最大的是 1，所以 A = {1}，B = {2, 3, 4, 5, 6, 7}。

    **Step 2**：$\Delta_i=D(i,B)-D(i,A)$，$D(i,B)$ 不含 $i$ 自身。

    | $i$ | 2 | 3 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|---|
    | $D(i,A)$ | 10 | 7 | 30 | 29 | 38 | 42 |
    | $D(i,B)$ | 25.0 | 23.4 | 14.8 | 16.4 | 19.0 | 22.2 |
    | $\Delta_i$ | 15.0 | **16.4** | −15.2 | −12.6 | −19.0 | −19.8 |

    最大且为正的是 3，移入 A：A = {1, 3}，B = {2, 4, 5, 6, 7}。

    **Step 3**：

    | $i$ | 2 | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|---|
    | $D(i,A)$ | 8.5 | 25.5 | 25.5 | 34.5 | 39.0 |
    | $D(i,B)$ | 29.5 | 13.2 | 15.0 | 16.0 | 18.8 |
    | $\Delta_i$ | **21.0** | −12.3 | −10.5 | −18.5 | −20.2 |

    移入 2：A = {1, 3, 2}，B = {4, 5, 6, 7}。

    **Step 4**：

    | $i$ | 4 | 5 | 6 | 7 |
    |---|---|---|---|---|
    | $D(i,A)$ | 24.7 | 25.3 | 34.3 | 38.0 |
    | $D(i,B)$ | 10.0 | 11.7 | 10.0 | 13.0 |
    | $\Delta_i$ | −14.7 | −13.6 | −24.3 | −25.0 |

    全部为负，停止。**A = {1, 3, 2}，B = {4, 5, 6, 7}**。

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


??? success "官方答案"
    **(a)** Yes → 1，No → −1：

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

    **(b)** 每个点一条约束 $y_i(w_1x_1+w_2x_2+b)\ge1$：

    $$
    \begin{aligned}
    \text{minimize}\quad & w_1^2+w_2^2\\
    \text{subject to}\quad & 13w_1+13w_2+b\ge1,\quad 19w_1+9w_2+b\ge1\\
    & 21w_1+15w_2+b\ge1,\quad 15w_1+19w_2+b\ge1\\
    & -7w_1-9w_2-b\ge1,\quad -5w_1-7w_2-b\ge1\\
    & -9w_1-9w_2-b\ge1,\quad -7w_1-5w_2-b\ge1
    \end{aligned}
    $$

    $w_1$, $w_2$ and $b$ are real numbers.

    **(c)** $y=\tanh(net)$，更新 $w\leftarrow w+\alpha(d-y)x$，$b\leftarrow b+\alpha(d-y)$，$\alpha=0.5$，初值都为 0.1：

    | 实例 | $(x_1,x_2)$ | d | net | y | $w_1$ | $w_2$ | b |
    |---|---|---|---|---|---|---|---|
    | 1 | (13, 13) | 1 | 2.7 | 0.9910 | 0.1585 | 0.1585 | 0.1045 |
    | 2 | (19, 9) | 1 | 4.5425 | 0.9998 | 0.1604 | 0.1594 | 0.1046 |
    | 3 | (21, 15) | 1 | 5.864 | 1 | 0.1604 | 0.1594 | 0.1046 |
    | 4 | (15, 19) | 1 | 5.5392 | 1 | 0.1604 | 0.1594 | 0.1046 |
    | 5 | (7, 9) | −1 | 2.662 | 0.9903 | −6.8057 | −8.7970 | −0.8906 |
    | 6 | (5, 7) | −1 | −96.4981 | −1 | −6.8057 | −8.7970 | −0.8906 |

    **(d)** The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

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

??? success "官方答案"
    **(a)** Yes. x、y、z 各有出链。列 = 出发网站，j 有 k 条出链就在它指向的每一行填 $\frac1k$：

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


??? success "官方答案"
    **(i)** 新记录进来后 N = 120：

    $$
    \varepsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}=\sqrt{\frac{\ln(1/0.1)}{2\times120}}=0.097950
    $$

    **(ii)** Let A be the attribute with the greatest Gain(A) and B the attribute with the second greatest Gain(B), both calculated based on the updated variables. The condition is "Gain(A) − Gain(B) > ε".

    **(iii)** 新记录 (black, high, yes, yes) 让 n(Race, black, yes) 从 14 变成 15。yes 共 55，no 共 65：

    $$
    \begin{aligned}
    \text{Info}(T)&=-\tfrac{55}{120}\log_2\tfrac{55}{120}-\tfrac{65}{120}\log_2\tfrac{65}{120}=0.994985\\
    \text{Info}(T_{black})&=-\tfrac{15}{70}\log_2\tfrac{15}{70}-\tfrac{55}{70}\log_2\tfrac{55}{70}=0.749595\\
    \text{Info}(T_{white})&=-\tfrac{40}{50}\log_2\tfrac{40}{50}-\tfrac{10}{50}\log_2\tfrac{10}{50}=0.721928\\
    \text{Info}(Race,T)&=\tfrac{70}{120}\times0.749595+\tfrac{50}{120}\times0.721928=0.738067\\
    \text{Gain}(Race,T)&=0.994985-0.738067=0.256918
    \end{aligned}
    $$

    **(iv)** Race 最大 (0.256918)，Income 第二 (0.177507)：

    $$
    0.256918-0.177507=0.079411<0.097950=\varepsilon
    $$

    Thus, we do not perform any node splitting operation.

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


??? success "官方答案"
    **(a)** 随机矩阵（列 = 出发结点）：

    $$
    M=\begin{array}{c|ccccccc}
     & a & b & c & d & e & f & g\\ \hline
    a & 0 & 0 & 0 & 0 & 0 & 1 & 0\\
    b & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    c & 0 & 1 & 0 & 0 & 0 & 0 & 0\\
    d & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    e & 0 & 0 & 1 & 1 & 0 & 0 & 0\\
    f & 0 & 0 & 0 & 0 & 0 & 0 & 1\\
    g & 0 & 0 & 0 & 0 & 1 & 0 & 0
    \end{array}
    $$

    **(b)** a 以 0.5 走 a → b → c → e（3 步），以 0.5 走 a → d → e（2 步）：Hitting time = (3 + 2) / 2 = **2.5**

    **(c)** e → g → f → a 一定 3 步：Commute time = 2.5 + 3 = **5.5**

    **(d)** $\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=$ **0.721110**

    **(e)(i)** N(a) = {f}，N(b) = {a}，N(c) = {b}，N(d) = {a}，N(e) = {c, d}，N(f) = {g}。

    $$
    x_a^{(l)}=\sigma\Big(\sum_{j\in N(a)}\frac{1}{\sqrt{|N(j)|\times|N(a)|}}W^{(l)}x_j^{(l-1)}\Big)
    $$

    - Node a：$\text{agg}_a=\frac{1}{\sqrt{1\times1}}\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}=\begin{bmatrix}0.44\\0.4\end{bmatrix}$，$x_a=\sigma(\cdot)=\begin{bmatrix}0.608259\\0.598688\end{bmatrix}$
    - Node e：$\text{agg}_e=\frac{1}{\sqrt{1\times2}}\begin{bmatrix}0.34\\0.17\end{bmatrix}+\frac{1}{\sqrt{1\times2}}\begin{bmatrix}0.31\\0.39\end{bmatrix}=\begin{bmatrix}0.459619\\0.395980\end{bmatrix}$，$x_e=\sigma(\cdot)=\begin{bmatrix}0.612924\\0.597721\end{bmatrix}$

    **(e)(ii)** $\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}=$ **0.004764**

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


??? success "官方答案"
    Since the memory is divided into four equal parts, each part occupies 4096 / 4 = 1024 bytes.

    Consider a single part. This part stores a summary X which contains two components. The second component X.p occupies 4 bytes. Thus, the first component X.E occupies 1024 − 4 = 1020 bytes. Since each entry occupies 12 bytes, X.E can store 1020 / 12 = 85 entries. The greatest error in any estimated frequency (in fraction) within this summary X is equal to 1/85 = 0.011765.

    Consider 4 parts together. The greatest error in any estimated frequency (in count) is equal to 1/85 × 4B = 4B/85. The greatest error (in fraction) is 4B/85 × 1/(4B) = 1/85 = **0.011765**.

    **分析**：Space-Saving 用 M 个条目时误差 $E\le\frac1M$。四份各管 B 条、误差各 $\le\frac{B}{85}$，加起来除以总数 4B，比例不变。

---

## Part B · 选择题 Q7–Q14 (40 分) { #part-b }

### PQ 量化 { #mc-pq }

8 个 4 维点：a (8, 16, 16, 16)，b (4, 18, 14, 18)，c (18, 8, 16, 14)，d (16, 4, 18, 16)，e (6, 16, 6, 6)，f (18, 6, 4, 4)，g (20, 4, 2, 4)，h (4, 14, 6, 2)。分 2 段，每段 k = 2，第一个 cluster 是质心第一坐标较小的那个。

**题 1 · 下列说法正确的有哪几个**（三句话）

| 说法 | 值 | 判断方法 |
|---|---|---|
| 第一段第一个 cluster 的质心坐标 | (5.5, 16) | {a, b, e, h} 前两维取平均 |
| f 的 PQ code | (1, 0) | f = (18, 6, 4, 4)，第一段靠近 (18, 5.5)，第二段靠近 (4.5, 4) |
| 压缩比（每个坐标 4 bytes） | 64 | 128 bits ÷ 2 bits |

**题 2 · 来一个 query q = (14, 6, 10, 4)，问误差**

| 量 | 值 |
|---|---|
| 原始距离 $d(q,e)=\sqrt{184}$ | 13.56 |
| 估计距离（e 换成质心 (5.5, 16, 4.5, 4)）$\sqrt{202.5}$ | 14.23 |
| 相对误差 $\frac{\lvert14.23-13.56\rvert}{13.56}$ | 4.91% |

### GRU { #mc-gru }

$x_3=(0.4,0.6)$，真实 $y=0.5$，$W_r=(0.1,0.3,0.4)$，$b_r=0.1$，$W_a=(0.2,0.3,0.1)$，$b_a=0.1$，$W_u=(0.5,0.4,0.2)$，$b_u=0.3$，给定 $y_2=0.8$，$[x_3,y_2]=(0.4,0.6,0.8)$，选项是范围：

| 问 | 值 |
|---|---|
| 门：重置门 $r_3=\sigma(0.64)$ | 0.6548 |
| 门：更新门 $u_3=\sigma(0.9)$ | 0.7110 |
| 输入激活 $a_3=\tanh(0.4124)$（第三维用 $r_3y_2$） | 0.3905 |
| 输出 $y_3=(1-u_3)y_2+u_3a_3$ | 0.5089 |
| 误差 $y_3-y=0.5089-0.5$ | 0.0089 |

### 官方答案 { #mc-answer }

| Q7 | Q8 | Q9 | Q10 | Q11 | Q12 | Q13 | Q14 |
|---|---|---|---|---|---|---|---|
| E | D | B | D | C | D | B | B |
