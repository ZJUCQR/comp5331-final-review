# L14 · Web 数据库 (Web Databases)

!!! abstract "历年 Final 考到本章"
    [2020 Q9(a)](../papers/final-2020.md#q9a) · [2020 Q9(b)](../papers/final-2020.md#q9b) · [2020 Q9(c)](../papers/final-2020.md#q9c) · [2020 Q9(d)](../papers/final-2020.md#q9d) · [2022 Q7(a)-(d)](../papers/final-2022.md#q7a)

## HITS 算法：Hub 与 Authority { #sec-1-hits-hub-authority }

### HITS 给 hubs 和 authorities 排序 { #s5 }

![L14 Slide 5](../assets/slides/L14/s005.jpg){ .slide loading=lazy }

“**HITS is a ranking algorithm which ranks ‘hubs’ and ‘authorities’.**” HITS 给网页排序时区分两类角色：

- **Authority（权威页）**：被很多网页链接的网页。
- **Hub（导航页）**：链接到很多权威页的网页。

### 每个网页有两个权重 { #s6 }

![L14 Slide 6](../assets/slides/L14/s006.jpg){ .slide loading=lazy }

左图 **Authority**：很多网页指向 v，看的是 v 的**入边**。右图 **Hub**：v 指向很多网页，看的是 v 的**出边**。**Each page has two weights**，每个网页**同时**有两个权重：

1. **Authority weight $a(v)$**
2. **Hub weight $h(v)$**

Web 图中 $u\to v$ 表示网页 $u$ 有超链接指向网页 $v$。

### Hub 与 authority 互相定义 { #s7 }

![L14 Slide 7](../assets/slides/L14/s007.jpg){ .slide loading=lazy }

两个气泡给出互相依赖的定义：

- “**A good authority has many edges from good hubs**”：好的 authority 被很多好的 hub 指向。
- “**A good hub has many outgoing edges to good authorities**”：好的 hub 指向很多好的 authority。

图下方的公式（红色箭头是求和用到的边）：

$$
a(v)=\sum_{u\to v}h(u),\qquad h(v)=\sum_{v\to u}a(u)
$$

- $a(v)$：把所有**指向 v** 的网页 $u$ 的 **hub** 值加起来。
- $h(v)$：把 v **指向**的所有网页 $u$ 的 **authority** 值加起来。

两式互相依赖，所以从全 1 的初值出发，反复用一个更新另一个，直到稳定。

---

## HITS Step 1：采样 (Sampling Step) { #sec-1-hits-sampling-step }

### HITS 的两大步骤 { #s8 }

![L14 Slide 8](../assets/slides/L14/s008.jpg){ .slide loading=lazy }

**HITS involves two major steps**：

- **Step 1: Sampling Step**（本页圈出，下一页讲）：根据用户查询收集一批相关网页。
- **Step 2: Iteration Step**：在这批网页上迭代计算 hub 和 authority。

所以 HITS **依赖查询**，每个查询都要重新采样、迭代。

### 采样：root set → link pages → base set { #s9 }

![L14 Slide 9](../assets/slides/L14/s009.jpg){ .slide loading=lazy }

**Given a user query with several terms**，先 **collect a set of pages that are very relevant – called the base set**。**How to find base set?**

1. **Root set**：**We retrieve all webpages that contain the query terms**，即所有包含查询词的网页，含任一查询词即可。
2. **Link pages**：**either pages with a hyperlink to some page in the root set or some page in the root set has hyperlink to these pages**，即指向 root set 中某网页的网页，**或**被 root set 中某网页指向的网页。只扩展一跳，两个方向都算。
3. **Base set**：**All pages found form the base set**，即 root set ∪ link pages。

$$
\text{base set}=\text{root set}\cup\lbrace p : p\to q\text{ or }q\to p\text{ for some }q\in\text{root set}\rbrace
$$

课上（11 Nov）老师的例子：查询词 $t_1$ = “Raymond”，$t_2$ = “Wong”。7 个网页，链接为 Peter Wong → Black Pink，UST → Raymond Chen，UST → Raymond Wong，Raymond Wong → Lady Gaga，Lady Gaga → Taylor Swift。

- **Root set**：Peter Wong、Raymond Chen（各含一个查询词）、Raymond Wong。
- **Link pages**：Black Pink、Lady Gaga（被根集指向）、UST（指向根集）。
- **Base set** = {Peter Wong, Raymond Chen, Raymond Wong, Black Pink, UST, Lady Gaga}。
- **Taylor Swift 不在 base set**：它只和 link page Lady Gaga 相连，与根集隔两步。

---

## HITS Step 2：迭代 (Iteration Step) { #sec-1-hits-iteration-step }

### 迭代步骤的目标 { #s11 }

![L14 Slide 11](../assets/slides/L14/s011.jpg){ .slide loading=lazy }

**Goal: to find the base pages that are good hubs and good authorities.** 迭代只在 Step 1 得到的 base set 上进行。

### 邻接矩阵 M 与 h = Ma { #s12 }

![L14 Slide 12](../assets/slides/L14/s012.jpg){ .slide loading=lazy }

课件例子：N = Netscape，MS = Microsoft，A = Amazon.com。右下图的边：N → N（自环）、N → MS、N → A、MS → A、A → N、A → MS。

右上角是**邻接矩阵 (Adjacency matrix) M**，**行 = from，列 = to**：

$$
M_{ij}=\begin{cases}1 & \text{if page } i \text{ links to page } j\\ 0 & \text{otherwise}\end{cases}
$$

| $M$ | N | MS | A |
|---|---|---|---|
| **N** | 1 | 1 | 1 |
| **MS** | 0 | 0 | 1 |
| **A** | 1 | 1 | 0 |

自环 N → N 既是 N 的出边也是 N 的入边，所以 $M_{NN}=1$。左侧按 $h(v)=\sum_{v\to u}a(u)$ 逐行写出：

- N 指向 N、MS、A，所以 $h(N)=a(N)+a(MS)+a(A)$。
- MS 只指向 A，所以 $h(MS)=a(A)$。
- A 指向 N、MS，所以 $h(A)=a(N)+a(MS)$。

三式的系数正好是 $M$ 的对应行，写成矩阵形式：

$$
\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}\quad\Longrightarrow\quad h=Ma
$$

