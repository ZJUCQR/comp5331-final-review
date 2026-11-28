# L11 · 循环神经网络 (RNN)

!!! abstract "历年 Final 考到本章"
    [2019 Q5](../papers/final-2019.md#q5) · [2020 Q6(d)](../papers/final-2020.md#q6d) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4)

## 本章导学 { #intro }

**本章解决什么问题？** 普通神经网络 (NN) 逐条训练记录，默认**各条记录相互独立 (independent)**；但序列数据（股价、每小时气温、句子里的单词）中，当前记录与之前的记录**相关 (dependent)**。**循环神经网络 (Recurrent Neural Network, RNN)** = "带环 (loop) 的神经网络"：处理时刻 $t$ 的记录时，把上一时刻留下的"记忆"一起带进来，从而捕捉记录之间的依赖。仍是监督学习（分类单元：L09 SVM → L10 NN → L11 RNN）。

| | 基本 RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 传给下一时刻的量 | $s_t$（并且 $y_t=s_t$） | $s_t$ 和 $y_t$ 两个 | 只有 $y_t$ |
| 内部组件 | 1 个激活函数 (tanh) | 遗忘 $f$、输入 $i$、输入激活 $a$、内部状态 $s$、输出 $o$、最终输出 $y$ | 重置 $r$、输入激活 $a$、更新 $u$、最终输出 $y$ |
| 核心公式 | $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ | $s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$，$y_t=o_t\cdot\tanh(s_t)$ | $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$ |
| 参数个数（2 个输入属性时） | $3+1=4$ | $4\times(3+1)=16$ | $3\times(3+1)=12$ |
| 特点 | 最简单，但难收敛 | 表达能力最强、记得更久，但训练慢 | 结构更简单、训练更快、需要的数据更少，但精度和记忆长度略逊于 LSTM |

!!! note "符号约定（全章通用）"
    - $x_t=(x_{t,1},x_{t,2})$：第 $t$ 个时刻（第 $t$ 条记录）的**输入向量**；本章算例中每条记录有 2 个输入属性。
    - 表格里的 $y$ 列：**目标值 / 真实值 (target)**。$y_t$：模型在时刻 $t$ 的**输出（预测值）**。误差 $\text{Error}=y_t-y$（预测减目标）。
    - $s_t$：**内部状态变量 (internal state variable)**，即模型的"记忆"。
    - $[x_t,s_{t-1}]$：把几个量**首尾拼接**成一个更长的向量，例如 $[(0.1,0.4),0]=(0.1,0.4,0)$。
    - $W\cdot[\ldots]$ 或 $W[\ldots]$：权重向量和拼接向量做**点积**，结果是一个数；两个数之间的 "$\cdot$" 就是普通乘法。

**考法**：(1) **大计算题**：给出 $W$、$b$、各时刻的 $x_t$ 和目标 $y$，以及初值（或上一时刻的 $y_{t-1}$、$s_{t-1}$），逐个门算到 4 位小数，再求误差（2019 Final Q5、2022 Final Q4：GRU 在 $t=3$）；(2) **简答**：为什么需要 RNN（NN 的记录独立假设，2020 Q6(d)、2022 Q3(a)）、RNN 的局限、GRU 与 LSTM 的比较。只考 Step 1（前向传播），反向传播不需要手算。

## 引入：为什么需要循环神经网络 { #sec-1-motivation }

### 回顾：神经网络一条一条地训练记录 { #s3 }
<span id="s4"></span><span id="s5"></span><span id="s6"></span><span id="s7"></span>

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 3–7 页原图（逐步展示）"
    ![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }
    ![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }
    ![L11 Slide 5](../assets/slides/L11/s005.jpg){ .slide loading=lazy }
    ![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }
    ![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

NN 训练：每读一条记录，算出输出 $y$ 与期望输出 $d$ 比较，按误差调整权重（L10：$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$）；所有记录各用一次叫一个 **epoch**，然后从第 1 条记录开始下一轮。关键：**每次更新只看当前这一条记录的 $x_1,x_2,d$**，不管它前面是哪条记录。

### NN 的隐含假设：记录相互独立 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

- "Here, we know that training the model with one record is 'independent' of training the model with another record."（用一条记录训练模型，与用另一条记录训练模型是"独立"的。）
- "This means that we assume that records in the table are 'independent'."（也就是说，我们**假设表中的记录相互独立**。）

NN 对一条记录的预测 $y=f(x_1,x_2)$ 只是**这条记录自身属性**的函数，与前面是哪条记录无关。

!!! tip "考点（2022 Final Q3(a)、2020 Final Q6(d)、历年 HW2 Q9(d) 都考过）"
    问法："What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?" 或 "Why can't a neural network handle some training sets well?"
    
    **标准答法**：
    
    *The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related to (dependent on) other records, e.g., the current record is related to the previous records. Thus, the neural network could not capture this "dependent" scenario well. The recurrent neural network can capture this dependency.*

### 记录之间有依赖：引出 RNN { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

- "In some cases, the current record is 'related' to the 'previous' records in the table."（有时当前记录与表中**之前**的记录相关。）
- "Thus, records in the table are 'dependent'."（因此记录之间是"相互依赖"的。）
- "We also want to capture this 'dependency' in the model."（我们希望模型也能捕捉这种依赖。）
- "We could use a new model called 'recurrent neural network' for this purpose."（为此可以使用一种新模型：循环神经网络。）

**序列数据 (sequence / time series)**：记录带时间先后顺序，后面的值受前面的值影响（股价、每小时气温、句子单词），**行的顺序本身就是信息**。NN 只看当前这一行，抓不住跨行依赖；RNN 把之前记录的信息带到当前时刻。

!!! warning "易错点"
    RNN 处理的"依赖"是**不同记录（不同行）之间**的依赖（当前记录依赖之前的记录），不是一条记录内部不同属性（列）之间的相关性。

!!! quote "2026 课上老师补充（23 Oct）"
    **记录之间有时间上的依赖：为什么需要 RNN**

    老师写了一张每 5 分钟记录一次的天气表：

    | time | temperature | humidity |
    |---|---|---|
    | 2pm | 30°C | 80% |
    | 2:05pm | 31°C | 80% |
    | 2:10pm | 31°C | 80% |
    | 2:15pm | 31°C | 80% |
    | 2:20pm | 31°C | 81% |

    每一行都和**前一行**密切相关（记录 dependent），不能用假设记录**独立**的普通 NN，要用能把"之前的信息"带到下一时刻的 RNN。

    **考场英文答法**：*The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records (e.g., time-series records such as the temperature every 5 minutes). Thus, the neural network could not capture this "dependent" scenario well, and we use a recurrent neural network to capture the dependency.*

## RNN 的结构：带环的网络与展开表示 { #sec-1-rnn-structure }

### 把一条记录看成一个输入向量 { #s10 }
<span id="s11"></span><span id="s12"></span>

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10–12 页原图（逐步展示）"
    ![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }
    ![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }
    ![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

从这里开始换符号（RNN 按时间处理多条记录）：$x_t$ 是**第 $t$ 条记录（第 $t$ 个时刻）的输入向量**，例如 $x_1=(x_{1,1},x_{1,2})=(0.1,0.4)$；$x_{t,j}$ 是第 $t$ 条记录的第 $j$ 个属性；$y_t$ 是模型对第 $t$ 条记录的输出。

!!! warning "易错点：同一个记号前后意思变了"
    第 3–7 页的 $x_1,x_2$ 是**两个属性**；第 11 页起，$x_1$ 是**第 1 条记录（一个向量）**，$x_2$ 是**第 2 条记录**，属性改记为 $x_{1,1},x_{1,2}$。读题时一定要分清 $x_2$ 指的是"第 2 个属性"还是"第 2 个时刻的输入"。

### RNN = 带环的神经网络 (Neural Network with a Loop) { #s13 }
<span id="s14"></span>

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }
    ![L11 Slide 14](../assets/slides/L11/s014.jpg){ .slide loading=lazy }

RNN = **Neural Network with a Loop**：环表示"**这一时刻的处理结果，作为下一时刻的输入之一**"（recurrent = 反馈）。普通 NN 只有"输入 → 输出"；RNN 多了"上一时刻的信息 → 当前输入"这条回路，因此能"记住"之前的记录。

!!! tip "考点"
    一句话定义："*A recurrent neural network (RNN) is a neural network with a loop: the information produced at the previous timestamp is fed back as part of the input at the current timestamp, so that the dependency among records can be captured.*"

### RNN 的展开表示 (Unfolded representation) { #s15 }

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

把"环"**沿时间轴拉直**就是展开图 (unfolded representation)：

```text
          x1          x2          x3                xt
          |           |           |                 |
          v           v           v                 v
        [RNN] ----> [RNN] ----> [RNN] --> ... --> [RNN] --> ...
          |           |           |                 |
          v           v           v                 v
          y1          y2          y3                yt
```

1. 每个**时间戳 (timestamp)** 处理一条记录：时刻 $t$ 输入 $x_t$，输出 $y_t$。
2. 方框之间的箭头就是"环"：把前一时刻的信息传给后一时刻，所以 $y_t$ 还通过这条链间接取决于 $x_{t-1},\ldots,x_1$。
3. 每个方框都是**同一个 RNN**：同一组权重 $W$、$b$ 在所有时刻共享。

!!! warning "易错点"
    展开图**不是多层网络**：只有一个 RNN 在不同时刻被重复使用。"多层 RNN"是第 68–72 页讲的另一回事（每个时刻内部堆多层）。

### 内部状态变量 (Internal state variable) { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

时刻 $t$ 的 RNN 有**两个输入**：当前记录 $x_t$ 和上一时刻的**内部状态变量 (internal state variable)** $s_{t-1}$；**两个输出**：预测 $y_t$ 和新状态 $s_t$（传给时刻 $t+1$）。$s_t$ 由 $s_{t-1}$ 算出、$s_{t-1}$ 由 $s_{t-2}$ 算出……所以 $s_t$ 浓缩了 $x_1,\ldots,x_t$ 的信息（模型的"记忆"）。第一个时刻需要初值 $s_0$（本章算例取 $s_0=0$）。基本 RNN、LSTM、GRU 的区别**只在这个方框（记忆单元）内部的结构**。

### RNN 的局限 (Limitation) { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

RNN 的两个局限 (limitations)：

1. "It may 'memorize' a lot of past events/values."（状态一环扣一环，要"记住"大量历史值，其中很多可能与当前预测无关。）
2. "Due to its complex structure, it is more time-consuming for training."（多了状态和环，训练时误差还要沿时间往回传 (BPTT)，更耗时。）

!!! warning "易错点：别把两个"缺点"搞混"
    - **NN 相比 RNN 的缺点**（第 8 页）：假设记录相互独立，抓不住记录间的依赖。
    - **RNN 自身的局限**（本页）：要记很多历史值、训练耗时。

    2020 Final Q6(d) 问的是前者，答成后者就没分。

## 基本 RNN (Basic RNN) { #sec-1-basic-rnn }

### 基本 RNN：只有一个激活函数 { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

- "The basic RNN is very simple."（基本 RNN 非常简单。）
- "It contains only one single activation function (e.g., 'tanh' and 'ReLU')."（它里面只有一个激活函数，例如 tanh 或 ReLU。）

!!! note "前置知识：tanh 与 ReLU"
    $$
    \tanh(z)=\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}=\frac{e^{2z}-1}{e^{2z}+1}
    $$

    - 取值范围 $(-1,1)$，$\tanh(0)=0$，奇函数。常用值：$\tanh(0.5)=0.4621$，$\tanh(1)=0.7616$，$\tanh(2)=0.9640$，$\tanh(-1)=-0.7616$。
    - $\text{ReLU}(z)=\max(0,z)$：负数变 0，正数原样输出。
    - 本课程所有算例都用 **tanh**。基本 RNN 没有任何门 (gate)。

### 打开基本 RNN 的方框 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }
    ![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }
    ![L11 Slide 23](../assets/slides/L11/s023.jpg){ .slide loading=lazy }
    ![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

记忆单元 (Memory Unit) 内部只有**一个激活函数**（tanh）：$x_t$ 和 $s_{t-1}$ 一起进入激活函数，输出**分成两路**，一路成为 $y_t$，一路成为 $s_t$，所以基本 RNN 中 $y_t=s_t$。

### 基本 RNN 的公式与参数 { #s25 }

![L11 Slide 25](../assets/slides/L11/s025.jpg){ .slide loading=lazy }

参数：权重向量 $W=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，偏置 $b=0.4$。

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)
$$

$$
y_t=s_t
$$

拼接 $[x_t,s_{t-1}]=\begin{bmatrix}x_{t,1}\\x_{t,2}\\s_{t-1}\end{bmatrix}$（$x_t$ 的分量后接 $s_{t-1}$）；$W\cdot v=\sum_{i}w_iv_i$ 是点积，结果是一个数。

把点积展开，基本 RNN 的公式就是：

$$
s_t=\tanh\left(w_1x_{t,1}+w_2x_{t,2}+w_3s_{t-1}+b\right),\qquad y_t=s_t
$$

其中 $w_1=0.7$ 乘第 1 个属性，$w_2=0.3$ 乘第 2 个属性，$w_3=0.4$ 乘**上一时刻的状态 $s_{t-1}$**，$b=0.4$。

这就是 L10 的"一个神经元 + tanh"，只是多了输入 $s_{t-1}$：$w_3s_{t-1}$ 把过去的信息带进来（$w_3=0$ 时退化成普通神经元）。参数个数 = 输入属性数 + 1（给状态）+ 1（偏置）$=2+1+1=4$。

!!! warning "易错点"
    - $W$ 的**第 3 个分量**乘的是 $s_{t-1}$（上一时刻的**状态**），不是目标值 $y$。
    - 点积的结果是一个**数**，要先加上 $b$，再取 $\tanh$；不要对每个分量分别取 $\tanh$。
    - **权重在所有时刻共享**：$t=1$ 和 $t=2$ 用的是同一个 $W$ 和 $b$。
    - 因为 $y_t=s_t=\tanh(\cdot)$，基本 RNN 的输出一定在 $(-1,1)$ 之内。

!!! tip "考点"
    写出基本 RNN 的公式（English）："*In the basic RNN, $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ and $y_t=s_t$, where $[x_t,s_{t-1}]$ is the concatenation of the current input vector $x_t$ and the previous internal state $s_{t-1}$, $W$ is the weight vector and $b$ is the bias.*"

### 训练两步：输入前向传播与误差反向传播 { #s26 }

![L11 Slide 26](../assets/slides/L11/s026.jpg){ .slide loading=lazy }

训练分两步（与 NN 相同）：**Step 1 (Input Forward Propagation)** 输入前向传播：固定 $W$、$b$，代入公式算出 $s_t$、$y_t$ 和误差；**Step 2 (Error Backward Propagation)** 误差反向传播：按误差更新权重（沿时间往回传，BPTT），课件说可交给现成的优化工具（像 Neural Network 一样）。

!!! tip "考点"
    考试只考 **Step 1**：给出 $W$、$b$、数据和初值，求各时刻的 $s_t$、$y_t$ 和误差。题目里的 "Input Forward Propagation" 就是指这个。

## 基本 RNN 算例 { #sec-1-basic-rnn-example }

### 算例数据：两个时间戳 { #s27 }

![L11 Slide 27](../assets/slides/L11/s027.jpg){ .slide loading=lazy }

两个时刻的数据：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

参数沿用 $W=(0.7,0.3,0.4)^{\top}$、$b=0.4$。**同一份数据**后面也用于 LSTM 和 GRU 算例。

### t = 1：初始状态 y0 = s0 = 0 { #s28 }

![L11 Slide 28](../assets/slides/L11/s028.jpg){ .slide loading=lazy }

计算 $s_1$ 需要 $s_0$，时刻 0 没有真实记录，所以**约定初值 $y_0=0$、$s_0=0$**（$x_0$ 只是画图占位，不参与计算；基本 RNN 只用 $s_0$，LSTM/GRU 还要用 $y_0$）。

!!! warning "易错点"
    - 别忘了初值：考题一般会写 "Initially, $y_0=0$ and $s_0=0$"。
    - 如果题目从中间时刻开始（例如 2019、2022 Final 直接问 $t=3$），要用题目给的上一时刻的值（如 $y_2$、$s_2$），不能用 0。

### t = 1：计算 s1、y1 与误差 { #s29 }

![L11 Slide 29](../assets/slides/L11/s029.jpg){ .slide loading=lazy }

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

拼接向量是 $[x_1,s_0]=(0.1,\ 0.4,\ 0)$：前两个数来自 $x_1$，第 3 个数是 $s_0=0$。

$$
y_1=s_1=0.5299
$$

$$
\text{Error}=y_1-y=0.5299-0.3=0.2299
$$

误差为正，说明预测值（0.5299）比目标值（0.3）**偏大**。

!!! note "计算器算 tanh"
    `hyp` → `tan` 即 $\tanh$；或用 $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$：$e^{1.18}=3.2544$，$\tanh(0.59)=\dfrac{2.2544}{4.2544}=0.5299$。统一保留 **4 位小数**，后面的步骤直接用四舍五入后的值继续算（课件和官方答案都这样做）。

### t = 2：把 s1 传下去，计算 s2、y2 与误差 { #s30 }
<span id="s31"></span>

![L11 Slide 31](../assets/slides/L11/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 30–31 页原图（逐步展示）"
    ![L11 Slide 30](../assets/slides/L11/s030.jpg){ .slide loading=lazy }
    ![L11 Slide 31](../assets/slides/L11/s031.jpg){ .slide loading=lazy }

上一时刻的值更新为 $(y_1,s_1)=(0.5299,0.5299)$，计算 $s_2$：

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

**两个时刻汇总**：

| $t$ | 拼接向量 $[x_t,s_{t-1}]$ | $net=W\cdot[\ldots]+b$ | $s_t=y_t$ | 目标 $y$ | Error $=y_t-y$ |
|---|---|---|---|---|---|
| 1 | $(0.1,\ 0.4,\ 0)$ | 0.59 | 0.5299 | 0.3 | 0.2299 |
| 2 | $(0.7,\ 0.9,\ 0.5299)$ | 1.3720 | 0.8791 | 0.5 | 0.3791 |

!!! info "直观理解：记忆到底起了什么作用？"
    $t=2$ 的 $net$ 里有一项 $0.4\times0.5299=0.2120$，它就是从 $t=1$ 带过来的"记忆"。如果没有这一项（相当于普通神经网络，只看 $x_2$），$net=0.49+0.27+0.4=1.16$，输出 $\tanh(1.16)=0.8210$；有了记忆，输出变成 0.8791。可见 $t=2$ 的预测**确实受到 $t=1$ 记录的影响**，这正是 RNN 能捕捉依赖的原因。

!!! warning "易错点"
    - $t=2$ 拼接向量的第 3 个分量是 **$s_1=0.5299$**（上一时刻的状态），不是 $t=1$ 的目标值 0.3，也不是 0。
    - 误差按课件定义是 **$y_t-y$**（预测减目标），符号要和课件一致。
    - 中间值用 4 位小数（0.5299）继续算，和课件、官方答案保持一致；最终答案也保留 4 位小数。

!!! tip "考点"
    基本 RNN 前向传播的答题模板（English）：
    
    *Step 1 (Input Forward Propagation). When $t=1$: $s_1=\tanh(W\cdot[x_1,s_0]+b)=\tanh(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\tanh(0.59)=0.5299$; $y_1=s_1=0.5299$; Error $=y_1-y=0.5299-0.3=0.2299$. When $t=2$: $s_2=\tanh(W\cdot[x_2,s_1]+b)=\tanh(1.3720)=0.8791$; $y_2=0.8791$; Error $=0.8791-0.5=0.3791$.*

## 传统 LSTM：动机与六个组件 { #sec-1-lstm-concepts }

### 基本 RNN 的缺点 (Disadvantage of Basic RNN) { #s33 }

![L11 Slide 33](../assets/slides/L11/s033.jpg){ .slide loading=lazy }

1. "The basic RNN model is too 'simple'."（基本 RNN 太"简单"。）
2. "It could not simulate our human brain too much."（它不能很好地模拟人脑。）
3. "It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the RNN model)."（它不容易收敛，可能要训练很久。）

- **太简单 / 不像人脑**：记多少旧的、收多少新的完全由一组固定权重决定，**不能选择性地遗忘或记住**；LSTM 用几个"门"来模拟这些"决定"。
- **难收敛**：长序列上误差往回传要连乘很多次，梯度消失/爆炸；LSTM 的"加法"式状态更新可以缓解。

!!! tip "考点"
    "*What is the disadvantage of the basic RNN?*"
    
    *The basic RNN model is too simple. It could not simulate our human brain too much. It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the model).*

### 内部状态变量与 LSTM 的名字 { #s34 }

![L11 Slide 34](../assets/slides/L11/s034.jpg){ .slide loading=lazy }

- "Before we give the details of our brain, we want to emphasize that there is an internal state variable (i.e., variable $s_t$) to store our memory (i.e., a value)."（在介绍"大脑"细节之前先强调：有一个内部状态变量 $s_t$ 用来存储记忆，它是一个值。）
- "The next RNN to be described is called the **LSTM (Long Short-Term Memory)** model."（接下来介绍的 RNN 叫 LSTM，长短期记忆模型。）

LSTM 的 $s_t$ 是**专门存记忆的变量**，**不等于**输出 $y_t$（$s_t$ 是脑子里记着的，$y_t$ 是说出口的）。"Long Short-Term Memory"：让短期记忆（状态）能保持很长时间。

### 遗忘特征与输入特征 (Forget / Input Feature) { #s35 }

![L11 Slide 35](../assets/slides/L11/s035.jpg){ .slide loading=lazy }

"It could simulate the brain process."（LSTM 能模拟大脑的处理过程。）具体有：

- **Forget Feature（遗忘特征）**：It could "decide" to forget a portion of the internal state variable.（可以"决定"忘掉内部状态变量的一部分。）
- **Input Feature（输入特征）**：
    - It could "decide" to input a portion of the input variable for the model.（可以"决定"把输入变量的一部分输入模型。）
    - It could "decide" the strength of the input for the model (i.e., the activation function) (called the "weight" of the input).（可以"决定"输入的强度，即激活函数的输出，称为输入的"权重"。）

**对应的门**：

| 特征 | 对应的门 | 变量 | 作用 |
|---|---|---|---|
| 忘掉一部分状态 | 遗忘门 | $f_t\in(0,1)$ | 旧记忆保留 $f_t\cdot s_{t-1}$ |
| 输入一部分输入 | 输入门 | $i_t\in(0,1)$ | 新内容写入的比例 |
| 输入的强度 | 输入激活门 | $a_t\in(-1,1)$ | 新内容本身（候选记忆） |

### 输出特征 (Output Feature) { #s36 }

![L11 Slide 36](../assets/slides/L11/s036.jpg){ .slide loading=lazy }

- **Output Feature（输出特征）**：
    - It could "decide" to output a portion of the output for the model.（可以"决定"只输出一部分。）
    - It could "decide" the strength of the output for the model (i.e., the activation function) (called the "weight" of the output).（可以"决定"输出的强度，即激活函数，称为输出的"权重"。）

**对应公式**：输出门 $o_t\in(0,1)$ 决定"说出多少"；$\tanh(s_t)$ 是记忆经过激活函数后的"强度"；最终输出 $y_t=o_t\cdot\tanh(s_t)$（第 47–48 页）。

### LSTM 的六个组件与六个门 { #s37 }

![L11 Slide 37](../assets/slides/L11/s037.jpg){ .slide loading=lazy }

6 个组件 (component) 及对应的门 (gate)：

| 组件 (component) | 课件气泡里的门名 | 变量 | 公式（第 41–48 页） | 激活函数 |
|---|---|---|---|---|
| Forget component | Forget gate | $f_t$ | $\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)$ | sigmoid |
| Input component | Input gate | $i_t$ | $\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)$ | sigmoid |
| Input activation component | Input activation gate | $a_t$ | $\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$ | tanh |
| Internal state component | Input state gate（应为 Internal state gate） | $s_t$ | $f_t\cdot s_{t-1}+i_t\cdot a_t$ | 无 |
| Output component | Output gate | $o_t$ | $\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)$ | sigmoid |
| Final output component | Final output gate | $y_t$ | $o_t\cdot\tanh(s_t)$ | tanh |

