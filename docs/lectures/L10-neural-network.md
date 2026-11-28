# L10 · 神经网络 (Neural Network)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(a)](../papers/final-2019.md#q3a) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(c)](../papers/final-2020.md#q6c) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 本章导学 { #intro }

**本章解决什么问题**：用神经网络做分类。单个神经元 = Front（加权和 $\text{net}=w_1x_1+w_2x_2+b$）+ Back（激活函数 $y=f(\text{net})$）；**学习**就是用误差 $d-y$ 反复修改权重 $w_i$ 和偏置 $b$。单个神经元只能解决线性可分问题，多层感知机 (MLP) 能解决非线性可分问题。

**考试必考：单个神经元训练手算**

| 来源 | 激活函数 | 学习率 $\alpha$ | 初值 $w_1,w_2,b$ | 实例个数 |
|---|---|---|---|---|
| [2019 Final](../papers/final-2019.md) Q3(a) | Sigmoid | 0.5 | 都是 0.1 | 5 |
| [2020 Final](../papers/final-2020.md) Q6(c) | tanh（标签映射成 1/−1） | 0.5 | 都是 0.1 | 6 |
| 2026 HW2 Q5(c) | 阈值函数 | 0.6 | 都是 0.3 | 5 |
| 历年课堂练习 EX06 | 阈值函数（学 AND） | 0.5 | 都是 0.1 | 5 |

套路：Yes/No 映射成 1/0（或 1/−1）→ 按给定顺序逐个实例前向算 $y$、再更新 → 写出每个实例后的 $w_1,w_2,b$（4 位小数）。OR 例子的逐步手算是标准模板。另：2020 Final Q6(d)、2022 Final Q3(a) 问"传统神经网络相对 RNN 的缺点"（假设训练记录相互独立，见 [L11](L11-rnn.md)）；MLP 部分考概念。

!!! warning "易错点：本课程的学习规则是简化版"
    更新式 $w_i\leftarrow w_i+\alpha(d-y)x_i$ **没有乘激活函数的导数**。不管用 Sigmoid、tanh 还是阈值函数都直接套（2019 Final 参考解答也是这样），**不要**乘 $y(1-y)$。

## 神经网络的概念与优点 { #sec-1-nn-concepts }

### 神经网络的定义与别名 { #s3 }

![L10 Slide 3](../assets/slides/L10/s003.jpg){ .slide loading=lazy }

- **定义**：神经网络是"由大量**简单**且**高度互连**的处理单元 (processing elements) 构成的计算系统"。
- **别名**（指同一类东西）：Connectionist Models（联结主义模型）、Parallel Distributed Processing models (PDP)、Artificial Neural Networks (ANN)、Computational Neural Networks、Neurocomputers。

!!! tip "考点"
    *A neural network is a computing system made up of simple and highly interconnected processing elements (called neurons).*

### 受大脑启发：神经元与突触权重 { #s4 }

![L10 Slide 4](../assets/slides/L10/s004.jpg){ .slide loading=lazy }

1. 受**大脑处理信息的方式**启发，与传统计算机不同。
2. 信息处理发生在大量**相同而简单**的处理单元 **neurons** 上，也叫 **units / cells / nodes**。
3. 神经元之间的连接强度叫**突触权重 (synaptic weights)**，**知识就存放在权重里**；训练 = 把权重调到合适的值。

!!! tip "考点"
    *Information processing occurs at many identical and simple processing elements called neurons (units, cells or nodes). Interneuron connection strengths known as synaptic weights are used to store the knowledge.*

!!! quote "2026 课上老师补充（23 Oct）"
    大脑 ↔ 神经网络：神经元 (neuron / cell) ↔ 节点 (node)；神经元之间的连接 ↔ 边；连接处化学物质的多少 ↔ 权重 (weight)。学习就是不断调整权重。

### 神经网络的优点：并行处理、容错 { #s5 }

![L10 Slide 5](../assets/slides/L10/s005.jpg){ .slide loading=lazy }

1. **Parallel Processing（并行处理）**：每个神经元独立工作，同层神经元可同时计算。
2. **Fault tolerance（容错性）**：少数神经元坏了，系统仍能工作，性能只略有下降（知识分布式存放在大量权重里）。

!!! tip "考点"
    "List two advantages of neural network" 的标准答法：

    - *Parallel processing – each neuron operates individually.*
    - *Fault tolerance – if a small number of neurons break down, the whole system is still able to operate with slight degradation in performance.*

## 单个神经元：结构与 net 值 { #sec-1-single-neuron }

### 用神经网络实现 OR 函数：从"黑盒"到单个神经元 { #s6 }
<span id="s7"></span>

