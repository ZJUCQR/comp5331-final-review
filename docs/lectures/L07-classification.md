# L07 · 分类 (Classification)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q4(b)](../papers/final-2019.md#q4b) · [2019 Q7(b)](../papers/final-2019.md#q7b) · [2019 Q9(a)](../papers/final-2019.md#q9a) · [2020 Q2(a) Version A](../papers/final-2020.md#q2-va) · [2020 Q2(c) Version B](../papers/final-2020.md#q2-vb) · [2020 Q7(a) Version A](../papers/final-2020.md#q7-va) · [2020 Q7(a) Version B](../papers/final-2020.md#q7-vb) · [2020 Q7(b)](../papers/final-2020.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b) · [2026 Q4(c)](../papers/final-2026.md#q4c)

## 分类问题入门 { #sec-1-classification-intro }

### 什么是分类：用一棵决策树预测 { #s2 }

![L07 Slide 2](../assets/slides/L07/s002.jpg){ .slide loading=lazy }

假设来了一个新人 (white, high, no)，Insurance 未知（?），用图中的**决策树 (decision tree)** 预测：

- **根节点 (root)** 先问 child。child=yes 走左边，到达叶子 "100% Yes, 0% No"。
- child=no 走右边，到达**内部节点**，再问 Income。Income=high 到叶子 "100% Yes, 0% No"，Income=low 到叶子 "0% Yes, 100% No"。
- **叶子节点 (leaf)** 上写的是落到该叶的训练记录中各类的比例，预测取**多数类**。

新人 child=no → Income=high → 100% Yes，所以预测 **Insurance = Yes**。

### 训练集 → 决策树 → 预测测试数据 { #s3 }

![L07 Slide 3](../assets/slides/L07/s003.jpg){ .slide loading=lazy }

分类分两步：

| 步骤 | 输入 | 输出 |
|---|---|---|
| ① 训练 (training) | **Training set（训练集）**：8 条记录，有属性，也有**已知**的 Insurance | 一个模型，这里是决策树 |
| ② 预测 (prediction) | **Test set（测试集）**：新人，只有属性，Insurance **未知** | 预测出的 Insurance |

Race、Income、Child 是**输入属性 (input attribute)**，Insurance 是要预测的**类标签 / 目标属性 (class label / target attribute)**。本课件的 test set 指标签未知、要预测的新记录。接下来几页讲怎样由训练集建出这棵树。

### 分类与聚类的异同 (Same/Difference) { #s6 }

![L07 Slide 6](../assets/slides/L07/s006.jpg){ .slide loading=lazy }

课件只列出 Classification 和 Clustering，要求比较二者的异同。2026 课堂上老师的答案：

- **相同 (Similarity)**：都是做数据分析 (do data analysis)，都按属性值把记录分组。
- **不同 (Difference)**：分类有一个明确的目标属性 (explicit target attribute)，即类标签，类别事先给定，目标是预测新记录的类别，属于有监督学习 (supervised)。聚类没有这样的目标属性，簇由算法自己发现，目标是让同簇的记录相似、不同簇的记录不相似，属于无监督学习 (unsupervised)。

---

## 决策树（一）：ID3 与熵 { #sec-1-decision-tree-id3 }

### 三种决策树算法：ID3、C4.5、CART { #s8 }

![L07 Slide 8](../assets/slides/L07/s008.jpg){ .slide loading=lazy }

三种决策树算法：

| 算法 | 名字 | 选分裂属性用的不纯度度量 (impurity measurement) |
|---|---|---|
| **ID3** | **I**terative **D**ichotomiser | 信息增益（基于熵） |
| **C4.5** | 第一个 C 是 **C**lassification | 信息增益 ÷ SplitInfo |
| **CART** | **C**lassification **A**nd **R**egression **T**rees | Gini 指数 |

三者建树的骨架相同：自顶向下、贪心、递归。在当前节点对每个候选属性试分并打分，选最好的属性分裂，再对每个子节点重复，直到满足终止条件。三者只差打分公式。虚线圈表示先讲 ID3。

### 熵的引例：32 个等可能结果需要 5 比特 { #s9 }

![L07 Slide 9](../assets/slides/L07/s009.jpg){ .slide loading=lazy }

**Example 1**：一个随机变量在 32 个结果上均匀分布。要区分这 32 个结果，需要一个能取 32 个不同值的标签，长度为 5 的比特串就够了（$2^5=32$）。熵就是"说清结果平均需要多少比特"，用下一页的公式算正好是 5：

$$
I(P)=-\sum_{i=1}^{32}\frac{1}{32}\log_2\frac{1}{32}=-32\times\frac{1}{32}\times(-5)=5
$$

### 熵的定义 { #s10 }

![L07 Slide 10](../assets/slides/L07/s010.jpg){ .slide loading=lazy }

**熵 (Entropy)** 衡量一个节点有多"有信息" (how informative is a node)。给定概率分布 $P=(p_1,p_2,\dots,p_n)$，它携带的**信息量 (Information)**，也叫 $P$ 的熵，是

$$
I(P)=-(p_1\log p_1+p_2\log p_2+\cdots+p_n\log p_n)
$$

**所有对数以 2 为底 (All logarithms here are in base 2)**。在决策树里，$P$ 是节点中**各类记录的比例**，例如根节点 4 条 yes、4 条 no，$P=(0.5,0.5)$。约定 $0\log 0=0$。

### 熵的三个例子：越小越"有信息" { #s11 }

![L07 Slide 11](../assets/slides/L07/s011.jpg){ .slide loading=lazy }

三个例子：

1. $P=(0.5,0.5)$：$I(P)=-(0.5\log_2 0.5+0.5\log_2 0.5)=1$。
2. $P=(0.67,0.33)\approx(\frac23,\frac13)$：$I(P)=\frac23\log_2\frac32+\frac13\log_2 3=0.3900+0.5283=0.9183\approx 0.92$。
3. $P=(1,0)$：$I(P)=-(1\times\log_2 1+0\log 0)=0$。

熵衡量的是**不纯度 (impurity)**。$(1,0)$ 全是同一类，熵为 0，最纯。$(0.5,0.5)$ 两类各半，熵为 1，最不确定。所以 "The smaller the entropy, the more informative we have"，建树时希望分裂后子节点的熵尽量小。

### 根节点：Info(T) 与属性 Race 的信息增益 { #s12 }

![L07 Slide 12](../assets/slides/L07/s012.jpg){ .slide loading=lazy }

右上角是训练表（8 条，Insurance 4 yes、4 no）。

**Step 1：根节点的熵**

$$
\text{Info}(T)=-\frac12\log\frac12-\frac12\log\frac12=1
$$

**Step 2：按 Race 把 $T$ 分成子集，各算熵**

| 子集 | 记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{black}}$ | 1, 5, 6, 7 | 1 | 3 | $-\frac34\log\frac34-\frac14\log\frac14=0.8113$ |
| $T_{\text{white}}$ | 2, 3, 4, 8 | 3 | 1 | $0.8113$ |

**Step 3：按子集大小加权平均**（各占 $\frac48=\frac12$）

$$
\text{Info}(\text{Race},T)=\frac12\times 0.8113+\frac12\times 0.8113=0.8113
$$

**Step 4：信息增益 = 分裂前的熵 − 分裂后的加权熵**

$$
\text{Gain}(\text{Race},T)=\text{Info}(T)-\text{Info}(\text{Race},T)=1-0.8113=0.1887
$$

一般公式（$T_v$ 是 $T$ 中属性 $A$ 取值为 $v$ 的记录）：

$$
\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\,\text{Info}(T_v),\qquad \text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)
$$

### 属性 Income 的信息增益 { #s13 }

![L07 Slide 13](../assets/slides/L07/s013.jpg){ .slide loading=lazy }

同样的步骤算 Income（high 2 条、low 6 条）：

| 子集 | 记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{high}}$ | 1, 2 | 2 | 0 | $-1\log 1-0\log 0=0$ |
| $T_{\text{low}}$ | 3, 4, 5, 6, 7, 8 | 2 | 4 | $-\frac13\log\frac13-\frac23\log\frac23=0.9183$ |

$$
\begin{aligned}
\text{Info}(\text{Income},T)&=\frac28\times 0+\frac68\times 0.9183=0.6887\\
\text{Gain}(\text{Income},T)&=1-0.6887=0.3113
\end{aligned}
$$

Income 的增益比 Race 大，因为它分出了一个纯的子集 $T_{\text{high}}$。

### 属性 Child 增益最大 → 用 Child 分裂根节点 { #s14 }

![L07 Slide 14](../assets/slides/L07/s014.jpg){ .slide loading=lazy }

