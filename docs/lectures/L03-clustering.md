# L03 · 聚类 (Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q4(a)](../papers/final-2019.md#q4a) · [2020 Q3 Version A](../papers/final-2020.md#q3-va) · [2020 Q3 Version B](../papers/final-2020.md#q3-vb) · [2020 Q5(a)](../papers/final-2020.md#q5a)

## 聚类问题与动机 { #sec-1-clustering-motivation }

### 什么是聚类 (Clustering) { #s2 }

![L03 Slide 2](../assets/slides/L03/s002.jpg){ .slide loading=lazy }

### 为什么要聚类：实用目的 (Clustering for Utility) { #s3 }

![L03 Slide 3](../assets/slides/L03/s003.jpg){ .slide loading=lazy }

### 为什么要聚类：理解数据 (Clustering for Understanding) { #s4 }

![L03 Slide 4](../assets/slides/L03/s004.jpg){ .slide loading=lazy }

## K-means 聚类 { #sec-1-k-means }

### K-means 的基本设定 (K-mean Clustering) { #s6 }

![L03 Slide 6](../assets/slides/L03/s006.jpg){ .slide loading=lazy }

### K-means 算法流程 (Procedure for finding k-means) { #s7 }

![L03 Slide 7](../assets/slides/L03/s007.jpg){ .slide loading=lazy }

!!! tip "考点（2026 HW1 Q3 答题规范）"
    每轮写出各簇的点和新均值，最后写 “The means do not change, so the algorithm stops.” 并列出 **each final cluster: its mean and all its data points**（官方格式）。

!!! warning "易错点"
    用旧均值给**所有**点分配完再统一更新（分一个点改一次均值是 sequential k-means）。

### K-means 图解：k=2 的完整迭代 { #s8 }

![L03 Slide 8](../assets/slides/L03/s008.jpg){ .slide loading=lazy }

### K-means 的初始化 (Initialization of k-means) { #s9 }

![L03 Slide 9](../assets/slides/L03/s009.jpg){ .slide loading=lazy }

### K-means 的缺点 (Disadvantages of k-means) { #s10 }

