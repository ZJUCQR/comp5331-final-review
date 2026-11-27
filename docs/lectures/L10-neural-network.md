# L10 · 神经网络 (Neural Network)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 10 · `10-neuralNetwork.ppt` · 共 40 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q3(a) · 单个神经元 + sigmoid：逐条训练 5 个样本后的 w1、w2、b](../papers/final-2019.md#q3a)；[历年 Final 2020 Q6(a) · 标签 Yes/No → 1/−1](../papers/final-2020.md#q6a)；[历年 Final 2020 Q6(c) · tanh 单神经元依次训练 6 个实例（α=0.5，初值 0.1）](../papers/final-2020.md#q6c)；[历年 Final 2022 Q3(a) · 为什么需要 RNN：普通神经网络的“记录独立”假设](../papers/final-2022.md#q3a)；[历年 Final 2022 Q4 · GRU 前向传播 t=3（r3, a3, u3, y3）与误差](../papers/final-2022.md#q4)；[历年 Final 2022 Q7(e) · 一层 GCN 更新节点 a、e 的嵌入，新距离 0.004764](../papers/final-2022.md#q7e)
    - **本章作业 / 课堂练习（2 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.6 Q1 · 单个神经元学习 AND（阈值函数，α = 0.5）](#EX26-28Oct-1)；[2026 HW2 Q5(c) · 单个神经元训练（阈值函数，α = 0.6）](#HW26-2-Q5c)

## 本章导学 { #intro }

**这一章解决什么问题？** 神经网络 (neural network) 是本课程"其他分类模型 (Other Classification Models)"里的第二个模型。第一个是 [L09 支持向量机 SVM](L09-svm.md)，第三个是 [L11 循环神经网络 RNN](L11-rnn.md)。它要解决的仍然是**分类 (classification)**：给一张带标签的训练表，每一行有若干输入属性 $x_1,x_2,\dots$ 和一个目标属性（期望输出 $d$），我们要学出一个模型，以后来了新的输入，就能算出输出 $y$。

神经网络的做法分三步：

1. 把许多很简单的**神经元 (neuron)** 连成网络。
2. 每个神经元先算一个加权和 $\text{net}=w_1x_1+w_2x_2+b$，再把 net 送进**激活函数 (activation function)** 得到输出 $y$。
3. **学习 (learning)** 就是拿输出 $y$ 和期望输出 $d$ 比较，根据误差 $d-y$ 反复修改**权重 (weight)** $w_i$ 和**偏置 (bias)** $b$。

**在数据挖掘里的位置**

- 和 [L08](L08-classification.md) 的决策树、朴素贝叶斯一样，神经网络属于监督学习 (supervised learning) 的分类器：训练数据必须带标签。
- 和 [L09 SVM](L09-svm.md) 关系很近。单个神经元的判定边界 $w_1x_1+w_2x_2+b=0$ 是一条直线（高维时是超平面），线性 SVM 的边界也是这个形式。两者的区别在于怎么求 $w_1,w_2,b$：SVM 解一个二次规划，神经元则对数据逐个做迭代更新。
- 后面几章都用到本章内容。[L11 RNN](L11-rnn.md) 的 LSTM/GRU 公式里到处是 sigmoid 和 tanh；[L17 GNN](L17-gnn.md) 的 GCN 层也用 sigmoid 做激活函数。

**学习路线（按课件页码）**

| 小节 | 课件页 | 核心内容 |
|---|---|---|
| 概念与优点 | 1–5 | 定义、各种别名、受大脑启发；neuron（也叫 unit/cell/node）和 weight；优点是并行处理与容错 |
| 单个神经元的结构 | 6–10 | 以 OR 函数为例。神经元 = Front（算 $\text{net}=w_1x_1+w_2x_2+b$）+ Back（激活函数） |
| 五种激活函数 | 11–16 | 阈值（阶跃）函数、线性函数、ReLU、Sigmoid、tanh：公式、图像、值域 |
| 单个神经元的学习 | 17–27 | 学习规则 $w_i\leftarrow w_i+\alpha(d-y)x_i$、$b\leftarrow b+\alpha(d-y)$；用 $\alpha=0.8$、Sigmoid 训练 OR，逐个数据点手算；epoch；停止条件 |
| 局限 | 28 | 单个神经元只能解决线性可分 (linearly separable) 问题：AND、OR 可以，XOR 不行 |
| 多层感知机 MLP | 29–35 | 输入层、隐藏层、输出层（课件里隐藏层用 ReLU，输出层用 Sigmoid）；能解决非线性可分问题；通用逼近器；深度网络与深度学习 |
| MLP 的训练 | 36–40 | Step 1 前向传播 (Input Forward Propagation) 和 Step 2 误差反向传播 (Error Backward Propagation) 在多个节点上的执行顺序 |

**需要的前置知识（第一次用到时就地补课）**

| 前置知识 | 在哪里补 |
|---|---|
| 分类问题、训练集、目标属性 | [Slide 2](#s2) |
| 布尔函数 AND / OR / XOR 与真值表 | [Slides 6–7](#s6) |
| 加权和、向量点积 | [Slide 9](#s9) |
| 分段函数 | [Slide 12](#s12) |
| 指数函数 $e^x$、欧拉数 $e$、计算器用法 | [Slide 15](#s15) |
| 双曲正切 | [Slide 16](#s16) |
| 迭代赋值 "←"、学习率；导数、链式法则、梯度下降（只在补充内容里用到） | [Slide 18](#s18) |
| 直线方程与线性可分 | [Slide 28](#s28) |
| 分类 vs 回归 (regression) | [Slide 35](#s35) |

**考试重要程度：高。** 在本站整理的考试和作业资料里，"单个神经元的训练手算"反复出现：

| 来源 | 激活函数 | 学习率 $\alpha$ | 初值 $w_1,w_2,b$ | 实例个数 |
|---|---|---|---|---|
| [2019 Final](../papers/final-2019.md) Q3(a) | Sigmoid | 0.5 | 都是 0.1 | 5 |
| [2020 Final](../papers/final-2020.md) Q6(c) | tanh（标签映射成 1/−1） | 0.5 | 都是 0.1 | 6 |
| 2026 HW2 Q5(c) | 阈值函数 | 0.6 | 都是 0.3 | 5 |
| 历年课堂练习 EX06 | 阈值函数（学 AND） | 0.5 | 都是 0.1 | 5 |

这类题的形式几乎固定，依次是：

1. 把表里的 Yes/No 映射成 1/0（或 1/−1）。
2. 给定激活函数、学习率和初值。
3. 按给定顺序逐个实例更新。
4. 写出每个实例处理完后的 $w_1,w_2,b$（保留 4 位小数）。

课件第 20–25 页的 OR 例子就是标准模板，一定要会自己从头算一遍。另外，[2020 Final](../papers/final-2020.md) Q6(d) 和 [2022 Final](../papers/final-2022.md) Q3(a) 都问过"传统神经网络相对 RNN 的主要缺点"，答案在 [L11](L11-rnn.md) 里，要点是传统神经网络假设训练记录相互独立 (independent)。MLP 部分（29–40 页）以概念为主：定义、优点、前向和反向的顺序。

!!! warning "易错点：本课程的学习规则是简化版"
    课件第 18 页的更新式 $w_i\leftarrow w_i+\alpha(d-y)x_i$ **没有乘激活函数的导数**。不管用 Sigmoid、tanh 还是阈值函数，都直接套这条式子，2019 Final 的参考解答也是这样算的。教科书里标准的梯度下降（多一个 $y(1-y)$ 之类的因子）是另一回事，考试**按课件公式**算，详见 [Slide 18](#s18) 的补充说明。

## 神经网络的概念与优点 { #sec-1-nn-concepts }

### Slide 1 · 标题页：Other Classification Models: Neural Network { #s1 }

![L10 Slide 1](../assets/slides/L10/s001.jpg){ .slide loading=lazy }

标题页。本章主题是"其他分类模型：神经网络 (Neural Network)"，由 Raymond Wong 准备并讲授。课件注明部分内容借用自 LW Chan 的讲义。

### Slide 2 · 其他分类模型：SVM、神经网络、RNN { #s2 }

![L10 Slide 2](../assets/slides/L10/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

页面列出了"其他分类模型 (Other Classification Models)"这一部分的三个模型：

1. Support Vector Machine (SVM)：支持向量机，上一章 [L09](L09-svm.md) 已讲完；
2. **Neural Network：神经网络。**图中用黄色虚线椭圆圈出，表示这就是本章内容；
3. Recurrent Neural Network：循环神经网络，下一章 [L11](L11-rnn.md) 讲。

**为什么叫"其他"分类模型**：[L08](L08-classification.md) 已经讲过决策树、朴素贝叶斯、贝叶斯信念网络等经典分类器，这里接着介绍另外几种。

!!! note "前置知识：分类 (classification) 是什么"
    - **训练集 (training set)**：一张表，每行是一条记录 (record / tuple)。表里有若干**输入属性 (input attributes)** $x_1,x_2,\dots$，和一个**目标属性 (target attribute)**，也叫类标签 (class label)。
    - **分类**：用训练集学出一个模型 $y=f(x_1,x_2,\dots)$，以后给一条只有输入、没有标签的新记录，用模型预测它的标签。
    - 神经网络只会处理**数字**。所以像 Yes/No 这样的类别标签必须先映射成数字：用 Sigmoid 或阈值函数时映射成 1/0，用 tanh 时映射成 1/−1。考试第一小问常常就是 "Rewrite the table such that values Yes and No are mapped to 1 and 0"。

### Slide 3 · 神经网络的定义与别名 { #s3 }

![L10 Slide 3](../assets/slides/L10/s003.jpg){ .slide loading=lazy }

**这一页在说什么**

- **定义**：神经网络是"由大量**简单**且**高度互连**的处理单元 (processing elements) 构成的计算系统"。
- **其他叫法 (Other terminologies)**，都指同一类东西：
    - **Connectionist Models（联结主义模型）**：强调知识存放在单元之间的"连接 (connection)"上；
    - **Parallel Distributed Processing models, PDP（并行分布式处理模型）**：强调计算是并行的，知识也分布式地存放在大量连接中；
    - **Artificial Neural Networks, ANN（人工神经网络）**：加 "artificial" 是为了和生物大脑里真实的神经网络区分；
    - **Computational Neural Networks（计算神经网络）**；
    - **Neurocomputers（神经计算机）**。

**为什么要记这些名字**：读论文或者考卷上看到 ANN、PDP、connectionist model 时，要知道说的都是神经网络。

!!! tip "考点"
    简答题可能问 "What is a neural network?"。标准答法：

    *A neural network is a computing system made up of simple and highly interconnected processing elements (called neurons).*

### Slide 4 · 受大脑启发：神经元与突触权重 { #s4 }

![L10 Slide 4](../assets/slides/L10/s004.jpg){ .slide loading=lazy }

**这一页在说什么**（三个要点，蓝色粗体是关键词）

1. 神经网络的思路**受大脑处理信息的方式启发**，和传统计算机处理信息的方式完全不同。
2. 信息处理发生在**大量相同而简单**的处理单元上，这些单元叫 **neurons（神经元）**，也叫 **units（单元）**、**cells（细胞）** 或 **nodes（节点）**。
3. 神经元之间连接的强度叫**突触权重 (synaptic weights)**，**知识就存放在权重里**。

**直观理解**

- 传统计算机（补充）：程序员把规则写成指令，CPU 一条一条执行，知识就是"程序 + 数据"。
- 神经网络：没有人写规则。每个神经元只做很简单的运算（加权求和 + 激活），"会做什么"完全由**权重的取值**决定。所以"训练/学习"一个神经网络，就等于**把权重调到合适的值**。后面第 18 页的学习规则就是调权重的具体办法。

!!! tip "考点"
    *Information processing occurs at many identical and simple processing elements called neurons (units, cells or nodes). Interneuron connection strengths known as synaptic weights are used to store the knowledge.*

    关键词：neuron 的四个别名、knowledge is stored in the weights。


!!! quote "2026 课上老师补充（23 Oct）"
    **神经网络的灵感来自大脑**

    老师画了一个人头，里面用红色画出大脑：大脑里有许多红色小圆圈（标注 "cell / neuron"，神经元），圆圈之间用线连接；连线上有绿色小点，标注 "amount of chemical (weight)"（化学物质的量，即**权重**）。

    **小白解读**：把图翻译成神经网络的语言：

    | 大脑 | 神经网络 |
    |---|---|
    | 神经元 (neuron / cell) | 节点 (node) |
    | 神经元之间的连接 | 边 |
    | 连接处化学物质的多少 | 权重 (weight) |

    化学物质多，信号就传得强；少，信号就弱。神经网络"学习"就是不断调整这些权重，对应课件 [Slide 4](#s4) 的 "synaptic weights are used to store the knowledge"：知识就存在权重里。

### Slide 5 · 神经网络的优点：并行处理、容错 { #s5 }

![L10 Slide 5](../assets/slides/L10/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：神经网络的两个优点。

1. **Parallel Processing（并行处理）**：每个神经元独立工作 (each neuron operates individually)。同一层的很多神经元可以同时计算，互不等待。
2. **Fault tolerance（容错性）**：如果少数神经元坏了 (break down)，整个系统仍然能工作，只是性能略有下降 (slight degradation in performance)。

**为什么会这样**：知识是**分布式**地存放在大量权重里的（见上一页），没有哪一个神经元是不可替代的。坏掉几个，相当于丢了一小部分信息，整体输出只会略微变差，不会全盘崩溃。传统程序则不同，改坏一条关键指令就可能整个出错。

!!! tip "考点"
    "List two advantages of neural network" 的标准答法：

    - *Parallel processing – each neuron operates individually.*
    - *Fault tolerance – if a small number of neurons break down, the whole system is still able to operate with slight degradation in performance.*

## 单个神经元：结构与 net 值 { #sec-1-single-neuron }

### Slides 6–7 · 用神经网络实现 OR 函数：从"黑盒"到单个神经元 { #s6 }
<span id="s7"></span>

![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L10 Slide 6](../assets/slides/L10/s006.jpg){ .slide loading=lazy }
    ![L10 Slide 7](../assets/slides/L10/s007.jpg){ .slide loading=lazy }

**这两页在说什么**

右上角是一张真值表，标注 "OR Function"：

| $x_1$ | $x_2$ | $y$ |
|---|---|---|
| 0 | 0 | 0 |
| 0 | 1 | 1 |
| 1 | 0 | 1 |
| 1 | 1 | 1 |

即只要 $x_1$、$x_2$ 中有一个是 1，输出就是 1；两个都是 0 时输出 0。

- **第 6 页**：左边有两个输入 (input) $x_1,x_2$，箭头进入一个黄色方框 "Neuron Network"，方框输出 (output) $y$。这时还把神经网络当成**黑盒**：我们只关心它能不能把每一行的 $(x_1,x_2)$ 变成表中对应的 $y$。
- **第 7 页**：黄色方框换成了一个橙色圆圈 "Neuron"，意思是对 OR 这么简单的函数，**一个神经元就够了**。整章前半部分（到第 27 页）都在研究这一个神经元：它的内部结构是什么，怎么学会 OR。

（课件标题写的是 "Neuron Network"，和 "Neural Network" 是同一个意思。）

!!! note "前置知识：布尔函数与真值表（AND / OR / XOR）"
    输入和输出都只取 0 或 1 的函数叫布尔函数，把所有输入组合和对应输出列成表，就是**真值表**。本章会用到三个：

    | $x_1$ | $x_2$ | AND | OR | XOR |
    |---|---|---|---|---|
    | 0 | 0 | 0 | 0 | 0 |
    | 0 | 1 | 0 | 1 | 1 |
    | 1 | 0 | 0 | 1 | 1 |
    | 1 | 1 | 1 | 1 | 0 |

    - AND（与）：两个都是 1 才输出 1；
    - OR（或）：至少一个是 1 就输出 1；
    - XOR（异或）：两个**不同**时输出 1。XOR 会在 [Slide 28](#s28) 出现，它是单个神经元学不会的经典例子。

    把真值表看成一张"训练集"：$(x_1,x_2)$ 是输入属性，最后一列是目标属性。于是"让神经元学会 OR"就是一个只有 4 条记录的分类问题。

### Slide 8 · 把神经元拆成 Front 和 Back 两部分 { #s8 }

![L10 Slide 8](../assets/slides/L10/s008.jpg){ .slide loading=lazy }

**这一页在说什么**

把第 7 页的圆形神经元拆开，画成两个粉色椭圆：

- **Front（前半部分）**：接收输入 $x_1,x_2$，算出一个中间数，叫 **net**。
- 中间的小箭头标着 "net"：Front 把 net 交给 Back。
- **Back（后半部分）**：接收 net，算出最终输出 $y$。

**为什么要拆**：一个神经元其实做了两件不同的事。第 9 页讲 Front 怎么算 net（加权求和），第 10 页讲 Back 怎么由 net 得到 $y$（激活函数）。记住这个分工：

$$
(x_1,x_2)\ \xrightarrow{\text{Front}}\ \text{net}\ \xrightarrow{\text{Back}}\ y
$$

### Slide 9 · Front：加权和 net = w1x1 + w2x2 + b { #s9 }

![L10 Slide 9](../assets/slides/L10/s009.jpg){ .slide loading=lazy }

**这一页在说什么**

黄色虚线圆圈圈住了"输入 + Front"，表示这一页讲 Front 部分。

- 两条输入箭头上各写了一个 **weight（权重）**：$x_1$ 的箭头上是 $w_1$，$x_2$ 的箭头上是 $w_2$。左下的标注框写着 "Weight"。
- Front 的标注框给出公式：

$$
\text{net}=w_1x_1+w_2x_2+b
$$

其中 $b$ 叫 **bias（偏置）**，是神经元自带的一个常数项。$w_1,w_2,b$ 就是这个神经元要**学习的变量（参数）**。

**每个符号的含义**

- $w_i$：第 $i$ 个输入的重要程度。$w_i$ 大且为正，说明 $x_i$ 越大越推动输出变大；$w_i$ 为负，说明 $x_i$ 越大越把输出往下拉。
- $b$：不看输入时的"基础值"，它决定神经元多容易被激活。也可以把 $b$ 看成一个"永远等于 1 的输入 $x_0=1$"的权重：$\text{net}=w_0\cdot 1+w_1x_1+w_2x_2$，其中 $w_0=b$。这个看法在第 18 页解释"为什么 $b$ 的更新式里没有 $x$"时很有用。

!!! note "前置知识：加权和与向量点积"
    把输入写成向量 $\mathbf{x}=(x_1,x_2)$，权重写成 $\mathbf{w}=(w_1,w_2)$，**点积 (dot product)** 是对应分量相乘再相加：$\mathbf{w}\cdot\mathbf{x}=w_1x_1+w_2x_2$。所以

    $$
    \text{net}=\mathbf{w}\cdot\mathbf{x}+b=\sum_{i=1}^{n}w_ix_i+b
    $$

    输入有 $n$ 个时，就把 $n$ 项乘积都加起来再加 $b$。

!!! example "手算演示：初值 w1 = w2 = b = 1 时 4 个输入的 net"
    （这组初值就是第 20 页例子开始时用的。）

    | $(x_1,x_2)$ | 计算 | net |
    |---|---|---|
    | (0, 0) | $1\times0+1\times0+1$ | 1 |
    | (0, 1) | $1\times0+1\times1+1$ | 2 |
    | (1, 0) | $1\times1+1\times0+1$ | 2 |
    | (1, 1) | $1\times1+1\times1+1$ | 3 |

    注意输入 (0,0) 时 net 就等于 $b$，这时只有偏置起作用。

### Slide 10 · Back：激活函数 (Activation Function) { #s10 }

![L10 Slide 10](../assets/slides/L10/s010.jpg){ .slide loading=lazy }

**这一页在说什么**

黄色虚线圆圈这次圈住了"net → Back → 输出 y"，表示讲的是 Back 部分。下方蓝色框写着：

- **Activation function（激活函数）**：Back 用激活函数把 net 变成 $y$，即 $y=f(\text{net})$。它可以是：
    - **Linear function（线性函数）**：$y=\text{net}$，或者 $y=a\cdot\text{net}$（$a$ 是一个常数斜率）；
    - **Non-linear function（非线性函数）**：下一页列出具体几种。

**为什么需要激活函数，而且常用非线性的？**

1. **把输出变成想要的形式**：OR 的输出只能是 0 或 1，但 net 可以是任意实数（上页算出来是 1、2、3）。激活函数可以把 net "压"到 0～1 之间（Sigmoid），或者直接变成 0/1（阈值函数）。
2. **（补充）让多层网络比单层更强**：如果每层都只用线性函数，多层叠起来还是线性的。例如两层线性神经元：

$$
y=w_2(w_1x+b_1)+b_2=(w_2w_1)\,x+(w_2b_1+b_2)
$$

这仍然是"一个权重乘 $x$ 再加一个常数"，和单个线性神经元的能力完全一样。必须在中间加入非线性函数（比如 ReLU），多层网络才能表示更复杂的函数，这正是第 28–33 页的主题。

## 激活函数 { #sec-1-activation-functions }

### Slide 11 · 激活函数一览 { #s11 }

![L10 Slide 11](../assets/slides/L10/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：列出课程中会用到的 5 种激活函数，第 12–16 页逐个讲：

1. Threshold function / Step Function / Hard Limiter（阈值函数 / 阶跃函数 / 硬限幅器，三个名字指同一个函数）
2. Linear Function（线性函数，也叫 Identity Function 恒等函数）
3. Rectifier Function / Rectified Linear Unit（整流函数 / 整流线性单元，ReLU）
4. Sigmoid Function（S 型函数）
5. tanh Function（双曲正切函数）

!!! warning "课件小瑕疵"
    这一页的大标题写的是 "Non-linear functions"，但第 2 项 Linear Function 本身是**线性**的，不属于非线性函数。合理的理解是：这一页列的是"常用激活函数"，第 10 页说过激活函数可以是线性的，也可以是非线性的。考试如果问 "Which of the following is a non-linear activation function"，线性/恒等函数**不算**。

**五种激活函数对比（先看总表，后面逐页细讲）**

| 激活函数 | 公式 | 输出范围 | net = 0 时 $y$ | 课程里在哪用 |
|---|---|---|---|---|
| 阈值 / 阶跃 | $y=1$（若 $\text{net}\ge 0$），否则 $y=0$ | 只有 0 或 1 | 1 | 课堂练习 EX06、2026 HW2 |
| 线性 / 恒等 | $y=\text{net}$（变体 $y=a\cdot\text{net}$） | $(-\infty,+\infty)$ | 0 | — |
| ReLU | $y=\max(0,\text{net})$ | $[0,+\infty)$ | 0 | MLP 隐藏层（第 30–32 页） |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | 0.5 | OR 例子（第 17–25 页）、MLP 输出层、2019 Final |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | 0 | 2020 Final |

**在几个 net 值上的取值（本站计算，保留 4 位小数）**

| net | −2 | −1 | 0 | 1 | 2 |
|---|---|---|---|---|---|
| 阈值 | 0 | 0 | 1 | 1 | 1 |
| 线性 | −2 | −1 | 0 | 1 | 2 |
| ReLU | 0 | 0 | 0 | 1 | 2 |
| Sigmoid | 0.1192 | 0.2689 | 0.5000 | 0.7311 | 0.8808 |
| tanh | −0.9640 | −0.7616 | 0.0000 | 0.7616 | 0.9640 |

### Slide 12 · 阈值函数 / 阶跃函数 / 硬限幅器 { #s12 }

![L10 Slide 12](../assets/slides/L10/s012.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
y=\begin{cases}1 & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

（课件图片里第一行 "if net 0" 中间的 $\ge$ 符号没有显示出来，这是字体渲染丢失。第二行是 "net < 0"，两行必须互补，所以第一行是 $\text{net}\ge 0$。）

**图像**：横轴 net，纵轴 $y$。$\text{net}<0$ 时是贴在横轴上的水平线 $y=0$；到 $\text{net}=0$ 时竖直跳到 1；之后一直是水平线 $y=1$。形状像一级台阶，所以叫阶跃函数 (step function)。它把输出硬性限制在 0 或 1，所以也叫硬限幅器 (hard limiter)。

!!! note "前置知识：分段函数"
    大括号写法表示"按条件选公式"：先判断 net 满足哪一行的条件，就用那一行的值。比如 $\text{net}=-0.3$ 满足 $\text{net}<0$，所以 $y=0$。

!!! example "手算演示"
    | net | 满足的条件 | $y$ |
    |---|---|---|
    | −2.5 | $\text{net}<0$ | 0 |
    | −0.0001 | $\text{net}<0$ | 0 |
    | 0 | $\text{net}\ge 0$ | **1** |
    | 0.3 | $\text{net}\ge 0$ | 1 |

**特点**：输出直接就是类标签 0/1，很适合二分类。它相当于"net 过了 0 这条线就开火 (fire)"，最早的感知机 (perceptron) 就用这个函数（补充）。

!!! warning "易错点：net 恰好等于 0"
    $\text{net}=0$ 时输出 **1**，不是 0。做 EX06、2026 HW2 这类阈值函数的训练题时，经常会出现 net 恰好为 0 的情况，判错一次，后面所有权重都会跟着错。

### Slide 13 · 线性函数（恒等函数） { #s13 }

![L10 Slide 13](../assets/slides/L10/s013.jpg){ .slide loading=lazy }

**这一页在说什么**

- 图像是一条**过原点、斜率为 1 的直线**，即 $y=\text{net}$。图中用虚线标出了点 $(a,a)$：横坐标取 $a$ 时纵坐标也是 $a$，说明输出**原样等于**输入，所以叫恒等函数 (identity function)。
- 右边的标注框：**Some variants: linear functions with different slopes**。它的变体是斜率不同的直线，也就是第 10 页说的 $y=a\cdot\text{net}$。

!!! warning "易错点：两个 a 意思不同"
    第 10 页 $y=a\cdot\text{net}$ 里的 $a$ 是**斜率**；这一页图上的 $a$ 只是坐标轴上随便取的一个**位置**，用来说明 $y=\text{net}$。不要混淆。

**特点**：输出范围是全体实数，不会被压缩。单独使用时，神经元整体就是一个线性模型 $y=w_1x_1+w_2x_2+b$。补充：实际中常用在回归 (regression) 问题的输出层，因为回归的输出本来就可以是任意实数。

### Slide 14 · ReLU：整流线性单元 { #s14 }

![L10 Slide 14](../assets/slides/L10/s014.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
y=\begin{cases}\text{net} & \text{if } \text{net}\ge 0\\ 0 & \text{if } \text{net}<0\end{cases}
$$

它等价于更简洁的写法 $y=\max(0,\text{net})$。

（同样，图片里第一行的 $\ge$ 符号没有显示出来。）

**图像**：$\text{net}<0$ 时是贴着横轴的水平线 ($y=0$)；$\text{net}\ge 0$ 时是斜率 1 的直线，虚线标出点 $(a,a)$，表示这部分和恒等函数一样。整条线在原点处"折"了一下。

!!! example "手算演示"
    $\operatorname{ReLU}(-3)=\max(0,-3)=0$，$\operatorname{ReLU}(0)=0$，$\operatorname{ReLU}(2.5)=2.5$。

**为什么用它**：

- 它是**非线性**的（有一个折点），所以能让多层网络表达复杂函数（见第 10 页补充）；
- 计算极其简单，只要比较一下大小。
- 补充：正半轴上导数恒为 1，不像 Sigmoid 那样在两端"饱和"（导数趋于 0），所以深层网络更容易训练。

课件在第 30–32 页的 MLP 里，**隐藏层**用的就是 ReLU（"Rectifier function"）。

### Slide 15 · Sigmoid 函数 { #s15 }

![L10 Slide 15](../assets/slides/L10/s015.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
y=\frac{1}{1+e^{-\text{net}}}
$$

标注框写着："$e$ is Euler's number (which is equal to 2.718)"，即 $e$ 是欧拉数，约等于 2.718。

**图像**：一条 S 形曲线。左边贴近 $y=0$，右边贴近 $y=1$（图中在 $y=1$ 处画了一条虚线，表示渐近线），中间平滑上升，在 $\text{net}=0$ 处穿过纵轴，高度是 0.5。

!!! note "前置知识：指数函数 e^x 与欧拉数 e"
    - $e\approx 2.71828$ 是一个数学常数（课件写 2.718）。$e^x$ 表示 $e$ 的 $x$ 次方。
    - 几条必须知道的性质：
        - $e^0=1$；
        - $e^{-x}=\dfrac{1}{e^x}$；
        - $e^x$ 永远大于 0；
        - $x$ 越大，$e^x$ 越大：$x\to+\infty$ 时 $e^x\to+\infty$，$x\to-\infty$ 时 $e^x\to 0$。
    - **计算器用法**：按 `e^x`（很多计算器是 `SHIFT` + `ln`），输入 $-\text{net}$，得到 $e^{-\text{net}}$，加 1，再取倒数。
    - 例：$\text{net}=1$ 时，$e^{-1}=0.367879$，$1+0.367879=1.367879$，$y=1/1.367879=0.731059\approx 0.7311$。

**推导它的性质（为什么是 S 形、为什么在 0～1 之间）**

- $\text{net}\to+\infty$：$e^{-\text{net}}\to 0$，所以 $y\to\frac{1}{1+0}=1$；
- $\text{net}\to-\infty$：$e^{-\text{net}}\to+\infty$，所以 $y\to 0$；
- $\text{net}=0$：$e^{0}=1$，所以 $y=\frac{1}{1+1}=0.5$；
- 分母 $1+e^{-\text{net}}$ 永远大于 1，所以 $0<y<1$，**取不到** 0 和 1；
- 对称性（补充）：$\sigma(-z)=\frac{1}{1+e^{z}}=\frac{e^{-z}}{e^{-z}+1}=1-\frac{1}{1+e^{-z}}=1-\sigma(z)$。例如 $\sigma(-1)=1-0.7311=0.2689$。

（数学上常把 Sigmoid 记作 $\sigma(\cdot)$，本章补充内容里也这样写。）

**为什么常用它**：输出在 (0, 1) 之间，可以理解成"属于类别 1 的程度/概率"。目标标签用 1/0 编码时最自然。要得到类别，就以 0.5 为界：$y\ge 0.5$ 判为 1，否则判为 0（补充）。

!!! warning "易错点：不要拿 2.718 去算"
    课件说 $e$ "equal to 2.718"，但课件例子里的数字是用**精确的** $e$（计算器的 `e^x` 键）算出来的。比如 $\sigma(1)$：用精确 $e$ 得 0.731059，约等于 **0.7311**（与第 20 页一致）；用 2.718 算得 $2.718/3.718=0.731038$，约等于 0.7310，第 4 位就差了。考试一律用计算器的 `e^x` 键。

!!! tip "考点"
    2019 Final Q3(a) 用的就是 Sigmoid。要能熟练地由 net 算出 $y$（4 位小数），并且知道它的值域是 (0, 1)、$\sigma(0)=0.5$。

### Slide 16 · tanh 函数（双曲正切） { #s16 }

![L10 Slide 16](../assets/slides/L10/s016.jpg){ .slide loading=lazy }

**这一页在说什么**

标题旁的标注框写着 "Hyperbolic tangent"（双曲正切）。公式：

$$
y=\frac{e^{2\,\text{net}}-1}{e^{2\,\text{net}}+1}
$$

同样注明 $e$ 是欧拉数，约 2.718。

**图像**：也是 S 形曲线，但它**穿过原点**。下方渐近线是 $y=-1$，上方渐近线是 $y=1$（图中 $\pm1$ 处都画了虚线）。

!!! note "前置知识：双曲正切 tanh"
    $\tanh$ 是一个标准数学函数，常见定义是 $\tanh(z)=\frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}$。把分子分母同乘 $e^{z}$，就得到课件的写法：

    $$
    \frac{e^{z}-e^{-z}}{e^{z}+e^{-z}}=\frac{e^{2z}-1}{e^{2z}+1}
    $$

    科学计算器一般有 `hyp` → `tanh` 键，可以直接用来验算。

**推导它的性质**

- $\text{net}=0$：$y=\frac{1-1}{1+1}=0$；
- $\text{net}\to+\infty$：分子分母都由 $e^{2\text{net}}$ 主导，$y\to 1$；
- $\text{net}\to-\infty$：$e^{2\text{net}}\to 0$，$y\to\frac{0-1}{0+1}=-1$；
- 所以值域是 $(-1,1)$，并且关于原点对称：$\tanh(-z)=-\tanh(z)$。
- 和 Sigmoid 的关系（补充）：$\tanh(z)=2\sigma(2z)-1$。推导：$2\sigma(2z)-1=\frac{2}{1+e^{-2z}}-1=\frac{1-e^{-2z}}{1+e^{-2z}}$，分子分母同乘 $e^{2z}$ 得 $\frac{e^{2z}-1}{e^{2z}+1}$。所以 tanh 就是"拉伸并平移"后的 Sigmoid。

!!! example "手算演示"
    - $\text{net}=0.5$：$e^{2\times0.5}=e^{1}=2.718282$，$y=\frac{2.718282-1}{2.718282+1}=\frac{1.718282}{3.718282}=0.462117\approx 0.4621$。
    - $\text{net}=1$：$e^{2}=7.389056$，$y=\frac{6.389056}{8.389056}=0.761594\approx 0.7616$。
    - $\text{net}=-1$：由对称性，$y=-0.7616$。

**什么时候用 tanh**：目标标签编码成 **1 / −1**（而不是 1/0）时。2020 Final Q6 就是先把 Yes/No 映射成 1/−1，再用 tanh 训练单个神经元。

!!! warning "易错点"
    - 指数是 $2\,\text{net}$，不是 $\text{net}$。
    - net 很大时（比如输入属性值是 10～20 这种量级），$e^{2\text{net}}$ 非常大，$y$ 会非常接近 $\pm1$，即"饱和"。这时 $d-y$ 可能接近 0（判对了），也可能接近 $\pm2$（判反了），权重会被大幅更新。这在 2020 Final 里是正常现象，不是算错。

## 单个神经元的学习：OR 例子 { #sec-1-learning-or-example }

### Slide 17 · 选定 Sigmoid 激活函数的 OR 神经元 { #s17 }

![L10 Slide 17](../assets/slides/L10/s017.jpg){ .slide loading=lazy }

**这一页在说什么**

把前面的零件拼起来，得到一个完整的神经元：

- **Front**（左下标注）：$\text{net}=w_1x_1+w_2x_2+b$。图中用黄色虚线小圈分别圈出了 $w_1$、$w_2$、$b$，强调**这三个数就是要学的变量**；
- **Back**（右下标注）：选用 **Sigmoid function**，$y=\frac{1}{1+e^{-\text{net}}}$；
- 右上角仍是 OR 真值表。

**接下来的问题**：$x_1,x_2$ 是数据给的，激活函数是我们选定的，唯一能调的就是 $w_1,w_2,b$。怎样找到合适的 $w_1,w_2,b$，让 4 个输入的输出 $y$ 尽量接近 OR 表中的值？这就是下一页的"学习 (learning)"。

### Slide 18 · 学习规则 (Learning) { #s18 }

![L10 Slide 18](../assets/slides/L10/s018.jpg){ .slide loading=lazy }

**这一页在说什么**

- 设 $\alpha$ 为**学习率 (learning rate)**，是一个实数（如 0.8、0.5）。
- 学习按下面的规则进行：

$$
w_i\leftarrow w_i+\alpha(d-y)\,x_i
$$

$$
b\leftarrow b+\alpha(d-y)
$$

- 其中 $d$ 是**期望输出 (desired output)**，即训练表里的标签；$y$ 是神经网络**实际算出来的输出**。

!!! note "前置知识：迭代更新（←）与学习率"
    - "$w_i\leftarrow$ 新值" 读作"用右边算出的新值**覆盖** $w_i$"（程序里的赋值 `w = w + ...`），不是数学等式。右边的 $w_i$ 是更新前的旧值。
    - 每处理一个数据点，就把 $w_1,w_2,b$ 各更新一次，然后**用新值**去处理下一个数据点。
    - 学习率 $\alpha$ 控制每一步改多少。补充：$\alpha$ 太大，权重会来回大幅震荡；$\alpha$ 太小，要很多轮才能学好。

**为什么这个规则合理？** 设误差 $d-y$：

| 情况 | $d-y$ 的符号 | 含义 | 规则怎么改（设 $x_i>0$） |
|---|---|---|---|
| 输出偏小（如 $d=1,y=0.8$） | 正 | 应该让 net 变大 | $w_i$ 增大、$b$ 增大，于是 net 变大，$y$ 变大 |
| 输出偏大（如 $d=0,y=0.73$） | 负 | 应该让 net 变小 | $w_i$ 减小、$b$ 减小，于是 $y$ 变小 |
| 刚好对（$d=y$） | 0 | 不用改 | 什么都不变 |

- **为什么乘 $x_i$**：如果 $x_i=0$，这个输入对 net 没有任何贡献，就不该怪它，所以 $w_i$ 不变（第 20 页会看到 $x_1=x_2=0$ 时只有 $b$ 在变）。$x_i$ 越大，它对这次的错误"责任"越大，改得越多。
- **为什么 $b$ 的式子里没有 $x$**：把 $b$ 看成常数输入 $x_0=1$ 的权重（见第 9 页），套用 $w_0\leftarrow w_0+\alpha(d-y)\cdot 1$，就是 $b\leftarrow b+\alpha(d-y)$。
- **计算技巧**：先算出公共因子 $\alpha(d-y)$，然后 $w_1$ 加上它乘 $x_1$，$w_2$ 加上它乘 $x_2$，$b$ 直接加上它。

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

!!! note "前置知识：导数、链式法则与梯度下降（只为看懂下面的补充，考试不要求推导）"
    - **导数** $f'(z)$：$z$ 增加一点点时，$f$ 变化的速率。
    - **偏导数** $\frac{\partial E}{\partial w}$：函数有多个变量时，只让 $w$ 变、其他变量固定，求出的变化率。
    - **链式法则**：如果 $E$ 依赖 $y$，$y$ 又依赖 $w$，那么 $\frac{\partial E}{\partial w}=\frac{\partial E}{\partial y}\cdot\frac{\partial y}{\partial w}$。
    - **梯度下降 (gradient descent)**：想让误差 $E$ 变小，就把每个参数往导数的**反方向**挪一小步，$w\leftarrow w-\alpha\frac{\partial E}{\partial w}$，这里的 $\alpha$ 就是学习率。

??? info "补充：这条规则从哪来？和标准梯度下降有什么不同？"
    取平方误差 $E=\frac{1}{2}(d-y)^2$。

    **如果激活函数是线性的** ($y=\text{net}=\sum_i w_ix_i+b$)，用链式法则：

    $$
    \frac{\partial E}{\partial w_i}=\frac{\partial E}{\partial y}\cdot\frac{\partial y}{\partial w_i}=-(d-y)\cdot x_i
    $$

    代入梯度下降 $w_i\leftarrow w_i-\alpha\frac{\partial E}{\partial w_i}$，得到 $w_i\leftarrow w_i+\alpha(d-y)x_i$，**正好就是课件的规则**（这叫 delta rule / LMS rule）。

    **如果激活函数是 Sigmoid**，链式法则里还多一项 $\frac{\partial y}{\partial\,\text{net}}=y(1-y)$（因为 $\sigma'(z)=\sigma(z)(1-\sigma(z))$），严格的梯度下降应该是 $w_i\leftarrow w_i+\alpha(d-y)\,y(1-y)\,x_i$。

    本课程（以及 2019 Final 的参考解答）**省略了这个导数因子**，无论用哪种激活函数都用 $w_i\leftarrow w_i+\alpha(d-y)x_i$。考试照课件算，不要自作主张乘 $y(1-y)$。

### Slide 19 · 训练前的准备：目标列改记为 d { #s19 }

![L10 Slide 19](../assets/slides/L10/s019.jpg){ .slide loading=lazy }

**这一页在说什么**：内容和第 17 页几乎一样，有两处变化：

1. 右上角 OR 表的最后一列表头从 $y$ 改成了 **$d$**。因为从现在开始，$y$ 专指神经网络**算出来的输出**，表里的标签是**期望输出** $d$，两者要区分开（第 18 页的规则里同时用到 $d$ 和 $y$）。
2. 页面最上方钉了两个公式框：$\text{net}=w_1x_1+w_2x_2+b$ 和 $y=\frac{1}{1+e^{-\text{net}}}$。接下来几页的手算一直要用这两个公式。

**接下来的例子设定**（见第 20 页）：学习率 $\alpha=0.8$，初值 $b=w_1=w_2=1$，按 (0,0) → (0,1) → (1,0) → (1,1) 的顺序逐个处理 4 个数据点。每个数据点都做两步：

- **Step 1 输入前向传播 (Input Forward Propagation)**：用当前的 $w_1,w_2,b$ 算 net 和 $y$；
- **Step 2 误差反向传播 (Error Backward Propagation)**：用 $d-y$ 按第 18 页的规则更新 $w_1,w_2,b$。

### Slide 20 · 第 1 个数据点 (0, 0)，d = 0 { #s20 }

![L10 Slide 20](../assets/slides/L10/s020.jpg){ .slide loading=lazy }

**这一页在说什么**

- 左上角 $\alpha=0.8$；右上角 OR 表旁的红色箭头指向**第 1 行** $(x_1,x_2,d)=(0,0,0)$。
- 右下的小表 "b | w1 | w2" 第一行是**当前值** 1, 1, 1（初值）；三个红色向下箭头指向**更新后的值** 0.4151, 1, 1。
- 左侧是计算过程，分 Step 1 和 Step 2。

**逐步手算（核对课件）**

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

结果 $(b,w_1,w_2)=(0.4151,1,1)$，与课件一致。

**解读**：目标是 0，网络却输出 0.7311，偏大了，所以要往下调。但 $x_1=x_2=0$，两个权重对这次的 net 没有贡献，不用改；只有偏置 $b$ 从 1 降到 0.4151。

### Slide 21 · 第 2 个数据点 (0, 1)，d = 1 { #s21 }

![L10 Slide 21](../assets/slides/L10/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：红色箭头指向**第 2 行** $(0,1,1)$。小表当前值是 $b=0.4151$、$w_1=1$、$w_2=1$（就是上一页的结果），更新后是 0.5714, 1, 1.1563。

**逐步手算**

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

结果 $(b,w_1,w_2)=(0.5714,1,1.1563)$，与课件一致。

**解读**：目标是 1，输出 0.8046 偏小，要往上调。$x_2=1$ 参与了计算，所以 $w_2$ 和 $b$ 都增加了 0.15632；$x_1=0$，所以 $w_1$ 不变。

### Slide 22 · 第 3 个数据点 (1, 0)，d = 1 { #s22 }

![L10 Slide 22](../assets/slides/L10/s022.jpg){ .slide loading=lazy }

**这一页在说什么**：红色箭头指向**第 3 行** $(1,0,1)$。当前值 $b=0.5714$、$w_1=1$、$w_2=1.1563$，更新后是 0.7090, 1.1376, 1.1563。

**逐步手算**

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

结果 $(b,w_1,w_2)=(0.7090,1.1376,1.1563)$，与课件一致。

**解读**：这次是 $x_1=1$、$x_2=0$，所以变的是 $w_1$ 和 $b$，$w_2$ 不变，和上一页正好对称。

### Slide 23 · 第 4 个数据点 (1, 1)，d = 1 { #s23 }

![L10 Slide 23](../assets/slides/L10/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：红色箭头指向**第 4 行** $(1,1,1)$。当前值 $b=0.7090$、$w_1=1.1376$、$w_2=1.1563$，更新后是 0.7468, 1.1754, 1.1941。

**逐步手算**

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

结果 $(b,w_1,w_2)=(0.7468,1.1754,1.1941)$，与课件一致。

**解读**：输出 0.9527 已经很接近目标 1，误差只有 0.0473，所以三个参数只做了很小的调整（各加 0.03784）。**误差越小，更新越小**，这正是这条规则的好处。

!!! abstract "本页小结：第 1 个 epoch 全过程（α = 0.8，数值保留 4 位小数）"
    | 步 | 课件页 | $(x_1,x_2)$ | $d$ | 更新前 $(b,w_1,w_2)$ | net | $y$ | $d-y$ | $\alpha(d-y)$ | 更新后 $(b,w_1,w_2)$ |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | 20 | (0, 0) | 0 | (1, 1, 1) | 1 | 0.7311 | −0.7311 | −0.5849 | (0.4151, 1, 1) |
    | 2 | 21 | (0, 1) | 1 | (0.4151, 1, 1) | 1.4151 | 0.8046 | 0.1954 | 0.1563 | (0.5714, 1, 1.1563) |
    | 3 | 22 | (1, 0) | 1 | (0.5714, 1, 1.1563) | 1.5714 | 0.8280 | 0.1720 | 0.1376 | (0.7090, 1.1376, 1.1563) |
    | 4 | 23 | (1, 1) | 1 | (0.7090, 1.1376, 1.1563) | 3.0029 | 0.9527 | 0.0473 | 0.0378 | (0.7468, 1.1754, 1.1941) |

    **关于四舍五入**：课件每一步都先把 $y$、新权重四舍五入到 4 位小数，再用这个 4 位数往下算。如果全程不四舍五入，第 4 步后会得到 $w_2=1.194169\approx1.1942$、$b=0.746925\approx0.7469$，第 4 位小数和课件差 1。这不是课件算错，只是舍入方式不同。考试时建议**和课件一样每步保留 4 位小数**，这样能与官方答案逐位对上；2019 Final 的参考解答也是这样做的。

### Slide 24 · 一个 epoch 的概念 { #s24 }

![L10 Slide 24](../assets/slides/L10/s024.jpg){ .slide loading=lazy }

**这一页在说什么**

- 当我们把整个数据集里的**所有**数据点（这里是 4 个）都处理过一遍，就说处理完了**一个 epoch**（一轮）。
- 之后可以用**更新过的**权重和偏置（$w_1$、$w_2$、$b$）继续从头再处理这些数据点，也就是第 2 个 epoch、第 3 个 epoch……

**直观理解**：一个 epoch 就像把练习册从头到尾做一遍。只做一遍通常学不会，要做很多遍，每做一题就根据对错调整一次（这里每个数据点更新一次参数）。第 20–23 页正好是第 1 个 epoch 的 4 次更新。

!!! tip "考点"
    *When we have processed all data points in the whole dataset (e.g., 4 data points), we say that we have processed the dataset in one epoch.*

    注意区分"处理一个数据点"（一次更新）和"一个 epoch"（数据集中每个点各处理一次）。

### Slide 25 · 第 2 个 epoch 的第 1 个数据点 (0, 0) { #s25 }

![L10 Slide 25](../assets/slides/L10/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：红色箭头**回到第 1 行** $(0,0,0)$，开始第 2 个 epoch。当前值是第 1 个 epoch 结束时的 $b=0.7468$、$w_1=1.1754$、$w_2=1.1941$，更新后是 0.2040, 1.1754, 1.1941。右下角的蓝色框写着："We repeat the above process until a stopping condition is satisfied"（重复上述过程，直到满足停止条件）。

**逐步手算**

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

结果 $(b,w_1,w_2)=(0.2040,1.1754,1.1941)$，与课件一致。（全程不四舍五入则是 $b=0.2041$，原因见第 23 页小结。）

**解读：网络确实在学习。** 同样是输入 (0,0)、目标 0：第 20 页（第 1 个 epoch）输出 0.7311，现在输出 0.6785，更接近 0 了。$b$ 又从 0.7468 降到 0.2040，下次再遇到 (0,0)，输出会更小。

??? info "补充（本站计算）：一直训练下去会怎样？"
    用同样的设定（$\alpha=0.8$，初值都为 1，顺序 (0,0)→(0,1)→(1,0)→(1,1)），全程不四舍五入，每个 epoch 结束后的参数和 4 个输入的输出如下：

    | epoch 结束后 | $b$ | $w_1$ | $w_2$ | $y(0,0)$ | $y(0,1)$ | $y(1,0)$ | $y(1,1)$ |
    |---|---|---|---|---|---|---|---|
    | 1 | 0.7469 | 1.1754 | 1.1942 | 0.6785 | 0.8745 | 0.8724 | 0.9576 |
    | 2 | 0.5362 | 1.3490 | 1.3848 | 0.6309 | 0.8722 | 0.8682 | 0.9634 |
    | 10 | −0.4646 | 2.5046 | 2.6000 | 0.3859 | 0.8943 | 0.8849 | 0.9904 |
    | 100 | −2.7239 | 6.4351 | 6.4698 | 0.0616 | 0.9769 | 0.9761 | 1.0000 |

    - 第 10 个 epoch 后，以 0.5 为界，4 个输入已经全部分类正确；
    - 第 100 个 epoch 后，$b$ 变成较大的负数，$w_1,w_2$ 是较大的正数。只有 $x_1,x_2$ 都是 0 时 net 才为负，输出接近 0；否则输出接近 1，正好就是 OR。

### Slide 26 · 停止条件 (Stopping Condition) { #s26 }

![L10 Slide 26](../assets/slides/L10/s026.jpg){ .slide loading=lazy }

**这一页在说什么**：停止条件可以这样指定：**epoch 数等于 100**（The no. of epochs is equal to 100）。也就是把整个数据集来回处理 100 遍后停止训练。

**为什么需要停止条件**：学习规则本身不会自己停，只要 $d\neq y$ 就会一直更新（用 Sigmoid 时 $y$ 永远不会恰好等于 0 或 1，所以永远有误差）。必须人为规定什么时候停。

补充：其他常见的停止条件还有：

- 总误差（如 $\sum(d-y)^2$）小于某个阈值；
- 一个 epoch 中参数的变化量都很小；
- 所有训练记录都已被正确分类（阈值函数时常用）。

课件只给出了"固定 epoch 数"这一种。


### ✍️ 练习 · 2026 课堂练习 Ex.6 Q1 · 单个神经元学习 AND（阈值函数，α = 0.5） { #EX26-28Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.6 Q1（28 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 9](#s9)、[Slide 12](#s12)、[Slide 18](#s18)、[Slide 20](#s20)、[Slide 24](#s24)

历年同题：历年课堂练习 EX06 Q1（2019，初值、输入顺序和答案完全相同）。2026 的练习纸没有收录在笔记中，题目文字取自 2019 年同一练习；老师 2026 年只写了每一步之后的参数表，下面的逐步计算取自 2019 年的参考解答，两者数值一致。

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

    1. **前向**：$\text{net}=w_1x_1+w_2x_2+b$（[Slide 9](#s9)），阈值函数 $y=1$ 若 $\text{net}\ge 0$，否则 $y=0$（[Slide 12](#s12)）；
    2. **更新**：$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$（[Slide 18](#s18)），$d$ 是 AND 表里的期望输出。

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

    !!! info "补充理解：5 个实例之后还没学会 AND"
        用最终参数检查：输入 (0, 1) 时 $\text{net}=0.6-0.4=0.2\ge 0$，输出 1，但 AND 要求 0。所以只处理 5 个实例（一个多 epoch，[Slide 24](#s24)）还不够，继续多跑几个 epoch 才能学会。题目只问这 5 个实例之后的值，答 $(0.6, 0.6, -0.4)$ 即可。

    **考场标准答法（English）**：*Using net = w1·x1 + w2·x2 + b, y = 1 if net ≥ 0 and 0 otherwise, and the updates w_i ← w_i + α(d − y)x_i, b ← b + α(d − y): after instance 1, (b, w1, w2) = (−0.4, 0.1, 0.1); instances 2 and 3 are correct, so nothing changes; after instance 4, (0.1, 0.6, 0.6); after instance 5, (−0.4, 0.6, 0.6). Final values: w1 = 0.6, w2 = 0.6, b = −0.4.*

!!! warning "易错点"
    - $\text{net}=0$ 时阈值函数输出 **1**；本题 net 恰好为 0 的情况没出现，但考试经常出现。
    - $b$ 的更新**不乘** $x$；输入为 0 的那个权重，即使答错也不变（实例 1、5 只有 $b$ 在变）。
    - 用的是 $d-y$（期望减实际），不是 $y-d$。
    - 每一步用的是**上一步更新后**的参数。

### ✍️ 练习 · 2026 HW2 Q5(c) · 单个神经元训练（阈值函数，α = 0.6） { #HW26-2-Q5c }

<span class="src src-hw26">2026 HW2 Q5(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 9](#s9)、[Slide 12](#s12)、[Slide 18](#s18)、[Slide 19](#s19)、[Slide 24](#s24)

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
    **思路**：先按 (c)(i) 把标签换成 **1 / 0**（神经网络的阈值函数输出 0 或 1），然后逐个实例做"前向算 net 和 y → 用 $d-y$ 更新"（[Slide 18](#s18)）。公共因子 $\alpha(d-y)$ 只可能是 0、$+0.6$、$-0.6$。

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
    - 本题 (b) 用 +1 / −1（SVM），(c) 用 **1 / 0**（神经网络），训练时一定要用 (c)(i) 的 0/1 标签，否则 $d-y$ 全错。
    - 别忘了更新 $b$；Iteration 4 答对了，三个参数都不变，但仍要写出来。
    - 输入为 0 的那一维，权重不变（Iteration 1、5 的 $w_2$，Iteration 2 的 $w_1$）。
    - 阈值函数在 $\text{net}\ge 0$ 时输出 1；net 为 0 时也输出 1。

### Slide 27 · 回顾：OR 神经元的完整结构 { #s27 }

![L10 Slide 27](../assets/slides/L10/s027.jpg){ .slide loading=lazy }

这一页和[第 17 页](#s17)完全相同，是一个回顾页：一个神经元，Front 算 $\text{net}=w_1x_1+w_2x_2+b$，Back 用 Sigmoid，可以学会 OR 函数。它为下一页的问题做铺垫：**单个神经元能学会 OR，那它是不是什么都能学会？**答案是否定的。

## 单个神经元的局限：线性可分 { #sec-1-limitation }

### Slide 28 · 局限：只能解决线性可分问题 { #s28 }

![L10 Slide 28](../assets/slides/L10/s028.jpg){ .slide loading=lazy }

**这一页在说什么**

标题 "Limitation"：**单个神经元只能解决线性可分 (linearly separable) 的问题。**下面三张小图，横轴是 $x_1$，纵轴是 $x_2$，4 个点分别在 (0,0)、(1,0)、(0,1)、(1,1)。**黄色点表示输出 0，蓝色点表示输出 1**：

| 图 | (0,0) | (1,0) | (0,1) | (1,1) | 对应函数 | 能否用一条直线分开 |
|---|---|---|---|---|---|---|
| 左 | 黄 | 黄 | 黄 | 蓝 | AND | 能（图中画了一条斜线把 (1,1) 和其余三点分开） |
| 中 | 黄 | 蓝 | 蓝 | 蓝 | OR | 能（斜线把 (0,0) 和其余三点分开） |
| 右 | 黄 | 蓝 | 蓝 | 黄 | XOR | **不能**（图中没有画线，因为画不出来） |

!!! note "前置知识：直线方程与线性可分"
    - 平面上的直线可以写成 $w_1x_1+w_2x_2+b=0$。直线把平面分成两半：一侧 $w_1x_1+w_2x_2+b>0$，另一侧 $<0$。
    - **线性可分**：存在一条直线（高维时是超平面），使所有类别 1 的点都在一侧，所有类别 0 的点都在另一侧。

**为什么单个神经元只能处理线性可分问题？**

- 用阈值函数时，$y=1\iff\text{net}\ge0\iff w_1x_1+w_2x_2+b\ge0$。所以神经元的**判定边界就是直线** $w_1x_1+w_2x_2+b=0$。
- 用 Sigmoid 并以 0.5 为界判类时也一样：$y\ge0.5\iff e^{-\text{net}}\le1\iff\text{net}\ge0$，边界还是这条直线。
- 所以，单个神经元能学会某个函数，当且仅当这个函数的两类点能被一条直线分开。

**AND、OR 的分界线举例**（本站给出，任何能分开的直线都行）：

- AND：$x_1+x_2-1.5=0$（即 $w_1=w_2=1$，$b=-1.5$）。代入 4 个点，net 分别是 −1.5、−0.5、−0.5、0.5，只有 (1,1) 的 net ≥ 0，正好是 AND。
- OR：$x_1+x_2-0.5=0$（即 $w_1=w_2=1$，$b=-0.5$）。net 分别是 −0.5、0.5、0.5、1.5，只有 (0,0) 的 net < 0，正好是 OR。

**严格证明 XOR 不是线性可分的**（以阈值函数为例，$y=1\iff\text{net}\ge0$）。假设存在 $w_1,w_2,b$ 能实现 XOR，那么 4 个点分别要求：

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
    - 简答 "What is the limitation of a neural network with a single neuron?"

        *It can only solve linearly separable problems (e.g., AND and OR). It cannot solve non-linearly separable problems such as XOR, because its decision boundary $w_1x_1+w_2x_2+b=0$ is a straight line.*

    - 判断题：给几个点，问单个神经元能否完美分类。先画图，看能不能用一条直线分开。
    - 这页引出下一节：要解决非线性可分问题，就用**多层感知机 (MLP)**。

## 多层感知机 MLP 与深度学习 { #sec-1-mlp-deep-learning }

### Slides 29–31 · 多层感知机：从一个神经元到多个神经元 { #s29 }
<span id="s30"></span><span id="s31"></span>

![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 29–31 页原图（逐步展示）"
    ![L10 Slide 29](../assets/slides/L10/s029.jpg){ .slide loading=lazy }
    ![L10 Slide 30](../assets/slides/L10/s030.jpg){ .slide loading=lazy }
    ![L10 Slide 31](../assets/slides/L10/s031.jpg){ .slide loading=lazy }

**这三页在说什么**（标题都是 Multi-layer Perceptron (MLP)，多层感知机；上半部分始终是黑盒 "Neuron Network"，下半部分一步步展开黑盒内部）

- **第 29 页**：黑盒里面是我们已经学过的**单个神经元**，标注 "Sigmoid function"。前面讲过，它只能解决线性可分问题。
- **第 30 页**：变成**两个神经元串联**。第 1 个神经元（标注 **Rectifier function**，即 ReLU）接收 $x_1,x_2$，它的输出作为第 2 个神经元（标注 **Sigmoid function**）的输入，第 2 个神经元输出 $y$。
- **第 31 页**：第一列变成**两个** ReLU 神经元。$x_1$ 和 $x_2$ 都连到这两个神经元上（图中交叉的箭头），两个神经元的输出再一起送到右边的 Sigmoid 神经元，得到 $y$。这已经是一个最小的"多层"网络：2 个输入、2 个隐藏神经元、1 个输出神经元。

**第 31 页网络的计算**（每个神经元内部都是"加权和 + 激活函数"，和单个神经元完全一样）：

$$
\begin{aligned}
h_1&=\operatorname{ReLU}(w_{11}x_1+w_{21}x_2+b_1)\\
h_2&=\operatorname{ReLU}(w_{12}x_1+w_{22}x_2+b_2)\\
y&=\sigma(v_1h_1+v_2h_2+c)
\end{aligned}
$$

其中 $w_{ij}$ 是输入 $x_i$ 到第 $j$ 个隐藏神经元的权重，$v_j$ 是隐藏神经元 $j$ 到输出神经元的权重，$b_1,b_2,c$ 是偏置。要学的参数一共 $3+3+3=9$ 个（每个神经元 2 个权重加 1 个偏置）。

!!! example "补充（本站构造）：第 31 页的结构可以实现 XOR"
    取 $h_1=\operatorname{ReLU}(x_1+x_2)$，$h_2=\operatorname{ReLU}(x_1+x_2-1)$，$y=\sigma(h_1-2h_2-0.5)$，以 0.5 为界判类：

    | $(x_1,x_2)$ | $h_1$ | $h_2$ | 输出 net $=h_1-2h_2-0.5$ | $y=\sigma(\text{net})$ | 判为 | XOR |
    |---|---|---|---|---|---|---|
    | (0, 0) | 0 | $\max(0,-1)=0$ | −0.5 | 0.3775 | 0 | 0 ✓ |
    | (0, 1) | 1 | $\max(0,0)=0$ | 0.5 | 0.6225 | 1 | 1 ✓ |
    | (1, 0) | 1 | 0 | 0.5 | 0.6225 | 1 | 1 ✓ |
    | (1, 1) | 2 | 1 | $2-2-0.5=-0.5$ | 0.3775 | 0 | 0 ✓ |

    **为什么多层就行了？** 隐藏层把原来的 4 个点映射到新坐标 $(h_1,h_2)$：(0,0)→(0,0)，(0,1) 和 (1,0)→(1,0)，(1,1)→(2,1)。在新坐标里，类 1 的点 (1,0) 和类 0 的点 (0,0)、(2,1) 可以用直线 $h_1-2h_2-0.5=0$ 分开，**变成线性可分了**。隐藏层的作用就是做这种"特征变换"，非线性激活 (ReLU) 是关键。

    补充：第 30 页那种**每层只有一个神经元**的串联仍然学不会 XOR。ReLU 是单调函数，单个隐藏神经元的输出只取决于一个 net 值，最终的判定区域仍然是由一条直线 $w_1x_1+w_2x_2+b=t$（$t$ 为某个常数） 划出的半平面。所以要有**多个**隐藏神经元才行（第 31 页）。

### Slide 32 · MLP 的一般结构：输入层、隐藏层、输出层 { #s32 }

![L10 Slide 32](../assets/slides/L10/s032.jpg){ .slide loading=lazy }

**这一页在说什么**

一个更一般的多层感知机，分三层：

| 层 | 图中内容 | 作用 | 激活函数（课件标注） |
|---|---|---|---|
| **Input layer**（输入层） | $x_1,\dots,x_5$，共 5 个输入 | 只负责把输入值送进网络，**不做计算** | 无 |
| **Hidden layer**（隐藏层） | 5 个圆形神经元 | 接收输入层的值，算加权和 + 激活 | **Rectifier function (ReLU)** |
| **Output layer**（输出层） | 4 个圆形神经元，分别输出 $y_1,\dots,y_4$ | 接收隐藏层的输出，产生最终输出 | **Sigmoid function** |

- 箭头表示数据从左往右流动：输入层到隐藏层，再到输出层。课件的箭头是示意性的，只画了一部分连接。标准的 MLP 通常是**全连接 (fully connected)** 的，即每个节点都连到下一层的每个节点（补充）。
- "隐藏 (hidden)"的意思是：这一层的值既不是输入也不是输出，训练数据里**没有它的期望值**。这一点在第 38 页讲反向传播时很关键。
- 输出可以有多个：例如 4 个输出神经元可以对应 4 个类别，哪个输出最大就判为哪一类（补充）。

**计算公式**（第 $j$ 个隐藏神经元、第 $k$ 个输出神经元）：

$$
h_j=\operatorname{ReLU}\Big(\sum_{i=1}^{5}w_{ij}x_i+b_j\Big),\qquad y_k=\sigma\Big(\sum_{j=1}^{5}v_{jk}h_j+c_k\Big)
$$

补充：如果是全连接，参数个数为：隐藏层 $5\times5$ 个权重 + 5 个偏置 = 30；输出层 $5\times4$ 个权重 + 4 个偏置 = 24；共 54 个。

!!! tip "考点"
    要能说出 MLP 的三种层，以及课件里各层用的激活函数：hidden layer 用 rectifier (ReLU)，output layer 用 sigmoid。

### Slide 33 · MLP 的优点 { #s33 }

![L10 Slide 33](../assets/slides/L10/s033.jpg){ .slide loading=lazy }

**这一页在说什么**

1. **Can solve（能解决）**：
    - Linear separable problems（线性可分问题），如 AND、OR；
    - Non-linear separable problems（非线性可分问题），如 XOR。单个神经元做不到这一点，见[第 28 页](#s28)和第 31 页的 XOR 例子。
2. **A universal approximator（通用逼近器）**：已经证明 MLP 是通用逼近器，即它能表示（逼近）**所有类型的函数** $y=f(x)$。

**直观理解**：每个 ReLU 隐藏神经元相当于一个"折点"，很多个折点拼起来，就可以用折线去逼近任意形状的曲线。隐藏神经元越多，折线越细，逼近得越好。

补充：通用逼近定理 (universal approximation theorem) 的严格说法是：只要隐藏层有**足够多**的神经元，并使用非线性激活函数，单隐藏层的网络就能在有界区域内以任意精度逼近任意连续函数。这个定理只说明这样的网络**存在**，并不保证训练一定能找到这些权重。

!!! tip "考点"
    "What are the advantages of MLP (compared with a single neuron)?"

    *MLP can solve both linearly separable and non-linearly separable problems. Besides, MLP has been proven to be a universal approximator, i.e., it can model all types of functions y = f(x).*


!!! quote "2026 课上老师补充（23 Oct）"
    **多层网络：隐藏层让网络能表示复杂函数**

    老师画了一个多层网络：左边输入 $x_1,x_2,x_3,x_4,x_4$（第五个输入也写成了 $x_4$，应为 $x_5$），中间三列隐藏节点（大约 5、5、6 个），节点之间连线，最右边一列 4 个输出节点，箭头指向 $y_1,y_2,y_3$（第四个箭头没有标名字）。中间三列用红色括号标为 **"hidden"**。

    下面写了一个"复杂函数"的例子：

    $$
    y=\left(x^2+\frac{\sqrt{x}}{x+\cos x}\right)^{7/3}
    $$

    （分母第二项和指数的笔迹较潦草，分别按 $\cos x$ 和 $7/3$ 理解。）

    **小白解读**：单个神经元只能画一条直线（[Slide 28](#s28) 的局限）。加上隐藏层后，网络可以把很多简单的"直线判断"层层组合起来，逼近像上面这样又有根号、又有分式、又有三角函数的复杂关系。关键是：**我们事先不需要知道这个公式长什么样**，只要给足数据，网络就能自己通过调整权重去"拟合"它。这就是 [Slide 33](#s33) 说的 MLP 的优点。

### Slide 34 · 深度网络与深度学习 { #s34 }

![L10 Slide 34](../assets/slides/L10/s034.jpg){ .slide loading=lazy }

**这一页在说什么**：左边是和[第 32 页](#s32)相同的 MLP 图，右边多了两个标注框：

1. If the total number of layers is very large, this neural network is called a "**deep network**"：如果网络的总层数非常多，就叫"**深度网络**"。
2. If we use this deep network for training and then perform prediction or classification, we call this process "**deep learning**"：用深度网络训练，再做预测或分类，这个过程叫"**深度学习**"。

**区分两个词**：deep network 是一种**模型结构**（层数很多）；deep learning 是一个**过程**（用深度网络来训练和预测）。

!!! tip "考点"
    英文定义要能默写：*A neural network with a very large total number of layers is called a deep network. Using a deep network for training and then performing prediction or classification is called deep learning.*

### Slide 35 · 为什么深度学习这么流行 { #s35 }

![L10 Slide 35](../assets/slides/L10/s035.jpg){ .slide loading=lazy }

**这一页在说什么**

- 如今"深度学习"非常流行，学术界和工业界都很关注。
- 原因是它能"神奇地 (magically)"解决很多问题。
- 一个可能的原因：深度网络和人脑"相似"（呼应[第 4 页](#s4)：受大脑启发）。
- 另一个可能的原因：它能解决**不同类型**的问题，例如分类 (classification) 和预测/回归 (prediction/regression)。

!!! note "前置知识：分类 vs 回归"
    - **分类 (classification)**：输出是离散的类别，例如 Yes/No、0/1。输出层常用 Sigmoid（再以 0.5 为界）或阈值函数。
    - **回归 (regression)**，课件也叫 prediction：输出是连续的数值，例如房价、温度。输出层常用线性（恒等）函数（补充）。
    - 同一个 MLP 结构，换一下输出层的激活函数和标签编码，就能在两类任务之间切换，这就是"能解决不同类型问题"的意思。

## MLP 的训练：前向传播与反向传播 { #sec-1-mlp-training }

### Slide 36 · 预告：多节点上的 Step 1 和 Step 2 { #s36 }

![L10 Slide 36](../assets/slides/L10/s036.jpg){ .slide loading=lazy }

过渡页。前面的 OR 例子只有一个神经元。接下来要讲：在 MLP 的**多个节点**上，怎样执行这两步：

- **Step 1（Input Forward Propagation，输入前向传播）**
- **Step 2（Error Backward Propagation，误差反向传播）**

### Slides 37–39 · 前向与反向的执行顺序：1 个、2 个、3 个神经元 { #s37 }
<span id="s38"></span><span id="s39"></span>

![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }

??? abstract "查看第 37–39 页原图（逐步展示）"
    ![L10 Slide 37](../assets/slides/L10/s037.jpg){ .slide loading=lazy }
    ![L10 Slide 38](../assets/slides/L10/s038.jpg){ .slide loading=lazy }
    ![L10 Slide 39](../assets/slides/L10/s039.jpg){ .slide loading=lazy }

**三页共有的内容（页面顶部两个标注）**

- **Step 1 (Input Forward Propagation)**：Based on the input and the current values of weight and bias variables, we compute output y。即根据输入和当前的权重、偏置，算出输出 $y$。
- **Step 2 (Error Backward Propagation)**：Based on our output y and the desired output d, we compute the error (i.e., d−y) and update the variables。即根据输出 $y$ 和期望输出 $d$ 算出误差 $d-y$，然后更新各变量。

**第 37 页：单个神经元。** 神经元下方有两个红色箭头：

- **(1) Step 1**：箭头向右，从输入算到输出；
- **(2) Step 2**：箭头向左，用误差回头更新这个神经元的 $w_1,w_2,b$。

这就是第 20–25 页做的事。

**第 38 页：两个神经元串联**（左边一个、右边一个，对应第 30 页的结构）。编号顺序：

| 顺序 | 操作 | 节点 | 方向 |
|---|---|---|---|
| (1) | Step 1 | 左节点 | → |
| (2) | Step 1 | 右节点 | → |
| (3) | Step 2 | 右节点 | ← |
| (4) | Step 2 | 左节点 | ← |

下方标注：*After we update the variables (of the right node), we could compute the error here with some "optimization" methods.* 即更新完右节点的变量后，可以用某种"优化"方法算出这里（左右节点之间、左节点输出处）的误差。

- **为什么前向是先左后右**：右节点的输入就是左节点的输出，必须先算出左节点。
- **为什么反向是先右后左**：只有**输出节点**有期望输出 $d$，可以直接算误差 $d-y$；左节点是隐藏节点，训练数据里**没有它的期望值**，它的误差只能从右节点的误差"倒推"回来。所以必须先处理右节点，再处理左节点。

**第 39 页：两个隐藏神经元 + 一个输出神经元**（对应第 31 页的结构）。编号顺序：

| 顺序 | 操作 | 节点 |
|---|---|---|
| (1) | Step 1 | 上面的隐藏节点 |
| (2) | Step 1 | 下面的隐藏节点 |
| (3) | Step 1 | 输出节点 |
| (4) | Step 2 | 输出节点 |
| (5) | Step 2 | 上面的隐藏节点 |
| (6) | Step 2 | 下面的隐藏节点 |

两个隐藏节点的输出处各有一个同样的标注："After we update the variables (of the right node), we could compute the error here with some 'optimization' methods." 即每个隐藏节点的误差，都是在输出节点更新之后，用优化方法倒推出来的。

!!! example "补充（本站构造）：第 38 页两节点串联的数值演示"
    设左节点用 ReLU，$w_1=0.5$、$w_2=-0.3$、$b=0.1$；右节点用 Sigmoid，权重 $v=2$、偏置 $c=-1$。输入 $(x_1,x_2)=(1,0)$，$d=1$，$\alpha=0.5$。

    **(1) Step 1 左节点**：$\text{net}_h=0.5\times1+(-0.3)\times0+0.1=0.6$，$h=\operatorname{ReLU}(0.6)=0.6$。

    **(2) Step 1 右节点**：$\text{net}=2\times0.6+(-1)=0.2$，$y=\sigma(0.2)=0.549834\approx0.5498$。

    **(3) Step 2 右节点**：右节点的"输入"是 $h=0.6$，套用第 18 页的规则，$\alpha(d-y)=0.5\times(1-0.5498)=0.2251$：

    $$
    v\leftarrow 2+0.2251\times0.6=2.13506\approx2.1351,\qquad c\leftarrow -1+0.2251=-0.7749
    $$

    **(4) Step 2 左节点**：左节点没有自己的 $d$，课件只说"用某种优化方法"算出这里的误差，**没有给公式，考试不要求算**。补充：标准做法是**反向传播算法 (backpropagation)**，用链式法则（见 [Slide 18](#s18) 的前置知识）把输出端的误差按连接权重分摊回隐藏节点。例如用平方误差和 Sigmoid 输出时，输出端误差项 $\delta_{\text{out}}=(d-y)\,y(1-y)$，隐藏节点误差项 $\delta_h=\delta_{\text{out}}\cdot v\cdot\operatorname{ReLU}'(\text{net}_h)$，再用 $w_i\leftarrow w_i+\alpha\,\delta_h\,x_i$ 更新。

!!! tip "考点"
    - "Describe the two steps of training an MLP"：

        *Step 1 (input forward propagation): based on the input and the current values of the weight and bias variables, we compute the output y. Step 2 (error backward propagation): based on the output y and the desired output d, we compute the error d − y and update the variables.*

    - 顺序题：前向是从输入层到输出层，**逐层向前**；反向是从输出层到输入层，**逐层向后**。隐藏节点的误差要在输出节点更新之后，用优化方法倒推出来。

### Slide 40 · 推广到一般 MLP：逐层前向，逐层反向 { #s40 }

![L10 Slide 40](../assets/slides/L10/s040.jpg){ .slide loading=lazy }

**这一页在说什么**：把第 37–39 页的顺序推广到[第 32 页](#s32)那个 5-5-4 的一般 MLP。右侧两个绿色框写明了完整顺序：

1. Here, we perform "Step 1" for **each node in the hidden layer**：先对隐藏层的每个节点做 Step 1；
2. Then, we perform "Step 1" for **each node in the output layer**：再对输出层的每个节点做 Step 1；
3. Then, we perform "Step 2" with some "optimization" methods for **each node in the output layer**：然后用"优化"方法对输出层的每个节点做 Step 2；
4. Then, we perform "Step 2" with some "optimization" methods for **each node in the hidden layer**：最后对隐藏层的每个节点做 Step 2。

（页面顶部仍是 Step 1 / Step 2 的两个定义标注，和第 37–39 页相同。）

**一句话总结**：Step 1 **从左到右**（hidden → output），Step 2 **从右到左**（output → hidden）。这也是"前向传播 (forward propagation)"和"反向传播 (backward propagation)"名字的由来。

**把整章串起来的训练流程**（单个神经元是它的特例：只有一个节点）：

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
    **x 变一点，y 变多少：反向传播的直观想法**

    $$
    \begin{aligned}
    y&=x^2+x+7\\
    \Delta y&=(2x+1)\,\Delta x\\
    \Delta x&=\frac{\Delta y}{2x+1}
    \end{aligned}
    $$

    **小白解读**：$2x+1$ 是 $y=x^2+x+7$ 的导数，表示"x 每变一点点，y 大约变多少倍"。例如在 $x=1$ 处导数是 3：想让 y 增加 0.3，x 大约要增加 $0.3/3=0.1$（验算：$y(1)=9$，$y(1.1)=1.21+1.1+7=9.31$，确实增加了约 0.3）。

    神经网络里的道理一样：输出 y（或误差）由权重决定。知道了"误差应该减小多少"，再用导数（多层时用链式法则一层层往回传）算出"每个权重该改多少"，这就是**误差反向传播 (error backward propagation)** 中"优化 (optimization)"那一步的核心思想（[Slides 37–39](#s37)、[Slide 40](#s40)）。课件说这一步交给现成的优化工具，考试不要求手算。

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 定义 | 课件页 |
|---|---|---|
| Front：加权和 | $\text{net}=w_1x_1+w_2x_2+b=\sum_i w_ix_i+b$ | [9](#s9) |
| 阈值 / 阶跃函数 | $y=1$（若 $\text{net}\ge0$），$y=0$（若 $\text{net}<0$） | [12](#s12) |
| 线性 / 恒等函数 | $y=\text{net}$，变体 $y=a\cdot\text{net}$ | [10](#s10)、[13](#s13) |
| ReLU | $y=\text{net}$（若 $\text{net}\ge0$），否则 $0$；即 $\max(0,\text{net})$ | [14](#s14) |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$，值域 $(0,1)$，$\sigma(0)=0.5$ | [15](#s15) |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$，值域 $(-1,1)$，$\tanh(0)=0$ | [16](#s16) |
| 权重更新 | $w_i\leftarrow w_i+\alpha(d-y)x_i$ | [18](#s18) |
| 偏置更新 | $b\leftarrow b+\alpha(d-y)$ | [18](#s18) |
| epoch | 数据集中所有数据点各处理一次 = 1 个 epoch | [24](#s24) |
| 停止条件 | 例如 epoch 数达到 100 | [26](#s26) |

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
| 以为 Linear Function 是非线性激活函数 | 第 11 页标题写法有误，线性函数不是非线性的 |
| 以为反向是"先隐藏层再输出层" | 前向：隐藏 → 输出；反向：输出 → 隐藏 |

**5. 与其他章节的联系**

- [L08 分类](L08-classification.md)：同属监督学习的分类器；考题常要求先把类别标签数值化。
- [L09 SVM](L09-svm.md)：线性 SVM 的边界同样是 $w_1x_1+w_2x_2+b=0$，标签用 ±1 编码。2020 Final Q6 把"SVM 二次规划"和"单神经元 tanh 训练"放在同一题里。
- [L11 RNN](L11-rnn.md)：传统神经网络假设训练记录相互独立 (independent)，不能刻画记录之间的依赖（序列数据），所以需要 RNN。这是 2020 Final Q6(d)、2022 Final Q3(a) 的考点。LSTM/GRU 的门用 Sigmoid，候选值和输出用 tanh，本章 [Slide 15](#s15)、[Slide 16](#s16) 的计算要熟练。
- [L17 GNN](L17-gnn.md)：GCN 每一层也是"加权聚合 + 激活函数（如 Sigmoid）"，本质上就是本章神经元的推广。
