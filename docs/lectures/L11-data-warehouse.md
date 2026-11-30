# L11 · 数据仓库 (Data Warehouse)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(a)](../papers/final-2019.md#q8a) · [2020 Q4](../papers/final-2020.md#q4) · [2022 Q6](../papers/final-2022.md#q6)

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### 数据仓库 = OLAP { #s2 }

![L11 Slide 2](../assets/slides/L11/s002.jpg){ .slide loading=lazy }

- 数据仓库 = **OLAP (Online Analytical Processing)**，用于数据分析。
- **视图 (view)**：查询的结果表。**物化视图 (materialized view)**：把结果预先算好**存到磁盘**，以后直接读。

英文表述：*A data warehouse, also called OLAP (Online Analytical Processing), is used by many corporations for data analysis. It pre-computes (materializes) the results of aggregate queries so that users get fast query response.*

---

### 为什么需要数据仓库：预计算结果 { #s3 }

![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }

- **无数据仓库**：查询直接在原始数据库上扫描汇总，**need to wait 1 day to 1 week**。
- **有数据仓库**：存 **pre-computed results**，查询直接读，响应快。
- 用空间换时间：多占存储，原始数据更新时要同步更新；需权衡**物化哪些**。

---

!!! quote "2026 课上老师补充（28 Oct）"
    板书：storage 中存“查询 → 预先存好的答案”对照表：

    | 查询 (query) | 查询内容 | 存好的答案 (answer) |
    |---|---|---|
    | $q_1$ | to extract a list of students living in UST | $a_1$: Raymond, Mary |
    | $q_2$ | to extract a list of students living in TKO | $a_2$: Chris, John |
    | ⋮ | ⋮ | ⋮ |
    | $q_{1000}$ | 〃（同类查询） | $a_{1000}$ |

    用户问 $q_1$ 时直接取出 $a_1$，不必在原始数据库上重跑查询。

    **英文表述**：*A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### 优点：查询响应快 { #s4 }

![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }

优点：**Fast Query Response**（结果已预计算）。完整优缺点（HW3 Q5）见下方练习。

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }

业务背景：**Parts are bought from suppliers and then sold to customers at a sale price SP**。表 **Table T**：

| part | supplier | customer | SP |
|---|---|---|---|
| p1 | s1 | c1 | 4 |
| p3 | s1 | c2 | 3 |
| p2 | s3 | c1 | 7 |
| … | … | … | … |

part、supplier、customer 是**维度 (dimension)**；SP 是**度量 (measure)**。原表约 6M 行。

!!! warning "易错点"
    考题常写 T(part, supplier, customer, **price**)，price 即 SP。题目给的表总大小（如 10GB、20GB）= 格中 top view 的大小。

---

### 数据立方体 (Data Cube) { #s7 }

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

表 T 画成三维 **data cube**（轴 part、customer、supplier）：**表中一行 = 立方体一个格子**，值为 SP；无交易的组合为空。

group by 某些维度 = 保留这些轴、其余轴求和压扁（如压扁 supplier 得视图 pc）。

---

### GROUP BY 聚合查询与视图大小 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

- 左：`group by part, customer` 求 `SUM(SP)`，得 3 行 → 视图 **pc** 大小为 **3**。
- 右：`group by customer`，c1 = $4+7=11$、c2 = 3 → 视图 **c** 大小为 **2**。
- SUM 也可换成 AVG、MAX、MIN 等。

**关键观察**：c 可**直接由 pc 算出**，无需回原表。一般地，**分组属性少（粗）的视图可由分组属性多（细）的视图算出**，即视图格中的边。

**视图大小 (view size)** = 结果行数（或存储量），不是聚合值大小；不分组时为 **1 行**（格底的 none）。

