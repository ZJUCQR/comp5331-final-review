# L08 · 支持向量机 (SVM)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(b)](../papers/final-2019.md#q8b) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(b)](../papers/final-2020.md#q6b) · [2022 Q3(b)](../papers/final-2022.md#q3b)

## SVM 概览 { #sec-1-svm-overview }

### SVM 的优点 { #s5 }

![L08 Slide 5](../assets/slides/L08/s005.jpg){ .slide loading=lazy }

SVM 的两个优点：

1. **Can be visualized**：分隔线（超平面）加间隔带，几何意义直观。
2. **Accurate when the data is well partitioned**：两类间有明显空隙时，边界放在空隙正中，预测准确。

!!! tip "考点"
    *What are the advantages of SVM?* 按课件答两点：

    - *It can be visualized* (the decision boundary and the margin have a clear geometric meaning).
    - *It is accurate when the data is well partitioned.*

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### 用一条直线把两类点分开 { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

- 直线：$w_1x_1+w_2x_2+b=0$
- 蓝点一侧：$w_1x_1+w_2x_2+b>0$；黄点一侧：$w_1x_1+w_2x_2+b<0$

$w_1,w_2$ 为权重 (weight)、$b$ 为偏置 (bias)。新点代入看**正负号**分类。问题：**$w_1,w_2,b$ 取多少最好？** 记 $\mathbf{w}=(w_1,w_2)$，直线即 $\mathbf{w}\cdot\mathbf{x}+b=0$，$\lVert\mathbf{w}\rVert=\sqrt{w_1^2+w_2^2}$。

!!! warning "易错点"
    哪一侧 $>0$ 由 $(w_1,w_2,b)$ 的**符号**决定：三个数同乘 $-1$，直线不变，两侧正负对调。

!!! tip "考点"
    给定 $w_1,w_2,b$ 判断新点类别：*Since $w_1x_1+w_2x_2+b=\ldots>0$, the point is classified as the positive class (+1).*

!!! quote "2026 课上老师补充（21 Oct）"
    **一个点在直线的哪一侧：代进去看正负**

    直线 $3x_1+4x_2-12=0$：

    - 点 (12, 13)：LHS $=36+52-12=76>0$；
    - 点 (1, 2)：LHS $=3+8-12=-1<0$。

