# L08 · 支持向量机 (SVM)

!!! abstract "历年 Final 考到本章"
    [2019 Q8(b)](../papers/final-2019.md#q8b) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(b)](../papers/final-2020.md#q6b) · [2022 Q3(b)](../papers/final-2022.md#q3b)

## SVM 概览 { #sec-1-svm-overview }

### SVM 的优点 { #s5 }

![L08 Slide 5](../assets/slides/L08/s005.jpg){ .slide loading=lazy }

## 线性 SVM：分隔线、支持向量与间隔 { #sec-1-linear-svm-boundary }

### 用一条直线把两类点分开 { #s6 }

![L08 Slide 6](../assets/slides/L08/s006.jpg){ .slide loading=lazy }

### 能分开两类点的直线有无数条 { #s7 }
<span id="s8"></span><span id="s9"></span>

![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 7–9 页原图（逐步展示）"
    ![L08 Slide 7](../assets/slides/L08/s007.jpg){ .slide loading=lazy }
    ![L08 Slide 8](../assets/slides/L08/s008.jpg){ .slide loading=lazy }
    ![L08 Slide 9](../assets/slides/L08/s009.jpg){ .slide loading=lazy }

### 支持向量 (Support Vector) 与间隔 (Margin) { #s10 }

![L08 Slide 10](../assets/slides/L08/s010.jpg){ .slide loading=lazy }

### 两条平行的边界线：加减 D { #s11 }

![L08 Slide 11](../assets/slides/L08/s011.jpg){ .slide loading=lazy }

## 线性 SVM：约束条件与二次规划 { #sec-1-linear-svm-optimization }

### 用标签 y 写出两类点满足的不等式 { #s12 }

![L08 Slide 12](../assets/slides/L08/s012.jpg){ .slide loading=lazy }

### 把两个不等式合并成一个约束 { #s13 }

![L08 Slide 13](../assets/slides/L08/s013.jpg){ .slide loading=lazy }

### 间隔公式的推导 { #s14 }

![L08 Slide 14](../assets/slides/L08/s014.jpg){ .slide loading=lazy }

### 优化问题：在约束下最大化间隔 { #s15 }

![L08 Slide 15](../assets/slides/L08/s015.jpg){ .slide loading=lazy }

### 等价改写：最大化间隔 = 最小化它的倒数 { #s16 }

![L08 Slide 16](../assets/slides/L08/s016.jpg){ .slide loading=lazy }

### 最小化 w1²+w2²：二次规划 (Quadratic Programming) { #s17 }

![L08 Slide 17](../assets/slides/L08/s017.jpg){ .slide loading=lazy }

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
    **(b)(i) 官方答案**

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | -1 |
    | 0 | 2 | -1 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    **(b)(ii) 官方答案**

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

## 非线性 SVM { #sec-1-nonlinear-svm }

### 直线分不开的数据 { #s20 }

![L08 Slide 20](../assets/slides/L08/s020.jpg){ .slide loading=lazy }

### 非线性 SVM 的两步法 { #s21 }

![L08 Slide 21](../assets/slides/L08/s021.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 内容 | 公式 / 结论 |
|---|---|
| 分类 | $w_1x_1+w_2x_2+b>0$ 判 $+1$，$<0$ 判 $-1$ |
| 约束 / 支持向量 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个，取等号为支持向量 |
| 间隔 | $\frac{2}{\lVert\mathbf{w}\rVert}$（虚线 $\pm1$） |
| QP 形式 | minimize $w_1^2+w_2^2$（原为 maximize $\frac{2}{\sqrt{w_1^2+w_2^2}}$），n 维 $\sum w_i^2$ |
| 写 QP | 标签 $\pm1$，负类 $-x_1w_1-x_2w_2-b\ge 1$，注明 real numbers |
| 非线性 SVM | 非线性映射到高维 → 高维中用线性 SVM |
