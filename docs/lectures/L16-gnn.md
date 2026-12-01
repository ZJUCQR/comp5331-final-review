# L16 · 图神经网络 (Graph Neural Network)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(e)](../papers/final-2022.md#q7e)

## 预备工具：激活函数、LeakyReLU 与 softmax { #sec-1-leakyrelu-softmax }

### 回顾：已学过的五种激活函数 { #s3 }

![L16 Slide 3](../assets/slides/L16/s003.jpg){ .slide loading=lazy }

本章 $\sigma$ 取 **sigmoid**，对向量**逐分量**计算。

### 复习 ReLU (Rectified Linear Unit) { #s5 }

![L16 Slide 5](../assets/slides/L16/s005.jpg){ .slide loading=lazy }

### LeakyReLU 的定义 { #s6 }

![L16 Slide 6](../assets/slides/L16/s006.jpg){ .slide loading=lazy }

### softmax 的定义 { #s8 }

![L16 Slide 8](../assets/slides/L16/s008.jpg){ .slide loading=lazy }

### softmax 手算例子 { #s9 }

![L16 Slide 9](../assets/slides/L16/s009.jpg){ .slide loading=lazy }

---

## GNN 是什么、能做什么 { #sec-1-what-is-gnn }

### GNN：对图的所有属性做“可优化的变换” { #s10 }

![L16 Slide 10](../assets/slides/L16/s010.jpg){ .slide loading=lazy }

### GNN 能做的三类任务 { #s11 }

