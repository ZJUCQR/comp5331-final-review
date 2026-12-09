# L17 · 向量数据库 (Vector Database)

!!! abstract "历年 Final 考到本章"
    [2025 Q2](../papers/final-2025.md#q2)

## 向量数据库的应用背景 { #sec-1-applications }

### 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }
    ![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

第 3 页提出问题：*How could the data be fed to the AI models?* 即原始数据（左边的圆柱）怎样交给 AI 系统（如 LLM）使用。第 4 页给出答案：数据先转换成**高维向量 (high-dimensional vectors)**，这些向量存在**向量数据库 (vector database)** 里，再提供给 AI 系统。用途有两类：

1. **Retrieval**：推荐 (recommendation)、信息检索 (information retrieval)、RAG 等。查询也转成一个查询向量 (query vector)，在库中找与它最近的向量。RAG 把检索到的文档连同问题一起交给 LLM。
2. **Training**：把向量喂给 AI 模型（如 LLM），完成某些任务（如 generation）。

这些向量就是数据的**嵌入 (embedding)**，意思相近的对象向量也相近，所以“找相似的数据”就变成“找最近的向量”。

---

### 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

本页在上一页的流程图上标出三个“大”问题：

- **Issue 1**：向量数据库里可能有**数千亿 (hundreds of billions)** 个向量。每个向量的维度也很高，如 OpenAI 的 text-embedding-3-large 有 **1536 或 3072 维**，将来很可能更多。
- **Issue 2**：LLM 很容易有**数千亿个参数 (parameters)**，这些参数也以**向量**表示。
- **Issue 3**：LLM 的输入 prompt 可以有**数百万个 token**。

顶部的 **Summary** 总结成两点：

1. 向量的维度可能很大，所以**单个向量很大**。
2. 向量的总数也可能很大，所以**整个向量数据库很大**。

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

由上面的 Summary 引出第一个挑战 **Challenge 1 (High Space Cost)**，即数据库太大，放在哪里都有代价：

- 存在**主存 (main memory)** 里：非常昂贵 (very expensive)。
- 存在**磁盘 (disk)** 上：读取时 **IO 代价高 (high IO cost)**。

所以需要把向量压缩变小，这就是后面的向量量化。

---

### 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L17 Slide 7](../assets/slides/L17/s007.jpg){ .slide loading=lazy }

第二个挑战 **Challenge 2 (High Computation Cost)**：一次**最近邻搜索**要做大量距离计算，而每次距离计算又涉及**上千次浮点运算 (thousands of arithmetic operations on floats)**。

- **距离计算 (distance computation)**：给定两个向量，计算它们之间的距离。
- **最近邻搜索 (nearest neighbor search)**：给定一个向量数据库（含大量向量）和一个**查询向量 (query vector)**，找出库中与查询向量距离最小的向量。

右下角的例子：10 亿个向量，每个 1k 维，每维是一个 4 字节的 float：

$$
\underbrace{10^9}_{\text{向量个数}}\times\underbrace{10^3}_{\text{维度}}\times\underbrace{4\text{ B}}_{\text{每维 float}}=4\times10^{12}\text{ B}=4\text{ TB}
$$

一般地，$N$ 个 $D$ 维向量的数据库大小为 $N\times D\times4$ bytes。

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### 向量量化的定义 (Vector Quantization) { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

- **向量量化 (vector quantization)**：把一个原始向量 (raw vector) 变换成另一个向量，称为**量化向量 (quantized vector)**，要求这个变换的**总误差尽可能小**。
- 通常量化向量比原始向量小，这样就缓解了空间问题。
- 图中例子：一个 1024 维的原始向量占 $1024\times4=4096$ bytes，量化后只占 128 bytes（即 1024 bits，每维 1 bit）。压缩率 (compression ratio) 为

$$
\text{compression ratio}=\frac{\text{原始大小}}{\text{量化后大小}}=\frac{4096\text{ B}}{128\text{ B}}=32
$$

---

### 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

本页在向量量化的方框里加上 **Codebook（码本）**：

- 码本是**从原始向量到量化向量的映射 (a mapping from the raw vector to the quantized vector)**。具体做法是准备一组代表向量（码字）$\lbrace\mathbf{c}_0,\dots,\mathbf{c}_{K-1}\rbrace$，每个原始向量用离它最近的码字代替，只需存这个码字的**编号**（$\lceil\log_2K\rceil$ bits）。
- 顶部红框是**空间与精度的权衡 (trade-off between space and accuracy)**：每个量化向量越大（bits 越多），需要的空间越多，结果也越准确。

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### SQ 的码本：网格 (Grid) { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

**标量量化 (Scalar Quantization, SQ)** 的码本是一个**网格 (grid)**：**每一维被分成若干个区间 (intervals)**，各维独立处理，网格上的格点就是码字。

- 图中例子：二维空间里的 **4×4 网格**，$D_1$、$D_2$ 每维取 0、1、2、3 四个值，共 16 个格点。每维 4 个取值需要 2 bits，所以**每个向量用 4 bits 表示（每维 2 bits）**，如 $(2,2)$ 编码为 `10 10`。

一般地，若每维用 $b$ bits，$D$ 维向量共 $bD$ bits，而原来每维是 32 bits 的 float：

$$
\text{SQ compression ratio}=\frac{32D}{bD}=\frac{32}{b}
$$

---

### SQ 的量化过程与 16 倍压缩 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

**SQ 的量化过程 (Quantization)**：

1. 给定一个实数向量。
2. 在码本中找**最近的格点 (closest vector in the codebook)**。规则网格上相当于每维取最近的整数。
3. 用这个格点的**整数坐标 (integer-valued coordinates)** 作为 code。

图中红叉是一个二维实数向量，最近的格点是 $(2,2)$，所以它的量化向量是 $(2,2)$。绿叉最近的格点是 $(0,1)$。

框注 **16x compression**：原来每维是 1 个 float（32 bits），量化后每维只要 2 bits，压缩率 $32/2=16$。

---

### SQ 下的距离计算：用整数近似 { #s13 }

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

**SQ 下的距离计算 (Distance Computation)**：

- 两个原始向量的距离用它们量化向量的距离来近似：Distance(red cross, green cross) ≈ Distance((2, 2), (0, 1)) $=\sqrt{(2-0)^2+(2-1)^2}=\sqrt5\approx2.236$。
- **Computation is faster**：码本中的向量都是**整数**，整数运算比浮点运算快。

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### PQ 的核心思想：利用数据分布 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

**乘积量化 (Product Quantization, PQ)** 的**主要思想是利用数据分布 (data distribution) 来优化向量量化**。SQ 的网格是均匀铺开的，与数据落在哪里无关。PQ 用 k-means 聚类得到码字，让码字落在数据真正聚集的地方。

---

### PQ 流程图：从原始向量到 PQ Code { #s16 }

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

PQ 的流程图从上到下：

1. **Original vector**：一个长的原始向量（黄色长条）。
2. **Segments**：切成 4 段子向量 (subvector)。
3. **Clusters**：每一段在**自己的**码本里找最近的质心 (closest centroid)。小图中黄点是这段子向量 (subvector)，其他彩色圆点是该段的质心 (centroids)，带黑圈的是离子向量最近的质心。
4. **Quantized vector**：每段用它最近的质心代替（颜色表示是哪个质心），拼起来就是量化向量。
5. **Reproduction Value (or PQ Code)**：只记录每段最近质心的 **ID**，这里是 $(50,118,29,47)$。

每段的码本是独立的，第 2 段和第 4 段都是“绿色”，ID 却分别是 118 和 47。**PQ code** 是质心 ID 的序列，**quantized vector** 是各段质心拼成的向量。

---

### PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }

- **Split**：把向量切成若干段（如每段 2 维），**每段分别量化**。
- **Codebook (for a segment)**：对所有向量的这一段做 **k-means 聚类**，得到的 $k$ 个**质心 (centroids)** 就是这一段的码本。$k$ 个质心的编号需要 **$\log k$** bits（以 2 为底），如 $k=4$ 时 code 长度为 **2 bits**。右图就是某一段的码本，4 个簇 Cluster 0–3，红点是各簇质心。
- **Quantization (for a segment)**：对一段子向量找最近的质心，用这个**质心的 ID** 作为 code。图中绿叉落在 Cluster 2，所以 code 为 2。
- **32x compression**：每段 2 个 float（64 bits）变成 2 bits，$64/2=32$。

一般地，$D$ 维向量切成 $M$ 段，每段 $k$ 个质心：

$$
\text{PQ code 长度}=M\log_2k\text{ bits},\qquad\text{compression ratio}=\frac{32D}{M\log_2k}
$$

码本全库共享一份，算压缩率时不计入。

---

### PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

- **Distance estimation**：绿叉在这里代表查询向量的一段。它到 Cluster 1 中**任意向量**的距离，都用它到 **Cluster 1 质心**的距离来近似。这个距离**只算一次，可以反复使用** (computed once and re-used multiple times)，所以 **Better efficiency!**
- **Trade-off**：**段数越多、簇数越多，code 越长，精度越高** (more segments and more clusters → longer code and higher accuracy)。

具体做法：对查询的每一段，先算它到该段每个质心的距离，得到一张距离表 (lookup table)。之后每个数据向量按自己的 code 查表相加即可（$M$ 次查表加 $M-1$ 次加法）。查询 $\mathbf{q}$ 保持原始坐标，数据向量 $\mathbf{o}$ 的每段换成它所属的质心，各段平方距离先相加，最后开一次根号：

$$
\hat{d}(\mathbf{q},\mathbf{o})=\sqrt{\sum_{m=1}^{M}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2},\qquad
\text{relative error}=\frac{\lvert\hat{d}-d\rvert}{d}\times100\%
$$

其中 $d$ 是原始向量间的真实距离，相对误差的分母用真实距离。

---

### ✍️ 练习 · 2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程 { #EX26-25Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.13 Q1（25 Nov）</span> <span class="ans ans-official">有官方解答</span>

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

    每段各自做 k-means（k = 2），编号约定：第一个坐标较小的质心记为 cluster 0。

    **(a)** 段 1 的点分成相距很远的两团：a、b、c、d 在左下角 (1~3, 1~3)，e、f、g、h 在右上角 (7~9, 7~9)。取这两团为两簇：

    Cluster 0 = {a, b, c, d}，Cluster 1 = {e, f, g, h}。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+1+3}{4},\ \frac{3+2+2+1}{4}\right)=(2.25,\ 2),\qquad
    \text{centroid of cluster 1}=\left(\frac{8+7+8+9}{4},\ \frac{8+9+7+8}{4}\right)=(8,\ 8)
    $$

    用这两个质心再分配一次（距离的平方）：

    | 点 | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | 到 (2.25, 2) | 1.5625 | 0.0625 | 1.5625 | 1.5625 | 69.0625 | 71.5625 | 58.0625 | 81.5625 |
    | 到 (8, 8) | 50 | 72 | 85 | 74 | 0 | 2 | 1 | 1 |
    | 分给 | 0 | 0 | 0 | 0 | 1 | 1 | 1 | 1 |

    分配不变、均值不变 → k-means 已收敛。

    **(b)** 段 2：a (3,8)、d (2,7)、e (4,8)、f (2,9) 在左上，b (9,3)、c (10,2)、g (9,4)、h (8,2) 在右下。

    Cluster 0 = {a, d, e, f}，Cluster 1 = {b, c, g, h}。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+4+2}{4},\ \frac{8+7+8+9}{4}\right)=(2.75,\ 8),\qquad
    \text{centroid of cluster 1}=\left(\frac{9+10+9+8}{4},\ \frac{3+2+4+2}{4}\right)=(9,\ 2.75)
    $$

    再分配检验（距离的平方）：

    | 点 | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | 到 (2.75, 8) | 0.0625 | 64.0625 | 88.5625 | 1.5625 | 1.5625 | 1.5625 | 55.0625 | 63.5625 |
    | 到 (9, 2.75) | 63.5625 | 0.0625 | 1.5625 | 67.0625 | 52.5625 | 88.0625 | 1.5625 | 1.5625 |
    | 分给 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 1 |

    分配不变，收敛。

    **(c)** 每个点的 PQ code =（段 1 所属簇编号，段 2 所属簇编号），由 (a)(b) 的分组读出。官方答案：

    | Point | 段 1 所属 | 段 2 所属 | PQ Code |
    |---|---|---|---|
    | a | Cluster 0 | Cluster 1 | (0, 1) |
    | b | Cluster 0 | Cluster 1 | (0, 1) |
    | c | Cluster 1 | Cluster 1 | (1, 1) |
    | d | Cluster 1 | Cluster 1 | (1, 1) |
    | e | Cluster 0 | Cluster 0 | (0, 0) |
    | f | Cluster 1 | Cluster 0 | (1, 0) |
    | g | Cluster 1 | Cluster 0 | (1, 0) |
    | h | Cluster 0 | Cluster 0 | (0, 0) |

    **(d)**

    - total size of a vector = 4 bytes × 4 = 16 bytes = 16 × 8 bits = 128 bits
    - total size of a PQ code = 2 bits（2 段，每段 k = 2 个质心，需 $\log_2 2=1$ bit）
    - compression ratio = 128 / 2 = **64**

    codebook（4 个质心）所有点共享，不计入每个向量的压缩比。

    **(e)(i)** original distance $=\sqrt{(5-3)^2+(2-3)^2+(7-3)^2+(3-8)^2}=\sqrt{4+1+16+25}=\sqrt{46}=6.78233$

    **(e)(ii)** a 的 PQ code 是 (0, 0)，用段 1 的 cluster 0 质心 (2.25, 2) 和段 2 的 cluster 0 质心 (2.75, 8) 代替 a。q 保持原始坐标，不量化。每段算距离的平方，相加后开根号：

    - Segment 1：$(5-2.25)^2+(2-2)^2=7.5625$
    - Segment 2：$(7-2.75)^2+(3-8)^2=18.0625+25=43.0625$
    - estimated distance between q and a $=\sqrt{7.5625+43.0625}=\sqrt{50.625}=7.115125$

    **(e)(iii)** relative error $=\dfrac{\lvert 7.115125-6.78233\rvert}{6.78233}=\dfrac{0.332795}{6.78233}=4.91\%$

