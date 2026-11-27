# L07 · 子空间聚类 (Subspace Clustering)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 7 · `7-subspace.ppt` · 共 95 页（下文逐页精讲，点击图片可放大）
    - **本章在历年 Final 中的考法**：[历年 Final 2019 Q9(b) · 基于熵的子空间聚类（4×4×4 网格，阈值 2.0）：{X},{Y},{Z},{X,Y}](../papers/final-2019.md#q9b)；[历年 Final 2020 Q8(a)(i) · 稠密单元法：{X,Y} 有 (X2,Y2)、(X3,Y4)，{X,Z} 无](../papers/final-2020.md#q8ai)；[历年 Final 2020 Q8(a)(ii) · 熵方法：H(X,Y)=1.5219≤2 好，H(X,Z)=2.7219>2 不好](../papers/final-2020.md#q8aii)；[历年 Final 2020 Q8(b) · 证明链式法则 H(X,Y)=H(X)+H(Y|X)](../papers/final-2020.md#q8b)；[历年 Final 2022 Q5 · 子空间聚类：稠密单元法、熵方法（XY vs XZ）与链式法则证明](../papers/final-2022.md#q5)
    - **本章作业 / 课堂练习（14 道，已嵌入讲义对应位置）**：[2026 课堂练习 Ex.4 Q1 · 稠密单元法：找含稠密单元的子空间与簇](#EX26-30Sept-1)；[2026 HW2 Q1 · 按数据分布划分区间的子空间聚类（函数 Generate）](#HW26-2-Q1)；[2026 课堂练习 Ex.4 Q2 · 由联合分布表求 H(X) 和 H(Y)](#EX26-2Oct-1)；[2026 课堂练习 Ex.4 Q3 · 三种网格分布的熵 H(Age, Rating)](#EX26-2Oct-2)；[2026 课堂练习（2 Oct）· 证明 H(Y|X) = −ΣΣ p(x,y) log p(y|x)](#EX26-2Oct-4)；[2026 课堂练习 Ex.4 Q4 · 条件熵 H(X|Y) 的两种算法](#EX26-2Oct-3)；[2026 HW2 Q2(a) · 3×3 联合分布表求条件熵 H(X|Y)（两种方法）](#HW26-2-Q2a)；[2026 课堂练习（2 Oct）· 证明链式法则 H(X,Y) = H(X) + H(Y|X)](#EX26-2Oct-5)；[历年作业 HW2 Q3 (B03) · 子空间越大，越不容易有好聚类（证明）](#PHW2-Q3)；[2026 课堂练习 Ex.4 Q5 · 熵方法找出所有好子空间（ω = 2.0）](#EX26-7Oct-1)；[历年作业 HW2 Q1 (B01) · 网格子空间：维数、阈值与网格划分](#PHW2-Q1)；[2026 HW2 Q2(b) · KL 变换（L = 2, K = 1）完整手算与作图](#HW26-2-Q2b)；[历年作业 HW2 Q5 (B05) · KL 变换：平移缩放后的数据与重复数据](#PHW2-Q5)；[2026 HW2 Q2(c) · 把 KL 变换推广到多个簇（伪代码）](#HW26-2-Q2c)

## 本章导学 { #intro }

**这一章解决什么问题？** 前面学的聚类（L04 的 k-means、层次聚类，L05 的其他聚类方法）都是在**全空间 (full space)** 里找簇，也就是把数据的**所有属性**一起拿来算距离。可是在真实的高维数据里，常常出现两种情况：

1. 一个簇只在**一部分维度**上"抱团"，在其余维度上完全散开（例如一群学生只是计算机分数都在中间段，历史分数什么都有）；
2. 维度一多，任意两点之间的距离都差不多（**维度灾难 (curse of dimensionality)**），"近"和"远"分不清，全空间聚类失灵。

**子空间聚类 (subspace clustering)** 要回答的就是：**在哪些维度组合（子空间）里存在簇？这些簇分别是什么？**

**在数据挖掘里的位置**：它属于聚类大家族里的"高维聚类"专题。方法一、方法二大量借用 L02 的 **Apriori** 思想（向下封闭性质 + 逐层生成候选 + 剪枝）；方法二需要信息论里的**熵 (entropy)**；方法三的 **KL 变换 (Karhunen–Loève transform)** 本质是对协方差矩阵做特征分解，和 PCA 是同一套数学。

**学习路线（全章 95 页）**

| 页码 | 小节 | 核心内容 |
|---|---|---|
| [1–9](#s1) | 引入与动机 | 全空间聚类 vs 子空间聚类；应用；维度灾难 |
| [10](#s10) | 方法总览 | 三类方法：稠密单元、熵、变换 |
| [11–21](#s11) | 方法一：稠密单元法 (Dense Unit-based) | 网格单元、密度阈值 $T$、簇 = 最大连通稠密单元集；用 Apriori 找稠密单元；在子空间里连成簇 |
| [22–33](#s22) | 方法二 · 熵的基础 | 赛马例子、熵的定义与性质、联合熵 |
| [34–39](#s34) | 方法二 · 问题定义 | 网格 → 单元格密度 → 子空间的熵；good clustering：$H\le\omega$ |
| [40–45](#s40) | 方法二 · 条件熵与链式法则 | $H(Y\mid X)$ 两种算法；$H(X,Y)=H(X)+H(Y\mid X)$ |
| [46–52](#s46) | 方法二 · 算法 | 引理（低熵向下封闭）及证明；Apriori 找所有低熵子空间；再用 k-means 等找真正的簇 |
| [53–82](#s53) | 方法三：KL 变换 | 6 个步骤；完整算例 $(3,3),(0,2),(-1,-1),(2,0)\to$ 一维 |
| [83–95](#s83) | 方法三 · 为什么选最小特征值 | 降维（投影到大特征值方向，信息损失最小）vs 子空间聚类（投影到小特征值方向，点最"挤"） |

**需要的前置知识（本站就地补课的位置）**

| 前置知识 | 在哪里用到 | 本站补课位置 |
|---|---|---|
| 维度、空间、子空间；$d$ 维有 $2^d-1$ 个非空子空间 | 全章 | [Slide 2](#s2) |
| 欧氏距离 | 动机、维度灾难 | [Slide 2](#s2) |
| 投影 (projection) | 性质、引理 | [Slide 6](#s6) |
| 网格 / 单元 (unit, cell) | 方法一、二 | [Slide 11](#s11) |
| Apriori 算法回顾（L02） | 方法一、二 | [Slide 16](#s16) |
| 以 2 为底的对数 | 熵 | [Slide 26](#s26) |
| 随机变量、概率质量函数 (PMF) | 熵 | [Slide 30](#s30) |
| 联合概率、边缘概率 | 联合熵 | [Slide 32](#s32) |
| 条件概率 | 条件熵 | [Slide 40](#s40) |
| 均值、协方差矩阵、矩阵乘法、特征值与特征向量 | KL 变换 | 第 57 页起（本章后半部分） |

**三种方法一张表看懂**

| | 方法一：稠密单元 | 方法二：熵 | 方法三：KL 变换 |
|---|---|---|---|
| 子空间由什么构成 | 原始维度的子集 | 原始维度的子集 | **新的**维度（原维度的线性组合） |
| "好"的标准 | 单元密度 $\ge T$ | 子空间的熵 $\le\omega$ | 保留**最小**特征值对应的方向 |
| 关键性质 | $k$ 维稠密 $\Rightarrow$ 其 $(k-1)$ 维投影也稠密 | $k$ 维低熵 $\Rightarrow$ 其 $(k-1)$ 维投影也低熵 | — |
| 搜索方法 | Apriori（"项" = 某维的某个区间） | Apriori（"项" = 一个维度） | 特征分解 |

!!! tip "考试重要度（推测）"
    依据课件篇幅和本课程一贯"手算 + 证明"的出题风格推测，本章最可能的考法是：
    
    - **计算题**：给一张网格/点图和阈值 $T$，列出各维的稠密单元、用 Apriori 生成候选、数点、找簇；
    - **计算题**：给联合分布表，算熵、联合熵、条件熵，判断子空间是否 good clustering；
    - **证明题**：证明"若 $k$ 维子空间 good clustering，则其每个 $(k-1)$ 维投影也 good clustering"（用链式法则 + 条件熵非负）；
    - **大计算题**：KL 变换 6 步完整手算（本章后半部分）；
    - **简答**：为什么需要子空间聚类（维度灾难）；为什么子空间聚类取最小特征值而降维取最大特征值。

---

## 引入：从全空间聚类到子空间聚类 { #sec-1-motivation-subspace }

### Slide 1 · 标题页：Subspace Clustering { #s1 }

![L07 Slide 1](../assets/slides/L07/s001.jpg){ .slide loading=lazy }

本章标题：**子空间聚类 (Subspace Clustering)**，由 Raymond Wong 准备并讲授。本章是聚类主题的延伸：前面在"所有维度"上聚类，这一章只在"部分维度"上聚类。

### Slide 2 · 传统聚类只看全空间 (Full Space) { #s2 }

![L07 Slide 2](../assets/slides/L07/s002.jpg){ .slide loading=lazy }

**这一页在说什么**

左边是一张学生成绩表，每个学生有两个属性（两个维度）：Computer（计算机分数）和 History（历史分数）：

| 学生 | Computer | History |
|---|---|---|
| Raymond | 100 | 40 |
| Louis | 90 | 45 |
| Wyman | 20 | 95 |
| … | … | … |

右边把每个学生画成二维平面上的一个点（横轴 Computer，纵轴 History）。可以看到两团点：

- **Cluster 1**（右下）：计算机分数高、历史分数低（High Score in Computer and Low Score in History）——Raymond (100, 40)、Louis (90, 45) 就属于这一类；
- **Cluster 2**（左上）：历史分数高、计算机分数低（High Score in History and Low Score in Computer）——Wyman (20, 95) 属于这一类。

绿色框：**Problem: to find all clusters**（问题：找出所有簇）。黄色框：**This kind of clustering considers only FULL space (i.e. computer and history)!**——这种聚类只考虑**全空间**，也就是同时用 Computer 和 History 两个维度。

!!! note "前置知识：维度、空间与子空间"
    - 数据表的每一列（属性 attribute）就是一个**维度 (dimension)**。有 $d$ 个属性，每条记录就是 $d$ 维空间里的一个点。
    - **全空间 (full space)**：同时使用全部 $d$ 个维度。
    - **子空间 (subspace)**：只挑其中一部分维度（一个非空子集）。本页有 2 个维度，所以非空子空间有 $2^2-1=3$ 个：$\{\text{Computer}\}$、$\{\text{History}\}$、$\{\text{Computer},\text{History}\}$（最后一个就是全空间）。
    - 一般地，$d$ 个维度有 $2^d-1$ 个非空子空间。$d=10$ 时就有 1023 个，$d=100$ 时是天文数字——所以后面一定要用 Apriori 式的剪枝，不能一个个试。

!!! note "前置知识：欧氏距离 (Euclidean distance)"
    两点 $\mathbf{p}=(p_1,\dots,p_d)$、$\mathbf{q}=(q_1,\dots,q_d)$ 的欧氏距离：
    
    $$
    \text{dist}(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i=1}^{d}(p_i-q_i)^2}
    $$
    
    用本页数据算一下（全空间，两维都用）：
    
    - Raymond–Louis：$\sqrt{(100-90)^2+(40-45)^2}=\sqrt{100+25}=\sqrt{125}\approx 11.18$
    - Raymond–Wyman：$\sqrt{(100-20)^2+(40-95)^2}=\sqrt{6400+3025}=\sqrt{9425}\approx 97.08$
    - Louis–Wyman：$\sqrt{(90-20)^2+(45-95)^2}=\sqrt{4900+2500}=\sqrt{7400}\approx 86.02$
    
    Raymond 和 Louis 很近（同一簇），和 Wyman 都很远（不同簇）——这正是图中两个簇的来历。

**为什么要放这一页**：先回顾"传统聚类 = 全空间聚类"，为下一页的反例做铺垫：如果簇只存在于某一个维度上，全空间聚类会怎么样？

### Slides 3–5 · 子空间聚类的例子：簇只和 Computer 有关 { #s3 }
<span id="s4"></span><span id="s5"></span>

![L07 Slide 4](../assets/slides/L07/s004.jpg){ .slide loading=lazy }

??? abstract "查看第 3–5 页原图（逐步展示）"
    ![L07 Slide 3](../assets/slides/L07/s003.jpg){ .slide loading=lazy }
    ![L07 Slide 4](../assets/slides/L07/s004.jpg){ .slide loading=lazy }
    ![L07 Slide 5](../assets/slides/L07/s005.jpg){ .slide loading=lazy }

**这三页在说什么（同一个例子的动画分步）**

数据换了：

| 学生 | Computer | History |
|---|---|---|
| Raymond | 50 | 40 |
| Louis | 60 | 45 |
| Wyman | 40 | 95 |
| … | … | … |

散点图里，所有点的**横坐标（Computer）都挤在中间一小段**，而**纵坐标（History）从很低一直排到很高**，形成一条竖直的"长条"。

- **第 3 页**：用橙色椭圆把所有点圈起来，标注 "Cluster 1 (e.g. Middle Score in Computer and Any Score in History)"——这群人的特点是"计算机分数中等，历史分数随便"。
- **第 4 页**：用红线把 "and Any Score in History" **划掉**。意思是：既然历史分数"什么都行"，那历史这个维度对描述这个簇毫无帮助，簇的描述只需要 "Middle Score in Computer"。
- **第 5 页**：去掉说明框，只留椭圆，为下一页"把点投影到坐标轴上"做准备。

**为什么：用数字看"无关维度"如何干扰距离**

| 点对 | 全空间距离 | 只看 Computer | 只看 History |
|---|---|---|---|
| Raymond–Louis | $\sqrt{10^2+5^2}\approx 11.18$ | $10$ | $5$ |
| Raymond–Wyman | $\sqrt{10^2+55^2}=\sqrt{3125}\approx 55.90$ | $10$ | $55$ |
| Louis–Wyman | $\sqrt{20^2+50^2}=\sqrt{2900}\approx 53.85$ | $20$ | $50$ |

只看 Computer 时三人两两相差不超过 20 分，非常紧凑；一旦把 History 也算进去，Raymond 和 Wyman 的距离从 10 被"拉"到了约 55.9。**History 是与这个簇无关的维度，它只会往距离里加噪声**，让全空间聚类误以为这些点不在一起。

!!! info "直观理解"
    想象一根竖着的长面条：从正面（二维）看它很长，不像"一团"；但从上往下看（投影到 Computer 轴），它只是一个小点。子空间聚类就是要找到"从哪个角度看，数据会缩成一团"。

### Slide 6 · 投影到 Computer 维度：有簇 { #s6 }

![L07 Slide 6](../assets/slides/L07/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：橙色椭圆不再圈二维的点，而是圈在**横轴（Computer）**上点的"脚下"那一小段区间。说明框：**Cluster 1 (e.g. Middle Score in Computer)**。也就是说，把所有点**投影 (project)** 到 Computer 这一维上，它们全落在中间一小段——在子空间 $\{\text{Computer}\}$ 里形成一个簇。

!!! note "前置知识：投影 (projection)"
    把一个点"投影到某个子空间"，就是**只保留该子空间里的那些坐标，丢掉其他坐标**。
    
    - Raymond $(50,40)$ 投影到 $\{\text{Computer}\}$：得到 $50$；投影到 $\{\text{History}\}$：得到 $40$。
    - 三维点 $(a,b,c)$ 投影到前两维：得到 $(a,b)$。
    
    一个 $k$ 维子空间去掉一个维度得到的 $(k-1)$ 维子空间，叫它的一个 **$(k-1)$ 维投影 (projection)**。$k$ 维子空间共有 $k$ 个 $(k-1)$ 维投影。这个说法在第 14 页和第 47 页的性质里会反复出现。

投影后：Raymond → 50，Louis → 60，Wyman → 40，……都在 40–60 左右，一个很窄的区间，所以是一个簇。

### Slide 7 · 投影到 History 维度：没有簇 { #s7 }

![L07 Slide 7](../assets/slides/L07/s007.jpg){ .slide loading=lazy }

**这一页在说什么**：这次椭圆圈在**纵轴（History）**上。说明框：**No Cluster! The data points span along history dimension.**——投影到 History 后，点从低分一直铺到高分（40、45、95……），没有哪一段特别密集，所以在子空间 $\{\text{History}\}$ 里**没有簇**。

底部绿色框给出本章的正式问题：

> **Problem: to find all clusters in the subspace (i.e. some of the dimensions)**
> 找出所有存在于子空间（即部分维度）中的簇。

**小结前 7 页的逻辑**：

| 子空间 | 投影后点的分布 | 有没有簇 |
|---|---|---|
| $\{\text{Computer},\text{History}\}$（全空间） | 竖直长条，被 History 拉散 | 全空间聚类很难把它当成紧凑的簇 |
| $\{\text{Computer}\}$ | 挤在 40–60 | **有**（Middle Score in Computer） |
| $\{\text{History}\}$ | 从低铺到高 | **没有** |

!!! tip "考点"
    简答题"What is subspace clustering? How is it different from traditional clustering?" 标准答法：
    
    - *Traditional clustering finds clusters in the **full space**, i.e., using all dimensions.*
    - *Subspace clustering finds clusters that exist in **subspaces**, i.e., in a subset of the dimensions. A cluster may be compact in some dimensions (e.g., Computer) but spread out in the other dimensions (e.g., History), so it cannot be found in the full space.*
    - *Problem: to find all clusters in all subspaces.*

### Slide 8 · 为什么要子空间聚类：应用 { #s8 }

![L07 Slide 8](../assets/slides/L07/s008.jpg){ .slide loading=lazy }

**这一页在说什么**：标题 "Why Subspace Clustering?"，第一层 "Clustering for Understanding"（聚类是为了**理解**数据），列出应用：

| 领域 | 课件原文 | 子空间的味道（本站补充举例） |
|---|---|---|
| 生物 Biology | Group different species（物种分组） | 物种有成千上万个基因/特征，某一类物种往往只在一小部分基因上相似 |
| 心理与医学 Psychology and Medicine | Group medicine（药物/病例分组） | 某类病人只在若干项指标上表现一致 |
| 商业 Business | Group different customers for marketing（客户分群做营销） | 一群客户只在"年龄 + 收入"上相近，其他属性五花八门 |
| 网络 Network | Group different types of traffic patterns（流量模式分组） | 某类攻击流量只在某几个特征（端口、包大小）上相同 |
| 软件 Software | Group different programs for data analysis（程序分组） | 程序只在部分特征上相似 |

**为什么**：这些领域的数据都是**高维**的，而有意义的群体只在部分维度上相似，所以需要子空间聚类。这一页是概念性的，考试一般不会单独考。

### Slide 9 · 维度灾难 (Curse of Dimensionality) { #s9 }

![L07 Slide 9](../assets/slides/L07/s009.jpg){ .slide loading=lazy }

**这一页在说什么**

- **When the number of dimensions increases, the distance between any two points is nearly the same.**（维度增加时，任意两点之间的距离几乎一样。）
- 说明框：**Surprising results!**（很反直觉！）
- 黄色框：**This is the reason why we need to study subspace clustering.**（这就是要研究子空间聚类的原因。）

**为什么这会毁掉聚类**：聚类的本质是"簇内近、簇间远"。如果所有点对的距离都差不多，就分不出谁近谁远，基于距离的聚类（k-means 等）就失效了。

!!! info "直观理解（补充：用数字感受距离集中）"
    设点的每个坐标都在 $[0,1]$ 上均匀随机。可以算出：两点在**一维**上的差的平方 $(X-Y)^2$ 均值是 $1/6$、方差是 $7/180$。$d$ 维平方距离是 $d$ 个这样的独立项相加，所以均值 $=d/6$，标准差 $=\sqrt{7d/180}$。"波动相对于均值有多大"：
    
    | 维数 $d$ | 平方距离均值 $d/6$ | 标准差 $\sqrt{7d/180}$ | 相对波动（标准差 / 均值） |
    |---|---|---|---|
    | 2 | 0.333 | 0.279 | 0.84 |
    | 10 | 1.667 | 0.624 | 0.37 |
    | 100 | 16.67 | 1.97 | 0.12 |
    | 1000 | 166.7 | 6.24 | 0.037 |
    
    相对波动按 $1/\sqrt{d}$ 缩小：$d=1000$ 时标准差只有均值的约 3.7%，绝大多数点对的平方距离都挤在均值附近很窄的范围里——"最近的点"和"最远的点"几乎一样远。文献中常写成（补充）：
    
    $$
    \lim_{d\to\infty}\frac{\text{dist}_{\max}-\text{dist}_{\min}}{\text{dist}_{\min}}=0
    $$
    
    **子空间聚类的解药**：只在少数相关维度上算距离，无关维度不再往距离里加噪声，"近"和"远"的对比又回来了。

!!! tip "考点"
    "Why do we need subspace clustering?" 标准答法：
    
    *Curse of dimensionality: when the number of dimensions increases, the distance between any two points becomes nearly the same, so clustering in the full space is not meaningful. Besides, clusters may exist only in some of the dimensions (a subspace), while the other dimensions are irrelevant and spread the points out. Therefore we find clusters in subspaces.*


!!! quote "2026 课上老师补充（30 Sept）"
    **维度灾难的黑板例子。** 老师画了一张学生成绩表（右边还有很多列，用 "…" 表示）：

    | | Computer | Chinese | … |
    |---|---|---|---|
    | Ray | 100 | 70 | |
    | Peter | 95 | 5 | |
    | Mary | 40 | 71 | |

    $$
    \text{dist(Ray, Peter)}=\sqrt{(100-95)^2+(70-5)^2+\cdots}=\text{large}\ (=10{,}000)
    $$

    $$
    \text{dist(Ray, Mary)}=\sqrt{(100-40)^2+(70-71)^2+\cdots}=\text{large}\ (=10{,}005)
    $$

    其中 $(70-5)^2$ 被绿笔圈出，标注 "large"。旁边画了一个**以 Ray 为圆心的圆**，Chris、Peter、Mary、John 都落在圆周上，从 Ray 出发的箭头分别标着 **10,000**（到 Peter）和 **10,005**（到 Mary）。

    **老师想说明什么（解读）**

    - Ray 和 Peter 的差别主要在 Chinese（70 vs 5），Ray 和 Mary 的差别主要在 Computer（100 vs 40）。每多一列，距离公式根号里就多一项平方差。列一多，每一对学生总会在**某些**科目上差很多，于是所有距离都变得"很大"。
    - 更糟的是，这些距离**几乎一样大**（10,000 vs 10,005）：所有同学都落在以 Ray 为圆心的"同一个圆"上，分不出谁离 Ray 近、谁离 Ray 远。这就是第 9 页说的 *the distance between any two points is nearly the same*。
    - 全空间里"近 / 远"失去意义，基于距离的聚类就失效了。但如果**只看 Computer 这一维**，Ray（100）和 Peter（95）只差 5 分，非常接近，簇又出现了。这就是要做**子空间聚类**的原因。
    - 10,000 和 10,005 是老师随手写的示意数字，不是用表里两列算出来的（只用这两列，$\sqrt{5^2+65^2}\approx 65.2$，$\sqrt{60^2+1^2}\approx 60.0$）。

    **英文表述**：*When the number of dimensions is large, the distance between any two points becomes large and nearly the same (e.g., 10,000 vs 10,005), so we cannot tell which points are close. Clustering in the full space becomes meaningless, which is why we study subspace clustering.*

### Slide 10 · 三类子空间聚类方法 { #s10 }

![L07 Slide 10](../assets/slides/L07/s010.jpg){ .slide loading=lazy }

**这一页在说什么**：列出本章三种方法，并用橙色虚线圈出第一个（马上要讲）：

1. **Dense Unit-based Method**（基于稠密单元的方法）——第 11–21 页；
2. **Entropy-Based Method**（基于熵的方法）——第 22–52 页；
3. **Transformation-Based Method**（基于变换的方法，即 KL 变换）——第 53–95 页。

!!! info "补充：这些方法的出处"
    - 稠密单元法对应经典算法 **CLIQUE**（Agrawal 等，SIGMOD 1998）；
    - 熵方法对应 **ENCLUS**（Cheng、Fu、Zhang，KDD 1999）；
    - 变换法用的 Karhunen–Loève 变换和 PCA（主成分分析）是同一套数学。
    
    考试只需按课件的名称作答，不要求记算法原名。

---

## 方法一：基于稠密单元的方法 (Dense Unit-based Method) { #sec-1-dense-unit-method }

### Slide 11 · 稠密单元 (Dense Unit) 的定义 { #s11 }

![L07 Slide 11](../assets/slides/L07/s011.jpg){ .slide loading=lazy }

**这一页在说什么**

定义（绿色框）：**Dense unit: a unit if the fraction of data points contained in it is at least a threshold, T.**——一个单元里的数据点**占全部数据的比例**至少为阈值 $T$，就叫**稠密单元**。"fraction" 一词被圈出，旁注 **Density**：这个比例就是单元的**密度 (density)**。

下面是一个 Age（横轴，6 个区间）× Income（纵轴，4 个区间）的网格，共 $6\times 4=24$ 个单元，里面撒了一些点。说明框：**If T = 20%, these three units are dense.**（T = 20% 时，圈出的这三个单元是稠密的。）

!!! note "前置知识：网格与单元 (grid, unit)"
    - 把每个维度的取值范围切成若干个**等长区间**（例如 Age 切成 6 段、Income 切成 4 段）。
    - 在一个 $k$ 维子空间里，每一维各取一个区间，它们的"交叉格子"叫一个 **单元 (unit)**，也叫 cell。二维里就是一个小方格，一维里就是一个区间。
    - 本例：二维子空间 $\{\text{Age},\text{Income}\}$ 有 $6\times 4=24$ 个单元；一维子空间 $\{\text{Age}\}$ 有 6 个单元，$\{\text{Income}\}$ 有 4 个单元。
    - 单元的密度：
    
    $$
    \text{density}(u)=\frac{\text{number of points in }u}{N}
    $$
    
    其中 $N$ 是数据点总数。$u$ 是稠密单元 $\iff\text{density}(u)\ge T$。

**手算核对：为什么恰好是这三个单元？**

先给格子命名（命名方式取自第 17 页）：Age 从左到右 A1–A6，Income 从上到下 I1–I4。数图中每个格子的点数：

| Income（行）/ Age（列） | A1 | A2 | A3 | A4 | A5 | A6 | 行合计 |
|---|---|---|---|---|---|---|---|
| I1（最上） | 0 | 0 | 0 | **2** | 0 | 0 | 2 |
| I2 | 1 | 0 | 0 | 0 | 0 | 1 | 2 |
| I3 | 0 | 0 | **2** | **3** | 1 | 0 | 6 |
| I4（最下） | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 列合计 | 1 | 0 | 2 | 5 | 1 | 1 | **10** |

- 总点数 $N=10$，$T=20\%$，所以稠密要求点数 $\ge 0.2\times 10=2$。
- 达到 2 个点的格子：(A4, I1) 有 2 点 → 20%；(A3, I3) 有 2 点 → 20%；(A4, I3) 有 3 点 → 30%。**正好三个**，与课件一致。
- 其余非空格子都只有 1 个点（10%），不稠密。

!!! warning "易错点"
    - 定义是 **at least**，即 $\ge T$：恰好 20% 的 (A4, I1)、(A3, I3) 也算稠密。
    - 阈值是**比例**不是个数：总点数 $N$ 变了，需要的点数 $T\times N$ 也跟着变。
    - (A3, I3) 左下角那个点很靠近 A2/A3 的分界线，读图时要看清它落在哪一格（它在 A3 内）。

### Slide 12 · 簇 (Cluster) = 最大的连通稠密单元集合 { #s12 }

![L07 Slide 12](../assets/slides/L07/s012.jpg){ .slide loading=lazy }

**这一页在说什么**

定义（绿色框）：**Cluster: a maximal set of connected dense units in k-dimensions.**——在 $k$ 维子空间里，一个簇是**相互连通的稠密单元**组成的**最大**集合。

同一张图上：

- 下方说明框：**If T = 20%, these two units form a cluster.**——(A3, I3) 和 (A4, I3) 左右相邻（共用一条边），连在一起，构成**一个簇**；
- 上方说明框：**This unit forms another cluster.**——(A4, I1) 和其他稠密单元都不相邻（它下面的 (A4, I2) 是 0 个点，不稠密，隔断了），自己单独构成**另一个簇**。

所以二维子空间 $\{\text{Age},\text{Income}\}$ 里有 **2 个簇**：$\{(A3,I3),(A4,I3)\}$ 和 $\{(A4,I1)\}$。

底部黄色框提出两个问题（"problem" 一词被圈出）：

1. **The problem is to find which sub-spaces contain dense units.**（第一个问题：哪些子空间含有稠密单元？）
2. **The second problem is to find clusters from each sub-space containing dense units.**（第二个问题：在每个含稠密单元的子空间里把簇找出来。）

!!! info "补充：'连通 (connected)' 和 '最大 (maximal)' 的精确含义"
    - **直接相连**：两个 $k$ 维单元有一个**公共面 (common face)**——在其中 $k-1$ 个维度上区间完全相同，在剩下那 1 个维度上区间相邻。二维里就是"上下或左右挨着、共用一条边"。只在角上碰到（对角相邻）**不算**直接相连（CLIQUE 原论文的定义）。
    - **连通**具有传递性：u1 与 u3 连通、u3 与 u2 连通，则 u1 与 u2 连通（中间经过的都是稠密单元）。
    - **最大 (maximal)**：不能再往这个集合里加入任何与之连通的稠密单元。
    - 等价的图论说法：把稠密单元当作图的节点，"共用一个面"连一条边，那么**每个簇 = 图的一个连通分量 (connected component)**，可用 DFS/BFS 找出。

!!! tip "考点"
    英文定义要会默写：
    
    - *A unit is **dense** if the fraction of data points contained in it is at least a threshold $T$.*
    - *A **cluster** is a maximal set of connected dense units in $k$ dimensions.*

### Slide 13 · 稠密单元法的两大步骤 { #s13 }

![L07 Slide 13](../assets/slides/L07/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：把上一页的两个问题变成算法的两个步骤（"Step 1" 被圈出，表示先讲第一步）：

- **Step 1: Identify sub-spaces that contain dense units.**（找出含有稠密单元的子空间——实际做法是找出所有子空间里的所有稠密单元。）
- **Step 2: Identify clusters in each sub-spaces that contain dense units.**（在每个这样的子空间里，把稠密单元连成簇。）

Step 1 是难点（子空间个数是指数级的），第 14–19 页专门讲；Step 2 相对简单（找连通分量），见第 20–21 页。

### Slide 14 · Step 1 的关键性质：向下封闭 { #s14 }

![L07 Slide 14](../assets/slides/L07/s014.jpg){ .slide loading=lazy }

**这一页在说什么**

右上黄色框设定任务：**Suppose we want to find all dense units (e.g., dense units with density >= 20%)**——找出所有密度 $\ge 20\%$ 的稠密单元。

**Property（性质）**：**If a set S of points is a cluster in a k-dimensional space, then S is also part of a cluster in any (k−1)-dimensional projections of the space.**——如果点集 $S$ 在某个 $k$ 维空间里是一个簇，那么在这个空间的**任何一个** $(k-1)$ 维投影里，$S$ 也是某个簇的**一部分**。

**为什么成立（推导）**

先看最基本的一块——稠密单元。设 $u=I_1\times I_2\times\cdots\times I_k$ 是一个 $k$ 维单元（$I_j$ 是第 $j$ 维上的一个区间），把它投影到前 $k-1$ 维得到单元 $u'=I_1\times\cdots\times I_{k-1}$。任何落在 $u$ 里的点 $(p_1,\dots,p_k)$ 一定满足 $p_1\in I_1,\dots,p_{k-1}\in I_{k-1}$，所以也落在 $u'$ 里。因此

$$
\text{count}(u')\ge\text{count}(u)\quad\Rightarrow\quad\frac{\text{count}(u')}{N}\ge\frac{\text{count}(u)}{N}\ge T
$$

即：**$k$ 维单元稠密 $\Rightarrow$ 它的每个 $(k-1)$ 维投影单元都稠密**。（丢掉的是哪一维都一样，所以对"任何"投影都成立。）

再看簇：$S$ 由若干相连的稠密单元组成，每个单元投影后仍是稠密单元；两个共用一个面的单元投影后，要么变成同一个单元，要么仍然共用一个面，所以投影后仍然连通，落在同一个簇里。之所以说"**part of**（一部分）"，是因为投影后的那个簇可能还包含**别的点**（在 $k$ 维里属于别的单元、投影后挤进同一区间的点），所以 $S$ 不一定恰好等于投影后的簇。

!!! info "直观理解：这就是 Apriori 性质的翻版"
    L02 的 Apriori 性质：*If an itemset is frequent, all of its subsets are frequent.*（频繁项集的子集都频繁。）
    
    这里：*If a $k$-dimensional unit is dense, all of its $(k-1)$-dimensional projections are dense.*
    
    更有用的是它的**逆否命题**（用来剪枝）：**只要某个 $(k-1)$ 维投影单元不稠密，这个 $k$ 维单元就不可能稠密**，根本不用去数它里面的点。

!!! warning "易错点"
    这个性质**只能往下推，不能往上推**：所有投影都稠密，$k$ 维单元**不一定**稠密。第 15 页的例子里，A3 稠密、I1 也稠密，但 (A3, I1) 一个点也没有。所以候选单元最后**一定要去数点**确认。

### Slide 15 · 把点投影到每一维：一维稠密单元 { #s15 }

![L07 Slide 15](../assets/slides/L07/s015.jpg){ .slide loading=lazy }

**这一页在说什么**

在二维网格的上方和左边各加了一条数轴：上方是所有点在 **Age** 轴上的投影，左边是在 **Income** 轴上的投影，数轴上的刻度把它们切成和网格一样的区间。

- 上方说明框：**If T = 20%, these two units are dense.**——Age 上有 2 个稠密区间（圈出的两段）；
- 下方说明框：**If T = 20%, these three units are dense.**——Income 上有 3 个稠密区间（圈出的三段）。

**手算核对（用第 11 页的表做行、列求和）**

Age 方向（列合计）：

| Age 区间 | A1 | A2 | A3 | A4 | A5 | A6 | 合计 |
|---|---|---|---|---|---|---|---|
| 点数 | 1 | 0 | 2 | 5 | 1 | 1 | 10 |
| 密度 | 10% | 0% | 20% | 50% | 10% | 10% | 100% |
| 稠密？ | ✗ | ✗ | ✓ | ✓ | ✗ | ✗ | |

Income 方向（行合计）：

| Income 区间 | I1 | I2 | I3 | I4 | 合计 |
|---|---|---|---|---|---|
| 点数 | 2 | 2 | 6 | 0 | 10 |
| 密度 | 20% | 20% | 60% | 0% | 100% |
| 稠密？ | ✓ | ✓ | ✓ | ✗ | |

（A4 列：I1 行 2 点 + I3 行 3 点 = 5 点；I3 行：A3 的 2 点 + A4 的 3 点 + A5 的 1 点 = 6 点。）

**和第 14 页性质对照**：三个二维稠密单元的投影都稠密——(A3, I3) → A3 ✓、I3 ✓；(A4, I1) → A4 ✓、I1 ✓；(A4, I3) → A4 ✓、I3 ✓。性质成立。

**反过来不成立的例子**：I2 在一维里是稠密的（2 个点，20%），但这两个点在二维里分别落在 (A1, I2) 和 (A6, I2)，各只有 10%，所以 I2 这一行没有任何二维稠密单元。这正是"一维稠密 ⇏ 二维稠密"。

### Slide 16 · 用 Apriori 思路求解 Step 1 { #s16 }

![L07 Slide 16](../assets/slides/L07/s016.jpg){ .slide loading=lazy }

**这一页在说什么**：**We can make use of apriori approach to solve the problem.**——既然有了第 14 页的向下封闭性质，就可以直接套用 Apriori：先找一维稠密单元，再用它们拼出二维候选，再数点筛出二维稠密单元，如此逐层往上。

!!! note "前置知识：Apriori 算法回顾（L02）"
    - **项 (item)**、**项集 (itemset)**；$k$ 项集含 $k$ 个项。
    - **支持度 (support)**：包含该项集的交易所占比例；支持度 $\ge$ min_sup 的叫**频繁 (frequent)**。
    - **Apriori 性质**：频繁项集的所有子集都频繁 ⇔ 只要有一个子集不频繁，它本身就不频繁。
    - 逐层算法：$L_1\to C_2\to L_2\to C_3\to L_3\to\cdots$
        - **候选生成 (candidate generation)** = **连接 (join)** + **剪枝 (prune)**：把两个前 $k-2$ 项相同的 $(k-1)$ 项频繁集连接成 $k$ 项候选；若候选的某个 $(k-1)$ 子集不在 $L_{k-1}$ 中，就剪掉。
        - **计数 (counting)**：扫描数据库，数每个候选的支持度，留下频繁的得到 $L_k$。
    - 直到 $L_k$ 为空为止。

**对应关系表（核心）**

| Apriori（关联规则） | 稠密单元法 |
|---|---|
| 项 (item) | 一个一维单元：某个维度上的某个区间，如 A3、I1 |
| $k$ 项集 | $k$ 维单元：从 $k$ 个**不同**维度各取一个区间，如 A3I3 |
| 支持度 | 单元的密度（点数 / $N$） |
| min_sup | 阈值 $T$ |
| 频繁 | 稠密 |
| Apriori 性质 | 第 14 页的性质 |
| $L_k$ / $C_k$ | $k$ 维稠密单元集合 / $k$ 维候选单元集合 |

!!! warning "易错点"
    和购物篮不同的一点：**同一维度的两个区间不能连接**。例如 A3 和 A4 都是 Age 的区间，一个点的年龄不可能既在 A3 又在 A4，"A3A4"根本不是一个合法单元。连接时必须来自不同维度。


!!! quote "2026 课上老师补充（30 Sept）"
    **子空间聚类背后的 Apriori 性质。** 老师先把 L02 的 Apriori 性质重新写了一遍：

    > if X (itemset of size k) is freq.
    >
    > X' (any proper subset of X) is freq.

    其中 "any proper subset of X" 被红笔圈出，旁注："**proper itemset of X with size k−1**"。

    **逐句解释**

    - **proper subset（真子集）**：$X'\subseteq X$ 且 $X'\neq X$。例如 $X=\{a,b,c\}$ 的真子集有 $\{a,b\},\{a,c\},\{b,c\},\{a\},\{b\},\{c\}$（以及空集）。
    - 红笔旁注的意思：**剪枝时只需要检查大小为 $k-1$ 的子集**。更小的子集一定包含在某个 $(k-1)$ 子集里，而 $L_{k-1}$ 里的每个项集在上一层已经保证了它的子集都频繁，所以不用重复检查。
    - 这条性质就是第 14 页 Property 的"购物篮版本"。对应关系：

    | L02 Apriori | 稠密单元法（第 14–19 页） | 熵方法（第 47–51 页） |
    |---|---|---|
    | 大小为 $k$ 的项集 | $k$ 维单元 | $k$ 维子空间 |
    | frequent | dense（密度 $\ge T$） | good clustering（$H\le\omega$） |
    | 大小为 $k-1$ 的真子集 | $(k-1)$ 维投影单元 | $(k-1)$ 维投影子空间 |

    正因为有这条向下封闭性质，稠密单元和子空间都可以像频繁项集一样**逐层**生成：先 Join、再 Prune、最后 Counting。

    **英文表述**：*Apriori property: if an itemset $X$ of size $k$ is frequent, then every proper subset of $X$ (in particular, every subset of size $k-1$) is frequent. Similarly, if a $k$-dimensional unit is dense, then each of its $(k-1)$-dimensional projections is also dense, so we can generate dense units level by level with an Apriori-like algorithm.*

### Slide 17 · 给区间命名：一维稠密单元 L1 { #s17 }

![L07 Slide 17](../assets/slides/L07/s017.jpg){ .slide loading=lazy }

**这一页在说什么**：把 Age 的 6 个区间从左到右命名为 **A1–A6**，Income 的 4 个区间从上到下命名为 **I1–I4**。黄色框给出结论：

- **With respect to dimension Age, A3 and A4 are dense units.**
- **With respect to dimension Income, I1, I2 and I3 are dense units.**

这就是 Apriori 的第一层：

$$
L_1=\{A3,\ A4,\ I1,\ I2,\ I3\}
$$

（核对见第 15 页的两张表：A3 = 20%，A4 = 50%；I1 = 20%，I2 = 20%，I3 = 60%，都 $\ge 20\%$。）

### Slides 18–19 · Apriori 流程：L1 → C2 → L2 → C3 → L3 { #s18 }
<span id="s19"></span>

![L07 Slide 19](../assets/slides/L07/s019.jpg){ .slide loading=lazy }

??? abstract "查看第 18–19 页原图（逐步展示）"
    ![L07 Slide 18](../assets/slides/L07/s018.jpg){ .slide loading=lazy }
    ![L07 Slide 19](../assets/slides/L07/s019.jpg){ .slide loading=lazy }

**这两页在说什么**

- **第 18 页**：标题改成 "Apriori"，右边画出流程图：
    - $L_1$ →（**2-dimensional Dense Unit Generation**：Candidate Generation）→ $C_2$ →（Dense Unit Generation）→ $L_2$
    - $L_2$ →（**3-dimensional Dense Unit Generation**：Candidate Generation）→ $C_3$ →（Dense Unit Generation）→ $L_3$ → …
- **第 19 页**：在流程图上加了两个说明：**Candidate Generation** 包括 **1. Join Step（连接）2. Prune Step（剪枝）**；**Dense Unit Generation** 就是 **Counting Step（计数）**。

```text
 L1 (1维稠密单元)
   |  Candidate Generation = Join + Prune
   v
 C2 (2维候选单元)
   |  Dense Unit Generation = Counting (扫描数据数点)
   v
 L2 (2维稠密单元)
   |  Candidate Generation = Join + Prune
   v
 C3 (3维候选单元)
   |  Counting
   v
 L3 ... 直到 Lk 为空
```

!!! example "手算演示：用本例数据跑一遍 Apriori（T = 20%，N = 10，需 ≥ 2 点）"
    **第 1 层**：$L_1=\{A3,A4,I1,I2,I3\}$（第 17 页）。
    
    **Join（生成 $C_2$）**：两个一维单元只要来自**不同维度**就可以连接。$L_1$ 中任取两个共 $\binom{5}{2}=10$ 对，去掉同维的 A3–A4（1 对）以及 I1–I2、I1–I3、I2–I3（3 对），剩 $10-1-3=6$ 个候选：
    
    $$
    C_2=\{A3I1,\ A3I2,\ A3I3,\ A4I1,\ A4I2,\ A4I3\}
    $$
    
    **Prune**：每个候选的一维投影（如 A3I1 → A3、I1）都在 $L_1$ 中，所以一个也剪不掉。
    
    **Counting**：扫描数据，数每个候选格子里的点：
    
    | 候选 | 点数 | 密度 | 稠密？ |
    |---|---|---|---|
    | A3I1 | 0 | 0% | ✗ |
    | A3I2 | 0 | 0% | ✗ |
    | A3I3 | 2 | 20% | ✓ |
    | A4I1 | 2 | 20% | ✓ |
    | A4I2 | 0 | 0% | ✗ |
    | A4I3 | 3 | 30% | ✓ |
    
    $$
    L_2=\{A3I3,\ A4I1,\ A4I3\}
    $$
    
    **第 3 层**：本例只有 Age、Income 两个维度，不存在三维单元，$C_3=\varnothing$，算法结束。
    
    **省了多少**：暴力法要数全部 $6\times 4=24$ 个二维格子；Apriori 只数了 6 个候选。A1、A2、A5、A6 列和 I4 行在一维就被淘汰，它们所在的 18 个二维格子都没碰。
    
    **回答"哪些子空间含有稠密单元"**：$\{\text{Age}\}$（A3、A4）、$\{\text{Income}\}$（I1、I2、I3）、$\{\text{Age},\text{Income}\}$（A3I3、A4I1、A4I3）。

!!! example "补充：三维时 Join / Prune 怎么做（本站自拟小例子）"
    设还有第三个维度 Height（区间 H1、H2…），维度顺序固定为 Age < Income < Height，并假设
    
    $L_2=\{A3I3,\ A4I3,\ A3H2,\ I3H2,\ A4H1\}$。
    
    - **Join**：两个二维单元的**第一个（维度, 区间）相同**、最后一个维度不同时才连接。
        - A3I3 与 A3H2：首项都是 A3，末维 Income ≠ Height → 得到 **A3I3H2**；
        - A4I3 与 A4H1：首项都是 A4 → 得到 **A4I3H1**；
        - A3I3 与 A4I3 首项不同（A3 ≠ A4），不连接。
    - **Prune**：检查每个候选的全部 3 个二维投影是否都在 $L_2$：
        - A3I3H2 → A3I3 ✓、A3H2 ✓、I3H2 ✓ → **保留**；
        - A4I3H1 → A4I3 ✓、A4H1 ✓、I3H1 ✗ → **剪掉**（不用数点就知道它不可能稠密）。
    - 所以 $C_3=\{A3I3H2\}$，再扫描数据数点决定它是否进入 $L_3$。

!!! tip "考点"
    计算题常见问法："Given the grid and $T$, find all dense units using the Apriori approach. Show $L_1$, $C_2$, $L_2$, …"。答题要点：
    
    1. 先分别对每一维投影，数每个区间的点，得 $L_1$；
    2. Candidate generation: *join* dense units from **different** dimensions, then *prune* candidates having a non-dense $(k-1)$-dimensional projection；
    3. Counting step: scan the data, count the points in each candidate, keep those with density $\ge T$；
    4. 重复直到没有新的候选。

### Slide 20 · 进入 Step 2 { #s20 }

![L07 Slide 20](../assets/slides/L07/s020.jpg){ .slide loading=lazy }

与第 13 页内容相同，只是这次圈出的是 **Step 2: Identify clusters in each sub-spaces that contain dense units**。Step 1 已经找到每个子空间的稠密单元，下一页把它们连成簇。

### Slide 21 · Step 2：在子空间里把稠密单元连成簇 { #s21 }

![L07 Slide 21](../assets/slides/L07/s021.jpg){ .slide loading=lazy }

**这一页在说什么**

在二维子空间 $\{\text{Age},\text{Income}\}$ 里，$L_2=\{A3I3,A4I1,A4I3\}$ 被分成两个簇：

- **Cluster 1: (A3 or A4) and I3**。A3I3 和 A4I3 左右相邻、共用一条边 → 连通 → 同一个簇。举例取值 A3 = 16–20 岁、A4 = 21–25 岁、I3 = 20k–25k，于是 **Cluster 1: Age = 16–25 and Income = 20k–25k**（两个相邻 Age 区间合并成 16–25）。
- **Cluster 2: A4 and I1**。A4I1 与另外两个都不相邻（中间 A4I2 不稠密），单独成簇。举例 A4 = 21–25、I1 = 10k–15k，于是 **Cluster 2: Age = 21–25 and Income = 10k–15k**。

左下黄色框重复了 Step 1 的一维结果：Age 上 A3、A4 稠密；Income 上 I1、I2、I3 稠密。

**为什么簇要写成区间条件**：簇最终要给人看，"年龄 16–25 且收入 20k–25k 的人是一群"比"格子 A3I3 和 A4I3"好理解得多。英文写法：*Cluster 1: $(16\le\text{Age}\le 25)\wedge(20\text{k}\le\text{Income}\le 25\text{k})$*。

!!! example "按定义补全：每个含稠密单元的子空间里的簇"
    Step 2 要求"在**每个**含稠密单元的子空间里找簇"。课件只画了二维的，按同一定义把一维的也补上（一维里"相邻"就是区间首尾相接）：
    
    | 子空间 | 稠密单元 | 连通情况 | 簇 |
    |---|---|---|---|
    | $\{\text{Age}\}$ | A3, A4 | A3 与 A4 相邻 | 1 个：$\{A3,A4\}$，即 Age 16–25 |
    | $\{\text{Income}\}$ | I1, I2, I3 | I1–I2、I2–I3 依次相邻 | 1 个：$\{I1,I2,I3\}$ |
    | $\{\text{Age},\text{Income}\}$ | A3I3, A4I3, A4I1 | A3I3–A4I3 相邻；A4I1 孤立 | 2 个：$\{A3I3,A4I3\}$、$\{A4I1\}$ |

!!! warning "易错点"
    - A4I1 和 A4I3 在同一列，但中间隔着**不稠密**的 A4I2，所以**不连通**，是两个簇。
    - 课件的举例取值里，I1（图中最上面一行）= 10k–15k、I3 = 20k–25k，意味着收入是"从上往下递增"，和常见的"纵轴向上递增"相反。这只是举例时的随意取值，不影响方法；考试按题目给的区间写即可。

---


### ✍️ 练习 · 2026 课堂练习 Ex.4 Q1 · 稠密单元法：找含稠密单元的子空间与簇 { #EX26-30Sept-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q1（30 Sept 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 11](#s11)、[Slide 12](#s12)、[Slide 14](#s14)、[Slides 18–19](#s18)、[Slide 21](#s21)

!!! question "题目（原文）"
    **Q1 Density-Based Subspace Clustering**

    Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40.
    Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.

    Consider the density-based subspace clustering. Let the density threshold be 40%.

    (a) Find all subspaces containing the dense units.

    (b) Identify clusters in each subspace containing dense units

??? success "分步解析与答案"
    **思路**：这是第 11–21 页稠密单元法的完整演练，分两大步。**Step 1**（第 14–19 页）：用 Apriori 逐层找出每个子空间里的稠密单元，得到 (a)。**Step 2**（第 21 页）：在每个含稠密单元的子空间里，把相邻的稠密单元连成簇，得到 (b)。老师在黑板上用两种颜色区分两个层次：**红色 = 稠密单元 (dense unit)**，**绿色 = 子空间 (subspace)**。(a) 问的是子空间，(b) 问的是簇，别混在一起。

    **Step 0：把每个点映射到单元，算出阈值**

    每一维的区间：$[1,10]\to 1$，$[11,20]\to 2$，$[21,30]\to 3$，$[31,40]\to 4$。注意边界：11 属于第 2 个区间，21 属于第 3 个区间。

    | 编号 | 点 $(X,Y,Z)$ | X 单元 | Y 单元 | Z 单元 |
    |---|---|---|---|---|
    | P1 | (11, 13, 5) | X2 | Y2 | Z1 |
    | P2 | (12, 11, 21) | X2 | Y2 | Z3 |
    | P3 | (11, 17, 27) | X2 | Y2 | Z3 |
    | P4 | (13, 14, 38) | X2 | Y2 | Z4 |
    | P5 | (22, 37, 36) | X3 | Y4 | Z4 |
    | P6 | (24, 31, 27) | X3 | Y4 | Z3 |
    | P7 | (25, 35, 21) | X3 | Y4 | Z3 |
    | P8 | (29, 34, 4) | X3 | Y4 | Z1 |
    | P9 | (35, 5, 4) | X4 | Y1 | Z1 |
    | P10 | (36, 6, 5) | X4 | Y1 | Z1 |

    阈值 = 40%，共 10 个点，所以一个单元**至少要有 $10\times 40\%=4$ 个点**（密度 $\ge 0.4$）才稠密。定义是 "at least"（第 11 页），恰好 0.4 也算稠密。

    **Step 1（Size 1）：一维稠密单元 $L_1$**

    逐维数点，密度 = 点数 / 10：

    | X 单元 | 包含的点 | 密度 | Y 单元 | 包含的点 | 密度 | Z 单元 | 包含的点 | 密度 |
    |---|---|---|---|---|---|---|---|---|
    | X1 | — | 0 | Y1 | P9, P10 | 0.2 | Z1 | P1, P8, P9, P10 | **0.4** |
    | X2 | P1–P4 | **0.4** | Y2 | P1–P4 | **0.4** | Z2 | — | 0 |
    | X3 | P5–P8 | **0.4** | Y3 | — | 0 | Z3 | P2, P3, P6, P7 | **0.4** |
    | X4 | P9, P10 | 0.2 | Y4 | P5–P8 | **0.4** | Z4 | P4, P5 | 0.2 |

    - 稠密单元（红）：X 上 $\{(X2),(X3)\}$；Y 上 $\{(Y2),(Y4)\}$；Z 上 $\{(Z1),(Z3)\}$。
    - 含稠密单元的一维子空间（绿）：$L_1=\{[X],[Y],[Z]\}$。

    **Step 1（Size 2）：二维稠密单元生成**

    *Candidate Generation（Join / Prune Step）*。子空间层面：$C_2=\{[X,Y],[X,Z],[Y,Z]\}$。单元层面：只用 $L_1$ 里的稠密单元，两两来自**不同维度**才能连接（第 16 页易错点）。每对维度各有 $2\times 2=4$ 个候选，它们的一维投影都在 $L_1$ 里，Prune 剪不掉任何一个。X1、X4、Y1、Y3、Z2、Z4 在一维就不稠密，所以由它们组成的二维单元连候选都不是。

    *Dense Unit Generation（Counting Step）*。扫描数据，数每个候选单元里的点（老师用红笔把密度写在每个候选旁边）：

    | 子空间 | 候选单元：密度（包含的点） | 稠密单元 $L_2$ |
    |---|---|---|
    | $[X,Y]$ | (X2, Y2)：**0.4**（P1–P4）；(X2, Y4)：0；(X3, Y2)：0；(X3, Y4)：**0.4**（P5–P8） | (X2, Y2)、(X3, Y4) |
    | $[X,Z]$ | (X2, Z1)：0.1（P1）；(X2, Z3)：0.2（P2, P3）；(X3, Z1)：0.1（P8）；(X3, Z3)：0.2（P6, P7） | 无 |
    | $[Y,Z]$ | (Y2, Z1)：0.1（P1）；(Y2, Z3)：0.2（P2, P3）；(Y4, Z1)：0.1（P8）；(Y4, Z3)：0.2（P6, P7） | 无 |

    所以含稠密单元的二维子空间只有一个：$L_2=\{[X,Y]\}$。

    **Step 1（Size 3）：三维**

    *Candidate Generation（Join Step）*：$C_3=\{\ \}$（空）。原因：唯一可能的三维子空间 $[X,Y,Z]$ 要求它的三个二维投影 $[X,Y]$、$[X,Z]$、$[Y,Z]$ 都含稠密单元（第 14 页性质），但 $[X,Z]$ 和 $[Y,Z]$ 一个稠密单元都没有。从单元层面看也一样：任何三维单元 (X?, Y?, Z?) 的投影 (X?, Z?) 都不稠密，所以不可能稠密。算法到此结束。

    **(a) 的答案**：含稠密单元的子空间 $=\{\{X\},\{Y\},\{Z\},\{X,Y\}\}$。

    **Step 2：(b) 在每个子空间里把稠密单元连成簇**

    簇 = 最大的**连通**稠密单元集合（第 12 页）；一维里"连通"就是两个区间首尾相接。

    | 子空间 | 稠密单元 | 是否相邻 | 簇（2026 课上答案） |
    |---|---|---|---|
    | $\{X\}$ | (X2), (X3) | X2 = [11, 20] 与 X3 = [21, 30] 相邻 | cluster 1：$X=[11,30]$ |
    | $\{Y\}$ | (Y2), (Y4) | 中间隔着空的 Y3，不相邻 | cluster 1：$Y\in[11,20]$；cluster 2：$Y\in[31,40]$ |
    | $\{Z\}$ | (Z1), (Z3) | 中间隔着空的 Z2，不相邻 | cluster 1：$Z\in[1,10]$；cluster 2：$Z\in[21,30]$ |
    | $\{X,Y\}$ | (X2, Y2), (X3, Y4) | X 方向相邻，但 Y2 与 Y4 不相邻，没有公共边 | cluster 1：$\{X=[11,20],\ Y=[11,20]\}$；cluster 2：$\{X=[21,30],\ Y=[31,40]\}$ |

    **最终答案**

    - (a) $\{X\}$、$\{Y\}$、$\{Z\}$、$\{X,Y\}$。
    - (b) $\{X\}$：1 个簇 $X\in[11,30]$；$\{Y\}$：2 个簇 $Y\in[11,20]$、$Y\in[31,40]$；$\{Z\}$：2 个簇 $Z\in[1,10]$、$Z\in[21,30]$；$\{X,Y\}$：2 个簇 $\{X\in[11,20],Y\in[11,20]\}$、$\{X\in[21,30],Y\in[31,40]\}$。

    **考场标准答法（English）**

    *Threshold $=10\times 40\%=4$ points.*

    *Size 1: X1 = 0, X2 = 0.4, X3 = 0.4, X4 = 0.2; Y1 = 0.2, Y2 = 0.4, Y3 = 0, Y4 = 0.4; Z1 = 0.4, Z2 = 0, Z3 = 0.4, Z4 = 0.2. Dense units: (X2), (X3), (Y2), (Y4), (Z1), (Z3). $L_1$ = {[X], [Y], [Z]}.*

    *Size 2 (candidate generation by join/prune, then counting): $C_2$ = {[X,Y], [X,Z], [Y,Z]}. For [X,Y]: (X2,Y2) = 0.4, (X2,Y4) = 0, (X3,Y2) = 0, (X3,Y4) = 0.4, so the dense units are (X2,Y2) and (X3,Y4). For [X,Z]: (X2,Z1) = 0.1, (X2,Z3) = 0.2, (X3,Z1) = 0.1, (X3,Z3) = 0.2, no dense unit. For [Y,Z]: (Y2,Z1) = 0.1, (Y2,Z3) = 0.2, (Y4,Z1) = 0.1, (Y4,Z3) = 0.2, no dense unit. $L_2$ = {[X,Y]}.*

    *Size 3: $C_3=\emptyset$, because [X,Z] and [Y,Z] contain no dense units.*

    *(a) The subspaces containing dense units are {X}, {Y}, {Z} and {X, Y}.*

    *(b) For {X}: X2 and X3 are connected, so cluster 1: X = [11, 30]. For {Y}: cluster 1: Y ∈ [11, 20]; cluster 2: Y ∈ [31, 40]. For {Z}: cluster 1: Z ∈ [1, 10]; cluster 2: Z ∈ [21, 30]. For {X, Y}: cluster 1: {X = [11, 20], Y = [11, 20]}; cluster 2: {X = [21, 30], Y = [31, 40]}.*

    **历年同题**：历年课堂练习 EX04 Q1（2019，题目一字不差）。当年的参考解答在 (b) 只列出了每个子空间的稠密单元，没有把相邻的 X2、X3 合并成一个簇。以本题 2026 课上的答案为准：要把簇写成区间。另外，[2020 Final Q8](../papers/final-2020.md#q8) 和 [2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(i) 用这同一组 10 个点，只问 {X, Y}、{X, Z} 是否含稠密单元，属于本题的一部分。

!!! warning "易错点"
    - **边界值**：11 在 [11, 20]（第 2 个单元），21 在 [21, 30]（第 3 个单元）。例如 (12, 11, 21) 是 (X2, Y2, Z3)，不是 Z2。
    - **阈值换算**：40% 是比例，要换成点数 $10\times 0.4=4$；"at least" 表示恰好 4 个点也算稠密。
    - **只连接稠密单元**：X1、X4 等不稠密的一维单元不参与二维候选；同一维的两个单元（如 X2、X3）不能连接成"二维单元"。
    - **(a) 要列出所有大小的子空间**，包括一维的 {X}、{Y}、{Z}，不能只写 {X, Y}。
    - **(b) 簇要合并相邻单元**：X2、X3 首尾相接，是 **1 个**簇 $X=[11,30]$；而 (X2, Y2) 与 (X3, Y4) 在 Y 方向不相邻，是 **2 个**簇。

### ✍️ 练习 · 2026 HW2 Q1 · 按数据分布划分区间的子空间聚类（函数 Generate） { #HW26-2-Q1 }

<span class="src src-hw26">2026 HW2 Q1</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 11](#s11)、[Slide 12](#s12)、[Slide 14](#s14)、[Slide 16](#s16)、[Slides 18–19](#s18)

!!! question "题目（原文）"
    Q1 [20 Marks]

    We are given $l$ attributes, namely A₁, A₂, …, A_l, and n data points. Suppose that $n = 2^k$ where k is a positive integer $\ge 2$. Given a data point x, we denote the value of attribute A for x to be x.A. Assume that two different data points have different attribute values for each attribute.

    In the density-based subspace clustering, we learnt that each (grid) unit can be represented by p intervals if we consider p attributes only where $p \le l$. "A₂=[1, 10], A₆=[21, 30]" is an example of the representation of a unit if we consider two attributes, A₂ and A₆. The number of attributes involved for this unit is 2. Besides, the length of the interval "A_i=[a, b]" is defined to be b-a where a and b are two real numbers. The volume of a unit is defined to be the product of the lengths of all intervals involved for this unit. Recall that in this density-based subspace clustering, we want to find all subspaces which contain dense units. Formally, given a subspace S in the result, there exists a unit such that the attributes involved for this unit are the attributes involved for S and this unit is dense.

    However, in this density-based subspace clustering, the length of each interval along an attribute is fixed. Motivated by this observation, we want to define some intervals with varying lengths along an attribute according to the data distribution. In this way, we can define a unit based on these intervals.

    According to the data, we can generate a set of intervals according to a function Generate (to be described). According to these intervals, we can define units. Before we describe function Generate, we give some concepts as follows.

    We split a set G of points into two parts according to an attribute A such that there exist four numbers y₁, y₂, y₃, y₄ ∈ A where

    - $y_1 < y_2 < y_3 < y_4$
    - $y_1 = \min_{x\in G} x.A$
    - y₂ is equal to the attribute value of a data point in G
    - y₃ is also equal to the attribute value of a data point in G
    - $y_4 = \max_{x\in G} x.A$
    - the total number of data points in G which attribute values on A are at most y₂ is equal to the total number of data points in G which attribute values on A are at least y₃
    - there are no data points in G which attribute values on A are greater than y₂ and smaller than y₃

    Let Left(G, A) be a set of data points in G which attribute values on A are at most y₂ (described above).
    Let Right(G, A) be a set of data points in G which attribute values on A are at least y₃ (described above).
    Let SplitValue(G, A) be $[(y_2-y_1)+(y_4-y_3)]/2$ (where y₁, y₂, y₃ and y₄ were described above).

    Now, we define a function Generate which takes a set G of data points as an input and outputs a set of intervals.

    ```text
    Function Generate(G)

        if |G| ≤ 4
            X ← ∅
            for each i ∈ [1, l] do
                y1 ← min_{x∈G} x.Ai
                y4 ← max_{x∈G} x.Ai
                interval_i ← [y1, y4]
                X ← X ∪ "Ai = interval_i"
        else
            Ai ← the attribute A which has the greatest value of SplitValue(G, A) (among all attributes)
            G_left ← Left(G, Ai)
            G_right ← Right(G, Ai)
            X_left ← Generate(G_left)
            X_right ← Generate(G_right)
            X ← X_left ∪ X_right
        return X
    ```

    (a) Is it possible that the intervals along a single attribute which are generated by function Generate are overlapping? Why?

    (b) Under this new definition of intervals, we have a new definition of "dense" as follows.
    Suppose that we define that a unit is dense if this unit contains at least 4 data points and there exists an interval of this unit where the length of this interval is smaller than or equal to a support threshold t where t is a non-negative real number and a user parameter. Can we still adopt the Apriori-like algorithm for finding all subsapces containing dense units? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (c) This part is independent of part (b).
    Under this new definition of intervals, we have a new definition of "dense" as follows.
    Suppose that we define that a unit is dense if this unit contains at least 4 data points and the volume of this unit is smaller than or equal to $t^s$ where t is a non-negative real number and a user parameter, and s is the number of attributes involved for this unit. Can we still adopt the Apriori-like algorithm for finding all subsapces containing dense units? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (d) What are the advantages of using this approach for subspace clustering compared with the density-based subspace clustering you learnt in class?

??? success "分步解析与答案"
    **先读懂题目：Generate 在做什么**

    课上的稠密单元法把每一维切成**固定长度**的区间（第 11 页），不管数据长什么样。本题改成**按数据分布**来切：

    1. **SplitValue**：对一组点 $G$ 和一个属性 $A$，把 $G$ 按 $A$ 的值从小到大排好，从正中间切开，左右两半点数相等。$y_1$、$y_2$ 是左半的最小值和最大值，$y_3$、$y_4$ 是右半的最小值和最大值。$\text{SplitValue}=\frac{(y_2-y_1)+(y_4-y_3)}{2}$ 是**左右两半各自宽度的平均值**（不是两半之间的空隙）。
    2. **递归切分**：若 $\lvert G\rvert>4$，选 SplitValue **最大**的属性 $A_i$，把 $G$ 切成 Left、Right 两半，分别递归。
    3. **叶子**：若 $\lvert G\rvert\le 4$，对**每个**属性 $A_i$ 生成区间 $[\min,\max]$（这组点在该属性上的范围）。所以每个叶子组相当于一个"量身定做"的盒子。
    4. 因为 $n=2^k$、$k\ge 2$，每次都恰好对半分（$2^k\to 2^{k-1}\to\cdots\to 4$），所以**每个叶子组正好 4 个点**。这也是 (b)(c) 里"at least 4 data points"的来由。

    **课上 Apriori-like 算法成立的前提（(b)(c) 的判断标准）**：第 14 页的向下封闭性质——如果一个 $k$ 维单元是稠密的，那么它的每个 $(k-1)$ 维投影单元也稠密（等价地：若子空间 $S$ 含稠密单元，则每个 $S'\subseteq S$ 也含稠密单元）。只要能举出一个反例"高维稠密、投影不稠密"，就**不能**用 Apriori 剪枝（否则会把真正的答案剪掉）。

    ---

    **(a) 官方答案：Yes.**

    考虑图 1 中的二维数据点（官方图的文字描述）：8 个点分成上下两组，每组 4 个点排成 2×2 的小方阵。上面一组 $X_2$ 值大、$X_1$ 偏左；下面一组 $X_2$ 值小、$X_1$ 向右错开一点，所以两组在 $X_1$ 方向上**部分重叠**，在 $X_2$ 方向上则隔得很开。

    ```text
     X2
      ^
      |   o   o          ┐
      |                  │ r（上组的 X2 区间）
      |   o   o          ┘
      |
      |
      |     o   o        ┐
      |                  │ s（下组的 X2 区间）
      |     o   o        ┘
      +-------------------> X1
          |-p-|            p：上组的 X1 区间
            |-q-|          q：下组的 X1 区间（与 p 部分重叠）
    ```

    按 Generate，先在 $X_2$ 上把两组分开（官方图的意图），每组 4 个点成为叶子，各自取 $[\min,\max]$，得到图 2 中的区间：$X_1: p$、$X_1: q$、$X_2: r$、$X_2: s$。**注意 p 和 q 是重叠的。**

    **为什么会重叠**：Generate 只在**被选来切分的那个属性**上保证左右两半不重叠（Left 的值都 $\le y_2$，Right 的值都 $\ge y_3$）。在**其他属性**上，每个叶子组独立地取自己的 $[\min,\max]$，不同组的范围完全可能交叉。

    !!! example "补充：一个能完整算出来的例子（本站补充，结论与官方一致）"
        8 个点 $(A_1,A_2)$：$(0,0),(10,2),(20,4),(30,6),(40,1),(50,3),(60,5),(70,7)$，满足 $n=2^3$、各属性值互不相同。

        - $A_1$：排序后 $0,10,20,30\mid 40,50,60,70$，$y_1=0,y_2=30,y_3=40,y_4=70$，$\text{SplitValue}=\frac{30+30}{2}=30$。
        - $A_2$：排序后 $0,1,2,3\mid 4,5,6,7$，$y_1=0,y_2=3,y_3=4,y_4=7$，$\text{SplitValue}=\frac{3+3}{2}=3$。
        - $30>3$，在 $A_1$ 上切：Left $=\{(0,0),(10,2),(20,4),(30,6)\}$，Right $=\{(40,1),(50,3),(60,5),(70,7)\}$，各 4 个点，成为叶子。
        - Left 的区间：$A_1=[0,30]$，$A_2=[0,6]$；Right 的区间：$A_1=[40,70]$，$A_2=[1,7]$。
        - $A_2$ 上的两个区间 $[0,6]$ 和 $[1,7]$ 在 $[1,6]$ 上**重叠**。

    ---

    **(b) 官方答案：No.**

    官方推理（逐句解释）：

    1. 设 $U$ 是一个 $k$ 维的稠密单元。按这里"dense"的定义，$U$ 至少有一个区间的长度 $\le t$。
    2. 完全可能 $U$ **恰好只有一个**这样的短区间，记为 $i_1$；$U$ 的其他区间长度都 $>t$。
    3. 取 $U'$ 为 $U$ 去掉 $i_1$ 后剩下的所有区间构成的单元（$U$ 的一个 $(k-1)$ 维投影）。$U'$ 的区间里**没有一个**长度 $\le t$，所以 $U'$ **一定不稠密**——尽管它包含的点数不少于 $U$。
    4. 于是"$U$ 稠密 $\Rightarrow$ 它的投影都稠密"不成立，**Apriori-like property does not hold**，不能用 Apriori-like 算法。

    **关键理解**："至少 4 个点"这个条件是向下封闭的（投影后点只会多不会少），但"**存在**一个短区间"这个条件不是：把那个短区间投影掉，条件就没了。

    !!! example "补充：带具体数字的反例（本站补充，与官方思路相同）"
        取 $t=1$，4 个点 $(0,0),(\tfrac16,\tfrac23),(\tfrac13,\tfrac43),(\tfrac12,2)$（$n=2^2$）。$\lvert G\rvert=4$，直接成为叶子：$A_1=[0,\tfrac12]$（长度 $\tfrac12\le 1$），$A_2=[0,2]$（长度 $2>1$）。

        - 二维单元 "$A_1=[0,\tfrac12],A_2=[0,2]$"：4 个点，且有一个区间长度 $\le t$ → **稠密**，所以子空间 $\{A_1,A_2\}$ 含稠密单元。
        - 一维单元 "$A_2=[0,2]$"：4 个点，但唯一的区间长度 $2>1$ → **不稠密**，子空间 $\{A_2\}$ 不含稠密单元。
        - Apriori 会因为 $\{A_2\}$ 不含稠密单元而把 $\{A_1,A_2\}$ 剪掉，漏掉正确答案。

    ---

    **(c) 官方答案：No.**

    The Apriori-like algorithm cannot be adopted, because the Apriori property cannot be satisfied. 官方反例：

    - 取 $t=1$。
    - 单元 "$A_1:[1,1.1],\ A_2:[2,3.1]$"（$s=2$）的体积 $=0.1\times 1.1=0.11\le t^2=1$，所以这个二维单元**稠密**（假设点数要求已满足）。官方原文写成 "thus A₁ is dense"，意思是"这个单元是稠密的"。
    - 另一个单元 "$A_2:[2,3.1]$"（$s=1$）的体积 $=3.1-2=1.1>t^1=1$，**不稠密**。
    - 二维单元稠密，它的一维投影却不稠密 → 向下封闭性质被破坏。

    **关键理解**：体积是各边长度的**乘积**。一条特别短的边（0.1）能"拉低"整个乘积，弥补另一条很长的边（1.1 > t）；把短边投影掉以后，剩下的长边单独就超标了。阈值 $t^s$ 随维数变化也救不回来。

    ---

    **(d) 官方答案：两个优点**

    1. 能生成**形状更灵活**的单元，而课上方法的单元是规则的等长网格。区间长度随数据分布自适应：点密的地方区间窄，点稀的地方区间宽。
    2. 能把**很多彼此靠近的点打包进同一个单元**。固定网格可能把一个紧凑的簇切到相邻几个格子里，Generate 则按数据本身切分。

    （补充理解：区间端点直接取自数据，不需要人为选网格大小和原点；每个叶子正好 4 个点，切分是平衡的。）

    **最终答案**：(a) Yes；(b) No；(c) No；(d) 单元形状灵活、能把靠近的点装进同一单元。

    **考场标准答法（English）**

    *(a) Yes. Generate only separates the two halves on the splitting attribute $A_i$. On every other attribute, each leaf group takes its own [min, max] independently, so intervals from different groups along the same attribute can overlap. E.g., in the figure the split is on $X_2$; the generated intervals are $X_1$: p, $X_1$: q, $X_2$: r, $X_2$: s, and p and q overlap.*

    *(b) No. Let U be a dense unit with k dimensions. At least one interval of U has length at most t, and it is possible that U contains exactly one such interval $i_1$, while all other intervals have length larger than t. Let U′ be the (k−1)-dimensional unit consisting of all intervals of U except $i_1$. No interval of U′ has length at most t, so U′ is not dense although U is dense. Thus the Apriori-like property does not hold, and the Apriori-like algorithm cannot be adopted.*

    *(c) No. Let t = 1. The unit "A₁: [1, 1.1], A₂: [2, 3.1]" has volume 0.1 × 1.1 = 0.11 ≤ t² = 1, so it is dense (assume it has at least 4 points). But the unit "A₂: [2, 3.1]" has volume 1.1 > t = 1, so it is not dense. The Apriori property is not satisfied, so the Apriori-like algorithm cannot be adopted.*

    *(d) 1. It can generate units with more flexible shapes compared with the regular shapes in the density-based subspace clustering. 2. It can pack a lot of close data points together in a single unit.*

    **历年同题**：历年作业 HW2 Q2 (B02)，题目完全相同。旧版官方答案 (b) 的最后一句误写成 "does hold"，以本题 2026 版 "does not hold" 为准。

!!! warning "易错点"
    - **(b)(c) 最常见的错误是答 Yes**，理由是"点数只会越投影越多"。点数条件确实向下封闭，但(b)的"存在短区间"和 (c) 的"体积 $\le t^s$"这两个附加条件**不**向下封闭，整个"dense"定义也就不封闭了。
    - 判断能否用 Apriori，只看一件事：**高维稠密能否推出每个低维投影都稠密**。答 No 时一定要给出一个"高维稠密、投影不稠密"的反例。
    - (a) 里的重叠只可能出现在**非切分属性**上；同一次切分的切分属性上，左右两半不会重叠。
    - SplitValue 是两半**各自宽度的平均**，Generate 选它**最大**的属性来切；不要理解成"两半之间的空隙"。
    - 官方 (c) 中 "A₁ is dense"、"A₂ must not be dense" 指的是"这个二维单元稠密"、"一维单元 A₂: [2, 3.1] 不稠密"，作答时写清楚是哪个**单元**。

## 方法二（上）：熵的基础知识 { #sec-1-entropy-basics }

### Slide 22 · 进入第二种方法：基于熵 { #s22 }

![L07 Slide 22](../assets/slides/L07/s022.jpg){ .slide loading=lazy }

还是第 10 页的方法列表，这次圈出 **Entropy-Based Method**（基于熵的方法）。

**和方法一的区别（预告）**：方法一要逐个单元判断稠密与否；方法二给**每个子空间**算一个数——熵，用它衡量"这个子空间里的点分布得有多集中"。点越集中在少数格子里，熵越小，越可能有簇。

### Slide 23 · 熵方法的路线图 { #s23 }

![L07 Slide 23](../assets/slides/L07/s023.jpg){ .slide loading=lazy }

本节大纲（圈出的是第一项 Entropy）：

- **Entropy**（熵：先学信息论基础）——第 24–33 页，第 40–45 页补充条件熵与链式法则；
- **Problem: Good subspace Clustering**（问题：什么样的子空间算"聚类好"）——第 34–39 页；
- **Algorithm**（算法）：**Property**（性质，第 47 页）+ **Apriori**（第 48–51 页）。

### Slide 24 · 熵的引例：八匹马的赛马 { #s24 }

![L07 Slide 24](../assets/slides/L07/s024.jpg){ .slide loading=lazy }

**这一页在说什么**：有一场 8 匹马参加的比赛，各匹马获胜的概率分别为

$$
\frac{1}{2},\ \frac{1}{4},\ \frac{1}{8},\ \frac{1}{16},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64},\ \frac{1}{64}
$$

**核对概率之和为 1**：$\frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{16}=\frac{15}{16}$，再加 $4\times\frac{1}{64}=\frac{1}{16}$，合计 $1$ ✓。

**为什么举这个例子**：熵最直观的意义是"**平均要用多少个比特才能把结果告诉别人**"。接下来两页比较两种编码方法。

### Slide 25 · 方法一：定长 3 比特编码 { #s25 }

![L07 Slide 25](../assets/slides/L07/s025.jpg){ .slide loading=lazy }

**这一页在说什么**：要把"哪匹马赢了"发消息告诉别人。一种方法是发一个 **3 比特的串**表示获胜马的编号。

**为什么是 3 比特**：3 个比特有 $2^3=8$ 种组合（000、001、…、111），正好给 8 匹马各分一个。这种编码**不管概率如何**，每次都发 3 比特，平均长度就是 **3 bits**。

### Slide 26 · 方法二：变长编码，平均只要 2 比特 { #s26 }

![L07 Slide 26](../assets/slides/L07/s026.jpg){ .slide loading=lazy }

**这一页在说什么**

- 另一种方法是用**变长编码**：0, 10, 110, 1110, 111100, 111101, 111110, 111111 分别代表 8 匹马。
- **平均描述长度 (average description length)** 为

$$
-\frac{1}{2}\log\frac{1}{2}-\frac{1}{4}\log\frac{1}{4}-\frac{1}{8}\log\frac{1}{8}-\frac{1}{16}\log\frac{1}{16}-4\times\frac{1}{64}\log\frac{1}{64}=2\text{ bits}
$$

!!! note "前置知识：以 2 为底的对数"
    - 定义：$\log_2 a=b\iff 2^b=a$。本章的 $\log$ **一律以 2 为底**（第 30 页："If the base of log is 2, the unit for entropy is bit"）。
    - 常用值：$\log_2 1=0$，$\log_2\frac{1}{2}=-1$，$\log_2\frac{1}{4}=-2$，$\log_2\frac{1}{8}=-3$，$\log_2\frac{1}{16}=-4$，$\log_2\frac{1}{64}=-6$。
    - 运算律：$\log_2(ab)=\log_2 a+\log_2 b$；$\log_2\frac{a}{b}=\log_2 a-\log_2 b$；$\log_2\frac{1}{a}=-\log_2 a$。
    - 计算器上没有 $\log_2$ 时：$\log_2 x=\frac{\ln x}{\ln 2}$。常用：$\log_2 3\approx 1.585$，$\log_2 5\approx 2.322$，$\log_2 7\approx 2.807$。
    - 因为 $0<p\le 1$ 时 $\log_2 p\le 0$，所以 $-p\log_2 p\ge 0$，熵公式前面要加负号。

**手算演示：两种算法都得 2**

| 马 | 概率 $p$ | $-\log_2 p$ | 编码 | 码长 $\ell$ | $p\times\ell=-p\log_2 p$ |
|---|---|---|---|---|---|
| 1 | $1/2$ | 1 | `0` | 1 | $1/2=0.5$ |
| 2 | $1/4$ | 2 | `10` | 2 | $2/4=0.5$ |
| 3 | $1/8$ | 3 | `110` | 3 | $3/8=0.375$ |
| 4 | $1/16$ | 4 | `1110` | 4 | $4/16=0.25$ |
| 5 | $1/64$ | 6 | `111100` | 6 | $6/64=0.09375$ |
| 6 | $1/64$ | 6 | `111101` | 6 | $0.09375$ |
| 7 | $1/64$ | 6 | `111110` | 6 | $0.09375$ |
| 8 | $1/64$ | 6 | `111111` | 6 | $0.09375$ |
| 合计 | 1 | | | | $0.5+0.5+0.375+0.25+0.375=\mathbf{2}$ |

- **平均码长** = $\sum p\times\ell=2$ 比特（$\ell$ 为码长）；
- **熵** $=-\sum p\log_2 p=2$ 比特。

两者恰好相等，是因为每匹马的码长**正好等于** $-\log_2 p$（概率都是 2 的负整数次幂）。

**为什么变长编码更省**：常赢的马（概率 1/2）用最短的码（1 位），很少赢的马（1/64）用长码（6 位）。平均下来只要 2 位，比定长的 3 位省了 1/3。

!!! info "补充：这套编码为什么能无歧义地解码"
    没有任何一个码字是另一个码字的前缀（叫**前缀码 prefix code**），所以连续收到的比特串可以唯一切分。例：收到 `1100111101` → 切成 `110`、`0`、`111101` → 第 3、1、6 号马。
    
    信息论的结论（香农信源编码定理，补充）：任何可唯一解码的编码，平均码长都 $\ge$ 熵；熵就是"平均描述长度"的理论下限。

!!! info "常用 −p·log₂p 速查（考试手算很有用）"
    | $p$ | $1/2$ | $1/4$ | $1/8$ | $1/16$ | $1/64$ | $3/4$ | $1/3$ | $2/3$ | $3/8$ | $5/8$ |
    |---|---|---|---|---|---|---|---|---|---|---|
    | $-p\log_2 p$ | 0.5 | 0.5 | 0.375 | 0.25 | 0.09375 | 0.3113 | 0.5283 | 0.3900 | 0.5306 | 0.4238 |


!!! quote "2026 课上老师补充（30 Sept）"
    **赛马例子：定长码、编码树与期望长度 = 2 bits。** 老师用三页黑板把第 24–26 页讲了一遍。

    **第 6 页：定长 3 比特编码**（蓝色箭头指着一位数字，标注 "bit"）

    | code | horse | probability |
    |---|---|---|
    | 000 | $h_0$ | 1/2 |
    | 001 | $h_1$ | 1/4 |
    | 010 | $h_2$ | 1/8 |
    | 011 | $h_3$ | 1/16 |
    | 100 | $h_4$ | 1/64 |
    | 101 | $h_5$ | 1/64 |
    | 110 | $h_6$ | 1/64 |
    | 111 | $h_7$ | 1/64 |

    不管哪匹马赢，都发 3 位，平均长度 3 bits。

    **第 7 页：变长编码画成二叉树**（左边 = 0，右边 = 1；绿色是码字，红色是概率）

    ```text
    root
    ├─0─ h0                      code 0        1/2
    └─1─ •
         ├─0─ h1                 code 10       1/4
         └─1─ •
              ├─0─ h2            code 110      1/8
              └─1─ •
                   ├─0─ h3       code 1110     1/16
                   └─1─ •
                        ├─0─ •
                        │    ├─0─ h4   code 111100   1/64
                        │    └─1─ h5   code 111101   1/64
                        └─1─ •
                             ├─0─ h6   code 111110   1/64
                             └─1─ h7   code 111111   1/64
    ```

    **第 8 页：期望长度**（老师把每个码长圈出来，并用红色箭头连到 $-\log_2 p$）

    $$
    \text{expected length of string}=\tfrac12\times 1+\tfrac14\times 2+\tfrac18\times 3+\tfrac1{16}\times 4+\left(\tfrac1{64}\times 6\right)\times 4=2\text{ bits}
    $$

    其中 $1=-\log_2\frac12$，$2=-\log_2\frac14$，$3=-\log_2\frac18$，$4=-\log_2\frac1{16}$，$6=-\log_2\frac1{64}$。

    **怎么读这棵树（解读）**

    - 从根往下走，每走一条边记一位（左 0 右 1），走到叶子就得到那匹马的码字；**叶子的深度 = 码长**。
    - 马都在叶子上，没有一个码字是另一个码字的前缀，所以收到一串比特可以唯一地切开（前缀码）。
    - 概率越大的马离根越近、码越短：$h_0$ 只要 1 位，$h_4$–$h_7$ 要 6 位。
    - 每匹马的码长**正好等于** $-\log_2 p$，所以期望长度 $\sum p\cdot(-\log_2 p)$ 恰好就是熵：$0.5+0.5+0.375+0.25+0.375=2$ bits，比定长码省 1 位。这就是第 26–27 页"熵 = 平均描述长度"的含义。

    **英文表述**：*With the variable-length code, the code length of each horse equals $-\log_2 p$. The expected length is $\frac12(1)+\frac14(2)+\frac18(3)+\frac1{16}(4)+4\cdot\frac1{64}(6)=2$ bits, which equals the entropy, compared with 3 bits for the fixed-length code.*

### Slide 27 · 熵的含义：越小越"有信息量" { #s27 }

![L07 Slide 27](../assets/slides/L07/s027.jpg){ .slide loading=lazy }

**这一页在说什么**

- **The entropy is a way to measure the amount of information.**（熵是衡量信息量的一种方式。）
- **The smaller the entropy (viewed as the average length of description length in the above example), the more informative we have.**（熵越小——在上例中可看作平均描述长度越短——我们掌握的信息就越多。）

**怎么理解"熵越小越 informative"**：熵衡量的是**不确定性**。熵小 = 结果很好预测（例如某匹马几乎必赢），说明我们事先已经"知道得很多"，描述结果只需很少比特。熵大 = 结果很难预测，事先"知道得很少"。

!!! info "直观理解：和聚类的联系"
    把"马"换成"网格里的格子"，"获胜概率"换成"落在这个格子里的数据比例"：
    
    - 数据集中在少数几个格子（像有一匹马几乎必赢）→ 熵小 → **有明显的簇**；
    - 数据均匀摊在所有格子（像所有马机会均等）→ 熵大 → **没有簇**。
    
    这就是第 37–39 页"用熵判断子空间聚类好坏"的依据。

### Slide 28 · 均匀分布：熵 = 3 比特 { #s28 }

![L07 Slide 28](../assets/slides/L07/s028.jpg){ .slide loading=lazy }

**这一页在说什么**：如果 8 匹马获胜概率都是 $1/8$，那么

$$
H(X)=-\Big(\frac{1}{8}\log_2\frac{1}{8}\Big)\times 8=-\frac{1}{8}\times(-3)\times 8=3\text{ bits}
$$

**为什么是 3**：每项 $-\frac{1}{8}\log_2\frac{1}{8}=\frac{3}{8}$，8 项相加 $=3$。这时每匹马都一样可能赢，没有任何偏向可以利用，最好的编码就是第 25 页的定长 3 比特。

**对比**：同样是 8 匹马，第 24 页那种"偏向明显"的分布熵 = 2，均匀分布熵 = 3。**越均匀，熵越大。**

!!! info "补充：熵的上界"
    $n$ 种结果的随机变量，熵最大为 $\log_2 n$，当且仅当均匀分布时取到。8 匹马：$\log_2 8=3$。后面网格例子里，24 个格子的熵最大是 $\log_2 24\approx 4.585$。

### Slide 29 · 确定分布：熵 = 0；约定 0 log 0 = 0 { #s29 }

![L07 Slide 29](../assets/slides/L07/s029.jpg){ .slide loading=lazy }

**这一页在说什么**：如果概率是 $(1,0,0,0,0,0,0,0)$——第 1 匹马必赢——那么

$$
H(X)=-1\log_2 1-7\times(0\log_2 0)=-1\times 0-7\times 0=0\text{ bits}
$$

两个绿色框：

- **We use the convention that $0\log 0=0$**（约定 $0\log 0=0$）；
- **justified by continuity since $x\log x\to 0$ as $x\to 0$**（因为 $x\to 0$ 时 $x\log x\to 0$，按连续性补定义）。

**为什么熵为 0**：结果完全确定，不需要发任何消息对方也知道谁赢——没有任何不确定性。

**推导 $x\log x\to 0$**（$\log 0$ 本身是 $-\infty$，所以要用极限）：

$$
\lim_{x\to 0^+}x\log_2 x=\lim_{x\to 0^+}\frac{\log_2 x}{1/x}=\lim_{x\to 0^+}\frac{\frac{1}{x\ln 2}}{-\frac{1}{x^2}}=\lim_{x\to 0^+}\Big(-\frac{x}{\ln 2}\Big)=0
$$

（第二步用洛必达法则：分子分母分别求导。）数值感受：$x=0.01$ 时 $x\log_2 x\approx -0.066$；$x=0.001$ 时 $\approx -0.010$，确实趋于 0。

!!! warning "易错点"
    算熵时遇到概率为 0 的项（空格子），**直接当 0 跳过**，不要写成"无穷大"或报错。网格里大部分格子是空的，这一约定让我们只需对**非空格子**求和。


!!! quote "2026 课上老师补充（2 Oct）"
    **为什么约定 $0\log 0=0$。** 老师的板书：

    - $\log 0\leftarrow$ undefined
    - $0\cdot\log 0\leftarrow$ undefined
    - $\displaystyle\lim_{x\to 0}(x\log x)=0$

    | $x$ | $x\log x$ |
    |---|---|
    | 0.01 | 0.00001 |
    | 0.0000001 | 0.000…1 ≈ 0 |

    （第二个值写成一长串 0 后面跟一个 1，再写 "≈ 0"；表头旁的箭头表示变化趋势。）

    **解读**

    - $\log 0$ 是 $-\infty$，没有定义，所以 $0\cdot\log 0$ 直接代入也没有定义。
    - 但 $x$ 越来越接近 0 时，$x\log x$ 越来越接近 0。所以"按连续性"把 $0\log 0$ 补定义为 0（第 29 页绿框）。
    - 表里的数是示意，表示数量级越来越小。真实值是负的：$0.01\log_2 0.01\approx -0.066$，$10^{-7}\log_2 10^{-7}\approx -2.3\times 10^{-6}$，都在趋近 0。
    - **实际用法**：算熵、条件熵、子空间熵时，概率（密度）为 0 的格子**直接跳过**，贡献 0。

    **英文表述**：*$\log 0$ is undefined, but $\lim_{x\to 0}x\log x=0$, so by continuity we use the convention $0\log 0=0$; cells with zero probability contribute 0 to the entropy.*

### Slide 30 · 熵的正式定义 { #s30 }

![L07 Slide 30](../assets/slides/L07/s030.jpg){ .slide loading=lazy }

**这一页在说什么**

- 设 $A$ 是随机变量 $X$ 所有可能结果的集合；
- $p(x)$ 是 $X$ 的**概率质量函数 (probability mass function, PMF)**；
- 离散随机变量 $X$ 的熵定义为

$$
H(X)=-\sum_{x\in A}p(x)\log p(x)
$$

- 绿色框：**Unit: bit. If the base of log is 2, the unit for entropy is bit.**（以 2 为底时单位是比特。）

!!! note "前置知识：随机变量与概率质量函数"
    - **随机变量 (random variable)** $X$：结果不确定的量，例如"哪匹马赢"、"随机抽一个数据点，它的年龄落在哪个区间"。
    - **结果集合** $A$：$X$ 可能取到的所有值，如 $A=\{1,2,\dots,8\}$。
    - **PMF** $p(x)=P(X=x)$：满足 $p(x)\ge 0$ 且 $\sum_{x\in A}p(x)=1$。
    - 熵也可以写成期望的形式：$H(X)=\sum_{x\in A}p(x)\log_2\frac{1}{p(x)}=E\big[-\log_2 p(X)\big]$，即"每个结果的信息量 $-\log_2 p(x)$ 的平均值"。概率越小的结果，发生时带来的"惊讶"越大。

（补充：以 $e$ 为底时单位叫 nat。本课程统一用以 2 为底、单位 bit。）

!!! tip "考点"
    *The entropy of a discrete random variable $X$ with outcome set $A$ and probability mass function $p(x)$ is $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$ (in bits). It measures the uncertainty of $X$; $0\log 0$ is taken as $0$.*

### Slide 31 · 熵非负：H(X) ≥ 0 { #s31 }

![L07 Slide 31](../assets/slides/L07/s031.jpg){ .slide loading=lazy }

**这一页在说什么**：$H(X)\ge 0$，因为 $0\le p(x)\le 1$。（图中 "H(X)" 和 "0" 之间的 "≥" 符号因字体问题没有显示出来，实际内容是 $H(X)\ge 0$。）

**证明**：对每个 $x$，$0\le p(x)\le 1\Rightarrow\log_2 p(x)\le 0\Rightarrow -p(x)\log_2 p(x)\ge 0$（$p(x)=0$ 的项按约定为 0）。每一项都 $\ge 0$，加起来也 $\ge 0$。

**等号何时成立**：只有当每一项都是 0，即每个 $p(x)$ 要么是 0 要么是 1——也就是某个结果的概率为 1（第 29 页那种确定的情况）。

**为什么重要**：这条性质会在第 47 页的引理证明里用到（条件熵也是熵的加权平均，所以也 $\ge 0$）。

### Slide 32 · 多个变量：联合熵 (Joint Entropy) { #s32 }

![L07 Slide 32](../assets/slides/L07/s032.jpg){ .slide loading=lazy }

**这一页在说什么**

- 有多个随机变量时，可以算它们的**联合熵 (joint entropy)** 来衡量它们**整体**的不确定性；
- $X_i$：第 $i$ 个随机变量；$A_i$：$X_i$ 的可能结果集合；
- 联合熵：

$$
H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log p(x_1,\dots,x_n)
$$

!!! note "前置知识：联合概率与边缘概率"
    - **联合概率** $p(x_1,\dots,x_n)=P(X_1=x_1,\dots,X_n=x_n)$：几个变量**同时**取某组值的概率。所有组合的联合概率之和为 1。
    - **边缘概率**：从联合概率里"把别的变量加掉"。两个变量时 $p(x)=\sum_{y}p(x,y)$，即对联合分布表的一行求和。

**怎么理解**：把 $(X_1,\dots,X_n)$ 整体看成**一个**"大随机变量"，它的结果是一个元组 $(x_1,\dots,x_n)$。联合熵就是这个大变量的普通熵——公式和第 30 页完全一样，只是求和范围变成所有组合。

**和子空间聚类的联系**：一个 $k$ 维子空间里，$X_i$ = "数据点在第 $i$ 维落在哪个区间"，元组 $(x_1,\dots,x_k)$ = 一个网格单元，$p(x_1,\dots,x_k)$ = 该单元里数据所占的比例。**子空间的熵就是这些维度的联合熵**（第 37 页）。

### Slide 33 · 联合熵例子：1.5 比特 { #s33 }

![L07 Slide 33](../assets/slides/L07/s033.jpg){ .slide loading=lazy }

**这一页在说什么**：两个变量 $X_1$、$X_2$ 各取值 1 或 2，联合分布表（行 = $X_1$，列 = $X_2$）：

| $X_1$ 行 / $X_2$ 列 | $X_2=1$ | $X_2=2$ |
|---|---|---|
| $X_1=1$ | $1/4$ | $1/2$ |
| $X_1=2$ | $0$ | $1/4$ |

即 $p(1,1)=\frac{1}{4}$，$p(1,2)=\frac{1}{2}$，$p(2,1)=0$，$p(2,2)=\frac{1}{4}$（合计 1 ✓）。

$$
\begin{aligned}
H(X_1,X_2)&=-\frac{1}{4}\log_2\frac{1}{4}-\frac{1}{2}\log_2\frac{1}{2}-0\log_2 0-\frac{1}{4}\log_2\frac{1}{4}\\
&=0.5+0.5+0+0.5=1.5\text{ bits}
\end{aligned}
$$

（$p(2,1)=0$ 那一项按约定为 0。）

!!! example "延伸手算：两个边缘熵（为第 44–47 页做准备）"
    行和：$p(X_1=1)=\frac{1}{4}+\frac{1}{2}=\frac{3}{4}$，$p(X_1=2)=0+\frac{1}{4}=\frac{1}{4}$。
    
    $$
    H(X_1)=-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{4}\log_2\frac{1}{4}\approx 0.3113+0.5=0.8113\text{ bits}
    $$
    
    列和：$p(X_2=1)=\frac{1}{4}+0=\frac{1}{4}$，$p(X_2=2)=\frac{1}{2}+\frac{1}{4}=\frac{3}{4}$，所以同样 $H(X_2)\approx 0.8113$ bits。
    
    观察：$H(X_1,X_2)=1.5\ge\max\{H(X_1),H(X_2)\}=0.8113$。**多加一个维度，熵不会变小**——这正是第 47 页引理的核心，第 44–45 页的链式法则会证明它。

!!! warning "易错点"
    联合熵要对**表中每一个格子**的联合概率求 $-p\log_2 p$，不是先求行和再算。$H(X_1,X_2)$ 一般不等于 $H(X_1)+H(X_2)$（这里 $1.5\ne 1.6226$），只有两个变量独立时才相等（补充）。

---


### ✍️ 练习 · 2026 课堂练习 Ex.4 Q2 · 由联合分布表求 H(X) 和 H(Y) { #EX26-2Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q2（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 30](#s30)、[Slide 32](#s32)、[Slide 33](#s33)

!!! question "题目（原文）"
    **Q2 Entropy**

    | X \ Y | 1 | 2 |
    |---|---|---|
    | 1 | 3/8 | 1/8 |
    | 2 | 1/8 | 3/8 |

    Consider the above table. What are H(X) and H(Y)?

??? success "分步解析与答案"
    **思路**：表里给的是**联合分布** $p(x,y)$（行 = $X$，列 = $Y$）。$H(X)$ 只关心 $X$ 自己的分布，所以要先求**边缘分布**：$X$ 的分布 = 每一行求和，$Y$ 的分布 = 每一列求和（第 32 页前置知识）。然后套第 30 页的熵公式 $H(X)=-\sum_x p(x)\log_2 p(x)$。

    **Step 1：补上边缘概率**（老师用红笔写在表外）

    | X \ Y | 1 | 2 | 行和 $p(x)$ |
    |---|---|---|---|
    | 1 | 3/8 | 1/8 | **1/2** |
    | 2 | 1/8 | 3/8 | **1/2** |
    | 列和 $p(y)$ | **1/2** | **1/2** | 1 |

    - $p(X=1)=\frac38+\frac18=\frac12$，$p(X=2)=\frac18+\frac38=\frac12$；
    - $p(Y=1)=\frac38+\frac18=\frac12$，$p(Y=2)=\frac18+\frac38=\frac12$。

    **Step 2：算熵**

    $$
    H(X)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=\tfrac12+\tfrac12=1
    $$

    $$
    H(Y)=-\tfrac12\log\tfrac12-\tfrac12\log\tfrac12=1
    $$

    （$\log_2\frac12=-1$，所以每一项 $-\frac12\log_2\frac12=\frac12$。）

    **最终答案**：$H(X)=1$ bit，$H(Y)=1$ bit。

    **拓展（题目没问，本站补充）**：联合熵 $H(X,Y)=-2\cdot\frac38\log_2\frac38-2\cdot\frac18\log_2\frac18\approx 2(0.5306)+2(0.375)\approx 1.811$ bits。它比 $H(X)+H(Y)=2$ 小，因为 $X$ 和 $Y$ 不独立（$X=Y$ 的概率是 $\frac34$）；又比 $H(X)=1$ 大，符合第 44–47 页"多一个变量熵不减少"。

    **考场标准答法（English）**

    *The marginal distribution of X is $P(X=1)=\frac38+\frac18=\frac12$ and $P(X=2)=\frac18+\frac38=\frac12$. So $H(X)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit. Similarly, $P(Y=1)=P(Y=2)=\frac12$, so $H(Y)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit.*

    **历年同题**：历年课堂练习 EX04 Q2（表格和问法完全相同，答案相同）。

!!! warning "易错点"
    - 不要拿表格里的 4 个格子直接算——那是联合熵 $H(X,Y)$，不是 $H(X)$。
    - 行对应 $X$、列对应 $Y$（表头 "X \ Y" 的意思）。$H(X)$ 用**行和**，$H(Y)$ 用**列和**。
    - 对数以 2 为底，单位 bit。

## 方法二（中）：用熵定义"好的子空间聚类" { #sec-1-good-subspace-clustering }

### Slide 34 · 路线图：Problem { #s34 }

![L07 Slide 34](../assets/slides/L07/s034.jpg){ .slide loading=lazy }

和第 23 页相同的大纲，这次圈出 **Problem**（下面是 Good subspace Clustering）。熵的基础讲完了，接下来定义"怎样的子空间算聚类好"。

### Slides 35–36 · 把每一维切成长度为 Δ 的区间，形成网格 { #s35 }
<span id="s36"></span>

![L07 Slide 36](../assets/slides/L07/s036.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L07 Slide 35](../assets/slides/L07/s035.jpg){ .slide loading=lazy }
    ![L07 Slide 36](../assets/slides/L07/s036.jpg){ .slide loading=lazy }

**这两页在说什么**

- **第 35 页**：**We divide each dimension into intervals of equal length $\Delta$, so the subspace is partitioned into a grid.**——把每个维度切成长度都为 $\Delta$ 的区间，于是子空间被划分成网格。
- **第 36 页**：加上示意图：Age（横轴 6 个区间）× Income（纵轴 4 个区间）的网格，里面有 8 个点。

**为什么要切网格**：熵的公式只对**离散**随机变量有定义，而 Age、Income 是连续值。切成区间后，"一个点的 Age 落在第几个区间"就是一个离散随机变量 $X_1$，Income 同理为 $X_2$；一个格子就是 $(X_1,X_2)$ 的一个取值组合。例如（举例）年龄范围 0–60、$\Delta=10$，就切成 6 个区间。

!!! info "补充：Δ 的影响"
    $\Delta$ 越小，格子越多越细，点越容易被分散到不同格子，熵往往越大；$\Delta$ 越大则相反。所以比较不同子空间的熵时，必须用**同一套**区间划分。

### Slide 37 · 用单元格密度定义子空间的熵 { #s37 }

![L07 Slide 37](../assets/slides/L07/s037.jpg){ .slide loading=lazy }

**这一页在说什么**

- 令 $A$ 为所有单元格 (cells) 的集合；
- $d(x)$ 为单元格 $x$ 的**密度**：$x$ 中数据占全部数据的百分比（比例）；
- 定义熵为

$$
H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)
$$

两个说明框指出：$X_1$ 是 **Age**，$X_2$ 是 **Income**。下面仍是第 36 页的网格图。

**它就是联合熵**：把"随机抽一个数据点、看它落在哪个格子"当成随机变量，落在格子 $x$ 的概率就是 $d(x)$。于是第 32 页联合熵公式里的 $p(x_1,x_2)$ 换成 $d(x)$ 即可。

!!! example "手算演示：图中网格的熵（本站根据图中点数自行计算，课件未给数值）"
    数第 36/37 页图中的点（Age 从左到右第 1–6 列，Income 从上到下第 1–4 行），共 $N=8$ 个：
    
    | 格子 | 点数 | $d(x)$ | $-d(x)\log_2 d(x)$ |
    |---|---|---|---|
    | 第 4 列、第 1 行 | 2 | $2/8=1/4$ | 0.5 |
    | 第 3 列、第 3 行 | 4 | $4/8=1/2$ | 0.5 |
    | 第 4 列、第 3 行 | 1 | $1/8$ | 0.375 |
    | 第 2 列、第 4 行 | 1 | $1/8$ | 0.375 |
    | 其余 20 个格子 | 0 | 0 | 0（约定） |
    | 合计 | 8 | 1 | **1.75 bits** |
    
    $$
    H(\text{Age},\text{Income})=0.5+0.5+0.375+0.375=1.75\text{ bits}
    $$
    
    对照两个极端：8 个点全在一个格子 → 熵 0；24 个格子完全均匀 → 熵 $\log_2 24\approx 4.585$。1.75 偏小，说明点比较集中。
    
    顺便算一维的熵（后面验证引理时用）：
    
    - Age 方向：第 2 列 1 点、第 3 列 4 点、第 4 列 3 点 → $d=\frac{1}{8},\frac{4}{8},\frac{3}{8}$，$H(\text{Age})=0.375+0.5+0.5306\approx 1.406$；
    - Income 方向：第 1 行 2 点、第 3 行 5 点、第 4 行 1 点 → $d=\frac{2}{8},\frac{5}{8},\frac{1}{8}$，$H(\text{Income})=0.5+0.4238+0.375\approx 1.299$。
    
    两个一维熵都 $\le$ 二维熵 1.75，与第 47 页引理一致。

!!! warning "易错点"
    $d(x)$ 课件说是 "percentage"，代入公式时必须用**小数/分数**（如 0.25），不能用 25。否则 $\log_2 25$ 是正数，结果完全错。

### Slide 38 · Good clustering 的定义：H ≤ ω { #s38 }

![L07 Slide 38](../assets/slides/L07/s038.jpg){ .slide loading=lazy }

**这一页在说什么**：公式和第 37 页一样，网格图换成了一个绿色定义框：

> **Given a parameter $\omega$, k dimensions (or random variables) are said to have good clustering if $H(X_1,X_2,\dots,X_k)\le\omega$.**
> 给定参数 $\omega$，若 $k$ 个维度（随机变量）的联合熵不超过 $\omega$，就称这 $k$ 个维度**聚类良好 (good clustering)**。

**为什么低熵 = 聚类好**：熵小 ⇔ 数据集中在少数几个格子 ⇔ 存在高密度区域 ⇔ 有簇（见第 27 页的直观理解）。$\omega$ 是用户给的阈值，控制"多集中才算好"。

!!! tip "考点"
    *Given a parameter $\omega$, $k$ dimensions $X_1,\dots,X_k$ have **good clustering** if $H(X_1,\dots,X_k)\le\omega$, where $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$, $A$ is the set of all cells of the subspace, and $d(x)$ is the fraction of data in cell $x$.*


### ✍️ 练习 · 2026 课堂练习 Ex.4 Q3 · 三种网格分布的熵 H(Age, Rating) { #EX26-2Oct-2 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q3（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slides 35–36](#s35)、[Slide 37](#s37)、[Slide 38](#s38)

!!! question "题目（原文）"
    **Q3 Density-Based Entropy**

    [Figure: three 4 × 4 grids, each with "Rating" on the vertical axis and "Age" on the horizontal axis, labelled Case (a), Case (b) and Case (c). Each case contains 16 points. The number of points in each cell is transcribed below (rows = Rating from top to bottom, columns = Age from left to right).]

    Case (a):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 1 | 1 | 1 | 1 |
    | row 2 | 1 | 1 | 1 | 1 |
    | row 3 | 1 | 1 | 1 | 1 |
    | row 4 (bottom) | 1 | 1 | 1 | 1 |

    Case (b):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 4 | 0 | 0 | 0 |
    | row 2 | 0 | 0 | 4 | 0 |
    | row 3 | 0 | 0 | 4 | 0 |
    | row 4 (bottom) | 4 | 0 | 0 | 0 |

    Case (c):

    | Rating \ Age | 1 | 2 | 3 | 4 |
    |---|---|---|---|---|
    | row 1 (top) | 0 | 0 | 0 | 0 |
    | row 2 | 0 | 0 | 0 | 0 |
    | row 3 | 0 | 8 | 0 | 0 |
    | row 4 (bottom) | 0 | 8 | 0 | 0 |

    In each of the above three cases, what is the entropy H(Age, Rating)?

??? success "分步解析与答案"
    **思路**：用第 37 页的子空间熵公式

    $$
    H(\text{Age},\text{Rating})=-\sum_{x\in A}d(x)\log_2 d(x)
    $$

    其中 $A$ 是 16 个格子，$d(x)$ = 格子 $x$ 里的点数 / 总点数 16。空格子按 $0\log 0=0$ 跳过（第 29 页）。

    **Case (a)**：16 个格子各 1 个点，每格 $d=\frac1{16}$，$-\frac1{16}\log_2\frac1{16}=\frac1{16}\times 4=\frac14$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac1{16}\log\tfrac1{16}\right)\times 16=4\text{ bits}
    $$

    **Case (b)**：4 个非空格子各 4 个点，每格 $d=\frac4{16}=\frac14$，$-\frac14\log_2\frac14=\frac14\times 2=\frac12$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac14\log\tfrac14\right)\times 4=2\text{ bits}
    $$

    **Case (c)**：2 个非空格子各 8 个点，每格 $d=\frac8{16}=\frac12$，$-\frac12\log_2\frac12=\frac12$。

    $$
    H(\text{Age},\text{Rating})=\left(-\tfrac12\log\tfrac12\right)\times 2=1\text{ bit}
    $$

    **老师在三张图上方的批注**：Case (a) "no cluster"，Case (b) "less dense cluster"，Case (c) "dense cluster"。

    **这道题想让你体会什么**

    - 点越分散（a），熵越大；点越集中（c），熵越小。**熵越小 = 簇越密 = 聚类越好**，这正是第 38 页用 "$H\le\omega$" 定义 good clustering 的原因。
    - 小技巧：如果点**平均**分在 $m$ 个非空格子里，熵就是 $\log_2 m$：(a) $\log_2 16=4$，(b) $\log_2 4=2$，(c) $\log_2 2=1$。16 个格子的熵最大就是 4（完全均匀）。
    - 例如取 $\omega=2$：(b)、(c) 是 good clustering，(a) 不是。

    **最终答案**：(a) 4 bits；(b) 2 bits；(c) 1 bit。

    **考场标准答法（English）**

    *Case (a): each of the 16 cells has density 1/16, so $H(\text{Age},\text{Rating})=(-\frac1{16}\log\frac1{16})\times 16=4$ bits (no cluster). Case (b): 4 cells each have density 1/4, so $H=(-\frac14\log\frac14)\times 4=2$ bits (less dense cluster). Case (c): 2 cells each have density 1/2, so $H=(-\frac12\log\frac12)\times 2=1$ bit (dense cluster). The smaller the entropy, the better the clustering.*

    **历年同题**：历年课堂练习 EX04 Q3（三张图和答案完全相同）。

!!! warning "易错点"
    - $d(x)$ 用**比例**（$\frac14$），不能用点数（4）或百分数（25）。
    - 空格子不进入求和（$0\log 0=0$），不要写成"无穷大"。
    - 先数清每格的点数：Case (b) 是 4 个格子各 4 个点，Case (c) 是 2 个格子各 8 个点，总数都是 16。

### Slide 39 · 问题：找出所有聚类良好的子空间 { #s39 }

![L07 Slide 39](../assets/slides/L07/s039.jpg){ .slide loading=lazy }

**这一页在说什么**

- **Problem: We want to find all subspaces with good clustering.**（找出所有聚类良好的子空间。）
- 黄色框举例：**e.g., we want to find sub-spaces with entropy <= 0.2**，即 $\omega=0.2$。红色虚线圈出了 "<="，强调是**小于等于**——熵越**小**越好，方向和支持度/密度的"$\ge$"正好相反。
- 下方重复 good clustering 的定义框。

**为什么这是个难题**：$d$ 个维度有 $2^d-1$ 个子空间，每个都要扫描数据算一次熵，暴力法是指数级的。好在低熵也有"向下封闭"的性质（第 47 页），可以用 Apriori 剪枝。

**用第 37 页的例子判断**：$H(\text{Age},\text{Income})=1.75>0.2$，在 $\omega=0.2$ 下**不是** good clustering；$H(\text{Age})\approx 1.406$、$H(\text{Income})\approx 1.299$ 也都 $>0.2$。（$\omega=0.2$ 是很严格的标准；课件第 49 页会换一组 $H(\text{Age})=0.12$、$H(\text{Income})=0.08$ 的数据来演示。）

!!! warning "易错点"
    - 判断条件是 $H\le\omega$（含等号），和稠密单元的 $\text{density}\ge T$ 方向相反，别写反。
    - 维度越多熵越大（第 44–45 页），所以高维子空间更难满足 $H\le\omega$——这也是可以从低维往高维逐层搜索、一路剪枝的原因。

---

## 方法二（中）：条件熵与链式法则 { #sec-1-conditional-entropy-chain-rule }

### Slide 40 · 条件熵 (Conditional Entropy) 的定义 { #s40 }

![L07 Slide 40](../assets/slides/L07/s040.jpg){ .slide loading=lazy }

**这一页在说什么**：条件熵 $H(Y\mid X)$ 定义为

$$
H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)
$$

其中 $H(Y\mid X=x)$ 是"已知 $X=x$ 时，$Y$ 的条件分布的熵"：

$$
H(Y\mid X=x)=-\sum_{y\in B}p(y\mid x)\log_2 p(y\mid x)
$$

（第二个式子课件没写出来，是本站补全的；$B$ 是 $Y$ 的结果集合，第 42 页才引入。）

!!! note "前置知识：条件概率"
    已知 $X=x$ 发生的前提下 $Y=y$ 的概率：
    
    $$
    p(y\mid x)=\frac{p(x,y)}{p(x)},\qquad p(x)=\sum_{y\in B}p(x,y)
    $$
    
    在联合分布表里，就是**把第 $x$ 行的每个数除以这一行的和**，让这一行重新加起来等于 1。

**怎么理解**：$H(Y\mid X)$ = "已经知道 $X$ 之后，$Y$ 还剩多少不确定性"。做法是：对 $X$ 的每个取值 $x$，算出在这一行里 $Y$ 的熵，再按 $X=x$ 出现的概率 $p(x)$ **加权平均**。

**一个马上能看出的性质**：每个 $H(Y\mid X=x)\ge 0$（第 31 页），权重 $p(x)\ge 0$，所以 $H(Y\mid X)\ge 0$。第 47 页的证明就靠它。

### Slide 41 · 条件熵例子：0.25 比特 { #s41 }

![L07 Slide 41](../assets/slides/L07/s041.jpg){ .slide loading=lazy }

**这一页在说什么**：联合分布表（行 = $X$，列 = $Y$）：

| $X$ 行 / $Y$ 列 | $Y=1$ | $Y=2$ | 行和 $p(x)$ |
|---|---|---|---|
| $X=1$ | $0$ | $3/4$ | $3/4$ |
| $X=2$ | $1/8$ | $1/8$ | $1/4$ |

课件结果：$H(Y\mid X=1)=0$ bit，$H(Y\mid X=2)=1$ bit，$H(Y\mid X)=\frac{3}{4}\times H(Y\mid X=1)+\frac{1}{4}\times H(Y\mid X=2)=0.25$ bit。

!!! example "手算演示：逐步算条件熵"
    **Step 1：求 $p(x)$（行和）。** $p(X=1)=0+\frac{3}{4}=\frac{3}{4}$；$p(X=2)=\frac{1}{8}+\frac{1}{8}=\frac{1}{4}$。
    
    **Step 2：每行除以行和，得条件分布。**
    
    - $X=1$：$p(Y=1\mid X=1)=\frac{0}{3/4}=0$，$p(Y=2\mid X=1)=\frac{3/4}{3/4}=1$；
    - $X=2$：$p(Y=1\mid X=2)=\frac{1/8}{1/4}=\frac{1}{2}$，$p(Y=2\mid X=2)=\frac{1}{2}$。
    
    **Step 3：每行的熵。**
    
    - $H(Y\mid X=1)=-0\log_2 0-1\log_2 1=0$（知道 $X=1$ 就确定 $Y=2$）；
    - $H(Y\mid X=2)=-\frac{1}{2}\log_2\frac{1}{2}-\frac{1}{2}\log_2\frac{1}{2}=0.5+0.5=1$（知道 $X=2$ 后 $Y$ 仍是五五开）。
    
    **Step 4：按 $p(x)$ 加权平均。**
    
    $$
    H(Y\mid X)=\frac{3}{4}\times 0+\frac{1}{4}\times 1=0.25\text{ bit}
    $$

!!! warning "易错点"
    - Step 2 必须**先把行归一化**：第 2 行原始数字是 $(\frac{1}{8},\frac{1}{8})$，如果直接拿来算 $-\frac{1}{8}\log_2\frac{1}{8}\times 2=0.75$ 就错了，正确的条件分布是 $(\frac{1}{2},\frac{1}{2})$，熵为 1。
    - 加权用的是 $X$ 的**边缘概率** $p(x)$（$\frac{3}{4}$ 和 $\frac{1}{4}$），不是某个格子的值。

### Slide 42 · 条件熵的等价公式 { #s42 }

![L07 Slide 42](../assets/slides/L07/s042.jpg){ .slide loading=lazy }

**这一页在说什么**：$A$ 是 $X$ 的结果集合，$B$ 是 $Y$ 的结果集合，条件熵还可以写成

$$
H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
$$

右上角的绿色框把这个公式单独放出来，接下来几页会一直用它。

**推导（从第 40 页的定义出发）**：

$$
\begin{aligned}
H(Y\mid X)&=\sum_{x\in A}p(x)H(Y\mid X=x)\\
&=\sum_{x\in A}p(x)\Big(-\sum_{y\in B}p(y\mid x)\log_2 p(y\mid x)\Big)\\
&=-\sum_{x\in A}\sum_{y\in B}p(x)p(y\mid x)\log_2 p(y\mid x)\\
&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)
\end{aligned}
$$

最后一步用了 $p(x)p(y\mid x)=p(x,y)$（条件概率定义变形）。

!!! warning "易错点"
    这个公式里**权重是联合概率** $p(x,y)$，**对数里是条件概率** $p(y\mid x)$——两者不同！最常见的错误是写成 $-\sum\sum p(x,y)\log p(x,y)$，那是联合熵 $H(X,Y)$，不是条件熵。


### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明 H(Y|X) = −ΣΣ p(x,y) log p(y|x) { #EX26-2Oct-4 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 30](#s30)、[Slide 40](#s40)、[Slide 42](#s42)

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    $$

    (given the definition $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$, where A and B are the sets of possible outcomes of X and Y).

??? success "分步解析与答案"
    **思路**：第 40 页给的是**定义**（按 $X$ 的每个取值求条件熵，再按 $p(x)$ 加权平均），第 42 页给的是**等价公式**，但课件没有证明。老师在课上补了这个证明。只需要三条规则（老师在第 8 页用三种颜色列出）：

    - ①（红，即 rule 1）条件概率的定义：$p(y\mid x)=\dfrac{p(x,y)}{p(x)}$，即 $p(x)\,p(y\mid x)=p(x,y)$；
    - ②（绿，即 rule 2）对数运算律：$\log(AB)=\log A+\log B$；
    - ③（蓝，即 rule 3）边缘概率：$\sum_{y\in B}p(x,y)=p(x)$。

    本题只用到 ①；②③ 在下一题（链式法则）里用。另外老师在第 6 页右上角先约定记号：$p(y\mid x)=P(Y=y\mid X=x)$。

    **老师的证明（第 7 页），逐行解释**

    $$
    \begin{aligned}
    H(Y\mid X)&=\sum_{x\in A}p(x)\,H(Y\mid X=x) &&\text{(by Def}^{\text{n}}\text{)}\\
    &=-\sum_{x\in A}p(x)\cdot\sum_{y\in B}p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x)\,p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x) &&\text{(by rule 1)}
    \end{aligned}
    $$

    - **第 1 行**：条件熵的定义（第 40 页）。
    - **第 2 行**（老师用绿色波浪线标出 $H(Y\mid X=x)$ 并画箭头）：$H(Y\mid X=x)$ 就是"已知 $X=x$ 时 $Y$ 的分布"的熵，按第 30 页熵的定义展开成 $-\sum_{y}p(y\mid x)\log p(y\mid x)$。
    - **第 3 行**：$p(x)$ 和 $y$ 无关，可以**搬进**内层求和号（老师把外面的 $p(x)$ 划掉、移到里面）。
    - **第 4 行**（红色波浪线标出 $p(x)\,p(y\mid x)$）：由规则 ①，$p(x)\,p(y\mid x)=p(x,y)$。证毕。

    （老师板书最后两行把 $\log p(y\mid x)$ 简写成 "$\log(y\mid x)$"，是笔误/简写，作答时要写完整。）

    **最终答案**：如上，$H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)$。

    **考场标准答法（English）**

    *Let A and B be the sets of all possible outcomes of X and Y.*

    $$
    \begin{aligned}
    H(Y\mid X)&=\sum_{x\in A}p(x)H(Y\mid X=x)\\
    &=-\sum_{x\in A}p(x)\sum_{y\in B}p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x)p(y\mid x)\log p(y\mid x)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)
    \end{aligned}
    $$

    *The last step uses $p(x,y)=p(x)\,p(y\mid x)$ (definition of conditional probability).*

!!! warning "易错点"
    - 结果里**权重是联合概率** $p(x,y)$，**对数里是条件概率** $p(y\mid x)$。写成 $\log p(x,y)$ 就变成联合熵了。
    - $p(x)p(y\mid x)=p(x,y)$ 来自条件概率的**定义**，任何 $X$、$Y$ 都成立，不需要独立。
    - 证明题每一步都要写理由（by definition / by ①），老师板书就是这样标注的。

### Slide 43 · 用等价公式再算一次：仍是 0.25 { #s43 }

![L07 Slide 43](../assets/slides/L07/s043.jpg){ .slide loading=lazy }

**这一页在说什么**：同一张表，先列出四个条件概率：

- $p(Y=1\mid X=1)=0$，$p(Y=2\mid X=1)=1$；
- $p(Y=1\mid X=2)=\frac{1}{2}$，$p(Y=2\mid X=2)=\frac{1}{2}$。

再代入第 42 页的公式：

$$
H(Y\mid X)=-0\log 0-\frac{3}{4}\log 1-\frac{1}{8}\log\frac{1}{2}-\frac{1}{8}\log\frac{1}{2}=0.25\text{ bit}
$$

!!! example "手算演示：逐项核对"
    | $(x,y)$ | $p(x,y)$ | $p(y\mid x)$ | $-p(x,y)\log_2 p(y\mid x)$ |
    |---|---|---|---|
    | $(1,1)$ | $0$ | $0$ | $0$（约定 $0\log 0=0$） |
    | $(1,2)$ | $3/4$ | $1$ | $-\frac{3}{4}\times 0=0$ |
    | $(2,1)$ | $1/8$ | $1/2$ | $-\frac{1}{8}\times(-1)=0.125$ |
    | $(2,2)$ | $1/8$ | $1/2$ | $0.125$ |
    | 合计 | 1 | | **0.25** |
    
    与第 41 页的结果完全一致，说明两种算法等价。课件写的第一项 "$-0\log 0$" 其实是 $-p(1,1)\log p(Y=1\mid X=1)=-0\times\log 0$，按约定为 0。

!!! warning "易错点"
    **条件熵不对称：$H(Y\mid X)\ne H(X\mid Y)$。** 同一张表反过来算 $H(X\mid Y)$（本站补充）：$p(Y=1)=\frac{1}{8}$，$p(Y=2)=\frac{7}{8}$。
    
    - $Y=1$ 列归一化：$(0,1)$ → 熵 0；
    - $Y=2$ 列归一化：$(\frac{3/4}{7/8},\frac{1/8}{7/8})=(\frac{6}{7},\frac{1}{7})$ → 熵 $\frac{6}{7}\log_2\frac{7}{6}+\frac{1}{7}\log_2 7\approx 0.1906+0.4011=0.5917$；
    - $H(X\mid Y)=\frac{1}{8}\times 0+\frac{7}{8}\times 0.5917\approx 0.518$ bit。
    
    $0.518\ne 0.25$。条件熵**不对称**，题目问哪个就按哪个变量分组。


### ✍️ 练习 · 2026 课堂练习 Ex.4 Q4 · 条件熵 H(X|Y) 的两种算法 { #EX26-2Oct-3 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q4（2 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 40](#s40)、[Slide 41](#s41)、[Slide 42](#s42)、[Slide 43](#s43)

!!! question "题目（原文）"
    **Q4 Conditional Entropy**

    | X \ Y | 1 | 2 |
    |---|---|---|
    | 1 | 1/4 | 0 |
    | 2 | 1/4 | 1/2 |

    (a) Calculate the conditional entropy of H(X|Y).

    (b) Calculate H(X|Y) as

    $$
    -\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    where A = {1, 2} and B = {1, 2}.

??? success "分步解析与答案"
    **思路**：注意方向！课件第 41–43 页算的是 $H(Y\mid X)$（按**行**分组），本题要的是 $H(X\mid Y)$（按**列**分组）。把第 40、42 页公式里的 $X$、$Y$ 对调：

    $$
    H(X\mid Y)=\sum_{y\in B}p(y)\,H(X\mid Y=y)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    **Step 1：列和 = $Y$ 的边缘概率**（老师用红笔写在表下）

    $p(Y=1)=\frac14+\frac14=\frac12$，$p(Y=2)=0+\frac12=\frac12$。

    **Step 2：每列除以列和 = 条件分布 $p(x\mid y)$**

    | | $Y=1$ | $Y=2$ |
    |---|---|---|
    | $P(X=1\mid Y)$ | $\frac{1/4}{1/2}=\frac12$ | $\frac{0}{1/2}=0$ |
    | $P(X=2\mid Y)$ | $\frac{1/4}{1/2}=\frac12$ | $\frac{1/2}{1/2}=1$ |

    **(a) 用定义算**

    - $Y=1$ 时 $X$ 是 $(\frac12,\frac12)$，五五开：$H(X\mid Y=1)=-\frac12\log\frac12-\frac12\log\frac12=1$ bit；
    - $Y=2$ 时 $X$ 一定是 2：$H(X\mid Y=2)=-0\log 0-1\log 1=0$ bit。

    $$
    H(X\mid Y)=\tfrac12\times H(X\mid Y=1)+\tfrac12\times H(X\mid Y=2)=\tfrac12\times 1+\tfrac12\times 0=\tfrac12\text{ bit}
    $$

    **(b) 用双重求和公式算**

    老师先列出四个条件概率：$P(X=1\mid Y=1)=\frac12$，$P(X=2\mid Y=1)=\frac12$，$P(X=1\mid Y=2)=0$，$P(X=2\mid Y=2)=1$。然后：

    $$
    H(X\mid Y)=-\tfrac14\log\tfrac12-\tfrac14\log\tfrac12-0\log 0-\tfrac12\log 1=\tfrac12\text{ bit}
    $$

    逐项对照（权重是联合概率，对数里是条件概率）：

    | $(x,y)$ | $p(x,y)$ | $p(x\mid y)$ | $-p(x,y)\log_2 p(x\mid y)$ |
    |---|---|---|---|
    | $(1,1)$ | $1/4$ | $1/2$ | $-\frac14\times(-1)=0.25$ |
    | $(2,1)$ | $1/4$ | $1/2$ | $0.25$ |
    | $(1,2)$ | $0$ | $0$ | $0$（约定 $0\log 0=0$） |
    | $(2,2)$ | $1/2$ | $1$ | $-\frac12\times 0=0$ |
    | 合计 | | | **0.5** |

    两种方法都得 $\frac12$ bit。

    **自查（补充，用链式法则）**：$H(Y)=1$，$H(X,Y)=-\frac14\log\frac14\times 2-\frac12\log\frac12=0.5+0.5+0.5=1.5$，所以 $H(X\mid Y)=H(X,Y)-H(Y)=0.5$ ✓。

    （老师在 (b) 的四个条件概率后面也写了 "bit"，那是顺手的笔误：概率没有单位，只有熵的单位是 bit。）

    **最终答案**：(a) $H(X\mid Y)=\frac12$ bit；(b) $H(X\mid Y)=\frac12$ bit。

    **考场标准答法（English）**

    *(a) $P(Y=1)=\frac14+\frac14=\frac12$, $P(Y=2)=0+\frac12=\frac12$. Given Y = 1, X is (1/2, 1/2), so $H(X\mid Y=1)=1$ bit; given Y = 2, X = 2 with probability 1, so $H(X\mid Y=2)=0$ bit. $H(X\mid Y)=\frac12\times 1+\frac12\times 0=\frac12$ bit.*

    *(b) $P(X=1\mid Y=1)=\frac12$, $P(X=2\mid Y=1)=\frac12$, $P(X=1\mid Y=2)=0$, $P(X=2\mid Y=2)=1$. $H(X\mid Y)=-\frac14\log\frac12-\frac14\log\frac12-0\log 0-\frac12\log 1=\frac12$ bit.*

    **历年同题**：历年课堂练习 EX04 Q4（表格、问法、答案都相同）。

!!! warning "易错点"
    - **方向别搞反**：$H(X\mid Y)$ 是"已知 $Y$"，按列归一化、用列和 $p(y)$ 加权。照抄课件第 41 页按行算，得到的是 $H(Y\mid X)$。
    - (b) 的公式里，系数用**联合概率** $p(x,y)$，对数里用**条件概率** $p(x\mid y)$，两者不能混。
    - $0\log 0$ 记为 0；$\log 1=0$，所以 $(2,2)$ 那一项也是 0。

### ✍️ 练习 · 2026 HW2 Q2(a) · 3×3 联合分布表求条件熵 H(X|Y)（两种方法） { #HW26-2-Q2a }

<span class="src src-hw26">2026 HW2 Q2(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 30](#s30)、[Slide 32](#s32)、[Slide 40](#s40)、[Slide 42](#s42)、[Slide 43](#s43)

!!! question "题目（原文）"
    Q2 [20 Marks]

    (a) Consider two random variables X and Y with the following probabilistic table.

    | X \ Y | 1 | 2 | 3 |
    |---|---|---|---|
    | 1 | 0 | 1/8 | 1/8 |
    | 2 | 1/2 | 0 | 1/8 |
    | 3 | 1/8 | 0 | 0 |

    (i) Calculate the conditional entropy of H(X|Y) by using the original definition of the conditional entropy.

    (ii) Calculate H(X|Y) as

    $$
    -\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x\mid y)
    $$

    where A = {1, 2, 3} and B = {1, 2, 3}.

??? success "分步解析与答案"
    **思路**：和上一题 Ex.4 Q4 完全同一个套路，只是表变成 3×3。要求的是 $H(X\mid Y)$，所以按**列**（$Y$）分组：(i) 用定义 $H(X\mid Y)=\sum_y p(y)H(X\mid Y=y)$；(ii) 用双重求和公式。对数以 2 为底。

    **Step 1：列和 $p(y)$**

    - $p(Y=1)=0+\frac12+\frac18=\frac58$
    - $p(Y=2)=\frac18+0+0=\frac18$
    - $p(Y=3)=\frac18+\frac18+0=\frac14$

    （核对：$\frac58+\frac18+\frac28=1$ ✓。）

    **Step 2：每列除以列和，得条件概率**（官方解答的表）

    | | $Y=1$ | $Y=2$ | $Y=3$ |
    |---|---|---|---|
    | $P(X=1\mid Y)$ | 0 | 1 | 0.5 |
    | $P(X=2\mid Y)$ | 0.8 | 0 | 0.5 |
    | $P(X=3\mid Y)$ | 0.2 | 0 | 0 |

    例如 $P(X=2\mid Y=1)=\frac{1/2}{5/8}=\frac45=0.8$，$P(X=3\mid Y=1)=\frac{1/8}{5/8}=\frac15=0.2$，$P(X=1\mid Y=3)=\frac{1/8}{1/4}=0.5$。

    **(i) 用定义**

    $$
    H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219
    $$

    （$-0.8\log_2 0.8=0.8\times 0.3219=0.2575$，$-0.2\log_2 0.2=0.2\times 2.3219=0.4644$，相加 0.7219。）

    $H(X\mid Y=2)=0$（$Y=2$ 时 $X$ 一定是 1，没有不确定性）；$H(X\mid Y=3)=1$（$X$ 在 1、2 之间五五开）。

    $$
    \begin{aligned}
    H(X\mid Y)&=\tfrac58 H(X\mid Y=1)+\tfrac18 H(X\mid Y=2)+\tfrac14 H(X\mid Y=3)\\
    &=\tfrac58\times 0.7219+\tfrac18\times 0+\tfrac14\times 1\\
    &=0.4512+0+0.25=0.7012
    \end{aligned}
    $$

    （官方解答把第二个条件熵写成 "$H(X\mid Y=1)=0$"，是笔误，应为 $H(X\mid Y=2)=0$。）

    **(ii) 用双重求和公式**

    $$
    H(X\mid Y)=-\tfrac12\log 0.8-\tfrac18\log 0.2-\tfrac18\log 1-\tfrac18\log\tfrac12-\tfrac18\log\tfrac12=0.7012
    $$

    只有 5 个非零格子有贡献，逐项对照官方式子的顺序：

    | $(x,y)$ | $p(x,y)$ | $p(x\mid y)$ | $-p(x,y)\log_2 p(x\mid y)$ |
    |---|---|---|---|
    | $(2,1)$ | $1/2$ | 0.8 | $0.5\times 0.3219=0.1610$ |
    | $(3,1)$ | $1/8$ | 0.2 | $0.125\times 2.3219=0.2902$ |
    | $(1,2)$ | $1/8$ | 1 | $0$（$\log 1=0$） |
    | $(1,3)$ | $1/8$ | 0.5 | $0.125$ |
    | $(2,3)$ | $1/8$ | 0.5 | $0.125$ |
    | 其余 4 格 | 0 | — | 0（$0\log 0=0$） |
    | 合计 | | | **0.7012** |

    两种方法结果相同。

    **自查（补充，用链式法则）**：$H(X,Y)$：4 个 $\frac18$ 格、1 个 $\frac12$ 格，$=4\times 0.375+0.5=2$；$H(Y)=-\frac58\log\frac58-\frac18\log\frac18-\frac14\log\frac14\approx 0.4238+0.375+0.5=1.2988$；$H(X\mid Y)=H(X,Y)-H(Y)\approx 0.7012$ ✓。

    **最终答案**：(i) $H(X\mid Y)=0.7012$ bit；(ii) $H(X\mid Y)=0.7012$ bit。

    **考场标准答法（English）**

    *(i) $P(Y=1)=\frac58$, $P(Y=2)=\frac18$, $P(Y=3)=\frac14$. $P(X=1\mid Y=1)=0$, $P(X=2\mid Y=1)=0.8$, $P(X=3\mid Y=1)=0.2$; $P(X=1\mid Y=2)=1$; $P(X=1\mid Y=3)=P(X=2\mid Y=3)=0.5$. $H(X\mid Y=1)=-0.8\log 0.8-0.2\log 0.2=0.7219$, $H(X\mid Y=2)=0$, $H(X\mid Y=3)=1$. Therefore $H(X\mid Y)=\frac58\times 0.7219+\frac18\times 0+\frac14\times 1=0.7012$.*

    *(ii) $H(X\mid Y)=-\frac12\log 0.8-\frac18\log 0.2-\frac18\log 1-\frac18\log\frac12-\frac18\log\frac12=0.7012$.*

    **历年同题**：历年作业 HW2 Q4 (B04)（表格与问法完全相同，官方答案也是 0.7012）。

!!! warning "易错点"
    - **按列归一化**：问的是 $H(X\mid Y)$，权重是列和 $\frac58,\frac18,\frac14$。课件例子（第 41–43 页）算的是 $H(Y\mid X)$、按行归一化，照搬就错。
    - (ii) 里系数用 $p(x,y)$，对数里用 $p(x\mid y)$；例如 $(2,1)$ 那一项是 $-\frac12\log 0.8$，不是 $-\frac12\log\frac12$。
    - 零格子贡献 0；$\log 1=0$ 的那一项也是 0，但最好照官方写法写出来，表示没有漏项。
    - 保留 4 位小数：0.7219、0.7012。

### Slides 44–45 · 链式法则 (Chain Rule) { #s44 }
<span id="s45"></span>

![L07 Slide 45](../assets/slides/L07/s045.jpg){ .slide loading=lazy }

??? abstract "查看第 44–45 页原图（逐步展示）"
    ![L07 Slide 44](../assets/slides/L07/s044.jpg){ .slide loading=lazy }
    ![L07 Slide 45](../assets/slides/L07/s045.jpg){ .slide loading=lazy }

**这两页在说什么**

- **第 44 页**：两个变量的链式法则

$$
H(X,Y)=H(X)+H(Y\mid X)
$$

- **第 45 页**：推广到 $k$ 个变量

$$
H(X_1,\dots,X_{k-1},X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})
$$

**含义**："同时知道 $X$ 和 $Y$ 需要的信息" = "先知道 $X$ 需要的信息" + "知道 $X$ 后再知道 $Y$ 还需要的信息"。

**证明（两个变量）**：由 $p(x,y)=p(x)\,p(y\mid x)$，取对数得 $\log_2 p(x,y)=\log_2 p(x)+\log_2 p(y\mid x)$，于是

$$
\begin{aligned}
H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(x,y)\\
&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\big[\log_2 p(x)+\log_2 p(y\mid x)\big]\\
&=-\sum_{x\in A}\Big(\sum_{y\in B}p(x,y)\Big)\log_2 p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)\\
&=-\sum_{x\in A}p(x)\log_2 p(x)+H(Y\mid X)\\
&=H(X)+H(Y\mid X)
\end{aligned}
$$

第三行到第四行用了 $\sum_{y}p(x,y)=p(x)$（边缘概率），以及第 42 页的条件熵公式。

**$k$ 个变量的版本**：把 $(X_1,\dots,X_{k-1})$ 整体看成一个"大变量" $X$，$X_k$ 看成 $Y$，直接套用两变量版本即可。反复使用还能完全展开（补充）：

$$
H(X_1,\dots,X_k)=H(X_1)+H(X_2\mid X_1)+H(X_3\mid X_1,X_2)+\cdots+H(X_k\mid X_1,\dots,X_{k-1})
$$

!!! example "手算验证：用前面两张表核对链式法则"
    **第 41 页的表**：$H(X)=-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{4}\log_2\frac{1}{4}\approx 0.8113$，$H(Y\mid X)=0.25$。直接算联合熵：
    
    $$
    H(X,Y)=-\frac{3}{4}\log_2\frac{3}{4}-\frac{1}{8}\log_2\frac{1}{8}-\frac{1}{8}\log_2\frac{1}{8}-0\approx 0.3113+0.375+0.375=1.0613
    $$
    
    而 $H(X)+H(Y\mid X)=0.8113+0.25=1.0613$ ✓。
    
    **第 33 页的表**：$H(X_1)\approx 0.8113$；$X_1=1$ 行归一化为 $(\frac{1}{3},\frac{2}{3})$，熵 $\approx 0.5283+0.3900=0.9183$；$X_1=2$ 行为 $(0,1)$，熵 0。所以 $H(X_2\mid X_1)=\frac{3}{4}\times 0.9183\approx 0.6887$，$H(X_1)+H(X_2\mid X_1)=0.8113+0.6887=1.5=H(X_1,X_2)$ ✓。

!!! info "直观理解：多一个维度，熵只增不减"
    因为 $H(Y\mid X)\ge 0$（第 40 页），链式法则立刻给出
    
    $$
    H(X,Y)=H(X)+H(Y\mid X)\ge H(X)
    $$
    
    即**往子空间里加维度，熵不会变小**；反过来，**从子空间里删掉维度，熵不会变大**。下一页的引理就是这句话。

!!! tip "考点"
    *Chain rule: $H(X,Y)=H(X)+H(Y\mid X)$; more generally $H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$.* 计算题可以用它"由两个量求第三个"，例如已知 $H(X,Y)$ 和 $H(X)$ 求 $H(Y\mid X)$。

---


### ✍️ 练习 · 2026 课堂练习（2 Oct）· 证明链式法则 H(X,Y) = H(X) + H(Y|X) { #EX26-2Oct-5 }

<span class="src src-ex26">2026 课堂练习（2 Oct 课上推导）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 30](#s30)、[Slide 32](#s32)、[Slide 42](#s42)、[Slides 44–45](#s44)、[Slide 47](#s47)

!!! question "题目（据老师板书标题整理）"
    Show that

    $$
    H(X,Y)=H(X)+H(Y\mid X)
    $$

    （历年 Final 的问法：*Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X. Prove that H(X, Y) = H(X) + H(Y | X).*）

??? success "分步解析与答案"
    **思路**：从联合熵的定义出发，把 $p(x,y)$ 拆成 $p(x)\,p(y\mid x)$，对数拆成两项，两项分别凑成 $H(X)$ 和 $H(Y\mid X)$。用到上一题列出的三条规则：

    - ①（rule 1）$p(y\mid x)=\dfrac{p(x,y)}{p(x)}$，即 $p(x,y)=p(x)\,p(y\mid x)$；
    - ②（rule 2）$\log(AB)=\log A+\log B$；
    - ③（rule 3）$\sum_{y\in B}p(x,y)=p(x)$。

    **老师的证明（第 9 页），逐行解释**

    $$
    \begin{aligned}
    H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y) &&\text{(by Def}^{\text{n}}\text{)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log\big[p(x)\cdot p(y\mid x)\big] &&\text{(by rule 1)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\big[\log p(x)+\log p(y\mid x)\big] &&\text{(by rule 2)}\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=-\sum_{x\in A}p(x)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x) &&\text{(by rule 3)}\\
    &=H(X)+H(Y\mid X) &&\text{(by Def}^{\text{n}}\text{)}
    \end{aligned}
    $$

    - **第 1 行**：两个变量的联合熵定义（第 32 页，$n=2$）。
    - **第 2 行**（红色波浪线标出对数里的 $p(x,y)$）：只替换**对数里面**的 $p(x,y)$，换成 $p(x)\,p(y\mid x)$；前面的权重 $p(x,y)$ 不动。
    - **第 3 行**（绿色波浪线）：对数把乘积拆成和。
    - **第 4 行**：乘法分配律，把一个双重求和拆成两个。
    - **第 5 行**（蓝色括号）：第一项里 $\log p(x)$ 与 $y$ 无关，可以提到内层求和外面：$\sum_x\big(\sum_y p(x,y)\big)\log p(x)$，再由 ③ 把 $\sum_y p(x,y)$ 换成 $p(x)$。
    - **第 6 行**（红色下划线把两项分别连到 $H(X)$、$H(Y\mid X)$）：第一项是 $H(X)$ 的定义（第 30 页）；第二项是 $H(Y\mid X)$ 的双重求和形式（第 42 页，上一题刚证过）。证毕。

    **这个结论有什么用**：$H(Y\mid X)\ge 0$，所以 $H(X,Y)\ge H(X)$——往子空间里多加一个维度，熵不会变小。这正是第 47 页引理（good clustering 向下封闭）的证明核心，也是熵方法能用 Apriori 的原因。

    **最终答案**：如上，$H(X,Y)=H(X)+H(Y\mid X)$。

    **考场标准答法（English）**（与 2022 Final 官方证明一致）

    *Let A be the set of all possible outcomes of random variable X. Let B be the set of all possible outcomes of random variable Y.*

    $$
    \begin{aligned}
    H(X,Y)&=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x,y)\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log[p(x)\,p(y\mid x)]\\
    &=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=-\sum_{x\in A}p(x)\log p(x)-\sum_{x\in A}\sum_{y\in B}p(x,y)\log p(y\mid x)\\
    &=H(X)+H(Y\mid X)
    \end{aligned}
    $$

    *(Step 2 uses $p(x,y)=p(x)p(y\mid x)$; step 4 uses $\sum_{y\in B}p(x,y)=p(x)$; the last step uses the definitions of $H(X)$ and $H(Y\mid X)=-\sum_{x}\sum_{y}p(x,y)\log p(y\mid x)$.)*

    **历年 Final 同题**：[2020 Final Q8](../papers/final-2020.md#q8) 的 (b)（无官方答案）和 [2022 Final Q5](../papers/final-2022.md#q5) 的 (b)（官方证明与本题相同）都考了这个证明，作为子空间聚类大题的最后一问。这是本章**最可能原样再考**的证明之一。

!!! warning "易错点"
    - $p(x,y)=p(x)\,p(y\mid x)$ 是条件概率的**定义**，不需要也不能假设 $X$、$Y$ 独立；写成 $p(x,y)=p(x)p(y)$ 就错了。
    - 第 2 行只替换**对数里面**的 $p(x,y)$，外面的权重仍是 $p(x,y)$。
    - 第 5 行要说明用了 $\sum_y p(x,y)=p(x)$（边缘概率），否则第一项凑不成 $H(X)$。
    - 最后一步依赖 $H(Y\mid X)$ 的双重求和形式（第 42 页），考试时可以写一句 "by the definition of conditional entropy"。

## 方法二（下）：算法——向下封闭性质与 Apriori { #sec-1-entropy-algorithm }

### Slide 46 · 路线图：Algorithm { #s46 }

![L07 Slide 46](../assets/slides/L07/s046.jpg){ .slide loading=lazy }

同一张大纲，这次圈出 **Algorithm**（下面是 Property 和 Apriori）。熵、条件熵、链式法则都准备好了，现在用它们证明一个性质，再用 Apriori 找出所有低熵子空间。

### Slide 47 · 性质（引理）：good clustering 向下封闭 { #s47 }

![L07 Slide 47](../assets/slides/L07/s047.jpg){ .slide loading=lazy }

**这一页在说什么**

右上角重复定义：给定 $\omega$，若 $H(X_1,\dots,X_k)\le\omega$，则 $k$ 个维度 good clustering。

> **Lemma: If a k-dimensional subspace $X_1,\dots,X_k$ has good clustering, then each of the (k−1)-dimensional projections of this space has also good clustering.**
> 引理：若 $k$ 维子空间 $X_1,\dots,X_k$ 聚类良好，则它的**每一个** $(k-1)$ 维投影也聚类良好。

**课件的证明（逐行解释）**

**第 1 步**：因为子空间 $X_1,\dots,X_k$ good clustering，所以 $H(X_1,\dots,X_k)\le\omega$。

**第 2 步**：考虑一个 $(k-1)$ 维投影，比如 $X_1,\dots,X_{k-1}$（去掉 $X_k$）：

$$
\begin{aligned}
H(X_1,\dots,X_{k-1})&\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})\quad(\text{conditional entropy}\ge 0)\\
&=H(X_1,\dots,X_k)\quad(\text{chain rule})\\
&\le\omega\quad(\text{given})
\end{aligned}
$$

**第 3 步**：所以 $X_1,\dots,X_{k-1}$ 也 good clustering。证毕。

**为什么对"每一个"投影都成立**：课件只写了去掉 $X_k$ 的情形（"say $X_1,\dots,X_{k-1}$"，即不失一般性）。去掉任意一个 $X_j$ 时，把 $X_j$ 改名放到最后即可——联合熵与变量的排列顺序无关，所以同样的推导成立。

!!! info "直观理解：这就是熵版的 Apriori 性质"
    | | 关联规则 Apriori | 稠密单元法（第 14 页） | 熵方法（本页） |
    |---|---|---|---|
    | 好的标准 | support $\ge$ min_sup | density $\ge T$ | $H\le\omega$ |
    | 向下封闭 | 频繁项集的子集都频繁 | 稠密单元的投影都稠密 | 低熵子空间的投影都低熵 |
    | 剪枝用的逆否命题 | 有子集不频繁 → 本身不频繁 | 有投影不稠密 → 本身不稠密 | 有 $(k-1)$ 维投影 $H>\omega$ → 本身 $H>\omega$ |
    
    底层原因：去掉一个维度，熵只减不增（第 44–45 页）。

!!! example "用第 37 页的数字验证（本站补充）"
    $H(\text{Age},\text{Income})=1.75$，$H(\text{Age})\approx 1.406\le 1.75$，$H(\text{Income})\approx 1.299\le 1.75$。若取 $\omega=1.8$，二维 good clustering，它的两个一维投影也都 good clustering ✓。若取 $\omega=1.35$，$H(\text{Age})\approx 1.406>1.35$ 不好，由逆否命题，二维 $\{\text{Age},\text{Income}\}$ 不用算就知道 $>1.35$（实际 1.75）。

!!! tip "考点"
    **证明题标准答法（English）：**
    
    *Proof. Since $X_1,\dots,X_k$ has good clustering, $H(X_1,\dots,X_k)\le\omega$. Consider any $(k-1)$-dimensional projection; without loss of generality, let it be $X_1,\dots,X_{k-1}$. Since conditional entropy is non-negative, $H(X_k\mid X_1,\dots,X_{k-1})\ge 0$. By the chain rule,*
    
    $$
    H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})=H(X_1,\dots,X_k)\le\omega
    $$
    
    *Hence $X_1,\dots,X_{k-1}$ also has good clustering.* $\blacksquare$
    
    关键两步缺一不可：①**条件熵非负**（解释第一个 $\le$）；②**链式法则**（解释等号）。

!!! warning "易错点"
    - 引理方向是"**高维好 ⇒ 低维好**"，反过来不成立：两个一维都低熵，合起来的二维熵可能超过 $\omega$（例如 $H(X)=H(Y)=0.15$，若 $X$、$Y$ 独立则 $H(X,Y)=0.3>0.2$）。所以 Apriori 的候选仍要真的去算熵。
    - 证明里第一个 $\le$ 的理由要明确写成 *conditional entropy is non-negative*（它是各个 $H(Y\mid X=x)\ge 0$ 以 $p(x)$ 为权的加权平均），不要只含糊地写"熵非负"；等号的理由要写 *chain rule*。


### ✍️ 练习 · 历年作业 HW2 Q3 (B03) · 子空间越大，越不容易有好聚类（证明） { #PHW2-Q3 }

<span class="src src-hwpast">历年作业 HW2 Q3 (B03)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 37](#s37)、[Slide 38](#s38)、[Slides 44–45](#s44)、[Slide 47](#s47)

!!! question "题目（原文）"
    Consider the entropy-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2.

    (a) Is the following statement true? If yes, please give a formal proof. If no, please give a counter example.

    "When the size of the subspace is larger, it is less likely or equally likely that the subspace has a good clustering."

??? success "分步解析与答案"
    **思路**：good clustering 的条件是 $H\le\omega$（第 38 页）。只要证明"**子空间越大，熵越大（至少不变小）**"，即对 $S'\subset S$ 有 $H(S')\le H(S)$，那么大子空间满足 $H\le\omega$ 的难度就只会更大，命题成立。官方解答**直接用单元格密度**证明（不用链式法则）。

    **官方答案：Yes.** 证明如下。

    **设定**

    - 子空间 $S$ 的大小为 $k$，含有数据点的单元有 $s$ 个：$u_1,u_2,\dots,u_s$，单元 $u_i$ 的密度为 $d_i$（$i\in[1,s]$）。
    - 子空间 $S'$ 的大小为 $k'$，$k'<k$ 且 $S'\subset S$；含有数据点的单元有 $s'$ 个：$u_1',\dots,u_{s'}'$，密度为 $d_i'$。注意 $s'\le s$。

    **关键观察**：对 $S'$ 的每个单元 $u_i'$，存在 $S$ 中的一组单元 $X_i$，使得 $u_i'$ 里的数据点**恰好等于** $X_i$ 中所有单元的数据点之和。所以

    $$
    d_i'=\sum_{u_j\in X_i}d_j
    $$

    又因为 $d_i'\ge d_j$（对每个 $u_j\in X_i$），且 $d_i',d_j\le 1$，所以 $\log d_i'\ge\log d_j$。

    **熵的比较**

    $$
    \begin{aligned}
    \text{Entropy of }S'&=-\sum_{u_i'}\big(d_i'\log d_i'\big)\\
    &=-\sum_{u_i'}\Big(\big(\sum_{u_j\in X_i}d_j\big)\log d_i'\Big)\\
    &=-\sum_{u_i'}\Big(\sum_{u_j\in X_i}\big(d_j\cdot\log d_i'\big)\Big)\\
    &\le-\sum_{u_i'}\Big(\sum_{u_j\in X_i}\big(d_j\cdot\log d_j\big)\Big)\\
    &=-\sum_{u_j}d_j\log d_j\\
    &=\text{Entropy of }S
    \end{aligned}
    $$

    即 $S'$ 的熵 $\le$ $S$ 的熵。（官方原文外层求和写成 "$\sum_{u_i}$"，意思是对 $S'$ 的单元 $u_i'$ 求和，这里按意思写成 $u_i'$。）

    **逐步解释**

    - **"恰好等于一组单元的并"**：$S'$ 少了几个维度。$S$ 里的一个格子投影到 $S'$ 上，只会落进 $S'$ 的某一个格子；反过来，$S'$ 的一个格子 $u_i'$ 就是 $S$ 中"在 $S'$ 那几维上取同样区间"的所有格子拼起来。例如 Ex.4 的数据里，$\{X\}$ 的单元 X2（密度 0.4）$=$ $\{X,Z\}$ 中 (X2, Z1) 0.1 + (X2, Z3) 0.2 + (X2, Z4) 0.1。
    - **第 2 行**：把 $d_i'$ 换成 $\sum_{u_j\in X_i}d_j$。
    - **第 3 行**：$\log d_i'$ 乘进求和号里。
    - **第 4 行（唯一的不等号）**：$\log d_i'\ge\log d_j$，两边乘以 $-d_j\le 0$，不等号反向：$-d_j\log d_i'\le-d_j\log d_j$。逐项相加即得。直观上，大格子的密度更大，"惊讶程度" $-\log d$ 更小。
    - **第 5 行**：每个 $u_j$ 恰好属于一个 $X_i$，双重求和就是对 $S$ 的全部单元求和一次。

    **回到命题**：$S'\subset S\Rightarrow H(S')\le H(S)$。如果大子空间 $S$ good clustering（$H(S)\le\omega$），它的小子空间一定也是；反过来，小子空间是 good 的，大子空间却可能不是。所以子空间越大，满足 $H\le\omega$ 的可能性**更小或相等**，命题为真。

    !!! info "另一种证法（课件第 47 页的思路）"
        也可以用链式法则：把 $S$ 的维度分成 $S'$ 和其余维度 $R$，则

        $$
        H(S)=H(S')+H(R\mid S')\ge H(S')
        $$

        因为条件熵非负。第 47 页的引理就是这个不等式在 $k'=k-1$ 时的情形。官方解答用的是密度直接比较，两种证法都可以。

    **最终答案**：True。对任意 $S'\subset S$，$H(S')\le H(S)$，所以子空间越大越不容易（或同样容易）满足 $H\le\omega$。

    **考场标准答法（English）**

    *Yes. Consider a subspace S of size k with s units containing data points, $u_1,\dots,u_s$, where $u_i$ has density $d_i$. Consider a subspace $S'\subset S$ of size $k'<k$ with $s'$ units containing data points, $u_1',\dots,u_{s'}'$, with densities $d_i'$ ($s'\le s$). For each unit $u_i'$ of $S'$, there is a set $X_i$ of units of S such that the data points in $u_i'$ are exactly the data points of all units in $X_i$, so $d_i'=\sum_{u_j\in X_i}d_j$. Hence $d_i'\ge d_j$ and $\log d_i'\ge\log d_j$ for all $u_j\in X_i$. Then*

    $$
    \begin{aligned}
    H(S')&=-\sum_{u_i'}d_i'\log d_i'=-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_i'\\
    &\le-\sum_{u_i'}\sum_{u_j\in X_i}d_j\log d_j=-\sum_{u_j}d_j\log d_j=H(S)
    \end{aligned}
    $$

    *Since good clustering requires $H\le\omega$ and the entropy of a larger subspace is at least that of its subspaces, a larger subspace is less likely or equally likely to have a good clustering.*

!!! warning "易错点"
    - 不等号的方向：$\log d_i'\ge\log d_j$ 乘以负数 $-d_j$ 后变成 $\le$，写错方向整个证明就反了。
    - 题目要 *formal proof*，不能只举例子说明"维数多了格子多了"。可以用官方的密度证法，也可以用链式法则 + 条件熵非负（第 47 页），两种都要写完整。
    - 结论要落回题目：熵越大越难满足 $H\le\omega$，所以 *less likely or equally likely*。

### Slide 48 · 用 Apriori 找出所有低熵子空间 { #s48 }

![L07 Slide 48](../assets/slides/L07/s048.jpg){ .slide loading=lazy }

**这一页在说什么**：黄色框设定任务 **Suppose we want to find sub-spaces with entropy <= 0.2**（$\omega=0.2$）；正文 **We can make use of apriori approach to solve the problem.**——有了第 47 页的向下封闭性质，就能用 Apriori 求解。

**对应关系表（注意和稠密单元法的区别）**

| Apriori（关联规则） | 熵方法 | 稠密单元法（对比） |
|---|---|---|
| 项 (item) | **一个维度**，如 Age | 一个维度上的**一个区间**，如 A3 |
| $k$ 项集 | $k$ 维子空间（$k$ 个维度的集合） | $k$ 维单元 |
| 频繁：support $\ge$ min_sup | good clustering：$H\le\omega$ | 稠密：density $\ge T$ |
| $L_k$ | 所有 good 的 $k$ 维子空间 | 所有 $k$ 维稠密单元 |
| 计数步骤 | 扫描数据，数候选子空间**每个格子**的点，算出该子空间的熵 | 扫描数据，数候选单元的点 |

**算法步骤**（第 49–51 页会配流程图和 $H(\text{Age})=0.12$、$H(\text{Income})=0.08$ 的例子）：

1. 对每个维度 $X_i$ 算 $H(X_i)$，保留 $H(X_i)\le\omega$ 的，得 $L_1$；
2. **候选生成** $C_k$：**Join**——两个 good 的 $(k-1)$ 维子空间若前 $k-2$ 个维度相同，就合并成一个 $k$ 维候选；**Prune**——若候选的某个 $(k-1)$ 维投影不在 $L_{k-1}$ 中，就剪掉；
3. **计数**：对每个剩下的候选扫描数据、数格子、算联合熵，保留 $H\le\omega$ 的，得 $L_k$；
4. 重复直到 $L_k$ 为空。最终所有 $L_1\cup L_2\cup\cdots$ 就是全部聚类良好的子空间。之后（第 52 页）再在这些子空间里用 k-means 等现有方法找出真正的簇。

!!! example "补充：一个带剪枝的小例子（本站自拟，ω = 0.2）"
    设有 4 个维度 A、B、C、D，算得 $H(A)=0.10$，$H(B)=0.15$，$H(C)=0.12$，$H(D)=0.30$。
    
    - $L_1=\{A,B,C\}$（D 的 $0.30>0.2$，淘汰；之后所有含 D 的子空间都不用考虑）。
    - $C_2=\{AB,AC,BC\}$。假设扫描后算得 $H(AB)=0.18$，$H(AC)=0.16$，$H(BC)=0.25$，则 $L_2=\{AB,AC\}$。（这些数与熵的性质相容：每个二维熵都 $\ge$ 它的两个一维熵，也 $\le$ 两者之和；后者是补充性质 $H(X,Y)\le H(X)+H(Y)$。）
    - Join：AB 与 AC 前 1 个维度都是 A → 候选 ABC。Prune：ABC 的二维投影 BC 不在 $L_2$ → **剪掉**，不用扫描数据就知道 $H(ABC)\ge H(BC)=0.25>0.2$。
    - $C_3=\varnothing$，结束。全部聚类良好的子空间：$\{A\},\{B\},\{C\},\{A,B\},\{A,C\}$。
    
    暴力法要算 $2^4-1=15$ 个子空间的熵；这里只算了 4 个一维 + 3 个二维 = 7 个。

!!! warning "易错点"
    - 熵方法里的"项"是**整个维度**，没有"同一维度两个区间不能连接"的问题；稠密单元法里的"项"是**区间**。两种 Apriori 的粒度不同，考试别混。
    - 熵方法的输出是"**哪些子空间**聚类良好"，并不直接给出簇；簇要在这些子空间里再用聚类算法找。稠密单元法则在 Step 2 直接把稠密单元连成簇。

### Slide 49 · 熵方法的 Apriori 例子：先算一维子空间的熵 { #s49 }

![L07 Slide 49](../assets/slides/L07/s049.jpg){ .slide loading=lazy }

**这一页在说什么**

- 右上黄色框沿用第 48 页的任务：**Suppose we want to find sub-spaces with entropy <= 0.2**，即阈值 $\omega=0.2$。
- 中间是 Age（横轴）× Income（纵轴）的散点图，共 10 个点，和第 11–21 页稠密单元法用的是同一份数据。图**上方**那条横线上的点，是把所有点**投影到 Age 轴**的结果；**左边**那条竖线上的点，是**投影到 Income 轴**的结果。这两条线就是一维子空间 $\{\text{Age}\}$ 和 $\{\text{Income}\}$ 各自"看到"的数据。
- 左下黄色框举例：**H(Age) = 0.12，H(Income) = 0.08**。

**这对应 Apriori 的第一层**：Apriori 总是从一维开始。对每个维度单独算熵：先把这一维切成等长区间（第 35 页），数出每个区间里的点占全部点的比例 $d$，再代入 $H=-\sum d\log_2 d$（第 37 页），最后和 $\omega$ 比较。

| 一维子空间 | 熵 | 与 $\omega=0.2$ 比较 | good clustering？ |
|---|---|---|---|
| $\{\text{Age}\}$ | 0.12 | $0.12\le 0.2$ | ✓ |
| $\{\text{Income}\}$ | 0.08 | $0.08\le 0.2$ | ✓ |

所以 $L_1=\{\{\text{Age}\},\{\text{Income}\}\}$，两个维度都进入下一层。下一层唯一的候选是 $\{\text{Age},\text{Income}\}$，流程见第 50–51 页。

!!! info "这两个数字只是示意值（推测）"
    课件写的是 "e.g."。0.12 和 0.08 是为了演示流程给的数字，不是从这张图真的算出来的。下面沿用第 21 页的网格（Age 分 A1–A6 共 6 个区间，Income 分 I1–I4 共 4 个区间）实际数一遍点，$N=10$：

    - Age 方向 A1–A6 的点数依次为 1, 0, 2, 5, 1, 1，所以 $d=0.1,0,0.2,0.5,0.1,0.1$：

    $$
    H(\text{Age})=3\times(-0.1\log_2 0.1)-0.2\log_2 0.2-0.5\log_2 0.5=3(0.3322)+0.4644+0.5\approx 1.96
    $$

    - Income 方向 I1–I4 的点数依次为 2, 2, 6, 0，所以 $d=0.2,0.2,0.6,0$：

    $$
    H(\text{Income})=2\times(-0.2\log_2 0.2)-0.6\log_2 0.6\approx 0.9288+0.4422\approx 1.37
    $$

    真实值远大于 0.2。一般来说，$m$ 个格子的熵在 $0$ 到 $\log_2 m$ 之间（6 个区间时最大是 $\log_2 6\approx 2.58$），所以历年 Final 的熵阈值一般给 2.0 这个量级。这里只要看懂流程，不必纠结 0.2 这个数。

!!! info "补充：不扫描数据，也能夹出二维熵的范围"
    - **下界（课件已有的知识）**：由链式法则和条件熵非负（第 44–47 页），$H(\text{Age},\text{Income})=H(\text{Age})+H(\text{Income}\mid\text{Age})\ge H(\text{Age})$，同理 $\ge H(\text{Income})$。所以

    $$
    H(\text{Age},\text{Income})\ge\max(0.12,\,0.08)=0.12
    $$

    - **上界（补充，课件没讲）**：信息论里还有"条件作用不会增加熵"：$H(\text{Income}\mid\text{Age})\le H(\text{Income})$。代入链式法则得 $H(X,Y)\le H(X)+H(Y)$，所以

    $$
    H(\text{Age},\text{Income})\le 0.12+0.08=0.20
    $$

    按课件给的数字，二维子空间 $\{\text{Age},\text{Income}\}$ 的熵一定在 $[0.12,\,0.20]$ 之间，必然 $\le 0.2$，是 good clustering。考试时仍然要按 Apriori 流程把熵算出来再比较。这两个界可以用来检查答案：算出的二维熵如果比某个一维熵小，或者比两个一维熵之和大，一定是算错了。

!!! warning "易错点"
    - 熵方法里 $L_1$ 的元素是**整个维度**（如 $\{\text{Age}\}$），不是某个区间（如 A3）。
    - 判断条件是 $H\le\omega$，熵越**小**越好，和稠密单元的 density $\ge T$ 方向相反。
    - 算一维熵之前，必须先把每个坐标值映射到区间。2019 Final 的区间是 [1,10]、[11,20]、[21,30]、[31,40]，例如 11 属于第 2 个区间、21 属于第 3 个区间，边界值最容易放错。

### Slides 50–51 · 熵方法的 Apriori 流程：候选生成 + 好子空间生成 { #s50 }
<span id="s51"></span>

![L07 Slide 51](../assets/slides/L07/s051.jpg){ .slide loading=lazy }

??? abstract "查看第 50–51 页原图（逐步展示）"
    ![L07 Slide 50](../assets/slides/L07/s050.jpg){ .slide loading=lazy }
    ![L07 Slide 51](../assets/slides/L07/s051.jpg){ .slide loading=lazy }

**这两页在说什么**

- **第 50 页**：左边保留第 49 页的散点图和示例熵值，右边加了一张流程图。它和第 18–19 页稠密单元法的流程图结构完全一样，只是名字换了：

```text
 L1  (所有熵 <= ω 的 1 维子空间，例如 {Age}, {Income})
  |   ┐
  |   │  Size 2 subspace Generation
  |   │    Candidate Generation
  v   │
 C2  (2 维候选子空间)
  |   │    Good Subspace Generation
  v   ┘
 L2  (所有熵 <= ω 的 2 维子空间)
  |   ┐
  |   │  Size 3 subspace Generation
  |   │    Candidate Generation
  v   │
 C3  (3 维候选子空间)
  |   │    Good Subspace Generation
  v   ┘
 L3  ……  直到 Lk 为空
```

- **第 51 页**：在流程图上加了两个气泡。**Candidate Generation** 包括 **1. Join Step（连接）** 和 **2. Prune Step（剪枝）**；**Good Subspace Generation** 就是 **Counting Step（计数）**。

**和稠密单元版（第 18–19 页）逐项对照**

| | 稠密单元法（第 18–19 页） | 熵方法（本页） |
|---|---|---|
| 每一层的名字 | $k$-dimensional Dense Unit Generation | Size $k$ subspace Generation |
| $L_k$ 里装的是 | $k$ 维稠密单元（格子） | 熵 $\le\omega$ 的 $k$ 维子空间（维度集合） |
| 计数那一步的名字 | Dense Unit Generation | Good Subspace Generation |
| 计数时具体做什么 | 数候选格子里的点，看 density $\ge T$ | 数候选子空间**每一个格子**里的点，算 $H=-\sum d\log_2 d$，看 $H\le\omega$ |

**三个步骤具体怎么做**（先把维度按固定顺序排好，例如 Age < Income < …）

1. **Join**：从 $L_{k-1}$ 里取两个子空间，如果它们前 $k-2$ 个维度完全相同、只有最后一个维度不同，就合并成一个 $k$ 维候选。例如 $\{A,B\}$ 和 $\{A,C\}$ 合并成 $\{A,B,C\}$。
2. **Prune**：候选的**每一个** $(k-1)$ 维子集（投影）都必须在 $L_{k-1}$ 里，否则删掉。依据是第 47 页引理的逆否命题：只要有一个投影的熵 $>\omega$，整个子空间的熵也 $>\omega$，不用算就知道它不好。
3. **Counting**：剩下的每个候选都要扫描一遍数据：把每个点映射到这个子空间的格子，数出每个格子的点数，得到 $d(x)$，再算联合熵。熵 $\le\omega$ 的候选进入 $L_k$。

**用第 49 页的例子走一遍**

- $L_1=\{\{\text{Age}\},\{\text{Income}\}\}$。
- Join：$k=2$ 时要求"前 $k-2=0$ 个维度相同"，这个条件自动满足，所以两个一维子空间直接合并，$C_2=\{\{\text{Age},\text{Income}\}\}$。
- Prune：它的一维投影 $\{\text{Age}\}$、$\{\text{Income}\}$ 都在 $L_1$ 里，保留。
- Counting：扫描数据，在 Age×Income 网格里数点，算 $H(\text{Age},\text{Income})$。如果 $\le 0.2$，则 $L_2=\{\{\text{Age},\text{Income}\}\}$。课件没给这个值；按第 49 页的补充，它一定落在 $[0.12,0.20]$ 内，所以是 good。
- 只有两个维度，不可能有三维候选，$C_3=\varnothing$，算法结束。

带剪枝的完整小例子见 [第 48 页](#s48) 的补充例子（A、B、C、D 四个维度）。

```text
Input : data D with dimensions X1..Xd, a grid (interval length Δ), threshold ω
L1 = { {Xi} : H(Xi) <= ω }
k  = 2
while L(k-1) is not empty:
    Ck = join(L(k-1))                                   # Join step
    Ck = { S in Ck : every (k-1)-subset of S in L(k-1) } # Prune step
    for each S in Ck:                                   # Counting step
        count the points in every cell of subspace S
        H(S) = - sum over non-empty cells x of d(x) * log2 d(x)
    Lk = { S in Ck : H(S) <= ω }
    k  = k + 1
return L1 ∪ L2 ∪ ...        # all subspaces with good clustering
```

!!! tip "考点：历年 Final 的标准题型（2019 Final Q9(b)，2020、2022 Final 也有同类题）"
    题目给 10 个三维点 $(X,Y,Z)$，每一维 [1,40] 切成 4 个区间，$\omega=2.0$，要求 "Find all subspaces containing good clusters. Please show your steps."。官方解答的骨架如下：

    1. 把每个点映射到格子，例如 $(12,11,21)\to(X2,Y2,Z3)$。
    2. **Size 1**：$H(X)=H(Y)=H(Z)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0$，所以 $L_1=\{\{X\},\{Y\},\{Z\}\}$。
    3. **Size 2**：$C_2=\{XY,XZ,YZ\}$。算得 $H(XY)=1.52$，$H(XZ)=H(YZ)=-4(0.1\log 0.1)-3(0.2\log 0.2)=2.72>2.0$，所以 $L_2=\{XY\}$。
    4. **Size 3**：$C_3=\varnothing$。$L_2$ 只有一个元素，无法 join；即使硬造出 XYZ，它的投影 XZ、YZ 也不在 $L_2$ 里，会被 prune。
    5. 答案：$\{X\},\{Y\},\{Z\},\{X,Y\}$。

    核对数字：$-0.4\log_2 0.4=0.5288$，$-0.2\log_2 0.2=0.4644$，所以 $2(0.5288)+0.4644\approx 1.522\approx 1.52$；$-0.1\log_2 0.1=0.3322$，所以 $4(0.3322)+3(0.4644)\approx 2.722\approx 2.72$ ✓。

    注意 $H(XY)=H(X)=1.52$：这份数据里，知道 X 的区间就能确定 Y 的区间（X2↔Y2、X3↔Y4、X4↔Y1），所以 $H(Y\mid X)=0$，由链式法则 $H(X,Y)=H(X)+0$。

    **English answer template**：*"For size 1, H(X) = …, H(Y) = …, H(Z) = …, all ≤ ω, so L1 = {…}. Candidate generation (join and prune): C2 = {…}. Counting step: H(XY) = … ≤ ω, H(XZ) = … > ω, … Thus L2 = {…}. C3 = ∅. Therefore, the subspaces with good clustering are …"*

!!! warning "易错点"
    - 熵方法的 Counting step 不是数"支持度"，而是对候选子空间**每一个格子**都数点，再算熵。
    - 空格子 $d=0$ 不进入求和（约定 $0\log 0=0$）；$d$ 要用小数（0.4），不能用百分数（40）。
    - $\log$ 以 2 为底；小数位数按题目要求（2019 要求保留 2 位）。
    - 课件定义 good clustering 是 $H\le\omega$。如果题目写的是 "entropy < threshold"，以题目为准；刚好等于阈值时，要写明你用的是哪种比较。

### Slide 52 · 找到低熵子空间后，再用现有方法找真正的簇 { #s52 }

![L07 Slide 52](../assets/slides/L07/s052.jpg){ .slide loading=lazy }

**这一页在说什么**

- **After finding the subspaces with entropy <= 0.2,**
- **We can find the real clusters by existing methods (e.g., k-mean) in each of the subspaces found.**

意思是：用 Apriori 找出所有熵 $\le 0.2$ 的子空间以后，再在每个找到的子空间里，用现成的聚类方法（例如 k-means）找出**真正的簇**。课件写的 "k-mean" 就是 k-means。

**为什么还要多这一步**：熵只是一个"集中程度"的总分。它告诉你"这个子空间里的数据很集中，值得去找簇"，但不告诉你簇在哪里、有几个、每个点属于哪个簇。所以熵方法是**两阶段**的：

1. **选子空间**：用熵 + Apriori 找出所有 good clustering 的子空间（第 47–51 页）；
2. **找簇**：把数据投影到每个选中的子空间（只保留这些维度），在里面跑 k-means（[L04](L04-clustering.md)）、DBSCAN（[L05](L05-other-clustering.md)）等算法。

!!! note "前置知识：k-means 一句话回顾"
    k-means 先选 $k$ 个初始中心，然后反复做两件事：① 把每个点分给离它最近的中心；② 把每个中心更新为分到它的点的均值。直到分配不再变化为止。它需要事先给定簇数 $k$。详见 [L04](L04-clustering.md)。

**和稠密单元法对比**

| | 稠密单元法 | 熵方法 |
|---|---|---|
| 第一阶段的输出 | 哪些子空间里有哪些稠密单元 | 哪些子空间的熵 $\le\omega$ |
| 怎么得到簇 | Step 2：把相邻的稠密单元连起来（第 21 页） | 在选中的子空间里另外跑 k-means 等算法 |
| 簇的样子 | 由格子拼成，可以写成区间条件 | 由所用的聚类算法决定 |

!!! tip "考点"
    简答题可能问 "How can we obtain the clusters after finding the subspaces with good clustering?"。

    *Answer: The entropy-based method only identifies the subspaces with good clustering (entropy ≤ ω). After that, we project the data points onto each subspace found and apply an existing clustering algorithm (e.g., k-means) in that subspace to find the real clusters.*

---


!!! quote "2026 课上老师补充（7 Oct）"
    **稠密单元法 vs 熵方法：优缺点对比。** 老师画了一张表：

    | | dense unit | entropy |
    |---|---|---|
    | **Adv** | can find clusters (wrt subspaces) directly | efficient if we are only interested in finding subspaces only (without clusters) |
    | **Disadv** | inefficient if we are only interested in finding subspaces only (without clusters) | cannot find clusters (wrt subspaces) directly |

    **解读**

    - **稠密单元法**的输出就是一个个稠密单元，Step 2（第 21 页）把相邻的稠密单元连起来，**直接得到簇**，还能写成区间条件。代价是它要在每个子空间里逐个单元生成候选、数点。如果你只想知道"哪些子空间值得看"，这些逐单元的工作就显得多余、低效。
    - **熵方法**给每个子空间只算**一个数**（熵），Apriori 的"项"是整个维度，只用来挑选子空间，所以只想找子空间时更高效。但熵只说明"这里的点很集中"，**不告诉你簇在哪**，还要在选出的子空间里再跑 k-means 等方法（第 52 页）。
    - 对比 Ex.4 的 Q1（稠密单元法）和 Q5（熵方法）：同一组 10 个点，两种方法选出的子空间都是 {X}、{Y}、{Z}、{X, Y}，但只有 Q1 的方法能直接写出簇。

    **英文表述**（比较题直接用）：*Dense unit-based method — advantage: it can find the clusters (w.r.t. subspaces) directly; disadvantage: it is inefficient if we are only interested in finding the subspaces (without clusters). Entropy-based method — advantage: it is efficient if we are only interested in finding the subspaces; disadvantage: it cannot find the clusters directly (we need an existing method such as k-means afterwards).*

### ✍️ 练习 · 2026 课堂练习 Ex.4 Q5 · 熵方法找出所有好子空间（ω = 2.0） { #EX26-7Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.4 Q5（7 Oct 课上讲解）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 37](#s37)、[Slide 38](#s38)、[Slide 47](#s47)、[Slides 50–51](#s50)

!!! info "此题与历年 Final 同题"
    此题与 **历年 Final 2019 Q9(b)** 相同（同样的 10 个三维点、同样的网格、熵阈值同为 2.0，问法都是 "Find all subspaces containing good clusters"），完整题目与解析见 [Final 2019 Q9(b)](../papers/final-2019.md#q9b)。

    历年同题：历年课堂练习 EX04 Q5（题目相同）；[2020 Final Q8](../papers/final-2020.md#q8)、[2022 Final Q5](../papers/final-2022.md#q5) 的 (a)(ii) 用同一组数据，只问 {X, Y}、{X, Z} 两个子空间。数据与本页 [Ex.4 Q1](#EX26-30Sept-1) 相同，点到单元的映射表可以直接拿来用。

??? success "2026 课上老师解答要点（7 Oct，与 2019 Final 参考解答一致）"
    $\omega=2.0$，对数以 2 为底。

    - **Size 1**：X：X1 0、X2 0.4、X3 0.4、X4 0.2；Y：Y1 0.2、Y2 0.4、Y3 0、Y4 0.4；Z：Z1 0.4、Z2 0、Z3 0.4、Z4 0.2。

    $$
    H(X)=H(Y)=H(Z)=-0.4\log 0.4-0.4\log 0.4-0.2\log 0.2=1.52\le 2.0
    $$

    $L_1=\{\{X\},\{Y\},\{Z\}\}$。

    - **Size 2 subspace Generation**：Candidate Generation（Join / Prune Step）得 $C_2=\{\{X,Y\},\{X,Z\},\{Y,Z\}\}$；Good Subspace Generation（Counting Step）：

    | 子空间 | 非空格子的密度 | 熵 | good？ |
    |---|---|---|---|
    | $\{X,Y\}$ | (X2, Y2) 0.4、(X3, Y4) 0.4、(X4, Y1) 0.2 | $1.52$ | ✓ |
    | $\{X,Z\}$ | 0.1 ×4（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)），0.2 ×3（(X2, Z3)、(X3, Z3)、(X4, Z1)） | $-(0.1\log 0.1)\times 4-(0.2\log 0.2)\times 3=2.72$ | ✗ |
    | $\{Y,Z\}$ | 0.1 ×4（(Y2, Z1)、(Y2, Z4)、(Y4, Z1)、(Y4, Z4)），0.2 ×3（(Y1, Z1)、(Y2, Z3)、(Y4, Z3)） | $2.72$ | ✗ |

    $L_2=\{\{X,Y\}\}$。

    - **Size 3 subspace Generation**：Join Step 得 $C_3=\{\ \}$（$L_2$ 只有一个元素，无法连接；$\{X,Y,Z\}$ 的投影 $\{X,Z\}$、$\{Y,Z\}$ 也不在 $L_2$ 中）。

    **答案**：subspaces containing good clusters $=\{\{X\},\{Y\},\{Z\},\{X,Y\}\}$。

    数值核对：$-0.4\log_2 0.4=0.5288$，$-0.2\log_2 0.2=0.4644$，$-0.1\log_2 0.1=0.3322$，所以 $2(0.5288)+0.4644=1.522$，$4(0.3322)+3(0.4644)=2.722$。

!!! warning "易错点"
    - 最终答案要列出**所有大小**的好子空间（$L_1\cup L_2$），不是只写最大的 {X, Y}。
    - 计数步骤要对候选子空间的**每一个格子**数点再算熵；条件是 $H\le\omega$（熵越小越好）。
    - 作答时沿用老师的步骤名：*Candidate Generation (Join / Prune Step)*、*Good Subspace Generation (Counting Step)*。

## 方法三：基于变换的方法——KL 变换 { #sec-2-kl-transform }

### Slide 53 · 第三类方法：Transformation-Based Method { #s53 }

![L07 Slide 53](../assets/slides/L07/s053.jpg){ .slide loading=lazy }

又回到第 10 页的方法总览：Dense Unit-based Method、Entropy-Based Method、**Transformation-Based Method**，这次橙色虚线圈出的是第三种，**基于变换的方法**。从这一页开始到第 95 页，都在讲它的代表算法 **KL 变换**。

### Slide 54 · KL 变换：把数据变换到新的维度 { #s54 }

![L07 Slide 54](../assets/slides/L07/s054.jpg){ .slide loading=lazy }

**这一页在说什么**

- 气泡说明 KL 的全称：**Karhunen-Loeve Transform**（Karhunen–Loève 变换，两个人名）。
- **The two previous approaches find the sub-space in the original dimensions.** 前两种方法找的子空间都由**原始维度**组成，例如 $\{\text{Age}\}$、$\{\text{Age},\text{Income}\}$。
- **KL-Transform "transforms" the data points from the original dimensions into other dimensions.** KL 变换先把数据点从原始维度**变换到另一组新维度**，再在新维度里找子空间。

!!! info "直观理解：为什么需要“新的维度”"
    设想数据点沿着一条**斜线**排成窄窄的一条带（第 84 页就是这样的图）：

    - 只看 $x_1$ 轴：点从左到右铺开，没有簇；
    - 只看 $x_2$ 轴：点从下到上铺开，也没有簇；
    - 但沿着**垂直于这条带**的方向看，所有点都挤在一起，簇非常明显。

    这个方向不平行于任何原始坐标轴，所以前两种方法（只考虑原始维度的子集）找不到它。KL 变换相当于把坐标系**旋转**到数据自己的"自然方向"上，新的每一维都是原始维度的线性组合，例如本例最后保留的那一维是 $y_2=\sqrt{1/2}\,x_1-\sqrt{1/2}\,x_2$（第 76 页）。

!!! info "补充：KL 变换和 PCA"
    KL 变换在数学上和**主成分分析 (PCA, Principal Component Analysis)** 是同一套计算：对协方差矩阵做特征分解，用特征向量当新坐标轴。区别只在最后一步保留哪些方向。PCA（降维）保留**最大**特征值对应的方向；本课的子空间聚类保留**最小**特征值对应的方向。原因见第 83–95 页。

!!! tip "考点"
    *Q: What is the difference between the KL-transform method and the other two subspace clustering methods?*

    *A: The dense unit-based method and the entropy-based method find subspaces formed by the **original dimensions**. The KL-transform **transforms** the data points from the original dimensions into **other (new) dimensions**, each of which is a linear combination of the original dimensions, and then finds the subspace in the transformed space.*


!!! quote "2026 课上老师补充（7 Oct）"
    **为什么要变换坐标轴：KL 变换的直观图。** 老师用三页草图说明"原始维度找不到的簇，换一组坐标轴就能找到"。

    **第 4 页：簇就在原始维度上（前两种方法能找到）**

    ```text
      X2
       |   .
       |  .           投影到 X1：所有点挤在 X1 ≈ 0 附近  → 一个簇（绿圈）
       |   .
       |  .           投影到 X2：点沿整条轴铺开          → 没有簇
       |   .
       +-------------- X1
    ```

    点排成一条贴着 $X_2$ 轴的竖直窄带。投影到 $X_1$ 上全挤在一小段里，所以原始子空间 $\{X_1\}$ 里就有簇，稠密单元法和熵方法都能找到。

    **第 5–6 页：点带是斜的（前两种方法找不到）**

    ```text
      X2                    Y1（红色新轴：沿着点带）
       |              .  ↗
       |           .
       |        .
       |     .
       |  .
       +----------------------- X1
          ↘ Y2（红色新轴：垂直于点带）
    ```

    - 投影到 $X_1$：散开；投影到 $X_2$：也散开。**任何原始维度上都没有簇。**
    - 老师画出两条红色新轴：$Y_1$ 沿着点带，$Y_2$ 垂直于点带。
    - 第 6 页：投影到 $Y_1$，点沿红线散开（没有簇）；投影到 $Y_2$，所有点挤在一小段里，用绿圈标出（**有簇**）。

    **解读**：稠密单元法和熵方法只会在**原始维度的子集**里找子空间（第 54 页第一句）。KL 变换先把坐标系**旋转**到数据自己的方向上，簇就出现在"点最挤"的那根新轴 $Y_2$ 上。数据沿 $Y_2$ 的散开程度最小，对应的就是**最小特征值**（第 83–95 页会解释）。

    **英文表述**：*The dense unit-based and entropy-based methods only find subspaces formed by the original dimensions. If the data points lie along a slanted line, no original dimension shows a cluster. The KL-transform transforms the points into new dimensions; after projecting onto the new axis perpendicular to the line (the direction with the smallest spread), the points become very close and form a cluster.*

### Slides 55–56 · KL 变换的输入与输出：L 维 → K 维 { #s55 }
<span id="s56"></span>

![L07 Slide 55](../assets/slides/L07/s055.jpg){ .slide loading=lazy }

??? abstract "查看第 55–56 页原图（逐步展示）"
    ![L07 Slide 55](../assets/slides/L07/s055.jpg){ .slide loading=lazy }
    ![L07 Slide 56](../assets/slides/L07/s056.jpg){ .slide loading=lazy }

**这两页在说什么**：一张框图：

**L-dimensional vectors** → **K-L transform** → **K-dimensional vectors**

气泡举例：输入 **e.g. 2-dimensional vectors**（$L=2$），输出 **e.g. 1-dimensional vectors**（$K=1$）。第 56 页和第 55 页完全相同，只是去掉了标题，为下一页腾出版面。

- $L$：原始空间的维数（每个数据点有 $L$ 个属性）；
- $K$：变换后保留的维数，$K<L$；
- 每个数据点进去时是一个 $L$ 维向量，出来时是一个 $K$ 维向量。后面的完整算例就是 $L=2$、$K=1$。

!!! note "前置知识：数据点就是向量"
    一个有 $L$ 个属性的数据点，可以写成 $L$ 维向量 $\mathbf{x}=(x_1,x_2,\dots,x_L)$。例如（Computer 分数, History 分数）=(50, 40) 是一个二维向量，在平面上就是一个点。"$L$ 维 → $K$ 维"就是把每个点用更少的数字来描述。

!!! warning "易错点"
    "K-L transform" 里的 K 和 L 是 **Karhunen** 和 **Loève** 两个人名的首字母，和这里表示维数的 $K$、$L$ 没有关系，只是碰巧同字母。

### Slide 57 · KL 变换的 6 个步骤 { #s57 }

![L07 Slide 57](../assets/slides/L07/s057.jpg){ .slide loading=lazy }

**这一页在说什么**：上方仍是 L 维 → K-L transform → K 维的框图，下方是算法的 6 个步骤。这一页是整个方法的核心，**必须能默写**。

| 步骤 | 课件原文 | 中文 | 数学写法 |
|---|---|---|---|
| Step 1 | For each dimension $i$, calculate the mean $e_i$ (expected value). For each L-dimensional data $\{x_1,\dots,x_L\}$, find $\{x_1-e_1,\dots,x_L-e_L\}$ | 求每一维的均值；每个点减去均值向量（中心化） | $e_i=\frac{1}{N}\sum_{n=1}^{N}x_i^{(n)}$ |
| Step 2 | Obtain the covariance matrix $\Sigma$ | 求协方差矩阵 | $\Sigma=\frac{1}{N}YY^{T}$ |
| Step 3 | Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths | 求 $\Sigma$ 的特征值和特征向量，取单位长度的特征向量 | $\det(\Sigma-\lambda I)=0$，$\lVert\boldsymbol{\phi}\rVert=1$ |
| Step 4 | Arrange the eigenvectors in descending order of the eigenvalues | 按特征值**从大到小**排列特征向量 | $\Phi=[\boldsymbol{\phi}_1\ \cdots\ \boldsymbol{\phi}_L]$，$\lambda_1\ge\cdots\ge\lambda_L$ |
| Step 5 | Transform the given L-dimensional vectors by eigenvector matrix | 用特征向量矩阵变换每个向量 | $\mathbf{y}=\Phi^{T}\mathbf{x}$ |
| Step 6 | For each "transformed" L-dimensional vector, keep only the K values $\{y_1,\dots,y_K\}$ corresponding to the smallest K eigenvalues | 每个变换后的向量只保留**最小 K 个特征值**对应的 K 个分量 | 保留 $y_{L-K+1},\dots,y_L$ |

其中 $N$ 是数据点个数，$x_i^{(n)}$ 是第 $n$ 个点的第 $i$ 维；$Y$ 是 $L\times N$ 矩阵，每一**列**是一个中心化后的点。

!!! note "前置知识：均值、方差、协方差与协方差矩阵"
    设有 $N$ 个数据点。

    - **均值 (mean / expected value)**：$e_i=\frac{1}{N}\sum_n x_i^{(n)}$，是第 $i$ 维的平均值。
    - **方差 (variance)**：$\operatorname{Var}(x_i)=\frac{1}{N}\sum_n\big(x_i^{(n)}-e_i\big)^2$，衡量第 $i$ 维的数值**散得多开**。
    - **协方差 (covariance)**：$\operatorname{Cov}(x_i,x_j)=\frac{1}{N}\sum_n\big(x_i^{(n)}-e_i\big)\big(x_j^{(n)}-e_j\big)$，衡量两维**是否一起变化**。$>0$ 表示一个大另一个也倾向于大（点沿右上方向分布）；$<0$ 表示一个大另一个倾向于小；$\approx 0$ 表示没有线性关系。
    - **协方差矩阵 (covariance matrix)** $\Sigma$：$L\times L$ 矩阵，第 $(i,j)$ 个元素是 $\operatorname{Cov}(x_i,x_j)$。对角线是各维的方差，非对角线是协方差。因为 $\operatorname{Cov}(x_i,x_j)=\operatorname{Cov}(x_j,x_i)$，它一定是**对称矩阵**。

    把中心化后的点排成矩阵 $Y$（每列一个点），所有协方差可以一次算出：$\Sigma=\frac{1}{N}YY^{T}$（矩阵乘法见第 63 页的补课）。

!!! note "前置知识：特征值与特征向量（先有个印象）"
    对方阵 $A$，如果非零向量 $\mathbf{v}$ 和数 $\lambda$ 满足

    $$
    A\mathbf{v}=\lambda\mathbf{v}
    $$

    就称 $\lambda$ 是**特征值 (eigenvalue)**，$\mathbf{v}$ 是对应的**特征向量 (eigenvector)**。直观上，$A$ 作用在 $\mathbf{v}$ 上不改变方向，只把长度放大 $\lambda$ 倍。对协方差矩阵来说，特征向量是数据云的"自然方向"，特征值等于数据沿这个方向的方差（第 86 页的补充给出证明）。具体怎么求，见第 67–73 页。

!!! info "直观理解：6 步各自在干什么"
    1. **Step 1** 把坐标原点挪到数据中心；
    2. **Step 2** 量出数据在各方向上散得多开、各维之间怎样相关；
    3. **Step 3** 找出数据云的"自然坐标轴"（特征向量）和沿每根轴的散开程度（特征值）；
    4. **Step 4** 按散开程度从大到小给这些轴排序；
    5. **Step 5** 把坐标系旋转到这些新轴上，算出每个点的新坐标；
    6. **Step 6** 只保留散开程度**最小**的 $K$ 根轴。在这些轴上点挤得最紧，所以最容易看出簇。

!!! warning "易错点"
    - Step 4 是**降序**（大 → 小），Step 6 却要保留**最小**的 $K$ 个特征值对应的分量。所以保留的是排序后**最后** $K$ 个分量。课件写成 $\{y_1,\dots,y_K\}$ 只是表示"K 个值"，并不是指前 $K$ 个分量。
    - PCA 降维保留最大的特征值，这里正好相反。考试时最容易写反。

!!! tip "考点"
    2026 HW2 Q2(b) 就是这类题："Please illustrate the KL-transform technique with the above example when L=2 and K=1"。答题时要先把 6 个步骤（英文原文）写出来，再逐步代数字。官方解答也是先抄一遍这 6 步。

---


### ✍️ 练习 · 历年作业 HW2 Q1 (B01) · 网格子空间：维数、阈值与网格划分 { #PHW2-Q1 }

<span class="src src-hwpast">历年作业 HW2 Q1 (B01)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 9](#s9)、[Slide 11](#s11)、[Slide 14](#s14)、[Slide 16](#s16)、[Slides 18–19](#s18)、[Slide 54](#s54)、[Slide 57](#s57)

!!! question "题目（原文）"
    Consider the density-based subspace clustering. The size of a subspace is defined to be the total number of dimensions for this subspace. For example, subspace {A, B} is of size 2. For each single dimension, the number of grid units is fixed to a constant c where c is a positive integer greater than 1.

    (a) In class, we learnt that the major idea in the KL-transform is to transform the original coordinate system to a new coordinate system such that we could find clusters in subspaces from the new coordinate system. Suppose that we use the KL-transform to transform all data points from the original coordinate system to a new coordinate system (without using Step 6 of the KL-transform (i.e., choosing a subset of attribute values)). Then, all points are now represented in the new coordinate system. Based on the new coordinate system, we adopt the density-based subspace clustering to find clusters in some subspaces. Is it always true that the total number of grid units involved in all clusters based on the new coordinate system is smaller than that based on the original coordinate system? If yes, please give some justifications without any formal proof. If no, similarly, please give some counter examples for illustration.

    (b) When the size of the subspace is larger, it is less likely that a grid unit with respect to the subspace is dense. Please explain it.

    (c) In order to overcome the weakness described in (b), instead of setting a fixed density threshold for the subspace of any size, we use a smaller density threshold for the subspace of larger size. Specifically, let $T_i$ be the density threshold for the subspace of size i. If i < j, then $T_i > T_j$. Let Condition 1 be "$T_i > T_j$ for any i < j".
    Let Condition 2 be "for any i and j, $T_i = T_j$". We know that if Condition 2 is satisfied, then the original Apriori-like algorithm studied in class can find all subspaces containing dense units.

    (i) Under Condition 1, is it always true that we can still adopt the Apriori-like algorithm? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    (ii) Suppose that we modify Condition 1 to the following form. Let Condition 1 be "$T_i = \alpha T_{i+1}$ for each positive integer i" where $\alpha$ is a positive real number at least 1 and is given by users. Assume that we adopt this new form of Condition 1. If we set $\alpha$ to some values, we cannot adopt the Apriori-like algorithm. If we set $\alpha$ to other values, we can adopt the Apriori-like algorithm. What is the greatest possible value of $\alpha$ such that we can adopt the Apriori-like algorithm? Please explain it.

    (d) In order to overcome the weakness described in (b), we use the same number of grid units for any subspace, says N, and thus the density threshold is set to a fixed value T for any subspace. For example, if N = 4, the total number of grid units with respect to a subspace of size 2 is 4 (Figure 1a) and the total number of grid units with respect to a subspace of size 1 is also 4 (Figure 1b). Let n be the total number of dimensions. Suppose we set $N = 2^{n!}$. Same as before, we want to find all subspaces containing dense units under Condition 2. Can we still adopt the Apriori-like algorithm? If yes, please describe how to adopt the algorithm. Otherwise, please give reasons why it cannot be adopted.

    ```text
    Figure 1a (subspace of size 2: 4 grid units)    Figure 1b (subspace of size 1: 4 grid units)
    +-----+-----+
    |     |     |                                   |-----|-----|-----|-----|
    +-----+-----+
    |     |     |
    +-----+-----+
    ```

??? success "分步解析与答案"
    **先抓住整道题的主线**：课上稠密单元法能用 Apriori，靠的是第 14 页的性质——**若子空间 $S$ 中有稠密单元，则每个 $S'\subseteq S$ 中也有稠密单元**（高维稠密 ⇒ 低维投影稠密）。(c)(d) 都是在问：改了阈值或网格以后，这个性质还在不在？在，就能用 Apriori；不在，举一个"高维稠密、低维不稠密"的反例即可。官方反例都用**点数**代替密度（"in count instead of density"），更直观。

    ---

    **(a) 官方答案：No.**

    **反例**：原坐标系里有 4 个点，阈值设为 4（个点）。

    ```text
    原坐标系 (x, y)                         新坐标系 (x', y')（KL 变换后，不做 Step 6）
     y                                       y'
     +---------+---------+                   +---------+---------+
     |         |   o  o  |                   |         |         |
     |         |         |                   |         |         |
     +---------+---------+                   +---------+---------+
     |  o  o   |         |                   |  o   o  |  o   o  |   ← 4 个点 y' 值相同
     |         |         |                   |         |         |
     +---------+---------+ x                 +---------+---------+ x'
    ```

    - **原坐标系**：4 个点沿左下到右上的对角线分布，左下格 2 个、右上格 2 个。二维里没有哪个格子有 4 个点；投影到 $x$ 上左右各 2 个，投影到 $y$ 上上下也各 2 个。**任何子空间都找不到簇，涉及的网格单元数 = 0。**
    - **新坐标系**：KL 变换把一根轴 $x'$ 转到对角线方向，另一根轴 $y'$ 垂直于它。4 个点的 $y'$ 值**完全相同**，在 $x'$ 方向上左右各 2 个。于是在一维子空间 $\{y'\}$ 上，4 个点全落在同一个单元里，达到阈值 4，用同样的阈值可以找到**1 个**网格单元。
    - 所以新坐标系下所有簇涉及的网格单元总数（1）**大于**原坐标系（0），"总是更小"不成立。

    **为什么会这样**：KL 变换会让一根新轴对准**方差最小**的方向（第 83–95 页）。这里点在 $y'$ 方向上方差为 0，全部挤进一个单元，反而**多出**了稠密单元。

    ---

    **(b) 官方答案**

    When the size of the subspace is larger, the no. of grid units is larger. The probability that a grid unit contains a sufficient number of points is smaller.

    **展开解释**：每一维有 $c$ 个单元，大小为 $k$ 的子空间就有 $c^k$ 个单元，随 $k$ **指数增长**。点的总数不变，却要分到更多的格子里，平均每格的点数是总数的 $1/c^k$。例如 $c=10$：一维 10 格，平均每格 10% 的点；二维 100 格，平均 1%；三维 1000 格，平均 0.1%。固定的密度阈值（如 5%）在高维里就越来越难达到。

    ---

    **(c)(i) 官方答案：No.**

    Apriori-like 算法成立需要的性质：若 $S$ 中有稠密单元，则（每个）$S'\subseteq S$ 中也有稠密单元。下面的反例说明在 Condition 1 下这个性质不成立。

    取 $T_2=4$、$T_1=5$（用点数代替密度）。因为 $T_2<T_1$，Condition 1 成立。

    ```text
    二维子空间 {x, y}（阈值 T2 = 4）           一维子空间 {x}（阈值 T1 = 5）
     y
     +---------+---------+
     |         |  o  o   |                     |---------|--o--oo--o-|
     |         |  o  o   |                          左单元      右单元：4 个点
     +---------+---------+
     |         |         |
     |         |         |
     +---------+---------+ x
     右上格：4 个点 ≥ T2 = 4 → 稠密           右单元：4 个点 < T1 = 5 → 不稠密
    ```

    子空间 $\{x,y\}$ 中有稠密单元（右上格），子空间 $\{x\}$ 中却没有。Apriori 会因为 $\{x\}$ 没有稠密单元而把 $\{x,y\}$ 剪掉，漏掉正确答案，所以**不能**用。

    **本质原因**：投影只保证"低维单元的点数 $\ge$ 高维单元的点数"，但 Condition 1 让低维阈值**更高**，点数多了一点也可能还是够不上。

    ---

    **(c)(ii) 官方答案：$\alpha=1$.**

    - $\alpha=1$ 时 $T_i=T_{i+1}$，就是 Condition 2（课上讲的情况），可以用 Apriori-like 算法。
    - 反证：若 $\alpha$ 比 1 稍大一点，例如 $\alpha=\frac54$，取 $T_2=4$、$T_1=\alpha T_2=5$。用 (c)(i) 的同一个例子：$\{x,y\}$ 中有稠密单元，$\{x\}$ 中却没有。所以任何 $\alpha>1$ 都不行。
    - 题目规定 $\alpha\ge 1$，所以能用 Apriori 的**最大**（其实也是唯一）取值是 $\alpha=1$。

    ---

    **(d) 官方给出两种都可接受的答案**

    **先读懂设定**：每个子空间都用**同样多**的单元 $N$，阈值固定为 $T$。例如 $N=4$：二维子空间是 2×2 = 4 个格子（每维 2 段），一维子空间也是 4 个格子（这一维切 4 段）。所以**维数越低，每一维切得越细**。

    **Option 1：No.**

    同样，Apriori-like 算法成立需要：若 $S$ 中有稠密单元，则**每个** $S'\subseteq S$ 中也有稠密单元。反例：$T=4$（点数），$N=4$。

    ```text
    二维 {x, y}：N = 4（每维 2 段），T = 4       一维 {x}：N = 4（切 4 段），T = 4
     +---------+---------+
     |         | oo   oo |                       |-----|-----|-oo--|-oo--|
     +---------+---------+                          1     2     3     4
     |         |         |
     +---------+---------+
     右上格 4 个点 → 稠密                         第 3、4 段各 2 个点 → 都不稠密
    ```

    右上格里 2 个点靠左、2 个点靠右。到了一维，右上格对应的 $x$ 范围被切成第 3、4 两段，每段只有 2 个点。$\{x,y\}$ 中有稠密单元，$\{x\}$ 中却没有。

    **Option 2：Yes**（在所有维度上使用相同的单元长度的前提下）。

    和 Option 1 不同，可以这样改造 Apriori：**在低维里，用两个相邻的常规单元合并成的"大单元"**。例如左边是二维子空间、右边是一维子空间，在一维里把最左边两个常规单元合并成一个大单元、最右边两个合并成一个大单元：

    ```text
    合并前：|-----|-----|-oo--|-oo--|      合并后：|-----------|---oo---oo-|
              1     2     3     4                    大单元 1     大单元 2：4 个点 → 稠密
    ```

    这样一维里就有两个大单元，所有 4 个点都在右边的大单元里。变换之后有如下性质：

    > If a grid in (k+1)-dimension space is dense, then a larger grid (formed from two adjacent regular grids) in any k-subset of (k+1)-dimension is also dense.

    有了这个性质，Apriori 算法仍然适用。

    !!! info "本站解读：题目为什么取 N = 2^(n!)"
        官方答案没有直接用到 $N=2^{n!}$，这里补充它的作用。大小为 $k$ 的子空间有 $N$ 个单元，每一维就要切 $N^{1/k}=2^{n!/k}$ 段。因为 $k\le n$，$k$ 整除 $n!$，所以对**任何**大小的子空间，每维的段数都是整数。而且 $k$ 维每维的段数是 $k+1$ 维的 $2^{n!/(k(k+1))}$ 倍（$k(k+1)$ 也整除 $n!$），也是整数，于是 $k+1$ 维的每一段**恰好**由 $k$ 维里若干个相邻小段拼成。Option 2 的"合并相邻常规单元"正是利用这种嵌套关系。$N=4$ 的例子里，二维每维 2 段、一维 4 段，所以合并 2 个相邻单元。

    **最终答案**：(a) No（给出上面的反例）；(b) 单元数 $c^k$ 指数增长，每个单元点数够阈值的概率变小；(c)(i) No；(c)(ii) $\alpha=1$；(d) Option 1：No（反例），或 Option 2：Yes（低维合并相邻单元后性质成立），任选一种并说明理由。

    **考场标准答法（English）**

    *(a) No. Counter example: 4 points lie on a diagonal line in a 2 × 2 grid (2 in the lower-left cell and 2 in the upper-right cell), and the threshold is 4 points. In the original coordinate system, no unit in any subspace contains 4 points, so no grid unit is involved in any cluster. In the new coordinate system, all 4 points have the same y′ value, so we can find one dense grid unit on the 1-dimensional axis y′ with the same threshold. Thus, the total number of grid units involved in all clusters based on the new coordinate system is greater than that based on the original one.*

    *(b) When the size of the subspace is larger, the number of grid units ($c^k$) is larger, so the probability that a grid unit contains a sufficient number of points is smaller.*

    *(c)(i) No. The Apriori-like algorithm is valid only if: whenever there is a dense unit w.r.t. a subspace S, there is a dense unit w.r.t. every subspace S′ ⊆ S. Counter example: $T_2=4$, $T_1=5$ (in counts), so Condition 1 holds. 4 points lie in the upper-right cell of the 2-D grid {x, y}, which is dense. In subspace {x}, the right unit contains these 4 points only, and 4 < 5, so it is not dense. There is a dense unit in {x, y} but not in {x}.*

    *(c)(ii) α = 1. α = 1 corresponds to Condition 2, under which the Apriori-like algorithm works. If α is slightly larger than 1, e.g., α = 5/4 with $T_2=4$ and $T_1=5$, the same example has a dense unit in {x, y} but not in {x}. Hence the greatest α is 1.*

    *(d) No. Counter example with T = 4 and N = 4: 4 points lie in the upper-right cell of the 2-D grid {x, y}, so it is dense; in the 1-D subspace {x} (4 units), these points are split 2 and 2 into two units, so no unit is dense. There is a dense unit in {x, y} but not in {x}. (Alternatively — Yes: in lower dimensions we merge adjacent regular grids into larger grids, so that if a grid in (k+1)-dimension space is dense, a larger grid in any k-subset is also dense, and the Apriori algorithm still applies.)*

!!! warning "易错点"
    - (a) 问的是"**总是**更小吗"，只要一个反例就能答 No；注意题目说**不做 Step 6**，所有新维度都保留。
    - (b) 的理由要落在"单元数随维数**指数**增长（$c^k$），每个单元平均分到的点变少"，不要只写"维度灾难"四个字。
    - (c)(i) Apriori 需要的性质是对**每个**子集 $S'\subseteq S$ 都成立；反例要同时说明 Condition 1 成立（$T_2<T_1$）。
    - (c)(ii) $\alpha\ge 1$ 是题目给定的，答案 $\alpha=1$ 恰好等价于 Condition 2。
    - (d) 两种答案官方都接受：答 No 要给反例；答 Yes 要说清"低维合并相邻单元"以及合并后成立的性质。

## KL 变换完整算例：四个二维点降到一维 { #sec-2-kl-worked-example }

### Slide 58 · 算例总览：四个二维点变成四个一维值 { #s58 }

![L07 Slide 58](../assets/slides/L07/s058.jpg){ .slide loading=lazy }

**这一页在说什么**：框图上填了具体数字，中间的 K-L transform 被黄色虚线圈出，表示接下来要拆开看里面怎么算。

| 输入（左边方框，2 维） | 输出（右边方框同一位置，1 维） |
|---|---|
| (3, 3) | (0) |
| (0, 2) | (−1.41) |
| (−1, −1) | (0) |
| (2, 0) | (1.41) |

也就是 $L=2$、$K=1$。第 59–82 页把这个结果一步一步算出来。

**先画图，看看数据长什么样**（A、B、C、D 是本站加的记号）：

```text
 x2
  3               |                 * A(3,3)
  2               * B(0,2)
  1               |     o mean(1,1)
  0     ----------+-----------* D(2,0) ----->  x1
 -1         * C(-1,-1)
           -1     0     1     2     3
```

- A(3,3)、C(−1,−1) 和均值点 (1,1) 都在直线 $x_1=x_2$（↗ 方向）上，A、C 相距 $\sqrt{4^2+4^2}=4\sqrt{2}\approx 5.66$；
- B(0,2)、D(2,0) 都在直线 $x_1+x_2=2$（↘ 方向）上，这条线也经过均值点 (1,1)，并且和上一条线垂直。B、D 相距 $\sqrt{2^2+2^2}=2\sqrt{2}\approx 2.83$。

所以数据在 ↗ 方向散得开（长），在 ↘ 方向散得窄（短）。后面会算出：↗ 方向是特征值 4 的特征向量，↘ 方向是特征值 1 的特征向量。输出的一维值就是每个点在 ↘ 方向上的坐标。A、C 在同一条 ↗ 直线上，所以 ↘ 坐标都是 0；B、D 分别是 −1.41 和 +1.41。

### Slides 59–60 · Step 1（上）：求每一维的均值 { #s59 }
<span id="s60"></span>

![L07 Slide 59](../assets/slides/L07/s059.jpg){ .slide loading=lazy }

??? abstract "查看第 59–60 页原图（逐步展示）"
    ![L07 Slide 59](../assets/slides/L07/s059.jpg){ .slide loading=lazy }
    ![L07 Slide 60](../assets/slides/L07/s060.jpg){ .slide loading=lazy }

**这两页在说什么**

- 框图变成 **2-dimensional vectors → K-L transform → 1-dimensional vectors**，左边列出 4 个输入点。
- **第 59 页**：用**黄色虚线圈**圈出每个点的第 1 个坐标（3、0、−1、2），用**红色虚线圈**圈出第 2 个坐标（3、2、−1、0），表示"按维度分别求平均"。
- 下面是 Step 1 的原文和计算：

$$
\text{dimension 1: mean}=\frac{3+0+(-1)+2}{4}=\frac{4}{4}=1
$$

$$
\text{dimension 2: mean}=\frac{3+2+(-1)+0}{4}=\frac{4}{4}=1
$$

$$
\text{mean vector}=(1,\,1)
$$

- **第 60 页**：内容和第 59 页相同，只是去掉了彩色圈。

课件把均值称为 "expected value"（期望值），在这里就是简单的算术平均。

!!! warning "易错点"
    均值是**按维度（按列）**求的：第 1 维用所有点的第 1 个坐标，第 2 维用所有点的第 2 个坐标。不要把一个点的两个坐标加起来求平均。

### Slides 61–62 · Step 1（下）：每个点减去均值向量 { #s61 }
<span id="s62"></span>

![L07 Slide 61](../assets/slides/L07/s061.jpg){ .slide loading=lazy }

??? abstract "查看第 61–62 页原图（逐步展示）"
    ![L07 Slide 61](../assets/slides/L07/s061.jpg){ .slide loading=lazy }
    ![L07 Slide 62](../assets/slides/L07/s062.jpg){ .slide loading=lazy }

**这两页在说什么**：Step 1 的第二部分 "find $\{x_1-e_1,\dots,x_L-e_L\}$"，即每个点减去均值向量 (1, 1)：

| 数据 | 原坐标 | 减均值 | 差 (difference from mean vector) |
|---|---|---|---|
| data 1 | (3, 3) | (3−1, 3−1) | **(2, 2)** |
| data 2 | (0, 2) | (0−1, 2−1) | **(−1, 1)** |
| data 3 | (−1, −1) | (−1−1, −1−1) | **(−2, −2)** |
| data 4 | (2, 0) | (2−1, 0−1) | **(1, −1)** |

第 61 页写出中间算式，第 62 页擦掉中间算式，只留结果。

**自查小技巧**：中心化后所有点的每一维加起来一定是 0。第 1 维 $2-1-2+1=0$ ✓，第 2 维 $2+1-2-1=0$ ✓。如果不是 0，说明均值或减法算错了。

**为什么要中心化**：协方差衡量的是"偏离平均值的程度"，所以要先把坐标原点挪到数据中心。几何上就是把整张图平移，让均值点 (1,1) 变成原点。

### Slides 63–66 · Step 2：协方差矩阵 Σ { #s63 }
<span id="s64"></span><span id="s65"></span><span id="s66"></span>

![L07 Slide 63](../assets/slides/L07/s063.jpg){ .slide loading=lazy }

??? abstract "查看第 63–66 页原图（逐步展示）"
    ![L07 Slide 63](../assets/slides/L07/s063.jpg){ .slide loading=lazy }
    ![L07 Slide 64](../assets/slides/L07/s064.jpg){ .slide loading=lazy }
    ![L07 Slide 65](../assets/slides/L07/s065.jpg){ .slide loading=lazy }
    ![L07 Slide 66](../assets/slides/L07/s066.jpg){ .slide loading=lazy }

**这几页在说什么**

- **第 63 页**：上面压缩显示 Step 1 的结果（mean vector = (1,1) 和 4 个差向量）。Step 2 "Obtain the covariance matrix $\Sigma$" 的计算：先把 4 个差向量**按列**排成矩阵 $Y$，再算 $\Sigma=\frac{1}{4}YY^{T}$：

$$
Y=\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}
$$

$$
\Sigma=\frac{1}{4}YY^{T}=\frac{1}{4}\begin{bmatrix}2&-1&-2&1\\2&1&-2&-1\end{bmatrix}\begin{bmatrix}2&2\\-1&1\\-2&-2\\1&-1\end{bmatrix}=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}
$$

- **第 64 页**：动画中间帧，乘法的展开式被擦掉，只剩 $\Sigma$ 的结果。
- **第 65 页**：把 Step 2 压缩成一行 $\Sigma=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$。
- **第 66 页**：连 Step 1 也擦掉，只留 $\Sigma$，准备进入 Step 3。

!!! note "前置知识：矩阵转置与矩阵乘法"
    - **转置 (transpose)** $Y^{T}$：把行变成列。$Y$ 是 $2\times 4$（2 行 4 列），$Y^{T}$ 就是 $4\times 2$，它的第 1 列是 $Y$ 的第 1 行。
    - **矩阵乘法**：$(m\times n)$ 乘 $(n\times p)$ 得到 $(m\times p)$。结果的第 $(i,j)$ 个元素 = 左矩阵第 $i$ 行与右矩阵第 $j$ 列**对应相乘再相加**。这里是 $(2\times 4)(4\times 2)=2\times 2$。
    - 左矩阵的列数必须等于右矩阵的行数，否则不能乘。

**逐个元素手算 $YY^{T}$**（$Y$ 的第 1 行是 $(2,-1,-2,1)$，第 2 行是 $(2,1,-2,-1)$）：

| 元素 | 计算 | 结果 | 除以 4 | 含义 |
|---|---|---|---|---|
| (1,1) | $2\cdot 2+(-1)(-1)+(-2)(-2)+1\cdot 1=4+1+4+1$ | 10 | 5/2 | 第 1 维的方差 |
| (1,2) | $2\cdot 2+(-1)\cdot 1+(-2)(-2)+1\cdot(-1)=4-1+4-1$ | 6 | 3/2 | 两维的协方差 |
| (2,1) | $2\cdot 2+1\cdot(-1)+(-2)(-2)+(-1)\cdot 1=4-1+4-1$ | 6 | 3/2 | 同上（对称） |
| (2,2) | $2\cdot 2+1\cdot 1+(-2)(-2)+(-1)(-1)=4+1+4+1$ | 10 | 5/2 | 第 2 维的方差 |

与课件结果 $\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$ 一致 ✓。

**读懂这个矩阵**：两维的方差都是 $2.5$（散开程度相同）；协方差 $1.5>0$，说明 $x_1$ 大时 $x_2$ 也倾向于大，数据整体沿 ↗ 方向分布，和第 58 页的图吻合。（补充：相关系数 $=1.5/\sqrt{2.5\times 2.5}=0.6$。）

!!! warning "易错点"
    - **除以 $N$ 还是 $N-1$**：统计学里的"样本协方差"除以 $N-1$，但课件（以及 2026 HW2 官方解答）都除以 $N$（本例 $\frac{1}{4}$）。考试**按课件除以 $N$**。如果除以 $N-1=3$，会得到 $\begin{bmatrix}10/3&2\\2&10/3\end{bmatrix}$，特征值变成 $16/3$ 和 $4/3$（同比例放大），特征向量和最终变换结果都**不变**，但中间数字会和官方答案对不上。
    - $Y$ 是"每**列**一个点"（$L\times N$），所以用 $YY^{T}$（得到 $L\times L$）。如果你把点按**行**排成 $N\times L$ 的矩阵 $Z$，就要用 $\frac{1}{N}Z^{T}Z$。写成 $\frac{1}{N}ZZ^{T}$ 会得到 $N\times N$ 的错误矩阵。
    - 用的是 Step 1 **中心化后**的差向量，不是原始坐标。

### Slides 67–68 · Step 3（上）：解特征方程求特征值 { #s67 }
<span id="s68"></span>

![L07 Slide 67](../assets/slides/L07/s067.jpg){ .slide loading=lazy }

??? abstract "查看第 67–68 页原图（逐步展示）"
    ![L07 Slide 67](../assets/slides/L07/s067.jpg){ .slide loading=lazy }
    ![L07 Slide 68](../assets/slides/L07/s068.jpg){ .slide loading=lazy }

**这两页在说什么**：Step 3 "Find the eigenvalues and eigenvectors of $\Sigma$. Choose the eigenvectors of unit lengths." 先求特征值，课件的推导如下（第 68 页去掉了 Step 3 的文字框，算式相同）：

$$
\begin{vmatrix}5/2-\lambda&3/2\\3/2&5/2-\lambda\end{vmatrix}=0
$$

$$
\begin{aligned}
(5/2-\lambda)^2-(3/2)^2&=0\\
25/4-5\lambda+\lambda^2-9/4&=0\\
4-5\lambda+\lambda^2&=0\\
(\lambda-4)(\lambda-1)&=0\\
\lambda=4\quad&\text{or}\quad\lambda=1
\end{aligned}
$$

**逐行解释**

1. 特征值满足 $\det(\Sigma-\lambda I)=0$：从 $\Sigma$ 的对角线上各减去 $\lambda$，再求行列式；
2. $2\times 2$ 行列式 = 主对角线乘积 − 副对角线乘积 = $(5/2-\lambda)(5/2-\lambda)-(3/2)(3/2)$；
3. 展开 $(5/2-\lambda)^2=25/4-5\lambda+\lambda^2$（因为 $2\cdot\frac{5}{2}\lambda=5\lambda$）；
4. 常数项合并：$25/4-9/4=16/4=4$；
5. 因式分解：找两个数，积为 4、和为 5，即 4 和 1，所以 $\lambda^2-5\lambda+4=(\lambda-4)(\lambda-1)$；
6. 得 $\lambda=4$ 或 $\lambda=1$。

**更快的做法**：推导的第一行 $(5/2-\lambda)^2-(3/2)^2=0$ 是平方差，可以直接分解：$\big(5/2-\lambda-3/2\big)\big(5/2-\lambda+3/2\big)=(1-\lambda)(4-\lambda)=0$。

**两个检验**（补充，考场上 5 秒钟就能查错）：

- 特征值之和 = 矩阵的迹（对角线之和）：$4+1=5=\frac{5}{2}+\frac{5}{2}$ ✓
- 特征值之积 = 行列式：$4\times 1=4=\frac{5}{2}\cdot\frac{5}{2}-\frac{3}{2}\cdot\frac{3}{2}=\frac{25-9}{4}$ ✓

!!! note "前置知识：行列式与特征方程"
    - $2\times 2$ **行列式 (determinant)**：$\det\begin{bmatrix}a&b\\c&d\end{bmatrix}=ad-bc$。
    - **为什么要 $\det(\Sigma-\lambda I)=0$**：特征向量满足 $\Sigma\mathbf{v}=\lambda\mathbf{v}$，移项得 $(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$。这里 $I$ 是单位矩阵（对角线为 1、其余为 0），$\lambda I$ 就是对角线为 $\lambda$ 的矩阵。我们要的是**非零**解 $\mathbf{v}$。一个方阵乘非零向量得零向量，当且仅当这个方阵"不可逆"，也就是行列式为 0。
    - 对一般的 $2\times 2$ 矩阵 $\begin{bmatrix}a&b\\c&d\end{bmatrix}$，特征方程是 $\lambda^2-(a+d)\lambda+(ad-bc)=0$。

!!! info "补充：形如 [[a, b], [b, a]] 的矩阵有现成答案"
    如果协方差矩阵两个对角元素相等，即 $\Sigma=\begin{bmatrix}a&b\\b&a\end{bmatrix}$，那么特征值一定是 $a+b$ 和 $a-b$：

    - $a+b$ 对应的特征向量方向是 $(1,1)$；
    - $a-b$ 对应的特征向量方向是 $(1,-1)$。

    验证：$\begin{bmatrix}a&b\\b&a\end{bmatrix}\begin{bmatrix}1\\1\end{bmatrix}=\begin{bmatrix}a+b\\a+b\end{bmatrix}=(a+b)\begin{bmatrix}1\\1\end{bmatrix}$，$\begin{bmatrix}a&b\\b&a\end{bmatrix}\begin{bmatrix}1\\-1\end{bmatrix}=(a-b)\begin{bmatrix}1\\-1\end{bmatrix}$。

    本例 $a=\frac{5}{2}$、$b=\frac{3}{2}$，所以特征值是 $4$（方向 $(1,1)$）和 $1$（方向 $(1,-1)$）。2026 HW2 Q2(b) 中 $b=-\frac{3}{2}$，于是 $a+b=1$ 对应 $(1,1)$，$a-b=4$ 对应 $(1,-1)$，大小顺序正好反过来。考试时仍要写出完整推导，这个结论只用来核对。

### Slides 69–70 · Step 3（中）：λ = 4 的单位特征向量 { #s69 }
<span id="s70"></span>

![L07 Slide 69](../assets/slides/L07/s069.jpg){ .slide loading=lazy }

??? abstract "查看第 69–70 页原图（逐步展示）"
    ![L07 Slide 69](../assets/slides/L07/s069.jpg){ .slide loading=lazy }
    ![L07 Slide 70](../assets/slides/L07/s070.jpg){ .slide loading=lazy }

**这两页在说什么**：**When $\lambda=4$**，解 $(\Sigma-4I)\mathbf{x}=\mathbf{0}$。第 69 页给出完整推导，第 70 页擦掉推导、只留结果。

$$
\begin{bmatrix}5/2-4&3/2\\3/2&5/2-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}-3/2&3/2\\3/2&-3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}-1&1\\1&-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

**逐步解释**

1. $5/2-4=-3/2$，所以对角线变成 $-3/2$；
2. 每一行都乘以 $2/3$（方程两边同乘一个非零数，解不变），得到 $\begin{bmatrix}-1&1\\1&-1\end{bmatrix}$；
3. 第 1 行：$-x_1+x_2=0$，即课件写的 $x_1-x_2=0$，也就是 $x_1=x_2$。第 2 行 $x_1-x_2=0$ 是同一个方程，所以只有**一个**独立方程，解有无穷多个。这正是 $\det=0$ 的结果；
4. 通解：$\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}a\\a\end{bmatrix}$，$a\in\mathbb{R}$（$a\neq 0$，特征向量不能是零向量）；
5. **We choose the eigenvector of unit length**：要求长度为 1，$\sqrt{a^2+a^2}=1\Rightarrow 2a^2=1\Rightarrow a=\sqrt{1/2}$，得

$$
\boldsymbol{\phi}_1=\begin{bmatrix}\sqrt{1/2}\\\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\0.7071\end{bmatrix}
$$

**代回验证**：$\Sigma\boldsymbol{\phi}_1=\begin{bmatrix}\frac{5}{2}\sqrt{1/2}+\frac{3}{2}\sqrt{1/2}\\\frac{3}{2}\sqrt{1/2}+\frac{5}{2}\sqrt{1/2}\end{bmatrix}=\begin{bmatrix}4\sqrt{1/2}\\4\sqrt{1/2}\end{bmatrix}=4\boldsymbol{\phi}_1$ ✓

!!! note "前置知识：向量长度与单位向量"
    - 向量 $\mathbf{v}=(v_1,v_2)$ 的**长度（范数, norm）**是 $\lVert\mathbf{v}\rVert=\sqrt{v_1^2+v_2^2}$。
    - **单位向量 (unit vector)**：长度为 1 的向量。任何非零向量除以自己的长度就变成单位向量，这一步叫**归一化 (normalize)**：$(1,1)$ 长度为 $\sqrt{2}$，所以单位化后是 $\big(\frac{1}{\sqrt{2}},\frac{1}{\sqrt{2}}\big)$。
    - 同一个数的三种写法：$\sqrt{1/2}=\frac{1}{\sqrt{2}}=\frac{\sqrt{2}}{2}\approx 0.7071$。课件写 $\sqrt{1/2}$，2026 HW2 官方解答写 $\frac{\sqrt{2}}{2}$，都对。

!!! info "为什么要单位长度"
    Step 5 要用特征向量做"坐标轴"，点在新轴上的坐标 = 点与轴方向的点积。只有轴方向是单位向量时，点积才等于真实的投影长度，变换才只是**旋转**（或翻转）而不会拉伸数据（第 76 页）。

!!! warning "易错点"
    - $(-\sqrt{1/2},-\sqrt{1/2})$ 也是长度为 1 的特征向量。选它的话，最终结果里对应分量的**符号全部翻转**，簇的结构不变。课件和官方解答的习惯是让第一个分量取正（推测为惯例），考试照此写最不容易和标准答案冲突。
    - 不要漏掉单位化：$(1,1)$ 虽然是特征向量，但不是单位长度，用它做变换会把所有坐标放大 $\sqrt{2}$ 倍。

### Slides 71–73 · Step 3（下）：λ = 1 的单位特征向量 { #s71 }
<span id="s72"></span><span id="s73"></span>

![L07 Slide 71](../assets/slides/L07/s071.jpg){ .slide loading=lazy }

??? abstract "查看第 71–73 页原图（逐步展示）"
    ![L07 Slide 71](../assets/slides/L07/s071.jpg){ .slide loading=lazy }
    ![L07 Slide 72](../assets/slides/L07/s072.jpg){ .slide loading=lazy }
    ![L07 Slide 73](../assets/slides/L07/s073.jpg){ .slide loading=lazy }

**这几页在说什么**

- **第 71 页**：右上角保留 "When $\lambda=4$" 的结果 $(\sqrt{1/2},\sqrt{1/2})$，下面计算 **When $\lambda=1$**：

$$
\begin{bmatrix}5/2-1&3/2\\3/2&5/2-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}3/2&3/2\\3/2&3/2\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
\;\Rightarrow\;
\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}
$$

