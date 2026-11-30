# L16 · 图神经网络 (Graph Neural Network)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(e)](../papers/final-2022.md#q7e)

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### 回顾：已学过的五种激活函数 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

激活函数作用在向量上时**逐分量 (element-wise)** 计算（板书例）：

$$
\sigma\left(\begin{bmatrix}0.1\\0.2\end{bmatrix}\right)=\begin{bmatrix}\sigma(0.1)\\\sigma(0.2)\end{bmatrix}=\begin{bmatrix}0.5250\\0.5498\end{bmatrix}
$$

| 激活函数 | 公式 | 值域 | 出处 |
|---|---|---|---|
| Threshold / Step / Hard Limiter | $y=1$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$） | $\{0,1\}$ | [L09 · 阈值函数 / 阶跃函数 / 硬限幅器](L09-neural-network.md#s12) |
| Linear (Identity) | $y=\text{net}$ | 全体实数 | [L09 · 线性函数（恒等函数）](L09-neural-network.md#s13) |
| ReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=0$（$\text{net}<0$），即 $y=\max(0,\text{net})$ | $[0,+\infty)$ | [L09 · ReLU：整流线性单元](L09-neural-network.md#s14) |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ | [L09 · Sigmoid 函数](L09-neural-network.md#s15) |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ | [L09 · tanh 函数（双曲正切）](L09-neural-network.md#s16) |

本章 $\sigma(\cdot)$ 取 **sigmoid**（板书 “σ : sigmoid function”，2022 Final 官方解答亦然）。

### 复习 ReLU (Rectified Linear Unit) { #s5 }

![L16 Slide 5](../assets/slides/L16/s005.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\0 & \text{if net}<0\end{cases}
$$

缺点：负数全变 0（$\operatorname{ReLU}(-3)=\operatorname{ReLU}(-100)=0$，无法区分），负半轴梯度为 0。

### LeakyReLU 的定义 { #s6 }

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\m\cdot\text{net} & \text{if net}<0\end{cases}
$$

**m is a small positive value.**

**手算对比**（GAN 原论文取 $m=0.2$）

| net | ReLU | LeakyReLU（$m=0.01$） | LeakyReLU（$m=0.2$） |
|---|---|---|---|
| 3 | 3 | 3 | 3 |
| 0 | 0 | 0 | 0 |
| −1 | 0 | −0.01 | −0.2 |
| −10 | 0 | −0.1 | −2 |

!!! info "为什么 GNN 里要用 LeakyReLU？"
    GAN 对注意力原始分数先 LeakyReLU 再 softmax：若用 ReLU，负分数都变 0，softmax 后权重相同；LeakyReLU 保留负分数间的大小差异。

!!! warning "易错点"
    - **$m$ 是正数**（small **positive** value），net < 0 时输出 $m\cdot\text{net}$ 是小**负数**。
    - 等价写法（$0<m<1$）：$\operatorname{LeakyReLU}(\text{net})=\max(m\cdot\text{net},\ \text{net})$。
    - $m=0$ 即 ReLU；$m=1$ 即 $y=\text{net}$。

!!! tip "考点"
    写出定义，或给 net 和 $m$ 求输出。

    English: *LeakyReLU is a variation of ReLU: y = net if net ≥ 0, and y = m · net if net < 0, where m is a small positive value. Unlike ReLU, it does not map all negative inputs to 0.*

### softmax 的定义 { #s8 }

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

$k$ 个结果 (outcomes) 的重要性分数 (importance score) $s_1,\ldots,s_k$：

$$
\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}
$$

**性质**：输出在 (0, 1) 之间（$k\ge2$）；总和为 1，可作概率 / 权重；保持大小顺序；“软”最大值：最大者权重最多，其他不为 0，指数放大差距。

!!! tip "考点"
    English: *Given k possible outcomes with importance scores s₁, …, s_k, softmax(s_i) = e^{s_i} / Σ_{j=1}^{k} e^{s_j}. The outputs are positive and sum to 1, so they can be used as probabilities / weights.*

### softmax 手算例子 { #s9 }

![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

**题目**：$s_1=0.5$，$s_2=0.2$，$s_3=0.3$，$s_4=0.8$。课件：

$$
\operatorname{softmax}(s_1)=\frac{e^{s_1}}{e^{s_1}+e^{s_2}+e^{s_3}+e^{s_4}}=\frac{e^{0.5}}{e^{0.5}+e^{0.2}+e^{0.3}+e^{0.8}}=0.2558
$$

Step 1：算指数。

| $i$ | $s_i$ | $e^{s_i}$ |
|---|---|---|
| 1 | 0.5 | 1.648721 |
| 2 | 0.2 | 1.221403 |
| 3 | 0.3 | 1.349859 |
| 4 | 0.8 | 2.225541 |
| 合计 | | **6.445524** |

Step 2：除以总和。

$$
\begin{aligned}
\operatorname{softmax}(s_1)&=1.648721/6.445524=0.255793\approx0.2558\\
\operatorname{softmax}(s_2)&=1.221403/6.445524=0.189496\\
\operatorname{softmax}(s_3)&=1.349859/6.445524=0.209426\\
\operatorname{softmax}(s_4)&=2.225541/6.445524=0.345285
\end{aligned}
$$

核对：$0.255793+0.189496+0.209426+0.345285=1.000000$。

!!! warning "易错点"
    - 分母含**全部** $k$ 个 $e^{s_j}$，**包括** $e^{s_i}$ 自己。
    - 用 $e^{s_i}$ 而非 $s_i$：$0.5/(0.5+0.2+0.3+0.8)=0.2778$ 是错的。
    - 中间结果保留 4–6 位小数，最后再四舍五入。

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### GNN：对图的所有属性做“可优化的变换” { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

- 可用 GNN 建模的图：**社交网络**、**分子数据**、**网页数据**。
- 定义：*A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*
    - optimizable：含**可学习参数**（$W^{(l)}$、$u^{(l)}$ 等）；
    - all attributes：节点、边、全局上下文（整图），对应嵌入 $x$、$y$、$z_G$；
    - preserves graph properties：只改向量，**不改连接结构**。

### GNN 能做的三类任务 { #s11 }

![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }

| 任务 | 课件原话 | 例子 | 用哪个嵌入 |
|---|---|---|---|
| **Node-level task** | To predict whether a node is in one group | 某用户是否为诈骗账号 | $x_v^{(l)}$ |
| **Edge-level task** | To predict whether two nodes are connected with strong strength | 好友推荐 | 两端点嵌入（或 $y_{uv}$） |
| **Graph-level task** | To predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein) | 分子是否为某种蛋白质 | $z_G$（readout） |

!!! tip "考点"
    *Describe three kinds of tasks that a GNN can perform and give an example of each.*

    - *Node-level task: to predict whether a node is in one group (e.g., whether a user in a social network is a fraudster).*
    - *Edge-level task: to predict whether two nodes are connected with strong strength (e.g., whether two users will become close friends).*
    - *Graph-level task: to predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein).*

### 回顾：普通神经网络 { #s12 }

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

普通神经网络输入**固定长度向量**、输出一个目标属性；图的节点数可变、无序、邻居数不同，无法直接输入。

标注 “learnable parameter” 的 $W^{(l)}$、$u^{(l)}$ 由训练学出；**计算题直接给数值**，只做前向计算。

### 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }
    ![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

**RNN = Neural Network with a Loop**：每个时间戳用**同一个**模块，上一时刻输出作为额外输入（L10）。RecGNN 同理在所有层用同一个模块；其实例 GGNN 用 **GRU** 更新。

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### 例图：7 个带标签的节点 { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

无向图，7 个节点 a–g，8 条边：a–b、b–c、c–e、a–d、d–e、a–f、f–g、g–e。节点**标签 (label)**：a：k1，b：k2，c：k1，d：k3，e：k2，f：k1，g：k2。重点是节点 a。

邻居集合 $N(v)$，度 $\lvert N(v)\rvert$（GCN 用）。**有向图**（2022 Final）：官方解答取**指向 $v$ 的节点**（入邻居）为 $N(v)$，度按其大小算。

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

![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–18 页原图（逐步展示）"
    ![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }
    ![L16 Slide 17](../assets/slides/L16/s017.jpg){ .slide loading=lazy }
    ![L16 Slide 18](../assets/slides/L16/s018.jpg){ .slide loading=lazy }

- **节点嵌入 (node embedding)**：每个节点一个，$x_a,\ldots,x_g$，共 7 个；
- **边嵌入 (edge embedding)**：每条边一个，$y_{ab},y_{bc},y_{ce},y_{ad},y_{de},y_{af},y_{fg},y_{eg}$，共 8 个；
- **图嵌入 (graph embedding)**：整张图一个，$z_G$。

本章五个模型**只用节点嵌入和图嵌入**（第 18 页去掉了边嵌入）。

**嵌入**：用 $d$ 维实向量表示对象，相似对象的向量接近（常用欧氏距离，即 L15 的 vertex / graph embedding distance）。

!!! tip "考点"
    English: *There are three types of embedding: node embedding (one vector per node), edge embedding (one vector per edge) and graph embedding (one vector for the whole graph, z_G).*

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }
    ![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

**黑盒**：输入**初始**嵌入 $x_a^{(0)},\ldots,x_g^{(0)}$，输出**最终**嵌入 $x_a^{(l)},\ldots,x_g^{(l)}$ 和 $z_G$；拆开为 $l$ 层串联：

```text
{x_a(0),...,x_g(0)} -> Layer 1 -> {x(1)} -> Layer 2 -> {x(2)} -> ... -> {x(l-1)} -> Layer l -> {x(l)}  ->  z_G
```

- 上标 $(k)$ = 经过 $k$ 层后的嵌入；每层只更新所有节点的向量，结构不变。
- $x_v^{(l)}$ 用于节点级任务；汇总成 $z_G$ 用于图级任务。

!!! warning "易错点：字母 l 的两种用法"
    黑盒图中 $l$ 是**总层数**；$A^{(l)}$、$U^{(l)}$ 公式中 $l$ 是**当前层**，$l-1$ 是前一层。小写 l 别看成 1。

### 逐层动画：嵌入一层一层被更新 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L16 Slide 21](../assets/slides/L16/s021.jpg){ .slide loading=lazy }
    ![L16 Slide 22](../assets/slides/L16/s022.jpg){ .slide loading=lazy }
    ![L16 Slide 23](../assets/slides/L16/s023.jpg){ .slide loading=lazy }
    ![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

- *Initially, each node has an initialized embedding vector (which could be the feature vector or a randomized vector).* 板书例：Ray 的特征 (Computer, History) = (100, 40)。
- *After we process one layer of the GNN network, the embedding vector of each node is updated*：$x^{(0)}\to x^{(1)}\to x^{(2)}\to\cdots\to x^{(l-1)}$。

**多一层，多看一跳**：$x_v^{(k)}$ 只受 $v$ 的 $k$ 跳以内节点影响（如 $x_a^{(1)}$ 只受 {b, d, f} 影响）。

### 读出操作 (Readout)：由节点嵌入得到图嵌入 { #s25 }

![L16 Slide 25](../assets/slides/L16/s025.jpg){ .slide loading=lazy }

- *We want to generate the graph embedding vector according to all node embedding vectors. This operation is called a **readout** operation denoted by R.*

$$
z_G=R\left(\{x_i^{(l)}\mid i\text{ is a node}\}\right)
$$

- *R could be max, min, avg and a neural network model.*（“and” 应读作 “or”）

max / min / avg 均**逐维 (element-wise)** 计算。板书例：$x_a^{(l)}=(0.1,0.2)$，$x_b^{(l)}=(0.3,0.4)$。

| $R$ | 计算 | $z_G$ |
|---|---|---|
| max | $(\max(0.1,0.3),\ \max(0.2,0.4))$ | $(0.3,\ 0.4)$ |
| avg | $\left(\frac{0.1+0.3}{2},\ \frac{0.2+0.4}{2}\right)$ | $(0.2,\ 0.3)$ |
| min（板书未写） | $(\min(0.1,0.3),\ \min(0.2,0.4))$ | $(0.1,\ 0.2)$ |
| neural network | 把 $x_a^{(l)}$、$x_b^{(l)}$ 输入神经网络，输出即 $z_G$ | 取决于网络参数 |

!!! warning "易错点"
    - max 是**逐维**取最大，不是选范数最大的向量。
    - readout 用**最后一层**的 $x_i^{(l)}$，不是 $x_i^{(0)}$。

!!! tip "考点"
    English: *A readout operation R generates the graph embedding z_G from all node embeddings after the last layer: z_G = R({x_i^(l) | i is a node}). R could be max, min, avg or a neural network model.* 计算题：给最终嵌入求 max / avg / min readout。

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L16 Slide 26](../assets/slides/L16/s026.jpg){ .slide loading=lazy }

每个节点嵌入根据其**邻域 (neighborhood)** 用两个操作更新：**Aggregate** $A^{(l)}$ 和 **Update** $U^{(l)}$，$l$ 为层号 (level number)。上标 $(l)$ 表示**每层可有自己的** $A$、$U$（GCN 与 RecGNN 的差别一）。

### 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L16 Slide 27](../assets/slides/L16/s027.jpg){ .slide loading=lazy }

$N(a)=\{b,d,f\}$ 各向 a 发一条**消息 (message)** $M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})$。

**Aggregate operation**

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}\right)
$$

