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

NN 逐条记录训练：算 $y$ 与期望 $d$ 比较，更新权重（$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$）；全部记录用一次为一个 **epoch**。**每次更新只看当前这条记录**。

### NN 的隐含假设：记录相互独立 { #s8 }

![L10 Slide 8](../assets/slides/L10/s008.jpg){ .slide loading=lazy }

NN **假设表中记录相互独立**：用一条记录训练与用另一条训练互不影响，预测 $y=f(x_1,x_2)$ 只依赖本条记录。

!!! tip "考点（2022 Final Q3(a)、2020 Final Q6(d)、历年 HW2 Q9(d) 都考过）"
    问法："What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?" 或 "Why can't a neural network handle some training sets well?"

    *The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related to (dependent on) other records, e.g., the current record is related to the previous records. Thus, the neural network could not capture this "dependent" scenario well. The recurrent neural network can capture this dependency.*

### 记录之间有依赖：引出 RNN { #s9 }

![L10 Slide 9](../assets/slides/L10/s009.jpg){ .slide loading=lazy }

有时当前记录与**之前**的记录相关（记录相互依赖），用 **RNN** 捕捉这种依赖。序列数据（股价、每小时气温、句子）中行的顺序本身就是信息。

!!! warning "易错点"
    RNN 处理的是**不同记录（行）之间**的依赖，不是一条记录内不同属性（列）之间的相关性。

!!! quote "2026 课上老师补充（23 Oct）"
    每 5 分钟记录一次的天气表：

    | time | temperature | humidity |
    |---|---|---|
    | 2pm | 30°C | 80% |
    | 2:05pm | 31°C | 80% |
    | 2:10pm | 31°C | 80% |
    | 2:15pm | 31°C | 80% |
    | 2:20pm | 31°C | 81% |

    每行都依赖**前一行**（记录 dependent），不能用假设记录独立的 NN，要用 RNN。

    **考场英文答法**：*The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records (e.g., time-series records such as the temperature every 5 minutes). Thus, the neural network could not capture this "dependent" scenario well, and we use a recurrent neural network to capture the dependency.*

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

RNN = **Neural Network with a Loop**：环把上一时刻的处理结果作为当前时刻的输入之一，因此能"记住"之前的记录。

!!! tip "考点"
    一句话定义："*A recurrent neural network (RNN) is a neural network with a loop: the information produced at the previous timestamp is fed back as part of the input at the current timestamp, so that the dependency among records can be captured.*"

### RNN 的展开表示 (Unfolded representation) { #s15 }

![L10 Slide 15](../assets/slides/L10/s015.jpg){ .slide loading=lazy }

把环沿时间轴展开：每个**时间戳**处理一条记录（$x_t\to y_t$）；方框间箭头把前一时刻信息传给后一时刻，故 $y_t$ 间接依赖 $x_1,\ldots,x_{t-1}$；所有方框是**同一个 RNN**，$W$、$b$ 在各时刻共享。

!!! warning "易错点"
    展开图**不是多层网络**，只是一个 RNN 在不同时刻重复使用；"多层 RNN"见第 68–72 页。

### 内部状态变量 (Internal state variable) { #s16 }

![L10 Slide 16](../assets/slides/L10/s016.jpg){ .slide loading=lazy }

时刻 $t$ 输入 $x_t$ 和上一时刻的**内部状态变量 (internal state variable)** $s_{t-1}$，输出 $y_t$ 和 $s_t$（传给 $t+1$）。$s_t$ 浓缩了 $x_1,\ldots,x_t$ 的信息（"记忆"）；初值 $s_0$（本章算例取 0）。基本 RNN、LSTM、GRU 只在记忆单元内部结构上不同。

### RNN 的局限 (Limitation) { #s18 }

![L10 Slide 18](../assets/slides/L10/s018.jpg){ .slide loading=lazy }

1. 可能"记住"大量过去的事件/值。
2. 结构复杂，训练更耗时。

!!! warning "易错点：别把两个"缺点"搞混"
    - **NN 相比 RNN 的缺点**（第 8 页）：假设记录独立，抓不住记录间依赖。
    - **RNN 自身的局限**（本页）：记很多历史值、训练耗时。

    2020 Final Q6(d) 问的是前者。

## 基本 RNN (Basic RNN) { #sec-1-basic-rnn }

### 基本 RNN：只有一个激活函数 { #s20 }

![L10 Slide 20](../assets/slides/L10/s020.jpg){ .slide loading=lazy }

基本 RNN 只有**一个激活函数**（tanh 或 ReLU），没有门；本课程算例都用 tanh：$\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}\in(-1,1)$，$\text{ReLU}(z)=\max(0,z)$。

### 打开基本 RNN 的方框 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L10 Slide 21](../assets/slides/L10/s021.jpg){ .slide loading=lazy }
    ![L10 Slide 22](../assets/slides/L10/s022.jpg){ .slide loading=lazy }
    ![L10 Slide 23](../assets/slides/L10/s023.jpg){ .slide loading=lazy }
    ![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

记忆单元内 $x_t$、$s_{t-1}$ 一起进入 tanh，输出分两路成为 $y_t$ 和 $s_t$，故 $y_t=s_t$。

### 基本 RNN 的公式与参数 { #s25 }

![L10 Slide 25](../assets/slides/L10/s025.jpg){ .slide loading=lazy }

参数：权重向量 $W=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，偏置 $b=0.4$。

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)
$$

$$
y_t=s_t
$$

拼接 $[x_t,s_{t-1}]=\begin{bmatrix}x_{t,1}\\x_{t,2}\\s_{t-1}\end{bmatrix}$，展开即

$$
s_t=\tanh\left(w_1x_{t,1}+w_2x_{t,2}+w_3s_{t-1}+b\right),\qquad y_t=s_t
$$

$w_1=0.7$、$w_2=0.3$ 乘两个属性，$w_3=0.4$ 乘**上一时刻状态 $s_{t-1}$**。参数个数 $=2+1+1=4$。

!!! warning "易错点"
    - $W$ 的第 3 个分量乘 $s_{t-1}$（状态），不是目标值 $y$。
    - 点积得一个数，先加 $b$ 再取 $\tanh$。
    - $y_t=s_t\in(-1,1)$。

!!! tip "考点"
    写出基本 RNN 的公式（English）："*In the basic RNN, $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ and $y_t=s_t$, where $[x_t,s_{t-1}]$ is the concatenation of the current input vector $x_t$ and the previous internal state $s_{t-1}$, $W$ is the weight vector and $b$ is the bias.*"

### 训练两步：输入前向传播与误差反向传播 { #s26 }

![L10 Slide 26](../assets/slides/L10/s026.jpg){ .slide loading=lazy }

**Step 1 (Input Forward Propagation)**：固定 $W$、$b$ 算 $s_t$、$y_t$ 和误差；**Step 2 (Error Backward Propagation)**：按误差更新权重，可交给现成优化工具（同 NN）。

!!! tip "考点"
    只考 **Step 1**：给定 $W$、$b$、数据和初值，求各时刻 $s_t$、$y_t$ 和误差。

## 基本 RNN 算例 { #sec-1-basic-rnn-example }

### 算例数据：两个时间戳 { #s27 }

