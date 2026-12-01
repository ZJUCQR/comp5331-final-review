# L08 · 支持向量机 (SVM)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(b)](../papers/final-2019.md#q8b) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(b)](../papers/final-2020.md#q6b) · [2022 Q3(b)](../papers/final-2022.md#q3b)

## SVM 概览 { #sec-1-svm-overview }

### SVM 的优点 { #s5 }

![L08 Slide 5](../assets/slides/L08/s005.jpg){ .slide loading=lazy }

!!! tip "考点"
    *What are the advantages of SVM?* 按课件答两点：

    - *It can be visualized* (the decision boundary and the margin have a clear geometric meaning).
    - *It is accurate when the data is well partitioned.*

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### 用一条直线把两类点分开 { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

直线 $w_1x_1+w_2x_2+b=0$：蓝点 $>0$，黄点 $<0$；新点代入看符号分类。

!!! tip "考点"
    给定 $w_1,w_2,b$ 判断新点类别：*Since $w_1x_1+w_2x_2+b=\ldots>0$, the point is classified as the positive class (+1).*

!!! quote "2026 课上老师补充（21 Oct）"
    直线 $3x_1+4x_2-12=0$：点 (12, 13) 代入 LHS $=76>0$；点 (1, 2) 代入 LHS $=-1<0$。

### 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }
    ![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }
    ![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Is the separating line unique?* → *No. If the data is linearly separable, there are infinitely many lines that separate the two classes with zero training error. SVM chooses the one with the maximum margin.*

### 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

SVM 目标：在所有能分开两类的直线中，找 margin（两条虚线间距离）最大的那条。

!!! tip "考点"
    - *What is a support vector?* → *A training data point that lies on one of the two margin boundaries, i.e., a point closest to the separating line. For such a point, $y(w_1x_1+w_2x_2+b)=1$.*
    - *Why maximize the margin?* → *A larger margin means the separating line is farther from the data points of both classes, so a new point slightly different from the training points is still classified correctly; the classifier is more robust to noise and generalizes better.*

### 两条平行的边界线：加减 D { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

两条虚线 $w_1x_1+w_2x_2+b=\pm D$。三条方程同除以 $D$，把 $\frac{w_1}{D},\frac{w_2}{D},\frac{b}{D}$ 重记为 $w_1,w_2,b$ → 不失一般性令 $D=1$，虚线为 $f=\pm1$。

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### 用标签 y 写出两类点满足的不等式 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

蓝色类 $y=+1$：$w_1x_1+w_2x_2+b-1\ge 0$；黄色类 $y=-1$：$w_1x_1+w_2x_2+b+1\le 0$。取等号的点即支持向量。

!!! tip "考点"
    标签转换小题：*Transform the table such that "Yes" is mapped to 1 and "No" is mapped to −1.*（2020 Final Q6(a)、2022 Final Q3(b)(i)、2026 HW2 Q5(b)(i)。）**SVM 用 $+1/-1$**，不是 L09 的 1/0。

### 把两个不等式合并成一个约束 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

$$
y(w_1x_1+w_2x_2+b)\ge 1
$$

每个训练点都须满足；$y\cdot f=1$ 即支持向量。

!!! warning "易错点：负类的约束，b 的符号也要翻转"
    $-1$ 点 $(4,6)$：$-4w_1-6w_2-b\ge 1$（**$b$ 也变号**）；官方解答统一写 “$\ldots\ge 1$”。

!!! tip "考点"
    *For a positive point ($y=+1$) we require $w_1x_1+w_2x_2+b\ge 1$; for a negative point ($y=-1$) we require $w_1x_1+w_2x_2+b\le -1$. Both can be written as one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.*

### 间隔公式的推导 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}
$$

!!! warning "易错点"
    间隔是两条虚线之间的距离 $\frac{2}{\lVert\mathbf{w}\rVert}$，不是 $\frac{1}{\lVert\mathbf{w}\rVert}$；与 $b$ 无关；仅在虚线为 $f=\pm 1$ 时成立。

!!! tip "考点"
    *Derive the margin.* → *The two margin boundaries are $w_1x_1+w_2x_2+b+1=0$ and $w_1x_1+w_2x_2+b-1=0$. They are parallel, so the distance between them is $\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}$.*

### 优化问题：在约束下最大化间隔 { #s15 }

![L08 Slide 15](../assets/slides/L08/s015.jpg){ .slide loading=lazy }

$$
\begin{aligned}
\text{Maximize}\quad & \text{Margin}=\frac{2}{\sqrt{w_1^2+w_2^2}}\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

!!! tip "考点：约束个数"
    2019 Final Q8(b)(ii) / 历年作业 HW2 Q10：*How many constraints are there in the form of $Y(w_1A_1+w_2A_2+b)\ge 1$ if the table contains 200 records?* 官方答案：**200**。变量个数 = 属性个数 + 1。

!!! quote "2026 课上老师补充（21 Oct）"
    $x_1,x_2,y$ 是已知数据，$w_1,w_2,b$ 是未知数 → 每个点给出一个**线性**约束：

    - (12, 13)，$y=+1$：$12w_1+13w_2+b\ge 1$；(1, 2)，$y=-1$：$-w_1-2w_2-b\ge 1$

### 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }

$$
\text{Minimize}\quad \frac{\sqrt{w_1^2+w_2^2}}{2}
$$

!!! warning "易错点"
    本页目标带根号；它与 $w_1^2+w_2^2$ 最优解相同。考试写 $w_1^2+w_2^2$（2022 Final、2026 HW2 官方答案）。