### ✍️ 练习 · 2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计 { #HW26-3-Q5 }

<span class="src src-hw26">2026 HW3 Q5（20 Marks）</span> <span class="ans ans-official">有官方解答</span>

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

    官方只给出最终分簇和质心，簇编号为 Cluster 0（质心第一个坐标较小）和 Cluster 1。下面的 k-means 过程是推导：题目没给初始质心，每段取两个相距较远的数据点作初始质心，每轮写出分配（表中为**距离的平方**，分给较近的质心）与更新（簇内取平均），直到分配不变。

    **(a)** 段 1 初始质心 $m_1=a^{(1)}=(8,16)$、$m_2=c^{(1)}=(18,8)$。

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

    *第 1 轮 · 更新*：簇 1 = {a, b, e, h}，簇 2 = {c, d, f, g}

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

    第 2 轮分配不变，收敛。$m_1$ 的第一个坐标较小，是第一个簇：{a, b, e, h}，质心 **(5.50, 16.00)**。第二个簇 {c, d, f, g}，质心 **(18.00, 5.50)**。

    官方答案：

    > Segment 1: Cluster 0 = {a, b, e, h}, Cluster 1 = {c, d, f, g}
    >
    > - Cluster 0: Coordinate of Centroid = ((8+4+6+4)/4, (16+18+16+14)/4) = **(5.5, 16)**
    > - Cluster 1: Coordinate of Centroid = ((18+16+18+20)/4, (8+4+6+4)/4) = **(18, 5.5)**

    **(b)** 段 2 初始质心 $m_1=e^{(2)}=(6,6)$、$m_2=a^{(2)}=(16,16)$。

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

    *第 1 轮 · 更新*：簇 1 = {e, f, g, h}，簇 2 = {a, b, c, d}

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

    第 2 轮分配不变，收敛。$m_1$ 的第一个坐标较小，是第一个簇：{e, f, g, h}，质心 **(4.50, 4.00)**。第二个簇 {a, b, c, d}，质心 **(16.00, 16.00)**。

    官方答案：

    > Segment 2: Cluster 0 = {e, f, g, h}, Cluster 1 = {a, b, c, d}
    >
    > - Cluster 0: Coordinate of Centroid = ((6+4+2+6)/4, (6+4+4+2)/4) = **(4.5, 4)**
    > - Cluster 1: Coordinate of Centroid = ((16+14+16+18)/4, (16+18+14+16)/4) = **(16, 16)**

    **(c)** 每个点的 PQ code =（段 1 所属簇编号，段 2 所属簇编号）。由 (a)(b) 的分组：

    | Point | 段 1 所属 | 段 2 所属 |
    |---|---|---|
    | a | 第一个簇 | 第二个簇 |
    | b | 第一个簇 | 第二个簇 |
    | c | 第二个簇 | 第二个簇 |
    | d | 第二个簇 | 第二个簇 |
    | e | 第一个簇 | 第一个簇 |
    | f | 第二个簇 | 第一个簇 |
    | g | 第二个簇 | 第一个簇 |
    | h | 第一个簇 | 第一个簇 |

    a, b = (0, 1)，c, d = (1, 1)，e, h = (0, 0)，f, g = (1, 0)（ID 0 = 第一个簇）

    **(d)** 官方答案：

    - Total size of a vector = 4 bytes × 4 = 16 bytes = 16 × 8 bits = 128 bits
    - Total size of a PQ code = 2 bits（2 段，每段 k = 2 个簇只需 $\log_2 2=1$ bit）
    - Compression ratio = 128 / 2 = **64**

    codebook 所有点共享，不计入。

    **(e)(i) 原始距离**（官方：13.56），q = (14, 6, 10, 4)，e = (6, 16, 6, 6)

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{64+100+16+4}=\sqrt{184}=13.564660\approx\mathbf{13.56}
    $$

    **(e)(ii) PQ 估计距离**（官方：Segment 1 为 172.25，Segment 2 为 30.25，估计距离 $\sqrt{172.25+30.25}=14.23$）：e 的 PQ code 是 (0, 0)，段 1 用质心 (5.50, 16.00)，段 2 用质心 (4.50, 4.00)。q 保持原始坐标，不量化。

    - Segment 1：$(14-5.5)^2+(6-16)^2=72.25+100=172.25$
    - Segment 2：$(10-4.5)^2+(4-4)^2=30.25+0=30.25$

    $$
    \hat d(q,e)=\sqrt{(14-5.5)^2+(6-16)^2+(10-4.5)^2+(4-4)^2}=\sqrt{172.25+30.25}=\sqrt{202.5}=14.230249\approx\mathbf{14.23}
    $$

    **(e)(iii) 相对误差**（官方：|14.23 − 13.56| / 13.56 = 4.91%）= |估计距离 − 原始距离| / 原始距离，下面用未四舍五入的距离计算：

    $$
    \text{relative error}=\frac{\lvert 14.230249-13.564660\rvert}{13.564660}=\frac{0.665589}{13.564660}=0.049068\approx\mathbf{4.91\%}
    $$

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### SQ vs PQ：空间–误差权衡表 { #s20 }

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

