# L09 · 神经网络 (Neural Network)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(a)](../papers/final-2019.md#q3a) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(c)](../papers/final-2020.md#q6c) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 神经网络的概念与优点 { #sec-1-nn-concepts }

### 神经网络的定义与别名 { #s3 }

![L09 Slide 3](../assets/slides/L09/s003.jpg){ .slide loading=lazy }

- **定义**：神经网络是"由大量**简单**且**高度互连**的处理单元 (processing elements) 构成的计算系统"。
- **别名**：Connectionist Models、Parallel Distributed Processing models (PDP)、Artificial Neural Networks (ANN)、Computational Neural Networks、Neurocomputers。

!!! tip "考点"
    *A neural network is a computing system made up of simple and highly interconnected processing elements (called neurons).*

### 受大脑启发：神经元与突触权重 { #s4 }

![L09 Slide 4](../assets/slides/L09/s004.jpg){ .slide loading=lazy }

- 信息处理发生在大量**相同而简单**的 **neurons**（units / cells / nodes）上。
- 神经元间连接强度 = **突触权重 (synaptic weights)**，**知识存放在权重里**；训练 = 调整权重。

!!! tip "考点"
    *Information processing occurs at many identical and simple processing elements called neurons (units, cells or nodes). Interneuron connection strengths known as synaptic weights are used to store the knowledge.*

!!! quote "2026 课上老师补充（23 Oct）"
    神经元 ↔ 节点；神经元间连接 ↔ 边；连接处化学物质的多少 ↔ 权重。

### 神经网络的优点：并行处理、容错 { #s5 }

![L09 Slide 5](../assets/slides/L09/s005.jpg){ .slide loading=lazy }

1. **Parallel Processing（并行处理）**：每个神经元独立工作。
2. **Fault tolerance（容错性）**：少数神经元坏了，系统仍能工作，性能略降。

!!! tip "考点"
    "List two advantages of neural network"：

    - *Parallel processing – each neuron operates individually.*
    - *Fault tolerance – if a small number of neurons break down, the whole system is still able to operate with slight degradation in performance.*

## 单个神经元：结构与 net 值 { #sec-1-single-neuron }

### 用神经网络实现 OR 函数：从"黑盒"到单个神经元 { #s6 }
<span id="s7"></span>

