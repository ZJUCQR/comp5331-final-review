# L04 · 聚类 (Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q4(a)](../papers/final-2019.md#q4a) · [2020 Q3 Version A](../papers/final-2020.md#q3-va) · [2020 Q3 Version B](../papers/final-2020.md#q3-vb) · [2020 Q5(a)](../papers/final-2020.md#q5a)

## 本章导学 { #intro }

**这一章解决什么问题？** 聚类 (clustering)：把**没有标签**的数据按相似度自动分组（簇，cluster），簇内相似、簇间不相似；属于无监督学习 (unsupervised learning)，区别于有监督的分类 (classification，L08)。

**核心内容**：k-means 家族（original / sequential / forgetful sequential）；凝聚式层次聚类（single / complete / group average / centroid / median linkage）+ 树状图 (dendrogram)；分裂式层次聚类（polythetic 距离法 / monothetic 卡方法）。

**考法**：k-means 迭代、各种 linkage 的凝聚式聚类与树状图、polythetic / monothetic 分裂都以**计算大题**出现（2019 Final Q4(a) 树状图能否唯一画出；2020 Final Q3 median linkage + 树状图，Q5(a) 读树状图切成 2 簇）；k-means 优缺点、sequential 与 original 的区别常以简答出现。

## 聚类问题与动机 { #sec-1-clustering-motivation }

### 什么是聚类 (Clustering) { #s2 }

![L04 Slide 2](../assets/slides/L04/s002.jpg){ .slide loading=lazy }

学生成绩表：每个学生有 Computer、History 两门分数，画成二维平面上的点，如 Raymond (100, 40)、Louis (90, 45) 属于 Cluster 1（Computer 高、History 低），Wyman (20, 95) 属于 Cluster 2。**Problem: to find all clusters.**

!!! note "前置知识：数据点 = 向量，欧氏距离"
    - $p$ 个数值属性的记录 = $p$ 维**特征向量** (feature vector) $\mathbf{x}=(x_1,x_2,\dots,x_p)$；相似度常用**欧氏距离** (Euclidean distance)，越小越相似：

    $$
    d(\mathbf{x},\mathbf{y})=\sqrt{\sum_{j=1}^{p}(x_j-y_j)^2}
    $$

聚类目标：**簇内相似度高、簇间相似度低**；“Cluster 1 = 计算机好历史差”这类含义是聚类后人去解读的，不是事先给定的标签（无监督）。

!!! tip "考点"
    - 简答 “What is clustering?” 标准答法：*Clustering is to group a set of data objects into clusters such that objects in the same cluster are similar to one another (high intra-cluster similarity) and objects in different clusters are dissimilar (low inter-cluster similarity). It is unsupervised: no class labels are given.*
    - 和分类对比：*Classification is supervised (training data have class labels); clustering is unsupervised.*

!!! warning "易错点"
    距离要在**同一量纲**下才有意义：若一个属性是“身高（米）”、另一个是“收入（元）”，收入会完全主导欧氏距离，通常先做标准化。

!!! quote "2026 课上老师补充（16 Sept）"
    Human $(\text{N},2,0)$、Dog $(\text{Y},4,1)$、Cat $(\text{Y},4,1)$、King Kong $(\text{N},2,0)$（特征：Pet, No. of legs, No. of tails）→ 簇 {Human, King Kong}、{Dog, Cat}：*Objects whose feature values are similar are grouped into the same cluster.* Pet 是**类别型**特征，不能求平均，k-means 要求数值特征（类别型数据见 [历年作业 HW1 Q8](#PHW1-Q8)）。

### 为什么要聚类：实用目的 (Clustering for Utility) { #s3 }

![L04 Slide 3](../assets/slides/L04/s003.jpg){ .slide loading=lazy }

**Clustering for Utility**：把聚类当成处理数据的**工具**。

- **Summarization（概括）**：用少数几个簇的代表（均值 + 人数）描述整体数据。
- **Compression（压缩）**：每个点只存“它属于第几个簇”，另存一份各簇中心的表（码本，codebook）；有损（点被簇中心近似），L18 乘积量化 (PQ) 就是这个思路。

### 为什么要聚类：理解数据 (Clustering for Understanding) { #s4 }

![L04 Slide 4](../assets/slides/L04/s004.jpg){ .slide loading=lazy }

**Clustering for Understanding**：簇本身就是要发现的**知识**。应用：Biology (group different species)、Psychology and Medicine (group medicine)、Business (group different customers for marketing，客户分群)、Network (group different types of traffic patterns)、Software (group different programs for data analysis)。

!!! tip "考点"
    可能考简答 “Give some applications of clustering”。挑 2–3 个领域，各写一句英文即可，如 *In business, clustering groups customers with similar purchasing behaviour for targeted marketing.*

## K-means 聚类 { #sec-1-k-means }

### K-means 的基本设定 (K-mean Clustering) { #s6 }

![L04 Slide 6](../assets/slides/L04/s006.jpg){ .slide loading=lazy }

1. 有 $n$ 个样本特征向量 $\mathbf{x}_1,\mathbf{x}_2,\dots,\mathbf{x}_n$，并且**已知**它们落在 $k$ 个紧凑的簇 (compact clusters) 里，$k<n$。
2. 记 $\mathbf{m}_i$ 为第 $i$ 个簇中所有向量的**均值** (mean)。
3. 判定规则：如果 $\mathbf{x}$ 到 $\mathbf{m}_i$ 的距离是它到 $k$ 个均值的距离中最小的，就说 $\mathbf{x}$ 属于簇 $i$（“最近均值”规则）。

!!! note "前置知识：均值向量（质心）"
    均值 = **逐个坐标分别求平均**。簇 $C_i$ 的均值（质心 centroid、簇中心 cluster center）：

    $$
    \mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}
    $$

    例：$(100,40)$ 与 $(90,45)$ 的均值是 $\left(\frac{100+90}{2},\frac{40+45}{2}\right)=(95,42.5)$。

用公式写判定规则：

$$
\mathbf{x}\in C_i\iff d(\mathbf{x},\mathbf{m}_i)=\min_{1\le j\le k}d(\mathbf{x},\mathbf{m}_j)
$$

“鸡生蛋”问题：**知道簇才能算均值，知道均值才能分簇** → 先猜均值，再在“分簇”和“算均值”之间迭代。

- “$k$ 已知”是 k-means 最大的前提（也是缺点之一）。
- “compact”：k-means 适合大致球形、大小相近的簇；细长、弯曲的簇效果差（要用 L05 DBSCAN 等基于密度的方法）。

!!! tip "考点"
    英文表述：*Given $n$ data points and the number of clusters $k$, k-means represents each cluster by its mean, and assigns each point to the cluster whose mean is nearest to it.*

### K-means 算法流程 (Procedure for finding k-means) { #s7 }

![L04 Slide 7](../assets/slides/L04/s007.jpg){ .slide loading=lazy }

```text
Make initial guesses for the means m1, m2, ..., mk
Until there is no change in any mean:
    Assign each data point to the cluster whose mean is the nearest     # 分配步
    Calculate the mean of each cluster                                  # 更新步
    For i from 1 to k:
        Replace mi with the mean of all examples for cluster i
```

1. **初始化**：猜 $k$ 个初始均值 $\mathbf{m}_1,\dots,\mathbf{m}_k$。
2. **分配步 (assignment)**：对每个点，算它到 $k$ 个均值的距离，归入最近的那个簇。
3. **更新步 (update)**：对每个簇，用簇内所有点的均值替换原来的 $\mathbf{m}_i$。
4. **停止条件**：重复 2–3，直到某一轮所有均值都不再变化（等价于：分配结果不再变化）。

!!! example "手算演示（一维小例子）"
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
    - 分配步必须用**本轮开始时**的旧均值给**所有**点分配完，再统一更新均值；分一个点就改一次均值是 sequential k-means。
    - 均值保留分数或足够的小数位，过早四舍五入可能把边界点分错。
    - 平局（到两个均值距离相等）：考试没说明规则时写出自己的约定（例如分给编号小的簇）。

### K-means 图解：k=2 的完整迭代 { #s8 }

![L04 Slide 8](../assets/slides/L04/s008.jpg){ .slide loading=lazy }

10 个二维点、$k=2$ 的演示：$(3,8),(4,7),(3,6),(4,5),(3,4),(5,1),(5,5),(7,4),(8,5),(7,3)$（左上图有一点画在 $(7,5)$，后四幅图均为 $(7,4)$，按 $(7,4)$ 计算）；初始均值约 $(1,3.2)$、$(8.9,4.2)$。过程：分配 → 更新均值 → 重新分配（$(5,5)$、$(5,1)$ 换簇）→ 更新 → … 直到均值不变。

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

    得 $C_1=\{(3,8),(4,7),(3,6),(4,5),(3,4),(5,1)\}$，$C_2=\{(5,5),(7,4),(8,5),(7,3)\}$。

    **第 1 轮更新**：

    $$
    \mathbf{m}_1=\left(\frac{3+4+3+4+3+5}{6},\frac{8+7+6+5+4+1}{6}\right)=\left(\frac{22}{6},\frac{31}{6}\right)\approx(3.67,5.17)
    $$

    $$
    \mathbf{m}_2=\left(\frac{5+7+8+7}{4},\frac{5+4+5+3}{4}\right)=\left(\frac{27}{4},\frac{17}{4}\right)=(6.75,4.25)
    $$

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

    **第 2 轮更新**：$C_1=\{(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)\}$，$C_2=\{(5,1),(7,4),(8,5),(7,3)\}$。

    $$
    \mathbf{m}_1=\left(\frac{22}{6},\frac{8+7+6+5+4+5}{6}\right)=\left(\frac{11}{3},\frac{35}{6}\right)\approx(3.67,5.83),\qquad \mathbf{m}_2=\left(\frac{27}{4},\frac{1+4+5+3}{4}\right)=(6.75,3.25)
    $$

    **第 3 轮分配**（均值 $(3.67,5.83)$、$(6.75,3.25)$）：各点到两均值的距离分别为 (3,8) 2.27/6.05、(4,7) 1.21/4.65、(3,6) 0.69/4.65、(4,5) 0.90/3.26、(3,4) 1.95/3.82、(5,5) 1.57/2.47 → 都归 C1；(5,1) 5.01/2.85、(7,4) 3.80/0.79、(8,5) 4.41/2.15、(7,3) 4.37/0.35 → 都归 C2。**分配不变，均值不变，算法停止。**

    **最终结果**：

    - Cluster 1：$(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)$，mean $=(3.67,5.83)$
    - Cluster 2：$(5,1),(7,4),(8,5),(7,3)$，mean $=(6.75,3.25)$

!!! info "直观理解：k-means 为什么一定会停"
    定义误差平方和 (sum of squared errors, SSE)：每个点到所在簇均值的平方距离之和。

    $$
    \text{SSE}=\sum_{i=1}^{k}\sum_{\mathbf{x}\in C_i}\lVert\mathbf{x}-\mathbf{m}_i\rVert^2
    $$

    - 分配步：每个点改去更近的均值，SSE 不会增加；
    - 更新步：对固定的一组点，使平方距离和最小的点恰好就是均值，SSE 也不会增加。

    本例中第 1 轮划分的 SSE $=\frac{125}{3}\approx 41.67$，第 2 轮划分降到 $\frac{83}{3}\approx 27.67$。划分的可能性有限，SSE 又只降不升，所以必然在有限步内停下，但停下的地方**不一定是全局最优**。

### K-means 的初始化 (Initialization of k-means) { #s9 }

![L04 Slide 9](../assets/slides/L04/s009.jpg){ .slide loading=lazy }

1. 初始均值的流行选法：**从样本中随机挑 $k$ 个**。
2. 结果**依赖初始值**，而且经常得到**次优划分** (suboptimal partitions)。标准对策是**多试几组不同的起点** (try a number of different starting points)。

k-means 每步只做局部改进（SSE 不增），可能停在**局部最优**（存在 SSE 更小的划分）而非全局最优。

!!! example "例子：同一组数据，初始值不同，结果天差地别"
    4 个点 $(0,0),(0,1),(4,0),(4,1)$，$k=2$。

    - **好的初值**：随机挑到 $(0,0)$ 和 $(4,0)$。分配得 $\{(0,0),(0,1)\}$、$\{(4,0),(4,1)\}$，均值 $(0,0.5)$、$(4,0.5)$，再分配不变。SSE $=4\times 0.5^2=1$。
    - **坏的初值**：随机挑到 $(0,0)$ 和 $(0,1)$。
        - $(4,0)$：到 $(0,0)$ 距离 4，到 $(0,1)$ 距离 $\sqrt{17}\approx 4.12$，归簇 1；
        - $(4,1)$：到 $(0,0)$ 距离 $\sqrt{17}$，到 $(0,1)$ 距离 4，归簇 2；
        - 得 $\{(0,0),(4,0)\}$、$\{(0,1),(4,1)\}$，均值 $(2,0)$、$(2,1)$；
        - 再分配：$(0,0)$ 到 $(2,0)$ 距离 2，到 $(2,1)$ 距离 $\sqrt{5}\approx 2.24$，不变；其余点同理，**算法停止**。SSE $=4\times 2^2=16$。

    同一份数据，一个 SSE 为 1（左右两列，显然正确），一个 SSE 为 16（上下两行），后者就是 suboptimal partition。

!!! tip "考点"
    - 简答：*k-means is sensitive to the initial guess of the means; it may converge to a suboptimal (local optimum) partition. Solution: run k-means several times with different sets of initial means and keep the best result (e.g., the one with the smallest sum of squared errors).*

### K-means 的缺点 (Disadvantages of k-means) { #s10 }

![L04 Slide 10](../assets/slides/L04/s010.jpg){ .slide loading=lazy }

1. **坏的初值会导致空簇**：初始均值 $\mathbf{m}_i$ 猜得很差时，可能**没有任何点**被分配给簇 $i$，无法求均值（除以 0），实际得到少于 $k$ 个簇。
2. **$k$ 值不友好 (not user-friendly)**：用户必须事先给出簇数 $k$，可是在聚类之前我们往往根本不知道数据里有几个簇。

!!! example "例子：空簇是怎么出现的"
    一维数据 $1,2,3,4$，$k=2$，初值猜成 $m_1=2.5$、$m_2=100$。每个点到 $m_1$ 都比到 $m_2$ 近，于是 $C_2=\varnothing$，$m_2=\frac{1}{0}\sum\cdots$ 无定义。（从样本中挑互不相同的初始均值，第一轮不会空簇，但后续迭代仍可能出现。）

层次聚类**不需要事先指定 $k$**：建好整棵树状图后在相应高度“切一刀”即可，弥补缺点 2。

!!! tip "考点（2026 HW1 Q3(b) 官方答案的写法）"
    *Advantages:* (1) It is easy to implement. (2) It is easy to understand.

    *Disadvantages:* (1) It is difficult to determine the value of $k$ because we do not know how many clusters there are. (2) k-means is sensitive to the initial guess of the means.

    *Suggestions:* (i) Try different values of $k$ and adopt the most suitable value of $k$. (ii) Try different possible sets of initial guesses.

