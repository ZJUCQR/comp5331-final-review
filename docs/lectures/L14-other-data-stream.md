# L14 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "历年 Final 考到本章"
    [2019 Q7(b)](../papers/final-2019.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 本章导学 { #intro }

**本章解决什么问题？** 把聚类和分类搬到**数据流 (data stream)** 上（L13 讲的是数据流上的频繁项）：

1. **聚类 (clustering)**：直接用 L05 的 **BIRCH**，因为它本来就是 **incremental（增量）**、**scalable（可扩展）**。
2. **分类 (classification)**（本章主体）：静态 ID3 决策树要反复扫描整张表；数据流只能看一遍、也存不下。解决方案是 **Hoeffding 树 (Hoeffding Tree)**：
    - 每个叶节点只存一组**计数器** $n(\text{attribute},\text{value},\text{class})$，用它们算**信息增益 (information gain)** 的估计值 $\overline{\text{Gain}}$；
    - 只有当“最好属性 $A$”与“第二好属性 $B$”的估计增益之差大于 $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$ 时才分裂节点，这样能以至少 $1-\delta$ 的概率保证 $A$ 真的比 $B$ 好。

**考试**：2019 Final Q7(b) / 2022 Final Q8(b)（两题数据相同）给出根节点的 12 个计数器，先用一条新记录更新计数器，然后 (i) 算 $\epsilon$；(ii) 写出分裂条件；(iii) 用计数器算某属性的信息增益；(iv) 判断要不要分裂。2026 课堂练习（11 Nov）：只用计数器写出 $\text{Info}(T_{black})$。BIRCH 只要求会说出它适合数据流的原因（incremental、scalable）。

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### 数据流上的聚类：直接用 BIRCH { #s3 }

![L14 Slide 3](../assets/slides/L14/s003.jpg){ .slide loading=lazy }

- 方法：**BIRCH**；
- 优点 (Advantages)：**Incremental（增量）**、**Scalable（可扩展）**。

数据流上的聚类不用发明新算法，L05 的 BIRCH 本身就满足数据流的要求。

!!! note "前置知识：BIRCH 与聚类特征 CF"
    BIRCH = Balanced Iterative Reducing and Clustering using Hierarchies。它为每个簇只存一个**聚类特征 (clustering feature, CF)**：

    $$
    \text{CF}=\langle n,\ LS,\ SS\rangle,\qquad LS=\sum_{i=1}^{n}x_i,\qquad SS=\sum_{i=1}^{n}x_i^2
    $$

    其中 $n$ 是簇中点数，$LS$ 是线性和 (linear sum)，$SS$ 是平方和 (square sum)。均值、半径、直径都能只用 CF 算出，例如

    $$
    \mu=\frac{LS}{n},\qquad R^2=\frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2=\frac{SS}{n}-\left(\frac{LS}{n}\right)^2
    $$

    新点 $x$ 到来时，找到最近的簇，只做三次加法：$n\leftarrow n+1$，$LS\leftarrow LS+x$，$SS\leftarrow SS+x^2$，时间 $O(1)$。簇的直径超过阈值就分成两个子簇。

**两个优点的含义**：

- **Incremental（增量）**：每来一个点，只用它更新已有的 CF，不需要重新扫描旧数据，正好满足数据流“只能看一遍”的约束。
- **Scalable（可扩展）**：每个点只扫描一次，每次更新 $O(1)$；内存只和簇（CF 条目）的数量有关，与数据点总数无关。所以数据量无限增长也能处理。

!!! tip "考点"
    “Why is BIRCH suitable for clustering over data streams?”

    标准答法：*BIRCH is incremental: when a new data point arrives, it only updates the clustering feature CF = ⟨n, LS, SS⟩ of the closest cluster in O(1) time, without re-scanning old data. It is scalable: it needs only one scan of the data, and its memory depends on the number of clusters (CF entries), not on the number of data points.*

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### 静态决策树第 1 步：根节点选 Child { #s6 }

![L14 Slide 6](../assets/slides/L14/s006.jpg){ .slide loading=lazy }

8 条**静态数据 (Static data)**，输入属性 Race、Income、Child，目标属性（类别）是 **Insurance**（L08 的同一例子）：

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

根节点：Gain(Race, T) = 0.1887，Gain(Income, T) = 0.3113，**Gain(Child, T) = 0.5488（最大）** → root 按 Child 分裂；child=yes 叶子 **100% Yes / 0% No**，child=no 叶子 **20% Yes / 80% No**。

!!! note "前置知识：熵、信息增益与 ID3"
    信息增益里的 $\log$ 一律以 2 为底，约定 $0\log 0=0$。**熵 (entropy)**：数据集 $T$ 中各类别占比为 $p_1,\dots,p_c$，则

    $$
    \text{Info}(T)=-\sum_{k=1}^{c}p_k\log_2 p_k
    $$

    全是同一类时熵为 0；两类各占一半时熵为 1（两类时的最大值）。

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

    **结论**：$0.5488>0.3113>0.1887$，所以根节点按 **Child** 分裂。child=yes 3 条全是 yes（100% / 0%）；child=no 5 条，1 yes、4 no（20% / 80%）。

### 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L14 Slide 7](../assets/slides/L14/s007.jpg){ .slide loading=lazy }

- child=yes 叶子已经是纯的（100% Yes），不用再分。
- child=no 节点（20% Yes / 80% No）继续分裂，只剩 **Race** 和 **Income**（Child 已用过）：Gain(Race, T) = 0.0729，**Gain(Income, T) = 0.7219（最大）**。
- 树长出第二层：Income=high 的叶子是 100% Yes / 0% No，Income=low 的叶子是 0% Yes / 100% No。

**注意**：这里的 $T$ 是**到达 child=no 节点的 5 条记录**，不是全部 8 条。

!!! example "手算：child=no 节点上的 Gain"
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

    选 **Income**。两个叶子都是纯的，树构造结束。

```text
                 root
        child=yes /  \ child=no
     100% Yes, 0% No   (20% Yes, 80% No)
                    Income=high /  \ Income=low
              100% Yes, 0% No       0% Yes, 100% No
```

**为什么这对数据流是问题**：静态 ID3 在每个节点都要把到达该节点的**全部**记录拿出来重新统计；数据流上记录读过就丢，而且永远不会“读完”。

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L14 Slide 8](../assets/slides/L14/s008.jpg){ .slide loading=lazy }

```text
[... o o o o  Unbounded Data] --> [Computer] --> [Output (Data Mining Results)]
                                       ^
                               Real-time Processing
```

- **Unbounded Data（无界数据）**：数据点一个接一个到来，没有尽头。
- **Real-time Processing（实时处理）**：每个点到来时就要处理，并且随时能给出当前的挖掘结果。

与静态数据（可存下来反复扫描）不同，数据流有两条硬约束：**只能扫描一遍 (one pass)**；**内存有限**，只能保留**摘要统计量 (summary statistics)**。本章都在 **Entire Data Streams** 模型下：挖掘结果基于从开始到现在读到的所有数据点（与之相对的 Sliding Window 模型只看最近一个窗口内的数据，见 L13）。决策树要在这种条件下增长，必须解决：

1. **存什么？** 不能存原始记录，只能存摘要（计数器）。
2. **什么时候分裂？** 不能等所有数据，必须在读了一部分数据后就决定（Hoeffding 界）。

!!! tip "考点"
    “What is the difference between the entire data stream model and the sliding window model?” *In the entire data stream model, the mining result is obtained from all data points read so far; in the sliding-window model, the result is obtained only from the most recent data points inside the window.*

### 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L14 Slide 9](../assets/slides/L14/s009.jpg){ .slide loading=lazy }

每个叶节点的存储 (**Storage for each leaf node**) 是 12 个计数器：

| 计数器 | 值 | 计数器 | 值 | 计数器 | 值 |
|---|---|---|---|---|---|
| n(Race, black, yes) | 1 | n(Income, high, yes) | 2 | n(child, yes, yes) | 3 |
| n(Race, black, no) | 3 | n(Income, high, no) | 0 | n(child, yes, no) | 0 |
| n(Race, white, yes) | 3 | n(Income, low, yes) | 2 | n(child, no, yes) | 1 |
| n(Race, white, no) | 1 | n(Income, low, no) | 4 | n(child, no, no) | 4 |

- 第三个参数是**目标属性 Insurance 的取值（类别）**。
- **Whenever we read a new data point, we just increment the correspondence variables**（每读一个新数据点，只要把对应的计数器加 1）。
- 三个 Gain（0.1887、0.3113、0.5488）**只用这 12 个计数器**就能算出，和用原始表格算的完全一样。

**计数器的定义**：

$$
n(A,v,k)=\text{number of data points (at this leaf) with } A=v \text{ and class}=k
$$

例如 n(Race, black, yes) 表示“Race = black 并且 Insurance = yes”的记录个数。

自检：每个属性的 4 个计数器之和都等于 8（读过的点数 $N$）。这 12 个计数器统计的是**全部 8 个点**，即**根节点尚未分裂时**的 storage。

**为什么只存计数器就够了？** 计算信息增益只需要“每个属性取值下各类别有多少个”，而这些数正好都是计数器（或计数器之和）：

- 总点数：$N=\sum_{v}\sum_{k}n(A,v,k)$，任选一个属性求和都行，例如 $1+3+3+1=8$。
- 各类别个数：yes 的个数 $=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{white},\text{yes})=1+3=4$；no 的个数 $=3+1=4$。由此 $\text{Info}(T)=1$。
- 子集大小：$\lvert T_{black}\rvert=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})=1+3=4$。
- 子集的熵：

