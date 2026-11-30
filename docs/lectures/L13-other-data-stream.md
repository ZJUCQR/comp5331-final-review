# L13 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "历年 Final 考到本章"
    [2019 Q7(b)](../papers/final-2019.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### 数据流上的聚类：直接用 BIRCH { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

- 方法：**BIRCH**（每簇只存 CF = ⟨n, LS, SS⟩）；
- 优点 (Advantages)：
    - **Incremental（增量）**：新点只更新最近簇的 CF（$n{+}1$，$LS{+}x$，$SS{+}x^2$，$O(1)$），不重扫旧数据；
    - **Scalable（可扩展）**：只扫描一遍，内存只与 CF 条目数有关，与点数无关。

!!! tip "考点"
    “Why is BIRCH suitable for clustering over data streams?”

    *BIRCH is incremental: when a new data point arrives, it only updates the CF = ⟨n, LS, SS⟩ of the closest cluster in O(1) time, without re-scanning old data. It is scalable: it needs only one scan, and its memory depends on the number of CF entries, not on the number of data points.*

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### 静态决策树第 1 步：根节点选 Child { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

8 条**静态数据 (Static data)**，类别为 **Insurance**（同 L07）：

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

根节点：Gain(Race, T) = 0.1887，Gain(Income, T) = 0.3113，**Gain(Child, T) = 0.5488（最大）** → 按 Child 分裂；child=yes **100% Yes**，child=no **20% Yes / 80% No**。

### 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

child=no 节点（$T$ = 到达该节点的 5 条记录）：Gain(Race, T) = 0.0729，**Gain(Income, T) = 0.7219（最大）**；Income=high → 100% Yes，Income=low → 100% No。

```text
                 root
        child=yes /  \ child=no
     100% Yes, 0% No   (20% Yes, 80% No)
                    Income=high /  \ Income=low
              100% Yes, 0% No       0% Yes, 100% No
```

问题：静态 ID3 每个节点要重新统计**全部**到达记录；数据流读过就丢，且永远读不完。

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L13 Slide 8](../assets/slides/L13/s008.jpg){ .slide loading=lazy }

```text
[... o o o o  Unbounded Data] --> [Computer] --> [Output (Data Mining Results)]
                                       ^
                               Real-time Processing
```

- **Unbounded Data（无界数据）**：数据点源源不断到来。
- **Real-time Processing（实时处理）**：每个点到来即处理，随时给出结果。

约束：**只扫描一遍 (one pass)**，**内存有限**，只存**摘要统计量**。本章用 **Entire Data Streams** 模型（结果基于至今读到的所有点）。决策树要解决：

1. **存什么？** 计数器。
2. **何时分裂？** 读了部分数据就决定（Hoeffding 界）。

!!! tip "考点"
    “Entire data stream model vs sliding window model?” *In the entire data stream model, the mining result is obtained from all data points read so far; in the sliding-window model, the result is obtained only from the most recent data points inside the window.*

### 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L13 Slide 9](../assets/slides/L13/s009.jpg){ .slide loading=lazy }

**Storage for each leaf node**：12 个计数器（根节点未分裂时，统计全部 8 点）：

| 计数器 | 值 | 计数器 | 值 | 计数器 | 值 |
|---|---|---|---|---|---|
| n(Race, black, yes) | 1 | n(Income, high, yes) | 2 | n(child, yes, yes) | 3 |
| n(Race, black, no) | 3 | n(Income, high, no) | 0 | n(child, yes, no) | 0 |
| n(Race, white, yes) | 3 | n(Income, low, yes) | 2 | n(child, no, yes) | 1 |
| n(Race, white, no) | 1 | n(Income, low, no) | 4 | n(child, no, no) | 4 |

- **Whenever we read a new data point, we just increment the correspondence variables.**
- 三个 Gain（0.1887、0.3113、0.5488）**只用这 12 个计数器**即可算出。

$$
n(A,v,k)=\text{number of data points (at this leaf) with } A=v \text{ and class}=k
$$

