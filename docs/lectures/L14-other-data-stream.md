# L14 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 14 · `14-otherDataStream.ppt` · 共 24 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q7(b) · Hoeffding tree：ε、分裂条件、Gain(Race)、是否分裂（同题 Final 2022 Q8(b)）](../papers/final-2019.md#q7b)；[历年 Final 2022 Q8(b) · Hoeffding 树：ε=0.097950、分裂条件、Gain(Race)=0.256918、不分裂](../papers/final-2022.md#q8b)
    - **本章作业 / 课堂练习（1 道，已嵌入讲义对应位置）**：[2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black)](#EX26-11Nov-1)

## 本章导学 { #intro }

**这一章解决什么问题？** 上一章 [L13](L13-data-stream.md#s6) 讲了**数据流 (data stream)** 上的关联分析，具体是找频繁项，用到 Sticky Sampling、Lossy Counting 和 Space-Saving。本章 “Other Data Stream Models” 把另外两大挖掘任务也搬到数据流上：

1. **聚类 (clustering)**：直接用 [L05](L05-other-clustering.md#s14) 学过的 **BIRCH**，因为它本来就是**增量的 (incremental)**、**可扩展的 (scalable)**。课件只用了 1 页（Slide 3）。
2. **分类 (classification)**：本章主体。静态数据上的 ID3 **决策树 (decision tree)** 要反复扫描整张表；数据流却源源不断，只能看一遍，也不能全部存下。解决方案是 **Hoeffding 树 (Hoeffding Tree)**：
    - 每个叶节点只存一组**计数器** $n(\text{attribute},\text{value},\text{class})$，用它们算**信息增益 (information gain)** 的估计值 $\overline{\text{Gain}}$；
    - 只有当“最好属性 $A$”与“第二好属性 $B$”的估计增益之差大于 $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$ 时才分裂节点，这样能以至少 $1-\delta$ 的概率保证 $A$ 真的比 $B$ 好。

**全章的逻辑链**

1. **静态数据**（复习 [L08](L08-classification.md#s12)）：ID3 用全部 8 条记录算 Gain，根节点选 Child，再在 child=no 节点选 Income（Slides 5–7）。
2. **数据流不能存原始数据**：每个叶节点只存计数器，每来一个点就把对应的计数器加 1（Slide 9）。
3. **数据流不能等数据到齐**：只能用“目前读到的 $N$ 个点”估计 Gain，记作 $\overline{\text{Gain}}$。$N$ 太小时估计可能选错属性（Slides 10–12）。
4. **解决办法**：读到“足够多”的点再决定是否分裂。“足够多”用 **Hoeffding 界 (Hoeffding bound)** 来量化（Slides 13–15）。
5. **完整算法与运行动画**（Slides 16–24）。

**学习路线（全章 24 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–3](#s1) | 开场与数据流上的聚类 | 三类任务提纲；BIRCH 的两个优点：Incremental、Scalable |
| [4–7](#s4) | 先复习静态决策树 | 静态数据挖掘流程；ID3 在 8 条记录上：Gain(Child)=0.5488 最大，child=no 处 Gain(Income)=0.7219 最大 |
| [8–9](#s8) | 数据流上的决策树只存计数器 | 无界数据、实时处理；每个叶节点 12 个计数器 $n(\cdot,\cdot,\cdot)$ |
| [10–13](#s10) | 估计的信息增益可能出错 | 前 8 个点 vs 整个数据流；换 8 个点就选错（Income 而不是 Child）；$\overline{\text{Gain}}\to\text{Gain}$ |
| [14–15](#s14) | Hoeffding 界 | 分裂条件 $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$；$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$，$R=\log c$ |
| [16–24](#s16) | Hoeffding 树算法 | 伪代码逐行讲解；运行动画：根节点 → 分裂 → 新叶子各自有 storage |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 本站补课位置 |
|---|---|---|
| 数据流、Entire Data Streams 模型 | 全章 | [Slide 2](#s2)（详见 L13） |
| BIRCH 与聚类特征 CF | 流式聚类 | [Slide 3](#s3)（详见 L05） |
| 对数 $\log_2$、熵 (entropy)、信息增益、ID3 | Slides 6–12、16–24 | [Slide 6](#s6)（详见 L08） |
| 计数与条件计数（“满足 A 且满足 B 的个数”） | 叶节点存储 | [Slide 9](#s9) |
| 样本估计值 vs 真实值、大数定律 | 估计增益 | [Slide 13](#s13) |
| 概率、置信度 (confidence) $1-\delta$ | 分裂条件 | [Slide 14](#s14) |
| 自然对数 $\ln$、Hoeffding 不等式 | $\epsilon$ 公式 | [Slide 15](#s15) |

!!! tip "考试重要度：高（历年 Final 两次出整道小题，今年课上也练过）"
    根据本站收集的题目：

    - **2019 Final Q7(b)** 和 **2022 Final Q8(b)**（两题数据相同）：给出根节点的 12 个计数器，先用一条新记录更新计数器，然后 (i) 算 $\epsilon$；(ii) 写出分裂条件；(iii) 用计数器算某属性的信息增益；(iv) 判断要不要分裂。对应本章 [Slide 9](#s9)、[Slide 15](#s15)、[Slides 16–20](#s16)。
    - **2026 课堂练习（11 Nov）**：“Express $\text{Info}(T_{black})$ in terms of variables stored in this classification data stream model”，即只用计数器写出熵的表达式。对应 [Slide 9](#s9)。
    - 学长 cheat sheet 也专门抄了 Hoeffding 树的分裂条件和 $\epsilon$ 公式。

    BIRCH 部分只要求会说出它适合数据流的原因（incremental、scalable）。

---

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### Slide 1 · 标题页：Other Data Stream Models { #s1 }

![L14 Slide 1](../assets/slides/L14/s001.jpg){ .slide loading=lazy }

COMP5331 第 14 讲，题目是 **Other Data Stream Models（其他数据流模型）**，Raymond Wong 准备并讲授。它是 L13（Data Stream）的续篇。L13 解决的是数据流上的关联分析（频繁项），这一讲解决数据流上的**聚类**和**分类**。全讲只有 24 页，重点在 Hoeffding 树，而 Hoeffding 树在历年 Final 里出过计算题。

---

### Slide 2 · 提纲：Entire Data Streams 下的三类任务（先看聚类） { #s2 }

![L14 Slide 2](../assets/slides/L14/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：标题是 **Entire Data Streams**，下面列出三类数据挖掘任务：Association（关联）、Clustering（聚类）、Classification（分类）。**Clustering 被黄色虚线圈出来**，表示接下来先讲数据流上的聚类。

**和前后的联系**：

- “Entire Data Streams” 是 L13 定义的一种数据流模型：**挖掘结果基于从开始到现在读到的所有数据点**。与它相对的是 “Data Streams with Sliding Window”，那种模型只看最近一个窗口内的数据（见 [L13 Slide 6](L13-data-stream.md#s6)、[L13 Slide 7](L13-data-stream.md#s7)）。本章三类任务都在 Entire Data Streams 模型下讨论。
- Association 已经在 L13 讲完（Sticky Sampling、Lossy Counting 等），所以本章从 Clustering 开始。

!!! note "前置知识：什么是数据流 (data stream)"
    **数据流**是源源不断、按时间顺序到达的数据点序列，例如传感器读数、网站点击、股票成交。与普通的“静态数据库”相比，它有四个特点（L13 Slide 5 的对比表）：

    | | 传统数据挖掘 | 数据流挖掘 |
    |---|---|---|
    | 数据 | 大小有限的静态数据 | 大小无限、高速到达的动态数据 |
    | 内存 | 有限 | 有限，而且更紧张（存不下所有数据） |
    | 效率 | 可以慢慢算 | 必须高效（来一个处理一个） |
    | 输出 | 精确答案 | 近似（或精确）答案 |

    由此带来两条硬约束，本章所有算法都要满足：

    1. **只能扫描一遍 (one pass)**：数据点读过就丢，不能回头再读。
    2. **内存有限**：只能保留一些**摘要统计量 (summary statistics)**，不能保存原始数据。

!!! tip "考点"
    简答题可能问 “What is the difference between the entire data stream model and the sliding window model?”

    标准答法：*In the entire data stream model, the mining result is obtained from all data points read so far; in the sliding-window model, the result is obtained only from the most recent data points inside the window.*

---

### Slide 3 · 数据流上的聚类：直接用 BIRCH { #s3 }

![L14 Slide 3](../assets/slides/L14/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Clustering over data streams”。内容只有两点：

- 方法：**BIRCH**；
- 优点 (Advantages)：**Incremental（增量）**、**Scalable（可扩展）**。

意思是：数据流上的聚类不用发明新算法，L05 学过的 BIRCH 本身就满足数据流的要求。这两个优点与 [L05 Slide 15](L05-other-clustering.md#s15) 的原话完全一样。

**为什么 BIRCH 适合数据流？** 先复习 BIRCH 的核心。

!!! note "前置知识：BIRCH 与聚类特征 CF（复习 L05 Slides 14–22）"
    BIRCH = Balanced Iterative Reducing and Clustering using Hierarchies。它为每个簇只存一个**聚类特征 (clustering feature, CF)**：

    $$
    \text{CF}=\langle n,\ LS,\ SS\rangle,\qquad LS=\sum_{i=1}^{n}x_i,\qquad SS=\sum_{i=1}^{n}x_i^2
    $$

    其中 $n$ 是簇中点数，$LS$ 是线性和 (linear sum)，$SS$ 是平方和 (square sum)。簇的均值 $\mu$、半径 $R$ 和直径 $D$ 都能只用 CF 算出来，例如

    $$
    \mu=\frac{LS}{n},\qquad R^2=\frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2=\frac{SS}{n}-\left(\frac{LS}{n}\right)^2
    $$

    新点 $x$ 到来时，找到最近的簇，然后只做三次加法：$n\leftarrow n+1$，$LS\leftarrow LS+x$，$SS\leftarrow SS+x^2$。更新的时间是 $O(1)$（L05 Slide 22）。如果簇的直径超过阈值，就把它分成两个子簇（L05 Slide 17）。

!!! example "手算演示（补充）：CF 的增量更新"
    一维数据。簇里原有 $1,2,3$，所以 $\text{CF}=\langle 3,\ 6,\ 14\rangle$（$1+2+3=6$，$1+4+9=14$）。

    新点 $x=5$ 到来，更新后 $\text{CF}=\langle 4,\ 11,\ 39\rangle$（$6+5=11$，$14+25=39$）。原来的 1、2、3 不需要再看一眼。

    验证半径：$\mu=11/4=2.75$，$R^2=39/4-2.75^2=9.75-7.5625=2.1875$，$R\approx1.4790$。

    直接用原始数据算：$(1-2.75)^2+(2-2.75)^2+(3-2.75)^2+(5-2.75)^2=3.0625+0.5625+0.0625+5.0625=8.75$，$8.75/4=2.1875$。两种算法结果一致。

**两个优点的含义**：

- **Incremental（增量）**：每来一个点，只用它更新已有的 CF，不需要重新扫描旧数据，正好满足数据流“只能看一遍”的约束。
- **Scalable（可扩展）**：每个点只扫描一次，每次更新 $O(1)$；内存只和簇（CF 条目）的数量有关，与数据点总数无关。所以数据量无限增长也能处理。

!!! info "直观理解：BIRCH 和后面的 Hoeffding 树思路相同"
    两者都**不存原始数据，只存足以算出所需量的摘要**：BIRCH 存 $\langle n,LS,SS\rangle$，Hoeffding 树存计数器 $n(\text{attr},\text{value},\text{class})$（[Slide 9](#s9)）。新数据到来时，两者都只对摘要做加法。这就是数据流算法的通用套路。

!!! tip "考点"
    “Why is BIRCH suitable for clustering over data streams?”

    标准答法：*BIRCH is incremental: when a new data point arrives, it only updates the clustering feature CF = ⟨n, LS, SS⟩ of the closest cluster in O(1) time, without re-scanning old data. It is scalable: it needs only one scan of the data, and its memory depends on the number of clusters (CF entries), not on the number of data points.*

---

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### Slide 4 · 提纲：轮到分类 (Classification) { #s4 }

![L14 Slide 4](../assets/slides/L14/s004.jpg){ .slide loading=lazy }

这页和 Slide 2 是同一个提纲（Entire Data Streams：Association / Clustering / Classification），只是黄色虚线圈改到了 **Classification**。聚类讲完了，下面开始本章的主体：**数据流上的分类**。课件只讲一种分类器，即**决策树**，对应的流式算法叫 **Hoeffding 树**。

---

### Slide 5 · 静态数据上的数据挖掘 (Data Mining over Static Data) { #s5 }

![L14 Slide 5](../assets/slides/L14/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 “Data Mining over Static Data”。左边列出 1. Association、2. Clustering、3. Classification，其中 **Classification 被黄色点线圈出**。下面的流程图是：

```text
[Static Data (database)] --> [Computer] --> [Output (Data Mining Results)]
```

**为什么先讲静态数据**：之前学过的数据挖掘（L02–L08）都在**静态数据**上做。数据集是固定、有限、存在库里的，算法想扫描几遍就扫描几遍。例如 L08 的 ID3 决策树：先扫描全表算根节点的分裂属性，再对每个子集分别扫描、递归。下面两页用 L08 的保险例子复习这个过程，之后（Slide 8 起）再看数据流上会遇到什么困难。

---

### Slide 6 · 静态决策树第 1 步：根节点选 Child { #s6 }

![L14 Slide 6](../assets/slides/L14/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 右边是 8 条**静态数据 (Static data)**，有三个输入属性 Race、Income、Child，目标属性（类别）是 **Insurance**（是否买保险）：

| # | Race | Income | Child | Insurance |
|---|---|---|---|---|
| 1 | black | high | no | yes |
| 2 | white | high | yes | yes |
| 3 | white | low | yes | yes |
| 4 | white | low | yes | yes |
| 5 | black | low | no | no |
| 6 | black | low | no | no |
| 7 | black | low | no | no |
| 8 | white | low | no | no |

- 左下是根节点上三个属性的信息增益：Gain(Race, T) = 0.1887，Gain(Income, T) = 0.3113，**Gain(Child, T) = 0.5488（红色虚线圈出，最大）**。
- 左上是据此长出的树：root 按 Child 分裂。child=yes 分支的叶子是 **100% Yes / 0% No**，child=no 分支的叶子是 **20% Yes / 80% No**。

这些数字和 [L08 Slides 12–14](L08-classification.md#s12) 完全一样，下面完整重算一遍。

!!! note "前置知识：熵、信息增益与 ID3（复习 L08 Slides 8–19）"
    **对数**：$\log_2 x$ 表示“2 的几次方等于 $x$”，如 $\log_2 8=3$、$\log_2\frac{1}{4}=-2$。本课程信息增益里的 $\log$ 一律以 2 为底，并约定 $0\log 0=0$。

    **熵 (entropy)**：数据集 $T$ 中各类别占比为 $p_1,\dots,p_c$，则

    $$
    \text{Info}(T)=-\sum_{k=1}^{c}p_k\log_2 p_k
    $$

    熵越小，数据越“纯”。全是同一类时熵为 0；两类各占一半时熵为 1（两类时的最大值）。

    **按属性 $A$ 分裂后的期望熵**：$A$ 的每个取值 $v$ 把 $T$ 分成子集 $T_v$，

    $$
    \text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\,\text{Info}(T_v)
    $$

    **信息增益 (information gain)**：

    $$
    \text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)
    $$

    **ID3**：在每个节点选 Gain 最大的属性分裂，然后对每个子集递归，直到子集是纯的或没有属性可用。

!!! example "手算：根节点三个属性的 Gain"
    **整体熵**：Insurance 有 4 个 yes（#1–#4）和 4 个 no（#5–#8）。

    $$
    \text{Info}(T)=-\tfrac{4}{8}\log_2\tfrac{4}{8}-\tfrac{4}{8}\log_2\tfrac{4}{8}=0.5+0.5=1
    $$

    **Race**：black = {#1, #5, #6, #7}，其中 1 yes、3 no；white = {#2, #3, #4, #8}，其中 3 yes、1 no。

    $$
    \text{Info}(T_{black})=-\tfrac{1}{4}\log_2\tfrac{1}{4}-\tfrac{3}{4}\log_2\tfrac{3}{4}=0.5+0.75\times0.4150=0.8113
    $$

    $\text{Info}(T_{white})$ 同理也等于 0.8113（只是 yes/no 对调）。

    $$
    \text{Info}(\text{Race},T)=\tfrac{4}{8}\times0.8113+\tfrac{4}{8}\times0.8113=0.8113,\qquad \text{Gain}(\text{Race},T)=1-0.8113=0.1887
    $$

    **Income**：high = {#1, #2}，2 yes、0 no，熵为 0；low = {#3, …, #8}，2 yes、4 no。

    $$
    \text{Info}(T_{low})=-\tfrac{1}{3}\log_2\tfrac{1}{3}-\tfrac{2}{3}\log_2\tfrac{2}{3}=0.5283+0.3900=0.9183
    $$

    $$
    \text{Info}(\text{Income},T)=\tfrac{2}{8}\times0+\tfrac{6}{8}\times0.9183=0.6887,\qquad \text{Gain}(\text{Income},T)=1-0.6887=0.3113
    $$

    **Child**：yes = {#2, #3, #4}，3 yes、0 no，熵为 0；no = {#1, #5, #6, #7, #8}，1 yes、4 no。

    $$
    \text{Info}(T_{no})=-\tfrac{1}{5}\log_2\tfrac{1}{5}-\tfrac{4}{5}\log_2\tfrac{4}{5}=0.4644+0.2575=0.7219
    $$

    $$
    \text{Info}(\text{Child},T)=\tfrac{3}{8}\times0+\tfrac{5}{8}\times0.7219=0.4512,\qquad \text{Gain}(\text{Child},T)=1-0.4512=0.5488
    $$

    **结论**：$0.5488>0.3113>0.1887$，所以根节点按 **Child** 分裂。叶子上的百分比也能核对：child=yes 有 3 条，全是 yes，即 100% / 0%；child=no 有 5 条，1 yes、4 no，即 20% / 80%。课件数字全部正确。

!!! info "为什么这一页要重放 L08 的例子"
    后面讲数据流时会继续用同一组数据和同一组 Gain 数字（0.1887 / 0.3113 / 0.5488）。先在静态数据上把“正确答案”算出来，后面才能对比“只看部分数据时会出什么错”。

---

### Slide 7 · 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L14 Slide 7](../assets/slides/L14/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：

- child=yes 叶子已经是纯的（100% Yes），不用再分。
- child=no 节点（20% Yes / 80% No）继续分裂。此时只剩 **Race** 和 **Income** 两个属性，因为 Child 在这条路径上已经用过了。左下给出 Gain(Race, T) = 0.0729，**Gain(Income, T) = 0.7219（红圈，最大）**。
- 树长出第二层：Income=high 的叶子是 100% Yes / 0% No，Income=low 的叶子是 0% Yes / 100% No。

**注意**：这一页的 $T$ 指的是**到达 child=no 节点的 5 条记录**，不是全部 8 条。

!!! example "手算：child=no 节点上的 Gain（对应 L08 Slides 15–17）"
    这 5 条记录是 #1 (black, high, yes)，#5、#6、#7 (black, low, no)，#8 (white, low, no)，共 1 yes、4 no。

    $$
    \text{Info}(T)=-\tfrac{1}{5}\log_2\tfrac{1}{5}-\tfrac{4}{5}\log_2\tfrac{4}{5}=0.7219
    $$

    **Race**：black = {#1, #5, #6, #7}，1 yes、3 no，熵 0.8113；white = {#8}，0 yes、1 no，熵 0。

    $$
    \text{Info}(\text{Race},T)=\tfrac{4}{5}\times0.8113+\tfrac{1}{5}\times0=0.6490,\qquad \text{Gain}(\text{Race},T)=0.7219-0.6490=0.0729
    $$

    **Income**：high = {#1}，全是 yes，熵 0；low = {#5, #6, #7, #8}，全是 no，熵 0。

    $$
    \text{Info}(\text{Income},T)=0,\qquad \text{Gain}(\text{Income},T)=0.7219-0=0.7219
    $$

    选 **Income**。分完以后两个叶子都是纯的（100% Yes 和 100% No），树构造结束。课件数字全部正确。

```text
                 root
        child=yes /  \ child=no
     100% Yes, 0% No   (20% Yes, 80% No)
                    Income=high /  \ Income=low
              100% Yes, 0% No       0% Yes, 100% No
```

**为什么这对数据流是问题**：静态 ID3 在每个节点都要把到达该节点的**全部**记录拿出来重新统计。数据流上做不到：记录读过就丢了，而且永远不会“读完”。下一页正式进入数据流场景。

---

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### Slide 8 · 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L14 Slide 8](../assets/slides/L14/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：标题加粗了 **Data Streams**，与 Slide 5 对比。列表同样是 1. Association、2. Clustering、3. Classification（Classification 被圈出）。流程图变成：

```text
[... o o o o  Unbounded Data] --> [Computer] --> [Output (Data Mining Results)]
                                       ^
                               Real-time Processing
```

- 左边的输入从数据库圆柱体换成了一串小圆点加省略号 “…”，标注 **Unbounded Data（无界数据）**：数据点一个接一个到来，没有尽头。
- 计算机旁边的气泡写着 **Real-time Processing（实时处理）**：每个点到来时就要处理，并且随时能给出当前的挖掘结果。

**和 Slide 5 的区别**：静态数据可以存下来反复扫描；无界数据存不下，也等不到“全部到齐”。决策树要在这种条件下增长，必须解决两个问题：

1. **存什么？** 不能存原始记录，只能存摘要（Slide 9 的计数器）。
2. **什么时候分裂？** 不能等所有数据，必须在读了一部分数据后就决定（Slides 10–15 的 Hoeffding 界）。

---

### Slide 9 · 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L14 Slide 9](../assets/slides/L14/s009.jpg){ .slide loading=lazy }

**这一页在说什么**（逐个元素看）：

- 右边的表格多了一行 “… … … …”，气泡标注 **Data stream**：这 8 条只是数据流的开头，后面还有源源不断的数据。
- 中间的橙色框是 **Storage for each leaf node（每个叶节点的存储）**，里面是 12 个计数器：

| 计数器 | 值 | 计数器 | 值 | 计数器 | 值 |
|---|---|---|---|---|---|
| n(Race, black, yes) | 1 | n(Income, high, yes) | 2 | n(child, yes, yes) | 3 |
| n(Race, black, no) | 3 | n(Income, high, no) | 0 | n(child, yes, no) | 0 |
| n(Race, white, yes) | 3 | n(Income, low, yes) | 2 | n(child, no, yes) | 1 |
| n(Race, white, no) | 1 | n(Income, low, no) | 4 | n(child, no, no) | 4 |

- 第一个计数器的第三个参数 “yes” 被蓝色虚线圈出，气泡写着 **Insurance**：第三个参数是**目标属性 Insurance 的取值（类别）**。
- 右下气泡：**Whenever we read a new data point, we just increment the correspondence variables**（每读一个新数据点，只要把对应的计数器加 1）。原文的 correspondence 应理解为 corresponding（对应的）。
- 左下的三个 Gain（0.1887、0.3113、0.5488，Child 被圈出）就是**只用这 12 个计数器**算出来的，和 Slide 6 用原始表格算的结果完全一样。

**计数器的定义**：

$$
n(A,v,k)=\text{number of data points (at this leaf) with } A=v \text{ and class}=k
$$

例如 n(Race, black, yes) 表示“Race = black 并且 Insurance = yes”的记录个数。

**逐个核对**（对照 Slide 6 的表）：

- Race：black & yes 只有 #1，等于 1；black & no 是 #5、#6、#7，等于 3；white & yes 是 #2、#3、#4，等于 3；white & no 只有 #8，等于 1。
- Income：high & yes 是 #1、#2，等于 2；high & no 等于 0；low & yes 是 #3、#4，等于 2；low & no 是 #5–#8，等于 4。
- Child：yes & yes 是 #2、#3、#4，等于 3；yes & no 等于 0；no & yes 只有 #1，等于 1；no & no 是 #5–#8，等于 4。
- 自检：每个属性的 4 个计数器之和都等于 8（读过的点数 $N$）。全部正确。

**注意图的含义**：左上角的树沿用了 Slide 6 的图（已经按 Child 分裂），但橙色框里的计数器统计的是**全部 8 个点**，也就是**根节点还是叶子、尚未分裂时**的 storage。Slides 21–24 的动画会看到分裂以后每个新叶子有各自的 storage。

**为什么只存计数器就够了？** 计算信息增益只需要“每个属性取值下各类别有多少个”，而这些数正好都是计数器（或计数器之和）：

- 总点数：$N=\sum_{v}\sum_{k}n(A,v,k)$，任选一个属性求和都行，例如 $1+3+3+1=8$。
- 各类别个数：yes 的个数 $=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{white},\text{yes})=1+3=4$；no 的个数 $=3+1=4$。由此 $\text{Info}(T)=1$。
- 子集大小：$\lvert T_{black}\rvert=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})=1+3=4$。
- 子集的熵：

$$
\text{Info}(T_{black})=-\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}-\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}
$$

代入数值得 $-\frac{1}{4}\log_2\frac{1}{4}-\frac{3}{4}\log_2\frac{3}{4}=0.8113$，与 Slide 6 一致。一般地：

$$
\text{Info}(A,T)=\sum_{v}\frac{\sum_{k}n(A,v,k)}{N}\,\text{Info}(T_v),\qquad \text{Info}(T_v)=-\sum_{k}\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}\log_2\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}
$$

**更新规则**：新点 (Race = $r$, Income = $i$, Child = $h$, Insurance = $y$) 到来时，每个属性恰好有一个计数器加 1：

$$
n(\text{Race},r,y)\mathrel{+}=1,\qquad n(\text{Income},i,y)\mathrel{+}=1,\qquad n(\text{Child},h,y)\mathrel{+}=1
$$

所以每个点只做 3 次加法，原始记录随即丢弃。

**存储量**：每个叶子的计数器个数 $=\sum_{A}(\text{number of values of }A)\times c$，即每个属性的取值个数之和再乘以类别数 $c$。这里是 $(2+2+2)\times2=12$。这个数**与读过的点数 $N$ 无关**，无论数据流多长，每个叶子的内存都是固定的。

!!! info "补充：计数器只记“边缘”统计，不记属性之间的组合"
    计数器只知道“Race=black 的有几个 yes”，不知道“Race=black **且** Child=no 的有几个 yes”。所以根节点按 Child 分裂后，**不能**从根的计数器推出 child=no 子集里 Race 的分布，新叶子的 Race/Income 计数器只能从 0 开始重新累计（见 [Slides 21–24](#s21)）。

!!! tip "考点（2026 课堂练习 11 Nov；2019 Final Q7(b)、2022 Final Q8(b) 的第 (iii) 问）"
    - “Express Info(T_black) in terms of the variables stored in this classification data stream model.” 答案就是上面那条用 $n(\text{Race},\text{black},\cdot)$ 写的熵公式。分母是 $n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$，不是总数 $N$。
    - 先更新再计算：题目给出旧计数器和一条新记录时，**先把 3 个对应的计数器各加 1，$N$ 也加 1**，再算 Gain。
    - 标准表述：*For each leaf node, the Hoeffding tree stores a counter n(A, v, k) for every attribute A, every value v of A and every class k, i.e., the number of data points reaching this leaf with A = v and class k. When a new data point arrives, we increment the corresponding counters. The information gain can be computed from these counters only, without storing the raw data.*

!!! warning "易错点"
    - 第三个参数是**类别**（Insurance 的取值），不是第二个属性。
    - 每个属性的计数器之和都等于 $N$。题目数据不满足这一点时，先检查是不是漏加了新记录。
    - 计数器是**每个叶节点一份**，而不是全树一份。

---


### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 9](#s9)、[Slide 11](#s11)、[Slide 14](#s14)；信息熵 Info 见 [L08 Slide 10](L08-classification.md#s10)–[Slide 12](L08-classification.md#s12)

!!! question "题目（原文）"
    Express Info(T_black) in terms of variables stored in this "classification" data stream model

    （背景，据 [Slide 9](#s9)：在数据流上做决策树分类，训练记录的属性为 Race、Income、Child，类别为 Insurance ∈ {yes, no}。每个叶结点**不存原始记录**，只存计数器 n(属性, 取值, 类别)，例如 n(Race, black, yes) = 1，n(Race, black, no) = 3，n(Race, white, yes) = 3，n(Race, white, no) = 1。每读到一条新记录，就把对应的计数器加 1。）

??? success "分步解析与答案"
    !!! note "前置知识：信息熵 Info（L08）"
        一个集合 $T$ 里有两类（yes / no），比例分别为 $p_{yes}$、$p_{no}$，则

        $$
        \text{Info}(T)=-p_{yes}\log_2 p_{yes}-p_{no}\log_2 p_{no}
        $$

        $T_{black}$ 表示 $T$ 中 Race = black 的那些记录。两类各占一半时 Info = 1（最混乱），全是同一类时 Info = 0（最纯）。课件约定 $\log$ 以 2 为底，且 $0\log0=0$。

    **思路**：数据流里原始记录读过就丢了，只剩下 [Slide 9](#s9) 那些计数器。要算 $\text{Info}(T_{black})$，需要知道 $T_{black}$ 里 yes 和 no 各占多少比例，而这两个数正好存在计数器里：

    - $T_{black}$ 中 yes 的条数 = n(Race, black, yes)
    - $T_{black}$ 中 no 的条数 = n(Race, black, no)
    - $\lvert T_{black}\rvert$ = n(Race, black, yes) + n(Race, black, no)

    **Step 1：写出两个比例**

    $$
    p_{no}=\frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})},\qquad
    p_{yes}=\frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})}
    $$

    **Step 2：代入熵公式（老师的官方答案）**

    $$
    \begin{aligned}
    \text{Info}(T_{black}) =\; & -\frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \\
    & -\frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})}
    \end{aligned}
    $$

    老师的答案到此为止，没有代入数字。

    **Step 3（补充）：代入 Slide 9 的数字验算**

    n(Race, black, yes) = 1，n(Race, black, no) = 3，所以 $\lvert T_{black}\rvert=4$：

    $$
    \text{Info}(T_{black})=-\frac34\log_2\frac34-\frac14\log_2\frac14=0.3113+0.5=0.8113
    $$

    这与 L08 静态决策树里算出的 $\text{Info}(T_{black})=0.8113$ 完全一样。说明只靠计数器就能得到和“保存全部记录”相同的结果。

    **延伸（补充）：整个 Gain 都能由计数器算出**

    同理，$\text{Info}(T_{white})$ 用 n(Race, white, yes) = 3、n(Race, white, no) = 1 得 0.8113；整体 $\text{Info}(T)$ 用 yes 总数 = n(child, yes, yes) + n(child, no, yes) = 3 + 1 = 4、no 总数 = 0 + 4 = 4，得 1。于是

    $$
    \text{Gain}(\text{Race},T)=1-\Big(\frac48\times0.8113+\frac48\times0.8113\Big)=0.1887
    $$

    正是 [Slide 9](#s9) 写的 Gain(Race, T) = 0.1887。Hoeffding tree（[Slide 14](#s14)–[Slide 16](#s16)）每读一条记录就“更新计数器 → 由计数器重算各属性的 Gain → 比较最大和第二大 Gain 之差是否大于 $\epsilon$”，靠的就是这种表示方法。

    **最终答案**：即 Step 2 的公式，可简写为：设 $n_y=n(\text{Race},\text{black},\text{yes})$，$n_n=n(\text{Race},\text{black},\text{no})$，则

    $$
    \text{Info}(T_{black})=-\frac{n_n}{n_y+n_n}\log\frac{n_n}{n_y+n_n}-\frac{n_y}{n_y+n_n}\log\frac{n_y}{n_y+n_n}
    $$

    **考场标准答法（English）**

    > Info(T_black) = − [n(Race, black, no) / (n(Race, black, yes) + n(Race, black, no))] × log [n(Race, black, no) / (n(Race, black, yes) + n(Race, black, no))] − [n(Race, black, yes) / (n(Race, black, yes) + n(Race, black, no))] × log [n(Race, black, yes) / (n(Race, black, yes) + n(Race, black, no))].
    > Here n(Race, black, yes) + n(Race, black, no) is the number of tuples with Race = black. With the stored values 1 and 3, Info(T_black) = −(3/4)log(3/4) − (1/4)log(1/4) = 0.8113.

    相关真题（Hoeffding tree 完整计算 ε、Gain 与是否分裂）：[历年 Final 2019 Q7(b)](../papers/final-2019.md#q7b)、[历年 Final 2022 Q8(b)](../papers/final-2022.md#q8b)。

!!! warning "易错点"
    - **分母是 Race = black 的记录数** $n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$，不是读过的总记录数 $N$。
    - 要写成**计数器变量**的表达式（题目要求 “in terms of variables stored”），不能写成“数一数原始记录”，因为数据流里原始记录不保存。
    - $\log$ 以 2 为底；某个计数器为 0 时按 $0\log0=0$ 处理。

## 只读一部分数据：估计的信息增益可能出错 { #sec-1-estimated-gain }

### Slide 10 · 不能“等”所有数据点 { #s10 }

![L14 Slide 10](../assets/slides/L14/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 Data Streams。图上是一长串（16 个）小圆点加 “…”，代表永不结束的数据流。四个要点：

1. **It is impossible to build a decision tree according to all data points**：不可能用全部数据点建决策树；
2. **Because we have to “wait” for all data points**：因为那样要“等”所有数据点到齐，而数据流永远不会到齐；
3. **Instead, we just read a certain amount of data points and build a decision tree**：退而求其次，只读一定数量的数据点就开始建树；
4. **However, there is a problem (incorrect information gain)**：但这样有问题，算出的信息增益不是真实值，可能不准。

**为什么**：决策树在根节点必须先选一个分裂属性，下面的节点才能长出来。我们需要在“读了一部分数据”时就做出选择，并且这个选择不能撤销（旧数据已经丢了，没法重建）。所以关键问题是：**用部分数据算出的 Gain 有多可信？** 下面两页用数字说明可能出错。

---

### Slide 11 · 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L14 Slide 11](../assets/slides/L14/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：在 Slide 9 的基础上加了两个气泡：

- 左边气泡 **According to the first 8 data points**（根据前 8 个数据点），指向左下三个值。注意这里的 Gain **头上有一条横线**，写作 $\overline{\text{Gain}}$：
    - $\overline{\text{Gain}}(\text{Race},T)=0.1887$
    - $\overline{\text{Gain}}(\text{Income},T)=0.3113$
    - $\overline{\text{Gain}}(\text{Child},T)=0.5488$
- 右边气泡 **According to the entire data streams**（根据整个数据流），指向右下三个**不带横线**的值：
    - $\text{Gain}(\text{Race},T)=0.2624$
    - $\text{Gain}(\text{Income},T)=0.3513$
    - $\text{Gain}(\text{Child},T)=0.4180$

**记号（全章通用）**：

- $\overline{\text{Gain}}(A,T)$：根据**目前读到的 $N$ 个点**（即计数器）算出的**估计值 (estimated / observed gain)**；
- $\text{Gain}(A,T)$：假如能看到**整个数据流**时的**真实值 (true gain)**。真实值实际上永远算不出来，课件给出它只是为了演示。

**逐项比较**：

| 属性 | 估计值 $\overline{\text{Gain}}$（前 8 点） | 真实值 Gain（整个流） | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1887 | 0.2624 | +0.0737 |
| Income | 0.3113 | 0.3513 | +0.0400 |
| Child | 0.5488 | 0.4180 | −0.1308 |

- 每个估计值都有误差，Child 的误差最大，被高估了 0.1308。
- 但**排名没变**：估计值是 Child > Income > Race，真实值也是 Child (0.4180) > Income (0.3513) > Race (0.2624)。所以用前 8 个点做决定，根节点选 Child，**碰巧是对的**。

这一页说明估计值不等于真实值，但不一定导致错误决策。下一页给出导致错误决策的情形。

---

### Slide 12 · 换另外 8 个点：估计会选错属性 { #s12 }

![L14 Slide 12](../assets/slides/L14/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：版式与 Slide 11 相同，只改了两处：

- 左边气泡变成 **According to the first 8 “other” data points**：假设数据流开头的 8 个点是**另外一批**；
- 左下估计值变成（被橙色虚线圈出）：
    - $\overline{\text{Gain}}(\text{Race},T)=0.1287$
    - $\overline{\text{Gain}}(\text{Income},T)=0.4113$
    - $\overline{\text{Gain}}(\text{Child},T)=0.3488$
- 右下真实值不变：0.2624 / 0.3513 / 0.4180。

**问题出在哪**：按估计值，最大的是 **Income（0.4113）**，所以会在根节点按 Income 分裂；但真实情况下最好的属性是 **Child（0.4180）**。**选错了**。

| 属性 | 估计值（另外 8 点） | 真实值 | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1287 | 0.2624 | +0.1337 |
| Income | **0.4113**（估计最大） | 0.3513 | −0.0600 |
| Child | 0.3488 | **0.4180**（真实最大） | +0.0692 |

Income 被高估了 0.06，Child 被低估了 0.0692，两者的排名因此颠倒。

!!! warning "课件的小瑕疵：计数器没随着改"
    Slide 12 橙色框里的 12 个计数器**和 Slide 11 一模一样**（动画遗留）。用这些计数器只能算出 0.1887 / 0.3113 / 0.5488，算不出 0.1287 / 0.4113 / 0.3488。这一页的新数字是**示意用的假设值**，用来说明“换一批样本，估计值可能完全不同”。考试中不要拿这页的计数器去凑这组 Gain。

**为什么会这样**：8 个点太少，样本里各类别、各取值的比例受偶然性影响很大，算出的 Gain 波动也就很大。真实的 Child 和 Income 只差 $0.4180-0.3513=0.0667$，这么小的差距，少量样本的噪声就足以把排名颠倒。

!!! info "提前看 Hoeffding 规则如何避免这个错误（用到 Slide 15 的公式）"
    这里有 2 个类别，所以 $R=1$。取 $\delta=0.05$，$N=8$：

    $$
    \epsilon=\sqrt{\frac{1^2\times\ln 20}{2\times8}}=\sqrt{\frac{2.9957}{16}}=\sqrt{0.18723}=0.4327
    $$

    估计值中最大与第二大之差为 $0.4113-0.3488=0.0625<0.4327$，Hoeffding 规则会说“证据不够，先不分裂，继续读数据”，从而**避免了这次错误的分裂**。要让差值 0.0625 超过 $\epsilon$，需要 $N>\frac{\ln 20}{2\times0.0625^2}=\frac{2.9957}{0.0078125}=383.45$，也就是至少 384 个点。到那时估计值通常已经接近真实值。

---

### Slide 13 · 思路：读“足够多”的点再分裂 { #s13 }

![L14 Slide 13](../assets/slides/L14/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Idea**：Read “enough” data points before making a decision to split the data points（在决定分裂之前，先读“足够多”的数据点）。
- Let $N$ be the number of data points read so far（$N$ = 目前读到的数据点个数）。
- $\overline{\text{Gain}}(A,T)$ approaches $\text{Gain}(A,T)$ when $N$ becomes large（$N$ 越大，估计值越接近真实值）。图里第一个 Gain 头上有横线（印在上一行 “read” 下面的那条短线），第二个没有，意思是“估计值趋近真实值”。

!!! note "前置知识：样本估计与大数定律（直观版）"
    把数据流看成从某个“总体分布”里不断抽出的样本。设真实情况下有 30% 的人买保险，那么：

    - 读 8 个人时，样本里买保险的比例可能是 1/8、3/8、5/8……波动很大；
    - 读 10000 个人时，样本比例几乎一定非常接近 30%。

    这就是**大数定律 (law of large numbers)**：样本量越大，样本比例越接近真实比例。$\overline{\text{Gain}}$ 是由这些样本比例（计数器 / $N$）算出来的，所以样本量越大，它也越接近真实的 Gain。

**为什么这还不够**：“$N$ 足够大时会趋近”只是定性的说法，算法需要一个**可计算的停止条件**：读了 $N$ 个点、看到最好与第二好的估计差距是多少时，就能**有把握地**分裂？下一页用 Hoeffding 界回答。

---

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Slide 14 · Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L14 Slide 14](../assets/slides/L14/s014.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Given**（已知）：
    - $\overline{\text{Gain}}(A,T)$ is the greatest value：在当前节点所有（剩余）属性中，属性 $A$ 的**估计**增益最大；
    - $\overline{\text{Gain}}(B,T)$ is the second greatest value：属性 $B$ 的**估计**增益第二大；
    - $\delta$：a user parameter (a real no. between 0 and 1)，用户自己设定的参数，取值在 0 和 1 之间。
- **结论**：if $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$，则
    - the probability that $\text{Gain}(A,T)-\text{Gain}(B,T)>0$（注意这里**没有横线**，是**真实**增益）
    - is at least $1-\delta$。
- 右边气泡：**$\epsilon$ is dependent on $\delta$ and the number of data points read so far**（$\epsilon$ 取决于 $\delta$ 和目前读到的点数 $N$，具体公式在下一页）。

用公式写：

$$
\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\ \Rightarrow\ P\big(\text{Gain}(A,T)-\text{Gain}(B,T)>0\big)\ge 1-\delta
$$

!!! note "前置知识：概率与“至少 $1-\delta$ 的置信度”"
    $P(\cdot)$ 表示某件事发生的概率，在 0 到 1 之间。“概率至少是 $1-\delta$”也说成**置信度 (confidence)** 为 $1-\delta$。例如 $\delta=0.05$ 时，有至少 95% 的把握结论成立，出错的概率不超过 5%。$\delta$ 越小，要求越严，需要的证据（数据）就越多。这和 L13 Sticky Sampling 里的 “$1-\delta$ confidence” 是同一个意思。

**怎么理解**：

- 我们关心的是真实世界中 $A$ 是否比 $B$ 好，即 $\text{Gain}(A,T)-\text{Gain}(B,T)>0$。但真实值看不到，只能看到估计值。
- 估计值有误差，$\epsilon$ 就是**误差的上限**（在置信度 $1-\delta$ 下）。只要估计出的领先幅度**超过**这个误差上限，就算误差全部不利于 $A$，$A$ 仍然领先。所以可以有把握地说 $A$ 真的更好。
- 如果领先幅度 $\le\epsilon$，说明差距可能只是噪声造成的。这时**不分裂，继续读数据**：随着 $N$ 增大，$\epsilon$ 会变小，迟早能分辨出来（除非两者真实增益几乎相等，见 [Slides 16–20](#s16) 的补充）。

**为什么只比较第一名和第二名**：第二名 $B$ 是 $A$ 最强的竞争者。$A$ 能稳赢 $B$，那么估计值更低的其他属性一般更赢不了 $A$。原论文 (Domingos & Hulten, 2000, VFDT) 的表述是“以概率 $1-\delta$，$A$ 是最好的属性”（补充）。

!!! tip "考点：分裂条件（2019 Final Q7(b)(ii)、2022 Final Q8(b)(ii) 原题）"
    “Please state the condition such that if this condition is satisfied, we need to perform this splitting operation.” 官方答法：

    *Let A be the attribute whose information gain (computed from the updated variables) is the greatest, and B be the attribute whose information gain is the second greatest. The condition is $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$. If it holds, then with probability at least $1-\delta$, $\text{Gain}(A)-\text{Gain}(B)>0$, i.e., A is truly better than B, so we split the node on attribute A.*

!!! warning "易错点"
    - 条件里比较的是**最大与第二大的差**，不是“最大值 $>\epsilon$”。
    - 不等号是严格的 $>$；差值 $\le\epsilon$ 时**不分裂**。
    - 横线不能丢：条件里用的是**估计值** $\overline{\text{Gain}}$，概率结论说的是**真实值** Gain。
    - $\delta$ 是**出错概率的上限**，不是置信度。置信度是 $1-\delta$。

---

### Slide 15 · ε 的公式与 R = log c { #s15 }

![L14 Slide 15](../assets/slides/L14/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：

$$
\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
$$

- where $N$ is the total number of data points read so far（目前读到的数据点总数）；
- $R$ is the range of $\text{Gain}(A,T)$（信息增益取值范围的长度）。下面的大气泡补充：**$R=\log c$ for “Gain(A, T)”, where $c$ is the total number of possible classes in the target attribute**（$c$ = 目标属性的类别个数）。
- 右上气泡：**If $N$ is larger, $\epsilon$ is smaller**（$N$ 越大，$\epsilon$ 越小）。

!!! note "前置知识：自然对数 $\ln$ 与 Hoeffding 不等式（补充）"
    **自然对数**：$\ln x=\log_e x$，$e\approx2.718$。例如 $\ln 10=2.302585$，$\ln 20=2.995732$，$\ln 100=4.605170$。计算器上是 `ln` 键，**不是** `log`。

    **Hoeffding 不等式**（课件没有写出，这里补充来源）：设 $X_1,\dots,X_N$ 是独立的随机变量，取值落在一个长度为 $R$ 的区间里，样本均值为 $\bar{X}$，真实均值为 $\mu$。则

    $$
    P\big(\mu<\bar{X}-\epsilon\big)\le e^{-2N\epsilon^2/R^2}
    $$

    令右边等于 $\delta$，解出 $\epsilon$：

    $$
    e^{-2N\epsilon^2/R^2}=\delta\ \Rightarrow\ \frac{2N\epsilon^2}{R^2}=\ln\frac{1}{\delta}\ \Rightarrow\ \epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
    $$

    含义：以至少 $1-\delta$ 的概率，真实均值 $\ge$ 样本均值 $-\epsilon$。Hoeffding 树把它用在“增益差”上：如果观察到的差 $\Delta\overline{G}=\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$，则以至少 $1-\delta$ 的概率，真实差 $\ge\Delta\overline{G}-\epsilon>0$，这正是 Slide 14 的结论。这个界的优点是**不依赖数据的具体分布**，只需要知道取值范围 $R$。

**为什么 $R=\log c$**（$\log$ 以 2 为底，与信息增益一致）：

1. $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)\ge0$，因为分裂不会让期望熵变大，所以下界是 0。
2. $\text{Gain}(A,T)\le\text{Info}(T)$，因为 $\text{Info}(A,T)\ge0$。
3. $c$ 个类别时，熵最大是 $\log_2 c$（各类别各占 $1/c$ 时取到：$-\sum_{k=1}^{c}\frac{1}{c}\log_2\frac{1}{c}=\log_2 c$）。

所以 $0\le\text{Gain}(A,T)\le\log_2 c$，取值范围的长度 $R=\log_2 c$。

- 两类（如 Insurance yes/no）：$R=\log_2 2=1$，公式简化为 $\epsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}$。2019、2022 Final 给的正是这个简化形式。
- 三类：$R=\log_2 3=1.5850$，$R^2=2.5121$。

**参数怎样影响 $\epsilon$**：

| 参数变化 | $\epsilon$ 的变化 | 原因 / 直观 |
|---|---|---|
| $N$ 增大 | 变小（$\epsilon\propto1/\sqrt{N}$，$N$ 变为 4 倍时 $\epsilon$ 减半） | 数据越多估计越准 |
| $\delta$ 减小（要求更高置信度） | 变大（$\ln(1/\delta)$ 变大） | 要更有把握，就要求更大的领先幅度 |
| $c$ 增大 | 变大（$R=\log_2 c$ 变大） | Gain 可能的取值范围更宽，波动更大 |

**数值表**（$R=1$，即两类）：

| $N$ | $\delta=0.1$ | $\delta=0.05$ | $\delta=0.01$ |
|---|---|---|---|
| 8 | 0.379357 | 0.432705 | 0.536492 |
| 100 | 0.107298 | 0.122387 | 0.151743 |
| 120 | 0.097950 | 0.111724 | 0.138522 |
| 1000 | 0.033931 | 0.038702 | 0.047985 |
| 10000 | 0.010730 | 0.012239 | 0.015174 |

!!! example "手算演示：$\epsilon$ 的三个例子"
    **例 1（2019 Final Q7(b)(i) 的数据）**：两类，$\delta=0.1$，$N=120$。

    $$
    \epsilon=\sqrt{\frac{1^2\times\ln(1/0.1)}{2\times120}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.009594}=0.097950
    $$

    **例 2（Slide 9 的 8 个点）**：两类，$\delta=0.05$，$N=8$。

    $$
    \epsilon=\sqrt{\frac{\ln 20}{16}}=\sqrt{\frac{2.995732}{16}}=\sqrt{0.187233}=0.432705
    $$

    估计值中最好的是 Child（0.5488），第二好的是 Income（0.3113），差 $0.2375<0.4327$，所以**此时还不能分裂**。假设差值保持 0.2375 不变，至少要读多少点？

    $$
    0.2375>\sqrt{\frac{\ln 20}{2N}}\iff N>\frac{\ln 20}{2\times0.2375^2}=\frac{2.995732}{0.112813}=26.55
    $$

    所以 $N\ge27$。

    **例 3（三类）**：$c=3$，$\delta=0.05$，$N=100$。

    $$
    \epsilon=\sqrt{\frac{(\log_2 3)^2\times\ln 20}{200}}=\sqrt{\frac{2.512106\times2.995732}{200}}=\sqrt{0.037628}=0.193979
    $$

    与两类的 0.122387 相比，大了约 $\log_2 3=1.585$ 倍。

**由公式反解所需点数**（补充，常用于判断“还要读多少点”）：给定观察到的领先幅度 $g=\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)$，满足 $g>\epsilon$ 等价于

$$
N>\frac{R^2\ln(1/\delta)}{2g^2}
$$

!!! tip "考点：算 $\epsilon$（2019 Final Q7(b)(i)、2022 Final Q8(b)(i)，要求保留 6 位小数）"
    - 题目通常明确说明 “ln(·) refers to a natural logarithm, but the logarithm used in the ID3 decision tree has base 2”。两种对数必须分开用。
    - $N$ 要用**更新后**的点数（例如旧数据 119 个加新记录 1 个，$N=120$）。
    - 英文表述：*$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$, where N is the number of data points read so far, δ is a user parameter in (0, 1), and R is the range of the information gain, R = log c with c the number of classes. A larger N gives a smaller ε.*

!!! warning "易错点"
    - **$\ln$ 和 $\log_2$ 混用**：$\epsilon$ 里是自然对数 $\ln$；Gain 和 $R=\log c$ 里是以 2 为底的 $\log_2$。
    - 分母是 $2N$，不是 $N$；根号要盖住整个分式。
    - 两类时 $R=1$，所以 $R^2=1$ 可以省略；但类别数 $c>2$ 时不能省略，$R^2=(\log_2 c)^2$。
    - $c$ 是**目标属性**（类别）的取值个数，不是输入属性的个数，也不是某个属性的取值个数。
    - $N$ 的含义（补充）：课件写的是 “total number of data points read so far”。对根节点而言就是读到的总点数。分裂之后，原论文 (VFDT) 中每个叶子用的是**到达该叶子的点数**（即该叶子 storage 中累计的点数）。考试题目只涉及根节点，两者相同。

---

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### Slides 16–20 · 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L14 Slide 16](../assets/slides/L14/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L14 Slide 17](../assets/slides/L14/s017.jpg){ .slide loading=lazy }
    ![L14 Slide 18](../assets/slides/L14/s018.jpg){ .slide loading=lazy }
    ![L14 Slide 19](../assets/slides/L14/s019.jpg){ .slide loading=lazy }
    ![L14 Slide 20](../assets/slides/L14/s020.jpg){ .slide loading=lazy }

**这一组页在说什么**：Slide 16 给出完整的 Hoeffding 树算法。Slides 17–20 是同一段伪代码，用红色箭头依次指向关键行，并配上解释气泡。原文：

```text
Create a storage for the root node
Whenever the data point comes,
    For each leaf node
        Update the storage
        Calculate Information Gain of each (remaining) attribute
        Find
            Gain‾(A, T) which is the greatest value
            Gain‾(B, T) which is the second greatest value
        If Gain‾(A, T) - Gain‾(B, T) > ε
            Perform the splitting according to attribute A
            For each leaf node,
                Create a storage for this node
```

（`Gain‾` 表示课件里带横线的估计值 $\overline{\text{Gain}}$。）

**逐行讲解（对应每一页的箭头）**：

1. **Create a storage for the root node**：开始时树只有一个根节点，它同时也是叶子。为它建立一份全为 0 的计数器（Slide 9 的那 12 个 $n(\cdot,\cdot,\cdot)$）。
2. **Whenever the data point comes**：每来一个数据点就执行一次下面的步骤。这就是实时处理 (real-time processing)。
3. **Update the storage**（**Slide 17**，箭头指向这一行，气泡：**Increment the correspondence counts**）：把对应的计数器加 1，即每个属性一个 $n(\text{attr},\text{value},\text{class})$，加完后丢弃这个数据点。
4. **Calculate Information Gain of each (remaining) attribute**（**Slide 18**，气泡：**Use the storage to calculate the information gain**）：只用计数器算出每个属性的 $\overline{\text{Gain}}$，公式见 [Slide 9](#s9)。“remaining” 指从根到这个叶子的路径上**还没用过**的属性。例如 child=no 叶子只算 Race 和 Income（和 [Slide 7](#s7) 一样）。
5. **Find**（**Slide 19**）：找出估计增益最大的属性 $A$ 和第二大的属性 $B$。
6. **If $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$**（**Slide 20**）：用 [Slide 15](#s15) 的公式和当前的 $N$ 算出 $\epsilon$，检查 Hoeffding 条件。
    - 成立：**Perform the splitting according to attribute A**，把这个叶子按 $A$ 分裂，$A$ 的每个取值长出一个新叶子；**For each leaf node, create a storage for this node**，为每个新叶子建立一份新的（全 0 的）storage。
    - 不成立：什么也不做，等下一个数据点。

!!! info "补充说明：几处值得注意的细节"
    - **“For each leaf node” 的实际含义**：一个新数据点只会沿着树的分支（按它自己的属性值）走到**恰好一个**叶子，只有这个叶子的计数器会变化。其他叶子的计数器没变，Gain 也没变，不需要重新检查。原论文就是这样写的：先把样本沿树送到叶子 $l$，再只更新 $l$ 的计数。
    - **新叶子的 storage 从 0 开始**：原始数据早已丢弃，父节点的计数器又只有边缘统计（见 [Slide 9](#s9) 的补充），所以新叶子只能从此后到达它的数据点开始累计。
    - **分裂后的旧 storage**：被分裂的节点变成内部节点，不再接收计数，它的 storage 可以释放（推测；动画 Slide 23 中根节点仍画着 Storage）。
    - **平局问题**：如果 $A$ 和 $B$ 的真实增益几乎相同，差值可能长期小于 $\epsilon$，节点一直不分裂。原论文另加了一个打破平局的阈值 $\tau$：当 $\epsilon<\tau$ 时直接分裂。课件没有讲，考试按课件条件作答即可。
    - **代价**：每个点只处理一次；每个叶子的内存是 $O(\text{\#attributes}\times\text{\#values}\times\text{\#classes})$，与数据流长度无关。

!!! example "手算演示（本站自编，题型与 2019 / 2022 Final 相同）：来了第 9 个点，要不要分裂？"
    **已知**：树目前只有根节点，根的 storage 就是 [Slide 9](#s9) 的 12 个计数器（$N=8$）。两类，所以 $R=1$。取 $\delta=0.1$。新记录 $r$ = (Race, Income, Child, Insurance) = (white, high, yes, **yes**)。

    **Step 1：更新计数器**（每个属性一个，类别是 yes）

    - $n(\text{Race},\text{white},\text{yes})$：$3\to4$
    - $n(\text{Income},\text{high},\text{yes})$：$2\to3$
    - $n(\text{child},\text{yes},\text{yes})$：$3\to4$
    - 其余 9 个不变；$N=9$；yes 共 5 个，no 共 4 个。

    **Step 2：算 $\epsilon$**

    $$
    \epsilon=\sqrt{\frac{\ln(1/0.1)}{2\times9}}=\sqrt{\frac{2.302585}{18}}=\sqrt{0.127921}=0.357661
    $$

    **Step 3：用计数器算各属性的 $\overline{\text{Gain}}$**

    $$
    \text{Info}(T)=-\tfrac{5}{9}\log_2\tfrac{5}{9}-\tfrac{4}{9}\log_2\tfrac{4}{9}=0.471109+0.519967=0.991076
    $$

    Race：black 1 yes / 3 no，熵 0.811278；white 4 yes / 1 no，熵 0.721928。

    $$
    \text{Info}(\text{Race},T)=\tfrac{4}{9}\times0.811278+\tfrac{5}{9}\times0.721928=0.360568+0.401071=0.761639
    $$

    $$
    \overline{\text{Gain}}(\text{Race},T)=0.991076-0.761639=0.229437
    $$

    Income：high 3 yes / 0 no，熵 0；low 2 yes / 4 no，熵 0.918296。

    $$
    \overline{\text{Gain}}(\text{Income},T)=0.991076-\tfrac{6}{9}\times0.918296=0.991076-0.612197=0.378879
    $$

    Child：yes 4 yes / 0 no，熵 0；no 1 yes / 4 no，熵 0.721928。

    $$
    \overline{\text{Gain}}(\text{Child},T)=0.991076-\tfrac{5}{9}\times0.721928=0.991076-0.401071=0.590005
    $$

    **Step 4：找最大和第二大**：$A$ = Child（0.590005），$B$ = Income（0.378879）。

    **Step 5：判断**

    $$
    \overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)=0.590005-0.378879=0.211126<0.357661=\epsilon
    $$

    **结论**：条件不成立，**不分裂**，继续读数据。如果差值保持在 0.211126 左右，需要 $N>\frac{2.302585}{2\times0.211126^2}=25.83$，也就是大约读到第 26 个点时才会分裂。

    **考场标准答法（English）**：*After updating the counters, N = 9, ε = sqrt(ln(1/0.1)/(2×9)) = 0.357661. The attribute with the greatest gain is Child (0.590005) and the second greatest is Income (0.378879). Since 0.590005 − 0.378879 = 0.211126 < ε = 0.357661, the condition is not satisfied, so we do not split the root node and continue reading data points.*

!!! tip "考点：完整的四步答题模板"
    1. **先更新**：新记录的 3 个计数器各加 1，$N$ 加 1；
    2. **算 $\epsilon$**：$\ln$，分母 $2N$，类别数大于 2 时带上 $R^2$；
    3. **算 Gain**：只用计数器，$\log_2$，保留 6 位小数；
    4. **比较**：最大减第二大，再与 $\epsilon$ 比。$>\epsilon$ 时按最大的属性分裂；否则不分裂（“we do not perform any node splitting operation”）。

---

### Slides 21–24 · 算法运行动画：根节点 → 分裂 → 新叶子 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L14 Slide 24](../assets/slides/L14/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–23 页原图（逐步展示）"
    ![L14 Slide 21](../assets/slides/L14/s021.jpg){ .slide loading=lazy }
    ![L14 Slide 22](../assets/slides/L14/s022.jpg){ .slide loading=lazy }
    ![L14 Slide 23](../assets/slides/L14/s023.jpg){ .slide loading=lazy }

**这一组页在说什么**：用动画演示算法的运行。上方的绿色小圆点代表已经到达的数据点，下方是当前的树，蓝色椭圆 “Storage” 表示某个节点的计数器。气泡里始终是同一句话：**Update storage / See whether we can split the node**（更新存储，看能不能分裂这个节点）。

- **Slide 21**：第 1 个点到达（1 个圆点）。树只有 **root**，下面挂着它的 **Storage**。气泡指向根的 Storage：更新计数器，检查能否分裂。点太少，不分裂。
- **Slide 22**：第 2 个点到达（2 个圆点）。画面和上一页相同：仍然只有根节点，继续更新、检查、不分裂。
- **Slide 23**：读到第 8 个点（8 个圆点）。这次根节点满足了分裂条件，按 **Child** 分裂：
    - child=yes 叶子：**100% Yes / 0% No**；
    - child=no 叶子：**20% Yes / 80% No**，下面挂着新的 **Storage**；
    - 气泡仍指向根的 Storage，可以理解为：正是这第 8 个点让根节点的检查通过、完成了分裂。
- **Slide 24**：第 9 个点到达（9 个圆点）。气泡改为指向 **child=no 叶子的 Storage**：新点沿着树走到它所属的叶子（这里是 child=no），更新的是这个叶子的计数器，检查的是这个叶子能否分裂（它的剩余属性只有 Race 和 Income）。

**数字从哪来**：两个新叶子上的百分比可以由根节点的计数器直接算出：$n(\text{child},\text{yes},\text{yes})=3$，$n(\text{child},\text{yes},\text{no})=0$，所以是 $3/3=100\%$ yes；$n(\text{child},\text{no},\text{yes})=1$，$n(\text{child},\text{no},\text{no})=4$，所以是 $1/5=20\%$ yes、$4/5=80\%$ no。这和静态 ID3 第一层（[Slide 6](#s6)）的结果相同，说明在这个例子里流式算法做出了和静态算法一样的第一次分裂。

```text
Slides 21–22 (N = 1, 2): only the root
    root [Storage]   <-- update / check split here

Slide 23 (N = 8): root is split on Child
              root [Storage]   <-- the check succeeded here
     child=yes /        \ child=no
  100% Yes, 0% No     20% Yes, 80% No
                         [Storage]

Slide 24 (N = 9): the new point goes to the child=no leaf
              root
     child=yes /        \ child=no
  100% Yes, 0% No     20% Yes, 80% No
                         [Storage]   <-- update / check split here
```

!!! warning "动画是示意，不要拿来推算"
    - **“第 8 个点就分裂”只是示意**。按 [Slide 15](#s15)，$N=8$ 时最大与第二大之差为 $0.5488-0.3113=0.2375$。要满足 $0.2375>\sqrt{\ln(1/\delta)/16}$，需要 $\ln(1/\delta)<16\times0.2375^2=0.9025$，即 $\delta>e^{-0.9025}\approx0.406$。常用的 $\delta$（如 0.05、0.1）在 $N=8$ 时都不会分裂（$\delta=0.05$ 时要 $N\ge27$）。动画只是为了展示“满足条件后就分裂”的流程。
    - **child=yes 叶子没画 Storage**。按伪代码 “For each leaf node, create a storage for this node”，每个新叶子都应该有自己的 storage。图中只画了 child=no 的，可能是为了版面简洁，或者因为 child=yes 目前是纯的（推测）。答题按伪代码：**每个新叶子都建 storage**。
    - **根节点仍画着 Storage**：分裂后根是内部节点，不再更新计数器（补充）。

!!! tip "考点"
    简答题可能问 “Describe how the Hoeffding tree processes a new data point.”

    标准答法：*When a new data point arrives, it is sorted down the tree to a leaf node. We update the storage of that leaf (increment the corresponding counters n(attribute, value, class)), compute the information gain of each remaining attribute from the counters, and find the best attribute A and the second best attribute B. If $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$, we split the leaf on A and create an empty storage for each new leaf; otherwise we wait for more data points.*

---

## 本章知识点速查 { #summary }

**1. 公式表**

| 量 | 公式 | 备注 |
|---|---|---|
| 熵 | $\text{Info}(T)=-\sum_{k}p_k\log_2 p_k$ | $\log_2$；$0\log 0=0$ |
| 分裂后的期望熵 | $\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ | 加权平均 |
| 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ | 范围 $[0,\log_2 c]$ |
| 子集大小（由计数器） | $\lvert T_v\rvert=\sum_{k}n(A,v,k)$ | 例：$\lvert T_{black}\rvert=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$ |
| 类别 $k$ 的个数（由计数器） | $\sum_{v}n(A,v,k)$，任选一个属性 $A$ | 各属性的计数器之和都等于 $N$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$ | $\ln$ 是自然对数 |
| 范围 | $R=\log c$（以 2 为底） | 两类时 $R=1$ |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$ | $A$ 第一，$B$ 第二 |
| 保证 | $P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ | 真实值，不带横线 |
| 所需点数（补充） | $N>\frac{R^2\ln(1/\delta)}{2g^2}$，$g$ 为领先幅度 | 由分裂条件反解 |
| BIRCH 的 CF | $\langle n,LS,SS\rangle$，新点：$n+1$，$LS+x$，$SS+x^2$ | $O(1)$ 增量更新 |

**2. Hoeffding 树算法步骤**

```text
1. 为根节点建立 storage（全 0 计数器 n(attr, value, class)）
2. 每来一个数据点：
   a. 沿树走到它所属的叶子；把该叶子的对应计数器各 +1（每个属性一个）
   b. 只用计数器算该叶子每个剩余属性的 Gain‾
   c. 找出最大 Gain‾(A) 和第二大 Gain‾(B)
   d. 用当前 N、δ、R 算 ε
   e. 若 Gain‾(A) − Gain‾(B) > ε：按 A 分裂，为每个新叶子建立新的（全 0）storage
      否则：不分裂，等待更多数据
```

**3. 关键英文定义 / 表述**

- *Entire data stream model*: the mining result is computed from all data points read so far.
- *BIRCH is suitable for data streams because it is incremental (the CF of a cluster is updated in O(1) when a new point arrives) and scalable (one scan; memory independent of the number of points).*
- *Storage of a leaf node*: counters n(A, v, k) = number of data points at the leaf with attribute A = v and class k; when a new point arrives, increment the corresponding counters.
- *$\overline{\text{Gain}}(A,T)$ is the information gain estimated from the N data points read so far; it approaches the true $\text{Gain}(A,T)$ as N becomes large.*
- *If $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$, where A and B have the greatest and second greatest estimated gains, then with probability at least $1-\delta$, $\text{Gain}(A,T)-\text{Gain}(B,T)>0$; hence we split on A.*
- *$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$, R = log c (c = number of classes); a larger N gives a smaller ε.*

**4. 课件中的关键数字（8 条记录的例子）**

| 场景 | Race | Income | Child | 选谁 |
|---|---|---|---|---|
| 静态，根节点（Slide 6，也是前 8 个点的估计值） | 0.1887 | 0.3113 | **0.5488** | Child |
| 静态，child=no 节点（Slide 7） | 0.0729 | **0.7219** | — | Income |
| 整个数据流的真实值（Slides 11–12） | 0.2624 | 0.3513 | **0.4180** | Child |
| 另外 8 个点的估计值（Slide 12，示意值） | 0.1287 | **0.4113** | 0.3488 | Income（选错） |

**5. 常见陷阱**

1. $\epsilon$ 里用自然对数 $\ln$，信息增益里用 $\log_2$。两者不能混用。
2. 先用新记录**更新计数器和 $N$**，再算 $\epsilon$ 和 Gain。
3. 分裂条件比较的是“最大减第二大”与 $\epsilon$，而且是严格大于；不满足就**不分裂**。
4. 类别数 $c>2$ 时 $R=\log_2 c\neq1$，公式里的 $R^2$ 不能丢。
5. $c$ 是**目标属性**的类别个数。
6. 用计数器算 $\text{Info}(T_v)$ 时，分母是 $\lvert T_v\rvert$（该取值的点数），不是 $N$。
7. 新叶子的 storage 从 0 开始，因为父节点的计数器无法推出子集内其他属性的分布。
8. Slide 12 的计数器是动画遗留，与那页的 Gain 数字不对应；Slide 23 “8 个点就分裂”也只是示意。
9. $\delta$ 小表示要求高，$\epsilon$ 会变大，需要更多数据才会分裂。

**6. 与其他章节的联系**

- **L08 Classification**：ID3、熵、信息增益，以及同一个 Race/Income/Child/Insurance 例子（[L08 Slide 12](L08-classification.md#s12) 起）。Hoeffding 树就是“流式 ID3”。
- **L05 Other Clustering**：BIRCH 与 CF $\langle n,LS,SS\rangle$（[L05 Slide 14](L05-other-clustering.md#s14) 起）。本章 Slide 3 直接引用它的两个优点。
- **L13 Data Stream**：数据流的特点与 Entire / Sliding Window 两种模型（[L13 Slide 5](L13-data-stream.md#s5)–[Slide 8](L13-data-stream.md#s8)）；Sticky Sampling 同样用“置信度 $1-\delta$”的概率保证，Lossy Counting 则是 100% 确定的。本章的 Hoeffding 树和 Sticky Sampling 一样，是**以高概率正确**的算法。
- **通用思想**：数据流算法 = **只存可增量更新的摘要统计量**（CF、计数器）+ **用概率界控制近似误差**（$\epsilon$、$\delta$）。