- **SQ**：在**低压缩率**时有效 (effective for low compression rates)，在**高压缩率**时效果不好。
- **PQ**：**高压缩率**时比 SQ 好，**低压缩率**时比 SQ 差。PQ **没有理论保证 (no theoretical guarantee)**，例如在 **MSong** 数据集上，按估计距离找最近邻，**召回率 (recall) 达不到 60%**。

下表是两者的**空间–误差权衡 (space-error trade-offs)**，误差指估计距离的误差，加粗的是每行较好的方法：

| 压缩率 (Compression Rate) | SQ 误差 | PQ 误差 | 每行更好的 |
|---|---|---|---|
| 4x | **0.05% – 0.2%** | 0.2% – 0.5% | SQ |
| 8x | 1% – 10% | **1% – 2%** | PQ |
| 16x | 20% – 50% | **2% – 5%** | PQ |
| 32x | 100% | **5% – 10%** | PQ |

对 SQ 来说，4x / 8x / 16x / 32x 分别对应每维 8 / 4 / 2 / 1 bits。32x 时每维只剩 2 个取值，误差达到 100%。两列都是压缩率越高误差越大。

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }

**RaBitQ** 是近年的量化方法：

- 对估计距离给出**理论误差界 (theoretical bounds on estimated distances)**，并且在不同压缩率下都是**渐近最优 (asymptotically optimal)** 的。这补上了 PQ 没有理论保证的缺点。
- 在**所有压缩率**下，空间–误差权衡都**优于 SQ 和 PQ**。
- 标准的 RaBitQ **每维 1 bit**，即 **32 倍压缩率**。

