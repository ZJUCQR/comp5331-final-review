# L08 · 分类 (Classification)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q4(b)](../papers/final-2019.md#q4b) · [2019 Q7(b)](../papers/final-2019.md#q7b) · [2019 Q9(a)](../papers/final-2019.md#q9a) · [2020 Q2(a) Version A](../papers/final-2020.md#q2-va) · [2020 Q2(c) Version B](../papers/final-2020.md#q2-vb) · [2020 Q7(a) Version A](../papers/final-2020.md#q7-va) · [2020 Q7(a) Version B](../papers/final-2020.md#q7-vb) · [2020 Q7(b)](../papers/final-2020.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 本章导学 { #intro }

分类 (classification)：从带已知**类标签 (class label)** 的训练记录（若干**属性 (attribute)** + 标签）学出一个**模型 (model)**，再预测只知道属性的新记录的标签，属于**有监督学习 (supervised learning)**（聚类没有标签，是无监督）。决策树和朴素贝叶斯部分都用同一张 8 行表：

| # | Race | Income | Child | Insurance（类标签） |
|---|---|---|---|---|
| 1 | black | high | no | yes |
| 2 | white | high | yes | yes |
| 3 | white | low | yes | yes |
| 4 | white | low | yes | yes |
| 5 | black | low | no | no |
| 6 | black | low | no | no |
| 7 | black | low | no | no |
| 8 | white | low | no | no |

新人 (Race=white, Income=high, Child=no) 会不会买保险？决策树和朴素贝叶斯的结论都是 **yes**。

**常考**：CART / C4.5 手工建树（2020 Final Q2、2026 HW2 Q3、历年 HW2 Q7）；ID3 与 CART 排序不一定一致的反例（2019 Final Q9a）；读树预测（2019 Final Q3b 三棵树投票）；BBN 推断 + 缺点（2020 Final Q7、2026 HW2 Q4）；k-NN（2019 Final Q4b、2026 HW2 Q5a）；信息增益在 L14 Hoeffding Tree 再考（2019 Final Q7b、2022 Final Q8b）。

| | 决策树 | 朴素贝叶斯 | 贝叶斯信念网络 | k-NN |
|---|---|---|---|---|
| 学到的"模型" | 一棵 if-then 树 | 先验 $P(C)$ + 每个属性的 $P(x_i\mid C)$ | 有向无环图 + 每个节点的条件概率表 | 没有模型，存下全部训练数据 |
| 怎么预测 | 从根走到叶子，取叶子里的多数类 | 选后验概率最大的类 | 用概率规则算后验，选大的 | 找最近的 $k$ 个邻居投票 |
| 关键公式 | 熵、Gain、SplitInfo、Gini | 贝叶斯公式 + 条件独立假设 | 条件独立性质 + 全概率公式 + 贝叶斯公式 | 距离 |
| 典型考法 | 手工建树、比较三种度量 | 手算后验 | 手算后验、说缺点 | 算距离、投票 |

---

## 分类问题入门 { #sec-1-classification-intro }

### 什么是分类：用一棵决策树预测 { #s2 }

![L08 Slide 2](../assets/slides/L08/s002.jpg){ .slide loading=lazy }

新人 (Race=white, Income=high, Child=no, Insurance=**?**)，用**决策树 (decision tree)** 预测：

```text
                 root
          child=yes / \ child=no
                   /   \
   [100% Yes, 0% No]    ( )
                 Income=high / \ Income=low
                            /   \
          [100% Yes, 0% No]       [0% Yes, 100% No]
```

- **根节点 (root)** 问 child；**内部节点 (internal node)** 问 Income；**叶子节点 (leaf node)** 给出各类比例。
- **预测**：从根往下走：child=no → Income=high → 叶子 100% Yes，**预测 Insurance = Yes**。叶子上的百分比 = 训练时落到该叶子的记录中各类的比例，预测取**多数类**。

等价的 if-then 规则：

- IF child = yes THEN Insurance = yes
- IF child = no AND Income = high THEN Insurance = yes
- IF child = no AND Income = low THEN Insurance = no

树里**没有用到 Race**：建树只挑最有用的属性。

!!! tip "考点"
    给一棵（或几棵）决策树，让你预测新记录的类别，例如 2019 Final Q3b 给三棵树、用多数投票预测。做法就是从根走到叶，答题时写出路径：*"Since Child = no, we go to the right branch; since Income = high, we reach the leaf with 100% Yes. Thus, we predict Insurance = Yes."*

### 训练集 → 决策树 → 预测测试数据 { #s3 }

![L08 Slide 3](../assets/slides/L08/s003.jpg){ .slide loading=lazy }

分类分两步：

| 步骤 | 输入 | 输出 |
|---|---|---|
| ① 训练 / 建模 (training) | 训练集：属性 + **已知**标签 | 一个模型（这里是决策树） |
| ② 预测 / 测试 (prediction) | 新记录：只有属性，标签**未知** | 预测出的标签 |

核对：child=yes 的记录 2、3、4 全 yes；child=no 且 high 只有记录 1（yes）；child=no 且 low 的 5–8 全 no。这棵树在训练集上 8 条全对。

!!! note "前置知识：分类里的基本名词"
    **记录 / 元组 (record / tuple)** = 表里一行；**属性 (attribute)** = 一列（用来预测的叫**输入属性 (input attribute)**）；**类标签 / 目标属性 (class label / target attribute)** = 要预测的列（这里是 Insurance），每个取值叫一个**类 (class)**；**训练集 (training set)** = 标签已知、用来建模的记录；**测试集 (test set)** = 本课件里指标签未知、要预测的新记录。

!!! tip "考点"
    简答题可能问 "What is classification?"，标准答法：*"Classification is a supervised learning task. Given a training set in which each record has some attributes and a known class label, we build a model (e.g., a decision tree). Then we use the model to predict the class label of new records whose labels are unknown."*

!!! quote "2026 课上老师补充（9 Oct）"
    全班调查例子：输入属性 (input attribute) 是是否使用 WhatsApp、QQ、WeChat 等，目标属性 (goal / target attribute) 是是否来自内地；前 9 行是训练数据，新同学是要预测的新数据。从训练数据读出规则：if QQ = No，then Mainland China = No，conf = 100%；if QQ = Yes，只有 50%。conf 与 L02 关联规则的 confidence 同义：满足 if 部分的记录中满足 then 部分的比例。

### 分类与聚类的异同 (Same/Difference) { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

**相同点**：都按属性值把相似的记录分到若干组（分类叫"类"，聚类叫"簇"）。

**不同点**

| | 分类 (Classification) | 聚类 (Clustering) |
|---|---|---|
| 学习类型 | 有监督 (supervised) | 无监督 (unsupervised) |
| 训练数据有没有标签 | 有，每条记录都有类标签 | 没有标签 |
| 组是否事先定义 | 类别事先给定（如 yes / no） | 簇事先不知道，由算法发现 |
| 目标 | 学一个模型，**预测新记录**的类别 | 把**现有记录**分组，使组内相似、组间不相似 |
| 本课程中的例子 | 决策树、贝叶斯、k-NN、SVM、神经网络 | k-means、层次聚类、DBSCAN 等（L04–L05） |

!!! tip "考点"
    简答题标准答法（English）：

    *Similarity: both classification and clustering group records into groups according to their attribute values.*

    *Difference: classification is supervised. The training records have class labels, the classes are predefined, and the goal is to predict the class label of a new record. Clustering is unsupervised. There are no class labels, the clusters are not known in advance, and the goal is to group similar records together so that records in the same cluster are similar and records in different clusters are dissimilar.*

!!! quote "2026 课上老师补充（9 Oct）"
    - Similarity: do data analysis
    - Clustering: We do not have this "explicit" target attr.
    - Classification: We have an "explicit" target attr.

---

## 决策树（一）：ID3 与熵 { #sec-1-decision-tree-id3 }

### 三种决策树算法：ID3、C4.5、CART { #s8 }

![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }

| 算法 | 名字含义 | 选分裂属性时用的"不纯度度量 (impurity measurement)" |
|---|---|---|
| **ID3** | **I**terative **D**ichotomiser（迭代二分器） | 信息增益（基于熵） |
| **C4.5** | **C**lassification 的 C | 信息增益 ÷ SplitInfo（增益率） |
| **CART** | **C**lassification **A**nd **R**egression **T**rees（分类与回归树） | Gini 指数 |

**共同骨架**：**自顶向下、贪心 (greedy)、递归**地建树：在当前节点把每个候选属性"试分"一次、用某个度量打分，选最好的属性分裂；对每个子节点重复，直到满足终止条件。**三者唯一的区别是打分公式。**

### 熵的引例：32 个等可能结果需要 5 比特 { #s9 }

![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

32 个结果**均匀分布**（每个概率 $\frac{1}{32}$），要区分它们用 **5 位比特串**就够：$2^5=32$。**熵 = 平均要用多少比特才能说清结果是哪一个**：

$$
I(P)=-\sum_{i=1}^{32}\frac{1}{32}\log_2\frac{1}{32}=-32\times\frac{1}{32}\times(-5)=5
$$

结果越多、越均匀，越难猜，熵越大。

!!! note "前置知识：以 2 为底的对数"
    - 常用值：$\log_2 1=0$，$\log_2 2=1$，$\log_2 4=2$，$\log_2 8=3$；$\log_2\frac{1}{2}=-1$，$\log_2\frac{1}{4}=-2$；$\log_2 3\approx 1.5850$，$\log_2 5\approx 2.3219$。
    - 运算律：$\log_2(ab)=\log_2 a+\log_2 b$，$\log_2\frac{a}{b}=\log_2 a-\log_2 b$，所以 $-\log_2 p=\log_2\frac{1}{p}$。
    - 计算器上没有 $\log_2$ 键时用换底公式：$\log_2 x=\frac{\ln x}{\ln 2}=\frac{\log_{10}x}{\log_{10}2}$。例如 $\log_2 3=\frac{\ln 3}{\ln 2}=\frac{1.0986}{0.6931}\approx 1.5850$。

### 熵的定义 { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

**熵 (Entropy)**：概率分布 $P=(p_1,p_2,\dots,p_n)$ 的信息量，衡量一个节点有多 informative（多纯）：

$$
I(P)=-\left(p_1\log p_1+p_2\log p_2+\cdots+p_n\log p_n\right)=-\sum_{i=1}^{n}p_i\log_2 p_i
$$

**所有对数以 2 为底**。决策树里 $P$ 是节点中**各类的比例**，例如根节点 4 yes、4 no，$P=(0.5,0.5)$。

!!! note "前置知识：0 log 0 = 0 与取值范围"
    - 约定 $0\log 0=0$（当 $p\to 0$ 时 $p\log_2 p\to 0$）：概率为 0 的类对熵没有贡献。
    - 范围：$0\le I(P)\le\log_2 n$。所有概率集中在一个类上时取 0（最纯）；均匀分布时取 $\log_2 n$（最乱）。两个类时最大值是 $\log_2 2=1$。

!!! warning "易错点"
    - 对数**必须以 2 为底**；L14 Hoeffding bound 里的 $\ln$ 是自然对数，不能混用（2019 Final Q7b 题干特意强调过）。
    - 公式前面的负号不能丢；算出负的熵一定是算错了。

### 熵的三个例子：越小越"有信息" { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

1. $P=(0.5,0.5)$：

    $$
    I(P)=-(0.5\log_2 0.5+0.5\log_2 0.5)=-(0.5\times(-1)+0.5\times(-1))=1
    $$

2. $P=(0.67,0.33)$，它其实是 $(\frac{2}{3},\frac{1}{3})$ 的近似：

    $$
    I(P)=\frac{2}{3}\log_2\frac{3}{2}+\frac{1}{3}\log_2 3=\frac{2}{3}\times 0.5850+\frac{1}{3}\times 1.5850=0.3900+0.5283=0.9183\approx 0.92
    $$

3. $P=(1,0)$：$I(P)=-(1\times\log_2 1+0\log 0)=-(0+0)=0$。

**结论**：*"The smaller the entropy, the more informative we have."* 熵衡量**不确定性 / 不纯度 (impurity)**：$(1,0)$ 熵为 0，完全确定；$(0.5,0.5)$ 熵为 1，最不确定（"熵大 = 信息多"是错的说法）。

**两类时熵随比例变化**（记住几个值）：

| 少数类比例 $p$ | 0 | 0.1 | 0.2 | 0.25 | 1/3 | 0.5 |
|---|---|---|---|---|---|---|
| $I(p,1-p)$ | 0 | 0.4690 | 0.7219 | 0.8113 | 0.9183 | 1 |

决策树分裂节点时，要选让子节点**熵尽量小、尽量纯**的属性。

### 根节点：Info(T) 与属性 Race 的信息增益 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

在整张训练表 $T$（8 条记录）上算用 Race 分裂根节点的信息增益。

**Step 1：根节点的熵。** yes 4 条（1–4）、no 4 条（5–8）：

$$
\text{Info}(T)=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=1
$$

**Step 2：按 Race 把 $T$ 分成两份，各算熵。**

| 子集 | 包含的记录 | Insurance yes | Insurance no | 分布 | 熵 |
|---|---|---|---|---|---|
| $T_{\text{black}}$ | 1, 5, 6, 7 | 1（记录 1） | 3 | $(\frac{1}{4},\frac{3}{4})$ | 0.8113 |
| $T_{\text{white}}$ | 2, 3, 4, 8 | 3 | 1（记录 8） | $(\frac{3}{4},\frac{1}{4})$ | 0.8113 |

$$
\begin{aligned}
\text{Info}(T_{\text{black}})&=-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{4}\log_2\frac{1}{4}=\frac{3}{4}\log_2\frac{4}{3}+\frac{1}{4}\log_2 4\\
&=0.75\times 0.4150+0.25\times 2=0.3113+0.5=0.8113
\end{aligned}
$$

**Step 3：按子集大小加权平均**（权重 = 子集记录数 / 当前节点记录数，这里都是 $\frac{4}{8}$）：

$$
\text{Info}(\text{Race},T)=\frac{1}{2}\times 0.8113+\frac{1}{2}\times 0.8113=0.8113
$$

**Step 4：信息增益 = 分裂前的熵 − 分裂后的期望熵。**

$$
\text{Gain}(\text{Race},T)=\text{Info}(T)-\text{Info}(\text{Race},T)=1-0.8113=0.1887
$$

**一般公式**（属性 $A$ 的取值为 $v$，$T_v$ 是 $T$ 中 $A=v$ 的记录，$\lvert T_v\rvert$ 是其记录数）：

$$
\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\,\text{Info}(T_v),\qquad \text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)
$$