由计数器得到：$N=\sum_{v}\sum_{k}n(A,v,k)$（任一属性求和，$1+3+3+1=8$）；yes 数 $=1+3=4$，no 数 $=3+1=4$，$\text{Info}(T)=1$；$\lvert T_{black}\rvert=n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})=1+3=4$；

$$
\text{Info}(T_{black})=-\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{yes})}{\lvert T_{black}\rvert}-\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}\log_2\frac{n(\text{Race},\text{black},\text{no})}{\lvert T_{black}\rvert}
$$

$=-\frac{1}{4}\log_2\frac{1}{4}-\frac{3}{4}\log_2\frac{3}{4}=0.8113$。一般地：

$$
\text{Info}(A,T)=\sum_{v}\frac{\sum_{k}n(A,v,k)}{N}\,\text{Info}(T_v),\qquad \text{Info}(T_v)=-\sum_{k}\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}\log_2\frac{n(A,v,k)}{\sum_{k'}n(A,v,k')}
$$

**更新规则**：新点 (Race = $r$, Income = $i$, Child = $h$, Insurance = $y$)：

$$
n(\text{Race},r,y)\mathrel{+}=1,\qquad n(\text{Income},i,y)\mathrel{+}=1,\qquad n(\text{Child},h,y)\mathrel{+}=1
$$

**存储量**：每叶 $\sum_{A}(\text{number of values of }A)\times c$ 个计数器，此处 $(2+2+2)\times2=12$，**与 $N$ 无关**。

!!! info "计数器只记“边缘”统计，不记属性之间的组合"
    根节点按 Child 分裂后，**不能**从根的计数器推出 child=no 子集里 Race 的分布，新叶子的计数器从 0 开始累计。

!!! tip "考点（2026 课堂练习 11 Nov；2019 Final Q7(b)、2022 Final Q8(b) 的第 (iii) 问）"
    - “Express Info(T_black) in terms of the variables stored in this classification data stream model.” 用上面的 $n(\text{Race},\text{black},\cdot)$ 公式；分母是 $n(\text{Race},\text{black},\text{yes})+n(\text{Race},\text{black},\text{no})$，不是 $N$。
    - 给出旧计数器和新记录时，**先把 3 个计数器各加 1、$N$ 加 1**，再算 Gain。
    - *For each leaf node, the Hoeffding tree stores a counter n(A, v, k) for every attribute A, value v and class k, i.e., the number of data points reaching this leaf with A = v and class k. When a new data point arrives, we increment the corresponding counters. The information gain can be computed from these counters only.*

