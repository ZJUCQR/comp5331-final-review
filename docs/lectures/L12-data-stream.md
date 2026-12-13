# L12 · 数据流 (Data Stream)

!!! abstract "历年 Final 考到本章"
    [2019 Q10](../papers/final-2019.md#q10) · [2025 Q5](../papers/final-2025.md#q5) · [2026 Q6](../papers/final-2026.md#q6)

## 从静态数据到数据流 { #sec-1-static-to-stream }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s3 }

![L12 Slide 3](../assets/slides/L12/s003.jpg){ .slide loading=lazy }

数据流上同样做三类挖掘任务：**Association**、**Clustering**、**Classification**。区别在输入：数据是 **Unbounded Data**（源源不断，没有尽头），计算机必须 **Real-time Processing**，边读边处理并给出 **Output (Data Mining Results)**。因此不能把数据全部存下再反复扫描，算法通常对每个数据只看一遍 (one pass)，内存中只保留一个小的摘要 (synopsis)。

### 数据流的图示 (Data Streams) { #s4 }

![L12 Slide 4](../assets/slides/L12/s004.jpg){ .slide loading=lazy }

图中每个圆点是一个数据点 (**Each point: a transaction**)，按到达顺序编号 1, 2, …。左边是较早到达的数据 (**Less recent**)，右边是最新的数据 (**More recent**)。频繁项部分的题目通常把每个数据点简化为一个项（如 “I4, I1, I3, I2, …”），此时 $N$ 就是项的总出现次数。

### 传统数据挖掘 vs 数据流挖掘 { #s5 }

![L12 Slide 5](../assets/slides/L12/s005.jpg){ .slide loading=lazy }

| | 传统数据挖掘 (Traditional Data Mining) | 数据流挖掘 (Data Stream Mining) |
|---|---|---|
| **Data Type** | 静态数据，大小有限 (Static Data of Limited Size) | 动态数据，大小**无限**且**高速**到达 (Dynamic Data of Unlimited Size, which arrives at high speed) |
| **Memory** | 有限 (Limited) | 有限而且更有挑战 (Limited → More challenging)：数据无限，内存有限 |
| **Efficiency** | 可以很耗时 (Time-Consuming) | 必须高效 (Efficient)，跟上数据到达的速度 |
| **Output** | 精确答案 (Exact Answer) | 近似（或精确）答案 (Approximate (or Exact) Answer) |

### 整个数据流 (Entire Data Streams) { #s6 }

![L12 Slide 6](../assets/slides/L12/s006.jpg){ .slide loading=lazy }

**Entire Data Streams**：挖掘结果基于从流开始到现在读到的**全部**数据点 (**Obtain the data mining results from all data points read so far**)，$N$ 随时间不断增大。

### 滑动窗口 (Sliding Window) { #s7 }

![L12 Slide 7](../assets/slides/L12/s007.jpg){ .slide loading=lazy }

**Sliding Window**：只用最近的一段数据（窗口）计算挖掘结果 (**Obtain the data mining results over a sliding window**)。新数据进入窗口，最老的数据滑出窗口，不再参与计算。

## 数据流上的频繁项问题 { #sec-1-frequent-item-problem }

### 问题定义：数据流上的频繁项 (Frequent Item over Data Streams) { #s10 }

![L12 Slide 10](../assets/slides/L12/s010.jpg){ .slide loading=lazy }

- $N$：数据流的长度（当前已读的数据个数）。
- $s$：**support threshold**，用分数表示（如 20%）。
- **Problem**：找出所有**频率 $\ge sN$** 的项。频率指出现次数（真实频率记为 $f_0$）。$N$ 增大时门槛 $sN$ 也随之增大。

### 精确输出 vs 数据流算法的输出 { #s12 }

![L12 Slide 12](../assets/slides/L12/s012.jpg){ .slide loading=lazy }

- 上图：在**静态数据 (Static Data)** 上可以精确计算，输出 frequent item $I_1$，infrequent item $I_2$、$I_3$，这是真实答案。
- 下图：在**无界数据流 (Unbounded Data)** 上算法只能近似，输出 frequent item $I_1$、$I_3$，infrequent item $I_2$。
- $I_3$ 实际不频繁，却被数据流算法判为频繁，这就是下一页的误报。

## 误报、漏报与 ε-deficient synopsis { #sec-1-epsilon-deficient }

### 误报 (False Positive) { #s13 }

![L12 Slide 13](../assets/slides/L12/s013.jpg){ .slide loading=lazy }

例子：**Expected Output**（真实答案）frequent $I_1$，infrequent $I_2$、$I_3$。**Algorithm Output** frequent $I_1$、$I_3$，infrequent $I_2$。

- **False Positive（误报）**：**The item is classified as frequent item. In fact, the item is infrequent.**
- 逐项对比：$I_3$ 实际不频繁却被判为频繁，是 false positive。还有别的吗？没有，所以 **No. of false positives = 1**。
- 说 “**The algorithm has no false positives**” 的意思是 **All true infrequent items are classified as infrequent items in the algorithm output**。

### 漏报 (False Negative) { #s14 }

![L12 Slide 14](../assets/slides/L12/s014.jpg){ .slide loading=lazy }

例子：**Expected Output** frequent $I_1$、$I_3$，infrequent $I_2$。**Algorithm Output** frequent $I_1$，infrequent $I_2$、$I_3$。

- **False Negative（漏报）**：**The item is classified as infrequent item. In fact, the item is frequent.**
- $I_3$ 实际频繁却被判为不频繁，是 false negative。没有别的，所以 **No. of false negatives = 1**，而 **No. of false positives = 0**。
- 说 “**The algorithm has no false negatives**” 的意思是 **All true frequent items are classified as frequent items in the algorithm output**。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q1 · 找出假阳性与假阴性 { #EX26-4Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q1（4 Nov）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：Ideal Algorithm 的输出即真实情况（I1、I2 频繁，I3、I4 不频繁）。逐个 item 对比：判 frequent 但真实 infrequent 是 FP，判 infrequent 但真实 frequent 是 FN。

    | Item | 真实 | Alg. 1 输出 | Alg. 2 输出 | Alg. 3 输出 |
    |---|---|---|---|---|
    | I1 | 频繁 | 频繁 ✓ | 频繁 ✓ | 频繁 ✓ |
    | I2 | 频繁 | 不频繁 ✗ → FN | 频繁 ✓ | 不频繁 ✗ → FN |
    | I3 | 不频繁 | 不频繁 ✓ | 频繁 ✗ → FP | 频繁 ✗ → FP |
    | I4 | 不频繁 | 不频繁 ✓ | 不频繁 ✓ | 不频繁 ✓ |

    按列汇总即得答案。

    **官方答案（4 Nov 课上，“/” 表示没有）**

    | | false +ve | false −ve |
    |---|---|---|
    | Alg. 1 | / | I2 |
    | Alg. 2 | I3 | / |
    | Alg. 3 | I3 | I2 |

### 引入误差参数 ε { #s15 }

![L12 Slide 15](../assets/slides/L12/s015.jpg){ .slide loading=lazy }

第 5 页的比较表中，数据流挖掘的输出是 **Approximate (or Exact) Answer**（黄圈）。为了控制近似的程度，**We need to introduce an input error parameter ε**。ε 由用户给定，是 0 到 1 之间的实数，它规定估计频率与真实频率最多相差 $\varepsilon N$。ε 越小越精确，所需内存通常越大。

### 估计频率与误差上界 εN { #s16 }
<span id="s17"></span>

![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L12 Slide 16](../assets/slides/L12/s016.jpg){ .slide loading=lazy }
    ![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

第 16 页与第 12 页相同。第 17 页加上了频率：

- 静态数据上的算法存下所有项的真实频率 (**Store the statistics of all items**)：$I_1$ 10，$I_2$ 8，$I_3$ 12。
- 数据流算法只能估计 (**Estimate the statistics of all items**)：$I_1$ 10，$I_2$ 4，$I_3$ 10。
- **N: total no. of occurrences of items**，这里 $N=20$，$\varepsilon=0.2$，$\varepsilon N=4$。

| Item | True Frequency | Estimated Frequency | Diff. D | $D\le\varepsilon N$ ? |
|---|---|---|---|---|
| $I_1$ | 10 | 10 | 0 | Yes |
| $I_2$ | 8 | 4 | 4 | Yes |
| $I_3$ | 12 | 10 | 2 | Yes |

D 是真实频率与估计频率之差，三个项都不超过 $\varepsilon N=4$。$I_2$ 的 $D=4$ 恰好等于 $\varepsilon N$，条件是 “≤”，仍满足。

### ε-deficient synopsis（ε-亏损摘要）的三个条件 { #s18 }

![L12 Slide 18](../assets/slides/L12/s018.jpg){ .slide loading=lazy }

- $N$：流的当前长度 (**or total no. of occurrences of items**)。
- ε：输入参数，0 到 1 之间的实数。

算法的输出满足以下三条时，称它维护了一个 **ε-deficient synopsis**（$f_0(e)$ 为真实频率，$\hat f(e)$ 为估计频率）：

$$
\begin{aligned}
&\text{C1: } f_0(e)\ge sN\ \Rightarrow\ e \text{ is output as frequent}\\
&\text{C2: } \lvert \hat f(e)-f_0(e)\rvert\le\varepsilon N \text{ for every item } e\\
&\text{C3: } f_0(e)<(s-\varepsilon)N\ \Rightarrow\ e \text{ is output as infrequent}
\end{aligned}
$$

C1 就是 **There is no false negative**（所有真实频繁项都被输出为频繁）。C3 中是严格小于。真实频率落在 $[(s-\varepsilon)N,\ sN)$ 的项判成频繁也允许，所以这三条只限制了误报的范围，没有禁止误报，并且隐含要求 $\varepsilon<s$。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q2 · 判断是否为 ε-deficient synopsis { #EX26-4Nov-3 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q2（4 Nov）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：先算阈值，再对每个算法逐条检查 ε-deficient synopsis 的三个条件。有一条不满足就 “does NOT have”，三条都满足才 “has”。

    **Step 1：算阈值**

    $$
    sN=0.4\times10=4,\qquad \varepsilon N=0.2\times10=2,\qquad (s-\varepsilon)N=(0.4-0.2)\times10=2
    $$

    - 真正频繁（真实频率 $\ge sN=4$）：只有 I1（4）。
    - 真实频率**严格小于** $(s-\varepsilon)N=2$ 的：只有 I4（1）。I3 的真实频率恰好是 2，不算“小于 2”，处在灰色地带，报成哪类都可以。

    **Step 2：逐条检查**

    Cond. 1 看 I1 是否被报成 frequent，Cond. 2 看每个 item 的 ∣估计 − 真实∣ 是否 ≤ 2（高估、低估都算），Cond. 3 看 I4 是否被报成 infrequent。

    | | Cond. 1 | Cond. 2：差值 | Cond. 3 | 结论 |
    |---|---|---|---|---|
    | Alg. 1 | ✓ | I1: 7 − 4 = **3 > 2 ✗**，I2、I3、I4: 0, 0, 0 | ✓ | does NOT have |
    | Alg. 2 | ✓ | 2, 1, 1, 0 ✓ | ✓ | **has** |
    | Alg. 3 | ✓ | 1, 1, 1, 0 ✓ | I4 被报成 frequent **✗** | does NOT have |

    Alg. 2 把 I2、I3 报成 frequent 是 false positive，但 I2 = 3、I3 = 2 都不小于 2，在灰色地带，允许。

    **官方答案（2026 课上）**

    $\varepsilon N=2$，$(s-\varepsilon)N=2$。

    - **Alg. 1** does NOT have an ε-deficient synopsis.（红字：Cond. 2 is violated）The difference between the estimated frequency and the true frequency of $I_1$ = 7 − 4 = 3, which is greater than εN.
    - **Alg. 2** has an ε-deficient synopsis.
        - （Cond. 1）no false negative;
        - （Cond. 2）the difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 2, 1, 1, 0, respectively);
        - （Cond. 3）all items whose true frequencies are less than $(s-\varepsilon)N$ (i.e., $I_4$) are classified as infrequent items in the algorithm output.
    - **Alg. 3** does NOT have an ε-deficient synopsis.（红字：Cond. 3 is violated）The item whose true frequency is less than $(s-\varepsilon)N$ (i.e., $I_4$) is NOT classified as an infrequent item in the algorithm output.

### ✍️ 练习 · 历年作业 HW3 Q1(a) · 另一组数据的 ε-deficient synopsis 判断 { #PHW3-Q1 }

<span class="src src-hwpast">历年作业 HW3 Q1</span> <span class="ans ans-official">有官方解答</span>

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
    **Step 1：算阈值**

    $$
    \varepsilon N=2,\qquad sN=4,\qquad (s-\varepsilon)N=2
    $$

    真正频繁的只有 I1（4 ≥ 4）。真实频率严格小于 2 的只有 I4（1）。I3 = 2 在灰色地带。

    **Step 2：逐条检查**（差值 = ∣估计 − 真实∣，依次为 I1, I2, I3, I4）

    | | Cond. 1（I1 报成 frequent） | Cond. 2（差值 ≤ 2） | Cond. 3（I4 报成 infrequent） | 结论 |
    |---|---|---|---|---|
    | Alg. 1 | ✓ | 1, 0, 0, 0 ✓ | I4 被报成 frequent **✗** | does NOT have |
    | Alg. 2 | ✓ | 2, 1, 1, 0 ✓ | ✓ | **has** |
    | Alg. 3 | ✓ | 1, 1, 1, 0 ✓ | ✓ | **has** |

    Alg. 1 的差值都很小，但把 I4 报成 frequent，只违反 Cond. 3。Alg. 3 把 I3 报成 frequent：I3 = 2 不小于 $(s-\varepsilon)N$，属于允许的 false positive。

    **官方解答**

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

## Sticky Sampling 算法 { #sec-1-sticky-sampling }

### Sticky Sampling 的输入与输出 { #s20 }

![L12 Slide 20](../assets/slides/L12/s020.jpg){ .slide loading=lazy }

Sticky Sampling 的输入有三个参数：**support threshold** $s$、**error parameter** ε、**confidence parameter** δ，再加上无界的数据流 (**Unbounded Data**)。算法在内存中保存各项的统计量 (**Statistics of items**，**Stored in the memory**)，据此输出频繁项和不频繁项。Sticky Sampling 是**随机**算法，δ 是允许它失败的概率：δ 越小越可靠，所需内存越大。

### 采样率 r 的翻倍规律与参数 t { #s21 }

![L12 Slide 21](../assets/slides/L12/s021.jpg){ .slide loading=lazy }

- **The sampling rate r varies over the lifetime of a stream**：采样率 $r$ 随流的推进而变化。
- **Confidence parameter δ (a small real number)**。

令

$$
t=\left\lceil \frac{1}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
$$

其中 $\ln$ 是**自然对数**。采样率按数据编号变化：

| Data No.（数据编号） | r (sampling rate) |
|---|---|
| 1 ~ 2t | 1 |
| 2t+1 ~ 4t | 2 |
| 4t+1 ~ 8t | 4 |
| … | … |

前 $2t$ 个数据 $r=1$。之后每段的长度翻倍，$r$ 也翻倍：第 $k$ 段（$k\ge 2$）编号为 $2^{k-1}t+1\sim 2^k t$，$r=2^{k-1}$，段长为 $rt$。

### 例子：s = 0.02，ε = 0.01，δ = 0.1，得 t = 622 { #s22 }

![L12 Slide 22](../assets/slides/L12/s022.jpg){ .slide loading=lazy }

气泡中的例子：$s=0.02$，$\varepsilon=0.01$，$\delta=0.1$：

$$
\begin{aligned}
s^{-1}\delta^{-1}&=\frac{1}{0.02\times 0.1}=500\\
\frac{1}{\varepsilon}\ln 500&=\frac{6.2146}{0.01}=621.46\\
t&=\lceil 621.46\rceil=622
\end{aligned}
$$

| Data No. | 具体编号 | r |
|---|---|---|
| 1 ~ 2 × 622 | 1 ~ 1244 | 1 |
| 2 × 622 + 1 ~ 4 × 622 | 1245 ~ 2488 | 2 |
| 4 × 622 + 1 ~ 8 × 622 | 2489 ~ 4976 | 4 |

### 例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4 { #s23 }

![L12 Slide 23](../assets/slides/L12/s023.jpg){ .slide loading=lazy }

气泡中的例子：$s=0.5$，$\varepsilon=0.35$，$\delta=0.5$：

$$
\begin{aligned}
s^{-1}\delta^{-1}&=\frac{1}{0.5\times 0.5}=4\\
\frac{1}{\varepsilon}\ln 4&=\frac{1.3863}{0.35}\approx 3.961\\
t&=\lceil 3.961\rceil=4
\end{aligned}
$$

| Data No. | 具体编号 | r |
|---|---|---|
| 1 ~ 2 × 4 | 1 ~ 8 | 1 |
| 2 × 4 + 1 ~ 4 × 4 | 9 ~ 16 | 2 |
| 4 × 4 + 1 ~ 8 × 4 | 17 ~ 32 | 4 |

### Sticky Sampling 算法步骤 { #s24 }

![L12 Slide 24](../assets/slides/L12/s024.jpg){ .slide loading=lazy }

1. **S: empty list**，将存放 $(e,f)$：$e$ 是元素 (**element**)，$f$ 是估计频率 (**Estimated frequency**)。
2. **When data e arrives**：
    - 若 $e$ 已在 S 中：$f$ 加 1。
    - 若 $e$ 不在 S 中：**以概率 $1/r$** 加入 $(e,1)$，$r$ 为当前采样率。
3. **Just after r changes**：对 S 中**每个** $(e,f)$，反复抛一枚 $P(\text{head})=1/r$ 的硬币，直到抛出正面为止。每抛出一次反面，$f$ 减 1。$f$ 减到 0 时删除该条目。
4. **[Output]**：输出所有满足下式的项：

    $$
    f+\varepsilon N\ge sN
    $$

**“Sticky”**：一个项进入 S 后，之后的每次出现都被精确计数。误差只来自它进入 S 之前没被收下的出现，以及抛硬币减掉的计数。

**抛硬币相当于重新抽样**：让 S 的内容看起来像从一开始就按新的采样率抽样。$P(\text{head})=1/r$ 中的 $r$ 是**改变后的新** $r$。

**输出规则**：存的 $f$ 不会超过真实频率，所以把门槛降低 $\varepsilon N$，避免漏报。

### ✍️ 练习 · 2026 课堂练习 Ex.9 Q3 · Sticky Sampling 手算全过程 { #EX26-4Nov-4 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q3（4 Nov）</span> <span class="ans ans-official">有官方解答</span>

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
    **(a) 求 t**：代入 $t$ 的定义，结果向上取整。

    $$
    t=\left\lceil \frac{1}{0.35}\ln\big(0.5^{-1}\times0.5^{-1}\big)\right\rceil=\left\lceil \frac{\ln 4}{0.35}\right\rceil=\left\lceil \frac{1.386294}{0.35}\right\rceil=\lceil 3.9608\rceil = 4
    $$

    官方答案：**t = 4**。由此得采样率表（前 2t 个 r = 1，之后每段长度翻倍、r 翻倍）：

    | 数据编号 | 1 ~ 8 | 9 ~ 16 | 17 ~ 32 |
    |---|---|---|---|
    | 采样率 r | 1 | 2 | 4 |

    **(b)(i)** r = 1 持续到第 2t = 8 个数据，所以 x = 2t = **8**。

    **(b)(ii) 读完前 8 个数据时 S 的内容**

    r = 1 时每个新 item 都以概率 1 被存，所以 S 里是**精确计数**：

    | # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | item | I4 | I1 | I3 | I2 | I2 | I1 | I4 | I1 |

    I1 出现在 #2, #6, #8，I2 在 #4, #5，I3 在 #3，I4 在 #1, #7。

    官方答案：**(I1, 3), (I2, 2), (I3, 1), (I4, 2)**。

    **(b)(iii)(1)** 采样率从 1 翻倍，**r1 = 2**。

    **(b)(iii)(2) 抛硬币更新**

    规则：对 S 中每个条目反复抛硬币直到正面，每个反面让 f 减 1，f 减到 0 就删除该条目并停止。硬币序列 T, H, H, T, T, T, H, … 按顺序消耗，按 item 编号从小到大处理：

    $$
    \begin{aligned}
    &(I_1,3)\xrightarrow{T}(I_1,2)\xrightarrow{H}(I_1,2)\\
    &(I_2,2)\xrightarrow{H}(I_2,2)\\
    &(I_3,1)\xrightarrow{T}(I_3,0)\ \leftarrow\ \text{delete entry}\\
    &(I_4,2)\xrightarrow{T}(I_4,1)\xrightarrow{T}(I_4,0)\ \leftarrow\ \text{delete entry}
    \end{aligned}
    $$

    I1 用掉第 1、2 枚（T, H），I2 用第 3 枚（H），I3 用第 4 枚（T）后 f = 0 被删，I4 用第 5、6 枚（T, T）后 f = 0 被删。剩下的 H, T, H, T, H, H 没有用到。

    官方答案：**S = {(I1, 2), (I2, 2)}**。

    **(b)(iv) 读第 9、10、11 个数据**（r = 2，不在 S 中的 item 以概率 1/2 插入）

    | # | item | 在 S 中吗？ | 动作 | S |
    |---|---|---|---|---|
    | 9 | I1 | 在 | f 加 1 | (I1, 3), (I2, 2) |
    | 10 | I4 | 不在（刚被删） | 第 1 次插入尝试，**失败** | (I1, 3), (I2, 2) |
    | 11 | I5 | 不在 | 第 2 次插入尝试，**成功**，加入 (I5, 1) | (I1, 3), (I2, 2), (I5, 1) |

    官方答案：**(I1, 3), (I2, 2), (I5, 1)**。

    **(c)(i)(ii)** r = 2 的段是第 9 ~ 16 个数据，第二次变化发生在读完第 4t = 16 个数据之后，所以 y = 4t = **16**，采样率再翻倍，**r2 = 4**。

    **(c)(iii) 输出**：输出规则是 $f+\varepsilon N\ge sN$。此时已读 N = 16 个数据（不是题目列出的 14）：

    $$
    \varepsilon N=0.35\times16=5.6,\qquad sN=0.5\times16=8
    $$

    | | f | f + εN | f + εN ≥ sN ? |
    |---|---|---|---|
    | I1 | 5 | 10.6 | Yes |
    | I2 | 4 | 9.6 | Yes |
    | I3 | 2 | 7.6 | No |

    官方答案：**output = {I1, I2}**。

### 分析：正确性与内存 { #s25 }

![L12 Slide 25](../assets/slides/L12/s025.jpg){ .slide loading=lazy }

- **ε-deficient synopsis**：**Sticky Sampling computes an ε-deficient synopsis with probability at least 1-δ**，不是 100% 保证。
- **Memory Consumption**：平均至多

    $$
    \left\lceil \frac{2}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
    $$

    个条目，约为 $2t$，**与 $N$ 无关**。

为什么平均只要约 $2t$ 个条目（课上推导）：各段长度依次为 $2t,2t,4t,8t,\ldots$，采样率依次为 $1,2,4,8,\ldots$，每段平均新收 $rt\times\frac1r=t$ 个项。

| 时刻 | 估计 | 存储量（平均）上界 |
|---|---|---|
| 第 1 段结束（$r=1$，$2t$ 个数据全收） | 至多 $2t$ 个不同项 | $\le 2t$ |
| $r$ 变为 2，抛硬币后 | 大约只剩 $\frac{1}{2}$ | $\le 2t\times\frac{1}{2}=t$ |
| 第 2 段（长 $2t$，$r=2$）新收 | $\le 2t\times\frac{1}{2}=t$ | $\le t+t=2t$ |
| $r$ 变为 4，抛硬币后 | 大约只剩 $\frac{1}{4}$ | $\le 2t\times\frac{1}{4}=\frac{t}{2}$ |
| 第 3 段（长 $4t$，$r=4$）新收 | $\le 4t\times\frac{1}{4}=t$ | $\le\frac{t}{2}+t=\frac{3}{2}t\le 2t$ |
| 以后每段同理 | 每段新收约 $t$ | 始终 $\le 2t$ |

## Lossy Counting 算法 { #sec-1-lossy-counting }

### Lossy Counting 的输入与输出 { #s27 }

![L12 Slide 27](../assets/slides/L12/s027.jpg){ .slide loading=lazy }

Lossy Counting 的输入只有 **support threshold** $s$ 和 **error parameter** ε，**没有 confidence parameter δ**：它不做随机采样，是**确定性**算法。其余结构与 Sticky Sampling 相同：在内存中保存各项的统计量，据此输出频繁项和不频繁项。

### 把数据流切成桶 (Bucket) { #s28 }

![L12 Slide 28](../assets/slides/L12/s028.jpg){ .slide loading=lazy }

数据流按到达顺序切成等宽的**桶 (bucket)**：Bucket 1、Bucket 2、Bucket 3、…，当前正在读的桶是 Bucket $b_{\text{current}}$。$N$ 是流的当前长度 (**current length of stream**)。

$$
w=\left\lceil\frac{1}{\varepsilon}\right\rceil\qquad\qquad b_{\text{current}}=\left\lceil\frac{N}{w}\right\rceil
$$

- $w$：每个桶的宽度（数据个数）。
- $b_{\text{current}}$：第 $N$ 个数据所在的桶号。
- 由 $w\ge\frac{1}{\varepsilon}$ 得 $\frac{N}{w}\le\varepsilon N$，又 $b_{\text{current}}-1<\frac{N}{w}$，所以 $b_{\text{current}}-1<\varepsilon N$。这保证了算法中条目的误差 $\Delta$ 小于 $\varepsilon N$。

### Lossy Counting 算法步骤 { #s29 }

![L12 Slide 29](../assets/slides/L12/s029.jpg){ .slide loading=lazy }

1. **D: Empty set**，将存放 $(e,f,\Delta)$：$e$ 是元素，$f$ 是**条目插入 D 之后**该元素的出现次数 (**Frequency of element since this entry was inserted into D**)，$\Delta$ 是 $f$ 的最大可能误差 (**Max. possible error in f**)。
2. **When data e arrives**：
    - 若 $e$ 已在 D 中：$f$ 加 1。
    - 若 $e$ 不在 D 中：加入 $(e,1,b_{\text{current}}-1)$，$b_{\text{current}}$ 按读入这个数据后的 $N$ 计算。
3. **Remove some entries in D whenever $N\equiv 0 \bmod w$**，即每读到桶边界（$N$ 是 $w$ 的倍数）时清理一次：删除所有满足 $f+\Delta\le b_{\text{current}}$ 的条目，等号也删。
4. **[Output]**：输出所有满足 $f+\varepsilon N\ge sN$ 的项。

**为什么新条目 $\Delta=b_{\text{current}}-1$**：一个项若在第 $b$ 个桶边界被删，说明它到那时的真实频率不超过 $b$。所以新插入的项在此之前最多被漏数 $b_{\text{current}}-1$ 次。被删过的项再出现时按新项处理。

**不变式**：

$$
f\le f_0\le f+\Delta,\qquad \Delta\le b_{\text{current}}-1<\varepsilon N
$$

**输出规则**用 $f+\varepsilon N$，不是 $f+\Delta$。

### ✍️ 练习 · 2026 课堂练习 Ex.10 Q1 · Lossy Counting 手算全过程 { #EX26-6Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q1（6 Nov）</span> <span class="ans ans-official">有官方解答</span>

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

    规则回顾：在第 $b_{current}$ 个桶里新插入的条目为 $(e,1,b_{current}-1)$，已在 D 中的条目只把 f 加 1（Δ 保持插入时的值）。每读完一个桶（N 是 w 的倍数）就删除所有 $f+\Delta\le b_{current}$ 的条目。

    **(b) 第 1 个桶（数据 1–4，$b_{current}=1$，新条目 Δ = 0）**

    (i) 清理前：四个 item 各出现 1 次，都是新条目：(I4, 1, 0), (I1, 1, 0), (I3, 1, 0), (I2, 1, 0)，f + Δ 均为 1。

    (ii) 清理：N = 4，$b_{current}=1$，所有条目的 f + Δ = 1 ≤ 1，**全部删除**，D = ∅。

    **(c) 第 2 个桶（数据 5–8，$b_{current}=2$，新条目 Δ = 1）**

    | # | item | 动作 |
    |---|---|---|
    | 5 | I2 | 不在 D → 加入 (I2, 1, 1) |
    | 6 | I1 | 不在 D → 加入 (I1, 1, 1) |
    | 7 | I4 | 不在 D → 加入 (I4, 1, 1) |
    | 8 | I1 | 在 D → (I1, 2, 1) |

    I2、I1、I4 在第 1 个桶出现过，但已被删除，重新出现时按新条目处理，Δ = 1。

    (i) 清理前：(I2, 1, 1), (I1, 2, 1), (I4, 1, 1)，f + Δ = 2, 3, 2。

    (ii) 清理：N = 8，$b_{current}=2$。删除 f + Δ = 2 ≤ 2 的 I2、I4，I1 的 3 > 2 保留。D = {(I1, 2, 1)}。

    **(d) 第 3 个桶（数据 9–12，$b_{current}=3$，新条目 Δ = 2）**

    | # | item | 动作 |
    |---|---|---|
    | 9 | I1 | 在 D → (I1, 3, 1)，Δ 保持 1 |
    | 10 | I4 | 不在 → 加入 (I4, 1, 2) |
    | 11 | I5 | 不在 → 加入 (I5, 1, 2) |
    | 12 | I7 | 不在 → 加入 (I7, 1, 2) |

    (i) 清理前：(I1, 3, 1), (I4, 1, 2), (I5, 1, 2), (I7, 1, 2)，f + Δ = 4, 3, 3, 3。

    (ii) 清理：N = 12，$b_{current}=3$。删除 f + Δ ≤ 3 的 I4、I5、I7，I1 的 4 > 3 保留。D = {(I1, 3, 1)}。

    **(e) 输出**：输出规则是 $f+\varepsilon N\ge sN$（用 f，不是 f + Δ）。此时 N = 12（已读的个数，不是 14）：

    $$
    \varepsilon N=0.25\times12=3,\qquad sN=0.5\times12=6
    $$

    Consider (I1, 3, 1)：since $f+\varepsilon N\ge sN$（即 3 + 3 ≥ 6），**$I_1$ is the output of the algorithm**。

### 分析：正确性与内存 { #s30 }

![L12 Slide 30](../assets/slides/L12/s030.jpg){ .slide loading=lazy }

- **ε-deficient synopsis**：**Lossy Counting computes an ε-deficient synopsis**，没有概率条件，100% 成立（由不变式 $f\le f_0\le f+\Delta$ 和 $\Delta<\varepsilon N$ 保证）。
- **Memory Consumption**：至多（最坏情况，不是平均）

    $$
    \left\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\right\rceil
    $$

    个条目，**随 $N$ 对数增长**。这里的 $\log$ 是自然对数 $\ln$。

### ✍️ 练习 · 历年作业 HW3 Q2 · Lossy Counting 手算与“事务流”的内存界 { #PHW3-Q2 }

<span class="src src-hwpast">历年作业 HW3 Q2</span> <span class="ans ans-official">有官方解答</span>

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
    **(a)(i)** $w=\lceil 1/\varepsilon\rceil=\lceil 1/0.2\rceil=5$。前 15 个数据组成三个完整的桶：

    | 桶 | 数据编号 | 内容 | $b_{current}$ | 新条目的 Δ |
    |---|---|---|---|---|
    | 1 | 1–5 | I3, I2, I4, I3, I5 | 1 | 0 |
    | 2 | 6–10 | I4, I2, I4, I2, I4 | 2 | 1 |
    | 3 | 11–15 | I1, I6, I2, I7, I1 | 3 | 2 |

    新条目 Δ = $b_{current}-1$，已在 D 中的条目只把 f 加 1。桶边界删除 $f+\Delta\le b_{current}$ 的条目。

    **(a)(ii) 第 1 个桶**

    读入过程：I3 → (I3, 1, 0)，I2 → (I2, 1, 0)，I4 → (I4, 1, 0)，I3 → (I3, 2, 0)，I5 → (I5, 1, 0)。

    (1) 清理前（官方）：(I2, 1, 0)、(I3, 2, 0)、(I4, 1, 0)、(I5, 1, 0)

    (2) 清理后（官方）：(I3, 2, 0)（Remove I2, I4, I5 since f + Δ ≤ 1）

    I3 的 2 + 0 = 2 > 1，保留。

    **(a)(iii) 第 2 个桶**

    读入过程：I4 不在 D → (I4, 1, 1)，I2 不在 D → (I2, 1, 1)，I4 → (I4, 2, 1)，I2 → (I2, 2, 1)，I4 → (I4, 3, 1)。I3 未出现，保持 (I3, 2, 0)。

    (1) 清理前（官方）：(I2, 2, 1)、(I3, 2, 0)、(I4, 3, 1)

    (2) 清理后（官方）：(I2, 2, 1)、(I4, 3, 1)（Remove I3 since f + Δ ≤ 2）

    I2：2 + 1 = 3 > 2 保留，I3：2 + 0 = 2 ≤ 2 删除，I4：3 + 1 = 4 > 2 保留。

    **(a)(iv) 第 3 个桶**

    读入过程：I1 → (I1, 1, 2)，I6 → (I6, 1, 2)，I2 在 D → (I2, 3, 1)，I7 → (I7, 1, 2)，I1 → (I1, 2, 2)。

    (1) 清理前（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)、(I6, 1, 2)、(I7, 1, 2)

    (2) 清理后（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)（Remove I6, I7 since f + Δ ≤ 3）

    I1、I2、I4 的 f + Δ 都是 4 > 3，保留。I6、I7 都是 3 ≤ 3，删除。

    **(a)(v) 输出（官方）**

    读完 3 个完整的桶，N = 15（不是题目列出的 16）。输出规则 $f+\varepsilon N\ge sN$：

    $$
    \varepsilon N=0.2\times15=3,\qquad sN=0.4\times15=6
    $$

    - Consider (I4, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I4 is the output of the algorithm.
    - Consider (I2, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I2 is the output of the algorithm.
    - Consider (I1, 2, 2)：∵ $f+\varepsilon N\lt sN$（i.e. 2 + 3 < 6）∴ I1 is not the output of the algorithm.

    **Output: {I2, I4}**

    I2、I4 的真实频率 4 < sN = 6，但 ≥ $(s-\varepsilon)N=3$，是允许的 false positive。

    **(b)**

    原内存界按“每个时刻来一个 item”得出。每个时刻来一个事务时，要乘上一个事务最多产生多少个计数对象。官方两种理解都接受：

    *Optional solution 1（挖频繁 **itemset**）*：一个大小为 m 的事务有 $\binom{m}{1}+\binom{m}{2}+\cdots+\binom{m}{m}=2^m-1$ 个非空子集，每个都是一个要计数的 itemset。

    (i)

    $$
    \text{memory}=\sum_{i=1}^{m}\binom{m}{i}\,\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    （OR $(2^M-1)\frac{1}{\varepsilon}(\log\varepsilon N)$，where M is the total number of items.）

    (ii) It is not nicely bounded because the memory consumption contains an exponential factor on m or M.

    *Optional solution 2（只挖频繁 **item**）*：一个事务最多带来 m 个 item，内存是原来的 m 倍。

    (i)

    $$
    \text{memory}=m\cdot\frac{1}{\varepsilon}(\log\varepsilon N)
    $$

    (ii) It is nicely bounded.

## Sticky Sampling 与 Lossy Counting 的比较 { #sec-1-sticky-vs-lossy }

### 内存比较：N = 10³、10⁶、10⁹ { #s31 }
<span id="s32"></span><span id="s33"></span>

![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 31–33 页原图（逐步展示）"
    ![L12 Slide 31](../assets/slides/L12/s031.jpg){ .slide loading=lazy }
    ![L12 Slide 32](../assets/slides/L12/s032.jpg){ .slide loading=lazy }
    ![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

三页用同一组参数 $s=0.02$，$\varepsilon=0.01$，$\delta=0.1$ 比较两个算法的保证与内存，只改变 $N$（$10^3$、$10^6$、$10^9$）。

Sticky Sampling 的内存与 $N$ 无关，三页都是 1243：

$$
\left\lceil\frac{2}{0.01}\ln\frac{1}{0.02\times 0.1}\right\rceil=\lceil 200\times 6.2146\rceil=\lceil 1242.92\rceil=1243
$$

按公式直接上取整得 1243，不是 $2t=1244$。

Lossy Counting（$\frac{1}{\varepsilon}=100$）：

| N | $\varepsilon N$ | $\ln(\varepsilon N)$ | $100\ln(\varepsilon N)$ | Memory |
|---|---|---|---|---|
| $10^3$ | $10$ | $2.3026$ | $230.26$ | **231** |
| $10^6$ | $10^4$ | $9.2103$ | $921.03$ | **922** |
| $10^9$ | $10^7$ | $16.1181$ | $1611.81$ | **1612** |

$N$ 不太大时 Lossy Counting 更省内存，$N=10^9$ 时它的 1612 超过了 Sticky Sampling 的 1243。但 Lossy Counting 是 100% 保证，Sticky Sampling 只有 $1-\delta=90\%$ 的把握。

## Space-Saving 算法 { #sec-1-space-saving }

### Space-Saving 的输入：s 与 M { #s37 }

![L12 Slide 37](../assets/slides/L12/s037.jpg){ .slide loading=lazy }

Space-Saving 的输入是 **support threshold** $s$ 和**内存参数 (memory parameter)** $M$，**没有 ε 和 δ**。Sticky Sampling 和 Lossy Counting 是给定误差 ε、推出所需内存。Space-Saving 反过来，给定内存 $M$、推出能保证的误差。

### M 的含义 { #s38 }

![L12 Slide 38](../assets/slides/L12/s038.jpg){ .slide loading=lazy }

**M: the greatest number of possible entries stored in the memory**，即内存中最多能存的条目数。单位是**条目**，不是字节。

### Space-Saving 算法步骤 { #s39 }

![L12 Slide 39](../assets/slides/L12/s039.jpg){ .slide loading=lazy }

1. **D: Empty set**，存放 $(e,f,\Delta)$，含义与 Lossy Counting 相同：$f$ 是条目插入 D 之后的出现次数，$\Delta$ 是 $f$ 的最大可能误差。
2. $p_e=0$（全局变量）。
3. **When data e arrives**：
    - 若 $e$ 已在 D 中：$f$ 加 1。
    - 若 $e$ 不在 D 中：
        - 若 D 已满（**size of D = M**）：令 $p_e\leftarrow\min_{e\in D}\lbrace f+\Delta\rbrace$，然后删除**所有**满足 $f+\Delta\le p_e$ 的条目，可能一次删好几个。
        - 加入 $(e,1,p_e)$。D 不满时直接加入，用当前的 $p_e$。
4. **[Output]**：输出所有满足下式的项：

    $$
    f+\Delta\ge sN
    $$

仍有 $f\le f_0\le f+\Delta$。内存满时，踢掉上界 $f+\Delta$ 最小的项。

**$p_e$**：任何**不在 D 中**的项，真实频率都不超过 $p_e$，所以新项的 $\Delta$ 取 $p_e$。$p_e$ 只在 D 满且来新项时更新，只增不减。

**输出用上界 $f+\Delta$**：真实频繁项的上界一定 $\ge sN$，所以不会漏报。

### ✍️ 练习 · 2026 课堂练习 Ex.10 Q2 · Space-Saving 手算全过程 { #EX26-6Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q2（6 Nov）</span> <span class="ans ans-official">有官方解答</span>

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
    规则回顾（M = 4）：已在 D 中的 item 只把 f 加 1。新 item 到达且 D 已满时，先令 $p_e\leftarrow\min_{e\in D}(f+\Delta)$，删除所有 $f+\Delta\le p_e$ 的条目，再加入 $(e,1,p_e)$。D 未满时直接加入 $(e,1,p_e)$。

    **(a) 读完前 10 个数据**

    | # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
    |---|---|---|---|---|---|---|---|---|---|---|
    | item | I4 | I1 | I3 | I2 | I2 | I1 | I4 | I1 | I1 | I4 |

    前 10 个数据只有 I4、I1、I3、I2 四个 item，每个新 item 到达时 D 都没满，$p_e$ 一直是 0，所有 Δ = 0，计数精确。I4 出现在 #1, #7, #10，I1 在 #2, #6, #8, #9，I3 在 #3，I2 在 #4, #5。

    官方答案（$p_e=0$）：(I4, 3, 0), (I1, 4, 0), (I3, 1, 0), (I2, 2, 0)，f + Δ = 3, 4, 1, 2。

    **(b) 第 11 个数据 I5**：I5 不在 D 中，且 D 已有 4 个条目（满了）。

    $p_e\leftarrow\min_{e\in D}(f+\Delta)=\min\{3,4,1,2\}=1$，删除所有 $f+\Delta\le1$ 的条目，即 (I3, 1, 0)，加入 $(I5,1,p_e)=(I5,1,1)$。

    官方答案（$p_e=1$）：(I4, 3, 0), (I1, 4, 0), (I5, 1, 1), (I2, 2, 0)，f + Δ = 3, 4, 2, 2。

    **(c) 第 12 个数据 I7**：I7 不在 D 中，D 又满了。

    $p_e\leftarrow\min\{3,4,2,2\}=2$，删除所有 $f+\Delta\le2$ 的条目，即 (I5, 1, 1) **和** (I2, 2, 0)，一次删两个，加入 (I7, 1, 2)。

    官方答案（$p_e=2$）：**(I4, 3, 0), (I1, 4, 0), (I7, 1, 2)**（只剩 3 个条目）。

    **(d) 输出**：Space-Saving 的输出规则是 $f+\Delta\ge sN$。此时 N = 12：

    $$
    sN=0.5\times12=6
    $$

    | | f + Δ | f + Δ ≥ sN ? |
    |---|---|---|
    | I4 | 3 | No |
    | I1 | 4 | No |
    | I7 | 3 | No |

    官方答案：**output = { }**。

### 最大误差 E ≤ 1/M { #s40 }

![L12 Slide 40](../assets/slides/L12/s040.jpg){ .slide loading=lazy }

- **Greatest Error**：**Let E be the greatest error in any estimated frequency**，误差用分数表示（误差次数 ÷ $N$），且

    $$
    E\le\frac{1}{M}
    $$

- **ε-deficient synopsis**：**Space-Saving computes an ε-deficient synopsis if E ≤ ε**，所以只要 $M\ge 1/\varepsilon$ 就能保证 ε-deficient。

课上的例子（$N=100$）：

| 项 | 真实频率 $f_0$ | 估计频率 | 误差（次数） | 误差（分数） |
|---|---|---|---|---|
| $I_1$ | 10 | 8 | 2 | 2/100 |
| $I_2$ | 7 | 7 | 0 | 0/100 |
| $I_3$ | 5 | 4 | 1 | 1/100 |
| … | … | … | … | … |
| $I_7$ | 25 | 20 | 5 | 5/100 |

最大的分数误差是 5/100，所以 $E=5/100$。$E\le\frac{1}{M}$ 等价于每项误差的**次数**不超过 $\frac{N}{M}$。

**为什么 $E\le 1/M$**：所有条目的 $f+\Delta$ 之和不超过 $N$，D 满时 $M$ 个条目中的最小值 $p_e\le\frac{N}{M}$，而每个误差 $\Delta\le p_e\le\frac{N}{M}$。

### ✍️ 练习 · 历年作业 HW3 Q4 · Space-Saving 误差的最大值与最小值 { #PHW3-Q4 }

<span class="src src-hwpast">历年作业 HW3 Q4（20 Marks）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：一个条目的 Δ 就是它被插入那一刻的 $p_e$，而 $p_e$ 只在 D 满且来新 item 时才更新。所以误差由“更新时 $p_e$ 能有多大或多小”决定。误差定义为 Δ/N，分母是 N = 100,000。(a) 问对**任何**数据流都成立，(b)(c) 问**某一个**数据流能取到的最大、最小值。

    **(a) $n_{max}=1000$**

    - 若 n ≤ 1000：第 k 个不同 item 第一次出现时 D 最多有 k − 1 ≤ 999 个条目，没满，不会触发更新，$p_e$ 永远是 0，误差为 0，对任何数据流都成立。
    - 若 n = 1001：第 1001 个不同 item 到达时 D 必然已满，$p_e\ge1$，误差 > 0。

    **(b)(i) n = 1001 时最大误差 99/100,000**

    D 满时，所有条目的 $f+\Delta$ 之和恰好等于已读数据个数。理由：$\Phi=\sum_{D}(f+\Delta)+(M-\lvert D\rvert)\,p_e$ 每读一个数据恰好加 1，D 满时第二项为 0。

    若第 100,000 个数据触发更新，更新前和 = 99,999，1000 个条目的最小值不超过平均值：

    $$
    p_e=\min_{e\in D}(f+\Delta)\le\left\lfloor\frac{99{,}999}{1000}\right\rfloor=99
    $$

    更早的更新时已读数据更少，$p_e$ 只会更小，所以 Δ ≤ 99，误差 ≤ 99/100,000。

    能取到：前 99,999 个数据里 999 个 item 各出现 100 次、1 个出现 99 次，第 100,000 个是第 1001 个不同 item，于是 $p_e=99$，加入 (new, 1, 99)，误差 = 99/100,000（比通用上界 $\frac1M=\frac{100}{100{,}000}$ 略小）。

    **(b)(ii) n = 1001 时最小误差 1/100,000**

    至少发生一次更新，且每个条目 $f\ge1$，所以 $p_e\ge1$。能取到：某 item 只出现 1 次，第 1001 个不同 item 到达时 $p_e=1$，加入 (new, 1, 1)，误差 = 1/100,000。

    **(c)(i) n = 10,000 时最大误差仍是 99/100,000**

    (b)(i) 的上界与 n 无关。能取到：让 10,000 个不同 item 先流过内存，再把 D 中条目的 $f+\Delta$ 抬到 999 个为 100、1 个为 99（共 99,999 个数据），第 100,000 个数据是早先被删的 item，Δ = 99。

    **(c)(ii) n = 10,000 时最小误差 9/100,000**

    - 每次更新后 $p_e$ 至少增加 1，因为留下的条目和新条目的 $f+\Delta$ 都大于旧的 $p_e$。
    - 每次更新最多让 1000 个新的不同 item 进入 D（删光全部 1000 个条目时）。
    - 前 1000 个不同 item 不需要更新，剩下 9000 个至少需要 9 轮更新，所以最后 $p_e\ge9$，Δ ≥ 9。
    - 能取到：每 1000 个不同 item 各出现 1 次为一轮，第 10 轮插入的条目 Δ = 9。

    所以最小误差为 9/100,000（官方也接受 10/100,000）。

    **官方答案**

    | 小题 | 答案 |
    |---|---|
    | (a) | 1000 |
    | (b)(i) | 99/100,000 |
    | (b)(ii) | 1/100,000 |
    | (c)(i) | 99/100,000 |
    | (c)(ii) | 9/100,000（or 10/100,000） |

### 三个算法总比较 { #s41 }

![L12 Slide 41](../assets/slides/L12/s041.jpg){ .slide loading=lazy }

第 31–33 页的比较表加上了 Space-Saving 一行（$N=10^9$）：它是确定性的，只要 $E\le\varepsilon$ 就 100% 得到 ε-deficient synopsis，内存固定为 $M$ 个条目，与 $N$ 无关。要达到 $\varepsilon=0.01$ 只需 $M=100$，远少于 Sticky Sampling 的 1243 和 Lossy Counting 的 1612。

气泡：**Memory can be very large (e.g., 4,000,000). Since E ≤ 1/M, the error is very small**，此时 $E\le 1/4{,}000{,}000$。

### ✍️ 练习 · 2026 HW3 Q2 · Sticky Sampling 的 ε-deficient 证明与三算法比较 { #HW26-3-Q2 }

<span class="src src-hw26">2026 HW3 Q2（20 Marks）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Q2 [20 Marks]

    (a) Consider Sticky Sampling Algorithm.
    Prove that Sticky Sampling Algorithm has an ε-deficient synopsis with probability at least 1-δ.
    (Hints: You can read the paper about Sticky Sampling Algorithm for reference. The proof there is too brief. Please use your own words and elaborate the proof in this question.)

    (b) What are the differences between Sticky Sampling Algorithm and Lossy Counting Algorithm?

    (c) What are the differences between Lossy Counting Algorithm and Space-Saving Algorithm?

??? success "分步解析与答案"
    **(a) 证明（官方解答）**

    **符号**：N 为已读的数据总数，$f_0$ 为元素 e 的真实频率，$\tilde f$ 为存储的频率，r 为当前采样率，$t=\lceil\frac1\varepsilon\ln(s^{-1}\delta^{-1})\rceil$。

    **证明结构**：Part A 先证明 with confidence at least 1 − δ，$f_0-\tilde f\le\varepsilon N$。Part B 再用 Part A 的结果检查 ε-deficient synopsis 的三个条件。准备 1、2 是 Part A 要用的两个事实。

    **准备 1：$\frac1r\ge\frac tN$**

    官方：The first 2t elements find their way into S. When the sampling rate is r ≥ 2, we have N = rt + Δ, where Δ ∈ [1, rt).

    $$
    N=rt+\Delta\quad\Rightarrow\quad\frac1r=\frac{t+\frac{\Delta}{r}}{N}\quad\Rightarrow\quad\frac1r\ge\frac tN
    $$

    采样率为 r 的段是第 $rt+1\sim2rt$ 个数据，所以 N 比 rt 多出 Δ 个（这里的 Δ 与 Lossy Counting 的 Δ 无关）。两边除以 rN 后，$\frac{\Delta}{r}\ge0$ 给出最后的不等式。

    **准备 2：$\tilde f\le f_0$**

    官方：Consider an element e in S. The stored frequency $\tilde f$ of e is at most the true frequency $f_0$ of e. Why is the value of $\tilde f$ different from $f_0$? This is because the stored frequency $\tilde f$ is deducted by tossing a coin repeatedly. If the outcome is "tail", the stored frequency will be decremented. The reason why e still remains in S is that the outcome of the last toss is "head". Note that

    $$
    P(\text{Head})=\frac1r\qquad\text{and}\qquad P(\text{Tail})=1-\frac1r
    $$

    少计有两种来源：① 采样率改变时抛到 tail，② e 不在 S 中时到达但**插入失败**。下面 Lemma 1 的两种情形正对应这两种来源。

    **Part A**

    > **Lemma 1** Let C be a non-negative integer. $\text{Prob}(f_0-\tilde f=C)\le\frac1r\left(1-\frac1r\right)^C$, where r is the current sampling rate.

    官方证明（整理）：

    - Let x be the total number of the changes of sampling rate. Let $r_i$ be the sampling rate at the i-th time of changing sampling rate.
    - **第一种情形**：每个边界之后，该 item 的条目都还在内存中。在第 i 次改变采样率时，e 的存储频率被减了 $n_i$ 次（抛出了 $n_i$ 个 tail），每个 tail 的概率 $P(\text{tail})=1-\frac1{r_i}\le1-\frac1{r_x}$。
    - **第二种情形**：在第 i 个边界之后，该 item 的条目不在内存中。在两个相邻边界之间 e 到达但插入失败（unsuccessful insertion），概率 $1-\frac1{r_i}\le1-\frac1{r_x}$。
    - Just after the x-th time of changing sampling rate, $f_0-\tilde f$ is equal to C，即 C 次 frequency loss，每次概率 ≤ $1-\frac1{r_x}$。
    - e 仍在内存中，说明最后一次抛硬币是 head，概率 $\frac1{r_x}$。因此

    $$
    P(\text{there are C times of frequency loss of } f_0)\le\frac1{r_x}\left(1-\frac1{r_x}\right)^C
    $$

    即“先失败 C 次、再成功 1 次”。$r_x$ 就是当前采样率 r（$r_1<\cdots<r_x$），代入即得 Lemma 1。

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

    第一行是 union bound：至多 1/s 个频繁元素，每个出错的概率 ≤ $e^{-\varepsilon t}$（Lemma 2）。第三行因上取整使指数变大、值变小。$e^{-\ln(s^{-1}\delta^{-1})}=s\delta$，除以 s 得 δ，t 正是为此而这样定义。

    > **Lemma 4** With confidence at least 1 − δ, $f_0-\tilde f\le\varepsilon N$ ……(1)

    官方证明：The probability that each frequent element has $f_0-\tilde f\le\varepsilon N$ = 1 − (probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$) ≥ 1 − δ.（the boundary case, i.e., when $f_0-\tilde f=\varepsilon N$, is not handled here for the sake of simplicity）In other words, $\text{Prob}(f_0-\tilde f\le\varepsilon N)\ge1-\delta$. Lemma 4 is the result for Part A.

    **Part B：检查 ε-deficient synopsis 的三个条件**

    - **Condition 2**（估计频率与真实频率之差 ≤ εN）：就是 (1)，以至少 1 − δ 的置信度成立。
    - **Condition 1**（无 false negative，输出规则为 $f+\varepsilon N\ge sN$）：Consider an item with true frequency $f_0\ge sN$. From (1),

    $$
    \tilde f+\varepsilon N\ge f_0\ \Rightarrow\ \tilde f+\varepsilon N\ge sN
    $$

    That is, an item with true frequency $f_0\ge sN$ has $\tilde f+\varepsilon N\ge sN$ during the execution of the algorithm, so this item is in the algorithm output. Thus, the first condition is satisfied.

    - **Condition 3**（真实频率小于 $(s-\varepsilon)N$ 的 item 报成 infrequent）：Consider an item with true frequency $f_0\le(s-\varepsilon)N$. Thus,

    $$
    f_0\le sN-\varepsilon N\ \Rightarrow\ f_0+\varepsilon N\le sN\ \Rightarrow\ \tilde f+\varepsilon N\le sN\quad(\text{since }\tilde f\le f_0)
    $$

    We conclude that this item is NOT in the algorithm output (i.e., it is classified as an infrequent item). Thus, the third condition is satisfied.

    课件的 Condition 3 是严格小于，此时 $\tilde f+\varepsilon N<sN$。这一步只用到 $\tilde f\le f_0$，确定性成立。

    **结论**：三个条件同时以至少 1 − δ 的概率成立，所以 Sticky Sampling 以至少 1 − δ 的概率得到 ε-deficient synopsis。∎

    ---

    **(b) Sticky Sampling vs Lossy Counting**

    官方答案：

    1. Sticky Sampling Algorithm is a probabilistic algorithm. Lossy Counting Algorithm is a deterministic algorithm.
    2. Storage of Sticky Sampling Algorithm is independent of ε. Storage of Lossy Counting Algorithm is dependent on ε.

    逐项对比两个算法：

    | | Sticky Sampling | Lossy Counting |
    |---|---|---|
    | 类型 | probabilistic（随机采样、抛硬币） | deterministic |
    | ε-deficient synopsis | $1-\delta$ confidence | 100% confidence |
    | 参数 | s, ε, δ | s, ε |
    | 条目 | (e, f) | (e, f, Δ) |
    | 内存 | $\lceil\frac2\varepsilon\ln(s^{-1}\delta^{-1})\rceil$（平均） | $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ |
    | 例：s = 0.02, ε = 0.01, δ = 0.1 | 一直是 1243 | N = 1000 时 231，$10^6$ 时 922，$10^9$ 时 1612 |

    官方第 2 点原文写的是 ε。从内存公式看两者都含 ε，实际区别在 N：Sticky Sampling 的平均内存**不随 N 增长**，Lossy Counting 的内存随 N 增长。

    **(c) Lossy Counting vs Space-Saving**

    官方答案：

    1. Lossy Counting Algorithm requires an error parameter ε which we can deduce the memory storage. Space-Saving Algorithm requires the memory parameter M which we can deduce the error.
    2. Given the same memory (i.e., the max. memory that we can use), Space-Saving Algorithm has smaller error than Lossy Counting Algorithm.

    逐项对比两个算法：

    | | Lossy Counting | Space-Saving |
    |---|---|---|
    | 用户给的参数 | 误差 ε → 推出内存 $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ | 内存 M → 推出误差 $E\le\frac1M$ |
    | 内存 | 随 N 增长 | 固定为 M 个条目 |
    | 删除时机 | 每到桶边界，删 $f+\Delta\le b_{current}$ | D 满且来新 item 时，删 $f+\Delta\le p_e$ |
    | 新条目 | $(e,1,b_{current}-1)$ | $(e,1,p_e)$ |
    | 输出规则 | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
    | 保证 | 100% confidence | 100% confidence where $E\le\varepsilon$ |

    第 2 点：用 m 个条目时，Space-Saving 的误差 $E\le\frac1m$，Lossy Counting 的 ε 满足 $\frac1\varepsilon\ln(\varepsilon N)=m$，当 $\ln(\varepsilon N)>1$ 时 $\varepsilon>\frac1m$。

## 滑动窗口上的数据流挖掘 { #sec-1-sliding-window }

### 滑动窗口中的频繁项集挖掘 { #s44 }

![L12 Slide 44](../assets/slides/L12/s044.jpg){ .slide loading=lazy }

- **Mining Frequent Itemsets in a sliding window**：每个数据点是一个事务（项集），例如 $t_1$: $I_1 I_2$，$t_2$: $I_1 I_3 I_4$，…
- **To find frequent itemsets in a sliding window**：只在最近的窗口（黄色箭头）内找频繁项集，支持度只数窗口内的事务，旧事务滑出窗口后不再计入。

### 按批 (batch) 维护滑动窗口 { #s45 }
<span id="s46"></span>

![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图（逐步展示）"
    ![L12 Slide 45](../assets/slides/L12/s045.jpg){ .slide loading=lazy }
    ![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

- 第 45 页：数据流按到达顺序分成大小相同的**批 (batch)** $B_1, B_2, \ldots$，每批有一个**单独的** **Storage**（该批的摘要）。窗口是最近 4 批 (**Last 4 batches**)。
- 第 46 页：新批 $B_5$ 到来后，窗口变为 $B_2\sim B_5$，最老的 $B_1$ 连同它的 Storage 整批删除 (**Remove the whole batch**)。
- 查询时把窗口内 4 个摘要中同一项的估计频率相加，再与 $sN$（$N=4B$，$B$ 为批大小）比较。窗口只能按整批移动。

### ✍️ 练习 · 2026 HW3 Q3 · 用 Space-Saving 做批量滑动窗口频繁项 { #HW26-3-Q3 }

<span class="src src-hw26">2026 HW3 Q3（20 Marks）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：每个 batch 的 storage 用一个 Space-Saving 摘要，再用 $E\le\frac1M$ 算整体误差。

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

    - buffer（Part 1）原样存当前未读完的 batch，读完后对它跑 Space-Saving。
    - 窗口滑动：discard X1，X1 ← X2，X2 ← X3，X3 ← X4，X4 ← SpaceSaving(B_i)。
    - 4 份平分：每批误差与该批条目数成反比，平分使最坏情况的总误差最小。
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

    每批 B 个数据，每批误差次数 = 比例误差 × B，4 批相加得比例误差 × 4B，再除以 N = 4B 又回到同一个比例，所以拼接 4 个摘要**不放大比例误差**。

    **(b)(i) 窗口不对齐时的算法设计（官方解答）**

    读了 100.5B 个数据（完整的第 1–100 批 + 第 101 批的前 0.5B 个），最近 4B 个数据由以下部分组成：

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

    - **I 是精确的**：它在 buffer 里是原始数据，误差为 0。
    - **$B_1$**：摘要分不出哪部分已过期，为不漏报取上界 $f+\Delta$。但窗口内最多只有 $B_1$ 的 0.5B 个数据，所以和 0.5B 取 min，即 $Y_e$。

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

    $B_1$ 的最坏情况：某 item 全出现在已过期的前一半，真实贡献 0，却估计成 0.5B。这部分 $\frac18=\frac{0.5B}{4B}$ 不会因内存增加而变小。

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