### 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }
    ![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }
    ![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

**能分开训练数据的直线有无数条**（训练误差都为 0）；离两类点都远的那条最好 → 引出**间隔 (margin)**。

!!! tip "考点"
    *Is the separating line unique?* → *No. If the data is linearly separable, there are infinitely many lines that separate the two classes with zero training error. SVM chooses the one with the maximum margin.*

### 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

- **支持向量 (support vectors)**：落在两条虚线上的训练点，即离分隔线最近的点。
- **间隔 (margin)**：两条虚线之间的距离；虚线之间没有训练点。

SVM 目标：**在所有能分开两类的直线中，找间隔最大的那条**（位于正中间）。

**为什么最大化间隔**：分隔线离两类点越远，新点稍有偏差仍分对 → 对噪声更稳健、泛化更好；同时给无数条可行直线一个明确的挑选标准。

!!! tip "考点"
    - *What is a support vector?* → *A training data point that lies on one of the two margin boundaries, i.e., a point closest to the separating line. For such a point, $y(w_1x_1+w_2x_2+b)=1$.*
    - *Why maximize the margin?* → *A larger margin means the separating line is farther from the data points of both classes, so a new point slightly different from the training points is still classified correctly; the classifier is more robust to noise and generalizes better.*

### 两条平行的边界线：加减 D { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

| 线 | 方程 |
|---|---|
| 分隔线 | $w_1x_1+w_2x_2+b=0$ |
| 蓝点侧虚线 | $w_1x_1+w_2x_2+b-D=0$，即 $f=D$ |
| 黄点侧虚线 | $w_1x_1+w_2x_2+b+D=0$，即 $f=-D$ |

$D>0$，记 $f=w_1x_1+w_2x_2+b$。平行线 $w_1,w_2$ 相同、只差常数项；分隔线在正中，故两侧对称 $\pm D$。

**令 $D=1$**：三条方程同除以 $D$，并把 $\frac{w_1}{D},\frac{w_2}{D},\frac{b}{D}$ 重记为 $w_1,w_2,b$，三条线变成 $f=1$、$f=0$、$f=-1$，位置不变 → **不失一般性可令 $D=1$**（同时固定了 $(w_1,w_2,b)$ 的尺度）。

!!! example "例子 / 手算演示：从 D 缩放到 1"
    支持向量黄 $(1,1)$、蓝 $(3,3)$，分隔线 $x_1+x_2-4=0$（$w_1=w_2=1,b=-4$）：$f(3,3)=2$，$f(1,1)=-2$，即 $D=2$。

    全部除以 2：$w_1=0.5,w_2=0.5,b=-2$，$f(3,3)=1$，$f(1,1)=-1$，虚线变为 $f=\pm 1$。

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### 用标签 y 写出两类点满足的不等式 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

- 标签：**蓝色类 $y=+1$，黄色类 $y=-1$**。
- $D=1$ 时三条线：$w_1x_1+w_2x_2+b-1=0$、$w_1x_1+w_2x_2+b=0$、$w_1x_1+w_2x_2+b+1=0$。
- 虚线之间不能有训练点：所有 $+1$ 点 $w_1x_1+w_2x_2+b-1\ge 0$；所有 $-1$ 点 $w_1x_1+w_2x_2+b+1\le 0$。取等号的点即支持向量。

!!! warning "课件显示问题"
    课件 “w1x1 + w2x2 + b - 1  0” 及 Slides 13–17 橙色框 “y(w1x1 + w2x2 + b)  1” 中间的空白是缺字，**应为 $\ge$**。

标签用 $+1/-1$，是为了下一步把 $y$ 当作数去**乘**，合并两个不等式。

!!! tip "考点"
    标签转换小题：*Transform the table such that "Yes" is mapped to 1 and "No" is mapped to −1.*（2020 Final Q6(a)、2022 Final Q3(b)(i)、2026 HW2 Q5(b)(i)。）**SVM 用 $+1/-1$**，不是 L09 的 1/0。

### 把两个不等式合并成一个约束 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

$$
y(w_1x_1+w_2x_2+b)\ge 1
$$

- $y=+1$：$w_1x_1+w_2x_2+b\ge 1$，乘 $+1$ 不变。
- $y=-1$：$w_1x_1+w_2x_2+b\le -1$，两边乘 $-1$ 得 $-(w_1x_1+w_2x_2+b)\ge 1$，即 $y(\cdots)\ge 1$。

**每个训练点都须满足此约束**。$y\cdot f>0$ 表示分对，$\ge 1$ 表示在虚线外侧；$y\cdot f=1$ 即**支持向量**。

!!! example "例子 / 手算演示：检查约束"
    沿用 [两条平行的边界线：加减 D](#s11) 的 $w_1=0.5,w_2=0.5,b=-2$：

    | 点 | $y$ | $f=0.5x_1+0.5x_2-2$ | $y\cdot f$ | 结论 |
    |---|---|---|---|---|
    | $(3,3)$ | $+1$ | $1$ | $1$ | 支持向量 |
    | $(4,3)$ | $+1$ | $1.5$ | $1.5$ | 虚线外侧 |
    | $(1,1)$ | $-1$ | $-1$ | $1$ | 支持向量 |
    | $(0,1)$ | $-1$ | $-1.5$ | $1.5$ | 虚线外侧 |
    | $(2,2.5)$（假想 $-1$ 点） | $-1$ | $0.25$ | $-0.25$ | **违反约束**，被分错 |

!!! warning "易错点：负类的约束，b 的符号也要翻转"
    $-1$ 点 $(4,6)$：$-(4w_1+6w_2+b)\ge 1$，即 $-4w_1-6w_2-b\ge 1$，**$b$ 也变号**。等价写法 $4w_1+6w_2+b\le -1$ 也对，官方解答统一写 “$\ldots\ge 1$”。

!!! tip "考点"
    *For a positive point ($y=+1$) we require $w_1x_1+w_2x_2+b\ge 1$; for a negative point ($y=-1$) we require $w_1x_1+w_2x_2+b\le -1$. Both can be written as one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.*

### 间隔公式的推导 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

两条虚线 $w_1x_1+w_2x_2+(b+1)=0$ 与 $w_1x_1+w_2x_2+(b-1)=0$ 平行，由平行线距离 $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$：

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}
$$

**间隔与 $b$ 无关**；$\sqrt{w_1^2+w_2^2}$ 越小，间隔越大。

```text
沿法向量 w 的方向“侧着看”这三条线：

  -1 类区域            间隔 margin = 2/‖w‖              +1 类区域
  ○    ○    ○  |<---------------------------------->|  ●    ●    ●
               |                 |                  |
        w·x+b = -1         w·x+b = 0          w·x+b = +1
               |<--- 1/‖w‖ ----->|<---- 1/‖w‖ ----->|
```

!!! example "例子 / 手算演示：验证间隔公式"
    沿用 [两条平行的边界线：加减 D](#s11) 的 $w_1=w_2=0.5$，$b=-2$：

    - 公式：$\text{Margin}=\frac{2}{\sqrt{0.5^2+0.5^2}}=\frac{2}{\sqrt{0.5}}\approx 2.828=2\sqrt2$。
    - 直接算：虚线 $x_1+x_2=2$ 与 $x_1+x_2=6$，距离 $\frac{\lvert 6-2\rvert}{\sqrt2}=2\sqrt2$ ✓；也等于支持向量 $(1,1)$、$(3,3)$ 的距离 $\sqrt8=2\sqrt2$ ✓。

!!! warning "易错点"
    - 间隔是**两条虚线之间**的距离 $\frac{2}{\lVert\mathbf{w}\rVert}$，不是 $\frac{1}{\lVert\mathbf{w}\rVert}$。
    - 分母 $\sqrt{w_1^2+w_2^2}$ **不含 $b$**。
    - 仅在虚线写成 $f=\pm 1$（$D=1$）时成立。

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

**每条记录一个约束**：表有多少行就有多少个约束。

!!! warning "易错点：谁是变量，谁是常数"
    约束中 $x_1,x_2,y$ 是**已知数据**，$w_1,w_2,b$ 才是**未知数**。如 $(3,3,+1)$ 代入得 $3w_1+3w_2+b\ge 1$，所以约束是“线性”的。

!!! tip "考点：约束个数"
    2019 Final Q8(b)(ii) / 历年作业 HW2 Q10：*How many constraints are there in the form of $Y(w_1A_1+w_2A_2+b)\ge 1$ if the table contains 200 records?* 官方答案：**200**。变量个数 = 属性个数 + 1。

!!! quote "2026 课上老师补充（21 Oct）"
    **每个数据点给出一个"线性"约束**

    - 点 (12, 13)，$y=+1$：$(+1)(w_1\cdot 12+w_2\cdot 13+b)\ge 1\ \Rightarrow\ 12w_1+13w_2+b\ge 1$ ← "linear"
    - 点 (1, 2)，$y=-1$：$(-1)(w_1\cdot 1+w_2\cdot 2+b)\ge 1\ \Rightarrow\ -w_1-2w_2-b\ge 1$ ← "linear"

    代入后只剩 $w_1,w_2,b$ 的一次项 → **线性不等式**。负类连 $b$ 一起变号。

### 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }

约束不变，目标取倒数：

$$
\text{Minimize}\quad \frac{\sqrt{w_1^2+w_2^2}}{2}
$$

间隔 $M>0$，$\frac{1}{M}$ 严格递减，故最大化 $M$ 与最小化 $\frac{1}{M}$ 得到同一组 $w_1,w_2,b$。（两类都有点时 $w_1=w_2=0$ 不可行，$M$ 有定义。）

!!! warning "易错点"
    本页目标是 $\frac{\sqrt{w_1^2+w_2^2}}{2}$（**带根号**），不是 $\frac{w_1^2+w_2^2}{2}$；但二者及 $w_1^2+w_2^2$ 最优解相同。考试最稳妥写 $w_1^2+w_2^2$（2022 Final、2026 HW2 官方答案）。

### 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

最终形式

$$
\begin{aligned}
\text{Minimize}\quad & w_1^2+w_2^2\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

**Quadratic objective** + **Linear constraints** = **Quadratic programming**。

设 $s=w_1^2+w_2^2\ge 0$：

$$
\text{max}\ \frac{2}{\sqrt{s}}\ \Longleftrightarrow\ \text{min}\ \frac{\sqrt{s}}{2}\ \Longleftrightarrow\ \text{min}\ \sqrt{s}\ \Longleftrightarrow\ \text{min}\ s
$$

（取倒数；去掉正常数 $\frac{1}{2}$；$\sqrt{\cdot}$ 严格递增。）最优 $w_1,w_2,b$ 不变。

**为什么改写**：原目标带根号的分式是非线性的；改写后目标是二次函数，约束 $(yx_1)w_1+(yx_2)w_2+(y)b\ge 1$ 对未知数线性 → 标准 QP，有成熟高效的解法。

!!! tip "考点：为什么要改写目标函数（官方答案）"
    2019 Final Q8(b)(i) / 历年作业 HW2 Q10：*Why do we need to re-write the objective function as $w_1^2+w_2^2$?*

    官方答案：*We want to transform the objective function from a non-linear form to a quadratic form. Then, the problem becomes a form of quadratic programming which has many existing efficient techniques for that.*

!!! tip "考点：对一张数据表写出二次规划（每年必考）"
    2020 Final Q6(b)、2022 Final Q3(b)(ii)、2026 HW2 Q5(b)(ii)：*Formulate this SVM problem by a quadratic programming.* 步骤：

    1. 标签换成 $+1/-1$（按题目指定）；
    2. 目标：minimize $w_1^2+w_2^2$；
    3. **每条记录一个约束**：$+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$，代入数字；
    4. 注明 “$w_1$, $w_2$ and $b$ are real numbers”。

!!! example "手算演示：从数据表到二次规划，再求出 w1, w2, b"
    数据：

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

    **Step 3：手算最优解。（2022 Final 要求给出 $w_1,w_2,b$ 时用）**

    (a) **最近的异类点对**作候选支持向量：P1–P3 $\sqrt8\approx 2.828$；P1–P4、P2–P3 $\sqrt{13}$；P2–P4 $\sqrt{20}$。最近的是 P1 与 P3。

    (b) P1、P3 约束相加：$2w_1+2w_2\ge 2$，即 $w_1+w_2\ge 1$。

    (c) $w_1^2+w_2^2\ge\frac{(w_1+w_2)^2}{2}\ge\frac{1}{2}$，等号当且仅当 $w_1=w_2=0.5$；任何可行解都满足 P1、P3，故目标值 $\ge 0.5$。

    (d) P1：$-0.5-0.5-b\ge 1$ 得 $b\le -2$；P3：$1.5+1.5+b\ge 1$ 得 $b\ge -2$。所以 $b=-2$。

    (e) **检查其余约束**：P2：$-0.5-(-2)=1.5\ge 1$ ✓；P4：$2+1.5-2=1.5\ge 1$ ✓。目标值 $0.5$ 达到下界，即最优解。

    **结果**：$w_1=0.5$，$w_2=0.5$，$b=-2$；分隔线 $x_1+x_2=4$；支持向量 P1、P3；间隔 $\frac{2}{\sqrt{0.5}}=2\sqrt2\approx 2.828$。

    **Step 4：预测新点。** $(2,3)$：$0.5\times2+0.5\times3-2=0.5>0$ → Yes ($+1$)；$(1,2)$：$0.5+1-2=-0.5<0$ → No ($-1$)。

!!! warning "易错点（手算技巧的适用范围）"
    “最近异类点对的中垂线”只在最优解恰由**一对**点决定时成立；支持向量可能有三个，所以**解出后必须把所有约束逐个代回检查**。间隔不会超过最近异类点对的距离，可用来检查答案。

!!! quote "2026 课上老师补充（21 Oct）"
    **约束规划 (Constrained Programming) 的三种类型**

    | | Linear Programming | Quadratic Programming | Non-linear Programming |
    |---|---|---|---|
    | objective function | linear | quadratic | non-linear |
    | constraints | linear | linear | non-linear |

    - "线性"如 $x+7y$；"二次"如 $w_1^2+w_2^2$；根号、分式等为"非线性"。
    - SVM 最终形式落在**中间一列**（二次规划），有现成高效软件可解；考试只要求**写出**目标和约束，不要求手算求解。
    - 原目标 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 属于"非线性规划"，不好解。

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
    **思路**：按 [最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 的标准形式：目标 minimize $w_1^2+w_2^2$；**每条记录**写一个约束 $y(w_1x_1+w_2x_2+b)\ge 1$，其中 $x_1$ = No. of Computers，$x_2$ = No. of Mobile Devices，$y$ 是 (i) 里转换后的标签。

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

    **考场标准答法（English）**：*Minimize $w_1^2+w_2^2$ subject to $-2w_1-b\ge 1$, $-2w_2-b\ge 1$, $4w_1+2w_2+b\ge 1$, $2w_1+4w_2+b\ge 1$, where $w_1$, $w_2$ and $b$ are real numbers. (Each record gives one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.)*

### ✍️ 练习 · 历年作业 HW2 Q10 · SVM 目标函数改写与约束个数 { #PHW2-Q10 }

<span class="src src-hwpast">历年作业 HW2 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[优化问题：在约束下最大化间隔](#s15)、[等价改写：最大化间隔 = 最小化它的倒数](#s16)、[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17)

!!! info "此题与历年 Final 同题"
    与历年 Final 2019 Q8(b) 同题，完整解析见 [Final 2019 Q8(b)](../papers/final-2019.md#q8b)。

    答案要点：(i) 把非线性的目标改写成二次形式，问题就变成二次规划，有很多现成的高效求解方法；(ii) 每条记录一个约束，共 **200** 个。

### 从二维推广到 n 维：超平面 (Hyperplane) { #s18 }

![L08 Slide 18](../assets/slides/L08/s018.jpg){ .slide loading=lazy }

2 维用直线分开；**n 维 ($n\ge 2$)** 用**超平面 (hyperplane)** 分开：

$$
w_1x_1+w_2x_2+\cdots+w_nx_n+b=0
$$

- 约束：$y(w_1x_1+w_2x_2+\cdots+w_nx_n+b)\ge 1$，每条记录一个；
- 间隔：$\frac{2}{\sqrt{w_1^2+w_2^2+\cdots+w_n^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$；
- QP：minimize $w_1^2+w_2^2+\cdots+w_n^2$；
- 未知数 $n+1$ 个。

!!! example "例子：3 个属性时的约束"
    $(1,2,0,+1)$：$w_1+2w_2+b\ge 1$；$(2,1,5,-1)$：$-2w_1-w_2-5w_3-b\ge 1$；目标 minimize $w_1^2+w_2^2+w_3^2$。

!!! tip "考点"
    *What does SVM use to divide the space in n-dimensional space?* → *A hyperplane $w_1x_1+\cdots+w_nx_n+b=0$ divides the n-dimensional space into two parts.*

## 非线性 SVM { #sec-1-nonlinear-svm }

### 直线分不开的数据 { #s20 }

![L08 Slide 20](../assets/slides/L08/s020.jpg){ .slide loading=lazy }

**线性不可分 (not linearly separable)**：任何直线都会分错点 → 不存在满足全部约束的 $w_1,w_2,b$，QP 无解 → 需要非线性 SVM。

!!! tip "考点"
    *When does the linear SVM fail?* → *When the data is not linearly separable, there is no line (hyperplane) such that $y(w_1x_1+w_2x_2+b)\ge 1$ for all data points, so the quadratic programming has no feasible solution.*

### 非线性 SVM 的两步法 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

- **Step 1**：用**非线性映射**把数据变换到**更高维**空间。
- **Step 2**：在高维空间使用**线性 SVM**。

新坐标（如平方、乘积）把点“拉开”，高维中可用超平面分开；该超平面映射回原空间是**弯曲**边界。

!!! tip "考点"
    *How does a non-linear SVM work?* → *Step 1: Transform the data into a higher dimensional space using a nonlinear mapping. Step 2: Use the linear support vector machine in this high-dimensional space.* 可补：*A linear hyperplane in the high-dimensional space corresponds to a non-linear decision boundary in the original space.*

## 本章知识点速查 { #summary }

**核心公式**

| 内容 | 公式 / 结论 |
|---|---|
| 分隔线 / 分类 | $w_1x_1+w_2x_2+b=0$；$>0$ 判 $+1$，$<0$ 判 $-1$ |
| 边界虚线 | $w_1x_1+w_2x_2+b=\pm D$，缩放后 $\pm 1$ |
| 统一约束 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个 |
| 支持向量 | $y(w_1x_1+w_2x_2+b)=1$ 的点 |
| 间隔 | $\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$（与 $b$ 无关） |
| 原始问题 | maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$ → minimize $\frac{\sqrt{w_1^2+w_2^2}}{2}$ |
| QP 形式 | minimize $w_1^2+w_2^2$ s.t. 统一约束 |
| n 维推广 | $\sum_{i=1}^{n}w_ix_i+b=0$；minimize $\sum_{i=1}^{n}w_i^2$ |

**写出 SVM 二次规划（必会）**

1. 标签：Yes → $1$，No → $-1$（按题目指定）。
2. 目标：minimize $w_1^2+w_2^2$。
3. 每条记录一个约束：$+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$。
4. 注明 $w_1,w_2,b$ are real numbers。约束数 = 记录数；变量数 = 属性数 + 1。
5. （若要求解）最近异类点对取等号解出 $w_1,w_2,b$，再代回检查**所有**约束。

**非线性 SVM**：Step 1 非线性映射到高维；Step 2 高维中用线性 SVM。

**关键英文表述**

- *Support vectors are the training points lying on the margin boundaries $w_1x_1+w_2x_2+b=\pm 1$.*
- *We maximize the margin so that the classifier is more robust and generalizes better to unseen data.*
- *We re-write the objective as $w_1^2+w_2^2$ to transform it from a non-linear form to a quadratic form, so that the problem becomes quadratic programming, which has many existing efficient techniques.*
- *Advantages of SVM: it can be visualized; it is accurate when the data is well partitioned.*

**常见陷阱**

- 负类约束 **$b$ 也要变号**：$-x_1w_1-x_2w_2-b\ge 1$。
- 间隔是 $\frac{2}{\lVert\mathbf{w}\rVert}$ 不是 $\frac{1}{\lVert\mathbf{w}\rVert}$。
- SVM 标签 $+1/-1$，不是 $1/0$。
- 约束线性、目标二次 → 二次规划，不是线性规划。
- 线性不可分时 QP 无可行解，需非线性 SVM。
