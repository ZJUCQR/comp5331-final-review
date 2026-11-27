# L18 · 向量数据库 (Vector Database)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 18 · `18-vectorDB.pptx` · 共 29 页（下文逐页精讲，点击图片可放大）
    - **本章作业 / 课堂练习（2 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程](#EX26-25Nov-1)；[2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计](#HW26-3-Q5)

## 本章导学 { #intro }

**这一章解决什么问题？** 今天的 AI 应用，例如大语言模型 (LLM) 问答、推荐系统、检索增强生成 (RAG)，都要先把图片、文本、音频、代码等原始数据转换成**高维向量 (high-dimensional vector)**，再存进**向量数据库 (vector database)**。之后最常做的操作是“给一个查询向量，找出库里离它最近的向量”，也就是**最近邻搜索 (nearest neighbor search)**。

麻烦在于“又高又多”：每个向量有上千维，库里有上亿甚至上千亿个向量。课件的例子是 10 亿个 1000 维向量，光存下来就要 4 TB。这带来两大挑战：**空间代价高 (high space cost)** 和**计算代价高 (high computation cost)**。本章的答案是**向量量化 (vector quantization)**：把每个原始向量压缩成一个很短的**编码 (code)**。这样既省空间，又能直接用编码快速**估算**距离。

全章逻辑链：

1. **背景与挑战**：数据先变成向量 → 存入向量数据库 → 用于检索 (retrieval) 和训练 (training)。向量的维度高、数量多，所以空间和计算都贵。
2. **向量量化的概念**：原始向量 (raw vector) → 量化向量 (quantized vector)。这个映射靠一本**码本 (codebook)** 完成，代价是空间和精度之间要做取舍 (trade-off)。
3. **标量量化 (Scalar Quantization, SQ)**：每一维独立切成若干区间，码本是一个均匀网格 (grid)。例子是 2 bits/维，压缩 16 倍；距离可以直接用整数坐标计算。
4. **乘积量化 (Product Quantization, PQ)**：把向量切成若干段 (segment)，每段各自做 k-means。码本是各段的质心 (centroid)，编码是质心的 ID，每段只要 $\log_2 k$ bits。例子是 2 个 float → 2 bits，压缩 32 倍。距离估计时每段的距离“算一次、反复用”。
5. **SQ 与 PQ 比较**：SQ 适合低压缩率，PQ 适合高压缩率；PQ 没有理论保证。
6. **RaBitQ**：先把向量归一化到单位球面，用超立方体 (hypercube) 的顶点作码本，再乘一个随机正交矩阵 (random orthogonal matrix) 做旋转。每维只需 1 bit，压缩 32 倍。它的误差有理论界，约为 $O(1/\sqrt{D})$（课件该处公式被遮挡，此为推测）；查询时直接拿原始查询向量去算距离。实验表中它在所有压缩率下都胜过 SQ 和 PQ。

**在数据挖掘里的位置（补充）**：相似性搜索/最近邻搜索是许多挖掘算法的基础操作，例如 kNN 分类、聚类 (L04)、离群点检测 (L06)。L16/L17 里的顶点嵌入、图嵌入也都是“对象 → 向量”。本章讲的是：当这些向量多到存不下、算不动时，数据库层面怎么办。PQ 的码本直接用到 L04 的 **k-means**。

**学习路线（全章 29 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–5](#s1) | 应用背景 | AI 应用建立在数据上；数据 → 高维向量 → AI 系统；向量的维度高、数量多 |
| [6–7](#s6) | 两大挑战 | 空间代价（内存贵 / 磁盘 IO 慢）；计算代价（最近邻要做大量浮点距离计算；4 TB 例子） |
| [8–10](#s8) | 向量量化概念 | raw → quantized；codebook；space–accuracy trade-off；4096 B → 128 B |
| [11–13](#s11) | 标量量化 SQ | 4×4 网格码本；2 bits/维；16× 压缩；整数距离 $\sqrt{5}$ |
| [14–18](#s14) | 乘积量化 PQ | 利用数据分布；分段 + 每段 k-means；code = 质心 ID；$\log_2 k$ bits；32× 压缩；查表估距 |
| [19–20](#s19) | SQ vs PQ 比较 | 低/高压缩率谁更好；误差表；PQ 无理论保证（MSong 召回率 < 60%） |
| [21–29](#s21) | RaBitQ | 单位球 + 超立方体顶点 + 随机旋转；1 bit/维；误差 $O(1/\sqrt{D})$；直接用原始 query 算距离；结果表 |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 本站补课位置 |
|---|---|---|
| 向量、维度、嵌入 (embedding) | 全章 | [Slides 3–4](#s3) |
| bit / byte / float32、存储单位 KB–TB–PB | 计算向量与数据库的大小、压缩率 | [Slide 5](#s5) |
| 欧氏距离 (Euclidean distance)、最近邻搜索 | 距离计算、距离估计 | [Slide 7](#s7) |
| 压缩率 (compression ratio) | SQ / PQ / RaBitQ 都要算 | [Slide 8](#s8) |
| $\log_2$ 与“表示 $K$ 种取值要几位” | SQ 每维 bits、PQ 的 code 长度 | [Slide 11](#s11) |
| k-means 聚类（L04） | PQ 的码本 | [Slide 17](#s17) |
| 平方距离按段可加、相对误差 (relative error) | PQ 距离估计（作业必考） | [Slide 18](#s18) |
| 召回率 (recall) | SQ / PQ 比较 | [Slide 20](#s20) |
| 单位向量、内积、正交矩阵、超立方体 | RaBitQ | [Slide 23](#s23) |
| 大 O 记号 $O(\cdot)$ | RaBitQ 误差界 | [Slide 26](#s26) |

!!! tip "考试重要度：高（PQ 手算几乎必考）"
    本章是 2026 年新增内容，2019 / 2020 / 2022 历年 Final 都没有考过。但今年已经出现了两道**同一模板**的 PQ 计算题：

    - **2026 HW3 Q5（20 分）**：8 个 4 维点，切成 2 段（每段 2 维），每段用 k-means（$k=2$）求质心，写出每个点的 PQ code，计算压缩率，计算 query 与某点的原始距离、PQ 估计距离和相对误差。
    - **2026 Ex.13 Q1（11 月 25 日课堂练习）**：题型完全相同，只换了数字。

    所以期末极可能考一道同类大题，涉及 [Slide 17](#s17)、[Slide 18](#s18)、[Slide 27](#s27)。另外也可能出简答题，例如 SQ / PQ / RaBitQ 的思想和优缺点、space–accuracy trade-off、为什么 Option 2 更快（[Slide 20](#s20)、[Slide 23](#s23)、[Slide 27](#s27)）。

---

## 向量数据库的应用背景 { #sec-1-applications }

### Slide 1 · 标题页：Vector Database { #s1 }

![L18 Slide 1](../assets/slides/L18/s001.jpg){ .slide loading=lazy }

COMP5331 第 18 讲，主题是**向量数据库 (Vector Database)**，由 Raymond Wong 准备并讲授。本讲只有 29 页，核心是三种**向量量化 (vector quantization)** 方法：SQ、PQ、RaBitQ。其中 **PQ 的手算**（k-means 码本、PQ code、压缩率、估计距离、相对误差）是今年作业和课堂练习的重点。

---

### Slide 2 · 应用：AI 都建立在数据之上 (Applications) { #s2 }

![L18 Slide 2](../assets/slides/L18/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

- 与 AI 相关的应用非常多，例如用**大语言模型 (Large Language Models, LLMs)** 做问答 (Q&A)、写代码 (coding)、做 AI 智能体 (AI agents) 等。
- 这些应用**全都建立在数据之上**，数据类型包括：图像 (images)、文本 (texts)、音频 (audios)、视频 (videos)、代码 (codes)、社交媒体 (social media)。
- AI 模型（例如 LLM）需要用数据来**训练 (training)** 和**微调 (fine-tuning)**。

**为什么讲这个**：这几类数据都是“非结构化”的。一张图片、一段语音不像数据库表那样有整齐的列，模型没法直接拿来计算。下一页就要回答“数据怎样喂给模型”，答案是先把它们都变成**向量**。

!!! info "补充：训练与微调"
    **训练 (training)**：从零开始，用海量数据学出模型参数。**微调 (fine-tuning)**：在已经训练好的模型上，用较少的、某个任务专用的数据继续调整参数。两者都要求数据先变成模型能处理的数值形式，也就是向量。

---

### Slides 3–4 · 数据如何喂给 AI 模型？——高维向量与向量数据库 { #s3 }
<span id="s4"></span>

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–4 页原图（逐步展示）"
    ![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }
    ![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

**第 3 页**提出问题：“How could the data be fed to the AI models?”（数据怎样喂给 AI 模型？）图上左边是一个黄色圆柱，代表数据 (Data)，一个大红箭头直接指向右边的 **AI Systems (e.g., LLMs)**。右边画了四个常见 AI 系统的图标：OpenAI（ChatGPT）、DeepSeek（蓝色鲸鱼）、Gemini、Ollama（羊驼）。

**第 4 页**（动画下一步）在中间插入了关键的一环：

- 数据先被转换成一批**高维向量 (high-dimensional vectors)**，图中写成 `[0.3, 0.2, …, 0.7]`、`[0.1, 0.4, …, 0.8]`、…、`[0.5, 0.9, …, 0.6]`。每一行是一个向量，“…”表示中间还有很多维，也还有很多个向量。
- 存放这些向量的地方，下方标注为**向量数据库 (Vector database)**。
- 右上角的对话框说明 AI 系统拿这些向量做两类事：
    1. **Retrieval（检索）**：推荐 (Recommendation)、信息检索 (Information Retrieval)、RAG 等；
    2. **Training（训练）**：喂给 AI 模型（如 LLM）完成某些任务（如生成 generation）。

!!! note "前置知识：向量、维度与嵌入 (embedding)"
    - **向量 (vector)**：一串有序的实数，例如 $\mathbf{x}=(0.3,0.2,0.7)$ 是 3 维向量。数的个数叫**维度 (dimension)**，记作 $D$。
    - **嵌入 (embedding)**：用一个模型（embedding model）把一个对象（一句话、一张图……）映射成一个 $D$ 维向量。它的关键性质是：**意思相近的对象，向量也相近（距离小）**。例如“猫”和“小猫”的向量很近，“猫”和“汽车”的向量很远。
    - 所以“找相似的东西”就变成了“找距离最近的向量”。这正是向量数据库最核心的操作。

**为什么需要向量数据库**

- **检索**：用户的问题先被转成一个查询向量 (query vector)，然后在库里找离它最近的若干向量，即相似的商品、相似的文档。**RAG (Retrieval-Augmented Generation，检索增强生成)** 就是把检索到的相关文档连同问题一起交给 LLM，让它“带着资料作答”。
- **训练**：训练数据本身也要以向量形式送进模型。

!!! tip "考点"
    简答题可能问“What is a vector database and why do we need it?”。标准答法：

    *A vector database stores a large number of high-dimensional vectors (embeddings) converted from raw data such as images, texts, audios and videos. It supports retrieval (e.g., recommendation, information retrieval, RAG) via similarity / nearest neighbor search, and supplies data for training AI models such as LLMs.*

---

### Slide 5 · 三个“大”问题与小结 (Issues & Summary) { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：仍是第 4 页那张“数据 → 高维向量 → AI 系统”的图，上面又叠了三个蓝色对话框和一个绿色小结框。

- **Issue 1**：向量数据库里可能有**数千亿 (hundreds of billions)** 个向量。例如 OpenAI 的 text-embedding-3-large 有 **1536 或 3072 维**，将来很可能更多。
- **Issue 2**：LLM 很容易就有**数千亿个参数 (parameters)**，这些参数也是以**向量**的形式表示的。
- **Issue 3**：LLM 的输入 prompt 可以包含**数百万个 token**，每个 token 在模型里也是一个向量。
- **Summary（绿框）**：
    1. 向量的**维度可能非常大**，所以**单个向量很大**；
    2. 向量的**总数也可能非常大**，所以**整个向量数据库很大**。

注意 Issue 1 的文字把两件事放在了一起：“数千亿个向量”说的是**个数**，对应小结第 2 点；OpenAI 的例子说的是**维度**，对应小结第 1 点。

!!! note "前置知识：bit、byte、float32 与存储单位"
    - 1 **bit**（位）只能存 0 或 1；1 **byte**（字节，B）= 8 bits。
    - 一个单精度浮点数 **float (float32)** 占 **32 bits = 4 bytes**。本章默认向量的每一维是一个 float，即**每维 4 B**。
    - 十进制单位：1 KB = $10^3$ B，1 MB = $10^6$ B，1 GB = $10^9$ B，1 TB = $10^{12}$ B，1 PB = $10^{15}$ B。课件用的是这种“每级乘 1000”的算法。另有二进制单位，每级乘 $2^{10}=1024$，考试按课件的十进制算即可。
    - 用 $n$ 个 bit 能表示 $2^n$ 种不同取值（[Slide 11](#s11) 会用到）。

!!! example "手算演示：向量到底有多大（补充估算）"
    - 一个 3072 维 float 向量：$3072\times4=12288$ B，约 12 KB。1536 维则是 $1536\times4=6144$ B，约 6 KB。
    - 如果有 $10^{11}$（一千亿）个 3072 维向量：$10^{11}\times12288\approx1.23\times10^{15}$ B，约 **1.2 PB**。
    - Issue 3 的输入规模：$10^6$ 个 token，每个按 3072 维 float 算，就是 $10^6\times3072\times4\approx1.23\times10^{10}$ B，约 12 GB。

    可见“单个向量大”乘上“向量个数多”，总量非常惊人。这正是后两页两大挑战的来源。

---

## 两大挑战：空间与计算 { #sec-1-challenges }

### Slide 6 · 挑战 1：空间代价高 (High Space Cost) { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：顶部仍是上一页的绿色 Summary（向量大、个数多 → 数据库大），下面给出 **Challenge 1 (High Space Cost)**：

- 如果把向量数据库放在**主存 (main memory)** 里，会**非常贵**；
- 如果放在**磁盘 (disks)** 上，会带来**很高的 IO 代价 (high IO cost)**。

**为什么**：这是一个两难。

- 内存读写快，但单位容量价格高、单机容量有限。几 TB 甚至 PB 级的数据放进内存，硬件成本非常高。
- 磁盘便宜、容量大，但读取慢得多。最近邻搜索往往要访问大量向量，每次都从磁盘读，IO 时间会成为瓶颈。补充一组数量级：内存访问约 100 纳秒，SSD 约 100 微秒，机械硬盘约 10 毫秒。

**出路**：如果能把每个向量**压缩得更小**，同样的内存就能放下更多向量，也就不必频繁读磁盘。这就是后面“向量量化”的动机之一。

!!! tip "考点"
    *Challenge 1 (high space cost): since both the dimensionality and the number of vectors are huge, the vector database is very large. Storing it in main memory is very expensive, while storing it on disk introduces high I/O cost.*

---

### Slide 7 · 挑战 2：计算代价高 (High Computation Cost) 与 4 TB 例子 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：**Challenge 2 (High Computation Cost)**

- 一次**最近邻搜索 (nearest neighbor search)** 涉及**大量距离计算**；
- **每一次**距离计算本身又涉及**上千次浮点 (floats) 算术运算**。

然后给出两个定义：

- **距离计算 (Distance computation)**：给定两个向量，计算它们之间的距离。
- **最近邻搜索 (Nearest Neighbor Search)**：给定一个向量数据库（包含很多向量）和一个**查询向量 (query vector)**，找出库中**与查询向量距离最小**的那个向量。

右下角的图：一个矩形，左侧竖写 **1 billion vectors**（10 亿个向量，即 10 亿行），上方写 **1k dimensions**（每个向量 1000 维，即 1000 列），中间红字：**1 billion \* 1k \* 4B = 4 TB**。

!!! note "前置知识：欧氏距离 (Euclidean distance) 与最近邻"
    两个 $D$ 维向量 $\mathbf{o}=(o_1,\dots,o_D)$、$\mathbf{q}=(q_1,\dots,q_D)$ 的欧氏距离：

    $$
    d(\mathbf{o},\mathbf{q})=\lVert\mathbf{o}-\mathbf{q}\rVert=\sqrt{\sum_{i=1}^{D}(o_i-q_i)^2}
    $$

    例：$\mathbf{o}=(1,2,3)$，$\mathbf{q}=(4,6,3)$，则 $d=\sqrt{(1-4)^2+(2-6)^2+(3-3)^2}=\sqrt{9+16+0}=5$。

    **最近邻 (nearest neighbor, NN)**：在库中找使 $d(\mathbf{o},\mathbf{q})$ 最小的 $\mathbf{o}$。只比较大小时可以不开根号，因为平方距离小的那个，距离也小。

!!! example "手算演示：4 TB 怎么来的，计算量有多大"
    **空间**：

    $$
    \underbrace{10^9}_{\text{向量个数}}\times\underbrace{10^3}_{\text{维度}}\times\underbrace{4\text{ B}}_{\text{每维 float}}=4\times10^{12}\text{ B}=4\text{ TB}
    $$

    课件数字正确。如果按二进制把 1k 当成 1024、1 TB 当成 $2^{40}$ B，结果约 3.73 TB，但课件用十进制近似，考试照课件写 4 TB 即可。

    **计算（补充估算）**：一次 1000 维的平方距离要做 1000 次减法、1000 次乘法（平方）和 999 次加法，约 3000 次浮点运算。暴力最近邻要对 $10^9$ 个向量各算一次：

    $$
    10^9\times3000=3\times10^{12}\text{ 次浮点运算（每个查询）}
    $$

    还没算把 4 TB 数据读一遍的时间。这就是“high computation cost”。

**为什么**：维度大，所以每次距离计算的运算多；向量多，所以要算的次数多。两者相乘，代价巨大。量化之后，一方面数据变小，读得快；另一方面可以用**整数运算**（SQ）、**查表**（PQ）或**位运算/只做加法**（RaBitQ）代替昂贵的浮点运算。

!!! tip "考点"
    - 会算数据库大小：$N\times D\times4$ bytes。
    - 英文定义：*Nearest neighbor search: given a vector database and a query vector, find the vector in the database whose distance to the query vector is the smallest.*
    - *Challenge 2 (high computation cost): a nearest neighbor search involves many distance computations, and each distance computation involves thousands of arithmetic operations on floats.*

---

## 向量量化的基本概念 { #sec-1-vector-quantization }

### Slide 8 · 向量量化的定义 (Vector Quantization) { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

**这一页在说什么**

- **向量量化 (vector quantization)**：把一个（原始）向量变换成另一个向量，后者叫**量化向量 (quantized vector)**，并且要让这个变换的**总误差 (total error) 尽可能小**。
- 通常，量化向量比原始向量**占用空间更小**。
- 流程图：**Raw Vector → [Vector Quantization] → Quantized Vector**。
    - 左边例子：一个 **1024 维**的向量，大小 **4096 bytes**（课件拼写 “dimenensional” 是笔误，应为 dimensional）。
    - 右边例子：一个大小为 **128 bytes** 的量化向量。

!!! example "手算演示：例子里的数字"
    - 原始大小：$1024\text{ 维}\times4\text{ B}=4096$ B。
    - 压缩率 (compression ratio)：

        $$
        \text{compression ratio}=\frac{\text{原始大小}}{\text{量化后大小}}=\frac{4096\text{ B}}{128\text{ B}}=32
        $$

        即 **32 倍压缩 (32x compression)**。
    - 换算成每维：$128\text{ B}=128\times8=1024$ bits，正好是 **每维 1 bit**。原来每维 32 bits，$32/1=32$ 倍。这个例子其实就是后面 RaBitQ 的设定（[Slide 21](#s21)、[Slide 23](#s23)）。

**为什么叫“量化”**：“量化”原指把连续的值变成有限个离散的值，类似把 2.37 元四舍五入成 2.4 元。四舍五入后只需记住少数几种可能的值，所以存储更省，代价是有误差。向量量化就是把这个思想推广到整个向量。

**“总误差尽可能小”指什么（补充）**：常见的度量是所有向量的原始值与量化值之差的平方和，$\sum_{\mathbf{o}}\lVert\mathbf{o}-\hat{\mathbf{o}}\rVert^2$，其中 $\hat{\mathbf{o}}$ 是 $\mathbf{o}$ 的量化向量。在向量数据库里，我们真正关心的是**用量化向量算出来的距离和真实距离差多少**，见 [Slide 20](#s20) 的误差表。

!!! tip "考点"
    *Vector quantization transforms a raw vector into another vector, called the quantized vector, such that the total error of the transformation is as small as possible. Usually the quantized vector has a smaller size than the raw vector.*

    计算题会问 compression ratio = original size / quantized size。**分子分母单位要一致**（都换成 bits 或都换成 bytes）。

---

### Slide 9 · 码本 (Codebook) 与空间–精度权衡 (Space–Accuracy Trade-off) { #s9 }

![L18 Slide 9](../assets/slides/L18/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：在上一页的流程图上加了两样东西。

- 中间的 Vector Quantization 方框里出现了一个 **Codebook（码本）** 小框，对话框解释：**它是从原始向量到量化向量的一个映射 (mapping)**。
- 顶部粉色框：**空间和精度之间存在权衡 (trade-off between space and accuracy)**。如果每个量化向量更大，就需要更多空间，同时结果也更准确。

**码本是什么**：码本是一个**有限的“代表向量”集合** $\{\mathbf{c}_0,\mathbf{c}_1,\dots,\mathbf{c}_{K-1}\}$，每个代表向量叫一个**码字 (codeword)**。量化时：

1. 对原始向量 $\mathbf{o}$，在码本里找最接近的码字 $\mathbf{c}_j$；
2. 不存 $\mathbf{c}_j$ 本身，只存它的**编号 $j$**（这就是 **code**）。编号只需要 $\lceil\log_2K\rceil$ 个 bit。

码本对所有向量共用，只存一份，所以每个向量真正要存的只有那几个 bit 的编号。后面三种方法的区别，本质上就是**码本怎么设计**：

| 方法 | 码本长什么样 |
|---|---|
| SQ（[Slide 11](#s11)） | 均匀网格上的格点 |
| PQ（[Slide 17](#s17)） | 每一段 k-means 聚类得到的质心 |
| RaBitQ（[Slide 23](#s23)） | 单位球面上超立方体的顶点（再随机旋转） |

**为什么有 trade-off**：编号的 bit 越多，码本可以越大（$K=2^{\text{bits}}$），码字排得越密，原始向量离最近码字就越近，误差越小，但每个向量占的空间越大。两个极端：每维保留完整的 32 bits，就是不压缩、零误差；0 bit 则所有向量都映射到同一个码字，误差最大。

!!! tip "考点"
    *There is a trade-off between space and accuracy: if each quantized vector is larger (more bits), we need more space but obtain more accurate results.* 这句话在 PQ（[Slide 18](#s18)：更多段、更多簇 → 更长的 code、更高精度）和比较表（[Slide 20](#s20)）里会反复出现。

---

### Slide 10 · 大纲：先讲标量量化 SQ { #s10 }

![L18 Slide 10](../assets/slides/L18/s010.jpg){ .slide loading=lazy }

量化部分的大纲：**现有流行的量化方案 (Existing Popular Quantization Schemes)** 有**标量量化 (Scalar Quantization, SQ)** 和**乘积量化 (Product Quantization, PQ)** 两种，最后做**比较 (Comparison)**。红箭头指向 SQ，表示下面先讲 SQ。

---

## 标量量化 (Scalar Quantization, SQ) { #sec-1-scalar-quantization }

### Slide 11 · SQ 的码本：网格 (Grid) { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

**这一页在说什么**：SQ 的**码本 (Codebook)** 是一个**网格 (grid)**。

- **每一维被分成若干个区间 (intervals)**；
- 例如二维空间中的 **4×4 网格**：横轴 $D_1$、纵轴 $D_2$ 各取 0、1、2、3 四个值，共 $4\times4=16$ 个黑点。这 16 个格点就是码本（图中对话框标注 “Codebook”）；
- 因此**每个向量可以用 4 bits 表示（每维 2 bits）**。

!!! note "前置知识：$\log_2$ 与“需要几个 bit”"
    $n$ 个 bit 可以表示 $2^n$ 种不同的值，反过来，要区分 $K$ 种值需要 $\lceil\log_2K\rceil$ 个 bit。

    | 取值个数 $K$ | 2 | 4 | 16 | 256 |
    |---|---|---|---|---|
    | 所需 bits $\log_2K$ | 1 | 2 | 4 | 8 |

    本章所有 “$\log k$” 都是以 2 为底。

**逐个数字核对**

- 每维 4 个取值 $\{0,1,2,3\}$，$\log_24=2$，所以**每维 2 bits**，二进制编码是 0→`00`、1→`01`、2→`10`、3→`11`。
- 二维向量需要 $2\times2=4$ bits，正好能区分 $2^4=16$ 个格点，与 $4\times4=16$ 个黑点一致。
- 例如格点 $(2,2)$ 的 4-bit 编码是 `10 10`。

**为什么叫“标量”量化**：每一维（一个标量 scalar）**单独、独立地**被量化，各维之间互不影响。整个码本就是各维取值的“网格”组合。

**一般公式**：每维用 $b$ bits，每维有 $2^b$ 个取值。$D$ 维向量共需 $bD$ bits。原来每维 32 bits，所以

$$
\text{SQ compression ratio}=\frac{32D}{bD}=\frac{32}{b}
$$

??? info "补充：实际中实数怎样落到网格上"
    课件的网格画在整数 0–3 上。实际数据的取值不一定是 0–3，常见做法是：对每一维求出数据的最小值 $\min$ 和最大值 $\max$，在 $[\min,\max]$ 上取 $2^b$ 个等距格点，格距为

    $$
    \Delta=\frac{\max-\min}{2^b-1}
    $$

    然后令 code $=\operatorname{round}\left(\frac{x-\min}{\Delta}\right)$，还原值 $\hat{x}=\min+\text{code}\times\Delta$。

    例：某维取值范围 $[-1,1]$，$b=2$，则 $\Delta=2/3$。$x=0.5$ 时 $(0.5+1)/(2/3)=2.25$，四舍五入得 code $=2$，还原值 $-1+2\times\frac{2}{3}=\frac{1}{3}\approx0.333$，误差约 0.167。课件的网格相当于 $\min=0$、$\Delta=1$ 的情形，此时 code 就等于格点坐标本身。

---

### Slide 12 · SQ 的量化过程与 16 倍压缩 { #s12 }

![L18 Slide 12](../assets/slides/L18/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：**Quantization（量化）** 的步骤：

1. 给定一个向量；
2. 在码本里找**最近的向量**（最近的格点）；
3. 用这个格点的**整数坐标**作为 **code**。

例子：图中**红叉**是一个二维实数向量，它落在格点 $(2,2)$ 右上方一点，量化向量就是 $(2,2)$。图中还有一个**绿叉**在格点 $(0,1)$ 右上方，对话框标出它被量化成 $(0,1)$（下一页要用）。左下对话框说：**16 倍压缩 (16x compression)**，每维从 1 个 float（32 bits）变成 2 bits。

!!! example "手算演示：红叉为什么量化成 (2,2)"
    课件没给红叉的具体坐标，从图上目测大约是 $(2.2,2.3)$。计算它到周围 4 个格点的距离：

    | 格点 | 平方距离 | 距离 |
    |---|---|---|
    | $(2,2)$ | $0.2^2+0.3^2=0.13$ | $0.361$ |
    | $(3,2)$ | $0.8^2+0.3^2=0.73$ | $0.854$ |
    | $(2,3)$ | $0.2^2+0.7^2=0.53$ | $0.728$ |
    | $(3,3)$ | $0.8^2+0.7^2=1.13$ | $1.063$ |

    最近的是 $(2,2)$，所以 code $=(2,2)$，二进制 `1010`。

    同理，绿叉目测约 $(0.3,1.3)$。它到 $(0,1)$ 的平方距离是 $0.09+0.09=0.18$，到 $(1,1)$ 和 $(0,2)$ 都是 $0.49+0.09=0.58$，所以量化为 $(0,1)$。

    **捷径**：在规则网格上，“找最近格点”就等于**每一维各自四舍五入**。因为平方距离 $\sum_i(x_i-g_i)^2$ 的各项互不相干，每一项分别取最小即可：$\operatorname{round}(2.2)=2$，$\operatorname{round}(2.3)=2$。

!!! example "手算演示：16 倍压缩"
    - 每维：原来 1 个 float = 32 bits，现在 2 bits，$32/2=16$。
    - 整个二维向量：原来 $2\times32=64$ bits，现在 4 bits，$64/4=16$。

    两种算法结果相同，都是 **16x**。

**误差有多大**：格距为 1 时，每一维的误差最多是半个格距 0.5。二维向量的误差最多是 $\sqrt{0.5^2+0.5^2}\approx0.707$，即点正好落在格子正中央的时候。

!!! warning "易错点"
    - 压缩率是 **32 / 每维 bit 数**，不是“16 个格点所以 16 倍”。这里恰好两者都是 16，换一个例子就不同了：例如 $8\times8$ 网格是每维 3 bits，压缩率为 $32/3\approx10.7$ 倍。
    - code 存的是**格点的整数坐标**（编号），不是原始实数。

---

### Slide 13 · SQ 下的距离计算：用整数近似 { #s13 }

![L18 Slide 13](../assets/slides/L18/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：**Distance Computation（距离计算）**

- Distance(<span style="color:red">red cross</span>, <span style="color:green">green cross</span>) ≈ Distance(<span style="color:red">(2, 2)</span>, <span style="color:green">(0, 1)</span>)，即用两个量化向量之间的距离近似两个原始向量之间的距离；
- **计算更快 (Computation is faster)**。对话框解释：码本里的向量都是**整数值**，而**整数运算比浮点运算快**。

!!! example "手算演示：近似距离与真实距离"
    **用量化向量（整数）算**：

    $$
    d\big((2,2),(0,1)\big)=\sqrt{(2-0)^2+(2-1)^2}=\sqrt{4+1}=\sqrt{5}\approx2.236
    $$

    如果只是比较远近，连根号都不用开，直接比较整数 $5$ 即可。

    **用原始向量算**（沿用目测坐标：红叉 $(2.2,2.3)$，绿叉 $(0.3,1.3)$）：

    $$
    d=\sqrt{(2.2-0.3)^2+(2.3-1.3)^2}=\sqrt{3.61+1.00}=\sqrt{4.61}\approx2.147
    $$

    **相对误差** $=\dfrac{\lvert2.236-2.147\rvert}{2.147}\approx4.14\%$。可见近似得不错，而计算只用到小整数。

**为什么整数更快（补充）**：2-bit 或 8-bit 的小整数占内存少，一次能读进更多向量，CPU 缓存也装得下更多；一条 SIMD 指令能同时处理更多个小整数；整数运算单元也比浮点单元更简单。所以 SQ 同时缓解了两大挑战：空间变小（16 倍），计算变快。

**和后面的联系**：这里**两边都被量化了**（红叉和绿叉都换成格点），对应 [Slide 27](#s27) 的 **Option 1**（算 $o'$ 与 $q'$ 的距离）。

!!! warning "易错点"
    如果网格的格距 $\Delta\neq1$（见 [Slide 11](#s11) 的补充），整数坐标之间的距离要再乘以 $\Delta$（各维格距相同时）才是近似的真实距离。只比较远近时，乘不乘 $\Delta$ 都不影响排序。

!!! tip "考点"
    *In SQ, the distance between two raw vectors is approximated by the distance between their quantized (integer-valued) vectors; computation is faster because operations on integers are faster than operations on floats.*

---

## 乘积量化 (Product Quantization, PQ) { #sec-1-product-quantization }

### Slide 14 · 大纲：接下来讲 PQ { #s14 }

![L18 Slide 14](../assets/slides/L18/s014.jpg){ .slide loading=lazy }

与 [Slide 10](#s10) 同样的大纲，红箭头移到了 **Product Quantization (PQ)**：SQ 讲完了，下面讲 PQ。

---

### Slide 15 · PQ 的核心思想：利用数据分布 { #s15 }

![L18 Slide 15](../assets/slides/L18/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：PQ 的**主要思想是利用数据分布 (data distribution) 来优化向量量化**。

**为什么 SQ 不够好**：SQ 的网格是**均匀铺开**的，不管数据实际集中在哪里。如果数据挤在几小团里，大部分格点附近根本没有数据，这些码字白白浪费了编码空间；数据密集的地方格点又不够密，误差大。PQ 的做法是用 **k-means 聚类**，让码字（质心）**长在数据真正聚集的地方**。

!!! example "手算演示：同样 2 bits，均匀网格 vs. 按数据放码字（1 维示意，补充）"
    设某一维的 6 个数据值为 $\{0.10,0.12,0.14,0.86,0.88,0.90\}$，取值范围 $[0,1]$，都用 2 bits（4 个码字）：

    ```text
    数据:          x  x  x                                     x  x  x
                 0.10 0.12 0.14                             0.86 0.88 0.90
    SQ 均匀码字:  0 ────────────── 1/3 ────────────── 2/3 ────────────── 1
                 (用到)          (没人用)           (没人用)          (用到)
    k-means 码字: 0.10  0.13                                   0.87  0.90
    ```

    - **SQ**：0.10、0.12、0.14 都落到 0，0.86、0.88、0.90 都落到 1。误差分别是 0.10、0.12、0.14、0.14、0.12、0.10，平均 $0.72/6=0.12$。码字 $1/3$ 和 $2/3$ 从来没被用过。
    - **k-means（$k=4$）**：一个稳定的聚类结果是 $\{0.10\}$、$\{0.12,0.14\}$、$\{0.86,0.88\}$、$\{0.90\}$，质心为 0.10、0.13、0.87、0.90。误差分别是 0、0.01、0.01、0.01、0.01、0，平均 $0.04/6\approx0.0067$。

    同样 2 bits，误差小了约 18 倍。这就是“利用数据分布”的威力。

**“乘积”二字的含义（补充）**：PQ 把向量切成 $M$ 段，每段各有 $k$ 个质心。整条向量可选的“组合码字”数等于各段码本的**笛卡尔积 (Cartesian product)**，共 $k^M$ 个，但实际只需存 $M\times k$ 个质心。例如 $M=4$、$k=256$ 时，组合码字有 $256^4=2^{32}\approx4.3\times10^9$ 个，存的却只有 $4\times256=1024$ 个质心。“用很少的存储换来巨大的有效码本”，正是 Product 的由来。

---

### Slide 16 · PQ 流程图：从原始向量到 PQ Code { #s16 }

![L18 Slide 16](../assets/slides/L18/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：一张自上而下的流程图，右侧标注每一层的名字。

1. **Original vector（原始向量）**：一根长长的黄色条。
2. **Segments（分段）**：黄条被等分成 **4 段**，每一段是一个**子向量 (subvector)**。
3. **Clusters（聚类）**：每段下面各有一个小坐标图。第 1 个图标注 “subvector”（黄点，即这一段的子向量）和 “centroids”（红、绿、蓝等彩色点，是这一段码本里的质心）；第 2 个图标注 “closest centroid”（离黄点最近的质心被圈出）。4 个图里被圈出的最近质心依次是**红、绿、蓝、绿**。
4. **Quantized vector（量化向量）**：4 段分别被替换成各自最近质心的颜色，即红、绿、蓝、绿四块。
5. **Reproduction Value (or PQ Code)**：每块下面是一个数字，**50、118、29、47**，合起来标注为 “PQ code”。

**数字的含义**：50、118、29、47 是**每一段里最近质心的编号 (ID)**。第 1 段选了自己码本里的第 50 号质心，第 2 段选了第 118 号，依此类推。原始向量最终只存成 4 个整数 $(50,118,29,47)$。

!!! example "手算演示：这张图大约压缩了多少（推测）"
    编号最大出现了 118，说明每段至少有 119 个质心。工程上最常用 $k=256$，每段 $\log_2256=8$ bits，正好 1 byte。课件没写 $k$，这里是推测。

    - PQ code 长度：$4\text{ 段}\times8\text{ bits}=32$ bits $=4$ B。
    - 假如原始向量是 128 维 float，即 $128\times4=512$ B，压缩率就是 $512/4=128$ 倍。

!!! warning "易错点"
    - 第 2 段和第 4 段都是“绿色”，但编号分别是 118 和 47。**每一段有自己独立的码本**，颜色只是示意“被分到了某个簇”，不同段的“绿色”不是同一个质心。
    - 术语：**PQ code** 是编号序列 $(50,118,29,47)$；**quantized vector** 是把各段的质心拼起来得到的向量，也叫重构向量 (reconstruction)。课件把 “Reproduction Value” 和 “PQ Code” 写在一起，经典 PQ 论文里 reproduction value 通常指质心本身。考试写 “PQ code = the IDs of the closest centroids” 最稳妥。

---

### Slide 17 · PQ 的码本与量化：k-means、log k、32 倍压缩 { #s17 }

![L18 Slide 17](../assets/slides/L18/s017.jpg){ .slide loading=lazy }

**这一页在说什么**

- **Split（切分）**：把一个向量切成若干段（例如**每段 2 维**），对**每一段分别做量化**。
- **Codebook（for a segment，某一段的码本）**：
    - 码本 = 对这一段做 **k-means 聚类**后得到的各簇**质心 (centroids)** 的集合；
    - 因此 **code 长度 = $\log k$**；
    - 例：$k=4$ 时 code 长度 = **2 bits**。
- **Quantization（for a segment，某一段的量化）**：
    - 对一个向量段，找**最近的质心**；
    - 用**质心的 ID** 作为 code；
    - 例：对于<span style="color:green">绿叉</span>，code 是 <span style="color:green">2</span>；
    - **32 倍压缩**：2 个 float → 2 bits。
- 右图 “Codebook of PQ (for a segment)”：4 个椭圆分别是 **Cluster 0、1、2、3**，每个里面有十几个蓝点（这一段的数据子向量），中心各有一个**红点（质心）**。**绿叉**在 **Cluster 2** 椭圆的右下边缘。

!!! note "前置知识：k-means 聚类（L04）"
    k-means 把数据分成 $k$ 个簇，过程如下（详见 [L04 Slide 7](L04-clustering.md#s7)、[Slide 9](L04-clustering.md#s9)）：

    1. 初始化 $k$ 个均值（质心），常用做法是随机挑 $k$ 个数据点；
    2. **分配**：每个点分到离它最近的质心所在的簇；
    3. **更新**：每个质心换成本簇所有点的平均值；
    4. 重复 2–3，直到质心不再变化。

    结果依赖初始化。PQ 里每一段都**单独**跑一次 k-means，得到这一段的 $k$ 个质心。

**逐个数字核对**

- $k=4$：$\log_24=2$ bits，4 个 ID 是 0→`00`，1→`01`，2→`10`，3→`11`。绿叉的 code 2 就是 `10`。
- 32 倍压缩：一段 2 维，原来是 2 个 float，即 $2\times32=64$ bits；现在 2 bits。$64/2=32$。
- 对比 SQ（[Slide 12](#s12)）：SQ 每维 2 bits，只有 16 倍；PQ 每段 2 维只用 2 bits，平均每维 1 bit，32 倍。
- 如果 SQ 也只给这 2 维总共 2 bits，那么每维只有 1 bit，网格是 $2\times2$。它也是 4 个码字，但固定放在网格角上；PQ 的 4 个码字放在数据真正聚集的 4 团中心。**同样的空间，PQ 误差小得多**，这正是 [Slide 20](#s20) 中“高压缩率时 PQ 更好”的原因。

**一般公式**：$D$ 维向量切成 $M$ 段（每段 $D/M$ 维），每段 $k$ 个质心：

$$
\text{PQ code 长度}=M\log_2k\text{ bits},\qquad\text{compression ratio}=\frac{32D}{M\log_2k}
$$

用课件例子核对：一段 $D/M=2$ 维，$k=4$，压缩率 $=\frac{32\times2}{\log_24}=\frac{64}{2}=32$。码本本身要存 $M\times k$ 个质心，每个 $D/M$ 维，共 $k\times D$ 个 float。但码本全库共享、只存一份，所以**算压缩率时通常不计入**（今年 HW3 和 Ex.13 的官方/课堂解答也不计入）。

!!! example "手算演示：完整的 PQ 编码过程（本站自编小例子，与 HW3 Q5 同模板）"
    6 个 4 维数据点，切成 2 段（段 1 = 第 1、2 维，段 2 = 第 3、4 维），每段 k-means 取 $k=2$。约定**质心第一个坐标较小的簇记为 0 号**。

    | 点 | 原始向量 | 段 1 | 段 2 |
    |---|---|---|---|
    | p1 | (1, 2, 2, 9) | (1, 2) | (2, 9) |
    | p2 | (2, 1, 8, 2) | (2, 1) | (8, 2) |
    | p3 | (3, 3, 3, 7) | (3, 3) | (3, 7) |
    | p4 | (8, 9, 1, 8) | (8, 9) | (1, 8) |
    | p5 | (9, 8, 9, 3) | (9, 8) | (9, 3) |
    | p6 | (7, 7, 7, 1) | (7, 7) | (7, 1) |

    **Step 1：段 1 的 k-means。** 初始质心取 p1、p4 的段 1：$m_0=(1,2)$，$m_1=(8,9)$。

    | 点 | 段 1 | 到 $m_0=(1,2)$ 的平方距离 | 到 $m_1=(8,9)$ 的平方距离 | 分到 |
    |---|---|---|---|---|
    | p1 | (1,2) | 0 | 49+49=98 | 0 |
    | p2 | (2,1) | 1+1=2 | 36+64=100 | 0 |
    | p3 | (3,3) | 4+1=5 | 25+36=61 | 0 |
    | p4 | (8,9) | 49+49=98 | 0 | 1 |
    | p5 | (9,8) | 64+36=100 | 1+1=2 | 1 |
    | p6 | (7,7) | 36+25=61 | 1+4=5 | 1 |

    更新质心：

    $$
    m_0=\left(\frac{1+2+3}{3},\frac{2+1+3}{3}\right)=(2,2),\qquad m_1=\left(\frac{8+9+7}{3},\frac{9+8+7}{3}\right)=(8,8)
    $$

    重新分配：到 $(2,2)$ 与 $(8,8)$ 的平方距离依次为 p1: 1 vs 85，p2: 1 vs 85，p3: 2 vs 50，p4: 85 vs 1，p5: 85 vs 1，p6: 50 vs 2。分组不变，**收敛**。段 1 码本：$c^{(1)}_0=(2,2)$，$c^{(1)}_1=(8,8)$。

    **Step 2：段 2 的 k-means。** 初始质心取 p1、p2 的段 2：$m_0=(2,9)$，$m_1=(8,2)$。

    | 点 | 段 2 | 到 $m_0=(2,9)$ 的平方距离 | 到 $m_1=(8,2)$ 的平方距离 | 分到 |
    |---|---|---|---|---|
    | p1 | (2,9) | 0 | 36+49=85 | 0 |
    | p2 | (8,2) | 85 | 0 | 1 |
    | p3 | (3,7) | 1+4=5 | 25+25=50 | 0 |
    | p4 | (1,8) | 1+1=2 | 49+36=85 | 0 |
    | p5 | (9,3) | 49+36=85 | 1+1=2 | 1 |
    | p6 | (7,1) | 25+64=89 | 1+1=2 | 1 |

    更新质心：

    $$
    m_0=\left(\frac{2+3+1}{3},\frac{9+7+8}{3}\right)=(2,8),\qquad m_1=\left(\frac{8+9+7}{3},\frac{2+3+1}{3}\right)=(8,2)
    $$

    重新分配：到 $(2,8)$ 与 $(8,2)$ 的平方距离依次为 p1: 1 vs 85，p2: 72 vs 0，p3: 2 vs 50，p4: 1 vs 85，p5: 74 vs 2，p6: 74 vs 2。分组不变，**收敛**。段 2 码本：$c^{(2)}_0=(2,8)$，$c^{(2)}_1=(8,2)$。

    **Step 3：PQ code。** 每个点的 code 是（段 1 的簇号，段 2 的簇号）：

    | 点 | PQ code | 二进制 | 量化（重构）向量 |
    |---|---|---|---|
    | p1 | (0, 0) | 00 | (2, 2, 2, 8) |
    | p2 | (0, 1) | 01 | (2, 2, 8, 2) |
    | p3 | (0, 0) | 00 | (2, 2, 2, 8) |
    | p4 | (1, 0) | 10 | (8, 8, 2, 8) |
    | p5 | (1, 1) | 11 | (8, 8, 8, 2) |
    | p6 | (1, 1) | 11 | (8, 8, 8, 2) |

    注意 p1 和 p3 的 code 相同，量化后就分不出来了，这就是信息损失。

    **Step 4：压缩率。** 原始向量 $4\times4\text{ B}=16\text{ B}=128$ bits；PQ code $=2\text{ 段}\times\log_22=2$ bits。

    $$
    \text{compression ratio}=\frac{128}{2}=64
    $$

!!! warning "易错点"
    - $\log k$ 以 **2** 为底，$k=2$ 时每段只要 **1 bit**，不是 1 byte。
    - 算压缩率时 **bytes 要先换成 bits**：16 B = 128 bits。常见错误是直接写 16 / 2 = 8。
    - 每段有**自己**的 k-means 和码本，不能把两段放在一起聚类。
    - 簇编号的约定要写清楚。课件从 0 开始编号（Cluster 0–3）；HW3 题目规定“第一个坐标较小的质心为第一个簇”。答题时先声明约定。
    - k-means 的初始化题目若没给，要写出自己选的初始质心，并迭代到分组不再变化。

!!! tip "考点"
    *PQ splits a vector into several segments and performs quantization for each segment. The codebook of a segment is the set of centroids of the clusters produced by k-means clustering, so the code length per segment is $\log_2 k$ bits. For a vector segment, we find the closest centroid and use the ID of that centroid as the code.*

---

### Slide 18 · PQ 的距离估计与权衡 (Distance Estimation & Trade-off) { #s18 }

![L18 Slide 18](../assets/slides/L18/s018.jpg){ .slide loading=lazy }

**这一页在说什么**（右图与上一页相同）

- **Distance estimation（距离估计）**：
    - Distance(<span style="color:green">green</span> cross, **any vector in Cluster 1**)
    - ≈ Distance(<span style="color:green">green</span> cross, **centroid of Cluster 1**)
    - 这个距离**只算一次、可以反复使用** → **效率更高 (Better efficiency!)**。
- **Trade-off（权衡）**：**更多的段、更多的簇 → 更长的 code、更高的精度**。

**怎么理解**：这里把绿叉当作**查询向量的某一段**。Cluster 1 里所有数据向量在这一段都被量化成了同一个质心，所以绿叉到它们的距离都近似为“绿叉到 Cluster 1 质心的距离”。这个值算一次，就能给 Cluster 1 里的所有向量共用。对每段的每个质心各算一次，得到一张**距离表 (lookup table)**，之后每个数据向量只需按它的 code **查表再相加**。

!!! note "前置知识：平方距离可以按段相加；相对误差"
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

!!! example "手算演示：接上页例子，查询 q = (4, 3, 6, 2)"
    **Step 1：建距离表**（只算 $M\times k=2\times2=4$ 次段距离）。$\mathbf{q}^{(1)}=(4,3)$，$\mathbf{q}^{(2)}=(6,2)$。

    | | 质心 0 | 质心 1 |
    |---|---|---|
    | 段 1：$\mathbf{q}^{(1)}=(4,3)$ | 到 $(2,2)$：$2^2+1^2=5$ | 到 $(8,8)$：$4^2+5^2=41$ |
    | 段 2：$\mathbf{q}^{(2)}=(6,2)$ | 到 $(2,8)$：$4^2+6^2=52$ | 到 $(8,2)$：$2^2+0^2=4$ |

    **Step 2：每个点查表相加，再开根号**，并与真实距离对比：

    | 点 | code | 估计平方距离 | 估计距离 $\hat{d}$ | 真实平方距离 | 真实距离 $d$ | 相对误差 |
    |---|---|---|---|---|---|---|
    | p1 | (0,0) | 5+52=57 | 7.55 | 9+1+16+49=75 | 8.66 | 12.82% |
    | p2 | (0,1) | 5+4=9 | 3.00 | 4+4+4+0=12 | 3.46 | 13.40% |
    | p3 | (0,0) | 5+52=57 | 7.55 | 1+0+9+25=35 | 5.92 | 27.62% |
    | p4 | (1,0) | 41+52=93 | 9.64 | 16+36+25+36=113 | 10.63 | 9.28% |
    | p5 | (1,1) | 41+4=45 | 6.71 | 25+25+9+1=60 | 7.75 | 13.40% |
    | p6 | (1,1) | 41+4=45 | 6.71 | 9+16+1+1=27 | 5.20 | 29.10% |

    以 p3 为例写出完整步骤（考试格式）：

    - 原始距离：$d(\mathbf{q},p3)=\sqrt{(4-3)^2+(3-3)^2+(6-3)^2+(2-7)^2}=\sqrt{35}\approx5.92$。
    - 估计距离：p3 的 code 为 $(0,0)$。段 1 平方距离 $(4-2)^2+(3-2)^2=5$，段 2 平方距离 $(6-2)^2+(2-8)^2=52$，所以 $\hat{d}=\sqrt{5+52}=\sqrt{57}\approx7.55$。
    - 相对误差：$\dfrac{\lvert7.5498-5.9161\rvert}{5.9161}\approx27.62\%$。

    **最近邻结果**：按估计距离最近的是 p2（3.00），真实最近邻也是 p2（3.46），找对了。但前 3 名按估计是 $\{p2,p5,p6\}$，按真实是 $\{p2,p6,p3\}$，只对了 2 个。召回率 (recall) $=2/3\approx67\%$，这就是 [Slide 20](#s20) 里“召回率上不去”的含义。

**效率分析**：建表一共算了 4 个段距离。之后每个点只做 **2 次查表 + 1 次加法**，而精确计算要做 4 次减法、4 次平方、3 次加法。一般地：建表约需 $k\times D$ 次运算，一个查询只做一次；此后每个数据向量只需 $M$ 次查表和 $M-1$ 次加法，而精确计算需要约 $3D$ 次浮点运算。库里有 $10^9$ 个向量时，建表的开销可以忽略。这就是“computed once and re-used multiple times”。

**Trade-off 的含义**：

- **段更多**（$M$ 大）：每段维度更少，$k$ 个质心更容易贴近每段的数据，误差变小，但 code 长度 $M\log_2k$ 变长。
- **簇更多**（$k$ 大）：质心更密，误差变小，但每段 code 变长；k-means 训练和建表也更慢。

!!! warning "易错点"
    - **根号只开一次**：先把各段平方距离相加，再开根号。不要每段各开根号再相加。
    - **查询向量用原始值**，只有数据向量被换成质心。这对应 [Slide 27](#s27) 的 **Option 2**，也是今年 Ex.13 课堂解答的做法。如果把 $\mathbf{q}$ 也量化（Option 1），答案会不同。
    - 相对误差的**分母是原始（真实）距离**。
    - 题目要求保留 2 位小数时，中间结果尽量保留更多位，最后再四舍五入。

!!! tip "考点"
    *Distance estimation in PQ: the distance between the query (segment) and any vector in a cluster is approximated by the distance between the query (segment) and the centroid of that cluster. These distances are computed once and re-used for many vectors, giving better efficiency. Trade-off: more segments and more clusters lead to a longer code and higher accuracy.*

---


### ✍️ 练习 · 2026 课堂练习 Ex.13 Q1 · Product Quantization 全流程 { #EX26-25Nov-1 }

<span class="src src-ex26">2026 课堂练习 Ex.13 Q1（25 Nov）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 8](#s8)、[Slide 9](#s9)、[Slide 16](#s16)、[Slide 17](#s17)、[Slide 18](#s18)、[Slide 27](#s27)；k-means 见 [L04 Slide 7](L04-clustering.md#s7)

本题与下面的 [2026 HW3 Q5](#HW26-3-Q5) 是同一题型、不同数据。老师课上完整做过这一道，先吃透它，再做 HW。

!!! note "前置知识：欧氏距离、k-means、bit 与 byte"
    - **欧氏距离 (Euclidean distance)**：$x=(x_1,\dots,x_d)$、$y=(y_1,\dots,y_d)$ 的距离 $\lVert x-y\rVert=\sqrt{(x_1-y_1)^2+\cdots+(x_d-y_d)^2}$。它的**平方**可以按维度分组相加：把 4 维拆成前 2 维和后 2 维，$\lVert x-y\rVert^2=\lVert x^{(1)}-y^{(1)}\rVert^2+\lVert x^{(2)}-y^{(2)}\rVert^2$。PQ 估计距离靠的就是这个性质。
    - **k-means**（[L04 Slide 7](L04-clustering.md#s7)）：先猜 k 个均值；把每个点分给最近的均值；把每个均值更新为该簇所有点的平均；重复直到均值不再变化。**质心 (centroid)** = 簇内各点逐维取平均。
    - **bit 与 byte**：1 byte = 8 bits。k 个质心要用 $\log_2 k$ 个 bit 编号（k = 2 → 1 bit，k = 4 → 2 bits，[Slide 17](#s17)）。
    - **相对误差 (relative error)**：$\dfrac{\lvert\text{估计值}-\text{真实值}\rvert}{\text{真实值}}$，分母是**真实值**。

!!! question "题目（据老师答案重构）"
    *（Ex.13 的题目纸没有收进材料。下面的点坐标由老师算质心时写出的各坐标之和及两张散点图还原，查询点 q 来自 (e) 小题；题目结构和措辞参照同题型的 2026 HW3 Q5，原题措辞可能略有不同。）*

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
    **思路（[Slide 16](#s16)–[Slide 18](#s18)）**：PQ 的流程是“切段 → 每段各自做 k-means 得到 codebook → 每个点每段记下最近质心的编号 → 用质心代替原向量估计距离”。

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

    老师把段 1 的 8 个点画在 d1–d2 平面上：a、b、c、d 挤在左下角 (1~3, 1~3)，e、f、g、h 挤在右上角 (7~9, 7~9)，两团分得很开，所以直接分成两簇：

    - Cluster 0：{a, b, c, d}
    - Cluster 1：{e, f, g, h}

    $$
    \text{centroid of cluster 0}=\left(\frac{3+2+1+3}{4},\ \frac{3+2+2+1}{4}\right)=(2.25,\ 2)
    $$

    $$
    \text{centroid of cluster 1}=\left(\frac{8+7+8+9}{4},\ \frac{8+9+7+8}{4}\right)=(8,\ 8)
    $$

    为什么这就是 k-means 的结果：拿这两个质心再做一次“分配”，左下角每个点都离 (2.25, 2) 近、右上角每个点都离 (8, 8) 近，分配不变，均值也不变，k-means 已收敛（[L04 Slide 7](L04-clustering.md#s7) 的停止条件）。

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

    对照 [Slide 17](#s17) 的 “32x compression: 2 floats → 2 bits”：那里每段 2 个 float（64 bits）压成 2 bits（k = 4）。本题每段 2 个 float 压成 1 bit，所以是 64 倍。codebook（4 个质心）只存一份，所有点共享，不计入每个向量的压缩比。

    **(e)(i) 原始距离**

    $$
    \text{original distance}=\sqrt{(5-3)^2+(2-3)^2+(7-3)^2+(3-8)^2}=\sqrt{4+1+16+25}=\sqrt{46}=6.78233
    $$

    **(e)(ii) PQ 估计距离**

    a 的 PQ code 是 (0, 0)，所以用段 1 的 cluster 0 质心 (2.25, 2) 和段 2 的 cluster 0 质心 (2.75, 8) 代替 a。**q 保持原始坐标不量化**，即 [Slide 27](#s27) 的 Option 2：“Compute the distance between o′ and q”；[Slide 18](#s18) 写作 Distance(query, any vector in Cluster) ≈ Distance(query, centroid of Cluster)。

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

    为什么是“各段平方和相加、最后统一开一次根号”：前置知识里说过，欧氏距离的平方可以按段相加。

    **(e)(iii) 相对误差**

    $$
    \text{relative error}=\frac{\lvert 7.115125-6.78233\rvert}{6.78233}=\frac{0.332795}{6.78233}=4.91\%
    $$

    **最终答案**：(a) (2.25, 2)、(8, 8)；(b) (2.75, 8)、(9, 2.75)；(c) 见表；(d) 64；(e) 6.78233、7.115125、4.91%。

    **考场标准答法（English）**：Split each vector into two 2-d segments and run k-means (k = 2) on each segment. Segment 1: cluster 0 = {a, b, c, d} with centroid (2.25, 2), cluster 1 = {e, f, g, h} with centroid (8, 8). Segment 2: cluster 0 = {a, d, e, f} with centroid (2.75, 8), cluster 1 = {b, c, g, h} with centroid (9, 2.75). The PQ code of a point is the pair of cluster IDs. Compression ratio = (4 × 4 × 8 bits)/(2 bits) = 64. The estimated distance replaces a by the centroids of its codes: $\sqrt{(5-2.25)^2+0^2+(7-2.75)^2+(3-8)^2}=7.115125$, so the relative error is |7.115125 − 6.78233|/6.78233 = 4.91%.

!!! warning "易错点"
    - 压缩比要先把 byte 换成 bit：16 bytes = 128 bits，128 / 2 = 64。不要算成 16 / 2 = 8。
    - 估计距离的正确顺序是：各段**平方**距离相加，再开**一次**根号。不要每段各开根号再相加。
    - q 不量化，只把数据点 a 换成它所属簇的质心（Option 2）。
    - 相对误差的分母是**原始（真实）距离**。
    - 中间结果多保留几位（老师保留到 6 位小数），最后再四舍五入，否则百分比会偏。


### ✍️ 练习 · 2026 HW3 Q5 · Product Quantization：codebook、PQ code、压缩比与距离估计 { #HW26-3-Q5 }

<span class="src src-hw26">2026 HW3 Q5（20 Marks）</span> <span class="ans ans-site">本站解答（无官方答案）</span> 知识点：[Slide 8](#s8)、[Slide 9](#s9)、[Slide 17](#s17)、[Slide 18](#s18)、[Slide 27](#s27)；k-means 见 [L04 Slide 7](L04-clustering.md#s7)–[Slide 9](L04-clustering.md#s9)

做法完全照搬老师在 [2026 课堂练习 Ex.13 Q1](#EX26-25Nov-1) 的示范。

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

    *（原题 “4-dimenional” 的拼写错误照录。）*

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

    题目没有指定初始质心。按 [L04 Slide 9](L04-clustering.md#s9) “randomly choose k of the examples”，下面取两个数据点作初始质心，把 k-means 的每一轮写出来（表中是**距离的平方**，比较大小时不必开根号）。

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

    （两段的数据都明显分成两团，各 4 个点。只要两个初始质心分别落在两团里，结果都一样；老师在 Ex.13 中就是看图直接分簇的。）

    **(c) PQ code**

    沿用老师 Ex.13 的写法，簇编号从 0 开始：第一个簇 = 0，第二个簇 = 1（[Slide 17](#s17) 也是 Cluster 0, 1, …）。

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

    e 的 PQ code 是 (0, 0)：段 1 用质心 (5.50, 16.00)，段 2 用质心 (4.50, 4.00)。q 保持原始坐标（与老师 Ex.13 相同，即 [Slide 27](#s27) 的 Option 2）。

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

    （巧合：数据不同，相对误差也是 4.91%，和 Ex.13 一样。）

    **自查**

    - 质心：段 1 各分量之和 22、64、72、22，除以 4 得 5.5、16、18、5.5 ✓；段 2 各分量之和 18、16、64、64，除以 4 得 4.5、4、16、16 ✓。
    - 收敛：第 2 轮每个点到自己簇质心的距离平方 ≤ 8，到另一质心 ≥ 200，分配稳定 ✓。
    - 距离：$64+100+16+4=184$ ✓；$8.5^2=72.25$，$5.5^2=30.25$ ✓；$\sqrt{184}=13.5647$，$\sqrt{202.5}=14.2302$ ✓。
    - 估计距离比真实距离大：e 的段 1 (6, 16) 被换成 (5.5, 16)，离 q 的 (14, 6) 稍远一点；段 2 (6, 6) 被换成 (4.5, 4)，离 q 的 (10, 4) 也远一点。两段的平方距离分别从 164 → 172.25、20 → 30.25，方向一致 ✓。

    **考场标准答法（English）**

    (a) Initial centroids (8, 16) and (18, 8). After assignment, cluster 1 = {a, b, e, h} and cluster 2 = {c, d, f, g}. The updated centroids are (5.50, 16.00) and (18.00, 5.50), and reassignment does not change the clusters, so k-means converges. (b) Initial centroids (6, 6) and (16, 16). Cluster 1 = {e, f, g, h} with centroid (4.50, 4.00) and cluster 2 = {a, b, c, d} with centroid (16.00, 16.00), which is stable. (c) a, b: (0, 1); c, d: (1, 1); e, h: (0, 0); f, g: (1, 0), using ID 0 for the first cluster and ID 1 for the second. (d) Each vector takes 4 × 4 bytes = 128 bits and each PQ code takes 2 × log₂2 = 2 bits, so the compression ratio is 64. (e)(i) $\sqrt{184}=13.56$. (ii) $\sqrt{(14-5.5)^2+(6-16)^2+(10-4.5)^2+(4-4)^2}=\sqrt{202.5}=14.23$. (iii) |14.23 − 13.56|/13.56 = 4.91% (computed with unrounded values).

!!! warning "易错点"
    - **“Please show your steps”**：要写出初始质心、每一轮的分配和质心更新，并说明“分配不再变化 → 收敛”。只写最终质心会被扣分。
    - **簇的编号**：题目规定第一个坐标较小的质心是第一个簇。段 2 中 {e, f, g, h} 的质心 (4.50, 4.00) 第一个坐标更小，所以它是第一个簇，不要按点的字母顺序编号。
    - **压缩比**：先换算成 bit，128 bits / 2 bits = 64。常见错误是用 byte 算（16 / 2 = 8），或者把 codebook 的大小也算进去。
    - **估计距离**：各段平方和相加后再开一次根号；q 用原始坐标，只把 e 换成质心。若把 q 也量化（Option 1），会得到 $\sqrt{266.5}\approx16.32$，与老师示范的做法不一致。
    - **小数位**：题目要求保留 2 位小数。相对误差建议用未四舍五入的距离计算（老师在 Ex.13 中也保留了 6 位）：得 4.91%。若用 14.23 和 13.56 直接算会得到约 4.94%，必要时注明计算方式。

## SQ 与 PQ 的比较 { #sec-1-sq-vs-pq }

### Slide 19 · 大纲：比较 { #s19 }

![L18 Slide 19](../assets/slides/L18/s019.jpg){ .slide loading=lazy }

同一大纲第三次出现，红箭头指向 **Comparison**：SQ、PQ 都讲完了，下面比较两者。

---

### Slide 20 · SQ vs PQ：空间–误差权衡表 { #s20 }

![L18 Slide 20](../assets/slides/L18/s020.jpg){ .slide loading=lazy }

**这一页在说什么**

- **Scalar Quantization (SQ)**：在**低压缩率**时有效；在**高压缩率**时效果不好。
- **Product Quantization (PQ)**：在**高压缩率**时比 SQ 好；在**低压缩率**时比 SQ 差；**没有理论保证 (no theoretical guarantee)**。例如在 **MSong** 数据集上，基于估计距离找最近邻，**召回率达不到 60%**。
- 表格 “**Space-error trade-offs**”，每格是误差（粗体表示该行较好的方法）：

| 压缩率 (Compression Rate) | SQ 误差 | PQ 误差 | 每行更好的 |
|---|---|---|---|
| 4x | **0.05% – 0.2%** | 0.2% – 0.5% | SQ |
| 8x | 1% – 10% | **1% – 2%** | PQ |
| 16x | 20% – 50% | **2% – 5%** | PQ |
| 32x | 100% | **5% – 10%** | PQ |

**怎么读这张表**：压缩率 = 32 / 每维平均 bit 数。

| 压缩率 | 每维平均 bits | SQ 每维取值个数 $2^b$ |
|---|---|---|
| 4x | $32/4=8$ | 256 |
| 8x | $32/8=4$ | 16 |
| 16x | $32/16=2$ | 4（即 [Slide 11](#s11) 的网格） |
| 32x | $32/32=1$ | 2 |

- **SQ 列**：每维取值个数随压缩率增大急剧减少（256 → 16 → 4 → 2）。到 32x 时每维只剩 2 个取值，估计距离基本失效，误差 100%。表里的“误差”应指估计距离的相对误差（推测，课件未定义）。
- **PQ 列**：误差增长平缓（0.2% → 10%），因为码字按数据分布摆放，同样的 bit 用得更有效（见 [Slide 15](#s15) 的例子）。
- 每一列都是压缩率越高误差越大，这就是 space–error trade-off（[Slide 9](#s9)）。

**为什么低压缩率时 PQ 反而不如 SQ（推测）**：课件没解释。一个合理的理解是：低压缩率意味着每维要分到很多 bit，比如 4x 是每维 8 bits。SQ 只要每维 256 个等距格点就已经非常精确；PQ 若要达到同样的 bit 数，每段需要极多的质心（例如每段 2 维、16 bits，就是 $k=2^{16}=65536$ 个质心），k-means 训练和距离表都难以承受，实际中只能采用较小的 $k$ 配合更短的段，优势就发挥不出来。

!!! note "前置知识：召回率 (recall)"
    在最近邻搜索中，设真实的前 $K$ 个最近邻集合为 $T$，算法返回的 $K$ 个结果为 $R$，则

    $$
    \text{recall}=\frac{\lvert R\cap T\rvert}{\lvert T\rvert}
    $$

    例如 [Slide 18](#s18) 的例子中前 3 名对了 2 个，recall $=2/3$。

**“没有理论保证”什么意思**：PQ 的估计误差取决于数据长什么样、k-means 收敛到哪里，没有一个“误差不超过多少”的数学界。在某些数据集上误差可能很大。**MSong** 是音频特征数据集（补充：常用版本是 420 维）。课件说在 MSong 上直接按 PQ 估计距离排序找最近邻，召回率连 60% 都达不到，也就是真正的近邻有四成以上找不回来。下一节的 RaBitQ 正是要解决“没有理论保证”这个问题。

!!! tip "考点"
    - *SQ is effective for low compression rates but does not work well for high compression rates.*
    - *PQ is better than SQ for high compression rates but worse than SQ for low compression rates; PQ has no theoretical guarantee on the estimated distances (e.g., on the MSong dataset, nearest neighbor search based on the estimated distances cannot reach a recall of 60%).*
    - 能根据压缩率反推每维 bit 数：$b=32/\text{rate}$。

---

## RaBitQ：近年的量化新方法 { #sec-1-rabitq }

### Slide 21 · RaBitQ 简介 (Recent Advance of Quantization) { #s21 }

![L18 Slide 21](../assets/slides/L18/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：量化的最新进展 **RaBitQ**。

- 对估计距离**有理论上的误差界 (theoretical bounds on estimated distances)**：
    - 在不同压缩率下都**渐近最优 (asymptotically optimal)**。
- 在**所有压缩率**下，space–error trade-off 都**优于 SQ 和 PQ**。
- **RaBitQ（每维 1 bit）**：**32 倍压缩率**。

**逐点解释**

- **理论误差界**：正好对应 PQ 的短板“no theoretical guarantee”（[Slide 20](#s20)）。RaBitQ 能证明：估计距离的误差以很高的概率不超过某个随维度变小的界，见 [Slide 26](#s26)。
- **渐近最优（补充）**：当维度很大时，在同样的 bit 数下，它的误差界在数量级上已经达到理论上能达到的最好水平，不可能再有数量级上的改进。
- **1 bit/维 → 32x**：每维从 32 bits 的 float 变为 1 bit，$32/1=32$。这和 [Slide 8](#s8) 的“1024 维、4096 B → 128 B”正好一致。

**背景（补充）**：RaBitQ 由 Jianyang Gao 与 Cheng Long 提出，发表于 SIGMOD 2024。名字可理解为 Randomized + Bit + Quantization（推测）。

!!! tip "考点"
    *RaBitQ achieves theoretical error bounds on the estimated distances (asymptotically optimal) and performs better than SQ and PQ in the space–error trade-off across all compression rates. With 1 bit per dimension it achieves a 32x compression rate.*

---

### Slide 22 · RaBitQ 的两大思想之一：量化 { #s22 }

![L18 Slide 22](../assets/slides/L18/s022.jpg){ .slide loading=lazy }

**RaBitQ 的两个关键思想 (Two Key Ideas)**：**量化 (Quantization)** 和**快速计算 (Fast Computation)**。黄色虚线圈住了 “Quantization”，表示下一页先讲 RaBitQ 怎么量化。

---

### Slide 23 · RaBitQ 的量化：单位球面 + 超立方体顶点 + 随机旋转 { #s23 }

![L18 Slide 23](../assets/slides/L18/s023.jpg){ .slide loading=lazy }

**这一页在说什么：Major Idea（主要思想）**

1. **把所有原始向量归一化到单位球面上 (normalize all raw vectors to the unit sphere)**；
2. **取超立方体 (hypercube) 的顶点作为码本**，这些顶点**均匀地分布在单位超球面 (unit hypersphere) 上**；
3. **把每个向量乘以一个随机正交矩阵 (random orthogonal matrix) 来旋转**；
4. 码本中向量的**每一维只需 1 bit** 表示；
5. ⇒ **32 倍压缩**：每维 1 个 float → 每维 1 bit。

**左图（二维示意）**：一个以 $c$ 为圆心、半径为 1 的蓝色圆，横轴上标着 $-1$ 和 $1$。右上方的蓝点 $o_r$ 是原始数据向量，从 $c$ 出发的虚线与圆的交点（红点）是归一化后的 $o$；左上方的蓝点 $q_r$ 是原始查询向量，对应的红点是归一化后的 $q$。也就是说，把每个向量相对于中心 $c$ 的**方向**保留下来，长度统一缩放为 1。

**右图（三维码本）**：一个紫色立方体放在坐标系中央，它的 **8 个顶点**（黑点）恰好落在外面那个粉色球面上，标注 “Codebook for RaBitQ (in 3-dimensional space)”。右上角的两个骰子和一条弯箭头表示“随机旋转”。

!!! note "前置知识：单位向量、内积、正交矩阵、超立方体"
    - **范数与单位向量**：$\lVert\mathbf{x}\rVert=\sqrt{\sum_ix_i^2}$。$\lVert\mathbf{x}\rVert=1$ 的向量叫单位向量，它们构成单位（超）球面。**归一化**：$\mathbf{x}/\lVert\mathbf{x}\rVert$。
    - **内积 (inner product)**：$\langle\mathbf{x},\mathbf{y}\rangle=\sum_ix_iy_i$。对两个单位向量，$\lVert\mathbf{x}-\mathbf{y}\rVert^2=2-2\langle\mathbf{x},\mathbf{y}\rangle$，所以**距离越小 ⇔ 内积越大**。
    - **正交矩阵 (orthogonal matrix)**：满足 $P^{T}P=I$ 的方阵。用它乘向量相当于**旋转**（或镜像），**不改变长度和内积**：$\langle P\mathbf{x},P\mathbf{y}\rangle=\langle\mathbf{x},\mathbf{y}\rangle$。**随机正交矩阵**就是“随机选一个旋转方向”。
    - **超立方体 (hypercube)**：正方形（2 维）、立方体（3 维）推广到 $D$ 维，有 $2^D$ 个顶点。把它放在原点中心、缩放到顶点都在单位球面上，顶点坐标就是

        $$
        \left(\pm\frac{1}{\sqrt{D}},\pm\frac{1}{\sqrt{D}},\dots,\pm\frac{1}{\sqrt{D}}\right)
        $$

        长度为 $\sqrt{D\times\frac{1}{D}}=1$，确实在单位球面上。

**逐个数字核对**

- 三维：顶点是 $(\pm\frac{1}{\sqrt3},\pm\frac{1}{\sqrt3},\pm\frac{1}{\sqrt3})\approx(\pm0.577,\pm0.577,\pm0.577)$，共 $2^3=8$ 个，与右图立方体的 8 个顶点一致。
- 每个顶点由每一维的**正负号**唯一确定，每一维的正负号只需 **1 bit**（1 表示 +，0 表示 −），所以 $D$ 维向量只要 $D$ bits，压缩率 $32D/D=32$。

**为什么这样设计**

1. **为什么归一化**：把长度信息单独存一个数（补充：$\lVert o_r-c\rVert$ 存成一个 float），剩下的方向都在单位球面上。这样码本只需覆盖球面，不必覆盖整个空间。
2. **为什么用超立方体顶点**：
    - 它们均匀对称地分布在球面上，没有哪个方向特别吃亏（经过随机旋转之后）；
    - **找最近码字极其简单**：对单位向量 $o$，最近的顶点就是使 $\langle o,\bar{x}\rangle=\sum_io_i\bar{x}_i$ 最大的顶点。由于 $\bar{x}_i=\pm\frac{1}{\sqrt D}$，只要让每一项都取正，即 **$\bar{x}_i$ 与 $o_i$ 同号**。所以量化 = **取每一维的符号**，几乎没有计算量；
    - 码本有 $2^D$ 个码字（$D=1024$ 时是 $2^{1024}$ 个），但**完全不用存**，因为它由符号规则隐式给出。相比之下，PQ 必须存所有质心。
3. **为什么要随机旋转**：没有旋转时，码本是“对齐坐标轴”的，某些方向会特别吃亏。例如 $o=(1,0,\dots,0)$，最近顶点与它的内积只有 $\frac{1}{\sqrt D}$，$D=1024$ 时只有 0.031，量化得很差；而一般方向的向量能达到约 0.8（[Slide 26](#s26)）。先乘一个随机正交矩阵，任何固定的向量都被转到一个“随机方向”，于是**每个向量在概率意义上都表现得像典型情况**。这是能证明理论误差界的关键。旋转不改变距离和内积，所以不影响正确性。

!!! example "手算演示：二维的 RaBitQ 量化"
    设中心 $c=(1,1)$，原始数据向量 $o_r=(4,5)$。

    1. **归一化**：$o_r-c=(3,4)$，$\lVert o_r-c\rVert=\sqrt{9+16}=5$，所以 $o=(3,4)/5=(0.6,0.8)$，在单位圆上。
    2. **（旋转略，假设 $P=I$）取符号**：两维都为正，bits = `11`。
    3. **量化向量**：$\bar{x}=\left(\frac{1}{\sqrt2},\frac{1}{\sqrt2}\right)\approx(0.7071,0.7071)$。
    4. **量化好坏**：$\langle o,\bar{x}\rangle=0.6\times0.7071+0.8\times0.7071=1.4\times0.7071\approx0.990$，非常接近 1。对应距离 $\lVert o-\bar{x}\rVert=\sqrt{2-2\times0.990}\approx0.142$。
    5. **存储**：2 bits，外加一个 float 存长度 5（补充）。

??? info "补充：有了 bits，距离怎么估计（来自 RaBitQ 论文，考试不要求推导）"
    令 $\mathbf{a}=o_r-c$，$\mathbf{b}=q_r-c$，归一化后 $o=\mathbf{a}/\lVert\mathbf{a}\rVert$，$q=\mathbf{b}/\lVert\mathbf{b}\rVert$。展开平方距离：

    $$
    \begin{aligned}
    \lVert o_r-q_r\rVert^2&=\lVert\mathbf{a}-\mathbf{b}\rVert^2=\lVert\mathbf{a}\rVert^2+\lVert\mathbf{b}\rVert^2-2\langle\mathbf{a},\mathbf{b}\rangle\\
    &=\lVert o_r-c\rVert^2+\lVert q_r-c\rVert^2-2\lVert o_r-c\rVert\cdot\lVert q_r-c\rVert\cdot\langle o,q\rangle
    \end{aligned}
    $$

    两个长度都是已知的数，**唯一要估计的是单位向量的内积 $\langle o,q\rangle$**。RaBitQ 用

    $$
    \langle o,q\rangle\approx\frac{\langle\bar{x},q\rangle}{\langle\bar{x},o\rangle}
    $$

    来估计，其中 $\langle\bar{x},o\rangle$ 在建库时就算好存起来。论文证明这个估计是无偏的，误差界见 [Slide 26](#s26)。

    **接上例**：取 $q_r=(-2,2)$，$q_r-c=(-3,1)$，长度 $\sqrt{10}$，$q=(-3,1)/\sqrt{10}$。

    - 真实值：$\langle o,q\rangle=\frac{(3)(-3)+(4)(1)}{5\sqrt{10}}=\frac{-5}{5\sqrt{10}}\approx-0.316$；真实距离 $\lVert(4,5)-(-2,2)\rVert=\sqrt{36+9}=\sqrt{45}\approx6.708$。代入上式核对：$25+10-2\times5\times\sqrt{10}\times(-0.316)=25+10+10=45$。✓
    - 估计值：$\langle\bar{x},q\rangle=\frac{-3+1}{\sqrt2\sqrt{10}}\approx-0.447$，除以 $\langle\bar{x},o\rangle\approx0.990$ 得 $-0.452$。估计平方距离 $35-2\times5\sqrt{10}\times(-0.452)\approx49.29$，估计距离约 $7.02$，相对误差约 4.7%。

    二维时误差还比较明显，维度越高误差越小（[Slide 26](#s26)）。

!!! tip "考点"
    *RaBitQ quantization: normalize all raw vectors onto the unit sphere; use the vertices of a hypercube, which are evenly spread on the unit hypersphere, as the codebook; rotate the vectors by multiplying each with a random orthogonal matrix. Each dimension of a codebook vector can be represented with 1 bit, giving 32x compression (1 float per dimension → 1 bit per dimension).*

!!! warning "易错点"
    - RaBitQ 的码本**不是**通过聚类学出来的，与数据分布无关（PQ 才用 k-means）。它靠“归一化 + 随机旋转”来保证效果。
    - 32x 指的是每维 1 bit。不要和 PQ 例子的 32x（2 个 float → 2 bits，[Slide 17](#s17)）混为同一种机制：两者数字相同，但原理不同。

---

### Slide 24 · RaBitQ 的两大思想之二：快速计算 { #s24 }

![L18 Slide 24](../assets/slides/L18/s024.jpg){ .slide loading=lazy }

与 [Slide 22](#s22) 同样的“Two Key Ideas”页，这次黄色虚线圈住了 **Fast Computation（快速计算）**：量化讲完了，接下来讲 RaBitQ 怎样快速算距离。

---

### Slide 25 · 快速计算的两个 Idea { #s25 }

![L18 Slide 25](../assets/slides/L18/s025.jpg){ .slide loading=lazy }

**RaBitQ (Fast Computation)** 有两个思想：

- **Idea 1（Small-Error Information，小误差信息）**：利用“估计误差很小、而且有界”这一信息（[Slide 26](#s26)）；
- **Idea 2（Direct Distance Computation from Query Vector，直接从查询向量计算距离）**：查询向量不必先量化，直接和量化后的数据向量算距离（[Slide 27](#s27)）。

---

### Slide 26 · Idea 1：小误差信息（测度集中现象） { #s26 }

![L18 Slide 26](../assets/slides/L18/s026.jpg){ .slide loading=lazy }

**这一页在说什么**

- 左上粉框：**Idea 1 (Small-Error Information)**。
- 蓝色粗体：**“Concentration of measure” phenomenon（测度集中现象）**。
- 下一行是公式 **Error = $O(\cdot)$**。原图这一行被下方对话框遮住了大半，只露出 “Error = O( 1 …”。结合 RaBitQ 的理论结果，应为 **Error = $O(1/\sqrt{D})$**，$D$ 是维度（推测）。
- 对话框：**我们利用这个小误差信息来优化量化过程 (We make use of this small-error information to optimize the quantization process)**。

!!! note "前置知识：大 O 记号"
    $f(D)=O(g(D))$ 表示当 $D$ 变大时，$f(D)$ 最多按 $g(D)$ 的速度增长（相差一个常数倍）。$O(1/\sqrt{D})$ 表示误差随维度增大而缩小：维度变为原来的 4 倍，误差大约缩到一半。

**测度集中 (concentration of measure) 是什么**：在高维空间里，由许多独立小量“平均”出来的量，会**非常集中在它的平均值附近**，波动只有 $1/\sqrt{D}$ 量级。直观类比：抛 4 次硬币，正面比例可能是 0%–100%；抛 10000 次，正面比例几乎一定在 49%–51% 之间。

!!! example "手算演示：为什么误差是 $1/\sqrt{D}$ 量级（补充，帮助理解）"
    看 [Slide 23](#s23) 里的量化质量 $\langle\bar{x},o\rangle$，即单位向量与它最近顶点的内积。由于 $\bar{x}_i=\operatorname{sign}(o_i)/\sqrt{D}$：

    $$
    \langle\bar{x},o\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}\lvert o_i\rvert
    $$

    随机旋转后，$o$ 相当于球面上随机的方向，每个 $o_i$ 近似服从均值 0、标准差 $1/\sqrt{D}$ 的正态分布。由概率论可得，$\langle\bar{x},o\rangle$ 的平均值约为 $\sqrt{2/\pi}\approx0.798$，波动（标准差）约为 $0.603/\sqrt{D}$：

    | 维度 $D$ | 4 | 16 | 1024 |
    |---|---|---|---|
    | 波动 $\approx0.603/\sqrt{D}$ | 0.30 | 0.15 | 0.019 |

    维度越高，每个向量的量化质量都几乎一样，都约为 0.8，误差可预测且很小。这就是“1 bit/维也够用”的原因。[Slide 23](#s23) 的二维例子（0.990 和 0.707 相差很大）正是低维时波动大的体现。

**“利用小误差信息”怎么用（补充，推测性解释）**：既然估计距离的误差有可计算的界，就能给每个估计值配一个置信区间。查询时，如果某个候选向量的估计距离**下界**都已经比当前找到的第 $k$ 近距离还大，就可以放心跳过它；只有落在“不确定区间”里的少数候选才需要用原始向量重新精确计算（re-ranking）。这样既快，又能保证召回率，正好弥补了 PQ “无理论保证”的问题。

!!! tip "考点"
    *Idea 1 (small-error information): due to the "concentration of measure" phenomenon in high-dimensional space, the error of the estimated distance is small, of order $O(1/\sqrt{D})$, and this small-error information is used to optimize the quantization process.*

---

### Slide 27 · Idea 2：直接用原始查询向量计算距离 { #s27 }

![L18 Slide 27](../assets/slides/L18/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：**Idea 2 (Direct Distance Computation from Query Vector)**

- **Distance Computation**：给定两个向量，即**数据向量 $o$** 和**查询向量 $q$**，我们要算 $o$ 和 $q$ 之间的距离。
- **Quantization**：$o$ → 量化向量 $o'$；$q$ → 量化向量 $q'$。
- **Possible Approaches（两种做法）**：
    - **Option 1**：计算 $o'$ 和 $q'$ 之间的距离（两边都量化）；
    - **Option 2**：计算 $o'$ 和 $q$ 之间的距离（只量化数据向量，查询保持原样）→ 对话框：**Faster computation!（计算更快！）**

**两种做法和前面的对应关系**

| | Option 1：$d(o',q')$ | Option 2：$d(o',q)$ |
|---|---|---|
| 查询要不要先量化 | 要 | 不要 |
| 课件中的例子 | SQ 的红叉 / 绿叉都换成格点（[Slide 13](#s13)） | PQ 的查询段直接和质心比（[Slide 18](#s18)） |
| 误差来源 | $o$ 和 $q$ 都有量化误差 | 只有 $o$ 有量化误差 |
| 文献中的名称（补充） | 对称距离计算 (SDC) | 非对称距离计算 (ADC) |

**为什么 Option 2 更快（课件只写了结论，以下为本站解释，推测）**

1. **省去量化查询这一步**：每来一个查询，Option 1 都要先把 $q$ 量化成 $q'$；Option 2 直接计算。
2. **对 1-bit 码可以只做加法**：在 RaBitQ 中 $\bar{x}_i=(2b_i-1)/\sqrt{D}$，$b_i\in\{0,1\}$ 是存储的 bit。于是

    $$
    \langle\bar{x},q\rangle=\frac{1}{\sqrt{D}}\sum_{i=1}^{D}(2b_i-1)q_i=\frac{1}{\sqrt{D}}\left(2\sum_{i:\,b_i=1}q_i-\sum_{i=1}^{D}q_i\right)
    $$

    $\sum_iq_i$ 对每个查询只算一次；对每个数据向量，只需把 bit 为 1 的那些位置上的 $q_i$ **加起来**，**完全不需要乘法**。
3. **额外好处（补充）**：只有一边有误差，估计通常也更准。

!!! example "手算演示：只用加法算内积（$D=4$）"
    设查询（单位向量）$q=(0.5,-0.1,0.7,0.5)$，核对 $0.25+0.01+0.49+0.25=1$；数据向量 $o=(0.7,0.1,0.1,-0.7)$ 存的 bits 为符号 `1110`，即 $\bar{x}=(0.5,0.5,0.5,-0.5)$，因为 $1/\sqrt4=0.5$。

    - **直接乘**：$\langle\bar{x},q\rangle=0.25-0.05+0.35-0.25=0.30$。
    - **只用加法**：bit 为 1 的位置是第 1、2、3 维，$\sum_{b_i=1}q_i=0.5-0.1+0.7=1.1$；$\sum_iq_i=1.6$。所以 $\langle\bar{x},q\rangle=\frac{2\times1.1-1.6}{2}=\frac{0.6}{2}=0.30$。✓

    两种算法结果一致，后者只用了加减法和一次除以常数。

!!! tip "考点"
    - *Option 1 computes the distance between the quantized vectors $o'$ and $q'$; Option 2 computes the distance between $o'$ and the raw query vector $q$ directly, which gives faster computation (no need to quantize the query, and the computation with the binary code needs only additions).*
    - PQ 计算题里的 “estimated distance” 按 **Option 2** 算：查询用原始坐标，数据点换成所属质心（[Slide 18](#s18)）。

---

### Slide 28 · 回顾：两大思想 { #s28 }

![L18 Slide 28](../assets/slides/L18/s028.jpg){ .slide loading=lazy }

再次列出 RaBitQ 的 **Two Key Ideas**：**Quantization**（[Slide 23](#s23)：归一化到单位球、超立方体顶点码本、随机旋转、1 bit/维）和 **Fast Computation**（[Slide 26](#s26)：小误差信息、$O(1/\sqrt{D})$；[Slide 27](#s27)：直接用原始查询算距离）。两项都不再高亮，表示讲解结束，下一页给出总结和实验结果。

---

### Slide 29 · RaBitQ 总结与实验结果 (Summary and Results) { #s29 }

![L18 Slide 29](../assets/slides/L18/s029.jpg){ .slide loading=lazy }

**这一页在说什么**：**RaBitQ 在所有压缩率下的 space–accuracy trade-off 都优于 SQ 和 PQ (across all compression rates)**。表格 “Space-error trade-offs”：前两列与 [Slide 20](#s20) 相同（下划线标出 SQ、PQ 中较好的一个），新增 **RaBitQ** 列（粗体，每行最好）。

| 压缩率 | SQ | PQ | **RaBitQ** | RaBitQ 比 SQ/PQ 中较好者小多少 |
|---|---|---|---|---|
| 4x | <u>0.05% – 0.2%</u> | 0.2% – 0.5% | **0.02% – 0.04%** | 比 SQ 小约 2.5–5 倍 |
| 8x | 1% – 10% | <u>1% – 2%</u> | **0.2% – 0.5%** | 比 PQ 小约 4–5 倍 |
| 16x | 20% – 50% | <u>2% – 5%</u> | **1%** | 比 PQ 小约 2–5 倍 |
| 32x | 100% | <u>5% – 10%</u> | **2% – 3%** | 比 PQ 小约 2.5–3.3 倍 |

倍数的算法：4x 一行 $0.05/0.02=2.5$、$0.2/0.04=5$；8x 一行 $1/0.2=5$、$2/0.5=4$；16x 一行 $2/1=2$、$5/1=5$；32x 一行 $5/2=2.5$、$10/3\approx3.3$。

**怎么读**

- **横着看**：每一行（同样空间）RaBitQ 的误差都最小。SQ 只在 4x 时是 SQ/PQ 中较好的，PQ 在 8x–32x 时较好，而 RaBitQ 在四行都是最好的。这就是 “across all compression rates”。
- **竖着看**：每一列都是压缩率越高误差越大（RaBitQ：0.02% → 0.2% → 1% → 2%），space–error trade-off 依然存在，只是 RaBitQ 的整条曲线更低。
- **32x 一行最能说明问题**：同样每维 1 bit，SQ 完全失效（100%），PQ 5%–10%，RaBitQ 只有 2%–3%。

!!! warning "易错点"
    [Slide 21](#s21) 说的是“RaBitQ（每维 1 bit）→ 32x”，但表里 RaBitQ 也有 4x、8x、16x 的结果。这些应对应**每维多于 1 bit** 的扩展版本（每维 8、4、2 bits；补充：后续的 Extended RaBitQ 支持每维多个 bit，推测这里引用的是它的结果）。考试时“RaBitQ = 1 bit per dimension = 32x”是课件的标准说法。

!!! tip "考点"
    *RaBitQ performs better than SQ and PQ for the space–accuracy trade-off across all compression rates (e.g., at 32x compression: SQ 100%, PQ 5%–10%, RaBitQ 2%–3% error).*

---

## 本章知识点速查 { #summary }

**1. 公式表**

| 内容 | 公式 / 结论 | 课件例子 |
|---|---|---|
| 单个向量大小 | $D\times4$ bytes（float32，每维 32 bits） | 1024 维 → 4096 B（[S8](#s8)） |
| 数据库大小 | $N\times D\times4$ bytes | $10^9\times10^3\times4\text{ B}=4$ TB（[S7](#s7)） |
| 欧氏距离 | $d(\mathbf{o},\mathbf{q})=\sqrt{\sum_{i}(o_i-q_i)^2}$ | $\sqrt{(2-0)^2+(2-1)^2}=\sqrt5$（[S13](#s13)） |
| 压缩率 | 原始大小 / 量化后大小（单位统一成 bits） | 4096 B / 128 B = 32x（[S8](#s8)） |
| 表示 $K$ 个取值所需 bits | $\lceil\log_2K\rceil$ | 4 个取值 → 2 bits（[S11](#s11)） |
| SQ 压缩率 | 每维 $b$ bits：$32/b$，每维 $2^b$ 个取值 | 2 bits/维 → 16x（[S12](#s12)） |
| PQ code 长度 | $M\log_2k$ bits（$M$ 段，每段 $k$ 个质心） | $k=4$ → 每段 2 bits（[S17](#s17)） |
| PQ 压缩率 | $\dfrac{32D}{M\log_2k}$（码本不计入） | 2 floats → 2 bits = 32x（[S17](#s17)） |
| PQ 估计距离（Option 2 / ADC） | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$ | 查表 + 相加，最后开一次根号（[S18](#s18)） |
| 相对误差 | $\dfrac{\lvert\hat{d}-d\rvert}{d}$，分母为真实距离 | |
| 召回率 | $\dfrac{\lvert R\cap T\rvert}{\lvert T\rvert}$ | PQ 在 MSong 上 < 60%（[S20](#s20)） |
| RaBitQ 码本 | 超立方体顶点 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，量化 = 取符号 | 3 维 8 个顶点（[S23](#s23)） |
| RaBitQ 压缩率 | 1 bit/维 → 32x | （[S21](#s21)、[S23](#s23)） |
| RaBitQ 误差 | $O(1/\sqrt{D})$（测度集中） | （[S26](#s26)，原图被遮挡，推测） |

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

**6. 与其他章节的联系**

- **L04 聚类**：PQ 码本就是每段 k-means 的质心，k-means 的分配/更新步骤直接复用（[L04 Slide 7](L04-clustering.md#s7)）。
- **L16 / L17**：顶点嵌入、图嵌入就是“对象 → 向量”，这些向量正是向量数据库要存、要检索的东西。
- **L08 等分类章节**：kNN 等基于距离的方法都依赖最近邻搜索；向量量化让它们在海量数据上可行。