方程是 $x_1+x_2=0$，即 $x_1=-x_2$；通解 $\begin{bmatrix}a\\-a\end{bmatrix}$，$a\in\mathbb{R}$。单位化：$\sqrt{a^2+(-a)^2}=1\Rightarrow a=\sqrt{1/2}$，得

$$
\boldsymbol{\phi}_2=\begin{bmatrix}\sqrt{1/2}\\-\sqrt{1/2}\end{bmatrix}\approx\begin{bmatrix}0.7071\\-0.7071\end{bmatrix}
$$

- **第 72 页**：擦掉推导，只留 $\lambda=1$ 的结果。
- **第 73 页**：把两个结果并排放好：When $\lambda=4$：$(\sqrt{1/2},\sqrt{1/2})$；When $\lambda=1$：$(\sqrt{1/2},-\sqrt{1/2})$。

**代回验证**：$\Sigma\boldsymbol{\phi}_2=\begin{bmatrix}\frac{5}{2}\sqrt{1/2}-\frac{3}{2}\sqrt{1/2}\\\frac{3}{2}\sqrt{1/2}-\frac{5}{2}\sqrt{1/2}\end{bmatrix}=\begin{bmatrix}\sqrt{1/2}\\-\sqrt{1/2}\end{bmatrix}=1\cdot\boldsymbol{\phi}_2$ ✓