![L10 Slide 27](../assets/slides/L10/s027.jpg){ .slide loading=lazy }

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

参数 $W=(0.7,0.3,0.4)^{\top}$、$b=0.4$。同一份数据也用于 LSTM 和 GRU 算例。

### t = 1：初始状态 y0 = s0 = 0 { #s28 }

![L10 Slide 28](../assets/slides/L10/s028.jpg){ .slide loading=lazy }

约定初值 $y_0=0$、$s_0=0$（$x_0$ 仅占位；基本 RNN 只用 $s_0$，LSTM/GRU 还要用 $y_0$）。

!!! warning "易错点"
    题目从中间时刻开始（如 2019、2022 Final 直接问 $t=3$）时，用题目给的上一时刻值（如 $y_2$、$s_2$），不能用 0。

### t = 1：计算 s1、y1 与误差 { #s29 }

![L10 Slide 29](../assets/slides/L10/s029.jpg){ .slide loading=lazy }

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

!!! note "计算器算 tanh"
    `hyp` → `tan` 即 $\tanh$。统一保留 **4 位小数**，后续直接用四舍五入后的值继续算（课件和官方答案都如此）。

### t = 2：把 s1 传下去，计算 s2、y2 与误差 { #s30 }
<span id="s31"></span>

![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 30–31 页原图（逐步展示）"
    ![L10 Slide 30](../assets/slides/L10/s030.jpg){ .slide loading=lazy }
    ![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

上一时刻 $(y_1,s_1)=(0.5299,0.5299)$：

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

!!! warning "易错点"
    - $t=2$ 拼接向量第 3 个分量是 **$s_1=0.5299$**，不是目标值 0.3，也不是 0。
    - 误差定义为 **$y_t-y$**（预测减目标）。

!!! tip "考点"
    基本 RNN 前向传播的答题模板（English）：
    
    *Step 1 (Input Forward Propagation). When $t=1$: $s_1=\tanh(W\cdot[x_1,s_0]+b)=\tanh(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\tanh(0.59)=0.5299$; $y_1=s_1=0.5299$; Error $=y_1-y=0.5299-0.3=0.2299$. When $t=2$: $s_2=\tanh(W\cdot[x_2,s_1]+b)=\tanh(1.3720)=0.8791$; $y_2=0.8791$; Error $=0.8791-0.5=0.3791$.*

## 传统 LSTM：动机与六个组件 { #sec-1-lstm-concepts }

### 基本 RNN 的缺点 (Disadvantage of Basic RNN) { #s33 }

![L10 Slide 33](../assets/slides/L10/s033.jpg){ .slide loading=lazy }

太简单、不能很好地模拟人脑、不易收敛（训练很久）。基本 RNN 不能选择性地遗忘或记住，LSTM 用"门"模拟这些"决定"。

!!! tip "考点"
    "*What is the disadvantage of the basic RNN?*"

    *The basic RNN model is too simple. It could not simulate our human brain too much. It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the model).*

### 内部状态变量与 LSTM 的名字 { #s34 }

![L10 Slide 34](../assets/slides/L10/s034.jpg){ .slide loading=lazy }

内部状态变量 $s_t$ 专门存储记忆（一个值）；**LSTM = Long Short-Term Memory**。LSTM 中 $s_t\neq y_t$。

### 遗忘特征与输入特征 (Forget / Input Feature) { #s35 }

![L10 Slide 35](../assets/slides/L10/s035.jpg){ .slide loading=lazy }

- **Forget Feature**：决定忘掉内部状态变量的一部分。
- **Input Feature**：决定输入一部分输入变量；决定输入的强度（激活函数，称输入的 "weight"）。

| 特征 | 对应的门 | 变量 | 作用 |
|---|---|---|---|
| 忘掉一部分状态 | 遗忘门 | $f_t\in(0,1)$ | 旧记忆保留 $f_t\cdot s_{t-1}$ |
| 输入一部分输入 | 输入门 | $i_t\in(0,1)$ | 新内容写入的比例 |
| 输入的强度 | 输入激活门 | $a_t\in(-1,1)$ | 新内容本身（候选记忆） |

### 输出特征 (Output Feature) { #s36 }

![L10 Slide 36](../assets/slides/L10/s036.jpg){ .slide loading=lazy }

**Output Feature**：决定输出一部分；决定输出的强度（激活函数，称输出的 "weight"）。对应输出门 $o_t\in(0,1)$ 与 $y_t=o_t\cdot\tanh(s_t)$。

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

课件气泡中 "Output state gate"、"Final Output state gate" 即 Output gate、Final output gate。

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

LSTM 在时刻 $t$ 有**三个输入** $x_t$、$s_{t-1}$、$y_{t-1}$，两个输出 $y_t$、$s_t$ **都传给下一时刻**（$y_t\neq s_t$；基本 RNN 中 $y_t=s_t$，只传 $s_{t-1}$）。

### 遗忘门 (Forget gate) { #s41 }

![L10 Slide 41](../assets/slides/L10/s041.jpg){ .slide loading=lazy }

参数：$W_f=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b_f=0.4$。遗忘门 (Forget gate)：

$$
f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)
$$

Sigmoid 函数：

$$
y=\sigma(net)=\frac{1}{1+e^{-net}}
$$

$f_t\in(0,1)$ 是旧记忆的**保留比例**（乘在 $s_{t-1}$ 上）。

!!! warning "易错点：门的输入是上一时刻的输出 y，不是状态 s"
    LSTM 所有门（$f,i,a,o$）的输入都是 $[x_t,y_{t-1}]$，$W$ 的第 3 个分量乘 $y_{t-1}$（基本 RNN 用 $s_{t-1}$，那里 $s_{t-1}=y_{t-1}$）。

### 输入门 (Input gate) { #s42 }

![L10 Slide 42](../assets/slides/L10/s042.jpg){ .slide loading=lazy }

参数：$W_i=\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}$，$b_i=0.2$。输入门 (Input gate)：

$$
i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)
$$

$i_t\in(0,1)$ 决定**新内容写入记忆的比例**；输入同遗忘门，权重不同。

### 输入激活门 (Input activation gate) { #s43 }
<span id="s44"></span>

![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }

??? abstract "查看第 43–44 页原图"
    ![L10 Slide 43](../assets/slides/L10/s043.jpg){ .slide loading=lazy }
    ![L10 Slide 44](../assets/slides/L10/s044.jpg){ .slide loading=lazy }

参数：$W_a=\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}$，$b_a=0.5$。输入激活门 (Input activation gate)：

$$
a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)
$$

$a_t\in(-1,1)$ 是**候选新记忆内容**（输入的强度）。

!!! info "为什么门用 sigmoid，内容用 tanh？"
    门（$f_t,i_t,o_t$）是比例，取 $(0,1)$ → sigmoid；内容（$a_t$、$\tanh(s_t)$）可正可负 → tanh。

### 内部状态门 (Internal state gate) { #s45 }
<span id="s46"></span>

