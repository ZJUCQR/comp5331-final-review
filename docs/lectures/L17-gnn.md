# L17 · 图神经网络 (Graph Neural Network)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(e)](../papers/final-2022.md#q7e)

## 本章导学 { #intro }

**这一章解决什么问题？** 社交网络、分子、网页等数据天生是**图 (graph)**：节点数不固定、节点没有天然顺序、每个节点邻居数不同，普通神经网络无法直接处理。**图神经网络 (Graph Neural Network, GNN)** 给每个节点一个**嵌入 (embedding)** 向量，每层每个节点“**收消息 (M) → 汇总 (A) → 更新自己 (U)**”，重复 $l$ 层后可做节点级 / 边级 / 图级预测；最后用**读出 (readout, R)** 得到整图嵌入 $z_G$。五个模型（MPNN、GCN、GAN、GraphSAGE、RecGNN）的区别只在 M、A、U 怎么选。

!!! tip "考试重要程度"
    - **2022 Final Q7(e)** 直接考了一层 **GCN** 的计算（给定 $W$、各节点上一层的嵌入、sigmoid，算两个节点的新嵌入，再算二者的欧氏距离），见 [2022 Final](../papers/final-2022.md)。
    - 2026 课堂板书演示过：readout 的 max / avg、MPNN 的拼接求和、sigmoid 逐元素作用、$W$ 与拼接向量的点积、GraphSAGE 从 100 个邻居里采样 10 个。
    - 预计题型：**计算题**（GCN / MPNN / GraphSAGE / GAN 一层的 $\text{agg}_a^{(l)}$ 和 $x_a^{(l)}$、softmax、readout）；**简答题**（三类任务各举一例；GCN vs GAN 两点差别；RecGNN vs GCN 两点差别；GraphSAGE 为什么可扩展）。

---

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### 回顾：已学过的五种激活函数 { #s3 }

![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }

!!! note "前置知识：神经元与激活函数"
    神经元先算净输入 $\text{net}=w_1x_1+\cdots+w_nx_n+b$，再输出 $y=f(\text{net})$；激活函数引入**非线性**。**作用在向量上时逐分量 (element-wise) 计算**（课堂板书例）：

    $$
    \sigma\left(\begin{bmatrix}0.1\\0.2\end{bmatrix}\right)=\begin{bmatrix}\sigma(0.1)\\\sigma(0.2)\end{bmatrix}=\begin{bmatrix}0.5250\\0.5498\end{bmatrix}
    $$

L10 学过的激活函数 (activation function)：

