# L05 · 其他聚类方法 (Other Clustering Techniques)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 5 · `5-otherClustering.ppt` · 共 22 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2020 Q5(b) · DBSCAN MinPts=4：1 个簇 {b,c,d,e}，a 为噪声](../papers/final-2020.md#q5b)；[历年 Final 2020 Q5(c) · BIRCH 直径 D 用 n、LS、SS 表示：P=2/(n−1), Q=R=0, S=−2/(n(n−1))](../papers/final-2020.md#q5c)
    - **本章作业 / 课堂练习（2 道，已嵌入讲义对应位置）**：[2026 课堂练习（25 Sept）· DBSCAN：MinPts = 4 时把 a–e 分为核心点 / 边界点 / 噪声点](#EX26-25Sept-1)；[2026 课堂练习（25 Sept）· BIRCH：用 n、LS、SS 表示半径 R 和直径 D](#EX26-25Sept-2)

## 本章导学 { #intro }

**这一章要解决什么问题？** 上一章（[L04 聚类](L04-clustering.md#intro)）学了两种最经典的聚类：K-means 和层次聚类（dendrogram，树状图）。它们简单好用，但有三个明显的短板，本章用三种"其他聚类方法 (Other Clustering Techniques)"各补一个：

| 短板 | 补救方法 | 所属类别 | 对应 Slides |
|---|---|---|---|
| 每个点只能硬性属于一个簇，不能表达"60% 属于 A、40% 属于 B" | **EM 算法** (Expectation-Maximization) | 基于模型的聚类 (Model-Based Clustering) | 3–7 |
| 只能找出"球形"簇，处理不了月牙形、环形等不规则形状，也不会识别噪声 | **DBSCAN** | 基于密度的聚类 (Density-Based Clustering) | 8–12 |
| 来了新数据就得从头重算（不能增量更新），数据量大时太慢（不可扩展） | **BIRCH** | 可扩展的聚类方法 (Scalable Clustering Method) | 13–22 |

**在数据挖掘中的位置：** 聚类属于无监督学习（unsupervised learning）——数据没有标签，算法自己把"相似的"点归到一起。本章是聚类的进阶篇；其中 DBSCAN 的 ε-邻域思想会在 [L06 离群点检测](L06-outlier.md#intro) 的基于密度模型 (density-based model) 中再次出现，"密度"思想也会延伸到 [L07 子空间聚类](L07-subspace-clustering.md#intro)；BIRCH 的"用 O(1) 大小的摘要增量维护统计量"思想与 [L13 数据流](L13-data-stream.md#intro) 一脉相承。

**学习路线（按 slide）：**

1. Slides 1–3：封面、回顾 K-means / dendrogram、本章三大方法路线图。
2. Slides 4–7：EM 算法——动机（软分配）→ 一维高斯分布 → k 个簇对应 k 个高斯 → 算法三步（初始化 / E 步 / M 步）。
3. Slides 8–12：DBSCAN——动机（不规则形状）→ ε-邻域 → 核心点 / 边界点 / 噪声点 → 四条成簇原则。
4. Slides 13–22：BIRCH——动机（更新、扩展性）→ 均值 / 半径 R / 直径 D → 算法思想 → 直接算 D 要 O(n²) → 聚类特征 CF=⟨n, LS, SS⟩ → 由 CF 推出 R、D（白板推导）→ 新点到来 O(1) 更新。

**需要的前置知识（都在第一次用到的地方就地补课）：**

| 前置知识 | 在哪里补 |
|---|---|
| K-means 与层次聚类回顾 | [Slide 2](#s2) |
| 概率密度函数、高斯（正态）分布、均值与标准差、指数函数 $e^x$ | [Slide 5](#s5) |
| 条件概率与贝叶斯公式、加权平均 | [Slide 7](#s7) |
| 欧氏距离、集合与集合大小 $\lvert S\rvert$ | [Slide 10](#s10) |
| 求和符号 $\sum$、双重求和 | [Slide 16](#s16) |
| 大 O 复杂度 | [Slide 18](#s18) |
| 向量（多维情形下的 LS、SS） | [Slide 19](#s19) |
| 完全平方展开 $(a-b)^2=a^2-2ab+b^2$ | [Slide 21](#s21) |

**考试重要程度：中高。** 证据：

- **历年 Final 2020 Q5(b)** 直接把 Slide 10–12 的 a–e 五点图拿来考，MinPts=4，问有几个簇、每个簇有哪些点；**Q5(c)** 直接考 BIRCH：把直径 D 写成 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$，求 P、Q、R、S（就是 Slide 21 的推导）。
- **历年作业 A09(f)–(j)**：给距离矩阵，写 DBSCAN 伪代码、手算 ε=10、MinPts=3 的聚类结果、分析复杂度、和层次聚类比较、设计增量版本。
- **2026 年课堂（25 Sept 手写笔记）**：老师现场讲了 EM 的小例子（0.2 与 0.4 归一化）、a–e 图在 MinPts=4 时的点分类、BIRCH 拆簇示意与二维 LS/SS 计算、R 和 D 的完整推导并标注 O(1)。
- 学长 cheatsheet 把三种方法的"动机一句话"都抄上了——简答题常考"为什么需要 EM / DBSCAN / BIRCH"。

最可能的计算题：**DBSCAN 点分类与成簇**、**BIRCH 用 CF 求 R/D 或系数**、**EM 一轮 E 步 + M 步**；最可能的简答题：三种方法各自的动机与优点。

## 开篇：回顾与路线图 { #sec-1-opening }

### Slide 1 · 封面：其他聚类方法 (Other Clustering Techniques) { #s1 }

![L05 Slide 1](../assets/slides/L05/s001.jpg){ .slide loading=lazy }

封面页：COMP5331 第 5 讲 "Other Clustering Techniques"（其他聚类技术），由 Raymond Wong 准备并讲授。本讲在 L04（K-means、层次聚类）基础上介绍 EM、DBSCAN、BIRCH 三种方法。

### Slide 2 · 回顾：我们已经学过 K-means 与 Dendrogram { #s2 }

![L05 Slide 2](../assets/slides/L05/s002.jpg){ .slide loading=lazy }

**这一页在说什么：** 标题 "What we learnt"（我们学过什么），列了两项：K-mean（应为 **K-means**，课件少了 s）和 **Dendrogram**（树状图，即层次聚类的结果图）。这一页是承上启下：后面每一种新方法，都是针对这两种"老方法"的某个缺点提出来的。

!!! note "前置知识：K-means 与层次聚类（L04 回顾）"
    **K-means**（需要事先给定簇数 $k$）：

    1. 随机选 $k$ 个点作为初始中心 (centroid)；
    2. 把每个点分给**离它最近**的中心；
    3. 每个簇重新计算均值 (mean) 作为新中心；
    4. 重复 2–3，直到分配不再变化。

    **层次聚类 / 凝聚式 (agglomerative)**：一开始每个点自成一簇；每一步合并"距离最近"的两个簇（簇间距离可用 single / complete / group average / centroid linkage 等定义），直到只剩一个簇。合并过程画成一棵树就是 **dendrogram**；在某个距离高度"横切一刀"就得到若干个簇。

    两者的共同点：**每个点最终只属于一个簇**（硬分配 hard assignment），而且都以"距离"为核心——这正是本章要改进的地方。

!!! info "直观理解：为什么还要学别的聚类？"
    - K-means 把点分给"最近的中心"，得到的簇边界是直线（凸区域），天然偏爱**球形/团状**的簇；
    - 两种方法都不区分"噪声点"：哪怕某个点孤零零远离所有人，也会被硬塞进某个簇；
    - 两种方法都要在全部数据上反复计算距离，**新数据来了只能重算**，数据量大时很慢。

    这三个问题分别由 EM、DBSCAN、BIRCH 解决（见 [Slide 3](#s3)）。

### Slide 3 · 本章路线图：三类其他聚类模型（当前：EM） { #s3 }

![L05 Slide 3](../assets/slides/L05/s003.jpg){ .slide loading=lazy }

**这一页在说什么：** 标题 "Other Clustering Models"，列出三大类及代表算法：

- **Model-Based Clustering（基于模型的聚类）** → **EM Algorithm**（本页用黄色虚线圈出，表示接下来先讲它）；
- **Density-Based Clustering（基于密度的聚类）** → **DBSCAN**；
- **Scalable Clustering Method（可扩展聚类方法）** → **BIRCH**。

同样的目录页会在 [Slide 8](#s8)（圈出 DBSCAN）和 [Slide 13](#s13)（圈出 BIRCH）再次出现，作为三部分的分隔页。

| 类别 | 核心想法 | 代表算法 | 解决了 K-means / dendrogram 的什么问题 |
|---|---|---|---|
| Model-based | 假设每个簇由一个概率分布（如高斯分布）生成，估计分布参数 | EM | 硬分配 → 软分配（概率归属） |
| Density-based | 簇 = 高密度区域连成的一片；低密度处是噪声 | DBSCAN | 只能找球形簇 → 任意形状 + 识别噪声 |
| Scalable | 每个簇只存一个很小的摘要，新点来了 O(1) 更新 | BIRCH | 不能增量更新、不可扩展 → incremental + scalable |

!!! tip "考点"
    简答题常问 "Name three other clustering models and one algorithm for each"。标准答法：
    *Model-based clustering (e.g., EM algorithm), density-based clustering (e.g., DBSCAN), and scalable clustering (e.g., BIRCH).*

## EM 算法：基于模型的聚类 { #sec-1-em-algorithm }

### Slide 4 · EM 的动机：从"硬分配"到"概率归属" { #s4 }

![L05 Slide 4](../assets/slides/L05/s004.jpg){ .slide loading=lazy }

**这一页在说什么：**

- **Drawback of the K-means/Dendrogram（K-means / 树状图的缺点）**：
    - Each point belongs to a single cluster —— 每个点只属于一个簇；
    - There is no representation that a point can belong to different clusters with different probabilities —— 无法表达"一个点以不同的概率属于不同的簇"。
- **解决思路**：Use probability density to associate to each point —— 用**概率密度**把每个点和各个簇关联起来。

**为什么这是个问题？** 设想两个簇的"交界处"有一个点 $x_1$：它离簇 1 的中心稍远、离簇 2 的中心稍近。K-means 会把它 100% 判给簇 2，信息全丢了——我们其实不太确定它属于谁。更合理的说法是"它有 1/3 的可能属于簇 1，2/3 的可能属于簇 2"。

2026 年课堂上老师画了这样一幅图（25 Sept 笔记 p.1）：横轴是 $x$，两条钟形曲线分别是簇 $C_1$（均值 $\mu_1$、标准差 $\sigma_1$ 较小，曲线又高又窄）和簇 $C_2$（均值 $\mu_2$、$\sigma_2$ 较大，曲线又矮又宽）。点 $x_1$ 位于两峰之间，读图得到 $C_1$ 曲线在 $x_1$ 处高 0.2，$C_2$ 曲线在 $x_1$ 处高 0.4；另一个点 $x_2$ 靠近 $\mu_1$。EM 就是用这些"曲线高度"（概率密度）来决定归属概率——具体算法见 [Slide 7](#s7)。

| | 硬分配 (hard assignment) | 软分配 (soft assignment) |
|---|---|---|
| 代表 | K-means、dendrogram | EM |
| 每个点的输出 | 一个簇编号 | 对每个簇一个概率，和为 1 |
| 交界点 $x_1$ | "属于 $C_2$" | "1/3 属于 $C_1$，2/3 属于 $C_2$" |

!!! tip "考点"
    "What is the drawback of K-means / hierarchical clustering that the EM algorithm addresses?"

    标准答法：*In K-means and hierarchical clustering, each point belongs to a single cluster only; there is no representation that a point can belong to different clusters with different probabilities. The EM algorithm uses probability densities, so each point is associated with every cluster with a probability.*

### Slide 5 · 每个簇服从一个分布：一维高斯分布 { #s5 }

![L05 Slide 5](../assets/slides/L05/s005.jpg){ .slide loading=lazy }

**这一页在说什么：**

- Assume that we know there are $k$ clusters —— 假设**已知**有 $k$ 个簇（和 K-means 一样，$k$ 要事先给定）。
- Each cluster follows a distribution (e.g., Gaussian Distribution) —— 每个簇服从一个概率分布，例如高斯分布。
- 1D Gaussian Distribution（一维高斯分布）有两个参数：Mean $\mu$（均值）和 Standard deviation $\sigma$（标准差；课件写成 "Standard **derivation**"，是笔误，应为 deviation）。
- 概率密度公式：

    $$
    p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\,\sigma}\,e^{-\frac{(x-\mu)^2}{2\sigma^2}}
    $$

记号 $p(x\mid\langle\mu,\sigma\rangle)$ 读作"在参数为 $\mu,\sigma$ 的高斯分布下，$x$ 处的概率密度"。

!!! note "前置知识：概率密度、高斯分布、均值与标准差、指数函数"
    **均值 $\mu$**：数据的"中心位置"，$\mu=\frac{1}{n}\sum_{i=1}^{n}x_i$。

    **方差 $\sigma^2$ 与标准差 $\sigma$**：数据离中心有多分散，$\sigma^2=\frac{1}{n}\sum_{i=1}^{n}(x_i-\mu)^2$，$\sigma=\sqrt{\sigma^2}$。$\sigma$ 越大，数据越分散。

    **概率密度函数 (probability density function, pdf)**：连续变量取"恰好某个值"的概率是 0，所以用"密度"描述：$p(x)$ 越大，$x$ 附近越容易出现数据。曲线下总面积为 1；某区间的概率 = 该区间下的面积。**密度值本身不是概率，可以大于 1。**

    **指数函数 $e^x$**：$e\approx 2.71828$。$e^0=1$；$e^{-a}$（$a>0$）随 $a$ 增大迅速变小，例如 $e^{-0.125}\approx 0.8825$、$e^{-1.125}\approx 0.3247$、$e^{-4.5}\approx 0.0111$。

    **高斯（正态）分布**：钟形曲线，以 $\mu$ 为中心左右对称；$\sigma$ 控制胖瘦。补充（非课件内容）：约 68% 的数据落在 $[\mu-\sigma,\mu+\sigma]$，约 95% 落在 $[\mu-2\sigma,\mu+2\sigma]$。

**公式逐项拆解：**

1. $(x-\mu)^2$：$x$ 离中心的距离的平方——离得越远越大；
2. 除以 $2\sigma^2$：用"分散程度"做尺度。同样离中心 2 个单位，$\sigma=2$ 时算"不远"，$\sigma=0.5$ 时算"很远"；
3. 前面加负号再取 $e^{(\cdot)}$：距离 0 时 $e^0=1$ 最大，距离越大越接近 0——所以曲线在 $\mu$ 处最高、两边下降；
4. 系数 $\frac{1}{\sqrt{2\pi}\sigma}$：归一化常数，保证曲线下面积恰为 1。$\sigma$ 越小，曲线越窄，峰就得越高。

!!! example "手算演示：几个密度值"
    标准正态 $\mu=0,\ \sigma=1$：系数 $\frac{1}{\sqrt{2\pi}}\approx 0.3989$。

    - $p(0)=0.3989\times e^{0}=0.3989$
    - $p(1)=0.3989\times e^{-1/2}=0.3989\times 0.6065\approx 0.2420$
    - $p(2)=0.3989\times e^{-4/2}=0.3989\times 0.1353\approx 0.0540$

    若 $\sigma=2$：系数 $\frac{1}{\sqrt{2\pi}\times 2}\approx 0.1995$，峰更矮；若 $\sigma=0.1$：峰值 $\frac{1}{\sqrt{2\pi}\times 0.1}\approx 3.989>1$——再次说明密度可以大于 1。

!!! warning "易错点"
    - 系数是 $\frac{1}{\sqrt{2\pi}\,\sigma}$（$\sigma$ 在根号外），等价于 $\frac{1}{\sqrt{2\pi\sigma^2}}$；不要写成 $\frac{1}{\sqrt{2\pi\sigma}}$。
    - 指数里是 $2\sigma^2$（方差），不是 $2\sigma$。
    - $p(x\mid\langle\mu,\sigma\rangle)$ 是**密度**，不是"$x$ 属于该簇的概率"——后者要到 Slide 7 归一化后才得到。

### Slide 6 · k 个簇就有 k 个高斯分布 { #s6 }

![L05 Slide 6](../assets/slides/L05/s006.jpg){ .slide loading=lazy }

**这一页在说什么：** Since there are $k$ clusters, we have $k$ distributions —— 有 $k$ 个簇就有 $k$ 个分布：

- Cluster 1：高斯分布，均值 $\mu_1$，标准差 $\sigma_1$；
- Cluster 2：高斯分布，均值 $\mu_2$，标准差 $\sigma_2$；
- …
- Cluster k：高斯分布，均值 $\mu_k$，标准差 $\sigma_k$。

（课件里每处 "Standard derivation" 都是 "Standard deviation" 的笔误。）

**理解：** 整个数据集被看成由 $k$ 条钟形曲线"叠加"而成，每条曲线代表一个簇。**聚类问题于是变成了参数估计问题**：找出 $2k$ 个参数 $\mu_1,\sigma_1,\dots,\mu_k,\sigma_k$，使这些曲线最好地"解释"数据。这就是"基于模型 (model-based)"的含义——先假设数据的生成模型，再估计模型参数。

对任一点 $x$，可以算出它在每个簇下的密度 $p(x\mid\langle\mu_1,\sigma_1\rangle),\dots,p(x\mid\langle\mu_k,\sigma_k\rangle)$；哪个簇的曲线在 $x$ 处更高，$x$ 就更可能来自哪个簇。例如 Slide 4 课堂图中 $x_1$ 处两条曲线高度分别是 0.2 和 0.4。

!!! info "补充（课件未涉及）：一般的高斯混合模型"
    标准的高斯混合模型 (Gaussian Mixture Model, GMM) 还给每个簇一个**混合权重** $\pi_i$（簇的"大小/先验概率"，$\sum_i\pi_i=1$）。本课程的版本相当于默认所有 $\pi_i=1/k$，所以 Slide 7 的公式里没有 $\pi_i$。考试按课件版本作答即可。

### Slide 7 · EM 算法：初始化 → E 步 → M 步 → 迭代 { #s7 }

![L05 Slide 7](../assets/slides/L05/s007.jpg){ .slide loading=lazy }

**这一页在说什么：** EM = **Expectation-Maximization**（期望-最大化）。算法：

- **Step 1 (Parameter Initialization，参数初始化)**：Initialize all $\mu_i$ and $\sigma_i$ —— 给所有簇的均值和标准差赋初值。
- **Step 2 (Expectation，E 步)**：For each point $x$, for each cluster $i$, calculate the probability that $x$ belongs to cluster $i$。右侧气泡 "One possible implementation"（一种可能的实现）：

    $$
    p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_{j}p(x\mid\langle\mu_j,\sigma_j\rangle)}
    $$

- **Step 3 (Maximization，M 步)**：For each cluster $i$, calculate the mean $\mu_i$ according to the probabilities that all points belong to cluster $i$。下方气泡 "One possible implementation"：

    $$
    \mu_i=\sum_{x}x\cdot\frac{p(x\in C_i)}{\sum_{y}p(y\in C_i)}
    $$

- **Repeat Step 2 and Step 3 until the parameters converge** —— 重复 E 步和 M 步，直到参数收敛（不再明显变化）。

!!! note "前置知识：条件概率、贝叶斯公式、加权平均"
    **条件概率**：$P(A\mid B)=\frac{P(A\cap B)}{P(B)}$，即"已知 B 发生时 A 发生的概率"。

    **贝叶斯公式**：

    $$
    P(C_i\mid x)=\frac{p(x\mid C_i)\,P(C_i)}{\sum_{j=1}^{k}p(x\mid C_j)\,P(C_j)}
    $$

    分子是"簇 $i$ 生成 $x$"的可能性，分母把所有簇的可能性加起来做归一化，保证 $\sum_i P(C_i\mid x)=1$。

    **加权平均**：权重 $w_1,\dots,w_n\ge 0$ 且 $\sum w=1$ 时，$\sum_i w_ix_i$ 叫加权平均。所有 $w_i=\frac1n$ 时就是普通平均。

**E 步公式从哪来？** 它就是贝叶斯公式在"每个簇先验相等 $P(C_i)=\frac1k$"时的特例：

$$
p(x\in C_i)=\frac{p(x\mid C_i)\cdot\frac1k}{\sum_{j}p(x\mid C_j)\cdot\frac1k}=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_{j}p(x\mid\langle\mu_j,\sigma_j\rangle)}
$$

直观地说：**把 $x$ 处各条曲线的高度按比例分配成概率**。对固定的 $x$，所有簇的概率加起来等于 1。

**M 步公式在干什么？** 把权重记为 $w_x=\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$，则 $\mu_i=\sum_x w_x\,x$ 是所有点的**加权平均**；权重 $w_x$ 对 $x$ 求和恰好为 1（分母就是分子的总和）。越"像"簇 $i$ 的点，对新均值的影响越大。对比 K-means：K-means 的新中心是"只属于该簇的点"的普通平均（权重 0 或 1）；EM 是"所有点"的概率加权平均。

!!! example "课堂小例子（2026 年 25 Sept 笔记 p.2）"
    两个簇，读图得 $p(x_1\mid C_1)=0.2$，$p(x_1\mid C_2)=0.4$：

    $$
    p(x_1\in C_1)=\frac{0.2}{0.2+0.4}=\frac13\approx 0.333,\qquad p(x_1\in C_2)=\frac{0.4}{0.2+0.4}=\frac23\approx 0.667
    $$

    对点 $x_2$ 同理算出 $p(x_2\in C_1)$、$p(x_2\in C_2)$。若只有 $x_1,x_2$ 两个点，M 步：

    $$
    \mu_1=\frac{p(x_1\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_1+\frac{p(x_2\in C_1)}{p(x_1\in C_1)+p(x_2\in C_1)}\cdot x_2
    $$

    这正是 Slide 7 M 步公式在只有两个点时的展开。

!!! example "手算演示：完整跑一轮 EM（本站自拟数据）"
    数据（一维）：$X=\{1,2,4,7\}$，$k=2$。初始化：$\mu_1=1,\ \mu_2=7,\ \sigma_1=\sigma_2=2$（课件的 M 步只更新 $\mu$，这里 $\sigma$ 保持不变）。

    **E 步。** 因为两簇 $\sigma$ 相同，系数 $\frac{1}{\sqrt{2\pi}\cdot 2}\approx 0.19947$ 在分子分母中约掉，只需比较 $e^{-(x-\mu_i)^2/8}$（$2\sigma^2=8$）：

    | $x$ | $(x-\mu_1)^2/8$ | $(x-\mu_2)^2/8$ | $e^{-\cdot}$（簇1） | $e^{-\cdot}$（簇2） | $p(x\in C_1)$ | $p(x\in C_2)$ |
    |---|---|---|---|---|---|---|
    | 1 | 0 | 36/8=4.5 | 1 | 0.0111 | 1/1.0111=0.9890 | 0.0110 |
    | 2 | 1/8=0.125 | 25/8=3.125 | 0.8825 | 0.0439 | 0.8825/0.9264=0.9526 | 0.0474 |
    | 4 | 9/8=1.125 | 9/8=1.125 | 0.3247 | 0.3247 | 0.5000 | 0.5000 |
    | 7 | 4.5 | 0 | 0.0111 | 1 | 0.0110 | 0.9890 |

    （若不约掉系数，例如 $x=2$：$p(2\mid C_1)=0.19947\times 0.8825=0.1760$，$p(2\mid C_2)=0.19947\times 0.0439=0.0088$，比值相同。）

    **M 步。** 簇 1 的权重总和 $=0.9890+0.9526+0.5+0.0110=2.4526$；

    $$
    \mu_1=\frac{1(0.9890)+2(0.9526)+4(0.5)+7(0.0110)}{2.4526}=\frac{0.9890+1.9052+2+0.0770}{2.4526}=\frac{4.9712}{2.4526}\approx 2.027
    $$

    簇 2 的权重总和 $=0.0110+0.0474+0.5+0.9890=1.5474$；

    $$
    \mu_2=\frac{1(0.0110)+2(0.0474)+4(0.5)+7(0.9890)}{1.5474}=\frac{0.0110+0.0948+2+6.9230}{1.5474}=\frac{9.0288}{1.5474}\approx 5.835
    $$

    检查：两簇权重总和 $2.4526+1.5474=4=$ 点数 ✓（每个点的概率之和为 1）。

    **继续迭代**（计算方法完全相同）：

    | 迭代 | $p(1\in C_1)$ | $p(2\in C_1)$ | $p(4\in C_1)$ | $p(7\in C_1)$ | 新 $\mu_1$ | 新 $\mu_2$ |
    |---|---|---|---|---|---|---|
    | 1 | 0.9890 | 0.9526 | 0.5000 | 0.0110 | 2.0269 | 5.8348 |
    | 2 | 0.9421 | 0.8627 | 0.4835 | 0.0511 | 2.1199 | 5.4445 |
    | 3 | 0.9099 | 0.8148 | 0.4549 | 0.0645 | 2.1436 | 5.2334 |
    | 收敛 | 0.855 | 0.748 | 0.429 | 0.087 | ≈2.206 | ≈4.957 |

    可以看到点 4 始终是"两边都有份"的点——这正是 EM 想表达的不确定性，K-means 做不到。

!!! info "补充（课件未写）：σ 也可以在 M 步更新"
    课件 Step 3 只更新 $\mu_i$。完整的 EM 还会更新标准差：$\sigma_i^2=\frac{\sum_x p(x\in C_i)(x-\mu_i)^2}{\sum_y p(y\in C_i)}$（加权方差）。另外，当所有 $\sigma\to 0$ 时，E 步的概率会变成 0/1，EM 就退化成 K-means——所以可以把 EM 看成"软版 K-means"。考试若无特别说明，按课件只更新 $\mu$。

!!! warning "易错点"
    - **两个分母别搞混**：E 步分母 $\sum_j$ 是对**簇**求和（固定点 $x$）；M 步分母 $\sum_y$ 是对**点**求和（固定簇 $i$）。
    - E 步分子用**密度** $p(x\mid\langle\mu_i,\sigma_i\rangle)$；M 步用 E 步算出的**归属概率** $p(x\in C_i)$。
    - 各簇 $\sigma$ 不同时，系数 $\frac{1}{\sqrt{2\pi}\sigma_i}$ **不能约掉**。
    - EM 和 K-means 一样需要事先知道 $k$，且结果依赖初始化。
    - 收敛条件是"参数收敛 (parameters converge)"，不是"分配不变"。

!!! tip "考点"
    - 手算题：给定点、初始 $\mu_i,\sigma_i$，算一轮 E 步（每个点属于每个簇的概率）和 M 步（新均值）。
    - 简答："Describe the EM algorithm." 答法：*Step 1: initialize all $\mu_i$ and $\sigma_i$. Step 2 (Expectation): for each point x and each cluster i, compute the probability that x belongs to cluster i, e.g., $p(x\in C_i)=p(x\mid\mu_i,\sigma_i)/\sum_j p(x\mid\mu_j,\sigma_j)$. Step 3 (Maximization): for each cluster i, recompute the mean $\mu_i$ as the probability-weighted average of all points. Repeat Steps 2 and 3 until the parameters converge.*

## DBSCAN：基于密度的聚类 { #sec-1-dbscan }

### Slide 8 · 路线图：进入 DBSCAN { #s8 }

![L05 Slide 8](../assets/slides/L05/s008.jpg){ .slide loading=lazy }

与 [Slide 3](#s3) 相同的目录页，黄色虚线圈现在移到 **Density-Based Clustering → DBSCAN**，表示 EM 讲完，开始讲基于密度的聚类。

### Slide 9 · DBSCAN 的动机：传统聚类只能找球形簇 { #s9 }

![L05 Slide 9](../assets/slides/L05/s009.jpg){ .slide loading=lazy }

**这一页在说什么：**

- **Traditional Clustering（传统聚类，如 K-means）**：
    - Can only represent sphere clusters —— 只能表示球形簇；
    - Cannot handle irregular shaped clusters —— 处理不了不规则形状的簇。
- **DBSCAN** = **D**ensity-**B**ased **S**patial **C**lustering of **A**pplications with **N**oise（基于密度的、带噪声的空间聚类）。

**为什么 K-means 只能找球形簇？** K-means 把点分给最近的中心，两个中心之间的分界线是它们连线的垂直平分线，所以每个簇都是一个**凸区域**，簇的形状由"到中心的距离"决定——天然是一团一团的。

2026 年课堂上老师画了一个例子（25 Sept 笔记 p.2）：一个很长的 **C 形（月牙形）** 点带，开口处包着一小团点。人眼一看就是两个簇：C 形一条、小团一个。K-means（k=2）却会把 C 形切成几段，并把其中一段和小团归到一起——因为它只看"离哪个中心近"。

**DBSCAN 的思路**：簇 = **密度足够高、且连在一起的区域**。只要点和点之间"挨得够紧"并一路连下去，不管弯成什么形状都算一个簇；身边几乎没有邻居的点就是**噪声 (noise)**，不属于任何簇。名字里的 "with Noise" 就是这个意思。

!!! tip "考点"
    "Why do we need DBSCAN?" 标准答法：*Traditional clustering (e.g., K-means) can only represent sphere clusters and cannot handle irregular shaped clusters. DBSCAN is density-based: it can find clusters of arbitrary shape and can identify noise points.* 补充优点（可加分）：*It does not need the number of clusters k in advance.*

### Slide 10 · ε-邻域 (ε-neighborhood) { #s10 }

![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

**这一页在说什么：** Given a point $p$ and a non-negative real number $\varepsilon$, the **ε-neighborhood** of point $p$, denoted by $N(p)$, is the set of points $q$ (**including point $p$ itself**) such that the distance between $p$ and $q$ is within $\varepsilon$.

用公式写：

$$
N(p)=\{\,q\ :\ \operatorname{dist}(p,q)\le\varepsilon\,\}
$$

（"within ε" 按 $\le\varepsilon$ 理解；$p$ 到自己的距离是 0，所以 $p\in N(p)$ 总成立。）

!!! note "前置知识：欧氏距离、集合与集合大小"
    **欧氏距离**：二维点 $p=(p_1,p_2)$、$q=(q_1,q_2)$ 之间 $\operatorname{dist}(p,q)=\sqrt{(p_1-q_1)^2+(p_2-q_2)^2}$；$d$ 维同理把各维差的平方加起来再开方。距离是对称的：$\operatorname{dist}(p,q)=\operatorname{dist}(q,p)$。

    **集合与集合大小**：$N(p)=\{b,c,e\}$ 表示由 b、c、e 三个点组成的集合；$\lvert N(p)\rvert$ 表示集合里元素的个数，这里是 3。

**右上角的图怎么读：** 图中有 5 个点 a、b、c、d、e。**以每个点为圆心、以 $\varepsilon$ 为半径各画一个圆**：最左边的大圆以 a 为圆心，里面只有 a；右边四个互相重叠的圆分别以 b（左）、c（上）、d（右）、e（下）为圆心。点 $q$ 落在"以 $p$ 为圆心的圆"内，就有 $q\in N(p)$。读图（与 2026 年课堂笔记 p.3、历年 Final 2020 Q5(b) 一致）：

| 点 $p$ | $N(p)$ | $\lvert N(p)\rvert$ | 说明 |
|---|---|---|---|
| a | {a} | 1 | 圆里只有自己，远离其他点 |
| b | {b, c, e} | 3 | b 的圆盖住 c、e，但够不到最右边的 d |
| c | {b, c, d, e} | 4 | c 在中间偏上，四个点都在圆内 |
| d | {c, d, e} | 3 | 与 b 对称，够不到最左边的 b |
| e | {b, c, d, e} | 4 | 与 c 类似，四个点都在圆内 |

注意对称性：因为距离对称，$q\in N(p)\Leftrightarrow p\in N(q)$。例如 $c\in N(b)$，所以 $b\in N(c)$；$d\notin N(b)$，所以 $b\notin N(d)$。可以用这一点检查自己读图是否一致。

!!! warning "易错点"
    - $N(p)$ **包含 $p$ 自己**！算 $\lvert N(p)\rvert$ 时别忘了 +1。孤立点的 $\lvert N(p)\rvert=1$，而不是 0。
    - "within ε" 包含等于 ε 的情况（$\le$）；若题目另有说明以题目为准。
    - ε 是**半径**，不是直径。

### Slide 11 · 三类点：核心点、边界点、噪声点 { #s11 }

![L05 Slide 11](../assets/slides/L05/s011.jpg){ .slide loading=lazy }

**这一页在说什么：** According to ε-neighborhood of point $p$, we classify all points into three types（根据 ε-邻域把所有点分成三类），三个气泡给出定义：

- **core points（核心点）**：Given a point $p$ and a non-negative integer **MinPts**, if the size of $N(p)$ is at least MinPts, then $p$ is said to be a core point. 即 $\lvert N(p)\rvert\ge\text{MinPts}$。
- **border points（边界点）**：Given a point $p$, $p$ is said to be a border point if it is **not a core point** but $N(p)$ **contains at least one core point**.
- **noise points（噪声点）**：Given a point $p$, $p$ is said to be a noise point if it is **neither a core point nor a border point**.

三类互斥且覆盖所有点。判定顺序：**先把所有核心点找出来**，再判边界点（因为边界点的定义依赖"谁是核心点"），剩下的都是噪声点。

```text
对每个点 p：
  若 |N(p)| >= MinPts            → core
  否则，若 N(p) 中存在某个 core 点 → border
  否则                             → noise
```

**直观理解：** 核心点 = 身处"人多的地方"（半径 ε 内至少有 MinPts 个点，含自己）；边界点 = 自己周围人不够多，但紧挨着某个核心点，是簇的"边缘"；噪声点 = 既不热闹、身边也没有核心点。

!!! example "手算演示：图中 a–e 的分类（MinPts = 4，2026 课堂笔记 p.3 / 历年 Final 2020 Q5(b) 的设定）"
    用 [Slide 10](#s10) 读出的邻域：

    | 点 | $N(p)$ | $\lvert N(p)\rvert$ | $\ge 4$? | $N(p)$ 中的核心点 | 类型 |
    |---|---|---|---|---|---|
    | a | {a} | 1 | 否 | 无 | **noise** |
    | b | {b, c, e} | 3 | 否 | c, e | **border** |
    | c | {b, c, d, e} | 4 | 是 | — | **core** |
    | d | {c, d, e} | 3 | 否 | c, e | **border** |
    | e | {b, c, d, e} | 4 | 是 | — | **core** |

    结果：核心点 {c, e}，边界点 {b, d}，噪声点 {a}——与老师课堂板书完全一致。

!!! example "MinPts 变化时分类如何变？（同一张图）"
    | MinPts | 核心点 | 边界点 | 噪声点 | 成簇结果（见 Slide 12） |
    |---|---|---|---|---|
    | 1 | a, b, c, d, e | 无 | 无 | {a}、{b, c, d, e} 两个簇 |
    | 2 或 3 | b, c, d, e | 无 | a | {b, c, d, e}，a 为噪声 |
    | 4 | c, e | b, d | a | {b, c, d, e}，a 为噪声 |
    | 5 | 无 | 无 | a, b, c, d, e | 没有簇，全是噪声 |

    MinPts=5 时 b、d 也不是边界点：它们的邻域里已经没有核心点了。MinPts 越大，"核心"门槛越高，噪声越多。

!!! warning "易错点"
    - 边界点要求的是**它自己的** $N(p)$ 里有核心点，不是"它在某个核心点的邻域里"——由于距离对称，二者其实等价，但答题时按定义写 "$N(p)$ contains a core point"。
    - 一个点只要 $\lvert N(p)\rvert\ge$ MinPts 就是核心点，**即使**它也在别的核心点的邻域里——不会同时是边界点。
    - 计数包含自己：MinPts=4 时，c 的邻域 {b,c,d,e} 恰好 4 个，**刚好**达标（"at least" 即 $\ge$）。

!!! tip "考点"
    英文定义必须会默写（Final 常直接给定义让你应用，也可能让你写出来）：
    *p is a core point if $\lvert N(p)\rvert\ge$ MinPts. p is a border point if it is not a core point but N(p) contains at least one core point. p is a noise point if it is neither a core point nor a border point.*

### Slide 12 · DBSCAN 的四条成簇原则 { #s12 }

![L05 Slide 12](../assets/slides/L05/s012.jpg){ .slide loading=lazy }

**这一页在说什么：** 点分好类之后，按四条原则 (Principle) 组成簇：

- **Principle 1**：Each cluster contains at least one core point —— 每个簇至少包含一个核心点（簇是由核心点"撑起来"的）。
- **Principle 2**：Given any two core points $p$ and $q$, if $N(p)$ contains $q$ (or $N(q)$ contains $p$), then $p$ and $q$ are in the same cluster —— 两个核心点互在对方 ε 范围内，就属于同一簇。
- **Principle 3**：Consider a border point $p$ to be assigned to one of the clusters formed by Principle 1 and Principle 2. Suppose $N(p)$ contains multiple core points. A border point $p$ is assigned **arbitrarily** to one of the clusters containing these core points —— 边界点被分配到它邻域内某个核心点所在的簇；若邻域内的核心点分属多个簇，**任选其一**。
- **Principle 4**：All noise points do not belong to any clusters —— 噪声点不属于任何簇。

**逐条理解：**

1. **Principle 2 具有传递性**：若核心点 $p_1$–$p_2$ 互为邻居、$p_2$–$p_3$ 互为邻居，则 $p_1,p_2,p_3$ 都在同一簇——哪怕 $p_1$ 和 $p_3$ 相距很远。把"核心点"看成图的结点、"两核心点距离 $\le\varepsilon$"看成边，**每个连通分量 (connected component) 就是一个簇的"骨架"**。这就是 DBSCAN 能沿着 C 形、环形一路"爬"过去，找到任意形状簇的原因。
2. 括号里的 "(or N(q) contains p)"：距离对称时 $q\in N(p)$ 与 $p\in N(q)$ 等价，写"或"只是为了严谨。
3. **边界点不会把两个簇连起来**：Principle 2 只对**核心点对**生效。2026 课堂笔记 p.3 画了这种情形：一个边界点夹在簇 $C_1$ 和簇 $C_2$ 之间，它的 ε 圆同时盖住 $C_1$ 的一个核心点和 $C_2$ 的一个核心点，但这两个核心点彼此距离超过 ε——于是 $C_1$、$C_2$ 仍是两个簇，该边界点按 Principle 3 **任意**归入其中一个。因此 DBSCAN 对边界点的结果可能不唯一（取决于处理顺序），但核心点和噪声点的结果是确定的。
4. 噪声点直接丢掉——这是 K-means / dendrogram 做不到的。

!!! example "手算演示 1：图中 a–e，MinPts = 4（= 历年 Final 2020 Q5(b)）"
    由 [Slide 11](#s11)：核心点 c、e；边界点 b、d；噪声点 a。

    1. Principle 1 & 2：核心点 c、e，$e\in N(c)$（也有 $c\in N(e)$），所以 c、e 在同一簇，记为 $C_1=\{c,e\}$。
    2. Principle 3：b 的邻域 {b, c, e} 含核心点 c、e，它们都在 $C_1$ → b 归入 $C_1$；d 的邻域 {c, d, e} 同理 → d 归入 $C_1$。
    3. Principle 4：a 是噪声，不属于任何簇。

    **答案：(i) 1 个簇；(ii) 该簇为 {b, c, d, e}（a 是噪声，不在任何簇中）。**

!!! example "手算演示 2：历年作业 A09(g)，ε = 10，MinPts = 3"
    8 个点的两两距离矩阵（只给下三角）：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | | |
    | 2 | 11 | 0 | | | | | | |
    | 3 | 5 | 13 | 0 | | | | | |
    | 4 | 12 | 2 | 14 | 0 | | | | |
    | 5 | 7 | 17 | 1 | 18 | 0 | | | |
    | 6 | 13 | 4 | 15 | 5 | 20 | 0 | | |
    | 7 | 9 | 15 | 12 | 16 | 15 | 19 | 0 | |
    | 8 | 11 | 20 | 12 | 21 | 17 | 22 | 30 | 0 |

    **第 1 步：求每个点的 ε-邻域（距离 $\le 10$，含自己）并判断核心点（$\lvert N(p)\rvert\ge 3$）。**

    | $p$ | 与其他点距离 $\le 10$ 的 | $N(p)$ | $\lvert N(p)\rvert$ | 类型 |
    |---|---|---|---|---|
    | 1 | 3(5), 5(7), 7(9) | {1, 3, 5, 7} | 4 | core |
    | 2 | 4(2), 6(4) | {2, 4, 6} | 3 | core |
    | 3 | 1(5), 5(1) | {1, 3, 5} | 3 | core |
    | 4 | 2(2), 6(5) | {2, 4, 6} | 3 | core |
    | 5 | 1(7), 3(1) | {1, 3, 5} | 3 | core |
    | 6 | 2(4), 4(5) | {2, 4, 6} | 3 | core |
    | 7 | 1(9) | {1, 7} | 2 | border（$N(7)$ 含核心点 1） |
    | 8 | 无（最近的是 1 和 2：11，均 $>10$） | {8} | 1 | noise |

    **第 2 步：** 为每个核心点建一个簇 $C_1,\dots,C_6$。

    **第 3 步（Principle 2 合并）：** 1、3、5 两两互为邻居 → 合并为 {1, 3, 5}；2、4、6 两两互为邻居 → 合并为 {2, 4, 6}。两组之间核心点距离最小为 $d(1,2)=11>10$，不合并。

    **第 4 步（Principle 3 & 4）：** 边界点 7 的邻域含核心点 1 → 归入 {1, 3, 5}；8 是噪声。

    **结果：$C_1=\{1,3,5,7\}$，$C_2=\{2,4,6\}$，点 8 为噪声**（与官方解答一致）。

    注：DBSCAN 只需要两两距离，不需要坐标——这个矩阵甚至违反三角不等式（$d_{13}+d_{35}=6\lt d_{15}=7$），照样能跑。

**伪代码（历年作业 A09(f) 官方解答的写法）：**

```text
1. For each data point p
       Perform a range query from p with radius ε;  N(p) ← result
       If |N(p)| >= MinPts, mark p as a core point
2. For each core point p, generate a cluster C for p
3. While there exist two clusters C1, C2 and p1 ∈ C1, p2 ∈ C2 (core points)
       such that N(p1) contains p2:
       merge C1 and C2
4. For each point p with |N(p)| < MinPts:
       if N(p) contains a core point q, assign p to the cluster q belongs to
   (remaining points are noise)
```

**复杂度：** 设 $n$ 个点。不用索引时一次范围查询 (range query) 要扫全部点，$O(n)$，第 1 步共 $O(n^2)$。官方解答对第 3 步"反复找可合并的簇对"的朴素实现给出 $O(n^4)$，总复杂度 $O(n^4)$。补充：若用 BFS / 并查集按"核心点图"求连通分量，第 3 步可降到 $O(n^2)$，整体 $O(n^2)$；再用空间索引（如 R-tree）加速范围查询还能更快。

!!! warning "易错点"
    - 只有**核心点之间**才能"传递连接"；边界点挨着两个簇的核心点时**不会**把两个簇合并。
    - 边界点归属"任意 (arbitrarily)"，答题时如有多种可能要说明。
    - 噪声点**不属于任何簇**，回答"每个簇有哪些点"时不要把它写进去，也不要把它算作单独一个簇。
    - 数簇的个数 = 核心点图的连通分量个数（不是核心点个数）。

!!! tip "考点"
    - 计算：给图或距离矩阵 + ε + MinPts → 列每个点的 $N(p)$ → 分类 → 按四原则成簇（Final 2020 Q5(b)、历年作业 A09(g)）。
    - 简答："State the differences between density-based clustering and hierarchical clustering." 官方要点：*(1) Hierarchical clustering produces a dendrogram showing how points are connected at different levels, while density-based clustering is flat (a single level). (2) Hierarchical clustering is heavily based on "closest" distances, while density-based clustering is heavily based on the neighborhood (a set of close points).* 还可补充：*DBSCAN identifies noise points and handles arbitrary shapes.*


### ✍️ 练习 · 2026 课堂练习（25 Sept）· DBSCAN：MinPts = 4 时把 a–e 分为核心点 / 边界点 / 噪声点 { #EX26-25Sept-1 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 10](#s10)、[Slide 11](#s11)、[Slide 12](#s12)

相关历年真题：历年 Final 2020 Q5(b) 使用同一张 a–e 图、同样 MinPts = 4，进一步问"有几个簇、每个簇有哪些点"，见 [Final 2020 Q5](../papers/final-2020.md#q5)。

!!! question "题目（课堂板书，无印刷题目；以下为根据板书整理的题意）"
    （老师直接在课件 [Slides 10–12](#s10) 的图上演示：点 a 孤立在左边；b、c、d、e 挤在右边，每个点都画了半径为 ε 的圆。板书右上角用绿笔写 **MinPts = 4**。）

    With MinPts = 4, give the ε-neighborhood $N(p)$ of each of the points a, b, c, d and e in the figure, and classify each point as a core point, a border point or a noise point.

??? success "分步解析与答案"
    **官方板书（MinPts = 4）**

    | ε-neighborhood | type |
    |---|---|
    | $N(a)=\{a\}$ | noise |
    | $N(b)=\{b,c,e\}$ | border |
    | $N(c)=\{b,c,d,e\}$ | core |
    | $N(d)=\{c,d,e\}$ | border |
    | $N(e)=\{b,c,d,e\}$ | core |

    **Step 1：读图写出每个点的 ε-邻域。** 以 p 为圆心的圆里有哪些点，$N(p)$ 就是哪些点，并且**包含 p 自己**（[Slide 10](#s10)："including point p itself"）。b 的圆盖住 c、e，够不到最右边的 d；d 的圆盖住 c、e，够不到最左边的 b；c、e 在中间，四个点都在圈内；a 的圈里只有自己。

    **Step 2：先找核心点。** 核心点要求 $\lvert N(p)\rvert\ge\text{MinPts}=4$（[Slide 11](#s11)）：

    - $\lvert N(c)\rvert=\lvert N(e)\rvert=4\ge 4$ → c、e 是 **core**；
    - $\lvert N(b)\rvert=\lvert N(d)\rvert=3$，$\lvert N(a)\rvert=1$ → 都不是核心点。

    **Step 3：再判边界点。** 不是核心点、但 $N(p)$ 里**至少有一个核心点**：

    - $N(b)=\{b,c,e\}$ 含核心点 c、e → b 是 **border**；
    - $N(d)=\{c,d,e\}$ 含核心点 c、e → d 是 **border**。

    **Step 4：剩下的是噪声点。** $N(a)=\{a\}$ 里没有核心点 → a 是 **noise**。

    **板书下半部分的示意图（Principle 3）**：老师画了两个红色的簇 $C_1$（左）、$C_2$（右），中间有一个点被标为 "border"，它的 ε 圆同时盖住 $C_1$ 的一个核心点和 $C_2$ 的一个核心点（绿箭头标 "core"）。这说明一个边界点的邻域里可能有**分属不同簇**的核心点，此时按 [Slide 12](#s12) 的 Principle 3 **任意 (arbitrarily)** 归入其中一个簇。边界点不会把两个簇连起来，因为 Principle 2 只对核心点之间生效。

    **顺带得到成簇结果（本站按 Principles 1–4 推出，板书未写）**：c、e 是互为邻居的核心点 → 同一簇；b、d 是边界点，邻域里的核心点都在这个簇 → 归入；a 是噪声，不属于任何簇。所以只有 **1 个簇 {b, c, d, e}**，这正是 Final 2020 Q5(b) 要问的内容。

    **考场标准答法（English）**：*With MinPts = 4: N(a) = {a}, N(b) = {b, c, e}, N(c) = {b, c, d, e}, N(d) = {c, d, e}, N(e) = {b, c, d, e} (each neighborhood includes the point itself). c and e are core points since |N(c)| = |N(e)| = 4 ≥ MinPts. b and d are border points: they are not core points (|N| = 3), but their neighborhoods contain core points c and e. a is a noise point since it is neither a core point nor a border point.*

!!! warning "易错点"
    - $N(p)$ 包含 p 自己。不算自己的话，c、e 只有 3 个邻居，会被误判为非核心点，所有点都变成噪声。
    - 先找全核心点，再判边界点；边界点的定义依赖"谁是核心点"。
    - "at least MinPts" 是 ≥，恰好等于 4 也算核心点。

## BIRCH：可扩展的聚类 { #sec-1-birch }

### Slide 13 · 路线图：进入 BIRCH { #s13 }

![L05 Slide 13](../assets/slides/L05/s013.jpg){ .slide loading=lazy }

与 [Slide 3](#s3)、[Slide 8](#s8) 相同的目录页，黄色虚线圈移到 **Scalable Clustering Method → BIRCH**，开始本章最后一部分。

### Slide 14 · BIRCH 的动机与全称 { #s14 }

![L05 Slide 14](../assets/slides/L05/s014.jpg){ .slide loading=lazy }

**这一页在说什么：**

- **Disadvantage of Previous Algorithms（之前算法的缺点）**：
    - Most previous algorithms **cannot handle update** —— 大多不能处理更新：来一个新点，K-means、dendrogram、DBSCAN 往往要在全部数据上重新跑一遍；
    - Most previous algorithms are **not scalable** —— 大多不可扩展：需要把所有点放进内存、反复计算大量两两距离（dendrogram 光距离矩阵就有 $O(n^2)$ 个元素），数据一大就跑不动。
- **BIRCH** = **B**alanced **I**terative **R**educing and **C**lustering using **H**ierarchies（平衡迭代规约与层次聚类）。

**名字的含义：** "Reducing"——不存原始点，而把每个簇**规约 (reduce)** 成一个很小的统计摘要（[Slide 19](#s19) 的 CF）；"Hierarchies"——原始论文把这些摘要组织成一棵层次化的树；"Balanced"——这棵树像 B+ 树一样保持平衡；"Iterative"——逐个点迭代处理。

!!! info "补充（课件未涉及）：真正的 BIRCH 用 CF-tree"
    BIRCH 出自 Zhang、Ramakrishnan、Livny 于 SIGMOD 1996 的论文。原版把 CF 存进一棵平衡的 **CF-tree**（非叶结点存子结点 CF 之和，叶结点存子簇的 CF），新点从根往下找最近的子簇插入。本课程把它简化成"一个簇列表 L"（[Slide 17](#s17)），考试按课件版本即可。

### Slide 15 · BIRCH 的优点：增量、可扩展 { #s15 }

![L05 Slide 15](../assets/slides/L05/s015.jpg){ .slide loading=lazy }

**这一页在说什么：** Advantages（优点）：

- **Incremental（增量式）**：数据一个一个到来时，只需把新点并入现有结果、更新受影响簇的摘要，**不用从头重算**；
- **Scalable（可扩展）**：每个簇只存常数大小的摘要，每处理一个点只需常数时间（见 [Slide 22](#s22)），整体大约只需扫描一遍数据，能处理放不进内存的大数据。

这两条正好一一对应 [Slide 14](#s14) 的两个缺点。

!!! tip "考点"
    "What are the disadvantages of previous clustering algorithms that BIRCH addresses / What are the advantages of BIRCH?"
    答：*Most previous algorithms cannot handle updates and are not scalable. BIRCH is incremental (a new point can be inserted by updating the clustering feature of a cluster) and scalable (each cluster only stores a constant-size CF = ⟨n, LS, SS⟩, which can be updated in O(1) time).*

### Slide 16 · 每个簇的三个量：均值、半径、直径 { #s16 }

![L05 Slide 16](../assets/slides/L05/s016.jpg){ .slide loading=lazy }

**这一页在说什么：** Each cluster has the following three terms（每个簇有三个量），簇内有 $n$ 个点 $x_1,\dots,x_n$：

- **Mean（均值）**：

    $$
    \mu=\frac{\sum_{i=1}^{n}x_i}{n}
    $$

- **Radius（半径）**，气泡注释 "Average distance from member objects to the mean"（成员点到均值的平均距离）：

    $$
    R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}}
    $$

- **Diameter（直径）**，气泡注释 "Average pairwise distance within a cluster"（簇内两两之间的平均距离）：

    $$
    D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}
    $$

!!! note "前置知识：求和符号与双重求和"
    $\sum_{i=1}^{n}x_i=x_1+x_2+\dots+x_n$。

    双重求和 $\sum_{i=1}^{n}\sum_{j=1}^{n}a_{ij}$：对每个 $i$ 把 $j$ 从 1 跑到 $n$，共 $n\times n=n^2$ 项。例如 $n=2$ 时 $\sum_{i=1}^{2}\sum_{j=1}^{2}(x_i-x_j)^2=(x_1-x_1)^2+(x_1-x_2)^2+(x_2-x_1)^2+(x_2-x_2)^2=2(x_1-x_2)^2$。

    常数求和：$\sum_{i=1}^{n}c=c+c+\dots+c=cn$（老师课堂上用"$\sum_{i=1}^{n}4=4n$"举例）。

**逐个理解：**

- **R 衡量"点离中心有多远"**：课堂笔记 p.3 左图画成"星形"——从均值（红点）向每个点连一条线，R 就是这些线长的（均方根）平均。注意 $R$ 的定义和[Slide 5](#s5) 的标准差 $\sigma$ 完全一样，只是换了名字。
- **D 衡量"点和点之间有多远"**：课堂笔记 p.3 右图画成"完全图"——每两个点之间都连线，D 是所有这些线长的（均方根）平均。
- **为什么分母是 $n(n-1)$？** 双重求和共 $n^2$ 项，其中 $i=j$ 的 $n$ 项都是 0，真正有意义的是 $i\neq j$ 的 $n(n-1)$ 个**有序**点对（每个无序对 $\{i,j\}$ 被算了两次：$(i,j)$ 和 $(j,i)$）。所以 $D^2$ 恰好是"不同点对的平方距离的平均"，也等于 $\frac{\sum_{i\lt j}(x_i-x_j)^2}{\binom{n}{2}}$。
- **多维情形**：$x_i$ 是向量时，$(x_i-\mu)^2$、$(x_i-x_j)^2$ 理解为**欧氏距离的平方** $\lVert x_i-\mu\rVert^2$、$\lVert x_i-x_j\rVert^2$。
- 两者都刻画簇的"紧密程度"：R、D 越小，簇越紧凑。

!!! warning "易错点：气泡里的 'average' 其实是均方根"
    严格说，R 是"到均值距离的**均方根** (root-mean-square)"，D 是"两两距离的均方根"，并不等于普通的算术平均距离（先平方、求平均、再开方）。考试照课件公式算即可，但别把公式写成 $\frac{1}{n}\sum\lvert x_i-\mu\rvert$。另外 $n=1$ 时 D 的分母为 0，没有定义，约定单点簇的 $D=0$（推测，课件未说明）。

!!! example "手算演示：一维簇 {2, 4, 6} 与二维簇 {(1,2), (3,4)}"
    **一维 {2, 4, 6}**，$n=3$：

    - $\mu=\frac{2+4+6}{3}=4$
    - $R=\sqrt{\frac{(2-4)^2+(4-4)^2+(6-4)^2}{3}}=\sqrt{\frac{4+0+4}{3}}=\sqrt{\frac83}\approx 1.633$
    - 有序对平方距离：$(2,4)$ 与 $(4,2)$ 各 4，$(2,6)$ 与 $(6,2)$ 各 16，$(4,6)$ 与 $(6,4)$ 各 4，合计 $2\times(4+16+4)=48$；$D=\sqrt{\frac{48}{3\times 2}}=\sqrt8\approx 2.828$

    **二维 {(1,2), (3,4)}**（2026 课堂笔记 p.4 用的两个点），$n=2$：

    - $\mu=\left(\frac{1+3}{2},\frac{2+4}{2}\right)=(2,3)$
    - 每点到 $\mu$ 的平方距离：$(1-2)^2+(2-3)^2=2$，$(3-2)^2+(4-3)^2=2$；$R=\sqrt{\frac{2+2}{2}}=\sqrt2\approx 1.414$
    - 两点平方距离 $(1-3)^2+(2-4)^2=8$，有序对共 2 个；$D=\sqrt{\frac{8+8}{2\times 1}}=\sqrt8\approx 2.828$

### Slide 17 · BIRCH 算法思想（课程简化版） { #s17 }

![L05 Slide 17](../assets/slides/L05/s017.jpg){ .slide loading=lazy }

**这一页在说什么：** $L$ is to store a list of clusters（$L$ 存放簇的列表）。Idea of the Algorithm：

```text
L ← {}
When there is a new data point x:
    If L = {}:
        Create cluster C containing x only
        Insert C into L
    Else:
        Find the closest cluster C from x
        Insert x into C
        If C has diameter D greater than a given threshold:   ← 红色箭头
            Split cluster C into two sub-clusters C1 and C2
            Remove C from L
            Insert C1 and C2 into L
```

**逐步理解：**

1. 第一个点自成一簇。
2. 之后每来一个点 $x$，找离它**最近的簇**（课件没说"最近"怎么量，最自然的是 $x$ 到簇均值 $\mu$ 的距离——推测），把 $x$ 插进去。
3. 插入后检查该簇的直径 $D$：若超过阈值 (threshold) $T$，说明这个簇被"撑得太散"，就把它**一分为二**，用 $C_1,C_2$ 替换 $C$。阈值 $T$ 越大，簇越少越粗；越小，簇越多越细。
4. 课件没有规定怎么拆分。补充：原版 BIRCH 拆分结点时选**相距最远的两个成员**作种子，其余成员各归入较近的种子（下面的演示就用这个规则）。

2026 课堂笔记 p.4 的示意：簇 $C$ 里有 $x_1,x_2$ 和一个很远的 $x_3$，插入 $x_3$ 后 $C$ 的直径过大，于是拆成 $C_1=\{x_1,x_2\}$、$C_2=\{x_3\}$，列表从 $L=\{C\}$ 变成 $L=\{C_1,C_2\}$（板书把 $C$ 划掉）。

**红色箭头的用意：** 每插入一个点都要算一次 $D$——这一步如果按 [Slide 16](#s16) 的定义硬算会很慢，这正是 [Slide 18](#s18) 要讨论的问题。

!!! example "手算演示：阈值 T = 3，依次到来 2, 4, 6, 11, 12（本站自拟，直接按定义算 D）"
    | 到来的点 | 最近的簇 | 插入后的簇 | 直径 D（按定义） | 是否 > 3 | 操作后的 L |
    |---|---|---|---|---|---|
    | 2 | （L 为空） | {2} | —（单点） | — | {2} |
    | 4 | {2} | {2, 4} | $\sqrt{\frac{2\times 4}{2}}=2$ | 否 | {2, 4} |
    | 6 | {2, 4} | {2, 4, 6} | $\sqrt{\frac{48}{6}}\approx 2.828$ | 否 | {2, 4, 6} |
    | 11 | {2, 4, 6} | {2, 4, 6, 11} | $\approx 5.462$（见下） | **是** → 拆分 | {2, 4, 6}、{11} |
    | 12 | {11}（均值 11，距离 1；另一簇均值 4，距离 8） | {11, 12} | $\sqrt{\frac{2\times 1}{2}}=1$ | 否 | {2, 4, 6}、{11, 12} |

    插入 11 后的 D：无序对平方距离 $(2,4)=4,\ (2,6)=16,\ (2,11)=81,\ (4,6)=4,\ (4,11)=49,\ (6,11)=25$，和 $=179$；有序对和 $=358$；$D=\sqrt{\frac{358}{4\times 3}}=\sqrt{29.83}\approx 5.462>3$。

    拆分：最远的一对是 2 和 11 → 作种子；4 离 2 近（2 vs 7），6 离 2 近（4 vs 5）→ $C_1=\{2,4,6\}$，$C_2=\{11\}$。

    [Slide 22](#s22) 会用 CF 把同一过程重算一遍，看看如何做到每步 O(1)。

### Slide 18 · 没有高效数据结构时：算 D 要 O(n²) { #s18 }

![L05 Slide 18](../assets/slides/L05/s018.jpg){ .slide loading=lazy }

**这一页在说什么：** If there is no efficient data structure（如果没有高效的数据结构），the computation of D is very slow（计算 D 非常慢）。Running time = O(?)——课件右下角小字 "N^2" 是动画揭晓的答案：$O(N^2)$（$N$ 为簇内点数，即前文的 $n$）。

!!! note "前置知识：大 O 复杂度"
    $O(f(n))$ 表示"当输入规模 $n$ 增大时，运行时间至多按 $f(n)$ 的速度增长（忽略常数）"。$O(1)$：常数时间，与 $n$ 无关；$O(n)$：线性；$O(n^2)$：平方——$n$ 翻倍，时间变 4 倍。

**为什么是 $O(n^2)$：** 按定义 $D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}}$，双重求和有 $n\times n$ 项，每项常数时间，所以一次计算就要 $O(n^2)$；而且必须把簇里**所有原始点**都存着才能算。

补充推算：按 [Slide 17](#s17) 每插入一个点都要重算一次 D。若 $N$ 个点最终都落在同一簇，总时间约 $\sum_{n=1}^{N}n^2=\frac{N(N+1)(2N+1)}{6}=O(N^3)$——完全不可扩展。（顺便：均值 $\mu$ 和半径 $R$ 按定义算也各要 $O(n)$。）

!!! tip "考点"
    "What is the running time of computing D directly?" 答 *$O(n^2)$, where n is the number of points in the cluster, because the double summation has $n^2$ terms.* 这一页是为了引出 CF（下一页）。

### Slide 19 · 聚类特征 CF = ⟨n, LS, SS⟩ { #s19 }

![L05 Slide 19](../assets/slides/L05/s019.jpg){ .slide loading=lazy }

**这一页在说什么：** BIRCH stores the following for each cluster **instead of $\mu$, R and D**（BIRCH 不直接存 $\mu$、R、D，而是为每个簇存）：

**clustering feature (CF，聚类特征)** $=\langle n,\ LS,\ SS\rangle$

- $n$：no. of points in the cluster（簇中点的个数）；
- $LS$：the **linear sum** of the $n$ points（线性和），$LS=\sum_{i=1}^{n}x_i$；
- $SS$：the **square sum** of the $n$ points（平方和），$SS=\sum_{i=1}^{n}x_i^2$。

**关键点：** 只用三个数（多维时是两个向量加一个数），就能（1）在 O(1) 时间内吸收一个新点（[Slide 22](#s22)），（2）在 O(1) 时间内算出 $\mu$、R、D（[Slide 20](#s20)–[21](#s21)）。例如均值 $\mu=\frac{LS}{n}$ 一眼可得。存储量从"所有原始点 $O(n)$"降到 $O(1)$。

!!! note "前置知识：向量与逐维运算"
    二维点 $x=(1,2)$ 可写成列向量 $\begin{bmatrix}1\\2\end{bmatrix}$。向量加法逐维相加：$\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}4\\6\end{bmatrix}$。向量的长度（范数）$\lVert x\rVert=\sqrt{1^2+2^2}$，$\lVert x\rVert^2=1^2+2^2=5$。

**多维时 LS、SS 是什么？** 2026 课堂笔记 p.4 的例子：簇里有 $(1,2)$ 和 $(3,4)$：

$$
LS=\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}4\\6\end{bmatrix},\qquad SS=\begin{bmatrix}1^2+3^2\\2^2+4^2\end{bmatrix}=\begin{bmatrix}10\\20\end{bmatrix}
$$

即老师的做法是 **LS、SS 都逐维计算**（SS 也是向量）。原始论文把 SS 定义为一个标量 $\sum_i\lVert x_i\rVert^2$（这里是 $10+20=30$）——两种写法求出的 R、D 完全相同（把各维结果加起来即可），按老师的逐维写法答题最稳妥。

一维例子：簇 {2, 4, 6} 的 $CF=\langle 3,\ 2+4+6,\ 4+16+36\rangle=\langle 3,12,56\rangle$，$\mu=12/3=4$ ✓。

!!! info "补充（课件未写）：CF 的可加性"
    两个不相交的簇合并时：$CF_1+CF_2=\langle n_1+n_2,\ LS_1+LS_2,\ SS_1+SS_2\rangle$，同样 O(1)。反过来，从大簇的 CF 减去一个子簇的 CF 就得到另一子簇的 CF。原版 BIRCH 的 CF-tree 正是依靠这个性质维护非叶结点。

!!! warning "易错点"
    - $SS=\sum x_i^2$ 是**先平方再求和**，不是 $LS^2=(\sum x_i)^2$！例如 {2,4,6}：$SS=56$，而 $LS^2=144$。
    - 多维时 SS 逐维平方：$(1,2)^2$ 指 $(1^2,2^2)$，不是向量内积意义的平方后再相乘。

### Slide 20 · R 和 D 都能由 CF 推出 { #s20 }

![L05 Slide 20](../assets/slides/L05/s020.jpg){ .slide loading=lazy }

**这一页在说什么：** It is easy to verify that R and D can be derived from CF（容易验证 R 和 D 可以由 CF 推导出来）。课件只给结论，推导是老师在白板上现场做的（下一页 [Slide 21](#s21) 是白板照片）。

推导要用到 2026 课堂笔记 p.7 列出的四个事实（老师在推导中用编号 ① ② ③ ④ 引用它们）：

| 编号 | 事实 | 作用 |
|---|---|---|
| ① | $SS=\sum_{i=1}^{n}x_i^2$ | 把"平方和"换成 SS |
| ② | $LS=\sum_{i=1}^{n}x_i$ | 把"和"换成 LS |
| ③ | $\sum_{i=1}^{n}c=cn$（$c$ 与 $i$ 无关的常数，如 $\sum_{i=1}^{n}4=4n$） | 把常数求和变成乘 $n$ |
| ④ | $\mu=\frac{LS}{n}$ | 把均值换成 LS 和 n |

目标（2026 课堂笔记 p.5 标题）：**Express R and D in terms of n, LS and SS.**

### Slide 21 · 白板推导：用 n、LS、SS 表示 R 和 D { #s21 }

![L05 Slide 21](../assets/slides/L05/s021.jpg){ .slide loading=lazy }

**这一页在说什么：** 这是一张白板照片：**左栏**推 R，**右栏**推 D，每一行是一步等式变形，最后都化成只含 $n$、LS、SS 的式子。照片较模糊，下面逐步重写（与 2026 课堂笔记 p.5–p.6 一致）。

!!! note "前置知识：完全平方展开与提取常数"
    $(a-b)^2=a^2-2ab+b^2$。求和时与求和下标无关的量可以提到 $\sum$ 外面：$\sum_{i}c\,x_i=c\sum_i x_i$；以及 $\sum_i\sum_j a_ib_j=\left(\sum_i a_i\right)\left(\sum_j b_j\right)$。

**左栏：半径 R**

$$
\begin{aligned}
R^2&=\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}\\
&=\frac{\sum_{i=1}^{n}\left(x_i^2-2x_i\mu+\mu^2\right)}{n}&&\text{完全平方展开}\\
&=\frac{\sum_{i=1}^{n}x_i^2-2\mu\sum_{i=1}^{n}x_i+\sum_{i=1}^{n}\mu^2}{n}&&\text{拆开求和，提出常数}\\
&=\frac{SS-2\mu\cdot LS+n\mu^2}{n}&&\text{由 ①②③}\\
&=\frac{SS-2\cdot\frac{LS}{n}\cdot LS+n\left(\frac{LS}{n}\right)^2}{n}&&\text{由 ④}\\
&=\frac{SS-\frac{2LS^2}{n}+\frac{LS^2}{n}}{n}=\frac{SS-\frac{LS^2}{n}}{n}\\
&=\frac{SS}{n}-\frac{LS^2}{n^2}=\frac{n\cdot SS-LS^2}{n^2}
\end{aligned}
$$

所以

$$
R=\sqrt{\frac{SS}{n}-\left(\frac{LS}{n}\right)^2}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}
$$

（白板左栏最后一行写的就是 $\frac{nSS-LS^2}{n^2}$ 的形式；它也就是熟悉的"方差 = 平方的均值 − 均值的平方"。）

**右栏：直径 D**

$$
\begin{aligned}
D^2&=\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}\\
&=\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}\left(x_i^2-2x_ix_j+x_j^2\right)}{n(n-1)}&&\text{完全平方展开}\\
&=\frac{\sum_{i=1}^{n}\left[\sum_{j=1}^{n}x_i^2-2x_i\sum_{j=1}^{n}x_j+\sum_{j=1}^{n}x_j^2\right]}{n(n-1)}&&\text{对 }j\text{ 求和，}x_i\text{ 是常数}\\
&=\frac{\sum_{i=1}^{n}\left[n\cdot x_i^2-2x_i\cdot LS+SS\right]}{n(n-1)}&&\text{由 ③②①}\\
&=\frac{n\sum_{i=1}^{n}x_i^2-2\cdot LS\sum_{i=1}^{n}x_i+\sum_{i=1}^{n}SS}{n(n-1)}&&\text{再对 }i\text{ 求和}\\
&=\frac{n\cdot SS-2\cdot LS\cdot LS+n\cdot SS}{n(n-1)}&&\text{由 ①②③}\\
&=\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}
\end{aligned}
$$

所以

$$
D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}
$$

两个结果都只含 $n$、LS、SS，给定 CF 后各只需常数次运算——**O(1)**（老师在笔记 p.5、p.6 的结果旁都标了 O(1)）。

!!! example "验算：用 [Slide 16](#s16) 的例子核对"
    **{2, 4, 6}**：$CF=\langle 3,12,56\rangle$。

    - $R^2=\frac{56}{3}-\left(\frac{12}{3}\right)^2=18.667-16=2.667=\frac83$，$R\approx 1.633$ ✓（与按定义算的一致）
    - $D^2=\frac{2\times 3\times 56-2\times 12^2}{3\times 2}=\frac{336-288}{6}=8$，$D\approx 2.828$ ✓

    **{(1,2), (3,4)}**：$n=2$，$LS=(4,6)$，$SS=(10,20)$，**逐维计算再相加**：

    - $R^2$：第 1 维 $\frac{10}{2}-\left(\frac42\right)^2=5-4=1$，第 2 维 $\frac{20}{2}-\left(\frac62\right)^2=10-9=1$，合计 2，$R=\sqrt2$ ✓
    - $D^2$：第 1 维 $\frac{2\times 2\times 10-2\times 16}{2\times 1}=\frac{40-32}{2}=4$，第 2 维 $\frac{2\times 2\times 20-2\times 36}{2}=\frac{80-72}{2}=4$，合计 8，$D=\sqrt8$ ✓

    （若用标量 $SS=\sum\lVert x_i\rVert^2=30$、$\lVert LS\rVert^2=16+36=52$：$R^2=\frac{30}{2}-\frac{52}{4}=15-13=2$，$D^2=\frac{2\times2\times30-2\times52}{2}=\frac{120-104}{2}=8$，结果相同。）

!!! info "顺带得到的关系式"
    由 $n^2R^2=n\cdot SS-LS^2$ 代入 $D^2$：$D^2=\frac{2(n\cdot SS-LS^2)}{n(n-1)}=\frac{2n^2R^2}{n(n-1)}=\frac{2n}{n-1}R^2$。验算 {2,4,6}：$\frac{2\times3}{2}\times\frac83=8$ ✓。

!!! tip "考点：历年 Final 2020 Q5(c)"
    题目：已知 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$，其中 P、Q、R、S 为常数或只含 $n$ 的式子，求 P、Q、R、S。

    对照 $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}=\frac{2}{n-1}SS-\frac{2}{n(n-1)}LS^2$：

    $$
    P=\frac{2}{n-1},\qquad Q=0,\qquad R=0,\qquad S=-\frac{2}{n(n-1)}
    $$

    注意题中的 R 是**系数**，不是半径；Q、R 为 0 也要明确写出。答题时把上面的推导过程写出来更稳。

!!! warning "易错点"
    - $\sum_{i}\sum_{j}x_i^2=n\cdot SS$（对 $j$ 求和时 $x_i^2$ 是常数，被加了 $n$ 次），不是 $SS$。
    - $\sum_i\sum_j x_ix_j=LS\cdot LS=LS^2$，不是 SS。
    - R 的公式里 $LS^2$ 除以 $n^2$，D 的公式里分母是 $n(n-1)$，不要混。


### ✍️ 练习 · 2026 课堂练习（25 Sept）· BIRCH：用 n、LS、SS 表示半径 R 和直径 D { #EX26-25Sept-2 }

<span class="src src-ex26">2026 课堂练习（25 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 16](#s16)、[Slide 18](#s18)、[Slide 19](#s19)、[Slide 20](#s20)、[Slide 21](#s21)、[Slide 22](#s22)

相关历年真题：历年 Final 2020 Q5(c) 用同一个推导，要求把 D 写成 $D=\sqrt{P\cdot SS+Q\cdot SS^2+R\cdot LS+S\cdot LS^2}$ 并求 P、Q、R、S，见 [Final 2020 Q5](../papers/final-2020.md#q5)。

!!! question "题目（原文，板书 p.5 方框）"
    Express R and D in terms of n, LS, and SS

    （定义来自 [Slide 16](#s16) 与 [Slide 19](#s19)：）

    $$
    \mu=\frac{\sum_{i=1}^{n}x_i}{n},\quad
    R=\sqrt{\frac{\sum_{i=1}^{n}(x_i-\mu)^2}{n}},\quad
    D=\sqrt{\frac{\sum_{i=1}^{n}\sum_{j=1}^{n}(x_i-x_j)^2}{n(n-1)}},\quad
    LS=\sum_{i=1}^{n}x_i,\quad
    SS=\sum_{i=1}^{n}x_i^2
    $$

??? success "分步解析与答案"
    **思路**：把平方展开，拆开求和，再把每一块换成 SS、LS 或"常数 × n"。老师在 p.7 先列出四个要用的事实，推导时用编号引用：

    | 编号 | 事实 | 说明 |
    |---|---|---|
    | ①（红） | $SS=\sum_{i=1}^{n}x_i^2$ | 平方和 |
    | ②（蓝） | $LS=\sum_{i=1}^{n}x_i$ | 线性和 |
    | ③（绿） | $\sum_{i=1}^{n}4=4n$ | 常数（与求和下标无关）加 n 次 = 常数 × n：$\underbrace{4+4+\dots+4}_{n}$ |
    | ④ | $\mu=\frac{LS}{n}$ | 均值 |

    **R 的推导（官方，p.5）**

    $$
    \begin{aligned}
    R&=\sqrt{\frac{\sum_{i=1}^n (x_i-\mu)^2}{n}}\\
    &=\sqrt{\frac{\sum_{i=1}^n (x_i^2-2x_i\mu+\mu^2)}{n}}\\
    &=\sqrt{\frac{\sum_{i=1}^n x_i^2-2\mu\sum_{i=1}^n x_i+\sum_{i=1}^n \mu^2}{n}}\\
    &=\sqrt{\frac{SS-2\mu\cdot LS+n\mu^2}{n}} &&\text{(by ① and ② and ③)}\\
    &=\sqrt{\frac{SS-2\cdot\frac{LS}{n}\cdot LS+n\left(\frac{LS}{n}\right)^2}{n}} &&\text{(by ④)}\\
    &=\sqrt{\frac{SS-2\cdot\frac{LS^2}{n}+\frac{LS^2}{n}}{n}}\\
    &=\sqrt{\frac{SS-\frac{LS^2}{n}}{n}}\\
    &=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}} &&O(1)
    \end{aligned}
    $$

    每一步在做什么：

    1. 第 2 行：完全平方展开 $(a-b)^2=a^2-2ab+b^2$。
    2. 第 3 行：求和拆成三块；$\mu$ 与 i 无关，$2\mu$ 可以提到求和号外面。
    3. 第 4 行：$\sum x_i^2\to SS$（①），$\sum x_i\to LS$（②），$\sum_{i=1}^{n}\mu^2=n\mu^2$（③，$\mu^2$ 是常数）。
    4. 第 5 行：把两个 $\mu$ 都换成 $\frac{LS}{n}$（④）。
    5. 第 6、7 行：$n\cdot\frac{LS^2}{n^2}=\frac{LS^2}{n}$，再合并同类项 $-\frac{2LS^2}{n}+\frac{LS^2}{n}=-\frac{LS^2}{n}$。
    6. 第 8 行：分子分母同除以 n。结果只含 n、LS、SS，给定 CF 后常数次运算即可算出，所以是 **O(1)**。

    **D 的推导（官方，p.6）**

    $$
    \begin{aligned}
    D&=\sqrt{\frac{\sum_{i=1}^n\sum_{j=1}^n (x_i-x_j)^2}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\sum_{j=1}^n (x_i^2-2x_ix_j+x_j^2)}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\left[\sum_{j=1}^n x_i^2-2x_i\sum_{j=1}^n x_j+\sum_{j=1}^n x_j^2\right]}{n(n-1)}}\\
    &=\sqrt{\frac{\sum_{i=1}^n\left[n\cdot x_i^2-2x_i\cdot LS+SS\right]}{n(n-1)}} &&\text{(by ① and ② and ③)}\\
    &=\sqrt{\frac{n\sum_{i=1}^n x_i^2-2\cdot LS\sum_{i=1}^n x_i+\sum_{i=1}^n SS}{n(n-1)}}\\
    &=\sqrt{\frac{n\cdot SS-2\cdot LS\cdot LS+n\cdot SS}{n(n-1)}} &&\text{(by ①, ② and ③)}\\
    &=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}} &&O(1)
    \end{aligned}
    $$

    每一步在做什么：

    1. 第 3 行：先固定 i，对 j 求和。此时 $x_i$ 是常数：$\sum_{j}x_i^2$ 是常数加 n 次，$-2x_i$ 可以提到 $\sum_j$ 外面。
    2. 第 4 行：$\sum_{j=1}^{n}x_i^2=n\cdot x_i^2$（③），$\sum_j x_j=LS$（②），$\sum_j x_j^2=SS$（①）。
    3. 第 5 行：再对 i 求和，常数 n、$-2LS$ 提到外面。
    4. 第 6 行：$\sum_i x_i^2=SS$，$\sum_i x_i=LS$，$\sum_{i=1}^{n}SS=n\cdot SS$（SS 与 i 无关，③）。
    5. 第 7 行：合并 $n\cdot SS+n\cdot SS=2n\cdot SS$。同样是 **O(1)**。

    **最终答案**：

    $$
    R=\sqrt{\frac{SS}{n}-\frac{LS^2}{n^2}},\qquad
    D=\sqrt{\frac{2n\cdot SS-2\cdot LS^2}{n(n-1)}}
    $$

    **意义**：直接按定义算 D 要 $O(n^2)$（[Slide 18](#s18)）；BIRCH 只存 CF = ⟨n, LS, SS⟩，O(1) 就能得到 R、D。新点到来时 CF 也能 O(1) 更新（[Slide 22](#s22)），这就是 BIRCH 高效的原因。

    **板书 p.4 的 CF 例子**：两个二维点 (1, 2)、(3, 4)：

    $$
    LS=\begin{bmatrix}1\\2\end{bmatrix}+\begin{bmatrix}3\\4\end{bmatrix}=\begin{bmatrix}4\\6\end{bmatrix},\qquad
    SS=\begin{bmatrix}1\\2\end{bmatrix}^2+\begin{bmatrix}3\\4\end{bmatrix}^2=\begin{bmatrix}1^2\\2^2\end{bmatrix}+\begin{bmatrix}3^2\\4^2\end{bmatrix}=\begin{bmatrix}1^2+3^2\\2^2+4^2\end{bmatrix}
    $$

    （板书没有算出最后的数值。）即老师按**逐维**的方式计算 SS，$SS=(10,20)$。

    **验算（本站补充）**：用上面的公式逐维计算再相加，n = 2：

    - $D^2$：第 1 维 $\frac{2\cdot2\cdot10-2\cdot4^2}{2\cdot1}=\frac{40-32}{2}=4$，第 2 维 $\frac{2\cdot2\cdot20-2\cdot6^2}{2}=\frac{80-72}{2}=4$，合计 8，$D=\sqrt8$；
    - 直接算：两点距离的平方 $(1-3)^2+(2-4)^2=8$，有序点对共 2 个，$D=\sqrt{\frac{8+8}{2\cdot1}}=\sqrt8$ ✓。

    **考场标准答法（English）**：*Using $SS=\sum x_i^2$, $LS=\sum x_i$, $\sum_{i=1}^{n}c=nc$ for a constant c, and $\mu=LS/n$:*

    $$
    R^2=\frac{\sum_i(x_i^2-2x_i\mu+\mu^2)}{n}=\frac{SS-2\mu LS+n\mu^2}{n}=\frac{SS}{n}-\frac{LS^2}{n^2}
    $$

    $$
    D^2=\frac{\sum_i\sum_j(x_i^2-2x_ix_j+x_j^2)}{n(n-1)}=\frac{n\cdot SS-2LS^2+n\cdot SS}{n(n-1)}=\frac{2n\cdot SS-2LS^2}{n(n-1)}
    $$

    *Both R and D can therefore be computed in O(1) time from the clustering feature ⟨n, LS, SS⟩.*

!!! warning "易错点"
    - $\sum_{i}\sum_{j}x_i^2=n\cdot SS$，不是 SS：对 j 求和时 $x_i^2$ 被加了 n 次。
    - $\sum_i\sum_j x_ix_j=LS\cdot LS=LS^2$，不是 SS。
    - SS 是"先平方再求和"，$LS^2$ 是"先求和再平方"，两者不同。
    - 多维点逐维计算（老师写法），或者把 $LS^2$ 读作 $LS\cdot LS$、SS 读作 $\sum\lVert x_i\rVert^2$，两种做法结果相同。
    - Final 2020 Q5(c) 的模板里有 $SS^2$ 和 $LS$ 两项，对照上面的 $D^2$ 可知它们的系数为 0，要明确写出。

### Slide 22 · 为什么高效：新点到来时 O(1) 更新 CF { #s22 }

![L05 Slide 22](../assets/slides/L05/s022.jpg){ .slide loading=lazy }

**这一页在说什么：** Why Efficient?（为什么高效？）When a new data point comes, we can update the CF structure efficiently（新点到来时可以高效更新 CF）。Running time = O(?)——旁边小字 "O(1)" 是动画揭晓的答案。下方重复了 CF $=\langle n,LS,SS\rangle$ 的定义及 $LS=\sum x_i$、$SS=\sum x_i^2$ 两个气泡。

**更新规则（课件未逐条写出，由定义直接得到）：** 新点 $x$ 插入簇 $C$ 时

$$
n\leftarrow n+1,\qquad LS\leftarrow LS+x,\qquad SS\leftarrow SS+x^2
$$

三次加法/乘法，与簇里已有多少点无关 → **O(1)**（$d$ 维时逐维更新是 $O(d)$，维度视为常数时仍是 O(1)）。更新后用 [Slide 21](#s21) 的公式 O(1) 求出 D，与阈值比较。对比 [Slide 18](#s18)：直接算 D 要 $O(n^2)$。

!!! example "手算演示：用 CF 重做 Slide 17 的流（T = 3，依次到来 2, 4, 6, 11, 12）"
    $D^2=\frac{2n\cdot SS-2LS^2}{n(n-1)}$，最近簇用均值 $LS/n$ 判断。

    | 到来的点 | 更新的簇 | 更新后 CF | $D^2$（由 CF 算） | D | > 3? |
    |---|---|---|---|---|---|
    | 2 | 新建 A | ⟨1, 2, 4⟩ | —（单点） | — | — |
    | 4 | A | ⟨2, 6, 20⟩ | $\frac{2\cdot2\cdot20-2\cdot36}{2\cdot1}=\frac{80-72}{2}=4$ | 2 | 否 |
    | 6 | A | ⟨3, 12, 56⟩ | $\frac{2\cdot3\cdot56-2\cdot144}{3\cdot2}=\frac{336-288}{6}=8$ | 2.828 | 否 |
    | 11 | A | ⟨4, 23, 177⟩ | $\frac{2\cdot4\cdot177-2\cdot529}{4\cdot3}=\frac{1416-1058}{12}=29.83$ | 5.462 | **是** |
    | 12 | $C_2$ | ⟨2, 23, 265⟩ | $\frac{2\cdot2\cdot265-2\cdot529}{2\cdot1}=\frac{1060-1058}{2}=1$ | 1 | 否 |

    - 插入 11 后 A 超阈值，拆成 $C_1=\{2,4,6\}$：⟨3, 12, 56⟩ 与 $C_2=\{11\}$：⟨1, 11, 121⟩。验证可加性：⟨3+1, 12+11, 56+121⟩ = ⟨4, 23, 177⟩ ✓。
    - 12 到来：$C_1$ 均值 $12/3=4$（距离 8），$C_2$ 均值 $11/1=11$（距离 1）→ 插入 $C_2$：⟨1+1, 11+12, 121+144⟩ = ⟨2, 23, 265⟩。
    - 每一行的 D 都与 [Slide 17](#s17) 按定义算出的完全相同，但每步只做了常数次运算。

    最终 $L=\{C_1:\langle 3,12,56\rangle,\ C_2:\langle 2,23,265\rangle\}$。

!!! warning "易错点：CF 能更新、能求 R/D，但不能告诉你怎么拆分"
    拆分簇需要知道簇里**有哪些成员**，光凭 $\langle n,LS,SS\rangle$ 是拆不开的。原版 BIRCH 的做法是：叶结点里存若干"子簇"的 CF，拆分时按这些 CF 条目分组（补充，课件未讲）。考试问"为什么高效"时，答 CF 的 O(1) 更新和 O(1) 求 R、D 即可。

!!! tip "考点"
    "Why is BIRCH efficient?" 标准答法：*BIRCH stores for each cluster only its clustering feature CF = ⟨n, LS, SS⟩. When a new point x is inserted into a cluster, the CF can be updated in O(1) time: n ← n + 1, LS ← LS + x, SS ← SS + x². Moreover, the mean (LS/n), the radius R and the diameter D can all be derived from the CF in O(1) time, whereas computing D directly from the points takes O(n²) time.*

## 本章知识点速查 { #summary }

**三种方法一览**

| | EM | DBSCAN | BIRCH |
|---|---|---|---|
| 类别 | Model-based | Density-based | Scalable |
| 解决的问题 | 硬分配 → 概率（软）分配 | 只能找球形簇 → 任意形状 + 噪声 | 不能更新、不可扩展 → 增量 + 可扩展 |
| 需要的参数 | 簇数 $k$、初始 $\mu_i,\sigma_i$ | $\varepsilon$、MinPts | 直径阈值 $T$ |
| 输出 | 每点对每簇的概率；各簇 $\mu_i$（$\sigma_i$） | 簇 + 噪声点 | 簇列表 L，每簇一个 CF |
| 关键计算 | E 步、M 步 | $N(p)$、点分类、四原则 | CF 更新、由 CF 求 R/D |

**公式表**

| 名称 | 公式 |
|---|---|
| 一维高斯密度 | $p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ |
| E 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$ |
| M 步 | $\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| ε-邻域 | $N(p)=\{q:\operatorname{dist}(p,q)\le\varepsilon\}$（含 $p$ 自己） |
| 核心点 | $\lvert N(p)\rvert\ge\text{MinPts}$ |
| 均值 | $\mu=\frac{\sum x_i}{n}=\frac{LS}{n}$ |
| 半径 | $R=\sqrt{\frac{\sum(x_i-\mu)^2}{n}}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}$ |
| 直径 | $D=\sqrt{\frac{\sum_i\sum_j(x_i-x_j)^2}{n(n-1)}}=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$ |
| CF | $\langle n,\ LS=\sum x_i,\ SS=\sum x_i^2\rangle$ |
| CF 更新 | $\langle n+1,\ LS+x,\ SS+x^2\rangle$，O(1) |
| R 与 D 的关系 | $D^2=\frac{2n}{n-1}R^2$ |
| Final 2020 Q5(c) | $P=\frac{2}{n-1},\ Q=0,\ R=0,\ S=-\frac{2}{n(n-1)}$ |

**算法步骤清单**

- **EM**：① 初始化所有 $\mu_i,\sigma_i$ → ② E 步：每点对每簇算 $p(x\in C_i)$（各簇密度按比例归一化）→ ③ M 步：每簇用概率加权平均更新 $\mu_i$ → 重复 ②③ 直到参数收敛。
- **DBSCAN**：① 每点做半径 ε 的范围查询得 $N(p)$ → ② $\lvert N(p)\rvert\ge$ MinPts 的为核心点 → ③ 互在 ε 内的核心点合并成同一簇（传递）→ ④ 非核心点若 $N(p)$ 含核心点则为边界点，任意归入其中一个核心点的簇 → ⑤ 其余为噪声，不属于任何簇。
- **BIRCH（课程版）**：$L\leftarrow\{\}$；新点 $x$：L 空则新建簇；否则插入最近簇 $C$，O(1) 更新 CF，O(1) 求 D；若 $D>T$，把 $C$ 拆成 $C_1,C_2$ 替换之。

**关键英文定义 / 答法**

- *EM: each point belongs to different clusters with different probabilities, computed from probability densities (e.g., Gaussian).*
- *ε-neighborhood N(p): the set of points q (including p itself) such that the distance between p and q is within ε.*
- *Core point: $\lvert N(p)\rvert\ge$ MinPts. Border point: not a core point but N(p) contains at least one core point. Noise point: neither core nor border.*
- *BIRCH: Balanced Iterative Reducing and Clustering using Hierarchies; incremental and scalable; stores CF = ⟨n, LS, SS⟩; CF update is O(1); R and D derivable from CF in O(1); computing D directly is O(n²).*

**常见陷阱**

1. $N(p)$ 包含 $p$ 自己；"within ε" 取 $\le$。
2. 边界点不能把两个簇连起来；只有核心点之间传递。噪声点不属于任何簇，也不单独成簇。
3. EM 的 E 步分母对**簇**求和、M 步分母对**点**求和；$\sigma$ 不同时高斯系数不能约掉；密度值可以大于 1。
4. $SS=\sum x_i^2\neq LS^2$；$\sum_i\sum_j x_i^2=n\cdot SS$；$\sum_i\sum_j x_ix_j=LS^2$。
5. D 的分母 $n(n-1)$ 对应有序点对；单点簇 D 无定义（取 0）。
6. 多维时 LS、SS 逐维计算（老师写法），R²、D² 各维结果相加。
7. 课件 "Standard derivation" 是 "standard deviation" 的笔误；"K-mean" 即 K-means。

**与其他章节的联系**

- [L04 聚类](L04-clustering.md#intro)：K-means（硬分配、球形簇）与 dendrogram 是本章三种方法的对照对象。
- [L06 离群点](L06-outlier.md#intro)：其基于密度的模型同样使用 ε-邻域 $N(p)$；DBSCAN 的噪声点与"离群点"思想相通。
- [L07 子空间聚类](L07-subspace-clustering.md#intro)：基于密度的子空间聚类延续了"高密度区域 = 簇"的思路。
- [L13 数据流](L13-data-stream.md#intro)：BIRCH 的"增量、常数大小摘要、O(1) 更新"正是数据流算法的核心要求。
