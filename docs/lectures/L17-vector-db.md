# L17 · 向量数据库 (Vector Database)

## 向量数据库的应用背景 { #sec-1-applications }

### 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }
    ![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

数据转换成**高维向量 (high-dimensional vectors)** 存入**向量数据库 (Vector database)**，供 AI 系统 (e.g., LLMs) 使用：

1. **Retrieval**：推荐、信息检索、RAG（检索到的文档连同问题交给 LLM）；查询转成 query vector，找最近的向量。
2. **Training**：喂给 AI 模型完成任务（如 generation）。

**嵌入 (embedding)**：意思相近的对象向量也相近，所以"找相似" = "找最近邻向量"。

!!! tip "考点"
    "What is a vector database and why do we need it?"

    *A vector database stores a large number of high-dimensional vectors (embeddings) converted from raw data such as images, texts, audios and videos. It supports retrieval (e.g., recommendation, information retrieval, RAG) via similarity / nearest neighbor search, and supplies data for training AI models such as LLMs.*

---

### 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

- **Issue 1**：向量数据库里可能有**数千亿 (hundreds of billions)** 个向量；OpenAI 的 text-embedding-3-large 有 **1536 或 3072 维**。
- **Issue 2**：LLM 有**数千亿个参数 (parameters)**，也以**向量**表示。
- **Issue 3**：prompt 可含**数百万个 token**，每个 token 也是一个向量。
- **Summary**：维度大 → 单个向量大；个数多 → 数据库大。

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

**Challenge 1 (High Space Cost)**：放在**主存**非常贵；放在**磁盘**上 **IO 代价高** → 需要压缩（向量量化）。

!!! tip "考点"
    *Challenge 1 (high space cost): since both the dimensionality and the number of vectors are huge, the vector database is very large. Storing it in main memory is very expensive, while storing it on disk introduces high I/O cost.*

---

### 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L17 Slide 7](../assets/slides/L17/s007.jpg){ .slide loading=lazy }

**Challenge 2 (High Computation Cost)**：一次**最近邻搜索**涉及大量距离计算，每次距离计算又涉及**上千次浮点运算**。

- **最近邻搜索 (Nearest Neighbor Search)**：给定向量数据库和**查询向量 (query vector)**，找出库中与查询向量距离最小的向量。

!!! example "1 billion vectors × 1k dimensions × 4B = 4 TB"
    $$
    \underbrace{10^9}_{\text{向量个数}}\times\underbrace{10^3}_{\text{维度}}\times\underbrace{4\text{ B}}_{\text{每维 float}}=4\times10^{12}\text{ B}=4\text{ TB}
    $$

!!! tip "考点"
    - 数据库大小：$N\times D\times4$ bytes。
    - *Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
    - *Challenge 2 (high computation cost): a nearest neighbor search involves many distance computations, and each distance computation involves thousands of arithmetic operations on floats.*

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### 向量量化的定义 (Vector Quantization) { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

- **向量量化 (vector quantization)**：把原始向量变换成**量化向量 (quantized vector)**，使**总误差尽可能小**；通常量化向量更小。
- 例：1024 维（$1024\times4=4096$ B）→ 128 B（每维 1 bit）：

$$
\text{compression ratio}=\frac{\text{原始大小}}{\text{量化后大小}}=\frac{4096\text{ B}}{128\text{ B}}=32
$$

!!! tip "考点"
    *Vector quantization transforms a raw vector into another vector, called the quantized vector, such that the total error of the transformation is as small as possible. Usually the quantized vector has a smaller size than the raw vector.*

    compression ratio = original size / quantized size，**单位要一致**。

---

### 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

- **码本 (Codebook)**：从原始向量到量化向量的**映射**，即码字集合 $\{\mathbf{c}_0,\dots,\mathbf{c}_{K-1}\}$；量化时只存最近码字的**编号**（$\lceil\log_2K\rceil$ bits），码本全库共享一份。
- **空间–精度权衡**：量化向量越大（bits 越多），误差越小，空间越大。

码本设计：SQ = 均匀网格格点；PQ = 每段 k-means 质心；RaBitQ = 单位球面上（随机旋转的）超立方体顶点。

!!! tip "考点"
    *There is a trade-off between space and accuracy: if each quantized vector is larger (more bits), we need more space but obtain more accurate results.*

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### SQ 的码本：网格 (Grid) { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

SQ 的**码本 (Codebook)** 是一个**网格 (grid)**：**每一维被分成若干个区间 (intervals)**，每维独立量化。

- 例：二维 **4×4 网格**，每维取 0–3，共 16 个格点 → **每个向量 4 bits（每维 2 bits）**，如 $(2,2)$ 编码为 `10 10`。

**一般公式**：每维 $b$ bits，$D$ 维共 $bD$ bits，原来每维 32 bits：

$$
\text{SQ compression ratio}=\frac{32D}{bD}=\frac{32}{b}
$$

---

### SQ 的量化过程与 16 倍压缩 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

**Quantization**：找**最近的格点**，用其**整数坐标**作为 **code**（规则网格上即每维四舍五入）。

- 例：红叉 → $(2,2)$；绿叉 → $(0,1)$。
- **16x 压缩**：每维 32 bits → 2 bits，$32/2=16$。

!!! warning "易错点"
    - 压缩率是 **32 / 每维 bit 数**，不是"16 个格点所以 16 倍"：$8\times8$ 网格每维 3 bits，压缩率 $32/3\approx10.7$。
    - code 存的是格点的**整数坐标**，不是原始实数。

---

### SQ 下的距离计算：用整数近似 { #s13 }

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

- Distance(red cross, green cross) ≈ Distance((2, 2), (0, 1))：用量化向量间的距离近似原始距离。
- **Computation is faster**：码本向量都是**整数**，整数运算比浮点快。

!!! example "近似距离 vs 真实距离"
    $d\big((2,2),(0,1)\big)=\sqrt{5}\approx2.236$；原始向量（目测 $(2.2,2.3)$、$(0.3,1.3)$）$d=\sqrt{4.61}\approx2.147$；相对误差 $\approx4.14\%$。

两边都量化，即 [Idea 2](#s27) 的 **Option 1**。

!!! tip "考点"
    *In SQ, the distance between two raw vectors is approximated by the distance between their quantized (integer-valued) vectors; computation is faster because operations on integers are faster than operations on floats.*

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### PQ 的核心思想：利用数据分布 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

PQ 的**主要思想：利用数据分布 (data distribution) 优化向量量化**——SQ 网格均匀铺开，PQ 用 k-means 让码字落在数据聚集处。

---

### PQ 流程图：从原始向量到 PQ Code { #s16 }

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

**Original vector** → **Segments**（4 个子向量）→ **Clusters**（每段在自己的码本里找 closest centroid）→ **Quantized vector** → **PQ Code**：$(50,118,29,47)$，即各段最近质心的 **ID**。

!!! warning "易错点"
    - **每段有独立码本**：第 2、4 段都是"绿色"，编号却是 118 和 47。
    - **PQ code** = 质心 ID 序列；**quantized vector** = 各段质心拼成的重构向量。写 "PQ code = the IDs of the closest centroids"。

---

### PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }

- **Split**：把向量切成若干段（如每段 2 维），**每段分别量化**。
- **Codebook (for a segment)**：该段 **k-means** 得到的质心集合 → **code 长度 = $\log k$**（$k=4$ → 2 bits）。
- **Quantization (for a segment)**：找**最近质心**，用其 **ID** 作为 code（绿叉落在 Cluster 2，code = 2）。
- **32 倍压缩**：2 个 float（64 bits）→ 2 bits。

每段**单独**跑 k-means（[L03](L03-clustering.md#s7)）。

**一般公式**：$D$ 维切成 $M$ 段，每段 $k$ 个质心：

$$
\text{PQ code 长度}=M\log_2k\text{ bits},\qquad\text{compression ratio}=\frac{32D}{M\log_2k}
$$

码本全库共享，**算压缩率时不计入**。

!!! warning "易错点"
    - $\log k$ 以 2 为底：$k=2$ 时每段 **1 bit**。
    - **bytes 先换成 bits**：16 B = 128 bits，不是 16 / 2 = 8。
    - 每段有**自己**的 k-means 和码本。
    - 先声明簇编号约定：课件从 0 开始；HW3 规定"第一个坐标较小的质心为第一个簇"。
    - 题目没给初始质心时，写出自己选的初始质心并迭代到分组不变。

!!! tip "考点"
    *PQ splits a vector into several segments and performs quantization for each segment. The codebook of a segment is the set of centroids of the clusters produced by k-means clustering, so the code length per segment is $\log_2 k$ bits. For a vector segment, we find the closest centroid and use the ID of that centroid as the code.*

---

### PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

- **Distance estimation**：Distance(green cross, **any vector in Cluster 1**) ≈ Distance(green cross, **centroid of Cluster 1**)，只算一次、反复使用 → **Better efficiency!**
- **Trade-off**：**更多的段、更多的簇 → 更长的 code、更高的精度**。

绿叉 = 查询的某一段：对每段每个质心算一次距离得**距离表 (lookup table)**，每个数据向量按 code 查表相加（$M$ 次查表 + $M-1$ 次加法）。

$$
\hat{d}(\mathbf{q},\mathbf{o})=\sqrt{\sum_{m=1}^{M}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2},\qquad
\text{relative error}=\frac{\lvert\hat{d}-d\rvert}{d}\times100\%
$$

!!! warning "易错点"
    - **根号只开一次**：各段平方距离先相加再开根号。
    - **查询用原始值**，只把数据向量换成质心（[Idea 2](#s27) 的 **Option 2**，Ex.13 的做法）。
    - 相对误差的分母是**真实距离**；中间结果多保留几位，最后再四舍五入。

!!! tip "考点"
    *Distance estimation in PQ: the distance between the query (segment) and any vector in a cluster is approximated by the distance between the query (segment) and the centroid of that cluster. These distances are computed once and re-used for many vectors, giving better efficiency. Trade-off: more segments and more clusters lead to a longer code and higher accuracy.*

---

### ✍️ 练习 · 2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程 { #EX26-25Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.13 Q1（25 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 流程图：从原始向量到 PQ Code](#s16)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)；k-means 见 [L03 · K-means 算法流程 (Procedure for finding k-means)](L03-clustering.md#s7)

!!! question "题目"
    Consider the following eight 4-dimensional points.

    | Point | Original Vector |
    |---|---|
    | a | (3, 3, 3, 8) |
    | b | (2, 2, 9, 3) |
    | c | (1, 2, 10, 2) |
    | d | (3, 1, 2, 7) |
    | e | (8, 8, 4, 8) |
    | f | (7, 9, 2, 9) |
    | g | (8, 7, 9, 4) |
    | h | (9, 8, 8, 2) |

    Suppose that we want to perform the product quantization (PQ). We split each vector into 2 segments where each segment involves 2 dimensions only (segment 1 = (d1, d2), segment 2 = (d3, d4)). In the codebook generation, we use k-means where k = 2.

    (a) Consider the first segment. What is the coordinate of the centroid of each of the 2 clusters?

    (b) Consider the second segment. What is the coordinate of the centroid of each of the 2 clusters?

    (c) Write down the PQ code of each of these eight points.

    (d) Suppose that each coordinate value of the original vector occupies 4 bytes. What is the compression ratio of this PQ code?

    (e) Consider a query data point q with the original vector (5, 2, 7, 3).

    - (i) What is the original distance between q and a?
    - (ii) Under the product quantization, what is the estimated distance between q and a?
    - (iii) What is the relative error of the estimated distance between q and a?

??? success "分步解析与答案"
    **Step 0 · 切成两段**

    | Point | 段 1 (d1, d2) | 段 2 (d3, d4) |
    |---|---|---|
    | a | (3, 3) | (3, 8) |
    | b | (2, 2) | (9, 3) |
    | c | (1, 2) | (10, 2) |
    | d | (3, 1) | (2, 7) |
    | e | (8, 8) | (4, 8) |
    | f | (7, 9) | (2, 9) |
    | g | (8, 7) | (9, 4) |
    | h | (9, 8) | (8, 2) |

    **(a) 段 1 的 k-means（k = 2）**

    段 1 的点明显分成两团（a、b、c、d 在左下角 (1~3, 1~3)，e、f、g、h 在右上角 (7~9, 7~9)），直接分成两簇：

    - Cluster 0：{a, b, c, d}
    - Cluster 1：{e, f, g, h}

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+1+3}{4},\ \frac{3+2+2+1}{4}\right)=(2.25,\ 2)
    $$

    $$
    \text{centroid of cluster 1}=\left(\frac{8+7+8+9}{4},\ \frac{8+9+7+8}{4}\right)=(8,\ 8)
    $$

    用这两个质心再分配一次，分配不变、均值不变 → k-means 已收敛。

    **(b) 段 2 的 k-means（k = 2）**

    段 2 的散点图：a (3,8)、d (2,7)、e (4,8)、f (2,9) 在左上；b (9,3)、c (10,2)、g (9,4)、h (8,2) 在右下。

    - Cluster 0：{a, d, e, f}
    - Cluster 1：{b, c, g, h}

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+4+2}{4},\ \frac{8+7+8+9}{4}\right)=(2.75,\ 8)
    $$

    $$
    \text{centroid of cluster 1}=\left(\frac{9+10+9+8}{4},\ \frac{3+2+4+2}{4}\right)=(9,\ 2.75)
    $$

    （编号约定：第一个坐标较小的质心记为 cluster 0。）

    **(c) PQ code**：每个点写成（段 1 所属簇编号，段 2 所属簇编号）。

    | Point | PQ Code |
    |---|---|
    | a | (0, 0) |
    | b | (0, 1) |
    | c | (0, 1) |
    | d | (0, 0) |
    | e | (1, 0) |
    | f | (1, 0) |
    | g | (1, 1) |
    | h | (1, 1) |

    **(d) 压缩比**

    - total size of a vector = 4 bytes × 4 = 16 bytes = 16 × 8 bits = 128 bits
    - total size of a PQ code = 2 bits（2 段，每段 k = 2 个质心，需 $\log_2 2=1$ bit）
    - compression ratio = 128 / 2 = **64**

    codebook（4 个质心）所有点共享，不计入每个向量的压缩比。

    **(e)(i) 原始距离**

    $$
    \text{original distance}=\sqrt{(5-3)^2+(2-3)^2+(7-3)^2+(3-8)^2}=\sqrt{4+1+16+25}=\sqrt{46}=6.78233
    $$

    **(e)(ii) PQ 估计距离**

    a 的 PQ code 是 (0, 0)，用段 1 的 cluster 0 质心 (2.25, 2) 和段 2 的 cluster 0 质心 (2.75, 8) 代替 a；**q 保持原始坐标不量化**（[Idea 2：直接用原始查询向量计算距离](#s27) 的 Option 2）。

    Consider Segment 1：square of the distance between q and a (cluster 0)

    $$
    =(5-2.25)^2+(2-2)^2=7.5625
    $$

    Consider Segment 2：square of the distance between q and a (cluster 0)

    $$
    =(7-2.75)^2+(3-8)^2=18.0625+25=43.0625
    $$

    $$
    \text{estimated distance between q and a}=\sqrt{7.5625+43.0625}=\sqrt{50.625}=7.115125
    $$

    **(e)(iii) 相对误差**

    $$
    \text{relative error}=\frac{\lvert 7.115125-6.78233\rvert}{6.78233}=\frac{0.332795}{6.78233}=4.91\%
    $$

    **最终答案**：(a) (2.25, 2)、(8, 8)；(b) (2.75, 8)、(9, 2.75)；(c) 见表；(d) 64；(e) 6.78233、7.115125、4.91%。

    **考场标准答法（English）**：Split each vector into two 2-d segments and run k-means (k = 2) on each segment. Segment 1: cluster 0 = {a, b, c, d} with centroid (2.25, 2), cluster 1 = {e, f, g, h} with centroid (8, 8). Segment 2: cluster 0 = {a, d, e, f} with centroid (2.75, 8), cluster 1 = {b, c, g, h} with centroid (9, 2.75). The PQ code of a point is the pair of cluster IDs. Compression ratio = (4 × 4 × 8 bits)/(2 bits) = 64. The estimated distance replaces a by the centroids of its codes: $\sqrt{(5-2.25)^2+0^2+(7-2.75)^2+(3-8)^2}=7.115125$, so the relative error is |7.115125 − 6.78233|/6.78233 = 4.91%.

!!! warning "易错点"
    - 16 bytes = 128 bits，128 / 2 = 64，不是 16 / 2 = 8。
    - q 不量化，只把 a 换成质心（Option 2）。
    - 中间结果多保留几位（老师保留 6 位）。

### ✍️ 练习 · 2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计 { #HW26-3-Q5 }

<span class="src src-hw26">2026 HW3 Q5（20 Marks）</span> <span class="ans ans-site">无官方答案</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)；k-means 见 [L03 · K-means 算法流程 (Procedure for finding k-means)](L03-clustering.md#s7)–[K-means 的初始化 (Initialization of k-means)](L03-clustering.md#s9)

!!! question "题目（原文）"
    Q5 [20 Marks]

    Consider the following eight 4-dimenional points.

    | Point | Original Vector |
    |---|---|
    | a | (8, 16, 16, 16) |
    | b | (4, 18, 14, 18) |
    | c | (18, 8, 16, 14) |
    | d | (16, 4, 18, 16) |
    | e | (6, 16, 6, 6) |
    | f | (18, 6, 4, 4) |
    | g | (20, 4, 2, 4) |
    | h | (4, 14, 6, 2) |

    Suppose that we want to perform the product quantization (PQ). We split each vector into 2 segments where each segment involves 2 dimensions only. In the codebook generation, we plan to use k-means where k is set to 2. Suppose that, among the 2 clusters, the first cluster has the smallest first coordinate value of its centroid and the second cluster has the largest first coordinate value of its centroid. In this question, please express all fractional numbers up to 2 decimal places.

    (a) Consider the first segment. There are 2 clusters. What is the coordinate of the centroid of each of these 2 clusters? Please show your steps.

    (b) Consider the second segment. There are 2 clusters too. What is the coordinate of the centroid of each of these 2 clusters? Please show your steps.

    (c) Write down the PQ code of each of these eight points.

    (d) Suppose that each coordinate value of the original vector occupies 4 bytes. What is the compression ratio of this PQ code? Please show your steps.

    (e) Consider a query data point q with the original vector (14, 6, 10, 4).

    - (i) What is the original distance between q and e (before the product quantization)?
    - (ii) Under the product quantization, what is the estimated distance between q and e? Please show your steps.
    - (iii) What is the relative error of the estimated distance between q and e? Please show your steps.

??? success "分步解析与答案"
    **Step 0 · 切段**

    | Point | 段 1 (d1, d2) | 段 2 (d3, d4) |
    |---|---|---|
    | a | (8, 16) | (16, 16) |
    | b | (4, 18) | (14, 18) |
    | c | (18, 8) | (16, 14) |
    | d | (16, 4) | (18, 16) |
    | e | (6, 16) | (6, 6) |
    | f | (18, 6) | (4, 4) |
    | g | (20, 4) | (2, 4) |
    | h | (4, 14) | (6, 2) |

    题目没给初始质心，取两个数据点作初始质心（[L03 · K-means 的初始化 (Initialization of k-means)](L03-clustering.md#s9)），每轮写出分配与更新（表中为**距离的平方**）。

    **(a) 段 1**

    初始质心：$m_1=a^{(1)}=(8,16)$，$m_2=c^{(1)}=(18,8)$。

    *第 1 轮 · 分配*

    | 点 | 到 (8,16) | 到 (18,8) | 分给 |
    |---|---|---|---|
    | a (8,16) | 0 | 164 | 1 |
    | b (4,18) | 20 | 296 | 1 |
    | c (18,8) | 164 | 0 | 2 |
    | d (16,4) | 208 | 20 | 2 |
    | e (6,16) | 4 | 208 | 1 |
    | f (18,6) | 200 | 4 | 2 |
    | g (20,4) | 288 | 20 | 2 |
    | h (4,14) | 20 | 232 | 1 |

    *第 1 轮 · 更新*

    $$
    m_1=\left(\frac{8+4+6+4}{4},\ \frac{16+18+16+14}{4}\right)=(5.50,\ 16.00),\qquad
    m_2=\left(\frac{18+16+18+20}{4},\ \frac{8+4+6+4}{4}\right)=(18.00,\ 5.50)
    $$

    *第 2 轮 · 分配*

    | 点 | 到 (5.5,16) | 到 (18,5.5) | 分给 |
    |---|---|---|---|
    | a | 6.25 | 210.25 | 1 |
    | b | 6.25 | 352.25 | 1 |
    | c | 220.25 | 6.25 | 2 |
    | d | 254.25 | 6.25 | 2 |
    | e | 0.25 | 254.25 | 1 |
    | f | 256.25 | 0.25 | 2 |
    | g | 354.25 | 6.25 | 2 |
    | h | 6.25 | 268.25 | 1 |

    分配没有变化，均值不再改变，k-means 收敛。

    **段 1 答案**：第一个簇（第一个坐标较小）{a, b, e, h}，质心 **(5.50, 16.00)**；第二个簇 {c, d, f, g}，质心 **(18.00, 5.50)**。

    **(b) 段 2**

    初始质心：$m_1=e^{(2)}=(6,6)$，$m_2=a^{(2)}=(16,16)$。

    *第 1 轮 · 分配*

    | 点 | 到 (6,6) | 到 (16,16) | 分给 |
    |---|---|---|---|
    | a (16,16) | 200 | 0 | 2 |
    | b (14,18) | 208 | 8 | 2 |
    | c (16,14) | 164 | 4 | 2 |
    | d (18,16) | 244 | 4 | 2 |
    | e (6,6) | 0 | 200 | 1 |
    | f (4,4) | 8 | 288 | 1 |
    | g (2,4) | 20 | 340 | 1 |
    | h (6,2) | 16 | 296 | 1 |

    *第 1 轮 · 更新*

    $$
    m_1=\left(\frac{6+4+2+6}{4},\ \frac{6+4+4+2}{4}\right)=(4.50,\ 4.00),\qquad
    m_2=\left(\frac{16+14+16+18}{4},\ \frac{16+18+14+16}{4}\right)=(16.00,\ 16.00)
    $$

    *第 2 轮 · 分配*

    | 点 | 到 (4.5,4) | 到 (16,16) | 分给 |
    |---|---|---|---|
    | a | 276.25 | 0 | 2 |
    | b | 286.25 | 8 | 2 |
    | c | 232.25 | 4 | 2 |
    | d | 326.25 | 4 | 2 |
    | e | 6.25 | 200 | 1 |
    | f | 0.25 | 288 | 1 |
    | g | 6.25 | 340 | 1 |
    | h | 6.25 | 296 | 1 |

    分配不变，收敛。

    **段 2 答案**：第一个簇 {e, f, g, h}，质心 **(4.50, 4.00)**；第二个簇 {a, b, c, d}，质心 **(16.00, 16.00)**。

    **(c) PQ code**

    簇编号从 0 开始：第一个簇 = 0，第二个簇 = 1。

    | Point | 段 1 所属 | 段 2 所属 | PQ Code |
    |---|---|---|---|
    | a | 第一个簇 | 第二个簇 | (0, 1) |
    | b | 第一个簇 | 第二个簇 | (0, 1) |
    | c | 第二个簇 | 第二个簇 | (1, 1) |
    | d | 第二个簇 | 第二个簇 | (1, 1) |
    | e | 第一个簇 | 第一个簇 | (0, 0) |
    | f | 第二个簇 | 第一个簇 | (1, 0) |
    | g | 第二个簇 | 第一个簇 | (1, 0) |
    | h | 第一个簇 | 第一个簇 | (0, 0) |

    （若按题面把簇叫作 “cluster 1 / cluster 2”，则写成 a = (1, 2)、c = (2, 2)、e = (1, 1)、f = (2, 1) 等，内容等价。答题时说明所用编号即可。）

    **(d) 压缩比**

    - 原始向量：4 个坐标 × 4 bytes = 16 bytes = 16 × 8 = 128 bits
    - PQ code：2 段 × $\log_2 2$ = 2 × 1 = 2 bits
    - compression ratio = 128 / 2 = **64**

    **(e)(i) 原始距离**，q = (14, 6, 10, 4)，e = (6, 16, 6, 6)

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{64+100+16+4}=\sqrt{184}=13.564660\approx\mathbf{13.56}
    $$

    **(e)(ii) PQ 估计距离**

    e 的 PQ code 是 (0, 0)：段 1 用质心 (5.50, 16.00)，段 2 用质心 (4.50, 4.00)。q 保持原始坐标（Option 2）。

    Segment 1：square of the distance between q and e (first cluster)

    $$
    =(14-5.5)^2+(6-16)^2=72.25+100=172.25
    $$

    Segment 2：square of the distance between q and e (first cluster)

    $$
    =(10-4.5)^2+(4-4)^2=30.25+0=30.25
    $$

    $$
    \hat d(q,e)=\sqrt{172.25+30.25}=\sqrt{202.5}=14.230249\approx\mathbf{14.23}
    $$

    **(e)(iii) 相对误差**

    $$
    \text{relative error}=\frac{\lvert 14.230249-13.564660\rvert}{13.564660}=\frac{0.665589}{13.564660}=0.049068\approx\mathbf{4.91\%}
    $$

    **考场标准答法（English）**

    (a) Initial centroids (8, 16) and (18, 8). After assignment, cluster 1 = {a, b, e, h} and cluster 2 = {c, d, f, g}. The updated centroids are (5.50, 16.00) and (18.00, 5.50), and reassignment does not change the clusters, so k-means converges. (b) Initial centroids (6, 6) and (16, 16). Cluster 1 = {e, f, g, h} with centroid (4.50, 4.00) and cluster 2 = {a, b, c, d} with centroid (16.00, 16.00), which is stable. (c) a, b: (0, 1); c, d: (1, 1); e, h: (0, 0); f, g: (1, 0), using ID 0 for the first cluster and ID 1 for the second. (d) Each vector takes 4 × 4 bytes = 128 bits and each PQ code takes 2 × log₂2 = 2 bits, so the compression ratio is 64. (e)(i) $\sqrt{184}=13.56$. (ii)

    $$\sqrt{(14-5.5)^2+(6-16)^2+(10-4.5)^2+(4-4)^2}=\sqrt{202.5}=14.23.$$

    (iii) |14.23 − 13.56|/13.56 = 4.91% (computed with unrounded values).

!!! warning "易错点"
    - **"Please show your steps"**：写出初始质心、每轮分配与更新，说明"分配不变 → 收敛"。
    - **簇编号**：段 2 中 {e, f, g, h} 的质心 (4.50, 4.00) 第一个坐标更小，是第一个簇。
    - **压缩比**：128 bits / 2 bits = 64；不用 byte 算，不计 codebook。
    - **估计距离**：q 用原始坐标；若把 q 也量化（Option 1）会得 $\sqrt{266.5}\approx16.32$，与老师做法不一致。
    - **小数位**：用未四舍五入的距离算相对误差得 4.91%；用 14.23 和 13.56 直接算约 4.94%，必要时注明。

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### SQ vs PQ：空间–误差权衡表 { #s20 }

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

- **SQ**：**低压缩率**时有效，**高压缩率**时不好。
- **PQ**：**高压缩率**时比 SQ 好，**低压缩率**时比 SQ 差；**没有理论保证 (no theoretical guarantee)**：在 **MSong** 上按估计距离找最近邻，**召回率 (recall) 达不到 60%**。

| 压缩率 (Compression Rate) | SQ 误差 | PQ 误差 | 每行更好的 |
|---|---|---|---|
| 4x | **0.05% – 0.2%** | 0.2% – 0.5% | SQ |
| 8x | 1% – 10% | **1% – 2%** | PQ |
| 16x | 20% – 50% | **2% – 5%** | PQ |
| 32x | 100% | **5% – 10%** | PQ |

4x / 8x / 16x / 32x ↔ 每维 8 / 4 / 2 / 1 bits；32x 时 SQ 每维只剩 2 个取值，误差 100%。每列都是压缩率越高误差越大。

!!! tip "考点"
    - *SQ is effective for low compression rates but does not work well for high compression rates.*
    - *PQ is better than SQ for high compression rates but worse than SQ for low compression rates; PQ has no theoretical guarantee on the estimated distances (e.g., on the MSong dataset, nearest neighbor search based on the estimated distances cannot reach a recall of 60%).*
    - 能根据压缩率反推每维 bit 数：$b=32/\text{rate}$。

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }

- **Theoretical bounds on estimated distances**，在不同压缩率下都**渐近最优 (asymptotically optimal)**（补上 PQ 的 no theoretical guarantee）。
- **所有压缩率**下 space–error trade-off 都**优于 SQ 和 PQ**。
- **每维 1 bit → 32 倍压缩率**。

!!! tip "考点"
    *RaBitQ achieves theoretical error bounds on the estimated distances (asymptotically optimal) and performs better than SQ and PQ in the space–error trade-off across all compression rates. With 1 bit per dimension it achieves a 32x compression rate.*

---

### RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }

Two Key Ideas：**Quantization** + **Fast Computation**。**Quantization 的 Major Idea**：

1. **把所有原始向量归一化到单位球面上 (normalize all raw vectors to the unit sphere)**；
2. **取超立方体 (hypercube) 的顶点作为码本**，这些顶点**均匀地分布在单位超球面 (unit hypersphere) 上**；
3. **把每个向量乘以一个随机正交矩阵 (random orthogonal matrix) 来旋转**；
4. 码本中向量的**每一维只需 1 bit** 表示；
5. ⇒ **32 倍压缩**：每维 1 个 float → 每维 1 bit。

码本顶点 $\left(\pm\frac{1}{\sqrt{D}},\dots,\pm\frac{1}{\sqrt{D}}\right)$，共 $2^D$ 个（3 维：$(\pm0.577,\pm0.577,\pm0.577)$，8 个），由各维**符号**确定（1 = +，0 = −）。

- **找最近码字 = 取每维的符号**（最大化 $\langle o,\bar{x}\rangle$）；码本**不用存**（PQ 要存质心）。
- **归一化**：长度单独存一个数，码本只需覆盖球面。
- **随机旋转**：避免码本对齐坐标轴时的坏方向（如 $o=(1,0,\dots,0)$ 与最近顶点内积只有 $\frac{1}{\sqrt D}$），是证明误差界的关键；不改变距离和内积。

!!! example "手算演示：二维的 RaBitQ 量化"
    设中心 $c=(1,1)$，原始数据向量 $o_r=(4,5)$。

    1. **归一化**：$o_r-c=(3,4)$，$\lVert o_r-c\rVert=\sqrt{9+16}=5$，所以 $o=(3,4)/5=(0.6,0.8)$，在单位圆上。
    2. **（旋转略，假设 $P=I$）取符号**：两维都为正，bits = `11`。
    3. **量化向量**：$\bar{x}=\left(\frac{1}{\sqrt2},\frac{1}{\sqrt2}\right)\approx(0.7071,0.7071)$。
    4. **量化好坏**：$\langle o,\bar{x}\rangle=0.6\times0.7071+0.8\times0.7071=1.4\times0.7071\approx0.990$，非常接近 1。对应距离 $\lVert o-\bar{x}\rVert=\sqrt{2-2\times0.990}\approx0.142$。
    5. **存储**：2 bits，外加一个 float 存长度 5。

!!! tip "考点"
    *RaBitQ quantization: normalize all raw vectors onto the unit sphere; use the vertices of a hypercube, which are evenly spread on the unit hypersphere, as the codebook; rotate the vectors by multiplying each with a random orthogonal matrix. Each dimension of a codebook vector can be represented with 1 bit, giving 32x compression (1 float per dimension → 1 bit per dimension).*

!!! warning "易错点"
    - RaBitQ 码本**不是**聚类学出来的，与数据分布无关。
    - RaBitQ 的 32x 是每维 1 bit；PQ 例子的 32x 是 2 个 float → 2 bits，机制不同。

---

### 快速计算的两个 Idea { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

**RaBitQ (Fast Computation)**：

- **Idea 1 (Small-Error Information)**：利用估计误差小且有界；
- **Idea 2 (Direct Distance Computation from Query Vector)**：查询不量化，直接与量化后的数据向量算距离。

---

### Idea 1：小误差信息（测度集中现象） { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

- **Idea 1 (Small-Error Information)**：**“Concentration of measure” phenomenon（测度集中现象）** → **Error = $O(1/\sqrt{D})$**（$D$ 为维度）。
- **We make use of this small-error information to optimize the quantization process.**

随机旋转后，量化质量 $\langle\bar{x},o\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}\lvert o_i\rvert$ 集中在 $\sqrt{2/\pi}\approx0.798$ 附近，波动约 $0.603/\sqrt{D}$，所以 1 bit/维也够用。

