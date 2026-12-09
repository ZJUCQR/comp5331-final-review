# L11 · 数据仓库 (Data Warehouse)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(a)](../papers/final-2019.md#q8a) · [2020 Q4](../papers/final-2020.md#q4) · [2022 Q6](../papers/final-2022.md#q6) · [2025 Q6](../papers/final-2025.md#q6)

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### 数据仓库 = OLAP { #s2 }

![L11 Slide 2](../assets/slides/L11/s002.jpg){ .slide loading=lazy }

- **Data warehouse** 也叫 **Online Analytical Processing (OLAP)**，许多公司用它做数据分析。
- **视图 (view)**：一个查询的结果表。**物化视图 (materialized view)**：把查询结果预先算好存到磁盘上，以后直接读取。

---

### 为什么需要数据仓库：预计算结果 { #s3 }

![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }

- 上图（没有数据仓库）：**Users** 把 **Query** 直接发给原始的 **Databases**，系统现场扫描并汇总，**need to wait for a long time (e.g., 1 day to 1 week)**。
- 下图（有数据仓库）：Databases 的数据先导入 **Data Warehouse**，仓库里存的是 **pre-computed results**。用户的查询直接读取预先算好的结果，很快得到答案。

---

!!! quote "2026 课上老师补充（28 Oct）"
    *A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### 优点：查询响应快 { #s4 }

![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }

数据仓库的优点是 **Fast Query Response**：答案在用户提问前已经算好并存储，查询时直接读取，不必在原始数据库上重新计算。

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }

业务背景：**Parts are bought from suppliers and then sold to customers at a sale price SP**。**Table T** 的每一行记录一笔交易：

| part | supplier | customer | SP |
|---|---|---|---|
| p1 | s1 | c1 | 4 |
| p3 | s1 | c2 | 3 |
| p2 | s3 | c1 | 7 |
| … | … | … | … |

part、supplier、customer 是三个**维度 (dimension)**，SP（售价，题目中也写作 price）是被汇总的**度量 (measure)**。整张表约 6M 行，在后面的视图格中它就是 top view psc。

---

### 数据立方体 (Data Cube) { #s7 }

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

表 T 可以画成三维的 **data cube**：三条轴分别是 part（p1…p5）、customer（c1…c4）、supplier（s1…s4）。表中每一行对应立方体中的一个格子，格子里的值是 SP。红箭头指的前两行 (p1, s1, c1, 4) 和 (p3, s1, c2, 3) 就是图中写着 4 和 3 的两个格子。没有交易的组合是空格子。

对某些维度做 group by，等于保留这些轴、把其余轴方向上的值加起来压扁。例如沿 supplier 方向压扁，就得到按 (part, customer) 汇总的视图 pc。

---

### GROUP BY 聚合查询与视图大小 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

- 左：`select part, customer, SUM(SP) from table T group by part, customer`，结果有 3 行 (p1, c1, 4)、(p3, c2, 3)、(p2, c1, 7)，所以视图 **pc** 的大小记为 **3**。
- 右：`select customer, SUM(SP) from table T group by customer`，c1 = 4 + 7 = 11，c2 = 3，共 2 行，所以视图 **c** 的大小为 **2**。
- 气泡：SUM(SP) 也可以换成 **AVG(SP)、MAX(SP)、MIN(SP)** 等聚合函数。

**视图大小 (view size)** = 结果的行数，不是聚合值的大小。不分组时结果只有 1 行，即视图格底部的 none。

c 也可以直接由 pc 算出：把 pc 中同一 customer 的 SUM 相加即可，不必回原表。一般地，分组属性少的视图可以由分组属性多的视图算出，这就是视图格中的边。

---

### 视图格 (Lattice) 与各视图大小 { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

p、s、c 三个维度的所有 group by 组合共 $2^3=8$ 个视图，排成一个**格 (lattice)**：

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

**边**连接只差一个属性的两个视图，上层视图可以算出下层视图：

| 视图 | 直接父节点（可直接由它们算出） | 全部祖先（都能算出它） |
|---|---|---|
| pc, ps, sc | psc | psc |
| p | pc, ps | pc, ps, psc |
| s | ps, sc | ps, sc, psc |
| c | pc, sc | pc, sc, psc |
| none | p, s, c | 其余全部 7 个 |

- **psc 是 top view**：它能算出所有视图，自身不能由别的视图算出。沿边往下，视图大小只减不增。
- 记 $u\preceq v$ 表示 $u$ 能由 $v$ 算出，等价于 $u$ 的分组属性 $\subseteq$ $v$ 的分组属性。
- **祖先 (ancestor)**：能算出我的视图（含自身）。**后代 (descendant)**：我能算出的视图（含自身），例如 ps 的后代是 ps、p、s、none。
- 某视图上的查询只能从它的某个**已物化的祖先**读取。

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### 情形一：物化全部视图 { #s10 }

