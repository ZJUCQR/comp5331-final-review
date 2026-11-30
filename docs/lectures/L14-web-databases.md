# L14 · Web 数据库 (Web Databases)

!!! abstract "历年 Final 考到本章"
    [2020 Q9(a)](../papers/final-2020.md#q9a) · [2020 Q9(b)](../papers/final-2020.md#q9b) · [2020 Q9(c)](../papers/final-2020.md#q9c) · [2020 Q9(d)](../papers/final-2020.md#q9d) · [2022 Q7(a)-(d)](../papers/final-2022.md#q7a)

## HITS 算法：Hub 与 Authority { #sec-1-hits-hub-authority }

### HITS 给 hubs 和 authorities 排序 { #s5 }

![L14 Slide 5](../assets/slides/L14/s005.jpg){ .slide loading=lazy }

“HITS is a ranking algorithm which ranks ‘hubs’ and ‘authorities’.”

- **Authority**：**被很多网页链接**的权威页。
- **Hub**：**链接到很多权威页**的导航页。

### 每个网页有两个权重 { #s6 }

![L14 Slide 6](../assets/slides/L14/s006.jpg){ .slide loading=lazy }

每个网页**同时**有 authority 权重 $a(v)$（看入边）和 hub 权重 $h(v)$（看出边）。Web 图中 $u\to v$ 表示 $u$ 链接到 $v$；自环（Netscape）同时算出边和入边。

### Hub 与 authority 互相定义 { #s7 }

![L14 Slide 7](../assets/slides/L14/s007.jpg){ .slide loading=lazy }

- “**A good authority has many edges from good hubs**”
- “**A good hub has many outgoing edges to good authorities**”

$$
a(v)=\sum_{u\to v}h(u),\qquad h(v)=\sum_{v\to u}a(u)
$$

两式互相依赖，所以从全 1 初值出发反复更新到稳定（mutual reinforcement）。

!!! tip "考点"
    “What is a hub / an authority in HITS?”：

    - *A good authority is a page that is pointed to by many good hubs: $a(v)=\sum_{u\to v}h(u)$.*
    - *A good hub is a page that points to many good authorities: $h(v)=\sum_{v\to u}a(u)$.*

!!! warning "易错点"
    - authority 看**入边**、加源网页的 **hub** 值；hub 看**出边**、加目标网页的 **authority** 值，别对调。
    - 只有第一轮（全为 1）时 $a(v)$ = 入度、$h(v)$ = 出度；之后加的是权重，不是边数。

---

## HITS Step 1：采样 (Sampling Step) { #sec-1-hits-sampling-step }

### HITS 的两大步骤 { #s8 }

![L14 Slide 8](../assets/slides/L14/s008.jpg){ .slide loading=lazy }

**Step 1: Sampling Step**；**Step 2: Iteration Step**。HITS **依赖查询**：每个查询都要重新采样、迭代。

### 采样：root set → link pages → base set { #s9 }

![L14 Slide 9](../assets/slides/L14/s009.jpg){ .slide loading=lazy }

“Given a user query with several terms, collect a set of pages that are very relevant – called the **base set**.”

1. **Root set**：所有包含查询词的网页。
2. **Link pages**：指向 root set 中某网页，**或**被 root set 中某网页指向的网页。
3. **Base set** = root set ∪ link pages。

$$
\text{base set}=\text{root set}\cup\{p : p\to q\text{ or }q\to p\text{ for some }q\in\text{root set}\}
$$

!!! tip "考点"
    给网页内容、查询词和链接，写 root set、link pages、base set，再在 base set 上建邻接矩阵做 Step 2。

    - *Root set: all pages containing the query terms.*
    - *Link pages: pages that have a hyperlink to some page in the root set, or pages that some page in the root set links to.*
    - *Base set = root set ∪ link pages.*

!!! warning "易错点"
    - 只扩展**一跳**且两个方向都算；只和 link page 相连的网页（Taylor Swift）不算。
    - root set 只需含**任一**查询词。

---

!!! quote "2026 课上老师补充（11 Nov）"
    Sampling Step 例子：查询词 $t_1$ = “Raymond”，$t_2$ = “Wong”。7 个网页，链接：Peter Wong → Black Pink；UST → Raymond Chen，UST → Raymond Wong；Raymond Wong → Lady Gaga；Lady Gaga → Taylor Swift。

    - **Root set**：Peter Wong、Raymond Chen（各含一个词）、Raymond Wong。
    - **Link pages**：Black Pink、Lady Gaga（被根集指向）、UST（指向根集）。
    - **Base set** = {Peter Wong, Raymond Chen, Raymond Wong, Black Pink, UST, Lady Gaga}。
    - **Taylor Swift 不在 base set**：只和 link page Lady Gaga 相连，与根集隔两步。同类题见 [历年作业 HW3 Q8(b)](#PHW3-Q8)。

## HITS Step 2：迭代 (Iteration Step) { #sec-1-hits-iteration-step }

### 迭代步骤的目标 { #s11 }

![L14 Slide 11](../assets/slides/L14/s011.jpg){ .slide loading=lazy }

“**Goal:** to find the base pages that are good hubs and good authorities.” 只在 base set 上迭代。

### 邻接矩阵 M 与 h = Ma { #s12 }

![L14 Slide 12](../assets/slides/L14/s012.jpg){ .slide loading=lazy }

**例子**：N = Netscape，MS = Microsoft，A = Amazon.com；边 N → N（自环）、N → MS、N → A、MS → A、A → N、A → MS。

**邻接矩阵**（**行 = from，列 = to**）：

$$
M_{ij}=\begin{cases}1 & \text{if page } i \text{ links to page } j\\ 0 & \text{otherwise}\end{cases}
$$

| $M$ | N | MS | A |
|---|---|---|---|
| **N** | 1 | 1 | 1 |
| **MS** | 0 | 0 | 1 |
| **A** | 1 | 1 | 0 |

按 $h(v)=\sum_{v\to u}a(u)$ 逐行写出，如 $h(N)=a(N)+a(MS)+a(A)$：

$$
\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}\quad\Longrightarrow\quad h=Ma
$$

### a = M^T h { #s13 }

![L14 Slide 13](../assets/slides/L14/s013.jpg){ .slide loading=lazy }

按 $a(v)=\sum_{u\to v}h(u)$，如 $a(N)=h(N)+h(A)$；$M$ 的第 $j$ 列标出“谁指向 $j$”，转置后变成行：

$$
\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}\quad\Longrightarrow\quad a=M^Th
$$

!!! warning "易错点"
    - hub 用 $M$（出边，按**行**），authority 用 $M^T$（入边，按**列**）。
    - 邻接矩阵**行 = from、列 = to**，并标明行列顺序（如 N, MS, A）。

### 消元：h = MM^T h，a = M^T M a { #s14 }

![L14 Slide 14](../assets/slides/L14/s014.jpg){ .slide loading=lazy }

“We have $h=Ma$, $a=M^Th$. We derive $h=MM^Th$, $a=M^TMa$.”

$$
\begin{aligned}
h&=Ma=M(M^Th)=(MM^T)h\\
a&=M^Th=M^T(Ma)=(M^TM)a
\end{aligned}
$$