!!! tip "考点"
    *Idea 1 (small-error information): due to the "concentration of measure" phenomenon in high-dimensional space, the error of the estimated distance is small, of order $O(1/\sqrt{D})$, and this small-error information is used to optimize the quantization process.*

---

### Idea 2：直接用原始查询向量计算距离 { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

**Idea 2 (Direct Distance Computation from Query Vector)**

- **Distance Computation**：数据向量 $o$、查询向量 $q$；**Quantization**：$o\to o'$，$q\to q'$。
- **Option 1**：计算 $d(o',q')$（两边都量化；如 SQ 例子）；
- **Option 2**：计算 $d(o',q)$（查询保持原样；如 PQ 例子）→ **Faster computation!**

Option 2 更快：省去量化查询；对 1-bit 码只需加法。RaBitQ 中 $\bar{x}_i=(2b_i-1)/\sqrt{D}$：

$$
\langle\bar{x},q\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}(2b_i-1)q_i=\frac{1}{\sqrt{D}}\left(2\sum_{i:\,b_i=1}q_i-\sum_{i=1}^{D}q_i\right)
$$

$\sum_iq_i$ 每个查询只算一次，每个数据向量只需把 bit 为 1 处的 $q_i$ 相加。

!!! example "手算演示：只用加法算内积（$D=4$）"
    $q=(0.5,-0.1,0.7,0.5)$；$o=(0.7,0.1,0.1,-0.7)$ 的 bits 为 `1110`，$\bar{x}=(0.5,0.5,0.5,-0.5)$。

    - **直接乘**：$\langle\bar{x},q\rangle=0.25-0.05+0.35-0.25=0.30$。
    - **只用加法**：bit 为 1 的位置是第 1、2、3 维，$\sum_{b_i=1}q_i=0.5-0.1+0.7=1.1$；$\sum_iq_i=1.6$。所以 $\langle\bar{x},q\rangle=\frac{2\times1.1-1.6}{2}=\frac{0.6}{2}=0.30$。✓