### 属性 Income 的信息增益 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

$\text{Info}(T)=1$ 不变，按 Income 分裂（权重 high $\frac{2}{8}$、low $\frac{6}{8}$）：

| 子集 | 包含的记录 | yes | no | 分布 | 熵 |
|---|---|---|---|---|---|
| $T_{\text{high}}$ | 1, 2 | 2 | 0 | $(1,0)$ | 0 |
| $T_{\text{low}}$ | 3, 4, 5, 6, 7, 8 | 2（记录 3、4） | 4 | $(\frac{1}{3},\frac{2}{3})$ | 0.9183 |

$$
\begin{aligned}
\text{Info}(T_{\text{high}})&=-1\log_2 1-0\log 0=0\\
\text{Info}(T_{\text{low}})&=-\frac{1}{3}\log_2\frac{1}{3}-\frac{2}{3}\log_2\frac{2}{3}=\frac{1}{3}\times 1.5850+\frac{2}{3}\times 0.5850=0.5283+0.3900=0.9183\\
\text{Info}(\text{Income},T)&=\frac{2}{8}\times 0+\frac{6}{8}\times 0.9183=\frac{3}{4}\times 0.9183=0.6887\\
\text{Gain}(\text{Income},T)&=1-0.6887=0.3113
\end{aligned}
$$

Income 比 Race 好，因为它分出了一个完全纯的子集 $T_{\text{high}}$。

### 属性 Child 增益最大 → 用 Child 分裂根节点 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

| 子集 | 包含的记录 | yes | no | 分布 | 熵 |
|---|---|---|---|---|---|
| $T_{\text{yes}}$ | 2, 3, 4 | 3 | 0 | $(1,0)$ | 0 |
| $T_{\text{no}}$ | 1, 5, 6, 7, 8 | 1（记录 1） | 4 | $(\frac{1}{5},\frac{4}{5})$ | 0.7219 |

$$
\begin{aligned}
\text{Info}(T_{\text{no}})&=-\frac{1}{5}\log_2\frac{1}{5}-\frac{4}{5}\log_2\frac{4}{5}=\frac{1}{5}\log_2 5+\frac{4}{5}\log_2\frac{5}{4}\\
&=0.2\times 2.3219+0.8\times 0.3219=0.4644+0.2575=0.7219\\
\text{Info}(\text{Child},T)&=\frac{3}{8}\times 0+\frac{5}{8}\times 0.7219=0.4512\\
\text{Gain}(\text{Child},T)&=1-0.4512=0.5488
\end{aligned}
$$

**比较三个属性**：

| 属性 | Gain |
|---|---|
| Race | 0.1887 |
| Income | 0.3113 |
| **Child** | **0.5488**（最大） |

**根节点按 Child 分裂**：child=yes 分支 {2, 3, 4} 3 Yes 0 No，已纯，成为叶子；child=no 分支 {1, 5, 6, 7, 8} 1 Yes 4 No，不纯，**继续分裂**，在剩下的属性 Race、Income 中再选（Child 在这条路径上已用过）。

!!! tip "考点"
    手工建树题的标准写法：每个节点先写 Info(T)，再对每个候选属性写出每个子集的 Info、加权的 Info(A, T) 和 Gain(A, T)，最后写一句 *"Since Gain(Child, T) is the largest, we choose attribute Child for splitting."*（ID3 中 Gain 最大的属性被选来分裂。）

!!! warning "易错点"
    - 权重是**子集记录数 / 当前节点记录数**，不是 ½ 平均。Child 的权重是 $\frac{3}{8}$ 和 $\frac{5}{8}$。
    - 数 yes / no 时要按**行**核对，不要只看一列。例如记录 1 是 child=no 但 Insurance=yes，它让 $T_{\text{no}}$ 不纯。

### 第二层（child=no 分支）：Race 的增益 { #s15 }

![L08 Slide 15](../assets/slides/L08/s015.jpg){ .slide loading=lazy }

只看 child=no 节点，**$T$ 重新定义为这个节点里的 5 条记录 {1, 5, 6, 7, 8}**（1 yes、4 no）：

$$
\text{Info}(T)=-\frac{1}{5}\log_2\frac{1}{5}-\frac{4}{5}\log_2\frac{4}{5}=0.7219
$$

**按 Race 分：**

| 子集 | 包含的记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{black}}$ | 1, 5, 6, 7 | 1 | 3 | $-\frac{1}{4}\log_2\frac{1}{4}-\frac{3}{4}\log_2\frac{3}{4}=0.8113$ |
| $T_{\text{white}}$ | 8 | 0 | 1 | $-0\log 0-1\log_2 1=0$ |

$$
\begin{aligned}
\text{Info}(\text{Race},T)&=\frac{4}{5}\times 0.8113+\frac{1}{5}\times 0=0.6490\\
\text{Gain}(\text{Race},T)&=0.7219-0.6490=0.0729
\end{aligned}
$$

!!! warning "易错点"
    到了第二层，$\text{Info}(T)$ 要用**当前节点**的类分布重算（这里是 0.7219，不再是 1），权重的分母也变成当前节点的记录数 5。直接沿用根节点的 $\text{Info}(T)=1$ 是常见错误。

### 第二层：Income 增益最大 → 按 Income 分裂 { #s16 }
<span id="s17"></span>

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }
    ![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

同一节点（$T=\{1,5,6,7,8\}$，$\text{Info}(T)=0.7219$）算 Income：

| 子集 | 包含的记录 | yes | no | 熵 |
|---|---|---|---|---|
| $T_{\text{high}}$ | 1 | 1 | 0 | $-1\log_2 1-0\log 0=0$ |
| $T_{\text{low}}$ | 5, 6, 7, 8 | 0 | 4 | $-0\log 0-1\log_2 1=0$ |

$$
\begin{aligned}
\text{Info}(\text{Income},T)&=\frac{1}{5}\times 0+\frac{4}{5}\times 0=0\\
\text{Gain}(\text{Income},T)&=0.7219-0=0.7219
\end{aligned}
$$

Gain(Race, T) = 0.0729，Gain(Income, T) = **0.7219**。Income 的增益等于 $\text{Info}(T)$ 本身，已是**最大值**（两个子集都纯），按 Income 分裂：Income=high → {1}，100% Yes；Income=low → {5, 6, 7, 8}，100% No。全部成为叶子，建树结束。（不算 Child：该节点 Child 全是 no，Gain = 0。）

!!! abstract "ID3 在这张表上的完整计算"
    | 节点 | 记录 | Info(T) | Gain(Race) | Gain(Income) | Gain(Child) | 选择 |
    |---|---|---|---|---|---|---|
    | 根 | 1–8 | 1 | 0.1887 | 0.3113 | **0.5488** | Child |
    | child=no | 1, 5, 6, 7, 8 | 0.7219 | 0.0729 | **0.7219** | —（已用） | Income |
    | child=yes | 2, 3, 4 | 0 | — | — | — | 纯，叶子（Yes） |

### 最终的决策树与新样本的预测 { #s18 }

![L08 Slide 18](../assets/slides/L08/s018.jpg){ .slide loading=lazy }

新人 (Race=white, Income=high, Child=no)：child=no → Income=high → 叶子 100% Yes，**预测 Insurance = yes**。Race 在两层都输了，所以没出现在树里。

注意：这个叶子里只有 1 条训练记录。树长得太细会把训练数据里的偶然现象当成规律，即**过拟合 (overfitting)**；终止条件用来限制这一点。

### 什么时候停止分裂：终止条件 { #s19 }

![L08 Slide 19](../assets/slides/L08/s019.jpg){ .slide loading=lazy }

**Termination Criteria**（考题会给定）：

- **height of the tree**：规定最大深度；
- **accuracy of each node**：节点里多数类占比足够高（例如 ≥ 80%）就不再分。

自然终止：节点已**纯**；没有可用属性；节点里没有记录。停下的节点成为叶子，用**多数类 (majority class)** 预测。

**ID3 完整流程**（C4.5、CART 只换第 2 步的打分公式）：

```text
BuildTree(node with record set T, candidate attributes S):
  1. If a termination criterion holds (T is pure, S is empty,
     depth limit reached, majority class >= threshold, |T| <= m, ...):
        make node a leaf labelled with the majority class of T; return
  2. For each attribute A in S: compute Gain(A, T)
  3. Choose A* with the largest Gain
  4. For each value v of A*:
        create child node with T_v = {records in T with A* = v}
        BuildTree(child, S - {A*})
```

!!! tip "考点"
    考题一定会**给定终止条件**，必须严格按照题目执行。例如：

    - 2026 HW2 Q3 / 2020 Final Q2："whenever a node contains at most 3 records, we stop"（节点记录数 ≤ 3 就停）；
    - 历年 HW2 Q7："a node containing at least 80% records with the same label, or a node containing at most 2 records"。

    做题前先检查当前节点是否满足终止条件，满足就直接写成叶子（标多数类和百分比），不要再算 Gain。

!!! warning "易错点"
    - 根节点如果已满足终止条件（例如题目规定 "at most 3 records" 而根只有 3 条），整棵树就只有一个叶子。
    - 不纯的叶子按**多数类**预测。如果正好一半一半，要说明如何处理（题目通常会避开这种情况）。

---

## 决策树（二）：C4.5 与增益率 { #sec-1-c45-gain-ratio }

### C4.5：用 SplitInfo 惩罚多值属性 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

- **ID3**：$\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$
- **C4.5**：

$$
\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)},\qquad \text{SplitInfo}(A)=-\sum_{v\in A}p(v)\log_2 p(v)
$$

其中 $v$ 取遍属性 $A$ 的所有取值，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ 是当前节点里 $A=v$ 的记录所占比例。

**SplitInfo** = 属性 $A$ 的**取值分布**的熵（不是类标签的分布）。取值越多、分得越均匀，SplitInfo 越大。

**为什么除以 SplitInfo**：ID3 的信息增益**偏爱取值多的属性**。例：加一列"客户编号 ID"（8 条记录 8 个不同值），每个子集只有 1 条记录、必然纯，$\text{Info}(\text{ID},T)=0$，ID3 的 $\text{Gain}(\text{ID},T)=1-0=1$ 最大；但新客户的 ID 在树里找不到分支（严重过拟合）。

C4.5 除以 $\text{SplitInfo}(\text{ID})=-8\times\frac{1}{8}\log_2\frac{1}{8}=\log_2 8=3$，增益率只有 $\frac{1}{3}\approx 0.333$，比 Child 的 0.5750 还小，ID 就不会被选中了。

!!! note "课件的记号"
    课件在 C4.5 里仍把这个比值叫 "Gain(A, T)"（文献叫**增益率 (gain ratio)**）；考题写 "Gain(Child, T) in C4.5" 时就算这个比值。

!!! tip "考点"
    2026 HW2 Q3(b) 原题："What is the difference between the C4.5 decision tree and the ID3 decision tree? Why is there a difference?" 官方答案要点：

    *Difference: the definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo.*

    *Reason: in ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.*

!!! warning "易错点"
    - SplitInfo 用的是**属性取值的比例**（如 high 占 2/8、low 占 6/8），不是 yes / no 的比例。
    - 某属性在当前节点只有一个取值时 SplitInfo = 0，比值无定义；这种属性不能分裂节点，直接排除。

### C4.5 例子：属性 Race { #s22 }

![L08 Slide 22](../assets/slides/L08/s022.jpg){ .slide loading=lazy }

根节点用 C4.5 算 Race（Info 部分同 ID3）：

$$
\text{Info}(T)=1,\quad \text{Info}(T_{\text{black}})=\text{Info}(T_{\text{white}})=0.8113,\quad \text{Info}(\text{Race},T)=0.8113
$$

Race 有 black 4 条、white 4 条：

$$
\text{SplitInfo}(\text{Race})=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=1
$$

$$
\text{Gain}(\text{Race},T)=\frac{\text{Info}(T)-\text{Info}(\text{Race},T)}{\text{SplitInfo}(\text{Race})}=\frac{1-0.8113}{1}=0.1887
$$

SplitInfo 恰好是 1，C4.5 的值和 ID3 一样。

### C4.5 例子：Income（以及留空的 Child） { #s23 }

![L08 Slide 23](../assets/slides/L08/s023.jpg){ .slide loading=lazy }

$\text{Info}(\text{Income},T)=0.6887$，Income 有 high 2 条、low 6 条：

$$
\text{SplitInfo}(\text{Income})=-\frac{2}{8}\log_2\frac{2}{8}-\frac{6}{8}\log_2\frac{6}{8}=0.25\times 2+0.75\times 0.4150=0.8113
$$

$$
\text{Gain}(\text{Income},T)=\frac{1-0.6887}{0.8113}=\frac{0.3113}{0.8113}=0.3837
$$

**补全 Child**（课件留空；EX05 Q1(a) 官方答案 0.5750）：Child 有 yes 3 条、no 5 条，$\text{Info}(\text{Child},T)=0.4512$。

$$
\begin{aligned}
\text{SplitInfo}(\text{Child})&=-\frac{3}{8}\log_2\frac{3}{8}-\frac{5}{8}\log_2\frac{5}{8}=0.375\times 1.4150+0.625\times 0.6781=0.5306+0.4238=0.9544\\
\text{Gain}(\text{Child},T)&=\frac{1-0.4512}{0.9544}=\frac{0.5488}{0.9544}=0.5750
\end{aligned}
$$

C4.5 在根节点也选 **Child**（0.5750 > 0.3837 > 0.1887）。第二层 child=no 节点 $T=\{1,5,6,7,8\}$：

| 属性 | ID3 Gain | 取值分布 | SplitInfo | C4.5 Gain |
|---|---|---|---|---|
| Race | 0.0729 | black 4、white 1 | $H(\frac{4}{5},\frac{1}{5})=0.7219$ | $0.0729/0.7219=0.1010$ |
| Income | 0.7219 | high 1、low 4 | $H(\frac{1}{5},\frac{4}{5})=0.7219$ | $0.7219/0.7219=1$ |

选 Income，得到和 ID3 **完全相同的树**。