**两个特征向量互相垂直**：$\boldsymbol{\phi}_1\cdot\boldsymbol{\phi}_2=\sqrt{1/2}\sqrt{1/2}+\sqrt{1/2}\big(-\sqrt{1/2}\big)=\frac{1}{2}-\frac{1}{2}=0$ ✓。（补充：对称矩阵不同特征值的特征向量一定正交。协方差矩阵是对称的，所以新坐标轴总是互相垂直，KL 变换就是对坐标系做旋转（可能附带一次翻转）。）

几何上，$\boldsymbol{\phi}_1$ 指向 ↗（第 58 页图中 A–C 连线的方向），$\boldsymbol{\phi}_2$ 指向 ↘（B–D 连线的方向），和看图得到的判断一致。


!!! quote "2026 课上老师补充（7 Oct）"
    **解单位特征向量的两个小技巧（课件例子 $\Sigma=\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$）。**

    以 $\lambda=4$ 为例，$(\Sigma-4I)\mathbf{x}=\mathbf{0}$ 写成方程组，老师在两行旁边都用红笔写 "$\times\frac23$"：

    $$
    \begin{cases}-\tfrac32x_1+\tfrac32x_2=0\\ \ \ \tfrac32x_1-\tfrac32x_2=0\end{cases}\quad\xrightarrow{\times\frac23}\quad\begin{cases}-x_1+x_2=0\\ \ \ x_1-x_2=0\end{cases}
    $$

    **图 1**：红色向量指向 $(a,a)$，虚线分别投到两根轴上的 "a"，绿色双箭头标 "length = 1"。直角三角形两条直角边都是 $a$，斜边是 1：

    $$
    a^2+a^2=1^2,\quad 2a^2=1,\quad a^2=\tfrac12,\quad a=\sqrt{\tfrac12}
    $$

    **图 2**：红色向量 $(a,-a)$ 指向右下（$X_1$ 上是 $a$，$X_2$ 上是 $-a$），同样 length = 1，所以 $a=\sqrt{\tfrac12}$。

    **解读**

    - **技巧 1：先约掉公共系数**。每行乘 $\frac23$，系数变成 $\pm1$，一眼看出 $x_1=x_2$。两行其实是同一个方程（因为 $\det(\Sigma-\lambda I)=0$），所以解有无穷多个，只能确定方向。
    - **技巧 2：用勾股定理定长度**。方向是 $(a,a)$，要求长度为 1，即 $\sqrt{a^2+a^2}=1$，解出 $a=\sqrt{1/2}=\frac{\sqrt2}{2}\approx 0.7071$。这就是 Step 3 的 "Choose the eigenvectors of unit lengths"。
    - 结果：$\lambda=4$ 对应 $\big(\sqrt{1/2},\sqrt{1/2}\big)$，$\lambda=1$ 对应 $\big(\sqrt{1/2},-\sqrt{1/2}\big)$，与第 69–73 页一致。

    **英文表述**：*For λ = 4, $(\Sigma-4I)\mathbf{x}=\mathbf{0}$ gives $x_1-x_2=0$, so the eigenvector is $(a,a)$. We choose the eigenvector of unit length: $a^2+a^2=1$, so $a=\sqrt{1/2}$ and the eigenvector is $(\sqrt{1/2},\sqrt{1/2})$.*