!!! tip "考点"
    - *Option 1 computes the distance between the quantized vectors $o'$ and $q'$; Option 2 computes the distance between $o'$ and the raw query vector $q$ directly, which gives faster computation (no need to quantize the query, and the computation with the binary code needs only additions).*
    - PQ 计算题的 "estimated distance" 按 **Option 2** 算。

---

### RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L17 Slide 29](../assets/slides/L17/s029.jpg){ .slide loading=lazy }

**RaBitQ 在所有压缩率下的 space–accuracy trade-off 都优于 SQ 和 PQ**（下划线 = SQ、PQ 中较好者）：

| 压缩率 | SQ | PQ | **RaBitQ** |
|---|---|---|---|
| 4x | <u>0.05% – 0.2%</u> | 0.2% – 0.5% | **0.02% – 0.04%** |
| 8x | 1% – 10% | <u>1% – 2%</u> | **0.2% – 0.5%** |
| 16x | 20% – 50% | <u>2% – 5%</u> | **1%** |
| 32x | 100% | <u>5% – 10%</u> | **2% – 3%** |

!!! warning "易错点"
    4x–16x 的 RaBitQ 是每维多 bit 的扩展版本；考试标准说法是 "RaBitQ = 1 bit per dimension = 32x"。

!!! tip "考点"
    *RaBitQ performs better than SQ and PQ for the space–accuracy trade-off across all compression rates (e.g., at 32x compression: SQ 100%, PQ 5%–10%, RaBitQ 2%–3% error).*

