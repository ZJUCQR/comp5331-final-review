# L16 · 图神经网络 (Graph Neural Network)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(e)](../papers/final-2022.md#q7e) · [2026 Q5](../papers/final-2026.md#q5)

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### 回顾：已学过的五种激活函数 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

本页列出神经网络 (neural network) 一章学过的五种激活函数 (activation function)，$\text{net}$ 是神经元的加权输入：

| 激活函数 | 公式 | 值域 |
|---|---|---|
| Threshold / Step / Hard Limiter | $y=1$（$\text{net}\ge0$），$y=0$（$\text{net}<0$） | $\lbrace 0,1\rbrace$ |
| Linear (Identity) | $y=\text{net}$ | 全体实数 |
| ReLU | $y=\text{net}$（$\text{net}\ge0$），$y=0$（$\text{net}<0$），即 $y=\max(0,\text{net})$ | $[0,+\infty)$ |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$ | $(0,1)$ |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ | $(-1,1)$ |

激活函数作用在向量上时**逐分量 (element-wise)** 计算（板书例）：

$$
\sigma\left(\begin{bmatrix}0.1\\0.2\end{bmatrix}\right)=\begin{bmatrix}\sigma(0.1)\\\sigma(0.2)\end{bmatrix}=\begin{bmatrix}0.5250\\0.5498\end{bmatrix}
$$

本章公式中的 $\sigma(\cdot)$ 取 **sigmoid**（板书 “σ : sigmoid function”）。

### 复习 ReLU (Rectified Linear Unit) { #s5 }

![L16 Slide 5](../assets/slides/L16/s005.jpg){ .slide loading=lazy }

本页复习 **ReLU**，图中正半轴是 $y=\text{net}$ 的直线，负半轴贴着横轴：

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\0 & \text{if net}<0\end{cases}
$$

缺点：所有负输入都变成 0（$\operatorname{ReLU}(-3)=\operatorname{ReLU}(-100)=0$，无法区分），负半轴的梯度也为 0。下一页的 LeakyReLU 针对这一点做了修改。

### LeakyReLU 的定义 { #s6 }

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

**LeakyReLU** 在负半轴不再输出 0，而是输出一个很小的负值，所以图中负半轴是一条斜率很小的直线：

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\m\cdot\text{net} & \text{if net}<0\end{cases}
$$

- 课件强调 **m is a small positive value**：$m$ 是小**正**数，所以 $\text{net}<0$ 时输出 $m\cdot\text{net}$ 是一个小**负**数。
- 与 ReLU 相比，负输入之间的大小差别被保留下来。$m=0$ 时它退化为 ReLU。
- 本章的 GAN 模型在计算注意力系数时用到 LeakyReLU。

### softmax 的定义 { #s8 }

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

设有 $k$ 个可能结果 (outcomes)，各自有一个“重要性”分数 (importance score) $s_1,\ldots,s_k$。**softmax** 把这组分数变成一组权重：

$$
\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}
$$

- 分子是自己的 $e^{s_i}$，分母是**全部** $k$ 个 $e^{s_j}$ 之和（包括 $e^{s_i}$ 自己）。
- 输出都在 (0, 1) 之间（$k\ge2$），总和为 1，可以当作概率或权重。
- 保持大小顺序，分数最大的权重最大，但其他结果的权重也不为 0（“软”最大值），指数会放大分数之间的差距。

### softmax 手算例子 { #s9 }