hub、authority 可**分开**迭代：$h\leftarrow MM^Th$，$a\leftarrow M^TMa$。数值每轮放大，所以每轮要**归一化**，只保留比例。注意 $MM^T\neq M^TM$。

### 计算 M^T、MM^T、M^T M { #s15 }

![L14 Slide 15](../assets/slides/L14/s015.jpg){ .slide loading=lazy }

行列顺序 N, MS, A：

$$
M=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix},\quad M^T=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix},\quad MM^T=\begin{bmatrix}3&1&2\\1&1&0\\2&0&2\end{bmatrix},\quad M^TM=\begin{bmatrix}2&2&1\\2&2&1\\1&1&2\end{bmatrix}
$$

**验算**：$(MM^T)_{ij}$ = $M$ 第 $i$、$j$ 行点积 = $i$、$j$ **共同指向**的网页数，对角线 = 出度 (3, 1, 2)；$(M^TM)_{ij}$ = 第 $i$、$j$ 列点积 = **同时指向** $i$、$j$ 的网页数，对角线 = 入度 (2, 2, 2)；两者都对称。

### Hub 的迭代表 { #s16 }

![L14 Slide 16](../assets/slides/L14/s016.jpg){ .slide loading=lazy }

课件归一化规则：“The sum of all elements in the vector = 3”（= 网页数），只改总量不改比例。

1. Iteration 1 是**初始值** $h=(1,1,1)^T$；
2. 第 $k$ 列未归一化值 = $MM^T\times$（第 $k-1$ 列**归一化**值）；
3. 第 $k$ 列归一化值 = 未归一化值 $\times\dfrac{3}{S}$，$S$ 为未归一化值各分量之和。

!!! example "手算：Hub 迭代第 2–4 列"
    $MM^T$ 的三行：N = (3,1,2)，MS = (1,1,0)，A = (2,0,2)。

    **Iteration 2**：$MM^T(1,1,1)^T$ = 各行之和 → **(6, 2, 4)**，和 = 12，$\times\frac{3}{12}$ → **(1.5, 0.5, 1)**。

    **Iteration 3**：N $=3(1.5)+1(0.5)+2(1)=7$，MS $=1(1.5)+1(0.5)=2$，A $=2(1.5)+2(1)=5$ → **(7, 2, 5)**，和 = 14，$\times\frac{3}{14}$ → $(1.5,\ \frac{6}{14},\ \frac{15}{14})$ = **(1.5, 0.429, 1.071)**。

    **Iteration 4**：用 (1.5, 0.4286, 1.0714)：N $=7.0714$，MS $=1.9286$，A $=5.1429$ → 和 = 14.143，归一化 → **(1.5, 0.409, 1.091)**。

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (6, 2, 4) | 12 | (1.5, 0.5, 1) |
| 3 | (7, 2, 5) | 14 | (1.5, 0.429, 1.071) |
| 4 | (7.071, 1.929, 5.143) | 14.143 | (1.5, 0.409, 1.091) |
| 5 | (7.091, 1.909, 5.182) | 14.182 | (1.5, 0.404, 1.096) |
| 6 | (7.096, 1.904, 5.192) | 14.192 | (1.5, 0.402, 1.098) |
| 7 | (7.098, 1.902, 5.195) | 14.195 | (1.5, 0.402, 1.098) |

**收敛结果**：Hub (N, MS, A) = **(1.5, 0.402, 1.098)**。

!!! tip "考点"
    给小图求 normalized hub weights：写 $M$ → 算 $MM^T$ → 从 $(1,\dots,1)^T$ 反复 $h\leftarrow MM^Th$ 并归一化到**和 = 网页数** → 迭代到稳定，按要求小数位作答。*The hub vector is obtained by repeatedly computing $h=MM^Th$ and normalizing so that the sum of all elements equals the number of pages, until convergence.*

!!! warning "易错点"
    - 归一化是“**和 = 网页个数**”，不是和 = 1 或长度 = 1。
    - Iteration 1 是初始值。
    - 要迭代到收敛：有入链的网页 authority 也可能收敛到 0（2026 HW3 Q4）。

### Authority 的迭代表 { #s17 }

![L14 Slide 17](../assets/slides/L14/s017.jpg){ .slide loading=lazy }

同样格式，$a\leftarrow M^TMa$，每轮归一化到和为 3。

!!! example "手算：Authority 迭代第 2–3 列"
    $M^TM$ 的三行：N = (2,2,1)，MS = (2,2,1)，A = (1,1,2)。

    **Iteration 2**：各行之和 → **(5, 5, 4)**，和 = 14，$\times\frac{3}{14}$ → $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$ = **(1.071, 1.071, 0.857)**。

    **Iteration 3**：N = MS $=\dfrac{2\cdot15+2\cdot15+1\cdot12}{14}=\dfrac{72}{14}=5.143$，A $=\dfrac{15+15+2\cdot12}{14}=\dfrac{54}{14}=3.857$，和 $=\frac{198}{14}=14.143$。归一化：$\frac{216}{198}=1.091$，$\frac{54\cdot3}{198}=0.818$ → **(1.091, 1.091, 0.818)**。

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (5, 5, 4) | 14 | (1.071, 1.071, 0.857) |
| 3 | (5.143, 5.143, 3.857) | 14.143 | (1.091, 1.091, 0.818) |
| 4 | (5.182, 5.182, 3.818) | 14.182 | (1.096, 1.096, 0.808) |
| 5 | (5.192, 5.192, 3.808) | 14.192 | (1.098, 1.098, 0.805) |
| 6 | (5.195, 5.195, 3.805) | 14.195 | (1.098, 1.098, 0.804) |
| 7 | (5.196, 5.196, 3.804) | 14.196 | (1.098, 1.098, 0.804) |