| 激活函数 | 公式 | 值域 | 出处 |
|---|---|---|---|
| Threshold / Step / Hard Limiter | $y=1$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$） | $\{0,1\}$ | [L10 · 阈值函数 / 阶跃函数 / 硬限幅器](L10-neural-network.md#s12) |
| Linear (Identity) | $y=\text{net}$ | 全体实数 | [L10 · 线性函数（恒等函数）](L10-neural-network.md#s13) |
| ReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$），即 $y=\max(0,\text{net})$ | $[0,+\infty)$ | [L10 Slide 14](L10-neural-network.md#s14) |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | [L10 · Sigmoid 函数](L10-neural-network.md#s15) |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | [L10 · tanh 函数（双曲正切）](L10-neural-network.md#s16) |

本章 GNN 公式里的 $\sigma(\cdot)$ 按 **sigmoid** 算（课堂板书 “σ : sigmoid function”，2022 Final 官方解答亦然）。

### 复习 ReLU (Rectified Linear Unit) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\0 & \text{if net}<0\end{cases}
$$

**例**：$\operatorname{ReLU}(2.5)=2.5$，$\operatorname{ReLU}(0)=0$，$\operatorname{ReLU}(-3)=0$，$\operatorname{ReLU}(-100)=0$。

缺点：负数全被压成 0（$-3$ 和 $-100$ 输出一样）；负半轴斜率为 0，梯度为 0。LeakyReLU 就是为了解决这两点。

### LeakyReLU 的定义 { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\m\cdot\text{net} & \text{if net}<0\end{cases}
$$

**m is a small positive value.** net < 0 时不再截断为 0，而是“漏 (leaky)”出斜率为 $m$ 的一小段。

**手算对比**（$m$ 取 0.01 和 0.2；GAN 原论文取 $m=0.2$）

| net | ReLU | LeakyReLU（$m=0.01$） | LeakyReLU（$m=0.2$） |
|---|---|---|---|
| 3 | 3 | 3 | 3 |
| 0 | 0 | 0 | 0 |
| −1 | 0 | −0.01 | −0.2 |
| −10 | 0 | −0.1 | −2 |

ReLU 把 −1 和 −10 都变成 0；LeakyReLU 保留了顺序（−0.2 > −2）。

!!! info "为什么 GNN 里要用 LeakyReLU？"
    GAN（[GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数](#s39)）先对注意力原始分数做 LeakyReLU 再 softmax。若用 ReLU，所有负分数都变 0，softmax 后这些邻居权重完全相同（$e^0=1$）；LeakyReLU 保留了负分数之间的大小差异。

!!! warning "易错点"
    - **$m$ 本身是正数**（small **positive** value）。当 net < 0 时，输出 $m\cdot\text{net}$ 是一个绝对值很小的**负数**。不要写成 “small negative value”。
    - 等价写法（$0<m<1$ 时）：$\operatorname{LeakyReLU}(\text{net})=\max(m\cdot\text{net},\ \text{net})$。
    - 两个极端：$m=0$ 时退化成 ReLU；$m=1$ 时变成线性函数 $y=\text{net}$。

!!! tip "考点"
    可能考：写出 LeakyReLU 的定义，或给 net 和 $m$ 求输出。

    English: *LeakyReLU is a variation of ReLU: y = net if net ≥ 0, and y = m · net if net < 0, where m is a small positive value. Unlike ReLU, it does not map all negative inputs to 0.*

### softmax 的定义 { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

- 有 $k$ 个可能的结果 (outcomes)，每个结果有一个“重要性”分数 (importance score)：$s_1,s_2,\ldots,s_k$；
- softmax 定义为

$$
\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}
$$

!!! note "前置知识：指数函数 $e^x$"
    $e\approx2.718$；**$e^x>0$ 恒成立**、**单调递增**、$e^0=1$、$e^{a+b}=e^a\cdot e^b$。常用值：$e^1=2.718282$，$e^2=7.389056$，$e^3=20.085537$，$e^{-1}=0.367879$。

**性质**

1. **每个输出都在 (0, 1) 之间**：分子 $e^{s_i}>0$，分母是所有正数之和，比分子大（$k\ge2$ 时）。
2. **所有输出加起来等于 1** → 可当概率分布 / 权重。
3. **保持大小顺序**（$e^x$ 单调递增，分数越大 softmax 值越大）。
4. **“软”的最大值**：分数最大者拿最多权重，但其他权重不为 0；指数会**放大差距**（分数差 1，权重差 $e\approx2.7$ 倍）。

不能直接用 $s_i/\sum_j s_j$ 归一化：分数可能为负或和为 0（如 $(-1,2)$ 会得到 $-1$ 的“概率”）；softmax 先取指数，保证全为正。

!!! tip "考点"
    English: *Given k possible outcomes with importance scores s₁, …, s_k, softmax(s_i) = e^{s_i} / Σ_{j=1}^{k} e^{s_j}. The outputs are positive and sum to 1, so they can be used as probabilities / weights.*

### softmax 手算例子 { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

**题目**：4 个可能的结果，$s_1=0.5$，$s_2=0.2$，$s_3=0.3$，$s_4=0.8$。课件算出

$$
\operatorname{softmax}(s_1)=\frac{e^{s_1}}{e^{s_1}+e^{s_2}+e^{s_3}+e^{s_4}}=\frac{e^{0.5}}{e^{0.5}+e^{0.2}+e^{0.3}+e^{0.8}}=0.2558
$$

**逐步手算**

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

大小顺序 $s_4>s_1>s_3>s_2$ 被保留；分数最高的 $s_4=0.8$ 只拿到 34.5%，而不是 100%（“软”最大值）。

!!! warning "易错点"
    - 分母要把**所有** $k$ 个 $e^{s_j}$ 都加上，**包括** $e^{s_i}$ 自己。
    - 是 $e^{s_i}$，不是 $s_i$ 本身。不要把 $0.5/(0.5+0.2+0.3+0.8)=0.2778$ 当成答案。
    - 计算器要用 $e^x$ 键，中间结果至少保留 4–6 位小数，最后再四舍五入。

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### GNN：对图的所有属性做“可优化的变换” { #s10 }

![L17 Slide 10](../assets/slides/L17/s010.jpg){ .slide loading=lazy }

- 给定一张图，可以用 GNN 对它建模 (model it)。
- 例子：**社交网络 (social network)**、**分子数据 (molecular data)**、**网页数据 (web data)**。
- 定义：*A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*

**逐词拆解这个定义**

| 关键词 | 含义 |
|---|---|
| optimizable（可优化的） | 变换里有**可学习参数**（后面的 $W^{(l)}$、$u^{(l)}$ 等），可以用训练数据通过反向传播 + 梯度下降来调，和 L10 训练神经网络一样 |
| transformation（变换） | 输入一组向量，输出一组新向量 |
| all attributes of the graph | 图上所有挂着的信息：**节点 (nodes)** 的属性、**边 (edges)** 的属性、**全局上下文 (global-context)**，也就是整张图的属性。分别对应 [三种嵌入：节点嵌入 x、边嵌入 y、图嵌入 z_G](#s16) 的节点嵌入 $x$、边嵌入 $y$、图嵌入 $z_G$ |
| preserves graph properties（保持图的性质） | 变换只改各个节点 / 边 / 图上挂的**向量**，**不改图的连接结构**：谁和谁相连，变换前后完全一样 |

### GNN 能做的三类任务 { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

| 任务 | 课件原话 | 通俗解释 / 例子 | 主要用哪个嵌入 |
|---|---|---|---|
| **Node-level task（节点级）** | To predict whether a node is in one group | 给单个节点分类。例：判断某用户是否属于“诈骗账号”这一组；预测例图中某节点的标签是不是 k1 | 该节点的嵌入 $x_v^{(l)}$ |
| **Edge-level task（边级）** | To predict whether two nodes are connected with strong strength | 判断两个节点之间的关系强不强、会不会相连。例：好友推荐，即 a 和 c 会不会成为好朋友 | 两个端点的嵌入（或边嵌入 $y_{uv}$） |
| **Graph-level task（图级）** | To predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein) | 给**整张图**分类。例：一个分子（整张图）是不是某种蛋白质 | 图嵌入 $z_G$（[读出操作 (Readout)：由节点嵌入得到图嵌入](#s25) 的 readout） |

!!! tip "考点"
    简答题可能问：*Describe three kinds of tasks that a GNN can perform and give an example of each.*

    答题要点（English）：

    - *Node-level task: to predict whether a node is in one group (e.g., whether a user in a social network is a fraudster).*
    - *Edge-level task: to predict whether two nodes are connected with strong strength (e.g., whether two users will become close friends).*
    - *Graph-level task: to predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein).*

### 回顾：普通神经网络 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

普通神经网络：输入**一个固定长度的向量** (input vector)，输出一个目标属性 (output attribute)。图的节点数可变、没有顺序、邻居数各不相同，无法直接塞进去——GNN 要解决“图怎么喂进神经网络”。

本章标注 “learnable parameter” 的 $W^{(l)}$、$u^{(l)}$ 由训练（反向传播 + 梯度下降）学出；**考试计算题会直接给出数值**，只需做前向计算。

### 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }
    ![L17 Slide 14](../assets/slides/L17/s014.jpg){ .slide loading=lazy }

**RNN = Neural Network with a Loop**：处理序列数据时每个时间戳都用**同一个**模块，并把上一时刻的输出绕回来作为额外输入（L11）。后面的 **RecGNN**（[RecGNN 与 GCN 的差别一：各层是否共用同一个模块](#s44)）在所有层用**同一个**模块，就像 RNN 在所有时间戳用同一个单元；其实例 GGNN 直接用 **GRU** 做更新。

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### 例图：7 个带标签的节点 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

无向图，7 个节点 a–g，8 条边：a–b、b–c、c–e、a–d、d–e、a–f、f–g、g–e。节点**标签 (label)**：a：k1，b：k2，c：k1，d：k3，e：k2，f：k1，g：k2。本章例子都在这张图上讲（与 L16 例图相同），重点是节点 a。

!!! note "前置知识：图的基本术语"
    - **邻居集合 (neighborhood)** $N(v)$：和 $v$ 直接有边相连的节点集合，如 $N(a)=\{b,d,f\}$；**度 (degree)** $\lvert N(v)\rvert$：邻居个数（GCN 要用）。
    - **跳数 (hop)**：两个节点之间最短路径的边数。
    - 有向图（2022 Final 考过）里，课程官方解答把 $N(v)$ 取为**指向 $v$ 的节点**（入邻居），度也按这个集合的大小算。

本图每个节点的邻居和度：

| 节点 $v$ | 标签 | $N(v)$ | 度 $\lvert N(v)\rvert$ |
|---|---|---|---|
| a | k1 | {b, d, f} | 3 |
| b | k2 | {a, c} | 2 |
| c | k1 | {b, e} | 2 |
| d | k3 | {a, e} | 2 |
| e | k2 | {c, d, g} | 3 |
| f | k1 | {a, g} | 2 |
| g | k2 | {e, f} | 2 |

### 三种嵌入：节点嵌入 x、边嵌入 y、图嵌入 z_G { #s16 }
<span id="s17"></span><span id="s18"></span>

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–18 页原图（逐步展示）"
    ![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }
    ![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }
    ![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

- **节点嵌入 (node embedding)**：每个节点一个，$x_a,\ldots,x_g$，共 7 个；
- **边嵌入 (edge embedding)**：每条边一个，$y_{ab},y_{bc},y_{ce},y_{ad},y_{de},y_{af},y_{fg},y_{eg}$，共 8 个；
- **图嵌入 (graph embedding)**：整张图一个，$z_G$。

第 18 页去掉了边嵌入：本章五个模型**只用节点嵌入和图嵌入**——GNN 一层层更新节点嵌入，最后由节点嵌入得到 $z_G$。

!!! note "嵌入与欧氏距离"
    **嵌入 (embedding)**：用一个 $d$ 维实数向量代表一个对象（节点、边或整张图），**相似的对象向量也接近**。常用**欧氏距离**衡量，课堂板书例：a 的嵌入 $(0.2,0.3,0.5)$，e 的嵌入 $(0.1,0.2,0.6)$，

    $$
    \text{dist}(a,e)=\sqrt{(0.2-0.1)^2+(0.3-0.2)^2+(0.5-0.6)^2}=\sqrt{0.03}=0.1732
    $$

    这就是 L16 的 vertex embedding distance；两张图 $z_G$ 之间的距离就是 graph embedding distance。

!!! tip "考点"
    English: *There are three types of embedding: node embedding (one vector per node), edge embedding (one vector per edge) and graph embedding (one vector for the whole graph, z_G).*

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L17 Slide 19](../assets/slides/L17/s019.jpg){ .slide loading=lazy }
    ![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

**黑盒视角**：输入所有节点的**初始**嵌入 $x_a^{(0)},\ldots,x_g^{(0)}$，输出**最终**嵌入 $x_a^{(l)},\ldots,x_g^{(l)}$ 和 $z_G$。**拆开黑盒**：$l$ 层串联：

```text
{x_a(0),...,x_g(0)} -> Layer 1 -> {x(1)} -> Layer 2 -> {x(2)} -> ... -> {x(l-1)} -> Layer l -> {x(l)}  ->  z_G
```

- 上标 $(k)$ = 经过 $k$ 层之后的嵌入。每层的输入、输出都是**所有节点**的嵌入；节点个数和连接结构不变，只更新每个节点上的向量（“preserves graph properties”）。
- 最终嵌入 $x_v^{(l)}$ 可直接用于节点级任务；汇总成 $z_G$ 后用于图级任务（[读出操作 (Readout)：由节点嵌入得到图嵌入](#s25)）。

!!! warning "易错点：字母 l 的两种用法"
    $l$ 在 [把 GNN 看成黑盒，再拆成 l 层](#s19) 是**总层数**；从 [两个操作：聚合 A(l) 与更新 U(l)](#s26) 起公式里的 $l$ 表示“**当前这一层**”，$l-1$ 是它的前一层。小写 l 和数字 1 别看混。

### 逐层动画：嵌入一层一层被更新 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L17 Slide 24](../assets/slides/L17/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }
    ![L17 Slide 22](../assets/slides/L17/s022.jpg){ .slide loading=lazy }
    ![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }
    ![L17 Slide 24](../assets/slides/L17/s024.jpg){ .slide loading=lazy }

- *Initially, each node has an initialized embedding vector (which could be the feature vector or a randomized vector).*
- *After we process one layer of the GNN network, the embedding vector of each node is updated*；每多处理一层就再更新一次：$x^{(0)}\to x^{(1)}\to x^{(2)}\to\cdots\to x^{(l-1)}$。

**初始嵌入**：**特征向量 (feature vector)**（节点有属性就直接用，如板书 Ray 的 (Computer, History) = (100, 40)）；或**随机向量 (randomized vector)**（没有可用属性时）。

**多一层，就多看一跳**：每层节点只从**直接邻居**收集信息，所以 $x_v^{(k)}$ 只可能受到与 $v$ 距离不超过 $k$ 跳的节点影响（例：$x_a^{(1)}$ 只受 {b, d, f} 影响；a 的 2 跳以内已覆盖全图）。层数 $l$ 决定了每个节点“视野”的大小。

### 读出操作 (Readout)：由节点嵌入得到图嵌入 { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

- *We want to generate the graph embedding vector according to all node embedding vectors. This operation is called a **readout** operation denoted by R.*

$$
z_G=R\left(\{x_i^{(l)}\mid i\text{ is a node}\}\right)
$$

- *R could be max, min, avg and a neural network model.*（“and” 应读作 “or”）

**max / min / avg 怎么算：逐维 (element-wise) 计算**

板书例：$x_a^{(l)}=(0.1,0.2)$，$x_b^{(l)}=(0.3,0.4)$。

| $R$ | 计算 | $z_G$ |
|---|---|---|
| max | $(\max(0.1,0.3),\ \max(0.2,0.4))$ | $(0.3,\ 0.4)$ |
| avg | $\left(\frac{0.1+0.3}{2},\ \frac{0.2+0.4}{2}\right)$ | $(0.2,\ 0.3)$ |
| min（板书没写，按同样方法） | $(\min(0.1,0.3),\ \min(0.2,0.4))$ | $(0.1,\ 0.2)$ |
| neural network | 把 $x_a^{(l)}$、$x_b^{(l)}$ 都输入一个神经元 / 神经网络，其输出就是 $z_G$ | 取决于网络参数 |

!!! warning "易错点"
    - max 是**每一维分别取最大**，不是“选范数最大的那个向量”。板书例子两者恰好相同，只是因为 $x_b$ 每一维都比 $x_a$ 大。
    - readout 用的是**最后一层**的嵌入 $x_i^{(l)}$，不是初始的 $x_i^{(0)}$。

!!! tip "考点"
    English: *A readout operation R generates the graph embedding z_G from all node embeddings after the last layer: z_G = R({x_i^(l) | i is a node}). R could be max, min, avg or a neural network model.* 计算题：给出若干节点的最终嵌入，求 max / avg / min readout。

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

每个节点的嵌入，都根据**该节点的邻域 (neighborhood)**，用下面两个操作来更新：

- **Aggregate operation（聚合操作）**，记为 $A^{(l)}$；
- **Update operation（更新操作）**，记为 $U^{(l)}$；

其中 $l$ 是网络的层号 (level number)。上标 $(l)$ 说明**每一层可以有自己的** $A$ 和 $U$（这一点在比较 GCN 与 RecGNN 时很关键，见 [RecGNN 与 GCN 的差别一：各层是否共用同一个模块](#s44)）。

### 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

节点 a 的嵌入根据它的邻域 $N(a)=\{b,d,f\}$ 更新（*This node embedding will be updated according to the neighborhood of node a, denoted by N(a).*）：b、d、f 各向 a 发一条**消息 (message)** $M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})$；图中节点嵌入都是上一层的值 $x_v^{(l-1)}$。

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

**把公式对节点 a 完全展开**

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\{M^{(l)}(x_b^{(l-1)},x_a^{(l-1)}),\ M^{(l)}(x_d^{(l-1)},x_a^{(l-1)}),\ M^{(l)}(x_f^{(l-1)},x_a^{(l-1)})\}\right)
$$

**同步更新**：同一层里，所有节点都用**上一层**的值 $x^{(l-1)}$ 计算，算完再一起换成 $x^{(l)}$。不要用本层刚算出来的 $x_b^{(l)}$ 去算 $x_a^{(l)}$。

后面五个模型（[MPNN：对 “邻居 ‖ 自己” 的拼接求和](#s30) 起）都是这个框架的特例，区别只在于 $M^{(l)}$、$A^{(l)}$、$U^{(l)}$ 怎么选。

!!! example "本章统一手算例子：设定（后面五个模型都用它）"
    只看第 $l$ 层对节点 a 的更新。a 的邻居 $N(a)=\{b,d,f\}$，度 $\lvert N(a)\rvert=3$，$\lvert N(b)\rvert=\lvert N(d)\rvert=\lvert N(f)\rvert=2$（见 [例图：7 个带标签的节点](#s15) 的表）。假设上一层的嵌入（2 维）为

    $$
    x_a^{(l-1)}=\begin{bmatrix}1\\0\end{bmatrix},\quad x_b^{(l-1)}=\begin{bmatrix}0\\1\end{bmatrix},\quad x_d^{(l-1)}=\begin{bmatrix}1\\1\end{bmatrix},\quad x_f^{(l-1)}=\begin{bmatrix}2\\0\end{bmatrix}
    $$

    可学习参数（假设已训练好）$W=\begin{bmatrix}1&0\\0&2\end{bmatrix}$，激活函数 $\sigma$ 取 sigmoid。先把 $Wx$ 都算好：

    $$
    Wx_a=\begin{bmatrix}1\\0\end{bmatrix},\quad Wx_b=\begin{bmatrix}0\\2\end{bmatrix},\quad Wx_d=\begin{bmatrix}1\\2\end{bmatrix},\quad Wx_f=\begin{bmatrix}2\\0\end{bmatrix}
    $$

    结果在 [MPNN](#s30)、[GCN](#s32)、[GAN](#s39)、[GraphSAGE](#s42)、[RecGNN](#s49) 各页给出，最后在 [GNN 模型总结](#s50) 汇总对比。

!!! note "前置知识：矩阵乘向量（“行 · 列”）"
    $$
    \begin{bmatrix}p&q\\r&s\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}px+qy\\rx+sy\end{bmatrix}
    $$

    例（2022 Final 的数据）：$\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}=\begin{bmatrix}0.04+0.40\\0.16+0.24\end{bmatrix}=\begin{bmatrix}0.44\\0.40\end{bmatrix}$。

!!! tip "考点"
    English: *In each layer, each node embedding is updated according to its neighborhood with two operations. Aggregate: agg_a^(l) = A^(l)({M^(l)(x_j^(l-1), x_a^(l-1)) | j ∈ N(a)}), which collects the messages from all neighbors of node a. Update: x_a^(l) = U^(l)(x_a^(l-1), agg_a^(l)), which combines the previous embedding of node a with the aggregated information.*

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L17 Slide 30](../assets/slides/L17/s030.jpg){ .slide loading=lazy }

MPNN 的选择：

- 聚合函数取**求和**：

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：*$M^{(l)}$ could be $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$*，“‖” = **concatenation（拼接）**；
- 更新：*$U^{(l)}(\cdot,\cdot)$ could be a neural network model*，即更新函数可以是一个神经网络。

合起来，MPNN 的聚合结果为

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\left[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}\right]
$$

!!! note "前置知识：向量拼接 (concatenation) ‖"
    把两个向量**首尾接起来**，维度相加，而不是数值相加。板书例：

    $$
    (0.1,0.2)\,\Vert\,(0.3,0.4)=(0.1,0.2,0.3,0.4)
    $$

    两个 2 维向量拼成一个 4 维向量。**顺序有关**：$(0.3,0.4)\,\Vert\,(0.1,0.2)=(0.3,0.4,0.1,0.2)$，结果不同。MPNN 按课件写法，**邻居 $x_j$ 在前，自己 $x_a$ 在后**。

**统一例子手算（节点 a，设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）**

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

Step 4：更新。课件没给 $U$ 的具体形式，考 MPNN 通常只要求算到 $\text{agg}_a^{(l)}$，或题目另给 $U$。板书演示过“一个神经元”的做法：权重向量与 4 维拼接向量做点积，再过 sigmoid。例如 $w=(0.5,0.6,0.7,0.8)$ 与 $(0.1,0.2,0.3,0.4)$：

$$
w\cdot v=0.5\times0.1+0.6\times0.2+0.7\times0.3+0.8\times0.4=0.05+0.12+0.21+0.32=0.70,\quad\sigma(0.70)=0.6682
$$

!!! warning "易错点"
    - ‖ 是**拼接**不是加法：2 维 ‖ 2 维 = 4 维。
    - 求和只对 $j\in N(a)$（邻居）进行，不包括 a 本身；但 a 自己的信息通过每条消息里的 $x_a^{(l-1)}$ 进入，在结果里被算了 $\lvert N(a)\rvert$ 次（例子中第 3 维的 3 就是这么来的）。

!!! tip "考点"
    English: *In MPNN, the aggregate function is a summation over all neighbors, A^(l) = Σ_{j∈N(a)} M^(l)(x_j^(l-1), x_a^(l-1)), where the message M^(l) could be the concatenation x_j^(l-1) ‖ x_a^(l-1). The update function U^(l) could be a neural network model.*

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### GCN：按度数归一化的加权求和 { #s32 }

![L17 Slide 32](../assets/slides/L17/s032.jpg){ .slide loading=lazy }

GCN 的选择：

- 聚合：求和

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
$$

- *$W^{(l)}$ is a learnable parameter*，$W^{(l)}$ 是可学习参数（一个矩阵）；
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
3. 对所有邻居求和后过 $\sigma$。**更新只用 $\text{agg}_a^{(l)}$，完全不用 a 自己的旧嵌入 $x_a^{(l-1)}$**，求和也不含 a 本身。

!!! info "为什么要除以 √(度 × 度)？"
    除以 $\sqrt{\lvert N(a)\rvert}$：防止度大的节点求和结果过大、尺度失衡；除以 $\sqrt{\lvert N(j)\rvert}$：“大 V” 邻居把信息发给很多节点，对每个节点的影响应变小。合起来是两个度的几何平均（对称归一化）。

**统一例子手算：节点 a**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）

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

**再算一个系数不同的节点 b**（再假设 $x_c^{(l-1)}=(2,1)$，所以 $Wx_c=(2,2)$）

$N(b)=\{a,c\}$，$\lvert N(b)\rvert=2$。a 的系数 $\frac{1}{\sqrt{3\times2}}=0.408248$，c 的系数 $\frac{1}{\sqrt{2\times2}}=0.5$：

$$
\text{agg}_b^{(l)}=0.408248\begin{bmatrix}1\\0\end{bmatrix}+0.5\begin{bmatrix}2\\2\end{bmatrix}=\begin{bmatrix}1.408248\\1.000000\end{bmatrix},\qquad x_b^{(l)}=\sigma(\text{agg}_b^{(l)})=\begin{bmatrix}0.803490\\0.731059\end{bmatrix}
$$

度大的邻居 a（度 3）拿到的系数比度小的邻居 c（度 2）小。

!!! tip "考点：2022 Final Q7(e) 原型"
    2022 Final Q7(e) 就是 GCN 一层的计算：在一张**有向图**上，给 $W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}$、上一层嵌入和 sigmoid，求节点 a、e 过一层 GCN 后的嵌入，再求两者的欧氏距离。官方解答的写法是：先写出 $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ 和 $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$，然后逐个节点代入。完整解析见 [2022 Final](../papers/final-2022.md)。

    English: *In GCN, agg_a^(l) = Σ_{j∈N(a)} 1/√(|N(j)|×|N(a)|) W^(l) x_j^(l-1), and x_a^(l) = σ(agg_a^(l)), where W^(l) is a learnable parameter.*

!!! warning "易错点"
    - **有向图时** $N(v)$ 按 2022 官方解答取**指向 $v$ 的节点**，$\lvert N(j)\rvert$ 也是 $j$ 的入邻居个数。
    - **不包括自己**：求和只对邻居，更新只用 $\sigma(\text{agg})$。**本课程的 GCN 不加自环 (self-loop)**（原论文会加），考试按课件来。
    - 两个度都要用：$\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}$，不是只用 $\lvert N(a)\rvert$；而且要开根号。
    - $\sigma$ 逐分量作用，结果仍是向量。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L17 Slide 34](../assets/slides/L17/s034.jpg){ .slide loading=lazy }

- Graph Attention Network (GAN) 和 Graph Convolution Network (GCN) **很相似**；
- 有两个主要差别 (two major differences)。
- **第一个差别与注意力 / 权重 (attention/weight) 有关**：
    - 在 GCN 中，节点对每个邻居的注意力 / 权重是**固定的 (fixed)**，由节点的度推出（即 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$）；
    - 在 GAN 中，节点对每个邻居的注意力权重是**可学习的 (learnable)**，从数据中学出来。

### GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L17 Slide 35](../assets/slides/L17/s035.jpg){ .slide loading=lazy }

**第二个差别（也与 attention/weight 有关）**：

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

### 在 GCN 公式上标出两点差别 { #s37 }

![L17 Slide 37](../assets/slides/L17/s037.jpg){ .slide loading=lazy }

同一个 GCN 模型上标出与 GAN 的两点差别：

1. 求和下标 $j\in N(a)$：*Note that we consider all neighbors of node a (**but not node a itself**).* → **差别二**（GCN 对自己没有权重）。
2. 系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$：*Note that this corresponds to the **fixed attention/weight**.* → **差别一**（GCN 的权重固定）。

### GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L17 Slide 39](../assets/slides/L17/s039.jpg){ .slide loading=lazy }

GAN 的选择：

- 聚合：求和范围变成 $N(a)\cup\{a\}$，**连自己也算进来**：

$$
A^{(l)}=\sum_{j\in N(a)\cup\{a\}}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：系数 $\alpha_{ja}^{(l)}$ 取代了 GCN 的固定系数：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\alpha_{ja}^{(l)}\,W^{(l)}x_j^{(l-1)}
$$

- 注意力系数：

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right)\right)
$$