**Update operation**

$$
x_a^{(l)}=U^{(l)}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

- $M^{(l)}$：邻居 $j$ 发给 a 的消息，可同时依赖 $x_j^{(l-1)}$ 和 $x_a^{(l-1)}$；
- $A^{(l)}$：把个数不定的消息集合汇总成一个向量，与顺序无关（求和、平均等）；
- $U^{(l)}$：结合 $x_a^{(l-1)}$ 与 $\text{agg}_a^{(l)}$ 得 $x_a^{(l)}$。

**同步更新**：同层所有节点都用**上一层** $x^{(l-1)}$ 计算，不用本层刚算出的 $x_b^{(l)}$。五个模型都是此框架的特例，区别在 $M$、$A$、$U$ 的选择。

!!! example "本章统一手算例子：设定（后面五个模型都用它）"
    只看第 $l$ 层对节点 a 的更新。a 的邻居 $N(a)=\{b,d,f\}$，度 $\lvert N(a)\rvert=3$，$\lvert N(b)\rvert=\lvert N(d)\rvert=\lvert N(f)\rvert=2$（见 [例图：7 个带标签的节点](#s15) 的表）。假设上一层的嵌入（2 维）为

    $$
    x_a^{(l-1)}=\begin{bmatrix}1\\0\end{bmatrix},\quad x_b^{(l-1)}=\begin{bmatrix}0\\1\end{bmatrix},\quad x_d^{(l-1)}=\begin{bmatrix}1\\1\end{bmatrix},\quad x_f^{(l-1)}=\begin{bmatrix}2\\0\end{bmatrix}
    $$

    可学习参数（假设已训练好）$W=\begin{bmatrix}1&0\\0&2\end{bmatrix}$，$\sigma$ 取 sigmoid。则

    $$
    Wx_a=\begin{bmatrix}1\\0\end{bmatrix},\quad Wx_b=\begin{bmatrix}0\\2\end{bmatrix},\quad Wx_d=\begin{bmatrix}1\\2\end{bmatrix},\quad Wx_f=\begin{bmatrix}2\\0\end{bmatrix}
    $$

!!! tip "考点"
    English: *In each layer, each node embedding is updated according to its neighborhood with two operations. Aggregate: agg_a^(l) = A^(l)({M^(l)(x_j^(l-1), x_a^(l-1)) | j ∈ N(a)}). Update: x_a^(l) = U^(l)(x_a^(l-1), agg_a^(l)).*

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L16 Slide 30](../assets/slides/L16/s030.jpg){ .slide loading=lazy }

