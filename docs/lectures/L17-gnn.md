# L17 · 图神经网络 (Graph Neural Network)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 17 · `17-graphNeuralNetwork.pptx` · 共 50 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2022 Q7(e) · 一层 GCN 更新节点 a、e 的嵌入，新距离 0.004764](../papers/final-2022.md#q7e)

## 本章导学 { #intro }

**这一章解决什么问题？**

前面学过的模型，输入都很“规整”：分类器（L08–L10）的输入是一行固定长度的属性向量；RNN（L11）的输入是一条按时间排好序的序列。但现实里大量数据天生就是**图 (graph)**：

- 社交网络：人是节点，好友关系是边；
- 分子：原子是节点，化学键是边；
- 网页：网页是节点，超链接是边（L15 的 PageRank / HITS 就在这种图上做）。

图有三个让普通神经网络“吃不下”的特点：

1. **节点数不固定**：这张图 7 个节点，另一张可能 7000 个；
2. **节点没有天然顺序**：把节点 a、b 的名字对调，图还是同一张图；
3. **每个节点的邻居数不同**：例图里 a 有 3 个邻居，b 只有 2 个。

**图神经网络 (Graph Neural Network, GNN)** 的做法是：给每个节点配一个向量，叫**嵌入 (embedding)**，然后一层一层地让每个节点做三件事：收集邻居发来的消息、把消息汇总、用汇总结果更新自己。经过 $l$ 层后，每个节点的向量里就融合了它周围的结构和属性信息，可以拿去做节点级、边级、图级的预测；把所有节点的向量“读出 (readout)”成一个向量，就得到整张图的嵌入。

**在课程中的位置**

