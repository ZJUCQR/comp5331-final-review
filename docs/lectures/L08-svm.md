# L08 · 支持向量机 (SVM)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(b)](../papers/final-2019.md#q8b) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(b)](../papers/final-2020.md#q6b) · [2022 Q3(b)](../papers/final-2022.md#q3b) · [2025 Q4](../papers/final-2025.md#q4) · [2026 Q3](../papers/final-2026.md#q3)

## SVM 概览 { #sec-1-svm-overview }

### SVM 的优点 { #s5 }

![L08 Slide 5](../assets/slides/L08/s005.jpg){ .slide loading=lazy }

SVM 的两个优点 (Advantages)：

- **Can be visualized**：分隔线（高维时是超平面）和两侧的间隔带有直观的几何意义，可以画出来看。
- **Accurate when the data is well partitioned**：两类点之间有明显空隙时，SVM 把边界放在空隙正中，预测准确。

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### 用一条直线把两类点分开 { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

二维平面上，蓝点和黄点可以用一条直线分开：

- 直线：$w_1x_1+w_2x_2+b=0$。
- 蓝点一侧：$w_1x_1+w_2x_2+b>0$。
- 黄点一侧：$w_1x_1+w_2x_2+b<0$。

$w_1,w_2$ 是**权重 (weight)**，$b$ 是**偏置 (bias)**。分类新点时把它的坐标代入 $w_1x_1+w_2x_2+b$，按结果的**正负号**定类别。线性 SVM 要回答的问题是：$w_1,w_2,b$ 取什么值最好。

### 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }
    ![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }
    ![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

第 7–9 页在同一组点上画了不同的直线。每条都能把蓝点和黄点完全分开（训练误差都是 0），所以**能分开两类的直线有无数条**。其中有的直线紧贴着某一类的点，新点稍有偏差就会被分错。离两类点都尽量远的那条最好，这就引出**间隔 (margin)**。

### 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

- **支持向量 (Support Vector)**：图中虚线圈出的点，落在两条虚线上，是离分隔线最近的训练点。
- **间隔 (Margin)**：两条虚线之间的距离。两条虚线都与实线（分隔线）平行，虚线之间没有训练点。

SVM 的目标是 "We want to maximize the margin"：在所有能分开两类的直线中，找间隔最大的那条，它位于两类点的正中间。

**Why?**（课件的问题）分隔线离两类点越远，新点即使与训练点略有不同，也仍会被分对，分类器对噪声更稳健、泛化更好。最大间隔也给"无数条可行直线"提供了明确的挑选标准。

### 两条平行的边界线：加减 D { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

三条平行线（$D>0$）：

| 线 | 方程 |
|---|---|
| 分隔线（实线） | $w_1x_1+w_2x_2+b=0$ |
| 蓝点侧虚线 | $w_1x_1+w_2x_2+b-D=0$ |
| 黄点侧虚线 | $w_1x_1+w_2x_2+b+D=0$ |

平行线的 $w_1,w_2$ 相同，只差常数项。分隔线在两条虚线正中，所以两侧对称地减、加同一个 $D$。

三条方程同除以 $D$，再把 $\frac{w_1}{D},\frac{w_2}{D},\frac{b}{D}$ 重新记作 $w_1,w_2,b$，三条线位置不变，方程变成 $w_1x_1+w_2x_2+b$ 分别等于 $1$、$0$、$-1$。所以不失一般性可令 $D=1$，这也固定了 $(w_1,w_2,b)$ 的尺度。

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### 用标签 y 写出两类点满足的不等式 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

令 **y 为点的标签 (Let y be the label of a point)**：蓝点 $y=+1$，黄点 $y=-1$。$D=1$ 后三条线是 $w_1x_1+w_2x_2+b-1=0$、$w_1x_1+w_2x_2+b=0$、$w_1x_1+w_2x_2+b+1=0$。

虚线之间不能有训练点，所以：

- 所有 $+1$ 点满足 $w_1x_1+w_2x_2+b-1\ge 0$。
- 所有 $-1$ 点满足 $w_1x_1+w_2x_2+b+1\le 0$。

取等号的点正好落在虚线上，就是支持向量。课件 "w1x1 + w2x2 + b - 1  0" 以及第 13–17 页橙色框 "y(w1x1 + w2x2 + b)  1" 中间的空白是缺字，应为 $\ge$。

标签取 $+1/-1$ 而不是 1/0，是为了下一页把 $y$ 当作数去乘，合并两个不等式。

### 把两个不等式合并成一个约束 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

两个不等式（黄色虚线圈）合并成橙色框里的一个约束：

$$
y(w_1x_1+w_2x_2+b)\ge 1
$$

- $y=+1$：原式 $w_1x_1+w_2x_2+b\ge 1$，乘 $+1$ 不变。
- $y=-1$：原式 $w_1x_1+w_2x_2+b\le -1$，两边乘 $-1$ 得 $-(w_1x_1+w_2x_2+b)\ge 1$，即 $-w_1x_1-w_2x_2-b\ge 1$，$b$ 也要变号。

每个训练点都必须满足这个约束。$y(w_1x_1+w_2x_2+b)>0$ 表示分对，$\ge 1$ 表示在虚线上或虚线外侧，等于 1 的点是支持向量。

### 间隔公式的推导 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

左下角是间隔公式的推导。两条虚线 $w_1x_1+w_2x_2+(b+1)=0$ 与 $w_1x_1+w_2x_2+(b-1)=0$ 平行，用平行线距离公式 $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$：

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}
$$

