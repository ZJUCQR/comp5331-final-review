# L15 · Web 数据库 (Web Databases)

!!! abstract "历年 Final 考到本章"
    [2020 Q9(a)](../papers/final-2020.md#q9a) · [2020 Q9(b)](../papers/final-2020.md#q9b) · [2020 Q9(c)](../papers/final-2020.md#q9c) · [2020 Q9(d)](../papers/final-2020.md#q9d) · [2022 Q7(a)-(d)](../papers/final-2022.md#q7a)

## 本章导学 { #intro }

**问题**：搜索 “Raymond Wong” 约有 35.4 万个网页包含关键词，怎么排序？利用**超链接 (hyperlink)** 做**链接分析 (link analysis)**：网页 A 链接 B 相当于 A 给 B “投一票”，被很多（重要的）网页链接的网页更重要。两种算法：

1. **HITS 算法**：每个网页有两个分数，**hub（枢纽）权重**和 **authority（权威）权重**，二者互相加强。先从查询词“采样”出一个小网页集合 (base set)，再用矩阵迭代求出两个分数。
2. **PageRank 算法**（Google）：每个网页只有一个分数，用随机矩阵 (stochastic matrix) 迭代 $r=Mr$。**spider trap（蜘蛛陷阱）**会吸走全部重要性，解决办法是改用 $r=0.8Mr+c$。

**常考题型**（几乎每年都有计算题）：

- **HITS 计算**：小图 → 邻接矩阵 → $MM^T$、$M^TM$ → 迭代出归一化的 hub / authority → 按 hub + authority 排序（2026 HW3 Q4、历年 HW3 Q9、EX11 Q1）。
- **HITS 采样**：判断 root set、link pages、base set（历年 HW3 Q8(b)、2026 板书 11 Nov）。
- **PageRank**：写随机矩阵，判断 spider trap，写带 0.8 的更新方程，**证明迭代后各分量之和仍为 3**（2020 Final Q9、2022 Final Q7(a)、历年 HW3 Q8、EX11 Q2、2026 课堂练习 11 Nov）。

---

## HITS 算法：Hub 与 Authority { #sec-1-hits-hub-authority }

### HITS 给 hubs 和 authorities 排序 { #s5 }

![L15 Slide 5](../assets/slides/L15/s005.jpg){ .slide loading=lazy }

“HITS is a ranking algorithm which ranks ‘hubs’ and ‘authorities’.” 同时给出两种角色的排名：

- **Authority（权威页）**：内容本身权威、**被很多网页链接**的页面。
- **Hub（枢纽页 / 导航页）**：自己的内容不一定多，但**链接到很多权威页**。

### 每个网页有两个权重 { #s6 }

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

!!! note "前置知识：有向图 (directed graph)"
    - Web 图：节点 = 网页，边 = 超链接。$u\to v$ 表示“网页 $u$ 里有一个指向网页 $v$ 的链接”。
    - 指向 $v$ 的边叫**入边 (incoming edge)**，从 $v$ 指出的边叫**出边 (outgoing edge)**；出边条数 = **出度 (out-degree)**，入边条数 = **入度 (in-degree)**。
    - **自环 (self-loop)** $v\to v$ 也算一条出边、一条入边（本章 Netscape 有自环）。

“Each page has two weights: 1. Authority weight $a(v)$；2. Hub weight $h(v)$”。Authority：很多入边指向 $v$；Hub：$v$ 有很多出边。每个网页**同时**拥有 $a(v)$ 和 $h(v)$，可以两个都高或都低。

### Hub 与 authority 互相定义 { #s7 }

![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

- “**A good authority has many edges from good hubs**”：好的权威页会被很多好的 hub 链接。
- “**A good hub has many outgoing edges to good authorities**”：好的 hub 会链接到很多好的权威页。

$$
a(v)=\sum_{u\to v}h(u),\qquad h(v)=\sum_{v\to u}a(u)
$$

**为什么要迭代？** 两个定义互相循环（算 $a$ 要用 $h$，算 $h$ 要用 $a$），只能先给所有网页初值（课件全是 1），反复更新到数值稳定（[邻接矩阵 M 与 h = Ma](#s12)）。这种“互相加强 (mutual reinforcement)”是 HITS 的核心思想。

!!! tip "考点"
    简答题可能问 “What is a hub / an authority in HITS?”，标准答法：

    - *A good authority is a page that is pointed to by many good hubs: $a(v)=\sum_{u\to v}h(u)$.*
    - *A good hub is a page that points to many good authorities: $h(v)=\sum_{v\to u}a(u)$.*

!!! warning "易错点"
    - authority 看**入边**，加的是源网页的 **hub** 值；hub 看**出边**，加的是目标网页的 **authority** 值。很多人把这两个对调。
    - 只有在第一轮、所有值都是 1 的时候，$a(v)$ 才恰好等于入度、$h(v)$ 才恰好等于出度。之后加的是带权重的值，不是边数。

---

## HITS Step 1：采样 (Sampling Step) { #sec-1-hits-sampling-step }

### HITS 的两大步骤 { #s8 }

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

“HITS involves two major steps”：**Step 1: Sampling Step（采样）**；**Step 2: Iteration Step（迭代）**。

先采样是因为全 Web 太大且大部分网页与查询无关，只在一小批相关网页上迭代。所以 HITS **依赖查询**：每来一个查询都要重新采样、重新迭代。

### 采样：root set → link pages → base set { #s9 }

![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

“Given a user query with several terms, collect a set of pages that are very relevant – called the **base set**.” 找 base set 分三步：

1. 取回**所有包含查询词的网页**，叫 **root set（根集）**。
2. 找 **link pages（链接页）**：有超链接**指向** root set 中某网页的网页，**或者**被 root set 中某网页**指向**的网页。
3. “All pages found form the base set”：base set = root set ∪ link pages。

用集合写就是：

$$
\text{base set}=\text{root set}\cup\{p : p\to q\text{ or }q\to p\text{ for some }q\in\text{root set}\}
$$

**为什么要加 link pages？** 好的 authority 不一定包含查询词，但很多包含查询词的网页会链接到它；把和 root set **相邻一跳**的网页加进来，就能收进这类网页。

!!! tip "考点"
    给出网页内容、查询词和链接，要求写出 root set、link pages、base set，再用 base set 内部的链接建邻接矩阵做 Step 2。英文答法：

    - *Root set: all pages containing the query terms.*
    - *Link pages: pages that have a hyperlink to some page in the root set, or pages that some page in the root set links to.*
    - *Base set = root set ∪ link pages.*

!!! warning "易错点"
    - 扩展**只走一跳**，而且必须和 **root set** 直接相连。和 link page 相连的网页（例中的 Taylor Swift）不算。
    - 两个方向都要看：指向 root 页的、被 root 页指向的，都是 link pages。
    - root set 只需包含**任一**查询词（板书例子中只含一个词的网页也算）。

---

!!! quote "2026 课上老师补充（11 Nov）"
    Sampling Step 例子：查询词 $t_1$ = “Raymond”，$t_2$ = “Wong”。7 个网页，链接：Peter Wong → Black Pink；UST → Raymond Chen，UST → Raymond Wong；Raymond Wong → Lady Gaga；Lady Gaga → Taylor Swift。

    | 网页 | 含有的查询词 | 归属 |
    |---|---|---|
    | Peter Wong | “Wong” | **root set** |
    | Raymond Chen | “Raymond” | **root set** |
    | Raymond Wong | “Raymond”、“Wong” | **root set** |
    | Black Pink | 无（被 Peter Wong 指向） | **link pages** |
    | UST | 无（指向 Raymond Chen 和 Raymond Wong） | **link pages** |
    | Lady Gaga | 无（被 Raymond Wong 指向） | **link pages** |
    | Taylor Swift | 无（只被 Lady Gaga 指向） | 不在 base set 里 |

    - **Root set**：只含**一个**查询词也算（Peter Wong、Raymond Chen）。
    - **Link pages**：和根集**直接相连**，两个方向都算（Black Pink、Lady Gaga 被根集指向；UST 指向根集）。
    - **Base set** = root set ∪ link pages = {Peter Wong, Raymond Chen, Raymond Wong, Black Pink, UST, Lady Gaga}。
    - **Taylor Swift 不在 base set**：只和 link page Lady Gaga 相连，与根集隔两步；扩展只走**一步**。之后 Iteration Step 只在 base set 上建邻接矩阵迭代。同类题见 [历年作业 HW3 Q8(b)](#PHW3-Q8)。

## HITS Step 2：迭代 (Iteration Step) { #sec-1-hits-iteration-step }

### 迭代步骤的目标 { #s11 }

![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }

“**Goal:** to find the base pages that are good hubs and good authorities.” 迭代只在 base set 上进行，即把 [Hub 与 authority 互相定义](#s7) 的两个循环公式解出来。下面用 3 个网页的例子演示。

### 邻接矩阵 M 与 h = Ma { #s12 }

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

**例子**：3 个网页 N = Netscape，MS = Microsoft，A = Amazon.com，6 条有向边：N → N（自环）、N → MS、N → A、MS → A、A → N、A → MS。

**邻接矩阵 (adjacency matrix)**：

$$
M_{ij}=\begin{cases}1 & \text{if page } i \text{ links to page } j\\ 0 & \text{otherwise}\end{cases}
$$

**行 = 链接的出发网页，列 = 被链接的目标网页**。按 N、MS、A 的顺序：

| $M$ | N | MS | A |
|---|---|---|---|
| **N** | 1 | 1 | 1 |
| **MS** | 0 | 0 | 1 |
| **A** | 1 | 1 | 0 |

共 6 个 1，对应 6 条边。

**按 hub 公式逐个写出**（$h(v)=\sum_{v\to u}a(u)$）：

- $h(N)=a(N)+a(MS)+a(A)$：N 指向 N、MS、A；
- $h(MS)=a(A)$：MS 只指向 A；
- $h(A)=a(N)+a(MS)$：A 指向 N、MS。

!!! note "前置知识：矩阵乘向量"
    $(Mx)_i=\sum_j M_{ij}x_j$：结果第 $i$ 个数 = 矩阵第 $i$ 行与向量对应相乘再相加。例如

    $$
    \begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1x+1y+1z\\0x+0y+1z\\1x+1y+0z\end{bmatrix}=\begin{bmatrix}x+y+z\\z\\x+y\end{bmatrix}
    $$

三条式子合并成矩阵式：

$$
\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}\quad\Longrightarrow\quad h=Ma
$$

### a = M^T h { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

同一张图、同一个邻接矩阵，这次写 authority（$a(v)=\sum_{u\to v}h(u)$，即把**指向 $v$** 的网页的 hub 加起来）：

- $a(N)=h(N)+h(A)$：指向 N 的是 N（自环）和 A；
- $a(MS)=h(N)+h(A)$：指向 MS 的是 N 和 A；
- $a(A)=h(N)+h(MS)$：指向 A 的是 N 和 MS。

**转置 (transpose)**：$(M^T)_{ij}=M_{ji}$，$M$ 的第 $j$ 列变成 $M^T$ 的第 $j$ 行。

$M$ 的第 $j$ 列标出“谁指向 $j$”：N 列是 $(1,0,1)^T$，表示 N 和 A 指向 N；MS 列是 $(1,0,1)^T$；A 列是 $(1,1,0)^T$。把它们变成行，就得到

$$
\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}\quad\Longrightarrow\quad a=M^Th
$$

!!! warning "易错点"
    - hub 用 $M$（看出边，按**行**），authority 用 $M^T$（看入边，按**列**）。记法：$h=Ma$ 中 $h$ 在左边，$M$ 不转置；$a=M^Th$ 要转置。
    - 写邻接矩阵时必须**行 = from、列 = to**（课件约定），并标明行列顺序（如 N, MS, A）。行列写反，后面全错。

### 消元：h = MM^T h，a = M^T M a { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

“We have $h=Ma$, $a=M^Th$. We derive $h=MM^Th$, $a=M^TMa$.”

**推导**（代入消元）：

$$
\begin{aligned}
h&=Ma=M(M^Th)=(MM^T)h\\
a&=M^Th=M^T(Ma)=(M^TM)a
\end{aligned}
$$

用了结合律 $M(M^Th)=(MM^T)h$。

**好处**：hub 只和 hub 有关，authority 只和 authority 有关，可以**分开**迭代：

- hub：$h\leftarrow MM^Th$，反复做；
- authority：$a\leftarrow M^TMa$，反复做。

严格地说成立的是“方向不变”：$MM^Th=\lambda h$（$\lambda$ 为特征值），每乘一次数值都会放大，所以每轮要**归一化**，只保留比例。

!!! note "前置知识：矩阵乘矩阵"
    $(XY)_{ij}=\sum_k X_{ik}Y_{kj}$（$X$ 第 $i$ 行 · $Y$ 第 $j$ 列）。满足结合律，一般**不满足交换律**：$MM^T\neq M^TM$。

### 计算 M^T、MM^T、M^T M { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

四个矩阵（行列顺序 N, MS, A）：

$$
M=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix},\quad M^T=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix},\quad MM^T=\begin{bmatrix}3&1&2\\1&1&0\\2&0&2\end{bmatrix},\quad M^TM=\begin{bmatrix}2&2&1\\2&2&1\\1&1&2\end{bmatrix}
$$

!!! example "手算：逐项算 $MM^T$ 和 $M^TM$"
    **$MM^T$**：$(MM^T)_{ij}=$ $M$ 的第 $i$ 行 · $M$ 的第 $j$ 行（因为 $M^T$ 的第 $j$ 列就是 $M$ 的第 $j$ 行）。$M$ 的三行分别是 N = (1,1,1)，MS = (0,0,1)，A = (1,1,0)。

    | 位置 | 计算 | 结果 |
    |---|---|---|
    | (N,N) | $1\cdot1+1\cdot1+1\cdot1$ | 3 |
    | (N,MS) | $1\cdot0+1\cdot0+1\cdot1$ | 1 |
    | (N,A) | $1\cdot1+1\cdot1+1\cdot0$ | 2 |
    | (MS,MS) | $0+0+1\cdot1$ | 1 |
    | (MS,A) | $0\cdot1+0\cdot1+1\cdot0$ | 0 |
    | (A,A) | $1+1+0$ | 2 |

    矩阵对称，(MS,N) = 1，(A,N) = 2，(A,MS) = 0。

    **$M^TM$**：$(M^TM)_{ij}=$ $M$ 的第 $i$ 列 · $M$ 的第 $j$ 列。三列分别是 N = (1,0,1)，MS = (1,0,1)，A = (1,1,0)。

    | 位置 | 计算 | 结果 |
    |---|---|---|
    | (N,N) | $1+0+1$ | 2 |
    | (N,MS) | $1\cdot1+0\cdot0+1\cdot1$ | 2 |
    | (N,A) | $1\cdot1+0\cdot1+1\cdot0$ | 1 |
    | (MS,MS) | $1+0+1$ | 2 |
    | (MS,A) | $1+0+0$ | 1 |
    | (A,A) | $1+1+0$ | 2 |

**验算技巧**：$(MM^T)_{ij}$ = $i$ 和 $j$ **共同指向**的网页数，对角线 = 出度 (3, 1, 2)；$(M^TM)_{ij}$ = **同时指向** $i$ 和 $j$ 的网页数，对角线 = 入度 (2, 2, 2)；两者都是**对称矩阵**。

### Hub 的迭代表 { #s16 }

![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }

!!! note "前置知识：归一化与幂迭代"
    - **归一化 (normalization)**：把向量整体乘一个数，使总量等于固定值。课件规则 “The sum of all elements in the vector = 3”，即各分量之和 = 网页个数。只改总量、不改**比例**，排序只看比例。
    - **幂迭代 (power iteration)**：反复“乘矩阵 → 归一化”，向量收敛到**最大特征值**对应的特征向量（$Xv=\lambda v$）。hub 向量是 $MM^T$ 的主特征向量，authority 向量是 $M^TM$ 的主特征向量。

最终结果 Hub (N, MS, A) = (1.5, 0.402, 1.098)。**迭代规则**：

1. Iteration 1 是**初始值** $h=(1,1,1)^T$（不是“乘了一次之后”）；
2. 第 $k$ 列的未归一化值 = $MM^T\times$（第 $k-1$ 列的**归一化**值）；
3. 第 $k$ 列的归一化值 = 未归一化值 $\times\dfrac{3}{S}$，其中 $S$ 是未归一化值各分量之和。

!!! example "手算：Hub 迭代第 2–4 列"
    $MM^T$ 的三行：N = (3,1,2)，MS = (1,1,0)，A = (2,0,2)。

    **Iteration 2**：$MM^T(1,1,1)^T$ = 各行之和：N $=3+1+2=6$，MS $=1+1+0=2$，A $=2+0+2=4$ → **(6, 2, 4)**，和 = 12。归一化：$\times\frac{3}{12}$ → **(1.5, 0.5, 1)**。

    **Iteration 3**：用 (1.5, 0.5, 1)：

    - N：$3(1.5)+1(0.5)+2(1)=4.5+0.5+2=7$
    - MS：$1(1.5)+1(0.5)+0(1)=2$
    - A：$2(1.5)+0(0.5)+2(1)=3+2=5$

    → **(7, 2, 5)**，和 = 14，归一化 $\times\frac{3}{14}$ → $(1.5,\ \frac{6}{14},\ \frac{15}{14})$ = **(1.5, 0.429, 1.071)**。

    **Iteration 4**：用 (1.5, 0.4286, 1.0714)：

    - N：$4.5+0.4286+2.1429=7.0714$
    - MS：$1.5+0.4286=1.9286$
    - A：$3+2.1429=5.1429$

    → **(7.071, 1.929, 5.143)**，和 = 14.143，归一化 → **(1.5, 0.409, 1.091)**。

完整的表：

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (6, 2, 4) | 12 | (1.5, 0.5, 1) |
| 3 | (7, 2, 5) | 14 | (1.5, 0.429, 1.071) |
| 4 | (7.071, 1.929, 5.143) | 14.143 | (1.5, 0.409, 1.091) |
| 5 | (7.091, 1.909, 5.182) | 14.182 | (1.5, 0.404, 1.096) |
| 6 | (7.096, 1.904, 5.192) | 14.192 | (1.5, 0.402, 1.098) |
| 7 | (7.098, 1.902, 5.195) | 14.195 | (1.5, 0.402, 1.098) |

**收敛结果**：Hub (N, MS, A) = **(1.5, 0.402, 1.098)**。N 是最好的 hub，因为它指向全部 3 个网页；MS 只指向 A，hub 值最低。

!!! tip "考点"
    考题：给小图问 normalized hub weights。步骤：(1) 写邻接矩阵 $M$（行 = from，列 = to）；(2) 算 $MM^T$；(3) 从 $(1,\dots,1)^T$ 出发反复 $h\leftarrow MM^Th$，每轮归一化使**分量之和 = 网页数**；(4) 迭代到稳定，按要求的小数位作答。英文：*The hub vector is obtained by repeatedly computing $h=MM^Th$ and normalizing so that the sum of all elements equals the number of pages, until convergence.*

!!! warning "易错点"
    - 归一化的目标是“**和 = 网页个数**”（3 个网页就是 3，4 个网页就是 4），不是和 = 1，也不是长度 = 1。
    - 表里的 Iteration 1 是初始值，Iteration 2 才是乘了一次以后的结果。
    - 一定要迭代到收敛：有的网页即使有入链，authority 也可能收敛到 0（见 2026 HW3 Q4），只迭代几轮会得到错误的非零小数。

### Authority 的迭代表 { #s17 }

![L15 Slide 17](../assets/slides/L15/s017.jpg){ .slide loading=lazy }

同样格式，$a=M^TMa$，结果 Authority (N, MS, A) = **(1.098, 1.098, 0.804)**。初值 $(1,1,1)$，每轮乘 $M^TM$，再归一化到和为 3。

!!! example "手算：Authority 迭代第 2–3 列"
    $M^TM$ 的三行：N = (2,2,1)，MS = (2,2,1)，A = (1,1,2)。

    **Iteration 2**：各行之和：N $=5$，MS $=5$，A $=1+1+2=4$ → **(5, 5, 4)**，和 = 14，归一化 $\times\frac{3}{14}$ → $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$ = **(1.071, 1.071, 0.857)**。

    **Iteration 3**：用 $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$：

    - N：$\dfrac{2\cdot15+2\cdot15+1\cdot12}{14}=\dfrac{72}{14}=5.143$
    - MS：同 N，$5.143$
    - A：$\dfrac{15+15+2\cdot12}{14}=\dfrac{54}{14}=3.857$

    → **(5.143, 5.143, 3.857)**，和 $=\frac{198}{14}=14.143$。归一化：$\frac{72}{14}\times\frac{3}{198/14}=\frac{216}{198}=1.091$，$\frac{54\cdot3}{198}=0.818$ → **(1.091, 1.091, 0.818)**。

完整的表：

| Iteration | 未归一化 (N, MS, A) | 分量之和 | 归一化 (N, MS, A) |
|---|---|---|---|
| 1 | (1, 1, 1)（初始值） | 3 | (1, 1, 1) |
| 2 | (5, 5, 4) | 14 | (1.071, 1.071, 0.857) |
| 3 | (5.143, 5.143, 3.857) | 14.143 | (1.091, 1.091, 0.818) |
| 4 | (5.182, 5.182, 3.818) | 14.182 | (1.096, 1.096, 0.808) |
| 5 | (5.192, 5.192, 3.808) | 14.192 | (1.098, 1.098, 0.805) |
| 6 | (5.195, 5.195, 3.805) | 14.195 | (1.098, 1.098, 0.804) |
| 7 | (5.196, 5.196, 3.804) | 14.196 | (1.098, 1.098, 0.804) |

**收敛结果**：Authority (N, MS, A) = **(1.098, 1.098, 0.804)**。

- **$a(N)=a(MS)$ 始终相等**：指向 N 和指向 MS 的都是 {N, A}，$M$ 中两列相同，所以 $M^TM$ 的 N、MS 行相同。
- A 被 N 和 MS 指向，其中 MS 是最差的 hub（0.402），所以 A 的 authority 最低。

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

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

“Many ways”，排序有很多种方式：

1. “Rank in descending order of hub only”：只按 hub 值从大到小；
2. “Rank in descending order of authority only”：只按 authority 值从大到小；
3. “Rank in descending order of the value computed from both hub and authority (e.g., the sum of the hub value and the authority value)”：按一个综合两者的值排序，例如 hub + authority。

!!! example "三种排序（课件例子）"
    | 网页 | hub | authority | hub + authority |
    |---|---|---|---|
    | N | 1.5 | 1.098 | 2.598 |
    | MS | 0.402 | 1.098 | 1.500 |
    | A | 1.098 | 0.804 | 1.902 |

    - 只按 hub：N (1.5) > A (1.098) > MS (0.402)
    - 只按 authority：N = MS (1.098) > A (0.804)，N 和 MS **并列**
    - 按 hub + authority：N (2.598) > A (1.902) > MS (1.500)

!!! tip "考点"
    标准问法：“Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores. (If there are any ties, rank the sites according to the alphabetical order.)” 用**收敛后的归一化** hub 与 authority 相加，从大到小排；并列按题目规则（如字母序）。

!!! warning "易错点"
    - 要用**归一化**后的值相加，不要用未归一化的值。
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

    !!! info "直观理解：为什么 D 的 authority、C 的 hub 最后都是 0？"
        C↔D 小环“互相捧”的增长速度（每轮约乘 1）比 A→{B, C} 这一块（每轮约乘 2.618）慢，每次归一化后份额被压小一截，D 的 authority 每轮约缩小为 $1/2.618$，最终趋于 0。所以**必须迭代到收敛**。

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

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

- **Disadvantage of HITS**：“Since there are two concepts, namely hubs and authorities, we do not know which concept is more important for ranking.”（[How to Rank](#s18) 的三种排法结果不同。）
- **Advantage of PageRank**：“PageRank involves only one concept for ranking.”

!!! tip "考点"
    简答题 “What is the disadvantage of HITS compared with PageRank?”：*HITS has two concepts (hubs and authorities), so we do not know which one is more important for ranking; PageRank involves only one concept for ranking.*

### PageRank 用随机方法 (Stochastic approach) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

“PageRank Algorithm makes use of **Stochastic approach** to rank the pages.”

!!! note "前置知识：随机游走 (random walk)"
    - **随机冲浪者 (random surfer)**：每一步从当前网页的所有出链中**等概率**随机点一个（2 个出链各 $1/2$，1 个出链概率 1）。
    - 走很久以后停在各网页的**长期概率**反映网页重要性，PageRank 就是这个长期概率（课件把总和放大到网页个数 3，而不是 1）。

### 随机矩阵 (Stochastic matrix) { #s22 }

![L15 Slide 22](../assets/slides/L15/s022.jpg){ .slide loading=lazy }

**例子**：仍是 N、MS、A，但**和 HITS 的图不同**（没有 N → MS），共 5 条边：

| 网页 | 出链 | 出度 |
|---|---|---|
| N | N → N（自环），N → A | 2 |
| MS | MS → A | 1 |
| A | A → N，A → MS | 2 |

**随机矩阵的定义**：

$$
M_{ij}=\begin{cases}\dfrac{1}{\text{out-degree}(j)} & \text{if page } j \text{ links to page } i\\ 0 & \text{otherwise}\end{cases}
$$

**列 = 出发网页 $j$，行 = 目标网页 $i$**。$M_{ij}$ 是随机冲浪者“从 $j$ 走到 $i$ 的概率”。

!!! example "手算：按列构造随机矩阵"
    - **N 列**：N 有 2 个出链（N、A），各得 $1/2$ → N 行 0.5，MS 行 0，A 行 0.5；
    - **MS 列**：MS 只有 1 个出链（A）→ A 行 1，其余 0；
    - **A 列**：A 有 2 个出链（N、MS），各得 $1/2$ → N 行 0.5，MS 行 0.5，A 行 0。

    | $M$（行 = to，列 = from） | N | MS | A |
    |---|---|---|---|
    | **N** | 0.5 | 0 | 0.5 |
    | **MS** | 0 | 0 | 0.5 |
    | **A** | 0.5 | 1 | 0 |

    检查：每一**列**之和都是 1。

!!! note "前置知识：列随机矩阵 (column-stochastic matrix)"
    所有元素非负、且**每一列之和为 1**（第 $j$ 列是从 $j$ 出发的概率分布）。**行和没有要求**（如 MS 行和 0.5，A 行和 1.5）。随机矩阵 = **邻接矩阵的转置**，再把每列除以出发网页的出度。

!!! warning "易错点：两个 “M” 不是同一种矩阵"
    | | HITS 的 $M$（[邻接矩阵 M 与 h = Ma](#s12)） | PageRank 的 $M$（本页） |
    |---|---|---|
    | 名称 | adjacency matrix | stochastic matrix |
    | 元素 | 0 或 1 | $1/\text{out-degree}$ |
    | 方向 | **行** = from，列 = to | **列** = from，行 = to |
    | 求和性质 | 行和 = 出度 | **列和 = 1** |

    考试常同时问 adjacency matrix 和 stochastic matrix（如 2020 Final Q9(a)(b)），按各自约定写，并标出行列顺序。

### r = Mr 的迭代 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

公式 **$r=Mr$**（$M$ 为上一页随机矩阵），从 $(1,1,1)$ 迭代到第 33 次。

**含义**：$r_i\leftarrow\sum_j M_{ij}r_j=\sum_{j\to i}\dfrac{r_j}{\text{out-degree}(j)}$。每个网页把当前重要性**平均分给**它链接的网页，新值 = 收到的份额之和：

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
    课件标为 Iteration 5 的那一列 (1.156, 0.531, 1.313) 其实是**第 6 次**迭代；真正的第 5 列是 **(1.25, 0.6875, 1.0625)**。第 1–4 列和第 33 列正确。考试按正确的迭代顺序写。

**收敛值的精确解**：在 $r=Mr$ 中令新旧值相等：

- 由 N 式：$r(N)=0.5r(N)+0.5r(A)\Rightarrow r(N)=r(A)$；
- 由 MS 式：$r(MS)=0.5r(A)$；
- A 式 $r(A)=0.5r(N)+r(MS)=0.5r(A)+0.5r(A)$ 自动成立，提供不了新信息；
- 加上总和约束 $r(N)+r(MS)+r(A)=3$：$r(A)+0.5r(A)+r(A)=2.5r(A)=3\Rightarrow r(A)=1.2$。

所以 **$r=(1.2,\ 0.6,\ 1.2)$**，与第 33 列一致。MS 只被 A 指向且只拿到 A 的一半，所以分数最低（0.6），“Microsoft is quite upset”。

**为什么每一列的和永远是 3？** 因为 $M$ 每列之和为 1，迭代总量守恒（证明见下方 [11 Nov 练习](#EX26-11Nov-2)），所以 PageRank **不需要**像 HITS 那样每轮归一化。

!!! tip "考点"
    - 计算题：给图 → 写随机矩阵 → 从 $(1,1,1)$ 迭代 $r=Mr$ 若干轮，或直接解方程组 $r=Mr$ 加上 $\sum r=n$。
    - 证明题：“Prove that the sum of the values in $r_n$ equals the sum of the values in $r_0$.” 关键一句：*Each column of the stochastic matrix sums to 1.* 然后按列归并。
    - 英文描述：*Each page distributes its PageRank equally among the pages it links to; a page's new PageRank is the sum of the shares it receives.*

!!! warning "易错点"
    - 只解 $r=Mr$ 会有无穷多组解（任何倍数都满足），必须加上“总和 = 网页数”这个条件才能定出唯一值。
    - 证明时是按**列**求和（列和 = 1），不是按行。行和不一定是 1。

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

![L15 Slide 25](../assets/slides/L15/s025.jpg){ .slide loading=lazy }

??? abstract "查看第 24–25 页原图（逐步展示）"
    ![L15 Slide 24](../assets/slides/L15/s024.jpg){ .slide loading=lazy }
    ![L15 Slide 25](../assets/slides/L15/s025.jpg){ .slide loading=lazy }

**第 24 页**（原随机矩阵）：

$$
M_{\text{old}}=\begin{bmatrix}0.5&0&0.5\\0&0&0.5\\0.5&1&0\end{bmatrix}
$$

**第 25 页**：“Microsoft decides to link only to itself”：删掉 MS → A，MS 加自环。随机矩阵只有 **MS 列**改变：

| | N | MS（旧 → 新） | A |
|---|---|---|---|
| **N** | 0.5 | 0 → 0 | 0.5 |
| **MS** | 0 | 0 → **1** | 0.5 |
| **A** | 0.5 | 1 → **0** | 0 |

$$
M_{\text{new}}=\begin{bmatrix}0.5&0&0.5\\0&1&0.5\\0.5&0&0\end{bmatrix}
$$

MS 唯一出链是自己（出度 1），$M_{MS,MS}=1$；每列之和仍为 1，总和守恒仍成立。

### 迭代结果：Microsoft 吸走全部重要性 { #s26 }

![L15 Slide 26](../assets/slides/L15/s026.jpg){ .slide loading=lazy }

仍用 $r=Mr$（新的 $M$）。“Microsoft (MS) is happy. It is the most important now. Others is not happy.” 更新式：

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

**为什么 MS 会吸走一切？** MS 的值**只进不出**（全部给自己，每轮还从 A 收 $0.5r(A)$）；N、A 之间互传，但每轮 A 有一半漏给 MS，最终衰减到 0。精确解：$r(MS)=r(MS)+0.5r(A)\Rightarrow r(A)=0$；代入 $r(A)=0.5r(N)\Rightarrow r(N)=0$；由总和 3 得 $r(MS)=3$。极限就是 **(0, 3, 0)**。

### Spider trap 的定义 { #s27 }

![L15 Slide 27](../assets/slides/L15/s027.jpg){ .slide loading=lazy }

- “**Spider trap**: a group of one or more pages that have no links out of the group will eventually accumulate all the importance of the web.”
- “Microsoft has become a spider trap.” “How to solve it?”

**含义**：spider trap 是**一组**网页（1 个或多个），组内网页的链接**都不指向组外**（组内互链、链接自己都可以）。随机冲浪者进去就出不来，这组网页吸走全部重要性，组外网页的 PageRank 趋于 0。

**判断方法**：找网页集合 $S$，使 $S$ 中所有网页的出链都落在 $S$ 内。

- 本例右图：$S=\{MS\}$，MS 唯一的出链指向自己 → 是 spider trap。
- 本例左图：任取一个真子集，都有指向组外的链接（如 $\{MS\}$ 有 MS → A，$\{N,A\}$ 有 A → MS，$\{MS,A\}$ 有 A → N），所以没有 spider trap。
- 多网页的陷阱例子（历年 HW3 Q8 的类型）：若 Q → S、S → Q，且 Q、S 都不链接其他网页，那么 $\{Q,S\}$ 就是一个 spider trap。

!!! tip "考点"
    - “Is there any spider trap? If yes, give the set of pages that form it.” 找出没有向外链接的网页集合。
    - “Site x would like to become a spider trap. List the operations x has to do.”（2020 Final Q9(c)）思路：仿照课件里 MS 的做法，x 必须**删除所有指向其他网页的链接**，让自己的出链只留在组内。课件例子是只保留 / 加上一条指向自己的链接（自环）。
    - 英文定义原句要会写：*A spider trap is a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web.*

!!! warning "易错点"
    - Spider trap 是“**组外**没有出链”，组内可以有链接，不要求“完全没有出链”。

---

## 解决 Spider Trap：r = 0.8Mr + c { #sec-1-pagerank-taxation }

### 带“税”的 PageRank 公式 { #s28 }

![L15 Slide 28](../assets/slides/L15/s028.jpg){ .slide loading=lazy }

新公式：

$$
r=0.8\times Mr+c,\qquad c=\begin{bmatrix}0.2\\0.2\\0.2\end{bmatrix}
$$

**直观解释**：随机冲浪者每一步

- 以概率 **0.8** 按原来的方式，随机点当前网页的一个出链（对应 $0.8\times Mr$）；
- 以概率 **0.2** 不点链接，而是**随机跳到任意一个网页**（每个网页概率相同）（对应 $c$）。

**$c$ 为什么是 0.2？** 总重要性 3，每轮 $0.2\times3=0.6$ 被“收走”，再平均分给 3 个网页，各 $0.6/3=0.2$。

**为什么能解决 spider trap？** 掉进 MS 陷阱后每步仍有 20% 概率跳出；MS 每轮必须交出 20% 的重要性平均分给所有网页（像交“税” taxation），不能独占。

**新公式下总和仍保持为 3**（2020 Final Q9(d) 的考法）：设 $r_n=0.8Mr_0+c$，$\sum_j r_{0,j}=3$，

$$
\begin{aligned}
\sum_{i=1}^{3}r_{n,i}&=\sum_{i=1}^{3}\Big(0.8\sum_{j=1}^{3}m_{ij}r_{0,j}+0.2\Big)\\
&=0.8\sum_{j=1}^{3}\Big(\sum_{i=1}^{3}m_{ij}\Big)r_{0,j}+3\times0.2\\
&=0.8\sum_{j=1}^{3}r_{0,j}+0.6=0.8\times3+0.6=3
\end{aligned}
$$

!!! tip "考点"
    - 历年 HW3 Q8：“What equation will be solved to decide on the ranking, taking into consideration the possibility of the spider trap problem? Please use the equation taught in the lecture.” 答：$r=0.8Mr+c$，其中 $c=(0.2,0.2,\dots,0.2)^T$，$M$ 是随机矩阵；然后把它展开成每个网页一条方程。
    - 2020 Final Q9(d)：证明总和保持为 3，按上面的步骤写，并说明关键理由：*each column of M sums to 1*。

!!! warning "易错点"
    - $c$ 是**向量**，3 个分量各为 0.2，加总是 **0.6**，不是 0.2。
    - 0.8 只乘在 $Mr$ 上，不要写成 $0.8(Mr+c)$。

### 新公式的迭代结果 { #s29 }

![L15 Slide 29](../assets/slides/L15/s029.jpg){ .slide loading=lazy }

“We have a more reasonable distribution of importance than before.”（$M$ 仍是 spider trap 情形的矩阵。）

!!! example "逐列计算"
    每一步先算 $Mr$：N $=0.5N+0.5A$，MS $=MS+0.5A$，A $=0.5N$；再乘 0.8，最后每个分量加 0.2。

    **Iteration 2**：$Mr_1=(1,\ 1.5,\ 0.5)$ → $\times0.8=(0.8,\ 1.2,\ 0.4)$ → $+0.2$ = **(1.0, 1.4, 0.6)**

    **Iteration 3**：$Mr_2=(0.5+0.3,\ 1.4+0.3,\ 0.5)=(0.8,\ 1.7,\ 0.5)$ → $\times0.8=(0.64,\ 1.36,\ 0.40)$ → **(0.84, 1.56, 0.60)**

    **Iteration 4**：$Mr_3=(0.42+0.30,\ 1.56+0.30,\ 0.42)=(0.72,\ 1.86,\ 0.42)$ → $\times0.8=(0.576,\ 1.488,\ 0.336)$ → **(0.776, 1.688, 0.536)**

    **Iteration 5**：$Mr_4=(0.388+0.268,\ 1.688+0.268,\ 0.388)=(0.656,\ 1.956,\ 0.388)$ → $\times0.8=(0.5248,\ 1.5648,\ 0.3104)$ → **(0.725, 1.765, 0.510)**

    每一列之和都是 3（例如 $0.776+1.688+0.536=3$）。

| Iteration | 1 | 2 | 3 | 4 | 5 | … | 20 |
|---|---|---|---|---|---|---|---|
| N | 1 | 1 | 0.84 | 0.776 | 0.725 | … | 0.636 |
| MS | 1 | 1.4 | 1.56 | 1.688 | 1.765 | … | 1.909 |
| A | 1 | 0.6 | 0.6 | 0.536 | 0.510 | … | 0.455 |

**收敛值的精确解**：令 $r=0.8Mr+c$ 新旧值相等：

$$
\begin{aligned}
r(N)&=0.8\big(0.5r(N)+0.5r(A)\big)+0.2=0.4r(N)+0.4r(A)+0.2\\
r(MS)&=0.8\big(r(MS)+0.5r(A)\big)+0.2=0.8r(MS)+0.4r(A)+0.2\\
r(A)&=0.8\big(0.5r(N)\big)+0.2=0.4r(N)+0.2
\end{aligned}
$$

把第三式代入第一式：$0.6r(N)=0.4(0.4r(N)+0.2)+0.2=0.16r(N)+0.28\Rightarrow0.44r(N)=0.28\Rightarrow r(N)=\frac{7}{11}\approx0.636$。

于是 $r(A)=0.4\times\frac{7}{11}+0.2=\frac{2.8+2.2}{11}=\frac{5}{11}\approx0.455$。

由第二式：$0.2r(MS)=0.4\times\frac{5}{11}+0.2=\frac{4.2}{11}\Rightarrow r(MS)=\frac{21}{11}\approx1.909$。

检查：$\frac{7+21+5}{11}=\frac{33}{11}=3$，与第 20 列 (0.636, 1.909, 0.455) 一致。和 $r=Mr$ 不同，这个方程组**有唯一解**，不需要额外加总和约束，因为常数项 $c$ 已经把总量固定了。

**对比**

| 方法 | N | MS | A |
|---|---|---|---|
| 原图，$r=Mr$（[r = Mr 的迭代](#s23)） | 1.2 | 0.6 | 1.2 |
| MS 成为陷阱，$r=Mr$（[迭代结果：Microsoft 吸走全部重要性](#s26)） | 0 | 3 | 0 |
| MS 成为陷阱，$r=0.8Mr+c$（本页） | 0.636 | 1.909 | 0.455 |

MS 仍最高（每轮只交出 20%），但 N、A 不再是 0：“a more reasonable distribution of importance”。排序：MS > N > A。

!!! tip "考点"
    给一个带 spider trap 的图，要求写 $r=0.8Mr+c$ 的方程，迭代几轮或解出收敛值，再排序。手算套路：先写 $Mr$ 的每个分量，再“×0.8 + 0.2”。解方程时，先用只含一两个未知数的式子（如本例的 A 式）代入消元。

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
| authority 定义 | $a(v)=\sum_{u\to v}h(u)$（指向 $v$ 的网页的 hub 之和） |
| hub 定义 | $h(v)=\sum_{v\to u}a(u)$（$v$ 指向的网页的 authority 之和） |
| 邻接矩阵 | $M_{ij}=1$ 当且仅当 $i\to j$（行 = from，列 = to） |
| HITS 矩阵式 | $h=Ma$，$a=M^Th$ |
| HITS 迭代式 | $h=MM^Th$，$a=M^TMa$ |
| HITS 归一化 | 每轮把向量缩放到“各分量之和 = 网页个数” |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from，行 = to），每列和为 1 |
| 基本 PageRank | $r=Mr$，初值 $(1,1,1)^T$，总和自动保持为 3 |
| 带 taxation 的 PageRank | $r=0.8Mr+c$，$c=(0.2,0.2,0.2)^T$，总和仍为 $0.8\times3+0.6=3$ |

**二、课件例子的答案（背下来用于自查）**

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
  1. adjacency matrix M (row = from, column = to)
  2. compute MM^T and M^T M
  3. h = a = (1, ..., 1)
  4. repeat: h <- MM^T h ; a <- M^T M a ;
             scale each vector so that its elements sum to n (number of pages)
     until convergence
  5. rank by hub, by authority, or by hub + authority

PageRank
  1. stochastic matrix M: column j = out-links of page j, each 1/out-degree(j)
  2. r = (1, ..., 1)
  3. repeat r <- M r   (or r <- 0.8 M r + c, c = (0.2, ..., 0.2)) until convergence
  4. rank pages in descending order of r
  (fixed point: solve r = Mr together with sum(r) = n, or solve r = 0.8Mr + c directly)
```

**四、关键英文定义（考场原句）**

- *HITS is a ranking algorithm which ranks hubs and authorities. Each page has an authority weight $a(v)$ and a hub weight $h(v)$.*
- *A good authority has many edges from good hubs; a good hub has many outgoing edges to good authorities.*
- *Root set: all webpages that contain the query terms. Link pages: pages with a hyperlink to some page in the root set, or pages that some page in the root set links to. Base set: all pages found.*
- *Disadvantage of HITS: there are two concepts (hubs and authorities), so we do not know which one is more important for ranking. PageRank involves only one concept.*
- *Stochastic matrix: entry $(i,j)$ is $1/\text{out-degree}(j)$ if page $j$ links to page $i$, otherwise 0; each column sums to 1.*
- *Spider trap: a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web. Solution: $r=0.8Mr+c$.*

**五、常见陷阱**

1. 邻接矩阵是**行 = from**，随机矩阵是**列 = from**。两个都叫 $M$，但不是同一个矩阵。
2. HITS：hub 用 $MM^T$，authority 用 $M^TM$，不要对调。
3. HITS 归一化是“**和 = 网页数**”，不是和 = 1。
4. 迭代表里 Iteration 1 = 初始值 $(1,1,1)$。
5. 要迭代到收敛。有的网页即使有入链，最终值也可能是 0（2026 HW3 Q4）。
6. $r=Mr$ 要加上“总和 = 网页数”才能解出唯一值；$r=0.8Mr+c$ 本身就有唯一解。
7. 证明总和守恒的关键是 **每列之和为 1**，要按列归并；$c$ 的分量之和是 0.6。
8. HITS 例子的图（有 N → MS）和 PageRank 例子的图（没有 N → MS）不同。
9. 课件 $r=Mr$ 迭代表标为 Iteration 5 的列实际是第 6 次迭代，真正的第 5 列是 (1.25, 0.6875, 1.0625)。
10. Spider trap 是“组外没有出链”，可以是多个网页组成的一组。
