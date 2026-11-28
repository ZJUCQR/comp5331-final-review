# L12 · 数据仓库 (Data Warehouse)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(a)](../papers/final-2019.md#q8a) · [2020 Q4](../papers/final-2020.md#q4) · [2022 Q6](../papers/final-2022.md#q6)

## 本章导学 { #intro }

**问题**：对大表（课件例子：约 6M 条“零件–供应商–客户–售价”记录）做**聚合查询 (aggregate query)**，现算要扫描全部数据（1 天到 1 周）。**数据仓库 (data warehouse) / OLAP** 把一些 group-by 结果提前算好存起来（**物化, materialize**），查询直接读。核心问题：

> **最多只能物化 $k$ 个视图 (view) 时，选哪 $k$ 个，能让所有查询的总代价下降得最多？**

1. **建模**：三个维度 part / supplier / customer 构成**数据立方体 (data cube)**，它的 $2^3=8$ 种 group-by 组合构成一个**视图格 (lattice of views)**。用“访问代价 = 所用物化视图的大小”来衡量查询代价，并定义 **Gain**（物化后总代价下降了多少）。
2. **难度**：“选 $k$ 个视图使 Gain 最大”（Selective Materialization Problem）是 **NP-hard** 的，证明方法是从 Exact Cover by 3-Sets 归约过来。
3. **算法**：**贪心算法 (greedy algorithm)**。每一轮选当前 **benefit** $B(v,S)$ 最大的视图。
4. **性能**：贪心不一定最优。课件反例中贪心得 6241，最优是 8200，比值 0.7611。但已被证明贪心至少能拿到最优值的 **0.63**（约 $1-1/e$）。

**常考题型**（历年几乎每份 Final 都有一道 20–25 分大题）：

- 由物化的 SUM / COUNT / AVG 结果推出其他查询 + 最小访问代价：2019 Final Q8(a)、往年 HW3 Q7、2026 HW3 Q1。
- 视图格上跑贪心，**画出每轮的 benefit 表**：2020 Final Q4、Ex.8 Q2。
- 计算 Gain：Ex.8 Q1；Gain 的性质（边际收益递减 / 次模性；父视图不一定更有益）：2022 Final Q6。
- 物化的优缺点：往年 HW3 Q5；空间上限 $X$ + 查询概率不均的推广：往年 HW3 Q6。

---

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### 数据仓库 = OLAP { #s2 }

![L12 Slide 2](../assets/slides/L12/s002.jpg){ .slide loading=lazy }

- 数据仓库也叫 **联机分析处理 (Online Analytical Processing, OLAP)**，很多公司用它做数据分析（销售统计、报表、决策支持）。
- **视图 (view)**：一个查询的结果表。**物化视图 (materialized view)**：把结果真正算出来**存到磁盘上**，以后直接读。“materialize a view” = 把这个查询的结果预先算好存起来。

英文表述：*A data warehouse, also called OLAP (Online Analytical Processing), is used by many corporations for data analysis. It pre-computes (materializes) the results of aggregate queries so that users get fast query response.*

---

### 为什么需要数据仓库：预计算结果 { #s3 }

![L12 Slide 3](../assets/slides/L12/s003.jpg){ .slide loading=lazy }

- **没有数据仓库**：Users 把 Query 直接发给 Databases，要扫描、分组、汇总全部原始数据，**Need to wait for a long time (e.g., 1 day to 1 week)**。
- **有数据仓库**：Databases → Data Warehouse，存 **Pre-computed results**；查询直接读预计算结果，很快返回。
- 本质是“用空间换时间”。代价：多占存储；原始数据更新时预计算结果也要更新。所以要权衡**算哪些、存哪些**。

---

!!! quote "2026 课上老师补充（28 Oct）"
    板书：storage 中存“查询 → 预先存好的答案”对照表：

    | 查询 (query) | 查询内容 | 存好的答案 (answer) |
    |---|---|---|
    | $q_1$ | to extract a list of students living in UST | $a_1$: Raymond, Mary |
    | $q_2$ | to extract a list of students living in TKO | $a_2$: Chris, John |
    | ⋮ | ⋮ | ⋮ |
    | $q_{1000}$ | 〃（同类查询） | $a_{1000}$ |

    用户问 $q_1$ 时直接取出存好的 $a_1$，不用再到原始数据库上跑“1 天到 1 周”的查询。好处：查询几乎立刻返回；代价：占存储，原始数据一变答案也要更新。

    **英文表述**：*A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### 优点：查询响应快 { #s4 }

![L12 Slide 4](../assets/slides/L12/s004.jpg){ .slide loading=lazy }

数据仓库的优点是 **Fast Query Response（查询响应快）**，因为结果是预计算好的。完整优缺点（HW3 Q5）见下方练习。

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L12 Slide 6](../assets/slides/L12/s006.jpg){ .slide loading=lazy }

业务背景：**Parts are bought from suppliers and then sold to customers at a sale price SP**。表 **Table T**：

| part | supplier | customer | SP |
|---|---|---|---|
| p1 | s1 | c1 | 4 |
| p3 | s1 | c2 | 3 |
| p2 | s3 | c1 | 7 |
| … | … | … | … |

part、supplier、customer 是**维度 (dimension)**（分组、切片的属性）；SP 是**度量 (measure)**（被求和、求平均的数值）。原表约 6M 行。

!!! warning "易错点"
    考题常写 T: (part, supplier, customer, **price**)，SP 就是 price。题目给的“表的总大小（如 10GB、20GB）”对应格里 top view 的大小。

---

### 数据立方体 (Data Cube) { #s7 }

![L12 Slide 7](../assets/slides/L12/s007.jpg){ .slide loading=lazy }

把表 T 画成**三维立方体 (data cube)**：轴 part (p1–p5)、customer (c1–c4)、supplier (s1–s4)。每个格子对应一个 (part, supplier, customer) 组合，填该组合的售价 SP；**表里的一行 = 立方体里的一个格子**（如 (p1, s1, c1) 格是 4，(p3, s1, c2) 格是 3），没有交易的组合是空格。

“group by 某些维度” = 保留这些轴、把其余轴压扁求和。例如对 supplier 轴压扁，得到 part × customer 的二维表（视图 pc）。

---

### GROUP BY 聚合查询与视图大小 { #s8 }

![L12 Slide 8](../assets/slides/L12/s008.jpg){ .slide loading=lazy }

**左边查询**（按 part、customer 分组求总售价）：

```text
select part, customer, SUM(SP)
from table T
group by part, customer
```

结果（T 中显示的 3 行）：

| part | customer | SUM(SP) |
|---|---|---|
| p1 | c1 | 4 |
| p3 | c2 | 3 |
| p2 | c1 | 7 |

