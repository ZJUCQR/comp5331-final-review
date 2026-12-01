# L13 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "历年 Final 考到本章"
    [2019 Q7(b)](../papers/final-2019.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### 数据流上的聚类：直接用 BIRCH { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

!!! tip "考点"
    “Why is BIRCH suitable for clustering over data streams?”

    *BIRCH is incremental: when a new data point arrives, it only updates the CF = ⟨n, LS, SS⟩ of the closest cluster in O(1) time, without re-scanning old data. It is scalable: it needs only one scan, and its memory depends on the number of CF entries, not on the number of data points.*

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### 静态决策树第 1 步：根节点选 Child { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

根节点 Gain：Race 0.1887，Income 0.3113，**Child 0.5488** → 按 Child 分裂（同 L07）。

### 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

child=no 节点：Race 0.0729，**Income 0.7219** → 按 Income 分裂。

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L13 Slide 8](../assets/slides/L13/s008.jpg){ .slide loading=lazy }

约束：one pass、内存有限，只存摘要统计量；本章用 **Entire Data Streams** 模型。决策树要解决：存什么（计数器）、何时分裂（Hoeffding 界）。

!!! tip "考点"
    “Entire data stream model vs sliding window model?” *In the entire data stream model, the mining result is obtained from all data points read so far; in the sliding-window model, the result is obtained only from the most recent data points inside the window.*

### 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L13 Slide 9](../assets/slides/L13/s009.jpg){ .slide loading=lazy }

$n(A,v,k)$ = 该叶子中 $A=v$ 且 class $=k$ 的点数（课件 12 个计数器）。*Whenever we read a new data point, we just increment the correspondence variables*；Gain 只用计数器即可算出：

$$
\text{Info}(A,T)=\sum_{v}\frac{\sum_{k}n(A,v,k)}{N}\,\text{Info}(T_v),\qquad \text{Info}(T_v)=-\sum_{k}\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}\log_2\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}
$$

每叶存 $\sum_A(\text{number of values of }A)\times c$ 个计数器（此处 12），与 $N$ 无关。

!!! tip "考点（2026 课堂练习 11 Nov；2019 Final Q7(b)、2022 Final Q8(b) 的第 (iii) 问）"
    - “Express Info(T_black) in terms of the variables stored in this classification data stream model.” 分母是 $n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$，不是 $N$。
    - *For each leaf node, the Hoeffding tree stores a counter n(A, v, k) for every attribute A, value v and class k, i.e., the number of data points reaching this leaf with A = v and class k. When a new data point arrives, we increment the corresponding counters. The information gain can be computed from these counters only.*

!!! warning "易错点"
    第三个参数是**类别**，不是属性；计数器**每个叶节点一份**。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[静态决策树第 1 步：根节点选 Child](#s6)、[每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)、[前 8 个点的估计值 vs 整个数据流的真实值（这次选对了）](#s11)、[Hoeffding Tree Algorithm：分裂条件](#s14)；信息熵 Info 见 [L07 · 熵的定义](L07-classification.md#s10)–[根节点：Info(T) 与属性 Race 的信息增益](L07-classification.md#s12)

!!! question "题目（原文）"
    Express Info(T_black) in terms of variables stored in this "classification" data stream model

    （背景，据 [每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)：在数据流上做决策树分类，训练记录的属性为 Race、Income、Child，类别为 Insurance ∈ {yes, no}。每个叶结点**不存原始记录**，只存计数器 n(属性, 取值, 类别)，例如 n(Race, black, yes) = 1，n(Race, black, no) = 3，n(Race, white, yes) = 3，n(Race, white, no) = 1。每读到一条新记录，就把对应的计数器加 1。）

??? success "分步解析与答案"
    **官方答案**：

    $$
    \begin{aligned}
    \text{Info}(T_{black}) =\; & -\frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \\
    & -\frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})}
    \end{aligned}
    $$

    **考场标准答法（English）**

    > Info(T_black) = − [n(Race, black, no) / (n(Race, black, yes) + n(Race, black, no))] × log [n(Race, black, no) / (n(Race, black, yes) + n(Race, black, no))] − [n(Race, black, yes) / (n(Race, black, yes) + n(Race, black, no))] × log [n(Race, black, yes) / (n(Race, black, yes) + n(Race, black, no))].
    > Here n(Race, black, yes) + n(Race, black, no) is the number of tuples with Race = black. With the stored values 1 and 3, Info(T_black) = −(3/4)log(3/4) − (1/4)log(1/4) = 0.8113.

## 只读一部分数据：估计的信息增益可能出错 { #sec-1-estimated-gain }

### 不能“等”所有数据点 { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

### 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L13 Slide 11](../assets/slides/L13/s011.jpg){ .slide loading=lazy }

$\overline{\text{Gain}}(A,T)$：由目前读到的 $N$ 个点算的**估计值**；$\text{Gain}(A,T)$：整个数据流的**真实值**。前 8 点估计 0.1887 / 0.3113 / **0.5488**，真实 0.2624 / 0.3513 / **0.4180**：有误差但排名没变，选 Child 正确。