间隔与 $b$ 无关，$\sqrt{w_1^2+w_2^2}$ 越小，间隔越大。间隔是两条虚线之间的距离，分隔线到每条虚线的距离是它的一半。

### 优化问题：在约束下最大化间隔 { #s15 }

![L08 Slide 15](../assets/slides/L08/s015.jpg){ .slide loading=lazy }

把前面合起来，得到优化问题：

$$
\begin{aligned}
\text{Maximize}\quad & \text{Margin}=\frac{2}{\sqrt{w_1^2+w_2^2}}\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

$y$ 是点的标签（$+1/-1$）。约束里 $x_1,x_2,y$ 是**已知数据**，$w_1,w_2,b$ 才是**未知数**。**每个数据点一个约束**，表有多少条记录就有多少个约束。

2026 课堂例子：点 (12, 13)、$y=+1$ 代入得 $12w_1+13w_2+b\ge 1$。点 (1, 2)、$y=-1$ 代入得 $-w_1-2w_2-b\ge 1$。代入后只剩 $w_1,w_2,b$ 的一次项，所以每个约束都是**线性 (linear)** 的。

### 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }

约束不变，目标改为最小化间隔的倒数：

$$
\text{Minimize}\quad \frac{\sqrt{w_1^2+w_2^2}}{2}
$$

间隔 $M>0$，$\frac{1}{M}$ 随 $M$ 严格递减，所以最大化 $M$ 与最小化 $\frac{1}{M}$ 得到同一组最优的 $w_1,w_2,b$。

### 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

再去掉正常数 $\frac12$ 和根号（$\sqrt{\cdot}$ 严格递增，不改变最优解），得到最终形式：

$$
\begin{aligned}
\text{Minimize}\quad & w_1^2+w_2^2\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

- 目标 $w_1^2+w_2^2$ 是**二次函数 (Quadratic objective)**。
- 约束 $(yx_1)w_1+(yx_2)w_2+(y)b\ge 1$ 对未知数是**线性的 (Linear constraints)**。
- 二次目标加线性约束，就是**二次规划 (Quadratic programming)**。

为什么要改写：原目标 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 带根号和分式，是非线性的。改写成二次形式后问题变成二次规划，有很多现成的高效解法。

2026 课堂上老师对比的三类约束规划 (Constrained Programming)，SVM 的最终形式属于中间一列：

| | Linear Programming | Quadratic Programming | Non-linear Programming |
|---|---|---|---|
| objective function | linear | quadratic | non-linear |
| constraints | linear | linear | non-linear |

### ✍️ 练习 · 2026 HW2 Q5(b) · 把 SVM 写成二次规划 { #HW26-2-Q5b }

