# L17 · 向量数据库 (Vector Database)

## 向量数据库的应用背景 { #sec-1-applications }

### 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }
    ![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What is a vector database and why do we need it?"

    *A vector database stores a large number of high-dimensional vectors (embeddings) converted from raw data such as images, texts, audios and videos. It supports retrieval (e.g., recommendation, information retrieval, RAG) via similarity / nearest neighbor search, and supplies data for training AI models such as LLMs.*

---

### 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Challenge 1 (high space cost): since both the dimensionality and the number of vectors are huge, the vector database is very large. Storing it in main memory is very expensive, while storing it on disk introduces high I/O cost.*

---

### 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L17 Slide 7](../assets/slides/L17/s007.jpg){ .slide loading=lazy }

!!! tip "考点"
    - 数据库大小：$N\times D\times4$ bytes。
    - *Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
    - *Challenge 2 (high computation cost): a nearest neighbor search involves many distance computations, and each distance computation involves thousands of arithmetic operations on floats.*

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### 向量量化的定义 (Vector Quantization) { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

compression ratio = original size / quantized size（单位一致），如 4096 B / 128 B = 32。

!!! tip "考点"
    *Vector quantization transforms a raw vector into another vector, called the quantized vector, such that the total error of the transformation is as small as possible. Usually the quantized vector has a smaller size than the raw vector.*

---

### 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

**Codebook**：原始向量 → 量化向量的映射；只存最近码字的编号（$\lceil\log_2K\rceil$ bits），码本全库共享。

!!! tip "考点"
    *There is a trade-off between space and accuracy: if each quantized vector is larger (more bits), we need more space but obtain more accurate results.*

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### SQ 的码本：网格 (Grid) { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

每维 $b$ bits：

$$
\text{SQ compression ratio}=\frac{32D}{bD}=\frac{32}{b}
$$

---

### SQ 的量化过程与 16 倍压缩 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

code = 最近格点的**整数坐标**。

!!! warning "易错点"
    压缩率是 **32 / 每维 bit 数**，不是格点个数（$8\times8$ 网格 → $32/3\approx10.7$）。

---

### SQ 下的距离计算：用整数近似 { #s13 }

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

两边都量化，即 [Idea 2](#s27) 的 **Option 1**。

!!! tip "考点"
    *In SQ, the distance between two raw vectors is approximated by the distance between their quantized (integer-valued) vectors; computation is faster because operations on integers are faster than operations on floats.*

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### PQ 的核心思想：利用数据分布 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

SQ 网格均匀铺开，PQ 用 k-means 让码字落在数据聚集处。

---

### PQ 流程图：从原始向量到 PQ Code { #s16 }

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - **每段有独立码本**：第 2、4 段都是"绿色"，编号却是 118 和 47。
    - **PQ code** = 质心 ID 序列；**quantized vector** = 各段质心拼成的向量。

---

### PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }

$D$ 维切成 $M$ 段，每段单独 k-means（[L03](L03-clustering.md#s7)）得 $k$ 个质心：

$$
\text{PQ code 长度}=M\log_2k\text{ bits},\qquad\text{compression ratio}=\frac{32D}{M\log_2k}
$$

码本全库共享，**算压缩率时不计入**。

!!! warning "易错点"
    - **bytes 先换成 bits**：16 B = 128 bits，不是 16 / 2 = 8；$k=2$ 时每段 1 bit。
    - 先声明簇编号约定：课件从 0 开始；HW3 规定"第一个坐标较小的质心为第一个簇"。

!!! tip "考点"
    *PQ splits a vector into several segments and performs quantization for each segment. The codebook of a segment is the set of centroids of the clusters produced by k-means clustering, so the code length per segment is $\log_2 k$ bits. For a vector segment, we find the closest centroid and use the ID of that centroid as the code.*

---

### PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

对每段每个质心算一次距离得 lookup table，每个数据向量按 code 查表相加。

$$
\hat{d}(\mathbf{q},\mathbf{o})=\sqrt{\sum_{m=1}^{M}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2},\qquad
\text{relative error}=\frac{\lvert\hat{d}-d\rvert}{d}\times100\%
$$

!!! warning "易错点"
    - 各段平方距离先相加再开一次根号；相对误差分母是**真实距离**。
    - **查询用原始值**，只把数据向量换成质心（[Idea 2](#s27) 的 **Option 2**，Ex.13 的做法）。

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
    **(a) 段 1**：Cluster 0 = {a, b, c, d}，Cluster 1 = {e, f, g, h}（散点图明显两团）。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+1+3}{4},\ \frac{3+2+2+1}{4}\right)=(2.25,\ 2)
    $$

    $$
    \text{centroid of cluster 1}=\left(\frac{8+7+8+9}{4},\ \frac{8+9+7+8}{4}\right)=(8,\ 8)
    $$

    **(b) 段 2**：Cluster 0 = {a, d, e, f}，Cluster 1 = {b, c, g, h}。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+4+2}{4},\ \frac{8+7+8+9}{4}\right)=(2.75,\ 8)
    $$

    $$
    \text{centroid of cluster 1}=\left(\frac{9+10+9+8}{4},\ \frac{3+2+4+2}{4}\right)=(9,\ 2.75)
    $$

    （编号约定：第一个坐标较小的质心记为 cluster 0。）

    **(c) PQ code**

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

    **(e)(i) 原始距离**

    $$
    \text{original distance}=\sqrt{(5-3)^2+(2-3)^2+(7-3)^2+(3-8)^2}=\sqrt{4+1+16+25}=\sqrt{46}=6.78233
    $$

    **(e)(ii) PQ 估计距离**

    a 的 code (0, 0) → 质心 (2.25, 2)、(2.75, 8)；q 不量化（Option 2）。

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

    **考场标准答法（English）**：Split each vector into two 2-d segments and run k-means (k = 2) on each segment. Segment 1: cluster 0 = {a, b, c, d} with centroid (2.25, 2), cluster 1 = {e, f, g, h} with centroid (8, 8). Segment 2: cluster 0 = {a, d, e, f} with centroid (2.75, 8), cluster 1 = {b, c, g, h} with centroid (9, 2.75). The PQ code of a point is the pair of cluster IDs. Compression ratio = (4 × 4 × 8 bits)/(2 bits) = 64. The estimated distance replaces a by the centroids of its codes: $\sqrt{(5-2.25)^2+0^2+(7-2.75)^2+(3-8)^2}=7.115125$, so the relative error is |7.115125 − 6.78233|/6.78233 = 4.91%.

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
    题目没给初始质心，取两个数据点作初始质心（[L03](L03-clustering.md#s9)）；表中为**距离的平方**。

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

    分配不变，收敛。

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

    第一个簇 = 0，第二个簇 = 1：a, b = (0, 1)；c, d = (1, 1)；e, h = (0, 0)；f, g = (1, 0)。（按 “cluster 1 / 2” 编号亦可，需说明。）

    **(d) 压缩比**

    - 原始向量：4 个坐标 × 4 bytes = 16 bytes = 16 × 8 = 128 bits
    - PQ code：2 段 × $\log_2 2$ = 2 × 1 = 2 bits
    - compression ratio = 128 / 2 = **64**

    **(e)(i) 原始距离**，q = (14, 6, 10, 4)，e = (6, 16, 6, 6)

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{64+100+16+4}=\sqrt{184}=13.564660\approx\mathbf{13.56}
    $$

    **(e)(ii) PQ 估计距离**

    e 的 code (0, 0) → 质心 (5.50, 16.00)、(4.50, 4.00)；q 不量化（Option 2）。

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
    - 段 2 中 {e, f, g, h} 的质心 (4.50, 4.00) 第一个坐标更小，是第一个簇。
    - 若把 q 也量化（Option 1）会得 $\sqrt{266.5}\approx16.32$，与老师做法不一致。
    - 用未四舍五入的距离得 4.91%；用 14.23、13.56 直接算约 4.94%。

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### SQ vs PQ：空间–误差权衡表 { #s20 }

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

!!! tip "考点"
    - *SQ is effective for low compression rates but does not work well for high compression rates.*
    - *PQ is better than SQ for high compression rates but worse than SQ for low compression rates; PQ has no theoretical guarantee on the estimated distances (e.g., on the MSong dataset, nearest neighbor search based on the estimated distances cannot reach a recall of 60%).*
    - 能根据压缩率反推每维 bit 数：$b=32/\text{rate}$。

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }

!!! tip "考点"
    *RaBitQ achieves theoretical error bounds on the estimated distances (asymptotically optimal) and performs better than SQ and PQ in the space–error trade-off across all compression rates. With 1 bit per dimension it achieves a 32x compression rate.*

---

### RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }

码本顶点 $\left(\pm\frac{1}{\sqrt{D}},\dots,\pm\frac{1}{\sqrt{D}}\right)$，共 $2^D$ 个；量化 = 取每维符号，码本不用存。

!!! tip "考点"
    *RaBitQ quantization: normalize all raw vectors onto the unit sphere; use the vertices of a hypercube, which are evenly spread on the unit hypersphere, as the codebook; rotate the vectors by multiplying each with a random orthogonal matrix. Each dimension of a codebook vector can be represented with 1 bit, giving 32x compression (1 float per dimension → 1 bit per dimension).*

!!! warning "易错点"
    RaBitQ 码本与数据分布无关；其 32x 是每维 1 bit，PQ 例子的 32x 是 2 个 float → 2 bits。

---

### 快速计算的两个 Idea { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

---

### Idea 1：小误差信息（测度集中现象） { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Idea 1 (small-error information): due to the "concentration of measure" phenomenon in high-dimensional space, the error of the estimated distance is small, of order $O(1/\sqrt{D})$, and this small-error information is used to optimize the quantization process.*