!!! tip "考点：哪些聚合能从更细的视图“上卷”得到（2019 Final Q8(a)、往年 HW3 Q7、2026 HW3 Q1）"
    题型：T(part, supplier, customer, price) 物化了按 (part, customer) 的 SUM (Q1)、COUNT (Q3)、AVG (Q5 或 Q6)，问能否推出别的查询及最小访问代价。

    - **SUM、COUNT、MAX、MIN 可分布 (distributive)**：粗粒度结果 = 细粒度结果再汇总。按 part 的 COUNT = 按 (part, customer) 的 **COUNT 值相加**（不是数行数）。
    - **AVG 不可分布**：不能对各 (part, customer) 平均价简单平均，必须加权：

        $$
        \text{AVG}(p)=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}
        $$

        $A_{p,c}$、$S_{p,c}$、$C_{p,c}$ 为 $(p,c)$ 的平均价、总价、记录数。需 **AVG + COUNT** 或 **SUM + COUNT**，代价为两者大小之和。
    - **被聚合掉的维度找不回来**：物化结果都按 (part, customer) 分组时，“每个 supplier 的记录数”只能回原表 T 算，代价 = 整表大小。

    英文答法模板：*No. We need the answers of Q3 (COUNT) in addition to Q5 (AVG). For each part p, AVG(p) = (sum over all customers c of A(p,c) × C(p,c)) / (sum over all customers c of C(p,c)). The minimum access cost is 1GB + 1GB = 2GB.*

!!! warning "易错点"
    AVG 的平均 ≠ 总平均：(p1, c1) 平均 10（1 条）、(p1, c2) 平均 2（3 条），p1 真实平均 $(10\times1+2\times3)/4=4$，不是 $(10+2)/2=6$。

---

### 视图格 (Lattice) 与各视图大小 { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

p、s、c 三维的所有 group-by 组合共 $2^3=8$ 个视图，构成**格 (lattice)**：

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

**边**连接相差一个属性的视图，上可算出下：

| 视图 | 直接父节点（可直接由它们算出） | 全部祖先（都能算出它） |
|---|---|---|
| pc, ps, sc | psc | psc |
| p | pc, ps | pc, ps, psc |
| s | ps, sc | ps, sc, psc |
| c | pc, sc | pc, sc, psc |
| none | p, s, c | 其余全部 7 个 |

**psc 是 top view**：能算出所有视图，自身不能由别的视图算出。沿边往下大小只减不增。

- $u\preceq v$：$u$ 能由 $v$ 算出 ⇔ $u$ 的分组属性 $\subseteq$ $v$ 的分组属性。
- **祖先 (ancestor)**：能算出我的视图（含自身）；**后代 (descendant)**：我能算出的视图（含自身），如 ps 的后代是 ps、p、s、none。
- 某视图上的查询只能读它的某个**已物化祖先**。

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### 情形一：物化全部视图 { #s10 }

![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }

**Suppose we materialize all views. This wastes a lot of space.** 每个视图直接读自身，代价 = 自身大小（pc 4M, ps 0.8M, sc 2M, p 0.2M, s 0.01M, c 0.1M）。

**线性代价模型 (linear cost model)**：回答一个视图上的查询，代价 = **所读物化视图的大小（行数）**。

**浪费空间**：总存储量

$$
6+4+0.8+2+0.2+0.01+0.1=13.11\text{M}
$$

（再加 none 的 1 行），超过原表 6M；$d$ 维有 $2^d$ 个视图。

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

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

**Suppose we materialize the top view only.** 所有查询都读 psc，代价均 6M。

**这是基准**：Gain 都相对“只物化 top view”计算。六个视图代价合计 $6\times6=36\text{M}$。

!!! warning "易错点"
    top view **必须**物化（不能由其他视图算出），总在集合里，不占 $k$ 的名额。

---

### 情形三：物化顶层视图 + ps { #s12 }

![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

**Suppose we materialize the top view and the view for “ps” only.** 每个视图读**能算出它的已物化视图中最小的**：ps、p、s 读 ps（0.8M）；pc、sc、c 只能读 psc（6M，ps 无 customer）。

**关键规则**（$\lvert w\rvert$ 为视图大小）：

$$
\operatorname{cost}(u,S)=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}
$$

**核对**：合计 $6+0.8+6+0.8+0.8+6=20.4\text{M}$，比 36M 少 $36-20.4=15.6\text{M}$，即 ps 的 Gain。

!!! warning "易错点"
    p 能由 pc 算出，但 pc **未物化**，不能用 4M，只能在**已物化**祖先里挑。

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

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

Gain = 各视图代价相对只物化 top 的**下降量**之和：物化 ps 后 ps、p、s 各从 6M 降到 0.8M（各 5.2M），pc、sc、c 不变，none 不计。