<span class="src src-hw26">2026 HW2 Q5(b)</span> <span class="ans ans-official">有官方解答</span>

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
    **(b)(i)** 按题目把 Yes 换成 1，No 换成 −1。官方答案：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | -1 |
    | 0 | 2 | -1 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    **(b)(ii)** 二次规划的目标是 minimize $w_1^2+w_2^2$。每条记录写一个约束 $y(w_1x_1+w_2x_2+b)\ge 1$，其中 $x_1$ = No. of Computers，$x_2$ = No. of Mobile Devices，$y$ 是 (i) 中的标签。逐条代入：

    | 记录 $(x_1,x_2,y)$ | 代入 $y(w_1x_1+w_2x_2+b)\ge 1$ | 展开 |
    |---|---|---|
    | (2, 0, −1) | $-(2w_1+0w_2+b)\ge 1$ | $-2w_1-b\ge 1$ |
    | (0, 2, −1) | $-(0w_1+2w_2+b)\ge 1$ | $-2w_2-b\ge 1$ |
    | (4, 2, 1) | $(4w_1+2w_2+b)\ge 1$ | $4w_1+2w_2+b\ge 1$ |
    | (2, 4, 1) | $(2w_1+4w_2+b)\ge 1$ | $2w_1+4w_2+b\ge 1$ |

    官方答案：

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

### ✍️ 练习 · 历年作业 HW2 Q10 · SVM 目标函数改写与约束个数 { #PHW2-Q10 }

<span class="src src-hwpast">历年作业 HW2 Q10</span> <span class="ans ans-official">有官方解答</span>

答案同 [2019 Q8(b)](../papers/final-2019.md#q8b)。

### 从二维推广到 n 维：超平面 (Hyperplane) { #s18 }

![L08 Slide 18](../assets/slides/L08/s018.jpg){ .slide loading=lazy }

- 前面讲的是二维空间 (2-dimensional space)，用一条直线把空间分成两部分。
- 对 $n$ 维空间（$n\ge 2$），用**超平面 (hyperplane)** 把空间分成两部分：

$$
w_1x_1+w_2x_2+\cdots+w_nx_n+b=0
$$

其余全部照搬：约束 $y(w_1x_1+\cdots+w_nx_n+b)\ge 1$（每条记录一个），间隔 $\frac{2}{\sqrt{w_1^2+\cdots+w_n^2}}$，二次规划的目标是 minimize $w_1^2+w_2^2+\cdots+w_n^2$，未知数 $w_1,\dots,w_n,b$ 共 $n+1$ 个。

## 非线性 SVM { #sec-1-nonlinear-svm }

### 直线分不开的数据 { #s20 }

![L08 Slide 20](../assets/slides/L08/s020.jpg){ .slide loading=lazy }

图中有一个蓝点落在黄点一侧，一个黄点落在蓝点一侧，任何直线都会分错点，这样的数据**线性不可分 (not linearly separable)**。此时不存在满足全部约束 $y(w_1x_1+w_2x_2+b)\ge 1$ 的 $w_1,w_2,b$，二次规划无解，需要**非线性 SVM**。

### 非线性 SVM 的两步法 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

非线性 SVM 分两步 (Two Steps)：

- **Step 1**：用**非线性映射 ("nonlinear" mapping)** 把数据变换到**更高维**的空间。
- **Step 2**：在这个高维空间里使用**线性 SVM**。

在原空间里分不开的点，变换到高维后可以被一个超平面分开。这个超平面映射回原空间是一条弯曲的边界。

## 本章知识点速查 { #summary }

| 内容 | 公式 / 结论 |
|---|---|
| 分类 | $w_1x_1+w_2x_2+b>0$ 判 $+1$，$<0$ 判 $-1$ |
| 约束 / 支持向量 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个，取等号为支持向量 |
| 间隔 | $\frac{2}{\lVert\mathbf{w}\rVert}$（虚线 $\pm1$） |
| QP 形式 | minimize $w_1^2+w_2^2$（原为 maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$），n 维 $\sum w_i^2$ |
| 写 QP | 标签 $\pm1$，负类 $-x_1w_1-x_2w_2-b\ge 1$，注明 real numbers |
| 非线性 SVM | 非线性映射到高维 → 高维中用线性 SVM |