右下角的 $h$、$a$ 分别是所有网页 hub 值、authority 值组成的列向量。

### a = M^T h { #s13 }

![L14 Slide 13](../assets/slides/L14/s013.jpg){ .slide loading=lazy }

同一张图，按 $a(v)=\sum_{u\to v}h(u)$ 逐行写出：

- 指向 N 的是 N、A，所以 $a(N)=h(N)+h(A)$。
- 指向 MS 的也是 N、A，所以 $a(MS)=h(N)+h(A)$。
- 指向 A 的是 N、MS，所以 $a(A)=h(N)+h(MS)$。

系数来自 $M$ 的**列**（第 $j$ 列标出“谁指向 $j$”），转置后变成行：

$$
\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}\quad\Longrightarrow\quad a=M^Th
$$

所以 hub 用 $M$（出边，按行读），authority 用 $M^T$（入边，按列读）。

### 消元：h = MM^T h，a = M^T M a { #s14 }

![L14 Slide 14](../assets/slides/L14/s014.jpg){ .slide loading=lazy }

“**We have** $h=Ma$, $a=M^Th$. **We derive** $h=MM^Th$, $a=M^TMa$.” 把一式代入另一式，消去对方：

$$
\begin{aligned}
h&=Ma=M(M^Th)=(MM^T)h\\
a&=M^Th=M^T(Ma)=(M^TM)a
\end{aligned}
$$

这样 hub、authority 可以**分开**迭代：$h\leftarrow MM^Th$，$a\leftarrow M^TMa$。数值每轮都会放大，所以每轮要**归一化**，只保留比例。注意 $MM^T\neq M^TM$。

### 计算 M^T、MM^T、M^T M { #s15 }

![L14 Slide 15](../assets/slides/L14/s015.jpg){ .slide loading=lazy }

本页算出迭代要用的矩阵，行列顺序都是 N, MS, A：

$$
M=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix},\quad M^T=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix},\quad MM^T=\begin{bmatrix}3&1&2\\1&1&0\\2&0&2\end{bmatrix},\quad M^TM=\begin{bmatrix}2&2&1\\2&2&1\\1&1&2\end{bmatrix}
$$

元素的含义（可用来验算）：