![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L10 Slide 6](../assets/slides/L10/s006.jpg){ .slide loading=lazy }
    ![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

目标：用神经网络实现 OR 函数。真值表看成只有 4 条记录的训练集：$(x_1,x_2)$ 是输入属性，最后一列是目标属性。对 OR 这么简单的函数，**一个神经元就够了**。

| $x_1$ | $x_2$ | AND | OR | XOR |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

AND：两个都是 1 才输出 1；OR：至少一个是 1 就输出 1；XOR：两个**不同**时输出 1（单个神经元学不会，见 [局限：只能解决线性可分问题](#s28)）。

### 把神经元拆成 Front 和 Back 两部分 { #s8 }

![L10 Slide 8](../assets/slides/L10/s008.jpg){ .slide loading=lazy }

一个神经元做两件事：**Front** 由输入算出中间值 **net**（加权和），**Back** 由 net 经激活函数算出输出 $y$。

$$
(x_1,x_2)\ \xrightarrow{\text{Front}}\ \text{net}\ \xrightarrow{\text{Back}}\ y
$$

### Front：加权和 net = w1x1 + w2x2 + b { #s9 }

![L10 Slide 9](../assets/slides/L10/s009.jpg){ .slide loading=lazy }

$$
\text{net}=w_1x_1+w_2x_2+b
$$

$w_i$ 是 **weight（权重）**，$b$ 是 **bias（偏置）**；$w_1,w_2,b$ 就是神经元要**学习的变量**。可把 $b$ 看成"永远等于 1 的输入 $x_0=1$"的权重：$\text{net}=w_0\cdot 1+w_1x_1+w_2x_2$，其中 $w_0=b$（所以 $b$ 的更新式里没有 $x$）。$n$ 个输入时：

$$
\text{net}=\mathbf{w}\cdot\mathbf{x}+b=\sum_{i=1}^{n}w_ix_i+b
$$

### Back：激活函数 (Activation Function) { #s10 }

![L10 Slide 10](../assets/slides/L10/s010.jpg){ .slide loading=lazy }

**Activation function（激活函数）**：$y=f(\text{net})$，可以是

- **Linear function**：$y=\text{net}$，或者 $y=a\cdot\text{net}$（$a$ 是一个常数斜率）；
- **Non-linear function**：见下一节。

**为什么需要非线性激活函数**：① 把 net 变成想要的输出形式（Sigmoid 压到 0～1，阈值函数直接变 0/1）；② 每层都只用线性函数时，多层叠起来还是线性的：

$$
y=w_2(w_1x+b_1)+b_2=(w_2w_1)\,x+(w_2b_1+b_2)
$$

必须在中间加入非线性函数（如 ReLU），多层网络才能表示更复杂的函数。

## 激活函数 { #sec-1-activation-functions }

### 激活函数一览 { #s11 }

![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }

1. Threshold function / Step Function / Hard Limiter（阈值函数 / 阶跃函数 / 硬限幅器，三个名字指同一个函数）
2. Linear Function（线性函数，也叫 Identity Function 恒等函数）
3. Rectifier Function / Rectified Linear Unit（整流函数 / 整流线性单元，ReLU）
4. Sigmoid Function（S 型函数）
5. tanh Function（双曲正切函数）

注：课件标题写 "Non-linear functions"，但 Linear Function 本身是**线性**的；问 "non-linear activation function" 时线性/恒等函数**不算**。

**五种激活函数对比**

| 激活函数 | 公式 | 输出范围 | net = 0 时 $y$ | 课程里在哪用 |
|---|---|---|---|---|
| 阈值 / 阶跃 | $y=1$（若 $\text{net}\ge 0$），否则 $y=0$ | 只有 0 或 1 | 1 | 课堂练习 EX06、2026 HW2 |
| 线性 / 恒等 | $y=\text{net}$（变体 $y=a\cdot\text{net}$） | $(-\infty,+\infty)$ | 0 | — |
| ReLU | $y=\max(0,\text{net})$ | $[0,+\infty)$ | 0 | MLP 隐藏层（第 30–32 页） |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | 0.5 | OR 例子（第 17–25 页）、MLP 输出层、2019 Final |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | 0 | 2020 Final |

**在几个 net 值上的取值（保留 4 位小数）**

| net | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| 阈值 | 0 | 0 | 1 | 1 | 1 |
| 线性 | −2 | −1 | 0 | 1 | 2 |
| ReLU | 0 | 0 | 0 | 1 | 2 |
| Sigmoid | 0.1192 | 0.2689 | 0.5000 | 0.7311 | 0.8808 |
| tanh | −0.9640 | −0.7616 | 0.0000 | 0.7616 | 0.9640 |

### 阈值函数 / 阶跃函数 / 硬限幅器 { #s12 }

![L10 Slide 12](../assets/slides/L10/s012.jpg){ .slide loading=lazy }

$$
y=\begin{cases}1 & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

形状像一级台阶 (step function)；输出硬性限制在 0 或 1 (hard limiter)，直接就是类标签，适合二分类。例：net = −0.0001 → 0；net = 0 → **1**；net = 0.3 → 1。

!!! warning "易错点：net 恰好等于 0"
    $\text{net}=0$ 时输出 **1**，不是 0。EX06、2026 HW2 这类训练题经常出现 net 恰好为 0，判错一次，后面所有权重都会跟着错。

### 线性函数（恒等函数） { #s13 }

![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }

$y=\text{net}$：过原点、斜率为 1 的直线，输出原样等于输入 (identity function)。变体：斜率不同的直线 $y=a\cdot\text{net}$。输出范围是全体实数；单独使用时神经元就是线性模型 $y=w_1x_1+w_2x_2+b$，常用在回归问题的输出层。

### ReLU：整流线性单元 { #s14 }

![L10 Slide 14](../assets/slides/L10/s014.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

即 $y=\max(0,\text{net})$。例：$\operatorname{ReLU}(-3)=\max(0,-3)=0$，$\operatorname{ReLU}(0)=0$，$\operatorname{ReLU}(2.5)=2.5$。

- **非线性**（原点处有折点），能让多层网络表达复杂函数；计算极简单；正半轴导数恒为 1，不像 Sigmoid 两端"饱和"，深层网络更容易训练。
- 课件 MLP 的**隐藏层**用 ReLU（"Rectifier function"）。

### Sigmoid 函数 { #s15 }

![L10 Slide 15](../assets/slides/L10/s015.jpg){ .slide loading=lazy }

$$
y=\frac{1}{1+e^{-\text{net}}}
$$

$e$ 是欧拉数（约 2.718）。S 形曲线：

- $\text{net}\to+\infty$：$e^{-\text{net}}\to 0$，所以 $y\to\frac{1}{1+0}=1$；
- $\text{net}\to-\infty$：$e^{-\text{net}}\to+\infty$，所以 $y\to 0$；
- $\text{net}=0$：$e^{0}=1$，所以 $y=\frac{1}{1+1}=0.5$；
- 分母 $1+e^{-\text{net}}$ 永远大于 1，所以 $0<y<1$，**取不到** 0 和 1；
- 对称性：$\sigma(-z)=\frac{1}{1+e^{z}}=\frac{e^{-z}}{e^{-z}+1}=1-\frac{1}{1+e^{-z}}=1-\sigma(z)$。例如 $\sigma(-1)=1-0.7311=0.2689$。

输出可理解为"属于类别 1 的程度/概率"，标签用 1/0 编码，以 0.5 为界判类。

**计算器用法**：按 `e^x`，输入 $-\text{net}$，得到 $e^{-\text{net}}$，加 1，再取倒数。例：$\text{net}=1$ 时，$e^{-1}=0.367879$，$1+0.367879=1.367879$，$y=1/1.367879=0.731059\approx 0.7311$。

!!! warning "易错点：不要拿 2.718 去算"
    用计算器的 `e^x` 键（精确 $e$）：$\sigma(1)$ 精确得 0.731059，约等于 **0.7311**；用 2.718 算得 $2.718/3.718=0.731038$，约等于 0.7310，第 4 位就差了。

!!! tip "考点"
    2019 Final Q3(a) 用 Sigmoid：要能由 net 算出 $y$（4 位小数），知道值域 (0, 1)、$\sigma(0)=0.5$。

### tanh 函数（双曲正切） { #s16 }

![L10 Slide 16](../assets/slides/L10/s016.jpg){ .slide loading=lazy }

$$
y=\frac{e^{2\,\text{net}}-1}{e^{2\,\text{net}}+1}
$$

Hyperbolic tangent（双曲正切）。S 形曲线，**穿过原点**，渐近线为 $\pm1$。常见定义 $\tanh(z)=\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}$，分子分母同乘 $e^{z}$ 即得课件写法：

$$
\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}=\frac{e^{2z}-1}{e^{2z}+1}
$$

- $\text{net}=0$：$y=\frac{1-1}{1+1}=0$；$\text{net}\to+\infty$ 时 $y\to 1$；$\text{net}\to-\infty$ 时 $y\to\frac{0-1}{0+1}=-1$。值域 $(-1,1)$，$\tanh(-z)=-\tanh(z)$。
- 和 Sigmoid 的关系：$\tanh(z)=2\sigma(2z)-1$。
- 计算器可用 `hyp` → `tanh` 键直接验算。

!!! example "手算演示"
    - $\text{net}=0.5$：$e^{2\times0.5}=e^{1}=2.718282$，$y=\frac{2.718282-1}{2.718282+1}=\frac{1.718282}{3.718282}=0.462117\approx 0.4621$。
    - $\text{net}=1$：$e^{2}=7.389056$，$y=\frac{6.389056}{8.389056}=0.761594\approx 0.7616$。
    - $\text{net}=-1$：由对称性，$y=-0.7616$。

**什么时候用 tanh**：标签编码成 **1 / −1** 时（2020 Final Q6：Yes/No → 1/−1，再用 tanh 训练单个神经元）。

!!! warning "易错点"
    - 指数是 $2\,\text{net}$，不是 $\text{net}$。
    - net 很大时 $y$ 非常接近 $\pm1$（饱和），$d-y$ 可能接近 0 或 $\pm2$，权重被大幅更新，这在 2020 Final 里是正常现象，不是算错。

## 单个神经元的学习：OR 例子 { #sec-1-learning-or-example }

### 选定 Sigmoid 激活函数的 OR 神经元 { #s17 }

![L10 Slide 17](../assets/slides/L10/s017.jpg){ .slide loading=lazy }

完整神经元：Front $\text{net}=w_1x_1+w_2x_2+b$，Back 选 Sigmoid $y=\frac{1}{1+e^{-\text{net}}}$。$x_1,x_2$ 由数据给定，**要学的只有 $w_1,w_2,b$**：使 4 个输入的输出 $y$ 尽量接近 OR 表。

### 学习规则 (Learning) { #s18 }

![L10 Slide 18](../assets/slides/L10/s018.jpg){ .slide loading=lazy }

设 $\alpha$ 为**学习率 (learning rate)**（如 0.8、0.5），学习规则：

$$
w_i\leftarrow w_i+\alpha(d-y)\,x_i
$$

$$
b\leftarrow b+\alpha(d-y)
$$

$d$ 是**期望输出 (desired output)**（训练表里的标签），$y$ 是神经网络**实际算出来的输出**。"←" 表示用右边的新值覆盖旧值；每处理一个数据点就把 $w_1,w_2,b$ 各更新一次，然后**用新值**处理下一个数据点。

**为什么合理**：输出偏小（$d-y$ 为正）→ $w_i$、$b$ 增大 → net 变大 → $y$ 变大；输出偏大则反之；$d=y$ 时不变。乘 $x_i$：$x_i=0$ 时该输入对 net 无贡献，$w_i$ 不变。$b$ 是常数输入 $x_0=1$ 的权重，所以不乘 $x$。

**计算技巧**：先算公共因子 $\alpha(d-y)$，然后 $w_1$ 加上它乘 $x_1$，$w_2$ 加上它乘 $x_2$，$b$ 直接加上它。

!!! tip "考点（英文标准表述）"
    *Let α be the learning rate. For each training record, we first compute the output y (input forward propagation), and then update the weights and the bias (error backward propagation) by*

    $$
    w_i\leftarrow w_i+\alpha(d-y)x_i,\qquad b\leftarrow b+\alpha(d-y)
    $$

    *where d is the desired output and y is the output of the neural network.*

!!! warning "易错点"
    - 是 $d-y$（期望减实际），**不是** $y-d$，写反了所有更新方向都会反。
    - $b$ 的更新**不乘** $x$。
    - 用来算 $y$ 的是**更新前**的 $w_1,w_2,b$；更新完再处理下一条记录。
    - 标准梯度下降用 Sigmoid 时应为 $w_i\leftarrow w_i+\alpha(d-y)\,y(1-y)\,x_i$；本课程**省略**导数因子，考试照课件算。

### 训练前的准备：目标列改记为 d { #s19 }

![L10 Slide 19](../assets/slides/L10/s019.jpg){ .slide loading=lazy }

OR 表最后一列改记为 **$d$**（期望输出），$y$ 专指神经网络**算出来的输出**。例子设定：学习率 $\alpha=0.8$，初值 $b=w_1=w_2=1$，按 (0,0) → (0,1) → (1,0) → (1,1) 的顺序逐个处理。每个数据点两步：

- **Step 1 输入前向传播 (Input Forward Propagation)**：用当前的 $w_1,w_2,b$ 算 net 和 $y$；
- **Step 2 误差反向传播 (Error Backward Propagation)**：用 $d-y$ 按学习规则更新 $w_1,w_2,b$。

### 第 1 个数据点 (0, 0)，d = 0 { #s20 }

![L10 Slide 20](../assets/slides/L10/s020.jpg){ .slide loading=lazy }

**Step 1（前向）**：

$$
\begin{aligned}
\text{net}&=w_1x_1+w_2x_2+b=1\times0+1\times0+1=1\\
e^{-\text{net}}&=e^{-1}=0.367879\\
y&=\frac{1}{1+0.367879}=\frac{1}{1.367879}=0.731059\approx 0.7311
\end{aligned}
$$

**Step 2（反向）**：先算公共因子 $\alpha(d-y)=0.8\times(0-0.7311)=0.8\times(-0.7311)=-0.58488$。

$$
\begin{aligned}
w_1&=w_1+\alpha(d-y)x_1=1+0.8\times(0-0.7311)\times0=1\\
w_2&=w_2+\alpha(d-y)x_2=1+0.8\times(0-0.7311)\times0=1\\
b&=b+\alpha(d-y)=1+0.8\times(0-0.7311)=1-0.58488=0.41512\approx 0.4151
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.4151,1,1)$。$x_1=x_2=0$，两个权重不变，只有 $b$ 下降。

