# L10 · 循环神经网络 (RNN)

!!! abstract "历年 Final 考到本章"
    [2019 Q5](../papers/final-2019.md#q5) · [2020 Q6(d)](../papers/final-2020.md#q6d) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4) · [2026 Q3(d)](../papers/final-2026.md#q3)

## 引入：为什么需要循环神经网络 { #sec-1-motivation }

### 回顾：神经网络一条一条地训练记录 { #s3 }
<span id="s4"></span><span id="s5"></span><span id="s6"></span><span id="s7"></span>

![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

先回顾普通神经网络 (Neural Network) 怎样训练。右上角是 OR 训练集，$x_1,x_2$ 是**输入属性 (Input attributes)**，$y$ 是**输出属性 (Output attribute)**，目标列记为 $d$。

- 第 3 页：从第一条记录开始训练 (We train the model starting from the first record)。
- 第 4–6 页：红箭头依次移到第 2、3、4 条记录。每条记录算出 $y$，与 $d$ 比较后更新权重（$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$）。
- 第 7 页：四条记录都用过一次（一个 **epoch**）后，再从第一条记录开始训练 (We train the model with the first record again)。

关键在于：每次更新只看当前这一条记录，与它在表中的前后记录无关。

??? abstract "查看第 3–7 页原图（逐步展示）"
    ![L10 Slide 3](../assets/slides/L10/s003.jpg){ .slide loading=lazy }
    ![L10 Slide 4](../assets/slides/L10/s004.jpg){ .slide loading=lazy }
    ![L10 Slide 5](../assets/slides/L10/s005.jpg){ .slide loading=lazy }
    ![L10 Slide 6](../assets/slides/L10/s006.jpg){ .slide loading=lazy }
    ![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

### NN 的隐含假设：记录相互独立 { #s8 }

![L10 Slide 8](../assets/slides/L10/s008.jpg){ .slide loading=lazy }

- 用一条记录训练模型，与用另一条记录训练模型是"独立"的 (independent)。
- 这等于**假设表中的记录相互独立**：预测 $y$ 只依赖本条记录的 $x_1,x_2$，与其他记录无关。

如果记录之间其实有依赖，普通神经网络就捕捉不到。

### 记录之间有依赖：引出 RNN { #s9 }

![L10 Slide 9](../assets/slides/L10/s009.jpg){ .slide loading=lazy }

- 有时当前记录与表中"之前" (previous) 的记录"相关" (related)。
- 因此表中的记录是"相互依赖"的 (dependent)。
- 我们希望模型也能捕捉这种"依赖" (dependency)。气泡：为此可以用一种新模型，叫 **recurrent neural network (RNN，循环神经网络)**。

这里的依赖指**不同记录（行）之间**的依赖，不是同一条记录内不同属性之间的相关。老师课上的例子是每 5 分钟记录一次的天气表（time、temperature、humidity 三列），每一行的温度、湿度都和前一行有关，所以记录不独立，要用 RNN。

!!! quote "2026 课上老师补充（23 Oct）"
    答题可加例子：*(e.g., time-series records such as the temperature every 5 minutes)*。

## RNN 的结构：带环的网络与展开表示 { #sec-1-rnn-structure }

### 把一条记录看成一个输入向量 { #s10 }
<span id="s11"></span><span id="s12"></span>

![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }

把输入的记号改成以"记录"为单位：

- 第 10 页：与前面相同的黑盒，两个输入属性 $x_1,x_2$，一个输出属性 $y$。
- 第 11 页：第 1 条记录的两个属性记为 $x_{1,1},x_{1,2}$，合起来是一个向量 $x_1$（**Record 1 (vector)**），对应输出记为 $y_1$。
- 第 12 页：直接画成一个**输入向量 (Input vector)** $x_1$ 进、一个输出 $y_1$ 出。

一般地，$x_t$ 是第 $t$ 条记录（时刻 $t$）的输入向量，$x_{t,j}$ 是它的第 $j$ 个属性，$y_t$ 是对应输出。注意第 3–7 页的 $x_1,x_2$ 是两个属性，从第 11 页起 $x_1,x_2$ 指第 1、2 条记录。

??? abstract "查看第 10–12 页原图（逐步展示）"
    ![L10 Slide 10](../assets/slides/L10/s010.jpg){ .slide loading=lazy }
    ![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }
    ![L10 Slide 12](../assets/slides/L10/s012.jpg){ .slide loading=lazy }

### RNN = 带环的神经网络 (Neural Network with a Loop) { #s13 }
<span id="s14"></span>

![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }

**Recurrent Neural Network (RNN)** 就是**带环的神经网络 (Neural Network with a Loop)**：图中从方框输出端绕回输入端的那条线就是环。它把上一时刻的处理结果送回来，作为当前时刻的输入之一，所以模型能"记住"之前的记录。第 14 页是同一张图的简化画法，方框里只写 RNN。

??? abstract "查看第 13–14 页原图"
    ![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }
    ![L10 Slide 14](../assets/slides/L10/s014.jpg){ .slide loading=lazy }

### RNN 的展开表示 (Unfolded representation) { #s15 }

![L10 Slide 15](../assets/slides/L10/s015.jpg){ .slide loading=lazy }

**Unfolded representation of RNN（展开表示）**：把环沿时间展开来画。

- 每个**时间戳 (Timestamp)** $t=1,2,3,\dots$ 处理一条记录，输入 $x_t$，输出 $y_t$。
- 方框之间向下的箭头把前一时刻的信息传给后一时刻，所以 $y_t$ 间接依赖 $x_1,\dots,x_{t-1}$。
- 图中每个方框都是**同一个 RNN**，各时刻共用同一组权重和偏置，它不是多层网络。

### 内部状态变量 (Internal state variable) { #s16 }

![L10 Slide 16](../assets/slides/L10/s016.jpg){ .slide loading=lazy }

展开图中时刻之间传递的东西叫**内部状态变量 (internal state variable)** $s_t$：

- 时刻 $t$ 的 RNN 输入当前记录 $x_t$ 和上一时刻的状态 $s_{t-1}$，输出 $y_t$，同时产生新状态 $s_t$ 传给时刻 $t+1$。
- $s_t$ 浓缩了 $x_1,\dots,x_t$ 的信息，就是模型的"记忆"。
- 初值 $s_0$ 在本章算例里取 0。

basic RNN、LSTM、GRU 都是这个框架，区别只在方框内部的结构。

### RNN 的局限 (Limitation) { #s18 }

![L10 Slide 18](../assets/slides/L10/s018.jpg){ .slide loading=lazy }

RNN 的局限 (Limitation)：

1. 它可能"记住" (memorize) 大量过去的事件 / 值。
2. 结构复杂，训练更耗时 (more time-consuming for training)。

这是 RNN 自身的局限，不是前面说的普通神经网络"假设记录独立"的缺点。

## 基本 RNN (Basic RNN) { #sec-1-basic-rnn }

### 基本 RNN：只有一个激活函数 { #s20 }

![L10 Slide 20](../assets/slides/L10/s020.jpg){ .slide loading=lazy }

**Basic RNN** 非常简单，只含**一个激活函数**（例如 **tanh** 或 **ReLU**），没有任何门。本课程的算例都用 tanh，$\tanh(z)=\frac{e^{2z}-1}{e^{2z}+1}$，值域 $(-1,1)$。

### 打开基本 RNN 的方框 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

逐步打开时刻 $t$ 的方框（上、下是时刻 $t-1$ 和 $t+1$ 的方框，$s_{t-1}$ 从上面传进来，$s_t$ 向下传出）：

- 第 21 页：把时刻 $t$ 的 RNN 方框放大。
- 第 22 页：方框标为 **Basic RNN**。
- 第 23 页：方框里面是一个**记忆单元 (Memory Unit)**。
- 第 24 页：记忆单元里只有一个**激活函数 (Activation Function)**，气泡说明通常是 "tanh" 或 "ReLU"（圈出了本课程用的 tanh）。$x_t$ 和 $s_{t-1}$ 一起进入激活函数，结果分成两路，一路作为输出 $y_t$，一路作为状态 $s_t$ 传给下一时刻，所以 $y_t=s_t$。

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L10 Slide 21](../assets/slides/L10/s021.jpg){ .slide loading=lazy }
    ![L10 Slide 22](../assets/slides/L10/s022.jpg){ .slide loading=lazy }
    ![L10 Slide 23](../assets/slides/L10/s023.jpg){ .slide loading=lazy }
    ![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

### 基本 RNN 的公式与参数 { #s25 }

![L10 Slide 25](../assets/slides/L10/s025.jpg){ .slide loading=lazy }

基本 RNN 的公式（页面左侧和气泡）：

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b),\qquad y_t=s_t
$$

- $[x_t,s_{t-1}]$ 是把当前输入向量和上一时刻状态拼接成的向量 $\begin{bmatrix}x_{t,1}\\x_{t,2}\\s_{t-1}\end{bmatrix}$。
- $W\cdot[\ldots]$ 是点积，得到一个数，加上偏置 $b$ 后取 tanh。
- 顶部绿框是本例参数：$W=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b=0.4$，共 4 个参数。

展开即

$$
s_t=\tanh\left(0.7\,x_{t,1}+0.3\,x_{t,2}+0.4\,s_{t-1}+0.4\right),\qquad y_t=s_t
$$

$W$ 的前两个分量乘两个属性，第 3 个分量乘**上一时刻状态 $s_{t-1}$**（不是目标值 $y$）。

### 训练两步：输入前向传播与误差反向传播 { #s26 }

![L10 Slide 26](../assets/slides/L10/s026.jpg){ .slide loading=lazy }

- 接下来要计算基本 RNN 中的（权重）值。
- 与神经网络一样，基本 RNN 的训练分两步：**Step 1 (Input Forward Propagation)** 和 **Step 2 (Error Backward Propagation)**。
- 下面只讲 Input Forward Propagation：给定 $W$、$b$、数据和初值，依次算出各时刻的 $s_t$、$y_t$ 和误差。
- Error Backward Propagation 可以交给现成的优化工具 (an existing optimization tool) 完成，与神经网络相同。

## 基本 RNN 算例 { #sec-1-basic-rnn-example }

### 算例数据：两个时间戳 { #s27 }

![L10 Slide 27](../assets/slides/L10/s027.jpg){ .slide loading=lazy }

算例有两个时间戳，用 basic RNN 训练：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

参数用上一页的 $W=(0.7,0.3,0.4)^{\top}$、$b=0.4$。后面 LSTM 和 GRU 的算例也用这份数据。

### t = 1：初始状态 y0 = s0 = 0 { #s28 }

![L10 Slide 28](../assets/slides/L10/s028.jpg){ .slide loading=lazy }

"When t = 1"：在时刻 1 的方框上方补画了时刻 0 (Timestamp = 0)。红圈标出的 $y_0$ 和 $s_0$ 是初值，下一页的表给出 $y_0=0$、$s_0=0$（$x_0$ 只是占位）。黄色虚线圈出的是 $t=1$ 要算的部分：$x_1$ 和 $s_0$ 进入激活函数，得到 $y_1$ 和 $s_1$。基本 RNN 只用到 $s_0$。

### t = 1：计算 s1、y1 与误差 { #s29 }

![L10 Slide 29](../assets/slides/L10/s029.jpg){ .slide loading=lazy }

红箭头指向 $t=1$ 的记录 $(0.1,0.4)$，目标 $y=0.3$，右侧表给出 $y_0=0$、$s_0=0$。**Step 1**：

$$
\begin{aligned}
s_1&=\tanh(W\cdot[x_1,s_0]+b)\\
&=\tanh\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.4\right)\\
&=\tanh(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)\\
&=\tanh(0.07+0.12+0+0.4)\\
&=\tanh(0.59)\\
&=0.5299
\end{aligned}
$$

$$
y_1=s_1=0.5299
$$

$$
\text{Error}=y_1-y=0.5299-0.3=0.2299
$$

误差定义为 $y_t-y$（预测值减目标值）。课件统一保留 4 位小数，后面直接用四舍五入后的值继续算。

### t = 2：把 s1 传下去，计算 s2、y2 与误差 { #s30 }
<span id="s31"></span>

![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

- 第 30 页：把 $t=1$ 的结果 $y_1=0.5299$、$s_1=0.5299$ 填进右侧"上一时刻"的表，准备传给 $t=2$。
- 第 31 页：红箭头移到 $t=2$ 的记录 $(0.7,0.9)$，目标 $y=0.5$。拼接向量的第 3 个分量换成 $s_1=0.5299$：

$$
\begin{aligned}
s_2&=\tanh(W\cdot[x_2,s_1]+b)\\
&=\tanh\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.5299\end{bmatrix}+0.4\right)\\
&=\tanh(0.7\cdot0.7+0.3\cdot0.9+0.4\cdot0.5299+0.4)\\
&=\tanh(0.49+0.27+0.21196+0.4)\\
&=\tanh(1.37196)\approx\tanh(1.3720)\\
&=0.8791
\end{aligned}
$$

$$
y_2=s_2=0.8791
$$

$$
\text{Error}=y_2-y=0.8791-0.5=0.3791
$$

??? abstract "查看第 30–31 页原图（逐步展示）"
    ![L10 Slide 30](../assets/slides/L10/s030.jpg){ .slide loading=lazy }
    ![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

## 传统 LSTM：动机与六个组件 { #sec-1-lstm-concepts }

### 基本 RNN 的缺点 (Disadvantage of Basic RNN) { #s33 }

![L10 Slide 33](../assets/slides/L10/s033.jpg){ .slide loading=lazy }

引入 **Traditional LSTM** 的原因是基本 RNN 的缺点 (Disadvantage of Basic RNN)：

1. 模型太"简单" (too simple)。
2. 不能很好地模拟人脑 (could not simulate our human brain too much)。
3. 不容易收敛 (not easy to converge)，即训练可能要很长时间。

### 内部状态变量与 LSTM 的名字 { #s34 }

![L10 Slide 34](../assets/slides/L10/s034.jpg){ .slide loading=lazy }

- 在讲"大脑"的细节之前先强调：有一个**内部状态变量 (internal state variable)** $s_t$ 专门存储记忆（一个值）。
- 接下来要讲的 RNN 叫 **LSTM (Long Short-Term Memory)** 模型。

LSTM 中 $s_t$ 与输出 $y_t$ 是两个不同的量（basic RNN 里 $y_t=s_t$）。

### 遗忘特征与输入特征 (Forget / Input Feature) { #s35 }

![L10 Slide 35](../assets/slides/L10/s035.jpg){ .slide loading=lazy }

LSTM 能模拟大脑的处理过程，它有以下特征：

- **Forget Feature（遗忘特征）**：能"决定"忘掉内部状态变量的一部分。
- **Input Feature（输入特征）**：
    - 能"决定"把输入变量的一部分输入模型。
    - 能"决定"输入的强度（即激活函数），称为输入的 "weight"。

这三个"决定"后面分别对应遗忘门 $f_t$、输入门 $i_t$、输入激活门 $a_t$。

### 输出特征 (Output Feature) { #s36 }

![L10 Slide 36](../assets/slides/L10/s036.jpg){ .slide loading=lazy }

- **Output Feature（输出特征）**：
    - 能"决定"输出的一部分。
    - 能"决定"输出的强度（即激活函数），称为输出的 "weight"。

这两个"决定"后面对应输出门 $o_t$ 和最终输出 $y_t=o_t\cdot\tanh(s_t)$ 里的 tanh。

### LSTM 的六个组件与六个门 { #s37 }

![L10 Slide 37](../assets/slides/L10/s037.jpg){ .slide loading=lazy }

LSTM 的"大脑"包括六个组件 (component)，每个组件对应一个门 (gate)：

| 组件 (component) | 课件气泡里的门名 | 变量 | 激活函数 |
|---|---|---|---|
| Forget component | Forget gate | $f_t$ | sigmoid |
| Input component | Input gate | $i_t$ | sigmoid |
| Input activation component | Input activation gate | $a_t$ | tanh |
| Internal state component | Input state gate（即 internal state gate） | $s_t$ | 无 |
| Output component | Output gate | $o_t$ | sigmoid |
| Final output component | Final output gate | $y_t$ | tanh |

接下来逐页把这六个门画进记忆单元。

## 传统 LSTM：逐门搭建结构图 { #sec-1-lstm-gates }

### LSTM 的外框：多了一条上一时刻输出的反馈线 { #s38 }
<span id="s39"></span><span id="s40"></span>

![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

把时刻 $t$ 的方框换成 LSTM：

- 第 38 页：与 basic RNN 相同的外框，时刻之间传 $s_{t-1}$、$s_t$。
- 第 39 页：方框标为 **Traditional LSTM**，并多了一条线：上一时刻的**输出** $y_{t-1}$ 也绕回来送进时刻 $t$。所以 LSTM 在时刻 $t$ 有三个输入 $x_t$、$s_{t-1}$、$y_{t-1}$，两个输出 $y_t$、$s_t$ **都传给下一时刻**。
- 第 40 页：方框里面是一个**记忆单元 (Memory Unit)**，接下来逐个画出其中的门。

LSTM 中 $y_t\neq s_t$，basic RNN 中 $y_t=s_t$ 且只传 $s$。

??? abstract "查看第 38–40 页原图（逐步展示）"
    ![L10 Slide 38](../assets/slides/L10/s038.jpg){ .slide loading=lazy }
    ![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }
    ![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

### 遗忘门 (Forget gate) { #s41 }

![L10 Slide 41](../assets/slides/L10/s041.jpg){ .slide loading=lazy }

第一个门是**遗忘门 (Forget gate)**：

$$
f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)
$$

- 红色虚线把上一时刻输出 $y_{t-1}$ 引入门中，与 $x_t$ 拼成 $[x_t,y_{t-1}]$。LSTM 所有门的输入都是这个向量，$W$ 的第 3 个分量乘 $y_{t-1}$。
- $\sigma$ 是 Sigmoid 函数 $\sigma(\text{net})=\frac{1}{1+e^{-\text{net}}}$（气泡），图中椭圆里显示成方框的符号就是 σ。
- $f_t\in(0,1)$ 是旧记忆的**保留比例**，后面乘在 $s_{t-1}$ 上。
- 本例参数：$W_f=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b_f=0.4$。

### 输入门 (Input gate) { #s42 }

![L10 Slide 42](../assets/slides/L10/s042.jpg){ .slide loading=lazy }

第二个门是**输入门 (Input gate)**（已讲过的遗忘门变成灰色）：

$$
i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)
$$

- 输入与遗忘门相同，都是 $[x_t,y_{t-1}]$，只是权重不同。
- $i_t\in(0,1)$ 决定**新内容写入记忆的比例**。
- 本例参数：$W_i=\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}$，$b_i=0.2$。

### 输入激活门 (Input activation gate) { #s43 }
<span id="s44"></span>

![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }

第三个门是**输入激活门 (Input activation gate)**：

$$
a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)
$$