- *$u^{(l)}$ is a learnable parameter*；
- 更新：与 GCN 相同，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$。

**把注意力公式拆开**：对固定的节点 a，先给 $N(a)\cup\{a\}$ 中每个 $j$ 算一个原始分数 $e_{ja}$，再在这**一组**分数上做 softmax（[softmax 的定义](#s8)）：

$$
e_{ja}=\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right),\qquad\alpha_{ja}^{(l)}=\frac{\exp(e_{ja})}{\sum_{k\in N(a)\cup\{a\}}\exp(e_{ka})}
$$

- $W^{(l)}x_a^{(l-1)}$ 和 $W^{(l)}x_j^{(l-1)}$ 各是 $d'$ 维，拼接后是 $2d'$ 维；
- $u^{(l)}$ 也是 $2d'$ 维的可学习向量。$(u^{(l)})^{T}[\ldots]$ 就是点积，得到一个**数**，即“a 应该多关注 $j$”的原始分数；
- LeakyReLU（[LeakyReLU 的定义](#s6)）保留负分数之间的大小差异；
- softmax 让 a 的所有权重（包括 $\alpha_{aa}$）**加起来等于 1**，所以 GAN 不需要再做度归一化。$\text{agg}_a^{(l)}$ 本身就是 $W^{(l)}x_j^{(l-1)}$ 的**加权平均**。

**计算步骤清单**

1. 对 $v\in\{a\}\cup N(a)$ 算出 $W^{(l)}x_v^{(l-1)}$；
2. 对每个 $j\in N(a)\cup\{a\}$：拼接 $[W x_a\,\Vert\,W x_j]$，与 $u^{(l)}$ 做点积；
3. 过 LeakyReLU；
4. 对这 $\lvert N(a)\rvert+1$ 个分数做 softmax，得到 $\alpha_{ja}^{(l)}$；
5. $\text{agg}_a^{(l)}=\sum_{j}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；
6. $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$。

**统一例子手算：节点 a**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)；再假设 $u^{(l)}=(1,0,1,-1)$，LeakyReLU 取 $m=0.2$）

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