---

### RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }

RaBitQ 分**量化 (quantization)** 和**快速计算 (fast computation)** 两部分，本页讲量化的 **Major Idea**：

1. **把所有原始向量归一化到单位球面上 (normalize all raw vectors to the unit sphere)**。左图中原始向量 $o_r$、$q_r$ 先减去中心 $c$，再除以长度，落到以 $c$ 为圆心的单位圆上，得到 $o$、$q$。长度单独存一个数，码本只需覆盖球面。
2. **取超立方体 (hypercube) 的顶点作为码本**，这些顶点**均匀地分布在单位超球面 (unit hypersphere) 上**。右图是 3 维情形，立方体的 8 个顶点都在球面上。$D$ 维时码本顶点为 $\left(\pm\frac{1}{\sqrt{D}},\dots,\pm\frac{1}{\sqrt{D}}\right)$，共 $2^D$ 个（3 维时为 $(\pm0.577,\pm0.577,\pm0.577)$）。
3. **把每个向量乘以一个随机正交矩阵 (random orthogonal matrix) 来旋转**，即右图中的骰子。随机旋转不改变距离和内积，作用是避免码本恰好与坐标轴对齐时出现很差的方向（如 $o=(1,0,\dots,0)$ 与最近顶点的内积只有 $\frac{1}{\sqrt D}$），它也是证明误差界的关键。