- 聚合：**求和**

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：*$M^{(l)}$ could be $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$*，‖ = **concatenation（拼接）**；
- 更新：*$U^{(l)}(\cdot,\cdot)$ could be a neural network model*。

合起来：

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\left[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}\right]
$$

拼接：维度相加、顺序有关，板书例 $(0.1,0.2)\,\Vert\,(0.3,0.4)=(0.1,0.2,0.3,0.4)$；MPNN 中**邻居 $x_j$ 在前，自己 $x_a$ 在后**。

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

检验（求和对两段分别进行）：

$$
\text{agg}_a^{(l)}=\Big(\sum_{j\in N(a)}x_j^{(l-1)}\Big)\,\Vert\,\Big(\lvert N(a)\rvert\cdot x_a^{(l-1)}\Big)=(3,2)\,\Vert\,(3\cdot(1,0))=(3,2,3,0)
$$

Step 3：更新。课件没给 $U$ 的形式，通常只算到 $\text{agg}_a^{(l)}$，或题目另给 $U$。板书演示“一个神经元”：权重向量与拼接向量点积再过 sigmoid，如 $w=(0.5,0.6,0.7,0.8)$ 与 $(0.1,0.2,0.3,0.4)$：

$$
w\cdot v=0.5\times0.1+0.6\times0.2+0.7\times0.3+0.8\times0.4=0.05+0.12+0.21+0.32=0.70,\quad\sigma(0.70)=0.6682
$$