!!! warning "易错点"
    - 第三个参数是**类别**，不是属性。
    - 每个属性的计数器之和都等于 $N$；不满足时检查是否漏加新记录。
    - 计数器**每个叶节点一份**。

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span> 知识点：[静态决策树第 1 步：根节点选 Child](#s6)、[每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)、[前 8 个点的估计值 vs 整个数据流的真实值（这次选对了）](#s11)、[Hoeffding Tree Algorithm：分裂条件](#s14)；信息熵 Info 见 [L07 · 熵的定义](L07-classification.md#s10)–[根节点：Info(T) 与属性 Race 的信息增益](L07-classification.md#s12)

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
    - **分母是 Race = black 的记录数**，不是 $N$。
    - 必须写成**计数器变量**的表达式（“in terms of variables stored”）。

## 只读一部分数据：估计的信息增益可能出错 { #sec-1-estimated-gain }

### 不能“等”所有数据点 { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

1. **It is impossible to build a decision tree according to all data points**
2. **Because we have to “wait” for all data points**
3. **Instead, we just read a certain amount of data points and build a decision tree**
4. **However, there is a problem (incorrect information gain)**

分裂一旦做出不能撤销（旧数据已丢）。

### 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L13 Slide 11](../assets/slides/L13/s011.jpg){ .slide loading=lazy }

**记号（全章通用）**：

- $\overline{\text{Gain}}(A,T)$：由**目前读到的 $N$ 个点**算出的**估计值**；
- $\text{Gain}(A,T)$：基于**整个数据流**的**真实值**（实际算不出）。

| 属性 | 估计值 $\overline{\text{Gain}}$（前 8 点） | 真实值 Gain（整个流） | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1887 | 0.2624 | +0.0737 |
| Income | 0.3113 | 0.3513 | +0.0400 |
| Child | 0.5488 | 0.4180 | −0.1308 |

有误差但**排名没变**，选 Child **碰巧正确**。

### 换另外 8 个点：估计会选错属性 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

“first 8 “other” data points”：估计最大是 **Income（0.4113）**，真实最大是 **Child（0.4180）**，**选错了**。

| 属性 | 估计值（另外 8 点） | 真实值 | 误差（真实 − 估计） |
|---|---|---|---|
| Race | 0.1287 | 0.2624 | +0.1337 |
| Income | **0.4113**（估计最大） | 0.3513 | −0.0600 |
| Child | 0.3488 | **0.4180**（真实最大） | +0.0692 |

!!! warning "注意：这页的 Gain 是示意值"
    图中计数器与上一页相同，算不出 0.1287 / 0.4113 / 0.3488，不要拿计数器去凑。

原因：8 个点太少，而真实 Child 与 Income 只差 0.0667。

!!! info "Hoeffding 规则如何避免这个错误"
    $R=1$，$\delta=0.05$，$N=8$：

    $$
    \epsilon=\sqrt{\frac{1^2\times\ln 20}{2\times8}}=\sqrt{\frac{2.9957}{16}}=\sqrt{0.18723}=0.4327
    $$

    $0.4113-0.3488=0.0625<0.4327$，不分裂，避免了错误。

### 思路：读“足够多”的点再分裂 { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

- **Idea**：Read “enough” data points before making a decision to split the data points.
- Let $N$ be the number of data points read so far.
- $\overline{\text{Gain}}(A,T)$ approaches $\text{Gain}(A,T)$ when $N$ becomes large.

“足够”由 Hoeffding 界量化。

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

- **Given**：
    - $\overline{\text{Gain}}(A,T)$ is the greatest value（估计值最大）；
    - $\overline{\text{Gain}}(B,T)$ is the second greatest value（估计值第二大）；
    - $\delta$：a user parameter (a real no. between 0 and 1)。
- if $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$，the probability that $\text{Gain}(A,T)-\text{Gain}(B,T)>0$（**真实**增益）is at least $1-\delta$。
- **$\epsilon$ is dependent on $\delta$ and the number of data points read so far.**

$$
\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\ \Rightarrow\ P\big(\text{Gain}(A,T)-\text{Gain}(B,T)>0\big)\ge 1-\delta
$$

$\epsilon$ 是置信度 $1-\delta$ 下的误差上限；领先 $\le\epsilon$ 时**不分裂，继续读数据**（$N$ 增大，$\epsilon$ 变小）。

!!! tip "考点：分裂条件（2019 Final Q7(b)(ii)、2022 Final Q8(b)(ii) 原题）"
    “Please state the condition such that if this condition is satisfied, we need to perform this splitting operation.”

    *Let A be the attribute whose information gain (computed from the updated variables) is the greatest, and B be the attribute whose information gain is the second greatest. The condition is $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$. If it holds, then with probability at least $1-\delta$, $\text{Gain}(A)-\text{Gain}(B)>0$, i.e., A is truly better than B, so we split the node on attribute A.*

!!! warning "易错点"
    - 比较**最大与第二大之差**，不是“最大值 $>\epsilon$”；严格 $>$，$\le\epsilon$ 不分裂。
    - 条件用**估计值** $\overline{\text{Gain}}$，结论关于**真实值** Gain。
    - $\delta$ 是出错概率上限，置信度是 $1-\delta$。

### ε 的公式与 R = log c { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

$$
\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}
$$

- where $N$ is the total number of data points read so far；
- **$R=\log c$ for “Gain(A, T)”, where $c$ is the total number of possible classes in the target attribute**（$R$ 是 Gain 的取值范围：$0\le\text{Gain}\le\text{Info}(T)\le\log_2 c$）；
- **If $N$ is larger, $\epsilon$ is smaller.**