### Slides 74–75 · Step 4：按特征值从大到小排列特征向量 { #s74 }
<span id="s75"></span>

![L07 Slide 74](../assets/slides/L07/s074.jpg){ .slide loading=lazy }

??? abstract "查看第 74–75 页原图（逐步展示）"
    ![L07 Slide 74](../assets/slides/L07/s074.jpg){ .slide loading=lazy }
    ![L07 Slide 75](../assets/slides/L07/s075.jpg){ .slide loading=lazy }

**这两页在说什么**：**Step 4: Arrange the eigenvectors in descending order of the eigenvalues.**

- **第 74 页**：黄色虚线圈出两个单位特征向量，表示把它们"搬"进矩阵 $\Phi$。$\lambda=4$ 的放第 1 列，$\lambda=1$ 的放第 2 列：

$$
\Phi=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}
$$

- **第 75 页**：只留 Step 4 和 $\Phi$。

**怎么排**：特征值 $4>1$，降序就是先 $\lambda=4$ 后 $\lambda=1$。每个特征向量占 $\Phi$ 的**一列**：

| $\Phi$ 的列 | 特征值 | 特征向量 |
|---|---|---|
| 第 1 列 | $\lambda_1=4$（大） | $(\sqrt{1/2},\sqrt{1/2})$ |
| 第 2 列 | $\lambda_2=1$（小） | $(\sqrt{1/2},-\sqrt{1/2})$ |