### 第 2 个数据点 (0, 1)，d = 1 { #s21 }

![L10 Slide 21](../assets/slides/L10/s021.jpg){ .slide loading=lazy }

数据点 $(0,1,1)$，当前 $b=0.4151$、$w_1=1$、$w_2=1$。

**Step 1**：

$$
\begin{aligned}
\text{net}&=1\times0+1\times1+0.4151=1.4151\\
e^{-1.4151}&=0.242901\\
y&=\frac{1}{1.242901}=0.804569\approx 0.8046
\end{aligned}
$$

**Step 2**：$d-y=1-0.8046=0.1954$，$\alpha(d-y)=0.8\times0.1954=0.15632$。

$$
\begin{aligned}
w_1&=1+0.8\times(1-0.8046)\times0=1\\
w_2&=1+0.8\times(1-0.8046)\times1=1+0.15632=1.15632\approx 1.1563\\
b&=0.4151+0.8\times(1-0.8046)=0.4151+0.15632=0.57142\approx 0.5714
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.5714,1,1.1563)$。$x_1=0$，所以 $w_1$ 不变。

### 第 3 个数据点 (1, 0)，d = 1 { #s22 }

![L10 Slide 22](../assets/slides/L10/s022.jpg){ .slide loading=lazy }

数据点 $(1,0,1)$，当前 $b=0.5714$、$w_1=1$、$w_2=1.1563$。

**Step 1**：

$$
\begin{aligned}
\text{net}&=1\times1+1.1563\times0+0.5714=1.5714\\
e^{-1.5714}&=0.207754\\
y&=\frac{1}{1.207754}=0.827983\approx 0.8280
\end{aligned}
$$

**Step 2**：$d-y=1-0.8280=0.1720$，$\alpha(d-y)=0.8\times0.1720=0.1376$。

$$
\begin{aligned}
w_1&=1+0.8\times(1-0.8280)\times1=1+0.1376=1.1376\\
w_2&=1.1563+0.8\times(1-0.8280)\times0=1.1563\\
b&=0.5714+0.8\times(1-0.8280)=0.5714+0.1376=0.7090
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.7090,1.1376,1.1563)$。

### 第 4 个数据点 (1, 1)，d = 1 { #s23 }

![L10 Slide 23](../assets/slides/L10/s023.jpg){ .slide loading=lazy }

数据点 $(1,1,1)$，当前 $b=0.7090$、$w_1=1.1376$、$w_2=1.1563$。