!!! warning "易错点"
    - ‖ 是**拼接**不是加法：2 维 ‖ 2 维 = 4 维。
    - 求和只对邻居 $j\in N(a)$，不含 a；但 $x_a^{(l-1)}$ 经每条消息进入，被算 $\lvert N(a)\rvert$ 次（例中第 3 维的 3）。

!!! tip "考点"
    English: *In MPNN, the aggregate function is a summation over all neighbors, A^(l) = Σ_{j∈N(a)} M^(l)(x_j^(l-1), x_a^(l-1)), where the message M^(l) could be the concatenation x_j^(l-1) ‖ x_a^(l-1). The update function U^(l) could be a neural network model.*

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### GCN：按度数归一化的加权求和 { #s32 }

![L16 Slide 32](../assets/slides/L16/s032.jpg){ .slide loading=lazy }

- 聚合：求和

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
$$

- *$W^{(l)}$ is a learnable parameter*（矩阵）；
- 更新：

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})
$$

**合起来**

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)},\qquad x_a^{(l)}=\sigma(\text{agg}_a^{(l)})
$$

度归一化系数只由两端度决定（**固定权重**）；**更新只用 $\text{agg}_a^{(l)}$，不用 $x_a^{(l-1)}$**，求和也不含 a。

!!! info "为什么要除以 √(度 × 度)？"
    除以 $\sqrt{\lvert N(a)\rvert}$ 防止度大节点求和过大；除以 $\sqrt{\lvert N(j)\rvert}$ 削弱度大邻居对每个节点的影响（对称归一化）。