$$
\text{Info}(T_{black})=-\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}-\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}
$$

代入数值得 $-\frac{1}{4}\log_2\frac{1}{4}-\frac{3}{4}\log_2\frac{3}{4}=0.8113$。一般地：

$$
\text{Info}(A,T)=\sum_{v}\frac{\sum_{k}n(A,v,k)}{N}\,\text{Info}(T_v),\qquad \text{Info}(T_v)=-\sum_{k}\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}\log_2\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}
$$

**更新规则**：新点 (Race = $r$, Income = $i$, Child = $h$, Insurance = $y$) 到来时，每个属性恰好有一个计数器加 1：

$$
n(\text{Race},r,y)\mathrel{+}=1,\qquad n(\text{Income},i,y)\mathrel{+}=1,\qquad n(\text{Child},h,y)\mathrel{+}=1
$$

所以每个点只做 3 次加法，原始记录随即丢弃。

**存储量**：每个叶子的计数器个数 $=\sum_{A}(\text{number of values of }A)\times c$，即每个属性的取值个数之和再乘以类别数 $c$。这里是 $(2+2+2)\times2=12$。这个数**与读过的点数 $N$ 无关**，无论数据流多长，每个叶子的内存都是固定的。

!!! info "计数器只记“边缘”统计，不记属性之间的组合"
    计数器只知道“Race=black 的有几个 yes”，不知道“Race=black **且** Child=no 的有几个 yes”。所以根节点按 Child 分裂后，**不能**从根的计数器推出 child=no 子集里 Race 的分布，新叶子的计数器只能从 0 开始重新累计。