- $(MM^T)_{ij}$ = $M$ 第 $i$、$j$ 行的点积 = $i$、$j$ **共同指向**的网页数，对角线是出度 (3, 1, 2)。
- $(M^TM)_{ij}$ = $M$ 第 $i$、$j$ 列的点积 = **同时指向** $i$、$j$ 的网页数，对角线是入度 (2, 2, 2)。
- 两个矩阵都对称。

### Hub 的迭代表 { #s16 }

![L14 Slide 16](../assets/slides/L14/s016.jpg){ .slide loading=lazy }

本页迭代 $h\leftarrow MM^Th$。上表 **Hub (non-normalized)** 是每轮相乘的结果，下表 **Hub (normalized)** 是归一化后的值，归一化规则见气泡 **“The sum of all elements in the vector = 3”**（3 = 网页数），只改总量、不改比例。表的读法：

1. Iteration 1 是**初始值** $h=(1,1,1)^T$。
2. 第 $k$ 列未归一化值 = $MM^T\times$（第 $k-1$ 列**归一化**值）。
3. 第 $k$ 列归一化值 = 未归一化值 $\times\dfrac{3}{S}$，$S$ 为未归一化值各分量之和。

手算前几列（$MM^T$ 的三行：N = (3, 1, 2)，MS = (1, 1, 0)，A = (2, 0, 2)）：

- **Iteration 2**：$MM^T(1,1,1)^T$ = 各行之和 = **(6, 2, 4)**，和 = 12，乘 $\frac{3}{12}$ 得 **(1.5, 0.5, 1)**。
- **Iteration 3**：N $=3(1.5)+1(0.5)+2(1)=7$，MS $=1(1.5)+1(0.5)=2$，A $=2(1.5)+2(1)=5$，得 **(7, 2, 5)**，和 = 14，乘 $\frac{3}{14}$ 得 **(1.5, 0.429, 1.071)**。
- **Iteration 4**：用 (1.5, 0.4286, 1.0714) 算得 N $=7.0714$，MS $=1.9286$，A $=5.1429$，和 = 14.143，归一化得 **(1.5, 0.409, 1.091)**。

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (6, 2, 4) | 12 | (1.5, 0.5, 1) |
| 3 | (7, 2, 5) | 14 | (1.5, 0.429, 1.071) |
| 4 | (7.071, 1.929, 5.143) | 14.143 | (1.5, 0.409, 1.091) |
| 5 | (7.091, 1.909, 5.182) | 14.182 | (1.5, 0.404, 1.096) |
| 6 | (7.096, 1.904, 5.192) | 14.192 | (1.5, 0.402, 1.098) |
| 7 | (7.098, 1.902, 5.195) | 14.195 | (1.5, 0.402, 1.098) |

第 6、7 轮归一化值不再变化，右上角给出收敛结果 Hub (N, MS, A) = **(1.5, 0.402, 1.098)**。

### Authority 的迭代表 { #s17 }

![L14 Slide 17](../assets/slides/L14/s017.jpg){ .slide loading=lazy }

同样的格式，迭代 $a\leftarrow M^TMa$，每轮归一化到和为 3。手算（$M^TM$ 的三行：N = (2, 2, 1)，MS = (2, 2, 1)，A = (1, 1, 2)）：

- **Iteration 2**：各行之和 = **(5, 5, 4)**，和 = 14，乘 $\frac{3}{14}$ 得 $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$ = **(1.071, 1.071, 0.857)**。
- **Iteration 3**：N = MS $=\dfrac{2\cdot15+2\cdot15+1\cdot12}{14}=\dfrac{72}{14}=5.143$，A $=\dfrac{15+15+2\cdot12}{14}=\dfrac{54}{14}=3.857$，和 $=\frac{198}{14}=14.143$。归一化：$\frac{216}{198}=1.091$，$\frac{162}{198}=0.818$，得 **(1.091, 1.091, 0.818)**。

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (5, 5, 4) | 14 | (1.071, 1.071, 0.857) |
| 3 | (5.143, 5.143, 3.857) | 14.143 | (1.091, 1.091, 0.818) |
| 4 | (5.182, 5.182, 3.818) | 14.182 | (1.096, 1.096, 0.808) |
| 5 | (5.192, 5.192, 3.808) | 14.192 | (1.098, 1.098, 0.805) |
| 6 | (5.195, 5.195, 3.805) | 14.195 | (1.098, 1.098, 0.804) |
| 7 | (5.196, 5.196, 3.804) | 14.196 | (1.098, 1.098, 0.804) |