- 激活函数换成 tanh（气泡给出 $\tanh(\text{net})=\frac{e^{2\,\text{net}}-1}{e^{2\,\text{net}}+1}$），所以 $a_t\in(-1,1)$。
- $a_t$ 是**候选的新记忆内容**，即"输入的强度"。
- 本例参数：$W_a=\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}$，$b_a=0.5$。
- 第 44 页是去掉气泡后的同一张图。

??? abstract "查看第 43–44 页原图"
    ![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }
    ![L10 Slide 44](../assets/slides/L10/s044.jpg){ .slide loading=lazy }

### 内部状态门 (Internal state gate) { #s45 }
<span id="s46"></span>

![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }

第四个是**内部状态门 (Internal state gate)**，它把前三个门的结果组合成新状态：

$$
\underbrace{s_t}_{\text{new memory}}=\underbrace{f_t\cdot s_{t-1}}_{\text{kept old memory}}+\underbrace{i_t\cdot a_t}_{\text{written new content}}
$$

- 图中右上的 "x" 把 $f_t$ 乘到 $s_{t-1}$ 上（保留的旧记忆），中间的 "x" 把 $i_t$ 乘到 $a_t$ 上（写入的新内容），"+" 把两部分相加得到 $s_t$，再向下传给下一时刻。
- 这一步**没有权重、没有激活函数**。乘 $f_t$ 的是 $s_{t-1}$，不是 $y_{t-1}$。
- $f_t=1,\ i_t=0$ 时 $s_t=s_{t-1}$（完全保留旧记忆），$f_t=0,\ i_t=1$ 时 $s_t=a_t$（完全换成新内容）。
- $s_t$ 不一定在 $(-1,1)$ 内。
- 第 46 页是去掉气泡后的同一张图。