再算 Child（yes 3 条、no 5 条）：

| 子集 | 记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{yes}}$ | 2, 3, 4 | 3 | 0 | 0 |
| $T_{\text{no}}$ | 1, 5, 6, 7, 8 | 1 | 4 | $-\frac15\log\frac15-\frac45\log\frac45=0.7219$ |

$$
\begin{aligned}
\text{Info}(\text{Child},T)&=\frac38\times 0+\frac58\times 0.7219=0.4512\\
\text{Gain}(\text{Child},T)&=1-0.4512=0.5488
\end{aligned}
$$

三个属性比较：Race 0.1887，Income 0.3113，**Child 0.5488 最大**，所以根节点按 Child 分裂。child=yes 的 {2, 3, 4} 全是 yes，已经纯了，成为叶子。child=no 的 {1, 5, 6, 7, 8}（1 yes、4 no）还要继续分裂，候选属性只剩 Race 和 Income。

### 第二层（child=no 分支）：Race 的增益 { #s15 }

![L07 Slide 15](../assets/slides/L07/s015.jpg){ .slide loading=lazy }

现在处理 child=no 节点。**$T$ 重新定义为这个节点的 5 条记录 {1, 5, 6, 7, 8}**（1 yes、4 no），它的熵要重新算：

$$
\text{Info}(T)=-\frac15\log\frac15-\frac45\log\frac45=0.7219
$$

按 Race 分：

| 子集 | 记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{black}}$ | 1, 5, 6, 7 | 1 | 3 | 0.8113 |
| $T_{\text{white}}$ | 8 | 0 | 1 | 0 |

$$
\begin{aligned}
\text{Info}(\text{Race},T)&=\frac45\times 0.8113+\frac15\times 0=0.6490\\
\text{Gain}(\text{Race},T)&=0.7219-0.6490=0.0729
\end{aligned}
$$

权重的分母现在是这个节点的记录数 5，不是 8。

### 第二层：Income 增益最大 → 按 Income 分裂 { #s16 }
<span id="s17"></span>

![L07 Slide 17](../assets/slides/L07/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L07 Slide 16](../assets/slides/L07/s016.jpg){ .slide loading=lazy }
    ![L07 Slide 17](../assets/slides/L07/s017.jpg){ .slide loading=lazy }

同一节点再算 Income：

| 子集 | 记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{high}}$ | 1 | 1 | 0 | 0 |
| $T_{\text{low}}$ | 5, 6, 7, 8 | 0 | 4 | 0 |

$$
\begin{aligned}
\text{Info}(\text{Income},T)&=\frac15\times 0+\frac45\times 0=0\\
\text{Gain}(\text{Income},T)&=0.7219-0=0.7219
\end{aligned}
$$

第 16 页算出 Gain(Income, T) = 0.7219（红圈），大于 Race 的 0.0729。第 17 页据此按 Income 分裂：Income=high 得 {1}（1 Yes、0 No），Income=low 得 {5, 6, 7, 8}（0 Yes、4 No），两个子节点都纯了，建树结束。

### 最终的决策树与新样本的预测 { #s18 }

![L07 Slide 18](../assets/slides/L07/s018.jpg){ .slide loading=lazy }

这就是第 2 页那棵决策树，现在知道它是怎样由训练表建出来的。新人 (white, high, no)：child=no → Income=high → 叶子 100% Yes，预测 **Insurance = yes**。

### 什么时候停止分裂：终止条件 { #s19 }

![L07 Slide 19](../assets/slides/L07/s019.jpg){ .slide loading=lazy }

绿框问 **Termination Criteria?**（什么时候停止分裂），课件举了两种：

- **height of the tree**：树达到规定的最大高度就停。
- **accuracy of each node**：节点里多数类的比例已经足够高（例如 ≥ 80%）就停。

节点已经纯、没有可用属性或没有记录时也自然停止。停止的节点成为叶子，用**多数类 (majority class)** 预测。所以建树时每到一个节点，先查终止条件，满足就成为叶子，否则对每个候选属性算 Gain，选最大的分裂，再对每个子节点重复。

---

## 决策树（二）：C4.5 与增益率 { #sec-1-c45-gain-ratio }

### C4.5：用 SplitInfo 惩罚多值属性 { #s21 }

![L07 Slide 21](../assets/slides/L07/s021.jpg){ .slide loading=lazy }

- **ID3** 的不纯度度量：$\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$。
- **C4.5** 把它除以 **SplitInfo**：

$$
\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)},\qquad \text{SplitInfo}(A)=-\sum_{v\in A}p(v)\log p(v)
$$

$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ 是属性 $A$ 取值为 $v$ 的记录比例。SplitInfo 是属性**取值分布**的熵，不看类标签。属性取值越多、分得越均匀，SplitInfo 越大，除以它就越多地压低这个属性的得分，以此惩罚取值多的属性。课件在 C4.5 里仍把这个比值叫 "Gain(A, T)"。

### C4.5 例子：属性 Race { #s22 }

![L07 Slide 22](../assets/slides/L07/s022.jpg){ .slide loading=lazy }

C4.5 算 Race。Info 部分与 ID3 相同：$\text{Info}(T)=1$，$\text{Info}(\text{Race},T)=0.8113$。Race 取值 black 4 条、white 4 条：

$$
\text{SplitInfo}(\text{Race})=-\frac12\log\frac12-\frac12\log\frac12=1
$$

$$
\text{Gain}(\text{Race},T)=\frac{1-0.8113}{1}=0.1887
$$

SplitInfo 恰好为 1，所以结果与 ID3 相同。

### C4.5 例子：Income（以及留空的 Child） { #s23 }

![L07 Slide 23](../assets/slides/L07/s023.jpg){ .slide loading=lazy }

C4.5 算 Income。$\text{Info}(\text{Income},T)=0.6887$ 与 ID3 相同，取值 high 2 条、low 6 条：

$$
\text{SplitInfo}(\text{Income})=-\frac28\log\frac28-\frac68\log\frac68=0.8113
$$

$$
\text{Gain}(\text{Income},T)=\frac{1-0.6887}{0.8113}=\frac{0.3113}{0.8113}=0.3837
$$