**和 GCN 对比（同一组数据）**：GCN 对 b、d、f 一视同仁，系数都是 0.4082，对自己是 0；GAN 则“学会”主要听 f（68.6%），自己占 25.2%，b、d 只占约 3%。

!!! warning "易错点"
    - softmax 的分母要对 $N(a)\cup\{a\}$ 的**全部** $\lvert N(a)\rvert+1$ 项求和，别漏了自己那一项 $j=a$。
    - 拼接顺序按课件：**$W x_a$ 在前、$W x_j$ 在后**。$u$ 的前半段乘自己、后半段乘邻居，顺序反了结果会变。
    - $\alpha_{ja}$ 是对 $W x_j$ 加权（先乘 $W$），不是对 $x_j$ 加权。
    - 先 LeakyReLU 再 softmax，顺序不能反。
    - GAN 的可学习参数有两个：$W^{(l)}$ 和 $u^{(l)}$。

!!! tip "考点"
    English: *In GAN, agg_a^(l) = Σ_{j∈N(a)∪{a}} α_ja^(l) W^(l) x_j^(l-1), where α_ja^(l) = softmax(LeakyReLU(u^(l)T [W^(l) x_a^(l-1) ‖ W^(l) x_j^(l-1)])) and u^(l) is a learnable parameter; x_a^(l) = σ(agg_a^(l)). The attention weights are learnt from the data and include the node itself.* 计算题可能给出 $W$、$u$、$m$ 和各节点的嵌入，要求算出 $\alpha$ 和新嵌入。

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L17 Slide 41](../assets/slides/L17/s041.jpg){ .slide loading=lazy }

