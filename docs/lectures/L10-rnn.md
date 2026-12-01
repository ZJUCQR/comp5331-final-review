# L10 · 循环神经网络 (RNN)

!!! abstract "历年 Final 考到本章"
    [2019 Q5](../papers/final-2019.md#q5) · [2020 Q6(d)](../papers/final-2020.md#q6d) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4)

## 引入：为什么需要循环神经网络 { #sec-1-motivation }

### 回顾：神经网络一条一条地训练记录 { #s3 }
<span id="s4"></span><span id="s5"></span><span id="s6"></span><span id="s7"></span>

![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 3–7 页原图（逐步展示）"
    ![L10 Slide 3](../assets/slides/L10/s003.jpg){ .slide loading=lazy }
    ![L10 Slide 4](../assets/slides/L10/s004.jpg){ .slide loading=lazy }
    ![L10 Slide 5](../assets/slides/L10/s005.jpg){ .slide loading=lazy }
    ![L10 Slide 6](../assets/slides/L10/s006.jpg){ .slide loading=lazy }
    ![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

NN 逐条记录训练（$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$），全部记录用一次为一个 **epoch**；每次更新只看当前记录。

### NN 的隐含假设：记录相互独立 { #s8 }

![L10 Slide 8](../assets/slides/L10/s008.jpg){ .slide loading=lazy }

NN **假设记录相互独立**：预测 $y=f(x_1,x_2)$ 只依赖本条记录。

!!! tip "考点（2022 Final Q3(a)、2020 Final Q6(d)、历年 HW2 Q9(d)）"
    问法："What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?"

    *The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related to (dependent on) other records, e.g., the current record is related to the previous records. Thus, the neural network could not capture this "dependent" scenario well. The recurrent neural network can capture this dependency.*

### 记录之间有依赖：引出 RNN { #s9 }

![L10 Slide 9](../assets/slides/L10/s009.jpg){ .slide loading=lazy }

当前记录与**之前**的记录相关（dependent）时，用 **RNN** 捕捉这种依赖。

!!! quote "2026 课上老师补充（23 Oct）"
    例：每 5 分钟记录一次的天气表（time, temperature, humidity），每行依赖前一行（记录 dependent）→ 用 RNN。答题可加例子：*(e.g., time-series records such as the temperature every 5 minutes)*。

## RNN 的结构：带环的网络与展开表示 { #sec-1-rnn-structure }

### 把一条记录看成一个输入向量 { #s10 }
<span id="s11"></span><span id="s12"></span>

![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10–12 页原图（逐步展示）"
    ![L10 Slide 10](../assets/slides/L10/s010.jpg){ .slide loading=lazy }
    ![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }
    ![L10 Slide 12](../assets/slides/L10/s012.jpg){ .slide loading=lazy }

记号：$x_t$ = 第 $t$ 条记录（时刻 $t$）的输入向量，如 $x_1=(x_{1,1},x_{1,2})=(0.1,0.4)$；$x_{t,j}$ 为其第 $j$ 个属性；$y_t$ 为对应输出。

!!! warning "易错点：同一个记号前后意思变了"
    第 3–7 页 $x_1,x_2$ 是**两个属性**；第 11 页起 $x_1,x_2$ 是**第 1、2 条记录（向量）**，属性记为 $x_{1,1},x_{1,2}$。

### RNN = 带环的神经网络 (Neural Network with a Loop) { #s13 }
<span id="s14"></span>

![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }
    ![L10 Slide 14](../assets/slides/L10/s014.jpg){ .slide loading=lazy }

!!! tip "考点"
    一句话定义："*A recurrent neural network (RNN) is a neural network with a loop: the information produced at the previous timestamp is fed back as part of the input at the current timestamp, so that the dependency among records can be captured.*"

### RNN 的展开表示 (Unfolded representation) { #s15 }

![L10 Slide 15](../assets/slides/L10/s015.jpg){ .slide loading=lazy }

环沿时间轴展开：每个时间戳处理一条记录，$y_t$ 间接依赖 $x_1,\ldots,x_{t-1}$；所有方框是**同一个 RNN**（不是多层网络），$W$、$b$ 各时刻共享。

### 内部状态变量 (Internal state variable) { #s16 }

![L10 Slide 16](../assets/slides/L10/s016.jpg){ .slide loading=lazy }

时刻 $t$ 输入 $x_t$ 和**内部状态变量 (internal state variable)** $s_{t-1}$，输出 $y_t$ 和 $s_t$（传给 $t+1$）；$s_t$ 即"记忆"，初值 $s_0$（算例取 0）。

### RNN 的局限 (Limitation) { #s18 }

![L10 Slide 18](../assets/slides/L10/s018.jpg){ .slide loading=lazy }

!!! warning "易错点"
    **NN 相比 RNN 的缺点**（第 8 页：假设记录独立）≠ **RNN 自身的局限**（本页：记很多历史值、训练耗时）；2020 Final Q6(d) 问前者。

## 基本 RNN (Basic RNN) { #sec-1-basic-rnn }

### 基本 RNN：只有一个激活函数 { #s20 }

![L10 Slide 20](../assets/slides/L10/s020.jpg){ .slide loading=lazy }

基本 RNN 只有**一个激活函数**（tanh 或 ReLU），没有门；本课程算例用 tanh。

### 打开基本 RNN 的方框 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L10 Slide 21](../assets/slides/L10/s021.jpg){ .slide loading=lazy }
    ![L10 Slide 22](../assets/slides/L10/s022.jpg){ .slide loading=lazy }
    ![L10 Slide 23](../assets/slides/L10/s023.jpg){ .slide loading=lazy }
    ![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

$x_t$、$s_{t-1}$ 一起过 tanh，输出同时作为 $y_t$ 和 $s_t$（$y_t=s_t$）。

### 基本 RNN 的公式与参数 { #s25 }

![L10 Slide 25](../assets/slides/L10/s025.jpg){ .slide loading=lazy }

参数 $W=(0.7,0.3,0.4)^{\top}$，$b=0.4$：

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b),\qquad y_t=s_t
$$

$[x_t,s_{t-1}]=(x_{t,1},x_{t,2},s_{t-1})$：$W$ 的第 3 个分量乘**上一时刻状态 $s_{t-1}$**（不是目标值 $y$）。参数 4 个。

!!! tip "考点"
    写出基本 RNN 的公式（English）："*In the basic RNN, $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ and $y_t=s_t$, where $[x_t,s_{t-1}]$ is the concatenation of the current input vector $x_t$ and the previous internal state $s_{t-1}$, $W$ is the weight vector and $b$ is the bias.*"

### 训练两步：输入前向传播与误差反向传播 { #s26 }

![L10 Slide 26](../assets/slides/L10/s026.jpg){ .slide loading=lazy }

**Step 1 (Input Forward Propagation)**：固定 $W$、$b$ 算 $s_t$、$y_t$ 和误差；**Step 2 (Error Backward Propagation)**：更新权重，交给现成优化工具。**只考 Step 1。**

## 基本 RNN 算例 { #sec-1-basic-rnn-example }

### 算例数据：两个时间戳 { #s27 }

![L10 Slide 27](../assets/slides/L10/s027.jpg){ .slide loading=lazy }

参数同上；同一数据也用于 LSTM、GRU 算例。

### t = 1：初始状态 y0 = s0 = 0 { #s28 }

![L10 Slide 28](../assets/slides/L10/s028.jpg){ .slide loading=lazy }

初值 $y_0=s_0=0$（基本 RNN 只用 $s_0$，LSTM/GRU 还要用 $y_0$）。

!!! warning "易错点"
    题目从中间时刻开始（2019、2022 Final 直接问 $t=3$）时，用题目给的 $y_2$、$s_2$，不能用 0。

### t = 1：计算 s1、y1 与误差 { #s29 }

![L10 Slide 29](../assets/slides/L10/s029.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s_1&=\tanh(W\cdot[x_1,s_0]+b)=\tanh(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\tanh(0.59)=0.5299=y_1\\
\text{Error}&=y_1-y=0.5299-0.3=0.2299
\end{aligned}
$$

保留 4 位小数，后续用舍入后的值继续算（课件、官方答案均如此）。

### t = 2：把 s1 传下去，计算 s2、y2 与误差 { #s30 }
<span id="s31"></span>

![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 30–31 页原图（逐步展示）"
    ![L10 Slide 30](../assets/slides/L10/s030.jpg){ .slide loading=lazy }
    ![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s_2&=\tanh(W\cdot[x_2,s_1]+b)=\tanh(0.7\cdot0.7+0.3\cdot0.9+0.4\cdot0.5299+0.4)=\tanh(1.3720)=0.8791=y_2\\
\text{Error}&=y_2-y=0.8791-0.5=0.3791
\end{aligned}
$$

第 3 个分量是 $s_1=0.5299$（不是目标值 0.3）；误差 $=y_t-y$（预测减目标）。

## 传统 LSTM：动机与六个组件 { #sec-1-lstm-concepts }

### 基本 RNN 的缺点 (Disadvantage of Basic RNN) { #s33 }

![L10 Slide 33](../assets/slides/L10/s033.jpg){ .slide loading=lazy }

基本 RNN 不能选择性地遗忘或记住；LSTM 用"门"模拟这些"决定"。

!!! tip "考点"
    "*What is the disadvantage of the basic RNN?*"

    *The basic RNN model is too simple. It could not simulate our human brain too much. It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the model).*

### 内部状态变量与 LSTM 的名字 { #s34 }

![L10 Slide 34](../assets/slides/L10/s034.jpg){ .slide loading=lazy }

$s_t$ 专门存储记忆；**LSTM = Long Short-Term Memory**，其中 $s_t\neq y_t$。

### 遗忘特征与输入特征 (Forget / Input Feature) { #s35 }

![L10 Slide 35](../assets/slides/L10/s035.jpg){ .slide loading=lazy }

| 特征 | 对应的门 | 变量 | 作用 |
|---|---|---|---|
| 忘掉一部分状态 | 遗忘门 | $f_t\in(0,1)$ | 旧记忆保留 $f_t\cdot s_{t-1}$ |
| 输入一部分输入 | 输入门 | $i_t\in(0,1)$ | 新内容写入的比例 |
| 输入的强度 | 输入激活门 | $a_t\in(-1,1)$ | 新内容本身（候选记忆） |

### 输出特征 (Output Feature) { #s36 }

![L10 Slide 36](../assets/slides/L10/s036.jpg){ .slide loading=lazy }

对应输出门 $o_t\in(0,1)$ 与 $y_t=o_t\cdot\tanh(s_t)$。

### LSTM 的六个组件与六个门 { #s37 }

![L10 Slide 37](../assets/slides/L10/s037.jpg){ .slide loading=lazy }

| 组件 (component) | 课件气泡里的门名 | 变量 | 公式（第 41–48 页） | 激活函数 |
|---|---|---|---|---|
| Forget component | Forget gate | $f_t$ | $\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)$ | sigmoid |
| Input component | Input gate | $i_t$ | $\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)$ | sigmoid |
| Input activation component | Input activation gate | $a_t$ | $\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$ | tanh |
| Internal state component | Input state gate（应为 Internal state gate） | $s_t$ | $f_t\cdot s_{t-1}+i_t\cdot a_t$ | 无 |
| Output component | Output gate | $o_t$ | $\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)$ | sigmoid |
| Final output component | Final output gate | $y_t$ | $o_t\cdot\tanh(s_t)$ | tanh |

!!! tip "考点"
    "*List the components (gates) of the traditional LSTM.*"

    *Forget gate, input gate, input activation gate, internal state gate, output gate and final output gate.*

## 传统 LSTM：逐门搭建结构图 { #sec-1-lstm-gates }

### LSTM 的外框：多了一条上一时刻输出的反馈线 { #s38 }
<span id="s39"></span><span id="s40"></span>

![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 38–40 页原图（逐步展示）"
    ![L10 Slide 38](../assets/slides/L10/s038.jpg){ .slide loading=lazy }
    ![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }
    ![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

LSTM 时刻 $t$ 有**三个输入** $x_t$、$s_{t-1}$、$y_{t-1}$；$y_t$、$s_t$ **都传给下一时刻**（$y_t\neq s_t$）。

### 遗忘门 (Forget gate) { #s41 }

![L10 Slide 41](../assets/slides/L10/s041.jpg){ .slide loading=lazy }

$W_f=(0.7,0.3,0.4)^{\top}$，$b_f=0.4$：

$$
f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)
$$

$f_t\in(0,1)$ 是旧记忆 $s_{t-1}$ 的**保留比例**。

!!! warning "易错点"
    LSTM 所有门（$f,i,a,o$）的输入都是 $[x_t,y_{t-1}]$：第 3 分量乘 $y_{t-1}$，不是 $s_{t-1}$。

### 输入门 (Input gate) { #s42 }

![L10 Slide 42](../assets/slides/L10/s042.jpg){ .slide loading=lazy }

$W_i=(0.2,0.3,0.4)^{\top}$，$b_i=0.2$：

$$
i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)
$$

### 输入激活门 (Input activation gate) { #s43 }
<span id="s44"></span>

![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }

??? abstract "查看第 43–44 页原图"
    ![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }
    ![L10 Slide 44](../assets/slides/L10/s044.jpg){ .slide loading=lazy }

$W_a=(0.4,0.2,0.1)^{\top}$，$b_a=0.5$：

$$
a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)
$$

### 内部状态门 (Internal state gate) { #s45 }
<span id="s46"></span>

![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图"
    ![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }
    ![L10 Slide 46](../assets/slides/L10/s046.jpg){ .slide loading=lazy }

内部状态门**没有权重、没有激活函数**（"$\cdot$" 为逐元素乘）：

$$
s_t=\underbrace{f_t\cdot s_{t-1}}_{\text{kept old memory}}+\underbrace{i_t\cdot a_t}_{\text{written new content}}
$$

乘 $f_t$ 的是 **$s_{t-1}$**（门的输入才用 $y_{t-1}$）；$s_t$ **不一定**在 $(-1,1)$ 内（EX07 官方答案 $s_3=1.1139$）。

### 输出门 (Output gate) { #s47 }

![L10 Slide 47](../assets/slides/L10/s047.jpg){ .slide loading=lazy }

$W_o=(0.8,0.9,0.2)^{\top}$，$b_o=0.3$：

$$
o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)
$$

计算顺序：$f\to i\to a\to s\to o\to y$。

### 最终输出门与完整的 LSTM 结构 { #s48 }
<span id="s49"></span>

![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

??? abstract "查看第 48–49 页原图"
    ![L10 Slide 48](../assets/slides/L10/s048.jpg){ .slide loading=lazy }
    ![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

最终输出门：$y_t=o_t\cdot\tanh(s_t)$（用**当前** $s_t$；$s_t$、$y_t$ 两式无权重）。完整公式：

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

共 $4\times(3+1)=16$ 个参数（基本 RNN 4 个）。

!!! tip "考点"
    默写 6 条公式并说明各门作用（English）：

    - *Forget gate $f_t$ decides what portion of the previous internal state $s_{t-1}$ to keep.*
    - *Input gate $i_t$ decides what portion of the input to store.*
    - *Input activation gate $a_t$ computes the strength (weight) of the input (the candidate value).*
    - *Internal state gate: $s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$.*
    - *Output gate $o_t$ decides what portion of the output to produce.*
    - *Final output gate: $y_t=o_t\cdot\tanh(s_t)$.*

## 传统 LSTM 算例 { #sec-1-lstm-example }

### LSTM 的训练也分两步 { #s50 }

![L10 Slide 50](../assets/slides/L10/s050.jpg){ .slide loading=lazy }

### 算例数据（与基本 RNN 相同） { #s51 }

![L10 Slide 51](../assets/slides/L10/s051.jpg){ .slide loading=lazy }

### t = 1 的 LSTM：初值 y0 = s0 = 0 { #s52 }

![L10 Slide 52](../assets/slides/L10/s052.jpg){ .slide loading=lazy }

$[x_1,y_0]=(0.1,0.4,0)$ 进四个门；$s_0$ 只进 $f_1\cdot s_0$。

### t = 1：遗忘门 f1 { #s53 }

![L10 Slide 53](../assets/slides/L10/s053.jpg){ .slide loading=lazy }

$$
f_1=\sigma(W_f\cdot[x_1,y_0]+b_f)=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\sigma(0.59)=0.6434
$$

$s_0=0$，故 $t=1$ 时 $f_1\cdot s_0=0$。

### t = 1：输入门 i1 { #s54 }

![L10 Slide 54](../assets/slides/L10/s054.jpg){ .slide loading=lazy }

$$
i_1=\sigma(W_i\cdot[x_1,y_0]+b_i)=\sigma(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.2)=\sigma(0.34)=0.5842
$$

### LSTM 例子 t=1（续）：输入激活门 a1 { #s55 }

![L10 Slide 55](../assets/slides/L10/s055.jpg){ .slide loading=lazy }

$$
a_1=\tanh(W_a\cdot[x_1,y_0]+b_a)=\tanh(0.4\cdot0.1+0.2\cdot0.4+0.1\cdot0+0.5)=\tanh(0.62)=0.5511
$$

### LSTM 例子 t=1：更新内部状态 s1 { #s56 }

![L10 Slide 56](../assets/slides/L10/s056.jpg){ .slide loading=lazy }

$$
s_1=f_1\cdot s_0+i_1\cdot a_1=0.6434\times0+0.5842\times0.5511=0.3220
$$

### LSTM 例子 t=1：输出门 o1 { #s57 }

![L10 Slide 57](../assets/slides/L10/s057.jpg){ .slide loading=lazy }

$$
o_1=\sigma(W_o\cdot[x_1,y_0]+b_o)=\sigma(0.8\cdot0.1+0.9\cdot0.4+0.2\cdot0+0.3)=\sigma(0.74)=0.6770
$$

### LSTM 例子 t=1：最终输出 y1 { #s58 }

![L10 Slide 58](../assets/slides/L10/s058.jpg){ .slide loading=lazy }

$$
y_1=o_1\cdot\tanh(s_1)=0.6770\times\tanh(0.3220)=0.6770\times0.3113=0.2108
$$

课件写 0.2107（用未舍入值），属舍入误差，两者算出的 $y_2$ 都是 0.5393。

### LSTM 例子 t=1：误差，以及把 y1、s1 传给下一时刻 { #s59 }
<span id="s60"></span>

![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }
    ![L10 Slide 60](../assets/slides/L10/s060.jpg){ .slide loading=lazy }

$$
\text{Error}=y_1-y=0.2107-0.3=-0.0893
$$

$y_1=0.2107$、$s_1=0.3220$ 都传给 $t=2$：4 个门用 $y_1$，只有 $s_2$ 用 $s_1$。

### LSTM 例子 t=2：遗忘门 f2 { #s61 }

![L10 Slide 61](../assets/slides/L10/s061.jpg){ .slide loading=lazy }

$$
f_2=\sigma(W_f\cdot[x_2,y_1]+b_f)=\sigma(0.7\cdot0.7+0.3\cdot0.9+0.4\cdot0.2107+0.4)=\sigma(1.2443)=0.7763
$$

### LSTM 例子 t=2：输入门 i2 { #s62 }

![L10 Slide 62](../assets/slides/L10/s062.jpg){ .slide loading=lazy }

$$
i_2=\sigma(W_i\cdot[x_2,y_1]+b_i)=\sigma(0.2\cdot0.7+0.3\cdot0.9+0.4\cdot0.2107+0.2)=\sigma(0.6943)=0.6669
$$

### LSTM 例子 t=2：输入激活门 a2 { #s63 }

![L10 Slide 63](../assets/slides/L10/s063.jpg){ .slide loading=lazy }

$$
a_2=\tanh(W_a\cdot[x_2,y_1]+b_a)=\tanh(0.4\cdot0.7+0.2\cdot0.9+0.1\cdot0.2107+0.5)=\tanh(0.9811)=0.7535
$$

### LSTM 例子 t=2：更新内部状态 s2 { #s64 }

![L10 Slide 64](../assets/slides/L10/s064.jpg){ .slide loading=lazy }

$$
s_2=f_2\cdot s_1+i_2\cdot a_2=0.7763\times0.3220+0.6669\times0.7535=0.7525
$$

### LSTM 例子 t=2：输出门 o2 { #s65 }

![L10 Slide 65](../assets/slides/L10/s065.jpg){ .slide loading=lazy }

$$
o_2=\sigma(W_o\cdot[x_2,y_1]+b_o)=\sigma(0.8\cdot0.7+0.9\cdot0.9+0.2\cdot0.2107+0.3)=\sigma(1.7121)=0.8471
$$

### LSTM 例子 t=2：最终输出 y2 { #s66 }

![L10 Slide 66](../assets/slides/L10/s066.jpg){ .slide loading=lazy }

$$
y_2=o_2\cdot\tanh(s_2)=0.8471\times\tanh(0.7525)=0.8471\times0.6366=0.5393
$$

### LSTM 例子 t=2：误差（LSTM 例子完结） { #s67 }

![L10 Slide 67](../assets/slides/L10/s067.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5393-0.5=0.0393
$$

!!! tip "考点：LSTM 前向传播计算题"
    每个时刻先写 *"At t = 1, the input vector is $[x_1,y_0]=(0.1,0.4,0)$."*，再按 $f\to i\to a\to s\to o\to y\to$ Error 逐门写（公式 → 净输入 → 4 位小数），最后写 *"$y_1$ and $s_1$ are passed to timestamp 2."*

### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(a) · 传统 LSTM 前向传播（t = 3, 4） { #EX26-30Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(a)（30 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[遗忘门 (Forget gate)](#s41)、[输入门 (Input gate)](#s42)、[输入激活门 (Input activation gate)](#s43)、[内部状态门 (Internal state gate)](#s45)、[输出门 (Output gate)](#s47)、[最终输出门与完整的 LSTM 结构](#s48)、[LSTM 例子 t=2：误差（LSTM 例子完结）](#s67)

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
    题目给了 $y_2=0.9$、$s_2=0.7$，直接从 t = 3 算；误差 $=y_t-y$。

    **t = 3**：输入向量 $[x_3,y_2]=(0.5,\ 0.7,\ 0.9)$。

    | 量 | 点积 + 偏置 | 激活 | 结果 |
    |---|---|---|---|
    | $f_3$ | $0.1(0.5)+0.2(0.7)+0.5(0.9)+0.1=0.74$ | $\sigma(0.74)=\frac{1}{1+0.4771}$ | **0.6770** |
    | $i_3$ | $0.6(0.5)+0.3(0.7)+0.8(0.9)+0.2=1.43$ | $\sigma(1.43)=\frac{1}{1+0.2393}$ | **0.8069** |
    | $a_3$ | $0.4(0.5)+0.7(0.7)+0.1(0.9)+0.3=1.08$ | $\tanh(1.08)=\frac{8.6711-1}{8.6711+1}$ | **0.7932** |
    | $s_3$ | $f_3 s_2+i_3a_3=0.6770(0.7)+0.8069(0.7932)$ | $0.4739+0.6400$ | **1.1139** |
    | $o_3$ | $0.5(0.5)+0.8(0.7)+0.9(0.9)+0.4=2.02$ | $\sigma(2.02)=\frac{1}{1+0.1327}$ | **0.8829** |
    | $y_3$ | $o_3\tanh(s_3)=0.8829\times\tanh(1.1139)$ | $0.8829\times 0.8054$ | **0.7111** |

    **t = 4**：输入向量 $[x_4,y_3]=(0.3,\ 0.2,\ 0.7111)$（用上一步算出的 $y_3$，不是标签 0.7）。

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

    **考场标准答法（English）**：*For t = 3, the input vector is [x3, y2] = (0.5, 0.7, 0.9): f3 = σ(0.74) = 0.6770, i3 = σ(1.43) = 0.8069, a3 = tanh(1.08) = 0.7932, s3 = f3·s2 + i3·a3 = 1.1139, o3 = σ(2.02) = 0.8829, y3 = o3·tanh(s3) = 0.7111, error = 0.7111 − 0.7 = 0.0111. For t = 4, the input vector is [x4, y3] = (0.3, 0.2, 0.7111): f4 = 0.6284, i4 = 0.7328, a4 = 0.5588, s4 = 1.1095, o4 = 0.7941, y4 = 0.6384, error = 0.6384 − 0.8 = −0.1616.*

## 多层 LSTM / 多层 basic RNN { #sec-2-multi-layer-lstm }

### LSTM 与 basic RNN 也可以多层、多单元 { #s68 }

![L10 Slide 68](../assets/slides/L10/s068.jpg){ .slide loading=lazy }

LSTM（及 basic RNN、GRU）也可有**多层**、每层**多个记忆单元**。

### 多层 RNN：从一个记忆单元到两层 { #s69 }
<span id="s70"></span><span id="s71"></span>

![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 69–71 页原图（逐步展示）"
    ![L10 Slide 69](../assets/slides/L10/s069.jpg){ .slide loading=lazy }
    ![L10 Slide 70](../assets/slides/L10/s070.jpg){ .slide loading=lazy }
    ![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

每个记忆单元有自己的 $W,b$ 和传给下一时刻的 $s$、$y$。

### 多层 RNN 的完整结构 { #s72 }

![L10 Slide 72](../assets/slides/L10/s072.jpg){ .slide loading=lazy }

!!! tip "考点"
    简答题可能问：*Can an LSTM have more than one memory unit?* 答：*Yes. Similar to a neural network, an LSTM (or a basic RNN / GRU) can have multiple layers (input layer, hidden layers, output layer), and each layer can contain multiple memory units. Each memory unit performs the LSTM computation and keeps its own state over timestamps.*

## GRU（门控循环单元）的动机与结构 { #sec-2-gru-structure }

### GRU 是 LSTM 的简化变体 { #s74 }

![L10 Slide 74](../assets/slides/L10/s074.jpg){ .slide loading=lazy }

**GRU (Gated Recurrent Unit)**：传统 LSTM 的变体，结构相似但更简单。

### 传统 LSTM 的性质 { #s75 }

![L10 Slide 75](../assets/slides/L10/s075.jpg){ .slide loading=lazy }

### GRU 的优点 { #s76 }

![L10 Slide 76](../assets/slides/L10/s076.jpg){ .slide loading=lazy }

GRU 结构更简单（参数：本章 Basic RNN 4、LSTM 16、GRU 12）→ 训练时间更短、需要更少数据点。

!!! tip "考点：LSTM vs GRU 的取舍（常考简答）"
    *LSTM has a greater power of capturing the properties in the data, so its result is usually more accurate, and it can memorize longer sequences. GRU is simpler, so its training time is shorter and it requires fewer data points to capture the properties of the data.*

### GRU 没有内部状态变量 { #s77 }

![L10 Slide 77](../assets/slides/L10/s077.jpg){ .slide loading=lazy }

GRU **没有内部状态变量 $s_t$**；它把上一条记录的**预测**目标值 $y_{t-1}$ 经 **reset** 操作后作为存储记忆的参考。

!!! warning "易错点"
    "GRU 没有 internal state variable" 是判断题高频点：只传 $y_t$，计算题只有 $y_0$，**没有 $s_0$**。

### GRU 的 Reset Feature 和 Input Feature { #s78 }

![L10 Slide 78](../assets/slides/L10/s078.jpg){ .slide loading=lazy }

- **Reset Feature** → 重置门 $r_t$：决定计算新内容时用多少 $y_{t-1}$。
- **Input Feature** → 输入激活门 $a_t$（tanh），只决定输入强度；"输入多少比例"交给更新门。

### GRU 的 Output Feature（由 update 决定比例） { #s79 }

![L10 Slide 79](../assets/slides/L10/s079.jpg){ .slide loading=lazy }

**Output Feature**：$y_{t-1}$ 与 $a_t$ 的比例由更新门 $u_t$ 决定：

$$
y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
$$

### GRU 的 4 个组件 { #s80 }

![L10 Slide 80](../assets/slides/L10/s080.jpg){ .slide loading=lazy }

| 传统 LSTM | GRU | 说明 |
|---|---|---|
| Forget gate $f_t$ + Input gate $i_t$ | Update gate $u_t$ | 留旧 $1-u_t$、放新 $u_t$ |
| Input activation gate $a_t$ | Input activation gate $a_t$ | GRU 中 $y_{t-1}$ 先乘 $r_t$ |
| Internal state gate $s_t$ | （无） | GRU 无内部状态 |
| Output gate $o_t$ | （无） | — |
| Final output gate $y_t$ | Final output gate $y_t$ | 公式不同 |
| （无） | Reset gate $r_t$ | GRU 新增 |

!!! tip "考点"
    *Name the components (gates) of GRU.* → *Reset gate, input activation gate, update gate and final output gate.*（LSTM 6 个，GRU 4 个）

### 展开图对比：RNN → LSTM → GRU → GRU 的记忆单元 { #s81 }
<span id="s82"></span><span id="s83"></span><span id="s84"></span>

![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }

??? abstract "查看第 81–84 页原图（逐步展示）"
    ![L10 Slide 81](../assets/slides/L10/s081.jpg){ .slide loading=lazy }
    ![L10 Slide 82](../assets/slides/L10/s082.jpg){ .slide loading=lazy }
    ![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }
    ![L10 Slide 84](../assets/slides/L10/s084.jpg){ .slide loading=lazy }

!!! tip "考点：看图辨模型"
    时刻之间**只传 $s$（且 $y=s$）→ basic RNN；传 $s$ 和 $y$ → 传统 LSTM；只传 $y$ → GRU。**

### GRU 第 1 个门：重置门 r_t { #s85 }

![L10 Slide 85](../assets/slides/L10/s085.jpg){ .slide loading=lazy }

$W_r=(0.7,0.3,0.4)$，$b_r=0.4$：

$$
r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)
$$

$r_t\in(0,1)$ 乘在 $y_{t-1}$ 上，决定计算新内容时参考多少上一时刻的预测。

### GRU 第 2 个门：输入激活门 a_t { #s86 }

![L10 Slide 86](../assets/slides/L10/s086.jpg){ .slide loading=lazy }

$W_a=(0.2,0.3,0.4)$，$b_a=0.3$：

$$
a_t=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)
$$

!!! warning "易错点"
    第三个分量是 **$r_t\cdot y_{t-1}$**，不是 $y_{t-1}$（LSTM 的 $a_t$ 才用 $y_{t-1}$）。

### GRU 第 3 个门：更新门 u_t { #s87 }

![L10 Slide 87](../assets/slides/L10/s087.jpg){ .slide loading=lazy }

$W_u=(0.4,0.2,0.1)$，$b_u=0.5$：

$$
u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)
$$

$u_t$ 决定 $y_{t-1}$ 与 $a_t$ 的比例；用**原始** $y_{t-1}$（不乘 $r_t$）。

### GRU 第 4 个门：最终输出门 y_t（完整结构） { #s88 }
<span id="s89"></span>

![L10 Slide 88](../assets/slides/L10/s088.jpg){ .slide loading=lazy }

??? abstract "查看第 88–89 页原图（逐步展示）"
    ![L10 Slide 88](../assets/slides/L10/s088.jpg){ .slide loading=lazy }
    ![L10 Slide 89](../assets/slides/L10/s089.jpg){ .slide loading=lazy }

GRU 完整公式（须默写）：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
\end{aligned}
$$

!!! warning "易错点"
    $(1-u_t)$ 乘 **$y_{t-1}$**，$u_t$ 乘 **$a_t$**；GRU 的 $y_t$ **没有** tanh，也没有输出门。

## GRU 前向传播例子 { #sec-2-gru-example }

### GRU 的训练也分两步 { #s90 }

![L10 Slide 90](../assets/slides/L10/s090.jpg){ .slide loading=lazy }

### GRU 例子：同一份两时刻数据 { #s91 }

![L10 Slide 91](../assets/slides/L10/s091.jpg){ .slide loading=lazy }

### GRU 例子：t=1 时的展开图 { #s92 }

![L10 Slide 92](../assets/slides/L10/s092.jpg){ .slide loading=lazy }

初值 $y_0=0$，**没有 $s_0$**。

### GRU 例子 t=1：重置门 r1 { #s93 }

![L10 Slide 93](../assets/slides/L10/s093.jpg){ .slide loading=lazy }

$$
r_1=\sigma(W_r\cdot[x_1,y_0]+b_r)=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\sigma(0.59)=0.6434
$$

### GRU 例子 t=1：输入激活门 a1 { #s94 }

![L10 Slide 94](../assets/slides/L10/s094.jpg){ .slide loading=lazy }

$$
a_1=\tanh(W_a\cdot[x_1,r_1\cdot y_0]+b_a)=\tanh(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.3)=\tanh(0.44)=0.4136
$$

### GRU 例子 t=1：更新门 u1 { #s95 }

![L10 Slide 95](../assets/slides/L10/s095.jpg){ .slide loading=lazy }

$$
u_1=\sigma(W_u\cdot[x_1,y_0]+b_u)=\sigma(0.4\cdot0.1+0.2\cdot0.4+0.1\cdot0+0.5)=\sigma(0.62)=0.6502
$$

### GRU 例子 t=1：最终输出 y1 { #s96 }

![L10 Slide 96](../assets/slides/L10/s096.jpg){ .slide loading=lazy }

$$
y_1=(1-u_1)\cdot y_0+u_1\cdot a_1=(1-0.6502)\times0+0.6502\times0.4136=0.2689
$$

课件写 0.2690（用未舍入值），属舍入误差，两者算出的 $y_2$ 都是 0.5543。

### GRU 例子 t=1：误差，以及把 y1 传给下一时刻 { #s97 }
<span id="s98"></span>

![L10 Slide 97](../assets/slides/L10/s097.jpg){ .slide loading=lazy }

??? abstract "查看第 97–98 页原图（逐步展示）"
    ![L10 Slide 97](../assets/slides/L10/s097.jpg){ .slide loading=lazy }
    ![L10 Slide 98](../assets/slides/L10/s098.jpg){ .slide loading=lazy }

$$
\text{Error}=y_1-y=0.2690-0.3=-0.0310
$$

只把 **$y_1=0.2690$** 传给 t=2。

### GRU 例子 t=2：重置门 r2 { #s99 }

![L10 Slide 99](../assets/slides/L10/s099.jpg){ .slide loading=lazy }

$$
r_2=\sigma(W_r\cdot[x_2,y_1]+b_r)=\sigma(0.7\cdot0.7+0.3\cdot0.9+0.4\cdot0.2690+0.4)=\sigma(1.2676)=0.7803
$$

### GRU 例子 t=2：输入激活门 a2（重置门第一次真正起作用） { #s100 }

![L10 Slide 100](../assets/slides/L10/s100.jpg){ .slide loading=lazy }

$$
\begin{aligned}
r_2\cdot y_1&=0.7803\times0.2690=0.2099\\
a_2&=\tanh(W_a\cdot[x_2,r_2\cdot y_1]+b_a)=\tanh(0.2\cdot0.7+0.3\cdot0.9+0.4\cdot0.2099+0.3)=\tanh(0.7940)=0.6607
\end{aligned}
$$

课件写 0.6606（用未舍入净输入 0.793951），属舍入误差；用 0.6607 则 $y_2=0.5544$，写清中间值即可。

### GRU 例子 t=2：更新门 u2 { #s101 }

![L10 Slide 101](../assets/slides/L10/s101.jpg){ .slide loading=lazy }

$$
u_2=\sigma(W_u\cdot[x_2,y_1]+b_u)=\sigma(0.4\cdot0.7+0.2\cdot0.9+0.1\cdot0.2690+0.5)=\sigma(0.9869)=0.7285
$$

### GRU 例子 t=2：最终输出 y2 { #s102 }

![L10 Slide 102](../assets/slides/L10/s102.jpg){ .slide loading=lazy }

$$
y_2=(1-u_2)\cdot y_1+u_2\cdot a_2=0.2715\times0.2690+0.7285\times0.6606=0.5543
$$

### GRU 例子 t=2：误差（GRU 例子完结） { #s103 }

![L10 Slide 103](../assets/slides/L10/s103.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5543-0.5=0.0543
$$

### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(b) · GRU 前向传播（t = 3, 4） { #EX26-30Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(b)（30 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[GRU 第 1 个门：重置门 r_t](#s85)、[GRU 第 2 个门：输入激活门 a_t](#s86)、[GRU 第 3 个门：更新门 u_t](#s87)、[GRU 第 4 个门：最终输出门 y_t（完整结构）](#s88)、[GRU 例子 t=2：误差（GRU 例子完结）](#s103)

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
    计算顺序：$r_t\to r_t\cdot y_{t-1}\to a_t\to u_t\to y_t$；GRU 没有 $s_t$，只需 $y_2=0.9$。

    **t = 3**：$[x_3,y_2]=(0.5,\ 0.7,\ 0.9)$。

    | 量 | 计算 | 结果 |
    |---|---|---|
    | $r_3$ | $\sigma(0.3(0.5)+0.2(0.7)+0.5(0.9)+0.3)=\sigma(1.04)$ | **0.7389** |
    | $r_3\cdot y_2$ | $0.7389\times 0.9$ | 0.6650 |
    | $a_3$ | $\tanh(0.6(0.5)+0.1(0.7)+0.8(0.6650)+0.2)=\tanh(1.1020)$ | **0.8012** |
    | $u_3$ | $\sigma(0.6(0.5)+0.5(0.7)+0.1(0.9)+0.1)=\sigma(0.84)$ | **0.6985** |
    | $y_3$ | $(1-0.6985)(0.9)+0.6985(0.8012)=0.2714+0.5596$ | **0.8310** |

    **t = 4**：$[x_4,y_3]=(0.3,\ 0.2,\ 0.8310)$。

    | 量 | 计算 | 结果 |
    |---|---|---|
    | $r_4$ | $\sigma(0.3(0.3)+0.2(0.2)+0.5(0.8310)+0.3)=\sigma(0.8455)$ | **0.6996** |
    | $r_4\cdot y_3$ | $0.6996\times 0.8310$ | 0.5814 |
    | $a_4$ | $\tanh(0.6(0.3)+0.1(0.2)+0.8(0.5814)+0.2)=\tanh(0.8651)$ | **0.6989** |
    | $u_4$ | $\sigma(0.6(0.3)+0.5(0.2)+0.1(0.8310)+0.1)=\sigma(0.4631)$ | **0.6137** |
    | $y_4$ | $(1-0.6137)(0.8310)+0.6137(0.6989)=0.3210+0.4289$ | **0.7499** |

    **(ii) 误差**：

    $$
    \text{t = 3:}\ \ 0.8310-0.7=0.1310\qquad\qquad \text{t = 4:}\ \ 0.7499-0.8=-0.0501
    $$

    **考场标准答法（English）**：*For t = 3: r3 = σ(W_r·[x3, y2] + b_r) = σ(1.04) = 0.7389; a3 = tanh(W_a·[x3, r3·y2] + b_a) = tanh(1.1020) = 0.8012 (r3·y2 = 0.6650); u3 = σ(0.84) = 0.6985; y3 = (1 − u3)·y2 + u3·a3 = 0.8310; error = 0.8310 − 0.7 = 0.1310. For t = 4: r4 = 0.6996, a4 = 0.6989 (r4·y3 = 0.5814), u4 = 0.6137, y4 = 0.7499; error = 0.7499 − 0.8 = −0.0501.*

### ✍️ 练习 · 历年作业 HW2 Q9 · LSTM 与 GRU 前向传播（t = 1, 2）及模型比较 { #PHW2-Q9 }

<span class="src src-hwpast">历年作业 HW2 Q9</span> <span class="ans ans-official">有官方解答</span> 知识点：[NN 的隐含假设：记录相互独立](#s8)、[记录之间有依赖：引出 RNN](#s9)、[最终输出门与完整的 LSTM 结构](#s48)、[传统 LSTM 的性质](#s75)、[GRU 的优点](#s76)、[GRU 第 4 个门：最终输出门 y_t（完整结构）](#s88)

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
    **(a)(i) LSTM，t = 1**：输入向量 $[x_1,y_0]=(0.3,\ 0.6,\ 0)$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $f_1$ | $\sigma(0.7\cdot 0.3+0.4\cdot 0.6+0.1\cdot 0+0.1)=\sigma(0.55)$ | **0.6341** |
    | $i_1$ | $\sigma(0.2\cdot 0.3+0.6\cdot 0.6+0.7\cdot 0+0.4)=\sigma(0.82)$ | **0.6942** |
    | $a_1$ | $\tanh(0.3\cdot 0.3+0.2\cdot 0.6+0.1\cdot 0+0.3)=\tanh(0.51)$ | **0.4699** |
    | $s_1$ | $f_1\cdot s_0+i_1\cdot a_1=0.6341\cdot 0+0.6942\cdot 0.4699$ | **0.3262** |
    | $o_1$ | $\sigma(0.6\cdot 0.3+0.3\cdot 0.6+0.1\cdot 0+0.2)=\sigma(0.56)$ | **0.6365** |
    | $y_1$ | $o_1\cdot\tanh(s_1)=0.6365\cdot\tanh(0.3262)=0.6365\times 0.3151$ | **0.2006** |

    **(a)(i) LSTM，t = 2**：输入向量 $[x_2,y_1]=(0.1,\ 1.0,\ 0.2006)$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $f_2$ | $\sigma(0.7\cdot 0.1+0.4\cdot 1.0+0.1\cdot 0.2006+0.1)=\sigma(0.5901)$ | **0.6434** |
    | $i_2$ | $\sigma(0.2\cdot 0.1+0.6\cdot 1.0+0.7\cdot 0.2006+0.4)=\sigma(1.1604)$ | **0.7614** |
    | $a_2$ | $\tanh(0.3\cdot 0.1+0.2\cdot 1.0+0.1\cdot 0.2006+0.3)=\tanh(0.5501)$ | **0.5006** |
    | $s_2$ | $f_2\cdot s_1+i_2\cdot a_2=0.6434\cdot 0.3262+0.7614\cdot 0.5006$ | **0.5910** |
    | $o_2$ | $\sigma(0.6\cdot 0.1+0.3\cdot 1.0+0.1\cdot 0.2006+0.2)=\sigma(0.5801)$ | **0.6411** |
    | $y_2$ | $o_2\cdot\tanh(s_2)=0.6411\cdot\tanh(0.5910)=0.6411\times 0.5306$ | **0.3402** |

    **(a)(ii)** error at t = 1：$y_1-y=0.2006-0.2=0.0006$；error at t = 2：$y_2-y=0.3402-0.4=-0.0598$。

    **(b)(i) GRU，t = 1**：$[x_1,y_0]=(0.3,\ 0.6,\ 0)$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $r_1$ | $\sigma(0.5\cdot 0.3+0.2\cdot 0.6+0.3\cdot 0+0.2)=\sigma(0.47)$ | **0.6154** |
    | $a_1$ | $\tanh(W_a\cdot[0.3,\ 0.6,\ r_1\cdot 0]+b_a)=\tanh(0.2\cdot 0.3+0.4\cdot 0.6+0.1\cdot 0+0.1)=\tanh(0.4)$ | **0.3799** |
    | $u_1$ | $\sigma(0.1\cdot 0.3+0.3\cdot 0.6+0.2\cdot 0+0.1)=\sigma(0.31)$ | **0.5769** |
    | $y_1$ | $(1-u_1)\cdot y_0+u_1\cdot a_1=(1-0.5769)\cdot 0+0.5769\cdot 0.3799$ | **0.2192** |

    **(b)(i) GRU，t = 2**：$[x_2,y_1]=(0.1,\ 1.0,\ 0.2192)$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $r_2$ | $\sigma(0.5\cdot 0.1+0.2\cdot 1.0+0.3\cdot 0.2192+0.2)=\sigma(0.5158)$ | **0.6262** |
    | $a_2$ | $\tanh(W_a\cdot[0.1,\ 1.0,\ r_2\cdot y_1]+b_a)$，其中 $r_2\cdot y_1=0.6262\times 0.2192=0.1373$；$\tanh(0.2\cdot 0.1+0.4\cdot 1.0+0.1\cdot 0.1373+0.1)=\tanh(0.5337)$ | **0.4882** |
    | $u_2$ | $\sigma(0.1\cdot 0.1+0.3\cdot 1.0+0.2\cdot 0.2192+0.1)=\sigma(0.4538)$ | **0.6116** |
    | $y_2$ | $(1-u_2)\cdot y_1+u_2\cdot a_2=(1-0.6116)\cdot 0.2192+0.6116\cdot 0.4882$ | **0.3837** |

    **(b)(ii)** error at t = 1：$0.2192-0.2=0.0192$；error at t = 2：$0.3837-0.4=-0.0163$。

    **(c) 官方答案**：

    - The advantages of the GRU model:
        1. The training time is shorter.
        2. It requires fewer data points to capture the properties of the data.
    - The disadvantages of the GRU model:
        1. It has a lower power of capturing the properties in the data. Thus, the result generated by GRU is usually less accurate than the traditional LSTM model.
        2. It could not "remember" or "memorize" longer sequences compared with the traditional LSTM model.

    **(d) 官方答案**：The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    此问与 历年 Final 2022 Q3(a) 相同，见 [Final 2022 Q3(a)](../papers/final-2022.md#q3a)。

    **考场标准答法（English）**：*(c) Advantages of GRU: the training time is shorter, and it requires fewer data points to capture the properties of the data. Disadvantages: it has a lower power of capturing the properties in the data, so its result is usually less accurate than the traditional LSTM, and it could not remember longer sequences. (d) The neural network assumes that records in the training set are independent; when records are dependent on other records, the neural network could not capture this dependency well, while the recurrent neural network can.*

## 多层 GRU { #sec-2-multi-layer-gru }

### GRU 也可以多层、多单元 { #s104 }

![L10 Slide 104](../assets/slides/L10/s104.jpg){ .slide loading=lazy }

### 多层 GRU：从一个记忆单元到两层 { #s105 }
<span id="s106"></span><span id="s107"></span>

![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

??? abstract "查看第 105–107 页原图（逐步展示）"
    ![L10 Slide 105](../assets/slides/L10/s105.jpg){ .slide loading=lazy }
    ![L10 Slide 106](../assets/slides/L10/s106.jpg){ .slide loading=lazy }
    ![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

### 多层 GRU 的完整结构 { #s108 }

![L10 Slide 108](../assets/slides/L10/s108.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

### 1. 本章主线

- NN 假设记录**独立**；记录 **dependent** 时用 RNN（带环的 NN，时刻间传 $s_t$，权重各时刻共享）。
- RNN 局限：可能记住太多过去的值；结构复杂、训练耗时。三种模型都可多层、每层多个记忆单元。

### 2. 激活函数

$\sigma\in(0,1)$ 用于门 $f_t,i_t,o_t,r_t,u_t$；$\tanh\in(-1,1)$ 用于 basic RNN 的 $s_t$、$a_t$、LSTM 的 $\tanh(s_t)$；ReLU 是 basic RNN 的可选激活函数。

### 3. 三个模型的公式

- **Basic RNN**：$s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$，$y_t=s_t$。
- **LSTM**：$f_t,i_t,o_t=\sigma(W_{f/i/o}\cdot[x_t,y_{t-1}]+b_{f/i/o})$，$a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$，$s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$，$y_t=o_t\cdot\tanh(s_t)$。
- **GRU**：$r_t,u_t=\sigma(W_{r/u}\cdot[x_t,y_{t-1}]+b_{r/u})$，$a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$，$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$。
- 误差 $=y_t-y$（预测 − 真实）。

### 4. 三个模型对比

| | Basic RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 组件/门 | 1 个激活函数 | 6 个：forget, input, input activation, internal state, output, final output | 4 个：reset, input activation, update, final output |
| 内部状态 $s_t$ | 有（且 $y_t=s_t$） | 有（与 $y_t$ 不同） | **无** |
| 传给下一时刻 | $s_t$ | $s_t$ 和 $y_t$ | $y_t$ |
| 门的输入向量 | $[x_t,s_{t-1}]$ | $[x_t,y_{t-1}]$ | $[x_t,y_{t-1}]$（$a_t$ 用 $[x_t,r_t\cdot y_{t-1}]$） |
| 初始值 | $s_0$ | $y_0,s_0$ | $y_0$ |
| 本例参数个数 | 4 | 16 | 12 |

### 5. 前向传播（Step 1）手算清单

1. 拼输入向量（basic RNN 用 $s_{t-1}$，LSTM/GRU 用 $y_{t-1}$）；初值没给通常为 0。
2. 顺序：LSTM $f\to i\to a\to s\to o\to y$；GRU $r\to(r\cdot y_{t-1})\to a\to u\to y$；每步写净输入，保留 4 位小数。
3. 误差 $y_t-y$，传递量带到下一时刻。末位 ±0.0001 差异来自舍入。

### 6. 三个例子的标准答案（同一份数据：t=1 为 (0.1, 0.4)，y=0.3；t=2 为 (0.7, 0.9)，y=0.5）

| 模型 | 参数 | t=1 | t=2 |
|---|---|---|---|
| Basic RNN | $W=(0.7,0.3,0.4)$，$b=0.4$ | $s_1=\tanh(0.59)=0.5299$，Error 0.2299 | $s_2=\tanh(1.3720)=0.8791$，Error 0.3791 |
| LSTM | $W_f=(0.7,0.3,0.4),b_f=0.4$；$W_i=(0.2,0.3,0.4),b_i=0.2$；$W_a=(0.4,0.2,0.1),b_a=0.5$；$W_o=(0.8,0.9,0.2),b_o=0.3$ | $f_1=0.6434,i_1=0.5842,a_1=0.5511,s_1=0.3220,o_1=0.6770,y_1=0.2107$，Error −0.0893 | $f_2=0.7763,i_2=0.6669,a_2=0.7535,s_2=0.7525,o_2=0.8471,y_2=0.5393$，Error 0.0393 |
| GRU | $W_r=(0.7,0.3,0.4),b_r=0.4$；$W_a=(0.2,0.3,0.4),b_a=0.3$；$W_u=(0.4,0.2,0.1),b_u=0.5$ | $r_1=0.6434,a_1=0.4136,u_1=0.6502,y_1=0.2690$，Error −0.0310 | $r_2=0.7803,a_2=0.6606,u_2=0.7285,y_2=0.5543$，Error 0.0543 |

### 7. 关键英文表述（简答题直接用）

- **Internal state**: *An internal state variable $s_t$ stores the memory and is passed from timestamp t to t+1.*
- **Limitation of RNN**: *It may memorize a lot of past events/values, and due to its complex structure, training is more time-consuming.*
- **LSTM features**: *Forget feature — forget a portion of the internal state; input feature — input a portion of the input and decide its strength (activation function); output feature — output a portion of the output and decide its strength.*
- **GRU**: *GRU is a simpler variation of the traditional LSTM. It has no internal state variable; it uses the predicted target value of the previous record, with a reset operation, as the reference to store memory. The update gate determines the ratio between the previous predicted value and the processed input.*
- **Training**: *Step 1 input forward propagation; Step 2 error backward propagation, which can be solved by an existing optimization tool.*

### 8. 常见陷阱

- LSTM/GRU 的门用 $y_{t-1}$，只有 LSTM 的 $s_t$ 用 $s_{t-1}$；GRU 只有 $a_t$ 用 $r_t\cdot y_{t-1}$。
- 每个门用自己的 $W,b$；本例 $W_f=W_r=W_{\text{basic}}$，LSTM 的 $W_a,b_a$ = GRU 的 $W_u,b_u$（净输入同为 0.62，激活函数不同）。
- 课件 "Input state gate" 即 internal state gate，"Output state gate"、"Final Output state gate" 即 output gate、final output gate。