SplitInfo 小于 1，所以 C4.5 的值比 ID3 的 0.3113 还大。底部汇总 Race 0.1887、Income 0.3837，Child 一栏课件留空（Gain(Child, T) = ?）。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(a) · C4.5 下的 Gain(Child, T) { #EX26-9Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(a)（9 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q1 Decision Tree**

    | Race | Income | Child | Insurance |
    |---|---|---|---|
    | black | high | no | yes |
    | white | high | yes | yes |
    | white | low | yes | yes |
    | white | low | yes | yes |
    | black | low | no | no |
    | black | low | no | no |
    | black | low | no | no |
    | white | low | no | no |

    Consider the above table.

    (a) In C4.5 decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

    (b) In CART decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

??? success "分步解析与答案"
    C4.5 的 Gain 是增益率：先按 ID3 算信息增益 $\text{Info}(T)-\text{Info}(A,T)$，再除以 $\text{SplitInfo}(A)$。log 以 2 为底，约定 $0\log 0=0$。

    **Step 0：分组。** Child = yes 有 3 条（第 2、3、4 条），Insurance 全是 yes。Child = no 有 5 条（第 1、5、6、7、8 条），其中 1 条 yes（第 1 条）、4 条 no。整张表 4 yes、4 no。

    **Step 1：根节点的熵。**

    $$
    \text{Info}(T)=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{2}\log\tfrac{1}{2}=1
    $$

    **Step 2：每个分组的熵。**

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=-1\log 1-0\log 0=0\\
    \text{Info}(T_{\text{no}})&=-\tfrac{1}{5}\log\tfrac{1}{5}-\tfrac{4}{5}\log\tfrac{4}{5}=0.2\times 2.3219+0.8\times 0.3219=0.4644+0.2575=0.7219
    \end{aligned}
    $$

    **Step 3：加权平均，权重是组大小除以 8。**

    $$
    \text{Info}(\text{Child},T)=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.7219=0.4512
    $$

    **Step 4：SplitInfo。** 用 Child 取值的比例 3/8、5/8，不是 yes/no 的比例。

    $$
    \text{SplitInfo}(\text{Child})=-\tfrac{3}{8}\log\tfrac{3}{8}-\tfrac{5}{8}\log\tfrac{5}{8}=0.375\times 1.4150+0.625\times 0.6781=0.5306+0.4238=0.9544
    $$

    **Step 5：增益率。**

    $$
    \text{Gain}(\text{Child},T)=\frac{\text{Info}(T)-\text{Info}(\text{Child},T)}{\text{SplitInfo}(\text{Child})}=\frac{1-0.4512}{0.9544}=\frac{0.5488}{0.9544}=0.5750
    $$

    **答案**：C4.5 下 $\text{Gain}(\text{Child},T)=0.5750$。

## 决策树（三）：CART 与 Gini 指数 { #sec-1-cart-gini }

### CART 的不纯度度量：Gini { #s25 }

![L07 Slide 25](../assets/slides/L07/s025.jpg){ .slide loading=lazy }

CART 的不纯度度量是 **Gini（基尼指数）**：

$$
I(P)=1-\sum_{j}p_j^2
$$

$p_j$ 是节点中第 $j$ 类的比例。纯节点 $(1,0)$ 的 Gini 为 0，两类各半 $(\frac12,\frac12)$ 时最大，为 0.5。其余步骤与 ID3 相同：Gain = 父节点的 Gini − 子集 Gini 的加权平均，选 Gain 最大的属性。课件和官方解答仍用 "Info" 写 Gini 值，用 "Gain" 写 Gini 的减少量。

### CART 例子：属性 Race { #s26 }

![L07 Slide 26](../assets/slides/L07/s026.jpg){ .slide loading=lazy }

CART 算 Race：

$$
\begin{aligned}
\text{Info}(T)&=1-\left(\tfrac12\right)^2-\left(\tfrac12\right)^2=\tfrac12\\
\text{Info}(T_{\text{black}})&=1-\left(\tfrac34\right)^2-\left(\tfrac14\right)^2=0.375\\
\text{Info}(T_{\text{white}})&=1-\left(\tfrac34\right)^2-\left(\tfrac14\right)^2=0.375\\
\text{Info}(\text{Race},T)&=\tfrac12\times 0.375+\tfrac12\times 0.375=0.375\\
\text{Gain}(\text{Race},T)&=\tfrac12-0.375=0.125
\end{aligned}
$$

根节点的 Gini 是 $\frac12$，不是熵的 1。

### CART 例子：Income（以及留空的 Child） { #s27 }

![L07 Slide 27](../assets/slides/L07/s027.jpg){ .slide loading=lazy }

CART 算 Income（high：2 yes、0 no，low：2 yes、4 no）：

$$
\begin{aligned}
\text{Info}(T_{\text{high}})&=1-1^2-0^2=0\\
\text{Info}(T_{\text{low}})&=1-\left(\tfrac13\right)^2-\left(\tfrac23\right)^2=0.444\\
\text{Info}(\text{Income},T)&=\tfrac14\times 0+\tfrac34\times 0.444=0.333\\
\text{Gain}(\text{Income},T)&=\tfrac12-0.333=0.167
\end{aligned}
$$

课件此页有两处把 Income 误写成 Race（Gain 那一行的 "Info(Race, T)" 和汇总里的 "Gain(Race, T) = 0.167"），数值都是 Income 的。Child 一栏同样留空。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(b) · CART 下的 Gain(Child, T) { #EX26-14Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(b)（14 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    （表格同 [Ex.5 Q1(a)](#EX26-9Oct-1)：Race / Income / Child / Insurance 的 8 条记录。）

    (b) In CART decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

??? success "分步解析与答案"
    CART 用 Gini 指数 $1-\sum_j p_j^2$ 代替熵。Gain 是 Gini 的减少量，不除 SplitInfo。

    **Step 1：根节点**（4 yes、4 no）。

    $$
    \text{Info}(T)=1-\left(\tfrac{1}{2}\right)^2-\left(\tfrac{1}{2}\right)^2=1-0.25-0.25=\tfrac{1}{2}
    $$

    **Step 2：两个分组。** Child = yes 有 3 yes、0 no。Child = no 有 1 yes、4 no。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-1^2-0^2=0\\
    \text{Info}(T_{\text{no}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=1-0.04-0.64=0.32
    \end{aligned}
    $$

    **Step 3：加权平均。**

    $$
    \text{Info}(\text{Child},T)=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.32=0.2
    $$

    **Step 4：Gain。**

    $$
    \text{Gain}(\text{Child},T)=\text{Info}(T)-\text{Info}(\text{Child},T)=\tfrac{1}{2}-0.2=0.3
    $$

    **答案**：CART 下 $\text{Gain}(\text{Child},T)=0.3$。

### ✍️ 练习 · 2026 HW2 Q3 · CART 建树、预测与 C4.5 vs ID3 { #HW26-2-Q3 }

<span class="src src-hw26">2026 HW2 Q3</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Q3 [20 Marks]

    The following shows a history of customers with their incomes, an attribute called "Have_iPhone17" and another attribute called "Have_iPad". "Have_iPhone17" denotes whether a customer has an iPhone17 and "Have_iPad" denotes whether a customer has an iPad. We also denote whether they will buy an iPhone17Duo or not in the last column.

    | No. | Income | Have_iPhone17 | Have_iPad | Buy_iPhone17Duo |
    |---|---|---|---|---|
    | 1 | high | yes | yes | yes |
    | 2 | high | no | yes | yes |
    | 3 | medium | yes | no | yes |
    | 4 | high | no | no | yes |
    | 5 | medium | yes | no | no |
    | 6 | medium | yes | no | no |
    | 7 | medium | no | no | no |
    | 8 | medium | no | no | no |

    (a) We want to train a CART decision tree classifier to predict whether a new customer will buy an iPhone17Duo or not. We define the value of attribute Buy_iPhone17Duo is the label of a record.

    (i) Please find a CART decision tree according to the above example. In the decision tree, whenever we process a node containing at most 3 records, we stop to process this node for splitting.

    (ii) Consider a new customer whose income is medium and he has both an iPhone17 and iPad. Please predict whether this new customer will buy an iPhone17Duo or not.

    (b) What is the difference between the C4.5 decision tree and the ID3 decision tree? Why is there a difference?

??? success "分步解析与答案"
    CART 的建树流程和 ID3 相同，只把熵换成 Gini。每个节点先查终止条件：记录数 ≤ 3 就停，成为叶子。不停就对每个属性算 $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$（Info 都是 Gini），选 Gain 最大的属性分裂。

    **Step 0：分组统计。**

    | 属性 = 值 | 记录 | Yes | No |
    |---|---|---|---|
    | Income = high | 1, 2, 4 | 3 | 0 |
    | Income = medium | 3, 5, 6, 7, 8 | 1 | 4 |
    | Have_iPhone17 = yes | 1, 3, 5, 6 | 2 | 2 |
    | Have_iPhone17 = no | 2, 4, 7, 8 | 2 | 2 |
    | Have_iPad = yes | 1, 2 | 2 | 0 |
    | Have_iPad = no | 3, 4, 5, 6, 7, 8 | 2 | 4 |

    **(a)(i) Step 1：根节点。** 8 条记录 > 3，要分裂。4 yes、4 no：

    $$
    \text{Info}(T)=1-0.5^2-0.5^2=0.5
    $$

    属性 Income：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{high}})&=1-1^2-0^2=0\\
    \text{Info}(T_{\text{medium}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=1-0.04-0.64=0.32\\
    \text{Info}(\text{Income},T)&=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.32=0.2\\
    \text{Gain}(\text{Income},T)&=0.5-0.2=0.3
    \end{aligned}
    $$

    属性 Have_iPhone17，两组都是 2 yes、2 no：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=\text{Info}(T_{\text{no}})=1-0.5^2-0.5^2=0.5\\
    \text{Info}(\text{Have\_iPhone17},T)&=\tfrac{1}{2}\times 0.5+\tfrac{1}{2}\times 0.5=0.5\\
    \text{Gain}(\text{Have\_iPhone17},T)&=0.5-0.5=0
    \end{aligned}
    $$

    属性 Have_iPad：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-1^2-0^2=0\\
    \text{Info}(T_{\text{no}})&=1-\left(\tfrac{1}{3}\right)^2-\left(\tfrac{2}{3}\right)^2=1-\tfrac{1}{9}-\tfrac{4}{9}=0.4444\\
    \text{Info}(\text{Have\_iPad},T)&=\tfrac{1}{4}\times 0+\tfrac{3}{4}\times 0.4444=0.3333\\
    \text{Gain}(\text{Have\_iPad},T)&=0.5-0.3333=0.1667
    \end{aligned}
    $$

    0.3 > 0.1667 > 0，选 **Income** 分裂根节点。

    **Step 2：检查两个子节点。**

    - Income = high：{1, 2, 4} 有 3 条（≤ 3），停止，成为叶子（100% Yes）。
    - Income = medium：{3, 5, 6, 7, 8} 有 5 条（> 3），继续分裂，候选属性是 Have_iPhone17 和 Have_iPad。

    **Step 3：Income = medium 节点**（1 yes、4 no）。

    $$
    \text{Info}(T)=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32
    $$

    属性 Have_iPhone17：yes 组 {3, 5, 6} 有 1 yes、2 no，no 组 {7, 8} 有 0 yes、2 no。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-\left(\tfrac{1}{3}\right)^2-\left(\tfrac{2}{3}\right)^2=0.4444\\
    \text{Info}(T_{\text{no}})&=1-1^2-0^2=0\\
    \text{Info}(\text{Have\_iPhone17},T)&=\tfrac{3}{5}\times 0.4444+\tfrac{2}{5}\times 0=0.26664\\
    \text{Gain}(\text{Have\_iPhone17},T)&=0.32-0.26664=0.05336
    \end{aligned}
    $$

    属性 Have_iPad：这 5 条记录的 Have_iPad 全是 no，yes 组是空集。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=\text{undefined}\ (\text{空集})\\
    \text{Info}(T_{\text{no}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32\\
    \text{Info}(\text{Have\_iPad},T)&=0\times\text{Info}(T_{\text{yes}})+1\times\text{Info}(T_{\text{no}})=0.32\\
    \text{Gain}(\text{Have\_iPad},T)&=0.32-0.32=0
    \end{aligned}
    $$

    空组的权重是 0/5 = 0，undefined 不影响结果。0.05336 > 0，选 **Have_iPhone17** 分裂。

    **Step 4：检查新子节点。** {3, 5, 6} 有 3 条，{7, 8} 有 2 条，都 ≤ 3，停止。最终的树（官方答案）：

    ```text
                              root
                            /      \
                Income=high          Income=medium
                   [1,2,4]            [3,5,6,7,8]
                  100% Yes            /          \
                   0   No   Have_iPhone17=yes   Have_iPhone17=no
                                 [3,5,6]             [7,8]
                                 33% Yes             0    Yes
                                 67% No              100% No
    ```

    **(a)(ii)** 新客户 Income = medium，Have_iPhone17 = yes，Have_iPad = yes。沿树走 Income = medium → Have_iPhone17 = yes，到叶子 {3, 5, 6}：33% Yes、67% No，多数类是 No。树里没有用到 Have_iPad，他有 iPad 不影响预测。

    官方答案：**It is likely that he will not buy an iPhone17Duo.**

    **(b)** 官方答案：

    - **Difference**: The definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo.
    - **Reason**: In ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.

### ✍️ 练习 · 历年作业 HW2 Q7 · C4.5 建树、泛化讨论与指标比较 { #PHW2-Q7 }

<span class="src src-hwpast">历年作业 HW2 Q7</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    The following shows a history of PhD students with their numbers of published papers, their ages and their majors. We also indicate whether they become professors or not after their PhD graduation in the last column. Note that the first column "No." is for us to refer the record number only.

    | No. | NoOfPapers | Age | Major | Become_Professor |
    |---|---|---|---|---|
    | 1 | enough | young | ComputerScience | yes |
    | 2 | many | young | ComputerScience | yes |
    | 3 | many | old | CivilEngineering | yes |
    | 4 | many | old | DataScience | yes |
    | 5 | few | young | CivilEngineering | no |
    | 6 | many | young | ComputerScience | no |
    | 7 | few | old | DataScience | no |
    | 8 | few | old | ComputerScience | no |

    (a) We want to train a C4.5 decision tree classifier to predict whether a PhD student will become a professor or not. We define the value of attribute Become_Professor to be the *label* of a record.

    (i) Please find a C4.5 decision tree according to the above example. In the decision tree, whenever we process (1) a node containing at least 80% records with the same label or (2) a node containing at most 2 records, we stop to process this node for splitting.

    (ii) Consider a young PhD student majoring in computer science who published many papers. Please estimate the probability that this PhD student will become a professor.

    (b) Let X be the set of attributes involved in the decision tree found in Part (a). Person A said that we just need to consider all attributes in X *only* to determine whether a student will become a professor. Person B said that we should also consider attributes outside X (in addition to attributes in X) to determine whether a student will become a professor.

    (i) Please give a possible reason why Person A said in this way.

    (ii) Please give a possible reason why Person B said in this way.

    (iii) Which Person (Person A or Person B) is more unreasonable in general?

    (c) What is the difference between the C4.5 decision tree and the ID3 decision tree? Why is there a difference?

    (d) We know how to compute the impurity measurement of an attribute A under the ID3 decision tree, denoted by Imp-ID3(A). We also know how to compute the impurity measurement of an attribute A under the CART decision tree, denoted by Imp-CART(A). Consider two attributes A and B. Is it always true that if Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)? If yes, please show that it is true. Otherwise, please give a counter example showing that this is not true and then explain it.

??? success "分步解析与答案"
    C4.5 的建树流程和 ID3 相同，属性的打分换成信息增益除以 SplitInfo。本题有两个终止条件，满足任一条就停：节点里同一标签的记录 ≥ 80%，或节点记录数 ≤ 2。log 以 2 为底。

    **Step 0：分组统计。**

    | 属性 = 值 | 记录 | yes | no |
    |---|---|---|---|
    | NoOfPapers = enough | 1 | 1 | 0 |
    | NoOfPapers = many | 2, 3, 4, 6 | 3 | 1 |
    | NoOfPapers = few | 5, 7, 8 | 0 | 3 |
    | Age = young | 1, 2, 5, 6 | 2 | 2 |
    | Age = old | 3, 4, 7, 8 | 2 | 2 |
    | Major = ComputerScience | 1, 2, 6, 8 | 2 | 2 |
    | Major = CivilEngineering | 3, 5 | 1 | 1 |
    | Major = DataScience | 4, 7 | 1 | 1 |

    **(a)(i) Step 1：根节点。** 8 条记录，yes 占 50%（< 80%），记录数 > 2，要分裂。

    $$
    \text{Info}(T)=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{2}\log\tfrac{1}{2}=1
    $$

    属性 NoOfPapers：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{enough}})&=-1\log 1-0\log 0=0\\
    \text{Info}(T_{\text{many}})&=-\tfrac{3}{4}\log\tfrac{3}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=0.75\times 0.4150+0.25\times 2=0.8113\\
    \text{Info}(T_{\text{few}})&=-0\log 0-1\log 1=0\\
    \text{Info}(\text{NoOfPapers},T)&=\tfrac{1}{8}\times 0+\tfrac{1}{2}\times 0.8113+\tfrac{3}{8}\times 0=0.405\\
    \text{SplitInfo}(\text{NoOfPapers})&=-\tfrac{1}{8}\log\tfrac{1}{8}-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{3}{8}\log\tfrac{3}{8}=0.375+0.5+0.5306=1.4056\\
    \text{Gain}(\text{NoOfPapers},T)&=\frac{1-0.405}{1.4056}=0.4233
    \end{aligned}
    $$

    其中 $-\frac{1}{8}\log\frac{1}{8}=\frac{1}{8}\times 3=0.375$，$-\frac{3}{8}\log\frac{3}{8}=0.375\times 1.4150=0.5306$。

    属性 Age，两组都是 2 yes、2 no：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{young}})&=\text{Info}(T_{\text{old}})=1\\
    \text{Info}(\text{Age},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{2}\times 1=1\\
    \text{SplitInfo}(\text{Age})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{2}\log\tfrac{1}{2}=1\\
    \text{Gain}(\text{Age},T)&=\frac{1-1}{1}=0
    \end{aligned}
    $$

    属性 Major，三组都是 yes、no 各一半：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{CS}})&=\text{Info}(T_{\text{CivilEng}})=\text{Info}(T_{\text{DataSci}})=1\\
    \text{Info}(\text{Major},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{4}\times 1+\tfrac{1}{4}\times 1=1\\
    \text{SplitInfo}(\text{Major})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{4}\log\tfrac{1}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=0.5+0.5+0.5=1.5\\
    \text{Gain}(\text{Major},T)&=\frac{1-1}{1.5}=0
    \end{aligned}
    $$

    0.4233 最大，选 **NoOfPapers** 分裂。

    **Step 2：检查三个子节点。**

    - enough：[1] 只有 1 条（≤ 2），停止。
    - few：[5, 7, 8] 100% no（≥ 80%），停止。
    - many：[2, 3, 4, 6] 有 4 条，yes 只占 75%（< 80%），继续分裂。

    **Step 3：NoOfPapers = many 节点**（3 yes、1 no，剩下的属性是 Age、Major）。

    $$
    \text{Info}(T)=-\tfrac{3}{4}\log\tfrac{3}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=0.8113
    $$

    属性 Age：old 组 {3, 4} 全是 yes，young 组 {2, 6} 有 1 yes、1 no。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{young}})&=1,\qquad \text{Info}(T_{\text{old}})=0\\
    \text{Info}(\text{Age},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{2}\times 0=0.5\\
    \text{SplitInfo}(\text{Age})&=1\\
    \text{Gain}(\text{Age},T)&=\frac{0.8113-0.5}{1}=0.3113
    \end{aligned}
    $$

    属性 Major：CS 组 {2, 6} 有 1 yes、1 no，CivilEng 组 {3} 是 yes，DataSci 组 {4} 是 yes。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{CS}})&=1,\qquad \text{Info}(T_{\text{CivilEng}})=0,\qquad \text{Info}(T_{\text{DataSci}})=0\\
    \text{Info}(\text{Major},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{4}\times 0+\tfrac{1}{4}\times 0=0.5\\
    \text{SplitInfo}(\text{Major})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{4}\log\tfrac{1}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=1.5\\
    \text{Gain}(\text{Major},T)&=\frac{0.8113-0.5}{1.5}=0.2075
    \end{aligned}
    $$

    0.3113 > 0.2075，选 **Age** 分裂。两者的 ID3 增益都是 $0.8113-0.5=0.3113$，Major 有 3 个取值，SplitInfo 更大，被除掉得更多。

    **Step 4：检查新子节点。** old 组 [3, 4] 100% yes，停止。young 组 [2, 6] 只有 2 条，停止。最终的树（官方答案）：

    ```text
                                  root
                  /                 |                  \
       NoOfPapers=enough    NoOfPapers=many      NoOfPapers=few
             [1]              [2,3,4,6]             [5,7,8]
           100% Yes            75% Yes               0  Yes
             0  No             25% No               100% No
                              /        \
                        Age=old        Age=young
                         [3,4]           [2,6]
                       100% Yes         50% Yes
                         0  No          50% No
    ```

    **(a)(ii)** 这位学生 many papers、young、CS。沿树走 NoOfPapers = many → Age = young，到叶子 [2, 6]，50% Yes。树里没有 Major，读 CS 不影响结果。用叶子里 yes 的比例作为概率估计。

    官方答案：**It is 50% probability that this PhD student will become a professor.**

    **(b)** 树里出现哪些属性（X = {NoOfPapers, Age}）取决于这一份训练数据（8 人）和这一组参数（终止条件）。训练集只是总体的小样本，换一批数据，Major 也可能进入树。官方答案：

    - (i) Person A said this because his claim is based on this "instance" of the "training set" only and based on some specific parameter values for this decision tree.
    - (ii) Person B said this because he thought that the result is just based on this "instance" of the training set. It is possible that other attributes could be found in X based on other instances of the training set.
    - (iii) Person A is more unreasonable since the "instance" of the training set is just a "small" snapshot of the whole population.

    **(c)** 答案同 [2026 HW2 Q3(b)](#HW26-2-Q3)。

    **(d)** **No**，答案同 [Final 2019 Q9(a)](../papers/final-2019.md#q9a)。

## 贝叶斯分类器（一）：朴素贝叶斯 { #sec-1-naive-bayes }

### 朴素贝叶斯是一种统计分类器 { #s30 }

![L07 Slide 30](../assets/slides/L07/s030.jpg){ .slide loading=lazy }

**朴素贝叶斯分类器 (Naïve Bayes Classifier)** 是一种**统计分类器 (Statistical Classifier)**：对新记录算出它属于每一类的**概率 (Probabilities)**，选概率最大的类。用到的都是**条件概率 (Conditional probabilities)**，全部从训练表计数得到。

### 条件概率 { #s31 }

![L07 Slide 31](../assets/slides/L07/s031.jpg){ .slide loading=lazy }

$A$、$B$ 是两个随机变量。**条件概率 (Conditional Probability)** $P(A\mid B)=\frac{P(AB)}{P(B)}$ 是已知 $B$ 时 $A$ 的概率，其中 $P(AB)$ 是 $A$、$B$ 同时成立的概率。

### 贝叶斯公式 (Bayes Rule) { #s32 }

![L07 Slide 32](../assets/slides/L07/s032.jpg){ .slide loading=lazy }

**贝叶斯公式 (Bayes Rule)**：$P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$。分类时把 $A$ 换成类别 $C$，$B$ 换成新记录的属性值 $X$：

$$
P(C\mid X)=\frac{P(X\mid C)\,P(C)}{P(X)}
$$

要求的 $P(C\mid X)$ 不能直接从表里数出来，但 $P(X\mid C)$ 和 $P(C)$ 可以，贝叶斯公式把前者转成后者。

### 朴素贝叶斯的独立性假设 { #s33 }

![L07 Slide 33](../assets/slides/L07/s033.jpg){ .slide loading=lazy }

**独立性假设 (Independent Assumption)**：给定类别 $A$，各属性互相独立 (Each attribute are independent)：

$$
P(X,Y,Z\mid A)=P(X\mid A)\times P(Y\mid A)\times P(Z\mid A)
$$

现实中这个假设常常不成立，所以叫"朴素 (naïve)"。不做这个假设，就要在表里数 (white, high, no) 这样的完整组合，8 条记录里根本数不到。做了假设后，每个属性单独估计 $P(x_i\mid C)$ 再相乘。

### 从训练表估计所有概率，并计算两个似然 { #s34 }
<span id="s35"></span><span id="s36"></span><span id="s37"></span><span id="s38"></span>

![L07 Slide 34](../assets/slides/L07/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 34–38 页原图（逐步展示）"
    ![L07 Slide 34](../assets/slides/L07/s034.jpg){ .slide loading=lazy }
    ![L07 Slide 35](../assets/slides/L07/s035.jpg){ .slide loading=lazy }
    ![L07 Slide 36](../assets/slides/L07/s036.jpg){ .slide loading=lazy }
    ![L07 Slide 37](../assets/slides/L07/s037.jpg){ .slide loading=lazy }
    ![L07 Slide 38](../assets/slides/L07/s038.jpg){ .slide loading=lazy }

第 34–38 页逐步展示同一个计算，新人 $X$ = (Race=white, Income=high, Child=no)。

**Step 1：先验概率**。8 条记录中 4 条 Yes、4 条 No，$P(\text{Yes})=\frac12$，$P(\text{No})=\frac12$。

**Step 2：条件概率**。在每一类内部数，Yes 类是记录 {1, 2, 3, 4}，No 类是 {5, 6, 7, 8}，分母是该类的记录数 4：

| 属性 | Yes 类 | No 类 |
|---|---|---|
| Race | $P(\text{black}\mid\text{Yes})=\frac14$，$P(\text{white}\mid\text{Yes})=\frac34$ | $P(\text{black}\mid\text{No})=\frac34$，$P(\text{white}\mid\text{No})=\frac14$ |
| Income | $P(\text{high}\mid\text{Yes})=\frac12$，$P(\text{low}\mid\text{Yes})=\frac12$ | $P(\text{high}\mid\text{No})=0$，$P(\text{low}\mid\text{No})=1$ |
| Child | $P(\text{yes}\mid\text{Yes})=\frac34$，$P(\text{no}\mid\text{Yes})=\frac14$ | $P(\text{yes}\mid\text{No})=0$，$P(\text{no}\mid\text{No})=1$ |

**Step 3：按独立性假设相乘，得到两个似然**：

$$
\begin{aligned}
P(X\mid\text{Yes})&=P(\text{white}\mid\text{Yes})\times P(\text{high}\mid\text{Yes})\times P(\text{Child=no}\mid\text{Yes})=\frac34\times\frac12\times\frac14=0.09375\\
P(X\mid\text{No})&=P(\text{white}\mid\text{No})\times P(\text{high}\mid\text{No})\times P(\text{Child=no}\mid\text{No})=\frac14\times 0\times 1=0
\end{aligned}
$$

只要有一个条件概率为 0（这里 $P(\text{high}\mid\text{No})=0$），乘积就是 0。

### 用贝叶斯公式写出两个后验概率 { #s39 }
<span id="s40"></span>

![L07 Slide 40](../assets/slides/L07/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 39–40 页原图（逐步展示）"
    ![L07 Slide 39](../assets/slides/L07/s039.jpg){ .slide loading=lazy }
    ![L07 Slide 40](../assets/slides/L07/s040.jpg){ .slide loading=lazy }

用贝叶斯公式写出两个后验概率：

$$
P(\text{Yes}\mid X)=\frac{P(X\mid\text{Yes})\,P(\text{Yes})}{P(X)}=\frac{0.09375\times 0.5}{P(X)}=\frac{0.046875}{P(X)}
$$

$$
P(\text{No}\mid X)=\frac{P(X\mid\text{No})\,P(\text{No})}{P(X)}=\frac{0\times 0.5}{P(X)}=\frac{0}{P(X)}
$$

第 39 页写出 Yes 的式子，第 40 页补上 No 的式子。两式分母都是 $P(X)$，比较大小时不用算它，只比较分子 $P(X\mid C)P(C)$。

### 比较后验，作出预测 { #s41 }

![L07 Slide 41](../assets/slides/L07/s041.jpg){ .slide loading=lazy }

因为 $\frac{0.046875}{P(X)}>\frac{0}{P(X)}$，即 $P(\text{Yes}\mid X)>P(\text{No}\mid X)$，预测这个新人**会买保险** (we predict the following new person will buy an insurance)。一般规则是选 $P(C)\prod_i P(x_i\mid C)$ 最大的类。

## 贝叶斯分类器（二）：贝叶斯信念网络 { #sec-1-bayesian-belief-network }

### 朴素贝叶斯 vs 贝叶斯信念网络 { #s43 }

![L07 Slide 43](../assets/slides/L07/s043.jpg){ .slide loading=lazy }

- **朴素贝叶斯**：有独立性假设，给定类别后所有属性条件独立。
- **贝叶斯信念网络 (Bayesian Belief Network)**：**没有**这个假设 (Do not have independent assumption)。它用有向图表示属性之间的依赖，只在图结构允许的地方才有条件独立。

### 属性之间有依赖：心脏病数据 { #s44 }

![L07 Slide 44](../assets/slides/L07/s044.jpg){ .slide loading=lazy }

心脏病数据有 6 个属性：Exercise（Yes/No）、Diet（Healthy/Unhealthy）、Heartburn（Yes/No）、Blood Pressure（High/Low）、Chest Pain（Yes/No）、Heart Disease（Yes/No，要预测的类）。"**Some attributes are dependent on other attributes**"，例如做运动可能降低患心脏病的概率，所以画一条箭头 Exercise (E) → Heart Disease。朴素贝叶斯的独立性假设在这里不成立。

### 网络结构与条件概率表 { #s45 }

![L07 Slide 45](../assets/slides/L07/s045.jpg){ .slide loading=lazy }

信念网络 = **有向图** + 每个节点一张**条件概率表 (CPT)**。箭头从父节点指向子节点：E、D → HD，D → Hb，HD → BP，HD、Hb → CP。每张表只以该节点的**父节点**为条件，课件只给一个取值的概率，另一个取值用 1 减：

| 节点 | 父节点 | 表的内容 |
|---|---|---|
| E | 无 | $P(\text{E=Yes})=0.7$ |
| D | 无 | $P(\text{D=Healthy})=0.25$ |
| HD | E, D | $P(\text{HD=Yes}\mid E,D)$：(Yes, Healthy) 0.25，(Yes, Unhealthy) 0.45，(No, Healthy) 0.55，(No, Unhealthy) 0.75 |
| Hb | D | $P(\text{Hb=Yes}\mid\text{D=Healthy})=0.85$，$P(\text{Hb=Yes}\mid\text{D=Unhealthy})=0.2$ |
| BP | HD | $P(\text{BP=High}\mid\text{HD=Yes})=0.85$，$P(\text{BP=High}\mid\text{HD=No})=0.2$ |
| CP | HD, Hb | $P(\text{CP=Yes}\mid HD,Hb)$：(Yes, Yes) 0.8，(Yes, No) 0.6，(No, Yes) 0.4，(No, No) 0.1 |

### 条件独立的定义与一个引理 { #s46 }

![L07 Slide 46](../assets/slides/L07/s046.jpg){ .slide loading=lazy }

设 $X,Y,Z$ 是三个随机变量。若

$$
P(X\mid Y,Z)=P(X\mid Z)
$$

则称**给定 $Z$ 时 $X$ 与 $Y$ 条件独立 (X is conditionally independent of Y given Z)**：已知 $Z$ 后，再知道 $Y$ 不改变 $X$ 的概率。

**引理 (Lemma)**：若给定 $Z$ 时 $X$ 与 $Y$ 条件独立，则 $P(X,Y\mid Z)=P(X\mid Z)\times P(Y\mid Z)$。课件打了问号，留作证明，结论成立。

### ✍️ 练习 · 2026 课堂练习（16 Oct）· 证明条件独立引理 { #EX26-16Oct-1 }

<span class="src src-ex26">2026 课堂练习（16 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Show that [if X is conditionally independent of Y given Z,] $P(X, Y\mid Z) = P(X\mid Z)\cdot P(Y\mid Z)$

??? success "分步解析与答案"
    只用两条定义：条件概率 $P(A\mid B)=\frac{P(A,B)}{P(B)}$，条件独立 $P(X\mid Y,Z)=P(X\mid Z)$。关键一步是乘以再除以 $P(Y,Z)$。

    **证明（官方）**：

    $$
    \begin{aligned}
    P(X,Y\mid Z)&=\frac{P(X,Y,Z)}{P(Z)}\\
    &=\frac{P(X,Y,Z)}{P(Y,Z)}\cdot\frac{P(Y,Z)}{P(Z)}\\
    &=P(X\mid Y,Z)\cdot P(Y\mid Z)\\
    &=P(X\mid Z)\cdot P(Y\mid Z)\qquad\blacksquare
    \end{aligned}
    $$

    每行的依据：

    1. 第 1 行把 $X,Y$ 看成一个事件，用条件概率的定义。
    2. 第 2 行乘以 $\frac{P(Y,Z)}{P(Y,Z)}=1$。
    3. 第 3 行两个分式各用一次条件概率的定义：$\frac{P(X,Y,Z)}{P(Y,Z)}=P(X\mid Y,Z)$，$\frac{P(Y,Z)}{P(Z)}=P(Y\mid Z)$。
    4. 第 4 行才用条件独立的假设，把 $P(X\mid Y,Z)$ 换成 $P(X\mid Z)$。

### 关键性质：给定父节点，节点与非后代条件独立 { #s47 }

![L07 Slide 47](../assets/slides/L07/s047.jpg){ .slide loading=lazy }

**性质 (Property)**：A node is conditionally independent of its non-descendants if its parents are known。父节点已知时，一个节点与它的所有**非后代 (non-descendants)** 条件独立。**后代 (descendant)** 是从该节点顺着箭头能到达的节点，非后代是除它自己和后代以外的所有节点。

课件的两个例子（BP 的父节点只有 HD，BP 没有后代）：

1. $P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy})=P(\text{BP=High}\mid\text{HD=Yes})$：D 是 BP 的祖先，属于非后代，所以给定 "HD = Yes" 时 "BP = High" 与 "D = Healthy" 条件独立。
2. $P(\text{BP=High}\mid\text{HD=Yes},\text{CP=Yes})=P(\text{BP=High}\mid\text{HD=Yes})$：CP 和 BP 都是 HD 的孩子，CP 也是 BP 的非后代，所以给定 "HD = Yes" 时 "BP = High" 与 "CP = Yes" 条件独立。

节点只与非后代独立，与自己的后代不独立。前提是父节点已知，HD 未知时 BP 与 CP 并不独立。

### 三种预测情景：已知的信息越来越多 { #s48 }

![L07 Slide 48](../assets/slides/L07/s048.jpg){ .slide loading=lazy }

上方是训练数据（每行一个病人）。现在来了一个新人，要判断他是否可能有心脏病。课件按已知信息从少到多分三种情景：

| 情景 | Exercise | Diet | Heartburn | Blood Pressure | Chest Pain | Heart Disease |
|---|---|---|---|---|---|---|
| ① | ? | ? | ? | ? | ? | ? |
| ② | ? | ? | ? | **High** | ? | ? |
| ③ | **Yes** | **Healthy** | ? | **High** | ? | ? |

信念网络可以处理任意一部分属性已知的情况，未知的属性通过求和消掉。

### 情景 ①：什么都不知道，P(HD=Yes) = 0.49 { #s49 }

![L07 Slide 49](../assets/slides/L07/s049.jpg){ .slide loading=lazy }

情景 ①：什么都不知道。HD 的父节点 E、D 都未知，对它们的所有取值求和：

$$
\begin{aligned}
P(\text{HD=Yes})&=\sum_{x\in\lbrace\text{Yes},\text{No}\rbrace}\,\sum_{y\in\lbrace\text{Healthy},\text{Unhealthy}\rbrace}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x,\text{D}=y)\\
&=\sum_{x}\sum_{y}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x)\times P(\text{D}=y)
\end{aligned}
$$

第二个等号用了"给定父节点，节点与非后代独立"：D 没有父节点，E 是 D 的非后代，所以 E 与 D 独立。

| E | D | $P(\text{HD=Yes}\mid x,y)$ | $P(\text{E}=x)$ | $P(\text{D}=y)$ | 乘积 |
|---|---|---|---|---|---|
| Yes | Healthy | 0.25 | 0.7 | 0.25 | 0.04375 |
| Yes | Unhealthy | 0.45 | 0.7 | 0.75 | 0.23625 |
| No | Healthy | 0.55 | 0.3 | 0.25 | 0.04125 |
| No | Unhealthy | 0.75 | 0.3 | 0.75 | 0.16875 |
| | | | | 合计 | 0.49 |

$P(\text{HD=No})=1-0.49=0.51$。$0.49<0.51$，没有任何信息时倾向于没有心脏病。

### 情景 ②：已知 BP=High，P(HD=Yes | BP=High) = 0.8033 { #s50 }

![L07 Slide 50](../assets/slides/L07/s050.jpg){ .slide loading=lazy }

情景 ②：已知 BP=High。网络给的是 $P(\text{BP}\mid\text{HD})$（箭头 HD → BP），要求的是反方向的 $P(\text{HD}\mid\text{BP})$，所以用贝叶斯公式。

**Step 1：求 $P(\text{BP=High})$**，对 HD 求和，$P(\text{HD})$ 用情景 ① 的结果：

$$
P(\text{BP=High})=\sum_{x\in\lbrace\text{Yes},\text{No}\rbrace}P(\text{BP=High}\mid\text{HD}=x)\times P(\text{HD}=x)=0.85\times 0.49+0.2\times 0.51=0.5185
$$

**Step 2：贝叶斯公式**

$$
P(\text{HD=Yes}\mid\text{BP=High})=\frac{P(\text{BP=High}\mid\text{HD=Yes})\times P(\text{HD=Yes})}{P(\text{BP=High})}=\frac{0.85\times 0.49}{0.5185}=0.8033
$$

$P(\text{HD=No}\mid\text{BP=High})=1-0.8033=0.1967$。知道血压高之后，预测他**可能有心脏病**。

### 情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862 { #s51 }

![L07 Slide 51](../assets/slides/L07/s051.jpg){ .slide loading=lazy }

情景 ③：已知 E=Yes、D=Healthy、BP=High。

**第 1 步：带条件的贝叶斯公式**，把 "D=Healthy, E=Yes" 当作所有概率的共同条件：

$$
P(\text{HD=Yes}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})=\frac{P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy},\text{E=Yes})}{P(\text{BP=High}\mid\text{D=Healthy},\text{E=Yes})}\times P(\text{HD=Yes}\mid\text{D=Healthy},\text{E=Yes})
$$

