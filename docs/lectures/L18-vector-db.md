# L18 · 向量数据库 (Vector Database)

## 本章导学 { #intro }

**这一章解决什么问题？** AI 应用（LLM 问答、推荐、RAG）先把图片、文本、音频、代码等数据转换成**高维向量 (high-dimensional vector)** 存进**向量数据库 (vector database)**，核心操作是**最近邻搜索 (nearest neighbor search)**。向量维度高、数量多（10 亿个 1000 维向量 = 4 TB），带来**空间代价高 (high space cost)** 和**计算代价高 (high computation cost)**。解法是**向量量化 (vector quantization)**：把每个向量压成很短的 **code**，既省空间，又能直接用 code 快速**估算**距离。

- **SQ**：每维独立切成区间，码本是均匀网格；2 bits/维 → 16x；用整数坐标算距离。
- **PQ**：切段，每段 k-means，code = 质心 ID（每段 $\log_2 k$ bits）；2 floats → 2 bits = 32x；每段距离“算一次、反复用”。
- **SQ vs PQ**：SQ 适合低压缩率，PQ 适合高压缩率；PQ 没有理论保证。
- **RaBitQ**：归一化到单位球面 + 超立方体顶点作码本 + 随机正交矩阵旋转；1 bit/维 → 32x；误差 $O(1/\sqrt{D})$；直接用原始 query 算距离；所有压缩率下都优于 SQ / PQ。

!!! tip "考试重要度：高（PQ 手算几乎必考）"
    2026 新增内容，2019 / 2020 / 2022 Final 未考。**2026 HW3 Q5（20 分）** 与 **Ex.13 Q1** 是同一模板：8 个 4 维点切成 2 段，每段 k-means（$k=2$）求质心 → 写 PQ code → 压缩率 → query 的原始距离、PQ 估计距离、相对误差。简答可能考 SQ / PQ / RaBitQ 的思想与优缺点、space–accuracy trade-off、Option 2 为什么更快。

---

## 向量数据库的应用背景 { #sec-1-applications }