- GraphSAGE 的优点是**可扩展 (scalable)**，原因是它的**采样技术 (sampling techniques)**；
- 因此 GraphSAGE 在节点 / 边非常多的图上（例如**超过十亿个节点 / 边**）也能顺畅运行。

**为什么采样就能扩展？**

- 不采样时，更新一个节点要读取它的**全部**邻居。社交网络里一个明星可能有上千万粉丝，一次聚合就要读上千万个向量。
- 板书例：节点 a 有 100 个邻居 $N_1,\ldots,N_{100}$，GraphSAGE 只随机采样 $k=10$ 个来聚合。每个节点的计算量由用户参数 $k$ 控制，**不再随度增长**。
- 多层时差距更大：每层每个节点最多看 $k$ 个邻居，$L$ 层的计算最多涉及约 $k+k^2+\cdots+k^L$ 个节点（$k=10$、$L=2$ 时最多 110 个），而不采样时可能牵涉整张图。

!!! tip "考点"
    *Why is GraphSAGE scalable?* English: *Because of its sampling technique: for each node, only a user-specified number of neighbors is sampled for aggregation instead of all neighbors, so the cost per node is bounded. Thus GraphSAGE performs smoothly in graphs with many nodes/edges (e.g., more than a billion).*

### GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L17 Slide 42](../assets/slides/L17/s042.jpg){ .slide loading=lazy }