课件中 "Input state gate" 即 Internal state gate，"Output state gate"、"Final Output state gate" 即 Output gate、Final output gate。

!!! tip "考点"
    "*List the components (gates) of the traditional LSTM.*"
    
    *Forget gate, input gate, input activation gate, internal state gate, output gate and final output gate.*

## 传统 LSTM：逐门搭建结构图 { #sec-1-lstm-gates }

### LSTM 的外框：多了一条上一时刻输出的反馈线 { #s38 }
<span id="s39"></span><span id="s40"></span>

![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 38–40 页原图（逐步展示）"
    ![L11 Slide 38](../assets/slides/L11/s038.jpg){ .slide loading=lazy }
    ![L11 Slide 39](../assets/slides/L11/s039.jpg){ .slide loading=lazy }
    ![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }

**关键区别**：LSTM 在时刻 $t$ 有**三个输入**：$x_t$、$s_{t-1}$、$y_{t-1}$；**两个输出都要传下去**：$y_t$ 和 $s_t$。

| | 基本 RNN | 传统 LSTM |
|---|---|---|
| 来自上一时刻的输入 | $s_{t-1}$（$=y_{t-1}$） | $s_{t-1}$ **和** $y_{t-1}$ |
| 为什么 | $y_t=s_t$，一根线就够 | $y_t\neq s_t$，需要两根线 |

### 遗忘门 (Forget gate) { #s41 }

![L11 Slide 41](../assets/slides/L11/s041.jpg){ .slide loading=lazy }

参数：$W_f=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b_f=0.4$。遗忘门 (Forget gate)：

$$
f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)
$$