**补充：$\Phi$ 是正交矩阵 (orthogonal matrix)**。它的列是互相垂直的单位向量，所以 $\Phi^{T}\Phi=I$：

$$
\Phi^{T}\Phi=\begin{bmatrix}\frac{1}{2}+\frac{1}{2}&\frac{1}{2}-\frac{1}{2}\\\frac{1}{2}-\frac{1}{2}&\frac{1}{2}+\frac{1}{2}\end{bmatrix}=\begin{bmatrix}1&0\\0&1\end{bmatrix}
$$

正交矩阵代表旋转（或旋转加翻转），不改变点与点之间的距离。本例 $\det\Phi=-\frac{1}{2}-\frac{1}{2}=-1$，严格说是"旋转 + 一次翻转"；如果把第二个特征向量取成 $(-\sqrt{1/2},\sqrt{1/2})$ 就是纯旋转。这对距离和簇结构都没有影响。

!!! warning "易错点"
    - 特征向量放在 $\Phi$ 的**列**上，不是行。
    - 必须按特征值**降序**排；Step 6 再根据"最小特征值"取**最后**几个分量。顺序排错，Step 6 就会取错分量。

### Slides 76–78 · Step 5（上）：用特征向量矩阵做变换 Y = ΦᵀX { #s76 }
<span id="s77"></span><span id="s78"></span>