![L03 Slide 10](../assets/slides/L03/s010.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（16 Sept）"
    **goodness of clustering** = avg. dist. bet. a point and its nearest mean（越小越好）。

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
    **(a)(ii)** 第 1 轮 $\{x_2,x_4,x_6\}$、$\{x_1,x_3,x_5,x_7,x_8\}$ → $m_1=\left(\frac73,\frac{31}{3}\right)$，$m_2=(13.6,13.2)$。第 2 轮 $x_7$ 换组（$145.89<161.8$）→ $(4.25,8)$、$(14.5,16.25)$。第 3 轮不变，停止。

    **(a)(iii)** $x_3$：146 vs 148（只差 2）。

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

    1. **$k$ 比真实簇数大**：真实簇被瓜分 → $b$ 小 → $d_k$ 小。
    2. **$k$ 比真实簇数小**：
        - **Case 1**（3 个真实簇，$k=2$）：*when k=2, cluster 2 is split into group 1 and group 2. It is easy to see that $d_k$ is small since the inter-cluster distance b is small and the intra-cluster distance a is large.*
        - **Case 2**（4 个真实簇，$k=4$ 比 $k=2$ 的 $a$ 小，$d_4>d_2$）：*Obviously, $d_k$ in this case is larger because its intra-cluster a is smaller.*

    官方结论：*In conclusion, if we find k s.t. $d_k$ is maximized, we can find a good value for the number of clusters.*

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

## 顺序 K-means { #sec-1-sequential-k-means }

### 为什么需要顺序 K-means (Sequential k-Means Clustering) { #s12 }

![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

### 顺序 K-means 算法 (Sequential k-Means Clustering) { #s13 }

![L03 Slide 13](../assets/slides/L03/s013.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（16 Sept）"
    $n_i$ 从 0 开始，**先加 1 再更新**：第一个点 $m_1\leftarrow x_1$（初值被覆盖）。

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

    $$
    m_i(t-1)=\frac{x_1+x_2+\dots+x_{t-1}}{t-1}\qquad(*)
    $$

    $$
    \begin{aligned}
    m_i(t)&=\frac{x_1+x_2+\dots+x_{t-1}+x_t}{t}\\
    &=\frac{[\,m_i(t-1)\cdot(t-1)\,]+x_t}{t}\qquad\text{(by }(*)\text{)}\\
    &=\frac{m_i(t-1)\cdot t-m_i(t-1)+x_t}{t}\\
    &=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)
    \end{aligned}
    $$

!!! warning "易错点"
    $\frac{1}{t}$ 里的 $t$ 是**加上新点之后**的点数。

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

    *图 1（数据）*：

    ```text
                left block                  right block
    row 1:   5      1                    3        6
    row 1.5:     15                          17
    row 2:  13  20   9                  11        15
    row 2.5:                                 19
    row 3:  14   16  10                 12   18   16
    row 4:   7       2                   4        8
    ```

    *图 2（初始均值）*：一个紧挨点 5，一个紧挨点 4。

    *图 3（$O_1$）*：**竖着切**成左右两簇。*图 4（$O_2$）*：**横着切**成上下两簇。

    *As shown above, O<sub>1</sub> is not equal to O<sub>2</sub>.*

!!! warning "易错点"
    不要答 Yes：均值精确，但 sequential 每点只分配一次、不再重新分配，**分配**可能不同，必须给出反例。

## 遗忘式顺序 K-means { #sec-1-forgetful-k-means }

### 遗忘式顺序 K-means 算法 (Forgetful Sequential k-means) { #s15 }

![L03 Slide 15](../assets/slides/L03/s015.jpg){ .slide loading=lazy }

### 均值是指数衰减的加权平均 (Forgetful Sequential k-means) { #s16 }

![L03 Slide 16](../assets/slides/L03/s016.jpg){ .slide loading=lazy }

!!! tip "考点"
    给定 $a$、$m_0$ 和样本序列算 $m_n$ 及各权重。*The weight of $x_k$ is $a(1-a)^{n-k}$, which decreases exponentially with its age $n-k$.*

### 手写推导：数学归纳法证明 { #s17 }

![L03 Slide 17](../assets/slides/L03/s017.jpg){ .slide loading=lazy }

### 遗忘的含义与适用场景 (Forgetful Sequential k-means) { #s18 }

![L03 Slide 18](../assets/slides/L03/s018.jpg){ .slide loading=lazy }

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
    **证明（官方写法）**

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

!!! warning "易错点"
    $k$ 是哑变量，不能写到求和号外（手写推导把 $a\,x_n$ 误写成了 $a\,x_k$）。

## 层次聚类与树状图 { #sec-1-hierarchical-dendrogram }

### 层次聚类的两大类 (Hierarchical Clustering Methods) { #s20 }

![L03 Slide 20](../assets/slides/L03/s020.jpg){ .slide loading=lazy }

### 树状图 (Dendrogram) { #s21 }

![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }

!!! tip "考点"
    - **2020 Final Q5(a)**：同形树状图分两簇 → 撤销约 5.0 处的合并，得 $\{c,d,e\}$、$\{a,b\}$。
    - **2019 Final Q4(a)**：已知 $\{a,b\}$、$\{c,d,e\}$ 相距 5.0，$D(\{c,d\},\{e\})=4.0$、$D(\{c\},\{d\})=3.0$、$D(\{a\},\{b\})=2.0$，能否画树状图？官方：**No**。不知道 $c,d,e$ 内部谁先合并，还需 $D(\{c\},\{e\})$ 和 $D(\{d\},\{e\})$。

## 单链接 (Single Linkage) { #sec-1-single-linkage }

### 簇间距离的五种定义 (Distance) { #s22 }

![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

### 单链接的定义 (Single Linkage) { #s23 }

![L03 Slide 23](../assets/slides/L03/s023.jpg){ .slide loading=lazy }

合并后只更新新簇那一行：$D(C,A\cup B)=\min\left(D(C,A),\,D(C,B)\right)$。

### 单链接例子 第 1 步：合并 1 和 2 { #s24 }
<span id="s25"></span>

![L03 Slide 24](../assets/slides/L03/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 25 页原图（过渡页）"
    ![L03 Slide 25](../assets/slides/L03/s025.jpg){ .slide loading=lazy }

### 单链接例子 第 2 步：合并 4 和 5 { #s26 }
<span id="s27"></span>

![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（过渡页）"
    ![L03 Slide 27](../assets/slides/L03/s027.jpg){ .slide loading=lazy }

### 单链接例子 第 3 步：3 并入 (4 5) { #s28 }
<span id="s29"></span>

![L03 Slide 28](../assets/slides/L03/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（过渡页）"
    ![L03 Slide 29](../assets/slides/L03/s029.jpg){ .slide loading=lazy }

### 单链接例子 第 4 步：最终合并与完整树状图 { #s30 }

![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

!!! tip "考点"
    大题 “use the agglomerative approach … draw the dendrogram … specify the distance metric in the dendrogram”：每步写当前矩阵、最小元素及合并哪两簇、更新后的矩阵，最后画树状图并标出每次合并距离。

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

## 全链接 (Complete Linkage) { #sec-1-complete-linkage }

### 全链接的定义 (Complete Linkage) { #s32 }

![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

### 全链接例子 第 1 步：合并 1 和 2 { #s33 }
<span id="s34"></span>

![L03 Slide 33](../assets/slides/L03/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 34 页原图（过渡页）"
    ![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

!!! warning "易错点"
    **“用 max 算距离” ≠ “挑最大的合并”**：每步仍合并矩阵中**最小**的元素，max 只用于**更新**距离。

### Complete Linkage 例子（续）：第 2 次合并 4 与 5 { #s35 }
<span id="s36"></span>

![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }
    ![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

### Complete Linkage 第 3 次合并：3 并入 (4 5) { #s37 }
<span id="s38"></span>

![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }
    ![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

### Complete Linkage 最后一次合并与完整树状图 { #s39 }

![L03 Slide 39](../assets/slides/L03/s039.jpg){ .slide loading=lazy }

!!! tip "考点"
    读树求 k 个簇（2020 Final Q5(a)、2026 HW1(b)）：*"To obtain k clusters, we cut the dendrogram between the (k−1)-th largest and the k-th largest merge distances. Each resulting branch is one cluster."*

## 其他三种簇间距离：Group Average、Centroid、Median { #sec-2-other-linkages }

### Group Average Clustering（组平均法） { #s41 }

![L03 Slide 41](../assets/slides/L03/s041.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - **不能简单平均两个旧距离**：回原始矩阵对所有跨簇点对求平均，或按大小加权 $\frac{\lvert A\rvert\,d(A,C)+\lvert B\rvert\,d(B,C)}{\lvert A\rvert+\lvert B\rvert}$。
    - 分母是点对个数 $\lvert A\rvert\cdot\lvert B\rvert$，不是 $\lvert A\rvert+\lvert B\rvert$。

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
    **(a) Step 1**：$d_{35}=1$ → (35) @**1**。$D((35),1)=\frac{5+7}{2}=6$，其余同理。

    | | 1 | 2 | (35) | 4 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | 1 | 0 | | | | | | |
    | 2 | 11 | 0 | | | | | |
    | (35) | 6 | 15 | 0 | | | | |
    | 4 | 12 | **2** | 16 | 0 | | | |
    | 6 | 13 | 4 | 17.5 | 5 | 0 | | |
    | 7 | 9 | 15 | 13.5 | 16 | 19 | 0 | |
    | 8 | 11 | 20 | 14.5 | 21 | 22 | 30 | 0 |

    **Step 2**：$d_{24}=2$ → (24) @**2**。$D((24),(35))=\frac{13+17+14+18}{4}=15.5$。

    | | 1 | (24) | (35) | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|
    | 1 | 0 | | | | | |
    | (24) | 11.5 | 0 | | | | |
    | (35) | 6 | 15.5 | 0 | | | |
    | 6 | 13 | **4.5** | 17.5 | 0 | | |
    | 7 | 9 | 15.5 | 13.5 | 19 | 0 | |
    | 8 | 11 | 20.5 | 14.5 | 22 | 30 | 0 |

    **Step 3**：$D((24),6)=4.5$ → (246) @**4.5**。$D((246),(35))=\frac{97}{6}\approx16.17$，$D((246),7)=\frac{50}{3}\approx16.67$。

    | | 1 | (246) | (35) | 7 | 8 |
    |---|---|---|---|---|---|
    | 1 | 0 | | | | |
    | (246) | 12 | 0 | | | |
    | (35) | **6** | 16.17 | 0 | | |
    | 7 | 9 | 16.67 | 13.5 | 0 | |
    | 8 | 11 | 21 | 14.5 | 30 | 0 |

    **Step 4**：$D(1,(35))=6$ → (135) @**6**。$D((135),(246))=\frac{133}{9}\approx14.78$，$D((135),8)=\frac{40}{3}\approx13.33$。

    | | (135) | (246) | 7 | 8 |
    |---|---|---|---|---|
    | (135) | 0 | | | |
    | (246) | 14.78 | 0 | | |
    | 7 | **12** | 16.67 | 0 | |
    | 8 | 13.33 | 21 | 30 | 0 |

    **Step 5**：$D((135),7)=12$ → (1357) @**12**。$D((1357),(246))=\frac{133+15+16+19}{12}=15.25$，$D((1357),8)=\frac{70}{4}=17.5$。

    | | (1357) | (246) | 8 |
    |---|---|---|---|
    | (1357) | 0 | | |
    | (246) | **15.25** | 0 | |
    | 8 | 17.5 | 21 | 0 |

    **Step 6**：15.25 → (1234567) @**15.25**。$D((1234567),8)=\frac{133}{7}=19$。

    | | (1234567) | 8 |
    |---|---|---|
    | (1234567) | 0 | |
    | 8 | **19** | 0 |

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

    **树状图**（官方叶子从上到下 8, 6, 2, 4, 7, 1, 3, 5）：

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

    **(c) 官方答案**：(i) **8**，(ii) **3**。

    **(d) 官方答案：Yes.**

    *It can improve the computation efficiency. Note that every time, we merge two clusters at an iteration. We need to re-compute some pairwise distances. We can make use of the triangle inequality to reduce some re-computations.*

    *If the triangle inequality is satisfied, we can improve the performance of the agglomerative approach. Specifically, for each cluster, we store the distance between two distant data points in this cluster. Besides, for each cluster, we also store the shortest distance from this cluster to the other cluster.*

    *Consider three clusters, C1, C2 and C3. C1 has the distance between two distant data points as $d_{1,max}$ and the shortest distance to the other cluster as $d_{1,min}$. C2 has the distance between two distant data points as $d_{2,max}$ and the shortest distance to the other cluster as $d_{2,min}$. C3 has the distance between two distant data points as $d_{3,max}$ and the shortest distance to the other cluster as $d_{3,min}$.*

    *If we know that $d_{3,min}$ is larger than $d_{2,min}+d_{1,max}$ (which corresponds to the greatest possible maximum distance between C1 and C2), then we do not need to compute the distance between C1 and C3. This is because we know that the smallest possible distance between C1 and C3 (i.e., $d_{3,min}$) is larger than the greatest possible maximum distance between C1 and C2. We know that the distance between C1 and C3 must not be used for the cluster pair selection at iteration.*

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

    Step 1：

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

    Step 2：generate cluster C1–C6 for points 1–6。Step 3：C1、C3、C5 → C1 = {1, 3, 5}，C2、C4、C6 → C2 = {2, 4, 6}（$d_{12}=11>10$）。Step 4：7 是**边界点**（$N(7)$ 含核心点 1）→ C1，8 是**噪声点**。

    **Output: C1 = {1, 3, 5, 7}，C2 = {2, 4, 6}**（8 为噪声）。

    **(h) 官方复杂度分析**：$n$ 为点数，α 为一次范围查询的代价（无索引时 $O(n)$）。

    1. Step 1：$O(n\alpha)$，每个点一次范围查询。
    2. Step 2：$O(n)$。
    3. Step 3：$O(n^4)$，至多合并 $O(n)$ 次，每次检查 $O(n^2)$ 对 $(p_1,p_2)$，每对检查“$N(p_1)$ 是否包含 $p_2$”要 $O(n)$。
    4. Step 4：$O(n^2)$，每个非核心点扫描自己的邻域。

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

    **(j)(ii) 官方复杂度**：$n$ 为点数。

    - Step 1：先花 $O(n\log n)$ 对所有点建索引（预处理），之后一次范围查询 $O(\log n)$。
    - Step 2：$O(\log n+l)$，$l$ 是 S 的大小（对以每个点为球心、半径 ε 的所有球建索引，做一次点查询 (point query)，看 $p'$ 落在哪些球里）。
    - Step 3：$O(l)$。
    - Step 4：对每个簇在其所有点的 ε-球上建索引，$m$ 是最大簇的点数，$k$ 个簇共 $O(km\log m)$。再对每个点 $p$（属于簇 C1）和每个不含 $p$ 的簇 C2 的索引做点查询，结果非空就合并 C1 和 C2。
    - Step 5：$O(1)$。
    - 最后重建合并后各簇的索引，$O(km\log m)$。实际中 $k$、$m$ 通常远小于 $n$。

    总复杂度 $O(\log n+l+km\log m)$。

### Centroid Clustering（质心法） { #s43 }

![L03 Slide 43](../assets/slides/L03/s043.jpg){ .slide loading=lazy }

合并后新质心 = 新簇所有点的平均 $\frac{\lvert A\rvert\,\mathbf{a}+\lvert B\rvert\,\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$。

!!! warning "易错点"
    centroid / median 的树状图可能**倒挂 (inversion)**（后一次合并高度更低），照实际数值标注。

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

    **Step 1**：$d_{13}=2$ → (1,3) @**2**。

    | | (1,3) | 2 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | (1,3) | 0 | | | | | | |
    | 2 | 12.04 | 0 | | | | | |
    | 4 | 12.37 | 4 | 0 | | | | |
    | 5 | **3.61** | 15.3 | 15.03 | 0 | | | |
    | 6 | 14.56 | 3.61 | 7.28 | 18.03 | 0 | | |
    | 7 | 11.18 | 11.4 | 14.76 | 14.42 | 10.82 | 0 | |
    | 8 | 19.65 | 21.19 | 17.46 | 18.79 | 24.7 | 29 | 0 |

    **Step 2**：$D((1,3),5)=d_{26}=\sqrt{13}\approx3.61$ 平局，官方先合并 (1,3) 和 5 @**3.61**。

    | | (1,3,5) | 2 | 4 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|
    | (1,3,5) | 0 | | | | | |
    | 2 | 13.11 | 0 | | | | |
    | 4 | 13.21 | 4 | 0 | | | |
    | 6 | 15.71 | **3.61** | 7.28 | 0 | | |
    | 7 | 12.24 | 11.4 | 14.76 | 10.82 | 0 | |
    | 8 | 19.29 | 21.19 | 17.46 | 24.7 | 29 | 0 |

    **Step 3**：$d_{26}=3.61$ → (2,6) @**3.61**。

    | | (1,3,5) | (2,6) | 4 | 7 | 8 |
    |---|---|---|---|---|---|
    | (1,3,5) | 0 | | | | |
    | (2,6) | 14.35 | 0 | | | |
    | 4 | 13.21 | **5.59** | 0 | | |
    | 7 | 12.24 | 10.97 | 14.76 | 0 | |
    | 8 | 19.29 | 22.94 | 17.46 | 29 | 0 |

    **Step 4**：5.59 → (2,4,6) @**5.59**。

    | | (1,3,5) | (2,4,6) | 7 | 8 |
    |---|---|---|---|---|
    | (1,3,5) | 0 | | | |
    | (2,4,6) | 13.73 | 0 | | |
    | 7 | 12.24 | **12.08** | 0 | |
    | 8 | 19.29 | 21.11 | 29 | 0 |

    **Step 5**：12.08 < 12.24 → (2,4,6,7) @**12.08**。

    | | (1,3,5) | (2,4,6,7) | 8 |
    |---|---|---|---|
    | (1,3,5) | 0 | | |
    | (2,4,6,7) | **12.31** | 0 | |
    | 8 | 19.29 | 22.74 | 0 |

    **Step 6**：12.31 → (1,…,7) @**12.31**。

    | | (1,2,3,4,5,6,7) | 8 |
    |---|---|---|
    | (1,2,3,4,5,6,7) | 0 | |
    | 8 | **20.44** | 0 |

    **官方每一步写出的各簇均值**：{1,3}: (20, 16)，{1,3,5}: (21, 16.67)，{2,6}: (7, 13.5)，{2,4,6}: (7.33, 15.33)，{2,4,6,7}: (9.25, 13)，{1,…,7}: (14.29, 14.57)。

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

!!! warning "易错点"
    **质心用所有成员重新算**：{1,3,5} 的质心是 $(21,16.67)$，不是 $(20,16)$ 与 $(23,18)$ 的中点 $(21.5,17)$（那是 [Median Clustering（中点法）](#s45)）。

### Median Clustering（中点法） { #s45 }

![L03 Slide 45](../assets/slides/L03/s045.jpg){ .slide loading=lazy }

!!! warning "易错点"
    “median” 不是统计中位数，而是两个**旧中心的中点**。

!!! tip "考点"
    2020 Final Q3（A、B 版）、EX03 Q1：median linkage 凝聚式聚类。每步写当前各簇中心坐标、距离矩阵、最小值、新中心坐标。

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

    **(b) Step 1**：center：$(x_1)$: (1, 2)，$(x_2)$: (2, 2)，$(x_3)$: (5, 2)，$(x_4)$: (6, 1)。$d_{12}=1$ → 合并 $x_1,x_2$ @**1**。

    **Step 2**：新中心 $(1.5,2)$，到 $x_3$ 为 3.5，到 $x_4$ 为 $\sqrt{21.25}=4.61$。

    | | $(x_1x_2)$ | $x_3$ | $x_4$ |
    |---|---|---|---|
    | $(x_1x_2)$ | 0 | | |
    | $x_3$ | 3.5 | 0 | |
    | $x_4$ | 4.61 | **1.41** | 0 |

    **Step 3**：新中心 $(5.5,1.5)$，两簇距离 $\sqrt{16.25}=4.03$。

    | | $(x_1x_2)$ | $(x_3x_4)$ |
    |---|---|---|
    | $(x_1x_2)$ | 0 | |
    | $(x_3x_4)$ | **4.03** | 0 |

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

    *(b) With median linkage, after two clusters are combined, the mid-point of the two original centres is the centre of the new cluster. Merge $x_1,x_2$ at 1 (centre (1.5, 2)), then $x_3,x_4$ at 1.41 (centre (5.5, 1.5)), then the two clusters at 4.03.*

## 分裂式层次聚类 (Divisive Methods) { #sec-2-divisive }

### Divisive Methods（分裂法） { #s47 }

![L03 Slide 47](../assets/slides/L03/s047.jpg){ .slide loading=lazy }

### Polythetic Approach 使用的距离 { #s48 }

![L03 Slide 48](../assets/slides/L03/s048.jpg){ .slide loading=lazy }

## Polythetic 方法逐步手算 { #sec-2-polythetic }

### 第 0 步：找出最“不合群”的对象 { #s49 }

![L03 Slide 49](../assets/slides/L03/s049.jpg){ .slide loading=lazy }

!!! warning "易错点"
    $D(i,*)$ 除以 $n-1=6$，下三角矩阵要看行 + 列（对象 4：30、23、21 与 7、10、13）。

### 第 1 轮：算 Δ，把对象 3 移入 A { #s50 }
<span id="s51"></span><span id="s52"></span><span id="s53"></span>

![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }

??? abstract "查看第 50–53 页原图（逐步展示）"
    ![L03 Slide 50](../assets/slides/L03/s050.jpg){ .slide loading=lazy }
    ![L03 Slide 51](../assets/slides/L03/s051.jpg){ .slide loading=lazy }
    ![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }
    ![L03 Slide 53](../assets/slides/L03/s053.jpg){ .slide loading=lazy }

!!! warning "易错点"
    $D(i,B)$ 不含 i 自己（除以 5），每轮只移 Δ 最大的**一个**对象，然后全部重算。

### 第 2 轮：把对象 2 移入 A { #s54 }
<span id="s55"></span><span id="s56"></span><span id="s57"></span>

![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }

??? abstract "查看第 54–57 页原图（逐步展示）"
    ![L03 Slide 54](../assets/slides/L03/s054.jpg){ .slide loading=lazy }
    ![L03 Slide 55](../assets/slides/L03/s055.jpg){ .slide loading=lazy }
    ![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }
    ![L03 Slide 57](../assets/slides/L03/s057.jpg){ .slide loading=lazy }

### 第 3 轮：所有 Δ 为负，停止 { #s58 }
<span id="s59"></span><span id="s60"></span>

![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

??? abstract "查看第 58–60 页原图（逐步展示）"
    ![L03 Slide 58](../assets/slides/L03/s058.jpg){ .slide loading=lazy }
    ![L03 Slide 59](../assets/slides/L03/s059.jpg){ .slide loading=lazy }
    ![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

!!! tip "考点"
    每轮写出 $D(i,A)$、$D(i,B)$、$\Delta_i$ 和移动的对象。*The object with the largest positive Δi is moved from B to A. When all Δi are negative, the split is finished and the process continues on each subgroup separately.*

## Monothetic 方法与卡方度量 { #sec-2-monothetic }

### Monothetic：二值属性数据 { #s62 }

![L03 Slide 62](../assets/slides/L03/s062.jpg){ .slide loading=lazy }

### 卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ² { #s63 }
<span id="s64"></span><span id="s65"></span>

![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

??? abstract "查看第 63–65 页原图（逐步展示）"
    ![L03 Slide 63](../assets/slides/L03/s063.jpg){ .slide loading=lazy }
    ![L03 Slide 64](../assets/slides/L03/s064.jpg){ .slide loading=lazy }
    ![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

!!! warning "易错点"
    a（都为 1）、d（都为 0）不能错，分子 $(ad-bc)^2$ 要**乘 N**。

### 计算 AC、BC 的 χ² 并按属性求和 { #s66 }

![L03 Slide 66](../assets/slides/L03/s066.jpg){ .slide loading=lazy }

!!! quote "2026 课上老师补充（23 Sept）"
    “if $\chi^2_{AB}$ is larger, A and B are more correlated”。

### 选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\} { #s67 }

![L03 Slide 67](../assets/slides/L03/s067.jpg){ .slide loading=lazy }

!!! tip "考点"
    EX03 Q2：平局按给定顺序 A、B、C 选（那题 B、C 都是 5.33，选 B），是得分点。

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

    **Step 2**（$N=4$）：$\chi^2_{AB}=\frac{(2\cdot1-1\cdot0)^2\cdot4}{2\cdot3\cdot2\cdot1}=\frac{16}{12}$，$\chi^2_{AC}=\frac{(1\cdot0-1\cdot2)^2\cdot4}{2\cdot3\cdot1\cdot2}=\frac{16}{12}$，$\chi^2_{BC}=\frac{(0\cdot0-2\cdot2)^2\cdot4}{2\cdot2\cdot2\cdot2}=4$。

    官方：$\chi^2_{AB}=1.33$，$\chi^2_{AC}=1.33$，$\chi^2_{BC}=4$。

    **Step 3：每个属性的得分**

    - For attribute A：$\chi^2_{AB}+\chi^2_{AC}=2.66$
    - For attribute B：$\chi^2_{AB}+\chi^2_{BC}=5.33$ ← **choose B**
    - For attribute C：$\chi^2_{AC}+\chi^2_{BC}=5.33$

    **Step 4**：官方：*We divide the data into 2 groups: {1, 2} and {3, 4}.*

    **第二层**：{1, 2} 三属性相同，χ² 记 **∞**，分成 {1}、{2}。{3, 4} 也都记 **∞**，平局取 A，分开 3、4。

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

!!! warning "易错点"
    N 是当前这一组的记录数（第一层是 4）。

## 本章知识点速查 { #summary }

### 公式表

| 内容 | 公式 |
|---|---|
| Sequential | $\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$（先 $n_i+1$） |
| Forgetful | $\mathbf{m}_i\leftarrow(1-a)\mathbf{m}_i+a\mathbf{x}$，$\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single / Complete | $\min_{i\in A,j\in B}d_{ij}$ / $\max_{i\in A,j\in B}d_{ij}$ |
| Group average | $\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid / Median | $\lVert\mathbf{a}-\mathbf{b}\rVert$，新中心 $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ / $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Polythetic / Monothetic | $\Delta_i=D(i,B)-D(i,A)$ / $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |

### 算法步骤清单

- **Agglomerative**：每点一簇 → 重复「找矩阵最小值 → 合并 → 按 linkage 更新新簇那一行」→ 合并距离即树状图高度。
- **Polythetic**：$D(i,*)$ 最大者入 A → 每轮把 Δ 最大且 > 0 的对象移入 A → 全部 Δ ≤ 0 停止 → 子组递归。
- **Monothetic**：每对属性算 χ² → 每个属性求 χ² 之和 → 选最大者按 1 / 0 分组 → 子组递归。

### 本章例子结果速查

- 5 点矩阵合并高度：single 2/3/4/5，complete 2/3/5/10。
- 7 对象 polythetic：1 → 3 → 2 入 A，分裂 {1,2,3} / {4,5,6,7}。5 记录 monothetic：选 A，{2,3,4} / {1,5}。

### 关键英文定义（考场可直接用）

- *"Agglomerative methods successively fuse the data into groups. Divisive methods separate the data successively into finer groups."*

### 常见陷阱

- Complete linkage 用 max **算距离**，每步仍**合并最小**的两簇。