!!! warning "易错点"
    - C4.5 的值**可能比 ID3 的还大**（Income：0.3837 > 0.3113），因为 SplitInfo 可以小于 1。"惩罚"是相对的：取值越多、越均匀的属性，被除的数越大。
    - 别忘了除以 SplitInfo。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(a) · C4.5 下的 Gain(Child, T) { #EX26-9Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(a)（9 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[根节点：Info(T) 与属性 Race 的信息增益](#s12)、[属性 Child 增益最大 → 用 Child 分裂根节点](#s14)、[C4.5：用 SplitInfo 惩罚多值属性](#s21)、[C4.5 例子：Income（以及留空的 Child）](#s23)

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
    **思路**：C4.5 的 "Gain" 是**增益率**：先按 ID3 算信息增益 $\text{Info}(T)-\text{Info}(A,T)$，再除以 $\text{SplitInfo}(A)$（[C4.5：用 SplitInfo 惩罚多值属性](#s21)）。所有 log 都以 2 为底，约定 $0\log 0=0$。

    **Step 0：分组。** Child = yes 的记录有 3 条（第 2、3、4 条），Insurance 全是 yes；Child = no 的记录有 5 条（第 1、5、6、7、8 条），其中 1 条 yes（第 1 条）、4 条 no。整张表 4 yes、4 no。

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

    **Step 3：加权平均（权重 = 组大小 / 8）。**

    $$
    \text{Info}(\text{Child},T)=\tfrac{3}{8}\,\text{Info}(T_{\text{yes}})+\tfrac{5}{8}\,\text{Info}(T_{\text{no}})=0+0.625\times 0.7219=0.4512
    $$

    **Step 4：SplitInfo（看的是 Child 取值的比例 3/8、5/8，不看 yes/no）。**

    $$
    \text{SplitInfo}(\text{Child})=-\tfrac{3}{8}\log\tfrac{3}{8}-\tfrac{5}{8}\log\tfrac{5}{8}=0.375\times 1.4150+0.625\times 0.6781=0.5306+0.4238=0.9544
    $$

    **Step 5：增益率。**

    $$
    \text{Gain}(\text{Child},T)=\frac{\text{Info}(T)-\text{Info}(\text{Child},T)}{\text{SplitInfo}(\text{Child})}=\frac{1-0.4512}{0.9544}=\frac{0.5488}{0.9544}=0.5750
    $$

    **最终答案**：C4.5 下 $\text{Gain}(\text{Child},T)=0.5750$。它比 Race（0.1887）和 Income（0.3837）都大（[C4.5 例子：属性 Race](#s22)、[C4.5 例子：Income（以及留空的 Child）](#s23)），所以 C4.5 在根节点也选 Child。

    **考场标准答法（English）**：*Info(T) = 1. Info(T_yes) = 0, Info(T_no) = −1/5 log 1/5 − 4/5 log 4/5 = 0.7219. Info(Child, T) = 3/8 × 0 + 5/8 × 0.7219 = 0.4512. SplitInfo(Child) = −3/8 log 3/8 − 5/8 log 5/8 = 0.9544. Gain(Child, T) = (1 − 0.4512) / 0.9544 = 0.5750.*

!!! warning "易错点"
    - 不除 SplitInfo 得到的是 ID3 的 0.5488；SplitInfo 用**属性取值**的比例（3/8、5/8），误用类标签比例（4/8、4/8）会算出 1，答案同样错成 0.5488。

## 决策树（三）：CART 与 Gini 指数 { #sec-1-cart-gini }

### CART 的不纯度度量：Gini { #s25 }

![L08 Slide 25](../assets/slides/L08/s025.jpg){ .slide loading=lazy }

CART 的不纯度度量 (Impurity Measurement) 是 **Gini（基尼指数）**：

$$
I(P)=1-\sum_{j}p_j^2
$$

$p_j$ 是节点里第 $j$ 类所占的比例。其余步骤和 ID3 完全相同：先算 $I(T)$，再算按属性分裂后各子集 Gini 的**加权平均**，两者之差就是 Gain，选 Gain 最大的属性。

**几个值**

| 分布 | Gini | 对比：熵 |
|---|---|---|
| $(1,0)$ | $1-1^2-0^2=0$ | 0 |
| $(\frac{3}{4},\frac{1}{4})$ | $1-\frac{9}{16}-\frac{1}{16}=\frac{6}{16}=0.375$ | 0.8113 |
| $(\frac{1}{2},\frac{1}{2})$ | $1-\frac{1}{4}-\frac{1}{4}=0.5$ | 1 |

- 范围：$0\le I(P)\le 1-\frac{1}{n}$。两类时最大值是 0.5（熵是 1）。
- 和熵一样：越纯越接近 0，越均匀越大；Gini 只做平方，不用算对数。

**直观意义**：从节点里**有放回地随机抽两条记录**，两条类别相同的概率是 $\sum_j p_j^2$，所以 Gini $=1-\sum_j p_j^2$ 是"抽到的两条**类别不同**的概率"。*If P is smaller, we have more information.*

!!! note "课件的记号"
    课件和官方解答仍用 "Info(T)" 写 Gini 值、用 "Gain" 写 Gini 的减少量。做题时属性有几个取值就分几叉（标准 CART 只做二叉分裂，本课程例子的属性都是二值的）。

### CART 例子：属性 Race { #s26 }

![L08 Slide 26](../assets/slides/L08/s026.jpg){ .slide loading=lazy }

$$
\begin{aligned}
\text{Info}(T)&=1-\left(\frac{1}{2}\right)^2-\left(\frac{1}{2}\right)^2=\frac{1}{2}\\
\text{Info}(T_{\text{black}})&=1-\left(\frac{3}{4}\right)^2-\left(\frac{1}{4}\right)^2=1-\frac{9}{16}-\frac{1}{16}=0.375\\
\text{Info}(T_{\text{white}})&=1-\left(\frac{3}{4}\right)^2-\left(\frac{1}{4}\right)^2=0.375\\
\text{Info}(\text{Race},T)&=\frac{1}{2}\times 0.375+\frac{1}{2}\times 0.375=0.375\\
\text{Gain}(\text{Race},T)&=\frac{1}{2}-0.375=0.125
\end{aligned}
$$

!!! warning "易错点"
    CART 里根节点的 $\text{Info}(T)=\frac{1}{2}$，**不是 1**。混用熵和 Gini 的数值是最常见的错误。

### CART 例子：Income（以及留空的 Child） { #s27 }

![L08 Slide 27](../assets/slides/L08/s027.jpg){ .slide loading=lazy }

Income：high 组 2 yes 0 no；low 组 2 yes 4 no。

$$
\begin{aligned}
\text{Info}(T_{\text{high}})&=1-1^2-0^2=0\\
\text{Info}(T_{\text{low}})&=1-\left(\frac{1}{3}\right)^2-\left(\frac{2}{3}\right)^2=1-\frac{1}{9}-\frac{4}{9}=\frac{4}{9}=0.444\\
\text{Info}(\text{Income},T)&=\frac{1}{4}\times 0+\frac{3}{4}\times\frac{4}{9}=\frac{1}{3}=0.333\\
\text{Gain}(\text{Income},T)&=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}=0.167
\end{aligned}
$$

（课件此页两处把 Income 误写成 Race：公式应为 $\text{Info}(T)-\text{Info}(\text{Income},T)$，底部结果应为 $\text{Gain}(\text{Income},T)=0.167$；数值本身正确。）

**补全 Child**（EX05 Q1(b) 官方答案 0.3）：child=yes 组 3 yes 0 no；child=no 组 1 yes 4 no。

$$
\begin{aligned}
\text{Info}(T_{\text{yes}})&=1-1^2-0^2=0\\
\text{Info}(T_{\text{no}})&=1-\left(\frac{1}{5}\right)^2-\left(\frac{4}{5}\right)^2=1-\frac{1}{25}-\frac{16}{25}=\frac{8}{25}=0.32\\
\text{Info}(\text{Child},T)&=\frac{3}{8}\times 0+\frac{5}{8}\times 0.32=0.2\\
\text{Gain}(\text{Child},T)&=0.5-0.2=0.3
\end{aligned}
$$

CART 在根节点同样选 **Child**。第二层 child=no 节点 $\text{Info}(T)=0.32$：Race 分组后加权 Gini 是 $\frac{4}{5}\times 0.375+\frac{1}{5}\times 0=0.3$，Gain = 0.02；Income 两组都纯，Gain = 0.32。选 Income，树与 ID3、C4.5 **完全相同**。

**三种算法在根节点的对比**

| 属性 | ID3：Gain | C4.5：Gain / SplitInfo | CART：Gini 减少量 |
|---|---|---|---|
| Race | 0.1887 | 0.1887 | 0.125 |
| Income | 0.3113 | 0.3837 | 0.1667 |
| Child | **0.5488** | **0.5750** | **0.3** |

在这张小表上三种度量的排序一致，但**一般情况下不保证一致**，见下面的考点。

!!! tip "考点"
    - **CART 手工建树**：2020 Final Q2、2026 HW2 Q3、历年 HW2 Q6。每个节点写 Info(T)（Gini）、每个子集的 Gini、加权 Info(A, T)、Gain，选最大的属性，并按题目的终止条件停。
    - **2019 Final Q9a**："Is it always true that if Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?" 答案是 **No**，需要给反例。反例：12 条记录，6 yes 6 no，$\text{Info}(T)=1$（熵）或 $0.5$（Gini）。属性 $A$ 把记录分成两组各 6 条，一组 2 yes 4 no，另一组 4 yes 2 no；属性 $B$ 把记录分成 1 条（no）和 11 条（6 yes 5 no）。
        - ID3：$\text{Gain}(A)=1-0.9183=0.0817$；$\text{Gain}(B)=1-\frac{11}{12}H(\frac{6}{11},\frac{5}{11})=1-\frac{11}{12}\times 0.9940=0.0888$，所以 $B$ 更好。
        - CART：$\text{Gain}(A)=0.5-\frac{4}{9}=0.0556$；$\text{Gain}(B)=0.5-\frac{11}{12}\times\frac{60}{121}=0.5-\frac{5}{11}=0.0455$，所以 $A$ 更好。

        两种度量给出的排序相反。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(b) · CART 下的 Gain(Child, T) { #EX26-14Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(b)（14 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[CART 的不纯度度量：Gini](#s25)、[CART 例子：属性 Race](#s26)、[CART 例子：Income（以及留空的 Child）](#s27)

!!! question "题目（原文）"
    （表格同 [Ex.5 Q1(a)](#EX26-9Oct-1)：Race / Income / Child / Insurance 的 8 条记录。）

    (b) In CART decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

??? success "分步解析与答案"
    **思路**：CART 把熵换成 **Gini 指数** $I(P)=1-\sum_j p_j^2$（[CART 的不纯度度量：Gini](#s25)），课件和官方解答仍然把它写成 "Info"。Gain 就是 Gini 的减少量，**不用**除以 SplitInfo。

    **Step 1：根节点（4 yes、4 no）。**

    $$
    \text{Info}(T)=1-\left(\tfrac{1}{2}\right)^2-\left(\tfrac{1}{2}\right)^2=1-0.25-0.25=\tfrac{1}{2}
    $$

    **Step 2：两个分组。** Child = yes：3 yes、0 no；Child = no：1 yes、4 no。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-1^2-0^2=0\\
    \text{Info}(T_{\text{no}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=1-0.04-0.64=0.32
    \end{aligned}
    $$

    **Step 3：加权平均。**

    $$
    \text{Info}(\text{Child},T)=\tfrac{3}{8}\times\text{Info}(T_{\text{yes}})+\tfrac{5}{8}\times\text{Info}(T_{\text{no}})=0+0.625\times 0.32=0.2
    $$

    **Step 4：Gain。**

    $$
    \text{Gain}(\text{Child},T)=\text{Info}(T)-\text{Info}(\text{Child},T)=\tfrac{1}{2}-0.2=0.3
    $$

    **最终答案**：CART 下 $\text{Gain}(\text{Child},T)=0.3$，大于 Race（0.125）和 Income（0.167），CART 在根节点同样选 Child。

    **考场标准答法（English）**：*Info(T) = 1 − (1/2)² − (1/2)² = 1/2. Info(T_yes) = 1 − 1² − 0² = 0, Info(T_no) = 1 − (1/5)² − (4/5)² = 0.32. Info(Child, T) = 3/8 × 0 + 5/8 × 0.32 = 0.2. Gain(Child, T) = 1/2 − 0.2 = 0.3.*

!!! warning "易错点"
    - CART 根节点 $\text{Info}(T)=\frac{1}{2}$（不是熵的 1）；CART 不除 SplitInfo（除 SplitInfo 的是 C4.5）。

### ✍️ 练习 · 2026 HW2 Q3 · CART 建树、预测与 C4.5 vs ID3 { #HW26-2-Q3 }

<span class="src src-hw26">2026 HW2 Q3</span> <span class="ans ans-official">有官方解答</span> 知识点：[根节点：Info(T) 与属性 Race 的信息增益](#s12)、[什么时候停止分裂：终止条件](#s19)、[C4.5：用 SplitInfo 惩罚多值属性](#s21)、[CART 的不纯度度量：Gini](#s25)、[CART 例子：Income（以及留空的 Child）](#s27)

类似的 CART 建树题还有 [Final 2020 Q2](../papers/final-2020.md#q2)。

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
    **思路**：CART = ID3 的建树流程 + 用 Gini 代替熵（[CART 的不纯度度量：Gini](#s25)–[CART 例子：Income（以及留空的 Child）](#s27)）。每个节点：先查终止条件（记录数 ≤ 3 就停，成为叶子）；不停的话，对每个属性算 $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$（Info 都是 Gini），选 Gain 最大的属性分裂。

    **Step 0：分组统计。**

    | 属性 = 值 | 记录 | Yes | No |
    |---|---|---|---|
    | Income = high | 1, 2, 4 | 3 | 0 |
    | Income = medium | 3, 5, 6, 7, 8 | 1 | 4 |
    | Have_iPhone17 = yes | 1, 3, 5, 6 | 2 | 2 |
    | Have_iPhone17 = no | 2, 4, 7, 8 | 2 | 2 |
    | Have_iPad = yes | 1, 2 | 2 | 0 |
    | Have_iPad = no | 3, 4, 5, 6, 7, 8 | 2 | 4 |

    **(a)(i) Step 1：根节点**（8 条记录 > 3，要分裂；4 yes、4 no）

    $$
    \text{Info}(T)=1-0.5^2-0.5^2=0.5
    $$

    属性 Income：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{high}})&=1-1^2-0^2=0\\
    \text{Info}(T_{\text{medium}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=1-0.04-0.64=0.32\\
    \text{Info}(\text{Income},T)&=\tfrac{3}{8}\,\text{Info}(T_{\text{high}})+\tfrac{5}{8}\,\text{Info}(T_{\text{medium}})=0+0.625\times 0.32=0.2\\
    \text{Gain}(\text{Income},T)&=0.5-0.2=0.3
    \end{aligned}
    $$

    属性 Have_iPhone17（两组都是 2 yes 2 no）：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-0.5^2-0.5^2=0.5,\qquad \text{Info}(T_{\text{no}})=1-0.5^2-0.5^2=0.5\\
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

    比较：0.3 > 0.1667 > 0，**选 Income 分裂根节点**：

    ```text
                         root
                       /      \
           Income=high          Income=medium
              [1,2,4]            [3,5,6,7,8]
             100% Yes             20% Yes
              0   No              80% No
    ```

    **Step 2：检查两个子节点的终止条件。**

    - Income = high：{1, 2, 4} 只有 3 条记录（≤ 3），**停止**，成为叶子（100% Yes）。
    - Income = medium：{3, 5, 6, 7, 8} 有 5 条记录（> 3），**继续分裂**。剩下的候选属性是 Have_iPhone17 和 Have_iPad。

    **Step 3：Income = medium 节点**（1 yes、4 no）

    $$
    \text{Info}(T)=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32
    $$

    属性 Have_iPhone17：yes 组 {3, 5, 6}（1 yes、2 no），no 组 {7, 8}（0 yes、2 no）。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=1-\left(\tfrac{1}{3}\right)^2-\left(\tfrac{2}{3}\right)^2=0.4444\\
    \text{Info}(T_{\text{no}})&=1-1^2-0^2=0\\
    \text{Info}(\text{Have\_iPhone17},T)&=\tfrac{3}{5}\,\text{Info}(T_{\text{yes}})+\tfrac{2}{5}\,\text{Info}(T_{\text{no}})=0.26664\\
    \text{Gain}(\text{Have\_iPhone17},T)&=0.32-0.26664=0.05336
    \end{aligned}
    $$

    属性 Have_iPad：medium 组里 5 条记录的 Have_iPad **全是 no**，所以 yes 组是空集。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{yes}})&=\text{undefined}\ (\text{空集})\\
    \text{Info}(T_{\text{no}})&=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32\\
    \text{Info}(\text{Have\_iPad},T)&=0\times\text{Info}(T_{\text{yes}})+1\times\text{Info}(T_{\text{no}})=0.32\\
    \text{Gain}(\text{Have\_iPad},T)&=0.32-0.32=0
    \end{aligned}
    $$

    空组的权重是 0/5 = 0，"undefined" 不影响结果。

    比较：0.05336 > 0，**选 Have_iPhone17 分裂**。

    **Step 4：检查新子节点。** {3, 5, 6} 有 3 条（≤ 3），停止；{7, 8} 有 2 条，停止。最终的树（官方答案）：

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

    **(a)(ii)** 新客户：Income = medium，Have_iPhone17 = yes，Have_iPad = yes。沿树走：Income = medium → Have_iPhone17 = yes → 叶子 {3, 5, 6}，33% Yes、67% No，多数类是 No。树里没有用到 Have_iPad，所以他的 iPad 信息不影响预测。

    官方答案：**It is likely that he will not buy an iPhone17Duo.**

    **(b)** 官方答案：

    - **Difference**: The definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo.
    - **Reason**: In ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.

    **最终答案**：(a)(i) 根节点按 Income 分裂；Income = medium 节点再按 Have_iPhone17 分裂；三个叶子分别是 [1,2,4] 100% Yes、[3,5,6] 33% Yes、[7,8] 0% Yes。(a)(ii) 预测**不会买 (No)**。(b) 见上。

    **考场标准答法（English）**：*At the root, Gain(Income, T) = 0.3, Gain(Have_iPhone17, T) = 0 and Gain(Have_iPad, T) = 0.1667, so we split on Income. The node Income=high has 3 records, so we stop. For the node Income=medium (5 records), Gain(Have_iPhone17, T) = 0.05336 and Gain(Have_iPad, T) = 0, so we split on Have_iPhone17. Both children contain at most 3 records, so we stop. The new customer follows Income=medium → Have_iPhone17=yes, reaching a leaf with 33% Yes and 67% No, so it is likely that he will not buy an iPhone17Duo.*

!!! warning "易错点"
    - 终止条件"at most 3 records"：{1,2,4} 恰好 3 条，要停；{3,5,6} 也恰好 3 条，也要停。每个节点分裂前都先检查。
    - (ii) 的陷阱：新客户 Have_iPad = yes，而训练集里 iPad = yes 的人全买了，容易被诱导答 Yes。但树在 medium 分支根本不测 Have_iPad，必须沿树走，答案是 **No**。

### ✍️ 练习 · 历年作业 HW2 Q7 · C4.5 建树、泛化讨论与指标比较 { #PHW2-Q7 }

<span class="src src-hwpast">历年作业 HW2 Q7</span> <span class="ans ans-official">有官方解答</span> 知识点：[什么时候停止分裂：终止条件](#s19)、[C4.5：用 SplitInfo 惩罚多值属性](#s21)、[C4.5 例子：属性 Race](#s22)、[C4.5 例子：Income（以及留空的 Child）](#s23)、[CART 例子：Income（以及留空的 Child）](#s27)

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
    **思路**：C4.5 的流程和 ID3 一样，只是每个属性的打分换成"信息增益 ÷ SplitInfo"（[C4.5：用 SplitInfo 惩罚多值属性](#s21)）。本题有**两个**终止条件：节点里同一标签的记录 ≥ 80%，或者节点记录数 ≤ 2。每到一个节点先检查这两条。log 以 2 为底。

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

    （$-\frac{1}{8}\log\frac{1}{8}=\frac{1}{8}\times 3=0.375$；$-\frac{3}{8}\log\frac{3}{8}=0.375\times 1.4150=0.5306$。）

    属性 Age（两组都是 2 yes 2 no）：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{young}})&=\text{Info}(T_{\text{old}})=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{2}\log\tfrac{1}{2}=1\\
    \text{Info}(\text{Age},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{2}\times 1=1\\
    \text{SplitInfo}(\text{Age})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{2}\log\tfrac{1}{2}=1\\
    \text{Gain}(\text{Age},T)&=\frac{1-1}{1}=0
    \end{aligned}
    $$

    属性 Major（三组都是一半一半）：

    $$
    \begin{aligned}
    \text{Info}(T_{\text{CS}})&=\text{Info}(T_{\text{CivilEng}})=\text{Info}(T_{\text{DataSci}})=1\\
    \text{Info}(\text{Major},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{4}\times 1+\tfrac{1}{4}\times 1=1\\
    \text{SplitInfo}(\text{Major})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{4}\log\tfrac{1}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=0.5+0.5+0.5=1.5\\
    \text{Gain}(\text{Major},T)&=\frac{1-1}{1.5}=0
    \end{aligned}
    $$

    **选 NoOfPapers 分裂**（0.4233 最大）：

    ```text
                                  root
                  /                 |                  \
       NoOfPapers=enough    NoOfPapers=many      NoOfPapers=few
             [1]              [2,3,4,6]             [5,7,8]
           100% Yes            75% Yes               0  Yes
             0  No             25% No               100% No
    ```

    **Step 2：检查三个子节点。**

    - enough：[1] 只有 1 条（≤ 2），且 100% yes，**停止**；
    - few：[5,7,8] 100% no（≥ 80%），**停止**；
    - many：[2,3,4,6] 有 4 条，yes 只占 75%（< 80%），**继续分裂**。

    **Step 3：NoOfPapers = many 节点**（3 yes、1 no；剩下的属性是 Age、Major）

    $$
    \text{Info}(T)=-\tfrac{3}{4}\log\tfrac{3}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=0.8113
    $$

    属性 Age：old 组 {3, 4} 全是 yes；young 组 {2, 6} 1 yes 1 no。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{young}})&=1,\qquad \text{Info}(T_{\text{old}})=-1\log 1-0\log 0=0\\
    \text{Info}(\text{Age},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{2}\times 0=0.5\\
    \text{SplitInfo}(\text{Age})&=1\\
    \text{Gain}(\text{Age},T)&=\frac{0.8113-0.5}{1}=0.3113
    \end{aligned}
    $$

    属性 Major：CS 组 {2, 6} 1 yes 1 no；CivilEng 组 {3} yes；DataSci 组 {4} yes。

    $$
    \begin{aligned}
    \text{Info}(T_{\text{CS}})&=1,\qquad \text{Info}(T_{\text{CivilEng}})=0,\qquad \text{Info}(T_{\text{DataSci}})=0\\
    \text{Info}(\text{Major},T)&=\tfrac{1}{2}\times 1+\tfrac{1}{4}\times 0+\tfrac{1}{4}\times 0=0.5\\
    \text{SplitInfo}(\text{Major})&=-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{1}{4}\log\tfrac{1}{4}-\tfrac{1}{4}\log\tfrac{1}{4}=1.5\\
    \text{Gain}(\text{Major},T)&=\frac{0.8113-0.5}{1.5}=0.2075
    \end{aligned}
    $$

    **选 Age 分裂**（0.3113 > 0.2075）。若用 ID3，Age 和 Major 的信息增益**都是** $0.8113-0.5=0.3113$，打成平手；C4.5 的 SplitInfo 惩罚了取值更多的 Major（3 个值），Age 才胜出。

    **Step 4：** old 组 [3, 4] 100% yes，停止；young 组 [2, 6] 只有 2 条，停止。最终的树（官方答案）：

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

    **(a)(ii)** 这位学生：many papers、young、CS。沿树走：NoOfPapers = many → Age = young → 叶子 [2, 6]，50% Yes。树里没有 Major，所以"读 CS"不影响结果。用叶子里 yes 的比例作为概率估计。官方答案：**It is 50% probability that this PhD student will become a professor.**

    **(b)** 官方答案（这一问考的是**泛化 / 过拟合**的理解）：

    - (i) Person A said this because his claim is based on this "instance" of the "training set" only and based on some specific parameter values for this decision tree.
    - (ii) Person B said this because he thought that the result is just based on this "instance" of the training set. It is possible that other attributes could be found in X based on other instances of the training set.
    - (iii) Person A is more unreasonable since the "instance" of the training set is just a "small" snapshot of the whole population.

    解释：树里出现哪些属性（X = {NoOfPapers, Age}）取决于**这一份**训练数据（8 人）和**这一组**参数（终止条件）；训练集只是总体的小样本，换一批数据 Major 也可能进入树，所以 A 更不合理。

    **(c)** 与 [2026 HW2 Q3(b)](#HW26-2-Q3) 完全相同，官方答案也相同：*The definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo. In ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.*

    **(d)** 同 [Final 2019 Q9(a)](../papers/final-2019.md#q9a)。官方结论：**No**（不一定成立），可以构造两个属性 A、B，使 CART 下 A 的 Gain 大于 B，而 ID3 下 A 的 Gain 小于 B。官方答案注明：这里用 "Imp-CART(A) = Gain(A, T)" 来说明；如果把 Imp 定义成 Info(A, T)，不等号方向整体反过来，但"不总是成立"的结论不变。

    **最终答案**：(a)(i) 见上面的树；(a)(ii) 50%；(b) 见上，A 更不合理；(c) 见上；(d) No。

    **考场标准答法（English）**：*(a)(i) At the root, Gain(NoOfPapers, T) = 0.4233, Gain(Age, T) = 0 and Gain(Major, T) = 0, so we split on NoOfPapers. Nodes "enough" (1 record) and "few" (100% No) stop. For node "many" (75% Yes, 4 records), Gain(Age, T) = 0.3113 > Gain(Major, T) = 0.2075, so we split on Age; both children stop. (a)(ii) The student goes to many → young, whose leaf has 50% Yes, so the probability is 50%.*

!!! warning "易错点"
    - 每个节点都要先查终止条件；本题两条条件是"或"的关系，满足任一条就停。many 节点 75% < 80%，不能停。
    - SplitInfo 用的是属性取值的比例：NoOfPapers 是 1/8、1/2、3/8；many 节点里 Major 是 2/4、1/4、1/4。
    - (a)(ii) 问的是"概率"，答叶子里 yes 的比例 50%，而不是只答 yes / no。

## 贝叶斯分类器（一）：朴素贝叶斯 { #sec-1-naive-bayes }

### 朴素贝叶斯是一种统计分类器 { #s30 }

![L08 Slide 30](../assets/slides/L08/s030.jpg){ .slide loading=lazy }

朴素贝叶斯属于**统计分类器 (Statistical Classifiers)**，基础是**概率**和**条件概率**：输出属于每一类的概率，选最大的类。本课程里概率都直接从训练表**数出来**：满足事件的记录数 / 总记录数（如 $P(\text{Insurance=yes})=\frac{4}{8}=\frac{1}{2}$）。

### 条件概率 { #s31 }

![L08 Slide 31](../assets/slides/L08/s031.jpg){ .slide loading=lazy }

**条件概率 (Conditional Probability)**：

$$
P(A\mid B)=\frac{P(AB)}{P(B)}
$$

$P(AB)$ 是 A、B **同时发生**的概率（联合概率，也写 $P(A,B)$）。用表格数：$P(A\mid B)=\frac{\#(A\text{ 且 }B)}{\#B}$。变形得**乘法公式**：$P(AB)=P(A\mid B)P(B)=P(B\mid A)P(A)$。

!!! example "例子：在训练表上算条件概率"
    $P(\text{Race=white}\mid\text{Insurance=yes})$：Insurance=yes 的记录是 1、2、3、4，其中 white 的是 2、3、4，所以等于 $\frac{3}{4}$。用公式验证：$P(\text{white},\text{yes})=\frac{3}{8}$，$P(\text{yes})=\frac{4}{8}$，比值为 $\frac{3/8}{4/8}=\frac{3}{4}$，一致。

### 贝叶斯公式 (Bayes Rule) { #s32 }

![L08 Slide 32](../assets/slides/L08/s032.jpg){ .slide loading=lazy }

**贝叶斯公式 (Bayes Rule)**：

$$
P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}
$$

**推导**：由乘法公式 $P(AB)=P(B\mid A)P(A)$，代入 $P(A\mid B)=\frac{P(AB)}{P(B)}$ 即得。

**为什么分类需要它**：要的是 $P(\text{类}\mid\text{属性})$，训练表里容易数的是 $P(\text{属性}\mid\text{类})$，贝叶斯公式把条件"翻转"过来。

!!! note "前置知识：贝叶斯公式各部分的名字"
    令 $A$ = 类别 $C$，$B$ = 观察到的属性 $X$：

    $$
    \underbrace{P(C\mid X)}_{\text{后验 posterior}}=\frac{\overbrace{P(X\mid C)}^{\text{似然 likelihood}}\;\overbrace{P(C)}^{\text{先验 prior}}}{\underbrace{P(X)}_{\text{证据 evidence}}}
    $$

    - 先验：没看属性之前，各类的比例；
    - 似然：在某一类里，看到这组属性的可能性；
    - 后验：看到属性之后，属于这一类的概率。

!!! example "例子：验证贝叶斯公式"
    $P(\text{yes}\mid\text{white})=\frac{P(\text{white}\mid\text{yes})P(\text{yes})}{P(\text{white})}=\frac{\frac{3}{4}\times\frac{1}{2}}{\frac{1}{2}}=\frac{3}{4}$。直接数：white 的记录是 2、3、4、8，其中 yes 有 3 条，也是 $\frac{3}{4}$，一致。

### 朴素贝叶斯的独立性假设 { #s33 }

![L08 Slide 33](../assets/slides/L08/s033.jpg){ .slide loading=lazy }

**独立性假设 (Independent Assumption)**："Each attribute are independent"，例如

$$
P(X,Y,Z\mid A)=P(X\mid A)\times P(Y\mid A)\times P(Z\mid A)
$$

$X,Y,Z$ 是属性（Race、Income、Child），$A$ 是类别（Insurance）。准确说是**给定类别下的条件独立**；现实中常不成立，所以叫 **"朴素" (naïve)**。

**为什么需要这个假设**：要算 $P(\text{white},\text{high},\text{no}\mid\text{yes})$，但 8 条记录里根本没有 (white, high, no) 这个组合，直接数两类都是 0；$m$ 个属性、每个 $k$ 个取值就有 $k^m$ 种组合，数据不可能覆盖。有了假设，每个属性单独估计 $P(x_i\mid C)$ 即可。

!!! note "前置知识：独立与条件独立"
    - **独立 (independent)**：$P(X,Y)=P(X)P(Y)$，等价于 $P(X\mid Y)=P(X)$，即知道 $Y$ 对 $X$ 没有任何帮助。
    - **给定 $Z$ 条件独立 (conditionally independent given $Z$)**：$P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$，等价于 $P(X\mid Y,Z)=P(X\mid Z)$，即**已经知道 $Z$ 之后**，再知道 $Y$ 对 $X$ 没有帮助。
    - 两者互不蕴含：独立不一定条件独立，条件独立也不一定独立。

### 从训练表估计所有概率，并计算两个似然 { #s34 }
<span id="s35"></span><span id="s36"></span><span id="s37"></span><span id="s38"></span>

![L08 Slide 34](../assets/slides/L08/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 34–38 页原图（逐步展示）"
    ![L08 Slide 34](../assets/slides/L08/s034.jpg){ .slide loading=lazy }
    ![L08 Slide 35](../assets/slides/L08/s035.jpg){ .slide loading=lazy }
    ![L08 Slide 36](../assets/slides/L08/s036.jpg){ .slide loading=lazy }
    ![L08 Slide 37](../assets/slides/L08/s037.jpg){ .slide loading=lazy }
    ![L08 Slide 38](../assets/slides/L08/s038.jpg){ .slide loading=lazy }

新人 X = (Race=white, Income=high, Child=no)。"Yes" 是 "Insurance = Yes" 的简写。

**Step 1：先验概率。** 8 条记录里 yes 4 条（1–4）、no 4 条（5–8）：

$$
P(\text{Yes})=\frac{4}{8}=\frac{1}{2},\qquad P(\text{No})=\frac{4}{8}=\frac{1}{2}
$$

**Step 2：每个属性的条件概率。** 先把记录按类分开：Yes = {1, 2, 3, 4}，No = {5, 6, 7, 8}，然后在每一类里数：

| 属性 | 条件概率 | 在该类里数出来的记录 | 值 |
|---|---|---|---|
| Race | $P(\text{black}\mid\text{Yes})$ | 1 | $\frac{1}{4}$ |
| | $P(\text{white}\mid\text{Yes})$ | 2, 3, 4 | $\frac{3}{4}$ |
| | $P(\text{black}\mid\text{No})$ | 5, 6, 7 | $\frac{3}{4}$ |
| | $P(\text{white}\mid\text{No})$ | 8 | $\frac{1}{4}$ |
| Income | $P(\text{high}\mid\text{Yes})$ | 1, 2 | $\frac{1}{2}$ |
| | $P(\text{low}\mid\text{Yes})$ | 3, 4 | $\frac{1}{2}$ |
| | $P(\text{high}\mid\text{No})$ | 无 | $0$ |
| | $P(\text{low}\mid\text{No})$ | 5, 6, 7, 8 | $1$ |
| Child | $P(\text{Child=yes}\mid\text{Yes})$ | 2, 3, 4 | $\frac{3}{4}$ |
| | $P(\text{Child=no}\mid\text{Yes})$ | 1 | $\frac{1}{4}$ |
| | $P(\text{Child=yes}\mid\text{No})$ | 无 | $0$ |
| | $P(\text{Child=no}\mid\text{No})$ | 5, 6, 7, 8 | $1$ |

自检：同一属性、同一类的几个条件概率加起来必须是 1（如 $\frac{1}{4}+\frac{3}{4}=1$）。

**Step 3：用条件独立假设算似然。**

$$
\begin{aligned}
P(X\mid\text{Yes})&=P(\text{white}\mid\text{Yes})\times P(\text{high}\mid\text{Yes})\times P(\text{Child=no}\mid\text{Yes})=\frac{3}{4}\times\frac{1}{2}\times\frac{1}{4}=\frac{3}{32}=0.09375\\
P(X\mid\text{No})&=P(\text{white}\mid\text{No})\times P(\text{high}\mid\text{No})\times P(\text{Child=no}\mid\text{No})=\frac{1}{4}\times 0\times 1=0
\end{aligned}
$$

!!! warning "易错点"
    - 条件概率的分母是**该类的记录数**（4），不是总数 8。例如 $P(\text{white}\mid\text{Yes})=\frac{3}{4}$，不是 $\frac{3}{8}$。
    - **零概率问题**：只要有一个 $P(x_i\mid C)=0$，整个乘积就是 0（这里 $P(\text{high}\mid\text{No})=0$）。考试除非题目要求，否则按课件直接数。
    - 只需要算新记录**实际取的那个值**的条件概率。

### 用贝叶斯公式写出两个后验概率 { #s39 }
<span id="s40"></span>

![L08 Slide 40](../assets/slides/L08/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 39–40 页原图（逐步展示）"
    ![L08 Slide 39](../assets/slides/L08/s039.jpg){ .slide loading=lazy }
    ![L08 Slide 40](../assets/slides/L08/s040.jpg){ .slide loading=lazy }

$X$ = (Race=white, Income=high, Child=no)：

$$
\begin{aligned}
P(\text{Yes}\mid X)&=\frac{P(X\mid\text{Yes})\,P(\text{Yes})}{P(X)}=\frac{0.09375\times 0.5}{P(X)}=\frac{0.046875}{P(X)}
\end{aligned}
$$

$$
P(\text{No}\mid X)=\frac{P(X\mid\text{No})\,P(\text{No})}{P(X)}=\frac{0\times 0.5}{P(X)}=\frac{0}{P(X)}
$$

**$P(X)$ 不用算**：两个后验的分母都是 $P(X)$，比较时约掉，只需比较分子 $P(X\mid C)P(C)$。若要算：两个后验之和为 1，所以分母 = 各类分子之和，$P(X)=P(X\mid\text{Yes})P(\text{Yes})+P(X\mid\text{No})P(\text{No})=0.046875+0=0.046875$，$P(\text{Yes}\mid X)=1$，$P(\text{No}\mid X)=0$。

!!! tip "考点"
    朴素贝叶斯的决策规则：

    $$
    \hat{C}=\arg\max_{C}P(C\mid X)=\arg\max_{C}P(C)\prod_{i=1}^{m}P(x_i\mid C)
    $$

    写答案时要写出每个类的 $P(X\mid C)P(C)$，并说明 "$P(X)$ is the same for all classes, so we only need to compare the numerators."

### 比较后验，作出预测 { #s41 }

![L08 Slide 41](../assets/slides/L08/s041.jpg){ .slide loading=lazy }

> Since $P(\text{Yes}\mid\text{Race=white, Income=high, Child=no})>P(\text{No}\mid\text{Race=white, Income=high, Child=no})$, we predict the following new person will buy an insurance.

$\frac{0.046875}{P(X)}>\frac{0}{P(X)}$，**预测 (white, high, no) 会买保险**，与决策树的预测一致。

!!! abstract "朴素贝叶斯四步"
    1. 算先验 $P(C)$：各类记录数 / 总数；
    2. 算新记录各属性值的条件概率 $P(x_i\mid C)$：在类 $C$ 的记录里数；
    3. 按条件独立假设相乘得似然 $P(X\mid C)=\prod_i P(x_i\mid C)$，再乘先验得 $P(X\mid C)P(C)$；
    4. 比较各类的 $P(X\mid C)P(C)$（等价于比较后验 $P(C\mid X)$，因为分母 $P(X)$ 相同），选最大的类。

!!! tip "考点"
    朴素贝叶斯是信念网络题的对比对象（"compared with the naïve Bayesian classifier"），计算简单。英文答题模板：

    *$P(X\mid\text{Yes})P(\text{Yes})=\frac{3}{4}\times\frac{1}{2}\times\frac{1}{4}\times\frac{1}{2}=0.046875$ and $P(X\mid\text{No})P(\text{No})=\frac{1}{4}\times 0\times 1\times\frac{1}{2}=0$. Since $P(\text{Yes}\mid X)>P(\text{No}\mid X)$, we predict that the new person will buy an insurance.*

## 贝叶斯分类器（二）：贝叶斯信念网络 { #sec-1-bayesian-belief-network }

### 朴素贝叶斯 vs 贝叶斯信念网络 { #s43 }

![L08 Slide 43](../assets/slides/L08/s043.jpg){ .slide loading=lazy }

- **朴素贝叶斯**：有独立性假设，给定类别后所有属性条件独立；
- **贝叶斯信念网络**：**没有**这个独立性假设 (Do not have independent assumption)，用**有向图**画出"谁依赖谁"，只在图结构允许的地方条件独立。更贴近现实，代价是必须事先知道网络结构和每个节点的概率表。

!!! tip "考点"
    2020 Final Q7(b) 和 2026 HW2 Q4(b) 都问过："Although Bayesian Belief Network classifier does not have an independent assumption among all attributes (compared with the naïve Bayesian classifier), what are the disadvantages of this classifier?" 官方答案要点：

    1. *The Bayesian Belief Network classifier requires a predefined knowledge about the network.*（需要事先知道网络结构，通常要领域知识。）
    2. *The Bayesian Belief Network classifier cannot work directly when the network contains cycles.*（网络必须是无环的，有环时不能直接用。）

### 属性之间有依赖：心脏病数据 { #s44 }

![L08 Slide 44](../assets/slides/L08/s044.jpg){ .slide loading=lazy }

心脏病数据，6 个二值属性：Exercise (E)、Diet (D：Healthy / Unhealthy)、Heartburn (Hb)、Blood Pressure (BP：High / Low)、Chest Pain (CP)、Heart Disease (HD，要预测的类)。

"**Some attributes are dependent on other attributes.**" 例如锻炼可能降低患心脏病的概率：**Exercise (E) → Heart Disease**。属性间有明显的因果链，假设条件独立不对；信念网络用箭头表达这些依赖。

### 网络结构与条件概率表 { #s45 }

![L08 Slide 45](../assets/slides/L08/s045.jpg){ .slide loading=lazy }

贝叶斯信念网络 = **图结构** + 每个节点的**条件概率表 (conditional probability table, CPT)**。

**图结构**（6 个节点、6 条有向边）：

```text
   Exercise (E)        Diet (D)
          \           /       \
           v         v         v
      Heart Disease (HD)    Heartburn (Hb)
          /        \           /
         v          v         v
  Blood Pressure (BP)   Chest Pain (CP)
```

边：E→HD，D→HD，D→Hb，HD→BP，HD→CP，Hb→CP。

**条件概率表**（课件只给 "=Yes / =High / =Healthy" 一列，另一取值用 1 减）：

| 节点 | 父节点 | 表的内容 |
|---|---|---|
| E | 无 | $P(\text{E=Yes})=0.7$（$P(\text{E=No})=0.3$） |
| D | 无 | $P(\text{D=Healthy})=0.25$（$P(\text{D=Unhealthy})=0.75$） |
| HD | E, D | 见下表 |
| Hb | D | $P(\text{Hb=Yes}\mid\text{D=Healthy})=0.85$，$P(\text{Hb=Yes}\mid\text{D=Unhealthy})=0.2$ |
| BP | HD | $P(\text{BP=High}\mid\text{HD=Yes})=0.85$，$P(\text{BP=High}\mid\text{HD=No})=0.2$ |
| CP | HD, Hb | 见下表 |

| E | D | $P(\text{HD=Yes}\mid E,D)$ | $P(\text{HD=No}\mid E,D)$ |
|---|---|---|---|
| Yes | Healthy | 0.25 | 0.75 |
| Yes | Unhealthy | 0.45 | 0.55 |
| No | Healthy | 0.55 | 0.45 |
| No | Unhealthy | 0.75 | 0.25 |

| HD | Hb | $P(\text{CP=Yes}\mid\text{HD},\text{Hb})$ |
|---|---|---|
| Yes | Yes | 0.8 |
| Yes | No | 0.6 |
| No | Yes | 0.4 |
| No | No | 0.1 |

每个节点的表只以**它的父节点**为条件；无父节点的节点（E、D）只给无条件概率；$k$ 个二值父节点的表有 $2^k$ 行。

!!! note "前置知识：有向无环图 (DAG) 的名词"
    - **有向边** X→Y：X 直接影响 Y。X 是 Y 的**父节点 (parent)**，Y 是 X 的**子节点 (child)**。
    - **后代 (descendant)**：沿箭头方向能走到的所有节点。例如 HD 的后代是 BP 和 CP；E 的后代是 HD、BP、CP。
    - **非后代 (non-descendant)**：除了自己和后代以外的节点。
    - **无环 (acyclic)**：沿箭头走不会回到出发点。贝叶斯信念网络必须是**有向无环图 (DAG)**（这也是它的缺点之一）。

!!! info "网络如何表示整个联合分布"
    由"给定父节点，与非后代条件独立"可推出：全部 6 个变量的联合概率等于"每个节点在给定父节点下的概率"之积。

    $$
    P(E,D,HD,Hb,BP,CP)=P(E)\,P(D)\,P(HD\mid E,D)\,P(Hb\mid D)\,P(BP\mid HD)\,P(CP\mid HD,Hb)
    $$

    参数个数：$1+1+4+2+2+4=14$ 个。如果不用网络、直接存 6 个二值变量的联合分布，需要 $2^6-1=63$ 个。这就是信念网络的价值：只存"局部"的依赖关系。

### 条件独立的定义与一个引理 { #s46 }

![L08 Slide 46](../assets/slides/L08/s046.jpg){ .slide loading=lazy }

**定义**：设 $X,Y,Z$ 是三个随机变量。如果

$$
P(X\mid Y,Z)=P(X\mid Z)
$$

就说**给定 $Z$ 时，$X$ 与 $Y$ 条件独立 (X is conditionally independent of Y given Z)**。含义是：已经知道 $Z$ 之后，再知道 $Y$ 对判断 $X$ 没有任何帮助。

**引理 (Lemma)**：若给定 $Z$ 时 $X$ 与 $Y$ 条件独立，则 $P(X,Y\mid Z)=P(X\mid Z)\times P(Y\mid Z)$（课件打问号留作证明，**成立**）。

**证明**：

$$
\begin{aligned}
P(X,Y\mid Z)&=\frac{P(X,Y,Z)}{P(Z)}&&\text{（条件概率定义）}\\
&=\frac{P(X\mid Y,Z)\,P(Y,Z)}{P(Z)}&&\text{（乘法公式）}\\
&=P(X\mid Y,Z)\,P(Y\mid Z)&&\text{（}\tfrac{P(Y,Z)}{P(Z)}=P(Y\mid Z)\text{）}\\
&=P(X\mid Z)\,P(Y\mid Z)&&\text{（条件独立的定义）}\qquad\blacksquare
\end{aligned}
$$

取 $Z$ = 类别，这就是朴素贝叶斯 $P(X,Y,Z\mid A)=P(X\mid A)P(Y\mid A)P(Z\mid A)$ 的两变量版本。

!!! tip "考点"
    证明题可能直接考这个引理，英文写法：*"$P(X,Y\mid Z)=\frac{P(X,Y,Z)}{P(Z)}=\frac{P(X\mid Y,Z)P(Y,Z)}{P(Z)}=P(X\mid Y,Z)P(Y\mid Z)=P(X\mid Z)P(Y\mid Z)$, where the last step follows from the definition of conditional independence."*

### ✍️ 练习 · 2026 课堂练习（16 Oct）· 证明条件独立引理 { #EX26-16Oct-1 }

<span class="src src-ex26">2026 课堂练习（16 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[条件概率](#s31)、[条件独立的定义与一个引理](#s46)、[关键性质：给定父节点，节点与非后代条件独立](#s47)

!!! question "题目（原文）"
    Show that [if X is conditionally independent of Y given Z,] $P(X, Y\mid Z) = P(X\mid Z)\cdot P(Y\mid Z)$

??? success "分步解析与答案"
    **思路**：只用两条规则：

    - ① 条件概率的定义：$P(A\mid B)=\dfrac{P(A,B)}{P(B)}$；
    - ② 条件独立的定义：$P(X\mid Y,Z)=P(X\mid Z)$（若给定 Z 时 X 与 Y 条件独立）。

    关键技巧是**分子分母同乘同除 $P(Y,Z)$**。

    **证明（官方）**：

    $$
    \begin{aligned}
    P(X,Y\mid Z)&=\frac{P(X,Y,Z)}{P(Z)}&&\text{(by ①)}\\
    &=\frac{P(X,Y,Z)}{P(Y,Z)}\cdot\frac{P(Y,Z)}{P(Z)}&&\text{(乘以再除以 }P(Y,Z)\text{)}\\
    &=P(X\mid Y,Z)\cdot P(Y\mid Z)&&\text{(by ① twice)}\\
    &=P(X\mid Z)\cdot P(Y\mid Z)&&\text{(by ②)}\qquad\blacksquare
    \end{aligned}
    $$

    **依据**：第 1 行把 $X,Y$ 看成一个事件用 ①；第 2 行乘 $\frac{P(Y,Z)}{P(Y,Z)}=1$；第 3 行两处都是定义 ①；第 4 行才用条件独立假设 ②。

    **最终答案**：引理成立，$P(X,Y\mid Z)=P(X\mid Z)\cdot P(Y\mid Z)$。

    **用处**：信念网络里同一父节点的两个孩子（如 HD → BP、HD → CP）给定父节点后条件独立，$P(\text{BP},\text{CP}\mid\text{HD})=P(\text{BP}\mid\text{HD})\,P(\text{CP}\mid\text{HD})$（[Ex.5 Q2](#EX26-21Oct-1) 要用）；朴素贝叶斯把 $P(\text{属性们}\mid\text{类})$ 拆成乘积也是同理。

    **考场标准答法（English）**：*$P(X,Y\mid Z)=\frac{P(X,Y,Z)}{P(Z)}=\frac{P(X,Y,Z)}{P(Y,Z)}\cdot\frac{P(Y,Z)}{P(Z)}=P(X\mid Y,Z)\,P(Y\mid Z)=P(X\mid Z)\,P(Y\mid Z)$, where the last step uses the conditional independence $P(X\mid Y,Z)=P(X\mid Z)$.*

!!! warning "易错点"
    - 条件独立**不等于**普通独立：由 $P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ 推不出 $P(X,Y)=P(X)P(Y)$。
    - 第三步只用了定义，第四步才用独立性假设；证明时要写清楚每一步的依据。

### 关键性质：给定父节点，节点与非后代条件独立 { #s47 }

![L08 Slide 47](../assets/slides/L08/s047.jpg){ .slide loading=lazy }

> **Property:** A node is conditionally independent of its non-descendants if its parents are known.

即：**一旦知道一个节点的父节点，它就与所有非后代条件独立。** 例子（BP 的父节点只有 HD，BP 没有后代）：

1. $P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy})=P(\text{BP=High}\mid\text{HD=Yes})$，即给定 "HD = Yes" 时，"BP = High" 与 "D = Healthy" 条件独立。D 是 BP 的祖先，属于非后代。
2. $P(\text{BP=High}\mid\text{HD=Yes},\text{CP=Yes})=P(\text{BP=High}\mid\text{HD=Yes})$，即给定 "HD = Yes" 时，"BP = High" 与 "CP = Yes" 条件独立。CP 和 BP 是"兄弟"（都是 HD 的孩子），CP 不是 BP 的后代，也属于非后代。

直观：血压的直接原因只有心脏病；知道了有没有心脏病，饮食、胸痛都不再改变对血压的判断。

**把性质用到每个节点上**：

| 节点 | 父节点 | 后代 | 其余非后代（不含父节点） | 结论 |
|---|---|---|---|---|
| E | 无 | HD, BP, CP | D, Hb | E 与 {D, Hb} 独立（父节点为空，即无条件独立） |
| D | 无 | HD, Hb, BP, CP | E | D 与 E 独立，所以 $P(E,D)=P(E)P(D)$ |
| HD | E, D | BP, CP | Hb | 给定 E、D，HD 与 Hb 条件独立 |
| Hb | D | CP | E, HD, BP | 给定 D，Hb 与 {E, HD, BP} 条件独立 |
| BP | HD | 无 | E, D, Hb, CP | 给定 HD，BP 与 {E, D, Hb, CP} 条件独立 |
| CP | HD, Hb | 无 | E, D, BP | 给定 HD、Hb，CP 与 {E, D, BP} 条件独立 |

!!! warning "易错点"
    - 性质说的是与**非后代**独立，**不是**与后代独立。HD 与它的后代 BP 不独立，正因如此，情景 ② 观察到 BP=High 才会改变 HD 的概率。
    - 前提是**父节点已知**。不知道 HD 时，BP 和 CP 并不独立：两者都受 HD 影响，看到胸痛会让人更怀疑有心脏病，进而更怀疑高血压。

!!! quote "2026 课上老师补充（16 Oct）"
    **focus / parent / descendant / non-descendant**：focus = 当前关心的节点；parent = 它的父节点；descendant = 从 focus 顺着箭头能走到的节点；non-descendant = 除 focus 自己和后代以外的节点。知道 focus 的 parent 后，focus 与所有 non-descendant 条件独立，但与 descendant 不独立。

    **同一父节点的两个孩子**：A → B、A → C 时

    $$
    P(B,C\mid A)=P(B\mid A)\times P(C\mid A)
    $$

    但 $P(B,C)=P(B)\times P(C)$ **一般不成立**（A 未知时 B、C 通过 A 相互关联）。拆乘积之前一定要确认条件里**有**共同父节点。

### 三种预测情景：已知的信息越来越多 { #s48 }

![L08 Slide 48](../assets/slides/L08/s048.jpg){ .slide loading=lazy }

新人，想知道他是否可能有心脏病。三种情景，已知信息逐步增加：

| 情景 | Exercise | Diet | Heartburn | Blood Pressure | Chest Pain | Heart Disease |
|---|---|---|---|---|---|---|
| ① | ? | ? | ? | ? | ? | ? |
| ② | ? | ? | ? | **High** | ? | ? |
| ③ | **Yes** | **Healthy** | ? | **High** | ? | ? |

信念网络可处理**任意一部分属性已知**的情况（未知属性在计算中被"求和消掉"）；决策树走到某节点时必须知道该属性的值。

### 情景 ①：什么都不知道，P(HD=Yes) = 0.49 { #s49 }

![L08 Slide 49](../assets/slides/L08/s049.jpg){ .slide loading=lazy }

所有属性都未知，求 HD 的**边缘概率 (marginal probability)**。HD 的父节点是 E 和 D，但它们也未知，所以对 E、D 所有可能取值**求和**：

$$
\begin{aligned}
P(\text{HD=Yes})&=\sum_{x\in\{\text{Yes},\text{No}\}}\;\sum_{y\in\{\text{Healthy},\text{Unhealthy}\}}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x,\text{D}=y)\\
&=\sum_{x}\sum_{y}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x)\times P(\text{D}=y)
\end{aligned}
$$

- 第一个等号是**全概率公式**；
- 第二个等号用了 $P(\text{E}=x,\text{D}=y)=P(\text{E}=x)P(\text{D}=y)$。理由是 D 没有父节点，E 是 D 的非后代，由信念网络的性质，E 与 D 独立。

**逐项代入**：

| E = x | D = y | $P(\text{HD=Yes}\mid x,y)$ | $P(\text{E}=x)$ | $P(\text{D}=y)$ | 乘积 |
|---|---|---|---|---|---|
| Yes | Healthy | 0.25 | 0.7 | 0.25 | 0.04375 |
| Yes | Unhealthy | 0.45 | 0.7 | 0.75 | 0.23625 |
| No | Healthy | 0.55 | 0.3 | 0.25 | 0.04125 |
| No | Unhealthy | 0.75 | 0.3 | 0.75 | 0.16875 |
| | | | | **合计** | **0.49** |

$$
P(\text{HD=No})=1-P(\text{HD=Yes})=1-0.49=0.51
$$

**结论**：$0.49<0.51$，什么都不知道时**略倾向于没有心脏病**。

!!! note "前置知识：全概率公式（边缘化）"
    如果 $B_1,\dots,B_k$ 互斥且覆盖所有可能（例如 E、D 的四种组合），那么

    $$
    P(A)=\sum_{i=1}^{k}P(A\mid B_i)\,P(B_i)
    $$

    直观理解：按"情况"拆开，每种情况的概率乘以该情况下 A 发生的概率，再加起来。在信念网络里，**未知的变量就用全概率公式把它"求和消掉"**。条件版本也成立：$P(A\mid C)=\sum_i P(A\mid B_i,C)P(B_i\mid C)$，情景 ③ 的分母就是它。

### 情景 ②：已知 BP=High，P(HD=Yes | BP=High) = 0.8033 { #s50 }

![L08 Slide 50](../assets/slides/L08/s050.jpg){ .slide loading=lazy }

只知道**血压高**。网络给的是 $P(\text{BP}\mid\text{HD})$（Given: HD → BP），要由 BP 推 HD（Goal: BP → HD），方向相反，所以用贝叶斯公式。

**Step 1：先求证据的概率 $P(\text{BP=High})$**（全概率公式，对 HD 求和，用到情景 ① 的 $P(\text{HD})$）：

$$
\begin{aligned}
P(\text{BP=High})&=\sum_{x\in\{\text{Yes},\text{No}\}}P(\text{BP=High}\mid\text{HD}=x)\times P(\text{HD}=x)\\
&=0.85\times 0.49+0.2\times 0.51=0.4165+0.102=0.5185
\end{aligned}
$$

**Step 2：贝叶斯公式**

$$
P(\text{HD=Yes}\mid\text{BP=High})=\frac{P(\text{BP=High}\mid\text{HD=Yes})\times P(\text{HD=Yes})}{P(\text{BP=High})}=\frac{0.85\times 0.49}{0.5185}=\frac{0.4165}{0.5185}=0.8033
$$

$$
P(\text{HD=No}\mid\text{BP=High})=1-0.8033=0.1967
$$

**结论**：$0.8033>0.1967$，预测**可能有心脏病**。高血压在有心脏病的人里常见（0.85）、没有时少见（0.2），是很强的证据，概率从 0.49 升到 0.8033。

E、D、Hb、CP 都未知，求和后消掉；E、D 的影响已包含在 $P(\text{HD})=0.49$ 里。

### 情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862 { #s51 }

![L08 Slide 51](../assets/slides/L08/s051.jpg){ .slide loading=lazy }

这个人**锻炼、饮食健康、血压高**。求 $P(\text{HD=Yes}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})$。

**第 1 步：带条件的贝叶斯公式。** 把 "D=Healthy, E=Yes" 当成大家共有的背景条件，对 HD 和 BP 用贝叶斯公式：

$$
P(\text{HD=Yes}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})=\frac{P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy},\text{E=Yes})}{P(\text{BP=High}\mid\text{D=Healthy},\text{E=Yes})}\times P(\text{HD=Yes}\mid\text{D=Healthy},\text{E=Yes})
$$

（一般形式是 $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$。证明：分子分母都按乘法公式展开，$P(B\mid A,C)P(A\mid C)=\frac{P(A,B,C)}{P(C)}$，$P(B\mid C)=\frac{P(B,C)}{P(C)}$，相除得 $\frac{P(A,B,C)}{P(B,C)}=P(A\mid B,C)$。）

**第 2 步：化简。**

- 分子：BP 的父节点是 HD，D、E 是 BP 的非后代，由该性质，$P(\text{BP=High}\mid\text{HD=Yes},\text{D},\text{E})=P(\text{BP=High}\mid\text{HD=Yes})$。
- 分母：用条件版全概率公式对 HD 求和，每一项同样化简：$P(\text{BP=High}\mid\text{D},\text{E})=\sum_{x}P(\text{BP=High}\mid\text{HD}=x)\,P(\text{HD}=x\mid\text{D},\text{E})$。

$$
=\frac{P(\text{BP=High}\mid\text{HD=Yes})\,P(\text{HD=Yes}\mid\text{D=Healthy},\text{E=Yes})}{\sum_{x\in\{\text{Yes},\text{No}\}}P(\text{BP=High}\mid\text{HD}=x)\,P(\text{HD}=x\mid\text{D=Healthy},\text{E=Yes})}
$$

**第 3 步：代数。** 查表：$P(\text{HD=Yes}\mid\text{E=Yes},\text{D=Healthy})=0.25$，所以 $P(\text{HD=No}\mid\cdot)=0.75$；$P(\text{BP=High}\mid\text{HD=Yes})=0.85$，$P(\text{BP=High}\mid\text{HD=No})=0.2$。

$$
=\frac{0.85\times 0.25}{0.85\times 0.25+0.2\times 0.75}=\frac{0.2125}{0.2125+0.15}=\frac{0.2125}{0.3625}=0.5862
$$

$$
P(\text{HD=No}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})=1-0.5862=0.4138
$$

**结论**：$0.5862>0.4138$，仍预测**可能有心脏病**，但把握没有情景 ② 那么大。

**三种情景对比**

| 情景 | 已知 | $P(\text{HD=Yes}\mid\cdot)$ | 预测 |
|---|---|---|---|
| ① | 无 | 0.49 | 倾向 No |
| ② | BP=High | 0.8033 | Yes |
| ③ | E=Yes, D=Healthy, BP=High | 0.5862 | Yes |

从 ② 到 ③：锻炼加健康饮食把"先验"从 0.49 降到 0.25，同样是血压高，后验也就从 0.8033 降到 0.5862。

!!! abstract "信念网络推断题的通用模板"
    求 $P(\text{类}=c\mid\text{证据})$：

    1. 用（带条件的）贝叶斯公式，把"子节点证据"放到似然里，把"父节点证据"放到条件里；
    2. 用**条件独立性质**（给定父节点，与非后代独立）删掉似然里多余的条件；
    3. 分母用**全概率公式**对类变量的所有取值求和（等价于把各类的分子加起来）；
    4. 查表代数，再用 $1-$ 后验得到另一类，比较大小下结论。

!!! tip "考点"
    - 2026 HW2 Q4、历年 HW2 Q8 都是这个模板：类节点 LC 有两个父节点（FH、S）和一个子节点（PR），已知父节点和子节点，结构与情景 ③ 完全同构。例如 2026 HW2 Q4(a)：$\frac{0.85\times 0.45}{0.85\times 0.45+0.45\times 0.55}=0.607143$，预测 Yes。
    - 历年 EX05 Q2：证据里有**两个子节点**（BP 和 CP）。给定 HD 时两者条件独立，似然变成 $P(\text{BP}\mid\text{HD})P(\text{CP}\mid\text{HD})$ 的乘积：$\frac{0.85\times 0.8\times 0.25}{0.85\times 0.8\times 0.25+0.2\times 0.6\times 0.75}=0.65$。
    - 2020 Final Q7(a) 反过来：已知后验，求表里缺失的参数 $x,y$，即把情景 ③ 的式子当方程来解。
    - 英文结论句：*"Since $P(\text{HD=Yes}\mid\dots)=0.5862>P(\text{HD=No}\mid\dots)=0.4138$, it is more likely that he has Heart Disease."*

!!! warning "易错点"
    - 不要直接拿 $P(\text{HD=Yes}\mid\text{E=Yes},\text{D=Healthy})=0.25<0.5$ 就回答 "No"，那样忽略了 BP=High 这个证据。
    - 分母里的 $P(\text{HD}=x\mid\cdot)$ 要用**与已知条件对应的那一行**（这里是 E=Yes、D=Healthy 那行的 0.25 / 0.75），不能用情景 ① 的边缘概率 0.49 / 0.51。

!!! quote "2026 课上老师补充（21 Oct）"
    **信念网络推断只需要四条规则**（任何概率公式在**每一项**都加上同样的已知条件 E、F 后仍成立）

    ① 带公共条件 E、F 的贝叶斯公式：

    $$
    P(A\mid B,E,F)=\frac{P(B\mid A,E,F)\,P(A\mid E,F)}{P(B\mid E,F)}
    $$

    ② 带公共条件 E、F 的全概率公式（对 Case 求和）：

    $$
    P(C,D\mid E,F)=P(C,D\mid\text{Case 1},E,F)\times P(\text{Case 1}\mid E,F)+P(C,D\mid\text{Case 2},E,F)\times P(\text{Case 2}\mid E,F)
    $$

    ③ 链 A → B → C（A 是 C 的 non-descendant，B 是 parent，C 是 focus）：

    $$
    P(C\mid A,B)=P(C\mid B)
    $$

    ④ 分叉 B → C、B → D（B 是 parent，C、D 一起是 focus）：

    $$
    P(C,D\mid B)=P(C\mid B)\times P(D\mid B)
    $$

    用 ① 把类变量和证据"翻转"，用 ③ 删掉多余的非后代条件，用 ④ 把多个孩子的联合概率拆成乘积，用 ② 算分母。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q2 · 信念网络预测心脏病 { #EX26-21Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q2（21 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[条件独立的定义与一个引理](#s46)、[关键性质：给定父节点，节点与非后代条件独立](#s47)、[情景 ①：什么都不知道，P(HD=Yes) = 0.49](#s49)、[情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862](#s51)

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
    **思路**：要求 $P(HD=\text{Yes}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})$ 和 $P(HD=\text{No}\mid\ldots)$，比较大小。证据里 E 是 HD 的**父节点**（放在条件里一直带着），BP、CP 是 HD 的**孩子**（要用贝叶斯公式翻转）。注意本题网络和课件 [网络结构与条件概率表](#s45) 不同：只有 E、HD、BP、CP 四个节点，CP 只有一个父节点 HD。

    **Step 1：调整顺序，把父节点证据 E 放到最后。**

    $$
    P(HD=\text{Yes}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})=P(HD=\text{Yes}\mid BP=\text{High},CP=\text{Yes},E=\text{Yes})
    $$

    **Step 2：规则 ①（带公共条件 E 的贝叶斯公式）**，把 (BP, CP) 当作 B，HD 当作 A：

    $$
    =\frac{P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes},E=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **Step 3：规则 ③，删掉 E。** focus 是 (BP, CP)，它们的父节点 HD 已在条件里，E 是它们的非后代：

    $$
    =\frac{P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **Step 4：规则 ④（[条件独立的定义与一个引理](#s46) 的引理），拆开 BP、CP。** 给定共同父节点 HD，两个孩子条件独立：

    $$
    =\frac{P(BP=\text{High}\mid HD=\text{Yes})\times P(CP=\text{Yes}\mid HD=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}=\frac{0.85\times 0.8\times 0.25}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **Step 5：规则 ②，算分母**（对 HD 的两种情况求和，E = Yes 一直带着；每一项再用规则 ③④ 化简）：

    $$
    \begin{aligned}
    P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})&=P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes},E=\text{Yes})\,P(HD=\text{Yes}\mid E=\text{Yes})\\
    &\quad+P(BP=\text{High},CP=\text{Yes}\mid HD=\text{No},E=\text{Yes})\,P(HD=\text{No}\mid E=\text{Yes})\\
    &=P(BP=\text{High}\mid HD=\text{Yes})\,P(CP=\text{Yes}\mid HD=\text{Yes})\,P(HD=\text{Yes}\mid E=\text{Yes})\\
    &\quad+P(BP=\text{High}\mid HD=\text{No})\,P(CP=\text{Yes}\mid HD=\text{No})\,P(HD=\text{No}\mid E=\text{Yes})\\
    &=0.85\times 0.8\times 0.25+0.2\times 0.6\times(1-0.25)\\
    &=0.17+0.09=0.26
    \end{aligned}
    $$

    **Step 6：代入，得到结果。**

    $$
    P(HD=\text{Yes}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})=\frac{0.17}{0.26}=0.65
    $$

    $$
    P(HD=\text{No}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})=1-0.65=0.35
    $$

    （官方写 0.65；$0.17/0.26$ 保留四位是 0.6538。）

    **最终答案**：0.65 > 0.35，**It is likely that this person will suffer from Heart Disease.**（预测 HD = Yes。）

    **考场标准答法（English）**：*P(HD=Yes | E=Yes, BP=High, CP=Yes) = P(BP=High | HD=Yes) × P(CP=Yes | HD=Yes) × P(HD=Yes | E=Yes) / Σ_x P(BP=High | HD=x) P(CP=Yes | HD=x) P(HD=x | E=Yes) = (0.85 × 0.8 × 0.25) / (0.85 × 0.8 × 0.25 + 0.2 × 0.6 × 0.75) = 0.65. P(HD=No | …) = 0.35. Since 0.65 > 0.35, it is likely that he has Heart Disease. (BP and CP are conditionally independent of E given HD, and BP is conditionally independent of CP given HD.)*

!!! warning "易错点"
    - $P(E=\text{Yes})=0.7$ **用不到**：E 是已知证据，放在条件里，不需要它的先验。
    - $P(HD=\text{No}\mid E=\text{Yes})=1-0.25=0.75$，要用 E = Yes 那一行，不能用 E = No 那行的 0.45。
    - 只看 $P(HD=\text{Yes}\mid E=\text{Yes})=0.25<0.5$ 就答 No 是错的：忽略了高血压和胸痛两条强证据。

### ✍️ 练习 · 2026 HW2 Q4 · 信念网络预测肺癌与 BBN 的缺点 { #HW26-2-Q4 }

<span class="src src-hw26">2026 HW2 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[朴素贝叶斯 vs 贝叶斯信念网络](#s43)、[网络结构与条件概率表](#s45)、[关键性质：给定父节点，节点与非后代条件独立](#s47)、[情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862](#s51)

同一网络的反向题（已知后验，求表里缺失的参数）见 [Final 2020 Q7](../papers/final-2020.md#q7)。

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
    **思路**：结构和 [情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862](#s51) 完全一样：类变量 LC 的两个**父节点** FH、S 已知（当背景条件带着走），一个**孩子** PR 已知（用贝叶斯公式翻转）。按老师 21 Oct 的四条规则：① 贝叶斯 → ③ 删非后代 → ② 分母全概率。

    **(a) Step 1：带公共条件 (FH = Yes, S = No) 的贝叶斯公式**（规则 ①，A = LC，B = PR）：

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=\frac{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No},LC=\text{Yes})}{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No})}\,P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})
    $$

    **Step 2：化简分子，展开分母。**

    - 分子：PR 的父节点是 LC，已在条件里；FH、S 是 PR 的非后代，可以删掉（规则 ③，[关键性质：给定父节点，节点与非后代条件独立](#s47)）：$P(PR=\text{Yes}\mid FH,S,LC=\text{Yes})=P(PR=\text{Yes}\mid LC=\text{Yes})$。
    - 分母：对 LC 的两种取值用全概率公式（规则 ②），每一项同样删掉 FH、S。

    $$
    =\frac{P(PR=\text{Yes}\mid LC=\text{Yes})\times P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})}{\sum_{x\in\{\text{Yes},\text{No}\}}P(PR=\text{Yes}\mid LC=x)\,P(LC=x\mid FH=\text{Yes},S=\text{No})}
    $$

    **Step 3：查表代数。** 从 LC 的表取 FH = Yes, S = No 那一行：$P(LC=\text{Yes}\mid\cdot)=0.45$，所以 $P(LC=\text{No}\mid\cdot)=0.55$；从 PR 的表：$P(PR=\text{Yes}\mid LC=\text{Yes})=0.85$，$P(PR=\text{Yes}\mid LC=\text{No})=0.45$。

    $$
    =\frac{0.85\times 0.45}{0.85\times 0.45+0.45\times 0.55}=\frac{0.3825}{0.3825+0.2475}=\frac{0.3825}{0.63}=0.607143
    $$

    $$
    P(LC=\text{No}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=1-0.607143=0.392857
    $$

    **结论（官方）**：∵ $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})>P(LC=\text{No}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})$，∴ **It is more likely that the person is likely to have Lung Cancer.**

    ??? info "等价做法：先算联合概率再归一化"
        直接算"类 + 全部证据"的联合概率（网络的乘积分解），再归一化：

        $$
        \begin{aligned}
        P(LC=\text{Yes},\text{证据})&=P(FH=\text{Yes})\,P(S=\text{No})\,P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})\,P(PR=\text{Yes}\mid LC=\text{Yes})=0.3\times 0.4\times 0.45\times 0.85=0.0459\\
        P(LC=\text{No},\text{证据})&=0.3\times 0.4\times 0.55\times 0.45=0.0297\\
        P(LC=\text{Yes}\mid\text{证据})&=\frac{0.0459}{0.0459+0.0297}=0.6071
        \end{aligned}
        $$

        $0.3\times 0.4$ 在分子分母中约掉，结果和官方相同。这也说明了为什么 $P(FH)$、$P(S)$ 最后用不上。

    **(b) 官方答案（Disadvantages）**：

    - The Bayesian Belief network classifier requires a predefined knowledge about the network.
    - The Bayesian Belief Network classifier cannot work directly when the network contains cycles.

    **最终答案**：(a) $P(LC=\text{Yes}\mid\ldots)=0.607143>0.392857$，预测他**可能患肺癌 (Yes)**。(b) 需要预先知道网络；网络有环时不能直接使用。

    **考场标准答法（English）**：*(a) Since PR is conditionally independent of FH and S given its parent LC, P(LC=Yes | FH=Yes, S=No, PR=Yes) = P(PR=Yes | LC=Yes) P(LC=Yes | FH=Yes, S=No) / Σ_x P(PR=Yes | LC=x) P(LC=x | FH=Yes, S=No) = (0.85 × 0.45) / (0.85 × 0.45 + 0.45 × 0.55) = 0.607143, and P(LC=No | …) = 0.392857. Since 0.607143 > 0.392857, it is more likely that he has Lung Cancer. (b) It requires predefined knowledge about the network, and it cannot work directly when the network contains cycles.*

