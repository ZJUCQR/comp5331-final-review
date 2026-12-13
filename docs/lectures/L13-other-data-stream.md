# L13 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "历年 Final 考到本章"
    [2019 Q7(b)](../papers/final-2019.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b) · [2026 Q4(c)](../papers/final-2026.md#q4c)

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### 数据流上的聚类：直接用 BIRCH { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

数据流上的聚类直接用 **BIRCH**。BIRCH 每个簇只存聚类特征 CF = ⟨n, LS, SS⟩（点数、各点之和、各点平方和），课件列出它适合数据流的两个优点 (Advantages)：

- **Incremental（增量）**：新点到来时只更新最近簇的 CF（$n{+}1$，$LS{+}x$，$SS{+}x^2$，$O(1)$），不用重扫旧数据。
- **Scalable（可扩展）**：只扫描一遍，内存只与 CF 条目数有关，与点数无关。

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### 静态决策树第 1 步：根节点选 Child { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

本页先复习**静态数据 (Static data)** 上的 ID3 决策树。8 条记录，属性为 Race、Income、Child，类别为 **Insurance**：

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

根节点上分别算三个属性的信息增益。全体 4 yes / 4 no，$\text{Info}(T)=1$：

| 属性 | 各取值的 yes / no | $\text{Info}(A,T)$ | Gain(A, T) |
|---|---|---|---|
| Race | black 1 / 3，white 3 / 1 | $\frac48\times0.8113+\frac48\times0.8113=0.8113$ | 0.1887 |
| Income | high 2 / 0，low 2 / 4 | $\frac68\times0.9183=0.6887$ | 0.3113 |
| Child | yes 3 / 0，no 1 / 4 | $\frac58\times0.7219=0.4512$ | **0.5488（最大，红圈）** |

所以根节点按 Child 分裂。child=yes 的 3 条全是 yes，叶子标 **100% Yes**。child=no 的 5 条中 1 yes 4 no，标 **20% Yes / 80% No**，还要继续分裂。

### 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

接着只看到达 child=no 节点的 5 条记录（#1、#5–#8，1 yes / 4 no，$\text{Info}(T)=0.7219$），在剩下的 Race、Income 中选：

| 属性 | 各取值的 yes / no | $\text{Info}(A,T)$ | Gain(A, T) |
|---|---|---|---|
| Race | black 1 / 3，white 0 / 1 | $\frac45\times0.8113=0.6490$ | 0.0729 |
| Income | high 1 / 0，low 0 / 4 | 0 | **0.7219（最大，红圈）** |

按 Income 分裂后两个叶子都是纯的：Income=high → **100% Yes**，Income=low → **100% No**，树建成。

问题：静态 ID3 在每个节点都要重新统计**全部**到达记录，而数据流读过就丢，且永远读不完。

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L13 Slide 8](../assets/slides/L13/s008.jpg){ .slide loading=lazy }

数据流上可以做三类挖掘：**Association**、**Clustering**、**Classification**，本节讲圈出的 Classification。下方的图是数据流挖掘的设定：

- **Unbounded Data（无界数据）**：数据点源源不断到来。
- **Real-time Processing（实时处理）**：每个点到来即处理，随时输出挖掘结果 (Output)。

约束：**只扫描一遍 (one pass)**，**内存有限**，只能存**摘要统计量**。本章用 **Entire Data Streams** 模型，结果基于至今读到的所有点。在数据流上建决策树要解决两个问题：

1. **存什么？** 每个叶节点只存计数器（下一页）。
2. **何时分裂？** 只读了部分数据就要决定（Hoeffding 界）。

### 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L13 Slide 9](../assets/slides/L13/s009.jpg){ .slide loading=lazy }

**Storage for each leaf node**：叶节点不存原始记录，只存计数器

$$
n(A,v,k)=\text{number of data points (at this leaf) with } A=v \text{ and class}=k
$$

第三个参数是类别 Insurance 的取值（图中蓝圈和 “Insurance” 标注），不是属性。根节点未分裂时，8 个点得到 12 个计数器：

| 计数器 | 值 | 计数器 | 值 | 计数器 | 值 |
|---|---|---|---|---|---|
| n(Race, black, yes) | 1 | n(Income, high, yes) | 2 | n(child, yes, yes) | 3 |
| n(Race, black, no) | 3 | n(Income, high, no) | 0 | n(child, yes, no) | 0 |
| n(Race, white, yes) | 3 | n(Income, low, yes) | 2 | n(child, no, yes) | 1 |
| n(Race, white, no) | 1 | n(Income, low, no) | 4 | n(child, no, no) | 4 |

**Whenever we read a new data point, we just increment the correspondence variables.** 新点 (Race = $r$, Income = $i$, Child = $h$, Insurance = $y$) 到来时，只把 3 个计数器各加 1：