![L07 Slide 76](../assets/slides/L07/s076.jpg){ .slide loading=lazy }

??? abstract "查看第 76–78 页原图（逐步展示）"
    ![L07 Slide 76](../assets/slides/L07/s076.jpg){ .slide loading=lazy }
    ![L07 Slide 77](../assets/slides/L07/s077.jpg){ .slide loading=lazy }
    ![L07 Slide 78](../assets/slides/L07/s078.jpg){ .slide loading=lazy }

**这几页在说什么**：**Step 5: Transform the given L-dimensional vectors by eigenvector matrix.**

- **第 76 页**：变换公式

$$
Y=\Phi^{T}X,\qquad Y=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}X
$$

- **第 77 页**：擦掉 $Y=\Phi^{T}X$ 这一行，只留展开后的矩阵式。
- **第 78 页**：把矩阵式挪到右上角，下方留出空白，准备逐点计算（第 79 页）。

**为什么第二个式子里的矩阵和 $\Phi$ 长得一样**：$\Phi^{T}$ 是把 $\Phi$ 的行列互换。本例的 $\Phi$ 恰好是**对称矩阵**（右上 = 左下 = $\sqrt{1/2}$），所以 $\Phi^{T}=\Phi$。这只是巧合。

**这个变换在做什么**：$\Phi^{T}$ 的**每一行**是一个单位特征向量，所以

