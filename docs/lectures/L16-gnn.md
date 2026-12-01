# L16 · 图神经网络 (Graph Neural Network)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(e)](../papers/final-2022.md#q7e)

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### 回顾：已学过的五种激活函数 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

本章 $\sigma(\cdot)$ 取 **sigmoid**，作用在向量上**逐分量**计算（板书 “σ : sigmoid function”，2022 Final 官方解答亦然）。

### 复习 ReLU (Rectified Linear Unit) { #s5 }

![L16 Slide 5](../assets/slides/L16/s005.jpg){ .slide loading=lazy }

### LeakyReLU 的定义 { #s6 }

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

$$
y=\begin{cases}\text{net} & \text{if net}\ge0\\m\cdot\text{net} & \text{if net}<0\end{cases}
$$

!!! warning "易错点"
    $m$ 是 small **positive** value，net < 0 时输出是小**负数**。

!!! tip "考点"
    *LeakyReLU is a variation of ReLU: y = net if net ≥ 0, and y = m · net if net < 0, where m is a small positive value. Unlike ReLU, it does not map all negative inputs to 0.*

### softmax 的定义 { #s8 }

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

$$
\operatorname{softmax}(s_i)=\frac{e^{s_i}}{\sum_{j=1}^{k}e^{s_j}}
$$

### softmax 手算例子 { #s9 }

![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### GNN：对图的所有属性做“可优化的变换” { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

*A GNN is an optimizable transformation on all attributes of the graph (nodes, edges and global-context) that preserves graph properties.*（只改向量，不改连接结构。）

### GNN 能做的三类任务 { #s11 }

![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Describe three kinds of tasks that a GNN can perform and give an example of each.*

    - *Node-level task: to predict whether a node is in one group (e.g., whether a user in a social network is a fraudster).*
    - *Edge-level task: to predict whether two nodes are connected with strong strength (e.g., whether two users will become close friends).*
    - *Graph-level task: to predict whether a whole graph belongs to one category (e.g., whether a molecule is a particular kind of protein).*

### 回顾：普通神经网络 { #s12 }

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

“learnable parameter”（$W^{(l)}$、$u^{(l)}$）在计算题中直接给数值，只做前向计算。

### 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }
    ![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

RecGNN 像 RNN 一样在所有层用同一个模块；其实例 GGNN 用 **GRU** 更新。

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### 例图：7 个带标签的节点 { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

**有向图**（2022 Final）：官方解答取**指向 $v$ 的节点**（入邻居）为 $N(v)$，度按其大小算。

### 三种嵌入：节点嵌入 x、边嵌入 y、图嵌入 z_G { #s16 }
<span id="s17"></span><span id="s18"></span>

![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–18 页原图（逐步展示）"
    ![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }
    ![L16 Slide 17](../assets/slides/L16/s017.jpg){ .slide loading=lazy }
    ![L16 Slide 18](../assets/slides/L16/s018.jpg){ .slide loading=lazy }

本章五个模型**只用节点嵌入和图嵌入**。

!!! tip "考点"
    *There are three types of embedding: node embedding (one vector per node), edge embedding (one vector per edge) and graph embedding (one vector for the whole graph, z_G).*

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }
    ![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

!!! warning "易错点：字母 l 的两种用法"
    黑盒图中 $l$ 是**总层数**；$A^{(l)}$、$U^{(l)}$ 公式中 $l$ 是**当前层**。

### 逐层动画：嵌入一层一层被更新 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–24 页原图（逐步展示）"
    ![L16 Slide 21](../assets/slides/L16/s021.jpg){ .slide loading=lazy }
    ![L16 Slide 22](../assets/slides/L16/s022.jpg){ .slide loading=lazy }
    ![L16 Slide 23](../assets/slides/L16/s023.jpg){ .slide loading=lazy }
    ![L16 Slide 24](../assets/slides/L16/s024.jpg){ .slide loading=lazy }

### 读出操作 (Readout)：由节点嵌入得到图嵌入 { #s25 }

![L16 Slide 25](../assets/slides/L16/s025.jpg){ .slide loading=lazy }

$$
z_G=R\left(\{x_i^{(l)}\mid i\text{ is a node}\}\right)
$$

$R$ = max / min / avg（**逐维**，用**最后一层**嵌入）或神经网络。板书：$(0.1,0.2)$、$(0.3,0.4)$ → max $(0.3,0.4)$，avg $(0.2,0.3)$。

!!! tip "考点"
    *A readout operation R generates the graph embedding z_G from all node embeddings after the last layer: z_G = R({x_i^(l) | i is a node}). R could be max, min, avg or a neural network model.*

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L16 Slide 26](../assets/slides/L16/s026.jpg){ .slide loading=lazy }

上标 $(l)$：每层可有自己的 $A$、$U$（GCN 与 RecGNN 的差别一）。

### 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L16 Slide 27](../assets/slides/L16/s027.jpg){ .slide loading=lazy }

$$
\text{agg}_a^{(l)}=A^{(l)}\left(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}\right),\qquad x_a^{(l)}=U^{(l)}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

同层所有节点都用**上一层** $x^{(l-1)}$ 计算。五个模型的区别在 $M$、$A$、$U$ 的选择。

!!! tip "考点"
    *In each layer, each node embedding is updated according to its neighborhood with two operations. Aggregate: agg_a^(l) = A^(l)({M^(l)(x_j^(l-1), x_a^(l-1)) | j ∈ N(a)}). Update: x_a^(l) = U^(l)(x_a^(l-1), agg_a^(l)).*

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L16 Slide 30](../assets/slides/L16/s030.jpg){ .slide loading=lazy }

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\left[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}\right]
$$

