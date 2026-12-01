# L12 · 数据流 (Data Stream)

!!! abstract "历年 Final 考到本章"
    [2019 Q10](../papers/final-2019.md#q10)

## 从静态数据到数据流 { #sec-1-static-to-stream }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s3 }

![L12 Slide 3](../assets/slides/L12/s003.jpg){ .slide loading=lazy }

### 数据流的图示 (Data Streams) { #s4 }

![L12 Slide 4](../assets/slides/L12/s004.jpg){ .slide loading=lazy }

### 传统数据挖掘 vs 数据流挖掘 { #s5 }

![L12 Slide 5](../assets/slides/L12/s005.jpg){ .slide loading=lazy }

### 整个数据流 (Entire Data Streams) { #s6 }

![L12 Slide 6](../assets/slides/L12/s006.jpg){ .slide loading=lazy }

### 滑动窗口 (Sliding Window) { #s7 }

![L12 Slide 7](../assets/slides/L12/s007.jpg){ .slide loading=lazy }

## 数据流上的频繁项问题 { #sec-1-frequent-item-problem }

### 问题定义：数据流上的频繁项 (Frequent Item over Data Streams) { #s10 }

![L12 Slide 10](../assets/slides/L12/s010.jpg){ .slide loading=lazy }

### 精确输出 vs 数据流算法的输出 { #s12 }

![L12 Slide 12](../assets/slides/L12/s012.jpg){ .slide loading=lazy }

## 误报、漏报与 ε-deficient synopsis { #sec-1-epsilon-deficient }

### 误报 (False Positive) { #s13 }

![L12 Slide 13](../assets/slides/L12/s013.jpg){ .slide loading=lazy }

### 漏报 (False Negative) { #s14 }

![L12 Slide 14](../assets/slides/L12/s014.jpg){ .slide loading=lazy }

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
    **最终答案（老师 2026 年 4 Nov 课上的答案，“/” 表示没有）**

    | | false +ve | false −ve |
    |---|---|---|
    | Alg. 1 | / | I2 |
    | Alg. 2 | I3 | / |
    | Alg. 3 | I3 | I2 |

### 引入误差参数 ε { #s15 }

![L12 Slide 15](../assets/slides/L12/s015.jpg){ .slide loading=lazy }

### 估计频率与误差上界 εN { #s16 }
<span id="s17"></span>

![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L12 Slide 16](../assets/slides/L12/s016.jpg){ .slide loading=lazy }
    ![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

### ε-deficient synopsis（ε-亏损摘要）的三个条件 { #s18 }

![L12 Slide 18](../assets/slides/L12/s018.jpg){ .slide loading=lazy }

灰色地带 $[(s-\varepsilon)N,\ sN)$ 的误报**允许**（条件 3 是**严格小于**）。

!!! tip "考点"
    判定题：先算 $\varepsilon N$ 与 $(s-\varepsilon)N$，逐条检查，不满足时指出**违反哪一条、哪个项**。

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
    **最终答案（老师 2026 年课上的答案）**

    $\varepsilon N=2$，$(s-\varepsilon)N=2$。

    - **Alg. 1** does NOT have an ε-deficient synopsis.（红字：Cond. 2 is violated）The difference between the estimated frequency and the true frequency of $I_1$ = 7 − 4 = 3, which is greater than εN.
    - **Alg. 2** has an ε-deficient synopsis.
        - （Cond. 1）no false negative;
        - （Cond. 2）the difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 2, 1, 1, 0, respectively);
        - （Cond. 3）all items whose true frequencies are less than $(s-\varepsilon)N$ (i.e., $I_4$) are classified as infrequent items in the algorithm output.
    - **Alg. 3** does NOT have an ε-deficient synopsis.（红字：Cond. 3 is violated）The item whose true frequency is less than $(s-\varepsilon)N$ (i.e., $I_4$) is NOT classified as an infrequent item in the algorithm output.

!!! warning "易错点"
    "does NOT have" 指出**一个**被违反的条件即可，"has" 要逐一写出三个条件。

### ✍️ 练习 · 历年作业 HW3 Q1(a) · 另一组数据的 ε-deficient synopsis 判断 { #PHW3-Q1 }

<span class="src src-hwpast">历年作业 HW3 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[误报 (False Positive)](#s13)、[漏报 (False Negative)](#s14)、[ε-deficient synopsis（ε-亏损摘要）的三个条件](#s18)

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
    定义**只看输出和误差**，不管输出是否按 "$f+\varepsilon N\ge sN$" 规则得到。

## Sticky Sampling 算法 { #sec-1-sticky-sampling }

### Sticky Sampling 的输入与输出 { #s20 }

![L12 Slide 20](../assets/slides/L12/s020.jpg){ .slide loading=lazy }

### 采样率 r 的翻倍规律与参数 t { #s21 }

![L12 Slide 21](../assets/slides/L12/s021.jpg){ .slide loading=lazy }

### 例子：s = 0.02，ε = 0.01，δ = 0.1，得 t = 622 { #s22 }

![L12 Slide 22](../assets/slides/L12/s022.jpg){ .slide loading=lazy }

### 例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4 { #s23 }

![L12 Slide 23](../assets/slides/L12/s023.jpg){ .slide loading=lazy }

!!! tip "考点"
    采样率在读完 $x=2t$ 个数据后 $1\to2$，读完 $y=4t$ 个后 $2\to4$。**先算完再上取整**，用 $\ln$，不是 $\log_{10}$。

### Sticky Sampling 算法步骤 { #s24 }

![L12 Slide 24](../assets/slides/L12/s024.jpg){ .slide loading=lazy }

!!! tip "考点"
    抛硬币更新：$P(\text{head})=1/r$ 用改变后的新 $r$，条目按题目顺序处理，硬币结果**连续取用**，$f$ 减到 0 立即删除，下一个结果给下一个条目。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q3 · Sticky Sampling 手算全过程 { #EX26-4Nov-4 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q3（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[采样率 r 的翻倍规律与参数 t](#s21)、[例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4](#s23)、[Sticky Sampling 算法步骤](#s24)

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
    t=\left\lceil \frac{1}{0.35}\ln\big(0.5^{-1}\times0.5^{-1}\big)\right\rceil=\left\lceil \frac{\ln 4}{0.35}\right\rceil=\lceil 3.9608\rceil = 4
    $$

    官方答案：**t = 4**。

    **(b)(i)** x = 2t = **8**。

    **(b)(ii)** 官方答案：**(I1, 3), (I2, 2), (I3, 1), (I4, 2)**。

    **(b)(iii)(1)** **r1 = 2**。

    **(b)(iii)(2)**

    $$
    \begin{aligned}
    &(I_1,3)\xrightarrow{T}(I_1,2)\xrightarrow{H}(I_1,2)\\
    &(I_2,2)\xrightarrow{H}(I_2,2)\\
    &(I_3,1)\xrightarrow{T}(I_3,0)\ \leftarrow\ \text{delete entry}\\
    &(I_4,2)\xrightarrow{T}(I_4,1)\xrightarrow{T}(I_4,0)\ \leftarrow\ \text{delete entry}
    \end{aligned}
    $$

    官方答案：**S = {(I1, 2), (I2, 2)}**。

    **(b)(iv)** #9 I1 → (I1, 3)，#10 I4 插入**失败**，#11 I5 插入**成功** → (I5, 1)。

    官方答案：**(I1, 3), (I2, 2), (I5, 1)**。

    **(c)(i)(ii)** y = 4t = **16**，**r2 = 4**。

    **(c)(iii) 输出**（N = 16）

    $$
    \varepsilon N=0.35\times16=5.6,\qquad sN=0.5\times16=8
    $$

    | | f | f + εN | f + εN ≥ sN ? |
    |---|---|---|---|
    | I1 | 5 | 10.6 | Yes |
    | I2 | 4 | 9.6 | Yes |
    | I3 | 2 | 7.6 | No |

    官方答案：**output = {I1, I2}**。

!!! warning "易错点"
    - 刚被删除的 I4 再来时是"新 item"，要重新做插入尝试。
    - 输出用的 N 是当前已读长度（16），不是题目列出的 14。

### 分析：正确性与内存 { #s25 }

![L12 Slide 25](../assets/slides/L12/s025.jpg){ .slide loading=lazy }

内存按公式直接上取整（如 1243，不是 $2t=1244$）。

## Lossy Counting 算法 { #sec-1-lossy-counting }

### Lossy Counting 的输入与输出 { #s27 }

![L12 Slide 27](../assets/slides/L12/s027.jpg){ .slide loading=lazy }

### 把数据流切成桶 (Bucket) { #s28 }

![L12 Slide 28](../assets/slides/L12/s028.jpg){ .slide loading=lazy }

### Lossy Counting 算法步骤 { #s29 }

![L12 Slide 29](../assets/slides/L12/s029.jpg){ .slide loading=lazy }

!!! warning "易错点"
    1. 新条目 $\Delta=b_{\text{current}}-1$，$b_{\text{current}}$ 按**包含新数据**的 $N$ 计算（$w=4$ 时第 5 个数据 $\Delta=1$）。被删过的项再出现按**新项**处理。
    2. 删除只在**桶边界**、边界数据计入之后做，条件 "$\le$"，等号也删。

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
    **(a)** $w=\lceil 1/0.25\rceil=4$。

    **(b) 第 1 个桶（数据 1–4，$b_{current}=1$，新条目 Δ = 0）**

    (i) 清理前：(I4, 1, 0), (I1, 1, 0), (I3, 1, 0), (I2, 1, 0)，f + Δ 均为 1。

    (ii) f + Δ = 1 ≤ 1，**全部删除**，D = ∅。

    **(c) 第 2 个桶（数据 5–8，$b_{current}=2$，新条目 Δ = 1）**

    (i) 清理前：(I2, 1, 1), (I1, 2, 1), (I4, 1, 1)，f + Δ = 2, 3, 2。

    (ii) 删除 f + Δ = 2 ≤ 2 的 I2、I4，D = {(I1, 2, 1)}。

    **(d) 第 3 个桶（数据 9–12，$b_{current}=3$，新条目 Δ = 2）**

    (i) 清理前：(I1, 3, 1), (I4, 1, 2), (I5, 1, 2), (I7, 1, 2)，f + Δ = 4, 3, 3, 3。

    (ii) 删除 f + Δ ≤ 3 的 I4、I5、I7，D = {(I1, 3, 1)}。

    **(e) 输出**（此时 N = 12）

    $$
    \varepsilon N=0.25\times12=3,\qquad sN=0.5\times12=6
    $$

    Consider (I1, 3, 1)：since $f+\varepsilon N\ge sN$（即 3 + 3 ≥ 6），**$I_1$ is the output of the algorithm**。

!!! warning "易错点"
    - I1 在第 3 个桶继续累加时 Δ 保持插入时的 1。
    - 输出用 **f + εN ≥ sN**（I1 正好 6 ≥ 6），不是 f + Δ。N 用已读的 12，不是 14。

### 分析：正确性与内存 { #s30 }

![L12 Slide 30](../assets/slides/L12/s030.jpg){ .slide loading=lazy }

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
    **(a)(i)** $w=\lceil 1/\varepsilon\rceil=\lceil 1/0.2\rceil=5$。

    | 桶 | 数据编号 | 内容 | $b_{current}$ | 新条目的 Δ |
    |---|---|---|---|---|
    | 1 | 1–5 | I3, I2, I4, I3, I5 | 1 | 0 |
    | 2 | 6–10 | I4, I2, I4, I2, I4 | 2 | 1 |
    | 3 | 11–15 | I1, I6, I2, I7, I1 | 3 | 2 |

    **(a)(ii) 第 1 个桶**

    (1) 清理前（官方）：(I2, 1, 0)、(I3, 2, 0)、(I4, 1, 0)、(I5, 1, 0)

    (2) 清理后（官方）：(I3, 2, 0)（Remove I2, I4, I5 since f + Δ ≤ 1）

    **(a)(iii) 第 2 个桶**

    (1) 清理前（官方）：(I2, 2, 1)、(I3, 2, 0)、(I4, 3, 1)

    (2) 清理后（官方）：(I2, 2, 1)、(I4, 3, 1)（Remove I3 since f + Δ ≤ 2）

    **(a)(iv) 第 3 个桶**

    (1) 清理前（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)、(I6, 1, 2)、(I7, 1, 2)

    (2) 清理后（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)（Remove I6, I7 since f + Δ ≤ 3）

    **(a)(v) 输出（官方）**

    $$
    \varepsilon N=0.2\times15=3,\qquad sN=0.4\times15=6
    $$

    - Consider (I4, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I4 is the output of the algorithm.
    - Consider (I2, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I2 is the output of the algorithm.
    - Consider (I1, 2, 2)：∵ $f+\varepsilon N\lt sN$（i.e. 2 + 3 < 6）∴ I1 is not the output of the algorithm.

    **Output: {I2, I4}**

    **(b)**

    官方给了两种理解，都接受：

    *Optional solution 1（挖频繁 **itemset**）*

    (i)

    $$
    \text{memory}=\sum_{i=1}^{m}\binom{m}{i}\,\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    （OR $(2^M-1)\frac{1}{\varepsilon}(\log\varepsilon N)$，where M is the total number of items.）

    (ii) It is not nicely bounded because the memory consumption contains an exponential factor on m or M.

    *Optional solution 2（只挖频繁 **item**）*

    (i)

    $$
    \text{memory}=m\cdot\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    (ii) It is nicely bounded.

!!! warning "易错点"
    (v) 中的 N 是 **15**（读完 3 个完整桶），不是 16。

## Sticky Sampling 与 Lossy Counting 的比较 { #sec-1-sticky-vs-lossy }

### 内存比较：N = 10³、10⁶、10⁹ { #s31 }
<span id="s32"></span><span id="s33"></span>

![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 31–33 页原图（逐步展示）"
    ![L12 Slide 31](../assets/slides/L12/s031.jpg){ .slide loading=lazy }
    ![L12 Slide 32](../assets/slides/L12/s032.jpg){ .slide loading=lazy }
    ![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

$\log$ 为**自然对数**（$N=10^3$ 时误用 $\log_{10}$ 得 100）。

!!! tip "考点"
    "What are the differences between Sticky Sampling and Lossy Counting?"（历年作业 HW3 Q1(c)）：*Sticky Sampling is probabilistic and its memory is independent of N. Lossy Counting is deterministic and its memory grows with N.*
    （历年官方答案写 Sticky 的存储 "independent of ε"，按公式应为 **independent of N**，答题写后者。）

## Space-Saving 算法 { #sec-1-space-saving }

### Space-Saving 的输入：s 与 M { #s37 }

![L12 Slide 37](../assets/slides/L12/s037.jpg){ .slide loading=lazy }

### M 的含义 { #s38 }

![L12 Slide 38](../assets/slides/L12/s038.jpg){ .slide loading=lazy }

### Space-Saving 算法步骤 { #s39 }

![L12 Slide 39](../assets/slides/L12/s039.jpg){ .slide loading=lazy }

$p_e$：不在 D 中的项真实频率的上界，Final 2019 Q10 称之为 "the greatest possible frequency error"。

!!! warning "易错点"
    1. **一次删除所有** $f+\Delta\le p_e$ 的条目。删完 D 不满，之后新项直接加入，不重新算 $p_e$。
    2. 输出规则 $f+\Delta\ge sN$，与前两个算法的 $f+\varepsilon N\ge sN$ **不同**。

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
    **(a)** 官方答案（$p_e=0$）：(I4, 3, 0), (I1, 4, 0), (I3, 1, 0), (I2, 2, 0)，f + Δ = 3, 4, 1, 2。

    **(b)** $p_e\leftarrow\min_{e\in D}(f+\Delta)=\min\{3,4,1,2\}=1$，删除 (I3, 1, 0)，加入 (I5, 1, 1)。

    官方答案（$p_e=1$）：(I4, 3, 0), (I1, 4, 0), (I5, 1, 1), (I2, 2, 0)，f + Δ = 3, 4, 2, 2。

    **(c)** $p_e\leftarrow\min\{3,4,2,2\}=2$，删除 (I5, 1, 1) **和** (I2, 2, 0)，加入 (I7, 1, 2)。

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

### 最大误差 E ≤ 1/M { #s40 }

![L12 Slide 40](../assets/slides/L12/s040.jpg){ .slide loading=lazy }

!!! tip "考点"
    - 内存给字节时：$M$ = 可用字节 ÷ 每条目字节数，再求 $1/M$（Final 2019 Q10）。
    - $1/M$ 是对**任何**数据流成立的通用上界，具体数据流误差可能更小（HW3 Q4）。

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

    **(a)** n ≤ 1000 时 D 永不满，$p_e=0$，误差为 0。n = 1001 时 D 必然已满，$p_e\ge1$。

    **(b)(i)** D 满时 $\sum_D(f+\Delta)$ = 已读数据个数，第 100,000 个数据触发更新时 $p_e\le\lfloor 99{,}999/1000\rfloor=99$。取到：999 个 item 各出现 100 次、1 个出现 99 次，第 100,000 个是第 1001 个不同 item。

    **(b)(ii)** 至少一次更新且 $f\ge1$，故 $p_e\ge1$。某 item 只出现 1 次时取到。

    **(c)(i)** (b)(i) 的上界与 n 无关，同样可构造 Δ = 99。

    **(c)(ii)** 每次更新 $p_e$ 至少加 1，最多放进 1000 个新 item。剩下 9000 个至少 9 次更新，Δ ≥ 9。每 1000 个不同 item 各出现 1 次为一轮可取到。

!!! warning "易错点"
    - 区分 "on **any** instances"（(a)）和 "on a **single** instance"（(b)(c)）。
    - 误差 = Δ/N，分母是 N = 100,000，不是 M。

### 三个算法总比较 { #s41 }

![L12 Slide 41](../assets/slides/L12/s041.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What are the differences between Lossy Counting and Space-Saving?"（历年作业 HW3 Q1(d)）：*Lossy Counting requires ε and deduces the memory. Space-Saving requires M and deduces the error ($E\le 1/M$). Given the same memory, Space-Saving has a smaller error.*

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

    **符号**：$f_0$ 真实频率，$\tilde f$ 存储的频率，r 当前采样率，$t=\lceil\frac1\varepsilon\ln(s^{-1}\delta^{-1})\rceil$。

    **准备 1：$\frac1r\ge\frac tN$**

    官方：The first 2t elements find their way into S. When the sampling rate is r ≥ 2, we have N = rt + Δ, where Δ ∈ [1, rt).

    $$
    N=rt+\Delta\quad\Rightarrow\quad\frac1r=\frac{t+\frac{\Delta}{r}}{N}\quad\Rightarrow\quad\frac1r\ge\frac tN
    $$

    **准备 2：$\tilde f\le f_0$，误差从哪里来**

    官方：Consider an element e in S. The stored frequency $\tilde f$ of e is at most the true frequency $f_0$ of e. Why is the value of $\tilde f$ different from $f_0$? This is because the stored frequency $\tilde f$ is deducted by tossing a coin repeatedly. If the outcome is "tail", the stored frequency will be decremented. The reason why e still remains in S is that the outcome of the last toss is "head". Note that

    $$
    P(\text{Head})=\frac1r\qquad\text{and}\qquad P(\text{Tail})=1-\frac1r
    $$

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

    > **Lemma 2** $\text{Prob}(f_0-\tilde f\ge\varepsilon N)\le e^{-\varepsilon t}$

    官方推导：

    $$
    \begin{aligned}
    &\text{Prob}(f_0-\tilde f\ge\varepsilon N)\\
    &=\text{Prob}(f_0-\tilde f=\varepsilon N)+\text{Prob}(f_0-\tilde f=\varepsilon N+1)+\text{Prob}(f_0-\tilde f=\varepsilon N+2)+\cdots\\
    &\le\frac1r\Big(1-\frac1r\Big)^{\varepsilon N}+\frac1r\Big(1-\frac1r\Big)^{\varepsilon N+1}+\frac1r\Big(1-\frac1r\Big)^{\varepsilon N+2}+\cdots\\
    &=\frac1r\times\frac{\left(1-\frac1r\right)^{\varepsilon N}}{1-\left(1-\frac1r\right)}\\
    &=\Big(1-\frac1r\Big)^{\varepsilon N}\\
    &\le\Big(1-\frac tN\Big)^{\varepsilon N}\qquad\Big(\text{because }\frac1r\ge\frac tN\Big)\\
    &\le e^{-\varepsilon t}\qquad\Big(\text{because }\lim_{N\to\infty}\Big(1+\frac{-t}{N}\Big)^N=e^{-t}\Big)
    \end{aligned}
    $$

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

    > **Lemma 4** With confidence at least 1 − δ, $f_0-\tilde f\le\varepsilon N$ ……(1)

    官方证明：The probability that each frequent element has $f_0-\tilde f\le\varepsilon N$ = 1 − (probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$) ≥ 1 − δ.（the boundary case, i.e., when $f_0-\tilde f=\varepsilon N$, is not handled here for the sake of simplicity）In other words, $\text{Prob}(f_0-\tilde f\le\varepsilon N)\ge1-\delta$. Lemma 4 is the result for Part A.

    **Part B：检查 ε-deficient synopsis 的三个条件**

    - **Condition 2**（估计频率与真实频率之差 ≤ εN）：就是 (1)，以至少 1 − δ 的置信度成立。
    - **Condition 1**（无 false negative）：Consider an item with true frequency $f_0\ge sN$. From (1),

    $$
    \tilde f+\varepsilon N\ge f_0\ \Rightarrow\ \tilde f+\varepsilon N\ge sN
    $$

    That is, an item with true frequency $f_0\ge sN$ has $\tilde f+\varepsilon N\ge sN$ during the execution of the algorithm, so this item is in the algorithm output. Thus, the first condition is satisfied.

    - **Condition 3**（真实频率小于 $(s-\varepsilon)N$ 的 item 报成 infrequent）：Consider an item with true frequency $f_0\le(s-\varepsilon)N$. Thus,

    $$
    f_0\le sN-\varepsilon N\ \Rightarrow\ f_0+\varepsilon N\le sN\ \Rightarrow\ \tilde f+\varepsilon N\le sN\quad(\text{since }\tilde f\le f_0)
    $$

    We conclude that this item is NOT in the algorithm output (i.e., it is classified as an infrequent item). Thus, the third condition is satisfied.

    **结论**：三个条件同时以至少 1 − δ 的概率成立。∎

    ---

    **(b) Sticky Sampling vs Lossy Counting**

    官方答案：

    1. Sticky Sampling Algorithm is a probabilistic algorithm. Lossy Counting Algorithm is a deterministic algorithm.
    2. Storage of Sticky Sampling Algorithm is independent of ε. Storage of Lossy Counting Algorithm is dependent on ε.

    **(c) Lossy Counting vs Space-Saving**

    官方答案：

    1. Lossy Counting Algorithm requires an error parameter ε which we can deduce the memory storage. Space-Saving Algorithm requires the memory parameter M which we can deduce the error.
    2. Given the same memory (i.e., the max. memory that we can use), Space-Saving Algorithm has smaller error than Lossy Counting Algorithm.

!!! warning "易错点"
    - union bound 只对**频繁元素**（至多 1/s 个）用，不是对所有元素。

## 滑动窗口上的数据流挖掘 { #sec-1-sliding-window }

### 滑动窗口中的频繁项集挖掘 { #s44 }

![L12 Slide 44](../assets/slides/L12/s044.jpg){ .slide loading=lazy }

### 按批 (batch) 维护滑动窗口 { #s45 }
<span id="s46"></span>

![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图（逐步展示）"
    ![L12 Slide 45](../assets/slides/L12/s045.jpg){ .slide loading=lazy }
    ![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

用 Space-Saving 做每批摘要（Final 2019 Q10、HW3 Q3）：$h(e,X_i)$ 有条目则取 $f+\Delta$，否则取 $X_i.p$（该摘要的 $p_e$）。

$$
g(e)=\sum_{i=1}^{4}h(e,X_i),\qquad \text{output } e \text{ if } g(e)\ge sN,\ N=4B
$$

!!! warning "易错点"
    1. **先扣除 $p$ 占的空间**再除以条目字节数（Final 2019 Q10）。
    2. 当前批没读完时需另外的内存暂存原始数据（Final 2019 Q10 的 $M_1$）。查询时刻不在批边界上（HW3 Q3(b)）会额外引入误差。

!!! tip "考点"
    *Divide the stream into batches of size B and keep a separate Space-Saving summary for each of the last 4 batches. Output an item if the sum of its estimated frequencies in the 4 summaries ≥ sN where N = 4B. The greatest error (in fraction) is still 1/M.*

### ✍️ 练习 · 2026 HW3 Q3 · 用 Space-Saving 做批量滑动窗口频繁项 { #HW26-3-Q3 }

<span class="src src-hw26">2026 HW3 Q3（20 Marks）</span> <span class="ans ans-official">有官方解答（历年同题）</span> 知识点：[Space-Saving 算法步骤](#s39)、[最大误差 E ≤ 1/M](#s40)、[按批 (batch) 维护滑动窗口](#s45)、[按批 (batch) 维护滑动窗口](#s46)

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

    - 窗口滑动：discard X1，X1 ← X2，X2 ← X3，X3 ← X4，X4 ← SpaceSaving(B_i)。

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

    **(b)(i) 窗口不对齐时的算法设计（官方解答）**

    官方：The answer of (b)(i) is the same as the answer of (a)(i), but we need to update the output part. Note that the incomplete batch contains all items over data streams instead of the summary.

    - $f(e,B_i)$、$\Delta(e,B_i)$ 定义同 (a)(i)。
    - Let I be the incomplete batch. Let $f(e,I)$ be the exact count of element e in the incomplete batch I.
    - Consider batch $B_1$. For each item e, calculate $Y_e=\min\{f(e,B_1)+\Delta(e,B_1),\ 0.5B\}$.
    - Consider batches $B_2,B_3,B_4,I$. For each item e, calculate

    $$
    f_e=\sum_{i=2}^{4}f(e,B_i)+f(e,I)\qquad\text{and}\qquad\Delta_e=\sum_{i=2}^{4}\Delta(e,B_i)+0
    $$

    - Get a list of items where $f_e+\Delta_e+Y_e\ge sN$, where N = 4B.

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

## 本章知识点速查 { #summary }

**ε-deficient synopsis**（$N$ = 已读数据个数）：(1) 无漏报，(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$，(3) $f_0<(s-\varepsilon)N$ 的项判为不频繁。

| | Sticky Sampling | Lossy Counting | Space-Saving |
|---|---|---|---|
| 输入 | $s,\varepsilon,\delta$ | $s,\varepsilon$ | $s,M$ |
| 参数 | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，编号 $1\sim 2t$ 时 $r=1$，$2t+1\sim 4t$ 时 $r=2$，$4t+1\sim 8t$ 时 $r=4$，… | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$ | $E\le\frac{1}{M}$，$E\le\varepsilon$ 时 ε-deficient |
| 条目 | $(e,f)$ | $(e,f,\Delta)$ | $(e,f,\Delta)$ |
| 输出规则 | $f+\varepsilon N\ge sN$ | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
| ε-deficient | 概率 $\ge 1-\delta$ (probabilistic) | 100% (deterministic) | 100% (deterministic) |
| 内存 | 平均 $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，与 $N$ 无关 | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（ln），随 $N$ 增长 | 固定 $M$ |

- **Sticky**：已在 S 则 $f$+1，否则以概率 $1/r$ 加入 $(e,1)$。$r$ 改变后对每个条目抛 $P(\text{head})=1/r$ 的硬币直到正面，每个反面 $f$−1，减到 0 删除。
- **Lossy**：已在 D 则 $f$+1，否则加入 $(e,1,b_{\text{current}}-1)$。每个桶边界删除 $f+\Delta\le b_{\text{current}}$ 的条目。
- **Space-Saving**：$p_e=0$。新项到来且 D 满时 $p_e\leftarrow\min_D(f+\Delta)$，删除所有 $f+\Delta\le p_e$ 的条目，再加入 $(e,1,p_e)$。