3 个 (part, customer) 组合互不相同，SUM 即 SP。视图 **pc**（group by **p**art, **c**ustomer）有 **3** 行，即**视图大小为 3**。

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

c1：$4+7=11$；c2：3。视图 **c** 的大小为 **2** 行。SUM(SP) 也可换成 **AVG(SP), MAX(SP), MIN(SP), …** 等其他聚合函数。

**关键观察**：c 视图可以**直接由 pc 视图算出**（把 pc 中 customer = c1 的行相加，$4+7=11$），不需要回到原表 T。一般地，**分组属性更少（更粗）的视图可以由分组属性更多（更细）的视图算出**，这就是视图格中“边”的含义。

!!! note "前置知识：GROUP BY 与聚合函数"
    - `GROUP BY A, B`：A、B 取值相同的行归为一组，每组输出一行；`SUM` 求和、`COUNT` 计数（行数）、`AVG` 平均、`MAX` / `MIN` 最值。
    - **视图大小 (view size)** = 结果行数 = 不同分组值组合的个数；没有 GROUP BY 时只有 **1 行**（格最底层的 “none 1”）。

!!! tip "考点：哪些聚合能从更细的视图“上卷”得到（2019 Final Q8(a)、往年 HW3 Q7、2026 HW3 Q1）"
    题型：表 T(part, supplier, customer, price)，物化了按 (part, customer) 的 SUM (Q1)、COUNT (Q3)、AVG (Q5 或 Q6)，问能否推出别的查询及最小访问代价。判断规则：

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

### 视图格 (Lattice) 与各视图大小 { #s9 }

![L12 Slide 9](../assets/slides/L12/s009.jpg){ .slide loading=lazy }

三个维度 p（part）、s（supplier）、c（customer）的所有 group-by 组合共 $2^3=8$ 个视图，画成**格 (lattice)**，节点旁是视图大小（行数）：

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

**边**连接相差一个属性的两个视图，上面的可以算出下面的：

| 视图 | 直接父节点（可直接由它们算出） | 全部祖先（都能算出它） |
|---|---|---|
| pc, ps, sc | psc | psc |
| p | pc, ps | pc, ps, psc |
| s | ps, sc | ps, sc, psc |
| c | pc, sc | pc, sc, psc |
| none | p, s, c | 其余全部 7 个 |

最顶上的 **psc 是最细的视图（top view）**，所有视图都能由它算出，它本身不能由任何别的视图算出。沿边往下大小只减不增（如 $6\text{M}\ge4\text{M}\ge0.2\text{M}\ge1$）。

!!! note "前置知识：偏序、格、祖先与后代"
    - $u\preceq v$ 表示“视图 $u$ 能由视图 $v$ 算出”，等价于 **$u$ 的分组属性集合 $\subseteq$ $v$ 的分组属性集合**（如 p $\preceq$ pc）。这是偏序；8 个子集按包含关系排成**格 (lattice)**，与 L02 的项集格结构相同。
    - **祖先 (ancestor)**：能算出我的视图（包括我自己）。**后代 (descendant)**：我能算出的视图（包括我自己）。例如 ps 的后代是 ps、p、s、none。
    - 回答某视图上的查询只能读它的某个**已物化祖先**，读的越小越快。

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### 情形一：物化全部视图 { #s10 }

![L12 Slide 10](../assets/slides/L12/s010.jpg){ .slide loading=lazy }

**Suppose we materialize all views. This wastes a lot of space.** 查询哪个视图就直接读它本身：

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

（再加 none 的 1 行），超过原表的 6M。$d$ 个维度有 $2^d$ 个视图，全物化根本存不下。

---

### ✍️ 练习 · 历年作业 HW3 Q5 · 物化视图的优点与缺点 { #PHW3-Q5 }