---

### Idea 2：直接用原始查询向量计算距离 { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

!!! tip "考点"
    - *Option 1 computes the distance between the quantized vectors $o'$ and $q'$; Option 2 computes the distance between $o'$ and the raw query vector $q$ directly, which gives faster computation (no need to quantize the query, and the computation with the binary code needs only additions).*
    - PQ 计算题的 "estimated distance" 按 **Option 2** 算；SQ 例子是 Option 1。

---

### RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L17 Slide 29](../assets/slides/L17/s029.jpg){ .slide loading=lazy }

下划线 = SQ、PQ 中较好者；4x/8x/16x/32x ↔ 每维 8/4/2/1 bits。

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

| 内容 | 公式 / 结论 |
|---|---|
| 数据库大小 | $N\times D\times4$ bytes |
| SQ 压缩率 | $32/b$（每维 $b$ bits） |
| PQ code / 压缩率 | $M\log_2k$ bits；$\dfrac{32D}{M\log_2k}$（码本不计） |
| PQ 估计距离（Option 2） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$；相对误差 $\lvert\hat{d}-d\rvert/d$ |
| RaBitQ | 顶点 $(\pm\frac{1}{\sqrt D},\dots)$，取符号；1 bit/维 → 32x；误差 $O(1/\sqrt{D})$ |

| | SQ | PQ | RaBitQ |
|---|---|---|---|
| 码本 | 均匀网格 | 每段 k-means 质心 | 随机旋转的超立方体顶点 |
| code | 每维整数坐标 | 每段最近质心 ID | 每维符号位 |
| 理论保证 | — | **无** | **有**（渐近最优） |
| 擅长 | 低压缩率 | 高压缩率 | 所有压缩率 |

```text
PQ 计算题：(a)(b) 每段 k-means：初始质心 → 平方距离 → 分配 → 更新，直到分组不变；按约定编号
           (c) code = (段1 簇号, 段2 簇号, ...)
           (d) 维数 × 4 bytes × 8 bits ÷ (段数 × log2 k bits)
           (e) 原始距离；估计距离（q 原始、o 换质心，各段平方和后开根）；相对误差
```