![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

课件例子：4 个结果，$s_1=0.5$，$s_2=0.2$，$s_3=0.3$，$s_4=0.8$，求 $\operatorname{softmax}(s_1)$：

$$
\operatorname{softmax}(s_1)=\frac{e^{s_1}}{e^{s_1}+e^{s_2}+e^{s_3}+e^{s_4}}=\frac{e^{0.5}}{e^{0.5}+e^{0.2}+e^{0.3}+e^{0.8}}=0.2558
$$

Step 1：先算每个分数的指数和总和。

| $i$ | $s_i$ | $e^{s_i}$ |
|---|---|---|
| 1 | 0.5 | 1.648721 |
| 2 | 0.2 | 1.221403 |
| 3 | 0.3 | 1.349859 |
| 4 | 0.8 | 2.225541 |
| 合计 | | **6.445524** |

Step 2：每个指数除以总和，得到全部四个 softmax 值。

$$
\begin{aligned}
\operatorname{softmax}(s_1)&=1.648721/6.445524=0.255793\approx0.2558\\
\operatorname{softmax}(s_2)&=1.221403/6.445524=0.189496\\
\operatorname{softmax}(s_3)&=1.349859/6.445524=0.209426\\
\operatorname{softmax}(s_4)&=2.225541/6.445524=0.345285
\end{aligned}
$$

四个值之和为 $1.000000$，最大的 $s_4=0.8$ 得到最大权重 0.3453。注意要用 $e^{s_i}$ 而不是 $s_i$ 本身相除，$0.5/(0.5+0.2+0.3+0.8)=0.2778$ 是错的。

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### GNN：对图的所有属性做“可优化的变换” { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

- 给定一个图，就可以用 GNN 对它建模。课件举的图数据例子：**社交网络 (social network)**、**分子数据 (molecular data)**、**网页数据 (web data)**。
- 定义：*A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*
    - **optimizable**：变换里含**可学习参数**（如后文的 $W^{(l)}$、$u^{(l)}$），由训练得到。
    - **all attributes**：节点、边和全局上下文（整张图），分别对应后文的节点嵌入 $x$、边嵌入 $y$ 和图嵌入 $z_G$。
    - **preserves graph properties**：只改变各对象的向量，**不改变图的连接结构**。

### GNN 能做的三类任务 { #s11 }

![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }

有了 GNN 模型后，可以做三个层次的预测任务：

| 任务 | 课件原话 | 预测时用到的嵌入 |
|---|---|---|
| **Node-level task** | To predict whether a node is in one group | 该节点的最终嵌入 $x_v^{(l)}$ |
| **Edge-level task** | To predict whether two nodes are connected with strong strength | 两个端点的嵌入（或边嵌入 $y_{uv}$） |
| **Graph-level task** | To predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein) | 整图嵌入 $z_G$（由 readout 得到） |

### 回顾：普通神经网络 { #s12 }

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

普通神经网络的输入是一个**输入向量 (input vector)** $x_1$，输出是一个**输出属性 (output attribute)** $y_1$。它要求输入是固定长度的向量。图的节点数可变、节点没有顺序、每个节点的邻居数也不同，所以不能直接把一张图塞进普通神经网络，这就是需要 GNN 的原因。