- 码本中向量的**每一维只需 1 bit** 表示：顶点每维只有正负两种取值（1 表示 +，0 表示 −）。找最近的码字就是取向量每一维的**符号**，码本也不用存储（PQ 要存质心）。
- 因此 **32x Compression**：每维 1 个 float（32 bits）变成每维 1 bit。

---

### 快速计算的两个 Idea { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

**RaBitQ (Fast Computation)** 靠两个 idea 加快计算，后两页分别展开：

- **Idea 1 (Small-Error Information)**：利用估计误差很小且有界这一信息。
- **Idea 2 (Direct Distance Computation from Query Vector)**：查询向量不量化，直接与量化后的数据向量算距离。

---

### Idea 1：小误差信息（测度集中现象） { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

- **Idea 1 (Small-Error Information)** 依据高维空间中的 **“Concentration of measure” phenomenon（测度集中现象）**：维度越高，随机量越集中在均值附近。
- 由此 RaBitQ 估计距离的误差为 **Error = $O(1/\sqrt{D})$**，$D$ 为维度，维度越高误差越小。
- 框注：*We make use of this small-error information to optimize the quantization process.* 即利用这个“误差很小”的信息来优化量化过程。

随机旋转后，量化质量 $\langle\bar{x},o\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}\lvert o_i\rvert$（$\bar{x}$ 为 $o$ 的量化向量）集中在 $\sqrt{2/\pi}\approx0.798$ 附近，波动只有 $O(1/\sqrt{D})$ 量级，所以每维 1 bit 也够用。

