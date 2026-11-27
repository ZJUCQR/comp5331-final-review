# L12 · 数据仓库 (Data Warehouse)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 12 · `12-datawarehouse.ppt` · 共 47 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q8(a) · 数据仓库：由 Q3 得 COUNT(part)；由 Q5+Q3 得 AVG(part)，访问代价 2GB](../papers/final-2019.md#q8a)；[历年 Final 2020 Q4 · 视图格上贪心选 4 个物化视图（b, d, g, i）](../papers/final-2020.md#q4)；[历年 Final 2022 Q6 · 数据仓库视图选择：Gain 函数的三个性质（收益递减、父视图反例、次模性）](../papers/final-2022.md#q6)
    - **本章作业 / 课堂练习（5 道，已嵌入讲义对应位置）**：[历年作业 HW3 Q5 · 物化视图的优点与缺点](#PHW3-Q5)；[2026 HW3 Q1 · 由物化视图回答 COUNT / AVG 查询及最小访问代价](#HW26-3-Q1)；[2026 课堂练习 (30 Oct) Ex.8 Q1 · 数据立方体：物化 sc（及 ps）的 Gain](#EX26-30Oct-3)；[2026 课堂练习 (4 Nov) Ex.8 Q2 · 贪心算法选 3 个视图物化](#EX26-4Nov-1)；[历年作业 HW3 Q6 · 存储预算 X 与查询概率 p(v) 下的视图选择](#PHW3-Q6)

## 本章导学 { #intro }

**这一章解决什么问题？** 一家公司有一张很大的销售明细表（课件例子：约 6M 条“零件–供应商–客户–售价”记录）。管理层经常问“每个客户一共买了多少钱？”“每个零件的总销售额？”这类**聚合查询 (aggregate query)**。如果每次都在原始数据库上现算，就要扫描全部数据，可能要等 1 天到 1 周。**数据仓库 (data warehouse)**，也叫 **OLAP (Online Analytical Processing)**，的做法是**提前把一些 group-by 结果算好存起来**，这叫**物化 (materialize)**。用户查询时直接读这些预计算的结果，响应就很快。

但全部预算太占空间，于是本章真正研究的问题是：

> **最多只能物化 $k$ 个视图 (view) 时，选哪 $k$ 个，能让所有查询的总代价下降得最多？**

全章的逻辑链：

1. **建模**：三个维度 part / supplier / customer 构成**数据立方体 (data cube)**，它的 $2^3=8$ 种 group-by 组合构成一个**视图格 (lattice of views)**。用“访问代价 = 所用物化视图的大小”来衡量查询代价，并定义 **Gain**（物化后总代价下降了多少）。
2. **难度**：“选 $k$ 个视图使 Gain 最大”（Selective Materialization Problem）是 **NP-hard** 的，证明方法是从 Exact Cover by 3-Sets 归约过来。
3. **算法**：**贪心算法 (greedy algorithm)**。每一轮选当前 **benefit** $B(v,S)$ 最大的视图，课件给了完整的手算表格。
4. **性能**：贪心不一定最优。课件反例中贪心得 6241，最优是 8200，比值 0.7611。但已被证明贪心至少能拿到最优值的 **0.63**（约 $1-1/e$）。

**在数据挖掘里的位置（补充）**：在经典的 KDD（数据库中的知识发现）流程里，数据仓库属于“数据整合与存储、为分析服务”的基础设施层，挖掘与 OLAP 分析都建立在它之上。本章不讲挖掘算法本身，而是讲“怎样让分析查询跑得快”，属于数据库与算法（NP-hard + 近似算法）的交叉。本章内容一般认为出自 Harinarayan, Rajaraman & Ullman, SIGMOD 1996《Implementing Data Cubes Efficiently》（补充；课件第 47 页只说“the paper”）。

**学习路线（全章 47 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–5](#s1) | 数据仓库与 OLAP 基本概念 | 什么是数据仓库；预计算结果；优点：查询快；本章大纲 |
| [6–9](#s6) | 数据立方体与视图格 | 表 T；数据立方体；GROUP BY 聚合；8 个视图的格与大小 |
| [10–13](#s10) | 物化代价与 Gain | 全物化 / 只物化顶层 / 顶层 + ps 三种情形；Gain 定义；选择性物化问题 |
| [14–20](#s14) | NP-hardness | 决策版本 SMD；Exact Cover by 3-Sets (XC)；XC → SMD 的归约与例子 |
| [21–37](#s21) | 贪心算法 | 修改后的格；benefit $B(v,S)$；贪心伪代码；两轮完整手算，结果 $\{ps,c\}$，Gain = 21.5M |
| [38–47](#s38) | 贪心的性能分析 | 反例：贪心 6241 vs 最优 8200；比值 0.7611；下界 0.63 |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 本站补课位置 |
|---|---|---|
| 数据库表、元组 (tuple)、视图 (view) | 全章 | [Slide 2](#s2)、[Slide 6](#s6) |
| SQL 的 GROUP BY 与聚合函数 SUM/COUNT/AVG/MAX/MIN | 视图的含义 | [Slide 8](#s8) |
| 偏序、格 (lattice)、祖先/后代 | 视图之间“谁能算出谁” | [Slide 9](#s9) |
| 集合记号 $\cup$、$\subseteq$、$\in$、$\notin$ | Gain、benefit 公式 | [Slide 13](#s13) |
| P / NP / NP-complete / NP-hard、决策问题、多项式归约 | NP-hardness 证明 | [Slide 15](#s15)、[Slide 16](#s16)、[Slide 18](#s18) |
| 贪心算法的思想 | 算法部分 | [Slide 25](#s25) |
| 近似比 (approximation ratio)、自然常数 $e$ | 性能分析 | [Slide 46](#s46) |

!!! tip "考试重要度：高（历年几乎每份 Final 都有一道 20–25 分的大题）"
    根据本站收集的历年题目：

    - **2019 Final Q8(a)**、**往年 HW3 Q7**、**2026 HW3 Q1**：给表 T(part, supplier, customer, price) 和若干 SUM / COUNT / AVG 查询，问“能否只用某个物化结果算出另一个查询”和“最小访问代价”（对应 [Slide 8](#s8)–[Slide 12](#s12)）。
    - **2020 Final Q4**、**EX08 Q2**：给一个格，用贪心算法选 $k$ 个视图，**要求画出每轮的 benefit 表**（对应 [Slides 26–37](#s26)）。
    - **EX08 Q1**：算 $\text{Gain}(\{sc,\text{top}\},\{\text{top}\})$ 等（对应 [Slide 13](#s13)）。
    - **2022 Final Q6**：Gain 函数的性质判断（物化更多视图后再加视图的增益不会更大，即“边际收益递减 / submodularity”；父视图不一定比子视图更有益），对应 [Slide 24](#s24)、[Slide 46](#s46)。
    - **往年 HW3 Q5**：物化视图的优缺点（[Slide 4](#s4)）。**往年 HW3 Q6**：把“选 $k$ 个”推广为“空间上限 $X$ + 查询概率不均”的贪心（[Slide 25](#s25)）。

---

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### Slide 1 · 标题页：Data Warehouse { #s1 }

![L12 Slide 1](../assets/slides/L12/s001.jpg){ .slide loading=lazy }

COMP5331 第 12 讲，主题是**数据仓库 (Data Warehouse)**，由 Raymond Wong 准备并讲授。本讲篇幅不长（47 页），但历年期末几乎每年都考，而且考的都是**能手算的题**（求 Gain、跑贪心、判断聚合查询能否由物化结果推出）。

---

### Slide 2 · 数据仓库 = OLAP { #s2 }

![L12 Slide 2](../assets/slides/L12/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

- 数据仓库也叫 **联机分析处理 (Online Analytical Processing, OLAP)**。
- 很多公司都用数据仓库来做分析（例如销售统计、报表、决策支持）。

!!! note "前置知识：数据库、表、视图"
    - **关系数据库 (relational database)** 把数据存成一张张**表 (table)**，每一行叫一个**元组 (tuple / record)**，每一列是一个**属性 (attribute)**。
    - **查询 (query)**：用 SQL 之类的语言向数据库要结果，例如“每个客户的总消费”。
    - **视图 (view)**：一个查询的结果本身也是一张表，叫视图。普通视图只保存“查询语句”，每次用的时候现算。**物化视图 (materialized view)** 则把结果真正算出来**存到磁盘上**，以后直接读，不用再算。本章说的 “materialize a view” 就是“把这个查询的结果预先算好存起来”。

!!! info "直观理解：OLTP vs OLAP（补充）"
    - 日常业务系统（下单、转账）叫 **OLTP (Online Transaction Processing)**：每次操作只读写少量记录，追求事务正确、响应快。
    - **OLAP** 是“分析型”的：一次查询要汇总**海量**历史数据（求和、求平均、分组统计），关心的是**复杂聚合查询的速度**。数据仓库就是专门为 OLAP 设计的存储与预计算系统。

!!! tip "考点"
    英文表述：*A data warehouse, also called OLAP (Online Analytical Processing), is used by many corporations for data analysis. It pre-computes (materializes) the results of aggregate queries so that users get fast query response.*

---

### Slide 3 · 为什么需要数据仓库：预计算结果 { #s3 }

![L12 Slide 3](../assets/slides/L12/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：图里有上下两种架构。

1. **上半部分（没有数据仓库）**：`Users` 直接把 **Query**（查询）发给 `Databases`（左箭头），数据库算完再把结果返回给用户（右箭头）。气泡里写着：**Need to wait for a long time (e.g., 1 day to 1 week)**，用户要等很久，比如 1 天到 1 周。原因是分析型查询要扫描、分组、汇总全部原始数据，数据量巨大。
2. **下半部分（有数据仓库）**：`Databases` 先把数据送进 `Data Warehouse`，数据仓库里存的是 **Pre-computed results（预先算好的结果）**。用户的查询发给数据仓库，直接读预计算结果，很快就能返回。

**为什么**：分析型查询的模式比较固定（按某几个维度分组求和/平均），可以**事先算好**，相当于“用空间换时间”。代价是要多占存储，而且原始数据更新时，预计算结果也要跟着更新。这正是本章后面要权衡的东西：**算哪些、存哪些**。

!!! info "直观理解"
    就像考试前把常考公式的推导结果整理在小抄上：考试时直接查，不用每次从头推。但小抄的篇幅有限，只能挑最有用的写，这就是后面“只能物化 $k$ 个视图”的问题。

---


!!! quote "2026 课上老师补充（28 Oct）"
    老师在白板上画了一个绿色方框，标着 **storage**（存储），框里是一张“查询 → 预先存好的答案”的对照表：

    | 查询 (query) | 查询内容 | 存好的答案 (answer) |
    |---|---|---|
    | $q_1$ | to extract a list of students living in UST | $a_1$: Raymond, Mary |
    | $q_2$ | to extract a list of students living in TKO | $a_2$: Chris, John |
    | ⋮ | ⋮ | ⋮ |
    | $q_{1000}$ | 〃（同类查询） | $a_{1000}$ |

    **老师想说明什么**：数据仓库的核心思想就是 [Slide 3](#s3) 下半部分的 *Pre-computed results*：把**预计会被问到的查询**的答案**事先算好、存起来**。用户问 $q_1$ 时，系统直接取出存好的 $a_1$，不用再到原始数据库上跑一个可能要“1 天到 1 周”的查询。

    - **好处**：查询几乎立刻返回，也就是 [Slide 4](#s4) 的 *Fast Query Response*。
    - **代价**：这 1000 个答案都要占存储空间；原始数据一变，存好的答案也要跟着更新。从 [Slide 10](#s10) 开始讨论的“到底物化哪些视图”，权衡的正是这个代价。

    第一节课（9 Sept）的手写笔记 P.1 也画过几乎一样的图（$q_1$：住在 UST 的学生 → Ray, Peter, Mary；旁边标 “stored”），可见这是老师反复强调的基本思想。

    **英文表述**：*A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### Slide 4 · 优点：查询响应快 { #s4 }

![L12 Slide 4](../assets/slides/L12/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：数据仓库的优点是 **Fast Query Response（查询响应快）**，因为结果是预计算好的。

!!! tip "考点（往年 HW3 Q5 原题：物化视图的优缺点）"
    往年作业问过：*Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?* 官方答案要点：

    - **Advantages**：(1) *We have a shorter query time.* (2) *It is easier for the users to perform data analysis.*
    - **Disadvantages**：(1) *It requires additional storage.* (2) *Updates over original data require to update the materialized views.*

    课件这一页只写了优点；“占空间”在 [Slide 10](#s10) 出现（“This wastes a lot of space”），“更新维护”是常识性补充，要记住一起答。

---

### Slide 5 · 本章大纲：Problem → Data Warehouse { #s5 }

![L12 Slide 5](../assets/slides/L12/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：本章大纲，三大块：

- **Problem（问题）**：① Data Warehouse（问题背景与建模）；② NP-hardness（问题有多难）。
- **Algorithm（算法）**：贪心算法。
- **Performance Study（性能分析）**：贪心算法有多好 / 多坏。

黄色虚线圈住了 **Problem**，表示接下来先讲问题建模（第 6–13 页）。这一大纲在第 14、23、38 页还会再出现，每次圈住下一部分。

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### Slide 6 · 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L12 Slide 6](../assets/slides/L12/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：绿色框交代业务背景：**Parts are bought from suppliers and then sold to customers at a sale price SP**，即零件从供应商处买进，再以售价 SP 卖给客户。

于是有一张表 **Table T**，4 列：

| part | supplier | customer | SP |
|---|---|---|---|
| p1 | s1 | c1 | 4 |
| p3 | s1 | c2 | 3 |
| p2 | s3 | c1 | 7 |
| … | … | … | … |

- 第 1 行：零件 p1 从供应商 s1 进货，卖给客户 c1，售价 4。
- 第 2 行：零件 p3 从 s1 进货，卖给 c2，售价 3。
- 第 3 行：零件 p2 从 s3 进货，卖给 c1，售价 7。
- “…” 表示还有很多行（后面会说约 6M 行）。

**术语（补充）**：part、supplier、customer 是**维度 (dimension)**，也就是我们按它来分组、切片的属性；SP 是**度量 (measure)**，也就是被求和、求平均的数值。

!!! warning "易错点"
    考试题里这张表常写成 T: (part, supplier, customer, **price**)，含义完全一样，SP 就是 price。题目还会给“表的总大小（如 10GB、20GB）”，它就对应本章格里的“top view”的大小。

---

### Slide 7 · 数据立方体 (Data Cube) { #s7 }

![L12 Slide 7](../assets/slides/L12/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：把表 T 画成一个**三维立方体**，称为 **data cube**。

- 横轴 **part**：p1, p2, p3, p4, p5；
- 竖轴 **customer**：c1, c2, c3, c4；
- 纵深轴 **supplier**：s1, s2, s3, s4（s1 在最前面一层）。

每个小格子对应一个 (part, supplier, customer) 组合，格子里填该组合的售价 SP。图中能看到的两个数：

- 前面一层（supplier = s1）中，(p1, c1) 格子里是 **4**：对应 T 的第 1 行 (p1, s1, c1, 4)；
- 同一层中，(p3, c2) 格子里是 **3**：对应 T 的第 2 行 (p3, s1, c2, 3)。

右上角两个**红色箭头**正指向表 T 的这两行，说明“表里的一行 = 立方体里的一个格子”。第 3 行 (p2, s3, c1, 7) 在 s3 那一层，被前面的层挡住了，所以图里看不到。

这个小立方体共有 $5\times4\times4=80$ 个格子，没有交易的组合就是空格。

**为什么**：把数据看成多维立方体后，“按某些维度汇总”就变成“沿某些轴把立方体压扁求和”。例如对 supplier 轴压扁，就得到 part × customer 的二维表（下一页的 “pc”）。

!!! info "直观理解"
    一个 Excel 透视表只能同时看两个维度；data cube 是“多维的透视表”。group by 哪些维度，就相当于保留哪些轴、把其余轴压扁。

---

### Slide 8 · GROUP BY 聚合查询与视图大小 { #s8 }

![L12 Slide 8](../assets/slides/L12/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：两条 SQL 查询及其结果。

**左边查询**（按 part、customer 分组求总售价）：

```text
select part, customer, SUM(SP)
from table T
group by part, customer
```

结果（只看 T 中显示的 3 行）：

| part | customer | SUM(SP) |
|---|---|---|
| p1 | c1 | 4 |
| p3 | c2 | 3 |
| p2 | c1 | 7 |

3 行的 (part, customer) 组合互不相同，所以每组只有一行，SUM 就等于原来的 SP。下方绿色标签 **“pc 3”**：这个视图叫 **pc**（group by **p**art, **c**ustomer），它有 **3** 行，即**视图大小为 3**。

**右边查询**（只按 customer 分组）：

```text
select customer, SUM(SP)
from table T
group by customer
```

结果：

| customer | SUM(SP) |
|---|---|
| c1 | 11 |
| c2 | 3 |

手算核对：c1 出现在 (p1, s1, c1, 4) 和 (p2, s3, c1, 7) 两行，$4+7=11$；c2 只在 (p3, s1, c2, 3) 一行，SUM = 3。标签 **“c 2”**：视图 **c** 的大小为 **2** 行。

底部气泡：圈住的 SUM(SP) 也可以换成 **AVG(SP), MAX(SP), MIN(SP), …**，即其他聚合函数。

**关键观察**（为下一页铺垫）：右边的 c 视图可以**直接由左边的 pc 视图算出**：把 pc 结果中 customer = c1 的行加起来，$4+7=11$；c2 为 3。不需要回到原表 T。一般地，**分组属性更少（更粗）的视图可以由分组属性更多（更细）的视图算出**。这就是后面视图格的“边”的含义。

!!! note "前置知识：SQL 的 GROUP BY 与聚合函数"
    - `GROUP BY A, B`：把 A、B 取值完全相同的行放进同一组，每组输出一行。
    - **聚合函数 (aggregate function)** 对每组内的数值做汇总：`SUM` 求和，`COUNT` 计数（行数），`AVG` 平均，`MAX` 最大，`MIN` 最小。
    - 结果的行数 = 不同分组值组合的个数。这就是本章所说的**视图大小 (view size)**。
    - 没有 GROUP BY（对全表求一个 SUM）时，结果只有 **1 行**。这就是后面格最底层的 “none 1”。

!!! tip "考点：哪些聚合能从更细的视图“上卷”得到（2019 Final Q8(a)、往年 HW3 Q7、2026 HW3 Q1）"
    这类题都给出：表 T(part, supplier, customer, price)，物化了“按 (part, customer) 的 SUM”(Q1)、“按 (part, customer) 的 COUNT”(Q3)、“按 (part, customer) 的 AVG”(Q5 或 Q6)，然后问能否推出别的查询，以及最小访问代价。判断规则（补充，术语来自数据立方体文献）：

    - **SUM、COUNT、MAX、MIN 是可分布的 (distributive)**：粗粒度的结果 = 细粒度结果的再汇总。按 part 的 SUM = 把按 (part, customer) 的 SUM 对 customer 求和；按 part 的 COUNT = 把按 (part, customer) 的 **COUNT 值相加**（注意：不是数行数！）。
    - **AVG 不是可分布的**：按 part 的平均价 $\neq$ 各 (part, customer) 平均价的简单平均。必须加权：

        $$
        \text{AVG}(p)=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}
        $$

        其中 $A_{p,c}$、$S_{p,c}$、$C_{p,c}$ 分别是组合 $(p,c)$ 的平均价、总价、记录数。所以需要 **AVG + COUNT** 或 **SUM + COUNT** 两个物化结果，访问代价是两者大小之和。
    - **被聚合掉的维度找不回来**：所有物化结果都按 (part, customer) 分组时，“每个 supplier 的记录数”只能回到原表 T 去算，代价 = 整张表的大小。

    英文答法模板：*No. We need the answers of Q3 (COUNT) in addition to Q5 (AVG). For each part p, AVG(p) = (sum over all customers c of A(p,c) × C(p,c)) / (sum over all customers c of C(p,c)). The minimum access cost is 1GB + 1GB = 2GB.*

!!! warning "易错点"
    - 把 AVG 的平均当作总平均是最常见的错误：两组 (p1, c1) 平均 10（1 条记录）和 (p1, c2) 平均 2（3 条记录），p1 的真实平均是 $(10\times1+2\times3)/4=4$，不是 $(10+2)/2=6$。
    - “视图大小”指的是**结果的行数**（或存储量），不是聚合值的大小。

---

### Slide 9 · 视图格 (Lattice) 与各视图大小 { #s9 }

![L12 Slide 9](../assets/slides/L12/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：三个维度 p（part）、s（supplier）、c（customer）的所有 group-by 组合一共有 $2^3=8$ 种，每种组合是一个视图。把它们画成一张层次图（**格, lattice**），每个节点旁边写着这个视图的大小（行数）：

| 层 | 视图 | 含义（group by …） | 大小 |
|---|---|---|---|
| 第 1 层 | **psc** | part, supplier, customer | 6M |
| 第 2 层 | **pc** | part, customer | 4M |
| 第 2 层 | **ps** | part, supplier | 0.8M |
| 第 2 层 | **sc** | supplier, customer | 2M |
| 第 3 层 | **p** | part | 0.2M |
| 第 3 层 | **s** | supplier | 0.01M |
| 第 3 层 | **c** | customer | 0.1M |
| 第 4 层 | **none** | 不分组（全表一个总和） | 1 |

（M = million，百万行。例如 p 0.2M 表示有 20 万种不同零件；s 0.01M 表示 1 万个供应商；c 0.1M 表示 10 万个客户；none 只有 1 行。）

**图中的边**（每条线连接相差一个属性的两个视图，上面的可以算出下面的）：

| 视图 | 直接父节点（可直接由它们算出） | 全部祖先（都能算出它） |
|---|---|---|
| pc, ps, sc | psc | psc |
| p | pc, ps | pc, ps, psc |
| s | ps, sc | ps, sc, psc |
| c | pc, sc | pc, sc, psc |
| none | p, s, c | 其余全部 7 个 |

图中 pc—c 和 ps—p、sc—s 的连线是交叉的斜线，读图时注意。

**为什么这样画**：上一页说过，“少分组属性”的视图可以由“多分组属性”的视图算出。例如 p 可以由 pc 算出（对 customer 汇总），也可以由 ps 算出（对 supplier 汇总），当然也能由 psc 算出。最顶上的 **psc 是最细的视图（top view）**，所有视图都能由它算出；它本身不能由任何别的视图算出。

**大小的规律**：沿着边往下走，大小只会变小或不变（分组变粗，组数不增），例如 $6\text{M}\ge4\text{M}\ge0.2\text{M}\ge1$。

!!! note "前置知识：偏序、格、祖先与后代"
    - 记 $u\preceq v$ 表示“视图 $u$ 能由视图 $v$ 算出”。对 group-by 视图，这等价于 **$u$ 的分组属性集合 $\subseteq$ $v$ 的分组属性集合**，例如 $\{p\}\subseteq\{p,c\}$，所以 p $\preceq$ pc。
    - 这个关系满足自反、反对称、传递，叫**偏序 (partial order)**。把它画成“只画直接相邻关系、上大下小”的图，叫 Hasse 图。8 个子集按包含关系排成的图就是**格 (lattice)**（任意两个元素都有唯一的最小上界和最大下界，例如 p 与 s 的最小上界是 ps）。
    - **祖先 (ancestor)**：能算出我的视图（包括我自己）。**后代 (descendant)**：我能算出的视图（包括我自己）。例如 ps 的后代是 ps、p、s、none。
    - 这和 L02 关联规则中“项集格 (itemset lattice)”是**同一种结构**：$\{p,s,c\}$ 的全部子集按包含关系排列。

!!! info "直观理解"
    越往上的视图越“细”（保留的信息越多、行数越多），越往下越“粗”。想回答某个视图上的查询，只能去读它的某个**祖先**。读的东西越小，查询越快。

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### Slide 10 · 情形一：物化全部视图 { #s10 }

![L12 Slide 10](../assets/slides/L12/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：**Suppose we materialize all views. This wastes a lot of space.** 假设把 8 个视图全部物化，查询哪个视图就直接读哪个视图本身，于是各个气泡写着：

| 查询的视图 | 访问代价 (Cost for accessing …) |
|---|---|
| pc | 4M |
| ps | 0.8M |
| sc | 2M |
| p | 0.2M |
| s | 0.01M |
| c | 0.1M |

**代价模型（本章核心假设）**：回答一个视图上的查询，代价 = **所读取的那个物化视图的大小（行数）**。这叫**线性代价模型 (linear cost model)**：读多少行就花多少代价。

**为什么说浪费空间**：总存储量 =

$$
6+4+0.8+2+0.2+0.01+0.1=13.11\text{M}
$$

（再加 none 的 1 行）。而原表本身只有 6M，全物化后要多存 7.11M 行，超过原表大小。真实系统维度更多（$d$ 个维度有 $2^d$ 个视图），全物化根本存不下。

!!! info "直观理解"
    全物化让每个查询都最快（代价 = 自身大小），但空间爆炸；只物化原表最省空间，但查询最慢（下一页）。本章要找的是二者之间的折中。

---


### ✍️ 练习 · 历年作业 HW3 Q5 · 物化视图的优点与缺点 { #PHW3-Q5 }

<span class="src src-hwpast">历年作业 HW3 Q5</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 3](#s3)、[Slide 4](#s4)、[Slide 10](#s10)

!!! question "题目（原文）"
    (a) Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?

??? success "分步解析与答案"
    **思路**：“物化 (materialize) 一个视图”就是把某个 GROUP BY 查询的结果**事先算好并存到磁盘上**（[Slide 3](#s3) 的 *Pre-computed results*）。优点和缺点都从“预先算好、存下来”这件事推出来。官方答案各给两条。

    **Step 1：优点 (Advantages)**

    1. **We have a shorter query time.** 查询时直接读存好的结果，不用扫描原始大表再分组聚合。对应 [Slide 4](#s4) 的 *Fast Query Response*，以及 [Slide 10](#s10)–[Slide 12](#s12)：被物化的视图访问代价就是它自己的大小，例如 ps 只要 0.8M，而不是 6M。
    2. **It is easier for the users to perform data analysis.** 物化视图里存的就是汇总好的数据（如每个 part 的总价、每个 customer 的总价，见 [Slide 8](#s8)），分析人员可以直接在这些汇总结果上做分析（OLAP，[Slide 2](#s2)），不用自己写复杂的聚合查询。

    **Step 2：缺点 (Disadvantages)**

    1. **It requires additional storage.** 每个物化视图都要占额外的磁盘空间。[Slide 10](#s10) 明确说了：*Suppose we materialize all views. This wastes a lot of space.* 所以后面才会有“只能选 $k$ 个视图物化”的问题。
    2. **Updates over original data require to update the materialized views.** 原始表一更新（新增一笔交易、改一个价格），所有由它算出来的物化视图都要同步更新（维护代价），否则结果会过期。这一条课件没有写在 slide 上，属于常识性补充，但官方答案要求写出。

    **最终答案**：优点：查询更快；用户更容易做数据分析。缺点：需要额外存储；原始数据更新时物化视图也必须更新。

    **考场标准答法（English）**

    > **Advantages:** (1) We have a shorter query time. (2) It is easier for the users to perform data analysis.
    >
    > **Disadvantages:** (1) It requires additional storage. (2) Updates over original data require to update the materialized views.

!!! warning "易错点"
    - 只写 slide 上的一个优点（Fast Query Response）不够，官方答案两点优点、两点缺点，最好都写。
    - 缺点里“更新维护代价”很容易漏，它不在课件上，但很合理，务必记住。

### Slide 11 · 情形二：只物化顶层视图 { #s11 }

![L12 Slide 11](../assets/slides/L12/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：**Suppose we materialize the top view only.** 只物化最顶层的 psc（黄色虚线圈），其余视图都没存。这时任何查询都只能去读 psc，代价都是 6M：

| 查询的视图 | 访问代价 | 括号里的对比 |
|---|---|---|
| pc | 6M | (not 4M) |
| ps | 6M | (not 0.8M) |
| sc | 6M | (not 2M) |
| p | 6M | (not 0.2M) |
| s | 6M | (not 0.01M) |
| c | 6M | (not 0.1M) |

括号里的 “not …” 提醒：如果该视图被物化，代价本可以是它自己的大小。

**这是比较的基准**：后面的 Gain 都是“相对于只物化 top view”来算的。把 pc、ps、sc、p、s、c 六个视图的代价加起来：$6\times6=36\text{M}$。

!!! warning "易错点"
    top view **必须**物化：它（相当于原始数据）不能由任何其他视图算出，不存它就有查询无法回答。所以选择问题中 top view 总在集合里，不占 $k$ 的名额（见 [Slide 13](#s13)）。

---

### Slide 12 · 情形三：物化顶层视图 + ps { #s12 }

![L12 Slide 12](../assets/slides/L12/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：**Suppose we materialize the top view and the view for “ps” only.** 物化 psc 和 ps（两个黄圈）。每个视图都去读“**能算出它的、已物化的、最小的**”那个视图：

| 查询的视图 | 能算出它的已物化视图 | 取最小 | 气泡中的说明 |
|---|---|---|---|
| pc | 只有 psc（ps 没有 customer 属性） | 6M | (still 6M) |
| ps | ps、psc | 0.8M | (not 6M previously) |
| sc | 只有 psc（ps 没有 customer） | 6M | (still 6M) |
| p | ps、psc | 0.8M | (not 6M previously) |
| s | ps、psc | 0.8M | (not 6M previously) |
| c | 只有 psc | 6M | (still 6M) |

**关键规则**：

$$
\operatorname{cost}(u,S)=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}
$$

即视图 $u$ 在已物化集合 $S$ 下的访问代价，等于 $S$ 中**所有能算出 $u$ 的视图**（$u$ 的已物化祖先，包括它自己）里**最小的大小**。这里 $\lvert w\rvert$ 表示视图 $w$ 的大小。

**手算核对**：六个视图的代价合计 $6+0.8+6+0.8+0.8+6=20.4\text{M}$，比只物化 top 时的 36M 少了 $36-20.4=15.6\text{M}$。这个 15.6 就是下一页的 Gain。

!!! warning "易错点"
    p 能从 pc 算出，但 pc **没有被物化**，所以不能用 4M。只能在**已物化**的祖先里挑。另外，c 不能由 ps 算出（ps 中没有 customer 信息），这一点容易看错。

---


### ✍️ 练习 · 2026 HW3 Q1 · 由物化视图回答 COUNT / AVG 查询及最小访问代价 { #HW26-3-Q1 }

<span class="src src-hw26">2026 HW3 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 8](#s8)、[Slide 9](#s9)、[Slide 10](#s10)、[Slide 11](#s11)、[Slide 12](#s12)

历年同题：历年作业 HW3 Q7。题干逐字相同，只是把 “Is it a must” 改成了 “Is it always true”。2026 HW3 尚未公布官方解答，下面的答案**采用历年 HW3 Q7 的官方解答**。同一题型还考过 [历年 Final 2019 Q8(a)](../papers/final-2019.md#q8a)（10GB 表、1GB 视图的版本）。

!!! question "题目（原文）"
    **Q1 [20 Marks]**

    Consider a table T: (part, supplier, customer, price) where "part" is an attribute for parts, "supplier" is an attribute for suppliers, "customer" is an attribute for customers and "price" is an attribute for prices. A record (p, s, c, x) means that the part p, supplied by supplier s and bought by customer c, has its price x. Suppose that the total size of this table is 20GB. We materialize this table.

    Consider the following seven queries, namely Q1, Q2, Q3, Q4, Q5, Q6 and Q7.

    Q1: We want to find the total price (or the sum of the prices) for each combination of part and customer.<br>
    Q2: We want to find the total price (or the sum of the prices) for each part.

    Q3: We want to find the total number of records in T for each combination of part and customer.<br>
    Q4: We want to find the total number of records in T for each part.<br>
    Q5: We want to find the total number of records in T for each supplier.

    Q6: We want to find the average price for each combination of part and customer.<br>
    Q7: We want to find the average price for each part.

    Suppose that we materialize the answers of Q1, Q3 and Q6. Each of these answers occupies 4GB storage.
    We know that we can find the answer of Q2 from the answer of Q1 only in class.

    (a) Is it always true that we can find the answer of Q4 from the answer of only one of the materialized answers of the queries (except the original table) (i.e., Q1, Q3 and Q6)? If yes, please give the only one query with the materialized answer (except the original table) and elaborate how to find the answer of Q4 from the materialized answer of this query. Otherwise, please give what materialized answers of queries together with the original table (if needed) that we can use with the minimum overall access cost (in GB) and explain it. For each of the above cases, please write down the minimum access cost.

    (b) Is it always true that we can find the answer of Q5 from the answer of only one of the materialized answers of the queries (except the original table) (i.e., Q1, Q3 and Q6)? If yes, please give the only one query with the materialized answer (except the original table) and elaborate how to find the answer of Q5 from the materialized answer of this query. Otherwise, please give what materialized answers of queries together with the original table (if needed) that we can use with the minimum overall access cost (in GB) and explain it. For each of the above cases, please write down the minimum access cost.

    (c) Is it always true that we can find the answer of Q7 from the answer of only one of the materialized answers of the queries (except the original table) (i.e., Q1, Q3 and Q6)? If yes, please give the only one query with the materialized answer (except the original table) and elaborate how to find the answer of Q7 from the materialized answer of this query. Otherwise, please give what materialized answers of queries together with the original table (if needed) that we can use with the minimum overall access cost (in GB) and explain it. For each of the above cases, please write down the minimum access cost.

??? success "分步解析与答案"
    !!! note "前置知识：GROUP BY 与 SUM / COUNT / AVG"
        - `GROUP BY part, customer`：把表里 part 和 customer 都相同的记录归成一组，每组输出一行（[Slide 8](#s8) 的例子）。
        - 对每组可以算：**SUM**（组内 price 之和）、**COUNT**（组内记录条数）、**AVG**（平均值 = SUM ÷ COUNT）。
        - **往上卷 (roll up)**：已知细分组的结果，想得到粗分组的结果。SUM 和 COUNT 可以直接相加（细组之和 = 粗组之和）；**AVG 不能直接平均**，必须带权重（各组的记录数）。

    **思路**：先把 7 个查询翻译成 [Slide 9](#s9) 视图格里的视图，再对每个目标查询问两件事：

    1. **分组属性够不够**：目标的分组属性必须是已物化视图分组属性的子集（在格里，目标视图在已物化视图的“下方”）。
    2. **聚合值够不够**：目标的聚合值能否由已存的聚合值算出来。

    访问代价 (access cost) 按 [Slide 10](#s10)–[Slide 12](#s12) 的约定，等于**读取的物化视图大小之和**。

    | 查询 | 分组属性 | 聚合 | 格里的视图 | 是否已物化 |
    |---|---|---|---|---|
    | Q1 | part, customer | SUM(price) | pc | 是，4GB |
    | Q2 | part | SUM(price) | p | 否 |
    | Q3 | part, customer | COUNT | pc | 是，4GB |
    | Q4 | part | COUNT | p | 否，(a) 问 |
    | Q5 | supplier | COUNT | s | 否，(b) 问 |
    | Q6 | part, customer | AVG(price) | pc | 是，4GB |
    | Q7 | part | AVG(price) | p | 否，(c) 问 |
    | 表 T | part, supplier, customer | 原始记录 | psc（top view） | 是，20GB |

    题干那句 *We know that we can find the answer of Q2 from the answer of Q1 only in class* 的意思是：课上讲过，每个 part 的总价可以只用 Q1 求出（把同一个 part 在所有 customer 上的 SUM 加起来，和 [Slide 8](#s8) 由 pc 求 c 的做法一样）。本题就是让你照这个模板分析 Q4、Q5、Q7。

    !!! example "补充小例子（自编，帮助理解）"
        设 T 只有 5 条记录：(p1, s1, c1, 4)、(p1, s2, c1, 6)、(p1, s1, c2, 10)、(p2, s3, c1, 7)、(p2, s1, c2, 3)。三个物化视图为：

        | (part, customer) | Q1: SUM | Q3: COUNT | Q6: AVG |
        |---|---|---|---|
        | (p1, c1) | 10 | 2 | 5 |
        | (p1, c2) | 10 | 1 | 10 |
        | (p2, c1) | 7 | 1 | 7 |
        | (p2, c2) | 3 | 1 | 3 |

        - Q4（每个 part 的记录数）：p1 = 2 + 1 = **3**，对（T 里 p1 确实有 3 条）。若只数 Q3 里 p1 的**行数**，得到 2，错（那是 p1 的不同客户数）。
        - Q5（每个 supplier 的记录数）：真实答案 s1 = 3, s2 = 1, s3 = 1。但上表根本没有 supplier 这一列：把第 2 条记录的 s2 改成 s1，上表一个数都不变，Q5 却变了。所以**无法**由这三个视图求出。
        - Q7（p1 的平均价）：真实值 $(4+6+10)/3=20/3\approx6.667$。用 Q3 + Q6 加权：$(5\times2+10\times1)/(2+1)=20/3$，对；直接平均两个 AVG：$(5+10)/2=7.5$，错。

    **Step 1：(a) Q4 —— 是 (Yes)，只用 Q3，代价 4GB**

    Q4 的分组属性 {part} ⊆ Q3 的 {part, customer}，而 COUNT 可以往上卷：

    $$
    Q_4(p)=\sum_{c} Q_3(p,c)
    $$

    每条原始记录恰好属于一个 (p, c) 组，所以把同一 part 在所有 customer 上的计数相加，每条记录正好数一次。只读 Q3（4GB），这是最小代价。Q1（只有总价）和 Q6（只有均价）单独都给不出记录数，所以“那唯一的一个”就是 Q3。

    官方解答原文：

    > Yes. This could be obtained from the answer of Q3 only. The total access cost is 4GB only (the minimum access cost).
    > For each part p, we count the total number of records (denoted by C) in the answer of Q3 and insert a record (p, C) into the answer of Q4.

    这里 “count the total number of records … in the answer of Q3” 的意思是：把 Q3 中 part = p 的各行里**存的计数值加起来**（Q3 存的就是 “total number of records in T”），不是数 Q3 有几行。

    **Step 2：(b) Q5 —— 否 (No)，只能用原表 T，代价 20GB**

    Q5 按 **supplier** 分组。Q1、Q3、Q6 都是按 (part, customer) 分组的，supplier 已经被“聚合掉”了；在 [Slide 9](#s9) 的格里，s 只在 psc、ps、sc 的下方，**不在 pc 的下方**。再怎么组合这三个视图也恢复不出 supplier 信息（见上面小例子），所以只能扫描原表：

    > No. This could be obtained from the original table. The total access cost is 20GB only (the minimum access cost).
    > For each supplier s, we count the total number of records (denoted by C) in the original table and insert a record (s, C) into the answer of Q5.

    额外再读任何 4GB 视图都没用，只会增加代价，所以最小代价就是 20GB。

    **Step 3：(c) Q7 —— 否 (No)，需要 Q3 + Q6，代价 8GB**

    AVG 不能直接往上卷：

    - 只有 Q6（各组均价）：缺少权重。例如两个客户组的均价分别是 10 和 30，计数为 (1, 3) 时 part 均价是 25，计数为 (3, 1) 时是 15，而 Q6 的内容完全一样。
    - 只有 Q1（总价）：缺少记录数。只有 Q3（记录数）：缺少价格。

    所以单个视图不够，要两个 4GB 视图，代价 $4+4=8$GB，远小于读原表的 20GB。官方选 Q3 + Q6，做**加权平均**：

    $$
    Q_7(p)=\frac{\sum_{c} A_{p,c}\times C_{p,c}}{\sum_{c} C_{p,c}}
    $$

    其中 $A_{p,c}$ 是 Q6 中 (p, c) 的均价，$C_{p,c}$ 是 Q3 中 (p, c) 的记录数。$A_{p,c}\times C_{p,c}$ 恰好还原出这一组的总价。

    官方解答原文：

    ```text
    No. We need two materialized answers of Q3 and Q6.
    The total access cost is 8GB only (the minimum access cost).

    For each part p, we do the following.
      - we initialize the SUM variable to be 0.
      - we initialize the TOTAL variable to be 0.
      - For each combination of part and customer c where the part is equal to p,
          - we obtain the average price A for (c, p) from the answer of Q6
            and the total number of records in T for (c, p) from the answer of Q3.
          - we increment SUM by A x C.
          - we increment TOTAL by C.
      - we construct a record (p, AVG) where AVG = SUM/TOTAL
      - we insert this record into the answer of Q6.
    ```

    阅读提示：伪代码里小写 c 表示客户，大写 C 表示从 Q3 读到的记录数；最后一行构造的是本题要求的 **Q7** 的答案（原文写作 “answer of Q6”，考场上写 Q7 更清楚）。

    补充：用 **Q1 (SUM) + Q3 (COUNT)** 也是 8GB：$Q_7(p)=\sum_c S_{p,c}/\sum_c C_{p,c}$，思路一样（课件 [Slide 8](#s8) 提到的 AVG 就是 SUM ÷ COUNT）。两种做法的最小代价都是 8GB。

    **最终答案**

    | 小题 | 是否只用一个物化视图 | 使用的数据 | 最小访问代价 |
    |---|---|---|---|
    | (a) Q4 | Yes | Q3 | 4GB |
    | (b) Q5 | No | 原表 T | 20GB |
    | (c) Q7 | No | Q3 + Q6（加权平均） | 8GB |

    **考场标准答法（English）**

    > (a) Yes. Q4 can be obtained from the answer of Q3 only. For each part p, we sum up the numbers of records of all (p, c) combinations in the answer of Q3 (denoted by C) and insert a record (p, C) into the answer of Q4. The minimum access cost is 4GB.
    >
    > (b) No. None of Q1, Q3 and Q6 keeps the attribute supplier, so we must use the original table. For each supplier s, we count the total number of records C in the original table and insert (s, C) into the answer of Q5. The minimum access cost is 20GB.
    >
    > (c) No. We need the materialized answers of Q3 and Q6. For each part p, AVG = Σ_c (A × C) / Σ_c C, where A is the average price of (p, c) from Q6 and C is the number of records of (p, c) from Q3; we insert (p, AVG) into the answer of Q7. The minimum access cost is 4 + 4 = 8GB.

!!! warning "易错点"
    - **(a) 要“加计数值”，不是“数行数”**。数 Q3 里 part = p 的行数得到的是该零件的不同客户数。
    - **(b) supplier 已被聚合掉**，任何按 (part, customer) 分组的视图组合都不行，只能读 20GB 原表。不要写 “Q3 + 某个视图”。
    - **(c) AVG 不能直接平均**：把 Q6 里同一 part 的几个均价再求平均是典型错误，必须用记录数加权。
    - 代价单位是 GB，按“读了哪些视图就加哪些大小”算：一个视图 4GB，两个 8GB，原表 20GB。
    - 题目里的 Q1–Q7 是**查询编号**，和作业本身的题号 Q1–Q5 不是一回事，作答时别混。

### Slide 13 · Gain 的定义与选择性物化问题 { #s13 }

![L12 Slide 13](../assets/slides/L12/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：在上一页的图上，每个视图旁边多了一个黄色的 **Gain** 框，表示该视图的访问代价**下降了多少**：

| 视图 | 只物化 top 时 | 物化 top + ps 后 | Gain |
|---|---|---|---|
| pc | 6M | 6M | 0 |
| ps | 6M | 0.8M | 5.2M |
| sc | 6M | 6M | 0 |
| p | 6M | 0.8M | 5.2M |
| s | 6M | 0.8M | 5.2M |
| c | 6M | 6M | 0 |
| none | — | — | **（被红叉划掉，不计入）** |

最上方粉色框：

$$
\text{Gain}(\{\text{view for ps},\ \text{top view}\},\{\text{top view}\})=5.2\times3=15.6
$$

（单位 M。）即三个视图各省 5.2M：$5.2+5.2+5.2=15.6$，正好等于上一页算的 $36-20.4$。

中间粉色框是本章的核心问题：

> **Selective Materialization Problem**：We can select a set $V$ of $k$ views such that $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})$ is maximized.

即选 $k$ 个视图（top view 之外的），连同 top view 一起物化，使相对于“只物化 top view”的总代价下降最多。

!!! note "前置知识：集合记号"
    - $\{a,b\}$：由 $a$、$b$ 组成的集合。$x\in S$：$x$ 属于 $S$；$x\notin S$：不属于。
    - $A\cup B$（并集）：在 $A$ 或在 $B$ 里的元素全体。例如 $\{ps\}\cup\{psc\}=\{ps,psc\}$。
    - $A\subseteq B$（子集）：$A$ 的元素都在 $B$ 里。
    - $\lvert S\rvert$：集合 $S$ 的元素个数（本章也用 $\lvert v\rvert$ 表示视图 $v$ 的行数，看上下文区分）。

**Gain 的一般定义**（课件用例子给出，这里写成公式）：设 $S\subseteq S'$ 是两个物化集合，

$$
\text{Gain}(S',S)=\sum_{u}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)
$$

求和范围是格中所有视图 $u$，**但按课件约定不计 none**（第 13 页把 none 划掉了）。top view 的代价永远是它自己的大小，Gain 恒为 0，写不写都一样。

!!! example "手算演示：EX08 Q1 同类题"
    **题**：同一个格（psc 6M, pc 4M, ps 0.8M, sc 2M, p 0.2M, s 0.01M, c 0.1M），求 (a) $\text{Gain}(\{sc,\text{top}\},\{\text{top}\})$；(b) $\text{Gain}(\{sc,ps,\text{top}\},\{\text{top}\})$。

    **(a)** sc 的后代（不含 none）是 sc、s、c，都从 6M 降到 2M，各省 4M；pc、ps、p 仍是 6M。所以 Gain $=4\times3=12\text{M}$。

    **(b)** 逐个视图取已物化祖先中最小的：

    | 视图 | 新代价 | Gain |
    |---|---|---|
    | pc | 6M | 0 |
    | ps | 0.8M | 5.2M |
    | sc | 2M | 4M |
    | p | 0.8M（来自 ps） | 5.2M |
    | s | **0.8M**（ps 比 sc 小） | 5.2M |
    | c | 2M（来自 sc） | 4M |

    合计 $5.2\times3+4\times2=15.6+8=23.6\text{M}$。陷阱：s 同时能由 ps（0.8M）和 sc（2M）算出，要取**更小的** 0.8M。

!!! tip "考点"
    - 英文定义：*Gain(S', S) is the total reduction of the query (access) cost over all views when we materialize the views in S' instead of S. The cost of answering a query on view u is the size of the smallest materialized view from which u can be computed.*
    - *Selective Materialization Problem: select a set V of k views such that Gain(V ∪ {top view}, {top view}) is maximized.*
    - **是否计 none**：课件与历年题（EX08、2020 Final Q4 明确写 “Assume that we do not consider ‘none 1’”）都**不计 none**。若题目没说明，按课件约定不计，并可以在答案里写一句 *(we do not consider the view “none”)*。若计入 none，本页结果会变成 $5.2\times4=20.8$。

!!! warning "易错点"
    - Gain 是**所有受影响视图的代价下降之和**，不是被物化视图自己省了多少。物化 ps 不只让 ps 变快，还让它的后代 p、s 变快。
    - 后代的新代价要和它**原来的代价**比较，只在变小时才有 Gain（这一点在贪心第二轮非常关键）。

---


### ✍️ 练习 · 2026 课堂练习 (30 Oct) Ex.8 Q1 · 数据立方体：物化 sc（及 ps）的 Gain { #EX26-30Oct-3 }

<span class="src src-ex26">2026 课堂练习 (30 Oct)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 9](#s9)、[Slide 11](#s11)、[Slide 12](#s12)、[Slide 13](#s13)

历年同题：历年课堂练习 EX08 Q1（数据完全相同，逐视图的代价表取自其官方手写解答，与 2026 老师 30 Oct 的标注一致）。

!!! question "题目（原文）"
    COMP5331 Knowledge Discovery in Databases (Fall Semester 2026) — Exercise 8 — Data Warehouse

    **Q1 Data Cube**

    ```text
                         psc 6M
               /           |           \
           pc 4M        ps 0.8M        sc 2M
           p 0.2M       s 0.01M        c 0.1M
                         none 1
    ```

    Edges: psc–pc, psc–ps, psc–sc; pc–p, pc–c; ps–p, ps–s; sc–s, sc–c; p–none, s–none, c–none.

    (a) What is the value of Gain({view for "sc", top view}, {top view})?<br>
    (b) What is the value of Gain({view for "sc", view for "ps", top view}, {top view})?

??? success "分步解析与答案"
    **思路**（[Slide 11](#s11)–[Slide 13](#s13)）：

    - 一个视图 $u$ 的访问代价 = **能算出 $u$ 的已物化视图中最小的那个的大小**。能算出 $u$ 的视图就是 $u$ 自己和它在格里的所有“祖先”（上方相连的视图）。
    - $\text{Gain}(V_{after},V_{before})=\sum_{u}\big(\text{Cost}_{bef}(u)-\text{Cost}_{after}(u)\big)$，对格里所有视图求和，**按课件约定不计 none**（[Slide 13](#s13) 把 none 划掉了）。
    - 老师在 2026 讲义上把 {top view} 标为 **Scenario (before)**（绿色），把括号里的集合标为 **Scenario (after)**（蓝色），每个视图旁写 Cost_bef（绿）、Cost_after（蓝）、Gain（红）。

    “before” 情形只物化了 top view psc，所以所有视图的 Cost_bef 都是 6M（[Slide 11](#s11)）。

    **Step 1：(a) after = {sc, top}**

    sc 的下方（后代）是 s 和 c。它们和 sc 自己都可以改从 sc（2M）读取：

    | 视图 | Cost_bef | Cost_after | Gain |
    |---|---|---|---|
    | pc 4M | 6M | 6M（sc 算不出 pc） | 0 |
    | ps 0.8M | 6M | 6M | 0 |
    | sc 2M | 6M | 2M | 4M |
    | p 0.2M | 6M | 6M（p 不在 sc 下方） | 0 |
    | s 0.01M | 6M | 2M | 4M |
    | c 0.1M | 6M | 2M | 4M |

    $$
    \text{Gain}(\{sc,\ top\},\{top\})=4M\times3=12M
    $$

    **Step 2：(b) after = {sc, ps, top}**

    每个视图取**所有已物化祖先里最小的**那个：

    | 视图 | 可用的已物化祖先 | Cost_bef | Cost_after | Gain |
    |---|---|---|---|---|
    | pc 4M | psc | 6M | 6M | 0 |
    | ps 0.8M | ps, psc | 6M | 0.8M | 5.2M |
    | sc 2M | sc, psc | 6M | 2M | 4M |
    | p 0.2M | ps, psc | 6M | 0.8M | 5.2M |
    | s 0.01M | ps, sc, psc | 6M | **0.8M**（ps 比 sc 小） | 5.2M |
    | c 0.1M | sc, psc | 6M | 2M | 4M |

    $$
    \text{Gain}(\{sc,\ ps,\ top\},\{top\})=5.2M\times3+4M\times2=15.6M+8M=23.6M
    $$

    **最终答案**：(a) **12M**；(b) **23.6M**。

    **考场标准答法（English）**

    > (a) With only the top view materialized, every view costs 6M. After materializing sc, the views sc, s and c can be answered from sc at cost 2M, so each gains 6M − 2M = 4M; the other views still cost 6M. Gain({sc, top view}, {top view}) = 4M × 3 = 12M.
    >
    > (b) After materializing ps and sc, ps, p and s are answered from ps (0.8M), each gaining 5.2M; sc and c are answered from sc (2M), each gaining 4M; pc still costs 6M. Gain = 5.2M × 3 + 4M × 2 = 23.6M. (We do not consider the view "none".)

!!! warning "易错点"
    - **s 有两个已物化的祖先**（ps 0.8M、sc 2M），要取更小的 0.8M，所以 s 的 Gain 是 5.2M 而不是 4M。
    - **不计 none**：若把 none 也算进去，(a) 变成 16M，(b) 变成 28.8M，与课件约定不符。
    - Gain 是“所有视图代价下降之和”，不是被物化视图自己的大小差。(b) 不是简单的 (a) 加上 [Slide 13](#s13) 的 15.6M（12 + 15.6 = 27.6 ≠ 23.6），因为 s 不能重复计算两次收益。

## NP-hardness { #sec-1-np-hardness }

### Slide 14 · 大纲：NP-hardness { #s14 }

![L12 Slide 14](../assets/slides/L12/s014.jpg){ .slide loading=lazy }

大纲页，黄圈移到 **NP-hardness**：接下来证明“选择性物化问题”是 NP-hard 的，也就是说不太可能有多项式时间的精确算法，这为后面使用贪心（近似）算法提供了理由。

---

### Slide 15 · 选择性物化问题是 NP-hard 的 { #s15 }

![L12 Slide 15](../assets/slides/L12/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：右上角粉色框重复问题定义（选 $k$ 个视图 $V$ 使 $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})$ 最大）。正文结论：**Selective Materialization Problem is NP-hard.**

!!! note "前置知识：P、NP、NP-complete、NP-hard"
    - **决策问题 (decision problem)**：答案只有 yes / no 的问题，例如“是否存在一种选法使 Gain $\ge J$？”。
    - **P**：能在多项式时间（如 $O(n^2)$、$O(n^3)$）内**求解**的决策问题。
    - **NP**：如果答案是 yes，给出一个“证据”（例如具体选了哪些视图），能在多项式时间内**验证**的决策问题。
    - **NP-hard**：至少和 NP 中**最难**的问题一样难。如果它有多项式算法，那么所有 NP 问题都有多项式算法（即 P = NP，普遍认为不成立）。
    - **NP-complete**：既属于 NP 又是 NP-hard 的问题，例如 SAT、3-Partition、下面的 Exact Cover by 3-Sets。
    - **怎么证明一个新问题 B 是 NP-hard**：找一个已知 NP-complete 的问题 A，给出一个**多项式时间的转换（归约, reduction）**，把 A 的任意实例变成 B 的实例，并且**两者答案相同**（A 是 yes ⟺ B 是 yes）。这样，若 B 能快速求解，A 也能，所以 B 至少和 A 一样难。方向是 “**A 归约到 B**（A ≤ B）”，不要弄反。

!!! info "直观理解：为什么难"
    有 $n$ 个候选视图、要选 $k$ 个时，组合数是 $\binom{n}{k}$。视图数本身随维度指数增长（$2^d$），暴力枚举根本不可行。NP-hard 说明“聪明的精确算法”大概率也不存在，所以只能退而求其次，用**近似算法**。

---

### Slide 16 · 决策版本：SMD { #s16 }

![L12 Slide 16](../assets/slides/L12/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：定义**选择性物化决策问题 (Selective Materialization Decision Problem, SMD)**：

- 给定整数 $k$ 和实数 $J$，
- 问：能否找到 $k$ 个视图组成的集合 $V$，使 $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})\ge J$（**at least J**）？

结论：**SMD is NP-hard.**

**为什么要引入决策版本**：NP / NP-complete 理论是针对 yes/no 问题定义的。只要证明决策版本 SMD 是 NP-hard，优化版本（求最大 Gain）也就是 NP-hard 的。理由如下：假如能在多项式时间内求出最大 Gain，记为 $G^{*}$，那么 SMD 只需判断 $G^{*}\ge J$ 就能回答，于是 SMD 也有多项式算法，矛盾。所以优化版本至少和决策版本一样难。

!!! tip "考点"
    英文要点：*The optimization problem is at least as hard as its decision version: if we could find the maximum gain in polynomial time, we could answer SMD by comparing the maximum gain with J. Since SMD is NP-hard, the Selective Materialization Problem is NP-hard.*

---

### Slide 17 · 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

**这一页在说什么**：介绍用来归约的已知难题，**三元集合精确覆盖 (Exact Cover by 3-Sets, XC)**：

- **Instance（输入）**：集合 $X$，有 $3q$ 个元素；集合族 $C$，其中每个成员都是 $X$ 的**3 元素子集**。
- **Question（问题）**：$C$ 是否包含 $X$ 的一个**精确覆盖 (exact cover)**？即是否存在子族 $C'\subseteq C$，使 $X$ 的**每个元素恰好出现在 $C'$ 的一个集合里**（不漏，也不重复）。
- 这个问题是众所周知的 **NP-complete** 问题。

**推论**：因为每个三元组覆盖 3 个元素、互不重叠、要覆盖全部 $3q$ 个元素，所以精确覆盖 $C'$ 一定**恰好包含 $q$ 个三元组**。这正是下一页令 $k=q$ 的原因。

!!! example "小例子（用第 19 页的数据）"
    $X=\{A,B,C,D,E,F\}$（$3q=6$，$q=2$），$C=\{(A,B,C),(B,C,D),(D,E,F)\}$。

    - 选 $\{(A,B,C),(D,E,F)\}$：每个元素恰好出现一次，**是**精确覆盖。
    - 选 $\{(A,B,C),(B,C,D)\}$：B、C 出现两次，E、F 没覆盖，不是。
    - 选 $\{(B,C,D),(D,E,F)\}$：D 重复，A 没覆盖，不是。

    所以该实例的答案是 **yes**。

---


!!! quote "2026 课上老师补充（30 Oct）"
    老师在讲 Exact Cover by 3-Sets (XC) 的定义时，板书了一个 **Yes** 实例和一个 **No** 实例：

    **例 1**：$X=\{A,B,C,D,E,F\}$，$q=2$（红笔），$C=\{(A,B,C),(B,C,D),(D,E,F)\}$<br>
    → **Yes**（蓝笔）：$C'=\{(A,B,C),(D,E,F)\}$

    **例 2**：$X=\{A,B,C,D,E,F\}$，$C=\{(A,B,C),(B,C,D),(B,E,F)\}$<br>
    → **No**（蓝笔）

    **怎么理解**：

    - **Exact cover（精确覆盖）**：从 $C$ 里挑出一些三元组组成 $C'$，使 $X$ 的**每个元素恰好出现一次**，既不能漏，也不能重复。$\lvert X\rvert=3q$，每个三元组 3 个元素，所以精确覆盖一定恰好用 $q$ 个**两两不相交**的三元组。
    - 例 1：$(A,B,C)$ 和 $(D,E,F)$ 不相交，合起来正好是 $X$，所以答 Yes。
    - 例 2：三个三元组**都含 B**，任意挑两个都会让 B 出现两次；只挑一个又覆盖不了 6 个元素。所以不存在精确覆盖，答 No。
    - 例 1 正是 [Slide 19](#s19) 归约用的实例（$k=q=2$，$J=400q=800$）。在构造出来的格里，选一个三元组结点（大小 100）能让它自己和下面 3 个元素结点各从 200 降到 100，Gain 为 $100+3\times100=400$；两个三元组**不相交**时总 Gain 才能达到 800。如果选 $(A,B,C)$ 和 $(B,C,D)$，只覆盖 A、B、C、D 四个元素结点，Gain 为 $2\times100+4\times100=600<800$。这就是“SMD 有解 ⟺ XC 有解”的直观含义（[Slide 18](#s18)–[Slide 20](#s20)）。

    **英文表述**：*An exact cover is a subcollection C' ⊆ C such that every element of X occurs in exactly one set of C'.*

### Slide 18 · 归约：把 XC 转换成 SMD { #s18 }

![L12 Slide 18](../assets/slides/L12/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：**Problem XC can be transformed to Problem SMD**。给定任意 XC 实例 $(X,C)$，构造一个“视图格”：

1. 建一个**根节点 (root)**，size = **200**，在第 1 层（相当于 top view）。
2. 建一个**底节点 (bottom)**，size = **1**，在第 4 层（相当于 none）。
3. 对 $X$ 的**每个元素** $x$：
    - 建节点 $N_x$，size = **50**，在第 3 层；
    - 连一条边 $N_x$ — bottom。
4. 对 $C$ 的**每个三元组** $a=(x,y,z)$：
    - 建节点 $N_a$，size = **100**，在第 2 层；
    - 连边 $N_a$ — root；
    - 连边 $N_a$ — $N_x$、$N_a$ — $N_y$、$N_a$ — $N_z$。
5. 令 $k=q$。
6. 令 $J=400q$。

**含义**：边表示“上面的能算出下面的”。所以元素节点 $N_x$ 能由 root 算出，也能由**包含 $x$ 的三元组节点** $N_a$ 算出。大小满足上大下小：$200>100>50>1$。

**转换是多项式时间的**：节点数 $=2+3q+\lvert C\rvert$，边数 $=3q+4\lvert C\rvert$，都是输入规模的线性函数。

**为什么 $J=400q$？逐项算 Gain**（只物化 root 时，所有节点代价都是 200；按课件约定，底节点 bottom 不计入 Gain）：

- 物化一个三元组节点 $N_a$：$N_a$ 自己省 $200-100=100$；它的 3 个元素节点若还没被别的已选节点覆盖，各从 200 降到 100，各省 100。所以**一个 $N_a$ 最多贡献 $100+3\times100=400$**。
- 物化一个元素节点 $N_x$：只有它自己受益，最多省 $200-50=150$（若 $x$ 已被某个已选 $N_a$ 覆盖，只省 $100-50=50$）。

!!! example "两个方向的完整证明（课件说 “easy to verify”，这里补全）"
    **(⇒) XC 有精确覆盖 ⇒ SMD 回答 yes。** 设精确覆盖为 $C'$，$\lvert C'\rvert=q$。取 $V=\{N_a: a\in C'\}$，共 $k=q$ 个视图。

    - $q$ 个三元组节点各省 100，共 $100q$；
    - 因为 $C'$ 恰好覆盖 $3q$ 个元素且互不重叠，$3q$ 个元素节点各从 200 降到 100，共 $300q$。

    合计 $100q+300q=400q=J$，满足 $\ge J$。

    **(⇐) SMD 回答 yes ⇒ XC 有精确覆盖。** 设 $V$ 有 $q$ 个视图，其中 $m$ 个是三元组节点，$q-m$ 个是元素节点（选 bottom 不产生 Gain，只会更差）。则

    $$
    \text{Gain}\le\underbrace{100m}_{\text{三元组节点自身}}+\underbrace{300m}_{\text{至多覆盖 }3m\text{ 个元素}}+\underbrace{150(q-m)}_{\text{元素节点自身}}=150q+250m\le400q
    $$

    要达到 $\ge400q$，必须**处处取等号**：$m=q$（全部选三元组节点），并且这 $q$ 个三元组覆盖了 $3m=3q$ 个**不同**的元素，即两两不重叠、覆盖整个 $X$，这就是一个精确覆盖。

    所以：XC 是 yes ⟺ 构造出的 SMD 实例是 yes。

!!! warning "易错点（推测性的细节）"
    $J=400q$ 是在**不计 bottom 节点**的约定下成立的（与第 13 页划掉 none 一致）。如果把 bottom 也算进 Gain，精确覆盖时 bottom 从 200 降到 100，又多 100，阈值应改成 $J=400q+100$。否则一个“覆盖了 $3q-1$ 个元素的非精确覆盖”也能达到 $400q$，归约就不成立了。考试按课件写 $J=400q$ 即可。

!!! tip "考点"
    - 能复述构造：*Create a root node of size 200, a bottom node of size 1, a node Nx of size 50 for each element x (connected to the bottom node), a node Na of size 100 for each 3-set a = (x, y, z) in C (connected to the root, Nx, Ny and Nz). Set k = q and J = 400q.*
    - 能解释 400 从哪来：*each selected Na saves 100 for itself and 100 for each of its 3 element nodes.*

---

### Slide 19 · 归约的例子 { #s19 }

![L12 Slide 19](../assets/slides/L12/s019.jpg){ .slide loading=lazy }

**这一页在说什么**：把上一页的构造用在具体实例上：

- $X=\{A,B,C,D,E,F\}$，右边框 **q = 2**；
- $C=\{(A,B,C),(B,C,D),(D,E,F)\}$，三个三元组都被红色虚线圈出。

构造出的图（图中元素节点只画一次，B、C、D 各有两个父节点）：

| 节点 | 层 | size | 向下连到 |
|---|---|---|---|
| root | 1 | 200 | $N_{ABC}$、$N_{BCD}$、$N_{DEF}$ |
| $N_{ABC}$ | 2 | 100 | A、B、C |
| $N_{BCD}$ | 2 | 100 | B、C、D |
| $N_{DEF}$ | 2 | 100 | D、E、F |
| A、B、C、D、E、F（6 个元素节点） | 3 | 各 50 | bottom |
| bottom | 4 | 1 | — |

右侧两个框：**k = 2**，**J = 400×2 = 800**。

**手算核对：只选两个三元组节点时的 Gain**

| 选择 $V$ | 三元组节点自身 | 被覆盖的元素 | 元素节点 Gain | 总 Gain | $\ge800$？ |
|---|---|---|---|---|---|
| $\{N_{ABC},N_{DEF}\}$ | $2\times100=200$ | A,B,C,D,E,F（6 个） | $6\times100=600$ | **800** | 是 |
| $\{N_{ABC},N_{BCD}\}$ | 200 | A,B,C,D（4 个） | 400 | 600 | 否 |
| $\{N_{BCD},N_{DEF}\}$ | 200 | B,C,D,E,F（5 个） | 500 | 700 | 否 |

其他选法（含元素节点）更差，例如 $\{N_{ABC},N_E\}$：$100+300+150=550$。只有对应精确覆盖 $\{(A,B,C),(D,E,F)\}$ 的选法达到 $J=800$，与 XC 的答案 yes 一致。

---

### Slide 20 · 结论：SMD 是 NP-hard { #s20 }

![L12 Slide 20](../assets/slides/L12/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **It is easy to verify that solving the problem SMD is equal to solving problem XC.** 即解构造出的 SMD 实例，等价于解原 XC 实例。两个方向的验证见 [Slide 18](#s18) 的证明。
- **Problem SMD is NP-hard.**

**推理链**：XC 是 NP-complete → XC 可在多项式时间内归约到 SMD → SMD 是 NP-hard → 优化版本（Selective Materialization Problem）也是 NP-hard（[Slide 16](#s16)）。

!!! tip "考点"
    简答题可能问 “Why do we use a greedy algorithm for view selection?” 标准答法：*Because the selective materialization problem is NP-hard (proved by a reduction from Exact Cover by 3-Sets), there is unlikely to be a polynomial-time exact algorithm, so we use a greedy heuristic, whose gain is guaranteed to be at least 63% of the optimal gain.*

---

## 贪心算法 { #sec-1-greedy-algorithm }

### Slides 21–22 · 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L12 Slide 22](../assets/slides/L12/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L12 Slide 21](../assets/slides/L12/s021.jpg){ .slide loading=lazy }

**这两页在说什么**

- **第 21 页**：与 [Slide 9](#s9) 完全相同，重新展示表 T 和原始的视图格（psc 6M, pc 4M, ps 0.8M, sc 2M, p 0.2M, s 0.01M, c 0.1M, none 1），把话题从 NP-hardness 拉回到具体例子。
- **第 22 页**：唯一的变化是 **pc 的大小从 4M 改成了 6M**（红色点线圈）。

**为什么要改**：为了给后面的贪心算法准备一个例子。从 [Slide 26](#s26) 开始的手算例子中，**pc = 6M，sc 也 = 6M**（课件没有单独一页展示 sc 的修改，以第 26–37 页的图为准），其余不变：

| 视图 | psc | pc | ps | sc | p | s | c | none |
|---|---|---|---|---|---|---|---|---|
| 第 9 页原大小 | 6M | 4M | 0.8M | 2M | 0.2M | 0.01M | 0.1M | 1 |
| 第 26 页起的大小 | 6M | **6M** | 0.8M | **6M** | 0.2M | 0.01M | 0.1M | 1 |

**现实解释（推测）**：如果几乎每个 (part, customer) 组合在原表中只出现一次，那么按 (part, customer) 分组后组数几乎不减少，pc 的大小就和原表一样是 6M，sc 同理。这样的视图物化了也毫无用处，因为它和 top view 一样大。补充：HRU 原论文的 TPC-D 例子用的正是这组数字。

!!! warning "易错点"
    做贪心例子（第 26–37 页）时一定要用**修改后**的大小（pc = sc = 6M）。如果误用第 9 页的 4M、2M，结果会不同（见 [Slides 32–37](#s32) 后面的“变式”）。

---


!!! quote "2026 课上老师补充（30 Oct）"
    老师解释为什么 [Slide 22](#s22) 把 pc 的大小从 4M 改成了 6M。板书：

    > **functional dependency**（函数依赖）<br>
    > In this table, we have the functional dependency $\{p, c\}\rightarrow s$<br>
    > （红笔）attributes p and c can uniquely determine attribute s

    下面画了一张小表，表头 “p c” 被圈起来，绿笔标注 **key of this table**：

    | p | c | s |
    |---|---|---|
    | p1 | p2 | s1（箭头指向） |
    | p1 | p3 | s5 |

    （板书 c 列写的是 p2、p3，按表头应理解为某个客户值，如 c2、c3；第二行的 s 值字迹为 s5，也可能是 s3，不影响理解。每对 (p, c) 都被圈起来并用箭头指向唯一的 s。）

    **怎么理解**：

    - $\{p,c\}\rightarrow s$ 的意思是：只要知道零件 p 和客户 c，供应商 s 就**唯一确定**了（同一个客户买同一种零件，总是来自同一个供应商）。
    - 于是表 T 中不同的 (p, c) 组合数 = 不同的 (p, s, c) 组合数。按 (p, c) 分组（视图 pc）得到的行数和按 (p, s, c) 分组（top view psc）一样多，都是 **6M**。这就是 [Slide 21](#s21) 的 pc 4M 在 [Slide 22](#s22) 变成 pc 6M 的原因。
    - 后果：在贪心例子（[Slide 26](#s26) 起）里，物化 pc 毫无好处，*Benefit from pc = 6M − 6M = 0*。

    **英文表述**：*Since {p, c} → s (p and c uniquely determine s), grouping by (p, c) gives the same number of rows as grouping by (p, s, c). Thus the view pc has the same size as the top view psc (6M), and materializing pc gives no benefit.*

### Slide 23 · 大纲：Algorithm { #s23 }

![L12 Slide 23](../assets/slides/L12/s023.jpg){ .slide loading=lazy }

大纲页，黄圈移到 **Algorithm**：既然问题是 NP-hard 的，接下来介绍贪心算法。（小错误：这一页把 “Data Warehouse” 误写成了 “**Date** Warehouse”，无实际含义。）

---

### Slide 24 · 贪心算法：benefit 的定义 { #s24 }

![L12 Slide 24](../assets/slides/L12/s024.jpg){ .slide loading=lazy }

**这一页在说什么**

- $k$ = 要物化的视图个数（top view 之外）。
- 给定：$v$ 是一个视图；$S$ 是**已经选定要物化**的视图集合。
- 定义把 $v$ 加入物化集合的**收益 (benefit)**：

$$
B(v,S)=\text{Gain}(S\cup\{v\},S)
$$

即“在已经物化 $S$ 的基础上再多物化 $v$，总代价还能再降多少”，也就是**边际收益**。

**怎么算 $B(v,S)$**：加入 $v$ 只会影响 **$v$ 的后代**（能由 $v$ 算出的视图，含 $v$ 自己），并且只有当 $\lvert v\rvert$ 比该后代**当前的代价**小时才有收益：

$$
B(v,S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)
$$

推导：对 $v$ 的后代 $u$，新代价 $=\min(\operatorname{cost}(u,S),\lvert v\rvert)$，所以下降量 $=\max(0,\operatorname{cost}(u,S)-\lvert v\rvert)$；对非后代 $u$，$v$ 帮不上忙，下降量为 0。

**课件手算表的写法**：若所有受益后代的当前代价相同（都等于某个值 $c_0$），就写成

$$
B(v,S)=(c_0-\lvert v\rvert)\times(\text{受益视图个数})
$$

例如第 27 页的 “5.2 × 3”。若当前代价不同，就要**分组相加**，例如第 45 页的 “21 × 101 + 20 × 1”。

**一个重要恒等式**：Gain 可以“分段相加”。对 $S_0\subseteq S_1\subseteq S_2$，

$$
\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)
$$

（把定义中的求和式拆开，中间项 $\operatorname{cost}(u,S_1)$ 一加一减抵消。）所以贪心最终的总 Gain = 每一轮被选中视图的 benefit 之和。这就是第 37 页写 “15.6 + 5.9 = 21.5” 的依据。

!!! tip "考点：2022 Final Q6（Gain 的性质，25 分）"
    该题用的就是这里的定义，判断三个命题：

    - (a) $\text{Gain}(V\cup\{\text{top}\},\{\text{top}\})\ge\text{Gain}(V\cup\{\text{top},A\},\{\text{top},A\})$：**Yes**。已经物化了 A，一些视图的代价已经降低，再物化 V 能降的就更少。
    - (b) 父视图 P 的 Gain 一定 $\ge$ 子视图 C 的 Gain 吗？**No**。反例：父视图和 top view 一样大时，物化它的 Gain 为 0。本章例子就有：pc 6M 的 benefit 是 0，而它的子视图 p 有 5.8M（[Slide 29](#s29)）。
    - (c) $S\subseteq T$ 时，$x$ 加到 $S$ 上的边际收益 $\ge$ 加到 $T$ 上的边际收益：**Yes**。这叫**次模性 / 边际收益递减 (submodularity, diminishing returns)**：已选的越多，新加一个视图的额外收益越小。

    英文答法要点：*Gain(S ∪ {x}, S) ≥ Gain(T ∪ {x}, T) for S ⊆ T, because the views in T \ S may already reduce the cost of some descendants of x, so x can reduce less.*

---

### Slide 25 · 贪心算法伪代码 { #s25 }

![L12 Slide 25](../assets/slides/L12/s025.jpg){ .slide loading=lazy }

**这一页在说什么**

```text
S ← {top view};
For i = 1 to k do
    Select that view v not in S such that B(v, S) is maximized;
    S ← S ∪ {v}
Resulting S is the greedy selection
```

逐行解释：

1. 初始时只物化 top view（它必须物化）。
2. 循环 $k$ 次。每次在**还没被选**的视图中，计算每个视图的 $B(v,S)$，挑最大的那个。
3. 把它加入 $S$，**更新各视图的当前代价**，再进入下一轮（下一轮的 benefit 要按新的 $S$ 重新算）。
4. 最后 $S$ 里有 top view + $k$ 个视图。

**复杂度（补充）**：设共有 $n$ 个视图，每轮要对 $O(n)$ 个候选各扫一遍其后代 $O(n)$，所以每轮 $O(n^2)$，共 $O(kn^2)$，是多项式时间。

!!! note "前置知识：贪心算法 (greedy algorithm)"
    贪心算法每一步都做**当前看起来最好**的选择，选了就不再反悔，不考虑这一步对以后的影响。它通常简单、快速，但**不保证全局最优**。本章 [Slides 40–46](#s40) 就给出了它不最优的例子。对某些具有特殊结构（如单调 + 次模）的问题，贪心有可证明的近似保证（[Slide 46](#s46)）。

!!! tip "考点：往年 HW3 Q6 的推广（空间上限 + 查询概率）"
    官方思路：(1) 若视图 $v'$ 被查询的概率为 $p(v')$，benefit 改为按概率加权，

    $$
    B(v,S)=\sum_{v'\in A(v,S)}p(v')\cdot\big(\operatorname{cost}(v',S)-\lvert v\rvert\big)
    $$

    其中 $A(v,S)$ 是加入 $v$ 后代价会下降的视图集合（$v$ 及其部分后代）。官方原文写作“(最佳祖先大小 − $v$ 的大小) × $\sum p(v')$”，是受益视图当前代价都相同时的简写。(2) 空间上限为 $X$ 时，每轮选 **$B(v,S)/\lvert v\rvert$（单位空间收益）最大且放得下**的视图，直到放不下为止。注意候选是 $v\notin S$。

!!! warning "易错点"
    - 每一轮都必须**按当前的 $S$ 重新计算**所有候选的 benefit，不能沿用上一轮的数。
    - 出现平局 (tie) 时，课件和历年答案通常取表中靠前的那个。考试时写明 *tie, we pick … arbitrarily*，并注意平局可能影响后续结果。

---

### Slides 26–31 · 手算第 1 轮：只物化 psc 时各视图的 benefit { #s26 }
<span id="s27"></span><span id="s28"></span><span id="s29"></span><span id="s30"></span><span id="s31"></span>

![L12 Slide 31](../assets/slides/L12/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 26–30 页原图（逐步展示）"
    ![L12 Slide 26](../assets/slides/L12/s026.jpg){ .slide loading=lazy }
    ![L12 Slide 27](../assets/slides/L12/s027.jpg){ .slide loading=lazy }
    ![L12 Slide 28](../assets/slides/L12/s028.jpg){ .slide loading=lazy }
    ![L12 Slide 29](../assets/slides/L12/s029.jpg){ .slide loading=lazy }
    ![L12 Slide 30](../assets/slides/L12/s030.jpg){ .slide loading=lazy }

**设定**：格的大小用修改后的数值（psc 6M, pc 6M, ps 0.8M, sc 6M, p 0.2M, s 0.01M, c 0.1M, none 1），右上角 **k = 2**，不计 none。第 1 轮 $S=\{psc\}$，所有视图当前代价都是 6M。

**图上符号**：黄色虚线圈表示已物化的视图（此时只有 psc）；红色虚线圈表示候选视图 $v$ 及其会受益的后代；两个蓝色虚线方框分别框住“当前代价的来源”（psc 的 6M）和“新的大小”（$\lvert v\rvert$）；下方 Benefit 表有 “1st Choice (M)” 和 “2nd Choice (M)” 两列。

**逐页演示**

- **第 26 页**：候选 **pc**。红圈：pc、p、c（pc 的后代，不含 none）。气泡：**Benefit from pc = 6M − 6M = 0**。pc 和 top 一样大，帮不上任何视图。表：pc 一行 **0 × 3 = 0**。
- **第 27 页**：候选 **ps**。红圈：ps、p、s。气泡：**Benefit from ps = 6M − 0.8M = 5.2M**。三个视图各省 5.2M。表：**5.2 × 3 = 15.6**。
- **第 28 页**：候选 **sc**。红圈：sc、s、c。**6M − 6M = 0**，表：**0 × 3 = 0**。
- **第 29 页**：候选 **p**。红圈只有 p（p 的后代只有 none，不计）。**6M − 0.2M = 5.8M**，表：**5.8 × 1 = 5.8**。
- **第 30 页**：候选 **s**。**6M − 0.01M = 5.99M**，表：**5.99 × 1 = 5.99**。
- **第 31 页**：候选 **c**。**6M − 0.1M = 5.9M**，表：**5.9 × 1 = 5.9**。

**第 1 轮汇总**（重新手算核对，全部正确）：

| 候选 $v$ | 受益视图（不含 none） | 每个省 | $B(v,\{psc\})$ |
|---|---|---|---|
| pc | pc, p, c | $6-6=0$ | $0\times3=0$ |
| ps | ps, p, s | $6-0.8=5.2$ | $5.2\times3=$ **15.6** |
| sc | sc, s, c | $6-6=0$ | $0\times3=0$ |
| p | p | $6-0.2=5.8$ | $5.8\times1=5.8$ |
| s | s | $6-0.01=5.99$ | $5.99\times1=5.99$ |
| c | c | $6-0.1=5.9$ | $5.9\times1=5.9$ |

最大值是 **ps 的 15.6**，第 1 轮选 **ps**，$S=\{psc,ps\}$。

!!! info "直观理解"
    p、s、c 自己都很小（省得多），但只能帮自己一个；ps 虽然没那么小，却能同时帮 ps、p、s 三个视图。benefit = “每个省多少” × “帮了几个”，两者要一起考虑。

!!! warning "易错点"
    - 乘的个数是 **$v$ 的后代个数（含 $v$ 自己，不含 none）**。第 1 轮所有视图代价相同，所以可以直接乘；第 2 轮起就不一定了。
    - 若计入 none，ps 会变成 $5.2\times4=20.8$，p 变成 $5.8\times2=11.6$ 等，这与课件约定不符。

---

### Slides 32–37 · 手算第 2 轮：已物化 psc 与 ps，最终选出 ps 与 c { #s32 }
<span id="s33"></span><span id="s34"></span><span id="s35"></span><span id="s36"></span><span id="s37"></span>

![L12 Slide 37](../assets/slides/L12/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 32–36 页原图（逐步展示）"
    ![L12 Slide 32](../assets/slides/L12/s032.jpg){ .slide loading=lazy }
    ![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }
    ![L12 Slide 34](../assets/slides/L12/s034.jpg){ .slide loading=lazy }
    ![L12 Slide 35](../assets/slides/L12/s035.jpg){ .slide loading=lazy }
    ![L12 Slide 36](../assets/slides/L12/s036.jpg){ .slide loading=lazy }

**设定**：第 1 轮选了 ps（表中 15.6 被黄圈圈住；图中 psc 和 ps 都被黄圈圈住）。现在 $S=\{psc,ps\}$，**先更新各视图的当前代价**：

| 视图 | pc | ps | sc | p | s | c |
|---|---|---|---|---|---|---|
| 当前代价 | 6M | 0.8M | 6M | 0.8M（来自 ps） | 0.8M（来自 ps） | 6M |

**逐页演示**（第 2 列 “2nd Choice”）

- **第 32 页**：候选 **pc**。红圈：pc、p、c，但 **p 上打了红叉**：p 当前代价已是 0.8M，比 pc 的 6M 小，pc 帮不上它。剩下 pc、c 两个，各省 $6-6=0$。气泡 **Benefit from pc = 6M − 6M = 0**；表：**0 × 2 = 0**。
- **第 33 页**：候选 **sc**。红圈：sc、s、c，**s 上打红叉**（s 已是 0.8M < 6M）。剩 sc、c，各省 0。表：**0 × 2 = 0**。
- **第 34 页**：候选 **p**。蓝框显示 p 当前从 **ps (0.8M)** 读取。气泡 **Benefit from p = 0.8M − 0.2M = 0.6M**；表：**0.6 × 1 = 0.6**。注意不再是第 1 轮的 $6-0.2$。
- **第 35 页**：候选 **s**。当前也从 ps 读取：**0.8M − 0.01M = 0.79M**；表：**0.79 × 1 = 0.79**。
- **第 36 页**：候选 **c**。c 不能由 ps 算出，当前仍从 psc 读取（蓝框在 psc 上）：**6M − 0.1M = 5.9M**；表：**5.9 × 1 = 5.9**。
- **第 37 页**：结论。表中 2nd Choice 列的 5.9 被黄圈圈住；图中 psc、ps、c 被黄圈圈住。蓝色气泡：**Two views to be materialized are 1. ps 2. c**。橙色框：

    $$
    V=\{ps,c\},\quad\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})=15.6+5.9=21.5
    $$

**第 2 轮汇总**（重新手算核对，全部正确）：

| 候选 $v$ | 受益视图 | 计算 | $B(v,\{psc,ps\})$ |
|---|---|---|---|
| pc | pc、c（p 已更便宜） | $(6-6)\times2$ | 0 |
| ps | — | 已选 | — |
| sc | sc、c（s 已更便宜） | $(6-6)\times2$ | 0 |
| p | p | $0.8-0.2$ | 0.6 |
| s | s | $0.8-0.01$ | 0.79 |
| c | c | $6-0.1$ | **5.9** |

最大是 **c 的 5.9**，第 2 轮选 **c**。贪心结果：**物化 ps 和 c**（外加 top view psc）。

**用最终代价直接验算 Gain**：$S=\{psc,ps,c\}$ 时，pc 6、ps 0.8、sc 6、p 0.8、s 0.8、c 0.1，合计 $14.5\text{M}$；只物化 top 时合计 36M，所以 Gain $=36-14.5=21.5\text{M}$。与 $15.6+5.9$ 一致 ✓。

**这个例子里贪心是最优的吗？** 枚举所有两两组合（不计 none）：$\{ps,c\}=21.5$，$\{ps,s\}=5.2+5.2+5.99=16.39$，$\{ps,p\}=5.2+5.8+5.2=16.2$，$\{s,c\}=11.89$，$\{p,s\}=11.79$，$\{p,c\}=11.7$，含 pc 或 sc 的组合不超过另一个视图单独的 benefit。所以 21.5 就是最优，本例贪心恰好最优。贪心不最优的例子见 [Slides 40–46](#s40)。

!!! example "变式练习：如果用第 9 页的原始大小（pc 4M, sc 2M）会怎样？"
    **第 1 轮**（$S=\{psc\}$）：pc $(6-4)\times3=6$；ps 15.6；sc $(6-2)\times3=12$；p 5.8；s 5.99；c 5.9。选 **ps**（15.6）。

    **第 2 轮**（$S=\{psc,ps\}$，当前 p、s 为 0.8，其余 6）：

    - pc：pc $6\to4$ 省 2，c $6\to4$ 省 2，p 已是 0.8 不受益，共 $2\times2=4$；
    - sc：sc $6\to2$ 省 4，c $6\to2$ 省 4，s 不受益，共 $4\times2=8$；
    - p 0.6；s 0.79；c 5.9。

    选 **sc**（8）。结果 $\{ps,sc\}$，总 Gain $=15.6+8=23.6\text{M}$，正好等于 [Slide 13](#s13) 中 EX08 Q1(b) 的答案。可见数据一变结果就不同，**考试一定用题目给的大小**。

!!! tip "考点（2020 Final Q4、EX08 Q2 的标准答题格式）"
    题目一般要求 *“Please show all steps (e.g., a table showing the benefit of each view for each possible view selection).”* 答题时：

    1. 画一张表：行 = 候选视图，列 = 1st choice、2nd choice、…；
    2. 每格写出 “(当前代价 − 视图大小) × 受益个数 = 值”；当前代价不同时写成分段和（如 “60 + 10”）；
    3. 每列圈出最大值，已选视图在后续列留空或写 “—”；
    4. 最后写 *The views selected by the greedy algorithm are …*，可以顺带给出总 Gain。

!!! warning "易错点"
    - 第 2 轮最常见的错误：忘了 p、s 已经降到 0.8M，仍然用 6M 去减，算出 p = 5.8、s = 5.99。
    - pc 和 sc 第 2 轮写 “× 2” 而不是 “× 3”，是因为 p（或 s）已经不受益了。由于每个省 0，乘几都是 0，但在别的题里这种排除会影响结果。

---


### ✍️ 练习 · 2026 课堂练习 (4 Nov) Ex.8 Q2 · 贪心算法选 3 个视图物化 { #EX26-4Nov-1 }

<span class="src src-ex26">2026 课堂练习 (4 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 24](#s24)、[Slide 25](#s25)、[Slides 26–37](#s26)

历年同题：历年课堂练习 EX08 Q2（同一个格、同一问法；2026 笔记只写了各 benefit 数值，每个数值的乘法算式取自 2019 官方解答，两者完全一致）。同类真题（不同的格、选 4 个视图）：[历年 Final 2020 Q4](../papers/final-2020.md#q4)。

!!! question "题目（原文）"
    **Q2 Greedy Algorithm**

    ```text
                    a 100
                  /       \
              b 50         c 75
             /    \       /    \
         d 20      e 30         f 40
             \    /    \       /
              g 1       h 10
                 \     /
                 none 1
    ```

    Edges: a–b, a–c; b–d, b–e; c–e, c–f; d–g; e–g, e–h; f–h; g–none, h–none.

    Assume that we do not consider "none 1". Suppose 3 views are to be materialized (other than the top views). Apply the greedy algorithm and find the resulting views.

    （2026 的题目纸未收录在资料中，题干按 2019 年 Exercise 8 Q2 重建；2026 题目纸背面透出的印刷内容与之相同。）

??? success "分步解析与答案"
    **思路**（[Slide 24](#s24)–[Slide 25](#s25)）：

    - $S\leftarrow\{\text{top view}\}=\{a\}$，重复 $k=3$ 次：在不属于 $S$ 的视图里选 **benefit** $B(v,S)=\text{Gain}(S\cup\{v\},S)$ 最大的 $v$，加入 $S$。
    - $B(v,S)$ 的算法：对 $v$ 自己和它下方的每个视图 $u$（不计 none），新代价 = $\lvert v\rvert$；只有当 $\lvert v\rvert$ **小于** $u$ 的当前代价时才有收益，收益 = 当前代价 − $\lvert v\rvert$。

    先列出每个视图“自己 + 下方所有视图”（不含 none），后面要反复用：

    | 视图 | 自己及后代 | 个数 |
    |---|---|---|
    | b | b, d, e, g, h | 5 |
    | c | c, e, f, g, h | 5 |
    | d | d, g | 2 |
    | e | e, g, h | 3 |
    | f | f, h | 2 |
    | g | g | 1 |
    | h | h | 1 |

    **Step 1：第 1 轮（S = {a}，所有视图当前代价都是 100）**

    | 视图 | 计算 | Benefit |
    |---|---|---|
    | b | $(100-50)\times5$ | **250** |
    | c | $(100-75)\times5$ | 125 |
    | d | $(100-20)\times2$ | 160 |
    | e | $(100-30)\times3$ | 210 |
    | f | $(100-40)\times2$ | 120 |
    | g | $(100-1)\times1$ | 99 |
    | h | $(100-10)\times1$ | 90 |

    选 **b**。之后的当前代价：b, d, e, g, h 变为 50；c, f 仍为 100。

    **Step 2：第 2 轮（S = {a, b}）**

    | 视图 | 计算（只算能降低代价的视图） | Benefit |
    |---|---|---|
    | c | c: 100→75 省 25；f: 100→75 省 25；e, g, h 当前 50 < 75，不受益 → $25\times2$ | 50 |
    | d | d: 50→20；g: 50→20 → $30\times2$ | 60 |
    | e | e, g, h: 50→30 → $20\times3$ | 60 |
    | f | f: 100→40 省 60；h: 50→40 省 10 → $60+10$ | **70** |
    | g | g: 50→1 → $49\times1$ | 49 |
    | h | h: 50→10 → $40\times1$ | 40 |

    选 **f**（70 最大；d 和 e 并列 60，不影响结果）。之后 f 和 h 的当前代价变为 40。

    **Step 3：第 3 轮（S = {a, b, f}）**

    | 视图 | 计算 | Benefit |
    |---|---|---|
    | c | 只有 c: 100→75 → $25\times1$（f 已是 40，e, g, h 也不受益） | 25 |
    | d | d: 50→20；g: 50→20 → $30\times2$ | **60** |
    | e | e: 50→30 省 20；g: 50→30 省 20；h: 40→30 省 10 → $20+20+10$ | 50 |
    | g | g: 50→1 → $49\times1$ | 49 |
    | h | h: 40→10 → $30\times1$ | 30 |

    选 **d**。

    **官方答案汇总表**（2026 笔记写的数值，圈出每轮被选中的那个）：

    | View | First Choice (→ **b**) | Second Choice (→ **f**) | Third Choice (→ **d**) |
    |---|---|---|---|
    | b | **(250)** | | |
    | c | 125 | 50 | 25 |
    | d | 160 | 60 | **(60)** |
    | e | 210 | 60 | 50 |
    | f | 120 | **(70)** | |
    | g | 99 | 49 | 49 |
    | h | 90 | 40 | 30 |

    **最终答案**：Resulting views = **{b, f, d}**（加上 top view a 一起物化）。

    补充：总 Gain = $250+70+60=380$。可以直接核对：物化 {a, b, f, d} 后各视图代价为 b 50, c 100, d 20, e 50, f 40, g 20, h 40，相对全部 100 的节省为 $50+0+80+50+60+80+60=380$。

    **考场标准答法（English）**

    > Initially S = {a}. In each iteration we select the view v not in S with the greatest benefit B(v, S) = Gain(S ∪ {v}, S).
    > 1st choice: B(b) = 50×5 = 250, B(c) = 25×5 = 125, B(d) = 80×2 = 160, B(e) = 70×3 = 210, B(f) = 60×2 = 120, B(g) = 99, B(h) = 90. Select b.
    > 2nd choice: B(c) = 25×2 = 50, B(d) = 30×2 = 60, B(e) = 20×3 = 60, B(f) = 60 + 10 = 70, B(g) = 49, B(h) = 40. Select f.
    > 3rd choice: B(c) = 25, B(d) = 30×2 = 60, B(e) = 20 + 20 + 10 = 50, B(g) = 49, B(h) = 30. Select d.
    > The resulting views are b, f and d.

!!! warning "易错点"
    - **第 2 轮 f 不是 $60\times2=120$**：h 已经能从 b（50）读取，改从 f（40）读只省 10，所以是 $60+10=70$。只有当新视图比后代的**当前**代价更小时才有收益。
    - **第 3 轮 e 只有 50**：h 现在的代价是 40（来自 f），从 e（30）读只省 10。
    - 题目说 “do not consider none 1”，每个视图的后代个数都**不含 none**。
    - 每一轮都要用**更新后的**当前代价重算所有候选，不能沿用第 1 轮的数。


### ✍️ 练习 · 历年作业 HW3 Q6 · 存储预算 X 与查询概率 p(v) 下的视图选择 { #PHW3-Q6 }

<span class="src src-hwpast">历年作业 HW3 Q6</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 13](#s13)、[Slide 15](#s15)、[Slide 24](#s24)、[Slide 25](#s25)、[Slides 26–37](#s26)

!!! question "题目（原文）"
    In the view materialization method discussed in class, there are two implicit assumptions.

    - The first assumption is that the objective is to find the fixed *number* of views for materialization. However, in general, different views are of different sizes and the same number of views may not occupy the same amount of storage. In a more realistic problem setting, we are given available memory of fixed *size* X.
    - The second assumption is that the probability that each possible view is queried is equal. However, in general, the probability that each possible view is queried is not equal.

    In order to relax the above two assumptions, we assume that we are given available memory of fixed size X and the probability that each view v is queried denoted by p(v). Please propose a solution for this problem setting.

??? success "分步解析与答案"
    **思路**：课上的贪心算法（[Slide 25](#s25)）有两个隐含假设：① 选**固定个数** $k$ 个视图；② 每个视图被查询的**概率相同**（所以 Gain 直接把各视图的代价下降相加）。本题要把它们放宽成：① 给定**存储空间上限 X**；② 每个视图 $v$ 被查询的概率为 $p(v)$。官方解法对应地改两处：

    | 课上版本 | 本题要改成 |
    |---|---|
    | 每个受影响的视图权重相同 | 按查询概率 $p(v')$ 加权 |
    | 每轮选 $B(v,S)$ 最大 | 每轮选**单位空间的收益** $B(v,S)/C(v)$ 最大，且放得下 |
    | 选够 $k$ 个停止 | 剩余空间放不下任何视图时停止 |

    **Step 1：用概率加权的 benefit**

    官方定义：$A(v,S)$ = 把 $v$ 加入 $S$ 后，收益受 $v$ 影响的那些视图（$v$ 自己及其后代）的集合；$p(v)$ = 视图 $v$ 被查询的概率。

    原定义（课上，[Slide 27](#s27) 的 “5.2 × 3” 就是这个形式）：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\lvert A(v,S)\rvert
    $$

    新定义：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\sum_{v'\in A(v,S)}p(v')
    $$

    直观理解：原来每个受益视图算 1 份，现在算 $p(v')$ 份。一个视图很少被查询，它变快带来的好处也就打折。期望意义上，$B$ 就是“平均每次查询省下的代价”。所有 $p$ 都相等时，新定义只是原定义乘一个常数，选择结果不变。

    （补充理解：若受益视图的原代价不同，例如 [2026 Ex.8 Q2](#EX26-4Nov-1) 第 2 轮 f 的 “60 + 10”，就逐个视图算节省量再乘各自的 $p(v')$ 相加，思路完全一样。）

    **Step 2：按“单位空间收益”贪心**

    令 $C(v)$ = 视图 $v$ 的代价（行数，即它占的空间）。空间有限时，一个大视图即使 benefit 大，也可能“性价比”不高，所以启发式改成 $B(v,S)/C(v)$ 最大。官方算法：

    ```text
    S ← {top view};
    X ← X − C(v)  where v is the top view;

    While there exists a view v ∈ S s.t. C(v) ≤ X
        Select the view v ∈ S s.t.
            C(v) ≤ X
            B(v, S) / C(v) is maximized
        S ← S ∪ {v}
        X ← X − C(v)
    output S
    ```

    阅读提示：top view 必须先物化（否则有的查询无法回答），所以一开始就从 X 中扣掉它的大小。循环中的候选 $v$ 是**还没被选入 S** 的视图，和 [Slide 25](#s25) 的 *Select that view v not in S* 一致（官方伪代码印作 “v ∈ S”，考场上写 v ∉ S 更清楚）。每选一个视图就从剩余空间 X 中扣掉 $C(v)$，直到没有放得下的视图为止。

    !!! example "补充示例（自编，非官方）：为什么要除以 C(v)"
        用课件 [Slide 26](#s26) 的格（psc 6M, pc 6M, ps 0.8M, sc 6M, p 0.2M, s 0.01M, c 0.1M），假设各视图查询概率相等。第 1 轮各视图的 benefit 与“单位空间收益”：

        | 视图 | $B(v,S)$ | $C(v)$ | $B/C$ |
        |---|---|---|---|
        | ps | 15.6 | 0.8 | 19.5 |
        | p | 5.8 | 0.2 | 29 |
        | s | 5.99 | 0.01 | 599 |
        | c | 5.9 | 0.1 | 59 |
        | pc, sc | 0 | 6 | 0 |

        课上的版本会先选 ps（$B$ 最大），而按单位空间收益会先选 s：它只占 0.01M，却能省下 5.99M。空间紧张时，这样能在同样的存储里塞进更多“性价比高”的视图。

    **最终答案**（官方要点）：

    1. 把 benefit 改为按查询概率加权：$B(v,S)=\lvert\text{size of best ancestor of }v-\text{size of }v\rvert\times\sum_{v'\in A(v,S)}p(v')$。
    2. 贪心的选择标准改为单位空间收益 $B(v,S)/C(v)$ 最大，且只考虑 $C(v)\le X$ 的视图；先物化 top view 并扣除其空间，每选一个就扣除其大小，直到放不下为止。

    **考场标准答法（English）**

    > The benefit of choosing a view v given a selection set S, B(v, S), should be adapted according to the probability that each view is queried. Let A(v, S) be the set of all descendant views of v and v itself whose benefits are affected by v after we add v to S, and let p(v) be the probability that view v is queried. The new definition is
    > B(v, S) = |size of the "best" ancestor view of v − size of v| × Σ_{v' ∈ A(v, S)} p(v').
    > The greedy algorithm is modified by changing the heuristic from the benefit of a view to the benefit of a view per unit space. Let C(v) be the cost (number of rows) of view v.
    > S ← {top view}; X ← X − C(top view);
    > while there exists a view v ∉ S with C(v) ≤ X: select the view v ∉ S with C(v) ≤ X such that B(v, S)/C(v) is maximized; S ← S ∪ {v}; X ← X − C(v).
    > Output S.

!!! warning "易错点"
    - 两处修改都要写：只改概率或只改空间都不完整。
    - 别忘了**先扣除 top view 的空间**，以及每轮只考虑 $C(v)\le X$（放得下）的视图。
    - 这是开放式设计题，官方答案是标准答法；按“单位空间收益”贪心这一核心思想必须体现出来。

## 贪心算法的性能分析 { #sec-1-greedy-performance }

### Slide 38 · 大纲：Performance Study { #s38 }

![L12 Slide 38](../assets/slides/L12/s038.jpg){ .slide loading=lazy }

大纲页，黄圈移到 **Performance Study**：最后分析贪心算法的质量。

---

### Slide 39 · 贪心算法会有多差？ { #s39 }

![L12 Slide 39](../assets/slides/L12/s039.jpg){ .slide loading=lazy }

**这一页在说什么**：**How bad does the Greedy Algorithm perform?** 贪心每步只看眼前，可能错过全局最优。接下来用一个精心构造的例子说明它会差多少，再给出理论下界。

---

### Slides 40–42 · 反例：第 1 轮，贪心选了 c { #s40 }
<span id="s41"></span><span id="s42"></span>

![L12 Slide 42](../assets/slides/L12/s042.jpg){ .slide loading=lazy }

??? abstract "查看第 40–41 页原图（逐步展示）"
    ![L12 Slide 40](../assets/slides/L12/s040.jpg){ .slide loading=lazy }
    ![L12 Slide 41](../assets/slides/L12/s041.jpg){ .slide loading=lazy }

**格的结构**（**k = 2**，不计 none）：

```text
                          a 200                      (top view)
              /             |              \
          b 100           c 99            d 100
         /     \         /     \         /     \
   p1..p20   q1..q20         r1..r20         s1..s20      (每组 20 个节点, 每个 97)
         \        \             /           /
                        none 1
```

- 顶层 **a**，大小 200（top view）。
- 第 2 层：**b 100**、**c 99**、**d 100**。
- 第 3 层：四组节点，每组 **20 个**（图中左边大括号写 “20 nodes”），每个大小都是 **97**：
    - $p_1,\dots,p_{20}$：只连 b；
    - $q_1,\dots,q_{20}$：**同时**连 b 和 c；
    - $r_1,\dots,r_{20}$：**同时**连 c 和 d；
    - $s_1,\dots,s_{20}$：只连 d。
- 所有第 3 层节点连到底部 **none 1**。

于是：b 的后代（不含 none）= b + 20 个 p + 20 个 q = **41 个**；c 的后代 = c + 20 q + 20 r = 41 个；d 的后代 = d + 20 r + 20 s = 41 个。

**逐页演示**（$S=\{a\}$，所有视图当前代价 200）

- **第 40 页**：候选 **b**，红圈：b、p 组、q 组。气泡 **Benefit from b = 200 − 100 = 100**；表：**41 × 100 = 4100**。
- **第 41 页**：候选 **c**，红圈：c、q 组、r 组。气泡 **Benefit from c = 200 − 99 = 101**；表：**41 × 101 = 4141**。
- **第 42 页**：候选 **d**：**41 × 100 = 4100**。表最后一行 “…” 代表第 3 层的单个节点，例如 $p_1$ 的 benefit 只有 $(200-97)\times1=103$，远小于前三个。

**第 1 轮汇总**：

| 候选 | 计算 | benefit |
|---|---|---|
| b | $41\times(200-100)$ | 4100 |
| c | $41\times(200-99)$ | **4141** |
| d | $41\times(200-100)$ | 4100 |
| 任一 $p_i,q_i,r_i,s_i$ | $1\times(200-97)$ | 103 |

贪心第 1 轮选 **c**（4141 最大，只比 b、d 多 41）。

**为什么这样构造**：c 只比 b、d 小一点点（99 vs 100），所以第一步“稍微更好”，贪心会选它。但 c 的后代（q、r）正好**同时**也是 b 和 d 的后代，选了 c 之后，b、d 能帮的就只剩一半了。这是故意设下的“陷阱”。

---

### Slides 43–44 · 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L12 Slide 44](../assets/slides/L12/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L12 Slide 43](../assets/slides/L12/s043.jpg){ .slide loading=lazy }

**设定**：第 1 轮选了 c（表中 4141 被黄圈圈住，图中 a、c 被黄圈圈住）。$S=\{a,c\}$，当前代价：c、$q_1$–$q_{20}$、$r_1$–$r_{20}$ 都是 **99**；b、d、p 组、s 组仍是 **200**。

- **第 43 页**：候选 **b**。气泡 **Benefit from b = 200 − 100 = 100**；红圈只圈了 b 和 **p 组**，q 组不再圈，因为 q 当前代价 99 < 100，b 帮不上。受益个数 $1+20=21$，表：**21 × 100 = 2100**。
- **第 44 页**：候选 **d**：同理，d + s 组受益，r 组（当前 99）不受益：**21 × 100 = 2100**。橙色框给出贪心结果：

    $$
    \text{Greedy: }V=\{b,c\},\quad\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})=4141+2100=6241
    $$

**第 2 轮汇总**：

| 候选 | 受益视图 | 计算 | benefit |
|---|---|---|---|
| b | b + 20 个 p（q 已是 99） | $21\times(200-100)$ | **2100** |
| d | d + 20 个 s（r 已是 99） | $21\times(200-100)$ | **2100** |
| $p_i$ 或 $s_i$ | 自己 | $200-97$ | 103 |
| $q_i$ 或 $r_i$ | 自己 | $99-97$ | 2 |

b 和 d **平局**（2100），课件取了 b（取 d 的结果对称，也是 6241）。贪心总 Gain = $4141+2100=6241$。

!!! warning "易错点"
    第 2 轮 b 的受益个数是 **21** 不是 41：q 组已经由 c 以 99 的代价服务，b 的 100 比 99 大，物化 b 对 q 没有任何好处。

---

### Slide 45 · 最优解：b 与 d，Gain = 8200 { #s45 }

![L12 Slide 45](../assets/slides/L12/s045.jpg){ .slide loading=lazy }

**这一页在说什么**：对比**最优解**。表的第 1 列中 b 的 4100 被黄圈圈住，表示**假设第一步选 b**（不是贪心的选择）。此时 2nd Choice 列重新计算（$S=\{a,b\}$）：

- **c**：c 自己 $200\to99$，省 101；r 组 20 个 $200\to99$，各省 101；q 组当前已由 b 以 100 服务，$100\to99$ 只各省 **1**。所以

    $$
    B(c,\{a,b\})=21\times101+20\times1=2121+20=2141
    $$

- **d**：d、r 组、s 组都还是 200，全部 $200\to100$：$41\times100=$ **4100**（黄圈）。

所以先选 b 再选 d：

$$
\text{Optimal: }V=\{b,d\},\quad\text{Gain}=4100+4100=8200
$$

（橙色框 “Optimal”；右上仍保留贪心的橙色框 6241 作对比。）

**验证 8200 确实最优**：b 和 d 的后代除 none 外**完全不重叠**（b 管 b、p、q；d 管 d、r、s），所以各拿满 $41\times100$。其他组合：$\{b,c\}$ 或 $\{c,d\}$ 都是 6241；“一个第 2 层节点 + 一个第 3 层节点”最多 $4141+103=4244$（例如 c 加某个 $p_i$）；两个第 3 层节点只有 $103+103=206$。所以最优就是 8200 ✓。

!!! warning "易错点"
    这一页表格的第 2 列是在“**先选 b**”的假设下算的，和第 44 页（先选 c）的第 2 列含义不同。不要把 2141 当成贪心第 2 轮的数。

---

### Slide 46 · 贪心 / 最优 = 0.7611；下界 0.63 { #s46 }

![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

**这一页在说什么**

- 黄色框：

    $$
    \frac{\text{Greedy}}{\text{Optimal}}=\frac{6241}{8200}=0.7611
    $$

    手算核对：$8200\times0.76=6232$，余 $6241-6232=9$，$9/8200\approx0.0011$，所以比值约为 $0.7611$ ✓。
- 蓝色气泡：**If this ratio = 1, Greedy can give an optimal solution. If this ratio ≈ 0, Greedy may give a “bad” solution.** 比值越接近 1 越好。
- 下方气泡：**Does this ratio has a “lower” bound?**（这个比值有没有下界？课件原文语法应为 “have”。）
- 绿色框：**It is proved that this ratio is at least 0.63.** 即对任何格、任何 $k$，贪心的 Gain 至少是最优 Gain 的 63%。

!!! note "前置知识：近似比与自然常数 e"
    - 对最大化问题，若算法对**所有**输入都满足 $\text{ALG}\ge\rho\cdot\text{OPT}$，就说它是 **$\rho$-近似算法**，$\rho\le1$ 叫**近似比 (approximation ratio)**。
    - $e\approx2.71828$ 是自然常数，$1/e\approx0.3679$，所以 $1-1/e\approx0.632$。课件中的 0.63 就是这个数（补充）。

!!! info "补充：0.63 从哪来（不要求证明）"
    HRU 论文证明：选 $k$ 个视图时

    $$
    \frac{\text{Greedy}}{\text{Optimal}}\ge1-\Big(1-\frac{1}{k}\Big)^{k}\ge1-\frac{1}{e}\approx0.63
    $$

    $k=1$ 时下界是 1（只选一个时贪心必然最优）；$k=2$ 时是 $1-(1/2)^2=0.75$，本例的 0.7611 只比它高一点，说明这个例子已经接近最坏情况；$k\to\infty$ 时下界趋于 $1-1/e$。证明依赖的正是 [Slide 24](#s24) 里 Gain 的单调性与次模性（边际收益递减）。

!!! tip "考点"
    - 计算：给一个格，分别求贪心解和最优解，算比值（本例 $6241/8200\approx0.761$）。
    - 简答英文：*The greedy algorithm is not always optimal. For example, greedy picks c first (benefit 4141 > 4100) and gets a total gain of 6241, while the optimal choice {b, d} gives 8200; the ratio is 0.7611. However, it is proved that the gain of the greedy algorithm is always at least 0.63 (≈ 1 − 1/e) of the optimal gain.*

---

### Slide 47 · 小结：这只是一个例子 { #s47 }

![L12 Slide 47](../assets/slides/L12/s047.jpg){ .slide loading=lazy }

**这一页在说什么**

- **This is just an example to show that this greedy algorithm can perform badly.** 前面的反例只是说明贪心**可能**不最优，并不是最坏情况的证明。
- **A complete proof of the lower bound can be found in the paper.** 0.63 下界的完整证明见原论文，课程不要求。

!!! abstract "本页小结"
    贪心既有“反例”（不一定最优，本例只达到 76%），也有“保证”（永远 ≥ 63%）。考试要会：跑贪心、找最优、算比值、说出 0.63。

---

## 本章知识点速查 { #summary }

**1. 核心概念（中英对照）**

| 概念 | 英文考场表述 |
|---|---|
| 数据仓库 / OLAP | *A data warehouse (OLAP) stores pre-computed results of aggregate queries for fast query response.* |
| 物化视图 | *A materialized view is a view whose query result is pre-computed and stored.* |
| 数据立方体 | *Each dimension (part, supplier, customer) is an axis; each cell stores the measure (SP).* |
| 视图格 | *Views are the $2^d$ group-by combinations; u can be computed from v iff attrs(u) ⊆ attrs(v).* |
| top view | *The view grouping by all dimensions (psc); it must always be materialized.* |
| 访问代价 | *The cost of answering a query on u is the size of the smallest materialized ancestor of u.* |
| Gain | *Gain(S', S) = total reduction of the query cost over all views (excluding "none").* |
| 选择性物化问题 | *Select a set V of k views such that Gain(V ∪ {top view}, {top view}) is maximized.* |
| benefit | *B(v, S) = Gain(S ∪ {v}, S).* |
| 难度 | *The problem is NP-hard (reduction from Exact Cover by 3-Sets).* |
| 贪心保证 | *Greedy gain ≥ 0.63 (≈ 1 − 1/e) × optimal gain.* |

**2. 公式表**

$$
\begin{aligned}
\operatorname{cost}(u,S)&=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}\\
\text{Gain}(S',S)&=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)\\
B(v,S)&=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)\\
\text{Gain}(S_2,S_0)&=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)\quad(S_0\subseteq S_1\subseteq S_2)
\end{aligned}
$$

AVG 上卷：

$$
\text{AVG}(p)=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}
$$

**3. 贪心算法步骤清单**

```text
1. S ← {top view}；所有视图当前代价 = top view 的大小
2. 重复 k 次：
   a. 对每个 v ∉ S：找出 v 的后代（含 v，不含 none）中当前代价 > |v| 的那些
      B(v,S) = Σ (当前代价 − |v|)
   b. 选 B 最大的 v（平局取任一，注明）
   c. S ← S ∪ {v}；更新 v 的后代的当前代价 = min(原代价, |v|)
3. 输出 S；总 Gain = 各轮被选 benefit 之和
```

**4. 本章三个例子的答案**

| 例子 | 数据 | 结果 |
|---|---|---|
| Slide 13 | 原始格，物化 top + ps | Gain = 5.2 × 3 = 15.6M |
| Slides 26–37 | pc = sc = 6M，k = 2 | 第 1 轮 ps（15.6），第 2 轮 c（5.9），V = {ps, c}，Gain = 21.5M（也是最优） |
| Slides 40–46 | a 200；b 100, c 99, d 100；4 组 × 20 个 97；k = 2 | 贪心 {c, b}：4141 + 2100 = 6241；最优 {b, d}：8200；比值 0.7611 |

**5. NP-hardness 归约要点（XC → SMD）**

| 元素 | 构造 |
|---|---|
| root（第 1 层） | size 200 |
| 每个三元组 $a\in C$（第 2 层） | $N_a$ size 100，连 root 与它的 3 个元素节点 |
| 每个元素 $x\in X$（第 3 层） | $N_x$ size 50，连 bottom |
| bottom（第 4 层） | size 1 |
| 参数 | $k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100=400$） |

**6. 常见陷阱**

- **不计 none**（课件第 13 页划掉；历年题也写明 “do not consider none 1”）。
- 代价取**已物化**祖先中**最小**的那个，没物化的视图不能用。
- 每一轮都要**更新当前代价**、重新算 benefit。已被更小视图服务的后代不再受益，受益个数会变少（如 × 3 变 × 2，41 变 21），当前代价不同时要分段相加（如 21 × 101 + 20 × 1）。
- 贪心例子用的是**修改后**的大小（pc = sc = 6M）。
- 父视图不一定比子视图 benefit 大（pc 的 benefit 是 0，p 是 5.8）。
- AVG 不能直接平均，要用 COUNT 加权；被聚合掉的维度（如 supplier）只能回原表。
- 归约方向：**已知难题 XC 归约到新问题 SMD**，不是反过来。
- 0.63 是**下界**（保证），0.7611 只是**一个例子**的比值。

**7. 与其他章节的联系**

- **L02 关联规则**：视图格与项集格结构相同（$\{p,s,c\}$ 的全部子集按包含关系排列，$2^d$ 个节点）。“能由祖先算出”对应项集格里的上下位关系。
- **算法思想**：NP-hard 问题用带近似保证的贪心来解，是数据挖掘中处理组合优化问题的常见套路；边际收益递减（次模性）是贪心有 $1-1/e$ 保证的关键。
