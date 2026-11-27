# L09 · 支持向量机 (SVM)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 9 · `9-SVM.ppt` · 共 22 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q8(b) · SVM：为什么改写为最小化 w1²+w2²（二次规划）；约束个数 200](../papers/final-2019.md#q8b)；[历年 Final 2020 Q6(a) · 标签 Yes/No → 1/−1](../papers/final-2020.md#q6a)；[历年 Final 2020 Q6(b) · SVM 写成二次规划（目标 + 8 个约束）](../papers/final-2020.md#q6b)；[历年 Final 2022 Q3(b) · 线性 SVM：±1 标签、二次规划、最优解 w1=w2=0.25, b=-4](../papers/final-2022.md#q3b)
    - **本章作业 / 课堂练习（2 道，已嵌入讲义对应位置）**：[2026 HW2 Q5(b) · 把 SVM 写成二次规划](#HW26-2-Q5b)；[历年作业 HW2 Q10 · SVM 目标函数改写与约束个数](#PHW2-Q10)

## 本章导学 { #intro }

**这一章解决什么问题？** 还是分类 (classification)：给一批带类别标签 (class label) 的训练数据，学出一个模型，用来预测新数据属于哪一类。L08 已经学过决策树、贝叶斯分类器和最近邻分类器，这一章学另一个经典模型：**支持向量机 (Support Vector Machine, SVM)**。

它的核心思想可以用一句话概括：**在两类点之间找一条“马路”最宽的分隔线**，也就是最大化间隔 (margin)。然后把这个几何问题写成一个能高效求解的**二次规划 (quadratic programming)** 问题。如果数据根本无法用直线分开，就先用一个非线性映射把数据搬到更高维的空间，在那里再用线性 SVM，这就是**非线性 SVM**。

**在数据挖掘里的位置**：属于“分类”这一大任务。本课把它和神经网络 (L10)、循环神经网络 (L11) 一起归为“其他分类模型 (Other Classification Models)”。它和 L10 的联系很紧：神经元的 $net=w_1x_1+w_2x_2+b$ 和 SVM 的分隔线是同一种线性形式，而且两者都要先把类别标签换成数字（如 Yes→$+1$、No→$-1$）。

**学习路线**

| 小节 | Slides | 内容 |
|---|---|---|
| SVM 概览 | 1–5 | 回顾已学的分类器；SVM 在本课中的位置；线性和非线性两部分；SVM 的优点 |
| 线性 SVM：分隔线、支持向量与间隔 | 6–11 | 用直线 $w_1x_1+w_2x_2+b=0$ 分类；分隔线不唯一；支持向量与间隔；两条平行边界线 $\pm D$ |
| 线性 SVM：约束条件与二次规划 | 12–18 | 用标签 $y$ 统一写出约束 $y(w_1x_1+w_2x_2+b)\ge 1$；间隔公式 $\frac{2}{\sqrt{w_1^2+w_2^2}}$；最大化间隔 → 最小化 $w_1^2+w_2^2$ → 二次规划；推广到 n 维超平面 |
| 非线性 SVM | 19–22 | 直线分不开的数据；两步法：非线性映射到高维 + 在高维用线性 SVM |

**需要的前置知识（都在第一次用到的那一页就地补课）**

| 前置知识 | 在哪页补 |
|---|---|
| 分类问题的基本术语（训练集、属性、类别标签） | [Slide 2](#s2) |
| 平面直角坐标、直线方程、点在直线的哪一侧 | [Slide 6](#s6) |
| 向量、点积 (dot product)、范数 (norm) | [Slide 6](#s6) |
| 泛化 (generalization) 与过拟合 (overfitting) | [Slide 10](#s10) |
| 平行线、方程整体乘一个常数 | [Slide 11](#s11) |
| 点到直线的距离、两条平行线的距离 | [Slide 14](#s14) |
| 最优化问题：目标函数、约束、最优解 | [Slide 15](#s15) |
| 单调函数与“等价改写”优化目标 | [Slide 16](#s16) |
| 线性规划与二次规划 | [Slide 17](#s17) |
| n 维向量与超平面 | [Slide 18](#s18) |
| 映射（函数）$\varphi$ 与特征空间 | [Slide 21](#s21) |

**考试重要程度：高。** 这一章课件只有 22 页，但几乎每年都考，而且题型非常固定：

- 2019 Final Q8(b)（与历年作业 HW2 Q10 同题）：为什么要把目标函数改写成 $w_1^2+w_2^2$？200 条记录一共有多少个 $Y(w_1A_1+w_2A_2+b)\ge 1$ 形式的约束？
- 2020 Final Q6(a)(b)：把 Yes/No 标签换成 $1/-1$；把 SVM 写成二次规划，列出目标函数和**所有**约束。
- 2022 Final Q3(b)：写出带 $\pm 1$ 标签的数据表 → 写出二次规划 → 判断能否求解并给出 $w_1,w_2,b$ 的值。
- 2026 HW2 Q5(b)：标签转换 + 写出二次规划。

所以 [Slide 12](#s12)–[Slide 17](#s17)（约束怎么来、间隔公式、为什么改写成二次规划）是绝对重点，必须会“对着一张数据表把整套二次规划写出来”。

## SVM 概览 { #sec-1-svm-overview }

### Slide 1 · 标题页：其他分类模型之支持向量机 { #s1 }

![L09 Slide 1](../assets/slides/L09/s001.jpg){ .slide loading=lazy }

标题是 “Other Classification Models: Support Vector Machine (SVM)”，由 Raymond Wong 准备并讲授。“Other” 的意思是：在 L08 的三种分类器之后，再介绍“其他”分类模型，本章是其中第一个，即支持向量机。

名字的由来（后面 [Slide 10](#s10) 会看到）：最终的分隔线只由少数几个“顶”在边界上的训练点决定，这些点叫**支持向量 (support vectors)**，就像几根柱子“支撑 (support)”着整条分隔带。

### Slide 2 · 回顾：已经学过的分类方法 { #s2 }

![L09 Slide 2](../assets/slides/L09/s002.jpg){ .slide loading=lazy }

这一页列出 L08 学过的三种分类器 (classifier)：

1. **决策树 (Decision Tree)**：按属性一层层划分数据，形成“如果……那么……”的树形规则。
2. **贝叶斯分类器 (Bayesian Classifier)**：用贝叶斯公式计算“在这些属性值下属于每一类的概率”，选概率最大的类。
3. **最近邻分类器 (Nearest Neighbor Classifier)**：找离新点最近的训练点（或 k 个），按它们的类别投票。

这一页是承上启下：分类问题本身不变，接下来换一种完全不同的思路，即**几何的思路**，在空间里画线把两类分开。详见 [L08 分类](L08-classification.md)。

!!! note "前置知识：分类 (classification) 的基本术语"
    - **记录 / 元组 (record / tuple)**：数据表的一行，例如一位顾客。
    - **输入属性 (input attributes)**：用来做判断的列，例如“电脑数量 $x_1$”“手机数量 $x_2$”。SVM 要求它们是**数值**。
    - **目标属性 / 类别标签 (target attribute / class label)**：要预测的列，例如“是否购买 (Yes/No)”。
    - **训练集 (training set)**：已知标签的数据，用来“学”模型。
    - **模型 (model)**：学出来的规则。对 SVM 来说，模型就是几个数 $w_1,w_2,b$（见 [Slide 6](#s6)）。
    - **预测 (prediction)**：对一个新记录，用模型算出它的类别。

    这种“训练数据带标签”的学习叫**监督学习 (supervised learning)**。

### Slide 3 · 其他分类模型 { #s3 }

![L09 Slide 3](../assets/slides/L09/s003.jpg){ .slide loading=lazy }

这一页列出“其他分类模型”的三个成员，其中 **Support Vector Machine (SVM)** 被黄色虚线圈出，表示本章讲它：

- Support Vector Machine (SVM)：本章 L09。
- Neural Network（神经网络）：下一章 [L10](L10-neural-network.md)。
- Recurrent Neural Network（循环神经网络）：[L11](L11-rnn.md)。

### Slide 4 · SVM 分两部分：线性与非线性 { #s4 }

![L09 Slide 4](../assets/slides/L09/s004.jpg){ .slide loading=lazy }

本章的目录。SVM 分为两部分：

- **线性支持向量机 (Linear Support Vector Machine)**：被黄色虚线圈出，表示接下来先讲它（[Slide 5](#s5)–[Slide 18](#s18)）。“线性”指分类边界是一条**直线**（高维时是一个**超平面**）。
- **非线性支持向量机 (Non-linear Support Vector Machine)**：后面讲（[Slide 19](#s19)–[Slide 22](#s22)），用于直线分不开的数据，在原空间里得到的边界是弯曲的。

[Slide 19](#s19) 会再出现同一张目录，那时圈的是第二项。

### Slide 5 · SVM 的优点 { #s5 }

![L09 Slide 5](../assets/slides/L09/s005.jpg){ .slide loading=lazy }

课件给出 SVM 的两个优点 (Advantages)：

1. **Can be visualized（可以可视化）**：SVM 的结果是一条分隔线（或超平面）加上两侧的间隔带，几何意义非常直观。二维、三维时可以直接画出来，一眼看出哪些点是支持向量、间隔有多宽。相比之下，神经网络的权重很难直观解释。
2. **Accurate when the data is well partitioned（数据分得开时很准确）**：如果两类数据之间本来就有明显的空隙（well partitioned，即“划分得好”），SVM 会把边界放在空隙的正中间，离两边都尽量远，因此对新数据的预测准确率高。

!!! info "直观理解：“well partitioned” 是什么意思"
    想象两群人分别站在操场两侧，中间留出一条空地。“分得好”就是这条空地确实存在、而且比较宽。SVM 擅长的正是“在空地正中间画线”。如果两群人混在一起（见 [Slide 20](#s20)），线性 SVM 就不好用了，这时需要非线性 SVM。

!!! tip "考点"
    简答题可能问 “What are the advantages of SVM?”。按课件答两点即可：

    - *It can be visualized* (the decision boundary and the margin have a clear geometric meaning).
    - *It is accurate when the data is well partitioned* (i.e., when the two classes are well separated).

!!! warning "易错点"
    课件只列了优点。以下缺点是**补充**，不是课件原话，答题时不要当成课件结论：本章讲的（硬间隔）线性 SVM 要求数据线性可分，否则约束无解；训练时要解一个约束个数等于记录条数的二次规划，数据量很大时较慢。

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### Slide 6 · 用一条直线把两类点分开 { #s6 }

![L09 Slide 6](../assets/slides/L09/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：横轴是属性 $x_1$，纵轴是属性 $x_2$，每条记录就是平面上的一个点。左下方 4 个**浅黄色点**是一类，右上方 4 个**蓝色点**是另一类。一条从左上斜到右下的直线把它们分开，三个对话框分别标注：

- 直线本身：$w_1x_1+w_2x_2+b=0$
- 蓝点所在的右上侧：$w_1x_1+w_2x_2+b>0$
- 黄点所在的左下侧：$w_1x_1+w_2x_2+b<0$

**为什么这样就能分类**：$w_1,w_2,b$ 是要学出来的三个数（$w_1,w_2$ 叫权重 weight，$b$ 叫偏置 bias），它们确定一条直线。学好之后，来了一个新点 $(x_1,x_2)$，只要把坐标代入算 $w_1x_1+w_2x_2+b$，看它的**正负号**：

- 结果 $>0$ → 在蓝点那一侧 → 预测为蓝色类；
- 结果 $<0$ → 在黄点那一侧 → 预测为黄色类；
- 结果 $=0$ → 正好在分隔线上。

整个“线性分类器”就是这么简单。剩下的问题只有一个：**$w_1,w_2,b$ 取多少最好？** 这正是后面所有页要回答的。

!!! note "前置知识：直线方程，以及“点在直线哪一侧”"
    平面上任何一条直线都可以写成

    $$
    w_1x_1+w_2x_2+b=0
    $$

    （$w_1,w_2$ 不同时为 0）。例如取 $w_1=1,w_2=1,b=-5$，直线就是 $x_1+x_2=5$，经过 $(5,0)$、$(0,5)$、$(2,3)$ 等点。

    记 $f(x_1,x_2)=w_1x_1+w_2x_2+b$。**直线上的点使 $f=0$；直线一侧的所有点 $f>0$，另一侧的所有点 $f<0$。** 用上面的例子验证：

    - 点 $(4,3)$：$f=4+3-5=2>0$，在一侧；
    - 点 $(1,2)$：$f=1+2-5=-2<0$，在另一侧；
    - 点 $(2,3)$：$f=2+3-5=0$，正好在线上。

    为什么一侧全正、一侧全负？因为 $f$ 是连续的线性函数，从一侧走到另一侧必须穿过直线，而只有在直线上 $f$ 才等于 0，所以同一侧的点符号不会变。

!!! note "前置知识：向量、点积 (dot product)、范数 (norm)"
    把权重写成向量 $\mathbf{w}=(w_1,w_2)$，把点写成向量 $\mathbf{x}=(x_1,x_2)$。

    - **点积**：$\mathbf{w}\cdot\mathbf{x}=w_1x_1+w_2x_2$。于是直线可以简写为 $\mathbf{w}\cdot\mathbf{x}+b=0$。
    - **范数（向量长度）**：$\lVert\mathbf{w}\rVert=\sqrt{w_1^2+w_2^2}$。例如 $\mathbf{w}=(3,4)$，$\lVert\mathbf{w}\rVert=\sqrt{9+16}=5$。
    - **$\mathbf{w}$ 垂直于直线**（叫法向量 normal vector）：设 $P,Q$ 是直线上两点，则 $\mathbf{w}\cdot P+b=0$、$\mathbf{w}\cdot Q+b=0$，两式相减得 $\mathbf{w}\cdot(P-Q)=0$。点积为 0 表示两个向量垂直，而 $P-Q$ 正是直线的方向，所以 $\mathbf{w}$ 垂直于直线。$\mathbf{w}$ 指向的那一侧就是 $f>0$ 的一侧。

    这三点在 [Slide 14](#s14) 推导间隔公式时都要用到。

!!! warning "易错点"
    “哪一侧是 $>0$”不是由直线本身决定的，而是由 $(w_1,w_2,b)$ 的**符号**决定的。把三个数同时乘以 $-1$，直线不变，但两侧的正负对调。课件约定蓝色一侧为正，后面 [Slide 12](#s12) 会把蓝色类记作 $y=+1$、黄色类记作 $y=-1$，两者是一致的。

!!! tip "考点"
    考试会给出 $w_1,w_2,b$ 让你判断某个新点的类别：算 $w_1x_1+w_2x_2+b$，看正负号即可。英文答法：*Since $w_1x_1+w_2x_2+b=\ldots>0$, the point is classified as the positive class (+1).*


!!! quote "2026 课上老师补充（21 Oct）"
    **一个点在直线的哪一侧：代进去看正负**

    老师写了一条具体的直线 $3x_1+4x_2-12=0$，然后代入两个点：

    - （绿）点 (12, 13)：LHS $=3\times 12+4\times 13-12=36+52-12=76>0$；
    - （蓝）点 (1, 2)：LHS $=3\times 1+4\times 2-12=3+8-12=-1<0$。

    **小白解读**：一条直线 $w_1x_1+w_2x_2+b=0$ 把平面分成两半：一半代进去左边 $>0$，另一半 $<0$，正好在线上的点等于 0。所以"分类"只要看符号：$>0$ 的一侧是一类，$<0$ 的一侧是另一类。这两个点在 21 Oct 第 8 页又出现：(12, 13) 当作 $+1$ 类，(1, 2) 当作 $-1$ 类，用来写约束（见 [Slide 15](#s15) 后的老师补充）。

### Slides 7–9 · 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }
    ![L09 Slide 8](../assets/slides/L09/s008.jpg){ .slide loading=lazy }
    ![L09 Slide 9](../assets/slides/L09/s009.jpg){ .slide loading=lazy }

这三页没有文字，只有图，是同一个对比的三步动画，所以合并讲解。每页都有左右两张图，数据都是同样的 4 个黄点和 4 个蓝点：

- **左图（三页完全相同）**：和 [Slide 6](#s6) 一样的斜线，从中间穿过两类点之间的空隙，离两边的点都比较远。
- **第 7 页右图**：分隔线向**黄点一侧**平移，几乎擦着最靠右的那个黄点经过。
- **第 8 页右图**：分隔线向**蓝点一侧**平移，几乎擦着最靠左下的那个蓝点经过。
- **第 9 页右图**：换成一条**很陡**的线（斜率完全不同），从两个黄点和左下的蓝点之间挤过去，离这几个点都很近。

**这几页想说明什么**：右图的三条线和左图那条线一样，**都把 4 个黄点和 4 个蓝点完全分开了**，训练误差 (training error) 都是 0。所以，能把训练数据完全分开的直线不是一条，而是**无数条**（稍微平移一点、转一点都还能分开）。

那应该选哪一条？直觉上左图最好：它离两类点都远，而右边几条线都“贴着”某些点。假如来了一个新的黄点，位置只比旧黄点稍微偏右上一点，第 7 页右图的线就会把它错判成蓝色。这就引出下一页的标准：**间隔 (margin)**。

!!! tip "考点"
    概念题：*Is the separating line unique?* 答：*No. If the data is linearly separable, there are infinitely many lines that separate the two classes with zero training error. SVM chooses the one with the maximum margin.*

### Slide 10 · 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L09 Slide 10](../assets/slides/L09/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 中间的**实线**是分隔线（和 [Slide 6](#s6) 一样）。
- 在它两侧各画了一条与它**平行的虚线**：右上那条虚线恰好经过一个被黄色虚线圆圈住的**蓝点**，左下那条虚线恰好经过一个被圈住的**黄点**。
- 对话框 “Support Vector” 指向被圈住的点：这些恰好落在虚线上的点就是**支持向量**。
- 底部双箭头标注 “Margin”：两条虚线之间的距离就是**间隔**。
- 最下面一行：“We want to maximize the margin” 和一个黄色的 “Why?”。

**怎么理解这两个概念**：把分隔线朝蓝点方向平行移动，直到碰到第一个蓝点，停下，得到右上的虚线；同理朝黄点方向移动，碰到第一个黄点，得到左下的虚线。

- **支持向量 (support vectors)**：最先被碰到、正好落在两条虚线上的训练点，是离分隔线最近的那些点。
- **间隔 (margin)**：两条虚线之间的（垂直）距离，也就是这条分隔线两侧空出来的“马路”的宽度。在两条虚线之间没有任何训练点。

SVM 的目标：**在所有能分开两类的直线中，找间隔最大的那条。** 这样得到的线自然位于“马路”正中间。

**为什么要最大化间隔？（回答 “Why?”）** 课件只抛出问题，没有在这页写答案。标准解释是：

1. **对新数据更稳健（泛化能力强）**：新来的点通常和同类的训练点比较接近，但不会完全重合。间隔越大，分隔线离每一类的训练点越远，新点稍有偏差也仍然落在正确的一侧，所以对未见数据的错误率更低。
2. **对噪声更不敏感**：训练数据的测量误差（点的位置轻微抖动）不容易把点推到线的另一侧。
3. **选择唯一而明确**：[Slides 7–9](#s7) 说明能分开数据的线有无数条，“最大间隔”给出了一个明确的挑选标准。

回头看 [Slides 7–9](#s7)：右图的三条线都几乎贴着某个点，间隔很小；左图的线间隔大，所以更好。

!!! note "前置知识：泛化 (generalization) 与过拟合 (overfitting)"
    模型训练出来是为了预测**没见过的新数据**。在新数据上也表现好，叫**泛化能力好**。只在训练数据上表现好、在新数据上表现差，叫**过拟合**。[Slides 7–9](#s7) 中的几条线在训练数据上都是 100% 正确，所以单看训练误差无法区分好坏，需要“间隔”这种衡量泛化能力的标准。

!!! info "直观理解：开车过马路"
    把分隔线想成马路中线，两类点是马路两边的房子。马路越宽，车（新数据）稍微开偏一点也不会撞上房子（被错分）。SVM 做的就是“在两排房子之间修一条最宽的马路，中线就是分类边界”。房子之间最窄的地方由几栋最靠近马路的房子决定，它们就是支持向量。

!!! info "补充：只有支持向量决定结果"
    最终的分隔线只由支持向量决定。把那些离线很远的非支持向量删掉，再重新训练，得到的线完全一样。这也是 “Support Vector Machine” 这个名字的含义。

!!! tip "考点"
    - *What is a support vector?* → *A support vector is a training data point that lies on one of the two margin boundaries (the dashed lines), i.e., a point closest to the separating line. For such a point, $y(w_1x_1+w_2x_2+b)=1$* （最后一句等到 [Slide 13](#s13) 就能理解）。
    - *Why do we want to maximize the margin?* → *A larger margin means the separating line is farther away from the data points of both classes. A new data point that is slightly different from the training points is then still classified correctly, so the classifier is more robust to noise and generalizes better (lower error on unseen data).*

### Slide 11 · 两条平行的边界线：加减 D { #s11 }

![L09 Slide 11](../assets/slides/L09/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：把 [Slide 10](#s10) 的三条线写成方程：

| 线 | 方程 | 位置 |
|---|---|---|
| 中间实线（分隔线） | $w_1x_1+w_2x_2+b=0$ | 正中间 |
| 右上虚线（经过蓝色支持向量） | $w_1x_1+w_2x_2+b-D=0$，即 $w_1x_1+w_2x_2+b=D$ | 蓝点一侧 |
| 左下虚线（经过黄色支持向量） | $w_1x_1+w_2x_2+b+D=0$，即 $w_1x_1+w_2x_2+b=-D$ | 黄点一侧 |

其中 $D>0$ 是一个常数。

**为什么三条线这样写**：

1. **平行线的 $w_1,w_2$ 相同，只有常数项不同。** 所以两条虚线也用同样的 $w_1,w_2$，只是常数项从 $b$ 变成了 $b-D$ 和 $b+D$。
2. **为什么是对称的 $-D$ 和 $+D$？** 因为分隔线放在“马路”正中间，到两条虚线的距离相等。由 [Slide 14](#s14) 的平行线距离公式，距离只取决于常数项之差，所以两边的常数项与 $b$ 相差同样的量 $D$。
3. **哪条是 $-D$？** 蓝点一侧 $f=w_1x_1+w_2x_2+b>0$，那条虚线上 $f=+D$，方程写成 $f-D=0$；黄点一侧 $f<0$，那条虚线上 $f=-D$，方程写成 $f+D=0$。

**下一页为什么 $D$ 变成了 1？（课件没明说，这里补全）** 一条直线的方程整体乘以任何非零常数，表示的还是同一条直线。把三条线的方程都除以 $D$：

$$
\frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}-1=0,\qquad \frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}=0,\qquad \frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}+1=0
$$

再把 $\frac{w_1}{D},\frac{w_2}{D},\frac{b}{D}$ 重新记作 $w_1,w_2,b$，三条线就变成 $f=1$、$f=0$、$f=-1$，线的位置一点没变。所以**不失一般性 (without loss of generality)，可以令 $D=1$**。这样做的好处是：$w_1,w_2,b$ 的“大小”被固定下来了，否则 $(w_1,w_2,b)$ 和 $(2w_1,2w_2,2b)$ 代表同一条线，优化时会有无穷多个等价解。

!!! note "前置知识：平行线，以及方程整体乘常数"
    - $3x_1+4x_2-12=0$ 与 $3x_1+4x_2-2=0$ 是平行线（$x_1,x_2$ 的系数相同，斜率相同），只是常数项不同，所以位置平移了。
    - $x_1+x_2-4=0$、$2x_1+2x_2-8=0$、$0.5x_1+0.5x_2-2=0$ 是**同一条**直线（每个方程都是另一个乘以常数）。

!!! example "例子 / 手算演示：从 D 缩放到 1"
    设黄色支持向量是 $(1,1)$，蓝色支持向量是 $(3,3)$，分隔线取它们的中垂线 $x_1+x_2-4=0$，即 $w_1=1,w_2=1,b=-4$。

    - 蓝色支持向量：$f(3,3)=3+3-4=2$；
    - 黄色支持向量：$f(1,1)=1+1-4=-2$。

    所以两条虚线是 $f=\pm 2$，即 $D=2$。全部除以 2，得到 $w_1=0.5,w_2=0.5,b=-2$：

    - $f(3,3)=1.5+1.5-2=1$；
    - $f(1,1)=0.5+0.5-2=-1$。

    虚线变成了 $f=\pm 1$，三条线的位置完全没变。这个例子在 [Slide 14](#s14) 和 [Slide 17](#s17) 还会用到。

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### Slide 12 · 用标签 y 写出两类点满足的不等式 { #s12 }

![L09 Slide 12](../assets/slides/L09/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 左上黄框：**“Let y be the label of a point”**，用 $y$ 表示一个点的类别标签。
- 图中每个蓝点旁边标了绿色小框 **$+1$**（共 4 个），每个黄点旁边标了 **$-1$**（共 4 个）。也就是约定：**蓝色类 $y=+1$，黄色类 $y=-1$**。
- 三条线已经按 [Slide 11](#s11) 的讨论取 $D=1$：
    - 右上虚线：$w_1x_1+w_2x_2+b-1=0$
    - 中间实线：$w_1x_1+w_2x_2+b=0$
    - 左下虚线：$w_1x_1+w_2x_2+b+1=0$
- 两个不等式对话框：
    - 右上（所有 $+1$ 点）：$w_1x_1+w_2x_2+b-1\ge 0$
    - 左下（所有 $-1$ 点）：$w_1x_1+w_2x_2+b+1\le 0$

!!! warning "课件显示错误：缺了一个符号"
    课件图中右上对话框显示为 “w1x1 + w2x2 + b - 1  0”，中间是空白，这是 PPT 字体缺字造成的，**应为 $\ge$**。左下对话框的 $\le$ 显示正常。同样，[Slide 13](#s13)–[Slide 17](#s17) 橙色框中的 “y(w1x1 + w2x2 + b)  1” 缺的也是 **$\ge$**。

**为什么是这两个不等式**：SVM 要求两条虚线之间（马路上）**没有任何训练点**：

- 每个 $+1$ 点必须在右上虚线上或者更靠右上：$w_1x_1+w_2x_2+b\ge 1$，移项即 $w_1x_1+w_2x_2+b-1\ge 0$。
- 每个 $-1$ 点必须在左下虚线上或者更靠左下：$w_1x_1+w_2x_2+b\le -1$，移项即 $w_1x_1+w_2x_2+b+1\le 0$。

取等号的点就落在虚线上，正是支持向量；严格不等的点在虚线外侧。

**为什么要把标签记成 $+1/-1$ 而不是 Yes/No 或 1/0？** 因为下一页要把两个不等式合并成一个，合并时要把标签 $y$ 当作数去**乘**。$+1$ 和 $-1$ 恰好起到“保持符号/翻转符号”的作用。

!!! tip "考点"
    这一步在考试里对应“标签转换”小题：*Transform the table such that "Yes" is mapped to 1 and "No" is mapped to −1.*（2020 Final Q6(a)、2022 Final Q3(b)(i)、2026 HW2 Q5(b)(i) 都考过。）注意别和 L10 神经网络的 1/0 映射搞混：**SVM 用 $+1/-1$**。

### Slide 13 · 把两个不等式合并成一个约束 { #s13 }

![L09 Slide 13](../assets/slides/L09/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：在 [Slide 12](#s12) 的基础上，两个不等式对话框被黄色虚线圈住，各有一个红色箭头指向一个橙色框，两个橙色框里写的是**同一个式子**：

$$
y(w_1x_1+w_2x_2+b)\ge 1
$$

（课件中 $\ge$ 因字体缺失没有显示，见 [Slide 12](#s12) 的说明。）意思是：两类点各自的不等式，可以统一写成这一个式子。

**推导（分两种情况验证）**：

- **当 $y=+1$（蓝点）**：Slide 12 的条件是 $w_1x_1+w_2x_2+b-1\ge 0$，即 $w_1x_1+w_2x_2+b\ge 1$。左边乘以 $y=+1$ 不改变任何东西，所以等价于 $y(w_1x_1+w_2x_2+b)\ge 1$。✓
- **当 $y=-1$（黄点）**：Slide 12 的条件是 $w_1x_1+w_2x_2+b+1\le 0$，即 $w_1x_1+w_2x_2+b\le -1$。不等式两边同乘 $-1$，**不等号方向翻转**，得 $-(w_1x_1+w_2x_2+b)\ge 1$。而这里 $y=-1$，所以 $-(w_1x_1+w_2x_2+b)=y(w_1x_1+w_2x_2+b)$，即 $y(w_1x_1+w_2x_2+b)\ge 1$。✓

两种情况得到同一个式子，所以**每个训练点（不论哪一类）都必须满足 $y(w_1x_1+w_2x_2+b)\ge 1$**。

**这个式子的直观含义**：$y\cdot f(\mathbf{x})$ 为正，表示点被分到了正确的一侧（标签和 $f$ 的符号相同）；$\ge 1$ 表示它不仅分对了，而且在虚线之外（离分隔线有足够的距离）。$y\cdot f(\mathbf{x})=1$ 的点恰好在虚线上，即**支持向量**。

!!! example "例子 / 手算演示：检查约束"
    沿用 [Slide 11](#s11) 的 $w_1=0.5,w_2=0.5,b=-2$：

    | 点 | $y$ | $f=0.5x_1+0.5x_2-2$ | $y\cdot f$ | 满足 $\ge 1$？ | 位置 |
    |---|---|---|---|---|---|
    | $(3,3)$ | $+1$ | $1.5+1.5-2=1$ | $1$ | 是（等号） | 在虚线上，支持向量 |
    | $(4,3)$ | $+1$ | $2+1.5-2=1.5$ | $1.5$ | 是 | 虚线外侧 |
    | $(1,1)$ | $-1$ | $0.5+0.5-2=-1$ | $1$ | 是（等号） | 在虚线上，支持向量 |
    | $(0,1)$ | $-1$ | $0+0.5-2=-1.5$ | $1.5$ | 是 | 虚线外侧 |
    | $(2,2.5)$（假想的 $-1$ 点） | $-1$ | $1+1.25-2=0.25$ | $-0.25$ | **否** | 被分错，在马路另一侧 |

!!! warning "易错点：负类的约束，b 的符号也要翻转"
    对标签为 $-1$ 的点 $(4,6)$，约束是 $-(4w_1+6w_2+b)\ge 1$，展开为 $-4w_1-6w_2-b\ge 1$。**$b$ 前面也要变成负号**，很多人只翻转了 $w_1,w_2$ 的系数，忘了 $b$。另一种等价写法是 $4w_1+6w_2+b\le -1$，两种都对，但官方解答统一写成 “$\ldots\ge 1$” 的形式。

!!! tip "考点"
    英文标准表述：*For a positive point ($y=+1$) we require $w_1x_1+w_2x_2+b\ge 1$; for a negative point ($y=-1$) we require $w_1x_1+w_2x_2+b\le -1$. Both can be written as one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.*


!!! quote "2026 课上老师补充（21 Oct）"
    **为什么两条虚线可以写成 "−1" 和 "+1"，以及约束 $y(w_1x_1+w_2x_2+b)\ge 1$ 是怎么来的**

    **上半部分：把 D 缩放成 1。** 两条边界线原本是 $w_1x_1+w_2x_2+b\mp D=0$（[Slide 11](#s11)）。以右上那条为例，两边同除以 $D$：

    $$
    w_1x_1+w_2x_2+b-D=0\quad\Longrightarrow\quad\frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}-1=0
    $$

    老师用红圈把 $\frac{w_1}{D}$、$\frac{w_2}{D}$、$\frac{b}{D}$ 圈出，重新命名为 $w_1'$、$w_2'$、$b'$。也就是说，换一组名字后，边界线就是"$=1$"的形式，所以不妨直接令 $D=1$。

    **中间部分（$+1$ 类的点）**：

    $$
    w_1x_1+w_2x_2+b-1\ge 0\Rightarrow w_1x_1+w_2x_2+b\ge 1\Rightarrow(+1)(w_1x_1+w_2x_2+b)\ge 1\cdot(+1)\Rightarrow y(w_1x_1+w_2x_2+b)\ge 1
    $$

    **下半部分（$-1$ 类的点）**：

    $$
    w_1x_1+w_2x_2+b+1\le 0\Rightarrow w_1x_1+w_2x_2+b\le -1\Rightarrow(-1)(w_1x_1+w_2x_2+b)\ge(-1)\cdot(-1)\Rightarrow y(w_1x_1+w_2x_2+b)\ge 1
    $$

    **小白解读**：

    - 缩放：同一条直线的方程乘以或除以一个非零常数，还是同一条直线（例如 $x_1+x_2-4=0$ 和 $2x_1+2x_2-8=0$）。所以 $D$ 是多少都可以"吸收"进 $w_1,w_2,b$ 里，取 $D=1$ 不失一般性。
    - 合并：不等式两边同乘一个**负数**，不等号要**反向**。$-1$ 类原本是"$\le -1$"，乘以 $y=-1$ 之后变成"$\ge 1$"，和 $+1$ 类的形式完全一样。于是无论哪一类，约束都统一写成 $y(w_1x_1+w_2x_2+b)\ge 1$。

### Slide 14 · 间隔公式的推导 { #s14 }

![L09 Slide 14](../assets/slides/L09/s014.jpg){ .slide loading=lazy }

**这一页在说什么**：和 [Slide 13](#s13) 相比，两个不等式对话框被去掉了，保留两个橙色约束框、三条线，以及两条虚线的方程标注（右上 “$w_1x_1+w_2x_2+b-1=0$”，左下 “$w_1x_1+w_2x_2+b+1=0$”）。中间实线 $w_1x_1+w_2x_2+b=0$ 的标注换成了一个 “Margin” 对话框，指向两条虚线之间的双箭头。左下角给出间隔的计算：

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}
$$

右下角绿框：“We want to maximize the margin”。

**推导**：两条虚线可以写成

- 左下虚线：$w_1x_1+w_2x_2+(b+1)=0$，常数项 $c_1=b+1$；
- 右上虚线：$w_1x_1+w_2x_2+(b-1)=0$，常数项 $c_2=b-1$。

它们的 $w_1,w_2$ 相同，是平行线。由下面的“平行线距离公式”，两线距离为 $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$，代入得

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{\lvert 2\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}
$$

注意 $b$ 被消掉了：**间隔只和 $w_1,w_2$ 有关，和 $b$ 无关**（$b$ 只负责把整组线平移，不改变它们之间的距离）。

**结论**：$\sqrt{w_1^2+w_2^2}$ 越小，间隔越大。所以“最大化间隔”就等价于“让 $\mathbf{w}$ 尽量短”，这正是 [Slides 15–17](#s15) 的出发点。

!!! note "前置知识：点到直线的距离、两条平行线的距离"
    **点到直线的距离**：点 $P=(p_1,p_2)$ 到直线 $w_1x_1+w_2x_2+c=0$ 的距离是

    $$
    d=\frac{\lvert w_1p_1+w_2p_2+c\rvert}{\sqrt{w_1^2+w_2^2}}
    $$

    *推导*：从 $P$ 向直线作垂线，垂足为 $H$。由 [Slide 6](#s6) 的前置知识，$\mathbf{w}$ 垂直于直线，所以 $P-H=t\mathbf{w}$（$t$ 是某个数）。$H$ 在直线上，所以 $\mathbf{w}\cdot H+c=0$，即 $\mathbf{w}\cdot(P-t\mathbf{w})+c=0$，解得 $t=\frac{\mathbf{w}\cdot P+c}{\lVert\mathbf{w}\rVert^2}$。距离 $=\lVert P-H\rVert=\lvert t\rvert\cdot\lVert\mathbf{w}\rVert=\frac{\lvert\mathbf{w}\cdot P+c\rvert}{\lVert\mathbf{w}\rVert}$。

    *例*：点 $(4,3)$ 到直线 $3x_1+4x_2-12=0$ 的距离 $=\frac{\lvert 3\times4+4\times3-12\rvert}{\sqrt{3^2+4^2}}=\frac{12}{5}=2.4$。

    **两条平行线的距离**：$w_1x_1+w_2x_2+c_1=0$ 与 $w_1x_1+w_2x_2+c_2=0$ 的距离是

    $$
    \frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}
    $$

    *推导*：在第一条线上任取一点 $P$，有 $\mathbf{w}\cdot P=-c_1$。它到第二条线的距离 $=\frac{\lvert\mathbf{w}\cdot P+c_2\rvert}{\lVert\mathbf{w}\rVert}=\frac{\lvert c_2-c_1\rvert}{\lVert\mathbf{w}\rVert}$。

    *例*：$3x_1+4x_2-2=0$ 与 $3x_1+4x_2-12=0$ 的距离 $=\frac{\lvert -2-(-12)\rvert}{5}=\frac{10}{5}=2$。用点验证：$(0,0.5)$ 在第一条线上（$0+2-2=0$），到第二条线的距离 $=\frac{\lvert 0+2-12\rvert}{5}=2$ ✓。

!!! info "补充：另一种推导（用支持向量）"
    设 $\mathbf{x}^+$ 是右上虚线上的支持向量，$\mathbf{x}^-$ 是左下虚线上的支持向量，则 $\mathbf{w}\cdot\mathbf{x}^++b=1$，$\mathbf{w}\cdot\mathbf{x}^-+b=-1$。两式相减：$\mathbf{w}\cdot(\mathbf{x}^+-\mathbf{x}^-)=2$。间隔是 $\mathbf{x}^+-\mathbf{x}^-$ 在单位法向量 $\frac{\mathbf{w}}{\lVert\mathbf{w}\rVert}$ 上的投影长度：$\frac{\mathbf{w}}{\lVert\mathbf{w}\rVert}\cdot(\mathbf{x}^+-\mathbf{x}^-)=\frac{2}{\lVert\mathbf{w}\rVert}$，结果相同。

```text
沿法向量 w 的方向“侧着看”这三条线：

  -1 类区域            间隔 margin = 2/‖w‖              +1 类区域
  ○    ○    ○  |<---------------------------------->|  ●    ●    ●
               |                 |                  |
        w·x+b = -1         w·x+b = 0          w·x+b = +1
               |<--- 1/‖w‖ ----->|<---- 1/‖w‖ ----->|
```

!!! example "例子 / 手算演示：验证间隔公式"
    沿用 [Slide 11](#s11) 的 $w_1=w_2=0.5$，$b=-2$：

    - 公式：$\text{Margin}=\frac{2}{\sqrt{0.5^2+0.5^2}}=\frac{2}{\sqrt{0.5}}=\frac{2}{0.7071}\approx 2.828=2\sqrt2$。
    - 直接算：左下虚线 $0.5x_1+0.5x_2-2+1=0$ 即 $x_1+x_2=2$（经过 $(1,1)$ ✓）；右上虚线 $0.5x_1+0.5x_2-2-1=0$ 即 $x_1+x_2=6$（经过 $(3,3)$ ✓）。两线距离 $=\frac{\lvert 6-2\rvert}{\sqrt{1^2+1^2}}=\frac{4}{\sqrt2}=2\sqrt2$ ✓。
    - 几何检查：两个支持向量 $(1,1)$、$(3,3)$ 的连线恰好垂直于分隔线，它们的距离 $\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$ ✓。

    再举一个：若 $\mathbf{w}=(3,4)$，则 $\text{Margin}=\frac{2}{5}=0.4$；若 $\mathbf{w}=(0.3,0.4)$，则 $\text{Margin}=\frac{2}{0.5}=4$。$\mathbf{w}$ 越短，间隔越大。

!!! warning "易错点"
    - 间隔是**两条虚线之间**的距离 $\frac{2}{\lVert\mathbf{w}\rVert}$，不是分隔线到一条虚线的距离 $\frac{1}{\lVert\mathbf{w}\rVert}$。本课采用的是 $\frac{2}{\sqrt{w_1^2+w_2^2}}$。
    - 分母是 $\sqrt{w_1^2+w_2^2}$，**不含 $b$**，也不是 $w_1+w_2$。
    - 这个公式只在“虚线写成 $f=\pm 1$”的规范形式下成立（即已按 [Slide 11](#s11) 令 $D=1$）。

!!! tip "考点"
    *Derive the margin.* 英文答法：*The two margin boundaries are $w_1x_1+w_2x_2+b+1=0$ and $w_1x_1+w_2x_2+b-1=0$. They are parallel, so the distance between them is $\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}$.*

### Slide 15 · 优化问题：在约束下最大化间隔 { #s15 }

![L09 Slide 15](../assets/slides/L09/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：把前面几页拼成一个完整的数学问题：

$$
\begin{aligned}
\text{Maximize}\quad & \text{Margin}=\frac{2}{\sqrt{w_1^2+w_2^2}}\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

其中 $y$ 是该点的标签（$+1$ 或 $-1$）。

**逐项解释**：

- **要求的未知数（决策变量）**：$w_1,w_2,b$，共 3 个。
- **目标函数 (objective function)**：间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$，越大越好（来自 [Slide 14](#s14)）。
- **约束 (constraints)**：每个训练点都要满足 $y(w_1x_1+w_2x_2+b)\ge 1$（来自 [Slide 13](#s13)），保证所有点都被正确分类，并且都在虚线外侧或虚线上。
- **“for each data point”**：每条记录贡献**一个**约束。数据表有多少行，就有多少个约束。

!!! warning "易错点：谁是变量，谁是常数"
    在约束 $y(w_1x_1+w_2x_2+b)\ge 1$ 里，$x_1,x_2,y$ 是**已知的数据**（每条记录代入具体数字），$w_1,w_2,b$ 才是**未知数**。例如记录 $(x_1,x_2,y)=(3,3,+1)$ 代入后得到的约束是 $3w_1+3w_2+b\ge 1$。这一点决定了 [Slide 17](#s17) 为什么说约束是“线性”的。

!!! note "前置知识：最优化问题 (optimization problem)"
    一个最优化问题由三部分组成：

    1. **决策变量**：可以自由选择的未知数（这里是 $w_1,w_2,b$）；
    2. **目标函数**：要最大化 (maximize) 或最小化 (minimize) 的式子；
    3. **约束条件 (subject to …)**：变量必须满足的条件。满足所有约束的变量取值叫**可行解 (feasible solution)**，可行解中目标函数最好的那个叫**最优解 (optimal solution)**。

    *小例子*：minimize $x^2$ subject to $x\ge 1$。不看约束时最小值在 $x=0$，但 $x=0$ 不满足约束；在可行范围 $x\ge 1$ 内，$x^2$ 越往右越大，所以最优解是 $x=1$，最优值是 1。

!!! tip "考点：约束个数"
    2019 Final Q8(b)(ii) / 历年作业 HW2 Q10：*How many constraints are there in the form of $Y(w_1A_1+w_2A_2+b)\ge 1$ if the table contains 200 records?* 官方答案：**200**（每条记录一个约束）。变量个数则是属性个数加 1（2 个属性时是 $w_1,w_2,b$ 共 3 个）。


!!! quote "2026 课上老师补充（21 Oct）"
    **每个数据点给出一个"线性"约束**

    沿用第 6 页的两个点：

    - 点 (12, 13)，$y=+1$：$(+1)(w_1\cdot 12+w_2\cdot 13+b)\ge 1\ \Rightarrow\ 12w_1+13w_2+b\ge 1$ ← "linear"（蓝字）
    - 点 (1, 2)，$y=-1$：$(-1)(w_1\cdot 1+w_2\cdot 2+b)\ge 1\ \Rightarrow\ -w_1-2w_2-b\ge 1$ ← "linear"（蓝字）

    **小白解读**：把一条记录的 $x_1,x_2,y$ 代进 $y(w_1x_1+w_2x_2+b)\ge 1$ 后，剩下的未知数只有 $w_1,w_2,b$，而且每个未知数都只出现一次方，所以这是一个**线性不等式**。表里有几条记录，就有几个这样的约束（"for each data point"）。负类的点要记得连 $b$ 一起变号：$-w_1-2w_2-b\ge 1$。

### Slide 16 · 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L09 Slide 16](../assets/slides/L09/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：约束完全不变，目标从 “Maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$” 改成

$$
\text{Minimize}\quad \frac{\sqrt{w_1^2+w_2^2}}{2}
$$

也就是把间隔**取倒数**，把“最大化”换成“最小化”。

**为什么可以这样改**：对正数 $M$ 来说，$\frac{1}{M}$ 随 $M$ 增大而减小（严格递减）。所以“让 $M$ 最大”和“让 $\frac{1}{M}$ 最小”选出的是**同一组** $w_1,w_2,b$。间隔 $M=\frac{2}{\sqrt{w_1^2+w_2^2}}$ 一定是正数，所以可以这样改。

为什么 $\sqrt{w_1^2+w_2^2}$ 不会是 0？如果 $w_1=w_2=0$，约束变成 $y\cdot b\ge 1$：对 $+1$ 点要 $b\ge 1$，对 $-1$ 点要 $-b\ge 1$ 即 $b\le -1$，二者矛盾。所以只要两类都有点，任何可行解都满足 $w_1^2+w_2^2>0$，取倒数没有问题。

!!! note "前置知识：单调函数与“等价改写”"
    如果 $g$ 是**严格递增**函数，那么“最小化 $h$”和“最小化 $g(h)$”的最优解（变量取值）相同，只是最优**值**不同。如果 $g$ 是**严格递减**函数，那么“最大化 $h$”等价于“最小化 $g(h)$”。

    *例*：minimize $(x-3)^2$ 和 minimize $\lvert x-3\rvert=\sqrt{(x-3)^2}$ 的最优解都是 $x=3$，因为 $\sqrt{\cdot}$ 在非负数上严格递增。

    本页用的是 $g(M)=\frac{1}{M}$（对 $M>0$ 严格递减），下一页用的是 $\sqrt{\cdot}$ 严格递增、乘以正常数不改变大小顺序。

!!! warning "易错点"
    课件这一页的目标是 $\frac{\sqrt{w_1^2+w_2^2}}{2}$，**分子带根号**，是间隔的倒数，不是 $\frac{w_1^2+w_2^2}{2}$。不过教材上常见的 $\frac{1}{2}(w_1^2+w_2^2)$ 以及下一页的 $w_1^2+w_2^2$ 都和它有相同的最优解。考试写哪一种都行，最稳妥的是照 [Slide 17](#s17) 写 $w_1^2+w_2^2$（2022 Final 和 2026 HW2 的官方答案都这样写）。

### Slide 17 · 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L09 Slide 17](../assets/slides/L09/s017.jpg){ .slide loading=lazy }

**这一页在说什么**：最终形式

$$
\begin{aligned}
\text{Minimize}\quad & w_1^2+w_2^2\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

三个标注：

- 目标函数旁：**“Quadratic objective”**（二次的目标函数）；
- 约束旁：**“Linear constraints”**（线性约束）；
- 左下黄框：**“Quadratic programming”**（二次规划）。

**从 Slide 16 到 Slide 17 的改写**：设 $s=w_1^2+w_2^2\ge 0$。

$$
\text{max}\ \frac{2}{\sqrt{s}}\ \Longleftrightarrow\ \text{min}\ \frac{\sqrt{s}}{2}\ \Longleftrightarrow\ \text{min}\ \sqrt{s}\ \Longleftrightarrow\ \text{min}\ s
$$

- 第一步：取倒数（[Slide 16](#s16)）；
- 第二步：去掉正常数因子 $\frac{1}{2}$，大小顺序不变；
- 第三步：$\sqrt{\cdot}$ 在 $s\ge 0$ 上严格递增，所以最小化 $\sqrt{s}$ 等价于最小化 $s$。

这三步都不改变最优的 $w_1,w_2,b$。

**为什么一定要改写成这个样子？（考试原题）** 原来的目标 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 是带根号的分式，是一般的非线性函数，不好直接求解。改写后：

- 目标 $w_1^2+w_2^2$ 是未知数的**二次**函数（每项次数为 2），即 quadratic objective；
- 每个约束代入数据后是 $(yx_1)w_1+(yx_2)w_2+(y)b\ge 1$，其中 $yx_1,yx_2,y$ 都是已知的数，所以是未知数的**一次（线性）**不等式，即 linear constraints；
- “二次目标 + 线性约束”正是**二次规划 (quadratic programming, QP)** 的标准形式，已经有很多成熟、高效的求解方法和软件。

!!! note "前置知识：线性规划与二次规划"
    - **线性规划 (linear programming, LP)**：目标函数和约束都是变量的一次式。例：minimize $2x+3y$ subject to $x+y\ge 1$, $x\ge 0$, $y\ge 0$。
    - **二次规划 (quadratic programming, QP)**：目标函数是变量的**二次式**（可以有 $x^2$、$xy$ 这样的项），约束仍然都是**一次式**。例：minimize $x^2+y^2$ subject to $x+y\ge 1$。
    - QP 有现成的高效算法（补充：如内点法、active-set 方法，SVM 专用的有 SMO 算法）。SVM 的目标 $w_1^2+w_2^2$ 是“碗形”的凸函数 (convex)，所以找到的局部最优就是全局最优（补充）。考试不要求会这些算法，只要知道“写成 QP 就能用现成的高效方法求解”。

!!! tip "考点：为什么要改写目标函数（官方答案）"
    2019 Final Q8(b)(i) / 历年作业 HW2 Q10：*Why do we need to re-write the objective function as $w_1^2+w_2^2$?*

    官方答案原文：*We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.*

    可以再补一句：*Since $\frac{1}{M}$ is decreasing for $M>0$ and $\sqrt{\cdot}$ is increasing, maximizing $\frac{2}{\sqrt{w_1^2+w_2^2}}$ gives the same optimal $w_1,w_2,b$ as minimizing $w_1^2+w_2^2$.*

!!! tip "考点：对一张数据表写出二次规划（每年必考）"
    2020 Final Q6(b)、2022 Final Q3(b)(ii)、2026 HW2 Q5(b)(ii)：*Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints.* 标准步骤：

    1. 把标签换成 $+1/-1$（题目指定哪个是 1 就按题目来）；
    2. 写目标：minimize $w_1^2+w_2^2$；
    3. **每条记录写一个约束**：$+1$ 的记录写 $x_1w_1+x_2w_2+b\ge 1$；$-1$ 的记录写 $-x_1w_1-x_2w_2-b\ge 1$，把数字都代进去；
    4. 最后注明 “$w_1$, $w_2$ and $b$ are real numbers”（官方解答都有这一句）。

!!! example "例子 / 手算演示：从数据表到二次规划，再手算出最优 w1, w2, b"
    数据（自编示例，非考题）：

    | 点 | $x_1$ | $x_2$ | 类别 |
    |---|---|---|---|
    | P1 | 1 | 1 | No |
    | P2 | 0 | 1 | No |
    | P3 | 3 | 3 | Yes |
    | P4 | 4 | 3 | Yes |

    **Step 1：标签转换。** Yes → $+1$，No → $-1$：P1、P2 的 $y=-1$，P3、P4 的 $y=+1$。

    **Step 2：写出二次规划。** 4 条记录对应 4 个约束：

    $$
    \begin{aligned}
    \text{minimize}\quad & w_1^2+w_2^2\\
    \text{subject to}\quad & -w_1-w_2-b\ge 1 && \text{(P1: } -(1w_1+1w_2+b)\ge 1\text{)}\\
    & -w_2-b\ge 1 && \text{(P2: } -(0w_1+1w_2+b)\ge 1\text{)}\\
    & 3w_1+3w_2+b\ge 1 && \text{(P3)}\\
    & 4w_1+3w_2+b\ge 1 && \text{(P4)}
    \end{aligned}
    $$

    $w_1$, $w_2$ and $b$ are real numbers.

    **Step 3：手算最优解。（补充技巧，课件没教，但 2022 Final 要求给出 $w_1,w_2,b$ 时很有用。）**

    (a) 先找**距离最近的一对异类点**作为候选支持向量：P1–P3 距离 $\sqrt{2^2+2^2}=\sqrt8\approx 2.828$；P1–P4 距离 $\sqrt{3^2+2^2}=\sqrt{13}\approx 3.606$；P2–P3 距离 $\sqrt{3^2+2^2}=\sqrt{13}$；P2–P4 距离 $\sqrt{4^2+2^2}=\sqrt{20}\approx 4.472$。最近的是 P1 与 P3。

    (b) 把 P1、P3 两个约束相加：$(-w_1-w_2-b)+(3w_1+3w_2+b)\ge 2$，得 $2w_1+2w_2\ge 2$，即 $w_1+w_2\ge 1$。

    (c) 由 $(w_1-w_2)^2\ge 0$ 可得 $w_1^2+w_2^2\ge\frac{(w_1+w_2)^2}{2}\ge\frac{1}{2}$，等号当且仅当 $w_1=w_2$ 且 $w_1+w_2=1$，即 $w_1=w_2=0.5$。因为**任何**可行解都满足 P1、P3 这两个约束，所以任何可行解的目标值都 $\ge 0.5$。

    (d) 求 $b$：代入 P1：$-0.5-0.5-b\ge 1$，得 $b\le -2$；代入 P3：$1.5+1.5+b\ge 1$，得 $b\ge -2$。所以 $b=-2$。

    (e) **检查其余约束**：P2：$-0.5-(-2)=1.5\ge 1$ ✓；P4：$4(0.5)+3(0.5)-2=2+1.5-2=1.5\ge 1$ ✓。全部满足，并且目标值 $0.5^2+0.5^2=0.5$ 达到了下界，所以这就是最优解。

    **结果**：$w_1=0.5$，$w_2=0.5$，$b=-2$。分隔线 $0.5x_1+0.5x_2-2=0$，即 $x_1+x_2=4$；支持向量是 P1、P3（$y\cdot f=1$）；间隔 $=\frac{2}{\sqrt{0.5}}=2\sqrt2\approx 2.828$，正好等于 P1–P3 的距离。

    **Step 4：预测新点。** $(2,3)$：$0.5\times2+0.5\times3-2=0.5>0$ → Yes ($+1$)；$(1,2)$：$0.5+1-2=-0.5<0$ → No ($-1$)。

!!! warning "易错点（手算技巧的适用范围）"
    “最近异类点对的中垂线”只在最优解恰好由**一对**点决定时成立。有时支持向量是三个点（例如同一类的两个点一起决定了直线的方向），这时 (e) 的检查会发现某个约束不满足，说明猜错了。所以**解出来后一定要把所有约束逐个代回检查**。另外，间隔永远不会超过最近一对异类点之间的距离（两类点被宽度为 Margin 的空带隔开，任何连接异类点的线段都必须横穿整条带子），这个上界可以用来检查答案是否合理。


!!! quote "2026 课上老师补充（21 Oct）"
    **约束规划 (Constrained Programming) 的三种类型**

    | | Linear Programming | Quadratic Programming | Non-linear Programming |
    |---|---|---|---|
    | objective function | linear | quadratic | non-linear |
    | constraints | linear | linear | non-linear |

    表下面老师画了一个方框 "Software (Matlab)"：把 "obj."（目标函数）和 "constraint"（约束）送进去，出来的就是解 "Sol: x, y"。

    **线性规划的例子**：

    $$
    \begin{aligned}
    \max\quad & x+7y && \leftarrow\text{linear}\\
    \text{s.t.}\quad & 2x+5y\le 10 && \leftarrow\text{linear}\\
    & 3x+2y\le 7 && \leftarrow\text{linear}\\
    & x,y\ \text{are real numbers}
    \end{aligned}
    $$

    旁边画了 x–y 坐标系里的两条递减直线，小箭头标出可行的一侧，并用红色虚线示意"解"落在坐标轴上的位置（图上标的 x = 5、y = 6 只是示意，不是这道例子的精确数值）。

    **非线性目标的例子**：

    $$
    \max\quad x^2+\sqrt{\frac{xy+\sqrt{x}}{\cos x}}
    $$

    **小白解读**：

    - "线性"= 每个变量只出现一次方、不相乘（如 $x+7y$）；"二次"= 最高是平方或两个变量相乘（如 $w_1^2+w_2^2$）；其他（根号、分式、三角函数……）都算"非线性"。
    - SVM 的最终形式"minimize $w_1^2+w_2^2$ subject to 一堆线性约束"正好落在**中间那一列**：二次目标 + 线性约束 = 二次规划。二次规划有现成的高效软件可解，考试只要求**写出**目标和约束，不要求手算求解。
    - 这也解释了为什么不能停留在 [Slide 15](#s15) 的 $\frac{2}{\sqrt{w_1^2+w_2^2}}$：它带根号又是分式，属于最右边一列的"非线性规划"，不好解。

### ✍️ 练习 · 2026 HW2 Q5(b) · 把 SVM 写成二次规划 { #HW26-2-Q5b }

<span class="src src-hw26">2026 HW2 Q5(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 12](#s12)、[Slide 13](#s13)、[Slide 15](#s15)、[Slide 17](#s17)

!!! question "题目（原文）"
    Consider the following table with three attributes where "No. of Computers" and "No. of Mobile Devices" are input attributes and "Buy_Norton360" is the target attribute. Each tuple corresponds to a customer.

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | No |
    | 0 | 2 | No |
    | 4 | 2 | Yes |
    | 2 | 4 | Yes |

    (b) (i) Rewrite the above table such that values "Yes" and "No" in attribute "Buy_Norton360" are mapped to values 1 and -1, respectively.

    (ii) Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints in this quadratic function.

??? success "分步解析与答案"
    **思路**：按 [Slide 17](#s17) 的标准形式：目标 minimize $w_1^2+w_2^2$；**每条记录**写一个约束 $y(w_1x_1+w_2x_2+b)\ge 1$，其中 $x_1$ = No. of Computers，$x_2$ = No. of Mobile Devices，$y$ 是 (i) 里转换后的标签。

    **(b)(i)** Yes → 1，No → −1（官方答案）：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | -1 |
    | 0 | 2 | -1 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    **(b)(ii) 逐条写约束**：

    | 记录 $(x_1,x_2,y)$ | 代入 $y(w_1x_1+w_2x_2+b)\ge 1$ | 展开 |
    |---|---|---|
    | (2, 0, −1) | $-(2w_1+0w_2+b)\ge 1$ | $-2w_1-b\ge 1$ |
    | (0, 2, −1) | $-(0w_1+2w_2+b)\ge 1$ | $-2w_2-b\ge 1$ |
    | (4, 2, 1) | $(4w_1+2w_2+b)\ge 1$ | $4w_1+2w_2+b\ge 1$ |
    | (2, 4, 1) | $(2w_1+4w_2+b)\ge 1$ | $2w_1+4w_2+b\ge 1$ |

    **官方答案**：

    $$
    \begin{aligned}
    \text{minimize}\quad & w_1^2+w_2^2\\
    \text{subject to}\quad & -2w_1-b\ge 1\\
    & -2w_2-b\ge 1\\
    & 4w_1+2w_2+b\ge 1\\
    & 2w_1+4w_2+b\ge 1
    \end{aligned}
    $$

    $w_1$, $w_2$ and $b$ are real numbers.

    ??? info "补充（题目没问，本站推导）：这个二次规划的最优解"
        把第 1 和第 4 个约束相加：$(-2w_1-b)+(2w_1+4w_2+b)\ge 2$，得 $4w_2\ge 2$，即 $w_2\ge 0.5$。把第 2 和第 3 个约束相加：$4w_1\ge 2$，即 $w_1\ge 0.5$。所以任何可行解都有 $w_1^2+w_2^2\ge 0.25+0.25=0.5$。

        取 $w_1=w_2=0.5$：第 1 个约束给出 $-1-b\ge 1$，即 $b\le -2$；第 3 个约束给出 $2+1+b\ge 1$，即 $b\ge -2$。所以 $b=-2$。代回检查四个约束：$1\ge 1$、$1\ge 1$、$1\ge 1$、$1\ge 1$，全部满足（而且都取等号，四个点都是支持向量）。

        最优解 $w_1=0.5,\ w_2=0.5,\ b=-2$，分隔线 $0.5x_1+0.5x_2-2=0$ 即 $x_1+x_2=4$，间隔 $\frac{2}{\sqrt{0.5}}=2\sqrt2\approx 2.828$。新客户 (1, 0)：$0.5-2=-1.5<0$，预测 No，与 (a) 的 3-NN 结果一致。

    **最终答案**：(i) 见上表；(ii) minimize $w_1^2+w_2^2$ subject to $-2w_1-b\ge 1$，$-2w_2-b\ge 1$，$4w_1+2w_2+b\ge 1$，$2w_1+4w_2+b\ge 1$，$w_1,w_2,b$ 为实数。

    **考场标准答法（English）**：*Minimize $w_1^2+w_2^2$ subject to $-2w_1-b\ge 1$, $-2w_2-b\ge 1$, $4w_1+2w_2+b\ge 1$, $2w_1+4w_2+b\ge 1$, where $w_1$, $w_2$ and $b$ are real numbers. (Each record gives one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.)*

!!! warning "易错点"
    - SVM 用 **+1 / −1**（本题 (b)），神经网络用 **1 / 0**（本题 (c)，见 L10）；同一张表两种映射，别串。
    - 负类的约束要整体乘 −1，**$b$ 也要变号**：$-2w_1-b\ge 1$，不是 $-2w_1+b\ge 1$。
    - 目标写 $w_1^2+w_2^2$ 或 $\frac{1}{2}(w_1^2+w_2^2)$ 都可以（最优解相同），但不要写成 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 再"minimize"。
    - 别漏了 "$w_1$, $w_2$ and $b$ are real numbers"，官方答案每次都写。

### ✍️ 练习 · 历年作业 HW2 Q10 · SVM 目标函数改写与约束个数 { #PHW2-Q10 }

<span class="src src-hwpast">历年作业 HW2 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 15](#s15)、[Slide 16](#s16)、[Slide 17](#s17)

!!! info "此题与历年 Final 同题"
    此题与 历年 Final 2019 Q8(b) 相同（题干、数据 200 records、官方答案都一样），完整解析见 [Final 2019 Q8(b)](../papers/final-2019.md#q8b)。

    答案要点：(i) 把非线性的目标改写成二次形式，问题就变成二次规划，有很多现成的高效求解方法；(ii) 每条记录一个约束，共 **200** 个。

### Slide 18 · 从二维推广到 n 维：超平面 (Hyperplane) { #s18 }

![L09 Slide 18](../assets/slides/L09/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 前面讲的都是 **2 维空间**（两个属性 $x_1,x_2$）；
- 在 2 维空间里，可以用**一条直线**把空间分成两部分；
- 对于 **n 维空间 ($n\ge 2$)**，用一个**超平面 (hyperplane)** 把空间分成两部分。

**怎么推广**：数据有 $n$ 个数值属性 $x_1,\ldots,x_n$ 时，分隔超平面是

$$
w_1x_1+w_2x_2+\cdots+w_nx_n+b=0
$$

前面所有结论只需把“两项”换成“n 项”：

- 约束：$y(w_1x_1+w_2x_2+\cdots+w_nx_n+b)\ge 1$，每条记录一个；
- 间隔：$\frac{2}{\sqrt{w_1^2+w_2^2+\cdots+w_n^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$；
- 二次规划：minimize $w_1^2+w_2^2+\cdots+w_n^2$，subject to 上述约束；
- 未知数个数：$n+1$ 个（$w_1,\ldots,w_n,b$）。

!!! note "前置知识：n 维向量与超平面"
    - **n 维向量**：$n$ 个数排成一组，如 $\mathbf{x}=(x_1,\ldots,x_n)$，每条有 $n$ 个数值属性的记录就是 n 维空间中的一个点。点积 $\mathbf{w}\cdot\mathbf{x}=w_1x_1+\cdots+w_nx_n$，范数 $\lVert\mathbf{w}\rVert=\sqrt{w_1^2+\cdots+w_n^2}$。
    - **超平面**：n 维空间中满足一个线性方程 $\mathbf{w}\cdot\mathbf{x}+b=0$ 的点集，它比所在空间低一维（$n-1$ 维）：
        - $n=2$：超平面是一条直线（1 维）；
        - $n=3$：超平面是一个普通平面（2 维）；
        - $n\ge 4$：画不出来，但代数形式完全一样。

    这就是课件写 “$n\ge 2$” 的原因：$n=2$ 时超平面就是直线，直线是超平面的特例。

!!! example "例子：3 个属性时的约束"
    记录 $(x_1,x_2,x_3,y)=(1,2,0,+1)$ 的约束：$w_1+2w_2+0\cdot w_3+b\ge 1$，即 $w_1+2w_2+b\ge 1$。

    记录 $(2,1,5,-1)$ 的约束：$-(2w_1+w_2+5w_3+b)\ge 1$，即 $-2w_1-w_2-5w_3-b\ge 1$。

    目标：minimize $w_1^2+w_2^2+w_3^2$。

!!! tip "考点"
    *What does SVM use to divide the space in n-dimensional space?* → *A hyperplane $w_1x_1+\cdots+w_nx_n+b=0$ divides the n-dimensional space into two parts.* 计算题若给出 3 个以上属性，照搬 2 维的做法，目标函数和约束都多出相应的项。

## 非线性 SVM { #sec-1-nonlinear-svm }

### Slide 19 · 进入第二部分：非线性 SVM { #s19 }

![L09 Slide 19](../assets/slides/L09/s019.jpg){ .slide loading=lazy }

与 [Slide 4](#s4) 相同的目录页，这次黄色虚线圈的是第二项 **Non-linear Support Vector Machine**，表示线性 SVM 讲完了，接下来讲非线性 SVM。

### Slide 20 · 直线分不开的数据 { #s20 }

![L09 Slide 20](../assets/slides/L09/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：坐标轴 $x_1,x_2$，有 5 个黄点和 6 个蓝点，还有一条从左上到右下的斜线。和 [Slide 6](#s6) 相比，数据变“乱”了：

- 有 1 个蓝点跑到了黄点群的正上方（紧挨着黄点），在斜线的**黄点一侧**；
- 有 1 个蓝点在斜线下方、靠近黄点群的右侧，也在**黄点一侧**；
- 有 1 个黄点在斜线的右上方，落在**蓝点一侧**。

也就是说，这条直线有 3 个点分错了（2 个蓝点、1 个黄点；以上按图中位置读出）。而且两类点交错在一起，**无论怎么画直线，都无法把两类完全分开**，这种数据叫**线性不可分 (not linearly separable)**。

**为什么这是个问题**：线性 SVM 要求每个点都满足 $y(w_1x_1+w_2x_2+b)\ge 1$，即所有点都被直线正确分开。数据线性不可分时，**不存在**满足全部约束的 $w_1,w_2,b$，[Slide 17](#s17) 的二次规划无解。所以需要非线性 SVM。

!!! tip "考点"
    *When does the linear SVM fail?* → *When the data is not linearly separable, there is no line (hyperplane) such that $y(w_1x_1+w_2x_2+b)\ge 1$ for all data points, so the quadratic programming has no feasible solution.*

### Slide 21 · 非线性 SVM 的两步法 { #s21 }

![L09 Slide 21](../assets/slides/L09/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：非线性 SVM 分两步 (Two Steps)：

- **Step 1**：用一个“非线性 (nonlinear)”映射，把数据变换到**更高维**的空间 (Transform the data into a higher dimensional space using a "nonlinear" mapping)。
- **Step 2**：在这个高维空间里使用**线性 SVM** (Use the Linear Support Vector Machine in this high-dimensional space)。

**为什么这样可行**：在原来的低维空间里两类点交错在一起，但如果给每个点**增加新的坐标**（由原坐标经过非线性计算得到，例如平方、乘积），点在新空间里会被“拉开”，可能就能用一个超平面分开了。在高维空间里，Step 2 就是前面学过的整套方法（标签 $\pm 1$、约束 $y(\cdots)\ge 1$、最小化 $\sum w_i^2$ 的二次规划），一点都不用改。高维空间中的“平的”超平面映射回原空间后，就是一条**弯曲的**边界（例如圆、抛物线），所以叫非线性 SVM。

!!! note "前置知识：映射（函数）φ 与特征空间"
    **映射 (mapping)** 就是一个函数 $\varphi$，把每个原始点变成一个新点，例如 $\varphi(x)=(x,x^2)$ 把一个 1 维的数变成一个 2 维点：$\varphi(3)=(3,9)$，$\varphi(-1)=(-1,1)$。新点所在的空间常叫**特征空间 (feature space)**。之所以要“非线性”的映射，是因为线性映射（只做加法和数乘）不会改变“能否用直线分开”这件事。

!!! example "例子 / 手算演示（补充，自编）：1 维数据映射到 2 维"
    原始数据只有一个属性 $x$：

    | $x$ | $-3$ | $-1$ | $0$ | $1$ | $3$ |
    |---|---|---|---|---|---|
    | $y$ | $+1$ | $-1$ | $-1$ | $-1$ | $+1$ |

    在 1 维空间里，“超平面”就是一个点（阈值）$x=t$，只能把数轴分成左右两段。但 $+1$ 的点在两端、$-1$ 的点在中间，任何一个阈值都分不开，所以线性不可分。

    **Step 1**：用 $\varphi(x)=(x,x^2)$ 映射到 2 维，记新坐标为 $(z_1,z_2)$：

    | 原 $x$ | $-3$ | $-1$ | $0$ | $1$ | $3$ |
    |---|---|---|---|---|---|
    | $(z_1,z_2)=(x,x^2)$ | $(-3,9)$ | $(-1,1)$ | $(0,0)$ | $(1,1)$ | $(3,9)$ |
    | $y$ | $+1$ | $-1$ | $-1$ | $-1$ | $+1$ |

    现在 $+1$ 的点都在 $z_2=9$ 的高度，$-1$ 的点都在 $z_2\le 1$ 的位置，一条水平线就能分开。

    **Step 2**：在 $(z_1,z_2)$ 空间做线性 SVM。数据关于 $z_1=0$ 左右对称，所以最优分隔线是水平的（$w_1=0$）。由支持向量 $(\pm 3,9)$ 满足 $9w_2+b=1$、$(\pm 1,1)$ 满足 $1\cdot w_2+b=-1$，两式相减得 $8w_2=2$，所以 $w_2=0.25$，$b=-1.25$。

    - 检查：$(0,0)$：$y\cdot f=-(0-1.25)=1.25\ge 1$ ✓；$(\pm1,1)$：$-(0.25-1.25)=1$ ✓；$(\pm3,9)$：$2.25-1.25=1$ ✓。
    - 间隔 $=\frac{2}{\sqrt{0^2+0.25^2}}=\frac{2}{0.25}=8$，正好是 $z_2=1$ 与 $z_2=9$ 之间的距离 ✓。
    - 分隔线 $0.25z_2-1.25=0$，即 $z_2=5$。映射回原空间就是 $x^2=5$，即 $x=\pm\sqrt5\approx\pm 2.236$。分类规则变成“$\lvert x\rvert>\sqrt5$ 判为 $+1$，否则判为 $-1$”：在原空间里不再是“一个阈值”，而是两个阈值，是非线性的边界。

    同理，二维里“圆内是一类、圆外是另一类”的数据，可以用 $\varphi(x_1,x_2)=(x_1,x_2,x_1^2+x_2^2)$ 映射到 3 维，用平面 $x_1^2+x_2^2=r^2$ 分开，映射回去就是一个圆。

!!! info "补充：核技巧 (kernel trick)"
    实际中高维空间可能维数极高。教科书上的 SVM 用“核函数 (kernel function)”避免显式计算映射，这就是核技巧。**本课件没有讲**，考试按课件的“两步法”回答即可。

!!! tip "考点"
    *How does a non-linear SVM work?* 英文标准答法（课件原文）：*Step 1: Transform the data into a higher dimensional space using a nonlinear mapping. Step 2: Use the linear support vector machine in this high-dimensional space.* 可以补一句：*A linear hyperplane in the high-dimensional space corresponds to a non-linear decision boundary in the original space.*

### Slide 22 · 再看线性不可分的例子 { #s22 }

![L09 Slide 22](../assets/slides/L09/s022.jpg){ .slide loading=lazy }

这一页的图与 [Slide 20](#s20) **完全相同**（同样的 5 个黄点、6 个蓝点和那条分不开它们的斜线）。它出现在两步法之后，作用是回到这个例子：对这样的数据，先按 Step 1 映射到高维，再按 Step 2 用线性 SVM 分开。（推测：原 PPT 在这一页可能有动画或由老师口头演示映射后的效果，导出的静态图看不出差别。）

## 本章知识点速查 { #summary }

**核心公式**

| 内容 | 公式 / 结论 | 课件页 |
|---|---|---|
| 分隔线（2 维） | $w_1x_1+w_2x_2+b=0$ | [6](#s6) |
| 分类规则 | $w_1x_1+w_2x_2+b>0$ 判为 $+1$，$<0$ 判为 $-1$ | [6](#s6) |
| 两条边界虚线 | $w_1x_1+w_2x_2+b=\pm D$，缩放后为 $\pm 1$ | [11](#s11)、[12](#s12) |
| 两类各自的条件 | $+1$：$w_1x_1+w_2x_2+b-1\ge 0$；$-1$：$w_1x_1+w_2x_2+b+1\le 0$ | [12](#s12) |
| 统一约束 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个 | [13](#s13) |
| 支持向量 | 满足 $y(w_1x_1+w_2x_2+b)=1$ 的点（落在虚线上） | [10](#s10)、[13](#s13) |
| 间隔 | $\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$（与 $b$ 无关） | [14](#s14) |
| 原始优化问题 | maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$ s.t. 统一约束 | [15](#s15) |
| 等价改写 1 | minimize $\frac{\sqrt{w_1^2+w_2^2}}{2}$ s.t. 统一约束 | [16](#s16) |
| 等价改写 2（QP） | minimize $w_1^2+w_2^2$ s.t. 统一约束 | [17](#s17) |
| n 维推广 | $\sum_{i=1}^{n}w_ix_i+b=0$；minimize $\sum_{i=1}^{n}w_i^2$ | [18](#s18) |
| 平行线距离 | $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$ | [14](#s14) |

**写出 SVM 二次规划的标准步骤（必会）**

1. 标签映射：Yes → $1$，No → $-1$（按题目指定）。
2. 目标函数：minimize $w_1^2+w_2^2$（n 个属性则为 $\sum w_i^2$）。
3. 每条记录写一个约束：$y=+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$y=-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$（$b$ 也要变号）。
4. 注明 $w_1,w_2,b$ are real numbers。约束个数 = 记录条数；变量个数 = 属性个数 + 1。
5. （若要求解）找最近的异类点对作为候选支持向量，把它们的约束取等号解出 $w_1,w_2,b$，再把**所有**约束逐个代回检查。

**非线性 SVM 两步法**：Step 1 用非线性映射把数据变换到高维空间；Step 2 在高维空间用线性 SVM。

**关键英文表述**

- *Support vectors are the training points lying on the margin boundaries $w_1x_1+w_2x_2+b=\pm 1$; they are the points closest to the separating hyperplane.*
- *The margin is the distance between the two margin boundaries, which equals $\frac{2}{\sqrt{w_1^2+w_2^2}}$.*
- *We maximize the margin so that the classifier is more robust and generalizes better to unseen data.*
- *We re-write the objective as $w_1^2+w_2^2$ to transform it from a non-linear form to a quadratic form, so that the problem becomes quadratic programming, which has many existing efficient techniques.*
- *Quadratic programming: quadratic objective function with linear constraints.*
- *Advantages of SVM: it can be visualized; it is accurate when the data is well partitioned.*

**常见陷阱**

- 课件图中多处 “$\ge$” 显示为空白（字体缺字），不要误读为 “$=$”。
- 负类约束要整体乘 $-1$：$-x_1w_1-x_2w_2-b\ge 1$，**$b$ 也要变号**。
- 间隔是 $\frac{2}{\lVert\mathbf{w}\rVert}$ 不是 $\frac{1}{\lVert\mathbf{w}\rVert}$；分母不含 $b$。
- SVM 标签用 $+1/-1$，不是 $1/0$（$1/0$ 是 L10 中阈值激活函数用的）。
- 约束在 $w_1,w_2,b$ 上是线性的（$x_1,x_2,y$ 是已知数据），目标是二次的 → 二次规划，不是线性规划。
- 约束个数等于记录条数（200 条记录 → 200 个约束），不要漏写任何一条记录。
- 线性 SVM 要求数据线性可分，否则二次规划无可行解，需要非线性 SVM。

**与其他章节的联系**

- [L08 分类](L08-classification.md)：同属分类任务；决策树、贝叶斯、最近邻是“已学过的分类方法”。
- [L10 神经网络](L10-neural-network.md)：单个神经元的 $net=w_1x_1+w_2x_2+b$ 与 SVM 分隔线形式相同；考试常把“标签换成 $1/-1$、写 SVM 二次规划、训练单个神经元”放在同一道大题里（如 2020 Final Q6）。
- [L11 循环神经网络](L11-rnn.md)：同属“其他分类模型”。