![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图"
    ![L10 Slide 45](../assets/slides/L10/s045.jpg){ .slide loading=lazy }
    ![L10 Slide 46](../assets/slides/L10/s046.jpg){ .slide loading=lazy }

内部状态门 (Internal state gate)，**没有权重、没有激活函数**（本章各量是数，"$\cdot$" 为普通乘法，一般为逐元素乘 $\odot$）：

$$
\underbrace{s_t}_{\text{new memory}}=\underbrace{f_t\cdot s_{t-1}}_{\text{kept old memory}}+\underbrace{i_t\cdot a_t}_{\text{written new content}}
$$

- $f_t=1,\ i_t=0$ 时 $s_t=s_{t-1}$；$f_t=0,\ i_t=1$ 时 $s_t=a_t$。$f_t\approx1$ 时记忆几乎无损传递，故能"记住更长的序列"。
- $s_t$ **不一定**在 $(-1,1)$ 内（如历年 EX07 官方答案 $s_3=1.1139$）。

!!! warning "易错点"
    乘 $f_t$ 的是 **$s_{t-1}$**，不是 $y_{t-1}$：门的输入用 $y_{t-1}$，状态更新用 $s_{t-1}$，这是最常见的混淆。

### 输出门 (Output gate) { #s47 }

![L10 Slide 47](../assets/slides/L10/s047.jpg){ .slide loading=lazy }

参数：$W_o=\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}$，$b_o=0.3$。输出门 (Output gate)：

$$
o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)
$$

$o_t\in(0,1)$ 决定**输出多少记忆**，与 $s_t$ 无关。计算顺序：$f\to i\to a\to s\to o\to y$。

### 最终输出门与完整的 LSTM 结构 { #s48 }
<span id="s49"></span>

