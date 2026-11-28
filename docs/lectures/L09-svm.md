# L09 · 支持向量机 (SVM)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(b)](../papers/final-2019.md#q8b) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(b)](../papers/final-2020.md#q6b) · [2022 Q3(b)](../papers/final-2022.md#q3b)

## 本章导学 { #intro }

SVM 是一种分类模型：在两类点之间找**间隔 (margin) 最大**的分隔线 / 超平面，并把它写成能高效求解的**二次规划 (quadratic programming)**；数据线性不可分时，先用非线性映射把数据搬到高维，再用线性 SVM（非线性 SVM）。

**典型考法（几乎每年必考，题型固定）**：

- 标签 Yes/No → $+1/-1$（2020 Final Q6(a)、2022 Final Q3(b)、2026 HW2 Q5(b)）；
- 对一张数据表写出二次规划：minimize $w_1^2+w_2^2$，**每条记录一个**约束 $y(w_1x_1+w_2x_2+b)\ge 1$（2020 Final Q6(b)、2022 Final Q3(b)，2022 还要求给出 $w_1,w_2,b$）；
- 为什么改写成 $w_1^2+w_2^2$（二次规划）；200 条记录有几个约束（2019 Final Q8(b)）。

## SVM 概览 { #sec-1-svm-overview }

### SVM 的优点 { #s5 }

![L09 Slide 5](../assets/slides/L09/s005.jpg){ .slide loading=lazy }

SVM 的两个优点 (Advantages)：

1. **Can be visualized（可以可视化）**：结果是一条分隔线（或超平面）加两侧的间隔带，几何意义直观，能看出支持向量和间隔。
2. **Accurate when the data is well partitioned（数据分得开时很准确）**：两类之间有明显空隙时，SVM 把边界放在空隙正中间、离两边尽量远，对新数据预测准确。

!!! tip "考点"
    简答题可能问 “What are the advantages of SVM?”。按课件答两点即可：

    - *It can be visualized* (the decision boundary and the margin have a clear geometric meaning).
    - *It is accurate when the data is well partitioned* (i.e., when the two classes are well separated).

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### 用一条直线把两类点分开 { #s6 }

![L09 Slide 6](../assets/slides/L09/s006.jpg){ .slide loading=lazy }

每条记录是平面上的一个点 $(x_1,x_2)$，用一条直线把两类分开：

- 直线本身：$w_1x_1+w_2x_2+b=0$
- 蓝点所在的右上侧：$w_1x_1+w_2x_2+b>0$
- 黄点所在的左下侧：$w_1x_1+w_2x_2+b<0$

$w_1,w_2$ 叫权重 (weight)、$b$ 叫偏置 (bias)，是要学的三个数。新点代入算 $w_1x_1+w_2x_2+b$，看**正负号**分类（$=0$ 即在线上）。剩下的问题：**$w_1,w_2,b$ 取多少最好？**

!!! note "前置知识：向量、点积 (dot product)、范数 (norm)"
    把权重写成向量 $\mathbf{w}=(w_1,w_2)$，把点写成向量 $\mathbf{x}=(x_1,x_2)$。

    - **点积**：$\mathbf{w}\cdot\mathbf{x}=w_1x_1+w_2x_2$。于是直线可以简写为 $\mathbf{w}\cdot\mathbf{x}+b=0$。
    - **范数（向量长度）**：$\lVert\mathbf{w}\rVert=\sqrt{w_1^2+w_2^2}$。例如 $\mathbf{w}=(3,4)$，$\lVert\mathbf{w}\rVert=\sqrt{9+16}=5$。
    - **$\mathbf{w}$ 垂直于直线**（叫法向量 normal vector）：设 $P,Q$ 是直线上两点，则 $\mathbf{w}\cdot P+b=0$、$\mathbf{w}\cdot Q+b=0$，两式相减得 $\mathbf{w}\cdot(P-Q)=0$。点积为 0 表示两个向量垂直，而 $P-Q$ 正是直线的方向，所以 $\mathbf{w}$ 垂直于直线。$\mathbf{w}$ 指向的那一侧就是 $f>0$ 的一侧。

!!! warning "易错点"
    “哪一侧是 $>0$”不是由直线本身决定的，而是由 $(w_1,w_2,b)$ 的**符号**决定的。把三个数同时乘以 $-1$，直线不变，但两侧的正负对调。

!!! tip "考点"
    考试会给出 $w_1,w_2,b$ 让你判断某个新点的类别：算 $w_1x_1+w_2x_2+b$，看正负号即可。英文答法：*Since $w_1x_1+w_2x_2+b=\ldots>0$, the point is classified as the positive class (+1).*