**第 2 步：化简**

- 分子：D、E 是 BP 的非后代，给定父节点 HD 后可以去掉，$P(\text{BP=High}\mid\text{HD=Yes},\text{D},\text{E})=P(\text{BP=High}\mid\text{HD=Yes})$。
- 分母：对 HD 的两个取值求和，$P(\text{BP=High}\mid\text{D},\text{E})=\sum_{x}P(\text{BP=High}\mid\text{HD}=x)\,P(\text{HD}=x\mid\text{D},\text{E})$。

**第 3 步：代入数值**，$P(\text{HD=Yes}\mid\text{E=Yes},\text{D=Healthy})=0.25$ 直接查表：

$$
\frac{0.85\times 0.25}{0.85\times 0.25+0.2\times 0.75}=\frac{0.2125}{0.3625}=0.5862
$$

$P(\text{HD=No}\mid\ldots)=1-0.5862=0.4138$。$0.5862>0.4138$，仍预测**可能有心脏病**。分母里的 $P(\text{HD}=x\mid\cdot)$ 用已知 E、D 对应的那一行（0.25 和 0.75），不是情景 ① 的 0.49 和 0.51。

!!! quote "2026 课上老师补充（21 Oct）"
    ① $P(A\mid B,E,F)=\frac{P(B\mid A,E,F)\,P(A\mid E,F)}{P(B\mid E,F)}$　② $P(C,D\mid E,F)=\sum_{\text{case}}P(C,D\mid\text{case},E,F)\,P(\text{case}\mid E,F)$

    ③ 链 A → B → C：$P(C\mid A,B)=P(C\mid B)$　④ 分叉 B → C、B → D：$P(C,D\mid B)=P(C\mid B)\,P(D\mid B)$

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q2 · 信念网络预测心脏病 { #EX26-21Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q2（21 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q2 Bayes Classifier**

    We have the following Bayesian Belief Network.

    ```text
          Exercise (E)
               |
               v
       Heart Disease (HD)
           /         \
          v           v
    Blood Pressure   Chest Pain
         (BP)           (CP)
    ```

    | | E = Yes |
    |---|---|
    | | 0.7 |

    | | HD=Yes |
    |---|---|
    | E=Yes | 0.25 |
    | E=No | 0.45 |

    | | BP=High |
    |---|---|
    | HD=Yes | 0.85 |
    | HD=No | 0.2 |

    | | CP=Yes |
    |---|---|
    | HD=Yes | 0.8 |
    | HD=No | 0.6 |

    Suppose that there is a new person. We know that

    (1) he does exercises

    (2) he has high blood pressure

    (3) he has chest pain

    We would like to know whether he is likely to have Heart Disease.

    | Exercise | Blood Pressure | Chest Pain | Heart Disease |
    |---|---|---|---|
    | Yes | High | Yes | ? |

    Please use Bayesian classifier with the use of Bayesian Belief Network to predict whether he is likely to have Heart Disease.

??? success "分步解析与答案"
    要比较 $P(HD=\text{Yes}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})$ 和 $P(HD=\text{No}\mid\ldots)$。本题网络只有 E、HD、BP、CP 四个节点，CP 只有一个父节点 HD。证据里 E 是 HD 的父节点，一直放在条件里，所以表中的 $P(E=\text{Yes})=0.7$ 用不到。BP、CP 是 HD 的孩子，要用贝叶斯公式翻转。

    **Step 1：规则 ①。** 以 E = Yes 为公共条件，把 (BP, CP) 当作 B，HD 当作 A：

    $$
    P(HD=\text{Yes}\mid BP=\text{High},CP=\text{Yes},E=\text{Yes})=\frac{P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes},E=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **Step 2：规则 ③④ 化简分子。** BP、CP 的父节点 HD 已在条件里，E 是它们的非后代，可以删掉（规则 ③）。给定共同父节点 HD，两个孩子 BP、CP 条件独立，拆成乘积（规则 ④）。再查表代数：

    $$
    =\frac{P(BP=\text{High}\mid HD=\text{Yes})\times P(CP=\text{Yes}\mid HD=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}=\frac{0.85\times 0.8\times 0.25}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **Step 3：规则 ② 算分母。** 对 HD 的两种取值求和，E = Yes 一直带着，每一项再用规则 ③④ 化简。$P(HD=\text{No}\mid E=\text{Yes})=1-0.25=0.75$，不是 E = No 那一行的 0.45。

    $$
    \begin{aligned}
    P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})&=P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes},E=\text{Yes})\,P(HD=\text{Yes}\mid E=\text{Yes})\\
    &\quad+P(BP=\text{High},CP=\text{Yes}\mid HD=\text{No},E=\text{Yes})\,P(HD=\text{No}\mid E=\text{Yes})\\
    &=P(BP=\text{High}\mid HD=\text{Yes})\,P(CP=\text{Yes}\mid HD=\text{Yes})\,P(HD=\text{Yes}\mid E=\text{Yes})\\
    &\quad+P(BP=\text{High}\mid HD=\text{No})\,P(CP=\text{Yes}\mid HD=\text{No})\,P(HD=\text{No}\mid E=\text{Yes})\\
    &=0.85\times 0.8\times 0.25+0.2\times 0.6\times 0.75=0.17+0.09=0.26
    \end{aligned}
    $$

    **Step 4：代入，比较。** $P(HD=\text{Yes}\mid\ldots)=\frac{0.17}{0.26}=0.65$（保留四位是 0.6538），$P(HD=\text{No}\mid\ldots)=1-0.65=0.35$。0.65 > 0.35，预测 HD = Yes。

    官方结论：**It is likely that this person will suffer from Heart Disease.**