‖ = concatenation（板书 $(0.1,0.2)\,\Vert\,(0.3,0.4)=(0.1,0.2,0.3,0.4)$），邻居在前、自己在后；$U^{(l)}$ could be a neural network model（课件未给形式，通常只算到 $\text{agg}$）。板书“一个神经元”：$w=(0.5,0.6,0.7,0.8)$ 与 $(0.1,0.2,0.3,0.4)$ 点积 0.70，$\sigma(0.70)=0.6682$。

!!! warning "易错点"
    ‖ 是拼接不是加法（2 维 ‖ 2 维 = 4 维）；求和不含 a，但 $x_a^{(l-1)}$ 经每条消息进入，共 $\lvert N(a)\rvert$ 次。

!!! tip "考点"
    *In MPNN, the aggregate function is a summation over all neighbors, A^(l) = Σ_{j∈N(a)} M^(l)(x_j^(l-1), x_a^(l-1)), where the message M^(l) could be the concatenation x_j^(l-1) ‖ x_a^(l-1). The update function U^(l) could be a neural network model.*

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### GCN：按度数归一化的加权求和 { #s32 }

![L16 Slide 32](../assets/slides/L16/s032.jpg){ .slide loading=lazy }

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)},\qquad x_a^{(l)}=\sigma(\text{agg}_a^{(l)})
$$

系数由度决定（**固定权重**）；求和不含 a，更新不用 $x_a^{(l-1)}$。

!!! tip "考点：2022 Final Q7(e) 原型"
    **有向图**上给 $W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}$、上一层嵌入和 sigmoid，求 a、e 过一层 GCN 后的嵌入及两者欧氏距离。官方写法：先写出 $\text{agg}_a^{(l)}$ 与 $x_a^{(l)}$ 的公式，再逐节点代入。完整解析见 [2022 Final](../papers/final-2022.md)。

    *In GCN, agg_a^(l) = Σ_{j∈N(a)} 1/√(|N(j)|×|N(a)|) W^(l) x_j^(l-1), and x_a^(l) = σ(agg_a^(l)), where W^(l) is a learnable parameter.*

!!! warning "易错点"
    - **有向图**：$N(v)$ 取**入邻居**，$\lvert N(j)\rvert$ 同理（2022 官方解答）。
    - 本课程 GCN **不加自环**；两个度都要用且开根号。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L16 Slide 34](../assets/slides/L16/s034.jpg){ .slide loading=lazy }

### GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L16 Slide 35](../assets/slides/L16/s035.jpg){ .slide loading=lazy }