$$
\text{Gain}(\{\text{view for ps},\ \text{top view}\},\{\text{top view}\})=5.2\times3=15.6
$$

（单位 M，$=36-20.4$。）

> **Selective Materialization Problem**：We can select a set $V$ of $k$ views such that $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})$ is maximized.

**Gain 一般定义**：$S\subseteq S'$ 为两个物化集合，

$$
\text{Gain}(S',S)=\sum_{u}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)
$$

对格中所有视图 $u$ 求和，**不计 none**；top view 的 Gain 恒为 0。

!!! tip "考点"
    - 英文定义：*Gain(S', S) is the total reduction of the query (access) cost over all views when we materialize the views in S' instead of S. The cost of answering a query on view u is the size of the smallest materialized view from which u can be computed.*
    - **不计 none**：课件与历年题（2020 Final Q4：“Assume that we do not consider ‘none 1’”）都不计；未说明时按此约定，答案注明 *(we do not consider the view “none”)*。若计入，本页结果为 $5.2\times4=20.8$。

!!! warning "易错点"
    - Gain 是**所有受影响视图**的代价下降之和：物化 ps 也让后代 p、s 变快。
    - 后代新代价要和**原代价**比较，变小才有 Gain（贪心第二轮关键）。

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

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

**Selective Materialization Problem is NP-hard.**

证明方式：把已知 NP-complete 问题 A 多项式时间**归约到** B（A 的 yes ⟺ B 的 yes），方向不要弄反。

---

### 决策版本：SMD { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

**SMD (Selective Materialization Decision Problem)**：给定整数 $k$、实数 $J$，是否存在 $k$ 个视图的集合 $V$，使 $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})\ge J$（**at least J**）？

结论：**SMD is NP-hard.**

!!! tip "考点"
    英文要点：*The optimization problem is at least as hard as its decision version: if we could find the maximum gain in polynomial time, we could answer SMD by comparing the maximum gain with J. Since SMD is NP-hard, the Selective Materialization Problem is NP-hard.*

---

### 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L11 Slide 17](../assets/slides/L11/s017.jpg){ .slide loading=lazy }

已知 NP-complete 问题 **三元集合精确覆盖 (Exact Cover by 3-Sets, XC)**：

- **Instance**：$X$ 有 $3q$ 个元素；$C$ 的每个成员是 $X$ 的 **3 元素子集**。
- **Question**：是否存在 **exact cover** $C'\subseteq C$，使 $X$ 每个元素**恰好出现在 $C'$ 的一个集合里**？

**推论**：精确覆盖 $C'$ **恰好含 $q$ 个**三元组（故归约中令 $k=q$）。

---