![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }

**Suppose we materialize all views. This wastes a lot of space.** 物化全部视图时，每个视图上的查询直接读它自己，气泡给出各视图的访问代价 (cost for accessing)：pc 4M、ps 0.8M、sc 2M、p 0.2M、s 0.01M、c 0.1M。

本章的代价模型：回答某视图上的查询，代价 = **所读物化视图的大小（行数）**。

浪费空间：总存储量为

$$
6+4+0.8+2+0.2+0.01+0.1=13.11\text{M}
$$

（再加 none 的 1 行），是原表 6M 的两倍多。$d$ 个维度就有 $2^d$ 个视图，全部物化不现实。

---

### ✍️ 练习 · 历年作业 HW3 Q5 · 物化视图的优点与缺点 { #PHW3-Q5 }

<span class="src src-hwpast">历年作业 HW3 Q5</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    (a) Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?

??? success "分步解析与答案"
    **思路**：物化 = 把 GROUP BY 查询结果事先算好存到磁盘上，优缺点都从这一点推出。官方答案各给两条。

    **Step 1：优点**。查询直接读存好的结果，不用扫描原始大表再聚合（如 ps 只要读 0.8M，而不是 6M），所以查询时间更短。物化视图里存的就是汇总好的数据，用户可直接在其上做分析。

    **Step 2：缺点**。每个物化视图都占额外空间（全部物化时总量 13.11M，超过原表 6M）。原始表更新后，物化视图也要同步更新，这是维护代价。这一条课件没写，但官方答案要求写出。

    **官方答案**：

    > **Advantages:** (1) We have a shorter query time. (2) It is easier for the users to perform data analysis.
    >
    > **Disadvantages:** (1) It requires additional storage. (2) Updates over original data require to update the materialized views.

### 情形二：只物化顶层视图 { #s11 }

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

**Suppose we materialize the top view only.** 只存 psc 时，任何视图都只能从 psc 读取，所以气泡中每个视图的访问代价都是 6M，例如 pc 是 6M（not 4M），s 是 6M（not 0.01M）。

这是后面计算 Gain 的**基准**：六个视图（不计 none）的代价合计 $6\times6=36\text{M}$。

---

### 情形三：物化顶层视图 + ps { #s12 }