- L16 的大纲（L16 Slide 22）把图这一大块分成 4 部分：1. Graph、2. Similarity、3. Graph Partitioning、4. **Graph Neural Network (GNN)**。本章就是第 4 部分。
- 本章的例图（7 个节点 a–g，带标签 k1/k2/k3）和 [L16 Slide 15](L16-graph-advanced.md#s15)、[L16 Slide 21](L16-graph-advanced.md#s21) 是同一张图。L16 里的 “vertex embedding distance” 和 “graph embedding distance” 要用到的嵌入，就是 GNN 产出的东西。
- 本章复用 L10 的激活函数（[L10 Slide 11](L10-neural-network.md#s11)–[Slide 16](L10-neural-network.md#s16)）和 L11 的 RNN / GRU（[L11 Slide 85](L11-rnn.md#s85)–[Slide 89](L11-rnn.md#s89)）。

**学习路线（按 slide 范围）**

| Slides | 小节 | 主要内容 |
|---|---|---|
| 1–9 | [预备工具](#sec-1-leakyrelu-softmax) | 激活函数回顾、**LeakyReLU**、**softmax**（含手算） |
| 10–14 | [GNN 是什么](#sec-1-what-is-gnn) | GNN 的定义、三类任务（节点级 / 边级 / 图级）、NN 与 RNN 回顾 |
| 15–18 | [图上的嵌入](#sec-1-graph-embeddings) | 例图；节点嵌入 $x$、边嵌入 $y$、图嵌入 $z_G$ |
| 19–25 | [GNN 整体结构](#sec-1-layers-readout) | $l$ 层逐层更新；**读出操作 (readout)** $R$ |
| 26–28 | [每层在做什么](#sec-1-aggregate-update) | 消息 $M^{(l)}$、**聚合 (aggregate)** $A^{(l)}$、**更新 (update)** $U^{(l)}$ |
| 29–30 | [MPNN](#sec-1-mpnn) | 求和 + 拼接 (concatenation) |
| 31–32 | [GCN](#sec-1-gcn) | 按度数归一化的加权求和 |
| 33–39 | [GAN（图注意力网络）](#sec-1-gat) | 与 GCN 的两点差别；注意力系数 $\alpha$ = softmax(LeakyReLU(…)) |
| 40–42 | [GraphSAGE](#sec-1-graphsage) | 采样邻居，可扩展到十亿级的图 |
| 43–49 | [RecGNN / GGNN](#sec-1-recgnn) | 与 GCN 的两点差别；各层共用模块；用 GRU 更新 |
| 50 | [总结](#sec-1-summary-models) | GCN、GAN 最流行；超大图用 GraphSAGE |

**需要的前置知识（都在第一次用到的地方就地补课）**

| 前置知识 | 在哪里补 |
|---|---|
| 神经元、净输入 net、激活函数（ReLU / sigmoid / tanh） | [Slide 3](#s3)、[Slide 5](#s5) |
| 指数函数 $e^x$ | [Slide 8](#s8) |
| 神经网络、可学习参数 (learnable parameter) | [Slide 12](#s12) |
| RNN（带环的网络）、GRU | [Slides 13–14](#s13)、[Slide 49](#s49) |
| 图的术语：节点、边、邻居集合 $N(v)$、度 $\lvert N(v)\rvert$、跳数 (hop) | [Slide 15](#s15) |
| 向量、嵌入、欧氏距离 | [Slides 16–18](#s16) |
| 矩阵乘向量 | [Slide 27](#s27) |
| 向量拼接 (concatenation) | [Slide 30](#s30) |

!!! tip "考试重要程度"
    - **2022 Final Q7(e)** 直接考了一层 **GCN** 的计算（给定 $W$、各节点上一层的嵌入、sigmoid，算两个节点的新嵌入，再算二者的欧氏距离），见 [2022 Final](../papers/final-2022.md)。
    - 2026 年 11 月 13 日的课堂板书专门演示了：readout 的 max / avg、MPNN 的拼接求和、sigmoid 逐元素作用、$W$ 与拼接向量的点积、GraphSAGE 从 100 个邻居里采样 10 个。这些都是很可能出计算题的点。
    - 学长版 cheat sheet 记了 LeakyReLU 和 softmax 的公式。
    - 预计题型：**计算题**（GCN / MPNN / GraphSAGE / GAN 一层的 $\text{agg}_a^{(l)}$ 和 $x_a^{(l)}$、softmax、readout）；**简答题**（三类任务各举一例；GCN vs GAN 两点差别；RecGNN vs GCN 两点差别；GraphSAGE 为什么可扩展）。

!!! info "一句话记住本章"
    GNN = 每层每个节点“**收消息 (M) → 汇总 (A) → 更新自己 (U)**”，重复 $l$ 层，最后用**读出 (R)** 得到整图向量。五个模型的区别，只在于 M、A、U 各自怎么选。

---

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### Slide 1 · 封面：图神经网络 (GNN) { #s1 }

![L17 Slide 1](../assets/slides/L17/s001.jpg){ .slide loading=lazy }

封面：COMP5331 第 17 讲 **Graph Neural Network (GNN)，图神经网络**，Raymond Wong 编写并讲授。页脚的 “GNN” 是本讲每页都有的章节名。

### Slide 2 · 先介绍后面要用的概念 { #s2 }

![L17 Slide 2](../assets/slides/L17/s002.jpg){ .slide loading=lazy }

“Before we describe graph neural network (GNN) models, let us introduce some concepts which will be used later.”

正式讲 GNN 之前，先补两个小工具：**LeakyReLU**（[Slides 4–6](#s4)）和 **softmax**（[Slides 7–9](#s7)）。为什么先讲？因为 [Slide 39](#s39) 的图注意力网络 (GAN) 里，注意力系数的公式就是

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left(\ldots\right)\right)
$$

两个工具都会用到。

### Slide 3 · 回顾：已学过的五种激活函数 { #s3 }

![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：在 “neural network” 一章（L10）我们学过这些激活函数 (activation function)：阈值函数 / 阶跃函数 / 硬限幅器 (Threshold / Step Function / Hard Limiter)、线性函数（恒等函数）(Linear / Identity Function)、整流线性单元 (ReLU)、Sigmoid 函数、tanh 函数。

!!! note "前置知识：神经元、净输入 net 与激活函数"
    神经网络里的一个**神经元 (neuron)** 做两步：

    1. 先算**净输入 (net input)**：把输入向量 $(x_1,\ldots,x_n)$ 和权重 $(w_1,\ldots,w_n)$ 做加权求和再加偏置，$\text{net}=w_1x_1+\cdots+w_nx_n+b$；
    2. 再把 net 送进**激活函数** $f$，得到输出 $y=f(\text{net})$。

    激活函数的作用是引入**非线性**。如果全是线性函数，叠多少层都等价于一层线性变换，学不出复杂的关系。

    **作用在向量上时，激活函数逐个分量 (element-wise) 计算**。老师 11 月 13 日板书的例子：

    $$
    \sigma\left(\begin{bmatrix}0.1\\0.2\end{bmatrix}\right)=\begin{bmatrix}\sigma(0.1)\\\sigma(0.2)\end{bmatrix}=\begin{bmatrix}0.5250\\0.5498\end{bmatrix}
    $$

    本章 GNN 公式里的 $\sigma(\cdot)$ 全都作用在向量上，算的时候就是对每个分量分别求 sigmoid。

| 激活函数 | 公式 | 值域 | 出处 |
|---|---|---|---|
| Threshold / Step / Hard Limiter | $y=1$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$） | $\{0,1\}$ | [L10 Slide 12](L10-neural-network.md#s12) |
| Linear (Identity) | $y=\text{net}$ | 全体实数 | [L10 Slide 13](L10-neural-network.md#s13) |
| ReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$），即 $y=\max(0,\text{net})$ | $[0,+\infty)$ | [L10 Slide 14](L10-neural-network.md#s14) |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | [L10 Slide 15](L10-neural-network.md#s15) |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | [L10 Slide 16](L10-neural-network.md#s16) |

本章 GNN 的更新公式里经常出现 $\sigma(\cdot)$。课件没有明说 $\sigma$ 是哪一个，但课堂板书（“σ : sigmoid function”）和 2022 Final 的官方解答都把它当作 **sigmoid**。考试没特别说明时，就按 sigmoid 算。

### Slide 4 · 新的激活函数 LeakyReLU：ReLU 的变体 { #s4 }

![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

“We will learn one additional activation function called ‘LeakyReLU’. It is just a variation of ReLU.”

在上面五种之外再加一种：**LeakyReLU（带泄漏的 ReLU）**，它只是 ReLU 的一个小改动。下一页先复习 ReLU，再下一页对比 LeakyReLU。

### Slide 5 · 复习 ReLU (Rectified Linear Unit) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\0 & \text{if net}<0\end{cases}
$$

!!! warning "课件显示问题"
    课件上第一行写成 “if net 0”，中间的 **≥** 符号因为字体缺失没有显示出来（L10 Slide 14 也一样），应读作 “if net ≥ 0”。

**图像怎么读**：横轴是 net，纵轴是 y。

- net < 0 时，蓝线贴在横轴上（y = 0）；
- net ≥ 0 时，蓝线从原点出发、斜率为 1。图中虚线标出：横坐标取 $a$ 时，纵坐标也是 $a$，也就是“输入多少就输出多少”。

**例子**：$\operatorname{ReLU}(2.5)=2.5$，$\operatorname{ReLU}(0)=0$，$\operatorname{ReLU}(-3)=0$，$\operatorname{ReLU}(-100)=0$。

!!! info "直观理解：ReLU 的缺点（补充，为下一页做铺垫）"
    - **负数全被压成 0，信息丢了**：$-3$ 和 $-100$ 输出一样，后面的计算分不出两者谁“更负”。
    - **负半轴斜率为 0**：训练时梯度为 0，权重得不到更新。如果某个神经元的 net 总是负的，它就“死掉”了，即所谓 dying ReLU。

    LeakyReLU 就是为了解决这两个问题。

### Slide 6 · LeakyReLU 的定义 { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

**这一页在说什么**

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\m\cdot\text{net} & \text{if net}<0\end{cases}
$$

气泡框写着：“**m is a small positive value.**”（“positive” 是红字强调）。这一页的 “if net 0” 同样缺了 ≥。

**图像怎么读**：net ≥ 0 的部分和 ReLU 一模一样（过原点、斜率 1，虚线仍标出 $(a,a)$）。区别在 net < 0 的部分：蓝线不再贴着横轴，而是从原点向左下方延伸的一条很平缓的直线，斜率为 $m$。这就是名字里 “leaky（泄漏）” 的意思：负数没有被完全截断，而是“漏”出一点点。

**手算对比**（$m$ 取 0.01 和 0.2 两种值；课件没给具体数值。补充：GAN 原论文里取 $m=0.2$）

| net | ReLU | LeakyReLU（$m=0.01$） | LeakyReLU（$m=0.2$） |
|---|---|---|---|
| 3 | 3 | 3 | 3 |
| 0 | 0 | 0 | 0 |
| −1 | 0 | −0.01 | −0.2 |
| −10 | 0 | −0.1 | −2 |

看最后两行：ReLU 把 −1 和 −10 都变成 0，分不出大小；LeakyReLU 保留了顺序（−0.2 > −2）。

!!! info "为什么 GNN 里要用 LeakyReLU？"
    在 [Slide 39](#s39) 的 GAN 中，先用 LeakyReLU 处理每个邻居的“原始注意力分数”，再送进 softmax。如果用 ReLU，所有负分数都变成 0，softmax 之后这些邻居得到**完全相同**的权重 $e^0=1$，模型就无法区分“有点不重要”和“非常不重要”的邻居。用 LeakyReLU，负分数之间的大小差异得以保留。

!!! warning "易错点"
    - **$m$ 本身是正数**（small **positive** value）。当 net < 0 时，输出 $m\cdot\text{net}$ 是一个绝对值很小的**负数**。学长 cheat sheet 写成 “m (small neg value)”，这是错的。
    - 等价写法（$0<m<1$ 时）：$\operatorname{LeakyReLU}(\text{net})=\max(m\cdot\text{net},\ \text{net})$。
    - 两个极端：$m=0$ 时退化成 ReLU；$m=1$ 时变成线性函数 $y=\text{net}$。

!!! tip "考点"
    可能考：写出 LeakyReLU 的定义，或给 net 和 $m$ 求输出。

    English: *LeakyReLU is a variation of ReLU: y = net if net ≥ 0, and y = m · net if net < 0, where m is a small positive value. Unlike ReLU, it does not map all negative inputs to 0.*

### Slide 7 · 引入 softmax { #s7 }

![L17 Slide 7](../assets/slides/L17/s007.jpg){ .slide loading=lazy }

“Next, we will learn a popular function called ‘softmax’.” 接下来学一个很常用的函数 softmax：它把一组任意实数分数变成一组**加起来等于 1 的权重 / 概率**。

### Slide 8 · softmax 的定义 { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

**这一页在说什么**

- 假设有 $k$ 个可能的结果 (outcomes)；
- 每个结果有一个对应的“重要性”分数 (“important” score)：$s_1,s_2,\ldots,s_k$（课件写 “correspondence ‘important’ scores”，意思是 corresponding importance scores）；
- softmax 定义为

$$
\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}
$$

!!! note "前置知识：指数函数 $e^x$"
    - $e\approx2.718$ 是自然常数（欧拉数，Euler's number），$e^x$ 是以 $e$ 为底的指数函数。计算器上一般是 `SHIFT` + `ln` 键。
    - 三条性质：**$e^x>0$ 恒成立**（不管 $x$ 正负）；**单调递增**（$x$ 越大 $e^x$ 越大）；$e^0=1$。
    - 运算法则：$e^{a+b}=e^a\cdot e^b$。
    - 常用值：$e^1=2.718282$，$e^2=7.389056$，$e^3=20.085537$，$e^{-1}=0.367879$。

**为什么要这样设计？（逐条看性质）**

1. **每个输出都在 (0, 1) 之间**：分子 $e^{s_i}>0$，分母是所有正数之和，比分子大（$k\ge2$ 时）。
2. **所有输出加起来等于 1**：$\sum_i\frac{e^{s_i}}{\sum_j e^{s_j}}=\frac{\sum_i e^{s_i}}{\sum_j e^{s_j}}=1$。因此可以当成概率分布或权重来用。
3. **保持大小顺序**：$e^x$ 单调递增，分数越大，softmax 值越大。
4. **“软”的最大值**：分数最大的那个拿到最多的权重，但其他结果的权重不为 0。这和 max（最大者拿 1，其余拿 0）不同，所以叫 soft-max。指数还会**放大差距**：分数差 1，权重就差 $e\approx2.7$ 倍。
5. **平移不变（补充）**：所有分数同时加一个常数 $c$，结果不变：

$$
\frac{e^{s_i+c}}{\sum_{j}e^{s_j+c}}=\frac{e^{c}\,e^{s_i}}{e^{c}\sum_{j}e^{s_j}}=\frac{e^{s_i}}{\sum_{j}e^{s_j}}
$$

!!! info "为什么不直接用 $s_i/\sum_j s_j$ 归一化？"
    因为分数可能是负数或 0。比如分数 $(-1,2)$：直接归一化得 $-1/(-1+2)=-1$，出现了负“概率”，没有意义；分数之和为 0 时还会出现除以 0。softmax 先取指数，保证全部为正：$e^{-1}/(e^{-1}+e^{2})=0.367879/7.756935=0.0474$，另一个是 $0.9526$，合法且保持了大小顺序。

!!! tip "考点"
    English: *Given k possible outcomes with importance scores s₁, …, s_k, softmax(s_i) = e^{s_i} / Σ_{j=1}^{k} e^{s_j}. The outputs are positive and sum to 1, so they can be used as probabilities / weights.*

### Slide 9 · softmax 手算例子 { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

**题目**：4 个可能的结果，$s_1=0.5$，$s_2=0.2$，$s_3=0.3$，$s_4=0.8$。课件算出

$$
\operatorname{softmax}(s_1)=\frac{e^{s_1}}{e^{s_1}+e^{s_2}+e^{s_3}+e^{s_4}}=\frac{e^{0.5}}{e^{0.5}+e^{0.2}+e^{0.3}+e^{0.8}}=0.2558
$$

**逐步手算（并把另外三个也算出来核对）**

Step 1：算每个指数。

| $i$ | $s_i$ | $e^{s_i}$ |
|---|---|---|
| 1 | 0.5 | 1.648721 |
| 2 | 0.2 | 1.221403 |
| 3 | 0.3 | 1.349859 |
| 4 | 0.8 | 2.225541 |
| 合计 | | **6.445524** |

Step 2：每个除以总和。

$$
\begin{aligned}
\operatorname{softmax}(s_1)&=1.648721/6.445524=0.255793\approx0.2558\\
\operatorname{softmax}(s_2)&=1.221403/6.445524=0.189496\\
\operatorname{softmax}(s_3)&=1.349859/6.445524=0.209426\\
\operatorname{softmax}(s_4)&=2.225541/6.445524=0.345285
\end{aligned}
$$

Step 3：核对总和：$0.255793+0.189496+0.209426+0.345285=1.000000$。

结论：课件的 **0.2558 正确**。大小顺序 $s_4>s_1>s_3>s_2$ 被保留。分数最高的 $s_4=0.8$ 只拿到 34.5%，而不是 100%，这就是“软”最大值的意思。

!!! warning "易错点"
    - 分母要把**所有** $k$ 个 $e^{s_j}$ 都加上，**包括** $e^{s_i}$ 自己。
    - 是 $e^{s_i}$，不是 $s_i$ 本身。不要把 $0.5/(0.5+0.2+0.3+0.8)=0.2778$ 当成答案。
    - 计算器要用 $e^x$ 键，中间结果至少保留 4–6 位小数，最后再四舍五入。

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### Slide 10 · GNN：对图的所有属性做“可优化的变换” { #s10 }

![L17 Slide 10](../assets/slides/L17/s010.jpg){ .slide loading=lazy }

**这一页在说什么**

- 现在开始讲 GNN。给定一张图时，可以用 GNN 来对它建模 (model it)。
- 例子：**社交网络 (social network)**、**分子数据 (molecular data)**、**网页数据 (web data)**。
- 定义：*A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*

**逐词拆解这个定义**

| 关键词 | 含义 |
|---|---|
| optimizable（可优化的） | 变换里有**可学习参数**（后面的 $W^{(l)}$、$u^{(l)}$ 等），可以用训练数据通过反向传播 + 梯度下降来调，和 L10 训练神经网络一样 |
| transformation（变换） | 输入一组向量，输出一组新向量 |
| all attributes of the graph | 图上所有挂着的信息：**节点 (nodes)** 的属性、**边 (edges)** 的属性、**全局上下文 (global-context)**，也就是整张图的属性。分别对应 [Slide 16](#s16) 的节点嵌入 $x$、边嵌入 $y$、图嵌入 $z_G$ |
| preserves graph properties（保持图的性质） | 变换只改各个节点 / 边 / 图上挂的**向量**，**不改图的连接结构**：谁和谁相连，变换前后完全一样 |

!!! info "补充：定义的出处与“保持图的性质”的深层含义"
    这句定义来自 Distill 的文章 *A Gentle Introduction to Graph Neural Networks*（2021）。原文写的是 “…that preserves graph **symmetries (permutation invariances)**”。意思是：节点编号的先后顺序是人为定的，把 a、b 的编号对调，图本身没变，GNN 的输出也不应改变（每个节点得到的向量随节点一起“搬家”，整图向量完全不变）。后面所有模型都用**求和 / 平均 / 最大值**这类“与顺序无关”的运算汇总邻居，就是为了满足这一点。

三个例子各自的节点和边：

| 数据 | 节点 | 边 |
|---|---|---|
| social network | 用户 | 好友 / 关注关系 |
| molecular data | 原子 | 化学键 |
| web data | 网页 | 超链接（L15） |

### Slide 11 · GNN 能做的三类任务 { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：有了 GNN 模型，就可以做不同层级的任务。

| 任务 | 课件原话 | 通俗解释 / 例子 | 主要用哪个嵌入 |
|---|---|---|---|
| **Node-level task（节点级）** | To predict whether a node is in one group | 给单个节点分类。例：判断某用户是否属于“诈骗账号”这一组；预测例图中某节点的标签是不是 k1 | 该节点的嵌入 $x_v^{(l)}$ |
| **Edge-level task（边级）** | To predict whether two nodes are connected with strong strength | 判断两个节点之间的关系强不强、会不会相连。例：好友推荐，即 a 和 c 会不会成为好朋友 | 两个端点的嵌入（或边嵌入 $y_{uv}$） |
| **Graph-level task（图级）** | To predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein) | 给**整张图**分类。例：一个分子（整张图）是不是某种蛋白质 | 图嵌入 $z_G$（[Slide 25](#s25) 的 readout） |

!!! tip "考点"
    简答题可能问：*Describe three kinds of tasks that a GNN can perform and give an example of each.*

    答题要点（English）：

    - *Node-level task: to predict whether a node is in one group (e.g., whether a user in a social network is a fraudster).*
    - *Edge-level task: to predict whether two nodes are connected with strong strength (e.g., whether two users will become close friends).*
    - *Graph-level task: to predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein).*

### Slide 12 · 回顾：普通神经网络 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：一个黄色方框 “Neural Network”。左边输入 $x_1$（气泡：**Input vector**，输入向量），右边输出 $y_1$（气泡：**Output attribute**，输出属性 / 目标属性）。

**为什么放在这里**：提醒我们普通神经网络的输入是**一个固定长度的向量**，输出是一个目标属性。图却不是固定长度的向量：节点数可变、没有顺序、邻居数各不相同，没法直接塞进这个方框。GNN 要解决的正是“图怎么喂进神经网络”。

!!! note "前置知识：神经网络与“可学习参数”（L10 回顾）"
    - 神经网络由多层神经元组成。每个神经元做“加权求和 + 激活函数”（见 [Slide 3](#s3)）。
    - **可学习参数 (learnable parameter)**：网络里的权重 $w$、偏置 $b$ 等数字。训练开始时随机初始化，然后用训练数据反复做两步：**前向传播**算出预测，**误差反向传播 (backpropagation)** 配合**梯度下降 (gradient descent)** 调整参数，使预测误差变小。
    - 本章公式中凡是标注 “learnable parameter” 的东西（$W^{(l)}$、$u^{(l)}$），都是这样学出来的。**考试计算题里这些参数会直接给出数值**，你只需要做前向计算。

### Slides 13–14 · 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }
    ![L17 Slide 14](../assets/slides/L17/s014.jpg){ .slide loading=lazy }

**第 13 页**：方框换成 “Recurrent Neural Network (RNN)”，方框外多了一条从输出端绕回输入端的环线，气泡写着 “**Neural Network with a Loop**”（带环的神经网络）。输入仍是 $x_1$（Input vector），输出仍是 $y_1$（Output attribute）。

**第 14 页**：同一张图的精简版，方框只写 “RNN”，环线不变。两页内容相同，所以合并讲。

**“环”是什么意思（L11 回顾）**：RNN 处理序列数据（按时间戳 $t=1,2,3,\ldots$ 到来的记录）。每个时间戳都用**同一个** RNN 模块，并把上一时刻的输出 / 状态“绕回来”作为这一时刻的额外输入，所以能“记住”之前的信息。详见 [L11](L11-rnn.md)。

**为什么在 GNN 一章回顾 RNN**

1. **类比**：RNN 让同一个模块沿着时间重复使用，从而处理任意长度的序列；GNN 让同样的“聚合 + 更新”在每个节点上使用，从而处理任意大小、任意形状的图。
2. **伏笔**：后面的 **RecGNN**（[Slides 44–49](#s44)）在所有层用**同一个**模块，就像 RNN 在所有时间戳用同一个单元。它的实例 GGNN 还直接用 L11 的 **GRU** 来做更新。

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### Slide 15 · 例图：7 个带标签的节点 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：一张无向图，7 个节点 a、b、c、d、e、f、g（黄色圆圈），8 条边。每个节点旁有一个粉色小框，是它的**标签 (label)**：

- a：k1，b：k2，c：k1，d：k3，e：k2，f：k1，g：k2。

8 条边：a–b、b–c、c–e、a–d、d–e、a–f、f–g、g–e。

这张图和 [L16 Slide 15 / Slide 21](L16-graph-advanced.md#s15) 是同一张。在 L16 里，k1/k2/k3 是顶点标签 (vertex label)，用于图相似度（最大公共子图、图编辑距离）。在这里可以把它们理解为节点的类别属性，比如分子里的原子种类；节点级任务就可以是“预测某个节点的标签”（推测）。本章后面所有例子都在这张图上讲，重点是节点 a。

!!! note "前置知识：图的基本术语"
    - **图 (graph)** $G=(V,E)$：$V$ 是节点（顶点 vertex / node）集合，$E$ 是边 (edge) 集合。本图是**无向图**：a–b 既表示 a 连着 b，也表示 b 连着 a。
    - **邻居集合 (neighborhood)** $N(v)$：和 $v$ 直接有边相连的节点集合。课件 [Slide 27](#s27) 写的 $N(a)=\{b,d,f\}$ 就是它。
    - **度 (degree)** $\lvert N(v)\rvert$：邻居个数。GCN 的公式里要用。
    - **跳数 (hop) / 最短距离**：从一个节点走到另一个节点最少经过几条边。
    - 有向图（2022 Final 考过）里，课程官方解答把 $N(v)$ 取为**指向 $v$ 的节点**（入邻居），度也按这个集合的大小算。

本图每个节点的邻居和度（后面 GCN 计算要用，建议抄在草稿纸上）：

| 节点 $v$ | 标签 | $N(v)$ | 度 $\lvert N(v)\rvert$ |
|---|---|---|---|
| a | k1 | {b, d, f} | 3 |
| b | k2 | {a, c} | 2 |
| c | k1 | {b, e} | 2 |
| d | k3 | {a, e} | 2 |
| e | k2 | {c, d, g} | 3 |
| f | k1 | {a, g} | 2 |
| g | k2 | {e, f} | 2 |

核对：度之和 $3+2+2+2+3+2+2=16=2\times8$（每条边被两端各算一次），没有漏边。

### Slides 16–18 · 三种嵌入：节点嵌入 x、边嵌入 y、图嵌入 z_G { #s16 }
<span id="s17"></span><span id="s18"></span>

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–18 页原图（逐步展示）"
    ![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }
    ![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }
    ![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

**第 16 页**：同一张图，标签框换成了三种颜色的嵌入：

- **绿色框（节点嵌入 node embedding）**：每个节点一个，$x_a,x_b,x_c,x_d,x_e,x_f,x_g$，共 7 个；
- **蓝色框（边嵌入 edge embedding）**：每条边一个，$y_{ab},y_{bc},y_{ce},y_{ad},y_{de},y_{af},y_{fg},y_{eg}$，共 8 个，正好对应 8 条边；
- **粉色框（图嵌入 graph embedding）**：整张图只有一个，$z_G$，画在图的右下方。

右上的绿色文本框（三个红箭头）：*There are different types of embedding. 1. Node embedding 2. Edge embedding 3. Graph embedding.*

**第 17 页**：与第 16 页完全相同，只是去掉了文本框。

**第 18 页**：**蓝色的边嵌入全部去掉**，只剩 7 个节点嵌入和 $z_G$。这说明本章接下来**只关注节点嵌入和图嵌入**：GNN 一层层更新节点嵌入，最后由节点嵌入得到 $z_G$。课件讲的五个模型都没有用到边嵌入。

!!! note "前置知识：向量、嵌入与距离"
    - **向量 (vector)**：一列有序的实数，例如 $(0.2,0.3,0.5)$ 是 3 维向量。
    - **嵌入 (embedding)**：用一个 $d$ 维实数向量来“代表”一个对象（节点、边或整张图）。目标是**相似的对象，向量也接近**。
    - 衡量“接近”最常用**欧氏距离 (Euclidean distance)**。老师 11 月 13 日板书的例子：节点 a 的嵌入 $(0.2,0.3,0.5)$，节点 e 的嵌入 $(0.1,0.2,0.6)$，

    $$
    \text{dist}(a,e)=\sqrt{(0.2-0.1)^2+(0.3-0.2)^2+(0.5-0.6)^2}=\sqrt{0.03}=0.1732
    $$

    - 这就是 [L16 Slide 15](L16-graph-advanced.md#s15) 的 vertex embedding distance；两张图的 $z_G$ 之间的距离就是 [L16 Slide 21](L16-graph-advanced.md#s21) 的 graph embedding distance。
    - 板书还举了 Ray (100, 40) 和 Mary (40, 90)，两维分别是 Computer 和 History 的分数，说明一个**特征向量**本身就可以当作初始嵌入（见 [Slide 21](#s21)）。

!!! tip "考点"
    English: *There are three types of embedding: node embedding (one vector per node), edge embedding (one vector per edge) and graph embedding (one vector for the whole graph, z_G).*

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### Slides 19–20 · 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L17 Slide 19](../assets/slides/L17/s019.jpg){ .slide loading=lazy }
    ![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

**第 19 页（黑盒视角）**：顶部一个大黄框 “GNN”。

- 左边输入：一叠绿色框 $x_a^{(0)},x_b^{(0)},\ldots,x_g^{(0)}$，即所有节点的**初始**嵌入；
- 右边输出：一叠绿色框 $x_a^{(l)},x_b^{(l)},\ldots,x_g^{(l)}$，即所有节点的**最终**嵌入；下面还有粉色的 $z_G$。
- 下方仍是例图，节点上挂着 $x_a,\ldots,x_g$，右下有 $z_G$。

**第 20 页（拆开黑盒）**：黄框里面是 $l$ 个蓝色的层串起来：

```text
{x_a(0),...,x_g(0)} -> Layer 1 -> {x(1)} -> Layer 2 -> {x(2)} -> ... -> {x(l-1)} -> Layer l -> {x(l)}  ->  z_G
```

**记号**：上标 $(k)$ 表示“经过 $k$ 层之后”的嵌入。$x_a^{(0)}$ 是节点 a 的初始嵌入，$x_a^{(1)}$ 是过完第 1 层后的嵌入，……，$x_a^{(l)}$ 是过完全部 $l$ 层后的最终嵌入。

**要点**

1. 每一层的输入是**所有节点**上一层的嵌入，输出是**所有节点**的新嵌入。节点个数不变，图的连接结构也不变，只是每个节点上的向量被更新了（呼应 [Slide 10](#s10) 的 “preserves graph properties”）。
2. 最终的节点嵌入 $x_v^{(l)}$ 可直接用于节点级任务；把它们汇总成 $z_G$ 后可用于图级任务（[Slide 25](#s25)）。

!!! warning "易错点：字母 l 的两种用法"
    在这几页里，$l$ 是**总层数**（最后一层叫 Layer $l$）。从 [Slide 26](#s26) 开始，公式里的 $l$ 又被当作“**当前正在算的第 $l$ 层**”，例如 $x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\ldots)$ 对任意一层都成立。读公式时把 $l$ 理解为“某一层”，把 $l-1$ 理解为“它的前一层”即可。另外注意小写字母 l 和数字 1 别看混。

### Slides 21–24 · 逐层动画：嵌入一层一层被更新 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L17 Slide 24](../assets/slides/L17/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }
    ![L17 Slide 22](../assets/slides/L17/s022.jpg){ .slide loading=lazy }
    ![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }
    ![L17 Slide 24](../assets/slides/L17/s024.jpg){ .slide loading=lazy }

这 4 页是同一个动画，每页在黄框里多画一层，图中节点旁的嵌入上标随之变化：

| 页 | 黄框里画出的部分 | 图中节点嵌入 | 蓝色说明框原文 |
|---|---|---|---|
| 21 | 空（只有输入 $x^{(0)}$） | $x_a^{(0)},\ldots,x_g^{(0)}$ | *Initially, each node has an initialized embedding vector (which could be the feature vector or a randomized vector).* |
| 22 | Layer 1 → $x^{(1)}$ | $x_a^{(1)},\ldots,x_g^{(1)}$ | *After we process one layer of the GNN network, the embedding vector of each node is updated.* |
| 23 | Layer 1, Layer 2 → $x^{(2)}$ | $x_a^{(2)},\ldots,x_g^{(2)}$ | *After we process one additional layer of the GNN network (i.e., two layers), the embedding vector of each node is updated again.* |
| 24 | Layer 1, Layer 2, …, → $x^{(l-1)}$ | $x_a^{(l-1)},\ldots,x_g^{(l-1)}$ | *After we process l-1 layers of the GNN network, the embedding vector of each node is updated again.* |

**初始嵌入从哪来（第 21 页）**：两种选择。

- **特征向量 (feature vector)**：节点本身有属性就直接用。例如用户的 (年龄, 收入)，或板书里 Ray 的 (Computer, History) = (100, 40)。也可以把标签编码成向量（补充例：k1 → (1,0,0)，k2 → (0,1,0)，k3 → (0,0,1)，即 one-hot 编码）。
- **随机向量 (randomized vector)**：没有可用的属性时随机初始化，让 GNN 通过图结构去学。

!!! info "直观理解：多一层，就多看一跳（补充）"
    每一层里，节点只从**直接邻居**收集信息（[Slide 27](#s27)）。因此：

    - 过完 1 层，$x_a^{(1)}$ 只可能受 a 的 1 跳邻居 {b, d, f} 影响；
    - 过完 2 层，邻居的邻居的信息也传过来了，$x_a^{(2)}$ 可能受所有 2 跳以内的节点影响；
    - 一般地，$x_v^{(k)}$ 只可能受到与 $v$ 距离不超过 $k$ 跳的节点影响。

    在例图上数一数：

    | 起点 | 1 跳 | 2 跳 | 3 跳 | 覆盖全图需要的层数 |
    |---|---|---|---|---|
    | a | b, d, f | c（a–b–c）、e（a–d–e）、g（a–f–g） | — | 2 |
    | c | b, e | a（c–b–a）、d（c–e–d）、g（c–e–g） | f（c–b–a–f） | 3 |

    所以层数 $l$ 决定了每个节点“视野”的大小。补充：层数太多时，各节点的嵌入会越来越像（over-smoothing）。2022 Final Q7 中，过一层 GCN 后两节点嵌入的距离从 0.721 缩到 0.0048，就是这种“抹平”效果的体现。

### Slide 25 · 读出操作 (Readout)：由节点嵌入得到图嵌入 { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

**这一页在说什么**

- 黄框里 $l$ 层全部画完，右侧输出 $x_a^{(l)},\ldots,x_g^{(l)}$ 和 $z_G$；图中节点嵌入变为 $x_v^{(l)}$。
- 说明框 1：*After we process l layers of the GNN network, the embedding vector of each node is updated again.*
- 说明框 2：*We want to generate the graph embedding vector according to all node embedding vectors.*
- 气泡：*This operation is called a **readout** operation denoted by R.*
- 公式：

$$
z_G=R\left(\{x_i^{(l)}\mid i\text{ is a node}\}\right)
$$

- 左下气泡：*R could be max, min, avg and a neural network model.* 这里的 “and” 应理解为 “or”：$R$ 可以取最大、最小、平均，或者一个神经网络。

**max / min / avg 怎么算：逐维 (element-wise) 计算**

老师 11 月 13 日板书的例子：$x_a^{(l)}=(0.1,0.2)$，$x_b^{(l)}=(0.3,0.4)$。

| $R$ | 计算 | $z_G$ |
|---|---|---|
| max | $(\max(0.1,0.3),\ \max(0.2,0.4))$ | $(0.3,\ 0.4)$ |
| avg | $\left(\frac{0.1+0.3}{2},\ \frac{0.2+0.4}{2}\right)$ | $(0.2,\ 0.3)$ |
| min（板书没写，按同样方法） | $(\min(0.1,0.3),\ \min(0.2,0.4))$ | $(0.1,\ 0.2)$ |
| neural network | 把 $x_a^{(l)}$、$x_b^{(l)}$ 都输入一个神经元 / 神经网络，其输出就是 $z_G$ | 取决于网络参数 |

再加一个能看出“逐维”的例子（补充）：三个节点 $(0.1,0.2)$、$(0.3,0.4)$、$(0.5,0.0)$。

- max = $(0.5,\ 0.4)$：第 1 维来自第三个向量，第 2 维来自第二个向量，结果**不是**其中任何一个原向量；
- min = $(0.1,\ 0.0)$；
- avg = $\left(\frac{0.9}{3},\ \frac{0.6}{3}\right)=(0.3,\ 0.2)$。

!!! info "为什么 R 选 max / min / avg 这类运算？（补充）"
    图的节点没有先后顺序（[Slide 10](#s10)）。max、min、avg（以及 sum）的结果与输入顺序无关，所以同一张图无论怎么给节点编号，都得到同一个 $z_G$。另外它们对任意多个节点都能算，输出维度固定（等于节点嵌入的维度），因此不同大小的图都能变成同样长度的 $z_G$，方便接分类器做图级任务，或算图与图之间的嵌入距离（L16 Slide 21）。

!!! warning "易错点"
    - max 是**每一维分别取最大**，不是“选范数最大的那个向量”。板书例子两者恰好相同，只是因为 $x_b$ 每一维都比 $x_a$ 大。
    - readout 用的是**最后一层**的嵌入 $x_i^{(l)}$，不是初始的 $x_i^{(0)}$。

!!! tip "考点"
    English: *A readout operation R generates the graph embedding z_G from all node embeddings after the last layer: z_G = R({x_i^(l) | i is a node}). R could be max, min, avg or a neural network model.* 计算题：给出若干节点的最终嵌入，求 max / avg / min readout。

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### Slide 26 · 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

**这一页在说什么**：每个节点的嵌入，都根据**该节点的邻域 (neighborhood)**，用下面两个操作来更新：

- **Aggregate operation（聚合操作）**，记为 $A^{(l)}$；
- **Update operation（更新操作）**，记为 $U^{(l)}$；

其中 $l$ 是网络的层号 (level number)。上标 $(l)$ 说明**每一层可以有自己的** $A$ 和 $U$（这一点在比较 GCN 与 RecGNN 时很关键，见 [Slide 44](#s44)）。

!!! info "直观理解：开会征求意见"
    你（节点 a）想更新自己对某件事的看法：

    1. **聚合**：先听每个朋友（邻居）的意见，把这些意见汇总成一份“综合意见”；
    2. **更新**：再把自己原来的看法和“综合意见”结合起来，形成新看法。

    所有人**同时**这样做一轮，就是 GNN 的一层；做 $l$ 轮，就是 $l$ 层。

### Slide 27 · 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

**这一页在说什么**

- 顶部黄框里的 **Layer $l$** 被橙色虚线圈出：现在放大看“第 $l$ 层内部在做什么”。
- 下方图中的节点嵌入都是上一层的值 $x_v^{(l-1)}$。节点 **a 被橙色虚线圈出**，气泡：*This node embedding will be updated according to the neighborhood of node a, denoted by N(a).* 另一个小框：$N(a)=\{b,d,f\}$。
- 三个**红色箭头**分别从 b、d、f 指向 a，箭头上标着三条**消息 (message)**：$M^{(l)}(x_b^{(l-1)},x_a^{(l-1)})$、$M^{(l)}(x_d^{(l-1)},x_a^{(l-1)})$、$M^{(l)}(x_f^{(l-1)},x_a^{(l-1)})$。
- 右侧两个粉色标题和公式：

**Aggregate operation**

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}\right)
$$

**Update operation**

$$
x_a^{(l)}=U^{(l)}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

**三个零件分别做什么**

| 零件 | 输入 | 输出 | 作用 |
|---|---|---|---|
| 消息函数 $M^{(l)}$ | 邻居 $j$ 的旧嵌入 $x_j^{(l-1)}$、自己的旧嵌入 $x_a^{(l-1)}$ | 一条消息（向量） | 邻居 $j$ 要“告诉” a 什么。可以同时依赖发送方和接收方 |
| 聚合函数 $A^{(l)}$ | 所有邻居发来的消息组成的**集合** | 一个向量 $\text{agg}_a^{(l)}$ | 把个数不定的消息汇总成一个固定长度的向量；应与顺序无关（求和、平均等） |
| 更新函数 $U^{(l)}$ | 自己的旧嵌入 $x_a^{(l-1)}$ 和 $\text{agg}_a^{(l)}$ | 新嵌入 $x_a^{(l)}$ | 结合“自己原来是什么”和“邻居告诉我什么” |

```text
  x_b(l-1) --M(l)(x_b, x_a)--\
  x_d(l-1) --M(l)(x_d, x_a)---->  A(l)  -->  agg_a(l) --\
  x_f(l-1) --M(l)(x_f, x_a)--/                           U(l) -->  x_a(l)
                                         x_a(l-1) ------/
```

**把公式对节点 a 完全展开**

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\{M^{(l)}(x_b^{(l-1)},x_a^{(l-1)}),\ M^{(l)}(x_d^{(l-1)},x_a^{(l-1)}),\ M^{(l)}(x_f^{(l-1)},x_a^{(l-1)})\}\right)
$$

同理，节点 e 的 $N(e)=\{c,d,g\}$，它的集合里是来自 c、d、g 的三条消息。c、e、g 不是 a 的邻居，**在这一层不直接影响** $x_a^{(l)}$（它们的信息要通过更多层间接传过来，见 [Slides 21–24](#s21)）。

**同步更新**：同一层里，所有节点都用**上一层**的值 $x^{(l-1)}$ 计算，算完再一起换成 $x^{(l)}$。不要用本层刚算出来的 $x_b^{(l)}$ 去算 $x_a^{(l)}$。

后面五个模型（[Slide 29](#s29) 起）都是这个框架的特例，区别只在于 $M^{(l)}$、$A^{(l)}$、$U^{(l)}$ 怎么选。

!!! example "本章统一手算例子：设定（补充，非课件数据，后面五个模型都用它）"
    只看第 $l$ 层对节点 a 的更新。a 的邻居 $N(a)=\{b,d,f\}$，度 $\lvert N(a)\rvert=3$，$\lvert N(b)\rvert=\lvert N(d)\rvert=\lvert N(f)\rvert=2$（见 [Slide 15](#s15) 的表）。假设上一层的嵌入（2 维）为

    $$
    x_a^{(l-1)}=\begin{bmatrix}1\\0\end{bmatrix},\quad x_b^{(l-1)}=\begin{bmatrix}0\\1\end{bmatrix},\quad x_d^{(l-1)}=\begin{bmatrix}1\\1\end{bmatrix},\quad x_f^{(l-1)}=\begin{bmatrix}2\\0\end{bmatrix}
    $$

    可学习参数（假设已训练好）$W=\begin{bmatrix}1&0\\0&2\end{bmatrix}$，激活函数 $\sigma$ 取 sigmoid。先把 $Wx$ 都算好：

    $$
    Wx_a=\begin{bmatrix}1\\0\end{bmatrix},\quad Wx_b=\begin{bmatrix}0\\2\end{bmatrix},\quad Wx_d=\begin{bmatrix}1\\2\end{bmatrix},\quad Wx_f=\begin{bmatrix}2\\0\end{bmatrix}
    $$

    结果在 [MPNN](#s30)、[GCN](#s32)、[GAN](#s39)、[GraphSAGE](#s42)、[RecGNN](#s49) 各页给出，最后在 [Slide 50](#s50) 汇总对比。

!!! note "前置知识：矩阵乘向量"
    $2\times2$ 矩阵乘 2 维列向量，规则是“**行 · 列**”：结果的第 $i$ 个分量 = 矩阵第 $i$ 行与向量的点积。

    $$
    \begin{bmatrix}p&q\\r&s\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}px+qy\\rx+sy\end{bmatrix}
    $$

    例 1：$\begin{bmatrix}1&0\\0&2\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}1\cdot1+0\cdot1\\0\cdot1+2\cdot1\end{bmatrix}=\begin{bmatrix}1\\2\end{bmatrix}$。

    例 2（2022 Final 的数据）：$\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}=\begin{bmatrix}0.04+0.40\\0.16+0.24\end{bmatrix}=\begin{bmatrix}0.44\\0.40\end{bmatrix}$。

    $W$ 不一定是方阵：$d'\times d$ 的矩阵会把 $d$ 维向量变成 $d'$ 维向量。

!!! tip "考点"
    English: *In each layer, each node embedding is updated according to its neighborhood with two operations. Aggregate: agg_a^(l) = A^(l)({M^(l)(x_j^(l-1), x_a^(l-1)) | j ∈ N(a)}), which collects the messages from all neighbors of node a. Update: x_a^(l) = U^(l)(x_a^(l-1), agg_a^(l)), which combines the previous embedding of node a with the aggregated information.*

### Slide 28 · GNN 模型有很多种 { #s28 }

![L17 Slide 28](../assets/slides/L17/s028.jpg){ .slide loading=lazy }

“There are many different GNN models. They have different structures (proposed by different people). They could also solve similar problems.”

GNN 模型有很多，结构不同（由不同的研究者提出），但能解决类似的问题（节点级 / 边级 / 图级任务）。从 [Slide 27](#s27) 的框架看，它们的差别就在“$M$、$A$、$U$ 具体怎么定义”。接下来逐一介绍五个主要模型。

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### Slide 29 · 五大 GNN 模型（圈出 MPNN） { #s29 }

![L17 Slide 29](../assets/slides/L17/s029.jpg){ .slide loading=lazy }

**Five Major GNN models**（黄色虚线圈出第一个）：

1. **Message Passing Neural Network (MPNN)**，消息传递神经网络 ← 本节
2. **Graph Convolution Network (GCN)**，图卷积网络
3. **Graph Attention Network (GAN)**，图注意力网络
4. **GraphSAGE (Sample and aggregate)**，采样与聚合。名字里的 SAGE 取自 **SA**mple 和 aggre**G**at**E**，课件用蓝色标出了这些字母
5. **Recurrent Graph Neural Network (RecGNN)**，循环图神经网络

这页列表在 [Slide 31](#s31)、[Slide 33](#s33)、[Slide 40](#s40)、[Slide 43](#s43) 重复出现，每次圈出下一个要讲的模型。

!!! warning "易错点：这里的 GAN 不是生成对抗网络"
    本课件把 Graph Attention Network 缩写成 **GAN**。学术文献里通常写作 **GAT**，而 “GAN” 一般指 Generative Adversarial Network（生成对抗网络），两者完全无关。考试答题时写全称 “Graph Attention Network (GAN)”，就不会有歧义。

### Slide 30 · MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L17 Slide 30](../assets/slides/L17/s030.jpg){ .slide loading=lazy }

**这一页在说什么**：在 [Slide 27](#s27) 的通用框架上，新增三个气泡框，把 MPNN 的选择写出来：

- 聚合函数取**求和**：

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 气泡：*$M^{(l)}$ could be $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$*，其中 “‖” 由另一个气泡注明为 **concatenation（拼接）**；
- 气泡：*$U^{(l)}(\cdot,\cdot)$ could be a neural network model*，即更新函数可以是一个神经网络。

合起来，MPNN 的聚合结果为

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\left[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}\right]
$$

!!! note "前置知识：向量拼接 (concatenation) ‖"
    把两个向量**首尾接起来**，维度相加，而不是数值相加。老师板书的例子：

    $$
    (0.1,0.2)\,\Vert\,(0.3,0.4)=(0.1,0.2,0.3,0.4)
    $$

    两个 2 维向量拼成一个 4 维向量。**顺序有关**：$(0.3,0.4)\,\Vert\,(0.1,0.2)=(0.3,0.4,0.1,0.2)$，结果不同。MPNN 按课件写法，**邻居 $x_j$ 在前，自己 $x_a$ 在后**。

**统一例子手算（节点 a，设定见 [Slide 27](#s27)）**

Step 1：三条消息（每条 4 维）。

| 邻居 $j$ | $x_j^{(l-1)}$ | $x_a^{(l-1)}$ | 消息 $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$ |
|---|---|---|---|
| b | (0, 1) | (1, 0) | (0, 1, 1, 0) |
| d | (1, 1) | (1, 0) | (1, 1, 1, 0) |
| f | (2, 0) | (1, 0) | (2, 0, 1, 0) |

Step 2：逐分量求和。

$$
\text{agg}_a^{(l)}=(0+1+2,\ 1+1+0,\ 1+1+1,\ 0+0+0)=(3,\ 2,\ 3,\ 0)
$$

Step 3（检验用的化简）：求和对拼接的两段分别进行，所以

$$
\text{agg}_a^{(l)}=\Big(\sum_{j\in N(a)}x_j^{(l-1)}\Big)\,\Vert\,\Big(\lvert N(a)\rvert\cdot x_a^{(l-1)}\Big)=(3,2)\,\Vert\,(3\cdot(1,0))=(3,2,3,0)
$$

与 Step 2 一致。

Step 4：更新。课件只说 $U^{(l)}$ “could be a neural network model”，没给具体形式，所以考试如果考 MPNN，通常只要求算到 $\text{agg}_a^{(l)}$，或者题目会另外给出 $U$。老师板书演示过“一个神经元”的做法：权重向量与 4 维拼接向量做点积，再过 sigmoid。例如 $w=(0.5,0.6,0.7,0.8)$ 与 $(0.1,0.2,0.3,0.4)$：

$$
w\cdot v=0.5\times0.1+0.6\times0.2+0.7\times0.3+0.8\times0.4=0.05+0.12+0.21+0.32=0.70,\quad\sigma(0.70)=0.6682
$$

**为什么叫“消息传递”**：每个邻居沿着边把一条“消息”传给 a，a 再汇总，就像传纸条。补充：MPNN 的原论文（Gilmer et al., 2017）提出“消息 → 聚合 → 更新”这一统一形式，很多 GNN 都能写成这种形式，所以 MPNN 更像一个**通用框架**。课件 [Slide 27](#s27) 的框架正是这种写法。

!!! warning "易错点"
    - ‖ 是**拼接**不是加法：2 维 ‖ 2 维 = 4 维。
    - 求和只对 $j\in N(a)$（邻居）进行，不包括 a 本身；但 a 自己的信息通过每条消息里的 $x_a^{(l-1)}$ 进入，在结果里被算了 $\lvert N(a)\rvert$ 次（例子中第 3 维的 3 就是这么来的）。

!!! tip "考点"
    English: *In MPNN, the aggregate function is a summation over all neighbors, A^(l) = Σ_{j∈N(a)} M^(l)(x_j^(l-1), x_a^(l-1)), where the message M^(l) could be the concatenation x_j^(l-1) ‖ x_a^(l-1). The update function U^(l) could be a neural network model.*

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### Slide 31 · 五大 GNN 模型（圈出 GCN） { #s31 }

![L17 Slide 31](../assets/slides/L17/s031.jpg){ .slide loading=lazy }

同 [Slide 29](#s29) 的列表，这次黄色虚线圈出第二个：**Graph Convolution Network (GCN)**，图卷积网络。

### Slide 32 · GCN：按度数归一化的加权求和 { #s32 }

![L17 Slide 32](../assets/slides/L17/s032.jpg){ .slide loading=lazy }

**这一页在说什么**：框架图不变，右侧气泡给出 GCN 的具体选择：

- 聚合：求和

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
$$

- 气泡：*$W^{(l)}$ is a learnable parameter*，$W^{(l)}$ 是可学习参数（一个矩阵）；
- 更新：

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})
$$

**合起来（考试直接用这两行）**

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)},\qquad x_a^{(l)}=\sigma(\text{agg}_a^{(l)})
$$

**逐项理解**

1. $W^{(l)}x_j^{(l-1)}$：先用本层的权重矩阵把邻居 $j$ 的嵌入做一次线性变换；
2. $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$：**度归一化系数**，只由两端节点的度决定，是一个**固定的权重**；
3. 对所有邻居求和后过 $\sigma$。**更新只用 $\text{agg}_a^{(l)}$，完全不用 a 自己的旧嵌入 $x_a^{(l-1)}$**，求和也不含 a 本身。课件 [Slide 35](#s35)、[Slide 37](#s37) 会特意强调这一点。

!!! info "直观理解：为什么要除以 √(度 × 度)？"
    - **除以 $\sqrt{\lvert N(a)\rvert}$**：a 的邻居越多，求和的结果越大。不归一化的话，度大的节点嵌入数值会越来越大，度小的越来越小，尺度失衡。
    - **除以 $\sqrt{\lvert N(j)\rvert}$**：如果邻居 $j$ 是个“大 V”（有成千上万个邻居），它的信息会发给很多节点，对每一个节点的影响应该相应变小。
    - 两者相乘再开根号，是两个度的**几何平均**，叫“对称归一化”。补充对比：如果只除以 $\lvert N(a)\rvert$，就等于对邻居取普通平均。

**例图中每条边的 GCN 系数**（系数对两个方向相同，因为 $\lvert N(j)\rvert\times\lvert N(a)\rvert$ 对称）

| 边 | 两端的度 | 系数 $1/\sqrt{\text{度}\times\text{度}}$ |
|---|---|---|
| a–b | 3, 2 | $1/\sqrt6=0.408248$ |
| a–d | 3, 2 | $1/\sqrt6=0.408248$ |
| a–f | 3, 2 | $1/\sqrt6=0.408248$ |
| b–c | 2, 2 | $1/\sqrt4=0.5$ |
| c–e | 2, 3 | $1/\sqrt6=0.408248$ |
| d–e | 2, 3 | $1/\sqrt6=0.408248$ |
| e–g | 3, 2 | $1/\sqrt6=0.408248$ |
| f–g | 2, 2 | $1/\sqrt4=0.5$ |

**统一例子手算：节点 a**（设定见 [Slide 27](#s27)）

Step 1：三个邻居的系数都是 $\frac{1}{\sqrt{2\times3}}=\frac{1}{\sqrt6}=0.408248$。

Step 2：

$$
\begin{aligned}
\text{agg}_a^{(l)}&=\frac{1}{\sqrt6}Wx_b+\frac{1}{\sqrt6}Wx_d+\frac{1}{\sqrt6}Wx_f=\frac{1}{\sqrt6}\left(\begin{bmatrix}0\\2\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}\right)=\frac{1}{\sqrt6}\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}1.224745\\1.632993\end{bmatrix}
\end{aligned}
$$

Step 3：逐分量取 sigmoid，$\sigma(z)=\frac{1}{1+e^{-z}}$：

$$
x_a^{(l)}=\sigma\left(\begin{bmatrix}1.224745\\1.632993\end{bmatrix}\right)=\begin{bmatrix}0.772897\\0.836579\end{bmatrix}
$$

注意 $x_a^{(l-1)}=(1,0)$ 从头到尾没有用到。

**再算一个系数不同的节点 b**（补充：再假设 $x_c^{(l-1)}=(2,1)$，所以 $Wx_c=(2,2)$）

$N(b)=\{a,c\}$，$\lvert N(b)\rvert=2$。a 的系数 $\frac{1}{\sqrt{3\times2}}=0.408248$，c 的系数 $\frac{1}{\sqrt{2\times2}}=0.5$：

$$
\text{agg}_b^{(l)}=0.408248\begin{bmatrix}1\\0\end{bmatrix}+0.5\begin{bmatrix}2\\2\end{bmatrix}=\begin{bmatrix}1.408248\\1.000000\end{bmatrix},\qquad x_b^{(l)}=\sigma(\text{agg}_b^{(l)})=\begin{bmatrix}0.803490\\0.731059\end{bmatrix}
$$

度大的邻居 a（度 3）拿到的系数比度小的邻居 c（度 2）小。

!!! tip "考点：2022 Final Q7(e) 原型"
    2022 Final Q7(e) 就是这一页的计算：在一张**有向图**上，给 $W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}$、上一层嵌入和 sigmoid，求节点 a、e 过一层 GCN 后的嵌入，再求两者的欧氏距离。官方解答的写法是：先写出 $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ 和 $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$，然后逐个节点代入。完整解析见 [2022 Final](../papers/final-2022.md)。

    English: *In GCN, agg_a^(l) = Σ_{j∈N(a)} 1/√(|N(j)|×|N(a)|) W^(l) x_j^(l-1), and x_a^(l) = σ(agg_a^(l)), where W^(l) is a learnable parameter.*

!!! warning "易错点"
    - **有向图时** $N(v)$ 按 2022 官方解答取**指向 $v$ 的节点**，$\lvert N(j)\rvert$ 也是 $j$ 的入邻居个数。
    - **不包括自己**：求和只对邻居，更新只用 $\sigma(\text{agg})$。补充：原始 GCN 论文（Kipf & Welling, 2017）会给每个节点加自环 (self-loop)，把自己也算进来，度也相应加 1；**本课程的 GCN 不加自环**，考试按课件来。
    - 两个度都要用：$\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}$，不是只用 $\lvert N(a)\rvert$；而且要开根号。
    - $\sigma$ 逐分量作用，结果仍是向量。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### Slide 33 · 五大 GNN 模型（圈出 GAN） { #s33 }

![L17 Slide 33](../assets/slides/L17/s033.jpg){ .slide loading=lazy }

同 [Slide 29](#s29) 的列表，这次圈出第三个：**Graph Attention Network (GAN)**，图注意力网络。再次提醒：这里的 GAN 不是生成对抗网络。

### Slide 34 · GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L17 Slide 34](../assets/slides/L17/s034.jpg){ .slide loading=lazy }

**这一页在说什么**

- Graph Attention Network (GAN) 和 Graph Convolution Network (GCN) **很相似**；
- 有两个主要差别 (two major differences)。
- **第一个差别与注意力 / 权重 (attention/weight) 有关**：
    - 在 GCN 中，节点对每个邻居的注意力 / 权重是**固定的 (fixed)**，由节点的度推出（即 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$）；
    - 在 GAN 中，节点对每个邻居的注意力权重是**可学习的 (learnable)**，从数据中学出来。

!!! info "直观理解"
    在社交网络里，并不是每个朋友的意见都同样重要。GCN 只看“你有几个朋友、他有几个朋友”来定权重，和朋友说了什么（嵌入是什么）无关。GAN 则**根据双方的嵌入内容**算出一个注意力分数，学会“多听重要的朋友、少听不相关的朋友”。

### Slide 35 · GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L17 Slide 35](../assets/slides/L17/s035.jpg){ .slide loading=lazy }

**这一页在说什么**（课件原文写 “The second difference is related to the attention/weight”）：

- 在 GCN 中，节点**对自己没有任何注意力 / 权重**：求和只对 $j\in N(a)$，更新 $\sigma(\text{agg})$ 也不用 $x_a^{(l-1)}$；
- 在 GAN 中，节点**对自己也有一个注意力 / 权重**：求和对 $j\in N(a)\cup\{a\}$，自己的权重是 $\alpha_{aa}$。

**两点差别汇总**

| | GCN | GAN |
|---|---|---|
| 对邻居的权重 | **固定**：$\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$，由度决定 | **可学习**：$\alpha_{ja}^{(l)}$，从数据中学出 |
| 对自己的权重 | **没有**（只对 $N(a)$ 求和） | **有**（对 $N(a)\cup\{a\}$ 求和） |

!!! tip "考点（高频简答）"
    *State two major differences between GCN and GAN.*

    English answer:

    1. *In GCN, a node has a fixed attention/weight to each neighbor, derived from the degrees of nodes (1/√(|N(j)|×|N(a)|)). In GAN, a node has a learnable attention weight to each neighbor, learnt from the data.*
    2. *In GCN, a node does not have any attention/weight to itself. In GAN, a node has an attention/weight to itself (the summation is over N(a) ∪ {a}).*

### Slide 36 · 过渡：先回看 GCN 模型 { #s36 }

![L17 Slide 36](../assets/slides/L17/s036.jpg){ .slide loading=lazy }

“The next slide shows the GCN model.” 下一页把 GCN 再展示一次，并在公式上标出与 GAN 不同的两处。

### Slide 37 · 在 GCN 公式上标出两点差别 { #s37 }

![L17 Slide 37](../assets/slides/L17/s037.jpg){ .slide loading=lazy }

**这一页在说什么**：与 [Slide 32](#s32) 是同一个 GCN 模型，多了两个红色虚线圈和两个气泡：

1. 红圈圈住求和下标 $j\in N(a)$，气泡：*Note that we consider all neighbors of node a (**but not node a itself**).* 对应**差别二**（GCN 对自己没有权重）。
2. 红圈圈住系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$，气泡：*Note that this corresponds to the **fixed attention/weight**.* 对应**差别一**（GCN 的权重固定）。

其余公式不变：$A^{(l)}=\sum_{j\in N(a)}M^{(l)}(\cdot)$，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$。

!!! warning "课件记号小出入"
    这一页（以及 [Slide 47](#s47)）的消息公式写的是 $W\,x_j^{(l-1)}$，没有上标 $(l)$；[Slide 32](#s32) 写的是 $W^{(l)}$。含义相同：GCN 每层有自己的 $W^{(l)}$（见 [Slide 44](#s44)）。答题时写 $W^{(l)}$ 更严谨。

### Slide 38 · 过渡：接下来看 GAN 模型 { #s38 }

![L17 Slide 38](../assets/slides/L17/s038.jpg){ .slide loading=lazy }

“The next slide shows the GAN model.” 下一页展示 GAN，可以和上一页的 GCN 逐处对照。

### Slide 39 · GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L17 Slide 39](../assets/slides/L17/s039.jpg){ .slide loading=lazy }

**这一页在说什么**：框架图不变，右侧（和底部）的气泡写出 GAN 的选择。

- 聚合：求和范围变成 $N(a)\cup\{a\}$，其中 “∪ {a}” 是红字并被红圈圈出，**连自己也算进来**：

$$
A^{(l)}=\sum_{j\in N(a)\cup\{a\}}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：系数 $\alpha_{ja}^{(l)}$ 被红圈圈出，它取代了 GCN 的固定系数：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\alpha_{ja}^{(l)}\,W^{(l)}x_j^{(l-1)}
$$

- 底部气泡，注意力系数：

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right)\right)
$$

- 气泡：*$u^{(l)}$ is a learnable parameter*；
- 更新：与 GCN 相同，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$。

**把注意力公式拆开**：课件把 softmax 写得比较简略。完整含义是：对固定的节点 a，先给 $N(a)\cup\{a\}$ 中每个 $j$ 算一个原始分数 $e_{ja}$，再在这**一组**分数上做 softmax（[Slide 8](#s8)）：

$$
e_{ja}=\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right),\qquad\alpha_{ja}^{(l)}=\frac{\exp(e_{ja})}{\sum_{k\in N(a)\cup\{a\}}\exp(e_{ka})}
$$

- $W^{(l)}x_a^{(l-1)}$ 和 $W^{(l)}x_j^{(l-1)}$ 各是 $d'$ 维，拼接后是 $2d'$ 维；
- $u^{(l)}$ 也是 $2d'$ 维的可学习向量。$(u^{(l)})^{T}[\ldots]$ 就是点积，得到一个**数**，即“a 应该多关注 $j$”的原始分数；
- LeakyReLU（[Slide 6](#s6)）保留负分数之间的大小差异；
- softmax 让 a 的所有权重（包括 $\alpha_{aa}$）**加起来等于 1**，所以 GAN 不需要再做度归一化。$\text{agg}_a^{(l)}$ 本身就是 $W^{(l)}x_j^{(l-1)}$ 的**加权平均**。

**计算步骤清单**

1. 对 $v\in\{a\}\cup N(a)$ 算出 $W^{(l)}x_v^{(l-1)}$；
2. 对每个 $j\in N(a)\cup\{a\}$：拼接 $[W x_a\,\Vert\,W x_j]$，与 $u^{(l)}$ 做点积；
3. 过 LeakyReLU；
4. 对这 $\lvert N(a)\rvert+1$ 个分数做 softmax，得到 $\alpha_{ja}^{(l)}$；
5. $\text{agg}_a^{(l)}=\sum_{j}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；
6. $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$。

**统一例子手算：节点 a**（设定见 [Slide 27](#s27)；再补充假设 $u^{(l)}=(1,0,1,-1)$，LeakyReLU 取 $m=0.2$）

$Wx_a=(1,0)$，所以每个拼接向量的前两维都是 $(1,0)$：

| $j$ | $Wx_j$ | $[Wx_a\,\Vert\,Wx_j]$ | $u\cdot[\ldots]$ | LeakyReLU | $e^{(\cdot)}$ | $\alpha_{ja}$ |
|---|---|---|---|---|---|---|
| a（自己） | (1, 0) | (1, 0, 1, 0) | $1+0+1-0=2$ | 2 | 7.389056 | 0.252244 |
| b | (0, 2) | (1, 0, 0, 2) | $1+0+0-2=-1$ | $0.2\times(-1)=-0.2$ | 0.818731 | 0.027949 |
| d | (1, 2) | (1, 0, 1, 2) | $1+0+1-2=0$ | 0 | 1.000000 | 0.034137 |
| f | (2, 0) | (1, 0, 2, 0) | $1+0+2-0=3$ | 3 | 20.085537 | 0.685669 |
| 合计 | | | | | 29.293324 | 1（四舍五入后 0.999999） |

（$\alpha_{ja}$ = 该行的 $e^{(\cdot)}$ ÷ 29.293324。）

聚合（逐分量）：

$$
\begin{aligned}
\text{agg}_a^{(l)}&=0.252244\begin{bmatrix}1\\0\end{bmatrix}+0.027949\begin{bmatrix}0\\2\end{bmatrix}+0.034137\begin{bmatrix}1\\2\end{bmatrix}+0.685669\begin{bmatrix}2\\0\end{bmatrix}\\
&=\begin{bmatrix}0.252244+0+0.034137+1.371338\\0+0.055898+0.068274+0\end{bmatrix}\approx\begin{bmatrix}1.6577\\0.1242\end{bmatrix}
\end{aligned}
$$

更新：$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})\approx(0.8399,\ 0.5310)$。

**和 GCN 对比（同一组数据）**：GCN 对 b、d、f 一视同仁，系数都是 0.4082，对自己是 0；GAN 则“学会”主要听 f（68.6%），自己占 25.2%，b、d 只占约 3%。如果把 LeakyReLU 换成 ReLU，b 的分数 −1 会变成 0，和 d 一样都得 $e^0=1$，两者就分不出来了，这正是 [Slide 6](#s6) 说的好处。

!!! warning "易错点"
    - softmax 的分母要对 $N(a)\cup\{a\}$ 的**全部** $\lvert N(a)\rvert+1$ 项求和，别漏了自己那一项 $j=a$。
    - 拼接顺序按课件：**$W x_a$ 在前、$W x_j$ 在后**。$u$ 的前半段乘自己、后半段乘邻居，顺序反了结果会变。
    - $\alpha_{ja}$ 是对 $W x_j$ 加权（先乘 $W$），不是对 $x_j$ 加权。
    - 先 LeakyReLU 再 softmax，顺序不能反。
    - GAN 的可学习参数有两个：$W^{(l)}$ 和 $u^{(l)}$。

!!! tip "考点"
    English: *In GAN, agg_a^(l) = Σ_{j∈N(a)∪{a}} α_ja^(l) W^(l) x_j^(l-1), where α_ja^(l) = softmax(LeakyReLU(u^(l)T [W^(l) x_a^(l-1) ‖ W^(l) x_j^(l-1)])) and u^(l) is a learnable parameter; x_a^(l) = σ(agg_a^(l)). The attention weights are learnt from the data and include the node itself.* 这也是本章把 LeakyReLU 和 softmax 放在开头讲的原因：计算题可能给出 $W$、$u$、$m$ 和各节点的嵌入，要求算出 $\alpha$ 和新嵌入。

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### Slide 40 · 五大 GNN 模型（圈出 GraphSAGE） { #s40 }

![L17 Slide 40](../assets/slides/L17/s040.jpg){ .slide loading=lazy }

同 [Slide 29](#s29) 的列表，这次圈出第四个：**GraphSAGE (Sample and aggregate)**，名字就是“**采样 (sample) + 聚合 (aggregate)**”。

### Slide 41 · GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L17 Slide 41](../assets/slides/L17/s041.jpg){ .slide loading=lazy }

**这一页在说什么**

- GraphSAGE 的优点是**可扩展 (scalable)**，原因是它的**采样技术 (sampling techniques)**；
- 因此 GraphSAGE 在节点 / 边非常多的图上（例如**超过十亿个节点 / 边**）也能顺畅运行。

**为什么采样就能扩展？**

- 不采样时，更新一个节点要读取它的**全部**邻居。社交网络里一个明星可能有上千万粉丝，一次聚合就要读上千万个向量。
- 老师 11 月 13 日板书的例子：节点 a 有 100 个邻居 $N_1,\ldots,N_{100}$，GraphSAGE 只随机采样 $k=10$ 个来聚合。每个节点的计算量由用户参数 $k$ 控制，**不再随度增长**。
- 补充：多层时差距更大。每层每个节点最多看 $k$ 个邻居，$L$ 层的计算最多涉及约 $k+k^2+\cdots+k^L$ 个节点（$k=10$、$L=2$ 时最多 110 个），而不采样时可能牵涉整张图。

!!! tip "考点"
    *Why is GraphSAGE scalable?* English: *Because of its sampling technique: for each node, only a user-specified number of neighbors is sampled for aggregation instead of all neighbors, so the cost per node is bounded. Thus GraphSAGE performs smoothly in graphs with many nodes/edges (e.g., more than a billion).*

### Slide 42 · GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L17 Slide 42](../assets/slides/L17/s042.jpg){ .slide loading=lazy }

**这一页在说什么**：右侧气泡给出 GraphSAGE 的选择。

- 聚合：**平均 (avg)**，范围 $N(a)\cup\{a\}$（“∪ {a}” 红字并被红圈圈出，也包含自己）：

$$
A^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：**直接就是邻居的嵌入本身**，不乘任何东西：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=x_j^{(l-1)}
$$

- 更新：平均之后**再**乘权重矩阵、过激活：

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(W\cdot\text{agg}_a^{(l)})
$$

- 左上大气泡：*In this example, the size of the neighborhood is 3. In GraphSAGE, there is a user parameter to specify the total number of neighbors sampled (which is used in this formula).* 也就是说，这个公式里的 $N(a)$ 指的是**采样得到的邻居集合**。本例 a 有 3 个邻居；若参数 ≥ 3 就全用，若参数是 2，就从 {b, d, f} 中随机选 2 个。

**合起来**（记 $S(a)$ 为采样得到的邻居集合）：

$$
x_a^{(l)}=\sigma\left(W\cdot\frac{1}{\lvert S(a)\rvert+1}\sum_{j\in S(a)\cup\{a\}}x_j^{(l-1)}\right)
$$

**统一例子手算：节点 a**（设定见 [Slide 27](#s27)）

**情形 1：采样数 ≥ 3，三个邻居全用**，$S(a)=\{b,d,f\}$，加上自己共 4 个向量：

$$
\text{agg}_a^{(l)}=\frac{1}{4}\left(\begin{bmatrix}0\\1\end{bmatrix}+\begin{bmatrix}1\\1\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}+\begin{bmatrix}1\\0\end{bmatrix}\right)=\frac{1}{4}\begin{bmatrix}4\\2\end{bmatrix}=\begin{bmatrix}1\\0.5\end{bmatrix}
$$

$$
W\cdot\text{agg}_a^{(l)}=\begin{bmatrix}1&0\\0&2\end{bmatrix}\begin{bmatrix}1\\0.5\end{bmatrix}=\begin{bmatrix}1\\1\end{bmatrix},\qquad x_a^{(l)}=\sigma\left(\begin{bmatrix}1\\1\end{bmatrix}\right)=\begin{bmatrix}0.731059\\0.731059\end{bmatrix}
$$

**情形 2：采样数 = 2，假设随机抽到** $S(a)=\{b,f\}$，加上自己共 3 个向量：

$$
\text{agg}_a^{(l)}=\frac{1}{3}\left(\begin{bmatrix}0\\1\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}+\begin{bmatrix}1\\0\end{bmatrix}\right)=\begin{bmatrix}1\\0.333333\end{bmatrix},\quad W\cdot\text{agg}_a^{(l)}=\begin{bmatrix}1\\0.666667\end{bmatrix},\quad x_a^{(l)}=\begin{bmatrix}0.731059\\0.660756\end{bmatrix}
$$

可以看到采样不同，结果也不同。GraphSAGE 用一点精度换来了速度。

**和 GCN 的区别**

| | GCN | GraphSAGE |
|---|---|---|
| 用哪些邻居 | 全部邻居 | **采样**的邻居（数量由用户参数指定） |
| 是否含自己 | 否 | **是**（$\cup\{a\}$） |
| 权重 | $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ | 简单平均，每项权重 $\frac{1}{\lvert S(a)\rvert+1}$ |
| $W$ 用在哪 | 消息里：$W^{(l)}x_j$ | 更新里：$\sigma(W\cdot\text{agg})$。$W$ 是线性的，先平均再乘和先乘再平均结果一样 |

补充：这一形式就是 GraphSAGE 原论文（Hamilton et al., 2017）中的 mean aggregator 版本；原论文还有其他聚合器（如 LSTM、pooling），本课程不要求。

!!! warning "易错点"
    - 平均的分母是 **采样邻居数 + 1**（要算上自己）。例子里是除以 4，不是除以 3。
    - 公式里的 $N(a)$ 是**采样后**的邻居集合，不一定是全部邻居。题目说“sample k neighbors”时，只用那 $k$ 个。
    - 消息就是 $x_j^{(l-1)}$ 本身，$W$ 在更新时才乘。这一页 $W$ 也没写上标 $(l)$。

!!! tip "考点"
    English: *In GraphSAGE, the aggregate function is the average over the sampled neighbors and the node itself: agg_a^(l) = avg_{j∈N(a)∪{a}} x_j^(l-1), where the number of sampled neighbors is a user parameter. The update is x_a^(l) = σ(W · agg_a^(l)).*

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### Slide 43 · 五大 GNN 模型（圈出 RecGNN） { #s43 }

![L17 Slide 43](../assets/slides/L17/s043.jpg){ .slide loading=lazy }

同 [Slide 29](#s29) 的列表，这次圈出最后一个：**Recurrent Graph Neural Network (RecGNN)**，循环图神经网络。

### Slide 44 · RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L17 Slide 44](../assets/slides/L17/s044.jpg){ .slide loading=lazy }

**这一页在说什么**

- RecGNN 和 GCN 很相似，有两个差别。
- **第一个差别：不同层是否使用同一个模块 (the same module)**：
    - 在 GCN 中，不同层用的模块**不同**：第 1 层用 $A^{(1)},U^{(1)}$（及 $W^{(1)}$），第 2 层用 $A^{(2)},U^{(2)}$（及 $W^{(2)}$），……
    - 在 RecGNN 中，不同层用的模块**相同**：每层都是同一个 $A$、$U$（及同一个 $W$），即参数共享。

!!! info "直观理解：为什么叫“循环 (recurrent)”"
    回想 RNN（[Slides 13–14](#s13)）：每个时间戳都用**同一个**单元，把上一时刻的输出喂回去。RecGNN 把“层”当作“时间步”：同一个模块反复作用在节点嵌入上，$x^{(0)}\to x^{(1)}\to x^{(2)}\to\cdots$，就像 RNN 中 $y_0\to y_1\to y_2\to\cdots$。补充：参数共享的好处是参数量少，而且层数（迭代次数）可以灵活调整。

### Slide 45 · RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L17 Slide 45](../assets/slides/L17/s045.jpg){ .slide loading=lazy }

**这一页在说什么**：**第二个差别：从邻域收集信息时是否做归一化 (normalization)**。

- 在 GCN 中，用相关节点的**度**做归一化，即系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$；
- 在 RecGNN 中，收集邻域信息时**不做任何归一化**，直接把 $Wx_j$ 加起来。

| | GCN | RecGNN |
|---|---|---|
| 各层模块 | 每层不同：$A^{(l)},U^{(l)},W^{(l)}$ | 各层相同：$A,U,W$ |
| 归一化 | 用度归一化：$\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ | 不归一化 |

!!! tip "考点（高频简答）"
    *State two differences between RecGNN and GCN.*

    English answer:

    1. *In GCN, the modules used in different layers are different (A^(l), U^(l) for layer l). In RecGNN, the modules used in different layers are the same.*
    2. *In GCN, the degrees of related nodes are used for normalization when collecting information from the neighborhood. In RecGNN, there is no normalization.*

### Slide 46 · 过渡：再看一次 GCN 模型 { #s46 }

![L17 Slide 46](../assets/slides/L17/s046.jpg){ .slide loading=lazy }

“The next slide shows the GCN model.” 下一页再展示 GCN，这次标出与 RecGNN 不同的两处。

### Slide 47 · GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L17 Slide 47](../assets/slides/L17/s047.jpg){ .slide loading=lazy }

**这一页在说什么**：GCN 的公式与 [Slide 32](#s32) 相同，新增标注：

- 黄框里 “Layer 1”“Layer 2”“Layer l” 三个字样被红色虚线圈出，各配一个气泡：
    - Layer 1：*We used 1. $A^{(1)}$ 2. $U^{(1)}$*
    - Layer 2：*We used 1. $A^{(2)}$ 2. $U^{(2)}$*
    - Layer $l$：*We used 1. $A^{(l)}$ 2. $U^{(l)}$*

    这对应**差别一**：GCN 每层的模块都不同（上标随层号变化）。
- 消息公式中的归一化系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ 被红色虚线圈出，对应**差别二**：GCN 有度归一化。

（这一页的消息公式同样写成 $W\,x_j^{(l-1)}$，没有上标，见 [Slide 37](#s37) 的说明。）

### Slide 48 · RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L17 Slide 48](../assets/slides/L17/s048.jpg){ .slide loading=lazy }

**这一页在说什么**

- 下一页展示 RecGNN 模型；
- 展示的是 RecGNN 的一个实例，叫 **Gated Graph Neural Network (GGNN)**，门控图神经网络；
- 之所以叫 “Gated”，是因为它使用 **GRU** 模型。

!!! warning "课件用词"
    课件这里写 “GRU (**Gate** Recurrent Unit)”，标准名称是 **Gated Recurrent Unit**（门控循环单元），L11 Slide 74 也是这么写的。指的是同一个东西。

### Slide 49 · GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L17 Slide 49](../assets/slides/L17/s049.jpg){ .slide loading=lazy }

**这一页在说什么**

- 黄框中 Layer 1、Layer 2、Layer $l$ 的气泡**都写 “We used 1. A 2. U”**，没有上标，说明所有层共用同一个模块（差别一）。
- 公式中的 $A$、$M$、$U$ 用红字写，**没有上标 $(l)$**：

$$
\text{agg}_a^{(l)}=A\left(\{M(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}\right)
$$

$$
A=\sum_{j\in N(a)}M(x_j^{(l-1)},x_a^{(l-1)}),\qquad M(x_j^{(l-1)},x_a^{(l-1)})=W\,x_j^{(l-1)}
$$

- 气泡：*Note that there is **no normalization**.*（差别二）
- 更新：

$$
x_a^{(l)}=U(x_a^{(l-1)},\text{agg}_a^{(l)}),\qquad U(x_a^{(l-1)},\text{agg}_a^{(l)})=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})
$$

合起来：

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}W\,x_j^{(l-1)},\qquad x_a^{(l)}=\operatorname{GRU}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

注意：$x$ 和 $\text{agg}$ 仍带上标 $(l)$，因为嵌入每层都在变；**共享的只是函数和参数**（$A$、$M$、$U$、$W$ 以及 GRU 内部的参数）。

!!! warning "课件的小遗留"
    求和公式框里写的是 “$A^{(l)}=\sum\ldots$”，图中红箭头上的消息仍标着 $M^{(l)}$。这是从前几页复制过来没改掉的，按本页要表达的意思应为 $A$、$M$（不带上标）。

**统一例子手算：聚合部分**（设定见 [Slide 27](#s27)）

$$
\text{agg}_a^{(l)}=Wx_b+Wx_d+Wx_f=\begin{bmatrix}0\\2\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}
$$

同一组数据下 GCN 的结果是 $\frac{1}{\sqrt6}(3,4)=(1.2247,1.6330)$。没有归一化时，RecGNN 的聚合结果大了 $\sqrt6\approx2.449$ 倍。

**GRU 更新怎么对应（补充，推测）**：L11 学的 GRU（[L11 Slide 85](L11-rnn.md#s85)–[Slide 89](L11-rnn.md#s89)）在时间戳 $t$ 的输入是“当前输入 $x_t$”和“上一时刻输出 $y_{t-1}$”。放到 GGNN 里，自然的对应是：

- 上一时刻输出 $y_{t-1}$ ↔ 节点 a 的旧嵌入 $x_a^{(l-1)}$（GRU 的“记忆”）；
- 当前输入 $x_t$ ↔ 本层聚合到的邻居信息 $\text{agg}_a^{(l)}$。

代入 L11 的四条 GRU 公式（$r$ 为重置门 reset gate，$u$ 为更新门 update gate；为避免和节点名 a 冲突，把输入激活记作 $\tilde{h}$；向量间的乘法逐分量进行，记作 $\odot$）：

$$
\begin{aligned}
r&=\sigma\left(W_r\left[\text{agg}_a^{(l)},\ x_a^{(l-1)}\right]+b_r\right)\\
\tilde{h}&=\tanh\left(W_{\tilde{h}}\left[\text{agg}_a^{(l)},\ r\odot x_a^{(l-1)}\right]+b_{\tilde{h}}\right)\\
u&=\sigma\left(W_u\left[\text{agg}_a^{(l)},\ x_a^{(l-1)}\right]+b_u\right)\\
x_a^{(l)}&=(1-u)\odot x_a^{(l-1)}+u\odot\tilde{h}
\end{aligned}
$$

直观上：更新门 $u$ 决定“新嵌入里多少来自旧嵌入、多少来自邻居带来的新信息”。所以虽然聚合时没有把 a 自己算进去，a 的旧嵌入仍通过 GRU 保留下来。课件本身只写到 $\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$，GRU 内部的门控细节以 L11 为准。

!!! tip "考点"
    English: *GGNN is an instance of RecGNN. It uses the same aggregate and update modules in all layers: agg_a^(l) = Σ_{j∈N(a)} W x_j^(l-1) (no normalization), and x_a^(l) = GRU(x_a^(l-1), agg_a^(l)). It is called "gated" because it uses the GRU (Gated Recurrent Unit) model.*

---

## 总结 { #sec-1-summary-models }

### Slide 50 · GNN 模型总结 { #s50 }

![L17 Slide 50](../assets/slides/L17/s050.jpg){ .slide loading=lazy }

**这一页在说什么**（Summary of the GNN models）

- 目前 **GCN 和 GAN 是两个最流行的 GNN 模型**。在一些近期研究中，**GAN 表现优于 GCN**（因为它的注意力权重可学习，能区分不同邻居的重要性）。
- 在**非常大的图**中，**GraphSAGE** 表现较好（得益于采样，见 [Slide 41](#s41)）。

**五个模型一页对比**（$l$ 为层号；$\Vert$ 表示拼接）

| 模型 | 消息 $M$ | 聚合 $A$（范围） | 邻居权重 | 更新 $U$ | 各层模块 | 关键词 |
|---|---|---|---|---|---|---|
| MPNN | $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$ | 求和，$N(a)$ | 无 | 神经网络 | 每层 $(l)$ | 通用框架、拼接 |
| GCN | $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ | 求和，$N(a)$（不含自己） | 固定，由度决定 | $\sigma(\text{agg})$ | 每层不同 | 度归一化 |
| GAN | $\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$ | 求和，$N(a)\cup\{a\}$ | 可学习：softmax(LeakyReLU(…)) | $\sigma(\text{agg})$ | 每层不同 | 注意力、含自己 |
| GraphSAGE | $x_j^{(l-1)}$ | 平均，采样的 $N(a)\cup\{a\}$ | 等权平均 | $\sigma(W\cdot\text{agg})$ | 每层 $(l)$ | 采样、可扩展 |
| RecGNN (GGNN) | $W x_j^{(l-1)}$ | 求和，$N(a)$ | 无归一化 | $\operatorname{GRU}(x_a^{(l-1)},\text{agg})$ | **各层相同** | 参数共享、GRU |

**统一例子结果汇总**（节点 a，同一组 $x^{(l-1)}$、$W$，$\sigma$ = sigmoid）

| 模型 | $\text{agg}_a^{(l)}$ | $x_a^{(l)}$ |
|---|---|---|
| MPNN | (3, 2, 3, 0)（4 维） | 取决于 $U$（课件未指定） |
| GCN | (1.2247, 1.6330) | (0.7729, 0.8366) |
| GAN（$u=(1,0,1,-1)$，$m=0.2$） | (1.6577, 0.1242) | (0.8399, 0.5310) |
| GraphSAGE（全部 3 个邻居） | (1, 0.5)，再乘 $W$ 得 (1, 1) | (0.7311, 0.7311) |
| RecGNN | (3, 4) | $\operatorname{GRU}(x_a^{(l-1)},\text{agg})$，需 GRU 参数 |

!!! tip "考点"
    English: *Currently, GCN and GAN are two popular GNN models; in some recent studies, GAN performs better than GCN. In a very large graph, GraphSAGE could perform well because of its sampling technique.*

---

## 本章知识点速查 { #summary }

**1. 公式表**

| 名称 | 公式 |
|---|---|
| LeakyReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=m\cdot\text{net}$（$\text{net}<0$），$m$ 为小正数 |
| softmax | $\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}$ |
| 读出 readout | $z_G=R(\{x_i^{(l)}\mid i\text{ is a node}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| 聚合 aggregate | $\text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\})$ |
| 更新 update | $x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$ |
| MPNN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}]$；$U$ 为神经网络 |
| GCN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GAN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；$\alpha_{ja}^{(l)}=\operatorname{softmax}(\operatorname{LeakyReLU}((u^{(l)})^{T}[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}]))$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GraphSAGE | $\text{agg}_a^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}x_j^{(l-1)}$（$N(a)$ 为采样邻居）；$x_a^{(l)}=\sigma(W\cdot\text{agg}_a^{(l)})$ |
| RecGNN (GGNN) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}Wx_j^{(l-1)}$（无归一化）；$x_a^{(l)}=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$；各层共用 $A$、$U$ |

**2. 手算一层 GNN 的标准步骤**

1. 写出目标节点的邻居集合 $N(a)$（有向图取入邻居），以及要用到的度 $\lvert N(j)\rvert$、$\lvert N(a)\rvert$；
2. 确认模型的求和 / 平均范围：GCN、MPNN、RecGNN 用 $N(a)$；GAN、GraphSAGE 用 $N(a)\cup\{a\}$（GraphSAGE 还要按采样数取子集）；
3. 先算好每个需要的 $W x_j$（矩阵乘向量，“行 · 列”）；
4. 算每个邻居的系数：GCN 用 $1/\sqrt{\text{度}\times\text{度}}$；GAN 用拼接 → 与 $u$ 点积 → LeakyReLU → softmax；GraphSAGE 用 $1/(\lvert S(a)\rvert+1)$；RecGNN 系数为 1；
5. 加权求和得到 $\text{agg}_a^{(l)}$；
6. 按模型做更新：$\sigma(\text{agg})$、$\sigma(W\cdot\text{agg})$ 或 GRU，$\sigma$ 逐分量计算；
7. 若题目接着问距离，就对两个新嵌入算欧氏距离；若问图嵌入，就做 readout。

**3. 关键英文表述**

- *A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*
- *Node-level task: predict whether a node is in one group. Edge-level task: predict whether two nodes are connected with strong strength. Graph-level task: predict whether a whole graph belongs to one category.*
- *Three types of embedding: node embedding, edge embedding, graph embedding.*
- *Initially, each node has an initialized embedding vector (the feature vector or a randomized vector); after each layer, the embedding of each node is updated.*
- *Readout: z_G = R({x_i^(l) | i is a node}); R could be max, min, avg or a neural network.*
- *Each node embedding is updated with an aggregate operation A^(l) and an update operation U^(l) according to the neighborhood of the node.*
- *GCN vs GAN: (1) fixed weight from degrees vs learnable attention weight; (2) no weight to itself vs a weight to itself.*
- *GraphSAGE is scalable due to its sampling technique (a user parameter specifies the number of sampled neighbors).*
- *RecGNN vs GCN: (1) same module in all layers vs different modules; (2) no normalization vs degree normalization.*
- *GGNN is an instance of RecGNN that uses GRU in the update operation.*

**4. 常见陷阱**

- LeakyReLU 的 $m$ 是**小正数**；net < 0 时输出是小的负数。
- softmax 的分母包含所有项（GAN 中包括 $j=a$ 自己）；先 LeakyReLU 再 softmax。
- 拼接 ‖ ≠ 加法；拼接顺序按课件：MPNN 是 $x_j\,\Vert\,x_a$，GAN 是 $Wx_a\,\Vert\,Wx_j$。
- GCN **不含自己**，更新不用 $x_a^{(l-1)}$；系数要用**两个**度并开根号。课程版本不加自环。
- GraphSAGE 求平均时分母要 **+1**（算上自己），且只用采样到的邻居。
- RecGNN **没有归一化**；“共用模块”指 $A$、$U$、$W$ 相同，不是指嵌入相同。
- readout 的 max / min / avg 都是**逐维**计算，用的是最后一层的嵌入。
- “GAN” 在本课 = Graph Attention Network，不是生成对抗网络。
- 同一层内所有节点都用**上一层**的嵌入计算（同步更新）。
- 字母 $l$ 既表示总层数，也表示当前层号；小写 l 和数字 1 别混。

**5. 与其他章节的联系**

- **L10 神经网络**：激活函数（sigmoid、tanh、ReLU）、可学习参数、反向传播训练。GNN 的每次更新本质上就是“加权求和 + 激活”。
- **L11 RNN / GRU**：RecGNN 像 RNN 一样在各层共用模块；GGNN 的更新直接调用 GRU。
- **L15 网页数据库**：web data 是 GNN 的典型应用。补充：PageRank 的迭代 $r\leftarrow Mr$ 也是“每个网页从入链邻居收集按出度归一化的分数”，与 GCN 的“按度归一化地聚合邻居”思想相近。
- **L16 图**：同一张例图；vertex embedding distance 和 graph embedding distance 所用的嵌入就是 GNN 的 $x_v^{(l)}$ 和 $z_G$。2022 Final Q7 把 L16 的随机游走 / 嵌入距离和本章的 GCN 放在同一道大题里考。
- **L18 向量数据库**：GNN 等模型产出的嵌入向量，正是向量数据库存储和做相似度检索的对象。