### ✍️ 练习 · 2026 HW2 Q4 · 信念网络预测肺癌与 BBN 的缺点 { #HW26-2-Q4 }

<span class="src src-hw26">2026 HW2 Q4</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Q4 [20 Marks]

    We have the following Bayesian Belief Network.

    ```text
    FamilyHistory (FH)     Smoker (S)
               \            /
                v          v
              LungCancer (LC)
                    |
                    v
              PositiveXRay (PR)
    ```

    | FH = Yes |
    |---|
    | 0.3 |

    | S = Yes |
    |---|
    | 0.6 |

    | | LC = Yes |
    |---|---|
    | FH = Yes, S = Yes | 0.7 |
    | FH = Yes, S = No | 0.45 |
    | FH = No, S = Yes | 0.55 |
    | FH = No, S = No | 0.2 |

    | | PR = Yes |
    |---|---|
    | LC = Yes | 0.85 |
    | LC = No | 0.45 |

    Suppose that there is a new person. We know that

    (1) he has his family history

    (2) he is a non-smoker

    (3) his result of X-Ray is positive

    We would like to know whether he is likely to have Lung Cancer.

    | Family History | Smoker | PositiveXRay | Lung Cancer |
    |---|---|---|---|
    | Yes | No | Yes | ? |

    (a) Please use Bayesian Belief Network classifier with the use of Bayesian Belief Network to predict whether he is likely to have Lung Cancer.

    (b) Although Bayesian Belief Network classifier does not have an independent assumption among all attributes (compared with the naïve Bayesian classifier), what are the disadvantages of this classifier?