!!! quote "2026 课上老师补充（30 Oct）"
    板书一个 **Yes** 实例和一个 **No** 实例：

    **例 1**：$X=\{A,B,C,D,E,F\}$，$q=2$，$C=\{(A,B,C),(B,C,D),(D,E,F)\}$<br>
    → **Yes**：$C'=\{(A,B,C),(D,E,F)\}$，两个三元组不相交，合起来正好是 $X$。

    **例 2**：$X=\{A,B,C,D,E,F\}$，$C=\{(A,B,C),(B,C,D),(B,E,F)\}$<br>
    → **No**：三个三元组**都含 B**，无法不重复地覆盖。

    例 1 即 [归约的例子](#s19) 所用实例。

    **英文表述**：*An exact cover is a subcollection C' ⊆ C such that every element of X occurs in exactly one set of C'.*

### 归约：把 XC 转换成 SMD { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

**Problem XC can be transformed to Problem SMD**。给定 XC 实例 $(X,C)$，构造视图格：

1. **root**：size **200**，第 1 层（相当于 top view）。
2. **bottom**：size **1**，第 4 层（相当于 none）。
3. 每个元素 $x\in X$：$N_x$，size **50**，第 3 层，连 bottom。
4. 每个三元组 $a=(x,y,z)\in C$：$N_a$，size **100**，第 2 层，连 root 及 $N_x$、$N_y$、$N_z$。
5. $k=q$，$J=400q$。

$N_x$ 可由 root 或**包含 $x$ 的 $N_a$** 算出；大小 $200>100>50>1$。

**多项式时间**：节点数 $=2+3q+\lvert C\rvert$，边数 $=3q+4\lvert C\rvert$。

**为什么 $J=400q$**（只物化 root 时各节点代价 200；bottom 不计入 Gain）：

- 物化 $N_a$：自身省 $200-100=100$；其 3 个元素节点若未被已选节点覆盖，各从 200 降到 100。**一个 $N_a$ 最多贡献 $100+3\times100=400$**。
- 物化 $N_x$：只有自身受益，至多省 $200-50=150$（$x$ 已被已选 $N_a$ 覆盖时只省 $100-50=50$）。

!!! example "两个方向的证明"
    **(⇒) XC 有精确覆盖 ⇒ SMD 回答 yes。** 设精确覆盖为 $C'$，$\lvert C'\rvert=q$。取 $V=\{N_a: a\in C'\}$，共 $k=q$ 个视图。

    - $q$ 个三元组节点各省 100，共 $100q$；
    - $C'$ 互不重叠地覆盖 $3q$ 个元素，元素节点各从 200 降到 100，共 $300q$。

    合计 $100q+300q=400q=J$，满足 $\ge J$。

    **(⇐) SMD 回答 yes ⇒ XC 有精确覆盖。** 设 $V$ 有 $q$ 个视图，其中 $m$ 个是三元组节点，$q-m$ 个是元素节点（选 bottom 不产生 Gain，只会更差）。则

    $$
    \text{Gain}\le\underbrace{100m}_{\text{三元组节点自身}}+\underbrace{300m}_{\text{至多覆盖 }3m\text{ 个元素}}+\underbrace{150(q-m)}_{\text{元素节点自身}}=150q+250m\le400q
    $$

    要 $\ge400q$ 须**处处取等**：$m=q$，且这 $q$ 个三元组覆盖 $3q$ 个**不同**元素，即精确覆盖。

    所以：XC 是 yes ⟺ 构造出的 SMD 实例是 yes。

!!! tip "考点"
    - 能复述构造：*Create a root node of size 200, a bottom node of size 1, a node Nx of size 50 for each element x (connected to the bottom node), a node Na of size 100 for each 3-set a = (x, y, z) in C (connected to the root, Nx, Ny and Nz). Set k = q and J = 400q.*
    - 能解释 400 从哪来：*each selected Na saves 100 for itself and 100 for each of its 3 element nodes.*

---

### 归约的例子 { #s19 }

![L11 Slide 19](../assets/slides/L11/s019.jpg){ .slide loading=lazy }

实例：$X=\{A,B,C,D,E,F\}$，**q = 2**；$C=\{(A,B,C),(B,C,D),(D,E,F)\}$。root（200）连 $N_{ABC}$、$N_{BCD}$、$N_{DEF}$（各 100），它们分别连 A、B、C / B、C、D / D、E、F（各 50，B、C、D 各有两个父节点），元素节点连 bottom（1）。**k = 2**，**J = 400×2 = 800**。

**核对：选两个三元组节点时的 Gain**

| 选择 $V$ | 三元组节点自身 | 被覆盖的元素 | 元素节点 Gain | 总 Gain | $\ge800$？ |
|---|---|---|---|---|---|
| $\{N_{ABC},N_{DEF}\}$ | $2\times100=200$ | A,B,C,D,E,F（6 个） | $6\times100=600$ | **800** | 是 |
| $\{N_{ABC},N_{BCD}\}$ | 200 | A,B,C,D（4 个） | 400 | 600 | 否 |
| $\{N_{BCD},N_{DEF}\}$ | 200 | B,C,D,E,F（5 个） | 500 | 700 | 否 |

含元素节点的选法更差，如 $\{N_{ABC},N_E\}$：$100+300+150=550$。只有精确覆盖 $\{(A,B,C),(D,E,F)\}$ 达到 $J=800$。

---

### 结论：SMD 是 NP-hard { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

- **It is easy to verify that solving the problem SMD is equal to solving problem XC.**
- **Problem SMD is NP-hard.**

**推理链**：XC 是 NP-complete → XC 多项式归约到 SMD → SMD 是 NP-hard → 优化版本也是 NP-hard。

!!! tip "考点"
    简答题可能问 “Why do we use a greedy algorithm for view selection?” 标准答法：*Because the selective materialization problem is NP-hard (proved by a reduction from Exact Cover by 3-Sets), there is unlikely to be a polynomial-time exact algorithm, so we use a greedy heuristic, whose gain is guaranteed to be at least 63% of the optimal gain.*

---

## 贪心算法 { #sec-1-greedy-algorithm }

### 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }

第 21 页同 [视图格 (Lattice) 与各视图大小](#s9)；第 22 页 **pc 从 4M 改为 6M**。贪心手算例子（[第 1 轮](#s26) 起）中 **pc = 6M，sc 也 = 6M**，其余不变。

!!! warning "易错点"
    贪心例子误用原大小 4M、2M 结果会不同。

---

!!! quote "2026 课上老师补充（30 Oct）"
    为什么 pc 从 4M 变成 6M：**functional dependency**（函数依赖）$\{p, c\}\rightarrow s$，attributes p and c can uniquely determine attribute s（(p, c) 是 **key of this table**）。

    - 不同 (p, c) 组合数 = 不同 (p, s, c) 组合数，故 pc 与 psc 同为 **6M**，*Benefit from pc = 6M − 6M = 0*。

    **英文表述**：*Since {p, c} → s (p and c uniquely determine s), grouping by (p, c) gives the same number of rows as grouping by (p, s, c). Thus the view pc has the same size as the top view psc (6M), and materializing pc gives no benefit.*

### 贪心算法：benefit 的定义 { #s24 }

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

- $k$：要物化的视图数（top view 之外）；$S$：已选定物化的视图集合。
- $v$ 的**收益 (benefit)**，即边际收益：

$$
B(v,S)=\text{Gain}(S\cup\{v\},S)
$$

**计算**：只影响 **$v$ 的后代**（含自身），且仅当 $\lvert v\rvert$ 小于该后代**当前代价**时有收益：

$$
B(v,S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)
$$

受益后代当前代价都为 $c_0$ 时：

$$
B(v,S)=(c_0-\lvert v\rvert)\times(\text{受益视图个数})
$$

（如 “5.2 × 3”）；当前代价不同则**分组相加**（如 “21 × 101 + 20 × 1”）。

**恒等式**：对 $S_0\subseteq S_1\subseteq S_2$，

$$
\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)
$$

故贪心总 Gain = 各轮所选视图的 benefit 之和（如 “15.6 + 5.9 = 21.5”）。

!!! tip "考点：2022 Final Q6（Gain 的性质，25 分）"
    - (a) $\text{Gain}(V\cup\{\text{top}\},\{\text{top}\})\ge\text{Gain}(V\cup\{\text{top},A\},\{\text{top},A\})$：**Yes**。已物化 A 后部分视图代价已降，V 能降的更少。
    - (b) 父视图 P 的 Gain 一定 $\ge$ 子视图 C 的？**No**。父视图与 top 一样大时 Gain 为 0，如 pc 6M 的 benefit 为 0，而子视图 p 为 5.8M（[第 1 轮](#s29)）。
    - (c) $S\subseteq T$ 时，$x$ 对 $S$ 的边际收益 $\ge$ 对 $T$ 的：**Yes**，即**次模性 (submodularity, diminishing returns)**。

    英文答法要点：*Gain(S ∪ {x}, S) ≥ Gain(T ∪ {x}, T) for S ⊆ T, because the views in T \ S may already reduce the cost of some descendants of x, so x can reduce less.*

---

### 贪心算法伪代码 { #s25 }

![L11 Slide 25](../assets/slides/L11/s025.jpg){ .slide loading=lazy }

```text
S ← {top view};
For i = 1 to k do
    Select that view v not in S such that B(v, S) is maximized;
    S ← S ∪ {v}
Resulting S is the greedy selection
```

每轮对未选视图算 $B(v,S)$，选最大者加入 $S$，再**更新各视图当前代价**。贪心**不保证全局最优**（反例见 [反例：第 1 轮，贪心选了 c](#s40)）。

!!! warning "易错点"
    - 每轮都要**按当前 $S$ 重算**所有候选的 benefit。
    - 平局 (tie) 通常取表中靠前者；考试写明 *tie, we pick … arbitrarily*，平局可能影响后续结果。

---

### 手算第 1 轮：只物化 psc 时各视图的 benefit { #s26 }
<span id="s27"></span><span id="s28"></span><span id="s29"></span><span id="s30"></span><span id="s31"></span>

![L11 Slide 31](../assets/slides/L11/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 26–30 页原图（逐步展示）"
    ![L11 Slide 26](../assets/slides/L11/s026.jpg){ .slide loading=lazy }
    ![L11 Slide 27](../assets/slides/L11/s027.jpg){ .slide loading=lazy }
    ![L11 Slide 28](../assets/slides/L11/s028.jpg){ .slide loading=lazy }
    ![L11 Slide 29](../assets/slides/L11/s029.jpg){ .slide loading=lazy }
    ![L11 Slide 30](../assets/slides/L11/s030.jpg){ .slide loading=lazy }

**设定**：修改后大小（psc 6M, pc 6M, ps 0.8M, sc 6M, p 0.2M, s 0.01M, c 0.1M, none 1），**k = 2**，不计 none；$S=\{psc\}$，各视图当前代价 6M。

| 候选 $v$ | 受益视图（不含 none） | 每个省 | $B(v,\{psc\})$ |
|---|---|---|---|
| pc | pc, p, c | $6-6=0$ | $0\times3=0$ |
| ps | ps, p, s | $6-0.8=5.2$ | $5.2\times3=$ **15.6** |
| sc | sc, s, c | $6-6=0$ | $0\times3=0$ |
| p | p | $6-0.2=5.8$ | $5.8\times1=5.8$ |
| s | s | $6-0.01=5.99$ | $5.99\times1=5.99$ |
| c | c | $6-0.1=5.9$ | $5.9\times1=5.9$ |

最大值是 **ps 的 15.6**，第 1 轮选 **ps**，$S=\{psc,ps\}$。

!!! warning "易错点"
    乘的个数 = **$v$ 的后代数（含自身，不含 none）**；仅当受益视图当前代价都相同时才能直接乘。

---

### 手算第 2 轮：已物化 psc 与 ps，最终选出 ps 与 c { #s32 }
<span id="s33"></span><span id="s34"></span><span id="s35"></span><span id="s36"></span><span id="s37"></span>

![L11 Slide 37](../assets/slides/L11/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 32–36 页原图（逐步展示）"
    ![L11 Slide 32](../assets/slides/L11/s032.jpg){ .slide loading=lazy }
    ![L11 Slide 33](../assets/slides/L11/s033.jpg){ .slide loading=lazy }
    ![L11 Slide 34](../assets/slides/L11/s034.jpg){ .slide loading=lazy }
    ![L11 Slide 35](../assets/slides/L11/s035.jpg){ .slide loading=lazy }
    ![L11 Slide 36](../assets/slides/L11/s036.jpg){ .slide loading=lazy }

**设定**：$S=\{psc,ps\}$，**先更新当前代价**：ps、p、s 为 0.8M（来自 ps）；pc、sc、c 仍 6M（c 不能由 ps 算出）。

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

本例贪心恰好最优（两两组合中 $\{ps,c\}=21.5$ 最大）。

!!! example "变式练习：如果用第 9 页的原始大小（pc 4M, sc 2M）会怎样？"
    **第 1 轮**（$S=\{psc\}$）：pc $(6-4)\times3=6$；ps 15.6；sc $(6-2)\times3=12$；p 5.8；s 5.99；c 5.9。选 **ps**（15.6）。

    **第 2 轮**（$S=\{psc,ps\}$，当前 p、s 为 0.8，其余 6）：

    - pc：pc $6\to4$ 省 2，c $6\to4$ 省 2，p 已是 0.8 不受益，共 $2\times2=4$；
    - sc：sc $6\to2$ 省 4，c $6\to2$ 省 4，s 不受益，共 $4\times2=8$；
    - p 0.6；s 0.79；c 5.9。

    选 **sc**（8）。结果 $\{ps,sc\}$，总 Gain $=15.6+8=23.6\text{M}$（= EX08 Q1(b) 答案）。**考试一定用题目给的大小**。

!!! tip "考点（2020 Final Q4、EX08 Q2 的标准答题格式）"
    题目一般要求 *“Please show all steps (e.g., a table showing the benefit of each view for each possible view selection).”*

    1. 表：行 = 候选视图，列 = 1st choice、2nd choice、…；
    2. 每格写 “(当前代价 − 视图大小) × 受益个数 = 值”，代价不同时写分段和（如 “60 + 10”）；
    3. 每列圈出最大值，已选视图后续列写 “—”；
    4. 结尾写 *The views selected by the greedy algorithm are …*。

!!! warning "易错点"
    - 第 2 轮忘了 p、s 已降到 0.8M，仍用 6M 去减（得 p = 5.8、s = 5.99）。
    - pc、sc 第 2 轮是 “× 2” 不是 “× 3”：p（或 s）已不受益。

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
    - **第 2 轮 f 是 $60+10=70$，不是 $60\times2=120$**：h 已可从 b（50）读，改从 f（40）只省 10。
    - **第 3 轮 e 只有 50**：h 当前代价 40（来自 f），从 e（30）读只省 10。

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

![L11 Slide 42](../assets/slides/L11/s042.jpg){ .slide loading=lazy }

??? abstract "查看第 40–41 页原图（逐步展示）"
    ![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }
    ![L11 Slide 41](../assets/slides/L11/s041.jpg){ .slide loading=lazy }

**格的结构**（**k = 2**，不计 none）：top view a 200；第 2 层 b 100、c 99、d 100；第 3 层四组各 **20 个**节点，每个 **97**：$p_i$ 只连 b；$q_i$ **同时**连 b、c；$r_i$ **同时**连 c、d；$s_i$ 只连 d；全部连到 none。故 b、c、d 的后代（不含 none）各 **41 个**（如 b + 20 p + 20 q）。

**第 1 轮**（$S=\{a\}$，当前代价均 200）：

| 候选 | 计算 | benefit |
|---|---|---|
| b | $41\times(200-100)$ | 4100 |
| c | $41\times(200-99)$ | **4141** |
| d | $41\times(200-100)$ | 4100 |
| 任一 $p_i,q_i,r_i,s_i$ | $1\times(200-97)$ | 103 |

选 **c**（4141，只比 b、d 多 41）。

**构造要点**：c 的后代 q、r 也是 b、d 的后代，选 c 后 b、d 能帮的只剩一半。

---

### 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

**设定**：$S=\{a,c\}$，c、q 组、r 组当前代价 **99**；b、d、p 组、s 组仍 **200**。q 组 99 < 100，b 帮不上；r 组同理。

$$
\text{Greedy: }V=\{b,c\},\quad\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})=4141+2100=6241
$$

**第 2 轮**：

| 候选 | 受益视图 | 计算 | benefit |
|---|---|---|---|
| b | b + 20 个 p（q 已是 99） | $21\times(200-100)$ | **2100** |
| d | d + 20 个 s（r 已是 99） | $21\times(200-100)$ | **2100** |
| $p_i$ 或 $s_i$ | 自己 | $200-97$ | 103 |
| $q_i$ 或 $r_i$ | 自己 | $99-97$ | 2 |

b、d **平局**（2100），课件取 b（取 d 对称，也是 6241）。

!!! warning "易错点"
    第 2 轮 b 的受益个数是 **21** 不是 41：q 组已由 c 以 99 服务，b（100）对 q 无益。

---

### 最优解：b 与 d，Gain = 8200 { #s45 }

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

**最优解**：若**第一步选 b**，$S=\{a,b\}$，第 2 轮：

- **c**：c 与 r 组 $200\to99$，各省 101；q 组已由 b 以 100 服务，$100\to99$ 只各省 **1**：

    $$
    B(c,\{a,b\})=21\times101+20\times1=2121+20=2141
    $$

- **d**：d、r 组、s 组都 $200\to100$：$41\times100=$ **4100**。

先 b 后 d：

$$
\text{Optimal: }V=\{b,d\},\quad\text{Gain}=4100+4100=8200
$$

b、d 的后代（除 none）**不重叠**，各拿满 $41\times100$，故 8200 最优。

!!! warning "易错点"
    2141 是“**先选 b**”假设下的数，不是贪心第 2 轮的。

---

### 贪心 / 最优 = 0.7611；下界 0.63 { #s46 }

![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

$$
\frac{\text{Greedy}}{\text{Optimal}}=\frac{6241}{8200}=0.7611
$$

- **If this ratio = 1, Greedy can give an optimal solution. If this ratio ≈ 0, Greedy may give a “bad” solution.**
- **It is proved that this ratio is at least 0.63.**（对任何格、任何 $k$。）

!!! info "0.63 从哪来（不要求证明）"
    选 $k$ 个视图时

    $$
    \frac{\text{Greedy}}{\text{Optimal}}\ge1-\Big(1-\frac{1}{k}\Big)^{k}\ge1-\frac{1}{e}\approx0.63
    $$

    $k=2$ 时下界 $1-(1/2)^2=0.75$；$k\to\infty$ 时趋于 $1-1/e$。

!!! tip "考点"
    - 计算：给定格，分别求贪心解与最优解并算比值。
    - 简答英文：*The greedy algorithm is not always optimal. For example, greedy picks c first (benefit 4141 > 4100) and gets a total gain of 6241, while the optimal choice {b, d} gives 8200; the ratio is 0.7611. However, it is proved that the gain of the greedy algorithm is always at least 0.63 (≈ 1 − 1/e) of the optimal gain.*

---

## 本章知识点速查 { #summary }

**1. 核心概念（中英对照）**

| 概念 | 英文考场表述 |
|---|---|
| 数据仓库 / 物化视图 | *A data warehouse (OLAP) stores pre-computed results (materialized views) of aggregate queries for fast query response.* |
| 视图格 | *Views are the $2^d$ group-by combinations; u can be computed from v iff attrs(u) ⊆ attrs(v).* |
| top view | *The view grouping by all dimensions (psc); it must always be materialized.* |
| 访问代价 | *The cost of answering a query on u is the size of the smallest materialized ancestor of u.* |
| Gain | *Gain(S', S) = total reduction of the query cost over all views (excluding "none").* |
| 选择性物化问题 | *Select a set V of k views such that Gain(V ∪ {top view}, {top view}) is maximized.* |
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
1. S ← {top view}；各视图当前代价 = top view 大小
2. 重复 k 次：
   a. 对每个 v ∉ S：B(v,S) = Σ (当前代价 − |v|)，
      求和范围为 v 的后代（含 v，不含 none）中当前代价 > |v| 者
   b. 选 B 最大的 v（平局取任一，注明）
   c. S ← S ∪ {v}；v 的后代当前代价 = min(原代价, |v|)
3. 输出 S；总 Gain = 各轮 benefit 之和
```

**4. 本章例子答案**

| 例子 | 数据 | 结果 |
|---|---|---|
| Gain 例 | 原始格，物化 top + ps | 5.2 × 3 = 15.6M |
| 贪心手算 | pc = sc = 6M，k = 2 | ps（15.6）→ c（5.9），Gain = 21.5M（也是最优） |
| 贪心反例 | a 200；b 100, c 99, d 100；4 组 × 20 个 97；k = 2 | 贪心 {c, b}：4141 + 2100 = 6241；最优 {b, d}：8200；比值 0.7611 |

**5. NP-hardness 归约要点（XC → SMD）**

root 200、bottom 1；每个三元组 $a\in C$：$N_a$ size 100，连 root 与其 3 个元素节点；每个元素 $x\in X$：$N_x$ size 50，连 bottom；$k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100=400$）。

**6. 常见陷阱**

- **不计 none**；代价取**已物化**祖先中**最小**者。
- 每轮**更新当前代价**再算 benefit：已被更小视图服务的后代不再受益（× 3 变 × 2，41 变 21），代价不同时分段相加（21 × 101 + 20 × 1）。
- 贪心例子用**修改后**大小（pc = sc = 6M）；父视图 benefit 不一定比子视图大（pc 0，p 5.8）。
- AVG 要用 COUNT 加权；被聚合掉的维度（如 supplier）只能回原表。
- 归约方向：**XC 归约到 SMD**；0.63 是**下界**，0.7611 只是一个例子的比值。
