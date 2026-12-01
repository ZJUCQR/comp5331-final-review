# L12 · 数据流 (Data Stream)

!!! abstract "历年 Final 考到本章"
    [2019 Q10](../papers/final-2019.md#q10)

## 从静态数据到数据流 { #sec-1-static-to-stream }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s3 }

![L12 Slide 3](../assets/slides/L12/s003.jpg){ .slide loading=lazy }

输入是 **Unbounded Data**，要求 **Real-time Processing**：算法通常只扫**一遍 (one pass)**，内存只保留小的**摘要 (synopsis)**。

### 数据流的图示 (Data Streams) { #s4 }

![L12 Slide 4](../assets/slides/L12/s004.jpg){ .slide loading=lazy }

**Each point: a transaction**；频繁项题目通常把每个数据点简化为**一个项**，此时 $N$ = 项的总出现次数。

### 传统数据挖掘 vs 数据流挖掘 { #s5 }

![L12 Slide 5](../assets/slides/L12/s005.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What are the differences between traditional data mining and data stream mining?" 按四方面答：*"(1) Data type: traditional data mining handles static data of limited size, while data stream mining handles dynamic data of unlimited size arriving at high speed. (2) Memory: both are limited, but it is more challenging for data streams. (3) Efficiency: traditional mining can be time-consuming, while stream mining must be efficient (real-time). (4) Output: traditional mining gives exact answers, while stream mining usually gives approximate answers."*

### 整个数据流 (Entire Data Streams) { #s6 }

![L12 Slide 6](../assets/slides/L12/s006.jpg){ .slide loading=lazy }

### 滑动窗口 (Sliding Window) { #s7 }

![L12 Slide 7](../assets/slides/L12/s007.jpg){ .slide loading=lazy }

## 数据流上的频繁项问题 { #sec-1-frequent-item-problem }

### 问题定义：数据流上的频繁项 (Frequent Item over Data Streams) { #s10 }

![L12 Slide 10](../assets/slides/L12/s010.jpg){ .slide loading=lazy }

- $N$：流的当前长度；$s$：**支持度阈值**（分数，如 20%）。
- **Problem**：找出所有**频率 $\ge sN$** 的项（频率 = 出现次数，真实频率记 $f_0$）。

### 精确输出 vs 数据流算法的输出 { #s12 }

![L12 Slide 12](../assets/slides/L12/s012.jpg){ .slide loading=lazy }

## 误报、漏报与 ε-deficient synopsis { #sec-1-epsilon-deficient }

### 误报 (False Positive) { #s13 }

![L12 Slide 13](../assets/slides/L12/s013.jpg){ .slide loading=lazy }

!!! tip "考点"
    英文定义：*"A false positive is an item which is classified as a frequent item by the algorithm, but in fact it is infrequent."* *"No false positive" means "all true infrequent items are classified as infrequent items in the algorithm output".*

### 漏报 (False Negative) { #s14 }

![L12 Slide 14](../assets/slides/L12/s014.jpg){ .slide loading=lazy }

- **False Negative（漏报）**：被算法判为 infrequent，实际 frequent。"No false negatives" = *All true frequent items are classified as frequent items in the algorithm output*。
- ε-deficient synopsis 要求**无漏报**（条件 1），对误报只做有限约束（条件 3）。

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

    **考场标准答法（English）**

    - Algorithm 1: false positives: none. False negatives: I2 (I2 is truly frequent but is output as an infrequent item).
    - Algorithm 2: false positives: I3 (I3 is truly infrequent but is output as a frequent item). False negatives: none.
    - Algorithm 3: false positives: I3. False negatives: I2.

### 引入误差参数 ε { #s15 }

![L12 Slide 15](../assets/slides/L12/s015.jpg){ .slide loading=lazy }

误差参数 ε（0~1，用户给定）：估计频率与真实频率最多差 $\varepsilon N$；ε 越小越精确，内存通常越大。

### 估计频率与误差上界 εN { #s16 }
<span id="s17"></span>

![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L12 Slide 16](../assets/slides/L12/s016.jpg){ .slide loading=lazy }
    ![L12 Slide 17](../assets/slides/L12/s017.jpg){ .slide loading=lazy }

$N=20$，$\varepsilon=0.2$，$\varepsilon N=4$：$I_2$ 真实 8、估计 4，$D=4=\varepsilon N$，条件是"$\le$"，仍满足。

### ε-deficient synopsis（ε-亏损摘要）的三个条件 { #s18 }

![L12 Slide 18](../assets/slides/L12/s018.jpg){ .slide loading=lazy }

算法输出满足以下三条即维护了 **ε-deficient synopsis**（$f_0(e)$ 真实频率，$\hat f(e)$ 估计频率；C1 即**无漏报**）：

$$
\begin{aligned}
&\text{C1: } f_0(e)\ge sN\ \Rightarrow\ e \text{ is output as frequent}\\
&\text{C2: } \lvert \hat f(e)-f_0(e)\rvert\le\varepsilon N \text{ for every item } e\\
&\text{C3: } f_0(e)<(s-\varepsilon)N\ \Rightarrow\ e \text{ is output as infrequent}
\end{aligned}
$$

灰色地带 $[(s-\varepsilon)N,\ sN)$ 的误报**允许**（C3 是**严格小于**，恰好等于 $(s-\varepsilon)N$ 的项在灰色地带）；隐含要求 $\varepsilon<s$。

!!! tip "考点"
    1. **英文定义**：*"An algorithm maintains an ε-deficient synopsis if its output satisfies: (1) there is no false negative, i.e., all true frequent items are classified as frequent items; (2) the difference between the estimated frequency and the true frequency is at most εN; (3) all items whose true frequencies are less than (s−ε)N are classified as infrequent items."*
    2. **判定题**：先算 $\varepsilon N$ 与 $(s-\varepsilon)N$，逐条检查；不满足时指出**违反哪一条、哪个项**。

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
    **Step 1 · 算阈值**

    $$
    sN=0.4\times10=4,\qquad \varepsilon N=0.2\times10=2,\qquad (s-\varepsilon)N=(0.4-0.2)\times10=2
    $$

    真正频繁（$\ge sN=4$）：只有 I1（4）；真实频率**严格小于** $(s-\varepsilon)N=2$：只有 I4（1）；I3 = 2 在灰色地带。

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
    "does NOT have" 指出**一个**被违反的条件即可；"has" 要逐一写出三个条件。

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
    真正频繁的只有 I1（4 ≥ 4）；真实频率严格小于 2 的只有 I4（1）。I3 = 2 在灰色地带。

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

输入 $s$、$\varepsilon$ 和**置信参数 $\delta$**。Sticky Sampling 是**随机**算法：以至少 $1-\delta$ 的概率给出 ε-deficient 结果；$\delta$ 越小越可靠，内存越大。

### 采样率 r 的翻倍规律与参数 t { #s21 }

![L12 Slide 21](../assets/slides/L12/s021.jpg){ .slide loading=lazy }

$$
t=\left\lceil \frac{1}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
$$

编号 $1\sim 2t$：$r=1$；$2t+1\sim 4t$：$r=2$；$4t+1\sim 8t$：$r=4$；…

- $\ln$ 为**自然对数**。**还没被记录**的项到来时，以概率 $1/r$ 加入内存。
- 采样率为 $r$（$\ge2$）的段长 $rt$，**期望**新收 $t$ 项，故内存不随 $N$ 增长；且 $N>rt$，故 $\frac{1}{r}>\frac{t}{N}$（证明的关键一步）。

### 例子：s = 0.02，ε = 0.01，δ = 0.1，得 t = 622 { #s22 }

![L12 Slide 22](../assets/slides/L12/s022.jpg){ .slide loading=lazy }

$$
t=\left\lceil \tfrac{1}{0.01}\ln\tfrac{1}{0.02\times0.1}\right\rceil=\lceil 100\ln 500\rceil=\lceil 621.46\rceil=622
$$

编号 1~1244：$r=1$；1245~2488：$r=2$；2489~4976：$r=4$。

### 例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4 { #s23 }

![L12 Slide 23](../assets/slides/L12/s023.jpg){ .slide loading=lazy }

$$
t=\left\lceil \tfrac{1}{0.35}\ln\tfrac{1}{0.5\times0.5}\right\rceil=\left\lceil \tfrac{1.3863}{0.35}\right\rceil=\lceil 3.961\rceil=4
$$

编号 1~8：$r=1$；9~16：$r=2$；17~32：$r=4$。

!!! tip "考点"
    采样率第一次 $1\to r_1=2$ 在读完 $x=2t$ 个数据后，第二次 $\to r_2=4$ 在 $y=4t$ 后（此参数 $x=8$、$y=16$）。**先算完再上取整**；用 $\ln$，不是 $\log_{10}$。

### Sticky Sampling 算法步骤 { #s24 }

![L12 Slide 24](../assets/slides/L12/s024.jpg){ .slide loading=lazy }

1. **S: empty list**，存 $(e,f)$，$f$ 为估计频率。
2. **When data e arrives**：
    - $e$ 已在 S 中：$f$ 加 1；
    - $e$ 不在 S 中：**以概率 $1/r$** 加入 $(e,1)$。
3. **Just after r changes**：对 S 中**每个** $(e,f)$ 反复抛 $P(\text{head})=1/r$ 的硬币直到正面，每次反面 $f$ 减 1；$f$ 减到 0 即删除该条目。
4. **[Output]**：输出所有满足 $f+\varepsilon N\ge sN$ 的项。

- **"Sticky"**：项进入 S 后每次出现都精确计数。抛硬币 = 按新采样率重新抽样，$P(\text{head})=1/r$ 用**改变后的新** $r$。
- 输出门槛降 $\varepsilon N$（因 $f\le f_0$），避免漏报。

!!! tip "考点"
    问 S 的精确内容、抛硬币更新结果、最终输出：条目按题目顺序（通常编号升序）处理，硬币结果按顺序**连续取用**；$f$ 减到 0 立即删除，下一个结果给下一个条目；输出用的 $N$ 是**已读数据个数**。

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
    t=\left\lceil \frac{1}{0.35}\ln\big(0.5^{-1}\times0.5^{-1}\big)\right\rceil=\left\lceil \frac{\ln 4}{0.35}\right\rceil=\lceil 3.9608\rceil = 4
    $$

    官方答案：**t = 4**。

    **(b)(i)** r = 1 持续到第 2t = 8 个数据，所以 **x = 8**。

    **(b)(ii) 读完前 8 个数据时 S 的内容**

    r = 1 时每个新 item 都一定被存，S 里是**精确计数**。

    官方答案：**(I1, 3), (I2, 2), (I3, 1), (I4, 2)**。

    **(b)(iii)(1)** 新采样率 **r1 = 2**。

    **(b)(iii)(2) 抛硬币更新**

    $$
    \begin{aligned}
    &(I_1,3)\xrightarrow{T}(I_1,2)\xrightarrow{H}(I_1,2)\\
    &(I_2,2)\xrightarrow{H}(I_2,2)\\
    &(I_3,1)\xrightarrow{T}(I_3,0)\ \leftarrow\ \text{delete entry}\\
    &(I_4,2)\xrightarrow{T}(I_4,1)\xrightarrow{T}(I_4,0)\ \leftarrow\ \text{delete entry}
    \end{aligned}
    $$

    I3 的 f = 0 后**删除并停止**，下一枚给 I4；剩下的 H, T, H, T, H, H 没有用到。

    官方答案：**S = {(I1, 2), (I2, 2)}**。

    **(b)(iv) 读第 9、10、11 个数据**

    #9 I1 在 S → (I1, 3)；#10 I4（刚被删）第 1 次插入尝试（概率 1/2）**失败**；#11 I5 第 2 次插入尝试**成功** → 加入 (I5, 1)。

    官方答案：**(I1, 3), (I2, 2), (I5, 1)**。

    **(c)(i)(ii)** 第二次变化发生在读完第 4t = 16 个数据之后，所以 **y = 16**，**r2 = 4**。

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

    **考场标准答法（English）**

    (a) $t=\lceil \frac{1}{0.35}\ln 4\rceil=4$. (b)(i) x = 2t = 8. (ii) (I1, 3), (I2, 2), (I3, 1), (I4, 2). (iii)(1) r1 = 2. (2) I1: T then H gives (I1, 2); I2: H gives (I2, 2); I3: T makes f = 0, so the entry is deleted; I4: T, T makes f = 0, so the entry is deleted. Result: (I1, 2), (I2, 2). (iv) I1 is incremented; the insertion of I4 fails; the insertion of I5 succeeds. Result: (I1, 3), (I2, 2), (I5, 1). (c)(i) y = 4t = 16. (ii) r2 = 4. (iii) εN = 5.6 and sN = 8. Since f + εN ≥ sN holds for I1 (10.6) and I2 (9.6) but not for I3 (7.6), the output is {I1, I2}.

!!! warning "易错点"
    - 刚被删除的 I4 再来时是"新 item"，要重新做插入尝试。
    - 输出用的 N 是当前已读长度（16），不是题目列出的 14。

### 分析：正确性与内存 { #s25 }

![L12 Slide 25](../assets/slides/L12/s025.jpg){ .slide loading=lazy }

- 以**至少 $1-\delta$ 的概率**得到 ε-deficient synopsis（非 100%）。
- 内存**平均**至多 $\left\lceil \frac{2}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil$ 个条目，**与 $N$ 无关**（约 $2t$；按公式直接上取整，如 1243 而不是 $2t=1244$）。

!!! info "课堂推导：为什么平均只要约 2t 个条目"
    段长 $2t,2t,4t,8t,\ldots$，$r=1,2,4,8,\ldots$：第 1 段后 $\le 2t$；$r\to2$ 抛硬币后 $\le 2t\times\frac12=t$，第 2 段新收 $\le 2t\times\frac12=t$，共 $\le 2t$；$r\to4$ 后 $\le 2t\times\frac14=\frac t2$，第 3 段新收 $\le 4t\times\frac14=t$，共 $\le\frac32t$；以后同理，始终 $\le 2t$。

!!! tip "考点"
    简答："Sticky Sampling is a **probabilistic** algorithm; it computes an ε-deficient synopsis with probability at least 1−δ, and it occupies at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, which is **independent of N**."

## Lossy Counting 算法 { #sec-1-lossy-counting }

### Lossy Counting 的输入与输出 { #s27 }

![L12 Slide 27](../assets/slides/L12/s027.jpg){ .slide loading=lazy }

输入只有 $s$、$\varepsilon$，**没有 $\delta$**：Lossy Counting 是**确定性**算法，100% 满足 ε-deficient。

### 把数据流切成桶 (Bucket) { #s28 }

![L12 Slide 28](../assets/slides/L12/s028.jpg){ .slide loading=lazy }

$$
w=\left\lceil\frac{1}{\varepsilon}\right\rceil\qquad\qquad b_{\text{current}}=\left\lceil\frac{N}{w}\right\rceil
$$

### Lossy Counting 算法步骤 { #s29 }

![L12 Slide 29](../assets/slides/L12/s029.jpg){ .slide loading=lazy }

1. **D: Empty set**，存 $(e,f,\Delta)$：$f$ = 条目**插入 D 之后**的出现次数；$\Delta$ = $f$ 的最大可能误差（插入前最多漏数几次）。
2. **When data e arrives**：
    - 若 $e$ 已在 D 中：$f$ 加 1；
    - 若 $e$ 不在 D 中：加入 $(e,1,b_{\text{current}}-1)$。
3. **Whenever $N\equiv 0 \bmod w$**（桶边界）：删除所有 $f+\Delta\le b_{\text{current}}$ 的条目。
4. **[Output]**：输出所有满足 $f+\varepsilon N\ge sN$ 的项。

- **$\Delta=b_{\text{current}}-1$**：插入前最多漏数的次数。不变式 $f\le f_0\le f+\Delta$，$\Delta\le b_{\text{current}}-1<\varepsilon N$。
- **输出规则**用 **$f$**（$f+\varepsilon N\ge sN$），不是 $f+\Delta$。

!!! warning "易错点"
    1. 新条目 $\Delta=b_{\text{current}}-1$，$b_{\text{current}}$ 按**包含新数据**的 $N$ 计算（$w=4$ 时第 5 个数据 $\Delta=1$）；被删过的项再出现按**新项**处理。
    2. 删除只在**桶边界**、边界数据计入之后做；条件 "$\le$"，等号也删。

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

    (i) 清理前：(I4, 1, 0), (I1, 1, 0), (I3, 1, 0), (I2, 1, 0)，f + Δ 均为 1。

    (ii) 清理：N = 4，$b_{current}=1$，所有条目的 f + Δ = 1 ≤ 1，**全部删除**，D = ∅。

    **(c) 第 2 个桶（数据 5–8，$b_{current}=2$，新条目 Δ = 1）**

    读入：I2、I1、I4 不在 D → 各加入 (·, 1, 1)；I1 再来 → (I1, 2, 1)。

    (i) 清理前：(I2, 1, 1), (I1, 2, 1), (I4, 1, 1)，f + Δ = 2, 3, 2。

    (ii) 清理：N = 8，$b_{current}=2$。(I2, 1, 1) 和 (I4, 1, 1) 的 f + Δ = 2 ≤ 2，删除；I1 的 3 > 2，保留。D = {(I1, 2, 1)}。

    **(d) 第 3 个桶（数据 9–12，$b_{current}=3$，新条目 Δ = 2）**

    读入：I1 在 D → (I1, 3, 1)；I4、I5、I7 不在 → 各加入 (·, 1, 2)。

    (i) 清理前：(I1, 3, 1), (I4, 1, 2), (I5, 1, 2), (I7, 1, 2)，f + Δ = 4, 3, 3, 3。

    (ii) 清理：N = 12，$b_{current}=3$，删除 f + Δ ≤ 3 的 I4、I5、I7。D = {(I1, 3, 1)}。

    **(e) 输出**（此时 N = 12）

    $$
    \varepsilon N=0.25\times12=3,\qquad sN=0.5\times12=6
    $$

    Consider (I1, 3, 1)：since $f+\varepsilon N\ge sN$（即 3 + 3 ≥ 6），**$I_1$ is the output of the algorithm**。输出 {I1}。

    **考场标准答法（English）**：(a) $w=\lceil 1/\varepsilon\rceil=4$. (b)(i) (I4,1,0), (I1,1,0), (I3,1,0), (I2,1,0). (ii) All entries are removed since f + Δ ≤ $b_{current}$ = 1. (c)(i) (I2,1,1), (I1,2,1), (I4,1,1). (ii) (I2,1,1) and (I4,1,1) are removed since f + Δ ≤ $b_{current}$ = 2, so D = {(I1,2,1)}. (d)(i) (I1,3,1), (I4,1,2), (I5,1,2), (I7,1,2). (ii) D = {(I1,3,1)}. (e) εN = 3 and sN = 6. Since f + εN = 3 + 3 ≥ 6, the output is {I1}.

!!! warning "易错点"
    - 第 2 个桶里重新出现的 I2、I1、I4 是**新条目**，Δ = 1；I1 在第 3 个桶继续累加时 Δ 保持插入时的 1。
    - 删除条件 **≤**（等于也删）；输出用 **f + εN ≥ sN**（I1 正好 6 ≥ 6），不是 f + Δ；N 用已读的 12，不是 14。

### 分析：正确性与内存 { #s30 }

![L12 Slide 30](../assets/slides/L12/s030.jpg){ .slide loading=lazy }

- **一定**（100%）得到 ε-deficient synopsis（由 $f\le f_0\le f+\Delta$、$\Delta<\varepsilon N$）。
- 内存**至多**（最坏情况，非平均）$\left\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\right\rceil$ 个条目，**随 $N$ 对数增长**；$\log$ 为 $\ln$。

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

    **(a)(iv) 第 3 个桶**

    读入过程：I1 → (I1,1,2)；I6 → (I6,1,2)；I2 在 D → (I2,3,1)；I7 → (I7,1,2)；I1 → (I1,2,2)。

    (1) 清理前（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)、(I6, 1, 2)、(I7, 1, 2)

    (2) 清理后（官方）：(I1, 2, 2)、(I2, 3, 1)、(I4, 3, 1)（Remove I6, I7 since f + Δ ≤ 3）

    **(a)(v) 输出（官方）**

    读完 3 个桶，N = 15：

    $$
    \varepsilon N=0.2\times15=3,\qquad sN=0.4\times15=6
    $$

    - Consider (I4, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I4 is the output of the algorithm.
    - Consider (I2, 3, 1)：∵ $f+\varepsilon N\ge sN$（i.e. 3 + 3 ≥ 6）∴ I2 is the output of the algorithm.
    - Consider (I1, 2, 2)：∵ $f+\varepsilon N\lt sN$（i.e. 2 + 3 < 6）∴ I1 is not the output of the algorithm.

    **Output: {I2, I4}**

    **(b) 每个时刻来一个事务（transaction）时的内存**

    官方给了两种理解，都接受：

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
    (v) 中的 N 是 **15**（读完 3 个完整桶），不是 16。

## Sticky Sampling 与 Lossy Counting 的比较 { #sec-1-sticky-vs-lossy }

### 内存比较：N = 10³、10⁶、10⁹ { #s31 }
<span id="s32"></span><span id="s33"></span>

![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 31–33 页原图（逐步展示）"
    ![L12 Slide 31](../assets/slides/L12/s031.jpg){ .slide loading=lazy }
    ![L12 Slide 32](../assets/slides/L12/s032.jpg){ .slide loading=lazy }
    ![L12 Slide 33](../assets/slides/L12/s033.jpg){ .slide loading=lazy }

$s=0.02$，$\varepsilon=0.01$，$\delta=0.1$，只改变 $N$。Sticky（与 $N$ 无关）：$\lceil 200\ln 500\rceil=\lceil 1242.92\rceil=1243$。Lossy（$\lceil 100\ln(\varepsilon N)\rceil$）：$N=10^3$ 时 231，$10^6$ 时 922，$10^9$ 时 1612。

$\log$ 为**自然对数**（$N=10^3$ 时误用 $\log_{10}$ 得 100）。$N$ 不太大时 Lossy 更省内存，$N=10^9$ 时反超 Sticky；但 Lossy 是 100% 保证，Sticky 只有 $1-\delta=90\%$。

!!! tip "考点"
    "What are the differences between Sticky Sampling and Lossy Counting?"（历年作业 HW3 Q1(c)）：

    1. *Sticky Sampling is a probabilistic algorithm (ε-deficient with probability at least 1−δ); Lossy Counting is a deterministic algorithm (ε-deficient with 100% confidence).*
    2. *Memory: Sticky Sampling uses at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, independent of N; Lossy Counting uses at most $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ entries, which grows with N.*
    3. *Inputs: Sticky Sampling needs s, ε, δ; Lossy Counting needs only s, ε.*
    4. *Entries: Sticky Sampling stores (e, f); Lossy Counting stores (e, f, Δ) and cleans D at every bucket boundary.*

    （历年官方答案写 Sticky 的存储 "independent of ε"，按公式应为 **independent of N**，答题写后者。）

## Space-Saving 算法 { #sec-1-space-saving }

### Space-Saving 的输入：s 与 M { #s37 }

![L12 Slide 37](../assets/slides/L12/s037.jpg){ .slide loading=lazy }

输入 $s$ 和**内存参数 $M$**，**没有 $\varepsilon$、$\delta$**：Sticky / Lossy 给定 ε 推内存，Space-Saving **给定内存 M 推误差**（$E\le 1/M$）。

### M 的含义 { #s38 }

![L12 Slide 38](../assets/slides/L12/s038.jpg){ .slide loading=lazy }

$M$ = 内存中**最多能存的条目数**（不是字节）；题目给字节数（Final 2019 Q10）时先换算。

### Space-Saving 算法步骤 { #s39 }

![L12 Slide 39](../assets/slides/L12/s039.jpg){ .slide loading=lazy }

1. **D: Empty set**，存 $(e,f,\Delta)$，含义同 Lossy Counting。
2. $p_e=0$（全局变量）。
3. **When data e arrives**：
    - 若 $e$ 已在 D 中：$f$ 加 1；
    - 若 $e$ 不在 D 中：
        - 若 D 已满（大小 $=M$）：$p_e\leftarrow\min_{e\in D}\{f+\Delta\}$，删除**所有** $f+\Delta\le p_e$ 的条目；
        - （无论满没满）加入 $(e,1,p_e)$。
4. **[Output]**：输出所有满足 $f+\Delta\ge sN$ 的项。

- 不变式 $f\le f_0\le f+\Delta$：D 满时踢掉**上界 $f+\Delta$ 最小**的项；**输出用上界 $f+\Delta$**，不会漏报。
- **$p_e$**：任何**不在 D 中**的项真实频率 $\le p_e$，故新项 $\Delta=p_e$。Final 2019 Q10 称之为 "the greatest possible frequency error"，不在摘要中的项估计频率取 $p_e$。

!!! warning "易错点"
    1. **一次删除所有** $f+\Delta\le p_e$ 的条目；删完 D 不满，之后新项直接加入，不重新算 $p_e$。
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
    **(a) 读完前 10 个数据**（M = 4）

    前 10 个数据只有 4 个 item，D 未满时来新 item，$p_e=0$，Δ 全为 0。

    官方答案（$p_e=0$）：(I4, 3, 0), (I1, 4, 0), (I3, 1, 0), (I2, 2, 0)；f + Δ = 3, 4, 1, 2。

    **(b) 第 11 个数据 I5**

    I5 不在 D 中，且 D 已有 4 个条目（满了）：

    - $p_e\leftarrow\min_{e\in D}(f+\Delta)=\min\{3,4,1,2\}=1$
    - 删除所有 $f+\Delta\le p_e=1$ 的条目，即 (I3, 1, 0)
    - 加入 $(I5,1,p_e)=(I5,1,1)$

    官方答案（$p_e=1$）：(I4, 3, 0), (I1, 4, 0), (I5, 1, 1), (I2, 2, 0)；f + Δ = 3, 4, 2, 2。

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

### 最大误差 E ≤ 1/M { #s40 }

![L12 Slide 40](../assets/slides/L12/s040.jpg){ .slide loading=lazy }

$E$ 为**任何**估计频率中的最大误差（分数 = 误差次数 ÷ $N$）：$E\le\frac{1}{M}$；$E\le\varepsilon$ 时得到 ε-deficient synopsis，故选 $M\ge 1/\varepsilon$（如 $\varepsilon=0.01$ 只需 $M=100$）。

板书例（$N=100$）：$I_1$ 10→8（2/100），$I_2$ 7→7（0/100），$I_3$ 5→4（1/100），…，$I_7$ 25→20（5/100），$E=5/100$。

!!! tip "考点"
    1. 内存给字节时：条目数 = 可用字节 ÷ 每条目字节数，再求 $1/M$（Final 2019 Q10）。
    2. $1/M$ 是对**任何**数据流成立的通用上界，具体数据流误差可能更小（HW3 Q4）。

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
    区分 "on **any** instances"（(a)）和 "on a **single** instance"（(b)(c)，存在一个数据流能取到即可）；误差 = Δ/N，分母是 N = 100,000，不是 M。

### 三个算法总比较 { #s41 }

![L12 Slide 41](../assets/slides/L12/s041.jpg){ .slide loading=lazy }

（$s=0.02$，$\varepsilon=0.01$，$\delta=0.1$，$N=10^9$）

| | ε-deficient synopsis | Memory Consumption |
|---|---|---|
| Sticky Sampling | $1-\delta$ confidence | $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（= 1243） |
| Lossy Counting | 100% confidence | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（= 1612） |
| **Space-Saving** | **100% confidence where $E\le\varepsilon$** | **$M$** |

Space-Saving **确定性**，内存固定为 $M$；达到 $\varepsilon=0.01$ 只需 $M=100$，远少于 1243 和 1612。

!!! tip "考点"
    "What are the differences between Lossy Counting and Space-Saving?"（历年作业 HW3 Q1(d)）：

    1. *Lossy Counting requires an error parameter ε, from which we can deduce the memory storage; Space-Saving requires a memory parameter M, from which we can deduce the error ($E\le 1/M$).*
    2. *Given the same memory, Space-Saving has a smaller error than Lossy Counting.*（$m$ 个条目时 Lossy 的 ε 满足 $\frac{1}{\varepsilon}\ln(\varepsilon N)=m$，$\ln(\varepsilon N)>1$ 时 $\varepsilon>\frac{1}{m}$。）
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

    **(c) Lossy Counting vs Space-Saving**

    官方答案：

    1. Lossy Counting Algorithm requires an error parameter ε which we can deduce the memory storage. Space-Saving Algorithm requires the memory parameter M which we can deduce the error.
    2. Given the same memory (i.e., the max. memory that we can use), Space-Saving Algorithm has smaller error than Lossy Counting Algorithm.

    **(b)(c) 考场标准答法（English）**：写官方的两条，可补一句理由，例如 "Sticky Sampling guarantees an ε-deficient synopsis with probability at least 1 − δ, while Lossy Counting guarantees it with 100% confidence."

!!! warning "易错点"
    - **只有 Sticky Sampling 是 probabilistic**，Lossy Counting 和 Space-Saving 都是 deterministic。
    - union bound 只对**频繁元素**（至多 1/s 个）用，不是对所有元素。

## 滑动窗口上的数据流挖掘 { #sec-1-sliding-window }

### 滑动窗口中的频繁项集挖掘 { #s44 }

![L12 Slide 44](../assets/slides/L12/s044.jpg){ .slide loading=lazy }

在滑动窗口中找**频繁项集**，支持度只数**窗口内**的事务。难点：摘要无法精确减掉过期数据，故按批处理。

### 按批 (batch) 维护滑动窗口 { #s45 }
<span id="s46"></span>

![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图（逐步展示）"
    ![L12 Slide 45](../assets/slides/L12/s045.jpg){ .slide loading=lazy }
    ![L12 Slide 46](../assets/slides/L12/s046.jpg){ .slide loading=lazy }

- 每批 $B_i$ 一个**单独**的摘要；窗口 = **Last 4 batches**，新批到来时整批删除最老批的摘要（窗口只能按整批移动）。
- 查询时把 4 个摘要里同一项的估计频率**相加**，与 $sN$（$N=4B$）比较。

**用 Space-Saving 做每批摘要**（Final 2019 Q10、HW3 Q3）：项 $e$ 在摘要 $X_i$ 里的估计 $h(e,X_i)$：有条目则取 $f+\Delta$，否则取 $X_i.p$（该摘要的 $p_e$）。

$$
g(e)=\sum_{i=1}^{4}h(e,X_i),\qquad \text{output } e \text{ if } g(e)\ge sN,\ N=4B
$$

每批误差次数 $\le\frac{B}{M}$，4 批 $\le\frac{4B}{M}$，除以 $N=4B$ 后分数误差仍是 $\frac{1}{M}$（**不会**变成 $4/M$）。

!!! example "例子：Final 2019 Q10 的计算"
    4096 bytes 平分 4 份，每份 1024 bytes；扣除 $p$ 的 4 bytes 剩 1020 bytes，每个条目 12 bytes，$M=1020/12=85$。最大误差 $\frac{1}{85}\approx 0.011765$。

!!! warning "易错点"
    1. **先扣除 $p$ 占的空间**再除以条目字节数，不要直接用 1024/12；不在摘要里的项估计值取该摘要的 $p_e$，不是 0。
    2. 当前批没读完时需另外的内存（Final 2019 Q10 的 $M_1$）暂存原始数据；查询时刻不在批边界上（HW3 Q3(b)）会额外引入误差。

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

    - 窗口滑动：discard X1；X1 ← X2；X2 ← X3；X3 ← X4；X4 ← SpaceSaving(B_i)（[Final 2019 Q10](../papers/final-2019.md#q10) 写法）。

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

    读了 100.5B 个数据：最近 4B 个 = 第 97 批（$B_1$）较新的 0.5B + 第 98–100 批（$B_2,B_3,B_4$）3B + 第 101 批的前 0.5B（incomplete batch I）。

    官方：The answer of (b)(i) is the same as the answer of (a)(i), but we need to update the output part. Note that the incomplete batch contains all items over data streams instead of the summary.

    - $f(e,B_i)$、$\Delta(e,B_i)$ 定义同 (a)(i)。
    - Let I be the incomplete batch. Let $f(e,I)$ be the exact count of element e in the incomplete batch I.
    - Consider batch $B_1$. For each item e, calculate $Y_e=\min\{f(e,B_1)+\Delta(e,B_1),\ 0.5B\}$.
    - Consider batches $B_2,B_3,B_4,I$. For each item e, calculate

    $$
    f_e=\sum_{i=2}^{4}f(e,B_i)+f(e,I)\qquad\text{and}\qquad\Delta_e=\sum_{i=2}^{4}\Delta(e,B_i)+0
    $$

    - Get a list of items where $f_e+\Delta_e+Y_e\ge sN$, where N = 4B.

    - I 在 buffer 里是原始数据，**精确**；$B_1$ 的摘要分不出哪部分已过期，为不漏报取上界 $f+\Delta$，但窗口内最多只有 0.5B 个，故与 0.5B 取 min，即 $Y_e$。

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

    假设：M = 总内存（bytes），B = batch 大小（buffer 占 B bytes），X.p 占 1 byte，每个条目占 m bytes（官方自设假设，答题时要写明）。

    **考场标准答法（English）**：Allocate B bytes as a buffer for the incoming batch and divide the remaining M − B bytes into 4 equal parts, one Space-Saving summary per recent batch. When a batch is complete, discard the oldest summary and summarize the new batch. For each item, estimate its frequency as $\sum(f+\Delta)$ over the 4 summaries (using X.p when the item is absent) and output it if the estimate ≥ sN with N = 4B. Each summary stores $[\frac{M-B}{4}-1]/m$ entries, so the greatest error in fraction is $\frac{4m}{M-B-4}$. For (b), B₁'s contribution is capped at 0.5B and the incomplete batch is counted exactly, which gives $\frac{3m}{M-B-4}+\frac18$.

## 本章知识点速查 { #summary }

**1. ε-deficient synopsis**：$N$ = 已读数据个数，频繁 ⇔ $f_0\ge sN$。(1) 无漏报；(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$；(3) $f_0<(s-\varepsilon)N$ 的项判为不频繁。灰色地带 $[(s-\varepsilon)N,sN)$ 允许误报。

**2. 公式表**

| 算法 | 关键公式 |
|---|---|
| Sticky Sampling | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$；编号 $1\sim 2t$ 时 $r=1$，$2t+1\sim 4t$ 时 $r=2$，$4t+1\sim 8t$ 时 $r=4$，… |
| Lossy Counting | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$ |
| Space-Saving | $E\le\frac{1}{M}$；$E\le\varepsilon$ 时 ε-deficient |
| 按批滑动窗口 | $g(e)=\sum_{i=1}^{4}h(e,X_i)\ge sN$，$N=4B$；Space-Saving 摘要下误差仍 $\le\frac{1}{M}$ |

**3. 三算法对比**

| | Sticky Sampling | Lossy Counting | Space-Saving |
|---|---|---|---|
| 输入 | $s,\varepsilon,\delta$ | $s,\varepsilon$ | $s,M$ |
| 类型 | 随机 (probabilistic) | 确定 (deterministic) | 确定 (deterministic) |
| 条目 | $(e,f)$ | $(e,f,\Delta)$ | $(e,f,\Delta)$ |
| 估计值 | $f$（下界） | $f$（下界），$f+\Delta$ 为上界 | $f+\Delta$（上界） |
| 输出规则 | $f+\varepsilon N\ge sN$ | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
| ε-deficient | 概率 $\ge 1-\delta$ | 100% | 100%（当 $E\le\varepsilon$） |
| 内存 | 平均 $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，与 $N$ 无关 | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（ln），随 $N$ 增长 | 固定 $M$ |
| 误差 | $\le\varepsilon N$（以 $1-\delta$ 概率） | $\le\varepsilon N$ | $\le N/M$ |

**4. 关键英文定义**

- *False negative: an item which is classified as an infrequent item by the algorithm, but in fact it is frequent.*

**5. 常见陷阱**

1. 对数用**自然对数**；$t$、$w$、内存公式**算完再上取整**。
2. 输出时的 $N$ 是**已读个数**，不是题目列出的数据总数；条件 3 是严格 "<"。
3. Sticky Sampling 的内存"与 $N$ 无关"，不是"与 ε 无关"。