### 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }
    ![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

**RNN = Neural Network with a Loop**：图中输出又绕回来作为输入，表示每个时间戳反复使用**同一个**模块，上一时刻的输出作为这一时刻的额外输入。第 14 页把同一张图画得更紧凑。后面的 RecGNN 借用这个思想，在所有层反复使用同一个模块。

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### 例图：7 个带标签的节点 { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

本章贯穿始终的例图：无向图，7 个节点 a–g，8 条边 a–b、b–c、c–e、a–d、d–e、a–f、f–g、g–e。每个节点带一个**标签 (label)**：a 为 k1，b 为 k2，c 为 k1，d 为 k3，e 为 k2，f 为 k1，g 为 k2。后面的公式都以节点 a 为例。

节点 $v$ 的邻居集合记为 $N(v)$，度为 $\lvert N(v)\rvert$（GCN 要用）：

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

**嵌入 (embedding)** 是用一个 $d$ 维实向量表示一个对象，相似的对象向量也接近。第 16 页列出三种嵌入 (different types of embedding)：

- **节点嵌入 (node embedding)**：每个节点一个，绿色框 $x_a,\ldots,x_g$，共 7 个。
- **边嵌入 (edge embedding)**：每条边一个，蓝色框 $y_{ab},y_{bc},y_{ce},y_{ad},y_{de},y_{af},y_{fg},y_{eg}$，共 8 个。
- **图嵌入 (graph embedding)**：整张图一个，右下角粉色框 $z_G$。

第 17 页去掉文字框，只留图。第 18 页再去掉所有边嵌入 $y$，只剩节点嵌入 $x$ 和图嵌入 $z_G$，因为本章五个模型只用这两种嵌入。

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }
    ![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

第 19 页把 GNN 画成一个**黑盒**：左边输入所有节点的**初始**嵌入 $x_a^{(0)},\ldots,x_g^{(0)}$，右边输出**最终**嵌入 $x_a^{(l)},\ldots,x_g^{(l)}$ 和图嵌入 $z_G$。第 20 页把黑盒拆开，里面是 $l$ 层串联：

```text
{x_a(0),...,x_g(0)} -> Layer 1 -> {x(1)} -> Layer 2 -> {x(2)} -> ... -> {x(l-1)} -> Layer l -> {x(l)}  ->  z_G
```

- 上标 $(k)$ 表示经过 $k$ 层后的嵌入。每一层只更新所有节点的向量，图的结构不变。
- 最终的 $x_v^{(l)}$ 用于节点级任务，把它们汇总成 $z_G$ 用于图级任务。
- 图中最后一层记作 Layer l，所以这里的 $l$ 是总层数。后面公式里的 $(l)$ 泛指当前正在计算的那一层，$(l-1)$ 是它的前一层。

### 逐层动画：嵌入一层一层被更新 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L16 Slide 21](../assets/slides/L16/s021.jpg){ .slide loading=lazy }
    ![L16 Slide 22](../assets/slides/L16/s022.jpg){ .slide loading=lazy }
    ![L16 Slide 23](../assets/slides/L16/s023.jpg){ .slide loading=lazy }
    ![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

这四页是同一张图的逐步动画，每页图上节点旁的嵌入上标加一：

- 第 21 页：*Initially, each node has an initialized embedding vector (which could be the feature vector or a randomized vector).* 初始嵌入 $x^{(0)}$ 可以是节点的特征向量，也可以随机生成。板书例：Ray 的特征 (Computer, History) = (100, 40) 可直接作为 Ray 的初始嵌入。
- 第 22 页：*After we process one layer of the GNN network, the embedding vector of each node is updated.* 经过 Layer 1，所有节点都变成 $x^{(1)}$。
- 第 23 页：再经过 Layer 2（共两层），所有节点变成 $x^{(2)}$。
- 第 24 页：经过 $l-1$ 层后，所有节点变成 $x^{(l-1)}$。

每多一层，节点就多吸收一跳之外的信息：$x_v^{(k)}$ 只受 $v$ 的 $k$ 跳以内节点影响，如 $x_a^{(1)}$ 只受 {b, d, f} 影响。

### 读出操作 (Readout)：由节点嵌入得到图嵌入 { #s25 }

![L16 Slide 25](../assets/slides/L16/s025.jpg){ .slide loading=lazy }

处理完全部 $l$ 层后，每个节点得到最终嵌入 $x^{(l)}$。

- *We want to generate the graph embedding vector according to all node embedding vectors. This operation is called a **readout** operation denoted by R.*

$$
z_G=R\left(\lbrace x_i^{(l)}\mid i\text{ is a node}\rbrace\right)
$$

- *R could be max, min, avg and a neural network model.* 即 $R$ 从这四种里选一种。readout 用的是**最后一层**的 $x_i^{(l)}$。

max / min / avg 都是**逐维 (element-wise)** 计算，不是挑出某一个向量。板书例：$x_a^{(l)}=(0.1,0.2)$，$x_b^{(l)}=(0.3,0.4)$。

| $R$ | 计算 | $z_G$ |
|---|---|---|
| max | $(\max(0.1,0.3),\ \max(0.2,0.4))$ | $(0.3,\ 0.4)$ |
| avg | $\left(\frac{0.1+0.3}{2},\ \frac{0.2+0.4}{2}\right)$ | $(0.2,\ 0.3)$ |
| min | $(\min(0.1,0.3),\ \min(0.2,0.4))$ | $(0.1,\ 0.2)$ |
| neural network | 把 $x_a^{(l)}$、$x_b^{(l)}$ 输入神经网络，输出即 $z_G$ | 取决于网络参数 |

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L16 Slide 26](../assets/slides/L16/s026.jpg){ .slide loading=lazy }

每一层里，每个节点的嵌入都根据它的**邻域 (neighborhood)** 用两个操作更新：

- **Aggregate** 操作 $A^{(l)}$：把邻居传来的信息汇总成一个向量。
- **Update** 操作 $U^{(l)}$：用汇总结果和自己原来的嵌入算出新嵌入。

$l$ 是网络的层号 (level number)。上标 $(l)$ 表示**每一层可以有自己的** $A$ 和 $U$，后面 RecGNN 与 GCN 的第一个差别就在这里。

### 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L16 Slide 27](../assets/slides/L16/s027.jpg){ .slide loading=lazy }

图中圈出第 $l$ 层和节点 a。a 的嵌入要根据邻域 $N(a)=\lbrace b,d,f\rbrace$ 更新，三个红色箭头表示每个邻居 $j$ 向 a 发一条**消息 (message)** $M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})$。