$$
n(\text{Race},r,y)\mathrel{+}=1,\qquad n(\text{Income},i,y)\mathrel{+}=1,\qquad n(\text{Child},h,y)\mathrel{+}=1
$$

图下方的三个 Gain（0.1887、0.3113、0.5488）**只用这 12 个计数器**就能算出，与上页从原始记录算的相同。由计数器得到：

- $N$ = 任一属性的计数器之和，如 Race：$1+3+3+1=8$。
- yes 数 $=1+3=4$，no 数 $=3+1=4$，所以 $\text{Info}(T)=1$。
- 子集大小 $\lvert T_v\rvert=\sum_k n(A,v,k)$，如 $\lvert T_{black}\rvert=1+3=4$。

一般公式：

$$
\text{Info}(A,T)=\sum_{v}\frac{\sum_{k}n(A,v,k)}{N}\,\text{Info}(T_v),\qquad \text{Info}(T_v)=-\sum_{k}\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}\log_2\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}
$$

例如 $\text{Info}(T_{black})=-\frac{1}{4}\log_2\frac{1}{4}-\frac{3}{4}\log_2\frac{3}{4}=0.8113$，分母是 $\lvert T_{black}\rvert$ 而不是 $N$。

**存储量**：每个叶节点 $\sum_{A}(\text{number of values of }A)\times c$ 个计数器，此处 $(2+2+2)\times2=12$，**与 $N$ 无关**。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span>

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

    **Step 2：代入熵公式 $\text{Info}=-p_{no}\log p_{no}-p_{yes}\log p_{yes}$（官方答案）**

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

## 只读一部分数据：估计的信息增益可能出错 { #sec-1-estimated-gain }

### 不能“等”所有数据点 { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

数据流（图中一串无穷的点）永远读不完，所以：

1. **It is impossible to build a decision tree according to all data points**，
2. 因为那样要 **“wait” for all data points**。
3. 做法：**Instead, we just read a certain amount of data points and build a decision tree**。
4. 问题：只用部分数据算出的信息增益不准 (**incorrect information gain**)，可能选错分裂属性，而分裂一旦做出就无法撤销（旧数据已丢）。

### 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L13 Slide 11](../assets/slides/L13/s011.jpg){ .slide loading=lazy }

**记号（全章通用）**：

- $\overline{\text{Gain}}(A,T)$（带上划线）：由**目前读到的 $N$ 个点**算出的**估计值**。
- $\text{Gain}(A,T)$：基于**整个数据流**的**真实值**，实际算不出来。

左边气泡 “According to the first 8 data points” 是用 12 个计数器算出的估计值，右边气泡 “According to the entire data streams” 是真实值：

| 属性 | 估计值 $\overline{\text{Gain}}$（前 8 点） | 真实值 Gain（整个流） | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1887 | 0.2624 | +0.0737 |
| Income | 0.3113 | 0.3513 | +0.0400 |
| Child | 0.5488 | 0.4180 | −0.1308 |

估计有误差，但**排名没变**，两边都是 Child 最大，所以按前 8 个点选 Child **碰巧正确**。

### 换另外 8 个点：估计会选错属性 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

换成另外 8 个点（“first 8 “other” data points”）算估计值。图里的计数器沿用上一页未重画，三个估计值只是示意：

| 属性 | 估计值（另外 8 点） | 真实值 | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1287 | 0.2624 | +0.1337 |
| Income | **0.4113**（估计最大） | 0.3513 | −0.0600 |
| Child | 0.3488 | **0.4180**（真实最大） | +0.0692 |

估计值最大的是 **Income（0.4113）**，真实最大的是 **Child（0.4180）**，按估计分裂就**选错了**（橙圈）。原因是 8 个点太少，而真实 Child 与 Income 只差 0.0667，估计误差足以颠倒排名。

### 思路：读“足够多”的点再分裂 { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

- **Idea**：Read “enough” data points before making a decision to split the data points，即先读够数据再决定是否分裂。
- Let $N$ be the number of data points read so far。
- $\overline{\text{Gain}}(A,T)$ approaches $\text{Gain}(A,T)$ when $N$ becomes large：读得越多，估计值越接近真实值。

“足够多”具体是多少，由接下来的 Hoeffding 界给出。

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

**Given**：

- $\overline{\text{Gain}}(A,T)$ is the greatest value：估计增益最大的属性记为 $A$。
- $\overline{\text{Gain}}(B,T)$ is the second greatest value：估计增益第二大的记为 $B$。
- $\delta$：a user parameter (a real no. between 0 and 1)，即允许的出错概率。

结论：若**估计值**之差 $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$，则**真实值** $\text{Gain}(A,T)-\text{Gain}(B,T)>0$ 的概率至少为 $1-\delta$：

$$
\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\ \Rightarrow\ P\big(\text{Gain}(A,T)-\text{Gain}(B,T)>0\big)\ge 1-\delta
$$

