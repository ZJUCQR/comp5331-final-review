# L13 · 数据流 (Data Stream)

!!! abstract "历年 Final 考到本章"
    [2019 Q10](../papers/final-2019.md#q10) · [2019 Q10（版本2）](../papers/final-2019.md#q10-v2)

## 本章导学 { #intro }

数据流 (data stream) **无界 (unbounded)**、**高速 (high speed)**、内存有限，只能边来边处理（one pass、**实时 (real-time)**）。本章在数据流上挖掘**频繁项 (frequent items)**：

1. **问题**：频率 $\ge sN$ 的项是频繁项。内存有限，只能给**近似答案 (approximate answer)**，好坏用**误报 (false positive)/漏报 (false negative)** 和 **ε-deficient synopsis（ε-亏损摘要）** 的三个条件衡量。
2. **整个数据流 (entire data stream) 上的三个频繁项算法**：
    - **Sticky Sampling**：随机算法，输入 $s,\varepsilon,\delta$。它以至少 $1-\delta$ 的概率满足 ε-deficient，平均内存与流长 $N$ 无关。
    - **Lossy Counting**：确定性算法，输入 $s,\varepsilon$。它 100% 满足 ε-deficient，内存随 $N$ 按对数增长。
    - **Space-Saving**：确定性算法，输入 $s,M$。内存固定为 $M$ 个 entry，最大误差 $E\le 1/M$。
3. **滑动窗口 (sliding window)**：只关心最近一段数据，按批 (batch) 存摘要，旧批整批过期、整批删除。

**考法**：2019 Final Q10（20 分）Space-Saving + 按批滑动窗口，求最大误差（1/85）；2026 HW3 Q2 证明 Sticky Sampling 以 $\ge 1-\delta$ 概率 ε-deficient 并比较三算法，Q3 按批滑动窗口 + Space-Saving；作业/课堂练习：判断误报漏报、判定 ε-deficient、手算三个算法每一步的存储与输出。要会：**英文定义**、**三算法逐步手算**、**公式（$t$、$w$、内存、$E\le 1/M$）代数**。

## 从静态数据到数据流 { #sec-1-static-to-stream }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

任务仍是 Association / Clustering / Classification，但输入是 **Unbounded Data（无界数据）**，要求 **Real-time Processing（实时处理）**：

- **无界**：不可能先全部存下来再挖掘（静态数据则可反复扫描，如 Apriori 扫 $k$ 遍、FP-growth 扫两遍）。
- **实时**：边到达边处理，结果随时可用。
- 因此算法通常**只看每个数据一遍 (one pass)**，内存里只保留很小的**统计摘要 (synopsis/summary)**。

### 数据流的图示 (Data Streams) { #s4 }

![L13 Slide 4](../assets/slides/L13/s004.jpg){ .slide loading=lazy }

**Each point: a transaction**，按到达顺序从左（Less recent）到右（More recent）。

- 本章前半部分讲**频繁项 (frequent item)**，练习和考题通常把每个数据点简化为**一个项**（如 "I4, I1, I3, I2, …"），此时流长 $N$ = 项出现的总次数（[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18) 的 "current length of the stream (or total no. of occurrences of items)"）。

### 传统数据挖掘 vs 数据流挖掘 { #s5 }

![L13 Slide 5](../assets/slides/L13/s005.jpg){ .slide loading=lazy }

| | Traditional Data Mining（传统数据挖掘） | Data Stream Mining（数据流挖掘） |
|---|---|---|
| **Data Type（数据类型）** | Static Data of Limited Size（大小有限的静态数据） | Dynamic Data of **Unlimited** Size (which arrives at **high speed**)（大小无限的动态数据，而且高速到达） |
| **Memory（内存）** | Limited（有限） | Limited → More challenging（同样有限，但更难） |
| **Efficiency（效率）** | Time-Consuming（可以很耗时） | Efficient（必须高效） |
| **Output（输出）** | Exact Answer（精确答案） | Approximate (or Exact) Answer（近似答案，有时也能精确） |

数据流挖掘接受**近似答案**，以换取小内存和高速度（内存装不下每个项的精确计数）。

!!! tip "考点"
    简答题 "What are the differences between traditional data mining and data stream mining?" 可以按这四行回答：*"(1) Data type: traditional data mining handles static data of limited size, while data stream mining handles dynamic data of unlimited size arriving at high speed. (2) Memory: both are limited, but it is more challenging for data streams. (3) Efficiency: traditional mining can be time-consuming, while stream mining must be efficient (real-time). (4) Output: traditional mining gives exact answers, while stream mining usually gives approximate answers."*

### 整个数据流 (Entire Data Streams) { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

**Obtain the data mining results from all data points read so far**：结果反映从流开始到现在的全部历史，$N$ 一直增大。

### 滑动窗口 (Sliding Window) { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

**Obtain the data mining results over a sliding window**：只看最近的 $W$ 个数据（或最近一段时间）。新数据进来窗口右滑，最老的数据滑出、不再参与计算。用于只关心"最近"的应用（如最近一小时的热门商品）。

## 数据流上的频繁项问题 { #sec-1-frequent-item-problem }

### 问题定义：数据流上的频繁项 (Frequent Item over Data Streams) { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

- 设 $N$ 为数据流的长度（到目前为止读到了多少个数据）。
- 设 $s$ 为**支持度阈值 (support threshold)**，用**分数**表示（例如 20%）。
- **Problem**：找出所有**频率 (frequency) $\ge sN$** 的项。
- **频率**：项在流中**出现的次数**，即 true frequency（真实频率），记作 $f_0$。阈值 $s$ 是**分数**，乘以当前长度 $N$ 才是计数门槛 $sN$；$N$ 增长，$sN$ 也增长。
- 例：流 a, b, a, c, a，$N=5$，$s=0.4$，$sN=2$；a = 3 频繁，b、c = 1 不频繁。
- 不能直接精确计数：不同项的个数可能极大，内存不够每个项一个计数器，所以只能给近似答案。

### 精确输出 vs 数据流算法的输出 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

- **静态数据（精确，正确答案）**：Frequent item: $I_1$；Infrequent item: $I_2$、$I_3$。
- **数据流算法输出**：Frequent item: $I_1$、$I_3$；Infrequent item: $I_2$。

$I_3$ 实际不频繁却被判为频繁，即误报 (false positive)。

## 误报、漏报与 ε-deficient synopsis { #sec-1-epsilon-deficient }

### 误报 (False Positive) { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

- **False Positive（误报）**：该项**被算法判为 frequent**，但**实际上 infrequent**。上例（[精确输出 vs 数据流算法的输出](#s12)）中 $I_3$ 是误报，No. of false positives = 1。
- "The algorithm has no false positives" = **All true infrequent items are classified as infrequent items in the algorithm output**。

| | 算法判为 frequent | 算法判为 infrequent |
|---|---|---|
| **真实 frequent** | 判对（true positive） | **漏报 false negative** |
| **真实 infrequent** | **误报 false positive** | 判对（true negative） |

!!! tip "考点"
    英文定义：*"A false positive is an item which is classified as a frequent item by the algorithm, but in fact it is infrequent."* *"No false positive" means "all true infrequent items are classified as infrequent items in the algorithm output".*

### 漏报 (False Negative) { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

- 例：Expected Output：Frequent $I_1$、$I_3$；Infrequent $I_2$。Algorithm Output：Frequent $I_1$；Infrequent $I_2$、$I_3$。
- **False Negative（漏报）**：该项**被算法判为 infrequent**，但**实际上 frequent**。上例 $I_3$ 是漏报：No. of false negatives = 1，No. of false positives = 0。
- "The algorithm has no false negatives" = **All true frequent items are classified as frequent items in the algorithm output**。
- 后面的 ε-deficient synopsis 把"**没有漏报**"作为硬性条件（条件 1），对误报只做有限约束（条件 3）。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q1 · 找出假阳性与假阴性 { #EX26-4Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q1（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[误报 (False Positive)](#s13)、[漏报 (False Negative)](#s14)

!!! question "题目（原文）"
    **Q1 False Positives/False Negatives**

    Consider the following data stream algorithms for mining frequent items. An ideal algorithm is the algorithm which gives the correct frequent items and the correct infrequent items.

    | Algorithm | Output: Frequent Items | Output: Infrequent Items |
    |---|---|---|
    | Ideal Algorithm | I1, I2 | I3, I4 |
    | Algorithm 1 | I1 | I2, I3, I4 |
    | Algorithm 2 | I1, I2, I3 | I4 |
    | Algorithm 3 | I1, I3 | I2, I4 |

    For each of the above algorithms (except Ideal Algorithm), please list all false positives and all false negatives.

??? success "分步解析与答案"
    **思路**：Ideal Algorithm 的输出即真实情况（I1、I2 频繁；I3、I4 不频繁），逐个 item 对比：判 frequent 但真实 infrequent → FP；判 infrequent 但真实 frequent → FN。

    | Item | 真实 | Alg. 1 输出 | Alg. 2 输出 | Alg. 3 输出 |
    |---|---|---|---|---|
    | I1 | 频繁 | 频繁 ✓ | 频繁 ✓ | 频繁 ✓ |
    | I2 | 频繁 | 不频繁 ✗ → FN | 频繁 ✓ | 不频繁 ✗ → FN |
    | I3 | 不频繁 | 不频繁 ✓ | 频繁 ✗ → FP | 频繁 ✗ → FP |
    | I4 | 不频繁 | 不频繁 ✓ | 不频繁 ✓ | 不频繁 ✓ |

    **最终答案（老师 2026 年 4 Nov 课上的答案，“/” 表示没有）**

    | | false +ve | false −ve |
    |---|---|---|
    | Alg. 1 | / | I2 |
    | Alg. 2 | I3 | / |
    | Alg. 3 | I3 | I2 |

    **考场标准答法（English）**

    - Algorithm 1: false positives: none. False negatives: I2 (I2 is truly frequent but is output as an infrequent item).
    - Algorithm 2: false positives: I3 (I3 is truly infrequent but is output as a frequent item). False negatives: none.
    - Algorithm 3: false positives: I3. False negatives: I2.

!!! warning "易错点"
    - 判断标准永远是 **Ideal Algorithm（真实答案）**；某一类没有时明确写 none（或 “/”）。

### 引入误差参数 ε { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

**We need to introduce an input error parameter ε**：ε 由用户给定（0 到 1 之间），规定估计频率与真实频率最多差 $\varepsilon N$。ε 越小越精确，但通常要更多内存。

### 估计频率与误差上界 εN { #s16 }
<span id="s17"></span>

![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }

- 静态：**Store the statistics of all items**（**真实频率**）：$I_1$: 10，$I_2$: 8，$I_3$: 12。
- 数据流：**Estimate the statistics of all items**（**估计频率**）：$I_1$: 10，$I_2$: 4，$I_3$: 10。
- **N: total no. of occurrences of items**，**N = 20**，**ε = 0.2**，所以 **εN = 4**。

| Item | True Frequency | Estimated Frequency | Diff. D | $D\le\varepsilon N$ ? |
|---|---|---|---|---|
| $I_1$ | 10 | 10 | 0 | Yes |
| $I_2$ | 8 | 4 | 4 | Yes |
| $I_3$ | 12 | 10 | 2 | Yes |

$I_2$ 的 $D=4$ **恰好等于** $\varepsilon N$，条件是"$\le$"，仍满足。三个项误差都 $\le\varepsilon N$，即 [ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18) 条件 2。

!!! info "直观理解：为什么估计值都偏小？"
    Sticky Sampling 和 Lossy Counting 只会**少数**，估计值是真实频率的**下界**，$D=f_0-f\ge 0$。Space-Saving 则用 $f+\Delta$ 作为**上界**（[Space-Saving 算法步骤](#s39)）。

### ε-deficient synopsis（ε-亏损摘要）的三个条件 { #s18 }

![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }

本章最核心的定义（必须能用英文默写）：

- 设 $N$ 为流的当前长度（或项的总出现次数）。
- 设 $\varepsilon$ 为输入参数（0 到 1 之间的实数）。
- 如果算法的输出满足下面三个性质，就说算法维护了一个 **ε-deficient synopsis**：
    - **Condition 1**：**没有漏报 (There is no false negative)**，即所有真正的频繁项都在输出中被判为频繁。
    - **Condition 2**：估计频率与真实频率之差**至多为** $\varepsilon N$。
    - **Condition 3**：所有**真实频率小于** $(s-\varepsilon)N$ 的项都在输出中被判为**不频繁**。

用数学语言写（$f_0(e)$ 为真实频率，$\hat f(e)$ 为估计频率）：

$$
\begin{aligned}
&\text{C1: } f_0(e)\ge sN\ \Rightarrow\ e \text{ is output as frequent}\\
&\text{C2: } \lvert \hat f(e)-f_0(e)\rvert\le\varepsilon N \text{ for every item } e\\
&\text{C3: } f_0(e)<(s-\varepsilon)N\ \Rightarrow\ e \text{ is output as infrequent}
\end{aligned}
$$

```text
真实频率 f0:  0 ────────────── (s-ε)N ──────────────── sN ──────────────→
             [  必须判为 infrequent  ][ 灰色地带：怎么判都行 ][ 必须判为 frequent ]
                    (条件 3)              (允许误报)               (条件 1)
```

- 灰色地带 $[(s-\varepsilon)N,\ sN)$ 的误报是**允许的**；"deficient" 指每个计数最多"亏" $\varepsilon N$。
- 隐含要求 $\varepsilon<s$（否则条件 3 无意义），常取 ε 远小于 s。

!!! example "例子 / 手算演示"
    $N=20$，$s=0.3$，$\varepsilon=0.1$。先算三个门槛：$sN=6$，$\varepsilon N=2$，$(s-\varepsilon)N=0.2\times 20=4$。
    真实频率：A = 7，B = 5，C = 3。所以 A 真频繁；B 在灰色地带 $[4,6)$；C 低于 4，必须判不频繁。

    | 算法 | 估计 (A, B, C) | 输出 frequent | C1 无漏报 | C2 误差 $\le 2$ | C3 | 结论 |
    |---|---|---|---|---|---|---|
    | X | 6, 5, 2 | A, B | A 已报 ✓ | 1, 0, 1 ✓ | C 判不频繁 ✓ | **是** ε-deficient |
    | Y | 7, 5, 3 | A, C | ✓ | 0, 0, 0 ✓ | C（3 < 4）被报 ✗ | 不是 |
    | Z | 3, 5, 3 | A, B | ✓ | A 误差 4 > 2 ✗ | ✓ | 不是 |
    | W | 7, 5, 3 | B | A 漏报 ✗ | ✓ | ✓ | 不是 |

    算法 X 把 B 报成频繁是误报，但 B 在灰色地带，**允许**。

!!! info "直观理解：一个统一的输出规则同时满足三个条件"
    假设估计值 $\hat f$ 满足 $f_0-\varepsilon N\le\hat f\le f_0$（只少数、最多少 $\varepsilon N$）。规定输出规则为"$\hat f+\varepsilon N\ge sN$ 就判为频繁"，则：

    - C1：若 $f_0\ge sN$，则 $\hat f+\varepsilon N\ge f_0\ge sN$，一定输出；
    - C2：由假设，误差 $\le\varepsilon N$；
    - C3：若 $f_0<(s-\varepsilon)N$，则 $\hat f+\varepsilon N\le f_0+\varepsilon N<sN$，一定不输出。

    这正是 Sticky Sampling 和 Lossy Counting 的输出规则 $f+\varepsilon N\ge sN$（[Sticky Sampling 算法步骤](#s24)、[Lossy Counting 算法步骤](#s29)）：门槛降低 $\varepsilon N$ 以补偿"少数"。

!!! tip "考点"
    1. **英文定义**：*"An algorithm maintains an ε-deficient synopsis if its output satisfies: (1) there is no false negative, i.e., all true frequent items are classified as frequent items; (2) the difference between the estimated frequency and the true frequency is at most εN; (3) all items whose true frequencies are less than (s−ε)N are classified as infrequent items."*
    2. **判定题**：先算 $\varepsilon N$ 与 $(s-\varepsilon)N$，再逐条检查三个条件；不满足时指出**违反了哪一条、哪个项**。
    3. 条件 3 是**严格小于** $(s-\varepsilon)N$；恰好等于的项属于灰色地带。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q2 · 判断是否为 ε-deficient synopsis { #EX26-4Nov-3 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q2（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[估计频率与误差上界 εN](#s17)、[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18)

!!! question "题目（原文）"
    **Q2 ε–deficient synopsis**

    Consider N = 10. Suppose s = 0.4 and ε = 0.2.

    | Item | Frequency: Ideal Algorithm | Algorithm 1 | Algorithm 2 | Algorithm 3 |
    |---|---|---|---|---|
    | I1 | 4 | 7 | 2 | 3 |
    | I2 | 3 | 3 | 2 | 2 |
    | I3 | 2 | 2 | 1 | 1 |
    | I4 | 1 | 1 | 1 | 1 |

    Suppose each algorithm has the following output. An ideal algorithm is the algorithm which gives the correct frequent items and the correct infrequent items.

    | Algorithm | Output: Frequent Items | Output: Infrequent Items |
    |---|---|---|
    | Ideal Algorithm | I1 | I2, I3, I4 |
    | Algorithm 1 | I1 | I2, I3, I4 |
    | Algorithm 2 | I1, I2, I3 | I4 |
    | Algorithm 3 | I1, I2, I3, I4 | - |

    Which algorithm(s) (except Ideal Algorithm) has/have an ε-deficient synopsis? Why?

    Which algorithm(s) (except Ideal Algorithm) does/do not have an ε-deficient synopsis? Why?

??? success "分步解析与答案"
    **思路**：算阈值，再逐条检查 [ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18) 的三个条件；有一条不满足就 “does NOT have”。

    **Step 1 · 算阈值**

    $$
    sN=0.4\times10=4,\qquad \varepsilon N=0.2\times10=2,\qquad (s-\varepsilon)N=(0.4-0.2)\times10=2
    $$

    - 真正频繁（真实频率 $\ge sN=4$）：只有 I1（4）。
    - 真实频率 **严格小于** $(s-\varepsilon)N=2$ 的：只有 I4（1）。I3 的真实频率恰好是 2，不算“小于 2”，处在灰色地带。

    **Step 2 · 逐条检查**

    | | Cond. 1：I1 被报成 frequent？ | Cond. 2：各 item 的 ∣估计 − 真实∣ ≤ 2？ | Cond. 3：I4 被报成 infrequent？ | 结论 |
    |---|---|---|---|---|
    | Alg. 1 | ✓ | I1: 7 − 4 = **3 > 2 ✗**；I2、I3、I4: 0, 0, 0 | ✓ | does NOT have |
    | Alg. 2 | ✓ | 2, 1, 1, 0 ✓ | ✓ | **has** |
    | Alg. 3 | ✓ | 1, 1, 1, 0 ✓ | I4 被报成 frequent **✗** | does NOT have |

    （Alg. 2 把 I2、I3 报成 frequent 是 false positive，但 I2 = 3、I3 = 2 都不小于 2，在灰色地带，允许。）

    **最终答案（老师 2026 年课上的答案）**

    $\varepsilon N=2$，$(s-\varepsilon)N=2$。

    - **Alg. 1** does NOT have an ε-deficient synopsis.（红字：Cond. 2 is violated）The difference between the estimated frequency and the true frequency of $I_1$ = 7 − 4 = 3, which is greater than εN.
    - **Alg. 2** has an ε-deficient synopsis.
        - （Cond. 1）no false negative;
        - （Cond. 2）the difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 2, 1, 1, 0, respectively);
        - （Cond. 3）all items whose true frequencies are less than $(s-\varepsilon)N$ (i.e., $I_4$) are classified as infrequent items in the algorithm output.
    - **Alg. 3** does NOT have an ε-deficient synopsis.（红字：Cond. 3 is violated）The item whose true frequency is less than $(s-\varepsilon)N$ (i.e., $I_4$) is NOT classified as an infrequent item in the algorithm output.

    **考场标准答法（English）**：先写 “εN = 2 and (s − ε)N = 2”，然后每个算法写一句结论 + 指出违反（或满足）的是哪一个条件，并给出具体数字（如 “7 − 4 = 3 > εN”）。

!!! warning "易错点"
    - Condition 2 看的是 **绝对差**：Alg. 1 把 I1 **高估**成 7，差 3 > 2，同样违反。
    - “does NOT have” 时指出**一个**被违反的条件即可；“has” 时三个条件都要逐一写出。
    - 频率是**次数**，要和 $\varepsilon N$、$sN$ 比较，不是和 ε、s 比较。

### ✍️ 练习 · 历年作业 HW3 Q1(a) · 另一组数据的 ε-deficient synopsis 判断 { #PHW3-Q1 }

<span class="src src-hwpast">历年作业 HW3 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[误报 (False Positive)](#s13)、[漏报 (False Negative)](#s14)、[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18)

(b)(c)(d) 同 [2026 HW3 Q2](#HW26-3-Q2)。

!!! question "题目（原文，(a) 部分）"
    (a) Consider N = 10.
    Suppose s = 0.4 and ε = 0.2.

    | Item | Frequency: Ideal Algorithm | Algorithm 1 | Algorithm 2 | Algorithm 3 |
    |---|---|---|---|---|
    | I1 | 4 | 3 | 2 | 3 |
    | I2 | 3 | 3 | 2 | 2 |
    | I3 | 2 | 2 | 1 | 1 |
    | I4 | 1 | 1 | 1 | 1 |

    Suppose each algorithm has the following output. An ideal algorithm is the algorithm which gives the correct frequent items and the correct infrequent items.

    | Algorithm | Output: Frequent Items | Output: Infrequent Items |
    |---|---|---|
    | Ideal Algorithm | I1 | I2, I3, I4 |
    | Algorithm 1 | I1, I4 | I2, I3 |
    | Algorithm 2 | I1, I2 | I3, I4 |
    | Algorithm 3 | I1, I3 | I2, I4 |

    Which algorithm(s) (except Ideal Algorithm) has/have an ε-deficient synopsis? Why?

    Which algorithm(s) (except Ideal Algorithm) does/do not have an ε-deficient synopsis? Why?

    *(b)–(d)：见 [2026 HW3 Q2](#HW26-3-Q2)。*

??? success "分步解析与答案"
    **Step 1 · 阈值**

    $$
    \varepsilon N=2,\qquad sN=4,\qquad (s-\varepsilon)N=2
    $$

    真正频繁的只有 I1（4 ≥ 4）；真实频率严格小于 2 的只有 I4（1）。I3 = 2 在灰色地带。

    **Step 2 · 逐条检查**

    | | Cond. 1（I1 报成 frequent） | Cond. 2（差值 ≤ 2） | Cond. 3（I4 报成 infrequent） | 结论 |
    |---|---|---|---|---|
    | Alg. 1 | ✓ | 1, 0, 0, 0 ✓ | I4 被报成 frequent **✗** | does NOT have |
    | Alg. 2 | ✓ | 2, 1, 1, 0 ✓ | ✓ | **has** |
    | Alg. 3 | ✓ | 1, 1, 1, 0 ✓ | ✓ | **has** |

    Alg. 3 把 I3 报成 frequent：I3 = 2 不小于 $(s-\varepsilon)N$，属于允许的 false positive。

    **最终答案（官方解答）**

    Since ε = 0.2, s = 0.4 and N = 10, we get εN = 2 and (s − ε)N = 2.

    - For Algorithm 1, it does not have an ε-deficient synopsis. The item whose true frequency is less than (s − ε)N (i.e., $I_4$) is **NOT** classified as an infrequent item in the algorithm output.
    - For Algorithm 2, it has an ε-deficient synopsis.
        - It has no false negative.
        - The difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 2, 1, 1, 0).
        - All items whose true frequencies are less than (s − ε)N (i.e., $I_4$) are classified as infrequent items in the algorithm output.
    - For Algorithm 3, it has an ε-deficient synopsis.
        - It also introduces no false negative.
        - The difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 1, 1, 1, 0).
        - All items whose true frequencies are less than (s − ε)N (i.e., $I_4$) are classified as infrequent items in the algorithm output.

!!! warning "易错点"
    - Alg. 1 估计都很准（差值 1, 0, 0, 0），但把 I4 报成 frequent，**只**违反 Condition 3。
    - ε-deficient synopsis 的定义**只看输出和误差**，不管输出是否按 “$f+\varepsilon N\ge sN$” 规则得到。

## Sticky Sampling 算法 { #sec-1-sticky-sampling }

### Sticky Sampling 的输入与输出 { #s20 }

![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

- **输入**：$s$ **Support threshold**；$\varepsilon$ **Error parameter**；$\delta$ **Confidence parameter**；Unbounded Data。
- 内存中维护 **Statistics of items**；**输出**：Frequent items / Infrequent items。
- Sticky Sampling 是**随机 (randomized)** 算法，多一个参数 $\delta$ 控制失败概率：以至少 $1-\delta$ 的概率给出 ε-deficient 结果（[分析：正确性与内存](#s25)）。$\delta$ 越小越可靠，内存越大。

### 采样率 r 的翻倍规律与参数 t { #s21 }

![L13 Slide 21](../assets/slides/L13/s021.jpg){ .slide loading=lazy }

- **采样率 (sampling rate)** $r$ 在流的生命周期里**会变化**。
- 置信参数 $\delta$ 是一个很小的实数。
- 令

    $$
    t=\left\lceil \frac{1}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
    $$

- 采样率随数据编号的变化表：

| Data No.（数据编号） | r (sampling rate) |
|---|---|
| 1 ~ 2t | 1 |
| 2t+1 ~ 4t | 2 |
| 4t+1 ~ 8t | 4 |
| … | … |

- $\lceil x\rceil$ 为上取整；$\ln$ 是**自然对数**（$\ln 2\approx 0.6931$，$\ln 4\approx 1.3863$，$\ln 5\approx 1.6094$，$\ln 10\approx 2.3026$）；$s^{-1}\delta^{-1}=\dfrac{1}{s\delta}$。
- **采样率**：**还没被记录**的项到来时，以概率 $1/r$ 被加入内存。
- 第 1 段长 $2t$，$r=1$；之后编号上限翻倍（$2t\to 4t\to 8t\to\cdots$），$r$ 也翻倍（$1\to 2\to 4\to\cdots$）。第 $k$ 段（$k\ge 2$）编号 $2^{k-1}t+1\sim 2^k t$，$r=2^{k-1}$，段长 $rt$，**期望**新收项数 $rt\times\frac{1}{r}=t$，所以内存不随 $N$ 增长。
- 采样率为 $r$（$r\ge 2$）时 $N>rt$，所以 $\frac{1}{r}>\frac{t}{N}$（[分析：正确性与内存](#s25) 证明的关键一步）。

### 例子：s = 0.02，ε = 0.01，δ = 0.1，得 t = 622 { #s22 }

![L13 Slide 22](../assets/slides/L13/s022.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s^{-1}\delta^{-1}&=\frac{1}{0.02\times 0.1}=\frac{1}{0.002}=500\\
\ln 500&=\ln 5+\ln 100\approx 1.6094+4.6052=6.2146\\
\frac{1}{\varepsilon}\ln 500&=\frac{6.2146}{0.01}=621.46\\
t&=\lceil 621.46\rceil=622
\end{aligned}
$$

| Data No. | 代入 $t=622$ | 具体编号 | r |
|---|---|---|---|
| 1 ~ 2t | 1 ~ 2×622 | 1 ~ 1244 | 1 |
| 2t+1 ~ 4t | 2×622+1 ~ 4×622 | 1245 ~ 2488 | 2 |
| 4t+1 ~ 8t | 4×622+1 ~ 8×622 | 2489 ~ 4976 | 4 |

### 例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4 { #s23 }

![L13 Slide 23](../assets/slides/L13/s023.jpg){ .slide loading=lazy }

课堂练习 Ex.9 Q3 用的正是这组参数。

$$
\begin{aligned}
s^{-1}\delta^{-1}&=\frac{1}{0.5\times 0.5}=4\\
\ln 4&\approx 1.3863\\
\frac{1}{\varepsilon}\ln 4&=\frac{1.3863}{0.35}\approx 3.961\\
t&=\lceil 3.961\rceil=4
\end{aligned}
$$

| Data No. | 代入 $t=4$ | 具体编号 | r |
|---|---|---|---|
| 1 ~ 2t | 1 ~ 2×4 | 1 ~ 8 | 1 |
| 2t+1 ~ 4t | 2×4+1 ~ 4×4 | 9 ~ 16 | 2 |
| 4t+1 ~ 8t | 4×4+1 ~ 8×4 | 17 ~ 32 | 4 |

!!! tip "考点"
    常见问法：采样率第一次 $1\to r_1$ 在读完前 $x=2t$ 个数据后（$r_1=2$），第二次在 $y=4t$ 后（$r_2=4$）；本页参数即 $x=8$、$y=16$。易错：**先算完再上取整**；用**自然对数** $\ln$，不是 $\log_{10}$。

### Sticky Sampling 算法步骤 { #s24 }

![L13 Slide 24](../assets/slides/L13/s024.jpg){ .slide loading=lazy }

1. **S: empty list**（初始为空表），存放 $(e,f)$ 条目：$e$ 是 **element（元素/项）**，$f$ 是 **Estimated frequency（估计频率）**。
2. **When data e arrives**（每到来一个数据 $e$）：
    - 如果 $e$ **已在** S 中，就把它的 $f$ 加 1；
    - 如果 $e$ **不在** S 中，就**以概率 $1/r$** 加入条目 $(e,1)$（$r$ 是当前采样率）。
3. **Just after r changes**（采样率刚改变之后），对 S 里**每个**条目 $(e,f)$：
    - 反复抛一枚正面概率 $P(\text{head})=1/r$ 的硬币，直到抛出**正面 (head)** 为止；
    - 每抛出一次**反面 (tail)**，就把 $f$ 减 1；
    - 如果 $f$ 减到 0，就删除该条目（也就不用再抛了）。
4. **[Output]**：输出所有满足下式的项，判为频繁：

    $$
    f+\varepsilon N\ge sN
    $$

- **"Sticky"**：项一旦进入 S，之后每次出现都被精确计数。误差只来自：进入 S **之前**没被收中的出现，以及采样率变化时抛硬币减掉的计数。
- **抛硬币 = 重新抽样**：已有条目是在旧的较高采样概率下收进来的；每抛一次反面就当作其最早一次出现没被抽中，使 S 像一开始就用新采样率采样。
- **输出规则**：$f\le f_0$（只会少数），所以门槛降低 $\varepsilon N$ 避免漏报；等价于 $f\ge(s-\varepsilon)N$。
- $P(\text{head})=1/r$，$r$ 是**改变后的新采样率**；题目通常直接给出 T/H 序列。

!!! tip "考点"
    手算题问：**某时刻 S 的精确内容**、**抛硬币更新结果**、**最终输出**。

    1. 按题目给定顺序（通常按项编号升序）逐个条目处理，硬币结果按顺序**连续取用**；
    2. $f$ 减到 0 立即删除，停止抛这个条目，下一个结果给下一个条目用；
    3. 输出用的 $N$ 是**已读数据个数**，比较 $f+\varepsilon N$ 与 $sN$。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q3 · Sticky Sampling 手算全过程 { #EX26-4Nov-4 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q3（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[采样率 r 的翻倍规律与参数 t](#s21)、[例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4](#s23)、[Sticky Sampling 算法步骤](#s24)

参数同 [例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4](#s23)。

!!! question "题目（原文）"
    **Q3 Sticky Sampling Algorithm**

    Let s = 0.5, δ = 0.5 and ε = 0.35.
    Suppose $t=\lceil \frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$.
    The data streams come in the following ordering. We just show the first 14 data events.
    I4, I1, I3, I2, I2, I1, I4, I1, I1, I4, I5, I7, I4, I9, …

    (a) What is the value of t?

    (b) In the sticky sampling algorithm, the sampling rate is first fixed to 1. After the algorithm reads the first x data events, the sampling rate will change from 1 to r1.

    - i. What is the value of x?
    - ii. Consider a time instance just after the algorithm reads the first x data events and updates the storage content. At this time instance just *before* the sampling rate changes, what exact content does the algorithm store?
    - iii. Continue the scenario from (ii). Consider a time instance just *after* the sampling rate changes.
        - 1) What is the new sampling rate r1?
        - 2) When the sampling rate changes, the algorithm has to toss a coin. Following the convention of the lecture notes, we repeatedly toss a coin until the outcome of the coin toss is head. Suppose we toss the coins with the following outcomes: T, H, H, T, T, T, H, T, H, T, H, H, …. During the sampling rate changes, the algorithm will update the storage content. Assume that it updates the items in the storage in ascending order of item no. That is, I1 is processed first, I2 is processed next and so on. What exact content does the algorithm store after the update?
    - iv. Continue the scenario from (iii). The algorithm starts to read the (x+1)-th data event, the (x+2)-th data event and the (x+3)-th data events. Whenever it reads an item which does not appear in the storage, it decides whether this item should be stored with the new sampling rate. Suppose the first trial of insertion of a new item is unsuccessful but the second trial of insertion of a new item is successful. What exact content does the algorithm store after it reads the (x+3)-th data event?

    (c) Continue the scenario from (b)(iv). The sampling rate is updated to r1 after the first x data events are read. The sampling rate is updated again from r1 to r2 after the algorithm reads the first y data events where y > x.

    - i. What is the value of y?
    - ii. What is the value of r2?
    - iii. Suppose, after the sampling rate is updated to r2, the algorithm has already updated the storage content. The updated content is shown as follows: (I1, 5), (I2, 4), (I3, 2). Suppose we want to obtain the output from the algorithm. What is the output of the algorithm according to the updated content?

??? success "分步解析与答案"
    **(a) 求 t**

    $$
    t=\left\lceil \frac{1}{0.35}\ln\big(0.5^{-1}\times0.5^{-1}\big)\right\rceil
    =\left\lceil \frac{\ln 4}{0.35}\right\rceil
    =\left\lceil \frac{1.386294}{0.35}\right\rceil
    =\lceil 3.9608\rceil = 4
    $$

    官方答案：**t = 4**。采样率表：

    | 数据编号 | 1 ~ 8 | 9 ~ 16 | 17 ~ 32 |
    |---|---|---|---|
    | 采样率 r | 1 | 2 | 4 |

    **(b)(i)** r = 1 持续到第 2t = 8 个数据，所以 **x = 8**。

    **(b)(ii) 读完前 8 个数据时 S 的内容**

    r = 1 时每个新 item 都一定被存，S 里是**精确计数**。

    | # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | item | I4 | I1 | I3 | I2 | I2 | I1 | I4 | I1 |

    官方答案：**(I1, 3), (I2, 2), (I3, 1), (I4, 2)**。

    **(b)(iii)(1)** 新采样率 **r1 = 2**。

    **(b)(iii)(2) 抛硬币更新**

    硬币序列按顺序消耗，按 item 编号从小到大处理：

    $$
    (I_1,3)\xrightarrow{T}(I_1,2)\xrightarrow{H}(I_1,2)
    $$

    $$
    (I_2,2)\xrightarrow{H}(I_2,2)
    $$

    $$
    (I_3,1)\xrightarrow{T}(I_3,0)\ \leftarrow\ \text{delete entry}
    $$

    $$
    (I_4,2)\xrightarrow{T}(I_4,1)\xrightarrow{T}(I_4,0)\ \leftarrow\ \text{delete entry}
    $$

    I3 的 f = 0 后**删除并停止**，下一枚给 I4；剩下的 H, T, H, T, H, H 没有用到。

    官方答案：**S = {(I1, 2), (I2, 2)}**。

    **(b)(iv) 读第 9、10、11 个数据**

    | # | item | 在 S 中吗？ | 动作 | S |
    |---|---|---|---|---|
    | 9 | I1 | 在 | f 加 1 | (I1, 3), (I2, 2) |
    | 10 | I4 | 不在（刚被删） | 第 1 次插入尝试，概率 1/2，**失败** | (I1, 3), (I2, 2) |
    | 11 | I5 | 不在 | 第 2 次插入尝试，概率 1/2，**成功**，加入 (I5, 1) | (I1, 3), (I2, 2), (I5, 1) |

    官方答案：**(I1, 3), (I2, 2), (I5, 1)**。

    **(c)(i)(ii)** 第二次变化发生在读完第 4t = 16 个数据之后，所以 **y = 16**，**r2 = 4**。

    **(c)(iii) 输出**

    此时 N = 16：

    $$
    \varepsilon N=0.35\times16=5.6,\qquad sN=0.5\times16=8
    $$

    | | f | f + εN | f + εN ≥ sN ? |
    |---|---|---|---|
    | I1 | 5 | 10.6 | Yes |
    | I2 | 4 | 9.6 | Yes |
    | I3 | 2 | 7.6 | No |

    官方答案：**output = {I1, I2}**。

    **考场标准答法（English）**

    (a) $t=\lceil \frac{1}{0.35}\ln 4\rceil=4$. (b)(i) x = 2t = 8. (ii) (I1, 3), (I2, 2), (I3, 1), (I4, 2). (iii)(1) r1 = 2. (2) I1: T then H gives (I1, 2); I2: H gives (I2, 2); I3: T makes f = 0, so the entry is deleted; I4: T, T makes f = 0, so the entry is deleted. Result: (I1, 2), (I2, 2). (iv) I1 is incremented; the insertion of I4 fails; the insertion of I5 succeeds. Result: (I1, 3), (I2, 2), (I5, 1). (c)(i) y = 4t = 16. (ii) r2 = 4. (iii) εN = 5.6 and sN = 8. Since f + εN ≥ sN holds for I1 (10.6) and I2 (9.6) but not for I3 (7.6), the output is {I1, I2}.

!!! warning "易错点"
    - t **向上取整**：$\ln 4/0.35=3.96$，取 4，不是 3。
    - 硬币序列全局按顺序往下用，不是每个 item 从头开始。
    - 刚被删除的 I4 再来时是“新 item”，要重新做插入尝试。
    - 输出用的 N 是当前已读长度（16），不是题目列出的 14。

### 分析：正确性与内存 { #s25 }

![L13 Slide 25](../assets/slides/L13/s025.jpg){ .slide loading=lazy }

- **ε-deficient synopsis**：Sticky Sampling computes an ε-deficient synopsis **with probability at least $1-\delta$**（以至少 $1-\delta$ 的概率得到 ε-deficient 摘要）。
- **Memory Consumption（内存消耗）**：Sticky Sampling occupies at most

    $$
    \left\lceil \frac{2}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
    $$

    entries **on average**（**平均**至多这么多个条目）。

- "with probability at least $1-\delta$"：不是 100% 保证（如运气不好，某个真频繁项被抛硬币减得太多而漏报）。"on average"：内存是**期望值**意义下的界。
- 内存界**和 $N$ 无关**，平均约 $2t$ 个条目，是 Sticky Sampling 最大的优点。
- 例：$s=0.02,\varepsilon=0.01,\delta=0.1$ 时为 $\lceil 200\times\ln 500\rceil=\lceil 1242.92\rceil=1243$（[内存比较：N = 10³、10⁶、10⁹](#s31) 用到）；$s=0.5,\varepsilon=0.35,\delta=0.5$ 时为 $\lceil\frac{2}{0.35}\ln 4\rceil=\lceil 7.92\rceil=8$。
- $\lceil 2x\rceil\ne 2\lceil x\rceil$：$\lceil 2\times 621.46\rceil=1243$，而 $2t=1244$。按公式 $\lceil\frac{2}{\varepsilon}\ln(\cdot)\rceil$ 算。

!!! info "直观理解：为什么平均只要约 2t 个条目（课堂推导）"
    各段长度依次为 $2t,2t,4t,8t,\ldots$，采样率依次为 $1,2,4,8,\ldots$：

    | 时刻 | 估计 | 存储量（平均）上界 |
    |---|---|---|
    | 第 1 段结束（$r=1$，$2t$ 个数据全收） | 至多 $2t$ 个不同项 | $\le 2t$ |
    | $r$ 变为 2，抛硬币后 | 大约只剩 $\frac{1}{2}$ | $\le 2t\times\frac{1}{2}=t$ |
    | 第 2 段（长 $2t$，$r=2$）新收 | $\le 2t\times\frac{1}{2}=t$ | $\le t+t=2t$ |
    | $r$ 变为 4，抛硬币后 | 大约只剩 $\frac{1}{4}$ | $\le 2t\times\frac{1}{4}=\frac{t}{2}$ |
    | 第 3 段（长 $4t$，$r=4$）新收 | $\le 4t\times\frac{1}{4}=t$ | $\le\frac{t}{2}+t=\frac{3}{2}t\le 2t$ |
    | 以后每段同理 | 每段新收约 $t$ | 始终 $\le 2t$ |

    所以平均不超过 $2t\approx\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})$ 个条目。

**以 $\ge 1-\delta$ 的概率满足 ε-deficient：证明**（2026 HW3 Q2(a)、历年 HW3 Q1(b)）

记 $f_0$ 为某项的真实频率，$\tilde f$ 为 S 中存的频率。

**第 0 步：只会少数。** $\tilde f$ 只在项真正出现时加 1，抛硬币只会减，所以 $\tilde f\le f_0$。

**第 1 步（Lemma 1）：** 每次"损失一个计数"是插入失败或抛出反面（概率 $1-\frac{1}{r_i}$）。早先采样率更小，所以每次损失概率都 $\le 1-\frac{1}{r}$（$r$ 为当前采样率）。条目还留在 S 中，说明最后一次是成功。于是

$$
P(f_0-\tilde f=C)\le\frac{1}{r}\left(1-\frac{1}{r}\right)^C
$$

**第 2 步（Lemma 2）：** 把 $C\ge\varepsilon N$ 的概率加起来，用几何级数求和：

$$
\begin{aligned}
P(f_0-\tilde f\ge\varepsilon N)&\le\sum_{C\ge\varepsilon N}\frac{1}{r}\left(1-\frac{1}{r}\right)^C=\frac{1}{r}\cdot\frac{(1-\frac{1}{r})^{\varepsilon N}}{1-(1-\frac{1}{r})}=\left(1-\frac{1}{r}\right)^{\varepsilon N}\\
&\le\left(1-\frac{t}{N}\right)^{\varepsilon N}\qquad\left(\text{since }\tfrac{1}{r}\ge\tfrac{t}{N}\right)\\
&\le e^{-\frac{t}{N}\cdot\varepsilon N}=e^{-\varepsilon t}\qquad(\text{since }1-x\le e^{-x})
\end{aligned}
$$

（在 $r=1$ 的第 1 段，每个数据都被收，误差为 0，不需要这一步。）

**第 3 步（Lemma 3）：** 由 $t\ge\frac{1}{\varepsilon}\ln\frac{1}{s\delta}$ 得 $\varepsilon t\ge\ln\frac{1}{s\delta}$，所以 $e^{-\varepsilon t}\le s\delta$。真频繁的项（频率 $\ge sN$）至多 $\frac{N}{sN}=\frac{1}{s}$ 个。用并集界：

$$
P(\text{some frequent item has } f_0-\tilde f\ge\varepsilon N)\le\frac{1}{s}\cdot e^{-\varepsilon t}\le\frac{1}{s}\cdot s\delta=\delta
$$

**第 4 步（Lemma 4 与三个条件）：** 因此至少以 $1-\delta$ 的概率，所有频繁项都有 $f_0-\tilde f\le\varepsilon N$。在这个事件下：

- C1：$f_0\ge sN\Rightarrow\tilde f+\varepsilon N\ge f_0\ge sN$，一定输出，无漏报；
- C2：误差 $\le\varepsilon N$；
- C3：$f_0<(s-\varepsilon)N\Rightarrow\tilde f+\varepsilon N\le f_0+\varepsilon N<sN$，一定不输出（只用到 $\tilde f\le f_0$，**必然成立**）。

!!! note "证明用到的数学工具"
    - **几何级数**：$0<q<1$ 时 $\sum_{C\ge m}q^C=\frac{q^m}{1-q}$。
    - $1-x\le e^{-x}$，因此 $(1-x)^n\le e^{-nx}$。
    - **并集界 (union bound)**：$P(A_1\cup A_2\cup\cdots)\le P(A_1)+P(A_2)+\cdots$，不需要独立性。
    - **频繁项至多 $1/s$ 个**：$k\cdot sN\le N\Rightarrow k\le 1/s$。

!!! tip "考点"
    1. 证明题按四步写：$\tilde f\le f_0$；$P(\text{loss}=C)\le\frac{1}{r}(1-\frac{1}{r})^C$；求和得 $\le e^{-\varepsilon t}\le s\delta$；并集界乘 $1/s$ 得 $\le\delta$；逐条检查三个条件。
    2. 简答："Sticky Sampling is a **probabilistic** algorithm; it computes an ε-deficient synopsis with probability at least 1−δ, and it occupies at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, which is **independent of N**."

## Lossy Counting 算法 { #sec-1-lossy-counting }

### Lossy Counting 的输入与输出 { #s27 }

![L13 Slide 27](../assets/slides/L13/s027.jpg){ .slide loading=lazy }

**输入只有 $s$（Support threshold）和 $\varepsilon$（Error parameter）**（加数据流），**没有 $\delta$**：Lossy Counting 是**确定性 (deterministic)** 算法，对任何数据流都 100% 满足 ε-deficient（[分析：正确性与内存](#s30)）。

### 把数据流切成桶 (Bucket) { #s28 }

![L13 Slide 28](../assets/slides/L13/s028.jpg){ .slide loading=lazy }

数据流（N: current length of stream）切成连续等宽的 **Bucket 1, Bucket 2, …, Bucket $b_{\text{current}}$**（当前所在的桶）：

$$
w=\left\lceil\frac{1}{\varepsilon}\right\rceil\qquad\qquad b_{\text{current}}=\left\lceil\frac{N}{w}\right\rceil
$$

- 例：$\varepsilon=0.25$：$w=4$，$N=9$ 时 $b_{\text{current}}=\lceil 9/4\rceil=3$；$\varepsilon=0.3$：$w=\lceil 3.33\rceil=4$（上取整，不是 3）。
- **关键关系**：$w\ge\frac{1}{\varepsilon}$，所以 $\frac{N}{w}\le\varepsilon N$，又 $b_{\text{current}}-1<\frac{N}{w}$，于是 $b_{\text{current}}-1<\varepsilon N$。每个条目的误差 $\Delta\le b_{\text{current}}-1$，误差 $\le\varepsilon N$ 由此而来。

### Lossy Counting 算法步骤 { #s29 }

![L13 Slide 29](../assets/slides/L13/s029.jpg){ .slide loading=lazy }

1. **D: Empty set**，将来存放形如 $(e,f,\Delta)$ 的条目：
    - $e$：**element**（项）；
    - $f$：**Frequency of element since this entry was inserted into D**（这个条目**被插入 D 之后**该项出现的次数）；
    - $\Delta$：**Max. possible error in f**（$f$ 的最大可能误差，即插入之前最多漏数了几次）。
2. **When data e arrives**：
    - 若 $e$ 已在 D 中：把 $(e,f,\Delta)$ 的 $f$ 加 1；
    - 若 $e$ 不在 D 中：加入条目 $(e,1,b_{\text{current}}-1)$。
3. **Remove some entries in D whenever $N\equiv 0 \bmod w$**，即每当到达**桶的边界**（刚读完一个桶的最后一个数据）时清理一次。删除规则：若 $f+\Delta\le b_{\text{current}}$，则删除 $(e,f,\Delta)$。
4. **[Output]**：输出所有满足 $f+\varepsilon N\ge sN$ 的项。

$N\equiv 0 \bmod w$：$N$ 是 $w$ 的倍数（$w=4$ 时 $N=4,8,12,\ldots$ 是桶边界）。

- **$\Delta=b_{\text{current}}-1$**：在当前桶第一次被插入，说明之前没出现或被删掉了；条目在第 $b$ 个桶边界被删时真实频率 $\le b$，所以之前最多漏数 $b_{\text{current}}-1$ 次。
- **两个不变式**：对 D 中每个条目，

    $$
    f\le f_0\le f+\Delta,\qquad \Delta\le b_{\text{current}}-1<\varepsilon N
    $$

    即 $f$ 是真实频率的**下界**，$f+\Delta$ 是**上界**。

- **删除规则 $f+\Delta\le b_{\text{current}}$**：真实频率上界都不超过桶数（平均每桶最多出现一次），项很稀少，删掉误差 $\le\varepsilon N$。
- **输出规则 $f+\varepsilon N\ge sN$**：用的是 **$f$**，不是 $f+\Delta$。

!!! warning "易错点"
    1. 新条目的 $\Delta$ 是 **$b_{\text{current}}-1$**，$b_{\text{current}}$ 按**包含这个新数据**的 $N$ 计算（第 5 个数据、$w=4$ 时 $\Delta=1$）。
    2. 被删过的项再次出现按**新项**处理，$\Delta$ 用当时的 $b_{\text{current}}-1$。
    3. 删除只在**桶边界**做，在边界数据计入之后再删；条件 "$\le$"，等号也删。

!!! tip "考点"
    固定问法：求 $w$；读完第 1/2/3 个桶后**清理前**和**清理后** D 的精确内容（每个 $(e,f,\Delta)$）；当前输出（写出 $\varepsilon N$、$sN$ 逐项比较）。

### ✍️ 练习 · 2026 课堂练习 Ex.10 Q1 · Lossy Counting 手算全过程 { #EX26-6Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q1（6 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[把数据流切成桶 (Bucket)](#s28)、[Lossy Counting 算法步骤](#s29)

!!! question "题目（原文）"
    **Q1 Lossy Counting Algorithm**

    Let s = 0.5 and ε = 0.25.
    The data streams come in the following ordering. We just show the first 14 data events.
    I4, I1, I3, I2, I2, I1, I4, I1, I1, I4, I5, I7, I4, I9, …

    (a) Let w be the width of each bucket used in the Lossy Counting Algorithm. What is the value of w?

    (b) The Lossy Counting Algorithm updates the storage content whenever it reaches the bucket boundary. Let us call this update a cleaning action. Consider that it reads all data events in the first bucket.

    - i. Before the cleaning action, what storage content does the algorithm store?
    - ii. After the cleaning action, what storage content does the algorithm store?

    (c) Consider it proceeds to read all data events in the second bucket.

    - i. Before the cleaning action, what storage content does the algorithm store?
    - ii. After the cleaning action, what storage content does the algorithm store?

    (d) Consider it proceeds to read all data events in the third bucket.

    - i. Before the cleaning action, what storage content does the algorithm store?
    - ii. After the cleaning action, what storage content does the algorithm store?

    (e) Continue the scenario from (d)(ii). Suppose we want to obtain the output from the algorithm at this moment. What is the output of the algorithm according to the storage content?

??? success "分步解析与答案"
    **(a)** $w=\lceil 1/0.25\rceil=4$。三个桶分别是 {I4, I1, I3, I2}、{I2, I1, I4, I1}、{I1, I4, I5, I7}。

    **(b) 第 1 个桶（数据 1–4，$b_{current}=1$，新条目 Δ = 0）**

    (i) 清理前：四个 item 各出现 1 次，都是新条目：

    | entry | f + Δ |
    |---|---|
    | (I4, 1, 0) | 1 |
    | (I1, 1, 0) | 1 |
    | (I3, 1, 0) | 1 |
    | (I2, 1, 0) | 1 |

    (ii) 清理：N = 4，$b_{current}=1$，所有条目的 f + Δ = 1 ≤ 1，**全部删除**，D = ∅。

    **(c) 第 2 个桶（数据 5–8，$b_{current}=2$，新条目 Δ = 1）**

    | # | item | 动作 |
    |---|---|---|
    | 5 | I2 | 不在 D → 加入 (I2, 1, 1) |
    | 6 | I1 | 不在 D → 加入 (I1, 1, 1) |
    | 7 | I4 | 不在 D → 加入 (I4, 1, 1) |
    | 8 | I1 | 在 D → (I1, 2, 1) |

    (i) 清理前：

    | entry | f + Δ |
    |---|---|
    | (I2, 1, 1) | 2 |
    | (I1, 2, 1) | 3 |
    | (I4, 1, 1) | 2 |

    (ii) 清理：N = 8，$b_{current}=2$。(I2, 1, 1) 和 (I4, 1, 1) 的 f + Δ = 2 ≤ 2，删除；I1 的 3 > 2，保留。D = {(I1, 2, 1)}。

    **(d) 第 3 个桶（数据 9–12，$b_{current}=3$，新条目 Δ = 2）**

    | # | item | 动作 |
    |---|---|---|
    | 9 | I1 | 在 D → (I1, 3, 1) |
    | 10 | I4 | 不在 → 加入 (I4, 1, 2) |
    | 11 | I5 | 不在 → 加入 (I5, 1, 2) |
    | 12 | I7 | 不在 → 加入 (I7, 1, 2) |

    (i) 清理前：

    | entry | f + Δ |
    |---|---|
    | (I1, 3, 1) | 4 |
    | (I4, 1, 2) | 3 |
    | (I5, 1, 2) | 3 |
    | (I7, 1, 2) | 3 |

    (ii) 清理：N = 12，$b_{current}=3$，删除 f + Δ ≤ 3 的 I4、I5、I7。D = {(I1, 3, 1)}。

    **(e) 输出**（此时 N = 12）

    $$
    \varepsilon N=0.25\times12=3,\qquad sN=0.5\times12=6
    $$

    Consider (I1, 3, 1)：since $f+\varepsilon N\ge sN$（即 3 + 3 ≥ 6），**$I_1$ is the output of the algorithm**。输出 {I1}。

    **考场标准答法（English）**：(a) $w=\lceil 1/\varepsilon\rceil=4$. (b)(i) (I4,1,0), (I1,1,0), (I3,1,0), (I2,1,0). (ii) All entries are removed since f + Δ ≤ $b_{current}$ = 1. (c)(i) (I2,1,1), (I1,2,1), (I4,1,1). (ii) (I2,1,1) and (I4,1,1) are removed since f + Δ ≤ $b_{current}$ = 2, so D = {(I1,2,1)}. (d)(i) (I1,3,1), (I4,1,2), (I5,1,2), (I7,1,2). (ii) D = {(I1,3,1)}. (e) εN = 3 and sN = 6. Since f + εN = 3 + 3 ≥ 6, the output is {I1}.

!!! warning "易错点"
    - 第 2 个桶里重新出现的 I2、I1、I4 都是**新条目**，Δ = 1，不是 0。
    - I1 在第 3 个桶继续累加时，**Δ 保持插入时的 1 不变**。
    - 删除条件 **≤**（等于也删）；输出条件 **≥**（I1 正好 6 ≥ 6，要输出）。
    - 输出用 **f + εN**，不是 f + Δ（那是 Space-Saving 的规则，[Space-Saving 算法步骤](#s39)）。N 用已读的 12 个，不是 14。

### 分析：正确性与内存 { #s30 }

![L13 Slide 30](../assets/slides/L13/s030.jpg){ .slide loading=lazy }

- **ε-deficient synopsis**：Lossy Counting computes an ε-deficient synopsis（**一定**得到 ε-deficient 摘要，没有"概率"二字）。
- **Memory Consumption**：Lossy Counting occupies at most

    $$
    \left\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\right\rceil
    $$

    entries（**至多**，最坏情况的界，不是平均）。

- 由不变式 $f\le f_0\le f+\Delta$、$\Delta<\varepsilon N$ 可得三个条件全程无随机性地成立（100%）。
- 内存**随 $N$ 对数增长**（对比 Sticky Sampling 与 $N$ 无关）；$\log$ 是**自然对数** $\ln$（[内存比较：N = 10³、10⁶、10⁹](#s31) 数值可验证）。

!!! tip "考点"
    简答："Lossy Counting is a **deterministic** algorithm. It always (100% confidence) computes an ε-deficient synopsis, and it occupies at most $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ entries, which **grows with N**."

### ✍️ 练习 · 历年作业 HW3 Q2 · Lossy Counting 手算与“事务流”的内存界 { #PHW3-Q2 }

<span class="src src-hwpast">历年作业 HW3 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[把数据流切成桶 (Bucket)](#s28)、[Lossy Counting 算法步骤](#s29)、[分析：正确性与内存](#s30)

!!! question "题目（原文）"
    Consider the Lossy Counting Algorithm.

    (a) Let s = 0.4 and ε = 0.2.
    The data streams come in the following ordering. We just show the first 16 data events.

    I3, I2, I4, I3, I5, I4, I2, I4, I2, I4, I1, I6, I2, I7, I1, I7,…

    (i) Let w be the width of each bucket used in the Lossy Counting Algorithm.
    What is the value of w?

    (ii) The Lossy Counting Algorithm updates the storage content whenever it reaches the bucket boundary. Let us call this update a cleaning action. Consider that it reads all data events in the first bucket.

    - (1) Before the cleaning action, what storage content does the algorithm store?
    - (2) After the cleaning action, what storage content does the algorithm store?

    (iii) Consider it proceeds to read all data events in the second bucket.

    - (1) Before the cleaning action, what storage content does the algorithm store?
    - (2) After the cleaning action, what storage content does the algorithm store?

    (iv) Consider it proceeds to read all data events in the third bucket.

    - (1) Before the cleaning action, what storage content does the algorithm store?
    - (2) After the cleaning action, what storage content does the algorithm store?

    (v) Continue the scenario from (a)(iv)(2). Suppose we want to obtain the output from the algorithm at this moment. What is the output of the algorithm according to the storage content?

    (b) In class, we learnt that the memory consumption of this algorithm is ⌈1/ε log (εN)⌉ entries.
    In class and in the above question, we learnt that there is only one item at one time instance. Suppose that there is only one transaction instead of one item at one time instance where a transaction is a set of items. Let m be the maximum size of a transaction.

    - (i) What is the greatest possible memory consumption of this algorithm in this case?
    - (ii) Is the greatest possible memory consumption in (i) *nicely bounded*? A memory consumption is said to be nicely bounded if the consumption does not include any exponential factor on some variables which may be potentially large. One nicely-bounded example is "N² log N" and one non-nicely bounded example is "2^N".

??? success "分步解析与答案"
    **(a)(i)** $w=\lceil 1/\varepsilon\rceil=\lceil 1/0.2\rceil=5$。三个完整的桶：

    | 桶 | 数据编号 | 内容 | $b_{current}$ | 新条目的 Δ |
    |---|---|---|---|---|
    | 1 | 1–5 | I3, I2, I4, I3, I5 | 1 | 0 |
    | 2 | 6–10 | I4, I2, I4, I2, I4 | 2 | 1 |
    | 3 | 11–15 | I1, I6, I2, I7, I1 | 3 | 2 |

    **(a)(ii) 第 1 个桶**

    读入过程：I3 → (I3,1,0)；I2 → (I2,1,0)；I4 → (I4,1,0)；I3 → (I3,2,0)；I5 → (I5,1,0)。

    (1) 清理前（官方）：(I2, 1, 0)、(I3, 2, 0)、(I4, 1, 0)、(I5, 1, 0)

    (2) 清理后（官方）：(I3, 2, 0)（Remove I2, I4, I5 since f + Δ ≤ 1）

    **(a)(iii) 第 2 个桶**

    读入过程：I4 不在 D → (I4,1,1)；I2 不在 → (I2,1,1)；I4 → (I4,2,1)；I2 → (I2,2,1)；I4 → (I4,3,1)。I3 保持 (I3,2,0)。

    (1) 清理前（官方）：(I2, 2, 1)、(I3, 2, 0)、(I4, 3, 1)

    (2) 清理后（官方）：(I2, 2, 1)、(I4, 3, 1)（Remove I3 since f + Δ ≤ 2）

    I2：2 + 1 = 3 > 2 保留；I3：2 + 0 = 2 ≤ 2 删除；I4：3 + 1 = 4 保留。

    **(a)(iv) 第 3 个桶**

    读入过程：I1 → (I1,1,2)；I6 → (I6,1,2)；I2 在 D → (I2,3,1)；I7 → (I7,1,2)；I1 → (I1,2,2)。

    (1) 清理前（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)、(I6, 1, 2)、(I7, 1, 2)

    (2) 清理后（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)（Remove I6, I7 since f + Δ ≤ 3）

    I1、I2、I4 的 f + Δ 都是 4 > 3，保留；I6、I7 都是 3 ≤ 3，删除。

    **(a)(v) 输出（官方）**

    读完 3 个桶，N = 15：

    $$
    \varepsilon N=0.2\times15=3,\qquad sN=0.4\times15=6
    $$

    - Consider (I4, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I4 is the output of the algorithm.
    - Consider (I2, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I2 is the output of the algorithm.
    - Consider (I1, 2, 2)：∵ $f+\varepsilon N\lt sN$（i.e. 2 + 3 < 6）∴ I1 is not the output of the algorithm.

    **Output: {I2, I4}**

    （I2、I4 真实频率 4 < sN = 6，但 ≥ $(s-\varepsilon)N=3$，是允许的 false positive。）

    **(b) 每个时刻来一个事务（transaction）时的内存**

    内存界要乘上“每个时刻最多产生多少个计数对象”。官方给了两种理解，都接受：

    *Optional solution 1（挖频繁 **itemset**）*：一个大小为 m 的事务有 $\binom{m}{1}+\binom{m}{2}+\cdots+\binom{m}{m}=2^m-1$ 个非空子集，每个都是一个要计数的 itemset。

    (i)

    $$
    \text{memory}=\sum_{i=1}^{m}\binom{m}{i}\,\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    （OR $(2^M-1)\frac{1}{\varepsilon}(\log\varepsilon N)$，where M is the total number of items.）

    (ii) It is not nicely bounded because the memory consumption contains an exponential factor on m or M.

    *Optional solution 2（只挖频繁 **item**）*：一个事务最多带来 m 个 item。

    (i)

    $$
    \text{memory}=m\cdot\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    (ii) It is nicely bounded.

    **考场标准答法（English）**：先写明自己采用哪种理解（frequent itemsets 还是 frequent items），再给出对应公式与 nicely bounded 的判断。例如 "If we mine frequent itemsets, each transaction of size at most m has $2^m-1$ non-empty subsets, so the memory is $(2^m-1)\cdot\frac{1}{\varepsilon}\log(\varepsilon N)$, which is not nicely bounded because it contains the exponential factor $2^m$."

!!! warning "易错点"
    - (v) 中的 N 是 **15**（读完 3 个完整桶），不是 16。
    - (b)：$2^m-1$ 是指数级 → not nicely bounded；只数单个 item 是 m 倍 → nicely bounded。

## Sticky Sampling 与 Lossy Counting 的比较 { #sec-1-sticky-vs-lossy }

### 内存比较：N = 10³、10⁶、10⁹ { #s31 }
<span id="s32"></span><span id="s33"></span>

![L13 Slide 33](../assets/slides/L13/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 31–33 页原图（逐步展示）"
    ![L13 Slide 31](../assets/slides/L13/s031.jpg){ .slide loading=lazy }
    ![L13 Slide 32](../assets/slides/L13/s032.jpg){ .slide loading=lazy }
    ![L13 Slide 33](../assets/slides/L13/s033.jpg){ .slide loading=lazy }

参数 $s=0.02$，$\varepsilon=0.01$，$\delta=0.1$ 固定，只改变 $N$：

| | ε-deficient synopsis | Memory Consumption |
|---|---|---|
| Sticky Sampling | $1-\delta$ confidence | $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ |
| Lossy Counting | 100% confidence | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ |

- $N=1000$：Sticky = 1243，Lossy = 231；$N=1{,}000{,}000$：Sticky = 1243，Lossy = 922；$N=1{,}000{,}000{,}000$：Sticky = 1243，Lossy = **1612**，反超 Sticky。

Sticky Sampling（与 $N$ 无关）：

$$
\left\lceil\frac{2}{0.01}\ln\frac{1}{0.02\times 0.1}\right\rceil=\lceil 200\times\ln 500\rceil=\lceil 200\times 6.2146\rceil=\lceil 1242.92\rceil=1243
$$

Lossy Counting（$\frac{1}{\varepsilon}=100$）：

| N | $\varepsilon N$ | $\ln(\varepsilon N)$ | $100\ln(\varepsilon N)$ | 上取整 |
|---|---|---|---|---|
| $10^3$ | $10$ | $2.3026$ | $230.26$ | **231** |
| $10^6$ | $10^4$ | $4\times 2.3026=9.2103$ | $921.03$ | **922** |
| $10^9$ | $10^7$ | $7\times 2.3026=16.1181$ | $1611.81$ | **1612** |

公式里的 $\log$ 是**自然对数**（误用 $\log_{10}$ 得 100，$\log_2$ 得 333，都对不上 231）；$\ln 10^k=k\ln 10\approx 2.3026k$。

- $N$ 不太大时 Lossy Counting 更省内存，$N$ 极大时 Sticky Sampling 更省；但 Lossy Counting 是 100% 保证，Sticky Sampling 只有 $1-\delta=90\%$ 的把握。

!!! tip "考点"
    "What are the differences between Sticky Sampling and Lossy Counting?"（历年作业 HW3 Q1(c)）：

    1. *Sticky Sampling is a probabilistic algorithm (ε-deficient with probability at least 1−δ); Lossy Counting is a deterministic algorithm (ε-deficient with 100% confidence).*
    2. *Memory: Sticky Sampling uses at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, independent of N; Lossy Counting uses at most $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ entries, which grows with N.*
    3. *Inputs: Sticky Sampling needs s, ε, δ; Lossy Counting needs only s, ε.*
    4. *Entries: Sticky Sampling stores (e, f); Lossy Counting stores (e, f, Δ) and cleans D at every bucket boundary.*

    （历年官方答案写 Sticky 的存储 "independent of ε"，按公式应为 **independent of N**，答题写后者。）

## Space-Saving 算法 { #sec-1-space-saving }

### Space-Saving 的输入：s 与 M { #s37 }

![L13 Slide 37](../assets/slides/L13/s037.jpg){ .slide loading=lazy }

输入是 $s$（**Support threshold**）和 **$M$（Memory parameter）**（加数据流），**没有 $\varepsilon$、$\delta$**。

- Sticky Sampling（输入 $s,\varepsilon,\delta$）/ Lossy Counting（输入 $s,\varepsilon$）：**给定误差 ε，推出需要多少内存**；
- Space-Saving：**给定内存 M，推出能达到多小的误差**（$E\le 1/M$，[最大误差 E ≤ 1/M](#s40)）。

### M 的含义 { #s38 }

![L13 Slide 38](../assets/slides/L13/s038.jpg){ .slide loading=lazy }

**M: the greatest number of possible entries stored in the memory**，即 $M$ 是内存中**最多能存的条目数**。

$M$ 的单位是**条目 (entry)**，不是字节。题目给字节数（如 Final 2019 Q10 给 4096 bytes、每个条目 12 bytes）时要先换算成条目数再代入 $E\le 1/M$（[按批 (batch) 维护滑动窗口](#s45)）。

### Space-Saving 算法步骤 { #s39 }

![L13 Slide 39](../assets/slides/L13/s039.jpg){ .slide loading=lazy }

1. **D: Empty set**，将来存放 $(e,f,\Delta)$：$e$ 为 element；$f$ 为 Frequency of element since this entry was inserted into D（插入后出现的次数）；$\Delta$ 为 Max. possible error in f（$f$ 的最大可能误差）。
2. $p_e=0$（一个全局变量，初值 0）。
3. **When data e arrives**：
    - 若 $e$ 已在 D 中：$f$ 加 1；
    - 若 $e$ 不在 D 中：
        - 如果 D 的大小已经等于 $M$（满了）：
            - $p_e\leftarrow\min_{e\in D}\{f+\Delta\}$（取所有条目中 $f+\Delta$ 的最小值）；
            - 删除**所有**满足 $f+\Delta\le p_e$ 的条目；
        - （无论满没满）加入条目 $(e,1,p_e)$。
4. **[Output]**：输出所有满足下式的项：

    $$
    f+\Delta\ge sN
    $$

- $f\le f_0\le f+\Delta$：**$f+\Delta$ 是真实频率的上界**。满了就踢掉上界最小的项（最不可能频繁）。
- **$p_e$**：被踢掉的项真实频率 $\le p_e$，所以任何**不在 D 中**的项真实频率都 $\le p_e$；新项之前最多出现过 $p_e$ 次，故 $\Delta=p_e$。Final 2019 Q10 称它为 "the greatest possible frequency error"，并规定不在摘要中的项估计频率为 $p_e$。
- **输出用 $f+\Delta$（上界）**，所以不会漏报。

!!! warning "易错点"
    1. 课件版本**一次删除所有** $f+\Delta\le p_e$ 的条目，可能一次删多个；删完 D 不满，之后新项直接加入，不重新算 $p_e$。
    2. 新条目的 $\Delta$ 用**当前** $p_e$，即使这次 D 没满、没有重新计算 $p_e$。
    3. 输出规则是 $f+\Delta\ge sN$，与前两个算法的 $f+\varepsilon N\ge sN$ **不同**。
    4. $p_e$ 只在 D 满且有新项到来时更新，只增不减。

!!! tip "考点"
    每次 D 满时写出 "$p_e\leftarrow\min\{f+\Delta\}=\ldots$；remove … ；insert …"，再求输出。

### ✍️ 练习 · 2026 课堂练习 Ex.10 Q2 · Space-Saving 手算全过程 { #EX26-6Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q2（6 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[M 的含义](#s38)、[Space-Saving 算法步骤](#s39)

!!! question "题目（原文）"
    **Q2 Space-Saving Algorithm**

    Let s = 0.5.
    The data streams come in the following ordering. We just show the first 14 data events.
    I4, I1, I3, I2, I2, I1, I4, I1, I1, I4, I5, I7, I4, I9, …

    Consider Space-Saving Algorithm. Suppose that the algorithm can store at most 4 entries each of which corresponds to an item.

    (a) After reading the 10-th data event, what storage content does the algorithm store?

    (b) After reading the 11-th data event, what storage content does the algorithm store?

    (c) After reading the 12-th data event, what storage content does the algorithm store?

    (d) Continue the scenario from (c). Suppose we want to obtain the output from the algorithm at this moment. What is the output of the algorithm according to the storage content?

??? success "分步解析与答案"
    **(a) 读完前 10 个数据**（M = 4）

    前 10 个数据只有 I4、I1、I3、I2 四个 item，D 从未满时来新 item，所以 $p_e=0$，所有 Δ = 0，计数精确：

    | # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
    |---|---|---|---|---|---|---|---|---|---|---|
    | item | I4 | I1 | I3 | I2 | I2 | I1 | I4 | I1 | I1 | I4 |

    官方答案（$p_e=0$）：

    | entry | f + Δ |
    |---|---|
    | (I4, 3, 0) | 3 |
    | (I1, 4, 0) | 4 |
    | (I3, 1, 0) | 1 |
    | (I2, 2, 0) | 2 |

    **(b) 第 11 个数据 I5**

    I5 不在 D 中，且 D 已有 4 个条目（满了）：

    - $p_e\leftarrow\min_{e\in D}(f+\Delta)=\min\{3,4,1,2\}=1$
    - 删除所有 $f+\Delta\le p_e=1$ 的条目，即 (I3, 1, 0)
    - 加入 $(I5,1,p_e)=(I5,1,1)$

    官方答案（$p_e=1$）：

    | entry | f + Δ |
    |---|---|
    | (I4, 3, 0) | 3 |
    | (I1, 4, 0) | 4 |
    | (I5, 1, 1) | 2 |
    | (I2, 2, 0) | 2 |

    **(c) 第 12 个数据 I7**

    I7 不在 D 中，D 又满了：

    - $p_e\leftarrow\min(f+\Delta)=\min\{3,4,2,2\}=2$
    - 删除所有 $f+\Delta\le2$ 的条目：(I5, 1, 1) **和** (I2, 2, 0)，一次删两个
    - 加入 (I7, 1, 2)

    官方答案（$p_e=2$）：**(I4, 3, 0), (I1, 4, 0), (I7, 1, 2)**（只剩 3 个条目）。

    **(d) 输出**（N = 12）

    $$
    sN=0.5\times12=6
    $$

    | | f + Δ | f + Δ ≥ sN ? |
    |---|---|---|
    | I4 | 3 | No |
    | I1 | 4 | No |
    | I7 | 3 | No |

    官方答案：**output = { }（空集，没有频繁项）**。

    **考场标准答法（English）**：(a) $p_e=0$; D = {(I4,3,0), (I1,4,0), (I3,1,0), (I2,2,0)}. (b) $p_e\leftarrow\min_{e\in D}(f+\Delta)=1$; remove all entries with f + Δ ≤ $p_e$ (i.e., (I3,1,0)); insert (I5,1,1). (c) $p_e\leftarrow 2$; remove (I5,1,1) and (I2,2,0); insert (I7,1,2), so D = {(I4,3,0), (I1,4,0), (I7,1,2)}. (d) sN = 6. No item has f + Δ ≥ 6, so the output is empty.

!!! warning "易错点"
    - 删除 **所有** $f+\Delta\le p_e$ 的条目（(c) 删了 2 个），删完 D 不一定满。
    - 输出规则是 **f + Δ ≥ sN**；输出为空时明确写 “empty / no frequent item”。

### 最大误差 E ≤ 1/M { #s40 }

![L13 Slide 40](../assets/slides/L13/s040.jpg){ .slide loading=lazy }

- **Greatest Error（最大误差）**：设 $E$ 为**任何**估计频率中的最大误差，则

$$
E\le\frac{1}{M}
$$

- **ε-deficient synopsis**：如果 $E\le\varepsilon$，Space-Saving 就得到 ε-deficient 摘要。

**$E$ 是"分数"形式的误差** = 误差次数 ÷ $N$。课堂例子（$N=100$）：

| 项 | 真实频率 $f_0$ | 估计频率 | 误差（次数） | 误差（分数） |
|---|---|---|---|---|
| $I_1$ | 10 | 8 | 2 | 2/100 |
| $I_2$ | 7 | 7 | 0 | 0/100 |
| $I_3$ | 5 | 4 | 1 | 1/100 |
| … | … | … | … | … |
| $I_7$ | 25 | 20 | 5 | 5/100 |

误差分数最大的是 5/100，所以 $E=5/100$。$E\le\frac{1}{M}$ 等价于每个项的误差**次数** $\le\frac{N}{M}$。

**为什么 $E\le 1/M$**：所有条目的 $f+\Delta$ 之和 $\le N$；D 满时 $M$ 个条目，最小值 $p_e\le\frac{N}{M}$；每个误差 $\le\Delta\le p_e\le\frac{N}{M}$，除以 $N$ 得 $E\le\frac{1}{M}$。选 **$M\ge 1/\varepsilon$** 即 $E\le\varepsilon$，得到 ε-deficient（如 $\varepsilon=0.01$ 只需 $M=100$）。

!!! tip "考点"
    1. 结论 "$E\le 1/M$"（error in fraction），"Space-Saving computes an ε-deficient synopsis if $E\le\varepsilon$"。
    2. 内存给字节时：可存条目数 = 可用字节 ÷ 每条目字节数，再求 $1/M$（[按批 (batch) 维护滑动窗口](#s45)，Final 2019 Q10）。
    3. $1/M$ 是对**任何**数据流都成立的通用上界，具体数据流上的误差可能更小（HW3 Q4）。

### ✍️ 练习 · 历年作业 HW3 Q4 · Space-Saving 误差的最大值与最小值 { #PHW3-Q4 }

<span class="src src-hwpast">历年作业 HW3 Q4（20 Marks）</span> <span class="ans ans-official">有官方解答</span> 知识点：[M 的含义](#s38)、[Space-Saving 算法步骤](#s39)、[最大误差 E ≤ 1/M](#s40)

!!! question "题目（原文）"
    **Q4 (20 Marks)**

    Consider the Space-Saving algorithm. Let n be the total number of possible items (e.g., I4 and I5) which appear in the data stream read so far. Let N be the length of the data stream read so far. Let M be the greatest number of possible entries stored in the memory for the Space-Saving algorithm. Suppose that M is 1,000 and N is 100,000. Each item I stored in the memory appears in the form of (I, f, Δ) where f is the frequency of this item since this entry was inserted into the memory and Δ is the maximum possible error in f over the entire data stream read so far. The error of I, denoted by error(I), is defined to be Δ/N. The error of the whole algorithm is defined to be $\max_{I\in X}$ error(I) where X is the set of all possible items which appear in the data stream read so far.
    We know that one instance of the data stream and another instance of the data stream give different errors of the algorithm. (Note: One instance of the data stream corresponds to a real example like "I1, I3, I7, I1, …." while another instance of the data stream corresponds to another real example like "I8, I1, I1, I2, …").

    (a) What is the greatest possible value of n such that the error of the whole algorithm on *any* instances of the data stream is 0?

    (b) Let $n_{max}$ be the answer of part (a). Suppose that n is equal to $n_{max}$ + 1. Note that the following question asks for the greatest/smallest possible error of the whole algorithm on a *single* instance of the data stream (instead of *any* instances of the data stream). Note that the error bound learnt in class is very *general* for *any* instances of the data stream and *any* values of n, N and M.

    - (i) Write down the greatest possible error of the whole algorithm on a single instance of the data stream.
    - (ii) Write down the smallest possible error of the whole algorithm on a single instance of the data stream.

    (c) Suppose that n is equal to 10,000.

    - (i) Write down the greatest possible error of the whole algorithm on a single instance of the data stream.
    - (ii) Write down the smallest possible error of the whole algorithm on a single instance of the data stream.

??? success "分步解析与答案"
    **官方答案（官方只给了答案，没有过程）**

    | 小题 | 答案 |
    |---|---|
    | (a) | 1000 |
    | (b)(i) | 99/100,000 |
    | (b)(ii) | 1/100,000 |
    | (c)(i) | 99/100,000 |
    | (c)(ii) | 9/100,000（or 10/100,000） |

    **一个条目的 Δ 就是它被插入那一刻的 $p_e$**（只有 D 满且来新 item 时才更新 $p_e$）。

    **(a) $n_{max}=1000$**

    - 若 n ≤ 1000：第 k 个不同 item 第一次出现时 D 最多 k − 1 ≤ 999 个条目，没满，不会触发更新，$p_e$ 永远是 0，误差为 0，**对任何数据流都成立**。
    - 若 n = 1001：第 1001 个不同 item 到达时 D 必然已满，$p_e\ge1$，误差 > 0。

    **(b)(i) n = 1001 时最大误差 99/100,000**

    关键事实：**D 满时，所有条目的 $f+\Delta$ 之和恰好等于已读数据个数**（考察 $\Phi=\sum_{D}(f+\Delta)+(M-\lvert D\rvert)\,p_e$，每读一个数据 Φ 恰好加 1）。

    若第 100,000 个数据触发更新，更新前和 = 99,999，1000 个条目的最小值不超过平均值：

    $$
    p_e=\min_{e\in D}(f+\Delta)\le\left\lfloor\frac{99{,}999}{1000}\right\rfloor=99
    $$

    更早的更新时 $p_e$ 只会更小，所以 Δ ≤ 99，误差 ≤ 99/100,000。

    能取到：前 99,999 个数据里 999 个 item 各出现 100 次、1 个出现 99 次；第 100,000 个是第 1001 个不同 item → $p_e=99$，加入 (new, 1, 99)，误差 = **99/100,000**（比通用上界 $\frac1M=\frac{100}{100{,}000}$ 略小）。

    **(b)(ii) n = 1001 时最小误差 1/100,000**

    至少一次更新，且 $f\ge1$，所以 $p_e\ge1$。能取到：某 item 只出现 1 次，第 1001 个不同 item 到达时 $p_e=1$，加入 (new, 1, 1)。误差 = **1/100,000**。

    **(c)(i) n = 10,000 时最大误差仍是 99/100,000**

    (b)(i) 的上界与 n 无关。能取到：让 10,000 个不同 item 先流过内存，再把 D 中条目的 $f+\Delta$ 抬到 999 个为 100、1 个为 99（共 99,999 个），第 100,000 个数据是早先被删的 item，Δ = 99。

    **(c)(ii) n = 10,000 时最小误差 9/100,000**

    - 每次更新后 $p_e$ **至少增加 1**；每次更新最多放进 1000 个新的不同 item。
    - 前 1000 个不同 item 不需要更新，剩下 9000 个至少需要 9 次更新，所以最后 $p_e\ge9$，Δ ≥ 9。
    - 能取到：每 1000 个不同 item 各出现 1 次为一轮，第 10 轮的条目 Δ = 9。

    最小误差 **9/100,000**（官方也接受 10/100,000）。

    **考场标准答法（English）**：(a) 1000. If n ≤ M = 1000, every item gets its own entry and no replacement happens, so Δ = 0 for all items. (b)(i) 99/100,000. (ii) 1/100,000. (c)(i) 99/100,000. (ii) 9/100,000.

!!! warning "易错点"
    - 区分 “on **any** instances”（(a)）和 “on a **single** instance”（(b)(c)，存在一个数据流能取到即可）。
    - 误差定义为 Δ/N，分母是 N = 100,000，不是 M。

### 三个算法总比较 { #s41 }

![L13 Slide 41](../assets/slides/L13/s041.jpg){ .slide loading=lazy }

（$s=0.02$，$\varepsilon=0.01$，$\delta=0.1$，$N=10^9$）

| | ε-deficient synopsis | Memory Consumption |
|---|---|---|
| Sticky Sampling | $1-\delta$ confidence | $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（= 1243） |
| Lossy Counting | 100% confidence | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（= 1612） |
| **Space-Saving** | **100% confidence where $E\le\varepsilon$** | **$M$** |

**Memory can be very large (e.g., 4,000,000). Since $E\le 1/M$, the error is very small.**

- Space-Saving 是**确定性**的：$1/M\le\varepsilon$ 时 100% 满足 ε-deficient；内存固定为 $M$，与 $N$ 无关。
- 要达到 $\varepsilon=0.01$ 只要 $M=100$ 个条目，远少于 Sticky 的 1243 和 Lossy 的 1612。

!!! tip "考点"
    "What are the differences between Lossy Counting and Space-Saving?"（历年作业 HW3 Q1(d)）：

    1. *Lossy Counting requires an error parameter ε, from which we can deduce the memory storage; Space-Saving requires a memory parameter M, from which we can deduce the error ($E\le 1/M$).*
    2. *Given the same memory, Space-Saving has a smaller error than Lossy Counting.*（理由：用 $m$ 个条目时，Lossy Counting 的 ε 满足 $\frac{1}{\varepsilon}\ln(\varepsilon N)=m$，$N$ 较大时 $\ln(\varepsilon N)>1$，所以 $\varepsilon>\frac{1}{m}$；Space-Saving 的误差是 $\frac{1}{m}$。）
    3. *Lossy Counting's memory grows with N; Space-Saving's memory is fixed (M).*
    4. *Output rule: Lossy Counting uses $f+\varepsilon N\ge sN$; Space-Saving uses $f+\Delta\ge sN$.*

### ✍️ 练习 · 2026 HW3 Q2 · Sticky Sampling 的 ε-deficient 证明与三算法比较 { #HW26-3-Q2 }

<span class="src src-hw26">2026 HW3 Q2（20 Marks）</span> <span class="ans ans-official">有官方解答（历年同题）</span> 知识点：[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18)、[采样率 r 的翻倍规律与参数 t](#s21)、[Sticky Sampling 算法步骤](#s24)、[分析：正确性与内存](#s25)、[Lossy Counting 算法步骤](#s29)、[分析：正确性与内存](#s30)、[内存比较：N = 10³、10⁶、10⁹](#s31)、[Space-Saving 算法步骤](#s39)、[最大误差 E ≤ 1/M](#s40)、[三个算法总比较](#s41)

!!! question "题目（原文）"
    Q2 [20 Marks]

    (a) Consider Sticky Sampling Algorithm.
    Prove that Sticky Sampling Algorithm has an ε-deficient synopsis with probability at least 1-δ.
    (Hints: You can read the paper about Sticky Sampling Algorithm for reference. The proof there is too brief. Please use your own words and elaborate the proof in this question.)

    (b) What are the differences between Sticky Sampling Algorithm and Lossy Counting Algorithm?

    (c) What are the differences between Lossy Counting Algorithm and Space-Saving Algorithm?

??? success "分步解析与答案"
    **(a) 证明（官方解答）**

    **符号**：N 为已读的数据总数；$f_0$ 为元素 e 的真实频率；$\tilde f$ 为存储的频率；r 为当前采样率；$t=\lceil\frac1\varepsilon\ln(s^{-1}\delta^{-1})\rceil$（[采样率 r 的翻倍规律与参数 t](#s21)）。

    **准备 1：$\frac1r\ge\frac tN$**

    官方：The first 2t elements find their way into S. When the sampling rate is r ≥ 2, we have N = rt + Δ, where Δ ∈ [1, rt).

    $$
    N=rt+\Delta\quad\Rightarrow\quad\frac1r=\frac{t+\frac{\Delta}{r}}{N}\quad\Rightarrow\quad\frac1r\ge\frac tN
    $$

    （Δ 是“多出来的数据个数”，与 Lossy Counting 的 Δ 无关；采样率为 r 的段是第 $rt+1\sim2rt$ 个数据。）

    **准备 2：$\tilde f\le f_0$，误差从哪里来**

    官方：Consider an element e in S. The stored frequency $\tilde f$ of e is at most the true frequency $f_0$ of e. Why is the value of $\tilde f$ different from $f_0$? This is because the stored frequency $\tilde f$ is deducted by tossing a coin repeatedly. If the outcome is "tail", the stored frequency will be decremented. The reason why e still remains in S is that the outcome of the last toss is "head". Note that

    $$
    P(\text{Head})=\frac1r\qquad\text{and}\qquad P(\text{Tail})=1-\frac1r
    $$

    少计有两种来源：① 采样率改变时抛到 tail；② e 不在 S 中时到达但**插入失败**。

    **证明结构（官方）**

    - **Part A**：先证明 with confidence at least 1 − δ，$f_0-\tilde f\le\varepsilon N$。
    - **Part B**：再用 Part A 的结果证明算法输出满足 ε-deficient synopsis 的三个条件。

    **Part A**

    > **Lemma 1** Let C be a non-negative integer. $\text{Prob}(f_0-\tilde f=C)\le\frac1r\left(1-\frac1r\right)^C$, where r is the current sampling rate.

    官方证明（整理）：

    - Let x be the total number of the changes of sampling rate. Let $r_i$ be the sampling rate at the i-th time of changing sampling rate.
    - **第一种情形**：每个边界之后，该 item 的条目都还在内存中。在第 i 次改变采样率时，e 的存储频率被减了 $n_i$ 次（抛出了 $n_i$ 个 tail），每个 tail 的概率 $P(\text{tail})=1-\frac1{r_i}\le1-\frac1{r_x}$。
    - **第二种情形**：在第 i 个边界之后，该 item 的条目不在内存中。在两个相邻边界之间 e 到达但插入失败（unsuccessful insertion），概率 $1-\frac1{r_i}\le1-\frac1{r_x}$。
    - Just after the x-th time of changing sampling rate, $f_0-\tilde f$ is equal to C，也就是一共发生了 C 次 frequency loss。每次 loss 要么是边界处抛到 tail，要么是两个边界之间的插入失败，概率都 ≤ $1-\frac1{r_x}$。
    - e 仍在内存中，说明最后一次抛硬币是 head，概率 $\frac1{r_x}$。因此

    $$
    P(\text{there are C times of frequency loss of } f_0)\le\frac1{r_x}\left(1-\frac1{r_x}\right)^C
    $$

    （“先失败 C 次、再成功 1 次”；$r_x$ 即当前采样率 r，$r_1\lt\cdots\lt r_x$。）

    > **Lemma 2** $\text{Prob}(f_0-\tilde f\ge\varepsilon N)\le e^{-\varepsilon t}$

    官方推导：

    $$
    \begin{aligned}
    &\text{Prob}(f_0-\tilde f\ge\varepsilon N)\\
    &=\text{Prob}(f_0-\tilde f=\varepsilon N)+\text{Prob}(f_0-\tilde f=\varepsilon N+1)+\text{Prob}(f_0-\tilde f=\varepsilon N+2)+\cdots\\
    &\le\frac1r\Big(1-\frac1r\Big)^{\varepsilon N}+\frac1r\Big(1-\frac1r\Big)^{\varepsilon N+1}+\frac1r\Big(1-\frac1r\Big)^{\varepsilon N+2}+\cdots\\
    &=\frac1r\left[\Big(1-\frac1r\Big)^{\varepsilon N}+\Big(1-\frac1r\Big)^{\varepsilon N+1}+\Big(1-\frac1r\Big)^{\varepsilon N+2}+\cdots\right]\\
    &=\frac1r\times\frac{\left(1-\frac1r\right)^{\varepsilon N}}{1-\left(1-\frac1r\right)}\\
    &=\Big(1-\frac1r\Big)^{\varepsilon N}\\
    &\le\Big(1-\frac tN\Big)^{\varepsilon N}\qquad\Big(\text{because }\frac1r\ge\frac tN\Big)\\
    &\le e^{-\varepsilon t}\qquad\Big(\text{because }\lim_{N\to\infty}\Big(1+\frac{-t}{N}\Big)^N=e^{-t}\Big)
    \end{aligned}
    $$

    （几何级数首项 $(1-\frac1r)^{\varepsilon N}$、公比 $(1-\frac1r)$；最后一步 $\left[\left(1-\frac tN\right)^{N}\right]^{\varepsilon}\le\left(e^{-t}\right)^{\varepsilon}$，因 $1-x\le e^{-x}$。）

    > **Lemma 3** The probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$ is at most δ.

    官方证明：The greatest no. of frequent elements (i.e., elements with frequency at least sN) is equal to $\frac{N}{sN}=\frac1s$. Thus, the probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$ is

    $$
    \begin{aligned}
    &\le e^{-\varepsilon t}\times\frac1s=\frac{e^{-\varepsilon t}}{s}\\
    &=\frac{e^{-\varepsilon\left\lceil\frac1\varepsilon\ln(s^{-1}\delta^{-1})\right\rceil}}{s}\\
    &\le\frac{e^{-\varepsilon\left(\frac1\varepsilon\ln(s^{-1}\delta^{-1})\right)}}{s}\\
    &=\delta
    \end{aligned}
    $$

    （第一行用 union bound；第三行因上取整使指数变大；$e^{-\ln(s^{-1}\delta^{-1})}=s\delta$，除以 s 得 δ——t 正是为此设计。）

    > **Lemma 4** With confidence at least 1 − δ, $f_0-\tilde f\le\varepsilon N$ ……(1)

    官方证明：The probability that each frequent element has $f_0-\tilde f\le\varepsilon N$ = 1 − (probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$) ≥ 1 − δ.（the boundary case, i.e., when $f_0-\tilde f=\varepsilon N$, is not handled here for the sake of simplicity）In other words, $\text{Prob}(f_0-\tilde f\le\varepsilon N)\ge1-\delta$. Lemma 4 is the result for Part A.

    **Part B：检查 ε-deficient synopsis 的三个条件（[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18)）**

    - **Condition 2**（估计频率与真实频率之差 ≤ εN）：就是 (1)，以至少 1 − δ 的置信度成立。
    - **Condition 1**（无 false negative）：Consider an item with true frequency $f_0\ge sN$. From (1),

    $$
    \tilde f+\varepsilon N\ge f_0\ \Rightarrow\ \tilde f+\varepsilon N\ge sN
    $$

    That is, an item with true frequency $f_0\ge sN$ has $\tilde f+\varepsilon N\ge sN$ during the execution of the algorithm, so this item is in the algorithm output（输出规则 $f+\varepsilon N\ge sN$，[Sticky Sampling 算法步骤](#s24)）。Thus, the first condition is satisfied.

    - **Condition 3**（真实频率小于 $(s-\varepsilon)N$ 的 item 报成 infrequent）：Consider an item with true frequency $f_0\le(s-\varepsilon)N$. Thus,

    $$
    f_0\le sN-\varepsilon N\ \Rightarrow\ f_0+\varepsilon N\le sN\ \Rightarrow\ \tilde f+\varepsilon N\le sN\quad(\text{since }\tilde f\le f_0)
    $$

    We conclude that this item is NOT in the algorithm output (i.e., it is classified as an infrequent item). Thus, the third condition is satisfied.

    （课件 Condition 3 是严格小于，此时 $\tilde f+\varepsilon N\lt sN$；这一步**确定性成立**。）

    **结论**：三个条件同时以至少 1 − δ 的概率成立，所以 Sticky Sampling 以至少 1 − δ 的概率得到 ε-deficient synopsis（即 [分析：正确性与内存](#s25) 的结论）。∎

    **(a) 考场标准答法（English，证明骨架）**

    1. For $r\ge2$, $N=rt+\Delta$ with $\Delta\ge1$, so $\frac1r\ge\frac tN$.
    2. $\tilde f\le f_0$, because counts are only lost (by tails at rate changes or by unsuccessful insertions), each with probability at most $1-\frac1r$, and the item stays in S only if the last toss is a head (probability $\frac1r$). Hence $P(f_0-\tilde f=C)\le\frac1r(1-\frac1r)^C$.
    3. Summing the geometric series gives $P(f_0-\tilde f\ge\varepsilon N)\le(1-\frac1r)^{\varepsilon N}\le(1-\frac tN)^{\varepsilon N}\le e^{-\varepsilon t}$.
    4. There are at most $\frac1s$ frequent items. By the union bound, $P(\text{some frequent item has } f_0-\tilde f\ge\varepsilon N)\le\frac{e^{-\varepsilon t}}{s}\le\delta$ by the choice of t.
    5. So with probability at least $1-\delta$, $f_0-\tilde f\le\varepsilon N$ (Condition 2). Then $f_0\ge sN$ implies $\tilde f+\varepsilon N\ge sN$, so the item is output (Condition 1). And $f_0\lt (s-\varepsilon)N$ implies $\tilde f+\varepsilon N\le f_0+\varepsilon N\lt sN$, so the item is not output (Condition 3).

    ---

    **(b) Sticky Sampling vs Lossy Counting**

    官方答案：

    1. Sticky Sampling Algorithm is a probabilistic algorithm. Lossy Counting Algorithm is a deterministic algorithm.
    2. Storage of Sticky Sampling Algorithm is independent of ε. Storage of Lossy Counting Algorithm is dependent on ε.

    | | Sticky Sampling | Lossy Counting |
    |---|---|---|
    | 类型 | probabilistic（随机采样、抛硬币） | deterministic |
    | ε-deficient synopsis | $1-\delta$ confidence | 100% confidence |
    | 参数 | s, ε, δ | s, ε |
    | 条目 | (e, f) | (e, f, Δ) |
    | 内存 | $\lceil\frac2\varepsilon\ln(s^{-1}\delta^{-1})\rceil$（平均） | $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ |
    | 例：s = 0.02, ε = 0.01, δ = 0.1 | 一直是 1243 | N = 1000 时 231，$10^6$ 时 922，$10^9$ 时 1612 |

    第 2 点的实质：Sticky Sampling 平均内存**不随 N 增长**，Lossy Counting 随 N 增长。

    **(c) Lossy Counting vs Space-Saving**

    官方答案：

    1. Lossy Counting Algorithm requires an error parameter ε which we can deduce the memory storage. Space-Saving Algorithm requires the memory parameter M which we can deduce the error.
    2. Given the same memory (i.e., the max. memory that we can use), Space-Saving Algorithm has smaller error than Lossy Counting Algorithm.

    | | Lossy Counting | Space-Saving |
    |---|---|---|
    | 用户给的参数 | 误差 ε → 推出内存 $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ | 内存 M → 推出误差 $E\le\frac1M$ |
    | 内存 | 随 N 增长 | 固定为 M 个条目 |
    | 删除时机 | 每到桶边界，删 $f+\Delta\le b_{current}$ | D 满且来新 item 时，删 $f+\Delta\le p_e$ |
    | 新条目 | $(e,1,b_{current}-1)$ | $(e,1,p_e)$ |
    | 输出规则 | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
    | 保证 | 100% confidence | 100% confidence where $E\le\varepsilon$ |

    **(b)(c) 考场标准答法（English）**：写官方的两条，可补一句理由，例如 "Sticky Sampling guarantees an ε-deficient synopsis with probability at least 1 − δ, while Lossy Counting guarantees it with 100% confidence."

!!! warning "易错点"
    - **只有 Sticky Sampling 是 probabilistic**，Lossy Counting 和 Space-Saving 都是 deterministic。
    - 内存：Lossy 随 N 增长；Sticky 平均与 N 无关；Space-Saving 固定为 M。
    - union bound 只对**频繁元素**（至多 1/s 个）用，不是对所有元素。

## 滑动窗口上的数据流挖掘 { #sec-1-sliding-window }

### 滑动窗口中的频繁项集挖掘 { #s44 }

![L13 Slide 44](../assets/slides/L13/s044.jpg){ .slide loading=lazy }

- 滑动窗口部分讨论 **frequent pattern/itemset**：**To find frequent itemsets in a sliding window**（事务如 $t_1$: $I_1\ I_2$；$t_2$: $I_1\ I_3\ I_4$；……），支持度只数**窗口内**的事务。
- **难点**：窗口滑动时既要加入新事务，又要删除过期事务的贡献；前面的摘要记不住每次出现的时刻，无法精确减掉过期数据。解决办法：按批处理。

### 按批 (batch) 维护滑动窗口 { #s45 }
<span id="s46"></span>

![L13 Slide 46](../assets/slides/L13/s046.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图（逐步展示）"
    ![L13 Slide 45](../assets/slides/L13/s045.jpg){ .slide loading=lazy }
    ![L13 Slide 46](../assets/slides/L13/s046.jpg){ .slide loading=lazy }

- 数据流切成批 (batch) $B_1,B_2,\ldots$，每批一个**单独**的 **Storage**（摘要）；滑动窗口 = **Last 4 batches**。
- 新批 $B_5$ 到来：窗口右移到 $B_2\sim B_5$，$B_1$ 的 Storage **Remove the whole batch**（整批删除），不需要从计数里"减掉"旧数据。
- **查询时合并**：把 4 个 Storage 里同一项的估计频率**加起来**，与 $sN$（$N=4B$，$B$ 为批大小）比较。
- **代价**：窗口只能按整批移动，批中间时刻无法精确对应"最近 $4B$ 个数据"。

**用 Space-Saving 做每批摘要时的误差分析**（Final 2019 Q10、HW3 Q3）：

- 记第 $i$ 个摘要为 $X_i$。项 $e$ 在 $X_i$ 里的估计 $h(e,X_i)$：若有条目 $(e,f,\Delta)$ 则取 $f+\Delta$，否则取 $X_i.p$（即该摘要的 $p_e$）。
- 合并估计：

    $$
    g(e)=\sum_{i=1}^{4}h(e,X_i),\qquad \text{output } e \text{ if } g(e)\ge sN,\ N=4B
    $$

- 每个摘要能存 $M$ 个条目，每批长 $B$，所以每批的误差次数 $\le\frac{B}{M}$；4 批合起来 $\le\frac{4B}{M}$；除以窗口长度 $N=4B$，得到的分数误差仍是

    $$
    \frac{4B/M}{4B}=\frac{1}{M}
    $$

!!! example "例子：Final 2019 Q10 的计算"
    存 4 个摘要的内存共 4096 bytes，平均分成 4 份，每份 $4096/4=1024$ bytes。每个摘要的 $p$ 占 4 bytes，剩 $1024-4=1020$ bytes 存条目。每个条目 $(e,f,\Delta)$ 占 12 bytes，可存 $1020/12=85$ 个条目，即 $M=85$。
    每个摘要的最大误差（分数）为 $1/85$。4 批合计误差次数 $\le\frac{4B}{85}$，除以 $N=4B$ 得最大误差 $\frac{1}{85}\approx 0.011765$。

!!! warning "易错点"
    1. **先扣除 $p$ 占的空间，再除以每个条目的字节数**，不要直接用 1024/12。
    2. 4 批合并**不会**让分数误差变成 $4/M$：误差次数变成 4 倍，窗口长度也变成 4 倍，比值不变。
    3. 不在某个摘要里的项，估计值取该摘要的 $p_e$，不是 0（上界估计，才不会漏报）。
    4. 当前批没读完时需另外的内存（Final 2019 Q10 的 $M_1$）暂存原始数据。查询时刻不在批边界上（HW3 Q3(b)）时，最老一批只有部分在窗口内，会额外引入误差。

!!! tip "考点"
    英文要点：*"We use a batch-based approach: the stream is divided into batches of size B, and a separate summary (storage) is kept for each of the last 4 batches. When a new batch arrives, the whole oldest batch (its summary) is removed. The estimated frequency of an item is the sum of its estimated frequencies in the 4 summaries, and an item is output if this sum ≥ sN where N = 4B. If each summary is a Space-Saving summary with M entries, the greatest error (in fraction) is 1/M."*

### ✍️ 练习 · 2026 HW3 Q3 · 用 Space-Saving 做批量滑动窗口频繁项 { #HW26-3-Q3 }

<span class="src src-hw26">2026 HW3 Q3（20 Marks）</span> <span class="ans ans-official">有官方解答（历年同题）</span> 知识点：[Space-Saving 算法步骤](#s39)、[最大误差 E ≤ 1/M](#s40)、[按批 (batch) 维护滑动窗口](#s45)、[按批 (batch) 维护滑动窗口](#s46)

相关真题：[Final 2019 Q10](../papers/final-2019.md#q10)（同一算法，给出具体字节数）。

!!! question "题目（原文）"
    Q3 [20 Marks]

    We want to find frequent items over a sliding window.
    Suppose that we want to re-use the Space-Saving algorithm.

    Assume that we use the batch-based approach for this purpose. Let B be the batch size. The first B-th data points form the first batch. The next B-th data points form the second batch. We can also form other batches for the remaining data points.

    (a) Suppose that we are interested in finding frequent items over the 4 recent batches after reading 100 x B data points. Note that 100 x B is a multiple of the batch size B.

    - (i) Please design an algorithm for this problem such that the error introduced (in terms of the frequency of an item in fraction) is minimized.
    - (ii) What is the greatest error in any estimated frequency (in fraction) for the above algorithm?

    (b) Suppose that we are interested in finding frequent items over the most recent 4B data points after reading 100.5 x B data points. Note that 100.5 x B is not a multiple of the batch size. Besides, the most recent 4B data points discussed above come from 4 complete batches and 1 incomplete batch. Specifically, if the 4 complete batches are B<sub>1</sub>, B<sub>2</sub>, B<sub>3</sub> and B<sub>4</sub> where B<sub>1</sub> is the oldest batch, then conceptually, some older data points in B<sub>1</sub> should not be used for finding frequent items but some newer data points in B<sub>1</sub> should be used. Besides, conceptually, all data points in B<sub>2</sub>, B<sub>3</sub> and B<sub>4</sub> should be used. All data points in the incomplete batch should be used.

    - (i) Please design an algorithm for this problem such that the error introduced (in terms of the frequency of an item in fraction) is minimized.
    - (ii) What is the greatest error in any estimated frequency (in fraction) for the above algorithm?

??? success "分步解析与答案"
    **思路**：每个 batch 的 storage 用一个 **Space-Saving 摘要**，再用 $E\le\frac1M$（[最大误差 E ≤ 1/M](#s40)）算整体误差。

    **(a)(i) 算法设计（官方解答）**

    Let M be the memory size (in *bytes*, not the *number of entries* in the form of (e, f, Δ) discussed in class). We divide the memory into two parts:

    1. Part 1: buffer which stores the incoming data;
    2. Part 2: summary of previous batches.

    We allocate the memory for Part 1 with B bytes, and the memory for Part 2 is M − B bytes. Since B is given, the memory sizes for Part 1 and Part 2 are fixed. We divide the memory for Part 2 into 4 partitions of equal size. (We do not divide the memory into 4 partitions of adjustable size because in the worst case, in order to minimize the error, we also need the equal-sized partitions.) Thus, we have four batches. Each batch is associated with a summary. For each batch, we can update the summary like what the original Space-Saving algorithm does.

    Given a set S of data points, the summary stored by the Space-Saving algorithm for this set is denoted by SpaceSaving(S). Let X = SpaceSaving(S). X contains two components:

    - X.E：a list of entries, each in the form of (e, f, Δ), where e is the item number, f is the frequency of the item (recorded after this entry is created) and Δ is the maximum possible error in f;
    - X.p：equal to the variable $p_e$ used in the Space-Saving algorithm discussed in class (i.e., the greatest possible frequency error).

    Output:

    - Let $f(e,B_i)$ be the count of element e stored in the summary of batch $B_i$. If the entry (e, f, Δ) for e exists in the summary of batch $B_i$, $f(e,B_i)=f$; otherwise it is 0.
    - Let $\Delta(e,B_i)$ be the Δ value of element e stored in batch $B_i$. If the entry (e, f, Δ) for e exists in the summary X of batch $B_i$, $\Delta(e,B_i)=\Delta$; otherwise it is equal to X.p.
    - For each item e, calculate

    $$
    f_e=\sum_{i=1}^{4}f(e,B_i)\qquad\text{and}\qquad\Delta_e=\sum_{i=1}^{4}\Delta(e,B_i)
    $$

    - Get a list of items where $f_e+\Delta_e\ge sN$, where N = 4B.

    - buffer（Part 1）原样存当前未读完的 batch，读完后跑 Space-Saving。
    - 窗口滑动：discard X1；X1 ← X2；X2 ← X3；X3 ← X4；X4 ← SpaceSaving(B_i)（[Final 2019 Q10](../papers/final-2019.md#q10) 写法）。
    - 4 份平分：误差与条目数成反比，平分使最坏情况总误差最小。
    - 不在摘要里的 item 用 X.p：$f_e+\Delta_e$ 是窗口内真实频率的**上界**，不会漏报。

    **(a)(ii) 最大误差（官方解答）**

    - The memory for Part 2 is M − B. Since it is divided into 4 equal-sized parts, each part occupies $\frac{M-B}{4}$.
    - Consider a part containing a summary X. Assume that the second component of X (i.e., X.p) occupies 1 byte. Then the first component of X occupies $\frac{M-B}{4}-1$.
    - Let m be the size occupied by a single entry in the form of (e, f, Δ). The total number of entries is $\left[\frac{M-B}{4}-1\right]/m$.

    $$
    \text{For each batch, the greatest error in fraction}=\frac{1}{\dfrac{\frac{M-B}{4}-1}{m}}=\frac{4m}{M-B-4}
    $$

    $$
    \text{The overall greatest error in count}=\frac{4m}{M-B-4}\times4B=\frac{16mB}{M-B-4}
    $$

    $$
    \text{The overall greatest error in fraction}=\frac{16mB}{M-B-4}\times\frac{1}{4B}=\frac{4m}{M-B-4}
    $$

    - 拼接 4 个摘要**不放大比例误差**（误差次数 ×4B，再除以 N = 4B）。
    - 代入 [Final 2019 Q10](../papers/final-2019.md#q10)（Part 2 = 4096 bytes，X.p 占 4 bytes，每个条目 12 bytes）：每份 1024 bytes，条目数 (1024 − 4)/12 = 85，误差 = 1/85 ≈ 0.011765。

    **(b)(i) 窗口不对齐时的算法设计（官方解答）**

    读了 100.5B 个数据（完整的第 1–100 批 + 第 101 批的前 0.5B 个），最近 4B 个数据 =

    | 部分 | 来源 | 个数 | 在窗口内？ |
    |---|---|---|---|
    | $B_1$ 的较新一半 | 第 97 批 | 0.5B | 只有后一半在窗口内 |
    | $B_2,B_3,B_4$ | 第 98–100 批 | 3B | 全部 |
    | I（incomplete batch） | 第 101 批 | 0.5B | 全部 |

    合计 0.5B + 3B + 0.5B = 4B。

    官方：The answer of (b)(i) is the same as the answer of (a)(i), but we need to update the output part. Note that the incomplete batch contains all items over data streams instead of the summary.

    - $f(e,B_i)$、$\Delta(e,B_i)$ 定义同 (a)(i)。
    - Let I be the incomplete batch. Let $f(e,I)$ be the exact count of element e in the incomplete batch I.
    - Consider batch $B_1$. For each item e, calculate $Y_e=\min\{f(e,B_1)+\Delta(e,B_1),\ 0.5B\}$.
    - Consider batches $B_2,B_3,B_4,I$. For each item e, calculate

    $$
    f_e=\sum_{i=2}^{4}f(e,B_i)+f(e,I)\qquad\text{and}\qquad\Delta_e=\sum_{i=2}^{4}\Delta(e,B_i)+0
    $$

    - Get a list of items where $f_e+\Delta_e+Y_e\ge sN$, where N = 4B.

    - **I 是精确的**：在 buffer 里是原始数据，误差为 0。
    - **$B_1$**：摘要分不出哪部分已过期，为不漏报取上界 $f+\Delta$，但窗口内最多只有 B₁ 的 0.5B 个数据，所以和 0.5B 取 min，即 $Y_e$。

    **(b)(ii) 最大误差（官方解答）**

    For each of batches $B_2,B_3,B_4$:

    $$
    \text{the greatest error in fraction}=\frac{1}{\dfrac{\frac{M-B}{4}-1}{m}}=\frac{4m}{M-B-4}
    $$

    For batch I, the greatest error = 0 in both count and fraction. For batch $B_1$, the greatest error in fraction is 0.5, so the greatest error in count is 0.5B.

    $$
    \text{The overall greatest error in count}=\frac{4m}{M-B-4}\times3B+0+0.5B=\frac{12mB}{M-B-4}+0.5B
    $$

    $$
    \text{So, the overall greatest error in fraction}=\frac{1}{4B}\times\left(\frac{12mB}{M-B-4}+0.5B\right)=\frac{3m}{M-B-4}+\frac18
    $$

    （$B_1$ 最坏情况：某 item 全出现在已过期的前一半，真实贡献 0，估计成 0.5B。$\frac18=\frac{0.5B}{4B}$ **不会因更多内存而变小**。）

    **最终答案**

    - (a)(ii) $\dfrac{4m}{M-B-4}$（in fraction；in count 为 $\dfrac{16mB}{M-B-4}$）
    - (b)(ii) $\dfrac{3m}{M-B-4}+\dfrac18$（in fraction；in count 为 $\dfrac{12mB}{M-B-4}+0.5B$）

    其中 M = 总内存（bytes），B = batch 大小（buffer 占 B bytes），X.p 占 1 byte，每个条目占 m bytes（官方自设假设，答题时要写明）。

    **考场标准答法（English）**：Allocate B bytes as a buffer for the incoming batch and divide the remaining M − B bytes into 4 equal parts, one Space-Saving summary per recent batch. When a batch is complete, discard the oldest summary and summarize the new batch. For each item, estimate its frequency as $\sum(f+\Delta)$ over the 4 summaries (using X.p when the item is absent) and output it if the estimate ≥ sN with N = 4B. Each summary stores $[\frac{M-B}{4}-1]/m$ entries, so the greatest error in fraction is $\frac{4m}{M-B-4}$. For (b), B₁'s contribution is capped at 0.5B and the incomplete batch is counted exactly, which gives $\frac{3m}{M-B-4}+\frac18$.

!!! warning "易错点"
    - 问的是 **in fraction**：误差个数最后要除以窗口长度 4B。
    - (b) 别忘了**部分过期的 $B_1$** 带来的 0.5B 误差（比例 1/8）。
    - 字节数假设不同，公式会不同，答题先写清假设（Final 2019 Q10：X.p 4 bytes，条目 12 bytes）。

## 本章知识点速查 { #summary }

**1. 基本量与 ε-deficient synopsis**

| 符号 | 含义 |
|---|---|
| $N$ | 当前流长度（已读数据个数 = 项的总出现次数） |
| $s$ | 支持度阈值（分数），频繁 ⇔ 真实频率 $\ge sN$ |
| $\varepsilon$ | 误差参数，允许误差 $\le\varepsilon N$ |
| $\delta$ | 置信参数（仅 Sticky Sampling），成功概率 $\ge 1-\delta$ |
| $M$ | 最多存储的条目数（仅 Space-Saving） |

三个条件：(1) 无漏报；(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$；(3) $f_0<(s-\varepsilon)N$ 的项判为不频繁。灰色地带 $[(s-\varepsilon)N,sN)$ 允许误报。

**2. 公式表**

| 算法 | 关键公式 |
|---|---|
| Sticky Sampling | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$；编号 $1\sim 2t$ 时 $r=1$，$2t+1\sim 4t$ 时 $r=2$，$4t+1\sim 8t$ 时 $r=4$，… |
| Sticky Sampling | 输出 $f+\varepsilon N\ge sN$；内存平均 $\le\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（与 $N$ 无关） |
| Lossy Counting | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$；新条目 $(e,1,b_{\text{current}}-1)$ |
| Lossy Counting | 边界 $N\equiv 0\bmod w$ 时删 $f+\Delta\le b_{\text{current}}$；输出 $f+\varepsilon N\ge sN$；内存 $\le\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（log 为 ln） |
| Space-Saving | D 满时 $p_e\leftarrow\min\{f+\Delta\}$，删所有 $f+\Delta\le p_e$；加 $(e,1,p_e)$ |
| Space-Saving | 输出 $f+\Delta\ge sN$；$E\le\frac{1}{M}$；$E\le\varepsilon$ 时 ε-deficient |
| 按批滑动窗口 | $g(e)=\sum_{i=1}^{4}h(e,X_i)\ge sN$，$N=4B$；Space-Saving 摘要下误差仍 $\le\frac{1}{M}$ |

**3. 课件数值（$s=0.02,\ \varepsilon=0.01,\ \delta=0.1$）**

- $t=\lceil 100\ln 500\rceil=\lceil 621.46\rceil=622$；采样率分段 1~1244、1245~2488、2489~4976。
- Sticky 内存 $\lceil 200\ln 500\rceil=1243$（任何 $N$）。
- Lossy 内存：$N=10^3$ 时 231，$N=10^6$ 时 922，$N=10^9$ 时 1612。
- 另一组参数 $s=0.5,\ \varepsilon=0.35,\ \delta=0.5$：$t=\lceil 1.3863/0.35\rceil=4$；分段 1~8、9~16、17~32。

**4. 三算法对比**

| | Sticky Sampling | Lossy Counting | Space-Saving |
|---|---|---|---|
| 输入 | $s,\varepsilon,\delta$ | $s,\varepsilon$ | $s,M$ |
| 类型 | 随机 (probabilistic) | 确定 (deterministic) | 确定 (deterministic) |
| 条目 | $(e,f)$ | $(e,f,\Delta)$ | $(e,f,\Delta)$ |
| 估计值 | $f$（下界） | $f$（下界），$f+\Delta$ 为上界 | $f+\Delta$（上界） |
| 输出规则 | $f+\varepsilon N\ge sN$ | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
| ε-deficient | 概率 $\ge 1-\delta$ | 100% | 100%（当 $E\le\varepsilon$） |
| 内存 | 平均 $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，与 $N$ 无关 | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$，随 $N$ 增长 | 固定 $M$ |
| 误差 | $\le\varepsilon N$（以 $1-\delta$ 概率） | $\le\varepsilon N$ | $\le N/M$ |

**5. 算法步骤清单**

```text
Sticky Sampling(s, ε, δ):
  t = ceil((1/ε) ln(1/(sδ)));  r = 1 for data 1..2t, 2 for 2t+1..4t, 4 for 4t+1..8t, ...
  S = empty
  for each arriving e:
      if e in S: f(e) += 1
      else: add (e, 1) with probability 1/r
      if r has just changed:
          for each (e, f) in S:
              toss coin with P(head) = 1/r until head; each tail: f -= 1; if f == 0: delete, stop
  output e with f + εN >= sN

Lossy Counting(s, ε):
  w = ceil(1/ε);  D = empty
  for each arriving e (N = number read so far, b = ceil(N/w)):
      if e in D: f(e) += 1
      else: add (e, 1, b - 1)
      if N mod w == 0: delete every (e, f, Δ) with f + Δ <= b
  output e with f + εN >= sN

Space-Saving(s, M):
  D = empty;  p = 0
  for each arriving e:
      if e in D: f(e) += 1
      else:
          if |D| == M:
              p = min over D of (f + Δ)
              delete every entry with f + Δ <= p
          add (e, 1, p)
  output e with f + Δ >= sN
```

**6. 关键英文定义（考场直接用）**

- *False positive: an item which is classified as a frequent item by the algorithm, but in fact it is infrequent.*
- *False negative: an item which is classified as an infrequent item by the algorithm, but in fact it is frequent.*
- *ε-deficient synopsis: (1) there is no false negative; (2) the difference between the estimated frequency and the true frequency is at most εN; (3) all items whose true frequencies are less than (s−ε)N are classified as infrequent items.*
- *Sticky Sampling computes an ε-deficient synopsis with probability at least 1−δ and occupies at most ⌈(2/ε) ln(s⁻¹δ⁻¹)⌉ entries on average.*
- *Lossy Counting computes an ε-deficient synopsis (100% confidence) and occupies at most ⌈(1/ε) log(εN)⌉ entries.*
- *Space-Saving: the greatest error E ≤ 1/M; it computes an ε-deficient synopsis if E ≤ ε.*

**7. 常见陷阱**

1. 对数一律用**自然对数**；$t$、$w$、内存公式都要**算完再上取整**。
2. Sticky Sampling：已在 S 中的项**每次都计数**；$f$ 减到 0 立即删除并停止抛；硬币结果按顺序连续使用；被删的项再来要重新尝试插入。
3. Lossy Counting：新条目 $\Delta=b_{\text{current}}-1$（按包含新数据的 $N$ 计算）；被删过的项再出现按新项处理；删除只在桶边界做，条件 "$\le$" 含等号。
4. Space-Saving：一次删**所有** $f+\Delta\le p_e$ 的条目；新条目 $\Delta=p_e$（当前值）；输出用 $f+\Delta$，不是 $f+\varepsilon N$。
5. 输出时的 $N$ 是**到目前为止读到的个数**，不是题目列出的数据总数。
6. ε-deficient 允许误报（灰色地带），不允许漏报。条件 3 是严格的 "<"。
7. Sticky Sampling 的内存"与 $N$ 无关"，不是"与 ε 无关"。
8. 按批滑动窗口用 Space-Saving：分数误差仍是 $1/M$；字节换算时先扣除 $p$ 占的空间；不在摘要中的项取该摘要的 $p_e$。
