# L11 · 数据仓库 (Data Warehouse)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(a)](../papers/final-2019.md#q8a) · [2020 Q4](../papers/final-2020.md#q4) · [2022 Q6](../papers/final-2022.md#q6)

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### 数据仓库 = OLAP { #s2 }

![L11 Slide 2](../assets/slides/L11/s002.jpg){ .slide loading=lazy }

**Materialized view**：查询结果预先算好存盘，查询时直接读。

---

### 为什么需要数据仓库：预计算结果 { #s3 }

![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }

代价：多占存储，原始数据更新时要同步更新，故需选择**物化哪些**。

---

!!! quote "2026 课上老师补充（28 Oct）"
    板书：storage 存 “query $q_i$ → answer $a_i$” 对照表，问 $q_1$ 直接取 $a_1$。

    *A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### 优点：查询响应快 { #s4 }

![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }

part、supplier、customer 为 **dimension**，SP 为 **measure**。

!!! warning "易错点"
    考题常写 T(part, supplier, customer, **price**)；题目给的表总大小（10GB、20GB）= top view 大小。

---

### 数据立方体 (Data Cube) { #s7 }

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

表中一行 = cube 一格；group by 某些维 = 其余轴聚合压扁（压扁 supplier 得 pc）。

---

### GROUP BY 聚合查询与视图大小 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

**View size** = 结果行数（pc 为 3，c 为 2；不分组的 none 为 1）。c 可直接由 pc 算出：分组属性少的视图可由分组属性多的视图算出（格中的边）。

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

---

### 视图格 (Lattice) 与各视图大小 { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

$2^d$ 个 group-by 视图构成 lattice；**top view** psc 能算出所有视图，自身不能由别的算出。

- $u\preceq v$（$u$ 能由 $v$ 算出）⇔ attrs($u$) $\subseteq$ attrs($v$)。
- **Ancestor**：能算出 $u$ 的视图（含自身）；**descendant** 同理（ps 的后代：ps、p、s、none）。查询只能读某个**已物化祖先**。

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### 情形一：物化全部视图 { #s10 }

![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }

**Linear cost model**：查询代价 = 所读物化视图的大小（行数）。全物化总存储 13.11M（> 原表 6M）。

---

### ✍️ 练习 · 历年作业 HW3 Q5 · 物化视图的优点与缺点 { #PHW3-Q5 }