??? success "分步解析与答案"
    **(a)** 类变量 LC 的两个父节点 FH、S 已知，作为公共条件一直带着，所以 $P(FH=\text{Yes})=0.3$、$P(S=\text{Yes})=0.6$ 用不到。孩子 PR 已知，用贝叶斯公式翻转。

    **Step 1：规则 ①。** 公共条件是 (FH = Yes, S = No)，A = LC，B = PR：

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=\frac{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No},LC=\text{Yes})\times P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})}{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No})}
    $$

    **Step 2：化简分子，展开分母。**

    - 分子：PR 的父节点 LC 已在条件里，FH、S 是 PR 的非后代，删掉（规则 ③），得 $P(PR=\text{Yes}\mid LC=\text{Yes})$。
    - 分母：对 LC 的两种取值求和（规则 ②），每一项同样删掉 FH、S。

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=\frac{P(PR=\text{Yes}\mid LC=\text{Yes})\,P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})}{\sum_{x}P(PR=\text{Yes}\mid LC=x)\,P(LC=x\mid FH=\text{Yes},S=\text{No})}
    $$

    **Step 3：查表代数。** LC 表取 FH = Yes, S = No 那一行：$P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})=0.45$，所以 $P(LC=\text{No}\mid FH=\text{Yes},S=\text{No})=0.55$。PR 表：$P(PR=\text{Yes}\mid LC=\text{Yes})=0.85$，$P(PR=\text{Yes}\mid LC=\text{No})=0.45$。

    $$
    =\frac{0.85\times 0.45}{0.85\times 0.45+0.45\times 0.55}=\frac{0.3825}{0.3825+0.2475}=\frac{0.3825}{0.63}=0.607143,\qquad P(LC=\text{No}\mid\ldots)=1-0.607143=0.392857
    $$

    **结论（官方）**：∵ $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})>P(LC=\text{No}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})$，∴ **It is more likely that the person is likely to have Lung Cancer.**

    **(b) 官方答案（Disadvantages）**：

    - The Bayesian Belief network classifier requires a predefined knowledge about the network.
    - The Bayesian Belief Network classifier cannot work directly when the network contains cycles.