!!! warning "易错点"
    - 只看 $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})=0.45<0.5$ 就答 "No" 是错的：忽略了 X 光阳性这条证据。
    - 表里有两个 0.45：一个是 $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})$，另一个是 $P(PR=\text{Yes}\mid LC=\text{No})$，别混。
    - 查 LC 表要找 **FH = Yes, S = No** 那一行（0.45），不要错拿 FH = No, S = Yes 的 0.55。

## 最近邻分类器 { #sec-1-nearest-neighbor }

### 把记录看成空间中的点 { #s53 }

![L08 Slide 53](../assets/slides/L08/s053.jpg){ .slide loading=lazy }

把每条记录当成空间里的一个**点**（两个数值属性 Computer、History），用**距离**衡量相似程度。此时还没有标签，看起来是聚类问题（与 L04 同一组数据）：左上一团（计算机低、历史高），右下一团（计算机高、历史低）。

### 给每个点加上类标签 { #s54 }

![L08 Slide 54](../assets/slides/L08/s054.jpg){ .slide loading=lazy }

加上类标签 **Buy Book?** 后变成**分类**问题：

| Computer | History | Buy Book? |
|---|---|---|
| 100 | 40 | No (−) |
| 90 | 45 | Yes (+) |
| 20 | 95 | Yes (+) |
| … | … | … |