也就是说，比较的是最大与第二大估计值的**差**。领先幅度超过 $\epsilon$ 时，有至少 $1-\delta$ 的把握 $A$ 真的比 $B$ 好，于是按 $A$ 分裂。领先 $\le\epsilon$ 时**不分裂，继续读数据**。气泡 **“$\epsilon$ is dependent on $\delta$ and the number of data points read so far”**：$\epsilon$ 由 $\delta$ 和已读点数 $N$ 决定，公式在下一页。

### ε 的公式与 R = log c { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

$$
\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
$$

- where $N$ is the total number of data points read so far。
- **R is the range of Gain(A, T)**，下方气泡给出 **$R=\log c$**，where $c$ is the total number of possible classes in the target attribute。因为 $0\le\text{Gain}\le\text{Info}(T)\le\log_2 c$，Gain 的取值范围就是 $\log c$。
- 气泡 **“If $N$ is larger, $\epsilon$ is smaller.”**：读的点越多，允许的误差越小，越容易满足分裂条件。

式中 $\ln$ 是自然对数，而 $R=\log c$ 和 Gain 用以 2 为底的 log。两类问题 $R=\log_2 2=1$，$\epsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}$。三类问题 $R=\log_2 3=1.5850$，$R^2=2.5121$。

| 参数变化 | $\epsilon$ 的变化 |
|---|---|
| $N$ 增大 | 变小（$\epsilon\propto1/\sqrt{N}$） |
| $\delta$ 减小（要求更高把握） | 变大 |
| 类别数 $c$ 增大 | 变大 |

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }

伪代码逐行含义（第 17–20 页用红色箭头逐行指着同一段伪代码）：

1. **Create a storage for the root node**：开始时只有根节点，它就是唯一的叶子，storage 中的计数器全为 0。
2. **Whenever the data point comes**：每来一个点执行一次下面的步骤。
3. **For each leaf node → Update the storage**：第 17 页气泡 “Increment the correspondence counts”。新点沿树走到所属的叶子，把该叶子对应的计数器各加 1，然后丢弃这个点。新点只走到**一个**叶子，所以只有这个叶子需要更新和检查。
4. **Calculate Information Gain of each (remaining) attribute**：用计数器算估计增益。“remaining” 指根到该叶路径上**还没用过**的属性，例如 child=no 叶子只算 Race、Income。
5. **Find** 最大的 $\overline{\text{Gain}}(A,T)$ 和第二大的 $\overline{\text{Gain}}(B,T)$。
6. **If $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$**（$\epsilon$ 用当前的 $N$ 算）：**Perform the splitting according to attribute A**，然后 **for each leaf node, create a storage for this node**，新叶子的计数器全为 0。条件不成立就不分裂，等下一个点。

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }
    ![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }
    ![L13 Slide 19](../assets/slides/L13/s019.jpg){ .slide loading=lazy }
    ![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

### 算法运行动画：根节点 → 分裂 → 新叶子 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L13 Slide 24](../assets/slides/L13/s024.jpg){ .slide loading=lazy }

第 21–24 页用动画演示算法。每来一个点，气泡都写 **Update storage / See whether we can split the node**：

- 第 21、22 页：第 1、2 个点到来，树只有 root，更新 root 的 storage 并检查，不分裂。
- 第 23 页：读到第 8 个点后，root 按 **Child** 分裂。child=yes 叶子 **100% Yes / 0% No**，child=no 叶子 **20% Yes / 80% No**（百分比来自 root 的 child 计数器 3 / 0 与 1 / 4），新叶子挂上新的 Storage。按算法每个新叶子都要建 storage，图中 child=yes 叶子省略未画。
- 第 24 页（上图）：第 9 个点走到 **child=no 叶子**，只更新并检查这个叶子的 storage（剩余属性 Race、Income）。

??? abstract "查看第 21–23 页原图（逐步展示）"
    ![L13 Slide 21](../assets/slides/L13/s021.jpg){ .slide loading=lazy }
    ![L13 Slide 22](../assets/slides/L13/s022.jpg){ .slide loading=lazy }
    ![L13 Slide 23](../assets/slides/L13/s023.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 量 | 公式 |
|---|---|
| 叶子 storage | 计数器 $n(A,v,k)$，新点对应计数器 +1，$\lvert T_v\rvert=\sum_k n(A,v,k)$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log c$（两类 $R=1$），$\ln$ 为自然对数 |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\Rightarrow P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ |
| BIRCH CF | $\langle n,LS,SS\rangle$，新点 $O(1)$ 更新 |

**Hoeffding 树每来一个点**：走到所属叶子 → 计数器 +1、$N$ +1 → 用计数器算剩余属性的 $\overline{\text{Gain}}$，找最大 A、第二大 B → 算 $\epsilon$ → 差值 $>\epsilon$ 则按 A 分裂、新叶子建全 0 storage，否则不分裂。
