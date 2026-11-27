# L13 · 数据流 (Data Stream)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 13 · `13-dataStream.ppt` · 共 46 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q10 · Space-Saving 复用于 4 批滑动窗口：最大相对误差 1/85 = 0.011765（M2=4096）](../papers/final-2019.md#q10)；[历年 Final 2019 Q10（版本2） · Space-Saving 滑动窗口版本 2（M2=8176）：1/170 = 0.005882](../papers/final-2019.md#q10-v2)
    - **本章作业 / 课堂练习（10 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.9 Q1 · 找出假阳性与假阴性](#EX26-4Nov-2)；[2026 课堂练习 Ex.9 Q2 · 判断是否为 ε-deficient synopsis](#EX26-4Nov-3)；[历年作业 HW3 Q1(a) · 另一组数据的 ε-deficient synopsis 判断](#PHW3-Q1)；[2026 课堂练习 Ex.9 Q3 · Sticky Sampling 手算全过程](#EX26-4Nov-4)；[2026 课堂练习 Ex.10 Q1 · Lossy Counting 手算全过程](#EX26-6Nov-1)；[历年作业 HW3 Q2 · Lossy Counting 手算与“事务流”的内存界](#PHW3-Q2)；[2026 课堂练习 Ex.10 Q2 · Space-Saving 手算全过程](#EX26-6Nov-2)；[历年作业 HW3 Q4 · Space-Saving 误差的最大值与最小值](#PHW3-Q4)；[2026 HW3 Q2 · Sticky Sampling 的 ε-deficient 证明与三算法比较](#HW26-3-Q2)；[2026 HW3 Q3 · 用 Space-Saving 做批量滑动窗口频繁项](#HW26-3-Q3)

## 本章导学 { #intro }

**这一章解决什么问题？** 前面各章（关联规则、聚类、分类）都默认数据是**静态的 (static)**：整个数据库放在那里不动，算法想扫几遍就扫几遍（Apriori 每一层扫一遍，FP-growth 扫两遍）。现实中有很多数据是**源源不断到来的数据流 (data stream)**，例如超市收银流水、网络数据包、传感器读数、网页点击日志。这类数据**没有尽头 (unbounded)**，**到达得很快 (high speed)**，内存不可能把它们全部存下来。算法一般只能边来边处理，每个数据看一眼就过去，同时还要**实时 (real-time)** 给出结果。本章研究在这种条件下怎样挖掘**频繁项 (frequent items)**：

1. **先把问题讲清楚**：频率 $\ge sN$ 的项是频繁项。内存有限，所以只能给**近似答案 (approximate answer)**。"近似"的好坏用**误报 (false positive)/漏报 (false negative)** 和 **ε-deficient synopsis（ε-亏损摘要）** 的三个条件来衡量。
2. **整个数据流 (entire data stream) 上的三个频繁项算法**：
    - **Sticky Sampling**：随机算法，输入 $s,\varepsilon,\delta$。它以至少 $1-\delta$ 的概率满足 ε-deficient，平均内存与流长 $N$ 无关。
    - **Lossy Counting**：确定性算法，输入 $s,\varepsilon$。它 100% 满足 ε-deficient，内存随 $N$ 按对数增长。
    - **Space-Saving**：确定性算法，输入 $s,M$。内存固定为 $M$ 个 entry，最大误差 $E\le 1/M$。
3. **滑动窗口 (sliding window)**：只关心最近一段数据。做法是按批 (batch) 存摘要，旧的批整批过期、整批删除。

**在数据挖掘里的位置**：数据挖掘的三大任务（关联、聚类、分类）都有对应的"数据流版本"。本章 L13 只讲**关联**这一支，而且主要讲最简单的情形：**单个项 (item) 的频繁性**，到滑动窗口部分才提到项集 (itemset)。数据流上的聚类与分类（如 Hoeffding tree）在 [L14](L14-other-data-stream.md) 讲。支持度、频繁项集等基本概念来自 [L02](L02-association-rules.md)。（补充：本章三个算法分别出自 Manku & Motwani 2002（Sticky Sampling、Lossy Counting）和 Metwally 等 2005（Space-Saving），课件版本在细节上与原论文略有不同，下文会指出。）

**学习路线**（按课件页码）：

| 小节 | 课件页 | 内容 |
|---|---|---|
| 从静态数据到数据流 | 1–8 | 静态挖掘 vs 数据流挖掘；数据流的特点（无界、高速、内存有限、需高效、近似输出）；整个数据流 vs 滑动窗口 |
| 问题定义 | 9–12 | 数据流上的频繁项：频率 $\ge sN$；精确输出 vs 算法输出 |
| 近似的度量 | 13–18 | 误报 / 漏报；误差参数 ε；估计频率与误差 $\le\varepsilon N$；ε-deficient synopsis 的三个条件 |
| Sticky Sampling | 19–25 | 输入 $s,\varepsilon,\delta$；$t$ 与采样率 $r$ 的翻倍表；算法四步（含抛硬币）；正确性与内存 |
| Lossy Counting | 26–30 | 输入 $s,\varepsilon$；桶宽 $w=\lceil 1/\varepsilon\rceil$；entry $(e,f,\Delta)$；桶边界删除规则；正确性与内存 |
| 两算法比较 | 31–33 | $N=10^3,10^6,10^9$ 时的内存：1243 vs 231 / 922 / 1612 |
| Space-Saving | 34–41 | 输入 $s,M$；$p_e$ 与"删最小、插新项"；$E\le 1/M$；三算法总比较 |
| 滑动窗口 | 42–46 | 滑动窗口上的频繁项集；按批存储、整批删除 |

**需要的前置知识**（零基础不用怕，第一次用到时都会就地补课）：

| 前置知识 | 用在哪里 | 补课位置 |
|---|---|---|
| 项、事务、频率、支持度阈值（分数形式） | 问题定义 | [Slide 4](#s4)、[Slide 10](#s10) |
| 混淆矩阵、误报 / 漏报 | 衡量近似答案 | [Slide 13](#s13) |
| 上取整 $\lceil x\rceil$、自然对数 $\ln$、负指数 | $t$、$w$、内存公式 | [Slide 21](#s21) |
| 概率、按概率抽样、"掷到正面为止" | Sticky Sampling | [Slide 24](#s24) |
| 期望（平均）、几何级数、$1-x\le e^{-x}$、并集界 | Sticky Sampling 的分析 | [Slide 25](#s25) |
| 取模 $\bmod$ | Lossy Counting 的桶边界 | [Slide 29](#s29) |
| $\log$ 与 $\ln$ 的区别 | 内存公式的数值验证 | [Slides 31–33](#s31) |

**考试重要程度：★★★★☆（高）。** 本章的题型很固定：

- **历年 Final**：2019 Q10（20 分）考 Space-Saving 加"按批滑动窗口"，要求算最大误差（答案 1/85）。我们手头的 2020、2022 Final 没有本章的题（2022 Q8b 的 Hoeffding tree 属于 L14）。
- **2026 HW3**：Q2（20 分）证明 Sticky Sampling 以 $\ge 1-\delta$ 的概率是 ε-deficient，并比较三个算法；Q3（20 分）考按批滑动窗口加 Space-Saving。
- **历年作业 HW3 Q1–Q4、历年课堂练习 EX09 / EX10**：判断误报漏报、判定 ε-deficient、手算 Sticky Sampling / Lossy Counting / Space-Saving 每一步的存储内容和最终输出。

所以本章要做到三点：**定义要会用英文写**，**三个算法要会一步一步手算**，**几个公式（$t$、$w$、内存、$E\le 1/M$）要会代数**。

## 从静态数据到数据流 { #sec-1-static-to-stream }

### Slide 1 · 标题页：数据流 (Data Stream) { #s1 }

![L13 Slide 1](../assets/slides/L13/s001.jpg){ .slide loading=lazy }

标题页：COMP5331 第 13 讲 **Data Stream（数据流）**，由 Raymond Wong 准备并讲授。本讲把前面学过的频繁模式挖掘搬到"数据不停到来、存不下"的场景里。

### Slide 2 · 静态数据上的数据挖掘 (Data Mining over Static Data) { #s2 }

![L13 Slide 2](../assets/slides/L13/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：列出课程前半部分学过的三类数据挖掘任务：

1. **Association（关联）**：找频繁项集、关联规则（L02、L03）；
2. **Clustering（聚类）**：把相似的对象分到同一组（L04–L07）；
3. **Classification（分类）**：根据已标注数据学一个模型，预测新数据的类别（L08–L11）。

下面的流程图是：**Static Data**（圆柱形的数据库）→ 计算机 → **Output (Data Mining Results)**（挖掘结果）。

**为什么要先说这一页**：它强调前面所有算法的共同前提是**数据是静态的**。数据集大小有限，整个放在数据库里，算法可以反复读取。例如 Apriori 要扫描数据库 $k$ 遍，FP-growth 要扫两遍。下一页会把这个前提换掉。

### Slide 3 · 数据流上的数据挖掘 (Data Mining over Data Streams) { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：任务还是那三类（Association / Clustering / Classification），但输入换成了数据流。图左边是一排小圆点，前面有省略号"…"，外面圈着虚线椭圆，标注 **Unbounded Data（无界数据）**：数据一个接一个地来，没有尽头。中间的计算机旁有气泡 **Real-time Processing（实时处理）**，右边仍然输出 Data Mining Results。

**和上一页的区别**（这是本章的出发点）：

- **无界**：数据总量没有上限，不可能先全部存下来再挖掘。
- **实时**：数据边到达边处理，结果要随时可用，不能等"数据收集完"（它永远收集不完）。
- 由此可知，算法通常**只能把每个数据看一遍 (one pass)**，内存里只保留一份很小的**统计摘要 (synopsis/summary)**。

（补充：常见的数据流例子有股票行情、网络流量监控、传感器网络、搜索/点击日志。）

### Slide 4 · 数据流的图示 (Data Streams) { #s4 }

![L13 Slide 4](../assets/slides/L13/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：一排 12 个绿色小圆点，下面标着编号 1, 2, …。气泡说明 **Each point: a transaction（每个点是一条事务）**。下方两个箭头说明方向：往左是 **Less recent（较早）**，往右是 **More recent（较新）**。也就是说，数据按到达顺序从左往右排，最右边是刚到的数据。

!!! note "前置知识：项 (item) 与事务 (transaction)"
    - **项 (item)**：一个商品或一个符号，例如 $I_1$、$a$。
    - **事务 (transaction)**：一次购物买下的若干项，例如 $t_1=\{I_1,I_2\}$。详见 [L02](L02-association-rules.md)。
    - 本章前半部分（Slides 9–41）讲**频繁项 (frequent item)**，课堂练习和考试题通常把每个数据点简化为**一个项**，例如 "I4, I1, I3, I2, …"。这时"流的长度 $N$"等于"项出现的总次数"，这也是 [Slide 18](#s18) 写 "current length of the stream (or total no. of occurrences of items)" 的原因。

### Slide 5 · 传统数据挖掘 vs 数据流挖掘 { #s5 }

![L13 Slide 5](../assets/slides/L13/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：一张对比表，本章后面还会反复出现（[Slide 11](#s11)、[Slide 15](#s15)）。

| | Traditional Data Mining（传统数据挖掘） | Data Stream Mining（数据流挖掘） |
|---|---|---|
| **Data Type（数据类型）** | Static Data of Limited Size（大小有限的静态数据） | Dynamic Data of **Unlimited** Size (which arrives at **high speed**)（大小无限的动态数据，而且高速到达） |
| **Memory（内存）** | Limited（有限） | Limited → More challenging（同样有限，但更难） |
| **Efficiency（效率）** | Time-Consuming（可以很耗时） | Efficient（必须高效） |
| **Output（输出）** | Exact Answer（精确答案） | Approximate (or Exact) Answer（近似答案，有时也能精确） |

**逐行解释**：

- **数据类型**：静态数据大小固定；数据流是动态的，大小无限（红字 Unlimited），而且到得很快（红字 high speed）。
- **内存**：两种情况内存都有限。但静态数据可以放在磁盘上、反复读；数据流过去就没了，"无限的数据 ÷ 有限的内存"使问题**更有挑战性**。
- **效率**：传统挖掘可以慢慢算（跑几个小时也行）；数据流挖掘必须**跟得上数据到达的速度**，否则数据会堆积，所以每个数据的处理必须很快。
- **输出**：传统挖掘能给精确答案；数据流挖掘一般只能给**近似答案**。原因在于内存装不下每个项的精确计数，详见 [Slide 11](#s11)。

!!! tip "考点"
    简答题 "What are the differences between traditional data mining and data stream mining?" 可以按这四行回答：*"(1) Data type: traditional data mining handles static data of limited size, while data stream mining handles dynamic data of unlimited size arriving at high speed. (2) Memory: both are limited, but it is more challenging for data streams. (3) Efficiency: traditional mining can be time-consuming, while stream mining must be efficient (real-time). (4) Output: traditional mining gives exact answers, while stream mining usually gives approximate answers."*

### Slide 6 · 整个数据流 (Entire Data Streams) { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：还是那排数据点（Each point: a transaction；左边较早，右边较新）。下方一个大括号**从第 1 个点一直括到最新的点**，气泡写着：**Obtain the data mining results from all data points read so far**（根据**到目前为止读到的所有数据**求挖掘结果，"all" 是蓝色粗体）。

**含义**：这是第一种设定，叫**整个数据流 (entire data stream)**。结果反映从流开始到现在的全部历史。随着数据不断到来，"到目前为止的长度" $N$ 一直增大。（补充：文献里也称 landmark model，"从某个起点到现在"。）本章 Slides 9–41 都在这种设定下讨论。

### Slide 7 · 滑动窗口 (Sliding Window) { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：同样的数据点，但大括号**只括住右边最近的一段**（从中间某处到最新的点）。气泡写着：**Obtain the data mining results over a sliding window**（只在一个**滑动窗口**内求挖掘结果）。

**含义**：这是第二种设定，叫**滑动窗口 (sliding window)**。只看最近的 $W$ 个数据（或最近一段时间）。新数据进来，窗口向右滑，最老的数据滑出窗口、不再参与计算。

**为什么需要它**：很多应用只关心"最近"的情况，例如"最近一小时的热门商品""最近 10 分钟的异常流量"。很久以前的数据可能已经过时。

!!! warning "易错点"
    这一页的标题仍然写着 "Entire Data Streams"，这是课件复制上一页时没改标题。页面内容讲的其实是**滑动窗口**。答题时不要被标题误导：entire data stream 用"所有已读数据"，sliding window 只用"窗口内的最近数据"。

### Slide 8 · 两种设定：本章路线图 { #s8 }

![L13 Slide 8](../assets/slides/L13/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：本章分两大部分：

- **Entire Data Streams**（整个数据流，被黄色虚线圈出，表示接下来先讲它，对应 Slides 9–41）；
- **Data Streams with Sliding Window**（带滑动窗口的数据流，对应 Slides 42–46）。

## 数据流上的频繁项问题 { #sec-1-frequent-item-problem }

### Slide 9 · 整个数据流上的三类任务：先讲关联 { #s9 }

![L13 Slide 9](../assets/slides/L13/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：在 Entire Data Streams 下列出三类任务 Association、Clustering、Classification。**Association** 被圈出，气泡写着 **Frequent pattern/item**，其中 "item" 又被单独圈了出来。

**含义**：本章在整个数据流上只讲关联挖掘中最基本的一种：找**频繁项 (frequent item)**，即**单个项**的频繁性，不讲多个项组成的项集。原因是单个项已经足够展示数据流算法的核心困难（存不下所有计数），算法也容易手算。数据流上的聚类和分类留到 [L14](L14-other-data-stream.md)。

### Slide 10 · 问题定义：数据流上的频繁项 (Frequent Item over Data Streams) { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 设 $N$ 为数据流的长度（到目前为止读到了多少个数据）。
- 设 $s$ 为**支持度阈值 (support threshold)**，用**分数**表示（例如 20%）。
- **Problem**：找出所有**频率 (frequency) $\ge sN$** 的项。

右下角的图仍是一排数据点，下面的大括号括住全部数据，表示整个数据流。

!!! note "前置知识：频率、分数形式的阈值与 $sN$"
    - 某个项的**频率 (frequency)**：它在流中**出现的次数**（计数）。课件也叫 true frequency（真实频率），本站记作 $f_0$。
    - L02 里阈值常写成"个数"（如支持度 ≥ 3）。这里阈值写成**分数** $s$，乘以当前长度 $N$ 才得到计数门槛 $sN$。
    - 例：$N=1000$，$s=20\%$，则 $sN=200$，出现至少 200 次的项才算频繁。
    - 注意 $N$ 随时间增长，门槛 $sN$ 也跟着增长。一个项现在频繁，以后不一定还频繁。

!!! example "例子 / 手算演示"
    流 a, b, a, c, a，此时 $N=5$。取 $s=0.4$，则 $sN=0.4\times 5=2$。
    频率：a = 3，b = 1，c = 1。所以 a 是频繁项（$3\ge 2$），b、c 不频繁。
    如果再来一个 b（$N=6$），则 $sN=2.4$，b 的频率是 2 < 2.4，仍然不频繁。

**为什么不能直接精确计数？** 最直接的办法是给每个出现过的项开一个计数器。但数据流里不同项的个数可能极大（例如所有 IP 地址、所有网址），内存不够每个项一个计数器，这就是"内存有限"带来的根本困难。下一页因此转向近似答案。

### Slide 11 · 输出只能是近似的 (Approximate Answer) { #s11 }

![L13 Slide 11](../assets/slides/L13/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：与 [Slide 5](#s5) 是同一张表，这次用黄色虚线圈出 Data Stream Mining 一列 Output 行的 **"Approximate"**。

**含义**：数据流上的频繁项挖掘接受**近似答案**，以此换取小内存和高速度。接下来几页回答两个问题：近似会犯哪些错误（[Slides 13–14](#s13)），以及怎样量化"近似得有多好"（[Slides 15–18](#s15)）。

### Slide 12 · 精确输出 vs 数据流算法的输出 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：上下两条流水线对比。

- **上面（静态数据）**：Static Data → 计算机 → Output。气泡里的结果是 **Frequent item: $I_1$；Infrequent item: $I_2$、$I_3$**。静态数据可以精确计数，这就是**正确答案**。
- **下面（无界数据流）**：Unbounded Data → 计算机 → Output。气泡里的结果是 **Frequent item: $I_1$、$I_3$；Infrequent item: $I_2$**。

**对比**：两边对 $I_1$、$I_2$ 的判断一样，但 $I_3$ 实际上不频繁，数据流算法却把它当成了频繁项。这就是近似带来的错误，下一页给它起名字：误报 (false positive)。

## 误报、漏报与 ε-deficient synopsis { #sec-1-epsilon-deficient }

### Slide 13 · 误报 (False Positive) { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 例子（与 [Slide 12](#s12) 相同）：
    - **Expected Output（正确输出）**：Frequent item: $I_1$；Infrequent item: $I_2$、$I_3$。
    - **Algorithm Output（算法输出）**：Frequent item: $I_1$、$I_3$；Infrequent item: $I_2$。
- **False Positive（误报）** 的定义：该项**被算法判为 frequent**（红字 classified，橙字 frequent），但**实际上 infrequent**。
- 问："Which item is one of the false positives?" 答：**$I_3$**。"More?" 答："No."（没有别的了）。所以 **No. of false positives = 1**。
- 绿框：如果我们说 "The algorithm has no false positives"（算法没有误报），意思是（蓝色气泡）**All true infrequent items are classified as infrequent items in the algorithm output**：所有真正不频繁的项在算法输出里都被判为不频繁。

!!! note "前置知识：混淆矩阵 (confusion matrix)、误报与漏报"
    把每个项按"真实情况"和"算法判断"两个维度分类，得到 2×2 的表：

    | | 算法判为 frequent | 算法判为 infrequent |
    |---|---|---|
    | **真实 frequent** | 判对（true positive） | **漏报 false negative** |
    | **真实 infrequent** | **误报 false positive** | 判对（true negative） |

    "positive/negative" 指算法的判断（判为 frequent 叫 positive），"true/false" 指这个判断对不对。所以 false positive 是"判成 frequent，但判错了"。

**逐项核对**：$I_1$ 真频繁、判频繁，正确。$I_2$ 真不频繁、判不频繁，正确。$I_3$ 真不频繁、判频繁，**误报**。共 1 个误报，0 个漏报。

!!! tip "考点"
    历年课堂练习 EX09 Q1 给出"理想算法"和几个算法的输出，要求列出每个算法的所有误报和漏报。方法就是逐项对照上面的 2×2 表。英文定义：*"A false positive is an item which is classified as a frequent item by the algorithm, but in fact it is infrequent."* *"No false positive" means "all true infrequent items are classified as infrequent items in the algorithm output".*

### Slide 14 · 漏报 (False Negative) { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

**这一页在说什么**：换了一个例子：

- **Expected Output**：Frequent item: $I_1$、$I_3$；Infrequent item: $I_2$。
- **Algorithm Output**：Frequent item: $I_1$；Infrequent item: $I_2$、$I_3$。
- **False Negative（漏报）** 的定义：该项**被算法判为 infrequent**，但**实际上 frequent**。
- "Which item is one of the false negatives?" 答：**$I_3$**；"More?" 答 "No."。所以 **No. of false negatives = 1**，**No. of false positives = 0**（没有任何真不频繁的项被判成频繁）。
- 绿框："The algorithm has no false negatives" 的意思是 **All true frequent items are classified as frequent items in the algorithm output**：所有真正频繁的项都被判为频繁。

**逐项核对**：$I_1$ 真频繁、判频繁，正确。$I_2$ 真不频繁、判不频繁，正确。$I_3$ 真频繁、判不频繁，**漏报**。

!!! example "例子 / 自测（本站自拟）"
    正确答案：frequent = {A, B}，infrequent = {C, D}。某算法输出 frequent = {B, C}，infrequent = {A, D}。

    - 误报：C（真不频繁，被判频繁）；
    - 漏报：A（真频繁，被判不频繁）；
    - 误报数 = 1，漏报数 = 1。

!!! info "直观理解：为什么后面的算法都保证无漏报，却允许误报？"
    挖频繁项的目的是"别漏掉重要的东西"。多报几个可以事后再人工核查；漏掉一个真正的热门项，用户根本不会知道。所以后面的 ε-deficient synopsis 把"**没有漏报**"作为硬性条件（条件 1），对误报只做有限的约束（条件 3）。


### ✍️ 练习 · 2026 课堂练习 Ex.9 Q1 · 找出假阳性与假阴性 { #EX26-4Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q1（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 13](#s13)、[Slide 14](#s14)

历年同题：历年课堂练习 EX09 Q1（Fall 2019，题目与答案完全相同）。

!!! question "题目（原文）"
    *（2026 年的练习纸没有收进笔记，题面取自同一练习的 Fall 2019 版本；老师 2026 年课上写的答案与之逐项一致。）*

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
    **思路**：Ideal Algorithm 的输出就是“标准答案”，即真实情况：真正频繁的是 I1、I2，真正不频繁的是 I3、I4。把每个算法的输出逐个 item 和它对比：

    - 算法说 frequent，真实却是 infrequent → **false positive**；
    - 算法说 infrequent，真实却是 frequent → **false negative**。

    **Step 1 · 写出真实标签（来自 Ideal Algorithm）**

    | Item | I1 | I2 | I3 | I4 |
    |---|---|---|---|---|
    | 真实情况 | 频繁 | 频繁 | 不频繁 | 不频繁 |

    **Step 2 · 逐个算法、逐个 item 对比**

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
    - 判断标准永远是 **Ideal Algorithm（真实答案）**，不要拿别的算法的输出互相比。
    - 某一类“没有”时要明确写 none（或 “/”），不要空着不写。
    - 预告 [Slide 18](#s18)：ε-deficient synopsis 的 Condition 1 要求**没有 false negative**，但允许 false positive。所以本题的 Alg. 1、Alg. 3 有 false negative，一定不可能是 ε-deficient synopsis。

### Slide 15 · 引入误差参数 ε { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：又是 [Slide 5](#s5) 的对比表，"Approximate" 仍被圈出。新增的气泡说：**We need to introduce an input error parameter ε**（需要引入一个输入的误差参数 ε）。

**为什么**："近似"这个词太含糊，必须说清楚允许错多少。ε 由用户事先给定，是一个 0 到 1 之间的小数。它规定估计出的频率与真实频率最多可以差 $\varepsilon N$（下两页具体说明）。ε 越小越精确，但算法通常要用更多内存。

### Slides 16–17 · 估计频率与误差上界 εN { #s16 }
<span id="s17"></span>

![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }

**第 16 页**：与 [Slide 12](#s12) 内容完全相同（静态输出 $I_1$ 频繁，$I_2$、$I_3$ 不频繁；数据流输出 $I_1$、$I_3$ 频繁，$I_2$ 不频繁），只是项目符号排版略有不同。它作为第 17 页动画的底图。

**第 17 页**在第 16 页上叠加了几样东西：

- 静态一侧的气泡：**Store the statistics of all items**（存下所有项的统计量）：$I_1$: 10，$I_2$: 8，$I_3$: 12。静态数据可以精确计数，这是**真实频率**。
- 数据流一侧的气泡：**Estimate the statistics of all items**（只能估计）：$I_1$: 10，$I_2$: 4，$I_3$: 10。这是**估计频率**。
- 右上角的参数：**N: total no. of occurrences of items**（项的总出现次数），**N = 20**，**ε = 0.2**，所以 **εN = 4**。
- 中间的表：

| Item | True Frequency | Estimated Frequency | Diff. D | $D\le\varepsilon N$ ? |
|---|---|---|---|---|
| $I_1$ | 10 | 10 | 0 | Yes |
| $I_2$ | 8 | 4 | 4 | Yes |
| $I_3$ | 12 | 10 | 2 | Yes |

**逐行手算**：$\varepsilon N=0.2\times 20=4$。

- $I_1$：$D=10-10=0\le 4$，Yes；
- $I_2$：$D=8-4=4\le 4$，Yes（**恰好等于** $\varepsilon N$，因为条件是"$\le$"，所以仍满足）；
- $I_3$：$D=12-10=2\le 4$，Yes。

结论：三个项的估计误差都不超过 $\varepsilon N$，这个估计合格。这正是 [Slide 18](#s18) 条件 2 的意思。

!!! warning "易错点：课件这一页的数字不自洽"
    1. 课件写 "N: total no. of occurrences of items, N = 20"，但三个项的真实频率加起来是 $10+8+12=30$，按定义 $N$ 应为 30。若按 $N=30$ 算，$\varepsilon N=0.2\times 30=6$，三个差值 0、4、2 也都 $\le 6$，结论仍然全是 Yes。
    2. 这页的数字只用来演示"误差 $\le\varepsilon N$"，和底图里"$I_1$ 频繁、$I_3$ 不频繁"的分类对不上（$I_3$ 真实频率 12 比 $I_1$ 的 10 还高，不可能 $I_1$ 频繁而 $I_3$ 不频繁）。不要把两部分硬凑成一个例子。

    考试时 $N$ 一律按题目给的数或按定义（已读数据的个数）计算。

!!! info "直观理解：为什么估计值都偏小？"
    表里估计频率都 $\le$ 真实频率。这不是巧合：后面的 Sticky Sampling 和 Lossy Counting 都只会**少数**（漏掉一些出现次数），不会多数。所以它们的估计值是真实频率的**下界**，误差 $D=f_0-f$ 总是 $\ge 0$。Space-Saving 则用 $f+\Delta$ 作为**上界**来估计（[Slide 39](#s39)）。

### Slide 18 · ε-deficient synopsis（ε-亏损摘要）的三个条件 { #s18 }

![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }

**这一页在说什么**（本章最核心的定义，必须能用英文默写）：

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

**三个条件合起来的图像**：按真实频率把所有项排在一条数轴上。

```text
真实频率 f0:  0 ────────────── (s-ε)N ──────────────── sN ──────────────→
             [  必须判为 infrequent  ][ 灰色地带：怎么判都行 ][ 必须判为 frequent ]
                    (条件 3)              (允许误报)               (条件 1)
```

- 真实频率 $\ge sN$ 的项一定要报出来（不许漏报）；
- 真实频率 $<(s-\varepsilon)N$ 的项一定不能报（误报不能太离谱）；
- 中间 $[(s-\varepsilon)N,\ sN)$ 的灰色地带，报也行、不报也行。这里的误报是**允许的**。
- "deficient（亏损）"指的是：允许每个计数"亏"掉最多 $\varepsilon N$。

隐含要求 $\varepsilon<s$，否则 $(s-\varepsilon)N\le 0$，条件 3 就失去意义。实际常取 ε 远小于 s（如 $s=0.02$、$\varepsilon=0.01$，或 ε 取 s 的十分之一左右）。

!!! example "例子 / 手算演示（本站自拟）"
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

    这正是 Sticky Sampling 和 Lossy Counting 的输出规则 $f+\varepsilon N\ge sN$（[Slide 24](#s24)、[Slide 29](#s29)）。把门槛降低 $\varepsilon N$，就是为了补偿"少数"的那部分。

!!! tip "考点"
    1. **英文定义**：*"An algorithm maintains an ε-deficient synopsis if its output satisfies: (1) there is no false negative, i.e., all true frequent items are classified as frequent items; (2) the difference between the estimated frequency and the true frequency is at most εN; (3) all items whose true frequencies are less than (s−ε)N are classified as infrequent items."*
    2. **判定题**（历年课堂练习 EX09 Q2、历年作业 HW3 Q1(a)）：给出 $N,s,\varepsilon$、各算法的估计频率和输出，问哪个算法是 ε-deficient、为什么。标准步骤：先算 $\varepsilon N$ 与 $(s-\varepsilon)N$，再逐条检查三个条件；不满足时指出**违反了哪一条、哪个项**。
    3. 条件 3 是**严格小于** $(s-\varepsilon)N$。真实频率恰好等于 $(s-\varepsilon)N$ 的项属于灰色地带，怎么判都行。


### ✍️ 练习 · 2026 课堂练习 Ex.9 Q2 · 判断是否为 ε-deficient synopsis { #EX26-4Nov-3 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q2（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 17](#s17)、[Slide 18](#s18)

历年同题：历年课堂练习 EX09 Q2（Fall 2019，答案相同；2026 版老师在每条理由旁用红字标出了对应的 Condition 编号）。

!!! question "题目（原文）"
    *（题面取自同一练习的 Fall 2019 版本；2026 答案中的 εN = 2、(s−ε)N = 2 以及 I1 的 7 − 4 都与之吻合。）*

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
    **思路**：先算出三个阈值，再对每个算法逐条检查 [Slide 18](#s18) 的三个条件。只要有一条不满足，就“does NOT have”；三条全满足才“has”。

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

    （Alg. 2 把 I2、I3 报成 frequent，它们其实不频繁，是 false positive；但 I2 = 3、I3 = 2 都不小于 2，处在灰色地带，所以是被允许的。）

    **最终答案（老师 2026 年课上的答案，忠实转录）**

    $\varepsilon N=2$，$(s-\varepsilon)N=2$。

    - **Alg. 1** does NOT have an ε-deficient synopsis.（红字：Cond. 2 is violated）The difference between the estimated frequency and the true frequency of $I_1$ = 7 − 4 = 3, which is greater than εN.
    - **Alg. 2** has an ε-deficient synopsis.
        - （Cond. 1）no false negative;
        - （Cond. 2）the difference between the estimated frequency and the true frequency of each item ≤ εN (i.e., the differences for $I_1, I_2, I_3$ and $I_4$ are 2, 1, 1, 0, respectively);
        - （Cond. 3）all items whose true frequencies are less than $(s-\varepsilon)N$ (i.e., $I_4$) are classified as infrequent items in the algorithm output.
    - **Alg. 3** does NOT have an ε-deficient synopsis.（红字：Cond. 3 is violated）The item whose true frequency is less than $(s-\varepsilon)N$ (i.e., $I_4$) is NOT classified as an infrequent item in the algorithm output.

    **考场标准答法（English）**：先写 “εN = 2 and (s − ε)N = 2”，然后每个算法写一句结论 + 指出违反（或满足）的是哪一个条件，并给出具体数字（如 “7 − 4 = 3 > εN”）。

!!! warning "易错点"
    - Condition 3 是 **严格小于** $(s-\varepsilon)N$。I3 的真实频率 = 2 = $(s-\varepsilon)N$，不受 Condition 3 约束，被报成 frequent 也没关系。
    - Condition 2 看的是 **绝对差**：Alg. 1 把 I1 **高估**成 7，差 3 > 2，同样违反。
    - “does NOT have” 时只需指出**一个**被违反的条件；“has” 时三个条件都要逐一写出来。
    - 这里的频率是**次数**，所以要和 $\varepsilon N$、$sN$（次数）比较，不要拿去和 ε、s（比例）比较。


### ✍️ 练习 · 历年作业 HW3 Q1(a) · 另一组数据的 ε-deficient synopsis 判断 { #PHW3-Q1 }

<span class="src src-hwpast">历年作业 HW3 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 13](#s13)、[Slide 14](#s14)、[Slide 18](#s18)

本题 (b)(c)(d) 与 2026 HW3 Q2 (a)(b)(c) 逐字相同，按“保留最新版本”的规则，完整题面与官方解析放在下方 [2026 HW3 Q2](#HW26-3-Q2)。这里只讲 (a)。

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
    **Step 1 · 阈值**（与上一题相同的 N、s、ε）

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

    Alg. 3 把 I3 报成 frequent：I3 = 2 不小于 $(s-\varepsilon)N$，属于允许的 false positive，所以 Alg. 3 仍然满足三个条件。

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
    - 和上一题对比：这次 Alg. 1 的估计频率都很准（差值 1, 0, 0, 0），但把 I4 报成了 frequent，所以**只**违反 Condition 3。估计得准不代表输出合格。
    - 本题给出的 Alg. 2、Alg. 3 的输出并不符合 “$f+\varepsilon N\ge sN$” 的输出规则（比如 Alg. 3 的 I2 估计为 2，$2+2=4\ge4$，却被报成 infrequent）。但 ε-deficient synopsis 的定义**只看输出和误差**，不管输出是怎么算出来的，所以不影响答案。别在这里纠结。

## Sticky Sampling 算法 { #sec-1-sticky-sampling }

### Slide 19 · 三个算法总览：先讲 Sticky Sampling { #s19 }

![L13 Slide 19](../assets/slides/L13/s019.jpg){ .slide loading=lazy }

**这一页在说什么**：Frequent Pattern Mining over Entire Data Streams（整个数据流上的频繁模式挖掘）的三个算法：

- **Sticky Sampling Algorithm**（黏性采样，本页圈出，先讲）；
- **Lossy Counting Algorithm**（有损计数，[Slide 26](#s26) 起）；
- **Space-Saving Algorithm**（省空间算法，[Slide 34](#s34) 起）。

### Slide 20 · Sticky Sampling 的输入与输出 { #s20 }

![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：一张方框图。

- **输入**（左边四个箭头进入黄色大方框 "Sticky Sampling"）：
    - $s$：**Support threshold（支持度阈值）**；
    - $\varepsilon$：**Error parameter（误差参数）**；
    - $\delta$：**Confidence parameter（置信参数）**；
    - 数据流本身：**Unbounded Data**。
- **中间**：算法在内存中维护 **Statistics of items（项的统计量）**，气泡标注 **Stored in the memory**。
- **输出**：粉色方框 **Output**，即 **Frequent items / Infrequent items**。

**要点**：Sticky Sampling 是**随机 (randomized)** 算法，所以比另外两个算法多一个参数 $\delta$，用来控制"失败概率"。它保证以至少 $1-\delta$ 的概率给出 ε-deficient 的结果（[Slide 25](#s25)）。$\delta$ 越小越可靠，代价是内存更大。

### Slide 21 · 采样率 r 的翻倍规律与参数 t { #s21 }

![L13 Slide 21](../assets/slides/L13/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：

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

!!! note "前置知识：上取整、自然对数、负指数"
    - **上取整 (ceiling)** $\lceil x\rceil$：不小于 $x$ 的最小整数。例：$\lceil 3.96\rceil=4$，$\lceil 621.46\rceil=622$，$\lceil 5\rceil=5$。
    - **自然对数** $\ln x=\log_e x$，$e\approx 2.71828$。常用值：$\ln 2\approx 0.6931$，$\ln 4\approx 1.3863$，$\ln 5\approx 1.6094$，$\ln 10\approx 2.3026$。性质：$\ln(ab)=\ln a+\ln b$，$\ln(a^k)=k\ln a$。
    - **负指数**：$s^{-1}=1/s$，所以 $s^{-1}\delta^{-1}=\dfrac{1}{s\delta}$。$s$ 和 $\delta$ 都小于 1，所以 $\dfrac{1}{s\delta}>1$，$\ln$ 为正。

**采样率是什么意思**：$r$ 表示"每 $r$ 个新项大约收一个"。在 [Slide 24](#s24) 的算法里，一个**还没被记录**的项到来时，以概率 $1/r$ 被加入内存。$r=1$ 时每个新项都收；$r=2$ 时一半概率收；$r=4$ 时四分之一概率收。

**翻倍表的规律**：

- 第 1 段长 $2t$，$r=1$；之后每一段的编号上限翻倍（$2t\to 4t\to 8t\to 16t\to\cdots$），$r$ 也翻倍（$1\to 2\to 4\to 8\to\cdots$）。
- 第 $k$ 段（$k\ge 2$）是编号 $2^{k-1}t+1\sim 2^k t$，采样率 $r=2^{k-1}$，段长 $2^{k-1}t=rt$。
- 由此，$r\ge 2$ 的每一段里**期望**新收进来的项数约为 $\text{段长}\times\frac{1}{r}=rt\times\frac{1}{r}=t$。流越来越长，但每段新增的记录数大致不变，内存因此不会随 $N$ 增长（[Slide 25](#s25)）。
- 处在采样率为 $r$（$r\ge 2$）的那一段时，当前长度 $N>rt$，所以 $\frac{1}{r}>\frac{t}{N}$。这个不等式是 [Slide 25](#s25) 证明的关键一步。

**为什么 $t$ 长这样**：$\frac{1}{\varepsilon}$ 越大（越精确）、$\ln\frac{1}{s\delta}$ 越大（阈值越低、可靠性要求越高），就需要越长的"全收"阶段和越多的样本。具体由 [Slide 25](#s25) 的证明里的 $e^{-\varepsilon t}\le s\delta$ 决定。

### Slide 22 · 例子：s = 0.02，ε = 0.01，δ = 0.1，得 t = 622 { #s22 }

![L13 Slide 22](../assets/slides/L13/s022.jpg){ .slide loading=lazy }

**这一页在说什么**：气泡给出例子参数 $s=0.02$，$\varepsilon=0.01$，$\delta=0.1$，结果 $t=622$。表格左边的标注把每段编号算成具体数：1~1244（$r=1$），1245~2488（$r=2$），2489~4976（$r=4$）。

**逐步手算**：

$$
\begin{aligned}
s^{-1}\delta^{-1}&=\frac{1}{0.02\times 0.1}=\frac{1}{0.002}=500\\
\ln 500&=\ln 5+\ln 100\approx 1.6094+4.6052=6.2146\\
\frac{1}{\varepsilon}\ln 500&=\frac{6.2146}{0.01}=621.46\\
t&=\lceil 621.46\rceil=622
\end{aligned}
$$

采样率表：

| Data No. | 代入 $t=622$ | 具体编号 | r |
|---|---|---|---|
| 1 ~ 2t | 1 ~ 2×622 | 1 ~ 1244 | 1 |
| 2t+1 ~ 4t | 2×622+1 ~ 4×622 | 1245 ~ 2488 | 2 |
| 4t+1 ~ 8t | 4×622+1 ~ 8×622 | 2489 ~ 4976 | 4 |
| 8t+1 ~ 16t（本站补充） | 8×622+1 ~ 16×622 | 4977 ~ 9952 | 8 |

核对：$2\times 622=1244$，$4\times 622=2488$，$8\times 622=4976$，与课件一致。

### Slide 23 · 例子：s = 0.5，ε = 0.35，δ = 0.5，得 t = 4 { #s23 }

![L13 Slide 23](../assets/slides/L13/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：第二个例子，参数 $s=0.5$，$\varepsilon=0.35$，$\delta=0.5$，结果 $t=4$。三段编号为 1~8（$r=1$）、9~16（$r=2$）、17~32（$r=4$）。数字很小，适合手算演示。历年课堂练习 EX09 Q3 用的正是这组参数。

**逐步手算**：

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
    EX09 Q3 这类题的常见问法：(a) 求 $t$；(b) 采样率第一次从 1 变成 $r_1$ 发生在读完前 $x$ 个数据之后，求 $x$ 和 $r_1$（答：$x=2t$，$r_1=2$）；(c) 第二次变化发生在读完前 $y$ 个数据之后，求 $y$ 和 $r_2$（答：$y=4t$，$r_2=4$）。对本页参数就是 $x=8$、$y=16$。

    易错：$\frac{1}{\varepsilon}\ln(\cdot)$ 是**先算完再上取整**；对数是**自然对数** $\ln$，不是 $\log_{10}$。

### Slide 24 · Sticky Sampling 算法步骤 { #s24 }

![L13 Slide 24](../assets/slides/L13/s024.jpg){ .slide loading=lazy }

**这一页在说什么**（算法四步，原文逐条解释）：

1. **S: empty list**（初始为空表），将来存放形如 $(e,f)$ 的条目。气泡说明：$e$ 是 **element（元素/项）**，$f$ 是 **Estimated frequency（估计频率）**。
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

!!! note "前置知识：按概率抽样与“抛到正面为止”"
    - "以概率 $1/r$ 加入"：可以想象掷一个"成功概率为 $1/r$"的骰子，成功才加入。$r=2$ 时就像抛一枚公平硬币。
    - "反复抛硬币直到出现正面"：每次独立，正面概率 $p$，反面概率 $1-p$。出现正面之前恰好有 $k$ 次反面的概率是 $(1-p)^k p$，这叫**几何分布**。$p$ 越小，反面越多，$f$ 被减得越多。
    - 考试题里硬币结果会**直接给出**（如 "T, H, H, T, …"），按顺序取用即可，不用自己猜概率。

**为什么这样设计**：

- **"Sticky（黏住）"的含义**：一个项一旦被采样进 S，之后它的**每一次**出现都会被精确计数（第 2 步第一种情况不再抽样），像被黏住一样。误差只来自两处：它被收进 S **之前**那几次没被收中的出现；以及采样率变化时抛硬币减掉的计数。
- **为什么采样率变化时要抛硬币减计数**：S 里已有的条目是在**旧的、较高的采样概率**下收进来的。新采样率下，这些项本来未必那么早就被收中。抛硬币相当于"重新抽样"：每抛一次反面，就假装它最早的一次出现没有被抽中，把它从计数里去掉。这样 S 看起来就像一开始就用新采样率在采样，从而让所有条目的误差都服从同样的概率规律（证明见 [Slide 25](#s25)）。
- **输出规则 $f+\varepsilon N\ge sN$**：$f$ 只会少数，不会多数（$f\le f_0$），所以把门槛降低 $\varepsilon N$ 来避免漏报（见 [Slide 18](#s18) 的直观理解）。等价写法是 $f\ge(s-\varepsilon)N$。

!!! warning "易错点：硬币的正面概率"
    课件写 $P(\text{head})=1/r$，其中 $r$ 是**改变后的新采样率**。第一次变化（$1\to 2$）时就是公平硬币 $1/2$。（补充：Manku–Motwani 原论文在每次变化时都用**公平硬币**（正面概率 1/2）。两者只在 $r\ge 4$ 时不同。）考试按课件；题目通常直接给出 T/H 序列，所以不影响手算。

!!! example "例子 / 手算演示（本站自拟，参数同 Slide 23）"
    $s=0.5$，$\varepsilon=0.35$，$\delta=0.5$，所以 $t=4$：数据 1~8 用 $r=1$，9~16 用 $r=2$。
    数据流（前 12 个）：a, b, a, c, a, b, d, a, a, e, a, b

    **第 1 段（编号 1~8，$r=1$，新项以概率 $1/1=1$ 必定加入）**

    | 编号 | 到达 | 操作 | S（操作后） |
    |---|---|---|---|
    | 1 | a | 新项，加入 | (a,1) |
    | 2 | b | 新项，加入 | (a,1), (b,1) |
    | 3 | a | 已在，f+1 | (a,2), (b,1) |
    | 4 | c | 新项，加入 | (a,2), (b,1), (c,1) |
    | 5 | a | f+1 | (a,3), (b,1), (c,1) |
    | 6 | b | f+1 | (a,3), (b,2), (c,1) |
    | 7 | d | 新项，加入 | (a,3), (b,2), (c,1), (d,1) |
    | 8 | a | f+1 | (a,4), (b,2), (c,1), (d,1) |

    **读完第 8 个（$=2t$）后，$r$ 从 1 变为 2**，对每个条目抛 $P(\text{head})=1/2$ 的硬币。设硬币结果依次为 H, T, H, T, H，按 a、b、c、d 的顺序处理：

    $$
    \begin{aligned}
    &(a,4)\xrightarrow{H}(a,4)\\
    &(b,2)\xrightarrow{T}(b,1)\xrightarrow{H}(b,1)\\
    &(c,1)\xrightarrow{T}(c,0)\ \text{deleted}\\
    &(d,1)\xrightarrow{H}(d,1)
    \end{aligned}
    $$

    更新后 S = {(a,4), (b,1), (d,1)}。c 的计数减到 0 后立即删除，不再继续抛。

    **第 2 段（编号 9~16，$r=2$）**

    | 编号 | 到达 | 操作 | S（操作后） |
    |---|---|---|---|
    | 9 | a | f+1 | (a,5), (b,1), (d,1) |
    | 10 | e | 新项，以概率 1/2 加入；设这次**失败** | 不变 |
    | 11 | a | f+1 | (a,6), (b,1), (d,1) |
    | 12 | b | f+1 | (a,6), (b,2), (d,1) |

    **输出（$N=12$）**：$sN=0.5\times 12=6$，$\varepsilon N=0.35\times 12=4.2$，规则 $f+4.2\ge 6\iff f\ge 1.8$。

    | 项 | f | $f+\varepsilon N$ | $\ge sN=6$ ? |
    |---|---|---|---|
    | a | 6 | 10.2 | 是 |
    | b | 2 | 6.2 | 是 |
    | d | 1 | 5.2 | 否 |

    输出 {a, b}；不在 S 中的 c、e 自然判为不频繁。

    **核对是否 ε-deficient**：真实频率 a = 6，b = 3，c = 1，d = 1，e = 1，共 12。

    - C1：真频繁（$\ge 6$）的只有 a，已输出，无漏报 ✓；
    - C2：估计误差 a: 0，b: 3−2 = 1，c: 1−0 = 1，d: 0，e: 1，都 $\le 4.2$ ✓；
    - C3：$(s-\varepsilon)N=0.15\times 12=1.8$，真实频率 < 1.8 的 c、d、e 都判为不频繁 ✓。
    - b 是误报（3 < 6），但它在灰色地带 $[1.8,6)$ 内，允许。

!!! tip "考点"
    手算题（EX09 Q3）一般问三件事：**某时刻 S 的精确内容**、**采样率变化后抛硬币更新的结果**、**最终输出**。三个要点：

    1. 抛硬币时按题目给定的顺序（通常按项编号升序）逐个条目处理，硬币结果按顺序**连续取用**；
    2. $f$ 减到 0 立即删除，停止抛这个条目，下一个结果给下一个条目用；
    3. 输出用的 $N$ 是**已读数据个数**，比较 $f+\varepsilon N$ 与 $sN$。


### ✍️ 练习 · 2026 课堂练习 Ex.9 Q3 · Sticky Sampling 手算全过程 { #EX26-4Nov-4 }

<span class="src src-ex26">2026 课堂练习 Ex.9 Q3（4 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 21](#s21)、[Slide 23](#s23)、[Slide 24](#s24)

历年同题：历年课堂练习 EX09 Q3（Fall 2019，答案完全相同）。参数 s = 0.5、ε = 0.35、δ = 0.5 与 [Slide 23](#s23) 的例子一模一样。

!!! question "题目（原文）"
    *（题面取自同一练习的 Fall 2019 版本；2026 年老师课上的答案与之逐项一致。）*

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
    **回顾算法（[Slide 21](#s21)、[Slide 24](#s24)）**

    - S 存放条目 (e, f)，f 是估计频率。
    - 数据 e 到达：若 e 在 S 中，f 加 1；若不在，以概率 $\frac1r$ 加入 (e, 1)。
    - 采样率刚改变时：对每个条目反复抛硬币直到出现 head，每出现一次 tail 就把 f 减 1；f 变成 0 就删除该条目。
    - 输出：$f+\varepsilon N\ge sN$ 的 item。
    - 采样率表：第 $1\sim 2t$ 个数据 r = 1，第 $2t+1\sim 4t$ 个 r = 2，第 $4t+1\sim 8t$ 个 r = 4，……

    **(a) 求 t**

    $$
    t=\left\lceil \frac{1}{0.35}\ln\big(0.5^{-1}\times0.5^{-1}\big)\right\rceil
    =\left\lceil \frac{\ln 4}{0.35}\right\rceil
    =\left\lceil \frac{1.386294}{0.35}\right\rceil
    =\lceil 3.9608\rceil = 4
    $$

    官方答案：**t = 4**。于是采样率表为（和 [Slide 23](#s23) 完全一致）：

    | 数据编号 | 1 ~ 8 | 9 ~ 16 | 17 ~ 32 |
    |---|---|---|---|
    | 采样率 r | 1 | 2 | 4 |

    **(b)(i)** r = 1 持续到第 2t = 8 个数据，所以 **x = 8**。

    **(b)(ii) 读完前 8 个数据时 S 的内容**

    r = 1 时插入概率 $\frac11=1$，每个新 item 都一定被存，所以这时 S 里就是**精确计数**。

    | # | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | item | I4 | I1 | I3 | I2 | I2 | I1 | I4 | I1 |

    数一下：I1 出现在第 2、6、8 个 → 3 次；I2 在第 4、5 个 → 2 次；I3 在第 3 个 → 1 次；I4 在第 1、7 个 → 2 次。

    官方答案：**(I1, 3), (I2, 2), (I3, 1), (I4, 2)**（老师课上按到达顺序写成 (I4, 2), (I1, 3), (I3, 1), (I2, 2)，内容相同）。

    **(b)(iii)(1)** 新采样率 **r1 = 2**。

    **(b)(iii)(2) 抛硬币更新**

    硬币序列按顺序“消耗”，按 item 编号从小到大处理：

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

    逐个解释：

    - I1 用掉第 1、2 枚：T（3 → 2），H（停止）。
    - I2 用掉第 3 枚：H，直接停止，仍是 2。
    - I3 用掉第 4 枚：T（1 → 0），f = 0，**删除并停止**，不再继续抛。
    - I4 用掉第 5、6 枚：T（2 → 1），T（1 → 0），f = 0，删除。
    - 剩下的 H, T, H, T, H, H 没有用到。

    官方答案：**S = {(I1, 2), (I2, 2)}**。

    **(b)(iv) 读第 9、10、11 个数据**

    | # | item | 在 S 中吗？ | 动作 | S |
    |---|---|---|---|---|
    | 9 | I1 | 在 | f 加 1 | (I1, 3), (I2, 2) |
    | 10 | I4 | 不在（刚被删） | 第 1 次插入尝试，概率 1/2，**失败** | (I1, 3), (I2, 2) |
    | 11 | I5 | 不在 | 第 2 次插入尝试，概率 1/2，**成功**，加入 (I5, 1) | (I1, 3), (I2, 2), (I5, 1) |

    官方答案：**(I1, 3), (I2, 2), (I5, 1)**。（老师课上画了一个被红色大叉划掉的候选 (I4, 1) 和一个箭头标着 “prob = 1/2” 的 (I5, 1)。）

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
    - t 要 **向上取整**，ln 是 **自然对数**：$\ln 4/0.35=3.96$，取 4，不是 3。
    - 一个条目的 f 一旦减到 0，**立刻删除并停止抛硬币**；硬币序列是全局按顺序往下用的，不是每个 item 都从头开始。
    - r = 1 阶段插入概率是 1，存的就是精确计数，不需要任何随机性。
    - 刚被删除的 I4 再来时，它是“新 item”，要重新做插入尝试。
    - 输出规则用的是 **存储的 f** 加 εN，N 是当前已读长度（这里是 16），不是题目列出的 14。

### Slide 25 · 分析：正确性与内存 { #s25 }

![L13 Slide 25](../assets/slides/L13/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **ε-deficient synopsis**：Sticky Sampling computes an ε-deficient synopsis **with probability at least $1-\delta$**（以至少 $1-\delta$ 的概率得到 ε-deficient 摘要）。
- **Memory Consumption（内存消耗）**：Sticky Sampling occupies at most

    $$
    \left\lceil \frac{2}{\varepsilon}\ln\left(s^{-1}\delta^{-1}\right)\right\rceil
    $$

    entries **on average**（**平均**至多这么多个条目）。

**解读**：

- "with probability at least $1-\delta$"：结果不是 100% 保证。例如 $\delta=0.1$ 时，至少 90% 的概率满足三个条件，最多 10% 的概率失败（比如运气不好，某个真频繁项被抛硬币减得太多，造成漏报）。
- "on average"：内存是**期望值**意义下的界，偶尔会超出。
- 这个内存界**和 $N$ 无关**。流再长，平均也只需约 $2t$ 个条目。这是 Sticky Sampling 最大的优点。
- 例：Slide 22 的参数下为 $\lceil 200\times\ln 500\rceil=\lceil 1242.92\rceil=1243$（[Slide 31](#s31) 会用到）；Slide 23 的参数下为 $\lceil\frac{2}{0.35}\ln 4\rceil=\lceil 7.92\rceil=8$。
- 注意 $\lceil 2x\rceil$ 和 $2\lceil x\rceil$ 不一定相等：$\lceil 2\times 621.46\rceil=1243$，而 $2t=1244$。考试按课件公式 $\lceil\frac{2}{\varepsilon}\ln(\cdot)\rceil$ 算。

!!! info "直观理解：为什么平均只要约 2t 个条目（2026 年 11 月 4 日、6 日课堂推导）"
    老师课上画了时间轴：各段长度依次为 $2t,2t,4t,8t,\ldots$，采样率依次为 $1,2,4,8,\ldots$。逐段估计存储量：

    | 时刻 | 估计 | 存储量（平均）上界 |
    |---|---|---|
    | 第 1 段结束（$r=1$，$2t$ 个数据全收） | 至多 $2t$ 个不同项 | $\le 2t$ |
    | $r$ 变为 2，抛硬币后 | 大约只剩 $\frac{1}{2}$ | $\le 2t\times\frac{1}{2}=t$ |
    | 第 2 段（长 $2t$，$r=2$）新收 | $\le 2t\times\frac{1}{2}=t$ | $\le t+t=2t$ |
    | $r$ 变为 4，抛硬币后 | 大约只剩 $\frac{1}{4}$ | $\le 2t\times\frac{1}{4}=\frac{t}{2}$ |
    | 第 3 段（长 $4t$，$r=4$）新收 | $\le 4t\times\frac{1}{4}=t$ | $\le\frac{t}{2}+t=\frac{3}{2}t\le 2t$ |
    | 以后每段同理 | 每段新收约 $t$ | 始终 $\le 2t$ |

    所以平均不超过 $2t\approx\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})$ 个条目。（这是课堂上的直观估算：一个条目要在第一次抛硬币时就得正面才能原封不动保留，概率 $1/r$。它不是严格证明。）

**为什么以 $\ge 1-\delta$ 的概率满足 ε-deficient：证明思路**（历年作业 HW3 Q1(b) 官方解答的结构；2026 HW3 Q2(a) 要求写出这个证明）

记 $f_0$ 为某项的真实频率，$\tilde f$ 为 S 中存的频率。

**第 0 步：只会少数。** $\tilde f$ 只在项真正出现时加 1，抛硬币只会减，所以 $\tilde f\le f_0$。

**第 1 步（Lemma 1）：** 每一次"损失一个计数"，要么是插入失败（概率 $1-\frac{1}{r_i}$），要么是抛出反面（概率 $1-\frac{1}{r_i}$）。早先的采样率更小，所以每次损失的概率都 $\le 1-\frac{1}{r}$（$r$ 为当前采样率）。条目还留在 S 中，说明最后一次是成功（正面或插入成功）。于是（官方解答的简化写法，各段采样率不同的细节被统一放宽到当前的 $r$）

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
- C3：$f_0<(s-\varepsilon)N\Rightarrow\tilde f+\varepsilon N\le f_0+\varepsilon N<sN$，一定不输出。这一条只用到 $\tilde f\le f_0$，所以是**必然成立**的。

!!! note "前置知识：证明里用到的几个数学工具"
    - **期望 (expectation)/平均**：随机量多次重复的平均值。"on average at most X entries" 指存储条目数的期望 $\le X$。
    - **几何级数**：$0<q<1$ 时 $\sum_{k=0}^{\infty}q^k=\frac{1}{1-q}$，所以 $\sum_{C\ge m}q^C=\frac{q^m}{1-q}$。
    - **不等式** $1-x\le e^{-x}$（对所有实数 $x$ 成立），因此 $(1-x)^n\le e^{-nx}$。
    - **并集界 (union bound)**：$P(A_1\cup A_2\cup\cdots)\le P(A_1)+P(A_2)+\cdots$。"至少一个坏事发生"的概率不超过各个坏事概率之和，不需要独立性。
    - **频繁项至多 $1/s$ 个**：总出现次数是 $N$。如果有 $k$ 个项每个都出现至少 $sN$ 次，则 $k\cdot sN\le N$，即 $k\le 1/s$。

!!! tip "考点"
    1. 证明题（2026 HW3 Q2(a)、历年 HW3 Q1(b)）"Prove that Sticky Sampling has an ε-deficient synopsis with probability at least 1−δ"。按上面四步写：$\tilde f\le f_0$；$P(\text{loss}=C)\le\frac{1}{r}(1-\frac{1}{r})^C$；求和得 $\le e^{-\varepsilon t}\le s\delta$；并集界乘 $1/s$ 得 $\le\delta$；最后逐条检查三个条件。
    2. 简答："Sticky Sampling is a **probabilistic** algorithm; it computes an ε-deficient synopsis with probability at least 1−δ, and it occupies at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, which is **independent of N**."

## Lossy Counting 算法 { #sec-1-lossy-counting }

### Slide 26 · 路线图：Lossy Counting { #s26 }

![L13 Slide 26](../assets/slides/L13/s026.jpg){ .slide loading=lazy }

与 [Slide 19](#s19) 相同的三算法列表，这次圈出 **Lossy Counting Algorithm**，表示进入第二个算法。

### Slide 27 · Lossy Counting 的输入与输出 { #s27 }

![L13 Slide 27](../assets/slides/L13/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：方框图与 [Slide 20](#s20) 几乎一样，只是中间换成 "Lossy Counting"，而且**输入只有 $s$（Support threshold）和 $\varepsilon$（Error parameter）**，再加上数据流（Unbounded Data），**没有 $\delta$**。内存里存 Statistics of items（Stored in the memory），输出 Frequent items / Infrequent items。

**少了 $\delta$ 说明什么**：Lossy Counting 是**确定性 (deterministic)** 算法，没有任何随机抽样，同样的输入永远得到同样的结果。它对**任何**数据流都 100% 满足 ε-deficient（[Slide 30](#s30)），不存在失败概率，所以不需要置信参数。

### Slide 28 · 把数据流切成桶 (Bucket) { #s28 }

![L13 Slide 28](../assets/slides/L13/s028.jpg){ .slide loading=lazy }

**这一页在说什么**：数据流（Each point: a transaction；N: current length of stream）被从左到右切成连续的、等宽的段，依次叫 **Bucket 1, Bucket 2, Bucket 3, …, Bucket $b_{\text{current}}$**（当前所在的桶）。两个气泡给出公式：

$$
w=\left\lceil\frac{1}{\varepsilon}\right\rceil\qquad\qquad b_{\text{current}}=\left\lceil\frac{N}{w}\right\rceil
$$

- **桶宽 (width)** $w$：每个桶装 $w$ 个数据；
- **当前桶号** $b_{\text{current}}$：第 $N$ 个数据落在第几个桶。

**手算例子**：

- $\varepsilon=0.25$：$w=\lceil 4\rceil=4$。$N=1\sim 4$ 在桶 1，$N=5\sim 8$ 在桶 2，$N=9$ 时 $b_{\text{current}}=\lceil 9/4\rceil=\lceil 2.25\rceil=3$。
- $\varepsilon=0.01$：$w=100$。$N=250$ 时 $b_{\text{current}}=\lceil 2.5\rceil=3$。
- $\varepsilon=0.3$：$1/0.3\approx 3.33$，所以 $w=4$（上取整，不是 3）。

**关键关系**：$w\ge\frac{1}{\varepsilon}$，所以 $\frac{N}{w}\le\varepsilon N$。又 $b_{\text{current}}-1<\frac{N}{w}$，于是

$$
b_{\text{current}}-1<\varepsilon N
$$

也就是说，"已经完整走过的桶数"不超过 $\varepsilon N$。后面每个条目的误差 $\Delta$ 都不超过 $b_{\text{current}}-1$，误差 $\le\varepsilon N$ 就是从这里来的。

### Slide 29 · Lossy Counting 算法步骤 { #s29 }

![L13 Slide 29](../assets/slides/L13/s029.jpg){ .slide loading=lazy }

**这一页在说什么**（四步，三个气泡解释条目的三个分量）：

1. **D: Empty set**，将来存放形如 $(e,f,\Delta)$ 的条目：
    - $e$：**element**（项）；
    - $f$：**Frequency of element since this entry was inserted into D**（这个条目**被插入 D 之后**该项出现的次数）；
    - $\Delta$：**Max. possible error in f**（$f$ 的最大可能误差，即插入之前最多漏数了几次）。
2. **When data e arrives**：
    - 若 $e$ 已在 D 中：把 $(e,f,\Delta)$ 的 $f$ 加 1；
    - 若 $e$ 不在 D 中：加入条目 $(e,1,b_{\text{current}}-1)$。
3. **Remove some entries in D whenever $N\equiv 0 \bmod w$**，即每当到达**桶的边界**（刚读完一个桶的最后一个数据）时清理一次。删除规则：若 $f+\Delta\le b_{\text{current}}$，则删除 $(e,f,\Delta)$。
4. **[Output]**：输出所有满足 $f+\varepsilon N\ge sN$ 的项。

!!! note "前置知识：取模 (mod)"
    $N\equiv 0 \bmod w$ 读作"$N$ 模 $w$ 余 0"，意思是 **$N$ 除以 $w$ 的余数等于 0**，即 $N$ 是 $w$ 的倍数（老师 2026 年 11 月 6 日课堂笔记就是这样解释的）。$w=4$ 时，$N=4,8,12,\ldots$ 就是桶边界。

**每一步为什么这样设计**：

- **$\Delta=b_{\text{current}}-1$**：一个项在当前桶里第一次被插入，说明它之前要么从没出现，要么出现过但被删掉了。可以证明，一个条目在第 $b$ 个桶的边界被删时，它的真实频率 $\le b$。所以在前 $b_{\text{current}}-1$ 个桶里它最多出现过 $b_{\text{current}}-1$ 次，这就是"最多漏数的次数"。
- **两个不变式**：对 D 中每个条目，

    $$
    f\le f_0\le f+\Delta,\qquad \Delta\le b_{\text{current}}-1<\varepsilon N
    $$

    即 $f$ 是真实频率的**下界**，$f+\Delta$ 是**上界**。

- **删除规则 $f+\Delta\le b_{\text{current}}$**：$f+\Delta$ 是真实频率的上界。如果连上界都不超过"桶的个数" $b_{\text{current}}$（平均每个桶最多出现一次），这个项非常稀少，而 $b_{\text{current}}\le\varepsilon N$ 左右，删掉它造成的误差不超过 $\varepsilon N$，可以放心删。删除只在桶边界做，每 $w$ 个数据清理一次。
- **输出规则 $f+\varepsilon N\ge sN$**：$f$ 最多少数 $\varepsilon N$，门槛降低 $\varepsilon N$ 就不会漏报。注意这里用的是 **$f$**，不是 $f+\Delta$。

!!! example "例子 / 手算演示（本站自拟）"
    $\varepsilon=0.25$，$s=0.5$，所以 $w=\lceil 1/0.25\rceil=4$。
    数据流（前 12 个）：a, b, a, c ｜ a, d, b, a ｜ d, a, d, a（竖线为桶边界）

    | N | 到达 | $b_{\text{current}}$ | 操作 | D（操作后） |
    |---|---|---|---|---|
    | 1 | a | 1 | 新，加入 (a,1,0) | (a,1,0) |
    | 2 | b | 1 | 新，加入 (b,1,0) | (a,1,0), (b,1,0) |
    | 3 | a | 1 | f+1 | (a,2,0), (b,1,0) |
    | 4 | c | 1 | 新，加入 (c,1,0)。**桶边界**（4 mod 4 = 0）：删 $f+\Delta\le 1$ 的 b(1+0=1)、c(1+0=1) | (a,2,0) |
    | 5 | a | 2 | f+1 | (a,3,0) |
    | 6 | d | 2 | 新，加入 (d,1,1) | (a,3,0), (d,1,1) |
    | 7 | b | 2 | b 已被删，重新作为新项加入 (b,1,1) | (a,3,0), (d,1,1), (b,1,1) |
    | 8 | a | 2 | f+1。**桶边界**：删 $f+\Delta\le 2$ 的 d(1+1=2)、b(1+1=2) | (a,4,0) |
    | 9 | d | 3 | 新，加入 (d,1,2) | (a,4,0), (d,1,2) |
    | 10 | a | 3 | f+1 | (a,5,0), (d,1,2) |
    | 11 | d | 3 | f+1 | (a,5,0), (d,2,2) |
    | 12 | a | 3 | f+1。**桶边界**：检查 $f+\Delta\le 3$：a 为 6，d 为 2+2=4，都不删 | (a,6,0), (d,2,2) |

    **输出（$N=12$）**：$\varepsilon N=0.25\times 12=3$，$sN=0.5\times 12=6$，规则 $f+3\ge 6\iff f\ge 3$。a：$6+3=9\ge 6$，输出；d：$2+3=5<6$，不输出。输出 {a}。

    **核对**：真实频率 a = 6（第 1, 3, 5, 8, 10, 12 个），b = 2，c = 1，d = 3（第 6, 9, 11 个），共 12。

    - 不变式：d 的 $f=2\le f_0=3\le f+\Delta=4$ ✓（第 6 个 d 已随条目删除，被 $\Delta=2$ 覆盖）；
    - C1：真频繁（$\ge 6$）的 a 已输出 ✓；
    - C2：误差 a: 0，b: 2（不在 D 中，估计为 0），c: 1，d: 1，都 $\le 3$ ✓；
    - C3：$(s-\varepsilon)N=3$，真实频率 < 3 的 b、c 都不输出 ✓。

!!! warning "易错点"
    1. 新条目的 $\Delta$ 是 **$b_{\text{current}}-1$**，$b_{\text{current}}$ 按**包含这个新数据**的 $N$ 计算。例如第 5 个数据时 $b_{\text{current}}=\lceil 5/4\rceil=2$，$\Delta=1$。
    2. 被删过的项再次出现时，按**新项**处理，$\Delta$ 用当时的 $b_{\text{current}}-1$（上例第 7 个 b 的 $\Delta=1$，不是 0）。
    3. 删除只在**桶边界**做，并且是在把边界上那个数据计入之后再删。删除条件是 "$\le$"，等号也删。
    4. 输出时比较的是 $f+\varepsilon N$（不是 $f+\Delta$），$N$ 用已读数据个数。

!!! tip "考点"
    历年课堂练习 EX10 Q1、历年作业 HW3 Q2 的固定问法：(a) 求 $w$；(b)(c)(d) 读完第 1/2/3 个桶后，**清理前**和**清理后** D 的精确内容（写出每个 $(e,f,\Delta)$）；(e) 当前时刻的输出（写出 $\varepsilon N$、$sN$ 并逐项比较）。按上表逐行写即可。


### ✍️ 练习 · 2026 课堂练习 Ex.10 Q1 · Lossy Counting 手算全过程 { #EX26-6Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q1（6 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 28](#s28)、[Slide 29](#s29)

历年同题：历年课堂练习 EX10 Q1（Fall 2019，答案完全相同）。

!!! question "题目（原文）"
    *（题面取自同一练习的 Fall 2019 版本；2026 年老师课上的答案与之逐项一致。）*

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
    **回顾算法（[Slide 28](#s28)、[Slide 29](#s29)）**

    - 桶宽 $w=\lceil 1/\varepsilon\rceil$，当前桶号 $b_{current}=\lceil N/w\rceil$。
    - D 存放 (e, f, Δ)：f 是条目插入后 e 的出现次数，Δ 是 f 可能少算的最大次数。
    - e 到达：在 D 中 → f 加 1；不在 → 加入 $(e,1,b_{current}-1)$。
    - 每到桶边界（$N\equiv0\bmod w$）：删除所有 $f+\Delta\le b_{current}$ 的条目。
    - 输出：$f+\varepsilon N\ge sN$ 的 item。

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

    **为什么 Δ = $b_{current}-1$？** 新条目在第 $b_{current}$ 个桶被插入，说明它在之前的 $b_{current}-1$ 个桶里要么没出现，要么出现过但被删掉了。能被删掉，说明它当时的计数很小。可以证明之前被漏掉的次数最多为 $b_{current}-1$，所以 Δ 记录的就是这个“最多少算多少次”。

    **考场标准答法（English）**：(a) $w=\lceil 1/\varepsilon\rceil=4$. (b)(i) (I4,1,0), (I1,1,0), (I3,1,0), (I2,1,0). (ii) All entries are removed since f + Δ ≤ $b_{current}$ = 1. (c)(i) (I2,1,1), (I1,2,1), (I4,1,1). (ii) (I2,1,1) and (I4,1,1) are removed since f + Δ ≤ $b_{current}$ = 2, so D = {(I1,2,1)}. (d)(i) (I1,3,1), (I4,1,2), (I5,1,2), (I7,1,2). (ii) D = {(I1,3,1)}. (e) εN = 3 and sN = 6. Since f + εN = 3 + 3 ≥ 6, the output is {I1}.

!!! warning "易错点"
    - 第 2 个桶里重新出现的 I2、I1、I4 都是**新条目**，Δ = 1，不是 0（第 1 个桶的条目已经全删了）。
    - I1 在第 3 个桶继续累加时，**Δ 保持插入时的 1 不变**，只有 f 变。
    - 删除条件是 **≤**（等于也删）。输出条件是 **≥**（等于也输出）：I1 正好 6 ≥ 6，要输出。
    - 输出用 **f + εN**，不是 f + Δ（f + Δ 是 Space-Saving 的输出规则，见 [Slide 39](#s39)）。N 用已读的 12 个，不是 14。

### Slide 30 · 分析：正确性与内存 { #s30 }

![L13 Slide 30](../assets/slides/L13/s030.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **ε-deficient synopsis**：Lossy Counting computes an ε-deficient synopsis（**一定**得到 ε-deficient 摘要，没有"概率"二字）。
- **Memory Consumption**：Lossy Counting occupies at most

    $$
    \left\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\right\rceil
    $$

    entries（**至多**这么多个条目，是最坏情况的界，不是平均）。

**为什么总是 ε-deficient（证明思路，本站补充）**：利用 [Slide 29](#s29) 的两个不变式 $f\le f_0\le f+\Delta$ 和 $\Delta\le b_{\text{current}}-1<\varepsilon N$：

- **C2**：对 D 中的项，$0\le f_0-f\le\Delta<\varepsilon N$。不在 D 中的项，它最后一次被删是在某个桶边界 $N'=b'w\le N$ 处，当时真实频率 $\le b'=\frac{N'}{w}\le\frac{N}{w}\le\varepsilon N$，之后它再没出现过（出现就会被重新加入），所以估计为 0 时误差也 $\le\varepsilon N$。
- **C1**：若 $f_0\ge sN$（设 $s>\varepsilon$），则 $f_0>\varepsilon N$，所以它一定在 D 中，且 $f\ge f_0-\varepsilon N\ge(s-\varepsilon)N$，即 $f+\varepsilon N\ge sN$，一定输出。
- **C3**：若 $f_0<(s-\varepsilon)N$，则 $f\le f_0<(s-\varepsilon)N$，即 $f+\varepsilon N<sN$，一定不输出。

全程没有随机性，所以是 100% 成立。

**内存公式的含义**：$\log(\varepsilon N)$ 随 $N$ 增长，所以 Lossy Counting 的内存**随流长缓慢（对数）增长**。这与 Sticky Sampling 的"与 $N$ 无关"形成对比，下一组页（Slides 31–33）用具体数字比较。公式里的 $\log$ 是**自然对数** $\ln$，由 Slides 31–33 的数值可以验证。（当 $\varepsilon N\le 1$，即还没读完第一个桶时，公式没有意义，此时条目数显然不超过 $w$。）

!!! tip "考点"
    简答："Lossy Counting is a **deterministic** algorithm. It always (100% confidence) computes an ε-deficient synopsis, and it occupies at most $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ entries, which **grows with N**."


### ✍️ 练习 · 历年作业 HW3 Q2 · Lossy Counting 手算与“事务流”的内存界 { #PHW3-Q2 }

<span class="src src-hwpast">历年作业 HW3 Q2</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 28](#s28)、[Slide 29](#s29)、[Slide 30](#s30)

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

    第 16 个数据 I7 属于第 4 个桶，在 (iv) 的清理之后才读，本题用不到。

    **(a)(ii) 第 1 个桶**

    读入过程：I3 → (I3,1,0)；I2 → (I2,1,0)；I4 → (I4,1,0)；I3 → (I3,2,0)；I5 → (I5,1,0)。

    (1) 清理前（官方）：(I2, 1, 0)、(I3, 2, 0)、(I4, 1, 0)、(I5, 1, 0)

    (2) 清理后（官方）：(I3, 2, 0)（Remove I2, I4, I5 since f + Δ ≤ 1）

    **(a)(iii) 第 2 个桶**

    读入过程：I4 不在 D → (I4,1,1)；I2 不在 → (I2,1,1)；I4 → (I4,2,1)；I2 → (I2,2,1)；I4 → (I4,3,1)。I3 在这个桶里没出现，保持 (I3,2,0)。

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

    （对照真实情况：前 15 个数据中 I2、I4 各出现 4 次，真实支持度 4/15 ≈ 0.27 < 0.4，其实都不频繁。它们的真实频率 4 ≥ $(s-\varepsilon)N=3$，处在灰色地带，被报成 frequent 是允许的 false positive。）

    **(b) 每个时刻来一个事务（transaction）时的内存**

    讲解：原来每个时刻只来 1 个 item，[Slide 30](#s30) 的界 $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ 是针对“一个时刻产生一个计数对象”的情形。现在每个时刻来一个最多 m 个 item 的事务，一个时刻就可能产生很多个需要计数的对象，内存界要乘上“每个时刻最多产生多少个对象”。官方给了两种理解，都接受：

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
    - (v) 中的 N 是 **15**（读完 3 个完整桶），不是题目列出的 16。第 16 个数据 I7 在第 3 次清理之后。
    - 第 2 个桶里 I2、I4 是被删后**重新插入**的，Δ = 1；第 3 个桶的新条目 Δ = 2。
    - (b) 的关键词是 “exponential factor”：$\sum_{i=1}^{m}\binom{m}{i}=2^m-1$ 是指数级的，所以 not nicely bounded；只数单个 item 时是 m 倍，是多项式级的，nicely bounded。

## Sticky Sampling 与 Lossy Counting 的比较 { #sec-1-sticky-vs-lossy }

### Slides 31–33 · 内存比较：N = 10³、10⁶、10⁹ { #s31 }
<span id="s32"></span><span id="s33"></span>

![L13 Slide 33](../assets/slides/L13/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 31–33 页原图（逐步展示）"
    ![L13 Slide 31](../assets/slides/L13/s031.jpg){ .slide loading=lazy }
    ![L13 Slide 32](../assets/slides/L13/s032.jpg){ .slide loading=lazy }
    ![L13 Slide 33](../assets/slides/L13/s033.jpg){ .slide loading=lazy }

**这三页在说什么**：同一张比较表，参数 $s=0.02$，$\varepsilon=0.01$，$\delta=0.1$ 固定，只改变 $N$。

| | ε-deficient synopsis | Memory Consumption |
|---|---|---|
| Sticky Sampling | $1-\delta$ confidence | $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ |
| Lossy Counting | 100% confidence | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ |

- **第 31 页**：$N=1000$，Sticky Sampling 的 Memory = 1243，Lossy Counting 的 Memory = 231；
- **第 32 页**：$N=1{,}000{,}000$，Sticky = 1243（不变），Lossy = 922；
- **第 33 页**：$N=1{,}000{,}000{,}000$，Sticky = 1243（仍不变），Lossy = **1612**，反超 Sticky。

**逐个手算**：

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

三个数都与课件一致，说明公式里的 $\log$ 是**自然对数**。如果误用 $\log_{10}$，$N=1000$ 时只得 $100\times 1=100$；误用 $\log_2$ 得 $\lceil 332.2\rceil=333$，都对不上 231。

!!! note "前置知识：log 与 ln"
    $\ln x=\log_e x$；$\log_{10}x$ 是常用对数；$\log_2 x$ 是以 2 为底。换底公式 $\ln x=\log_{10}x\times\ln 10\approx 2.3026\log_{10}x$。所以 $\ln 10^k=k\ln 10\approx 2.3026k$。本章所有内存和 $t$ 的公式都用**自然对数**。

**结论与解读**：

- Sticky Sampling 的内存**与 $N$ 无关**，一直是 1243；
- Lossy Counting 的内存**随 $N$ 对数增长**：231 → 922 → 1612；
- $N$ 不太大时 Lossy Counting 更省内存，$N$ 极大时 Sticky Sampling 更省；
- 但 Lossy Counting 是 100% 保证，Sticky Sampling 只有 $1-\delta=90\%$ 的把握。

（本站补充）两者相等的临界点：$100\ln(0.01N)=200\ln 500$，即 $\ln(0.01N)=\ln 500^2=\ln 250000$，得 $N=2.5\times 10^7$。$N$ 小于约 2500 万时 Lossy Counting 的内存界更小，大于时 Sticky Sampling 更小。另外，Sticky 的 1243 是**平均**值，Lossy 的是**最坏情况**上界，两者的含义并不完全对等。

!!! tip "考点"
    "What are the differences between Sticky Sampling and Lossy Counting?" 标准要点（参考历年作业 HW3 Q1(c) 官方答案）：

    1. *Sticky Sampling is a probabilistic algorithm (ε-deficient with probability at least 1−δ); Lossy Counting is a deterministic algorithm (ε-deficient with 100% confidence).*
    2. *Memory: Sticky Sampling uses at most $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$ entries on average, independent of N; Lossy Counting uses at most $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$ entries, which grows with N.*
    3. *Inputs: Sticky Sampling needs s, ε, δ; Lossy Counting needs only s, ε.*
    4. *Entries: Sticky Sampling stores (e, f); Lossy Counting stores (e, f, Δ) and cleans D at every bucket boundary.*

    （历年官方答案写的是 Sticky 的存储"independent of ε"，但公式里明显含 ε。按公式理解，应为 **independent of N**。答题时写 "independent of N" 更稳妥。）

## Space-Saving 算法 { #sec-1-space-saving }

### Slide 34 · 路线图：Space-Saving { #s34 }

![L13 Slide 34](../assets/slides/L13/s034.jpg){ .slide loading=lazy }

与 [Slide 19](#s19) 相同的三算法列表，这次圈出 **Space-Saving Algorithm**，进入第三个算法。

### Slide 35 · 回顾：Sticky Sampling 的输入 { #s35 }

![L13 Slide 35](../assets/slides/L13/s035.jpg){ .slide loading=lazy }

这一页重放 [Slide 20](#s20) 的方框图（这次标题完整可见）：Sticky Sampling 的输入是 $s$（Support threshold）、$\varepsilon$（Error parameter）、$\delta$（Confidence parameter）和数据流，内存中存项的统计量，输出频繁 / 不频繁项。放在这里是为了和下一页、下下页对比**三个算法的输入参数**有什么不同。

### Slide 36 · 回顾：Lossy Counting 的输入 { #s36 }

![L13 Slide 36](../assets/slides/L13/s036.jpg){ .slide loading=lazy }

这一页重放 [Slide 27](#s27) 的方框图：Lossy Counting 的输入只有 $s$ 和 $\varepsilon$（**没有 $\delta$**，因为是确定性算法）。前两个算法都是"用户给定误差 $\varepsilon$，算法决定用多少内存"。下一页的 Space-Saving 反过来。

### Slide 37 · Space-Saving 的输入：s 与 M { #s37 }

![L13 Slide 37](../assets/slides/L13/s037.jpg){ .slide loading=lazy }

**这一页在说什么**：方框图中间换成 "Space-Saving"，输入是 $s$（**Support threshold**）和 **$M$（Memory parameter，内存参数）**，以及数据流。**既没有 $\varepsilon$，也没有 $\delta$**。内存存项的统计量，输出频繁 / 不频繁项。

**与前两个算法的根本区别**：

- Sticky Sampling / Lossy Counting：**给定误差 ε，推出需要多少内存**；
- Space-Saving：**给定内存 M，推出能达到多小的误差**（$E\le 1/M$，[Slide 40](#s40)）。

实际系统里内存往往是硬性限制（比如只能给这个任务 1 MB），所以"先定内存"的设计非常实用。

### Slide 38 · M 的含义 { #s38 }

![L13 Slide 38](../assets/slides/L13/s038.jpg){ .slide loading=lazy }

**这一页在说什么**：**M: the greatest number of possible entries stored in the memory**，即 $M$ 是内存中**最多能存的条目数**。

**注意**：$M$ 的单位是"条目 (entry)"，不是字节。考试中如果给的是字节数（如 Final 2019 Q10 给 4096 bytes、每个条目 12 bytes），要先换算成条目数再代入 $E\le 1/M$（见 [Slides 45–46](#s45)）。

### Slide 39 · Space-Saving 算法步骤 { #s39 }

![L13 Slide 39](../assets/slides/L13/s039.jpg){ .slide loading=lazy }

**这一页在说什么**（四步，条目格式和 Lossy Counting 相同）：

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

**每一步为什么这样设计**：

- **$f+\Delta$ 是真实频率的上界**，$f$ 是下界：$f\le f_0\le f+\Delta$。
- **满了就踢掉最小的**：内存只有 $M$ 个位置，新项要进来，就牺牲当前"上界最小"的项。它们最不可能是频繁项。
- **$p_e$ 的含义**：被踢掉的项，真实频率 $\le$ 它的 $f+\Delta\le p_e$。所以任何**不在 D 中**的项，真实频率都 $\le p_e$。新项进来时，它之前最多已经出现过 $p_e$ 次（可能被踢掉过），因此它的 $\Delta=p_e$。$p_e$ 就是"不在 D 中的项可能的最大频率"。Final 2019 Q10 称它为 "the greatest possible frequency error"，并规定不在摘要中的项估计频率为 $p_e$。
- **输出用 $f+\Delta$（上界）**：真实频率 $\ge sN$ 的项，其上界 $f+\Delta$ 一定 $\ge sN$，所以不会漏报。

!!! note "前置知识：min 与上界 / 下界"
    - $\min_{e\in D}\{f+\Delta\}$：对 D 中每个条目算 $f+\Delta$，取其中最小的那个数。
    - **上界 (upper bound)**：一个保证不小于真实值的数；**下界 (lower bound)**：保证不大于真实值的数。真实值被夹在下界和上界之间。

!!! example "例子 / 手算演示（本站自拟）"
    $M=3$，$s=0.5$。数据流：a, b, a, c, d, a, b, e, a, a（$N=10$）。初始 $p_e=0$。

    | # | 到达 | 操作 | $p_e$ | D（操作后） |
    |---|---|---|---|---|
    | 1 | a | 不在 D，D 未满，加入 $(a,1,p_e)$ | 0 | (a,1,0) |
    | 2 | b | 不在 D，未满，加入 | 0 | (a,1,0), (b,1,0) |
    | 3 | a | 在 D，f+1 | 0 | (a,2,0), (b,1,0) |
    | 4 | c | 不在 D，未满（大小 2 < 3），加入 | 0 | (a,2,0), (b,1,0), (c,1,0) |
    | 5 | d | 不在 D，**D 已满**：$p_e\leftarrow\min\{2,1,1\}=1$；删除 $f+\Delta\le 1$ 的 b、c；加入 $(d,1,1)$ | 1 | (a,2,0), (d,1,1) |
    | 6 | a | f+1 | 1 | (a,3,0), (d,1,1) |
    | 7 | b | 不在 D，未满（大小 2 < 3），加入 $(b,1,p_e)=(b,1,1)$ | 1 | (a,3,0), (d,1,1), (b,1,1) |
    | 8 | e | 不在 D，**已满**：$p_e\leftarrow\min\{3,2,2\}=2$；删除 d(1+1=2)、b(1+1=2)；加入 $(e,1,2)$ | 2 | (a,3,0), (e,1,2) |
    | 9 | a | f+1 | 2 | (a,4,0), (e,1,2) |
    | 10 | a | f+1 | 2 | (a,5,0), (e,1,2) |

    **输出（$N=10$）**：$sN=0.5\times 10=5$。a：$f+\Delta=5+0=5\ge 5$，输出；e：$1+2=3<5$，不输出。输出 {a}。

    **核对**：真实频率 a = 5（第 1, 3, 6, 9, 10 个），b = 2，c = 1，d = 1，e = 1。

    - 第 7 步 b 重新进来时 $\Delta=1$，b 之前确实出现过 1 次（第 2 个），上界 $f+\Delta=2$ 正好等于真实值；
    - 估计（在 D 中用 $f+\Delta$，不在 D 中用 $p_e=2$）：a 5（误差 0），e 3（误差 2），b 2（误差 0），c 2（误差 1），d 2（误差 1）。最大误差 2，按分数算 $2/10=0.2\le 1/M=1/3$，符合 [Slide 40](#s40)。

!!! warning "易错点"
    1. **课件版本会一次删除所有** $f+\Delta\le p_e$ 的条目，可能一次删好几个（上例第 5、8 步各删两个）。删完后 D 不满，接下来的新项直接加入，不再重新算 $p_e$。（补充：Metwally 等的原始 Space-Saving 每次只替换一个最小计数器，课件版本是变体。考试按课件。）
    2. 新条目的 $\Delta$ 用**当前** $p_e$，即使这次 D 没满、没有重新计算 $p_e$（上例第 7 步）。
    3. 输出规则是 $f+\Delta\ge sN$，与前两个算法的 $f+\varepsilon N\ge sN$ **不同**。
    4. $p_e$ 只在 D 满且有新项到来时更新，而且只会增大，不会变小。

!!! tip "考点"
    历年课堂练习 EX10 Q2 的问法："Suppose the algorithm can store at most 4 entries. After reading the 10th/11th/12th data event, what storage content does the algorithm store?" 然后求输出。写法参照上表：每次 D 满时写出 "$p_e\leftarrow\min\{f+\Delta\}=\ldots$；remove … ；insert …"。


### ✍️ 练习 · 2026 课堂练习 Ex.10 Q2 · Space-Saving 手算全过程 { #EX26-6Nov-2 }

<span class="src src-ex26">2026 课堂练习 Ex.10 Q2（6 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 38](#s38)、[Slide 39](#s39)

历年同题：历年课堂练习 EX10 Q2（Fall 2019）。2019 年的参考答案缺 (d)，2026 年老师课上补全了 (d)。

!!! question "题目（原文）"
    *（题面取自同一练习的 Fall 2019 版本；2026 年老师课上的答案与之逐项一致。）*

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
    **回顾算法（[Slide 39](#s39)），M = 4**

    - D 存 (e, f, Δ)，全局变量 $p_e$ 初始为 0。
    - e 到达：在 D 中 → f 加 1；不在 D 中 → 若 D 已满（4 个条目），先令 $p_e\leftarrow\min_{e\in D}\{f+\Delta\}$，并删除**所有** $f+\Delta\le p_e$ 的条目；然后加入 $(e,1,p_e)$。
    - 输出：$f+\Delta\ge sN$ 的 item。

    **(a) 读完前 10 个数据**

    前 10 个数据只涉及 I4、I1、I3、I2 四个 item，D 从来没有在“满了又来新 item”的情况下被更新，所以 $p_e=0$，所有 Δ = 0，计数精确：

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

    （老师把 I5 写在 I3 空出来的位置上，所以顺序和 2019 版不同，内容一样。）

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

    **Δ 的含义**：I5 在第 11 个时刻被插入时，它之前可能已经出现过、但没被记录。课件版本里 $p_e$ 是“一个不在 D 中的 item 最多可能已经出现过的次数”，所以新条目的 Δ 设为 $p_e$，$f+\Delta$ 就是它真实频率的**上界**。

    **考场标准答法（English）**：(a) $p_e=0$; D = {(I4,3,0), (I1,4,0), (I3,1,0), (I2,2,0)}. (b) $p_e\leftarrow\min_{e\in D}(f+\Delta)=1$; remove all entries with f + Δ ≤ $p_e$ (i.e., (I3,1,0)); insert (I5,1,1). (c) $p_e\leftarrow 2$; remove (I5,1,1) and (I2,2,0); insert (I7,1,2), so D = {(I4,3,0), (I1,4,0), (I7,1,2)}. (d) sN = 6. No item has f + Δ ≥ 6, so the output is empty.

!!! warning "易错点"
    - 课件版本是删除 **所有** $f+\Delta\le p_e$ 的条目，可能一次删多个（(c) 删了 2 个），删完 D 不一定是满的。这和教科书上“只替换一个最小计数器”的版本不同，考试按课件来。
    - 新条目是 $(e,1,p_e)$：f 从 1 开始，Δ = 当前 $p_e$。
    - $p_e$ 只在“D 满且来了新 item”时才更新，并且一直保留到下次更新。
    - 输出规则是 **f + Δ ≥ sN**，和 Sticky Sampling / Lossy Counting 的 f + εN ≥ sN 不同，千万别混。
    - 输出为空时要明确写 “empty / no frequent item”。

### Slide 40 · 最大误差 E ≤ 1/M { #s40 }

![L13 Slide 40](../assets/slides/L13/s040.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Greatest Error（最大误差）**：设 $E$ 为**任何**估计频率中的最大误差，则

$$
E\le\frac{1}{M}
$$

- **ε-deficient synopsis**：如果 $E\le\varepsilon$，Space-Saving 就得到 ε-deficient 摘要。

**$E$ 是"分数"形式的误差**：$E$ 是"误差的次数 ÷ $N$"。老师 2026 年 11 月 6 日的课堂笔记举例（$N=100$）：

| 项 | 真实频率 $f_0$ | 估计频率 | 误差（次数） | 误差（分数） |
|---|---|---|---|---|
| $I_1$ | 10 | 8 | 2 | 2/100 |
| $I_2$ | 7 | 7 | 0 | 0/100 |
| $I_3$ | 5 | 4 | 1 | 1/100 |
| … | … | … | … | … |
| $I_7$ | 25 | 20 | 5 | 5/100 |

所有项里误差分数最大的是 5/100，所以 $E=5/100$。$E\le\frac{1}{M}$ 等价于：每个项的估计误差**次数** $\le\frac{N}{M}$。

**为什么 $E\le 1/M$（推导，本站补充）**：

1. 任何时刻所有条目的 $f+\Delta$ 之和**不超过** $N$。已有的项再出现，某个 $f$ 加 1，和加 1。D 满时删除 $k$ 个 $f+\Delta=p_e$ 的条目，和减少 $kp_e$；之后这 $k$ 个空位依次被新项 $(e,1,p_e)$ 填上，每填一个和增加 $1+p_e$。填满 $k$ 个空位共增加 $k(1+p_e)$，抵消删除的 $kp_e$ 后净增 $k$，正好对应这 $k$ 个新数据。所以和始终不超过已读数据的个数 $N$。
2. D 满时有 $M$ 个条目，和 $\le N$，所以最小值 $p_e=\min\{f+\Delta\}\le\frac{N}{M}$。
3. 每个条目的误差 $\le\Delta\le p_e\le\frac{N}{M}$；不在 D 中的项，真实频率 $\le p_e\le\frac{N}{M}$，误差也不超过它。除以 $N$ 得 $E\le\frac{1}{M}$。

**什么时候是 ε-deficient**：$E\le\varepsilon$ 时，误差 $\le\varepsilon N$，条件 2 成立。条件 1：真频繁项的上界 $f+\Delta\ge f_0\ge sN$，一定输出（它若不在 D 中，真实频率 $\le p_e\le\varepsilon N<sN$，矛盾）。条件 3：$f_0<(s-\varepsilon)N$ 时 $f+\Delta\le f_0+\varepsilon N<sN$，不输出。所以只要选 **$M\ge 1/\varepsilon$**，就有 $E\le 1/M\le\varepsilon$。例如 $\varepsilon=0.01$ 只需 $M=100$ 个条目。

!!! tip "考点"
    1. 记住结论 "$E\le 1/M$"（error in fraction），以及 "Space-Saving computes an ε-deficient synopsis if $E\le\varepsilon$"。
    2. 计算题常把内存换成字节：可存条目数 = 可用字节 ÷ 每条目字节数，再求 $1/M$（见 [Slides 45–46](#s45) 的 Final 2019 Q10）。
    3. 历年作业 HW3 Q4 还考了"在某个具体数据流上误差能有多大 / 多小"。$1/M$ 是对**任何**数据流都成立的通用上界，具体数据流上的误差可能更小。


### ✍️ 练习 · 历年作业 HW3 Q4 · Space-Saving 误差的最大值与最小值 { #PHW3-Q4 }

<span class="src src-hwpast">历年作业 HW3 Q4（20 Marks）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 38](#s38)、[Slide 39](#s39)、[Slide 40](#s40)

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

    下面补全每个答案背后的推理（本站补充讲解）。

    **准备：Δ 从哪里来？** 按 [Slide 39](#s39)，只有“D 已满（1000 个条目）且来了一个不在 D 中的 item”时，才会令 $p_e\leftarrow\min_{e\in D}(f+\Delta)$ 并把新条目设为 $(e,1,p_e)$。所以**一个条目的 Δ 就是它被插入那一刻的 $p_e$**。$p_e$ 越大，误差越大。

    **(a) $n_{max}=1000$**

    - 若 n ≤ 1000：第 k 个**不同**的 item 第一次出现时，D 里最多只有 k − 1 ≤ 999 个条目，没满，直接加入，不会触发更新。$p_e$ 永远是 0，所有 Δ = 0，误差为 0，**对任何数据流都成立**。
    - 若 n = 1001：第 1001 个不同 item 到达时 D 必然已满，$p_e=\min(f+\Delta)\ge1$（每个条目的 f 至少为 1），这个新条目的 Δ ≥ 1，误差 > 0。

    所以使“任何数据流误差都为 0”的最大 n 是 **1000**（= M）。

    **(b)(i) n = 1001 时最大误差 99/100,000**

    关键事实（可以验证）：**每当 D 满着时，D 中所有条目的 $f+\Delta$ 之和恰好等于目前已读的数据个数。**

    ??? note "为什么？（选读）"
        考察量 $\Phi=\sum_{D}(f+\Delta)+(M-\lvert D\rvert)\,p_e$。每读一个数据，Φ 恰好加 1：

        - 已有 item 到达：某个 f 加 1，Φ 加 1。
        - 新 item 到达且 D 未满：加入 $(e,1,p_e)$，和式加 $p_e+1$，空位少 1 个，第二项减 $p_e$，净加 1。
        - 新 item 到达且 D 已满：新的 $p_e$ 等于最小的 $f+\Delta$。被删的 k 个条目的 $f+\Delta$ 都恰好等于 $p_e$，和式减 $k\,p_e$；再加入 $(e,1,p_e)$，和式加 $p_e+1$，空位变成 k − 1 个，第二项为 $(k-1)p_e$。净变化 $= -k\,p_e+p_e+1+(k-1)p_e=+1$。

        初始 Φ = 0，所以 Φ 永远等于已读个数。D 满时第二项为 0，于是 $\sum_D(f+\Delta)$ = 已读个数。

    于是，若第 100,000 个数据触发了更新，那么更新前 D 满着，和 = 99,999，1000 个条目的最小值不超过平均值：

    $$
    p_e=\min_{e\in D}(f+\Delta)\le\left\lfloor\frac{99{,}999}{1000}\right\rfloor=99
    $$

    更早的更新时已读个数更少，$p_e$ 只会更小。所以任何条目的 Δ ≤ 99，误差 ≤ 99/100,000。

    能取到 99 的数据流：前 99,999 个数据里，999 个 item 各出现 100 次，另 1 个 item 出现 99 次（共 1000 个不同 item，从不触发更新）；第 100,000 个数据是第 1001 个不同的 item → $p_e=99$，加入 (new, 1, 99)，误差 = **99/100,000**。注意它比课上的通用上界 $\frac1M=\frac{100}{100{,}000}$ 略小，正是题目提醒的 “the error bound learnt in class is very general”。

    **(b)(ii) n = 1001 时最小误差 1/100,000**

    至少会有一次更新（见 (a)），且每个条目的 $f\ge1$，所以 $p_e\ge1$，误差 ≥ 1/100,000。能取到：让某个 item 只出现 1 次，D 满后第 1001 个不同 item 到达，$p_e=1$，删掉那个只出现 1 次的条目，加入 (new, 1, 1)；之后只重复已在 D 中的 item。误差 = **1/100,000**。

    **(c)(i) n = 10,000 时最大误差仍是 99/100,000**

    (b)(i) 的上界推导与 n 无关，所以仍然 ≤ 99/100,000。能取到：先让 10,000 个不同 item 各出现一次地“流过”内存，再不断重复 D 中现存的 item，把它们的 $f+\Delta$ 抬到 999 个为 100、1 个为 99（此时恰好读了 99,999 个）；最后第 100,000 个数据是一个早先被删掉的 item，它被当作新 item 插入，Δ = 99。

    **(c)(ii) n = 10,000 时最小误差 9/100,000**

    - 每次更新后 $p_e$ **至少增加 1**：更新时 D 中每个条目要么在上次更新时幸存（当时 $f+\Delta>p_e^{old}$），要么是之后插入的（$f+\Delta\ge p_e^{old}+1$）。
    - 每次更新最多“放进”1000 个新的不同 item（触发更新的 1 个 + 腾出来的最多 999 个空位）。
    - 前 1000 个不同 item 不需要更新，剩下 9000 个至少需要 9 次更新，所以最后 $p_e\ge9$，最后一轮插入的条目 Δ ≥ 9。
    - 能取到：每 1000 个不同 item 各出现 1 次为一轮，第 k 轮开始时 $p_e=k-1$，第 10 轮的条目 Δ = 9。

    所以最小误差为 **9/100,000**。官方也接受 10/100,000（计数约定稍有不同）。

    **考场标准答法（English）**：(a) 1000. If n ≤ M = 1000, every item gets its own entry and no replacement happens, so Δ = 0 for all items. (b)(i) 99/100,000. (ii) 1/100,000. (c)(i) 99/100,000. (ii) 9/100,000.

!!! warning "易错点"
    - 区分 “on **any** instances”（(a)，对所有数据流都要成立）和 “on a **single** instance”（(b)(c)，只要存在一个数据流能取到）。
    - 课上的 $E\le1/M$ 是对所有情况都成立的**通用上界**，不一定能取到。本题的最大值 99/100,000 比 1/M = 100/100,000 小一点。
    - 误差定义为 Δ/N，分母是 N = 100,000，不是 M。

### Slide 41 · 三个算法总比较 { #s41 }

![L13 Slide 41](../assets/slides/L13/s041.jpg){ .slide loading=lazy }

**这一页在说什么**：在 [Slide 33](#s33) 的表（$s=0.02$，$\varepsilon=0.01$，$\delta=0.1$，$N=10^9$；Sticky Memory = 1243，Lossy Memory = 1612）上加了一行：

| | ε-deficient synopsis | Memory Consumption |
|---|---|---|
| Sticky Sampling | $1-\delta$ confidence | $\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（= 1243） |
| Lossy Counting | 100% confidence | $\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（= 1612） |
| **Space-Saving** | **100% confidence where $E\le\varepsilon$** | **$M$** |

气泡：**Memory can be very large (e.g., 4,000,000). Since $E\le 1/M$, the error is very small.**

**解读**：

- Space-Saving 是**确定性**的：只要 $E\le\varepsilon$（即 $1/M\le\varepsilon$），就 100% 满足 ε-deficient。
- 它的内存就是用户给的 $M$，**固定不变**，与 $N$ 无关。
- 内存够大时误差极小：$M=4{,}000{,}000$ 时 $E\le\frac{1}{4{,}000{,}000}=2.5\times 10^{-7}$。
- 反过来，要达到 $\varepsilon=0.01$，Space-Saving 只要 $M=100$ 个条目，远少于 Sticky 的 1243 和 Lossy 的 1612。（每个条目存 $(e,f,\Delta)$ 三个数，比 Sticky 的 $(e,f)$ 多一个字段，但条目数的差距大得多。）

!!! tip "考点"
    "What are the differences between Lossy Counting and Space-Saving?" 标准要点（参考历年作业 HW3 Q1(d) 官方答案）：

    1. *Lossy Counting requires an error parameter ε, from which we can deduce the memory storage; Space-Saving requires a memory parameter M, from which we can deduce the error ($E\le 1/M$).*
    2. *Given the same memory, Space-Saving has a smaller error than Lossy Counting.*（理由：用 $m$ 个条目时，Lossy Counting 的 ε 满足 $\frac{1}{\varepsilon}\ln(\varepsilon N)=m$，$N$ 较大时 $\ln(\varepsilon N)>1$，所以 $\varepsilon>\frac{1}{m}$；Space-Saving 的误差是 $\frac{1}{m}$。）
    3. *Lossy Counting's memory grows with N; Space-Saving's memory is fixed (M).*
    4. *Output rule: Lossy Counting uses $f+\varepsilon N\ge sN$; Space-Saving uses $f+\Delta\ge sN$.*


### ✍️ 练习 · 2026 HW3 Q2 · Sticky Sampling 的 ε-deficient 证明与三算法比较 { #HW26-3-Q2 }

<span class="src src-hw26">2026 HW3 Q2（20 Marks）</span> <span class="ans ans-official">有官方解答（历年同题）</span> 知识点：[Slide 18](#s18)、[Slide 21](#s21)、[Slide 24](#s24)、[Slide 25](#s25)、[Slide 29](#s29)、[Slide 30](#s30)、[Slide 31](#s31)、[Slide 39](#s39)、[Slide 40](#s40)、[Slide 41](#s41)

历年同题：历年作业 HW3 Q1(b)(c)(d)，题面逐字相同。2026 HW3 尚未公布官方解答，下面忠实呈现历年同题的**官方解答**，并逐步讲透。

!!! question "题目（原文）"
    Q2 [20 Marks]

    (a) Consider Sticky Sampling Algorithm.
    Prove that Sticky Sampling Algorithm has an ε-deficient synopsis with probability at least 1-δ.
    (Hints: You can read the paper about Sticky Sampling Algorithm for reference. The proof there is too brief. Please use your own words and elaborate the proof in this question.)

    (b) What are the differences between Sticky Sampling Algorithm and Lossy Counting Algorithm?

    (c) What are the differences between Lossy Counting Algorithm and Space-Saving Algorithm?

??? success "分步解析与答案"
    !!! note "前置知识：证明里用到的 4 个数学工具"
        1. **独立重复试验**：每次成功概率 p、失败概率 1 − p。“先失败 C 次、再成功 1 次”的概率是 $(1-p)^C\,p$（几何分布）。
        2. **几何级数**：当 $0\lt x\lt 1$ 时，$\sum_{k=K}^{\infty}x^k=\frac{x^K}{1-x}$。
        3. **重要极限与不等式**：$\lim_{N\to\infty}\left(1-\frac{t}{N}\right)^N=e^{-t}$；并且对任意实数 x 都有 $1-x\le e^{-x}$，所以 $\left(1-\frac tN\right)^{N}\le e^{-t}$ 对每个 N 都成立。
        4. **并集界（union bound）**：$P(A_1\cup\cdots\cup A_k)\le P(A_1)+\cdots+P(A_k)$。“至少有一件坏事发生”的概率不超过各坏事概率之和，不需要事件独立。

    ---

    **(a) 证明（官方解答 + 逐步讲解）**

    **符号**：N 为已读的数据总数；$f_0$ 为元素 e 的真实频率；$\tilde f$ 为存储的频率；r 为当前采样率；$t=\lceil\frac1\varepsilon\ln(s^{-1}\delta^{-1})\rceil$（[Slide 21](#s21)；官方解答里写的 log 就是自然对数 ln）。

    **准备 1：$\frac1r\ge\frac tN$**

    官方：The first 2t elements find their way into S. When the sampling rate is r ≥ 2, we have N = rt + Δ, where Δ ∈ [1, rt).

    $$
    N=rt+\Delta\quad\Rightarrow\quad\frac1r=\frac{t+\frac{\Delta}{r}}{N}\quad\Rightarrow\quad\frac1r\ge\frac tN
    $$

    讲解：

    - 这里的 Δ 只是“多出来的数据个数”，和 Lossy Counting 的 Δ 无关。
    - 看 [Slide 21](#s21) 的表，采样率为 r 的那一段是第 $rt+1\sim2rt$ 个数据（r = 2 对应 2t+1 ~ 4t，r = 4 对应 4t+1 ~ 8t），所以当前 N 比 rt 多出 Δ。
    - 第二步：把 $N=rt+\Delta$ 两边同除以 $rN$，得 $\frac1r=\frac{t+\Delta/r}{N}$。
    - 第三步：$\Delta/r>0$，去掉它分子变小，所以 $\frac1r\ge\frac tN$。
    - 直观：采样率 r 大约是 N/t 的量级，不会“落后”于数据量太多。

    **准备 2：$\tilde f\le f_0$，误差从哪里来**

    官方：Consider an element e in S. The stored frequency $\tilde f$ of e is at most the true frequency $f_0$ of e. Why is the value of $\tilde f$ different from $f_0$? This is because the stored frequency $\tilde f$ is deducted by tossing a coin repeatedly. If the outcome is "tail", the stored frequency will be decremented. The reason why e still remains in S is that the outcome of the last toss is "head". Note that

    $$
    P(\text{Head})=\frac1r\qquad\text{and}\qquad P(\text{Tail})=1-\frac1r
    $$

    讲解：$\tilde f$ 只在 e 真的到达时才加 1，从不凭空增加，所以**只会少计、不会多计**。少计有两种来源，Lemma 1 会用到：

    - ① 采样率改变时抛到 tail，f 减 1；
    - ② e 不在 S 中时到达，以概率 $\frac1r$ 插入，**插入失败**的那次出现就没记上。

    抛硬币的概率按课件约定 $P(\text{head})=\frac1r$（[Slide 24](#s24)）。

    **证明结构（官方）**

    - **Part A**：先证明 with confidence at least 1 − δ，$f_0-\tilde f\le\varepsilon N$。
    - **Part B**：再用 Part A 的结果证明算法输出满足 ε-deficient synopsis 的三个条件。

    **Part A**

    > **Lemma 1** Let C be a non-negative integer. $\text{Prob}(f_0-\tilde f=C)\le\frac1r\left(1-\frac1r\right)^C$, where r is the current sampling rate.

    官方证明（整理）：

    - Let x be the total number of the changes of sampling rate. Let $r_i$ be the sampling rate at the i-th time of changing sampling rate.
    - **第一种情形**：每个边界之后，该 item 的条目都还在内存中。在第 i 次改变采样率时，e 的存储频率被减了 $n_i$ 次（抛出了 $n_i$ 个 tail），每个 tail 的概率 $P(\text{tail})=1-\frac1{r_i}\le1-\frac1{r_x}$。
    - **第二种情形**：在第 i 个边界之后，该 item 的条目不在内存中。在两个相邻边界之间 e 到达但插入失败（unsuccessful insertion），概率 $1-\frac1{r_i}\le1-\frac1{r_x}$。
    - 官方的两张时间轴示意图合起来就是：

    ```text
     数据编号: 1 ........ 2t ......... 4t ......... 8t ......
                          ┆ r1          ┆ r2          ┆ r3
     情形一：         n1 个 tail    n2 个 tail    n3 个 tail
     情形二：             ┆  ↶ 插入失败 ┆             ┆
     每一次“丢一个计数”的概率都 ≤ 1 − 1/r_x
    ```

    - Just after the x-th time of changing sampling rate, $f_0-\tilde f$ is equal to C，也就是一共发生了 C 次 frequency loss。每次 loss 要么是边界处抛到 tail，要么是两个边界之间的插入失败，概率都 ≤ $1-\frac1{r_x}$。
    - e 仍在内存中，说明最后一次抛硬币是 head，概率 $\frac1{r_x}$。因此

    $$
    P(\text{there are C times of frequency loss of } f_0)\le\frac1{r_x}\left(1-\frac1{r_x}\right)^C
    $$

    讲解：这正是前置知识 1 的“先失败 C 次、再成功 1 次”。这里 $r_x$ 就是当前采样率 r，而且因为 $r_1\lt r_2\lt \cdots\lt r_x$，每次失败的概率都被 $1-\frac1{r_x}$ 从上面盖住。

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

    逐行讲解：

    1. “≥ εN” 拆成“恰好等于 εN、εN+1、εN+2、……”的概率之和。
    2. 每一项用 Lemma 1 放大。
    3. 提出公因子 $\frac1r$。
    4. 方括号里是首项 $(1-\frac1r)^{\varepsilon N}$、公比 $(1-\frac1r)$ 的几何级数，用前置知识 2 求和，分母 $1-(1-\frac1r)=\frac1r$。
    5. $\frac1r$ 与分母 $\frac1r$ 约掉。
    6. 由准备 1，$\frac1r\ge\frac tN$，所以 $1-\frac1r\le1-\frac tN$，底数变大，幂也变大。
    7. $\left(1-\frac tN\right)^{\varepsilon N}=\left[\left(1-\frac tN\right)^{N}\right]^{\varepsilon}\le\left(e^{-t}\right)^{\varepsilon}=e^{-\varepsilon t}$（前置知识 3）。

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

    讲解：

    - 为什么频繁元素最多 $\frac1s$ 个？每个频繁元素至少出现 sN 次，而总共只有 N 次出现，所以个数 × sN ≤ N。
    - 第一行用 union bound（前置知识 4）：至多 $\frac1s$ 个“坏事件”，每个的概率 ≤ $e^{-\varepsilon t}$（Lemma 2），不需要独立。
    - 第三行：向上取整使指数里的数变大，$e^{-(\cdot)}$ 变小，所以是 ≤。
    - 最后一行：$e^{-\ln(s^{-1}\delta^{-1})}=\frac{1}{s^{-1}\delta^{-1}}=s\delta$，再除以 s 得 δ。**这就是为什么 t 要取 $\frac1\varepsilon\ln(s^{-1}\delta^{-1})$**：t 恰好设计成让失败概率不超过 δ。

    > **Lemma 4** With confidence at least 1 − δ, $f_0-\tilde f\le\varepsilon N$ ……(1)

    官方证明：The probability that each frequent element has $f_0-\tilde f\le\varepsilon N$ = 1 − (probability that at least one of the frequent elements has $f_0-\tilde f\ge\varepsilon N$) ≥ 1 − δ.（the boundary case, i.e., when $f_0-\tilde f=\varepsilon N$, is not handled here for the sake of simplicity）In other words, $\text{Prob}(f_0-\tilde f\le\varepsilon N)\ge1-\delta$. Lemma 4 is the result for Part A.

    讲解：“每个都好” 是 “至少一个坏” 的对立事件，用 1 减即可。

    **Part B：检查 ε-deficient synopsis 的三个条件（[Slide 18](#s18)）**

    - **Condition 2**（估计频率与真实频率之差 ≤ εN）：就是 (1)，以至少 1 − δ 的置信度成立。
    - **Condition 1**（无 false negative）：Consider an item with true frequency $f_0\ge sN$. From (1),

    $$
    \tilde f+\varepsilon N\ge f_0\ \Rightarrow\ \tilde f+\varepsilon N\ge sN
    $$

    That is, an item with true frequency $f_0\ge sN$ has $\tilde f+\varepsilon N\ge sN$ during the execution of the algorithm, so this item is in the algorithm output（输出规则 $f+\varepsilon N\ge sN$，[Slide 24](#s24)）。Thus, the first condition is satisfied.

    - **Condition 3**（真实频率小于 $(s-\varepsilon)N$ 的 item 报成 infrequent）：Consider an item with true frequency $f_0\le(s-\varepsilon)N$. Thus,

    $$
    f_0\le sN-\varepsilon N\ \Rightarrow\ f_0+\varepsilon N\le sN\ \Rightarrow\ \tilde f+\varepsilon N\le sN\quad(\text{since }\tilde f\le f_0)
    $$

    We conclude that this item is NOT in the algorithm output (i.e., it is classified as an infrequent item). Thus, the third condition is satisfied.

    讲解：课件的 Condition 3 写的是 “less than $(s-\varepsilon)N$”。取严格小于时上式全部变成 <，于是 $\tilde f+\varepsilon N\lt sN$，严格不满足输出规则。注意 Condition 3 用的是 $\tilde f\le f_0$，**这一步是确定性的，不需要概率**。

    **结论**：三个条件同时以至少 1 − δ 的概率成立，所以 Sticky Sampling 以至少 1 − δ 的概率得到 ε-deficient synopsis（即 [Slide 25](#s25) 的结论）。∎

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

    讲解（结合 [Slide 31](#s31)–[Slide 33](#s33) 的比较表）：

    | | Sticky Sampling | Lossy Counting |
    |---|---|---|
    | 类型 | probabilistic（随机采样、抛硬币） | deterministic |
    | ε-deficient synopsis | $1-\delta$ confidence | 100% confidence |
    | 参数 | s, ε, δ | s, ε |
    | 条目 | (e, f) | (e, f, Δ) |
    | 内存 | $\lceil\frac2\varepsilon\ln(s^{-1}\delta^{-1})\rceil$（平均） | $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ |
    | 例：s = 0.02, ε = 0.01, δ = 0.1 | 一直是 1243 | N = 1000 时 231，$10^6$ 时 922，$10^9$ 时 1612 |

    第 2 点的核心对比：Lossy Counting 的内存公式里 ε 和 N 以 εN 的形式一起出现，会随数据流变长而不断增长；Sticky Sampling 的平均内存只由 s、ε、δ 决定，**不随 N 增长**。考场上把官方这两点写出来，再配上表中的“置信度 1 − δ vs 100%”和两条内存公式（注明一个与 N 无关、一个随 N 增长），最为稳妥。

    **(c) Lossy Counting vs Space-Saving**

    官方答案：

    1. Lossy Counting Algorithm requires an error parameter ε which we can deduce the memory storage. Space-Saving Algorithm requires the memory parameter M which we can deduce the error.
    2. Given the same memory (i.e., the max. memory that we can use), Space-Saving Algorithm has smaller error than Lossy Counting Algorithm.

    讲解（结合 [Slide 37](#s37)–[Slide 41](#s41)）：

    | | Lossy Counting | Space-Saving |
    |---|---|---|
    | 用户给的参数 | 误差 ε → 推出内存 $\lceil\frac1\varepsilon\log(\varepsilon N)\rceil$ | 内存 M → 推出误差 $E\le\frac1M$ |
    | 内存 | 随 N 增长 | 固定为 M 个条目 |
    | 删除时机 | 每到桶边界，删 $f+\Delta\le b_{current}$ | D 满且来新 item 时，删 $f+\Delta\le p_e$ |
    | 新条目 | $(e,1,b_{current}-1)$ | $(e,1,p_e)$ |
    | 输出规则 | $f+\varepsilon N\ge sN$ | $f+\Delta\ge sN$ |
    | 保证 | 100% confidence | 100% confidence where $E\le\varepsilon$ |

    [Slide 41](#s41) 的例子：内存可以给得很大（如 4,000,000 个条目），由 $E\le1/M$ 知误差非常小。同样的内存下 Space-Saving 误差更小，就是官方第 2 点。

    **(b)(c) 考场标准答法（English）**：直接写官方的两条，每条一句；有余力再补一句理由，例如 "Sticky Sampling guarantees an ε-deficient synopsis with probability at least 1 − δ, while Lossy Counting guarantees it with 100% confidence."

!!! warning "易错点"
    - 搞反谁是概率型：**只有 Sticky Sampling 是 probabilistic**，Lossy Counting 和 Space-Saving 都是 deterministic。
    - 内存是否随 N 增长：Lossy Counting 的 $\frac1\varepsilon\log(\varepsilon N)$ 随 N 增长；Sticky Sampling 平均约 $\frac2\varepsilon\ln(s^{-1}\delta^{-1})$，与 N 无关；Space-Saving 固定为 M。
    - 输出规则：Sticky / Lossy 用 $f+\varepsilon N\ge sN$，Space-Saving 用 $f+\Delta\ge sN$。
    - 抛硬币的概率按**课件约定** $P(\text{head})=\frac1r$（[Slide 24](#s24)），证明里的 Lemma 1 也是基于这个约定。原论文用的是公平硬币，考试按课件写。
    - 证明里 t 的定义用的是 **ln**；union bound 只对**频繁元素**（至多 1/s 个）用，不是对所有元素。

## 滑动窗口上的数据流挖掘 { #sec-1-sliding-window }

### Slide 42 · 路线图：进入滑动窗口 { #s42 }

![L13 Slide 42](../assets/slides/L13/s042.jpg){ .slide loading=lazy }

与 [Slide 8](#s8) 相同的两部分大纲，这次圈出第二部分 **Data Streams with Sliding Window**。整个数据流的部分讲完了，接下来讲只看最近数据的滑动窗口（概念见 [Slide 7](#s7)）。

### Slide 43 · 滑动窗口上的三类任务：频繁项集 { #s43 }

![L13 Slide 43](../assets/slides/L13/s043.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 Data Streams with Sliding Window，下列 Association、Clustering、Classification，Association 被圈出，气泡写 **Frequent pattern/itemset**。

**与 [Slide 9](#s9) 的区别**：Slide 9 写的是 "pattern/**item**"（单个项），这里写的是 "pattern/**itemset**"（项集）。也就是说，滑动窗口部分讨论的是窗口内的**频繁项集**挖掘，与 L02 的问题相同，只是数据范围限定为"最近的窗口"。

### Slide 44 · 滑动窗口中的频繁项集挖掘 { #s44 }

![L13 Slide 44](../assets/slides/L13/s044.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Mining Frequent Itemsets in a sliding window**（在滑动窗口中挖频繁项集）。
- 例：事务 $t_1$: $I_1\ I_2$；$t_2$: $I_1\ I_3\ I_4$；……
- 右图：一排数据点 $t_1,t_2,\ldots$，黄色双箭头 "Sliding window" 只覆盖右边最近的一段事务。
- 目标：**To find frequent itemsets in a sliding window**。

!!! note "前置知识：项集的支持度"
    项集 $X$ 的支持度是**包含** $X$ 的事务个数（[L02](L02-association-rules.md)）。在滑动窗口里，只数**窗口内**的事务。

!!! example "例子（本站自拟）"
    窗口大小为 3 条事务，阈值为 2。
    窗口 = {$t_2$: $I_1I_3I_4$，$t_3$: $I_1I_3$，$t_4$: $I_3I_4$}：
    $\{I_1\}$ = 2，$\{I_3\}$ = 3，$\{I_4\}$ = 2，$\{I_1,I_3\}$ = 2，$\{I_3,I_4\}$ = 2 都频繁；$\{I_1,I_4\}$ = 1 不频繁。
    来了 $t_5$ 后窗口变为 {$t_3,t_4,t_5$}，$t_2$ 滑出，$\{I_1\}$ 等的支持度都要相应减少。

**难点**：窗口滑动时既要**加入**新事务，又要**删除**过期事务的贡献。前面的摘要（如 Lossy Counting 的 D）只记"插入后出现了几次"，记不住每次出现是哪个时刻，所以无法精确地把过期数据减掉。下两页给出解决办法：按批处理。

### Slides 45–46 · 按批 (batch) 维护滑动窗口 { #s45 }
<span id="s46"></span>

![L13 Slide 46](../assets/slides/L13/s046.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图（逐步展示）"
    ![L13 Slide 45](../assets/slides/L13/s045.jpg){ .slide loading=lazy }
    ![L13 Slide 46](../assets/slides/L13/s046.jpg){ .slide loading=lazy }

**第 45 页**：数据流被切成一批一批 (batch)：$B_1,B_2,B_3,B_4$。每批画成一个方框，内含 4 个数据点。每批下面有一个椭圆 **Storage**，表示这一批**单独**的摘要存储。上方黄色双箭头 **Sliding window** 覆盖 $B_1\sim B_4$，下方大括号写 **Last 4 batches**，即滑动窗口 = 最近 4 批。

**第 46 页**：新的一批 $B_5$（及其 Storage）到来。滑动窗口右移，覆盖 $B_2\sim B_5$，大括号 "Last 4 batches" 也移到 $B_2\sim B_5$。最左边 $B_1$ 的 Storage 指出一个气泡：**Remove the whole batch**（整批删除）。

**这套做法的思路**：

1. **一批一个摘要**：每一批数据单独用一个整个数据流的算法（如 Space-Saving）做摘要，存在各自的 Storage 里，批与批之间互不干扰。
2. **整批过期**：窗口一次滑动一整批。最老的一批过期时，直接把它的整个 Storage 扔掉，不需要从混在一起的计数里"减掉"旧数据。这就绕开了 [Slide 44](#s44) 提到的难点。
3. **查询时合并**：要回答"最近 4 批里哪些项频繁"，把 4 个 Storage 里同一个项的估计频率**加起来**，再和 $sN$（$N=4B$，$B$ 为批大小）比较。
4. **代价**：窗口只能按"整批"移动，在批的中间时刻无法精确对应"最近 $4B$ 个数据"（见下面易错点）。

**用 Space-Saving 做每批摘要时的误差分析**（Final 2019 Q10、历年作业 HW3 Q3、2026 HW3 Q3 的官方思路）：

- 记第 $i$ 个摘要为 $X_i$。项 $e$ 在 $X_i$ 里的估计 $h(e,X_i)$：若有条目 $(e,f,\Delta)$ 则取 $f+\Delta$，否则取 $X_i.p$（即该摘要的 $p_e$）。
- 合并估计：

    $$
    g(e)=\sum_{i=1}^{4}h(e,X_i),\qquad \text{output } e \text{ if } g(e)\ge sN,\ N=4B
    $$

- 每个摘要能存 $M$ 个条目，每批长 $B$，所以每批的误差次数 $\le\frac{B}{M}$；4 批合起来 $\le\frac{4B}{M}$；除以窗口长度 $N=4B$，得到的分数误差仍是

    $$
    \frac{4B/M}{4B}=\frac{1}{M}
    $$

!!! example "例子：Final 2019 Q10 的计算（官方解答思路）"
    存 4 个摘要的内存共 4096 bytes，平均分成 4 份，每份 $4096/4=1024$ bytes。每个摘要的 $p$ 占 4 bytes，剩 $1024-4=1020$ bytes 存条目。每个条目 $(e,f,\Delta)$ 占 12 bytes，可存 $1020/12=85$ 个条目，即 $M=85$。
    每个摘要的最大误差（分数）为 $1/85$。4 批合计误差次数 $\le\frac{4B}{85}$，除以 $N=4B$ 得最大误差 $\frac{1}{85}\approx 0.011765$。

!!! warning "易错点"
    1. **先扣除 $p$ 占的空间，再除以每个条目的字节数**，不要直接用 1024/12。
    2. 4 批合并**不会**让分数误差变成 $4/M$：误差次数变成 4 倍，窗口长度也变成 4 倍，比值不变。
    3. 不在某个摘要里的项，估计值取该摘要的 $p_e$，不是 0（因为 Space-Saving 用上界估计，这样才不会漏报）。
    4. 当前这一批还没读完时，需要另外的内存（Final 2019 Q10 的 $M_1$）暂存它的原始数据。如果查询时刻不在批边界上（历年作业 HW3 Q3(b)），最老的一批只有一部分还在窗口内，但摘要分不清哪部分新、哪部分旧，会额外引入误差。

!!! tip "考点"
    英文要点：*"We use a batch-based approach: the stream is divided into batches of size B, and a separate summary (storage) is kept for each of the last 4 batches. When a new batch arrives, the whole oldest batch (its summary) is removed. The estimated frequency of an item is the sum of its estimated frequencies in the 4 summaries, and an item is output if this sum ≥ sN where N = 4B. If each summary is a Space-Saving summary with M entries, the greatest error (in fraction) is 1/M."*


### ✍️ 练习 · 2026 HW3 Q3 · 用 Space-Saving 做批量滑动窗口频繁项 { #HW26-3-Q3 }

<span class="src src-hw26">2026 HW3 Q3（20 Marks）</span> <span class="ans ans-official">有官方解答（历年同题）</span> 知识点：[Slide 39](#s39)、[Slide 40](#s40)、[Slide 45](#s45)、[Slide 46](#s46)

历年同题：历年作业 HW3 Q3，题面逐字相同。2026 HW3 尚未公布官方解答，下面忠实呈现历年同题的**官方解答**并讲透。相关真题：[Final 2019 Q10](../papers/final-2019.md#q10) 用的是同一个算法，只是给出了具体字节数，要求算出数值。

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
    **思路**：[Slide 45](#s45)–[Slide 46](#s46) 的批量滑动窗口是：每个 batch 一个 storage，窗口 = 最近 4 个 batch，新 batch 读完时“Remove the whole batch”（整批丢掉最老的）。本题把每个 storage 换成一个 **Space-Saving 摘要**，再用 Space-Saving 的误差界 $E\le\frac1M$（[Slide 40](#s40)）算整体误差。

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

    讲解：

    - **为什么要 buffer（Part 1）**：当前 batch 还没读完，先原样存着；读完后对它跑 Space-Saving 得到摘要。
    - **窗口怎么滑**：新 batch 的摘要做好后，丢掉最老 batch 的摘要，其余依次“变老”一格，正是 [Slide 46](#s46) 的 “Remove the whole batch”。[Final 2019 Q10](../papers/final-2019.md#q10) 题面写成了：discard X1；X1 ← X2；X2 ← X3；X3 ← X4；X4 ← SpaceSaving(B_i)。
    - **为什么 4 份平分**：每份摘要的误差与它能存的条目数成反比。总内存固定时，4 份一样大才能让最坏情况的总误差最小（某一份变小，它的误差会变大）。
    - **为什么不在摘要里的 item 用 X.p**：一个不在摘要里的 item 在该 batch 中最多可能出现过 $p_e$ 次。取它作为上界，$f_e+\Delta_e$ 就是窗口内真实频率的**上界**，用 $\ge sN$ 判断就不会漏掉真正的频繁项（没有 false negative）。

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

    讲解：

    - 第一个式子用 [Slide 40](#s40) 的 $E\le\frac{1}{\text{条目数}}$，并把 $\frac{1}{(\frac{M-B}{4}-1)/m}$ 上下同乘 4 化简。
    - 每个 batch 有 B 个数据，误差个数 ≤ $\frac{4m}{M-B-4}\times B$。4 个 batch 加起来是 $\times4B$。
    - 再除以窗口长度 N = 4B 换回比例：**比例误差和单个 batch 的一样**。拼接 4 个摘要不会放大比例误差。
    - 代入 [Final 2019 Q10](../papers/final-2019.md#q10) 的数字（Part 2 = 4096 bytes，X.p 占 4 bytes，每个条目 12 bytes）：每份 1024 bytes，条目数 (1024 − 4)/12 = 85，误差 = 1/85 ≈ 0.011765。

    **(b)(i) 窗口不对齐时的算法设计（官方解答）**

    先弄清窗口由哪些数据组成：读了 100.5B 个数据，即完整的第 1–100 批，再加正在读的第 101 批的前 0.5B 个。最近 4B 个数据 =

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

    讲解：

    - **I 是精确的**：未满的 batch 还在 Part 1 的 buffer 里，是原始数据，可以精确数出 $f(e,I)$，误差为 0（Δ 部分写 + 0）。
    - **$B_1$ 的难点**：它的摘要只记录“整个 batch 里出现多少次”，分不出哪些在前一半（已过期）、哪些在后一半（仍在窗口内）。为了不漏报，取上界 $f+\Delta$。但窗口里最多只有 B₁ 的 0.5B 个数据，所以再和 0.5B 取 min，这就是 $Y_e$。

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

    讲解：$B_1$ 的误差为什么能到 0.5B？最坏情况是某 item 在 $B_1$ 里出现的位置全在已过期的前一半，真实贡献为 0，而我们估计成 0.5B。多出来的 $\frac18=\frac{0.5B}{4B}$ 是“窗口边界没对齐”带来的，**不会因为给摘要更多内存而变小**。

    **最终答案**

    - (a)(ii) $\dfrac{4m}{M-B-4}$（in fraction；in count 为 $\dfrac{16mB}{M-B-4}$）
    - (b)(ii) $\dfrac{3m}{M-B-4}+\dfrac18$（in fraction；in count 为 $\dfrac{12mB}{M-B-4}+0.5B$）

    其中 M = 总内存（bytes），B = batch 大小（buffer 占 B bytes），X.p 占 1 byte，每个条目占 m bytes（这些是官方解答自设的假设，答题时要写明）。

    **考场标准答法（English）**：Allocate B bytes as a buffer for the incoming batch and divide the remaining M − B bytes into 4 equal parts, one Space-Saving summary per recent batch. When a batch is complete, discard the oldest summary and summarize the new batch. For each item, estimate its frequency as $\sum(f+\Delta)$ over the 4 summaries (using X.p when the item is absent) and output it if the estimate ≥ sN with N = 4B. Each summary stores $[\frac{M-B}{4}-1]/m$ entries, so the greatest error in fraction is $\frac{4m}{M-B-4}$. For (b), B₁'s contribution is capped at 0.5B and the incomplete batch is counted exactly, which gives $\frac{3m}{M-B-4}+\frac18$.

!!! warning "易错点"
    - 题目问的是 **in fraction（比例）**：误差个数最后要除以窗口长度 4B，别停在个数上。
    - (b) 别忘了**部分过期的 $B_1$** 带来的 0.5B 误差（比例 1/8）。这一项和内存大小无关。
    - Space-Saving 的估计 $f+\Delta$ 是**高估**（上界），f 本身是低估。拼接时要用上界，才能保证没有 false negative。
    - 不在某个摘要里的 item，该 batch 的贡献不能当 0，而要用该摘要的 X.p（$p_e$）。
    - 字节数假设（X.p 占几个 byte、每个条目几 byte）不同，公式会不同。答题时先把假设写清楚。Final 2019 Q10 就给了具体数字（X.p 4 bytes，条目 12 bytes）。

## 本章知识点速查 { #summary }

**1. 基本量与 ε-deficient synopsis**

| 符号 | 含义 |
|---|---|
| $N$ | 当前流长度（已读数据个数 = 项的总出现次数） |
| $s$ | 支持度阈值（分数），频繁 ⇔ 真实频率 $\ge sN$ |
| $\varepsilon$ | 误差参数，允许误差 $\le\varepsilon N$ |
| $\delta$ | 置信参数（仅 Sticky Sampling），成功概率 $\ge 1-\delta$ |
| $M$ | 最多存储的条目数（仅 Space-Saving） |

三个条件（[Slide 18](#s18)）：(1) 无漏报；(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$；(3) $f_0<(s-\varepsilon)N$ 的项判为不频繁。灰色地带 $[(s-\varepsilon)N,sN)$ 允许误报。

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

1. 对数一律用**自然对数**；$t$、$w$、内存公式都要**上取整**，而且是算完再取整。
2. Sticky Sampling：已在 S 中的项**每次都计数**（不再抽样）。抛硬币时 $f$ 减到 0 立即删除并停止。硬币结果按顺序连续使用。
3. Lossy Counting：新条目 $\Delta=b_{\text{current}}-1$（按包含新数据的 $N$ 计算）；被删过的项再出现按新项处理；删除只在桶边界做，条件 "$\le$" 含等号。
4. Space-Saving：一次删**所有** $f+\Delta\le p_e$ 的条目；新条目 $\Delta=p_e$（当前值）；输出用 $f+\Delta$，不是 $f+\varepsilon N$。
5. 输出时的 $N$ 是**到目前为止读到的个数**，不是题目列出的数据总数。
6. ε-deficient 允许误报（灰色地带），不允许漏报。条件 3 是严格的 "<"。
7. Sticky Sampling 的内存"与 $N$ 无关"，不是"与 ε 无关"。
8. 按批滑动窗口用 Space-Saving：分数误差仍是 $1/M$；字节换算时先扣除 $p$ 占的空间。
9. 课件小瑕疵：Slide 7 标题应为 Sliding Window；Slide 17 的 $N=20$ 与 $10+8+12=30$ 不符。

**8. 与其他章节的联系**

- [L02 关联规则](L02-association-rules.md)：支持度、频繁项 / 项集的定义。本章的 $sN$ 就是"分数阈值 × 事务数"。
- [L03 FP-tree](L03-fp-tree.md)：静态数据上的频繁项集算法要多次扫描，数据流上做不到，这正是本章的出发点。
- [L14 其他数据流算法](L14-other-data-stream.md)：数据流上的聚类和分类（如 Hoeffding tree）。Hoeffding tree 同样用一个置信参数 $\delta$ 来控制"以高概率正确"，思路与 Sticky Sampling 的 $1-\delta$ 相通。