??? abstract "查看第 45–46 页原图"
    ![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }
    ![L10 Slide 46](../assets/slides/L10/s046.jpg){ .slide loading=lazy }

### 输出门 (Output gate) { #s47 }

![L10 Slide 47](../assets/slides/L10/s047.jpg){ .slide loading=lazy }

第五个门是**输出门 (Output gate)**，气泡里写作 "Output state gate"：

$$
o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)
$$

- 输入同样是 $[x_t,y_{t-1}]$，激活函数是 sigmoid，$o_t\in(0,1)$ 决定**输出多少记忆**。
- $o_t$ 与 $s_t$ 无关。计算顺序按 $f\to i\to a\to s\to o\to y$。
- 本例参数：$W_o=\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}$，$b_o=0.3$。

### 最终输出门与完整的 LSTM 结构 { #s48 }
<span id="s49"></span>

![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

第六个是**最终输出门 (Final output gate)**，第 48 页气泡里写作 "Final Output state gate"：

$$
y_t=o_t\cdot\tanh(s_t)
$$

图中新算出的 $s_t$ 先过 tanh，再与 $o_t$ 相乘得到 $y_t$。$y_t$ 向右输出并传给下一时刻，$s_t$ 向下传给下一时刻。这一步也没有权重，且用的是**当前**的 $s_t$。

第 49 页是完整的 LSTM 结构，左侧列出全部六条公式：

$$
\begin{aligned}
f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f) && \text{forget gate}\\
i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i) && \text{input gate}\\
a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a) && \text{input activation gate}\\
s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t && \text{internal state gate}\\
o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o) && \text{output gate}\\
y_t&=o_t\cdot\tanh(s_t) && \text{final output gate}
\end{aligned}
$$

四个带权重的门各有 3 个权重和 1 个偏置，共 $4\times(3+1)=16$ 个参数（basic RNN 只有 4 个）。

??? abstract "查看第 48–49 页原图"
    ![L10 Slide 48](../assets/slides/L10/s048.jpg){ .slide loading=lazy }
    ![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

## 传统 LSTM 算例 { #sec-1-lstm-example }

### LSTM 的训练也分两步 { #s50 }

![L10 Slide 50](../assets/slides/L10/s050.jpg){ .slide loading=lazy }

与神经网络、basic RNN 一样，传统 LSTM 的训练也分 Step 1 (Input Forward Propagation) 和 Step 2 (Error Backward Propagation) 两步。下面只讲前向传播，反向传播可以交给现成的优化工具。

### 算例数据（与基本 RNN 相同） { #s51 }

![L10 Slide 51](../assets/slides/L10/s051.jpg){ .slide loading=lazy }

用与 basic RNN 相同的两时刻数据（$t=1$：$(0.1,0.4)$，$y=0.3$，$t=2$：$(0.7,0.9)$，$y=0.5$），改用传统 LSTM 训练。

### t = 1 的 LSTM：初值 y0 = s0 = 0 { #s52 }

![L10 Slide 52](../assets/slides/L10/s052.jpg){ .slide loading=lazy }

"When t = 1"：时刻 0 的 $y_0$ 和 $s_0$（红圈）是初值，都取 0。黄色虚线圈出 $t=1$ 要算的部分，记忆单元里标出了 $f_1,i_1,a_1,o_1$ 和输出 $y_1,s_1$。$y_0$ 进入四个门，拼接向量是 $[x_1,y_0]=(0.1,\ 0.4,\ 0)$，$s_0$ 只进入 $f_1\cdot s_0$。

### t = 1：遗忘门 f1 { #s53 }

![L10 Slide 53](../assets/slides/L10/s053.jpg){ .slide loading=lazy }

左上角列出六条公式，右侧是 $y_0=s_0=0$ 和四组参数，红箭头指向 $t=1$。先算遗忘门：

$$
\begin{aligned}
f_1&=\sigma(W_f\cdot[x_1,y_0]+b_f)\\
&=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)\\
&=\sigma(0.07+0.12+0+0.4)\\
&=\sigma(0.59)\\
&=\frac{1}{1+e^{-0.59}}=\frac{1}{1+0.5543}=\frac{1}{1.5543}\\
&=0.6434
\end{aligned}
$$

$s_0=0$，所以 $t=1$ 时 $f_1\cdot s_0=0$，遗忘门实际不起作用。

### t = 1：输入门 i1 { #s54 }

![L10 Slide 54](../assets/slides/L10/s054.jpg){ .slide loading=lazy }

输入门用同一个拼接向量 $[x_1,y_0]$，换成 $W_i$、$b_i$：

$$
\begin{aligned}
i_1&=\sigma(W_i\cdot[x_1,y_0]+b_i)\\
&=\sigma\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.2\right)\\
&=\sigma(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.2)\\
&=\sigma(0.02+0.12+0+0.2)\\
&=\sigma(0.34)\\
&=\frac{1}{1+e^{-0.34}}=\frac{1}{1+0.7118}=\frac{1}{1.7118}\\
&=0.5842
\end{aligned}
$$

### LSTM 例子 t=1（续）：输入激活门 a1 { #s55 }

![L10 Slide 55](../assets/slides/L10/s055.jpg){ .slide loading=lazy }