### 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

$$
\begin{aligned}
\text{Minimize}\quad & w_1^2+w_2^2\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

**Quadratic objective** + **Linear constraints** = **Quadratic programming**。

!!! tip "考点：为什么要改写目标函数（官方答案）"
    2019 Final Q8(b)(i) / 历年作业 HW2 Q10：*Why do we need to re-write the objective function as $w_1^2+w_2^2$?*

    官方答案：*We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.*

!!! tip "考点：对一张数据表写出二次规划（每年必考）"
    2020 Final Q6(b)、2022 Final Q3(b)(ii)、2026 HW2 Q5(b)(ii)：*Formulate this SVM problem by a quadratic programming.* 步骤：

    1. 标签换成 $+1/-1$（按题目指定）；
    2. 目标：minimize $w_1^2+w_2^2$；
    3. **每条记录一个约束**：$+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$，代入数字；
    4. 注明 “$w_1$, $w_2$ and $b$ are real numbers”。

!!! warning "易错点：手算 $w_1,w_2,b$（2022 Final (iii)）"
    取最近的异类点对令其约束取等号解出；支持向量可能有三个，解出后必须把**所有**约束逐个代回检查。间隔不超过最近异类点对的距离。

!!! quote "2026 课上老师补充（21 Oct）"
    | | Linear Programming | Quadratic Programming | Non-linear Programming |
    |---|---|---|---|
    | objective function | linear | quadratic | non-linear |
    | constraints | linear | linear | non-linear |

    SVM 最终形式为 QP，交给现成软件求解；原目标 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 属非线性规划。

### ✍️ 练习 · 2026 HW2 Q5(b) · 把 SVM 写成二次规划 { #HW26-2-Q5b }

<span class="src src-hw26">2026 HW2 Q5(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[用标签 y 写出两类点满足的不等式](#s12)、[把两个不等式合并成一个约束](#s13)、[优化问题：在约束下最大化间隔](#s15)、[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17)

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
    **(b)(i)** Yes → 1，No → −1（官方答案）：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | -1 |
    | 0 | 2 | -1 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    **(b)(ii) 官方答案**（每条记录代入 $y(w_1x_1+w_2x_2+b)\ge 1$）：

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

    **考场标准答法（English）**：*Minimize $w_1^2+w_2^2$ subject to $-2w_1-b\ge 1$, $-2w_2-b\ge 1$, $4w_1+2w_2+b\ge 1$, $2w_1+4w_2+b\ge 1$, where $w_1$, $w_2$ and $b$ are real numbers. (Each record gives one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.)*

### ✍️ 练习 · 历年作业 HW2 Q10 · SVM 目标函数改写与约束个数 { #PHW2-Q10 }

<span class="src src-hwpast">历年作业 HW2 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[优化问题：在约束下最大化间隔](#s15)、[等价改写：最大化间隔 = 最小化它的倒数](#s16)、[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17)

!!! info "此题与历年 Final 同题"
    同 [Final 2019 Q8(b)](../papers/final-2019.md#q8b)。答案要点：(i) 把非线性的目标改写成二次形式，问题就变成二次规划，有很多现成的高效求解方法；(ii) 每条记录一个约束，共 **200** 个。

### 从二维推广到 n 维：超平面 (Hyperplane) { #s18 }

![L08 Slide 18](../assets/slides/L08/s018.jpg){ .slide loading=lazy }

$$
w_1x_1+w_2x_2+\cdots+w_nx_n+b=0
$$

约束 $y(\sum_i w_ix_i+b)\ge 1$（每条记录一个）；间隔 $\frac{2}{\lVert\mathbf{w}\rVert}$；QP minimize $\sum_i w_i^2$；未知数 $n+1$ 个。

!!! tip "考点"
    *What does SVM use to divide the space in n-dimensional space?* → *A hyperplane $w_1x_1+\cdots+w_nx_n+b=0$ divides the n-dimensional space into two parts.*

## 非线性 SVM { #sec-1-nonlinear-svm }

### 直线分不开的数据 { #s20 }

![L08 Slide 20](../assets/slides/L08/s020.jpg){ .slide loading=lazy }

!!! tip "考点"
    *When does the linear SVM fail?* → *When the data is not linearly separable, there is no line (hyperplane) such that $y(w_1x_1+w_2x_2+b)\ge 1$ for all data points, so the quadratic programming has no feasible solution.*

### 非线性 SVM 的两步法 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

!!! tip "考点"
    *How does a non-linear SVM work?* → *Step 1: Transform the data into a higher dimensional space using a nonlinear mapping. Step 2: Use the linear support vector machine in this high-dimensional space.* 可补：*A linear hyperplane in the high-dimensional space corresponds to a non-linear decision boundary in the original space.*

## 本章知识点速查 { #summary }

| 内容 | 公式 / 结论 |
|---|---|
| 分类 | $w_1x_1+w_2x_2+b>0$ 判 $+1$，$<0$ 判 $-1$ |
| 约束 / 支持向量 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个；取等号为支持向量 |
| 间隔 | $\frac{2}{\lVert\mathbf{w}\rVert}$（虚线 $\pm1$，与 $b$ 无关） |
| QP 形式 | minimize $w_1^2+w_2^2$（原为 maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$）；n 维 $\sum w_i^2$ |
| 写 QP | 标签 $\pm1$；负类 $-x_1w_1-x_2w_2-b\ge 1$；注明 real numbers；约束数 = 记录数，变量数 = 属性数 + 1 |
| 非线性 SVM | 非线性映射到高维 → 高维中用线性 SVM |