## 最近邻分类器 { #sec-1-nearest-neighbor }

### 把记录看成空间中的点 { #s53 }

![L07 Slide 53](../assets/slides/L07/s053.jpg){ .slide loading=lazy }

每条记录看成空间中的一个**点**：属性 Computer、History 分别作横轴和纵轴。图中的点聚成两团，相似的记录在空间里离得近，所以可以用**距离**衡量相似度。

### 给每个点加上类标签 { #s54 }

![L07 Slide 54](../assets/slides/L07/s054.jpg){ .slide loading=lazy }

加上类标签 **Buy Book?**（Yes 记为 +，No 记为 −），问题就成了分类。图中左上一团大多是 +，右下一团大多是 −。同一区域的点大多同类，这是最近邻分类器的依据。

### 1-最近邻分类器 { #s55 }

![L07 Slide 55](../assets/slides/L07/s055.jpg){ .slide loading=lazy }

**最近邻分类器 (Nearest Neighbor Classifier)**：

- **Step 1**：找离新点最近的邻居 (Find the nearest neighbor)。
- **Step 2**：用这个邻居的标签作为预测 (Use the "label" of this neighbor)。

新人 (95, 35) 是图中的红点。用欧氏距离算它到表中三条记录的距离：

| 训练记录 | 标签 | 到 (95, 35) 的距离 |
|---|---|---|
| (100, 40) | No (−) | $\sqrt{5^2+5^2}=\sqrt{50}\approx 7.07$ |
| (90, 45) | Yes (+) | $\sqrt{5^2+10^2}=\sqrt{125}\approx 11.18$ |
| (20, 95) | Yes (+) | $\sqrt{75^2+60^2}=\sqrt{9225}\approx 96.05$ |