!!! quote "2026 课上老师补充（21 Oct）"
    **一个点在直线的哪一侧：代进去看正负**

    老师写了一条具体的直线 $3x_1+4x_2-12=0$，然后代入两个点：

    - 点 (12, 13)：LHS $=3\times 12+4\times 13-12=36+52-12=76>0$；
    - 点 (1, 2)：LHS $=3\times 1+4\times 2-12=3+8-12=-1<0$。

    两点在 [优化问题：在约束下最大化间隔](#s15) 后的老师补充中分别当作 $+1$ 类、$-1$ 类写约束。

### 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }
    ![L09 Slide 8](../assets/slides/L09/s008.jpg){ .slide loading=lazy }
    ![L09 Slide 9](../assets/slides/L09/s009.jpg){ .slide loading=lazy }

三页对比：右图的几条线（贴着某个黄点 / 蓝点，或很陡）和左图一样都把两类点完全分开（训练误差 0），所以**能分开训练数据的直线有无数条**。左图离两类点都远，新点稍有偏差也不易分错，最好 → 引出**间隔 (margin)**。

!!! tip "考点"
    概念题：*Is the separating line unique?* 答：*No. If the data is linearly separable, there are infinitely many lines that separate the two classes with zero training error. SVM chooses the one with the maximum margin.*

### 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L09 Slide 10](../assets/slides/L09/s010.jpg){ .slide loading=lazy }

- **支持向量 (support vectors)**：正好落在两条虚线上的训练点，是离分隔线最近的那些点。
- **间隔 (margin)**：两条虚线之间的（垂直）距离，也就是这条分隔线两侧空出来的“马路”的宽度。在两条虚线之间没有任何训练点。

SVM 的目标：**在所有能分开两类的直线中，找间隔最大的那条。** 这样得到的线自然位于“马路”正中间。

**为什么要最大化间隔？（回答 “Why?”）**：

1. **对新数据更稳健（泛化能力强）**：新来的点通常和同类的训练点比较接近，但不会完全重合。间隔越大，分隔线离每一类的训练点越远，新点稍有偏差也仍然落在正确的一侧，所以对未见数据的错误率更低。
2. **对噪声更不敏感**：训练数据的测量误差（点的位置轻微抖动）不容易把点推到线的另一侧。
3. **选择唯一而明确**：[能分开两类点的直线有无数条](#s7) 说明能分开数据的线有无数条，“最大间隔”给出了一个明确的挑选标准。

!!! info "只有支持向量决定结果"
    最终的分隔线只由支持向量决定。把那些离线很远的非支持向量删掉，再重新训练，得到的线完全一样。这也是 “Support Vector Machine” 这个名字的含义。

!!! tip "考点"
    - *What is a support vector?* → *A support vector is a training data point that lies on one of the two margin boundaries (the dashed lines), i.e., a point closest to the separating line. For such a point, $y(w_1x_1+w_2x_2+b)=1$*。
    - *Why do we want to maximize the margin?* → *A larger margin means the separating line is farther away from the data points of both classes. A new data point that is slightly different from the training points is then still classified correctly, so the classifier is more robust to noise and generalizes better (lower error on unseen data).*

### 两条平行的边界线：加减 D { #s11 }

![L09 Slide 11](../assets/slides/L09/s011.jpg){ .slide loading=lazy }

把 [支持向量 (Support Vector) 与间隔 (Margin)](#s10) 的三条线写成方程：

| 线 | 方程 | 位置 |
|---|---|---|
| 中间实线（分隔线） | $w_1x_1+w_2x_2+b=0$ | 正中间 |
| 右上虚线（经过蓝色支持向量） | $w_1x_1+w_2x_2+b-D=0$，即 $w_1x_1+w_2x_2+b=D$ | 蓝点一侧 |
| 左下虚线（经过黄色支持向量） | $w_1x_1+w_2x_2+b+D=0$，即 $w_1x_1+w_2x_2+b=-D$ | 黄点一侧 |

其中 $D>0$ 是一个常数。

**为什么三条线这样写**：

1. **平行线的 $w_1,w_2$ 相同，只有常数项不同。** 所以两条虚线也用同样的 $w_1,w_2$，只是常数项从 $b$ 变成了 $b-D$ 和 $b+D$。
2. **为什么是对称的 $-D$ 和 $+D$？** 因为分隔线放在“马路”正中间，到两条虚线的距离相等。由 [间隔公式的推导](#s14) 的平行线距离公式，距离只取决于常数项之差，所以两边的常数项与 $b$ 相差同样的量 $D$。
3. **哪条是 $-D$？** 蓝点一侧 $f=w_1x_1+w_2x_2+b>0$，那条虚线上 $f=+D$，方程写成 $f-D=0$；黄点一侧 $f<0$，那条虚线上 $f=-D$，方程写成 $f+D=0$。

**下一页为什么 $D$ 变成了 1？** 一条直线的方程整体乘以任何非零常数，表示的还是同一条直线。把三条线的方程都除以 $D$：

$$
\frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}-1=0,\qquad \frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}=0,\qquad \frac{w_1}{D}x_1+\frac{w_2}{D}x_2+\frac{b}{D}+1=0
$$

再把 $\frac{w_1}{D},\frac{w_2}{D},\frac{b}{D}$ 重新记作 $w_1,w_2,b$，三条线就变成 $f=1$、$f=0$、$f=-1$，线的位置一点没变。所以**不失一般性 (without loss of generality)，可以令 $D=1$**。这样做的好处是：$w_1,w_2,b$ 的“大小”被固定下来了，否则 $(w_1,w_2,b)$ 和 $(2w_1,2w_2,2b)$ 代表同一条线，优化时会有无穷多个等价解。

!!! example "例子 / 手算演示：从 D 缩放到 1"
    设黄色支持向量是 $(1,1)$，蓝色支持向量是 $(3,3)$，分隔线取它们的中垂线 $x_1+x_2-4=0$，即 $w_1=1,w_2=1,b=-4$。

    - 蓝色支持向量：$f(3,3)=3+3-4=2$；
    - 黄色支持向量：$f(1,1)=1+1-4=-2$。

    所以两条虚线是 $f=\pm 2$，即 $D=2$。全部除以 2，得到 $w_1=0.5,w_2=0.5,b=-2$：

    - $f(3,3)=1.5+1.5-2=1$；
    - $f(1,1)=0.5+0.5-2=-1$。

    虚线变成了 $f=\pm 1$，三条线的位置完全没变。

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### 用标签 y 写出两类点满足的不等式 { #s12 }

![L09 Slide 12](../assets/slides/L09/s012.jpg){ .slide loading=lazy }

- 记 $y$ 为点的类别标签：**蓝色类 $y=+1$，黄色类 $y=-1$**。
- 按 [两条平行的边界线：加减 D](#s11) 取 $D=1$，三条线：右上虚线 $w_1x_1+w_2x_2+b-1=0$，分隔线 $w_1x_1+w_2x_2+b=0$，左下虚线 $w_1x_1+w_2x_2+b+1=0$。
- 两类点满足：所有 $+1$ 点 $w_1x_1+w_2x_2+b-1\ge 0$；所有 $-1$ 点 $w_1x_1+w_2x_2+b+1\le 0$。

!!! warning "课件显示问题"
    课件图中 “w1x1 + w2x2 + b - 1  0” 以及 [把两个不等式合并成一个约束](#s13)–[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 橙色框中 “y(w1x1 + w2x2 + b)  1” 中间的空白是字体缺字，**应为 $\ge$**。

**为什么是这两个不等式**：SVM 要求两条虚线之间（马路上）**没有任何训练点**：

- 每个 $+1$ 点必须在右上虚线上或者更靠右上：$w_1x_1+w_2x_2+b\ge 1$，移项即 $w_1x_1+w_2x_2+b-1\ge 0$。
- 每个 $-1$ 点必须在左下虚线上或者更靠左下：$w_1x_1+w_2x_2+b\le -1$，移项即 $w_1x_1+w_2x_2+b+1\le 0$。

取等号的点就落在虚线上，正是支持向量；严格不等的点在虚线外侧。

**为什么要把标签记成 $+1/-1$ 而不是 Yes/No 或 1/0？** 因为下一页要把两个不等式合并成一个，合并时要把标签 $y$ 当作数去**乘**。$+1$ 和 $-1$ 恰好起到“保持符号/翻转符号”的作用。

!!! tip "考点"
    这一步在考试里对应“标签转换”小题：*Transform the table such that "Yes" is mapped to 1 and "No" is mapped to −1.*（2020 Final Q6(a)、2022 Final Q3(b)(i)、2026 HW2 Q5(b)(i) 都考过。）注意别和 L10 神经网络的 1/0 映射搞混：**SVM 用 $+1/-1$**。

### 把两个不等式合并成一个约束 { #s13 }

![L09 Slide 13](../assets/slides/L09/s013.jpg){ .slide loading=lazy }

两个不等式统一写成一个约束：

$$
y(w_1x_1+w_2x_2+b)\ge 1
$$

**推导（分两种情况验证）**：

- **当 $y=+1$（蓝点）**：[用标签 y 写出两类点满足的不等式](#s12) 的条件是 $w_1x_1+w_2x_2+b-1\ge 0$，即 $w_1x_1+w_2x_2+b\ge 1$。左边乘以 $y=+1$ 不改变任何东西，所以等价于 $y(w_1x_1+w_2x_2+b)\ge 1$。✓
- **当 $y=-1$（黄点）**：[用标签 y 写出两类点满足的不等式](#s12) 的条件是 $w_1x_1+w_2x_2+b+1\le 0$，即 $w_1x_1+w_2x_2+b\le -1$。不等式两边同乘 $-1$，**不等号方向翻转**，得 $-(w_1x_1+w_2x_2+b)\ge 1$。而这里 $y=-1$，所以 $-(w_1x_1+w_2x_2+b)=y(w_1x_1+w_2x_2+b)$，即 $y(w_1x_1+w_2x_2+b)\ge 1$。✓

两种情况得到同一个式子，所以**每个训练点（不论哪一类）都必须满足 $y(w_1x_1+w_2x_2+b)\ge 1$**。

**这个式子的直观含义**：$y\cdot f(\mathbf{x})$ 为正，表示点被分到了正确的一侧（标签和 $f$ 的符号相同）；$\ge 1$ 表示它不仅分对了，而且在虚线之外（离分隔线有足够的距离）。$y\cdot f(\mathbf{x})=1$ 的点恰好在虚线上，即**支持向量**。

!!! example "例子 / 手算演示：检查约束"
    沿用 [两条平行的边界线：加减 D](#s11) 的 $w_1=0.5,w_2=0.5,b=-2$：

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

### 间隔公式的推导 { #s14 }

![L09 Slide 14](../assets/slides/L09/s014.jpg){ .slide loading=lazy }

**推导**：两条虚线可以写成

- 左下虚线：$w_1x_1+w_2x_2+(b+1)=0$，常数项 $c_1=b+1$；
- 右上虚线：$w_1x_1+w_2x_2+(b-1)=0$，常数项 $c_2=b-1$。

它们的 $w_1,w_2$ 相同，是平行线。由下面的“平行线距离公式”，两线距离为 $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$，代入得

$$
\text{Margin}=\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{\lvert 2\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}
$$

注意 $b$ 被消掉了：**间隔只和 $w_1,w_2$ 有关，和 $b$ 无关**（$b$ 只负责把整组线平移，不改变它们之间的距离）。

**结论**：$\sqrt{w_1^2+w_2^2}$ 越小，间隔越大。所以“最大化间隔”就等价于“让 $\mathbf{w}$ 尽量短”，这正是 [优化问题：在约束下最大化间隔](#s15) 的出发点。

!!! note "前置知识：点到直线的距离、两条平行线的距离"
    **点到直线的距离**：点 $P=(p_1,p_2)$ 到直线 $w_1x_1+w_2x_2+c=0$ 的距离是

    $$
    d=\frac{\lvert w_1p_1+w_2p_2+c\rvert}{\sqrt{w_1^2+w_2^2}}
    $$

    **两条平行线的距离**：$w_1x_1+w_2x_2+c_1=0$ 与 $w_1x_1+w_2x_2+c_2=0$ 的距离是

    $$
    \frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}
    $$

    *推导*：在第一条线上任取一点 $P$，有 $\mathbf{w}\cdot P=-c_1$。它到第二条线的距离 $=\frac{\lvert\mathbf{w}\cdot P+c_2\rvert}{\lVert\mathbf{w}\rVert}=\frac{\lvert c_2-c_1\rvert}{\lVert\mathbf{w}\rVert}$。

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

    - 公式：$\text{Margin}=\frac{2}{\sqrt{0.5^2+0.5^2}}=\frac{2}{\sqrt{0.5}}=\frac{2}{0.7071}\approx 2.828=2\sqrt2$。
    - 直接算：左下虚线 $0.5x_1+0.5x_2-2+1=0$ 即 $x_1+x_2=2$（经过 $(1,1)$ ✓）；右上虚线 $0.5x_1+0.5x_2-2-1=0$ 即 $x_1+x_2=6$（经过 $(3,3)$ ✓）。两线距离 $=\frac{\lvert 6-2\rvert}{\sqrt{1^2+1^2}}=\frac{4}{\sqrt2}=2\sqrt2$ ✓。
    - 几何检查：两个支持向量 $(1,1)$、$(3,3)$ 的连线恰好垂直于分隔线，它们的距离 $\sqrt{2^2+2^2}=\sqrt8=2\sqrt2$ ✓。

    再举一个：若 $\mathbf{w}=(3,4)$，则 $\text{Margin}=\frac{2}{5}=0.4$；若 $\mathbf{w}=(0.3,0.4)$，则 $\text{Margin}=\frac{2}{0.5}=4$。$\mathbf{w}$ 越短，间隔越大。

!!! warning "易错点"
    - 间隔是**两条虚线之间**的距离 $\frac{2}{\lVert\mathbf{w}\rVert}$，不是分隔线到一条虚线的距离 $\frac{1}{\lVert\mathbf{w}\rVert}$。本课采用的是 $\frac{2}{\sqrt{w_1^2+w_2^2}}$。
    - 分母是 $\sqrt{w_1^2+w_2^2}$，**不含 $b$**，也不是 $w_1+w_2$。
    - 这个公式只在“虚线写成 $f=\pm 1$”的规范形式下成立（即已按 [两条平行的边界线：加减 D](#s11) 令 $D=1$）。

!!! tip "考点"
    *Derive the margin.* 英文答法：*The two margin boundaries are $w_1x_1+w_2x_2+b+1=0$ and $w_1x_1+w_2x_2+b-1=0$. They are parallel, so the distance between them is $\frac{\lvert(b+1)-(b-1)\rvert}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\sqrt{w_1^2+w_2^2}}$.*

### 优化问题：在约束下最大化间隔 { #s15 }

![L09 Slide 15](../assets/slides/L09/s015.jpg){ .slide loading=lazy }

$$
\begin{aligned}
\text{Maximize}\quad & \text{Margin}=\frac{2}{\sqrt{w_1^2+w_2^2}}\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

其中 $y$ 是该点的标签（$+1$ 或 $-1$）。

**逐项解释**：

- **要求的未知数（决策变量）**：$w_1,w_2,b$，共 3 个。
- **目标函数 (objective function)**：间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$，越大越好（来自 [间隔公式的推导](#s14)）。
- **约束 (constraints)**：每个训练点都要满足 $y(w_1x_1+w_2x_2+b)\ge 1$（来自 [把两个不等式合并成一个约束](#s13)），保证所有点都被正确分类，并且都在虚线外侧或虚线上。
- **“for each data point”**：每条记录贡献**一个**约束。数据表有多少行，就有多少个约束。

!!! warning "易错点：谁是变量，谁是常数"
    在约束 $y(w_1x_1+w_2x_2+b)\ge 1$ 里，$x_1,x_2,y$ 是**已知的数据**（每条记录代入具体数字），$w_1,w_2,b$ 才是**未知数**。例如记录 $(x_1,x_2,y)=(3,3,+1)$ 代入后得到的约束是 $3w_1+3w_2+b\ge 1$。这一点决定了 [最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 为什么说约束是“线性”的。

!!! note "前置知识：最优化问题 (optimization problem)"
    最优化问题 = **决策变量**（这里 $w_1,w_2,b$）+ **目标函数**（maximize / minimize）+ **约束条件 (subject to …)**。满足所有约束的取值叫**可行解 (feasible solution)**，其中目标最好的叫**最优解 (optimal solution)**。

!!! tip "考点：约束个数"
    2019 Final Q8(b)(ii) / 历年作业 HW2 Q10：*How many constraints are there in the form of $Y(w_1A_1+w_2A_2+b)\ge 1$ if the table contains 200 records?* 官方答案：**200**（每条记录一个约束）。变量个数则是属性个数加 1（2 个属性时是 $w_1,w_2,b$ 共 3 个）。

!!! quote "2026 课上老师补充（21 Oct）"
    **每个数据点给出一个"线性"约束**

    两个点代入约束：

    - 点 (12, 13)，$y=+1$：$(+1)(w_1\cdot 12+w_2\cdot 13+b)\ge 1\ \Rightarrow\ 12w_1+13w_2+b\ge 1$ ← "linear"
    - 点 (1, 2)，$y=-1$：$(-1)(w_1\cdot 1+w_2\cdot 2+b)\ge 1\ \Rightarrow\ -w_1-2w_2-b\ge 1$ ← "linear"

    每条记录代入后只剩 $w_1,w_2,b$ 且都是一次方 → **线性不等式**；有几条记录就有几个约束。负类连 $b$ 一起变号。

### 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L09 Slide 16](../assets/slides/L09/s016.jpg){ .slide loading=lazy }

约束完全不变，目标从 “Maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$” 改成

$$
\text{Minimize}\quad \frac{\sqrt{w_1^2+w_2^2}}{2}
$$

也就是把间隔**取倒数**，把“最大化”换成“最小化”。

**为什么可以这样改**：对正数 $M$ 来说，$\frac{1}{M}$ 随 $M$ 增大而减小（严格递减）。所以“让 $M$ 最大”和“让 $\frac{1}{M}$ 最小”选出的是**同一组** $w_1,w_2,b$。间隔 $M=\frac{2}{\sqrt{w_1^2+w_2^2}}$ 一定是正数，所以可以这样改。

为什么 $\sqrt{w_1^2+w_2^2}$ 不会是 0？如果 $w_1=w_2=0$，约束变成 $y\cdot b\ge 1$：对 $+1$ 点要 $b\ge 1$，对 $-1$ 点要 $-b\ge 1$ 即 $b\le -1$，二者矛盾。所以只要两类都有点，任何可行解都满足 $w_1^2+w_2^2>0$，取倒数没有问题。

!!! warning "易错点"
    课件这一页的目标是 $\frac{\sqrt{w_1^2+w_2^2}}{2}$，**分子带根号**，是间隔的倒数，不是 $\frac{w_1^2+w_2^2}{2}$。不过教材上常见的 $\frac{1}{2}(w_1^2+w_2^2)$ 以及下一页的 $w_1^2+w_2^2$ 都和它有相同的最优解。考试写哪一种都行，最稳妥的是照 [最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 写 $w_1^2+w_2^2$（2022 Final 和 2026 HW2 的官方答案都这样写）。

### 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L09 Slide 17](../assets/slides/L09/s017.jpg){ .slide loading=lazy }

最终形式

$$
\begin{aligned}
\text{Minimize}\quad & w_1^2+w_2^2\\
\text{Subject to}\quad & y(w_1x_1+w_2x_2+b)\ge 1\quad\text{for each data point }(x_1,x_2,y)
\end{aligned}
$$

标注：目标旁 **“Quadratic objective”**，约束旁 **“Linear constraints”** → 合起来是 **“Quadratic programming”**。

**从 [等价改写：最大化间隔 = 最小化它的倒数](#s16) 到 [最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 的改写**：设 $s=w_1^2+w_2^2\ge 0$。

$$
\text{max}\ \frac{2}{\sqrt{s}}\ \Longleftrightarrow\ \text{min}\ \frac{\sqrt{s}}{2}\ \Longleftrightarrow\ \text{min}\ \sqrt{s}\ \Longleftrightarrow\ \text{min}\ s
$$

- 第一步：取倒数（[等价改写：最大化间隔 = 最小化它的倒数](#s16)）；
- 第二步：去掉正常数因子 $\frac{1}{2}$，大小顺序不变；
- 第三步：$\sqrt{\cdot}$ 在 $s\ge 0$ 上严格递增，所以最小化 $\sqrt{s}$ 等价于最小化 $s$。

这三步都不改变最优的 $w_1,w_2,b$。

**为什么一定要改写成这个样子？（考试原题）** 原来的目标 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 是带根号的分式，是一般的非线性函数，不好直接求解。改写后：

- 目标 $w_1^2+w_2^2$ 是未知数的**二次**函数（每项次数为 2），即 quadratic objective；
- 每个约束代入数据后是 $(yx_1)w_1+(yx_2)w_2+(y)b\ge 1$，其中 $yx_1,yx_2,y$ 都是已知的数，所以是未知数的**一次（线性）**不等式，即 linear constraints；
- “二次目标 + 线性约束”正是**二次规划 (quadratic programming, QP)** 的标准形式，已经有很多成熟、高效的求解方法和软件。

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

    - "线性"= 每个变量只出现一次方、不相乘（如 $x+7y$）；"二次"= 最高是平方或两个变量相乘（如 $w_1^2+w_2^2$）；其他（根号、分式、三角函数……）都算"非线性"。
    - SVM 的最终形式"minimize $w_1^2+w_2^2$ subject to 一堆线性约束"正好落在**中间那一列**：二次目标 + 线性约束 = 二次规划。二次规划有现成的高效软件可解，考试只要求**写出**目标和约束，不要求手算求解。
    - 这也解释了为什么不能停留在 [优化问题：在约束下最大化间隔](#s15) 的 $\frac{2}{\sqrt{w_1^2+w_2^2}}$：它带根号又是分式，属于最右边一列的"非线性规划"，不好解。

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

    ??? info "这个二次规划的最优解（题目没问）"
        把第 1 和第 4 个约束相加：$(-2w_1-b)+(2w_1+4w_2+b)\ge 2$，得 $4w_2\ge 2$，即 $w_2\ge 0.5$。把第 2 和第 3 个约束相加：$4w_1\ge 2$，即 $w_1\ge 0.5$。所以任何可行解都有 $w_1^2+w_2^2\ge 0.25+0.25=0.5$。

        取 $w_1=w_2=0.5$：第 1 个约束给出 $-1-b\ge 1$，即 $b\le -2$；第 3 个约束给出 $2+1+b\ge 1$，即 $b\ge -2$。所以 $b=-2$。代回检查四个约束：$1\ge 1$、$1\ge 1$、$1\ge 1$、$1\ge 1$，全部满足（而且都取等号，四个点都是支持向量）。

        最优解 $w_1=0.5,\ w_2=0.5,\ b=-2$，分隔线 $0.5x_1+0.5x_2-2=0$ 即 $x_1+x_2=4$，间隔 $\frac{2}{\sqrt{0.5}}=2\sqrt2\approx 2.828$。新客户 (1, 0)：$0.5-2=-1.5<0$，预测 No。

    **考场标准答法（English）**：*Minimize $w_1^2+w_2^2$ subject to $-2w_1-b\ge 1$, $-2w_2-b\ge 1$, $4w_1+2w_2+b\ge 1$, $2w_1+4w_2+b\ge 1$, where $w_1$, $w_2$ and $b$ are real numbers. (Each record gives one constraint $y(w_1x_1+w_2x_2+b)\ge 1$.)*

!!! warning "易错点"
    - SVM 用 **+1 / −1**（本题 (b)），神经网络用 **1 / 0**（本题 (c)，见 L10）；同一张表两种映射，别串。
    - 负类的约束要整体乘 −1，**$b$ 也要变号**：$-2w_1-b\ge 1$，不是 $-2w_1+b\ge 1$。
    - 目标写 $w_1^2+w_2^2$ 或 $\frac{1}{2}(w_1^2+w_2^2)$ 都可以（最优解相同），但不要写成 $\frac{2}{\sqrt{w_1^2+w_2^2}}$ 再"minimize"。
    - 别漏了 "$w_1$, $w_2$ and $b$ are real numbers"，官方答案每次都写。

### ✍️ 练习 · 历年作业 HW2 Q10 · SVM 目标函数改写与约束个数 { #PHW2-Q10 }

<span class="src src-hwpast">历年作业 HW2 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[优化问题：在约束下最大化间隔](#s15)、[等价改写：最大化间隔 = 最小化它的倒数](#s16)、[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17)

!!! info "此题与历年 Final 同题"
    与历年 Final 2019 Q8(b) 同题，完整解析见 [Final 2019 Q8(b)](../papers/final-2019.md#q8b)。

    答案要点：(i) 把非线性的目标改写成二次形式，问题就变成二次规划，有很多现成的高效求解方法；(ii) 每条记录一个约束，共 **200** 个。

### 从二维推广到 n 维：超平面 (Hyperplane) { #s18 }

![L09 Slide 18](../assets/slides/L09/s018.jpg){ .slide loading=lazy }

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

!!! example "例子：3 个属性时的约束"
    记录 $(x_1,x_2,x_3,y)=(1,2,0,+1)$ 的约束：$w_1+2w_2+0\cdot w_3+b\ge 1$，即 $w_1+2w_2+b\ge 1$。

    记录 $(2,1,5,-1)$ 的约束：$-(2w_1+w_2+5w_3+b)\ge 1$，即 $-2w_1-w_2-5w_3-b\ge 1$。

    目标：minimize $w_1^2+w_2^2+w_3^2$。

!!! tip "考点"
    *What does SVM use to divide the space in n-dimensional space?* → *A hyperplane $w_1x_1+\cdots+w_nx_n+b=0$ divides the n-dimensional space into two parts.* 计算题若给出 3 个以上属性，照搬 2 维的做法，目标函数和约束都多出相应的项。

## 非线性 SVM { #sec-1-nonlinear-svm }

### 直线分不开的数据 { #s20 }

![L09 Slide 20](../assets/slides/L09/s020.jpg){ .slide loading=lazy }

两类点交错在一起，无论怎么画直线都有点被分错，这种数据叫**线性不可分 (not linearly separable)**。

**为什么这是个问题**：线性 SVM 要求每个点都满足 $y(w_1x_1+w_2x_2+b)\ge 1$，即所有点都被直线正确分开。数据线性不可分时，**不存在**满足全部约束的 $w_1,w_2,b$，[最小化 w1²+w2²：二次规划 (Quadratic Programming)](#s17) 的二次规划无解。所以需要非线性 SVM。

!!! tip "考点"
    *When does the linear SVM fail?* → *When the data is not linearly separable, there is no line (hyperplane) such that $y(w_1x_1+w_2x_2+b)\ge 1$ for all data points, so the quadratic programming has no feasible solution.*

### 非线性 SVM 的两步法 { #s21 }

![L09 Slide 21](../assets/slides/L09/s021.jpg){ .slide loading=lazy }

非线性 SVM 分两步 (Two Steps)：

- **Step 1**：用一个“非线性 (nonlinear)”映射，把数据变换到**更高维**的空间 (Transform the data into a higher dimensional space using a "nonlinear" mapping)。
- **Step 2**：在这个高维空间里使用**线性 SVM** (Use the Linear Support Vector Machine in this high-dimensional space)。

**为什么这样可行**：在原来的低维空间里两类点交错在一起，但如果给每个点**增加新的坐标**（由原坐标经过非线性计算得到，例如平方、乘积），点在新空间里会被“拉开”，可能就能用一个超平面分开了。在高维空间里，Step 2 就是前面学过的整套方法（标签 $\pm 1$、约束 $y(\cdots)\ge 1$、最小化 $\sum w_i^2$ 的二次规划），一点都不用改。高维空间中的“平的”超平面映射回原空间后，就是一条**弯曲的**边界（例如圆、抛物线），所以叫非线性 SVM。

!!! note "前置知识：映射（函数）φ 与特征空间"
    **映射 (mapping)** 就是一个函数 $\varphi$，把每个原始点变成一个新点，例如 $\varphi(x)=(x,x^2)$ 把一个 1 维的数变成一个 2 维点：$\varphi(3)=(3,9)$，$\varphi(-1)=(-1,1)$。新点所在的空间常叫**特征空间 (feature space)**。之所以要“非线性”的映射，是因为线性映射（只做加法和数乘）不会改变“能否用直线分开”这件事。

!!! example "例子 / 手算演示：1 维数据映射到 2 维"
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

!!! tip "考点"
    *How does a non-linear SVM work?* 英文标准答法（课件原文）：*Step 1: Transform the data into a higher dimensional space using a nonlinear mapping. Step 2: Use the linear support vector machine in this high-dimensional space.* 可以补一句：*A linear hyperplane in the high-dimensional space corresponds to a non-linear decision boundary in the original space.*

## 本章知识点速查 { #summary }

**核心公式**

| 内容 | 公式 / 结论 |
|---|---|
| 分隔线（2 维） | $w_1x_1+w_2x_2+b=0$ |
| 分类规则 | $w_1x_1+w_2x_2+b>0$ 判为 $+1$，$<0$ 判为 $-1$ |
| 两条边界虚线 | $w_1x_1+w_2x_2+b=\pm D$，缩放后为 $\pm 1$ |
| 两类各自的条件 | $+1$：$w_1x_1+w_2x_2+b-1\ge 0$；$-1$：$w_1x_1+w_2x_2+b+1\le 0$ |
| 统一约束 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个 |
| 支持向量 | 满足 $y(w_1x_1+w_2x_2+b)=1$ 的点（落在虚线上） |
| 间隔 | $\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$（与 $b$ 无关） |
| 原始优化问题 | maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$ s.t. 统一约束 |
| 等价改写 1 | minimize $\frac{\sqrt{w_1^2+w_2^2}}{2}$ s.t. 统一约束 |
| 等价改写 2（QP） | minimize $w_1^2+w_2^2$ s.t. 统一约束 |
| n 维推广 | $\sum_{i=1}^{n}w_ix_i+b=0$；minimize $\sum_{i=1}^{n}w_i^2$ |
| 平行线距离 | $\frac{\lvert c_1-c_2\rvert}{\sqrt{w_1^2+w_2^2}}$ |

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

- 负类约束要整体乘 $-1$：$-x_1w_1-x_2w_2-b\ge 1$，**$b$ 也要变号**。
- 间隔是 $\frac{2}{\lVert\mathbf{w}\rVert}$ 不是 $\frac{1}{\lVert\mathbf{w}\rVert}$；分母不含 $b$。
- SVM 标签用 $+1/-1$，不是 $1/0$（$1/0$ 是 L10 中阈值激活函数用的）。
- 约束在 $w_1,w_2,b$ 上是线性的（$x_1,x_2,y$ 是已知数据），目标是二次的 → 二次规划，不是线性规划。
- 约束个数等于记录条数（200 条记录 → 200 个约束），不要漏写任何一条记录。
- 线性 SVM 要求数据线性可分，否则二次规划无可行解，需要非线性 SVM。