右上角给出收敛结果 Authority (N, MS, A) = **(1.098, 1.098, 0.804)**。$a(N)$ 与 $a(MS)$ 始终相等，因为指向两者的都是 {N, A}（$M$ 的 N、MS 两列相同）。

---

### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q1 · 3 个网站上的 HITS 算法 { #EX26-18Nov-1 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span>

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

得到 hub 和 authority 后，**Many ways** 可以排序：

1. **Rank in descending order of hub only**
2. **Rank in descending order of authority only**
3. **Rank in descending order of the value computed from both hub and authority (e.g., the sum of the hub value and the authority value)**

用右上角的收敛值（归一化后）：

| 网页 | hub | authority | hub + authority |
|---|---|---|---|
| N | 1.5 | 1.098 | 2.598 |
| MS | 0.402 | 1.098 | 1.500 |
| A | 1.098 | 0.804 | 1.902 |

- 只按 hub：N > A > MS
- 只按 authority：N = MS > A（并列）
- 按 hub + authority：N > A > MS

三种排法的结果可能不同。

---

### ✍️ 练习 · 2026 HW3 Q4 · 4 个网站的 HITS 权重（6 位小数）与按 hub + authority 排名 { #HW26-3-Q4 }

<span class="src src-hw26">2026 HW3 Q4</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q4 [20 Marks]**

    Assume that there are four web sites A, B, C and D. Suppose that (1) A points to B, (2) C and D point to each other and (3) A points to C.

    Consider the HITS algorithm. In this question, please express all fractional numbers up to 6 decimal places.

    (a) What are the normalized authority weight and the normalized hub weight for each site?
    (Note: You can write a program to find the answer for this question. But, you do not need to hand in the program.)

    (b) Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores of the sites. (If there are any ties, please rank the sites according to the alphabetical order.)

??? success "分步解析与答案"
    **(a)**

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

## PageRank 算法 { #sec-1-pagerank-algorithm }

### HITS 的缺点与 PageRank 的优点 { #s20 }

![L14 Slide 20](../assets/slides/L14/s020.jpg){ .slide loading=lazy }

- **Disadvantage of HITS**：**Since there are two concepts, namely hubs and authorities, we do not know which concept is more important for ranking.** 前面 How to Rank 的三种排法结果不同，就是这个问题。
- **Advantage of PageRank**：**PageRank involves only one concept for ranking.** 每个网页只有一个 PageRank 值。

### PageRank 用随机方法 (Stochastic approach) { #s21 }

![L14 Slide 21](../assets/slides/L14/s021.jpg){ .slide loading=lazy }

“PageRank Algorithm makes use of **Stochastic approach** to rank the pages.” 随机方法：设想一个随机冲浪者，每步在当前网页的出链中**等概率**选一个点进去。网页的 PageRank = 冲浪者长期停留在该网页的概率，课件把总和放大到网页数（例子中为 3）。

### 随机矩阵 (Stochastic matrix) { #s22 }

![L14 Slide 22](../assets/slides/L14/s022.jpg){ .slide loading=lazy }

**例子**：仍是 N、MS、A，但**和 HITS 的图不同**（没有 N → MS）。边为 N → N（自环）、N → A、MS → A、A → N、A → MS。

**随机矩阵 (Stochastic matrix) M**：

$$
M_{ij}=\begin{cases}\dfrac{1}{\text{out-degree}(j)} & \text{if page } j \text{ links to page } i\\ 0 & \text{otherwise}\end{cases}
$$

**列 = 出发网页 $j$，行 = 目标网页 $i$**，$M_{ij}$ = 冲浪者从 $j$ 走到 $i$ 的概率。逐列填：

- N 有 2 条出链（N、A），N 列在 N、A 行各填 0.5。
- MS 只有 1 条出链（A），MS 列在 A 行填 1。
- A 有 2 条出链（N、MS），A 列在 N、MS 行各填 0.5。

| $M$（行 = to，列 = from） | N | MS | A |
|---|---|---|---|
| **N** | 0.5 | 0 | 0.5 |
| **MS** | 0 | 0 | 0.5 |
| **A** | 0.5 | 1 | 0 |