**Step 1**：

$$
\begin{aligned}
\text{net}&=1.1376\times1+1.1563\times1+0.7090=3.0029\\
e^{-3.0029}&=0.049643\\
y&=\frac{1}{1.049643}=0.952705\approx 0.9527
\end{aligned}
$$

**Step 2**：$d-y=1-0.9527=0.0473$，$\alpha(d-y)=0.8\times0.0473=0.03784$。

$$
\begin{aligned}
w_1&=1.1376+0.8\times(1-0.9527)\times1=1.1376+0.03784=1.17544\approx 1.1754\\
w_2&=1.1563+0.8\times(1-0.9527)\times1=1.1563+0.03784=1.19414\approx 1.1941\\
b&=0.7090+0.8\times(1-0.9527)=0.7090+0.03784=0.74684\approx 0.7468
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.7468,1.1754,1.1941)$。误差越小，更新越小。

!!! abstract "第 1 个 epoch 全过程（α = 0.8，数值保留 4 位小数）"
    | 步 | 课件页 | $(x_1,x_2)$ | $d$ | 更新前 $(b,w_1,w_2)$ | net | $y$ | $d-y$ | $\alpha(d-y)$ | 更新后 $(b,w_1,w_2)$ |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | 20 | (0, 0) | 0 | (1, 1, 1) | 1 | 0.7311 | −0.7311 | −0.5849 | (0.4151, 1, 1) |
    | 2 | 21 | (0, 1) | 1 | (0.4151, 1, 1) | 1.4151 | 0.8046 | 0.1954 | 0.1563 | (0.5714, 1, 1.1563) |
    | 3 | 22 | (1, 0) | 1 | (0.5714, 1, 1.1563) | 1.5714 | 0.8280 | 0.1720 | 0.1376 | (0.7090, 1.1376, 1.1563) |
    | 4 | 23 | (1, 1) | 1 | (0.7090, 1.1376, 1.1563) | 3.0029 | 0.9527 | 0.0473 | 0.0378 | (0.7468, 1.1754, 1.1941) |

    **四舍五入**：每一步都先把 $y$、新权重四舍五入到 4 位小数，再用这个 4 位数往下算（2019 Final 参考解答也这样做，能与官方答案逐位对上）；全程不四舍五入，第 4 位小数可能差 1。

### 一个 epoch 的概念 { #s24 }

![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

把数据集里**所有**数据点（这里是 4 个）都处理过一遍 = **一个 epoch**；之后用**更新过的** $w_1$、$w_2$、$b$ 从头再处理，即第 2 个、第 3 个 epoch……

!!! tip "考点"
    *When we have processed all data points in the whole dataset (e.g., 4 data points), we say that we have processed the dataset in one epoch.*

    区分"处理一个数据点"（一次更新）和"一个 epoch"（每个点各处理一次）。

### 第 2 个 epoch 的第 1 个数据点 (0, 0) { #s25 }

![L10 Slide 25](../assets/slides/L10/s025.jpg){ .slide loading=lazy }

第 2 个 epoch 回到 $(0,0,0)$，当前 $b=0.7468$、$w_1=1.1754$、$w_2=1.1941$。重复上述过程，直到满足停止条件 (stopping condition)。

**Step 1**：

$$
\begin{aligned}
\text{net}&=1.1754\times0+1.1941\times0+0.7468=0.7468\\
e^{-0.7468}&=0.473881\\
y&=\frac{1}{1.473881}=0.678481\approx 0.6785
\end{aligned}
$$

**Step 2**：$d-y=0-0.6785=-0.6785$，$\alpha(d-y)=0.8\times(-0.6785)=-0.5428$。

$$
\begin{aligned}
w_1&=1.1754+0.8\times(0-0.6785)\times0=1.1754\\
w_2&=1.1941+0.8\times(0-0.6785)\times0=1.1941\\
b&=0.7468+0.8\times(0-0.6785)=0.7468-0.5428=0.2040
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.2040,1.1754,1.1941)$。同样输入 (0,0)：第 1 个 epoch 输出 0.7311，现在输出 0.6785，更接近 0，网络确实在学习。

### 停止条件 (Stopping Condition) { #s26 }

![L10 Slide 26](../assets/slides/L10/s026.jpg){ .slide loading=lazy }

停止条件例如：**epoch 数等于 100**（The no. of epochs is equal to 100）。学习规则本身不会停（用 Sigmoid 时 $y$ 永远不会恰好等于 0 或 1），必须人为规定。其他常见停止条件：总误差（如 $\sum(d-y)^2$）小于阈值；一个 epoch 中参数变化量都很小；所有训练记录都已正确分类。

### ✍️ 练习 · 2026 课堂练习 Ex.6 Q1 · 单个神经元学习 AND（阈值函数，α = 0.5） { #EX26-28Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.6 Q1（28 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Front：加权和 net = w1x1 + w2x2 + b](#s9)、[阈值函数 / 阶跃函数 / 硬限幅器](#s12)、[学习规则 (Learning)](#s18)、[第 1 个数据点 (0, 0)，d = 0](#s20)、[一个 epoch 的概念](#s24)

!!! question "题目（原文）"
    **Q1 Neural Network**

    The following shows the AND function where $x_1$ and $x_2$ are two inputs and y is the output.

    | x1 | x2 | y |
    |---|---|---|
    | 0 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 0 | 0 |
    | 1 | 1 | 1 |

    Consider a neural network containing a single neuron.

    ```text
     input              output
      x1 --w1--\
                 ( Neuron ) ----> y
      x2 --w2--/
    ```

    Initially, we set the values of $w_1$, $w_2$ and b to be 0.1 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.5.

    Suppose we adopt the threshold function as an activation function.

    Please try to train the neural network with five instances by the following inputs in the given sequence.

    1. $(x_1, x_2)$ = (0, 0)
    2. $(x_1, x_2)$ = (0, 1)
    3. $(x_1, x_2)$ = (1, 0)
    4. $(x_1, x_2)$ = (1, 1)
    5. $(x_1, x_2)$ = (0, 0)

    What are the final values of $w_1$, $w_2$ and b after these five instances are processed?

