# L17 · 向量数据库 (Vector Database)

## 向量数据库的应用背景 { #sec-1-applications }

### 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L17 Slide 3](../assets/slides/L17/s003.jpg){ .slide loading=lazy }
    ![L17 Slide 4](../assets/slides/L17/s004.jpg){ .slide loading=lazy }

---

### 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L17 Slide 5](../assets/slides/L17/s005.jpg){ .slide loading=lazy }

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L17 Slide 6](../assets/slides/L17/s006.jpg){ .slide loading=lazy }

---

### 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L17 Slide 7](../assets/slides/L17/s007.jpg){ .slide loading=lazy }

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### 向量量化的定义 (Vector Quantization) { #s8 }

![L17 Slide 8](../assets/slides/L17/s008.jpg){ .slide loading=lazy }

compression ratio = original size / quantized size（单位一致）。

---

### 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L17 Slide 9](../assets/slides/L17/s009.jpg){ .slide loading=lazy }

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### SQ 的码本：网格 (Grid) { #s11 }

![L17 Slide 11](../assets/slides/L17/s011.jpg){ .slide loading=lazy }

---

### SQ 的量化过程与 16 倍压缩 { #s12 }

![L17 Slide 12](../assets/slides/L17/s012.jpg){ .slide loading=lazy }

!!! warning "易错点"
    压缩率是 **32 / 每维 bit 数**，不是格点个数（$8\times8$ 网格 → $32/3\approx10.7$）。

---

### SQ 下的距离计算：用整数近似 { #s13 }

![L17 Slide 13](../assets/slides/L17/s013.jpg){ .slide loading=lazy }

两边都量化，即 [Idea 2](#s27) 的 **Option 1**。

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### PQ 的核心思想：利用数据分布 { #s15 }

![L17 Slide 15](../assets/slides/L17/s015.jpg){ .slide loading=lazy }

---

### PQ 流程图：从原始向量到 PQ Code { #s16 }

![L17 Slide 16](../assets/slides/L17/s016.jpg){ .slide loading=lazy }

!!! warning "易错点"
    **PQ code** = 质心 ID 序列，**quantized vector** = 各段质心拼成的向量。

---

### PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L17 Slide 17](../assets/slides/L17/s017.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - **bytes 先换成 bits**：16 B = 128 bits，$k=2$ 时每段 1 bit。
    - 先声明簇编号约定：课件从 0 开始，HW3 规定"第一个坐标较小的质心为第一个簇"。

---

### PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L17 Slide 18](../assets/slides/L17/s018.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - 各段平方距离先相加再开一次根号，相对误差分母是**真实距离**。
    - **查询用原始值**，只把数据向量换成质心（[Idea 2](#s27) 的 **Option 2**，Ex.13 的做法）。

---

### ✍️ 练习 · 2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程 { #EX26-25Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.13 Q1（25 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 流程图：从原始向量到 PQ Code](#s16)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)，k-means 见 [L03 · K-means 算法流程 (Procedure for finding k-means)](L03-clustering.md#s7)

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
    **(a)** Cluster 0 = {a, b, c, d}，Cluster 1 = {e, f, g, h}。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+1+3}{4},\ \frac{3+2+2+1}{4}\right)=(2.25,\ 2),\qquad
    \text{centroid of cluster 1}=\left(\frac{8+7+8+9}{4},\ \frac{8+9+7+8}{4}\right)=(8,\ 8)
    $$

    **(b)** Cluster 0 = {a, d, e, f}，Cluster 1 = {b, c, g, h}。

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+4+2}{4},\ \frac{8+7+8+9}{4}\right)=(2.75,\ 8),\qquad
    \text{centroid of cluster 1}=\left(\frac{9+10+9+8}{4},\ \frac{3+2+4+2}{4}\right)=(9,\ 2.75)
    $$

    **(c)** a, d = (0, 0)，b, c = (0, 1)，e, f = (1, 0)，g, h = (1, 1)

    **(d)**

    - total size of a vector = 4 bytes × 4 = 16 bytes = 16 × 8 bits = 128 bits
    - total size of a PQ code = 2 bits
    - compression ratio = 128 / 2 = **64**

    **(e)(i)** original distance $=\sqrt{(5-3)^2+(2-3)^2+(7-3)^2+(3-8)^2}=\sqrt{46}=6.78233$

    **(e)(ii)** a 的 code (0, 0) → 质心 (2.25, 2)、(2.75, 8)，q 不量化。

    - Segment 1：$(5-2.25)^2+(2-2)^2=7.5625$
    - Segment 2：$(7-2.75)^2+(3-8)^2=18.0625+25=43.0625$
    - estimated distance between q and a $=\sqrt{7.5625+43.0625}=\sqrt{50.625}=7.115125$

    **(e)(iii)** relative error $=\dfrac{\lvert 7.115125-6.78233\rvert}{6.78233}=\dfrac{0.332795}{6.78233}=4.91\%$