最近的是 (100, 40)，标签 No，所以 1-NN 预测 **No**。

### k-最近邻分类器 { #s56 }

![L07 Slide 56](../assets/slides/L07/s056.jpg){ .slide loading=lazy }

**k-最近邻分类器 (k-Nearest Neighbor Classifier)**：

- **Step 1**：找离新点最近的 $k$ 个邻居 (Find k nearest neighbors)。
- **Step 2**：取这些邻居标签的**多数 (majority)** 作为预测。

图中红点周围最近的几个点大多是 −，所以预测 No。用 $k$ 个邻居投票，可以减少单个噪声点的影响。

### ✍️ 练习 · 2026 HW2 Q5(a) · 3-最近邻预测 { #HW26-2-Q5a }

<span class="src src-hw26">2026 HW2 Q5(a)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Q5 [20 Marks]

    Consider the following table with three attributes where "No. of Computers" and "No. of Mobile Devices" are input attributes and "Buy_Norton360" is the target attribute. Each tuple corresponds to a customer.

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | No |
    | 0 | 2 | No |
    | 4 | 2 | Yes |
    | 2 | 4 | Yes |

    (a) Suppose that there is a new customer with "No. of Computers" = 1 and "No. of Mobile Devices" = 0. Please predict whether this customer will buy Norton360 or not by a 3-nearest neighbor classifier. You just need to write down the answer without any explanation.

??? success "分步解析与答案"
    3-NN 分两步：找离新点最近的 3 条训练记录，再取它们标签的多数。距离用欧氏距离。

    **Step 1：新点 (1, 0) 到 4 条记录的距离。**

    | 记录 | 标签 | 距离 |
    |---|---|---|
    | (2, 0) | No | $\sqrt{(2-1)^2+(0-0)^2}=1$ |
    | (0, 2) | No | $\sqrt{(0-1)^2+(2-0)^2}=\sqrt{5}\approx 2.236$ |
    | (4, 2) | Yes | $\sqrt{(4-1)^2+(2-0)^2}=\sqrt{13}\approx 3.606$ |
    | (2, 4) | Yes | $\sqrt{(2-1)^2+(4-0)^2}=\sqrt{17}\approx 4.123$ |

    **Step 2：取最近的 3 个。** (2, 0)、(0, 2)、(4, 2)，标签是 No、No、Yes。

    **Step 3：多数投票。** No 2 票，Yes 1 票，预测 No。

    **最终答案（官方）**：**No. This new customer will not buy Norton360.**

## 本章知识点速查 { #summary }

| 名称 | 公式 / 步骤 |
|---|---|
| ID3 | $I(P)=-\sum_i p_i\log_2 p_i$，$\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$，$\text{Gain}=\text{Info}(T)-\text{Info}(A,T)$ |
| C4.5 | ID3 Gain ÷ $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ |
| CART | $I(P)=1-\sum_j p_j^2$，Gain = Gini 减少量 |
| 决策树 | 先查终止条件（满足 → 叶子标多数类），否则选 Gain 最大的属性分裂 |
| 朴素贝叶斯 | $\arg\max_C P(C)\prod_i P(x_i\mid C)$ |
| 条件独立 | $P(X\mid Y,Z)=P(X\mid Z)\Rightarrow P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ |
| 信念网络 | 给定父节点，与非后代条件独立 |
| k-NN | 算距离 → 取最近 $k$ 个 → 多数投票 |