![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

??? abstract "查看第 48–49 页原图"
    ![L10 Slide 48](../assets/slides/L10/s048.jpg){ .slide loading=lazy }
    ![L10 Slide 49](../assets/slides/L10/s049.jpg){ .slide loading=lazy }

最终输出门 (Final output gate)：$y_t=o_t\cdot\tanh(s_t)$。

**完整公式**：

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

**本章使用的参数**：

| 门 | 权重向量（依次乘 $x_{t,1},x_{t,2},y_{t-1}$） | 偏置 |
|---|---|---|
| 遗忘门 $f$ | $W_f=(0.7,\ 0.3,\ 0.4)^{\top}$ | $b_f=0.4$ |
| 输入门 $i$ | $W_i=(0.2,\ 0.3,\ 0.4)^{\top}$ | $b_i=0.2$ |
| 输入激活门 $a$ | $W_a=(0.4,\ 0.2,\ 0.1)^{\top}$ | $b_a=0.5$ |
| 输出门 $o$ | $W_o=(0.8,\ 0.9,\ 0.2)^{\top}$ | $b_o=0.3$ |

共 $4\times(3+1)=16$ 个参数（基本 RNN 4 个）。

!!! warning "易错点"
    - $y_t$ 用**当前**的 $\tanh(s_t)$，不是 $s_{t-1}$。
    - $s_t$、$y_t$ 两式**没有权重**。
    - $y_t\in(-1,1)$，且 $\lvert y_t\rvert\le\lvert\tanh(s_t)\rvert$。
    - 四个门的拼接向量相同，都是 $[x_t,y_{t-1}]$。

!!! tip "考点"
    1. 默写 6 条公式并说明各门作用（English）：
        - *Forget gate $f_t$ decides what portion of the previous internal state $s_{t-1}$ to keep.*
        - *Input gate $i_t$ decides what portion of the input to store.*
        - *Input activation gate $a_t$ computes the strength (weight) of the input (the candidate value).*
        - *Internal state gate: $s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$.*
        - *Output gate $o_t$ decides what portion of the output to produce.*
        - *Final output gate: $y_t=o_t\cdot\tanh(s_t)$.*
    2. 前向计算（历年 EX07、HW2 Q9）：每个时刻按 $f\to i\to a\to s\to o\to y\to$ Error 逐行写，保留 4 位小数。

## 传统 LSTM 算例 { #sec-1-lstm-example }

### LSTM 的训练也分两步 { #s50 }

![L10 Slide 50](../assets/slides/L10/s050.jpg){ .slide loading=lazy }

同基本 RNN：Step 1 前向传播，Step 2 反向传播（交给优化工具）；只考 Step 1。

### 算例数据（与基本 RNN 相同） { #s51 }

![L10 Slide 51](../assets/slides/L10/s051.jpg){ .slide loading=lazy }

参数为上表四组 $W$、$b$。

### t = 1 的 LSTM：初值 y0 = s0 = 0 { #s52 }

![L10 Slide 52](../assets/slides/L10/s052.jpg){ .slide loading=lazy }

$y_0$ 进入四个门，$[x_1,y_0]=(0.1,\ 0.4,\ 0)$；$s_0$ 进入 $f_1\cdot s_0$。

### t = 1：遗忘门 f1 { #s53 }

![L10 Slide 53](../assets/slides/L10/s053.jpg){ .slide loading=lazy }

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

$s_0=0$，故 $t=1$ 时 $f_1\cdot s_0=0$，遗忘门不起作用。

!!! warning "易错点"
    - sigmoid 指数上是 **$-z$**；写成 $e^{z}$ 会错得 0.3566。
    - 别把 sigmoid 按成 tanh：$\sigma(0.59)=0.6434$，$\tanh(0.59)=0.5299$。

### t = 1：输入门 i1 { #s54 }

![L10 Slide 54](../assets/slides/L10/s054.jpg){ .slide loading=lazy }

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

!!! tip "考点：LSTM 单个门的标准写法"
    每个门按"公式 → 代入 → 展开点积 → $net$ → 激活 → 4 位小数"写，例如：

    *$f_1=\sigma(W_f[x_1,y_0]+b_f)=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\sigma(0.59)=0.6434$*

    *$i_1=\sigma(W_i[x_1,y_0]+b_i)=\sigma(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.2)=\sigma(0.34)=0.5842$*

    写出 $net$ 值（0.59、0.34）可拿过程分。

### LSTM 例子 t=1（续）：输入激活门 a1 { #s55 }

![L10 Slide 55](../assets/slides/L10/s055.jpg){ .slide loading=lazy }

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\tanh(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\tanh(0.04+0.08+0+0.5)=\tanh(0.62)\\
&=\frac{e^{1.24}-1}{e^{1.24}+1}=\frac{3.4556-1}{3.4556+1}=\frac{2.4556}{4.4556}\approx0.5511
\end{aligned}
$$

!!! warning "易错点"
    - 每个门用**自己的** $W$、$b$：算 $a_1$ 用 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$。
    - LSTM 的 $W_a,b_a$ 与 GRU **更新门** $W_u,b_u$ 相同，净输入都是 0.62，但 LSTM 用 tanh 得 0.5511，GRU 用 σ 得 0.6502。

### LSTM 例子 t=1：更新内部状态 s1 { #s56 }

![L10 Slide 56](../assets/slides/L10/s056.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s_1&=f_1\cdot s_0+i_1\cdot a_1\\
&=0.6434\times0+0.5842\times0.5511\\
&=0+0.32195\approx0.3220
\end{aligned}
$$

### LSTM 例子 t=1：输出门 o1 { #s57 }

![L10 Slide 57](../assets/slides/L10/s057.jpg){ .slide loading=lazy }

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

$$
\begin{aligned}
y_1&=o_1\cdot\tanh(s_1)=0.6770\times\tanh(0.3220)\\
\tanh(0.3220)&=\frac{e^{0.644}-1}{e^{0.644}+1}=\frac{1.9041-1}{1.9041+1}=\frac{0.9041}{2.9041}\approx0.3113\\
y_1&=0.6770\times0.3113\approx0.2108
\end{aligned}
$$

!!! warning "0.2107 还是 0.2108？"
    用舍入后的 $o_1=0.6770$、$s_1=0.3220$ 得 **0.2108**；课件写 **0.2107**（用未舍入值）。属舍入误差，两者算出的 $y_2$ 都是 0.5393。

### LSTM 例子 t=1：误差，以及把 y1、s1 传给下一时刻 { #s59 }
<span id="s60"></span>

![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L10 Slide 59](../assets/slides/L10/s059.jpg){ .slide loading=lazy }
    ![L10 Slide 60](../assets/slides/L10/s060.jpg){ .slide loading=lazy }

$$
\text{Error}=y_1-y=0.2107-0.3=-0.0893
$$

!!! warning "易错点"
    $y_1=0.2107$、$s_1=0.3220$ 都传给 t=2：4 个门用 $y_1$，只有 $s_2$ 的公式用 $s_1$。

### LSTM 例子 t=2：遗忘门 f2 { #s61 }

![L10 Slide 61](../assets/slides/L10/s061.jpg){ .slide loading=lazy }

$$
\begin{aligned}
f_2&=\sigma\left(W_f\cdot[x_2,y_1]+b_f\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2107+0.4)\\
&=\sigma(0.49+0.27+0.08428+0.4)=\sigma(1.24428)\approx\sigma(1.2443)\\
&=\frac{1}{1+e^{-1.2443}}=\frac{1}{1+0.2881}=\frac{1}{1.2881}\approx0.7763
\end{aligned}
$$

!!! warning "易错点"
    第三个分量填 $y_1=0.2107$，**不是** $s_1=0.3220$；填错则净输入变成 1.2888，$f_2$ 错成 0.7840。

### LSTM 例子 t=2：输入门 i2 { #s62 }

![L10 Slide 62](../assets/slides/L10/s062.jpg){ .slide loading=lazy }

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

$$
\begin{aligned}
s_2&=f_2\cdot s_1+i_2\cdot a_2\\
&=0.7763\times0.3220+0.6669\times0.7535\\
&=0.24997+0.50251=0.75248\approx0.7525
\end{aligned}
$$

!!! warning "易错点"
    这一步用 $s_1=0.3220$，**不是** $y_1=0.2107$；这是唯一用到 $s_{t-1}$ 的地方。

### LSTM 例子 t=2：输出门 o2 { #s65 }

![L10 Slide 65](../assets/slides/L10/s065.jpg){ .slide loading=lazy }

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

!!! example "LSTM 例子全过程汇总表"
    | t | 输入向量 $[x_t,y_{t-1}]$ | $f_t$ | $i_t$ | $a_t$ | $s_t$ | $o_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | $(0.1,0.4,0)$ | $\sigma(0.59)=0.6434$ | $\sigma(0.34)=0.5842$ | $\tanh(0.62)=0.5511$ | 0.3220 | $\sigma(0.74)=0.6770$ | 0.2107 | 0.3 | −0.0893 |
    | 2 | $(0.7,0.9,0.2107)$ | $\sigma(1.2443)=0.7763$ | $\sigma(0.6943)=0.6669$ | $\tanh(0.9811)=0.7535$ | 0.7525 | $\sigma(1.7121)=0.8471$ | 0.5393 | 0.5 | 0.0393 |

!!! tip "考点：LSTM 前向传播计算题"
    给出 4 组 $W,b$、输入和初值 $y_0,s_0$，求各时刻 $f_t,i_t,a_t,s_t,o_t,y_t$ 和误差。答题格式（English）：

    - *At t = 1, the input vector is $[x_1,y_0]=(0.1,0.4,0)$.*
    - *Forget gate: $f_1=\sigma(W_f\cdot[x_1,y_0]+b_f)=\sigma(0.59)=0.6434$.* 其余各门同样写。
    - *Internal state: $s_1=f_1 s_0+i_1 a_1=0.3220$. Output: $y_1=o_1\tanh(s_1)=0.2107$. Error $=y_1-y=-0.0893$.*
    - *$y_1$ and $s_1$ are passed to timestamp 2.*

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
    **思路**：传统 LSTM 的六个公式（[最终输出门与完整的 LSTM 结构](#s48)）：

    $$
    \begin{aligned}
    f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f), & i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i), & a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)\\
    s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t, & o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o), & y_t&=o_t\cdot\tanh(s_t)
    \end{aligned}
    $$

    题目直接给了 $y_2=0.9$、$s_2=0.7$，所以从 t = 3 开始算，t = 1、2 的数据用不到；误差 = 预测 − 真实 $=y_t-y$。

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

    **最终答案**：

    | | t = 3 | t = 4 |
    |---|---|---|
    | $f_t$ | 0.6770 | 0.6284 |
    | $i_t$ | 0.8069 | 0.7328 |
    | $a_t$ | 0.7932 | 0.5588 |
    | $s_t$ | 1.1139 | 1.1095 |
    | $o_t$ | 0.8829 | 0.7941 |
    | $y_t$ | 0.7111 | 0.6384 |
    | error | 0.0111 | −0.1616 |

    **考场标准答法（English）**：*For t = 3, the input vector is [x3, y2] = (0.5, 0.7, 0.9): f3 = σ(0.74) = 0.6770, i3 = σ(1.43) = 0.8069, a3 = tanh(1.08) = 0.7932, s3 = f3·s2 + i3·a3 = 1.1139, o3 = σ(2.02) = 0.8829, y3 = o3·tanh(s3) = 0.7111, error = 0.7111 − 0.7 = 0.0111. For t = 4, the input vector is [x4, y3] = (0.3, 0.2, 0.7111): f4 = 0.6284, i4 = 0.7328, a4 = 0.5588, s4 = 1.1095, o4 = 0.7941, y4 = 0.6384, error = 0.6384 − 0.8 = −0.1616.*

!!! warning "易错点"
    - 门的输入第三个分量是**模型输出** $y_{t-1}$（t = 4 用 0.7111），不是标签 0.7，也不是 $s_{t-1}$。
    - $s_t$ 公式才用 $s_{t-1}$（t = 3 用 $s_2=0.7$，t = 4 用 $s_3=1.1139$）。
    - 误差 = 预测 − 真实，t = 4 为负。

## 多层 LSTM / 多层 basic RNN { #sec-2-multi-layer-lstm }

### LSTM 与 basic RNN 也可以多层、多单元 { #s68 }

![L10 Slide 68](../assets/slides/L10/s068.jpg){ .slide loading=lazy }

LSTM（及 basic RNN、GRU）也可有**多层**，每层**多个记忆单元**：多层 NN 的神经元换成记忆单元，每个单元还带着自己上一时刻的状态。

### 多层 RNN：从一个记忆单元到两层 { #s69 }
<span id="s70"></span><span id="s71"></span>