!!! tip "考点（2026 课堂练习 11 Nov；2019 Final Q7(b)、2022 Final Q8(b) 的第 (iii) 问）"
    - “Express Info(T_black) in terms of the variables stored in this classification data stream model.” 答案就是上面那条用 $n(\text{Race},\text{black},\cdot)$ 写的熵公式。分母是 $n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$，不是总数 $N$。
    - 先更新再计算：题目给出旧计数器和一条新记录时，**先把 3 个对应的计数器各加 1，$N$ 也加 1**，再算 Gain。
    - 标准表述：*For each leaf node, the Hoeffding tree stores a counter n(A, v, k) for every attribute A, every value v of A and every class k, i.e., the number of data points reaching this leaf with A = v and class k. When a new data point arrives, we increment the corresponding counters. The information gain can be computed from these counters only, without storing the raw data.*

!!! warning "易错点"
    - 第三个参数是**类别**（Insurance 的取值），不是第二个属性。
    - 每个属性的计数器之和都等于 $N$。题目数据不满足这一点时，先检查是不是漏加了新记录。
    - 计数器是**每个叶节点一份**，而不是全树一份。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[静态决策树第 1 步：根节点选 Child](#s6)、[每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)、[前 8 个点的估计值 vs 整个数据流的真实值（这次选对了）](#s11)、[Hoeffding Tree Algorithm：分裂条件](#s14)；信息熵 Info 见 [L08 · 熵的定义](L08-classification.md#s10)–[根节点：Info(T) 与属性 Race 的信息增益](L08-classification.md#s12)

!!! question "题目（原文）"
    Express Info(T_black) in terms of variables stored in this "classification" data stream model

    （背景，据 [每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)：在数据流上做决策树分类，训练记录的属性为 Race、Income、Child，类别为 Insurance ∈ {yes, no}。每个叶结点**不存原始记录**，只存计数器 n(属性, 取值, 类别)，例如 n(Race, black, yes) = 1，n(Race, black, no) = 3，n(Race, white, yes) = 3，n(Race, white, no) = 1。每读到一条新记录，就把对应的计数器加 1。）

??? success "分步解析与答案"
    **思路**：原始记录读过就丢了，只剩计数器。$T_{black}$（Race = black 的记录）里 yes 和 no 的个数正好存在计数器里：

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

    **Step 3：代入数字验算**

    n(Race, black, yes) = 1，n(Race, black, no) = 3，所以 $\lvert T_{black}\rvert=4$：

    $$
    \text{Info}(T_{black})=-\frac34\log_2\frac34-\frac14\log_2\frac14=0.3113+0.5=0.8113
    $$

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

### 不能“等”所有数据点 { #s10 }

![L14 Slide 10](../assets/slides/L14/s010.jpg){ .slide loading=lazy }

1. **It is impossible to build a decision tree according to all data points**：不可能用全部数据点建决策树；
2. **Because we have to “wait” for all data points**：因为那样要“等”所有数据点到齐，而数据流永远不会到齐；
3. **Instead, we just read a certain amount of data points and build a decision tree**：退而求其次，只读一定数量的数据点就开始建树；
4. **However, there is a problem (incorrect information gain)**：但这样有问题，算出的信息增益不是真实值，可能不准。

必须在“读了一部分数据”时就选分裂属性，且选择不能撤销（旧数据已丢）。关键问题：**用部分数据算出的 Gain 有多可信？**

### 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L14 Slide 11](../assets/slides/L14/s011.jpg){ .slide loading=lazy }

“According to the first 8 data points” 得到带横线的估计值，“According to the entire data streams” 得到不带横线的真实值。

**记号（全章通用）**：

- $\overline{\text{Gain}}(A,T)$：根据**目前读到的 $N$ 个点**（即计数器）算出的**估计值 (estimated / observed gain)**；
- $\text{Gain}(A,T)$：假如能看到**整个数据流**时的**真实值 (true gain)**（实际永远算不出来，这里只是演示）。

**逐项比较**：

| 属性 | 估计值 $\overline{\text{Gain}}$（前 8 点） | 真实值 Gain（整个流） | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1887 | 0.2624 | +0.0737 |
| Income | 0.3113 | 0.3513 | +0.0400 |
| Child | 0.5488 | 0.4180 | −0.1308 |

每个估计值都有误差，但**排名没变**（Child > Income > Race），所以用前 8 个点选 Child **碰巧是对的**。

### 换另外 8 个点：估计会选错属性 { #s12 }

![L14 Slide 12](../assets/slides/L14/s012.jpg){ .slide loading=lazy }

假设数据流开头是**另外 8 个点**（“first 8 “other” data points”），估计值变了，真实值不变。按估计值最大的是 **Income（0.4113）**，会在根节点按 Income 分裂；但真实最好的是 **Child（0.4180）**——**选错了**。

| 属性 | 估计值（另外 8 点） | 真实值 | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1287 | 0.2624 | +0.1337 |
| Income | **0.4113**（估计最大） | 0.3513 | −0.0600 |
| Child | 0.3488 | **0.4180**（真实最大） | +0.0692 |

!!! warning "注意：这页的 Gain 是示意值"
    这页图中的 12 个计数器与上一页相同，算不出 0.1287 / 0.4113 / 0.3488；新数字只是**示意用的假设值**，不要拿计数器去凑。

**原因**：8 个点太少，Gain 波动很大；真实的 Child 和 Income 只差 $0.4180-0.3513=0.0667$，少量样本的噪声就足以把排名颠倒。

!!! info "Hoeffding 规则如何避免这个错误"
    这里有 2 个类别，所以 $R=1$。取 $\delta=0.05$，$N=8$：

    $$
    \epsilon=\sqrt{\frac{1^2\times\ln 20}{2\times8}}=\sqrt{\frac{2.9957}{16}}=\sqrt{0.18723}=0.4327
    $$

    估计值中最大与第二大之差为 $0.4113-0.3488=0.0625<0.4327$，Hoeffding 规则会说“证据不够，先不分裂，继续读数据”，从而**避免了这次错误的分裂**。要让差值 0.0625 超过 $\epsilon$，需要 $N>\frac{\ln 20}{2\times0.0625^2}=\frac{2.9957}{0.0078125}=383.45$，也就是至少 384 个点。到那时估计值通常已经接近真实值。

### 思路：读“足够多”的点再分裂 { #s13 }

![L14 Slide 13](../assets/slides/L14/s013.jpg){ .slide loading=lazy }

- **Idea**：Read “enough” data points before making a decision to split the data points（在决定分裂之前，先读“足够多”的数据点）。
- Let $N$ be the number of data points read so far（$N$ = 目前读到的数据点个数）。
- $\overline{\text{Gain}}(A,T)$ approaches $\text{Gain}(A,T)$ when $N$ becomes large（$N$ 越大，估计值越接近真实值）。

这就是**大数定律 (law of large numbers)**：样本量越大，样本比例（计数器 / $N$）越接近真实比例，$\overline{\text{Gain}}$ 也越接近真实 Gain。但算法需要一个**可计算的停止条件**：读了 $N$ 个点、领先多少时就能有把握地分裂？→ Hoeffding 界。

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L14 Slide 14](../assets/slides/L14/s014.jpg){ .slide loading=lazy }

