# L07 · 分类 (Classification)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b) · [2019 Q4(b)](../papers/final-2019.md#q4b) · [2019 Q7(b)](../papers/final-2019.md#q7b) · [2019 Q9(a)](../papers/final-2019.md#q9a) · [2020 Q2(a) Version A](../papers/final-2020.md#q2-va) · [2020 Q2(c) Version B](../papers/final-2020.md#q2-vb) · [2020 Q7(a) Version A](../papers/final-2020.md#q7-va) · [2020 Q7(a) Version B](../papers/final-2020.md#q7-vb) · [2020 Q7(b)](../papers/final-2020.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 分类问题入门 { #sec-1-classification-intro }

### 什么是分类：用一棵决策树预测 { #s2 }

![L07 Slide 2](../assets/slides/L07/s002.jpg){ .slide loading=lazy }

!!! tip "考点"
    2019 Q3b：给几棵树预测新记录（多数投票），写出根到叶的路径：*"Since Child = no and Income = high, we reach the leaf with 100% Yes. Thus, we predict Insurance = Yes."*

### 训练集 → 决策树 → 预测测试数据 { #s3 }

![L07 Slide 3](../assets/slides/L07/s003.jpg){ .slide loading=lazy }

### 分类与聚类的异同 (Same/Difference) { #s6 }

