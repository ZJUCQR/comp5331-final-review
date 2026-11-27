# L15 · Web 数据库 (Web Databases)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 15 · `15-webDB.ppt` · 共 29 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2020 Q9(a) · 邻接矩阵](../papers/final-2020.md#q9a)；[历年 Final 2020 Q9(b) · 随机矩阵（列 = 出发页）](../papers/final-2020.md#q9b)；[历年 Final 2020 Q9(c) · 让 x 成为 spider trap 的操作](../papers/final-2020.md#q9c)；[历年 Final 2020 Q9(d) · 证明 0.8·M·r + c 保持总和为 3](../papers/final-2020.md#q9d)；[历年 Final 2022 Q7(a)-(d) · 有向图：随机矩阵、hitting time 2.5、commute time 5.5、嵌入距离 0.721110](../papers/final-2022.md#q7a)
    - **本章作业 / 课堂练习（5 道，已嵌入讲义对应位置）**：[2026 课堂练习 (18 Nov) Ex.11 Q1 · 3 个网站上的 HITS 算法](#EX26-18Nov-1)；[2026 HW3 Q4 · 4 个网站的 HITS 权重（6 位小数）与按 hub + authority 排名](#HW26-3-Q4)；[2026 课堂练习 (18 Nov) Ex.11 Q2 · 同一个 3 网站图上的 PageRank](#EX26-18Nov-2)；[2026 课堂练习 (11 Nov) · 证明 PageRank 迭代保持向量各分量之和不变](#EX26-11Nov-2)；[历年作业 HW3 Q8 · PageRank 与 spider trap；HITS 的 root set 与 base set](#PHW3-Q8)

## 本章导学 { #intro }

**这一章解决什么问题？** 在 Google 里输入 “Raymond Wong”，会有几十万个网页都包含这两个词（课件截图上约 354,000 个）。哪一个排第一？只看“网页里有没有关键词”分不出谁更重要。本章的思路是利用**网页之间的超链接 (hyperlink)**：一个网页被很多（重要的）网页链接，就说明它重要。这类方法叫**链接分析 (link analysis)**。本章讲两种经典的排序算法：

1. **HITS 算法**：每个网页有两个分数，**hub（枢纽）权重**和 **authority（权威）权重**，二者互相加强。先从查询词“采样”出一个小网页集合 (base set)，再用矩阵迭代求出两个分数。
2. **PageRank 算法**（Google）：每个网页只有一个分数，用“随机游走 / 随机矩阵 (stochastic matrix)”的思路迭代 $r=Mr$。课件接着演示了 **spider trap（蜘蛛陷阱）** 问题：Microsoft 只链接自己，结果吸走了全部重要性。解决办法是改用 $r=0.8Mr+c$。

**在数据挖掘里的位置（补充）**：这一章属于 Web 挖掘中的“Web 结构挖掘 (web structure mining)”，即把整个 Web 看成一张**有向图 (directed graph)**，在图上做挖掘。它和下一章 [L16 图的高级话题](L16-graph-advanced.md)（随机游走距离、hitting time、personalized PageRank）直接衔接，2022 Final Q7 的“写随机矩阵”就出现在 L16 的题里。

**学习路线（全章 29 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–4](#s1) | 引入 | 搜索结果怎么排序？两种方法：HITS、PageRank |
| [5–7](#s5) | HITS 基本概念 | hub / authority 的含义；$a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$ |
| [8–9](#s8) | HITS Step 1：采样 | root set → link pages → base set |
| [10–17](#s10) | HITS Step 2：迭代 | 邻接矩阵 $M$；$h=Ma$，$a=M^Th$；$h=MM^Th$，$a=M^TMa$；归一化迭代表 |
| [18](#s18) | HITS 怎么排序 | 按 hub、按 authority、按二者之和 |
| [19–23](#s19) | PageRank | HITS 的缺点；随机矩阵；$r=Mr$ 的迭代表 |
| [24–27](#s24) | Spider trap | Microsoft 改成只链接自己 → 吸走全部重要性；定义 |
| [28–29](#s28) | 解决 spider trap | $r=0.8Mr+c$，$c=(0.2,0.2,0.2)^T$ 的迭代表 |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 补课位置 |
|---|---|---|
| 有向图、入边 / 出边、出度、自环 | 全章 | [Slide 6](#s6) |
| 求和符号 $\sum$ | hub / authority 公式 | [Slide 7](#s7) |
| 向量、矩阵乘向量 | $h=Ma$ | [Slide 12](#s12) |
| 矩阵转置 | $a=M^Th$ | [Slide 13](#s13) |
| 矩阵乘矩阵、结合律 | $MM^T$、$M^TM$ | [Slide 14](#s14)、[Slide 15](#s15) |
| 迭代、归一化、收敛、特征向量与幂迭代 | 迭代表 | [Slide 16](#s16) |
| 概率、随机游走 | PageRank | [Slide 21](#s21) |
| 列随机矩阵 (column-stochastic matrix) | PageRank | [Slide 22](#s22) |
| 交换求和次序 | 证明“总和保持为 3” | [Slide 23](#s23) |

!!! tip "考试重要度：高（几乎每年都有计算题）"
    根据本站收集的作业、练习和历年试卷：

    - **HITS 计算**：给一张 3–4 个网页的小图，写邻接矩阵，算 $MM^T$、$M^TM$，迭代出归一化的 hub / authority，再按“hub + authority”排序。见 2026 HW3 Q4、历年 HW3 Q9、历年课堂练习 EX11 Q1（对应 [Slides 12–18](#s12)）。
    - **HITS 采样**：给出网页、查询词和链接，判断 root set、link pages、base set。见 2026 课堂板书 11 Nov（对应 [Slide 9](#s9)）。
    - **PageRank**：写随机矩阵，判断有没有 spider trap，写出带 0.8 的更新方程，**证明迭代后各分量之和仍为 3**。见 2020 Final Q9（20 分）、历年 HW3 Q8、EX11 Q2、2026 课堂练习 11 Nov（对应 [Slides 22–29](#s22)）。

---

## 课程引入：网页怎么排序 { #sec-1-ranking-motivation }

### Slide 1 · 标题页：Web databases { #s1 }

![L15 Slide 1](../assets/slides/L15/s001.jpg){ .slide loading=lazy }

COMP5331 第 15 讲，主题是 **Web databases（Web 数据库）**，由 Raymond Wong 准备并讲授。这里的 “Web 数据库” 是把整个万维网看成一个巨大的数据库，研究怎样从中找出网页并**排序**。全章只有 29 页，内容就是两个算法：HITS 和 PageRank。

### Slide 2 · 场景：在 Google 里搜 “Raymond Wong” { #s2 }

![L15 Slide 2](../assets/slides/L15/s002.jpg){ .slide loading=lazy }

这是一张 2008 年的 Google 香港首页截图。标注框写着 “Raymond Wong”，箭头指向搜索框，意思是：用户在搜索框里输入查询 (query) “Raymond Wong”。本章的场景就是：**用户给出一个由若干词 (terms) 组成的查询，搜索引擎要返回一个排好序的网页列表。**

### Slide 3 · 问题：How to rank the webpages? { #s3 }

![L15 Slide 3](../assets/slides/L15/s003.jpg){ .slide loading=lazy }

**页面内容**：搜索结果页的截图，顶部写着 “Results 1 - 10 of about 354,000 for Raymond Wong (0.06 seconds)”，也就是**约 35.4 万个**网页包含这个名字，搜索只用了 0.06 秒。前几条结果依次是：RAYMONDWONG.COM、Raymond Wong Studio（两条）、视频结果、Wikipedia 的 “Raymond Wong” 消歧义页、演员 Raymond Wong Ho-Yin、**HKUST CSE 的 Raymond Chi-Wing Wong（即本课老师）**、DramaWiki……。右边的标注框问：**“How to rank the webpages?”**

**为什么这是个问题？** 35 万个网页都“包含关键词”，光靠关键词匹配分不出谁更重要。用户一般只看前几条，所以排序决定了搜索引擎好不好用。本章的答案是利用**超链接结构**：网页 A 里有一个指向网页 B 的链接，就相当于 A 给 B “投了一票”。

!!! info "直观理解"
    这和论文引用很像：被很多高质量论文引用的论文更权威。网页也一样，被很多重要网页链接的网页更重要。HITS 和 PageRank 都是把这个想法写成数学公式，再迭代算出分数。

### Slide 4 · 两种排序方法：HITS 与 PageRank { #s4 }

![L15 Slide 4](../assets/slides/L15/s004.jpg){ .slide loading=lazy }

目录页 “Ranking Methods”，列出本章的两种方法：

- **HITS Algorithm**：这一页用黄色虚线圈出，表示先讲它（Slides 5–18）；
- **PageRank Algorithm**：到 [Slide 19](#s19) 会再出现同一个目录页，那时圈出的是 PageRank（Slides 19–29）。

---

## HITS 算法：Hub 与 Authority { #sec-1-hits-hub-authority }

### Slide 5 · HITS 给 hubs 和 authorities 排序 { #s5 }

![L15 Slide 5](../assets/slides/L15/s005.jpg){ .slide loading=lazy }

原文：“HITS is a ranking algorithm which ranks ‘hubs’ and ‘authorities’.” HITS 不只给每个网页一个分数，而是同时给出两种角色的排名：

- **Authority（权威页）**：内容本身权威、**被很多网页链接**的页面，例如某公司官网、某领域的经典教程。
- **Hub（枢纽页 / 导航页）**：自己的内容不一定多，但**链接到很多权威页**，例如“XX 资源大全”“推荐网站列表”。

（补充）HITS 的全称是 Hyperlink-Induced Topic Search，由 Jon Kleinberg 在 1998 年前后提出。课件没有给出全称，考试一般只写 “HITS”。

### Slide 6 · 每个网页有两个权重 { #s6 }

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

!!! note "前置知识：有向图 (directed graph)"
    - **图**由**节点 (vertex / node)** 和**边 (edge)** 组成。在 Web 图里，节点是网页，边是超链接。
    - **有向**：边有方向。$u\to v$ 表示“网页 $u$ 里有一个指向网页 $v$ 的链接”。反过来不一定成立。
    - 对节点 $v$：从别的节点指向 $v$ 的边叫**入边 (incoming edge)**；从 $v$ 指出去的边叫**出边 (outgoing edge)**。出边的条数叫**出度 (out-degree)**，入边的条数叫**入度 (in-degree)**。
    - **自环 (self-loop)**：$v\to v$，网页链接到自己。本章例子里 Netscape 就有自环，自环也算一条出边、一条入边。

**页面内容**：

- 左图 “Authority”：周围 6 个节点都有箭头**指向**中间的 $v$。$v$ 有很多入边，这是 authority 的样子。
- 中图 “Hub”：中间的 $v$ 有 6 个箭头**指出去**。$v$ 有很多出边，这是 hub 的样子。
- 右侧文字：“Each page has two weights: 1. Authority weight $a(v)$；2. Hub weight $h(v)$”。

**要点**：每个网页**同时**拥有 $a(v)$ 和 $h(v)$ 两个数，不是“要么是 hub，要么是 authority”。一个网页可以两个分数都高，也可以都低。

### Slide 7 · Hub 与 authority 互相定义 { #s7 }

![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

**页面内容**：

- 正文：“Each vertex has two weights: Authority weight, Hub weight”。
- 两个标注框是本章最重要的两句话：
    - “**A good authority has many edges from good hubs**”：好的权威页会被很多好的 hub 链接。
    - “**A good hub has many outgoing edges to good authorities**”：好的 hub 会链接到很多好的权威页。
- 下面两张图和 [Slide 6](#s6) 一样：左图边指向 $v$（Authority Weight），右图边从 $v$ 指出（Hub Weight）。
- 底部两个公式：

$$
a(v)=\sum_{u\to v}h(u),\qquad h(v)=\sum_{v\to u}a(u)
$$

!!! note "前置知识：求和符号 $\sum$"
    $\sum_{u\to v}h(u)$ 读作“对所有满足 $u\to v$ 的 $u$，把 $h(u)$ 加起来”。也就是：找出所有指向 $v$ 的网页 $u$，把它们的 hub 值相加。例如只有 $u_1\to v$ 和 $u_2\to v$，且 $h(u_1)=2$、$h(u_2)=1$，那么 $a(v)=2+1=3$。

**公式怎么读**

- $a(v)=\sum_{u\to v}h(u)$：$v$ 的 authority 值 = 所有**指向 $v$** 的网页的 **hub** 值之和。被好 hub 指向越多，authority 越高。
- $h(v)=\sum_{v\to u}a(u)$：$v$ 的 hub 值 = 所有**被 $v$ 指向**的网页的 **authority** 值之和。指向的好 authority 越多，hub 越高。

**为什么要迭代？** 两个定义是“循环”的：算 $a$ 要用 $h$，算 $h$ 又要用 $a$。所以不能一步算出，只能先给所有网页一个初值（课件里全是 1），反复用两个公式更新，直到数值稳定（[Slides 12–17](#s12)）。这种“互相加强 (mutual reinforcement)”是 HITS 的核心思想。

!!! tip "考点"
    简答题可能问 “What is a hub / an authority in HITS?”，标准答法：

    - *A good authority is a page that is pointed to by many good hubs: $a(v)=\sum_{u\to v}h(u)$.*
    - *A good hub is a page that points to many good authorities: $h(v)=\sum_{v\to u}a(u)$.*

!!! warning "易错点"
    - authority 看**入边**，加的是源网页的 **hub** 值；hub 看**出边**，加的是目标网页的 **authority** 值。很多人把这两个对调。
    - 只有在第一轮、所有值都是 1 的时候，$a(v)$ 才恰好等于入度、$h(v)$ 才恰好等于出度。之后加的是带权重的值，不是边数。

---

## HITS Step 1：采样 (Sampling Step) { #sec-1-hits-sampling-step }

### Slide 8 · HITS 的两大步骤 { #s8 }

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

“HITS involves two major steps”：

- **Step 1: Sampling Step（采样步骤）**：这一页用黄色虚线圈出，下一页讲；
- **Step 2: Iteration Step（迭代步骤）**：[Slide 10](#s10) 会再出现这个目录页，圈出 Step 2。

**为什么要先采样？** Web 上有几十亿网页，对整个 Web 做 HITS 太慢，而且大部分网页和查询无关。所以 HITS 先根据查询挑出一小批相关网页，只在这个小图上迭代。这也说明 HITS **依赖查询**：每来一个查询，都要重新采样、重新迭代。

### Slide 9 · 采样：root set → link pages → base set { #s9 }

![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

**页面内容（逐句）**

- “Given a user query with several terms”：给定一个由若干词组成的用户查询，
    - “Collect a set of pages that are very relevant – called the **base set**”：收集一个和查询非常相关的网页集合，叫 **base set（基础集）**。
- “How to find base set?”：base set 怎么找？分三步：
    1. 取回**所有包含查询词的网页**，这个集合叫 **root set（根集）**。
    2. 再找 **link pages（链接页）**，即满足下面任一条件的网页：
        - 这个网页有超链接**指向** root set 中的某个网页；**或者**
        - root set 中的某个网页有超链接**指向**这个网页。
    3. “All pages found form the base set”：找到的所有网页（root set ∪ link pages）组成 base set。

用集合写就是：

$$
\text{base set}=\text{root set}\cup\{p : p\to q\text{ or }q\to p\text{ for some }q\in\text{root set}\}
$$

**为什么要加 link pages？** 好的 authority 不一定包含查询词。比如（补充举例）搜 “search engine”，Google 首页上可能根本没有 “search engine” 这两个词，但很多包含这个词的网页都链接到它。把和 root set **相邻一跳**的网页加进来，就能把这类网页收进候选集。

!!! example "例子 / 手算演示：2026 课堂板书（11 Nov）"
    查询词：$t_1=$ “Raymond”，$t_2=$ “Wong”。共 7 个网页，链接如下：

    - Peter Wong → Black Pink
    - UST → Raymond Chen，UST → Raymond Wong
    - Raymond Wong → Lady Gaga
    - Lady Gaga → Taylor Swift

    **Step 1 root set**：包含至少一个查询词的网页是 Peter Wong（含 “Wong”）、Raymond Chen（含 “Raymond”）、Raymond Wong（两个都含）。只含一个查询词也算。

    **Step 2 link pages**：

    - Black Pink：被 root 页 Peter Wong 指向 → 是 link page；
    - UST：指向 root 页 Raymond Chen 和 Raymond Wong → 是 link page；
    - Lady Gaga：被 root 页 Raymond Wong 指向 → 是 link page；
    - Taylor Swift：只被 Lady Gaga（一个 link page，不是 root 页）指向 → **不是** link page。

    **Step 3 base set** = {Peter Wong, Raymond Chen, Raymond Wong, Black Pink, UST, Lady Gaga}，共 6 个网页。

!!! tip "考点"
    给出网页内容、查询词和链接，要求写出 root set、link pages、base set，再用 base set 内部的链接建邻接矩阵做 Step 2。英文答法：

    - *Root set: all pages containing the query terms.*
    - *Link pages: pages that have a hyperlink to some page in the root set, or pages that some page in the root set links to.*
    - *Base set = root set ∪ link pages.*

!!! warning "易错点"
    - 扩展**只走一跳**，而且必须和 **root set** 直接相连。和 link page 相连的网页（例中的 Taylor Swift）不算。
    - 两个方向都要看：指向 root 页的、被 root 页指向的，都是 link pages。
    - 课件原文 “contain the query terms” 没有说必须包含**全部**查询词。板书例子中只含一个查询词的网页也算进了 root set，考试按板书的口径做。

---


!!! quote "2026 课上老师补充（11 Nov）"
    老师用一个例子演示 HITS 的 **Sampling Step**（[Slide 9](#s9)）。查询词（红圈）：$t_1$ = “Raymond”，$t_2$ = “Wong”。纸上画了 7 个网页（方框），网页里出现的查询词用红笔圈出，黑色箭头表示超链接：

    ```text
     (t1) Raymond   (t2) Wong
     [Peter Wong]* ----> [Black Pink]+          [Raymond Chen]*
                                                       ^
     [UST]+ -------------------------------------------+   (UST -> Raymond Chen)
       |
       +----> [Raymond Wong]* ----> [Lady Gaga]+
                                         |
     [Taylor Swift] <--------------------+                 (Lady Gaga -> Taylor Swift)
     * = root set (绿圈)   + = link pages (蓝圈)   Taylor Swift 没有被圈
    ```

    | 网页 | 含有的查询词 | 老师的标注 |
    |---|---|---|
    | Peter Wong | “Wong” | 绿圈 → **root set** |
    | Raymond Chen | “Raymond” | 绿圈 → **root set** |
    | Raymond Wong | “Raymond”、“Wong” | 绿圈 → **root set** |
    | Black Pink | 无（被 Peter Wong 指向） | 蓝圈 → **link pages** |
    | UST | 无（指向 Raymond Chen 和 Raymond Wong） | 蓝圈 → **link pages** |
    | Lady Gaga | 无（被 Raymond Wong 指向） | 蓝圈 → **link pages** |
    | Taylor Swift | 无（只被 Lady Gaga 指向） | 不圈，不在 base set 里 |

    **怎么理解**：

    1. **Root set（根集）**：所有**包含查询词**的网页。只含其中**一个**词也算，所以 Peter Wong（只有 Wong）和 Raymond Chen（只有 Raymond）都在根集里。
    2. **Link pages（链接页）**：和根集**直接相连**的网页，两个方向都算：根集里的网页**指向**它（Black Pink、Lady Gaga），或者它**指向**根集里的网页（UST）。
    3. **Base set（基集）** = root set ∪ link pages = {Peter Wong, Raymond Chen, Raymond Wong, Black Pink, UST, Lady Gaga}。（这个并集是本站的总结，纸上只标了两组。）
    4. **Taylor Swift 不在 base set 里**：它只和 Lady Gaga（一个 link page）相连，和根集隔了两步。扩展只从根集出发走**一步**。

    之后 HITS 的 Iteration Step（[Slide 11](#s11) 起）就只在这个 base set 上建邻接矩阵、迭代算 hub 和 authority。同一类题见 [历年作业 HW3 Q8(b)](#PHW3-Q8)。

    **英文表述**：*The root set contains all webpages that contain the query terms. The link pages are pages that have a hyperlink to some page in the root set, or that some page in the root set has a hyperlink to. The base set is the union of the root set and the link pages.*

## HITS Step 2：迭代 (Iteration Step) { #sec-1-hits-iteration-step }

### Slide 10 · 进入 Step 2 { #s10 }

![L15 Slide 10](../assets/slides/L15/s010.jpg){ .slide loading=lazy }

和 [Slide 8](#s8) 是同一个目录页，这次黄色虚线圈出 **Step 2: Iteration Step**，表示 Step 1 讲完了，接下来讲迭代怎么算。

### Slide 11 · 迭代步骤的目标 { #s11 }

![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }

“**Goal:** to find the base pages that are good hubs and good authorities.” 迭代步骤只在 base set 上进行，目标是找出其中的好 hub 和好 authority，也就是把 [Slide 7](#s7) 的两个循环公式真正解出来。接下来几页用一个 3 个网页的例子演示。

### Slide 12 · 邻接矩阵 M 与 h = Ma { #s12 }

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

**例子的图**（右侧）：3 个网页，N = Netscape，MS = Microsoft（图中节点写作 M），A = Amazon.com。从图上读出 6 条有向边：

| 源 → 目标 | 说明 |
|---|---|
| N → N | N 的自环（N 顶部的小弧） |
| N → MS | N 右下方的直线箭头 |
| N → A | N 左下方的直线箭头 |
| MS → A | M 左边指向 A 的直线箭头 |
| A → N | 左侧大弧线，箭头在 N |
| A → MS | 底部弧线，箭头在 M |

**邻接矩阵 (adjacency matrix)**（右上角黄框）：

$$
M_{ij}=\begin{cases}1 & \text{if page } i \text{ links to page } j\\ 0 & \text{otherwise}\end{cases}
$$

**行 = 链接的出发网页，列 = 被链接的目标网页**。按 N、MS、A 的顺序：

| $M$ | N | MS | A |
|---|---|---|---|
| **N** | 1 | 1 | 1 |
| **MS** | 0 | 0 | 1 |
| **A** | 1 | 1 | 0 |

检查：N 这一行是 (1, 1, 1)，因为 N 指向 N、MS、A；MS 这一行只有 A 列是 1；A 这一行在 N、MS 列是 1。矩阵里一共 3 + 1 + 2 = 6 个 1，正好对应 6 条边。

**按 hub 公式逐个写出**（$h(v)=\sum_{v\to u}a(u)$，即把 $v$ 指向的网页的 authority 加起来）：

- $h(N)=a(N)+a(MS)+a(A)$：N 指向 N、MS、A；
- $h(MS)=a(A)$：MS 只指向 A（课件故意把 $a(A)$ 写在第三列的位置，空出前两项，对应矩阵这一行的两个 0）；
- $h(A)=a(N)+a(MS)$：A 指向 N、MS。

!!! note "前置知识：向量与“矩阵乘向量”"
    - **向量**：一列数。例如 $a=\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}$ 把 3 个网页的 authority 值排成一列，$h$ 同理（课件右下角就是这两个定义）。
    - **矩阵乘向量**：$(Mx)_i=\sum_j M_{ij}x_j$，即结果的第 $i$ 个数 = 矩阵第 $i$ 行与向量对应位置相乘再相加。例如

    $$
    \begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}x\\y\\z\end{bmatrix}=\begin{bmatrix}1x+1y+1z\\0x+0y+1z\\1x+1y+0z\end{bmatrix}=\begin{bmatrix}x+y+z\\z\\x+y\end{bmatrix}
    $$

把上面三个式子和这个例子对照（$x,y,z$ 换成 $a(N),a(MS),a(A)$），结果完全一样，所以三条式子可以合并成一个矩阵式：

$$
\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}\quad\Longrightarrow\quad h=Ma
$$

**为什么是 $M$ 本身？** $M$ 的第 $i$ 行标出了“$i$ 指向谁”，$(Ma)_i$ 就是把 $i$ 指向的那些网页的 $a$ 加起来，这正是 hub 的定义。

### Slide 13 · a = M^T h { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

同一张图、同一个邻接矩阵，这次写 authority（$a(v)=\sum_{u\to v}h(u)$，即把**指向 $v$** 的网页的 hub 加起来）：

- $a(N)=h(N)+h(A)$：指向 N 的是 N（自环）和 A；
- $a(MS)=h(N)+h(A)$：指向 MS 的是 N 和 A；
- $a(A)=h(N)+h(MS)$：指向 A 的是 N 和 MS。

（课件同样按列对齐书写：$h(N)$ 在第一列，$h(MS)$ 在第二列，$h(A)$ 在第三列，空位表示系数 0。）

!!! note "前置知识：矩阵转置 (transpose)"
    $M^T$ 是把 $M$ 的行和列对调：$(M^T)_{ij}=M_{ji}$。$M$ 的第 $j$ **列**变成 $M^T$ 的第 $j$ **行**。

$M$ 的第 $j$ 列标出“谁指向 $j$”：N 列是 $(1,0,1)^T$，表示 N 和 A 指向 N；MS 列是 $(1,0,1)^T$；A 列是 $(1,1,0)^T$。把它们变成行，就得到

$$
\begin{bmatrix}a(N)\\a(MS)\\a(A)\end{bmatrix}=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix}\begin{bmatrix}h(N)\\h(MS)\\h(A)\end{bmatrix}\quad\Longrightarrow\quad a=M^Th
$$

逐行验算：第 1 行 $1\cdot h(N)+0\cdot h(MS)+1\cdot h(A)=h(N)+h(A)$，与上面 $a(N)$ 一致；第 3 行 $h(N)+h(MS)$，与 $a(A)$ 一致。

!!! warning "易错点"
    - hub 用 $M$（看出边，按**行**），authority 用 $M^T$（看入边，按**列**）。记法：$h=Ma$ 中 $h$ 在左边，$M$ 不转置；$a=M^Th$ 要转置。
    - 写邻接矩阵时必须**行 = from、列 = to**（课件约定），并标明行列顺序（如 N, MS, A）。行列写反，后面全错。

### Slide 14 · 消元：h = MM^T h，a = M^T M a { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

**页面内容**：“We have $h=Ma$, $a=M^Th$. We derive $h=MM^Th$, $a=M^TMa$.”

**推导**：把一个式子代进另一个，消掉对方变量：

$$
\begin{aligned}
h&=Ma=M(M^Th)=(MM^T)h\\
a&=M^Th=M^T(Ma)=(M^TM)a
\end{aligned}
$$

这里用了矩阵乘法的**结合律** $M(M^Th)=(MM^T)h$：先算出矩阵 $MM^T$，再乘 $h$，结果一样。

**好处**：现在 hub 只和 hub 有关，authority 只和 authority 有关，可以**分开**迭代：

- hub：$h\leftarrow MM^Th$，反复做；
- authority：$a\leftarrow M^TMa$，反复做。

**等号的真正含义（补充）**：严格地说，$h=MM^Th$ 一般没有非零解，因为每乘一次 $MM^T$，数值都会被放大。真正成立的是“方向不变”：$MM^Th=\lambda h$，$\lambda$ 是一个常数（特征值）。所以迭代时每一轮都要**归一化**，把总量拉回固定值，只保留各分量之间的比例，见 [Slide 16](#s16)。

!!! note "前置知识：矩阵乘矩阵"
    $(XY)_{ij}=\sum_k X_{ik}Y_{kj}$，即 $X$ 的第 $i$ 行与 $Y$ 的第 $j$ 列对应相乘再相加。矩阵乘法满足结合律 $(XY)Z=X(YZ)$，但一般**不满足交换律**：$MM^T\neq M^TM$（下一页会看到两者确实不同）。

### Slide 15 · 计算 M^T、MM^T、M^T M { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

页面列出四个矩阵（行列顺序都是 N, MS, A），右边仍是同一张图：

$$
M=\begin{bmatrix}1&1&1\\0&0&1\\1&1&0\end{bmatrix},\quad M^T=\begin{bmatrix}1&0&1\\1&0&1\\1&1&0\end{bmatrix},\quad MM^T=\begin{bmatrix}3&1&2\\1&1&0\\2&0&2\end{bmatrix},\quad M^TM=\begin{bmatrix}2&2&1\\2&2&1\\1&1&2\end{bmatrix}
$$

!!! example "例子 / 手算演示：逐项算 $MM^T$ 和 $M^TM$"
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

    与课件完全一致。

**这些数字的含义（补充，可用来验算）**

- $(MM^T)_{ij}$ = 网页 $i$ 和 $j$ **共同指向**的网页个数。对角线 = 出度：N 出度 3，MS 出度 1，A 出度 2，正是 (3, 1, 2)。
- $(M^TM)_{ij}$ = **同时指向** $i$ 和 $j$ 的网页个数。对角线 = 入度：N、MS、A 的入度都是 2，正是 (2, 2, 2)。
- 两个矩阵都是**对称矩阵**。算完后检查对称性和对角线，可以快速发现计算错误。

### Slide 16 · Hub 的迭代表 { #s16 }

![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }

!!! note "前置知识：迭代、归一化、收敛与特征向量（补充）"
    - **迭代 (iteration)**：反复执行同一个更新公式，用上一轮的结果算下一轮。
    - **归一化 (normalization)**：把向量整体乘一个数，让它的总量等于固定值。课件的规则是“The sum of all elements in the vector = 3”，即各分量之和 = 网页个数 3。归一化只改变总量，不改变各分量的**比例**，而排序只看比例。
    - **收敛 (convergence)**：迭代到后面，数值几乎不再变化（表中第 6、7 列的归一化值到小数点后 3 位已经相同）。
    - **特征向量 (eigenvector)**：若 $Xv=\lambda v$（$\lambda$ 是一个数，叫特征值 eigenvalue），说明矩阵 $X$ 作用在 $v$ 上只是把它整体放大 $\lambda$ 倍，方向不变。
    - **幂迭代 (power iteration)**：从一个正向量出发，反复做“乘矩阵 → 归一化”，向量会收敛到**最大特征值**对应的特征向量。HITS 的 hub 向量就是 $MM^T$ 的主特征向量，authority 向量是 $M^TM$ 的主特征向量。

**页面内容**：左上是公式 $h=MM^Th$ 和矩阵 $MM^T$；中间是 “Hub (non-normalized)” 表；下面是 “Hub (normalized)” 表，标注 “The sum of all elements in the vector = 3”；右上角给出最终结果 Hub (N, MS, A) = (1.5, 0.402, 1.098)。

**迭代规则**（从表中数字反推，已逐列验证）：

1. Iteration 1 是**初始值** $h=(1,1,1)^T$（不是“乘了一次之后”）；
2. 第 $k$ 列的未归一化值 = $MM^T\times$（第 $k-1$ 列的**归一化**值）；
3. 第 $k$ 列的归一化值 = 未归一化值 $\times\dfrac{3}{S}$，其中 $S$ 是未归一化值各分量之和。

!!! example "例子 / 手算演示：Hub 迭代第 2–4 列"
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

完整的表（本站重新计算，与课件逐个数字一致）：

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

**两个有趣的观察（补充，可用于验算）**

- **为什么 $h(N)$ 一直是 1.5？** 因为 $MM^T$ 中 N 行 (3,1,2) 恰好等于 MS 行 (1,1,0) 加 A 行 (2,0,2)，所以每一轮都有 $h(N)=h(MS)+h(A)$，即 $h(N)$ 永远是总和的一半，归一化后就是 $3/2=1.5$。
- **未归一化值 ÷ 归一化值 → 最大特征值**：$7.098/1.5\approx4.732=3+\sqrt3$。

??? example "补充：直接解特征向量得到精确值（不迭代）"
    $MM^T$ 的特征值满足 $\lambda^2-6\lambda+6=0$（另一个特征值是 0），最大特征值 $\lambda=3+\sqrt3\approx4.732$。解 $(MM^T-\lambda I)h=0$：

    - MS 行：$h(N)+(1-\lambda)h(MS)=0\Rightarrow h(MS)=\dfrac{h(N)}{\lambda-1}=\dfrac{h(N)}{2+\sqrt3}$
    - A 行：$2h(N)+(2-\lambda)h(A)=0\Rightarrow h(A)=\dfrac{2h(N)}{\lambda-2}=\dfrac{2h(N)}{1+\sqrt3}$

    令 $h(N)=1.5$，得 $h(MS)=1.5(2-\sqrt3)=3-1.5\sqrt3\approx0.402$，$h(A)=1.5(\sqrt3-1)\approx1.098$，三者之和 $=1.5+3-1.5\sqrt3+1.5\sqrt3-1.5=3$，与表格一致。

    第二大特征值是 $3-\sqrt3\approx1.268$，与最大特征值之比约 0.268，所以误差每轮缩小到约 $1/4$，7 轮就收敛到 3 位小数。

!!! tip "考点"
    考题会给一张小图，问 “What are the normalized hub weights?”。标准步骤：(1) 写邻接矩阵 $M$（行 = from，列 = to）；(2) 算 $MM^T$；(3) 从 $(1,\dots,1)^T$ 出发反复做 $h\leftarrow MM^Th$，每轮归一化使**分量之和 = 网页数**；(4) 迭代到数值稳定，按题目要求的小数位作答。英文可写：*The hub vector is obtained by repeatedly computing $h=MM^Th$ and normalizing so that the sum of all elements equals the number of pages, until convergence.*

!!! warning "易错点"
    - 归一化的目标是“**和 = 网页个数**”（3 个网页就是 3，4 个网页就是 4），不是和 = 1，也不是长度 = 1。
    - 表里的 Iteration 1 是初始值，Iteration 2 才是乘了一次以后的结果。
    - 一定要迭代到收敛。2026 HW3 Q4 的图中，有的网页明明有入链，最终 authority 却收敛到 0：它所在的小连通块对应的特征值较小，归一化后会一点点衰减到 0。只迭代几轮就停，会得到一个小的非零值，按 6 位小数作答时就错了。

### Slide 17 · Authority 的迭代表 { #s17 }

![L15 Slide 17](../assets/slides/L15/s017.jpg){ .slide loading=lazy }

**页面内容**：和 [Slide 16](#s16) 同样的格式，这次是 $a=M^TMa$。右上角在 Hub 结果下面新增了 Authority (N, MS, A) = **(1.098, 1.098, 0.804)**。迭代规则相同：初值 $(1,1,1)$，每轮乘 $M^TM$，再归一化到和为 3。

!!! example "例子 / 手算演示：Authority 迭代第 2–3 列"
    $M^TM$ 的三行：N = (2,2,1)，MS = (2,2,1)，A = (1,1,2)。

    **Iteration 2**：各行之和：N $=5$，MS $=5$，A $=1+1+2=4$ → **(5, 5, 4)**，和 = 14，归一化 $\times\frac{3}{14}$ → $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$ = **(1.071, 1.071, 0.857)**。

    **Iteration 3**：用 $(\frac{15}{14},\frac{15}{14},\frac{12}{14})$：

    - N：$\dfrac{2\cdot15+2\cdot15+1\cdot12}{14}=\dfrac{72}{14}=5.143$
    - MS：同 N，$5.143$
    - A：$\dfrac{15+15+2\cdot12}{14}=\dfrac{54}{14}=3.857$

    → **(5.143, 5.143, 3.857)**，和 $=\frac{198}{14}=14.143$。归一化：$\frac{72}{14}\times\frac{3}{198/14}=\frac{216}{198}=1.091$，$\frac{54\cdot3}{198}=0.818$ → **(1.091, 1.091, 0.818)**。

完整的表（本站重新计算，与课件一致）：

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

**解读**

- **为什么 $a(N)=a(MS)$ 始终相等？** 指向 N 的是 {N, A}，指向 MS 的也是 {N, A}。两者在 $M$ 里的列相同，所以 $M^TM$ 的 N 行和 MS 行相同，每一轮都得到相同的值。
- A 被 N 和 MS 指向，其中 MS 是最差的 hub（0.402），所以 A 的 authority 最低。
- 精确值（补充）：$a(N)=a(MS)=1.5(\sqrt3-1)\approx1.098$，$a(A)=6-3\sqrt3\approx0.804$，和为 3。$M^TM$ 的最大特征值同样是 $3+\sqrt3$：$5.196/1.098\approx4.732$。

!!! info "补充：交替更新得到同样的结果"
    Kleinberg 原文的做法是交替更新：$h\leftarrow Ma$，归一化；$a\leftarrow M^Th$，归一化；如此反复。本站验算：从 $a=(1,1,1)$ 出发，第一轮得到 $h=(1.5,0.5,1)$、$a=(1.071,1.071,0.857)$，正好等于课件两张表的第 2 列，之后也逐列吻合。所以两种做法收敛到同一结果。考试按课件写 $h=MM^Th$、$a=M^TMa$ 即可。

---


### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q1 · 3 个网站上的 HITS 算法 { #EX26-18Nov-1 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 7](#s7)、[Slide 12](#s12)、[Slide 13](#s13)、[Slide 14](#s14)、[Slide 15](#s15)、[Slide 16](#s16)、[Slide 17](#s17)

历年同题：历年课堂练习 EX11 Q1。2026 的题目纸不在资料中，老师 18 Nov 写的邻接矩阵和最终数值与 2019 年 Exercise 11 完全一致，题干取自 2019 题目纸；下面的逐步迭代表取自 2019 官方手写解答。

!!! question "题目（原文）"
    **Q1 HITS Algorithm**

    The following shows three sites, namely x, y and z, with their linkage.

    [Directed graph: x → y, x → z, y → x, z → x, z → y]

    (a) What is the adjacency matrix?<br>
    (b) Consider HITS algorithm.<br>
    &nbsp;&nbsp;i. What are the values of authorities of these three sites?<br>
    &nbsp;&nbsp;ii. What are the values of hubs of these three sites?

??? success "分步解析与答案"
    !!! note "前置知识：矩阵乘向量、转置"
        - 矩阵 $M$ 乘向量 $\mathbf{v}$：结果的第 $i$ 个分量 = $M$ 的第 $i$ 行与 $\mathbf{v}$ 对应相乘再相加。例如 $\begin{bmatrix}2&1&0\end{bmatrix}\cdot(1,1,1)=2+1+0=3$。
        - 转置 $M^T$：把行变成列，$(M^T)_{ij}=M_{ji}$。
        - 矩阵乘矩阵 $AB$：$(AB)_{ij}$ = $A$ 的第 $i$ 行与 $B$ 的第 $j$ 列的点积。

    **思路**（[Slide 12](#s12)–[Slide 17](#s17)）：邻接矩阵 $M$ 行 = 出发页、列 = 目标页；$\mathbf{h}=M\mathbf{a}$，$\mathbf{a}=M^T\mathbf{h}$，所以 authority 用 $\mathbf{a}\leftarrow M^TM\mathbf{a}$ 迭代，hub 用 $\mathbf{h}\leftarrow MM^T\mathbf{h}$ 迭代。从 $(1,1,1)$ 开始，每轮乘完后**缩放到各分量之和 = 3（网页数）**，直到数值稳定。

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

    直观含义：$(M^TM)_{ij}$ = 同时指向 $i$ 和 $j$ 的网页数。例如 $(M^TM)_{yy}=2$（x 和 z 都指向 y），$(M^TM)_{xy}=1$（只有 z 同时指向 x 和 y）。$(MM^T)_{ij}$ = $i$ 和 $j$ 共同指向的网页数，例如 $(MM^T)_{zz}=2$（z 指向 2 个网页）。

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

    解读：y 被 x 和 z 两个网页指向，是最好的 authority；z 指向 x 和 y 两个好 authority，是最好的 hub。（继续迭代到完全收敛，x 的第三位小数会变成 1.071，差别可以忽略，按官方 1.070 作答即可。）

    **考场标准答法（English）**

    > (a) The adjacency matrix (rows: from, columns: to; order x, y, z) is M = [[0, 1, 1], [1, 0, 0], [1, 1, 0]].
    > (b) Since h = Ma and a = Mᵀh, we have a = MᵀMa and h = MMᵀh, where MᵀM = [[2, 1, 0], [1, 2, 1], [0, 1, 1]] and MMᵀ = [[2, 0, 1], [0, 1, 1], [1, 1, 2]]. Starting from (1, 1, 1) and normalizing so that the sum of all elements is 3 after each iteration:
    > (i) the authorities of x, y, z are 1.070, 1.335, 0.594;
    > (ii) the hubs of x, y, z are 1.070, 0.594, 1.335.

!!! warning "易错点"
    - **Authority 用 $M^TM$，hub 用 $MM^T$**，不要搞反。记法：authority 看“谁指向我”（入链），所以要先转置。
    - 邻接矩阵**行 = from，列 = to**（[Slide 12](#s12)）。和 PageRank 的随机矩阵方向相反，别混。
    - 每轮都要**归一化到和 = 网页数**（本题 3）。不归一化，数会越来越大；按其他方式归一化（如向量长度为 1），数值会与课程答案不同。

## HITS 的排序方式 { #sec-1-hits-ranking }

### Slide 18 · How to Rank { #s18 }

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

**页面内容**：右上角重复了两组结果：Hub (N, MS, A) = (1.5, 0.402, 1.098)，Authority (N, MS, A) = (1.098, 1.098, 0.804)。正文：“Many ways”，排序有很多种方式：

1. “Rank in descending order of hub only”：只按 hub 值从大到小；
2. “Rank in descending order of authority only”：只按 authority 值从大到小；
3. “Rank in descending order of the value computed from both hub and authority (e.g., the sum of the hub value and the authority value)”：按一个综合两者的值排序，例如 hub + authority。

!!! example "例子 / 手算演示：三种排序（课件没有算，本站补全）"
    | 网页 | hub | authority | hub + authority |
    |---|---|---|---|
    | N | 1.5 | 1.098 | 2.598 |
    | MS | 0.402 | 1.098 | 1.500 |
    | A | 1.098 | 0.804 | 1.902 |

    - 只按 hub：N (1.5) > A (1.098) > MS (0.402)
    - 只按 authority：N = MS (1.098) > A (0.804)，N 和 MS **并列**
    - 按 hub + authority：N (2.598) > A (1.902) > MS (1.500)

!!! tip "考点"
    作业和历年题的标准问法：“Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores. (If there are any ties, rank the sites according to the alphabetical order.)” 做法：先求出**收敛后的归一化** hub 和 authority，逐个相加，按从大到小排序；并列时按题目给的规则（如字母序）。

!!! warning "易错点"
    - 要用**归一化**后的值相加，不要用未归一化的值（未归一化的 hub、authority 总量不同，直接相加没有意义）。
    - 这三种排序结果可能不同。这正是下一节 [Slide 20](#s20) 说的 HITS 的缺点：两个概念，不知道该以哪个为准。

---


### ✍️ 练习 · 2026 HW3 Q4 · 4 个网站的 HITS 权重（6 位小数）与按 hub + authority 排名 { #HW26-3-Q4 }

<span class="src src-hw26">2026 HW3 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 7](#s7)、[Slide 12](#s12)、[Slide 13](#s13)、[Slide 14](#s14)、[Slide 15](#s15)、[Slide 16](#s16)、[Slide 17](#s17)、[Slide 18](#s18)

历年同题：历年作业 HW3 Q9（图和问题完全相同，2026 版只多了一句 “express all fractional numbers up to 6 decimal places”）。2026 HW3 尚未公布官方解答，下面的答案**采用历年 HW3 Q9 的官方解答**（官方数值本身就是 6 位小数），迭代过程为本站补全。

!!! question "题目（原文）"
    **Q4 [20 Marks]**

    Assume that there are four web sites A, B, C and D. Suppose that (1) A points to B, (2) C and D point to each other and (3) A points to C.

    Consider the HITS algorithm. In this question, please express all fractional numbers up to 6 decimal places.

    (a) What are the normalized authority weight and the normalized hub weight for each site?
    (Note: You can write a program to find the answer for this question. But, you do not need to hand in the program.)

    (b) Suppose that each site is given a score which is defined to be the sum of its authority weight and its hub weight. Please rank the sites in descending order of the scores of the sites. (If there are any ties, please rank the sites according to the alphabetical order.)

??? success "分步解析与答案"
    **思路**：和 [Slide 12](#s12)–[Slide 17](#s17) 完全相同的套路：写邻接矩阵 $M$ → 算 $M^TM$、$MM^T$ → 从全 1 向量开始迭代，每轮归一化到**各分量之和 = 4（网站数）** → 收敛后的值就是 normalized authority / hub weight。(b) 再按 [Slide 18](#s18) 的第三种排名方式（hub + authority 之和）排序。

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

    例如 $(M^TM)_{CC}=2$：C 被 A、D 两个网页指向；$(M^TM)_{BC}=1$：A 同时指向 B 和 C。$(MM^T)_{AA}=2$：A 指向 2 个网页；$(MM^T)_{AD}=1$：A 和 D 都指向 C。

    官方解答：Since $\mathbf{h}=M\mathbf{a}$，$\mathbf{h}=MM^T\mathbf{h}$，$\mathbf{a}=M^T\mathbf{h}$，$\mathbf{a}=M^TM\mathbf{a}$。

    **Step 3：迭代 authority（本站补全的过程）**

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
        C 明明指向 D，D 也被 C 指向，但 C↔D 这个小环“互相捧”的增长速度（每轮约乘 1）比 A→{B, C} 这一块的增长速度（每轮约乘 2.618）慢，每次归一化后它的份额就被压小一截，最终趋于 0。从上表能看到 D 的 authority 每轮大约缩小为原来的 $1/2.618$。所以**必须迭代到收敛**，只迭代 5–7 轮会得到错误的非零小数。

        补充（不要求掌握）：收敛值的精确形式是 $2.472136=2\sqrt5-2$，$1.527864=6-2\sqrt5$；比例 $2.472136/1.527864=1.618034$，正好是黄金比例。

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

    ??? example "可选：题目允许用程序求解（Python，无需第三方库）"
        ```python
        def mul(A, v): return [sum(A[i][k]*v[k] for k in range(len(v))) for i in range(len(A))]
        def T(A): return [list(r) for r in zip(*A)]
        def mm(A, B): return [[sum(A[i][k]*B[k][j] for k in range(len(B))) for j in range(len(B[0]))] for i in range(len(A))]

        M = [[0,1,1,0],[0,0,0,0],[0,0,0,1],[0,0,1,0]]   # order A,B,C,D; M[i][j]=1 if i -> j
        n = len(M)
        MtM, MMt = mm(T(M), M), mm(M, T(M))
        a, h = [1.0]*n, [1.0]*n
        for _ in range(200):
            a = mul(MtM, a); a = [x*n/sum(a) for x in a]   # normalize: sum = n
            h = mul(MMt, h); h = [x*n/sum(h) for x in h]
        print([round(x, 6) for x in a])   # [0.0, 1.527864, 2.472136, 0.0]
        print([round(x, 6) for x in h])   # [2.472136, 0.0, 0.0, 1.527864]
        ```

    **考场标准答法（English）**

    > (a) The adjacency matrix (order A, B, C, D) is M = [[0, 1, 1, 0], [0, 0, 0, 0], [0, 0, 0, 1], [0, 0, 1, 0]]. Since h = Ma and a = Mᵀh, we have h = MMᵀh and a = MᵀMa. Iterating from the all-one vector and normalizing so that the sum of all elements equals 4, we obtain:
    > A: authority 0.000000, hub 2.472136; B: authority 1.527864, hub 0.000000; C: authority 2.472136, hub 0.000000; D: authority 0.000000, hub 1.527864.
    > (b) The scores of A, B, C, D are 2.472136, 1.527864, 2.472136 and 1.527864. Breaking ties alphabetically, the ranking is A, C, B, D.

!!! warning "易错点"
    - **归一化方式**：课程约定是“各分量之和 = 网站数”（[Slide 16](#s16)–[Slide 17](#s17)，3 个网页时和 = 3），本题是和 = 4。若按向量长度为 1 归一化，会得到 0.850651 / 0.525731，与课程答案不符。
    - **要迭代到收敛**：只迭代几轮时 D 的 authority、C 的 hub 还是非零小数（如第 5 轮 0.044444），6 位小数的答案会错。
    - **C 指向 D、D 被 C 指向**，直觉上以为 D 的 authority 不为 0，实际收敛到 0（见上面的“直观理解”）。
    - **平局规则**：A 与 C、B 与 D 都精确相等，要按字母顺序排，不能随意排。
    - 数值要写满 6 位小数，包括 0.000000。

## PageRank 算法 { #sec-1-pagerank-algorithm }

### Slide 19 · 目录：转到 PageRank { #s19 }

![L15 Slide 19](../assets/slides/L15/s019.jpg){ .slide loading=lazy }

和 [Slide 4](#s4) 同一个目录页 “Ranking Methods”，这次黄色虚线圈出 **PageRank Algorithm**，表示 HITS 讲完了，开始讲 Google 的 PageRank。

### Slide 20 · HITS 的缺点与 PageRank 的优点 { #s20 }

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

**页面内容**：

- **Disadvantage of HITS**：“Since there are two concepts, namely hubs and authorities, we do not know which concept is more important for ranking.” HITS 有两个概念（hub 和 authority），不知道哪个对排序更重要。[Slide 18](#s18) 列了三种排法，结果都不一样，没有标准答案。
- **Advantage of PageRank**：“PageRank involves only one concept for ranking.” PageRank 只有一个分数，排序不会有歧义。

!!! info "补充：HITS 与 PageRank 的其他区别（课件未提，供理解）"
    | | HITS | PageRank |
    |---|---|---|
    | 分数个数 | 两个（hub、authority） | 一个（PageRank 值） |
    | 是否依赖查询 | 依赖：每个查询先采样 base set 再迭代 | 课件例子在整张图上计算，与查询无关（一般可离线预先算好） |
    | 矩阵 | 0/1 邻接矩阵 $M$（行 = from） | 列随机矩阵 $M$（列 = from，元素 = 1/出度） |
    | 迭代 | $h=MM^Th$，$a=M^TMa$，每轮归一化 | $r=Mr$ 或 $r=0.8Mr+c$，总和自动保持不变 |

!!! tip "考点"
    简答题 “What is the disadvantage of HITS compared with PageRank?”：*HITS has two concepts (hubs and authorities), so we do not know which one is more important for ranking; PageRank involves only one concept for ranking.*

### Slide 21 · PageRank 用随机方法 (Stochastic approach) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

“PageRank Algorithm makes use of **Stochastic approach** to rank the pages.” PageRank 用“随机 (stochastic)”的方法给网页排序。

!!! note "前置知识：概率与随机游走 (random walk)"
    - **概率**：一件事发生的可能性，在 0 到 1 之间。所有可能结果的概率之和为 1。
    - **随机游走 / 随机冲浪者 (random surfer)**：想象一个上网的人，每一步从当前网页的所有出链中**等概率随机**点一个，跳到下一个网页。若当前网页有 2 个出链，各以概率 $1/2$ 点到；只有 1 个出链，就以概率 1 点它。
    - 这个人在网上走很久以后，停在每个网页的**长期概率**就反映了网页的重要性：被很多链接指向、尤其被重要网页指向的网页，走到的概率更大。PageRank 就是这个长期概率（课件把总和放大到网页个数 3，而不是 1）。

### Slide 22 · 随机矩阵 (Stochastic matrix) { #s22 }

![L15 Slide 22](../assets/slides/L15/s022.jpg){ .slide loading=lazy }

**例子的图**（右侧）：仍是 N = Netscape，MS = Microsoft，A = Amazon.com，但这张图**和 HITS 的图不同**。仔细看箭头，共 5 条边：

| 网页 | 出链 | 出度 |
|---|---|---|
| N | N → N（自环），N → A | 2 |
| MS | MS → A | 1 |
| A | A → N（左侧大弧），A → MS（底部弧线） | 2 |

（HITS 例子 [Slide 12](#s12) 中还有一条 N → MS，这里没有。）

**随机矩阵的定义**：

$$
M_{ij}=\begin{cases}\dfrac{1}{\text{out-degree}(j)} & \text{if page } j \text{ links to page } i\\ 0 & \text{otherwise}\end{cases}
$$

**列 = 出发网页 $j$，行 = 目标网页 $i$**。$M_{ij}$ 是随机冲浪者“从 $j$ 走到 $i$ 的概率”。

!!! example "例子 / 手算演示：按列构造随机矩阵"
    - **N 列**：N 有 2 个出链（N、A），各得 $1/2$ → N 行 0.5，MS 行 0，A 行 0.5；
    - **MS 列**：MS 只有 1 个出链（A）→ A 行 1，其余 0；
    - **A 列**：A 有 2 个出链（N、MS），各得 $1/2$ → N 行 0.5，MS 行 0.5，A 行 0。

    | $M$（行 = to，列 = from） | N | MS | A |
    |---|---|---|---|
    | **N** | 0.5 | 0 | 0.5 |
    | **MS** | 0 | 0 | 0.5 |
    | **A** | 0.5 | 1 | 0 |

    与课件一致。检查：每一**列**之和都是 1（N 列 $0.5+0+0.5$，MS 列 $0+0+1$，A 列 $0.5+0.5+0$）。

!!! note "前置知识：列随机矩阵 (column-stochastic matrix)"
    所有元素非负、且**每一列之和为 1** 的矩阵。第 $j$ 列是“从 $j$ 出发，下一步落在各网页的概率分布”，所以列和必须为 1。**行和没有要求**：例如 MS 行之和是 0.5，A 行之和是 1.5。

    与邻接矩阵的关系：随机矩阵 = **邻接矩阵的转置**，再把每一列除以该列之和（即出发网页的出度）。

!!! warning "易错点：两个 “M” 不是同一种矩阵"
    | | HITS 的 $M$（[Slide 12](#s12)） | PageRank 的 $M$（本页） |
    |---|---|---|
    | 名称 | adjacency matrix | stochastic matrix |
    | 元素 | 0 或 1 | $1/\text{out-degree}$ |
    | 方向 | **行** = from，列 = to | **列** = from，行 = to |
    | 求和性质 | 行和 = 出度 | **列和 = 1** |

    考试常常同时问 “What is the adjacency matrix?” 和 “What is the stochastic matrix?”（如 2020 Final Q9(a)(b)），一定要按各自的约定写，并标出行列顺序。

### Slide 23 · r = Mr 的迭代 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

**页面内容**：公式 **$r=Mr$**，$M$ 是上一页的随机矩阵；“Page Rank” 表格给出 Iteration 1, 2, 3, 4, 5, …, 33 的 (N, MS, A)；底部粉色框：“Microsoft (MS) is quite upset with this result. Microsoft decides to link only to itself from now on.”

**公式含义**：$r_i\leftarrow\sum_j M_{ij}r_j=\sum_{j\to i}\dfrac{r_j}{\text{out-degree}(j)}$。每个网页把自己当前的重要性**平均分给**它链接的网页，每个网页的新值就是它收到的份额之和。写成三条式子：

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)+1\cdot r(MS)
\end{aligned}
$$

!!! example "例子 / 手算演示：逐列计算（初值 $(1,1,1)$）"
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
    课件标为 Iteration 5 的那一列 (1.156, 0.531, 1.313)，按 $r=Mr$ 计算其实是**第 6 次**迭代的结果。真正的第 5 列是 **(1.25, 0.6875, 1.0625)**。验证：$M\times(1.25,0.6875,1.0625)^T$ 的 N 分量 $=0.625+0.53125=1.15625$、MS 分量 $=0.53125$、A 分量 $=0.625+0.6875=1.3125$，正好是课件的“第 5 列”。第 1–4 列和第 33 列都正确。考试手算时请按自己正确的迭代顺序写。

**收敛值的精确解**：在 $r=Mr$ 中令新旧值相等：

- 由 N 式：$r(N)=0.5r(N)+0.5r(A)\Rightarrow r(N)=r(A)$；
- 由 MS 式：$r(MS)=0.5r(A)$；
- A 式 $r(A)=0.5r(N)+r(MS)=0.5r(A)+0.5r(A)$ 自动成立，提供不了新信息；
- 加上总和约束 $r(N)+r(MS)+r(A)=3$：$r(A)+0.5r(A)+r(A)=2.5r(A)=3\Rightarrow r(A)=1.2$。

所以 **$r=(1.2,\ 0.6,\ 1.2)$**，与第 33 列一致。MS 只被 A 指向，而且 A 把票分了一半给 N，所以 MS 的分数最低（0.6），这就是“Microsoft is quite upset”的原因。

**为什么要 33 轮，而且数值来回振荡？（补充）** 这个 $M$ 的特征值是 $1$、$\approx0.309$、$\approx-0.809$。负的 $-0.809$ 让误差每轮变号（N 的值 1.25 → 1.125 → 1.25 → 1.156 …… 在 1.2 两侧来回跳），绝对值 0.809 接近 1，所以收敛慢，要 30 多轮才稳定到两位小数。

**为什么每一列的和永远是 3？** 因为 $M$ 每一列的和都是 1。证明（2026 课堂练习 11 Nov 的题目，原题设 3 个网页）：设 $r_n=Mr_0$，

$$
\begin{aligned}
\sum_{i=1}^{3}r_{n,i}&=\sum_{i=1}^{3}\sum_{j=1}^{3}m_{ij}\,r_{0,j}\\
&=\sum_{j=1}^{3}\Big(\sum_{i=1}^{3}m_{ij}\Big)r_{0,j}\\
&=\sum_{j=1}^{3}1\cdot r_{0,j}=\sum_{j=1}^{3}r_{0,j}
\end{aligned}
$$

第二个等号是交换求和次序、按列归并，第三个等号用了“每列之和为 1”。展开写就是：$r_{n,1}+r_{n,2}+r_{n,3}=(m_{11}+m_{21}+m_{31})r_{0,1}+(m_{12}+m_{22}+m_{32})r_{0,2}+(m_{13}+m_{23}+m_{33})r_{0,3}=r_{0,1}+r_{0,2}+r_{0,3}$。所以 PageRank 迭代**不需要**像 HITS 那样每轮归一化，总量自动守恒。

!!! note "前置知识：交换求和次序"
    $\sum_i\sum_j x_{ij}=\sum_j\sum_i x_{ij}$：一张表里所有数的总和，先按行加再相加，和先按列加再相加，结果一样。上面的证明就是把 9 项按 $r_{0,1},r_{0,2},r_{0,3}$ 分组（按列分组），每组的系数恰好是 $M$ 一列的和。

!!! tip "考点"
    - 计算题：给图 → 写随机矩阵 → 从 $(1,1,1)$ 迭代 $r=Mr$ 若干轮，或直接解方程组 $r=Mr$ 加上 $\sum r=n$。
    - 证明题：“Prove that the sum of the values in $r_n$ equals the sum of the values in $r_0$.” 关键一句：*Each column of the stochastic matrix sums to 1.* 然后按列归并。
    - 英文描述：*Each page distributes its PageRank equally among the pages it links to; a page's new PageRank is the sum of the shares it receives.*

!!! warning "易错点"
    - 只解 $r=Mr$ 会有无穷多组解（任何倍数都满足），必须加上“总和 = 网页数”这个条件才能定出唯一值。
    - 证明时是按**列**求和（列和 = 1），不是按行。行和不一定是 1。

---


### ✍️ 练习 · 2026 课堂练习 (18 Nov) Ex.11 Q2 · 同一个 3 网站图上的 PageRank { #EX26-18Nov-2 }

<span class="src src-ex26">2026 课堂练习 (18 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 21](#s21)、[Slide 22](#s22)、[Slide 23](#s23)

历年同题：历年课堂练习 EX11 Q2。题干取自 2019 年 Exercise 11（2026 题目纸不在资料中，老师 18 Nov 的答案与之一致）；逐步迭代表取自 2019 官方手写解答。

!!! question "题目（原文）"
    **Q2 PageRank Algorithm**

    The following shows three sites, namely x, y and z, with their linkage.

    [Same directed graph as Q1: x → y, x → z, y → x, z → x, z → y]

    (a) What is the stochastic matrix?<br>
    (b) Consider PageRank Algorithm. What are the values of page ranks of these three sites?

??? success "分步解析与答案"
    **思路**（[Slide 22](#s22)–[Slide 23](#s23)）：随机矩阵 (stochastic matrix) $M$ 的**第 $j$ 列**描述“随机浏览者从网页 $j$ 出发，下一步去各网页的概率”：$j$ 有 $d$ 条出链，就在它指向的每个网页那一行填 $1/d$。所以 **列 = 出发页，行 = 目标页，每列之和 = 1**。然后从 $\mathbf{r}=(1,1,1)$ 开始反复做 $\mathbf{r}\leftarrow M\mathbf{r}$，直到稳定。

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

    x 和 z 在稳定值附近来回摆动、越摆越小；每一列之和始终是 3（原因见下一题 [EX26-11Nov-2](#EX26-11Nov-2) 的证明）。

    **补充：直接解方程验算**。稳定时 $\mathbf{r}=M\mathbf{r}$，且 $x+y+z=3$：由 $z=0.5x$、$y=0.5x+0.5z=0.75x$，得 $x+0.75x+0.5x=2.25x=3$，所以 $x=4/3\approx1.333$，$y=1$，$z=2/3\approx0.667$。官方表格的 1.334 / 0.666 是迭代停在第 10 轮左右的值；2022 年课上白板写的是 (1.33, 1, 0.67)。

    **最终答案**：(a) 如上随机矩阵；(b) page ranks：x ≈ **1.334**，y = **1**，z ≈ **0.666**（即 4/3, 1, 2/3）。

    **考场标准答法（English）**

    > (a) The stochastic matrix (column = source page, row = destination page; order x, y, z) is M = [[0, 1, 0.5], [0.5, 0, 0.5], [0.5, 0, 0]]. Each column sums to 1.
    > (b) We iterate r = Mr starting from r = (1, 1, 1)ᵀ: (1.5, 1, 0.5), (1.25, 1, 0.75), (1.375, 1, 0.625), (1.313, 1, 0.688), … The page ranks converge to x = 1.334, y = 1, z = 0.666.

!!! warning "易错点"
    - **随机矩阵按列填**：x 的列是 $(0,0.5,0.5)^T$。不要把邻接矩阵按行除以出度就直接当答案，那样得到的是转置，方向反了。
    - HITS 的邻接矩阵是“行 = from”，PageRank 的随机矩阵是“列 = from”，两者方向相反。
    - 本题是不带阻尼的 $\mathbf{r}=M\mathbf{r}$（[Slide 23](#s23)），不要自己加 $0.8M\mathbf{r}+\mathbf{c}$。


### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 证明 PageRank 迭代保持向量各分量之和不变 { #EX26-11Nov-2 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 22](#s22)、[Slide 23](#s23)；也解释了 [Slide 26](#s26)、[Slide 29](#s29) 各列之和恒为 3

!!! question "题目（原文）"
    $\mathbf{r}_n = M\,\mathbf{r}_0$

    – Show that the sum of the values in $\mathbf{r}_n$ is equal to the sum of the value in $\mathbf{r}_0$ (Consider that there are 3 entries in $\mathbf{r}_n$ or $\mathbf{r}_0$)

    （$M$ 是 PageRank 的随机矩阵，[Slide 22](#s22)。）

??? success "分步解析与答案"
    **思路**：唯一要用的性质是：**随机矩阵的每一列之和都等于 1**（第 $j$ 列是从网页 $j$ 出发去各网页的概率，概率加起来是 1）。把 $\mathbf{r}_n$ 的三个分量相加后，按 $r_{0,1}$、$r_{0,2}$、$r_{0,3}$ **分组**（老师用绿、红、蓝三种颜色的波浪线标出同一组的项），每组的系数恰好是一列之和。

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

    **为什么有用**：PageRank 每迭代一步就是一次 $\mathbf{r}\leftarrow M\mathbf{r}$。由本结论，每一步的总和都不变，所以 [Slide 23](#s23) 和 [Slide 26](#s26) 的迭代表里每一列之和都是 3（从 (1, 1, 1) 出发），[EX11 Q2](#EX26-18Nov-2) 的每一列也是 3。重要度只是在网页之间“流动”，总量守恒。对 $\mathbf{r}_n=M^n\mathbf{r}_0$ 反复应用这一步的结论即可。

    （补充：前提是每个网页都至少有一条出链。若有网页没有出链，它那一列全是 0，总和就会减少。[Slide 25](#s25) 的 MS 只链向自己，列和仍是 1，所以总和仍守恒，只是全部流进了 spider trap。）

    **最终答案**：即上面的证明，结论为 sum of $\mathbf{r}_n$ = sum of $\mathbf{r}_0$。

    **考场标准答法（English）**

    > Since r_n = M r_0, we have r_{n,i} = m_{i1} r_{0,1} + m_{i2} r_{0,2} + m_{i3} r_{0,3} for i = 1, 2, 3.
    > Sum of the values in r_n = (m_{11} + m_{21} + m_{31}) r_{0,1} + (m_{12} + m_{22} + m_{32}) r_{0,2} + (m_{13} + m_{23} + m_{33}) r_{0,3}.
    > Since M is a stochastic matrix, the sum of each column of M is equal to 1, i.e., m_{1j} + m_{2j} + m_{3j} = 1 for j = 1, 2, 3.
    > Thus the sum of the values in r_n = r_{0,1} + r_{0,2} + r_{0,3}, which is the sum of the values in r_0.

    延伸真题：带阻尼的版本 $\mathbf{r}_n=0.8M\mathbf{r}_0+\mathbf{c}$（$\mathbf{c}=(0.2,0.2,0.2)^T$）在和为 3 时同样保持和为 3，见 [历年 Final 2020 Q9](../papers/final-2020.md#q9) 的 (d) 小题。

!!! warning "易错点"
    - 用的是**列和 = 1**，不是行和。随机矩阵的行和一般不等于 1（例如上题 x 那一行是 $0+1+0.5=1.5$）。
    - 证明里要明确写出 “each column of the stochastic matrix sums to 1” 这一句，这是得分点。
    - 题目要求 3 个分量，用题目给的记号 $r_{0,i}$、$r_{n,i}$、$m_{ij}$ 逐项写开，不要只写一句“显然”。

## Spider Trap（蜘蛛陷阱） { #sec-1-spider-trap }

### Slides 24–25 · Microsoft 改成只链接自己 { #s24 }
<span id="s25"></span>

![L15 Slide 25](../assets/slides/L15/s025.jpg){ .slide loading=lazy }

??? abstract "查看第 24–25 页原图（逐步展示）"
    ![L15 Slide 24](../assets/slides/L15/s024.jpg){ .slide loading=lazy }
    ![L15 Slide 25](../assets/slides/L15/s025.jpg){ .slide loading=lazy }

**第 24 页**：重新展示原来的图和随机矩阵（与 [Slide 22](#s22) 相同，只是去掉了名字说明）：

$$
M_{\text{old}}=\begin{bmatrix}0.5&0&0.5\\0&0&0.5\\0.5&1&0\end{bmatrix}
$$

**第 25 页**：执行上一页的“Microsoft decides to link only to itself”。图上 **M → A 的箭头消失了**，M 上多了一个**自环**；A → M、A → N、N → N、N → A 都保持不变。随机矩阵只有 **MS 列**改变：

| | N | MS（旧 → 新） | A |
|---|---|---|---|
| **N** | 0.5 | 0 → 0 | 0.5 |
| **MS** | 0 | 0 → **1** | 0.5 |
| **A** | 0.5 | 1 → **0** | 0 |

$$
M_{\text{new}}=\begin{bmatrix}0.5&0&0.5\\0&1&0.5\\0.5&0&0\end{bmatrix}
$$

MS 现在的唯一出链是自己，出度为 1，所以 $M_{MS,MS}=1$。每一列之和仍为 1，所以这仍是一个合法的随机矩阵，总和守恒的证明依然成立。

### Slide 26 · 迭代结果：Microsoft 吸走全部重要性 { #s26 }

![L15 Slide 26](../assets/slides/L15/s026.jpg){ .slide loading=lazy }

**页面内容**：仍用 $r=Mr$，矩阵换成新的 $M$；表格给出 Iteration 1–5 和第 40 次；粉色框：“Microsoft (MS) is happy. It is the most important now. Others is not happy.”

新的更新式：

$$
\begin{aligned}
r(N)&\leftarrow0.5\,r(N)+0.5\,r(A)\\
r(MS)&\leftarrow r(MS)+0.5\,r(A)\\
r(A)&\leftarrow0.5\,r(N)
\end{aligned}
$$

!!! example "例子 / 手算演示：逐列计算（与课件一致）"
    | Iteration | N $=0.5N+0.5A$ | MS $=MS+0.5A$ | A $=0.5N$ | 和 |
    |---|---|---|---|---|
    | 1 | 1 | 1 | 1 | 3 |
    | 2 | $0.5+0.5=1$ | $1+0.5=1.5$ | $0.5$ | 3 |
    | 3 | $0.5+0.25=0.75$ | $1.5+0.25=1.75$ | $0.5$ | 3 |
    | 4 | $0.375+0.25=0.625$ | $1.75+0.25=2$ | $0.375$ | 3 |
    | 5 | $0.3125+0.1875=0.5$ | $2+0.1875=2.188$ | $0.3125$ | 3 |
    | … | … | … | … | 3 |
    | 40 | ≈ 0 | ≈ 3 | ≈ 0 | 3 |

    本站验算第 40 次为 (0.0003, 2.9995, 0.0002)，四舍五入就是课件的 (0, 3, 0)。

**为什么 MS 会吸走一切？**

- MS 的值**只进不出**：它把自己的全部 PageRank 都给自己（自环概率 1），每轮还从 A 那里多收 $0.5r(A)$。所以 $r(MS)$ 单调增加。
- N 和 A 之间互相传递，但每轮 A 都有一半漏给 MS：$r(N)+r(A)$ 每轮减少 $0.5r(A)$。N、A 这一块的矩阵 $\begin{bmatrix}0.5&0.5\\0.5&0\end{bmatrix}$ 的最大特征值约 0.809 < 1，所以 $r(N)$、$r(A)$ 按约 $0.809^k$ 衰减到 0。
- 精确解：$r(MS)=r(MS)+0.5r(A)\Rightarrow r(A)=0$；代入 $r(A)=0.5r(N)\Rightarrow r(N)=0$；由总和 3 得 $r(MS)=3$。极限就是 **(0, 3, 0)**。

### Slide 27 · Spider trap 的定义 { #s27 }

![L15 Slide 27](../assets/slides/L15/s027.jpg){ .slide loading=lazy }

**页面内容**：左图是原来的图（MS → A），右图是修改后的图（MS 只有自环）。标注框：

- 左下：“**Spider trap**: a group of one or more pages that have no links out of the group will eventually accumulate all the importance of the web.”
- 右下：“Microsoft has become a spider trap.”
- 底部黄框：“How to solve it?”（引出下一页）

**定义拆解**：spider trap（蜘蛛陷阱）是**一组**网页（可以只有 1 个，也可以有多个），组内网页的链接**都不指向组外**（组内互相链接、或链接自己都可以）。随机冲浪者一旦走进这组网页就出不来，于是迭代下去，这组网页会**吸走整个 Web 的全部重要性**，组外网页的 PageRank 都趋于 0。

**怎么判断一个图里有没有 spider trap**：找一个网页集合 $S$，使得 $S$ 里任何网页的出链都落在 $S$ 内，即没有从 $S$ 指向 $S$ 外的边。

- 本例右图：$S=\{MS\}$，MS 唯一的出链指向自己 → 是 spider trap。
- 本例左图：任取一个真子集，都有指向组外的链接（如 $\{MS\}$ 有 MS → A，$\{N,A\}$ 有 A → MS，$\{MS,A\}$ 有 A → N），所以没有 spider trap。
- 多网页的陷阱例子（历年 HW3 Q8 的类型）：若 Q → S、S → Q，且 Q、S 都不链接其他网页，那么 $\{Q,S\}$ 就是一个 spider trap。

!!! tip "考点"
    - “Is there any spider trap? If yes, give the set of pages that form it.” 找出没有向外链接的网页集合。
    - “Site x would like to become a spider trap. List the operations x has to do.”（2020 Final Q9(c)）思路：仿照课件里 MS 的做法，x 必须**删除所有指向其他网页的链接**，让自己的出链只留在组内。课件例子是只保留 / 加上一条指向自己的链接（自环）。
    - 英文定义原句要会写：*A spider trap is a group of one or more pages that have no links out of the group; it will eventually accumulate all the importance of the web.*

!!! warning "易错点"
    - Spider trap 是“**组外**没有出链”，组内可以有链接，不要求“完全没有出链”。
    - （补充，课件未讲）完全没有出链的网页通常叫 **dead end（死胡同）**。它在随机矩阵里对应全 0 的一列，列和不是 1，重要性会**漏掉**，总和不再守恒，和 spider trap 的“吸走全部重要性”是两种不同的问题。课件的 MS 是靠一条**自环**变成 spider trap 的，作答时以课件的做法为准。

---

## 解决 Spider Trap：r = 0.8Mr + c { #sec-1-pagerank-taxation }

### Slide 28 · 带“税”的 PageRank 公式 { #s28 }

![L15 Slide 28](../assets/slides/L15/s028.jpg){ .slide loading=lazy }

**页面内容**：上面是原来的 $r=Mr$ 和 spider trap 情形下的 $M$；下面是新公式

$$
r=0.8\times Mr+c,\qquad c=\begin{bmatrix}0.2\\0.2\\0.2\end{bmatrix}
$$

**直观解释（随机冲浪者 + 随机跳转）**：冲浪者每一步

- 以概率 **0.8** 按原来的方式，随机点当前网页的一个出链（对应 $0.8\times Mr$）；
- 以概率 **0.2** 不点链接，而是**随机跳到任意一个网页**（每个网页概率相同），比如直接在地址栏输入网址（对应 $c$）。

**$c$ 为什么是 0.2？** 总重要性是 3。每轮有 $0.2\times3=0.6$ 的重要性被“收走”，再平均分给 3 个网页，每个得 $0.6/3=0.2$。一般形式（补充）：$n$ 个网页、总和为 $n$、跟随链接的概率为 $\beta$ 时，$c$ 的每个分量是 $1-\beta$。

**为什么能解决 spider trap？** 即使冲浪者掉进 MS 的陷阱，每一步也有 20% 的概率跳出去。从“重要性”的角度看，MS 每轮必须把 20% 的重要性交出来平均分给所有网页，像交了一笔“税” (taxation)，所以不能独占全部重要性。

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
    - （补充）0.8 常叫 damping factor（阻尼系数），Google 原始论文用 0.85。本课考试一律用课件的 0.8 和 0.2。

### Slide 29 · 新公式的迭代结果 { #s29 }

![L15 Slide 29](../assets/slides/L15/s029.jpg){ .slide loading=lazy }

**页面内容**：$r=0.8\times Mr+c$，$M$ 仍是 spider trap 情形的矩阵（MS 列为 (0, 1, 0)）；表格给出 Iteration 1–5 和第 20 次；粉色框：“We have a more reasonable distribution of importance than before.”

!!! example "例子 / 手算演示：逐列计算（与课件一致）"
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
| 原图，$r=Mr$（[Slide 23](#s23)） | 1.2 | 0.6 | 1.2 |
| MS 成为陷阱，$r=Mr$（[Slide 26](#s26)） | 0 | 3 | 0 |
| MS 成为陷阱，$r=0.8Mr+c$（本页） | 0.636 | 1.909 | 0.455 |

MS 仍然最高（它的结构还是“陷阱”，每轮只交出 20%），但 N 和 A 不再变成 0。这就是 “a more reasonable distribution of importance”。按这个结果排序：MS > N > A。

!!! tip "考点"
    给一个带 spider trap 的图，要求写 $r=0.8Mr+c$ 的方程，迭代几轮或解出收敛值，再排序。手算套路：先写 $Mr$ 的每个分量，再“×0.8 + 0.2”。解方程时，先用只含一两个未知数的式子（如本例的 A 式）代入消元。

---


### ✍️ 练习 · 历年作业 HW3 Q8 · PageRank 与 spider trap；HITS 的 root set 与 base set { #PHW3-Q8 }

<span class="src src-hwpast">历年作业 HW3 Q8</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 9](#s9)、[Slide 22](#s22)、[Slide 23](#s23)、[Slide 26](#s26)、[Slide 27](#s27)、[Slide 28](#s28)、[Slide 29](#s29)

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
    **Part (a) 思路**：按 [Slide 22](#s22) 构造随机矩阵（列 = 出发页），按 [Slide 27](#s27) 找 spider trap，按 [Slide 28](#s28)–[Slide 29](#s29) 用 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$ 迭代求排名。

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

    [Slide 27](#s27) 的定义：*a group of one or more pages that have no links out of the group*（一组网页，没有任何链接指向组外），它最终会吸走全部重要度。

    {Q, S}：Q 只指向 S，S 只指向 Q，没有链接离开这个组，而 R → S 还会不断把重要度送进来。所以 **Yes，spider trap 是 {Q, S}**。（{P, R} 不是，因为 R 有一条链接指向组外的 S。）

    **Step 3：(a)(iii) 要解的方程**

    为了避免 spider trap 吸走全部重要度，课件 [Slide 28](#s28) 用 $\mathbf{r}=0.8M\mathbf{r}+\mathbf{c}$，$\mathbf{c}$ 的每个分量是 0.2：

    $$
    \begin{bmatrix}P\\Q\\R\\S\end{bmatrix} = 0.8\begin{bmatrix}0&0&0.5&0\\0&0&0&1\\1&0&0&0\\0&1&0.5&0\end{bmatrix}\begin{bmatrix}P\\Q\\R\\S\end{bmatrix} + \begin{bmatrix}0.2\\0.2\\0.2\\0.2\end{bmatrix}
    $$

    直观理解：浏览者每一步有 80% 的概率沿链接走，另外 20% 的概率“随机跳”到任意网页，所以不会永远困在 {Q, S} 里。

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

    补充：也可以直接解上面的线性方程组。由 $P=0.4R+0.2$ 与 $R=0.8P+0.2$ 得 $P=7/17\approx0.41$，$R=9/17\approx0.53$；再由 $Q=0.8S+0.2$ 与 $S=0.8Q+0.4R+0.2$ 得 $S=27/17\approx1.59$，$Q=25/17\approx1.47$。四者之和 $=68/17=4$，与迭代结果一致。

    **Part (b) 思路**：按 [Slide 9](#s9) 的 Sampling Step（和 11 Nov 老师补充的 “Raymond Wong” 例子同一套路）。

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

| 内容 | 公式 / 规则 | 出处 |
|---|---|---|
| authority 定义 | $a(v)=\sum_{u\to v}h(u)$（指向 $v$ 的网页的 hub 之和） | [Slide 7](#s7) |
| hub 定义 | $h(v)=\sum_{v\to u}a(u)$（$v$ 指向的网页的 authority 之和） | [Slide 7](#s7) |
| 邻接矩阵 | $M_{ij}=1$ 当且仅当 $i\to j$（行 = from，列 = to） | [Slide 12](#s12) |
| HITS 矩阵式 | $h=Ma$，$a=M^Th$ | [Slides 12–13](#s12) |
| HITS 迭代式 | $h=MM^Th$，$a=M^TMa$ | [Slide 14](#s14) |
| HITS 归一化 | 每轮把向量缩放到“各分量之和 = 网页个数” | [Slide 16](#s16) |
| 随机矩阵 | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$（列 = from，行 = to），每列和为 1 | [Slide 22](#s22) |
| 基本 PageRank | $r=Mr$，初值 $(1,1,1)^T$，总和自动保持为 3 | [Slide 23](#s23) |
| 带 taxation 的 PageRank | $r=0.8Mr+c$，$c=(0.2,0.2,0.2)^T$，总和仍为 $0.8\times3+0.6=3$ | [Slide 28](#s28) |

**二、课件例子的答案（背下来用于自查）**

| 例子 | N | MS | A |
|---|---|---|---|
| HITS hub（[Slide 16](#s16)） | 1.5 | 0.402 | 1.098 |
| HITS authority（[Slide 17](#s17)） | 1.098 | 1.098 | 0.804 |
| hub + authority（[Slide 18](#s18)） | 2.598 | 1.500 | 1.902 |
| PageRank $r=Mr$（[Slide 23](#s23)） | 1.2 | 0.6 | 1.2 |
| spider trap $r=Mr$（[Slide 26](#s26)） | 0 | 3 | 0 |
| spider trap $r=0.8Mr+c$（[Slide 29](#s29)） | 7/11 ≈ 0.636 | 21/11 ≈ 1.909 | 5/11 ≈ 0.455 |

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
9. 课件 [Slide 23](#s23) 标为 Iteration 5 的列实际是第 6 次迭代，真正的第 5 列是 (1.25, 0.6875, 1.0625)。
10. Spider trap 是“组外没有出链”，可以是多个网页组成的一组；完全没有出链的 dead end 是另一回事（补充）。

**六、与其他章节的联系**

- [L16 图的高级话题](L16-graph-advanced.md)：随机游走、hitting time、commute time、personalized PageRank 都要用到本章的**列随机矩阵**（2022 Final Q7(a) 要求写出随机矩阵，约定与本章相同）。
- L17 GNN：每个节点从邻居收集信息、迭代更新，与 HITS / PageRank“从邻居累加分数”的思路相通（补充）。
- 线性代数视角（补充）：HITS 是对 $MM^T$、$M^TM$ 做**幂迭代**求主特征向量；PageRank 求的是随机矩阵特征值 1 对应的特征向量（马尔可夫链的平稳分布）。