**Aggregate operation**

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\lbrace M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\rbrace\right)
$$

**Update operation**

$$
x_a^{(l)}=U^{(l)}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

- $M^{(l)}$：邻居 $j$ 发给 a 的消息，可以同时依赖 $x_j^{(l-1)}$ 和 $x_a^{(l-1)}$。
- $A^{(l)}$：把个数不定的消息集合汇总成一个向量，与邻居顺序无关（如求和、平均）。
- $U^{(l)}$：结合 a 的旧嵌入 $x_a^{(l-1)}$ 和聚合结果 $\text{agg}_a^{(l)}$，得到新嵌入 $x_a^{(l)}$。

同一层的所有节点都用**上一层**的 $x^{(l-1)}$ 计算（同步更新），不会用本层刚算出的 $x_b^{(l)}$。后面五个模型都是这个框架的特例，区别只在 $M$、$A$、$U$ 怎么选。

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L16 Slide 30](../assets/slides/L16/s030.jpg){ .slide loading=lazy }

**MPNN (Message Passing Neural Network)** 在通用框架上做了如下选择：

- 聚合：对所有邻居的消息**求和**

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：*$M^{(l)}$ could be $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$*，其中 ‖ 是 **concatenation（拼接）**。
- 更新：*$U^{(l)}(\cdot,\cdot)$ could be a neural network model*。

合起来：

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\left[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}\right],\qquad x_a^{(l)}=U^{(l)}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

- 拼接是把两个向量首尾接起来，维度相加且与顺序有关。板书例：$(0.1,0.2)\,\Vert\,(0.3,0.4)=(0.1,0.2,0.3,0.4)$。MPNN 中**邻居 $x_j$ 在前，自己 $x_a$ 在后**。
- 求和只对邻居 $j\in N(a)$ 进行，但每条消息里都带着 $x_a^{(l-1)}$，所以 a 自己的旧嵌入被加了 $\lvert N(a)\rvert$ 次。
- 板书演示 $U$ 为“一个神经元”：权重向量与拼接向量做点积，再过 sigmoid。如 $w=(0.5,0.6,0.7,0.8)$ 与 $v=(0.1,0.2,0.3,0.4)$：

$$
w\cdot v=0.5\times0.1+0.6\times0.2+0.7\times0.3+0.8\times0.4=0.05+0.12+0.21+0.32=0.70,\quad\sigma(0.70)=0.6682
$$

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### GCN：按度数归一化的加权求和 { #s32 }