**统一例子手算：节点 a**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）

Step 1：三个邻居的系数都是 $\frac{1}{\sqrt{2\times3}}=\frac{1}{\sqrt6}=0.408248$。

Step 2：

$$
\begin{aligned}
\text{agg}_a^{(l)}&=\frac{1}{\sqrt6}Wx_b+\frac{1}{\sqrt6}Wx_d+\frac{1}{\sqrt6}Wx_f=\frac{1}{\sqrt6}\left(\begin{bmatrix}0\\2\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}\right)=\frac{1}{\sqrt6}\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}1.224745\\1.632993\end{bmatrix}
\end{aligned}
$$

Step 3：逐分量 sigmoid（$x_a^{(l-1)}$ 未用到）：

$$
x_a^{(l)}=\sigma\left(\begin{bmatrix}1.224745\\1.632993\end{bmatrix}\right)=\begin{bmatrix}0.772897\\0.836579\end{bmatrix}
$$

**节点 b**（再设 $x_c^{(l-1)}=(2,1)$，$Wx_c=(2,2)$）：$N(b)=\{a,c\}$，a 的系数 $\frac{1}{\sqrt{3\times2}}=0.408248$，c 的系数 $\frac{1}{\sqrt{2\times2}}=0.5$：

$$
\text{agg}_b^{(l)}=0.408248\begin{bmatrix}1\\0\end{bmatrix}+0.5\begin{bmatrix}2\\2\end{bmatrix}=\begin{bmatrix}1.408248\\1.000000\end{bmatrix},\qquad x_b^{(l)}=\sigma(\text{agg}_b^{(l)})=\begin{bmatrix}0.803490\\0.731059\end{bmatrix}
$$

度大的邻居系数小。

!!! tip "考点：2022 Final Q7(e) 原型"
    **有向图**上给 $W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}$、上一层嵌入和 sigmoid，求 a、e 过一层 GCN 后的嵌入及两者欧氏距离。官方写法：先写出 $\text{agg}_a^{(l)}$ 与 $x_a^{(l)}$ 的公式，再逐节点代入。完整解析见 [2022 Final](../papers/final-2022.md)。

    English: *In GCN, agg_a^(l) = Σ_{j∈N(a)} 1/√(|N(j)|×|N(a)|) W^(l) x_j^(l-1), and x_a^(l) = σ(agg_a^(l)), where W^(l) is a learnable parameter.*

!!! warning "易错点"
    - **有向图**：$N(v)$ 取**入邻居**，$\lvert N(j)\rvert$ 同理（2022 官方解答）。
    - **不含自己**，更新只用 $\sigma(\text{agg})$；**本课程 GCN 不加自环 (self-loop)**。
    - 两个度都要用且开根号：$\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}$。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L16 Slide 34](../assets/slides/L16/s034.jpg){ .slide loading=lazy }

GAN (Graph Attention Network) 与 GCN 很相似，有两个主要差别 (two major differences)。**差别一（对邻居的 attention/weight）**：

- GCN：**固定 (fixed)**，由度推出（$\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$）；
- GAN：**可学习 (learnable)**，从数据学出。

### GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L16 Slide 35](../assets/slides/L16/s035.jpg){ .slide loading=lazy }

**差别二（对自己的 attention/weight）**：