![L07 Slide 6](../assets/slides/L07/s006.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Similarity: both group records according to their attribute values. Difference: classification is supervised (training records have predefined class labels, and we predict the label of a new record). Clustering is unsupervised (no labels, records in the same cluster are similar and records in different clusters are dissimilar).*

---

## 决策树（一）：ID3 与熵 { #sec-1-decision-tree-id3 }

### 三种决策树算法：ID3、C4.5、CART { #s8 }

![L07 Slide 8](../assets/slides/L07/s008.jpg){ .slide loading=lazy }

### 熵的引例：32 个等可能结果需要 5 比特 { #s9 }

![L07 Slide 9](../assets/slides/L07/s009.jpg){ .slide loading=lazy }

### 熵的定义 { #s10 }

![L07 Slide 10](../assets/slides/L07/s010.jpg){ .slide loading=lazy }

!!! warning "易错点"
    用 $\log_2$，不是 L13 Hoeffding bound 的 $\ln$（2019 Q7b 题干强调）。

### 熵的三个例子：越小越"有信息" { #s11 }

![L07 Slide 11](../assets/slides/L07/s011.jpg){ .slide loading=lazy }

### 根节点：Info(T) 与属性 Race 的信息增益 { #s12 }

![L07 Slide 12](../assets/slides/L07/s012.jpg){ .slide loading=lazy }

### 属性 Income 的信息增益 { #s13 }

![L07 Slide 13](../assets/slides/L07/s013.jpg){ .slide loading=lazy }

### 属性 Child 增益最大 → 用 Child 分裂根节点 { #s14 }

![L07 Slide 14](../assets/slides/L07/s014.jpg){ .slide loading=lazy }

!!! tip "考点"
    每个节点写 Info(T)、各子集 Info、Info(A, T)、Gain(A, T)，最后：*"Since Gain(Child, T) is the largest, we choose attribute Child for splitting."*

### 第二层（child=no 分支）：Race 的增益 { #s15 }

![L07 Slide 15](../assets/slides/L07/s015.jpg){ .slide loading=lazy }

!!! warning "易错点"
    第二层的 $\text{Info}(T)$ 用**当前节点**重算（0.7219，不是 1），权重分母是 5。

### 第二层：Income 增益最大 → 按 Income 分裂 { #s16 }
<span id="s17"></span>

![L07 Slide 17](../assets/slides/L07/s017.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L07 Slide 16](../assets/slides/L07/s016.jpg){ .slide loading=lazy }
    ![L07 Slide 17](../assets/slides/L07/s017.jpg){ .slide loading=lazy }

### 最终的决策树与新样本的预测 { #s18 }

![L07 Slide 18](../assets/slides/L07/s018.jpg){ .slide loading=lazy }

### 什么时候停止分裂：终止条件 { #s19 }

![L07 Slide 19](../assets/slides/L07/s019.jpg){ .slide loading=lazy }

!!! tip "考点"
    考题会给终止条件（2026 HW2 Q3："at most 3 records"，历年 HW2 Q7："at least 80% records with the same label, or at most 2 records"）。每个节点先查终止条件，满足就写叶子（多数类 + 百分比）。

---

## 决策树（二）：C4.5 与增益率 { #sec-1-c45-gain-ratio }

### C4.5：用 SplitInfo 惩罚多值属性 { #s21 }

![L07 Slide 21](../assets/slides/L07/s021.jpg){ .slide loading=lazy }

!!! warning "易错点"
    SplitInfo 用**属性取值比例**（high 2/8、low 6/8），不是 yes / no 比例。

### C4.5 例子：属性 Race { #s22 }

![L07 Slide 22](../assets/slides/L07/s022.jpg){ .slide loading=lazy }

### C4.5 例子：Income（以及留空的 Child） { #s23 }

![L07 Slide 23](../assets/slides/L07/s023.jpg){ .slide loading=lazy }

Child（课件留空）= 0.5750 → 根选 Child。第二层 child=no：Race 0.1010，Income 1 → 选 Income，树同 ID3。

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
    $$
    \begin{aligned}
    \text{Info}(T)&=1,\qquad \text{Info}(T_{\text{yes}})=0,\qquad \text{Info}(T_{\text{no}})=-\tfrac{1}{5}\log\tfrac{1}{5}-\tfrac{4}{5}\log\tfrac{4}{5}=0.7219\\
    \text{Info}(\text{Child},T)&=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.7219=0.4512\\
    \text{SplitInfo}(\text{Child})&=-\tfrac{3}{8}\log\tfrac{3}{8}-\tfrac{5}{8}\log\tfrac{5}{8}=0.9544\\
    \text{Gain}(\text{Child},T)&=\frac{1-0.4512}{0.9544}=\frac{0.5488}{0.9544}=0.5750
    \end{aligned}
    $$

## 决策树（三）：CART 与 Gini 指数 { #sec-1-cart-gini }

### CART 的不纯度度量：Gini { #s25 }

![L07 Slide 25](../assets/slides/L07/s025.jpg){ .slide loading=lazy }

课件和官方解答把 Gini 值也写成 "Info"，Gain 不除 SplitInfo。

### CART 例子：属性 Race { #s26 }

![L07 Slide 26](../assets/slides/L07/s026.jpg){ .slide loading=lazy }

!!! warning "易错点"
    CART 根节点 $\text{Info}(T)=\frac{1}{2}$，**不是 1**。

### CART 例子：Income（以及留空的 Child） { #s27 }

![L07 Slide 27](../assets/slides/L07/s027.jpg){ .slide loading=lazy }

Child（课件留空）= 0.3 → 根选 Child。第二层（$\text{Info}(T)=0.32$）：Race 0.02，Income 0.32 → 选 Income。

!!! tip "考点"
    - CART 手工建树：2020 Final Q2、2026 HW2 Q3、历年 HW2 Q6。
    - 2019 Final Q9a："if Imp-CART(A) > Imp-CART(B), then Imp-ID3(A) > Imp-ID3(B)?" **No**（构造反例）。

### ✍️ 练习 · 2026 课堂练习 Ex.5 Q1(b) · CART 下的 Gain(Child, T) { #EX26-14Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.5 Q1(b)（14 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[CART 的不纯度度量：Gini](#s25)、[CART 例子：属性 Race](#s26)、[CART 例子：Income（以及留空的 Child）](#s27)

!!! question "题目（原文）"
    （表格同 [Ex.5 Q1(a)](#EX26-9Oct-1)：Race / Income / Child / Insurance 的 8 条记录。）

    (b) In CART decision tree, what is the value of Gain(Child, T) where T is a set of all tuples in the above table?

??? success "分步解析与答案"
    $$
    \begin{aligned}
    \text{Info}(T)&=1-\left(\tfrac{1}{2}\right)^2-\left(\tfrac{1}{2}\right)^2=\tfrac{1}{2}\\
    \text{Info}(T_{\text{yes}})&=1-1^2-0^2=0,\qquad \text{Info}(T_{\text{no}})=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32\\
    \text{Info}(\text{Child},T)&=\tfrac{3}{8}\times 0+\tfrac{5}{8}\times 0.32=0.2\\
    \text{Gain}(\text{Child},T)&=\tfrac{1}{2}-0.2=0.3
    \end{aligned}
    $$

### ✍️ 练习 · 2026 HW2 Q3 · CART 建树、预测与 C4.5 vs ID3 { #HW26-2-Q3 }

<span class="src src-hw26">2026 HW2 Q3</span> <span class="ans ans-official">有官方解答</span> 知识点：[根节点：Info(T) 与属性 Race 的信息增益](#s12)、[什么时候停止分裂：终止条件](#s19)、[C4.5：用 SplitInfo 惩罚多值属性](#s21)、[CART 的不纯度度量：Gini](#s25)、[CART 例子：Income（以及留空的 Child）](#s27)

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
    **(a)(i) 根**：$\text{Info}(T)=0.5$。

    $$
    \begin{aligned}
    \text{Income}:&\ \text{Info}(T_{\text{high}})=0,\ \text{Info}(T_{\text{medium}})=1-\left(\tfrac{1}{5}\right)^2-\left(\tfrac{4}{5}\right)^2=0.32,\ \text{Info}(\text{Income},T)=\tfrac{5}{8}\times 0.32=0.2,\ \text{Gain}=0.3\\
    \text{Have\_iPhone17}:&\ \text{Info}(T_{\text{yes}})=\text{Info}(T_{\text{no}})=0.5,\ \text{Info}(\text{Have\_iPhone17},T)=0.5,\ \text{Gain}=0\\
    \text{Have\_iPad}:&\ \text{Info}(T_{\text{yes}})=0,\ \text{Info}(T_{\text{no}})=1-\tfrac{1}{9}-\tfrac{4}{9}=0.4444,\ \text{Info}(\text{Have\_iPad},T)=\tfrac{3}{4}\times 0.4444=0.3333,\ \text{Gain}=0.1667
    \end{aligned}
    $$

    选 **Income**。high {1,2,4} 停，medium {3,5,6,7,8} 继续。

    **medium 节点**：$\text{Info}(T)=0.32$。

    $$
    \begin{aligned}
    \text{Have\_iPhone17}:&\ \text{Info}(T_{\text{yes}})=1-\left(\tfrac{1}{3}\right)^2-\left(\tfrac{2}{3}\right)^2=0.4444,\ \text{Info}(T_{\text{no}})=0,\ \text{Info}(\text{Have\_iPhone17},T)=\tfrac{3}{5}\times 0.4444=0.26664,\ \text{Gain}=0.05336\\
    \text{Have\_iPad}:&\ \text{Info}(T_{\text{yes}})=\text{undefined}\ (\text{空集}),\ \text{Info}(T_{\text{no}})=0.32,\ \text{Info}(\text{Have\_iPad},T)=0.32,\ \text{Gain}=0
    \end{aligned}
    $$

    选 **Have_iPhone17**，{3,5,6}、{7,8} 都停。最终的树（官方答案）：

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

    **(a)(ii)** 官方答案：**It is likely that he will not buy an iPhone17Duo.**

    **(b)** 官方答案：

    - **Difference**: The definition of the gain used in C4.5 is different from that used in ID3. The gain used in C4.5 is equal to the gain used in ID3 divided by SplitInfo.
    - **Reason**: In ID3, there is a higher tendency to choose an attribute containing more values (e.g., attribute identifier and attribute HKID). Thus, SplitInfo in C4.5 is used to penalize an attribute containing more values. If this value is larger, the penalty is larger.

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
    **(a)(i) 根**：$\text{Info}(T)=1$。

    $$
    \begin{aligned}
    \text{NoOfPapers}:&\ \text{Info}(T_{\text{enough}})=0,\ \text{Info}(T_{\text{many}})=0.8113,\ \text{Info}(T_{\text{few}})=0,\ \text{Info}(\text{NoOfPapers},T)=\tfrac{1}{2}\times 0.8113=0.405\\
    &\ \text{SplitInfo}=-\tfrac{1}{8}\log\tfrac{1}{8}-\tfrac{1}{2}\log\tfrac{1}{2}-\tfrac{3}{8}\log\tfrac{3}{8}=1.4056,\ \text{Gain}=\frac{1-0.405}{1.4056}=0.4233\\
    \text{Age}:&\ \text{Info}(\text{Age},T)=1,\ \text{SplitInfo}=1,\ \text{Gain}=0\\
    \text{Major}:&\ \text{Info}(\text{Major},T)=1,\ \text{SplitInfo}=H(\tfrac12,\tfrac14,\tfrac14)=1.5,\ \text{Gain}=0
    \end{aligned}
    $$

    选 **NoOfPapers**。enough [1]、few [5,7,8] 停，many [2,3,4,6]（75% < 80%）继续。

    **many 节点**：$\text{Info}(T)=0.8113$。

    $$
    \begin{aligned}
    \text{Age}:&\ \text{Info}(T_{\text{young}})=1,\ \text{Info}(T_{\text{old}})=0,\ \text{Info}(\text{Age},T)=0.5,\ \text{SplitInfo}=1,\ \text{Gain}=\frac{0.8113-0.5}{1}=0.3113\\
    \text{Major}:&\ \text{Info}(T_{\text{CS}})=1,\ \text{Info}(T_{\text{CivilEng}})=\text{Info}(T_{\text{DataSci}})=0,\ \text{Info}(\text{Major},T)=0.5,\ \text{SplitInfo}=1.5,\ \text{Gain}=\frac{0.8113-0.5}{1.5}=0.2075
    \end{aligned}
    $$

    选 **Age**，old [3,4]、young [2,6] 都停。最终的树（官方答案）：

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

    **(a)(ii)** 官方答案：**It is 50% probability that this PhD student will become a professor.**

    **(b)** 官方答案：

    - (i) Person A said this because his claim is based on this "instance" of the "training set" only and based on some specific parameter values for this decision tree.
    - (ii) Person B said this because he thought that the result is just based on this "instance" of the training set. It is possible that other attributes could be found in X based on other instances of the training set.
    - (iii) Person A is more unreasonable since the "instance" of the training set is just a "small" snapshot of the whole population.

    **(c)** 同 [2026 HW2 Q3(b)](#HW26-2-Q3)。

    **(d)** 同 [Final 2019 Q9(a)](../papers/final-2019.md#q9a)：**No**，可构造 A、B 使 CART 下 A 的 Gain 大于 B，而 ID3 下 A 的 Gain 小于 B。

## 贝叶斯分类器（一）：朴素贝叶斯 { #sec-1-naive-bayes }

### 朴素贝叶斯是一种统计分类器 { #s30 }

![L07 Slide 30](../assets/slides/L07/s030.jpg){ .slide loading=lazy }

### 条件概率 { #s31 }

![L07 Slide 31](../assets/slides/L07/s031.jpg){ .slide loading=lazy }

### 贝叶斯公式 (Bayes Rule) { #s32 }

![L07 Slide 32](../assets/slides/L07/s032.jpg){ .slide loading=lazy }

### 朴素贝叶斯的独立性假设 { #s33 }

![L07 Slide 33](../assets/slides/L07/s033.jpg){ .slide loading=lazy }

### 从训练表估计所有概率，并计算两个似然 { #s34 }
<span id="s35"></span><span id="s36"></span><span id="s37"></span><span id="s38"></span>

![L07 Slide 34](../assets/slides/L07/s034.jpg){ .slide loading=lazy }

??? abstract "查看第 34–38 页原图（逐步展示）"
    ![L07 Slide 34](../assets/slides/L07/s034.jpg){ .slide loading=lazy }
    ![L07 Slide 35](../assets/slides/L07/s035.jpg){ .slide loading=lazy }
    ![L07 Slide 36](../assets/slides/L07/s036.jpg){ .slide loading=lazy }
    ![L07 Slide 37](../assets/slides/L07/s037.jpg){ .slide loading=lazy }
    ![L07 Slide 38](../assets/slides/L07/s038.jpg){ .slide loading=lazy }

!!! warning "易错点"
    $P(x_i\mid C)$ 的分母是**该类记录数**（4），不是 8。

### 用贝叶斯公式写出两个后验概率 { #s39 }
<span id="s40"></span>

![L07 Slide 40](../assets/slides/L07/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 39–40 页原图（逐步展示）"
    ![L07 Slide 39](../assets/slides/L07/s039.jpg){ .slide loading=lazy }
    ![L07 Slide 40](../assets/slides/L07/s040.jpg){ .slide loading=lazy }

### 比较后验，作出预测 { #s41 }

![L07 Slide 41](../assets/slides/L07/s041.jpg){ .slide loading=lazy }

!!! abstract "朴素贝叶斯四步"
    先验 $P(C)$ → 类内数出 $P(x_i\mid C)$ → $P(C)\prod_i P(x_i\mid C)$ → 取最大的类。

!!! tip "考点"
    *$P(X\mid\text{Yes})P(\text{Yes})=\frac{3}{4}\times\frac{1}{2}\times\frac{1}{4}\times\frac{1}{2}=0.046875$ and $P(X\mid\text{No})P(\text{No})=\frac{1}{4}\times 0\times 1\times\frac{1}{2}=0$. Since $P(X)$ is the same for all classes, $P(\text{Yes}\mid X)>P(\text{No}\mid X)$, so we predict that the new person will buy an insurance.*

## 贝叶斯分类器（二）：贝叶斯信念网络 { #sec-1-bayesian-belief-network }

### 朴素贝叶斯 vs 贝叶斯信念网络 { #s43 }

![L07 Slide 43](../assets/slides/L07/s043.jpg){ .slide loading=lazy }

!!! tip "考点"
    2020 Final Q7(b)、2026 HW2 Q4(b) 问 BBN 的缺点：*It requires a predefined knowledge about the network, and it cannot work directly when the network contains cycles.*

### 属性之间有依赖：心脏病数据 { #s44 }

![L07 Slide 44](../assets/slides/L07/s044.jpg){ .slide loading=lazy }

### 网络结构与条件概率表 { #s45 }

![L07 Slide 45](../assets/slides/L07/s045.jpg){ .slide loading=lazy }

### 条件独立的定义与一个引理 { #s46 }

![L07 Slide 46](../assets/slides/L07/s046.jpg){ .slide loading=lazy }

### ✍️ 练习 · 2026 课堂练习（16 Oct）· 证明条件独立引理 { #EX26-16Oct-1 }

<span class="src src-ex26">2026 课堂练习（16 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[条件概率](#s31)、[条件独立的定义与一个引理](#s46)、[关键性质：给定父节点，节点与非后代条件独立](#s47)

!!! question "题目（原文）"
    Show that [if X is conditionally independent of Y given Z,] $P(X, Y\mid Z) = P(X\mid Z)\cdot P(Y\mid Z)$

??? success "分步解析与答案"
    **证明（官方）**：

    $$
    \begin{aligned}
    P(X,Y\mid Z)&=\frac{P(X,Y,Z)}{P(Z)}\\
    &=\frac{P(X,Y,Z)}{P(Y,Z)}\cdot\frac{P(Y,Z)}{P(Z)}\\
    &=P(X\mid Y,Z)\cdot P(Y\mid Z)\\
    &=P(X\mid Z)\cdot P(Y\mid Z)\qquad\blacksquare
    \end{aligned}
    $$

### 关键性质：给定父节点，节点与非后代条件独立 { #s47 }

![L07 Slide 47](../assets/slides/L07/s047.jpg){ .slide loading=lazy }

### 三种预测情景：已知的信息越来越多 { #s48 }

![L07 Slide 48](../assets/slides/L07/s048.jpg){ .slide loading=lazy }

### 情景 ①：什么都不知道，P(HD=Yes) = 0.49 { #s49 }

![L07 Slide 49](../assets/slides/L07/s049.jpg){ .slide loading=lazy }

### 情景 ②：已知 BP=High，P(HD=Yes | BP=High) = 0.8033 { #s50 }

![L07 Slide 50](../assets/slides/L07/s050.jpg){ .slide loading=lazy }

### 情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862 { #s51 }

![L07 Slide 51](../assets/slides/L07/s051.jpg){ .slide loading=lazy }

!!! abstract "信念网络推断题的通用模板"
    带条件的贝叶斯（子节点证据放似然，父节点证据放条件）→ 删掉似然里的非后代条件 → 分母对类变量求和 → 比较后验。

!!! tip "考点"
    2026 HW2 Q4、历年 HW2 Q8、Ex.5 Q2 与情景 ③ 同构。2020 Final Q7(a) 已知后验，反解 CPT 中缺失的 $x,y$。

!!! warning "易错点"
    分母的 $P(\text{HD}=x\mid\cdot)$ 用**对应已知条件那一行**（0.25 / 0.75），不是边缘概率 0.49 / 0.51。

!!! quote "2026 课上老师补充（21 Oct）"
    ① $P(A\mid B,E,F)=\frac{P(B\mid A,E,F)\,P(A\mid E,F)}{P(B\mid E,F)}$　② $P(C,D\mid E,F)=\sum_{\text{case}}P(C,D\mid\text{case},E,F)\,P(\text{case}\mid E,F)$

    ③ 链 A → B → C：$P(C\mid A,B)=P(C\mid B)$　④ 分叉 B → C、B → D：$P(C,D\mid B)=P(C\mid B)\,P(D\mid B)$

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
    **规则 ①**：

    $$
    P(HD=\text{Yes}\mid BP=\text{High},CP=\text{Yes},E=\text{Yes})=\frac{P(BP=\text{High},CP=\text{Yes}\mid HD=\text{Yes},E=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **规则 ③④**：

    $$
    =\frac{P(BP=\text{High}\mid HD=\text{Yes})\times P(CP=\text{Yes}\mid HD=\text{Yes})\times P(HD=\text{Yes}\mid E=\text{Yes})}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}=\frac{0.85\times 0.8\times 0.25}{P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})}
    $$

    **规则 ② 算分母**：

    $$
    \begin{aligned}
    P(BP=\text{High},CP=\text{Yes}\mid E=\text{Yes})&=P(BP=\text{High}\mid HD=\text{Yes})\,P(CP=\text{Yes}\mid HD=\text{Yes})\,P(HD=\text{Yes}\mid E=\text{Yes})\\
    &\quad+P(BP=\text{High}\mid HD=\text{No})\,P(CP=\text{Yes}\mid HD=\text{No})\,P(HD=\text{No}\mid E=\text{Yes})\\
    &=0.85\times 0.8\times 0.25+0.2\times 0.6\times 0.75=0.17+0.09=0.26
    \end{aligned}
    $$

    $P(HD=\text{Yes}\mid\ldots)=\frac{0.17}{0.26}=0.65$，$P(HD=\text{No}\mid\ldots)=0.35$。官方结论：**It is likely that this person will suffer from Heart Disease.**

!!! warning "易错点"
    $P(E=\text{Yes})=0.7$ 用不到。$P(HD=\text{No}\mid E=\text{Yes})=0.75$，不是 0.45。

### ✍️ 练习 · 2026 HW2 Q4 · 信念网络预测肺癌与 BBN 的缺点 { #HW26-2-Q4 }

<span class="src src-hw26">2026 HW2 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[朴素贝叶斯 vs 贝叶斯信念网络](#s43)、[网络结构与条件概率表](#s45)、[关键性质：给定父节点，节点与非后代条件独立](#s47)、[情景 ③：已知 E=Yes、D=Healthy、BP=High，结果 0.5862](#s51)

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
    **(a)**

    $$
    P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})=\frac{P(PR=\text{Yes}\mid LC=\text{Yes})\,P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No})}{\sum_{x}P(PR=\text{Yes}\mid LC=x)\,P(LC=x\mid FH=\text{Yes},S=\text{No})}
    $$

    $$
    =\frac{0.85\times 0.45}{0.85\times 0.45+0.45\times 0.55}=\frac{0.3825}{0.63}=0.607143,\qquad P(LC=\text{No}\mid\ldots)=0.392857
    $$

    **结论（官方）**：∵ $P(LC=\text{Yes}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})>P(LC=\text{No}\mid FH=\text{Yes},S=\text{No},PR=\text{Yes})$，∴ **It is more likely that the person is likely to have Lung Cancer.**

    **(b) 官方答案（Disadvantages）**：

    - The Bayesian Belief network classifier requires a predefined knowledge about the network.
    - The Bayesian Belief Network classifier cannot work directly when the network contains cycles.

## 最近邻分类器 { #sec-1-nearest-neighbor }

### 把记录看成空间中的点 { #s53 }

![L07 Slide 53](../assets/slides/L07/s053.jpg){ .slide loading=lazy }

### 给每个点加上类标签 { #s54 }

![L07 Slide 54](../assets/slides/L07/s054.jpg){ .slide loading=lazy }

### 1-最近邻分类器 { #s55 }

![L07 Slide 55](../assets/slides/L07/s055.jpg){ .slide loading=lazy }

### k-最近邻分类器 { #s56 }

![L07 Slide 56](../assets/slides/L07/s056.jpg){ .slide loading=lazy }

!!! tip "考点"
    2019 Final Q4b 要写预测和 3 个最近邻的**编号**：*"The 3 nearest neighbors are records 8, 9 and 13 with labels No, Yes and Yes. The majority label is Yes, so we predict Yes."*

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
    距离 $1,\sqrt5,\sqrt{13},\sqrt{17}$，前 3 个标签 No、No、Yes。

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
| k-NN | 算距离 → 取最近 $k$ 个（写编号）→ 多数投票 |