输入激活门用自己的 $W_a$、$b_a$，激活函数是 tanh：

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\tanh(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\tanh(0.04+0.08+0+0.5)=\tanh(0.62)\\
&=\frac{e^{1.24}-1}{e^{1.24}+1}=\frac{3.4556-1}{3.4556+1}=\frac{2.4556}{4.4556}\approx0.5511
\end{aligned}
$$

### LSTM 例子 t=1：更新内部状态 s1 { #s56 }

![L10 Slide 56](../assets/slides/L10/s056.jpg){ .slide loading=lazy }

用前三个门的结果和 $s_0=0$ 更新内部状态：

$$
\begin{aligned}
s_1&=f_1\cdot s_0+i_1\cdot a_1\\
&=0.6434\times0+0.5842\times0.5511\\
&=0+0.32195\approx0.3220
\end{aligned}
$$

### LSTM 例子 t=1：输出门 o1 { #s57 }

![L10 Slide 57](../assets/slides/L10/s057.jpg){ .slide loading=lazy }

输出门仍用 $[x_1,y_0]$，换成 $W_o$、$b_o$：

$$
\begin{aligned}
o_1&=\sigma\left(W_o\cdot[x_1,y_0]+b_o\right)
=\sigma\left(\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.3\right)\\
&=\sigma(0.8\times0.1+0.9\times0.4+0.2\times0+0.3)\\
&=\sigma(0.08+0.36+0+0.3)=\sigma(0.74)\\
&=\frac{1}{1+e^{-0.74}}=\frac{1}{1+0.4771}=\frac{1}{1.4771}\approx0.6770
\end{aligned}
$$

### LSTM 例子 t=1：最终输出 y1 { #s58 }

![L10 Slide 58](../assets/slides/L10/s058.jpg){ .slide loading=lazy }

最终输出用当前的 $s_1$：

$$
\begin{aligned}
y_1&=o_1\cdot\tanh(s_1)=0.6770\times\tanh(0.3220)\\
\tanh(0.3220)&=\frac{e^{0.644}-1}{e^{0.644}+1}=\frac{1.9041-1}{1.9041+1}=\frac{0.9041}{2.9041}\approx0.3113\\
y_1&\approx0.2107
\end{aligned}
$$

课件的 0.2107 是用未舍入的 $o_1$、$s_1$ 算的，直接用 $0.6770\times0.3113$ 会得 0.2108，属舍入误差。右下角汇总了 $t=1$ 的六个值：$f_1=0.6434$，$i_1=0.5842$，$a_1=0.5511$，$s_1=0.3220$，$o_1=0.6770$，$y_1=0.2107$。

### LSTM 例子 t=1：误差，以及把 y1、s1 传给下一时刻 { #s59 }
<span id="s60"></span>

![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }

- 第 59 页：$t=1$ 的误差 $\text{Error}=y_1-y=0.2107-0.3=-0.0893$。
- 第 60 页：把 $y_1=0.2107$、$s_1=0.3220$ 填进右上角"上一时刻"的表，两者都传给 $t=2$。四个门用 $y_1$，只有 $s_2$ 的公式用 $s_1$。

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }
    ![L10 Slide 60](../assets/slides/L10/s060.jpg){ .slide loading=lazy }

### LSTM 例子 t=2：遗忘门 f2 { #s61 }

![L10 Slide 61](../assets/slides/L10/s061.jpg){ .slide loading=lazy }

红箭头移到 $t=2$ 的记录 $(0.7,0.9)$，拼接向量变成 $[x_2,y_1]=(0.7,\ 0.9,\ 0.2107)$，第 3 个分量是 $y_1=0.2107$，不是 $s_1=0.3220$：

$$
\begin{aligned}
f_2&=\sigma\left(W_f\cdot[x_2,y_1]+b_f\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2107+0.4)\\
&=\sigma(0.49+0.27+0.08428+0.4)=\sigma(1.24428)\approx\sigma(1.2443)\\
&=\frac{1}{1+e^{-1.2443}}=\frac{1}{1+0.2881}=\frac{1}{1.2881}\approx0.7763
\end{aligned}
$$

### LSTM 例子 t=2：输入门 i2 { #s62 }

![L10 Slide 62](../assets/slides/L10/s062.jpg){ .slide loading=lazy }

输入门同样用 $[x_2,y_1]$，换成 $W_i$、$b_i$：

$$
\begin{aligned}
i_2&=\sigma\left(W_i\cdot[x_2,y_1]+b_i\right)
=\sigma\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.2\right)\\
&=\sigma(0.2\times0.7+0.3\times0.9+0.4\times0.2107+0.2)\\
&=\sigma(0.14+0.27+0.08428+0.2)=\sigma(0.69428)\approx\sigma(0.6943)\\
&=\frac{1}{1+e^{-0.6943}}=\frac{1}{1+0.4994}=\frac{1}{1.4994}\approx0.6669
\end{aligned}
$$

### LSTM 例子 t=2：输入激活门 a2 { #s63 }

![L10 Slide 63](../assets/slides/L10/s063.jpg){ .slide loading=lazy }

输入激活门用 $[x_2,y_1]$ 和 $W_a$、$b_a$，激活函数是 tanh：

$$
\begin{aligned}
a_2&=\tanh\left(W_a\cdot[x_2,y_1]+b_a\right)
=\tanh\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.5\right)\\
&=\tanh(0.4\times0.7+0.2\times0.9+0.1\times0.2107+0.5)\\
&=\tanh(0.28+0.18+0.02107+0.5)=\tanh(0.98107)\approx\tanh(0.9811)\\
&=\frac{e^{1.9622}-1}{e^{1.9622}+1}=\frac{7.1150-1}{7.1150+1}=\frac{6.1150}{8.1150}\approx0.7535
\end{aligned}
$$

### LSTM 例子 t=2：更新内部状态 s2 { #s64 }

![L10 Slide 64](../assets/slides/L10/s064.jpg){ .slide loading=lazy }

更新内部状态时乘 $f_2$ 的是上一时刻状态 $s_1=0.3220$，不是 $y_1=0.2107$。这是整个前向计算中唯一用到 $s_{t-1}$ 的地方：

$$
\begin{aligned}
s_2&=f_2\cdot s_1+i_2\cdot a_2\\
&=0.7763\times0.3220+0.6669\times0.7535\\
&=0.24997+0.50251=0.75248\approx0.7525
\end{aligned}
$$

### LSTM 例子 t=2：输出门 o2 { #s65 }

![L10 Slide 65](../assets/slides/L10/s065.jpg){ .slide loading=lazy }

输出门用 $[x_2,y_1]$ 和 $W_o$、$b_o$：

$$
\begin{aligned}
o_2&=\sigma\left(W_o\cdot[x_2,y_1]+b_o\right)
=\sigma\left(\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.3\right)\\
&=\sigma(0.8\times0.7+0.9\times0.9+0.2\times0.2107+0.3)\\
&=\sigma(0.56+0.81+0.04214+0.3)=\sigma(1.71214)\approx\sigma(1.7121)\\
&=\frac{1}{1+e^{-1.7121}}=\frac{1}{1+0.1805}=\frac{1}{1.1805}\approx0.8471
\end{aligned}
$$

### LSTM 例子 t=2：最终输出 y2 { #s66 }

![L10 Slide 66](../assets/slides/L10/s066.jpg){ .slide loading=lazy }

最终输出用当前的 $s_2=0.7525$：

$$
\begin{aligned}
\tanh(0.7525)&=\frac{e^{1.505}-1}{e^{1.505}+1}=\frac{4.5042-1}{4.5042+1}=\frac{3.5042}{5.5042}\approx0.6366\\
y_2&=o_2\cdot\tanh(s_2)=0.8471\times0.6366\approx0.5393
\end{aligned}
$$

### LSTM 例子 t=2：误差（LSTM 例子完结） { #s67 }

![L10 Slide 67](../assets/slides/L10/s067.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5393-0.5=0.0393
$$

右下角汇总了 $t=2$ 的六个值：$f_2=0.7763$，$i_2=0.6669$，$a_2=0.7535$，$s_2=0.7525$，$o_2=0.8471$，$y_2=0.5393$。

### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(a) · 传统 LSTM 前向传播（t = 3, 4） { #EX26-30Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(a)（30 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    **Q1 Recurrent Neural Network**

    We are given two data points with 4 different timestamps.

    At the timestamp t = 1, we have a data point (x1, x2, y) where (x1, x2) = (0.3, 0.6) and y = 0.2.

    At the timestamp t = 2, we have a data point (x1, x2, y) where (x1, x2) = (0.1, 1.0) and y = 0.5.

    At the timestamp t = 3, we have a data point (x1, x2, y) where (x1, x2) = (0.5, 0.7) and y = 0.7.

    At the timestamp t = 4, we have a data point (x1, x2, y) where (x1, x2) = (0.3, 0.2) and y = 0.8.

    Here, x1 and x2 are 2 input variables. y is the output variable.

    (a) Consider the traditional LSTM model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_f=\begin{bmatrix}0.1\\0.2\\0.5\end{bmatrix}\ b_f=0.1\qquad
    W_i=\begin{bmatrix}0.6\\0.3\\0.8\end{bmatrix}\ b_i=0.2\qquad
    W_a=\begin{bmatrix}0.4\\0.7\\0.1\end{bmatrix}\ b_a=0.3\qquad
    W_o=\begin{bmatrix}0.5\\0.8\\0.9\end{bmatrix}\ b_o=0.4
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. forget gate variable $f_t$
    2. input gate variable $i_t$
    3. input activation variable $a_t$
    4. internal state variable $s_t$
    5. output gate variable $o_t$
    6. final output variable $y_t$

    Suppose that $y_2 = 0.9$ and $s_2 = 0.7$.

    Consider the input forward propagation step only.

    (i) What are the values of the above status variables when t = 3 and when t = 4? Please show each answer up to 4 decimal places.

    (ii) What are the errors of the final output variables when t = 3 and when t = 4? Please show each answer up to 4 decimal places.

??? success "分步解析与答案"
    传统 LSTM 的六个公式：

    $$
    \begin{aligned}
    f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f), & i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i), & a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)\\
    s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t, & o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o), & y_t&=o_t\cdot\tanh(s_t)
    \end{aligned}
    $$

    题目直接给了 $y_2=0.9$、$s_2=0.7$，所以从 t = 3 开始算，t = 1、2 的数据用不到。误差 = 预测 − 真实 $=y_t-y$。

    **(i) t = 3**：输入向量 $[x_3,y_2]=(0.5,\ 0.7,\ 0.9)$。

    | 量 | 点积 + 偏置 | 激活 | 结果 |
    |---|---|---|---|
    | $f_3$ | $0.1(0.5)+0.2(0.7)+0.5(0.9)+0.1=0.74$ | $\sigma(0.74)=\frac{1}{1+0.4771}$ | **0.6770** |
    | $i_3$ | $0.6(0.5)+0.3(0.7)+0.8(0.9)+0.2=1.43$ | $\sigma(1.43)=\frac{1}{1+0.2393}$ | **0.8069** |
    | $a_3$ | $0.4(0.5)+0.7(0.7)+0.1(0.9)+0.3=1.08$ | $\tanh(1.08)=\frac{8.6711-1}{8.6711+1}$ | **0.7932** |
    | $s_3$ | $f_3 s_2+i_3a_3=0.6770(0.7)+0.8069(0.7932)$ | $0.4739+0.6400$ | **1.1139** |
    | $o_3$ | $0.5(0.5)+0.8(0.7)+0.9(0.9)+0.4=2.02$ | $\sigma(2.02)=\frac{1}{1+0.1327}$ | **0.8829** |
    | $y_3$ | $o_3\tanh(s_3)=0.8829\times\tanh(1.1139)$ | $0.8829\times 0.8054$ | **0.7111** |

    **(i) t = 4**：输入向量 $[x_4,y_3]=(0.3,\ 0.2,\ 0.7111)$。第三个分量用上一步算出的 $y_3$，不是标签 0.7。$s_4$ 用 $s_3=1.1139$。

    | 量 | 点积 + 偏置 | 激活 | 结果 |
    |---|---|---|---|
    | $f_4$ | $0.1(0.3)+0.2(0.2)+0.5(0.7111)+0.1=0.5256$ | $\sigma(0.5256)$ | **0.6284** |
    | $i_4$ | $0.6(0.3)+0.3(0.2)+0.8(0.7111)+0.2=1.0089$ | $\sigma(1.0089)$ | **0.7328** |
    | $a_4$ | $0.4(0.3)+0.7(0.2)+0.1(0.7111)+0.3=0.6311$ | $\tanh(0.6311)$ | **0.5588** |
    | $s_4$ | $f_4 s_3+i_4a_4=0.6284(1.1139)+0.7328(0.5588)$ | $0.7000+0.4095$ | **1.1095** |
    | $o_4$ | $0.5(0.3)+0.8(0.2)+0.9(0.7111)+0.4=1.35$ | $\sigma(1.35)$ | **0.7941** |
    | $y_4$ | $o_4\tanh(s_4)=0.7941\times\tanh(1.1095)$ | $0.7941\times 0.8039$ | **0.6384** |

    **(ii) 误差**：

    $$
    \text{t = 3:}\ \ y_3-y=0.7111-0.7=0.0111\qquad\qquad \text{t = 4:}\ \ y_4-y=0.6384-0.8=-0.1616
    $$