!!! tip "考点（高频简答）"
    *State two major differences between GCN and GAN.*

    1. *In GCN, a node has a fixed attention/weight to each neighbor, derived from the degrees of nodes (1/√(|N(j)|×|N(a)|)). In GAN, a node has a learnable attention weight to each neighbor, learnt from the data.*
    2. *In GCN, a node does not have any attention/weight to itself. In GAN, a node has an attention/weight to itself (the summation is over N(a) ∪ {a}).*

### 在 GCN 公式上标出两点差别 { #s37 }

![L16 Slide 37](../assets/slides/L16/s037.jpg){ .slide loading=lazy }

### GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L16 Slide 39](../assets/slides/L16/s039.jpg){ .slide loading=lazy }

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}\,W^{(l)}x_j^{(l-1)},\qquad x_a^{(l)}=\sigma(\text{agg}_a^{(l)})
$$

$$
\alpha_{ja}^{(l)}=\operatorname{softmax}\left(\operatorname{LeakyReLU}\left((u^{(l)})^{T}\left[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}\right]\right)\right)
$$

$u^{(l)}$ 可学习。步骤：算 $W x_v$ → 对每个 $j\in N(a)\cup\{a\}$ 拼接 $[Wx_a\Vert Wx_j]$ 与 $u$ 点积 → LeakyReLU → 对这 $\lvert N(a)\rvert+1$ 个分数 softmax → 加权求和 → $\sigma$。

!!! warning "易错点"
    - softmax 分母含 $j=a$；先 LeakyReLU 再 softmax。
    - 拼接顺序 **$Wx_a$ 在前、$Wx_j$ 在后**；$\alpha_{ja}$ 加权的是 $Wx_j$。

!!! tip "考点"
    *In GAN, agg_a^(l) = Σ_{j∈N(a)∪{a}} α_ja^(l) W^(l) x_j^(l-1), where α_ja^(l) = softmax(LeakyReLU(u^(l)T [W^(l) x_a^(l-1) ‖ W^(l) x_j^(l-1)])) and u^(l) is a learnable parameter; x_a^(l) = σ(agg_a^(l)). The attention weights are learnt from the data and include the node itself.*

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L16 Slide 41](../assets/slides/L16/s041.jpg){ .slide loading=lazy }

板书：a 有 100 个邻居，只随机采样 $k=10$ 个聚合，每节点计算量不随度增长。

!!! tip "考点"
    *Why is GraphSAGE scalable?* *Because of its sampling technique: for each node, only a user-specified number of neighbors is sampled for aggregation instead of all neighbors, so the cost per node is bounded. Thus GraphSAGE performs smoothly in graphs with many nodes/edges (e.g., more than a billion).*

### GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L16 Slide 42](../assets/slides/L16/s042.jpg){ .slide loading=lazy }

$$
x_a^{(l)}=\sigma\left(W\cdot\frac{1}{\lvert S(a)\rvert+1}\sum_{j\in S(a)\cup\{a\}}x_j^{(l-1)}\right)
$$

$S(a)$：按用户参数采样的邻居（参数 ≥ $\lvert N(a)\rvert$ 则全用）。消息是 $x_j^{(l-1)}$ 本身，$W$ 在更新时才乘。

!!! warning "易错点"
    分母 = **采样邻居数 + 1**（含自己）。

!!! tip "考点"
    *In GraphSAGE, the aggregate function is the average over the sampled neighbors and the node itself: agg_a^(l) = avg_{j∈N(a)∪{a}} x_j^(l-1), where the number of sampled neighbors is a user parameter. The update is x_a^(l) = σ(W · agg_a^(l)).*

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L16 Slide 44](../assets/slides/L16/s044.jpg){ .slide loading=lazy }

### RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L16 Slide 45](../assets/slides/L16/s045.jpg){ .slide loading=lazy }

!!! tip "考点（高频简答）"
    *State two differences between RecGNN and GCN.*

    1. *In GCN, the modules used in different layers are different (A^(l), U^(l) for layer l). In RecGNN, the modules used in different layers are the same.*
    2. *In GCN, the degrees of related nodes are used for normalization when collecting information from the neighborhood. In RecGNN, there is no normalization.*

### GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L16 Slide 47](../assets/slides/L16/s047.jpg){ .slide loading=lazy }

### RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L16 Slide 48](../assets/slides/L16/s048.jpg){ .slide loading=lazy }

### GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L16 Slide 49](../assets/slides/L16/s049.jpg){ .slide loading=lazy }

$$
\text{agg}_a^{(l)}=\sum_{j\in N(a)}W\,x_j^{(l-1)},\qquad x_a^{(l)}=\operatorname{GRU}\left(x_a^{(l-1)},\ \text{agg}_a^{(l)}\right)
$$

无归一化；共享的是函数和参数（$A$、$M$、$U$、$W$），$x$、$\text{agg}$ 仍带 $(l)$。

!!! tip "考点"
    *GGNN is an instance of RecGNN. It uses the same aggregate and update modules in all layers: agg_a^(l) = Σ_{j∈N(a)} W x_j^(l-1) (no normalization), and x_a^(l) = GRU(x_a^(l-1), agg_a^(l)). It is called "gated" because it uses the GRU (Gated Recurrent Unit) model.*

---

## 总结 { #sec-1-summary-models }

### GNN 模型总结 { #s50 }

![L16 Slide 50](../assets/slides/L16/s050.jpg){ .slide loading=lazy }

| 模型 | 消息 $M$ | 聚合 $A$（范围） | 邻居权重 | 更新 $U$ | 各层模块 |
|---|---|---|---|---|---|
| MPNN | $x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}$ | 求和，$N(a)$ | 无 | 神经网络 | 每层 $(l)$ |
| GCN | $\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ | 求和，$N(a)$ | 固定，由度决定 | $\sigma(\text{agg})$ | 每层不同 |
| GAN | $\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$ | 求和，$N(a)\cup\{a\}$ | 可学习 | $\sigma(\text{agg})$ | 每层不同 |
| GraphSAGE | $x_j^{(l-1)}$ | 平均，采样的 $N(a)\cup\{a\}$ | 等权平均 | $\sigma(W\cdot\text{agg})$ | 每层 $(l)$ |
| RecGNN (GGNN) | $W x_j^{(l-1)}$ | 求和，$N(a)$ | 无归一化 | $\operatorname{GRU}(x_a^{(l-1)},\text{agg})$ | **各层相同** |

!!! tip "考点"
    *Currently, GCN and GAN are two popular GNN models; in some recent studies, GAN performs better than GCN. In a very large graph, GraphSAGE could perform well because of its sampling technique.*

---

## 本章知识点速查 { #summary }

| 名称 | 公式 |
|---|---|
| LeakyReLU | $y=\text{net}$（$\text{net}\ge0$）；$y=m\cdot\text{net}$（$\text{net}<0$），$m$ 为小正数 |
| readout | $z_G=R(\{x_i^{(l)}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| MPNN | $\sum_{j\in N(a)}[x_j\,\Vert\,x_a]$；$U$ 为神经网络 |
| GCN | $\sigma\big(\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\lvert N(a)\rvert}}W^{(l)}x_j\big)$ |
| GAN | $\sigma\big(\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}W^{(l)}x_j\big)$，$\alpha_{ja}=\operatorname{softmax}(\operatorname{LeakyReLU}(u^{T}[Wx_a\Vert Wx_j]))$ |
| GraphSAGE | $\sigma\big(W\cdot\operatorname{avg}_{j\in S(a)\cup\{a\}}x_j\big)$ |
| GGNN | $\operatorname{GRU}\big(x_a,\ \sum_{j\in N(a)}Wx_j\big)$，各层共用 |

手算一层：写 $N(a)$（有向图取入邻居）与度 → 定范围（GAN、GraphSAGE 含自己）→ 算 $Wx_j$ → 系数（GCN $1/\sqrt{\text{度}\times\text{度}}$；GAN softmax；GraphSAGE $1/(\lvert S(a)\rvert+1)$）→ 求和 → 更新（$\sigma$ 逐分量）→ 按题求欧氏距离或 readout。