两类：$R=1$，$\epsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}$（2019、2022 Final 给的形式）；三类：$R=\log_2 3=1.5850$，$R^2=2.5121$。$\ln$ 是自然对数。

| 参数变化 | $\epsilon$ 的变化 |
|---|---|
| $N$ 增大 | 变小（$\epsilon\propto1/\sqrt{N}$） |
| $\delta$ 减小 | 变大 |
| $c$ 增大 | 变大 |

**数值表**（$R=1$）：

| $N$ | $\delta=0.1$ | $\delta=0.05$ | $\delta=0.01$ |
|---|---|---|---|
| 8 | 0.379357 | 0.432705 | 0.536492 |
| 100 | 0.107298 | 0.122387 | 0.151743 |
| 120 | 0.097950 | 0.111724 | 0.138522 |
| 1000 | 0.033931 | 0.038702 | 0.047985 |
| 10000 | 0.010730 | 0.012239 | 0.015174 |

!!! example "手算演示：$\epsilon$ 的三个例子"
    **例 1（2019 Final Q7(b)(i)）**：两类，$\delta=0.1$，$N=120$。

    $$
    \epsilon=\sqrt{\frac{1^2\times\ln(1/0.1)}{2\times120}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.009594}=0.097950
    $$

    **例 2（前 8 个点）**：两类，$\delta=0.05$，$N=8$。

    $$
    \epsilon=\sqrt{\frac{\ln 20}{16}}=\sqrt{\frac{2.995732}{16}}=\sqrt{0.187233}=0.432705
    $$

    Child − Income $=0.5488-0.3113=0.2375<0.4327$，**不分裂**。差值不变时需：

    $$
    0.2375>\sqrt{\frac{\ln 20}{2N}}\iff N>\frac{\ln 20}{2\times0.2375^2}=\frac{2.995732}{0.112813}=26.55
    $$

    即 $N\ge27$。

    **例 3（三类）**：$c=3$，$\delta=0.05$，$N=100$。

    $$
    \epsilon=\sqrt{\frac{(\log_2 3)^2\times\ln 20}{200}}=\sqrt{\frac{2.512106\times2.995732}{200}}=\sqrt{0.037628}=0.193979
    $$

**反解所需点数**：领先幅度 $g=\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)$，$g>\epsilon$ 等价于

$$
N>\frac{R^2\ln(1/\delta)}{2g^2}
$$

!!! tip "考点：算 $\epsilon$（2019 Final Q7(b)(i)、2022 Final Q8(b)(i)，要求保留 6 位小数）"
    - 题目会说明 “ln(·) refers to a natural logarithm, but the logarithm used in the ID3 decision tree has base 2”。
    - $N$ 用**更新后**的点数（旧 119 + 新 1 → $N=120$）。
    - *$\epsilon=\sqrt{R^2\ln(1/\delta)/(2N)}$, where N is the number of data points read so far, δ is a user parameter in (0, 1), and R = log c is the range of the information gain, c being the number of classes. A larger N gives a smaller ε.*

