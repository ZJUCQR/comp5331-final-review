# L11 · 数据仓库 (Data Warehouse)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(a)](../papers/final-2019.md#q8a) · [2020 Q4](../papers/final-2020.md#q4) · [2022 Q6](../papers/final-2022.md#q6)

## 数据仓库与 OLAP 基本概念 { #sec-1-dw-basics }

### 数据仓库 = OLAP { #s2 }

![L11 Slide 2](../assets/slides/L11/s002.jpg){ .slide loading=lazy }

---

### 为什么需要数据仓库：预计算结果 { #s3 }

![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }

---

!!! quote "2026 课上老师补充（28 Oct）"
    *A data warehouse stores the pre-computed answers (materialized views) of the queries that users are expected to ask, so a query can be answered immediately instead of being evaluated on the original databases.*

### 优点：查询响应快 { #s4 }

![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }

---

## 数据立方体与视图格 { #sec-1-cube-lattice }

### 例子：表 T（零件–供应商–客户–售价） { #s6 }

![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }

---

### 数据立方体 (Data Cube) { #s7 }

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

---

### GROUP BY 聚合查询与视图大小 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

---

### 视图格 (Lattice) 与各视图大小 { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

---

## 物化视图的代价与 Gain { #sec-1-materialization-gain }

### 情形一：物化全部视图 { #s10 }

![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }

---

### ✍️ 练习 · 历年作业 HW3 Q5 · 物化视图的优点与缺点 { #PHW3-Q5 }

<span class="src src-hwpast">历年作业 HW3 Q5</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    (a) Data warehouse requires materializations of some views. What are the advantages and disadvantages of materializations?

??? success "分步解析与答案"
    > **Advantages:** (1) We have a shorter query time. (2) It is easier for the users to perform data analysis.
    >
    > **Disadvantages:** (1) It requires additional storage. (2) Updates over original data require to update the materialized views.

### 情形二：只物化顶层视图 { #s11 }

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

---

### 情形三：物化顶层视图 + ps { #s12 }

![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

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
    官方解答：

    **(a)**

    > Yes. This could be obtained from the answer of Q3 only. The total access cost is 4GB only (the minimum access cost).
    > For each part p, we count the total number of records (denoted by C) in the answer of Q3 and insert a record (p, C) into the answer of Q4.

    **(b)**

    > No. This could be obtained from the original table. The total access cost is 20GB only (the minimum access cost).
    > For each supplier s, we count the total number of records (denoted by C) in the original table and insert a record (s, C) into the answer of Q5.

    **(c)**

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

### Gain 的定义与选择性物化问题 { #s13 }

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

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
    > (a) Every view costs 6M before. sc, s and c are answered from sc at cost 2M, each gaining 4M. Gain({sc, top view}, {top view}) = 4M × 3 = 12M.
    >
    > (b) ps, p and s are answered from ps (0.8M), each gaining 5.2M. sc and c are answered from sc (2M), each gaining 4M. Gain = 5.2M × 3 + 4M × 2 = 23.6M. (We do not consider the view "none".)

## NP-hardness { #sec-1-np-hardness }

### 选择性物化问题是 NP-hard 的 { #s15 }

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

---

### 决策版本：SMD { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

---

### 已知的 NP-complete 问题：Exact Cover by 3-Sets (XC) { #s17 }

![L11 Slide 17](../assets/slides/L11/s017.jpg){ .slide loading=lazy }

---

### 归约：把 XC 转换成 SMD { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

---

### 归约的例子 { #s19 }

![L11 Slide 19](../assets/slides/L11/s019.jpg){ .slide loading=lazy }

---

### 结论：SMD 是 NP-hard { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

---

## 贪心算法 { #sec-1-greedy-algorithm }

### 回到视图格：把 pc 改成 6M { #s21 }
<span id="s22"></span>

![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }

??? abstract "查看第 21 页原图（与第 9 页相同的格）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }

贪心手算例子中 **pc = sc = 6M**。

---

!!! quote "2026 课上老师补充（30 Oct）"
    *Since {p, c} → s, grouping by (p, c) gives the same number of rows as psc (6M), so materializing pc gives no benefit.*

### 贪心算法：benefit 的定义 { #s24 }

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

---

### 贪心算法伪代码 { #s25 }

![L11 Slide 25](../assets/slides/L11/s025.jpg){ .slide loading=lazy }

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
    官方答案：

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
    > The benefit of choosing a view v given a selection set S, B(v, S), should be adapted according to the probability that each view is queried. Let A(v, S) be the set of all descendant views of v and v itself whose benefits are affected by v after we add v to S, and let p(v) be the probability that view v is queried. The new definition is
    > B(v, S) = |size of the "best" ancestor view of v − size of v| × Σ_{v' ∈ A(v, S)} p(v').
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

---

### 反例：第 2 轮，贪心得到 b 与 c，Gain = 6241 { #s43 }
<span id="s44"></span>

![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

??? abstract "查看第 43 页原图（逐步展示）"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

---

### 最优解：b 与 d，Gain = 8200 { #s45 }

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

---

### 贪心 / 最优 = 0.7611，下界 0.63 { #s46 }

![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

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
