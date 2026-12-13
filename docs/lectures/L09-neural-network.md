# L09 · 神经网络 (Neural Network)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(a)](../papers/final-2019.md#q3a) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(c)](../papers/final-2020.md#q6c) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4) · [2022 Q7(e)](../papers/final-2022.md#q7e) · [2026 Q3](../papers/final-2026.md#q3)

## 神经网络的概念与优点 { #sec-1-nn-concepts }

### 神经网络的定义与别名 { #s3 }

![L09 Slide 3](../assets/slides/L09/s003.jpg){ .slide loading=lazy }

- **定义**：神经网络 (**Neural Network**) 是由大量**简单**且**高度互连**的处理单元 (**processing elements**) 构成的计算系统。
- **别名 (Other terminologies)**：Connectionist Models、Parallel Distributed Processing models (PDP)、Artificial Neural Networks (ANN)、Computational Neural Networks、Neurocomputers，都指同一类模型。

### 受大脑启发：神经元与突触权重 { #s4 }

![L09 Slide 4](../assets/slides/L09/s004.jpg){ .slide loading=lazy }

- 这种方法受**大脑处理信息的方式**启发，与传统计算机的工作方式完全不同。
- 信息处理发生在大量**相同而简单**的处理单元上，这些单元叫 **neurons**（也叫 **units**、**cells** 或 **nodes**）。
- 神经元之间的连接强度叫**突触权重 (synaptic weights)**，**知识存放在权重里**，训练神经网络就是调整这些权重。
- 老师课上给的对应关系：神经元对应图中的节点，神经元之间的连接对应边，连接处化学物质的多少对应权重。

### 神经网络的优点：并行处理、容错 { #s5 }

![L09 Slide 5](../assets/slides/L09/s005.jpg){ .slide loading=lazy }

1. **Parallel Processing（并行处理）**：每个神经元各自独立工作 (each neuron operates individually)。
2. **Fault tolerance（容错性）**：少数神经元坏掉时，整个系统仍能工作，只是性能略有下降 (slight degradation in performance)。

## 单个神经元：结构与 net 值 { #sec-1-single-neuron }

### 用神经网络实现 OR 函数：从"黑盒"到单个神经元 { #s6 }
<span id="s7"></span>