## 多层 LSTM / 多层 basic RNN { #sec-2-multi-layer-lstm }

### LSTM 与 basic RNN 也可以多层、多单元 { #s68 }

![L10 Slide 68](../assets/slides/L10/s068.jpg){ .slide loading=lazy }

与神经网络类似，LSTM（以及 basic RNN）也可以有**多层 (multiple layers)**，每层也可以有**多个记忆单元 (multiple memory units)**：把多层神经网络里的神经元换成记忆单元即可。

### 多层 RNN：从一个记忆单元到两层 { #s69 }
<span id="s70"></span><span id="s71"></span>

![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

**Multi-layer RNN**：上方是带环的 RNN 黑盒，下方是它的内部结构，三页逐步展开：

- 第 69 页：整个 RNN 就是**一个记忆单元 (Memory Unit)**，输入 $x_1,x_2$，输出 $y$。
- 第 70 页：两个记忆单元串联，即两层，每层一个单元。
- 第 71 页：第一层两个单元（都接 $x_1,x_2$），第二层一个单元输出 $y$。

图中每个圆圈都是一个记忆单元，有自己的 $W$、$b$，并各自把状态传给下一时刻。

??? abstract "查看第 69–71 页原图（逐步展示）"
    ![L10 Slide 69](../assets/slides/L10/s069.jpg){ .slide loading=lazy }
    ![L10 Slide 70](../assets/slides/L10/s070.jpg){ .slide loading=lazy }
    ![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

### 多层 RNN 的完整结构 { #s72 }

![L10 Slide 72](../assets/slides/L10/s072.jpg){ .slide loading=lazy }

完整的多层 RNN 有三种层：**Input layer**（$x_1,\dots,x_5$）、**Hidden layer**（5 个记忆单元）、**Output layer**（4 个记忆单元，输出 $y_1,\dots,y_4$）。拓扑与多层神经网络相同，只是每个圆圈换成记忆单元，对 basic RNN、LSTM、GRU 都适用。

## GRU（门控循环单元）的动机与结构 { #sec-2-gru-structure }

### GRU 是 LSTM 的简化变体 { #s74 }

![L10 Slide 74](../assets/slides/L10/s074.jpg){ .slide loading=lazy }

- **GRU (Gated Recurrent Unit，门控循环单元)** 是传统 LSTM 的一种变体 (variation)。
- 它的结构与传统 LSTM 相似，但更"简单" (simpler)。
- 介绍 GRU 之前，先看传统 LSTM 的性质。

### 传统 LSTM 的性质 { #s75 }

![L10 Slide 75](../assets/slides/L10/s075.jpg){ .slide loading=lazy }

传统 LSTM 的性质 (Properties of the traditional LSTM)：

1. 捕捉数据性质的能力更强 (greater power of capturing the properties in the data)，所以结果**通常更准确** (usually more accurate)。
2. 能"记住" (remember / memorize) **更长的序列** (longer sequences)。

### GRU 的优点 { #s76 }

![L10 Slide 76](../assets/slides/L10/s076.jpg){ .slide loading=lazy }

GRU 的结构比传统 LSTM 简单，因此有两个优点：

1. **训练时间更短** (The training time is shorter)。
2. **需要更少的数据点**就能捕捉数据的性质 (It requires fewer data points to capture the properties of the data)。

本章例子中 basic RNN 有 4 个参数，LSTM 有 16 个，GRU 有 12 个。反过来，上一页 LSTM 的两条性质就是 GRU 的缺点：准确度通常较低，记不住那么长的序列。

### GRU 没有内部状态变量 { #s77 }

![L10 Slide 77](../assets/slides/L10/s077.jpg){ .slide loading=lazy }

- 与传统 LSTM 不同，GRU **没有内部状态变量 $s_t$** 来存储记忆。
- 它把上一条记录的**预测目标值**（"predicted" target attribute value，即 $y_{t-1}$）经过一个叫 "**reset**" 的内部操作后，作为存储记忆的参考。

所以 GRU 时刻之间只传 $y_t$，算例只有初值 $y_0$，没有 $s_0$。

### GRU 的 Reset Feature 和 Input Feature { #s78 }

![L10 Slide 78](../assets/slides/L10/s078.jpg){ .slide loading=lazy }

GRU 同样模拟大脑的处理过程：

- **Reset Feature（重置特征）**：把上一条记录的预测目标值 $y_{t-1}$ 作为存储记忆的参考。对应后面的**重置门** $r_t$，它决定计算新内容时 $y_{t-1}$ 用多少。
- **Input Feature（输入特征）**：能"决定"输入的强度（即激活函数）。对应**输入激活门** $a_t$（tanh），"输入多少比例"交给更新门。

### GRU 的 Output Feature（由 update 决定比例） { #s79 }

![L10 Slide 79](../assets/slides/L10/s079.jpg){ .slide loading=lazy }

- **Output Feature（输出特征）**：把上一条记录的预测目标值 $y_{t-1}$ 的一部分，与"处理过的"输入变量（即 $a_t$）的一部分"组合" (combine) 起来作为输出。
- 气泡：这两部分的比例由 **update feature（更新特征）**决定，对应后面的更新门 $u_t$。$y_{t-1}$ 占 $1-u_t$，$a_t$ 占 $u_t$。

### GRU 的 4 个组件 { #s80 }

![L10 Slide 80](../assets/slides/L10/s080.jpg){ .slide loading=lazy }

GRU 的"大脑"包括四个组件，每个对应一个门：

| GRU 组件 (component) | 对应的门 (gate) | 输出 |
|---|---|---|
| Reset component | Reset gate（重置门） | $r_t$ |
| Input activation component | Input activation gate（输入激活门） | $a_t$ |
| Update component | Update gate（更新门） | $u_t$ |
| Final output component | Final output gate（最终输出门） | $y_t$ |

与 LSTM 的六个门对照：

| 传统 LSTM | GRU | 说明 |
|---|---|---|
| Forget gate $f_t$ + Input gate $i_t$ | Update gate $u_t$ | 保留旧值 $1-u_t$，写入新内容 $u_t$ |
| Input activation gate $a_t$ | Input activation gate $a_t$ | GRU 中 $y_{t-1}$ 先乘 $r_t$ |
| Internal state gate $s_t$ | （无） | GRU 没有内部状态 |
| Output gate $o_t$ | （无） | — |
| Final output gate $y_t$ | Final output gate $y_t$ | 公式不同 |
| （无） | Reset gate $r_t$ | GRU 新增 |

### 展开图对比：RNN → LSTM → GRU → GRU 的记忆单元 { #s81 }
<span id="s82"></span><span id="s83"></span><span id="s84"></span>

![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }

同一张外框图依次换成三种模型，看时刻之间传什么：

- 第 81 页 **RNN (basic RNN)**：只传 $s_{t-1}$、$s_t$（且 $y_t=s_t$）。
- 第 82 页 **Traditional LSTM**：传 $s$ 和 $y$ 两条线。
- 第 83 页 **GRU**：只有 $y_{t-1}$ 绕回来送进时刻 $t$，没有 $s$。
- 第 84 页：GRU 方框里面是一个**记忆单元 (Memory Unit)**，接下来逐个画出其中的四个门。

??? abstract "查看第 81–84 页原图（逐步展示）"
    ![L10 Slide 81](../assets/slides/L10/s081.jpg){ .slide loading=lazy }
    ![L10 Slide 82](../assets/slides/L10/s082.jpg){ .slide loading=lazy }
    ![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }
    ![L10 Slide 84](../assets/slides/L10/s084.jpg){ .slide loading=lazy }

### GRU 第 1 个门：重置门 r_t { #s85 }

![L10 Slide 85](../assets/slides/L10/s085.jpg){ .slide loading=lazy }

第一个门是**重置门 (Reset gate)**：

$$
r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)
$$

- 红色虚线把 $y_{t-1}$ 引入门中，与 $x_t$ 拼成 $[x_t,y_{t-1}]$，激活函数是 sigmoid（椭圆里显示成方框的符号就是 σ）。
- $r_t\in(0,1)$ 之后乘在 $y_{t-1}$ 上，决定计算新内容时参考多少上一时刻的预测。
- 本例参数：$W_r=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b_r=0.4$，与 LSTM 例子的 $W_f$、$b_f$ 相同。

### GRU 第 2 个门：输入激活门 a_t { #s86 }

![L10 Slide 86](../assets/slides/L10/s086.jpg){ .slide loading=lazy }

第二个门是**输入激活门 (Input activation gate)**：

$$
a_t=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)
$$