Sigmoid 函数：

$$
y=\sigma(net)=\frac{1}{1+e^{-net}}
$$

!!! note "Sigmoid 函数 σ"
    取值范围 $(0,1)$，$\sigma(0)=0.5$，单调递增。常用值：$\sigma(-2)=0.1192$，$\sigma(-1)=0.2689$，$\sigma(0.5)=0.6225$，$\sigma(1)=0.7311$，$\sigma(2)=0.8808$。计算器：先算 $e^{-z}$，再算 $1/(1+e^{-z})$，例如 $\sigma(0.59)=1/(1+e^{-0.59})=1/(1+0.5543)=0.6434$。

门用 sigmoid：$f_t\in(0,1)$ 是旧记忆的**保留比例**，$f_t\approx1$ 几乎全部保留，$f_t\approx0$ 几乎全部忘掉（后面乘在 $s_{t-1}$ 上：$f_t\cdot s_{t-1}$）。

!!! warning "易错点：门的输入是上一时刻的输出 y，不是状态 s"
    LSTM 所有门（$f,i,a,o$）的输入都是 $[x_t,y_{t-1}]$，即当前输入加上**上一时刻的输出**。$W_f$ 的第 3 个分量乘的是 $y_{t-1}$。这一点和基本 RNN 不同（基本 RNN 用 $s_{t-1}$，只是那里 $s_{t-1}=y_{t-1}$）。

### 输入门 (Input gate) { #s42 }

![L11 Slide 42](../assets/slides/L11/s042.jpg){ .slide loading=lazy }

参数：$W_i=\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}$，$b_i=0.2$。输入门 (Input gate)：

$$
i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)
$$

$i_t\in(0,1)$ 决定**新内容写入记忆的比例**；输入与遗忘门相同（都是 $[x_t,y_{t-1}]$），但**权重不同**。

### 输入激活门 (Input activation gate) { #s43 }
<span id="s44"></span>

![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

??? abstract "查看第 43–44 页原图"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }
    ![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

参数：$W_a=\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}$，$b_a=0.5$。输入激活门 (Input activation gate)：

$$
a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)
$$

$a_t\in(-1,1)$ 是**候选的新记忆内容**（输入的强度，"weight" of the input）。形式与基本 RNN 相同（$\tanh(W\cdot[\ldots]+b)$），只是拼接的是 $y_{t-1}$ 而不是 $s_{t-1}$；LSTM 再用门控制它写入多少。

!!! info "为什么门用 sigmoid，内容用 tanh？"
    - **门**（$f_t,i_t,o_t$）表示"比例"，必须在 0 到 1 之间 → 用 sigmoid。
    - **内容**（$a_t$、$\tanh(s_t)$）表示信息本身，可以是正的也可以是负的 → 用取值在 $(-1,1)$ 的 tanh。

### 内部状态门 (Internal state gate) { #s45 }
<span id="s46"></span>

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图"
    ![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }
    ![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

内部状态门 (Internal state gate)，LSTM 最核心的一条式子（只有乘和加，**没有权重、没有激活函数**；本章各量都是一个数，"$\cdot$" 是普通乘法，一般情形为逐元素乘法 $\odot$）：

$$
\underbrace{s_t}_{\text{new memory}}=\underbrace{f_t\cdot s_{t-1}}_{\text{kept old memory}}+\underbrace{i_t\cdot a_t}_{\text{written new content}}
$$

- 两个极端：$f_t=1,\ i_t=0$ 时 $s_t=s_{t-1}$（记忆原封不动传下去）；$f_t=0,\ i_t=1$ 时 $s_t=a_t$（旧记忆全部被新内容替换）。
- $f_t$ 接近 1 时记忆几乎无损地一步步传下去，所以 LSTM 能"**记住更长的序列**"（加法式更新也缓解梯度消失）。
- $s_t$ **不一定**在 $(-1,1)$ 内：$\lvert s_t\rvert$ 最多比 $\lvert s_{t-1}\rvert$ 多不到 1，多步累积后可以超过 1（例如历年 EX07 官方答案里 $s_3=1.1139$）。

!!! warning "易错点"
    - 乘 $f_t$ 的是 **$s_{t-1}$**（上一时刻的内部状态），不是 $y_{t-1}$。
    - 门的输入用 $y_{t-1}$，状态更新用 $s_{t-1}$，这是 LSTM 计算里**最常见的混淆**。

### 输出门 (Output gate) { #s47 }

![L11 Slide 47](../assets/slides/L11/s047.jpg){ .slide loading=lazy }

参数：$W_o=\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}$，$b_o=0.3$。输出门 (Output gate)：