$$
y_1=\boldsymbol{\phi}_1\cdot\mathbf{x}=\sqrt{1/2}\,x_1+\sqrt{1/2}\,x_2,\qquad y_2=\boldsymbol{\phi}_2\cdot\mathbf{x}=\sqrt{1/2}\,x_1-\sqrt{1/2}\,x_2
$$

$y_1$ 是点在 $\boldsymbol{\phi}_1$（↗）方向上的坐标，$y_2$ 是点在 $\boldsymbol{\phi}_2$（↘）方向上的坐标。整个变换就是把坐标系旋转到两根新轴上。

!!! note "前置知识：点积与投影"
    - **点积 (dot product)**：$\mathbf{u}\cdot\mathbf{x}=u_1x_1+u_2x_2$。
    - 如果 $\mathbf{u}$ 是**单位向量**，$\mathbf{u}\cdot\mathbf{x}$ 就是点 $\mathbf{x}$ 在 $\mathbf{u}$ 方向上的**投影坐标**（带正负号的投影长度）：从 $\mathbf{x}$ 向这条方向线作垂线，垂足到原点的有向距离。
    - 例：$\mathbf{u}=(\sqrt{1/2},\sqrt{1/2})$，$\mathbf{x}=(3,3)$，$\mathbf{u}\cdot\mathbf{x}=3\sqrt{2}\approx 4.24$，正好是 (3,3) 到原点的距离，因为 (3,3) 本来就在 ↗ 这条线上。