![L16 Slide 11](../assets/slides/L16/s011.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Describe three kinds of tasks that a GNN can perform and give an example of each.*

    *Node-level: whether a user in a social network is a fraudster. Edge-level: whether two users will become close friends. Graph-level: whether a molecule is a particular kind of protein.*

### 回顾：普通神经网络 { #s12 }

![L16 Slide 12](../assets/slides/L16/s012.jpg){ .slide loading=lazy }

计算题直接给 learnable parameter（$W^{(l)}$、$u^{(l)}$）的数值，只做前向计算。

### 回顾：循环神经网络 RNN（带环的神经网络） { #s13 }
<span id="s14"></span>

![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }

??? abstract "查看第 13–14 页原图"
    ![L16 Slide 13](../assets/slides/L16/s013.jpg){ .slide loading=lazy }
    ![L16 Slide 14](../assets/slides/L16/s014.jpg){ .slide loading=lazy }

---

## 图上的嵌入：节点、边、整图 { #sec-1-graph-embeddings }

### 例图：7 个带标签的节点 { #s15 }

![L16 Slide 15](../assets/slides/L16/s015.jpg){ .slide loading=lazy }

### 三种嵌入：节点嵌入 x、边嵌入 y、图嵌入 z_G { #s16 }
<span id="s17"></span><span id="s18"></span>

![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–18 页原图（逐步展示）"
    ![L16 Slide 16](../assets/slides/L16/s016.jpg){ .slide loading=lazy }
    ![L16 Slide 17](../assets/slides/L16/s017.jpg){ .slide loading=lazy }
    ![L16 Slide 18](../assets/slides/L16/s018.jpg){ .slide loading=lazy }

---

## GNN 的整体结构：逐层更新 + 读出 { #sec-1-layers-readout }

### 把 GNN 看成黑盒，再拆成 l 层 { #s19 }
<span id="s20"></span>

![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

??? abstract "查看第 19–20 页原图（逐步展示）"
    ![L16 Slide 19](../assets/slides/L16/s019.jpg){ .slide loading=lazy }
    ![L16 Slide 20](../assets/slides/L16/s020.jpg){ .slide loading=lazy }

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

---

## 每一层在做什么：消息、聚合、更新 { #sec-1-aggregate-update }

### 两个操作：聚合 A(l) 与更新 U(l) { #s26 }

![L16 Slide 26](../assets/slides/L16/s026.jpg){ .slide loading=lazy }

### 以节点 a 为例：通用框架（消息 → 聚合 → 更新） { #s27 }

![L16 Slide 27](../assets/slides/L16/s027.jpg){ .slide loading=lazy }

同层所有节点都用**上一层** $x^{(l-1)}$ 计算。

---

## 模型一：消息传递神经网络 MPNN { #sec-1-mpnn }

### MPNN：对 “邻居 ‖ 自己” 的拼接求和 { #s30 }

![L16 Slide 30](../assets/slides/L16/s030.jpg){ .slide loading=lazy }

$U^{(l)}$ 课件未给形式，通常只算到 $\text{agg}$。

!!! warning "易错点"
    - ‖ 是拼接（2 维 ‖ 2 维 = 4 维），邻居在前、自己在后。
    - $x_a^{(l-1)}$ 经每条消息进入，共 $\lvert N(a)\rvert$ 次。

---

## 模型二：图卷积网络 GCN { #sec-1-gcn }

### GCN：按度数归一化的加权求和 { #s32 }

![L16 Slide 32](../assets/slides/L16/s032.jpg){ .slide loading=lazy }

!!! tip "考点：2022 Final Q7(e) 原型"
    有向图上给 $W^{(l)}$、上一层嵌入和 sigmoid，求 a、e 过一层 GCN 后的嵌入及欧氏距离。官方写法：先写 $\text{agg}_a^{(l)}$ 与 $x_a^{(l)}$ 的公式，再逐节点代入。

!!! warning "易错点"
    - **有向图**：$N(v)$ 取**入邻居**，$\lvert N(j)\rvert$ 同理（2022 官方解答）。
    - 不加自环，求和不含 a，两个度都要用且开根号。

---

## 模型三：图注意力网络 GAN（文献中常写作 GAT） { #sec-1-gat }

### GAN 与 GCN 的差别一：固定权重 vs 可学习的注意力 { #s34 }

![L16 Slide 34](../assets/slides/L16/s034.jpg){ .slide loading=lazy }

### GAN 与 GCN 的差别二：对自己有没有权重 { #s35 }

![L16 Slide 35](../assets/slides/L16/s035.jpg){ .slide loading=lazy }

!!! tip "考点（高频简答）"
    *State two major differences between GCN and GAN.*

    *(1) In GCN, a node has a fixed attention/weight to each neighbor, derived from the degrees (1/√(|N(j)|×|N(a)|)). In GAN, the attention weight is learnable from the data. (2) In GCN, a node has no attention/weight to itself. In GAN, it has one (the summation is over N(a) ∪ {a}).*

### 在 GCN 公式上标出两点差别 { #s37 }

![L16 Slide 37](../assets/slides/L16/s037.jpg){ .slide loading=lazy }

### GAN 模型：用 softmax(LeakyReLU(…)) 算注意力系数 { #s39 }

![L16 Slide 39](../assets/slides/L16/s039.jpg){ .slide loading=lazy }

步骤：算 $Wx_v$ → 对每个 $j\in N(a)\cup\{a\}$ 拼接 $[Wx_a\Vert Wx_j]$ 与 $u$ 点积 → LeakyReLU → 对这 $\lvert N(a)\rvert+1$ 个分数 softmax → 加权求和 $Wx_j$ → $\sigma$。

---

## 模型四：GraphSAGE（采样 + 聚合） { #sec-1-graphsage }

### GraphSAGE 的优点：采样带来可扩展性 { #s41 }

![L16 Slide 41](../assets/slides/L16/s041.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Why is GraphSAGE scalable? Because of its sampling technique: for each node, only a user-specified number of neighbors is sampled for aggregation, so it performs smoothly in graphs with many nodes/edges (e.g., more than a billion).*

### GraphSAGE：在“采样邻居 ∪ 自己”上取平均 { #s42 }

![L16 Slide 42](../assets/slides/L16/s042.jpg){ .slide loading=lazy }

采样参数 ≥ $\lvert N(a)\rvert$ 时 $S(a)=N(a)$。

---

## 模型五：循环图神经网络 RecGNN { #sec-1-recgnn }

### RecGNN 与 GCN 的差别一：各层是否共用同一个模块 { #s44 }

![L16 Slide 44](../assets/slides/L16/s044.jpg){ .slide loading=lazy }

### RecGNN 与 GCN 的差别二：收集邻居信息时是否归一化 { #s45 }

![L16 Slide 45](../assets/slides/L16/s045.jpg){ .slide loading=lazy }

!!! tip "考点（高频简答）"
    *State two differences between RecGNN and GCN.*

    *(1) In GCN, the modules used in different layers are different (A^(l), U^(l) for layer l). In RecGNN, they are the same. (2) In GCN, the degrees of related nodes are used for normalization when collecting information from the neighborhood. In RecGNN, there is no normalization.*

### GCN：每层用不同的 A(l)、U(l)，并做度归一化 { #s47 }

![L16 Slide 47](../assets/slides/L16/s047.jpg){ .slide loading=lazy }

### RecGNN 的一个实例：GGNN（使用 GRU） { #s48 }

![L16 Slide 48](../assets/slides/L16/s048.jpg){ .slide loading=lazy }

### GGNN：所有层共用 A、U，用 GRU 做更新 { #s49 }

![L16 Slide 49](../assets/slides/L16/s049.jpg){ .slide loading=lazy }

---

## 总结 { #sec-1-summary-models }

### GNN 模型总结 { #s50 }

![L16 Slide 50](../assets/slides/L16/s050.jpg){ .slide loading=lazy }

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

手算一层：写 $N(a)$（有向图取入邻居）与度 → 定范围（GAN、GraphSAGE 含自己）→ 算 $Wx_j$ → 系数 → 求和 → 更新（$\sigma$ 逐分量）→ 按题求欧氏距离或 readout。
