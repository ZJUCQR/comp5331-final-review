# L15 · 图：高级专题 (Graph – Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2022 Q7(a)-(d)](../papers/final-2022.md#q7a) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 图的基本概念与应用 { #sec-1-graph-basics }

### 什么是图：节点、边、关键词 { #s3 }

![L15 Slide 3](../assets/slides/L15/s003.jpg){ .slide loading=lazy }

### 图的应用：蛋白质相互作用、分子、社交网络 { #s4 }

![L15 Slide 4](../assets/slides/L15/s004.jpg){ .slide loading=lazy }

## 相似度总览 { #sec-1-similarity-overview }

### 相似度定义在“两个对象”之间 { #s6 }
<span id="s7"></span>

![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L15 Slide 6](../assets/slides/L15/s006.jpg){ .slide loading=lazy }
    ![L15 Slide 7](../assets/slides/L15/s007.jpg){ .slide loading=lazy }

### 两种实例：节点–节点、图–图 { #s8 }
<span id="s9"></span>

![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }

??? abstract "查看第 8–9 页原图（逐步展示）"
    ![L15 Slide 8](../assets/slides/L15/s008.jpg){ .slide loading=lazy }
    ![L15 Slide 9](../assets/slides/L15/s009.jpg){ .slide loading=lazy }

## 节点相似度 { #sec-1-node-similarity }

### 方法一：最短距离 (Shortest Distance) { #s10 }

![L15 Slide 10](../assets/slides/L15/s010.jpg){ .slide loading=lazy }

### 方法二：随机游走距离 (Random Walk Distance) 与 Hitting Time { #s11 }
<span id="s12"></span>

![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

??? abstract "查看第 11–12 页原图（逐步展示）"
    ![L15 Slide 11](../assets/slides/L15/s011.jpg){ .slide loading=lazy }
    ![L15 Slide 12](../assets/slides/L15/s012.jpg){ .slide loading=lazy }

从 a 出发，每步在**未走过的**邻居中等概率选，三条路各 $\frac13$。

!!! example "2022 Final Q7(b)"
    有向边 $a\to b$、$a\to d$、$b\to c$、$c\to e$、$d\to e$、$e\to g$、$g\to f$、$f\to a$：$H(a,e)=\frac{3+2}{2}=2.5$，$H(e,a)=3$。

!!! warning "易错点"
    - 按路径**概率**加权（有向图按出度分），不是简单除以路径条数。
    - hitting time 有方向，一般 $H(a,e)\neq H(e,a)$。

### Commute Time（往返时间） { #s13 }

![L15 Slide 13](../assets/slides/L15/s013.jpg){ .slide loading=lazy }

例图：$H(e,a)=\frac83$，$\text{CT}(a,e)=\frac{16}{3}\approx 5.33$。2022 Final Q7(c) 有向图：$\text{CT}(a,e)=2.5+3=5.5$（两个方向分别算，不能直接 ×2）。

### Personalized PageRank（个性化 PageRank） { #s14 }

![L15 Slide 14](../assets/slides/L15/s014.jpg){ .slide loading=lazy }

!!! warning "易错点"
    hitting time、commute time **越小越相似**，personalized PageRank **越大越相似**。

### 方法三：节点嵌入距离 (Vertex Embedding Distance) { #s15 }

![L15 Slide 15](../assets/slides/L15/s015.jpg){ .slide loading=lazy }

常用欧氏距离 $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert$，越小越相似。2022 Final Q7(d)：$\mathbf{x}_a=(0.3,0.5)$，$\mathbf{x}_e=(0.9,0.1)$，$\sqrt{0.52}\approx 0.721110$（官方保留 6 位）。

## 图相似度 { #sec-1-graph-similarity }

### 实例二：图与图之间的相似度 { #s16 }
<span id="s17"></span>

![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 16–17 页原图（逐步展示）"
    ![L15 Slide 16](../assets/slides/L15/s016.jpg){ .slide loading=lazy }
    ![L15 Slide 17](../assets/slides/L15/s017.jpg){ .slide loading=lazy }

### 数据图 vs 查询图，方法一：最大公共子图 (MCS) { #s18 }

![L15 Slide 18](../assets/slides/L15/s018.jpg){ .slide loading=lazy }

### 方法二：图编辑距离 (GED)，例 1：GED = 0 { #s19 }

![L15 Slide 19](../assets/slides/L15/s019.jpg){ .slide loading=lazy }

**GED** = 把 Graph 1 变成 Graph 2 的**最少**编辑操作次数（node/edge insertion、deletion、relabeling，每次代价 1），越小越相似。

### GED 例 2：改一个关键词，GED = 1 { #s20 }

![L15 Slide 20](../assets/slides/L15/s020.jpg){ .slide loading=lazy }

把 e 的 k2 改成 k1（1 次 relabeling），且两图关键词多重集合不同，不能更少。

!!! warning "易错点"
    改标签算 **1** 次，不是"删节点和边再插回"的 8 次。

### 方法三：图嵌入距离 (Graph Embedding Distance) { #s21 }

![L15 Slide 21](../assets/slides/L15/s021.jpg){ .slide loading=lazy }

!!! warning "易错点：两个 GED 撞名"
    课件把 Graph **Edit** Distance 和 Graph **Embedding** Distance 都缩写成 “GED”，答题**写全称**。

## 图划分 { #sec-1-graph-partitioning }

### 图划分：按“边数”和/或“工作量”来切 { #s23 }

![L15 Slide 23](../assets/slides/L15/s023.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 | 类型 | 本章例子 |
|---|---|---|---|
| Shortest distance | 最短路径的边数 | 距离 | a–e：2 |
| Hitting time $H(a,e)$ | $\sum_{P}\Pr(P)\cdot\text{len}(P)$ | 距离，有方向 | 2.67，2022 有向图：2.5 和 3 |
| Commute time | $H(a,e)+H(e,a)$ | 距离，对称 | 5.33，2022：5.5 |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 | **相似度** | — |
| Vertex embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert$ | 距离 | 2022：0.721110 |
| MCS | 两图共有的最大（带标签同构）子图 | **相似度** | — |
| Graph edit distance | 最少编辑操作数（增删节点/边、改标签） | 距离 | 0，改 1 个关键词：1 |
| Graph embedding distance | 两个图嵌入向量的距离 | 距离 | — |
| Graph partitioning | 切边数（最少）和/或各分区工作量（均衡） | — | 切边 3，4 : 3 |