**收敛结果**：Authority (N, MS, A) = **(1.098, 1.098, 0.804)**。$a(N)=a(MS)$ 始终相等，因为指向两者的都是 {N, A}（$M$ 两列相同）。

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
    **思路**：邻接矩阵 $M$ 行 = 出发页、列 = 目标页；authority 用 $\mathbf{a}\leftarrow M^TM\mathbf{a}$，hub 用 $\mathbf{h}\leftarrow MM^T\mathbf{h}$。从 $(1,1,1)$ 开始，每轮**缩放到各分量之和 = 3（网页数）**，直到稳定。

    **Step 1：(a) 邻接矩阵**

    出链：x → y, z；y → x；z → x, y。顺序 x, y, z：

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 1\\
    y & 1 & 0 & 0\\
    z & 1 & 1 & 0
    \end{array}
    $$

    **Step 2：算 $MM^T$ 和 $M^TM$**

    $$
    MM^T=\begin{bmatrix}0&1&1\\1&0&0\\1&1&0\end{bmatrix}\begin{bmatrix}0&1&1\\1&0&1\\1&0&0\end{bmatrix}=\begin{bmatrix}2&0&1\\0&1&1\\1&1&2\end{bmatrix},\qquad
    M^TM=\begin{bmatrix}0&1&1\\1&0&1\\1&0&0\end{bmatrix}\begin{bmatrix}0&1&1\\1&0&0\\1&1&0\end{bmatrix}=\begin{bmatrix}2&1&0\\1&2&1\\0&1&1\end{bmatrix}
    $$

    **Step 3：(b)(i) Authorities，$\mathbf{a}\leftarrow M^TM\mathbf{a}$**

    第 2 列：$M^TM(1,1,1)^T=(2+1+0,\ 1+2+1,\ 0+1+1)=(3,4,2)$，和为 9，乘 $3/9$ 得 $(1,\ 1.333,\ 0.667)$。

    第 3 列：$M^TM(1,1.333,0.667)^T=(2+1.333,\ 1+2.667+0.667,\ 1.333+0.667)=(3.333,\ 4.333,\ 2)$，和为 9.667，乘 $3/9.667$ 得 $(1.034,\ 1.345,\ 0.621)$。

    如此反复（官方解答的表）：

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

    **Step 4：(b)(ii) Hubs，$\mathbf{h}\leftarrow MM^T\mathbf{h}$**

    第 2 列：$MM^T(1,1,1)^T=(2+0+1,\ 0+1+1,\ 1+1+2)=(3,2,4)$，乘 $3/9$ 得 $(1,\ 0.667,\ 1.333)$。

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

    快速自查：$MM^T$ 就是把 $M^TM$ 的 y、z 对调，所以 hub 向量正好是 authority 向量的 y、z 对调；每列之和都约为 3。

    **最终答案**

    | 网站 | Authority | Hub |
    |---|---|---|
    | x | 1.070 | 1.070 |
    | y | 1.335 | 0.594 |
    | z | 0.594 | 1.335 |

    解读：y 被 x 和 z 指向，是最好的 authority；z 指向 x 和 y 两个好 authority，是最好的 hub。（完全收敛时 x 第三位小数为 1.071，按官方 1.070 作答。）

    **考场标准答法（English）**

    > (a) The adjacency matrix (rows: from, columns: to; order x, y, z) is M = [[0, 1, 1], [1, 0, 0], [1, 1, 0]].
    > (b) Since h = Ma and a = Mᵀh, we have a = MᵀMa and h = MMᵀh, where MᵀM = [[2, 1, 0], [1, 2, 1], [0, 1, 1]] and MMᵀ = [[2, 0, 1], [0, 1, 1], [1, 1, 2]]. Starting from (1, 1, 1) and normalizing so that the sum of all elements is 3 after each iteration:
    > (i) the authorities of x, y, z are 1.070, 1.335, 0.594;
    > (ii) the hubs of x, y, z are 1.070, 0.594, 1.335.

!!! warning "易错点"
    - **Authority 用 $M^TM$，hub 用 $MM^T$**，不要搞反。
    - 邻接矩阵**行 = from，列 = to**；PageRank 随机矩阵方向相反。
    - 每轮**归一化到和 = 网页数**（本题 3），不是向量长度为 1。

## HITS 的排序方式 { #sec-1-hits-ranking }

### How to Rank { #s18 }

![L14 Slide 18](../assets/slides/L14/s018.jpg){ .slide loading=lazy }

“Many ways”：

1. “Rank in descending order of hub only”
2. “Rank in descending order of authority only”
3. “Rank in descending order of the value computed from both hub and authority (e.g., the sum of the hub value and the authority value)”

!!! example "三种排序（课件例子）"
    | 网页 | hub | authority | hub + authority |
    |---|---|---|---|
    | N | 1.5 | 1.098 | 2.598 |
    | MS | 0.402 | 1.098 | 1.500 |
    | A | 1.098 | 0.804 | 1.902 |

    - 只按 hub：N > A > MS
    - 只按 authority：N = MS > A（并列）
    - 按 hub + authority：N > A > MS

!!! tip "考点"
    “Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores. (If there are any ties, rank the sites according to the alphabetical order.)” 用**收敛后的归一化**值相加，从大到小排；并列按题目规则。