![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 69–71 页原图（逐步展示）"
    ![L10 Slide 69](../assets/slides/L10/s069.jpg){ .slide loading=lazy }
    ![L10 Slide 70](../assets/slides/L10/s070.jpg){ .slide loading=lazy }
    ![L10 Slide 71](../assets/slides/L10/s071.jpg){ .slide loading=lazy }

整个 RNN 就是**一个记忆单元**；可串成 2 层 × 1 单元，或第一层 2 单元（都接 $x_1,x_2$）、第二层 1 单元。每个单元有自己的 $W,b$ 和传给下一时刻的 $s$、$y$。

### 多层 RNN 的完整结构 { #s72 }

![L10 Slide 72](../assets/slides/L10/s072.jpg){ .slide loading=lazy }

拓扑同多层 NN，每个圆圈是记忆单元；对 basic RNN、LSTM、GRU 通用。

!!! tip "考点"
    简答题可能问：*Can an LSTM have more than one memory unit?* 答：*Yes. Similar to a neural network, an LSTM (or a basic RNN / GRU) can have multiple layers (input layer, hidden layers, output layer), and each layer can contain multiple memory units. Each memory unit performs the LSTM computation and keeps its own state over timestamps.*

## GRU（门控循环单元）的动机与结构 { #sec-2-gru-structure }

### GRU 是 LSTM 的简化变体 { #s74 }

![L10 Slide 74](../assets/slides/L10/s074.jpg){ .slide loading=lazy }

**GRU (Gated Recurrent Unit)**：传统 LSTM 的变体，结构相似但更简单。

### 传统 LSTM 的性质 { #s75 }

![L10 Slide 75](../assets/slides/L10/s075.jpg){ .slide loading=lazy }

1. 捕捉数据性质的能力更强，结果**通常更准确**。
2. 能"记住"**更长的序列**。

### GRU 的优点 { #s76 }

![L10 Slide 76](../assets/slides/L10/s076.jpg){ .slide loading=lazy }

GRU 结构更简单（参数少：本章 Basic RNN 4、LSTM 16、GRU 12），故：

1. **训练时间更短**；
2. **需要更少数据点**即可捕捉数据性质。

!!! tip "考点：LSTM vs GRU 的取舍（常考简答）"
    | | 传统 LSTM | GRU |
    |---|---|---|
    | 结构 | 更复杂（6 个组件，有内部状态 $s_t$） | 更简单（4 个组件，无 $s_t$） |
    | 准确度 | 通常更高 (usually more accurate) | 略低 |
    | 记忆长度 | 能记更长的序列 | 较短 |
    | 训练时间 | 较长 | 较短 (shorter training time) |
    | 数据需求 | 较多 | 较少 (fewer data points) |

    English: *LSTM has a greater power of capturing the properties in the data, so its result is usually more accurate, and it can memorize longer sequences. GRU is simpler, so its training time is shorter and it requires fewer data points to capture the properties of the data.*

### GRU 没有内部状态变量 { #s77 }

![L10 Slide 77](../assets/slides/L10/s077.jpg){ .slide loading=lazy }

GRU **没有内部状态变量 $s_t$**；它把上一条记录的**预测**目标值 $y_{t-1}$ 经 **reset** 操作后作为存储记忆的参考。

!!! warning "易错点"
    "GRU 没有 internal state variable" 是判断题高频点：只往下一时刻传 $y_t$，计算题**没有 $s_0$**，只有 $y_0$。

### GRU 的 Reset Feature 和 Input Feature { #s78 }

![L10 Slide 78](../assets/slides/L10/s078.jpg){ .slide loading=lazy }

- **Reset Feature** → **重置门** $r_t$：决定计算新内容时 $y_{t-1}$ 用多少（$r_t\approx0$ 即"重置/忽略过去"）。
- **Input Feature** → **输入激活门** $a_t$（tanh）：只决定输入强度；"输入多少比例"交给更新门。

### GRU 的 Output Feature（由 update 决定比例） { #s79 }

![L10 Slide 79](../assets/slides/L10/s079.jpg){ .slide loading=lazy }

**Output Feature**：把 $y_{t-1}$ 的一部分与处理过的输入 $a_t$ 的一部分组合输出，比例由更新门 $u_t$ 决定：

$$
y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
$$

### GRU 的 4 个组件 { #s80 }

![L10 Slide 80](../assets/slides/L10/s080.jpg){ .slide loading=lazy }

| GRU 组件 (component) | 对应的门 (gate) | 输出 |
|---|---|---|
| Reset component | Reset gate（重置门） | $r_t$ |
| Input activation component | Input activation gate（输入激活门） | $a_t$ |
| Update component | Update gate（更新门） | $u_t$ |
| Final output component | Final output gate（最终输出门） | $y_t$ |

**与 LSTM 对照**：

| 传统 LSTM | GRU | 说明 |
|---|---|---|
| Forget gate $f_t$ + Input gate $i_t$ | Update gate $u_t$ | 留旧 $1-u_t$、放新 $u_t$ |
| Input activation gate $a_t$ | Input activation gate $a_t$ | GRU 中 $y_{t-1}$ 先乘 $r_t$ |
| Internal state gate $s_t$ | （无） | GRU 无内部状态 |
| Output gate $o_t$ | （无） | — |
| Final output gate $y_t$ | Final output gate $y_t$ | 公式不同 |
| （无） | Reset gate $r_t$ | GRU 新增 |

!!! tip "考点"
    *Name the components (gates) of GRU.* → *Reset gate, input activation gate, update gate and final output gate.* **LSTM 6 个，GRU 4 个**。

### 展开图对比：RNN → LSTM → GRU → GRU 的记忆单元 { #s81 }
<span id="s82"></span><span id="s83"></span><span id="s84"></span>

![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }

??? abstract "查看第 81–84 页原图（逐步展示）"
    ![L10 Slide 81](../assets/slides/L10/s081.jpg){ .slide loading=lazy }
    ![L10 Slide 82](../assets/slides/L10/s082.jpg){ .slide loading=lazy }
    ![L10 Slide 83](../assets/slides/L10/s083.jpg){ .slide loading=lazy }
    ![L10 Slide 84](../assets/slides/L10/s084.jpg){ .slide loading=lazy }

第 84 页打开 GRU 的记忆单元。

!!! tip "考点：看图辨模型"
    时刻之间**只传 $s$（且 $y=s$）→ basic RNN；传 $s$ 和 $y$ → 传统 LSTM；只传 $y$ → GRU。**

### GRU 第 1 个门：重置门 r_t { #s85 }

![L10 Slide 85](../assets/slides/L10/s085.jpg){ .slide loading=lazy }

重置门 (Reset gate)：

$$
r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)
$$

本例参数：$W_r=(0.7,\ 0.3,\ 0.4)$，$b_r=0.4$。

$r_t\in(0,1)$ 乘在 $y_{t-1}$ 上，决定计算新内容时参考多少上一时刻的预测。

!!! note "注意参数的“撞脸”"
    $W_r,b_r$ 与 LSTM 的 $W_f,b_f$（及 basic RNN 的 $W,b$）相同，故 $r_1=f_1=0.6434$。

### GRU 第 2 个门：输入激活门 a_t { #s86 }

![L10 Slide 86](../assets/slides/L10/s086.jpg){ .slide loading=lazy }

输入激活门 (Input activation gate)：

$$
a_t=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)
$$

