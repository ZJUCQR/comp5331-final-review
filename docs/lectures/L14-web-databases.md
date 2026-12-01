# L14 · Web 数据库 (Web Databases)

!!! abstract "历年 Final 考到本章"
    [2020 Q9(a)](../papers/final-2020.md#q9a) · [2020 Q9(b)](../papers/final-2020.md#q9b) · [2020 Q9(c)](../papers/final-2020.md#q9c) · [2020 Q9(d)](../papers/final-2020.md#q9d) · [2022 Q7(a)-(d)](../papers/final-2022.md#q7a)

## HITS 算法：Hub 与 Authority { #sec-1-hits-hub-authority }

### HITS 给 hubs 和 authorities 排序 { #s5 }

![L14 Slide 5](../assets/slides/L14/s005.jpg){ .slide loading=lazy }

### 每个网页有两个权重 { #s6 }

![L14 Slide 6](../assets/slides/L14/s006.jpg){ .slide loading=lazy }

自环（Netscape）同时算出边和入边。

### Hub 与 authority 互相定义 { #s7 }

![L14 Slide 7](../assets/slides/L14/s007.jpg){ .slide loading=lazy }

!!! tip "考点"
    - *A good authority is a page that is pointed to by many good hubs: $a(v)=\sum_{u\to v}h(u)$.*
    - *A good hub is a page that points to many good authorities: $h(v)=\sum_{v\to u}a(u)$.*

---

## HITS Step 1：采样 (Sampling Step) { #sec-1-hits-sampling-step }

### HITS 的两大步骤 { #s8 }

![L14 Slide 8](../assets/slides/L14/s008.jpg){ .slide loading=lazy }

### 采样：root set → link pages → base set { #s9 }

![L14 Slide 9](../assets/slides/L14/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Root set: all pages containing the query terms. Link pages: pages that have a hyperlink to some page in the root set, or pages that some page in the root set links to. Base set = root set ∪ link pages.*

!!! warning "易错点"
    - 只扩展**一跳**，两个方向都算。
    - root set 只需含**任一**查询词。

---

## HITS Step 2：迭代 (Iteration Step) { #sec-1-hits-iteration-step }

### 迭代步骤的目标 { #s11 }

![L14 Slide 11](../assets/slides/L14/s011.jpg){ .slide loading=lazy }

### 邻接矩阵 M 与 h = Ma { #s12 }

![L14 Slide 12](../assets/slides/L14/s012.jpg){ .slide loading=lazy }

### a = M^T h { #s13 }

![L14 Slide 13](../assets/slides/L14/s013.jpg){ .slide loading=lazy }

### 消元：h = MM^T h，a = M^T M a { #s14 }

![L14 Slide 14](../assets/slides/L14/s014.jpg){ .slide loading=lazy }

### 计算 M^T、MM^T、M^T M { #s15 }

![L14 Slide 15](../assets/slides/L14/s015.jpg){ .slide loading=lazy }

### Hub 的迭代表 { #s16 }

![L14 Slide 16](../assets/slides/L14/s016.jpg){ .slide loading=lazy }

!!! tip "考点"
    *The hub vector is obtained by repeatedly computing $h=MM^Th$ and normalizing so that the sum of all elements equals the number of pages, until convergence.*

!!! warning "易错点"
    归一化是“**和 = 网页个数**”，不是和 = 1 或长度 = 1。

### Authority 的迭代表 { #s17 }

![L14 Slide 17](../assets/slides/L14/s017.jpg){ .slide loading=lazy }

---

### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q1 · 3 个网站上的 HITS 算法 { #EX26-18Nov-1 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Hub 与 authority 互相定义](#s7)、[邻接矩阵 M 与 h = Ma](#s12)、[a = M^T h](#s13)、[消元：h = MM^T h，a = M^T M a](#s14)、[计算 M^T、MM^T、M^T M](#s15)、[Hub 的迭代表](#s16)、[Authority 的迭代表](#s17)

!!! question "题目（原文）"
    **Q1 HITS Algorithm**

    The following shows three sites, namely x, y and z, with their linkage.

    [Directed graph: x → y, x → z, y → x, z → x, z → y]

    (a) What is the adjacency matrix?<br>
    (b) Consider HITS algorithm.<br>
    &nbsp;&nbsp;i. What are the values of authorities of these three sites?<br>
    &nbsp;&nbsp;ii. What are the values of hubs of these three sites?

??? success "分步解析与答案"
    **(a)**

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 1\\
    y & 1 & 0 & 0\\
    z & 1 & 1 & 0
    \end{array}
    $$

    **(b)**

    $$
    MM^T=\begin{bmatrix}2&0&1\\0&1&1\\1&1&2\end{bmatrix},\qquad
    M^TM=\begin{bmatrix}2&1&0\\1&2&1\\0&1&1\end{bmatrix}
    $$

    官方解答，(i) Authorities，$\mathbf{a}\leftarrow M^TM\mathbf{a}$：

    | 未归一化 | 1 | 2 | 3 | 4 | 5 | … | 8 |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 3 | 3.333 | 3.414 | 3.447 | … | 3.476 |
    | y | 1 | 4 | 4.333 | 4.345 | 4.340 | … | 4.335 |
    | z | 1 | 2 | 2 | 1.966 | 1.947 | … | 1.930 |

    | 归一化（和 = 3） | 1 | 2 | 3 | 4 | 5 | … | final |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 1 | 1.034 | 1.053 | 1.062 | … | **1.070** |
    | y | 1 | 1.333 | 1.345 | 1.340 | 1.338 | … | **1.335** |
    | z | 1 | 0.667 | 0.621 | 0.606 | 0.6 | … | **0.594** |

    (ii) Hubs，$\mathbf{h}\leftarrow MM^T\mathbf{h}$：

    | 未归一化 | 1 | 2 | 3 | 4 | 5 | … | last |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 3 | 3.333 | 3.414 | 3.447 | … | 3.476 |
    | y | 1 | 2 | 2 | 1.966 | 1.947 | … | 1.930 |
    | z | 1 | 4 | 4.333 | 4.345 | 4.340 | … | 4.335 |

    | 归一化（和 = 3） | 1 | 2 | 3 | 4 | 5 | … | final |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 1 | 1.034 | 1.053 | 1.062 | … | **1.070** |
    | y | 1 | 0.667 | 0.621 | 0.606 | 0.6 | … | **0.594** |
    | z | 1 | 1.333 | 1.345 | 1.340 | 1.338 | … | **1.335** |

## HITS 的排序方式 { #sec-1-hits-ranking }

### How to Rank { #s18 }

![L14 Slide 18](../assets/slides/L14/s018.jpg){ .slide loading=lazy }

!!! tip "考点"
    按 hub + authority 排名（2026 HW3 Q4(b)）：用**收敛后的归一化**值相加，并列按题目规则。

---

### ✍️ 练习 · 2026 HW3 Q4 · 4 个网站的 HITS 权重（6 位小数）与按 hub + authority 排名 { #HW26-3-Q4 }

<span class="src src-hw26">2026 HW3 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[Hub 与 authority 互相定义](#s7)、[邻接矩阵 M 与 h = Ma](#s12)、[a = M^T h](#s13)、[消元：h = MM^T h，a = M^T M a](#s14)、[计算 M^T、MM^T、M^T M](#s15)、[Hub 的迭代表](#s16)、[Authority 的迭代表](#s17)、[How to Rank](#s18)

!!! question "题目（原文）"
    **Q4 [20 Marks]**

    Assume that there are four web sites A, B, C and D. Suppose that (1) A points to B, (2) C and D point to each other and (3) A points to C.

    Consider the HITS algorithm. In this question, please express all fractional numbers up to 6 decimal places.

    (a) What are the normalized authority weight and the normalized hub weight for each site?
    (Note: You can write a program to find the answer for this question. But, you do not need to hand in the program.)

    (b) Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores of the sites. (If there are any ties, please rank the sites according to the alphabetical order.)

??? success "分步解析与答案"
    **(a)** 邻接矩阵（行 = from，列 = to）：

    $$
    M=\begin{array}{c|cccc}
     & A & B & C & D\\ \hline
    A & 0 & 1 & 1 & 0\\
    B & 0 & 0 & 0 & 0\\
    C & 0 & 0 & 0 & 1\\
    D & 0 & 0 & 1 & 0
    \end{array}
    $$

    $$
    M^TM=\begin{bmatrix}0&0&0&0\\0&1&1&0\\0&1&2&0\\0&0&0&1\end{bmatrix},\qquad
    MM^T=\begin{bmatrix}2&0&0&1\\0&0&0&0\\0&0&1&0\\1&0&0&1\end{bmatrix}
    $$

    官方解答：Since $\mathbf{h}=M\mathbf{a}$，$\mathbf{h}=MM^T\mathbf{h}$，$\mathbf{a}=M^T\mathbf{h}$，$\mathbf{a}=M^TM\mathbf{a}$。收敛结果：

    $$
    \mathbf{h}=\begin{bmatrix}2.472136\\0\\0\\1.527864\end{bmatrix},\qquad
    \mathbf{a}=\begin{bmatrix}0\\1.527864\\2.472136\\0\end{bmatrix}
    $$

    > (b) The scores of A, B, C, D are 2.472136, 1.527864, 2.472136 and 1.527864. Breaking ties alphabetically, the ranking is A, C, B, D.

!!! warning "易错点"
    要迭代到收敛：D 的 authority、C 的 hub 最终为 0，写满 6 位小数（0.000000）。

## PageRank 算法 { #sec-1-pagerank-algorithm }

### HITS 的缺点与 PageRank 的优点 { #s20 }

![L14 Slide 20](../assets/slides/L14/s020.jpg){ .slide loading=lazy }

!!! tip "考点"
    “What is the disadvantage of HITS compared with PageRank?”：*HITS has two concepts (hubs and authorities), so we do not know which one is more important for ranking, while PageRank involves only one concept.*

### PageRank 用随机方法 (Stochastic approach) { #s21 }

![L14 Slide 21](../assets/slides/L14/s021.jpg){ .slide loading=lazy }

### 随机矩阵 (Stochastic matrix) { #s22 }

![L14 Slide 22](../assets/slides/L14/s022.jpg){ .slide loading=lazy }

PageRank 例子的图**没有 N → MS**（与 HITS 不同）。

!!! warning "易错点：两个 “M” 不是同一种矩阵"
    HITS adjacency matrix：0/1，**行** = from。PageRank stochastic matrix：$1/\text{out-degree}$，**列** = from，列和 = 1。2020 Final Q9(a)(b) 同时问两者。

### r = Mr 的迭代 { #s23 }

![L14 Slide 23](../assets/slides/L14/s023.jpg){ .slide loading=lazy }

列和为 1，故总和恒为 3，**不需要**每轮归一化。

!!! warning "课件勘误"
    课件标为 Iteration 5 的列 (1.156, 0.531, 1.313) 其实是**第 6 次**，真正的第 5 列是 **(1.25, 0.6875, 1.0625)**。

!!! warning "易错点"
    只解 $r=Mr$ 有无穷多解，必须加“总和 = 网页数”。

---

### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q2 · 同一个 3 网站图上的 PageRank { #EX26-18Nov-2 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[PageRank 用随机方法 (Stochastic approach)](#s21)、[随机矩阵 (Stochastic matrix)](#s22)、[r = Mr 的迭代](#s23)

!!! question "题目（原文）"
    **Q2 PageRank Algorithm**

    The following shows three sites, namely x, y and z, with their linkage.

    [Same directed graph as Q1: x → y, x → z, y → x, z → x, z → y]

    (a) What is the stochastic matrix?<br>
    (b) Consider PageRank Algorithm. What are the values of page ranks of these three sites?

??? success "分步解析与答案"
    **(a)**

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 0.5\\
    y & 0.5 & 0 & 0.5\\
    z & 0.5 & 0 & 0
    \end{array}
    $$

    **(b)** $x'=y+0.5z$，$y'=0.5x+0.5z$，$z'=0.5x$。官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | … | final |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 1.5 | 1.25 | 1.375 | 1.313 | … | **1.334** |
    | y | 1 | 1 | 1 | 1 | 1 | … | **1** |
    | z | 1 | 0.5 | 0.75 | 0.625 | 0.688 | … | **0.666** |

!!! warning "易错点"
    本题是不带阻尼的 $\mathbf{r}=M\mathbf{r}$，不要自己加 $0.8M\mathbf{r}+\mathbf{c}$。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 证明 PageRank 迭代保持向量各分量之和不变 { #EX26-11Nov-2 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[随机矩阵 (Stochastic matrix)](#s22)、[r = Mr 的迭代](#s23)，也解释了 [迭代结果：Microsoft 吸走全部重要性](#s26)、[新公式的迭代结果](#s29) 各列之和恒为 3

!!! question "题目（原文）"
    $\mathbf{r}_n = M\,\mathbf{r}_0$

    – Show that the sum of the values in $\mathbf{r}_n$ is equal to the sum of the value in $\mathbf{r}_0$ (Consider that there are 3 entries in $\mathbf{r}_n$ or $\mathbf{r}_0$)

    （$M$ 是 PageRank 的随机矩阵，[随机矩阵 (Stochastic matrix)](#s22)。）

??? success "分步解析与答案"
    $$
    \begin{bmatrix} r_{n,1}\\ r_{n,2}\\ r_{n,3}\end{bmatrix}
    =
    \begin{bmatrix} m_{11} & m_{12} & m_{13}\\ m_{21} & m_{22} & m_{23}\\ m_{31} & m_{32} & m_{33}\end{bmatrix}
    \begin{bmatrix} r_{0,1}\\ r_{0,2}\\ r_{0,3}\end{bmatrix}
    =
    \begin{bmatrix}
    m_{11}r_{0,1}+m_{12}r_{0,2}+m_{13}r_{0,3}\\
    m_{21}r_{0,1}+m_{22}r_{0,2}+m_{23}r_{0,3}\\
    m_{31}r_{0,1}+m_{32}r_{0,2}+m_{33}r_{0,3}
    \end{bmatrix}
    $$

    $$
    \begin{aligned}
    \text{Sum of the values in } \mathbf{r}_n
    &= m_{11}r_{0,1} + m_{12}r_{0,2} + m_{13}r_{0,3} \\
    &\quad + m_{21}r_{0,1} + m_{22}r_{0,2} + m_{23}r_{0,3} \\
    &\quad + m_{31}r_{0,1} + m_{32}r_{0,2} + m_{33}r_{0,3} \\
    &= (m_{11}+m_{21}+m_{31})\cdot r_{0,1} + (m_{12}+m_{22}+m_{32})\cdot r_{0,2} + (m_{13}+m_{23}+m_{33})\cdot r_{0,3} \\
    &= 1\cdot r_{0,1} + 1\cdot r_{0,2} + 1\cdot r_{0,3} \\
    &= r_{0,1} + r_{0,2} + r_{0,3} \\
    &= \text{sum of the values in } \mathbf{r}_0
    \end{aligned}
    $$

!!! warning "易错点"
    用**列和 = 1**（不是行和），写出 *Since M is a stochastic matrix, the sum of each column of M is equal to 1.*

## Spider Trap（蜘蛛陷阱） { #sec-1-spider-trap }

### Microsoft 改成只链接自己 { #s24 }
<span id="s25"></span>

![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

??? abstract "查看第 24–25 页原图（逐步展示）"
    ![L14 Slide 24](../assets/slides/L14/s024.jpg){ .slide loading=lazy }
    ![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

### 迭代结果：Microsoft 吸走全部重要性 { #s26 }

![L14 Slide 26](../assets/slides/L14/s026.jpg){ .slide loading=lazy }

### Spider trap 的定义 { #s27 }

![L14 Slide 27](../assets/slides/L14/s027.jpg){ .slide loading=lazy }

!!! tip "考点"
    “Site x would like to become a spider trap. List the operations x has to do.”（2020 Final Q9(c)）：x **删除所有指向其他网页的链接**，加上指向自己的链接（自环）。

---

## 解决 Spider Trap：r = 0.8Mr + c { #sec-1-pagerank-taxation }

### 带“税”的 PageRank 公式 { #s28 }

![L14 Slide 28](../assets/slides/L14/s028.jpg){ .slide loading=lazy }

**总和仍为 3**（2020 Final Q9(d)）：$\sum_i r_{n,i}=0.8\sum_j\big(\sum_i m_{ij}\big)r_{0,j}+3\times0.2=0.8\times3+0.6=3$。

!!! warning "易错点"
    0.8 只乘 $Mr$，不是 $0.8(Mr+c)$。

### 新公式的迭代结果 { #s29 }

![L14 Slide 29](../assets/slides/L14/s029.jpg){ .slide loading=lazy }

与 $r=Mr$ 不同，**有唯一解**，无需总和约束。

---

### ✍️ 练习 · 历年作业 HW3 Q8 · PageRank 与 spider trap，HITS 的 root set 与 base set { #PHW3-Q8 }

<span class="src src-hwpast">历年作业 HW3 Q8</span> <span class="ans ans-official">有官方解答</span> 知识点：[采样：root set → link pages → base set](#s9)、[随机矩阵 (Stochastic matrix)](#s22)、[r = Mr 的迭代](#s23)、[迭代结果：Microsoft 吸走全部重要性](#s26)、[Spider trap 的定义](#s27)、[带“税”的 PageRank 公式](#s28)、[新公式的迭代结果](#s29)

!!! question "题目（原文）"
    (a) Assume that there are four web sites P, Q, R and S. Suppose that R points to S. Besides, Q and S point to each other, and P and R point to each other.

    (i) What is the stochastic matrix created by the page rank method for the four sites?<br>
    (ii) Is there any spider trap in this example? If yes, please give the set of web sites which form a spider trap. Otherwise, please explain why there is no spider trap in this example.<br>
    (iii) What equation will be solved to decide on the ranking, taking into the consideration of the possibility of the spider trap problem? There could be a lot of possible equations. For the sake for consistency, please use the equation taught in the lecture.<br>
    (iv) What will be the resulting ranking according to the equation in Part (a)(iii)?

    (b) We are given the following 12 webpages, namely w1, w2, …, w12.

    [Figure: 12 page icons in a 4×3 grid. Each icon shows the page's text; arrows are hyperlinks.]

    | Page | Text on page |
    |---|---|
    | w1 | Justin Bieber |
    | w2 | BTS |
    | w3 | Raymond Lee |
    | w4 | Lady Gaga |
    | w5 | Chi Wing |
    | w6 | Jason Wong |
    | w7 | Raymond Wong |
    | w8 | Libin Wong |
    | w9 | Adele |
    | w10 | Yinzhao Yan |
    | w11 | Qixu Chen |
    | w12 | Tianwen Wong |

    Hyperlinks in the figure: w3 → w2; w4 → w5; w6 → w9; w8 → w9; w7 → w10; w10 → w7 (w7 and w10 point to each other); w1, w11, w12 have no links in or out.

    The query terms typed by the user are "Raymond" and "Wong".

    (i) What is the root set in this query? Please list the webpages in this set.<br>
    (ii) What is the base set in this query? Please list the webpage in this set.

??? success "分步解析与答案"
    **(a)(i)**

    $$
    M=\begin{array}{c|cccc}
     & P & Q & R & S\\ \hline
    P & 0 & 0 & 0.5 & 0\\
    Q & 0 & 0 & 0 & 1\\
    R & 1 & 0 & 0 & 0\\
    S & 0 & 1 & 0.5 & 0
    \end{array}
    $$

    **(a)(ii)** Yes. The spider trap corresponds to the set {Q, S}, since Q and S only point to each other and there is no link out of this group.

    **(a)(iii)**

    $$
    \begin{bmatrix}P\\Q\\R\\S\end{bmatrix} = 0.8\begin{bmatrix}0&0&0.5&0\\0&0&0&1\\1&0&0&0\\0&1&0.5&0\end{bmatrix}\begin{bmatrix}P\\Q\\R\\S\end{bmatrix} + \begin{bmatrix}0.2\\0.2\\0.2\\0.2\end{bmatrix}
    $$

    **(a)(iv)** $P'=0.4R+0.2$，$Q'=0.8S+0.2$，$R'=0.8P+0.2$，$S'=0.8(Q+0.5R)+0.2$。从 $(1,1,1,1)$ 开始，官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | … | 13 |
    |---|---|---|---|---|---|---|---|---|---|
    | P | 1 | 0.6 | 0.6 | 0.47 | 0.47 | 0.43 | 0.43 | … | 0.41 |
    | Q | 1 | 1.0 | 1.32 | 1.32 | 1.42 | 1.42 | 1.46 | … | 1.47 |
    | R | 1 | 1.0 | 0.68 | 0.68 | 0.58 | 0.58 | 0.54 | … | 0.53 |
    | S | 1 | 1.4 | 1.4 | 1.53 | 1.53 | 1.57 | 1.57 | … | 1.59 |

    Ranking：**S, Q, R, P**。

    **(b)(i)** The root set is {w3, w6, w7, w8, w12}.

    **(b)(ii)** The link pages are w2, w9 and w10, so the base set is {w2, w3, w6, w7, w8, w9, w10, w12}.

!!! warning "易错点"
    没有链接的 w12 仍在 base set 中，因为它在 root set 里。

## 本章知识点速查 { #summary }

| 内容 | 公式 / 规则 |
|---|---|
| HITS | $a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$ |
| 邻接矩阵 | $M_{ij}=1$ iff $i\to j$（行 = from），$h=MM^Th$，$a=M^TMa$，每轮归一化到和 = 网页数 |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from），列和为 1 |
| PageRank | $r=Mr$（加 $\sum r=n$），spider trap 时 $r=0.8Mr+c$，$c=(0.2,\dots,0.2)^T$ |

```text
HITS  Step 1 Sampling: root set (pages containing a query term) ∪ link pages (one hop, both directions) = base set
      Step 2 Iteration on base set: h <- MM^T h, a <- M^T M a, scale to sum n, rank by hub / authority / hub + authority
PageRank: stochastic M, from r = (1,...,1) repeat r <- Mr (or 0.8Mr + c) until convergence, rank by r
```