- 图中的 "x" 先把 $r_t$ 乘到 $y_{t-1}$ 上得到 $r_t\cdot y_{t-1}$，再和 $x_t$ 一起进入 tanh。
- 所以拼接向量的第 3 个分量是 $r_t\cdot y_{t-1}$，不是 $y_{t-1}$。重置门就是在这里起作用。
- $a_t\in(-1,1)$ 是处理过的输入（候选新内容）。
- 本例参数：$W_a=\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}$，$b_a=0.3$，与 LSTM 例子的 $W_a$、$b_a$ 不同。

### GRU 第 3 个门：更新门 u_t { #s87 }

![L10 Slide 87](../assets/slides/L10/s087.jpg){ .slide loading=lazy }

第三个门是**更新门 (Update gate)**：

$$
u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)
$$

- 输入用**原始的** $y_{t-1}$，不乘 $r_t$。
- $u_t\in(0,1)$ 决定 $y_{t-1}$ 与 $a_t$ 在输出中所占的比例。
- 本例参数：$W_u=\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}$，$b_u=0.5$。

### GRU 第 4 个门：最终输出门 y_t（完整结构） { #s88 }
<span id="s89"></span>

![L10 Slide 88](../assets/slides/L10/s088.jpg){ .slide loading=lazy }

第四个门是**最终输出门 (Final output gate)**：

$$
y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
$$

图中 $u_t$ 分两路：一路直接乘 $a_t$，另一路经过 "1-" 变成 $1-u_t$，再乘红色虚线引入的 $y_{t-1}$，"+" 把两部分相加得到 $y_t$。$y_t$ 是 $y_{t-1}$ 与 $a_t$ 的加权平均，介于两者之间，没有 tanh，也没有输出门。

第 89 页是完整的 GRU 结构，左侧列出四条公式：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
\end{aligned}
$$

??? abstract "查看第 88–89 页原图（逐步展示）"
    ![L10 Slide 88](../assets/slides/L10/s088.jpg){ .slide loading=lazy }
    ![L10 Slide 89](../assets/slides/L10/s089.jpg){ .slide loading=lazy }

## GRU 前向传播例子 { #sec-2-gru-example }

### GRU 的训练也分两步 { #s90 }

![L10 Slide 90](../assets/slides/L10/s090.jpg){ .slide loading=lazy }

与神经网络一样，GRU 的训练也分 Step 1 (Input Forward Propagation) 和 Step 2 (Error Backward Propagation) 两步。下面只算前向传播，反向传播可以交给现成的优化工具。

### GRU 例子：同一份两时刻数据 { #s91 }

![L10 Slide 91](../assets/slides/L10/s091.jpg){ .slide loading=lazy }

仍用同一份两时刻数据（$t=1$：$(0.1,0.4)$，$y=0.3$，$t=2$：$(0.7,0.9)$，$y=0.5$），改用 GRU 训练。

### GRU 例子：t=1 时的展开图 { #s92 }

![L10 Slide 92](../assets/slides/L10/s092.jpg){ .slide loading=lazy }

"When t = 1"：时刻 0 只有 $y_0$（红圈）作为初值，取 0。GRU **只需 $y_0$，没有 $s_0$**。黄色虚线圈出 $t=1$ 要算的 $r_1,a_1,u_1$ 和输出 $y_1$。

### GRU 例子 t=1：重置门 r1 { #s93 }

![L10 Slide 93](../assets/slides/L10/s093.jpg){ .slide loading=lazy }

左上角是四条公式，右侧绿框汇总三组参数，红箭头指向 $t=1$，$y_0=0$。拼接向量是 $[x_1,y_0]=(0.1,\ 0.4,\ 0)$：

$$
\begin{aligned}
r_1&=\sigma\left(W_r\cdot[x_1,y_0]+b_r\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.1+0.3\times0.4+0.4\times0+0.4)\\
&=\sigma(0.07+0.12+0+0.4)=\sigma(0.59)\\
&=\frac{1}{1+e^{-0.59}}=\frac{1}{1+0.5543}=\frac{1}{1.5543}\approx0.6434
\end{aligned}
$$

参数和输入都与 LSTM 例子的遗忘门相同，所以 $r_1=f_1=0.6434$。

### GRU 例子 t=1：输入激活门 a1 { #s94 }

![L10 Slide 94](../assets/slides/L10/s094.jpg){ .slide loading=lazy }

第 3 个分量是 $r_1\cdot y_0=0.6434\times0=0$，所以 $t=1$ 时重置门不起作用：

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,\ r_1\cdot y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0.6434\times0\end{bmatrix}+0.3\right)\\
&=\tanh(0.2\times0.1+0.3\times0.4+0.4\times0+0.3)\\
&=\tanh(0.02+0.12+0+0.3)=\tanh(0.44)\\
&=\frac{e^{0.88}-1}{e^{0.88}+1}=\frac{2.4109-1}{2.4109+1}=\frac{1.4109}{3.4109}\approx0.4136
\end{aligned}
$$

### GRU 例子 t=1：更新门 u1 { #s95 }

![L10 Slide 95](../assets/slides/L10/s095.jpg){ .slide loading=lazy }

更新门的第 3 个分量用 $y_0$ 本身，不乘 $r_1$：

$$
\begin{aligned}
u_1&=\sigma\left(W_u\cdot[x_1,y_0]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\sigma(0.04+0.08+0+0.5)=\sigma(0.62)\\
&=\frac{1}{1+e^{-0.62}}=\frac{1}{1+0.5379}=\frac{1}{1.5379}\approx0.6502
\end{aligned}
$$

### GRU 例子 t=1：最终输出 y1 { #s96 }

![L10 Slide 96](../assets/slides/L10/s096.jpg){ .slide loading=lazy }

$$
\begin{aligned}
y_1&=(1-u_1)\cdot y_0+u_1\cdot a_1\\
&=(1-0.6502)\times0+0.6502\times0.4136\\
&\approx0.2690
\end{aligned}
$$

$y_0=0$，所以 $y_1$ 只剩 $u_1\cdot a_1$。课件的 0.2690 是用未舍入的 $u_1$、$a_1$ 算的，直接用 $0.6502\times0.4136$ 会得 0.2689，属舍入误差。

### GRU 例子 t=1：误差，以及把 y1 传给下一时刻 { #s97 }
<span id="s98"></span>

![L10 Slide 97](../assets/slides/L10/s097.jpg){ .slide loading=lazy }

- 第 97 页：$t=1$ 的误差 $\text{Error}=y_1-y=0.2690-0.3=-0.0310$。
- 第 98 页：只把 **$y_1=0.2690$** 填进右上角"上一时刻"的表传给 $t=2$，GRU 没有 $s_1$ 要传。

??? abstract "查看第 97–98 页原图（逐步展示）"
    ![L10 Slide 97](../assets/slides/L10/s097.jpg){ .slide loading=lazy }
    ![L10 Slide 98](../assets/slides/L10/s098.jpg){ .slide loading=lazy }

### GRU 例子 t=2：重置门 r2 { #s99 }

![L10 Slide 99](../assets/slides/L10/s099.jpg){ .slide loading=lazy }

红箭头移到 $t=2$ 的记录 $(0.7,0.9)$，拼接向量变成 $[x_2,y_1]=(0.7,\ 0.9,\ 0.2690)$：

$$
\begin{aligned}
r_2&=\sigma\left(W_r\cdot[x_2,y_1]+b_r\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2690\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2690+0.4)\\
&=\sigma(0.49+0.27+0.1076+0.4)=\sigma(1.2676)\\
&=\frac{1}{1+e^{-1.2676}}=\frac{1}{1+0.2815}=\frac{1}{1.2815}\approx0.7803
\end{aligned}
$$

### GRU 例子 t=2：输入激活门 a2（重置门第一次真正起作用） { #s100 }

![L10 Slide 100](../assets/slides/L10/s100.jpg){ .slide loading=lazy }

现在 $y_1\neq0$，重置门第一次真正起作用。先算第 3 个分量：

$$
r_2\cdot y_1=0.7803\times0.2690=0.20990\approx0.2099
$$

$$
\begin{aligned}
a_2&=\tanh\left(W_a\cdot[x_2,\ r_2\cdot y_1]+b_a\right)
=\tanh\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2099\end{bmatrix}+0.3\right)\\
&=\tanh(0.2\times0.7+0.3\times0.9+0.4\times0.2099+0.3)\\
&=\tanh(0.14+0.27+0.08396+0.3)=\tanh(0.79396)\approx\tanh(0.7940)\\
&\approx0.6606
\end{aligned}
$$

