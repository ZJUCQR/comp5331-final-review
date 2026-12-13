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

7 个对象的距离矩阵：

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| **1** | 0 | | | | | | |
| **2** | 10 | 0 | | | | | |
| **3** | 7 | 7 | 0 | | | | |
| **4** | 30 | 23 | 21 | 0 | | | |
| **5** | 29 | 25 | 22 | 7 | 0 | | |
| **6** | 38 | 34 | 31 | 10 | 11 | 0 | |
| **7** | 42 | 36 | 36 | 13 | 17 | 9 | 0 |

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

    官方答案 g 那一行写成 $-9w_1-7w_2-b\ge1$，按 g = (9, 9) 应为 $-9w_2$。

    **(c)** $y=\tanh(net)$，更新 $w\leftarrow w+\alpha(d-y)x$，$b\leftarrow b+\alpha(d-y)$，$\alpha=0.5$，初值都为 0.1：

    | 实例 | $(x_1,x_2)$ | d | net | y | $w_1$ | $w_2$ | b |
    |---|---|---|---|---|---|---|---|
    | 1 | (13, 13) | 1 | 2.7 | 0.9910 | 0.1585 | 0.1585 | 0.1045 |
    | 2 | (19, 9) | 1 | 4.5425 | 0.9998 | 0.1604 | 0.1594 | 0.1046 |
    | 3 | (21, 15) | 1 | 5.864 | 1 | 0.1604 | 0.1594 | 0.1046 |
    | 4 | (15, 19) | 1 | 5.5392 | 1 | 0.1604 | 0.1594 | 0.1046 |
    | 5 | (7, 9) | −1 | 2.662 | 0.9903 | −6.8057 | −8.7970 | −0.8906 |
    | 6 | (5, 7) | −1 | −96.4981 | −1 | −6.8057 | −8.7970 | −0.8906 |

    例：实例 5，$w_1=0.1604+0.5\times(-1-0.9903)\times7=-6.8057$。

    **(d)** The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

---

## Q4 · 随机矩阵、网页集合、Hoeffding tree (25 分) { #q4 }

<span class="src src-final">Final 2026 Q4</span> <span class="ans ans-official">有官方解答</span>

### (a)(b) 答案卷未附题目 { #q4ab }

**知识点**：[L14 Web 数据库](../lectures/L14-web-databases.md)

??? success "官方答案"
    **(a)** Yes.

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 0.5\\
    y & 0.5 & 0 & 0.5\\
    z & 0.5 & 0 & 0
    \end{array}
    $$

    对应图 x → y、x → z、y → x、z → x、z → y，列 = 出发网站，每列和为 1。

    **(b)** (i) w1, w2, w6, w7, w8　(ii) w1, w2, w3, w6, w7, w8, w9

### (c) Hoeffding tree { #q4c }

**知识点**：[L07 分类](../lectures/L07-classification.md)、[L13 其他数据流模型](../lectures/L13-other-data-stream.md)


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


??? success "官方答案"
    Since the memory is divided into four equal parts, each part occupies 4096 / 4 = 1024 bytes.

    Consider a single part. This part stores a summary X which contains two components. The second component X.p occupies 4 bytes. Thus, the first component X.E occupies 1024 − 4 = 1020 bytes. Since each entry occupies 12 bytes, X.E can store 1020 / 12 = 85 entries. The greatest error in any estimated frequency (in fraction) within this summary X is equal to 1/85 = 0.011765.

    Consider 4 parts together. The greatest error in any estimated frequency (in count) is equal to 1/85 × 4B = 4B/85. The greatest error (in fraction) is 4B/85 × 1/(4B) = 1/85 = **0.011765**.

    **分析**：Space-Saving 用 M 个条目时误差 $E\le\frac1M$。四份各管 B 条、误差各 $\le\frac{B}{85}$，加起来除以总数 4B，比例不变。

---

## Part B · 选择题 Q7–Q14 (40 分) { #part-b }

题目未收录，下面还原题型，选项未知，只列出需要算出的值。

### PQ 量化 { #mc-pq }

8 个 4 维点：a (8, 16, 16, 16)，b (4, 18, 14, 18)，c (18, 8, 16, 14)，d (16, 4, 18, 16)，e (6, 16, 6, 6)，f (18, 6, 4, 4)，g (20, 4, 2, 4)，h (4, 14, 6, 2)。分 2 段，每段 k = 2，第一个 cluster 是质心第一坐标较小的那个。

**题 1 · 下列说法正确的有哪几个**（三句话）

| 说法 | 值 | 判断方法 |
|---|---|---|
| 第一段第一个 cluster 的质心坐标 | (5.5, 16) | {a, b, e, h} 前两维取平均 |
| f 的 PQ code | (1, 0) | f = (18, 6, 4, 4)，第一段靠近 (18, 5.5)，第二段靠近 (4.5, 4) |
| 压缩比（自拟，每个坐标 4 bytes） | 64 | 128 bits ÷ 2 bits |

其余质心：第一段第二个 (18, 5.5)，第二段 (4.5, 4) 和 (16, 16)。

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
