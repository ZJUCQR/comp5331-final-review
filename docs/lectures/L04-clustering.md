# L04 · 聚类 (Clustering)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 4 · `4-dendrogram.ppt` · 共 67 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q4(a) · 已知部分簇间距离能否画出树状图；最少需补充 D({c},{e})、D({d},{e})](../papers/final-2019.md#q4a)；[历年 Final 2020 Q3 Version A · 凝聚式层次聚类 median linkage（8 点）+ 树状图](../papers/final-2020.md#q3-va)；[历年 Final 2020 Q3 Version B · 凝聚式层次聚类 median linkage（Version A 平移 (−2,−2)）](../papers/final-2020.md#q3-vb)；[历年 Final 2020 Q5(a) · 树状图切成 2 个簇](../papers/final-2020.md#q5a)
    - **本章作业 / 课堂练习（12 道，已嵌入讲义对应位置）**：[2026 HW1 Q3 · k-means 手算（不同 k 与初始均值）与优缺点](#HW26-1-Q3)；[2026 HW1 Q5(a) · 怎样确定 k：误差收敛法为何不行，改用轮廓系数](#HW26-1-Q5a)；[历年作业 HW1 Q8 · 只有类别属性时怎样用 k-medoids](#PHW1-Q8)；[2026 课堂练习（18 Sept）· 证明顺序 k-means 的均值更新式](#EX26-18Sept-1)；[历年作业 HW1 Q6(c) · 原始 k-means 与顺序 k-means 的结果一定相同吗？](#PHW1-Q6)；[2026 课堂练习（18 Sept）· 遗忘式顺序 k-means 的闭式公式](#EX26-18Sept-2)；[2026 HW1 Q5(b) · 同时抓住“圆形簇”和“线形簇”的距离](#HW26-1-Q5b)；[2026 HW1 Q4 · Group average 凝聚式聚类、树状图与三角不等式](#HW26-1-Q4)；[历年作业 HW1 Q9 · 矩阵能否嵌入欧氏空间 + 基于密度的聚类 (DBSCAN)](#PHW1-Q9)；[历年作业 HW1 Q10 · 欧氏距离矩阵、质心法凝聚式聚类与新点的更新](#PHW1-Q10)；[2026 课堂练习（23 Sept）· Exercise 3 Q1：median linkage 凝聚式聚类](#EX26-23Sept-1)；[2026 课堂练习（23 Sept）· Exercise 3 Q2：卡方 monothetic 分裂法](#EX26-23Sept-2)

## 本章导学 { #intro }

**这一章解决什么问题？** 聚类 (clustering)：手上有一堆**没有标签**的数据，要自动把“相似的”对象放进同一个组（簇，cluster），把“不相似的”分到不同组。它属于无监督学习 (unsupervised learning)。分类 (classification，L08) 是有监督的，有现成的类别标签可学；聚类没有，簇是从数据里“长”出来的。

**在课程中的位置**：L02–L03 关联规则 → **L04 聚类基础（本章：k-means 家族 + 层次聚类）** → L05 其他聚类（DBSCAN、BIRCH）→ L06 离群点 → L07 子空间聚类。本章的“距离”“均值/质心”“树状图 (dendrogram)”在后面几章都会反复出现；L18 向量数据库里的乘积量化 (PQ) 也直接调用 k-means。

**学习路线（全章 67 页）**

| 页码 | 小节 | 核心内容 | 跳转 |
|---|---|---|---|
| 1–4 | 聚类问题与动机 | 什么是聚类；为什么聚类（utility / understanding） | [Slide 2](#s2) |
| 5–10 | 原始 k-means | 设定、迭代流程、图解、初始化、缺点 | [Slide 7](#s7) |
| 11–13 | 顺序 k-means (Sequential) | 一次只处理一个样本，增量更新 $\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ | [Slide 13](#s13) |
| 14–18 | 遗忘式顺序 k-means (Forgetful) | 常数步长 $a$，均值是指数衰减的加权平均（含证明） | [Slide 16](#s16) |
| 19–21 | 层次聚类 (Hierarchical) | 凝聚式 vs 分裂式；树状图 | [Slide 21](#s21) |
| 22–30 | 单链接 (Single linkage) | 定义 + 5 个点的逐步合并例子 | [Slide 24](#s24) |
| 31–39 | 全链接 (Complete linkage) | 定义 + 同一例子 | [Slide 33](#s33) |
| 40–41 | 组平均 (Group average) | 所有跨簇点对距离的平均 | [Slide 41](#s41) |
| 42–43 | 质心 (Centroid) | 两簇均值向量之间的距离 | [Slide 43](#s43) |
| 44–45 | 中位 (Median) | 合并后用两个旧中心的中点作新中心 | [Slide 45](#s45) |
| 46–47 | 分裂式方法 (Divisive) | polythetic vs monothetic | [Slide 47](#s47) |
| 48–60 | Polythetic 例子 | 7 个点的距离矩阵，逐个把点从 B 挪到 A | [Slide 49](#s49) |
| 61–67 | Monothetic 例子 | 二值属性，用卡方 $\chi^2$ 选分裂属性 | [Slide 63](#s63) |

**前置知识清单**（零基础请按顺序补）

- 向量、欧氏距离：在 [Slide 2](#s2) 补课。
- 均值向量（质心）：在 [Slide 6](#s6) 补课。
- 目标函数、局部最优 vs 全局最优：在 [Slide 9](#s9) 补课。
- 平均数的增量更新：在 [Slide 13](#s13) 补课。
- 加权平均、等比数列求和：在 [Slide 16](#s16) 补课。
- 数学归纳法：在 [Slide 17](#s17) 补课。
- 集合上的 min / max 记号：在 [Slide 23](#s23) 补课；距离矩阵：在 [Slide 24](#s24) 补课。
- 2×2 列联表与卡方统计量：本章后半部分（第 63 页起）讲。

**考试重要程度：很高。** 从现有往年资料看：

- 2019 Final Q4(a)：给出部分簇间距离，问能否唯一画出树状图；
- 2020 Final Q3：用 median linkage 做凝聚式聚类并画树状图（20 分大题）；Q5(a)：读树状图，找出 2 个簇；
- 2026 HW1 Q3：k-means 手算（多组初值、不同 k）+ 优缺点及改进；Q4：group average linkage + 树状图；Q5：怎样确定 k；
- 历年 HW（A06(c)）：original 与 sequential k-means 的结果是否总相同；
- 历年课堂练习 EX03：median linkage 凝聚式聚类 + monothetic 分裂。

结论：k-means 迭代、各种 linkage 的凝聚式聚类与树状图、polythetic / monothetic 分裂都会以**计算大题**出现，必须能稳定手算；k-means 的优缺点、sequential 与 original 的区别常以简答出现。

## 聚类问题与动机 { #sec-1-clustering-motivation }

### Slide 1 · 标题页 (Clustering) { #s1 }

![L04 Slide 1](../assets/slides/L04/s001.jpg){ .slide loading=lazy }

本章标题 **Clustering（聚类）**。由 Raymond Wong 编写并讲授，部分内容借用了 LW Chan 的讲义。纯标题页，没有知识点。原课件文件名是 “4-dendrogram”，可见树状图 (dendrogram) 是本章后半部分的主角。

### Slide 2 · 什么是聚类 (Clustering) { #s2 }

![L04 Slide 2](../assets/slides/L04/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

左边是一张学生成绩表，每个学生有两门课的分数：

| 学生 | Computer | History |
|---|---|---|
| Raymond | 100 | 40 |
| Louis | 90 | 45 |
| Wyman | 20 | 95 |
| … | … | … |

右边把每个学生画成二维平面上的一个点：横轴 Computer 分数，纵轴 History 分数。图中的点明显聚成两团，各用一个橙色虚线圈圈起来：

- **Cluster 1**（右下那团，图中 6 个点）：例如 Computer 分数高、History 分数低。
- **Cluster 2**（左上那团，图中 5 个点）：例如 History 分数高、Computer 分数低。

底部绿框是本章要解决的问题：**Problem: to find all clusters**，即把所有的簇找出来。

按表中数据，Raymond (100, 40) 和 Louis (90, 45) 属于 Cluster 1，Wyman (20, 95) 属于 Cluster 2。

!!! note "前置知识：数据点 = 向量，欧氏距离"
    - 一条记录有 $p$ 个数值属性，就可以看成 $p$ 维空间里的一个点，也叫**特征向量** (feature vector)，记作 $\mathbf{x}=(x_1,x_2,\dots,x_p)$。本页 $p=2$：Raymond 就是向量 $(100,40)$。
    - 两点“像不像”通常用**距离**衡量，距离越小越相似。最常用的是**欧氏距离** (Euclidean distance)，也就是平面上的直线距离（勾股定理的推广）：

    $$
    d(\mathbf{x},\mathbf{y})=\sqrt{\sum_{j=1}^{p}(x_j-y_j)^2}
    $$

    - 二维时就是 $d=\sqrt{(x_1-y_1)^2+(x_2-y_2)^2}$。

!!! example "手算演示：为什么 Raymond 和 Louis 在一起"
    - $d(\text{Raymond},\text{Louis})=\sqrt{(100-90)^2+(40-45)^2}=\sqrt{100+25}=\sqrt{125}\approx 11.18$
    - $d(\text{Raymond},\text{Wyman})=\sqrt{(100-20)^2+(40-95)^2}=\sqrt{6400+3025}=\sqrt{9425}\approx 97.08$
    - $d(\text{Louis},\text{Wyman})=\sqrt{(90-20)^2+(45-95)^2}=\sqrt{4900+2500}=\sqrt{7400}\approx 86.02$

    Raymond 与 Louis 很近（11.18），两人和 Wyman 都很远（86 以上），所以前两人同簇，Wyman 在另一簇。

**为什么**：聚类的目标是让**簇内相似度高、簇间相似度低**。注意 “Cluster 1 = 计算机好历史差” 这类描述不是事先给定的标签，而是聚类完成之后人去解读每个簇得到的。这正是无监督学习的特点。

!!! tip "考点"
    - 简答 “What is clustering?” 标准答法：*Clustering is to group a set of data objects into clusters such that objects in the same cluster are similar to one another (high intra-cluster similarity) and objects in different clusters are dissimilar (low inter-cluster similarity). It is unsupervised: no class labels are given.*
    - 和分类对比：*Classification is supervised (training data have class labels); clustering is unsupervised.*

!!! warning "易错点"
    距离要在**同一量纲**下才有意义。本页两门课都是 0–100 分所以没问题；如果一个属性是“身高（米）”、另一个是“收入（元）”，收入会完全主导欧氏距离（补充：实践中通常先做标准化）。


!!! quote "2026 课上老师补充（16 Sept）"
    **聚类在做什么：按特征把相似的对象放到一起**

    老师在黑板上写了四个对象：Human（人）、Dog（狗）、Cat（猫）、King Kong（金刚），并用三个特征 (feature) 描述它们：

    | 对象 | Pet（是不是宠物） | No. of legs（腿数） | No. of tails（尾巴数） |
    |---|---|---|---|
    | Human | N | 2 | 0 |
    | Dog | Y | 4 | 1 |
    | Cat | Y | 4 | 1 |
    | King Kong | N | 2 | 0 |

    然后用绿色圈出 Human 和 King Kong（一个簇），用蓝色圈出 Dog 和 Cat（另一个簇）。

    **讲解**

    - 每个对象就是一行特征值，可以看成一个“特征向量”，例如 Human $=(\text{N},2,0)$，Dog $=(\text{Y},4,1)$。
    - Human 与 King Kong 的三个特征完全相同，Dog 与 Cat 也完全相同，于是数据自然分成 2 个簇。这就是 [Slide 2](#s2) 的意思：**特征取值相似的对象落入同一个簇**。英文可以这样写：*Objects whose feature values are similar are grouped into the same cluster.*
    - 聚类之前没有人告诉我们“谁和谁是一类”（没有类别标签），算法只看特征本身。这是聚类和后面 L08 分类 (classification) 的根本区别：分类的训练数据带有已知标签。
    - 第一个特征 Pet 取 Y/N，是**类别型**特征，不是数字，没法直接求平均。k-means 要求数值特征，类别型数据怎么聚类可以看本章的 [历年作业 HW1 Q8](#PHW1-Q8)。

### Slide 3 · 为什么要聚类：实用目的 (Clustering for Utility) { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

**这一页在说什么**：聚类的第一类用途是 **Clustering for Utility**，即把聚类当成处理数据的**工具**，有两个子用途：

- **Summarization（概括/摘要）**：数据太多时，用少数几个“代表”描述整体。比如一百万个学生，聚成 2 个簇后只需报告“簇 1：均值 (95, 42)，60 万人；簇 2：均值 (25, 90)，40 万人”，就把数据的主要结构说清楚了（数字为说明用的假设）。
- **Compression（压缩）**：每个点不再存完整坐标，只存“它属于第几个簇”，另外存一份各簇中心的表（码本，codebook）。

!!! example "补充：压缩能省多少"
    - 1,000,000 个二维点，每个坐标 8 字节，共 $10^6\times 16$ 字节 $=16$ MB。
    - 聚成 $k=256$ 个簇后，每个点只存 1 字节的簇编号（$2^8=256$），共 1 MB；码本 $256\times 16$ 字节 $=4$ KB。
    - 约压缩 16 倍。代价是**有损**：每个点被它的簇中心近似代替。L18 向量数据库的乘积量化 (product quantization, PQ) 就是这个思路，2026 HW3 里就要求用 k-means 生成码本。

**为什么**：这里聚类的结果本身不是目的，而是为后续的存储、传输、计算服务。下一页讲的“理解数据”则是另一种动机。

### Slide 4 · 为什么要聚类：理解数据 (Clustering for Understanding) { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：聚类的第二类用途是 **Clustering for Understanding**，即簇本身就是我们要发现的**知识**。课件列举的应用：

| 领域 | 课件原文 | 含义 |
|---|---|---|
| Biology 生物 | Group different species | 按特征把生物归类，例如物种分类、基因分组 |
| Psychology and Medicine 心理与医学 | Group medicine | 把药物（或病例）按作用、症状分组 |
| Business 商业 | Group different customers for marketing | 客户分群 (customer segmentation)，对不同群体做不同营销 |
| Network 网络 | Group different types of traffic patterns | 把网络流量模式分类，例如区分正常流量和异常流量 |
| Software 软件 | Group different programs for data analysis | 把程序按行为或特征分组后再分析 |

**和上一页的区别**：Utility 是把聚类当工具（摘要、压缩）；Understanding 是想通过簇来认识数据（“我们的客户其实分成三类人”）。

!!! tip "考点"
    可能考简答 “Give some applications of clustering”。挑 2–3 个领域，各写一句英文即可，如 *In business, clustering groups customers with similar purchasing behaviour for targeted marketing.*

## K-means 聚类 { #sec-1-k-means }

### Slide 5 · 本章方法总览 (Clustering Methods) { #s5 }

![L04 Slide 5](../assets/slides/L04/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：本章所有方法的目录。黄色虚线圈住的是 “K-means Clustering”，表示接下来先讲这一部分。

- **K-means Clustering**
    - Original k-means Clustering（原始 k-means）→ 第 6–10 页
    - Sequential K-means Clustering（顺序 k-means）→ 第 12–13 页
    - Forgetful Sequential K-means Clustering（遗忘式顺序 k-means）→ 第 15–18 页
- **Hierarchical Clustering Methods（层次聚类）**
    - Agglomerative methods（凝聚式）→ 第 20–45 页
    - Divisive methods（分裂式）：polythetic approach 与 monothetic approach → 第 47–67 页

**为什么这样分**（补充）：k-means 家族一次性给出 $k$ 个**互不重叠的平坦划分** (flat partition)；层次聚类给出一棵**嵌套**的簇树，可以在任意层“切”出想要的簇数。这张目录会在第 11、14、19、46、61 页反复出现，每次圈出下一个要讲的小节。

### Slide 6 · K-means 的基本设定 (K-mean Clustering) { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

**这一页在说什么**（标题 “K-mean” 少了个 s，就是 k-means）：

1. 有 $n$ 个样本特征向量 $\mathbf{x}_1,\mathbf{x}_2,\dots,\mathbf{x}_n$，并且**已知**它们落在 $k$ 个紧凑的簇 (compact clusters) 里，$k<n$。
2. 记 $\mathbf{m}_i$ 为第 $i$ 个簇中所有向量的**均值** (mean)。
3. 判定规则：如果 $\mathbf{x}$ 到 $\mathbf{m}_i$ 的距离是它到 $k$ 个均值的距离中最小的，就说 $\mathbf{x}$ 属于簇 $i$（“最近均值”规则）。

!!! note "前置知识：均值向量（质心）"
    一组向量的均值就是**逐个坐标分别求平均**。簇 $C_i$ 的均值（也叫质心 centroid、簇中心 cluster center）：

    $$
    \mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}
    $$

    其中 $\lvert C_i\rvert$ 是簇中点的个数。例：Raymond $(100,40)$ 和 Louis $(90,45)$ 的均值是 $\left(\frac{100+90}{2},\frac{40+45}{2}\right)=(95,42.5)$。

用公式写判定规则：

$$
\mathbf{x}\in C_i\iff d(\mathbf{x},\mathbf{m}_i)=\min_{1\le j\le k}d(\mathbf{x},\mathbf{m}_j)
$$

**为什么**：这里有个“鸡生蛋”问题：**知道簇才能算均值，知道均值才能分簇**。k-means 的办法是先猜均值，再在“分簇”和“算均值”两步之间来回迭代（下一页）。

- “$k$ 已知”是 k-means 最大的前提，也是第 10 页说它“不友好”的原因。
- “compact（紧凑、团状）”暗示 k-means 适合大致呈球形、大小相近的簇；对细长、弯曲形状的簇效果差（补充；这类簇要用 L05 的 DBSCAN 这类基于密度的方法）。
- $k<n$：若 $k=n$，每个点自成一簇，毫无意义。

!!! tip "考点"
    英文表述：*Given $n$ data points and the number of clusters $k$, k-means represents each cluster by its mean, and assigns each point to the cluster whose mean is nearest to it.*


!!! quote "2026 课上老师补充（16 Sept）"
    **k-means 的两个基本动作：算簇的均值，把点分给最近的均值**

    老师画了两个簇：$\{x_1,x_2,x_3\}$，均值记为 $m_1$（红点）；$\{x_4,x_5,x_6\}$，均值记为 $m_2$（红点）。另有一个点 $x$，用绿色箭头分别连到 $m_1$ 和 $m_2$。$x$ 离 $m_1$ 更近，所以 $x$ 属于簇 1。这正是 [Slide 6](#s6) 的判定规则。

    然后举例 “e.g. $x_1$: (1, 2), $x_2$: (3, 4), $x_3$: (5, 6)”：

    $$
    m_1\ (\text{"mean"})=\frac{x_1+x_2+x_3}{3}=\frac{(1,2)+(3,4)+(5,6)}{3}=\left(\frac{1+3+5}{3},\frac{2+4+6}{3}\right)
    $$

    老师没有写出最后的数，算出来是 $\left(\frac{9}{3},\frac{12}{3}\right)=(3,4)$。

    **讲解**

    - 向量相加、除以个数，都是**逐个坐标分别做**：先把所有点的第 1 个坐标加起来除以 3，再把第 2 个坐标加起来除以 3。
    - “离谁近”用欧氏距离比较：$x$ 到 $m_1$ 的距离是 $\sqrt{(x^{(1)}-m_1^{(1)})^2+(x^{(2)}-m_1^{(2)})^2}$（上标表示第几个坐标）。手算时只比较平方距离就够了，开不开根号不影响谁大谁小。

### Slide 7 · K-means 算法流程 (Procedure for finding k-means) { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：原始 k-means 的完整算法。

```text
Make initial guesses for the means m1, m2, ..., mk
Until there is no change in any mean:
    Assign each data point to the cluster whose mean is the nearest     # 分配步
    Calculate the mean of each cluster                                  # 更新步
    For i from 1 to k:
        Replace mi with the mean of all examples for cluster i
```

逐行解释：

1. **初始化**：先随便猜 $k$ 个均值 $\mathbf{m}_1,\dots,\mathbf{m}_k$（怎么猜见第 9 页）。
2. **分配步 (assignment)**：对每个点，算它到 $k$ 个均值的距离，归入最近的那个簇。
3. **更新步 (update)**：对每个簇，用簇内所有点的均值替换原来的 $\mathbf{m}_i$。
4. **停止条件**：重复 2–3，直到某一轮所有均值都不再变化（等价于：分配结果不再变化）。

!!! example "手算演示（补充，一维小例子）"
    数据：$1,2,4,7,9$；$k=2$；初始均值取两个样本 $m_1=1$，$m_2=4$。

    - **第 1 轮分配**：1→$m_1$（距离 0 vs 3）；2→$m_1$（1 vs 2）；4→$m_2$（3 vs 0）；7→$m_2$；9→$m_2$。$C_1=\{1,2\}$，$C_2=\{4,7,9\}$。
    - **第 1 轮更新**：$m_1=\frac{1+2}{2}=1.5$，$m_2=\frac{4+7+9}{3}=\frac{20}{3}\approx 6.67$。
    - **第 2 轮分配**：关键是点 4，$\lvert 4-1.5\rvert=2.5<\lvert 4-6.67\rvert=2.67$，它**换到了簇 1**。$C_1=\{1,2,4\}$，$C_2=\{7,9\}$。
    - **第 2 轮更新**：$m_1=\frac{7}{3}\approx 2.33$，$m_2=8$。
    - **第 3 轮分配**：4→$m_1$（1.67 vs 4）；7→$m_2$（4.67 vs 1）；簇不变，所以均值不变，**停止**。
    - 结果：$\{1,2,4\}$（均值 2.33）和 $\{7,9\}$（均值 8）。

!!! tip "考点（2026 HW1 Q3 这类题的答题规范）"
    - 每一轮都写清楚：各簇包含哪些点、新的均值是多少；最后写 “The means do not change, so the algorithm stops.”
    - 最终答案要列出 **each final cluster: its mean and all its data points**（官方答案就是这个格式）。
    - 省时技巧：比较距离时可以只比**平方距离**（不开根号），大小关系不变。

!!! warning "易错点"
    - 分配步必须用**本轮开始时**的旧均值给**所有**点分配完，再统一更新均值；不能分一个点就改一次均值（那是第 13 页的 sequential k-means）。
    - 均值保留分数或足够的小数位，过早四舍五入可能把边界点分错。
    - 如果某点到两个均值距离相等（平局），课件没规定怎么处理；考试一般会说明规则，没说明时写出自己的约定（例如分给编号小的簇）。

### Slide 8 · K-means 图解：k=2 的完整迭代 { #s8 }

![L04 Slide 8](../assets/slides/L04/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：用 10 个二维点、$k=2$ 演示第 7 页的算法。5 幅小图按箭头顺序是：

1. **左上图**（“k=2，Arbitrarily choose k means”）：10 个菱形数据点，加上 2 个任意选的红色初始均值，约在 $(1,3.2)$ 和 $(8.9,4.2)$。
2. → “Assign each objects to most similar center” → **中上图**：每个点归到最近的红点，画出两个圈：左边 6 个浅色点、右边 4 个深色点。
3. → “Update the cluster means” → **右上图**：两个红点移到各自簇的均值处，约 $(3.7,5.2)$ 和 $(6.7,4.3)$。
4. ↓ “reassign” → **右下图**：按新均值重新分配，**点 $(5,5)$ 从深色变成浅色、点 $(5,1)$ 从浅色变成深色**。
5. ← “Update the cluster means” → **左下图**：两个圈重画，红点再次移动，约 $(3.6,5.9)$ 和 $(6.1,3.9)$。
6. ↑ “reassign” 回到上方，表示循环往复，直到均值不再变化。

10 个点的坐标（从图上读出）：$(3,8),(4,7),(3,6),(4,5),(3,4),(5,1),(5,5),(7,4),(8,5),(7,3)$。

!!! warning "课件作图的两处不一致"
    - 左上图里有一个深色点画在 $(7,5)$，但后面四幅图里同一个点都在 $(7,4)$。按 $(7,4)$ 计算出的均值 $(6.75,4.25)$ 与右上图红点位置吻合，所以下面一律按 $(7,4)$ 算。
    - 左下图右边红点画在约 $(6.1,3.9)$，而准确的均值是 $(6.75,3.25)$（见下面计算）。这是示意图画得不准，不影响结论。
    - 另外，左上图的点已经上了浅色/深色，其实就是第一次分配的结果，提前画出来了而已。

!!! example "手算演示：把整张图完整算一遍"
    **第 1 轮分配**（初始均值 $\mathbf{m}_1\approx(1,3.2)$，$\mathbf{m}_2\approx(8.9,4.2)$，表中为欧氏距离）：

    | 点 | 到 $\mathbf{m}_1$ | 到 $\mathbf{m}_2$ | 归入 |
    |---|---|---|---|
    | (3,8) | 5.20 | 7.02 | C1 |
    | (4,7) | 4.84 | 5.64 | C1 |
    | (3,6) | 3.44 | 6.17 | C1 |
    | (4,5) | 3.50 | 4.96 | C1 |
    | (3,4) | 2.15 | 5.90 | C1 |
    | (5,1) | 4.57 | 5.04 | C1 |
    | (5,5) | 4.39 | 3.98 | C2 |
    | (7,4) | 6.05 | 1.91 | C2 |
    | (8,5) | 7.23 | 1.20 | C2 |
    | (7,3) | 6.00 | 2.25 | C2 |

    得 $C_1=\{(3,8),(4,7),(3,6),(4,5),(3,4),(5,1)\}$，$C_2=\{(5,5),(7,4),(8,5),(7,3)\}$，与中上图一致。

    **第 1 轮更新**：

    $$
    \mathbf{m}_1=\left(\frac{3+4+3+4+3+5}{6},\frac{8+7+6+5+4+1}{6}\right)=\left(\frac{22}{6},\frac{31}{6}\right)\approx(3.67,5.17)
    $$

    $$
    \mathbf{m}_2=\left(\frac{5+7+8+7}{4},\frac{5+4+5+3}{4}\right)=\left(\frac{27}{4},\frac{17}{4}\right)=(6.75,4.25)
    $$

    与右上图红点位置吻合。

    **第 2 轮分配**（均值 $(3.67,5.17)$、$(6.75,4.25)$）：

    | 点 | 到 $\mathbf{m}_1$ | 到 $\mathbf{m}_2$ | 归入 |
    |---|---|---|---|
    | (3,8) | 2.91 | 5.30 | C1 |
    | (4,7) | 1.86 | 3.89 | C1 |
    | (3,6) | 1.07 | 4.14 | C1 |
    | (4,5) | 0.37 | 2.85 | C1 |
    | (3,4) | 1.34 | 3.76 | C1 |
    | **(5,1)** | 4.37 | **3.69** | **C2（变了）** |
    | **(5,5)** | **1.34** | 1.90 | **C1（变了）** |
    | (7,4) | 3.53 | 0.35 | C2 |
    | (8,5) | 4.34 | 1.46 | C2 |
    | (7,3) | 3.98 | 1.27 | C2 |

    用平方距离精确核对两个“换簇”的点：

    - $(5,5)$：到 $\mathbf{m}_1$ 为 $\left(5-\frac{11}{3}\right)^2+\left(5-\frac{31}{6}\right)^2=\frac{16}{9}+\frac{1}{36}=\frac{65}{36}\approx 1.81$；到 $\mathbf{m}_2$ 为 $1.75^2+0.75^2=3.625$。$1.81<3.625$，归 C1。
    - $(5,1)$：到 $\mathbf{m}_1$ 为 $\frac{16}{9}+\left(\frac{25}{6}\right)^2=\frac{689}{36}\approx 19.14$；到 $\mathbf{m}_2$ 为 $1.75^2+3.25^2=13.625$。$13.625<19.14$，归 C2。

    与右下图一致。

    **第 2 轮更新**：$C_1=\{(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)\}$，$C_2=\{(5,1),(7,4),(8,5),(7,3)\}$。

    $$
    \mathbf{m}_1=\left(\frac{22}{6},\frac{8+7+6+5+4+5}{6}\right)=\left(\frac{11}{3},\frac{35}{6}\right)\approx(3.67,5.83),\qquad \mathbf{m}_2=\left(\frac{27}{4},\frac{1+4+5+3}{4}\right)=(6.75,3.25)
    $$

    **第 3 轮分配**（均值 $(3.67,5.83)$、$(6.75,3.25)$）：各点到两均值的距离分别为 (3,8) 2.27/6.05、(4,7) 1.21/4.65、(3,6) 0.69/4.65、(4,5) 0.90/3.26、(3,4) 1.95/3.82、(5,5) 1.57/2.47 → 都归 C1；(5,1) 5.01/2.85、(7,4) 3.80/0.79、(8,5) 4.41/2.15、(7,3) 4.37/0.35 → 都归 C2。**分配不变，均值不变，算法停止。**

    **最终结果**：

    - Cluster 1：$(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)$，mean $=(3.67,5.83)$
    - Cluster 2：$(5,1),(7,4),(8,5),(7,3)$，mean $=(6.75,3.25)$

!!! info "直观理解：k-means 为什么一定会停（补充）"
    定义误差平方和 (sum of squared errors, SSE)：每个点到所在簇均值的平方距离之和。

    $$
    \text{SSE}=\sum_{i=1}^{k}\sum_{\mathbf{x}\in C_i}\lVert\mathbf{x}-\mathbf{m}_i\rVert^2
    $$

    - 分配步：每个点改去更近的均值，SSE 不会增加；
    - 更新步：对固定的一组点，使平方距离和最小的点恰好就是均值，SSE 也不会增加。

    本例中第 1 轮划分的 SSE $=\frac{125}{3}\approx 41.67$，第 2 轮划分降到 $\frac{83}{3}\approx 27.67$。划分的可能性有限，SSE 又只降不升，所以必然在有限步内停下，但停下的地方**不一定是全局最优**（见下一页）。


!!! quote "2026 课上老师补充（16 Sept）"
    **k-means 迭代示意：先猜均值，再“分配—更新”交替进行**

    老师的草图（带箭头）：

    - “Cluster 1” 圈住 $x_1,x_2,x_3$，“Cluster 2” 圈住 $x_4,x_5,x_6$。两个**初始均值** $m_1$、$m_2$（红点）故意画在簇外面：$m_1$ 在 Cluster 1 下方，$m_2$ 在 Cluster 2 右边，表示初始值是随便猜的。
    - **绿色箭头**从 $x_1$ 分别指向 $m_1$ 和 $m_2$：比较距离，把点分给最近的均值（分配步）。
    - **红色箭头**表示均值移动：$m_1$ 移进 Cluster 1（靠近 $x_3$），$m_2$ 移进 Cluster 2（在 $x_4$、$x_5$ 之间）。这是更新步：用簇内点的平均替换旧均值。
    - **黑色箭头**再从 $x_1$ 指向新的 $m_1$ 和 Cluster 2 方向，表示用新均值**重新分配**。

    **讲解**：一轮 k-means = ① 用当前均值把**所有**点分到最近的均值；② 重新计算每个簇的均值。重复 ①② 直到均值不再变化。这和 [Slide 7](#s7) 的伪代码、[Slide 8](#s8) 的五幅小图完全对应。初始均值即使离数据很远，也会在第一次更新后被“拉进”数据里。

### Slide 9 · K-means 的初始化 (Initialization of k-means) { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 第 7 页的算法没有规定初始均值怎么选。一种流行做法是**从样本中随机挑 $k$ 个**作为初始均值。
2. 结果**依赖初始值**，而且经常得到**次优划分** (suboptimal partitions)。标准对策是**多试几组不同的起点** (try a number of different starting points)。

!!! note "前置知识：目标函数、局部最优与全局最优"
    - **目标函数**：衡量结果好坏的一个数，k-means 里就是上一页的 SSE，越小越好。
    - **全局最优**：所有可能的划分里 SSE 最小的那个。
    - **局部最优**：算法走到这里就“卡住”不动了，但存在更好的划分。k-means 每一步只做“局部改进”，所以可能停在局部最优。

!!! example "例子（补充）：同一组数据，初始值不同，结果天差地别"
    4 个点 $(0,0),(0,1),(4,0),(4,1)$，$k=2$。

    - **好的初值**：随机挑到 $(0,0)$ 和 $(4,0)$。分配得 $\{(0,0),(0,1)\}$、$\{(4,0),(4,1)\}$，均值 $(0,0.5)$、$(4,0.5)$，再分配不变。SSE $=4\times 0.5^2=1$。
    - **坏的初值**：随机挑到 $(0,0)$ 和 $(0,1)$。
        - $(4,0)$：到 $(0,0)$ 距离 4，到 $(0,1)$ 距离 $\sqrt{17}\approx 4.12$，归簇 1；
        - $(4,1)$：到 $(0,0)$ 距离 $\sqrt{17}$，到 $(0,1)$ 距离 4，归簇 2；
        - 得 $\{(0,0),(4,0)\}$、$\{(0,1),(4,1)\}$，均值 $(2,0)$、$(2,1)$；
        - 再分配：$(0,0)$ 到 $(2,0)$ 距离 2，到 $(2,1)$ 距离 $\sqrt{5}\approx 2.24$，不变；其余点同理，**算法停止**。SSE $=4\times 2^2=16$。

    同一份数据，一个 SSE 为 1（左右两列，显然正确），一个 SSE 为 16（上下两行），后者就是课件说的 suboptimal partition。

**为什么“多试几组起点”有效**：每次随机起点都可能落到不同的局部最优，跑多次后取 SSE 最小的那次（补充：这是标准做法），得到好结果的概率就大大提高。

!!! tip "考点"
    - 简答：*k-means is sensitive to the initial guess of the means; it may converge to a suboptimal (local optimum) partition. Solution: run k-means several times with different sets of initial means and keep the best result (e.g., the one with the smallest sum of squared errors).*
    - 2026 HW1 Q3(a) 就是用同一批 8 个点、给定不同初始均值，让你算出不同结果，正好印证了这一页。

### Slide 10 · K-means 的缺点 (Disadvantages of k-means) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：课件列出两个缺点。

1. **坏的初值会导致空簇**：如果初始均值 $\mathbf{m}_i$ 猜得很差，可能**没有任何点**被分配给簇 $i$。这时第 7 页“用簇内样本的均值替换 $\mathbf{m}_i$”无法执行（除以 0），实际只得到少于 $k$ 个簇。
2. **$k$ 值不友好 (not user-friendly)**：用户必须事先给出簇数 $k$，可是在聚类之前我们往往根本不知道数据里有几个簇。

!!! example "例子（补充）：空簇是怎么出现的"
    一维数据 $1,2,3,4$，$k=2$，初值猜成 $m_1=2.5$、$m_2=100$。每个点到 $m_1$ 都比到 $m_2$ 近，于是 $C_2=\varnothing$，$m_2=\frac{1}{0}\sum\cdots$ 无定义。

    补充说明：如果按第 9 页的做法**从样本中挑**初始均值（且挑的点互不相同），第一轮里每个初始均值至少“拥有”它自己那个点（距离为 0），第一轮不会出现空簇；但后续迭代中仍有可能出现。

**和后面内容的联系**：第 19 页开始的**层次聚类不需要事先指定 $k$**，先把整棵树状图建出来，事后想要几个簇就在相应高度“切一刀”，正好弥补缺点 2。

!!! tip "考点（2026 HW1 Q3(b) 官方答案的写法）"
    *Advantages:* (1) It is easy to implement. (2) It is easy to understand.

    *Disadvantages:* (1) It is difficult to determine the value of $k$ because we do not know how many clusters there are. (2) k-means is sensitive to the initial guess of the means.

    *Suggestions:* (i) Try different values of $k$ and adopt the most suitable value of $k$. (ii) Try different possible sets of initial guesses.

!!! warning "易错点"
    2026 HW1 Q5 会问“让 $k$ 从 1 开始增加，直到总距离 $e_k$ 收敛就返回 $k$”这种方法行不行。要注意：$k$ 越大，点到最近中心的总距离通常越小，$k=n$ 时直接为 0，所以“误差最小”不能单独作为选 $k$ 的标准（完整解答见本章题库部分）。


!!! quote "2026 课上老师补充（16 Sept）"
    **结果依赖初始均值；怎样衡量“聚得好不好”**

    老师在右上角写了 **“goodness of clustering”**，红字注明：**← avg. dist. bet. a point and its nearest mean**（每个点到它最近均值的平均距离）。然后用同一份数据（左右两团点）画了三个例子，上半部分是初始均值（红点），箭头下方是结果：

    | 例子 | 初始均值 | 得到的结果 | goodness |
    |---|---|---|---|
    | e.g. 1 | 一个在左团上方，一个在右团右侧 | C1 = 左团，C2 = 右团，均值落在两团中心 | **7.2** |
    | e.g. 2 | 两个都在两团之间，一上一下 | C1 = 两团的上半部分，C2 = 两团的下半部分（两个横向长条） | **19.9** |
    | e.g. 3 | 一个在顶部中间，一个远在右边 | C1 = 全部点（一个大椭圆，均值在正中）；C2 = 只有那个远处的均值，**一个点都没有** | **20.1** |

    **讲解**

    - goodness 是“平均距离”，**越小越好**。e.g. 1 的 7.2 最小，就是我们肉眼认为正确的分法。
    - e.g. 2 是 [Slide 9](#s9) 说的**次优划分** (suboptimal partition)：算法收敛了（停下来了），但结果不是最好的。
    - e.g. 3 就是 [Slide 10](#s10) 的第一个缺点：初始均值猜得太差，导致某个簇**没有任何点**（空簇）。
    - 所以实际做法是“多试几组初始均值，选 goodness 最小的那次”。下面 2026 HW1 Q5(a) 里的 $e_k$（点到最近中心的距离之和）就是同一个量，只差一个“除以点数”。

### ✍️ 练习 · 2026 HW1 Q3 · k-means 手算（不同 k 与初始均值）与优缺点 { #HW26-1-Q3 }

<span class="src src-hw26">2026 HW1 Q3</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 7](#s7)、[Slide 9](#s9)、[Slide 10](#s10)

历年同题：历年作业 HW1 Q6 (a)(b)（同一组 8 个点、同样的问法）。那道题还多一个 (c) 小问，见本章 [历年作业 HW1 Q6(c)](#PHW1-Q6)。

!!! question "题目（原文）"
    **Q3 [20 Marks]**

    Consider the following eight two-dimensional data points:

    $x_1$:(15, 10), $x_2$: (3, 10), $x_3$: (15, 12), $x_4$: (3, 14), $x_5$: (18, 13), $x_6$: (1, 7), $x_7$: (10, 1), $x_8$: (10, 30)

    Consider algorithm k-means.

    (a) Please answer the following questions. You are required to show the information about each final cluster (including the mean of the cluster and all data points in this cluster). You can consider writing a program for this part but you are not required to submit the program.

    - (i) If k = 2 and the initial means are (10, 1) and (10, 30), what is the output of the algorithm?
    - (ii) If k = 2 and the initial means are (3, 10) and (15, 10), what is the output of the algorithm?
    - (iii) If k = 3 and the initial means are (10, 1), (10, 30) and (3, 10), what is the output of the algorithm?
    - (iv) If k = 4 and the initial means are (10, 1), (10, 30), (3, 10) and (15, 10), what is the output of the algorithm?

    (b) What are the advantages and the disadvantages of algorithm k-means?
    For each disadvantage, please also give a suggestion to enhance algorithm k-means.

??? success "分步解析与答案"
    **思路**：严格按 [Slide 7](#s7) 的流程做：① 用当前均值把**所有** 8 个点分到最近的均值；② 重新计算每个簇的均值；③ 均值不变就停止，否则回到 ①。比较远近时只比较**平方距离** $(\Delta x)^2+(\Delta y)^2$，不开根号不影响大小关系，还能避免小数误差。官方解答只给了最终结果，下面把每一轮补全，最后再给官方答案。

    **(a)(i)** $k=2$，初始均值 $m_1=(10,1)$，$m_2=(10,30)$。

    第 1 轮分配（表中是平方距离）：

    | 点 | 到 $m_1=(10,1)$ | 到 $m_2=(10,30)$ | 归入 |
    |---|---|---|---|
    | $x_1$ (15,10) | $25+81=106$ | $25+400=425$ | C1 |
    | $x_2$ (3,10) | $49+81=130$ | $49+400=449$ | C1 |
    | $x_3$ (15,12) | $25+121=146$ | $25+324=349$ | C1 |
    | $x_4$ (3,14) | $49+169=218$ | $49+256=305$ | C1 |
    | $x_5$ (18,13) | $64+144=208$ | $64+289=353$ | C1 |
    | $x_6$ (1,7) | $81+36=117$ | $81+529=610$ | C1 |
    | $x_7$ (10,1) | $0$ | $841$ | C1 |
    | $x_8$ (10,30) | $841$ | $0$ | C2 |

    第 1 轮更新：

    $$
    m_1=\left(\frac{15+3+15+3+18+1+10}{7},\frac{10+10+12+14+13+7+1}{7}\right)=\left(\frac{65}{7},\frac{67}{7}\right)\approx(9.2857,9.5714),\qquad m_2=(10,30)
    $$

    第 2 轮分配：$x_1$–$x_7$ 到新 $m_1$ 的平方距离分别约为 32.84、39.69、38.55、59.12、87.69、75.27、73.98，都远小于它们到 $m_2$ 的距离（305–841）；$x_8$ 到 $m_2$ 的距离是 0。分配不变，所以均值不变，**算法停止**。

    结果：$x_8=(10,30)$ 离其他点很远，它一个点“霸占”了一个均值，其余 7 个点只能挤在另一个簇里。

    **(a)(ii)** $k=2$，初始均值 $m_1=(3,10)$，$m_2=(15,10)$。

    第 1 轮分配：

    | 点 | 到 $m_1=(3,10)$ | 到 $m_2=(15,10)$ | 归入 |
    |---|---|---|---|
    | $x_1$ (15,10) | 144 | 0 | C2 |
    | $x_2$ (3,10) | 0 | 144 | C1 |
    | $x_3$ (15,12) | 148 | 4 | C2 |
    | $x_4$ (3,14) | 16 | 160 | C1 |
    | $x_5$ (18,13) | 234 | 18 | C2 |
    | $x_6$ (1,7) | 13 | 205 | C1 |
    | $x_7$ (10,1) | $49+81=130$ | $25+81=106$ | **C2** |
    | $x_8$ (10,30) | 449 | 425 | C2 |

    第 1 轮更新：$C_1=\{x_2,x_4,x_6\}$，$m_1=\left(\frac{3+3+1}{3},\frac{10+14+7}{3}\right)=\left(\frac{7}{3},\frac{31}{3}\right)\approx(2.33,10.33)$；$C_2=\{x_1,x_3,x_5,x_7,x_8\}$，$m_2=\left(\frac{15+15+18+10+10}{5},\frac{10+12+13+1+30}{5}\right)=\left(\frac{68}{5},\frac{66}{5}\right)=(13.6,13.2)$。

    第 2 轮分配（均值 $(2.33,10.33)$、$(13.6,13.2)$）：

    | 点 | 到 $m_1$ | 到 $m_2$ | 归入 |
    |---|---|---|---|
    | $x_1$ | 160.56 | 12.20 | C2 |
    | $x_2$ | 0.56 | 122.60 | C1 |
    | $x_3$ | 163.22 | 3.40 | C2 |
    | $x_4$ | 13.89 | 113.00 | C1 |
    | $x_5$ | 252.56 | 19.40 | C2 |
    | $x_6$ | 12.89 | 197.20 | C1 |
    | $x_7$ | **145.89** | 161.80 | **C1（换簇了）** |
    | $x_8$ | 445.56 | 295.20 | C2 |

    用分数精确核对 $x_7$：到 $m_1$ 为 $\left(10-\frac{7}{3}\right)^2+\left(1-\frac{31}{3}\right)^2=\frac{529+784}{9}=\frac{1313}{9}\approx145.89$；到 $m_2$ 为 $3.6^2+12.2^2=12.96+148.84=161.8$。所以 $x_7$ 从 C2 换到 C1。

    第 2 轮更新：$C_1=\{x_2,x_4,x_6,x_7\}$，$m_1=\left(\frac{3+3+1+10}{4},\frac{10+14+7+1}{4}\right)=\left(\frac{17}{4},8\right)=(4.25,8)$；$C_2=\{x_1,x_3,x_5,x_8\}$，$m_2=\left(\frac{15+15+18+10}{4},\frac{10+12+13+30}{4}\right)=\left(\frac{29}{2},\frac{65}{4}\right)=(14.5,16.25)$。

    第 3 轮分配（均值 $(4.25,8)$、$(14.5,16.25)$）：$x_1$ 119.56 / 39.31 → C2；$x_2$ 5.56 / 171.31 → C1；$x_3$ 131.56 / 18.31 → C2；$x_4$ 37.56 / 137.31 → C1；$x_5$ 214.06 / 22.81 → C2；$x_6$ 11.56 / 267.81 → C1；$x_7$ 82.06 / 252.81 → C1；$x_8$ 517.06 / 209.31 → C2。分配不变，**停止**。

    **(a)(iii)** $k=3$，初始均值 $m_1=(10,1)$，$m_2=(10,30)$，$m_3=(3,10)$。

    第 1 轮分配（三个数依次是到 $m_1$、$m_2$、$m_3$ 的平方距离）：

    | 点 | 平方距离 | 归入 |
    |---|---|---|
    | $x_1$ | 106 / 425 / 144 | C1 |
    | $x_2$ | 130 / 449 / 0 | C3 |
    | $x_3$ | **146** / 349 / **148** | C1（只差 2，要算仔细） |
    | $x_4$ | 218 / 305 / 16 | C3 |
    | $x_5$ | 208 / 353 / 234 | C1 |
    | $x_6$ | 117 / 610 / 13 | C3 |
    | $x_7$ | 0 / 841 / 130 | C1 |
    | $x_8$ | 841 / 0 / 449 | C2 |

    第 1 轮更新：$C_1=\{x_1,x_3,x_5,x_7\}$，$m_1=\left(\frac{15+15+18+10}{4},\frac{10+12+13+1}{4}\right)=\left(\frac{58}{4},\frac{36}{4}\right)=(14.5,9)$；$C_2=\{x_8\}$，$m_2=(10,30)$；$C_3=\{x_2,x_4,x_6\}$，$m_3=\left(\frac{7}{3},\frac{31}{3}\right)\approx(2.33,10.33)$。

    第 2 轮分配：$x_1$ 1.25 / 425 / 160.56 → C1；$x_2$ 133.25 / 449 / 0.56 → C3；$x_3$ 9.25 / 349 / 163.22 → C1；$x_4$ 157.25 / 305 / 13.89 → C3；$x_5$ 28.25 / 353 / 252.56 → C1；$x_6$ 186.25 / 610 / 12.89 → C3；$x_7$ 84.25 / 841 / 145.89 → C1；$x_8$ 461.25 / 0 / 445.56 → C2。分配不变，**停止**。

    **(a)(iv)** $k=4$，初始均值 $(10,1)$、$(10,30)$、$(3,10)$、$(15,10)$。

    第 1 轮分配（四个数依次是到 $m_1$–$m_4$ 的平方距离）：

    | 点 | 平方距离 | 归入 |
    |---|---|---|
    | $x_1$ | 106 / 425 / 144 / 0 | C4 |
    | $x_2$ | 130 / 449 / 0 / 144 | C3 |
    | $x_3$ | 146 / 349 / 148 / 4 | C4 |
    | $x_4$ | 218 / 305 / 16 / 160 | C3 |
    | $x_5$ | 208 / 353 / 234 / 18 | C4 |
    | $x_6$ | 117 / 610 / 13 / 205 | C3 |
    | $x_7$ | 0 / 841 / 130 / 106 | C1 |
    | $x_8$ | 841 / 0 / 449 / 425 | C2 |

    第 1 轮更新：$C_1=\{x_7\}$，$m_1=(10,1)$；$C_2=\{x_8\}$，$m_2=(10,30)$；$C_3=\{x_2,x_4,x_6\}$，$m_3=\left(\frac{7}{3},\frac{31}{3}\right)$；$C_4=\{x_1,x_3,x_5\}$，$m_4=\left(\frac{15+15+18}{3},\frac{10+12+13}{3}\right)=\left(16,\frac{35}{3}\right)\approx(16,11.6667)$。

    第 2 轮分配：$x_1$ 到 $m_4$ 只有 3.78，$x_3$ 1.11，$x_5$ 5.78，仍归 C4；$x_2$、$x_4$、$x_6$ 到 $m_3$ 分别 0.56、13.89、12.89，仍归 C3；$x_7$ 到 $m_1$ 为 0（到 $m_3$、$m_4$ 为 145.89、149.78），仍归 C1；$x_8$ 仍归 C2。分配不变，**停止**。

    **(a) 最终答案（官方）**

    | 小问 | 簇 | 均值 (mean) | 点 |
    |---|---|---|---|
    | (i) | Cluster1 | (9.2857, 9.5714) | $x_1,x_2,x_3,x_4,x_5,x_6,x_7$ |
    | (i) | Cluster2 | (10.0000, 30.0000) | $x_8$ |
    | (ii) | Cluster1 | (4.2500, 8.0000) | $x_2,x_4,x_6,x_7$ |
    | (ii) | Cluster2 | (14.5000, 16.2500) | $x_1,x_3,x_5,x_8$ |
    | (iii) | Cluster1 | (14.5, 9) | $x_1,x_3,x_5,x_7$ |
    | (iii) | Cluster2 | (10, 30) | $x_8$ |
    | (iii) | Cluster3 | (2.33, 10.33) | $x_2,x_4,x_6$ |
    | (iv) | Cluster1 | (10, 1) | $x_7$ |
    | (iv) | Cluster2 | (10, 30) | $x_8$ |
    | (iv) | Cluster3 | (2.3333, 10.3333) | $x_2,x_4,x_6$ |
    | (iv) | Cluster4 | (16, 11.6667) | $x_1,x_3,x_5$ |

    对比 (i) 和 (ii)：同样是 $k=2$，只是初始均值不同，结果完全不一样。这正是 [Slide 9](#s9) 说的“结果依赖初始值”，也是 (b) 里缺点 2 的现成例子。

    **(b) 官方答案**

    Advantages:

    1. It is easy to implement.
    2. It is easy to understand.

    Disadvantages:

    1. It is difficult to determine the value of k because we do not know how many clusters.
    2. K-mean is sensitive to the initial guess of the means.

    For each disadvantage, we can overcome with the following suggestion.

    - i. We can try different values of k and adopt the most suitable value of k.
    - ii. We can try different possible sets of initial guesses.

    **讲解**：缺点 1 对应 [Slide 10](#s10) 的 “The value of k is not user-friendly”；缺点 2 对应 [Slide 9](#s9) 的 “results depend on the initial values … try a number of different starting points”。两条改进各对一条缺点：k 不知道就多试几个 k，挑最合适的（怎样算“最合适”见下一题 Q5(a) 的轮廓系数）；初值敏感就多试几组初值，挑结果最好的（例如点到最近均值的总距离最小的那次）。

    **考场标准答法（English）**

    *(a) For each case, I list each final cluster with its mean and members (table above). In each iteration, every point is assigned to its nearest mean and then every mean is recomputed; the algorithm stops when no mean changes. In (ii), $x_7$ is first assigned to the cluster with mean (15, 10) but moves to the other cluster in the second iteration.*

    *(b) Advantages: easy to implement and easy to understand. Disadvantages: (1) it is difficult to determine k since we do not know the number of clusters in advance — try different values of k and adopt the most suitable one; (2) it is sensitive to the initial guess of the means — try different sets of initial means and keep the best result.*

!!! warning "易错点"
    - **(ii) 的陷阱**：第 1 轮 $x_7=(10,1)$ 离 $(15,10)$ 更近（106 < 130），先进了 C2，第 2 轮均值更新后才换到 C1。只算一轮就停，答案就错了。一定要算到“分配不再变化”为止。
    - **(iii) 的 $x_3$**：第 1 轮到 $m_1$、$m_3$ 的平方距离是 146 和 148，只差 2，心算很容易出错。
    - **小数位**：官方答案有的写 2 位（2.33），有的写 4 位（2.3333）。自己作答时用分数（如 $\frac{7}{3},\frac{31}{3}$）最稳，最后再化成小数。
    - **(b) 必须写出官方的两点**（k 难确定、对初始均值敏感）以及各自的改进。2026 交上去的一份答案列了很多别的缺点（对离群点敏感、只适合球形簇、只能处理数值属性等），这些不算错，但官方这两点不能缺。

### ✍️ 练习 · 2026 HW1 Q5(a) · 怎样确定 k：误差收敛法为何不行，改用轮廓系数 { #HW26-1-Q5a }

<span class="src src-hw26">2026 HW1 Q5(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 7](#s7)、[Slide 10](#s10)

历年同题：历年作业 HW1 Q7(a)（题目与官方解答完全相同）。

!!! question "题目（原文）"
    **Q5 [20 Marks]**

    (a) One disadvantage of method k-means is that k (i.e., the number of clusters) should be pre-determined. One may suggest the following method to determine parameter k.

    - Step 1: Set variable $e_0$ to $\infty$
    - Step 2: Set k to 1 initially
    - Step 3: Run the original k-means method and obtain k cluster centers (or means)
    - Step 4: Set variable $e_k$ to the sum of the distances between points and their closest cluster centers (according to the k cluster centers found).
    - Step 5: If $e_k$ converges (i.e., $(e_{k-1}-e_k)$ is equal to 0 or an extremely small number), then return k.
        Otherwise, increment k by 1 and repeat Step 3 to Step 4.

    Can the above method determine a good value for k (i.e., the number of clusters)? Please explain.
    If your answer is no, please also give an algorithm to determine a good value for k and explain why it is better than the above method.

??? success "分步解析与答案"
    !!! note "前置知识：轮廓系数 (Silhouette Coefficient)（课件没有，官方答案要用）"
        对每个点 $p$ 算两个平均距离：

        - $a$ = **簇内平均距离** (mean intra-cluster distance)：$p$ 到**同簇其他点**的平均距离。$a$ 小说明 $p$ 所在的簇很紧凑。
        - $b$ = **最近邻簇平均距离** (mean nearest-cluster distance)：对每个 $p$ 不在其中的簇，算 $p$ 到该簇所有点的平均距离，取其中**最小**的那个。这个簇叫 $p$ 的“nearest cluster”。$b$ 大说明 $p$ 和别的簇分得很开。

        $$
        S(p)=\frac{b-a}{\max(a,b)}
        $$

        - $S(p)$ 在 $-1$ 到 $1$ 之间。$a\ll b$ 时 $S(p)\approx 1$（分得好）；$a\approx b$ 时 $S(p)\approx 0$（处在两簇边界上）；$a>b$ 时 $S(p)<0$（可能分错了簇）。
        - 约定：如果 $p$ 所在的簇只有它一个点，$S(p)=0$。
        - $d_k$ = 用 $k$ 个簇聚类后，所有点的 $S(p)$ 的平均值。$d_k$ 越大，聚类越好。

    **思路**：先说明题目的方法为什么选不出好的 $k$（关键：$e_k$ 随 $k$ 增大只会变小，$k=n$ 时为 0），再给出“用平均轮廓系数 $d_k$ 选 $k$”的算法，并解释它为什么既惩罚 $k$ 太大，也惩罚 $k$ 太小。

    **第 1 部分：No（官方）**

    *No. This is because this algorithm terminates when k is equal to the total number of data points. In this case, $e_k$ is equal to 0. Even if k is larger, $e_k$ is also equal to 0 and thus $e_k$ converges. The value k is not what we desire because we want to group "similar" points.*

    **讲解**：$e_k$ 是“点到最近中心的距离之和”，也就是老师课上说的 goodness of clustering（见本页 Slide 10 后的老师补充）。中心越多，每个点离最近中心只会越近，所以 $e_k$ 随 $k$ 增大而减小；当 $k=n$（点数）时每个点自己就是一个中心，$e_n=0$，再增大 $k$ 也一直是 0，差值 $e_{k-1}-e_k=0$，“收敛”条件这时才一定满足。于是这个方法会把 $k$ 推到 $n$ 附近，每个点自成一簇，完全失去“把相似的点分到一组”的意义。

    **第 2 部分：改进算法（官方）**

    *We define S(p) for a data point p as $S(p)=(b-a)/\max(a,b)$, where a is the mean intra-cluster distance (from p to other points in the same cluster) and b is the mean nearest-cluster distance (from p to all the points in the "nearest cluster" that p is not part of), which can also be thought as a type of inter-cluster distance. S(p)=0 if p is the only one point in the its cluster. The "nearest cluster" of p is set to the one with the smallest mean distance from p to all the points in it. It is also called Silhouette Coefficient. Let $d_k$ be the average Silhouette Coefficient over all data points.*

    *Alg:*

    - *a. First, compute $d_k$.*
    - *b. We change Step 4 from $e_k$ to $d_k$.*
    - *c. We change Step 5 to the following: We repeat Step 3 to Step 4 for different possible values of k and obtain the corresponding values of $d_k$.*
    - *d. We find the k s.t. $d_k$ is maximized.*

    也就是：对一系列候选的 $k$，各跑一次 k-means，算出平均轮廓系数 $d_k$，最后取 $d_k$ **最大**的那个 $k$。

    **第 3 部分：为什么更好（官方的理由，逐条解释）**

    1. **$k$ 比真实簇数大**：一个真实的簇会被多个均值瓜分，原本应该在一起的近邻点被分到不同的组。这时对这些点来说，“最近的别的簇”就是刚被切出去的那一块，离得很近，所以 $b$ 很小，$S(p)$ 很小，$d_k$ 也小。
    2. **$k$ 比真实簇数小**：两个或更多真实簇只能共用一个均值。官方分两种情况（原图描述如下）：
        - **Case 1**：两个大椭圆 Group1、Group 2 左右相切。Cluster 1 在 Group1 左端，Cluster 3 在 Group 2 右端，Cluster 2 正好跨在两个椭圆相切处，被劈成两半。官方：*when k=2, cluster 2 is split into group 1 and group 2. It is easy to see that $d_k$ is small since the inter-cluster distance b is small and the intra-cluster distance a is large.*（被劈开的 Cluster 2 的点，到另一组的距离很近，$b$ 小；同组里还有远处的 Cluster 1 或 3，$a$ 大。）
        - **Case 2**：两个竖长椭圆，Group 1 装着 Cluster 2（上）和 Cluster 1（下），Group 2 装着另外两个簇。$k=2$ 时两组之间分得很开（$b$ 大），但组内包含两个相距较远的簇，$a$ 也很大。$k=4$ 时四个簇各成一组（四个小椭圆），$a$ 变小，所以 $d_4>d_2$。官方：*Obviously, $d_k$ in this case is larger because its intra-cluster a is smaller.*

    官方结论：*In conclusion, if we find k s.t. $d_k$ is maximized, we can find a good value for the number of clusters.*

    另外，单点簇的 $S(p)$ 规定为 0，所以 $k=n$（全是单点簇）时 $d_n=0$，不可能得高分。这一点正好堵住了原方法“推到 $k=n$”的漏洞。

    !!! example "补充小例子：一维 4 个点 0, 1, 10, 11（自查过）"
        - **原方法**：$e_1=5.5+4.5+4.5+5.5=20$（均值 5.5）；$e_2=0.5\times4=2$（$\{0,1\},\{10,11\}$）；$e_3=1$（如 $\{0,1\},\{10\},\{11\}$）；$e_4=0$。相邻差值依次是 18、1、1，到 $k=2$ 时差值 18 一点也不“小”，规则不会停在明显正确的 $k=2$，只会继续往 $k=n$ 走。
        - **轮廓系数**，$k=2$（$\{0,1\},\{10,11\}$）：点 0：$a=1$，$b=\frac{10+11}{2}=10.5$，$S=\frac{9.5}{10.5}\approx0.905$；点 1：$a=1$，$b=\frac{9+10}{2}=9.5$，$S=\frac{8.5}{9.5}\approx0.895$；由对称性点 10、11 同理。$d_2\approx\frac{0.905+0.895}{2}\approx0.900$。
        - $k=3$（$\{0,1\},\{10\},\{11\}$）：点 0：$a=1$，$b=\min(10,11)=10$，$S=0.9$；点 1：$a=1$，$b=\min(9,10)=9$，$S=\frac{8}{9}\approx0.889$；点 10、11 是单点簇，$S=0$。$d_3\approx\frac{0.9+0.889}{4}\approx0.447$。
        - $k=4$：全是单点簇，$d_4=0$。
        - 所以 $d_k$ 在 $k=2$ 最大，选出 $k=2$。

    **考场标准答法（English）**

    *No. $e_k$ never increases as k increases, and $e_k=0$ when k equals the number of data points (each point is its own center), and it stays 0 for larger k. So the rule only "converges" when k reaches n, which puts every point in its own cluster instead of grouping similar points.*

    *Better method: for each point p, define the silhouette coefficient $S(p)=(b-a)/\max(a,b)$, where a is the mean distance from p to the other points in its cluster and b is the mean distance from p to the points of its nearest other cluster ($S(p)=0$ if p is alone in its cluster). Let $d_k$ be the average of $S(p)$ over all points. Run k-means for different values of k, compute $d_k$, and return the k that maximizes $d_k$. It is better because if k is too large, a real cluster is split, b becomes small and $d_k$ is small; if k is too small, different clusters are merged, a becomes large and $d_k$ is small. $d_k$ is maximized when k matches the real number of clusters.*

!!! warning "易错点"
    - 不能只说“No”，要说清**为什么**：$e_k$ 单调不增，$k=n$ 时为 0，所以规则会把 $k$ 推向 $n$。
    - 给出轮廓系数后，必须解释它为什么更好：$k$ 太大 → $b$ 小；$k$ 太小 → $a$ 大；两种情况 $d_k$ 都小。2026 有同学只举了数值例子，没写这段理由，就不完整。
    - $b$ 是到“**最近的**别的簇”的平均距离，不是到所有别的点的平均距离。
    - 单点簇的 $S(p)$ 定义为 0，别忘了写。

### ✍️ 练习 · 历年作业 HW1 Q8 · 只有类别属性时怎样用 k-medoids { #PHW1-Q8 }

<span class="src src-hwpast">历年作业 HW1 Q8</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 7](#s7)

⚠️ 2026 课件没有讲 k-medoids（题干自带定义，只需会 k-means），优先级较低。

!!! question "题目（原文）"
    (a) In class, we learnt k-means where the center of each cluster is the "average" or "mean" of all data points assigned to this cluster. k-medoids is exactly the same as k-means except that the center of each cluster is defined to be one of the data points assigned to this cluster which has the minimum average distance between this point and another point assigned to this cluster.

    One disadvantage of method k-medoids is that all data points given are based on numeric attributes only.

    The major principle of k-medoids is to find the closest center for each data point and update the center of each cluster with all points assigned to this cluster iteratively.

    Consider that the data points have only categorical attributes. We would like to adopt the major principle of k-medoids for clustering on these data points. Please write down how you adapt this k-medoids method for this purpose.

??? success "分步解析与答案"
    !!! note "前置知识：k-medoids 与类别属性"
        - **k-medoids**：和 k-means 一样“分配—更新”交替进行，唯一区别是簇中心必须是**簇里的一个真实数据点**，叫 medoid（中心点）。更新时，在簇内挑出“到簇内其他点平均距离最小”的那个点当新中心。
        - **类别属性** (categorical attribute)：取值是名字、类别，而不是数字，例如城市 = Hong Kong / Macau / New York。这种值不能相加、不能求平均（“香港 + 纽约”除以 2 没有意义）。

    **思路**：k-medoids 的两个动作是“把点分给最近的中心”和“在簇内选出平均距离最小的点做新中心”。两步都**只需要两点之间的距离**，不需要求平均。所以只要给类别属性定义一个距离，k-medoids 的流程就能原封不动地用。

    **官方答案**

    *We could define a distance function $dist_i(.,.)$ between any 2 possible values for each categorical attribute i where the distance value is smaller whenever these 2 values are similar. For example, the distance between "Hong Kong" and "Macau" is smaller than the distance between "Hong Kong" and "New York".*

    *The distance between a point $(a_1,a_2,\dots,a_d)$ and another point $(b_1,b_2,\dots,b_d)$ is defined to be*

    $$
    \sum_{i=1}^{d}dist_i(a_i,b_i)^2 .
    $$

    *Then, we could adopt the major principle of k-medoids.*

    **逐步解释**

    1. **每个属性单独定义值与值之间的距离** $dist_i$：值越相似，距离越小。香港和澳门地理、文化都接近，所以距离小；香港和纽约差别大，所以距离大。具体数值可以按领域知识设定。
    2. **把各属性的距离合起来**：对 $d$ 个属性，每个属性的距离平方后相加。这和欧氏距离的平方 $\sum_i(a_i-b_i)^2$ 是同一个形式，只是把 “$a_i-b_i$” 换成了 $dist_i(a_i,b_i)$。
    3. **照常运行 k-medoids**：分配步用这个距离找最近的 medoid；更新步在每个簇里，对每个候选点算它到簇内其他点的平均距离，取最小的当新 medoid。重复到 medoid 不再变化。因为 medoid 一定是真实数据点，整个过程从来不需要“对类别值求平均”。

    !!! example "补充：最简单的 $dist_i$ 与一个小算例"
        不知道值之间有多相似时，常用“**相同为 0，不同为 1**”（simple matching）：$dist_i(a_i,b_i)=0$ 若 $a_i=b_i$，否则为 1。这时总距离就是“有几个属性不同”。

        某簇有 3 个点（属性：城市, 颜色）：$p_1=(\text{HK},\text{red})$，$p_2=(\text{HK},\text{blue})$，$p_3=(\text{Macau},\text{red})$。

        - $d(p_1,p_2)=0+1=1$，$d(p_1,p_3)=1+0=1$，$d(p_2,p_3)=1+1=2$。
        - 到簇内其他点的平均距离：$p_1$ 为 $\frac{1+1}{2}=1$，$p_2$ 为 $\frac{1+2}{2}=1.5$，$p_3$ 为 $\frac{1+2}{2}=1.5$。
        - 所以这个簇的 medoid 是 $p_1$。

    **考场标准答法（English）**

    *For each categorical attribute i, define a distance function $dist_i(\cdot,\cdot)$ between any two possible values, which is smaller when the two values are more similar (e.g., dist("Hong Kong", "Macau") < dist("Hong Kong", "New York")). Define the distance between two points $(a_1,\dots,a_d)$ and $(b_1,\dots,b_d)$ as $\sum_{i=1}^{d}dist_i(a_i,b_i)^2$. Since a medoid is an actual data point, k-medoids only needs pairwise distances and never computes a mean, so we can then apply the major principle of k-medoids directly: assign each point to its closest medoid, and update the medoid of each cluster to the point with the minimum average distance to the other points in the cluster, iteratively.*

## 顺序 K-means { #sec-1-sequential-k-means }

### Slide 11 · 路线图：顺序 K-means (Clustering Methods) { #s11 }

![L04 Slide 11](../assets/slides/L04/s011.jpg){ .slide loading=lazy }

同第 5 页的目录，这次黄圈圈住 **Sequential K-means Clustering**：原始 k-means 讲完，进入它的第一个变体“顺序 k-means”。

### Slide 12 · 为什么需要顺序 K-means (Sequential k-Means Clustering) { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 修改 k-means 的另一种方式：**每次只用一个样本更新均值** (update the means one example at a time)，而不是像原始版那样所有样本分配完后一起更新 (all at once)。
2. 这在样本**随时间陆续到达**、而我们想在**看到全部样本之前**就开始聚类的场景下特别有吸引力。
3. 下一页给出这个“顺序运行”的 k-means 版本。

**为什么**：原始 k-means 是**批处理** (batch)，每一轮都要扫描全部数据，而且要反复扫很多轮。如果数据是源源不断的**数据流** (data stream，例如传感器读数、网站点击)，就没有“全部数据”可言。顺序版本每来一个点就处理一个点，处理完就可以丢掉，只需保存 $k$ 个均值和 $k$ 个计数（补充：内存只与 $k$ 有关，与数据量无关；这个思想在 L13 数据流一章会反复出现）。

!!! info "直观理解"
    原始 k-means 像期末一次性批改全班试卷，批完统一算平均分；顺序 k-means 像每交上来一份就批一份，并立刻更新当前的平均分。

### Slide 13 · 顺序 K-means 算法 (Sequential k-Means Clustering) { #s13 }

![L04 Slide 13](../assets/slides/L04/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：算法如下。

```text
Make initial guesses for the means m1, m2, ..., mk
Set the counts n1, n2, ..., nk to zero
Until interrupted:
    Acquire the next example, x
    If mi is closest to x:
        Increment ni
        Replace mi by mi + (1/ni) * (x - mi)
```

- $n_i$ 记录目前为止有几个样本被分到簇 $i$，初始为 0。
- “Until interrupted”：没有收敛条件，数据来一个处理一个，直到外部叫停。
- 每个新样本 $\mathbf{x}$ **只被分配一次**：找到离它最近的 $\mathbf{m}_i$，计数加 1，然后只更新这一个均值。

!!! note "前置知识：平均数的增量更新"
    设前 $n-1$ 个数的平均为 $\mu_{n-1}$，第 $n$ 个数 $x$ 到来后的新平均是

    $$
    \mu_n=\frac{(n-1)\mu_{n-1}+x}{n}=\mu_{n-1}+\frac{1}{n}(x-\mu_{n-1})
    $$

    （第二个等号：$\frac{(n-1)\mu_{n-1}+x}{n}=\frac{n\mu_{n-1}-\mu_{n-1}+x}{n}=\mu_{n-1}+\frac{x-\mu_{n-1}}{n}$。）

    所以不必保存所有旧数据，只要保存“当前平均 + 个数”就能更新平均。课件的更新式 $\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ 就是这个公式（$n_i$ 是**已经加 1 之后**的计数）。

**直观理解**：$\mathbf{x}-\mathbf{m}_i$ 是“新样本相对当前均值的偏差”，均值朝新样本方向挪动偏差的 $\frac{1}{n_i}$。簇里点越多，单个新点的影响越小。

!!! example "手算演示（补充，一维）"
    $k=2$，初值 $m_1=1$，$m_2=9$，$n_1=n_2=0$。样本依次到达：$2,10,4,6,8$。

    | 到达 $x$ | 到 $m_1$ / 到 $m_2$ | 选中 | 计数 | 更新 |
    |---|---|---|---|---|
    | 2 | 1 / 7 | $m_1$ | $n_1=1$ | $m_1=1+\frac{1}{1}(2-1)=2$ |
    | 10 | 8 / 1 | $m_2$ | $n_2=1$ | $m_2=9+\frac{1}{1}(10-9)=10$ |
    | 4 | 2 / 6 | $m_1$ | $n_1=2$ | $m_1=2+\frac{1}{2}(4-2)=3$ |
    | 6 | 3 / 4 | $m_1$ | $n_1=3$ | $m_1=3+\frac{1}{3}(6-3)=4$ |
    | 8 | 4 / 2 | $m_2$ | $n_2=2$ | $m_2=10+\frac{1}{2}(8-10)=9$ |

    核对：$m_1=4$ 正是 $\{2,4,6\}$ 的平均，$m_2=9$ 正是 $\{10,8\}$ 的平均。

    重要观察：因为计数从 0 开始，**第一个分到簇 $i$ 的样本会把初值整个覆盖**（步长 $\frac{1}{1}=1$，$\mathbf{m}_i=\mathbf{x}$）。所以初值只影响“早期样本被分给谁”，之后 $\mathbf{m}_i$ 永远等于分到该簇的所有样本的普通平均。

!!! tip "考点：original 与 sequential 的结果一定相同吗？（历年 HW A06(c)）"
    答案：**No.** 两点本质区别：sequential 里每个样本**只在到达时分配一次、以后不再重新分配**，而且结果**依赖样本到达的顺序**；original 会反复重新分配所有点直到稳定。

    最小反例（补充）：一维，$k=2$，两种方法初值都是 $m_1=0$、$m_2=10$，数据 $6,4$（按此顺序到达）。

    - Original：6 归 $m_2$（4<6），4 归 $m_1$（4<6），得 $\{4\},\{6\}$，均值 4、6；再分配不变，所以 $O_1=\{\{4\},\{6\}\}$。
    - Sequential：6 先到，归 $m_2$，$m_2=6$；4 到达时 $\lvert 4-0\rvert=4>\lvert 4-6\rvert=2$，归 $m_2$，$m_2=6+\frac{1}{2}(4-6)=5$。$O_2$：簇 1 为空，簇 2 $=\{4,6\}$。

    所以 $O_1\neq O_2$。英文答法：*No. In sequential k-means, each point is assigned only once when it arrives and is never reassigned, and the result depends on the arrival order, while original k-means repeatedly reassigns all points until the means converge.*

!!! warning "易错点"
    - $\frac{1}{n_i}$ 里的 $n_i$ 用的是**加 1 之后**的值（先 Increment 再 Replace）。如果用加 1 之前的值，第一次更新会除以 0。
    - 顺序 k-means 每来一个样本只更新**一个**均值，其他均值不动。


!!! quote "2026 课上老师补充（16 Sept）"
    **为什么需要顺序 k-means：新数据来了不想从头再算**

    老师画了一条时间线：

    - **2:43 pm**：数据（两团点）→ 送进 [Org. k-means]（红字：“10 mins”）→ 得到 C1（均值 $m_1$）和 C2（均值 $m_2$）。
    - **2:45 pm**：来了一个“new”点（大蓝点）→ 数据 + 新点 → 再送进 [Org. k-means]（红字：“~10 mins”）→ 又得到两个簇（新点落进左边的簇）。
    - 下一页：C1（$m_1$，$n_1=4$）和 C2（$m_2$，$n_2=6$），加上一个 “new data point” → 送进 [Seq. k-means]（红字：“**1 sec**”）→ C1 吸收了新点，$m_1$ 更新；C2 不变。

    **讲解**：原始 k-means 每来一个新点都要对全部数据从头迭代一遍，每次约 10 分钟；顺序 k-means 只需要把新点分给最近的均值，并用 [Slide 13](#s13) 的公式更新**这一个**均值，约 1 秒。这正是 [Slide 12](#s12) 所说的场景：数据陆续到达 (acquired over a period of time)，我们想在看到全部数据之前就开始聚类。每个簇只需记住两样东西：当前均值 $m_i$ 和点数 $n_i$。

!!! quote "2026 课上老师补充（16 Sept）"
    **顺序 k-means 的更新式算出来的就是真正的平均值**

    老师画了 C1（“$n_1=$ ~~0~~ 1”，0 被改成 1）和 C2（$n_2=0$）。第一个点 $x_1$ 离 $m_1$ 更近：

    $$
    m_1\leftarrow m_1+\frac{1}{n_1}(x_1-m_1)=m_1+\frac{1}{1}(x_1-m_1)=x_1
    $$

    接着 $n_1$ 变成 2，第二个点 $x_2$ 也离 $m_1$ 更近（此时 $m_1$ 就在 $x_1$ 的位置）：

    $$
    \begin{aligned}
    m_1&\leftarrow m_1+\frac{1}{n_1}(x_2-m_1)\\
    &=m_1+\frac{1}{2}(x_2-m_1)\\
    &=x_1+\frac{1}{2}(x_2-x_1)\\
    &=\frac{2x_1+x_2-x_1}{2}\\
    &=\frac{x_1+x_2}{2}
    \end{aligned}
    $$

    最后画出包含 $x_1$、$x_2$ 的簇，标注 “mean $=\frac{x_1+x_2}{2}$”。

    **讲解**

    - 计数 $n_1$ 从 0 开始，先加 1 再更新，所以第一次的步长是 $\frac{1}{1}=1$：第一个点直接把初始猜测**整个覆盖**掉，$m_1=x_1$。初始均值只决定“早期的点分给谁”，不会留在最终均值里。
    - 第二个点之后 $m_1=\frac{x_1+x_2}{2}$，正好是两点的普通平均。一般地，分进 $t$ 个点后，$m_1$ 就是这 $t$ 个点的平均（证明见下面 18 Sept 的课堂练习）。
    - 第三行到第四行：把 $x_1$ 写成 $\frac{2x_1}{2}$，通分后合并。

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 证明顺序 k-means 的均值更新式 { #EX26-18Sept-1 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 7](#s7)、[Slide 13](#s13)

!!! question "题目（原文）"
    $x_j$ : the j-th example in cluster i

    $m_i(t)$ : the mean vector of cluster i containing t examples

    Consider that x is the t-th example in cluster i.

    Show that

    $$
    m_i(t)=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)
    $$

    （老师在题目里用红圈圈出两处 $m_i(t-1)$，蓝圈圈出 $\frac{1}{t}$，绿圈圈出 $x_t$，分别对应 [Slide 13](#s13) 更新式 $m_i+(1/n_i)(x-m_i)$ 的三个部分。）

??? success "分步解析与答案"
    **思路**：把“$t$ 个点的平均”和“$t-1$ 个点的平均”都按定义写出来，利用“前 $t-1$ 个点的和 $=(t-1)\cdot m_i(t-1)$”把旧的和替换掉，再整理成题目的形式。题目里的 $t$ 就是课件里的 $n_i$（簇 $i$ 当前的点数，已经加过 1）。

    **热身（老师写在第 1 页）**：三个点 $x_1,x_2,x_3$ 的均值是 $\frac{x_1+x_2+x_3}{3}$；只有一个点 $x_1$ 时，均值就是 $x_1$。

    **证明（老师的官方写法）**

    由均值的定义：

    $$
    m_i(t-1)=\frac{x_1+x_2+\dots+x_{t-1}}{t-1}\qquad(*)
    $$

    于是

    $$
    \begin{aligned}
    m_i(t)&=\frac{x_1+x_2+\dots+x_{t-1}+x_t}{t}\\
    &=\frac{[\,m_i(t-1)\cdot(t-1)\,]+x_t}{t}\qquad\text{(by }(*)\text{)}\\
    &=\frac{m_i(t-1)\cdot t-m_i(t-1)+x_t}{t}\\
    &=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)
    \end{aligned}
    $$

    **逐行解释**

    1. 第 1 行：$m_i(t)$ 是簇 $i$ 中前 $t$ 个点的平均，按定义写出来。
    2. 第 2 行：老师用绿色波浪线标出 $x_1+\dots+x_{t-1}$，再用箭头把它换成 $m_i(t-1)\cdot(t-1)$。这一步来自 $(*)$ 两边同乘 $t-1$：$x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$。关键在于：旧数据的总和不用保存，用“旧均值 × 旧点数”就能还原。
    3. 第 3 行：把 $(t-1)$ 乘开，$m_i(t-1)\cdot(t-1)=m_i(t-1)\cdot t-m_i(t-1)$。
    4. 第 4 行：分子拆成两部分，$\frac{m_i(t-1)\cdot t}{t}=m_i(t-1)$，剩下的 $\frac{x_t-m_i(t-1)}{t}$ 就是 $\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)$。证毕。

    **结论的含义**：[Slide 13](#s13) 的更新 “Increment $n_i$; replace $m_i$ by $m_i+(1/n_i)(x-m_i)$” 不是近似，它算出的 $m_i$ **恰好等于**目前分到簇 $i$ 的所有点的平均值（running mean）。$t=1$ 时 $m_i(1)=m_i(0)+1\cdot(x_1-m_i(0))=x_1$，与热身里“一个点的均值是它自己”一致（这句是补充说明）。

    **考场标准答法（English）**

    *By definition, $m_i(t-1)=\frac{x_1+\dots+x_{t-1}}{t-1}$, so $x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$. Then*

    $$
    m_i(t)=\frac{x_1+\dots+x_{t-1}+x_t}{t}=\frac{(t-1)\,m_i(t-1)+x_t}{t}=\frac{t\,m_i(t-1)-m_i(t-1)+x_t}{t}=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr).
    $$

    *Hence the sequential update keeps $m_i$ equal to the exact mean of the examples assigned to cluster i so far.*

!!! warning "易错点"
    - $\frac{1}{t}$ 里的 $t$ 是**加上新点之后**的点数（课件先 Increment $n_i$ 再 Replace）。用加之前的 $t-1$ 会算错，第一次更新还会除以 0。
    - 证明的核心一步是“$x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$”，一定要写出来并注明“by definition / by $(*)$”。

### ✍️ 练习 · 历年作业 HW1 Q6(c) · 原始 k-means 与顺序 k-means 的结果一定相同吗？ { #PHW1-Q6 }

<span class="src src-hwpast">历年作业 HW1 Q6</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 7](#s7)、[Slide 12](#s12)、[Slide 13](#s13)

本题 (a)(b) 与 2026 HW1 Q3 完全相同（同一组 8 个点、同样的问法），已并入 [2026 HW1 Q3](#HW26-1-Q3)，这里只讲 (c)。

!!! question "题目（原文）"
    Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(15, 10), x<sub>2</sub>: (3, 10), x<sub>3</sub>: (15, 12), x<sub>4</sub>: (3, 14), x<sub>5</sub>: (18, 13), x<sub>6</sub>: (1, 7), x<sub>7</sub>: (10, 1), x<sub>8</sub>: (10, 30)

    Consider algorithm k-means.

    （(a)(b) 同 2026 HW1 Q3，此处略。）

    (c) In class, we learnt "original k-means clustering" and "sequential k-means clustering". We knew that "sequential k-means clustering" is used when we acquire data points over a period of time, and we want to start clustering before we have seen all data points. Assume that each of these two clustering methods start with the same initial means. Let O<sub>1</sub> be the output (i.e., the clustering result) of "original k-means clustering" and O<sub>2</sub> be the output (i.e., the clustering result) of "sequential k-means clustering". Is it always true that O<sub>1</sub> is equal to O<sub>2</sub>? If yes, please elaborate it briefly. If no, please give an example showing that O<sub>1</sub> is not equal to O<sub>2</sub> and illustrate it.

??? success "分步解析与答案"
    **思路**：两种方法的根本区别在于：original（[Slide 7](#s7)）反复对**所有**点重新分配，直到均值不变；sequential（[Slide 13](#s13)）每个点只在**到达时分配一次**，以后永不重新分配，所以结果还取决于点的**到达顺序**。只要构造一个“早期点被分错、之后又改不回来”的例子，就能说明 $O_1\neq O_2$。

    **官方答案：No.** 官方用一张图给出 20 个点的反例，$k=2$，每个点旁的数字是它的到达时间（数字小 = 到得早）。下面把四张图用文字还原：

    *图 1（数据）*：点分成左右两块，每块大致 4 行：

    ```text
                left block                  right block
    row 1:   5      1                    3        6
    row 1.5:     15                          17
    row 2:  13  20   9                  11        15
    row 2.5:                                 19
    row 3:  14   16  10                 12   18   16
    row 4:   7       2                   4        8
    ```

    （原图实际画了 22 个圈，15 和 16 在左右两块各出现一次，而文字说 20 个点；这是原图的小瑕疵，不影响结论。）

    *图 2（初始均值）*：两个红点，一个紧挨着点 5（左块左上角），一个紧挨着点 4（右块底部，也就是整张图的底部中间）。

    *图 3（original k-means 的输出 $O_1$）*：**竖着切**成左右两半。左簇 = {5, 1, 15, 13, 20, 9, 14, 16, 10, 7, 2}，均值在左块中心（点 20 附近）；右簇 = {3, 6, 17, 11, 15, 19, 12, 18, 16, 4, 8}，均值在右块中心（点 19 附近）。

    *图 4（sequential k-means 的输出 $O_2$）*：**横着切**成上下两半。上簇 = {5, 1, 15, 13, 20, 9, 3, 6, 17, 11, 15(右)}，均值在顶部中间（点 1 和点 3 之间）；下簇 = {14, 16, 10, 7, 2, 12, 4, 18, 16(右), 8} 以及（按边界线看）19，均值在底部中间（点 10 和点 12 之间）。

    *As shown above, O<sub>1</sub> is not equal to O<sub>2</sub>.*

    **为什么会这样（讲解）**

    - **Original**：所有点一起参与，分配→更新反复多轮。初始均值虽然在左上角和底部中间，但几轮之后两个均值会分别移到左块、右块的中心，得到“左右”两簇（图 3）。
    - **Sequential**（根据图中各点位置推断）：最早到达的几个点决定了均值往哪走。到达顺序是 1（左上）、2（左下）、3（右上）、4（右下）、5、6……一上一下交替出现，上面的点被吸到靠上的均值，下面的点被吸到靠下的均值，两个均值很快变成“顶部中间”和“底部中间”。之后到达的点就按上下分组；早期的分配**永远不会被撤销**，所以最终是“上下”两簇（图 4）。
    - 结论：同样的初始均值，两种方法的输出可以不同。

    !!! example "补充：一个可以直接写在考卷上的数值反例（自查过）"
        一维，$k=2$，两种方法的初始均值都是 $m_1=0$、$m_2=20$；四个点按 $9,11,1,19$ 的顺序到达。

        **Original k-means**：第 1 轮 $9\to m_1$（9 < 11），$11\to m_2$（9 < 11），$1\to m_1$，$19\to m_2$；均值更新为 $\frac{9+1}{2}=5$ 和 $\frac{11+19}{2}=15$。第 2 轮：9 到 5 是 4、到 15 是 6，留在簇 1；11 到 5 是 6、到 15 是 4，留在簇 2；分配不变，停止。$O_1=\{\{1,9\},\{11,19\}\}$。

        **Sequential k-means**（$n_1=n_2=0$）：

        | 到达 | 到 $m_1$ / 到 $m_2$ | 分给 | 更新 |
        |---|---|---|---|
        | 9 | 9 / 11 | 簇 1 | $n_1=1$，$m_1=0+\frac{1}{1}(9-0)=9$ |
        | 11 | 2 / 9 | 簇 1 | $n_1=2$，$m_1=9+\frac{1}{2}(11-9)=10$ |
        | 1 | 9 / 19 | 簇 1 | $n_1=3$，$m_1=10+\frac{1}{3}(1-10)=7$ |
        | 19 | 12 / 1 | 簇 2 | $n_2=1$，$m_2=20+\frac{1}{1}(19-20)=19$ |

        $O_2=\{\{9,11,1\},\{19\}\}\neq O_1$。点 11 一到达就被分进簇 1，之后虽然 $m_1$ 移到了 7，也不会再把 11 重新分配。（[Slide 13](#s13) 的考点框里还有一个更小的反例。）

    **考场标准答法（English）**

    *No. Original k-means repeatedly reassigns all data points and recomputes all means until no mean changes, while sequential k-means assigns each point only once, when it arrives, updates only the nearest mean, and never reassigns earlier points; its result also depends on the arrival order. Example: k = 2, initial means 0 and 20, and the points 9, 11, 1, 19 arrive in this order. Original k-means gives {1, 9} and {11, 19} (means 5 and 15). Sequential k-means assigns 9, 11 and 1 to the first mean (which moves 0 → 9 → 10 → 7) and 19 to the second, giving {1, 9, 11} and {19}. Hence O<sub>1</sub> ≠ O<sub>2</sub>.*

!!! warning "易错点"
    - 不要答 “Yes, because the sequential update gives the exact mean”。更新式确实给出精确均值（上一题），但那只是“已经分进来的点的平均”，**分配本身**可能和 original 不同。
    - 题目要求 “give an example … and illustrate it”：光说理由不够，必须给出具体例子并写出两种方法各自的结果。

## 遗忘式顺序 K-means { #sec-1-forgetful-k-means }

### Slide 14 · 路线图：遗忘式顺序 K-means (Clustering Methods) { #s14 }

![L04 Slide 14](../assets/slides/L04/s014.jpg){ .slide loading=lazy }

同第 5 页的目录，黄圈圈住 **Forgetful Sequential K-means Clustering**：进入 k-means 的第二个变体。

### Slide 15 · 遗忘式顺序 K-means 算法 (Forgetful Sequential k-means) { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 上一页的公式启发了另一种选择：**把计数换成常数**。设 $a$ 是 0 到 1 之间的常数，考虑下面的变体：
2. 算法：

```text
Make initial guesses for the means m1, m2, ..., mk
Until interrupted:
    Acquire the next example x
    If mi is closest to x, replace mi by mi + a(x - mi)
```

与第 13 页对比，唯一区别是步长：sequential 用 $\frac{1}{n_i}$（越来越小），forgetful 用**固定的** $a$，因此也**不需要计数** $n_i$。

更新式可以改写成

$$
\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\,\mathbf{x}
$$

即“旧均值占 $1-a$，新样本占 $a$”的加权平均。

!!! example "手算演示（补充）"
    只看一个簇。$a=0.5$，初值 $m_0=2$，依次有两个样本 $x_1=4$、$x_2=8$ 被分到这个簇：

    - $m_1=2+0.5(4-2)=3$
    - $m_2=3+0.5(8-3)=5.5$

    对比：如果用 sequential（步长 $\frac{1}{n}$），会得到 $m=4$，再到 $m=\frac{4+8}{2}=6$，初值 2 第一步就被完全覆盖。forgetful 的初值 2 仍有残留影响，最新样本 8 的权重也更大。下一页给出一般公式。

**$a$ 的含义**：$a$ 越大，均值越“追新”（$a=1$ 时 $\mathbf{m}_i$ 直接等于最新样本，完全不记得过去）；$a$ 越小，均值移动越慢、越“念旧”（$a\to 0$ 时几乎不动）。

### Slide 16 · 均值是指数衰减的加权平均 (Forgetful Sequential k-means) { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 上一页的方法称为 “forgetful（遗忘式）” sequential k-means。
2. 可以证明：$\mathbf{m}_i$ 是**最近分到它的那些样本的加权平均**，权重随样本“年龄” (age) **指数衰减**。
3. 具体地，设 $m_0$ 是均值向量的初值，$x_j$ 是用来形成 $\mathbf{m}_i$ 的 $n$ 个样本中的第 $j$ 个，则

$$
m_n=(1-a)^n m_0+a\sum_{k=1}^{n}(1-a)^{n-k}x_k
$$

!!! warning "记号说明（容易看糊涂）"
    - 这里 $m_n$ 的下标 $n$ 是**时间**：这个簇的均值**被更新了 $n$ 次之后**的值，不是“第 $n$ 个簇”。
    - 求和下标 $k$ 只是样本编号（第 $k$ 个分到该簇的样本），和“簇数 $k$”无关；课件文字说 $x_j$，公式写 $x_k$，指的是同一个东西。

**逐项解读每个量的权重**（第 $k$ 个样本的年龄是 $n-k$）：

| 项 | 年龄 | 权重 |
|---|---|---|
| $x_n$（最新） | 0 | $a$ |
| $x_{n-1}$ | 1 | $a(1-a)$ |
| $x_{n-2}$ | 2 | $a(1-a)^2$ |
| … | … | … |
| $x_1$（最旧样本） | $n-1$ | $a(1-a)^{n-1}$ |
| $m_0$（初值） | — | $(1-a)^n$ |

每老一步，权重就乘一次 $(1-a)<1$，这就是“指数衰减”。

!!! note "前置知识：加权平均与等比数列求和"
    - **加权平均**：$\sum w_k x_k$ 且所有权重 $w_k\ge 0$、$\sum w_k=1$。普通平均就是所有权重都等于 $\frac{1}{n}$ 的特例。
    - **等比数列求和**：当 $q\neq 1$ 时，$1+q+q^2+\dots+q^{n-1}=\frac{1-q^n}{1-q}$。

    验证上式确实是加权平均，即权重和为 1。令 $q=1-a$：

    $$
    (1-a)^n+a\sum_{k=1}^{n}(1-a)^{n-k}=(1-a)^n+a\cdot\frac{1-(1-a)^n}{1-(1-a)}=(1-a)^n+1-(1-a)^n=1
    $$

!!! example "代入数值核对"
    - 沿用上一页：$a=0.5$，$m_0=2$，$x_1=4$，$x_2=8$，$n=2$：

        $(1-0.5)^2\cdot 2+0.5\left[(0.5)^{1}\cdot 4+(0.5)^{0}\cdot 8\right]=0.5+0.5\times(2+8)=5.5$，与逐步计算的 $m_2=5.5$ 一致。权重分别是 $m_0:0.25$，$x_1:0.25$，$x_2:0.5$，和为 1。

    - $a=0.2$、$n=3$ 时的权重：$m_0$ 为 $0.8^3=0.512$，$x_1$ 为 $0.2\times 0.8^2=0.128$，$x_2$ 为 $0.2\times 0.8=0.16$，$x_3$ 为 $0.2$；和为 $0.512+0.128+0.16+0.2=1$。$a$ 小时初值“忘得慢”。

!!! tip "考点"
    - 可能要求推导这条公式（证明见下一页），或给定 $a$、$m_0$ 和样本序列，让你算 $m_n$ 并说明每个样本的权重。
    - 英文要点：*$m_n$ is a weighted average of the initial mean and the examples assigned to the cluster; the weight of example $x_k$ is $a(1-a)^{n-k}$, which decreases exponentially with its age $n-k$.*

### Slide 17 · 手写推导：数学归纳法证明 { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

**这一页在说什么**：老师手写的第 16 页公式的证明（数学归纳法的“归纳步”）。手写内容逐行转写：

$$
\begin{aligned}
m_{n-1}&=(1-a)^{n-1}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-1-k}x_k\\
m_n&=(1-a)\,m_{n-1}+a\cdot x_n\\
&=(1-a)^{n}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-k}x_k+a\,x_n\\
&=(1-a)^{n}m_0+a\left[\sum_{k=1}^{n}(1-a)^{n-k}x_k\right]
\end{aligned}
$$

!!! warning "手写稿的笔误"
    手写第 2、3 行把新样本写成了 $a\cdot x_k$，应为 $a\cdot x_n$（第 $n$ 次更新用的是第 $n$ 个样本；$k$ 是求和用的哑变量，不能出现在求和号外面）。上面转写已改正。另外手写稿只写了归纳步，省略了基础情形，下面补全。

!!! note "前置知识：数学归纳法"
    要证明某个关于 $n$ 的式子对所有 $n\ge 0$ 都成立：

    1. **基础情形**：证明 $n=0$（或 $n=1$）时成立；
    2. **归纳步**：假设 $n-1$ 时成立（归纳假设），推出 $n$ 时也成立。

    两步都做完，就像推倒多米诺骨牌，对所有 $n$ 都成立。

**完整证明**

- **基础情形 $n=0$**：求和上限为 0，是空求和，值为 0，所以右边 $=(1-a)^0m_0+a\cdot 0=m_0$，成立。（也可以验 $n=1$：$m_1=m_0+a(x_1-m_0)=(1-a)m_0+a\,x_1$，与公式 $(1-a)^1m_0+a(1-a)^0x_1$ 一致。）
- **归纳步**：
    1. 由算法，第 $n$ 次更新为 $m_n=m_{n-1}+a(x_n-m_{n-1})=(1-a)m_{n-1}+a\,x_n$；
    2. 把归纳假设（手写第 1 行）代入，并把 $(1-a)$ 乘进去：$(1-a)\cdot(1-a)^{n-1}=(1-a)^n$，$(1-a)\cdot(1-a)^{n-1-k}=(1-a)^{n-k}$，得到手写第 3 行；
    3. 多出来的 $a\,x_n$ 正好等于 $a(1-a)^{n-n}x_n$，也就是求和里 $k=n$ 那一项，并进去后上限从 $n-1$ 变成 $n$，得到最后一行。证毕。

!!! tip "考点"
    证明题的标准结构：*By induction on $n$. Base case: … Inductive step: assume the formula holds for $n-1$; since $m_n=(1-a)m_{n-1}+a x_n$, substituting the hypothesis gives …* 关键一步是先把更新式写成 $(1-a)m_{n-1}+a x_n$。

### Slide 18 · 遗忘的含义与适用场景 (Forgetful Sequential k-means) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 因此，初值 $m_0$ **最终会被遗忘**，近期样本比远古样本得到更大的权重。
2. 这个变体**实现特别简单**（不用维护计数），并且在**问题性质随时间变化、簇中心发生“漂移” (drift)** 时很有吸引力。

**为什么 $m_0$ 会被遗忘**：$m_0$ 的权重是 $(1-a)^n$，而 $0<1-a<1$，所以 $n\to\infty$ 时 $(1-a)^n\to 0$。例：$a=0.1$ 时，50 次更新后 $0.9^{50}\approx 0.005$，初值只剩约 0.5% 的影响。

**为什么适合“漂移”**：设想商场顾客的消费习惯每年都在变，簇中心会慢慢移动。sequential k-means 给所有历史样本相同权重，十年前的数据和昨天的数据一样重要，均值会被旧数据“拖住”；forgetful 版本自动给新数据更高权重，均值能跟着真实中心移动。这种数据分布随时间变化的现象，补充一个术语叫概念漂移 (concept drift)。

**三种 k-means 对比（本章前半部分的总结）**

| | Original | Sequential | Forgetful sequential |
|---|---|---|---|
| 数据如何获得 | 一次拿到全部 | 逐个到达 | 逐个到达 |
| 何时更新均值 | 全部点分配完后统一更新，反复多轮 | 每来一个点更新一个均值 | 同左 |
| 步长 | — | $\frac{1}{n_i}$（递减） | 常数 $a$ |
| 样本权重 | 簇内每点相同 | 簇内每点相同 | 按年龄指数衰减 $a(1-a)^{n-k}$ |
| 初值的影响 | 决定收敛到哪个局部最优 | 第一个样本到达即被覆盖 | 按 $(1-a)^n$ 逐渐衰减 |
| 旧点会重新分配吗 | 会 | 不会 | 不会 |
| 需要额外存储 | 全部数据 | $k$ 个均值 + $k$ 个计数 | 仅 $k$ 个均值 |
| 适用 | 静态数据集 | 数据流，分布稳定 | 数据流，簇中心漂移 |

!!! tip "考点"
    简答 “When should we use forgetful sequential k-means?” 答：*When data arrive over time and the nature of the problem changes over time so that the cluster centres drift; recent examples get more weight and the initial mean is eventually forgotten. It is also simple to implement (no counts needed).*


!!! quote "2026 课上老师补充（18 Sept）"
    **普通平均 vs 加权平均：遗忘式 k-means 的直觉**

    老师画了一个簇，里面有 $x_1$（绿色箭头标 “oldest”）、$x_2$、$x_3$ 和均值 $m$（红点）。$x_3$ 原本标着 “newest”，后来被划掉，因为簇外又来了一个新点 $x_4$，标为 “newest”。

    $$
    \text{mean}=\frac{x_1+x_2+x_3}{3}=\tfrac13x_1+\tfrac13x_2+\tfrac13x_3=w_1x_1+w_2x_2+w_3x_3,\qquad w_1=w_2=w_3\ \left(=\tfrac13\right)\ (\text{"weight"})
    $$

    $$
    \text{weighted mean}=w_1x_1+w_2x_2+w_3x_3,\qquad w_1<w_2<w_3\quad\left(=\left(\tfrac15\right)^3,\left(\tfrac15\right)^2,\left(\tfrac15\right)^1\right)
    $$

    $$
    \text{weighted mean}=w_1x_1+w_2x_2+w_3x_3+w_4x_4,\qquad w_1<w_2<w_3<w_4\quad\left(=\left(\tfrac15\right)^4,\left(\tfrac15\right)^3,\left(\tfrac15\right)^2,\left(\tfrac15\right)^1\right)
    $$

    **讲解**

    - 普通平均 = 每个点权重相同（都是 $\frac13$）。原始 k-means 和顺序 k-means 都是这样。
    - 加权平均 = 越老的点权重越小，越新的点权重越大。遗忘式 k-means 就是这样（[Slide 16](#s16)）。
    - 新点 $x_4$ 到来后，每个旧点的权重都**再缩小一个因子**：$x_3$ 从 $(\frac15)^1$ 变成 $(\frac15)^2$，$x_1$ 从 $(\frac15)^3$ 变成 $(\frac15)^4$。这就是“权重随年龄指数衰减”。
    - 老师用的 $(\frac15)^k$ 只是示意，没有归一化（加起来不等于 1），也不是精确的 $a(1-a)^{n-k}$。精确权重见下面的课堂练习。

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 遗忘式顺序 k-means 的闭式公式 { #EX26-18Sept-2 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 15](#s15)、[Slide 16](#s16)、[Slide 17](#s17)、[Slide 18](#s18)

!!! question "题目（原文）"
    $x_j$ : the first j-th example in cluster i

    $m_j$ : the mean vector of cluster i after the first j-th examples are added

    Show that

    $$
    m_n=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}\,a\,x_k
    $$

    （背景：[Slide 15](#s15) 的遗忘式顺序 k-means 每来一个分到簇 $i$ 的样本 $x$，就把 $m_i$ 换成 $m_i+a(x-m_i)$，$a$ 是 0 到 1 之间的常数。）

??? success "分步解析与答案"
    **思路**：先把一次更新改写成 $m_n=(1-a)\,m_{n-1}+a\,x_n$，记为 $(*)$；再反复用 $(*)$ 把 $m_{n-1}$、$m_{n-2}$……一层层展开，直到出现 $m_0$，最后把展开式写成求和形式。老师先用数值例子看清结构，再做一般证明。

    **第 1 步：数值例子（老师第 3 页）**

    $a=0.8$，$1-a=0.2$，$n=3$：

    $$
    \begin{aligned}
    m_3&=0.2^3\,m_0+0.8\sum_{k=1}^{3}0.2^{3-k}\,x_k\\
    &=\underbrace{0.2^3}_{W_0}\cdot m_0+\underbrace{0.8\cdot0.2^2}_{W_1}\,x_1+\underbrace{0.8\cdot0.2^1}_{W_2}\,x_2+\underbrace{0.8\cdot0.2^0}_{W_3}\,x_3
    \end{aligned}
    $$

    老师用绿圈把四个系数标为 $W_0,W_1,W_2,W_3$，没有写数值。算出来是：$W_0=0.008$，$W_1=0.8\times0.04=0.032$，$W_2=0.8\times0.2=0.16$，$W_3=0.8$。四个权重之和 $0.008+0.032+0.16+0.8=1$，所以 $m_3$ 是加权平均，最新的 $x_3$ 权重最大（0.8），初值 $m_0$ 只剩 0.008。

    **第 2 步：一般证明（老师第 4 页，官方写法）**

    $$
    \begin{aligned}
    m_n&=m_{n-1}+a(x_n-m_{n-1})\\
    &=(1-a)\,m_{n-1}+a\,x_n\qquad\qquad(*)\\
    &=(1-a)\bigl[(1-a)\,m_{n-2}+a\,x_{n-1}\bigr]+a\,x_n\qquad\text{(by }(*)\text{)}\\
    &=(1-a)^2\,m_{n-2}+(1-a)\,a\,x_{n-1}+a\,x_n\\
    &=(1-a)^2\bigl[(1-a)\,m_{n-3}+a\,x_{n-2}\bigr]+(1-a)\,a\,x_{n-1}+a\,x_n\qquad\text{(by }(*)\text{)}\\
    &=(1-a)^3\,m_{n-3}+(1-a)^2a\,x_{n-2}+(1-a)\,a\,x_{n-1}+a\,x_n\\
    &=\dots\\
    &=(1-a)^n m_0+(1-a)^{n-1}a\,x_1+(1-a)^{n-2}a\,x_2+\dots+(1-a)\,a\,x_{n-1}+a\,x_n\\
    &=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}\,a\,x_k
    \end{aligned}
    $$

    **逐行解释**

    1. 第 1 行：遗忘式算法的第 $n$ 次更新（第 $n$ 个样本 $x_n$ 到来）。
    2. 第 2 行：展开 $m_{n-1}+a\,x_n-a\,m_{n-1}=(1-a)\,m_{n-1}+a\,x_n$。这就是 $(*)$：新均值 = 旧均值占 $1-a$ + 新样本占 $a$。
    3. 第 3 行：$(*)$ 对任何下标都成立。把 $n$ 换成 $n-1$ 得 $m_{n-1}=(1-a)\,m_{n-2}+a\,x_{n-1}$，代进去。
    4. 第 4 行：乘开，$(1-a)\cdot(1-a)=(1-a)^2$。
    5. 第 5、6 行：再把 $n$ 换成 $n-2$ 得 $m_{n-2}=(1-a)\,m_{n-3}+a\,x_{n-2}$，代入并乘开。规律出现了：每展开一层，$m$ 前面多乘一个 $(1-a)$，同时多出一项 $a\,x$，而之前所有 $x$ 项也都多乘一个 $(1-a)$。
    6. 倒数第 2 行：展开 $n$ 层后到达 $m_0$，系数是 $(1-a)^n$；样本 $x_k$ 的系数是 $(1-a)^{n-k}a$，其中 $n-k$ 是它的“年龄”（之后又来了几个样本）。
    7. 最后一行：把 $x_1,\dots,x_n$ 这些项写成求和号。

    **第 3 步：下标怎么平移（老师第 5 页）**：老师用红笔重写 $(*)$，把三个下标圈起来：

    $$
    m_{\boxed{n}}=(1-a)\,m_{\boxed{n-1}}+a\,x_{\boxed{n}}\qquad(*)
    $$

    - 把 $n$ 全部换成 $n-1$（绿色）：$m_{n-1}=(1-a)\,m_{n-2}+a\,x_{n-1}$；
    - 把 $n$ 全部换成 $n-2$（蓝色）：$m_{n-2}=(1-a)\,m_{n-3}+a\,x_{n-2}$。

    初学者最容易卡在这里：$(*)$ 是对**每一个**时刻都成立的关系，所以三个下标必须**同时**减同一个数。

    **与课件的关系**：[Slide 16](#s16) 把 $a$ 提到求和号外，写成 $a\sum_{k=1}^{n}(1-a)^{n-k}x_k$，与本题等价。[Slide 17](#s17) 用数学归纳法证明同一个公式，这里是“逐层展开”的写法，两种都可以。

    **考场标准答法（English）**

    *Each update gives $m_n=m_{n-1}+a(x_n-m_{n-1})=(1-a)m_{n-1}+a x_n$, call it $(*)$. Applying $(*)$ repeatedly with n replaced by n−1, n−2, …, we get*

    $$
    m_n=(1-a)^2m_{n-2}+(1-a)a\,x_{n-1}+a\,x_n=\dots=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}a\,x_k .
    $$

    *Hence $m_n$ is a weighted average of $m_0$ and the examples, and the weight $(1-a)^{n-k}a$ of $x_k$ decreases exponentially with its age $n-k$, so the initial value $m_0$ (weight $(1-a)^n$) is eventually forgotten.*

!!! warning "易错点"
    - 第 $n$ 次更新用的是 $x_n$，求和里的 $k$ 是哑变量，不能写到求和号外面（课件 [Slide 17](#s17) 的手写稿就把 $a\,x_n$ 误写成了 $a\,x_k$）。
    - 与顺序 k-means 对比：顺序版步长是 $\frac{1}{t}$，所有样本权重相等；遗忘式步长是常数 $a$，权重按年龄指数衰减。

## 层次聚类与树状图 { #sec-1-hierarchical-dendrogram }

### Slide 19 · 路线图：层次聚类 (Clustering Methods) { #s19 }

![L04 Slide 19](../assets/slides/L04/s019.jpg){ .slide loading=lazy }

同第 5 页的目录，黄圈圈住 **Hierarchical Clustering Methods**：k-means 家族讲完，进入本章第二大块“层次聚类”。

### Slide 20 · 层次聚类的两大类 (Hierarchical Clustering Methods) { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. 层次聚类中，数据的划分**不是一步完成的** (not done at a single step)，而是一步一步进行，形成一系列嵌套的划分。
2. 两种层次聚类算法：
    - **Agglomerative（凝聚式，自底向上 bottom-up）**：逐步把数据**融合** (fusion) 成组。开始时每个点自成一簇，每步合并最近的两个簇，直到只剩一个簇。
    - **Divisive（分裂式，自顶向下 top-down）**：逐步把数据**分成更细的组**。开始时所有点是一个簇，每步把一个簇一分为二，直到满足停止条件（第 47 页起）。

以本章后面的 5 个点例子为例（单链接结果，第 24–30 页）：

```text
Agglomerative (bottom-up)              Divisive (top-down)
  {1} {2} {3} {4} {5}                    {1,2,3,4,5}
  {1,2} {3} {4} {5}                      {1,2} {3,4,5}
  {1,2} {3} {4,5}                        {1,2} {3} {4,5}
  {1,2} {3,4,5}                          ...
  {1,2,3,4,5}
```

**为什么**：k-means 只给出一个固定 $k$ 的划分；层次聚类给出**所有粒度**的划分，可以事后再决定要几个簇；而且只要没有距离相等的平局，结果是确定的，不依赖随机初值（补充）。

!!! tip "考点"
    英文对比：*Agglomerative: start with each data point as a single cluster and successively merge the two closest clusters until one cluster remains. Divisive: start with all data in one cluster and successively split clusters into finer groups.*


!!! quote "2026 课上老师补充（18 Sept）"
    **自顶向下 (top-down) 与自底向上 (bottom-up)**

    老师把同样 8 个点（左 4 个、右 4 个）画了两遍，用绿色横线分隔层次：

    - **“top”**（上图，分裂式 divisive）：第 1 层是一个包含全部 8 点的大簇 → 分成左 4、右 4 两个簇 → 每个再分成两个 2 点簇。
    - **“bottom”**（下图，凝聚式 agglomerative，从下往上读）：最底层是 8 个单点簇 → 上一层把左边上面两个点合成一个 2 点簇，其余仍是单点 → 再上一层又把右边的两个点合成一个 2 点簇……**每一层只合并一对**。

    ```text
    top (divisive)                  bottom (agglomerative), read upward
    {1 2 3 4 5 6 7 8}               ...
    {1 2 3 4} {5 6 7 8}             {1 2} {3} {4} {5} {6 7} {8}
    {1 2} {3 4} {5 6} {7 8}         {1 2} {3} {4} {5} {6} {7} {8}
                                    {1} {2} {3} {4} {5} {6} {7} {8}
    ```

    （编号是为了说明而加的，老师图上没有编号。）

    **讲解**：这正是 [Slide 20](#s20) 的两种层次聚类。分裂式从“一个簇”开始不断一分为二，凝聚式从“每点一簇”开始每步合并最近的一对。凝聚式每步只合并两个簇，所以 $n$ 个点恰好需要 $n-1$ 次合并。

### Slide 21 · 树状图 (Dendrogram) { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：层次分组可以用一种二维图表示，叫**树状图 (dendrogram)**。图中示例：

- 右侧竖着排列 5 个叶子（数据点），从上到下是 3、4、5、2、1；
- 下方横轴是 **Distance**，**右端是 0，向左依次增大**：1.0、2.0、3.0、4.0、5.0；
- 每条竖线表示一次合并，竖线所在的横坐标就是**合并时两簇之间的距离**（合并高度）。

从右往左读这张图：

| 合并顺序 | 合并的两部分 | 合并距离 |
|---|---|---|
| 1 | 1 和 2 | 2.0 |
| 2 | 3 和 4 | 3.0 |
| 3 | (3 4) 和 5 | 4.0 |
| 4 | (3 4 5) 和 (1 2) | 约 5.0（图中竖线略偏左，是作图误差） |

**如何从树状图得到 $k$ 个簇（“切树”）**：在某个距离阈值处画一条竖线，凡是合并距离**小于**阈值的合并都已经发生：

| 阈值落在 | 得到的簇 | 簇数 |
|---|---|---|
| 0 到 2.0 之间 | {1} {2} {3} {4} {5} | 5 |
| 2.0 到 3.0 之间 | {1,2} {3} {4} {5} | 4 |
| 3.0 到 4.0 之间 | {1,2} {3,4} {5} | 3 |
| 4.0 到 5.0 之间 | {1,2} {3,4,5} | 2 |
| 大于 5.0 | {1,2,3,4,5} | 1 |

!!! warning "易错点"
    - 这张图只是示意图，它的叶子标签（3 和 4 在 3.0 合并、5 在 4.0 加入）和后面第 24–30 页单链接例子的结果（**4 和 5** 在 3.0 合并、**3** 在 4.0 加入，见 [Slide 30](#s30)）**不一样**，不要把两张图混在一起。
    - 横轴方向是**从右往左**增大，别读反。
    - 想要 $k$ 个簇，就从最后一次合并开始“撤销”最顶上的 $k-1$ 次合并。

!!! tip "考点"
    - **2020 Final Q5(a)**：给了一张形状与本页完全相同的树状图（叶子从上到下为 c, d, e, b, a），问分成两个簇时各簇有哪些点。答：撤销最后一次（约 5.0 处）的合并，得到 $\{c,d,e\}$ 和 $\{a,b\}$。
    - **2019 Final Q4(a)**：已知两簇为 $\{a,b\}$、$\{c,d,e\}$（相距 5.0），以及 $D(\{c,d\},\{e\})=4.0$、$D(\{c\},\{d\})=3.0$、$D(\{a\},\{b\})=2.0$，问能否画出树状图。官方答案：**No**。画树状图要知道**每一次合并的对象和距离**；这里不知道 $c,d,e$ 内部谁先合并（如果 $e$ 离 $c$ 或 $d$ 比 3.0 还近，就不是 $c,d$ 先合并），还需要 $D(\{c\},\{e\})$ 和 $D(\{d\},\{e\})$ 这两个信息。
    - 作图题要求 “specify the distance metric in the dendrogram”，就是要把每次合并的距离**标在横轴上**。


!!! quote "2026 课上老师补充（18 Sept）"
    **树状图怎么看出“有几个自然的簇”**

    老师画了一张横向树状图：右边是两束很密的短合并（上面一组、下面一组，各用蓝色圈起来），每束先在很小的距离内合成一个分支；两个分支再向左延伸很长一段，才在最左边的根部合并。下方有一条很长的双向箭头横跨距离轴。

    ```text
                                       ┌─── a
                                   ┌───┤
        ┌──────────────────────────┤   └─── b      upper group:
        │                          │                small merge distances
    ────┤                          └─────── c
        │
        │                         ┌──────── d
        └─────────────────────────┤                lower group:
                                  │   ┌──── e      small merge distances
                                  └───┤
                                      └──── f
        <───── one very long merge distance ─────>
    ```

    （示意图，a–f 是为说明而加的叶子名。）

    **讲解**（从图意推断）：组内的合并距离都很小，而最后一次合并的距离特别大，说明数据天然就分成 **2 个簇**。读树状图时，找“相邻两次合并距离差距最大”的地方切一刀，往往就得到自然的簇数。这和 [Slide 21](#s21) 的“切树”方法一致。

## 单链接 (Single Linkage) { #sec-1-single-linkage }

### Slide 22 · 簇间距离的五种定义 (Distance) { #s22 }

![L04 Slide 22](../assets/slides/L04/s022.jpg){ .slide loading=lazy }

**这一页在说什么**：凝聚式聚类每一步要合并“最近的两个簇”，于是需要定义**两个簇（两个点集）之间的距离**。课件列出 5 种，黄圈圈住第一种 **Single Linkage**，表示先讲它：

| 名称 | 簇 $A$、$B$ 之间的距离 | 讲解页 |
|---|---|---|
| Single linkage 单链接 | 跨簇点对距离的**最小值** $\min_{a\in A,b\in B}d(a,b)$ | 第 23–30 页 |
| Complete linkage 全链接 | 跨簇点对距离的**最大值** $\max_{a\in A,b\in B}d(a,b)$ | 第 32–39 页 |
| Group average linkage 组平均 | 所有跨簇点对距离的**平均** $\frac{1}{\lvert A\rvert\,\lvert B\rvert}\sum_{a\in A}\sum_{b\in B}d(a,b)$ | 第 41 页 |
| Centroid linkage 质心 | 两簇**均值向量**之间的距离 | 第 43 页 |
| Median linkage 中位 | 类似质心，但合并后新中心取两个旧中心的**中点** | 第 45 页 |

**为什么**：点与点的距离（如欧氏距离）已经有了，但簇是一堆点，“两堆点有多远”有多种合理的定义，不同定义会得到不同的树状图。


!!! quote "2026 课上老师补充（18 Sept）"
    **欧氏距离，以及几种簇间距离的图示**

    - 两个点 $x_1=(1,2)$、$x_2=(3,4)$，绿色箭头从 $x_1$ 指向 $x_2$：“(Euclidean) distance bet. $x_1$ and $x_2$ $=\sqrt{(1-3)^2+(2-4)^2}$”。老师没算出结果，等于 $\sqrt{8}\approx2.83$。
    - 两个各有 3 个点的簇 $C_1$、$C_2$，均值 $m_1$、$m_2$ 用红点标出，簇之间画了好几种线：
        - 红线把 $C_1$ 的**每个点**和 $C_2$ 的**每个点**都连起来 → 所有点对 → **group average**（[Slide 41](#s41)）；
        - 一条绿线连**最近**的一对点，标 “dist” → **single linkage**（[Slide 23](#s23)）；
        - 一条黑色曲线连**最远**的一对点，标 “dist” → **complete linkage**（[Slide 32](#s32)）；
        - 一条绿线连两个均值 $m_1$、$m_2$ → **centroid linkage**（[Slide 43](#s43)）。

    （图上没有写 linkage 的名字，上面的对应关系是根据所连的点对推断的。）

    **讲解**：凝聚式聚类要不断找“最近的两个簇”，所以先要定义两个点集之间的距离。点与点之间用欧氏距离 $\sqrt{(\Delta x)^2+(\Delta y)^2}$；簇与簇之间可以取最近点对、最远点对、所有点对的平均，或者两个中心之间的距离，分别对应不同的 linkage。

### Slide 23 · 单链接的定义 (Single Linkage) { #s23 }

![L04 Slide 23](../assets/slides/L04/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. Single linkage 又叫**最近邻技术 (nearest neighbor technique)**。
2. 两组之间的距离定义为**最近的那一对数据**之间的距离，只考虑“一个点来自 A、一个点来自 B”的点对。
3. 图示：左边 Cluster A 6 个点，右边 Cluster B 6 个点，双向箭头连接 A 最右边的点和 B 最左边的点，就是距离最近的跨簇点对，它的长度就是 $D(A,B)$。

!!! note "前置知识：集合上的 min / max 记号"
    $\min_{a\in A,\,b\in B}d(a,b)$ 的意思是：让 $a$ 取遍 $A$ 中所有点、$b$ 取遍 $B$ 中所有点，一共 $\lvert A\rvert\times\lvert B\rvert$ 对，在这些距离中取最小值。$\max$ 同理取最大值。

$$
D_{\text{single}}(A,B)=\min_{a\in A,\,b\in B}d(a,b)
$$

**合并后如何更新距离（手算神器）**：若簇 $A$ 与 $B$ 合并成 $A\cup B$，则对任何其他簇 $C$：

$$
D_{\text{single}}(C,A\cup B)=\min\left(D_{\text{single}}(C,A),\,D_{\text{single}}(C,B)\right)
$$

理由：$A\cup B$ 里的点不是来自 $A$ 就是来自 $B$，“对 $A\cup B$ 中所有点取最小值”就等于“先在 $A$ 里取最小、在 $B$ 里取最小，再取两者中较小的”。所以手算时**只需看被合并两簇所在的行和列**，不必回到原始点。

!!! info "直观理解"
    单链接只要两个簇里**有一对点**挨得近，就认为两簇近。它像“手拉手”：一串彼此相邻的点会被串成一个长条形的簇（补充：这称为链式效应 chaining effect，好处是能发现细长、不规则形状的簇，坏处是容易被一串噪声点把两个本该分开的簇连起来）。

!!! tip "考点"
    *Single linkage (nearest neighbour): the distance between two clusters is the distance between the closest pair of data points, one from each cluster: $D(A,B)=\min_{a\in A,b\in B}d(a,b)$.*

### Slides 24–25 · 单链接例子 第 1 步：合并 1 和 2 { #s24 }
<span id="s25"></span>

![L04 Slide 24](../assets/slides/L04/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 25 页原图（过渡页）"
    ![L04 Slide 25](../assets/slides/L04/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **第 24 页**左上是 5 个点（1–5）两两之间的**原始距离矩阵**（只写下三角）；黄圈圈住其中最小的非零元素 **2.0**，即点 1 和点 2 的距离。右边是合并 1、2 之后的新距离矩阵（行列为 (12)、3、4、5）；左下的树状图里，叶子 2 和 1 在横坐标 **2.0** 处被一条竖线连起来。
- **第 25 页**是过渡页：原始矩阵消失，只剩新矩阵和同一张树状图，为下一步做准备。

!!! note "前置知识：距离矩阵 (distance matrix)"
    $n$ 个点两两之间的距离排成 $n\times n$ 的表，第 $i$ 行第 $j$ 列是 $d(i,j)$。性质：

    - 对角线全是 0（自己到自己）；
    - 对称：$d(i,j)=d(j,i)$。

    所以只写下三角（或上三角）就够了。读 $d(2,4)$ 时看第 4 行第 2 列。

原始距离矩阵（第 24 页左上）：

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **1** | 0.0 | | | | |
| **2** | 2.0 | 0.0 | | | |
| **3** | 6.0 | 5.0 | 0.0 | | |
| **4** | 10.0 | 9.0 | 4.0 | 0.0 | |
| **5** | 9.0 | 8.0 | 5.0 | 3.0 | 0.0 |

**凝聚式聚类的通用框架**（后面所有 linkage 都用这一套，只是第 3 步的公式不同）：

```text
1. Each data point forms its own cluster; compute the distance matrix.
2. Find the pair of clusters with the smallest distance; merge them;
   in the dendrogram, join them at that distance.
3. Update the matrix: delete the two old rows/columns, add one row/column
   for the new cluster, computing its distance to every other cluster
   with the chosen linkage (single: min, complete: max, ...).
4. Repeat steps 2-3 until only one cluster remains.
```

!!! example "第 1 步手算"
    **找最小值**：下三角 10 个非零元素为 2.0, 6.0, 5.0, 10.0, 9.0, 4.0, 9.0, 8.0, 5.0, 3.0，最小值是 $d(1,2)=2.0$。合并 {1} 和 {2} 得到簇 (12)，**合并距离 2.0**。

    **更新距离**（single linkage 取 min）：

    - $D((12),3)=\min(d(1,3),d(2,3))=\min(6.0,5.0)=5.0$
    - $D((12),4)=\min(d(1,4),d(2,4))=\min(10.0,9.0)=9.0$
    - $D((12),5)=\min(d(1,5),d(2,5))=\min(9.0,8.0)=8.0$
    - 不涉及 (12) 的元素原样抄下：$d(3,4)=4.0$，$d(3,5)=5.0$，$d(4,5)=3.0$。

    新矩阵（与第 24 页右边、第 25 页一致）：

    | | (12) | 3 | 4 | 5 |
    |---|---|---|---|---|
    | **(12)** | 0.0 | | | |
    | **3** | 5.0 | 0.0 | | |
    | **4** | 9.0 | 4.0 | 0.0 | |
    | **5** | 8.0 | 5.0 | 3.0 | 0.0 |

!!! warning "易错点"
    - 只有涉及新簇 (12) 的那一行要重算，其余元素直接照抄。
    - 第一步无论用哪种 linkage 都一样：单点簇之间只有一对点，min、max、平均都等于这一对的距离（对比第 33 页的 complete linkage）。


!!! quote "2026 课上老师补充（18 Sept）"
    **两两距离矩阵与单链接的更新**

    老师红字标注 “**pairwise dist. matrix**”（两两距离矩阵）：

    - 上图：5 个单点簇 $x_1,\dots,x_5$。绿色箭头 $x_1\to x_2$ 标 **2.0**，$x_1\to x_3$ 标 **6.0**。
    - 下图：$x_1$、$x_2$ 合并成一个簇之后，画出 $x_1\to x_3$（**6.0**）和 $x_2\to x_3$（**5.0**）两条绿线，簇 $\{x_1,x_2\}$ 与 $x_3$ 之间的双向箭头标 **5.0**。

    **讲解**：单链接取跨簇点对中**最近**的一对，所以

    $$
    d(\{x_1,x_2\},x_3)=\min(d_{13},d_{23})=\min(6.0,\,5.0)=5.0
    $$

    这正是 [Slide 24](#s24) 新矩阵中 “(12)” 那一行对 3 的值 5.0。同理 $d(\{x_1,x_2\},x_4)=\min(10,9)=9$，$d(\{x_1,x_2\},x_5)=\min(9,8)=8$。合并后只需重算新簇那一行，其他条目照抄。

### Slides 26–27 · 单链接例子 第 2 步：合并 4 和 5 { #s26 }
<span id="s27"></span>

![L04 Slide 26](../assets/slides/L04/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（过渡页）"
    ![L04 Slide 27](../assets/slides/L04/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **第 26 页**左边是上一步的 4×4 矩阵，黄圈圈住最小值 **3.0**，即 $d(4,5)$；右边是合并后的 3×3 矩阵（(12)、3、(4 5)）；树状图新增 5 和 4 在横坐标 **3.0** 处相连（画在图上方）。
- **第 27 页**是过渡页：只剩 3×3 矩阵和树状图。

!!! example "第 2 步手算"
    **找最小值**：4×4 矩阵非零元素 5.0, 9.0, 8.0, 4.0, 5.0, 3.0，最小为 $d(4,5)=3.0$。合并成 (45)，**合并距离 3.0**。

    **更新距离**：

    - $D((12),(45))=\min(D((12),4),D((12),5))=\min(9.0,8.0)=8.0$
    - $D(3,(45))=\min(d(3,4),d(3,5))=\min(4.0,5.0)=4.0$
    - $D((12),3)=5.0$ 照抄。

    | | (12) | 3 | (45) |
    |---|---|---|---|
    | **(12)** | 0.0 | | |
    | **3** | 5.0 | 0.0 | |
    | **(45)** | 8.0 | 4.0 | 0.0 |

    **用原始点核对更新公式**：$D((12),(45))$ 按定义是 4 对点距离 $d(1,4)=10$、$d(1,5)=9$、$d(2,4)=9$、$d(2,5)=8$ 的最小值，即 8.0，和用更新公式算的一样。

### Slides 28–29 · 单链接例子 第 3 步：3 并入 (4 5) { #s28 }
<span id="s29"></span>

![L04 Slide 28](../assets/slides/L04/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（过渡页）"
    ![L04 Slide 29](../assets/slides/L04/s029.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **第 28 页**左边是 3×3 矩阵，黄圈圈住最小值 **4.0**，即 $D(3,(45))$；右边是 2×2 矩阵（(12)、(3 4 5)）；树状图中叶子 3 在横坐标 **4.0** 处并入 (4 5) 这一枝。
- **第 29 页**是过渡页。

!!! example "第 3 步手算"
    **找最小值**：3×3 矩阵非零元素 5.0, 8.0, 4.0，最小为 $D(3,(45))=4.0$。合并成 (345)，**合并距离 4.0**。

    **更新距离**：

    $$
    D((12),(345))=\min\left(D((12),3),\,D((12),(45))\right)=\min(5.0,8.0)=5.0
    $$

    | | (12) | (345) |
    |---|---|---|
    | **(12)** | 0.0 | |
    | **(345)** | 5.0 | 0.0 |

    **核对**：按定义是 6 对点的最小值：$d(1,3)=6$、$d(1,4)=10$、$d(1,5)=9$、$d(2,3)=5$、$d(2,4)=9$、$d(2,5)=8$，最小为 5.0。

### Slide 30 · 单链接例子 第 4 步：最终合并与完整树状图 { #s30 }

![L04 Slide 30](../assets/slides/L04/s030.jpg){ .slide loading=lazy }

**这一页在说什么**：2×2 矩阵只剩一个距离 **5.0**（黄圈），合并 (12) 和 (345)，**合并距离 5.0**，所有点归为一簇。树状图补上最左边的竖线，完整的树状图叶子从上到下为 5、4、3、2、1。

**单链接全过程汇总**

| 步骤 | 合并的两簇 | 合并距离 | 合并后的簇 |
|---|---|---|---|
| 1 | {1} 与 {2} | 2.0 | {1,2} {3} {4} {5} |
| 2 | {4} 与 {5} | 3.0 | {1,2} {3} {4,5} |
| 3 | {3} 与 {4,5} | 4.0 | {1,2} {3,4,5} |
| 4 | {1,2} 与 {3,4,5} | 5.0 | {1,2,3,4,5} |

考场上可以这样画（横轴从右往左增大，竖线位置即合并距离）：

```text
          5.0     4.0     3.0     2.0     1.0      0   (Distance)
                           +------------------------ 5
                   +-------|
                   |       +------------------------ 4
           +-------|
           |       +-------------------------------- 3
         --|
           |                       +---------------- 2
           +-----------------------|
                                   +---------------- 1
```

- 切成 2 个簇：{1,2}、{3,4,5}；切成 3 个簇：{1,2}、{3}、{4,5}。
- 和第 21 页的示意图相比：合并距离同为 2、3、4、5，但第 2、3 步合并的是 **4,5** 和 **3**，叶子顺序也不同。

!!! info "直观理解（补充）"
    单链接（以及全链接）的合并距离一定**单调不减**（本例 2 ≤ 3 ≤ 4 ≤ 5），所以树状图不会出现“后合并的反而更矮”的交叉。后面的质心法则不一定满足这一点。

!!! tip "考点"
    - 典型大题：给距离矩阵（或坐标）和 linkage，要求 “use the agglomerative approach … draw the dendrogram … specify the distance metric in the dendrogram”。答题模板：每一步写出 **(1) 当前矩阵、(2) 最小元素及合并哪两个簇、(3) 用 min/max/average 更新出的新矩阵**，最后画树状图并在横轴标出每次合并的距离。
    - 英文句式：*The smallest distance is $d(4,5)=3.0$, so clusters {4} and {5} are merged at distance 3.0. Using single linkage, $D(3,\{4,5\})=\min\{d(3,4),d(3,5)\}=\min\{4,5\}=4$.*


### ✍️ 练习 · 2026 HW1 Q5(b) · 同时抓住“圆形簇”和“线形簇”的距离 { #HW26-1-Q5b }

<span class="src src-hw26">2026 HW1 Q5(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 6](#s6)、[Slide 23](#s23)、[Slide 30](#s30)、[L05 Slide 9](L05-other-clustering.md#s9)

历年同题：历年作业 HW1 Q7(b)（题目与官方解答完全相同）。

!!! question "题目（原文）"
    (b) In a typical setting for k-menas, we calculate the distance between a point and a cluster by computing the Euclidean distance between a point and the center (or mean) of the cluster.

    However, this computation method can only capture "circular" clusters as shown below.

    *[图 1：两个由密集小圆点组成的、近似圆形的团块，一个在左上，一个在右边稍低处。]*

    In some cases, clusters are not "circular". Instead, they may appear as lines as shown below.

    *[图 2：两条细长、弯曲的“蛇形”点链，每条只有一个点那么宽。左边一条先卷成螺旋/钩子，再竖直向上，顶部弯过来后接一条向右的水平尾巴；右边一条先是一段水平尾巴，中间卷成螺旋，再竖直向上，最后在右上角弯成钩子。每条链是一个簇。]*

    Please give a method or a distance function to capture both the "circular" clusters and the "appear-as-line" clusters.

    （原文 “k-menas” 是 k-means 的笔误。）

??? success "分步解析与答案"
    **问题出在哪里**：k-means 用“点到簇中心的欧氏距离”决定归属（[Slide 6](#s6)），等于用以中心为圆心的“圆”去划分空间。圆形团块没问题；可是一条长长的弯曲点链，它的均值可能落在链外面，链两端的点离自己的中心很远，反而可能离另一个簇的中心更近，于是一条链会被切碎、分错。L05 第 9 页也说：传统聚类只能表示球状的簇 (sphere clusters)，处理不了不规则形状。

    **解决思路**：把“点到**中心**的距离”换成“点到**簇中已有点**的最近距离”，也就是单链接 (single linkage，[Slide 23](#s23)) 的思想。线形簇里相邻的点挨得很近，一个点只要离链上**某一个**点近就能接上去，于是簇可以沿着链一节一节“长”出去。

    **官方答案**

    *The distance metric between a point p and the cluster center c can be modified as follows.*

    - *Let $X_p$ be a "special" cluster containing only p.*
    - *Let $X_c$ be the cluster representing the cluster center c which contains some assigned points.*
    - *The first assigned point of $X_c$ is the point closest to c for each c.*
    - *The distance metric between a point p and the cluster center c is equal to the distance between $X_p$ and $X_c$ according to the single linkage distance in an iterative manner.*
    - *While there are still remaining points, find a remaining point p and a cluster X such that the distance between p and X is the shortest and assign p to cluster X.*

    （原文 “cluster enter c” 是 “cluster center c” 的笔误。）

    **逐条解释**

    1. **保留 k-means 的 $k$ 个中心，但只当“种子”**：先照常跑 k-means 得到中心 $c_1,\dots,c_k$。每个中心 $c$ 对应一个簇 $X_c$，它的**第一个成员**是离 $c$ 最近的那个数据点。
    2. **点到簇的距离改成单链接距离**：把待分配的点 $p$ 看成只含自己的簇 $X_p$，它到簇 $X_c$ 的距离定义为

        $$
        d(p,X_c)=\min_{q\in X_c}\lVert p-q\rVert
        $$

        也就是 $p$ 到 $X_c$ 中**最近成员**的距离（单链接距离）。
    3. **迭代分配**：在所有“还没分配的点 $p$”和“所有簇 $X$”的组合中，找 $d(p,X)$ 最小的一对，把 $p$ 加入 $X$。$X$ 多了一个成员，距离随之更新，再找下一对……直到所有点分完。

    写成伪代码：

    ```text
    Run k-means to get centers c1, ..., ck
    For each center c: X_c <- { the data point closest to c }
    R <- all remaining points
    While R is not empty:
        find p in R and cluster X minimizing d(p, X) = min_{q in X} dist(p, q)
        add p to X; remove p from R
    Return X_c1, ..., X_ck
    ```

    **为什么两种簇都能抓住**

    - **线形簇**：链上相邻两点距离很小。种子在链上某处，下一个被吸收的总是“离已有成员最近”的点，于是簇沿着链一节节延伸，直到整条链都被吸收。另一条链离得远，它的点不会被错误吸收（它们离自己那条链上的点更近）。
    - **圆形簇**：团块内部的点彼此很近，从种子出发一圈圈向外扩张，同样把整个团块吸收进来。所以圆形簇照样能识别。

    **补充联系**：这种“每次把离已有簇最近的点吸收进来”的做法，和 [Slides 24–30](#s24) 单链接凝聚式聚类的“链式效应”(chaining) 是同一个原理；L05 的 DBSCAN（[L05 Slides 9–12](L05-other-clustering.md#s9)）用“密度相连”处理任意形状的簇，也是一个可以提到的方向，但官方答案是基于单链接的。

    **考场标准答法（English）**

    *Keep the k centers found by k-means only as seeds. For each center c, create a cluster $X_c$ whose first member is the data point closest to c. Define the distance between a point p and cluster $X_c$ as the single linkage distance between $\{p\}$ and $X_c$, i.e., the distance from p to the nearest point already in $X_c$. Then iteratively, while there are remaining points, find the remaining point p and the cluster X with the shortest such distance and assign p to X. Points in a line-shaped cluster are close to their neighbours along the line, so the cluster grows along the line; circular clusters are also captured because they grow outwards from the seed.*

!!! warning "易错点"
    - 2026 有同学直接答“用单链接凝聚式聚类，从单点开始合并到剩 $k$ 个簇”。思想相近，但抛开了 k-means 框架；题目问的是给 k-means 换“方法或距离函数”。按官方写：**k 个中心当种子 → 每簇先放离中心最近的点 → 点到簇用单链接距离 → 每次把全局最近的(点, 簇)对分配掉**。
    - 关键词要写出来：**single linkage distance**、**the point closest to each center as the first member**、**iteratively assign the closest remaining point**。

## 全链接 (Complete Linkage) { #sec-1-complete-linkage }

### Slide 31 · 路线图：全链接 (Distance) { #s31 }

![L04 Slide 31](../assets/slides/L04/s031.jpg){ .slide loading=lazy }

同第 22 页的 5 种簇间距离列表，这次黄圈圈住 **Complete Linkage**：单链接讲完，用**同一个距离矩阵**演示全链接，方便对比两者的差异。

### Slide 32 · 全链接的定义 (Complete Linkage) { #s32 }

![L04 Slide 32](../assets/slides/L04/s032.jpg){ .slide loading=lazy }

**这一页在说什么**：两个簇之间的距离定义为它们**相距最远的成员**之间的距离。图示与第 23 页同样的两簇点，但双向箭头连接的是 Cluster A **最左边**的点和 Cluster B **最右边**的点，即跨簇距离最大的那一对。

$$
D_{\text{complete}}(A,B)=\max_{a\in A,\,b\in B}d(a,b)
$$

合并后的更新规则（理由同单链接，把 min 换成 max）：

$$
D_{\text{complete}}(C,A\cup B)=\max\left(D_{\text{complete}}(C,A),\,D_{\text{complete}}(C,B)\right)
$$

!!! info "直观理解"
    全链接要求两个簇里**所有点**都比较近才算近（补充：又称最远邻技术 furthest neighbor technique）。它是“最悲观”的度量，合并后的簇直径受控制，倾向于得到紧凑、大小相近的团状簇，不容易出现单链接那样的长链；缺点是对离群点敏感，一个远处的点就会把簇间距离拉大。

!!! tip "考点"
    *Complete linkage: the distance between two clusters is the distance between their most distant members, one from each cluster: $D(A,B)=\max_{a\in A,b\in B}d(a,b)$.* 对比题常问 single 与 complete 的区别：single 用最近点对 (min)，易产生链式长簇；complete 用最远点对 (max)，产生紧凑的簇。

### Slides 33–34 · 全链接例子 第 1 步：合并 1 和 2 { #s33 }
<span id="s34"></span>

![L04 Slide 33](../assets/slides/L04/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 34 页原图（过渡页）"
    ![L04 Slide 34](../assets/slides/L04/s034.jpg){ .slide loading=lazy }

**这一页在说什么**：

- **第 33 页**左上仍是第 24 页那个 5×5 原始距离矩阵（数值完全相同），黄圈圈住最小值 **2.0**，即 $d(1,2)$；右边是用 complete linkage 更新后的新矩阵；树状图中 2 和 1 在 **2.0** 处相连。注意横轴刻度换成了 0、2.0、4.0、6.0、8.0、10.0，因为全链接的合并距离更大，最终会到 10.0。
- **第 34 页**是过渡页：只剩新矩阵和树状图。

!!! example "第 1 步手算（complete linkage 取 max）"
    **找最小值**：与单链接相同，$d(1,2)=2.0$ 最小，合并成 (12)，**合并距离 2.0**。

    **更新距离**：

    - $D((12),3)=\max(d(1,3),d(2,3))=\max(6.0,5.0)=6.0$
    - $D((12),4)=\max(d(1,4),d(2,4))=\max(10.0,9.0)=10.0$
    - $D((12),5)=\max(d(1,5),d(2,5))=\max(9.0,8.0)=9.0$
    - 照抄：$d(3,4)=4.0$，$d(3,5)=5.0$，$d(4,5)=3.0$。

    | | (12) | 3 | 4 | 5 |
    |---|---|---|---|---|
    | **(12)** | 0.0 | | | |
    | **3** | 6.0 | 0.0 | | |
    | **4** | 10.0 | 4.0 | 0.0 | |
    | **5** | 9.0 | 5.0 | 3.0 | 0.0 |

    与第 33 页右边、第 34 页的矩阵一致。

**与单链接第 1 步的对比**

| 簇对 | 涉及的原始距离 | Single (min) | Complete (max) |
|---|---|---|---|
| (12)–3 | 6.0, 5.0 | 5.0 | 6.0 |
| (12)–4 | 10.0, 9.0 | 9.0 | 10.0 |
| (12)–5 | 9.0, 8.0 | 8.0 | 9.0 |

合并的是同一对、合并距离也相同，但更新后的矩阵已经不同，后续步骤会逐渐分化。下一步（第 35 页）在新矩阵中找最小值，仍是 $d(4,5)=3.0$，接下来的计算见第 35–39 页的讲解。

!!! warning "易错点"
    - 合并时选的仍然是矩阵中的**最小**元素；max 只用在**更新**新簇到其他簇的距离。“complete 每步选最大距离合并”是常见误解。
    - 树状图横轴刻度要按实际合并距离标注，本例全链接最终要标到 10.0，不能沿用单链接的 0–5 刻度。

### Slides 35–36 · Complete Linkage 例子（续）：第 2 次合并 4 与 5 { #s35 }
<span id="s36"></span>

![L04 Slide 35](../assets/slides/L04/s035.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L04 Slide 35](../assets/slides/L04/s035.jpg){ .slide loading=lazy }
    ![L04 Slide 36](../assets/slides/L04/s036.jpg){ .slide loading=lazy }

**这一页在说什么**

这两页接着 [Slide 33](#s33)–[Slide 34](#s34) 的 **complete linkage（全连接 / 最远邻法）** 例子。数据和 single linkage 例子（[Slide 24](#s24)）完全相同，是 5 个点的距离矩阵（只写下三角，因为 $d_{ij}=d_{ji}$）：

|   | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **1** | 0.0 | | | | |
| **2** | 2.0 | 0.0 | | | |
| **3** | 6.0 | 5.0 | 0.0 | | |
| **4** | 10.0 | 9.0 | 4.0 | 0.0 | |
| **5** | 9.0 | 8.0 | 5.0 | 3.0 | 0.0 |

第 33 页已经完成第 1 次合并：全矩阵最小值是 $d_{12}=2.0$，把 1 和 2 合成簇 (12)，然后用**最大值**更新 (12) 这一行：

- $d((12),3)=\max(d_{13},d_{23})=\max(6.0,5.0)=6.0$
- $d((12),4)=\max(d_{14},d_{24})=\max(10.0,9.0)=10.0$
- $d((12),5)=\max(d_{15},d_{25})=\max(9.0,8.0)=9.0$

第 35 页左边就是这个 4×4 矩阵（行列标签 (12)、3、4、5）：

|   | (12) | 3 | 4 | 5 |
|---|---|---|---|---|
| **(12)** | 0.0 | | | |
| **3** | 6.0 | 0.0 | | |
| **4** | 10.0 | 4.0 | 0.0 | |
| **5** | 9.0 | 5.0 | **3.0** | 0.0 |

- **第 35 页**：在左边矩阵所有非对角元素 6.0、10.0、4.0、9.0、5.0、3.0 里找最小值 → 黄色虚线圈出的 **3.0 = d(4,5)**。所以第 2 次合并把 4 和 5 合成 (4 5)，合并高度 (merge height) = 3.0。下方树状图 (dendrogram) 新增了一个把 4、5 连起来的“⊐”形，竖线落在横轴 3.0 处（4.0 与 2.0 两个刻度的正中间）；原来 1–2 的竖线在 2.0 处。右边是合并后的新 3×3 矩阵。
- **第 36 页**：把左边旧矩阵擦掉，只留新矩阵和树状图，为下一步做准备，没有新信息。

**右边新矩阵怎么来的（逐个手算）**

合并 4、5 之后，只有和新簇 (4 5) 有关的那一行需要重算，其余元素照抄：

| 新矩阵元素 | 计算（complete = 取最大） | 结果 |
|---|---|---|
| d((12), 3) | 与本次合并无关，照抄 | 6.0 |
| d((4 5), (12)) | max(d(4,(12)), d(5,(12))) = max(10.0, 9.0) | 10.0 |
| d((4 5), 3) | max(d(4,3), d(5,3)) = max(4.0, 5.0) | 5.0 |

与第 35 页右边矩阵 [(12): 0.0；3: 6.0, 0.0；(4 5): 10.0, 5.0, 0.0] 完全一致。

!!! info "为什么只用“旧簇之间的距离”就能更新？"
    complete linkage 的定义（[Slide 32](#s32)）：两簇距离 = 两簇之间“最远的一对点”的距离：

    $$
    d_{\text{complete}}(A,B)=\max_{i\in A,\,j\in B} d_{ij}
    $$

    把 A 和 B 合并之后，$A\cup B$ 与另一簇 C 之间的所有点对 = “A 与 C 的点对” ∪ “B 与 C 的点对”。一个并集里的最大值 = 两部分各自最大值中更大的那个，所以

    $$
    d(A\cup B,C)=\max\big(d(A,C),\,d(B,C)\big)
    $$

    single linkage 同理换成 min。直接用原始矩阵验证：$d((45),(12))=\max(d_{14},d_{15},d_{24},d_{25})=\max(10,9,9,8)=10$ ✓。

**和 single linkage 在同一步的对比**（single 的数字见 [Slide 26](#s26)）：

| 位置 | Single（取 min） | Complete（取 max） |
|---|---|---|
| d((12), 3) | 5.0 | 6.0 |
| d((12), 4) | 9.0 | 10.0 |
| d((12), 5) | 8.0 | 9.0 |
| d((4 5), (12)) | 8.0 | 10.0 |
| d((4 5), 3) | 4.0 | 5.0 |

同一对簇，complete 的距离永远 ≥ single 的距离（最大值 ≥ 最小值）。

!!! warning "易错点"
    - **“用 max 算距离” ≠ “挑最大的合并”**。complete linkage 只是在**计算簇间距离**时取最大；每一步**决定合并哪两簇时，永远挑矩阵里最小的那个距离**（agglomerative 的本质：先合并最近的两簇）。这里挑的是 3.0，而不是 10.0。
    - 只重算新簇那一行/列；与新簇无关的元素（如 d((12),3)=6.0）原样照抄。
    - 下三角矩阵里 $d(4,3)$ 写在第 4 行第 3 列；找“某个点到所有其他点”的距离要同时看它所在的**行**和**列**。

!!! tip "考点"
    - 典型题：给距离矩阵（或坐标）+ 指定 linkage，*"Please use the agglomerative approach to group these points with ... linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram."*（2026 HW1、往年作业、EX03 都是这个句式）。每一步要写出：选中的最小距离、合并哪两簇、更新后的矩阵；树状图横轴要标出每次合并的高度。
    - 英文答题模板：*"The smallest entry is d(4, 5) = 3.0, so {4} and {5} are merged at distance 3.0. With complete linkage, d({4,5}, {1,2}) = max(10, 9) = 10 and d({4,5}, {3}) = max(4, 5) = 5."*

### Slides 37–38 · Complete Linkage 第 3 次合并：3 并入 (4 5) { #s37 }
<span id="s38"></span>

![L04 Slide 37](../assets/slides/L04/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L04 Slide 37](../assets/slides/L04/s037.jpg){ .slide loading=lazy }
    ![L04 Slide 38](../assets/slides/L04/s038.jpg){ .slide loading=lazy }

**这一页在说什么**

- **第 37 页左边**：上一步得到的 3×3 矩阵，非对角元素只有 6.0（(12)–3）、10.0（(12)–(4 5)）、5.0（3–(4 5)）。最小的是黄圈里的 **5.0 = d(3,(4 5))** → 把 3 并入 (4 5)，得到 (3 4 5)，合并高度 5.0。
- **树状图**：3 的横线与 (4 5) 那一支在横轴约 5.0 处（6.0 与 4.0 刻度之间）用一条竖线连起来。课件的竖线画得略偏左一点，按数值应正好在 5.0。
- **第 37 页右边**：新的 2×2 矩阵 (12)/(3 4 5)，唯一的非零元素是 10.0。
- **第 38 页**：只保留新矩阵和树状图。

**手算新矩阵**

$$
d((12),(345))=\max\big(d((12),3),\,d((12),(45))\big)=\max(6.0,\,10.0)=10.0
$$

用原始矩阵验证（6 个点对中取最大）：$\max(d_{13},d_{14},d_{15},d_{23},d_{24},d_{25})=\max(6,10,9,5,9,8)=10$ ✓。

**与 single linkage 对比**：single linkage 在这一步也是把 3 并入 (4 5)，但合并高度是 $\min(4,5)=4.0$（[Slide 28](#s28)），而 complete 是 $\max(4,5)=5.0$。

!!! info "直观理解"
    3 到 4 的距离是 4.0，到 5 是 5.0。complete linkage 要求“3 与 (4 5) 中**每一个**点都足够近”才算近，所以取较远的 5.0；single linkage 只要“有一个点近”就算近，取 4.0。因此 complete linkage 更“保守”，倾向于形成**紧凑、直径小 (compact)** 的簇。

### Slide 39 · Complete Linkage 最后一次合并与完整树状图 { #s39 }

![L04 Slide 39](../assets/slides/L04/s039.jpg){ .slide loading=lazy }

**这一页在说什么**

只剩两簇 (12) 和 (3 4 5)，唯一的距离 10.0 被黄圈圈出 → 在 10.0 处把它们合并成一个包含全部 5 个点的大簇，算法结束。树状图左侧在约 10.0 处画出连接“(12) 支”和“(3 4 5) 支”的竖线，最左边那一小段横线代表“全部数据合成一个簇”的根 (root)。

**完整合并过程（complete linkage）**

| 步骤 | 合并的两簇 | 合并高度 |
|---|---|---|
| 1 | {1} + {2} | 2.0 |
| 2 | {4} + {5} | 3.0 |
| 3 | {3} + {4, 5} | 5.0 |
| 4 | {1, 2} + {3, 4, 5} | 10.0 |

**怎么从树状图读出 k 个簇（切树）**：用一条竖线（课件的横轴是距离，所以是“竖着切”）在两个相邻合并高度之间切下去，被切断的分支数就是簇数。

| 想要的簇数 k | 在哪切（距离） | 得到的簇 |
|---|---|---|
| 1 | 大于 10.0 | {1,2,3,4,5} |
| 2 | 5.0 与 10.0 之间 | {1,2}，{3,4,5} |
| 3 | 3.0 与 5.0 之间 | {1,2}，{3}，{4,5} |
| 4 | 2.0 与 3.0 之间 | {1,2}，{3}，{4}，{5} |
| 5 | 小于 2.0 | 每个点各自一簇 |

**Single vs Complete 结果对比**（同一个距离矩阵）：

| 合并 | Single linkage（[Slide 30](#s30)） | Complete linkage（本页） |
|---|---|---|
| {1}+{2} | 2.0 | 2.0 |
| {4}+{5} | 3.0 | 3.0 |
| {3}+{4,5} | 4.0 | 5.0 |
| {1,2}+{3,4,5} | 5.0 | 10.0 |

这个例子里两种 linkage 得到的**树形结构相同**，只是合并高度不同；一般情况下，不同 linkage 连树形都可能不同（合并顺序会变）。

!!! info "补充：两种 linkage 的典型特点（课件未写，常识性补充）"
    - **Single linkage**：只看最近的一对点，容易出现“链式效应 (chaining effect)”——两团数据之间只要有一串点连着，就会被连成一个细长的簇；对噪声“搭桥”敏感。
    - **Complete linkage**：看最远的一对点，倾向于产生紧凑、大小相近的簇；但对离群点 (outlier) 敏感（一个很远的点会让 max 变得很大）。

!!! tip "考点"
    - **画树状图并标距离**：每个合并点的位置 = 合并高度（2.0、3.0、5.0、10.0）。漏标或标错高度是最常见的失分点。
    - **读树状图求 k 个簇**：如 2020 Final Q5(a)（给一棵 5 点树状图，问分成 2 个簇时每簇有哪些点）、2026 HW1(b)（“find 4 clusters according to the dendrogram”）。英文表述：*"To obtain k clusters, we cut the dendrogram between the (k−1)-th largest and the k-th largest merge distances; each resulting branch is one cluster."* 例：k=2 时在 10.0 与 5.0 之间切，得 {1,2} 和 {3,4,5}。
    - **比较题**：*"Single linkage uses the minimum distance between two clusters, while complete linkage uses the maximum distance; in both methods the pair of clusters with the smallest linkage distance is merged at each step."*

## 其他三种簇间距离：Group Average、Centroid、Median { #sec-2-other-linkages }

到这里，五种“簇间距离 (linkage)”已经讲了两种：single（最小）和 complete（最大）。接下来课件用一页定义 + 一张示意图的方式介绍剩下三种：group average（组平均）、centroid（质心）、median（中点）。这三种课件**没有给完整的手算例子**，但作业和历年考试都考过，所以下面每种都补了完整的手算演示。

### Slide 40 · 目录：Group Average Linkage { #s40 }

![L04 Slide 40](../assets/slides/L04/s040.jpg){ .slide loading=lazy }

又回到 [Slide 22](#s22) 的“Distance”目录页：Single Linkage、Complete Linkage、Group Average Linkage、Centroid Linkage、Median Linkage。这次黄圈圈出第三种 **Group Average Linkage**，表示下一页开始讲它。

### Slide 41 · Group Average Clustering（组平均法） { #s41 }

![L04 Slide 41](../assets/slides/L04/s041.jpg){ .slide loading=lazy }

**这一页在说什么**

- 定义：两簇之间的距离 = **所有“跨簇点对”（一个点来自 A，一个来自 B）的距离的平均值**。
- 公式（课件）：$d_{AB}=\frac{1}{6}(d_{13}+d_{14}+d_{15}+d_{23}+d_{24}+d_{25})$。
- 示意图：Cluster A 在左下，有点 1、2；Cluster B 在右上，有点 3、4、5。图里画了 6 条箭头：1→3、1→4、1→5、2→3、2→4、2→5，正好是 $2\times3=6$ 个跨簇点对，所以除以 6。

!!! note "前置知识：求和符号 Σ 与集合大小"
    - $\lvert A\rvert$ 表示集合 A 里元素的个数（集合大小 / cardinality）。例：$A=\{1,2\}$ 时 $\lvert A\rvert=2$。
    - $\sum_{i\in A}$ 表示“让 i 取遍 A 中每个元素，把后面的式子加起来”。双重求和 $\sum_{i\in A}\sum_{j\in B}d_{ij}$ 就是“对每个 i∈A、每个 j∈B 的组合都加一次 $d_{ij}$”，一共加 $\lvert A\rvert\cdot\lvert B\rvert$ 项。
    - 平均值 = 总和 ÷ 项数。

**一般公式**：

$$
d_{\text{avg}}(A,B)=\frac{1}{\lvert A\rvert\cdot\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}
$$

**把课件公式代入我们熟悉的 5 点矩阵**（A={1,2}，B={3,4,5}，恰好就是图里的分法）：

$$
d_{AB}=\frac{6+10+9+5+9+8}{6}=\frac{47}{6}\approx7.83
$$

对比：同一对簇，single = min = 5，complete = max = 10，group average = 7.83，落在两者之间（平均值一定介于最小值和最大值之间）。

!!! example "手算演示（补充）：用 group average linkage 对 5 点矩阵做完整的 agglomerative 聚类"
    **第 1 步**：原始矩阵最小值 $d_{12}=2.0$ → 合并 {1}+{2}，高度 2.0。更新（单点到二点簇，取 2 个距离的平均）：

    - $d((12),3)=(6+5)/2=5.5$
    - $d((12),4)=(10+9)/2=9.5$
    - $d((12),5)=(9+8)/2=8.5$

    |   | (12) | 3 | 4 | 5 |
    |---|---|---|---|---|
    | **(12)** | 0 | | | |
    | **3** | 5.5 | 0 | | |
    | **4** | 9.5 | 4.0 | 0 | |
    | **5** | 8.5 | 5.0 | **3.0** | 0 |

    **第 2 步**：最小值 3.0 → 合并 {4}+{5}，高度 3.0。更新：

    - $d((12),(45))=(d_{14}+d_{15}+d_{24}+d_{25})/4=(10+9+9+8)/4=36/4=9.0$
    - $d(3,(45))=(d_{34}+d_{35})/2=(4+5)/2=4.5$

    |   | (12) | 3 | (45) |
    |---|---|---|---|
    | **(12)** | 0 | | |
    | **3** | 5.5 | 0 | |
    | **(45)** | 9.0 | **4.5** | 0 |

    **第 3 步**：最小值 4.5 → 合并 {3}+{4,5}，高度 4.5。更新：

    $$
    d((12),(345))=\frac{d_{13}+d_{14}+d_{15}+d_{23}+d_{24}+d_{25}}{6}=\frac{47}{6}\approx7.83
    $$

    **第 4 步**：合并 {1,2}+{3,4,5}，高度 7.83。

    合并高度：2.0、3.0、4.5、7.83 —— 正好介于 single（2、3、4、5）和 complete（2、3、5、10）之间。

**用“旧簇距离”更新的正确公式（加权平均）**

设 A、B 合并，C 是另一簇。$A\cup B$ 与 C 之间所有点对距离之和 = $\lvert A\rvert\lvert C\rvert\,d(A,C)+\lvert B\rvert\lvert C\rvert\,d(B,C)$，点对总数 = $(\lvert A\rvert+\lvert B\rvert)\lvert C\rvert$，相除得

$$
d(A\cup B,C)=\frac{\lvert A\rvert\,d(A,C)+\lvert B\rvert\,d(B,C)}{\lvert A\rvert+\lvert B\rvert}
$$

验证第 3 步：A={3}（大小 1）、B={4,5}（大小 2）、C={1,2}：$(1\times5.5+2\times9.0)/3=23.5/3\approx7.83$ ✓。

!!! warning "易错点"
    - **不能直接把两个旧距离简单平均**：若错误地算 $(5.5+9.0)/2=7.25$，就把 3 这一个点和 (4 5) 两个点当成同样分量了。只有两簇大小相等时（如第 2 步 $(9.5+8.5)/2=9.0$）简单平均才碰巧正确。最稳妥的做法：**回到原始矩阵，把所有跨簇点对列出来求平均**。
    - 分母是“点对个数” $\lvert A\rvert\cdot\lvert B\rvert$，不是 $\lvert A\rvert+\lvert B\rvert$。

!!! tip "考点"
    - 2026 HW1 与往年作业都考了 *"use the agglomerative approach ... with distance group average linkage ... Draw the corresponding dendrogram"*（8 个点的距离矩阵），后面还会追问“分成 4 个簇是哪些”“包含点 1 和点 5 的簇最多/最少有几个点”等读树题。
    - 英文定义：*"Group average linkage defines the distance between two clusters as the average of the distances between all pairs of records, one from each cluster: $d_{AB}=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$."*


### ✍️ 练习 · 2026 HW1 Q4 · Group average 凝聚式聚类、树状图与三角不等式 { #HW26-1-Q4 }

<span class="src src-hw26">2026 HW1 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 20](#s20)、[Slide 21](#s21)、[Slides 24–30](#s24)、[Slide 41](#s41)

历年同题：历年作业 HW1 Q9 (a)(c)(d)(e)（同一个距离矩阵、同样的问法）。那道题还有 (b) 和 DBSCAN 部分 (f)–(j)，见下一题 [历年作业 HW1 Q9](#PHW1-Q9)。

!!! question "题目（原文）"
    **Q4 [20 Marks]**

    Consider eight data points.
    The following matrix shows the pairwise distances between any two points.

    |   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 |   |   |   |   |   |   |   |
    | 2 | 11 | 0 |   |   |   |   |   |   |
    | 3 | 5 | 13 | 0 |   |   |   |   |   |
    | 4 | 12 | 2 | 14 | 0 |   |   |   |   |
    | 5 | 7 | 17 | 1 | 18 | 0 |   |   |   |
    | 6 | 13 | 4 | 15 | 5 | 20 | 0 |   |   |
    | 7 | 9 | 15 | 12 | 16 | 15 | 19 | 0 |   |
    | 8 | 11 | 20 | 12 | 21 | 17 | 22 | 30 | 0 |

    (a) Please use the agglomerative approach to group these points with distance group average linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

    (b) Suppose that we want to find 4 clusters. According to the dendrogram in (a), please state the 4 clusters. For each cluster, please include all data points involved.

    (c) (i) What is the greatest possible number of data points in a cluster containing data 1 and data 5?

    (ii) What is the smallest possible number of data points in a cluster containing data 1 and data 5?

    (d) Suppose that data points satisfy the triangle inequality. That is, for any three data points, a, b and c, we have $\lvert a,b\rvert+\lvert b,c\rvert\ge\lvert a,c\rvert$ where $\lvert a,b\rvert$ denotes the pairwise distance between a and b, and $\lvert b,c\rvert$ and $\lvert a,c\rvert$ have similar meanings. Does the triangle inequality enhance the agglomerative approach? If yes, please elaborate it. If no, please give the reason.

??? success "分步解析与答案"
    **思路**：按 [Slides 24–30](#s24) 的格式，每一步：在当前矩阵里找最小值 → 合并这两个簇 → 只重算新簇那一行（其他条目照抄）→ 画树状图。group average 的定义（[Slide 41](#s41)）：

    $$
    D(A,B)=\frac{1}{\lvert A\rvert\,\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}
    $$

    最稳妥的算法是**回到原始矩阵，把所有跨簇点对列出来求平均**，不要把两个旧距离直接简单平均。

    **(a) Step 1**：原始矩阵最小值是 $d_{35}=1$ → 合并 {3} 和 {5}，高度 **1**。新簇 (35) 到其他点：

    - $D((35),1)=\frac{d_{31}+d_{51}}{2}=\frac{5+7}{2}=6$
    - $D((35),2)=\frac{13+17}{2}=15$，$D((35),4)=\frac{14+18}{2}=16$
    - $D((35),6)=\frac{15+20}{2}=17.5$，$D((35),7)=\frac{12+15}{2}=13.5$，$D((35),8)=\frac{12+17}{2}=14.5$

    | | 1 | 2 | (35) | 4 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | |
    | 2 | 11 | 0 | | | | | |
    | (35) | 6 | 15 | 0 | | | | |
    | 4 | 12 | **2** | 16 | 0 | | | |
    | 6 | 13 | 4 | 17.5 | 5 | 0 | | |
    | 7 | 9 | 15 | 13.5 | 16 | 19 | 0 | |
    | 8 | 11 | 20 | 14.5 | 21 | 22 | 30 | 0 |

    **Step 2**：最小值 $d_{24}=2$ → 合并 {2} 和 {4}，高度 **2**。新簇 (24)：

    - $D((24),1)=\frac{11+12}{2}=11.5$，$D((24),6)=\frac{4+5}{2}=4.5$，$D((24),7)=\frac{15+16}{2}=15.5$，$D((24),8)=\frac{20+21}{2}=20.5$
    - $D((24),(35))=\frac{d_{23}+d_{25}+d_{43}+d_{45}}{4}=\frac{13+17+14+18}{4}=\frac{62}{4}=15.5$

    | | 1 | (24) | (35) | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|
    | 1 | 0 | | | | | |
    | (24) | 11.5 | 0 | | | | |
    | (35) | 6 | 15.5 | 0 | | | |
    | 6 | 13 | **4.5** | 17.5 | 0 | | |
    | 7 | 9 | 15.5 | 13.5 | 19 | 0 | |
    | 8 | 11 | 20.5 | 14.5 | 22 | 30 | 0 |

    **Step 3**：最小值 $D((24),6)=4.5$ → 合并，高度 **4.5**。新簇 (246)：

    - $D((246),1)=\frac{11+12+13}{3}=12$
    - $D((246),(35))=\frac{13+17+14+18+15+20}{6}=\frac{97}{6}\approx16.17$
    - $D((246),7)=\frac{15+16+19}{3}=\frac{50}{3}\approx16.67$，$D((246),8)=\frac{20+21+22}{3}=21$

    | | 1 | (246) | (35) | 7 | 8 |
    |---|---|---|---|---|---|
    | 1 | 0 | | | | |
    | (246) | 12 | 0 | | | |
    | (35) | **6** | 16.17 | 0 | | |
    | 7 | 9 | 16.67 | 13.5 | 0 | |
    | 8 | 11 | 21 | 14.5 | 30 | 0 |

    **Step 4**：最小值 $D(1,(35))=6$ → 合并，高度 **6**。新簇 (135)：

    - $D((135),(246))=\frac{(11+12+13)+(13+14+15)+(17+18+20)}{9}=\frac{133}{9}\approx14.78$（三组分别是点 1、3、5 到 2、4、6 的距离）
    - $D((135),7)=\frac{9+12+15}{3}=12$，$D((135),8)=\frac{11+12+17}{3}=\frac{40}{3}\approx13.33$

    | | (135) | (246) | 7 | 8 |
    |---|---|---|---|---|
    | (135) | 0 | | | |
    | (246) | 14.78 | 0 | | |
    | 7 | **12** | 16.67 | 0 | |
    | 8 | 13.33 | 21 | 30 | 0 |

    **Step 5**：最小值 $D((135),7)=12$ → 合并，高度 **12**。新簇 (1357)：

    - $D((1357),(246))=\frac{133+(d_{72}+d_{74}+d_{76})}{12}=\frac{133+15+16+19}{12}=\frac{183}{12}=15.25$
    - $D((1357),8)=\frac{11+12+17+30}{4}=\frac{70}{4}=17.5$

    | | (1357) | (246) | 8 |
    |---|---|---|---|
    | (1357) | 0 | | |
    | (246) | **15.25** | 0 | |
    | 8 | 17.5 | 21 | 0 |

    **Step 6**：最小值 15.25 → 合并 (1357) 和 (246)，高度 **15.25**。新簇 (1234567)：

    $$
    D((1234567),8)=\frac{d_{18}+d_{28}+d_{38}+d_{48}+d_{58}+d_{68}+d_{78}}{7}=\frac{11+20+12+21+17+22+30}{7}=\frac{133}{7}=19
    $$

    | | (1234567) | 8 |
    |---|---|---|
    | (1234567) | 0 | |
    | 8 | **19** | 0 |

    **Step 7**：合并 (1234567) 和 8，高度 **19**，全部点成为一个簇。

    **合并汇总（官方）**

    | 次序 | 合并 | group average 距离 |
    |---|---|---|
    | 1 | {3} + {5} | 1 |
    | 2 | {2} + {4} | 2 |
    | 3 | {2,4} + {6} | 4.5 |
    | 4 | {1} + {3,5} | 6 |
    | 5 | {1,3,5} + {7} | 12 |
    | 6 | {1,3,5,7} + {2,4,6} | 15.25 |
    | 7 | {1,2,3,4,5,6,7} + {8} | 19 |

    **树状图**（与课件 [Slide 21](#s21) 同样的画法：叶子在右，横轴是距离，右端为 0、向左增大；官方图的叶子从上到下为 8, 6, 2, 4, 7, 1, 3, 5；横轴刻度按顺序标出，没有按比例）：

    ```text
       ┌───────────────────────────────────────────────────── 8
       │
       │                           ┌───────────────────────── 6
    ───┤      ┌────────────────────┤
       │      │                    │      ┌────────────────── 2
       │      │                    └──────┤
       └──────┤                           └────────────────── 4
              │
              │      ┌─────────────────────────────────────── 7
              └──────┤
                     │      ┌──────────────────────────────── 1
                     └──────┤
                            │                    ┌─────────── 3
                            └────────────────────┤
                                                 └─────────── 5
       ┴──────┴──────┴──────┴──────┴──────┴──────┴───────────┴
      19    15.25   12      6     4.5     2      1           0   (distance)
    ```

    官方解答第一张矩阵把 $d(8,5)$ 印成了 7（题目是 17），这是排版笔误；后面所有计算都用 17，例如 $D((35),8)=\frac{12+17}{2}=14.5$。

    **用“加权平均”快速核对**：若 A、B 合并，C 是另一簇，则 $D(A\cup B,C)=\frac{\lvert A\rvert D(A,C)+\lvert B\rvert D(B,C)}{\lvert A\rvert+\lvert B\rvert}$（推导见 [Slide 41](#s41)）。例如 Step 3：$D((246),(35))=\frac{2\times15.5+1\times17.5}{3}=\frac{48.5}{3}\approx16.17$ ✓；Step 4：$D((135),(246))=\frac{1\times12+2\times\frac{97}{6}}{3}=\frac{133}{9}\approx14.78$ ✓。

    **(b) 官方答案**：Cluster 1 = {2, 4, 6}，Cluster 2 = {1, 3, 5}，Cluster 3 = {7}，Cluster 4 = {8}。

    **讲解**：8 个点要得到 4 个簇，就“撤销”最后 3 次合并（高度 19、15.25、12），相当于在距离 6 和 12 之间竖着切一刀。切线右边已经发生的合并是 {3,5}、{2,4}、{2,4,6}、{1,3,5}，剩下 7 和 8 各自成簇。

    **(c) 官方答案**：(i) **8**；(ii) **3**。

    **讲解**：“包含 1 和 5 的簇”指树状图里出现过的簇（在某个高度切一刀得到的簇）。同时含 1 和 5 的簇依次是 {1,3,5}（高度 6 形成，3 个点）、{1,3,5,7}（4 个点）、{1,…,7}（7 个点）和根 {1,…,8}（8 个点）。最大是根，8 个点；最小是 {1,3,5}，3 个点。1 和 5 从来没有单独组成 2 点簇，因为 5 先和 3 在高度 1 合并了。

    **(d) 官方答案：Yes.**

    *It can improve the computation efficiency. Note that every time, we merge two clusters at an iteration. We need to re-compute some pairwise distances. We can make use of the triangle inequality to reduce some re-computations.*

    *If the triangle inequality is satisfied, we can improve the performance of the agglomerative approach. Specifically, for each cluster, we store the distance between two distant data points in this cluster. Besides, for each cluster, we also store the shortest distance from this cluster to the other cluster.*

    *Consider three clusters, C1, C2 and C3. C1 has the distance between two distant data points as $d_{1,max}$ and the shortest distance to the other cluster as $d_{1,min}$. C2 has the distance between two distant data points as $d_{2,max}$ and the shortest distance to the other cluster as $d_{2,min}$. C3 has the distance between two distant data points as $d_{3,max}$ and the shortest distance to the other cluster as $d_{3,min}$.*

    *If we know that $d_{3,min}$ is larger than $d_{2,min}+d_{1,max}$ (which corresponds to the greatest possible maximum distance between C1 and C2), then we do not need to compute the distance between C1 and C3. This is because we know that the smallest possible distance between C1 and C3 (i.e., $d_{3,min}$) is larger than the greatest possible maximum distance between C1 and C2. We know that the distance between C1 and C3 must not be used for the cluster pair selection at iteration.*

    **讲解（把官方思路说成大白话）**

    - 凝聚式聚类每一轮只需要知道“**哪一对簇最近**”。合并之后要重算新簇到其他簇的距离，这是主要的计算量。
    - 三角不等式的作用：不用真的算，就能给两个簇之间的距离定一个**上界**或**下界**。官方给每个簇存两个数：簇内最远两点的距离 $d_{i,max}$（簇的“直径”）和它到别的簇的最短距离 $d_{i,min}$。
    - 由这些数能估出“C1 和 C2 之间最远可能有多远”（上界）。如果“C1 和 C3 之间最近也有 $d_{3,min}$”（下界）已经比这个上界还大，那么 C1–C3 这一对**不可能**是本轮最近的一对，干脆不用算 C1 到 C3 的距离。
    - 这样做是**剪枝** (pruning)：只省计算量，不改变每一轮选出的合并对，所以最终树状图不变。

    （补充提醒：本题给出的矩阵本身并**不**满足三角不等式，例如 $d_{13}+d_{35}=5+1=6<7=d_{15}$，见下一题 (b)。所以 (d) 是 “Suppose …” 的假设性问题，与 (a)–(c) 的计算无关。）

    **考场标准答法（English）**

    *(a) Using group average linkage, $D(A,B)=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$. The merges are: {3}+{5} at 1, {2}+{4} at 2, {2,4}+{6} at 4.5, {1}+{3,5} at 6, {1,3,5}+{7} at 12, {1,3,5,7}+{2,4,6} at 15.25, and {1,…,7}+{8} at 19 (dendrogram above).*

    *(b) Cutting the dendrogram between 6 and 12 gives {2,4,6}, {1,3,5}, {7}, {8}.*

    *(c) (i) 8 (the root cluster); (ii) 3 (the cluster {1,3,5}).*

    *(d) Yes. It improves efficiency: for each cluster we store the distance between its two most distant points and its shortest distance to another cluster. By the triangle inequality these values bound the distances between clusters; if the smallest possible distance between C1 and C3 is larger than the greatest possible distance between C1 and C2, the pair (C1, C3) can never be selected for merging in this iteration, so we do not need to compute its distance.*

!!! warning "易错点"
    - **加权平均陷阱**：大小不同的两簇合并后，新距离是按簇大小**加权**的平均。例如 $D((246),(35))$ 正确值是 16.17，若写 $\frac{15.5+17.5}{2}=16.5$ 就错了；$D((135),(246))$ 正确值是 14.78，不是 $\frac{12+16.17}{2}\approx14.08$。从 Step 3 起错一步，后面全错。
    - **(c)(ii)**：容易答 2（以为 1 和 5 会单独合并）。看树状图：5 先和 3 合并，所以最小是 {1,3,5}。
    - **树状图要标距离**（“specify the distance metric”）：每次合并的高度 1、2、4.5、6、12、15.25、19 都要写在横轴上。
    - **(d)** 先写官方思路（存每个簇的直径和到别的簇的最短距离，用三角不等式估出上下界，跳过不可能被选中的簇对）。2026 有同学用了“到参考点的平均距离之差”作下界，也成立，但不是官方写法。

### ✍️ 练习 · 历年作业 HW1 Q9 · 矩阵能否嵌入欧氏空间 + 基于密度的聚类 (DBSCAN) { #PHW1-Q9 }

<span class="src src-hwpast">历年作业 HW1 Q9</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 21](#s21)、[Slide 41](#s41)、[L05 Slides 9–12](L05-other-clustering.md#s9)

本题 (a)(c)(d)(e) 与 2026 HW1 Q4 (a)–(d) 完全相同，见上一题 [2026 HW1 Q4](#HW26-1-Q4)；这里只讲其余的 (b) 和 (f)–(j)。

DBSCAN 的正式讲解在 [L05 Slides 9–12](L05-other-clustering.md#s9)。本题题干已经给出了全部定义（ε-邻域、核心点/边界点/噪声点、Principles 1–4），可以现在就做，学完 L05 再回来看一遍。

!!! question "题目（原文）"
    Consider eight data points.
    The following matrix shows the pairwise distances between any two points.

    |   | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 |   |   |   |   |   |   |   |
    | 2 | 11 | 0 |   |   |   |   |   |   |
    | 3 | 5 | 13 | 0 |   |   |   |   |   |
    | 4 | 12 | 2 | 14 | 0 |   |   |   |   |
    | 5 | 7 | 17 | 1 | 18 | 0 |   |   |   |
    | 6 | 13 | 4 | 15 | 5 | 20 | 0 |   |   |
    | 7 | 9 | 15 | 12 | 16 | 15 | 19 | 0 |   |
    | 8 | 11 | 20 | 12 | 21 | 17 | 22 | 30 | 0 |

    （(a)(c)(d)(e) 同 2026 HW1 Q4 (a)(b)(c)(d)，此处略。）

    (b) In class, you learnt that the above matrix is given. Is it possible to plot all these eight data points in a two-dimensional space where the distance metric between every two points is the Euclidean distance and the above matrix can be satisfied? If yes, please draw all eight data points. If no, please state whether there exists a d-dimensional space where d > 2 such that the above matrix can be satisfied with the eight data points in this space. In this case, if there exists, please give the smallest value of d and give all eight data points in this d-dimensional space. Otherwise, please explain it.

    Use the same eight data points and distance matrix.

    Given a point p and a non-negative real number ε, the *ε-neighborhood* of point p, denoted by N(p), is the set of points q (including point p itself) such that the distance between p and q is within ε.
    According to ε-neighborhood of point p, we classify all points into three types, namely *core points*, *border points* and *noise points*.

    - Given a point p and a non-negative integer MinPts, if the size of N(p) is at least MinPts, then p is said to be a *core* point.
    - Given a point p, p is said to be a *border point* if it is not a core point but N(p) contains at least one core point.
    - Given a point p, p is said to be a *noise point* if it is neither a core point nor a border point.

    Assume that we cluster the data points with the following principles. We call this clustering technique the *density-based clustering*.

    - **Principle 1:** Each cluster contains at least one core point.
    - **Principle 2:** Given any two core points p and q, if N(p) contains q (or N(q) contains p), then p and q are in the same cluster.
    - **Principle 3:** Consider a border point p to be assigned to one of the clusters formed by Principle 1 and Principle 2. Suppose N(p) contains multiple core points. A border point p is assigned arbitrarily to one of the clusters containing these core points (formed by Principle 1 and Principle 2).
    - **Principle 4:** All noise points do not belong to any clusters.

    (f) Please write down a pseudo-code in order to perform clustering according to the above principles.

    (g) Suppose ε = 10 and MinPts = 3. Please also illustrate your proposed algorithm with the above example from part (a).

    (h) Please analyze the complexity of your proposed algorithm.

    (i) Please state the differences between the density-based clustering and the hierarchical clustering.

    (j) Suppose that the dataset is updated from time to time.

    (i) Please give a pseudo-code in order to perform clustering according to these 4 principles on this updating dataset. It is expected that the algorithm should return clustering results based on *both* the information stored based on the past data together with the new data.

    (ii) Please analyze the time complexity of the algorithm.

??? success "分步解析与答案"
    !!! note "前置知识：度量 (metric) 与三角不等式"
        一个距离函数 $d$ 叫做**度量**，要满足四条：① 非负 $d(x,y)\ge0$；② $d(x,y)=0$ 当且仅当 $x=y$；③ 对称 $d(x,y)=d(y,x)$；④ **三角不等式** $d(x,y)+d(y,z)\ge d(x,z)$（绕道走不会比直走更近）。任何维数空间里的欧氏距离都是度量，一定满足三角不等式。

    **(b) 官方答案：No.**

    *Consider three data points, 1, 3 and 5. The distance between data point 1 and data point 3, $d_{13}$, is 5. The distance between data point 1 and data point 5, $d_{15}$, is 7. The distance between data point 3 and data point 5, $d_{35}$, is 1. Note that $d_{13}+d_{35}=5+1=6$ and $d_{15}=7$. Thus, $d_{13}+d_{35}<d_{15}$ which violates the triangle inequality. Thus, there is no metric space satisfying this matrix. Since the d-dimensional space using the Euclidean distance is a metric space, it is not possible to have such a d-dimensional space.*

    *Note that some students consider the complex system for solving this problem, in which case, the triangle inequality property could be violated.*

    **讲解**：如果这 8 个点真能放进某个 $d$ 维欧氏空间，那么任意三点的距离都必须满足三角不等式。但从 1 经过 3 到 5 只走 $5+1=6$，而 1 直接到 5 却要 7，“绕路比直走还短”，任何欧氏空间里都不可能。所以不仅 2 维不行，任何 $d>2$ 维也不行，题目的“给出最小的 $d$”不存在。最后一句是说：有同学允许坐标取**复数**来硬凑，这时距离公式已经不是真正的度量，三角不等式本来就可能不成立，所以那不是本题想要的实数欧氏空间。

    **(f) 官方伪代码**

    ```text
    1. For each data point p
         Perform a range query from p with radius ε
         N(p) ← the result of the range query
         If |N(p)| ≥ Minpts,
           Mark p as a core point.
    2. For each core point p
         Generate a cluster C for p.
    3. While there exist two clusters C1 and C2 such that there exist p1 ∈ C1 and p2 ∈ C2 where N(p1) contains p2
         Merge these two clusters.
    4. For each point p where |N(p)| < Minpts,
         if N(p) contains a core point q,
           Assign p to the cluster q belongs to.
    ```

    **每一步对应哪条 Principle**：

    - Step 1：范围查询 (range query) = 找出距离 $p$ 不超过 ε 的所有点，得到 $N(p)$；点数够 MinPts 的标成核心点。
    - Step 2：每个核心点先单独成一个簇（Principle 1：每个簇至少有一个核心点）。
    - Step 3：两个簇里只要有核心点在对方核心点的邻域里，就合并，直到不能再合并（Principle 2）。第 2 步建出的簇里只有核心点，所以这里的 $p_1,p_2$ 都是核心点。
    - Step 4：非核心点若邻域里有核心点，就是边界点，分到那个核心点所在的簇（Principle 3，有多个时任选一个）。剩下没被分配的点就是噪声，不属于任何簇（Principle 4）。

    **(g) 官方演示（ε = 10，MinPts = 3）**

    Step 1：在矩阵中找出每个点所在行和列里 ≤ 10 的距离（包括它自己，距离 0）：

    | p | N(p) | $\lvert N(p)\rvert$ | 类型 |
    |---|---|---|---|
    | 1 | 1, 3, 5, 7 | 4 | core |
    | 2 | 2, 4, 6 | 3 | core |
    | 3 | 1, 3, 5 | 3 | core |
    | 4 | 2, 4, 6 | 3 | core |
    | 5 | 1, 3, 5 | 3 | core |
    | 6 | 2, 4, 6 | 3 | core |
    | 7 | 1, 7 | 2 | 不是 core |
    | 8 | 8 | 1 | 不是 core |

    例如点 1：$d_{13}=5$、$d_{15}=7$、$d_{17}=9$ 都 ≤ 10，而 $d_{12}=11$、$d_{14}=12$、$d_{16}=13$、$d_{18}=11$ 都 > 10，所以 $N(1)=\{1,3,5,7\}$。点 7：只有 $d_{71}=9\le10$，所以 $N(7)=\{1,7\}$。点 8：到所有点都 > 10（最小是 $d_{81}=11$），所以 $N(8)=\{8\}$。（“within ε” 按 ≤ 10 理解。）

    Core Points: 1, 2, 3, 4, 5, 6.

    Step 2：generate cluster C1 for point 1; C2 for point 2; C3 for point 3; C4 for point 4; C5 for point 5; C6 for point 6.

    Step 3：$N(1)$ 含核心点 3、5，所以 C1、C3、C5 合并成新的 C1 = {1, 3, 5}；$N(2)$ 含核心点 4、6，所以 C2、C4、C6 合并成新的 C2 = {2, 4, 6}。（官方原文写成 “merge C1, C2, C3 into new C1={1,3,5}”，按结果 {1,3,5} 应读作 C1、C3、C5。）两个新簇之间再没有核心点互相落在邻域里（例如 $d_{12}=11>10$），停止合并。

    Step 4：点 7 不是核心点（$\lvert N(7)\rvert=2<3$），但 $N(7)$ 里有核心点 1，所以 7 是**边界点**，分到 C1。点 8 的邻域只有它自己，没有核心点，是**噪声点**，不属于任何簇。

    **Output: C1 = {1, 3, 5, 7}，C2 = {2, 4, 6}**（8 为噪声）。

    **(h) 官方复杂度分析**：设 $n$ 为点数，α 为一次范围查询的代价（不用任何索引时是 $O(n)$）。最简单的实现下：

    1. Step 1：$O(n\alpha)$ —— 每个点做一次范围查询。
    2. Step 2：$O(n)$ —— 每个核心点建一个簇。
    3. Step 3：$O(n^4)$ —— 至多合并 $O(n)$ 次；每次要检查所有点对 $(p_1,p_2)$，共 $O(n^2)$ 对，而检查“$N(p_1)$ 是否包含 $p_2$”在无序列表里要 $O(n)$，每轮 $O(n^3)$，合计 $O(n^4)$。
    4. Step 4：$O(n^2)$ —— 每个非核心点扫描一遍自己的邻域。

    总时间 $O(n\alpha+n^4)=O(n^4)$。

    **(i) 官方答案**

    1. *In the hierarchical clustering, there is a dendrogram which shows how the points are connected in different levels. In the density-based clustering, the clustering is flat, which means that we know the points connected in a single level.*
    2. *Hierarchical clustering is a clustering method which is heavily based on "closest" distances. Density-based clustering is a clustering method which is heavily based on the neighborhood (a set of closest points).*

    **讲解**：层次聚类给出**一整棵树**（所有粒度的划分），密度聚类只给出**一层**划分；层次聚类每步看“最近的两个簇”，密度聚类看“邻域里有多少点”。用本题数据对比：密度聚类得到 {1,3,5,7}、{2,4,6}，8 是噪声；层次聚类切成 4 簇得到 {1,3,5}、{2,4,6}、{7}、{8}。层次聚类里每个点最终都属于某个簇，而密度聚类可以把点判成噪声。

    **(j)(i) 官方伪代码**（设新点为 $p'$）

    ```text
    1. Perform a range query from p' with radius ε
    2. Find a set S of points such that each point p in this set satisfies (1) the ε-neighborhood of p (on the
       original dataset together with the new point), denoted by N(p), includes p', and (2) |N(p)| == MinPts.
    3. For each point p in S (together with p' when |N(p')| >= MinPts),
           Mark p as a core point
           Generate a cluster C for p
    4. While there exist two clusters C1 and C2 such that there exist p1 ∈ C1 and p2 ∈ C2 where N(p1) contains p2
           Merge these two clusters.
    5. If |N(p')| < MinPts and N(p') contains a core point q,
           Assign p' to the cluster q belongs to.
    ```

    **讲解**：插入一个新点 $p'$ 只会让某些邻域**变大**，不会变小，所以原来的核心点仍是核心点，旧的簇结构可以保留，只需处理变化的部分：

    - Step 1：算出新点自己的邻域 $N(p')$。
    - Step 2：哪些旧点会因为 $p'$ 的加入而**新变成核心点**？它们的邻域必须包含 $p'$，并且加上 $p'$ 后邻域大小**正好**等于 MinPts（以前是 MinPts−1，差一个就够格）。条件 “$\lvert N(p)\rvert$ == MinPts” 就是用来找这些点的。
    - Step 3：这些新核心点（以及 $p'$ 本身，如果它够格）各自建一个簇。
    - Step 4：和 (f) 的 Step 3 一样，把核心点互相落在邻域里的簇合并。新核心点可能把两个旧簇连起来。
    - Step 5：如果 $p'$ 不是核心点但邻域里有核心点，它是边界点，分到那个簇。

    **(j)(ii) 官方复杂度**：设 $n$ 为点数。

    - Step 1：先花 $O(n\log n)$ 对所有点建索引（预处理），之后一次范围查询 $O(\log n)$。
    - Step 2：$O(\log n+l)$，$l$ 是 S 的大小（对“以每个点为球心、半径 ε 的所有球”建索引，做一次点查询 (point query)，看 $p'$ 落在哪些球里）。
    - Step 3：$O(l)$。
    - Step 4：对每个簇，在其所有点的 ε-球上建一个索引；$m$ 是最大簇的点数，建一个索引 $O(m\log m)$，$k$ 个簇共 $O(km\log m)$。然后对每个点 $p$（属于簇 C1）和每个不含 $p$ 的簇 C2 的索引做点查询，结果非空就（概念上）合并 C1 和 C2。
    - Step 5：$O(1)$。
    - 最后从头重建合并后各簇的索引，$O(km\log m)$。实际中 $k$、$m$ 通常远小于 $n$。

    总复杂度 $O(\log n+l+km\log m)$。

    （补充：这里的“索引”指 R-tree 一类的空间索引，能在对数时间内回答“哪些点在某个范围内”或“某个点落在哪些球内”。）

    **考场标准答法（English）**

    *(b) No. $d_{13}+d_{35}=5+1=6<7=d_{15}$, which violates the triangle inequality. Since the Euclidean distance in any d-dimensional space is a metric and must satisfy the triangle inequality, no such d-dimensional space exists for any d.*

    *(g) With ε = 10 and MinPts = 3: N(1)={1,3,5,7}, N(2)=N(4)=N(6)={2,4,6}, N(3)=N(5)={1,3,5}, N(7)={1,7}, N(8)={8}. Core points: 1–6. Merging core points within each other's neighborhoods gives {1,3,5} and {2,4,6}. Point 7 is a border point (its neighborhood contains core point 1) and joins {1,3,5}; point 8 is noise. Result: {1,3,5,7} and {2,4,6}.*

    *(h) O(nα) + O(n) + O(n⁴) + O(n²) = O(n⁴) without any index.*

    *(i) Hierarchical clustering produces a dendrogram (clusters at all levels) and is based on the closest distances; density-based clustering produces a flat clustering at a single level, is based on ε-neighborhoods, and can leave noise points outside all clusters.*

!!! warning "易错点"
    - ε-邻域**包括点自己**，所以 $\lvert N(1)\rvert=4$，不是 3。少数一个就可能把核心点判错。
    - (b) 只说“2 维不行”不够，要说明**任何维数都不行**，理由是违反三角不等式，而欧氏距离在任何维数都是度量。
    - (g) 点 7 不是核心点但不是噪声：它的邻域里有核心点 1，所以是边界点。点 8 是噪声，最终输出里不出现。

### Slide 42 · 目录：Centroid Linkage { #s42 }

![L04 Slide 42](../assets/slides/L04/s042.jpg){ .slide loading=lazy }

同一张“Distance”目录页，这次黄圈圈出第四种 **Centroid Linkage**，下一页讲它。

### Slide 43 · Centroid Clustering（质心法） { #s43 }

![L04 Slide 43](../assets/slides/L04/s043.jpg){ .slide loading=lazy }

**这一页在说什么**

- 定义：两簇距离 = 两簇**均值向量 (mean vector，也叫质心 centroid)** 之间的距离。
- 公式：$d_{AB}=d_{ab}$，其中 a 是簇 A 的均值向量，b 是簇 B 的均值向量。
- 示意图：两个绿色椭圆分别是 Cluster A、Cluster B，里面各有一个小黄点 a、b（各自的质心），一条双向箭头连接 a 和 b —— 这条箭头的长度就是两簇距离。注意它**不看**簇里的具体点，只看“中心”。

!!! note "前置知识：均值向量与欧氏距离"
    - 每个数据点是一个向量，例如二维点 $\mathbf{x}=(x_1,x_2)$。
    - 一组点 $\mathbf{x}^{(1)},\dots,\mathbf{x}^{(n)}$ 的**均值向量（质心）**是逐个坐标求平均：

        $$
        \mathbf{a}=\frac{1}{n}\sum_{k=1}^{n}\mathbf{x}^{(k)}
        $$

        例：(0,0) 与 (2,0) 的质心 = ((0+2)/2, (0+0)/2) = (1, 0)。
    - 两点 $\mathbf{p}=(p_1,p_2)$、$\mathbf{q}=(q_1,q_2)$ 的**欧氏距离 (Euclidean distance)**：

        $$
        \lVert\mathbf{p}-\mathbf{q}\rVert=\sqrt{(p_1-q_1)^2+(p_2-q_2)^2}
        $$

        高维时就是对每一维的差的平方求和再开方。

!!! example "手算演示（补充）：同一对簇在四种 linkage 下的距离"
    设 A = {p1=(0,0), p2=(2,0)}，B = {p3=(4,3), p4=(6,3)}。先算 4 个跨簇点对：

    | 点对 | 计算 | 距离 |
    |---|---|---|
    | p1–p3 | $\sqrt{4^2+3^2}=\sqrt{25}$ | 5.000 |
    | p1–p4 | $\sqrt{6^2+3^2}=\sqrt{45}$ | 6.708 |
    | p2–p3 | $\sqrt{2^2+3^2}=\sqrt{13}$ | 3.606 |
    | p2–p4 | $\sqrt{4^2+3^2}=\sqrt{25}$ | 5.000 |

    - Single = 最小 = 3.606
    - Complete = 最大 = 6.708
    - Group average = (5 + 6.708 + 3.606 + 5)/4 = 20.314/4 ≈ 5.078
    - Centroid：a = (1, 0)，b = ((4+6)/2, (3+3)/2) = (5, 3)，$d_{ab}=\sqrt{4^2+3^2}=5.000$

    补充结论：在欧氏距离下，centroid 距离 ≤ group average 距离（由三角不等式可证），本例 5.000 ≤ 5.078。

**合并后质心怎么更新**：新簇的质心就是新簇所有点的平均，等价于两个旧质心按**簇大小加权平均**：

$$
\mathbf{c}_{A\cup B}=\frac{\lvert A\rvert\,\mathbf{a}+\lvert B\rvert\,\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}
$$

例：A 有 2 个点、质心 (1,0)，B 有 2 个点、质心 (5,3)，合并后质心 = (2·(1,0)+2·(5,3))/4 = (3, 1.5)，与直接对 4 个点求平均 ((0+2+4+6)/4, (0+0+3+3)/4) = (3, 1.5) 一致 ✓。

!!! warning "易错点"
    - Centroid linkage 需要**点的坐标**（要能求平均）。像 [Slide 24](#s24) 那样只给距离矩阵时，一般无法直接用 centroid / median linkage；考试里用这两种 linkage 时都会给坐标（如 2020 Final Q3、EX03 Q1）。
    - **补充：树状图可能“倒挂”(inversion)**。例：三点 (0,0)、(2,0)、(1,1.8)，两两距离 2.0、2.059、2.059，先在 2.0 合并前两点，质心 (1,0)；它到 (1,1.8) 的距离只有 1.8 < 2.0，于是第二次合并高度反而更低。centroid 和 median linkage 都可能出现这种情况；single / complete / group average 不会。遇到时照实际算出的数值标在树状图上即可。

!!! tip "考点"
    英文定义：*"Centroid linkage defines the distance between two clusters as the distance between their mean vectors (centroids): $d_{AB}=d_{ab}$, where a and b are the mean vectors of clusters A and B."* 往年作业出过 *"use the agglomerative approach to group these points with centroid linkage"*。


### ✍️ 练习 · 历年作业 HW1 Q10 · 欧氏距离矩阵、质心法凝聚式聚类与新点的更新 { #PHW1-Q10 }

<span class="src src-hwpast">历年作业 HW1 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 20](#s20)、[Slide 21](#s21)、[Slides 24–30](#s24)、[Slide 43](#s43)

!!! question "题目（原文）"
    (a) Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(20, 15), x<sub>2</sub>: (8, 15), x<sub>3</sub>: (20, 17), x<sub>4</sub>: (8, 19), x<sub>5</sub>: (23, 18), x<sub>6</sub>: (6, 12), x<sub>7</sub>: (15, 6), x<sub>8</sub>: (15, 35)

    (i) Assume that we adopt the Euclidean distance metric as the distance between any two points. Please write a matrix where its entries correspond to the pairwise distances between any two points.

    (ii) Please use the agglomerative approach to group these points with centroid linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

    (b) According to (a), we have eight data points. Suppose that we have one more data point. Totally, we have nine data points. Is it possible for you to design an algorithm so that the dendrogram obtained in (a) could be updated efficiently? If yes, please give a step-by-step algorithm. Otherwise, please elaborate in detail.

??? success "分步解析与答案"
    **思路**：(i) 逐对算欧氏距离 $\sqrt{(\Delta x)^2+(\Delta y)^2}$。(ii) centroid linkage（[Slide 43](#s43)）：两簇距离 = 两簇**均值向量（质心）**之间的欧氏距离。每次合并后，用新簇**所有成员**的平均算出新质心，再重算它到其他簇质心的距离；其他条目照抄。(b) 看新点会不会改变最早的合并。

    **(a)(i)** 先算平方距离（例如 $d_{14}^2=(20-8)^2+(15-19)^2=144+16=160$），再开根号：

    平方距离：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | | |
    | 2 | 144 | 0 | | | | | | |
    | 3 | 4 | 148 | 0 | | | | | |
    | 4 | 160 | 16 | 148 | 0 | | | | |
    | 5 | 18 | 234 | 10 | 226 | 0 | | | |
    | 6 | 205 | 13 | 221 | 53 | 325 | 0 | | |
    | 7 | 106 | 130 | 146 | 218 | 208 | 117 | 0 | |
    | 8 | 425 | 449 | 349 | 305 | 353 | 610 | 841 | 0 |

    官方答案（开根号后的欧氏距离）：

    | | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | | |
    | 2 | 12 | 0 | | | | | | |
    | 3 | 2 | 12.17 | 0 | | | | | |
    | 4 | 12.65 | 4 | 12.17 | 0 | | | | |
    | 5 | 4.24 | 15.3 | 3.16 | 15.03 | 0 | | | |
    | 6 | 14.32 | 3.61 | 14.87 | 7.28 | 18.03 | 0 | | |
    | 7 | 10.3 | 11.4 | 12.08 | 14.76 | 14.42 | 10.82 | 0 | |
    | 8 | 20.62 | 21.19 | 18.68 | 17.46 | 18.79 | 24.7 | 29 | 0 |

    **(a)(ii)** 开始时每个点自成一簇，质心就是点本身。

    **Step 1**：最小值 $d_{13}=2$ → 合并 {1} 和 {3}，高度 **2**。新质心 $\left(\frac{20+20}{2},\frac{15+17}{2}\right)=(20,16)$。重算：

    - 到 2 (8,15)：$\sqrt{12^2+1^2}=\sqrt{145}=12.04$；到 4 (8,19)：$\sqrt{12^2+3^2}=\sqrt{153}=12.37$
    - 到 5 (23,18)：$\sqrt{3^2+2^2}=\sqrt{13}=3.61$；到 6 (6,12)：$\sqrt{14^2+4^2}=\sqrt{212}=14.56$
    - 到 7 (15,6)：$\sqrt{5^2+10^2}=\sqrt{125}=11.18$；到 8 (15,35)：$\sqrt{5^2+19^2}=\sqrt{386}=19.65$

    | | (1,3) | 2 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | (1,3) | 0 | | | | | | |
    | 2 | 12.04 | 0 | | | | | |
    | 4 | 12.37 | 4 | 0 | | | | |
    | 5 | **3.61** | 15.3 | 15.03 | 0 | | | |
    | 6 | 14.56 | 3.61 | 7.28 | 18.03 | 0 | | |
    | 7 | 11.18 | 11.4 | 14.76 | 14.42 | 10.82 | 0 | |
    | 8 | 19.65 | 21.19 | 17.46 | 18.79 | 24.7 | 29 | 0 |

    **Step 2**：最小值是 3.61。注意 $D((1,3),5)$ 和 $d_{26}$ 都等于 $\sqrt{13}\approx3.61$，是平局；官方先合并 (1,3) 和 5，高度 **3.61**（另一对在下一步合并，最终树状图一样）。新质心 $\left(\frac{20+20+23}{3},\frac{15+17+18}{3}\right)=\left(21,\frac{50}{3}\right)\approx(21,16.67)$。重算：

    - 到 2：$\sqrt{13^2+(5/3)^2}=\sqrt{171.78}=13.11$；到 4：$\sqrt{13^2+(7/3)^2}=\sqrt{174.44}=13.21$
    - 到 6：$\sqrt{15^2+(14/3)^2}=\sqrt{246.78}=15.71$；到 7：$\sqrt{6^2+(32/3)^2}=\sqrt{149.78}=12.24$
    - 到 8：$\sqrt{6^2+(55/3)^2}=\sqrt{372.11}=19.29$

    | | (1,3,5) | 2 | 4 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|
    | (1,3,5) | 0 | | | | | |
    | 2 | 13.11 | 0 | | | | |
    | 4 | 13.21 | 4 | 0 | | | |
    | 6 | 15.71 | **3.61** | 7.28 | 0 | | |
    | 7 | 12.24 | 11.4 | 14.76 | 10.82 | 0 | |
    | 8 | 19.29 | 21.19 | 17.46 | 24.7 | 29 | 0 |

    **Step 3**：最小值 $d_{26}=3.61$ → 合并 {2} 和 {6}，高度 **3.61**。新质心 $\left(\frac{8+6}{2},\frac{15+12}{2}\right)=(7,13.5)$。重算：

    - 到 (1,3,5)：$\sqrt{14^2+(19/6)^2}=\sqrt{206.03}=14.35$；到 4：$\sqrt{1^2+5.5^2}=\sqrt{31.25}=5.59$
    - 到 7：$\sqrt{8^2+7.5^2}=\sqrt{120.25}=10.97$；到 8：$\sqrt{8^2+21.5^2}=\sqrt{526.25}=22.94$

    | | (1,3,5) | (2,6) | 4 | 7 | 8 |
    |---|---|---|---|---|---|
    | (1,3,5) | 0 | | | | |
    | (2,6) | 14.35 | 0 | | | |
    | 4 | 13.21 | **5.59** | 0 | | |
    | 7 | 12.24 | 10.97 | 14.76 | 0 | |
    | 8 | 19.29 | 22.94 | 17.46 | 29 | 0 |

    **Step 4**：最小值 5.59 → 合并 (2,6) 和 4，高度 **5.59**。新质心 $\left(\frac{8+8+6}{3},\frac{15+19+12}{3}\right)=\left(\frac{22}{3},\frac{46}{3}\right)\approx(7.33,15.33)$。重算：

    - 到 (1,3,5)：$\sqrt{(41/3)^2+(4/3)^2}=\sqrt{188.56}=13.73$
    - 到 7：$\sqrt{(23/3)^2+(28/3)^2}=\sqrt{145.89}=12.08$；到 8：$\sqrt{(23/3)^2+(59/3)^2}=\sqrt{445.56}=21.11$

    | | (1,3,5) | (2,4,6) | 7 | 8 |
    |---|---|---|---|---|
    | (1,3,5) | 0 | | | |
    | (2,4,6) | 13.73 | 0 | | |
    | 7 | 12.24 | **12.08** | 0 | |
    | 8 | 19.29 | 21.11 | 29 | 0 |

    **Step 5**：最小值 12.08（比 12.24 小）→ 合并 (2,4,6) 和 7，高度 **12.08**。新质心 $\left(\frac{8+8+6+15}{4},\frac{15+19+12+6}{4}\right)=(9.25,13)$。重算：

    - 到 (1,3,5)：$\sqrt{11.75^2+(11/3)^2}=\sqrt{151.51}=12.31$；到 8：$\sqrt{5.75^2+22^2}=\sqrt{517.06}=22.74$

    | | (1,3,5) | (2,4,6,7) | 8 |
    |---|---|---|---|
    | (1,3,5) | 0 | | |
    | (2,4,6,7) | **12.31** | 0 | |
    | 8 | 19.29 | 22.74 | 0 |

    **Step 6**：最小值 12.31 → 合并 (1,3,5) 和 (2,4,6,7)，高度 **12.31**。7 个点的质心 $\left(\frac{100}{7},\frac{102}{7}\right)\approx(14.29,14.57)$，到 8 的距离 $\sqrt{0.71^2+20.43^2}=\sqrt{417.84}=20.44$。

    | | (1,2,3,4,5,6,7) | 8 |
    |---|---|---|
    | (1,2,3,4,5,6,7) | 0 | |
    | 8 | **20.44** | 0 |

    **Step 7**：合并，高度 **20.44**。

    **官方每一步写出的各簇均值**：{1,3}: (20, 16)；{1,3,5}: (21, 16.67)；{2,6}: (7, 13.5)；{2,4,6}: (7.33, 15.33)；{2,4,6,7}: (9.25, 13)；{1,…,7}: (14.29, 14.57)。

    **树状图**（官方叶子从上到下为 1, 3, 5, 2, 6, 4, 7, 8；横轴刻度依次为 20.44、12.31、12.08、5.59、3.61、2、0，未按比例）：

    ```text
                                          ┌─────────── 1
                                   ┌──────┤
              ┌────────────────────┤      └─────────── 3
              │                    │
              │                    └────────────────── 5
              │
       ┌──────┤                    ┌────────────────── 2
       │      │             ┌──────┤
       │      │      ┌──────┤      └────────────────── 6
       │      │      │      │
    ───┤      └──────┤      └───────────────────────── 4
       │             │
       │             └──────────────────────────────── 7
       │
       └────────────────────────────────────────────── 8
       ┴──────┴──────┴──────┴──────┴──────┴───────────┴
     20.44  12.31  12.08  5.59   3.61     2           0   (distance)
    ```

    合并高度 2、3.61、3.61、5.59、12.08、12.31、20.44 是单调递增的，所以这里没有出现 [Slide 43](#s43) 提到的“倒挂” (inversion)。

    **(b) 官方答案：No.**

    *In the worst case, there is a need to execute the whole algorithm from scratch. Consider the case when the new data point is involved in the "closest" pair with another point (out of the 8 data points). If this is the case, all steps computed in (a) have to be re-computed.*

    **讲解**：凝聚式聚类的每一步都依赖前面的结果。如果新来的第 9 个点离某个旧点比 2 还近（例如落在 (20, 15.5)），第一次合并就变了：不再是 {1,3} 先合并，而是新点和 1（或 3）先合并。第一步一变，之后的质心、距离矩阵、合并顺序全都可能变，只能从头重算。所以最坏情况下无法高效更新。

    **考场标准答法（English）**

    *(a)(ii) With centroid linkage, the distance between two clusters is the Euclidean distance between their mean vectors, and after each merge the new centroid is the mean of all points in the merged cluster. Merges: {1}+{3} at 2; {1,3}+{5} at 3.61; {2}+{6} at 3.61; {2,6}+{4} at 5.59; {2,4,6}+{7} at 12.08; {1,3,5}+{2,4,6,7} at 12.31; {1,…,7}+{8} at 20.44 (dendrogram above).*

    *(b) No. In the worst case the whole algorithm must be executed again from scratch: if the new point forms the closest pair with one of the 8 points, the first merge changes, and then all later centroids, distances and merges in (a) have to be recomputed.*

!!! warning "易错点"
    - **质心要用所有成员重新算**：{1,3,5} 的质心是三点平均 $(21,16.67)$，不是 (1,3) 的质心 $(20,16)$ 和 5 $(23,18)$ 的中点 $(21.5,17)$。取中点是 median linkage（[Slide 45](#s45)）的做法。
    - **不能从旧矩阵取 min / 平均**：centroid linkage 每次都要用新质心的坐标重新算距离；取旧条目的最小值是 single linkage，取平均是 group average。
    - **平局**：Step 2 有两个 3.61。写清楚先合并哪一对、高度都是 3.61 即可。

### Slide 44 · 目录：Median Linkage { #s44 }

![L04 Slide 44](../assets/slides/L04/s044.jpg){ .slide loading=lazy }

“Distance”目录页第三次出现，黄圈圈出最后一种 **Median Linkage**，下一页讲它。至此五种 linkage 全部列完。

### Slide 45 · Median Clustering（中点法） { #s45 }

![L04 Slide 45](../assets/slides/L04/s045.jpg){ .slide loading=lazy }

**这一页在说什么**

1. **Centroid 法的缺点**：当一个大簇和一个小簇合并时，合并后的质心会非常靠近大簇的质心——也就是说，小簇的“特征”被淹没 (lost) 了。
2. **Median 法的改进**：两簇合并后，**直接取两个原簇中心的中点 (mid-point)** 作为新簇的中心，不管两簇各有多少个点：

    $$
    \mathbf{m}_{A\cup B}=\frac{\mathbf{a}+\mathbf{b}}{2}
    $$

3. 示意图：左边小椭圆 Cluster A（中心 a），右边大椭圆 Cluster B（中心 b），a 与 b 之间连线中间的**红点**就是 median 法给出的新中心——它在正中间，而不像 centroid 法那样被拉向大的 B。

簇间距离的算法与 centroid 法相同：**两簇“中心”之间的欧氏距离**；区别只在于合并后新中心怎么定。单个点组成的簇，中心就是它自己。

!!! example "数值体会：大簇 + 小簇"
    小簇 A 只有 1 个点，中心 a = (0, 0)；大簇 B 有 9 个点，中心 b = (10, 0)。

    - Centroid 法：$\mathbf{c}=\frac{1\cdot(0,0)+9\cdot(10,0)}{10}=(9,0)$，几乎贴着 B。
    - Median 法：$\mathbf{m}=\frac{(0,0)+(10,0)}{2}=(5,0)$，A、B 各占一半分量。

!!! example "手算演示（补充）：centroid 与 median 结果不同的例子"
    一维上 4 个点：p1 = 0，p2 = 1，p3 = 3，p4 = 9。两两距离：$d_{12}=1$，$d_{13}=3$，$d_{14}=9$，$d_{23}=2$，$d_{24}=8$，$d_{34}=6$。

    **第 1 步**：最小 $d_{12}=1$ → 合并 {p1, p2}，高度 1。两个单点合并时 centroid 与 median 一样：新中心 = (0+1)/2 = 0.5。

    **第 2 步**：中心 0.5 到 p3 的距离 = 2.5，到 p4 = 8.5；$d_{34}=6$。最小 2.5 → 合并 {p1, p2, p3}，高度 2.5。新中心：

    - Centroid：(0+1+3)/3 = 4/3 ≈ 1.33（等价于 (2×0.5 + 1×3)/3）
    - Median：(0.5 + 3)/2 = 1.75

    **第 3 步**：与 p4 = 9 合并，高度：centroid = 9 − 1.33 ≈ 7.67；median = 9 − 1.75 = 7.25。

    | linkage | 合并高度 |
    |---|---|
    | Centroid | 1、2.5、7.67 |
    | Median | 1、2.5、7.25 |

    区别出现在“2 点簇 + 1 点簇”合并之后：median 让单点 p3 与 2 点簇占同等分量，所以新中心更靠近 p3。

**官方解答的写法**（EX03 Q1 参考解答，median linkage）：x1 (1,2) 与 x2 (2,2) 先合并，写出新中心 (x1 x2): (1.5, 2)，再用它和 x3 (5,2) 算欧氏距离 $\sqrt{(1.5-5)^2+(2-2)^2}=3.5$ 填进新矩阵。即：**每次合并后写出新中心坐标 → 重算该中心到其它所有中心的欧氏距离 → 再找最小值**。

!!! warning "易错点"
    - 名字叫 “median”，但**不是**统计学里“把数排序取中间那个”的中位数，而是两个旧中心的**中点**。
    - 新中心用的是两个**旧簇中心**的中点，不是两簇所有点的平均（那是 centroid）。
    - 两个单点合并时 median 与 centroid 结果相同，差别只在大小不同的两簇合并时出现。

!!! tip "考点"
    - 2020 Final Q3（A、B 两个版本）：给 8 个二维点，*"use the agglomerative approach to find the dendrogram by using the median linkage ... write down the distances (in the x-axis) in the dendrogram ... show each step"*；EX03 Q1 也是 median linkage。答题时每步写：当前各簇中心坐标、距离矩阵、选中的最小值、新中心坐标。
    - 英文要点：*"Disadvantage of centroid clustering: when a large cluster is merged with a small one, the centroid of the combined cluster is close to the large one, so the characteristic properties of the small one are lost. Median clustering instead uses the mid-point of the two original cluster centres as the centre of the newly combined group."*


!!! quote "2026 课上老师补充（23 Sept）"
    **Median linkage：“minority matters”（少数派也重要）**

    老师用蓝字写下标题 **“minority matters”**。图中一个小簇 $C_1$（点很少）和一个大簇 $C_2$（点很多）被一个大轮廓 $C_3$（合并后的簇）一起圈住。两个簇的中心用红点标出；原来写的 “mean $m_1$”“mean $m_2$” 被划掉，改成 “center”。一条绿线连接两个中心，线上标了三个位置：

    ```text
      C1 (few points)                              C2 (many points)
      c1 ●──────── a ──────── b ──────────── c ──── ● c2
                              ↑                 ↑
              "center" = mid-point bet. c1 and c2     close to c2
    ```

    - **a**：靠近 $C_1$；
    - **b**：正中间，红字 “center”，绿字 “mid-point bet. $c_1$ and $c_2$”（原来写的 $m_1$、$m_2$ 被划掉换成 $c_1$、$c_2$）；
    - **c**：在 $C_2$ 里面，靠近 $C_2$ 的中心。

    **讲解**

    - 用 median linkage 合并后，$C_3$ 的中心取 **b**，即两个旧中心的中点，**不管两个簇各有多少点**。小簇（少数派）和大簇有同样的发言权，这就是 “minority matters”。
    - 如果用 centroid linkage，新中心是全部点的平均，大簇点多、占的权重大，中心会被拉到靠近 $C_2$ 的位置（大约在 c）。小簇的特征就被“淹没”了，这正是 [Slide 45](#s45) 说的 centroid 法的缺点。（c 代表真实均值这一点是从图意推断的。）

!!! quote "2026 课上老师补充（23 Sept）"
    **几种 linkage 的图示；median 法的“中心”不等于均值**

    - 第 2 页上：两个簇之间画两条线，一条连**最近**的一对点（single linkage），一条连**最远**的一对点（complete linkage）。
    - 第 2 页中：两个簇的**均值**（红点）用绿线相连，下面一个绿色双向箭头 → centroid linkage = 两个均值之间的距离。
    - 第 2 页下到第 3 页：用红点画出凝聚过程中每个簇的中心。开始时每个簇只有一个点，中心就是点本身。第 3 页左中：一个 2 点簇（中心在两点正中）和一个单点簇合并，新中心是两个旧中心的**中点**（绿色）。第 3 页左下：得到的 3 点簇，红色中心旁标注 **“center (≠ mean)”**。右边是其他还没合并的单点簇。

    **讲解（用数字看“中心 ≠ 均值”）**：设 $p=(0,0)$、$q=(2,0)$ 先合并，中心 $(1,0)$；再和 $r=(1,3)$ 合并。

    - median 中心：$\frac{(1,0)+(1,3)}{2}=(1,1.5)$，相当于 $\frac14p+\frac14q+\frac12r$，新来的 $r$ 一个点就占了一半权重；
    - 真正的均值：$\frac{(0,0)+(2,0)+(1,3)}{3}=(1,1)$。

    两者不同。所以用 median linkage 做题时，每一步都要把**当前各簇的中心坐标**写出来（下面 2026 课堂练习的官方解答就是这样写的），不能用“簇内所有点的平均”去算。

### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q1：median linkage 凝聚式聚类 { #EX26-23Sept-1 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 20](#s20)、[Slide 21](#s21)、[Slides 24–30](#s24)、[Slide 43](#s43)、[Slide 45](#s45)

历年同题：历年课堂练习 EX03 Q1（同样的 4 个点、同样的问法、同样的答案）。

!!! question "题目（原文）"
    COMP5331 Knowledge Discovery in Databases (Fall Semester 2026) / Exercise 3 / Clustering

    **Q1 Agglomerative Approach**

    There are four two-dimensional points:

    x1 (1, 2),
    x2 (2, 2),
    x3 (5, 2),
    x4 (6, 1).

    (a) Assume that we adopt the Euclidean distance metric as the distance between any two points. Please write a matrix where its entries correspond to the pairwise distances between any two points.

    (b) Please use the agglomerative approach to group these points with distance median linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

??? success "分步解析与答案"
    **思路**：(a) 逐对算欧氏距离。(b) median linkage（[Slide 45](#s45)）：簇间距离 = 两个簇**中心**之间的欧氏距离；单点簇的中心就是它自己；两个簇合并后，新中心 = **两个旧中心的中点**。每一步写出：当前各簇中心 → 距离矩阵 → 圈出最小值 → 合并。

    **(a)** 逐对计算：

    - $d_{12}=\sqrt{(1-2)^2+(2-2)^2}=\sqrt1=1$（老师把这一项圈出来写了算式）
    - $d_{13}=\sqrt{(1-5)^2+0^2}=4$，$d_{14}=\sqrt{(1-6)^2+(2-1)^2}=\sqrt{26}=5.10$
    - $d_{23}=\sqrt{(2-5)^2+0^2}=3$，$d_{24}=\sqrt{(2-6)^2+(2-1)^2}=\sqrt{17}=4.12$
    - $d_{34}=\sqrt{(5-6)^2+(2-1)^2}=\sqrt2=1.41$

    官方答案：

    | | $x_1$ | $x_2$ | $x_3$ | $x_4$ |
    |---|---|---|---|---|
    | $x_1$ | 0 | | | |
    | $x_2$ | **1** | 0 | | |
    | $x_3$ | 4 | 3 | 0 | |
    | $x_4$ | 5.10 | 4.12 | 1.41 | 0 |

    **(b) Step 1**：中心 (center)：$(x_1)$: (1, 2)；$(x_2)$: (2, 2)；$(x_3)$: (5, 2)；$(x_4)$: (6, 1)。矩阵同 (a)，最小值是 $d_{12}=1$ → 合并 $x_1,x_2$，高度 **1**。

    **Step 2**：新中心 = 两个旧中心的中点 $\left(\frac{1+2}{2},\frac{2+2}{2}\right)=(1.5,2)$。重算它到其他中心的距离：

    - 到 $x_3$：$\sqrt{(1.5-5)^2+(2-2)^2}=3.5$（老师写出了这个算式）
    - 到 $x_4$：$\sqrt{(1.5-6)^2+(2-1)^2}=\sqrt{21.25}=4.61$
    - $d(x_3,x_4)=1.41$ 照抄

    | | $(x_1x_2)$ | $x_3$ | $x_4$ |
    |---|---|---|---|
    | $(x_1x_2)$ | 0 | | |
    | $x_3$ | 3.5 | 0 | |
    | $x_4$ | 4.61 | **1.41** | 0 |

    中心：$(x_1x_2)$: (1.5, 2)；$(x_3)$: (5, 2)；$(x_4)$: (6, 1)。最小值 1.41 → 合并 $x_3,x_4$，高度 **1.41**。

    **Step 3**：新中心 $\left(\frac{5+6}{2},\frac{2+1}{2}\right)=(5.5,1.5)$。两簇距离 $\sqrt{(1.5-5.5)^2+(2-1.5)^2}=\sqrt{16.25}=4.03$。

    | | $(x_1x_2)$ | $(x_3x_4)$ |
    |---|---|---|
    | $(x_1x_2)$ | 0 | |
    | $(x_3x_4)$ | **4.03** | 0 |

    中心：$(x_1x_2)$: (1.5, 2)；$(x_3x_4)$: (5.5, 1.5)。合并，高度 **4.03**。

    **树状图**（官方：横向，叶子在右，从上到下 $x_4,x_3,x_2,x_1$；横轴刻度 4、3、2、1、0 从左到右，蓝字标出 4.03 和 1.41）：

    ```text
               ┌───────────────────── x4
       ┌───────┤
       │       └───────────────────── x3
    ───┤
       │               ┌───────────── x2
       └───────────────┤
                       └───────────── x1
       ┴───────┴───────┴─────────────┴
     4.03    1.41      1             0   (distance)
    ```

    - $x_1,x_2$ 在 1 合并；
    - $x_3,x_4$ 在 1.41 合并；
    - $\{x_1,x_2\}$ 与 $\{x_3,x_4\}$ 在 4.03 合并。

    **补充说明**：本题每次合并都是“两个单点”或“两个 2 点簇”，大小相同，所以 median 中心和 centroid 质心恰好一样，结果也一样。两者的差别只在大小不同的簇合并时才出现（见上面两条老师补充）。8 个点的 median linkage 大题见 [Final 2020 Q3](../papers/final-2020.md#q3)。

    **考场标准答法（English）**

    *(a) Euclidean distances: $d_{12}=1$, $d_{13}=4$, $d_{14}=\sqrt{26}=5.10$, $d_{23}=3$, $d_{24}=\sqrt{17}=4.12$, $d_{34}=\sqrt2=1.41$.*

    *(b) With median linkage, the distance between two clusters is the distance between their centres, and after two clusters are combined, the mid-point of the two original centres is used as the centre of the new cluster. Step 1: merge $x_1,x_2$ at distance 1, new centre (1.5, 2). Step 2: distances to $x_3$ and $x_4$ are 3.5 and 4.61, and $d_{34}=1.41$ is the minimum, so merge $x_3,x_4$ at 1.41, new centre (5.5, 1.5). Step 3: merge the two clusters at distance $\sqrt{16.25}=4.03$. Dendrogram heights: 1, 1.41, 4.03.*

!!! warning "易错点"
    - 每一步都写出**当前各簇的中心坐标**，再算距离。2026 官方解答每一步都写了 “center: …”，这是得分点。
    - 树状图要把合并高度 1、1.41、4.03 标在横轴上（“specify the distance metric in the dendrogram”）。
    - 新中心是**两个旧中心的中点**，不是所有点的平均；本题恰好两者相同，遇到大小不同的簇合并时要特别小心。

## 分裂式层次聚类 (Divisive Methods) { #sec-2-divisive }

### Slide 46 · 目录：Divisive methods { #s46 }

![L04 Slide 46](../assets/slides/L04/s046.jpg){ .slide loading=lazy }

回到本章总目录（同 [Slide 5](#s5)）：K-means 三种（original / sequential / forgetful sequential）都讲完了；Hierarchical Clustering 下的 Agglomerative methods（五种 linkage）也讲完了。这次黄圈圈出 **Divisive methods（分裂法）**，它又分 polythetic approach 和 monothetic approach 两种，接下来依次讲。

### Slide 47 · Divisive Methods（分裂法） { #s47 }

![L04 Slide 47](../assets/slides/L04/s047.jpg){ .slide loading=lazy }

**这一页在说什么**

- 分裂法一开始假设**所有数据属于同一个簇**。
- 然后用某种**距离准则**把这个簇一分为二，再对分出来的簇继续细分，直到满足某个**停止条件 (stopping criterion)**（例如每簇只剩一个点、或分不动了）。
- 两种做法：
    - **Polythetic（多元 / 多属性）**：根据**所有属性**的取值来分（实际上就是根据由所有属性算出来的距离矩阵来分）。黄圈圈的是它，接下来先讲。
    - **Monothetic（单元 / 单属性）**：根据**某一个指定属性**“有 / 没有”来分（例如属性值为 1 的一组、为 0 的一组）。

**Agglomerative vs Divisive 对比**

| | Agglomerative（凝聚） | Divisive（分裂） |
|---|---|---|
| 方向 | 自底向上 (bottom-up) | 自顶向下 (top-down) |
| 起点 | 每个点各自一簇 | 所有点在一个簇 |
| 每一步 | 合并最近的两簇 | 把一个簇分成两簇 |
| 本章方法 | 5 种 linkage | polythetic、monothetic |

!!! info "为什么分裂法需要“启发式”？（补充）"
    把 n 个对象分成两个非空组共有 $2^{n-1}-1$ 种分法（n = 7 时就有 63 种，n = 30 时超过 5 亿种），不可能逐一比较。所以 polythetic 方法用“一次挪一个点”的贪心策略，monothetic 方法用“挑一个属性来切”的策略，都避免了穷举。

!!! tip "考点"
    英文定义：*"In a divisive algorithm, we start with the assumption that all the data is part of one cluster. We then use a distance criterion to divide the cluster in two, and then subdivide the clusters until a stopping criterion is achieved. Polythetic: divide the data based on the values of all attributes. Monothetic: divide the data on the basis of the possession of a single specified attribute."*

### Slide 48 · Polythetic Approach 使用的距离 { #s48 }

![L04 Slide 48](../assets/slides/L04/s048.jpg){ .slide loading=lazy }

这一页说明：polythetic 方法也需要一种“点到一组点”的距离，可以是前面学过的五种 linkage 中的任意一种。黄圈圈出 **Group Average Linkage** —— 接下来的例子用的就是组平均：$D(i,A)$ = 对象 i 到组 A 中所有对象的**平均**距离（即 [Slide 41](#s41) 的 group average，只是其中一簇只有 i 一个点）。

## Polythetic 方法逐步手算 { #sec-2-polythetic }

先把课件第 49–60 页演示的算法整理成步骤（这个方法也常被称为 splinter group / DIANA 式分裂，名称是补充）：

```text
输入：n 个对象的距离矩阵（初始全部在一个组里）
1. A ← 空集，B ← 全部对象
2. 对每个对象 i，计算 D(i,*) = i 到其余 n-1 个对象的平均距离
   把 D(i,*) 最大的对象从 B 移到 A            （第一个“叛逃者”splinter）
3. 重复：
     对 B 中每个对象 i：
        D(i,A) = i 到 A 中所有对象的平均距离
        D(i,B) = i 到 B 中【其他】对象的平均距离（不含 i 自己）
        Δi     = D(i,B) - D(i,A)
     若最大的 Δi > 0：把该对象从 B 移到 A，回到 3
     否则（所有 Δi ≤ 0）：停止，得到一次二分 (A, B)
4. 对 A 和 B 分别递归执行上述过程
```

$\Delta_i>0$ 的含义：i 到 A 的平均距离比到自己组 B 的平均距离还小 —— “身在 B，心在 A”，应该挪过去。

### Slide 49 · 第 0 步：找出最“不合群”的对象 { #s49 }

![L04 Slide 49](../assets/slides/L04/s049.jpg){ .slide loading=lazy }

**这一页在说什么**

左边是 7 个对象的距离矩阵（下三角）：

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| **1** | 0 | | | | | | |
| **2** | 10 | 0 | | | | | |
| **3** | 7 | 7 | 0 | | | | |
| **4** | 30 | 23 | 21 | 0 | | | |
| **5** | 29 | 25 | 22 | 7 | 0 | | |
| **6** | 38 | 34 | 31 | 10 | 11 | 0 | |
| **7** | 42 | 36 | 36 | 13 | 17 | 9 | 0 |

右边 7 个绿框是每个对象到**其余 6 个对象**的平均距离 $D(i,*)$，黄圈圈出最大的 $D(1,*)=26.0$；下方黄框 A = {1}，B = {2, 3, 4, 5, 6, 7}。

**逐个手算 $D(i,*)$**（读下三角时，对象 i 的距离 = 第 i 行左边的数 + 第 i 列下面的数）：

| i | 到其余 6 个对象的距离 | 总和 | $D(i,*)$ = 总和/6 |
|---|---|---|---|
| 1 | 10, 7, 30, 29, 38, 42 | 156 | 26.0 |
| 2 | 10, 7, 23, 25, 34, 36 | 135 | 22.5 |
| 3 | 7, 7, 21, 22, 31, 36 | 124 | 20.67 ≈ 20.7 |
| 4 | 30, 23, 21, 7, 10, 13 | 104 | 17.33 ≈ 17.3 |
| 5 | 29, 25, 22, 7, 11, 17 | 111 | 18.5 |
| 6 | 38, 34, 31, 10, 11, 9 | 133 | 22.17 ≈ 22.2 |
| 7 | 42, 36, 36, 13, 17, 9 | 153 | 25.5 |

课件 7 个数字全部正确。最大值 26.0 属于对象 1 → 对象 1 离大家平均最远、最“不合群”，把它单独拿出来作为新组 A 的种子：**A = {1}，B = {2, 3, 4, 5, 6, 7}**。

!!! warning "易错点"
    - 平均时除以 $n-1=6$（不算自己到自己的 0），不是除以 7。
    - 下三角矩阵里对象 4 的 6 个距离：第 4 行的 30、23、21 加上第 4 列的 7、10、13；只看一行会漏数。

### Slides 50–53 · 第 1 轮：算 Δ，把对象 3 移入 A { #s50 }
<span id="s51"></span><span id="s52"></span><span id="s53"></span>

![L04 Slide 52](../assets/slides/L04/s052.jpg){ .slide loading=lazy }

??? abstract "查看第 50–53 页原图（逐步展示）"
    ![L04 Slide 50](../assets/slides/L04/s050.jpg){ .slide loading=lazy }
    ![L04 Slide 51](../assets/slides/L04/s051.jpg){ .slide loading=lazy }
    ![L04 Slide 52](../assets/slides/L04/s052.jpg){ .slide loading=lazy }
    ![L04 Slide 53](../assets/slides/L04/s053.jpg){ .slide loading=lazy }

**这四页在说什么**（同一轮计算的动画分步）

- **第 50 页**：对 B 中每个对象算 $D(i,A)$。因为 A = {1} 只有一个点，$D(i,A)$ 就是 $d(i,1)$：10、7、30、29、38、42（直接读矩阵第 1 列）。
- **第 51 页**：再加一列 $D(i,B)$ = i 到 B 中**其他 5 个**对象的平均距离：25.0、23.4、14.8、16.4、19.0、22.2。
- **第 52 页**：再加一列 $\Delta_i=D(i,B)-D(i,A)$：15.0、16.4、−15.2、−12.6、−19.0、−19.8。黄圈圈出最大值 $\Delta_3=16.4$；下方 A 变成 {1, 3}，B 中的 3 被红叉划掉。
- **第 53 页**：红叉消失，B 显示为 {2, 4, 5, 6, 7}，本轮结束。

**完整手算表**（B = {2,3,4,5,6,7}，每个 $D(i,B)$ 除以 5）：

| i | $D(i,A)$ | $D(i,B)$ 的计算 | $D(i,B)$ | $\Delta_i$ |
|---|---|---|---|---|
| 2 | 10 | (7+23+25+34+36)/5 = 125/5 | 25.0 | 25.0 − 10 = **15.0** |
| 3 | 7 | (7+21+22+31+36)/5 = 117/5 | 23.4 | 23.4 − 7 = **16.4** |
| 4 | 30 | (23+21+7+10+13)/5 = 74/5 | 14.8 | 14.8 − 30 = −15.2 |
| 5 | 29 | (25+22+7+11+17)/5 = 82/5 | 16.4 | 16.4 − 29 = −12.6 |
| 6 | 38 | (34+31+10+11+9)/5 = 95/5 | 19.0 | 19.0 − 38 = −19.0 |
| 7 | 42 | (36+36+13+17+9)/5 = 111/5 | 22.2 | 22.2 − 42 = −19.8 |

课件所有数字核对无误。最大 $\Delta$ 是 $\Delta_3=16.4>0$ → 把 3 移入 A：**A = {1, 3}，B = {2, 4, 5, 6, 7}**。

!!! info "直观理解"
    对象 3 到 A 中的 1 只有 7，但到 B 里其他人平均 23.4 —— 它明显和 1 更亲近。对象 2 的 Δ 也是正的（15.0），但每轮**只移一个**（Δ 最大的那个），因为移动之后 A、B 的成员变了，大家的 Δ 都要重算（下一轮 2 的 Δ 会变成 21.0）。

!!! warning "易错点"
    - $D(i,B)$ 不包括 i 自己：B 有 6 个成员，所以除以 5，不是 6。
    - 每轮只移动 Δ 最大的**一个**对象，然后全部重算；不要一次把所有 Δ>0 的对象都移过去。

### Slides 54–57 · 第 2 轮：把对象 2 移入 A { #s54 }
<span id="s55"></span><span id="s56"></span><span id="s57"></span>

![L04 Slide 56](../assets/slides/L04/s056.jpg){ .slide loading=lazy }

??? abstract "查看第 54–57 页原图（逐步展示）"
    ![L04 Slide 54](../assets/slides/L04/s054.jpg){ .slide loading=lazy }
    ![L04 Slide 55](../assets/slides/L04/s055.jpg){ .slide loading=lazy }
    ![L04 Slide 56](../assets/slides/L04/s056.jpg){ .slide loading=lazy }
    ![L04 Slide 57](../assets/slides/L04/s057.jpg){ .slide loading=lazy }

**这四页在说什么**

- **第 54 页**：A = {1, 3}，B = {2, 4, 5, 6, 7}。对 B 中每个对象算 $D(i,A)$ = 到 1 和 3 的平均：8.5、25.5、25.5、34.5、39.0。
- **第 55 页**：加上 $D(i,B)$（到 B 中其他 4 个对象的平均）：29.5、13.2、15.0、16.0、18.75。
- **第 56 页**：加上 $\Delta_i$：21.0、−12.3、−10.5、−18.5、−20.25；黄圈圈出 $\Delta_2=21.0$，A 变成 {1, 3, 2}，B 中的 2 被红叉划掉。
- **第 57 页**：B 显示为 {4, 5, 6, 7}，本轮结束。

**完整手算表**

| i | $D(i,A)$，A={1,3} | $D(i,B)$，B 中其余 4 个 | $\Delta_i$ |
|---|---|---|---|
| 2 | (10+7)/2 = 8.5 | (23+25+34+36)/4 = 118/4 = 29.5 | **21.0** |
| 4 | (30+21)/2 = 25.5 | (23+7+10+13)/4 = 53/4 = 13.25 | −12.25 |
| 5 | (29+22)/2 = 25.5 | (25+7+11+17)/4 = 60/4 = 15.0 | −10.5 |
| 6 | (38+31)/2 = 34.5 | (34+10+11+9)/4 = 64/4 = 16.0 | −18.5 |
| 7 | (42+36)/2 = 39.0 | (36+13+17+9)/4 = 75/4 = 18.75 | −20.25 |

最大 $\Delta_2=21.0>0$ → 把 2 移入 A：**A = {1, 3, 2}，B = {4, 5, 6, 7}**。

!!! warning "课件数字的小出入（不影响结论）"
    课件写 $D(4,B)=13.2$、$\Delta_4=-12.3$；精确值是 $53/4=13.25$、$13.25-25.5=-12.25$。课件先把 13.25 舍成 13.2，再用 13.2 − 25.5 得到 −12.3。考试时建议写精确值（或保留到两位小数），并注明舍入。

!!! info "为什么 2 的 Δ 从 15.0 涨到 21.0？"
    上一轮 2 的“好朋友” 3（$d_{23}=7$）还在 B 里，拉低了 $D(2,B)$；现在 3 去了 A，$D(2,A)$ 从 10 降到 8.5，而 $D(2,B)$ 从 25.0 升到 29.5，两边一拉，Δ 变得更大。这说明一个对象的去留会影响其他对象 —— 这正是“每轮只移一个、然后重算”的原因。

### Slides 58–60 · 第 3 轮：所有 Δ 为负，停止 { #s58 }
<span id="s59"></span><span id="s60"></span>

![L04 Slide 60](../assets/slides/L04/s060.jpg){ .slide loading=lazy }

??? abstract "查看第 58–60 页原图（逐步展示）"
    ![L04 Slide 58](../assets/slides/L04/s058.jpg){ .slide loading=lazy }
    ![L04 Slide 59](../assets/slides/L04/s059.jpg){ .slide loading=lazy }
    ![L04 Slide 60](../assets/slides/L04/s060.jpg){ .slide loading=lazy }

**这三页在说什么**

- **第 58 页**：A = {1, 3, 2}，B = {4, 5, 6, 7}。$D(i,A)$ = 到 1、2、3 的平均：24.7、25.3、34.3、38.0。
- **第 59 页**：$D(i,B)$ = 到 B 中其他 3 个的平均：10.0、11.7、10.0、13.0。
- **第 60 页**：$\Delta_i$ = −14.7、−13.6、−24.3、−25.0。对话框：*"All differences are negative. The process would continue on each subgroup separately."* —— 所有 Δ 都是负的，没有人想“跳槽”，本次二分结束；之后对每个子组分别重复同样的过程。

**完整手算表**

| i | $D(i,A)$，A={1,2,3} | $D(i,B)$，B 中其余 3 个 | $\Delta_i$（精确） | 课件 |
|---|---|---|---|---|
| 4 | (30+23+21)/3 = 74/3 ≈ 24.67 | (7+10+13)/3 = 10.0 | −14.67 | −14.7 |
| 5 | (29+25+22)/3 = 76/3 ≈ 25.33 | (7+11+17)/3 = 35/3 ≈ 11.67 | −41/3 ≈ −13.67 | −13.6 |
| 6 | (38+34+31)/3 = 103/3 ≈ 34.33 | (10+11+9)/3 = 10.0 | −24.33 | −24.3 |
| 7 | (42+36+36)/3 = 38.0 | (13+17+9)/3 = 13.0 | −25.0 | −25.0 |

!!! warning "课件的舍入误差"
    $\Delta_5$ 课件写 −13.6，是用舍入后的 11.7 − 25.3 算的；精确值 $35/3-76/3=-41/3\approx-13.67$，四舍五入应为 **−13.7**。不影响“全部为负 → 停止”的结论。

**第一次分裂的结果**：**{1, 2, 3} | {4, 5, 6, 7}**。对照矩阵：组内距离（7、7、10 以及 7、9、10、11、13、17）都小，组间距离（21～42）都大，分得很合理。

!!! example "补充演示：继续在两个子组里分裂（课件只说“would continue”，未演示）"
    **子组 {4, 5, 6, 7}**：
    
    - $D(4,*)=(7+10+13)/3=10.0$，$D(5,*)=(7+11+17)/3\approx11.67$，$D(6,*)=(10+11+9)/3=10.0$，$D(7,*)=(13+17+9)/3=13.0$ → 最大是 7，A = {7}，B = {4, 5, 6}。
    - 第 1 轮：$\Delta_4=(7+10)/2-13=8.5-13=-4.5$；$\Delta_5=(7+11)/2-17=9-17=-8$；$\Delta_6=(10+11)/2-9=10.5-9=1.5>0$ → 6 移入 A，A = {7, 6}，B = {4, 5}。
    - 第 2 轮：$\Delta_4=7-(13+10)/2=7-11.5=-4.5$；$\Delta_5=7-(17+11)/2=7-14=-7$ → 全负，停止。结果 {4, 5} | {6, 7}。

    **子组 {1, 2, 3}**：$D(1,*)=(10+7)/2=8.5$，$D(2,*)=(10+7)/2=8.5$，$D(3,*)=(7+7)/2=7$ → 1 和 2 平手（题目通常会给 tie-breaking 规则；这里假设取编号小的 1）。A = {1}，B = {2, 3}：$\Delta_2=d_{23}-d_{21}=7-10=-3$，$\Delta_3=d_{32}-d_{31}=7-7=0$，没有 Δ > 0 → 停止，得 {1} | {2, 3}。

    最后两元素组 {2,3}、{4,5}、{6,7} 直接分成单点。整棵自顶向下的层次：

    ```text
    {1,2,3,4,5,6,7}
    ├── {1,2,3}
    │   ├── {1}
    │   └── {2,3} → {2}, {3}
    └── {4,5,6,7}
        ├── {4,5} → {4}, {5}
        └── {6,7} → {6}, {7}
    ```

!!! tip "考点"
    - 计算题会要求写出每一轮的 $D(i,A)$、$D(i,B)$、$\Delta_i$ 和移动的对象。标准英文表述：*"For each object i in B, D(i, A) is the average distance between i and the objects in A, and D(i, B) is the average distance between i and the other objects in B. Let Δi = D(i, B) − D(i, A). The object with the largest positive Δi is moved from B to A. When all Δi are negative, the split is finished and the process continues on each subgroup separately."*
    - 第一步不是算 Δ，而是选 $D(i,*)$（到其余所有对象的平均距离）最大的对象作为 A 的第一个成员。


!!! quote "2026 课上老师补充（23 Sept）"
    **Polythetic 分裂法：$D(i,\ast)$、$D(i,A)$、$D(i,B)$、$\Delta_i$ 的图示**

    - **第 6 页**：点 1 在左边，箭头指向一个大圈里的点 2–7，分别标上距离 **10**（到 2）、**7**（到 3）、**30**（到 4）、**29**（到 5）、**38**（到 6）、**42**（到 7）；绿色双向箭头标 $D(1,\ast)$。之后对 $D(2,\ast)$、$D(3,\ast)$、…、$D(7,\ast)$ 画同样的图（每个点对其余所有点）。
    - **第 7 页**（A = {1}）：对点 2 画出 $A=\{1\}$、点 2、$B=\{3,4,5,6,7\}$，两个箭头 $D(2,A)$、$D(2,B)$，右边写 $\Delta_2$。点 3 同样（$B=\{2,4,5,6,7\}$，$\Delta_3$），“⋮”，直到点 7（$\Delta_7$）。
    - **第 8 页**（A = {1, 3}）：点 2 对 $B=\{4,5,6,7\}$ 算 $D(2,A)$、$D(2,B)$、$\Delta_2$；点 4 对 $B=\{2,5,6,7\}$ 算 $\Delta_4$；“⋮”；点 7 算 $\Delta_7$。
    - **第 9 页**：用点集画出整个分裂过程：{1,…,7} 一个圈 → A = {1}，B = {2,3,4,5,6,7} → A = {1,3}，B = {2,4,5,6,7} → A = {1,2,3}，B = {4,5,6,7}。

    **讲解（对应 [Slides 49–60](#s49)）**

    1. **选第一个“离群者”**：$D(i,\ast)$ 是点 $i$ 到其余所有点的平均距离。例如 $D(1,\ast)=\frac{10+7+30+29+38+42}{6}=\frac{156}{6}=26.0$，是 7 个点里最大的，所以点 1 最“不合群”，先把它单独拿出来放进 A。
    2. **算每个 B 中点的 $\Delta_i$**：$D(i,A)$ 是 $i$ 到 A 中各点的平均距离，$D(i,B)$ 是 $i$ 到 B 中**其他点**（不含 $i$ 自己）的平均距离，

        $$
        \Delta_i=D(i,B)-D(i,A)
        $$

        $\Delta_i>0$ 说明 $i$ 离 A 比离 B 的其他点更近，应该搬到 A。例如 A = {1} 时 $\Delta_3=23.4-7=16.4$，是最大的正值，所以把 3 搬进 A。
    3. **重复**：每次把 $\Delta_i$ 最大且为正的点搬进 A。A = {1,3} 时搬 2（$\Delta_2=29.5-8.5=21.0$）。A = {1,2,3} 时所有 $\Delta_i$ 都是负的，停止。
    4. 得到 A = {1,2,3}、B = {4,5,6,7} 后，再对每个子组分别重复同样的过程。

## Monothetic 方法与卡方度量 { #sec-2-monothetic }

### Slide 61 · 目录：Monothetic approach { #s61 }

![L04 Slide 61](../assets/slides/L04/s061.jpg){ .slide loading=lazy }

总目录最后一次出现，黄圈圈出 Divisive methods 的第二种 **monothetic approach**，也是本章最后一个方法。

### Slide 62 · Monothetic：二值属性数据 { #s62 }

![L04 Slide 62](../assets/slides/L04/s062.jpg){ .slide loading=lazy }

**这一页在说什么**

Monothetic 方法**通常用于数据由二值变量 (binary variables) 组成的情况**。例子：5 条记录（1–5），3 个二值属性 A、B、C：

| 记录 | A | B | C |
|---|---|---|---|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 1 | 0 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 0 |
| 5 | 0 | 0 | 1 |

!!! note "前置知识：二值变量"
    二值变量只取 0 或 1，通常表示“有 / 没有”某个性质（possession of an attribute）。例如 A = 1 表示“有属性 A”。Monothetic 方法每次只挑**一个**属性，把数据分成“该属性 = 1”和“该属性 = 0”两组。

每个属性对应的候选划分：

| 按哪个属性分 | 取值 1 的组 | 取值 0 的组 |
|---|---|---|
| A | {2, 3, 4} | {1, 5} |
| B | {1, 2, 3, 4} | {5} |
| C | {1, 3, 5} | {2, 4} |

问题是：**该挑哪个属性来分？** 接下来几页用卡方 (chi-square, χ²) 度量来回答。

### Slides 63–65 · 卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ² { #s63 }
<span id="s64"></span><span id="s65"></span>

![L04 Slide 65](../assets/slides/L04/s065.jpg){ .slide loading=lazy }

??? abstract "查看第 63–65 页原图（逐步展示）"
    ![L04 Slide 63](../assets/slides/L04/s063.jpg){ .slide loading=lazy }
    ![L04 Slide 64](../assets/slides/L04/s064.jpg){ .slide loading=lazy }
    ![L04 Slide 65](../assets/slides/L04/s065.jpg){ .slide loading=lazy }

**这三页在说什么**

- **第 63 页**：右上角是属性 A 与 B 的 2×2 列联表 (contingency table)：列是 A 的取值（1、0），行是 B 的取值（1、0），四个格子 a = 3、b = 1、c = 0、d = 1。下面是 “Chi-Square Measure” 公式和代入计算，结果 1.875。
- **第 64 页**：内容完全相同，只是动画把列联表和 “Chi-Square Measure” 标签挪到左上角，腾出右边位置。
- **第 65 页**：右上角新出现一张汇总表，第一列 “AB”：a = 3、b = 1、c = 0、d = 1、N = 5、χ² = 1.87；AC、BC 两列先空着，留给下一页。

!!! note "前置知识：2×2 列联表"
    对两个二值属性 X（列）和 Y（行），数一数每种取值组合出现的记录数：

    |  | X = 1 | X = 0 | 行合计 |
    |---|---|---|---|
    | **Y = 1** | a | b | a + b |
    | **Y = 0** | c | d | c + d |
    | **列合计** | a + c | b + d | N |

    a = 两个都为 1 的记录数；b = X 为 0、Y 为 1；c = X 为 1、Y 为 0；d = 两个都为 0；N = a + b + c + d = 记录总数。

**数出 AB 的四个格子**（逐条记录看 (A, B)）：

| 记录 | (A, B) | 落在哪格 |
|---|---|---|
| 1 | (0, 1) | b（A=0, B=1） |
| 2 | (1, 1) | a |
| 3 | (1, 1) | a |
| 4 | (1, 1) | a |
| 5 | (0, 0) | d |

所以 a = 3，b = 1，c = 0，d = 1，N = 5，和课件一致。

**卡方公式与计算**

$$
\chi^2_{AB}=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)}
$$

分母四项分别是：$a+b=4$（B = 1 的记录数）、$a+c=3$（A = 1 的记录数）、$b+d=2$（A = 0 的记录数）、$c+d=1$（B = 0 的记录数）。代入：

$$
\chi^2_{AB}=\frac{(3\cdot1-1\cdot0)^2\cdot5}{4\cdot3\cdot2\cdot1}=\frac{9\cdot5}{24}=\frac{45}{24}=1.875
$$

课件写作 $\frac{(3-0)^2\cdot5}{4\cdot3\cdot2\cdot1}$，其中 3 = ad = 3×1，0 = bc = 1×0。汇总表里的 1.87 是 1.875 截到两位小数。

!!! note "前置知识：卡方统计量 χ² 是什么（补充推导）"
    卡方衡量“两个属性是否相互独立”。如果 A、B 独立，每个格子的**期望个数** = 行合计 × 列合计 / N。卡方 = 各格 (观察 − 期望)² / 期望 之和：

    $$
    \chi^2=\sum_{\text{4 cells}}\frac{(O-E)^2}{E}
    $$

    用本例验证：$E_a=4\cdot3/5=2.4$，$E_b=4\cdot2/5=1.6$，$E_c=1\cdot3/5=0.6$，$E_d=1\cdot2/5=0.4$，

    $$
    \chi^2=\frac{0.6^2}{2.4}+\frac{0.6^2}{1.6}+\frac{0.6^2}{0.6}+\frac{0.6^2}{0.4}=0.15+0.225+0.6+0.9=1.875
    $$

    与课件公式结果完全相同 —— 对 2×2 表，上面这个和式化简后恰好就是 $\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$。

    - $\chi^2=0$：$ad=bc$，两属性独立（知道 A 对猜 B 没帮助）。
    - $\chi^2$ 越大：两属性关联越强。两列完全相同（b = c = 0）时 $\chi^2=\frac{(ad)^2N}{a\cdot a\cdot d\cdot d}=N$，达到最大值 N；两列完全相反（a = d = 0）时同样等于 N（负相关也算强关联，因为平方去掉了符号）。
    - 公式对两个属性对称：$\chi^2_{AB}=\chi^2_{BA}$（交换行列只是把 b、c 互换，分子分母都不变）。

!!! warning "易错点"
    - 课件的表是“**列 = A，行 = B**”，所以 b 是 A = 0、B = 1（不是 A = 1、B = 0）。好在公式里 b、c 地位对称，弄反了 χ² 也不变；但 a（都为 1）和 d（都为 0）不能弄错。
    - 分子是 $(ad-bc)^2$ 再**乘 N**，别漏掉 N。

### Slide 66 · 计算 AC、BC 的 χ² 并按属性求和 { #s66 }

![L04 Slide 66](../assets/slides/L04/s066.jpg){ .slide loading=lazy }

**这一页在说什么**

汇总表补全了 AC、BC 两列，并在下方对每个属性把“它参与的所有 χ²”加起来：

| Attr. | AB | AC | BC |
|---|---|---|---|
| a | 3 | 1 | 2 |
| b | 1 | 2 | 1 |
| c | 0 | 2 | 2 |
| d | 1 | 0 | 0 |
| N | 5 | 5 | 5 |
| χ² | 1.87 | 2.22 | 0.83 |

- For attribute A：$\chi^2_{AB}+\chi^2_{AC}=4.09$
- For attribute B：$\chi^2_{AB}+\chi^2_{BC}=2.70$
- For attribute C：$\chi^2_{AC}+\chi^2_{BC}=3.05$

**逐项手算**（约定与 AB 相同：“XY”表中 a = 都为 1，b = X 为 0 且 Y 为 1，c = X 为 1 且 Y 为 0，d = 都为 0）

AC：记录的 (A, C) = 1:(0,1)→b，2:(1,0)→c，3:(1,1)→a，4:(1,0)→c，5:(0,1)→b，所以 a = 1，b = 2，c = 2，d = 0。

$$
\chi^2_{AC}=\frac{(1\cdot0-2\cdot2)^2\cdot5}{(1+2)(1+2)(2+0)(2+0)}=\frac{16\cdot5}{3\cdot3\cdot2\cdot2}=\frac{80}{36}\approx2.22
$$

BC：记录的 (B, C) = 1:(1,1)→a，2:(1,0)→c，3:(1,1)→a，4:(1,0)→c，5:(0,1)→b，所以 a = 2，b = 1，c = 2，d = 0。

$$
\chi^2_{BC}=\frac{(2\cdot0-1\cdot2)^2\cdot5}{(2+1)(2+2)(1+0)(2+0)}=\frac{4\cdot5}{3\cdot4\cdot1\cdot2}=\frac{20}{24}\approx0.83
$$

**按属性求和**

| 属性 | 求和 | 用课件的两位小数 | 精确值 |
|---|---|---|---|
| A | $\chi^2_{AB}+\chi^2_{AC}$ | 1.87 + 2.22 = 4.09 | 1.875 + 2.222 = 4.097 ≈ 4.10 |
| B | $\chi^2_{AB}+\chi^2_{BC}$ | 1.87 + 0.83 = 2.70 | 1.875 + 0.833 = 2.708 ≈ 2.71 |
| C | $\chi^2_{AC}+\chi^2_{BC}$ | 2.22 + 0.83 = 3.05 | 2.222 + 0.833 = 3.056 ≈ 3.06 |

课件的 4.09 / 2.70 / 3.05 是把已经舍入的 χ² 相加得到的，与精确值差 0.01，排名不受影响。

!!! info "为什么要把一个属性的 χ² 加起来？"
    $\chi^2_{AB}+\chi^2_{AC}$ 衡量属性 A 和**所有其他属性**的总关联程度。关联越强，说明知道 A 的取值就越能“预测”其它属性的取值；按 A 切分后，每个组内其它属性也会更整齐（更同质）。所以选**总和最大**的属性来切，这一个属性最能代表整份数据的结构。


!!! quote "2026 课上老师补充（23 Sept）"
    **卡方 χ² = 两个二值属性之间的“相关程度”**

    第 10 页只写了标题 “correlation bet. two attributes”（两个属性之间的相关性）。第 11 页举了两个例子，每个都画了以 A、B 为坐标轴的散点图：

    | | 记录 (A, B) | 老师的说明 | $\chi^2_{AB}$ |
    |---|---|---|---|
    | e.g. 1 | (1,1), (1,1), (0,0), (0,0) | “A and B are very correlated”；点 1、2 都在 (1,1)，点 3、4 都在 (0,0) | **4** |
    | e.g. 2 | (1,0), (0,1), (1,1), (0,0) | “A and B are independent”；四个点各占一个角 | **0** |

    老师写下两句结论：

    - “if $\chi^2_{AB}$ is larger, A and B are more correlated”（χ² 越大，A 和 B 越相关）；
    - “A: avg. correlation bet. A and another attribute”（属性 A 的得分 = A 与其他属性的平均相关程度）。

    **讲解（代入 [Slide 63](#s63) 的公式核对）**

    - e.g. 1：a = 2（都为 1），b = c = 0，d = 2（都为 0），$\chi^2=\frac{(2\cdot2-0\cdot0)^2\cdot4}{2\cdot2\cdot2\cdot2}=\frac{64}{16}=4$。知道 A 就能完全猜出 B，相关性最强。4 条记录时 χ² 的最大值就是 $N=4$。
    - e.g. 2：a = b = c = d = 1，$ad-bc=1-1=0$，所以 $\chi^2=0$。知道 A 对猜 B 毫无帮助，两者独立。
    - [Slide 66](#s66) 把一个属性和其他所有属性的 χ² **加起来**；老师说的是“平均”。每个属性都和同样多个（其余 $m-1$ 个）属性配对，求和与求平均只差一个常数因子，选出的属性相同。
    - 为什么选得分最高的属性来切：它和其他属性最相关，按它切分后，每组里其他属性的取值也最整齐，组内最相似。

### Slide 67 · 选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\} { #s67 }

![L04 Slide 67](../assets/slides/L04/s067.jpg){ .slide loading=lazy }

**这一页在说什么**

对话框：*"We choose attribute A for dividing the data into two groups. {2, 3, 4}, and {1, 5}"*，黄圈圈出 4.09（三个和中最大）。

- A 的总和 4.09 > C 的 3.05 > B 的 2.70 → 选 **A**。
- A = 1 的记录：2、3、4 → 一组；A = 0 的记录：1、5 → 另一组。

验证“切得好不好”：{2, 3, 4} 中 B 全为 1；{1, 5} 中 C 全为 1 —— 切完后组内其它属性确实更一致了。

!!! example "补充：之后怎么继续（课件未演示）"
    和 polythetic 一样，接下来对每个子组**分别**重复“算 χ² → 选属性 → 一分为二”。

    - {1, 5}：A 都是 0、C 都是 1，只有 B 不同（1 和 0）→ 只能按 B 切成 {1} 和 {5}。
    - {2, 3, 4}：A、B 都是 1，只有 C 不同 → 按 C 切成 {3}（C = 1）和 {2, 4}（C = 0）；记录 2 和 4 三个属性完全相同，任何属性都分不开它们。
    - 注意：子组里如果某属性取值全相同，列联表会有一整行或一整列为 0，公式分母为 0。EX03 官方解答把这种 χ² 记作 ∞，并按题目给出的属性顺序（如 “choose the attributes in the order A, B and C”）打破平局。遇到此类题按题目给的 tie-breaking 规则处理（推测：考试会给出规则）。

!!! tip "考点"
    - EX03 Q2：4 条记录 × 3 个二值属性，*"use monothetic approach to perform hierarchical clustering ... If there is any tie for choosing the attributes, we choose the attributes in the order: A, B and C. Draw the dendrogram (without specifying the distance metric)."* 那题第一步 B 和 C 的和平手（都是 5.33），按顺序选 B —— 平局处理是得分点。
    - 标准答法（English）：*"For each pair of attributes X and Y, build the 2×2 contingency table and compute $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$. For each attribute, sum the χ² values with all other attributes. Choose the attribute with the largest sum and divide the data into two groups according to whether the attribute value is 1 or 0. Repeat on each group."*
    - 本例答案：$\chi^2_{AB}=1.875$，$\chi^2_{AC}\approx2.22$，$\chi^2_{BC}\approx0.83$；A: 4.09，B: 2.70，C: 3.05 → choose A → {2, 3, 4} and {1, 5}。


### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q2：卡方 monothetic 分裂法 { #EX26-23Sept-2 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 47](#s47)、[Slide 62](#s62)、[Slide 63](#s63)、[Slide 66](#s66)、[Slide 67](#s67)

历年同题：历年课堂练习 EX03 Q2（同样的 4 条记录、同样的问法；下面第二层的讨论借用了历年参考解答）。

!!! question "题目（原文）"
    **Q2 Divisive Approach**

    There are the following four records with three binary attributes, namely A, B and C.

    |  | A | B | C |
    |---|---|---|---|
    | 1 | 1 | 1 | 0 |
    | 2 | 1 | 1 | 0 |
    | 3 | 1 | 0 | 1 |
    | 4 | 0 | 0 | 1 |

    Please use monothetic approach to perform hierarchical clustering over these records. If there is any tie for choosing the attributes, we choose the attributes in the order: A, B and C.

    Draw the dendrogram (without specifying the distance metric).

??? success "分步解析与答案"
    **思路**（[Slides 62–67](#s62)）：对每一对属性建 2×2 列联表，算 χ²；每个属性的得分 = 它和其他属性的 χ² 之和；选得分最大的属性（平局按 A、B、C 的顺序），按该属性取 1 还是 0 把记录一分为二；再对每组重复。

    **Step 1：三张列联表**（与课件一致：行是第一个属性，列是第二个属性；a = 两者都为 1，b = 行为 1、列为 0，c = 行为 0、列为 1，d = 两者都为 0）

    逐条看记录：1 = (A1, B1, C0)，2 = (A1, B1, C0)，3 = (A1, B0, C1)，4 = (A0, B0, C1)。

    | B＼A | A=1 | A=0 |
    |---|---|---|
    | B=1 | a = 2（记录 1、2） | b = 0 |
    | B=0 | c = 1（记录 3） | d = 1（记录 4） |

    | C＼A | A=1 | A=0 |
    |---|---|---|
    | C=1 | a = 1（记录 3） | b = 1（记录 4） |
    | C=0 | c = 2（记录 1、2） | d = 0 |

    | C＼B | B=1 | B=0 |
    |---|---|---|
    | C=1 | a = 0 | b = 2（记录 3、4） |
    | C=0 | c = 2（记录 1、2） | d = 0 |

    **Step 2：算 χ²**，公式

    $$
    \chi^2=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)},\qquad N=4
    $$

    老师写出的 AB 算式：

    $$
    \chi^2_{AB}=\frac{(2\times1-1\times0)^2\times4}{(2+0)(2+1)(1+1)(1+0)}=\frac{16}{12}=1.33
    $$

    （分母四个因子依次是 $a+b=2$、$a+c=3$、$c+d=2$、$b+d=1$，只是顺序和课件公式不同，乘积都是 12。）

    $$
    \chi^2_{AC}=\frac{(1\times0-1\times2)^2\times4}{(1+1)(1+2)(1+0)(2+0)}=\frac{16}{12}=1.33,\qquad
    \chi^2_{BC}=\frac{(0\times0-2\times2)^2\times4}{(0+2)(0+2)(2+0)(2+0)}=\frac{64}{16}=4
    $$

    官方：$\chi^2_{AB}=1.33$，$\chi^2_{AC}=1.33$，$\chi^2_{BC}=4$。

    **Step 3：每个属性的得分**

    - For attribute A：$\chi^2_{AB}+\chi^2_{AC}=2.66$
    - For attribute B：$\chi^2_{AB}+\chi^2_{BC}=5.33$ ← **choose B**
    - For attribute C：$\chi^2_{AC}+\chi^2_{BC}=5.33$

    B 和 C 并列最大（5.33），按题目的平局规则 “in the order: A, B and C”，B 排在 C 前面，所以**选 B**。（A 的 2.66 是官方把 1.33 + 1.33 直接相加；精确值 $\frac{4}{3}+\frac{4}{3}=\frac{8}{3}\approx2.67$，不影响选择。）

    **Step 4：按 B 分组**：B = 1 的记录 → {1, 2}；B = 0 的记录 → {3, 4}。官方：*We divide the data into 2 groups: {1, 2} and {3, 4}.*

    **第二层**：2026 官方解答分完第一层后直接画出树状图，让每组再分成单点。历年同题的参考解答多写了一步：

    - {1, 2}：记录 1 和 2 三个属性完全一样，每张列联表都有整行或整列为 0（例如 B＼A 表只有 a = 2，其余为 0），公式的分母为 0，参考解答把三个 χ² 都记作 **∞**。两条记录无法用任何属性区分，直接分成单点 {1}、{2}。
    - {3, 4}：同样每张表都有整行或整列为 0，参考解答也记作 **∞**，三个属性平局；按 A、B、C 的顺序取 A，正好把 3（A = 1）和 4（A = 0）分开。

    **树状图**（官方：不标距离，叶子从上到下 4、3、2、1）：

    ```text
             ┌───────── 4
       ┌─────┤
       │     └───────── 3
    ───┤
       │     ┌───────── 2
       └─────┤
             └───────── 1
    ```

    根先分成 {4, 3} 和 {2, 1}，然后 {4, 3} 分成 4 和 3，{2, 1} 分成 2 和 1。

    **考场标准答法（English）**

    *Contingency tables (over records 1–4): AB: a=2, b=0, c=1, d=1; AC: a=1, b=1, c=2, d=0; BC: a=0, b=2, c=2, d=0. Using $\chi^2=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ with N = 4: $\chi^2_{AB}=1.33$, $\chi^2_{AC}=1.33$, $\chi^2_{BC}=4$. Scores: A: 1.33 + 1.33 = 2.66; B: 1.33 + 4 = 5.33; C: 1.33 + 4 = 5.33. B and C tie, so by the order A, B, C we choose B and divide the data into {1, 2} (B = 1) and {3, 4} (B = 0). Then each group is divided into single records, giving the dendrogram above.*

!!! warning "易错点"
    - **平局规则是得分点**：B 和 C 都是 5.33，必须写明 “B and C tie; by the given order we choose B”。
    - **格子别放错**：a 是“两个都为 1”、d 是“两个都为 0”，这两个不能弄错；b、c 互换不影响结果（公式里对称）。
    - 分子是 $(ad-bc)^2$ 再**乘 N**，N 是当前这一组的记录数（第一层是 4）。
    - 题目说 “without specifying the distance metric”，树状图不用标距离，但分裂的层次结构要画对。

## 本章知识点速查 { #summary }

### 本章结构一览

```text
Clustering（L04）
├── K-means Clustering
│   ├── Original k-means            Slides 6–10
│   ├── Sequential k-means          Slides 12–13
│   └── Forgetful sequential k-means Slides 15–18
└── Hierarchical Clustering（结果画成 dendrogram）
    ├── Agglomerative（自底向上合并）  Slides 20–45
    │   └── 簇间距离：single / complete / group average / centroid / median
    └── Divisive（自顶向下分裂）       Slides 46–67
        ├── Polythetic（基于全部属性的距离，Δ = D(i,B) − D(i,A)）
        └── Monothetic（基于单个二值属性，χ² 选属性）
```

### 公式表

| 内容 | 公式 |
|---|---|
| k-means 分配规则 | x 归入使 $\lVert\mathbf{x}-\mathbf{m}_i\rVert$ 最小的簇 i |
| k-means 均值更新 | $\mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}$ |
| Sequential k-means | $n_i\leftarrow n_i+1$，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ |
| Forgetful sequential k-means | $\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\mathbf{x}$，$0<a<1$ |
| Forgetful 展开式 | $\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single linkage | $d(A,B)=\min_{i\in A,j\in B}d_{ij}$ |
| Complete linkage | $d(A,B)=\max_{i\in A,j\in B}d_{ij}$ |
| Group average | $d(A,B)=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid | $d(A,B)=\lVert\mathbf{a}-\mathbf{b}\rVert$；合并后中心 $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ |
| Median | 距离同 centroid；合并后中心 $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Polythetic | $\Delta_i=D(i,B)-D(i,A)$，最大且 > 0 的移入 A |
| Monothetic χ² | $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |

### 算法步骤清单

**Original k-means**（[Slide 7](#s7)）：

1. 猜初始均值 $\mathbf{m}_1,\dots,\mathbf{m}_k$（常用：随机选 k 个样本，[Slide 9](#s9)）。
2. 重复直到所有均值不再变化：把每个点分给最近的均值所在的簇；对每个簇 i，用簇内所有点的平均替换 $\mathbf{m}_i$。

**Sequential k-means**（[Slide 13](#s13)）：初始均值 + 计数 $n_1,\dots,n_k$ 置 0；每来一个样本 x，找最近的 $\mathbf{m}_i$，$n_i$ 加 1，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$。它等于“到目前为止分到该簇的样本的平均值”（第一个样本到来时 $n_i=1$，初始猜测被完全替换）。

**Forgetful sequential k-means**（[Slide 15](#s15)–[Slide 18](#s18)）：把 $1/n_i$ 换成常数 a；第 k 个样本的权重 $a(1-a)^{n-k}$ 随“年龄” n − k 指数衰减，所有权重之和 $(1-a)^n+a\sum_{k=1}^{n}(1-a)^{n-k}=1$；初始值 $\mathbf{m}_0$ 最终被遗忘，适合簇中心随时间漂移 (drift) 的情况。

**Agglomerative**：每点一簇 → 重复“找距离矩阵最小值 → 合并这两簇 → 按所选 linkage 更新新簇那一行” → 直到只剩一簇；每次合并的距离就是树状图上的高度。

**Polythetic divisive**：选 $D(i,*)$ 最大的对象作为 A 的第一个成员 → 每轮对 B 中各对象算 $\Delta_i=D(i,B)-D(i,A)$，把 Δ 最大且为正的移入 A → 全部 Δ ≤ 0 时停止 → 对两个子组递归。

**Monothetic divisive**：对每对属性算 2×2 列联表和 χ² → 每个属性把它参与的 χ² 相加 → 选总和最大的属性 → 按该属性取 1 / 取 0 分成两组 → 对子组递归。

### 本章例子结果速查

| 例子 | 结果 |
|---|---|
| 5 点矩阵 · single linkage（Slides 24–30） | 合并高度 2.0、3.0、4.0、5.0：(12)、(45)、(3 45)、全部 |
| 5 点矩阵 · complete linkage（Slides 33–39） | 合并高度 2.0、3.0、5.0、10.0（树形与 single 相同） |
| 5 点矩阵 · group average（本站补充） | 合并高度 2.0、3.0、4.5、7.83 |
| 7 对象 · polythetic（Slides 49–60） | A 依次加入 1 → 3 → 2，第一次分裂 {1,2,3} 与 {4,5,6,7} |
| 5 记录 · monothetic（Slides 62–67） | χ²：AB 1.875，AC 2.22，BC 0.83；A 4.09 最大 → {2,3,4} 与 {1,5} |

### 关键英文定义（考场可直接用）

- **Clustering**: grouping data objects so that objects in the same cluster are similar and objects in different clusters are dissimilar（课件：Problem: to find all clusters）。用途：clustering for utility（summarization, compression）与 clustering for understanding（biology, psychology and medicine, business, network, software）。
- **k-means**: *"x is in cluster i if the distance from x to $m_i$ is the minimum of all the k distances."*
- **Disadvantages of k-means**: *"In a bad initial guess, there may be no points assigned to the cluster with the initial mean $m_i$; the value of k is not user-friendly because we do not know the number of clusters in advance."* 结果依赖初始值，可能得到次优划分 (suboptimal partition)，标准对策是 *"try a number of different starting points"*。
- **Hierarchical clustering**: *"The partition of data is not done at a single step. Agglomerative methods successively fuse the data into groups; divisive methods separate the data successively into finer groups."*
- **Dendrogram**: *"a two-dimensional diagram that represents the hierarchic grouping; the merge position on the distance axis shows the distance at which two clusters are combined."*
- **Single / Complete / Group average / Centroid / Median linkage**：分别是 closest pair（nearest neighbor technique）/ most distant members / average over all cross-cluster pairs / distance between mean vectors / mid-point of the two original centres used as the new centre。
- **Polythetic vs Monothetic**: *"Polythetic divides the data based on the values of all attributes; monothetic divides the data on the basis of the possession of a single specified attribute (usually binary)."*

### 常见陷阱

1. Complete linkage 用 max **计算距离**，但每步仍然**合并距离最小**的两簇。
2. Group average 合并后更新要**按簇大小加权**（或回原矩阵求所有点对平均），不能把两个旧距离简单平均。
3. Centroid 新中心 = 加权平均（所有点的平均）；Median 新中心 = 两旧中心的**中点**；二者在两个单点合并时相同。Centroid / median 需要坐标，且可能出现树状图倒挂。
4. 画树状图一定要在距离轴上标出合并高度（*"specify the distance metric in the dendrogram"*）。
5. Polythetic：$D(i,*)$ 除以 n − 1；$D(i,B)$ 不含 i 自己；每轮只移一个 Δ 最大且 > 0 的对象，然后全部重算。
6. Monothetic：列联表中 a = 都为 1，d = 都为 0；分子 $(ad-bc)^2$ 别忘乘 N；按“属性的 χ² 之和”而不是单个 χ² 选属性；平局按题目给的顺序。
7. Sequential k-means 中 $n_i$ 先加 1 再更新；forgetful 版本用常数 a，越新的样本权重越大。
8. 课件个别数字有舍入：Slide 55 的 13.2（精确 13.25）、Slide 56 的 −12.3（精确 −12.25）、Slide 60 的 −13.6（精确 −13.67）、Slide 66 的 4.09 / 2.70 / 3.05（精确 4.10 / 2.71 / 3.06），均不影响结论。

### 与其他章节的联系

- [L05 其他聚类](L05-other-clustering.md#s4)：EM 算法针对 k-means / dendrogram “每个点只能属于一个簇”的缺点，改用概率表示；还有 DBSCAN（基于密度）和 BIRCH（可扩展）。
- [L06 离群点](L06-outlier.md#s2)：离群点 (outlier) 就是不属于任何簇的点；complete linkage 对离群点敏感也与此相关。
- [L07 子空间聚类](L07-subspace-clustering.md#s2)：本章的聚类都在全部属性（full space）上算距离；子空间聚类只在部分属性上找簇（与 monothetic “只看一个属性”的思路可以对照理解）。
- [L13 数据流](L13-data-stream.md#s2) / [L14 其他数据流模型](L14-other-data-stream.md#s3)：sequential / forgetful k-means 是“边到边算、不存全部数据”的增量式聚类，与数据流聚类（如 BIRCH 的 incremental、scalable 特性）思想一致；forgetful 版本的“旧数据权重指数衰减”也是数据流里处理概念漂移的常见手法。