### 换另外 8 个点：估计会选错属性 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

另外 8 个点：估计最大 **Income（0.4113）**，真实最大 **Child（0.4180）** → 选错。

### 思路：读“足够多”的点再分裂 { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

$$
\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\ \Rightarrow\ P\big(\text{Gain}(A,T)-\text{Gain}(B,T)>0\big)\ge 1-\delta
$$

领先 $\le\epsilon$ 时**不分裂，继续读数据**（$N$ 增大，$\epsilon$ 变小）。

!!! tip "考点：分裂条件（2019 Final Q7(b)(ii)、2022 Final Q8(b)(ii) 原题）"
    “Please state the condition such that if this condition is satisfied, we need to perform this splitting operation.”

    *Let A be the attribute whose information gain (computed from the updated variables) is the greatest, and B be the attribute whose information gain is the second greatest. The condition is $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$. If it holds, then with probability at least $1-\delta$, $\text{Gain}(A)-\text{Gain}(B)>0$, i.e., A is truly better than B, so we split the node on attribute A.*

!!! warning "易错点"
    比较**最大与第二大之差**，不是“最大值 $>\epsilon$”；严格 $>$；条件用估计值 $\overline{\text{Gain}}$，结论关于真实值 Gain。

### ε 的公式与 R = log c { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

$$
\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
$$

$N$ = 至今读到的点数；**$R=\log c$**（$c$ = 类别数，Gain 的范围），两类 $R=1$。**If $N$ is larger, $\epsilon$ is smaller.** 2019 Final Q7(b)(i)：$\delta=0.1$，$N=120$ → $\epsilon=\sqrt{2.302585/240}=0.097950$。

!!! tip "考点：算 $\epsilon$（2019 Final Q7(b)(i)、2022 Final Q8(b)(i)，要求保留 6 位小数）"
    - 题目会说明 “ln(·) refers to a natural logarithm, but the logarithm used in the ID3 decision tree has base 2”。
    - $N$ 用**更新后**的点数（旧 119 + 新 1 → $N=120$）。
    - *$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$, where N is the number of data points read so far, δ is a user parameter in (0, 1), and R = log c is the range of the information gain, c being the number of classes. A larger N gives a smaller ε.*

!!! warning "易错点"
    $\epsilon$ 用 $\ln$，Gain 和 $R=\log c$ 用 $\log_2$；$c$ 是**类别**个数（不是属性取值数），$c>2$ 时 $R^2=(\log_2 c)^2$ 不能省。

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }
    ![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }
    ![L13 Slide 19](../assets/slides/L13/s019.jpg){ .slide loading=lazy }
    ![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

- 根节点开始时即叶子，storage 全 0；新点只走到**一个**叶子，只更新、检查该叶子，然后丢弃数据点。
- “remaining” 属性 = 根到该叶路径上未用过的属性；分裂后每个新叶子建**全 0** storage。

!!! tip "考点：完整的四步答题模板"
    1. **先更新**：3 个计数器各加 1，$N$ 加 1；
    2. **算 $\epsilon$**（$\ln$，分母 $2N$）；
    3. **算 Gain**（计数器，$\log_2$，6 位小数）；
    4. **比较**：最大减第二大 $>\epsilon$ 则按最大的分裂；否则 “we do not perform any node splitting operation”。

### 算法运行动画：根节点 → 分裂 → 新叶子 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L13 Slide 24](../assets/slides/L13/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–23 页原图（逐步展示）"
    ![L13 Slide 21](../assets/slides/L13/s021.jpg){ .slide loading=lazy }
    ![L13 Slide 22](../assets/slides/L13/s022.jpg){ .slide loading=lazy }
    ![L13 Slide 23](../assets/slides/L13/s023.jpg){ .slide loading=lazy }

!!! tip "考点"
    “Describe how the Hoeffding tree processes a new data point.”

    *When a new data point arrives, it is sorted down the tree to a leaf node. We update the storage of that leaf (increment the corresponding counters n(attribute, value, class)), compute the information gain of each remaining attribute from the counters, and find the best attribute A and the second best attribute B. If $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$, we split the leaf on A and create an empty storage for each new leaf; otherwise we wait for more data points.*

## 本章知识点速查 { #summary }

| 量 | 公式 |
|---|---|
| 叶子 storage | 计数器 $n(A,v,k)$，新点对应计数器 +1；$\lvert T_v\rvert=\sum_k n(A,v,k)$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log c$（两类 $R=1$），$\ln$ 为自然对数 |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\Rightarrow P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ |
| BIRCH CF | $\langle n,LS,SS\rangle$，新点 $O(1)$ 更新 |

**Hoeffding 树每来一个点**：走到所属叶子 → 计数器 +1、$N$ +1 → 用计数器算剩余属性的 $\overline{\text{Gain}}$，找最大 A、第二大 B → 算 $\epsilon$ → 差值 $>\epsilon$ 则按 A 分裂、新叶子建全 0 storage，否则不分裂。