课件的 0.6606 是对未舍入的净输入 0.79396 求 tanh 得到的，对 0.7940 求 tanh 会得 0.6607，属舍入误差。

### GRU 例子 t=2：更新门 u2 { #s101 }

![L10 Slide 101](../assets/slides/L10/s101.jpg){ .slide loading=lazy }

更新门用原始的 $y_1=0.2690$：

$$
\begin{aligned}
u_2&=\sigma\left(W_u\cdot[x_2,y_1]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2690\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.7+0.2\times0.9+0.1\times0.2690+0.5)\\
&=\sigma(0.28+0.18+0.0269+0.5)=\sigma(0.9869)\\
&=\frac{1}{1+e^{-0.9869}}=\frac{1}{1+0.3727}=\frac{1}{1.3727}\approx0.7285
\end{aligned}
$$

### GRU 例子 t=2：最终输出 y2 { #s102 }

![L10 Slide 102](../assets/slides/L10/s102.jpg){ .slide loading=lazy }

$1-u_2$ 乘上一时刻输出 $y_1$，$u_2$ 乘新内容 $a_2$：

$$
\begin{aligned}
y_2&=(1-u_2)\cdot y_1+u_2\cdot a_2\\
&=(1-0.7285)\times0.2690+0.7285\times0.6606\\
&=0.2715\times0.2690+0.48125\\
&=0.07303+0.48125=0.55428\approx0.5543
\end{aligned}
$$

### GRU 例子 t=2：误差（GRU 例子完结） { #s103 }

![L10 Slide 103](../assets/slides/L10/s103.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5543-0.5=0.0543
$$

右下角汇总了 $t=2$ 的四个值：$r_2=0.7803$，$a_2=0.6606$，$u_2=0.7285$，$y_2=0.5543$。

### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(b) · GRU 前向传播（t = 3, 4） { #EX26-30Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(b)（30 Oct）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    （数据同 Q1(a)：t = 1: (x1, x2) = (0.3, 0.6), y = 0.2；t = 2: (0.1, 1.0), y = 0.5；t = 3: (0.5, 0.7), y = 0.7；t = 4: (0.3, 0.2), y = 0.8。）

    (b) Consider the GRU model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_r=\begin{bmatrix}0.3\\0.2\\0.5\end{bmatrix}\ b_r=0.3\qquad
    W_a=\begin{bmatrix}0.6\\0.1\\0.8\end{bmatrix}\ b_a=0.2\qquad
    W_u=\begin{bmatrix}0.6\\0.5\\0.1\end{bmatrix}\ b_u=0.1
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. reset gate variable $r_t$
    2. input activation variable $a_t$
    3. update gate variable $u_t$
    4. final output variable $y_t$

    Suppose that $y_2 = 0.9$.

    Consider the input forward propagation step only.

    (i) What are the values of the above status variables when t = 3 and when t = 4? Please show each answer up to 4 decimal places.

    (ii) What are the errors of the final output variables when t = 3 and when t = 4? Please show each answer up to 4 decimal places.

??? success "分步解析与答案"
    GRU 的四个公式：

    $$
    \begin{aligned}
    r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r), & a_t&=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)\\
    u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u), & y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    \end{aligned}
    $$

    计算顺序是 $r_t\to r_t\cdot y_{t-1}\to a_t\to u_t\to y_t$。$r_t$ 只乘在 $a_t$ 输入的第三个分量上，$r_t$、$u_t$ 用原始的 $y_{t-1}$。GRU 没有内部状态 $s_t$，只需要 $y_2=0.9$。

    **(i) t = 3**：$[x_3,y_2]=(0.5,\ 0.7,\ 0.9)$。

    | 量 | 计算 | 结果 |
    |---|---|---|
    | $r_3$ | $\sigma(0.3(0.5)+0.2(0.7)+0.5(0.9)+0.3)=\sigma(1.04)$ | **0.7389** |
    | $r_3\cdot y_2$ | $0.7389\times 0.9$ | 0.6650 |
    | $a_3$ | $\tanh(0.6(0.5)+0.1(0.7)+0.8(0.6650)+0.2)=\tanh(1.1020)$ | **0.8012** |
    | $u_3$ | $\sigma(0.6(0.5)+0.5(0.7)+0.1(0.9)+0.1)=\sigma(0.84)$ | **0.6985** |
    | $y_3$ | $(1-0.6985)(0.9)+0.6985(0.8012)=0.2714+0.5596$ | **0.8310** |

    **(i) t = 4**：$[x_4,y_3]=(0.3,\ 0.2,\ 0.8310)$，第三个分量是 GRU 刚算出的 $y_3$。

    | 量 | 计算 | 结果 |
    |---|---|---|
    | $r_4$ | $\sigma(0.3(0.3)+0.2(0.2)+0.5(0.8310)+0.3)=\sigma(0.8455)$ | **0.6996** |
    | $r_4\cdot y_3$ | $0.6996\times 0.8310$ | 0.5814 |
    | $a_4$ | $\tanh(0.6(0.3)+0.1(0.2)+0.8(0.5814)+0.2)=\tanh(0.8651)$ | **0.6989** |
    | $u_4$ | $\sigma(0.6(0.3)+0.5(0.2)+0.1(0.8310)+0.1)=\sigma(0.4631)$ | **0.6137** |
    | $y_4$ | $(1-0.6137)(0.8310)+0.6137(0.6989)=0.3210+0.4289$ | **0.7499** |

    **(ii) 误差**（预测 − 真实）：

    $$
    \text{t = 3:}\ \ 0.8310-0.7=0.1310\qquad\qquad \text{t = 4:}\ \ 0.7499-0.8=-0.0501
    $$

### ✍️ 练习 · 历年作业 HW2 Q9 · LSTM 与 GRU 前向传播（t = 1, 2）及模型比较 { #PHW2-Q9 }

<span class="src src-hwpast">历年作业 HW2 Q9</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    We are given two data points with 2 different timestamps.

    At the timestamp t = 1, we have a data point (x₁, x₂, y) where (x₁, x₂) = (0.3, 0.6) and y = 0.2.

    At the timestamp t = 2, we have a data point (x₁, x₂, y) where (x₁, x₂) = (0.1, 1.0) and y = 0.4.

    Here, x₁ and x₂ are 2 input variables. y is the output variable.

    (a) Consider the traditional LSTM model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_f=\begin{bmatrix}0.7\\0.4\\0.1\end{bmatrix},\ b_f=0.1\qquad
    W_i=\begin{bmatrix}0.2\\0.6\\0.7\end{bmatrix},\ b_i=0.4\qquad
    W_a=\begin{bmatrix}0.3\\0.2\\0.1\end{bmatrix},\ b_a=0.3\qquad
    W_o=\begin{bmatrix}0.6\\0.3\\0.1\end{bmatrix},\ b_o=0.2
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. forget gate variable $f_t$
    2. input gate variable $i_t$
    3. input activation variable $a_t$
    4. internal state variable $s_t$
    5. output gate variable $o_t$
    6. final output variable $y_t$

    Suppose that y₀ = 0 and s₀ = 0.

    Consider the input forward propagation step only.

    (i) What are the values of the above status variables when t = 1 and when t = 2? Please show each answer up to 4 decimal places.

    (ii) What are the errors of the final output variables when t = 1 and when t = 2? Please show each answer up to 4 decimal places.

    (b) Consider the GRU model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_r=\begin{bmatrix}0.5\\0.2\\0.3\end{bmatrix},\ b_r=0.2\qquad
    W_a=\begin{bmatrix}0.2\\0.4\\0.1\end{bmatrix},\ b_a=0.1\qquad
    W_u=\begin{bmatrix}0.1\\0.3\\0.2\end{bmatrix},\ b_u=0.1
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. reset gate variable $r_t$
    2. input activation variable $a_t$
    3. update gate variable $u_t$
    4. final output variable $y_t$

    Suppose that y₀ = 0.

    Consider the input forward propagation step only.

    (i) What are the values of the above status variables when t = 1 and when t = 2? Please show each answer up to 4 decimal places.

    (ii) What are the errors of the final output variables when t = 1 and when t = 2? Please show each answer up to 4 decimal places.

    (c) What are the advantages and the disadvantages of the GRU model compared with the traditional LSTM model?

    (d) What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