- **Given**（已知）：
    - $\overline{\text{Gain}}(A,T)$ is the greatest value：在当前节点所有（剩余）属性中，属性 $A$ 的**估计**增益最大；
    - $\overline{\text{Gain}}(B,T)$ is the second greatest value：属性 $B$ 的**估计**增益第二大；
    - $\delta$：a user parameter (a real no. between 0 and 1)，用户自己设定的参数，取值在 0 和 1 之间。
- **结论**：if $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$，则
    - the probability that $\text{Gain}(A,T)-\text{Gain}(B,T)>0$（注意这里**没有横线**，是**真实**增益）
    - is at least $1-\delta$。
- **$\epsilon$ is dependent on $\delta$ and the number of data points read so far**（$\epsilon$ 取决于 $\delta$ 和目前读到的点数 $N$）。

用公式写：

$$
\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\ \Rightarrow\ P\big(\text{Gain}(A,T)-\text{Gain}(B,T)>0\big)\ge 1-\delta
$$

!!! note "前置知识：概率与“至少 $1-\delta$ 的置信度”"
    “概率至少是 $1-\delta$”即**置信度 (confidence)** $1-\delta$。例如 $\delta=0.05$：至少 95% 把握结论成立，出错概率不超过 5%。$\delta$ 越小要求越严，需要的数据越多。