---

### Idea 2：直接用原始查询向量计算距离 { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

**Idea 2 (Direct Distance Computation from Query Vector)**：

- **Distance Computation**：给定数据向量 $o$ 和查询向量 $q$，要算它们的距离。
- **Quantization**：$o$ 量化为 $o'$，$q$ 量化为 $q'$。
- **Possible Approaches**：
    - **Option 1**：计算 $o'$ 与 $q'$ 的距离（两边都量化，前面 SQ 的例子就是这样）。
    - **Option 2**：计算 $o'$ 与原始 $q$ 的距离（查询保持原样，前面 PQ 的距离估计就是这样）→ **Faster computation!**

Option 2 更快，因为省去了量化查询这一步，而且与 1-bit 码做运算只需要加法。RaBitQ 中量化向量第 $i$ 维为 $\bar{x}_i=(2b_i-1)/\sqrt{D}$（$b_i$ 是该维的 bit），所以

$$
\langle\bar{x},q\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}(2b_i-1)q_i=\frac{1}{\sqrt{D}}\left(2\sum_{i:\,b_i=1}q_i-\sum_{i=1}^{D}q_i\right)
$$

$\sum_iq_i$ 每个查询只算一次，之后每个数据向量只需把 bit 为 1 的那些维的 $q_i$ 相加。