### ✍️ 练习 · 2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计 { #HW26-3-Q5 }

<span class="src src-hw26">2026 HW3 Q5（20 Marks）</span> <span class="ans ans-site">无官方答案</span> 知识点：[向量量化的定义 (Vector Quantization)](#s8)、[码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off)](#s9)、[PQ 的码本与量化：k-means、log k、32 倍压缩](#s17)、[PQ 的距离估计与权衡 (Distance Estimation & Trade-off)](#s18)、[Idea 2：直接用原始查询向量计算距离](#s27)，k-means 见 [L03 · K-means 算法流程 (Procedure for finding k-means)](L03-clustering.md#s7)–[K-means 的初始化 (Initialization of k-means)](L03-clustering.md#s9)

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
    初始质心取两个数据点，表中为距离的平方。

    **(a)** 初始质心 $(8,16)$、$(18,8)$：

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

    $$
    m_1=\left(\frac{8+4+6+4}{4},\ \frac{16+18+16+14}{4}\right)=(5.50,\ 16.00),\qquad
    m_2=\left(\frac{18+16+18+20}{4},\ \frac{8+4+6+4}{4}\right)=(18.00,\ 5.50)
    $$

    第 2 轮分配不变，收敛。

    **(b)** 初始质心 $(6,6)$、$(16,16)$：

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

    $$
    m_1=\left(\frac{6+4+2+6}{4},\ \frac{6+4+4+2}{4}\right)=(4.50,\ 4.00),\qquad
    m_2=\left(\frac{16+14+16+18}{4},\ \frac{16+18+14+16}{4}\right)=(16.00,\ 16.00)
    $$

    第 2 轮分配不变，收敛。

    **(e)**

    $$
    d(q,e)=\sqrt{(14-6)^2+(6-16)^2+(10-6)^2+(4-6)^2}=\sqrt{184}=13.564660\approx\mathbf{13.56}
    $$

    $$
    \hat d(q,e)=\sqrt{(14-5.5)^2+(6-16)^2+(10-4.5)^2+(4-4)^2}=\sqrt{172.25+30.25}=\sqrt{202.5}=14.230249\approx\mathbf{14.23}
    $$

    $$
    \text{relative error}=\frac{\lvert 14.230249-13.564660\rvert}{13.564660}=0.049068\approx\mathbf{4.91\%}
    $$

    > (a) Cluster 1 = {a, b, e, h} with centroid (5.50, 16.00), cluster 2 = {c, d, f, g} with centroid (18.00, 5.50). Reassignment does not change the clusters, so k-means converges.
    >
    > (b) Cluster 1 = {e, f, g, h} with centroid (4.50, 4.00), cluster 2 = {a, b, c, d} with centroid (16.00, 16.00).
    >
    > (c) a, b: (0, 1). c, d: (1, 1). e, h: (0, 0). f, g: (1, 0). ID 0 is the first cluster and ID 1 the second.
    >
    > (d) Each vector takes 4 × 4 bytes = 128 bits and each PQ code takes 2 × log₂2 = 2 bits, so the compression ratio is 64.
    >
    > (e) (i) 13.56, (ii) 14.23, (iii) 4.91%.

!!! warning "易错点"
    - 段 2 中 {e, f, g, h} 的质心 (4.50, 4.00) 第一个坐标更小，是第一个簇。
    - 若把 q 也量化（Option 1）会得 $\sqrt{266.5}\approx16.32$，与老师做法不一致。
    - 用未四舍五入的距离得 4.91%，用 14.23、13.56 直接算约 4.94%。

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### SQ vs PQ：空间–误差权衡表 { #s20 }

![L17 Slide 20](../assets/slides/L17/s020.jpg){ .slide loading=lazy }

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L17 Slide 21](../assets/slides/L17/s021.jpg){ .slide loading=lazy }

---

### RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L17 Slide 23](../assets/slides/L17/s023.jpg){ .slide loading=lazy }

---

### 快速计算的两个 Idea { #s25 }

![L17 Slide 25](../assets/slides/L17/s025.jpg){ .slide loading=lazy }

---

### Idea 1：小误差信息（测度集中现象） { #s26 }

![L17 Slide 26](../assets/slides/L17/s026.jpg){ .slide loading=lazy }

---

### Idea 2：直接用原始查询向量计算距离 { #s27 }

![L17 Slide 27](../assets/slides/L17/s027.jpg){ .slide loading=lazy }

---

### RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L17 Slide 29](../assets/slides/L17/s029.jpg){ .slide loading=lazy }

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
PQ 计算题：(a)(b) 每段 k-means：初始质心 → 平方距离 → 分配 → 更新，直到分组不变，按约定编号
           (c) code = (段1 簇号, 段2 簇号, ...)
           (d) 维数 × 4 bytes × 8 bits ÷ (段数 × log2 k bits)
           (e) 原始距离，估计距离（q 原始、o 换质心，各段平方和后开根），相对误差
```