本例参数：$W_a=(0.2,\ 0.3,\ 0.4)$，$b_a=0.3$。

!!! warning "易错点"
    - 第三个分量是 **$r_t\cdot y_{t-1}$**，不是 $y_{t-1}$（LSTM 的 $a_t$ 才用 $y_{t-1}$），也不是 $r_t$。
    - GRU 的 $W_a,b_a$ 与 LSTM 例子的 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$ **不同**；与 LSTM 的 $W_i$ 相同但偏置不同（$b_i=0.2$）。

### GRU 第 3 个门：更新门 u_t { #s87 }

![L10 Slide 87](../assets/slides/L10/s087.jpg){ .slide loading=lazy }

更新门 (Update gate)：

$$
u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)
$$

本例参数：$W_u=(0.4,\ 0.2,\ 0.1)$，$b_u=0.5$。

$u_t\in(0,1)$ 决定 $y_{t-1}$ 与 $a_t$ 的比例；用**原始** $y_{t-1}$（不乘 $r_t$）。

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

$y_t$ 是 $y_{t-1}$ 与 $a_t$ 的加权平均，介于两者之间。

!!! info "GRU 用 1 个门干 LSTM 2 个门的活"
    $$
    \text{LSTM: } s_t=f_t\cdot s_{t-1}+i_t\cdot a_t\qquad\text{GRU: } y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    $$

    LSTM 的 $f_t$、$i_t$ 是独立的两个门；GRU 绑成保留 $1-u_t$、写入 $u_t$。

!!! warning "易错点"
    - $(1-u_t)$ 乘 **$y_{t-1}$**，$u_t$ 乘 **$a_t$**（$u$ = 更新成新内容的比例）。
    - GRU 的 $y_t$ **没有** tanh，也没有输出门。

## GRU 前向传播例子 { #sec-2-gru-example }

### GRU 的训练也分两步 { #s90 }

![L10 Slide 90](../assets/slides/L10/s090.jpg){ .slide loading=lazy }

同 basic RNN、LSTM：只考 Step 1 手算。

### GRU 例子：同一份两时刻数据 { #s91 }

![L10 Slide 91](../assets/slides/L10/s091.jpg){ .slide loading=lazy }

### GRU 例子：t=1 时的展开图 { #s92 }

![L10 Slide 92](../assets/slides/L10/s092.jpg){ .slide loading=lazy }

初值 $y_0=0$；GRU **只需 $y_0$，没有 $s_0$**。

### GRU 例子 t=1：重置门 r1 { #s93 }

![L10 Slide 93](../assets/slides/L10/s093.jpg){ .slide loading=lazy }

| 门 | $W$ | $b$ | 激活函数 |
|---|---|---|---|
| 重置门 reset $r_t$ | $(0.7,\ 0.3,\ 0.4)$ | $b_r=0.4$ | $\sigma$ |
| 输入激活门 input activation $a_t$ | $(0.2,\ 0.3,\ 0.4)$ | $b_a=0.3$ | $\tanh$ |
| 更新门 update $u_t$ | $(0.4,\ 0.2,\ 0.1)$ | $b_u=0.5$ | $\sigma$ |

$$
\begin{aligned}
r_1&=\sigma\left(W_r\cdot[x_1,y_0]+b_r\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.1+0.3\times0.4+0.4\times0+0.4)\\
&=\sigma(0.07+0.12+0+0.4)=\sigma(0.59)\\
&=\frac{1}{1+e^{-0.59}}=\frac{1}{1+0.5543}=\frac{1}{1.5543}\approx0.6434
\end{aligned}
$$

### GRU 例子 t=1：输入激活门 a1 { #s94 }

![L10 Slide 94](../assets/slides/L10/s094.jpg){ .slide loading=lazy }

第三个分量 $r_1\cdot y_0=0$，t=1 时重置门不起作用：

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

$$
\begin{aligned}
u_1&=\sigma\left(W_u\cdot[x_1,y_0]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\sigma(0.04+0.08+0+0.5)=\sigma(0.62)\\
&=\frac{1}{1+e^{-0.62}}=\frac{1}{1+0.5379}=\frac{1}{1.5379}\approx0.6502
\end{aligned}
$$

!!! warning "易错点"
    更新门第三个分量用 **$y_0$ 本身**，不乘 $r_1$；只有 $a_t$ 用 $r_t\cdot y_{t-1}$。

### GRU 例子 t=1：最终输出 y1 { #s96 }

![L10 Slide 96](../assets/slides/L10/s096.jpg){ .slide loading=lazy }

$$
\begin{aligned}
y_1&=(1-u_1)\cdot y_0+u_1\cdot a_1\\
&=(1-0.6502)\times0+0.6502\times0.4136\\
&=0+0.26892\approx0.2689
\end{aligned}
$$

!!! warning "0.2690 还是 0.2689？"
    用舍入后的 $u_1=0.6502$、$a_1=0.4136$ 得 **0.2689**；课件写 **0.2690**（用未舍入值）。属舍入误差，两者算出的 $y_2$ 都是 0.5543。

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

$$
r_2\cdot y_1=0.7803\times0.2690=0.20990\approx0.2099
$$

$$
\begin{aligned}
a_2&=\tanh\left(W_a\cdot[x_2,\ r_2\cdot y_1]+b_a\right)
=\tanh\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2099\end{bmatrix}+0.3\right)\\
&=\tanh(0.2\times0.7+0.3\times0.9+0.4\times0.2099+0.3)\\
&=\tanh(0.14+0.27+0.08396+0.3)=\tanh(0.79396)\approx\tanh(0.7940)\\
&=\frac{e^{1.588}-1}{e^{1.588}+1}=\frac{4.8940-1}{4.8940+1}=\frac{3.8940}{5.8940}\approx0.6607
\end{aligned}
$$

!!! warning "0.6606 还是 0.6607？"
    对 0.7940 求 tanh 得 **0.6607**；课件写 **0.6606**（用未舍入净输入 0.793951）。属舍入误差；用 0.6607 则 $y_2$ 得 0.5544，两者都算对，写清中间值即可。

### GRU 例子 t=2：更新门 u2 { #s101 }

![L10 Slide 101](../assets/slides/L10/s101.jpg){ .slide loading=lazy }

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

!!! example "GRU 例子全过程汇总表"
    | t | 上一时刻 $y_{t-1}$ | $r_t$ | $r_t\cdot y_{t-1}$ | $a_t$ | $u_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | $\sigma(0.59)=0.6434$ | 0 | $\tanh(0.44)=0.4136$ | $\sigma(0.62)=0.6502$ | 0.2690 | 0.3 | −0.0310 |
    | 2 | 0.2690 | $\sigma(1.2676)=0.7803$ | 0.2099 | $\tanh(0.7940)=0.6606$ | $\sigma(0.9869)=0.7285$ | 0.5543 | 0.5 | 0.0543 |