??? success "分步解析与答案"
    (a)(b) 按 LSTM、GRU 的前向公式逐个时刻计算，从 $y_0=0$ 开始，LSTM 还有 $s_0=0$。(c)(d) 是课件原话。

    **(a)(i) LSTM，t = 1**：$[x_1,y_0]=(0.3,\ 0.6,\ 0)$。$y_0=0$，每个点积的第三项都是 0。$s_0=0$，所以 $s_1$ 只剩 $i_1a_1$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $f_1$ | $\sigma(0.7\cdot 0.3+0.4\cdot 0.6+0.1\cdot 0+0.1)=\sigma(0.55)$ | **0.6341** |
    | $i_1$ | $\sigma(0.2\cdot 0.3+0.6\cdot 0.6+0.7\cdot 0+0.4)=\sigma(0.82)$ | **0.6942** |
    | $a_1$ | $\tanh(0.3\cdot 0.3+0.2\cdot 0.6+0.1\cdot 0+0.3)=\tanh(0.51)$ | **0.4699** |
    | $s_1$ | $f_1\cdot s_0+i_1\cdot a_1=0.6341\cdot 0+0.6942\cdot 0.4699$ | **0.3262** |
    | $o_1$ | $\sigma(0.6\cdot 0.3+0.3\cdot 0.6+0.1\cdot 0+0.2)=\sigma(0.56)$ | **0.6365** |
    | $y_1$ | $o_1\cdot\tanh(s_1)=0.6365\cdot\tanh(0.3262)=0.6365\times 0.3151$ | **0.2006** |

    **(a)(i) LSTM，t = 2**：$[x_2,y_1]=(0.1,\ 1.0,\ 0.2006)$，第三个分量是刚算出的 $y_1$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $f_2$ | $\sigma(0.7\cdot 0.1+0.4\cdot 1.0+0.1\cdot 0.2006+0.1)=\sigma(0.5901)$ | **0.6434** |
    | $i_2$ | $\sigma(0.2\cdot 0.1+0.6\cdot 1.0+0.7\cdot 0.2006+0.4)=\sigma(1.1604)$ | **0.7614** |
    | $a_2$ | $\tanh(0.3\cdot 0.1+0.2\cdot 1.0+0.1\cdot 0.2006+0.3)=\tanh(0.5501)$ | **0.5006** |
    | $s_2$ | $f_2\cdot s_1+i_2\cdot a_2=0.6434\cdot 0.3262+0.7614\cdot 0.5006$ | **0.5910** |
    | $o_2$ | $\sigma(0.6\cdot 0.1+0.3\cdot 1.0+0.1\cdot 0.2006+0.2)=\sigma(0.5801)$ | **0.6411** |
    | $y_2$ | $o_2\cdot\tanh(s_2)=0.6411\cdot\tanh(0.5910)=0.6411\times 0.5306$ | **0.3402** |

    **(a)(ii)** 误差 = 预测 − 真实。error at t = 1：$y_1-y=0.2006-0.2=0.0006$，error at t = 2：$y_2-y=0.3402-0.4=-0.0598$。

    **(b)(i) GRU，t = 1**：$[x_1,y_0]=(0.3,\ 0.6,\ 0)$。$y_0=0$，所以 $r_1\cdot y_0=0$，$y_1$ 只剩 $u_1a_1$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $r_1$ | $\sigma(0.5\cdot 0.3+0.2\cdot 0.6+0.3\cdot 0+0.2)=\sigma(0.47)$ | **0.6154** |
    | $a_1$ | $\tanh(W_a\cdot[0.3,\ 0.6,\ r_1\cdot 0]+b_a)=\tanh(0.2\cdot 0.3+0.4\cdot 0.6+0.1\cdot 0+0.1)=\tanh(0.4)$ | **0.3799** |
    | $u_1$ | $\sigma(0.1\cdot 0.3+0.3\cdot 0.6+0.2\cdot 0+0.1)=\sigma(0.31)$ | **0.5769** |
    | $y_1$ | $(1-u_1)\cdot y_0+u_1\cdot a_1=(1-0.5769)\cdot 0+0.5769\cdot 0.3799$ | **0.2192** |

    **(b)(i) GRU，t = 2**：$[x_2,y_1]=(0.1,\ 1.0,\ 0.2192)$。$r_2$、$u_2$ 用原始的 $y_1$，$a_2$ 的第三个分量用 $r_2\cdot y_1$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $r_2$ | $\sigma(0.5\cdot 0.1+0.2\cdot 1.0+0.3\cdot 0.2192+0.2)=\sigma(0.5158)$ | **0.6262** |
    | $a_2$ | $\tanh(W_a\cdot[0.1,\ 1.0,\ r_2\cdot y_1]+b_a)$，其中 $r_2\cdot y_1=0.6262\times 0.2192=0.1373$，$\tanh(0.2\cdot 0.1+0.4\cdot 1.0+0.1\cdot 0.1373+0.1)=\tanh(0.5337)$ | **0.4882** |
    | $u_2$ | $\sigma(0.1\cdot 0.1+0.3\cdot 1.0+0.2\cdot 0.2192+0.1)=\sigma(0.4538)$ | **0.6116** |
    | $y_2$ | $(1-u_2)\cdot y_1+u_2\cdot a_2=(1-0.6116)\cdot 0.2192+0.6116\cdot 0.4882$ | **0.3837** |

    **(b)(ii)** error at t = 1：$0.2192-0.2=0.0192$，error at t = 2：$0.3837-0.4=-0.0163$。

    **(c)** GRU 结构更简单：4 个组件、没有内部状态 $s_t$，LSTM 有 6 个组件。参数少，所以训练快、需要的数据少，但捕捉数据性质的能力也弱。官方答案：

    - The advantages of the GRU model:
        1. The training time is shorter.
        2. It requires fewer data points to capture the properties of the data.
    - The disadvantages of the GRU model:
        1. It has a lower power of capturing the properties in the data. Thus, the result generated by GRU is usually less accurate than the traditional LSTM model.
        2. It could not "remember" or "memorize" longer sequences compared with the traditional LSTM model.

    **(d) 官方答案**：The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

## 多层 GRU { #sec-2-multi-layer-gru }

### GRU 也可以多层、多单元 { #s104 }

![L10 Slide 104](../assets/slides/L10/s104.jpg){ .slide loading=lazy }

与神经网络类似，GRU 也可以有**多层 (multiple layers)**，每层也可以有**多个记忆单元 (multiple memory units)**，做法与多层 LSTM 相同。

### 多层 GRU：从一个记忆单元到两层 { #s105 }
<span id="s106"></span><span id="s107"></span>

![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

三张图与前面多层 LSTM 的展开过程相同，只是每个圆圈换成 GRU 记忆单元：

- 第 105 页：整个 RNN 就是一个记忆单元，输入 $x_1,x_2$，输出 $y$。
- 第 106 页：两个记忆单元串联成两层，每层一个单元。
- 第 107 页：第一层两个单元（都接 $x_1,x_2$），第二层一个单元输出 $y$。

每个 GRU 单元有自己的 $W_r,W_a,W_u$ 和偏置，各自只把 $y$ 传给下一时刻。

??? abstract "查看第 105–107 页原图（逐步展示）"
    ![L10 Slide 105](../assets/slides/L10/s105.jpg){ .slide loading=lazy }
    ![L10 Slide 106](../assets/slides/L10/s106.jpg){ .slide loading=lazy }
    ![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

### 多层 GRU 的完整结构 { #s108 }

![L10 Slide 108](../assets/slides/L10/s108.jpg){ .slide loading=lazy }

完整的多层 GRU 同样有三种层：**Input layer**（$x_1,\dots,x_5$）、**Hidden layer**（5 个 GRU 记忆单元）、**Output layer**（4 个 GRU 记忆单元，输出 $y_1,\dots,y_4$），拓扑与多层 LSTM 完全相同。

## 本章知识点速查 { #summary }

### 三个模型的公式

- **Basic RNN**：$s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$，$y_t=s_t$。
- **LSTM**：$f_t,i_t,o_t=\sigma(W_{f/i/o}\cdot[x_t,y_{t-1}]+b_{f/i/o})$，$a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$，$s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$，$y_t=o_t\cdot\tanh(s_t)$。
- **GRU**：$r_t,u_t=\sigma(W_{r/u}\cdot[x_t,y_{t-1}]+b_{r/u})$，$a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$，$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$。

### 三个模型对比

| | Basic RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 组件/门 | 1 个激活函数 | 6 个：forget, input, input activation, internal state, output, final output | 4 个：reset, input activation, update, final output |
| 传给下一时刻 | $s_t$（$y_t=s_t$） | $s_t$ 和 $y_t$ | $y_t$ |