- GCN：**没有**（只对 $j\in N(a)$ 求和，更新不用 $x_a^{(l-1)}$）；
- GAN：**有**，$\alpha_{aa}$（对 $j\in N(a)\cup\{a\}$ 求和）。

!!! tip "考点（高频简答）"
    *State two major differences between GCN and GAN.*

    1. *In GCN, a node has a fixed attention/weight to each neighbor, derived from the degrees of nodes (1/√(|N(j)|×|N(a)|)). In GAN, a node has a learnable attention weight to each neighbor, learnt from the data.*
    2. *In GCN, a node does not have any attention/weight to itself. In GAN, a node has an attention/weight to itself (the summation is over N(a) ∪ {a}).*

### 在 GCN 公式上标出两点差别 { #s37 }

![L16 Slide 37](../assets/slides/L16/s037.jpg){ .slide loading=lazy }

1. 求和下标 $j\in N(a)$：*Note that we consider all neighbors of node a (**but not node a itself**).* → **差别二**。
2. 系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$：*Note that this corresponds to the **fixed attention/weight**.* → **差别一**。

### GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L16 Slide 39](../assets/slides/L16/s039.jpg){ .slide loading=lazy }

- 聚合：求和范围 $N(a)\cup\{a\}$（**含自己**）：

$$
A^{(l)}=\sum_{j\in N(a)\cup\{a\}}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：$\alpha_{ja}^{(l)}$ 取代 GCN 的固定系数：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\alpha_{ja}^{(l)}\,W^{(l)}x_j^{(l-1)}
$$

- 注意力系数：

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right)\right)
$$

- *$u^{(l)}$ is a learnable parameter*；
- 更新：同 GCN，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$。

**拆开**：对每个 $j\in N(a)\cup\{a\}$ 算原始分数 $e_{ja}$，再对这**一组**分数做 softmax：

$$
e_{ja}=\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right),\qquad\alpha_{ja}^{(l)}=\frac{\exp(e_{ja})}{\sum_{k\in N(a)\cup\{a\}}\exp(e_{ka})}
$$

- 拼接向量为 $2d'$ 维，$u^{(l)}$ 也是 $2d'$ 维；$(u^{(l)})^{T}[\ldots]$ 得一个数（原始分数）；
- softmax 使 a 的全部权重（含 $\alpha_{aa}$）和为 1，故无需度归一化。

**计算步骤**

1. 对 $v\in\{a\}\cup N(a)$ 算 $W^{(l)}x_v^{(l-1)}$；
2. 对每个 $j\in N(a)\cup\{a\}$：拼接 $[W x_a\,\Vert\,W x_j]$，与 $u^{(l)}$ 点积；
3. 过 LeakyReLU；
4. 对这 $\lvert N(a)\rvert+1$ 个分数做 softmax 得 $\alpha_{ja}^{(l)}$；
5. $\text{agg}_a^{(l)}=\sum_{j}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；
6. $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$。

**统一例子手算：节点 a**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)；再假设 $u^{(l)}=(1,0,1,-1)$，LeakyReLU 取 $m=0.2$）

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

对比 GCN：b、d、f 系数都是 0.4082、自己为 0；GAN 中 f 占 68.6%，自己 25.2%，b、d 约 3%。

!!! warning "易错点"
    - softmax 分母对**全部** $\lvert N(a)\rvert+1$ 项求和，含 $j=a$。
    - 拼接顺序：**$W x_a$ 在前、$W x_j$ 在后**，反了结果会变。
    - $\alpha_{ja}$ 加权的是 $W x_j$，不是 $x_j$。
    - 先 LeakyReLU 再 softmax。
    - 可学习参数：$W^{(l)}$ 和 $u^{(l)}$。

!!! tip "考点"
    English: *In GAN, agg_a^(l) = Σ_{j∈N(a)∪{a}} α_ja^(l) W^(l) x_j^(l-1), where α_ja^(l) = softmax(LeakyReLU(u^(l)T [W^(l) x_a^(l-1) ‖ W^(l) x_j^(l-1)])) and u^(l) is a learnable parameter; x_a^(l) = σ(agg_a^(l)). The attention weights are learnt from the data and include the node itself.* 计算题可能给 $W$、$u$、$m$ 和嵌入，求 $\alpha$ 和新嵌入。

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L16 Slide 41](../assets/slides/L16/s041.jpg){ .slide loading=lazy }

- 优点：**可扩展 (scalable)**，源于**采样技术 (sampling techniques)**，在**超过十亿个节点 / 边**的图上也能顺畅运行。
- 板书例：a 有 100 个邻居 $N_1,\ldots,N_{100}$，只随机采样 $k=10$ 个来聚合；每节点计算量由用户参数 $k$ 控制，**不随度增长**。