!!! tip "考点：GRU 前向传播计算题（English 答题模板）"
    - *At t = 1: $r_1=\sigma(W_r\cdot[x_1,y_0]+b_r)=\sigma(0.59)=0.6434$.*
    - *$a_1=\tanh(W_a\cdot[x_1,r_1 y_0]+b_a)=\tanh(0.44)=0.4136$.*
    - *$u_1=\sigma(W_u\cdot[x_1,y_0]+b_u)=\sigma(0.62)=0.6502$.*
    - *$y_1=(1-u_1)y_0+u_1 a_1=0.2690$, Error $=y_1-y=-0.0310$.*
    - *$y_1$ is passed to timestamp 2 (GRU has no internal state variable).*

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
    **思路**：GRU 的四个公式（[GRU 第 4 个门：最终输出门 y_t（完整结构）](#s88)）：

    $$
    \begin{aligned}
    r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r), & a_t&=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)\\
    u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u), & y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    \end{aligned}
    $$

    计算顺序：$r_t\to r_t\cdot y_{t-1}\to a_t\to u_t\to y_t$。GRU 没有内部状态 $s_t$，只需要 $y_2=0.9$。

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

    **最终答案**：

    | | t = 3 | t = 4 |
    |---|---|---|
    | $r_t$ | 0.7389 | 0.6996 |
    | $a_t$ | 0.8012 | 0.6989 |
    | $u_t$ | 0.6985 | 0.6137 |
    | $y_t$ | 0.8310 | 0.7499 |
    | error | 0.1310 | −0.0501 |

    **考场标准答法（English）**：*For t = 3: r3 = σ(W_r·[x3, y2] + b_r) = σ(1.04) = 0.7389; a3 = tanh(W_a·[x3, r3·y2] + b_a) = tanh(1.1020) = 0.8012 (r3·y2 = 0.6650); u3 = σ(0.84) = 0.6985; y3 = (1 − u3)·y2 + u3·a3 = 0.8310; error = 0.8310 − 0.7 = 0.1310. For t = 4: r4 = 0.6996, a4 = 0.6989 (r4·y3 = 0.5814), u4 = 0.6137, y4 = 0.7499; error = 0.7499 − 0.8 = −0.0501.*

!!! warning "易错点"
    - $r_t$ **只乘在 $a_t$ 输入的第三个分量**上；$r_t$、$u_t$ 用原始 $y_{t-1}$。
    - $(1-u_t)$ 配 $y_{t-1}$、$u_t$ 配 $a_t$（课件约定，有的教材相反）。
    - t = 4 用 GRU 算出的 $y_3=0.8310$，不是 LSTM 的 0.7111 或标签 0.7。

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
    **思路**：(a)(b) 与课件例子同一套路，从 $y_0=0$（LSTM 还有 $s_0=0$）开始算；(c)(d) 是课件原话。

    **(a)(i) LSTM，t = 1**：输入向量 $[x_1,y_0]=(0.3,\ 0.6,\ 0)$。

    | 量 | 计算（官方） | 结果 |
    |---|---|---|
    | $f_1$ | $\sigma(0.7\cdot 0.3+0.4\cdot 0.6+0.1\cdot 0+0.1)=\sigma(0.55)$ | **0.6341** |
    | $i_1$ | $\sigma(0.2\cdot 0.3+0.6\cdot 0.6+0.7\cdot 0+0.4)=\sigma(0.82)$ | **0.6942** |
    | $a_1$ | $\tanh(0.3\cdot 0.3+0.2\cdot 0.6+0.1\cdot 0+0.3)=\tanh(0.51)$ | **0.4699** |
    | $s_1$ | $f_1\cdot s_0+i_1\cdot a_1=0.6341\cdot 0+0.6942\cdot 0.4699$ | **0.3262** |
    | $o_1$ | $\sigma(0.6\cdot 0.3+0.3\cdot 0.6+0.1\cdot 0+0.2)=\sigma(0.56)$ | **0.6365** |
    | $y_1$ | $o_1\cdot\tanh(s_1)=0.6365\cdot\tanh(0.3262)=0.6365\times 0.3151$ | **0.2006** |

    因为 $y_0=0$，每个点积的第三项都是 0；$s_0=0$，所以 $s_1$ 只剩 $i_1a_1$。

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

    原因：GRU 结构更简单（4 个组件、没有内部状态 $s_t$，LSTM 有 6 个组件），参数少，所以训练快、需要的数据少；但表达能力弱，准确度和记忆长度不如 LSTM。

    **(d) 官方答案**：The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    此问与 历年 Final 2022 Q3(a) 相同，见 [Final 2022 Q3(a)](../papers/final-2022.md#q3a)。

    **最终答案汇总**：

    | 模型 | t = 1 | t = 2 |
    |---|---|---|
    | LSTM | $f_1=0.6341,\ i_1=0.6942,\ a_1=0.4699,\ s_1=0.3262,\ o_1=0.6365,\ y_1=0.2006$；error 0.0006 | $f_2=0.6434,\ i_2=0.7614,\ a_2=0.5006,\ s_2=0.5910,\ o_2=0.6411,\ y_2=0.3402$；error −0.0598 |
    | GRU | $r_1=0.6154,\ a_1=0.3799,\ u_1=0.5769,\ y_1=0.2192$；error 0.0192 | $r_2=0.6262,\ a_2=0.4882,\ u_2=0.6116,\ y_2=0.3837$；error −0.0163 |

    **考场标准答法（English）**：*(c) Advantages of GRU: the training time is shorter, and it requires fewer data points to capture the properties of the data. Disadvantages: it has a lower power of capturing the properties in the data, so its result is usually less accurate than the traditional LSTM, and it could not remember longer sequences. (d) The neural network assumes that records in the training set are independent; when records are dependent on other records, the neural network could not capture this dependency well, while the recurrent neural network can.*

!!! warning "易错点"
    - t = 1 时向量第三项为 0，仍要写出，表明输入是 $[x_t,y_{t-1}]$。
    - LSTM 的 $s_1$：官方用舍入后的 $0.6942\times 0.4699=0.3262$（不舍入得 0.32626），逐步保留 4 位小数即可。
    - (c) 优点、缺点各答两条；(d) 关键词 "independent records" vs "dependent records"。

## 多层 GRU { #sec-2-multi-layer-gru }

### GRU 也可以多层、多单元 { #s104 }

![L10 Slide 104](../assets/slides/L10/s104.jpg){ .slide loading=lazy }

GRU 也可多层、每层多个记忆单元（同多层 LSTM）。

### 多层 GRU：从一个记忆单元到两层 { #s105 }
<span id="s106"></span><span id="s107"></span>

![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

??? abstract "查看第 105–107 页原图（逐步展示）"
    ![L10 Slide 105](../assets/slides/L10/s105.jpg){ .slide loading=lazy }
    ![L10 Slide 106](../assets/slides/L10/s106.jpg){ .slide loading=lazy }
    ![L10 Slide 107](../assets/slides/L10/s107.jpg){ .slide loading=lazy }

与多层 LSTM 相同，每个圆圈是一个 GRU 单元。

### 多层 GRU 的完整结构 { #s108 }

![L10 Slide 108](../assets/slides/L10/s108.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

### 1. 本章主线

- **为什么需要 RNN**：NN 假设记录**独立**；记录**相关 (dependent)** 时用 RNN 捕捉依赖。
- **RNN = 带环的 NN**：时刻间传递内部状态变量 $s_t$；权重各时刻共享。
- **RNN 的局限**：可能记住太多过去的值；结构复杂、训练耗时。
- Basic RNN、LSTM、GRU 都可多层、每层多个记忆单元。

### 2. 激活函数

| 函数 | 公式 | 值域 | 用途 |
|---|---|---|---|
| Sigmoid $\sigma$ | $\sigma(z)=\dfrac{1}{1+e^{-z}}$ | $(0,1)$ | 门：$f_t,i_t,o_t,r_t,u_t$ |
| tanh | $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$ | $(-1,1)$ | basic RNN 的 $s_t$；$a_t$；LSTM 的 $\tanh(s_t)$ |
| ReLU | $\max(0,z)$ | $[0,\infty)$ | basic RNN 的可选激活函数 |

### 3. 三个模型的公式

**Basic RNN**（参数 $W,b$）：

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b),\qquad y_t=s_t
$$

**传统 LSTM**（参数 $W_f,b_f,W_i,b_i,W_a,b_a,W_o,b_o$）：

$$
\begin{aligned}
f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f) &&\text{forget gate}\\
i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i) &&\text{input gate}\\
a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a) &&\text{input activation gate}\\
s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t &&\text{internal state gate}\\
o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o) &&\text{output gate}\\
y_t&=o_t\cdot\tanh(s_t) &&\text{final output gate}
\end{aligned}
$$