!!! warning "易错点"
    - $\epsilon$ 用 $\ln$；Gain 和 $R=\log c$ 用 $\log_2$。
    - 分母是 $2N$；$c>2$ 时 $R^2=(\log_2 c)^2$ 不能省。
    - $c$ 是**类别**个数，不是属性个数或属性取值个数。

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }
    ![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }
    ![L13 Slide 19](../assets/slides/L13/s019.jpg){ .slide loading=lazy }
    ![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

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

要点：

- 开始时根节点即叶子，storage 全 0；Update the storage = 对应计数器加 1，然后丢弃数据点。
- “remaining” 属性 = 根到该叶路径上**未用过**的属性（child=no 叶子只算 Race、Income）。
- 用当前 $N$ 算 $\epsilon$；条件成立则按 $A$ 分裂，每个新叶子建**全 0** storage；不成立则等下一个点。
- 新点只走到**一个**叶子，只有该叶子更新和检查。

!!! example "手算演示（题型同 2019 / 2022 Final）：来了第 9 个点，要不要分裂？"
    **已知**：只有根节点，storage 为上面 12 个计数器（$N=8$），$R=1$，$\delta=0.1$。新记录 (white, high, yes, **yes**)。

    **Step 1：更新计数器**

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

    **结论**：**不分裂**，继续读数据。

    **考场标准答法（English）**：*After updating the counters, N = 9, ε = sqrt(ln(1/0.1)/(2×9)) = 0.357661. The attribute with the greatest gain is Child (0.590005) and the second greatest is Income (0.378879). Since 0.590005 − 0.378879 = 0.211126 < ε = 0.357661, the condition is not satisfied, so we do not split the root node and continue reading data points.*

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

每来一个点：**Update storage / See whether we can split the node**。

- $N$ = 1、2：只有 root，更新、检查、不分裂。
- $N$ = 8：按 **Child** 分裂：child=yes **100% Yes**；child=no **20% Yes / 80% No**，挂新 Storage（百分比来自根的 child 计数器 3/0、1/4）。
- $N$ = 9：新点走到 **child=no 叶子**，只更新并检查该叶子（剩余属性 Race、Income）。

!!! warning "动画是示意，不要拿来推算"
    - $N=8$ 时差值 $0.2375$，需 $\delta>e^{-0.9025}\approx0.406$ 才会分裂；常用 $\delta$（0.05、0.1）都不会分裂。
    - 图中 child=yes 叶子没画 Storage；答题时**每个新叶子都建 storage**。

!!! tip "考点"
    “Describe how the Hoeffding tree processes a new data point.”

    *When a new data point arrives, it is sorted down the tree to a leaf node. We update the storage of that leaf (increment the corresponding counters n(attribute, value, class)), compute the information gain of each remaining attribute from the counters, and find the best attribute A and the second best attribute B. If $\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$, we split the leaf on A and create an empty storage for each new leaf; otherwise we wait for more data points.*

## 本章知识点速查 { #summary }

**1. 公式表**

| 量 | 公式 | 备注 |
|---|---|---|
| 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$，$\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ | $\log_2$；范围 $[0,\log_2 c]$ |
| 子集大小（由计数器） | $\lvert T_v\rvert=\sum_{k}n(A,v,k)$ | 各属性计数器之和都等于 $N$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log c$ | $\ln$ 自然对数；两类 $R=1$ |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$ | $A$ 第一，$B$ 第二 |
| 保证 | $P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ | 真实值 |
| 所需点数 | $N>\frac{R^2\ln(1/\delta)}{2g^2}$ | $g$ 为领先幅度 |
| BIRCH 的 CF | $\langle n,LS,SS\rangle$，新点：$n+1$，$LS+x$，$SS+x^2$ | $O(1)$ |

**2. Hoeffding 树算法步骤**

```text
1. 根节点建 storage（全 0 计数器 n(attr, value, class)）
2. 每来一个数据点：
   a. 走到所属叶子，对应计数器各 +1
   b. 用计数器算剩余属性的 Gain‾，找最大 A、第二大 B
   c. 用当前 N、δ、R 算 ε
   d. 若 Gain‾(A) − Gain‾(B) > ε：按 A 分裂，每个新叶子建全 0 storage
      否则：不分裂
```

**3. 关键英文定义 / 表述**

- *Entire data stream model*: the mining result is computed from all data points read so far.
- *BIRCH is incremental (CF updated in O(1) per new point) and scalable (one scan; memory independent of the number of points).*
- *Storage of a leaf node*: counters n(A, v, k) = number of data points at the leaf with A = v and class k; increment the corresponding counters when a new point arrives.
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

1. $\epsilon$ 用 $\ln$，信息增益用 $\log_2$。
2. 先**更新计数器和 $N$**，再算 $\epsilon$ 和 Gain。
3. 比较“最大减第二大”与 $\epsilon$，严格大于才分裂。
4. $c$ 是**类别**个数；$c>2$ 时 $R^2$ 不能丢。
5. 计数器算 $\text{Info}(T_v)$ 时分母是 $\lvert T_v\rvert$，不是 $N$。
6. 新叶子 storage 从 0 开始。
7. “另外 8 个点”的 Gain 和“8 个点就分裂”都只是示意。