左上一团大多是 "+"（买），右下一团大多是 "−"（不买）：同一区域的点大多同类，这是最近邻方法的依据。

### 1-最近邻分类器 { #s55 }

![L08 Slide 55](../assets/slides/L08/s055.jpg){ .slide loading=lazy }

新人：

| Computer | History | Buy Book? |
|---|---|---|
| 95 | 35 | ? |

**最近邻分类器 (Nearest Neighbor Classifier)**：

- **Step 1:** Find the nearest neighbor（找到离它最近的那条训练记录）；
- **Step 2:** Use the "label" of this neighbor（直接用这个邻居的标签作为预测）。

**手算**（欧氏距离，对表中 3 条记录）：

| 训练记录 | 标签 | 到 (95, 35) 的距离 |
|---|---|---|
| (100, 40) | No (−) | $\sqrt{(100-95)^2+(40-35)^2}=\sqrt{25+25}=\sqrt{50}\approx 7.07$ |
| (90, 45) | Yes (+) | $\sqrt{(90-95)^2+(45-35)^2}=\sqrt{25+100}=\sqrt{125}\approx 11.18$ |
| (20, 95) | Yes (+) | $\sqrt{(20-95)^2+(95-35)^2}=\sqrt{5625+3600}=\sqrt{9225}\approx 96.05$ |