GraphSAGE 的选择：

- 聚合：**平均 (avg)**，范围 $N(a)\cup\{a\}$（也包含自己）：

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

- *In this example, the size of the neighborhood is 3. In GraphSAGE, there is a user parameter to specify the total number of neighbors sampled (which is used in this formula).* 也就是说，这个公式里的 $N(a)$ 指的是**采样得到的邻居集合**。本例 a 有 3 个邻居；若参数 ≥ 3 就全用，若参数是 2，就从 {b, d, f} 中随机选 2 个。

**合起来**（记 $S(a)$ 为采样得到的邻居集合）：

$$
x_a^{(l)}=\sigma\left(W\cdot\frac{1}{\lvert S(a)\rvert+1}\sum_{j\in S(a)\cup\{a\}}x_j^{(l-1)}\right)
$$

**统一例子手算：节点 a**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）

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

采样不同，结果也不同：GraphSAGE 用一点精度换来速度。

**和 GCN 的区别**

| | GCN | GraphSAGE |
|---|---|---|
| 用哪些邻居 | 全部邻居 | **采样**的邻居（数量由用户参数指定） |
| 是否含自己 | 否 | **是**（$\cup\{a\}$） |
| 权重 | $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ | 简单平均，每项权重 $\frac{1}{\lvert S(a)\rvert+1}$ |
| $W$ 用在哪 | 消息里：$W^{(l)}x_j$ | 更新里：$\sigma(W\cdot\text{agg})$。$W$ 是线性的，先平均再乘和先乘再平均结果一样 |