??? success "分步解析与答案"
    **思路**：每处理一个实例做两步。

    1. **前向**：$\text{net}=w_1x_1+w_2x_2+b$（[Front：加权和 net = w1x1 + w2x2 + b](#s9)），阈值函数 $y=1$ 若 $\text{net}\ge 0$，否则 $y=0$（[阈值函数 / 阶跃函数 / 硬限幅器](#s12)）；
    2. **更新**：$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$（[学习规则 (Learning)](#s18)），$d$ 是 AND 表里的期望输出。

    先算公共因子 $\alpha(d-y)$：答对时是 0（什么都不变），$d=0$ 却输出 1 时是 $-0.5$，$d=1$ 却输出 0 时是 $+0.5$。

    **实例 1**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=0.1,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=0\times 0.1+0\times 0.1+0.1=0.1\ \ge 0\ \Rightarrow\ y=1\quad(\text{Incorrect!})
    $$

    $$
    \begin{aligned}
    w_1&=0.1+0.5\times(0-1)\times 0=0.1\\
    w_2&=0.1+0.5\times(0-1)\times 0=0.1\\
    b&=0.1+0.5\times(0-1)=-0.4
    \end{aligned}
    $$

    **实例 2**：$(0,1,0)$，当前 $b=-0.4,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=0\times 0.1+1\times 0.1-0.4=-0.3<0\ \Rightarrow\ y=0\quad(\text{Correct!})
    $$

    $d-y=0$，参数不变：$w_1=0.1,\ w_2=0.1,\ b=-0.4$。

    **实例 3**：$(1,0,0)$，当前 $b=-0.4,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=1\times 0.1+0\times 0.1-0.4=-0.3<0\ \Rightarrow\ y=0\quad(\text{Correct!})
    $$

    参数不变：$w_1=0.1,\ w_2=0.1,\ b=-0.4$。

    **实例 4**：$(1,1,1)$，当前 $b=-0.4,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=0.1+0.1-0.4=-0.2<0\ \Rightarrow\ y=0\quad(\text{Incorrect!})
    $$

    $$
    \begin{aligned}
    w_1&=0.1+0.5\times(1-0)\times 1=0.6\\
    w_2&=0.1+0.5\times(1-0)\times 1=0.6\\
    b&=-0.4+0.5\times(1-0)=0.1
    \end{aligned}
    $$

    **实例 5**：$(0,0,0)$，当前 $b=0.1,\ w_1=0.6,\ w_2=0.6$。

    $$
    \text{net}=0+0+0.1=0.1\ge 0\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=0.6+0.5\times(0-1)\times 0=0.6\\
    w_2&=0.6+0.5\times(0-1)\times 0=0.6\\
    b&=0.1+0.5\times(0-1)=-0.4
    \end{aligned}
    $$

    **2026 老师板书的汇总表（官方答案）**：

    | | $b$ | $w_1$ | $w_2$ |
    |---|---|---|---|
    | 初始 | 0.1 | 0.1 | 0.1 |
    | 处理第 1 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 2 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 3 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 4 个输入后 | 0.1 | 0.6 | 0.6 |
    | 处理第 5 个输入后 | −0.4 | 0.6 | 0.6 |

    **最终答案**：$w_1=0.6,\ w_2=0.6,\ b=-0.4$。

    注：5 个实例之后还没学会 AND（输入 (0, 1) 时 $\text{net}=0.6-0.4=0.2\ge 0$，输出 1）；题目只问这 5 个实例之后的值，答 $(0.6, 0.6, -0.4)$ 即可。

    **考场标准答法（English）**：*Using net = w1·x1 + w2·x2 + b, y = 1 if net ≥ 0 and 0 otherwise, and the updates w_i ← w_i + α(d − y)x_i, b ← b + α(d − y): after instance 1, (b, w1, w2) = (−0.4, 0.1, 0.1); instances 2 and 3 are correct, so nothing changes; after instance 4, (0.1, 0.6, 0.6); after instance 5, (−0.4, 0.6, 0.6). Final values: w1 = 0.6, w2 = 0.6, b = −0.4.*

### ✍️ 练习 · 2026 HW2 Q5(c) · 单个神经元训练（阈值函数，α = 0.6） { #HW26-2-Q5c }

<span class="src src-hw26">2026 HW2 Q5(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Front：加权和 net = w1x1 + w2x2 + b](#s9)、[阈值函数 / 阶跃函数 / 硬限幅器](#s12)、[学习规则 (Learning)](#s18)、[训练前的准备：目标列改记为 d](#s19)、[一个 epoch 的概念](#s24)

!!! question "题目（原文）"
    （Q5 的数据表：）

    Consider the following table with three attributes where "No. of Computers" and "No. of Mobile Devices" are input attributes and "Buy_Norton360" is the target attribute. Each tuple corresponds to a customer.

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | No |
    | 0 | 2 | No |
    | 4 | 2 | Yes |
    | 2 | 4 | Yes |

    (c) (i) Rewrite the above table such that values "Yes" and "No" in attribute "Buy_Norton360" are mapped to values 1 and 0, respectively.

    (ii) Consider a neural network containing a single neuron where $x_1$ = "No. of Computers", $x_2$ = "No. of Mobile Devices" and y = "Buy_Norton360".

    ```text
     input              output
      x1 --w1--\
                 ( Neuron ) ----> y
      x2 --w2--/
    ```

    Initially, we set the values of $w_1$, $w_2$ and b to be 0.3 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.6.

    Suppose we adopt the threshold function as an activation function.

    Please try to train the neural network with the following five instances in the given sequence based on the answer in (c)(i).

    1. $(x_1, x_2)$ = (2, 0)
    2. $(x_1, x_2)$ = (0, 2)
    3. $(x_1, x_2)$ = (4, 2)
    4. $(x_1, x_2)$ = (2, 4)
    5. $(x_1, x_2)$ = (2, 0)

    What are the final values of $w_1$, $w_2$ and b after these five instances are read?

??? success "分步解析与答案"
    **思路**：先按 (c)(i) 把标签换成 **1 / 0**（神经网络的阈值函数输出 0 或 1），然后逐个实例做"前向算 net 和 y → 用 $d-y$ 更新"（[学习规则 (Learning)](#s18)）。公共因子 $\alpha(d-y)$ 只可能是 0、$+0.6$、$-0.6$。

    **(c)(i)** Yes → 1，No → 0（官方答案）：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | 0 |
    | 0 | 2 | 0 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    所以五个实例的期望输出 $d$ 依次是 0、0、1、1、0。

    **(c)(ii) Iteration 1**：$(x_1,x_2,d)=(2,0,0)$，当前 $b=0.3,\ w_1=0.3,\ w_2=0.3$。

    $$
    \text{net}=x_1w_1+x_2w_2+b=2\times 0.3+0\times 0.3+0.3=0.9\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=w_1+\alpha(d-y)x_1=0.3+0.6\times(0-1)\times 2=-0.9\\
    w_2&=w_2+\alpha(d-y)x_2=0.3+0.6\times(0-1)\times 0=0.3\\
    b&=b+\alpha(d-y)=0.3+0.6\times(0-1)=-0.3
    \end{aligned}
    $$

    **Iteration 2**：$(0,2,0)$，当前 $b=-0.3,\ w_1=-0.9,\ w_2=0.3$。

    $$
    \text{net}=0\times(-0.9)+2\times 0.3-0.3=0.3\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=-0.9+0.6\times(0-1)\times 0=-0.9\\
    w_2&=0.3+0.6\times(0-1)\times 2=-0.9\\
    b&=-0.3+0.6\times(0-1)=-0.9
    \end{aligned}
    $$

    **Iteration 3**：$(4,2,1)$，当前 $b=-0.9,\ w_1=-0.9,\ w_2=-0.9$。

    $$
    \text{net}=4\times(-0.9)+2\times(-0.9)-0.9=-3.6-1.8-0.9=-6.3\ \Rightarrow\ y=0\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=-0.9+0.6\times(1-0)\times 4=1.5\\
    w_2&=-0.9+0.6\times(1-0)\times 2=0.3\\
    b&=-0.9+0.6\times(1-0)=-0.3
    \end{aligned}
    $$

    **Iteration 4**：$(2,4,1)$，当前 $b=-0.3,\ w_1=1.5,\ w_2=0.3$。

    $$
    \text{net}=2\times 1.5+4\times 0.3-0.3=3+1.2-0.3=3.9\ \Rightarrow\ y=1\quad(\text{Correct})
    $$

    $d-y=0$，参数不变：$w_1=1.5,\ w_2=0.3,\ b=-0.3$。

    **Iteration 5**：$(2,0,0)$，当前 $b=-0.3,\ w_1=1.5,\ w_2=0.3$。

    $$
    \text{net}=2\times 1.5+0\times 0.3-0.3=2.7\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=1.5+0.6\times(0-1)\times 2=0.3\\
    w_2&=0.3+0.6\times(0-1)\times 0=0.3\\
    b&=-0.3+0.6\times(0-1)=-0.9
    \end{aligned}
    $$

    **汇总**：

    | Step | $(x_1,x_2)$ | $d$ | net | $y$ | $d-y$ | 更新后 $(w_1,w_2,b)$ |
    |---|---|---|---|---|---|---|
    | 1 | (2, 0) | 0 | 0.9 | 1 | −1 | (−0.9, 0.3, −0.3) |
    | 2 | (0, 2) | 0 | 0.3 | 1 | −1 | (−0.9, −0.9, −0.9) |
    | 3 | (4, 2) | 1 | −6.3 | 0 | +1 | (1.5, 0.3, −0.3) |
    | 4 | (2, 4) | 1 | 3.9 | 1 | 0 | (1.5, 0.3, −0.3) |
    | 5 | (2, 0) | 0 | 2.7 | 1 | −1 | (0.3, 0.3, −0.9) |

    **最终答案（官方）**：$w_1=0.3,\ w_2=0.3,\ b=-0.9$。

    **考场标准答法（English）**：*After (c)(i), the desired outputs are 0, 0, 1, 1, 0. With net = x1·w1 + x2·w2 + b, y = 1 if net ≥ 0 (else 0), w_i ← w_i + α(d − y)x_i and b ← b + α(d − y): the net values are 0.9, 0.3, −6.3, 3.9, 2.7, and the parameters (b, w1, w2) become (−0.3, −0.9, 0.3), (−0.9, −0.9, −0.9), (−0.3, 1.5, 0.3), (−0.3, 1.5, 0.3), (−0.9, 0.3, 0.3). Final values: w1 = 0.3, w2 = 0.3, b = −0.9.*

!!! warning "易错点"
    本题 (b) 用 +1 / −1（SVM），(c) 用 **1 / 0**（神经网络），训练时一定要用 (c)(i) 的 0/1 标签；Iteration 4 答对了，参数不变也要写出来。

## 单个神经元的局限：线性可分 { #sec-1-limitation }

### 局限：只能解决线性可分问题 { #s28 }

![L10 Slide 28](../assets/slides/L10/s028.jpg){ .slide loading=lazy }

**单个神经元只能解决线性可分 (linearly separable) 的问题。** 课件三张图（黄色点 = 输出 0，蓝色点 = 输出 1）：

| 图 | (0,0) | (1,0) | (0,1) | (1,1) | 对应函数 | 能否用一条直线分开 |
|---|---|---|---|---|---|---|
| 左 | 黄 | 黄 | 黄 | 蓝 | AND | 能（图中画了一条斜线把 (1,1) 和其余三点分开） |
| 中 | 黄 | 蓝 | 蓝 | 蓝 | OR | 能（斜线把 (0,0) 和其余三点分开） |
| 右 | 黄 | 蓝 | 蓝 | 黄 | XOR | **不能**（图中没有画线，因为画不出来） |

**线性可分**：存在一条直线 $w_1x_1+w_2x_2+b=0$（高维时是超平面），使所有类别 1 的点在一侧、所有类别 0 的点在另一侧。

**原因**：阈值函数下 $y=1\iff\text{net}\ge0\iff w_1x_1+w_2x_2+b\ge0$；Sigmoid 以 0.5 为界时 $y\ge0.5\iff e^{-\text{net}}\le1\iff\text{net}\ge0$。所以判定边界就是直线 $w_1x_1+w_2x_2+b=0$。

**AND、OR 的分界线举例**（任何能分开的直线都行）：

- AND：$x_1+x_2-1.5=0$（即 $w_1=w_2=1$，$b=-1.5$）。代入 4 个点，net 分别是 −1.5、−0.5、−0.5、0.5，只有 (1,1) 的 net ≥ 0，正好是 AND。
- OR：$x_1+x_2-0.5=0$（即 $w_1=w_2=1$，$b=-0.5$）。net 分别是 −0.5、0.5、0.5、1.5，只有 (0,0) 的 net < 0，正好是 OR。

**证明 XOR 不是线性可分的**（阈值函数，$y=1\iff\text{net}\ge0$）。假设存在 $w_1,w_2,b$ 能实现 XOR，那么 4 个点分别要求：

$$
\begin{aligned}
(0,0)\to0:&\quad b<0 &(1)\\
(0,1)\to1:&\quad w_2+b\ge0 &(2)\\
(1,0)\to1:&\quad w_1+b\ge0 &(3)\\
(1,1)\to0:&\quad w_1+w_2+b<0 &(4)
\end{aligned}
$$

(2) + (3) 得 $w_1+w_2+2b\ge0$，即 $w_1+w_2+b\ge-b$。由 (1)，$-b>0$，所以 $w_1+w_2+b>0$，与 (4) 矛盾。因此**不存在**这样的 $w_1,w_2,b$。

!!! tip "考点"
    - "What is the limitation of a neural network with a single neuron?"

        *It can only solve linearly separable problems (e.g., AND and OR). It cannot solve non-linearly separable problems such as XOR, because its decision boundary $w_1x_1+w_2x_2+b=0$ is a straight line.*

    - 判断题：给几个点，问单个神经元能否完美分类 → 看能不能用一条直线分开。不能就要用**多层感知机 (MLP)**。

## 多层感知机 MLP 与深度学习 { #sec-1-mlp-deep-learning }

### 多层感知机：从一个神经元到多个神经元 { #s29 }
<span id="s30"></span><span id="s31"></span>

![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 29–31 页原图（逐步展示）"
    ![L10 Slide 29](../assets/slides/L10/s029.jpg){ .slide loading=lazy }
    ![L10 Slide 30](../assets/slides/L10/s030.jpg){ .slide loading=lazy }
    ![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

- 第 29 页：黑盒里是**单个神经元**（Sigmoid），只能解决线性可分问题。
- 第 30 页：**两个神经元串联**：Rectifier function (ReLU) 神经元 → Sigmoid 神经元。
- 第 31 页：两个 ReLU 隐藏神经元（$x_1,x_2$ 都连到两者）+ 一个 Sigmoid 输出神经元：最小的"多层"网络。

第 31 页网络的计算（每个神经元都是"加权和 + 激活函数"）：

$$
\begin{aligned}
h_1&=\operatorname{ReLU}(w_{11}x_1+w_{21}x_2+b_1)\\
h_2&=\operatorname{ReLU}(w_{12}x_1+w_{22}x_2+b_2)\\
y&=\sigma(v_1h_1+v_2h_2+c)
\end{aligned}
$$

$w_{ij}$：输入 $x_i$ 到第 $j$ 个隐藏神经元的权重；$v_j$：隐藏神经元 $j$ 到输出神经元的权重；$b_1,b_2,c$ 是偏置。共 $3+3+3=9$ 个参数。

!!! example "第 31 页的结构可以实现 XOR"
    取 $h_1=\operatorname{ReLU}(x_1+x_2)$，$h_2=\operatorname{ReLU}(x_1+x_2-1)$，$y=\sigma(h_1-2h_2-0.5)$，以 0.5 为界判类：

    | $(x_1,x_2)$ | $h_1$ | $h_2$ | 输出 net $=h_1-2h_2-0.5$ | $y=\sigma(\text{net})$ | 判为 | XOR |
    |---|---|---|---|---|---|---|
    | (0, 0) | 0 | $\max(0,-1)=0$ | −0.5 | 0.3775 | 0 | 0 ✓ |
    | (0, 1) | 1 | $\max(0,0)=0$ | 0.5 | 0.6225 | 1 | 1 ✓ |
    | (1, 0) | 1 | 0 | 0.5 | 0.6225 | 1 | 1 ✓ |
    | (1, 1) | 2 | 1 | $2-2-0.5=-0.5$ | 0.3775 | 0 | 0 ✓ |

    隐藏层把 4 个点映射到新坐标 $(h_1,h_2)$：(0,0)→(0,0)，(0,1) 和 (1,0)→(1,0)，(1,1)→(2,1)，用直线 $h_1-2h_2-0.5=0$ 即可分开，**变成线性可分了**。隐藏层做"特征变换"，非线性激活 (ReLU) 是关键；每层只有一个神经元的串联（第 30 页）仍学不会 XOR。

### MLP 的一般结构：输入层、隐藏层、输出层 { #s32 }

![L10 Slide 32](../assets/slides/L10/s032.jpg){ .slide loading=lazy }

| 层 | 图中内容 | 作用 | 激活函数（课件标注） |
|---|---|---|---|
| **Input layer**（输入层） | $x_1,\dots,x_5$，共 5 个输入 | 只负责把输入值送进网络，**不做计算** | 无 |
| **Hidden layer**（隐藏层） | 5 个圆形神经元 | 接收输入层的值，算加权和 + 激活 | **Rectifier function (ReLU)** |
| **Output layer**（输出层） | 4 个圆形神经元，分别输出 $y_1,\dots,y_4$ | 接收隐藏层的输出，产生最终输出 | **Sigmoid function** |

- 数据从左往右流动；标准 MLP 通常是**全连接 (fully connected)** 的。
- "隐藏 (hidden)"：这一层的值训练数据里**没有期望值**（反向传播时很关键）。
- 输出可以有多个（例如 4 个输出神经元对应 4 个类别）。

$$
h_j=\operatorname{ReLU}\Big(\sum_{i=1}^{5}w_{ij}x_i+b_j\Big),\qquad y_k=\sigma\Big(\sum_{j=1}^{5}v_{jk}h_j+c_k\Big)
$$

!!! tip "考点"
    要能说出 MLP 的三种层，以及课件里各层用的激活函数：hidden layer 用 rectifier (ReLU)，output layer 用 sigmoid。

### MLP 的优点 { #s33 }

![L10 Slide 33](../assets/slides/L10/s033.jpg){ .slide loading=lazy }

1. **Can solve**：Linear separable problems（AND、OR）和 **Non-linear separable problems**（XOR）；后者单个神经元做不到。
2. **A universal approximator（通用逼近器）**：已经证明 MLP 能表示（逼近）**所有类型的函数** $y=f(x)$（隐藏层神经元足够多 + 非线性激活；只保证这样的网络存在，不保证训练一定能找到这些权重）。

!!! tip "考点"
    "What are the advantages of MLP (compared with a single neuron)?"

    *MLP can solve both linearly separable and non-linearly separable problems. Besides, MLP has been proven to be a universal approximator, i.e., it can model all types of functions y = f(x).*

!!! quote "2026 课上老师补充（23 Oct）"
    隐藏层让网络能逼近复杂函数，例如

    $$
    y=\left(x^2+\frac{\sqrt{x}}{x+\cos x}\right)^{7/3}
    $$

    事先不需要知道公式长什么样，只要给足数据，网络就能通过调整权重去拟合它。

### 深度网络与深度学习 { #s34 }

![L10 Slide 34](../assets/slides/L10/s034.jpg){ .slide loading=lazy }

1. 总层数非常多的神经网络叫 "**deep network**"（深度网络）。
2. 用深度网络训练，再做预测或分类，这个过程叫 "**deep learning**"（深度学习）。

deep network 是一种**模型结构**；deep learning 是一个**过程**。

!!! tip "考点"
    英文定义要能默写：*A neural network with a very large total number of layers is called a deep network. Using a deep network for training and then performing prediction or classification is called deep learning.*

### 为什么深度学习这么流行 { #s35 }

![L10 Slide 35](../assets/slides/L10/s035.jpg){ .slide loading=lazy }

深度学习能"神奇地 (magically)"解决很多问题。可能的原因：① 深度网络和人脑"相似"；② 能解决**不同类型**的问题，如分类 (classification，输出离散类别) 和预测/回归 (prediction/regression，输出连续数值，输出层常用线性函数)。

## MLP 的训练：前向传播与反向传播 { #sec-1-mlp-training }

### 前向与反向的执行顺序：1 个、2 个、3 个神经元 { #s37 }
<span id="s38"></span><span id="s39"></span>

![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }

??? abstract "查看第 37–39 页原图（逐步展示）"
    ![L10 Slide 37](../assets/slides/L10/s037.jpg){ .slide loading=lazy }
    ![L10 Slide 38](../assets/slides/L10/s038.jpg){ .slide loading=lazy }
    ![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }

- **Step 1 (Input Forward Propagation)**：Based on the input and the current values of weight and bias variables, we compute output y。
- **Step 2 (Error Backward Propagation)**：Based on our output y and the desired output d, we compute the error (i.e., d−y) and update the variables。

**1 个神经元**（第 37 页）：(1) Step 1 向右 → (2) Step 2 向左更新 $w_1,w_2,b$，即 OR 例子做的事。

**2 个神经元串联**（第 38 页）：

| 顺序 | 操作 | 节点 | 方向 |
|---|---|---|---|
| (1) | Step 1 | 左节点 | → |
| (2) | Step 1 | 右节点 | → |
| (3) | Step 2 | 右节点 | ← |
| (4) | Step 2 | 左节点 | ← |

*After we update the variables (of the right node), we could compute the error here with some "optimization" methods.*

- 前向先左后右：右节点的输入就是左节点的输出。
- 反向先右后左：只有**输出节点**有期望输出 $d$，可直接算 $d-y$；隐藏节点**没有期望值**，误差只能在右节点更新后用"优化"方法倒推回来。

**2 个隐藏神经元 + 1 个输出神经元**（第 39 页）：

| 顺序 | 操作 | 节点 |
|---|---|---|
| (1) | Step 1 | 上面的隐藏节点 |
| (2) | Step 1 | 下面的隐藏节点 |
| (3) | Step 1 | 输出节点 |
| (4) | Step 2 | 输出节点 |
| (5) | Step 2 | 上面的隐藏节点 |
| (6) | Step 2 | 下面的隐藏节点 |

隐藏节点的误差都在输出节点更新之后用优化方法倒推（课件没有给公式，考试不要求算；标准做法是反向传播算法 backpropagation，用链式法则把输出端误差按连接权重分摊回隐藏节点）。

!!! tip "考点"
    - "Describe the two steps of training an MLP"：

        *Step 1 (input forward propagation): based on the input and the current values of the weight and bias variables, we compute the output y. Step 2 (error backward propagation): based on the output y and the desired output d, we compute the error d − y and update the variables.*

    - 顺序题：前向是从输入层到输出层，**逐层向前**；反向是从输出层到输入层，**逐层向后**。隐藏节点的误差要在输出节点更新之后，用优化方法倒推出来。

### 推广到一般 MLP：逐层前向，逐层反向 { #s40 }

![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

推广到一般 MLP（如 5-5-4）的完整顺序：

1. Here, we perform "Step 1" for **each node in the hidden layer**：先对隐藏层的每个节点做 Step 1；
2. Then, we perform "Step 1" for **each node in the output layer**：再对输出层的每个节点做 Step 1；
3. Then, we perform "Step 2" with some "optimization" methods for **each node in the output layer**：然后用"优化"方法对输出层的每个节点做 Step 2；
4. Then, we perform "Step 2" with some "optimization" methods for **each node in the hidden layer**：最后对隐藏层的每个节点做 Step 2。

即 Step 1 **从左到右**（hidden → output），Step 2 **从右到左**（output → hidden），这就是"前向传播"和"反向传播"名字的由来。

```text
初始化所有权重和偏置；选定学习率 α
repeat（直到满足停止条件，例如 epoch 数 = 100）:
    for 训练集中的每条记录 (x, d)（按给定顺序）:
        Step 1 前向：隐藏层各节点算 net 和激活值 → 输出层各节点算 net 和 y
        Step 2 反向：输出层各节点由 d − y 更新权重和偏置
                     → 隐藏层各节点用"优化方法"得到误差，再更新权重和偏置
    （处理完所有记录 = 一个 epoch）
```

!!! tip "考点"
    *In an MLP, we first perform Step 1 for each node in the hidden layer, and then Step 1 for each node in the output layer. Then we perform Step 2 (with some optimization methods) for each node in the output layer, and finally Step 2 for each node in the hidden layer.*

!!! quote "2026 课上老师补充（23 Oct）"
    **反向传播的直观想法：x 变一点，y 变多少**

    $$
    \begin{aligned}
    y&=x^2+x+7\\
    \Delta y&=(2x+1)\,\Delta x\\
    \Delta x&=\frac{\Delta y}{2x+1}
    \end{aligned}
    $$

    $2x+1$ 是导数：例如在 $x=1$ 处想让 y 增加 0.3，x 大约要增加 $0.3/3=0.1$。神经网络里同理：知道误差应减小多少，再用导数（多层时用链式法则一层层往回传）算出每个权重该改多少，这就是误差反向传播中"优化 (optimization)"那一步的核心思想；考试不要求手算。

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 定义 |
|---|---|
| Front：加权和 | $\text{net}=w_1x_1+w_2x_2+b=\sum_i w_ix_i+b$ |
| 阈值 / 阶跃函数 | $y=1$（若 $\text{net}\ge0$），$y=0$（若 $\text{net}<0$） |
| 线性 / 恒等函数 | $y=\text{net}$，变体 $y=a\cdot\text{net}$ |
| ReLU | $y=\text{net}$（若 $\text{net}\ge0$），否则 $0$；即 $\max(0,\text{net})$ |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$，值域 $(0,1)$，$\sigma(0)=0.5$ |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$，值域 $(-1,1)$，$\tanh(0)=0$ |
| 权重更新 | $w_i\leftarrow w_i+\alpha(d-y)x_i$ |
| 偏置更新 | $b\leftarrow b+\alpha(d-y)$ |
| epoch | 数据集中所有数据点各处理一次 = 1 个 epoch |
| 停止条件 | 例如 epoch 数达到 100 |

**2. 单个神经元训练题答题模板**（2019 Final、2020 Final、2026 HW2、EX06 都是这个套路）

```text
(i)  先把标签映射成数字：Sigmoid / 阈值函数用 Yes→1, No→0；tanh 用 Yes→1, No→-1（以题目要求为准）
(ii) 对第 k 个实例 (x1, x2, d)，按给定顺序逐个处理：
     当前值:  b = …, w1 = …, w2 = …
     Step 1:  net = w1*x1 + w2*x2 + b = …
              y   = f(net) = …            (4 位小数)
     Step 2:  w1 = w1 + α(d - y)x1 = …
              w2 = w2 + α(d - y)x2 = …
              b  = b  + α(d - y)    = …
     用新值处理下一个实例；题目若说"after each instance"，每个实例后都要写出 w1, w2, b
```

计算技巧：先算 $\alpha(d-y)$；$x_i=0$ 的那一项权重直接抄下来不变；每一步保留 4 位小数再往下算（和课件、官方答案一致）。

**3. 关键英文定义**

- *Neural network: a computing system made up of simple and highly interconnected processing elements.*
- *Neurons (units, cells, nodes) are the simple processing elements; synaptic weights (interneuron connection strengths) store the knowledge.*
- *Advantages: parallel processing (each neuron operates individually); fault tolerance (if a small number of neurons break down, the system still operates with slight degradation in performance).*
- *Learning rate α; desired output d; output y of the neural network.*
- *Epoch: all data points in the whole dataset have been processed once.*
- *Limitation of a single neuron: it can only solve linearly separable problems (cannot solve XOR).*
- *MLP: input layer, hidden layer(s), output layer; can solve linearly and non-linearly separable problems; a universal approximator.*
- *Deep network: a neural network whose total number of layers is very large. Deep learning: training with a deep network and then performing prediction or classification.*
- *Step 1 (Input Forward Propagation): compute the output y from the input and the current weight and bias values. Step 2 (Error Backward Propagation): compute the error d − y and update the variables.*
- *MLP order: Step 1 for hidden-layer nodes → Step 1 for output-layer nodes → Step 2 for output-layer nodes → Step 2 for hidden-layer nodes.*

**4. 常见陷阱**

| 陷阱 | 正确做法 |
|---|---|
| 写成 $y-d$ | 一律用 $d-y$（期望减实际） |
| $b$ 的更新也乘了 $x$ | $b\leftarrow b+\alpha(d-y)$，不乘 $x$ |
| 自己加上导数因子 $y(1-y)$ | 课件和官方答案都**不乘**，直接用 $\alpha(d-y)x_i$ |
| 阈值函数在 $\text{net}=0$ 时输出 0 | $\text{net}\ge0$ 时输出 **1** |
| 用 $e=2.718$ 手算 | 用计算器 `e^x` 键，否则第 4 位小数会差 |
| tanh 指数写成 $e^{\text{net}}$ | 课件形式是 $e^{2\,\text{net}}$；或直接按计算器的 `tanh` 键 |
| 用更新后的权重去算同一个实例的 $y$ | 算 $y$ 用**更新前**的值，更新完再处理下一个实例 |
| 标签没先映射 | Sigmoid/阈值用 1/0，tanh 用 1/−1，以题目要求为准 |
| 以为 Linear Function 是非线性激活函数 | 线性函数不是非线性的（课件标题写法有误） |
| 以为反向是"先隐藏层再输出层" | 前向：隐藏 → 输出；反向：输出 → 隐藏 |