!!! warning "易错点"
    - 用**归一化**后的值相加。
    - 三种排序结果可能不同，这正是 HITS 的缺点（[HITS 的缺点与 PageRank 的优点](#s20)）。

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
    **思路**：写邻接矩阵 $M$ → 算 $M^TM$、$MM^T$ → 从全 1 向量迭代，每轮归一化到**各分量之和 = 4（网站数）** → 收敛值即 normalized weight。(b) 按 hub + authority 之和排序。

    ```text
    A ───→ B
    │
    ↓
    C ⇄ D
    ```

    **Step 1：邻接矩阵（行 = from，列 = to）**

    $$
    M=\begin{array}{c|cccc}
     & A & B & C & D\\ \hline
    A & 0 & 1 & 1 & 0\\
    B & 0 & 0 & 0 & 0\\
    C & 0 & 0 & 0 & 1\\
    D & 0 & 0 & 1 & 0
    \end{array}
    $$

    **Step 2：$M^TM$（authority 用）和 $MM^T$（hub 用）**

    $$
    M^TM=\begin{bmatrix}0&0&0&0\\0&1&1&0\\0&1&2&0\\0&0&0&1\end{bmatrix},\qquad
    MM^T=\begin{bmatrix}2&0&0&1\\0&0&0&0\\0&0&1&0\\1&0&0&1\end{bmatrix}
    $$

    官方解答：Since $\mathbf{h}=M\mathbf{a}$，$\mathbf{h}=MM^T\mathbf{h}$，$\mathbf{a}=M^T\mathbf{h}$，$\mathbf{a}=M^TM\mathbf{a}$。

    **Step 3：迭代 authority**

    第 2 轮：$M^TM(1,1,1,1)^T=(0,\ 1+1,\ 1+2,\ 1)=(0,2,3,1)$，和为 6，乘 $4/6$ 得 $(0,\ 1.333333,\ 2,\ 0.666667)$。

    第 3 轮：$M^TM(0,1.333333,2,0.666667)^T=(0,\ 3.333333,\ 5.333333,\ 0.666667)$，和为 9.333333，乘 $4/9.333333$ 得 $(0,\ 1.428571,\ 2.285714,\ 0.285714)$。

    | 归一化 authority（和 = 4） | A | B | C | D |
    |---|---|---|---|---|
    | 第 1 轮 | 1 | 1 | 1 | 1 |
    | 第 2 轮 | 0 | 1.333333 | 2 | 0.666667 |
    | 第 3 轮 | 0 | 1.428571 | 2.285714 | 0.285714 |
    | 第 4 轮 | 0 | 1.485714 | 2.4 | 0.114286 |
    | 第 5 轮 | 0 | 1.511111 | 2.444444 | 0.044444 |
    | 第 6 轮 | 0 | 1.521368 | 2.461538 | 0.017094 |
    | 第 8 轮 | 0 | 1.526909 | 2.470588 | 0.002503 |
    | 第 12 轮 | 0 | 1.527844 | 2.472103 | 0.000053 |
    | 收敛 | **0** | **1.527864** | **2.472136** | **0** |

    **Step 4：迭代 hub**

    第 2 轮：$MM^T(1,1,1,1)^T=(2+1,\ 0,\ 1,\ 1+1)=(3,0,1,2)$，乘 $4/6$ 得 $(2,\ 0,\ 0.666667,\ 1.333333)$。

    | 归一化 hub（和 = 4） | A | B | C | D |
    |---|---|---|---|---|
    | 第 1 轮 | 1 | 1 | 1 | 1 |
    | 第 2 轮 | 2 | 0 | 0.666667 | 1.333333 |
    | 第 3 轮 | 2.285714 | 0 | 0.285714 | 1.428571 |
    | 第 4 轮 | 2.4 | 0 | 0.114286 | 1.485714 |
    | 第 5 轮 | 2.444444 | 0 | 0.044444 | 1.511111 |
    | 第 8 轮 | 2.470588 | 0 | 0.002503 | 1.526909 |
    | 收敛 | **2.472136** | **0** | **0** | **1.527864** |

    官方解答给出的收敛结果：

    $$
    \mathbf{h}=\begin{bmatrix}2.472136\\0\\0\\1.527864\end{bmatrix},\qquad
    \mathbf{a}=\begin{bmatrix}0\\1.527864\\2.472136\\0\end{bmatrix}
    $$

    **Step 5：(b) 计算 score = authority + hub 并排名**

    | 网站 | authority weight + hub weight |
    |---|---|
    | A | 0 + 2.472136 = 2.472136 |
    | B | 1.527864 + 0 = 1.527864 |
    | C | 2.472136 + 0 = 2.472136 |
    | D | 0 + 1.527864 = 1.527864 |

    A 与 C 并列最高，B 与 D 并列，按字母顺序打破平局：**A, C, B, D**。

    **最终答案**

    (a)

    | 网站 | Normalized authority weight | Normalized hub weight |
    |---|---|---|
    | A | 0.000000 | 2.472136 |
    | B | 1.527864 | 0.000000 |
    | C | 2.472136 | 0.000000 |
    | D | 0.000000 | 1.527864 |

    (b) Ranking：**A, C, B, D**。

    **考场标准答法（English）**

    > (a) The adjacency matrix (order A, B, C, D) is M = [[0, 1, 1, 0], [0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]]. Since h = Ma and a = Mᵀh, we have h = MMᵀh and a = MᵀMa. Iterating from the all-one vector and normalizing so that the sum of all elements equals 4, we obtain:
    > A: authority 0.000000, hub 2.472136; B: authority 1.527864, hub 0.000000; C: authority 2.472136, hub 0.000000; D: authority 0.000000, hub 1.527864.
    > (b) The scores of A, B, C, D are 2.472136, 1.527864, 2.472136 and 1.527864. Breaking ties alphabetically, the ranking is A, C, B, D.

!!! warning "易错点"
    - **归一化方式**：和 = 网站数（本题 4）。若按向量长度为 1 归一化，会得到 0.850651 / 0.525731，与课程答案不符。
    - **要迭代到收敛**：只迭代几轮时 D 的 authority、C 的 hub 还是非零小数（如第 5 轮 0.044444）。
    - **平局规则**：A 与 C、B 与 D 精确相等，按字母顺序排。数值写满 6 位小数，包括 0.000000。

## PageRank 算法 { #sec-1-pagerank-algorithm }

### HITS 的缺点与 PageRank 的优点 { #s20 }

![L14 Slide 20](../assets/slides/L14/s020.jpg){ .slide loading=lazy }

- **Disadvantage of HITS**：“Since there are two concepts, namely hubs and authorities, we do not know which concept is more important for ranking.”
- **Advantage of PageRank**：“PageRank involves only one concept for ranking.”

!!! tip "考点"
    “What is the disadvantage of HITS compared with PageRank?”：*HITS has two concepts (hubs and authorities), so we do not know which one is more important for ranking; PageRank involves only one concept for ranking.*

### PageRank 用随机方法 (Stochastic approach) { #s21 }

![L14 Slide 21](../assets/slides/L14/s021.jpg){ .slide loading=lazy }

“PageRank Algorithm makes use of **Stochastic approach** to rank the pages.” 随机冲浪者每步在当前网页出链中**等概率**选一个；PageRank = 长期停留概率，课件把总和放大到网页数 3。

### 随机矩阵 (Stochastic matrix) { #s22 }

![L14 Slide 22](../assets/slides/L14/s022.jpg){ .slide loading=lazy }

**例子**：N、MS、A，但**和 HITS 的图不同**（没有 N → MS）：N → N（自环）、N → A；MS → A；A → N、A → MS。

$$
M_{ij}=\begin{cases}\dfrac{1}{\text{out-degree}(j)} & \text{if page } j \text{ links to page } i\\ 0 & \text{otherwise}\end{cases}
$$

**列 = 出发网页 $j$，行 = 目标网页 $i$**；$M_{ij}$ = 从 $j$ 走到 $i$ 的概率。

| $M$（行 = to，列 = from） | N | MS | A |
|---|---|---|---|
| **N** | 0.5 | 0 | 0.5 |
| **MS** | 0 | 0 | 0.5 |
| **A** | 0.5 | 1 | 0 |

**每列之和为 1**，行和无要求（MS 行 0.5，A 行 1.5）。随机矩阵 = 邻接矩阵转置后每列除以出发网页出度。

!!! warning "易错点：两个 “M” 不是同一种矩阵"
    | | HITS 的 $M$（[邻接矩阵 M 与 h = Ma](#s12)） | PageRank 的 $M$（本页） |
    |---|---|---|
    | 名称 | adjacency matrix | stochastic matrix |
    | 元素 | 0 或 1 | $1/\text{out-degree}$ |
    | 方向 | **行** = from，列 = to | **列** = from，行 = to |
    | 求和性质 | 行和 = 出度 | **列和 = 1** |

    2020 Final Q9(a)(b) 同时问两者，按各自约定写并标出行列顺序。

### r = Mr 的迭代 { #s23 }

![L14 Slide 23](../assets/slides/L14/s023.jpg){ .slide loading=lazy }

**$r=Mr$**，从 $(1,1,1)$ 迭代到第 33 次。$r_i\leftarrow\sum_{j\to i}\dfrac{r_j}{\text{out-degree}(j)}$：每个网页把重要性**平均分给**它链接的网页。

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)+1\cdot r(MS)
\end{aligned}
$$

!!! example "逐列计算（初值 $(1,1,1)$）"
    | Iteration | N $=0.5N+0.5A$ | MS $=0.5A$ | A $=0.5N+MS$ | 和 |
    |---|---|---|---|---|
    | 1 | 1 | 1 | 1 | 3 |
    | 2 | $0.5+0.5=1$ | $0.5$ | $0.5+1=1.5$ | 3 |
    | 3 | $0.5+0.75=1.25$ | $0.75$ | $0.5+0.5=1$ | 3 |
    | 4 | $0.625+0.5=1.125$ | $0.5$ | $0.625+0.75=1.375$ | 3 |
    | 5（课件漏了） | $0.5625+0.6875=1.25$ | $0.6875$ | $0.5625+0.5=1.0625$ | 3 |
    | 6 | $0.625+0.53125=1.156$ | $0.531$ | $0.625+0.6875=1.313$ | 3 |
    | … | … | … | … | 3 |
    | 33 | 1.20 | 0.60 | 1.20 | 3 |

!!! warning "课件勘误"
    课件标为 Iteration 5 的列 (1.156, 0.531, 1.313) 其实是**第 6 次**；真正的第 5 列是 **(1.25, 0.6875, 1.0625)**。

**精确解**：N 式 ⇒ $r(N)=r(A)$；MS 式 ⇒ $r(MS)=0.5r(A)$；A 式自动成立。加总和约束 $r(N)+r(MS)+r(A)=3$：$2.5r(A)=3\Rightarrow r(A)=1.2$，所以 **$r=(1.2,\ 0.6,\ 1.2)$**，与第 33 列一致。“Microsoft is quite upset”。

$M$ 每列之和为 1，所以每列总和恒为 3（证明见 [11 Nov 练习](#EX26-11Nov-2)），PageRank **不需要**每轮归一化。

!!! tip "考点"
    - 计算：写随机矩阵 → 从 $(1,1,1)$ 迭代 $r=Mr$，或解 $r=Mr$ 加 $\sum r=n$。
    - 证明 “the sum of the values in $r_n$ equals the sum of the values in $r_0$”：关键句 *Each column of the stochastic matrix sums to 1.* 然后按列归并。
    - *Each page distributes its PageRank equally among the pages it links to; a page's new PageRank is the sum of the shares it receives.*

!!! warning "易错点"
    - 只解 $r=Mr$ 有无穷多解（任何倍数都满足），必须加“总和 = 网页数”。
    - 证明按**列**求和，不是按行。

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
    **思路**：随机矩阵 **列 = 出发页，行 = 目标页**，$j$ 有 $d$ 条出链就在它指向的每个网页那一行填 $1/d$，**每列之和 = 1**。从 $\mathbf{r}=(1,1,1)$ 反复 $\mathbf{r}\leftarrow M\mathbf{r}$ 直到稳定。

    **Step 1：(a) 随机矩阵**

    | 出发页 | 出链 | 该列的值 |
    |---|---|---|
    | x | y, z | y、z 行各填 0.5 |
    | y | x | x 行填 1 |
    | z | x, y | x、y 行各填 0.5 |

    $$
    M=\begin{array}{c|ccc}
     & x & y & z\\ \hline
    x & 0 & 1 & 0.5\\
    y & 0.5 & 0 & 0.5\\
    z & 0.5 & 0 & 0
    \end{array}
    $$

    **Step 2：(b) 迭代 $\mathbf{r}\leftarrow M\mathbf{r}$**

    按行展开：$x'=y+0.5z$，$y'=0.5x+0.5z$，$z'=0.5x$。

    - 第 2 列：$x=1+0.5=1.5$，$y=0.5+0.5=1$，$z=0.5$
    - 第 3 列：$x=1+0.25=1.25$，$y=0.75+0.25=1$，$z=0.75$
    - 第 4 列：$x=1+0.375=1.375$，$y=0.625+0.375=1$，$z=0.625$
    - 第 5 列：$x=1+0.3125=1.3125$，$y=1$，$z=0.6875$

    官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | … | final |
    |---|---|---|---|---|---|---|---|
    | x | 1 | 1.5 | 1.25 | 1.375 | 1.313 | … | **1.334** |
    | y | 1 | 1 | 1 | 1 | 1 | … | **1** |
    | z | 1 | 0.5 | 0.75 | 0.625 | 0.688 | … | **0.666** |

    x、z 在稳定值附近来回摆动、越摆越小；每列之和始终是 3。

    **直接解方程验算**：稳定时 $\mathbf{r}=M\mathbf{r}$，且 $x+y+z=3$：由 $z=0.5x$、$y=0.5x+0.5z=0.75x$，得 $x+0.75x+0.5x=2.25x=3$，所以 $x=4/3\approx1.333$，$y=1$，$z=2/3\approx0.667$（官方表格 1.334 / 0.666 是迭代约 10 轮的值）。

    **最终答案**：(a) 如上随机矩阵；(b) page ranks：x ≈ **1.334**，y = **1**，z ≈ **0.666**（即 4/3, 1, 2/3）。

    **考场标准答法（English）**

    > (a) The stochastic matrix (column = source page, row = destination page; order x, y, z) is M = [[0, 1, 0.5], [0.5, 0, 0.5], [0.5, 0, 0]]. Each column sums to 1.
    > (b) We iterate r = Mr starting from r = (1, 1, 1)ᵀ: (1.5, 1, 0.5), (1.25, 1, 0.75), (1.375, 1, 0.625), (1.313, 1, 0.688), … The page ranks converge to x = 1.334, y = 1, z = 0.666.

!!! warning "易错点"
    - **随机矩阵按列填**：x 的列是 $(0,0.5,0.5)^T$。把邻接矩阵按行除以出度得到的是转置，方向反了。
    - 本题是不带阻尼的 $\mathbf{r}=M\mathbf{r}$，不要自己加 $0.8M\mathbf{r}+\mathbf{c}$。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 证明 PageRank 迭代保持向量各分量之和不变 { #EX26-11Nov-2 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[随机矩阵 (Stochastic matrix)](#s22)、[r = Mr 的迭代](#s23)；也解释了 [迭代结果：Microsoft 吸走全部重要性](#s26)、[新公式的迭代结果](#s29) 各列之和恒为 3

!!! question "题目（原文）"
    $\mathbf{r}_n = M\,\mathbf{r}_0$

    – Show that the sum of the values in $\mathbf{r}_n$ is equal to the sum of the value in $\mathbf{r}_0$ (Consider that there are 3 entries in $\mathbf{r}_n$ or $\mathbf{r}_0$)

    （$M$ 是 PageRank 的随机矩阵，[随机矩阵 (Stochastic matrix)](#s22)。）

??? success "分步解析与答案"
    **思路**：唯一要用的性质：**随机矩阵的每一列之和都等于 1**（第 $j$ 列是从网页 $j$ 出发的概率分布）。把 $\mathbf{r}_n$ 的三个分量相加后按 $r_{0,1}$、$r_{0,2}$、$r_{0,3}$ **分组**，每组系数恰好是一列之和。

    **Step 1：把矩阵乘法写开**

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

    **Step 2：求和，并按 $r_{0,j}$ 重新分组**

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

    第 3 个等号就用到了“每列之和 = 1”：$m_{11}+m_{21}+m_{31}$ 是第 1 列之和，其余同理。

    **用途**：PageRank 每步 $\mathbf{r}\leftarrow M\mathbf{r}$ 总和不变，所以迭代表每列之和都是 3（从 (1, 1, 1) 出发），重要度只在网页间“流动”。前提：每个网页至少有一条出链（否则该列全 0，总和减少）。

    **最终答案**：sum of $\mathbf{r}_n$ = sum of $\mathbf{r}_0$（证明如上）。

    **考场标准答法（English）**

    > Since r_n = M r_0, we have r_{n,i} = m_{i1} r_{0,1} + m_{i2} r_{0,2} + m_{i3} r_{0,3} for i = 1, 2, 3.
    > Sum of the values in r_n = (m_{11} + m_{21} + m_{31}) r_{0,1} + (m_{12} + m_{22} + m_{32}) r_{0,2} + (m_{13} + m_{23} + m_{33}) r_{0,3}.
    > Since M is a stochastic matrix, the sum of each column of M is equal to 1, i.e., m_{1j} + m_{2j} + m_{3j} = 1 for j = 1, 2, 3.
    > Thus the sum of the values in r_n = r_{0,1} + r_{0,2} + r_{0,3}, which is the sum of the values in r_0.

    延伸真题：带阻尼的版本 $\mathbf{r}_n=0.8M\mathbf{r}_0+\mathbf{c}$（$\mathbf{c}=(0.2,0.2,0.2)^T$）在和为 3 时同样保持和为 3，见 [历年 Final 2020 Q9](../papers/final-2020.md#q9) 的 (d) 小题。

!!! warning "易错点"
    - 用的是**列和 = 1**，不是行和（上题 x 那一行是 $0+1+0.5=1.5$）。
    - 必须写出 “each column of the stochastic matrix sums to 1”，并用题目记号 $r_{0,i}$、$r_{n,i}$、$m_{ij}$ 逐项写开，这是得分点。

## Spider Trap（蜘蛛陷阱） { #sec-1-spider-trap }

### Microsoft 改成只链接自己 { #s24 }
<span id="s25"></span>

![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

??? abstract "查看第 24–25 页原图（逐步展示）"
    ![L14 Slide 24](../assets/slides/L14/s024.jpg){ .slide loading=lazy }
    ![L14 Slide 25](../assets/slides/L14/s025.jpg){ .slide loading=lazy }

“Microsoft decides to link only to itself”：删掉 MS → A，MS 加自环，只有 **MS 列**改变：

$$
M_{\text{old}}=\begin{bmatrix}0.5&0&0.5\\0&0&0.5\\0.5&1&0\end{bmatrix}\quad\Longrightarrow\quad M_{\text{new}}=\begin{bmatrix}0.5&0&0.5\\0&1&0.5\\0.5&0&0\end{bmatrix}
$$

每列之和仍为 1，总和守恒仍成立。

### 迭代结果：Microsoft 吸走全部重要性 { #s26 }

![L14 Slide 26](../assets/slides/L14/s026.jpg){ .slide loading=lazy }

仍用 $r=Mr$。“Microsoft (MS) is happy. It is the most important now. Others is not happy.”

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow r(MS)+0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)
\end{aligned}
$$

!!! example "逐列计算"
    | Iteration | N $=0.5N+0.5A$ | MS $=MS+0.5A$ | A $=0.5N$ | 和 |
    |---|---|---|---|---|
    | 1 | 1 | 1 | 1 | 3 |
    | 2 | $0.5+0.5=1$ | $1+0.5=1.5$ | $0.5$ | 3 |
    | 3 | $0.5+0.25=0.75$ | $1.5+0.25=1.75$ | $0.5$ | 3 |
    | 4 | $0.375+0.25=0.625$ | $1.75+0.25=2$ | $0.375$ | 3 |
    | 5 | $0.3125+0.1875=0.5$ | $2+0.1875=2.188$ | $0.3125$ | 3 |
    | … | … | … | … | 3 |
    | 40 | ≈ 0 | ≈ 3 | ≈ 0 | 3 |

MS **只进不出**。精确解：$r(MS)=r(MS)+0.5r(A)\Rightarrow r(A)=0$；$r(A)=0.5r(N)\Rightarrow r(N)=0$；由总和 3 得 $r(MS)=3$，极限 **(0, 3, 0)**。

### Spider trap 的定义 { #s27 }

![L14 Slide 27](../assets/slides/L14/s027.jpg){ .slide loading=lazy }

- “**Spider trap**: a group of one or more pages that have no links out of the group will eventually accumulate all the importance of the web.”
- “Microsoft has become a spider trap.” “How to solve it?”

**判断**：找网页集合 $S$，使 $S$ 中所有出链都落在 $S$ 内（组内互链、自环都可以），组外 PageRank 趋于 0。

- 右图：$\{MS\}$ 是 spider trap。
- 左图：任一真子集都有指向组外的链接（$\{MS\}$ 有 MS → A，$\{N,A\}$ 有 A → MS，$\{MS,A\}$ 有 A → N），没有 spider trap。
- 多网页：若 Q ⇄ S 且都不链接其他网页，$\{Q,S\}$ 是 spider trap（历年 HW3 Q8）。

!!! tip "考点"
    - “Is there any spider trap? If yes, give the set of pages that form it.”
    - “Site x would like to become a spider trap. List the operations x has to do.”（2020 Final Q9(c)）：仿照 MS，x **删除所有指向其他网页的链接**，只保留 / 加上指向自己的链接（自环）。
    - *A spider trap is a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web.*

!!! warning "易错点"
    - Spider trap 是“**组外**没有出链”，组内可以有链接。

---

## 解决 Spider Trap：r = 0.8Mr + c { #sec-1-pagerank-taxation }

### 带“税”的 PageRank 公式 { #s28 }

![L14 Slide 28](../assets/slides/L14/s028.jpg){ .slide loading=lazy }

$$
r=0.8\times Mr+c,\qquad c=\begin{bmatrix}0.2\\0.2\\0.2\end{bmatrix}
$$

随机冲浪者以概率 **0.8** 点出链（$0.8\times Mr$），以概率 **0.2** 随机跳到任一网页（$c$）。总重要性 3 中每轮 $0.2\times3=0.6$ 被“收税”(taxation)，平均分给 3 个网页，各 0.2；陷阱不能再独占。

**总和仍为 3**（2020 Final Q9(d)）：设 $r_n=0.8Mr_0+c$，$\sum_j r_{0,j}=3$，

$$
\begin{aligned}
\sum_{i=1}^{3}r_{n,i}&=\sum_{i=1}^{3}\Big(0.8\sum_{j=1}^{3}m_{ij}r_{0,j}+0.2\Big)\\
&=0.8\sum_{j=1}^{3}\Big(\sum_{i=1}^{3}m_{ij}\Big)r_{0,j}+3\times0.2\\
&=0.8\sum_{j=1}^{3}r_{0,j}+0.6=0.8\times3+0.6=3
\end{aligned}
$$

!!! tip "考点"
    - 历年 HW3 Q8：“What equation will be solved to decide on the ranking, taking into consideration the possibility of the spider trap problem?” 答 $r=0.8Mr+c$，$c=(0.2,0.2,\dots,0.2)^T$，$M$ 是随机矩阵，再展开成每个网页一条方程。
    - 2020 Final Q9(d)：证明总和保持为 3，关键理由 *each column of M sums to 1*。

!!! warning "易错点"
    - $c$ 是**向量**，分量各 0.2，加总 **0.6**。
    - 0.8 只乘 $Mr$，不是 $0.8(Mr+c)$。

### 新公式的迭代结果 { #s29 }

![L14 Slide 29](../assets/slides/L14/s029.jpg){ .slide loading=lazy }

“We have a more reasonable distribution of importance than before.”（$M$ 为 spider trap 情形。）

!!! example "逐列计算"
    先算 $Mr$（N $=0.5N+0.5A$，MS $=MS+0.5A$，A $=0.5N$），再 ×0.8 + 0.2。

    **Iteration 2**：$Mr_1=(1,\ 1.5,\ 0.5)$ → $\times0.8=(0.8,\ 1.2,\ 0.4)$ → $+0.2$ = **(1.0, 1.4, 0.6)**

    **Iteration 3**：$Mr_2=(0.5+0.3,\ 1.4+0.3,\ 0.5)=(0.8,\ 1.7,\ 0.5)$ → $\times0.8=(0.64,\ 1.36,\ 0.40)$ → **(0.84, 1.56, 0.60)**

    **Iteration 4**：$Mr_3=(0.42+0.30,\ 1.56+0.30,\ 0.42)=(0.72,\ 1.86,\ 0.42)$ → $\times0.8=(0.576,\ 1.488,\ 0.336)$ → **(0.776, 1.688, 0.536)**

    **Iteration 5**：$Mr_4=(0.388+0.268,\ 1.688+0.268,\ 0.388)=(0.656,\ 1.956,\ 0.388)$ → $\times0.8=(0.5248,\ 1.5648,\ 0.3104)$ → **(0.725, 1.765, 0.510)**

    每列之和都是 3。

| Iteration | 1 | 2 | 3 | 4 | 5 | … | 20 |
|---|---|---|---|---|---|---|---|
| N | 1 | 1 | 0.84 | 0.776 | 0.725 | … | 0.636 |
| MS | 1 | 1.4 | 1.56 | 1.688 | 1.765 | … | 1.909 |
| A | 1 | 0.6 | 0.6 | 0.536 | 0.510 | … | 0.455 |

**精确解**：

$$
\begin{aligned}
r(N)&=0.8\big(0.5r(N)+0.5r(A)\big)+0.2=0.4r(N)+0.4r(A)+0.2\\
r(MS)&=0.8\big(r(MS)+0.5r(A)\big)+0.2=0.8r(MS)+0.4r(A)+0.2\\
r(A)&=0.8\big(0.5r(N)\big)+0.2=0.4r(N)+0.2
\end{aligned}
$$

第三式代入第一式：$0.6r(N)=0.16r(N)+0.28\Rightarrow r(N)=\frac{7}{11}\approx0.636$；$r(A)=0.4\times\frac{7}{11}+0.2=\frac{5}{11}\approx0.455$；由第二式 $0.2r(MS)=\frac{4.2}{11}\Rightarrow r(MS)=\frac{21}{11}\approx1.909$。和 $=\frac{33}{11}=3$。

与 $r=Mr$ 不同，此方程组**有唯一解**，无需总和约束。排序：MS > N > A，N、A 不再是 0。

| 方法 | N | MS | A |
|---|---|---|---|
| 原图，$r=Mr$（[r = Mr 的迭代](#s23)） | 1.2 | 0.6 | 1.2 |
| MS 成为陷阱，$r=Mr$（[迭代结果：Microsoft 吸走全部重要性](#s26)） | 0 | 3 | 0 |
| MS 成为陷阱，$r=0.8Mr+c$ | 0.636 | 1.909 | 0.455 |

!!! tip "考点"
    带 spider trap 的图：写 $r=0.8Mr+c$ 的方程，迭代几轮或解出收敛值，再排序。手算：先写 $Mr$ 各分量，再 ×0.8 + 0.2；解方程先用未知数少的式子（如 A 式）代入消元。

---

### ✍️ 练习 · 历年作业 HW3 Q8 · PageRank 与 spider trap；HITS 的 root set 与 base set { #PHW3-Q8 }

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
    **Part (a) 思路**：按 [随机矩阵 (Stochastic matrix)](#s22) 构造随机矩阵（列 = 出发页），按 [Spider trap 的定义](#s27) 找 spider trap，按 [带“税”的 PageRank 公式](#s28)–[新公式的迭代结果](#s29) 用 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$ 迭代求排名。

    ```text
    P ⇄ R
        │
        ↓
    Q ⇄ S
    ```

    **Step 1：(a)(i) 随机矩阵**

    | 出发页 | 出链 | 该列 |
    |---|---|---|
    | P | R | R 行填 1 |
    | Q | S | S 行填 1 |
    | R | P, S | P、S 行各填 0.5 |
    | S | Q | Q 行填 1 |

    $$
    M=\begin{array}{c|cccc}
     & P & Q & R & S\\ \hline
    P & 0 & 0 & 0.5 & 0\\
    Q & 0 & 0 & 0 & 1\\
    R & 1 & 0 & 0 & 0\\
    S & 0 & 1 & 0.5 & 0
    \end{array}
    $$

    **Step 2：(a)(ii) spider trap**

    {Q, S}：Q 只指向 S，S 只指向 Q，没有链接离开这个组，而 R → S 还会不断把重要度送进来。所以 **Yes，spider trap 是 {Q, S}**。（{P, R} 不是，因为 R 有一条链接指向组外的 S。）

    **Step 3：(a)(iii) 要解的方程**

    为了避免 spider trap 吸走全部重要度，课件 [带“税”的 PageRank 公式](#s28) 用 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$，$\mathbf{c}$ 的每个分量是 0.2：

    $$
    \begin{bmatrix}P\\Q\\R\\S\end{bmatrix} = 0.8\begin{bmatrix}0&0&0.5&0\\0&0&0&1\\1&0&0&0\\0&1&0.5&0\end{bmatrix}\begin{bmatrix}P\\Q\\R\\S\end{bmatrix} + \begin{bmatrix}0.2\\0.2\\0.2\\0.2\end{bmatrix}
    $$

    **Step 4：(a)(iv) 迭代求排名**

    按行展开：

    $$
    \begin{aligned}
    P' &= 0.8\times0.5R+0.2=0.4R+0.2\\
    Q' &= 0.8S+0.2\\
    R' &= 0.8P+0.2\\
    S' &= 0.8(Q+0.5R)+0.2
    \end{aligned}
    $$

    从 $(1,1,1,1)$ 开始：

    - 第 2 列：$P=0.4+0.2=0.6$，$Q=0.8+0.2=1.0$，$R=0.8+0.2=1.0$，$S=0.8\times1.5+0.2=1.4$
    - 第 3 列：$P=0.4\times1+0.2=0.6$，$Q=0.8\times1.4+0.2=1.32$，$R=0.8\times0.6+0.2=0.68$，$S=0.8\times(1+0.5)+0.2=1.4$
    - 第 4 列：$P=0.4\times0.68+0.2=0.472$，$Q=0.8\times1.4+0.2=1.32$，$R=0.8\times0.6+0.2=0.68$，$S=0.8\times(1.32+0.34)+0.2=1.528$

    官方解答的表：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | … | 13 |
    |---|---|---|---|---|---|---|---|---|---|
    | P | 1 | 0.6 | 0.6 | 0.47 | 0.47 | 0.43 | 0.43 | … | 0.41 |
    | Q | 1 | 1.0 | 1.32 | 1.32 | 1.42 | 1.42 | 1.46 | … | 1.47 |
    | R | 1 | 1.0 | 0.68 | 0.68 | 0.58 | 0.58 | 0.54 | … | 0.53 |
    | S | 1 | 1.4 | 1.4 | 1.53 | 1.53 | 1.57 | 1.57 | … | 1.59 |

    由于图里都是 2-环（P⇄R、Q⇄S），每个值每隔一轮才变一次。最后 S > Q > R > P，**ranking 为 S, Q, R, P**。

    也可直接解方程组：由 $P=0.4R+0.2$ 与 $R=0.8P+0.2$ 得 $P=7/17\approx0.41$，$R=9/17\approx0.53$；再由 $Q=0.8S+0.2$ 与 $S=0.8Q+0.4R+0.2$ 得 $S=27/17\approx1.59$，$Q=25/17\approx1.47$。四者之和 $=68/17=4$，与迭代结果一致。

    **Part (b) 思路**：按 [采样：root set → link pages → base set](#s9) 的 Sampling Step。

    **Step 5：(b)(i) root set**

    包含查询词（“Raymond” 或 “Wong”，含其一即可）的网页：

    - 含 “Raymond”：w3 (Raymond Lee)、w7 (Raymond Wong)
    - 含 “Wong”：w6 (Jason Wong)、w7 (Raymond Wong)、w8 (Libin Wong)、w12 (Tianwen Wong)

    **Root set = {w3, w6, w7, w8, w12}**

    **Step 6：(b)(ii) base set**

    找 link pages（和根集直接相连，两个方向都算）：

    - 根集指向的：w3 → w2，w6 → w9，w8 → w9，w7 → w10
    - 指向根集的：w10 → w7

    link pages = {w2, w9, w10}。w4、w5（Lady Gaga → Chi Wing）和根集没有任何链接；w1、w11 没有链接。w12 虽然没有链接，但它本身在根集里。

    **Base set = {w2, w3, w6, w7, w8, w9, w10, w12}**

    **最终答案**

    - (a)(i) 随机矩阵如上；(ii) Yes，spider trap 为 {Q, S}；(iii) $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$，$\mathbf{c}=(0.2,0.2,0.2,0.2)^T$；(iv) ranking：**S, Q, R, P**。
    - (b)(i) root set：w3, w6, w7, w8, w12；(ii) base set：w2, w3, w6, w7, w8, w9, w10, w12。

    **考场标准答法（English）**

    > (a)(i) The stochastic matrix (column = source page, row = destination page; order P, Q, R, S) is M = [[0, 0, 0.5, 0], [0, 0, 0, 1], [1, 0, 0, 0], [0, 1, 0.5, 0]].
    > (ii) Yes. The spider trap corresponds to the set {Q, S}, since Q and S only point to each other and there is no link out of this group.
    > (iii) r = 0.8Mr + c, where c = (0.2, 0.2, 0.2, 0.2)ᵀ.
    > (iv) Iterating from r = (1, 1, 1, 1)ᵀ, r converges to about (P, Q, R, S) = (0.41, 1.47, 0.53, 1.59). So the ranking is S, Q, R, P.
    > (b)(i) The root set (webpages containing the query terms) is {w3, w6, w7, w8, w12}.
    > (ii) The base set (the root set together with the pages pointed to by, or pointing to, some page in the root set) is {w2, w3, w6, w7, w8, w9, w10, w12}.

!!! warning "易错点"
    - **随机矩阵按列填**：R 有两条出链（P 和 S），所以 R 那一列是两个 0.5。
    - spider trap 要写成**网页集合** {Q, S}，并说明“没有链接指向组外”。
    - (iii) 要写课件上的 $0.8M\mathbf{r}+\mathbf{c}$，不要换成其他阻尼系数（题目特意要求 “use the equation taught in the lecture”）。
    - **Root set 用“或”**：只含 “Wong” 的 w6、w8、w12 和只含 “Raymond” 的 w3 都算，不是只有同时含两个词的 w7。
    - **Base set 只扩展一步**，并且两个方向都算：w10 既被 w7 指向、又指向 w7；w2、w9 是被根集指向的。没有链接的 w12 仍在 base set 中，因为它在 root set 里。

## 本章知识点速查 { #summary }

**一、核心公式表**

| 内容 | 公式 / 规则 |
|---|---|
| HITS 定义 | $a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$ |
| 邻接矩阵 | $M_{ij}=1$ 当且仅当 $i\to j$（行 = from） |
| HITS 迭代 | $h=Ma$，$a=M^Th$ ⇒ $h=MM^Th$，$a=M^TMa$；每轮归一化到和 = 网页数 |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from），每列和为 1 |
| PageRank | $r=Mr$，初值 $(1,1,1)^T$，总和保持为 3 |
| 带 taxation | $r=0.8Mr+c$，$c=(0.2,0.2,0.2)^T$，总和 $0.8\times3+0.6=3$ |

**二、课件例子的答案**

| 例子 | N | MS | A |
|---|---|---|---|
| HITS hub | 1.5 | 0.402 | 1.098 |
| HITS authority | 1.098 | 1.098 | 0.804 |
| hub + authority | 2.598 | 1.500 | 1.902 |
| PageRank $r=Mr$ | 1.2 | 0.6 | 1.2 |
| spider trap $r=Mr$ | 0 | 3 | 0 |
| spider trap $r=0.8Mr+c$ | 7/11 ≈ 0.636 | 21/11 ≈ 1.909 | 5/11 ≈ 0.455 |

**三、算法步骤清单**

```text
HITS
Step 1 Sampling:
  root set   = pages containing the query terms
  link pages = pages linking to a root page, or linked from a root page (one hop only)
  base set   = root set ∪ link pages
Step 2 Iteration (on the base set):
  1. adjacency matrix M (row = from, column = to); compute MM^T, M^T M
  2. h = a = (1, ..., 1)
  3. repeat h <- MM^T h ; a <- M^T M a ; scale each to sum n, until convergence
  4. rank by hub, by authority, or by hub + authority

PageRank
  1. stochastic matrix M: column j = out-links of page j, each 1/out-degree(j)
  2. from r = (1, ..., 1), repeat r <- M r (or r <- 0.8 M r + c) until convergence
     (or solve r = Mr with sum(r) = n; r = 0.8Mr + c directly)
  3. rank pages in descending order of r
```

**四、关键英文定义**

- *A good authority has many edges from good hubs; a good hub has many outgoing edges to good authorities.*
- *Root set: all webpages that contain the query terms. Link pages: pages with a hyperlink to some page in the root set, or pages that some page in the root set links to. Base set: all pages found.*
- *Disadvantage of HITS: there are two concepts (hubs and authorities), so we do not know which one is more important for ranking. PageRank involves only one concept.*
- *Stochastic matrix: entry $(i,j)$ is $1/\text{out-degree}(j)$ if page $j$ links to page $i$, otherwise 0; each column sums to 1.*
- *Spider trap: a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web. Solution: $r=0.8Mr+c$.*

**五、常见陷阱**

1. 邻接矩阵**行 = from**，随机矩阵**列 = from**。
2. hub 用 $MM^T$，authority 用 $M^TM$；归一化到“**和 = 网页数**”。
3. Iteration 1 = 初始值；要迭代到收敛，有入链的网页也可能收敛到 0（2026 HW3 Q4）。
4. $r=Mr$ 要加“总和 = 网页数”才有唯一解；$r=0.8Mr+c$ 本身唯一。
5. 总和守恒证明靠**每列之和为 1**；$c$ 分量和为 0.6。
6. HITS 例子的图有 N → MS，PageRank 例子没有。
7. 课件 $r=Mr$ 表标为 Iteration 5 的列实为第 6 次，真正第 5 列是 (1.25, 0.6875, 1.0625)。
8. Spider trap 是“组外没有出链”，可以是多个网页。