![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

**Suppose we materialize the top view and the view for “ps” only.** 每个视图从**能算出它的已物化视图中最小的那个**读取：

- ps、p、s 改从 ps 读取，代价 0.8M（not 6M previously）。
- pc、sc、c 仍然只能读 psc，代价 6M（still 6M），因为 ps 中没有 customer 属性。p 虽然也能由 pc 算出，但 pc 没有物化，不能用。

写成公式（$S$ 为已物化视图的集合，$\lvert w\rvert$ 为视图 $w$ 的大小）：

$$
\operatorname{cost}(u,S)=\min\lbrace \lvert w\rvert : w\in S,\ u\preceq w\rbrace
$$

此时六个视图的代价合计 $6+0.8+6+0.8+0.8+6=20.4\text{M}$。

---

### ✍️ 练习 · 2026 HW3 Q1 · 由物化视图回答 COUNT / AVG 查询及最小访问代价 { #HW26-3-Q1 }

<span class="src src-hw26">2026 HW3 Q1</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：把 7 个查询翻译成视图格里的视图，对每个目标查询问两件事。① **分组属性够不够**：目标的分组属性必须 ⊆ 所读物化视图的分组属性。② **聚合值够不够**：目标的聚合值能否由已存的聚合值算出。访问代价 = **读取的物化视图大小之和**。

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

    题干说 Q2 可只由 Q1 得到：每个 part 的总价 = 把 Q1 中同一 part 在所有 customer 上的 SUM 相加。下面三问用同样的方法判断。

    **Step 1：(a) Q4，是 (Yes)，只用 Q3，代价 4GB**

    Q4 的分组属性 {part} ⊆ Q3 的 {part, customer}，而 COUNT 可以往上卷：

    $$
    Q_4(p)=\sum_{c} Q_3(p,c)
    $$

    每条记录恰好属于一个 (p, c) 组，所以把各组的计数相加就是 part p 的记录数，只读 Q3（4GB）。Q1（总价）和 Q6（均价）都给不出记录数，所以唯一可用的是 Q3。

    官方解答：

    > Yes. This could be obtained from the answer of Q3 only. The total access cost is 4GB only (the minimum access cost).
    > For each part p, we count the total number of records (denoted by C) in the answer of Q3 and insert a record (p, C) into the answer of Q4.

    这里是把 Q3 中 part = p 的各行**存的计数值相加**，不是数 Q3 有几行（行数是该 part 的不同 customer 数）。

    **Step 2：(b) Q5，否 (No)，只能用原表 T，代价 20GB**

    Q5 按 **supplier** 分组，而 Q1、Q3、Q6 都按 (part, customer) 分组，supplier 已被聚合掉（格中 s 不在 pc 下方），任何组合都还原不出来，只能扫描原表。再读任何 4GB 视图只会增加代价，所以最小代价是 20GB。

    官方解答：

    > No. This could be obtained from the original table. The total access cost is 20GB only (the minimum access cost).
    > For each supplier s, we count the total number of records (denoted by C) in the original table and insert a record (s, C) into the answer of Q5.

    **Step 3：(c) Q7，否 (No)，需要 Q3 + Q6，代价 8GB**

    AVG 不能直接往上卷，单独一个视图都不够：

    - 只有 Q6 缺权重。例如某 part 的两组均价为 10 和 30，计数为 (1, 3) 时 part 均价是 25，计数为 (3, 1) 时是 15，而 Q6 的内容完全一样。
    - 只有 Q1 缺记录数，只有 Q3 缺价格。

    所以要两个 4GB 视图，代价 $4+4=8$GB（小于原表 20GB）。官方选 Q3 + Q6，做**加权平均**：

    $$
    Q_7(p)=\frac{\sum_{c} A_{p,c}\times C_{p,c}}{\sum_{c} C_{p,c}}
    $$

    其中 $A_{p,c}$ 是 Q6 中 (p, c) 的均价，$C_{p,c}$ 是 Q3 中 (p, c) 的记录数，$A_{p,c}\times C_{p,c}$ 恰好还原出这一组的总价。

    官方解答：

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

    伪代码末行 “answer of Q6” 应为 **Q7**。

    也可用 Q1 (SUM) + Q3 (COUNT)：$Q_7(p)=\sum_c S_{p,c}/\sum_c C_{p,c}$，同样是 8GB。

### Gain 的定义与选择性物化问题 { #s13 }

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

图中每个视图旁标出它的 Gain，即访问代价相对“只物化 top view”的下降量：ps、p、s 各从 6M 降到 0.8M，各得 Gain = 5.2M。pc、sc、c 仍是 6M，Gain = 0。none 被打红叉，不计入。合计

$$
\text{Gain}(\lbrace\text{view for ps},\ \text{top view}\rbrace,\lbrace\text{top view}\rbrace)=5.2\times3=15.6
$$

（单位 M，也等于 $36-20.4$。）

**Gain 的一般定义**：$S\subseteq S'$ 为两个物化视图集合，

$$
\text{Gain}(S',S)=\sum_{u}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)
$$

对格中所有视图 $u$ 求和，不计 none。物化一个视图不仅让它自己变快，也让它的后代变快。

**Selective Materialization Problem**（粉色框）：选一个含 $k$ 个视图的集合 $V$，使 $\text{Gain}(V\cup\lbrace\text{top view}\rbrace,\lbrace\text{top view}\rbrace)$ 最大。top view 总是物化，不占 $k$ 个名额。

---

### ✍️ 练习 · 2026 课堂练习 (30 Oct) Ex.8 Q1 · 数据立方体：物化 sc（及 ps）的 Gain { #EX26-30Oct-3 }

<span class="src src-ex26">2026 课堂练习 (30 Oct)</span> <span class="ans ans-official">有官方解答</span>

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
    - before 只物化 top view psc，所有视图的 $\text{Cost}_{bef}$ 都是 6M。

    **Step 1：(a) after = {sc, top}**

    sc 的后代是 s 和 c，它们和 sc 自己都可以改从 sc（2M）读取，其余视图仍读 psc：

    | 视图 | Cost_bef | Cost_after | Gain |
    |---|---|---|---|
    | pc 4M | 6M | 6M（sc 算不出 pc） | 0 |
    | ps 0.8M | 6M | 6M | 0 |
    | sc 2M | 6M | 2M | 4M |
    | p 0.2M | 6M | 6M（p 不在 sc 下方） | 0 |
    | s 0.01M | 6M | 2M | 4M |
    | c 0.1M | 6M | 2M | 4M |

    $$
    \text{Gain}(\lbrace sc,\ top\rbrace,\lbrace top\rbrace)=4M\times3=12M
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
    \text{Gain}(\lbrace sc,\ ps,\ top\rbrace,\lbrace top\rbrace)=5.2M\times3+4M\times2=15.6M+8M=23.6M
    $$

    s 只算一次（取 ps 的 0.8M），所以 (b) 不等于 (a) 加上 ps 单独的 Gain 15.6M。

    **官方答案**：

    > (a) Every view costs 6M before. sc, s and c are answered from sc at cost 2M, each gaining 4M. Gain({sc, top view}, {top view}) = 4M × 3 = 12M.
    >
    > (b) ps, p and s are answered from ps (0.8M), each gaining 5.2M. sc and c are answered from sc (2M), each gaining 4M. Gain = 5.2M × 3 + 4M × 2 = 23.6M. (We do not consider the view "none".)

## NP-hardness { #sec-1-np-hardness }

### 选择性物化问题是 NP-hard 的 { #s15 }

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

**Selective Materialization Problem is NP-hard.** 接下来几页给出证明：先定义它的决策版本 SMD，再把一个已知 NP-complete 的问题 XC 在多项式时间内归约 (reduce) 到 SMD，使 XC 的答案为 yes 当且仅当构造出的 SMD 实例答案为 yes。

---

### 决策版本：SMD { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

**SMD (Selective Materialization Decision Problem)**：给定整数 $k$ 和实数 $J$，是否存在 $k$ 个视图的集合 $V$，使 $\text{Gain}(V\cup\lbrace\text{top view}\rbrace,\lbrace\text{top view}\rbrace)$ **is at least J**？

结论 **SMD is NP-hard**。优化问题不比它的决策版本容易：若能在多项式时间内求出最大 Gain，把它和 $J$ 比较就能回答 SMD。所以由 SMD 是 NP-hard 可推出 Selective Materialization Problem 也是 NP-hard。

---

### 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L11 Slide 17](../assets/slides/L11/s017.jpg){ .slide loading=lazy }

已知的 NP-complete 问题 **Exact Cover by 3-Sets (XC)**：

- **Instance**：集合 $X$ 有 $3q$ 个元素，$C$ 是由 $X$ 的若干个 **3 元素子集**组成的集合族。
- **Question**：$C$ 是否包含 $X$ 的一个 **exact cover**，即子集族 $C'\subseteq C$，使 $X$ 的每个元素**恰好出现在 $C'$ 的一个集合里**？

每个集合有 3 个元素且互不重叠，所以精确覆盖 $C'$ 恰好含 $q$ 个三元组，归约中因此取 $k=q$。

---

### 归约：把 XC 转换成 SMD { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

**Problem XC can be transformed to Problem SMD**。给定 XC 实例 $(X,C)$，构造一个四层的视图格：

1. **root node**：size **200**，第 1 层（相当于 top view）。
2. **bottom node**：size **1**，第 4 层（相当于 none）。
3. 每个元素 $x\in X$：建节点 $N_x$，size **50**，第 3 层，与 bottom 相连。
4. 每个三元组 $a=(x,y,z)\in C$：建节点 $N_a$，size **100**，第 2 层，与 root 以及 $N_x$、$N_y$、$N_z$ 相连。
5. 令 $k=q$，$J=400q$。

于是 $N_x$ 可以由 root 或**包含 $x$ 的 $N_a$** 算出。构造出的节点数为 $2+3q+\lvert C\rvert$，边数为 $3q+4\lvert C\rvert$，可在多项式时间内完成。

**为什么 $J=400q$**（只物化 root 时每个节点代价 200，bottom 不计入 Gain）：

- 物化一个 $N_a$：自身省 $200-100=100$，它的 3 个元素节点若还没被别的已选节点覆盖，各从 200 降到 100。所以一个 $N_a$ 最多贡献 $100+3\times100=400$。
- 物化一个 $N_x$：只有它自己受益，至多省 $200-50=150$。

---

### 归约的例子 { #s19 }

![L11 Slide 19](../assets/slides/L11/s019.jpg){ .slide loading=lazy }

实例：$X=\lbrace A,B,C,D,E,F\rbrace$，**q = 2**，$C=\lbrace(A,B,C),(B,C,D),(D,E,F)\rbrace$。图中 root（200）连三个三元组节点 $N_{ABC}$、$N_{BCD}$、$N_{DEF}$（各 100），它们分别连到 A、B、C，B、C、D，D、E、F 的元素节点（各 50，B、C、D 各有两个父节点），元素节点都连 bottom（1）。**k = 2**，**J = 400 × 2 = 800**。

选两个三元组节点时的 Gain：

| 选择 $V$ | 三元组节点自身 | 被覆盖的元素 | 元素节点 Gain | 总 Gain | $\ge800$？ |
|---|---|---|---|---|---|
| $\lbrace N_{ABC},N_{DEF}\rbrace$ | $2\times100=200$ | A,B,C,D,E,F（6 个） | $6\times100=600$ | **800** | 是 |
| $\lbrace N_{ABC},N_{BCD}\rbrace$ | 200 | A,B,C,D（4 个） | 400 | 600 | 否 |
| $\lbrace N_{BCD},N_{DEF}\rbrace$ | 200 | B,C,D,E,F（5 个） | 500 | 700 | 否 |

选元素节点的组合更差，例如 $\lbrace N_{ABC},N_E\rbrace$：$100+300+150=550$。只有精确覆盖 $\lbrace(A,B,C),(D,E,F)\rbrace$ 能达到 $J=800$。

---

### 结论：SMD 是 NP-hard { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

- **It is easy to verify that solving the problem SMD is equal to solving problem XC**：
    - XC 有精确覆盖 $C'$ 时，取 $V=\lbrace N_a: a\in C'\rbrace$ 共 $q$ 个视图。三元组节点自身省 $100q$，$3q$ 个元素节点各从 200 降到 100 共省 $300q$，合计 $400q=J$。
    - 反过来，若 $q$ 个视图中有 $m$ 个三元组节点、$q-m$ 个元素节点，则 $\text{Gain}\le100m+300m+150(q-m)=150q+250m\le400q$。要达到 $400q$ 必须 $m=q$，且这 $q$ 个三元组覆盖 $3q$ 个不同的元素，也就是精确覆盖。
- **Problem SMD is NP-hard**：XC 是 NP-complete，又能在多项式时间内归约到 SMD，所以 SMD 是 NP-hard，Selective Materialization Problem 也是 NP-hard。

---

## 贪心算法 { #sec-1-greedy-algorithm }

### 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }

第 21 页重画了第 9 页的视图格。第 22 页把 **pc 的大小从 4M 改成 6M**（红圈）。第 26 页起的贪心手算图中 sc 也画成 6M，所以贪心手算例子中 **pc = sc = 6M**，其余大小不变。

---

!!! quote "2026 课上老师补充（30 Oct）"
    *Since {p, c} → s, grouping by (p, c) gives the same number of rows as psc (6M), so materializing pc gives no benefit.*

### 贪心算法：benefit 的定义 { #s24 }

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

- **k = number of views to be materialized**（top view 之外）。
- 给定视图 $v$ 和已选定要物化的视图集合 $S$，定义选 $v$ 的**收益 (benefit)**：

$$
B(v,S)=\text{Gain}(S\cup\lbrace v\rbrace,S)
$$

即在已物化 $S$ 的基础上再物化 $v$，各视图访问代价的总下降量。

计算时只需看 **$v$ 的后代**（含 $v$ 自身，不含 none）：后代 $u$ 改从 $v$ 读取，只有当 $\lvert v\rvert$ 小于 $u$ 的**当前代价**时才有收益：

$$
B(v,S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)
$$

受益后代的当前代价都相同（记为 $c_0$）时，$B(v,S)=(c_0-\lvert v\rvert)\times$ 受益视图个数，例如 “5.2 × 3”。当前代价不同时分组相加，例如 “21 × 101 + 20 × 1”。

对 $S_0\subseteq S_1\subseteq S_2$ 有

$$
\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)
$$

所以贪心选出的集合的总 Gain = 各轮所选视图的 benefit 之和，例如 “15.6 + 5.9 = 21.5”。

---

### 贪心算法伪代码 { #s25 }

![L11 Slide 25](../assets/slides/L11/s025.jpg){ .slide loading=lazy }

```text
S ← {top view}
For i = 1 to k do
    Select that view v not in S such that B(v, S) is maximized
    S ← S ∪ {v}
Resulting S is the greedy selection
```

先把 top view 放入 $S$。之后做 $k$ 轮：每轮对每个还没选的视图 $v$，按**当前的** $S$ 计算 $B(v,S)$，选 benefit 最大的加入 $S$，再更新各视图的当前代价。每轮只看眼前收益最大的视图，所以贪心不保证得到全局最优解。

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

第 26–31 页逐行填写 benefit 表的 1st Choice 列，每页算一个候选视图。图中黄圈是已物化的视图（此时只有 psc），蓝虚线框是气泡里相减的两个大小，红虚线圈是候选 $v$ 及受它影响的后代。

设定：修改后的大小 psc 6M、pc 6M、ps 0.8M、sc 6M、p 0.2M、s 0.01M、c 0.1M、none 1，**k = 2**，不计 none。第 1 轮 $S=\lbrace psc\rbrace$，所有视图的当前代价都是 6M。

| 候选 $v$ | 页 | 受影响的视图（不含 none） | 每个省 | $B(v,\lbrace psc\rbrace)$ |
|---|---|---|---|---|
| pc | 26 | pc, p, c | $6-6=0$ | $0\times3=0$ |
| ps | 27 | ps, p, s | $6-0.8=5.2$ | $5.2\times3=$ **15.6** |
| sc | 28 | sc, s, c | $6-6=0$ | $0\times3=0$ |
| p | 29 | p | $6-0.2=5.8$ | $5.8\times1=5.8$ |
| s | 30 | s | $6-0.01=5.99$ | $5.99\times1=5.99$ |
| c | 31 | c | $6-0.1=5.9$ | $5.9\times1=5.9$ |

乘的个数 = $v$ 自身加后代的个数（不含 none）。1st Choice 列最大的是 **ps 的 15.6**，第 1 轮选 **ps**，$S=\lbrace psc,ps\rbrace$。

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

第 32–37 页填写 2nd Choice 列，黄圈变成 psc 和 ps 两个已物化视图。**先更新当前代价**：ps、p、s 现在从 ps 读取，为 0.8M。pc、sc、c 仍是 6M（c 不能由 ps 算出）。

| 候选 $v$ | 页 | 受益视图 | 计算 | $B(v,\lbrace psc,ps\rbrace)$ |
|---|---|---|---|---|
| pc | 32 | pc、c（p 打红叉） | $(6-6)\times2$ | 0 |
| ps | — | 已选 | — | — |
| sc | 33 | sc、c（s 打红叉） | $(6-6)\times2$ | 0 |
| p | 34 | p | $0.8-0.2$ | 0.6 |
| s | 35 | s | $0.8-0.01$ | 0.79 |
| c | 36 | c | $6-0.1$ | **5.9** |

pc 的后代 p 被打红叉：p 已经能从 ps 以 0.8M 读取，改读 pc（6M）不会更便宜，所以 pc 只乘 2 而不是 3。sc 的后代 s 同理。p、s 的收益要用新的当前代价 0.8M 去减，c 仍从 6M 减。

第 37 页：2nd Choice 列最大的是 **c 的 5.9**，第 2 轮选 **c**。**Two views to be materialized are 1. ps 2. c**：

$$
V=\lbrace ps,c\rbrace,\quad\text{Gain}(V\cup\lbrace\text{top view}\rbrace,\lbrace\text{top view}\rbrace)=15.6+5.9=21.5
$$

---

### ✍️ 练习 · 2026 课堂练习 (4 Nov) Ex.8 Q2 · 贪心算法选 3 个视图物化 { #EX26-4Nov-1 }

<span class="src src-ex26">2026 课堂练习 (4 Nov)</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：$S\leftarrow\lbrace a\rbrace$，重复 $k=3$ 次，每次选 $B(v,S)$ 最大的 $v\notin S$ 加入 $S$。$v$ 只对自己及后代 $u$（不计 none）中**当前代价大于 $\lvert v\rvert$** 的视图有收益，每个这样的 $u$ 的收益 = 当前代价 − $\lvert v\rvert$。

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

    选 **b**。之后 b, d, e, g, h 的当前代价变为 50，c, f 仍为 100。

    **Step 2：第 2 轮（S = {a, b}）**

    | 视图 | 计算（只算能降低代价的视图） | Benefit |
    |---|---|---|
    | c | c: 100→75 省 25，f: 100→75 省 25，e, g, h 当前 50 < 75 不受益 → $25\times2$ | 50 |
    | d | d: 50→20，g: 50→20 → $30\times2$ | 60 |
    | e | e, g, h: 50→30 → $20\times3$ | 60 |
    | f | f: 100→40 省 60，h: 50→40 省 10 → $60+10$ | **70** |
    | g | g: 50→1 → $49\times1$ | 49 |
    | h | h: 50→10 → $40\times1$ | 40 |

    选 **f**（70 最大）。h 已可从 b（50）读，改从 f（40）只省 10，所以 f 不是 $60\times2$。之后 f 和 h 的当前代价变为 40。

    **Step 3：第 3 轮（S = {a, b, f}）**

    | 视图 | 计算 | Benefit |
    |---|---|---|
    | c | 只有 c: 100→75 → $25\times1$（f 已是 40，e, g, h 也不受益） | 25 |
    | d | d: 50→20，g: 50→20 → $30\times2$ | **60** |
    | e | e: 50→30 省 20，g: 50→30 省 20，h: 40→30 省 10 → $20+20+10$ | 50 |
    | g | g: 50→1 → $49\times1$ | 49 |
    | h | h: 40→10 → $30\times1$ | 30 |

    选 **d**。

    **官方答案**（汇总表，括号为每轮选中的视图）：

    | View | First Choice (→ **b**) | Second Choice (→ **f**) | Third Choice (→ **d**) |
    |---|---|---|---|
    | b | **(250)** | | |
    | c | 125 | 50 | 25 |
    | d | 160 | 60 | **(60)** |
    | e | 210 | 60 | 50 |
    | f | 120 | **(70)** | |
    | g | 99 | 49 | 49 |
    | h | 90 | 40 | 30 |

    > The resulting views are b, f and d.

### ✍️ 练习 · 历年作业 HW3 Q6 · 存储预算 X 与查询概率 p(v) 下的视图选择 { #PHW3-Q6 }

<span class="src src-hwpast">历年作业 HW3 Q6</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    In the view materialization method discussed in class, there are two implicit assumptions.

    - The first assumption is that the objective is to find the fixed *number* of views for materialization. However, in general, different views are of different sizes and the same number of views may not occupy the same amount of storage. In a more realistic problem setting, we are given available memory of fixed *size* X.
    - The second assumption is that the probability that each possible view is queried is equal. However, in general, the probability that each possible view is queried is not equal.

    In order to relax the above two assumptions, we assume that we are given available memory of fixed size X and the probability that each view v is queried denoted by p(v). Please propose a solution for this problem setting.

??? success "分步解析与答案"
    **思路**：课上贪心有两个隐含假设：① 选**固定个数** $k$ 个视图，② 各视图被查询的**概率相同**。本题放宽为：① 存储空间上限 **X**，② 视图 $v$ 被查询的概率 $p(v)$。贪心算法要做以下改动：

    | 课上版本 | 本题要改成 |
    |---|---|
    | 每个受影响的视图权重相同 | 按查询概率 $p(v')$ 加权 |
    | 每轮选 $B(v,S)$ 最大 | 每轮选**单位空间的收益** $B(v,S)/C(v)$ 最大，且放得下 |
    | 选够 $k$ 个停止 | 剩余空间放不下任何视图时停止 |

    **Step 1：用概率加权的 benefit**

    课上的 benefit 中每个受益视图算 1 份（如 “5.2 × 3”）：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\lvert A(v,S)\rvert
    $$

    现在每个受益视图 $v'$ 改算 $p(v')$ 份，$B$ 就成了平均每次查询省下的代价。所有 $p$ 相等时选择结果不变。受益视图的原代价不同时（如贪心例子中 f 的 “60 + 10”），逐个算节省量，再乘各自的 $p(v')$ 相加。官方解答：

    > The benefit of choosing a view v given a selection set S, B(v, S), should be adapted according to the probability that each view is queried. Let A(v, S) be the set of all descendant views of v and v itself whose benefits are affected by v after we add v to S, and let p(v) be the probability that view v is queried. The new definition is
    > B(v, S) = |size of the "best" ancestor view of v − size of v| × Σ_{v' ∈ A(v, S)} p(v').

    **Step 2：按“单位空间收益”贪心**

    空间有限时，大视图的 benefit 可能大，但占的空间也多，同样的空间换小视图可能省得更多，所以比较 $B(v,S)/C(v)$。例如本章 psc 格的第 1 轮，ps 的 $B/C=15.6/0.8=19.5$，s 的 $B/C=5.99/0.01=599$，原版先选 ps，新版先选 s。流程：

    1. top view 必须先物化，所以一开始就从 X 扣掉它的大小。
    2. 每轮只考虑还没被选入 S 且放得下（$C(v)\le X$）的视图，选 $B(v,S)/C(v)$ 最大的。
    3. 每选一个就从 X 扣掉 $C(v)$，直到没有放得下的视图。

    官方解答：

    > The greedy algorithm is modified by changing the heuristic from the benefit of a view to the benefit of a view per unit space. Let C(v) be the cost (number of rows) of view v.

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

    官方伪代码印作 “v ∈ S”，应为 v ∉ S。

## 贪心算法的性能分析 { #sec-1-greedy-performance }

### 反例：第 1 轮，贪心选了 c { #s40 }
<span id="s41"></span><span id="s42"></span>

![L11 Slide 42](../assets/slides/L11/s042.jpg){ .slide loading=lazy }

??? abstract "查看第 40–41 页原图（逐步展示）"
    ![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }
    ![L11 Slide 41](../assets/slides/L11/s041.jpg){ .slide loading=lazy }

这个例子说明贪心不一定最优。**格的结构**（**k = 2**，不计 none）：

- top view a，大小 200。
- 第 2 层：b 100、c 99、d 100。
- 第 3 层四组，每组 **20 个**节点，每个大小 **97**：$p_i$ 只连 b，$q_i$ 同时连 b 和 c，$r_i$ 同时连 c 和 d，$s_i$ 只连 d。全部连到 none。
- 所以 b、c、d 各有 41 个后代（含自身，不含 none），例如 b 的是 b 加 20 个 p 加 20 个 q。

**第 1 轮**（$S=\lbrace a\rbrace$，所有视图当前代价 200），第 40–42 页依次算 b、c、d：

| 候选 | 页 | 计算 | benefit |
|---|---|---|---|
| b | 40 | $41\times(200-100)$ | 4100 |
| c | 41 | $41\times(200-99)$ | **4141** |
| d | 42 | $41\times(200-100)$ | 4100 |
| 任一 $p_i,q_i,r_i,s_i$ | — | $1\times(200-97)$ | 103 |

贪心选 **c**（4141，只比 b、d 多 41）。问题在于 c 的后代 q 组、r 组同时也是 b、d 的后代，选了 c 之后 b、d 能帮上的视图只剩一半。

---

### 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

**第 2 轮**（$S=\lbrace a,c\rbrace$）：c、q 组、r 组的当前代价变为 **99**，b、d、p 组、s 组仍是 **200**。

| 候选 | 受益视图 | 计算 | benefit |
|---|---|---|---|
| b | b 和 20 个 p（q 已是 99 < 100，不受益） | $21\times(200-100)$ | **2100** |
| d | d 和 20 个 s（r 已是 99，不受益） | $21\times(200-100)$ | **2100** |
| $p_i$ 或 $s_i$ | 自己 | $200-97$ | 103 |
| $q_i$ 或 $r_i$ | 自己 | $99-97$ | 2 |

第 43 页算 b，第 44 页算 d。b、d **平局**（2100），课件取 b（取 d 结果对称，同为 6241）。贪心结果：

$$
\text{Greedy: }V=\lbrace b,c\rbrace,\quad\text{Gain}(V\cup\lbrace\text{top view}\rbrace,\lbrace\text{top view}\rbrace)=4141+2100=6241
$$

---

### 最优解：b 与 d，Gain = 8200 { #s45 }

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

**最优解**：表中 2nd Choice 列换成“第 1 轮先选 b”的情形，$S=\lbrace a,b\rbrace$：

- **c**：c 和 r 组从 200 降到 99，各省 101。q 组已经由 b 以 100 服务，降到 99 各只省 **1**：

    $$
    B(c,\lbrace a,b\rbrace)=21\times101+20\times1=2121+20=2141
    $$

- **d**：d、r 组、s 组都从 200 降到 100，$41\times100=$ **4100**。

先 b 后 d：

$$
\text{Optimal: }V=\lbrace b,d\rbrace,\quad\text{Gain}=4100+4100=8200
$$

b 和 d 的后代（除 none）互不重叠，各拿满 $41\times100$，所以 8200 是最优。

---

### 贪心 / 最优 = 0.7611，下界 0.63 { #s46 }

![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

$$
\frac{\text{Greedy}}{\text{Optimal}}=\frac{6241}{8200}=0.7611
$$

- **If this ratio = 1, Greedy can give an optimal solution. If this ratio ≈ 0, Greedy may give a “bad” solution.**
- **Does this ratio has a “lower” bound? It is proved that this ratio is at least 0.63.** 这个下界对任何格、任何 $k$ 都成立，0.7611 只是本例的比值。

---

## 本章知识点速查 { #summary }

| 内容 | 公式 / 规则 |
|---|---|
| 访问代价 | 查询某视图的代价 = 能算出它的已物化视图中最小者的大小 |
| Gain | $\text{Gain}(S',S)$ = 物化 $S'$ 而非 $S$ 时各视图（不计 none）访问代价减少量之和 |
| 选择性物化 | 选 $k$ 个视图 $V$ 使 $\text{Gain}(V\cup\{\text{top view}\},\{\text{top view}\})$ 最大，NP-hard |
| NP-hard 归约 | XC → SMD：root 200、$N_a$ 100、$N_x$ 50、bottom 1，$k=q$，$J=400q$ |
| Benefit | $B(v,S)=\text{Gain}(S\cup\{v\},S)$ |
| 贪心 | $S\leftarrow\{\text{top view}\}$，做 $k$ 次：选 $v\notin S$ 使 $B(v,S)$ 最大，$S\leftarrow S\cup\{v\}$ |
| AVG | $\text{AVG}(p)=\sum_c A_{p,c}C_{p,c}\,/\sum_c C_{p,c}$（由 AVG 与 COUNT 两个物化视图） |