最近的是 (100, 40)，标签 No，**1-NN 预测：不买书 (No)**。

!!! note "前置知识：欧氏距离 (Euclidean distance)"
    两点 $p=(p_1,\dots,p_d)$ 和 $q=(q_1,\dots,q_d)$ 的欧氏距离是

    $$
    d(p,q)=\sqrt{\sum_{i=1}^{d}(p_i-q_i)^2}
    $$

    二维时就是平面上两点的直线距离（勾股定理）。只比较远近时可以不开根号，直接比较平方和，排序不变（例如 50 < 125 < 9225）。

### k-最近邻分类器 { #s56 }

![L08 Slide 56](../assets/slides/L08/s056.jpg){ .slide loading=lazy }

同样的数据和新人 (95, 35)，**k-最近邻分类器 (k-Nearest Neighbor Classifier)**：

- **Step 1:** Find $k$ nearest neighbors（找离它最近的 $k$ 条训练记录）；
- **Step 2:** Use the majority of the labels of the neighbors（用这 $k$ 个邻居标签中的**多数**作为预测）。

**为什么用 k 个**：只看 1 个邻居容易被**噪声**带偏（例如右下团里孤立的 "+"），$k$ 个邻居投票可稀释单个异常点。

!!! example "k 取多大有讲究"
    如果只用表中能看到的 3 条记录、取 $k=3$，三个邻居的标签是 −、+、+，多数票是 **Yes**，与 1-NN 的结论相反。原因是 $k=3$ 时把距离 96.05 的 (20, 95) 也拉进来投票了，它和新人根本不像。这说明：

    - $k$ 太小，对噪声敏感；$k$ 太大，会把远处、不相似的点也算进来，极端情况下 $k=n$ 就退化成"永远预测训练集里的多数类"；
    - 两类问题通常取**奇数** $k$，避免平票。