$$
o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)
$$

$o_t\in(0,1)$ 决定**把记忆输出多少**；$o_t$ 只依赖 $x_t$、$y_{t-1}$，与 $s_t$ 无关。课件计算顺序：$f\to i\to a\to s\to o\to y$。

### 最终输出门与完整的 LSTM 结构 { #s48 }
<span id="s49"></span>

![L11 Slide 49](../assets/slides/L11/s049.jpg){ .slide loading=lazy }

??? abstract "查看第 48–49 页原图"
    ![L11 Slide 48](../assets/slides/L11/s048.jpg){ .slide loading=lazy }
    ![L11 Slide 49](../assets/slides/L11/s049.jpg){ .slide loading=lazy }

最终输出门 (Final output gate)：$s_t$ 先过 tanh 再乘 $o_t$，$y_t=o_t\cdot\tanh(s_t)$。

**完整公式（务必背下来）**：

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

**数据流示意**：

```text
 s_{t-1} ---------------> (x) ------------> (+) -----------+------------> s_t
                           ^                 ^             |
                           | f_t             | i_t * a_t   v
 [x_t, y_{t-1}] --> sigma(W_f,b_f)           |           tanh
                --> sigma(W_i,b_i) -- i_t --(x)            |
                --> tanh (W_a,b_a) -- a_t ---^             v
                --> sigma(W_o,b_o) -- o_t ---------------> (x) ----------> y_t
```

**本章使用的参数**：

| 门 | 权重向量（依次乘 $x_{t,1},x_{t,2},y_{t-1}$） | 偏置 |
|---|---|---|
| 遗忘门 $f$ | $W_f=(0.7,\ 0.3,\ 0.4)^{\top}$ | $b_f=0.4$ |
| 输入门 $i$ | $W_i=(0.2,\ 0.3,\ 0.4)^{\top}$ | $b_i=0.2$ |
| 输入激活门 $a$ | $W_a=(0.4,\ 0.2,\ 0.1)^{\top}$ | $b_a=0.5$ |
| 输出门 $o$ | $W_o=(0.8,\ 0.9,\ 0.2)^{\top}$ | $b_o=0.3$ |

共 $4\times(3+1)=16$ 个参数，是基本 RNN（4 个）的 4 倍，所以 LSTM 训练更慢。

!!! warning "易错点"
    - $y_t$ 里取的是 **$\tanh(s_t)$**，用**当前**时刻的 $s_t$，不是 $s_{t-1}$。
    - $s_t$ 和 $y_t$ 这两条式子**没有权重**，只有乘法和加法（$y_t$ 里多一个 tanh）。
    - 因为 $o_t\in(0,1)$、$\tanh(s_t)\in(-1,1)$，所以 $y_t\in(-1,1)$，且 $\lvert y_t\rvert\le\lvert\tanh(s_t)\rvert$。
    - 四个门的拼接向量**都相同**，都是 $[x_t,y_{t-1}]$，同一时刻只需写一次。

!!! tip "考点"
    1. 默写 6 条公式并说明各门作用（English）：
        - *Forget gate $f_t$ decides what portion of the previous internal state $s_{t-1}$ to keep.*
        - *Input gate $i_t$ decides what portion of the input to store.*
        - *Input activation gate $a_t$ computes the strength (weight) of the input (the candidate value).*
        - *Internal state gate: $s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$.*
        - *Output gate $o_t$ decides what portion of the output to produce.*
        - *Final output gate: $y_t=o_t\cdot\tanh(s_t)$.*
    2. 给参数做前向计算（历年 EX07、HW2 Q9）：每个时刻按 $f\to i\to a\to s\to o\to y\to$ Error 的顺序逐行写，保留 4 位小数。

## 传统 LSTM 算例 { #sec-1-lstm-example }

### LSTM 的训练也分两步 { #s50 }

![L11 Slide 50](../assets/slides/L11/s050.jpg){ .slide loading=lazy }

与基本 RNN 相同：训练分 Step 1（Input Forward Propagation）和 Step 2（Error Backward Propagation，交给现成优化工具）；考试只考 Step 1。

### 算例数据（与基本 RNN 相同） { #s51 }

![L11 Slide 51](../assets/slides/L11/s051.jpg){ .slide loading=lazy }

数据与基本 RNN 相同：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

参数为上表四组 $W$、$b$（基本 RNN 的误差是 0.2299 和 0.3791，可对比）。

### t = 1 的 LSTM：初值 y0 = s0 = 0 { #s52 }

![L11 Slide 52](../assets/slides/L11/s052.jpg){ .slide loading=lazy }

初值 $y_0=0$、$s_0=0$ 都**真正被用到**：$y_0$ 进入四个门，拼接向量 $[x_1,y_0]=(0.1,\ 0.4,\ 0)$（$t=1$ 时每个 $W$ 的第 3 个分量都乘以 0）；$s_0$ 进入遗忘乘法 $f_1\cdot s_0$。

### t = 1：遗忘门 f1 { #s53 }

![L11 Slide 53](../assets/slides/L11/s053.jpg){ .slide loading=lazy }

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

$f_1=0.6434$ 表示保留 64.34% 的旧记忆；但 $s_0=0$，所以 $t=1$ 时遗忘门实际不起作用（$f_1\cdot s_0=0$）。

!!! warning "易错点"
    - sigmoid 是 $\dfrac{1}{1+e^{-z}}$，指数上是 **$-z$**。写成 $e^{z}$ 会得到 $1/(1+1.8040)=0.3566$，这是错的。
    - 别把 sigmoid 按成 tanh：$\sigma(0.59)=0.6434$，$\tanh(0.59)=0.5299$。

### t = 1：输入门 i1 { #s54 }

![L11 Slide 54](../assets/slides/L11/s054.jpg){ .slide loading=lazy }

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

$i_1=0.5842$：候选新内容 $a_1$ 的 58.42% 写入记忆。拼接向量与遗忘门相同，只是换了一组权重和偏置。

!!! tip "考点：LSTM 单个门的标准写法"
    考场上每个门都按"公式 → 代入向量 → 展开点积 → 求 $net$ → 激活 → 4 位小数"的格式写，例如：
    
    *$f_1=\sigma(W_f[x_1,y_0]+b_f)=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\sigma(0.59)=0.6434$*
    
    *$i_1=\sigma(W_i[x_1,y_0]+b_i)=\sigma(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.2)=\sigma(0.34)=0.5842$*
    
    写出中间的 $net$ 值（0.59、0.34）很重要：即使最后一步按错计算器，也能拿到过程分。

### LSTM 例子 t=1（续）：输入激活门 a1 { #s55 }