!!! warning "易错点"
    - **一定要转置**。一般情况下 $\Phi^{T}\neq\Phi$。例如 2026 HW2 Q2(b) 中 $\lambda=4$ 的特征向量是 $(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$，$\lambda=1$ 的是 $(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$，于是 $\Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$，而 $\Phi^{T}=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}$。忘了转置，结果就错了。
    - 这里的 $X$ 是**原始**数据向量（如 (3,3)），不是 Step 1 中心化后的向量。第 79 页的计算和 2026 HW2 官方解答都是这样做的。中心化与否只影响一个常数平移，见下一页。

### Slides 79–81 · Step 5（下）：逐点计算变换结果 { #s79 }
<span id="s80"></span><span id="s81"></span>

![L07 Slide 79](../assets/slides/L07/s079.jpg){ .slide loading=lazy }

??? abstract "查看第 79–81 页原图（逐步展示）"
    ![L07 Slide 79](../assets/slides/L07/s079.jpg){ .slide loading=lazy }
    ![L07 Slide 80](../assets/slides/L07/s080.jpg){ .slide loading=lazy }
    ![L07 Slide 81](../assets/slides/L07/s081.jpg){ .slide loading=lazy }

**这几页在说什么**

- **第 79 页**：对 4 个原始点分别算 $Y=\Phi^{T}X$；
- **第 80 页**：擦掉 data 1 的乘法式，用红色箭头从每个输入点指向它的结果；
- **第 81 页**：汇总成一张对照表。

**逐点手算**（记 $s=\sqrt{1/2}\approx 0.7071$，注意 $2s=\sqrt{2}\approx 1.41$，$6s=3\sqrt{2}\approx 4.24$）：

| 数据 | $X$ | $y_1=s\,x_1+s\,x_2$ | $y_2=s\,x_1-s\,x_2$ | 结果（第 81 页） |
|---|---|---|---|---|
| data 1 | (3, 3) | $3s+3s=6s=3\sqrt{2}\approx 4.24$ | $3s-3s=0$ | (4.24, 0) |
| data 2 | (0, 2) | $0+2s=\sqrt{2}\approx 1.41$ | $0-2s=-\sqrt{2}\approx -1.41$ | (1.41, −1.41) |
| data 3 | (−1, −1) | $-s-s=-\sqrt{2}\approx -1.41$ | $-s+s=0$ | (−1.41, 0) |
| data 4 | (2, 0) | $2s+0=\sqrt{2}\approx 1.41$ | $2s-0=\sqrt{2}\approx 1.41$ | (1.41, 1.41) |

用矩阵写 data 1 的计算：

$$
Y=\begin{bmatrix}\sqrt{1/2}&\sqrt{1/2}\\\sqrt{1/2}&-\sqrt{1/2}\end{bmatrix}\begin{bmatrix}3\\3\end{bmatrix}=\begin{bmatrix}3\sqrt{1/2}+3\sqrt{1/2}\\3\sqrt{1/2}-3\sqrt{1/2}\end{bmatrix}=\begin{bmatrix}4.24\\0\end{bmatrix}
$$

四个结果与课件完全一致 ✓。

**检验距离不变**：A(3,3) 与 C(−1,−1) 原来相距 $4\sqrt{2}\approx 5.66$；变换后 (4.24, 0) 与 (−1.41, 0) 相距 $4.24-(-1.41)=5.65\approx 5.66$（舍入误差）✓。距离不变，说明这一步只换了坐标系，数据本身没被压缩或拉伸。

!!! info "补充：如果对中心化后的数据做变换会怎样？"
    对 Step 1 的差向量 (2,2)、(−1,1)、(−2,−2)、(1,−1) 做同样的变换，得到 (2.83, 0)、(0, −1.41)、(−2.83, 0)、(0, 1.41)。

    - **$y_2$ 完全相同**（0, −1.41, 0, 1.41），因为均值 (1,1) 在 $\boldsymbol{\phi}_2$ 方向上的坐标是 $\sqrt{1/2}-\sqrt{1/2}=0$；
    - $y_1$ 整体平移了 $\boldsymbol{\phi}_1\cdot(1,1)=\sqrt{2}\approx 1.41$：$4.24-1.41=2.83$，$1.41-1.41=0$，……

    一般地，中心化只会让结果整体平移一个常数向量 $\Phi^{T}\mathbf{e}$，点与点之间的相对位置（簇结构）不变。**考试按课件和官方解答：对原始 $X$ 做变换。**

### Slide 82 · Step 6：只保留最小特征值对应的分量 { #s82 }

![L07 Slide 82](../assets/slides/L07/s082.jpg){ .slide loading=lazy }

**这一页在说什么**：**Step 6: For each "transformed" L-dimensional vector, keep only the K values $\{y_1,\dots,y_K\}$ corresponding to the smallest k eigenvalues.**（课件这里的小写 "k" 就是 $K$，属于笔误。）

本例 $K=1$，最小的特征值是 $\lambda=1$，它对应 $\Phi$ 的**第 2 列**，也就是变换结果的**第 2 个分量** $y_2$。图中黄色虚线圈出的正是每个结果的第 2 个数：

| 数据 | Step 5 结果 $(y_1,y_2)$ | Step 6 只留 $y_2$ |
|---|---|---|
| data 1 (3, 3) | (4.24, **0**) | **(0)** |
| data 2 (0, 2) | (1.41, **−1.41**) | **(−1.41)** |
| data 3 (−1, −1) | (−1.41, **0**) | **(0)** |
| data 4 (2, 0) | (1.41, **1.41**) | **(1.41)** |

（图中 data 1 那一行被 Step 6 的绿色文字框挡住了，按表补全。）这就是第 58 页的最终输出。

**为什么留下的这一维"像一个簇"**

- 留下的 $y_2$ 取值 $\{0,-1.41,0,1.41\}$，范围宽度 $2.83$；
- 扔掉的 $y_1$ 取值 $\{4.24,1.41,-1.41,1.41\}$，范围宽度 $5.66$，是前者的两倍。

用方差衡量更精确（补充）：

- $y_2$ 的均值为 0，方差 $=\frac{0^2+(-\sqrt2)^2+0^2+(\sqrt2)^2}{4}=\frac{4}{4}=1=\lambda_2$；
- $y_1$ 的均值为 $\frac{3\sqrt2+\sqrt2-\sqrt2+\sqrt2}{4}=\sqrt2$，偏差为 $2\sqrt2,0,-2\sqrt2,0$，方差 $=\frac{8+0+8+0}{4}=4=\lambda_1$。

**每个特征值正好等于数据沿对应特征向量方向的方差**。保留最小特征值的方向，就是保留数据"最挤"的方向，变换后的点彼此靠得最近，形成簇。再看 A(3,3) 和 C(−1,−1)：它们在原空间相距 5.66，在保留的这一维里却**重合**（都是 0），因为它们在同一条 ↗ 直线上。在这个变换后的子空间里，它们就属于同一个簇。

!!! tip "考点：KL 变换完整答题模板（照此写，L=2，K=1）"
    ```text
    Step 1: mean vector = ((3+0-1+2)/4, (3+2-1+0)/4) = (1, 1)
            differences from mean: (2,2), (-1,1), (-2,-2), (1,-1)
    Step 2: Y = [ 2 -1 -2  1 ]      Σ = (1/4) Y Y^T = [ 5/2 3/2 ]
                [ 2  1 -2 -1 ]                        [ 3/2 5/2 ]
    Step 3: |Σ - λI| = 0 => (5/2-λ)^2 - (3/2)^2 = 0 => (λ-4)(λ-1) = 0 => λ = 4 or 1
            λ = 4: x1 - x2 = 0 => unit eigenvector ( √(1/2),  √(1/2) )
            λ = 1: x1 + x2 = 0 => unit eigenvector ( √(1/2), -√(1/2) )
    Step 4: Φ = [ √(1/2)  √(1/2) ]
                [ √(1/2) -√(1/2) ]
    Step 5: Y = Φ^T X
            (3,3) -> (4.24, 0)      (0,2) -> (1.41, -1.41)
            (-1,-1) -> (-1.41, 0)   (2,0) -> (1.41, 1.41)
    Step 6: keep the value of the smallest eigenvalue (λ = 1), i.e. the 2nd component:
            (3,3) -> (0)   (0,2) -> (-1.41)   (-1,-1) -> (0)   (2,0) -> (1.41)
    ```

    2026 HW2 Q2(b) 还要求画图："show your results in a diagram indicating all the points in the original coordinate system and the two transformed axes"。做法：在原坐标系里画出所有点，再画两条**过原点**、方向分别为两个单位特征向量的直线（第 85 页的画法），标明哪条是最小特征值的轴（保留的那条）。

!!! warning "易错点"
    - 保留的是**最小**特征值对应的分量。本例是第 2 个分量，不是第 1 个。
    - $\sqrt{2}$ 保留两位小数是 1.41，$3\sqrt{2}$ 是 4.24。题目要求几位就保留几位，并且最好先写精确值（如 $-\sqrt{2}$）再写近似值。

---


!!! quote "2026 课上老师补充（7 Oct）"
    **把课件 KL 例子画成几何图（数据 (3,3)、(0,2)、(−1,−1)、(2,0)）。** 老师在原坐标系里标出 4 个点，每个点旁边用黑色写原坐标、红色写变换后的坐标：

    | 点 | 原坐标 $(x_1,x_2)$ | 变换后 $(y_1,y_2)$ |
    |---|---|---|
    | ① | (3, 3) | (4.24, 0) |
    | ② | (0, 2) | (1.41, −1.41) |
    | ③ | (−1, −1) | (−1.41, 0) |
    | ④ | (2, 0) | (1.41, 1.41) |

    红色新轴 **$Y_1$** 沿直线 $x_2=x_1$（绿色标 "λ = 4"），红色新轴 **$Y_2$** 与它垂直、指向右下（绿色标 "(λ = 1)"）。$Y_1$ 上大约 (1, 1) 处有一个小点，表示 ② 和 ④ 投影到 $Y_1$ 上的同一位置。图下方画了两条数轴：

    ```text
    Y1 轴：   ③(-1.41)        ②④(1.41)                ①(4.24)       → 散开
    Y2 轴：             ②(-1.41)   ①③(0)   ④(1.41)                  → 挤在一起（绿圈：簇）
    ```

    第 8 页把同一幅图重画成示意图：投影到 $Y_1$ 上有 3 个分开的位置，投影到 $Y_2$ 上的点挤在一起，被绿圈圈成一个簇。

    **解读**

    - 变换后的坐标就是 Step 5 的 $Y=\Phi^TX$，作用在**原始**（未中心化）的点上（第 79–81 页）。
    - $Y_1$（大特征值 4）方向上点散得开，范围是 $-1.41$ 到 $4.24$，宽 5.66；$Y_2$（小特征值 1）方向上点挤在 $-1.41$ 到 $1.41$，宽 2.83。
    - Step 6 保留**最小特征值**对应的坐标 $Y_2$：(0)、(−1.41)、(0)、(1.41)，正是第 82 页的结果。① 和 ③ 在原空间相距 5.66，在 $Y_2$ 上却重合，属于同一个簇。
    - 保留大特征值方向是降维 / PCA 的做法（第 91 页），子空间聚类正好相反，这是最常考的陷阱。

    **英文表述**：*After the transformation, the points spread out along $Y_1$ (eigenvalue 4) but are close together along $Y_2$ (eigenvalue 1). For subspace clustering we keep the component of the smallest eigenvalue, $Y_2$, so the points become (0), (−1.41), (0), (1.41) and form a cluster.*

### ✍️ 练习 · 2026 HW2 Q2(b) · KL 变换（L = 2, K = 1）完整手算与作图 { #HW26-2-Q2b }

<span class="src src-hw26">2026 HW2 Q2(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 57](#s57)、[Slides 59–60](#s59)、[Slides 63–66](#s63)、[Slides 67–68](#s67)、[Slides 74–75](#s74)、[Slides 76–78](#s76)、[Slide 82](#s82)、[Slides 84–86](#s84)、[Slide 95](#s95)

!!! question "题目（原文）"
    (b) Consider the four 2-dimensional data points:

    (2, 2), (4, 4), (1, 5) and (5, 1)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1. Also, shows your results in a diagram indicating all the points in the original coordinate system and the two transformed axes.

??? success "分步解析与答案"
    **思路**：完全照第 57 页的 6 个步骤、第 59–82 页的算例格式做。官方解答先把 6 个步骤（英文原文）抄一遍，再逐步代数字，考试也这样写。和课件例子的区别：本题协方差是**负**的，所以两个特征向量的方向和课件**对调**，要小心。

    **Algorithm**（官方先写出）

    1. For each dimension i, calculate the mean $e_i$ (expected value); for each L-dimensional data $\{x_1,x_2,\dots,x_L\}$, find $\{x_1-e_1,x_2-e_2,\dots,x_L-e_L\}$;
    2. Obtain the covariance matrix Σ;
    3. Find the eigenvalues and eigenvectors of Σ, choose the eigenvectors of unit lengths;
    4. Arrange the eigenvectors in descending order of eigenvalues;
    5. Transform the given L-dimensional vectors by eigenvector matrix;
    6. For each "transformed" L-dimensional vector, keep only the K values $\{y_1,y_2,\dots,y_K\}$ corresponding to the smallest K eigenvalues.

    **Step 1：均值与差向量**

    $$
    \text{mean vector}=\begin{bmatrix}\frac{2+4+1+5}{4}\\ \frac{2+4+5+1}{4}\end{bmatrix}=\begin{bmatrix}3\\3\end{bmatrix}
    $$

    | 数据 | difference from mean vector |
    |---|---|
    | (2, 2) | $(2-3,\ 2-3)=(-1,-1)$ |
    | (4, 4) | $(4-3,\ 4-3)=(1,1)$ |
    | (1, 5) | $(1-3,\ 5-3)=(-2,2)$ |
    | (5, 1) | $(5-3,\ 1-3)=(2,-2)$ |

    （官方解答把 (5, 1) 的差向量印成了 $(-2,-2)$，是笔误；紧接着的矩阵 $Y$ 用的是正确的 $(2,-2)$，不影响后面。）

    **Step 2：协方差矩阵**（每个差向量占 $Y$ 的一列）

    $$
    Y=\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix}
    $$

    $$
    \Sigma=\frac14YY^T=\frac14\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix}\begin{bmatrix}-1&-1\\1&1\\-2&2\\2&-2\end{bmatrix}=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\begin{bmatrix}\frac52&-\frac32\\-\frac32&\frac52\end{bmatrix}
    $$

    矩阵乘法逐项：左上 $=(-1)^2+1^2+(-2)^2+2^2=10$；右上 $=(-1)(-1)+1\cdot1+(-2)(2)+2(-2)=1+1-4-4=-6$；右下 $=1+1+4+4=10$。非对角是 $-\frac32$（**负**协方差：$x_1$ 大时 $x_2$ 倾向小，因为 (1, 5)、(5, 1) 这两个点离均值最远）。

    **Step 3：特征值与单位特征向量**

    $$
    \det\begin{bmatrix}\frac52-\lambda&-\frac32\\-\frac32&\frac52-\lambda\end{bmatrix}=0\ \Rightarrow\ \left(\frac52-\lambda\right)^2-\left(-\frac32\right)^2=0\ \Rightarrow\ \lambda=4\ \text{or}\ \lambda=1
    $$

    （$\frac52-\lambda=\pm\frac32$，所以 $\lambda=1$ 或 $4$。）

    When $\lambda=4$：

    $$
    \begin{bmatrix}\frac52-4&-\frac32\\-\frac32&\frac52-4\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}-\frac32&-\frac32\\-\frac32&-\frac32\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}1&1\\1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow x_1+x_2=0
    $$

    We choose the eigenvector of unit length：$\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}\end{bmatrix}$。

    When $\lambda=1$：

    $$
    \begin{bmatrix}\frac52-1&-\frac32\\-\frac32&\frac52-1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}\frac32&-\frac32\\-\frac32&\frac32\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow\begin{bmatrix}1&-1\\-1&1\end{bmatrix}\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}\Rightarrow x_1-x_2=0
    $$

    We choose the eigenvector of unit length：$\begin{bmatrix}x_1\\x_2\end{bmatrix}=\begin{bmatrix}\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}\end{bmatrix}$。

    （单位化：方向 $(a,-a)$ 或 $(a,a)$，由 $a^2+a^2=1$ 得 $a=\frac{\sqrt2}{2}$，即 7 Oct 老师补充的勾股定理技巧。）

    **Step 4：按特征值降序排成 $\Phi$**（$\lambda=4$ 放第 1 列，$\lambda=1$ 放第 2 列）

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}
    $$

    **Step 5：$Y=\Phi^TX$**（$X$ 是**原始**点，和第 79 页一样不减均值）

    $$
    Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    即 $y_1=\frac{\sqrt2}{2}(x_1-x_2)$，$y_2=\frac{\sqrt2}{2}(x_1+x_2)$。

    | 数据 | $y_1=\frac{\sqrt2}{2}(x_1-x_2)$ | $y_2=\frac{\sqrt2}{2}(x_1+x_2)$ | 官方结果 |
    |---|---|---|---|
    | (2, 2) | 0 | $2\sqrt2\approx 2.83$ | $(0,\ 2.83)$ |
    | (4, 4) | 0 | $4\sqrt2\approx 5.66$ | $(0,\ 5.66)$ |
    | (1, 5) | $-2\sqrt2\approx -2.83$ | $3\sqrt2\approx 4.24$ | 官方印作 $(2.83,\ 4.24)$ |
    | (5, 1) | $2\sqrt2\approx 2.83$ | $3\sqrt2\approx 4.24$ | 官方印作 $(-2.83,\ 4.24)$ |

    （官方解答在 (1, 5)、(5, 1) 两行误把 $\Phi$ 当成 $\Phi^T$ 来乘，第一个分量的正负号印反了；按 $\Phi^T$ 计算应为 $(-2.83, 4.24)$ 和 $(2.83, 4.24)$。被保留的第二个分量 4.24 不受影响，最终答案不变。）

    **Step 6：只保留最小特征值（$\lambda=1$）对应的分量，即第 2 个分量**

    - (2, 2) is reduced to (2.83)；
    - (4, 4) is reduced to (5.66)；
    - (1, 5) is reduced to (4.24)；
    - (5, 1) is reduced to (4.24)。

    **作图**（题目要求：原坐标系中的所有点 + 两根变换后的轴）

    ```text
      x2 ^
       6 |  .   .   .   .   .   .   /      / 与 O、A、M、B 连成的斜线 = e2 轴（λ = 1，保留）
       5 |  .   C   .   .   .   /   .
       4 |  .   .   \   .   B   .   .      \ = C、D 到 e2 轴的垂线（投影方向）
       3 |  .   .   .   M   .   .   .      M = (3, 3)：C、D 在 e2 轴上的共同投影点
       2 |  .   .   A   .   \   .   .
       1 |  .   /   .   .   .   D   .
       0 +--O---+---+---+---+---+---+--> x1
            0   1   2   3   4   5   6
      A = (2, 2)   B = (4, 4)   C = (1, 5)   D = (5, 1)
      e1 轴（λ = 4，舍弃）：过原点 O，沿 (√2/2, −√2/2) 方向指向右下方（第四象限）
    ```

    - 两根新轴都**过原点**（因为 $Y=\Phi^TX$ 作用在未中心化的点上，新坐标从原点量起），方向就是两个单位特征向量：$e_1=(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$（$\lambda=4$，↘）和 $e_2=(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$（$\lambda=1$，↗）。
    - (2, 2)、(4, 4) 本来就在 $e_2$ 轴上；(1, 5)、(5, 1) 沿垂线投影到 $e_2$ 轴上的**同一点** (3, 3)，坐标 $3\sqrt2\approx 4.24$。
    - 官方图是手工示意图，两根新轴的公共原点画在了图框左下方之外，并把新轴标成 "x₁"、"x₂"。作答时建议标成 $e_1$、$e_2$（或 $y_1$、$y_2$），并注明哪根是保留的轴。

    保留的一维坐标在 $e_2$ 轴上：

    ```text
    e2 轴：  0 ------- 2.83 (A) ------- 4.24 (C, D) ------- 5.66 (B) ----->
    ```

    **为什么说找到了簇**：沿 $e_1$ 方向（舍弃的）坐标是 $0,0,-2.83,2.83$，方差 4；沿 $e_2$ 方向（保留的）坐标是 $2.83,5.66,4.24,4.24$，方差 1，点更挤，(1, 5) 和 (5, 1) 甚至重合。这就是第 94–95 页"投影到小特征值方向，点非常接近，形成簇"。

    **最终答案**：$\lambda_1=4$，$e_1=(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$；$\lambda_2=1$，$e_2=(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$；保留 $e_2$ 分量：(2, 2) → 2.83，(4, 4) → 5.66，(1, 5) → 4.24，(5, 1) → 4.24（精确值 $2\sqrt2,4\sqrt2,3\sqrt2,3\sqrt2$）。

    **考场标准答法（English）**

    ```text
    Step 1: mean vector = ((2+4+1+5)/4, (2+4+5+1)/4) = (3, 3)
            differences from mean: (-1,-1), (1,1), (-2,2), (2,-2)
    Step 2: Y = [ -1  1 -2  2 ]     Σ = (1/4) Y Y^T = (1/4)[ 10 -6 ] = [  5/2 -3/2 ]
                [ -1  1  2 -2 ]                         [ -6 10 ]   [ -3/2  5/2 ]
    Step 3: |Σ - λI| = 0 => (5/2 - λ)^2 - (3/2)^2 = 0 => λ = 4 or λ = 1
            λ = 4: x1 + x2 = 0 => unit eigenvector ( √2/2, -√2/2 )
            λ = 1: x1 - x2 = 0 => unit eigenvector ( √2/2,  √2/2 )
    Step 4: Φ = [  √2/2  √2/2 ]
                [ -√2/2  √2/2 ]
    Step 5: Y = Φ^T X,  Φ^T = [ √2/2 -√2/2 ]
                              [ √2/2  √2/2 ]
            (2,2) -> (0, 2.83)    (4,4) -> (0, 5.66)
            (1,5) -> (-2.83, 4.24)    (5,1) -> (2.83, 4.24)
    Step 6: keep the value corresponding to the smallest eigenvalue (λ = 1):
            (2,2) -> (2.83), (4,4) -> (5.66), (1,5) -> (4.24), (5,1) -> (4.24)
    Diagram: plot the 4 points in the original x1-x2 plane, and draw the two new
             axes through the origin along e1 = (√2/2, -√2/2) and e2 = (√2/2, √2/2);
             the points projected on e2 (the kept axis) are close and form a cluster.
    ```

!!! warning "易错点"
    - **Step 6 保留最小特征值**（$\lambda=1$ 的 $e_2$），和 PCA 降维保留最大特征值正好相反。
    - **方向别照搬课件**：课件例子协方差为正，$\lambda=4$ 对应 $(1,1)/\sqrt2$；本题协方差为负，$\lambda=4$ 对应 $(1,-1)/\sqrt2$，$\lambda=1$ 才对应 $(1,1)/\sqrt2$。
    - **一定要转置**：$\Phi$ 的列是特征向量，变换用 $\Phi^T$；本题 $\Phi\neq\Phi^T$（官方解答在 (1, 5)、(5, 1) 两行就在这里出了笔误）。
    - 按课件和官方解答，Step 5 作用在**原始**点 $X$ 上，不是中心化后的差向量。
    - 特征向量要**单位化**（$\frac{\sqrt2}{2}$），否则所有坐标都会放大 $\sqrt2$ 倍。
    - 别忘了作图：画出 4 个点和两根过原点的新轴，并标明保留哪根。

### ✍️ 练习 · 历年作业 HW2 Q5 (B05) · KL 变换：平移缩放后的数据与重复数据 { #PHW2-Q5 }

<span class="src src-hwpast">历年作业 HW2 Q5 (B05)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 57](#s57)、[Slides 63–66](#s63)、[Slides 67–68](#s67)、[Slides 76–78](#s76)、[Slide 82](#s82)、[Slide 95](#s95)

!!! question "题目（原文）"
    (a) Consider a set P containing the following four 2-dimensional data points.

    a:(6, 6), b:(8, 8), c:(5, 9), d:(9, 5)

    We can make use of the KL-Transform to find a transformed subspace containing a cluster. Let L be the total number of dimensions in the original space and K be the total number of dimensions in the projected subspace. Please illustrate the KL-transform technique with the above example when L=2 and K=1.

    Also show all four points and both transformed axes in the original coordinate system.

    (b) Consider a set Q containing the following four 2-dimensional data points.

    e:(5, 5), f:(9, 9), g:(3, 11), h:(11, 3)

    (i) Let p = (x_p, y_p) be a point in P and q = (x_q, y_q) be a point in Q. In fact, we could express x_q in a linear form involving x_p such that x_q = α · x_p + β where α and β are 2 real numbers. Similarly, we could express y_q in the same linear form involving y_p. Please write down the values of α and β.

    (ii) Similar to Part (a), we want to make use of the KL-Transform to find a transformed subspace containing a cluster for the set Q where L = 2 and K = 1. One "straightforward" or "naïve" method is to use the same method in Part (a) to obtain the answer. Is it possible to make use of the result in Part (a) and the result in Part (b)(i) to obtain the answer very quickly? If yes, please explain briefly and give the answer. There is no need to give a formal proof. A brief description it accepted. If no, please give an explanation briefly. In this case, derive the answer by using the method in Part (a).

    (c) Consider Part (a). It is independent of Part (b). In Part (a), we know that there are 4 points.
    Suppose that we have 4 additional points which are identical to the original 4 points. That is, we have the following 4 additional points. Totally, we have 8 data points.

    (6, 6), (8, 8), (5, 9), (9, 5)

    One "straightforward" or "naïve" method is to use the same method in Part (a) to obtain the answer. Is it possible to make use of the result in Part (a) to obtain the answer very quickly? If yes, please explain briefly and give the answer. There is no need to give a formal proof. A brief description it accepted. If no, please give an explanation briefly. In this case, derive the answer by using the method in Part (a).

    (d) The KL-transform technique discussed in class only focuses on finding a single cluster along a "transformed" subspace. In many cases, there are multiple clusters along multiple "transformed" subspaces. In the example shown in Figure 1 containing a single cluster along a "transformed" subspace, the KL-transform technique discussed in class can find the cluster projected on the new axis e₂. However, in the example shown in Figure 2 containing two clusters (one cluster containing all blue points along the new axis e₂ and the other cluster containing all white points along the new axis e₃), the original KL-transform technique discussed in class cannot find these two clusters. Suppose that we know that there are n clusters (along the "transformed" subspaces). Please extend the KL-transform technique so that we can find multiple clusters along multiple "transformed" subspaces. Please write the pseudo-code and explain it.

    [Figure 1: about 14 blue points lie in a narrow band from near the origin up and to the right; red arrow e₁ points along the band and red arrow e₂ points perpendicular to it (down-right); green arrows show the points projected onto e₂, where they land in a small region.]

    [Figure 2: the same blue cluster with e₁ and e₂, plus a second group of white points in the upper middle lying in a band running down and to the right; red arrow e₄ points along that band and e₃ is perpendicular to it (up-right); green arrows show the white points projected onto e₃.]

??? success "分步解析与答案"
    **思路**：(a) 是标准 6 步手算；(b)(c) 考你能否看出"平移、缩放、重复数据"对协方差矩阵和特征向量的影响，从而**不用重算**；(d) 与 2026 HW2 Q2(c) 完全相同。

    **(a) 官方解答**

    （官方解答页面混有旧版题目的数据标签，如 "For data (7, 7)"、mean "= (8, 8)"；实际计算用的都是本题的 (6,6)、(8,8)、(5,9)、(9,5)，以下按实际计算写。）

    *Step 1*：

    $$
    \text{mean vector}=\begin{bmatrix}\frac{6+8+5+9}{4}\\ \frac{6+8+9+5}{4}\end{bmatrix}=\begin{bmatrix}7\\7\end{bmatrix}
    $$

    差向量：(6, 6) → $(-1,-1)$；(8, 8) → $(1,1)$；(5, 9) → $(-2,2)$；(9, 5) → $(2,-2)$。

    *Step 2*：

    $$
    Y=\begin{bmatrix}-1&1&-2&2\\-1&1&2&-2\end{bmatrix},\qquad \Sigma=\frac14YY^T=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\begin{bmatrix}\frac52&-\frac32\\-\frac32&\frac52\end{bmatrix}
    $$

    *Step 3*：$\left(\frac52-\lambda\right)^2-\left(-\frac32\right)^2=0\Rightarrow\lambda=4$ 或 $\lambda=1$。$\lambda=4$：$x_1+x_2=0$，单位特征向量 $(\frac{\sqrt2}{2},-\frac{\sqrt2}{2})$；$\lambda=1$：$x_1-x_2=0$，单位特征向量 $(\frac{\sqrt2}{2},\frac{\sqrt2}{2})$。

    *Step 4–5*：

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix},\qquad Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    | 数据 | $Y=\Phi^TX$ | Step 6：保留第 2 个分量（$\lambda=1$） |
    |---|---|---|
    | (6, 6) | $(0,\ 8.49)$ | (8.49) |
    | (8, 8) | $(0,\ 11.31)$ | (11.31) |
    | (5, 9) | $(-2.83,\ 9.90)$ | (9.90) |
    | (9, 5) | $(2.83,\ 9.90)$ | (9.90) |

    （$6\sqrt2\approx 8.49$，$8\sqrt2\approx 11.31$，$7\sqrt2\approx 9.90$，$2\sqrt2\approx 2.83$。）

    *作图*（官方第 10 页）：原坐标系 0–10；(6, 6)、(8, 8) 在过原点的 45° 实线上，这条线标 "$v_{\min}=(1,1)/\sqrt2,\ \lambda_{\min}=1$"，是保留的轴；(5, 9)、(9, 5) 用一条垂直于它的虚线连接，虚线与 45° 线交于约 (7, 7)；另一条过原点的 −45° 实线标 "$v_{\max}=(1,-1)/\sqrt2,\ \lambda_{\max}=4$"。

    **对照（本站补充）**：P 的每个点正好是 2026 HW2 Q2(b) 的点加上 (4, 4)。平移不改变差向量，所以 $\Sigma$、特征值、$\Phi$ 完全相同；变换结果整体加上 $\Phi^T(4,4)^T=(0,\ 4\sqrt2)=(0,\ 5.66)$：$2.83+5.66=8.49$，$5.66+5.66=11.31$，$4.24+5.66=9.90$，与官方结果吻合。

    ---

    **(b)(i) 官方答案：$\alpha=2$，$\beta=-7$。**

    求法：用两组对应点列方程。$a(6,6)\to e(5,5)$：$5=6\alpha+\beta$；$b(8,8)\to f(9,9)$：$9=8\alpha+\beta$。相减得 $2\alpha=4$，$\alpha=2$，$\beta=5-12=-7$。核对：$c(5,9)\to(2\cdot5-7,\ 2\cdot9-7)=(3,11)=g$ ✓；$d(9,5)\to(11,3)=h$ ✓。

    **(b)(ii) 官方答案：Yes. It is possible.**

    我们有 $x_q=2x_p-7$ ……(\*)，$y_q=2y_p-7$ ……(\*\*)。把 (\*)(\*\*) 代入 (a) 的推导，容易验证得到**同一个** $\Phi$：

    $$
    \Phi=\begin{bmatrix}\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\\-\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix},\qquad Y=\Phi^TX=\begin{bmatrix}\frac{\sqrt2}{2}&-\frac{\sqrt2}{2}\\\frac{\sqrt2}{2}&\frac{\sqrt2}{2}\end{bmatrix}X
    $$

    | 数据 | $Y=\Phi^TX$ | 保留第 2 个分量 |
    |---|---|---|
    | (5, 5) | $(0,\ 7.07)$ | (7.07) |
    | (9, 9) | $(0,\ 12.73)$ | (12.73) |
    | (3, 11) | $(-5.66,\ 9.90)$ | (9.90) |
    | (11, 3) | $(5.66,\ 9.90)$ | (9.90) |

    **为什么 $\Phi$ 不变（展开官方的"容易验证"）**

    - 均值变成 $2\times(7,7)-7=(7,7)$；每个差向量变成原来的 **2 倍**：$(-2,-2),(2,2),(-4,4),(4,-4)$。$\beta$（平移）在减均值时被消掉了。
    - 差向量乘 2，$\Sigma=\frac14YY^T$ 就乘 $2^2=4$：$\begin{bmatrix}10&-6\\-6&10\end{bmatrix}$，特征值变成 16 和 4（各乘 4），但**特征向量方向不变**，单位化后完全相同，排序也不变。所以 $\Phi$ 相同。
    - 有了 $\Phi$，直接对 Q 的原始点算 $\Phi^TX$ 即可：$5\sqrt2\approx 7.07$，$9\sqrt2\approx 12.73$，$7\sqrt2\approx 9.90$，$4\sqrt2\approx 5.66$。（也可以由 (a) 的结果推：Q 的保留分量 = 2 ×（(a) 中对应点的保留分量）$-\,7\sqrt2$，例如 $2\times 8.49-9.90=7.07$。注意它**不等于** (a) 的值本身，因为 Step 5 作用在未中心化的点上。）

    ---

    **(c) 官方答案：Yes. It is possible.**

    按 (a) 的步骤，用这 8 个点算出的 $\Sigma$ **和 (a) 相同**，其余步骤也都相同。答案：

    - (6, 6)（两次）is reduced to (8.49)；
    - (8, 8)（两次）is reduced to (11.31)；
    - (5, 9)（两次）is reduced to (9.90)；
    - (9, 5)（两次）is reduced to (9.90)。

    **为什么 $\Sigma$ 不变**：每个点复制一份，均值不变，仍是 (7, 7)；$YY^T$ 的每一项都变成 2 倍，但分母也从 4 变成 8，$\Sigma=\frac18\times 2\begin{bmatrix}10&-6\\-6&10\end{bmatrix}=\frac14\begin{bmatrix}10&-6\\-6&10\end{bmatrix}$，和 (a) 一样。所以 $\Phi$ 不变，每个点的结果也不变。

    ---

    **(d)** 与 2026 HW2 Q2(c) 完全相同（题干、图和官方答案都一样），完整解析见本页 [2026 HW2 Q2(c)](#HW26-2-Q2c)。官方思路：先在全空间用已有聚类方法（如 DBSCAN）找出 n 个簇，再对每个簇**分别**做 KL 变换。

    **最终答案**：(a) 均值 (7, 7)，$\Sigma=\begin{bmatrix}5/2&-3/2\\-3/2&5/2\end{bmatrix}$，$\lambda=4,1$，保留 $\lambda=1$ 的分量：8.49、11.31、9.90、9.90；(b)(i) $\alpha=2$，$\beta=-7$；(b)(ii) Yes，$\Phi$ 相同，结果 7.07、12.73、9.90、9.90；(c) Yes，结果与 (a) 相同（每个值出现两次）；(d) 见 2026 HW2 Q2(c)。

    **考场标准答法（English）**

    *(a) mean vector = (7, 7); differences: (−1,−1), (1,1), (−2,2), (2,−2); Σ = (1/4)YYᵀ = [[5/2, −3/2], [−3/2, 5/2]]; λ = 4 or 1; λ = 4: unit eigenvector (√2/2, −√2/2); λ = 1: unit eigenvector (√2/2, √2/2); Φ = [[√2/2, √2/2], [−√2/2, √2/2]]; Y = ΦᵀX: (6,6) → (0, 8.49), (8,8) → (0, 11.31), (5,9) → (−2.83, 9.90), (9,5) → (2.83, 9.90). Keeping the value of the smallest eigenvalue: (6,6) is reduced to (8.49), (8,8) to (11.31), (5,9) to (9.90), (9,5) to (9.90).*

    *(b)(i) α = 2, β = −7.*

    *(b)(ii) Yes. Since $x_q=2x_p-7$ and $y_q=2y_p-7$, substituting them into the derivation of Part (a) gives the same matrix Φ (the translation is removed by subtracting the mean, and the scaling only multiplies Σ by 4, which does not change the unit eigenvectors). Then Y = ΦᵀX: (5,5) → (0, 7.07), (9,9) → (0, 12.73), (3,11) → (−5.66, 9.90), (11,3) → (5.66, 9.90). So (5,5) is reduced to (7.07), (9,9) to (12.73), (3,11) to (9.90) and (11,3) to (9.90).*

    *(c) Yes. With the 8 points we obtain the same mean and the same covariance matrix Σ as in Part (a), so the remaining steps are the same: (6,6) (two occurrences) is reduced to (8.49); (8,8) (two occurrences) to (11.31); (5,9) (two occurrences) to (9.90); (9,5) (two occurrences) to (9.90).*

!!! warning "易错点"
    - (b)(ii) 中 $\Phi$ 不变，但**最终数值会变**（7.07 而不是 8.49），因为 Step 5 用的是 Q 的原始坐标。只说"答案和 (a) 一样"是错的。
    - 缩放会让特征值变成原来的 $\alpha^2$ 倍（4 → 16，1 → 4），但单位特征向量和它们的大小顺序不变。
    - (c) 重复数据：均值和 $\Sigma$（用 $\frac1N$ 归一化）都不变，所以结果完全相同。
    - (a) 的轴方向与课件例子对调：这里 $\lambda=1$ 对应 $(1,1)/\sqrt2$，保留的就是这一根。

## 为什么保留最小特征值：降维 vs 子空间聚类 { #sec-2-why-smallest-eigenvalue }

### Slide 83 · 两个问题：为什么要做 KL 变换？为什么选最小特征值？ { #s83 }

![L07 Slide 83](../assets/slides/L07/s083.jpg){ .slide loading=lazy }

算完例子，课件提出两个关键问题：

- **Why do we need to do this KL-transform?** 为什么要做 KL 变换？
- **Why do we choose the eigenvectors with the smallest eigenvalues?** 为什么要选**最小**特征值对应的特征向量？

后面 12 页用一张斜带状的数据图回答这两个问题，先给出结论：

1. 簇可能沿着**斜方向**分布，原始维度的任何子集都看不出来，所以要把坐标系旋转到数据自己的方向上（KL 变换）；
2. 特征值 = 数据沿该特征向量方向的方差。最小特征值的方向上点最挤，投影后点靠得最近，正好形成簇。与之相对，降维 (PCA) 选最大特征值，目的是尽量保留信息。

### Slides 84–86 · 一个数据集和它的两个特征向量 { #s84 }
<span id="s85"></span><span id="s86"></span>

![L07 Slide 86](../assets/slides/L07/s086.jpg){ .slide loading=lazy }

??? abstract "查看第 84–86 页原图（逐步展示）"
    ![L07 Slide 84](../assets/slides/L07/s084.jpg){ .slide loading=lazy }
    ![L07 Slide 85](../assets/slides/L07/s085.jpg){ .slide loading=lazy }
    ![L07 Slide 86](../assets/slides/L07/s086.jpg){ .slide loading=lazy }

**这几页在说什么**

- **第 84 页 "Suppose we have the following data set"**：坐标系里有 13 个蓝点，从左下角到右上角排成一条斜的窄带。
- **第 85 页 "According to the data, we find the following eigenvectors (marked in red)"**：从原点画出两根红色箭头。**e1** 沿着带子方向指向右上；**e2** 与 e1 垂直，指向右下。
- **第 86 页**：加上说明气泡：
    - e1：**Eigenvector with a large eigenvalue**。旁边写着 "This can be proved that this eigenvector has a large eigenvalue (The proof is not shown here.)"
    - e2：**Eigenvector with a small eigenvalue**。旁边写着 "This can be proved that this eigenvector has a small eigenvalue."

**为什么沿带子的 e1 特征值大、垂直于带子的 e2 特征值小**：数据沿 e1 方向散得很开，沿 e2 方向几乎挤成一条线。特征值就是数据沿该方向的方差，所以 e1 的特征值大、e2 的特征值小。课件说 "proof is not shown"，下面补一个简短证明。

!!! info "补充证明：特征值 = 数据沿该特征向量方向的方差"
    设 $\mathbf{u}$ 是单位向量，中心化后的点为 $\mathbf{z}_n=\mathbf{x}^{(n)}-\mathbf{e}$。每个点在 $\mathbf{u}$ 方向上的坐标是 $\mathbf{u}^{T}\mathbf{z}_n$，这些坐标的均值是 0，方差是

    $$
    \frac{1}{N}\sum_{n}\big(\mathbf{u}^{T}\mathbf{z}_n\big)^2=\frac{1}{N}\sum_{n}\mathbf{u}^{T}\mathbf{z}_n\mathbf{z}_n^{T}\mathbf{u}=\mathbf{u}^{T}\Big(\frac{1}{N}\sum_{n}\mathbf{z}_n\mathbf{z}_n^{T}\Big)\mathbf{u}=\mathbf{u}^{T}\Sigma\mathbf{u}
    $$

    如果 $\mathbf{u}=\boldsymbol{\phi}$ 是单位特征向量，$\Sigma\boldsymbol{\phi}=\lambda\boldsymbol{\phi}$，于是

    $$
    \boldsymbol{\phi}^{T}\Sigma\boldsymbol{\phi}=\lambda\,\boldsymbol{\phi}^{T}\boldsymbol{\phi}=\lambda\lVert\boldsymbol{\phi}\rVert^2=\lambda
    $$

    在第 58–82 页的算例里，沿 $\boldsymbol{\phi}_1$ 的方差是 4 $=\lambda_1$，沿 $\boldsymbol{\phi}_2$ 的方差是 1 $=\lambda_2$（第 82 页已验证）。进一步可以证明：最大特征值的特征向量是方差**最大**的方向，最小特征值的特征向量是方差**最小**的方向。

!!! note "小提示：图里的箭头从原点出发"
    严格来说，新坐标轴应该从数据的**均值点**出发（Step 1 已经把原点挪到了数据中心）。课件为了画图简单，把 e1、e2 画在原坐标原点上，这里的带子本来就经过原点附近，不影响理解。

### Slide 87 · 两种情况：投影到 e1 还是投影到 e2 { #s87 }

![L07 Slide 87](../assets/slides/L07/s087.jpg){ .slide loading=lazy }

**这一页在说什么**：**Consider two cases**

- **Case 1**：Consider that the data points are projected on **e1**。气泡：**It corresponds to dimension reduction.**（对应**降维**。）
- **Case 2**：Consider that the data points are projected on **e2**。气泡：**It corresponds to subspace clustering.**（对应**子空间聚类**。）

**"投影到 e1"在 KL 变换里是什么意思**：Step 5 算出每个点在 e1、e2 两根新轴上的坐标 $(y_1,y_2)$；"投影到 e1"就是 Step 6 只保留 $y_1$，"投影到 e2"就是只保留 $y_2$。两种情况都把二维降成一维，区别只在保留哪根轴：

| | Case 1 | Case 2 |
|---|---|---|
| 投影到 | e1（大特征值） | e2（小特征值） |
| Step 6 保留 | 最大特征值的分量 | 最小特征值的分量 |
| 对应的任务 | 降维 (dimension reduction) / PCA | 子空间聚类 (subspace clustering) |

### Slide 88 · Case 1：投影到 e1 { #s88 }

![L07 Slide 88](../assets/slides/L07/s088.jpg){ .slide loading=lazy }

过渡页：**Case 1 — Consider that the data points are projected on e1.** 接下来两页演示把所有点投影到 e1 上会发生什么。

### Slide 89 · 投影到 e1 时，每个点的信息损失 { #s89 }

![L07 Slide 89](../assets/slides/L07/s089.jpg){ .slide loading=lazy }

**这一页在说什么**：**Suppose all data points are projected on vector e1.**

- 图和第 86 页相同，e1、e2 仍标着 "Eigenvector with a large eigenvalue" 和 "Eigenvector with a small eigenvalue"。
- 左下角靠近原点的两个点（一个在 e1 线左上方，一个在右下方）各画了一根很短的绿色箭头，**垂直**指向 e1 线，箭头终点就是该点在 e1 上的投影。
- 两个气泡：**This corresponds to the information loss**、**This corresponds to another information loss**。

**解释**：把点投影到 e1 上，等于只记它在 e1 方向的坐标，丢掉它在 e2 方向的坐标。绿色箭头的长度就是这个点**丢失的信息**：原来的点和投影点之间的距离。数据带紧贴着 e1，所以每根箭头都很**短**，每个点的信息损失都很小。

**用算例对照**：在第 79–82 页的例子里投影到 $\boldsymbol{\phi}_1$，就是丢掉 $y_2$。4 个点各自的损失（到 $\boldsymbol{\phi}_1$ 轴的距离）是 $\lvert y_2\rvert=0,\ 1.41,\ 0,\ 1.41$。

### Slide 90 · 投影到 e1 之后：总信息损失最小 { #s90 }

![L07 Slide 90](../assets/slides/L07/s090.jpg){ .slide loading=lazy }

**这一页在说什么**：**After all data points are projected on vector e1.**

- 13 个点全部落到了 e1 这条红线上，而且沿线**分得很开**，基本保持了原来的先后顺序和间隔。
- 气泡 1：**Thus, the total information loss is small.**（**total** 加粗：所有点的损失加起来也很小。）
- 气泡 2：**It can be shown that the total information loss is minimized if we project to the eigenvector with a large eigenvalue. (The proof is not shown here.)** 可以证明，投影到大特征值的特征向量上时，总信息损失**最小**。

**补充：总信息损失可以精确算出来**。把"信息损失"量化为每个点到投影点距离的平方（投影所用的直线经过数据的均值点），加起来：

$$
\text{total loss}=\sum_{n}\big(\text{被丢掉方向上的坐标}\big)^2=N\times\big(\text{被丢掉方向的方差}\big)=N\times\lambda_{\text{discarded}}
$$

用第 58–82 页的算例（$N=4$）验证：

| 保留 | 丢掉的坐标（中心化后） | 平方和 = 总损失 | $N\times\lambda_{\text{discarded}}$ |
|---|---|---|---|
| $\boldsymbol{\phi}_1$（$\lambda=4$） | $y_2$：$0,-\sqrt2,0,\sqrt2$ | $0+2+0+2=4$ | $4\times 1=4$ ✓（最小） |
| $\boldsymbol{\phi}_2$（$\lambda=1$） | $y_1$：$2\sqrt2,0,-2\sqrt2,0$ | $8+0+8+0=16$ | $4\times 4=16$ ✓（最大） |

保留大特征值的方向，丢掉的就是小特征值的方向，总损失最小。这正是 PCA 降维的原理。

### Slide 91 · 降维的目标 { #s91 }

![L07 Slide 91](../assets/slides/L07/s091.jpg){ .slide loading=lazy }

**这一页在说什么**：**Objective of Dimension Reduction**

- The objective of Dimension Reduction（降维的目标）：
    - To **reduce** the total number of dimensions：**减少**维数；
    - At the same time, we want to keep information as much as possible (i.e., **minimize** the information loss)：同时尽量保留信息，即**最小化**信息损失。
- In our example（在本例中）：
    - We reduce from two dimensions to one dimension：从二维降到一维；
    - The eigenvector with a large eigenvector corresponds to this dimension：保留的这一维就是**大特征值**的特征向量（课件写成了 "large eigenvector"，应为 large **eigenvalue**，笔误）；
    - After we adopt this dimension, we can minimize the information loss：采用这一维，就能使信息损失最小。

!!! tip "考点"
    *Objective of dimension reduction: to reduce the number of dimensions while keeping as much information as possible, i.e., to **minimize** the information loss. Therefore, we project the data points onto the eigenvector(s) with the **largest** eigenvalue(s).*


!!! quote "2026 课上老师补充（9 Oct）"
    **Principal Component Analysis (PCA)。** 9 Oct 的第 1 页只用蓝笔写了一行 "Principal Component Analysis (PCA)"，其余空白。

    **解读**：老师给第 88–91 页"投影到大特征值方向、信息损失最小"的那种用法起了名字，就是**主成分分析 (PCA)**。KL 变换和 PCA 的计算完全一样（对协方差矩阵做特征分解、用特征向量当新坐标轴），区别只在最后保留哪些方向：

    | | 降维 / PCA（Case 1，第 88–91 页） | 子空间聚类 / KL 变换（Case 2，第 92–95 页） |
    |---|---|---|
    | 保留的特征向量 | 特征值**最大**的 $K$ 个 | 特征值**最小**的 $K$ 个 |
    | 目标 | 信息损失最小（minimize the information loss） | 点变得非常接近、形成簇（information loss is maximized） |

    **英文表述**：*Projecting the data onto the eigenvectors with the largest eigenvalues is Principal Component Analysis (PCA), used for dimension reduction because it minimizes the information loss. For subspace clustering, the KL-transform keeps the eigenvectors with the smallest eigenvalues, so that the transformed points are very close and form a cluster.*

### Slide 92 · Case 2：投影到 e2 { #s92 }

![L07 Slide 92](../assets/slides/L07/s092.jpg){ .slide loading=lazy }

过渡页：**Case 2 — Consider that the data points are projected on e2.** 接下来两页演示把所有点投影到 e2（小特征值方向）上会发生什么。

### Slide 93 · 投影到 e2 时，每个点的信息损失 { #s93 }

![L07 Slide 93](../assets/slides/L07/s093.jpg){ .slide loading=lazy }

**这一页在说什么**：**Suppose all data points are projected on vector e2.**

- 同一张图。左下角靠近原点的两个点各画了一根绿色箭头，这次箭头**平行于 e1**，指向左下方，落到经过原点的 e2 线上。
- 两个气泡同样写着 **This corresponds to the information loss** 和 **This corresponds to another information loss**。

**解释**：投影到 e2，就是只记每个点在 e2 方向的坐标，丢掉它在 e1 方向的坐标。每个点的损失 = 它沿 e1 方向到 e2 线的距离。图里画的是离原点最近的两个点，箭头还不算长；带子右上端的点离 e2 线很远，箭头会非常长。所以总损失很大。

### Slide 94 · 投影到 e2 之后：总信息损失最大，但点挤成一团 { #s94 }

![L07 Slide 94](../assets/slides/L07/s094.jpg){ .slide loading=lazy }

**这一页在说什么**：**After all data points are projected on vector e2.**

- 所有点都落到了 e2 线上，而且**挤在原点附近的一小段里**，几乎叠在一起。
- 气泡 1：**Thus, the total information loss is large.**（总信息损失很**大**。）
- 气泡 2：**It can be shown that the total information loss is maximized if we project to the eigenvector with a small eigenvalue. (The proof is not shown here.)** 投影到小特征值的特征向量上时，总信息损失**最大**。
- 黄色框：**Note that the data points are very close (which form a cluster).** 注意此时数据点非常靠近，形成了一个簇。

**这一页的关键**：从降维的角度看，信息损失最大是最坏的选择；从**找簇**的角度看，它恰恰是最好的选择。丢掉的是数据沿带子方向的大幅变化（各点"不一样"的部分），留下的是所有点"都差不多"的那个方向。在这一维上，点与点的距离都很小，簇就显现出来了。在第 90 页的补充表里，保留 $\boldsymbol{\phi}_2$ 时总损失 16（最大），而留下的 $y_2$ 方差只有 1（最小）。

### Slide 95 · 子空间聚类（KL 变换）的目标 { #s95 }

![L07 Slide 95](../assets/slides/L07/s095.jpg){ .slide loading=lazy }

**这一页在说什么**：**Objective of Subspace Clustering (KL-Transform)**

- The objective of Subspace clustering（子空间聚类的目标）：
    - To **reduce** the total number of dimensions：同样要**减少**维数；
    - At the same time, we want to find a cluster：同时要**找到一个簇**：
        - A cluster is a group of "close" data points：簇就是一组"靠得近"的数据点；
        - This means that, after the data points are transformed, the data points are very close：也就是说，变换之后这些点要非常接近；
        - In KL-transform, you can see that the information loss is **maximized**：在 KL 变换中，这相当于让信息损失**最大化**。
- In our example（在本例中）：
    - We reduce from two dimensions to one dimension：从二维降到一维；
    - The eigenvector with a small eigenvector corresponds to this dimension：保留的这一维是**小特征值**的特征向量（同样是笔误，应为 small **eigenvalue**）；
    - After we adopt this dimension, we can maximize the information loss：采用这一维，信息损失最大。

**降维 vs 子空间聚类：一张表总结第 83–95 页**

| | 降维 (Dimension Reduction, PCA) | 子空间聚类 (KL-Transform) |
|---|---|---|
| 共同点 | 减少维数 | 减少维数 |
| 另一个目标 | 尽量保留信息 | 找到簇（点要靠得近） |
| 信息损失 | **最小化** | **最大化** |
| 保留的特征向量 | **最大**特征值对应的 | **最小**特征值对应的 |
| 本课例子 | 投影到 e1 | 投影到 e2 |
| 投影后的点 | 沿新轴分得很开 | 挤在一起，形成簇 |
| KL 步骤 Step 6 | 保留前 $K$ 个分量 | 保留最后 $K$ 个分量 |

!!! tip "考点：两个“为什么”的标准答法"
    **Q1: Why do we need the KL-transform?**

    *A: A cluster may exist in a subspace that is not parallel to the original axes (e.g., the data points lie along a diagonal line). The dense unit-based and entropy-based methods only consider subspaces formed by the original dimensions, so they cannot find such a cluster. The KL-transform rotates the coordinate system to the eigenvectors of the covariance matrix, so that such a cluster can be found in the transformed space.*

    **Q2: Why do we choose the eigenvectors with the smallest eigenvalues?**

    *A: The eigenvalue of an eigenvector equals the variance of the data points along that eigenvector. If we project the data points onto the eigenvectors with the smallest eigenvalues, the transformed data points are very close to one another (i.e., the information loss is maximized), so they form a cluster in the transformed subspace. This is opposite to dimension reduction, which keeps the eigenvectors with the largest eigenvalues to minimize the information loss.*

!!! info "延伸：2026 HW2 Q2(c) 多个簇怎么办"
    课上的 KL 变换只能找到**一个**沿变换后子空间分布的簇。如果有 $n$ 个簇，各自沿不同方向分布，2026 HW2 Q2(c) 的官方思路是：先在全空间用现有聚类算法（如 DBSCAN）找出 $n$ 个簇；再对**每个簇单独**做一次 KL 变换，得到它自己的变换后子空间；把变换后的点收集为一个新簇输出。题目详解见作业部分。

!!! warning "易错点"
    - **最常见的错误：把子空间聚类和 PCA 搞混，保留最大特征值。** 记住：降维要"信息损失最小"，所以取**大**特征值；子空间聚类要"点挤在一起"，所以取**小**特征值。
    - 第 91、95 页的 "large/small eigenvector" 都是笔误，应为 eigen**value**。答题时写 "the eigenvector with the smallest eigenvalue"。
    - "信息损失最大化"不是目的，而是"让点靠近形成簇"的**等价说法**。答题时两句都写上更稳。

---


### ✍️ 练习 · 2026 HW2 Q2(c) · 把 KL 变换推广到多个簇（伪代码） { #HW26-2-Q2c }

<span class="src src-hw26">2026 HW2 Q2(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Slide 54](#s54)、[Slide 57](#s57)、[Slide 82](#s82)、[Slide 94](#s94)、[Slide 95](#s95)、[L05 DBSCAN](L05-other-clustering.md#sec-1-dbscan)

!!! question "题目（原文）"
    [Figure 1: original axes with the origin at the lower left. About 13 blue (filled) points lie in a narrow band running from near the origin up and to the right at about 45°. A red arrow e₁ starts at the origin and runs along this band; a red arrow e₂ starts at the origin, perpendicular to e₁, and points down-right. Two short green arrows show the points being projected onto the e₂ axis, where they all land close together.]

    [Figure 2: the same blue cluster with e₁, e₂ and the green arrows. In addition, about 15 white (hollow) points form a second, elongated cluster in the upper right, running from upper-left to lower-right, roughly perpendicular to the blue band. A red arrow e₄ starts at the upper-left end of the white band and points down-right along it; a red arrow e₃ starts at the same point, perpendicular to e₄, and points up-right. Green arrows show the white points being projected onto e₃.]

    (c) The KL-transform technique discussed in class only focuses on finding a single cluster along a "transformed" subspace. In many cases, there are multiple clusters along multiple "transformed" subspaces. In the example shown in Figure 1 containing a single cluster along a "transformed" subspace, the KL-transform technique discussed in class can find the cluster projected on the new axis e₂. However, in the example shown in Figure 2 containing two clusters (one cluster containing all blue points along the new axis e₂ and the other cluster containing all white points along the new axis e₃), the original KL-transform technique discussed in class cannot find these two clusters. Suppose that we know that there are n clusters (along the "transformed" subspaces). Please extend the KL-transform technique so that we can find multiple clusters along multiple "transformed" subspaces. Please write the pseudo-code and explain it.

??? success "分步解析与答案"
    **为什么原来的 KL 变换不行**：课上的 KL 变换对**全部**数据只算**一个**协方差矩阵、得到**一组**新坐标轴（第 57 页）。图 2 里蓝色簇沿 ↗ 方向排开，需要投影到 $e_2$；白色簇沿 ↘ 方向排开，需要投影到 $e_3$。两个簇需要的"最挤方向"不同，一组共同的坐标轴不可能同时把两个簇都压紧。

    !!! note "前置知识：DBSCAN 一句话回顾（L05）"
        DBSCAN 是基于密度的聚类：给定半径 Eps 和最少点数 MinPts，邻域里点足够多的点是核心点，彼此密度相连的点归为同一个簇，可以找出任意形状的簇（如图中细长的点带），并把稀疏的点当成噪声。详见 [L05 DBSCAN](L05-other-clustering.md#sec-1-dbscan)。

    **官方答案（伪代码）**

    ```text
    O ← {};
    According to the full space, we can make use of some existing clustering
        (e.g., DBSCAN) to find n clusters.
    For each cluster found,
        Let X be the set of data points in this cluster;
        Perform a KL-transform method over X;
        Obtain the "transformed" vectors in X;
        Insert these vectors into a new cluster C;
        Insert C into O;
    Return O.
    ```

    **逐行解释**

    1. `O ← {}`：$O$ 用来装最终的结果，每个元素是一个簇（已变换到它自己的子空间）。
    2. **先在全空间里分组**：用现成的聚类算法（如 DBSCAN）把数据分成 $n$ 个簇。图 2 中蓝点和白点在全空间里本来就是分开的两团，DBSCAN 这类能找细长簇的方法可以把它们分开。
    3. **对每个簇分别做 KL 变换**：$X$ 只包含这个簇自己的点。对 $X$ 跑完整的 6 步：均值 → 协方差矩阵 → 特征值与单位特征向量 → 降序排列 → $\Phi^T\mathbf{x}$ → 只保留最小 $K$ 个特征值对应的分量。因为协方差只用这个簇的点来算，得到的是**这个簇专属**的坐标轴：蓝色簇得到 $e_1,e_2$，保留 $e_2$；白色簇得到 $e_3,e_4$，保留 $e_3$。
    4. 把变换后的向量放进新簇 $C$，加入 $O$。
    5. 返回 $O$：$n$ 个簇，每个都沿着自己的"变换后子空间"挤成一团。

    **展开版（本站整理，思路同官方，可作考场参考）**

    ```text
    Algorithm Multi-KL(D, n, K)
    Input : data set D of L-dimensional points, number of clusters n,
            number of dimensions K of each projected subspace
    Output: O, a set of n clusters, each in its own transformed subspace
    1. O ← {}
    2. Apply an existing clustering algorithm (e.g., DBSCAN) on D in the full
       space to obtain n clusters G1, G2, ..., Gn
    3. for j = 1 to n do
    4.     X ← the set of data points in Gj
    5.     compute the mean vector and covariance matrix Σj of X only
    6.     find the unit eigenvectors of Σj and arrange them in descending
           order of eigenvalues to form Φj
    7.     for each x in X: y ← Φj^T x, keep only the K values of y
           corresponding to the smallest K eigenvalues
    8.     C ← the set of these transformed K-dimensional vectors
    9.     O ← O ∪ {C}
    10. return O
    ```

    **补充说明（本站补充）**：这个方法要求 $n$ 个簇在全空间里能被第 2 步分开。如果两个簇在全空间里交叉重叠，第 2 步就可能把它们混在一起。题目已知簇数 $n$，所以第 2 步也可以用 k-means（$k=n$）。考试按官方的"先全空间聚类，再对每个簇各做一次 KL 变换"作答即可。

    **最终答案**：先用现有聚类方法（如 DBSCAN）在全空间找出 n 个簇，再对每个簇分别执行 KL 变换，得到每个簇各自的变换后子空间；伪代码如上。

    **考场标准答法（English）**

    *Pseudo-code:*

    ```text
    O ← {};
    According to the full space, use an existing clustering method (e.g., DBSCAN)
        to find n clusters.
    For each cluster found,
        Let X be the set of data points in this cluster;
        Perform a KL-transform method over X;
        Obtain the "transformed" vectors in X;
        Insert these vectors into a new cluster C;
        Insert C into O;
    Return O.
    ```

    *Explanation: The original KL-transform computes one covariance matrix for all data points, so it finds only one set of transformed axes, which cannot fit clusters lying along different directions. We first use an existing clustering algorithm such as DBSCAN in the full space to separate the data into n clusters. Then, for each cluster, we perform the KL-transform using only the points in that cluster, so each cluster gets its own eigenvectors (e.g., e₂ for the blue cluster and e₃ for the white cluster), and we keep the values corresponding to the smallest eigenvalues, along which the points of this cluster are very close. The n transformed clusters are returned in O.*

    **历年同题**：历年作业 HW2 Q5(d) (B05)，题干、图和官方答案完全相同。

!!! warning "易错点"
    - 只对全部数据做一次 KL 变换、再多保留几维，**分不开**两个簇。关键是每个簇各算一个协方差矩阵、各做一次 KL 变换。
    - 题目要求 "write the pseudo-code **and explain it**"：光写伪代码不够，要说明为什么要先分组、每组的变换在做什么。
    - 对每个簇仍然保留**最小**特征值对应的分量（簇内点最挤的方向）。

## 本章知识点速查 { #summary }

### 一张表看全章 { #summary-overview }

| | 方法一：稠密单元 (Dense Unit-based) | 方法二：熵 (Entropy-based) | 方法三：KL 变换 (Transformation-based) |
|---|---|---|---|
| 课件页 | [11–21](#s11) | [22–52](#s22) | [53–95](#s53) |
| 子空间由什么构成 | 原始维度的子集 | 原始维度的子集 | **新**维度（原维度的线性组合） |
| "好"的标准 | 单元密度 $\ge T$ | 子空间的熵 $\le\omega$ | 保留**最小**特征值的方向 |
| 关键性质 | $k$ 维稠密 ⇒ 每个 $(k-1)$ 维投影也稠密 | $k$ 维 good ⇒ 每个 $(k-1)$ 维投影也 good | 特征值 = 沿该方向的方差 |
| 搜索方法 | Apriori，"项" = 某一维的某个**区间** | Apriori，"项" = 一个**维度** | 协方差矩阵特征分解 |
| 怎么得到簇 | Step 2：连通相邻稠密单元 | 在选出的子空间里跑 k-means 等 | 变换后的点在保留维度上靠得近，形成簇 |

### 公式表 { #summary-formulas }

| 名称 | 公式 | 页 |
|---|---|---|
| 熵 | $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$，单位 bit | [30](#s30) |
| 约定与性质 | $0\log 0=0$；$H(X)\ge 0$ | [29](#s29)、[31](#s31) |
| 联合熵 | $H(X_1,\dots,X_n)=-\sum_{x_1\in A_1}\cdots\sum_{x_n\in A_n}p(x_1,\dots,x_n)\log_2 p(x_1,\dots,x_n)$ | [32](#s32) |
| 子空间（网格）熵 | $H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$，$d(x)$ = 格子 $x$ 中点的比例 | [37](#s37) |
| good clustering | $H(X_1,\dots,X_k)\le\omega$ | [38](#s38) |
| 条件熵（定义） | $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)$ | [40](#s40) |
| 条件熵（等价式） | $H(Y\mid X)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)$ | [42](#s42) |
| 链式法则 | $H(X,Y)=H(X)+H(Y\mid X)$；$H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$ | [44–45](#s44) |
| 稠密单元 | density = 单元内点数 / 总点数 $\ge T$ | [11](#s11) |
| 均值 | $e_i=\frac{1}{N}\sum_n x_i^{(n)}$ | [57](#s57) |
| 协方差矩阵 | $\Sigma=\frac{1}{N}YY^{T}$（$Y$ 每列一个中心化后的点） | [63](#s63) |
| 特征方程 | $\det(\Sigma-\lambda I)=0$；$(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$；$\lVert\mathbf{v}\rVert=1$ | [67](#s67)、[69](#s69) |
| KL 变换 | $Y=\Phi^{T}X$，$\Phi$ 的列为按特征值降序排列的单位特征向量 | [74](#s74)、[76](#s76) |
| 特征值含义（补充） | $\operatorname{Var}(\boldsymbol{\phi}^{T}\mathbf{x})=\boldsymbol{\phi}^{T}\Sigma\boldsymbol{\phi}=\lambda$ | [86](#s86) |
| 总信息损失（补充） | 丢掉的方向的特征值之和 $\times N$ | [90](#s90) |

### 算法步骤清单 { #summary-algorithms }

**方法一：稠密单元法**（[第 13 页](#s13)）

1. Step 1：用 Apriori 找出所有含稠密单元的子空间。各维投影数点得 $L_1$ → join（不同维度的单元才能连接）+ prune（有 $(k-1)$ 维投影不稠密就删掉）→ counting（数点，density $\ge T$）→ 得到 $L_k$，直到 $L_k$ 为空。
2. Step 2：在每个子空间里，把**相邻**（共享一条边/面）的稠密单元连成簇；簇 = maximal set of connected dense units，写成区间条件（如 Age = 16–25 and Income = 20k–25k）。

**方法二：熵方法**（[第 46–52 页](#s46)）

1. 每维切成等长区间，算每个一维子空间的熵，$H\le\omega$ 的进入 $L_1$；
2. Candidate generation（join + prune）得 $C_k$；
3. Counting：对每个候选数每个格子的点、算联合熵，$H\le\omega$ 的进入 $L_k$；
4. 重复直到 $L_k$ 为空；输出 $L_1\cup L_2\cup\cdots$；
5. 在每个选出的子空间里用 k-means 等方法找真正的簇。

**方法三：KL 变换**（[第 57 页](#s57)）

1. 求每维均值，每个点减去均值向量；
2. $\Sigma=\frac{1}{N}YY^{T}$；
3. 解 $\det(\Sigma-\lambda I)=0$ 得特征值，对每个特征值解 $(\Sigma-\lambda I)\mathbf{v}=\mathbf{0}$ 并单位化；
4. 按特征值**降序**把特征向量排成 $\Phi$ 的**列**；
5. $Y=\Phi^{T}X$（对原始向量 $X$）；
6. 只保留**最小** $K$ 个特征值对应的 $K$ 个分量（排序后的最后 $K$ 个）。

### 课件例子的关键数字 { #summary-numbers }

| 例子 | 结果 | 页 |
|---|---|---|
| 稠密单元（$T=20\%$，10 个点） | Age：A3、A4 稠密；Income：I1、I2、I3 稠密 | [17](#s17) |
| 稠密单元的簇 | Cluster 1：(A3 or A4) and I3；Cluster 2：A4 and I1 | [21](#s21) |
| 赛马变长编码 | 平均描述长度 = 熵 = 2 bits（定长编码要 3 bits） | [25–26](#s25) |
| 八匹马均匀分布 | 3 bits | [28](#s28) |
| (1, 0, …, 0) | 0 bits | [29](#s29) |
| 联合熵表 (1/4, 1/2, 0, 1/4) | 1.5 bits | [33](#s33) |
| 条件熵表 | $H(Y\mid X)=0.25$ bit（两种算法结果相同） | [41](#s41)、[43](#s43) |
| 熵方法示例（$\omega=0.2$） | $H(\text{Age})=0.12$，$H(\text{Income})=0.08$，都 good | [49](#s49) |
| KL 算例：均值 | (1, 1) | [59](#s59) |
| KL 算例：协方差矩阵 | $\begin{bmatrix}5/2&3/2\\3/2&5/2\end{bmatrix}$ | [63](#s63) |
| KL 算例：特征值/特征向量 | $\lambda=4$：$(\sqrt{1/2},\sqrt{1/2})$；$\lambda=1$：$(\sqrt{1/2},-\sqrt{1/2})$ | [67–73](#s67) |
| KL 算例：Step 5 | (4.24, 0)、(1.41, −1.41)、(−1.41, 0)、(1.41, 1.41) | [81](#s81) |
| KL 算例：Step 6 | (0)、(−1.41)、(0)、(1.41) | [82](#s82) |

### 关键英文定义（考场直接写） { #summary-definitions }

- **Subspace clustering**: to find all clusters in the subspaces (i.e., some of the dimensions) of the data.
- **Curse of dimensionality**: when the number of dimensions increases, the distance between any two points is nearly the same.
- **Dense unit**: a unit is dense if the fraction of data points contained in it is at least a threshold $T$.
- **Cluster (dense unit-based)**: a maximal set of connected dense units in $k$ dimensions.
- **Property (dense unit)**: if a set $S$ of points is a cluster in a $k$-dimensional space, then $S$ is also part of a cluster in any $(k-1)$-dimensional projection of the space.
- **Entropy**: $H(X)=-\sum_{x\in A}p(x)\log p(x)$; it measures the amount of information (uncertainty). The smaller the entropy, the more informative (more concentrated) the data are.
- **Good clustering**: given $\omega$, $k$ dimensions have good clustering if $H(X_1,\dots,X_k)\le\omega$.
- **Lemma**: if a $k$-dimensional subspace has good clustering, then each of its $(k-1)$-dimensional projections also has good clustering. (Proof: conditional entropy $\ge 0$ + chain rule.)
- **KL-transform**: transforms the data points from the original dimensions into other dimensions (the eigenvectors of the covariance matrix), and keeps the $K$ values corresponding to the smallest $K$ eigenvalues.

### 常见陷阱 { #summary-traps }

1. **比较方向**：稠密单元是 density $\ge T$；熵方法是 $H\le\omega$。一个越大越好，一个越小越好。
2. **Apriori 的"项"**：稠密单元法是"某维的某个区间"（同一维的两个区间不能连接）；熵方法是"整个维度"。
3. **引理方向**：高维 good ⇒ 低维 good；反过来不成立。两个一维都 good，二维仍要真的算熵。
4. **证明两步**：条件熵非负（解释 $\le$）+ 链式法则（解释 $=$），缺一不可。
5. **熵的计算**：$\log$ 以 2 为底；$0\log 0=0$；$d(x)$ 用小数不用百分数；区间边界（11 属于 [11, 20]）。
6. **稠密单元的簇**：同一列的两个稠密单元中间隔着不稠密的单元，就**不连通**，是两个簇。
7. **熵方法本身不直接给出簇**，要再跑 k-means 等。
8. **KL 协方差**：除以 $N$（不是 $N-1$）；用中心化后的差向量；$Y$ 每列一个点，所以是 $YY^{T}$。
9. **KL 特征向量**：一定要单位化；按特征值**降序**放进 $\Phi$ 的**列**；$Y=\Phi^{T}X$ 要**转置**（本例 $\Phi$ 对称只是巧合）；作用在**原始** $X$ 上。
10. **KL 第 6 步保留最小特征值**的分量，与 PCA 相反；课件 "large/small eigenvector" 是笔误，应为 eigenvalue；"smallest k" 中的 k 即 $K$。
11. **K-L transform 的 K、L** 是人名首字母，不是维数 $K$、$L$。

### 与其他章节的联系 { #summary-connections }

- **L02 关联规则**（[L02](L02-association-rules.md)）：方法一、二都直接套用 Apriori 的向下封闭性质与 join / prune / counting 流程。
- **L04 / L05 聚类**（[L04](L04-clustering.md)、[L05](L05-other-clustering.md)）：传统聚类只在全空间里找簇；熵方法选出子空间后用 k-means 找簇（[第 52 页](#s52)）；2026 HW2 Q2(c) 用 DBSCAN 先找簇，再对每个簇做 KL 变换。稠密单元法"格子 + 密度阈值"的思路与基于密度、基于网格的聚类一脉相承。
- **L08 分类**（[L08](L08-classification.md)）：决策树 ID3 的信息增益用的是同一个熵公式 $-\sum p\log_2 p$，条件熵的"按 $x$ 加权平均"也和 Info(A, T) 的写法一致。
- **降维 / PCA（补充）**：KL 变换与 PCA 数学相同，只是本课为了找簇保留最小特征值。
- **补充（课件未提名字）**：方法一对应文献中的 CLIQUE 算法，方法二对应 ENCLUS 算法。课件没有提这两个名字，了解即可。