**怎么理解**：估计值有误差，$\epsilon$ 是置信度 $1-\delta$ 下**误差的上限**。估计出的领先幅度**超过** $\epsilon$，就算误差全部不利于 $A$，$A$ 仍然领先；领先幅度 $\le\epsilon$ 时差距可能只是噪声，**不分裂，继续读数据**（$N$ 增大，$\epsilon$ 变小）。只比较第一名和第二名：$B$ 是 $A$ 最强的竞争者，$A$ 能稳赢 $B$，其他属性更赢不了 $A$。

!!! tip "考点：分裂条件（2019 Final Q7(b)(ii)、2022 Final Q8(b)(ii) 原题）"
    “Please state the condition such that if this condition is satisfied, we need to perform this splitting operation.” 官方答法：

    *Let A be the attribute whose information gain (computed from the updated variables) is the greatest, and B be the attribute whose information gain is the second greatest. The condition is $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$. If it holds, then with probability at least $1-\delta$, $\text{Gain}(A)-\text{Gain}(B)>0$, i.e., A is truly better than B, so we split the node on attribute A.*

!!! warning "易错点"
    - 条件里比较的是**最大与第二大的差**，不是“最大值 $>\epsilon$”。
    - 不等号是严格的 $>$；差值 $\le\epsilon$ 时**不分裂**。
    - 横线不能丢：条件里用的是**估计值** $\overline{\text{Gain}}$，概率结论说的是**真实值** Gain。
    - $\delta$ 是**出错概率的上限**，不是置信度。置信度是 $1-\delta$。