!!! warning "易错点"
    - 平均的分母是 **采样邻居数 + 1**（要算上自己）。例子里是除以 4，不是除以 3。
    - 公式里的 $N(a)$ 是**采样后**的邻居集合，不一定是全部邻居。题目说“sample k neighbors”时，只用那 $k$ 个。
    - 消息就是 $x_j^{(l-1)}$ 本身，$W$ 在更新时才乘。

!!! tip "考点"
    English: *In GraphSAGE, the aggregate function is the average over the sampled neighbors and the node itself: agg_a^(l) = avg_{j∈N(a)∪{a}} x_j^(l-1), where the number of sampled neighbors is a user parameter. The update is x_a^(l) = σ(W · agg_a^(l)).*

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L17 Slide 44](../assets/slides/L17/s044.jpg){ .slide loading=lazy }

- RecGNN 和 GCN 很相似，有两个差别。
- **第一个差别：不同层是否使用同一个模块 (the same module)**：
    - 在 GCN 中，不同层用的模块**不同**：第 1 层用 $A^{(1)},U^{(1)}$（及 $W^{(1)}$），第 2 层用 $A^{(2)},U^{(2)}$（及 $W^{(2)}$），……
    - 在 RecGNN 中，不同层用的模块**相同**：每层都是同一个 $A$、$U$（及同一个 $W$），即参数共享。

### RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L17 Slide 45](../assets/slides/L17/s045.jpg){ .slide loading=lazy }

**第二个差别：从邻域收集信息时是否做归一化 (normalization)**。

- 在 GCN 中，用相关节点的**度**做归一化，即系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$；
- 在 RecGNN 中，收集邻域信息时**不做任何归一化**，直接把 $Wx_j$ 加起来。

!!! tip "考点（高频简答）"
    *State two differences between RecGNN and GCN.*

    English answer:

    1. *In GCN, the modules used in different layers are different (A^(l), U^(l) for layer l). In RecGNN, the modules used in different layers are the same.*
    2. *In GCN, the degrees of related nodes are used for normalization when collecting information from the neighborhood. In RecGNN, there is no normalization.*

### GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L17 Slide 47](../assets/slides/L17/s047.jpg){ .slide loading=lazy }

同一个 GCN 模型上标出与 RecGNN 的两点差别：

- Layer 1 / Layer 2 / Layer $l$ 分别标注 *We used 1. $A^{(1)}$ 2. $U^{(1)}$*、*$A^{(2)}$, $U^{(2)}$*、*$A^{(l)}$, $U^{(l)}$* → **差别一**：GCN 每层的模块不同。
- 归一化系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ → **差别二**：GCN 有度归一化。

### RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L17 Slide 48](../assets/slides/L17/s048.jpg){ .slide loading=lazy }

RecGNN 的一个实例：**Gated Graph Neural Network (GGNN)**（门控图神经网络）；叫 “Gated” 是因为它使用 **GRU (Gated Recurrent Unit)** 模型。

### GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L17 Slide 49](../assets/slides/L17/s049.jpg){ .slide loading=lazy }

- 所有层都标注 “We used 1. A 2. U”，$A$、$M$、$U$ **没有上标 $(l)$** → 所有层共用同一个模块（差别一）：

$$
\text{agg}_a^{(l)}=A\left(\{M(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}\right)
$$

$$
A=\sum_{j\in N(a)}M(x_j^{(l-1)},x_a^{(l-1)}),\qquad M(x_j^{(l-1)},x_a^{(l-1)})=W\,x_j^{(l-1)}
$$

- *Note that there is **no normalization**.*（差别二）
- 更新：

$$
x_a^{(l)}=U(x_a^{(l-1)},\text{agg}_a^{(l)}),\qquad U(x_a^{(l-1)},\text{agg}_a^{(l)})=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})
$$

合起来：

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}W\,x_j^{(l-1)},\qquad x_a^{(l)}=\operatorname{GRU}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

注意：$x$ 和 $\text{agg}$ 仍带上标 $(l)$，因为嵌入每层都在变；**共享的只是函数和参数**（$A$、$M$、$U$、$W$ 以及 GRU 内部的参数）。

**统一例子手算：聚合部分**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）

$$
\text{agg}_a^{(l)}=Wx_b+Wx_d+Wx_f=\begin{bmatrix}0\\2\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}
$$

同一组数据下 GCN 的结果是 $\frac{1}{\sqrt6}(3,4)=(1.2247,1.6330)$。没有归一化时，RecGNN 的聚合结果大了 $\sqrt6\approx2.449$ 倍。

!!! tip "考点"
    English: *GGNN is an instance of RecGNN. It uses the same aggregate and update modules in all layers: agg_a^(l) = Σ_{j∈N(a)} W x_j^(l-1) (no normalization), and x_a^(l) = GRU(x_a^(l-1), agg_a^(l)). It is called "gated" because it uses the GRU (Gated Recurrent Unit) model.*

---

## 总结 { #sec-1-summary-models }

### GNN 模型总结 { #s50 }

![L17 Slide 50](../assets/slides/L17/s050.jpg){ .slide loading=lazy }

**Summary of the GNN models**

- 目前 **GCN 和 GAN 是两个最流行的 GNN 模型**。在一些近期研究中，**GAN 表现优于 GCN**（因为它的注意力权重可学习，能区分不同邻居的重要性）。
- 在**非常大的图**中，**GraphSAGE** 表现较好（得益于采样，见 [GraphSAGE 的优点：采样带来可扩展性](#s41)）。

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