!!! warning "易错点"
    $k$ 越大，点到最近中心的总距离越小，$k=n$ 时为 0，所以“误差最小”不能单独作为选 $k$ 的标准（见 [2026 HW1 Q5(a)](#HW26-1-Q5a)）。

!!! quote "2026 课上老师补充（16 Sept）"
    **goodness of clustering** = avg. dist. bet. a point and its nearest mean（越小越好）。同一份数据（左右两团）三组初始均值：e.g. 1 得左团/右团，goodness **7.2**（正确）；e.g. 2 得上半/下半两个横条，**19.9**（收敛但次优，suboptimal partition）；e.g. 3 一个均值远离数据、**一个点都没有**（空簇），**20.1**。所以要多试几组初始均值，选 goodness 最小的那次。

### ✍️ 练习 · 2026 HW1 Q3 · k-means 手算（不同 k 与初始均值）与优缺点 { #HW26-1-Q3 }

<span class="src src-hw26">2026 HW1 Q3</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[K-means 算法流程 (Procedure for finding k-means)](#s7)、[K-means 的初始化 (Initialization of k-means)](#s9)、[K-means 的缺点 (Disadvantages of k-means)](#s10)

其 (c) 小问见 [历年作业 HW1 Q6(c)](#PHW1-Q6)。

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
    **思路**：① 用当前均值把**所有** 8 个点分到最近的均值；② 重算每个簇的均值；③ 均值不变就停止。只比较**平方距离** $(\Delta x)^2+(\Delta y)^2$。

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

    $x_8=(10,30)$ 离其他点很远，独占一个均值，其余 7 个点挤在另一个簇。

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

    (i) 与 (ii) 同为 $k=2$，初始均值不同，结果完全不同：结果依赖初始值（(b) 缺点 2 的例子）。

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

    **考场标准答法（English）**

    *(a) For each case, I list each final cluster with its mean and members (table above). In each iteration, every point is assigned to its nearest mean and then every mean is recomputed; the algorithm stops when no mean changes. In (ii), $x_7$ is first assigned to the cluster with mean (15, 10) but moves to the other cluster in the second iteration.*

    *(b) Advantages: easy to implement and easy to understand. Disadvantages: (1) it is difficult to determine k since we do not know the number of clusters in advance — try different values of k and adopt the most suitable one; (2) it is sensitive to the initial guess of the means — try different sets of initial means and keep the best result.*

!!! warning "易错点"
    - **(ii) 的陷阱**：第 1 轮 $x_7=(10,1)$ 离 $(15,10)$ 更近（106 < 130），先进 C2，第 2 轮才换到 C1。一定要算到“分配不再变化”为止。
    - **(iii) 的 $x_3$**：到 $m_1$、$m_3$ 的平方距离 146 vs 148，只差 2。
    - 用分数（如 $\frac{7}{3},\frac{31}{3}$）计算最稳，最后再化成小数。
    - **(b) 必须写出官方的两点**（k 难确定、对初始均值敏感）及各自改进；其他缺点（对离群点敏感、只适合球形簇、只能处理数值属性）可补充但不能替代。

### ✍️ 练习 · 2026 HW1 Q5(a) · 怎样确定 k：误差收敛法为何不行，改用轮廓系数 { #HW26-1-Q5a }

<span class="src src-hw26">2026 HW1 Q5(a)</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 算法流程 (Procedure for finding k-means)](#s7)、[K-means 的缺点 (Disadvantages of k-means)](#s10)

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
        - $a$ = **簇内平均距离** (mean intra-cluster distance)：$p$ 到**同簇其他点**的平均距离（小 → 簇紧凑）。
        - $b$ = **最近邻簇平均距离** (mean nearest-cluster distance)：$p$ 到每个别的簇所有点的平均距离，取**最小**者（该簇为 $p$ 的 “nearest cluster”）（大 → 与别的簇分得开）。

        $$
        S(p)=\frac{b-a}{\max(a,b)}
        $$

        - $S(p)\in[-1,1]$：$a\ll b$ 时 $\approx 1$（分得好）；$a\approx b$ 时 $\approx 0$（边界）；$a>b$ 时 $<0$（可能分错）。
        - 约定：如果 $p$ 所在的簇只有它一个点，$S(p)=0$。
        - $d_k$ = 用 $k$ 个簇聚类后，所有点的 $S(p)$ 的平均值。$d_k$ 越大，聚类越好。

    **第 1 部分：No（官方）**

    *No. This is because this algorithm terminates when k is equal to the total number of data points. In this case, $e_k$ is equal to 0. Even if k is larger, $e_k$ is also equal to 0 and thus $e_k$ converges. The value k is not what we desire because we want to group "similar" points.*

    **讲解**：中心越多，每个点离最近中心只会越近，$e_k$ 随 $k$ 增大而减小；$k=n$ 时 $e_n=0$ 且之后一直是 0，“收敛”条件才一定满足 → $k$ 被推到 $n$，每个点自成一簇。

    **第 2 部分：改进算法（官方）**

    *We define S(p) for a data point p as $S(p)=(b-a)/\max(a,b)$, where a is the mean intra-cluster distance (from p to other points in the same cluster) and b is the mean nearest-cluster distance (from p to all the points in the "nearest cluster" that p is not part of), which can also be thought as a type of inter-cluster distance. S(p)=0 if p is the only one point in the its cluster. The "nearest cluster" of p is set to the one with the smallest mean distance from p to all the points in it. It is also called Silhouette Coefficient. Let $d_k$ be the average Silhouette Coefficient over all data points.*

    *Alg:*

    - *a. First, compute $d_k$.*
    - *b. We change Step 4 from $e_k$ to $d_k$.*
    - *c. We change Step 5 to the following: We repeat Step 3 to Step 4 for different possible values of k and obtain the corresponding values of $d_k$.*
    - *d. We find the k s.t. $d_k$ is maximized.*

    即：对一系列候选 $k$ 各跑一次 k-means，取平均轮廓系数 $d_k$ **最大**的 $k$。

    **第 3 部分：为什么更好（官方理由）**

    1. **$k$ 比真实簇数大**：真实簇被多个均值瓜分，近邻点被分到不同组，“最近的别的簇”离得很近 → $b$ 小 → $d_k$ 小。
    2. **$k$ 比真实簇数小**：多个真实簇共用一个均值。
        - **Case 1**（3 个真实簇，$k=2$，中间的 Cluster 2 被劈成两半）：*when k=2, cluster 2 is split into group 1 and group 2. It is easy to see that $d_k$ is small since the inter-cluster distance b is small and the intra-cluster distance a is large.*
        - **Case 2**（4 个真实簇，$k=2$ 时每组含两个相距较远的簇，$a$ 大；$k=4$ 时 $a$ 变小，$d_4>d_2$）：*Obviously, $d_k$ in this case is larger because its intra-cluster a is smaller.*

    官方结论：*In conclusion, if we find k s.t. $d_k$ is maximized, we can find a good value for the number of clusters.*

    单点簇 $S(p)=0$，所以 $k=n$ 时 $d_n=0$，堵住了原方法“推到 $k=n$”的漏洞。

    !!! example "小例子：一维 4 个点 0, 1, 10, 11"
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
    - 必须解释轮廓系数为什么更好：$k$ 太大 → $b$ 小；$k$ 太小 → $a$ 大；两种情况 $d_k$ 都小。只举数值例子不完整。
    - $b$ 是到“**最近的**别的簇”的平均距离，不是到所有别的点的平均距离。
    - 单点簇的 $S(p)$ 定义为 0，别忘了写。

### ✍️ 练习 · 历年作业 HW1 Q8 · 只有类别属性时怎样用 k-medoids { #PHW1-Q8 }

<span class="src src-hwpast">历年作业 HW1 Q8</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[K-means 算法流程 (Procedure for finding k-means)](#s7)

!!! question "题目（原文）"
    (a) In class, we learnt k-means where the center of each cluster is the "average" or "mean" of all data points assigned to this cluster. k-medoids is exactly the same as k-means except that the center of each cluster is defined to be one of the data points assigned to this cluster which has the minimum average distance between this point and another point assigned to this cluster.

    One disadvantage of method k-medoids is that all data points given are based on numeric attributes only.

    The major principle of k-medoids is to find the closest center for each data point and update the center of each cluster with all points assigned to this cluster iteratively.

    Consider that the data points have only categorical attributes. We would like to adopt the major principle of k-medoids for clustering on these data points. Please write down how you adapt this k-medoids method for this purpose.

??? success "分步解析与答案"
    !!! note "前置知识：k-medoids 与类别属性"
        - **k-medoids**：同 k-means 的“分配—更新”，但簇中心必须是**簇里的真实数据点**（medoid），更新时取“到簇内其他点平均距离最小”的点。
        - **类别属性** (categorical attribute)：取值是类别（如城市 = Hong Kong / Macau / New York），不能求平均。

    **思路**：k-medoids 两步都**只需要两点之间的距离**，不需要求平均 → 给类别属性定义距离即可。

    **官方答案**

    *We could define a distance function $dist_i(.,.)$ between any 2 possible values for each categorical attribute i where the distance value is smaller whenever these 2 values are similar. For example, the distance between "Hong Kong" and "Macau" is smaller than the distance between "Hong Kong" and "New York".*

    *The distance between a point $(a_1,a_2,\dots,a_d)$ and another point $(b_1,b_2,\dots,b_d)$ is defined to be*

    $$
    \sum_{i=1}^{d}dist_i(a_i,b_i)^2 .
    $$

    *Then, we could adopt the major principle of k-medoids.*

    总距离与欧氏距离平方 $\sum_i(a_i-b_i)^2$ 同形，只是把 “$a_i-b_i$” 换成 $dist_i(a_i,b_i)$；之后照常运行 k-medoids，直到 medoid 不再变化。

    !!! example "最简单的 $dist_i$ 与一个小算例"
        **simple matching**：$dist_i(a_i,b_i)=0$ 若 $a_i=b_i$，否则为 1（总距离 = 不同属性的个数）。

        某簇有 3 个点（属性：城市, 颜色）：$p_1=(\text{HK},\text{red})$，$p_2=(\text{HK},\text{blue})$，$p_3=(\text{Macau},\text{red})$。

        - $d(p_1,p_2)=0+1=1$，$d(p_1,p_3)=1+0=1$，$d(p_2,p_3)=1+1=2$。
        - 到簇内其他点的平均距离：$p_1$ 为 $\frac{1+1}{2}=1$，$p_2$ 为 $\frac{1+2}{2}=1.5$，$p_3$ 为 $\frac{1+2}{2}=1.5$。
        - 所以这个簇的 medoid 是 $p_1$。

    **考场标准答法（English）**

    *For each categorical attribute i, define a distance function $dist_i(\cdot,\cdot)$ between any two possible values, which is smaller when the two values are more similar (e.g., dist("Hong Kong", "Macau") < dist("Hong Kong", "New York")). Define the distance between two points $(a_1,\dots,a_d)$ and $(b_1,\dots,b_d)$ as $\sum_{i=1}^{d}dist_i(a_i,b_i)^2$. Since a medoid is an actual data point, k-medoids only needs pairwise distances and never computes a mean, so we can then apply the major principle of k-medoids directly: assign each point to its closest medoid, and update the medoid of each cluster to the point with the minimum average distance to the other points in the cluster, iteratively.*

## 顺序 K-means { #sec-1-sequential-k-means }

### 为什么需要顺序 K-means (Sequential k-Means Clustering) { #s12 }

![L04 Slide 12](../assets/slides/L04/s012.jpg){ .slide loading=lazy }

1. 修改 k-means 的另一种方式：**每次只用一个样本更新均值** (update the means one example at a time)，而不是像原始版那样所有样本分配完后一起更新 (all at once)。
2. 这在样本**随时间陆续到达**、而我们想在**看到全部样本之前**就开始聚类的场景下特别有吸引力。

原始 k-means 是**批处理** (batch)，每轮都要扫描全部数据；对**数据流** (data stream) 顺序版每来一个点处理一个，只需保存 $k$ 个均值和 $k$ 个计数（内存与数据量无关，见 L13）。

### 顺序 K-means 算法 (Sequential k-Means Clustering) { #s13 }

![L04 Slide 13](../assets/slides/L04/s013.jpg){ .slide loading=lazy }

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

    只需保存“当前平均 + 个数”。课件更新式 $\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ 就是这个公式（$n_i$ 是**已经加 1 之后**的计数）：均值朝新样本挪动偏差的 $\frac{1}{n_i}$，簇里点越多，单个新点影响越小。

!!! example "手算演示（一维）"
    $k=2$，初值 $m_1=1$，$m_2=9$，$n_1=n_2=0$。样本依次到达：$2,10,4,6,8$。

    | 到达 $x$ | 到 $m_1$ / 到 $m_2$ | 选中 | 计数 | 更新 |
    |---|---|---|---|---|
    | 2 | 1 / 7 | $m_1$ | $n_1=1$ | $m_1=1+\frac{1}{1}(2-1)=2$ |
    | 10 | 8 / 1 | $m_2$ | $n_2=1$ | $m_2=9+\frac{1}{1}(10-9)=10$ |
    | 4 | 2 / 6 | $m_1$ | $n_1=2$ | $m_1=2+\frac{1}{2}(4-2)=3$ |
    | 6 | 3 / 4 | $m_1$ | $n_1=3$ | $m_1=3+\frac{1}{3}(6-3)=4$ |
    | 8 | 4 / 2 | $m_2$ | $n_2=2$ | $m_2=10+\frac{1}{2}(8-10)=9$ |

    核对：$m_1=4$ 正是 $\{2,4,6\}$ 的平均，$m_2=9$ 正是 $\{10,8\}$ 的平均。

    计数从 0 开始，**第一个分到簇 $i$ 的样本会把初值整个覆盖**（步长 $\frac{1}{1}=1$，$\mathbf{m}_i=\mathbf{x}$）：初值只影响“早期样本被分给谁”，之后 $\mathbf{m}_i$ 永远等于分到该簇所有样本的普通平均。

!!! tip "考点：original 与 sequential 的结果一定相同吗？（历年 HW A06(c)）"
    答案：**No.** 两点本质区别：sequential 里每个样本**只在到达时分配一次、以后不再重新分配**，而且结果**依赖样本到达的顺序**；original 会反复重新分配所有点直到稳定。

    最小反例：一维，$k=2$，两种方法初值都是 $m_1=0$、$m_2=10$，数据 $6,4$（按此顺序到达）。

    - Original：6 归 $m_2$（4<6），4 归 $m_1$（4<6），得 $\{4\},\{6\}$，均值 4、6；再分配不变，所以 $O_1=\{\{4\},\{6\}\}$。
    - Sequential：6 先到，归 $m_2$，$m_2=6$；4 到达时 $\lvert 4-0\rvert=4>\lvert 4-6\rvert=2$，归 $m_2$，$m_2=6+\frac{1}{2}(4-6)=5$。$O_2$：簇 1 为空，簇 2 $=\{4,6\}$。

    所以 $O_1\neq O_2$。

!!! warning "易错点"
    - $\frac{1}{n_i}$ 里的 $n_i$ 用的是**加 1 之后**的值（先 Increment 再 Replace）。如果用加 1 之前的值，第一次更新会除以 0。
    - 顺序 k-means 每来一个样本只更新**一个**均值，其他均值不动。

!!! quote "2026 课上老师补充（16 Sept）"
    - 原始 k-means 每来一个新点都要对全部数据从头迭代（Org. k-means “~10 mins”）；顺序 k-means 只把新点分给最近的均值并更新**这一个**均值（Seq. k-means “1 sec”）。每个簇只需记住当前均值 $m_i$ 和点数 $n_i$。
    - $n_1$ 从 0 开始，先加 1 再更新：第一个点 $m_1\leftarrow m_1+\frac{1}{1}(x_1-m_1)=x_1$（初值被整个覆盖）；第二个点 $m_1\leftarrow x_1+\frac{1}{2}(x_2-x_1)=\frac{x_1+x_2}{2}$，正好是普通平均。

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 证明顺序 k-means 的均值更新式 { #EX26-18Sept-1 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[K-means 算法流程 (Procedure for finding k-means)](#s7)、[顺序 K-means 算法 (Sequential k-Means Clustering)](#s13)

!!! question "题目（原文）"
    $x_j$ : the j-th example in cluster i

    $m_i(t)$ : the mean vector of cluster i containing t examples

    Consider that x is the t-th example in cluster i.

    Show that

    $$
    m_i(t)=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)
    $$

??? success "分步解析与答案"
    **思路**：按定义写出 $t$ 个点与 $t-1$ 个点的平均，用“前 $t-1$ 个点的和 $=(t-1)\cdot m_i(t-1)$”替换旧的和。$t$ 即课件的 $n_i$（已加过 1）。

    **证明（官方写法）**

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

    关键一步（第 2 行）：$(*)$ 两边同乘 $t-1$ 得 $x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$，即旧数据总和 = 旧均值 × 旧点数，不用保存旧数据。所以 [顺序 K-means 算法 (Sequential k-Means Clustering)](#s13) 的更新不是近似，$m_i$ **恰好等于**目前分到簇 $i$ 的所有点的平均值（running mean）；$t=1$ 时 $m_i(1)=x_1$。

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

<span class="src src-hwpast">历年作业 HW1 Q6</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 算法流程 (Procedure for finding k-means)](#s7)、[为什么需要顺序 K-means (Sequential k-Means Clustering)](#s12)、[顺序 K-means 算法 (Sequential k-Means Clustering)](#s13)

(a)(b) 见 [2026 HW1 Q3](#HW26-1-Q3)。

!!! question "题目（原文）"
    Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(15, 10), x<sub>2</sub>: (3, 10), x<sub>3</sub>: (15, 12), x<sub>4</sub>: (3, 14), x<sub>5</sub>: (18, 13), x<sub>6</sub>: (1, 7), x<sub>7</sub>: (10, 1), x<sub>8</sub>: (10, 30)

    Consider algorithm k-means.

    (c) In class, we learnt "original k-means clustering" and "sequential k-means clustering". We knew that "sequential k-means clustering" is used when we acquire data points over a period of time, and we want to start clustering before we have seen all data points. Assume that each of these two clustering methods start with the same initial means. Let O<sub>1</sub> be the output (i.e., the clustering result) of "original k-means clustering" and O<sub>2</sub> be the output (i.e., the clustering result) of "sequential k-means clustering". Is it always true that O<sub>1</sub> is equal to O<sub>2</sub>? If yes, please elaborate it briefly. If no, please give an example showing that O<sub>1</sub> is not equal to O<sub>2</sub> and illustrate it.

??? success "分步解析与答案"
    **思路**：original 反复对**所有**点重新分配直到均值不变；sequential 每个点只在**到达时分配一次**、永不重新分配，结果还取决于**到达顺序**。构造“早期点被分错、之后改不回来”的例子即可。

    **官方答案：No.** 官方用图给出 20 个点的反例，$k=2$，数字 = 到达时间（小 = 早）：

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

    *图 2（初始均值）*：一个紧挨点 5（左块左上角），一个紧挨点 4（右块底部，即整张图底部中间）。

    *图 3（original 的输出 $O_1$）*：**竖着切**成左右两簇，均值在左、右块中心。

    *图 4（sequential 的输出 $O_2$）*：**横着切**成上下两簇，均值在顶部中间、底部中间。

    *As shown above, O<sub>1</sub> is not equal to O<sub>2</sub>.*

    **为什么**：Original 反复多轮后两个均值移到左、右块中心 → “左右”两簇。Sequential 中到达顺序 1（左上）、2（左下）、3（右上）、4（右下）……一上一下交替，两个均值很快变成“顶部中间”“底部中间”，早期分配**永不撤销** → “上下”两簇。

    !!! example "可以直接写在考卷上的数值反例"
        一维，$k=2$，两种方法的初始均值都是 $m_1=0$、$m_2=20$；四个点按 $9,11,1,19$ 的顺序到达。

        **Original k-means**：第 1 轮 $9\to m_1$（9 < 11），$11\to m_2$（9 < 11），$1\to m_1$，$19\to m_2$；均值更新为 $\frac{9+1}{2}=5$ 和 $\frac{11+19}{2}=15$。第 2 轮：9 到 5 是 4、到 15 是 6，留在簇 1；11 到 5 是 6、到 15 是 4，留在簇 2；分配不变，停止。$O_1=\{\{1,9\},\{11,19\}\}$。

        **Sequential k-means**（$n_1=n_2=0$）：

        | 到达 | 到 $m_1$ / 到 $m_2$ | 分给 | 更新 |
        |---|---|---|---|
        | 9 | 9 / 11 | 簇 1 | $n_1=1$，$m_1=0+\frac{1}{1}(9-0)=9$ |
        | 11 | 2 / 9 | 簇 1 | $n_1=2$，$m_1=9+\frac{1}{2}(11-9)=10$ |
        | 1 | 9 / 19 | 簇 1 | $n_1=3$，$m_1=10+\frac{1}{3}(1-10)=7$ |
        | 19 | 12 / 1 | 簇 2 | $n_2=1$，$m_2=20+\frac{1}{1}(19-20)=19$ |

        $O_2=\{\{9,11,1\},\{19\}\}\neq O_1$。点 11 一到达就被分进簇 1，之后虽然 $m_1$ 移到了 7，也不会再把 11 重新分配。

    **考场标准答法（English）**

    *No. Original k-means repeatedly reassigns all data points and recomputes all means until no mean changes, while sequential k-means assigns each point only once, when it arrives, updates only the nearest mean, and never reassigns earlier points; its result also depends on the arrival order. Example: k = 2, initial means 0 and 20, and the points 9, 11, 1, 19 arrive in this order. Original k-means gives {1, 9} and {11, 19} (means 5 and 15). Sequential k-means assigns 9, 11 and 1 to the first mean (which moves 0 → 9 → 10 → 7) and 19 to the second, giving {1, 9, 11} and {19}. Hence O<sub>1</sub> ≠ O<sub>2</sub>.*

!!! warning "易错点"
    - 不要答 “Yes, because the sequential update gives the exact mean”。更新式确实给出精确均值（上一题），但那只是“已经分进来的点的平均”，**分配本身**可能和 original 不同。
    - 题目要求 “give an example … and illustrate it”：光说理由不够，必须给出具体例子并写出两种方法各自的结果。

## 遗忘式顺序 K-means { #sec-1-forgetful-k-means }

### 遗忘式顺序 K-means 算法 (Forgetful Sequential k-means) { #s15 }

![L04 Slide 15](../assets/slides/L04/s015.jpg){ .slide loading=lazy }

**把计数换成常数** $a$（$0<a<1$）：

```text
Make initial guesses for the means m1, m2, ..., mk
Until interrupted:
    Acquire the next example x
    If mi is closest to x, replace mi by mi + a(x - mi)
```

与 sequential 唯一区别是步长：sequential 用 $\frac{1}{n_i}$（递减），forgetful 用**固定的** $a$，**不需要计数** $n_i$。

$$
\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\,\mathbf{x}
$$

即“旧均值占 $1-a$，新样本占 $a$”的加权平均。

!!! example "手算演示"
    只看一个簇。$a=0.5$，初值 $m_0=2$，依次有两个样本 $x_1=4$、$x_2=8$ 被分到这个簇：

    - $m_1=2+0.5(4-2)=3$
    - $m_2=3+0.5(8-3)=5.5$

    对比 sequential（步长 $\frac{1}{n}$）：$m=4$，再到 $m=\frac{4+8}{2}=6$，初值第一步就被覆盖；forgetful 的初值 2 仍有残留影响，最新样本 8 权重更大。

**$a$ 的含义**：$a$ 越大，均值越“追新”（$a=1$ 时 $\mathbf{m}_i$ 直接等于最新样本，完全不记得过去）；$a$ 越小，均值移动越慢、越“念旧”（$a\to 0$ 时几乎不动）。

### 均值是指数衰减的加权平均 (Forgetful Sequential k-means) { #s16 }

![L04 Slide 16](../assets/slides/L04/s016.jpg){ .slide loading=lazy }

“forgetful（遗忘式）” sequential k-means 的 $\mathbf{m}_i$ 是**最近分到它的那些样本的加权平均**，权重随样本“年龄” (age) **指数衰减**。设 $m_0$ 是初值，$x_k$ 是形成 $\mathbf{m}_i$ 的 $n$ 个样本中的第 $k$ 个：

$$
m_n=(1-a)^n m_0+a\sum_{k=1}^{n}(1-a)^{n-k}x_k
$$

!!! warning "记号说明"
    $m_n$ 的下标 $n$ 是**时间**（被更新 $n$ 次之后），不是“第 $n$ 个簇”；求和下标 $k$ 是样本编号，与“簇数 $k$”无关。

权重（第 $k$ 个样本的年龄是 $n-k$）：

| 项 | 年龄 | 权重 |
|---|---|---|
| $x_n$（最新） | 0 | $a$ |
| $x_{n-1}$ | 1 | $a(1-a)$ |
| $x_{n-2}$ | 2 | $a(1-a)^2$ |
| … | … | … |
| $x_1$（最旧样本） | $n-1$ | $a(1-a)^{n-1}$ |
| $m_0$（初值） | — | $(1-a)^n$ |

每老一步，权重就乘一次 $(1-a)<1$，这就是“指数衰减”。

!!! note "权重和为 1（等比数列求和 $1+q+\dots+q^{n-1}=\frac{1-q^n}{1-q}$，$q=1-a$）"
    $$
    (1-a)^n+a\sum_{k=1}^{n}(1-a)^{n-k}=(1-a)^n+a\cdot\frac{1-(1-a)^n}{1-(1-a)}=(1-a)^n+1-(1-a)^n=1
    $$

!!! example "代入数值核对"
    - 沿用上一页：$a=0.5$，$m_0=2$，$x_1=4$，$x_2=8$，$n=2$：

        $(1-0.5)^2\cdot 2+0.5\left[(0.5)^{1}\cdot 4+(0.5)^{0}\cdot 8\right]=0.5+0.5\times(2+8)=5.5$，与逐步计算的 $m_2=5.5$ 一致。权重分别是 $m_0:0.25$，$x_1:0.25$，$x_2:0.5$，和为 1。

    - $a=0.2$、$n=3$ 时的权重：$m_0$ 为 $0.8^3=0.512$，$x_1$ 为 $0.2\times 0.8^2=0.128$，$x_2$ 为 $0.2\times 0.8=0.16$，$x_3$ 为 $0.2$；和为 $0.512+0.128+0.16+0.2=1$。$a$ 小时初值“忘得慢”。

!!! tip "考点"
    - 可能要求推导这条公式，或给定 $a$、$m_0$ 和样本序列，算 $m_n$ 并说明每个样本的权重。
    - 英文要点：*$m_n$ is a weighted average of the initial mean and the examples assigned to the cluster; the weight of example $x_k$ is $a(1-a)^{n-k}$, which decreases exponentially with its age $n-k$.*

### 手写推导：数学归纳法证明 { #s17 }

![L04 Slide 17](../assets/slides/L04/s017.jpg){ .slide loading=lazy }

上述公式的数学归纳法证明（归纳步；手写稿第 2、3 行把 $a\cdot x_n$ 误写成 $a\cdot x_k$，下面已改正）：

$$
\begin{aligned}
m_{n-1}&=(1-a)^{n-1}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-1-k}x_k\\
m_n&=(1-a)\,m_{n-1}+a\cdot x_n\\
&=(1-a)^{n}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-k}x_k+a\,x_n\\
&=(1-a)^{n}m_0+a\left[\sum_{k=1}^{n}(1-a)^{n-k}x_k\right]
\end{aligned}
$$

**完整证明**

- **基础情形 $n=0$**：求和上限为 0，是空求和，值为 0，所以右边 $=(1-a)^0m_0+a\cdot 0=m_0$，成立。（也可以验 $n=1$：$m_1=m_0+a(x_1-m_0)=(1-a)m_0+a\,x_1$，与公式 $(1-a)^1m_0+a(1-a)^0x_1$ 一致。）
- **归纳步**：
    1. 由算法，第 $n$ 次更新为 $m_n=m_{n-1}+a(x_n-m_{n-1})=(1-a)m_{n-1}+a\,x_n$；
    2. 把归纳假设（手写第 1 行）代入，并把 $(1-a)$ 乘进去：$(1-a)\cdot(1-a)^{n-1}=(1-a)^n$，$(1-a)\cdot(1-a)^{n-1-k}=(1-a)^{n-k}$，得到手写第 3 行；
    3. 多出来的 $a\,x_n$ 正好等于 $a(1-a)^{n-n}x_n$，也就是求和里 $k=n$ 那一项，并进去后上限从 $n-1$ 变成 $n$，得到最后一行。证毕。

!!! tip "考点"
    证明题的标准结构：*By induction on $n$. Base case: … Inductive step: assume the formula holds for $n-1$; since $m_n=(1-a)m_{n-1}+a x_n$, substituting the hypothesis gives …* 关键一步是先把更新式写成 $(1-a)m_{n-1}+a x_n$。

### 遗忘的含义与适用场景 (Forgetful Sequential k-means) { #s18 }

![L04 Slide 18](../assets/slides/L04/s018.jpg){ .slide loading=lazy }

1. 因此，初值 $m_0$ **最终会被遗忘**，近期样本比远古样本得到更大的权重。
2. 这个变体**实现特别简单**（不用维护计数），并且在**问题性质随时间变化、簇中心发生“漂移” (drift)** 时很有吸引力。

- **$m_0$ 被遗忘**：权重 $(1-a)^n\to 0$（$0<1-a<1$）。例：$a=0.1$，50 次更新后 $0.9^{50}\approx 0.005$。
- **适合漂移**：sequential 给所有历史样本相同权重，均值被旧数据“拖住”；forgetful 自动给新数据更高权重，均值能跟着真实中心移动（概念漂移 concept drift）。

**三种 k-means 对比**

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
    普通平均 $\frac{x_1+x_2+x_3}{3}$：$w_1=w_2=w_3=\frac13$（original / sequential）；加权平均（forgetful）：$w_1<w_2<w_3$，越新的点权重越大。新点 $x_4$ 到来后，每个旧点的权重都**再缩小一个因子**（老师用 $(\frac15)^k$ 示意，未归一化，精确权重为 $a(1-a)^{n-k}$）。

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 遗忘式顺序 k-means 的闭式公式 { #EX26-18Sept-2 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[遗忘式顺序 K-means 算法 (Forgetful Sequential k-means)](#s15)、[均值是指数衰减的加权平均 (Forgetful Sequential k-means)](#s16)、[手写推导：数学归纳法证明](#s17)、[遗忘的含义与适用场景 (Forgetful Sequential k-means)](#s18)

!!! question "题目（原文）"
    $x_j$ : the first j-th example in cluster i

    $m_j$ : the mean vector of cluster i after the first j-th examples are added

    Show that

    $$
    m_n=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}\,a\,x_k
    $$

??? success "分步解析与答案"
    **思路**：把一次更新改写成 $m_n=(1-a)\,m_{n-1}+a\,x_n$，记为 $(*)$，反复用 $(*)$ 逐层展开直到 $m_0$，再写成求和形式。

    **第 1 步：数值例子**

    $a=0.8$，$1-a=0.2$，$n=3$：

    $$
    \begin{aligned}
    m_3&=0.2^3\,m_0+0.8\sum_{k=1}^{3}0.2^{3-k}\,x_k\\
    &=\underbrace{0.2^3}_{W_0}\cdot m_0+\underbrace{0.8\cdot0.2^2}_{W_1}\,x_1+\underbrace{0.8\cdot0.2^1}_{W_2}\,x_2+\underbrace{0.8\cdot0.2^0}_{W_3}\,x_3
    \end{aligned}
    $$

    $W_0=0.008$，$W_1=0.8\times0.04=0.032$，$W_2=0.8\times0.2=0.16$，$W_3=0.8$。四个权重之和 $0.008+0.032+0.16+0.8=1$，所以 $m_3$ 是加权平均，最新的 $x_3$ 权重最大（0.8），初值 $m_0$ 只剩 0.008。

    **第 2 步：一般证明（官方写法）**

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

    **要点**：第 2 行就是 $(*)$（新均值 = 旧均值占 $1-a$ + 新样本占 $a$）；$(*)$ 对每个时刻都成立，把 $n$ 换成 $n-1$、$n-2$（三个下标**同时**减同一个数）得 $m_{n-1}=(1-a)\,m_{n-2}+a\,x_{n-1}$、$m_{n-2}=(1-a)\,m_{n-3}+a\,x_{n-2}$ 代入。每展开一层，$m$ 前多乘一个 $(1-a)$，并多出一项 $a\,x$；展开 $n$ 层后 $m_0$ 系数 $(1-a)^n$，$x_k$ 系数 $(1-a)^{n-k}a$（$n-k$ 为年龄）。[均值是指数衰减的加权平均 (Forgetful Sequential k-means)](#s16) 把 $a$ 提到求和号外，与本题等价；[手写推导：数学归纳法证明](#s17) 用归纳法证明同一公式。

    **考场标准答法（English）**

    *Each update gives $m_n=m_{n-1}+a(x_n-m_{n-1})=(1-a)m_{n-1}+a x_n$, call it $(*)$. Applying $(*)$ repeatedly with n replaced by n−1, n−2, …, we get*

    $$
    m_n=(1-a)^2m_{n-2}+(1-a)a\,x_{n-1}+a\,x_n=\dots=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}a\,x_k .
    $$

    *Hence $m_n$ is a weighted average of $m_0$ and the examples, and the weight $(1-a)^{n-k}a$ of $x_k$ decreases exponentially with its age $n-k$, so the initial value $m_0$ (weight $(1-a)^n$) is eventually forgotten.*

!!! warning "易错点"
    - 第 $n$ 次更新用的是 $x_n$，求和里的 $k$ 是哑变量，不能写到求和号外面（课件 [手写推导：数学归纳法证明](#s17) 的手写稿就把 $a\,x_n$ 误写成了 $a\,x_k$）。
    - 与顺序 k-means 对比：顺序版步长是 $\frac{1}{t}$，所有样本权重相等；遗忘式步长是常数 $a$，权重按年龄指数衰减。

## 层次聚类与树状图 { #sec-1-hierarchical-dendrogram }

### 层次聚类的两大类 (Hierarchical Clustering Methods) { #s20 }

![L04 Slide 20](../assets/slides/L04/s020.jpg){ .slide loading=lazy }

1. 层次聚类中，数据的划分**不是一步完成的** (not done at a single step)，而是一步一步进行，形成一系列嵌套的划分。
2. 两种层次聚类算法：
    - **Agglomerative（凝聚式，自底向上 bottom-up）**：逐步把数据**融合** (fusion) 成组。开始时每个点自成一簇，每步合并最近的两个簇，直到只剩一个簇。
    - **Divisive（分裂式，自顶向下 top-down）**：逐步把数据**分成更细的组**。开始时所有点是一个簇，每步把一个簇一分为二，直到满足停止条件。

以后面 5 个点的单链接例子为例：

```text
Agglomerative (bottom-up)              Divisive (top-down)
  {1} {2} {3} {4} {5}                    {1,2,3,4,5}
  {1,2} {3} {4} {5}                      {1,2} {3,4,5}
  {1,2} {3} {4,5}                        {1,2} {3} {4,5}
  {1,2} {3,4,5}                          ...
  {1,2,3,4,5}
```

与 k-means 对比：层次聚类给出**所有粒度**的划分，事后再决定要几个簇；无平局时结果确定，不依赖随机初值。凝聚式每步只合并两个簇，$n$ 个点恰好需要 $n-1$ 次合并。

!!! tip "考点"
    英文对比：*Agglomerative: start with each data point as a single cluster and successively merge the two closest clusters until one cluster remains. Divisive: start with all data in one cluster and successively split clusters into finer groups.*

### 树状图 (Dendrogram) { #s21 }

![L04 Slide 21](../assets/slides/L04/s021.jpg){ .slide loading=lazy }

层次分组用**树状图 (dendrogram)** 表示：叶子是数据点（本图从上到下 3、4、5、2、1）；横轴 **Distance** **右端是 0，向左增大**；每条竖线表示一次合并，其横坐标就是**合并时两簇之间的距离**（合并高度）。

| 合并顺序 | 合并的两部分 | 合并距离 |
|---|---|---|
| 1 | 1 和 2 | 2.0 |
| 2 | 3 和 4 | 3.0 |
| 3 | (3 4) 和 5 | 4.0 |
| 4 | (3 4 5) 和 (1 2) | 约 5.0 |

**切树得到 $k$ 个簇**：在某个距离阈值处画一条竖线，合并距离**小于**阈值的合并都已发生：

| 阈值落在 | 得到的簇 | 簇数 |
|---|---|---|
| 0 到 2.0 之间 | {1} {2} {3} {4} {5} | 5 |
| 2.0 到 3.0 之间 | {1,2} {3} {4} {5} | 4 |
| 3.0 到 4.0 之间 | {1,2} {3,4} {5} | 3 |
| 4.0 到 5.0 之间 | {1,2} {3,4,5} | 2 |
| 大于 5.0 | {1,2,3,4,5} | 1 |

!!! warning "易错点"
    - 这张示意图（3 和 4 在 3.0 合并、5 在 4.0 加入）与后面单链接例子的结果（**4 和 5** 在 3.0 合并、**3** 在 4.0 加入，见 [单链接例子 第 4 步：最终合并与完整树状图](#s30)）**不一样**，别混淆。
    - 横轴方向是**从右往左**增大，别读反。
    - 想要 $k$ 个簇，就从最后一次合并开始“撤销”最顶上的 $k-1$ 次合并。

!!! tip "考点"
    - **2020 Final Q5(a)**：给了一张形状与本页完全相同的树状图（叶子从上到下为 c, d, e, b, a），问分成两个簇时各簇有哪些点。答：撤销最后一次（约 5.0 处）的合并，得到 $\{c,d,e\}$ 和 $\{a,b\}$。
    - **2019 Final Q4(a)**：已知两簇为 $\{a,b\}$、$\{c,d,e\}$（相距 5.0），以及 $D(\{c,d\},\{e\})=4.0$、$D(\{c\},\{d\})=3.0$、$D(\{a\},\{b\})=2.0$，问能否画出树状图。官方答案：**No**。画树状图要知道**每一次合并的对象和距离**；这里不知道 $c,d,e$ 内部谁先合并（如果 $e$ 离 $c$ 或 $d$ 比 3.0 还近，就不是 $c,d$ 先合并），还需要 $D(\{c\},\{e\})$ 和 $D(\{d\},\{e\})$ 这两个信息。
    - 作图题要求 “specify the distance metric in the dendrogram”，就是要把每次合并的距离**标在横轴上**。

!!! quote "2026 课上老师补充（18 Sept）"
    **树状图怎么看出“有几个自然的簇”**：组内合并距离都很小、最后一次合并距离特别大 → 数据天然分成 **2 个簇**。找“相邻两次合并距离差距最大”的地方切一刀，往往得到自然的簇数。

## 单链接 (Single Linkage) { #sec-1-single-linkage }

### 簇间距离的五种定义 (Distance) { #s22 }

![L04 Slide 22](../assets/slides/L04/s022.jpg){ .slide loading=lazy }

凝聚式聚类每步合并“最近的两个簇”，需要定义**两个簇（点集）之间的距离**，不同定义得到不同的树状图：

| 名称 | 簇 $A$、$B$ 之间的距离 |
|---|---|
| Single linkage 单链接 | 跨簇点对距离的**最小值** $\min_{a\in A,b\in B}d(a,b)$ |
| Complete linkage 全链接 | 跨簇点对距离的**最大值** $\max_{a\in A,b\in B}d(a,b)$ |
| Group average linkage 组平均 | 所有跨簇点对距离的**平均** $\frac{1}{\lvert A\rvert\,\lvert B\rvert}\sum_{a\in A}\sum_{b\in B}d(a,b)$ |
| Centroid linkage 质心 | 两簇**均值向量**之间的距离 |
| Median linkage 中位 | 类似质心，但合并后新中心取两个旧中心的**中点** |

### 单链接的定义 (Single Linkage) { #s23 }

![L04 Slide 23](../assets/slides/L04/s023.jpg){ .slide loading=lazy }

1. Single linkage 又叫**最近邻技术 (nearest neighbor technique)**。
2. 两组之间的距离 = **最近的那一对数据**（一个点来自 A、一个来自 B，共 $\lvert A\rvert\times\lvert B\rvert$ 对）之间的距离。

$$
D_{\text{single}}(A,B)=\min_{a\in A,\,b\in B}d(a,b)
$$

**合并后更新距离**：若 $A$ 与 $B$ 合并成 $A\cup B$，则对任何其他簇 $C$：

$$
D_{\text{single}}(C,A\cup B)=\min\left(D_{\text{single}}(C,A),\,D_{\text{single}}(C,B)\right)
$$

（$A\cup B$ 与 $C$ 的点对 = $A$–$C$ 点对 ∪ $B$–$C$ 点对。）手算时**只需看被合并两簇所在的行和列**，不必回到原始点。

!!! info "直观理解"
    只要两簇里**有一对点**挨得近就认为两簇近：一串相邻的点会被串成长条形的簇（**链式效应 chaining effect**），能发现细长、不规则形状的簇，但容易被一串噪声点把两个本该分开的簇连起来。

!!! tip "考点"
    *Single linkage (nearest neighbour): the distance between two clusters is the distance between the closest pair of data points, one from each cluster: $D(A,B)=\min_{a\in A,b\in B}d(a,b)$.*

### 单链接例子 第 1 步：合并 1 和 2 { #s24 }
<span id="s25"></span>

![L04 Slide 24](../assets/slides/L04/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 25 页原图（过渡页）"
    ![L04 Slide 25](../assets/slides/L04/s025.jpg){ .slide loading=lazy }

5 个点的原始距离矩阵（对称、对角为 0，只写下三角；$d(2,4)$ 看第 4 行第 2 列）：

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

    新矩阵：

    | | (12) | 3 | 4 | 5 |
    |---|---|---|---|---|
    | **(12)** | 0.0 | | | |
    | **3** | 5.0 | 0.0 | | |
    | **4** | 9.0 | 4.0 | 0.0 | |
    | **5** | 8.0 | 5.0 | 3.0 | 0.0 |

!!! warning "易错点"
    - 只有涉及新簇 (12) 的那一行要重算，其余元素直接照抄。
    - 第一次选最小值无论用哪种 linkage 都一样：单点簇之间只有一对点（但更新后的矩阵不同）。

### 单链接例子 第 2 步：合并 4 和 5 { #s26 }
<span id="s27"></span>

![L04 Slide 26](../assets/slides/L04/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（过渡页）"
    ![L04 Slide 27](../assets/slides/L04/s027.jpg){ .slide loading=lazy }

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

### 单链接例子 第 3 步：3 并入 (4 5) { #s28 }
<span id="s29"></span>

![L04 Slide 28](../assets/slides/L04/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（过渡页）"
    ![L04 Slide 29](../assets/slides/L04/s029.jpg){ .slide loading=lazy }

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

### 单链接例子 第 4 步：最终合并与完整树状图 { #s30 }

![L04 Slide 30](../assets/slides/L04/s030.jpg){ .slide loading=lazy }

最后合并 (12) 和 (345)，**合并距离 5.0**。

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

!!! info "直观理解"
    单链接（以及全链接）的合并距离一定**单调不减**（本例 2 ≤ 3 ≤ 4 ≤ 5），所以树状图不会出现“后合并的反而更矮”的交叉。后面的质心法则不一定满足这一点。

!!! tip "考点"
    - 典型大题：给距离矩阵（或坐标）和 linkage，要求 “use the agglomerative approach … draw the dendrogram … specify the distance metric in the dendrogram”。答题模板：每一步写出 **(1) 当前矩阵、(2) 最小元素及合并哪两个簇、(3) 用 min/max/average 更新出的新矩阵**，最后画树状图并在横轴标出每次合并的距离。
    - 英文句式：*The smallest distance is $d(4,5)=3.0$, so clusters {4} and {5} are merged at distance 3.0. Using single linkage, $D(3,\{4,5\})=\min\{d(3,4),d(3,5)\}=\min\{4,5\}=4$.*

### ✍️ 练习 · 2026 HW1 Q5(b) · 同时抓住“圆形簇”和“线形簇”的距离 { #HW26-1-Q5b }

<span class="src src-hw26">2026 HW1 Q5(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[单链接的定义 (Single Linkage)](#s23)、[单链接例子 第 4 步：最终合并与完整树状图](#s30)、[L05 · DBSCAN 的动机：传统聚类只能找球形簇](L05-other-clustering.md#s9)

!!! question "题目（原文）"
    (b) In a typical setting for k-menas, we calculate the distance between a point and a cluster by computing the Euclidean distance between a point and the center (or mean) of the cluster.

    However, this computation method can only capture "circular" clusters as shown below.

    *[图 1：两个由密集小圆点组成的、近似圆形的团块，一个在左上，一个在右边稍低处。]*

    In some cases, clusters are not "circular". Instead, they may appear as lines as shown below.

    *[图 2：两条细长、弯曲（带螺旋/钩子）的“蛇形”点链，每条只有一个点那么宽，每条链是一个簇。]*

    Please give a method or a distance function to capture both the "circular" clusters and the "appear-as-line" clusters.

??? success "分步解析与答案"
    **问题**：点到中心的欧氏距离等于用“圆”划分空间；弯曲长链的均值可能落在链外，链两端的点可能离另一簇中心更近，链被切碎。

    **思路**：把“点到**中心**的距离”换成“点到**簇中已有点**的最近距离”（single linkage），簇沿着链一节节“长”出去。

    **官方答案**

    *The distance metric between a point p and the cluster center c can be modified as follows.*

    - *Let $X_p$ be a "special" cluster containing only p.*
    - *Let $X_c$ be the cluster representing the cluster center c which contains some assigned points.*
    - *The first assigned point of $X_c$ is the point closest to c for each c.*
    - *The distance metric between a point p and the cluster center c is equal to the distance between $X_p$ and $X_c$ according to the single linkage distance in an iterative manner.*
    - *While there are still remaining points, find a remaining point p and a cluster X such that the distance between p and X is the shortest and assign p to cluster X.*

    **逐条解释**

    1. **k-means 的 $k$ 个中心只当“种子”**：每个中心 $c$ 对应簇 $X_c$，**第一个成员**是离 $c$ 最近的数据点。
    2. **点到簇的距离改成单链接距离**：

        $$
        d(p,X_c)=\min_{q\in X_c}\lVert p-q\rVert
        $$

    3. **迭代分配**：在所有（未分配点 $p$，簇 $X$）中找 $d(p,X)$ 最小的一对，把 $p$ 加入 $X$，直到所有点分完。

    ```text
    Run k-means to get centers c1, ..., ck
    For each center c: X_c <- { the data point closest to c }
    R <- all remaining points
    While R is not empty:
        find p in R and cluster X minimizing d(p, X) = min_{q in X} dist(p, q)
        add p to X; remove p from R
    Return X_c1, ..., X_ck
    ```

    **为什么两种簇都能抓住**：线形簇相邻点很近，簇沿链延伸直到整条链被吸收；圆形簇从种子一圈圈向外扩张。（DBSCAN 用“密度相连”处理任意形状，也可提及，但官方答案基于单链接。）

    **考场标准答法（English）**

    *Keep the k centers found by k-means only as seeds. For each center c, create a cluster $X_c$ whose first member is the data point closest to c. Define the distance between a point p and cluster $X_c$ as the single linkage distance between $\{p\}$ and $X_c$, i.e., the distance from p to the nearest point already in $X_c$. Then iteratively, while there are remaining points, find the remaining point p and the cluster X with the shortest such distance and assign p to X. Points in a line-shaped cluster are close to their neighbours along the line, so the cluster grows along the line; circular clusters are also captured because they grow outwards from the seed.*

!!! warning "易错点"
    - 直接答“单链接凝聚式聚类合并到剩 $k$ 个簇”抛开了 k-means 框架；按官方写：**k 个中心当种子 → 每簇先放离中心最近的点 → 点到簇用单链接距离 → 每次把全局最近的(点, 簇)对分配掉**。
    - 关键词要写出来：**single linkage distance**、**the point closest to each center as the first member**、**iteratively assign the closest remaining point**。

## 全链接 (Complete Linkage) { #sec-1-complete-linkage }

### 全链接的定义 (Complete Linkage) { #s32 }

![L04 Slide 32](../assets/slides/L04/s032.jpg){ .slide loading=lazy }

两个簇之间的距离 = 它们**相距最远的成员**之间的距离（最远邻技术 furthest neighbor technique）。

$$
D_{\text{complete}}(A,B)=\max_{a\in A,\,b\in B}d(a,b)
$$

合并后的更新规则（同单链接，min 换成 max）：

$$
D_{\text{complete}}(C,A\cup B)=\max\left(D_{\text{complete}}(C,A),\,D_{\text{complete}}(C,B)\right)
$$

!!! info "直观理解"
    全链接要求两个簇里**所有点**都比较近才算近，是“最悲观”的度量，合并后的簇直径受控制，倾向于得到紧凑、大小相近的团状簇，不容易出现单链接那样的长链；缺点是对离群点敏感，一个远处的点就会把簇间距离拉大。

!!! tip "考点"
    *Complete linkage: the distance between two clusters is the distance between their most distant members, one from each cluster: $D(A,B)=\max_{a\in A,b\in B}d(a,b)$.* 对比题常问 single 与 complete 的区别：single 用最近点对 (min)，易产生链式长簇；complete 用最远点对 (max)，产生紧凑的簇。

### 全链接例子 第 1 步：合并 1 和 2 { #s33 }
<span id="s34"></span>

![L04 Slide 33](../assets/slides/L04/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 34 页原图（过渡页）"
    ![L04 Slide 34](../assets/slides/L04/s034.jpg){ .slide loading=lazy }

同一个 5×5 原始距离矩阵，改用 complete linkage。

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

合并的是同一对、合并距离也相同，但更新后的矩阵已经不同，后续步骤会逐渐分化。

!!! warning "易错点"
    - 合并时选的仍然是矩阵中的**最小**元素；max 只用在**更新**新簇到其他簇的距离。“complete 每步选最大距离合并”是常见误解。
    - 树状图横轴刻度要按实际合并距离标注，本例全链接最终要标到 10.0，不能沿用单链接的 0–5 刻度。

### Complete Linkage 例子（续）：第 2 次合并 4 与 5 { #s35 }
<span id="s36"></span>

![L04 Slide 35](../assets/slides/L04/s035.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L04 Slide 35](../assets/slides/L04/s035.jpg){ .slide loading=lazy }
    ![L04 Slide 36](../assets/slides/L04/s036.jpg){ .slide loading=lazy }

新矩阵中非对角元素 6.0、10.0、4.0、9.0、5.0、3.0，最小值 **3.0 = d(4,5)** → 第 2 次合并 4 和 5，合并高度 3.0。

**新矩阵（只重算新簇 (4 5) 那一行，其余照抄）**

| 新矩阵元素 | 计算（complete = 取最大） | 结果 |
|---|---|---|
| d((12), 3) | 与本次合并无关，照抄 | 6.0 |
| d((4 5), (12)) | max(d(4,(12)), d(5,(12))) = max(10.0, 9.0) | 10.0 |
| d((4 5), 3) | max(d(4,3), d(5,3)) = max(4.0, 5.0) | 5.0 |

用原始矩阵验证：$d((45),(12))=\max(d_{14},d_{15},d_{24},d_{25})=\max(10,9,9,8)=10$ ✓。

同一对簇，complete 的距离永远 ≥ single 的距离（最大值 ≥ 最小值）。

!!! warning "易错点"
    - **“用 max 算距离” ≠ “挑最大的合并”**。complete linkage 只是在**计算簇间距离**时取最大；每一步**决定合并哪两簇时，永远挑矩阵里最小的那个距离**（agglomerative 的本质：先合并最近的两簇）。这里挑的是 3.0，而不是 10.0。
    - 只重算新簇那一行/列；与新簇无关的元素（如 d((12),3)=6.0）原样照抄。
    - 下三角矩阵里 $d(4,3)$ 写在第 4 行第 3 列；找“某个点到所有其他点”的距离要同时看它所在的**行**和**列**。

!!! tip "考点"
    - 英文答题模板：*"The smallest entry is d(4, 5) = 3.0, so {4} and {5} are merged at distance 3.0. With complete linkage, d({4,5}, {1,2}) = max(10, 9) = 10 and d({4,5}, {3}) = max(4, 5) = 5."*

### Complete Linkage 第 3 次合并：3 并入 (4 5) { #s37 }
<span id="s38"></span>

![L04 Slide 37](../assets/slides/L04/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L04 Slide 37](../assets/slides/L04/s037.jpg){ .slide loading=lazy }
    ![L04 Slide 38](../assets/slides/L04/s038.jpg){ .slide loading=lazy }

3×3 矩阵非对角元素 6.0（(12)–3）、10.0（(12)–(4 5)）、5.0（3–(4 5)），最小 **5.0 = d(3,(4 5))** → 3 并入 (4 5)，合并高度 5.0。

**手算新矩阵**

$$
d((12),(345))=\max\big(d((12),3),\,d((12),(45))\big)=\max(6.0,\,10.0)=10.0
$$

用原始矩阵验证（6 个点对中取最大）：$\max(d_{13},d_{14},d_{15},d_{23},d_{24},d_{25})=\max(6,10,9,5,9,8)=10$ ✓。

**与 single linkage 对比**：single 在这一步也是把 3 并入 (4 5)，但合并高度是 $\min(4,5)=4.0$（[单链接例子 第 3 步：3 并入 (4 5)](#s28)），complete 是 $\max(4,5)=5.0$。

### Complete Linkage 最后一次合并与完整树状图 { #s39 }

![L04 Slide 39](../assets/slides/L04/s039.jpg){ .slide loading=lazy }

最后在 10.0 处合并 (12) 和 (3 4 5)。

**完整合并过程（complete linkage）**

| 步骤 | 合并的两簇 | 合并高度 |
|---|---|---|
| 1 | {1} + {2} | 2.0 |
| 2 | {4} + {5} | 3.0 |
| 3 | {3} + {4, 5} | 5.0 |
| 4 | {1, 2} + {3, 4, 5} | 10.0 |

**切树**：在两个相邻合并高度之间切下去，被切断的分支数就是簇数。

| 想要的簇数 k | 在哪切（距离） | 得到的簇 |
|---|---|---|
| 1 | 大于 10.0 | {1,2,3,4,5} |
| 2 | 5.0 与 10.0 之间 | {1,2}，{3,4,5} |
| 3 | 3.0 与 5.0 之间 | {1,2}，{3}，{4,5} |
| 4 | 2.0 与 3.0 之间 | {1,2}，{3}，{4}，{5} |
| 5 | 小于 2.0 | 每个点各自一簇 |

**Single vs Complete 结果对比**（同一个距离矩阵）：

| 合并 | Single linkage（[单链接例子 第 4 步：最终合并与完整树状图](#s30)） | Complete linkage（本页） |
|---|---|---|
| {1}+{2} | 2.0 | 2.0 |
| {4}+{5} | 3.0 | 3.0 |
| {3}+{4,5} | 4.0 | 5.0 |
| {1,2}+{3,4,5} | 5.0 | 10.0 |

这个例子里两种 linkage 得到的**树形结构相同**，只是合并高度不同；一般情况下，不同 linkage 连树形都可能不同（合并顺序会变）。

!!! tip "考点"
    - **画树状图并标距离**：每个合并点的位置 = 合并高度（2.0、3.0、5.0、10.0）。漏标或标错高度是最常见的失分点。
    - **读树状图求 k 个簇**：如 2020 Final Q5(a)（给一棵 5 点树状图，问分成 2 个簇时每簇有哪些点）、2026 HW1(b)（“find 4 clusters according to the dendrogram”）。英文表述：*"To obtain k clusters, we cut the dendrogram between the (k−1)-th largest and the k-th largest merge distances; each resulting branch is one cluster."* 例：k=2 时在 10.0 与 5.0 之间切，得 {1,2} 和 {3,4,5}。
    - **比较题**：*"Single linkage uses the minimum distance between two clusters, while complete linkage uses the maximum distance; in both methods the pair of clusters with the smallest linkage distance is merged at each step."*

## 其他三种簇间距离：Group Average、Centroid、Median { #sec-2-other-linkages }

### Group Average Clustering（组平均法） { #s41 }

![L04 Slide 41](../assets/slides/L04/s041.jpg){ .slide loading=lazy }

- 定义：两簇之间的距离 = **所有“跨簇点对”（一个点来自 A，一个来自 B）的距离的平均值**。
- 例（A={1,2}，B={3,4,5}，$2\times3=6$ 个跨簇点对）：$d_{AB}=\frac{1}{6}(d_{13}+d_{14}+d_{15}+d_{23}+d_{24}+d_{25})$。

**一般公式**：

$$
d_{\text{avg}}(A,B)=\frac{1}{\lvert A\rvert\cdot\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}
$$

代入 5 点矩阵：

$$
d_{AB}=\frac{6+10+9+5+9+8}{6}=\frac{47}{6}\approx7.83
$$

同一对簇：single = 5 ≤ group average = 7.83 ≤ complete = 10。

!!! example "手算演示：用 group average linkage 对 5 点矩阵做完整的 agglomerative 聚类"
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
    - 2026 HW1 Q4 考了 group average 凝聚式聚类 + 树状图，并追问“分成 4 个簇”“包含点 1 和点 5 的簇最多/最少几个点”等读树题。
    - 英文定义：*"Group average linkage defines the distance between two clusters as the average of the distances between all pairs of records, one from each cluster: $d_{AB}=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$."*

### ✍️ 练习 · 2026 HW1 Q4 · Group average 凝聚式聚类、树状图与三角不等式 { #HW26-1-Q4 }

<span class="src src-hw26">2026 HW1 Q4</span> <span class="ans ans-official">有官方解答</span> 知识点：[层次聚类的两大类 (Hierarchical Clustering Methods)](#s20)、[树状图 (Dendrogram)](#s21)、[单链接例子 第 1 步：合并 1 和 2](#s24)、[Group Average Clustering（组平均法）](#s41)

其 (b)、(f)–(j) 见 [历年作业 HW1 Q9](#PHW1-Q9)。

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
    **思路**：每步找最小值 → 合并 → 只重算新簇那一行（**回到原始矩阵把所有跨簇点对求平均**，不要把两个旧距离简单平均）→ 画树状图。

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

    **树状图**（官方叶子从上到下 8, 6, 2, 4, 7, 1, 3, 5；横轴为距离，右端为 0）：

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

    **用“加权平均”快速核对**（$D(A\cup B,C)=\frac{\lvert A\rvert D(A,C)+\lvert B\rvert D(B,C)}{\lvert A\rvert+\lvert B\rvert}$）：Step 3：$D((246),(35))=\frac{2\times15.5+1\times17.5}{3}=\frac{48.5}{3}\approx16.17$ ✓；Step 4：$D((135),(246))=\frac{1\times12+2\times\frac{97}{6}}{3}=\frac{133}{9}\approx14.78$ ✓。

    **(b) 官方答案**：Cluster 1 = {2, 4, 6}，Cluster 2 = {1, 3, 5}，Cluster 3 = {7}，Cluster 4 = {8}。

    **讲解**：撤销最后 3 次合并（19、15.25、12），即在 6 与 12 之间切一刀。

    **(c) 官方答案**：(i) **8**；(ii) **3**。

    **讲解**：树状图中同时含 1 和 5 的簇：{1,3,5}（3 个点）、{1,3,5,7}、{1,…,7}、根 {1,…,8}（8 个点）。1 和 5 从未单独组成 2 点簇，因为 5 先和 3 在高度 1 合并。

    **(d) 官方答案：Yes.**

    *It can improve the computation efficiency. Note that every time, we merge two clusters at an iteration. We need to re-compute some pairwise distances. We can make use of the triangle inequality to reduce some re-computations.*

    *If the triangle inequality is satisfied, we can improve the performance of the agglomerative approach. Specifically, for each cluster, we store the distance between two distant data points in this cluster. Besides, for each cluster, we also store the shortest distance from this cluster to the other cluster.*

    *Consider three clusters, C1, C2 and C3. C1 has the distance between two distant data points as $d_{1,max}$ and the shortest distance to the other cluster as $d_{1,min}$. C2 has the distance between two distant data points as $d_{2,max}$ and the shortest distance to the other cluster as $d_{2,min}$. C3 has the distance between two distant data points as $d_{3,max}$ and the shortest distance to the other cluster as $d_{3,min}$.*

    *If we know that $d_{3,min}$ is larger than $d_{2,min}+d_{1,max}$ (which corresponds to the greatest possible maximum distance between C1 and C2), then we do not need to compute the distance between C1 and C3. This is because we know that the smallest possible distance between C1 and C3 (i.e., $d_{3,min}$) is larger than the greatest possible maximum distance between C1 and C2. We know that the distance between C1 and C3 must not be used for the cluster pair selection at iteration.*

    **讲解**：每轮只需知道“**哪一对簇最近**”。用三角不等式给簇间距离定**上界/下界**（每簇存直径 $d_{i,max}$ 和到别的簇的最短距离 $d_{i,min}$）；若 C1–C3 的下界已大于 C1–C2 的上界，C1–C3 不可能是本轮最近的一对，不用算。这是**剪枝** (pruning)，只省计算，不改变树状图。（本题矩阵本身并**不**满足三角不等式：$d_{13}+d_{35}=5+1=6<7=d_{15}$，(d) 是假设性问题。）

    **考场标准答法（English）**

    *(a) Using group average linkage, $D(A,B)=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$. The merges are: {3}+{5} at 1, {2}+{4} at 2, {2,4}+{6} at 4.5, {1}+{3,5} at 6, {1,3,5}+{7} at 12, {1,3,5,7}+{2,4,6} at 15.25, and {1,…,7}+{8} at 19 (dendrogram above).*

    *(b) Cutting the dendrogram between 6 and 12 gives {2,4,6}, {1,3,5}, {7}, {8}.*

    *(c) (i) 8 (the root cluster); (ii) 3 (the cluster {1,3,5}).*

    *(d) Yes. It improves efficiency: for each cluster we store the distance between its two most distant points and its shortest distance to another cluster. By the triangle inequality these values bound the distances between clusters; if the smallest possible distance between C1 and C3 is larger than the greatest possible distance between C1 and C2, the pair (C1, C3) can never be selected for merging in this iteration, so we do not need to compute its distance.*

!!! warning "易错点"
    - **加权平均陷阱**：大小不同的两簇合并后，新距离是按簇大小**加权**的平均。例如 $D((246),(35))$ 正确值是 16.17，若写 $\frac{15.5+17.5}{2}=16.5$ 就错了；$D((135),(246))$ 正确值是 14.78，不是 $\frac{12+16.17}{2}\approx14.08$。从 Step 3 起错一步，后面全错。
    - **(c)(ii)**：容易答 2（以为 1 和 5 会单独合并）。看树状图：5 先和 3 合并，所以最小是 {1,3,5}。
    - **树状图要标距离**（“specify the distance metric”）：每次合并的高度 1、2、4.5、6、12、15.25、19 都要写在横轴上。
    - **(d)** 写官方思路：存每个簇的直径和到别的簇的最短距离，用三角不等式估出上下界，跳过不可能被选中的簇对。

### ✍️ 练习 · 历年作业 HW1 Q9 · 矩阵能否嵌入欧氏空间 + 基于密度的聚类 (DBSCAN) { #PHW1-Q9 }

<span class="src src-hwpast">历年作业 HW1 Q9</span> <span class="ans ans-official">有官方解答</span> 知识点：[树状图 (Dendrogram)](#s21)、[Group Average Clustering（组平均法）](#s41)、[L05 · DBSCAN 的动机：传统聚类只能找球形簇](L05-other-clustering.md#s9)

(a)(c)(d)(e) 见 [2026 HW1 Q4](#HW26-1-Q4)。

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
        **度量**满足：① $d(x,y)\ge0$；② $d(x,y)=0\iff x=y$；③ 对称；④ **三角不等式** $d(x,y)+d(y,z)\ge d(x,z)$。任何维数的欧氏距离都是度量。

    **(b) 官方答案：No.**

    *Consider three data points, 1, 3 and 5. The distance between data point 1 and data point 3, $d_{13}$, is 5. The distance between data point 1 and data point 5, $d_{15}$, is 7. The distance between data point 3 and data point 5, $d_{35}$, is 1. Note that $d_{13}+d_{35}=5+1=6$ and $d_{15}=7$. Thus, $d_{13}+d_{35}<d_{15}$ which violates the triangle inequality. Thus, there is no metric space satisfying this matrix. Since the d-dimensional space using the Euclidean distance is a metric space, it is not possible to have such a d-dimensional space.*

    *Note that some students consider the complex system for solving this problem, in which case, the triangle inequality property could be violated.*

    **讲解**：$1\to3\to5$ 只走 $5+1=6$，而 1 直接到 5 要 7，违反三角不等式，任何维数的欧氏空间都不可能（“最小的 $d$”不存在）。最后一句指有同学用**复数**坐标硬凑，那已不是真正的度量。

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

    对应关系：Step 1 范围查询 (range query) 求 $N(p)$、标核心点；Step 2 每个核心点成簇（Principle 1）；Step 3 核心点互在邻域则合并（Principle 2）；Step 4 边界点分到其核心点的簇（Principle 3），剩余为噪声（Principle 4）。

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

    例：点 1 的 $d_{13}=5$、$d_{15}=7$、$d_{17}=9$ ≤ 10，其余 > 10；点 7 只有 $d_{71}=9\le10$；点 8 到所有点都 > 10（最小 $d_{81}=11$）。（“within ε” 按 ≤ 10 理解。）

    Core Points: 1, 2, 3, 4, 5, 6.

    Step 2：generate cluster C1 for point 1; C2 for point 2; C3 for point 3; C4 for point 4; C5 for point 5; C6 for point 6.

    Step 3：$N(1)$ 含核心点 3、5，所以 C1、C3、C5 合并成新的 C1 = {1, 3, 5}；$N(2)$ 含核心点 4、6，所以 C2、C4、C6 合并成新的 C2 = {2, 4, 6}。两个新簇之间再没有核心点互相落在邻域里（例如 $d_{12}=11>10$），停止合并。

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

    **讲解**：本题数据上，密度聚类得 {1,3,5,7}、{2,4,6}，8 是噪声；层次聚类切成 4 簇得 {1,3,5}、{2,4,6}、{7}、{8}。层次聚类里每个点都属于某簇，密度聚类可以把点判成噪声。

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

    **讲解**：插入新点 $p'$ 只会让邻域**变大**，原核心点仍是核心点，旧簇保留。Step 2 找**新变成核心点**的旧点：邻域含 $p'$ 且加上 $p'$ 后 $\lvert N(p)\rvert$ **正好**等于 MinPts；新核心点可能把两个旧簇连起来（Step 4）。

    **(j)(ii) 官方复杂度**：设 $n$ 为点数。

    - Step 1：先花 $O(n\log n)$ 对所有点建索引（预处理），之后一次范围查询 $O(\log n)$。
    - Step 2：$O(\log n+l)$，$l$ 是 S 的大小（对“以每个点为球心、半径 ε 的所有球”建索引，做一次点查询 (point query)，看 $p'$ 落在哪些球里）。
    - Step 3：$O(l)$。
    - Step 4：对每个簇，在其所有点的 ε-球上建一个索引；$m$ 是最大簇的点数，建一个索引 $O(m\log m)$，$k$ 个簇共 $O(km\log m)$。然后对每个点 $p$（属于簇 C1）和每个不含 $p$ 的簇 C2 的索引做点查询，结果非空就（概念上）合并 C1 和 C2。
    - Step 5：$O(1)$。
    - 最后从头重建合并后各簇的索引，$O(km\log m)$。实际中 $k$、$m$ 通常远小于 $n$。

    总复杂度 $O(\log n+l+km\log m)$。

    **考场标准答法（English）**

    *(b) No. $d_{13}+d_{35}=5+1=6<7=d_{15}$, which violates the triangle inequality. Since the Euclidean distance in any d-dimensional space is a metric and must satisfy the triangle inequality, no such d-dimensional space exists for any d.*

    *(g) With ε = 10 and MinPts = 3: N(1)={1,3,5,7}, N(2)=N(4)=N(6)={2,4,6}, N(3)=N(5)={1,3,5}, N(7)={1,7}, N(8)={8}. Core points: 1–6. Merging core points within each other's neighborhoods gives {1,3,5} and {2,4,6}. Point 7 is a border point (its neighborhood contains core point 1) and joins {1,3,5}; point 8 is noise. Result: {1,3,5,7} and {2,4,6}.*

    *(h) O(nα) + O(n) + O(n⁴) + O(n²) = O(n⁴) without any index.*

    *(i) Hierarchical clustering produces a dendrogram (clusters at all levels) and is based on the closest distances; density-based clustering produces a flat clustering at a single level, is based on ε-neighborhoods, and can leave noise points outside all clusters.*

!!! warning "易错点"
    - ε-邻域**包括点自己**，所以 $\lvert N(1)\rvert=4$，不是 3。少数一个就可能把核心点判错。
    - (b) 只说“2 维不行”不够，要说明**任何维数都不行**，理由是违反三角不等式，而欧氏距离在任何维数都是度量。
    - (g) 点 7 不是核心点但不是噪声：它的邻域里有核心点 1，所以是边界点。点 8 是噪声，最终输出里不出现。

### Centroid Clustering（质心法） { #s43 }

![L04 Slide 43](../assets/slides/L04/s043.jpg){ .slide loading=lazy }

- 定义：两簇距离 = 两簇**均值向量 (mean vector，也叫质心 centroid)** 之间的距离，只看“中心”，不看簇里的具体点。
- 公式：$d_{AB}=d_{ab}$，其中 a 是簇 A 的均值向量，b 是簇 B 的均值向量。

!!! example "手算演示：同一对簇在四种 linkage 下的距离"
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

    欧氏距离下 centroid 距离 ≤ group average 距离，本例 5.000 ≤ 5.078。

**合并后质心怎么更新**：新簇的质心就是新簇所有点的平均，等价于两个旧质心按**簇大小加权平均**：

$$
\mathbf{c}_{A\cup B}=\frac{\lvert A\rvert\,\mathbf{a}+\lvert B\rvert\,\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}
$$

例：A 有 2 个点、质心 (1,0)，B 有 2 个点、质心 (5,3)，合并后质心 = (2·(1,0)+2·(5,3))/4 = (3, 1.5)，与直接对 4 个点求平均 ((0+2+4+6)/4, (0+0+3+3)/4) = (3, 1.5) 一致 ✓。

!!! warning "易错点"
    - Centroid linkage 需要**点的坐标**（要能求平均）。像 [单链接例子 第 1 步：合并 1 和 2](#s24) 那样只给距离矩阵时，一般无法直接用 centroid / median linkage；考试里用这两种 linkage 时都会给坐标（如 2020 Final Q3、EX03 Q1）。
    - **树状图可能“倒挂”(inversion)**。例：三点 (0,0)、(2,0)、(1,1.8)，两两距离 2.0、2.059、2.059，先在 2.0 合并前两点，质心 (1,0)；它到 (1,1.8) 的距离只有 1.8 < 2.0，于是第二次合并高度反而更低。centroid 和 median linkage 都可能出现这种情况；single / complete / group average 不会。遇到时照实际算出的数值标在树状图上即可。

!!! tip "考点"
    英文定义：*"Centroid linkage defines the distance between two clusters as the distance between their mean vectors (centroids): $d_{AB}=d_{ab}$, where a and b are the mean vectors of clusters A and B."* 往年作业出过 *"use the agglomerative approach to group these points with centroid linkage"*。

### ✍️ 练习 · 历年作业 HW1 Q10 · 欧氏距离矩阵、质心法凝聚式聚类与新点的更新 { #PHW1-Q10 }

<span class="src src-hwpast">历年作业 HW1 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[层次聚类的两大类 (Hierarchical Clustering Methods)](#s20)、[树状图 (Dendrogram)](#s21)、[单链接例子 第 1 步：合并 1 和 2](#s24)、[Centroid Clustering（质心法）](#s43)

!!! question "题目（原文）"
    (a) Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(20, 15), x<sub>2</sub>: (8, 15), x<sub>3</sub>: (20, 17), x<sub>4</sub>: (8, 19), x<sub>5</sub>: (23, 18), x<sub>6</sub>: (6, 12), x<sub>7</sub>: (15, 6), x<sub>8</sub>: (15, 35)

    (i) Assume that we adopt the Euclidean distance metric as the distance between any two points. Please write a matrix where its entries correspond to the pairwise distances between any two points.

    (ii) Please use the agglomerative approach to group these points with centroid linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

    (b) According to (a), we have eight data points. Suppose that we have one more data point. Totally, we have nine data points. Is it possible for you to design an algorithm so that the dendrogram obtained in (a) could be updated efficiently? If yes, please give a step-by-step algorithm. Otherwise, please elaborate in detail.

??? success "分步解析与答案"
    **思路**：(ii) 每次合并后用新簇**所有成员**的平均算新质心，再重算它到其他簇质心的距离；其他条目照抄。(b) 看新点会不会改变最早的合并。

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

    **树状图**（官方叶子从上到下 1, 3, 5, 2, 6, 4, 7, 8）：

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

    合并高度单调递增，本题没有“倒挂” (inversion)。

    **(b) 官方答案：No.**

    *In the worst case, there is a need to execute the whole algorithm from scratch. Consider the case when the new data point is involved in the "closest" pair with another point (out of the 8 data points). If this is the case, all steps computed in (a) have to be re-computed.*

    **讲解**：若新点离某旧点比 2 还近（如 (20, 15.5)），第一次合并就变了，之后的质心、距离矩阵、合并顺序都可能变，只能从头重算。

    **考场标准答法（English）**

    *(a)(ii) With centroid linkage, the distance between two clusters is the Euclidean distance between their mean vectors, and after each merge the new centroid is the mean of all points in the merged cluster. Merges: {1}+{3} at 2; {1,3}+{5} at 3.61; {2}+{6} at 3.61; {2,6}+{4} at 5.59; {2,4,6}+{7} at 12.08; {1,3,5}+{2,4,6,7} at 12.31; {1,…,7}+{8} at 20.44 (dendrogram above).*

    *(b) No. In the worst case the whole algorithm must be executed again from scratch: if the new point forms the closest pair with one of the 8 points, the first merge changes, and then all later centroids, distances and merges in (a) have to be recomputed.*

!!! warning "易错点"
    - **质心要用所有成员重新算**：{1,3,5} 的质心是三点平均 $(21,16.67)$，不是 (1,3) 的质心 $(20,16)$ 和 5 $(23,18)$ 的中点 $(21.5,17)$。取中点是 median linkage（[Median Clustering（中点法）](#s45)）的做法。
    - **不能从旧矩阵取 min / 平均**：centroid linkage 每次都要用新质心的坐标重新算距离；取旧条目的最小值是 single linkage，取平均是 group average。
    - **平局**：Step 2 有两个 3.61。写清楚先合并哪一对、高度都是 3.61 即可。

### Median Clustering（中点法） { #s45 }

![L04 Slide 45](../assets/slides/L04/s045.jpg){ .slide loading=lazy }

1. **Centroid 法的缺点**：当一个大簇和一个小簇合并时，合并后的质心会非常靠近大簇的质心——也就是说，小簇的“特征”被淹没 (lost) 了。
2. **Median 法的改进**：两簇合并后，**直接取两个原簇中心的中点 (mid-point)** 作为新簇的中心，不管两簇各有多少个点：

    $$
    \mathbf{m}_{A\cup B}=\frac{\mathbf{a}+\mathbf{b}}{2}
    $$

簇间距离与 centroid 法相同：**两簇“中心”之间的欧氏距离**；区别只在于合并后新中心怎么定。单个点组成的簇，中心就是它自己。

!!! example "数值体会：大簇 + 小簇"
    小簇 A 只有 1 个点，中心 a = (0, 0)；大簇 B 有 9 个点，中心 b = (10, 0)。

    - Centroid 法：$\mathbf{c}=\frac{1\cdot(0,0)+9\cdot(10,0)}{10}=(9,0)$，几乎贴着 B。
    - Median 法：$\mathbf{m}=\frac{(0,0)+(10,0)}{2}=(5,0)$，A、B 各占一半分量。

!!! example "手算演示：centroid 与 median 结果不同的例子"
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

**官方解答写法**：**每次合并后写出新中心坐标 → 重算该中心到其它所有中心的欧氏距离 → 再找最小值**。

!!! warning "易错点"
    - 名字叫 “median”，但**不是**统计学里“把数排序取中间那个”的中位数，而是两个旧中心的**中点**。
    - 新中心用的是两个**旧簇中心**的中点，不是两簇所有点的平均（那是 centroid）。
    - 两个单点合并时 median 与 centroid 结果相同，差别只在大小不同的两簇合并时出现。

!!! tip "考点"
    - 2020 Final Q3（A、B 两个版本）：给 8 个二维点，*"use the agglomerative approach to find the dendrogram by using the median linkage ... write down the distances (in the x-axis) in the dendrogram ... show each step"*；EX03 Q1 也是 median linkage。答题时每步写：当前各簇中心坐标、距离矩阵、选中的最小值、新中心坐标。
    - 英文要点：*"Disadvantage of centroid clustering: when a large cluster is merged with a small one, the centroid of the combined cluster is close to the large one, so the characteristic properties of the small one are lost. Median clustering instead uses the mid-point of the two original cluster centres as the centre of the newly combined group."*

!!! quote "2026 课上老师补充（23 Sept）"
    - **“minority matters”**：小簇与大簇同等分量。
    - **center ≠ mean**：$p=(0,0)$、$q=(2,0)$ 先合并，中心 $(1,0)$；再和 $r=(1,3)$ 合并：median 中心 $\frac{(1,0)+(1,3)}{2}=(1,1.5)$（相当于 $\frac14p+\frac14q+\frac12r$），而真正的均值是 $(1,1)$。所以每一步都要写出**当前各簇的中心坐标**，不能用簇内所有点的平均。

### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q1：median linkage 凝聚式聚类 { #EX26-23Sept-1 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[层次聚类的两大类 (Hierarchical Clustering Methods)](#s20)、[树状图 (Dendrogram)](#s21)、[单链接例子 第 1 步：合并 1 和 2](#s24)、[Centroid Clustering（质心法）](#s43)、[Median Clustering（中点法）](#s45)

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
    **思路**：每一步写出：当前各簇中心 → 距离矩阵 → 最小值 → 合并；新中心 = **两个旧中心的中点**。

    **(a)** 逐对计算：

    - $d_{12}=\sqrt{(1-2)^2+(2-2)^2}=\sqrt1=1$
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

    - 到 $x_3$：$\sqrt{(1.5-5)^2+(2-2)^2}=3.5$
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

    **树状图**（官方叶子从上到下 $x_4,x_3,x_2,x_1$）：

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

    本题每次合并的两簇大小相同，median 与 centroid 结果恰好一样。8 个点的 median linkage 大题见 [Final 2020 Q3](../papers/final-2020.md#q3)。

    **考场标准答法（English）**

    *(a) Euclidean distances: $d_{12}=1$, $d_{13}=4$, $d_{14}=\sqrt{26}=5.10$, $d_{23}=3$, $d_{24}=\sqrt{17}=4.12$, $d_{34}=\sqrt2=1.41$.*

    *(b) With median linkage, the distance between two clusters is the distance between their centres, and after two clusters are combined, the mid-point of the two original centres is used as the centre of the new cluster. Step 1: merge $x_1,x_2$ at distance 1, new centre (1.5, 2). Step 2: distances to $x_3$ and $x_4$ are 3.5 and 4.61, and $d_{34}=1.41$ is the minimum, so merge $x_3,x_4$ at 1.41, new centre (5.5, 1.5). Step 3: merge the two clusters at distance $\sqrt{16.25}=4.03$. Dendrogram heights: 1, 1.41, 4.03.*

!!! warning "易错点"
    - 每一步都写出**当前各簇的中心坐标**（官方写 “center: …”），再算距离。
    - 树状图要把合并高度 1、1.41、4.03 标在横轴上（“specify the distance metric in the dendrogram”）。
    - 新中心是**两个旧中心的中点**，不是所有点的平均；本题恰好两者相同，遇到大小不同的簇合并时要特别小心。

## 分裂式层次聚类 (Divisive Methods) { #sec-2-divisive }

### Divisive Methods（分裂法） { #s47 }

![L04 Slide 47](../assets/slides/L04/s047.jpg){ .slide loading=lazy }

- 分裂法一开始假设**所有数据属于同一个簇**。
- 然后用某种**距离准则**把这个簇一分为二，再对分出来的簇继续细分，直到满足某个**停止条件 (stopping criterion)**（例如每簇只剩一个点、或分不动了）。
- 两种做法：
    - **Polythetic（多元 / 多属性）**：根据**所有属性**的取值来分（即根据由所有属性算出的距离矩阵）。
    - **Monothetic（单元 / 单属性）**：根据**某一个指定属性**“有 / 没有”来分（例如属性值为 1 的一组、为 0 的一组）。

**Agglomerative vs Divisive 对比**

| | Agglomerative（凝聚） | Divisive（分裂） |
|---|---|---|
| 方向 | 自底向上 (bottom-up) | 自顶向下 (top-down) |
| 起点 | 每个点各自一簇 | 所有点在一个簇 |
| 每一步 | 合并最近的两簇 | 把一个簇分成两簇 |
| 本章方法 | 5 种 linkage | polythetic、monothetic |

!!! tip "考点"
    英文定义：*"In a divisive algorithm, we start with the assumption that all the data is part of one cluster. We then use a distance criterion to divide the cluster in two, and then subdivide the clusters until a stopping criterion is achieved. Polythetic: divide the data based on the values of all attributes. Monothetic: divide the data on the basis of the possession of a single specified attribute."*

### Polythetic Approach 使用的距离 { #s48 }

![L04 Slide 48](../assets/slides/L04/s048.jpg){ .slide loading=lazy }

polythetic 需要“点到一组点”的距离，五种 linkage 任选；例子用 **Group Average Linkage**：$D(i,A)$ = 对象 i 到组 A 中所有对象的**平均**距离（即 [Group Average Clustering（组平均法）](#s41) 的 group average，只是其中一簇只有 i 一个点）。

## Polythetic 方法逐步手算 { #sec-2-polythetic }

算法步骤：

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

### 第 0 步：找出最“不合群”的对象 { #s49 }

![L04 Slide 49](../assets/slides/L04/s049.jpg){ .slide loading=lazy }

7 个对象的距离矩阵（下三角）：

|   | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| **1** | 0 | | | | | | |
| **2** | 10 | 0 | | | | | |
| **3** | 7 | 7 | 0 | | | | |
| **4** | 30 | 23 | 21 | 0 | | | |
| **5** | 29 | 25 | 22 | 7 | 0 | | |
| **6** | 38 | 34 | 31 | 10 | 11 | 0 | |
| **7** | 42 | 36 | 36 | 13 | 17 | 9 | 0 |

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

最大值 26.0 属于对象 1（最“不合群”）→ 作为 A 的种子：**A = {1}，B = {2, 3, 4, 5, 6, 7}**。

!!! warning "易错点"
    - 平均时除以 $n-1=6$（不算自己到自己的 0），不是除以 7。
    - 下三角矩阵里对象 4 的 6 个距离：第 4 行的 30、23、21 加上第 4 列的 7、10、13；只看一行会漏数。

### 第 1 轮：算 Δ，把对象 3 移入 A { #s50 }
<span id="s51"></span><span id="s52"></span><span id="s53"></span>

![L04 Slide 52](../assets/slides/L04/s052.jpg){ .slide loading=lazy }

??? abstract "查看第 50–53 页原图（逐步展示）"
    ![L04 Slide 50](../assets/slides/L04/s050.jpg){ .slide loading=lazy }
    ![L04 Slide 51](../assets/slides/L04/s051.jpg){ .slide loading=lazy }
    ![L04 Slide 52](../assets/slides/L04/s052.jpg){ .slide loading=lazy }
    ![L04 Slide 53](../assets/slides/L04/s053.jpg){ .slide loading=lazy }

**完整手算表**（B = {2,3,4,5,6,7}，每个 $D(i,B)$ 除以 5）：

| i | $D(i,A)$ | $D(i,B)$ 的计算 | $D(i,B)$ | $\Delta_i$ |
|---|---|---|---|---|
| 2 | 10 | (7+23+25+34+36)/5 = 125/5 | 25.0 | 25.0 − 10 = **15.0** |
| 3 | 7 | (7+21+22+31+36)/5 = 117/5 | 23.4 | 23.4 − 7 = **16.4** |
| 4 | 30 | (23+21+7+10+13)/5 = 74/5 | 14.8 | 14.8 − 30 = −15.2 |
| 5 | 29 | (25+22+7+11+17)/5 = 82/5 | 16.4 | 16.4 − 29 = −12.6 |
| 6 | 38 | (34+31+10+11+9)/5 = 95/5 | 19.0 | 19.0 − 38 = −19.0 |
| 7 | 42 | (36+36+13+17+9)/5 = 111/5 | 22.2 | 22.2 − 42 = −19.8 |

最大 $\Delta$ 是 $\Delta_3=16.4>0$ → 把 3 移入 A：**A = {1, 3}，B = {2, 4, 5, 6, 7}**。

!!! info "直观理解"
    对象 2 的 Δ 也是正的（15.0），但每轮**只移一个**（Δ 最大的），移动后 A、B 成员变了，Δ 都要重算（下一轮 2 的 Δ 变成 21.0）。

!!! warning "易错点"
    - $D(i,B)$ 不包括 i 自己：B 有 6 个成员，所以除以 5，不是 6。
    - 每轮只移动 Δ 最大的**一个**对象，然后全部重算；不要一次把所有 Δ>0 的对象都移过去。

### 第 2 轮：把对象 2 移入 A { #s54 }
<span id="s55"></span><span id="s56"></span><span id="s57"></span>

![L04 Slide 56](../assets/slides/L04/s056.jpg){ .slide loading=lazy }

??? abstract "查看第 54–57 页原图（逐步展示）"
    ![L04 Slide 54](../assets/slides/L04/s054.jpg){ .slide loading=lazy }
    ![L04 Slide 55](../assets/slides/L04/s055.jpg){ .slide loading=lazy }
    ![L04 Slide 56](../assets/slides/L04/s056.jpg){ .slide loading=lazy }
    ![L04 Slide 57](../assets/slides/L04/s057.jpg){ .slide loading=lazy }

**完整手算表**

| i | $D(i,A)$，A={1,3} | $D(i,B)$，B 中其余 4 个 | $\Delta_i$ |
|---|---|---|---|
| 2 | (10+7)/2 = 8.5 | (23+25+34+36)/4 = 118/4 = 29.5 | **21.0** |
| 4 | (30+21)/2 = 25.5 | (23+7+10+13)/4 = 53/4 = 13.25 | −12.25 |
| 5 | (29+22)/2 = 25.5 | (25+7+11+17)/4 = 60/4 = 15.0 | −10.5 |
| 6 | (38+31)/2 = 34.5 | (34+10+11+9)/4 = 64/4 = 16.0 | −18.5 |
| 7 | (42+36)/2 = 39.0 | (36+13+17+9)/4 = 75/4 = 18.75 | −20.25 |

最大 $\Delta_2=21.0>0$ → 把 2 移入 A：**A = {1, 3, 2}，B = {4, 5, 6, 7}**。

（课件写 $D(4,B)=13.2$、$\Delta_4=-12.3$，是舍入值；考试写精确值。）2 的 Δ 从 15.0 涨到 21.0：3（$d_{23}=7$）去了 A，$D(2,A)$ 降到 8.5、$D(2,B)$ 升到 29.5。

### 第 3 轮：所有 Δ 为负，停止 { #s58 }
<span id="s59"></span><span id="s60"></span>

![L04 Slide 60](../assets/slides/L04/s060.jpg){ .slide loading=lazy }

??? abstract "查看第 58–60 页原图（逐步展示）"
    ![L04 Slide 58](../assets/slides/L04/s058.jpg){ .slide loading=lazy }
    ![L04 Slide 59](../assets/slides/L04/s059.jpg){ .slide loading=lazy }
    ![L04 Slide 60](../assets/slides/L04/s060.jpg){ .slide loading=lazy }

所有 Δ 都是负的，本次二分结束：*"All differences are negative. The process would continue on each subgroup separately."*

**完整手算表**

| i | $D(i,A)$，A={1,2,3} | $D(i,B)$，B 中其余 3 个 | $\Delta_i$（精确） | 课件 |
|---|---|---|---|---|
| 4 | (30+23+21)/3 = 74/3 ≈ 24.67 | (7+10+13)/3 = 10.0 | −14.67 | −14.7 |
| 5 | (29+25+22)/3 = 76/3 ≈ 25.33 | (7+11+17)/3 = 35/3 ≈ 11.67 | −41/3 ≈ −13.67 | −13.6 |
| 6 | (38+34+31)/3 = 103/3 ≈ 34.33 | (10+11+9)/3 = 10.0 | −24.33 | −24.3 |
| 7 | (42+36+36)/3 = 38.0 | (13+17+9)/3 = 13.0 | −25.0 | −25.0 |

**第一次分裂的结果**：**{1, 2, 3} | {4, 5, 6, 7}**（组内距离都小，组间距离 21～42 都大）。

!!! example "继续在两个子组里分裂"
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

## Monothetic 方法与卡方度量 { #sec-2-monothetic }

### Monothetic：二值属性数据 { #s62 }

![L04 Slide 62](../assets/slides/L04/s062.jpg){ .slide loading=lazy }

Monothetic 方法**通常用于数据由二值变量 (binary variables) 组成的情况**（0/1 表示有/没有某属性），每次只挑**一个**属性，按取 1 / 取 0 分成两组。例子：5 条记录，3 个二值属性 A、B、C：

| 记录 | A | B | C |
|---|---|---|---|
| 1 | 0 | 1 | 1 |
| 2 | 1 | 1 | 0 |
| 3 | 1 | 1 | 1 |
| 4 | 1 | 1 | 0 |
| 5 | 0 | 0 | 1 |

每个属性对应的候选划分：

| 按哪个属性分 | 取值 1 的组 | 取值 0 的组 |
|---|---|---|
| A | {2, 3, 4} | {1, 5} |
| B | {1, 2, 3, 4} | {5} |
| C | {1, 3, 5} | {2, 4} |

**该挑哪个属性来分？** 用卡方 (chi-square, χ²) 度量。

### 卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ² { #s63 }
<span id="s64"></span><span id="s65"></span>

![L04 Slide 65](../assets/slides/L04/s065.jpg){ .slide loading=lazy }

??? abstract "查看第 63–65 页原图（逐步展示）"
    ![L04 Slide 63](../assets/slides/L04/s063.jpg){ .slide loading=lazy }
    ![L04 Slide 64](../assets/slides/L04/s064.jpg){ .slide loading=lazy }
    ![L04 Slide 65](../assets/slides/L04/s065.jpg){ .slide loading=lazy }

!!! note "前置知识：2×2 列联表"
    对两个二值属性 X（列）和 Y（行），数一数每种取值组合出现的记录数：

    |  | X = 1 | X = 0 | 行合计 |
    |---|---|---|---|
    | **Y = 1** | a | b | a + b |
    | **Y = 0** | c | d | c + d |
    | **列合计** | a + c | b + d | N |

    a = 两个都为 1 的记录数；b = X 为 0、Y 为 1；c = X 为 1、Y 为 0；d = 两个都为 0；N = a + b + c + d = 记录总数。

**数出 AB 的四个格子**（列 = A，行 = B）：

| 记录 | (A, B) | 落在哪格 |
|---|---|---|
| 1 | (0, 1) | b（A=0, B=1） |
| 2 | (1, 1) | a |
| 3 | (1, 1) | a |
| 4 | (1, 1) | a |
| 5 | (0, 0) | d |

所以 a = 3，b = 1，c = 0，d = 1，N = 5。

**卡方公式与计算**

$$
\chi^2_{AB}=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)}
$$

分母四项分别是：$a+b=4$（B = 1 的记录数）、$a+c=3$（A = 1 的记录数）、$b+d=2$（A = 0 的记录数）、$c+d=1$（B = 0 的记录数）。代入：

$$
\chi^2_{AB}=\frac{(3\cdot1-1\cdot0)^2\cdot5}{4\cdot3\cdot2\cdot1}=\frac{9\cdot5}{24}=\frac{45}{24}=1.875
$$

（汇总表里记作 1.87。）

!!! note "前置知识：卡方统计量 χ²"
    衡量两个属性是否独立：期望个数 $E$ = 行合计 × 列合计 / N，

    $$
    \chi^2=\sum_{\text{4 cells}}\frac{(O-E)^2}{E}
    $$

    对 2×2 表化简后就是 $\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$（本例同样得 1.875）。

    - $\chi^2=0$：$ad=bc$，两属性独立（知道 A 对猜 B 没帮助）。
    - $\chi^2$ 越大：两属性关联越强。两列完全相同（b = c = 0）时 $\chi^2=\frac{(ad)^2N}{a\cdot a\cdot d\cdot d}=N$，达到最大值 N；两列完全相反（a = d = 0）时同样等于 N（负相关也算强关联，因为平方去掉了符号）。
    - 公式对两个属性对称：$\chi^2_{AB}=\chi^2_{BA}$（交换行列只是把 b、c 互换，分子分母都不变）。

!!! warning "易错点"
    - 课件的表是“**列 = A，行 = B**”，所以 b 是 A = 0、B = 1（不是 A = 1、B = 0）。好在公式里 b、c 地位对称，弄反了 χ² 也不变；但 a（都为 1）和 d（都为 0）不能弄错。
    - 分子是 $(ad-bc)^2$ 再**乘 N**，别漏掉 N。

### 计算 AC、BC 的 χ² 并按属性求和 { #s66 }

![L04 Slide 66](../assets/slides/L04/s066.jpg){ .slide loading=lazy }

汇总表，并对每个属性把“它参与的所有 χ²”加起来：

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

**逐项手算**（a = 都为 1，b = X 为 0 且 Y 为 1，c = X 为 1 且 Y 为 0，d = 都为 0）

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

!!! info "为什么要把一个属性的 χ² 加起来？"
    $\chi^2_{AB}+\chi^2_{AC}$ 衡量属性 A 和**所有其他属性**的总关联程度；按关联最强的属性切分后，组内其它属性也最整齐（最同质）。所以选**总和最大**的属性来切。

!!! quote "2026 课上老师补充（23 Sept）"
    χ² = 两个属性之间的相关程度（“if $\chi^2_{AB}$ is larger, A and B are more correlated”）。e.g. 1：记录 (1,1), (1,1), (0,0), (0,0)，a = 2，b = c = 0，d = 2，$\chi^2=\frac{(2\cdot2-0\cdot0)^2\cdot4}{2\cdot2\cdot2\cdot2}=\frac{64}{16}=4$（= N，最大，very correlated）；e.g. 2：(1,0), (0,1), (1,1), (0,0)，a = b = c = d = 1，$ad-bc=0$，$\chi^2=0$（independent）。老师说属性得分是“avg. correlation”，与求和只差常数因子，选出的属性相同。

### 选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\} { #s67 }

![L04 Slide 67](../assets/slides/L04/s067.jpg){ .slide loading=lazy }

*"We choose attribute A for dividing the data into two groups. {2, 3, 4}, and {1, 5}"*

- A 的总和 4.09 > C 的 3.05 > B 的 2.70 → 选 **A**。
- A = 1 的记录：2、3、4 → 一组；A = 0 的记录：1、5 → 另一组。

验证“切得好不好”：{2, 3, 4} 中 B 全为 1；{1, 5} 中 C 全为 1 —— 切完后组内其它属性确实更一致了。

!!! example "之后怎么继续"
    和 polythetic 一样，接下来对每个子组**分别**重复“算 χ² → 选属性 → 一分为二”。

    - {1, 5}：A 都是 0、C 都是 1，只有 B 不同（1 和 0）→ 只能按 B 切成 {1} 和 {5}。
    - {2, 3, 4}：A、B 都是 1，只有 C 不同 → 按 C 切成 {3}（C = 1）和 {2, 4}（C = 0）；记录 2 和 4 三个属性完全相同，任何属性都分不开它们。
    - 子组里某属性取值全相同时列联表有整行/整列为 0，分母为 0：EX03 官方解答把 χ² 记作 ∞，并按题目给出的属性顺序打破平局。

!!! tip "考点"
    - EX03 Q2：4 条记录 × 3 个二值属性，*"use monothetic approach to perform hierarchical clustering ... If there is any tie for choosing the attributes, we choose the attributes in the order: A, B and C. Draw the dendrogram (without specifying the distance metric)."* 那题第一步 B 和 C 的和平手（都是 5.33），按顺序选 B —— 平局处理是得分点。
    - 标准答法（English）：*"For each pair of attributes X and Y, build the 2×2 contingency table and compute $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$. For each attribute, sum the χ² values with all other attributes. Choose the attribute with the largest sum and divide the data into two groups according to whether the attribute value is 1 or 0. Repeat on each group."*
    - 本例答案：$\chi^2_{AB}=1.875$，$\chi^2_{AC}\approx2.22$，$\chi^2_{BC}\approx0.83$；A: 4.09，B: 2.70，C: 3.05 → choose A → {2, 3, 4} and {1, 5}。

### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q2：卡方 monothetic 分裂法 { #EX26-23Sept-2 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Divisive Methods（分裂法）](#s47)、[Monothetic：二值属性数据](#s62)、[卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ²](#s63)、[计算 AC、BC 的 χ² 并按属性求和](#s66)、[选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\}](#s67)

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
    **思路**：每对属性建 2×2 列联表算 χ²；属性得分 = 它和其他属性的 χ² 之和；选得分最大的属性（平局按 A、B、C 的顺序），按取 1 / 取 0 一分为二；再对每组重复。

    **Step 1：三张列联表**（a = 两者都为 1，d = 两者都为 0）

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

    $$
    \chi^2_{AB}=\frac{(2\times1-1\times0)^2\times4}{(2+0)(2+1)(1+1)(1+0)}=\frac{16}{12}=1.33
    $$

    $$
    \chi^2_{AC}=\frac{(1\times0-1\times2)^2\times4}{(1+1)(1+2)(1+0)(2+0)}=\frac{16}{12}=1.33,\qquad
    \chi^2_{BC}=\frac{(0\times0-2\times2)^2\times4}{(0+2)(0+2)(2+0)(2+0)}=\frac{64}{16}=4
    $$

    官方：$\chi^2_{AB}=1.33$，$\chi^2_{AC}=1.33$，$\chi^2_{BC}=4$。

    **Step 3：每个属性的得分**

    - For attribute A：$\chi^2_{AB}+\chi^2_{AC}=2.66$
    - For attribute B：$\chi^2_{AB}+\chi^2_{BC}=5.33$ ← **choose B**
    - For attribute C：$\chi^2_{AC}+\chi^2_{BC}=5.33$

    B 和 C 并列最大（5.33），按平局规则 “in the order: A, B and C” **选 B**。

    **Step 4：按 B 分组**：B = 1 的记录 → {1, 2}；B = 0 的记录 → {3, 4}。官方：*We divide the data into 2 groups: {1, 2} and {3, 4}.*

    **第二层**（官方直接分成单点；历年参考解答）：{1, 2} 三个属性完全一样，每张列联表分母为 0，χ² 记作 **∞**，直接分成 {1}、{2}；{3, 4} 也都记作 **∞**，三属性平局按顺序取 A，把 3（A = 1）和 4（A = 0）分开。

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

    **考场标准答法（English）**

    *Contingency tables (over records 1–4): AB: a=2, b=0, c=1, d=1; AC: a=1, b=1, c=2, d=0; BC: a=0, b=2, c=2, d=0. Using $\chi^2=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ with N = 4: $\chi^2_{AB}=1.33$, $\chi^2_{AC}=1.33$, $\chi^2_{BC}=4$. Scores: A: 1.33 + 1.33 = 2.66; B: 1.33 + 4 = 5.33; C: 1.33 + 4 = 5.33. B and C tie, so by the order A, B, C we choose B and divide the data into {1, 2} (B = 1) and {3, 4} (B = 0). Then each group is divided into single records, giving the dendrogram above.*

!!! warning "易错点"
    - **平局规则是得分点**：B 和 C 都是 5.33，必须写明 “B and C tie; by the given order we choose B”。
    - **格子别放错**：a 是“两个都为 1”、d 是“两个都为 0”，这两个不能弄错；b、c 互换不影响结果（公式里对称）。
    - 分子是 $(ad-bc)^2$ 再**乘 N**，N 是当前这一组的记录数（第一层是 4）。
    - 题目说 “without specifying the distance metric”，树状图不用标距离，但分裂的层次结构要画对。

## 本章知识点速查 { #summary }

### 公式表

| 内容 | 公式 |
|---|---|
| 欧氏距离 | $d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$ |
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

- **Original k-means**：猜初始均值（常用随机选 k 个样本）→ 重复「所有点分给最近均值；每簇用簇内平均替换 $\mathbf{m}_i$」直到均值不变。
- **Sequential k-means**：计数置 0；每来一个 x，找最近 $\mathbf{m}_i$，$n_i$ 加 1，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ = 已分到该簇样本的平均（第一个样本覆盖初值）。
- **Forgetful**：$1/n_i$ 换成常数 a；第 k 个样本权重 $a(1-a)^{n-k}$ 指数衰减，权重和为 1；$\mathbf{m}_0$ 最终被遗忘，适合簇中心漂移 (drift)。
- **Agglomerative**：每点一簇 → 重复“找距离矩阵最小值 → 合并这两簇 → 按所选 linkage 更新新簇那一行” → 直到只剩一簇；每次合并的距离就是树状图上的高度。
- **Polythetic divisive**：选 $D(i,*)$ 最大的对象作为 A 的第一个成员 → 每轮对 B 中各对象算 $\Delta_i=D(i,B)-D(i,A)$，把 Δ 最大且为正的移入 A → 全部 Δ ≤ 0 时停止 → 对两个子组递归。
- **Monothetic divisive**：对每对属性算 2×2 列联表和 χ² → 每个属性把它参与的 χ² 相加 → 选总和最大的属性 → 按该属性取 1 / 取 0 分成两组 → 对子组递归。

### 本章例子结果速查

| 例子 | 结果 |
|---|---|
| 5 点矩阵 · single linkage | 合并高度 2.0、3.0、4.0、5.0：(12)、(45)、(3 45)、全部 |
| 5 点矩阵 · complete linkage | 合并高度 2.0、3.0、5.0、10.0（树形与 single 相同） |
| 5 点矩阵 · group average | 合并高度 2.0、3.0、4.5、7.83 |
| 7 对象 · polythetic | A 依次加入 1 → 3 → 2，第一次分裂 {1,2,3} 与 {4,5,6,7} |
| 5 记录 · monothetic | χ²：AB 1.875，AC 2.22，BC 0.83；A 4.09 最大 → {2,3,4} 与 {1,5} |

### 关键英文定义（考场可直接用）

- **Clustering**: grouping data objects so that objects in the same cluster are similar and objects in different clusters are dissimilar。用途：clustering for utility（summarization, compression）与 clustering for understanding（biology, psychology and medicine, business, network, software）。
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