### ε 的公式与 R = log c { #s15 }

![L14 Slide 15](../assets/slides/L14/s015.jpg){ .slide loading=lazy }

$$
\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
$$

- where $N$ is the total number of data points read so far（目前读到的数据点总数）；
- $R$ is the range of $\text{Gain}(A,T)$（信息增益取值范围的长度）：**$R=\log c$ for “Gain(A, T)”, where $c$ is the total number of possible classes in the target attribute**（$c$ = 目标属性的类别个数）。
- **If $N$ is larger, $\epsilon$ is smaller**（$N$ 越大，$\epsilon$ 越小）。

!!! note "前置知识：自然对数 $\ln$"
    $\ln x=\log_e x$，$e\approx2.718$。例如 $\ln 10=2.302585$，$\ln 20=2.995732$，$\ln 100=4.605170$。计算器上是 `ln` 键，**不是** `log`。

**为什么 $R=\log c$**（$\log$ 以 2 为底，与信息增益一致）：

1. $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)\ge0$（分裂不会让期望熵变大）。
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

    **例 2（前 8 个点）**：两类，$\delta=0.05$，$N=8$。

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

**由公式反解所需点数**（判断“还要读多少点”）：给定观察到的领先幅度 $g=\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)$，满足 $g>\epsilon$ 等价于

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
    - $N$ = “total number of data points read so far”；考试只涉及根节点，即读到的总点数。

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L14 Slide 16](../assets/slides/L14/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L14 Slide 17](../assets/slides/L14/s017.jpg){ .slide loading=lazy }
    ![L14 Slide 18](../assets/slides/L14/s018.jpg){ .slide loading=lazy }
    ![L14 Slide 19](../assets/slides/L14/s019.jpg){ .slide loading=lazy }
    ![L14 Slide 20](../assets/slides/L14/s020.jpg){ .slide loading=lazy }

完整的 Hoeffding 树算法（原文）：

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

**逐行讲解**：

1. **Create a storage for the root node**：开始时树只有根节点（同时也是叶子），建立一份全 0 的计数器 $n(\cdot,\cdot,\cdot)$。
2. **Whenever the data point comes**：每来一个数据点执行一次（实时处理）。
3. **Update the storage**（*Increment the correspondence counts*）：每个属性对应的 $n(\text{attr},\text{value},\text{class})$ 加 1，然后丢弃这个数据点。
4. **Calculate Information Gain of each (remaining) attribute**（*Use the storage to calculate the information gain*）：只用计数器算每个属性的 $\overline{\text{Gain}}$。“remaining” 指从根到这个叶子的路径上**还没用过**的属性（如 child=no 叶子只算 Race 和 Income）。
5. **Find**：估计增益最大的属性 $A$ 和第二大的属性 $B$。
6. **If $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$**：用当前的 $N$ 算 $\epsilon$，检查 Hoeffding 条件。
    - 成立：**Perform the splitting according to attribute A**，把这个叶子按 $A$ 分裂，$A$ 的每个取值长出一个新叶子；**For each leaf node, create a storage for this node**，为每个新叶子建立一份新的（全 0 的）storage。
    - 不成立：什么也不做，等下一个数据点。