**GRU**（参数 $W_r,b_r,W_a,b_a,W_u,b_u$）：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r) &&\text{reset gate}\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a) &&\text{input activation gate}\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u) &&\text{update gate}\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t &&\text{final output gate}
\end{aligned}
$$

误差（三个模型相同）：$\text{Error}=y_t-y$（预测值 − 真实值）。

### 4. 三个模型对比

| | Basic RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 组件/门 | 1 个激活函数 | 6 个：forget, input, input activation, internal state, output, final output | 4 个：reset, input activation, update, final output |
| 内部状态 $s_t$ | 有（且 $y_t=s_t$） | 有（与 $y_t$ 不同） | **无** |
| 传给下一时刻 | $s_t$ | $s_t$ 和 $y_t$ | $y_t$ |
| 门的输入向量 | $[x_t,s_{t-1}]$ | $[x_t,y_{t-1}]$ | $[x_t,y_{t-1}]$（$a_t$ 用 $[x_t,r_t\cdot y_{t-1}]$） |
| 初始值 | $s_0$ | $y_0,s_0$ | $y_0$ |
| 本例参数个数 | 4 | 16 | 12 |
| 优点 | 简单 | 通常更准确、记更长序列 | 训练快、需要数据少 |
| 缺点 | 太简单、不像人脑、难收敛 | 复杂、训练慢 | 准确度、记忆长度不如 LSTM |

### 5. 前向传播（Step 1）手算清单

1. 写初值（见上表，题目没说通常为 0）。
2. 每个时刻拼输入向量：basic RNN 用 $s_{t-1}$，LSTM/GRU 用 $y_{t-1}$。
3. 按顺序算各门，每步写"点积 + 偏置 = 净输入"再套 σ / tanh：LSTM $f\to i\to a\to s\to o\to y$；GRU $r\to(r\cdot y_{t-1})\to a\to u\to y$。
4. 误差 $y_t-y$；把传递量带到下一时刻，重复。
5. 保留 4 位小数；末位 ±0.0001 差异来自舍入（课件 LSTM 的 $y_1=0.2107$、GRU 的 $y_1=0.2690$、$a_2=0.6606$ 用未舍入值）。

### 6. 三个例子的标准答案（同一份数据：t=1 为 (0.1, 0.4)，y=0.3；t=2 为 (0.7, 0.9)，y=0.5）

| 模型 | 参数 | t=1 | t=2 |
|---|---|---|---|
| Basic RNN | $W=(0.7,0.3,0.4)$，$b=0.4$ | $s_1=\tanh(0.59)=0.5299$，Error 0.2299 | $s_2=\tanh(1.3720)=0.8791$，Error 0.3791 |
| LSTM | $W_f=(0.7,0.3,0.4),b_f=0.4$；$W_i=(0.2,0.3,0.4),b_i=0.2$；$W_a=(0.4,0.2,0.1),b_a=0.5$；$W_o=(0.8,0.9,0.2),b_o=0.3$ | $f_1=0.6434,i_1=0.5842,a_1=0.5511,s_1=0.3220,o_1=0.6770,y_1=0.2107$，Error −0.0893 | $f_2=0.7763,i_2=0.6669,a_2=0.7535,s_2=0.7525,o_2=0.8471,y_2=0.5393$，Error 0.0393 |
| GRU | $W_r=(0.7,0.3,0.4),b_r=0.4$；$W_a=(0.2,0.3,0.4),b_a=0.3$；$W_u=(0.4,0.2,0.1),b_u=0.5$ | $r_1=0.6434,a_1=0.4136,u_1=0.6502,y_1=0.2690$，Error −0.0310 | $r_2=0.7803,a_2=0.6606,u_2=0.7285,y_2=0.5543$，Error 0.0543 |

### 7. 关键英文表述（简答题直接用）

- **Why RNN**: *A neural network assumes that records are independent. In some cases the current record is related to the previous records (records are dependent). A recurrent neural network (a neural network with a loop) captures this dependency.*
- **Internal state**: *An internal state variable $s_t$ stores the memory and is passed from timestamp t to t+1.*
- **Limitation of RNN**: *It may memorize a lot of past events/values, and due to its complex structure, training is more time-consuming.*
- **Basic RNN disadvantage**: *It is too simple, cannot simulate the human brain well, and is not easy to converge (training may take a very long time).*
- **LSTM features**: *Forget feature — forget a portion of the internal state; input feature — input a portion of the input and decide its strength (activation function); output feature — output a portion of the output and decide its strength.*
- **GRU**: *GRU is a simpler variation of the traditional LSTM. It has no internal state variable; it uses the predicted target value of the previous record, with a reset operation, as the reference to store memory. The update gate determines the ratio between the previous predicted value and the processed input.*
- **LSTM vs GRU**: *LSTM is usually more accurate and can memorize longer sequences; GRU has shorter training time and needs fewer data points.*
- **Training**: *Step 1 input forward propagation; Step 2 error backward propagation, which can be solved by an existing optimization tool.*

### 8. 常见陷阱

- LSTM/GRU 的门用 $y_{t-1}$，**不是** $s_{t-1}$；只有 LSTM 的 $s_t$ 公式用 $s_{t-1}$。
- GRU 只有 $a_t$ 用 $r_t\cdot y_{t-1}$；$r_t$、$u_t$ 用原始 $y_{t-1}$。
- 输出：LSTM $y_t=o_t\cdot\tanh(s_t)$；GRU $(1-u_t)$ 配 $y_{t-1}$、$u_t$ 配 $a_t$，无 tanh。
- 每个门用自己的 $W,b$；本例 $W_f=W_r=W_{\text{basic}}$，LSTM 的 $W_a,b_a$ = GRU 的 $W_u,b_u$，LSTM 的 $W_i$ = GRU 的 $W_a$（偏置不同）。
- $W\cdot[\ldots]$ 是点积，$s_t,y_t$ 公式里的 "·" 是逐元素乘法。
- 课件 "Input state gate" 即 internal state gate，"Output state gate"、"Final Output state gate" 即 output gate、final output gate。