!!! tip "考点"
    - 2019 Final Q4b："use a 3-nearest neighbor classifier and adopt the Euclidean distance ... write down the prediction and the record IDs of the corresponding 3 nearest neighbors."
    - 2026 HW2 Q5a：3-NN 预测 (1, 0)，到四个点的距离分别是 $1,\sqrt{5},\sqrt{13},\sqrt{17}$，三个最近邻是 No、No、Yes，多数为 **No**。

    答题步骤：① 列出新点到每条训练记录的距离（可以只写平方）；② 排序取前 $k$ 个，写出它们的编号和标签；③ 多数投票。英文：*"The 3 nearest neighbors are records 8, 9 and 13 with labels No, Yes and Yes. The majority label is Yes, so we predict Yes."*（这就是 2019 Q4b 的情况：查询点 (10, 4) 到记录 13、8、9 的距离分别是 2、2.83、4。）

!!! warning "易错点"
    - 新点自己不在训练集里，不要把它算成自己的邻居。
    - 先确认题目用的距离（通常是欧氏距离），并检查是否要求列出邻居的**编号**。

### ✍️ 练习 · 2026 HW2 Q5(a) · 3-最近邻预测 { #HW26-2-Q5a }

<span class="src src-hw26">2026 HW2 Q5(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[1-最近邻分类器](#s55)、[k-最近邻分类器](#s56)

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
    **思路**：k-NN 两步（[k-最近邻分类器](#s56)）：① 找离新点最近的 k = 3 条训练记录；② 取它们标签的多数。题目说只写答案，但自己做时要先算距离（课件和考试默认用欧氏距离）。

    **Step 1：新点 (1, 0) 到 4 条记录的欧氏距离。**

    | 记录 | 标签 | 距离 |
    |---|---|---|
    | (2, 0) | No | $\sqrt{(2-1)^2+(0-0)^2}=\sqrt{1}=1$ |
    | (0, 2) | No | $\sqrt{(0-1)^2+(2-0)^2}=\sqrt{5}\approx 2.236$ |
    | (4, 2) | Yes | $\sqrt{(4-1)^2+(2-0)^2}=\sqrt{13}\approx 3.606$ |
    | (2, 4) | Yes | $\sqrt{(2-1)^2+(4-0)^2}=\sqrt{17}\approx 4.123$ |

    **Step 2：取最近的 3 个。** (2, 0)、(0, 2)、(4, 2)，标签是 No、No、Yes。

    **Step 3：多数投票。** No 有 2 票，Yes 有 1 票，预测 **No**。

    **最终答案（官方）**：**No. This new customer will not buy Norton360.**

    **考场标准答法（English）**：*No. (The 3 nearest neighbours of (1, 0) are (2, 0), (0, 2) and (4, 2) with distances 1, √5 and √13; their labels are No, No and Yes, and the majority is No.)*

!!! warning "易错点"
    - 题目要求 "without any explanation"，直接写答案即可；但要算清 3 个邻居，不要只看最近的 (2, 0)（那是 1-NN）。
    - 比较远近时可以只比平方和（1 < 5 < 13 < 17），排序相同，省去开根号。

## 本章知识点速查 { #summary }

**1. 公式表**

| 名称 | 公式 |
|---|---|
| 熵 (entropy) | $I(P)=-\sum_i p_i\log_2 p_i$，约定 $0\log 0=0$ |
| 换底（计算器） | $\log_2 x=\frac{\ln x}{\ln 2}$ |
| 分裂后的期望熵 | $\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ |
| ID3 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ |
| C4.5 SplitInfo | $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ |
| C4.5 增益（率） | $\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$ |
| CART Gini | $I(P)=1-\sum_j p_j^2$；Gain = 父节点 Gini − 子节点加权 Gini |
| 条件概率 | $P(A\mid B)=\frac{P(AB)}{P(B)}$ |
| 贝叶斯公式 | $P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$ |
| 朴素贝叶斯 | $P(x_1,\dots,x_m\mid C)=\prod_i P(x_i\mid C)$；选 $\arg\max_C P(C)\prod_i P(x_i\mid C)$ |
| 条件独立 | $P(X\mid Y,Z)=P(X\mid Z)\Rightarrow P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ |
| 全概率公式 | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ |
| 带条件的贝叶斯 | $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$ |
| 欧氏距离 | $d(p,q)=\sqrt{\sum_i(p_i-q_i)^2}$ |

**2. 本章例子的关键数值（必须能独立重算）**

| 例子 | 结果 |
|---|---|
| 熵：$(0.5,0.5)$、$(\frac{2}{3},\frac{1}{3})$、$(1,0)$ | 1、0.9183（≈ 0.92）、0 |
| 常用熵：$H(\frac{1}{4},\frac{3}{4})$、$H(\frac{1}{5},\frac{4}{5})$、$H(\frac{3}{8},\frac{5}{8})$ | 0.8113、0.7219、0.9544 |
| ID3 根节点 Gain：Race / Income / Child | 0.1887 / 0.3113 / **0.5488** |
| ID3 第二层（child=no）Gain：Race / Income | 0.0729 / **0.7219** |
| C4.5 根节点：Race / Income / Child | 0.1887 / 0.3837 / **0.5750** |
| CART 根节点：Race / Income / Child | 0.125 / 0.1667 / **0.3** |
| 最终树 | 根 Child；child=yes → Yes；child=no → Income（high → Yes，low → No） |
| 朴素贝叶斯 (white, high, no) | $P(X\mid\text{Yes})=0.09375$，$P(X\mid\text{No})=0$，预测 Yes |
| 信念网络 ①②③ | $P(\text{HD=Yes})=0.49$；$\mid$BP=High：0.8033；$\mid$E=Yes, D=Healthy, BP=High：0.5862 |
| 1-NN (95, 35) | 最近 (100, 40)，距离 $\sqrt{50}\approx 7.07$，预测 No |

**3. 算法步骤清单**

- **决策树（ID3 / C4.5 / CART 通用）**：检查终止条件（纯、无属性、无记录、题目给的深度 / 准确率 / 记录数阈值），满足就成为叶子并标多数类；否则对每个候选属性算 Gain（三种公式之一），选最大的分裂，对每个子节点递归。
- **朴素贝叶斯**：先验 $P(C)$ → 条件概率 $P(x_i\mid C)$ → 相乘得 $P(X\mid C)P(C)$ → 比较，选最大。
- **贝叶斯信念网络推断**：带条件的贝叶斯公式 → 用"给定父节点，与非后代条件独立"化简 → 分母用全概率公式 → 代数，用 $1-$ 得另一类 → 比较。
- **k-NN**：算到所有训练点的距离 → 取最近的 $k$ 个 → 多数投票（1-NN 直接用最近邻的标签）。

**4. 关键英文定义 / 答题句**

- *Classification is supervised: the training records have class labels, and the goal is to predict the class label of new records. Clustering is unsupervised: there are no class labels, and the goal is to group similar records.*
- *Entropy $I(P)=-\sum_i p_i\log_2 p_i$ measures the impurity of a node. The smaller the entropy, the more informative the node.*
- *We choose the attribute with the largest gain for splitting.*
- *C4.5 divides the ID3 gain by SplitInfo to penalize attributes with many values, because ID3 tends to choose such attributes (e.g., an identifier).*
- *CART uses the Gini index $1-\sum_j p_j^2$ as the impurity measurement.*
- *Naïve Bayes assumes that the attributes are conditionally independent given the class.*
- *In a Bayesian belief network, a node is conditionally independent of its non-descendants given its parents.*
- *Disadvantages of a BBN classifier: it requires predefined knowledge of the network, and it cannot work directly when the network contains cycles.*
- *k-NN: find the k nearest neighbors and use the majority of their labels.*

**5. 常见陷阱**

1. 熵用 $\log_2$；Hoeffding bound 里的 $\ln$ 是另一回事。
2. 子节点的 Info(T) 要用**当前节点**的记录重算，权重分母也是当前节点的记录数。
3. C4.5 要除以 SplitInfo，而 SplitInfo 算的是**属性值**的比例，不是类的比例。
4. CART 根节点的 $\text{Info}(T)$ 在 50/50 时是 0.5，不是 1。
5. 三种度量的排序**不一定一致**（2019 Final Q9a），本章小表上恰好一致。
6. 朴素贝叶斯的条件概率分母是**类内记录数**；一个 0 就让整个乘积为 0。
7. 比较后验时 $P(X)$ 可以约掉，但写答案时要说明理由。
8. 信念网络里条件独立是对**非后代**、且以**父节点已知**为前提；对后代不独立。
9. 信念网络推断时，分母要用与已知条件对应的 CPT 行，不能用边缘概率。
10. k-NN：题目通常要求写出邻居编号；两类问题 $k$ 取奇数避免平票。