![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L09 Slide 6](../assets/slides/L09/s006.jpg){ .slide loading=lazy }
    ![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

用**一个神经元**实现 OR：真值表 = 4 条记录的训练集，$(x_1,x_2)$ 为输入属性，最后一列为目标属性。

| $x_1$ | $x_2$ | AND | OR | XOR |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 1 |
| 1 | 1 | 1 | 1 | 0 |

### 把神经元拆成 Front 和 Back 两部分 { #s8 }

![L09 Slide 8](../assets/slides/L09/s008.jpg){ .slide loading=lazy }

**Front**：输入 → 加权和 **net**；**Back**：net 经激活函数 → 输出 $y$。

### Front：加权和 net = w1x1 + w2x2 + b { #s9 }

![L09 Slide 9](../assets/slides/L09/s009.jpg){ .slide loading=lazy }

$$
\text{net}=w_1x_1+w_2x_2+b
$$

$w_i$：weight（权重）；$b$：bias（偏置）；$w_1,w_2,b$ 是要**学习的变量**。$b$ 相当于常数输入 $x_0=1$ 的权重（故 $b$ 的更新式不乘 $x$）。$n$ 个输入：$\text{net}=\sum_{i=1}^{n}w_ix_i+b$。

### Back：激活函数 (Activation Function) { #s10 }

![L09 Slide 10](../assets/slides/L09/s010.jpg){ .slide loading=lazy }

**Activation function**：$y=f(\text{net})$，可以是 **Linear function**（$y=\text{net}$ 或 $y=a\cdot\text{net}$）或 **Non-linear function**。

需要非线性：多层只用线性函数仍是线性的，$y=w_2(w_1x+b_1)+b_2=(w_2w_1)\,x+(w_2b_1+b_2)$。

## 激活函数 { #sec-1-activation-functions }

### 激活函数一览 { #s11 }

![L09 Slide 11](../assets/slides/L09/s011.jpg){ .slide loading=lazy }

注：课件标题写 "Non-linear functions"，但 Linear Function 是**线性**的，问 non-linear activation function 时**不算**。

| 激活函数 | 公式 | 输出范围 | net = 0 时 $y$ | 课程里在哪用 |
|---|---|---|---|---|
| Threshold / Step / Hard Limiter（阈值） | $y=1$（若 $\text{net}\ge 0$），否则 $y=0$ | 只有 0 或 1 | 1 | 课堂练习 EX06、2026 HW2 |
| Linear / Identity（线性 / 恒等） | $y=\text{net}$（变体 $y=a\cdot\text{net}$） | $(-\infty,+\infty)$ | 0 | — |
| Rectifier / ReLU | $y=\max(0,\text{net})$ | $[0,+\infty)$ | 0 | MLP 隐藏层（第 30–32 页） |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | 0.5 | OR 例子（第 17–25 页）、MLP 输出层、2019 Final |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | 0 | 2020 Final |

**在几个 net 值上的取值（保留 4 位小数）**

| net | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| 阈值 | 0 | 0 | 1 | 1 | 1 |
| Sigmoid | 0.1192 | 0.2689 | 0.5000 | 0.7311 | 0.8808 |
| tanh | −0.9640 | −0.7616 | 0.0000 | 0.7616 | 0.9640 |

### 阈值函数 / 阶跃函数 / 硬限幅器 { #s12 }

![L09 Slide 12](../assets/slides/L09/s012.jpg){ .slide loading=lazy }

$$
y=\begin{cases}1 & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

输出只有 0/1，直接作类标签。

!!! warning "易错点：net 恰好等于 0"
    $\text{net}=0$ 时输出 **1**，不是 0；判错一次，后面所有权重都跟着错。

### 线性函数（恒等函数） { #s13 }

![L09 Slide 13](../assets/slides/L09/s013.jpg){ .slide loading=lazy }

$y=\text{net}$（identity），变体 $y=a\cdot\text{net}$；值域为全体实数，常用于回归问题的输出层。

### ReLU：整流线性单元 { #s14 }

![L09 Slide 14](../assets/slides/L09/s014.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

即 $y=\max(0,\text{net})$，非线性。课件 MLP 的**隐藏层**用 ReLU（"Rectifier function"）。

### Sigmoid 函数 { #s15 }

![L09 Slide 15](../assets/slides/L09/s015.jpg){ .slide loading=lazy }

$$
y=\frac{1}{1+e^{-\text{net}}}
$$

值域 $(0,1)$（取不到 0 和 1），$\sigma(0)=0.5$，$\sigma(-z)=1-\sigma(z)$（如 $\sigma(-1)=1-0.7311=0.2689$）。标签用 1/0 编码，以 0.5 为界判类。

**计算器**：`e^x` 输入 $-\text{net}$ → 加 1 → 取倒数。例：$\text{net}=1$，$e^{-1}=0.367879$，$y=1/1.367879=0.731059\approx 0.7311$。

!!! warning "易错点：不要拿 2.718 去算"
    用 `e^x` 键：$\sigma(1)=0.731059\approx$ **0.7311**；用 2.718 算得 $2.718/3.718=0.731038\approx 0.7310$，第 4 位就差了。

!!! tip "考点"
    2019 Final Q3(a)：由 net 算 $y$（4 位小数）；值域 (0, 1)、$\sigma(0)=0.5$。

### tanh 函数（双曲正切） { #s16 }

![L09 Slide 16](../assets/slides/L09/s016.jpg){ .slide loading=lazy }

$$
y=\frac{e^{2\,\text{net}}-1}{e^{2\,\text{net}}+1}
$$

值域 $(-1,1)$，$\tanh(0)=0$，$\tanh(-z)=-\tanh(z)$，$\tanh(z)=2\sigma(2z)-1$。计算器可用 `hyp` → `tanh` 键验算。

!!! example "手算演示"
    - $\text{net}=0.5$：$e^{1}=2.718282$，$y=\frac{1.718282}{3.718282}=0.462117\approx 0.4621$。
    - $\text{net}=1$：$e^{2}=7.389056$，$y=\frac{6.389056}{8.389056}=0.761594\approx 0.7616$；$\text{net}=-1$ 时 $y=-0.7616$。

**用途**：标签编码成 **1 / −1** 时（2020 Final Q6：Yes/No → 1/−1）。

!!! warning "易错点"
    - 指数是 $2\,\text{net}$，不是 $\text{net}$。
    - net 很大时 $y\approx\pm1$（饱和），$d-y$ 可接近 0 或 $\pm2$，权重大幅更新属正常（2020 Final），不是算错。

## 单个神经元的学习：OR 例子 { #sec-1-learning-or-example }

### 选定 Sigmoid 激活函数的 OR 神经元 { #s17 }

![L09 Slide 17](../assets/slides/L09/s017.jpg){ .slide loading=lazy }

Front $\text{net}=w_1x_1+w_2x_2+b$，Back 用 Sigmoid；学习 $w_1,w_2,b$，使输出 $y$ 接近 OR 表。

### 学习规则 (Learning) { #s18 }

![L09 Slide 18](../assets/slides/L09/s018.jpg){ .slide loading=lazy }

$\alpha$ 为**学习率 (learning rate)**（如 0.8、0.5）：

$$
w_i\leftarrow w_i+\alpha(d-y)\,x_i,\qquad b\leftarrow b+\alpha(d-y)
$$

$d$：**期望输出 (desired output)**；$y$：网络实际输出。每处理一个数据点更新一次，再**用新值**处理下一个。

**计算技巧**：先算公共因子 $\alpha(d-y)$；$w_i$ 加上它乘 $x_i$（$x_i=0$ 则不变），$b$ 直接加上它。

!!! tip "考点（英文标准表述）"
    *Let α be the learning rate. For each training record, we first compute the output y (input forward propagation), and then update the weights and the bias (error backward propagation) by*

    $$
    w_i\leftarrow w_i+\alpha(d-y)x_i,\qquad b\leftarrow b+\alpha(d-y)
    $$

    *where d is the desired output and y is the output of the neural network.*

!!! warning "易错点"
    - 是 $d-y$，**不是** $y-d$。
    - $b$ 的更新**不乘** $x$。
    - 算 $y$ 用**更新前**的 $w_1,w_2,b$。
    - 本课程**不乘**导数因子 $y(1-y)$，照课件算。

### 训练前的准备：目标列改记为 d { #s19 }

![L09 Slide 19](../assets/slides/L09/s019.jpg){ .slide loading=lazy }

OR 表最后一列记为 **$d$**。设定：$\alpha=0.8$，初值 $b=w_1=w_2=1$，按 (0,0) → (0,1) → (1,0) → (1,1) 顺序处理。每个数据点两步：

- **Step 1 Input Forward Propagation**：用当前 $w_1,w_2,b$ 算 net 和 $y$；
- **Step 2 Error Backward Propagation**：用 $d-y$ 更新 $w_1,w_2,b$。

### 第 1 个数据点 (0, 0)，d = 0 { #s20 }

![L09 Slide 20](../assets/slides/L09/s020.jpg){ .slide loading=lazy }

**Step 1（前向）**：

$$
\begin{aligned}
\text{net}&=w_1x_1+w_2x_2+b=1\times0+1\times0+1=1\\
e^{-\text{net}}&=e^{-1}=0.367879\\
y&=\frac{1}{1+0.367879}=\frac{1}{1.367879}=0.731059\approx 0.7311
\end{aligned}
$$

**Step 2（反向）**：$\alpha(d-y)=0.8\times(0-0.7311)=-0.58488$。

$$
\begin{aligned}
w_1&=w_1+\alpha(d-y)x_1=1+0.8\times(0-0.7311)\times0=1\\
w_2&=w_2+\alpha(d-y)x_2=1+0.8\times(0-0.7311)\times0=1\\
b&=b+\alpha(d-y)=1+0.8\times(0-0.7311)=1-0.58488=0.41512\approx 0.4151
\end{aligned}
$$

结果 $(b,w_1,w_2)=(0.4151,1,1)$。

### 第 2 个数据点 (0, 1)，d = 1 { #s21 }

![L09 Slide 21](../assets/slides/L09/s021.jpg){ .slide loading=lazy }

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

结果 $(b,w_1,w_2)=(0.5714,1,1.1563)$。

### 第 3 个数据点 (1, 0)，d = 1 { #s22 }

![L09 Slide 22](../assets/slides/L09/s022.jpg){ .slide loading=lazy }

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

![L09 Slide 23](../assets/slides/L09/s023.jpg){ .slide loading=lazy }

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

结果 $(b,w_1,w_2)=(0.7468,1.1754,1.1941)$。

!!! abstract "第 1 个 epoch 全过程（α = 0.8，数值保留 4 位小数）"
    | 步 | 课件页 | $(x_1,x_2)$ | $d$ | 更新前 $(b,w_1,w_2)$ | net | $y$ | $d-y$ | $\alpha(d-y)$ | 更新后 $(b,w_1,w_2)$ |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | 20 | (0, 0) | 0 | (1, 1, 1) | 1 | 0.7311 | −0.7311 | −0.5849 | (0.4151, 1, 1) |
    | 2 | 21 | (0, 1) | 1 | (0.4151, 1, 1) | 1.4151 | 0.8046 | 0.1954 | 0.1563 | (0.5714, 1, 1.1563) |
    | 3 | 22 | (1, 0) | 1 | (0.5714, 1, 1.1563) | 1.5714 | 0.8280 | 0.1720 | 0.1376 | (0.7090, 1.1376, 1.1563) |
    | 4 | 23 | (1, 1) | 1 | (0.7090, 1.1376, 1.1563) | 3.0029 | 0.9527 | 0.0473 | 0.0378 | (0.7468, 1.1754, 1.1941) |

    **四舍五入**：每步先把 $y$、新权重取 4 位小数再往下算（与 2019 Final 官方答案逐位一致）；全程不舍入则第 4 位可能差 1。

### 一个 epoch 的概念 { #s24 }

![L09 Slide 24](../assets/slides/L09/s024.jpg){ .slide loading=lazy }

**所有**数据点各处理一遍 = **一个 epoch**；之后用更新过的参数从头再处理（第 2、3 个 epoch……）。

!!! tip "考点"
    *When we have processed all data points in the whole dataset (e.g., 4 data points), we say that we have processed the dataset in one epoch.*

### 第 2 个 epoch 的第 1 个数据点 (0, 0) { #s25 }

![L09 Slide 25](../assets/slides/L09/s025.jpg){ .slide loading=lazy }

数据点 $(0,0,0)$，当前 $b=0.7468$、$w_1=1.1754$、$w_2=1.1941$。重复直到满足停止条件。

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

结果 $(b,w_1,w_2)=(0.2040,1.1754,1.1941)$。

### 停止条件 (Stopping Condition) { #s26 }

![L09 Slide 26](../assets/slides/L09/s026.jpg){ .slide loading=lazy }

例：**epoch 数等于 100**（The no. of epochs is equal to 100）。其他：总误差（如 $\sum(d-y)^2$）小于阈值；一个 epoch 中参数变化都很小；所有训练记录都已正确分类。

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

## 单个神经元的局限：线性可分 { #sec-1-limitation }

### 局限：只能解决线性可分问题 { #s28 }

![L09 Slide 28](../assets/slides/L09/s028.jpg){ .slide loading=lazy }

**单个神经元只能解决线性可分 (linearly separable) 的问题**：AND、OR 可用一条直线分开，XOR **不能**。

**线性可分**：存在直线 $w_1x_1+w_2x_2+b=0$（高维为超平面），使类别 1 的点全在一侧、类别 0 的点全在另一侧。单个神经元的判定边界就是 $\text{net}=0$（阈值函数 $y=1\iff\text{net}\ge0$；Sigmoid 以 0.5 为界同理）。

分界线举例：AND 用 $x_1+x_2-1.5=0$，OR 用 $x_1+x_2-0.5=0$（$w_1=w_2=1$，$b=-1.5$ / $-0.5$）。

**证明 XOR 不是线性可分的**（阈值函数）。假设存在 $w_1,w_2,b$ 实现 XOR，则：

$$
\begin{aligned}
(0,0)\to0:&\quad b<0 &(1)\\
(0,1)\to1:&\quad w_2+b\ge0 &(2)\\
(1,0)\to1:&\quad w_1+b\ge0 &(3)\\
(1,1)\to0:&\quad w_1+w_2+b<0 &(4)
\end{aligned}
$$

(2) + (3) 得 $w_1+w_2+b\ge-b>0$（由 (1)），与 (4) 矛盾。

!!! tip "考点"
    - "What is the limitation of a neural network with a single neuron?"

        *It can only solve linearly separable problems (e.g., AND and OR). It cannot solve non-linearly separable problems such as XOR, because its decision boundary $w_1x_1+w_2x_2+b=0$ is a straight line.*

    - 给几个点问单个神经元能否完美分类 → 看能否用一条直线分开；不能则需 **MLP**。

## 多层感知机 MLP 与深度学习 { #sec-1-mlp-deep-learning }

### 多层感知机：从一个神经元到多个神经元 { #s29 }
<span id="s30"></span><span id="s31"></span>

![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 29–31 页原图（逐步展示）"
    ![L09 Slide 29](../assets/slides/L09/s029.jpg){ .slide loading=lazy }
    ![L09 Slide 30](../assets/slides/L09/s030.jpg){ .slide loading=lazy }
    ![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

- 第 29 页：**单个神经元**（Sigmoid）。
- 第 30 页：**两个神经元串联**：ReLU → Sigmoid。
- 第 31 页：两个 ReLU 隐藏神经元 + 一个 Sigmoid 输出神经元：

$$
\begin{aligned}
h_1&=\operatorname{ReLU}(w_{11}x_1+w_{21}x_2+b_1)\\
h_2&=\operatorname{ReLU}(w_{12}x_1+w_{22}x_2+b_2)\\
y&=\sigma(v_1h_1+v_2h_2+c)
\end{aligned}
$$

$w_{ij}$：$x_i$ 到隐藏神经元 $j$ 的权重；$v_j$：隐藏神经元 $j$ 到输出的权重；$b_1,b_2,c$ 为偏置；共 9 个参数。

### MLP 的一般结构：输入层、隐藏层、输出层 { #s32 }

![L09 Slide 32](../assets/slides/L09/s032.jpg){ .slide loading=lazy }

| 层 | 图中内容 | 作用 | 激活函数（课件标注） |
|---|---|---|---|
| **Input layer** | $x_1,\dots,x_5$ | 送入输入值，**不做计算** | 无 |
| **Hidden layer** | 5 个神经元 | 加权和 + 激活 | **Rectifier function (ReLU)** |
| **Output layer** | 4 个神经元，输出 $y_1,\dots,y_4$ | 产生最终输出 | **Sigmoid function** |

"Hidden"：该层的值在训练数据里**没有期望值**。

$$
h_j=\operatorname{ReLU}\Big(\sum_{i=1}^{5}w_{ij}x_i+b_j\Big),\qquad y_k=\sigma\Big(\sum_{j=1}^{5}v_{jk}h_j+c_k\Big)
$$

!!! tip "考点"
    MLP 三种层；hidden layer 用 rectifier (ReLU)，output layer 用 sigmoid。

### MLP 的优点 { #s33 }

![L09 Slide 33](../assets/slides/L09/s033.jpg){ .slide loading=lazy }

1. **Can solve**：Linear separable problems（AND、OR）和 **Non-linear separable problems**（XOR）。
2. **A universal approximator**：已证明 MLP 能表示**所有类型的函数** $y=f(x)$。

!!! tip "考点"
    "What are the advantages of MLP (compared with a single neuron)?"

    *MLP can solve both linearly separable and non-linearly separable problems. Besides, MLP has been proven to be a universal approximator, i.e., it can model all types of functions y = f(x).*

!!! quote "2026 课上老师补充（23 Oct）"
    隐藏层让网络能逼近复杂函数，如 $y=\left(x^2+\frac{\sqrt{x}}{x+\cos x}\right)^{7/3}$；无需事先知道公式，给足数据即可通过调权重拟合。

### 深度网络与深度学习 { #s34 }

![L09 Slide 34](../assets/slides/L09/s034.jpg){ .slide loading=lazy }

- 总层数非常多的神经网络 = **deep network**（模型结构）。
- 用深度网络训练再做预测或分类 = **deep learning**（过程）。

!!! tip "考点"
    英文定义：*A neural network with a very large total number of layers is called a deep network. Using a deep network for training and then performing prediction or classification is called deep learning.*

### 为什么深度学习这么流行 { #s35 }

![L09 Slide 35](../assets/slides/L09/s035.jpg){ .slide loading=lazy }

可能原因：① 深度网络与人脑"相似"；② 能解决**不同类型**的问题，如分类 (classification) 和预测/回归 (prediction/regression)。

## MLP 的训练：前向传播与反向传播 { #sec-1-mlp-training }

### 前向与反向的执行顺序：1 个、2 个、3 个神经元 { #s37 }
<span id="s38"></span><span id="s39"></span>

![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

??? abstract "查看第 37–39 页原图（逐步展示）"
    ![L09 Slide 37](../assets/slides/L09/s037.jpg){ .slide loading=lazy }
    ![L09 Slide 38](../assets/slides/L09/s038.jpg){ .slide loading=lazy }
    ![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

- **1 个神经元**（第 37 页）：(1) Step 1 → (2) Step 2，即 OR 例子。
- **2 个神经元串联**（第 38 页）：(1) 左节点 Step 1 → (2) 右节点 Step 1 → (3) 右节点 Step 2 → (4) 左节点 Step 2。
- **2 个隐藏 + 1 个输出**（第 39 页）：(1)(2) 上、下隐藏节点 Step 1 → (3) 输出节点 Step 1 → (4) 输出节点 Step 2 → (5)(6) 上、下隐藏节点 Step 2。

*After we update the variables (of the right node), we could compute the error here with some "optimization" methods.*

只有**输出节点**有 $d$；隐藏节点**没有期望值**，其误差在输出节点更新后用"优化"方法倒推（公式课件未给，考试不要求算）。

!!! tip "考点"
    - "Describe the two steps of training an MLP"：

        *Step 1 (input forward propagation): based on the input and the current values of the weight and bias variables, we compute the output y. Step 2 (error backward propagation): based on the output y and the desired output d, we compute the error d − y and update the variables.*

    - 顺序题：前向逐层向前（输入 → 输出），反向逐层向后（输出 → 输入）。

### 推广到一般 MLP：逐层前向，逐层反向 { #s40 }

![L09 Slide 40](../assets/slides/L09/s040.jpg){ .slide loading=lazy }

一般 MLP（如 5-5-4）：隐藏层各节点 Step 1 → 输出层各节点 Step 1 → 输出层各节点 Step 2（"optimization"）→ 隐藏层各节点 Step 2（"optimization"）。即 Step 1 **从左到右**，Step 2 **从右到左**。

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
    **反向传播的直观想法**：$y=x^2+x+7$，$\Delta y=(2x+1)\,\Delta x$，$\Delta x=\frac{\Delta y}{2x+1}$。知道误差应减多少，用导数（多层用链式法则）反推每个权重该改多少，即 Step 2 "optimization" 的核心；考试不要求手算。

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 定义 |
|---|---|
| Front：加权和 | $\text{net}=\sum_i w_ix_i+b$ |
| 阈值 / 阶跃 | $y=1$（若 $\text{net}\ge0$），否则 $0$ |
| 线性 / ReLU | $y=\text{net}$（或 $a\cdot\text{net}$）/ $y=\max(0,\text{net})$ |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$，值域 $(0,1)$，$\sigma(0)=0.5$ |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$，值域 $(-1,1)$，$\tanh(0)=0$ |
| 更新规则 | $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$ |
| epoch / 停止条件 | 所有数据点各处理一次 = 1 epoch；例如 epoch 数达到 100 时停止 |

**2. 单个神经元训练题答题模板**（2019 Final、2020 Final、2026 HW2、EX06）

```text
(i)  标签映射：Sigmoid / 阈值用 Yes→1, No→0；tanh 用 Yes→1, No→-1（以题目为准）
(ii) 按给定顺序处理每个实例 (x1, x2, d)：
     当前值:  b = …, w1 = …, w2 = …
     Step 1:  net = w1*x1 + w2*x2 + b = …
              y   = f(net) = …            (4 位小数)
     Step 2:  w1 = w1 + α(d - y)x1 = …
              w2 = w2 + α(d - y)x2 = …
              b  = b  + α(d - y)    = …
     用新值处理下一个实例；题目说"after each instance"则每步都写出 w1, w2, b
```

技巧：先算 $\alpha(d-y)$；$x_i=0$ 的权重不变；每步保留 4 位小数再往下算。

**3. 关键英文定义**

- *Neural network: a computing system made up of simple and highly interconnected processing elements (neurons); synaptic weights store the knowledge.*
- *Advantages: parallel processing (each neuron operates individually); fault tolerance (if a small number of neurons break down, the system still operates with slight degradation in performance).*
- *Epoch: all data points in the whole dataset have been processed once.*
- *Limitation of a single neuron: it can only solve linearly separable problems (cannot solve XOR).*
- *MLP: input layer, hidden layer(s), output layer; can solve linearly and non-linearly separable problems; a universal approximator.*
- *Deep network: a neural network whose total number of layers is very large. Deep learning: training with a deep network and then performing prediction or classification.*
- *Step 1 (Input Forward Propagation): compute y from the input and the current weight and bias values. Step 2 (Error Backward Propagation): compute the error d − y and update the variables. MLP order: Step 1 hidden → Step 1 output → Step 2 output → Step 2 hidden.*

**4. 常见陷阱**

| 陷阱 | 正确做法 |
|---|---|
| 写成 $y-d$；$b$ 也乘 $x$ | 用 $d-y$；$b\leftarrow b+\alpha(d-y)$ 不乘 $x$ |
| 加上导数因子 $y(1-y)$ | 课件和官方答案都**不乘** |
| 阈值函数 $\text{net}=0$ 输出 0 | $\text{net}\ge0$ 输出 **1** |
| 用 $e=2.718$ 手算 | 用 `e^x` 键，否则第 4 位会差 |
| tanh 指数写成 $e^{\text{net}}$ | 是 $e^{2\,\text{net}}$，或按 `tanh` 键 |
| 用更新后的权重算同一实例的 $y$ | 用**更新前**的值 |
| 把 Linear Function 当非线性激活函数 | 线性函数不是非线性的 |
| 反向是"先隐藏层再输出层" | 前向：隐藏 → 输出；反向：输出 → 隐藏 |