!!! tip "考点"
    *Why is GraphSAGE scalable?* English: *Because of its sampling technique: for each node, only a user-specified number of neighbors is sampled for aggregation instead of all neighbors, so the cost per node is bounded. Thus GraphSAGE performs smoothly in graphs with many nodes/edges (e.g., more than a billion).*

### GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L16 Slide 42](../assets/slides/L16/s042.jpg){ .slide loading=lazy }

- 聚合：**平均 (avg)**，范围 $N(a)\cup\{a\}$（含自己）：

$$
A^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：邻居嵌入本身：

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=x_j^{(l-1)}
$$

- 更新：平均后**再**乘 $W$、过激活：

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(W\cdot\text{agg}_a^{(l)})
$$

- *In this example, the size of the neighborhood is 3. In GraphSAGE, there is a user parameter to specify the total number of neighbors sampled (which is used in this formula).* 即公式中的 $N(a)$ 是**采样得到的邻居集合**：参数 ≥ 3 全用；参数为 2 则从 {b, d, f} 随机选 2 个。

**合起来**（$S(a)$ 为采样邻居集合）：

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

**和 GCN 的区别**

| | GCN | GraphSAGE |
|---|---|---|
| 用哪些邻居 | 全部邻居 | **采样**的邻居（数量由用户参数指定） |
| 是否含自己 | 否 | **是**（$\cup\{a\}$） |
| 权重 | $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ | 简单平均，每项 $\frac{1}{\lvert S(a)\rvert+1}$ |
| $W$ 用在哪 | 消息里：$W^{(l)}x_j$ | 更新里：$\sigma(W\cdot\text{agg})$ |

!!! warning "易错点"
    - 分母 = **采样邻居数 + 1**（例中除以 4，不是 3）。
    - $N(a)$ 是**采样后**的集合；题目说 “sample k neighbors” 就只用那 $k$ 个。
    - 消息是 $x_j^{(l-1)}$ 本身，$W$ 在更新时才乘。

!!! tip "考点"
    English: *In GraphSAGE, the aggregate function is the average over the sampled neighbors and the node itself: agg_a^(l) = avg_{j∈N(a)∪{a}} x_j^(l-1), where the number of sampled neighbors is a user parameter. The update is x_a^(l) = σ(W · agg_a^(l)).*

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L16 Slide 44](../assets/slides/L16/s044.jpg){ .slide loading=lazy }

RecGNN 与 GCN 很相似，有两个差别。**差别一：各层是否用同一个模块 (the same module)**：

- GCN：各层**不同**（第 $l$ 层用 $A^{(l)},U^{(l)}$ 及 $W^{(l)}$）；
- RecGNN：各层**相同**（同一 $A$、$U$、$W$，参数共享）。

### RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L16 Slide 45](../assets/slides/L16/s045.jpg){ .slide loading=lazy }

**差别二：收集邻域信息时是否归一化 (normalization)**：

- GCN：用相关节点的**度**归一化（$\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$）；
- RecGNN：**不归一化**，直接对 $Wx_j$ 求和。

!!! tip "考点（高频简答）"
    *State two differences between RecGNN and GCN.*

    1. *In GCN, the modules used in different layers are different (A^(l), U^(l) for layer l). In RecGNN, the modules used in different layers are the same.*
    2. *In GCN, the degrees of related nodes are used for normalization when collecting information from the neighborhood. In RecGNN, there is no normalization.*

### GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L16 Slide 47](../assets/slides/L16/s047.jpg){ .slide loading=lazy }

- 各层标注 $A^{(1)},U^{(1)}$、$A^{(2)},U^{(2)}$、$A^{(l)},U^{(l)}$ → **差别一**（每层模块不同）。
- 系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ → **差别二**（度归一化）。

### RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L16 Slide 48](../assets/slides/L16/s048.jpg){ .slide loading=lazy }

**Gated Graph Neural Network (GGNN)**；“Gated” 因为使用 **GRU (Gated Recurrent Unit)**。

### GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L16 Slide 49](../assets/slides/L16/s049.jpg){ .slide loading=lazy }

- 所有层标注 “We used 1. A 2. U”，$A$、$M$、$U$ **无上标 $(l)$** → 各层共用（差别一）：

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

$x$、$\text{agg}$ 仍带 $(l)$；**共享的只是函数和参数**（$A$、$M$、$U$、$W$、GRU 参数）。