---

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 结论 | 例子 |
|---|---|---|
| 数据库大小 | $N\times D\times4$ bytes | $10^9\times10^3\times4\text{ B}=4$ TB |
| 压缩率 | 原始大小 / 量化后大小（单位统一） | 4096 B / 128 B = 32x |
| SQ 压缩率 | 每维 $b$ bits：$32/b$ | 2 bits/维 → 16x |
| PQ code 长度 / 压缩率 | $M\log_2k$ bits / $\dfrac{32D}{M\log_2k}$（码本不计） | 2 floats → 2 bits = 32x |
| PQ 估计距离（Option 2） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$ | 最后开一次根号 |
| 相对误差 | $\dfrac{\lvert\hat{d}-d\rvert}{d}$，分母为真实距离 | |
| RaBitQ | 顶点 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，量化 = 取符号；1 bit/维 → 32x；误差 $O(1/\sqrt{D})$ | 3 维 8 个顶点 |

**2. 三种量化方法对比**

| | SQ | PQ | RaBitQ |
|---|---|---|---|
| 码本 | 均匀网格的格点 | 每段 k-means 的质心 | 随机旋转的超立方体顶点 |
| 利用数据分布 | 否 | **是** | 否 |
| 存储的 code | 每维整数坐标 | 每段最近质心 ID | 每维符号位 |
| 每向量 bits | $bD$ | $M\log_2k$ | $D$ |
| 距离计算加速 | 整数运算 | 查表 + 加法 | 只用加法；直接用原始 query |
| 理论保证 | 课件未讨论 | **无** | **有**（渐近最优） |
| 擅长 | 低压缩率 | 高压缩率 | 所有压缩率 |