### 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }
    ![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

数据先被转换成**高维向量 (high-dimensional vectors)**（如 `[0.3, 0.2, …, 0.7]`），存放在**向量数据库 (Vector database)**，AI 系统 (e.g., LLMs) 用它做两类事：

1. **Retrieval（检索）**：推荐 (Recommendation)、信息检索 (Information Retrieval)、RAG 等。查询先转成查询向量 (query vector)，在库里找最近的若干向量；**RAG (Retrieval-Augmented Generation)** 把检索到的文档连同问题一起交给 LLM 作答。
2. **Training（训练）**：喂给 AI 模型（如 LLM）完成某些任务（如生成 generation）。

**嵌入 (embedding)**：模型把对象（一句话、一张图）映射成 $D$ 维向量，**意思相近的对象，向量也相近**。所以“找相似的东西” = “找距离最近的向量”，这是向量数据库的核心操作。

!!! tip "考点"
    简答题可能问“What is a vector database and why do we need it?”。标准答法：

    *A vector database stores a large number of high-dimensional vectors (embeddings) converted from raw data such as images, texts, audios and videos. It supports retrieval (e.g., recommendation, information retrieval, RAG) via similarity / nearest neighbor search, and supplies data for training AI models such as LLMs.*

---

### 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

- **Issue 1**：向量数据库里可能有**数千亿 (hundreds of billions)** 个向量；OpenAI 的 text-embedding-3-large 有 **1536 或 3072 维**。
- **Issue 2**：LLM 有**数千亿个参数 (parameters)**，也以**向量**表示。
- **Issue 3**：prompt 可含**数百万个 token**，每个 token 也是一个向量。
- **Summary**：向量**维度大** → 单个向量大；向量**个数多** → 整个向量数据库大。

!!! note "前置知识：bit、byte、float32"
    1 byte = 8 bits；一个 float (float32) = **32 bits = 4 bytes**，本章默认**每维 4 B**。1 KB = $10^3$ B，1 MB = $10^6$ B，1 GB = $10^9$ B，1 TB = $10^{12}$ B，1 PB = $10^{15}$ B（课件按十进制）。$n$ 个 bit 能表示 $2^n$ 种取值。

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

**Challenge 1 (High Space Cost)**：向量数据库放在**主存 (main memory)** 里**非常贵**；放在**磁盘 (disks)** 上则 **IO 代价很高 (high IO cost)**。出路是把每个向量**压缩得更小**（向量量化的动机）。

!!! tip "考点"
    *Challenge 1 (high space cost): since both the dimensionality and the number of vectors are huge, the vector database is very large. Storing it in main memory is very expensive, while storing it on disk introduces high I/O cost.*

---

### 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

**Challenge 2 (High Computation Cost)**：一次**最近邻搜索 (nearest neighbor search)** 涉及**大量距离计算**，**每一次**距离计算又涉及**上千次浮点 (floats) 算术运算**。

- **距离计算 (Distance computation)**：给定两个向量，计算它们之间的距离。
- **最近邻搜索 (Nearest Neighbor Search)**：给定一个向量数据库（包含很多向量）和一个**查询向量 (query vector)**，找出库中**与查询向量距离最小**的那个向量。

!!! example "1 billion vectors × 1k dimensions × 4B = 4 TB"
    $$
    \underbrace{10^9}_{\text{向量个数}}\times\underbrace{10^3}_{\text{维度}}\times\underbrace{4\text{ B}}_{\text{每维 float}}=4\times10^{12}\text{ B}=4\text{ TB}
    $$

!!! note "欧氏距离 (Euclidean distance)"
    $$
    d(\mathbf{o},\mathbf{q})=\lVert\mathbf{o}-\mathbf{q}\rVert=\sqrt{\sum_{i=1}^{D}(o_i-q_i)^2}
    $$

    只比较远近时可以不开根号：平方距离小的那个，距离也小。

量化后数据变小、读得快，并可用**整数运算**（SQ）、**查表**（PQ）或**位运算/只做加法**（RaBitQ）代替昂贵的浮点运算。

!!! tip "考点"
    - 会算数据库大小：$N\times D\times4$ bytes。
    - 英文定义：*Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
    - *Challenge 2 (high computation cost): a nearest neighbor search involves many distance computations, and each distance computation involves thousands of arithmetic operations on floats.*

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### 向量量化的定义 (Vector Quantization) { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

- **向量量化 (vector quantization)**：把一个（原始）向量变换成**量化向量 (quantized vector)**，并让变换的**总误差 (total error) 尽可能小**；通常量化向量**占用空间更小**。
- 例：**1024 维**向量（$1024\times4=4096$ B）→ **128 B** 的量化向量：

$$
\text{compression ratio}=\frac{\text{原始大小}}{\text{量化后大小}}=\frac{4096\text{ B}}{128\text{ B}}=32
$$

即 **32x**；128 B = 1024 bits，正好**每维 1 bit**（RaBitQ 的设定，[RaBitQ 简介 (Recent Advance of Quantization)](#s21)）。

!!! tip "考点"
    *Vector quantization transforms a raw vector into another vector, called the quantized vector, such that the total error of the transformation is as small as possible. Usually the quantized vector has a smaller size than the raw vector.*

    计算题会问 compression ratio = original size / quantized size。**分子分母单位要一致**（都换成 bits 或都换成 bytes）。

---

### 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L18 Slide 9](../assets/slides/L18/s009.jpg){ .slide loading=lazy }

- **码本 (Codebook)**：从原始向量到量化向量的**映射 (mapping)**，即有限个代表向量（**码字 codeword**）$\{\mathbf{c}_0,\mathbf{c}_1,\dots,\mathbf{c}_{K-1}\}$。量化时找最接近的码字 $\mathbf{c}_j$，只存**编号 $j$**（code，$\lceil\log_2K\rceil$ bits）；码本全库共享，只存一份。
- **空间–精度权衡 (trade-off between space and accuracy)**：每个量化向量越大（bits 越多，$K=2^{\text{bits}}$），码字越密、误差越小，但空间越大。

三种方法的区别就是**码本怎么设计**：

| 方法 | 码本长什么样 |
|---|---|
| SQ（[SQ 的码本：网格 (Grid)](#s11)） | 均匀网格上的格点 |
| PQ（[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)） | 每一段 k-means 聚类得到的质心 |
| RaBitQ（[RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转](#s23)） | 单位球面上超立方体的顶点（再随机旋转） |

!!! tip "考点"
    *There is a trade-off between space and accuracy: if each quantized vector is larger (more bits), we need more space but obtain more accurate results.* 这句话在 PQ（[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)：更多段、更多簇 → 更长的 code、更高精度）和比较表（[SQ vs PQ：空间–误差权衡表](#s20)）里会反复出现。

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### SQ 的码本：网格 (Grid) { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

SQ 的**码本 (Codebook)** 是一个**网格 (grid)**。

- **每一维被分成若干个区间 (intervals)**；
- 例如二维空间中的 **4×4 网格**：横轴 $D_1$、纵轴 $D_2$ 各取 0、1、2、3 四个值，共 $4\times4=16$ 个格点，就是码本；
- 因此**每个向量可以用 4 bits 表示（每维 2 bits）**。

- 要区分 $K$ 种值需要 $\lceil\log_2K\rceil$ 个 bit（本章 $\log$ 都以 2 为底）。每维 4 个取值 → $\log_24=2$ bits/维（0→`00`、1→`01`、2→`10`、3→`11`）；二维共 4 bits，正好区分 $2^4=16$ 个格点，如 $(2,2)$ 编码为 `10 10`。
- **为什么叫“标量”量化**：每一维（标量 scalar）**单独、独立地**量化，码本是各维取值的网格组合。

**一般公式**：每维 $b$ bits（$2^b$ 个取值），$D$ 维共 $bD$ bits，原来每维 32 bits：

$$
\text{SQ compression ratio}=\frac{32D}{bD}=\frac{32}{b}
$$

---

### SQ 的量化过程与 16 倍压缩 { #s12 }

![L18 Slide 12](../assets/slides/L18/s012.jpg){ .slide loading=lazy }

**Quantization（量化）**：给定一个向量 → 在码本里找**最近的格点** → 用该格点的**整数坐标**作为 **code**。

- 例：**红叉**在格点 $(2,2)$ 附近 → 量化为 $(2,2)$；**绿叉**在 $(0,1)$ 附近 → 量化为 $(0,1)$。
- **捷径**：规则网格上“找最近格点” = **每一维各自四舍五入**（平方距离各维独立），如红叉目测约 $(2.2,2.3)$ → $(2,2)$，二进制 `1010`。
- **16x 压缩**：每维 1 个 float（32 bits）→ 2 bits，$32/2=16$（整个二维向量 $64/4=16$）。
- 误差：格距为 1 时每维误差最多 0.5，二维最多 $\sqrt{0.5^2+0.5^2}\approx0.707$。

!!! warning "易错点"
    - 压缩率是 **32 / 每维 bit 数**，不是“16 个格点所以 16 倍”。这里恰好两者都是 16，换一个例子就不同了：例如 $8\times8$ 网格是每维 3 bits，压缩率为 $32/3\approx10.7$ 倍。
    - code 存的是**格点的整数坐标**（编号），不是原始实数。

---

### SQ 下的距离计算：用整数近似 { #s13 }

![L18 Slide 13](../assets/slides/L18/s013.jpg){ .slide loading=lazy }

**Distance Computation（距离计算）**

- Distance(<span style="color:red">red cross</span>, <span style="color:green">green cross</span>) ≈ Distance(<span style="color:red">(2, 2)</span>, <span style="color:green">(0, 1)</span>)，即用两个量化向量之间的距离近似两个原始向量之间的距离；
- **计算更快 (Computation is faster)**：码本里的向量都是**整数值**，而**整数运算比浮点运算快**。

!!! example "近似距离 vs 真实距离"
    $$
    d\big((2,2),(0,1)\big)=\sqrt{(2-0)^2+(2-1)^2}=\sqrt{4+1}=\sqrt{5}\approx2.236
    $$

    原始向量（目测红叉 $(2.2,2.3)$、绿叉 $(0.3,1.3)$）：

    $$
    d=\sqrt{(2.2-0.3)^2+(2.3-1.3)^2}=\sqrt{3.61+1.00}=\sqrt{4.61}\approx2.147
    $$

    **相对误差** $=\dfrac{\lvert2.236-2.147\rvert}{2.147}\approx4.14\%$。

两边都被量化（红叉、绿叉都换成格点），对应 [Idea 2：直接用原始查询向量计算距离](#s27) 的 **Option 1**。

!!! tip "考点"
    *In SQ, the distance between two raw vectors is approximated by the distance between their quantized (integer-valued) vectors; computation is faster because operations on integers are faster than operations on floats.*

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### PQ 的核心思想：利用数据分布 { #s15 }

![L18 Slide 15](../assets/slides/L18/s015.jpg){ .slide loading=lazy }

PQ 的**主要思想是利用数据分布 (data distribution) 来优化向量量化**。

**为什么 SQ 不够好**：SQ 网格**均匀铺开**，不管数据集中在哪里——没有数据的格点浪费编码，数据密集处格点又不够密。PQ 用 **k-means 聚类**让码字（质心）**长在数据聚集的地方**。

!!! example "同样 2 bits：均匀网格 vs k-means（1 维示意）"
    设某一维的 6 个数据值为 $\{0.10,0.12,0.14,0.86,0.88,0.90\}$，取值范围 $[0,1]$，都用 2 bits（4 个码字）：

    - **SQ**：0.10、0.12、0.14 都落到 0，0.86、0.88、0.90 都落到 1。误差分别是 0.10、0.12、0.14、0.14、0.12、0.10，平均 $0.72/6=0.12$。码字 $1/3$ 和 $2/3$ 从来没被用过。
    - **k-means（$k=4$）**：一个稳定的聚类结果是 $\{0.10\}$、$\{0.12,0.14\}$、$\{0.86,0.88\}$、$\{0.90\}$，质心为 0.10、0.13、0.87、0.90。误差分别是 0、0.01、0.01、0.01、0.01、0，平均 $0.04/6\approx0.0067$。

    同样 2 bits，误差小了约 18 倍。

---

### PQ 流程图：从原始向量到 PQ Code { #s16 }

![L18 Slide 16](../assets/slides/L18/s016.jpg){ .slide loading=lazy }

流程：**Original vector** → **Segments**（等分成 4 段，每段是一个**子向量 subvector**）→ **Clusters**（每段在**自己的码本**里找 **closest centroid**）→ **Quantized vector**（各段换成最近质心）→ **Reproduction Value (or PQ Code)**：**50、118、29、47**。

这 4 个数是**每一段里最近质心的编号 (ID)**，原始向量最终只存成 $(50,118,29,47)$。

!!! warning "易错点"
    - 第 2 段和第 4 段都是“绿色”，但编号分别是 118 和 47。**每一段有自己独立的码本**，颜色只是示意“被分到了某个簇”，不同段的“绿色”不是同一个质心。
    - 术语：**PQ code** 是编号序列 $(50,118,29,47)$；**quantized vector** 是各段质心拼起来的重构向量 (reconstruction)。考试写 “PQ code = the IDs of the closest centroids” 最稳妥。

---

### PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L18 Slide 17](../assets/slides/L18/s017.jpg){ .slide loading=lazy }

- **Split（切分）**：把一个向量切成若干段（例如**每段 2 维**），对**每一段分别做量化**。
- **Codebook（for a segment）**：对这一段做 **k-means 聚类**得到的各簇**质心 (centroids)** 的集合 → **code 长度 = $\log k$**（$k=4$ → **2 bits**）。
- **Quantization（for a segment）**：找**最近的质心**，用**质心的 ID** 作为 code（图中<span style="color:green">绿叉</span>落在 Cluster 2，code 是 <span style="color:green">2</span>）。
- **32 倍压缩**：2 个 float → 2 bits。

!!! note "前置知识：k-means 聚类"
    k-means 把数据分成 $k$ 个簇，过程如下（详见 [L04 · K-means 算法流程 (Procedure for finding k-means)](L04-clustering.md#s7)、[K-means 的初始化 (Initialization of k-means)](L04-clustering.md#s9)）：

    1. 初始化 $k$ 个均值（质心），常用做法是随机挑 $k$ 个数据点；
    2. **分配**：每个点分到离它最近的质心所在的簇；
    3. **更新**：每个质心换成本簇所有点的平均值；
    4. 重复 2–3，直到质心不再变化。

    结果依赖初始化。PQ 里每一段都**单独**跑一次 k-means，得到这一段的 $k$ 个质心。

- 32x：一段 2 维 = $2\times32=64$ bits → 2 bits，$64/2=32$。SQ 每维 2 bits 只有 16x；若 SQ 也只给这 2 维共 2 bits（$2\times2$ 网格），码字固定在网格角上，而 PQ 的 4 个码字在数据聚集处，**同样空间 PQ 误差小得多**。

**一般公式**：$D$ 维向量切成 $M$ 段（每段 $D/M$ 维），每段 $k$ 个质心：

$$
\text{PQ code 长度}=M\log_2k\text{ bits},\qquad\text{compression ratio}=\frac{32D}{M\log_2k}
$$

码本（$M\times k$ 个质心，共 $k\times D$ 个 float）全库共享、只存一份，**算压缩率时不计入**（HW3、Ex.13 的解答也不计入）。

!!! warning "易错点"
    - $\log k$ 以 **2** 为底，$k=2$ 时每段只要 **1 bit**，不是 1 byte。
    - 算压缩率时 **bytes 要先换成 bits**：16 B = 128 bits。常见错误是直接写 16 / 2 = 8。
    - 每段有**自己**的 k-means 和码本，不能把两段放在一起聚类。
    - 簇编号的约定要写清楚：课件从 0 开始（Cluster 0–3）；HW3 规定“第一个坐标较小的质心为第一个簇”。答题时先声明约定。
    - k-means 的初始化题目若没给，要写出自己选的初始质心，并迭代到分组不再变化。

!!! tip "考点"
    *PQ splits a vector into several segments and performs quantization for each segment. The codebook of a segment is the set of centroids of the clusters produced by k-means clustering, so the code length per segment is $\log_2 k$ bits. For a vector segment, we find the closest centroid and use the ID of that centroid as the code.*

---

### PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L18 Slide 18](../assets/slides/L18/s018.jpg){ .slide loading=lazy }

- **Distance estimation（距离估计）**：Distance(<span style="color:green">green</span> cross, **any vector in Cluster 1**) ≈ Distance(<span style="color:green">green</span> cross, **centroid of Cluster 1**)。这个距离**只算一次、可以反复使用** → **Better efficiency!**
- **Trade-off（权衡）**：**更多的段、更多的簇 → 更长的 code、更高的精度**。

绿叉 = 查询向量的某一段。对每段的每个质心各算一次距离，得到一张**距离表 (lookup table)**；之后每个数据向量按它的 code **查表再相加**。

!!! note "平方距离按段相加；相对误差"
    把 $D$ 维向量切成 $M$ 段，$\mathbf{q}=(\mathbf{q}^{(1)},\dots,\mathbf{q}^{(M)})$，$\mathbf{o}$ 同样切分。欧氏距离的平方是所有维度差的平方和，可以按段分组：

    $$
    \lVert\mathbf{q}-\mathbf{o}\rVert^2=\sum_{m=1}^{M}\lVert\mathbf{q}^{(m)}-\mathbf{o}^{(m)}\rVert^2
    $$

    所以 PQ 的**估计距离**是：每段用“查询子向量到该点所属质心的平方距离”代替，相加后**最后开一次根号**：

    $$
    \hat{d}(\mathbf{q},\mathbf{o})=\sqrt{\sum_{m=1}^{M}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}
    $$

    **相对误差 (relative error)**，分母是**真实（原始）距离**：

    $$
    \text{relative error}=\frac{\lvert\hat{d}-d\rvert}{d}\times100\%
    $$

**效率**：建表约 $k\times D$ 次运算，每个查询只做一次；之后每个数据向量只需 $M$ 次查表 + $M-1$ 次加法（精确计算约 $3D$ 次浮点运算）。

**Trade-off**：段更多（$M$ 大）或簇更多（$k$ 大）→ 质心更贴近数据、误差更小，但 code 长度 $M\log_2k$ 变长（$k$ 大时 k-means 训练和建表也更慢）。

!!! warning "易错点"
    - **根号只开一次**：先把各段平方距离相加，再开根号。不要每段各开根号再相加。
    - **查询向量用原始值**，只有数据向量被换成质心（[Idea 2：直接用原始查询向量计算距离](#s27) 的 **Option 2**，Ex.13 课堂解答的做法）；若把 $\mathbf{q}$ 也量化（Option 1），答案会不同。
    - 相对误差的**分母是原始（真实）距离**。
    - 题目要求保留 2 位小数时，中间结果尽量保留更多位，最后再四舍五入。

!!! tip "考点"
    *Distance estimation in PQ: the distance between the query (segment) and any vector in a cluster is approximated by the distance between the query (segment) and the centroid of that cluster. These distances are computed once and re-used for many vectors, giving better efficiency. Trade-off: more segments and more clusters lead to a longer code and higher accuracy.*

---

### ✍️ 练习 · 2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程 { #EX26-25Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.13 Q1（25 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 流程图：从原始向量到 PQ Code](#s16)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)；k-means 见 [L04 · K-means 算法流程 (Procedure for finding k-means)](L04-clustering.md#s7)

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
    - 压缩比要先把 byte 换成 bit：16 bytes = 128 bits，128 / 2 = 64。不要算成 16 / 2 = 8。
    - q 不量化，只把数据点 a 换成它所属簇的质心（Option 2）。
    - 中间结果多保留几位（老师保留到 6 位小数），最后再四舍五入，否则百分比会偏。

### ✍️ 练习 · 2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计 { #HW26-3-Q5 }

<span class="src src-hw26">2026 HW3 Q5（20 Marks）</span> <span class="ans ans-site">无官方答案</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)；k-means 见 [L04 · K-means 算法流程 (Procedure for finding k-means)](L04-clustering.md#s7)–[K-means 的初始化 (Initialization of k-means)](L04-clustering.md#s9)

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

    题目没给初始质心，取两个数据点作初始质心（[L04 · K-means 的初始化 (Initialization of k-means)](L04-clustering.md#s9)），每轮写出分配与更新（表中为**距离的平方**）。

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

    (a) Initial centroids (8, 16) and (18, 8). After assignment, cluster 1 = {a, b, e, h} and cluster 2 = {c, d, f, g}. The updated centroids are (5.50, 16.00) and (18.00, 5.50), and reassignment does not change the clusters, so k-means converges. (b) Initial centroids (6, 6) and (16, 16). Cluster 1 = {e, f, g, h} with centroid (4.50, 4.00) and cluster 2 = {a, b, c, d} with centroid (16.00, 16.00), which is stable. (c) a, b: (0, 1); c, d: (1, 1); e, h: (0, 0); f, g: (1, 0), using ID 0 for the first cluster and ID 1 for the second. (d) Each vector takes 4 × 4 bytes = 128 bits and each PQ code takes 2 × log₂2 = 2 bits, so the compression ratio is 64. (e)(i) $\sqrt{184}=13.56$. (ii) $\sqrt{(14-5.5)^2+(6-16)^2+(10-4.5)^2+(4-4)^2}=\sqrt{202.5}=14.23$. (iii) |14.23 − 13.56|/13.56 = 4.91% (computed with unrounded values).

!!! warning "易错点"
    - **“Please show your steps”**：要写出初始质心、每一轮的分配和质心更新，并说明“分配不再变化 → 收敛”。只写最终质心会被扣分。
    - **簇的编号**：题目规定第一个坐标较小的质心是第一个簇。段 2 中 {e, f, g, h} 的质心 (4.50, 4.00) 第一个坐标更小，所以它是第一个簇，不要按点的字母顺序编号。
    - **压缩比**：先换算成 bit，128 bits / 2 bits = 64。常见错误是用 byte 算（16 / 2 = 8），或者把 codebook 的大小也算进去。
    - **估计距离**：各段平方和相加后再开一次根号；q 用原始坐标，只把 e 换成质心。若把 q 也量化（Option 1），会得到 $\sqrt{266.5}\approx16.32$，与老师示范的做法不一致。
    - **小数位**：题目要求保留 2 位小数。相对误差建议用未四舍五入的距离计算（老师在 Ex.13 中也保留了 6 位）：得 4.91%。若用 14.23 和 13.56 直接算会得到约 4.94%，必要时注明计算方式。

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### SQ vs PQ：空间–误差权衡表 { #s20 }

![L18 Slide 20](../assets/slides/L18/s020.jpg){ .slide loading=lazy }

- **Scalar Quantization (SQ)**：在**低压缩率**时有效；在**高压缩率**时效果不好。
- **Product Quantization (PQ)**：在**高压缩率**时比 SQ 好；在**低压缩率**时比 SQ 差；**没有理论保证 (no theoretical guarantee)**。例如在 **MSong** 数据集上，基于估计距离找最近邻，**召回率达不到 60%**。
- 表格 “**Space-error trade-offs**”，每格是误差（粗体表示该行较好的方法）：

| 压缩率 (Compression Rate) | SQ 误差 | PQ 误差 | 每行更好的 |
|---|---|---|---|
| 4x | **0.05% – 0.2%** | 0.2% – 0.5% | SQ |
| 8x | 1% – 10% | **1% – 2%** | PQ |
| 16x | 20% – 50% | **2% – 5%** | PQ |
| 32x | 100% | **5% – 10%** | PQ |

**读表**：压缩率 = 32 / 每维平均 bits（4x / 8x / 16x / 32x ↔ 每维 8 / 4 / 2 / 1 bits ↔ SQ 每维 256 / 16 / 4 / 2 个取值）。SQ 每维取值个数急剧减少，32x 时只剩 2 个取值，误差 100%；PQ 码字按数据分布摆放，误差增长平缓（0.2% → 10%）。每一列都是压缩率越高误差越大（space–error trade-off）。

!!! note "前置知识：召回率 (recall)"
    在最近邻搜索中，设真实的前 $K$ 个最近邻集合为 $T$，算法返回的 $K$ 个结果为 $R$，则

    $$
    \text{recall}=\frac{\lvert R\cap T\rvert}{\lvert T\rvert}
    $$

**没有理论保证**：PQ 的误差取决于数据分布和 k-means 收敛结果，没有“误差不超过多少”的数学界；在 **MSong**（音频特征数据集）上按 PQ 估计距离找最近邻，召回率达不到 60%。RaBitQ 正是要解决这一点。

!!! tip "考点"
    - *SQ is effective for low compression rates but does not work well for high compression rates.*
    - *PQ is better than SQ for high compression rates but worse than SQ for low compression rates; PQ has no theoretical guarantee on the estimated distances (e.g., on the MSong dataset, nearest neighbor search based on the estimated distances cannot reach a recall of 60%).*
    - 能根据压缩率反推每维 bit 数：$b=32/\text{rate}$。

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L18 Slide 21](../assets/slides/L18/s021.jpg){ .slide loading=lazy }

量化的最新进展 **RaBitQ**。

- 对估计距离**有理论上的误差界 (theoretical bounds on estimated distances)**：
    - 在不同压缩率下都**渐近最优 (asymptotically optimal)**。
- 在**所有压缩率**下，space–error trade-off 都**优于 SQ 和 PQ**。
- **RaBitQ（每维 1 bit）**：**32 倍压缩率**。

- **理论误差界**：补上 PQ 的短板 “no theoretical guarantee”；估计距离的误差以高概率不超过一个随维度变小的界（[Idea 1：小误差信息（测度集中现象）](#s26)）。**渐近最优**：同样 bits 下误差界在数量级上已达最好。
- **1 bit/维 → 32x**：$32/1=32$，与 [向量量化的定义 (Vector Quantization)](#s8) 的 “1024 维、4096 B → 128 B” 一致。

!!! tip "考点"
    *RaBitQ achieves theoretical error bounds on the estimated distances (asymptotically optimal) and performs better than SQ and PQ in the space–error trade-off across all compression rates. With 1 bit per dimension it achieves a 32x compression rate.*

---

### RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L18 Slide 23](../assets/slides/L18/s023.jpg){ .slide loading=lazy }

RaBitQ 的两个关键思想 (Two Key Ideas)：**量化 (Quantization)** + **快速计算 (Fast Computation)**。**Quantization 的 Major Idea**：

1. **把所有原始向量归一化到单位球面上 (normalize all raw vectors to the unit sphere)**；
2. **取超立方体 (hypercube) 的顶点作为码本**，这些顶点**均匀地分布在单位超球面 (unit hypersphere) 上**；
3. **把每个向量乘以一个随机正交矩阵 (random orthogonal matrix) 来旋转**；
4. 码本中向量的**每一维只需 1 bit** 表示；
5. ⇒ **32 倍压缩**：每维 1 个 float → 每维 1 bit。

左图（二维）：原始向量 $o_r$、$q_r$ 相对中心 $c$ 归一化到单位圆上得 $o$、$q$（保留方向，长度缩放为 1）。右图：3 维码本 = 立方体的 **8 个顶点**，都在单位球面上。

!!! note "前置知识：单位向量、内积、正交矩阵、超立方体"
    - **范数与单位向量**：$\lVert\mathbf{x}\rVert=\sqrt{\sum_ix_i^2}$。$\lVert\mathbf{x}\rVert=1$ 的向量叫单位向量，它们构成单位（超）球面。**归一化**：$\mathbf{x}/\lVert\mathbf{x}\rVert$。
    - **内积 (inner product)**：$\langle\mathbf{x},\mathbf{y}\rangle=\sum_ix_iy_i$。对两个单位向量，$\lVert\mathbf{x}-\mathbf{y}\rVert^2=2-2\langle\mathbf{x},\mathbf{y}\rangle$，所以**距离越小 ⇔ 内积越大**。
    - **正交矩阵 (orthogonal matrix)**：满足 $P^{T}P=I$ 的方阵。用它乘向量相当于**旋转**（或镜像），**不改变长度和内积**：$\langle P\mathbf{x},P\mathbf{y}\rangle=\langle\mathbf{x},\mathbf{y}\rangle$。**随机正交矩阵**就是“随机选一个旋转方向”。
    - **超立方体 (hypercube)**：正方形（2 维）、立方体（3 维）推广到 $D$ 维，有 $2^D$ 个顶点。把它放在原点中心、缩放到顶点都在单位球面上，顶点坐标就是

        $$
        \left(\pm\frac{1}{\sqrt{D}},\pm\frac{1}{\sqrt{D}},\dots,\pm\frac{1}{\sqrt{D}}\right)
        $$

        长度为 $\sqrt{D\times\frac{1}{D}}=1$，确实在单位球面上。

- 3 维：顶点是 $(\pm\frac{1}{\sqrt3},\pm\frac{1}{\sqrt3},\pm\frac{1}{\sqrt3})\approx(\pm0.577,\pm0.577,\pm0.577)$，共 $2^3=8$ 个。
- 每个顶点由每一维的**正负号**唯一确定，每维只需 **1 bit**（1 表示 +，0 表示 −），$D$ 维只要 $D$ bits，压缩率 $32D/D=32$。

**为什么这样设计**

1. **归一化**：长度单独存一个数，方向都在单位球面上，码本只需覆盖球面。
2. **超立方体顶点**：均匀对称地分布在球面上；**找最近码字 = 取每一维的符号**（最大化 $\langle o,\bar{x}\rangle=\sum_io_i\bar{x}_i$，令 $\bar{x}_i$ 与 $o_i$ 同号），几乎无计算；码本有 $2^D$ 个码字但**完全不用存**（PQ 必须存所有质心）。
3. **随机旋转**：不旋转时码本对齐坐标轴，某些方向特别吃亏（如 $o=(1,0,\dots,0)$ 与最近顶点的内积只有 $\frac{1}{\sqrt D}$，$D=1024$ 时只有 0.031，而一般方向约 0.8）；乘随机正交矩阵后，每个向量在概率意义上都表现得像典型情况，这是证明理论误差界的关键。旋转不改变距离和内积。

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
    - RaBitQ 的码本**不是**通过聚类学出来的，与数据分布无关（PQ 才用 k-means）。它靠“归一化 + 随机旋转”来保证效果。
    - 32x 指的是每维 1 bit。不要和 PQ 例子的 32x（2 个 float → 2 bits，[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)）混为同一种机制：两者数字相同，但原理不同。

---

### 快速计算的两个 Idea { #s25 }

![L18 Slide 25](../assets/slides/L18/s025.jpg){ .slide loading=lazy }

**RaBitQ (Fast Computation)** 有两个思想：

- **Idea 1（Small-Error Information，小误差信息）**：利用“估计误差很小、而且有界”这一信息（[Idea 1：小误差信息（测度集中现象）](#s26)）；
- **Idea 2（Direct Distance Computation from Query Vector，直接从查询向量计算距离）**：查询向量不必先量化，直接和量化后的数据向量算距离（[Idea 2：直接用原始查询向量计算距离](#s27)）。

---

### Idea 1：小误差信息（测度集中现象） { #s26 }

![L18 Slide 26](../assets/slides/L18/s026.jpg){ .slide loading=lazy }

- **Idea 1 (Small-Error Information)**：**“Concentration of measure” phenomenon（测度集中现象）** → **Error = $O(1/\sqrt{D})$**（$D$ 为维度）。
- **We make use of this small-error information to optimize the quantization process**（利用小误差信息优化量化过程）。

!!! note "前置知识：大 O 记号"
    $f(D)=O(g(D))$ 表示当 $D$ 变大时，$f(D)$ 最多按 $g(D)$ 的速度增长（相差一个常数倍）。$O(1/\sqrt{D})$ 表示误差随维度增大而缩小：维度变为原来的 4 倍，误差大约缩到一半。

**测度集中 (concentration of measure) 是什么**：在高维空间里，由许多独立小量“平均”出来的量，会**非常集中在它的平均值附近**，波动只有 $1/\sqrt{D}$ 量级。直观类比：抛 4 次硬币，正面比例可能是 0%–100%；抛 10000 次，正面比例几乎一定在 49%–51% 之间。

!!! info "为什么误差是 $1/\sqrt{D}$ 量级"
    量化质量 $\langle\bar{x},o\rangle$，即单位向量与它最近顶点的内积。由于 $\bar{x}_i=\operatorname{sign}(o_i)/\sqrt{D}$：

    $$
    \langle\bar{x},o\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}\lvert o_i\rvert
    $$

    随机旋转后，$o$ 相当于球面上随机的方向，每个 $o_i$ 近似服从均值 0、标准差 $1/\sqrt{D}$ 的正态分布。$\langle\bar{x},o\rangle$ 的平均值约为 $\sqrt{2/\pi}\approx0.798$，波动（标准差）约为 $0.603/\sqrt{D}$。

    维度越高，每个向量的量化质量都约为 0.8，误差可预测且很小，所以 1 bit/维也够用。

!!! tip "考点"
    *Idea 1 (small-error information): due to the "concentration of measure" phenomenon in high-dimensional space, the error of the estimated distance is small, of order $O(1/\sqrt{D})$, and this small-error information is used to optimize the quantization process.*

---

### Idea 2：直接用原始查询向量计算距离 { #s27 }

![L18 Slide 27](../assets/slides/L18/s027.jpg){ .slide loading=lazy }

**Idea 2 (Direct Distance Computation from Query Vector)**

- **Distance Computation**：给定两个向量，即**数据向量 $o$** 和**查询向量 $q$**，我们要算 $o$ 和 $q$ 之间的距离。
- **Quantization**：$o$ → 量化向量 $o'$；$q$ → 量化向量 $q'$。
- **Possible Approaches（两种做法）**：
    - **Option 1**：计算 $o'$ 和 $q'$ 之间的距离（两边都量化）；
    - **Option 2**：计算 $o'$ 和 $q$ 之间的距离（只量化数据向量，查询保持原样）→ **Faster computation!**

**两种做法和前面的对应关系**

| | Option 1：$d(o',q')$ | Option 2：$d(o',q)$ |
|---|---|---|
| 查询要不要先量化 | 要 | 不要 |
| 课件中的例子 | SQ 的红叉 / 绿叉都换成格点（[SQ 下的距离计算：用整数近似](#s13)） | PQ 的查询段直接和质心比（[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)） |
| 误差来源 | $o$ 和 $q$ 都有量化误差 | 只有 $o$ 有量化误差 |

**为什么 Option 2 更快**

1. **省去量化查询这一步**：每来一个查询，Option 1 都要先把 $q$ 量化成 $q'$；Option 2 直接计算。
2. **对 1-bit 码可以只做加法**：在 RaBitQ 中 $\bar{x}_i=(2b_i-1)/\sqrt{D}$，$b_i\in\{0,1\}$ 是存储的 bit。于是

    $$
    \langle\bar{x},q\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}(2b_i-1)q_i=\frac{1}{\sqrt{D}}\left(2\sum_{i:\,b_i=1}q_i-\sum_{i=1}^{D}q_i\right)
    $$

    $\sum_iq_i$ 对每个查询只算一次；对每个数据向量，只需把 bit 为 1 的那些位置上的 $q_i$ **加起来**，**完全不需要乘法**。
3. 只有 $o$ 一边有量化误差，估计通常也更准。

!!! example "手算演示：只用加法算内积（$D=4$）"
    设查询（单位向量）$q=(0.5,-0.1,0.7,0.5)$，核对 $0.25+0.01+0.49+0.25=1$；数据向量 $o=(0.7,0.1,0.1,-0.7)$ 存的 bits 为符号 `1110`，即 $\bar{x}=(0.5,0.5,0.5,-0.5)$，因为 $1/\sqrt4=0.5$。

    - **直接乘**：$\langle\bar{x},q\rangle=0.25-0.05+0.35-0.25=0.30$。
    - **只用加法**：bit 为 1 的位置是第 1、2、3 维，$\sum_{b_i=1}q_i=0.5-0.1+0.7=1.1$；$\sum_iq_i=1.6$。所以 $\langle\bar{x},q\rangle=\frac{2\times1.1-1.6}{2}=\frac{0.6}{2}=0.30$。✓

!!! tip "考点"
    - *Option 1 computes the distance between the quantized vectors $o'$ and $q'$; Option 2 computes the distance between $o'$ and the raw query vector $q$ directly, which gives faster computation (no need to quantize the query, and the computation with the binary code needs only additions).*
    - PQ 计算题里的 “estimated distance” 按 **Option 2** 算：查询用原始坐标，数据点换成所属质心（[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)）。

---

### RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L18 Slide 29](../assets/slides/L18/s029.jpg){ .slide loading=lazy }

**RaBitQ 在所有压缩率下的 space–accuracy trade-off 都优于 SQ 和 PQ (across all compression rates)**（下划线 = SQ、PQ 中较好者，粗体 = 每行最好）：

| 压缩率 | SQ | PQ | **RaBitQ** | RaBitQ 比 SQ/PQ 中较好者小多少 |
|---|---|---|---|---|
| 4x | <u>0.05% – 0.2%</u> | 0.2% – 0.5% | **0.02% – 0.04%** | 比 SQ 小约 2.5–5 倍 |
| 8x | 1% – 10% | <u>1% – 2%</u> | **0.2% – 0.5%** | 比 PQ 小约 4–5 倍 |
| 16x | 20% – 50% | <u>2% – 5%</u> | **1%** | 比 PQ 小约 2–5 倍 |
| 32x | 100% | <u>5% – 10%</u> | **2% – 3%** | 比 PQ 小约 2.5–3.3 倍 |

- 每一行 RaBitQ 误差都最小；每一列仍是压缩率越高误差越大，只是 RaBitQ 整条曲线更低。
- **32x 一行**：同样每维 1 bit，SQ 完全失效（100%），PQ 5%–10%，RaBitQ 只有 2%–3%。

!!! warning "易错点"
    表里 RaBitQ 也有 4x、8x、16x 的结果，对应每维多于 1 bit 的扩展版本（每维 8、4、2 bits）。考试时 “RaBitQ = 1 bit per dimension = 32x” 是课件的标准说法。

!!! tip "考点"
    *RaBitQ performs better than SQ and PQ for the space–accuracy trade-off across all compression rates (e.g., at 32x compression: SQ 100%, PQ 5%–10%, RaBitQ 2%–3% error).*

---

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 结论 | 例子 |
|---|---|---|
| 单个向量大小 | $D\times4$ bytes（float32，每维 32 bits） | 1024 维 → 4096 B |
| 数据库大小 | $N\times D\times4$ bytes | $10^9\times10^3\times4\text{ B}=4$ TB |
| 欧氏距离 | $d(\mathbf{o},\mathbf{q})=\sqrt{\sum_{i}(o_i-q_i)^2}$ | $\sqrt{(2-0)^2+(2-1)^2}=\sqrt5$ |
| 压缩率 | 原始大小 / 量化后大小（单位统一成 bits） | 4096 B / 128 B = 32x |
| 表示 $K$ 个取值所需 bits | $\lceil\log_2K\rceil$ | 4 个取值 → 2 bits |
| SQ 压缩率 | 每维 $b$ bits：$32/b$，每维 $2^b$ 个取值 | 2 bits/维 → 16x |
| PQ code 长度 | $M\log_2k$ bits（$M$ 段，每段 $k$ 个质心） | $k=4$ → 每段 2 bits |
| PQ 压缩率 | $\dfrac{32D}{M\log_2k}$（码本不计入） | 2 floats → 2 bits = 32x |
| PQ 估计距离（Option 2 / ADC） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$ | 查表 + 相加，最后开一次根号 |
| 相对误差 | $\dfrac{\lvert\hat{d}-d\rvert}{d}$，分母为真实距离 | |
| 召回率 | $\dfrac{\lvert R\cap T\rvert}{\lvert T\rvert}$ | PQ 在 MSong 上 < 60% |
| RaBitQ 码本 | 超立方体顶点 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，量化 = 取符号 | 3 维 8 个顶点 |
| RaBitQ 压缩率 | 1 bit/维 → 32x |  |
| RaBitQ 误差 | $O(1/\sqrt{D})$（测度集中） |  |

**2. 三种量化方法对比**

| | SQ | PQ | RaBitQ |
|---|---|---|---|
| 码本 | 均匀网格的格点 | 每段 k-means 的质心 | 随机旋转后的超立方体顶点（单位球面上） |
| 是否利用数据分布 | 否 | **是**（核心思想） | 否（靠归一化 + 随机旋转） |
| 存储的 code | 每维的整数坐标 | 每段最近质心的 ID | 每维的符号位 |
| 每向量 bits | $bD$ | $M\log_2k$ | $D$（1 bit/维） |
| 课件例子压缩率 | 16x（2 bits/维） | 32x（2 floats → 2 bits） | 32x |
| 距离计算加速方式 | 整数运算 | 查表复用 + 加法 | 只用加法 / 位运算；直接用原始 query |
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
- *Vector quantization: transforming a raw vector into a quantized vector such that the total error of the transformation is as small as possible; usually the quantized vector is smaller than the raw vector.*
- *Codebook: the mapping from a raw vector to its quantized vector (the set of representative vectors).*
- *Scalar quantization: each dimension is divided into a number of intervals (a grid); a vector is mapped to the closest grid point and its integer-valued coordinates are used as the code.*
- *Product quantization: split a vector into segments; for each segment, the codebook is the set of centroids produced by k-means and the code is the ID of the closest centroid (code length $\log_2 k$ per segment).*
- *RaBitQ: normalize vectors onto the unit sphere, use the vertices of a randomly rotated hypercube as the codebook, 1 bit per dimension (32x), with a theoretical error bound of $O(1/\sqrt{D})$.*

**5. 常见陷阱**

- 压缩率忘记把 bytes 换成 bits（16 B = 128 bits，不是 16）。
- $\log k$ 是以 2 为底；$k=2$ 时每段 1 bit。
- PQ 每段**各自**做 k-means，有各自的码本；不同段里相同的簇号不是同一个质心。
- 估计距离：查询用**原始**坐标（Option 2），各段平方距离**先相加再开根号**。
- 相对误差的分母是**真实距离**。
- 压缩率一般**不计码本**的存储（码本全库共享）。
- SQ 压缩率 = 32 / 每维 bits，与格点个数无直接关系。
- “SQ 低压缩率好、PQ 高压缩率好、RaBitQ 全面更好”，不要把 SQ / PQ 的优劣说反。
- PQ 的弱点是“没有理论保证”；RaBitQ 的卖点是“有理论误差界 + 全压缩率最优”。