<span class="src src-hwpast">历年作业 HW3 Q5</span> <span class="ans ans-official">有官方解答</span> 知识点：[为什么需要数据仓库：预计算结果](#s3)、[优点：查询响应快](#s4)、[情形一：物化全部视图](#s10)

!!! question "题目（原文）"
    (a) Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?

??? success "分步解析与答案"
    **考场标准答法（English）**

    > **Advantages:** (1) We have a shorter query time. (2) It is easier for the users to perform data analysis.
    >
    > **Disadvantages:** (1) It requires additional storage. (2) Updates over original data require to update the materialized views.

!!! warning "易错点"
    “更新维护代价”不在课件上，最容易漏。

### 情形二：只物化顶层视图 { #s11 }

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

基准：所有查询读 psc，六个视图合计 36M；Gain 都相对此计算。

!!! warning "易错点"
    top view **必须**物化（不能由其他视图算出），总在集合里，不占 $k$ 的名额。

---

### 情形三：物化顶层视图 + ps { #s12 }

![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

$$
\operatorname{cost}(u,S)=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}
$$

ps、p、s 读 ps（0.8M），pc、sc、c 读 psc（6M）：合计 20.4M，比 36M 少 15.6M。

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
    **思路**：① 目标分组属性 ⊆ 物化视图分组属性；② 聚合值能由已存值算出。代价 = 所读物化视图大小之和。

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

    **Step 1：(a) Q4 —— Yes，只用 Q3，4GB**

    $$
    Q_4(p)=\sum_{c} Q_3(p,c)
    $$

    官方解答原文：

    > Yes. This could be obtained from the answer of Q3 only. The total access cost is 4GB only (the minimum access cost).
    > For each part p, we count the total number of records (denoted by C) in the answer of Q3 and insert a record (p, C) into the answer of Q4.

    **Step 2：(b) Q5 —— No，只能用原表 T，20GB**（supplier 已被聚合掉）

    > No. This could be obtained from the original table. The total access cost is 20GB only (the minimum access cost).
    > For each supplier s, we count the total number of records (denoted by C) in the original table and insert a record (s, C) into the answer of Q5.

    **Step 3：(c) Q7 —— No，需要 Q3 + Q6，8GB**（AVG 需按记录数加权）

    $$
    Q_7(p)=\frac{\sum_{c} A_{p,c}\times C_{p,c}}{\sum_{c} C_{p,c}}
    $$

    $A_{p,c}$：Q6 中的均价；$C_{p,c}$：Q3 中的记录数。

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

    也可用 Q1 (SUM) + Q3 (COUNT)：$Q_7(p)=\sum_c S_{p,c}/\sum_c C_{p,c}$，同样 8GB。

    **考场标准答法（English）**

    > (a) Yes. Q4 can be obtained from the answer of Q3 only. For each part p, we sum up the numbers of records of all (p, c) combinations in the answer of Q3 (denoted by C) and insert a record (p, C) into the answer of Q4. The minimum access cost is 4GB.
    >
    > (b) No. None of Q1, Q3 and Q6 keeps the attribute supplier, so we must use the original table. For each supplier s, we count the total number of records C in the original table and insert (s, C) into the answer of Q5. The minimum access cost is 20GB.
    >
    > (c) No. We need the materialized answers of Q3 and Q6. For each part p, AVG = Σ_c (A × C) / Σ_c C, where A is the average price of (p, c) from Q6 and C is the number of records of (p, c) from Q3; we insert (p, AVG) into the answer of Q7. The minimum access cost is 4 + 4 = 8GB.

!!! warning "易错点"
    (a) 是把 Q3 的**计数值相加**，不是数 Q3 的行数（那是不同客户数）。

### Gain 的定义与选择性物化问题 { #s13 }

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

$$
\text{Gain}(S',S)=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big),\quad S\subseteq S'
$$

ps 的 Gain $=5.2\times3=15.6$（ps、p、s 各 $6\to0.8$）。

!!! tip "考点"
    - *Gain(S', S) is the total reduction of the query (access) cost over all views when we materialize the views in S' instead of S. The cost of answering a query on view u is the size of the smallest materialized view from which u can be computed.*
    - **不计 none**（2020 Final Q4：“Assume that we do not consider ‘none 1’”）；未说明时也按此约定并注明 *(we do not consider the view “none”)*。

!!! warning "易错点"
    后代新代价要和**当前代价**比较，变小才有 Gain。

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
    Cost_bef 全为 6M，不计 none。

    **Step 1：(a) after = {sc, top}**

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
    s 有两个已物化祖先（ps 0.8M、sc 2M），取 0.8M，故 (b) ≠ (a) + 15.6M。

## NP-hardness { #sec-1-np-hardness }

### 选择性物化问题是 NP-hard 的 { #s15 }

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

---

### 决策版本：SMD { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

!!! tip "考点"
    *The optimization problem is at least as hard as its decision version: if we could find the maximum gain in polynomial time, we could answer SMD by comparing the maximum gain with J. Since SMD is NP-hard, the Selective Materialization Problem is NP-hard.*

---

### 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L11 Slide 17](../assets/slides/L11/s017.jpg){ .slide loading=lazy }

精确覆盖 $C'$ 恰好含 $q$ 个三元组（故归约中 $k=q$）。

---

!!! quote "2026 课上老师补充（30 Oct）"
    $X=\{A,\dots,F\}$：$C=\{(A,B,C),(B,C,D),(D,E,F)\}$ → **Yes**（$\{ABC,DEF\}$）；$C=\{(A,B,C),(B,C,D),(B,E,F)\}$ → **No**（都含 B）。

    *An exact cover is a subcollection C' ⊆ C such that every element of X occurs in exactly one set of C'.*

### 归约：把 XC 转换成 SMD { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

构造（多项式时间）：

1. **root** size 200（top view）；**bottom** size 1（none）。
2. 每个元素 $x\in X$：$N_x$ size 50，连 bottom。
3. 每个三元组 $a=(x,y,z)\in C$：$N_a$ size 100，连 root 及 $N_x,N_y,N_z$。
4. $k=q$，$J=400q$。

一个 $N_a$ 最多贡献 $100+3\times100=400$；一个 $N_x$ 至多 150。

- (⇒) 精确覆盖 $C'$ 的 $q$ 个 $N_a$：$100q+300q=400q=J$。
- (⇐) $m$ 个 $N_a$、$q-m$ 个 $N_x$：$\text{Gain}\le400m+150(q-m)\le400q$，取等须 $m=q$ 且覆盖 $3q$ 个不同元素，即精确覆盖。

!!! tip "考点"
    - 能复述构造：*Create a root node of size 200, a bottom node of size 1, a node Nx of size 50 for each element x (connected to the bottom node), a node Na of size 100 for each 3-set a = (x, y, z) in C (connected to the root, Nx, Ny and Nz). Set k = q and J = 400q.*
    - 能解释 400 从哪来：*each selected Na saves 100 for itself and 100 for each of its 3 element nodes.*

---

### 归约的例子 { #s19 }

![L11 Slide 19](../assets/slides/L11/s019.jpg){ .slide loading=lazy }

$k=2$，$J=800$：只有 $\{N_{ABC},N_{DEF}\}$ 达到 $200+600=800$（$\{N_{ABC},N_{BCD}\}$ 600，$\{N_{BCD},N_{DEF}\}$ 700）。

---

### 结论：SMD 是 NP-hard { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

XC (NP-complete) → 多项式归约到 SMD → SMD NP-hard → 优化版本 NP-hard。

!!! tip "考点"
    “Why do we use a greedy algorithm for view selection?” *Because the selective materialization problem is NP-hard (proved by a reduction from Exact Cover by 3-Sets), there is unlikely to be a polynomial-time exact algorithm, so we use a greedy heuristic, whose gain is guaranteed to be at least 63% of the optimal gain.*

---

## 贪心算法 { #sec-1-greedy-algorithm }

### 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }

贪心手算例子中 **pc = sc = 6M**，其余不变。

---

!!! quote "2026 课上老师补充（30 Oct）"
    *Since {p, c} → s (p and c uniquely determine s), grouping by (p, c) gives the same number of rows as grouping by (p, s, c). Thus the view pc has the same size as the top view psc (6M), and materializing pc gives no benefit.*

### 贪心算法：benefit 的定义 { #s24 }

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

$$
B(v,S)=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)
$$

当前代价相同时写成 “5.2 × 3”，不同则分组相加（“21 × 101 + 20 × 1”）。$\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)$，故贪心总 Gain = 各轮 benefit 之和。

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

!!! warning "易错点"
    每轮按当前 $S$ 更新代价并重算所有 benefit；平局写明 *tie, we pick … arbitrarily*。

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

第 1 轮选 **ps**（15.6）。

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

第 2 轮：p、s 当前代价已是 0.8M，pc、sc 变 “× 2”；选 **c**（5.9），Gain = 21.5。

!!! tip "考点（2020 Final Q4、EX08 Q2 的答题格式）"
    *“Please show all steps (e.g., a table showing the benefit of each view for each possible view selection).”* 表：行 = 候选视图，列 = 1st/2nd/… choice，每格写 “(当前代价 − 大小) × 个数 = 值” 或分段和（“60 + 10”），圈出每列最大值；结尾 *The views selected by the greedy algorithm are …*。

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

    选 **f**。之后 f、h 当前代价 40。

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

    **最终答案**：Resulting views = **{b, f, d}**；总 Gain = $250+70+60=380$。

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
    **Step 1：用概率加权的 benefit**（$A(v,S)$：受 $v$ 影响的视图集合，含 $v$ 及其后代）

    原定义 $\lvert\dots\rvert\times\lvert A(v,S)\rvert$ 改为：

    $$
    B(v,S)=\lvert\text{size of the best ancestor view of }v-\text{size of }v\rvert\times\sum_{v'\in A(v,S)}p(v')
    $$

    **Step 2：按单位空间收益 $B(v,S)/C(v)$ 贪心**（$C(v)$：视图行数）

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

    官方伪代码印作 “v ∈ S”，考场写 v ∉ S。

    **考场标准答法（English）**

    > The benefit of choosing a view v given a selection set S, B(v, S), should be adapted according to the probability that each view is queried. Let A(v, S) be the set of all descendant views of v and v itself whose benefits are affected by v after we add v to S, and let p(v) be the probability that view v is queried. The new definition is
    > B(v, S) = |size of the "best" ancestor view of v − size of v| × Σ_{v' ∈ A(v, S)} p(v').
    > The greedy algorithm is modified by changing the heuristic from the benefit of a view to the benefit of a view per unit space. Let C(v) be the cost (number of rows) of view v.
    > S ← {top view}; X ← X − C(top view);
    > while there exists a view v ∉ S with C(v) ≤ X: select the view v ∉ S with C(v) ≤ X such that B(v, S)/C(v) is maximized; S ← S ∪ {v}; X ← X − C(v).
    > Output S.

!!! warning "易错点"
    两处修改（概率加权 + 单位空间收益）都要写；先扣除 top view 的空间。

## 贪心算法的性能分析 { #sec-1-greedy-performance }

### 反例：第 1 轮，贪心选了 c { #s40 }
<span id="s41"></span><span id="s42"></span>

![L11 Slide 42](../assets/slides/L11/s042.jpg){ .slide loading=lazy }

??? abstract "查看第 40–41 页原图（逐步展示）"
    ![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }
    ![L11 Slide 41](../assets/slides/L11/s041.jpg){ .slide loading=lazy }

$p_i$ 只连 b，$q_i$ 连 b、c，$r_i$ 连 c、d，$s_i$ 只连 d；b、c、d 各有 41 个后代（不含 none）。第 1 轮选 **c**（$41\times101=4141$；单个 $p_i$ 等仅 103）。

---

### 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

第 2 轮 b、d 平局：$21\times100=2100$（q、r 组已由 c 以 99 服务）；$q_i$、$r_i$ 仅 2，$p_i$、$s_i$ 103。贪心 $\{b,c\}$：$4141+2100=6241$。

!!! warning "易错点"
    第 2 轮 b 的受益个数是 **21** 不是 41。

---

### 最优解：b 与 d，Gain = 8200 { #s45 }

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

若先选 b：$B(c,\{a,b\})=21\times101+20\times1=2141$，$B(d,\{a,b\})=41\times100=4100$。最优 $\{b,d\}$：$4100+4100=8200$（后代不重叠）。

---

### 贪心 / 最优 = 0.7611；下界 0.63 { #s46 }

![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

$$
\frac{\text{Greedy}}{\text{Optimal}}=\frac{6241}{8200}=0.7611
$$

!!! tip "考点"
    *The greedy algorithm is not always optimal. For example, greedy picks c first (benefit 4141 > 4100) and gets a total gain of 6241, while the optimal choice {b, d} gives 8200; the ratio is 0.7611. However, it is proved that the gain of the greedy algorithm is always at least 0.63 (≈ 1 − 1/e) of the optimal gain.*

---

## 本章知识点速查 { #summary }

$$
\begin{aligned}
\operatorname{cost}(u,S)&=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}\\
\text{Gain}(S',S)&=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)\\
B(v,S)&=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)\\
\text{AVG}(p)&=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}
\end{aligned}
$$

```text
1. S ← {top view}；各视图当前代价 = top view 大小
2. 重复 k 次：对每个 v ∉ S 算 B(v,S)，选最大者（平局注明），
   S ← S ∪ {v}；v 的后代当前代价 = min(原代价, |v|)
3. 输出 S；总 Gain = 各轮 benefit 之和
```

| 例子 | 结果 |
|---|---|
| 原始格，物化 top + ps | Gain = 5.2 × 3 = 15.6M |
| 贪心（pc = sc = 6M，k = 2） | ps（15.6）→ c（5.9），Gain 21.5M |
| 贪心反例（k = 2） | 贪心 {c, b} 6241；最优 {b, d} 8200；比值 0.7611（下界 0.63） |

- **NP-hard**：XC → SMD；root 200、$N_a$ 100、$N_x$ 50、bottom 1；$k=q$，$J=400q$。
- SUM/COUNT/MAX/MIN 可上卷，AVG 需 COUNT 加权；被聚合掉的维度只能回原表。