<span class="src src-hwpast">历年作业 HW3 Q5</span> <span class="ans ans-official">有官方解答</span> 知识点：[为什么需要数据仓库：预计算结果](#s3)、[优点：查询响应快](#s4)、[情形一：物化全部视图](#s10)

!!! question "题目（原文）"
    (a) Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?

??? success "分步解析与答案"
    **思路**：物化 = 把 GROUP BY 查询结果事先算好存到磁盘上，优缺点都从这一点推出。官方答案各给两条。

    **Step 1：优点 (Advantages)**

    1. **We have a shorter query time.** 直接读存好的结果，不用扫描原始大表再聚合（如 ps 只要 0.8M，而不是 6M）。
    2. **It is easier for the users to perform data analysis.** 物化视图里存的就是汇总好的数据，可直接在其上分析。

    **Step 2：缺点 (Disadvantages)**

    1. **It requires additional storage.** 每个物化视图都占额外空间（*Suppose we materialize all views. This wastes a lot of space.*）。
    2. **Updates over original data require to update the materialized views.** 原始表更新后物化视图要同步更新（维护代价）。课件没写，但官方答案要求写出。

    **最终答案**：优点：查询更快；用户更容易做数据分析。缺点：需要额外存储；原始数据更新时物化视图也必须更新。

    **考场标准答法（English）**

    > **Advantages:** (1) We have a shorter query time. (2) It is easier for the users to perform data analysis.
    >
    > **Disadvantages:** (1) It requires additional storage. (2) Updates over original data require to update the materialized views.

!!! warning "易错点"
    官方答案两点优点、两点缺点都要写；“更新维护代价”不在课件上，最容易漏。

### 情形二：只物化顶层视图 { #s11 }

![L12 Slide 11](../assets/slides/L12/s011.jpg){ .slide loading=lazy }

**Suppose we materialize the top view only.** 只物化 psc，任何查询都只能读 psc，代价都是 6M：

| 查询的视图 | 访问代价 | 括号里的对比 |
|---|---|---|
| pc | 6M | (not 4M) |
| ps | 6M | (not 0.8M) |
| sc | 6M | (not 2M) |
| p | 6M | (not 0.2M) |
| s | 6M | (not 0.01M) |
| c | 6M | (not 0.1M) |

**这是比较的基准**：后面的 Gain 都相对于“只物化 top view”计算。六个视图代价合计 $6\times6=36\text{M}$。

!!! warning "易错点"
    top view **必须**物化：它不能由任何其他视图算出，不存它就有查询无法回答。所以 top view 总在集合里，不占 $k$ 的名额。

---

### 情形三：物化顶层视图 + ps { #s12 }

![L12 Slide 12](../assets/slides/L12/s012.jpg){ .slide loading=lazy }

**Suppose we materialize the top view and the view for “ps” only.** 每个视图都读“**能算出它的、已物化的、最小的**”那个视图：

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

<span class="src src-hw26">2026 HW3 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[例子：表 T（零件–供应商–客户–售价）](#s6)、[GROUP BY 聚合查询与视图大小](#s8)、[视图格 (Lattice) 与各视图大小](#s9)、[情形一：物化全部视图](#s10)、[情形二：只物化顶层视图](#s11)、[情形三：物化顶层视图 + ps](#s12)

同类真题：[历年 Final 2019 Q8(a)](../papers/final-2019.md#q8a)（10GB 表、1GB 视图）。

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
    **思路**：把 7 个查询翻译成视图格里的视图，对每个目标查询问：① **分组属性够不够**（目标分组属性 ⊆ 已物化视图的分组属性）；② **聚合值够不够**（能否由已存的聚合值算出）。访问代价 = **读取的物化视图大小之和**。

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

    题干 *We know that we can find the answer of Q2 from the answer of Q1 only in class*：每个 part 的总价 = 把 Q1 中同一 part 在所有 customer 上的 SUM 相加。

    **Step 1：(a) Q4 —— 是 (Yes)，只用 Q3，代价 4GB**

    Q4 的分组属性 {part} ⊆ Q3 的 {part, customer}，而 COUNT 可以往上卷：

    $$
    Q_4(p)=\sum_{c} Q_3(p,c)
    $$

    每条记录恰好属于一个 (p, c) 组，计数相加即可，只读 Q3（4GB）。Q1（总价）和 Q6（均价）都给不出记录数，所以唯一的是 Q3。

    官方解答原文：

    > Yes. This could be obtained from the answer of Q3 only. The total access cost is 4GB only (the minimum access cost).
    > For each part p, we count the total number of records (denoted by C) in the answer of Q3 and insert a record (p, C) into the answer of Q4.

    注意是把 Q3 中 part = p 的各行**存的计数值相加**，不是数 Q3 有几行。

    **Step 2：(b) Q5 —— 否 (No)，只能用原表 T，代价 20GB**

    Q5 按 **supplier** 分组，而 Q1、Q3、Q6 都按 (part, customer) 分组，supplier 已被聚合掉（格中 s 不在 pc 下方），只能扫描原表：

    > No. This could be obtained from the original table. The total access cost is 20GB only (the minimum access cost).
    > For each supplier s, we count the total number of records (denoted by C) in the original table and insert a record (s, C) into the answer of Q5.

    再读任何 4GB 视图只会增加代价，最小代价 20GB。

    **Step 3：(c) Q7 —— 否 (No)，需要 Q3 + Q6，代价 8GB**

    AVG 不能直接往上卷：只有 Q6 缺权重（两组均价 10 和 30，计数 (1, 3) 时 part 均价 25，(3, 1) 时 15，Q6 内容却一样）；只有 Q1 缺记录数；只有 Q3 缺价格。所以要两个 4GB 视图，代价 $4+4=8$GB（远小于原表 20GB）。官方选 Q3 + Q6，做**加权平均**：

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

    注：伪代码最后一行原文写 “answer of Q6”，应为 **Q7**。

    也可用 **Q1 (SUM) + Q3 (COUNT)**：$Q_7(p)=\sum_c S_{p,c}/\sum_c C_{p,c}$，同样 8GB。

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
    - **(a) 加计数值，不是数行数**：数 Q3 里 part = p 的行数得到的是该零件的不同客户数。
    - **(b) supplier 已被聚合掉**，任何按 (part, customer) 分组的视图组合都不行，只能读 20GB 原表。
    - **(c) AVG 不能直接平均**，必须用记录数加权。

### Gain 的定义与选择性物化问题 { #s13 }

![L12 Slide 13](../assets/slides/L12/s013.jpg){ .slide loading=lazy }

Gain = 各视图访问代价**下降了多少**（相对于只物化 top）：

| 视图 | 只物化 top 时 | 物化 top + ps 后 | Gain |
|---|---|---|---|
| pc | 6M | 6M | 0 |
| ps | 6M | 0.8M | 5.2M |
| sc | 6M | 6M | 0 |
| p | 6M | 0.8M | 5.2M |
| s | 6M | 0.8M | 5.2M |
| c | 6M | 6M | 0 |
| none | — | — | **不计入** |

$$
\text{Gain}(\{\text{view for ps},\ \text{top view}\},\{\text{top view}\})=5.2\times3=15.6
$$

（单位 M。）三个视图各省 5.2M，等于上一页的 $36-20.4$。

本章核心问题：

> **Selective Materialization Problem**：We can select a set $V$ of $k$ views such that $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})$ is maximized.

即选 $k$ 个视图（top view 之外的），连同 top view 一起物化，使相对于“只物化 top view”的总代价下降最多。

**Gain 的一般定义**：设 $S\subseteq S'$ 是两个物化集合，

$$
\text{Gain}(S',S)=\sum_{u}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)
$$

求和范围是格中所有视图 $u$，**按课件约定不计 none**；top view 的 Gain 恒为 0。

!!! tip "考点"
    - 英文定义：*Gain(S', S) is the total reduction of the query (access) cost over all views when we materialize the views in S' instead of S. The cost of answering a query on view u is the size of the smallest materialized view from which u can be computed.*
    - *Selective Materialization Problem: select a set V of k views such that Gain(V ∪ {top view}, {top view}) is maximized.*
    - **不计 none**：课件与历年题（2020 Final Q4 明确写 “Assume that we do not consider ‘none 1’”）都不计；题目没说明时按此约定，并在答案写 *(we do not consider the view “none”)*。若计入 none，本页结果会变成 $5.2\times4=20.8$。

!!! warning "易错点"
    - Gain 是**所有受影响视图的代价下降之和**，不是被物化视图自己省了多少。物化 ps 不只让 ps 变快，还让它的后代 p、s 变快。
    - 后代的新代价要和它**原来的代价**比较，只在变小时才有 Gain（这一点在贪心第二轮非常关键）。

---

### ✍️ 练习 · 2026 课堂练习 (30 Oct) Ex.8 Q1 · 数据立方体：物化 sc（及 ps）的 Gain { #EX26-30Oct-3 }

<span class="src src-ex26">2026 课堂练习 (30 Oct)</span> <span class="ans ans-official">有官方解答</span> 知识点：[视图格 (Lattice) 与各视图大小](#s9)、[情形二：只物化顶层视图](#s11)、[情形三：物化顶层视图 + ps](#s12)、[Gain 的定义与选择性物化问题](#s13)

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
    **思路**：

    - 视图 $u$ 的访问代价 = 能算出 $u$ 的已物化视图（$u$ 自己及其祖先）中最小的大小。
    - $\text{Gain}(V_{after},V_{before})=\sum_{u}\big(\text{Cost}_{bef}(u)-\text{Cost}_{after}(u)\big)$，**不计 none**。
    - before 只物化 top view psc，所有视图的 Cost_bef 都是 6M。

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
    - **s 有两个已物化的祖先**（ps 0.8M、sc 2M），取更小的 0.8M，所以 s 的 Gain 是 5.2M 而不是 4M；(b) ≠ (a) + 15.6M（12 + 15.6 = 27.6 ≠ 23.6），s 的收益不能重复计算。
    - **不计 none**：若计入，(a) 变成 16M，(b) 变成 28.8M。

## NP-hardness { #sec-1-np-hardness }

### 选择性物化问题是 NP-hard 的 { #s15 }

![L12 Slide 15](../assets/slides/L12/s015.jpg){ .slide loading=lazy }

**Selective Materialization Problem is NP-hard.**

!!! note "前置知识：P、NP、NP-hard 与归约"
    - **决策问题 (decision problem)**：答案只有 yes / no。**P**：多项式时间内可**求解**。**NP**：yes 的证据可在多项式时间内**验证**。
    - **NP-hard**：至少和 NP 中最难的问题一样难（若它有多项式算法，则 P = NP）。**NP-complete**：属于 NP 且 NP-hard（如 SAT、Exact Cover by 3-Sets）。
    - **证明新问题 B 是 NP-hard**：取已知 NP-complete 问题 A，给出**多项式时间归约 (reduction)**，把 A 的任意实例变成 B 的实例，且 A 是 yes ⟺ B 是 yes。方向是 “**A 归约到 B**（A ≤ B）”，不要弄反。

---

### 决策版本：SMD { #s16 }

![L12 Slide 16](../assets/slides/L12/s016.jpg){ .slide loading=lazy }

定义**选择性物化决策问题 (Selective Materialization Decision Problem, SMD)**：

- 给定整数 $k$ 和实数 $J$，
- 问：能否找到 $k$ 个视图组成的集合 $V$，使 $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})\ge J$（**at least J**）？

结论：**SMD is NP-hard.**

**为什么用决策版本**：NP 理论针对 yes/no 问题。若能在多项式时间内求出最大 Gain $G^{*}$，判断 $G^{*}\ge J$ 就能回答 SMD；所以优化版本至少和 SMD 一样难，也是 NP-hard。

!!! tip "考点"
    英文要点：*The optimization problem is at least as hard as its decision version: if we could find the maximum gain in polynomial time, we could answer SMD by comparing the maximum gain with J. Since SMD is NP-hard, the Selective Materialization Problem is NP-hard.*

---

### 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

已知 NP-complete 问题 **三元集合精确覆盖 (Exact Cover by 3-Sets, XC)**：

- **Instance（输入）**：集合 $X$，有 $3q$ 个元素；集合族 $C$，其中每个成员都是 $X$ 的**3 元素子集**。
- **Question（问题）**：$C$ 是否包含 $X$ 的一个**精确覆盖 (exact cover)**？即是否存在子族 $C'\subseteq C$，使 $X$ 的**每个元素恰好出现在 $C'$ 的一个集合里**（不漏，也不重复）。

**推论**：因为每个三元组覆盖 3 个元素、互不重叠、要覆盖全部 $3q$ 个元素，所以精确覆盖 $C'$ 一定**恰好包含 $q$ 个三元组**。这正是下一页令 $k=q$ 的原因。

---

!!! quote "2026 课上老师补充（30 Oct）"
    板书一个 **Yes** 实例和一个 **No** 实例：

    **例 1**：$X=\{A,B,C,D,E,F\}$，$q=2$，$C=\{(A,B,C),(B,C,D),(D,E,F)\}$<br>
    → **Yes**：$C'=\{(A,B,C),(D,E,F)\}$，两个三元组不相交，合起来正好是 $X$。

    **例 2**：$X=\{A,B,C,D,E,F\}$，$C=\{(A,B,C),(B,C,D),(B,E,F)\}$<br>
    → **No**：三个三元组**都含 B**，挑两个 B 就重复，只挑一个覆盖不了 6 个元素。

    精确覆盖一定恰好用 $q$ 个**两两不相交**的三元组。例 1 就是 [归约的例子](#s19) 归约用的实例。

    **英文表述**：*An exact cover is a subcollection C' ⊆ C such that every element of X occurs in exactly one set of C'.*

### 归约：把 XC 转换成 SMD { #s18 }

![L12 Slide 18](../assets/slides/L12/s018.jpg){ .slide loading=lazy }

**Problem XC can be transformed to Problem SMD**。给定任意 XC 实例 $(X,C)$，构造一个“视图格”：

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

!!! example "两个方向的证明"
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

!!! tip "考点"
    - 能复述构造：*Create a root node of size 200, a bottom node of size 1, a node Nx of size 50 for each element x (connected to the bottom node), a node Na of size 100 for each 3-set a = (x, y, z) in C (connected to the root, Nx, Ny and Nz). Set k = q and J = 400q.*
    - 能解释 400 从哪来：*each selected Na saves 100 for itself and 100 for each of its 3 element nodes.*

---

### 归约的例子 { #s19 }

![L12 Slide 19](../assets/slides/L12/s019.jpg){ .slide loading=lazy }

实例：$X=\{A,B,C,D,E,F\}$，**q = 2**；$C=\{(A,B,C),(B,C,D),(D,E,F)\}$。构造出的图（B、C、D 各有两个父节点）：

| 节点 | 层 | size | 向下连到 |
|---|---|---|---|
| root | 1 | 200 | $N_{ABC}$、$N_{BCD}$、$N_{DEF}$ |
| $N_{ABC}$ | 2 | 100 | A、B、C |
| $N_{BCD}$ | 2 | 100 | B、C、D |
| $N_{DEF}$ | 2 | 100 | D、E、F |
| A、B、C、D、E、F（6 个元素节点） | 3 | 各 50 | bottom |
| bottom | 4 | 1 | — |

参数：**k = 2**，**J = 400×2 = 800**。

**手算核对：只选两个三元组节点时的 Gain**

| 选择 $V$ | 三元组节点自身 | 被覆盖的元素 | 元素节点 Gain | 总 Gain | $\ge800$？ |
|---|---|---|---|---|---|
| $\{N_{ABC},N_{DEF}\}$ | $2\times100=200$ | A,B,C,D,E,F（6 个） | $6\times100=600$ | **800** | 是 |
| $\{N_{ABC},N_{BCD}\}$ | 200 | A,B,C,D（4 个） | 400 | 600 | 否 |
| $\{N_{BCD},N_{DEF}\}$ | 200 | B,C,D,E,F（5 个） | 500 | 700 | 否 |

其他选法（含元素节点）更差，例如 $\{N_{ABC},N_E\}$：$100+300+150=550$。只有对应精确覆盖 $\{(A,B,C),(D,E,F)\}$ 的选法达到 $J=800$，与 XC 的答案 yes 一致。

---

### 结论：SMD 是 NP-hard { #s20 }

![L12 Slide 20](../assets/slides/L12/s020.jpg){ .slide loading=lazy }

- **It is easy to verify that solving the problem SMD is equal to solving problem XC.**（两个方向见 [归约：把 XC 转换成 SMD](#s18) 的证明。）
- **Problem SMD is NP-hard.**

**推理链**：XC 是 NP-complete → XC 可在多项式时间内归约到 SMD → SMD 是 NP-hard → 优化版本（Selective Materialization Problem）也是 NP-hard（[决策版本：SMD](#s16)）。

!!! tip "考点"
    简答题可能问 “Why do we use a greedy algorithm for view selection?” 标准答法：*Because the selective materialization problem is NP-hard (proved by a reduction from Exact Cover by 3-Sets), there is unlikely to be a polynomial-time exact algorithm, so we use a greedy heuristic, whose gain is guaranteed to be at least 63% of the optimal gain.*

---

## 贪心算法 { #sec-1-greedy-algorithm }

### 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L12 Slide 22](../assets/slides/L12/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L12 Slide 21](../assets/slides/L12/s021.jpg){ .slide loading=lazy }

第 21 页与 [视图格 (Lattice) 与各视图大小](#s9) 相同；第 22 页唯一的变化是 **pc 的大小从 4M 改成了 6M**。从 [手算第 1 轮：只物化 psc 时各视图的 benefit](#s26) 开始的贪心手算例子中，**pc = 6M，sc 也 = 6M**，其余不变：

| 视图 | psc | pc | ps | sc | p | s | c | none |
|---|---|---|---|---|---|---|---|---|
| 第 9 页原大小 | 6M | 4M | 0.8M | 2M | 0.2M | 0.01M | 0.1M | 1 |
| 第 26 页起的大小 | 6M | **6M** | 0.8M | **6M** | 0.2M | 0.01M | 0.1M | 1 |

!!! warning "易错点"
    做贪心例子时一定要用**修改后**的大小（pc = sc = 6M）。误用 4M、2M 结果会不同（见下文“变式”）。

---

!!! quote "2026 课上老师补充（30 Oct）"
    为什么 pc 从 4M 变成 6M：**functional dependency**（函数依赖）$\{p, c\}\rightarrow s$，attributes p and c can uniquely determine attribute s（(p, c) 是 **key of this table**）。

    - 知道零件 p 和客户 c，供应商 s 就**唯一确定**。于是不同 (p, c) 组合数 = 不同 (p, s, c) 组合数，视图 pc 和 top view psc 一样大，都是 **6M**。
    - 后果：物化 pc 毫无好处，*Benefit from pc = 6M − 6M = 0*。

    **英文表述**：*Since {p, c} → s (p and c uniquely determine s), grouping by (p, c) gives the same number of rows as grouping by (p, s, c). Thus the view pc has the same size as the top view psc (6M), and materializing pc gives no benefit.*

### 贪心算法：benefit 的定义 { #s24 }

![L12 Slide 24](../assets/slides/L12/s024.jpg){ .slide loading=lazy }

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

若所有受益后代的当前代价相同（都等于 $c_0$），可写成

$$
B(v,S)=(c_0-\lvert v\rvert)\times(\text{受益视图个数})
$$

（如 “5.2 × 3”）。若当前代价不同，就要**分组相加**（如 “21 × 101 + 20 × 1”）。

**一个重要恒等式**：Gain 可以“分段相加”。对 $S_0\subseteq S_1\subseteq S_2$，

$$
\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)
$$

（中间项 $\operatorname{cost}(u,S_1)$ 一加一减抵消。）所以贪心最终的总 Gain = 每一轮被选中视图的 benefit 之和（如 “15.6 + 5.9 = 21.5”）。

!!! tip "考点：2022 Final Q6（Gain 的性质，25 分）"
    该题用的就是这里的定义，判断三个命题：

    - (a) $\text{Gain}(V\cup\{\text{top}\},\{\text{top}\})\ge\text{Gain}(V\cup\{\text{top},A\},\{\text{top},A\})$：**Yes**。已经物化了 A，一些视图的代价已经降低，再物化 V 能降的就更少。
    - (b) 父视图 P 的 Gain 一定 $\ge$ 子视图 C 的 Gain 吗？**No**。反例：父视图和 top view 一样大时，物化它的 Gain 为 0。本章例子就有：pc 6M 的 benefit 是 0，而它的子视图 p 有 5.8M（[手算第 1 轮：只物化 psc 时各视图的 benefit](#s29)）。
    - (c) $S\subseteq T$ 时，$x$ 加到 $S$ 上的边际收益 $\ge$ 加到 $T$ 上的边际收益：**Yes**。这叫**次模性 / 边际收益递减 (submodularity, diminishing returns)**：已选的越多，新加一个视图的额外收益越小。

    英文答法要点：*Gain(S ∪ {x}, S) ≥ Gain(T ∪ {x}, T) for S ⊆ T, because the views in T \ S may already reduce the cost of some descendants of x, so x can reduce less.*

---

### 贪心算法伪代码 { #s25 }

![L12 Slide 25](../assets/slides/L12/s025.jpg){ .slide loading=lazy }

```text
S ← {top view};
For i = 1 to k do
    Select that view v not in S such that B(v, S) is maximized;
    S ← S ∪ {v}
Resulting S is the greedy selection
```

初始只物化 top view（必须物化）。每轮在**还没被选**的视图中计算 $B(v,S)$，挑最大的加入 $S$，**更新各视图的当前代价**后进入下一轮。贪心每步只做当前最好的选择、不反悔，**不保证全局最优**（反例见 [反例：第 1 轮，贪心选了 c](#s40)）。

!!! warning "易错点"
    - 每一轮都必须**按当前的 $S$ 重新计算**所有候选的 benefit，不能沿用上一轮的数。
    - 出现平局 (tie) 时，课件和历年答案通常取表中靠前的那个。考试时写明 *tie, we pick … arbitrarily*，并注意平局可能影响后续结果。

---

### 手算第 1 轮：只物化 psc 时各视图的 benefit { #s26 }
<span id="s27"></span><span id="s28"></span><span id="s29"></span><span id="s30"></span><span id="s31"></span>

![L12 Slide 31](../assets/slides/L12/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 26–30 页原图（逐步展示）"
    ![L12 Slide 26](../assets/slides/L12/s026.jpg){ .slide loading=lazy }
    ![L12 Slide 27](../assets/slides/L12/s027.jpg){ .slide loading=lazy }
    ![L12 Slide 28](../assets/slides/L12/s028.jpg){ .slide loading=lazy }
    ![L12 Slide 29](../assets/slides/L12/s029.jpg){ .slide loading=lazy }
    ![L12 Slide 30](../assets/slides/L12/s030.jpg){ .slide loading=lazy }

**设定**：格的大小用修改后的数值（psc 6M, pc 6M, ps 0.8M, sc 6M, p 0.2M, s 0.01M, c 0.1M, none 1），**k = 2**，不计 none。第 1 轮 $S=\{psc\}$，所有视图当前代价都是 6M。

**第 1 轮汇总**：

| 候选 $v$ | 受益视图（不含 none） | 每个省 | $B(v,\{psc\})$ |
|---|---|---|---|
| pc | pc, p, c | $6-6=0$ | $0\times3=0$ |
| ps | ps, p, s | $6-0.8=5.2$ | $5.2\times3=$ **15.6** |
| sc | sc, s, c | $6-6=0$ | $0\times3=0$ |
| p | p | $6-0.2=5.8$ | $5.8\times1=5.8$ |
| s | s | $6-0.01=5.99$ | $5.99\times1=5.99$ |
| c | c | $6-0.1=5.9$ | $5.9\times1=5.9$ |

最大值是 **ps 的 15.6**，第 1 轮选 **ps**，$S=\{psc,ps\}$。

benefit = “每个省多少” × “帮了几个”：p、s、c 自己很小但只帮自己；ps 能同时帮 ps、p、s 三个。

!!! warning "易错点"
    乘的个数是 **$v$ 的后代个数（含 $v$ 自己，不含 none）**；只有所有受益视图当前代价相同时才能直接乘（第 1 轮）。若计入 none，ps 会变成 $5.2\times4=20.8$，与课件约定不符。

---

### 手算第 2 轮：已物化 psc 与 ps，最终选出 ps 与 c { #s32 }
<span id="s33"></span><span id="s34"></span><span id="s35"></span><span id="s36"></span><span id="s37"></span>

![L12 Slide 37](../assets/slides/L12/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 32–36 页原图（逐步展示）"
    ![L12 Slide 32](../assets/slides/L12/s032.jpg){ .slide loading=lazy }
    ![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }
    ![L12 Slide 34](../assets/slides/L12/s034.jpg){ .slide loading=lazy }
    ![L12 Slide 35](../assets/slides/L12/s035.jpg){ .slide loading=lazy }
    ![L12 Slide 36](../assets/slides/L12/s036.jpg){ .slide loading=lazy }

**设定**：第 1 轮选了 ps，$S=\{psc,ps\}$，**先更新各视图的当前代价**：

| 视图 | pc | ps | sc | p | s | c |
|---|---|---|---|---|---|---|
| 当前代价 | 6M | 0.8M | 6M | 0.8M（来自 ps） | 0.8M（来自 ps） | 6M |

**第 2 轮汇总**（p、s 已由 ps 以 0.8M 服务，pc / sc 帮不上它们；c 不能由 ps 算出，仍是 6M）：

| 候选 $v$ | 受益视图 | 计算 | $B(v,\{psc,ps\})$ |
|---|---|---|---|
| pc | pc、c（p 已更便宜） | $(6-6)\times2$ | 0 |
| ps | — | 已选 | — |
| sc | sc、c（s 已更便宜） | $(6-6)\times2$ | 0 |
| p | p | $0.8-0.2$ | 0.6 |
| s | s | $0.8-0.01$ | 0.79 |
| c | c | $6-0.1$ | **5.9** |

最大是 **c 的 5.9**，第 2 轮选 **c**。**Two views to be materialized are 1. ps 2. c**：

$$
V=\{ps,c\},\quad\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})=15.6+5.9=21.5
$$

**用最终代价直接验算 Gain**：$S=\{psc,ps,c\}$ 时，pc 6、ps 0.8、sc 6、p 0.8、s 0.8、c 0.1，合计 $14.5\text{M}$；只物化 top 时合计 36M，所以 Gain $=36-14.5=21.5\text{M}$。与 $15.6+5.9$ 一致 ✓。

**这个例子里贪心是最优的吗？** 枚举所有两两组合（不计 none）：$\{ps,c\}=21.5$，$\{ps,s\}=5.2+5.2+5.99=16.39$，$\{ps,p\}=5.2+5.8+5.2=16.2$，$\{s,c\}=11.89$，$\{p,s\}=11.79$，$\{p,c\}=11.7$，含 pc 或 sc 的组合不超过另一个视图单独的 benefit。所以 21.5 就是最优，本例贪心恰好最优。贪心不最优的例子见 [反例：第 1 轮，贪心选了 c](#s40)。

!!! example "变式练习：如果用第 9 页的原始大小（pc 4M, sc 2M）会怎样？"
    **第 1 轮**（$S=\{psc\}$）：pc $(6-4)\times3=6$；ps 15.6；sc $(6-2)\times3=12$；p 5.8；s 5.99；c 5.9。选 **ps**（15.6）。

    **第 2 轮**（$S=\{psc,ps\}$，当前 p、s 为 0.8，其余 6）：

    - pc：pc $6\to4$ 省 2，c $6\to4$ 省 2，p 已是 0.8 不受益，共 $2\times2=4$；
    - sc：sc $6\to2$ 省 4，c $6\to2$ 省 4，s 不受益，共 $4\times2=8$；
    - p 0.6；s 0.79；c 5.9。

    选 **sc**（8）。结果 $\{ps,sc\}$，总 Gain $=15.6+8=23.6\text{M}$，正好等于 [Gain 的定义与选择性物化问题](#s13) 中 EX08 Q1(b) 的答案。可见数据一变结果就不同，**考试一定用题目给的大小**。

!!! tip "考点（2020 Final Q4、EX08 Q2 的标准答题格式）"
    题目一般要求 *“Please show all steps (e.g., a table showing the benefit of each view for each possible view selection).”* 答题时：

    1. 画一张表：行 = 候选视图，列 = 1st choice、2nd choice、…；
    2. 每格写出 “(当前代价 − 视图大小) × 受益个数 = 值”；当前代价不同时写成分段和（如 “60 + 10”）；
    3. 每列圈出最大值，已选视图在后续列留空或写 “—”；
    4. 最后写 *The views selected by the greedy algorithm are …*，可以顺带给出总 Gain。

!!! warning "易错点"
    - 第 2 轮最常见的错误：忘了 p、s 已经降到 0.8M，仍用 6M 去减，算出 p = 5.8、s = 5.99。
    - pc、sc 第 2 轮是 “× 2” 而不是 “× 3”：p（或 s）已不受益。

---

### ✍️ 练习 · 2026 课堂练习 (4 Nov) Ex.8 Q2 · 贪心算法选 3 个视图物化 { #EX26-4Nov-1 }

<span class="src src-ex26">2026 课堂练习 (4 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[贪心算法：benefit 的定义](#s24)、[贪心算法伪代码](#s25)、[手算第 1 轮：只物化 psc 时各视图的 benefit](#s26)

同类真题（不同的格、选 4 个视图）：[历年 Final 2020 Q4](../papers/final-2020.md#q4)。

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

??? success "分步解析与答案"
    **思路**：$S\leftarrow\{a\}$，重复 $k=3$ 次，每次选 $B(v,S)$ 最大的 $v\notin S$ 加入 $S$。$v$ 只对自己及后代 $u$（不计 none）中**当前代价大于 $\lvert v\rvert$** 的视图有收益，收益 = 当前代价 − $\lvert v\rvert$。

    各视图“自己 + 后代”（不含 none）：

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

    **官方答案汇总表**（圈出每轮被选中的那个）：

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

    总 Gain = $250+70+60=380$（核对：物化 {a, b, f, d} 后各视图代价为 b 50, c 100, d 20, e 50, f 40, g 20, h 40，相对全部 100 的节省为 $50+0+80+50+60+80+60=380$）。

    **考场标准答法（English）**

    > Initially S = {a}. In each iteration we select the view v not in S with the greatest benefit B(v, S) = Gain(S ∪ {v}, S).
    > 1st choice: B(b) = 50×5 = 250, B(c) = 25×5 = 125, B(d) = 80×2 = 160, B(e) = 70×3 = 210, B(f) = 60×2 = 120, B(g) = 99, B(h) = 90. Select b.
    > 2nd choice: B(c) = 25×2 = 50, B(d) = 30×2 = 60, B(e) = 20×3 = 60, B(f) = 60 + 10 = 70, B(g) = 49, B(h) = 40. Select f.
    > 3rd choice: B(c) = 25, B(d) = 30×2 = 60, B(e) = 20 + 20 + 10 = 50, B(g) = 49, B(h) = 30. Select d.
    > The resulting views are b, f and d.

!!! warning "易错点"
    - **第 2 轮 f 不是 $60\times2=120$**：h 已经能从 b（50）读取，改从 f（40）读只省 10，所以是 $60+10=70$。只有当新视图比后代的**当前**代价更小时才有收益。
    - **第 3 轮 e 只有 50**：h 现在的代价是 40（来自 f），从 e（30）读只省 10。

### ✍️ 练习 · 历年作业 HW3 Q6 · 存储预算 X 与查询概率 p(v) 下的视图选择 { #PHW3-Q6 }

<span class="src src-hwpast">历年作业 HW3 Q6</span> <span class="ans ans-official">有官方解答</span> 知识点：[Gain 的定义与选择性物化问题](#s13)、[选择性物化问题是 NP-hard 的](#s15)、[贪心算法：benefit 的定义](#s24)、[贪心算法伪代码](#s25)、[手算第 1 轮：只物化 psc 时各视图的 benefit](#s26)

!!! question "题目（原文）"
    In the view materialization method discussed in class, there are two implicit assumptions.

    - The first assumption is that the objective is to find the fixed *number* of views for materialization. However, in general, different views are of different sizes and the same number of views may not occupy the same amount of storage. In a more realistic problem setting, we are given available memory of fixed *size* X.
    - The second assumption is that the probability that each possible view is queried is equal. However, in general, the probability that each possible view is queried is not equal.

    In order to relax the above two assumptions, we assume that we are given available memory of fixed size X and the probability that each view v is queried denoted by p(v). Please propose a solution for this problem setting.

??? success "分步解析与答案"
    **思路**：课上贪心有两个隐含假设：① 选**固定个数** $k$ 个视图；② 各视图被查询的**概率相同**。本题放宽为：① 存储空间上限 **X**；② 视图 $v$ 被查询的概率 $p(v)$。官方解法改两处：

    | 课上版本 | 本题要改成 |
    |---|---|
    | 每个受影响的视图权重相同 | 按查询概率 $p(v')$ 加权 |
    | 每轮选 $B(v,S)$ 最大 | 每轮选**单位空间的收益** $B(v,S)/C(v)$ 最大，且放得下 |
    | 选够 $k$ 个停止 | 剩余空间放不下任何视图时停止 |

    **Step 1：用概率加权的 benefit**

    官方定义：$A(v,S)$ = 把 $v$ 加入 $S$ 后，收益受 $v$ 影响的那些视图（$v$ 自己及其后代）的集合；$p(v)$ = 视图 $v$ 被查询的概率。

    原定义（课上，如 “5.2 × 3”）：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\lvert A(v,S)\rvert
    $$

    新定义：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\sum_{v'\in A(v,S)}p(v')
    $$

    原来每个受益视图算 1 份，现在算 $p(v')$ 份，$B$ 即期望意义上“平均每次查询省下的代价”；所有 $p$ 相等时选择结果不变。受益视图原代价不同时（如 f 的 “60 + 10”），逐个算节省量再乘各自的 $p(v')$ 相加。

    **Step 2：按“单位空间收益”贪心**

    令 $C(v)$ = 视图 $v$ 的代价（行数，即所占空间）。空间有限时大视图“性价比”未必高，启发式改为**单位空间收益** $B(v,S)/C(v)$ 最大。官方算法：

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

    top view 必须先物化，所以一开始就从 X 扣掉它的大小。候选 $v$ 是**还没被选入 S** 的视图（官方伪代码印作 “v ∈ S”，考场写 v ∉ S）。每选一个就扣掉 $C(v)$，直到没有放得下的视图。

    !!! example "示例：为什么要除以 C(v)"
        [手算第 1 轮：只物化 psc 时各视图的 benefit](#s26) 的格，查询概率相等，第 1 轮：

        | 视图 | $B(v,S)$ | $C(v)$ | $B/C$ |
        |---|---|---|---|
        | ps | 15.6 | 0.8 | 19.5 |
        | p | 5.8 | 0.2 | 29 |
        | s | 5.99 | 0.01 | 599 |
        | c | 5.9 | 0.1 | 59 |
        | pc, sc | 0 | 6 | 0 |

        原版先选 ps（$B$ 最大），按单位空间收益先选 s（只占 0.01M，省 5.99M）。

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
    两处修改（概率加权 + 单位空间收益）都要写；别忘了**先扣除 top view 的空间**，每轮只考虑 $C(v)\le X$ 的视图。

## 贪心算法的性能分析 { #sec-1-greedy-performance }

### 反例：第 1 轮，贪心选了 c { #s40 }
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
- 第 3 层：四组节点，每组 **20 个**，每个大小都是 **97**：
    - $p_1,\dots,p_{20}$：只连 b；
    - $q_1,\dots,q_{20}$：**同时**连 b 和 c；
    - $r_1,\dots,r_{20}$：**同时**连 c 和 d；
    - $s_1,\dots,s_{20}$：只连 d。
- 所有第 3 层节点连到底部 **none 1**。

于是：b 的后代（不含 none）= b + 20 个 p + 20 个 q = **41 个**；c 的后代 = c + 20 q + 20 r = 41 个；d 的后代 = d + 20 r + 20 s = 41 个。

**第 1 轮汇总**（$S=\{a\}$，所有视图当前代价 200）：

| 候选 | 计算 | benefit |
|---|---|---|
| b | $41\times(200-100)$ | 4100 |
| c | $41\times(200-99)$ | **4141** |
| d | $41\times(200-100)$ | 4100 |
| 任一 $p_i,q_i,r_i,s_i$ | $1\times(200-97)$ | 103 |

贪心第 1 轮选 **c**（4141 最大，只比 b、d 多 41）。

**为什么这样构造**：c 只比 b、d 小一点（99 vs 100），第一步“稍好”被贪心选中；但 c 的后代（q、r）同时也是 b 和 d 的后代，选了 c 之后 b、d 能帮的只剩一半。

---

### 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L12 Slide 44](../assets/slides/L12/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L12 Slide 43](../assets/slides/L12/s043.jpg){ .slide loading=lazy }

**设定**：$S=\{a,c\}$，当前代价：c、$q_1$–$q_{20}$、$r_1$–$r_{20}$ 都是 **99**；b、d、p 组、s 组仍是 **200**。q 组当前 99 < 100，b 帮不上；r 组同理 d 帮不上。贪心结果：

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

### 最优解：b 与 d，Gain = 8200 { #s45 }

![L12 Slide 45](../assets/slides/L12/s045.jpg){ .slide loading=lazy }

对比**最优解**：假设**第一步选 b**（不是贪心的选择），$S=\{a,b\}$，第 2 轮重新计算：

- **c**：c 自己 $200\to99$，省 101；r 组 20 个 $200\to99$，各省 101；q 组当前已由 b 以 100 服务，$100\to99$ 只各省 **1**。所以

    $$
    B(c,\{a,b\})=21\times101+20\times1=2121+20=2141
    $$

- **d**：d、r 组、s 组都还是 200，全部 $200\to100$：$41\times100=$ **4100**。

所以先选 b 再选 d：

$$
\text{Optimal: }V=\{b,d\},\quad\text{Gain}=4100+4100=8200
$$

**验证 8200 确实最优**：b 和 d 的后代除 none 外**完全不重叠**（b 管 b、p、q；d 管 d、r、s），所以各拿满 $41\times100$。其他组合：$\{b,c\}$ 或 $\{c,d\}$ 都是 6241；“一个第 2 层节点 + 一个第 3 层节点”最多 $4141+103=4244$（例如 c 加某个 $p_i$）；两个第 3 层节点只有 $103+103=206$。所以最优就是 8200 ✓。

!!! warning "易错点"
    这里第 2 轮是在“**先选 b**”的假设下算的，不要把 2141 当成贪心第 2 轮的数。

---

### 贪心 / 最优 = 0.7611；下界 0.63 { #s46 }

![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

$$
\frac{\text{Greedy}}{\text{Optimal}}=\frac{6241}{8200}=0.7611
$$

- **If this ratio = 1, Greedy can give an optimal solution. If this ratio ≈ 0, Greedy may give a “bad” solution.**
- **It is proved that this ratio is at least 0.63.** 即对任何格、任何 $k$，贪心的 Gain 至少是最优 Gain 的 63%。

!!! note "前置知识：近似比"
    最大化问题中，若对**所有**输入都有 $\text{ALG}\ge\rho\cdot\text{OPT}$，称为 **$\rho$-近似算法**，$\rho\le1$ 叫**近似比 (approximation ratio)**。$1-1/e\approx0.632$ 即课件中的 0.63。

!!! info "0.63 从哪来（不要求证明）"
    选 $k$ 个视图时

    $$
    \frac{\text{Greedy}}{\text{Optimal}}\ge1-\Big(1-\frac{1}{k}\Big)^{k}\ge1-\frac{1}{e}\approx0.63
    $$

    $k=2$ 时下界为 $1-(1/2)^2=0.75$，本例 0.7611 已接近最坏情况；$k\to\infty$ 时趋于 $1-1/e$。证明依赖 Gain 的单调性与次模性（边际收益递减）。

!!! tip "考点"
    - 计算：给一个格，分别求贪心解和最优解，算比值（本例 $6241/8200\approx0.761$）。
    - 简答英文：*The greedy algorithm is not always optimal. For example, greedy picks c first (benefit 4141 > 4100) and gets a total gain of 6241, while the optimal choice {b, d} gives 8200; the ratio is 0.7611. However, it is proved that the gain of the greedy algorithm is always at least 0.63 (≈ 1 − 1/e) of the optimal gain.*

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
| Gain 例 | 原始格，物化 top + ps | Gain = 5.2 × 3 = 15.6M |
| 贪心手算 | pc = sc = 6M，k = 2 | 第 1 轮 ps（15.6），第 2 轮 c（5.9），V = {ps, c}，Gain = 21.5M（也是最优） |
| 贪心反例 | a 200；b 100, c 99, d 100；4 组 × 20 个 97；k = 2 | 贪心 {c, b}：4141 + 2100 = 6241；最优 {b, d}：8200；比值 0.7611 |

**5. NP-hardness 归约要点（XC → SMD）**

| 元素 | 构造 |
|---|---|
| root（第 1 层） | size 200 |
| 每个三元组 $a\in C$（第 2 层） | $N_a$ size 100，连 root 与它的 3 个元素节点 |
| 每个元素 $x\in X$（第 3 层） | $N_x$ size 50，连 bottom |
| bottom（第 4 层） | size 1 |
| 参数 | $k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100=400$） |

**6. 常见陷阱**

- **不计 none**（历年题写明 “do not consider none 1”）。
- 代价取**已物化**祖先中**最小**的那个，没物化的视图不能用。
- 每一轮都要**更新当前代价**、重新算 benefit。已被更小视图服务的后代不再受益，受益个数会变少（如 × 3 变 × 2，41 变 21），当前代价不同时要分段相加（如 21 × 101 + 20 × 1）。
- 贪心例子用的是**修改后**的大小（pc = sc = 6M）。
- 父视图不一定比子视图 benefit 大（pc 的 benefit 是 0，p 是 5.8）。
- AVG 不能直接平均，要用 COUNT 加权；被聚合掉的维度（如 supplier）只能回原表。
- 归约方向：**已知难题 XC 归约到新问题 SMD**，不是反过来。
- 0.63 是**下界**（保证），0.7611 只是**一个例子**的比值。