![L16 Slide 32](../assets/slides/L16/s032.jpg){ .slide loading=lazy }

**GCN (Graph Convolution Network)** 的选择：

- 聚合：求和

$$
A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：邻居嵌入先乘矩阵 $W^{(l)}$，再乘一个由两端度数决定的系数

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
$$

- *$W^{(l)}$ is a learnable parameter*（一个矩阵）。
- 更新：对聚合结果逐分量过激活函数

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})
$$

**合起来**

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)},\qquad x_a^{(l)}=\sigma(\text{agg}_a^{(l)})
$$

- 系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ 只由邻居 $j$ 和 a 的度决定，是**固定权重**。两个度都要用，并且开根号。例图中 a 的三个邻居 b、d、f 的度都是 2，a 的度是 3，所以三个系数都是 $\frac{1}{\sqrt{2\times3}}=\frac{1}{\sqrt6}$。
- 求和只对邻居进行，**不含 a 自己**，更新也只用 $\text{agg}_a^{(l)}$，不用 $x_a^{(l-1)}$。

!!! warning "易错点"
    有向图：$N(v)$ 取**入邻居**（2022 官方解答）。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L16 Slide 34](../assets/slides/L16/s034.jpg){ .slide loading=lazy }

**GAN (Graph Attention Network)** 与 GCN 很相似，有两个主要差别 (two major differences)。**差别一与 attention/weight（对每个邻居的权重）有关**：

- GCN：节点对每个邻居的权重是**固定的 (fixed)**，由节点的度推出 (derived from the degrees of nodes)，即 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$。
- GAN：节点对每个邻居的注意力权重是**可学习的 (learnable)**，从数据中学出 (learnt from the data)。

### GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L16 Slide 35](../assets/slides/L16/s035.jpg){ .slide loading=lazy }

**差别二：节点对自己有没有 attention/weight**：

- GCN：**没有**。只对 $j\in N(a)$ 求和，更新也不用 $x_a^{(l-1)}$。
- GAN：**有**，记为 $\alpha_{aa}$，求和范围是 $N(a)\cup\lbrace a\rbrace$。

### 在 GCN 公式上标出两点差别 { #s37 }

![L16 Slide 37](../assets/slides/L16/s037.jpg){ .slide loading=lazy }

本页在 GCN 公式上用红圈标出两个差别所在的位置：

1. 求和下标 $j\in N(a)$：*Note that we consider all neighbors of node a (**but not node a itself**).* 这对应**差别二**。
2. 系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$：*Note that this corresponds to the **fixed attention/weight**.* 这对应**差别一**。

### GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L16 Slide 39](../assets/slides/L16/s039.jpg){ .slide loading=lazy }

GAN 在 GCN 公式的两个红圈处做了修改：

- 聚合：求和范围改为 $N(a)\cup\lbrace a\rbrace$（**含自己**）

$$
A^{(l)}=\sum_{j\in N(a)\cup\lbrace a\rbrace}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：用注意力系数 $\alpha_{ja}^{(l)}$ 取代 GCN 的固定系数

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\alpha_{ja}^{(l)}\,W^{(l)}x_j^{(l-1)}
$$

- 注意力系数：

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right)\right)
$$

- *$u^{(l)}$ is a learnable parameter*，所以 GAN 的可学习参数是 $W^{(l)}$ 和 $u^{(l)}$。
- 更新：与 GCN 相同，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$。

**注意力系数拆开看**：对每个 $j\in N(a)\cup\lbrace a\rbrace$ 先算一个原始分数 $e_{ja}$，再对这**一组**分数做 softmax：

$$
e_{ja}=\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right),\qquad\alpha_{ja}^{(l)}=\frac{\exp(e_{ja})}{\sum_{k\in N(a)\cup\lbrace a\rbrace}\exp(e_{ka})}
$$