![L11 Slide 55](../assets/slides/L11/s055.jpg){ .slide loading=lazy }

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
    - 每个门都有**自己的**一组 $W$ 和 $b$。算 $a_1$ 必须用 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$，不要顺手用了 $W_f$ 或 $W_i$。
    - 本例里有几组参数“撞脸”，特别容易抄错：LSTM 的 $W_a,b_a$ 和后面 GRU 的**更新门** $W_u,b_u$ 完全相同（都是 $(0.4,0.2,0.1)$ 和 0.5），所以两者的净输入都是 0.62，但 LSTM 用 tanh 得 0.5511，GRU 用 σ 得 0.6502（[GRU 例子 t=1：更新门 u1](#s95)）。
    - 向量第三个分量乘的是 **上一时刻输出** $y_{t-1}$，不是内部状态 $s_{t-1}$。t=1 时两者都是 0，看不出区别；到 t=2 就会出错（见 [LSTM 例子 t=2：遗忘门 f2](#s61)）。

### LSTM 例子 t=1：更新内部状态 s1 { #s56 }

![L11 Slide 56](../assets/slides/L11/s056.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s_1&=f_1\cdot s_0+i_1\cdot a_1\\
&=0.6434\times0+0.5842\times0.5511\\
&=0+0.32195\approx0.3220
\end{aligned}
$$

$s_0=0$，第一项一定是 0；新记忆完全来自当前输入：候选内容 0.5511 只放进来约 58.42%，得到 0.3220。

### LSTM 例子 t=1：输出门 o1 { #s57 }

![L11 Slide 57](../assets/slides/L11/s057.jpg){ .slide loading=lazy }

$$
\begin{aligned}
o_1&=\sigma\left(W_o\cdot[x_1,y_0]+b_o\right)
=\sigma\left(\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.3\right)\\
&=\sigma(0.8\times0.1+0.9\times0.4+0.2\times0+0.3)\\
&=\sigma(0.08+0.36+0+0.3)=\sigma(0.74)\\
&=\frac{1}{1+e^{-0.74}}=\frac{1}{1+0.4771}=\frac{1}{1.4771}\approx0.6770
\end{aligned}
$$

$o_1=0.677$：约 67.7% 的（压缩后的）记忆会被输出。

### LSTM 例子 t=1：最终输出 y1 { #s58 }

![L11 Slide 58](../assets/slides/L11/s058.jpg){ .slide loading=lazy }

$$
\begin{aligned}
y_1&=o_1\cdot\tanh(s_1)=0.6770\times\tanh(0.3220)\\
\tanh(0.3220)&=\frac{e^{0.644}-1}{e^{0.644}+1}=\frac{1.9041-1}{1.9041+1}=\frac{0.9041}{2.9041}\approx0.3113\\
y_1&=0.6770\times0.3113\approx0.2108
\end{aligned}
$$

!!! warning "0.2107 还是 0.2108？"
    用舍入后的 $o_1=0.6770$、$s_1=0.3220$ 手算得 **0.2108**；课件写 **0.2107**（内部用未舍入值）。只差末位，属舍入误差；课件后面用 0.2107，用 0.2108 继续算最后 $y_2$ 仍然是 0.5393。

### LSTM 例子 t=1：误差，以及把 y1、s1 传给下一时刻 { #s59 }
<span id="s60"></span>

![L11 Slide 59](../assets/slides/L11/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L11 Slide 59](../assets/slides/L11/s059.jpg){ .slide loading=lazy }
    ![L11 Slide 60](../assets/slides/L11/s060.jpg){ .slide loading=lazy }

t=1 的误差（负号表示预测偏小）：

$$
\text{Error}=y_1-y=0.2107-0.3=-0.0893
$$

然后把 **$y_1=0.2107$、$s_1=0.3220$** 作为 t=2 的"上一时刻输入"。LSTM 传两个值：$s_t$ 给下一时刻的 $s_{t+1}=f\cdot s_t+\dots$，$y_t$ 给下一时刻 4 个门的输入 $[x_{t+1},y_t]$（Basic RNN 只传 $s_t$（$=y_t$），GRU 只传 $y_t$）。误差用于 Step 2 调权重，不要求手算。

!!! warning "易错点"
    - 课件的误差定义是 **预测值减真实值**：$\text{Error}=y_t-y$，不是 $y-y_t$。符号写反会被扣分。
    - 第 60 页新的“上一时刻”值是 $y_1=0.2107$ 和 $s_1=0.3220$，两个数不一样；t=2 的 4 个门要用 $y_1=0.2107$，只有 $s_2$ 的公式才用 $s_1=0.3220$。

### LSTM 例子 t=2：遗忘门 f2 { #s61 }

![L11 Slide 61](../assets/slides/L11/s061.jpg){ .slide loading=lazy }

t=2：$x_2=(0.7,0.9)$，上一时刻 $y_1=0.2107$、$s_1=0.3220$。

$$
\begin{aligned}
f_2&=\sigma\left(W_f\cdot[x_2,y_1]+b_f\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2107+0.4)\\
&=\sigma(0.49+0.27+0.08428+0.4)=\sigma(1.24428)\approx\sigma(1.2443)\\
&=\frac{1}{1+e^{-1.2443}}=\frac{1}{1+0.2881}=\frac{1}{1.2881}\approx0.7763
\end{aligned}
$$

第三个分量不再是 0，而是 $y_1=0.2107$：上一条记录的预测结果参与这一条记录的计算（RNN "记住过去"的方式）。$f_2=0.7763$：旧记忆 $s_1$ 保留约 77.63%。

!!! warning "易错点"
    第三个分量填 $y_1=0.2107$，**不是** $s_1=0.3220$。如果填错成 0.3220，净输入变成 1.2888，$f_2$ 就错成 0.7840，后面全错。（对比：basic RNN 在 [t = 2：把 s1 传下去，计算 s2、y2 与误差](#s31) 里填的是 $s_1$，因为 basic RNN 的门直接用 $s_{t-1}$，而且它的 $y_t=s_t$。）

### LSTM 例子 t=2：输入门 i2 { #s62 }

![L11 Slide 62](../assets/slides/L11/s062.jpg){ .slide loading=lazy }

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

![L11 Slide 63](../assets/slides/L11/s063.jpg){ .slide loading=lazy }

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

![L11 Slide 64](../assets/slides/L11/s064.jpg){ .slide loading=lazy }

$$
\begin{aligned}
s_2&=f_2\cdot s_1+i_2\cdot a_2\\
&=0.7763\times0.3220+0.6669\times0.7535\\
&=0.24997+0.50251=0.75248\approx0.7525
\end{aligned}
$$

| 部分 | 计算 | 值 | 含义 |
|---|---|---|---|
| 保留旧记忆 | $f_2\cdot s_1=0.7763\times0.3220$ | 0.2500 | 旧记忆 0.3220 被保留约 77.6% |
| 写入新内容 | $i_2\cdot a_2=0.6669\times0.7535$ | 0.5025 | 候选内容 0.7535 被放进约 66.7% |
| 新记忆 | 两者相加 | 0.7525 | 记忆从 0.3220 增长到 0.7525 |

!!! warning "易错点"
    这一步用的是 $s_1=0.3220$（内部状态），**不是** $y_1=0.2107$。这是整道题唯一用到 $s_{t-1}$ 的地方。

### LSTM 例子 t=2：输出门 o2 { #s65 }

![L11 Slide 65](../assets/slides/L11/s065.jpg){ .slide loading=lazy }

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

![L11 Slide 66](../assets/slides/L11/s066.jpg){ .slide loading=lazy }

$$
\begin{aligned}
\tanh(0.7525)&=\frac{e^{1.505}-1}{e^{1.505}+1}=\frac{4.5042-1}{4.5042+1}=\frac{3.5042}{5.5042}\approx0.6366\\
y_2&=o_2\cdot\tanh(s_2)=0.8471\times0.6366\approx0.5393
\end{aligned}
$$

### LSTM 例子 t=2：误差（LSTM 例子完结） { #s67 }

![L11 Slide 67](../assets/slides/L11/s067.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5393-0.5=0.0393
$$

正号表示 t=2 的预测**略偏大**。

!!! example "LSTM 例子全过程汇总表"
    | t | 输入向量 $[x_t,y_{t-1}]$ | $f_t$ | $i_t$ | $a_t$ | $s_t$ | $o_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | $(0.1,0.4,0)$ | $\sigma(0.59)=0.6434$ | $\sigma(0.34)=0.5842$ | $\tanh(0.62)=0.5511$ | 0.3220 | $\sigma(0.74)=0.6770$ | 0.2107 | 0.3 | −0.0893 |
    | 2 | $(0.7,0.9,0.2107)$ | $\sigma(1.2443)=0.7763$ | $\sigma(0.6943)=0.6669$ | $\tanh(0.9811)=0.7535$ | 0.7525 | $\sigma(1.7121)=0.8471$ | 0.5393 | 0.5 | 0.0393 |

    对比同一份数据上的 basic RNN：$y_1=0.5299$（误差 0.2299）、$y_2=0.8791$（误差 0.3791）。权重都是随手给定、没训练过的，这个对比只是演示。

!!! tip "考点：LSTM 前向传播计算题"
    最可能的考法：给出 LSTM 的 4 组 $W,b$、若干时刻的输入和初始 $y_0,s_0$，要求算出每个时刻的 $f_t,i_t,a_t,s_t,o_t,y_t$ 和误差。标准答题格式（English）：

    - *At t = 1, the input vector is $[x_1,y_0]=(0.1,0.4,0)$.*
    - *Forget gate: $f_1=\sigma(W_f\cdot[x_1,y_0]+b_f)=\sigma(0.59)=0.6434$.* 其余各门同样写成“公式 = 代入 = 净输入 = 结果”。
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
    - 门的输入向量第三个分量是**上一时刻的模型输出** $y_{t-1}$（t = 4 用 0.7111），不是题目给的标签 0.7，也不是 $s_{t-1}$。
    - $s_t$ 公式里用的才是 $s_{t-1}$（t = 3 用 $s_2=0.7$，t = 4 用 $s_3=1.1139$）。
    - $y_t=o_t\cdot\tanh(s_t)$，别漏了 tanh；$a_t$ 用 tanh，四个门用 σ。
    - 误差 = 预测 − 真实，t = 4 是负数，符号要保留。
    - 每一步保留 4 位小数后再代入下一步，和官方答案的舍入方式一致。

## 多层 LSTM / 多层 basic RNN { #sec-2-multi-layer-lstm }

### LSTM 与 basic RNN 也可以多层、多单元 { #s68 }

![L11 Slide 68](../assets/slides/L11/s068.jpg){ .slide loading=lazy }

和神经网络一样，LSTM（以及 basic RNN、GRU）也可以有**多层 (multiple layers)**，每层可以有**多个记忆单元 (multiple memory units)**：多层 NN 中每个圆圈是神经元，多层 RNN 中每个圆圈换成一个**记忆单元**（basic RNN / LSTM / GRU 单元），它除了接收上一层的输出，还带着自己上一时刻的状态。

### 多层 RNN：从一个记忆单元到两层 { #s69 }
<span id="s70"></span><span id="s71"></span>

![L11 Slide 71](../assets/slides/L11/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 69–71 页原图（逐步展示）"
    ![L11 Slide 69](../assets/slides/L11/s069.jpg){ .slide loading=lazy }
    ![L11 Slide 70](../assets/slides/L11/s070.jpg){ .slide loading=lazy }
    ![L11 Slide 71](../assets/slides/L11/s071.jpg){ .slide loading=lazy }

- 前面学的整个 RNN（basic RNN 或 LSTM）其实就是**一个记忆单元**（第 69 页）；
- 两个单元串联：**2 层、每层 1 个单元**（第 70 页）；
- **2 层：第一层 2 个单元，第二层 1 个单元**，$x_1,x_2$ 都连到第一层的两个单元（第 71 页）。

每个小圆都是完整的记忆单元，有自己的 $W,b$，有自己往下一时刻传的 $s$ 和 $y$。

### 多层 RNN 的完整结构 { #s72 }

![L11 Slide 72](../assets/slides/L11/s072.jpg){ .slide loading=lazy }

更大的多层 RNN：输入层 $x_1,\dots,x_5$（5 个输入）→ 隐藏层 5 个记忆单元 → 输出层 4 个记忆单元（输出 $y_1,\dots,y_4$）。拓扑与多层 NN 完全一样，只是每个圆圈是"会记忆的"记忆单元；"多层"对 basic RNN、LSTM、GRU 都通用。

!!! tip "考点"
    简答题可能问：*Can an LSTM have more than one memory unit?* 答：*Yes. Similar to a neural network, an LSTM (or a basic RNN / GRU) can have multiple layers (input layer, hidden layers, output layer), and each layer can contain multiple memory units. Each memory unit performs the LSTM computation and keeps its own state over timestamps.*

## GRU（门控循环单元）的动机与结构 { #sec-2-gru-structure }

### GRU 是 LSTM 的简化变体 { #s74 }

![L11 Slide 74](../assets/slides/L11/s074.jpg){ .slide loading=lazy }

**GRU (Gated Recurrent Unit，门控循环单元)** 是传统 LSTM 的变体，结构相似（同样用 σ 门控制信息流）但更简单：*GRU (Gated Recurrent Unit) is a variation of the traditional LSTM model. Its structure is similar to LSTM but simpler.*

### 传统 LSTM 的性质 { #s75 }

![L11 Slide 75](../assets/slides/L11/s075.jpg){ .slide loading=lazy }

传统 LSTM 的两个优点：

1. **表达能力更强**：它有更强的能力捕捉数据中的性质 (greater power of capturing the properties in the data)，因此结果**通常更准确 (usually more accurate)**。
2. **记得更久**：它能“记住”更长的序列 (remember / memorize longer sequences)。

原因：有独立的内部状态 $s_t$，再加上遗忘、输入、输出三个 σ 门，自由度最高（参数也最多）。

### GRU 的优点 { #s76 }

![L11 Slide 76](../assets/slides/L11/s076.jpg){ .slide loading=lazy }

因为 GRU 结构比传统 LSTM 简单，它有两个优点：

1. **训练时间更短 (the training time is shorter)**；
2. **需要更少的数据点就能捕捉数据的性质 (requires fewer data points to capture the properties of the data)**。

**原因**：结构简单 = 参数少（本章例子：Basic RNN $3+1=4$，LSTM $4\times4=16$，GRU $3\times4=12$）→ 训练快，估计参数需要的数据也少。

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

![L11 Slide 77](../assets/slides/L11/s077.jpg){ .slide loading=lazy }

- 和传统 LSTM 不同，GRU **没有内部状态变量**（即没有变量 $s_t$）来存储记忆。
- 它把**上一条记录的“预测”目标属性值**（即 $y_{t-1}$），经过一个叫 **“重置 (reset)”** 的内部操作之后，作为存储记忆的参考 (reference)。

LSTM 有 $s_t$（内部记忆）和 $y_t$（对外输出）两个量；GRU 合二为一，只留 $y_t$：上一时刻的预测值本身就是记忆，少了状态变量也就少了管理它的门。

!!! warning "易错点"
    “GRU 没有 internal state variable” 是判断题高频点。GRU 只往下一时刻传 $y_t$；在 GRU 的计算题里**没有 $s_0$**，只有 $y_0$。

### GRU 的 Reset Feature 和 Input Feature { #s78 }

![L11 Slide 78](../assets/slides/L11/s078.jpg){ .slide loading=lazy }

GRU 同样在模拟大脑的处理过程，它有以下“功能”：

- **Reset Feature（重置功能）**：把上一条记录的“预测”目标属性值当作存储记忆的参考。→ 对应**重置门** $r_t$：决定在计算新内容时，$y_{t-1}$ 要用多少（$r_t\approx0$ 相当于“重置/忽略过去”，$r_t\approx1$ 相当于完整参考过去）。
- **Input Feature（输入功能）**：决定输入对模型的强度（即激活函数）。→ 对应**输入激活门** $a_t$（用 tanh）。

对比 LSTM（[遗忘特征与输入特征 (Forget / Input Feature)](#s35)）：LSTM 的 Input Feature 有两条（决定输入多少比例 + 决定输入强度），GRU 只保留了“输入强度”这一条；“输入多少比例”的工作交给了更新门。

### GRU 的 Output Feature（由 update 决定比例） { #s79 }

![L11 Slide 79](../assets/slides/L11/s079.jpg){ .slide loading=lazy }

- **Output Feature（输出功能）**：把“上一条记录的预测目标值”的一部分，和“处理过的输入变量”的一部分**组合 (combine)** 起来作为输出。
- **这两部分的比例由更新功能 (the update feature) 决定。**

即

$$
y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
$$

“上一条记录的预测值”= $y_{t-1}$，“处理过的输入”= $a_t$，比例 = 更新门 $u_t$。

### GRU 的 4 个组件 { #s80 }

![L11 Slide 80](../assets/slides/L11/s080.jpg){ .slide loading=lazy }

GRU 的 4 个组件及对应的门：

| GRU 组件 (component) | 对应的门 (gate) | 输出 |
|---|---|---|
| Reset component | Reset gate（重置门） | $r_t$ |
| Input activation component | Input activation gate（输入激活门） | $a_t$ |
| Update component | Update gate（更新门） | $u_t$ |
| Final output component | Final output gate（最终输出门） | $y_t$ |

**与 LSTM 的 6 个组件（[LSTM 的六个组件与六个门](#s37)）对照**：

| 传统 LSTM | GRU | 说明 |
|---|---|---|
| Forget gate $f_t$ + Input gate $i_t$ | Update gate $u_t$ | GRU 用一个 $u_t$ 同时决定“留多少旧的（$1-u_t$）、放多少新的（$u_t$）” |
| Input activation gate $a_t$ | Input activation gate $a_t$ | 都用 tanh；GRU 版本里的 $y_{t-1}$ 先乘 $r_t$ |
| Internal state gate $s_t$ | （无） | GRU 没有内部状态 |
| Output gate $o_t$ | （无） | GRU 不再单独控制输出比例 |
| Final output gate $y_t$ | Final output gate $y_t$ | 公式不同 |
| （无） | Reset gate $r_t$ | GRU 新增 |

!!! tip "考点"
    *Name the components (gates) of GRU.* → *Reset gate, input activation gate, update gate and final output gate.* 对比 LSTM：*forget gate, input gate, input activation gate, internal state gate, output gate and final output gate.* 记数量：**LSTM 6 个，GRU 4 个**。

### 展开图对比：RNN → LSTM → GRU → GRU 的记忆单元 { #s81 }
<span id="s82"></span><span id="s83"></span><span id="s84"></span>

![L11 Slide 83](../assets/slides/L11/s083.jpg){ .slide loading=lazy }

??? abstract "查看第 81–84 页原图（逐步展示）"
    ![L11 Slide 81](../assets/slides/L11/s081.jpg){ .slide loading=lazy }
    ![L11 Slide 82](../assets/slides/L11/s082.jpg){ .slide loading=lazy }
    ![L11 Slide 83](../assets/slides/L11/s083.jpg){ .slide loading=lazy }
    ![L11 Slide 84](../assets/slides/L11/s084.jpg){ .slide loading=lazy }

展开图看时刻之间传什么：通用 RNN 传 $s_{t-1}$（第 81 页）；传统 LSTM 传 $s_{t-1}$ **和** $y_{t-1}$ 两条（第 82 页）；GRU **只传 $y_{t-1}$**，没有 $s$（第 83 页）；第 84 页打开 GRU 的记忆单元 (Memory Unit)。

!!! tip "考点：看图辨模型"
    看展开图上时刻之间传什么：**只传 $s$（且 $y=s$）→ basic RNN；传 $s$ 和 $y$ → 传统 LSTM；只传 $y$ → GRU。**

### GRU 第 1 个门：重置门 r_t { #s85 }

![L11 Slide 85](../assets/slides/L11/s085.jpg){ .slide loading=lazy }

重置门 (Reset gate)：

$$
r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)
$$

本例参数：$W_r=(0.7,\ 0.3,\ 0.4)$，$b_r=0.4$。

$r_t\in(0,1)$ 会去乘 $y_{t-1}$，决定计算新内容时参考多少上一时刻的预测：接近 0 → 几乎忽略过去（"重置"记忆），接近 1 → 充分参考过去。

!!! note "注意参数的“撞脸”"
    $W_r,b_r$ 与 LSTM 的 $W_f,b_f$（也与 basic RNN 的 $W,b$）完全相同：$(0.7,0.3,0.4)$、0.4。所以 t=1 时 $r_1$ 会等于 LSTM 的 $f_1=0.6434$（见 [GRU 例子 t=1：重置门 r1](#s93)）。

### GRU 第 2 个门：输入激活门 a_t { #s86 }

![L11 Slide 86](../assets/slides/L11/s086.jpg){ .slide loading=lazy }

输入激活门 (Input activation gate)：先把 $y_{t-1}$ 乘上 $r_t$，再与 $x_t$ 拼接进 tanh：

$$
a_t=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)
$$

本例参数：$W_a=(0.2,\ 0.3,\ 0.4)$，$b_a=0.3$。

与 LSTM 的 $a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$ 不同，GRU 拼接的是 $r_t\cdot y_{t-1}$（即 "with an internal operation called reset"）。

!!! warning "易错点"
    - 向量第三个分量是 **$r_t\cdot y_{t-1}$**（一个数），不是 $y_{t-1}$，也不是 $r_t$。
    - GRU 的 $W_a=(0.2,0.3,0.4)$、$b_a=0.3$，和 LSTM 例子的 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$ **不一样**；倒是和 LSTM 的 $W_i$ 相同（但偏置不同：$b_i=0.2$）。

### GRU 第 3 个门：更新门 u_t { #s87 }

![L11 Slide 87](../assets/slides/L11/s087.jpg){ .slide loading=lazy }

更新门 (Update gate)：

$$
u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)
$$

本例参数：$W_u=(0.4,\ 0.2,\ 0.1)$，$b_u=0.5$。

$u_t\in(0,1)$ 决定 $y_{t-1}$ 与 $a_t$ 两部分的比例 (update feature)；更新门用**原始的** $y_{t-1}$（没有乘 $r_t$），和重置门一样。

### GRU 第 4 个门：最终输出门 y_t（完整结构） { #s88 }
<span id="s89"></span>

![L11 Slide 88](../assets/slides/L11/s088.jpg){ .slide loading=lazy }

??? abstract "查看第 88–89 页原图（逐步展示）"
    ![L11 Slide 88](../assets/slides/L11/s088.jpg){ .slide loading=lazy }
    ![L11 Slide 89](../assets/slides/L11/s089.jpg){ .slide loading=lazy }

最终输出门 (Final output gate)：$(1-u_t)\cdot y_{t-1}$ 与 $u_t\cdot a_t$ 相加。

GRU 完整公式（考试必须默写）：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
\end{aligned}
$$

!!! note "加权平均 (convex combination)"
    $0\le u_t\le1$ 时 $y_t$ 是 $y_{t-1}$ 与 $a_t$ 的加权平均，一定介于两者之间：$u_t$ 越大越"相信新内容"，越小越"保持上一次的预测"。

!!! info "GRU 用 1 个门干 LSTM 2 个门的活"
    $$
    \text{LSTM: } s_t=f_t\cdot s_{t-1}+i_t\cdot a_t\qquad\text{GRU: } y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    $$

    LSTM 的保留比例 $f_t$ 和写入比例 $i_t$ 是两个独立的门；GRU 把它们绑在一起：保留 $1-u_t$、写入 $u_t$，两者之和恒为 1。少一个门、少一个状态变量、也不需要输出门，所以更简单、更快。

!!! warning "易错点"
    - $(1-u_t)$ 乘的是 **$y_{t-1}$**，$u_t$ 乘的是 **$a_t$**，不要反过来。记法：$u$ = update = “更新成新内容的比例”。
    - GRU 的 $y_t$ 外面**没有** tanh，也没有输出门；LSTM 的 $y_t=o_t\cdot\tanh(s_t)$。

## GRU 前向传播例子 { #sec-2-gru-example }

### GRU 的训练也分两步 { #s90 }

![L11 Slide 90](../assets/slides/L11/s090.jpg){ .slide loading=lazy }

与 basic RNN、LSTM 相同：训练分 Step 1（Input Forward Propagation）和 Step 2（Error Backward Propagation，交给现成优化工具）；考试只考 Step 1 手算。

### GRU 例子：同一份两时刻数据 { #s91 }

![L11 Slide 91](../assets/slides/L11/s091.jpg){ .slide loading=lazy }

数据与 basic RNN、LSTM 例子**完全相同**：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$ |
|---|---|---|---|
| t=1 | 0.1 | 0.4 | 0.3 |
| t=2 | 0.7 | 0.9 | 0.5 |

### GRU 例子：t=1 时的展开图 { #s92 }

![L11 Slide 92](../assets/slides/L11/s092.jpg){ .slide loading=lazy }

初始值 $y_0=0$（Timestamp 0 只为提供初始值）；和 LSTM 相比，GRU **只需要 $y_0$，没有 $s_0$**。

### GRU 例子 t=1：重置门 r1 { #s93 }

![L11 Slide 93](../assets/slides/L11/s093.jpg){ .slide loading=lazy }

3 组参数：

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

（与 LSTM 的 $f_1$ 完全相同，因为参数相同。）

### GRU 例子 t=1：输入激活门 a1 { #s94 }

![L11 Slide 94](../assets/slides/L11/s094.jpg){ .slide loading=lazy }

第三个分量是 $r_1\cdot y_0=0.6434\cdot0$（重置门作用在 $y_{t-1}$ 上）：

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,\ r_1\cdot y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0.6434\times0\end{bmatrix}+0.3\right)\\
&=\tanh(0.2\times0.1+0.3\times0.4+0.4\times0+0.3)\\
&=\tanh(0.02+0.12+0+0.3)=\tanh(0.44)\\
&=\frac{e^{0.88}-1}{e^{0.88}+1}=\frac{2.4109-1}{2.4109+1}=\frac{1.4109}{3.4109}\approx0.4136
\end{aligned}
$$

因为 $y_0=0$，$r_1\cdot y_0=0$，t=1 时重置门其实没有影响（不管 $r_1$ 是多少）；到 t=2 才真正起作用。

### GRU 例子 t=1：更新门 u1 { #s95 }

![L11 Slide 95](../assets/slides/L11/s095.jpg){ .slide loading=lazy }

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
    更新门的向量第三个分量用的是 **$y_0$ 本身**，没有乘 $r_1$。只有输入激活门 $a_t$ 才用 $r_t\cdot y_{t-1}$。

### GRU 例子 t=1：最终输出 y1 { #s96 }

![L11 Slide 96](../assets/slides/L11/s096.jpg){ .slide loading=lazy }

$$
\begin{aligned}
y_1&=(1-u_1)\cdot y_0+u_1\cdot a_1\\
&=(1-0.6502)\times0+0.6502\times0.4136\\
&=0+0.26892\approx0.2689
\end{aligned}
$$

!!! warning "0.2690 还是 0.2689？"
    用舍入后的 $u_1=0.6502$、$a_1=0.4136$ 相乘得 **0.2689**；课件写 **0.2690**（用未舍入值）。末位差属舍入误差；课件后面一直用 0.2690，即使用 0.2689 继续算，最终 $y_2$ 仍是 0.5543。

$y_0=0$，所以"保留旧预测"那一项为 0，$y_1$ 完全来自新内容：把候选值 $a_1=0.4136$ 取了 65.02%。

### GRU 例子 t=1：误差，以及把 y1 传给下一时刻 { #s97 }
<span id="s98"></span>

![L11 Slide 97](../assets/slides/L11/s097.jpg){ .slide loading=lazy }

??? abstract "查看第 97–98 页原图（逐步展示）"
    ![L11 Slide 97](../assets/slides/L11/s097.jpg){ .slide loading=lazy }
    ![L11 Slide 98](../assets/slides/L11/s098.jpg){ .slide loading=lazy }

t=1 误差（预测偏小）：

$$
\text{Error}=y_1-y=0.2690-0.3=-0.0310
$$

GRU 只把 **$y_1=0.2690$** 一个数传给 t=2（LSTM 要传 $y_1$ 和 $s_1$ 两个数）。

### GRU 例子 t=2：重置门 r2 { #s99 }

![L11 Slide 99](../assets/slides/L11/s099.jpg){ .slide loading=lazy }

t=2：$x_2=(0.7,0.9)$，上一时刻输出 $y_1=0.2690$。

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

![L11 Slide 100](../assets/slides/L11/s100.jpg){ .slide loading=lazy }

先算被重置后的上一时刻输出：

$$
r_2\cdot y_1=0.7803\times0.2690=0.20990\approx0.2099
$$

再代入：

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
    对 0.7940 求 tanh 四舍五入得 **0.6607**；课件写 **0.6606**（内部用未舍入的净输入 0.793951）。属舍入误差；若用 0.6607 继续算，$y_2$ 得 0.5544 而不是 0.5543，两者都应视为正确，写清楚中间值即可。

**重置门的效果**：不重置时（像 LSTM 直接用 $y_1$）第三个分量是 0.2690，乘上 $r_2=0.7803$ 后只剩 0.2099（只参考上一时刻预测的 78%）。

### GRU 例子 t=2：更新门 u2 { #s101 }

![L11 Slide 101](../assets/slides/L11/s101.jpg){ .slide loading=lazy }

$$
\begin{aligned}
u_2&=\sigma\left(W_u\cdot[x_2,y_1]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2690\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.7+0.2\times0.9+0.1\times0.2690+0.5)\\
&=\sigma(0.28+0.18+0.0269+0.5)=\sigma(0.9869)\\
&=\frac{1}{1+e^{-0.9869}}=\frac{1}{1+0.3727}=\frac{1}{1.3727}\approx0.7285
\end{aligned}
$$

注意：第三个分量是 $y_1=0.2690$，**不乘** $r_2$。

### GRU 例子 t=2：最终输出 y2 { #s102 }

![L11 Slide 102](../assets/slides/L11/s102.jpg){ .slide loading=lazy }

$$
\begin{aligned}
y_2&=(1-u_2)\cdot y_1+u_2\cdot a_2\\
&=(1-0.7285)\times0.2690+0.7285\times0.6606\\
&=0.2715\times0.2690+0.48125\\
&=0.07303+0.48125=0.55428\approx0.5543
\end{aligned}
$$

$u_2=0.7285$：新预测 = 约 27% 旧预测（0.2690）+ 约 73% 新内容（0.6606），结果 0.5543 介于两者之间。

### GRU 例子 t=2：误差（GRU 例子完结） { #s103 }

![L11 Slide 103](../assets/slides/L11/s103.jpg){ .slide loading=lazy }

$$
\text{Error}=y_2-y=0.5543-0.5=0.0543
$$

t=2 的预测略偏大。

!!! example "GRU 例子全过程汇总表"
    | t | 上一时刻 $y_{t-1}$ | $r_t$ | $r_t\cdot y_{t-1}$ | $a_t$ | $u_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | $\sigma(0.59)=0.6434$ | 0 | $\tanh(0.44)=0.4136$ | $\sigma(0.62)=0.6502$ | 0.2690 | 0.3 | −0.0310 |
    | 2 | 0.2690 | $\sigma(1.2676)=0.7803$ | 0.2099 | $\tanh(0.7940)=0.6606$ | $\sigma(0.9869)=0.7285$ | 0.5543 | 0.5 | 0.0543 |

!!! example "同一份数据，三个模型的结果对比"
    | 模型 | $y_1$ | Error at t=1 | $y_2$ | Error at t=2 | 出处 |
    |---|---|---|---|---|---|
    | Basic RNN | 0.5299 | 0.2299 | 0.8791 | 0.3791 | [t = 1：计算 s1、y1 与误差](#s29)、[t = 2：把 s1 传下去，计算 s2、y2 与误差](#s31) |
    | 传统 LSTM | 0.2107 | −0.0893 | 0.5393 | 0.0393 | [LSTM 例子 t=1：最终输出 y1](#s58)、[LSTM 例子 t=2：最终输出 y2](#s66) |
    | GRU | 0.2690 | −0.0310 | 0.5543 | 0.0543 | [GRU 例子 t=1：最终输出 y1](#s96)、[GRU 例子 t=2：最终输出 y2](#s102) |

    这些权重都是题目给定、未经训练的，误差大小只是演示用，不能拿来比较模型优劣。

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
    - 重置门 $r_t$ **只乘在 $a_t$ 输入向量的第三个分量** $y_{t-1}$ 上；算 $r_t$ 和 $u_t$ 时用的是原始的 $y_{t-1}$。
    - 输出公式是 $(1-u_t)$ 配 $y_{t-1}$、$u_t$ 配 $a_t$（课件约定，有的教材相反），外面**没有** tanh。
    - t = 4 用 GRU 自己算出的 $y_3=0.8310$，不要拿 LSTM 的 0.7111 或标签 0.7。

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
    - t = 1 时 $y_0=0$、$s_0=0$，向量第三项都是 0，但仍要写出来，表明你知道输入向量是 $[x_t,y_{t-1}]$。
    - LSTM 的 $s_1$：官方用四舍五入后的 $0.6942\times 0.4699=0.3262$；不舍入中间值会得到 0.32626，考试按逐步保留 4 位小数即可。
    - GRU 的重置门只作用在 $a_t$ 的第三个分量；$u_t$ 用原始 $y_{t-1}$。
    - (c) 要同时答优点和缺点各两条；(d) 关键词是 "independent records" vs "dependent records"。

## 多层 GRU { #sec-2-multi-layer-gru }

### GRU 也可以多层、多单元 { #s104 }

![L11 Slide 104](../assets/slides/L11/s104.jpg){ .slide loading=lazy }

“和神经网络一样，GRU 也可以有多层，并且每层有多个记忆单元。”（同多层 LSTM / basic RNN。）

### 多层 GRU：从一个记忆单元到两层 { #s105 }
<span id="s106"></span><span id="s107"></span>

![L11 Slide 107](../assets/slides/L11/s107.jpg){ .slide loading=lazy }

??? abstract "查看第 105–107 页原图（逐步展示）"
    ![L11 Slide 105](../assets/slides/L11/s105.jpg){ .slide loading=lazy }
    ![L11 Slide 106](../assets/slides/L11/s106.jpg){ .slide loading=lazy }
    ![L11 Slide 107](../assets/slides/L11/s107.jpg){ .slide loading=lazy }

与多层 LSTM 相同：一个 GRU 单元 → 2 层、每层 1 个单元 → 第一层 2 个单元（都接收 $x_1$、$x_2$）、第二层 1 个单元输出 $y$。

### 多层 GRU 的完整结构 { #s108 }

![L11 Slide 108](../assets/slides/L11/s108.jpg){ .slide loading=lazy }

与多层 LSTM 相同：输入层 5 个输入 $x_1$–$x_5$，隐藏层 5 个记忆单元，输出层 4 个记忆单元输出 $y_1$–$y_4$；每个圆圈是一个 GRU 单元。

## 本章知识点速查 { #summary }

### 1. 本章主线

- **为什么需要 RNN**：NN 假设记录相互**独立**（逐条训练、互不影响）；当前记录与之前的记录**相关 (dependent)** 时，用 RNN 捕捉这种依赖。
- **RNN = 带环的神经网络**：展开后各时刻依次处理 $x_t\to y_t$，时刻之间传递**内部状态变量** $s_t$；同一组权重在所有时刻共享。
- **RNN 的局限**：可能"记住"太多过去的事件/值；结构复杂，训练更耗时。
- **三种 RNN**：Basic RNN（1 个激活函数）、传统 LSTM（6 个组件）、GRU（LSTM 的简化变体，4 个组件）；都可以多层、每层多个记忆单元。

### 2. 激活函数

| 函数 | 公式 | 值域 | 在本章的用途 |
|---|---|---|---|
| Sigmoid $\sigma$ | $\sigma(z)=\dfrac{1}{1+e^{-z}}$ | $(0,1)$ | 各种“门”（比例）：$f_t,i_t,o_t,r_t,u_t$ |
| tanh | $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$ | $(-1,1)$ | basic RNN 的 $s_t$；LSTM/GRU 的候选内容 $a_t$；LSTM 输出前压缩 $s_t$ |
| ReLU | $\max(0,z)$ | $[0,\infty)$ | basic RNN 的另一种可选激活函数 |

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
| 优点 | 非常简单 | 表达能力强、通常更准确、能记更长序列 | 训练更快、需要的数据更少 |
| 缺点 | 太简单、不能很好模拟人脑、难收敛（训练很久） | 结构复杂、训练慢 | 准确度、记忆长度通常不如 LSTM |

### 5. 前向传播（Step 1）手算清单

1. 写出初始值：basic RNN 写 $s_0$；LSTM 写 $y_0,s_0$；GRU 写 $y_0$（题目没说通常为 0）。
2. 对每个时刻 t：拼出输入向量 $[x_{t,1},x_{t,2},\text{上一时刻的量}]$——basic RNN 用 $s_{t-1}$，LSTM/GRU 用 $y_{t-1}$。
3. 按顺序算各门：每一步都写“点积 + 偏置 = 净输入”，再套 σ 或 tanh。
    - LSTM：$f\to i\to a\to s\to o\to y$；
    - GRU：$r\to(r\cdot y_{t-1})\to a\to u\to y$。
4. 算误差 $y_t-y$。
5. 把需要传递的量（basic RNN：$s_t$；LSTM：$s_t,y_t$；GRU：$y_t$）带到下一时刻，重复。
6. 保留 4 位小数；末位 ±0.0001 的差异来自舍入（课件 LSTM 的 $y_1=0.2107$、GRU 的 $y_1=0.2690$、$a_2=0.6606$ 用的是未舍入中间值）。

Step 2（误差反向传播）交给现成优化工具，不要求手算。

### 6. 三个例子的标准答案（同一份数据：t=1 为 (0.1, 0.4)，y=0.3；t=2 为 (0.7, 0.9)，y=0.5）

| 模型 | 参数 | t=1 | t=2 |
|---|---|---|---|
| Basic RNN | $W=(0.7,0.3,0.4)$，$b=0.4$ | $s_1=\tanh(0.59)=0.5299$，Error 0.2299 | $s_2=\tanh(1.3720)=0.8791$，Error 0.3791 |
| LSTM | $W_f=(0.7,0.3,0.4),b_f=0.4$；$W_i=(0.2,0.3,0.4),b_i=0.2$；$W_a=(0.4,0.2,0.1),b_a=0.5$；$W_o=(0.8,0.9,0.2),b_o=0.3$ | $f_1=0.6434,i_1=0.5842,a_1=0.5511,s_1=0.3220,o_1=0.6770,y_1=0.2107$，Error −0.0893 | $f_2=0.7763,i_2=0.6669,a_2=0.7535,s_2=0.7525,o_2=0.8471,y_2=0.5393$，Error 0.0393 |
| GRU | $W_r=(0.7,0.3,0.4),b_r=0.4$；$W_a=(0.2,0.3,0.4),b_a=0.3$；$W_u=(0.4,0.2,0.1),b_u=0.5$ | $r_1=0.6434,a_1=0.4136,u_1=0.6502,y_1=0.2690$，Error −0.0310 | $r_2=0.7803,a_2=0.6606,u_2=0.7285,y_2=0.5543$，Error 0.0543 |

### 7. 关键英文表述（简答题直接用）

- **Why RNN**: *A neural network assumes that records are independent: training the model with one record is independent of training with another. In some cases the current record is related to the previous records (records are dependent). A recurrent neural network (a neural network with a loop) captures this dependency.*
- **Internal state**: *The RNN keeps an internal state variable $s_t$ to store the memory, which is passed from timestamp t to timestamp t+1.*
- **Limitation of RNN**: *It may memorize a lot of past events/values, and due to its complex structure, training is more time-consuming.*
- **Basic RNN disadvantage**: *It is too simple, cannot simulate the human brain well, and is not easy to converge (training may take a very long time).*
- **LSTM features**: *Forget feature — decides to forget a portion of the internal state; input feature — decides to input a portion of the input and the strength of the input (activation function); output feature — decides to output a portion of the output and its strength.*
- **GRU**: *GRU is a variation of the traditional LSTM with a simpler structure. It has no internal state variable; it regards the predicted target value of the previous record, with a reset operation, as the reference to store memory. The update gate determines the ratio between the portion of the previous predicted value and the portion of the processed input.*
- **LSTM vs GRU**: *LSTM is usually more accurate and can memorize longer sequences; GRU has shorter training time and needs fewer data points.*
- **Training**: *Step 1 input forward propagation; Step 2 error backward propagation, which can be solved by an existing optimization tool.*

### 8. 常见陷阱

- LSTM/GRU 的门用 $y_{t-1}$，**不是** $s_{t-1}$；只有 LSTM 的 $s_t=f_t s_{t-1}+i_t a_t$ 用 $s_{t-1}$。Basic RNN 用 $s_{t-1}$（它的 $y=s$）。
- GRU 只有输入激活门用 $r_t\cdot y_{t-1}$；重置门和更新门都用原始 $y_{t-1}$。
- GRU 输出：$(1-u_t)$ 配 $y_{t-1}$，$u_t$ 配 $a_t$；外面没有 tanh。
- LSTM 输出：$y_t=o_t\cdot\tanh(s_t)$，别忘了 tanh。
- 门（$f,i,o,r,u$）用 σ；候选内容 $a_t$ 用 tanh。
- 每个门用自己的 $W,b$；本例有几组参数数值相同（$W_f=W_r=W_{\text{basic}}$；LSTM 的 $W_a,b_a$ = GRU 的 $W_u,b_u$；LSTM 的 $W_i$ = GRU 的 $W_a$ 但偏置不同），抄题时要对准。
- $W\cdot[\ldots]$ 是点积（结果是一个数），$s_t,y_t$ 公式里的 “·” 是逐元素乘法。
- 误差 = 预测 − 真实，注意符号。
- “GRU 没有 internal state variable”“LSTM 有 6 个组件、GRU 有 4 个”是判断/简答高频点。
- 名称：课件中 "Input state gate" 即 internal state gate，"Output state gate"、"Final Output state gate" 即 output gate、final output gate。
