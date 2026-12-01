# L03 · 聚类 (Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q4(a)](../papers/final-2019.md#q4a) · [2020 Q3 Version A](../papers/final-2020.md#q3-va) · [2020 Q3 Version B](../papers/final-2020.md#q3-vb) · [2020 Q5(a)](../papers/final-2020.md#q5a)

## 聚类问题与动机 { #sec-1-clustering-motivation }

### 什么是聚类 (Clustering) { #s2 }

![L03 Slide 2](../assets/slides/L03/s002.jpg){ .slide loading=lazy }

!!! tip "考点"
    - *What is clustering?* → *Clustering is to group a set of data objects into clusters such that objects in the same cluster are similar to one another (high intra-cluster similarity) and objects in different clusters are dissimilar (low inter-cluster similarity). It is unsupervised: no class labels are given.*
    - *Classification is supervised (training data have class labels); clustering is unsupervised.*

!!! quote "2026 课上老师补充（16 Sept）"
    Human $(\text{N},2,0)$、Dog $(\text{Y},4,1)$、Cat $(\text{Y},4,1)$、King Kong $(\text{N},2,0)$（Pet, No. of legs, No. of tails）→ {Human, King Kong}、{Dog, Cat}。Pet 是类别型特征，不能求平均，k-means 要求数值特征（见 [历年作业 HW1 Q8](#PHW1-Q8)）。

### 为什么要聚类：实用目的 (Clustering for Utility) { #s3 }

![L03 Slide 3](../assets/slides/L03/s003.jpg){ .slide loading=lazy }

- **Summarization**：用少数簇（均值 + 人数）代表整体数据。
- **Compression**：每个点只存簇编号，另存簇中心表（codebook）；有损。

### 为什么要聚类：理解数据 (Clustering for Understanding) { #s4 }

![L03 Slide 4](../assets/slides/L03/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Give some applications of clustering*：挑 2–3 个领域各写一句，如 *In business, clustering groups customers with similar purchasing behaviour for targeted marketing.*

## K-means 聚类 { #sec-1-k-means }

### K-means 的基本设定 (K-mean Clustering) { #s6 }

![L03 Slide 6](../assets/slides/L03/s006.jpg){ .slide loading=lazy }

最近均值规则（$k$ 已知，$k<n$）：

$$
\mathbf{x}\in C_i\iff d(\mathbf{x},\mathbf{m}_i)=\min_{1\le j\le k}d(\mathbf{x},\mathbf{m}_j)
$$

!!! tip "考点"
    *Given $n$ data points and the number of clusters $k$, k-means represents each cluster by its mean, and assigns each point to the cluster whose mean is nearest to it.*

### K-means 算法流程 (Procedure for finding k-means) { #s7 }

![L03 Slide 7](../assets/slides/L03/s007.jpg){ .slide loading=lazy }

猜 $k$ 个初始均值 → 用当前均值把**所有**点分给最近均值 → 重算每个 $\mathbf{m}_i$ → 重复直到均值不变。

!!! tip "考点（2026 HW1 Q3 这类题的答题规范）"
    - 每轮写出各簇的点和新均值；最后写 “The means do not change, so the algorithm stops.”
    - 最终答案列出 **each final cluster: its mean and all its data points**（官方格式）。
    - 比较距离只需比**平方距离**。

!!! warning "易错点"
    - 用本轮旧均值给**所有**点分配完再统一更新；分一个点改一次均值是 sequential k-means。
    - 均值保留分数或足够小数位，过早四舍五入可能分错边界点。

### K-means 图解：k=2 的完整迭代 { #s8 }

![L03 Slide 8](../assets/slides/L03/s008.jpg){ .slide loading=lazy }

!!! example "手算演示：把整张图完整算一遍"
    10 个点 $(3,8),(4,7),(3,6),(4,5),(3,4),(5,1),(5,5),(7,4),(8,5),(7,3)$（左上图一点画在 $(7,5)$，后四幅图为 $(7,4)$，按 $(7,4)$ 算），初始均值约 $(1,3.2)$、$(8.9,4.2)$。

    - 第 1 轮：$C_1=\{(3,8),(4,7),(3,6),(4,5),(3,4),(5,1)\}$，$C_2=\{(5,5),(7,4),(8,5),(7,3)\}$ → $\mathbf{m}_1=\left(\frac{22}{6},\frac{31}{6}\right)\approx(3.67,5.17)$，$\mathbf{m}_2=(6.75,4.25)$。
    - 第 2 轮：$(5,5)$ 换到 C1，$(5,1)$ 换到 C2 → $\mathbf{m}_1=\left(\frac{11}{3},\frac{35}{6}\right)\approx(3.67,5.83)$，$\mathbf{m}_2=(6.75,3.25)$。
    - 第 3 轮：分配不变，均值不变，停止。

    **最终结果**：Cluster 1：$(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)$，mean $=(3.67,5.83)$；Cluster 2：$(5,1),(7,4),(8,5),(7,3)$，mean $=(6.75,3.25)$。

### K-means 的初始化 (Initialization of k-means) { #s9 }

![L03 Slide 9](../assets/slides/L03/s009.jpg){ .slide loading=lazy }

!!! tip "考点"
    *k-means is sensitive to the initial guess of the means; it may converge to a suboptimal (local optimum) partition. Solution: run k-means several times with different sets of initial means and keep the best result (e.g., the one with the smallest sum of squared errors).*

### K-means 的缺点 (Disadvantages of k-means) { #s10 }

![L03 Slide 10](../assets/slides/L03/s010.jpg){ .slide loading=lazy }

1. **bad initial guess → 空簇**：没有点分给某个 $\mathbf{m}_i$，实际少于 $k$ 个簇。
2. **$k$ not user-friendly**：须事先给出 $k$（层次聚类不需要）。

!!! tip "考点（2026 HW1 Q3(b) 官方答案的写法）"
    *Advantages:* (1) It is easy to implement. (2) It is easy to understand.

    *Disadvantages:* (1) It is difficult to determine the value of $k$ because we do not know how many clusters there are. (2) k-means is sensitive to the initial guess of the means.

    *Suggestions:* (i) Try different values of $k$ and adopt the most suitable value of $k$. (ii) Try different possible sets of initial guesses.

!!! warning "易错点"
    $k$ 越大总距离越小（$k=n$ 时为 0），误差最小不能单独作为选 $k$ 的标准（见 [2026 HW1 Q5(a)](#HW26-1-Q5a)）。

!!! quote "2026 课上老师补充（16 Sept）"
    **goodness of clustering** = avg. dist. bet. a point and its nearest mean（越小越好）。同一数据三组初始均值：左右两团 **7.2**（正确）；上下两横条 **19.9**（suboptimal partition）；一个均值没分到点（空簇）**20.1** → 多试几组初值，取 goodness 最小者。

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
    **(a)(i)** 初始 $m_1=(10,1)$，$m_2=(10,30)$，比较平方距离。第 1 轮：$x_1$–$x_7$ 都更近 $m_1$（如 $x_1$：106 vs 425），$x_8$ → C2；更新 $m_1=\left(\frac{65}{7},\frac{67}{7}\right)\approx(9.2857,9.5714)$，$m_2=(10,30)$。第 2 轮分配不变，**停止**。

    **(a)(ii)** 初始 $m_1=(3,10)$，$m_2=(15,10)$。第 1 轮：$C_1=\{x_2,x_4,x_6\}$，$C_2=\{x_1,x_3,x_5,x_7,x_8\}$（$x_7$：130 vs 106）；$m_1=\left(\frac73,\frac{31}{3}\right)\approx(2.33,10.33)$，$m_2=(13.6,13.2)$。第 2 轮：$x_7$ 换到 C1（$\frac{1313}{9}\approx145.89<161.8$），其余不变；$m_1=(4.25,8)$，$m_2=(14.5,16.25)$。第 3 轮分配不变，**停止**。

    **(a)(iii)** 初始 $(10,1)$、$(10,30)$、$(3,10)$。第 1 轮：$C_1=\{x_1,x_3,x_5,x_7\}$（$x_3$：146 vs 148，只差 2），$C_2=\{x_8\}$，$C_3=\{x_2,x_4,x_6\}$；$m_1=(14.5,9)$，$m_2=(10,30)$，$m_3\approx(2.33,10.33)$。第 2 轮分配不变，**停止**。

    **(a)(iv)** 初始 $(10,1)$、$(10,30)$、$(3,10)$、$(15,10)$。第 1 轮：$C_1=\{x_7\}$，$C_2=\{x_8\}$，$C_3=\{x_2,x_4,x_6\}$，$C_4=\{x_1,x_3,x_5\}$；$m_4=\left(16,\frac{35}{3}\right)\approx(16,11.6667)$。第 2 轮分配不变，**停止**。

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
    **第 1 部分：No（官方）**

    *No. This is because this algorithm terminates when k is equal to the total number of data points. In this case, $e_k$ is equal to 0. Even if k is larger, $e_k$ is also equal to 0 and thus $e_k$ converges. The value k is not what we desire because we want to group "similar" points.*

    **第 2 部分：改进算法（官方）**

    *We define S(p) for a data point p as $S(p)=(b-a)/\max(a,b)$, where a is the mean intra-cluster distance (from p to other points in the same cluster) and b is the mean nearest-cluster distance (from p to all the points in the "nearest cluster" that p is not part of), which can also be thought as a type of inter-cluster distance. S(p)=0 if p is the only one point in the its cluster. The "nearest cluster" of p is set to the one with the smallest mean distance from p to all the points in it. It is also called Silhouette Coefficient. Let $d_k$ be the average Silhouette Coefficient over all data points.*

    *Alg:*

    - *a. First, compute $d_k$.*
    - *b. We change Step 4 from $e_k$ to $d_k$.*
    - *c. We change Step 5 to the following: We repeat Step 3 to Step 4 for different possible values of k and obtain the corresponding values of $d_k$.*
    - *d. We find the k s.t. $d_k$ is maximized.*

    **第 3 部分：为什么更好（官方理由）**

    1. **$k$ 比真实簇数大**：真实簇被多个均值瓜分，近邻点被分到不同组，“最近的别的簇”离得很近 → $b$ 小 → $d_k$ 小。
    2. **$k$ 比真实簇数小**：多个真实簇共用一个均值。
        - **Case 1**（3 个真实簇，$k=2$，中间的 Cluster 2 被劈成两半）：*when k=2, cluster 2 is split into group 1 and group 2. It is easy to see that $d_k$ is small since the inter-cluster distance b is small and the intra-cluster distance a is large.*
        - **Case 2**（4 个真实簇，$k=2$ 时每组含两个相距较远的簇，$a$ 大；$k=4$ 时 $a$ 变小，$d_4>d_2$）：*Obviously, $d_k$ in this case is larger because its intra-cluster a is smaller.*

    官方结论：*In conclusion, if we find k s.t. $d_k$ is maximized, we can find a good value for the number of clusters.*

    **考场标准答法（English）**

    *No. $e_k$ never increases as k increases, and $e_k=0$ when k equals the number of data points (each point is its own center), and it stays 0 for larger k. So the rule only "converges" when k reaches n, which puts every point in its own cluster instead of grouping similar points.*

    *Better method: for each point p, define the silhouette coefficient $S(p)=(b-a)/\max(a,b)$, where a is the mean distance from p to the other points in its cluster and b is the mean distance from p to the points of its nearest other cluster ($S(p)=0$ if p is alone in its cluster). Let $d_k$ be the average of $S(p)$ over all points. Run k-means for different values of k, compute $d_k$, and return the k that maximizes $d_k$. It is better because if k is too large, a real cluster is split, b becomes small and $d_k$ is small; if k is too small, different clusters are merged, a becomes large and $d_k$ is small. $d_k$ is maximized when k matches the real number of clusters.*

### ✍️ 练习 · 历年作业 HW1 Q8 · 只有类别属性时怎样用 k-medoids { #PHW1-Q8 }

<span class="src src-hwpast">历年作业 HW1 Q8</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[K-means 算法流程 (Procedure for finding k-means)](#s7)

!!! question "题目（原文）"
    (a) In class, we learnt k-means where the center of each cluster is the "average" or "mean" of all data points assigned to this cluster. k-medoids is exactly the same as k-means except that the center of each cluster is defined to be one of the data points assigned to this cluster which has the minimum average distance between this point and another point assigned to this cluster.

    One disadvantage of method k-medoids is that all data points given are based on numeric attributes only.

    The major principle of k-medoids is to find the closest center for each data point and update the center of each cluster with all points assigned to this cluster iteratively.

    Consider that the data points have only categorical attributes. We would like to adopt the major principle of k-medoids for clustering on these data points. Please write down how you adapt this k-medoids method for this purpose.

??? success "分步解析与答案"
    **官方答案**

    *We could define a distance function $dist_i(.,.)$ between any 2 possible values for each categorical attribute i where the distance value is smaller whenever these 2 values are similar. For example, the distance between "Hong Kong" and "Macau" is smaller than the distance between "Hong Kong" and "New York".*

    *The distance between a point $(a_1,a_2,\dots,a_d)$ and another point $(b_1,b_2,\dots,b_d)$ is defined to be*

    $$
    \sum_{i=1}^{d}dist_i(a_i,b_i)^2 .
    $$

    *Then, we could adopt the major principle of k-medoids.*

    **考场标准答法（English）**

    *For each categorical attribute i, define a distance function $dist_i(\cdot,\cdot)$ between any two possible values, which is smaller when the two values are more similar (e.g., dist("Hong Kong", "Macau") < dist("Hong Kong", "New York")). Define the distance between two points $(a_1,\dots,a_d)$ and $(b_1,\dots,b_d)$ as $\sum_{i=1}^{d}dist_i(a_i,b_i)^2$. Since a medoid is an actual data point, k-medoids only needs pairwise distances and never computes a mean, so we can then apply the major principle of k-medoids directly: assign each point to its closest medoid, and update the medoid of each cluster to the point with the minimum average distance to the other points in the cluster, iteratively.*

## 顺序 K-means { #sec-1-sequential-k-means }

### 为什么需要顺序 K-means (Sequential k-Means Clustering) { #s12 }

![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

每次用一个样本更新均值，适合样本陆续到达、想在看到全部样本前就聚类；只需保存 $k$ 个均值和 $k$ 个计数。

### 顺序 K-means 算法 (Sequential k-Means Clustering) { #s13 }

![L03 Slide 13](../assets/slides/L03/s013.jpg){ .slide loading=lazy }

无收敛条件；每个样本**只分配一次**，只更新最近的均值；$\mathbf{m}_i$ 恰为已分到簇 $i$ 的样本的平均。

!!! tip "考点：original 与 sequential 的结果一定相同吗？（历年 HW A06(c)）"
    **No.** sequential 每个样本只在到达时分配一次、不再重新分配，结果依赖到达顺序；original 反复重新分配所有点直到稳定。

!!! quote "2026 课上老师补充（16 Sept）"
    - 原始 k-means 每来一个新点要对全部数据重新迭代（“~10 mins”）；顺序 k-means 只更新最近的**一个**均值（“1 sec”），每簇只记 $m_i$ 和 $n_i$。
    - $n_1$ 从 0 开始，**先加 1 再更新**：第一个点 $m_1\leftarrow x_1$（初值被覆盖）；第二个点 $m_1\leftarrow\frac{x_1+x_2}{2}$。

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

    **考场标准答法（English）**

    *By definition, $m_i(t-1)=\frac{x_1+\dots+x_{t-1}}{t-1}$, so $x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$. Then*

    $$
    m_i(t)=\frac{x_1+\dots+x_{t-1}+x_t}{t}=\frac{(t-1)\,m_i(t-1)+x_t}{t}=\frac{t\,m_i(t-1)-m_i(t-1)+x_t}{t}=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr).
    $$

    *Hence the sequential update keeps $m_i$ equal to the exact mean of the examples assigned to cluster i so far.*

!!! warning "易错点"
    $\frac{1}{t}$ 里的 $t$ 是**加上新点之后**的点数；“$x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$”要写出并注明 “by $(*)$”。

### ✍️ 练习 · 历年作业 HW1 Q6(c) · 原始 k-means 与顺序 k-means 的结果一定相同吗？ { #PHW1-Q6 }

<span class="src src-hwpast">历年作业 HW1 Q6</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 算法流程 (Procedure for finding k-means)](#s7)、[为什么需要顺序 K-means (Sequential k-Means Clustering)](#s12)、[顺序 K-means 算法 (Sequential k-Means Clustering)](#s13)

(a)(b) 见 [2026 HW1 Q3](#HW26-1-Q3)。

!!! question "题目（原文）"
    Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(15, 10), x<sub>2</sub>: (3, 10), x<sub>3</sub>: (15, 12), x<sub>4</sub>: (3, 14), x<sub>5</sub>: (18, 13), x<sub>6</sub>: (1, 7), x<sub>7</sub>: (10, 1), x<sub>8</sub>: (10, 30)

    Consider algorithm k-means.

    (c) In class, we learnt "original k-means clustering" and "sequential k-means clustering". We knew that "sequential k-means clustering" is used when we acquire data points over a period of time, and we want to start clustering before we have seen all data points. Assume that each of these two clustering methods start with the same initial means. Let O<sub>1</sub> be the output (i.e., the clustering result) of "original k-means clustering" and O<sub>2</sub> be the output (i.e., the clustering result) of "sequential k-means clustering". Is it always true that O<sub>1</sub> is equal to O<sub>2</sub>? If yes, please elaborate it briefly. If no, please give an example showing that O<sub>1</sub> is not equal to O<sub>2</sub> and illustrate it.

??? success "分步解析与答案"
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

    **为什么**：Original 反复多轮后两个均值移到左、右块中心；sequential 中到达顺序 1（左上）、2（左下）、3（右上）、4（右下）……一上一下交替，均值很快变成“顶部中间”“底部中间”，早期分配**永不撤销** → “上下”两簇。

    **考场标准答法（English）**

    *No. Original k-means repeatedly reassigns all data points and recomputes all means until no mean changes, while sequential k-means assigns each point only once, when it arrives, updates only the nearest mean, and never reassigns earlier points; its result also depends on the arrival order. Example: k = 2, initial means 0 and 20, and the points 9, 11, 1, 19 arrive in this order. Original k-means gives {1, 9} and {11, 19} (means 5 and 15). Sequential k-means assigns 9, 11 and 1 to the first mean (which moves 0 → 9 → 10 → 7) and 19 to the second, giving {1, 9, 11} and {19}. Hence O<sub>1</sub> ≠ O<sub>2</sub>.*

!!! warning "易错点"
    不要答 “Yes, because the sequential update gives the exact mean”：均值精确，但**分配本身**可能不同；必须给出具体例子及两种方法各自的结果。

## 遗忘式顺序 K-means { #sec-1-forgetful-k-means }

### 遗忘式顺序 K-means 算法 (Forgetful Sequential k-means) { #s15 }

![L03 Slide 15](../assets/slides/L03/s015.jpg){ .slide loading=lazy }

步长 $\frac{1}{n_i}$ 换成**常数** $a$（$0<a<1$），不需要计数：

$$
\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\,\mathbf{x}
$$

### 均值是指数衰减的加权平均 (Forgetful Sequential k-means) { #s16 }

![L03 Slide 16](../assets/slides/L03/s016.jpg){ .slide loading=lazy }

$$
m_n=(1-a)^n m_0+a\sum_{k=1}^{n}(1-a)^{n-k}x_k
$$

!!! tip "考点"
    可能要求推导公式，或给定 $a$、$m_0$ 和样本序列算 $m_n$ 及各权重。*$m_n$ is a weighted average of the initial mean and the examples assigned to the cluster; the weight of example $x_k$ is $a(1-a)^{n-k}$, which decreases exponentially with its age $n-k$.*

### 手写推导：数学归纳法证明 { #s17 }

![L03 Slide 17](../assets/slides/L03/s017.jpg){ .slide loading=lazy }

$$
\begin{aligned}
m_{n-1}&=(1-a)^{n-1}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-1-k}x_k\\
m_n&=(1-a)\,m_{n-1}+a\cdot x_n\\
&=(1-a)^{n}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-k}x_k+a\,x_n\\
&=(1-a)^{n}m_0+a\left[\sum_{k=1}^{n}(1-a)^{n-k}x_k\right]
\end{aligned}
$$

基础情形 $n=0$：右边 $=m_0$。归纳步：$a\,x_n=a(1-a)^{n-n}x_n$ 即求和中 $k=n$ 项。

!!! tip "考点"
    *By induction on $n$. Base case: … Inductive step: assume the formula holds for $n-1$; since $m_n=(1-a)m_{n-1}+a x_n$, substituting the hypothesis gives …*

### 遗忘的含义与适用场景 (Forgetful Sequential k-means) { #s18 }

![L03 Slide 18](../assets/slides/L03/s018.jpg){ .slide loading=lazy }

!!! tip "考点"
    *When should we use forgetful sequential k-means?* → *When data arrive over time and the nature of the problem changes over time so that the cluster centres drift; recent examples get more weight and the initial mean is eventually forgotten. It is also simple to implement (no counts needed).*

!!! quote "2026 课上老师补充（18 Sept）"
    普通平均 $\frac{x_1+x_2+x_3}{3}$：$w_1=w_2=w_3=\frac13$（original / sequential）；forgetful：$w_1<w_2<w_3$，新点 $x_4$ 到来后每个旧点权重**再缩小一个因子**（老师用 $(\frac15)^k$ 示意，未归一化，精确权重为 $a(1-a)^{n-k}$）。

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
    **第 1 步：数值例子**（$a=0.8$，$n=3$）

    $$
    m_3=0.2^3\,m_0+0.8\sum_{k=1}^{3}0.2^{3-k}\,x_k=\underbrace{0.2^3}_{W_0}\cdot m_0+\underbrace{0.8\cdot0.2^2}_{W_1}\,x_1+\underbrace{0.8\cdot0.2^1}_{W_2}\,x_2+\underbrace{0.8\cdot0.2^0}_{W_3}\,x_3
    $$

    $W_0=0.008$，$W_1=0.032$，$W_2=0.16$，$W_3=0.8$，和为 1。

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

    **考场标准答法（English）**

    *Each update gives $m_n=m_{n-1}+a(x_n-m_{n-1})=(1-a)m_{n-1}+a x_n$, call it $(*)$. Applying $(*)$ repeatedly with n replaced by n−1, n−2, …, we get*

    $$
    m_n=(1-a)^2m_{n-2}+(1-a)a\,x_{n-1}+a\,x_n=\dots=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}a\,x_k .
    $$

    *Hence $m_n$ is a weighted average of $m_0$ and the examples, and the weight $(1-a)^{n-k}a$ of $x_k$ decreases exponentially with its age $n-k$, so the initial value $m_0$ (weight $(1-a)^n$) is eventually forgotten.*

!!! warning "易错点"
    第 $n$ 次更新用 $x_n$；$k$ 是哑变量，不能写到求和号外（手写推导就把 $a\,x_n$ 误写成了 $a\,x_k$）。

## 层次聚类与树状图 { #sec-1-hierarchical-dendrogram }

### 层次聚类的两大类 (Hierarchical Clustering Methods) { #s20 }

![L03 Slide 20](../assets/slides/L03/s020.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Agglomerative: start with each data point as a single cluster and successively merge the two closest clusters until one cluster remains. Divisive: start with all data in one cluster and successively split clusters into finer groups.*

### 树状图 (Dendrogram) { #s21 }

![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }

横轴 Distance **右端为 0、向左增大**；竖线横坐标 = 两簇合并时的距离。在阈值处竖切：要 $k$ 个簇即撤销最顶上的 $k-1$ 次合并。

!!! tip "考点"
    - **2020 Final Q5(a)**：同形树状图（叶子从上到下 c, d, e, b, a），分两簇 → 撤销约 5.0 处的合并，得 $\{c,d,e\}$、$\{a,b\}$。
    - **2019 Final Q4(a)**：已知 $\{a,b\}$、$\{c,d,e\}$ 相距 5.0，$D(\{c,d\},\{e\})=4.0$、$D(\{c\},\{d\})=3.0$、$D(\{a\},\{b\})=2.0$，能否画树状图？官方：**No**。不知道 $c,d,e$ 内部谁先合并，还需 $D(\{c\},\{e\})$ 和 $D(\{d\},\{e\})$。
    - “specify the distance metric in the dendrogram” = 在横轴标出每次合并的距离。

!!! quote "2026 课上老师补充（18 Sept）"
    组内合并距离都小、最后一次合并距离特别大 → 天然 **2 个簇**。在相邻两次合并距离差距最大处切，往往得到自然簇数。

## 单链接 (Single Linkage) { #sec-1-single-linkage }

### 簇间距离的五种定义 (Distance) { #s22 }

![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

### 单链接的定义 (Single Linkage) { #s23 }

![L03 Slide 23](../assets/slides/L03/s023.jpg){ .slide loading=lazy }

最近邻技术 (nearest neighbor technique)；合并 $A$、$B$ 后只需更新新簇那一行：

$$
D_{\text{single}}(A,B)=\min_{a\in A,\,b\in B}d(a,b),\qquad D_{\text{single}}(C,A\cup B)=\min\left(D_{\text{single}}(C,A),\,D_{\text{single}}(C,B)\right)
$$

!!! tip "考点"
    *Single linkage (nearest neighbour): the distance between two clusters is the distance between the closest pair of data points, one from each cluster: $D(A,B)=\min_{a\in A,b\in B}d(a,b)$.*

### 单链接例子 第 1 步：合并 1 和 2 { #s24 }
<span id="s25"></span>

![L03 Slide 24](../assets/slides/L03/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 25 页原图（过渡页）"
    ![L03 Slide 25](../assets/slides/L03/s025.jpg){ .slide loading=lazy }

!!! example "第 1 步手算"
    最小 $d(1,2)=2.0$ → (12) @2.0；$D((12),3)=\min(6,5)=5$，$D((12),4)=\min(10,9)=9$，$D((12),5)=\min(9,8)=8$，其余照抄。

!!! warning "易错点"
    - 只重算新簇那一行，其余照抄。
    - 第一次合并与 linkage 无关（单点簇之间只有一对点），但更新后的矩阵不同。

### 单链接例子 第 2 步：合并 4 和 5 { #s26 }
<span id="s27"></span>

![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（过渡页）"
    ![L03 Slide 27](../assets/slides/L03/s027.jpg){ .slide loading=lazy }

!!! example "第 2 步手算"
    最小 $d(4,5)=3.0$ → (45) @3.0；$D((12),(45))=\min(9,8)=8$，$D(3,(45))=\min(4,5)=4$。

### 单链接例子 第 3 步：3 并入 (4 5) { #s28 }
<span id="s29"></span>

![L03 Slide 28](../assets/slides/L03/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（过渡页）"
    ![L03 Slide 29](../assets/slides/L03/s029.jpg){ .slide loading=lazy }

!!! example "第 3 步手算"
    最小 $D(3,(45))=4.0$ → (345) @4.0；$D((12),(345))=\min(5,8)=5$。

### 单链接例子 第 4 步：最终合并与完整树状图 { #s30 }

![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

最后合并 (12) 和 (345) @5.0。合并高度依次 2.0、3.0、4.0、5.0。

!!! tip "考点"
    - 典型大题 “use the agglomerative approach … draw the dendrogram … specify the distance metric in the dendrogram”：每步写 **(1) 当前矩阵、(2) 最小元素及合并哪两簇、(3) 用 min/max/average 更新的新矩阵**，最后画树状图并标出每次合并距离。
    - *The smallest distance is $d(4,5)=3.0$, so clusters {4} and {5} are merged at distance 3.0. Using single linkage, $D(3,\{4,5\})=\min\{d(3,4),d(3,5)\}=\min\{4,5\}=4$.*

### ✍️ 练习 · 2026 HW1 Q5(b) · 同时抓住“圆形簇”和“线形簇”的距离 { #HW26-1-Q5b }

<span class="src src-hw26">2026 HW1 Q5(b)</span> <span class="ans ans-official">有官方解答</span> 知识点：[K-means 的基本设定 (K-mean Clustering)](#s6)、[单链接的定义 (Single Linkage)](#s23)、[单链接例子 第 4 步：最终合并与完整树状图](#s30)、[L04 · DBSCAN 的动机：传统聚类只能找球形簇](L04-other-clustering.md#s9)

!!! question "题目（原文）"
    (b) In a typical setting for k-menas, we calculate the distance between a point and a cluster by computing the Euclidean distance between a point and the center (or mean) of the cluster.

    However, this computation method can only capture "circular" clusters as shown below.

    *[图 1：两个由密集小圆点组成的、近似圆形的团块，一个在左上，一个在右边稍低处。]*

    In some cases, clusters are not "circular". Instead, they may appear as lines as shown below.

    *[图 2：两条细长、弯曲（带螺旋/钩子）的“蛇形”点链，每条只有一个点那么宽，每条链是一个簇。]*

    Please give a method or a distance function to capture both the "circular" clusters and the "appear-as-line" clusters.

??? success "分步解析与答案"
    **官方答案**

    *The distance metric between a point p and the cluster center c can be modified as follows.*

    - *Let $X_p$ be a "special" cluster containing only p.*
    - *Let $X_c$ be the cluster representing the cluster center c which contains some assigned points.*
    - *The first assigned point of $X_c$ is the point closest to c for each c.*
    - *The distance metric between a point p and the cluster center c is equal to the distance between $X_p$ and $X_c$ according to the single linkage distance in an iterative manner.*
    - *While there are still remaining points, find a remaining point p and a cluster X such that the distance between p and X is the shortest and assign p to cluster X.*

    **考场标准答法（English）**

    *Keep the k centers found by k-means only as seeds. For each center c, create a cluster $X_c$ whose first member is the data point closest to c. Define the distance between a point p and cluster $X_c$ as the single linkage distance between $\{p\}$ and $X_c$, i.e., the distance from p to the nearest point already in $X_c$. Then iteratively, while there are remaining points, find the remaining point p and the cluster X with the shortest such distance and assign p to X. Points in a line-shaped cluster are close to their neighbours along the line, so the cluster grows along the line; circular clusters are also captured because they grow outwards from the seed.*

## 全链接 (Complete Linkage) { #sec-1-complete-linkage }

### 全链接的定义 (Complete Linkage) { #s32 }

![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

最远邻技术 (furthest neighbor technique)：

$$
D_{\text{complete}}(A,B)=\max_{a\in A,\,b\in B}d(a,b),\qquad D_{\text{complete}}(C,A\cup B)=\max\left(D_{\text{complete}}(C,A),\,D_{\text{complete}}(C,B)\right)
$$

!!! tip "考点"
    *Complete linkage: the distance between two clusters is the distance between their most distant members, one from each cluster: $D(A,B)=\max_{a\in A,b\in B}d(a,b)$.* 对比：single (min) 易产生链式长簇；complete (max) 产生紧凑簇。

### 全链接例子 第 1 步：合并 1 和 2 { #s33 }
<span id="s34"></span>

![L03 Slide 33](../assets/slides/L03/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 34 页原图（过渡页）"
    ![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

!!! example "第 1 步手算（complete linkage 取 max）"
    $d(1,2)=2.0$ 最小 → (12) @2.0；$D((12),3)=\max(6,5)=6$，$D((12),4)=\max(10,9)=10$，$D((12),5)=\max(9,8)=9$，其余照抄。

!!! warning "易错点"
    **“用 max 算距离” ≠ “挑最大的合并”**：每步仍合并矩阵中**最小**的元素，max 只用于**更新**距离。

### Complete Linkage 例子（续）：第 2 次合并 4 与 5 { #s35 }
<span id="s36"></span>

![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }
    ![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"The smallest entry is d(4, 5) = 3.0, so {4} and {5} are merged at distance 3.0. With complete linkage, d({4,5}, {1,2}) = max(10, 9) = 10 and d({4,5}, {3}) = max(4, 5) = 5."*

### Complete Linkage 第 3 次合并：3 并入 (4 5) { #s37 }
<span id="s38"></span>

![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }
    ![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

最小 $d(3,(45))=5.0$ → (345) @5.0（single 此步为 4.0）；$d((12),(345))=\max(6,10)=10$。

### Complete Linkage 最后一次合并与完整树状图 { #s39 }

![L03 Slide 39](../assets/slides/L03/s039.jpg){ .slide loading=lazy }

最后在 10.0 处合并 (12) 和 (345)。合并高度：single 2/3/4/5，complete 2/3/5/10（本例树形相同，一般可能不同）。

!!! tip "考点"
    - **画树状图**：每个合并点标合并高度（2.0、3.0、5.0、10.0），漏标是常见失分点。
    - **读树求 k 个簇**（2020 Final Q5(a)、2026 HW1(b)）：*"To obtain k clusters, we cut the dendrogram between the (k−1)-th largest and the k-th largest merge distances; each resulting branch is one cluster."*
    - *"Single linkage uses the minimum distance between two clusters, while complete linkage uses the maximum distance; in both methods the pair of clusters with the smallest linkage distance is merged at each step."*

## 其他三种簇间距离：Group Average、Centroid、Median { #sec-2-other-linkages }

### Group Average Clustering（组平均法） { #s41 }

![L03 Slide 41](../assets/slides/L03/s041.jpg){ .slide loading=lazy }

$$
d_{\text{avg}}(A,B)=\frac{1}{\lvert A\rvert\cdot\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}
$$

!!! warning "易错点"
    - **不能简单平均两个旧距离**（两簇不等大时错）：回原始矩阵对所有跨簇点对求平均，或按大小加权 $d(A\cup B,C)=\frac{\lvert A\rvert\,d(A,C)+\lvert B\rvert\,d(B,C)}{\lvert A\rvert+\lvert B\rvert}$。
    - 分母是点对个数 $\lvert A\rvert\cdot\lvert B\rvert$，不是 $\lvert A\rvert+\lvert B\rvert$。

!!! tip "考点"
    *"Group average linkage defines the distance between two clusters as the average of the distances between all pairs of records, one from each cluster: $d_{AB}=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$."*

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

    **(b) 官方答案**：Cluster 1 = {2, 4, 6}，Cluster 2 = {1, 3, 5}，Cluster 3 = {7}，Cluster 4 = {8}。

    **(c) 官方答案**：(i) **8**；(ii) **3**。

    **(d) 官方答案：Yes.**

    *It can improve the computation efficiency. Note that every time, we merge two clusters at an iteration. We need to re-compute some pairwise distances. We can make use of the triangle inequality to reduce some re-computations.*

    *If the triangle inequality is satisfied, we can improve the performance of the agglomerative approach. Specifically, for each cluster, we store the distance between two distant data points in this cluster. Besides, for each cluster, we also store the shortest distance from this cluster to the other cluster.*

    *Consider three clusters, C1, C2 and C3. C1 has the distance between two distant data points as $d_{1,max}$ and the shortest distance to the other cluster as $d_{1,min}$. C2 has the distance between two distant data points as $d_{2,max}$ and the shortest distance to the other cluster as $d_{2,min}$. C3 has the distance between two distant data points as $d_{3,max}$ and the shortest distance to the other cluster as $d_{3,min}$.*

    *If we know that $d_{3,min}$ is larger than $d_{2,min}+d_{1,max}$ (which corresponds to the greatest possible maximum distance between C1 and C2), then we do not need to compute the distance between C1 and C3. This is because we know that the smallest possible distance between C1 and C3 (i.e., $d_{3,min}$) is larger than the greatest possible maximum distance between C1 and C2. We know that the distance between C1 and C3 must not be used for the cluster pair selection at iteration.*

    （本题矩阵本身**不**满足三角不等式：$d_{13}+d_{35}=6<7=d_{15}$，(d) 是假设性问题；剪枝只省计算，不改变树状图。）

    **考场标准答法（English）**

    *(a) Using group average linkage, $D(A,B)=\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$. The merges are: {3}+{5} at 1, {2}+{4} at 2, {2,4}+{6} at 4.5, {1}+{3,5} at 6, {1,3,5}+{7} at 12, {1,3,5,7}+{2,4,6} at 15.25, and {1,…,7}+{8} at 19 (dendrogram above).*

    *(b) Cutting the dendrogram between 6 and 12 gives {2,4,6}, {1,3,5}, {7}, {8}.*

    *(c) (i) 8 (the root cluster); (ii) 3 (the cluster {1,3,5}).*

    *(d) Yes. It improves efficiency: for each cluster we store the distance between its two most distant points and its shortest distance to another cluster. By the triangle inequality these values bound the distances between clusters; if the smallest possible distance between C1 and C3 is larger than the greatest possible distance between C1 and C2, the pair (C1, C3) can never be selected for merging in this iteration, so we do not need to compute its distance.*

### ✍️ 练习 · 历年作业 HW1 Q9 · 矩阵能否嵌入欧氏空间 + 基于密度的聚类 (DBSCAN) { #PHW1-Q9 }

<span class="src src-hwpast">历年作业 HW1 Q9</span> <span class="ans ans-official">有官方解答</span> 知识点：[树状图 (Dendrogram)](#s21)、[Group Average Clustering（组平均法）](#s41)、[L04 · DBSCAN 的动机：传统聚类只能找球形簇](L04-other-clustering.md#s9)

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
    **(b) 官方答案：No.**

    *Consider three data points, 1, 3 and 5. The distance between data point 1 and data point 3, $d_{13}$, is 5. The distance between data point 1 and data point 5, $d_{15}$, is 7. The distance between data point 3 and data point 5, $d_{35}$, is 1. Note that $d_{13}+d_{35}=5+1=6$ and $d_{15}=7$. Thus, $d_{13}+d_{35}<d_{15}$ which violates the triangle inequality. Thus, there is no metric space satisfying this matrix. Since the d-dimensional space using the Euclidean distance is a metric space, it is not possible to have such a d-dimensional space.*

    *Note that some students consider the complex system for solving this problem, in which case, the triangle inequality property could be violated.*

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

    Core Points: 1, 2, 3, 4, 5, 6.

    Step 2：generate cluster C1–C6 for points 1–6。Step 3：C1、C3、C5 合并成 C1 = {1, 3, 5}；C2、C4、C6 合并成 C2 = {2, 4, 6}（$d_{12}=11>10$，不再合并）。Step 4：7 不是核心点但 $N(7)$ 含核心点 1 → **边界点**，分到 C1；8 是**噪声点**。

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

    插入 $p'$ 只会让邻域变大，旧核心点仍是核心点；Step 2 找加上 $p'$ 后 $\lvert N(p)\rvert$ **正好**等于 MinPts 的新核心点，它们可能把两个旧簇连起来（Step 4）。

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
    - (b) 要说明**任何维数都不行**（违反三角不等式，欧氏距离在任何维数都是度量）。
    - (g) 点 7 是边界点（邻域含核心点 1），不是噪声；点 8 是噪声。

### Centroid Clustering（质心法） { #s43 }

![L03 Slide 43](../assets/slides/L03/s043.jpg){ .slide loading=lazy }

$d_{AB}=d_{ab}$，a、b 为两簇**均值向量（质心）**。合并后新质心 = 新簇所有点的平均 = 旧质心按簇大小加权：

$$
\mathbf{c}_{A\cup B}=\frac{\lvert A\rvert\,\mathbf{a}+\lvert B\rvert\,\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}
$$

!!! warning "易错点"
    - 需要**点的坐标**（考试会给坐标，如 2020 Final Q3、EX03 Q1）。
    - centroid / median 的树状图可能**倒挂 (inversion)**（后一次合并高度更低），照实际数值标注。

!!! tip "考点"
    *"Centroid linkage defines the distance between two clusters as the distance between their mean vectors (centroids): $d_{AB}=d_{ab}$, where a and b are the mean vectors of clusters A and B."*

### ✍️ 练习 · 历年作业 HW1 Q10 · 欧氏距离矩阵、质心法凝聚式聚类与新点的更新 { #PHW1-Q10 }

<span class="src src-hwpast">历年作业 HW1 Q10</span> <span class="ans ans-official">有官方解答</span> 知识点：[层次聚类的两大类 (Hierarchical Clustering Methods)](#s20)、[树状图 (Dendrogram)](#s21)、[单链接例子 第 1 步：合并 1 和 2](#s24)、[Centroid Clustering（质心法）](#s43)

!!! question "题目（原文）"
    (a) Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(20, 15), x<sub>2</sub>: (8, 15), x<sub>3</sub>: (20, 17), x<sub>4</sub>: (8, 19), x<sub>5</sub>: (23, 18), x<sub>6</sub>: (6, 12), x<sub>7</sub>: (15, 6), x<sub>8</sub>: (15, 35)

    (i) Assume that we adopt the Euclidean distance metric as the distance between any two points. Please write a matrix where its entries correspond to the pairwise distances between any two points.

    (ii) Please use the agglomerative approach to group these points with centroid linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

    (b) According to (a), we have eight data points. Suppose that we have one more data point. Totally, we have nine data points. Is it possible for you to design an algorithm so that the dendrogram obtained in (a) could be updated efficiently? If yes, please give a step-by-step algorithm. Otherwise, please elaborate in detail.

??? success "分步解析与答案"
    **(a)(i)** 官方答案（欧氏距离）：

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

    **(a)(ii)**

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

    **(b) 官方答案：No.**

    *In the worst case, there is a need to execute the whole algorithm from scratch. Consider the case when the new data point is involved in the "closest" pair with another point (out of the 8 data points). If this is the case, all steps computed in (a) have to be re-computed.*

    **考场标准答法（English）**

    *(a)(ii) With centroid linkage, the distance between two clusters is the Euclidean distance between their mean vectors, and after each merge the new centroid is the mean of all points in the merged cluster. Merges: {1}+{3} at 2; {1,3}+{5} at 3.61; {2}+{6} at 3.61; {2,6}+{4} at 5.59; {2,4,6}+{7} at 12.08; {1,3,5}+{2,4,6,7} at 12.31; {1,…,7}+{8} at 20.44 (dendrogram above).*

    *(b) No. In the worst case the whole algorithm must be executed again from scratch: if the new point forms the closest pair with one of the 8 points, the first merge changes, and then all later centroids, distances and merges in (a) have to be recomputed.*

!!! warning "易错点"
    - **质心用所有成员重新算**：{1,3,5} 的质心是 $(21,16.67)$，不是 $(20,16)$ 与 $(23,18)$ 的中点 $(21.5,17)$（那是 [Median Clustering（中点法）](#s45)）；每次用新质心坐标重算距离。

### Median Clustering（中点法） { #s45 }

![L03 Slide 45](../assets/slides/L03/s045.jpg){ .slide loading=lazy }

Centroid 缺点：大簇与小簇合并时新质心贴近大簇，小簇特征丢失。Median：新中心取两个原簇中心的**中点**（不论大小），簇间距离同 centroid：

$$
\mathbf{m}_{A\cup B}=\frac{\mathbf{a}+\mathbf{b}}{2}
$$

!!! warning "易错点"
    “median” 不是统计中位数，而是两个**旧中心的中点**；两簇等大时与 centroid 结果相同。

!!! tip "考点"
    - 2020 Final Q3（A、B 版）、EX03 Q1：median linkage 凝聚式聚类。每步写：当前各簇中心坐标、距离矩阵、最小值、新中心坐标。
    - *"Disadvantage of centroid clustering: when a large cluster is merged with a small one, the centroid of the combined cluster is close to the large one, so the characteristic properties of the small one are lost. Median clustering instead uses the mid-point of the two original cluster centres as the centre of the newly combined group."*

!!! quote "2026 课上老师补充（23 Sept）"
    - **“minority matters”**：小簇与大簇同等分量。
    - **center ≠ mean**：$p=(0,0)$、$q=(2,0)$ 先合并，中心 $(1,0)$；再和 $r=(1,3)$ 合并：median 中心 $\frac{(1,0)+(1,3)}{2}=(1,1.5)$（相当于 $\frac14p+\frac14q+\frac12r$），而均值是 $(1,1)$。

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
    **(a)** 官方答案：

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

    **考场标准答法（English）**

    *(a) Euclidean distances: $d_{12}=1$, $d_{13}=4$, $d_{14}=\sqrt{26}=5.10$, $d_{23}=3$, $d_{24}=\sqrt{17}=4.12$, $d_{34}=\sqrt2=1.41$.*

    *(b) With median linkage, the distance between two clusters is the distance between their centres, and after two clusters are combined, the mid-point of the two original centres is used as the centre of the new cluster. Step 1: merge $x_1,x_2$ at distance 1, new centre (1.5, 2). Step 2: distances to $x_3$ and $x_4$ are 3.5 and 4.61, and $d_{34}=1.41$ is the minimum, so merge $x_3,x_4$ at 1.41, new centre (5.5, 1.5). Step 3: merge the two clusters at distance $\sqrt{16.25}=4.03$. Dendrogram heights: 1, 1.41, 4.03.*

!!! warning "易错点"
    每步写出**当前各簇中心坐标**（官方写 “center: …”）再算距离；横轴标出合并高度 1、1.41、4.03。

## 分裂式层次聚类 (Divisive Methods) { #sec-2-divisive }

### Divisive Methods（分裂法） { #s47 }

![L03 Slide 47](../assets/slides/L03/s047.jpg){ .slide loading=lazy }

!!! tip "考点"
    *"In a divisive algorithm, we start with the assumption that all the data is part of one cluster. We then use a distance criterion to divide the cluster in two, and then subdivide the clusters until a stopping criterion is achieved. Polythetic: divide the data based on the values of all attributes. Monothetic: divide the data on the basis of the possession of a single specified attribute."*

### Polythetic Approach 使用的距离 { #s48 }

![L03 Slide 48](../assets/slides/L03/s048.jpg){ .slide loading=lazy }

例子用 **Group Average**：$D(i,A)$ = 对象 i 到组 A 中所有对象的平均距离。

## Polythetic 方法逐步手算 { #sec-2-polythetic }

1. A ← 空集，B ← 全部对象；$D(i,*)$（i 到其余 $n-1$ 个对象的平均距离）最大者移入 A。
2. 对 B 中每个 i 算 $\Delta_i=D(i,B)-D(i,A)$（$D(i,B)$ 不含 i 自己）；最大 $\Delta_i>0$ 则移入 A 并重算，全部 $\Delta_i\le 0$ 则停止。
3. 对 A、B 分别递归。

### 第 0 步：找出最“不合群”的对象 { #s49 }

![L03 Slide 49](../assets/slides/L03/s049.jpg){ .slide loading=lazy }

最大 $D(1,*)=26.0$ → **A = {1}，B = {2, 3, 4, 5, 6, 7}**。

!!! warning "易错点"
    $D(i,*)$ 除以 $n-1=6$；下三角矩阵要看行 + 列（对象 4：30、23、21 与 7、10、13）。

### 第 1 轮：算 Δ，把对象 3 移入 A { #s50 }
<span id="s51"></span><span id="s52"></span><span id="s53"></span>

![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }

??? abstract "查看第 50–53 页原图（逐步展示）"
    ![L03 Slide 50](../assets/slides/L03/s050.jpg){ .slide loading=lazy }
    ![L03 Slide 51](../assets/slides/L03/s051.jpg){ .slide loading=lazy }
    ![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }
    ![L03 Slide 53](../assets/slides/L03/s053.jpg){ .slide loading=lazy }

最大 $\Delta_3=16.4>0$ → **A = {1, 3}，B = {2, 4, 5, 6, 7}**。

!!! warning "易错点"
    $D(i,B)$ 不含 i 自己（除以 5）；每轮只移 Δ 最大的**一个**对象，然后全部重算。

### 第 2 轮：把对象 2 移入 A { #s54 }
<span id="s55"></span><span id="s56"></span><span id="s57"></span>

![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }

??? abstract "查看第 54–57 页原图（逐步展示）"
    ![L03 Slide 54](../assets/slides/L03/s054.jpg){ .slide loading=lazy }
    ![L03 Slide 55](../assets/slides/L03/s055.jpg){ .slide loading=lazy }
    ![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }
    ![L03 Slide 57](../assets/slides/L03/s057.jpg){ .slide loading=lazy }

最大 $\Delta_2=21.0>0$ → **A = {1, 3, 2}，B = {4, 5, 6, 7}**。

### 第 3 轮：所有 Δ 为负，停止 { #s58 }
<span id="s59"></span><span id="s60"></span>

![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

??? abstract "查看第 58–60 页原图（逐步展示）"
    ![L03 Slide 58](../assets/slides/L03/s058.jpg){ .slide loading=lazy }
    ![L03 Slide 59](../assets/slides/L03/s059.jpg){ .slide loading=lazy }
    ![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

全部 Δ < 0 → 第一次分裂 **{1, 2, 3}** 与 **{4, 5, 6, 7}**，再对各子组分别继续。

!!! tip "考点"
    - 每轮写出 $D(i,A)$、$D(i,B)$、$\Delta_i$ 和移动的对象：*"For each object i in B, D(i, A) is the average distance between i and the objects in A, and D(i, B) is the average distance between i and the other objects in B. Let Δi = D(i, B) − D(i, A). The object with the largest positive Δi is moved from B to A. When all Δi are negative, the split is finished and the process continues on each subgroup separately."*
    - 第一步不算 Δ，而是选 $D(i,*)$ 最大的对象作为 A 的第一个成员。

## Monothetic 方法与卡方度量 { #sec-2-monothetic }

### Monothetic：二值属性数据 { #s62 }

![L03 Slide 62](../assets/slides/L03/s062.jpg){ .slide loading=lazy }

用于**二值变量**数据，每次挑**一个**属性按 1 / 0 分成两组；挑哪个属性用卡方 (χ²) 度量决定。

### 卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ² { #s63 }
<span id="s64"></span><span id="s65"></span>

![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

??? abstract "查看第 63–65 页原图（逐步展示）"
    ![L03 Slide 63](../assets/slides/L03/s063.jpg){ .slide loading=lazy }
    ![L03 Slide 64](../assets/slides/L03/s064.jpg){ .slide loading=lazy }
    ![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

列 X、行 Y：a = X=1,Y=1；b = X=0,Y=1；c = X=1,Y=0；d = X=0,Y=0；N = a+b+c+d。

$$
\chi^2_{AB}=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)}
$$

$\chi^2=0$ ⇔ $ad=bc$（独立）；两列完全相同或完全相反时取最大值 N。

!!! warning "易错点"
    a（都为 1）、d（都为 0）不能错（b、c 互换不影响 χ²）；分子 $(ad-bc)^2$ 要**乘 N**。

### 计算 AC、BC 的 χ² 并按属性求和 { #s66 }

![L03 Slide 66](../assets/slides/L03/s066.jpg){ .slide loading=lazy }

属性得分 = 它与所有其他属性的 χ² 之和。

!!! quote "2026 课上老师补充（23 Sept）"
    “if $\chi^2_{AB}$ is larger, A and B are more correlated”。e.g. 1：(1,1), (1,1), (0,0), (0,0) → $\chi^2=4$（= N，very correlated）；e.g. 2：(1,0), (0,1), (1,1), (0,0) → $\chi^2=0$（independent）。老师说属性得分是 “avg. correlation”，与求和只差常数因子。

### 选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\} { #s67 }

![L03 Slide 67](../assets/slides/L03/s067.jpg){ .slide loading=lazy }

4.09 > 3.05 > 2.70 → 选 **A**：{2,3,4}（A = 1）与 {1,5}（A = 0）。

!!! tip "考点"
    - EX03 Q2：平局按给定顺序 A、B、C 选（那题 B、C 都是 5.33，选 B），是得分点。
    - *"For each pair of attributes X and Y, build the 2×2 contingency table and compute $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$. For each attribute, sum the χ² values with all other attributes. Choose the attribute with the largest sum and divide the data into two groups according to whether the attribute value is 1 or 0. Repeat on each group."*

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
    - 写明 “B and C tie; by the given order we choose B”。
    - N 是当前这一组的记录数（第一层是 4）。

## 本章知识点速查 { #summary }

### 公式表

| 内容 | 公式 |
|---|---|
| Sequential / Forgetful | $\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$（先 $n_i+1$）/ $\mathbf{m}_i\leftarrow(1-a)\mathbf{m}_i+a\mathbf{x}$；$\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single / Complete | $\min_{i\in A,j\in B}d_{ij}$ / $\max_{i\in A,j\in B}d_{ij}$ |
| Group average | $\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid / Median | $\lVert\mathbf{a}-\mathbf{b}\rVert$；新中心 $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ / $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Polythetic / Monothetic | $\Delta_i=D(i,B)-D(i,A)$ / $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |

### 算法步骤清单

- **Agglomerative**：每点一簇 → 重复「找矩阵最小值 → 合并 → 按 linkage 更新新簇那一行」→ 合并距离即树状图高度。
- **Polythetic**：$D(i,*)$ 最大者入 A → 每轮把 Δ 最大且 > 0 的对象移入 A → 全部 Δ ≤ 0 停止 → 子组递归。
- **Monothetic**：每对属性算 χ² → 每个属性求 χ² 之和 → 选最大者按 1 / 0 分组 → 子组递归。

### 本章例子结果速查

- 5 点矩阵：single 合并高度 2.0、3.0、4.0、5.0；complete 2.0、3.0、5.0、10.0。
- 7 对象 polythetic：A 依次加入 1 → 3 → 2，第一次分裂 {1,2,3} / {4,5,6,7}；5 记录 monothetic：A 4.09 最大 → {2,3,4} / {1,5}。

### 关键英文定义（考场可直接用）

- *"In a bad initial guess, there may be no points assigned to the cluster with the initial mean $m_i$; the value of k is not user-friendly because we do not know the number of clusters in advance."*
- *"Agglomerative methods successively fuse the data into groups; divisive methods separate the data successively into finer groups."*

### 常见陷阱

1. Complete linkage 用 max **算距离**，每步仍**合并最小**的两簇；group average 更新不能简单平均两个旧距离。
2. Polythetic：$D(i,*)$ 除以 $n-1$；$D(i,B)$ 不含 i；每轮只移一个对象。
3. Monothetic：a = 都为 1，d = 都为 0；分子乘 N；平局按题目顺序。