- 若 $W^{(l)}x$ 是 $d'$ 维，拼接后是 $2d'$ 维，$u^{(l)}$ 也是 $2d'$ 维，$(u^{(l)})^{T}[\ldots]$ 得到一个数。
- 拼接顺序是 **$W x_a$ 在前、$W x_j$ 在后**，$\alpha_{ja}$ 加权的是 $W x_j$。
- softmax 让 a 的全部权重（含 $\alpha_{aa}$）之和为 1，所以不再需要度归一化。

**计算步骤**

1. 对 $v\in\lbrace a\rbrace\cup N(a)$ 算 $W^{(l)}x_v^{(l-1)}$。
2. 对每个 $j\in N(a)\cup\lbrace a\rbrace$，拼接 $[W x_a\,\Vert\,W x_j]$，再与 $u^{(l)}$ 做点积。
3. 过 LeakyReLU，得到 $e_{ja}$。
4. 对这 $\lvert N(a)\rvert+1$ 个分数做 softmax，得到 $\alpha_{ja}^{(l)}$。
5. $\text{agg}_a^{(l)}=\sum_{j}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$。
6. $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$。

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L16 Slide 41](../assets/slides/L16/s041.jpg){ .slide loading=lazy }

- GraphSAGE 的优点是**可扩展 (scalable)**，原因是它的**采样技术 (sampling techniques)**。
- 因此它在节点 / 边非常多的图上（如**超过十亿个节点 / 边**）也能顺畅运行。
- 板书例：a 有 100 个邻居 $N_1,\ldots,N_{100}$，只随机采样 $k=10$ 个参与聚合。每个节点的计算量由用户参数 $k$ 控制，**不随度增长**。

### GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L16 Slide 42](../assets/slides/L16/s042.jpg){ .slide loading=lazy }

GraphSAGE 的选择：

- 聚合：**平均 (avg)**，范围是 $N(a)\cup\lbrace a\rbrace$（含自己）

$$
A^{(l)}=\operatorname{avg}_{j\in N(a)\cup\lbrace a\rbrace}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
$$

- 消息：就是邻居嵌入本身，此时还不乘 $W$

$$
M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=x_j^{(l-1)}
$$

- 更新：平均之后**再**乘 $W$，然后过激活函数

$$
U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(W\cdot\text{agg}_a^{(l)})
$$

- 课件框注：*In this example, the size of the neighborhood is 3. In GraphSAGE, there is a user parameter to specify the total number of neighbors sampled (which is used in this formula).* 即公式里的 $N(a)$ 是**采样得到的邻居集合**。参数 ≥ 3 时 {b, d, f} 全用，参数为 2 时从 {b, d, f} 中随机选 2 个。

**合起来**（记采样邻居集合为 $S(a)$）：

$$
x_a^{(l)}=\sigma\left(W\cdot\frac{1}{\lvert S(a)\rvert+1}\sum_{j\in S(a)\cup\lbrace a\rbrace}x_j^{(l-1)}\right)
$$

平均的分母是采样邻居数加 1（加上 a 自己），三个邻居全用时除以 4。

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L16 Slide 44](../assets/slides/L16/s044.jpg){ .slide loading=lazy }

**RecGNN (Recurrent Graph Neural Network)** 与 GCN 很相似，有两个差别。**差别一：不同层是否使用同一个模块 (the same module)**：

- GCN：不同层的模块**不同**，第 $l$ 层用自己的 $A^{(l)}$、$U^{(l)}$ 和 $W^{(l)}$。
- RecGNN：不同层的模块**相同**，所有层共用同一组 $A$、$U$、$W$（参数共享）。

### RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L16 Slide 45](../assets/slides/L16/s045.jpg){ .slide loading=lazy }

**差别二：从邻域收集信息时是否做归一化 (normalization)**：

- GCN：用相关节点的**度**归一化，即系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$。
- RecGNN：**不归一化**，直接对 $Wx_j$ 求和。

### GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L16 Slide 47](../assets/slides/L16/s047.jpg){ .slide loading=lazy }

本页在 GCN 的图上标出两个差别：

- Layer 1、Layer 2、Layer l 旁的框注分别写 “We used $A^{(1)}$, $U^{(1)}$”“$A^{(2)}$, $U^{(2)}$”“$A^{(l)}$, $U^{(l)}$”，说明每层的模块不同，对应**差别一**。
- 消息公式中红圈圈出的系数 $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}$ 是度归一化，对应**差别二**。

### RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L16 Slide 48](../assets/slides/L16/s048.jpg){ .slide loading=lazy }

下一页展示 RecGNN 的一个实例 **Gated Graph Neural Network (GGNN)**。名字里有 “Gated” 是因为它在更新操作中使用 **GRU (Gated Recurrent Unit)** 模型。

### GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L16 Slide 49](../assets/slides/L16/s049.jpg){ .slide loading=lazy }

- 每一层旁的框注都写 “We used 1. A 2. U”，公式里的 $A$、$M$、$U$ 都**没有上标 $(l)$**（红字标出），表示所有层共用同一组模块，对应差别一。

$$
\text{agg}_a^{(l)}=A\left(\lbrace M(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\rbrace\right)
$$

$$
A=\sum_{j\in N(a)}M(x_j^{(l-1)},x_a^{(l-1)}),\qquad M(x_j^{(l-1)},x_a^{(l-1)})=W\,x_j^{(l-1)}
$$

- 框注 *Note that there is **no normalization**.* 消息里只有 $Wx_j$，没有度数系数，对应差别二。
- 更新用 GRU：

$$
x_a^{(l)}=U(x_a^{(l-1)},\text{agg}_a^{(l)}),\qquad U(x_a^{(l-1)},\text{agg}_a^{(l)})=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})
$$

合起来：

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}W\,x_j^{(l-1)},\qquad x_a^{(l)}=\operatorname{GRU}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

$x$ 和 $\text{agg}$ 仍然带上标 $(l)$，因为每层的嵌入不同。各层**共享的只是函数和参数**（$A$、$M$、$U$、$W$ 以及 GRU 的参数）。

---

## 总结 { #sec-1-summary-models }

### GNN 模型总结 { #s50 }

![L16 Slide 50](../assets/slides/L16/s050.jpg){ .slide loading=lazy }

- 目前 **GCN 和 GAN 是两个最流行的 GNN 模型**，一些近期研究中 **GAN 的表现优于 GCN**。
- 在**非常大的图**中，**GraphSAGE** 可以表现很好（靠采样控制计算量）。

---

## 本章知识点速查 { #summary }

| 名称 | 公式 |
|---|---|
| LeakyReLU | $y=\text{net}$（$\text{net}\ge0$），$y=m\cdot\text{net}$（$\text{net}<0$），$m$ 为小正数 |
| softmax | $\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j}e^{s_j}}$ |
| readout | $z_G=R(\{x_i^{(l)}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| 通用框架 | $\text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\})$，$x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$ |
| MPNN | $\sum_{j\in N(a)}[x_j\,\Vert\,x_a]$，$U$ 为神经网络 |
| GCN | $\sigma\big(\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\lvert N(a)\rvert}}W^{(l)}x_j\big)$ |
| GAN | $\sigma\big(\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}W^{(l)}x_j\big)$，$\alpha_{ja}=\operatorname{softmax}(\operatorname{LeakyReLU}(u^{T}[Wx_a\Vert Wx_j]))$ |
| GraphSAGE | $\sigma\big(W\cdot\frac{1}{\lvert S(a)\rvert+1}\sum_{j\in S(a)\cup\{a\}}x_j\big)$ |
| GGNN | $\operatorname{GRU}\big(x_a,\ \sum_{j\in N(a)}Wx_j\big)$，各层共用 |