!!! info "细节"
    - **“For each leaf node” 的实际含义**：新数据点沿树走到**恰好一个**叶子，只有这个叶子的计数器变化、需要检查。
    - **新叶子的 storage 从 0 开始**：原始数据已丢，父节点的计数器只有边缘统计。
    - **代价**：每个点只处理一次；每个叶子的内存是 $O(\text{\#attributes}\times\text{\#values}\times\text{\#classes})$，与数据流长度无关。

!!! example "手算演示（题型同 2019 / 2022 Final）：来了第 9 个点，要不要分裂？"
    **已知**：树目前只有根节点，根的 storage 就是上面的 12 个计数器（$N=8$）。两类，所以 $R=1$。取 $\delta=0.1$。新记录 $r$ = (Race, Income, Child, Insurance) = (white, high, yes, **yes**)。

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

### 算法运行动画：根节点 → 分裂 → 新叶子 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L14 Slide 24](../assets/slides/L14/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–23 页原图（逐步展示）"
    ![L14 Slide 21](../assets/slides/L14/s021.jpg){ .slide loading=lazy }
    ![L14 Slide 22](../assets/slides/L14/s022.jpg){ .slide loading=lazy }
    ![L14 Slide 23](../assets/slides/L14/s023.jpg){ .slide loading=lazy }

动画演示算法运行（每来一个点：**Update storage / See whether we can split the node**）：

- $N$ = 1、2：树只有 root 和它的 Storage；更新、检查、不分裂。
- $N$ = 8：根节点满足分裂条件，按 **Child** 分裂：child=yes 叶子 **100% Yes / 0% No**；child=no 叶子 **20% Yes / 80% No**，挂着新的 Storage。百分比由根的计数器得出：$n(\text{child},\text{yes},\text{yes})=3$，$n(\text{child},\text{yes},\text{no})=0$；$n(\text{child},\text{no},\text{yes})=1$，$n(\text{child},\text{no},\text{no})=4$。
- $N$ = 9：新点沿树走到 **child=no 叶子**，更新的是这个叶子的 Storage，检查它能否分裂（剩余属性只有 Race 和 Income）。

!!! warning "动画是示意，不要拿来推算"
    - **“第 8 个点就分裂”只是示意**。$N=8$ 时最大与第二大之差为 $0.5488-0.3113=0.2375$。要满足 $0.2375>\sqrt{\ln(1/\delta)/16}$，需要 $\ln(1/\delta)<16\times0.2375^2=0.9025$，即 $\delta>e^{-0.9025}\approx0.406$。常用的 $\delta$（如 0.05、0.1）在 $N=8$ 时都不会分裂（$\delta=0.05$ 时要 $N\ge27$）。动画只是为了展示“满足条件后就分裂”的流程。
    - 图中 child=yes 叶子没画 Storage；答题按伪代码 “For each leaf node, create a storage for this node”：**每个新叶子都建 storage**。

!!! tip "考点"
    简答题可能问 “Describe how the Hoeffding tree processes a new data point.”

    标准答法：*When a new data point arrives, it is sorted down the tree to a leaf node. We update the storage of that leaf (increment the corresponding counters n(attribute, value, class)), compute the information gain of each remaining attribute from the counters, and find the best attribute A and the second best attribute B. If $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$, we split the leaf on A and create an empty storage for each new leaf; otherwise we wait for more data points.*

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
| 所需点数 | $N>\frac{R^2\ln(1/\delta)}{2g^2}$，$g$ 为领先幅度 | 由分裂条件反解 |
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

**4. 关键数字（8 条记录的例子）**

| 场景 | Race | Income | Child | 选谁 |
|---|---|---|---|---|
| 静态，根节点（= 前 8 个点的估计值） | 0.1887 | 0.3113 | **0.5488** | Child |
| 静态，child=no 节点 | 0.0729 | **0.7219** | — | Income |
| 整个数据流的真实值 | 0.2624 | 0.3513 | **0.4180** | Child |
| 另外 8 个点的估计值（示意值） | 0.1287 | **0.4113** | 0.3488 | Income（选错） |

**5. 常见陷阱**

1. $\epsilon$ 里用自然对数 $\ln$，信息增益里用 $\log_2$。两者不能混用。
2. 先用新记录**更新计数器和 $N$**，再算 $\epsilon$ 和 Gain。
3. 分裂条件比较的是“最大减第二大”与 $\epsilon$，而且是严格大于；不满足就**不分裂**。
4. 类别数 $c>2$ 时 $R=\log_2 c\neq1$，公式里的 $R^2$ 不能丢。
5. $c$ 是**目标属性**的类别个数。
6. 用计数器算 $\text{Info}(T_v)$ 时，分母是 $\lvert T_v\rvert$（该取值的点数），不是 $N$。
7. 新叶子的 storage 从 0 开始，因为父节点的计数器无法推出子集内其他属性的分布。
8. “另外 8 个点”的 Gain 只是示意值（与计数器不对应）；动画中“8 个点就分裂”也只是示意。
9. $\delta$ 小表示要求高，$\epsilon$ 会变大，需要更多数据才会分裂。