---

### RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L17 Slide 29](../assets/slides/L17/s029.jpg){ .slide loading=lazy }

结论：**RaBitQ 在所有压缩率下的空间–精度权衡都优于 SQ 和 PQ** (across all compression rates)。表中在 SQ、PQ 两列里，下划线标出每行较好的那个，RaBitQ 一列（加粗）在每一行都更小：

| 压缩率 | SQ | PQ | **RaBitQ** |
|---|---|---|---|
| 4x | <u>0.05% – 0.2%</u> | 0.2% – 0.5% | **0.02% – 0.04%** |
| 8x | 1% – 10% | <u>1% – 2%</u> | **0.2% – 0.5%** |
| 16x | 20% – 50% | <u>2% – 5%</u> | **1%** |
| 32x | 100% | <u>5% – 10%</u> | **2% – 3%** |

表中 4x–16x 对应每维多于 1 bit 的 RaBitQ 版本，每维 1 bit 的标准 RaBitQ 对应 32x 一行。

---

## 本章知识点速查 { #summary }

| 内容 | 公式 / 结论 |
|---|---|
| 数据库大小 | $N\times D\times4$ bytes |
| SQ 压缩率 | $32/b$（每维 $b$ bits） |
| PQ code / 压缩率 | $M\log_2k$ bits，$\dfrac{32D}{M\log_2k}$（码本不计） |
| PQ 估计距离（Option 2） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$，相对误差 $\lvert\hat{d}-d\rvert/d$ |
| RaBitQ | 顶点 $(\pm\frac{1}{\sqrt D},\dots)$，取符号，1 bit/维 → 32x，误差 $O(1/\sqrt{D})$ |

```text
PQ 计算题：每段 k-means（初始质心 → 平方距离 → 分配 → 更新，直到分组不变）
           code = (段1 簇号, 段2 簇号, ...)
```