**每列之和为 1**，行和没有要求（MS 行 0.5，A 行 1.5）。方向与 HITS 的邻接矩阵相反：邻接矩阵行 = from，随机矩阵列 = from。

### r = Mr 的迭代 { #s23 }

![L14 Slide 23](../assets/slides/L14/s023.jpg){ .slide loading=lazy }

**$r=Mr$**：$r$ 是各网页 PageRank 组成的列向量，从 $(1,1,1)$ 开始反复左乘 $M$，表中到第 33 次收敛。按行展开就是 $r_i\leftarrow\sum_{j\to i}\dfrac{r_j}{\text{out-degree}(j)}$，每个网页把自己的重要性**平均分给**它链接的网页：

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)+1\cdot r(MS)
\end{aligned}
$$

逐列计算（初值 $(1,1,1)$）：

| Iteration | N $=0.5N+0.5A$ | MS $=0.5A$ | A $=0.5N+MS$ | 和 |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 3 |
| 2 | $0.5+0.5=1$ | $0.5$ | $0.5+1=1.5$ | 3 |
| 3 | $0.5+0.75=1.25$ | $0.75$ | $0.5+0.5=1$ | 3 |
| 4 | $0.625+0.5=1.125$ | $0.5$ | $0.625+0.75=1.375$ | 3 |
| 5（课件未列出） | $0.5625+0.6875=1.25$ | $0.6875$ | $0.5625+0.5=1.0625$ | 3 |
| 6 | $0.625+0.53125=1.156$ | $0.531$ | $0.625+0.6875=1.313$ | 3 |
| … | … | … | … | 3 |
| 33 | 1.20 | 0.60 | 1.20 | 3 |

课件标为 Iteration 5 的列 (1.156, 0.531, 1.313) 其实是**第 6 次**。$M$ 每列之和为 1，所以每轮总和恒为 3，PageRank **不需要**每轮归一化。

**精确解**：N 式 ⇒ $r(N)=r(A)$，MS 式 ⇒ $r(MS)=0.5r(A)$，A 式自动成立。只解 $r=Mr$ 有无穷多解，加上总和约束 $r(N)+r(MS)+r(A)=3$ 得 $2.5r(A)=3$，$r(A)=1.2$，所以 **$r=(1.2,\ 0.6,\ 1.2)$**，与第 33 列一致。

粉框：“**Microsoft (MS) is quite upset with this result. Microsoft decides to link only to itself from now on.**” MS 的 PageRank 最低，于是改链接（下一页）。

---

### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q2 · 同一个 3 网站图上的 PageRank { #EX26-18Nov-2 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span>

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

    **(b)** 官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | … | final |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 1.5 | 1.25 | 1.375 | 1.313 | … | **1.334** |
    | y | 1 | 1 | 1 | 1 | 1 | … | **1** |
    | z | 1 | 0.5 | 0.75 | 0.625 | 0.688 | … | **0.666** |

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 证明 PageRank 迭代保持向量各分量之和不变 { #EX26-11Nov-2 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span>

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

## Spider Trap（蜘蛛陷阱） { #sec-1-spider-trap }

### Microsoft 改成只链接自己 { #s24 }
<span id="s25"></span>

![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

第 24 页是原来的图和随机矩阵。第 25 页（上图）是 “Microsoft decides to link only to itself” 之后：删掉 MS → A，给 MS 加自环 MS → MS。只有 **MS 列**改变，从 $(0,0,1)^T$ 变为 $(0,1,0)^T$：

$$
M_{\text{old}}=\begin{bmatrix}0.5&0&0.5\\0&0&0.5\\0.5&1&0\end{bmatrix}\quad\Longrightarrow\quad M_{\text{new}}=\begin{bmatrix}0.5&0&0.5\\0&1&0.5\\0.5&0&0\end{bmatrix}
$$

新矩阵每列之和仍为 1。

??? abstract "查看第 24–25 页原图（逐步展示）"
    ![L14 Slide 24](../assets/slides/L14/s024.jpg){ .slide loading=lazy }
    ![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

### 迭代结果：Microsoft 吸走全部重要性 { #s26 }

![L14 Slide 26](../assets/slides/L14/s026.jpg){ .slide loading=lazy }

仍用 $r=Mr$，只是换成新矩阵：

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow r(MS)+0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)
\end{aligned}
$$

逐列计算：

| Iteration | N $=0.5N+0.5A$ | MS $=MS+0.5A$ | A $=0.5N$ | 和 |
|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 3 |
| 2 | $0.5+0.5=1$ | $1+0.5=1.5$ | $0.5$ | 3 |
| 3 | $0.5+0.25=0.75$ | $1.5+0.25=1.75$ | $0.5$ | 3 |
| 4 | $0.375+0.25=0.625$ | $1.75+0.25=2$ | $0.375$ | 3 |
| 5 | $0.3125+0.1875=0.5$ | $2+0.1875=2.188$ | $0.3125$ | 3 |
| … | … | … | … | 3 |
| 40 | ≈ 0 | ≈ 3 | ≈ 0 | 3 |

MS **只进不出**：重要性能流进 MS，却流不出去。精确解：$r(MS)=r(MS)+0.5r(A)\Rightarrow r(A)=0$，$r(A)=0.5r(N)\Rightarrow r(N)=0$，由总和 3 得 $r(MS)=3$，极限 **(0, 3, 0)**，即表中第 40 列。粉框：“**Microsoft (MS) is happy. It is the most important now. Others is not happy.**”

### Spider trap 的定义 { #s27 }

![L14 Slide 27](../assets/slides/L14/s027.jpg){ .slide loading=lazy }

左图是原来的网页图，右图是 MS 只链接自己之后的图。

- **Spider trap**：“**a group of one or more pages that have no links out of the group will eventually accumulate all the importance of the web.**” 一组网页（可以只有一个）没有指向组外的链接，最终会吸走整个网络的全部重要性。组内互链、自环都可以有。
- 右图：MS 唯一的出链指向自己，“**Microsoft has become a spider trap.**” 所以上一页 MS 收敛到 3，其余为 0。
- 左图：任一真子集都有指向组外的链接（{MS} 有 MS → A，{N, A} 有 A → MS，{MS, A} 有 A → N），没有 spider trap。
- “**How to solve it?**” 见下一页。

---

## 解决 Spider Trap：r = 0.8Mr + c { #sec-1-pagerank-taxation }

### 带“税”的 PageRank 公式 { #s28 }

![L14 Slide 28](../assets/slides/L14/s028.jpg){ .slide loading=lazy }

上方是原公式 $r=Mr$ 和 spider trap 情形的 $M$，下方是解决 spider trap 的新公式：

$$
r=0.8\times Mr+c,\qquad c=\begin{bmatrix}0.2\\0.2\\0.2\end{bmatrix}
$$

- 随机冲浪者以概率 **0.8** 沿出链走（$0.8\times Mr$），以概率 **0.2** 随机跳到任一网页（向量 $c$）。0.8 只乘 $Mr$，不乘 $c$。
- 总重要性 3 中每轮有 $0.2\times3=0.6$ 被“收税”，平均分给 3 个网页，各 0.2，陷阱不能再独占全部重要性。
- 总和仍为 3：$M$ 每列和为 1，所以 $0.8Mr$ 的总和是 $0.8\times3=2.4$，加上 $c$ 的 0.6 正好是 3。

### 新公式的迭代结果 { #s29 }

![L14 Slide 29](../assets/slides/L14/s029.jpg){ .slide loading=lazy }

用 $r=0.8\times Mr+c$ 迭代，$M$ 为 spider trap 情形。每列先算 $Mr$（N $=0.5N+0.5A$，MS $=MS+0.5A$，A $=0.5N$），再乘 0.8 加 0.2：

- **Iteration 2**：$Mr_1=(1,\ 1.5,\ 0.5)$，乘 0.8 得 $(0.8,\ 1.2,\ 0.4)$，加 0.2 得 **(1.0, 1.4, 0.6)**。
- **Iteration 3**：$Mr_2=(0.5+0.3,\ 1.4+0.3,\ 0.5)=(0.8,\ 1.7,\ 0.5)$，乘 0.8 得 $(0.64,\ 1.36,\ 0.40)$，加 0.2 得 **(0.84, 1.56, 0.60)**。
- **Iteration 4**：$Mr_3=(0.42+0.30,\ 1.56+0.30,\ 0.42)=(0.72,\ 1.86,\ 0.42)$，乘 0.8 得 $(0.576,\ 1.488,\ 0.336)$，加 0.2 得 **(0.776, 1.688, 0.536)**。
- **Iteration 5**：$Mr_4=(0.388+0.268,\ 1.688+0.268,\ 0.388)=(0.656,\ 1.956,\ 0.388)$，乘 0.8 得 $(0.5248,\ 1.5648,\ 0.3104)$，加 0.2 得 **(0.725, 1.765, 0.510)**。

每列之和都是 3，第 20 次收敛到 (0.636, 1.909, 0.455)。

**精确解**：

$$
\begin{aligned}
r(N)&=0.8\big(0.5r(N)+0.5r(A)\big)+0.2=0.4r(N)+0.4r(A)+0.2\\
r(MS)&=0.8\big(r(MS)+0.5r(A)\big)+0.2=0.8r(MS)+0.4r(A)+0.2\\
r(A)&=0.8\big(0.5r(N)\big)+0.2=0.4r(N)+0.2
\end{aligned}
$$

第三式代入第一式：$0.6r(N)=0.16r(N)+0.28\Rightarrow r(N)=\frac{7}{11}\approx0.636$。于是 $r(A)=0.4\times\frac{7}{11}+0.2=\frac{5}{11}\approx0.455$。由第二式 $0.2r(MS)=\frac{4.2}{11}\Rightarrow r(MS)=\frac{21}{11}\approx1.909$。三者之和 $=\frac{33}{11}=3$。与 $r=Mr$ 不同，这个方程组**有唯一解**，不需要总和约束。

粉框：“**We have a more reasonable distribution of importance than before.**” 排名 MS > N > A，MS 仍最高，但 N、A 不再是 0。

---

### ✍️ 练习 · 历年作业 HW3 Q8 · PageRank 与 spider trap，HITS 的 root set 与 base set { #PHW3-Q8 }

<span class="src src-hwpast">历年作业 HW3 Q8</span> <span class="ans ans-official">有官方解答</span>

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

    **(a)(ii)** Yes. The spider trap corresponds to the set {Q, S}.

    **(a)(iii)**

    $$
    \begin{bmatrix}P\\Q\\R\\S\end{bmatrix} = 0.8\begin{bmatrix}0&0&0.5&0\\0&0&0&1\\1&0&0&0\\0&1&0.5&0\end{bmatrix}\begin{bmatrix}P\\Q\\R\\S\end{bmatrix} + \begin{bmatrix}0.2\\0.2\\0.2\\0.2\end{bmatrix}
    $$

    **(a)(iv)** 官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | … | 13 |
    |---|---|---|---|---|---|---|---|---|---|
    | P | 1 | 0.6 | 0.6 | 0.47 | 0.47 | 0.43 | 0.43 | … | 0.41 |
    | Q | 1 | 1.0 | 1.32 | 1.32 | 1.42 | 1.42 | 1.46 | … | 1.47 |
    | R | 1 | 1.0 | 0.68 | 0.68 | 0.58 | 0.58 | 0.54 | … | 0.53 |
    | S | 1 | 1.4 | 1.4 | 1.53 | 1.53 | 1.57 | 1.57 | … | 1.59 |

    So the ranking is **S, Q, R, P**.

    **(b)(i)** The root set is {w3, w6, w7, w8, w12}.

    **(b)(ii)** The link pages are w2, w9 and w10, so the base set is {w2, w3, w6, w7, w8, w9, w10, w12}.

## 本章知识点速查 { #summary }

| 内容 | 公式 / 规则 |
|---|---|
| HITS Step 1 | root set（含查询词的网页）∪ link pages（指向 root set 或被 root set 指向的网页）= base set |
| HITS Step 2 | $a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$，即 $h=MM^Th$，$a=M^TMa$，每轮归一化到和 = 网页数 |
| 排序 | 按 hub、authority 或 hub + authority |
| 邻接矩阵 | $M_{ij}=1$ iff $i\to j$（行 = from） |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from），列和为 1 |
| PageRank | 从 $r=(1,\dots,1)$ 迭代 $r=Mr$ 至收敛，有 spider trap 时用 $r=0.8Mr+c$，$c=(0.2,\dots,0.2)^T$ |