![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

本页起用 **OR 函数**作贯穿全章的例子。右上角的真值表就是训练集：4 条记录，$x_1,x_2$ 是两个输入属性，$y$ 是目标属性（$x_1$、$x_2$ 至少一个为 1 时 $y=1$）。

- 第 6 页：把神经网络画成**黑盒** (Neuron Network)，输入 $x_1,x_2$，输出 $y$，要求它对每条记录输出表中的 $y$。
- 第 7 页：黑盒换成**一个神经元** (Neuron)，即先只用单个神经元来实现 OR。

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L09 Slide 6](../assets/slides/L09/s006.jpg){ .slide loading=lazy }
    ![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

### 把神经元拆成 Front 和 Back 两部分 { #s8 }

![L09 Slide 8](../assets/slides/L09/s008.jpg){ .slide loading=lazy }

把这个神经元拆成两部分：**Front** 接收输入 $x_1,x_2$，算出中间值 **net** 交给 **Back**，**Back** 再由 net 算出最终输出 $y$。下面两页分别讲 Front 和 Back。

### Front：加权和 net = w1x1 + w2x2 + b { #s9 }

![L09 Slide 9](../assets/slides/L09/s009.jpg){ .slide loading=lazy }

虚线圈出的是 Front。每条输入边上有一个**权重 (Weight)** $w_1$、$w_2$，Front 计算加权和：

$$
\text{net}=w_1x_1+w_2x_2+b
$$

- $w_1,w_2$ 是 weight，$b$ 是 **bias（偏置）**。
- $w_1,w_2,b$ 就是这个神经元要**学习的变量**。
- $b$ 相当于一个恒为 1 的输入的权重，所以后面 $b$ 的更新式不乘 $x$。
- 有 $n$ 个输入时 $\text{net}=\sum_{i=1}^{n}w_ix_i+b$。

### Back：激活函数 (Activation Function) { #s10 }

![L09 Slide 10](../assets/slides/L09/s010.jpg){ .slide loading=lazy }

虚线圈出的是 Back。Back 就是**激活函数 (Activation function)**，把 net 变成输出 $y=f(\text{net})$。气泡列出两类：

- **Linear function**：$y=\text{net}$ 或 $y=a\cdot\text{net}$。
- **Non-linear function**：非线性函数，具体几种见下一节。

## 激活函数 { #sec-1-activation-functions }

### 激活函数一览 { #s11 }

![L09 Slide 11](../assets/slides/L09/s011.jpg){ .slide loading=lazy }

本页列出课程用到的五种激活函数，后面每页讲一种：

1. **Threshold function / Step Function / Hard Limiter**（阈值函数，三个名字指同一个函数）
2. **Linear Function (Identity Function)**（线性函数 / 恒等函数）
3. **Rectifier Function / Rectified Linear Unit (ReLU)**
4. **Sigmoid Function**
5. **tanh Function**

本页标题写 "Non-linear functions"，但其中的 Linear Function 本身是线性的，问 non-linear activation function 时不算它。

### 阈值函数 / 阶跃函数 / 硬限幅器 { #s12 }

![L09 Slide 12](../assets/slides/L09/s012.jpg){ .slide loading=lazy }

$$
y=\begin{cases}1 & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

图像是一个台阶：net 小于 0 时输出 0，net 大于等于 0 时跳到 1。输出只有 0 和 1 两个值，可以直接当类标签用。net 恰好等于 0 时输出 1。

### 线性函数（恒等函数） { #s13 }

![L09 Slide 13](../assets/slides/L09/s013.jpg){ .slide loading=lazy }

$y=\text{net}$，即输出等于输入 (identity)，图像是过原点、斜率为 1 的直线（net 取 a 时 y 也是 a）。气泡说明它的变体是**不同斜率**的线性函数 $y=a\cdot\text{net}$。值域是全体实数。

### ReLU：整流线性单元 { #s14 }

![L09 Slide 14](../assets/slides/L09/s014.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

即 $y=\max(0,\text{net})$。net 为负时输出 0（图中左半段贴着横轴），net 非负时原样输出（右半段是斜率 1 的直线），所以整体是非线性的。后面 MLP 的**隐藏层**用的就是它（课件写作 "Rectifier function"）。

### Sigmoid 函数 { #s15 }

![L09 Slide 15](../assets/slides/L09/s015.jpg){ .slide loading=lazy }

$$
y=\frac{1}{1+e^{-\text{net}}}
$$

- $e$ 是 **Euler's number**（约 2.718）。
- 图像是 S 形曲线：net 很小时 $y$ 接近 0，net 很大时 $y$ 接近 1，值域是 $(0,1)$，取不到 0 和 1。
- net = 0 时 $y=0.5$，所以标签用 1 / 0 编码时以 0.5 为界判类。
- 后面 OR 例子的 Back 用的就是 Sigmoid。

### tanh 函数（双曲正切） { #s16 }

![L09 Slide 16](../assets/slides/L09/s016.jpg){ .slide loading=lazy }

tanh 即**双曲正切 (Hyperbolic tangent)**：

$$
y=\frac{e^{2\,\text{net}}-1}{e^{2\,\text{net}}+1}
$$

- 指数是 $2\,\text{net}$，不是 net。
- 图像也是 S 形，但值域是 $(-1,1)$，net = 0 时 $y=0$，图像关于原点对称。
- 输出可正可负，适合标签编码成 1 / −1 的情况。

## 单个神经元的学习：OR 例子 { #sec-1-learning-or-example }

### 选定 Sigmoid 激活函数的 OR 神经元 { #s17 }

![L09 Slide 17](../assets/slides/L09/s017.jpg){ .slide loading=lazy }

回到 OR 例子，把 Front 和 Back 都定下来：

- Front：$\text{net}=w_1x_1+w_2x_2+b$。
- Back：选 **Sigmoid function** $y=\frac{1}{1+e^{-\text{net}}}$。

公式里虚线圈出的 $w_1$、$w_2$、$b$ 就是要学习的变量。学习的目标是找到一组 $w_1,w_2,b$，使每条记录的输出 $y$ 尽量接近 OR 表中的值。

### 学习规则 (Learning) { #s18 }

![L09 Slide 18](../assets/slides/L09/s018.jpg){ .slide loading=lazy }

设 $\alpha$ 为**学习率 (learning rate)**，是一个实数。学习规则：

$$
w_i\leftarrow w_i+\alpha(d-y)\,x_i,\qquad b\leftarrow b+\alpha(d-y)
$$

- $d$：**期望输出 (desired output)**，即训练表里这条记录的目标值。
- $y$：神经网络对这条记录的实际输出。
- $d-y$ 是误差，它的正负决定参数往哪个方向调，$\alpha$ 控制调多少。
- 是 $d-y$ 不是 $y-d$，$b$ 的更新不乘 $x$。
- 每处理一条记录就更新一次，下一条记录用更新后的新值。

### 训练前的准备：目标列改记为 d { #s19 }

![L09 Slide 19](../assets/slides/L09/s019.jpg){ .slide loading=lazy }

开始训练前的准备：

- OR 表最后一列改记为 **$d$**（desired output），因为 $y$ 要留给神经网络的输出。
- 页面顶部贴出两条公式备用：Front 的 $\text{net}=w_1x_1+w_2x_2+b$ 和 Back 的 Sigmoid $y=\frac{1}{1+e^{-\text{net}}}$。

之后按 (0, 0) → (0, 1) → (1, 0) → (1, 1) 的顺序逐条处理记录。

### 第 1 个数据点 (0, 0)，d = 0 { #s20 }

![L09 Slide 20](../assets/slides/L09/s020.jpg){ .slide loading=lazy }

左上角给出 $\alpha=0.8$，右下表是参数初值 $b=w_1=w_2=1$，红箭头指向当前处理的第 1 条记录 $(x_1,x_2,d)=(0,0,0)$。每条记录做两步：

- **Step 1 (Input Forward Propagation，输入前向传播)**：用当前 $w_1,w_2,b$ 算 net 和 $y$。
- **Step 2 (Error Backward Propagation，误差反向传播)**：用 $d-y$ 按学习规则更新 $w_1,w_2,b$。

**Step 1**：

$$
\begin{aligned}
\text{net}&=w_1x_1+w_2x_2+b=1\times0+1\times0+1=1\\
e^{-\text{net}}&=e^{-1}=0.367879\\
y&=\frac{1}{1+0.367879}=\frac{1}{1.367879}=0.731059\approx 0.7311
\end{aligned}
$$

**Step 2**：先算公共因子 $\alpha(d-y)=0.8\times(0-0.7311)=-0.58488$。

$$
\begin{aligned}
w_1&=w_1+\alpha(d-y)x_1=1+0.8\times(0-0.7311)\times0=1\\
w_2&=w_2+\alpha(d-y)x_2=1+0.8\times(0-0.7311)\times0=1\\
b&=b+\alpha(d-y)=1+0.8\times(0-0.7311)=1-0.58488=0.41512\approx 0.4151
\end{aligned}
$$

$x_1=x_2=0$，所以 $w_1,w_2$ 不变，只有 $b$ 变小。右下表更新为 $(b,w_1,w_2)=(0.4151,1,1)$。课件每步把 $y$ 和新参数取 4 位小数再往下算。

### 第 2 个数据点 (0, 1)，d = 1 { #s21 }

![L09 Slide 21](../assets/slides/L09/s021.jpg){ .slide loading=lazy }

红箭头移到第 2 条记录 $(0,1,1)$，用上一步更新后的 $b=0.4151$、$w_1=1$、$w_2=1$。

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

输出 0.8046 比 $d=1$ 小，所以 $w_2$ 和 $b$ 增大，$x_1=0$ 使 $w_1$ 不变。结果 $(b,w_1,w_2)=(0.5714,1,1.1563)$。

### 第 3 个数据点 (1, 0)，d = 1 { #s22 }

![L09 Slide 22](../assets/slides/L09/s022.jpg){ .slide loading=lazy }

第 3 条记录 $(1,0,1)$，当前 $b=0.5714$、$w_1=1$、$w_2=1.1563$。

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

这次 $x_2=0$，只有 $w_1$ 和 $b$ 变。结果 $(b,w_1,w_2)=(0.7090,1.1376,1.1563)$。

### 第 4 个数据点 (1, 1)，d = 1 { #s23 }

![L09 Slide 23](../assets/slides/L09/s023.jpg){ .slide loading=lazy }

第 4 条记录 $(1,1,1)$，当前 $b=0.7090$、$w_1=1.1376$、$w_2=1.1563$。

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

输出已很接近 1，误差小，所以三个参数都只增加一点。结果 $(b,w_1,w_2)=(0.7468,1.1754,1.1941)$。至此 4 条记录都处理了一遍，参数从 $(1,1,1)$ 变为 $(0.7468,1.1754,1.1941)$。

### 一个 epoch 的概念 { #s24 }

![L09 Slide 24](../assets/slides/L09/s024.jpg){ .slide loading=lazy }

- 整个数据集的**所有**数据点（本例 4 个）都处理过一遍，就说处理了一个 **epoch**。
- 之后可以用更新过的 $w_1,w_2,b$ 从第一条记录开始再处理一遍，即第 2、3 个 epoch……

### 第 2 个 epoch 的第 1 个数据点 (0, 0) { #s25 }

![L09 Slide 25](../assets/slides/L09/s025.jpg){ .slide loading=lazy }

第 2 个 epoch 从第 1 条记录 $(0,0,0)$ 重新开始，用第 1 个 epoch 结束时的 $b=0.7468$、$w_1=1.1754$、$w_2=1.1941$。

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

结果 $(b,w_1,w_2)=(0.2040,1.1754,1.1941)$。同一条记录在第 1 个 epoch 输出 0.7311，现在是 0.6785，更接近 $d=0$。右下角气泡：重复上述过程，直到满足**停止条件 (stopping condition)**。

### 停止条件 (Stopping Condition) { #s26 }

![L09 Slide 26](../assets/slides/L09/s026.jpg){ .slide loading=lazy }

停止条件可以这样指定：**epoch 数达到 100** (The no. of epochs is equal to 100)，即把整个数据集处理 100 遍后停止训练。

### ✍️ 练习 · 2026 课堂练习 Ex.6 Q1 · 单个神经元学习 AND（阈值函数，α = 0.5） { #EX26-28Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.6 Q1（28 Oct）</span> <span class="ans ans-official">有官方解答</span>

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
    每处理一个实例做两步：

    1. 前向：$\text{net}=w_1x_1+w_2x_2+b$，阈值函数在 $\text{net}\ge 0$ 时输出 $y=1$，否则 $y=0$。
    2. 更新：$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$，$d$ 是 AND 表里的期望输出。

    公共因子 $\alpha(d-y)$ 只有三种值：答对时是 0，参数不变。$d=0$ 却输出 1 时是 $-0.5$。$d=1$ 却输出 0 时是 $+0.5$。

    **实例 1**：$(x_1,x_2,d)=(0,0,0)$，当前 $b=0.1,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=0\times 0.1+0\times 0.1+0.1=0.1\ \ge 0\ \Rightarrow\ y=1\quad(\text{Incorrect})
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
    \text{net}=0\times 0.1+1\times 0.1-0.4=-0.3<0\ \Rightarrow\ y=0\quad(\text{Correct})
    $$

    $d-y=0$，参数不变。

    **实例 3**：$(1,0,0)$，当前 $b=-0.4,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=1\times 0.1+0\times 0.1-0.4=-0.3<0\ \Rightarrow\ y=0\quad(\text{Correct})
    $$

    参数不变。

    **实例 4**：$(1,1,1)$，当前 $b=-0.4,\ w_1=0.1,\ w_2=0.1$。

    $$
    \text{net}=1\times 0.1+1\times 0.1-0.4=-0.2<0\ \Rightarrow\ y=0\quad(\text{Incorrect})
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
    \text{net}=0\times 0.6+0\times 0.6+0.1=0.1\ge 0\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=0.6+0.5\times(0-1)\times 0=0.6\\
    w_2&=0.6+0.5\times(0-1)\times 0=0.6\\
    b&=0.1+0.5\times(0-1)=-0.4
    \end{aligned}
    $$

    **官方答案（2026 老师板书）**：

    | | $b$ | $w_1$ | $w_2$ |
    |---|---|---|---|
    | 初始 | 0.1 | 0.1 | 0.1 |
    | 处理第 1 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 2 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 3 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 4 个输入后 | 0.1 | 0.6 | 0.6 |
    | 处理第 5 个输入后 | −0.4 | 0.6 | 0.6 |

    **答案**：$w_1=0.6,\ w_2=0.6,\ b=-0.4$。

### ✍️ 练习 · 2026 HW2 Q5(c) · 单个神经元训练（阈值函数，α = 0.6） { #HW26-2-Q5c }

<span class="src src-hw26">2026 HW2 Q5(c)</span> <span class="ans ans-official">有官方解答</span>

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
    **(c)(i)** 阈值函数只输出 0 或 1，所以标签换成 Yes → 1，No → 0。官方答案：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | 0 |
    | 0 | 2 | 0 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    五个实例的期望输出 $d$ 依次是 0、0、1、1、0。

    **(c)(ii)** 每个实例先算 $\text{net}=x_1w_1+x_2w_2+b$，$\text{net}\ge 0$ 时 $y=1$，否则 $y=0$。再更新 $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$。公共因子 $\alpha(d-y)$ 只可能是 0、$+0.6$、$-0.6$。

    **Iteration 1**：$(x_1,x_2,d)=(2,0,0)$，当前 $b=0.3,\ w_1=0.3,\ w_2=0.3$。

    $$
    \text{net}=2\times 0.3+0\times 0.3+0.3=0.9\ \Rightarrow\ y=1\quad(\text{Incorrect})
    $$

    $$
    \begin{aligned}
    w_1&=0.3+0.6\times(0-1)\times 2=-0.9\\
    w_2&=0.3+0.6\times(0-1)\times 0=0.3\\
    b&=0.3+0.6\times(0-1)=-0.3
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

    $d-y=0$，参数不变。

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

    **官方答案**：$w_1=0.3,\ w_2=0.3,\ b=-0.9$。

## 单个神经元的局限：线性可分 { #sec-1-limitation }

### 局限：只能解决线性可分问题 { #s28 }

![L09 Slide 28](../assets/slides/L09/s028.jpg){ .slide loading=lazy }

单个神经元**只能解决线性可分 (linearly separable) 问题**。

三个坐标图里的四个点是 (0, 0)、(0, 1)、(1, 0)、(1, 1)，蓝点表示输出 1，黄点表示输出 0：

| 图 | 蓝点（输出 1） | 对应函数 | 能否用一条直线分开 |
|---|---|---|---|
| 左 | 只有 (1, 1) | AND | 能（图中已画出直线） |
| 中 | (0, 1)、(1, 0)、(1, 1) | OR | 能（图中已画出直线） |
| 右 | (0, 1)、(1, 0) | XOR | 不能 |

**线性可分**：存在一条直线 $w_1x_1+w_2x_2+b=0$（高维时是超平面），使输出 1 的点全在一侧、输出 0 的点全在另一侧。单个神经元的判定边界就是 $\text{net}=0$ 这条直线，所以它只能处理线性可分的情况。

XOR 不能用一条直线分开（以阈值函数为例）。假设存在 $w_1,w_2,b$ 实现 XOR，则

$$
\begin{aligned}
(0,0)\to0:&\quad b<0 &(1)\\
(0,1)\to1:&\quad w_2+b\ge0 &(2)\\
(1,0)\to1:&\quad w_1+b\ge0 &(3)\\
(1,1)\to0:&\quad w_1+w_2+b<0 &(4)
\end{aligned}
$$

(2) + (3) 得 $w_1+w_2+b\ge-b>0$（由 (1)），与 (4) 矛盾。

## 多层感知机 MLP 与深度学习 { #sec-1-mlp-deep-learning }

### 多层感知机：从一个神经元到多个神经元 { #s29 }
<span id="s30"></span><span id="s31"></span>

![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

**多层感知机 (Multi-layer Perceptron, MLP)** 把多个神经元连起来。上方的黑盒是同一个 Neuron Network，下方是黑盒里面的结构，三页逐步展开：

- 第 29 页：**单个神经元**，激活函数用 Sigmoid，即前面的 OR 例子。
- 第 30 页：**两个神经元串联**，第一个用 **Rectifier function (ReLU)**，第二个用 **Sigmoid function** 并输出 $y$。
- 第 31 页：$x_1,x_2$ 都连到**两个 ReLU 神经元**，这两个神经元的输出再一起连到一个 **Sigmoid** 输出神经元：

$$
\begin{aligned}
h_1&=\operatorname{ReLU}(w_{11}x_1+w_{21}x_2+b_1)\\
h_2&=\operatorname{ReLU}(w_{12}x_1+w_{22}x_2+b_2)\\
y&=\sigma(v_1h_1+v_2h_2+c)
\end{aligned}
$$

$w_{ij}$ 是 $x_i$ 到隐藏神经元 $j$ 的权重，$v_j$ 是隐藏神经元 $j$ 到输出神经元的权重，$b_1,b_2,c$ 是偏置，共 9 个参数。

??? abstract "查看第 29–31 页原图（逐步展示）"
    ![L09 Slide 29](../assets/slides/L09/s029.jpg){ .slide loading=lazy }
    ![L09 Slide 30](../assets/slides/L09/s030.jpg){ .slide loading=lazy }
    ![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

### MLP 的一般结构：输入层、隐藏层、输出层 { #s32 }

![L09 Slide 32](../assets/slides/L09/s032.jpg){ .slide loading=lazy }

一般的 MLP 有三种层：

| 层 | 图中内容 | 作用 | 激活函数（课件标注） |
|---|---|---|---|
| **Input layer** | $x_1,\dots,x_5$ | 送入输入值，**不做计算** | 无 |
| **Hidden layer** | 5 个神经元 | 加权和 + 激活 | **Rectifier function (ReLU)** |
| **Output layer** | 4 个神经元，输出 $y_1,\dots,y_4$ | 产生最终输出 | **Sigmoid function** |

"Hidden" 的意思是：这一层的值在训练数据里**没有期望值**，训练时看不到。每个隐藏神经元把连到它的输入加权求和、加偏置得到 net，再过 ReLU。每个输出神经元把连到它的隐藏层输出加权求和、加偏置，再过 Sigmoid 得到 $y_k$。

### MLP 的优点 { #s33 }

![L09 Slide 33](../assets/slides/L09/s033.jpg){ .slide loading=lazy }

MLP 相比单个神经元的优点：

1. **Can solve**：既能解决**线性可分** (Linear separable) 问题（如 AND、OR），也能解决**非线性可分** (Non-linear separable) 问题（如 XOR）。
2. **A universal approximator（通用逼近器）**：已证明 MLP 能表示所有类型的函数 $y=f(x)$。

老师课上补充：有了隐藏层，网络能逼近很复杂的函数，例如 $y=\left(x^2+\frac{\sqrt{x}}{x+\cos x}\right)^{7/3}$，事先不需要知道公式，给足数据、调整权重就能拟合。

### 深度网络与深度学习 { #s34 }

![L09 Slide 34](../assets/slides/L09/s034.jpg){ .slide loading=lazy }

图还是上一页的 MLP，右侧两个气泡给出定义：

- 如果神经网络的**总层数非常多**，就叫 **deep network（深度网络）**，这是指模型结构。
- 用深度网络训练，再做**预测 (prediction)** 或**分类 (classification)**，这个过程叫 **deep learning（深度学习）**。

### 为什么深度学习这么流行 { #s35 }

![L09 Slide 35](../assets/slides/L09/s035.jpg){ .slide loading=lazy }

- 如今 "deep learning" 很流行，受学术界和工业界广泛关注，因为它能"神奇地" (magically) 解决很多问题。
- 一个可能的原因：深度网络与人脑"相似"。
- 另一个可能的原因：它能解决**不同类型**的问题，例如分类 (classification) 和预测 / 回归 (prediction/regression)。

## MLP 的训练：前向传播与反向传播 { #sec-1-mlp-training }

### 前向与反向的执行顺序：1 个、2 个、3 个神经元 { #s37 }
<span id="s38"></span><span id="s39"></span>

![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

页面顶部两个框定义训练的两步，与单个神经元相同：

- **Step 1 (Input Forward Propagation)**：根据输入和当前的权重、偏置算出输出 $y$。
- **Step 2 (Error Backward Propagation)**：根据输出 $y$ 和期望输出 $d$ 算误差 $d-y$，再更新变量。

三页依次展示不同结构下两步的执行顺序，红箭头上的编号就是顺序：

- **第 37 页，1 个神经元**：(1) Step 1 → (2) Step 2，即 OR 例子。
- **第 38 页，2 个神经元串联**：(1) 左节点 Step 1 → (2) 右节点 Step 1 → (3) 右节点 Step 2 → (4) 左节点 Step 2。
- **第 39 页，2 个隐藏节点 + 1 个输出节点**：(1)(2) 上、下隐藏节点 Step 1 → (3) 输出节点 Step 1 → (4) 输出节点 Step 2 → (5)(6) 上、下隐藏节点 Step 2。

气泡：*After we update the variables (of the right node), we could compute the error here with some "optimization" methods.* 只有输出节点有期望输出 $d$，隐藏节点没有期望值，它的误差要等右边的节点更新后，用 "optimization" 方法倒推出来（课件没给具体公式）。

??? abstract "查看第 37–39 页原图（逐步展示）"
    ![L09 Slide 37](../assets/slides/L09/s037.jpg){ .slide loading=lazy }
    ![L09 Slide 38](../assets/slides/L09/s038.jpg){ .slide loading=lazy }
    ![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

### 推广到一般 MLP：逐层前向，逐层反向 { #s40 }

![L09 Slide 40](../assets/slides/L09/s040.jpg){ .slide loading=lazy }

推广到一般 MLP（图中 5 个输入、5 个隐藏节点、4 个输出节点），右侧绿框给出顺序：

1. 对隐藏层的每个节点做 Step 1。
2. 对输出层的每个节点做 Step 1。
3. 对输出层的每个节点做 Step 2（用 "optimization" 方法）。
4. 对隐藏层的每个节点做 Step 2（用 "optimization" 方法）。

即 Step 1 逐层**从左到右**（输入 → 输出），Step 2 逐层**从右到左**（输出 → 输入）。老师课上说明，"optimization" 指用导数（多层时用链式法则）从输出误差反推每个权重该改多少。

## 本章知识点速查 { #summary }

| 内容 | 公式 / 定义 |
|---|---|
| net | $\text{net}=\sum_i w_ix_i+b$ |
| 激活函数 | 阈值 $y=1$ iff $\text{net}\ge0$，ReLU $\max(0,\text{net})$，Sigmoid $\frac{1}{1+e^{-\text{net}}}$，tanh $\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ |
| 更新规则 | $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$ |
| epoch | 所有数据点各处理一次（停止条件例：100 个 epoch） |
| MLP | hidden 用 ReLU、output 用 Sigmoid。Step 1 隐藏 → 输出，Step 2 输出 → 隐藏 |