**3. PQ 计算题标准步骤（2026 HW3 Q5 / Ex.13 Q1 模板）**

```text
(a)(b) 对每一段分别做 k-means（k 由题给）：
       写出初始质心 → 计算各点到各质心的平方距离 → 分配 → 求均值更新质心
       → 重复直到分组不变；按题目约定给簇编号（如“第一个坐标较小的为第一个簇”）
(c)    每个点的 PQ code = (段1 的簇号, 段2 的簇号, ...)
(d)    原始大小 = 维数 × 4 bytes × 8 = ? bits；code = 段数 × log2(k) bits；
       压缩率 = 原始 bits / code bits（码本不计）
(e)(i)   原始距离：直接对两个原始向量算欧氏距离
(e)(ii)  估计距离：查询 q 保持原始坐标，数据点 o 每段换成其所属质心；
         各段平方距离相加，最后开一次根号
(e)(iii) 相对误差 = |估计 − 原始| / 原始 × 100%
```

**4. 关键英文定义**

- *Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
- *Vector quantization: transforming a raw vector into a quantized vector such that the total error is as small as possible; usually the quantized vector is smaller.*
- *Scalar quantization: each dimension is divided into intervals (a grid); a vector is mapped to the closest grid point, whose integer coordinates are the code.*
- *Product quantization: split a vector into segments; for each segment the codebook is the set of k-means centroids and the code is the ID of the closest centroid ($\log_2 k$ bits per segment).*
- *RaBitQ: normalize vectors onto the unit sphere and use the vertices of a randomly rotated hypercube as the codebook; 1 bit per dimension (32x), error bound $O(1/\sqrt{D})$.*

**5. 常见陷阱**

- bytes 先换成 bits（16 B = 128 bits）；$\log k$ 以 2 为底；压缩率不计码本。
- PQ 每段**各自**做 k-means，不同段的同号簇不是同一质心。
- 估计距离：查询用**原始**坐标，各段平方距离**先相加再开根号**；相对误差分母是真实距离。
- SQ 压缩率 = 32 / 每维 bits，与格点个数无直接关系。
- SQ 低压缩率好、PQ 高压缩率好（但无理论保证）、RaBitQ 全面更好（有理论误差界）。
