# L11 · 循环神经网络 (RNN)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 11 · `11-recurrentNeuralNetwork.pptx` · 共 108 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q5 · GRU 在 t=3 的前向传播 (r3, a3, u3, y3) 与误差（同题 Final 2022 Q4）](../papers/final-2019.md#q5)；[历年 Final 2020 Q6(d) · 传统 NN 相对 RNN 的主要缺点（记录独立假设）](../papers/final-2020.md#q6d)；[历年 Final 2022 Q3(a) · 为什么需要 RNN：普通神经网络的“记录独立”假设](../papers/final-2022.md#q3a)；[历年 Final 2022 Q4 · GRU 前向传播 t=3（r3, a3, u3, y3）与误差](../papers/final-2022.md#q4)
    - **本章作业 / 课堂练习（3 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.7 Q1(a) · 传统 LSTM 前向传播（t = 3, 4）](#EX26-30Oct-1)；[2026 课堂练习 Ex.7 Q1(b) · GRU 前向传播（t = 3, 4）](#EX26-30Oct-2)；[历年作业 HW2 Q9 · LSTM 与 GRU 前向传播（t = 1, 2）及模型比较](#PHW2-Q9)

## 本章导学 { #intro }

**这一章解决什么问题？** L10 的神经网络 (neural network, NN) 训练时一条一条地读记录 (record)，并且默认**各条记录相互独立 (independent)**，也就是先学哪条、后学哪条都一样，记录之间没有"前因后果"。可是很多数据天生就是**序列 (sequence)**：股票每天的价格、每小时的气温、一句话里的单词……今天的记录和昨天的记录是**相关的 (dependent)**。**循环神经网络 (Recurrent Neural Network, RNN)** 可以理解成"带一个环 (loop) 的神经网络"：处理第 $t$ 个时刻的记录时，它会把上一个时刻留下的"记忆"一起带进来，所以能捕捉记录之间的依赖。

**在数据挖掘里的位置**：本章属于分类 (classification) 大单元的"其他分类模型 (Other Classification Models)"系列：L09 SVM → L10 神经网络 → **L11 循环神经网络**。它仍然是**监督学习 (supervised learning)**：给定输入属性 (input attributes)，预测目标属性 (target attribute)。和前面不同的只有一点：输入的记录**按时间排好了顺序**，而且前后有关联。

**学习路线（全章 108 页，三种 RNN）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–9](#s1) | 引入与动机 | NN 逐条记录训练，假设记录独立；记录之间有依赖时需要 RNN |
| [10–18](#s10) | RNN 的结构 | 输入向量；"带环的神经网络"；展开表示 (unfolded representation)；内部状态变量 $s_t$；RNN 的局限 |
| [19–26](#s19) | ① 基本 RNN (Basic RNN) | 只有一个激活函数：$s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$，$y_t=s_t$；训练分两步 |
| [27–31](#s27) | 基本 RNN 算例 | 两个时刻手算 $s_1,y_1,s_2,y_2$ 和误差 |
| [32–37](#s32) | ② 传统 LSTM · 动机 | 基本 RNN 的缺点；遗忘、输入、输出三种"特征"；六个组件对应六个门 |
| [38–49](#s38) | 传统 LSTM · 逐门搭建 | 遗忘门 $f_t$、输入门 $i_t$、输入激活门 $a_t$、内部状态 $s_t$、输出门 $o_t$、最终输出 $y_t$ |
| [50–67](#s50) | 传统 LSTM 算例 | 同一份数据，两个时刻手算 $f,i,a,s,o,y$ 和误差 |
| [68–72](#s68) | 多层 RNN | 像 NN 一样可以有多层、每层多个记忆单元 (memory unit) |
| [73–89](#s73) | ③ GRU | LSTM 的简化版，没有 $s_t$；重置门 $r_t$、输入激活门 $a_t$、更新门 $u_t$、最终输出 $y_t$；GRU 与 LSTM 的优缺点 |
| [90–103](#s90) | GRU 算例 | 同一份数据，两个时刻手算 $r,a,u,y$ 和误差 |
| [104–108](#s104) | 多层 GRU | 同上 |

**三种模型放在一张表里（先建立全局印象，细节见各页）**

| | 基本 RNN | 传统 LSTM | GRU |
|---|---|---|---|
| 传给下一时刻的量 | $s_t$（并且 $y_t=s_t$） | $s_t$ 和 $y_t$ 两个 | 只有 $y_t$ |
| 内部组件 | 1 个激活函数 (tanh) | 遗忘 $f$、输入 $i$、输入激活 $a$、内部状态 $s$、输出 $o$、最终输出 $y$ | 重置 $r$、输入激活 $a$、更新 $u$、最终输出 $y$ |
| 核心公式 | $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ | $s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$，$y_t=o_t\cdot\tanh(s_t)$ | $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$ |
| 参数个数（2 个输入属性时） | $3+1=4$ | $4\times(3+1)=16$ | $3\times(3+1)=12$ |
| 特点 | 最简单，但难收敛 | 表达能力最强、记得更久，但训练慢 | 结构更简单、训练更快、需要的数据更少，但精度和记忆长度略逊于 LSTM |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 补课位置 |
|---|---|---|
| 神经网络回顾：$net$、权重、偏置、激活函数、学习规则、epoch | 全章 | [Slide 3](#s3) |
| 序列 / 时间序列数据 | 动机 | [Slide 9](#s9) |
| 向量；把一条记录写成向量 | RNN 的输入 | [Slide 10](#s10) |
| 激活函数 tanh、ReLU | 基本 RNN、LSTM、GRU | [Slide 20](#s20) |
| 向量拼接 $[\,\cdot,\cdot\,]$ 与点积 | 所有公式 | [Slide 25](#s25) |
| 前向传播、反向传播、梯度下降（概念） | 训练两步 | [Slide 26](#s26) |
| 用计算器算 $\tanh$ 和 $e^x$ | 所有算例 | [Slide 29](#s29) |
| Sigmoid 函数 $\sigma$ | LSTM、GRU 的各个门 | [Slide 41](#s41) |
| 逐元素乘法 | LSTM 的内部状态 | [Slide 45](#s45) |

!!! note "符号约定（全章通用，先记牢）"
    - $x_t=(x_{t,1},x_{t,2})$：第 $t$ 个时刻（第 $t$ 条记录）的**输入向量**；本章算例中每条记录有 2 个输入属性。
    - 表格里的 $y$ 列：**目标值 / 真实值 (target)**。$y_t$：模型在时刻 $t$ 的**输出（预测值）**。误差 $\text{Error}=y_t-y$（预测减目标）。
    - $s_t$：**内部状态变量 (internal state variable)**，即模型的"记忆"。
    - $[x_t,s_{t-1}]$：把几个量**首尾拼接**成一个更长的向量，例如 $[(0.1,0.4),0]=(0.1,0.4,0)$。
    - $W\cdot[\ldots]$ 或 $W[\ldots]$：权重向量和拼接向量做**点积**，结果是一个数。课件把两个列向量并排写，意思也是点积。
    - 两个数之间的 "$\cdot$" 就是普通乘法。

!!! tip "考试重要度：高（历年每份 Final 都考了 RNN）"
    - **2019 Final Q5（20 分）**：GRU 在 $t=3$ 的输入前向传播（大计算题）。
    - **2020 Final Q6(d)**：传统神经网络相比 RNN 的主要缺点（简答，答"假设记录独立"）。
    - **2022 Final Q3(a)**：NN 的"记录独立"假设（简答）；**Q4（25 分）**：GRU 前向计算加误差。
    - **历年作业 HW2 Q9**：LSTM 和 GRU 两个时刻的前向传播与误差；GRU 与 LSTM 的优缺点；NN 与 RNN 的比较。
    - **历年课堂练习 EX07**：LSTM 在 $t=3,4$ 的前向传播与误差。
    
    考法归纳：(1) **大计算题**：给出 $W$、$b$、各时刻的 $x_t$ 和目标 $y$，以及初值（或上一时刻的 $y_{t-1}$、$s_{t-1}$），逐个门算到 4 位小数，再求误差；(2) **简答**：为什么需要 RNN、RNN 的局限、GRU 与 LSTM 的比较。课件明确只要求 Step 1（前向传播），反向传播不需要手算。

---

## 引入：为什么需要循环神经网络 { #sec-1-motivation }

### Slide 1 · 标题页：其他分类模型之循环神经网络 { #s1 }

![L11 Slide 1](../assets/slides/L11/s001.jpg){ .slide loading=lazy }

本章标题是 "Other Classification Models: Recurrent Neural Network (RNN)"，由 Raymond Wong 编写并讲授。标题告诉我们：RNN 和 SVM、NN 一样是一种**分类模型 (classification model)**，也就是监督学习：用带目标值的训练数据学出模型，再对新数据预测目标属性。

### Slide 2 · 其他分类模型 (Other Classification Models) { #s2 }

![L11 Slide 2](../assets/slides/L11/s002.jpg){ .slide loading=lazy }

页面列出"其他分类模型"系列的三个成员：支持向量机 SVM（L09）、神经网络 Neural Network（L10），以及用黄色虚线圈出的**循环神经网络 Recurrent Neural Network**（本章）。RNN 是 NN 的扩展，所以接下来几页先回顾 NN 的训练方式，再指出它不够用的地方。

### Slides 3–7 · 回顾：神经网络一条一条地训练记录 { #s3 }
<span id="s4"></span><span id="s5"></span><span id="s6"></span><span id="s7"></span>

![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 3–7 页原图（逐步展示）"
    ![L11 Slide 3](../assets/slides/L11/s003.jpg){ .slide loading=lazy }
    ![L11 Slide 4](../assets/slides/L11/s004.jpg){ .slide loading=lazy }
    ![L11 Slide 5](../assets/slides/L11/s005.jpg){ .slide loading=lazy }
    ![L11 Slide 6](../assets/slides/L11/s006.jpg){ .slide loading=lazy }
    ![L11 Slide 7](../assets/slides/L11/s007.jpg){ .slide loading=lazy }

**这几页在说什么**

右上角是一张训练表，有两个输入属性 $x_1,x_2$ 和一个期望输出 (desired output) $d$：

| 记录 | $x_1$ | $x_2$ | $d$ |
|---|---|---|---|
| 1 | 0 | 0 | 0 |
| 2 | 0 | 1 | 1 |
| 3 | 1 | 0 | 1 |
| 4 | 1 | 1 | 1 |

仔细看会发现 $d=x_1\ \text{OR}\ x_2$（逻辑"或"）：只要有一个输入是 1，输出就是 1。这是 L10 常用的例子。

下方框图：两个**输入属性 (input attributes)** $x_1,x_2$ → 黄色方框 "Neural Network" → **输出属性 (output attribute)** $y$。

红色箭头是一段动画：

- 第 3 页：箭头指向第 1 条记录，气泡写着 "We train the model starting from the first record."（从第一条记录开始训练）；
- 第 4 页：箭头移到第 2 条记录 $(0,1,1)$；
- 第 5 页：移到第 3 条记录 $(1,0,1)$；
- 第 6 页：移到第 4 条记录 $(1,1,1)$；
- 第 7 页：箭头**回到第 1 条记录**，气泡写着 "We train the model with the first record again."（再用第一条记录训练一次）。

**为什么要演示这个过程**：这就是 NN 的训练流程。每读一条记录，算出输出 $y$，和 $d$ 比较，按误差调整权重；四条记录都用过一遍叫一个 **epoch（轮次）**，然后从头再来一轮，直到误差足够小。这里的关键是：**每一次更新只看当前这一条记录的 $x_1,x_2,d$**，完全不管它前面是哪条记录。这为第 8 页的"独立假设"做了铺垫。

!!! note "前置知识：神经网络（L10）一分钟回顾"
    - **神经元 (neuron)**：先算加权和 $net=w_1x_1+w_2x_2+b$（$w_i$ 是权重 weight，$b$ 是偏置 bias），再经过**激活函数 (activation function)** $f$ 得到输出 $y=f(net)$。
    - **L10 的学习规则**：$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$，其中 $\alpha$ 是学习率 (learning rate)，$d-y$ 是"期望减实际"的误差。
    - **轮次 (epoch)**：所有训练记录各用一次叫 1 个 epoch；通常需要训练很多个 epoch。
    - 多个神经元分层连接就构成神经网络；训练 = 前向算输出 + 反向按误差调权重（详见 [Slide 26](#s26)）。

!!! info "直观理解"
    处理第 2 条记录 $(0,1)$ 时，网络的输入**只有** $0$ 和 $1$ 这两个数；第 1 条记录 $(0,0)$ 的内容不会作为输入出现。第 1 条记录只是"间接地"改过权重，并不会以"上一条记录是什么"的身份参与预测。

### Slide 8 · NN 的隐含假设：记录相互独立 { #s8 }

![L11 Slide 8](../assets/slides/L11/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：

- "Here, we know that training the model with one record is 'independent' of training the model with another record."（用一条记录训练模型，与用另一条记录训练模型是"独立"的。）
- "This means that we assume that records in the table are 'independent'."（也就是说，我们**假设表中的记录相互独立**。）

**解释**：NN 对一条记录的预测 $y=f(x_1,x_2)$ 只是**这条记录自身属性**的函数。不管前一条记录是什么，只要当前记录的属性一样，NN 给出的预测就一样。换句话说，NN 把每一行当成和其他行毫无关系的个体，这就是"独立假设"。

!!! tip "考点（2022 Final Q3(a)、2020 Final Q6(d)、历年 HW2 Q9(d) 都考过）"
    问法："What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?" 或 "Why can't a neural network handle some training sets well?"
    
    **标准答法（参照 2022 官方解答）**：
    
    *The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related to (dependent on) other records, e.g., the current record is related to the previous records. Thus, the neural network could not capture this "dependent" scenario well. The recurrent neural network can capture this dependency.*

### Slide 9 · 记录之间有依赖：引出 RNN { #s9 }

![L11 Slide 9](../assets/slides/L11/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：

- "In some cases, the current record is 'related' to the 'previous' records in the table."（有时当前记录与表中**之前**的记录相关。）
- "Thus, records in the table are 'dependent'."（因此记录之间是"相互依赖"的。）
- "We also want to capture this 'dependency' in the model."（我们希望模型也能捕捉这种依赖。）
- 气泡："We could use a new model called 'recurrent neural network' for this purpose."（为此可以使用一种新模型：循环神经网络。）

!!! note "前置知识：序列数据 / 时间序列 (sequence / time series)"
    如果数据的每条记录都带一个**时间先后顺序**（第 1 天、第 2 天……），并且后面的值受前面的值影响，就叫序列数据。例如：
    
    - 股票每日收盘价：今天的价格和昨天、前天的走势有关；
    - 每小时气温：下一小时的气温和这一小时很接近；
    - 句子里的单词：下一个词是什么，取决于前面说了什么。
    
    这类数据里**行的顺序本身就是信息**，打乱顺序就会丢失信息。

**为什么普通 NN 不够**：以"预测明天股价"为例，只看"今天的成交量、今天的开盘价"这几个属性是不够的，最近几天的价格走势同样重要。NN 只能看到当前这一行，所以抓不住这种跨行的依赖。RNN 会把"之前记录留下的信息"带到当前时刻，从而解决这个问题（下一节讲具体结构）。

!!! warning "易错点"
    RNN 处理的"依赖"指的是**同一张表中不同记录（不同行）之间**的依赖，尤其是**当前记录对之前记录**的依赖；它不是一条记录内部不同属性（不同列）之间的相关性。

---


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

    **小白解读**：2:05pm 的温度和 2pm 的温度几乎一样，每一行都和**前一行**密切相关。这样的表不能当作"一条条互不相干的记录"来处理。普通神经网络逐条训练、假设记录相互**独立**（[Slide 8](#s8)）；而这里记录是**有依赖 (dependent)** 的，需要能把"之前的信息"带到下一时刻的模型，也就是循环神经网络 RNN（[Slide 9](#s9)）。

    **考场英文答法**（与 Final 2022 Q3(a) 官方答案一致）：*The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records (e.g., time-series records such as the temperature every 5 minutes). Thus, the neural network could not capture this "dependent" scenario well, and we use a recurrent neural network to capture the dependency.*

## RNN 的结构：带环的网络与展开表示 { #sec-1-rnn-structure }

### Slides 10–12 · 把一条记录看成一个输入向量 { #s10 }
<span id="s11"></span><span id="s12"></span>

![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }

??? abstract "查看第 10–12 页原图（逐步展示）"
    ![L11 Slide 10](../assets/slides/L11/s010.jpg){ .slide loading=lazy }
    ![L11 Slide 11](../assets/slides/L11/s011.jpg){ .slide loading=lazy }
    ![L11 Slide 12](../assets/slides/L11/s012.jpg){ .slide loading=lazy }

**这三页在说什么**（一段符号升级的动画）：

- **第 10 页**：和第 3–7 页相同的 NN 框图（去掉了右上角的表格）：输入 $x_1,x_2$，输出 $y$。
- **第 11 页**：换符号。左边多了气泡 "Record 1 (vector)"：**第 1 条记录**整体记作向量 $x_1$；它的两个属性改名为 $x_{1,1}$ 和 $x_{1,2}$（蓝色大括号把两者括成一组）；输出改名为 $y_1$（第 1 条记录的输出）。
- **第 12 页**：两根输入箭头合成一根，输入直接写成 "Input vector" $x_1$，输出仍是 $y_1$（"Output attribute"）。

**为什么要换符号**：RNN 要按时间依次处理很多条记录，必须用下标区分"第几条记录"。从这里开始：

- $x_t$ 的下标 $t$ 表示**第 $t$ 条记录（第 $t$ 个时刻）**；
- $x_{t,j}$ 表示第 $t$ 条记录的第 $j$ 个属性；
- $y_t$ 表示模型对第 $t$ 条记录的输出。

!!! note "前置知识：向量 (vector)"
    向量就是一组**有序**的数，用圆括号或竖着排的方括号写。例如后面算例中第 1 条记录 $x_1=(x_{1,1},x_{1,2})=(0.1,0.4)$，竖着写成 $\begin{bmatrix}0.1\\0.4\end{bmatrix}$。向量的"维度"就是它里面数的个数，这里是 2。

!!! warning "易错点：同一个记号前后意思变了"
    第 3–7 页的 $x_1,x_2$ 是**两个属性**；第 11 页起，$x_1$ 是**第 1 条记录（一个向量）**，$x_2$ 是**第 2 条记录**，属性改记为 $x_{1,1},x_{1,2}$。读题时一定要分清 $x_2$ 指的是"第 2 个属性"还是"第 2 个时刻的输入"。

### Slides 13–14 · RNN = 带环的神经网络 (Neural Network with a Loop) { #s13 }
<span id="s14"></span>

![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L11 Slide 13](../assets/slides/L11/s013.jpg){ .slide loading=lazy }
    ![L11 Slide 14](../assets/slides/L11/s014.jpg){ .slide loading=lazy }

**这两页在说什么**：

- **第 13 页**：标题变成 "Recurrent Neural Network"。黄色方框改名为 "Recurrent Neural Network (RNN)"，输入仍是 "Input vector" $x_1$，输出仍是 "Output attribute" $y_1$。新增的是方框外的一条线：从方框顶部引出，向右绕过方框右侧，再绕到方框底部，最后由下往上用箭头指回方框。气泡说明："**Neural Network with a Loop**"（带环的神经网络）。
- **第 14 页**：同一张图的缩小版，方框里只写 "RNN"，环依然在。之后的页面都用这个简写。

**为什么**：这条环表示"**这一次的处理结果，会作为下一次处理的输入之一**"。名字里的 recurrent（循环、反复出现）就是指这条反馈。普通 NN 只有"输入 → 输出"一个方向；RNN 多了"输出（的一部分）→ 下一次的输入"这条回路，因此能"记住"之前的记录。

!!! tip "考点"
    一句话定义："*A recurrent neural network (RNN) is a neural network with a loop: the information produced at the previous timestamp is fed back as part of the input at the current timestamp, so that the dependency among records can be captured.*"

### Slide 15 · RNN 的展开表示 (Unfolded representation) { #s15 }

![L11 Slide 15](../assets/slides/L11/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：左上角粉色标签 "Unfolded representation of RNN"。图中竖着排列 Timestamp = 1, 2, 3, …, t，每一行都是：$x_t$ → 黄色方框 "RNN" → $y_t$。相邻两行的 RNN 方框之间有一根**向下的箭头**，从时刻 1 的方框指向时刻 2 的方框，依此类推，中间用 "…" 省略。

**怎么理解**：把第 13–14 页那条"环"**沿时间轴拉直**，就得到展开图。横着写就是：

```text
          x1          x2          x3                xt
          |           |           |                 |
          v           v           v                 v
        [RNN] ----> [RNN] ----> [RNN] --> ... --> [RNN] --> ...
          |           |           |                 |
          v           v           v                 v
          y1          y2          y3                yt
```

要点：

1. 每个**时间戳 (timestamp)** 处理一条记录：时刻 $t$ 输入 $x_t$，输出 $y_t$。
2. 方框之间的箭头就是"环"：把前一时刻的信息传给后一时刻。
3. 所以 $y_t$ 不仅取决于 $x_t$，还通过这条链间接取决于 $x_{t-1},x_{t-2},\ldots,x_1$。这正是第 9 页要的"依赖"。
4. （补充）图中每个方框都是**同一个 RNN**，也就是同一组权重被重复使用，只是画在不同时刻。后面的算例里，$t=1$ 和 $t=2$ 用的确实是同一个 $W$ 和 $b$。

!!! warning "易错点"
    展开图看起来像一个"很多层"的深度网络，但它**不是多层网络**：只有一个 RNN 在不同时刻被重复使用。"多层 RNN"是第 68–72 页讲的另一回事（每个时刻内部堆多层）。

### Slide 16 · 内部状态变量 (Internal state variable) { #s16 }

![L11 Slide 16](../assets/slides/L11/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：展开图只画了 Timestamp = $t-1$、$t$、$t+1$ 三行（上下用 "…" 表示前后还有）。新增的是：方框之间那根向下的箭头上标出了名字，分别是 $s_{t-1}$、$s_t$、$s_{t+1}$，每个都配了气泡 "**Internal state variable**"（内部状态变量）。

**解释**：

- $s_t$ 是 RNN 在时刻 $t$ 处理完之后留下的**"记忆"**（本章例子里是一个数），会被传给时刻 $t+1$。
- 所以时刻 $t$ 的 RNN 有**两个输入**：当前记录 $x_t$ 和上一时刻的状态 $s_{t-1}$；有**两个输出**：当前的预测 $y_t$ 和新的状态 $s_t$。
- 状态是一环扣一环算出来的：$s_t$ 由 $s_{t-1}$ 算出，$s_{t-1}$ 又由 $s_{t-2}$ 算出……所以 $s_t$ 里"浓缩"了 $x_1,\ldots,x_t$ 的信息。
- 第一个时刻需要 $s_0$，这时还没有任何记录，所以要给一个初值（本章算例取 $s_0=0$，见 [Slide 28](#s28)）。

!!! info "直观理解"
    把 $s_t$ 想成读小说时脑子里的"剧情摘要"。读第 $t$ 页时，你同时用到这一页的文字 $x_t$ 和读到上一页为止的摘要 $s_{t-1}$；读完后更新摘要得到 $s_t$，再带着它去读下一页。

### Slide 17 · 放大时刻 t 的 RNN 方框 { #s17 }

![L11 Slide 17](../assets/slides/L11/s017.jpg){ .slide loading=lazy }

还是 $t-1$、$t$、$t+1$ 三个时刻的展开图，但**中间时刻 $t$ 的方框被放大**成一个很大的黄色方框，里面暂时是空的。四个接口都标了出来：左边输入 $x_t$，上方输入 $s_{t-1}$，右边输出 $y_t$，下方输出 $s_t$。这一页是过渡页，接下来要"打开方框"看里面装了什么。基本 RNN、LSTM、GRU 三种模型的区别，**就在于这个方框内部的结构不同**。

### Slide 18 · RNN 的局限 (Limitation) { #s18 }

![L11 Slide 18](../assets/slides/L11/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：RNN 的两个局限：

1. "It may 'memorize' a lot of past events/values."（它可能要"记住"大量过去的事件或数值。）
2. "Due to its complex structure, it is more time-consuming for training."（结构复杂，训练更耗时。）

**解释**：

- **第 1 点**：$s_t$ 由 $s_{t-1}$ 算出，$s_{t-1}$ 又由 $s_{t-2}$ 算出……所以状态里会不断混进过去的信息，模型需要"记住"很多历史值。其中很多信息可能和当前的预测无关，而且记得越多，负担越重。（合理解释）
- **第 2 点**：比起普通 NN，RNN 多了状态变量和"环"，结构更复杂。训练时误差还要沿着时间一步步往回传（补充：这种做法叫 backpropagation through time, BPTT），每个时刻都要算一遍，所以更慢。

!!! tip "考点"
    "*What are the limitations of RNN?*"
    
    *(1) It may "memorize" a lot of past events/values. (2) Due to its complex structure, it is more time-consuming for training.*

!!! warning "易错点：别把两个"缺点"搞混"
    - **NN 相比 RNN 的缺点**（第 8 页）：假设记录相互独立，抓不住记录间的依赖。
    - **RNN 自身的局限**（本页）：要记很多历史值、训练耗时。
    
    2020 Final Q6(d) 问的是前者，答成后者就没分。

---

## 基本 RNN (Basic RNN) { #sec-1-basic-rnn }

### Slide 19 · 三种 RNN：先讲基本 RNN { #s19 }

![L11 Slide 19](../assets/slides/L11/s019.jpg){ .slide loading=lazy }

本章要讲的三种 RNN：1. **Basic RNN**（基本 RNN，本页用黄色虚线圈出，现在开始讲）；2. Traditional LSTM（传统长短期记忆网络）；3. GRU（门控循环单元）。三者的外部接口一样（输入 $x_t$、输出 $y_t$、把记忆传给下一时刻），区别只在方框内部。

### Slide 20 · 基本 RNN：只有一个激活函数 { #s20 }

![L11 Slide 20](../assets/slides/L11/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：

- "The basic RNN is very simple."（基本 RNN 非常简单。）
- "It contains only one single activation function (e.g., 'tanh' and 'ReLU')."（它里面只有一个激活函数，例如 tanh 或 ReLU。）

!!! note "前置知识：激活函数 tanh 与 ReLU"
    **双曲正切 tanh**：
    
    $$
    \tanh(z)=\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}=\frac{e^{2z}-1}{e^{2z}+1}
    $$
    
    - 取值范围 $(-1,1)$，$\tanh(0)=0$，是奇函数 $\tanh(-z)=-\tanh(z)$，图像呈 S 形。
    - $z$ 越大越接近 1，越小越接近 $-1$，"压缩"作用很强。
    - 常用值：$\tanh(0.5)=0.4621$，$\tanh(1)=0.7616$，$\tanh(2)=0.9640$，$\tanh(-1)=-0.7616$。
    
    **ReLU (Rectified Linear Unit)**：
    
    $$
    \text{ReLU}(z)=\max(0,z)
    $$
    
    - 负数变 0，正数原样输出，取值范围 $[0,\infty)$。例如 $\text{ReLU}(-0.5)=0$，$\text{ReLU}(0.59)=0.59$。
    
    本课程的所有算例都用 **tanh**（第 24 页把 tanh 圈了出来）。

**为什么说"简单"**：方框里只有一个激活函数，没有任何"门 (gate)"。后面的 LSTM 有好几个门，GRU 也有好几个门，基本 RNN 是最朴素的版本。

### Slides 21–24 · 打开基本 RNN 的方框 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L11 Slide 21](../assets/slides/L11/s021.jpg){ .slide loading=lazy }
    ![L11 Slide 22](../assets/slides/L11/s022.jpg){ .slide loading=lazy }
    ![L11 Slide 23](../assets/slides/L11/s023.jpg){ .slide loading=lazy }
    ![L11 Slide 24](../assets/slides/L11/s024.jpg){ .slide loading=lazy }

**这四页是一段动画，逐步打开时刻 $t$ 的方框**：

- **第 21 页**：和第 17 页完全相同，时刻 $t$ 的方框被放大，内部为空。
- **第 22 页**：三个方框都改名为 "**Basic RNN**"，表示现在讨论的是基本 RNN。
- **第 23 页**：大方框里画出一个橙色椭圆 "**Memory Unit**"（记忆单元）。方框内部的全部内容统称为一个记忆单元。
- **第 24 页**：揭晓记忆单元里装的东西：只有右上角一个粉色椭圆 "**Activation Function**"（激活函数）。
    - 左边的 $x_t$ 一根箭头横穿方框，进入激活函数；
    - 上方的 $s_{t-1}$ 向下进入激活函数；
    - 激活函数的输出向下走，然后**分成两路**：一路向右成为 $y_t$，一路继续向下成为 $s_t$；
    - 气泡："Usually, it is 'tanh' or 'ReLU'"，其中 "tanh" 被橙色虚线圈出，表示本课程用 tanh。

**关键观察**：$y_t$ 和 $s_t$ 是从**同一根线分出来的**，所以基本 RNN 中 $y_t=s_t$（第 25 页写成公式）。整个基本 RNN 就是"把 $x_t$ 和 $s_{t-1}$ 一起送进一个激活函数"。

### Slide 25 · 基本 RNN 的公式与参数 { #s25 }

![L11 Slide 25](../assets/slides/L11/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：在第 24 页的图上补了公式和参数。

- 顶部绿色框给出参数：权重向量 $W=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，偏置 $b=0.4$。
- 左侧粉色框和图中气泡给出两条公式：

$$
s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)
$$

$$
y_t=s_t
$$

!!! note "前置知识：向量拼接与点积"
    **拼接 (concatenation)** $[x_t,s_{t-1}]$：把 $x_t$ 的分量和 $s_{t-1}$ 首尾相接，排成一个更长的向量。本章 $x_t$ 有 2 个分量，$s_{t-1}$ 是 1 个数，所以
    
    $$
    [x_t,s_{t-1}]=\begin{bmatrix}x_{t,1}\\x_{t,2}\\s_{t-1}\end{bmatrix}
    $$
    
    **点积 (dot product)**：两个等长向量对应位置相乘再相加，结果是**一个数**：
    
    $$
    W\cdot v=\sum_{i}w_iv_i=w_1v_1+w_2v_2+w_3v_3
    $$
    
    例如 $\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}=0.07+0.12+0=0.19$。严格的矩阵写法是 $W^{\top}v$，课件把两个列向量并排写，意思就是点积。

把点积展开，基本 RNN 的公式就是：

$$
s_t=\tanh\left(w_1x_{t,1}+w_2x_{t,2}+w_3s_{t-1}+b\right),\qquad y_t=s_t
$$

其中 $w_1=0.7$ 乘第 1 个属性，$w_2=0.3$ 乘第 2 个属性，$w_3=0.4$ 乘**上一时刻的状态 $s_{t-1}$**，$b=0.4$。

**为什么这样设计**：这其实就是 L10 里"一个神经元 + tanh 激活"，只是多了一个输入 $s_{t-1}$。正是这一项 $w_3s_{t-1}$ 把过去的信息带进来。如果去掉它（$w_3=0$），基本 RNN 就退化成普通神经元。参数个数 = 输入属性数 + 1（给状态）+ 1（偏置）$=2+1+1=4$。

!!! info "补充：与教科书标准写法的对应"
    很多教材写作 $h_t=\tanh(W_xx_t+W_hh_{t-1}+b)$，其中 $h_t$ 叫隐藏状态 (hidden state)，对应本课程的 $s_t$；本课程的 $W$ 就是把 $W_x$ 和 $W_h$ 上下拼在一起。教材通常还会再接一个输出层 $y_t=g(W_yh_t)$，本课程简化为 $y_t=s_t$。考试按课件写法作答。

!!! warning "易错点"
    - $W$ 的**第 3 个分量**乘的是 $s_{t-1}$（上一时刻的**状态**），不是目标值 $y$。
    - 点积的结果是一个**数**，要先加上 $b$，再取 $\tanh$；不要对每个分量分别取 $\tanh$。
    - **权重在所有时刻共享**：$t=1$ 和 $t=2$ 用的是同一个 $W$ 和 $b$。
    - 因为 $y_t=s_t=\tanh(\cdot)$，基本 RNN 的输出一定在 $(-1,1)$ 之内。

!!! tip "考点"
    写出基本 RNN 的公式（English）："*In the basic RNN, $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$ and $y_t=s_t$, where $[x_t,s_{t-1}]$ is the concatenation of the current input vector $x_t$ and the previous internal state $s_{t-1}$, $W$ is the weight vector and $b$ is the bias.*"

### Slide 26 · 训练两步：输入前向传播与误差反向传播 { #s26 }

![L11 Slide 26](../assets/slides/L11/s026.jpg){ .slide loading=lazy }

**这一页在说什么**：

- "In the following, we want to compute (weight) values in the basic RNN."（接下来要计算基本 RNN 里的各个值。）
- "Similar to the neural network, the basic RNN model has two steps."（和神经网络一样，基本 RNN 的训练分两步：）
    - **Step 1 (Input Forward Propagation)**：输入前向传播；
    - **Step 2 (Error Backward Propagation)**：误差反向传播。
- "In the following, we focus on 'Input Forward Propagation'."（接下来只讲前向传播。）
- "In the basic RNN, 'Error Backward Propagation' could be solved by an existing optimization tool (like 'Neural Network')."（反向传播可以交给现成的优化工具完成，和神经网络一样。）

!!! note "前置知识：前向传播、反向传播、梯度下降（概念）"
    - **前向传播 (forward propagation)**：固定当前的权重，把输入从前往后代入公式，算出输出 $y_t$，再算误差 $y_t-y$。
    - **反向传播 (backward propagation)**：根据误差，从输出往回算"每个权重该往哪个方向、改多少"，然后更新权重，让误差变小。
    - **梯度下降 (gradient descent)**：定义一个误差函数，例如平方误差 $E=\frac{1}{2}(y_t-y)^2$；对每个权重求偏导数 $\frac{\partial E}{\partial w}$（梯度），按 $w\leftarrow w-\alpha\frac{\partial E}{\partial w}$ 往误差减小的方向走一小步。
    - （补充）RNN 的误差要沿时间往回传，叫 BPTT (backpropagation through time)，推导繁琐，所以课件把它交给"现成的优化工具"。

**为什么只讲 Step 1**：Step 1 只需要代公式，能手算；Step 2 涉及对整条时间链求导，交给软件。课件标题里的 "(weight) values" 说法比较宽松，实际要算的是前向传播中各个**变量的值**（$s_t$、$y_t$、误差），权重 $W$、$b$ 是已知的。

!!! tip "考点"
    考试只考 **Step 1**：给出 $W$、$b$、数据和初值，求各时刻的 $s_t$、$y_t$ 和误差。题目里的 "Input Forward Propagation" 就是指这个。

---

## 基本 RNN 算例 { #sec-1-basic-rnn-example }

### Slide 27 · 算例数据：两个时间戳 { #s27 }

![L11 Slide 27](../assets/slides/L11/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：右上角给出两个时刻的数据：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

- "Consider this example with two timestamps. When t = 1; When t = 2."（考虑两个时刻 $t=1$、$t=2$。）
- "We use the basic RNN to do the training."（用基本 RNN 来训练。）

即 $x_1=(0.1,0.4)$，目标 $0.3$；$x_2=(0.7,0.9)$，目标 $0.5$。参数沿用第 25 页的 $W=(0.7,0.3,0.4)^{\top}$、$b=0.4$。

!!! info "提示"
    **同一份数据**后面还会用于 LSTM（[Slide 51](#s51)）和 GRU（[Slide 91](#s91)），所以三种模型的计算结果可以直接对比。

### Slide 28 · t = 1：初始状态 y0 = s0 = 0 { #s28 }

![L11 Slide 28](../assets/slides/L11/s028.jpg){ .slide loading=lazy }

**这一页在说什么**：左上角 "When t = 1"。第 24 页的图中，时间戳被具体化为 Timestamp = 0、1、2，输入为 $x_0,x_1,x_2$，输出为 $y_0,y_1,y_2$，状态为 $s_0,s_1$。其中 **$y_0$ 和 $s_0$ 被红色虚线圈出**；橙色虚线大椭圆圈住时刻 1 的记忆单元，表示现在要算的是它。左侧仍是公式 $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$、$y_t=s_t$。

**解释**：计算 $s_1$ 需要 $s_{t-1}=s_0$，可时刻 0 没有真实记录，所以要**约定初值**。第 29 页右上的小表给出 $y_0=0$、$s_0=0$。图里的 $x_0$ 只是画图占位，**不参与任何计算**。对基本 RNN 来说真正用到的只有 $s_0$；圈出 $y_0$ 是因为 $y_0=s_0$，而且后面的 LSTM 和 GRU 要用到 $y_0$。

!!! warning "易错点"
    - 别忘了初值：考题一般会写 "Initially, $y_0=0$ and $s_0=0$"。
    - 如果题目从中间时刻开始（例如 2019、2022 Final 直接问 $t=3$），要用题目给的上一时刻的值（如 $y_2$、$s_2$），不能用 0。

### Slide 29 · t = 1：计算 s1、y1 与误差 { #s29 }

![L11 Slide 29](../assets/slides/L11/s029.jpg){ .slide loading=lazy }

**这一页在说什么**：左上方是两条公式；红色箭头指向数据表的 $t=1$ 一行；右边小表 $y_0=0$、$s_0=0$；绿色框是 $W$ 和 $b$。左下方是 "**Step 1 (Input Forward Propagation)**" 的完整计算，右下方汇总结果 $s_1=0.5299$、$y_1=0.5299$。

**逐步手算**（每一步都和课件核对过）：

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

!!! note "前置知识：用计算器算 tanh 和 e 的指数"
    - 科学计算器通常有 `hyp` 键：按 `hyp` → `tan` 就是 $\tanh$。$\tanh$ 不受角度/弧度模式影响。
    - 没有 `hyp` 键时用公式 $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$：
        - $e^{2\times0.59}=e^{1.18}=3.2544$；
        - $\tanh(0.59)=\dfrac{3.2544-1}{3.2544+1}=\dfrac{2.2544}{4.2544}=0.5299$ ✓。
    - 本课程统一保留 **4 位小数**；后面的步骤直接用四舍五入后的值继续算（课件和官方答案都这样做）。

!!! example "核对结果"
    $0.7\times0.1=0.07$，$0.3\times0.4=0.12$，$0.4\times0=0$；$0.07+0.12+0+0.4=0.59$；$\tanh(0.59)=0.52990$，取 4 位小数为 0.5299；误差 $0.5299-0.3=0.2299$。课件本页数字全部正确。

### Slides 30–31 · t = 2：把 s1 传下去，计算 s2、y2 与误差 { #s30 }
<span id="s31"></span>

![L11 Slide 31](../assets/slides/L11/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 30–31 页原图（逐步展示）"
    ![L11 Slide 30](../assets/slides/L11/s030.jpg){ .slide loading=lazy }
    ![L11 Slide 31](../assets/slides/L11/s031.jpg){ .slide loading=lazy }

**第 30 页（过渡）**：左边的计算过程被清空；右上方的小表从 $(y_0,s_0)=(0,0)$ **更新为 $(y_1,s_1)=(0.5299,0.5299)$**，表示"上一时刻的值"已被替换，可以进入 $t=2$。右侧仍保留 $s_1=0.5299$、$y_1=0.5299$。

**第 31 页**：红色箭头移到 $t=2$ 一行，开始计算 $s_2$：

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

验算 $\tanh(1.3720)$：$e^{2\times1.3720}=e^{2.744}\approx15.549$，$\dfrac{15.549-1}{15.549+1}=\dfrac{14.549}{16.549}=0.8791$ ✓。课件本页数字全部正确。

**两个时刻汇总**：

| $t$ | 拼接向量 $[x_t,s_{t-1}]$ | $net=W\cdot[\ldots]+b$ | $s_t=y_t$ | 目标 $y$ | Error $=y_t-y$ |
|---|---|---|---|---|---|
| 1 | $(0.1,\ 0.4,\ 0)$ | 0.59 | 0.5299 | 0.3 | 0.2299 |
| 2 | $(0.7,\ 0.9,\ 0.5299)$ | 1.3720 | 0.8791 | 0.5 | 0.3791 |

!!! info "直观理解：记忆到底起了什么作用？（补充演示）"
    $t=2$ 的 $net$ 里有一项 $0.4\times0.5299=0.2120$，它就是从 $t=1$ 带过来的"记忆"。如果没有这一项（相当于普通神经网络，只看 $x_2$），$net=0.49+0.27+0.4=1.16$，输出 $\tanh(1.16)=0.8210$；有了记忆，输出变成 0.8791。可见 $t=2$ 的预测**确实受到 $t=1$ 记录的影响**，这正是 RNN 能捕捉依赖的原因。

!!! warning "易错点"
    - $t=2$ 拼接向量的第 3 个分量是 **$s_1=0.5299$**（上一时刻的状态），不是 $t=1$ 的目标值 0.3，也不是 0。
    - 误差按课件定义是 **$y_t-y$**（预测减目标），符号要和课件一致。
    - 中间值用 4 位小数（0.5299）继续算，和课件、官方答案保持一致；最终答案也保留 4 位小数。

!!! tip "考点"
    基本 RNN 前向传播的答题模板（English）：
    
    *Step 1 (Input Forward Propagation). When $t=1$: $s_1=\tanh(W\cdot[x_1,s_0]+b)=\tanh(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\tanh(0.59)=0.5299$; $y_1=s_1=0.5299$; Error $=y_1-y=0.5299-0.3=0.2299$. When $t=2$: $s_2=\tanh(W\cdot[x_2,s_1]+b)=\tanh(1.3720)=0.8791$; $y_2=0.8791$; Error $=0.8791-0.5=0.3791$.*

---

## 传统 LSTM：动机与六个组件 { #sec-1-lstm-concepts }

### Slide 32 · 路线图：进入传统 LSTM { #s32 }

![L11 Slide 32](../assets/slides/L11/s032.jpg){ .slide loading=lazy }

回到三种 RNN 的目录，这次黄色虚线圈的是 **2. Traditional LSTM**（传统 LSTM）。基本 RNN 已经讲完，下面讲第二种。

### Slide 33 · 基本 RNN 的缺点 (Disadvantage of Basic RNN) { #s33 }

![L11 Slide 33](../assets/slides/L11/s033.jpg){ .slide loading=lazy }

**这一页在说什么**（标题 Traditional LSTM，先说为什么需要它）：

1. "The basic RNN model is too 'simple'."（基本 RNN 太"简单"。）
2. "It could not simulate our human brain too much."（它不能很好地模拟人脑。）
3. "It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the RNN model)."（它不容易收敛，可能要训练很久。）

**解释**：

- **太简单**：基本 RNN 每一步都把旧状态 $s_{t-1}$ 和新输入 $x_t$ 一起塞进一个 tanh，"记多少旧的、收多少新的"完全由一组固定权重决定，模型**没有办法根据情况选择性地遗忘或记住**。
- **不像人脑**：人会主动忘掉无关的事、记住重要的事、只说出部分想法。基本 RNN 做不到这些"决定"，LSTM 用几个"门"来模拟（第 35–36 页）。
- **难收敛**（补充背景）：在长序列上，误差往回传时要连乘很多次，梯度会变得极小（梯度消失 vanishing gradient）或极大，训练就很慢甚至学不动。LSTM 的内部状态更新是"加法"形式（第 45 页），可以缓解这个问题。

!!! tip "考点"
    "*What is the disadvantage of the basic RNN?*"
    
    *The basic RNN model is too simple. It could not simulate our human brain too much. It is not easy for the basic RNN model to converge (i.e., it may take a very long time to train the model).*

### Slide 34 · 内部状态变量与 LSTM 的名字 { #s34 }

![L11 Slide 34](../assets/slides/L11/s034.jpg){ .slide loading=lazy }

**这一页在说什么**：

- "Before we give the details of our brain, we want to emphasize that there is an internal state variable (i.e., variable $s_t$) to store our memory (i.e., a value)."（在介绍"大脑"细节之前先强调：有一个内部状态变量 $s_t$ 用来存储记忆，它是一个值。）
- "The next RNN to be described is called the **LSTM (Long Short-Term Memory)** model."（接下来介绍的 RNN 叫 LSTM，长短期记忆模型。）

**解释**：

- 在 LSTM 里，$s_t$ 是**专门存记忆的变量**（本章例子中是一个数）。和基本 RNN 不同，LSTM 的 $s_t$ **不等于**输出 $y_t$：$s_t$ 是脑子里记着的东西，$y_t$ 是说出口的东西。
- 名字 "Long Short-Term Memory" 的意思是：让"短期记忆"（状态）能够**保持很长时间**，即长的短期记忆。（补充：LSTM 由 Hochreiter 和 Schmidhuber 于 1997 年提出。）

### Slide 35 · 遗忘特征与输入特征 (Forget / Input Feature) { #s35 }

![L11 Slide 35](../assets/slides/L11/s035.jpg){ .slide loading=lazy }

**这一页在说什么**："It could simulate the brain process."（LSTM 能模拟大脑的处理过程。）具体有：

- **Forget Feature（遗忘特征）**：It could "decide" to forget a portion of the internal state variable.（可以"决定"忘掉内部状态变量的一部分。）
- **Input Feature（输入特征）**：
    - It could "decide" to input a portion of the input variable for the model.（可以"决定"把输入变量的一部分输入模型。）
    - It could "decide" the strength of the input for the model (i.e., the activation function) (called the "weight" of the input).（可以"决定"输入的强度，即激活函数的输出，称为输入的"权重"。）

**和后面公式的对应**（先剧透，第 41–45 页逐个讲）：

| 特征 | 对应的门 | 变量 | 作用 |
|---|---|---|---|
| 忘掉一部分状态 | 遗忘门 | $f_t\in(0,1)$ | 旧记忆保留 $f_t\cdot s_{t-1}$ |
| 输入一部分输入 | 输入门 | $i_t\in(0,1)$ | 新内容写入的比例 |
| 输入的强度 | 输入激活门 | $a_t\in(-1,1)$ | 新内容本身（候选记忆） |

!!! info "直观理解"
    读小说时：上一章退场的配角，可以慢慢**忘掉**（遗忘门）；新出现的关键线索，要**记下来**（输入门决定记多少），而且这条线索本身有多重要、是正面还是负面（输入激活门 $a_t$ 的大小和正负）也要判断。

### Slide 36 · 输出特征 (Output Feature) { #s36 }

![L11 Slide 36](../assets/slides/L11/s036.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **Output Feature（输出特征）**：
    - It could "decide" to output a portion of the output for the model.（可以"决定"只输出一部分。）
    - It could "decide" the strength of the output for the model (i.e., the activation function) (called the "weight" of the output).（可以"决定"输出的强度，即激活函数，称为输出的"权重"。）

**对应公式**：输出门 $o_t\in(0,1)$ 决定"说出多少"；$\tanh(s_t)$ 是记忆经过激活函数后的"强度"；最终输出 $y_t=o_t\cdot\tanh(s_t)$（第 47–48 页）。

!!! info "直观理解"
    脑子里记得很多（$s_t$），但回答问题时只说出和问题有关的那一部分（$o_t$ 控制比例）。

### Slide 37 · LSTM 的六个组件与六个门 { #s37 }

![L11 Slide 37](../assets/slides/L11/s037.jpg){ .slide loading=lazy }

**这一页在说什么**："Our brain includes the following steps."（"大脑"包含以下步骤。）左边列出 6 个组件 (component)，每个用气泡标注对应的门 (gate)：

| 组件 (component) | 课件气泡里的门名 | 变量 | 公式（第 41–48 页） | 激活函数 |
|---|---|---|---|---|
| Forget component | Forget gate | $f_t$ | $\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)$ | sigmoid |
| Input component | Input gate | $i_t$ | $\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)$ | sigmoid |
| Input activation component | Input activation gate | $a_t$ | $\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$ | tanh |
| Internal state component | Input state gate（应为 Internal state gate） | $s_t$ | $f_t\cdot s_{t-1}+i_t\cdot a_t$ | 无 |
| Output component | Output gate | $o_t$ | $\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)$ | sigmoid |
| Final output component | Final output gate | $y_t$ | $o_t\cdot\tanh(s_t)$ | tanh |

!!! warning "课件笔误与命名不一致"
    - 本页 "Internal state component" 的气泡写成 "**Input state gate**"，第 45 页写的是 "**Internal state gate**"，应以后者为准（它计算的是内部状态 $s_t$）。
    - 第 47 页把输出门叫 "Output **state** gate"，第 48 页把最终输出门叫 "Final Output **state** gate"，和本页的 "Output gate"、"Final output gate" 是同一个东西。

!!! tip "考点"
    "*List the components (gates) of the traditional LSTM.*"
    
    *Forget gate, input gate, input activation gate, internal state gate, output gate and final output gate.*

---

## 传统 LSTM：逐门搭建结构图 { #sec-1-lstm-gates }

### Slides 38–40 · LSTM 的外框：多了一条上一时刻输出的反馈线 { #s38 }
<span id="s39"></span><span id="s40"></span>

![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }

??? abstract "查看第 38–40 页原图（逐步展示）"
    ![L11 Slide 38](../assets/slides/L11/s038.jpg){ .slide loading=lazy }
    ![L11 Slide 39](../assets/slides/L11/s039.jpg){ .slide loading=lazy }
    ![L11 Slide 40](../assets/slides/L11/s040.jpg){ .slide loading=lazy }

**这三页在说什么**：

- **第 38 页**：和第 17 页一样的通用 RNN 放大图（$x_t$、$s_{t-1}$ 进，$y_t$、$s_t$ 出）。
- **第 39 页**：方框改名 "**Traditional LSTM**"。**新增**：每个方框的输出 $y_{t-1}$ 除了向右输出，还**折下来进入下一个时刻的方框**（与 $s_{t-1}$ 并排）。下面的 $y_t$、$y_{t+1}$ 同样如此。
- **第 40 页**：大方框里画出橙色椭圆 "Memory Unit"（记忆单元），内部细节接下来逐门揭晓。

**关键区别**：LSTM 在时刻 $t$ 有**三个输入**：$x_t$、$s_{t-1}$、$y_{t-1}$；**两个输出都要传下去**：$y_t$ 和 $s_t$。

| | 基本 RNN | 传统 LSTM |
|---|---|---|
| 来自上一时刻的输入 | $s_{t-1}$（$=y_{t-1}$） | $s_{t-1}$ **和** $y_{t-1}$ |
| 为什么 | $y_t=s_t$，一根线就够 | $y_t\neq s_t$，需要两根线 |

### Slide 41 · 遗忘门 (Forget gate) { #s41 }

![L11 Slide 41](../assets/slides/L11/s041.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 顶部绿色框给出遗忘门参数：$W_f=\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}$，$b_f=0.4$。
- 方框里出现第一个粉色椭圆：$x_t$ 从左边进入；一条**红色虚线**从右上角 $y_{t-1}$ 的入口出发，沿方框顶部向左，再折下来进入椭圆。椭圆输出 $f_t$，向右走。
- 气泡 "**Forget gate**"：

$$
f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)
$$

- 另一个气泡 "Sigmoid function $\sigma(net)$"：

$$
y=\sigma(net)=\frac{1}{1+e^{-net}}
$$

- 椭圆里显示的 "□□" 是**字体缺字**造成的乱码，原本应是 sigmoid 符号 $\sigma$（左侧公式里的 $\sigma$ 显示正常）。后面各页结构图里的 "□□" 椭圆同理。

!!! note "前置知识：Sigmoid 函数 σ"
    定义：
    
    $$
    \sigma(z)=\frac{1}{1+e^{-z}}
    $$
    
    - 取值范围 $(0,1)$，$\sigma(0)=0.5$，单调递增，S 形曲线；$z$ 很大时接近 1，很小时接近 0。
    - 常用值：$\sigma(-2)=0.1192$，$\sigma(-1)=0.2689$，$\sigma(0.5)=0.6225$，$\sigma(1)=0.7311$，$\sigma(2)=0.8808$。
    - 计算器做法：先算 $e^{-z}$，再算 $1/(1+e^{-z})$。例如 $\sigma(0.59)=1/(1+e^{-0.59})=1/(1+0.5543)=0.6434$。
    - （补充）它和 tanh 的关系：$\sigma(z)=\frac{1+\tanh(z/2)}{2}$。

**为什么遗忘门用 sigmoid**：门的作用是给出一个"**保留比例**"，而 sigmoid 的输出正好在 0 到 1 之间。$f_t\approx1$ 表示几乎全部保留旧记忆，$f_t\approx0$ 表示几乎全部忘掉。第 45 页会看到它乘在 $s_{t-1}$ 上：$f_t\cdot s_{t-1}$。

!!! warning "易错点：门的输入是上一时刻的输出 y，不是状态 s"
    LSTM 所有门（$f,i,a,o$）的输入都是 $[x_t,y_{t-1}]$，即当前输入加上**上一时刻的输出**。$W_f$ 的第 3 个分量乘的是 $y_{t-1}$。这一点和基本 RNN 不同（基本 RNN 用 $s_{t-1}$，只是那里 $s_{t-1}=y_{t-1}$）。

### Slide 42 · 输入门 (Input gate) { #s42 }

![L11 Slide 42](../assets/slides/L11/s042.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 顶部绿色框换成输入门参数：$W_i=\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}$，$b_i=0.2$。
- 遗忘门那一行被**灰色遮罩**盖住（表示已讲过）。下方新增第二个 $\sigma$ 椭圆：$x_t$ 和红色虚线（$y_{t-1}$）同样进入，输出 $i_t$，向右再**向下**（后面要和 $a_t$ 相乘）。
- 气泡 "**Input gate**"：

$$
i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)
$$

- 左侧粉色框累积列出 $f_t$ 和 $i_t$ 的公式。

**解释**：$i_t\in(0,1)$ 决定"**新内容写入记忆的比例**"，对应第 35 页的 "input a portion of the input variable"。输入门和遗忘门的输入完全一样（都是 $[x_t,y_{t-1}]$），但**权重不同**，所以会做出不同的"决定"。

### Slides 43–44 · 输入激活门 (Input activation gate) { #s43 }
<span id="s44"></span>

![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }

??? abstract "查看第 43–44 页原图"
    ![L11 Slide 43](../assets/slides/L11/s043.jpg){ .slide loading=lazy }
    ![L11 Slide 44](../assets/slides/L11/s044.jpg){ .slide loading=lazy }

**第 43 页在说什么**：

- 顶部绿色框换成：$W_a=\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}$，$b_a=0.5$。
- 前两行（$f_t$、$i_t$）被灰色遮罩。新增第三个椭圆，里面写着 **tanh**，输入同样是 $x_t$ 和 $y_{t-1}$，输出 $a_t$。
- 气泡 "**Input activation gate**"：

$$
a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)
$$

- 另一个气泡给出 tanh 函数："tanh function tanh(net)"，$y=\dfrac{e^{2\,net}-1}{e^{2\,net}+1}$。

**第 44 页**：同一张图去掉气泡，顶部绿色参数框也撤掉了（又显示 "Traditional LSTM"），作为下一步的底图。

**解释**：

- $a_t\in(-1,1)$ 是"**候选的新记忆内容**"，对应第 35 页的 "strength of the input (the activation function), called the 'weight' of the input"。
- 它的形式和基本 RNN 的公式一模一样（$\tanh(W\cdot[\ldots]+b)$），只是拼接的是 $y_{t-1}$ 而不是 $s_{t-1}$。可以把 $a_t$ 理解成"基本 RNN 本来要算的东西"，LSTM 再用门去控制它写入多少。

!!! info "为什么门用 sigmoid，内容用 tanh？"
    - **门**（$f_t,i_t,o_t$）表示"比例"，必须在 0 到 1 之间 → 用 sigmoid。
    - **内容**（$a_t$、$\tanh(s_t)$）表示信息本身，可以是正的也可以是负的 → 用取值在 $(-1,1)$ 的 tanh。

### Slides 45–46 · 内部状态门 (Internal state gate) { #s45 }
<span id="s46"></span>

![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 45–46 页原图"
    ![L11 Slide 45](../assets/slides/L11/s045.jpg){ .slide loading=lazy }
    ![L11 Slide 46](../assets/slides/L11/s046.jpg){ .slide loading=lazy }

**第 45 页在说什么**：三个椭圆（两个 $\sigma$、一个 tanh）被灰色遮罩，右边新增三个运算椭圆：

- 右上方的 **×**：上方的 $s_{t-1}$ 向下进入，左边的 $f_t$ 向右进入，两者相乘；
- 中间的 **×**：$i_t$ 从上方进入，$a_t$ 从左边进入，两者相乘；
- 右侧的 **+**：把两个乘积相加，结果向下输出为 $s_t$，传给下一时刻。
- 气泡 "**Internal state gate**"：

$$
s_t=f_t\cdot s_{t-1}+i_t\cdot a_t
$$

**第 46 页**：同图去掉气泡（底图）。

!!! note "前置知识：逐元素乘法"
    本章所有量都是一个数，"$\cdot$" 就是普通乘法。（补充）在一般的 LSTM 中，$s_t$、$f_t$ 等都是向量，这里的乘法是**逐元素乘法 (element-wise / Hadamard product)**，记作 $\odot$：$(u\odot v)_k=u_kv_k$。

**解释**（LSTM 最核心的一条式子）：

$$
\underbrace{s_t}_{\text{new memory}}=\underbrace{f_t\cdot s_{t-1}}_{\text{kept old memory}}+\underbrace{i_t\cdot a_t}_{\text{written new content}}
$$

- 两个极端情况：$f_t=1,\ i_t=0$ 时 $s_t=s_{t-1}$，记忆原封不动地传下去；$f_t=0,\ i_t=1$ 时 $s_t=a_t$，旧记忆全部被新内容替换。
- 正因为 $f_t$ 接近 1 时记忆几乎无损地一步步传下去，LSTM 才能"**记住更长的序列**"。（补充：这种"加法"式更新也让梯度更容易往回传，缓解梯度消失。）
- 这一步**没有权重、没有激活函数**，只有乘和加。
- $s_t$ **不一定**在 $(-1,1)$ 内：$\lvert s_t\rvert$ 最多比 $\lvert s_{t-1}\rvert$ 多不到 1，多步累积后可以超过 1（例如历年 EX07 官方答案里 $s_3=1.1139$）。

!!! warning "易错点"
    - 乘 $f_t$ 的是 **$s_{t-1}$**（上一时刻的内部状态），不是 $y_{t-1}$。
    - 门的输入用 $y_{t-1}$，状态更新用 $s_{t-1}$，这是 LSTM 计算里**最常见的混淆**。

### Slide 47 · 输出门 (Output gate) { #s47 }

![L11 Slide 47](../assets/slides/L11/s047.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 顶部绿色框：$W_o=\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}$，$b_o=0.3$。
- 之前的部分全部被灰色遮罩。下方新增第四个 $\sigma$ 椭圆（同样显示为 "□□"），输入 $x_t$ 和红色虚线 $y_{t-1}$，输出 $o_t$，向右再向下。
- 气泡 "**Output state gate**"（即第 37 页的 Output gate）：

$$
o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)
$$

**解释**：$o_t\in(0,1)$ 决定"**把记忆输出多少**"，对应第 36 页的 "output a portion of the output"。注意 $o_t$ 只依赖 $x_t$ 和 $y_{t-1}$，和 $s_t$ 无关，所以理论上可以在算 $s_t$ 之前就算出来；课件的计算顺序是 $f\to i\to a\to s\to o\to y$。

### Slides 48–49 · 最终输出门与完整的 LSTM 结构 { #s48 }
<span id="s49"></span>

![L11 Slide 49](../assets/slides/L11/s049.jpg){ .slide loading=lazy }

??? abstract "查看第 48–49 页原图"
    ![L11 Slide 48](../assets/slides/L11/s048.jpg){ .slide loading=lazy }
    ![L11 Slide 49](../assets/slides/L11/s049.jpg){ .slide loading=lazy }

**第 48 页在说什么**：新增两个椭圆：

- 一个 **tanh** 椭圆：从 "+" 的输出（即 $s_t$）分出一根线进入，得到 $\tanh(s_t)$；
- 一个 **×** 椭圆：$o_t$ 从左边进入，$\tanh(s_t)$ 从上方进入，相乘得到 $y_t$。$y_t$ 向右输出，并折下去传给下一时刻。
- 气泡 "**Final Output state gate**"（即 Final output gate）：

$$
y_t=o_t\cdot\tanh(s_t)
$$

**第 49 页**：去掉灰色遮罩和气泡的**完整传统 LSTM 结构图**，左侧列出全部 6 条公式。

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

**数据流示意**（对照第 49 页的图）：

```text
 s_{t-1} ---------------> (x) ------------> (+) -----------+------------> s_t
                           ^                 ^             |
                           | f_t             | i_t * a_t   v
 [x_t, y_{t-1}] --> sigma(W_f,b_f)           |           tanh
                --> sigma(W_i,b_i) -- i_t --(x)            |
                --> tanh (W_a,b_a) -- a_t ---^             v
                --> sigma(W_o,b_o) -- o_t ---------------> (x) ----------> y_t
```

**本章使用的参数**（第 41–47 页，汇总在第 53 页）：

| 门 | 权重向量（依次乘 $x_{t,1},x_{t,2},y_{t-1}$） | 偏置 |
|---|---|---|
| 遗忘门 $f$ | $W_f=(0.7,\ 0.3,\ 0.4)^{\top}$ | $b_f=0.4$ |
| 输入门 $i$ | $W_i=(0.2,\ 0.3,\ 0.4)^{\top}$ | $b_i=0.2$ |
| 输入激活门 $a$ | $W_a=(0.4,\ 0.2,\ 0.1)^{\top}$ | $b_a=0.5$ |
| 输出门 $o$ | $W_o=(0.8,\ 0.9,\ 0.2)^{\top}$ | $b_o=0.3$ |

共 $4\times(3+1)=16$ 个参数，是基本 RNN（4 个）的 4 倍，所以 LSTM 训练更慢（这也是第 74–76 页引出 GRU 的原因）。

!!! info "补充：与教科书标准 LSTM 记号的对应"
    | 本课程 | 常见教材 |
    |---|---|
    | 输出 $y_t$ | 隐藏状态 $h_t$ |
    | 内部状态 $s_t$ | 细胞状态 (cell state) $c_t$ |
    | 输入激活 $a_t$ | 候选记忆 $\tilde{c}_t$ |
    | $[x_t,y_{t-1}]$ | $[h_{t-1},x_t]$ |
    
    数学结构完全相同。考试按课件记号作答。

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

---

## 传统 LSTM 算例 { #sec-1-lstm-example }

### Slide 50 · LSTM 的训练也分两步 { #s50 }

![L11 Slide 50](../assets/slides/L11/s050.jpg){ .slide loading=lazy }

内容和第 26 页完全平行，只是把 "basic RNN" 换成了 "traditional LSTM"：训练分 **Step 1 (Input Forward Propagation)** 和 **Step 2 (Error Backward Propagation)**；接下来只讲前向传播；反向传播 "could be solved by an existing optimization tool (like 'Neural Network')"。前置知识见 [Slide 26](#s26)。考试同样只考 Step 1。

### Slide 51 · 算例数据（与基本 RNN 相同） { #s51 }

![L11 Slide 51](../assets/slides/L11/s051.jpg){ .slide loading=lazy }

和第 27 页**完全相同的数据**：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$（目标） |
|---|---|---|---|
| $t=1$ | 0.1 | 0.4 | 0.3 |
| $t=2$ | 0.7 | 0.9 | 0.5 |

"We use the traditional LSTM to do the training."（这次用传统 LSTM 来训练。）参数是第 49 页汇总的四组 $W$、$b$。用同一份数据，是为了和基本 RNN 的结果对比（基本 RNN 的误差是 0.2299 和 0.3791）。

### Slide 52 · t = 1 的 LSTM：初值 y0 = s0 = 0 { #s52 }

![L11 Slide 52](../assets/slides/L11/s052.jpg){ .slide loading=lazy }

**这一页在说什么**：左上角 "When t = 1"。完整 LSTM 图中的时间戳被具体化为 Timestamp = 0、1、2：

- 时刻 0：$x_0$（占位），输出 $y_0$ 和状态 $s_0$ **被红色虚线圈出**（初值）；
- 时刻 1：输入 $x_1$；图中各条线标上了具体的变量名 $f_1$、$i_1$、$a_1$、$o_1$，输出 $y_1$、$s_1$；橙色虚线椭圆圈住时刻 1 的记忆单元；
- 时刻 2：输入 $x_2$，输出 $y_2$。

**解释**：和基本 RNN 不同，这里 $y_0$ 和 $s_0$ **都真正被用到**：

- $y_0=0$ 进入四个门：拼接向量 $[x_1,y_0]=(0.1,\ 0.4,\ 0)$；
- $s_0=0$ 进入遗忘乘法：$f_1\cdot s_0$。

由于 $y_0=0$，$t=1$ 时每个 $W$ 的**第 3 个分量都乘以 0**，不起作用。

### Slide 53 · t = 1：遗忘门 f1 { #s53 }

![L11 Slide 53](../assets/slides/L11/s053.jpg){ .slide loading=lazy }

**这一页在说什么**：页面布局从这一页起固定：左上是 6 条公式，右上是数据表（红箭头指 $t=1$），表下是初值 $y_0=0$、$s_0=0$，右侧绿色大框是四组参数（$W_f,b_f$；$W_i,b_i$；$W_a,b_a$；$W_o,b_o$），左下是 Step 1 的计算，中间黄框累积记录已算出的结果。

**逐步手算**：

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

课件结果 $f_1=0.6434$ ✓。

!!! info "和基本 RNN 对比"
    $W_f=(0.7,0.3,0.4)^{\top}$、$b_f=0.4$ 恰好和基本 RNN 的 $W$、$b$ 相同，所以 $net$ 都是 0.59。区别只在激活函数：基本 RNN 用 $\tanh(0.59)=0.5299$，遗忘门用 $\sigma(0.59)=0.6434$。

**含义**：$f_1=0.6434$ 表示"保留 64.34% 的旧记忆"。但 $s_0=0$，没有旧记忆可保留，所以 $t=1$ 时遗忘门实际上不起作用（$f_1\cdot s_0=0$）；它在 $t=2$ 才开始真正发挥作用。

!!! warning "易错点"
    - sigmoid 是 $\dfrac{1}{1+e^{-z}}$，指数上是 **$-z$**。写成 $e^{z}$ 会得到 $1/(1+1.8040)=0.3566$，这是错的。
    - 别把 sigmoid 按成 tanh：$\sigma(0.59)=0.6434$，$\tanh(0.59)=0.5299$。

### Slide 54 · t = 1：输入门 i1 { #s54 }

![L11 Slide 54](../assets/slides/L11/s054.jpg){ .slide loading=lazy }

**这一页在说什么**：布局同第 53 页，左下换成输入门的计算，中间黄框累积为 $f_1=0.6434$、$i_1=0.5842$。

**逐步手算**：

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

课件结果 $i_1=0.5842$ ✓。

**含义**：$i_1=0.5842$ 表示把候选新内容 $a_1$ 的 58.42% 写入记忆。拼接向量和第 53 页**完全相同**（都是 $(0.1,0.4,0)$），只是换了一组权重和偏置，这就是"同样的信息、不同的决定"。

接下来第 55–59 页依次计算 $a_1$、$s_1$、$o_1$、$y_1$ 和 $t=1$ 的误差，第 60–67 页再算 $t=2$，见 [Slide 55](#s55) 起。

??? question "自测：先自己算 a1，再翻到第 55 页核对"
    已知 $W_a=(0.4,0.2,0.1)^{\top}$，$b_a=0.5$，$[x_1,y_0]=(0.1,0.4,0)$。求 $a_1=\tanh(W_a\cdot[x_1,y_0]+b_a)$。
    
    **答案**：$a_1=\tanh(0.4\cdot0.1+0.2\cdot0.4+0.1\cdot0+0.5)=\tanh(0.04+0.08+0+0.5)=\tanh(0.62)=0.5511$。注意 $a$ 用的是 **tanh**，不是 sigmoid。

!!! tip "考点：LSTM 单个门的标准写法"
    考场上每个门都按"公式 → 代入向量 → 展开点积 → 求 $net$ → 激活 → 4 位小数"的格式写，例如：
    
    *$f_1=\sigma(W_f[x_1,y_0]+b_f)=\sigma(0.7\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.4)=\sigma(0.59)=0.6434$*
    
    *$i_1=\sigma(W_i[x_1,y_0]+b_i)=\sigma(0.2\cdot0.1+0.3\cdot0.4+0.4\cdot0+0.2)=\sigma(0.34)=0.5842$*
    
    写出中间的 $net$ 值（0.59、0.34）很重要：即使最后一步按错计算器，也能拿到过程分。

### Slide 55 · LSTM 例子 t=1（续）：输入激活门 a1 { #s55 }

![L11 Slide 55](../assets/slides/L11/s055.jpg){ .slide loading=lazy }

**这一页在说什么**

本页接着 [Slide 53](#s53)（算 $f_1$）和 [Slide 54](#s54)（算 $i_1$），继续做传统 LSTM 的 **Step 1：输入前向传播 (Input Forward Propagation)**，这一页算 $t=1$ 时的**输入激活门 (input activation gate)** $a_1$。

从第 53 页到第 67 页，每一页的版面都一样，先把版面读懂，后面就不再重复：

- **左上 6 个粉色框**：传统 LSTM 的 6 条公式（[Slide 41](#s41)–[Slide 48](#s48) 逐个引入）。
- **右上数据表**：两条按时间排列的记录，红色箭头指向“当前正在处理的那一行”（这一页指向 t=1）。
- **其下的小表**：上一时刻传进来的值。t=1 时是初始值 $y_0=0$、$s_0=0$。
- **右侧绿色大框**：4 组事先给定的权重向量和偏置（不是训练出来的，是题目给的）。
- **左侧黄色框**：本页的计算过程；**右下黄色小框**：已经算好的结果，逐页累积。到本页为止是 $f_1=0.6434$、$i_1=0.5842$，本页新增 $a_1=0.5511$。

!!! abstract "例子设定回顾（第 51–54 页）"
    数据（每条记录有 2 个输入属性和 1 个目标属性 y）：

    | Time | $x_{t,1}$ | $x_{t,2}$ | $y$（真实值） |
    |---|---|---|---|
    | t=1 | 0.1 | 0.4 | 0.3 |
    | t=2 | 0.7 | 0.9 | 0.5 |

    初始值：$y_0=0$，$s_0=0$。

    | 门 | 权重 $W$（3 维） | 偏置 $b$ | 激活函数 |
    |---|---|---|---|
    | 遗忘门 forget $f_t$ | $(0.7,\ 0.3,\ 0.4)$ | $b_f=0.4$ | $\sigma$ |
    | 输入门 input $i_t$ | $(0.2,\ 0.3,\ 0.4)$ | $b_i=0.2$ | $\sigma$ |
    | 输入激活门 input activation $a_t$ | $(0.4,\ 0.2,\ 0.1)$ | $b_a=0.5$ | $\tanh$ |
    | 输出门 output $o_t$ | $(0.8,\ 0.9,\ 0.2)$ | $b_o=0.3$ | $\sigma$ |

    6 条公式：

    $$
    \begin{aligned}
    f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)\\
    i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)\\
    a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)\\
    s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t\\
    o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)\\
    y_t&=o_t\cdot\tanh(s_t)
    \end{aligned}
    $$

    其中 $[x_t,y_{t-1}]=(x_{t,1},\ x_{t,2},\ y_{t-1})$ 是把当前输入和上一时刻输出**拼接 (concatenate)** 成的 3 维向量，$W\cdot[\ldots]$ 是点积。

    前两页的结果：$f_1=\sigma(0.7\times0.1+0.3\times0.4+0.4\times0+0.4)=\sigma(0.59)=0.6434$，$i_1=\sigma(0.2\times0.1+0.3\times0.4+0.4\times0+0.2)=\sigma(0.34)=0.5842$。

!!! note "前置知识回顾：σ 和 tanh 怎么手算（考试要用计算器）"
    - **Sigmoid**：$\sigma(z)=\dfrac{1}{1+e^{-z}}$，值域 $(0,1)$，适合表示“比例/开关的开度”。计算器按法：先算 $e^{-z}$，加 1，再取倒数。
    - **tanh**：$\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$，值域 $(-1,1)$，可正可负，适合表示“内容/信号”。计算器有 `tanh` 键就直接按；没有就先算 $e^{2z}$，再代入公式。
    - 两者关系（补充）：$\tanh(z)=2\sigma(2z)-1$。例如 $2\sigma(1.24)-1=2\times0.775564-1=0.5511$，和下面直接算的结果一致。
    - **点积 (dot product)**：$(w_1,w_2,w_3)\cdot(v_1,v_2,v_3)=w_1v_1+w_2v_2+w_3v_3$。课件把 $W$ 和 $[x_t,y_{t-1}]$ 都画成竖着的列向量并排放，意思就是做点积（严格写法是 $W^{T}v$），**不是**矩阵乘法。

**推导 / 手算**

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\tanh(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\tanh(0.04+0.08+0+0.5)=\tanh(0.62)\\
&=\frac{e^{1.24}-1}{e^{1.24}+1}=\frac{3.4556-1}{3.4556+1}=\frac{2.4556}{4.4556}\approx0.5511
\end{aligned}
$$

与课件的 $a_1=0.5511$ 一致 ✓。

**为什么这里用 tanh 而不是 σ？** $f_t$、$i_t$、$o_t$ 这三个“门”表示**放行多少比例**，所以用值域 $(0,1)$ 的 σ；$a_t$ 是准备写进记忆的**新内容（候选值）**，它可以是正的也可以是负的（负值可以把记忆往下拉），所以用值域 $(-1,1)$ 的 tanh。这正是 [Slide 35](#s35) 说的 Input Feature：“decide the strength of the input (i.e., the activation function)”。

!!! warning "易错点"
    - 每个门都有**自己的**一组 $W$ 和 $b$。算 $a_1$ 必须用 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$，不要顺手用了 $W_f$ 或 $W_i$。
    - 本例里有几组参数“撞脸”，特别容易抄错：LSTM 的 $W_a,b_a$ 和后面 GRU 的**更新门** $W_u,b_u$ 完全相同（都是 $(0.4,0.2,0.1)$ 和 0.5），所以两者的净输入都是 0.62，但 LSTM 用 tanh 得 0.5511，GRU 用 σ 得 0.6502（[Slide 95](#s95)）。
    - 向量第三个分量乘的是 **上一时刻输出** $y_{t-1}$，不是内部状态 $s_{t-1}$。t=1 时两者都是 0，看不出区别；到 t=2 就会出错（见 [Slide 61](#s61)）。

### Slide 56 · LSTM 例子 t=1：更新内部状态 s1 { #s56 }

![L11 Slide 56](../assets/slides/L11/s056.jpg){ .slide loading=lazy }

**这一页在说什么**

用**内部状态门 (internal state gate)**（[Slide 45](#s45)）的公式算新的记忆 $s_1$，右下结果栏新增 $s_1=0.3220$。

**手算**

$$
\begin{aligned}
s_1&=f_1\cdot s_0+i_1\cdot a_1\\
&=0.6434\times0+0.5842\times0.5511\\
&=0+0.32195\approx0.3220
\end{aligned}
$$

与课件一致 ✓。

**为什么这样算（直观理解）**

$s_t$ 由两部分相加：

| 部分 | 含义 | t=1 的值 |
|---|---|---|
| $f_1\cdot s_0$ | 旧记忆保留下来的部分（遗忘门决定保留比例） | $0.6434\times0=0$ |
| $i_1\cdot a_1$ | 新写入的部分（输入门决定新内容 $a_1$ 放进来多少） | $0.5842\times0.5511=0.3220$ |

因为初始记忆 $s_0=0$，“保留多少旧记忆”在 t=1 时没有意义，第一项一定是 0；新记忆完全来自当前输入：候选内容 0.5511 只被放进来约 58.42%，得到 0.3220。

!!! info "直观理解：记忆的“传送带”"
    注意 $s_t$ 这一步**没有再套激活函数**，只是“乘一个比例 + 加一个新量”。旧记忆以 $f_t$ 的比例原样沿时间往下传，所以 LSTM 能把信息保留很久（[Slide 75](#s75) 说它能 “memorize longer sequences”）。（补充：这种“加法式”更新也让反向传播时梯度不容易消失，这是 LSTM 比 basic RNN 容易收敛的常见解释，课件没有展开。）

!!! warning "易错点"
    - $s_t$ 公式里用的是 $s_{t-1}$（内部状态），而 $f_t,i_t,a_t,o_t$ 四个门的输入用的是 $y_{t-1}$（上一时刻输出）。一个看“记忆”，一个看“上一次的预测”，不要混。
    - 这里的 “·” 是普通乘法（向量时是逐元素乘法），不是点积。

### Slide 57 · LSTM 例子 t=1：输出门 o1 { #s57 }

![L11 Slide 57](../assets/slides/L11/s057.jpg){ .slide loading=lazy }

**这一页在说什么**

算**输出门 (output gate)**（[Slide 47](#s47)）$o_1$，结果栏新增 $o_1=0.6770$。

**手算**

$$
\begin{aligned}
o_1&=\sigma\left(W_o\cdot[x_1,y_0]+b_o\right)
=\sigma\left(\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.3\right)\\
&=\sigma(0.8\times0.1+0.9\times0.4+0.2\times0+0.3)\\
&=\sigma(0.08+0.36+0+0.3)=\sigma(0.74)\\
&=\frac{1}{1+e^{-0.74}}=\frac{1}{1+0.4771}=\frac{1}{1.4771}\approx0.6770
\end{aligned}
$$

与课件一致 ✓。

**为什么**：$o_t$ 决定“记忆里有多少要拿出来作为这一时刻的输出”（[Slide 36](#s36) 的 Output Feature：decide to output a portion of the output）。$o_1=0.677$ 表示约 67.7% 的（压缩后的）记忆会被输出。

!!! tip "考点：计算顺序"
    $o_t$ 只依赖 $x_t$ 和 $y_{t-1}$，不依赖 $s_t$，所以理论上它可以和 $f_t,i_t,a_t$ 同时算。课件的顺序是 $f\to i\to a\to s\to o\to y$，考试时照这个顺序写，每一步写出“公式 → 代数 → 净输入 → 激活值”，最不容易漏。

### Slide 58 · LSTM 例子 t=1：最终输出 y1 { #s58 }

![L11 Slide 58](../assets/slides/L11/s058.jpg){ .slide loading=lazy }

**这一页在说什么**

用**最终输出门 (final output gate)**（[Slide 48](#s48)）算这一时刻的预测值 $y_1$，结果栏新增 $y_1=0.2107$（放在最下面，作为这一时刻的输出）。

**手算**

$$
\begin{aligned}
y_1&=o_1\cdot\tanh(s_1)=0.6770\times\tanh(0.3220)\\
\tanh(0.3220)&=\frac{e^{0.644}-1}{e^{0.644}+1}=\frac{1.9041-1}{1.9041+1}=\frac{0.9041}{2.9041}\approx0.3113\\
y_1&=0.6770\times0.3113\approx0.2108
\end{aligned}
$$

!!! warning "课件数值核对：0.2107 还是 0.2108？"
    用页面上已经四舍五入的 $o_1=0.6770$、$s_1=0.3220$ 手算，得到 $0.6770\times0.311314=0.21076\approx$ **0.2108**；课件写 **0.2107**，是因为它内部用了未舍入的值（$o_1=0.676996$，$s_1=0.321964$，$\tanh(s_1)=0.311281$，乘积 $0.210736$）。两者只差末位 0.0001，属于**舍入误差**，不是算错。后面课件一直用 0.2107 往下算；就算你用 0.2108 继续算，最后 $y_2$ 仍然是 0.5393。考试时写清步骤、保留 4 位小数即可。

**为什么要先 tanh 再乘 $o_t$**：内部状态 $s_t$ 是不断累加出来的，可能越来越大；先用 tanh 把它压到 $(-1,1)$，再由输出门决定输出多少比例。所以 $y_t$ 一定落在 $(-1,1)$ 之内（这里 $0<o_t<1$，$\lvert\tanh(s_t)\rvert<1$）。

### Slides 59–60 · LSTM 例子 t=1：误差，以及把 y1、s1 传给下一时刻 { #s59 }
<span id="s60"></span>

![L11 Slide 59](../assets/slides/L11/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L11 Slide 59](../assets/slides/L11/s059.jpg){ .slide loading=lazy }
    ![L11 Slide 60](../assets/slides/L11/s060.jpg){ .slide loading=lazy }

**这一页在说什么**

- **第 59 页**：算 t=1 的误差 (error)：

    $$
    \text{Error}=y_1-y=0.2107-0.3=-0.0893
    $$

    负号表示**预测偏小**（预测 0.2107，真实 0.3）。

- **第 60 页**：没有新计算，只是“换场”：右上表格的红色箭头消失（t=1 处理完了），原来写着 $y_0=0$、$s_0=0$ 的小表被换成 **$y_1=0.2107$、$s_1=0.3220$**。意思是：这两个值将作为下一时刻 t=2 的“上一时刻输入”。

**为什么 LSTM 要传两个值？** 传统 LSTM 的展开图（[Slide 49](#s49)、[Slide 82](#s82)）里，每个时刻向下传两样东西：内部状态 $s_t$（给下一时刻的 $s_{t+1}=f\cdot s_t+\dots$ 用）和输出 $y_t$（给下一时刻 4 个门的输入 $[x_{t+1},y_t]$ 用）。对比：

| 模型 | 传给下一时刻的量 |
|---|---|
| Basic RNN | $s_t$（而且 $y_t=s_t$，其实是同一个数） |
| 传统 LSTM | $s_t$ **和** $y_t$（两个不同的数） |
| GRU | 只有 $y_t$（没有内部状态，见 [Slide 77](#s77)） |

**误差拿来干什么？** Step 1 只负责把误差算出来；用误差去调整权重是 **Step 2：误差反向传播 (Error Backward Propagation)**，课件说这一步交给现成的优化工具完成（[Slide 50](#s50)），不要求手算。

!!! warning "易错点"
    - 课件的误差定义是 **预测值减真实值**：$\text{Error}=y_t-y$，不是 $y-y_t$。符号写反会被扣分。
    - 第 60 页新的“上一时刻”值是 $y_1=0.2107$ 和 $s_1=0.3220$，两个数不一样；t=2 的 4 个门要用 $y_1=0.2107$，只有 $s_2$ 的公式才用 $s_1=0.3220$。

### Slide 61 · LSTM 例子 t=2：遗忘门 f2 { #s61 }

![L11 Slide 61](../assets/slides/L11/s061.jpg){ .slide loading=lazy }

**这一页在说什么**

红色箭头移到 t=2 行，开始处理第二条记录 $x_2=(0.7,0.9)$。上一时刻的值是 $y_1=0.2107$、$s_1=0.3220$。右下结果栏清空，重新开始累积，本页新增 $f_2=0.7763$。

**手算**

$$
\begin{aligned}
f_2&=\sigma\left(W_f\cdot[x_2,y_1]+b_f\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2107+0.4)\\
&=\sigma(0.49+0.27+0.08428+0.4)=\sigma(1.24428)\approx\sigma(1.2443)\\
&=\frac{1}{1+e^{-1.2443}}=\frac{1}{1+0.2881}=\frac{1}{1.2881}\approx0.7763
\end{aligned}
$$

与课件一致 ✓。

**关键变化**：t=2 时向量第三个分量不再是 0，而是 $y_1=0.2107$。这就是 RNN “记住过去”的方式：上一条记录的预测结果参与这一条记录的计算。$f_2=0.7763$ 表示旧记忆 $s_1$ 会保留约 77.63%。

!!! warning "易错点"
    第三个分量填 $y_1=0.2107$，**不是** $s_1=0.3220$。如果填错成 0.3220，净输入变成 1.2888，$f_2$ 就错成 0.7840，后面全错。（对比：basic RNN 在 [Slide 31](#s31) 里填的是 $s_1$，因为 basic RNN 的门直接用 $s_{t-1}$，而且它的 $y_t=s_t$。）

### Slide 62 · LSTM 例子 t=2：输入门 i2 { #s62 }

![L11 Slide 62](../assets/slides/L11/s062.jpg){ .slide loading=lazy }

**这一页在说什么**：算 $i_2$，结果栏新增 $i_2=0.6669$。

**手算**

$$
\begin{aligned}
i_2&=\sigma\left(W_i\cdot[x_2,y_1]+b_i\right)
=\sigma\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.2\right)\\
&=\sigma(0.2\times0.7+0.3\times0.9+0.4\times0.2107+0.2)\\
&=\sigma(0.14+0.27+0.08428+0.2)=\sigma(0.69428)\approx\sigma(0.6943)\\
&=\frac{1}{1+e^{-0.6943}}=\frac{1}{1+0.4994}=\frac{1}{1.4994}\approx0.6669
\end{aligned}
$$

与课件一致 ✓。

!!! example "验算小技巧"
    $W_i=(0.2,0.3,0.4)$ 与 $W_f=(0.7,0.3,0.4)$ 只有第一个分量不同，偏置差 $0.4-0.2=0.2$。所以 $\text{net}_i=\text{net}_f-(0.7-0.2)\times0.7-0.2=1.24428-0.35-0.2=0.69428$ ✓。考场上用这种“差分”验算能很快发现抄错。

### Slide 63 · LSTM 例子 t=2：输入激活门 a2 { #s63 }

![L11 Slide 63](../assets/slides/L11/s063.jpg){ .slide loading=lazy }

**这一页在说什么**：算 $a_2$，结果栏新增 $a_2=0.7535$。

**手算**

$$
\begin{aligned}
a_2&=\tanh\left(W_a\cdot[x_2,y_1]+b_a\right)
=\tanh\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.5\right)\\
&=\tanh(0.4\times0.7+0.2\times0.9+0.1\times0.2107+0.5)\\
&=\tanh(0.28+0.18+0.02107+0.5)=\tanh(0.98107)\approx\tanh(0.9811)\\
&=\frac{e^{1.9622}-1}{e^{1.9622}+1}=\frac{7.1150-1}{7.1150+1}=\frac{6.1150}{8.1150}\approx0.7535
\end{aligned}
$$

与课件一致 ✓。第二条记录的输入更大（0.7、0.9），所以候选新内容 $a_2=0.7535$ 比 $a_1=0.5511$ 大。

### Slide 64 · LSTM 例子 t=2：更新内部状态 s2 { #s64 }

![L11 Slide 64](../assets/slides/L11/s064.jpg){ .slide loading=lazy }

**这一页在说什么**：用 $s_2=f_2\cdot s_1+i_2\cdot a_2$ 更新记忆，结果栏新增 $s_2=0.7525$。

**手算**

$$
\begin{aligned}
s_2&=f_2\cdot s_1+i_2\cdot a_2\\
&=0.7763\times0.3220+0.6669\times0.7535\\
&=0.24997+0.50251=0.75248\approx0.7525
\end{aligned}
$$

与课件一致 ✓。

**这次两项都不为 0，可以看清 LSTM 的“记忆管理”：**

| 部分 | 计算 | 值 | 含义 |
|---|---|---|---|
| 保留旧记忆 | $f_2\cdot s_1=0.7763\times0.3220$ | 0.2500 | 旧记忆 0.3220 被保留约 77.6% |
| 写入新内容 | $i_2\cdot a_2=0.6669\times0.7535$ | 0.5025 | 候选内容 0.7535 被放进约 66.7% |
| 新记忆 | 两者相加 | 0.7525 | 记忆从 0.3220 增长到 0.7525 |

这正对应 [Slide 35](#s35) 的 Forget Feature（决定忘掉旧状态的多少）和 Input Feature（决定放进新输入的多少）。

!!! warning "易错点"
    这一步用的是 $s_1=0.3220$（内部状态），**不是** $y_1=0.2107$。这是整道题唯一用到 $s_{t-1}$ 的地方。

### Slide 65 · LSTM 例子 t=2：输出门 o2 { #s65 }

![L11 Slide 65](../assets/slides/L11/s065.jpg){ .slide loading=lazy }

**这一页在说什么**：算 $o_2$，结果栏新增 $o_2=0.8471$。

**手算**

$$
\begin{aligned}
o_2&=\sigma\left(W_o\cdot[x_2,y_1]+b_o\right)
=\sigma\left(\begin{bmatrix}0.8\\0.9\\0.2\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2107\end{bmatrix}+0.3\right)\\
&=\sigma(0.8\times0.7+0.9\times0.9+0.2\times0.2107+0.3)\\
&=\sigma(0.56+0.81+0.04214+0.3)=\sigma(1.71214)\approx\sigma(1.7121)\\
&=\frac{1}{1+e^{-1.7121}}=\frac{1}{1+0.1805}=\frac{1}{1.1805}\approx0.8471
\end{aligned}
$$

与课件一致 ✓。

### Slide 66 · LSTM 例子 t=2：最终输出 y2 { #s66 }

![L11 Slide 66](../assets/slides/L11/s066.jpg){ .slide loading=lazy }

**这一页在说什么**：算 t=2 的预测值，结果栏最下方新增 $y_2=0.5393$。

**手算**

$$
\begin{aligned}
\tanh(0.7525)&=\frac{e^{1.505}-1}{e^{1.505}+1}=\frac{4.5042-1}{4.5042+1}=\frac{3.5042}{5.5042}\approx0.6366\\
y_2&=o_2\cdot\tanh(s_2)=0.8471\times0.6366\approx0.5393
\end{aligned}
$$

（精确一点：$0.8471\times0.636638=0.539296\approx0.5393$。）与课件一致 ✓。

### Slide 67 · LSTM 例子 t=2：误差（LSTM 例子完结） { #s67 }

![L11 Slide 67](../assets/slides/L11/s067.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
\text{Error}=y_2-y=0.5393-0.5=0.0393
$$

正号表示 t=2 的预测**略偏大**。至此传统 LSTM 两个时刻的 Step 1 全部完成。

!!! example "LSTM 例子全过程汇总表（第 51–67 页）"
    | t | 输入向量 $[x_t,y_{t-1}]$ | $f_t$ | $i_t$ | $a_t$ | $s_t$ | $o_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | $(0.1,0.4,0)$ | $\sigma(0.59)=0.6434$ | $\sigma(0.34)=0.5842$ | $\tanh(0.62)=0.5511$ | 0.3220 | $\sigma(0.74)=0.6770$ | 0.2107 | 0.3 | −0.0893 |
    | 2 | $(0.7,0.9,0.2107)$ | $\sigma(1.2443)=0.7763$ | $\sigma(0.6943)=0.6669$ | $\tanh(0.9811)=0.7535$ | 0.7525 | $\sigma(1.7121)=0.8471$ | 0.5393 | 0.5 | 0.0393 |

    对比同一份数据上的 basic RNN（[Slide 29](#s29)、[Slide 31](#s31)）：$y_1=0.5299$（误差 0.2299）、$y_2=0.8791$（误差 0.3791）。本例 LSTM 的误差绝对值更小，但要注意：两个模型的权重都是**随手给定、没有训练过**的，所以这个对比只是演示，不能据此证明 LSTM 更好。

!!! tip "考点：LSTM 前向传播计算题"
    最可能的考法：给出 LSTM 的 4 组 $W,b$、若干时刻的输入和初始 $y_0,s_0$，要求算出每个时刻的 $f_t,i_t,a_t,s_t,o_t,y_t$ 和误差。标准答题格式（English）：

    - *At t = 1, the input vector is $[x_1,y_0]=(0.1,0.4,0)$.*
    - *Forget gate: $f_1=\sigma(W_f\cdot[x_1,y_0]+b_f)=\sigma(0.59)=0.6434$.* 其余各门同样写成“公式 = 代入 = 净输入 = 结果”。
    - *Internal state: $s_1=f_1 s_0+i_1 a_1=0.3220$. Output: $y_1=o_1\tanh(s_1)=0.2107$. Error $=y_1-y=-0.0893$.*
    - *$y_1$ and $s_1$ are passed to timestamp 2.*


### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(a) · 传统 LSTM 前向传播（t = 3, 4） { #EX26-30Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(a)（30 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 41](#s41)、[Slide 42](#s42)、[Slide 43](#s43)、[Slide 45](#s45)、[Slide 47](#s47)、[Slide 48](#s48)、[Slide 67](#s67)

历年同题：历年课堂练习 EX07 Q1(a)（2019，数据、权重和答案完全相同）。2026 的练习纸没有收录在笔记中，题目文字取自 2019 年同一练习；老师 2026 年只写了最终数值表，下面的中间步骤取自 2019 年的参考解答，两者数值一致。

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
    **思路**：传统 LSTM 的六个公式（[Slides 48–49](#s48)）：

    $$
    \begin{aligned}
    f_t&=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f), & i_t&=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i), & a_t&=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)\\
    s_t&=f_t\cdot s_{t-1}+i_t\cdot a_t, & o_t&=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o), & y_t&=o_t\cdot\tanh(s_t)
    \end{aligned}
    $$

    其中 $\sigma(z)=\frac{1}{1+e^{-z}}$，$\tanh(z)=\frac{e^{2z}-1}{e^{2z}+1}$；$W\cdot[\ldots]$ 是三维向量的点积（对应位置相乘再相加）；误差 = 预测 − 真实 $=y_t-y$。题目直接给了 $y_2=0.9$、$s_2=0.7$，所以从 t = 3 开始算，t = 1、2 的数据用不到。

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

    **最终答案（2026 老师板书，与 2019 参考解答相同）**：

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

### Slide 68 · LSTM 与 basic RNN 也可以多层、多单元 { #s68 }

![L11 Slide 68](../assets/slides/L11/s068.jpg){ .slide loading=lazy }

**这一页在说什么**

“和神经网络一样，LSTM 模型（以及 basic RNN 模型）也可以有**多层 (multiple layers)**，并且每层可以有**多个记忆单元 (multiple memory units)**。”

**为什么**：前面例子里整个 LSTM 只有**一个**记忆单元（[Slide 40](#s40) 里画在方框中间的 Memory Unit），只能输出一个数。真实问题往往需要更强的表达能力，于是像 [L10 神经网络](L10-neural-network.md)那样，把很多个记忆单元排成一层，再把若干层串起来。接下来第 69–72 页用图演示这件事。

!!! note "前置知识：神经网络的“层”"
    - **输入层 (input layer)**：只是把输入属性 $x_1,x_2,\dots$ 送进网络，本身不做计算。
    - **隐藏层 (hidden layer)**：中间的计算层，外面看不到它的输出。
    - **输出层 (output layer)**：给出最终预测 $y_1,y_2,\dots$。
    - 在普通神经网络（L10）里，每个圆圈是一个**神经元**（加权求和 + 激活函数）；在多层 RNN 里，每个圆圈换成一个**记忆单元**（basic RNN 单元 / LSTM 单元 / GRU 单元），它除了接收上一层的输出，还带着自己上一时刻的状态。

### Slides 69–71 · 多层 RNN：从一个记忆单元到两层 { #s69 }
<span id="s70"></span><span id="s71"></span>

![L11 Slide 71](../assets/slides/L11/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 69–71 页原图（逐步展示）"
    ![L11 Slide 69](../assets/slides/L11/s069.jpg){ .slide loading=lazy }
    ![L11 Slide 70](../assets/slides/L11/s070.jpg){ .slide loading=lazy }
    ![L11 Slide 71](../assets/slides/L11/s071.jpg){ .slide loading=lazy }

**这一页在说什么**

三页上半部分都一样：一个黄色方框 “RNN”，输入 $x_1$、$x_2$，输出 $y$，并且有一条从方框右上方绕回方框底部的箭头——这就是 [Slide 13](#s13) 的“带环的神经网络 (neural network with a loop)”。下半部分逐页变化：

- **第 69 页**：下半部分画成一个橙色大圆 “Memory Unit”，$x_1,x_2$ 进、$y$ 出。意思是：我们前面学的整个 RNN（不管是 basic RNN 还是 LSTM）其实就是**一个记忆单元**。
- **第 70 页**：大圆换成两个小圆**串联**：$x_1,x_2$ 都进入第 1 个单元，它的输出再进入第 2 个单元，第 2 个单元输出 $y$。这是 **2 层、每层 1 个单元**。
- **第 71 页**：第 1 层变成 **2 个单元**，$x_1$ 和 $x_2$ 都连到这两个单元（图中交叉的箭头），两个单元的输出都送进第 2 层的 1 个单元，再输出 $y$。这是 **2 层：第一层 2 个单元，第二层 1 个单元**。

**理解要点**：每个小圆都是一个完整的记忆单元，内部按前面的公式计算（有自己的 $W,b$，有自己往下一时刻传的 $s$ 和 $y$）。图中只画了同一时刻层与层之间的连接，每个单元自己沿时间方向的循环没有画出来（推测：为了图面简洁）。

### Slide 72 · 多层 RNN 的完整结构 { #s72 }

![L11 Slide 72](../assets/slides/L11/s072.jpg){ .slide loading=lazy }

**这一页在说什么**

一个更大的多层 RNN：

| 层 | 内容 | 数量 |
|---|---|---|
| Input layer（输入层） | $x_1,\dots,x_5$ | 5 个输入 |
| Hidden layer（隐藏层） | 橙色圆圈（记忆单元） | 5 个单元 |
| Output layer（输出层） | 橙色圆圈（记忆单元） | 4 个单元，分别输出 $y_1,\dots,y_4$ |

箭头从输入层指向隐藏层、从隐藏层指向输出层，表示前一层的输出作为后一层的输入（图中箭头是示意，没有把每一对之间的连线都画全）。

**和 L10 的关系**：这张图的拓扑和普通多层神经网络完全一样，唯一区别是每个圆圈是“会记忆的”记忆单元，而不是普通神经元。所以“多层”这件事对 basic RNN、LSTM、GRU 都通用（GRU 的版本见 [Slide 104](#s104)–[Slide 108](#s108)）。

!!! tip "考点"
    简答题可能问：*Can an LSTM have more than one memory unit?* 答：*Yes. Similar to a neural network, an LSTM (or a basic RNN / GRU) can have multiple layers (input layer, hidden layers, output layer), and each layer can contain multiple memory units. Each memory unit performs the LSTM computation and keeps its own state over timestamps.*

## GRU（门控循环单元）的动机与结构 { #sec-2-gru-structure }

### Slide 73 · 目录：第 3 个模型 GRU { #s73 }

![L11 Slide 73](../assets/slides/L11/s073.jpg){ .slide loading=lazy }

本章三个模型的目录页（与 [Slide 19](#s19)、[Slide 32](#s32) 相同），这次用黄色虚线圈出 **3. GRU**：basic RNN、传统 LSTM 都讲完了，进入最后一个模型 GRU。

### Slide 74 · GRU 是 LSTM 的简化变体 { #s74 }

![L11 Slide 74](../assets/slides/L11/s074.jpg){ .slide loading=lazy }

**这一页在说什么**

- **GRU (Gated Recurrent Unit，门控循环单元)** 是传统 LSTM 的一种**变体 (variation)**。
- 结构和传统 LSTM 相似（同样用 σ 门控制信息流），但**更简单 (simpler)**。
- 在介绍 GRU 之前，先回顾传统 LSTM 的性质（下一页），这样才能看出“简化”换来了什么、牺牲了什么。

!!! tip "考点（English）"
    *GRU (Gated Recurrent Unit) is a variation of the traditional LSTM model. Its structure is similar to LSTM but simpler.*

### Slide 75 · 传统 LSTM 的性质 { #s75 }

![L11 Slide 75](../assets/slides/L11/s075.jpg){ .slide loading=lazy }

**这一页在说什么**

传统 LSTM 的两个优点：

1. **表达能力更强**：它有更强的能力捕捉数据中的性质 (greater power of capturing the properties in the data)，因此结果**通常更准确 (usually more accurate)**。
2. **记得更久**：它能“记住”更长的序列 (remember / memorize longer sequences)。

**为什么**：LSTM 有独立的内部状态 $s_t$，再加上遗忘门、输入门、输出门三个 σ 门分别控制“忘多少、记多少、输出多少”，自由度最高（参数也最多）。

### Slide 76 · GRU 的优点 { #s76 }

![L11 Slide 76](../assets/slides/L11/s076.jpg){ .slide loading=lazy }

**这一页在说什么**

因为 GRU 结构比传统 LSTM 简单，它有两个优点：

1. **训练时间更短 (the training time is shorter)**；
2. **需要更少的数据点就能捕捉数据的性质 (requires fewer data points to capture the properties of the data)**。

**为什么（补充解释）**：结构简单 = 要学的参数少。以本章例子（2 个输入属性、每个门 3 个权重 + 1 个偏置）为例：

| 模型 | 带参数的门 | 参数个数 |
|---|---|---|
| Basic RNN | 1 个（$W,b$） | $3+1=4$ |
| 传统 LSTM | 4 个（$f,i,a,o$） | $4\times4=16$ |
| GRU | 3 个（$r,a,u$） | $3\times4=12$ |

参数少 → 每次前向/反向传播计算量少 → 训练快；参数少 → 估计这些参数需要的数据也少。

!!! tip "考点：LSTM vs GRU 的取舍（常考简答）"
    | | 传统 LSTM | GRU |
    |---|---|---|
    | 结构 | 更复杂（6 个组件，有内部状态 $s_t$） | 更简单（4 个组件，无 $s_t$） |
    | 准确度 | 通常更高 (usually more accurate) | 略低 |
    | 记忆长度 | 能记更长的序列 | 较短 |
    | 训练时间 | 较长 | 较短 (shorter training time) |
    | 数据需求 | 较多 | 较少 (fewer data points) |

    English: *LSTM has a greater power of capturing the properties in the data, so its result is usually more accurate, and it can memorize longer sequences. GRU is simpler, so its training time is shorter and it requires fewer data points to capture the properties of the data.*

### Slide 77 · GRU 没有内部状态变量 { #s77 }

![L11 Slide 77](../assets/slides/L11/s077.jpg){ .slide loading=lazy }

**这一页在说什么**

- 和传统 LSTM 不同，GRU **没有内部状态变量**（即没有变量 $s_t$）来存储记忆。
- 它把**上一条记录的“预测”目标属性值**（即 $y_{t-1}$），经过一个叫 **“重置 (reset)”** 的内部操作之后，作为存储记忆的参考 (reference)。

**直观理解**：LSTM 有两个“记事本”：一个是内部的 $s_t$（长期记忆），一个是对外输出的 $y_t$。GRU 把两者合二为一，只留一个 $y_t$：上一时刻的预测值本身就是记忆。这就是 GRU 更简单的根本原因——少了一个状态变量，也就少了专门管理它的门。

!!! warning "易错点"
    “GRU 没有 internal state variable” 是判断题高频点。GRU 只往下一时刻传 $y_t$；在 GRU 的计算题里**没有 $s_0$**，只有 $y_0$（对比 [Slide 93](#s93) 右上只有 $y_0$ 一格）。

### Slide 78 · GRU 的 Reset Feature 和 Input Feature { #s78 }

![L11 Slide 78](../assets/slides/L11/s078.jpg){ .slide loading=lazy }

**这一页在说什么**

GRU 同样在模拟大脑的处理过程，它有以下“功能”：

- **Reset Feature（重置功能）**：把上一条记录的“预测”目标属性值当作存储记忆的参考。→ 对应**重置门** $r_t$：决定在计算新内容时，$y_{t-1}$ 要用多少（$r_t\approx0$ 相当于“重置/忽略过去”，$r_t\approx1$ 相当于完整参考过去）。
- **Input Feature（输入功能）**：决定输入对模型的强度（即激活函数）。→ 对应**输入激活门** $a_t$（用 tanh）。

对比 LSTM（[Slide 35](#s35)）：LSTM 的 Input Feature 有两条（决定输入多少比例 + 决定输入强度），GRU 只保留了“输入强度”这一条；“输入多少比例”的工作交给了更新门。

### Slide 79 · GRU 的 Output Feature（由 update 决定比例） { #s79 }

![L11 Slide 79](../assets/slides/L11/s079.jpg){ .slide loading=lazy }

**这一页在说什么**

- **Output Feature（输出功能）**：把“上一条记录的预测目标值”的一部分，和“处理过的输入变量”的一部分**组合 (combine)** 起来作为输出。
- 浅蓝色提示框：**这两部分的比例由更新功能 (the update feature) 决定。**

翻译成公式就是后面 [Slide 88](#s88) 的

$$
y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
$$

“上一条记录的预测值”= $y_{t-1}$，“处理过的输入”= $a_t$，比例 = 更新门 $u_t$。

### Slide 80 · GRU 的 4 个组件 { #s80 }

![L11 Slide 80](../assets/slides/L11/s080.jpg){ .slide loading=lazy }

**这一页在说什么**

GRU 的“大脑”包含 4 个步骤，每个组件对应一个门（浅蓝色标签）：

| GRU 组件 (component) | 对应的门 (gate) | 输出 |
|---|---|---|
| Reset component | Reset gate（重置门） | $r_t$ |
| Input activation component | Input activation gate（输入激活门） | $a_t$ |
| Update component | Update gate（更新门） | $u_t$ |
| Final output component | Final output gate（最终输出门） | $y_t$ |

**与 LSTM 的 6 个组件（[Slide 37](#s37)）对照**：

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

### Slides 81–84 · 展开图对比：RNN → LSTM → GRU → GRU 的记忆单元 { #s81 }
<span id="s82"></span><span id="s83"></span><span id="s84"></span>

![L11 Slide 83](../assets/slides/L11/s083.jpg){ .slide loading=lazy }

??? abstract "查看第 81–84 页原图（逐步展示）"
    ![L11 Slide 81](../assets/slides/L11/s081.jpg){ .slide loading=lazy }
    ![L11 Slide 82](../assets/slides/L11/s082.jpg){ .slide loading=lazy }
    ![L11 Slide 83](../assets/slides/L11/s083.jpg){ .slide loading=lazy }
    ![L11 Slide 84](../assets/slides/L11/s084.jpg){ .slide loading=lazy }

**这一页在说什么**

四页都是 RNN 的**展开表示 (unfolded representation)**：从上到下是 Timestamp = t−1、t、t+1 三个时刻，每个时刻左边进 $x$，右边出 $y$，中间那个大方框是时刻 t 的模型（放大以便后面在里面画结构）。逐页变化：

- **第 81 页（通用 RNN）**：方框里写 “RNN”。时刻之间只有一条竖向箭头：$s_{t-1}$ 从上一时刻传到时刻 t，$s_t$ 再传到 t+1。和 [Slide 17](#s17)、[Slide 21](#s21)、[Slide 38](#s38) 是同一张图。
- **第 82 页（传统 LSTM）**：方框改成 “Traditional LSTM”。时刻之间有**两条**箭头：一条是 $s_{t-1}$，另一条是从右边输出 $y_{t-1}$ 分叉出来、拐弯向下送进下一时刻的箭头。即 LSTM 同时向下传 $s$ 和 $y$（与 [Slide 59–60](#s59) 的讲解一致）。
- **第 83 页（GRU）**：方框改成 “GRU”，**$s$ 的箭头消失了**，只剩从 $y_{t-1}$ 分叉下来的那条箭头。这就是 [Slide 77](#s77) 说的“GRU 没有内部状态变量，只用上一时刻的预测值作为记忆”。
- **第 84 页**：时刻 t 的 GRU 方框里画出一个橙色椭圆 “Memory Unit”，说明接下来要打开这个记忆单元，看里面的结构（第 85–89 页）。

!!! tip "考点：看图辨模型"
    看展开图上时刻之间传什么：**只传 $s$（且 $y=s$）→ basic RNN；传 $s$ 和 $y$ → 传统 LSTM；只传 $y$ → GRU。**

### Slide 85 · GRU 第 1 个门：重置门 r_t { #s85 }

![L11 Slide 85](../assets/slides/L11/s085.jpg){ .slide loading=lazy }

**这一页在说什么**

- 时刻 t 的方框里出现第一个部件：一个粉色椭圆（图中显示成 “□□”，是字体显示问题，根据左侧公式应为 **σ**，推测）。
- 它有两个输入：实线箭头 $x_t$，以及红色虚线——从右上角上一时刻的 $y_{t-1}$ 引进来。输出 $r_t$ 向下送出。
- 浅蓝色气泡：**Reset gate**，公式

$$
r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)
$$

- 顶部绿框给出本例参数：$W_r=(0.7,\ 0.3,\ 0.4)$，$b_r=0.4$。

**为什么**：$r_t\in(0,1)$ 是一个比例，下一页会用它去乘 $y_{t-1}$，决定“计算新内容时参考多少上一时刻的预测”。$r_t$ 接近 0 → 几乎忽略过去，相当于“重置”记忆；接近 1 → 充分参考过去。

!!! note "注意参数的“撞脸”"
    $W_r,b_r$ 与 LSTM 的 $W_f,b_f$（也与 basic RNN 的 $W,b$）完全相同：$(0.7,0.3,0.4)$、0.4。所以 t=1 时 $r_1$ 会等于 LSTM 的 $f_1=0.6434$（见 [Slide 93](#s93)）。

### Slide 86 · GRU 第 2 个门：输入激活门 a_t { #s86 }

![L11 Slide 86](../assets/slides/L11/s086.jpg){ .slide loading=lazy }

**这一页在说什么**

- 重置门部分被灰色半透明块盖住（表示“已讲过”）。
- 新增一个乘法节点 “x”：输入是 $r_t$（从上方来）和红色虚线 $y_{t-1}$，输出 $r_t\cdot y_{t-1}$。
- 新增 tanh 节点：输入是 $r_t\cdot y_{t-1}$ 和实线 $x_t$，输出 $a_t$。
- 浅蓝色气泡：**Input activation gate**

$$
a_t=\tanh(W_a\cdot[x_t,\ r_t\cdot y_{t-1}]+b_a)
$$

- 本例参数：$W_a=(0.2,\ 0.3,\ 0.4)$，$b_a=0.3$。

**和 LSTM 的 $a_t$ 有什么不同？** LSTM 是 $\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$，直接用 $y_{t-1}$；GRU 先把 $y_{t-1}$ 乘上重置比例 $r_t$ 再拼接。这就是 [Slide 77](#s77) 里 “with an internal operation called reset” 的具体含义。

!!! warning "易错点"
    - 向量第三个分量是 **$r_t\cdot y_{t-1}$**（一个数），不是 $y_{t-1}$，也不是 $r_t$。
    - GRU 的 $W_a=(0.2,0.3,0.4)$、$b_a=0.3$，和 LSTM 例子的 $W_a=(0.4,0.2,0.1)$、$b_a=0.5$ **不一样**；倒是和 LSTM 的 $W_i$ 相同（但偏置不同：$b_i=0.2$）。

### Slide 87 · GRU 第 3 个门：更新门 u_t { #s87 }

![L11 Slide 87](../assets/slides/L11/s087.jpg){ .slide loading=lazy }

**这一页在说什么**

- 前两个门（重置门和输入激活门）都被灰色块盖住。
- 底部新增一个 σ 椭圆（同样显示为 “□□”），输入是实线 $x_t$ 和红色虚线 $y_{t-1}$，输出 $u_t$。
- 浅蓝色气泡：**Update gate**

$$
u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)
$$

- 本例参数：$W_u=(0.4,\ 0.2,\ 0.1)$，$b_u=0.5$。

**为什么**：$u_t\in(0,1)$ 就是 [Slide 79](#s79) 说的“决定两部分比例的 update feature”。注意更新门用的是**原始的** $y_{t-1}$（没有乘 $r_t$），和重置门一样。

### Slides 88–89 · GRU 第 4 个门：最终输出门 y_t（完整结构） { #s88 }
<span id="s89"></span>

![L11 Slide 88](../assets/slides/L11/s088.jpg){ .slide loading=lazy }

??? abstract "查看第 88–89 页原图（逐步展示）"
    ![L11 Slide 88](../assets/slides/L11/s088.jpg){ .slide loading=lazy }
    ![L11 Slide 89](../assets/slides/L11/s089.jpg){ .slide loading=lazy }

**这一页在说什么**

- **第 88 页**：底部新增 4 个节点：$u_t$ 分成两路——一路直接进入上面的 “x” 节点，和 $a_t$ 相乘得 $u_t\cdot a_t$；另一路先经过 “1−” 节点变成 $1-u_t$，再进入下面的 “x” 节点，和红色虚线引来的 $y_{t-1}$ 相乘得 $(1-u_t)\cdot y_{t-1}$。两个乘积进入 “+” 节点相加，得到 $y_t$。浅蓝色气泡：**Final output gate**

    $$
    y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    $$

- **第 89 页**：去掉气泡和灰色遮罩，显示完整的 GRU 记忆单元结构，左侧 4 条公式齐全。（这两页顶部的方框标的是 “RNN” 而不是 “GRU”，只是课件标签不统一，不影响理解。）

GRU 完整公式（考试必须默写）：

$$
\begin{aligned}
r_t&=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)\\
a_t&=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)\\
u_t&=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)\\
y_t&=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
\end{aligned}
$$

!!! note "前置知识：加权平均 / 凸组合 (convex combination)"
    当 $0\le u\le1$ 时，$(1-u)\cdot A+u\cdot B$ 是 $A$ 和 $B$ 的加权平均，结果一定落在 $A$ 与 $B$ 之间：

    - $u=0$ → 结果 $=A$（完全保留旧值）；
    - $u=1$ → 结果 $=B$（完全换成新值）；
    - $u=0.5$ → 正好是平均值。

    所以 GRU 的 $y_t$ 一定介于 $y_{t-1}$ 和 $a_t$ 之间：$u_t$ 越大越“相信新内容”，越小越“保持上一次的预测”。

!!! info "直观理解：GRU 如何用 1 个门干 LSTM 2 个门的活"
    把 GRU 的输出公式和 LSTM 的状态公式并排看：

    $$
    \text{LSTM: } s_t=f_t\cdot s_{t-1}+i_t\cdot a_t\qquad\text{GRU: } y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t
    $$

    LSTM 的“保留比例” $f_t$ 和“写入比例” $i_t$ 是两个独立的门；GRU 把它们**绑在一起**：保留 $1-u_t$、写入 $u_t$，两者之和恒为 1（多记新的就必须少留旧的）。少一个门、少一个状态变量、也不需要输出门，这就是 GRU 更简单、更快的原因。（这个“耦合”的说法是补充解读，课件只给了公式。）

!!! warning "易错点"
    - $(1-u_t)$ 乘的是 **$y_{t-1}$**，$u_t$ 乘的是 **$a_t$**，不要反过来。记法：$u$ = update = “更新成新内容的比例”。
    - GRU 的 $y_t$ 外面**没有** tanh，也没有输出门；LSTM 的 $y_t=o_t\cdot\tanh(s_t)$。

## GRU 前向传播例子 { #sec-2-gru-example }

### Slide 90 · GRU 的训练也分两步 { #s90 }

![L11 Slide 90](../assets/slides/L11/s090.jpg){ .slide loading=lazy }

**这一页在说什么**

- 接下来要计算 GRU 中的（权重相关的）值。
- 和神经网络一样，GRU 的训练有两步：**Step 1 输入前向传播 (Input Forward Propagation)**，**Step 2 误差反向传播 (Error Backward Propagation)**。
- 下面只讲 Step 1。
- GRU 的 Step 2 可以用现成的优化工具解决（就像神经网络那样）。

与 [Slide 26](#s26)（basic RNN）、[Slide 50](#s50)（LSTM）的说法完全相同。考试要会的是 Step 1 的手算。

### Slide 91 · GRU 例子：同一份两时刻数据 { #s91 }

![L11 Slide 91](../assets/slides/L11/s091.jpg){ .slide loading=lazy }

**这一页在说什么**

数据和 basic RNN（[Slide 27](#s27)）、LSTM（[Slide 51](#s51)）的例子**完全相同**：

| Time | $x_{t,1}$ | $x_{t,2}$ | $y$ |
|---|---|---|---|
| t=1 | 0.1 | 0.4 | 0.3 |
| t=2 | 0.7 | 0.9 | 0.5 |

要分别处理 t=1 和 t=2，这次用 GRU 来训练。用同一份数据，方便最后对比三个模型的输出。

### Slide 92 · GRU 例子：t=1 时的展开图 { #s92 }

![L11 Slide 92](../assets/slides/L11/s092.jpg){ .slide loading=lazy }

**这一页在说什么**

把展开图的通用时刻 t−1、t、t+1 具体化为 **0、1、2**（左上角 “When t = 1”）：

- **Timestamp = 0**：输入 $x_0$，输出 $y_0$。$y_0$ 被红色虚线圈出——它是 t=1 时要用到的“上一时刻输出”，即初始值 $y_0=0$。实际上并没有第 0 条记录，Timestamp 0 只是为了提供初始值。
- **Timestamp = 1**：中间的 GRU 被橙色虚线椭圆圈出，内部各节点的输出被标成具体的 $r_1$、$a_1$、$u_1$，输出 $y_1$。
- **Timestamp = 2**：输入 $x_2$，输出 $y_2$，下一轮再算。

注意：和 LSTM 的 [Slide 52](#s52) 相比，这里只需要 $y_0$，**没有 $s_0$**。

### Slide 93 · GRU 例子 t=1：重置门 r1 { #s93 }

![L11 Slide 93](../assets/slides/L11/s093.jpg){ .slide loading=lazy }

**这一页在说什么**

版面和 LSTM 例子类似：左上 4 个粉色框是 GRU 公式；右上数据表（红色箭头指 t=1）；其下只有一格 $y_0=0$；右侧绿框是 3 组参数：

| 门 | $W$ | $b$ | 激活函数 |
|---|---|---|---|
| 重置门 reset $r_t$ | $(0.7,\ 0.3,\ 0.4)$ | $b_r=0.4$ | $\sigma$ |
| 输入激活门 input activation $a_t$ | $(0.2,\ 0.3,\ 0.4)$ | $b_a=0.3$ | $\tanh$ |
| 更新门 update $u_t$ | $(0.4,\ 0.2,\ 0.1)$ | $b_u=0.5$ | $\sigma$ |

**手算**

$$
\begin{aligned}
r_1&=\sigma\left(W_r\cdot[x_1,y_0]+b_r\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.1+0.3\times0.4+0.4\times0+0.4)\\
&=\sigma(0.07+0.12+0+0.4)=\sigma(0.59)\\
&=\frac{1}{1+e^{-0.59}}=\frac{1}{1+0.5543}=\frac{1}{1.5543}\approx0.6434
\end{aligned}
$$

与课件一致 ✓（和 LSTM 的 $f_1$ 完全相同，因为参数相同）。

### Slide 94 · GRU 例子 t=1：输入激活门 a1 { #s94 }

![L11 Slide 94](../assets/slides/L11/s094.jpg){ .slide loading=lazy }

**这一页在说什么**：算 $a_1$。课件在向量里把第三个分量写成 “$0.6434\cdot0$”，即 $r_1\cdot y_0$，提醒我们重置门在这里起作用。

**手算**

$$
\begin{aligned}
a_1&=\tanh\left(W_a\cdot[x_1,\ r_1\cdot y_0]+b_a\right)
=\tanh\left(\begin{bmatrix}0.2\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0.6434\times0\end{bmatrix}+0.3\right)\\
&=\tanh(0.2\times0.1+0.3\times0.4+0.4\times0+0.3)\\
&=\tanh(0.02+0.12+0+0.3)=\tanh(0.44)\\
&=\frac{e^{0.88}-1}{e^{0.88}+1}=\frac{2.4109-1}{2.4109+1}=\frac{1.4109}{3.4109}\approx0.4136
\end{aligned}
$$

与课件一致 ✓。

**观察**：因为 $y_0=0$，$r_1\cdot y_0=0$，所以在 t=1 时重置门其实没有影响（不管 $r_1$ 是多少）。重置门要到 t=2 才真正起作用（[Slide 100](#s100)）。

### Slide 95 · GRU 例子 t=1：更新门 u1 { #s95 }

![L11 Slide 95](../assets/slides/L11/s095.jpg){ .slide loading=lazy }

**手算**

$$
\begin{aligned}
u_1&=\sigma\left(W_u\cdot[x_1,y_0]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.1\\0.4\\0\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.1+0.2\times0.4+0.1\times0+0.5)\\
&=\sigma(0.04+0.08+0+0.5)=\sigma(0.62)\\
&=\frac{1}{1+e^{-0.62}}=\frac{1}{1+0.5379}=\frac{1}{1.5379}\approx0.6502
\end{aligned}
$$

与课件一致 ✓。结果栏累积为 $r_1=0.6434$、$a_1=0.4136$、$u_1=0.6502$。

!!! warning "易错点"
    更新门的向量第三个分量用的是 **$y_0$ 本身**，没有乘 $r_1$。只有输入激活门 $a_t$ 才用 $r_t\cdot y_{t-1}$。

### Slide 96 · GRU 例子 t=1：最终输出 y1 { #s96 }

![L11 Slide 96](../assets/slides/L11/s096.jpg){ .slide loading=lazy }

**手算**

$$
\begin{aligned}
y_1&=(1-u_1)\cdot y_0+u_1\cdot a_1\\
&=(1-0.6502)\times0+0.6502\times0.4136\\
&=0+0.26892\approx0.2689
\end{aligned}
$$

!!! warning "课件数值核对：0.2690 还是 0.2689？"
    用页面上四舍五入后的 $u_1=0.6502$、$a_1=0.4136$ 相乘得 $0.268923\approx$ **0.2689**；课件写 **0.2690**，是因为它用了未舍入的值（$0.650219\times0.413644=0.268959\approx0.2690$）。末位差 0.0001 属于舍入误差。课件后面一直用 0.2690；即使你用 0.2689 继续算，最终 $y_2$ 仍是 0.5543。

**理解**：$y_0=0$，所以“保留旧预测”那一项为 0，$y_1$ 完全来自新内容：把候选值 $a_1=0.4136$ 取了 65.02%。

### Slides 97–98 · GRU 例子 t=1：误差，以及把 y1 传给下一时刻 { #s97 }
<span id="s98"></span>

![L11 Slide 97](../assets/slides/L11/s097.jpg){ .slide loading=lazy }

??? abstract "查看第 97–98 页原图（逐步展示）"
    ![L11 Slide 97](../assets/slides/L11/s097.jpg){ .slide loading=lazy }
    ![L11 Slide 98](../assets/slides/L11/s098.jpg){ .slide loading=lazy }

**这一页在说什么**

- **第 97 页**：

    $$
    \text{Error}=y_1-y=0.2690-0.3=-0.0310
    $$

    预测偏小 0.031。

- **第 98 页**：右边原本写 $y_0=0$ 的小格被替换成 **$y_1=0.2690$**——GRU 只把这一个数传给 t=2（对比 LSTM 的 [Slide 60](#s60) 要传 $y_1$ 和 $s_1$ 两个数）。

### Slide 99 · GRU 例子 t=2：重置门 r2 { #s99 }

![L11 Slide 99](../assets/slides/L11/s099.jpg){ .slide loading=lazy }

**这一页在说什么**：红色箭头指向 t=2，$x_2=(0.7,0.9)$，上一时刻输出 $y_1=0.2690$。结果栏重新累积，新增 $r_2=0.7803$。

**手算**

$$
\begin{aligned}
r_2&=\sigma\left(W_r\cdot[x_2,y_1]+b_r\right)
=\sigma\left(\begin{bmatrix}0.7\\0.3\\0.4\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2690\end{bmatrix}+0.4\right)\\
&=\sigma(0.7\times0.7+0.3\times0.9+0.4\times0.2690+0.4)\\
&=\sigma(0.49+0.27+0.1076+0.4)=\sigma(1.2676)\\
&=\frac{1}{1+e^{-1.2676}}=\frac{1}{1+0.2815}=\frac{1}{1.2815}\approx0.7803
\end{aligned}
$$

与课件一致 ✓。

### Slide 100 · GRU 例子 t=2：输入激活门 a2（重置门第一次真正起作用） { #s100 }

![L11 Slide 100](../assets/slides/L11/s100.jpg){ .slide loading=lazy }

**这一页在说什么**：课件在向量里把第三个分量写成 “$0.7803\cdot0.2690$”，下一行直接用了它的值 0.2099。

**手算**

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

!!! warning "课件数值核对：0.6606 还是 0.6607？"
    直接对 0.7940 求 tanh 得 0.660669，四舍五入是 **0.6607**；课件写 **0.6606**，是因为它内部的净输入是未舍入的 0.793951（$\tanh(0.793951)=0.660641$）。属于舍入误差。若用 0.6607 继续算，下面的 $y_2$ 会得到 0.5544 而不是 0.5543，两者都应视为正确，考试时写清楚中间值即可。

**重置门的效果**：如果没有重置（像 LSTM 那样直接用 $y_1$），第三个分量是 0.2690；现在乘上 $r_2=0.7803$ 后只剩 0.2099，相当于“只参考上一时刻预测的 78%”。

### Slide 101 · GRU 例子 t=2：更新门 u2 { #s101 }

![L11 Slide 101](../assets/slides/L11/s101.jpg){ .slide loading=lazy }

**手算**

$$
\begin{aligned}
u_2&=\sigma\left(W_u\cdot[x_2,y_1]+b_u\right)
=\sigma\left(\begin{bmatrix}0.4\\0.2\\0.1\end{bmatrix}\cdot\begin{bmatrix}0.7\\0.9\\0.2690\end{bmatrix}+0.5\right)\\
&=\sigma(0.4\times0.7+0.2\times0.9+0.1\times0.2690+0.5)\\
&=\sigma(0.28+0.18+0.0269+0.5)=\sigma(0.9869)\\
&=\frac{1}{1+e^{-0.9869}}=\frac{1}{1+0.3727}=\frac{1}{1.3727}\approx0.7285
\end{aligned}
$$

与课件一致 ✓。再次注意：第三个分量是 $y_1=0.2690$，**不乘** $r_2$。

### Slide 102 · GRU 例子 t=2：最终输出 y2 { #s102 }

![L11 Slide 102](../assets/slides/L11/s102.jpg){ .slide loading=lazy }

**手算**

$$
\begin{aligned}
y_2&=(1-u_2)\cdot y_1+u_2\cdot a_2\\
&=(1-0.7285)\times0.2690+0.7285\times0.6606\\
&=0.2715\times0.2690+0.48125\\
&=0.07303+0.48125=0.55428\approx0.5543
\end{aligned}
$$

与课件一致 ✓。

**理解**：$u_2=0.7285$，所以新预测由约 27% 的旧预测（0.2690）和约 73% 的新内容（0.6606）混合而成；结果 0.5543 确实介于 0.2690 和 0.6606 之间（凸组合的性质）。

### Slide 103 · GRU 例子 t=2：误差（GRU 例子完结） { #s103 }

![L11 Slide 103](../assets/slides/L11/s103.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
\text{Error}=y_2-y=0.5543-0.5=0.0543
$$

t=2 的预测略偏大。GRU 两个时刻的 Step 1 全部完成。

!!! example "GRU 例子全过程汇总表（第 91–103 页）"
    | t | 上一时刻 $y_{t-1}$ | $r_t$ | $r_t\cdot y_{t-1}$ | $a_t$ | $u_t$ | $y_t$ | 真实 $y$ | Error |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | $\sigma(0.59)=0.6434$ | 0 | $\tanh(0.44)=0.4136$ | $\sigma(0.62)=0.6502$ | 0.2690 | 0.3 | −0.0310 |
    | 2 | 0.2690 | $\sigma(1.2676)=0.7803$ | 0.2099 | $\tanh(0.7940)=0.6606$ | $\sigma(0.9869)=0.7285$ | 0.5543 | 0.5 | 0.0543 |

!!! example "同一份数据，三个模型的结果对比"
    | 模型 | $y_1$ | Error at t=1 | $y_2$ | Error at t=2 | 出处 |
    |---|---|---|---|---|---|
    | Basic RNN | 0.5299 | 0.2299 | 0.8791 | 0.3791 | [Slide 29](#s29)、[Slide 31](#s31) |
    | 传统 LSTM | 0.2107 | −0.0893 | 0.5393 | 0.0393 | [Slide 58](#s58)、[Slide 66](#s66) |
    | GRU | 0.2690 | −0.0310 | 0.5543 | 0.0543 | [Slide 96](#s96)、[Slide 102](#s102) |

    这些权重都是题目给定、未经训练的，误差大小只是演示用，不能拿来比较模型优劣。

!!! tip "考点：GRU 前向传播计算题（English 答题模板）"
    - *At t = 1: $r_1=\sigma(W_r\cdot[x_1,y_0]+b_r)=\sigma(0.59)=0.6434$.*
    - *$a_1=\tanh(W_a\cdot[x_1,r_1 y_0]+b_a)=\tanh(0.44)=0.4136$.*
    - *$u_1=\sigma(W_u\cdot[x_1,y_0]+b_u)=\sigma(0.62)=0.6502$.*
    - *$y_1=(1-u_1)y_0+u_1 a_1=0.2690$, Error $=y_1-y=-0.0310$.*
    - *$y_1$ is passed to timestamp 2 (GRU has no internal state variable).*


### ✍️ 练习 · 2026 课堂练习 Ex.7 Q1(b) · GRU 前向传播（t = 3, 4） { #EX26-30Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.7 Q1(b)（30 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 85](#s85)、[Slide 86](#s86)、[Slide 87](#s87)、[Slide 88](#s88)、[Slide 103](#s103)

历年同题：历年课堂练习 EX07 Q1(b)（2019，数据、权重和答案完全相同）。题目文字取自 2019 年同一练习；老师 2026 年只写了最终数值表，中间步骤取自 2019 年参考解答，两者数值一致。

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
    **思路**：GRU 的四个公式（[Slides 88–89](#s88)）：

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

    **最终答案（2026 老师板书，与 2019 参考解答相同）**：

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

<span class="src src-hwpast">历年作业 HW2 Q9</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 8](#s8)、[Slide 9](#s9)、[Slide 48](#s48)、[Slide 75](#s75)、[Slide 76](#s76)、[Slide 88](#s88)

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
    **思路**：(a)(b) 和课件 [Slides 50–67](#s50)、[Slides 90–103](#s90) 的例子完全同一套路，只是从 $y_0=0$（LSTM 还有 $s_0=0$）开始算。公式见上面两道 Ex.7 的解析。(c)(d) 是课件原话。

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

    （官方解答在 $a_1$、$a_2$ 的输入向量里把第三个分量印成了 "0.6704·0"、"0.6797·0.2192"、"0.1490"，是旧版本留下的笔误；按本题的 $r_1=0.6154$、$r_2=0.6262$ 计算，$r_2\cdot y_1=0.1373$，正好得到官方的 0.5337 和 0.4882，最终数值不受影响。）

    **(b)(ii)** error at t = 1：$0.2192-0.2=0.0192$；error at t = 2：$0.3837-0.4=-0.0163$。

    **(c) 官方答案**（课件 [Slide 75](#s75)、[Slide 76](#s76) 原话）：

    - The advantages of the GRU model:
        1. The training time is shorter.
        2. It requires fewer data points to capture the properties of the data.
    - The disadvantages of the GRU model:
        1. It has a lower power of capturing the properties in the data. Thus, the result generated by GRU is usually less accurate than the traditional LSTM model.
        2. It could not "remember" or "memorize" longer sequences compared with the traditional LSTM model.

    原因：GRU 结构更简单（4 个组件、没有内部状态 $s_t$，LSTM 有 6 个组件），参数少，所以训练快、需要的数据少；但表达能力弱，准确度和记忆长度不如 LSTM。

    **(d) 官方答案**（课件 [Slide 8](#s8)、[Slide 9](#s9)）：The neural network has an assumption that records in the training set are "independent". In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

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

### Slide 104 · GRU 也可以多层、多单元 { #s104 }

![L11 Slide 104](../assets/slides/L11/s104.jpg){ .slide loading=lazy }

“和神经网络一样，GRU 也可以有多层，并且每层有多个记忆单元。”与 [Slide 68](#s68) 对 LSTM / basic RNN 的说法完全相同，只是主语换成 GRU。后面第 105–108 页的图与第 69–72 页一模一样。

### Slides 105–107 · 多层 GRU：从一个记忆单元到两层 { #s105 }
<span id="s106"></span><span id="s107"></span>

![L11 Slide 107](../assets/slides/L11/s107.jpg){ .slide loading=lazy }

??? abstract "查看第 105–107 页原图（逐步展示）"
    ![L11 Slide 105](../assets/slides/L11/s105.jpg){ .slide loading=lazy }
    ![L11 Slide 106](../assets/slides/L11/s106.jpg){ .slide loading=lazy }
    ![L11 Slide 107](../assets/slides/L11/s107.jpg){ .slide loading=lazy }

与 [Slides 69–71](#s69) 相同（详细解读见那里）：

- **第 105 页**：带环的 RNN 方框 = 一个 Memory Unit（这里指一个 GRU 单元）。
- **第 106 页**：两个单元串联 → 2 层，每层 1 个单元。
- **第 107 页**：第一层 2 个单元（都接收 $x_1$、$x_2$），第二层 1 个单元输出 $y$。

### Slide 108 · 多层 GRU 的完整结构 { #s108 }

![L11 Slide 108](../assets/slides/L11/s108.jpg){ .slide loading=lazy }

与 [Slide 72](#s72) 相同：输入层 5 个输入 $x_1$–$x_5$，隐藏层 5 个记忆单元，输出层 4 个记忆单元输出 $y_1$–$y_4$；这里每个圆圈是一个 GRU 单元。这是整份课件的最后一页。

## 本章知识点速查 { #summary }

### 1. 本章主线

| 课件页 | 内容 | 一句话 |
|---|---|---|
| 1–9 | 为什么需要 RNN | 普通神经网络假设记录相互**独立**（逐条训练、互不影响）；当前记录与之前的记录**相关**（dependent）时，用 RNN 捕捉这种依赖 |
| 10–14 | RNN = 带环的神经网络 | 输入向量 $x_t$ → RNN → 输出 $y_t$，输出/状态绕回到下一时刻 |
| 15–17 | 展开表示 | Timestamp 1, 2, …, t 依次处理；时刻之间传递**内部状态变量** $s_t$ |
| 18 | 局限 | 可能“记住”太多过去的事件/值；结构复杂，训练更耗时 |
| 19–31 | Basic RNN | 只有一个激活函数（tanh 或 ReLU）；例子 |
| 32–67 | 传统 LSTM | 6 个组件；例子 |
| 68–72 | 多层 RNN/LSTM | 多层、每层多个记忆单元 |
| 73–103 | GRU | LSTM 的简化变体，4 个组件；例子 |
| 104–108 | 多层 GRU | 同上 |

### 2. 激活函数

| 函数 | 公式 | 值域 | 在本章的用途 |
|---|---|---|---|
| Sigmoid $\sigma$ | $\sigma(z)=\dfrac{1}{1+e^{-z}}$ | $(0,1)$ | 各种“门”（比例）：$f_t,i_t,o_t,r_t,u_t$ |
| tanh | $\tanh(z)=\dfrac{e^{2z}-1}{e^{2z}+1}$ | $(-1,1)$ | basic RNN 的 $s_t$；LSTM/GRU 的候选内容 $a_t$；LSTM 输出前压缩 $s_t$ |
| ReLU（[Slide 20](#s20) 提及） | $\max(0,z)$（补充：课件只提名字） | $[0,\infty)$ | basic RNN 的另一种可选激活函数 |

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
| 本例参数个数（补充） | 4 | 16 | 12 |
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
6. 保留 4 位小数；末位 ±0.0001 的差异来自舍入（本章课件的 $y_1=0.2107$、GRU 的 $y_1=0.2690$、$a_2=0.6606$ 都是用未舍入中间值得到的）。

Step 2（误差反向传播、更新权重）课件说交给现成优化工具，不要求手算。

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
- 名称小坑：[Slide 37](#s37) 把 internal state component 的门标成 “Input state gate”，[Slide 45](#s45) 写作 “Internal state gate”，[Slide 47](#s47)/[Slide 48](#s48) 又写 “Output state gate”“Final Output state gate”——都分别指同一个组件，答题时用 internal state gate / output gate / final output gate 即可。

### 9. 与其他章节的联系

- [L10 神经网络](L10-neural-network.md)：RNN 是“带环的神经网络”，前向传播 / 反向传播两步训练、输入层-隐藏层-输出层结构都直接沿用 L10；σ 激活函数、加权求和也来自 L10。
- [L09 SVM](L09-svm.md)：与 SVM、神经网络一起属于 [Slide 2](#s2) 列出的“其他分类模型 (Other Classification Models)”，都是在 [L08 分类](L08-classification.md) 的框架下根据输入属性预测目标属性。
- 补充：RNN 处理的是**按时间先后排列、前后相关**的记录，这与后面 [L13 数据流](L13-data-stream.md) 关注的“持续到达的数据”在“有先后顺序”这一点上相通，但两章的方法完全不同。