**统一例子手算：聚合部分**（设定见 [以节点 a 为例：通用框架（消息 → 聚合 → 更新）](#s27)）

$$
\text{agg}_a^{(l)}=Wx_b+Wx_d+Wx_f=\begin{bmatrix}0\\2\end{bmatrix}+\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}2\\0\end{bmatrix}=\begin{bmatrix}3\\4\end{bmatrix}
$$

（GCN 为 $\frac{1}{\sqrt6}(3,4)=(1.2247,1.6330)$。）

!!! tip "考点"
    English: *GGNN is an instance of RecGNN. It uses the same aggregate and update modules in all layers: agg_a^(l) = Σ_{j∈N(a)} W x_j^(l-1) (no normalization), and x_a^(l) = GRU(x_a^(l-1), agg_a^(l)). It is called "gated" because it uses the GRU (Gated Recurrent Unit) model.*

---

## 总结 { #sec-1-summary-models }

### GNN 模型总结 { #s50 }

![L16 Slide 50](../assets/slides/L16/s050.jpg){ .slide loading=lazy }

- **GCN 和 GAN 是目前最流行的两个模型**；近期研究中 **GAN 优于 GCN**。
- **非常大的图**中 **GraphSAGE** 表现好（采样）。

**五个模型对比**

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
| readout | $z_G=R(\{x_i^{(l)}\mid i\text{ is a node}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| 聚合 / 更新 | $\text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\})$；$x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$ |
| MPNN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}]$；$U$ 为神经网络 |
| GCN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GAN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；$\alpha_{ja}^{(l)}=\operatorname{softmax}(\operatorname{LeakyReLU}((u^{(l)})^{T}[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}]))$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GraphSAGE | $\text{agg}_a^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}x_j^{(l-1)}$（$N(a)$ 为采样邻居）；$x_a^{(l)}=\sigma(W\cdot\text{agg}_a^{(l)})$ |
| RecGNN (GGNN) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}Wx_j^{(l-1)}$（无归一化）；$x_a^{(l)}=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$；各层共用 $A$、$U$ |

**2. 手算一层 GNN 的步骤**

1. 写出 $N(a)$（有向图取入邻居）及所需的度；
2. 定范围：GCN、MPNN、RecGNN 用 $N(a)$；GAN、GraphSAGE 用 $N(a)\cup\{a\}$（GraphSAGE 按采样数取子集）；
3. 算各 $W x_j$；
4. 算系数：GCN $1/\sqrt{\text{度}\times\text{度}}$；GAN 拼接 → 与 $u$ 点积 → LeakyReLU → softmax；GraphSAGE $1/(\lvert S(a)\rvert+1)$；RecGNN 为 1；
5. 加权求和得 $\text{agg}_a^{(l)}$；
6. 更新：$\sigma(\text{agg})$、$\sigma(W\cdot\text{agg})$ 或 GRU（$\sigma$ 逐分量）；之后按题求欧氏距离或 readout。

**3. 关键英文表述**

- *A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*
- *Node-level task: predict whether a node is in one group. Edge-level task: predict whether two nodes are connected with strong strength. Graph-level task: predict whether a whole graph belongs to one category.*
- *Readout: z_G = R({x_i^(l) | i is a node}); R could be max, min, avg or a neural network.*
- *GCN vs GAN: (1) fixed weight from degrees vs learnable attention weight; (2) no weight to itself vs a weight to itself.*
- *GraphSAGE is scalable due to its sampling technique (a user parameter specifies the number of sampled neighbors).*
- *RecGNN vs GCN: (1) same module in all layers vs different modules; (2) no normalization vs degree normalization.*
- *GGNN is an instance of RecGNN that uses GRU in the update operation.*

**4. 常见陷阱**

- LeakyReLU 的 $m$ 是**小正数**。
- softmax 分母含所有项（GAN 含 $j=a$）；先 LeakyReLU 再 softmax。
- 拼接 ‖ ≠ 加法；顺序：MPNN $x_j\,\Vert\,x_a$，GAN $Wx_a\,\Vert\,Wx_j$。
- GCN **不含自己**、不加自环；系数用**两个**度并开根号。
- GraphSAGE 平均分母 **+1**，只用采样邻居。
- RecGNN **无归一化**；共用的是 $A$、$U$、$W$，不是嵌入。
- readout **逐维**计算，用最后一层嵌入；同层节点都用**上一层**嵌入（同步更新）。
- 本课 “GAN” = Graph Attention Network。
