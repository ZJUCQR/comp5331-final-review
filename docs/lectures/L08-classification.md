# L08 · 分类 (Classification)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 8 · `8-classification.ppt` · 共 56 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q3(b) · 三棵决策树多数投票集成：反推低收入、预测为 No 的顾客属性](../papers/final-2019.md#q3b)；[历年 Final 2019 Q4(b) · 3-NN 分类（欧氏距离）：温度/重量预测是否反应](../papers/final-2019.md#q4b)；[历年 Final 2019 Q7(b) · Hoeffding tree：ε、分裂条件、Gain(Race)、是否分裂（同题 Final 2022 Q8(b)）](../papers/final-2019.md#q7b)；[历年 Final 2019 Q9(a) · ID3 与 CART 增益排序不一定一致：官方反例](../papers/final-2019.md#q9a)；[历年 Final 2020 Q2(a) Version A · CART 决策树（Gini，≤3 条停止）iPhone/AirPods Max + 预测](../papers/final-2020.md#q2-va)；[历年 Final 2020 Q2(c) Version B · CART 决策树 iPad/AirPods Pro + 预测（与 Version A 同构）](../papers/final-2020.md#q2-vb)；[历年 Final 2020 Q7(a) Version A · BBN 由后验 0.765625、y=2.5x 反推 x=0.16, y=0.4](../papers/final-2020.md#q7-va)；[历年 Final 2020 Q7(a) Version B · BBN 由后验 0.875、y=2x 反推 x=0.4, y=0.8](../papers/final-2020.md#q7-vb)；[历年 Final 2020 Q7(b) · 贝叶斯信念网络分类器的缺点](../papers/final-2020.md#q7b)；[历年 Final 2022 Q8(b) · Hoeffding 树：ε=0.097950、分裂条件、Gain(Race)=0.256918、不分裂](../papers/final-2022.md#q8b)
    - **本章作业 / 课堂练习（8 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.5 Q1(a) · C4.5 下的 Gain(Child, T)](#EX26-9Oct-1)；[2026 课堂练习 Ex.5 Q1(b) · CART 下的 Gain(Child, T)](#EX26-14Oct-1)；[2026 HW2 Q3 · CART 建树、预测与 C4.5 vs ID3](#HW26-2-Q3)；[历年作业 HW2 Q7 · C4.5 建树、泛化讨论与指标比较](#PHW2-Q7)；[2026 课堂练习（16 Oct）· 证明条件独立引理](#EX26-16Oct-1)；[2026 课堂练习 Ex.5 Q2 · 信念网络预测心脏病](#EX26-21Oct-1)；[2026 HW2 Q4 · 信念网络预测肺癌与 BBN 的缺点](#HW26-2-Q4)；[2026 HW2 Q5(a) · 3-最近邻预测](#HW26-2-Q5a)

## 本章导学 { #intro }

**这一章解决什么问题？** 分类 (classification) 要做的事是：手里有一批"老记录"，每条记录既有若干**属性 (attribute)**，又有一个已知的**类标签 (class label)**（例如"买了保险 / 没买保险"）。我们从这些记录里学出一个**模型 (model)**，再对一条只知道属性、不知道标签的"新记录"**预测**它的标签。整章的决策树和朴素贝叶斯部分都用同一张 8 行小表：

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

问题是：新来一个人 (Race=white, Income=high, Child=no)，他会不会买保险？本章先用**决策树**（第 8–27 页）回答，再用**朴素贝叶斯**（第 28–41 页）回答，两种方法的结论都是 **yes**。

**在数据挖掘里的位置**

- L02–L03 的关联规则、L04–L07 的聚类都**没有**"标准答案"那一列，属于**无监督 (unsupervised)** 任务。分类的训练数据带标签，属于**有监督学习 (supervised learning)**。第 6 页专门比较分类与聚类。
- 本章是"分类"主题的第一章，讲三类经典方法。后面 L09 SVM、L10 神经网络、L11 RNN 是更多的分类模型。L14 数据流里的 **Hoeffding Tree** 是在数据流上建 ID3 决策树，直接复用本章的信息增益公式。
- 熵 (entropy) 在 L07 子空间聚类已经出现过，本章用同一个定义来衡量一个节点"纯不纯"。

**学习路线（全章 56 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–7](#s1) | 分类问题入门 | 分类是什么；训练集 / 测试集；应用；分类 vs 聚类；三类方法 |
| [8–19](#s8) | 决策树 · ID3 | 熵 $I(P)$；信息增益 Gain；在 8 条记录上手工建树；终止条件 |
| [20–23](#s20) | 决策树 · C4.5 | 增益率 = Gain / SplitInfo；为什么要惩罚多值属性 |
| [24–27](#s24) | 决策树 · CART | Gini 指数 $1-\sum_j p_j^2$；同一张表重算 |
| [28–41](#s28) | 贝叶斯分类器 · 朴素贝叶斯 | 条件概率、贝叶斯公式、条件独立假设；手算预测新样本 |
| [42–51](#s42) | 贝叶斯分类器 · 贝叶斯信念网络 | 有向无环图 + 条件概率表；条件独立性质；三种已知信息下推断心脏病概率 |
| [52–56](#s52) | 最近邻分类器 | 1-NN 与 k-NN |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 用在哪里 | 补课位置 |
|---|---|---|
| 记录、属性、类标签、训练集、测试集 | 全章 | [Slide 3](#s3) |
| 以 2 为底的对数 | 熵 | [Slide 9](#s9) |
| 概率分布；约定 $0\log 0=0$ | 熵 | [Slide 10](#s10) |
| 加权平均 | $\text{Info}(A,T)$ | [Slide 12](#s12) |
| 用频率估计概率 | 朴素贝叶斯 | [Slide 30](#s30) |
| 联合概率、条件概率 | 朴素贝叶斯、信念网络 | [Slide 31](#s31) |
| 贝叶斯公式（先验、似然、后验） | 朴素贝叶斯、信念网络 | [Slide 32](#s32) |
| 独立与条件独立 | 朴素贝叶斯、信念网络 | [Slide 33](#s33) |
| 有向无环图（父节点、后代） | 信念网络 | [Slide 45](#s45) |
| 全概率公式（对未知变量求和） | 信念网络推断 | [Slide 49](#s49) |
| 欧氏距离 | 最近邻 | [Slide 55](#s55) |

!!! tip "考试重要程度：高"
    根据本站收录的历年试卷和作业，本章几乎每年都出大题：

    - **CART 建树（Gini）**：2020 Final Q2（20 分）、2026 HW2 Q3、历年 HW2 Q6；
    - **C4.5 建树 / C4.5 与 ID3 的区别**：2026 HW2 Q3(b)、历年 HW2 Q7、历年课堂练习 EX05 Q1；
    - **ID3 与 CART 的排序是否一致（构造反例）**：2019 Final Q9a；
    - **读决策树做预测**：2019 Final Q3b（三棵树投票）；
    - **贝叶斯信念网络推断 + 缺点**：2020 Final Q7（20 分）、2026 HW2 Q4、历年 HW2 Q8、EX05 Q2；
    - **k-NN**：2019 Final Q4b（3-NN）、2026 HW2 Q5a；
    - **信息增益**还会在 L14 的 Hoeffding Tree 题里再考一次（2019 Final Q7b、2022 Final Q8b）。

    所以本章的每一个手算例子都要会**独立重算**，并能用英文写出步骤。

**四种分类器一张表看懂**

| | 决策树 | 朴素贝叶斯 | 贝叶斯信念网络 | k-NN |
|---|---|---|---|---|
| 学到的"模型" | 一棵 if-then 树 | 先验 $P(C)$ + 每个属性的 $P(x_i\mid C)$ | 有向无环图 + 每个节点的条件概率表 | 没有模型，存下全部训练数据 |
| 怎么预测 | 从根走到叶子，取叶子里的多数类 | 选后验概率最大的类 | 用概率规则算后验，选大的 | 找最近的 $k$ 个邻居投票 |
| 关键公式 | 熵、Gain、SplitInfo、Gini | 贝叶斯公式 + 条件独立假设 | 条件独立性质 + 全概率公式 + 贝叶斯公式 | 距离 |
| 典型考法 | 手工建树、比较三种度量 | 手算后验 | 手算后验、说缺点 | 算距离、投票 |

---

## 分类问题入门 { #sec-1-classification-intro }

### Slide 1 · 标题页：Classification { #s1 }

![L08 Slide 1](../assets/slides/L08/s001.jpg){ .slide loading=lazy }

本章标题是**分类 (Classification)**，由 Raymond Wong 准备并讲授。页面注明：决策树部分的例子借自 LW Chan 的讲义，后面那张 Race / Income / Child / Insurance 小表就出自这里。

### Slide 2 · 什么是分类：用一棵决策树预测 { #s2 }

![L08 Slide 2](../assets/slides/L08/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

左上角绿框写着 "Suppose there is a person."，下面是这个人的记录：

| Race | Income | Child | Insurance |
|---|---|---|---|
| white | high | no | **?** |

Insurance 是问号，表示我们**不知道**他会不会买保险，想预测出来。

右边粉色框里是一棵**决策树 (decision tree)**（下方气泡标注 "Decision tree"）：

```text
                 root
          child=yes / \ child=no
                   /   \
   [100% Yes, 0% No]    ( )
                 Income=high / \ Income=low
                            /   \
          [100% Yes, 0% No]       [0% Yes, 100% No]
```

- **根节点 (root)** 先问 "child 是 yes 还是 no？"
- child=yes 的分支直接到一个**叶子节点 (leaf node)**，标着 "100% Yes, 0% No"；
- child=no 的分支到一个**内部节点 (internal node)**，再问 "Income 是 high 还是 low？"：Income=high 的叶子是 "100% Yes, 0% No"，Income=low 的叶子是 "0% Yes, 100% No"。

**怎么用这棵树预测**：从根往下走。这个人 child=no，走右边；Income=high，走左边，到达叶子 "100% Yes"，所以**预测 Insurance = Yes**。

叶子上的百分比是"训练时落到这个叶子的记录里，各类各占多少"（第 14、17 页会看到具体是哪些记录）。预测时取**占多数的类**。

**为什么要这样**：决策树把"怎么判断"写成一串 if-then 问题，人能直接看懂。这棵树等价于三条规则：

- IF child = yes THEN Insurance = yes
- IF child = no AND Income = high THEN Insurance = yes
- IF child = no AND Income = low THEN Insurance = no

注意树里**没有用到 Race**：建树时会自动挑最有用的属性，没用的属性可以不出现（第 12–17 页会算出 Race 的"有用程度"最低）。

!!! tip "考点"
    给一棵（或几棵）决策树，让你预测新记录的类别，例如 2019 Final Q3b 给三棵树、用多数投票预测。做法就是从根走到叶，答题时写出路径：*"Since Child = no, we go to the right branch; since Income = high, we reach the leaf with 100% Yes. Thus, we predict Insurance = Yes."*

### Slide 3 · 训练集 → 决策树 → 预测测试数据 { #s3 }

![L08 Slide 3](../assets/slides/L08/s003.jpg){ .slide loading=lazy }

**这一页在说什么**

在第 2 页的基础上加了两样东西：

1. 左下角是 8 条记录的**训练集 (Training set)**（就是导学里的那张表），一个红色大箭头指向右边的决策树，意思是"**决策树是从训练集里学出来的**"；
2. 那条待预测的新记录被气泡标为**测试集 (Test set)**。

所以分类分两步：

| 步骤 | 输入 | 输出 |
|---|---|---|
| ① 训练 / 建模 (training) | 训练集：属性 + **已知**标签 | 一个模型（这里是决策树） |
| ② 预测 / 测试 (prediction) | 新记录：只有属性，标签**未知** | 预测出的标签 |

**核对这棵树和训练集是否一致**（把记录编号 1–8）：

- child=yes 的记录是 2、3、4，Insurance 全是 yes，对应 "100% Yes"；
- child=no 且 Income=high 的只有记录 1，Insurance=yes，对应 "100% Yes"；
- child=no 且 Income=low 的是 5、6、7、8，全是 no，对应 "100% No"。

这棵树在训练集上 8 条全对。第 12–17 页会一步步把它算出来。

!!! note "前置知识：分类里的基本名词"
    - **记录 / 元组 (record / tuple)**：表里的一行，代表一个对象（一个客户）。
    - **属性 (attribute)**：表里的一列，例如 Race、Income、Child。用来做预测的属性也叫**输入属性 (input attribute)**。
    - **类标签 / 目标属性 (class label / target attribute)**：要预测的那一列，这里是 Insurance，取值 yes / no，每个取值叫一个**类 (class)**。
    - **训练集 (training set)**：标签已知、用来建模的记录。
    - **测试集 (test set)**：本课件里指标签未知、要预测的新记录。补充：在一般的机器学习实践中，测试集通常有真实标签，用来衡量模型准确率；本课件只是用它指代"要预测的数据"。
    - **有监督学习 (supervised learning)**：训练数据带标签，学习"属性 → 标签"的映射。

!!! tip "考点"
    简答题可能问 "What is classification?"，标准答法：*"Classification is a supervised learning task. Given a training set in which each record has some attributes and a known class label, we build a model (e.g., a decision tree). Then we use the model to predict the class label of new records whose labels are unknown."*


!!! quote "2026 课上老师补充（9 Oct）"
    **用全班调查讲"分类"是什么**

    老师上课现场做了一张表：每位同学一行，列是"是否使用 WhatsApp、Facebook、QQ、WeChat、Renren、IG、Discord"（绿色括号标为 **input attribute 输入属性**），最后一列是 "Mainland China"（是否来自内地，红字标为 **goal / target attribute 目标属性**）。红框圈住的前 9 行是**训练数据**；绿线下面又加了 3 位新同学，是要预测的**新数据**。

    老师从训练数据里读出两条最简单的"规则"（绿字）：

    - if QQ = No，then Mainland China = No，conf = 100%（训练数据里 QQ = No 的只有 1 人，他不是内地同学，1/1 = 100%）；
    - if QQ = Yes，then Mainland China 只有 50%（QQ = Yes 的 8 人里有 4 人是内地同学；板书旁边写的 "conf = 4/9" 与 50% 对不上，按 4/8 = 50% 理解即可）。

    然后把规则用到 3 位新同学身上：QQ = No 的直接预测 No；QQ = Yes 的只能说一半一半。

    **小白解读**：这就是分类的完整流程。

    1. 有一张带"答案列"（目标属性）的历史表，叫**训练集 (training set)**；
    2. 从训练集里学出"输入属性 → 目标属性"的规律（这里是只看 QQ 一个属性的规则；决策树就是把很多条这样的规则组合起来）；
    3. 用学到的规律预测**新记录 (test data)** 的目标属性。

    规则后面的 conf（置信度）和 L02 关联规则里的 confidence 是同一个意思：满足"if"部分的记录中，有多大比例也满足"then"部分。

### Slide 4 · 应用（一）：保险、营销、银行贷款 { #s4 }

![L08 Slide 4](../assets/slides/L08/s004.jpg){ .slide loading=lazy }

这一页列出三个应用，句式都是"根据客户的属性，判断 ……"：

| 应用 | 属性（输入） | 要预测的类标签 |
|---|---|---|
| Insurance（保险） | 客户属性（年龄、收入、有无孩子……） | 是否会买保险单 (insurance policy)：yes / no |
| Marketing（营销） | 客户属性 | 是否会买某个产品（如电脑）：yes / no |
| Bank Loan（银行贷款） | 客户属性 | 是 "risky"（高风险）还是 "safe"（安全）客户 |

三者的共同点：都有**历史客户**（结果已知）可以当训练集，都要对**新客户**预测一个**离散的类别**。

### Slide 5 · 应用（二）：网络安全、软件工程 { #s5 }

![L08 Slide 5](../assets/slides/L08/s005.jpg){ .slide loading=lazy }

再列两个应用：

| 应用 | 属性（输入） | 要预测的类标签 |
|---|---|---|
| Network（网络） | 网络流量模式 (traffic patterns) | 该模式是否与"安全攻击 (security attacks)"有关：攻击 / 正常 |
| Software（软件） | 程序员的经验 | 哪些程序员能修好某类 bug：能 / 不能 |

这两页想说明：只要有"带结果的历史数据 + 要对新对象下一个类别判断"，就是分类问题。

### Slide 6 · 分类与聚类的异同 (Same/Difference) { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：页面只列了两个词 Classification 和 Clustering，标题是 "Same/Difference"，是老师在课上让大家讨论的问题：分类和聚类有什么相同、有什么不同？下面补全标准答案。

**相同点**

- 都是把数据记录分到若干"组"里（分类的组叫"类"，聚类的组叫"簇"）；
- 都依据记录的属性值，让"相似"的记录落在同一组。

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
    **分类 vs 聚类（板书原文）**

    - Similarity: do data analysis
    - Clustering: We do not have this "explicit" target attr.
    - Classification: We have an "explicit" target attr.

    **小白解读**：两者都是"数据分析"，都想把相似的记录归到一起。区别只有一个：分类的训练数据里**有明确的目标属性**（比如 Insurance = yes/no，相当于老师给了标准答案），所以叫**有监督 (supervised)**；聚类**没有**目标属性，算法只能自己根据相似度把数据分组，所以叫**无监督 (unsupervised)**。

    **考场英文答法**：*Similarity: both of them perform data analysis (grouping similar records). Difference: in classification, there is an explicit target attribute (class label) in the training data; in clustering, there is no explicit target attribute.*

### Slide 7 · 三类分类方法（路线图：决策树） { #s7 }

![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }

本章讲三类分类方法 (Classification Methods)：**决策树 (Decision Tree)**、**贝叶斯分类器 (Bayesian Classifier)**、**最近邻分类器 (Nearest Neighbor Classifier)**。黄色虚线圈住 "Decision Tree"，表示接下来先讲决策树。这张路线图会在第 28 页（贝叶斯）和第 52 页（最近邻）再次出现。

---

## 决策树（一）：ID3 与熵 { #sec-1-decision-tree-id3 }

### Slide 8 · 三种决策树算法：ID3、C4.5、CART { #s8 }

![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：本课程讲三种决策树算法，气泡给出名字的来历：

| 算法 | 名字含义（气泡） | 选分裂属性时用的"不纯度度量 (impurity measurement)" | 讲解页 |
|---|---|---|---|
| **ID3** | **I**terative **D**ichotomiser（迭代二分器） | 信息增益（基于熵） | 第 9–19 页 |
| **C4.5** | 气泡里突出 **C**lassification 的 C | 信息增益 ÷ SplitInfo（增益率） | 第 20–23 页 |
| **CART** | **C**lassification **A**nd **R**egression **T**rees（分类与回归树） | Gini 指数 | 第 24–27 页 |

黄色虚线圈住 ID3，表示先讲 ID3。

**三者的共同骨架**：都是**自顶向下、贪心 (greedy)、递归**地建树。在当前节点上，把每个候选属性都"试分"一次，用某个度量打分，选最好的属性来分裂；然后对每个子节点重复，直到满足终止条件（第 19 页）。**三者唯一的区别在于"打分公式"**，所以第 20–27 页只换公式、不换流程。

补充（课件未写）：ID3 和 C4.5 由 Ross Quinlan 提出，C4.5 是 ID3 的改进版；CART 由 Breiman 等人提出，也能做回归。本课程只考它们的打分公式。

### Slide 9 · 熵的引例：32 个等可能结果需要 5 比特 { #s9 }

![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

**这一页在说什么**（Example 1）

- 有一个随机变量，在 **32 个结果**上**均匀分布 (uniform distribution)**，即每个结果的概率都是 $\frac{1}{32}$；
- 要给每个结果一个"标签"来区分它们，标签必须能取 32 个不同的值；
- 所以 **5 位的比特串 (5 bit strings)** 就够了：$2^5=32$，从 00000 到 11111 正好 32 个。

**为什么讲这个**：这是"熵 (entropy)"的直观来源。**熵 = 平均要用多少个比特 (bit) 才能说清楚结果是哪一个。** 用下一页的公式算这个均匀分布的熵：

$$
I(P)=-\sum_{i=1}^{32}\frac{1}{32}\log_2\frac{1}{32}=-32\times\frac{1}{32}\times(-5)=5
$$

正好等于 5 比特，和"5 位比特串够用"一致。结果越多、越均匀，越难猜，需要的比特越多，熵越大。

!!! note "前置知识：以 2 为底的对数"
    - 定义：$\log_2 x=y$ 当且仅当 $2^y=x$。例如 $\log_2 32=5$，因为 $2^5=32$。
    - 常用值：$\log_2 1=0$，$\log_2 2=1$，$\log_2 4=2$，$\log_2 8=3$；$\log_2\frac{1}{2}=-1$，$\log_2\frac{1}{4}=-2$；$\log_2 3\approx 1.5850$，$\log_2 5\approx 2.3219$。
    - 运算律：$\log_2(ab)=\log_2 a+\log_2 b$，$\log_2\frac{a}{b}=\log_2 a-\log_2 b$，所以 $-\log_2 p=\log_2\frac{1}{p}$。
    - 计算器上没有 $\log_2$ 键时用换底公式：$\log_2 x=\frac{\ln x}{\ln 2}=\frac{\log_{10}x}{\log_{10}2}$。例如 $\log_2 3=\frac{\ln 3}{\ln 2}=\frac{1.0986}{0.6931}\approx 1.5850$。
    - 当 $0<p<1$ 时 $\log_2 p<0$，所以熵公式前面要加负号，让结果为正。


!!! quote "2026 课上老师补充（9 Oct）"
    **32 个等可能结果需要 5 比特**

    老师把第 9 页的例子写成一张对照表：

    | 比特串 | 结果 |
    |---|---|
    | 00000 | $o_0$ |
    | 00001 | $o_1$ |
    | 00010 | $o_2$ |
    | 00011 | $o_3$ |
    | ⋮ | ⋮ |
    | 11111 | $o_{31}$ |

    **小白解读**：5 位二进制一共有 $2^5=32$ 种写法，正好给 32 个结果每个一个"编号"。32 个结果等可能时，平均要用 $\log_2 32=5$ 个比特才能说清"发生了哪一个"，这个 5 就是这个均匀分布的**熵**。熵可以理解为"描述结果平均需要多少比特"：结果越难猜，需要的比特越多，熵越大。

### Slide 10 · 熵的定义 { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

**这一页在说什么**

- **熵 (Entropy)** 用来衡量一个节点"有多 informative"（有多确定、多纯）。
- 给定概率分布 $P=(p_1,p_2,\dots,p_n)$，这个分布所传达的**信息量 (Information)**，也叫 $P$ 的**熵**，定义为：

$$
I(P)=-\left(p_1\log p_1+p_2\log p_2+\cdots+p_n\log p_n\right)=-\sum_{i=1}^{n}p_i\log_2 p_i
$$

- **所有对数都以 2 为底** (All logarithms here are in base 2)。

**在决策树里 $P$ 是什么**：$P$ 是某个节点里**各个类所占的比例**。例如根节点有 8 条记录，4 条 yes、4 条 no，所以 $P=(\frac{4}{8},\frac{4}{8})=(0.5,0.5)$。

!!! note "前置知识：概率分布与 0 log 0 = 0"
    - **概率分布 (probability distribution)** $P=(p_1,\dots,p_n)$ 满足两条：每个 $p_i\ge 0$，并且 $p_1+p_2+\cdots+p_n=1$。
    - $\log 0$ 没有定义（趋于 $-\infty$），但当 $p\to 0$ 时 $p\log_2 p\to 0$。所以**约定 $0\log 0=0$**：概率为 0 的类对熵没有贡献。第 13、14 页就写了 "$-1\log 1-0\log 0=0$"。
    - 每一项 $-p_i\log_2 p_i\ge 0$（因为 $\log_2 p_i\le 0$），所以 $I(P)\ge 0$。
    - 范围：$0\le I(P)\le\log_2 n$。所有概率集中在一个类上时取 0（最纯）；均匀分布时取 $\log_2 n$（最乱）。两个类时最大值是 $\log_2 2=1$。

!!! warning "易错点"
    - 对数**必须以 2 为底**。考试中如果同一题还出现 Hoeffding bound（L14），那里的 $\ln$ 是自然对数，而信息增益里的 $\log$ 是以 2 为底，两者不能混用（2019 Final Q7b 题干特意强调过）。
    - 公式前面的负号不能丢；算出负的熵一定是算错了。

### Slide 11 · 熵的三个例子：越小越"有信息" { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：三个例子加两句结论。

**逐个手算**

1. $P=(0.5,0.5)$：

    $$
    I(P)=-(0.5\log_2 0.5+0.5\log_2 0.5)=-(0.5\times(-1)+0.5\times(-1))=1
    $$

2. $P=(0.67,0.33)$，它其实是 $(\frac{2}{3},\frac{1}{3})$ 的近似：

    $$
    I(P)=\frac{2}{3}\log_2\frac{3}{2}+\frac{1}{3}\log_2 3=\frac{2}{3}\times 0.5850+\frac{1}{3}\times 1.5850=0.3900+0.5283=0.9183\approx 0.92
    $$

    （如果真的用 0.67 和 0.33 代入，得到 $0.9149\approx 0.91$。课件的 0.92 对应精确的 $\frac{2}{3},\frac{1}{3}$。）

3. $P=(1,0)$：$I(P)=-(1\times\log_2 1+0\log 0)=-(0+0)=0$。

**两句结论**

- "The entropy is a way to measure the amount of information."：熵是衡量信息量的一种方式。
- "**The smaller the entropy, the more informative we have.**"：熵越小，我们掌握的信息越确定。$(1,0)$ 表示"一定是第一类"，熵为 0，完全确定；$(0.5,0.5)$ 表示"一半一半"，熵为 1，最不确定。

**两类时熵随比例变化**（记住几个值，考试时能少按计算器）：

| 少数类比例 $p$ | 0 | 0.1 | 0.2 | 0.25 | 1/3 | 0.5 |
|---|---|---|---|---|---|---|
| $I(p,1-p)$ | 0 | 0.4690 | 0.7219 | 0.8113 | 0.9183 | 1 |

曲线关于 $p=0.5$ 对称，在 0.5 处最大。

!!! info "直观理解：为什么决策树要找熵小的子节点"
    决策树的叶子要能"拍板"说出一个类。如果一个节点里全是 yes（熵 = 0），到这里就能确定地预测 yes；如果一半 yes 一半 no（熵 = 1），到这里还是猜不出来。所以分裂节点时，要选一个属性，让分出来的子节点**熵尽量小、尽量纯**。下一页起就是把这个想法量化。

!!! warning "易错点"
    熵衡量的是**不确定性 / 不纯度 (impurity)**。"熵大 = 信息多"是错的说法。按本课件的说法，熵越**小**越 informative。

### Slide 12 · 根节点：Info(T) 与属性 Race 的信息增益 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：在整张训练表 $T$（8 条记录）上，计算"如果用 Race 来分裂根节点，能减少多少熵"。

**Step 1：根节点本身的熵。** 8 条里 yes 4 条（1–4）、no 4 条（5–8）：

$$
\text{Info}(T)=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=1
$$

**Step 2：按 Race 把 $T$ 分成两份，各算熵。**

| 子集 | 包含的记录 | Insurance yes | Insurance no | 分布 | 熵 |
|---|---|---|---|---|---|
| $T_{\text{black}}$ | 1, 5, 6, 7 | 1（记录 1） | 3 | $(\frac{1}{4},\frac{3}{4})$ | 0.8113 |
| $T_{\text{white}}$ | 2, 3, 4, 8 | 3 | 1（记录 8） | $(\frac{3}{4},\frac{1}{4})$ | 0.8113 |

0.8113 的算法（课件写成 $-\frac{3}{4}\log\frac{3}{4}-\frac{1}{4}\log\frac{1}{4}$，各项顺序不影响结果）：

$$
\begin{aligned}
\text{Info}(T_{\text{black}})&=-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{4}\log_2\frac{1}{4}=\frac{3}{4}\log_2\frac{4}{3}+\frac{1}{4}\log_2 4\\
&=0.75\times 0.4150+0.25\times 2=0.3113+0.5=0.8113
\end{aligned}
$$

$T_{\text{white}}$ 的比例正好对调，熵也是 0.8113。

**Step 3：按子集大小加权平均，得到"用 Race 分裂后的期望熵"。** black、white 各 4 条，权重都是 $\frac{4}{8}=\frac{1}{2}$：

$$
\text{Info}(\text{Race},T)=\frac{1}{2}\times 0.8113+\frac{1}{2}\times 0.8113=0.8113
$$

**Step 4：信息增益 = 分裂前的熵 − 分裂后的期望熵。**

$$
\text{Gain}(\text{Race},T)=\text{Info}(T)-\text{Info}(\text{Race},T)=1-0.8113=0.1887
$$

页面底部的黄框记下：For attribute Race，Gain(Race, T) = 0.1887。

**一般公式**（属性 $A$ 的取值为 $v$，$T_v$ 是 $T$ 中 $A=v$ 的记录，$\lvert T_v\rvert$ 是其记录数）：

$$
\text{Info}(A,T)=\sum_{v}\frac{\lvert T_v\rvert}{\lvert T\rvert}\,\text{Info}(T_v),\qquad \text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)
$$

!!! note "前置知识：加权平均"
    有几组数据，每组有一个值 $x_k$ 和一个权重 $w_k$（权重非负、加起来等于 1），加权平均就是 $\sum_k w_k x_k$。这里的权重是"子集记录数 / 总记录数"，意思是：一条随机记录有 $\frac{\lvert T_v\rvert}{\lvert T\rvert}$ 的概率掉进子集 $T_v$。所以 $\text{Info}(A,T)$ 是"用 $A$ 分裂之后，平均还剩多少不确定性"。

!!! info "直观理解"
    Gain 衡量的是"知道了属性 $A$ 的值之后，关于类标签的不确定性减少了多少"。Race 只把 50/50 变成 25/75，纯度提升不多，所以 Gain 只有 0.1887。

### Slide 13 · 属性 Income 的信息增益 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：同样的流程，这次按 Income 分裂。$\text{Info}(T)=1$ 不变。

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

注意权重：high 有 2 条，占 $\frac{2}{8}=\frac{1}{4}$；low 有 6 条，占 $\frac{6}{8}=\frac{3}{4}$。课件写成 ¼ 和 ¾。

页面底部黄框累积记录：Gain(Race, T) = 0.1887，Gain(Income, T) = 0.3113。Income 比 Race 好，因为它分出了一个完全纯的子集 $T_{\text{high}}$。

### Slide 14 · 属性 Child 增益最大 → 用 Child 分裂根节点 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

**这一页在说什么**：右边表格给 8 条记录标上了编号 1–8。下面算 Child，左上角画出用 Child 分裂后的树。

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

**比较三个属性**（页面底部三个黄框）：

| 属性 | Gain |
|---|---|
| Race | 0.1887 |
| Income | 0.3113 |
| **Child** | **0.5488**（红圈，最大） |

**所以根节点按 Child 分裂。** 左上角的树：

- child=yes 分支是记录 {2, 3, 4}，"Insurance: 3 Yes; 0 No"，即 100% Yes、0% No。这个节点已经纯了，成为叶子。
- child=no 分支是记录 {1, 5, 6, 7, 8}，"Insurance: 1 Yes; 4 No"（红圈），即 20% Yes、80% No。这个节点还不纯，要**继续分裂**。

**接下来怎么做**：对 child=no 这个节点，用它自己的 5 条记录、在**剩下的属性** Race 和 Income 中再选一次（Child 在这条路径上已经用过，节点内所有记录的 Child 都是 no，再用它没有意义）。

!!! tip "考点"
    手工建树题的标准写法：每个节点先写 Info(T)，再对每个候选属性写出每个子集的 Info、加权的 Info(A, T) 和 Gain(A, T)，最后写一句 *"Since Gain(Child, T) is the largest, we choose attribute Child for splitting."*（ID3 中 Gain 最大的属性被选来分裂。）

!!! warning "易错点"
    - 权重是**子集记录数 / 当前节点记录数**，不是 ½ 平均。Child 的权重是 $\frac{3}{8}$ 和 $\frac{5}{8}$。
    - 数 yes / no 时要按**行**核对，不要只看一列。例如记录 1 是 child=no 但 Insurance=yes，它让 $T_{\text{no}}$ 不纯。


!!! quote "2026 课上老师补充（9 Oct）"
    **ID3 计算信息增益的"套路图"（Race / Income / Child）**

    老师把第 12–14 页的计算画成三棵小树，记录编号按课件表格顺序（1 = black/high/no/yes，……，8 = white/low/no/no）：

    ```text
    根节点 {1,2,...,8}，熵记为 entropy_0

    按 Race 分：     Race=black → {1,5,6,7}     Race=white → {2,3,4,8}
    按 Income 分：   Income=high → {1,2}        Income=low → {3,4,5,6,7,8}
    按 Child 分：    Child=yes → {2,3,4}        Child=no → {1,5,6,7,8}
    ```

    $$
    \begin{aligned}
    \text{entropy}_{\text{Race}}&=\tfrac{4}{8}\times\text{entropy}_{\text{black}}+\tfrac{4}{8}\times\text{entropy}_{\text{white}},&\text{Gain}_{\text{Race}}&=\text{entropy}_0-\text{entropy}_{\text{Race}}\\
    \text{entropy}_{\text{Income}}&=\tfrac{2}{8}\times\text{entropy}_{\text{high}}+\tfrac{6}{8}\times\text{entropy}_{\text{low}},&\text{Gain}_{\text{Income}}&=\text{entropy}_0-\text{entropy}_{\text{Income}}\\
    \text{entropy}_{\text{Child}}&=\bigcirc\times\bigcirc+\bigcirc\times\bigcirc,&\text{Gain}_{\text{Child}}&=\text{entropy}_0-\text{entropy}_{\text{Child}}
    \end{aligned}
    $$

    Child 那一行老师故意留了空圈让同学自己填。填好是 $\text{entropy}_{\text{Child}}=\tfrac{3}{8}\times\text{entropy}_{\text{yes}}+\tfrac{5}{8}\times\text{entropy}_{\text{no}}=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.7219=0.4512$。

    **小白解读**：套路永远是三步：① 按属性取值把记录分组；② 每组算熵，再按"组大小 / 总数"加权平均；③ 用父节点的熵减去加权平均，得到 Gain。权重就是每组记录数除以 8。课件的结果是 Gain(Race) = 0.1887、Gain(Income) = 0.3113、Gain(Child) = 0.5488，Child 最大，所以根节点按 Child 分裂。

### Slide 15 · 第二层（child=no 分支）：Race 的增益 { #s15 }

![L08 Slide 15](../assets/slides/L08/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：现在只看 child=no 节点，**$T$ 被重新定义为这个节点里的 5 条记录 {1, 5, 6, 7, 8}**（1 yes、4 no）。

**当前节点的熵**：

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

（精确值：$\frac{4}{5}\times 0.811278=0.649022$，$0.721928-0.649022=0.072906$。）

!!! warning "易错点"
    到了第二层，$\text{Info}(T)$ 要用**当前节点**的类分布重算（这里是 0.7219，不再是 1），权重的分母也变成当前节点的记录数 5。直接沿用根节点的 $\text{Info}(T)=1$ 是常见错误。

### Slides 16–17 · 第二层：Income 增益最大 → 按 Income 分裂 { #s16 }
<span id="s17"></span>

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }
    ![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

**这两页在说什么**

**第 16 页**：在同一个 child=no 节点（$T=\{1,5,6,7,8\}$，$\text{Info}(T)=0.7219$）上算 Income：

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

黄框对比：Gain(Race, T) = 0.0729，Gain(Income, T) = **0.7219**（红圈）。Income 的增益等于 $\text{Info}(T)$ 本身，这已经是能达到的**最大值**：分裂后两个子集都完全纯。所以按 Income 分裂。

**第 17 页**：树长出新的一层。child=no 节点下面：

- Income=high 分支是记录 {1}，"Insurance: 1 Yes; 0 No"，即 100% Yes、0% No；
- Income=low 分支是记录 {5, 6, 7, 8}，"Insurance: 0 Yes; 4 No"，即 0% Yes、100% No。

两个子节点都纯了，全部成为叶子，建树结束。

**为什么这里不算 Child**：这个节点里 5 条记录的 Child 全是 no，按 Child 分只有一个子集，$\text{Info}(\text{Child},T)=\text{Info}(T)$，Gain = 0，没有意义。而且 Child 已经在这条路径上用过了。

!!! abstract "本页小结：ID3 在这张表上的完整计算"
    | 节点 | 记录 | Info(T) | Gain(Race) | Gain(Income) | Gain(Child) | 选择 |
    |---|---|---|---|---|---|---|
    | 根 | 1–8 | 1 | 0.1887 | 0.3113 | **0.5488** | Child |
    | child=no | 1, 5, 6, 7, 8 | 0.7219 | 0.0729 | **0.7219** | —（已用） | Income |
    | child=yes | 2, 3, 4 | 0 | — | — | — | 纯，叶子（Yes） |

### Slide 18 · 最终的决策树与新样本的预测 { #s18 }

![L08 Slide 18](../assets/slides/L08/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：左上角是建好的**决策树**（气泡 "Decision tree"），和第 2 页那棵完全一样，右边是带编号 1–8 的训练表。下面回到最初的问题："Suppose there is a new person." (Race=white, Income=high, Child=no, Insurance=?)。

**预测**：child=no，走右边；Income=high，走左边，到达叶子 100% Yes，所以**预测 Insurance = yes**。

到这里第 2–3 页留下的"树是怎么来的"就讲完了：根节点 Child 的 Gain 最大（0.5488），child=no 节点上 Income 的 Gain 最大（0.7219）。Race 在两层都输了，所以没出现在树里。

!!! info "直观理解（补充）"
    预测这个人时，用到的叶子 Income=high 里只有 1 条训练记录（记录 1）。"只凭一条记录下结论"并不稳妥，这就是**过拟合 (overfitting)** 的风险：树长得太细，会把训练数据里的偶然现象当成规律。下一页的终止条件就是用来限制树长得太细的。

### Slide 19 · 什么时候停止分裂：终止条件 { #s19 }

![L08 Slide 19](../assets/slides/L08/s019.jpg){ .slide loading=lazy }

**这一页在说什么**：同一棵树和表格，下方绿框问 "**Termination Criteria?**"（终止条件是什么？），气泡给出两个例子：

- **e.g., height of the tree**：树的高度。规定最大深度，到了就不再分；
- **e.g., accuracy of each node**：每个节点的准确率。如果某个节点里多数类已经占到足够高的比例（例如 ≥ 80%），就不再分。

**再补充几个"自然"终止的情况**（建树算法本身就会停）：

1. 节点已经**纯**了（所有记录同一类），本例的四个叶子都属于这种情况；
2. 没有可用的属性了（这条路径上所有属性都用过）；
3. 节点里没有记录了。

**叶子的预测值**：停下来的节点成为叶子，用其中的**多数类 (majority class)** 作为预测；叶子上的百分比就是各类所占比例。

**ID3 完整流程**（C4.5、CART 只是把第 2 步的打分公式换掉）：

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

### Slide 20 · 路线图：C4.5 { #s20 }

![L08 Slide 20](../assets/slides/L08/s020.jpg){ .slide loading=lazy }

又回到第 8 页的列表（ID3、C4.5、CART），这次黄色虚线圈住 **C4.5**，表示 ID3 讲完了，接下来讲 C4.5。

### Slide 21 · C4.5：用 SplitInfo 惩罚多值属性 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：并排给出两种算法的"不纯度度量 (Impurity Measurement)"：

- **ID3**：$\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$
- **C4.5**：

$$
\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)},\qquad \text{SplitInfo}(A)=-\sum_{v\in A}p(v)\log_2 p(v)
$$

其中 $v$ 取遍属性 $A$ 的所有取值，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ 是当前节点里 $A=v$ 的记录所占比例。

**SplitInfo 是什么**：它就是"属性 $A$ 的取值分布"的熵。注意，它看的是**属性值**的分布，**不是类标签**的分布。属性取值越多、分得越均匀，SplitInfo 越大。

**为什么要除以 SplitInfo**：ID3 的信息增益**偏爱取值多的属性**。极端例子：给表加一列"客户编号 ID"（8 条记录 8 个不同值）。

- 按 ID 分，每个子集只有 1 条记录，必然纯，$\text{Info}(\text{ID},T)=0$；
- ID3：$\text{Gain}(\text{ID},T)=1-0=1$，是所有属性里最大的，ID3 会选 ID 分裂根节点；
- 但这棵树毫无用处：新客户的 ID 是新的，在树里找不到分支（严重过拟合）。

C4.5 除以 $\text{SplitInfo}(\text{ID})=-8\times\frac{1}{8}\log_2\frac{1}{8}=\log_2 8=3$，增益率只有 $\frac{1}{3}\approx 0.333$，比 Child 的 0.5750（第 23 页）还小，ID 就不会被选中了。

!!! note "课件的记号"
    课件在 C4.5 里仍然把这个比值叫 "Gain(A, T)"，文献里通常叫**增益率 (gain ratio)**。考试题目会写 "Gain(Child, T) in C4.5"，按课件的意思计算比值即可。

!!! tip "考点"
    2026 HW2 Q3(b) 原题："What is the difference between the C4.5 decision tree and the ID3 decision tree? Why is there a difference?" 官方答案要点：

    *Difference: the definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo.*

    *Reason: in ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.*

!!! warning "易错点"
    - SplitInfo 用的是**属性取值的比例**（如 high 占 2/8、low 占 6/8），不是 yes / no 的比例。
    - 补充：如果某属性在当前节点只有一个取值，SplitInfo = 0，比值无定义；这种属性本来就不能分裂节点，直接排除即可。

### Slide 22 · C4.5 例子：属性 Race { #s22 }

![L08 Slide 22](../assets/slides/L08/s022.jpg){ .slide loading=lazy }

**这一页在说什么**：回到根节点（8 条记录），用 C4.5 的公式算 Race。前面几行和第 12 页完全一样：

$$
\text{Info}(T)=1,\quad \text{Info}(T_{\text{black}})=\text{Info}(T_{\text{white}})=0.8113,\quad \text{Info}(\text{Race},T)=0.8113
$$

新增的是 SplitInfo。Race 有 black 4 条、white 4 条：

$$
\text{SplitInfo}(\text{Race})=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=1
$$

$$
\text{Gain}(\text{Race},T)=\frac{\text{Info}(T)-\text{Info}(\text{Race},T)}{\text{SplitInfo}(\text{Race})}=\frac{1-0.8113}{1}=0.1887
$$

因为 SplitInfo 恰好是 1，C4.5 的值和 ID3 一样，都是 0.1887。

### Slide 23 · C4.5 例子：Income（以及留空的 Child） { #s23 }

![L08 Slide 23](../assets/slides/L08/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：用 C4.5 算 Income。前面和第 13 页相同，$\text{Info}(\text{Income},T)=0.6887$。Income 有 high 2 条、low 6 条：

$$
\text{SplitInfo}(\text{Income})=-\frac{2}{8}\log_2\frac{2}{8}-\frac{6}{8}\log_2\frac{6}{8}=0.25\times 2+0.75\times 0.4150=0.8113
$$

$$
\text{Gain}(\text{Income},T)=\frac{1-0.6887}{0.8113}=\frac{0.3113}{0.8113}=0.3837
$$

黄框汇总：Gain(Race, T) = 0.1887，Gain(Income, T) = 0.3837，**Gain(Child, T) = ?**（留作练习）。

**补全 Child（历年课堂练习 EX05 Q1(a) 的官方答案就是 0.5750）**：Child 有 yes 3 条、no 5 条，$\text{Info}(\text{Child},T)=0.4512$（第 14 页）。

$$
\begin{aligned}
\text{SplitInfo}(\text{Child})&=-\frac{3}{8}\log_2\frac{3}{8}-\frac{5}{8}\log_2\frac{5}{8}=0.375\times 1.4150+0.625\times 0.6781=0.5306+0.4238=0.9544\\
\text{Gain}(\text{Child},T)&=\frac{1-0.4512}{0.9544}=\frac{0.5488}{0.9544}=0.5750
\end{aligned}
$$

所以 C4.5 在根节点也选 **Child**（0.5750 > 0.3837 > 0.1887）。

**第二层（本站补充，验证 C4.5 建出的树）**：child=no 节点 $T=\{1,5,6,7,8\}$。

| 属性 | ID3 Gain | 取值分布 | SplitInfo | C4.5 Gain |
|---|---|---|---|---|
| Race | 0.0729 | black 4、white 1 | $H(\frac{4}{5},\frac{1}{5})=0.7219$ | $0.0729/0.7219=0.1010$ |
| Income | 0.7219 | high 1、low 4 | $H(\frac{1}{5},\frac{4}{5})=0.7219$ | $0.7219/0.7219=1$ |

选 Income，得到和 ID3 **完全相同的树**。

!!! warning "易错点"
    - C4.5 的值**可能比 ID3 的还大**（Income：0.3837 > 0.3113），因为 SplitInfo 可以小于 1。"惩罚"是相对的：取值越多、越均匀的属性，被除的数越大。
    - 别忘了除以 SplitInfo，这是 EX05 Q1 官方解答特别提醒的陷阱。

---


!!! quote "2026 课上老师补充（14 Oct）"
    **为什么 C4.5 要惩罚取值多的属性：Child vs "ID"**

    老师在保险表里只留 Child 和一个新造的属性 ID（每条记录一个编号），并标注：Child 有 "2 distinct values"，ID 有 "'many' distinct values"。直觉（红字）是应该选 **Child** 来分裂，因为它能**推广 (generalization)** 到新客户。

    | Child | ID | Insurance |
    |---|---|---|
    | no | 1 | yes |
    | yes | 2 | yes |
    | yes | 3 | yes |
    | yes | 4 | yes |
    | no | 5 | no |
    | no | 6 | no |
    | no | 7 | no |
    | no | 8 | no |

    **ID3**：a higher tendency to choose an attribute containing more values.

    - Child：$\text{Info}(\text{Child},T)=0.4512$，$\text{Gain}(\text{Child},T)=1-0.4512=0.5488$；
    - ID：按 ID 分，每组只有 1 条记录，必然纯，$\text{Info}(\text{ID},T)=0$，$\text{Gain}(\text{ID},T)=1-0=1$；
    - 所以 ID3 **必须选 ID**（老师用绿圈圈出）。

    **C4.5**：try to penalize an attribute containing more values.

    - Child：$\text{SplitInfo}(\text{Child})=0.9544$，$\text{Gain}(\text{Child},T)=\frac{0.5488}{0.9544}=0.5750$；
    - ID：$\text{SplitInfo}(\text{ID})=-8\times\frac{1}{8}\log_2\frac{1}{8}=3$，$\text{Gain}(\text{ID},T)=\frac{1}{3}=0.33$；
    - 所以 C4.5 **选 Child**。

    **小白解读**：按 ID 分出的树在训练集上"全对"，但新客户的 ID 在树里根本找不到对应分支，完全没法预测，这就是**过拟合**。SplitInfo 衡量"一个属性把数据切得有多碎"：取值越多、切得越碎，SplitInfo 越大，除完以后的增益率就越小。这正是 2026 HW2 Q3(b)"C4.5 和 ID3 有什么不同、为什么"的标准答案背后的例子。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(a) · C4.5 下的 Gain(Child, T) { #EX26-9Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(a)（9 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 12](#s12)、[Slide 14](#s14)、[Slide 21](#s21)、[Slide 23](#s23)

历年同题：历年课堂练习 EX05 Q1(a)（2019，同一张表，答案同为 0.5750）。2026 的练习纸没有收录在笔记中，下面的题目文字取自 2019 年同一练习，老师 2026 年课上的解答用的就是这组数据。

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

    （(b) 老师在 14 Oct 讲，见本页 [Ex.5 Q1(b)](#EX26-14Oct-1)。）

??? success "分步解析与答案"
    **思路**：C4.5 的 "Gain" 是**增益率**：先按 ID3 算信息增益 $\text{Info}(T)-\text{Info}(A,T)$，再除以 $\text{SplitInfo}(A)$（[Slide 21](#s21)）。所有 log 都以 2 为底，约定 $0\log 0=0$。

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

    **最终答案**：C4.5 下 $\text{Gain}(\text{Child},T)=0.5750$。它比 Race（0.1887）和 Income（0.3837）都大（[Slide 22](#s22)、[Slide 23](#s23)），所以 C4.5 在根节点也选 Child。

    **考场标准答法（English）**：*Info(T) = 1. Info(T_yes) = 0, Info(T_no) = −1/5 log 1/5 − 4/5 log 4/5 = 0.7219. Info(Child, T) = 3/8 × 0 + 5/8 × 0.7219 = 0.4512. SplitInfo(Child) = −3/8 log 3/8 − 5/8 log 5/8 = 0.9544. Gain(Child, T) = (1 − 0.4512) / 0.9544 = 0.5750.*

!!! warning "易错点"
    - 别忘了除以 SplitInfo；不除的话得到的是 ID3 的 0.5488。
    - SplitInfo 用的是**属性取值**的比例（3/8、5/8），不是类标签的比例（4/8、4/8）；后者会算出 1，答案就错成 0.5488。

## 决策树（三）：CART 与 Gini 指数 { #sec-1-cart-gini }

### Slide 24 · 路线图：CART { #s24 }

![L08 Slide 24](../assets/slides/L08/s024.jpg){ .slide loading=lazy }

列表 ID3、C4.5、CART 中，这次黄色虚线圈住 **CART**，进入第三种决策树算法。

### Slide 25 · CART 的不纯度度量：Gini { #s25 }

![L08 Slide 25](../assets/slides/L08/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：CART 的不纯度度量 (Impurity Measurement) 是 **Gini（基尼指数）**：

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
- 和熵一样：越纯越接近 0，越均匀越大。

!!! info "直观理解（补充）"
    从节点里**有放回地随机抽两条记录**，两条类别相同的概率是 $\sum_j p_j^2$，所以 Gini $=1-\sum_j p_j^2$ 就是"抽到的两条**类别不同**的概率"。节点越纯，这个概率越小。Gini 只要做平方，不用算对数，计算比熵简单。

!!! note "课件的记号"
    第 26–27 页仍然用 "Info(T)" 来写 Gini 值，用 "Gain" 来写 Gini 的减少量，考试官方解答也沿用这个写法。补充：标准 CART 只做二叉分裂，本课程的例子里属性都是二值的，所以没有区别；做题时按课件的方式，属性有几个取值就分几叉。


!!! quote "2026 课上老师补充（14 Oct）"
    **Gini 指数的直观意义：有放回地摸两个球**

    想象一个盒子，里面每个球贴着标签 x 或 y，比例分别是 $p_x$、$p_y$。**有放回地**摸两个球（pick two objects/balls with replacement）：

    $$
    \begin{aligned}
    P&=P(\text{两个球的标签不同（或 insurance 值不同）})\\
    &=1-P(\text{两个都是 }x)-P(\text{两个都是 }y)\\
    &=1-p_x^2-p_y^2
    \end{aligned}
    $$

    - 例 1（红字 "more info"）：$p_x=1.0,\ p_y=0.0$，$P=1-1^2-0^2=0$；
    - 例 2（红字 "less inf."）：$p_x=0.5,\ p_y=0.5$，$P=1-0.5^2-0.5^2=0.5$。

    板书结论：**If P is smaller, we have more information.**

    **小白解读**：有放回地摸，两次独立，所以"两个都是 x"的概率是 $p_x\times p_x=p_x^2$。节点越纯（几乎全是同一类），摸到两个不同标签的机会越小，Gini 越接近 0，说明这个节点"信息量大、很确定"；两类各一半时最混乱，Gini 达到两类情形下的最大值 0.5。这和熵"越小越纯"是同一个方向，只是数值范围不同（两类时熵最大是 1）。

### Slide 26 · CART 例子：属性 Race { #s26 }

![L08 Slide 26](../assets/slides/L08/s026.jpg){ .slide loading=lazy }

**这一页在说什么**：同一张 8 条记录的表，用 Gini 算 Race。

$$
\begin{aligned}
\text{Info}(T)&=1-\left(\frac{1}{2}\right)^2-\left(\frac{1}{2}\right)^2=\frac{1}{2}\\
\text{Info}(T_{\text{black}})&=1-\left(\frac{3}{4}\right)^2-\left(\frac{1}{4}\right)^2=1-\frac{9}{16}-\frac{1}{16}=0.375\\
\text{Info}(T_{\text{white}})&=1-\left(\frac{3}{4}\right)^2-\left(\frac{1}{4}\right)^2=0.375\\
\text{Info}(\text{Race},T)&=\frac{1}{2}\times 0.375+\frac{1}{2}\times 0.375=0.375\\
\text{Gain}(\text{Race},T)&=\frac{1}{2}-0.375=0.125
\end{aligned}
$$

（black 组 1 yes 3 no，white 组 3 yes 1 no，和第 12 页一样，只是把熵换成了 Gini。）

!!! warning "易错点"
    CART 里根节点的 $\text{Info}(T)=\frac{1}{2}$，**不是 1**。混用熵和 Gini 的数值是最常见的错误（EX05 Q1 官方解答特别提醒过）。

### Slide 27 · CART 例子：Income（以及留空的 Child） { #s27 }

![L08 Slide 27](../assets/slides/L08/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：用 Gini 算 Income（high 组 2 yes 0 no；low 组 2 yes 4 no）：

$$
\begin{aligned}
\text{Info}(T_{\text{high}})&=1-1^2-0^2=0\\
\text{Info}(T_{\text{low}})&=1-\left(\frac{1}{3}\right)^2-\left(\frac{2}{3}\right)^2=1-\frac{1}{9}-\frac{4}{9}=\frac{4}{9}=0.444\\
\text{Info}(\text{Income},T)&=\frac{1}{4}\times 0+\frac{3}{4}\times\frac{4}{9}=\frac{1}{3}=0.333\\
\text{Gain}(\text{Income},T)&=\frac{1}{2}-\frac{1}{3}=\frac{1}{6}=0.167
\end{aligned}
$$

!!! warning "课件笔误"
    这一页有两处把 Income 错写成了 Race：

    1. 公式行写成 "Gain(Income, T) = Info(T) – Info(**Race**, T)"，应为 $\text{Info}(T)-\text{Info}(\text{Income},T)$。数值 $\frac{1}{2}-0.333$ 用的其实是 Income 的值，所以结果 0.167 是对的。
    2. 底部 "For attribute Income" 旁边的黄框写成 "Gain(**Race**, T) = 0.167"，应为 $\text{Gain}(\text{Income},T)=0.167$。

**补全 Child（EX05 Q1(b) 官方答案 0.3）**：child=yes 组 3 yes 0 no；child=no 组 1 yes 4 no。

$$
\begin{aligned}
\text{Info}(T_{\text{yes}})&=1-1^2-0^2=0\\
\text{Info}(T_{\text{no}})&=1-\left(\frac{1}{5}\right)^2-\left(\frac{4}{5}\right)^2=1-\frac{1}{25}-\frac{16}{25}=\frac{8}{25}=0.32\\
\text{Info}(\text{Child},T)&=\frac{3}{8}\times 0+\frac{5}{8}\times 0.32=0.2\\
\text{Gain}(\text{Child},T)&=0.5-0.2=0.3
\end{aligned}
$$

CART 在根节点同样选 **Child**。第二层（本站补充）：child=no 节点 $\text{Info}(T)=0.32$。Race 分组后的加权 Gini 是 $\frac{4}{5}\times 0.375+\frac{1}{5}\times 0=0.3$，Gain = 0.02；Income 两组都纯，Gain = 0.32。选 Income，树与 ID3、C4.5 **完全相同**。

**三种算法在根节点的对比**

| 属性 | ID3：Gain | C4.5：Gain / SplitInfo | CART：Gini 减少量 |
|---|---|---|---|
| Race | 0.1887 | 0.1887 | 0.125 |
| Income | 0.3113 | 0.3837 | 0.1667 |
| Child | **0.5488** | **0.5750** | **0.3** |

在这张小表上三种度量的排序一致，但**一般情况下不保证一致**，见下面的考点。

!!! tip "考点"
    - **CART 手工建树**：2020 Final Q2、2026 HW2 Q3、历年 HW2 Q6。每个节点写 Info(T)（Gini）、每个子集的 Gini、加权 Info(A, T)、Gain，选最大的属性，并按题目的终止条件停。
    - **2019 Final Q9a**："Is it always true that if Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?" 答案是 **No**，需要给一个反例。本站补充一个可以验证的反例：12 条记录，6 yes 6 no，$\text{Info}(T)=1$（熵）或 $0.5$（Gini）。属性 $A$ 把记录分成两组各 6 条，一组 2 yes 4 no，另一组 4 yes 2 no；属性 $B$ 把记录分成 1 条（no）和 11 条（6 yes 5 no）。两种分法的总数都是 6 yes 6 no，彼此一致。
        - ID3：$\text{Gain}(A)=1-0.9183=0.0817$；$\text{Gain}(B)=1-\frac{11}{12}H(\frac{6}{11},\frac{5}{11})=1-\frac{11}{12}\times 0.9940=0.0888$，所以 $B$ 更好。
        - CART：$\text{Gain}(A)=0.5-\frac{4}{9}=0.0556$；$\text{Gain}(B)=0.5-\frac{11}{12}\times\frac{60}{121}=0.5-\frac{5}{11}=0.0455$，所以 $A$ 更好。

        两种度量给出的排序相反。官方解答同样是构造两个属性，使两种度量的排序相反，详见历年试卷页。

---


### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(b) · CART 下的 Gain(Child, T) { #EX26-14Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(b)（14 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 25](#s25)、[Slide 26](#s26)、[Slide 27](#s27)

历年同题：历年课堂练习 EX05 Q1(b)（2019，答案同为 0.3）。

!!! question "题目（原文）"
    （表格同 [Ex.5 Q1(a)](#EX26-9Oct-1)：Race / Income / Child / Insurance 的 8 条记录。）

    (b) In CART decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

??? success "分步解析与答案"
    **思路**：CART 把熵换成 **Gini 指数** $I(P)=1-\sum_j p_j^2$（[Slide 25](#s25)），课件和官方解答仍然把它写成 "Info"。Gain 就是 Gini 的减少量，**不用**除以 SplitInfo。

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

    **最终答案**：CART 下 $\text{Gain}(\text{Child},T)=0.3$。这补全了 [Slide 27](#s27) 留空的 "Gain(Child, T) = ?"。Child（0.3）大于 Race（0.125）和 Income（0.167），CART 在根节点同样选 Child。

    **考场标准答法（English）**：*Info(T) = 1 − (1/2)² − (1/2)² = 1/2. Info(T_yes) = 1 − 1² − 0² = 0, Info(T_no) = 1 − (1/5)² − (4/5)² = 0.32. Info(Child, T) = 3/8 × 0 + 5/8 × 0.32 = 0.2. Gain(Child, T) = 1/2 − 0.2 = 0.3.*

!!! warning "易错点"
    - CART 根节点的 $\text{Info}(T)=\frac{1}{2}$，**不是 1**（1 是熵的值）。
    - CART 不除 SplitInfo；除 SplitInfo 的是 C4.5。

### ✍️ 练习 · 2026 HW2 Q3 · CART 建树、预测与 C4.5 vs ID3 { #HW26-2-Q3 }

<span class="src src-hw26">2026 HW2 Q3</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 12](#s12)、[Slide 19](#s19)、[Slide 21](#s21)、[Slide 25](#s25)、[Slide 27](#s27)

历年同题：历年作业 HW2 Q6（Nintendo Switch 数据：那里的 Age = young/old 对应这里的 Have_iPhone17 = yes/no，Play_PokemonGO 对应 Have_iPad，数值完全相同，建出的树和预测也完全相同）。另外本题 (b) 与历年作业 HW2 Q7(c) 相同。类似的 CART 建树题还有 [Final 2020 Q2](../papers/final-2020.md#q2)。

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
    **思路**：CART = ID3 的建树流程 + 用 Gini 代替熵（[Slide 25](#s25)–[Slide 27](#s27)）。每个节点：先查终止条件（记录数 ≤ 3 就停，成为叶子）；不停的话，对每个属性算 $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$（Info 都是 Gini），选 Gain 最大的属性分裂。

    **Step 0：先把每个属性的分组数清楚（做题时强烈建议先列这张表）。**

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

    空组的权重是 0/5 = 0，所以它的"undefined"不影响结果；按一个所有记录取值都相同的属性分组，等于什么也没分，Gain 当然是 0。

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

    解释：ID3 用 $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$；C4.5 用 $\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$，其中 $\text{SplitInfo}(A)=-\sum_v p(v)\log_2 p(v)$（[Slide 21](#s21)）。像"客户编号""HKID"这样每条记录一个值的属性，能把数据切成全是单条记录的纯组，ID3 的 Gain 最大却毫无预测价值；它的 SplitInfo 也最大，除完后就被压下去了（参见上面 14 Oct 老师补充的 Child vs ID 例子）。

    **最终答案**：(a)(i) 根节点按 Income 分裂；Income = medium 节点再按 Have_iPhone17 分裂；三个叶子分别是 [1,2,4] 100% Yes、[3,5,6] 33% Yes、[7,8] 0% Yes。(a)(ii) 预测**不会买 (No)**。(b) 见上。

    **考场标准答法（English）**：*At the root, Gain(Income, T) = 0.3, Gain(Have_iPhone17, T) = 0 and Gain(Have_iPad, T) = 0.1667, so we split on Income. The node Income=high has 3 records, so we stop. For the node Income=medium (5 records), Gain(Have_iPhone17, T) = 0.05336 and Gain(Have_iPad, T) = 0, so we split on Have_iPhone17. Both children contain at most 3 records, so we stop. The new customer follows Income=medium → Have_iPhone17=yes, reaching a leaf with 33% Yes and 67% No, so it is likely that he will not buy an iPhone17Duo.*

!!! warning "易错点"
    - CART 用 Gini $1-\sum p_j^2$，不是熵；根节点 Info(T) 是 0.5 不是 1。
    - 精确值：medium 节点上 $\frac{3}{5}\times\frac{4}{9}=\frac{4}{15}=0.26667$，Gain $=0.05333$；官方的 0.26664 / 0.05336 是用 0.4444 × 0.6 四舍五入得到的，两种写法都不影响选择。
    - 终止条件"at most 3 records"：{1,2,4} 恰好 3 条，要停；{3,5,6} 也恰好 3 条，也要停。每个节点分裂前都先检查。
    - (ii) 的陷阱：新客户 Have_iPad = yes，而训练集里 iPad = yes 的人全买了，容易被诱导答 Yes。但树在 medium 分支根本不测 Have_iPad，必须沿树走，答案是 **No**。
    - 根节点上 Have_iPhone17 的 Gain 是 0（两组都是一半一半），不要因为它在第二层被选中就以为它在根节点也有用。

### ✍️ 练习 · 历年作业 HW2 Q7 · C4.5 建树、泛化讨论与指标比较 { #PHW2-Q7 }

<span class="src src-hwpast">历年作业 HW2 Q7</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 19](#s19)、[Slide 21](#s21)、[Slide 22](#s22)、[Slide 23](#s23)、[Slide 27](#s27)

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
    **思路**：C4.5 的流程和 ID3 一样，只是每个属性的打分换成"信息增益 ÷ SplitInfo"（[Slide 21](#s21)）。本题有**两个**终止条件：节点里同一标签的记录 ≥ 80%，或者节点记录数 ≤ 2。每到一个节点先检查这两条。log 以 2 为底。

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

    **选 Age 分裂**（0.3113 > 0.2075）。注意：如果用 ID3，Age 和 Major 的信息增益**都是** $0.8113-0.5=0.3113$，打成平手；正是 C4.5 的 SplitInfo 惩罚了取值更多的 Major（3 个值），才让 Age 胜出。这就是 (c) 问的"区别"在本题中的体现。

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

    解释：树里出现哪些属性（X = {NoOfPapers, Age}），取决于**这一份**训练数据（只有 8 个人）和**这一组**参数（80%、2 条记录的终止条件）。换一批学生、换一组终止条件，Major 也可能进入树。训练集只是总体的一个小样本，只看 X 等于把这 8 个人的偶然规律当成了普遍规律，所以 A 更不合理。

    **(c)** 与 [2026 HW2 Q3(b)](#HW26-2-Q3) 完全相同，官方答案也相同：*The definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo. In ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.*

    **(d)** 此问与 历年 Final 2019 Q9(a) 相同，完整解析见 [Final 2019 Q9(a)](../papers/final-2019.md#q9a)。官方结论：**No**（不一定成立），可以构造两个属性 A、B，使 CART 下 A 的 Gain 大于 B，而 ID3 下 A 的 Gain 小于 B。官方答案最后注明：这里用 "Imp-CART(A) = Gain(A, T)" 来说明；如果把 Imp 定义成 Info(A, T)，不等号方向会整体反过来，但"不总是成立"的结论不变。

    **最终答案**：(a)(i) 见上面的树；(a)(ii) 50%；(b) 见上，A 更不合理；(c) 见上；(d) No。

    **考场标准答法（English）**：*(a)(i) At the root, Gain(NoOfPapers, T) = 0.4233, Gain(Age, T) = 0 and Gain(Major, T) = 0, so we split on NoOfPapers. Nodes "enough" (1 record) and "few" (100% No) stop. For node "many" (75% Yes, 4 records), Gain(Age, T) = 0.3113 > Gain(Major, T) = 0.2075, so we split on Age; both children stop. (a)(ii) The student goes to many → young, whose leaf has 50% Yes, so the probability is 50%.*

!!! warning "易错点"
    - 每个节点都要先查终止条件；本题两条条件是"或"的关系，满足任一条就停。many 节点 75% < 80%，不能停。
    - SplitInfo 用的是属性取值的比例：NoOfPapers 是 1/8、1/2、3/8；many 节点里 Major 是 2/4、1/4、1/4。
    - 官方把 Info(NoOfPapers, T) 四舍五入成 0.405 再算出 0.4233；考试照着保留 4 位小数即可，不影响选择。
    - (a)(ii) 问的是"概率"，答叶子里 yes 的比例 50%，而不是只答 yes / no。

## 贝叶斯分类器（一）：朴素贝叶斯 { #sec-1-naive-bayes }

### Slide 28 · 路线图：贝叶斯分类器 { #s28 }

![L08 Slide 28](../assets/slides/L08/s028.jpg){ .slide loading=lazy }

回到第 7 页的三类方法列表，这次黄色虚线圈住 **Bayesian Classifier（贝叶斯分类器）**：决策树讲完了，进入第二类方法。

### Slide 29 · 两种贝叶斯分类器 { #s29 }

![L08 Slide 29](../assets/slides/L08/s029.jpg){ .slide loading=lazy }

贝叶斯分类器分两种：**朴素贝叶斯分类器 (Naïve Bayes Classifier)**（第 30–41 页）和**贝叶斯信念网络 (Bayesian Belief Networks)**（第 42–51 页）。黄色虚线圈住朴素贝叶斯，表示先讲它。

### Slide 30 · 朴素贝叶斯是一种统计分类器 { #s30 }

![L08 Slide 30](../assets/slides/L08/s030.jpg){ .slide loading=lazy }

**这一页在说什么**：朴素贝叶斯属于**统计分类器 (Statistical Classifiers)**，它的基础是**概率 (Probabilities)** 和**条件概率 (Conditional probabilities)**。决策树输出的是"走到哪个叶子"，贝叶斯分类器输出的是"属于每一类的概率是多少"，然后选概率最大的类。

!!! note "前置知识：用频率估计概率"
    在本课程里，概率都直接从训练表里**数出来**：某事件的概率 = 满足该事件的记录数 / 总记录数。例如 8 条记录里有 4 条 Insurance=yes，所以 $P(\text{Insurance=yes})=\frac{4}{8}=\frac{1}{2}$；有 4 条 Race=white，所以 $P(\text{Race=white})=\frac{4}{8}=\frac{1}{2}$。

### Slide 31 · 条件概率 { #s31 }

![L08 Slide 31](../assets/slides/L08/s031.jpg){ .slide loading=lazy }

**这一页在说什么**：A、B 是两个随机变量（课件里可以理解成两个事件，如 "Race=white" 和 "Insurance=yes"）。**条件概率 (Conditional Probability)**：

$$
P(A\mid B)=\frac{P(AB)}{P(B)}
$$

$P(AB)$ 表示 A 和 B **同时发生**的概率，也写成 $P(A,B)$ 或 $P(A\cap B)$。$P(A\mid B)$ 读作"在 B 发生的条件下 A 发生的概率"。

!!! note "前置知识：联合概率与条件概率"
    - **联合概率 (joint probability)** $P(A,B)$：A、B 同时成立的概率。
    - **条件概率** $P(A\mid B)$：已经知道 B 成立，把"世界"缩小到 B 成立的那些记录，再看其中 A 成立的比例。
    - 用表格数数：$P(A\mid B)=\frac{\#(A\text{ 且 }B)}{\#B}$。分子分母同除以总数，就得到 $\frac{P(AB)}{P(B)}$。
    - 变形得到**乘法公式**：$P(AB)=P(A\mid B)P(B)=P(B\mid A)P(A)$。

!!! example "例子：在训练表上算条件概率"
    $P(\text{Race=white}\mid\text{Insurance=yes})$：Insurance=yes 的记录是 1、2、3、4，其中 white 的是 2、3、4，所以等于 $\frac{3}{4}$。用公式验证：$P(\text{white},\text{yes})=\frac{3}{8}$，$P(\text{yes})=\frac{4}{8}$，比值为 $\frac{3/8}{4/8}=\frac{3}{4}$，一致。

### Slide 32 · 贝叶斯公式 (Bayes Rule) { #s32 }

![L08 Slide 32](../assets/slides/L08/s032.jpg){ .slide loading=lazy }

**这一页在说什么**：**贝叶斯公式 (Bayes Rule)**：

$$
P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}
$$

**推导**（两行）：由上一页的乘法公式，$P(AB)=P(B\mid A)P(A)$，代入条件概率定义 $P(A\mid B)=\frac{P(AB)}{P(B)}$ 即得。

**为什么分类需要它**：我们想要的是 $P(\text{类}\mid\text{属性})$，也就是"看到这些属性后，属于某一类的概率"。但训练表里更容易数的是 $P(\text{属性}\mid\text{类})$，也就是"在某一类里，这个属性值出现的比例"。贝叶斯公式就是把后者"翻转"成前者。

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


!!! quote "2026 课上老师补充（14 Oct）"
    **贝叶斯公式是怎么推出来的**

    $$
    \begin{aligned}
    P(B\mid A)&=\frac{P(BA)}{P(A)}=\frac{P(AB)}{P(A)}\quad\Longrightarrow\quad P(AB)=P(B\mid A)\,P(A)\\
    P(A\mid B)&=\frac{P(AB)}{P(B)}=\frac{P(B\mid A)\,P(A)}{P(B)}
    \end{aligned}
    $$

    老师用红圈圈出 $P(AB)$：它在两行里各出现一次，是连接两个条件概率的"桥"。最后用绿字单独重写了一遍结论 $P(A\mid B)=\dfrac{P(B\mid A)\,P(A)}{P(B)}$。

    **小白解读**：条件概率的定义 $P(B\mid A)=\frac{P(A,B)}{P(A)}$ 反过来写就是乘法公式 $P(A,B)=P(B\mid A)P(A)$。把它代进 $P(A\mid B)$ 的定义里，就得到贝叶斯公式。它的用处是**"把条件反过来"**：表里给的是 $P(\text{属性}\mid\text{类})$（容易从训练数据统计），我们想要的是 $P(\text{类}\mid\text{属性})$（预测用），贝叶斯公式就是这两者之间的转换器。

### Slide 33 · 朴素贝叶斯的独立性假设 { #s33 }

![L08 Slide 33](../assets/slides/L08/s033.jpg){ .slide loading=lazy }

**这一页在说什么**：右上角还是那张 8 条记录的表。**独立性假设 (Independent Assumption)**："Each attribute are independent"（各属性相互独立），例如：

$$
P(X,Y,Z\mid A)=P(X\mid A)\times P(Y\mid A)\times P(Z\mid A)
$$

这里 $X,Y,Z$ 是三个属性（Race、Income、Child），$A$ 是类别（Insurance）。

**更准确的说法**：公式两边都"给定了 $A$"，所以这是**给定类别下的条件独立 (conditional independence given the class)**，而不是属性之间无条件地独立。这个假设在现实中常常不成立（比如收入和有无孩子可能相关），所以叫 **"朴素" (naïve)**。

**为什么非要这个假设**：要预测新人 (white, high, no)，按贝叶斯公式需要 $P(\text{white},\text{high},\text{no}\mid\text{yes})$。如果直接在表里数，**8 条记录里根本没有 (white, high, no) 这个组合**，yes 类和 no 类数出来都是 0，没法比较。属性越多，组合数越多（$m$ 个属性、每个 $k$ 个取值，就有 $k^m$ 种组合），训练数据不可能覆盖所有组合。有了条件独立假设，只需要分别估计每个属性的 $P(x_i\mid C)$，每个属性单独数一次就行。

!!! note "前置知识：独立与条件独立"
    - **独立 (independent)**：$P(X,Y)=P(X)P(Y)$，等价于 $P(X\mid Y)=P(X)$，即知道 $Y$ 对 $X$ 没有任何帮助。
    - **给定 $Z$ 条件独立 (conditionally independent given $Z$)**：$P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$，等价于 $P(X\mid Y,Z)=P(X\mid Z)$，即**已经知道 $Z$ 之后**，再知道 $Y$ 对 $X$ 没有帮助。第 46 页会正式定义并证明二者等价。
    - 两者互不蕴含：独立不一定条件独立，条件独立也不一定独立。

### Slides 34–38 · 从训练表估计所有概率，并计算两个似然 { #s34 }
<span id="s35"></span><span id="s36"></span><span id="s37"></span><span id="s38"></span>

![L08 Slide 34](../assets/slides/L08/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 34–38 页原图（逐步展示）"
    ![L08 Slide 34](../assets/slides/L08/s034.jpg){ .slide loading=lazy }
    ![L08 Slide 35](../assets/slides/L08/s035.jpg){ .slide loading=lazy }
    ![L08 Slide 36](../assets/slides/L08/s036.jpg){ .slide loading=lazy }
    ![L08 Slide 37](../assets/slides/L08/s037.jpg){ .slide loading=lazy }
    ![L08 Slide 38](../assets/slides/L08/s038.jpg){ .slide loading=lazy }

**这五页在说什么**：第 34 页是完整内容，第 35–38 页是同一页的动画，逐步把长推导**收缩成结果**，为第 39 页腾地方：

- 第 35 页：Yes 那段推导的中间行消失，只剩 "P(Race = white, Income = high, Child = no | Yes)" 和 "= 0.09375"；
- 第 36 页：这两行合并上移，变成紧凑的两行；
- 第 37 页：No 那段推导的中间行消失，只剩标题行和 "= 0"；
- 第 38 页：No 那两行也合并上移。

数值始终不变。

**页面布局**：左上 "Suppose there is a new person."：(white, high, no, ?)。右上是训练表。气泡 "Insurance = Yes" 加一个虚线圈，圈住 $P(\text{Race=black}\mid\text{Yes})$ 里的 "Yes"，提示**"Yes" 是 "Insurance = Yes" 的简写**。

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

**Step 3：用条件独立假设算似然（页面中部 "Naïve Bayes Classifier" 框）。** 新人是 X = (Race=white, Income=high, Child=no)：

$$
\begin{aligned}
P(X\mid\text{Yes})&=P(\text{white}\mid\text{Yes})\times P(\text{high}\mid\text{Yes})\times P(\text{Child=no}\mid\text{Yes})=\frac{3}{4}\times\frac{1}{2}\times\frac{1}{4}=\frac{3}{32}=0.09375\\
P(X\mid\text{No})&=P(\text{white}\mid\text{No})\times P(\text{high}\mid\text{No})\times P(\text{Child=no}\mid\text{No})=\frac{1}{4}\times 0\times 1=0
\end{aligned}
$$

!!! warning "易错点"
    - 条件概率的分母是**该类的记录数**（4），不是总数 8。例如 $P(\text{white}\mid\text{Yes})=\frac{3}{4}$，不是 $\frac{3}{8}$。
    - **零概率问题**：只要有一个 $P(x_i\mid C)=0$，整个乘积就是 0，其他属性的证据全被"一票否决"。这里 $P(\text{high}\mid\text{No})=0$，因为训练集里没有 high 收入却不买保险的人。补充（课件未讲）：实践中常用**拉普拉斯平滑 (Laplace smoothing)**，在每个计数上加 1 来避免 0。考试除非题目要求，否则按课件直接数。
    - 只需要算新记录**实际取的那个值**的条件概率；课件把所有值都列出来，是为了展示完整的模型。

### Slides 39–40 · 用贝叶斯公式写出两个后验概率 { #s39 }
<span id="s40"></span>

![L08 Slide 40](../assets/slides/L08/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 39–40 页原图（逐步展示）"
    ![L08 Slide 39](../assets/slides/L08/s039.jpg){ .slide loading=lazy }
    ![L08 Slide 40](../assets/slides/L08/s040.jpg){ .slide loading=lazy }

**这两页在说什么**

**第 39 页**：用贝叶斯公式算"买"的后验概率（右下推导，结果放进右上角的蓝框）：

$$
\begin{aligned}
P(\text{Yes}\mid X)&=\frac{P(X\mid\text{Yes})\,P(\text{Yes})}{P(X)}=\frac{0.09375\times 0.5}{P(X)}=\frac{0.046875}{P(X)}
\end{aligned}
$$

其中 $X$ 是 (Race=white, Income=high, Child=no)。

**第 40 页**：同样算"不买"的后验，结果放进第二个蓝框：

$$
P(\text{No}\mid X)=\frac{P(X\mid\text{No})\,P(\text{No})}{P(X)}=\frac{0\times 0.5}{P(X)}=\frac{0}{P(X)}
$$

**为什么 $P(X)$ 不用算**：两个后验的**分母都是 $P(X)$**，比较大小时它会被约掉，只需比较分子 $P(X\mid C)P(C)$。所以课件把 $P(X)$ 留着没算。

如果一定要算（本站补充）：在朴素贝叶斯模型下，由全概率公式，$P(X)=P(X\mid\text{Yes})P(\text{Yes})+P(X\mid\text{No})P(\text{No})=0.046875+0=0.046875$。所以 $P(\text{Yes}\mid X)=1$，$P(\text{No}\mid X)=0$。两个后验加起来等于 1，可以用来检查。

!!! tip "考点"
    朴素贝叶斯的决策规则：

    $$
    \hat{C}=\arg\max_{C}P(C\mid X)=\arg\max_{C}P(C)\prod_{i=1}^{m}P(x_i\mid C)
    $$

    写答案时要写出每个类的 $P(X\mid C)P(C)$，并说明 "$P(X)$ is the same for all classes, so we only need to compare the numerators."

### Slide 41 · 比较后验，作出预测 { #s41 }

![L08 Slide 41](../assets/slides/L08/s041.jpg){ .slide loading=lazy }

**这一页在说什么**：蓝色结论框：

> Since $P(\text{Yes}\mid\text{Race=white, Income=high, Child=no})>P(\text{No}\mid\text{Race=white, Income=high, Child=no})$, we predict the following new person will buy an insurance.

因为 $\frac{0.046875}{P(X)}>\frac{0}{P(X)}$，**预测 (white, high, no) 会买保险 (Insurance = yes)**。框里那张表的 Insurance 一栏仍写着 "?"，表示这是对它的预测。

和第 18 页决策树的预测**一致**（都是 yes）。

!!! abstract "本页小结：朴素贝叶斯四步"
    1. 算先验 $P(C)$：各类记录数 / 总数；
    2. 算新记录各属性值的条件概率 $P(x_i\mid C)$：在类 $C$ 的记录里数；
    3. 按条件独立假设相乘得似然 $P(X\mid C)=\prod_i P(x_i\mid C)$，再乘先验得 $P(X\mid C)P(C)$；
    4. 比较各类的 $P(X\mid C)P(C)$（等价于比较后验 $P(C\mid X)$，因为分母 $P(X)$ 相同），选最大的类。

!!! tip "考点"
    在本站收录的历年试卷里，朴素贝叶斯还没有单独出过计算大题，但它是信念网络题的对比对象（"compared with the naïve Bayesian classifier"），而且计算简单，出小题的可能性不低。英文答题模板：

    *$P(X\mid\text{Yes})P(\text{Yes})=\frac{3}{4}\times\frac{1}{2}\times\frac{1}{4}\times\frac{1}{2}=0.046875$ and $P(X\mid\text{No})P(\text{No})=\frac{1}{4}\times 0\times 1\times\frac{1}{2}=0$. Since $P(\text{Yes}\mid X)>P(\text{No}\mid X)$, we predict that the new person will buy an insurance.*

---


!!! quote "2026 课上老师补充（14 Oct）"
    **朴素贝叶斯：分母 P(…) 不用单独算，归一化就能得到**

    目标（红字）：预测 Race = white、Income = high、Child = no 的人是否买保险。

    $$
    \begin{aligned}
    &P(\text{Ins}=\text{Yes}\mid\text{Race}=\text{white},\text{Income}=\text{high},\text{Child}=\text{no})\\
    &=\frac{P(\text{Race}=\text{white},\text{Income}=\text{high},\text{Child}=\text{no}\mid\text{Ins}=\text{Yes})\times P(\text{Ins}=\text{Yes})}{P(\text{Race}=\text{white},\text{Income}=\text{high},\text{Child}=\text{no})}\\
    &=\frac{P(\text{white}\mid\text{Yes})\times P(\text{high}\mid\text{Yes})\times P(\text{Child}=\text{no}\mid\text{Yes})\times P(\text{Yes})}{P(\ldots)}\\
    &=\frac{3/4\times 2/4\times 1/4\times 4/8}{P(\ldots)}=\frac{0.046875}{P(\ldots)}
    \end{aligned}
    $$

    老师用绿笔在每个 "Yes" 上方写 "No"，把 No 类的对应值写在旁边：$P(\text{white}\mid\text{No})=1/4$，$P(\text{high}\mid\text{No})=0$，$P(\text{Child}=\text{no}\mid\text{No})=1$，$P(\text{No})=1/2$，所以 No 类的分子是 $0$。

    接着（蓝字）用"两个后验加起来等于 1"求出分母：

    $$
    P(\text{Yes}\mid\ldots)+P(\text{No}\mid\ldots)=1\ \Rightarrow\ \frac{0.046875}{P(\ldots)}+\frac{0}{P(\ldots)}=1\ \Rightarrow\ P(\ldots)=0.046875
    $$

    于是 $P(\text{Yes}\mid\ldots)=1$，$P(\text{No}\mid\ldots)=0$。

    **小白解读**：课件只比较两个分子（0.046875 > 0）就下结论；老师补充的是：分母对两类是同一个数，而两类的后验之和必须是 1，所以**分母 = 所有类的分子之和**。这个"归一化"技巧在贝叶斯信念网络的题里也一样好用：先分别算 Yes、No 的分子，再各自除以两者之和。另外注意 $P(\text{high}\mid\text{No})=0$ 一个因子就让整个 No 的乘积变成 0，这就是朴素贝叶斯的"零概率"问题。

## 贝叶斯分类器（二）：贝叶斯信念网络 { #sec-1-bayesian-belief-network }

### Slide 42 · 路线图：贝叶斯信念网络 { #s42 }

![L08 Slide 42](../assets/slides/L08/s042.jpg){ .slide loading=lazy }

第 29 页的列表再次出现，黄色虚线圈住 **Bayesian Belief Networks（贝叶斯信念网络）**：朴素贝叶斯讲完了，进入第二种贝叶斯分类器。

### Slide 43 · 朴素贝叶斯 vs 贝叶斯信念网络 { #s43 }

![L08 Slide 43](../assets/slides/L08/s043.jpg){ .slide loading=lazy }

**这一页在说什么**

- **朴素贝叶斯分类器**：有独立性假设 (Independent Assumption)，给定类别后所有属性两两条件独立；
- **贝叶斯信念网络**：**没有**这个独立性假设 (Do not have independent assumption)。

**怎么理解"没有独立性假设"**：信念网络不再假设"所有属性互相独立"，而是用一张**有向图**明确画出"谁依赖谁"。图里没有连起来的部分才有条件独立，具体由第 47 页的性质给出。所以它比朴素贝叶斯更贴近现实，代价是必须事先知道网络结构和每个节点的概率表。

!!! tip "考点"
    2020 Final Q7(b) 和 2026 HW2 Q4(b) 都问过："Although Bayesian Belief Network classifier does not have an independent assumption among all attributes (compared with the naïve Bayesian classifier), what are the disadvantages of this classifier?" 官方答案要点：

    1. *The Bayesian Belief Network classifier requires a predefined knowledge about the network.*（需要事先知道网络结构，通常要领域知识。）
    2. *The Bayesian Belief Network classifier cannot work directly when the network contains cycles.*（网络必须是无环的，有环时不能直接用。）

    还可以补充：条件概率表的参数随父节点个数指数增长，需要大量数据来估计；在复杂网络上做精确推断计算量大。

### Slide 44 · 属性之间有依赖：心脏病数据 { #s44 }

![L08 Slide 44](../assets/slides/L08/s044.jpg){ .slide loading=lazy }

**这一页在说什么**：一个新数据集，6 个属性，气泡标出各自的取值：

| 属性 | 中文 | 取值 |
|---|---|---|
| Exercise | 是否锻炼 | Yes / No |
| Diet | 饮食 | Healthy / Unhealthy |
| Heartburn | 胃灼热（烧心） | Yes / No |
| Blood Pressure | 血压 | High / Low |
| Chest Pain | 胸痛 | Yes / No |
| Heart Disease | 心脏病（要预测的类） | Yes / No |

示例记录：

| Exercise | Diet | Heartburn | Blood Pressure | Chest Pain | Heart Disease |
|---|---|---|---|---|---|
| Yes | Healthy | No | High | Yes | No |
| No | Unhealthy | Yes | Low | Yes | No |
| No | Healthy | Yes | High | No | Yes |
| … | … | … | … | … | … |

绿框："**Some attributes are dependent on other attributes.**"（有些属性依赖于其他属性）。例如 "doing exercises may reduce the probability of suffering from Heart Disease"（锻炼可能降低患心脏病的概率），下方画了一个箭头 **Exercise (E) → Heart Disease**，表示锻炼会直接影响心脏病。

**为什么这说明朴素贝叶斯不够好**：在这种数据里，"心脏病"会导致"高血压"和"胸痛"，"饮食"会影响"心脏病"和"烧心"……属性之间有明显的因果链，假设它们条件独立显然不对。信念网络用箭头把这些依赖关系表达出来。

### Slide 45 · 网络结构与条件概率表 { #s45 }

![L08 Slide 45](../assets/slides/L08/s045.jpg){ .slide loading=lazy }

**这一页在说什么**：完整的贝叶斯信念网络，包括**图结构**和每个节点旁边用红色虚线连着的**条件概率表 (conditional probability table, CPT)**。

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

**条件概率表**（课件只给"=Yes / =High / =Healthy"那一列，另一个取值用 1 减；括号里的补数是本站补上的）：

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

**数字的直观含义**：锻炼且饮食健康的人得心脏病的概率最低（0.25），不锻炼且饮食不健康的最高（0.75），符合"锻炼、健康饮食降低风险"的常识。有心脏病时高血压概率 0.85，没有时只有 0.2。

**规律**：每个节点的表只以**它的父节点**为条件。没有父节点的节点（E、D）只给一个无条件概率；父节点越多，表的行数越多（$k$ 个二值父节点就有 $2^k$ 行）。

!!! note "前置知识：有向无环图 (DAG) 的名词"
    - **有向边** X→Y：X 直接影响 Y。X 是 Y 的**父节点 (parent)**，Y 是 X 的**子节点 (child)**。
    - **后代 (descendant)**：沿箭头方向能走到的所有节点。例如 HD 的后代是 BP 和 CP；E 的后代是 HD、BP、CP。
    - **非后代 (non-descendant)**：除了自己和后代以外的节点。
    - **无环 (acyclic)**：沿箭头走不会回到出发点。贝叶斯信念网络必须是**有向无环图 (directed acyclic graph, DAG)**，这也是它的缺点之一（第 43 页考点）。

!!! info "补充：网络如何表示整个联合分布"
    结合第 47 页的性质可以推出：全部 6 个变量的联合概率等于"每个节点在给定父节点下的概率"之积。

    $$
    P(E,D,HD,Hb,BP,CP)=P(E)\,P(D)\,P(HD\mid E,D)\,P(Hb\mid D)\,P(BP\mid HD)\,P(CP\mid HD,Hb)
    $$

    参数个数：$1+1+4+2+2+4=14$ 个。如果不用网络、直接存 6 个二值变量的联合分布，需要 $2^6-1=63$ 个。这就是信念网络的价值：只存"局部"的依赖关系。

### Slide 46 · 条件独立的定义与一个引理 { #s46 }

![L08 Slide 46](../assets/slides/L08/s046.jpg){ .slide loading=lazy }

**这一页在说什么**

**定义**：设 $X,Y,Z$ 是三个随机变量。如果

$$
P(X\mid Y,Z)=P(X\mid Z)
$$

就说**给定 $Z$ 时，$X$ 与 $Y$ 条件独立 (X is conditionally independent of Y given Z)**。含义是：已经知道 $Z$ 之后，再知道 $Y$ 对判断 $X$ 没有任何帮助。

**引理 (Lemma)**：如果给定 $Z$ 时 $X$ 与 $Y$ 条件独立，那么 $P(X,Y\mid Z)=P(X\mid Z)\times P(Y\mid Z)$ 成立吗？课件末尾打了个问号，留给大家证明。**答案：成立。**

**证明**：

$$
\begin{aligned}
P(X,Y\mid Z)&=\frac{P(X,Y,Z)}{P(Z)}&&\text{（条件概率定义）}\\
&=\frac{P(X\mid Y,Z)\,P(Y,Z)}{P(Z)}&&\text{（乘法公式）}\\
&=P(X\mid Y,Z)\,P(Y\mid Z)&&\text{（}\tfrac{P(Y,Z)}{P(Z)}=P(Y\mid Z)\text{）}\\
&=P(X\mid Z)\,P(Y\mid Z)&&\text{（条件独立的定义）}\qquad\blacksquare
\end{aligned}
$$

**和朴素贝叶斯的联系**：取 $Z$ = 类别，这个引理正是第 33 页 $P(X,Y,Z\mid A)=P(X\mid A)P(Y\mid A)P(Z\mid A)$ 的两变量版本。朴素贝叶斯假设**所有**属性在给定类别时两两条件独立；信念网络只在图结构允许的地方使用条件独立。

!!! tip "考点"
    证明题可能直接考这个引理，英文写法：*"$P(X,Y\mid Z)=\frac{P(X,Y,Z)}{P(Z)}=\frac{P(X\mid Y,Z)P(Y,Z)}{P(Z)}=P(X\mid Y,Z)P(Y\mid Z)=P(X\mid Z)P(Y\mid Z)$, where the last step follows from the definition of conditional independence."*


### ✍️ 练习 · 2026 课堂练习（16 Oct）· 证明条件独立引理 { #EX26-16Oct-1 }

<span class="src src-ex26">2026 课堂练习（16 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 31](#s31)、[Slide 46](#s46)、[Slide 47](#s47)

!!! question "题目（原文）"
    Show that [if X is conditionally independent of Y given Z,] $P(X, Y\mid Z) = P(X\mid Z)\cdot P(Y\mid Z)$

    （对应 Slide 46："X is said to be conditionally independent of Y given Z if $P(X\mid Y,Z) = P(X\mid Z)$. Lemma: If X is conditionally independent of Y given Z, $P(X,Y\mid Z) = P(X\mid Z)\times P(Y\mid Z)$ ?"）

??? success "分步解析与答案"
    **思路**：只用两条规则（老师用颜色标注）：

    - ①（红）条件概率的定义：$P(A\mid B)=\dfrac{P(A,B)}{P(B)}$；
    - ②（蓝）条件独立的定义：$P(X\mid Y,Z)=P(X\mid Z)$（若给定 Z 时 X 与 Y 条件独立）。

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

    **每一步为什么成立**：

    1. 第一行：把 $X,Y$ 看成一个整体事件 $A$，$Z$ 看成 $B$，用定义 ①。
    2. 第二行：乘一个 $\frac{P(Y,Z)}{P(Y,Z)}=1$，值不变，只是为了凑出两个条件概率。
    3. 第三行：$\frac{P(X,Y,Z)}{P(Y,Z)}$ 是"已知 $Y,Z$ 时 $X$ 的概率"，即 $P(X\mid Y,Z)$；$\frac{P(Y,Z)}{P(Z)}$ 是 $P(Y\mid Z)$。两处都是定义 ①（老师原本写 "by ②"，后来改成 "by ①"，说明这一步只用定义）。
    4. 第四行：这里才用到条件独立的假设 ②，把 $P(X\mid Y,Z)$ 换成 $P(X\mid Z)$。

    **最终答案**：引理成立，$P(X,Y\mid Z)=P(X\mid Z)\cdot P(Y\mid Z)$。

    **它有什么用**：在贝叶斯信念网络里，同一个父节点的两个子节点（例如 HD → BP、HD → CP），给定父节点后互相条件独立，所以 $P(\text{BP},\text{CP}\mid\text{HD})=P(\text{BP}\mid\text{HD})\,P(\text{CP}\mid\text{HD})$，[Ex.5 Q2](#EX26-21Oct-1) 就要用这一步。朴素贝叶斯里把 $P(\text{属性们}\mid\text{类})$ 拆成乘积，也是同一个道理。

    **考场标准答法（English）**：*$P(X,Y\mid Z)=\frac{P(X,Y,Z)}{P(Z)}=\frac{P(X,Y,Z)}{P(Y,Z)}\cdot\frac{P(Y,Z)}{P(Z)}=P(X\mid Y,Z)\,P(Y\mid Z)=P(X\mid Z)\,P(Y\mid Z)$, where the last step uses the conditional independence $P(X\mid Y,Z)=P(X\mid Z)$.*

!!! warning "易错点"
    - 条件独立**不等于**普通独立：由 $P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ 推不出 $P(X,Y)=P(X)P(Y)$（老师 16 Oct 特意把后者打了大叉，见 Slide 47 后的老师补充）。
    - 第三步只用了定义，第四步才用独立性假设；证明时要写清楚每一步的依据。

### Slide 47 · 关键性质：给定父节点，节点与非后代条件独立 { #s47 }

![L08 Slide 47](../assets/slides/L08/s047.jpg){ .slide loading=lazy }

**这一页在说什么**：顶部重复条件独立的定义。左边气泡给出信念网络最重要的性质：

> **Property:** A node is conditionally independent of its non-descendants if its parents are known.

即：**一旦知道一个节点的父节点，这个节点就与它的所有非后代条件独立。**

底部两个例子，都以 BP 为对象（BP 的父节点只有 HD，BP 没有后代）：

1. $P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy})=P(\text{BP=High}\mid\text{HD=Yes})$，即给定 "HD = Yes" 时，"BP = High" 与 "D = Healthy" 条件独立。D 是 BP 的祖先，属于非后代。
2. $P(\text{BP=High}\mid\text{HD=Yes},\text{CP=Yes})=P(\text{BP=High}\mid\text{HD=Yes})$，即给定 "HD = Yes" 时，"BP = High" 与 "CP = Yes" 条件独立。CP 和 BP 是"兄弟"（都是 HD 的孩子），CP 不是 BP 的后代，也属于非后代。

**直观理解**：血压高不高，直接原因只有"有没有心脏病"。只要知道了有没有心脏病，饮食怎样、胸不胸痛，都不会再改变对血压的判断。

**把性质用到每个节点上**（本站整理，做推断题时很有用）：

| 节点 | 父节点 | 后代 | 其余非后代（不含父节点） | 结论 |
|---|---|---|---|---|
| E | 无 | HD, BP, CP | D, Hb | E 与 {D, Hb} 独立（父节点为空，即无条件独立） |
| D | 无 | HD, Hb, BP, CP | E | D 与 E 独立，所以 $P(E,D)=P(E)P(D)$（第 49 页用到） |
| HD | E, D | BP, CP | Hb | 给定 E、D，HD 与 Hb 条件独立 |
| Hb | D | CP | E, HD, BP | 给定 D，Hb 与 {E, HD, BP} 条件独立 |
| BP | HD | 无 | E, D, Hb, CP | 给定 HD，BP 与 {E, D, Hb, CP} 条件独立（第 51 页用到） |
| CP | HD, Hb | 无 | E, D, BP | 给定 HD、Hb，CP 与 {E, D, BP} 条件独立 |

!!! warning "易错点"
    - 性质说的是与**非后代**独立，**不是**与后代独立。HD 与它的后代 BP 不独立，正因如此，第 50 页观察到 BP=High 才会改变 HD 的概率。
    - 前提是**父节点已知**。不知道 HD 时，BP 和 CP 并不独立：两者都受 HD 影响，看到胸痛会让人更怀疑有心脏病，进而更怀疑高血压。


!!! quote "2026 课上老师补充（16 Oct）"
    **信念网络的四个名词：focus、parent、descendant、non-descendant**

    老师画了一棵一般的有向无环图，并用颜色标注：

    ```text
                       root
                     /      \
                    P        R
                  /   \     /  \
                 F     S   R1   R2
               /   \        |
             F1     F2      .
            /  \     |
           .    .    .
    ```

    - **F**（黑圈）= **focus**：我们当前关心的节点；
    - **P**（红圈）= **parent**：F 的父节点；
    - 绿框圈住 F1、F2 及其下面的叶子 = **descendant**：从 F 顺着箭头能走到的节点；
    - 绿线圈住 root、S、R 以及 R 的整棵子树 = **non-descendant**：除 F 自己和它的后代以外的节点（父节点 P 单独圈出）。

    **小白解读**：这就是 [Slide 47](#s47) 那条性质的图示：**只要知道了 focus 的父节点，focus 就和所有 non-descendant 条件独立**，但和 descendant 不独立。做信念网络推断题时，老师的习惯是：黑圈标"要求概率的节点"，红圈标"它的父节点"，绿圈标"可以删掉的非后代"。

!!! quote "2026 课上老师补充（16 Oct）"
    **同一父节点的两个孩子：条件独立，但不是独立**

    图：A（红圈，parent）有两条箭头分别指向 B 和 C，B、C 一起被黑色椭圆圈为 focus。

    $$
    P(B,C\mid A)=P(B\mid A)\times P(C\mid A)
    $$

    下面一行 $P(B,C)=P(B)\times P(C)$ 被老师打了一个大叉：**一般不成立**。

    **小白解读**：给定 A 时，B 和 C 是彼此的非后代，由 [Slide 47](#s47) 的性质和 [Slide 46](#s46) 的引理，可以拆成乘积。但如果 A 不知道，B 和 C 就通过 A 互相"传话"：例如 HD 不知道时，看到胸痛（CP = Yes）会让人更怀疑有心脏病，进而更怀疑血压高（BP = High），所以 BP 和 CP 并不独立。考试中拆乘积之前，一定要确认条件里**有**它们的共同父节点。

### Slide 48 · 三种预测情景：已知的信息越来越多 { #s48 }

![L08 Slide 48](../assets/slides/L08/s048.jpg){ .slide loading=lazy }

**这一页在说什么**：上面是第 44 页的训练数据。绿框："Suppose there is a new person and I want to know whether he is likely to have Heart Disease."（来了一个新人，想知道他是否可能有心脏病。）下面三张表是三种情景，已知的信息逐步增加：

| 情景 | Exercise | Diet | Heartburn | Blood Pressure | Chest Pain | Heart Disease | 计算页 |
|---|---|---|---|---|---|---|---|
| ① | ? | ? | ? | ? | ? | ? | 第 49 页 |
| ② | ? | ? | ? | **High** | ? | ? | 第 50 页 |
| ③ | **Yes** | **Healthy** | ? | **High** | ? | ? | 第 51 页 |

**为什么要看三种情景**：信念网络可以处理**任意一部分属性已知**的情况（其余未知的属性在计算中被"求和消掉"）。这是它比决策树灵活的地方：决策树走到某个节点时必须知道那个属性的值。

### Slide 49 · 情景 ①：什么都不知道，P(HD=Yes) = 0.49 { #s49 }

![L08 Slide 49](../assets/slides/L08/s049.jpg){ .slide loading=lazy }

**这一页在说什么**：所有属性都未知，求 HD 的**边缘概率 (marginal probability)**。HD 的父节点是 E 和 D，但它们也未知，所以对 E、D 所有可能取值**求和**：

$$
\begin{aligned}
P(\text{HD=Yes})&=\sum_{x\in\{\text{Yes},\text{No}\}}\;\sum_{y\in\{\text{Healthy},\text{Unhealthy}\}}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x,\text{D}=y)\\
&=\sum_{x}\sum_{y}P(\text{HD=Yes}\mid\text{E}=x,\text{D}=y)\times P(\text{E}=x)\times P(\text{D}=y)
\end{aligned}
$$

- 第一个等号是**全概率公式**；
- 第二个等号用了 $P(\text{E}=x,\text{D}=y)=P(\text{E}=x)P(\text{D}=y)$。理由是 D 没有父节点，E 是 D 的非后代，由第 47 页的性质，E 与 D 独立。

**逐项代入**（课件第三行的四个乘积）：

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

**结论**（课件没写，本站补充）：$0.49<0.51$，什么都不知道时，这个人**略倾向于没有心脏病**。

!!! note "前置知识：全概率公式（边缘化）"
    如果 $B_1,\dots,B_k$ 互斥且覆盖所有可能（例如 E、D 的四种组合），那么

    $$
    P(A)=\sum_{i=1}^{k}P(A\mid B_i)\,P(B_i)
    $$

    直观理解：按"情况"拆开，每种情况的概率乘以该情况下 A 发生的概率，再加起来。在信念网络里，**未知的变量就用全概率公式把它"求和消掉"**。条件版本也成立：$P(A\mid C)=\sum_i P(A\mid B_i,C)P(B_i\mid C)$，第 51 页的分母就是它。


!!! quote "2026 课上老师补充（16 Oct）"
    **情景 ①：什么都不知道时，按 (E, D) 的四种情况求 P(HD = Yes)**

    目标（红字）：$P(HD=\text{Yes})$。老师把 E、D 的四种组合命名为 Case 1–4（蓝字）：

    | Case | E | D | $P(HD=\text{Yes}\mid\text{Case})$ | $P(\text{Case})=P(E)\times P(D)$ |
    |---|---|---|---|---|
    | 1 | Yes | Healthy | 0.25 | $0.7\times 0.25$ |
    | 2 | Yes | Unhealthy | 0.45 | $0.7\times 0.75$ |
    | 3 | No | Healthy | 0.55 | $0.3\times 0.25$ |
    | 4 | No | Unhealthy | 0.75 | $0.3\times 0.75$ |

    $$
    \begin{aligned}
    P(HD=\text{Yes})&=\sum_{i=1}^{4}P(HD=\text{Yes}\mid\text{Case }i)\,P(\text{Case }i)\\
    &=0.25\times 0.7\times 0.25+0.45\times 0.7\times 0.75+0.55\times 0.3\times 0.25+0.75\times 0.3\times 0.75\\
    &=0.04375+0.23625+0.04125+0.16875=0.49\\
    P(HD=\text{No})&=1-0.49=0.51
    \end{aligned}
    $$

    结论（红字）：It is very likely that this patient will not suffer from Heart Disease.

    **小白解读**：$P(E,D)=P(E)\times P(D)$ 是因为 E、D 都是没有父节点的根节点，互为非后代，所以独立。老师的结论用了 "very likely"，但 0.51 对 0.49 其实只是略占上风。

!!! quote "2026 课上老师补充（16 Oct）"
    **全概率公式，以及"每一项都加上同样的条件"**

    $$
    \begin{aligned}
    P(HD=\text{Yes})&=P(HD=\text{Yes}\mid\text{Gender}=M)\,P(\text{Gender}=M)+P(HD=\text{Yes}\mid\text{Gender}=F)\,P(\text{Gender}=F)\\
    P(HD=\text{Yes})&=P(HD=\text{Yes}\mid\text{Case 1})\,P(\text{Case 1})+P(HD=\text{Yes}\mid\text{Case 2})\,P(\text{Case 2})\\
    P(HD=\text{Yes}\mid E,F)&=P(HD=\text{Yes}\mid\text{Case 1},E,F)\,P(\text{Case 1}\mid E,F)+P(HD=\text{Yes}\mid\text{Case 2},E,F)\,P(\text{Case 2}\mid E,F)
    \end{aligned}
    $$

    贝叶斯公式也一样（老师用红色竖线标出每一项后面都加了 ", E, F"）：

    $$
    P(A\mid B)=\frac{P(B\mid A)\,P(A)}{P(B)}\quad\Longrightarrow\quad P(A\mid B,E,F)=\frac{P(B\mid A,E,F)\,P(A\mid E,F)}{P(B\mid E,F)}
    $$

    **小白解读**：全概率公式就是"按情况拆开再加起来"：按性别拆、按 Case 1–4 拆都可以，只要这些情况互斥且覆盖所有可能。老师强调的**万能规则**：任何概率公式，在**每一项**都加上同样的已知条件（这里是 E、F）后仍然成立。[Slide 51](#s51) 和所有信念网络推断题都靠这条规则：把题目里"已知的父节点"当成背景条件 E、F 一直带着走。

### Slide 50 · 情景 ②：已知 BP=High，P(HD=Yes | BP=High) = 0.8033 { #s50 }

![L08 Slide 50](../assets/slides/L08/s050.jpg){ .slide loading=lazy }

**这一页在说什么**：现在只知道这个人**血压高**。BP 是 HD 的**子节点**（结果），要从"结果"反推"原因"，用贝叶斯公式。

**Step 1：先求证据的概率 $P(\text{BP=High})$**（全概率公式，对 HD 求和，用到上一页的 $P(\text{HD})$）：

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

**结论**：$0.8033>0.1967$，预测他**可能有心脏病**。知道血压高之后，概率从先验的 0.49 跳到了 0.8033：高血压在有心脏病的人里很常见（0.85），在没有心脏病的人里少见（0.2），所以它是很强的证据。

**为什么这里不用管 E、D、Hb、CP**：它们都未知，用全概率公式求和后就消掉了。E、D 的影响已经包含在 $P(\text{HD})=0.49$ 里；Hb、CP 不在 BP 和 HD 之间的路径上，对这个计算没有影响。


!!! quote "2026 课上老师补充（16 Oct）"
    **情景 ②：已知 BP = High，用贝叶斯公式"反过来"求 HD**

    目标（红字）：$P(HD=\text{Yes}\mid BP=\text{High})$

    $$
    \begin{aligned}
    P(HD=\text{Yes}\mid BP=\text{High})&=\frac{P(BP=\text{High}\mid HD=\text{Yes})\,P(HD=\text{Yes})}{P(BP=\text{High})}=\frac{0.85\times 0.49}{P(BP=\text{High})}\approx 0.8033\\
    P(HD=\text{No}\mid BP=\text{High})&=1-0.8033=0.1967
    \end{aligned}
    $$

    分母用全概率公式（蓝字：Case 1 = HD = Yes，Case 2 = HD = No）：

    $$
    P(BP=\text{High})=0.85\times 0.49+0.2\times 0.51=0.4165+0.102=0.5185
    $$

    结论（红字）：It is very likely that this patient will suffer from Heart Disease.

    老师在旁边画了两个箭头图：**Goal: BP → HD**（我们想由 BP 推 HD）；**Given: HD → BP**（网络给的是 $P(BP\mid HD)$）。方向相反，所以要用贝叶斯公式把条件"翻过来"。

    **小白解读**：网络里的表永远是"已知父节点，求孩子"的方向。题目给的证据是孩子（BP），要求的是父节点（HD），就必须用贝叶斯公式。观察到高血压后，有心脏病的概率从 0.49 升到 0.8033。

### Slide 51 · 情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862 { #s51 }

![L08 Slide 51](../assets/slides/L08/s051.jpg){ .slide loading=lazy }

**这一页在说什么**：这个人**锻炼、饮食健康、血压高**。求 $P(\text{HD=Yes}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})$。

**第 1 步：带条件的贝叶斯公式。** 把 "D=Healthy, E=Yes" 当成大家共有的背景条件，对 HD 和 BP 用贝叶斯公式：

$$
P(\text{HD=Yes}\mid\text{BP=High},\text{D=Healthy},\text{E=Yes})=\frac{P(\text{BP=High}\mid\text{HD=Yes},\text{D=Healthy},\text{E=Yes})}{P(\text{BP=High}\mid\text{D=Healthy},\text{E=Yes})}\times P(\text{HD=Yes}\mid\text{D=Healthy},\text{E=Yes})
$$

（一般形式是 $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$。证明：分子分母都按乘法公式展开，$P(B\mid A,C)P(A\mid C)=\frac{P(A,B,C)}{P(C)}$，$P(B\mid C)=\frac{P(B,C)}{P(C)}$，相除得 $\frac{P(A,B,C)}{P(B,C)}=P(A\mid B,C)$。）

**第 2 步：化简。**

- 分子：BP 的父节点是 HD，D、E 是 BP 的非后代，由第 47 页的性质，$P(\text{BP=High}\mid\text{HD=Yes},\text{D},\text{E})=P(\text{BP=High}\mid\text{HD=Yes})$。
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

!!! abstract "本页小结：信念网络推断题的通用模板"
    求 $P(\text{类}=c\mid\text{证据})$：

    1. 用（带条件的）贝叶斯公式，把"子节点证据"放到似然里，把"父节点证据"放到条件里；
    2. 用**条件独立性质**（给定父节点，与非后代独立）删掉似然里多余的条件；
    3. 分母用**全概率公式**对类变量的所有取值求和（等价于把各类的分子加起来）；
    4. 查表代数，再用 $1-$ 后验得到另一类，比较大小下结论。

!!! tip "考点"
    - 2026 HW2 Q4、历年 HW2 Q8 都是这个模板：类节点 LC 有两个父节点（FH、S）和一个子节点（PR），已知父节点和子节点，结构与第 51 页完全同构。例如 2026 HW2 Q4(a)：$\frac{0.85\times 0.45}{0.85\times 0.45+0.45\times 0.55}=0.607143$，预测 Yes。
    - 历年 EX05 Q2：证据里有**两个子节点**（BP 和 CP）。给定 HD 时两者条件独立，似然变成 $P(\text{BP}\mid\text{HD})P(\text{CP}\mid\text{HD})$ 的乘积：$\frac{0.85\times 0.8\times 0.25}{0.85\times 0.8\times 0.25+0.2\times 0.6\times 0.75}=0.65$。
    - 2020 Final Q7(a) 反过来：已知后验，求表里缺失的参数 $x,y$，即把第 51 页的式子当方程来解。
    - 英文结论句：*"Since $P(\text{HD=Yes}\mid\dots)=0.5862>P(\text{HD=No}\mid\dots)=0.4138$, it is more likely that he has Heart Disease."*

!!! warning "易错点"
    - 不要直接拿 $P(\text{HD=Yes}\mid\text{E=Yes},\text{D=Healthy})=0.25<0.5$ 就回答 "No"，那样忽略了 BP=High 这个证据。
    - 分母里的 $P(\text{HD}=x\mid\cdot)$ 要用**与已知条件对应的那一行**（这里是 E=Yes、D=Healthy 那行的 0.25 / 0.75），不能用情景 ① 的边缘概率 0.49 / 0.51。

---


!!! quote "2026 课上老师补充（16 Oct）"
    **情景 ③：已知 E = Yes、D = Healthy、BP = High（老师的完整写法与配色）**

    目标（红字）：$P(HD=\text{Yes}\mid E=\text{Yes},D=\text{Healthy},BP=\text{High})$

    $$
    \begin{aligned}
    &=P(HD=\text{Yes}\mid BP=\text{High},E=\text{Yes},D=\text{Healthy})\\
    &=\frac{P(BP=\text{High}\mid HD=\text{Yes},E=\text{Yes},D=\text{Healthy})\times P(HD=\text{Yes}\mid E=\text{Yes},D=\text{Healthy})}{P(BP=\text{High}\mid E=\text{Yes},D=\text{Healthy})}\\
    &=\frac{P(BP=\text{High}\mid HD=\text{Yes})\times 0.25}{P(BP=\text{High}\mid E=\text{Yes},D=\text{Healthy})}=\frac{0.85\times 0.25}{0.3625}=0.5862
    \end{aligned}
    $$

    分母（第 12 页笔记，全概率公式，"E = Yes, D = Healthy"一直带着走）：

    $$
    \begin{aligned}
    P(BP=\text{High}\mid E=\text{Yes},D=\text{Healthy})&=P(BP=\text{High}\mid HD=\text{Yes},E,D)\,P(HD=\text{Yes}\mid E,D)+P(BP=\text{High}\mid HD=\text{No},E,D)\,P(HD=\text{No}\mid E,D)\\
    &=P(BP=\text{High}\mid HD=\text{Yes})\times 0.25+P(BP=\text{High}\mid HD=\text{No})\times 0.75\\
    &=0.85\times 0.25+0.2\times 0.75=0.2125+0.15=0.3625
    \end{aligned}
    $$

    $P(HD=\text{No}\mid E=\text{Yes},D=\text{Healthy},BP=\text{High})=1-0.5862=0.4138$。结论（红字）：It is likely that this patient will suffer from Heart Disease.

    **配色含义**：BP = High 黑圈（focus），HD = Yes 红圈（parent），E = Yes、D = Healthy 绿圈（non-descendant）。旁边的 "Given" 图把 E、D 画在 level 1（绿框，non-descendant），HD 在 level 2（红圈，parent），BP 在 level 3（focus）。

    **小白解读**：最关键的一步是把 $P(BP\mid HD,E,D)$ 里的 E、D 删掉：BP 的父节点 HD 已经在条件里，E、D 是 BP 的非后代，可以删。和情景 ② 比，加上"锻炼、饮食健康"这两条有利证据后，概率从 0.8033 降到 0.5862，结论从 "very likely" 变成 "likely"。

!!! quote "2026 课上老师补充（21 Oct）"
    **信念网络推断只需要四条规则（老师编号并配色）**

    ① 带公共条件 E、F 的贝叶斯公式：

    $$
    P(A\mid B,E,F)=\frac{P(B\mid A,E,F)\,P(A\mid E,F)}{P(B\mid E,F)}
    $$

    ② 带公共条件 E、F 的全概率公式（对 Case 求和）：

    $$
    P(C,D\mid E,F)=P(C,D\mid\text{Case 1},E,F)\times P(\text{Case 1}\mid E,F)+P(C,D\mid\text{Case 2},E,F)\times P(\text{Case 2}\mid E,F)
    $$

    ③ 链 A → B → C（A 绿圈 non-descendant，B 红圈 parent，C 黑圈 focus）：

    $$
    P(C\mid A,B)=P(C\mid B)
    $$

    ④ 分叉 B → C、B → D（B 红圈 parent，C、D 一起黑圈 focus）：

    $$
    P(C,D\mid B)=P(C\mid B)\times P(D\mid B)
    $$

    **小白解读**：所有信念网络分类题都是这四条的组合：用 ① 把要求的类变量和证据"翻转"，用 ③ 删掉多余的非后代条件，用 ④ 把多个孩子的联合概率拆成乘积，用 ② 算分母。①② 是普通概率公式，③④ 是网络结构带来的独立性（[Slide 47](#s47) 的性质和 [Slide 46](#s46) 的引理）。下面的 Ex.5 Q2 就是四条规则的完整演示。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q2 · 信念网络预测心脏病 { #EX26-21Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q2（21 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 46](#s46)、[Slide 47](#s47)、[Slide 49](#s49)、[Slide 51](#s51)

历年同题：历年课堂练习 EX05 Q2（2019，数据和答案 0.65 / 0.35 完全相同）。

!!! question "题目（原文）"
    **Q2 Bayes Classifier**

    We have the following Bayesian Belief Network.

    （网络结构：Exercise (E) → Heart Disease (HD)；Heart Disease (HD) → Blood Pressure (BP)；Heart Disease (HD) → Chest Pain (CP)。每个节点的条件概率表用虚线连在旁边。）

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
    **思路**：要求 $P(HD=\text{Yes}\mid E=\text{Yes},BP=\text{High},CP=\text{Yes})$ 和 $P(HD=\text{No}\mid\ldots)$，比较大小。证据里 E 是 HD 的**父节点**（放在条件里一直带着），BP、CP 是 HD 的**孩子**（要用贝叶斯公式翻转）。注意本题网络和课件 [Slide 45](#s45) 不同：只有 E、HD、BP、CP 四个节点，CP 只有一个父节点 HD。

    **Step 1：调整顺序，把父节点证据 E 放到最后**（官方第 2 行，E = Yes 用蓝色写在后面）。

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

    **Step 4：规则 ④（[Slide 46](#s46) 的引理），拆开 BP、CP。** 给定共同父节点 HD，两个孩子条件独立：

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
    - BP 和 CP 只有在**给定 HD** 时才能拆成乘积；不能写 $P(BP,CP)=P(BP)P(CP)$。
    - 只看 $P(HD=\text{Yes}\mid E=\text{Yes})=0.25<0.5$ 就答 No 是错的：忽略了高血压和胸痛两条强证据。

### ✍️ 练习 · 2026 HW2 Q4 · 信念网络预测肺癌与 BBN 的缺点 { #HW26-2-Q4 }

<span class="src src-hw26">2026 HW2 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 43](#s43)、[Slide 45](#s45)、[Slide 47](#s47)、[Slide 51](#s51)

历年同题：历年作业 HW2 Q8（题目、数据、官方答案完全相同；旧版官方解答开头还多算了一个本题用不到的边缘概率 $P(LC=\text{Yes})=0.467$）。同一网络的"反向题"（已知后验，求表里缺失的参数）见 [Final 2020 Q7](../papers/final-2020.md#q7)。

!!! question "题目（原文）"
    Q4 [20 Marks]

    We have the following Bayesian Belief Network.

    （网络结构：FamilyHistory (FH) → LungCancer (LC)，Smoker (S) → LungCancer (LC)，LungCancer (LC) → PositiveXRay (PR)。每个节点的条件概率表用虚线连在旁边。）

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
    **思路**：结构和 [Slide 51](#s51) 完全一样：类变量 LC 的两个**父节点** FH、S 已知（当背景条件带着走），一个**孩子** PR 已知（用贝叶斯公式翻转）。按老师 21 Oct 的四条规则：① 贝叶斯 → ③ 删非后代 → ② 分母全概率。

    **(a) Step 1：带公共条件 (FH = Yes, S = No) 的贝叶斯公式**（规则 ①，A = LC，B = PR）：

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=\frac{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No},LC=\text{Yes})}{P(PR=\text{Yes}\mid FH=\text{Yes},S=\text{No})}\,P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})
    $$

    **Step 2：化简分子，展开分母。**

    - 分子：PR 的父节点是 LC，已在条件里；FH、S 是 PR 的非后代，可以删掉（规则 ③，[Slide 47](#s47)）：$P(PR=\text{Yes}\mid FH,S,LC=\text{Yes})=P(PR=\text{Yes}\mid LC=\text{Yes})$。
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

    （官方解答此处印成 "1 − 0.601743"，是 0.607143 的笔误，结果 0.392857 正确。）

    **结论（官方）**：∵ $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})>P(LC=\text{No}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})$，∴ **It is more likely that the person is likely to have Lung Cancer.**

    ??? info "等价做法（补充）：先算联合概率再归一化"
        也可以直接算"类 + 全部证据"的联合概率（网络的乘积分解，见 [Slide 45](#s45)），再按 14 Oct 老师补充的归一化技巧相除：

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

    解释：① 网络的结构（谁指向谁）和每张条件概率表都必须事先知道，通常要靠领域专家给出，不能像决策树那样直接从数据里"学"出来；② 信念网络必须是**有向无环图 (DAG)**，如果变量之间存在循环影响（A 影响 B、B 又影响 A），就不能直接使用。

    **最终答案**：(a) $P(LC=\text{Yes}\mid\ldots)=0.607143>0.392857$，预测他**可能患肺癌 (Yes)**。(b) 需要预先知道网络；网络有环时不能直接使用。

    **考场标准答法（English）**：*(a) Since PR is conditionally independent of FH and S given its parent LC, P(LC=Yes | FH=Yes, S=No, PR=Yes) = P(PR=Yes | LC=Yes) P(LC=Yes | FH=Yes, S=No) / Σ_x P(PR=Yes | LC=x) P(LC=x | FH=Yes, S=No) = (0.85 × 0.45) / (0.85 × 0.45 + 0.45 × 0.55) = 0.607143, and P(LC=No | …) = 0.392857. Since 0.607143 > 0.392857, it is more likely that he has Lung Cancer. (b) It requires predefined knowledge about the network, and it cannot work directly when the network contains cycles.*

!!! warning "易错点"
    - 只看 $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})=0.45<0.5$ 就答 "No" 是错的：忽略了 X 光阳性这条证据。
    - 表里有两个 0.45：一个是 $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})$，另一个是 $P(PR=\text{Yes}\mid LC=\text{No})$，别混。
    - 查 LC 表要找 **FH = Yes, S = No** 那一行（0.45），不要错拿 FH = No, S = Yes 的 0.55。
    - $P(FH=\text{Yes})=0.3$ 和 $P(S=\text{No})=0.4$ 在分子分母中约掉，不需要。

## 最近邻分类器 { #sec-1-nearest-neighbor }

### Slide 52 · 路线图：最近邻分类器 { #s52 }

![L08 Slide 52](../assets/slides/L08/s052.jpg){ .slide loading=lazy }

三类方法列表的最后一次出现，黄色虚线圈住 **Nearest Neighbor Classifier（最近邻分类器）**：决策树、贝叶斯都讲完了，进入第三类方法。

### Slide 53 · 把记录看成空间中的点 { #s53 }

![L08 Slide 53](../assets/slides/L08/s053.jpg){ .slide loading=lazy }

**这一页在说什么**：左边是学生成绩表，两个数值属性 Computer（计算机分数）和 History（历史分数）：

| Computer | History |
|---|---|
| 100 | 40 |
| 90 | 45 |
| 20 | 95 |
| … | … |

右边把每条记录画成二维平面上的一个点（横轴 Computer，纵轴 History）。能看到两团点：**左上**一团 5 个点（计算机低、历史高，如 (20, 95)），**右下**一团 6 个点（计算机高、历史低，如 (100, 40)、(90, 45)）。

**为什么这样画**：最近邻方法的出发点是**把每条记录当成空间里的一个点**，用"距离"衡量相似程度。这张图和聚类章节（L04、L07）用的是同一组数据，此时还**没有标签**，看起来就是一个聚类问题。

### Slide 54 · 给每个点加上类标签 { #s54 }

![L08 Slide 54](../assets/slides/L08/s054.jpg){ .slide loading=lazy }

**这一页在说什么**：表格多了一列类标签 **Buy Book?**（是否买书）：

| Computer | History | Buy Book? |
|---|---|---|
| 100 | 40 | No (−) |
| 90 | 45 | Yes (+) |
| 20 | 95 | Yes (+) |
| … | … | … |

散点图里每个点标上了 "+"（买）或 "−"（不买）：

- 左上一团：4 个 "+"、1 个 "−"，大多数买；
- 右下一团：5 个 "−"、1 个 "+"，大多数不买。表里的 (90, 45) Yes 应该就是右下团里唯一的 "+"（推测）。

**和第 53 页的区别**：有了标签，这就变成了**分类**问题（第 6 页：有监督）。标签和位置有明显关系：在同一区域的点大多同类，这正是最近邻方法能用的依据。

### Slide 55 · 1-最近邻分类器 { #s55 }

![L08 Slide 55](../assets/slides/L08/s055.jpg){ .slide loading=lazy }

**这一页在说什么**：来了一个新人（"Suppose there is a new person"）：

| Computer | History | Buy Book? |
|---|---|---|
| 95 | 35 | ? |

他在图中是**红点**，位于右下那团点的右下边缘。气泡给出 **最近邻分类器 (Nearest Neighbor Classifier)** 的两步：

- **Step 1:** Find the nearest neighbor（找到离它最近的那条训练记录）；
- **Step 2:** Use the "label" of this neighbor（直接用这个邻居的标签作为预测）。

**手算**（用欧氏距离，对表中给出的 3 条记录）：

| 训练记录 | 标签 | 到 (95, 35) 的距离 |
|---|---|---|
| (100, 40) | No (−) | $\sqrt{(100-95)^2+(40-35)^2}=\sqrt{25+25}=\sqrt{50}\approx 7.07$ |
| (90, 45) | Yes (+) | $\sqrt{(90-95)^2+(45-35)^2}=\sqrt{25+100}=\sqrt{125}\approx 11.18$ |
| (20, 95) | Yes (+) | $\sqrt{(20-95)^2+(95-35)^2}=\sqrt{5625+3600}=\sqrt{9225}\approx 96.05$ |

最近的是 (100, 40)，标签 No，所以 **1-NN 预测：不买书 (No)**。图上红点紧挨着的也是一个 "−" 点，结论一致。课件没有写出答案，以上是本站按课件方法算的结果。

!!! note "前置知识：欧氏距离 (Euclidean distance)"
    两点 $p=(p_1,\dots,p_d)$ 和 $q=(q_1,\dots,q_d)$ 的欧氏距离是

    $$
    d(p,q)=\sqrt{\sum_{i=1}^{d}(p_i-q_i)^2}
    $$

    二维时就是平面上两点的直线距离（勾股定理）。只比较远近时可以不开根号，直接比较平方和，排序不变（例如 50 < 125 < 9225）。

!!! info "补充：最近邻是懒惰学习 (lazy learning)"
    最近邻**没有训练阶段**：不建任何模型，只把训练数据存起来，预测时才计算新点到所有训练点的距离，所以也叫**懒惰学习 (lazy learning)**。每次预测都要算 $n$ 个距离，代价是 $O(nd)$（$n$ 条记录、$d$ 维）。如果属性量纲不同（如年龄 0–100、收入 0–1,000,000），数值大的属性会主导距离，实践中要先做归一化。

### Slide 56 · k-最近邻分类器 { #s56 }

![L08 Slide 56](../assets/slides/L08/s056.jpg){ .slide loading=lazy }

**这一页在说什么**：同样的数据和新人 (95, 35)，气泡换成 **k-最近邻分类器 (k-Nearest Neighbor Classifier)**：

- **Step 1:** Find $k$ nearest neighbors（找离它最近的 $k$ 条训练记录）；
- **Step 2:** Use the majority of the labels of the neighbors（用这 $k$ 个邻居标签中的**多数**作为预测）。

**为什么要从 1 个邻居变成 k 个**：只看 1 个邻居容易被**噪声**带偏。图里右下团中间就有一个孤零零的 "+"。如果新点恰好离它最近，1-NN 会预测 "+"，但周围大多数是 "−"。看 $k$ 个邻居再投票，单个异常点的影响就被稀释了。

**本例**：从图上看，红点附近的几个点几乎都是 "−"，所以取较小的 $k$（如 3）时，多数票是 **No**（推测，课件没有给出全部数据）。

!!! example "补充：k 取多大有讲究"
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

---


### ✍️ 练习 · 2026 HW2 Q5(a) · 3-最近邻预测 { #HW26-2-Q5a }

<span class="src src-hw26">2026 HW2 Q5(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 55](#s55)、[Slide 56](#s56)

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
    **思路**：k-NN 两步（[Slide 56](#s56)）：① 找离新点最近的 k = 3 条训练记录；② 取它们标签的多数。题目说只写答案，但自己做时要先算距离（课件和考试默认用欧氏距离）。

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
    - 题目要求 "without any explanation"，考试时直接写答案即可；但心里要算清楚，不要只凭"离 (2, 0) 最近"就下结论（那是 1-NN）。
    - 比较远近时可以只比平方和（1 < 5 < 13 < 17），排序相同，省去开根号。

## 本章知识点速查 { #summary }

**1. 公式表**

| 名称 | 公式 | 页码 |
|---|---|---|
| 熵 (entropy) | $I(P)=-\sum_i p_i\log_2 p_i$，约定 $0\log 0=0$ | [10](#s10) |
| 分裂后的期望熵 | $\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ | [12](#s12) |
| ID3 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ | [12](#s12) |
| C4.5 SplitInfo | $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ | [21](#s21) |
| C4.5 增益（率） | $\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$ | [21](#s21) |
| CART Gini | $I(P)=1-\sum_j p_j^2$；Gain = 父节点 Gini − 子节点加权 Gini | [25](#s25) |
| 条件概率 | $P(A\mid B)=\frac{P(AB)}{P(B)}$ | [31](#s31) |
| 贝叶斯公式 | $P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}$ | [32](#s32) |
| 朴素贝叶斯 | $P(x_1,\dots,x_m\mid C)=\prod_i P(x_i\mid C)$；选 $\arg\max_C P(C)\prod_i P(x_i\mid C)$ | [33](#s33)、[39](#s39) |
| 条件独立 | $P(X\mid Y,Z)=P(X\mid Z)\Rightarrow P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ | [46](#s46) |
| 全概率公式 | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ | [49](#s49) |
| 带条件的贝叶斯 | $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$ | [51](#s51) |
| 欧氏距离 | $d(p,q)=\sqrt{\sum_i(p_i-q_i)^2}$ | [55](#s55) |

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
6. 第 27 页把 Income 错写成 Race 两处，结果数值本身是对的。
7. 朴素贝叶斯的条件概率分母是**类内记录数**；一个 0 就让整个乘积为 0。
8. 比较后验时 $P(X)$ 可以约掉，但写答案时要说明理由。
9. 信念网络里条件独立是对**非后代**、且以**父节点已知**为前提；对后代不独立。
10. 信念网络推断时，分母要用与已知条件对应的 CPT 行，不能用边缘概率。
11. k-NN：题目通常要求写出邻居编号；两类问题 $k$ 取奇数避免平票。

**6. 与其他章节的联系**

- 熵与 L07 子空间聚类的熵是同一个定义：[L07 Slide 30](L07-subspace-clustering.md#s30)。
- 数据流上的决策树 **Hoeffding Tree** 复用本章的 ID3 信息增益：[L14 Slide 14](L14-other-data-stream.md#s14)。
- 第 53 页的 Computer / History 数据与聚类章节相同，对比"无标签聚类"和"有标签分类"：[L04 聚类](L04-clustering.md)。
- 更多分类器：[L09 SVM](L09-svm.md)、[L10 神经网络](L10-neural-network.md)、[L11 RNN](L11-rnn.md)；多个分类器投票（集成）见 [L19](L19-advanced-topics.md)。
