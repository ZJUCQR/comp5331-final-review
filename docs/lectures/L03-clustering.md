# L03 · 聚类 (Clustering)

!!! abstract "历年 Final 考到本章"
    [2019 Q4(a)](../papers/final-2019.md#q4a) · [2020 Q3 Version A](../papers/final-2020.md#q3-va) · [2020 Q3 Version B](../papers/final-2020.md#q3-vb) · [2020 Q5(a)](../papers/final-2020.md#q5a) · [2026 Q2](../papers/final-2026.md#q2)

## 聚类问题与动机 { #sec-1-clustering-motivation }

### 什么是聚类 (Clustering) { #s2 }

![L03 Slide 2](../assets/slides/L03/s002.jpg){ .slide loading=lazy }

表格是学生的 **Computer**、**History** 两科成绩，每个学生是二维空间里的一个点（右图）。图中的点自然分成两团：

- **Cluster 1**：Computer 高、History 低（如 Raymond 100/40、Louis 90/45）。
- **Cluster 2**：History 高、Computer 低（如 Wyman 20/95）。

**Problem: to find all clusters**，即把数据分成若干簇，使**簇内相似度高、簇间相似度低**。数据事先没有类别标签（无监督），每个簇代表什么含义要在聚类之后由人去解读。

### 为什么要聚类：实用目的 (Clustering for Utility) { #s3 }

![L03 Slide 3](../assets/slides/L03/s003.jpg){ .slide loading=lazy }

**Clustering for Utility**：把聚类当作处理数据的工具。

- **Summarization**（概括）：用少数几个簇（每簇的中心和点数）概括整个数据集。
- **Compression**（压缩）：每个点只存所属簇的编号，另存一张簇中心表，用簇中心近似代替原数据（有损压缩）。

### 为什么要聚类：理解数据 (Clustering for Understanding) { #s4 }

![L03 Slide 4](../assets/slides/L03/s004.jpg){ .slide loading=lazy }

**Clustering for Understanding**：簇本身就是要发现的知识。课件列出的应用：

| 领域 | 课件原文 | 含义 |
|---|---|---|
| **Biology** | Group different species | 把生物分成不同物种 |
| **Psychology and Medicine** | Group medicine | 把药物分组 |
| **Business** | Group different customers for marketing | 把顾客分群做定向营销 |
| **Network** | Group different types of traffic patterns | 把网络流量分成不同模式 |
| **Software** | Group different programs for data analysis | 把程序分组做数据分析 |

## K-means 聚类 { #sec-1-k-means }

### K-means 的基本设定 (K-mean Clustering) { #s6 }

![L03 Slide 6](../assets/slides/L03/s006.jpg){ .slide loading=lazy }

- **Suppose that we have n example feature vectors x1, x2, …, xn, and we know that they fall into k compact clusters, k < n**：有 $n$ 个特征向量，并且**已知**它们落在 $k$ 个紧凑的簇里。
- **Let mi be the mean of the vectors in cluster i**：$\mathbf{m}_i$ 是簇 $i$ 中所有向量的均值（逐坐标平均），$\mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}$。
- **x is in cluster i if distance from x to mi is the minimum of all the k distances**：$\mathbf{x}$ 归入离它最近的那个均值所在的簇（最近均值规则）。

$$
\mathbf{x}\in C_i\iff d(\mathbf{x},\mathbf{m}_i)=\min_{1\le j\le k}d(\mathbf{x},\mathbf{m}_j)
$$

难点在于循环依赖：知道簇才能算均值，知道均值才能分簇。所以下一页的算法先猜均值，再反复迭代。"$k$ 已知"是这个方法的前提。

### K-means 算法流程 (Procedure for finding k-means) { #s7 }

![L03 Slide 7](../assets/slides/L03/s007.jpg){ .slide loading=lazy }

1. **Make initial guesses for the means m1, m2, …, mk**：先猜 $k$ 个初始均值。
2. **Assign each data point to the cluster whose mean is the nearest**：每个点归入均值离它最近的簇（分配步）。
3. **Calculate the mean of each cluster**，**for i from 1 to k, replace mi with the mean of all examples for cluster i**：把每个 $\mathbf{m}_i$ 换成簇 $i$ 当前所有点的均值（更新步）。
4. **Until there is no change in any mean**：重复 2–3，直到所有均值都不再变化，这时分配也不再变化，算法停止。

每一轮先用旧均值把**所有**点分配完，再统一更新均值。

### K-means 图解：k=2 的完整迭代 { #s8 }

![L03 Slide 8](../assets/slides/L03/s008.jpg){ .slide loading=lazy }

图解 $k=2$ 的完整过程，按箭头顺序看：

1. 左上：**Arbitrarily choose k means**，两个红点是随意选的初始均值（约 $(1,3.2)$ 和 $(8.9,4.2)$）。
2. 上中：**Assign each objects to most similar center**，每个点归入最近的均值，圈出两簇。
3. 右上：**Update the cluster means**，红点移到各簇的均值处。
4. 右下：**reassign**，用新均值重新分配，有两个点换了簇。
5. 左下：再次 **Update the cluster means**。之后再 reassign 时分配不再变化，算法停止。

按图中 10 个点 $(3,8),(4,7),(3,6),(4,5),(3,4),(5,1),(5,5),(7,4),(8,5),(7,3)$ 计算（左上图有一点画在 $(7,5)$，后四幅图均为 $(7,4)$，按 $(7,4)$ 计算）：

- **第 1 轮分配**：$C_1=\lbrace(3,8),(4,7),(3,6),(4,5),(3,4),(5,1)\rbrace$，$C_2=\lbrace(5,5),(7,4),(8,5),(7,3)\rbrace$。例如 $(5,1)$ 到两个均值的距离为 4.57 和 5.04，$(5,5)$ 为 4.39 和 3.98。
- **第 1 轮更新**：

$$
\mathbf{m}_1=\left(\frac{3+4+3+4+3+5}{6},\frac{8+7+6+5+4+1}{6}\right)=\left(\frac{22}{6},\frac{31}{6}\right)\approx(3.67,5.17)
$$

$$
\mathbf{m}_2=\left(\frac{5+7+8+7}{4},\frac{5+4+5+3}{4}\right)=\left(\frac{27}{4},\frac{17}{4}\right)=(6.75,4.25)
$$

- **第 2 轮分配**：其余点不变，两点换簇。$(5,5)$ 到两均值的平方距离为 $\frac{65}{36}\approx 1.81$ 和 3.625，换到 $C_1$。$(5,1)$ 为 $\frac{689}{36}\approx 19.14$ 和 13.625，换到 $C_2$。
- **第 2 轮更新**：$C_1=\lbrace(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)\rbrace$，$C_2=\lbrace(5,1),(7,4),(8,5),(7,3)\rbrace$。

$$
\mathbf{m}_1=\left(\frac{22}{6},\frac{8+7+6+5+4+5}{6}\right)=\left(\frac{11}{3},\frac{35}{6}\right)\approx(3.67,5.83),\qquad \mathbf{m}_2=\left(\frac{27}{4},\frac{1+4+5+3}{4}\right)=(6.75,3.25)
$$

- **第 3 轮分配**：各点到两均值的距离分别为 (3,8) 2.27/6.05、(4,7) 1.21/4.65、(3,6) 0.69/4.65、(4,5) 0.90/3.26、(3,4) 1.95/3.82、(5,5) 1.57/2.47，都归 $C_1$。(5,1) 5.01/2.85、(7,4) 3.80/0.79、(8,5) 4.41/2.15、(7,3) 4.37/0.35，都归 $C_2$。**分配不变，均值不变，算法停止。**

最终结果：Cluster 1 为 $(3,8),(4,7),(3,6),(4,5),(3,4),(5,5)$，mean $=(3.67,5.83)$。Cluster 2 为 $(5,1),(7,4),(8,5),(7,3)$，mean $=(6.75,3.25)$。

### K-means 的初始化 (Initialization of k-means) { #s9 }

![L03 Slide 9](../assets/slides/L03/s009.jpg){ .slide loading=lazy }

- **The way to initialize the means was not specified**：算法没有规定怎样选初始均值。常用做法是 **randomly choose k of the examples**，从样本中随机挑 $k$ 个作为初始均值。
- **The results produced depend on the initial values for the means, and it frequently happens that suboptimal partitions are found**：结果依赖初值，经常停在次优划分（局部最优）上。
- **The standard solution is to try a number of different starting points**：多试几组不同的初始均值，取其中最好的结果。

### K-means 的缺点 (Disadvantages of k-means) { #s10 }

![L03 Slide 10](../assets/slides/L03/s010.jpg){ .slide loading=lazy }

1. **In a "bad" initial guess, there are no points assigned to the cluster with the initial mean mi**：初值选得不好时，某个 $\mathbf{m}_i$ 一个点都分不到（空簇），它无法更新，最后实际得到的簇少于 $k$ 个。
2. **The value of k is not user-friendly. This is because we do not know the number of clusters before we want to find clusters**：必须事先给出 $k$，但在找簇之前并不知道数据里有几个簇。

!!! quote "2026 课上老师补充（16 Sept）"
    **goodness of clustering** = avg. dist. bet. a point and its nearest mean（越小越好）。

### ✍️ 练习 · 2026 HW1 Q3 · k-means 手算（不同 k 与初始均值）与优缺点 { #HW26-1-Q3 }

<span class="src src-hw26">2026 HW1 Q3</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：每轮先用当前均值把全部 8 个点分到最近的均值，再重算每个簇的均值，均值不变就停止。比较远近只需比较平方距离 $(\Delta x)^2+(\Delta y)^2$。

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

    第 2 轮分配：$x_1$–$x_7$ 到新 $m_1$ 的平方距离分别约为 32.84、39.69、38.55、59.12、87.69、75.27、73.98，都远小于它们到 $m_2$ 的平方距离（305–841）。$x_8$ 到 $m_2$ 的距离是 0。分配不变，所以均值不变，**算法停止**。$x_8=(10,30)$ 离其他点很远，独占一个均值，其余 7 个点挤在另一个簇。

    **(a)(ii)** $k=2$，初始均值 $m_1=(3,10)$，$m_2=(15,10)$。

    第 1 轮分配（平方距离）：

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

    第 1 轮更新：$C_1=\lbrace x_2,x_4,x_6\rbrace$，$m_1=\left(\frac{3+3+1}{3},\frac{10+14+7}{3}\right)=\left(\frac{7}{3},\frac{31}{3}\right)\approx(2.33,10.33)$。$C_2=\lbrace x_1,x_3,x_5,x_7,x_8\rbrace$，$m_2=\left(\frac{15+15+18+10+10}{5},\frac{10+12+13+1+30}{5}\right)=\left(\frac{68}{5},\frac{66}{5}\right)=(13.6,13.2)$。

    第 2 轮分配（均值 $(2.33,10.33)$、$(13.6,13.2)$，平方距离）：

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

    用分数精确核对 $x_7$：到 $m_1$ 为 $\left(10-\frac{7}{3}\right)^2+\left(1-\frac{31}{3}\right)^2=\frac{529+784}{9}=\frac{1313}{9}\approx145.89$，到 $m_2$ 为 $3.6^2+12.2^2=12.96+148.84=161.8$。所以 $x_7$ 从 C2 换到 C1。

    第 2 轮更新：$C_1=\lbrace x_2,x_4,x_6,x_7\rbrace$，$m_1=\left(\frac{3+3+1+10}{4},\frac{10+14+7+1}{4}\right)=\left(\frac{17}{4},8\right)=(4.25,8)$。$C_2=\lbrace x_1,x_3,x_5,x_8\rbrace$，$m_2=\left(\frac{15+15+18+10}{4},\frac{10+12+13+30}{4}\right)=\left(\frac{29}{2},\frac{65}{4}\right)=(14.5,16.25)$。

    第 3 轮分配（均值 $(4.25,8)$、$(14.5,16.25)$，每项为到 $m_1$ / 到 $m_2$ 的平方距离）：$x_1$ 119.56 / 39.31 → C2，$x_2$ 5.56 / 171.31 → C1，$x_3$ 131.56 / 18.31 → C2，$x_4$ 37.56 / 137.31 → C1，$x_5$ 214.06 / 22.81 → C2，$x_6$ 11.56 / 267.81 → C1，$x_7$ 82.06 / 252.81 → C1，$x_8$ 517.06 / 209.31 → C2。分配不变，**停止**。

    **(a)(iii)** $k=3$，初始均值 $m_1=(10,1)$，$m_2=(10,30)$，$m_3=(3,10)$。

    第 1 轮分配（三个数依次是到 $m_1$、$m_2$、$m_3$ 的平方距离）：

    | 点 | 平方距离 | 归入 |
    |---|---|---|
    | $x_1$ | 106 / 425 / 144 | C1 |
    | $x_2$ | 130 / 449 / 0 | C3 |
    | $x_3$ | **146** / 349 / **148** | C1（只差 2） |
    | $x_4$ | 218 / 305 / 16 | C3 |
    | $x_5$ | 208 / 353 / 234 | C1 |
    | $x_6$ | 117 / 610 / 13 | C3 |
    | $x_7$ | 0 / 841 / 130 | C1 |
    | $x_8$ | 841 / 0 / 449 | C2 |

    第 1 轮更新：$C_1=\lbrace x_1,x_3,x_5,x_7\rbrace$，$m_1=\left(\frac{15+15+18+10}{4},\frac{10+12+13+1}{4}\right)=\left(\frac{58}{4},\frac{36}{4}\right)=(14.5,9)$。$C_2=\lbrace x_8\rbrace$，$m_2=(10,30)$。$C_3=\lbrace x_2,x_4,x_6\rbrace$，$m_3=\left(\frac{7}{3},\frac{31}{3}\right)\approx(2.33,10.33)$。

    第 2 轮分配（到 $m_1$ / $m_2$ / $m_3$ 的平方距离）：$x_1$ 1.25 / 425 / 160.56 → C1，$x_2$ 133.25 / 449 / 0.56 → C3，$x_3$ 9.25 / 349 / 163.22 → C1，$x_4$ 157.25 / 305 / 13.89 → C3，$x_5$ 28.25 / 353 / 252.56 → C1，$x_6$ 186.25 / 610 / 12.89 → C3，$x_7$ 84.25 / 841 / 145.89 → C1，$x_8$ 461.25 / 0 / 445.56 → C2。分配不变，**停止**。

    **(a)(iv)** $k=4$，初始均值 $m_1=(10,1)$、$m_2=(10,30)$、$m_3=(3,10)$、$m_4=(15,10)$。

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

    第 1 轮更新：$C_1=\lbrace x_7\rbrace$，$m_1=(10,1)$。$C_2=\lbrace x_8\rbrace$，$m_2=(10,30)$。$C_3=\lbrace x_2,x_4,x_6\rbrace$，$m_3=\left(\frac{7}{3},\frac{31}{3}\right)$。$C_4=\lbrace x_1,x_3,x_5\rbrace$，$m_4=\left(\frac{15+15+18}{3},\frac{10+12+13}{3}\right)=\left(16,\frac{35}{3}\right)\approx(16,11.6667)$。

    第 2 轮分配：$x_1$、$x_3$、$x_5$ 到 $m_4$ 的平方距离只有 3.78、1.11、5.78，仍归 C4。$x_2$、$x_4$、$x_6$ 到 $m_3$ 分别为 0.56、13.89、12.89，仍归 C3。$x_7$ 到 $m_1$ 为 0（到 $m_3$、$m_4$ 为 145.89、149.78），仍归 C1。$x_8$ 仍归 C2。分配不变，**停止**。

    **(a) 官方答案**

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

    **(b) 分析**：优点看实现和理解的难度。缺点看 (a)：每小问都要先给定 $k$，而且 (i) 与 (ii) 同为 $k=2$，只是初始均值不同，结果完全不同。所以两个缺点是 $k$ 难定、对初始均值敏感，对应的改进是多试几个 $k$、多试几组初始均值。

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

<span class="src src-hw26">2026 HW1 Q5(a)</span> <span class="ans ans-official">有官方解答</span>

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

    **分析**：中心越多，每个点离最近中心只会越近，所以 $e_k$ 随 $k$ 增大而不增。$k=n$ 时每个点自己就是中心，$e_n=0$，之后一直是 0，这时"收敛"条件才一定满足。于是 $k$ 被推到 $n$，每个点自成一簇，没有把相似的点分在一起。

    **第 2 部分：改进算法（官方）**

    *We define S(p) for a data point p as $S(p)=(b-a)/\max(a,b)$, where a is the mean intra-cluster distance (from p to other points in the same cluster) and b is the mean nearest-cluster distance (from p to all the points in the "nearest cluster" that p is not part of), which can also be thought as a type of inter-cluster distance. S(p)=0 if p is the only one point in the its cluster. The "nearest cluster" of p is set to the one with the smallest mean distance from p to all the points in it. It is also called Silhouette Coefficient. Let $d_k$ be the average Silhouette Coefficient over all data points.*

    *Alg:*

    - *a. First, compute $d_k$.*
    - *b. We change Step 4 from $e_k$ to $d_k$.*
    - *c. We change Step 5 to the following: We repeat Step 3 to Step 4 for different possible values of k and obtain the corresponding values of $d_k$.*
    - *d. We find the k s.t. $d_k$ is maximized.*

    **分析**：$S(p)$ 在 $[-1,1]$ 之间。$a$ 远小于 $b$（簇内紧凑、离别的簇远）时 $S(p)$ 接近 1，$a\approx b$ 时接近 0，$a>b$ 时为负。所以 $d_k$ 越大聚类越好。算法就是对一系列候选 $k$ 各跑一次 k-means，取平均轮廓系数 $d_k$ **最大**的 $k$。

    **第 3 部分：为什么更好（官方理由）**

    1. **$k$ 比真实簇数大**：一个真实簇被多个均值瓜分，近邻点被分到不同组，$p$ 的"最近的别的簇"离得很近 → $b$ 小 → $d_k$ 小。
    2. **$k$ 比真实簇数小**：多个真实簇共用一个均值。
        - **Case 1**（3 个真实簇，$k=2$，中间的 Cluster 2 被劈成两半）：*when k=2, cluster 2 is split into group 1 and group 2. It is easy to see that $d_k$ is small since the inter-cluster distance b is small and the intra-cluster distance a is large.*
        - **Case 2**（4 个真实簇，$k=2$ 时每组含两个相距较远的真实簇，$a$ 大。$k=4$ 时 $a$ 变小，$d_4>d_2$）：*Obviously, $d_k$ in this case is larger because its intra-cluster a is smaller.*

    官方结论：*In conclusion, if we find k s.t. $d_k$ is maximized, we can find a good value for the number of clusters.*

    另外，单点簇的 $S(p)=0$，所以 $k=n$ 时 $d_n=0$，不会像原方法那样被推到 $k=n$。

## 顺序 K-means { #sec-1-sequential-k-means }

### 为什么需要顺序 K-means (Sequential k-Means Clustering) { #s12 }

![L03 Slide 12](../assets/slides/L03/s012.jpg){ .slide loading=lazy }

- **Update the means one example at a time, rather than all at once**：每拿到一个样本就更新一次均值，而不是像原始 k-means 那样把全部点分配完再统一更新。
- **This is particularly attractive when we acquire the examples over a period of time, and we want to start clustering before we have seen all of the examples**：样本陆续到达，想在看到全部样本之前就开始聚类时特别合适。
- 下一页给出这种顺序处理 (**operates sequentially**) 的 k-means 版本。

### 顺序 K-means 算法 (Sequential k-Means Clustering) { #s13 }

![L03 Slide 13](../assets/slides/L03/s013.jpg){ .slide loading=lazy }

- 每个簇记一个均值 $\mathbf{m}_i$ 和一个计数 $n_i$（已分到该簇的样本数），**Set the counts to zero**：计数初始为 0。
- **Until interrupted**：没有收敛条件，来一个样本处理一个，直到外部中断。
- **Acquire the next example, x**，**If mi is closest to x**：新样本 $\mathbf{x}$ 只更新离它最近的那**一个**均值。先 **Increment ni**，再用下式更新：

$$
\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)
$$

这个更新式是平均数的增量形式，所以 $\mathbf{m}_i$ 始终恰好等于目前分到簇 $i$ 的所有样本的平均。每个样本只在到达时分配一次，之后不再重新分配。

!!! quote "2026 课上老师补充（16 Sept）"
    $n_i$ 从 0 开始，**先加 1 再更新**：第一个点 $m_1\leftarrow x_1$（初值被覆盖）。

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 证明顺序 k-means 的均值更新式 { #EX26-18Sept-1 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    $x_j$ : the j-th example in cluster i

    $m_i(t)$ : the mean vector of cluster i containing t examples

    Consider that x is the t-th example in cluster i.

    Show that

    $$
    m_i(t)=m_i(t-1)+\frac{1}{t}\bigl(x_t-m_i(t-1)\bigr)
    $$

??? success "分步解析与答案"
    **思路**：按定义写出 $t$ 个点与 $t-1$ 个点的平均，再用"前 $t-1$ 个点的和 $=(t-1)\cdot m_i(t-1)$"替换旧的和。这里 $t$ 是加上新点 $x_t$ 之后簇 $i$ 的点数，即课件中先加 1 之后的 $n_i$。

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

    **关键一步**（第 2 行）：$(*)$ 两边同乘 $t-1$ 得 $x_1+\dots+x_{t-1}=(t-1)\,m_i(t-1)$，即旧数据总和 = 旧均值 × 旧点数，所以不用保存旧数据。因此顺序 k-means 的更新不是近似，$m_i$ 恰好等于目前分到簇 $i$ 的所有点的平均值。$t=1$ 时 $m_i(1)=x_1$。

### ✍️ 练习 · 历年作业 HW1 Q6(c) · 原始 k-means 与顺序 k-means 的结果一定相同吗？ { #PHW1-Q6 }

<span class="src src-hwpast">历年作业 HW1 Q6</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(15, 10), x<sub>2</sub>: (3, 10), x<sub>3</sub>: (15, 12), x<sub>4</sub>: (3, 14), x<sub>5</sub>: (18, 13), x<sub>6</sub>: (1, 7), x<sub>7</sub>: (10, 1), x<sub>8</sub>: (10, 30)

    Consider algorithm k-means.

    (c) In class, we learnt "original k-means clustering" and "sequential k-means clustering". We knew that "sequential k-means clustering" is used when we acquire data points over a period of time, and we want to start clustering before we have seen all data points. Assume that each of these two clustering methods start with the same initial means. Let O<sub>1</sub> be the output (i.e., the clustering result) of "original k-means clustering" and O<sub>2</sub> be the output (i.e., the clustering result) of "sequential k-means clustering". Is it always true that O<sub>1</sub> is equal to O<sub>2</sub>? If yes, please elaborate it briefly. If no, please give an example showing that O<sub>1</sub> is not equal to O<sub>2</sub> and illustrate it.

??? success "分步解析与答案"
    **思路**：original 反复对所有点重新分配，直到均值不变。sequential 每个点只在到达时分配一次，之后不再重新分配，结果还取决于到达顺序。所以只要构造一个"早期点的分配在 sequential 中改不回来"的例子，就能让两者结果不同。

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

    *图 3（$O_1$）*：**竖着切**成左右两簇，均值在左、右块中心。*图 4（$O_2$）*：**横着切**成上下两簇，均值在顶部中间、底部中间。

    *As shown above, O<sub>1</sub> is not equal to O<sub>2</sub>.*

    **为什么两者不同**：original 反复多轮分配和更新后，两个均值移到左、右块中心，得到"左右"两簇。sequential 中点按 1（左上）、2（左下）、3（右上）、4（右下）……的顺序一上一下交替到达，两个均值很快变成"顶部中间"和"底部中间"。早期点的分配不会撤销，之后的点也按这两个均值分配，最终得到"上下"两簇。

## 遗忘式顺序 K-means { #sec-1-forgetful-k-means }

### 遗忘式顺序 K-means 算法 (Forgetful Sequential k-means) { #s15 }

![L03 Slide 15](../assets/slides/L03/s015.jpg){ .slide loading=lazy }

- **Replace the counts by constants**：把步长 $\frac{1}{n_i}$ 换成一个常数 $a$（**a is a constant between 0 and 1**），于是不再需要计数 $n_i$。
- 算法：先猜初始均值 $\mathbf{m}_1,\dots,\mathbf{m}_k$。**Until interrupted**，每来一个样本 $\mathbf{x}$，若 $\mathbf{m}_i$ 离它最近，则做下式更新。

$$
\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\,\mathbf{x}
$$

新均值 = 旧均值占 $1-a$ 加新样本占 $a$。$a$ 越大越偏重新样本，$a=1$ 时均值直接等于最新样本。

### 均值是指数衰减的加权平均 (Forgetful Sequential k-means) { #s16 }

![L03 Slide 16](../assets/slides/L03/s016.jpg){ .slide loading=lazy }

- 这种做法叫 **"forgetful" sequential k-means procedure**。
- **mi is a weighted average of the examples that were closest to mi, where the weight decreases exponentially with the "age" to the example**：$\mathbf{m}_i$ 是分到它的样本的加权平均，样本越旧（age 越大）权重越小，按指数衰减。
- 设 $m_0$ 是均值的初值，$x_k$ 是用来形成 $m_i$ 的 $n$ 个样本中的第 $k$ 个，则有下式。

$$
m_n=(1-a)^n m_0+a\sum_{k=1}^{n}(1-a)^{n-k}x_k
$$

$m_n$ 的下标 $n$ 表示更新了 $n$ 次之后，不是第 $n$ 个簇。求和下标 $k$ 是样本编号，不是簇数。第 $k$ 个样本的年龄是 $n-k$，权重为 $a(1-a)^{n-k}$，最新的 $x_n$ 权重为 $a$，越旧越小。$m_0$ 的权重是 $(1-a)^n$。全部权重之和为 1，所以确实是加权平均：

$$
(1-a)^n+a\sum_{k=1}^{n}(1-a)^{n-k}=(1-a)^n+a\cdot\frac{1-(1-a)^n}{a}=1
$$

### 手写推导：数学归纳法证明 { #s17 }

![L03 Slide 17](../assets/slides/L03/s017.jpg){ .slide loading=lazy }

手写稿用数学归纳法证明上一页的公式。稿中第 2、3 行把 $a\cdot x_n$ 误写成了 $a\cdot x_k$，下面已改正：

$$
\begin{aligned}
m_{n-1}&=(1-a)^{n-1}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-1-k}x_k\\
m_n&=(1-a)\,m_{n-1}+a\cdot x_n\\
&=(1-a)^{n}m_0+a\sum_{k=1}^{n-1}(1-a)^{n-k}x_k+a\,x_n\\
&=(1-a)^{n}m_0+a\left[\sum_{k=1}^{n}(1-a)^{n-k}x_k\right]
\end{aligned}
$$

- 第 1 行是归纳假设：公式对 $m_{n-1}$ 成立。
- 第 2 行是一次更新 $m_n=m_{n-1}+a(x_n-m_{n-1})$ 整理后的形式。
- 第 3 行：代入归纳假设，把 $(1-a)$ 乘进去，$m_0$ 的系数变成 $(1-a)^n$，求和中每项的指数变成 $n-k$。
- 第 4 行：多出的 $a\,x_n=a(1-a)^{n-n}x_n$ 正是求和中 $k=n$ 的一项，并入后求和上限变为 $n$，得证。
- 基础情形 $n=0$：求和为空，右边等于 $m_0$，成立。

### 遗忘的含义与适用场景 (Forgetful Sequential k-means) { #s18 }

![L03 Slide 18](../assets/slides/L03/s018.jpg){ .slide loading=lazy }

- **The initial value m0 is eventually forgotten**：$m_0$ 的权重 $(1-a)^n$ 随更新次数增加趋于 0。
- **Recent examples receive more weight than ancient examples**：新样本的权重大于旧样本。
- **This variation of k-means is particularly simple to implement**：连计数都不用记。
- **It is attractive when the nature of the problem changes over time and the cluster centres "drift"**：簇中心随时间漂移时，普通 sequential 版本对所有旧样本等权，均值会被旧数据拖住，forgetful 版本能跟上新位置。

**三种 k-means 对比**

| | Original | Sequential | Forgetful sequential |
|---|---|---|---|
| 何时更新均值 | 全部点分配完后统一更新，反复多轮 | 每来一个点更新一个均值 | 同左 |
| 步长 | — | $\frac{1}{n_i}$（递减） | 常数 $a$ |
| 样本权重 | 簇内每点相同 | 簇内每点相同 | 按年龄指数衰减 $a(1-a)^{n-k}$ |
| 旧点会重新分配吗 | 会 | 不会 | 不会 |
| 需要存储 | 全部数据 | $k$ 个均值和 $k$ 个计数 | 仅 $k$ 个均值 |
| 适用 | 静态数据集 | 数据流，分布稳定 | 数据流，簇中心漂移 |

### ✍️ 练习 · 2026 课堂练习（18 Sept）· 遗忘式顺序 k-means 的闭式公式 { #EX26-18Sept-2 }

<span class="src src-ex26">2026 课堂练习（18 Sept）</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    $x_j$ : the first j-th example in cluster i

    $m_j$ : the mean vector of cluster i after the first j-th examples are added

    Show that

    $$
    m_n=(1-a)^n m_0+\sum_{k=1}^{n}(1-a)^{n-k}\,a\,x_k
    $$

??? success "分步解析与答案"
    **思路**：把一次更新改写成 $m_n=(1-a)\,m_{n-1}+a\,x_n$，记为 $(*)$。反复用 $(*)$ 逐层展开，直到出现 $m_0$，再写成求和形式。

    **Step 1：数值例子**（$a=0.8$，$1-a=0.2$，$n=3$）

    $$
    \begin{aligned}
    m_3&=0.2^3\,m_0+0.8\sum_{k=1}^{3}0.2^{3-k}\,x_k\\
    &=\underbrace{0.2^3}_{W_0}\cdot m_0+\underbrace{0.8\cdot0.2^2}_{W_1}\,x_1+\underbrace{0.8\cdot0.2^1}_{W_2}\,x_2+\underbrace{0.8\cdot0.2^0}_{W_3}\,x_3
    \end{aligned}
    $$

    $W_0=0.008$，$W_1=0.8\times0.04=0.032$，$W_2=0.8\times0.2=0.16$，$W_3=0.8$。四个权重之和 $0.008+0.032+0.16+0.8=1$，所以 $m_3$ 是加权平均，最新的 $x_3$ 权重最大（0.8），初值 $m_0$ 只剩 0.008。

    **Step 2：一般证明（官方写法）**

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

    **每一行在做什么**：第 2 行就是 $(*)$，新均值 = 旧均值占 $1-a$ 加新样本占 $a$。$(*)$ 对每个时刻都成立，把其中三个下标同时减 1、减 2，得 $m_{n-1}=(1-a)\,m_{n-2}+a\,x_{n-1}$ 和 $m_{n-2}=(1-a)\,m_{n-3}+a\,x_{n-2}$，依次代入（第 3、5 行）。每展开一层，$m$ 前多乘一个 $(1-a)$，并多出一项 $a\,x$。展开 $n$ 层后 $m_0$ 的系数是 $(1-a)^n$，$x_k$ 的系数是 $(1-a)^{n-k}a$，$n-k$ 就是 $x_k$ 的年龄。

## 层次聚类与树状图 { #sec-1-hierarchical-dendrogram }

### 层次聚类的两大类 (Hierarchical Clustering Methods) { #s20 }

![L03 Slide 20](../assets/slides/L03/s020.jpg){ .slide loading=lazy }

**The partition of data is not done at a single step**：层次聚类不是一步分好，而是逐步进行，得到一层套一层的嵌套划分。

- **Agglomerative**（凝聚式，自底向上）：**successively fusions of the data into groups**。每个点先自成一簇，每步合并最近的两簇，直到只剩一个簇。$n$ 个点共需 $n-1$ 次合并。
- **Divisive**（分裂式，自顶向下）：**separate the data successively into finer groups**。所有点先在一个簇，逐步一分为二，分成越来越细的组。

结果包含所有粒度的划分，簇数可以事后再决定。

### 树状图 (Dendrogram) { #s21 }

![L03 Slide 21](../assets/slides/L03/s021.jpg){ .slide loading=lazy }

**Hierarchic grouping can be represented by two-dimensional diagram known as a dendrogram**：层次聚类的结果画成**树状图** (dendrogram)。

- 右侧是叶子（数据点 1–5），横轴 **Distance** 右端为 0，向左增大。
- 每条竖线代表一次合并，竖线的横坐标就是这两簇合并时的距离。
- 本图：1 和 2 在 2.0 合并，3 和 4 在 3.0 合并，(3 4) 与 5 在 4.0 合并，(3 4 5) 与 (1 2) 在约 5.0 处合并。
- 在某个距离处竖切一刀，比它大的合并撤销、比它小的保留，就得到一个划分。例如在 4.0–5.0 之间切得 (1 2)、(3 4 5) 两簇，在 3.0–4.0 之间切得 (1 2)、(3 4)、5 三簇。要得到 $k$ 个簇，就撤销最顶上的 $k-1$ 次合并。

## 单链接 (Single Linkage) { #sec-1-single-linkage }

### 簇间距离的五种定义 (Distance) { #s22 }

![L03 Slide 22](../assets/slides/L03/s022.jpg){ .slide loading=lazy }

两个簇之间的距离有五种定义（**linkage**），后面逐一讲，本页先圈出 **Single Linkage**。"跨簇点对"指一个点来自 $A$、另一个点来自 $B$ 的点对。

| 名称 | 簇 $A$、$B$ 之间的距离 |
|---|---|
| **Single linkage** 单链接 | 跨簇点对距离的**最小值** |
| **Complete linkage** 全链接 | 跨簇点对距离的**最大值** |
| **Group average linkage** 组平均 | 所有跨簇点对距离的**平均值** |
| **Centroid linkage** 质心 | 两簇**均值向量**之间的距离 |
| **Median linkage** 中位 | 同样用两簇中心的距离，但合并后的新中心取两个旧中心的**中点** |

### 单链接的定义 (Single Linkage) { #s23 }

![L03 Slide 23](../assets/slides/L03/s023.jpg){ .slide loading=lazy }

- **Single linkage**，**also known as the nearest neighbor technique**（最近邻技术）。
- **Distance between groups is defined as that of the closest pair of data, where only pairs consisting of one record from each group are considered**：只看一个点来自 A、一个点来自 B 的点对，取其中最近那一对的距离。图中箭头连的就是 Cluster A 与 Cluster B 之间最近的两点。

$$
D_{\text{single}}(A,B)=\min_{a\in A,\,b\in B}d(a,b)
$$

合并 $A$、$B$ 后，新簇到其他簇 $C$ 的距离只需在两个旧距离里取小的：

$$
D_{\text{single}}(C,A\cup B)=\min\left(D_{\text{single}}(C,A),\,D_{\text{single}}(C,B)\right)
$$

### 单链接例子 第 1 步：合并 1 和 2 { #s24 }
<span id="s25"></span>

![L03 Slide 24](../assets/slides/L03/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 25 页原图（过渡页）"
    ![L03 Slide 25](../assets/slides/L03/s025.jpg){ .slide loading=lazy }

接下来四组页面用同一个 5 点距离矩阵演示 single linkage 的凝聚式聚类。每页左边是当前矩阵（下三角），右边是合并后的新矩阵，下方是树状图。每一步都做同样的事：找当前矩阵的最小元素，合并这两簇，在树状图上按这个距离连起来，再只重算新簇那一行，其余元素照抄。

原始距离矩阵：

| | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| **1** | 0.0 | | | | |
| **2** | 2.0 | 0.0 | | | |
| **3** | 6.0 | 5.0 | 0.0 | | |
| **4** | 10.0 | 9.0 | 4.0 | 0.0 | |
| **5** | 9.0 | 8.0 | 5.0 | 3.0 | 0.0 |

**第 1 步**：最小元素是 $d(1,2)=2.0$（黄圈），合并成 (12)，树状图上 1、2 在 2.0 处连起来。新簇到其他点的距离取 min：

- $D((12),3)=\min(d(1,3),d(2,3))=\min(6.0,5.0)=5.0$
- $D((12),4)=\min(d(1,4),d(2,4))=\min(10.0,9.0)=9.0$
- $D((12),5)=\min(d(1,5),d(2,5))=\min(9.0,8.0)=8.0$
- 其余照抄：$d(3,4)=4.0$，$d(3,5)=5.0$，$d(4,5)=3.0$。

| | (12) | 3 | 4 | 5 |
|---|---|---|---|---|
| **(12)** | 0.0 | | | |
| **3** | 5.0 | 0.0 | | |
| **4** | 9.0 | 4.0 | 0.0 | |
| **5** | 8.0 | 5.0 | 3.0 | 0.0 |

第 25 页是过渡页，只留下新矩阵和树状图，作为下一步的起点。

### 单链接例子 第 2 步：合并 4 和 5 { #s26 }
<span id="s27"></span>

![L03 Slide 26](../assets/slides/L03/s026.jpg){ .slide loading=lazy }

??? abstract "查看第 27 页原图（过渡页）"
    ![L03 Slide 27](../assets/slides/L03/s027.jpg){ .slide loading=lazy }

**第 2 步**：当前矩阵最小元素是 $d(4,5)=3.0$（黄圈），合并成 (4 5)，树状图上 4、5 在 3.0 处连起来。更新：

- $D((12),(45))=\min(D((12),4),D((12),5))=\min(9.0,8.0)=8.0$
- $D(3,(45))=\min(d(3,4),d(3,5))=\min(4.0,5.0)=4.0$
- $D((12),3)=5.0$ 照抄。

| | (12) | 3 | (45) |
|---|---|---|---|
| **(12)** | 0.0 | | |
| **3** | 5.0 | 0.0 | |
| **(45)** | 8.0 | 4.0 | 0.0 |

第 27 页是过渡页。

### 单链接例子 第 3 步：3 并入 (4 5) { #s28 }
<span id="s29"></span>

![L03 Slide 28](../assets/slides/L03/s028.jpg){ .slide loading=lazy }

??? abstract "查看第 29 页原图（过渡页）"
    ![L03 Slide 29](../assets/slides/L03/s029.jpg){ .slide loading=lazy }

**第 3 步**：最小元素是 $D(3,(45))=4.0$，3 并入 (4 5) 得到 (3 4 5)，树状图上在 4.0 处连起来。更新：

$$
D((12),(345))=\min\left(D((12),3),\,D((12),(45))\right)=\min(5.0,8.0)=5.0
$$

| | (12) | (345) |
|---|---|---|
| **(12)** | 0.0 | |
| **(345)** | 5.0 | 0.0 |

第 29 页是过渡页。

### 单链接例子 第 4 步：最终合并与完整树状图 { #s30 }

![L03 Slide 30](../assets/slides/L03/s030.jpg){ .slide loading=lazy }

**第 4 步**：只剩两簇，最后在 **5.0** 处合并 (12) 和 (3 4 5)，树状图完成。

| 步骤 | 合并的两簇 | 合并距离 | 合并后的簇 |
|---|---|---|---|
| 1 | 1 与 2 | 2.0 | (12)、3、4、5 |
| 2 | 4 与 5 | 3.0 | (12)、3、(45) |
| 3 | 3 与 (45) | 4.0 | (12)、(345) |
| 4 | (12) 与 (345) | 5.0 | (12345) |

### ✍️ 练习 · 2026 HW1 Q5(b) · 同时抓住“圆形簇”和“线形簇”的距离 { #HW26-1-Q5b }

<span class="src src-hw26">2026 HW1 Q5(b)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    (b) In a typical setting for k-menas, we calculate the distance between a point and a cluster by computing the Euclidean distance between a point and the center (or mean) of the cluster.

    However, this computation method can only capture "circular" clusters as shown below.

    *[图 1：两个由密集小圆点组成的、近似圆形的团块，一个在左上，一个在右边稍低处。]*

    In some cases, clusters are not "circular". Instead, they may appear as lines as shown below.

    *[图 2：两条细长、弯曲（带螺旋/钩子）的“蛇形”点链，每条只有一个点那么宽，每条链是一个簇。]*

    Please give a method or a distance function to capture both the "circular" clusters and the "appear-as-line" clusters.

??? success "分步解析与答案"
    **问题在哪**：点到中心的欧氏距离相当于用"圆"划分空间。弯曲长链的均值可能落在链外，链两端的点可能离另一簇的中心更近，于是一条链被切碎。

    **思路**：把"点到中心的距离"换成"点到簇中已有点的最近距离"（single linkage），簇沿着链一个点一个点地向外延伸。

    **官方答案**

    *The distance metric between a point p and the cluster center c can be modified as follows.*

    - *Let $X_p$ be a "special" cluster containing only p.*
    - *Let $X_c$ be the cluster representing the cluster center c which contains some assigned points.*
    - *The first assigned point of $X_c$ is the point closest to c for each c.*
    - *The distance metric between a point p and the cluster center c is equal to the distance between $X_p$ and $X_c$ according to the single linkage distance in an iterative manner.*
    - *While there are still remaining points, find a remaining point p and a cluster X such that the distance between p and X is the shortest and assign p to cluster X.*

    **逐条解释**

    1. **k-means 的 $k$ 个中心只当种子**：每个中心 $c$ 对应簇 $X_c$，第一个成员是离 $c$ 最近的数据点。
    2. **点到簇的距离改成单链接距离**，即 $p$ 到簇中已有点的最近距离：

        $$
        d(p,X_c)=\min_{q\in X_c}\lVert p-q\rVert
        $$

    3. **迭代分配**：在所有（未分配点 $p$，簇 $X$）组合中找 $d(p,X)$ 最小的一对，把 $p$ 加入 $X$，重复直到所有点分完。

    ```text
    Run k-means to get centers c1, ..., ck
    For each center c: X_c <- { the data point closest to c }
    R <- all remaining points
    While R is not empty:
        find p in R and cluster X minimizing d(p, X) = min_{q in X} dist(p, q)
        add p to X, remove p from R
    Return X_c1, ..., X_ck
    ```

    **为什么两种簇都能抓住**：线形簇中相邻点很近，每次被选中的都是链上紧挨着簇末端的点，簇沿链延伸直到整条链被吸收。圆形簇则从种子一圈圈向外扩张。

## 全链接 (Complete Linkage) { #sec-1-complete-linkage }

### 全链接的定义 (Complete Linkage) { #s32 }

![L03 Slide 32](../assets/slides/L03/s032.jpg){ .slide loading=lazy }

**Complete linkage**：**The distance between two clusters is given by the distance between their most distant members**，两簇距离取跨簇点对中**最远**那一对的距离。图中箭头连的是 Cluster A 与 Cluster B 中相距最远的两点。

$$
D_{\text{complete}}(A,B)=\max_{a\in A,\,b\in B}d(a,b)
$$

合并 $A$、$B$ 后的更新规则：

$$
D_{\text{complete}}(C,A\cup B)=\max\left(D_{\text{complete}}(C,A),\,D_{\text{complete}}(C,B)\right)
$$

每步合并时仍然选矩阵中**最小**的元素，max 只用于更新新簇到其他簇的距离。

### 全链接例子 第 1 步：合并 1 和 2 { #s33 }
<span id="s34"></span>

![L03 Slide 33](../assets/slides/L03/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 34 页原图（过渡页）"
    ![L03 Slide 34](../assets/slides/L03/s034.jpg){ .slide loading=lazy }

同一个 5 点矩阵，改用 complete linkage。树状图横轴刻度改成了 0–10.0。

**第 1 步**：最小元素仍是 $d(1,2)=2.0$，合并成 (12)，合并距离 2.0。第一次合并与 linkage 无关（单点簇之间只有一对点），但更新时改为取 max：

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

第 34 页是过渡页。

### Complete Linkage 例子（续）：第 2 次合并 4 与 5 { #s35 }
<span id="s36"></span>

![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }

??? abstract "查看第 35–36 页原图（逐步展示）"
    ![L03 Slide 35](../assets/slides/L03/s035.jpg){ .slide loading=lazy }
    ![L03 Slide 36](../assets/slides/L03/s036.jpg){ .slide loading=lazy }

**第 2 次合并**：矩阵最小元素是 $d(4,5)=3.0$（不是最大的 10.0），合并成 (4 5)，合并距离 3.0。更新：

- $D((45),(12))=\max(10.0,9.0)=10.0$
- $D((45),3)=\max(4.0,5.0)=5.0$
- $D((12),3)=6.0$ 照抄

| | (12) | 3 | (45) |
|---|---|---|---|
| **(12)** | 0.0 | | |
| **3** | 6.0 | 0.0 | |
| **(45)** | 10.0 | 5.0 | 0.0 |

对比 single linkage 这一步的 8.0、4.0，同一对簇的 complete 距离总是不小于 single 距离。

### Complete Linkage 第 3 次合并：3 并入 (4 5) { #s37 }
<span id="s38"></span>

![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }

??? abstract "查看第 37–38 页原图（逐步展示）"
    ![L03 Slide 37](../assets/slides/L03/s037.jpg){ .slide loading=lazy }
    ![L03 Slide 38](../assets/slides/L03/s038.jpg){ .slide loading=lazy }

**第 3 次合并**：3×3 矩阵中 6.0、10.0、5.0 最小的是 $D(3,(45))=5.0$（黄圈），3 并入 (4 5)，合并距离 5.0（single linkage 这一步是 4.0）。更新：

$$
D((12),(345))=\max\big(D((12),3),\,D((12),(45))\big)=\max(6.0,\,10.0)=10.0
$$

新矩阵只剩 (12) 与 (3 4 5)，距离 10.0。

### Complete Linkage 最后一次合并与完整树状图 { #s39 }

![L03 Slide 39](../assets/slides/L03/s039.jpg){ .slide loading=lazy }

最后在 **10.0** 处合并 (12) 和 (3 4 5)，树状图完成。与 single linkage 对比：

| 合并 | Single linkage | Complete linkage |
|---|---|---|
| 1 与 2 | 2.0 | 2.0 |
| 4 与 5 | 3.0 | 3.0 |
| 3 与 (45) | 4.0 | 5.0 |
| (12) 与 (345) | 5.0 | 10.0 |

本例两种 linkage 合并顺序相同、合并高度不同。在 5.0–10.0 之间切得 (12)、(345) 两簇，在 3.0–5.0 之间切得 (12)、3、(45) 三簇。

## 其他三种簇间距离：Group Average、Centroid、Median { #sec-2-other-linkages }

### Group Average Clustering（组平均法） { #s41 }

![L03 Slide 41](../assets/slides/L03/s041.jpg){ .slide loading=lazy }

**Group average**：**The distance between two clusters is defined as the average of the distances between all pairs of records (one from each cluster)**，取所有跨簇点对距离的平均。

$$
d_{AB}=\frac{1}{\lvert A\rvert\cdot\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}
$$

- 图中 Cluster A 有点 1、2，Cluster B 有点 3、4、5，共 $2\times 3=6$ 个跨簇点对（6 条箭头），所以 $d_{AB}=\frac{1}{6}(d_{13}+d_{14}+d_{15}+d_{23}+d_{24}+d_{25})$。
- 代入前面 5 点矩阵的距离：$d_{AB}=\frac{6+10+9+5+9+8}{6}=\frac{47}{6}\approx 7.83$，介于 single 的 5.0 与 complete 的 10.0 之间。
- 凝聚式聚类中合并 $A$、$B$ 后，新簇到簇 $C$ 的距离要按簇大小加权，等价于回到原始矩阵对所有跨簇点对重新求平均：

$$
d(A\cup B,C)=\frac{\lvert A\rvert\,d(A,C)+\lvert B\rvert\,d(B,C)}{\lvert A\rvert+\lvert B\rvert}
$$

### ✍️ 练习 · 2026 HW1 Q4 · Group average 凝聚式聚类、树状图与三角不等式 { #HW26-1-Q4 }

<span class="src src-hw26">2026 HW1 Q4</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：每步找当前矩阵的最小值 → 合并这两簇 → 只重算新簇那一行，其余照抄 → 合并距离就是树状图高度。group average 的新距离要回到原始矩阵，把所有跨簇点对的距离求平均，不能把两个旧距离简单平均。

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

    **Step 3**：最小值 $D((24),6)=4.5$ → 合并 (24) 和 {6}，高度 **4.5**。新簇 (246)：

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

    **Step 4**：最小值 $D(1,(35))=6$ → 合并 {1} 和 (35)，高度 **6**。新簇 (135)：

    - $D((135),(246))=\frac{(11+12+13)+(13+14+15)+(17+18+20)}{9}=\frac{133}{9}\approx14.78$，三组括号分别是点 1、3、5 到 2、4、6 的距离
    - $D((135),7)=\frac{9+12+15}{3}=12$，$D((135),8)=\frac{11+12+17}{3}=\frac{40}{3}\approx13.33$

    | | (135) | (246) | 7 | 8 |
    |---|---|---|---|---|
    | (135) | 0 | | | |
    | (246) | 14.78 | 0 | | |
    | 7 | **12** | 16.67 | 0 | |
    | 8 | 13.33 | 21 | 30 | 0 |

    **Step 5**：最小值 $D((135),7)=12$ → 合并 (135) 和 {7}，高度 **12**。新簇 (1357)：

    - $D((1357),(246))=\frac{133+(d_{72}+d_{74}+d_{76})}{12}=\frac{133+15+16+19}{12}=\frac{183}{12}=15.25$，133 是 Step 4 里 1、3、5 到 2、4、6 的距离总和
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

    **Step 7**：合并 (1234567) 和 {8}，高度 **19**，全部点成为一个簇。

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

    **(b) 分析**：要 4 个簇，就撤销最后 3 次合并（高度 19、15.25、12），即在 6 与 12 之间切一刀。

    **(b) 官方答案**：Cluster 1 = {2, 4, 6}，Cluster 2 = {1, 3, 5}，Cluster 3 = {7}，Cluster 4 = {8}。

    **(c) 分析**：在树状图里找同时含 1 和 5 的簇，有 {1,3,5}（3 个点）、{1,3,5,7}、{1,…,7}、根 {1,…,8}（8 个点）。1 和 5 从未单独组成 2 点簇，因为 5 先在高度 1 和 3 合并了。最大是根，最小是 {1,3,5}。

    **(c) 官方答案**：(i) **8**，(ii) **3**。

    **(d) 分析**：每轮只需要知道哪一对簇最近，不必算出所有簇对的精确距离。三角不等式可以给簇间距离定上界和下界，每簇只要存直径 $d_{i,max}$ 和它到别的簇的最短距离 $d_{i,min}$。若 C1–C3 距离的下界已经大于 C1–C2 距离的上界，C1–C3 就不可能是本轮最近的一对，不用计算。这样只省计算，不改变树状图。

    **(d) 官方答案：Yes.**

    *It can improve the computation efficiency. Note that every time, we merge two clusters at an iteration. We need to re-compute some pairwise distances. We can make use of the triangle inequality to reduce some re-computations.*

    *If the triangle inequality is satisfied, we can improve the performance of the agglomerative approach. Specifically, for each cluster, we store the distance between two distant data points in this cluster. Besides, for each cluster, we also store the shortest distance from this cluster to the other cluster.*

    *Consider three clusters, C1, C2 and C3. C1 has the distance between two distant data points as $d_{1,max}$ and the shortest distance to the other cluster as $d_{1,min}$. C2 has the distance between two distant data points as $d_{2,max}$ and the shortest distance to the other cluster as $d_{2,min}$. C3 has the distance between two distant data points as $d_{3,max}$ and the shortest distance to the other cluster as $d_{3,min}$.*

    *If we know that $d_{3,min}$ is larger than $d_{2,min}+d_{1,max}$ (which corresponds to the greatest possible maximum distance between C1 and C2), then we do not need to compute the distance between C1 and C3. This is because we know that the smallest possible distance between C1 and C3 (i.e., $d_{3,min}$) is larger than the greatest possible maximum distance between C1 and C2. We know that the distance between C1 and C3 must not be used for the cluster pair selection at iteration.*

### ✍️ 练习 · 历年作业 HW1 Q9 · 矩阵能否嵌入欧氏空间 + 基于密度的聚类 (DBSCAN) { #PHW1-Q9 }

<span class="src src-hwpast">历年作业 HW1 Q9</span> <span class="ans ans-official">有官方解答</span>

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
    **(b) 分析**：欧氏距离在任何维数下都满足三角不等式，所以只要矩阵里有一组三个点违反它，就不存在任何维数的嵌入。检查 1、3、5：$1\to3\to5$ 只走 $5+1=6$，而 1 直接到 5 要 7，违反三角不等式。所以 2 维不行，更高维也不行，"最小的 $d$"不存在。

    **(b) 官方答案：No.**

    *Consider three data points, 1, 3 and 5. The distance between data point 1 and data point 3, $d_{13}$, is 5. The distance between data point 1 and data point 5, $d_{15}$, is 7. The distance between data point 3 and data point 5, $d_{35}$, is 1. Note that $d_{13}+d_{35}=5+1=6$ and $d_{15}=7$. Thus, $d_{13}+d_{35}<d_{15}$ which violates the triangle inequality. Thus, there is no metric space satisfying this matrix. Since the d-dimensional space using the Euclidean distance is a metric space, it is not possible to have such a d-dimensional space.*

    *Note that some students consider the complex system for solving this problem, in which case, the triangle inequality property could be violated.*

    最后一句指有同学用复数坐标硬凑距离，那样得到的已不是真正的度量。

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

    **与四条原则的对应**：Step 1 用范围查询 (range query) 求 $N(p)$ 并标出核心点。Step 2 每个核心点先自成一簇（Principle 1）。Step 3 核心点落在彼此邻域里就合并（Principle 2）。Step 4 边界点分到它邻域中某个核心点的簇（Principle 3），剩下没被分配的点就是噪声（Principle 4）。

    **(g) 官方演示（ε = 10，MinPts = 3）**

    Step 1：在矩阵中找出每个点所在行和列里 ≤ 10 的距离，邻域包括它自己（距离 0）：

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

    例：点 1 的 $d_{13}=5$、$d_{15}=7$、$d_{17}=9$ 都 ≤ 10，其余都 > 10。点 7 只有 $d_{71}=9\le10$。点 8 到所有点都 > 10（最小是 $d_{81}=11$）。

    Core Points: 1, 2, 3, 4, 5, 6.

    Step 2：generate cluster C1–C6 for points 1–6。

    Step 3：$N(1)$ 含核心点 3、5，所以 C1、C3、C5 合并成 C1 = {1, 3, 5}。$N(2)$ 含核心点 4、6，所以 C2、C4、C6 合并成 C2 = {2, 4, 6}。两个新簇之间再没有核心点落在对方邻域里（跨簇距离最小是 $d_{12}=11>10$），停止合并。

    Step 4：点 7 不是核心点（$\lvert N(7)\rvert=2<3$），但 $N(7)$ 里有核心点 1，所以 7 是边界点，assign border point 7 to C1。点 8 的邻域只有它自己，没有核心点，是噪声点，不属于任何簇。

    **Output: C1 = {1, 3, 5, 7}，C2 = {2, 4, 6}**（8 为噪声）

    **(h) 官方复杂度分析**：$n$ 为点数，α 为一次范围查询的代价（不用索引时是 $O(n)$）。按最简单的实现逐步计算：

    1. Step 1：$O(n\alpha)$，每个点做一次范围查询。
    2. Step 2：$O(n)$，每个核心点建一个簇。
    3. Step 3：$O(n^4)$。至多合并 $O(n)$ 次，每次要检查所有点对 $(p_1,p_2)$，共 $O(n^2)$ 对，而检查"$N(p_1)$ 是否包含 $p_2$"在无序列表里要 $O(n)$，所以每轮 $O(n^3)$，合计 $O(n^4)$。
    4. Step 4：$O(n^2)$，每个非核心点扫描一遍自己的邻域。

    总时间 $O(n\alpha+n^4)=O(n^4)$。

    **(i) 官方答案**

    1. *In the hierarchical clustering, there is a dendrogram which shows how the points are connected in different levels. In the density-based clustering, the clustering is flat, which means that we know the points connected in a single level.*
    2. *Hierarchical clustering is a clustering method which is heavily based on "closest" distances. Density-based clustering is a clustering method which is heavily based on the neighborhood (a set of closest points).*

    **对照本题数据**：密度聚类得 {1,3,5,7}、{2,4,6}，8 是噪声。group average 层次聚类切成 4 簇得 {1,3,5}、{2,4,6}、{7}、{8}。层次聚类里每个点都属于某个簇，密度聚类可以把点判为噪声。

    **(j)(i) 分析**：插入新点 $p'$ 只会让已有点的邻域变大，所以原来的核心点仍是核心点，旧簇都保留。要处理的只有三件事：(1) 哪些旧点因为多了 $p'$ 而新变成核心点，条件是邻域含 $p'$ 且加上 $p'$ 后 $\lvert N(p)\rvert$ 正好等于 MinPts。(2) 新核心点可能把两个旧簇连起来，需要合并。(3) $p'$ 本身是核心点、边界点还是噪声。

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
    - Step 4：对每个簇在其所有点的 ε-球上建一个索引，$m$ 是最大簇的点数，建一个索引 $O(m\log m)$，$k$ 个簇共 $O(km\log m)$。再对每个点 $p$（属于簇 C1）和每个不含 $p$ 的簇 C2 的索引做点查询，结果非空就合并 C1 和 C2。
    - Step 5：$O(1)$。
    - 最后重建合并后各簇的索引，$O(km\log m)$。实际中 $k$、$m$ 通常远小于 $n$。

    把各步相加，总复杂度 $O(\log n+l+km\log m)$。

### Centroid Clustering（质心法） { #s43 }

![L03 Slide 43](../assets/slides/L03/s043.jpg){ .slide loading=lazy }

- **Centroid**：**The distance between two clusters is defined as the distance between the mean vectors of the two clusters**。
- $d_{AB}=d_{ab}$，**where a is the mean vector of the cluster A and b is the mean vector of the cluster B**：两簇距离等于两个均值向量（质心）$\mathbf{a}$、$\mathbf{b}$ 之间的距离。图中箭头连的就是两个质心。
- 要算均值就需要点的坐标。合并后新质心是新簇所有点的平均，等于两个旧质心按簇大小加权：

$$
\mathbf{c}_{A\cup B}=\frac{\lvert A\rvert\,\mathbf{a}+\lvert B\rvert\,\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}
$$

### ✍️ 练习 · 历年作业 HW1 Q10 · 欧氏距离矩阵、质心法凝聚式聚类与新点的更新 { #PHW1-Q10 }

<span class="src src-hwpast">历年作业 HW1 Q10</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    (a) Consider the following eight two-dimensional data points:

    x<sub>1</sub>:(20, 15), x<sub>2</sub>: (8, 15), x<sub>3</sub>: (20, 17), x<sub>4</sub>: (8, 19), x<sub>5</sub>: (23, 18), x<sub>6</sub>: (6, 12), x<sub>7</sub>: (15, 6), x<sub>8</sub>: (15, 35)

    (i) Assume that we adopt the Euclidean distance metric as the distance between any two points. Please write a matrix where its entries correspond to the pairwise distances between any two points.

    (ii) Please use the agglomerative approach to group these points with centroid linkage. Draw the corresponding dendrogram for the clustering. You are required to specify the distance metric in the dendrogram.

    (b) According to (a), we have eight data points. Suppose that we have one more data point. Totally, we have nine data points. Is it possible for you to design an algorithm so that the dendrogram obtained in (a) could be updated efficiently? If yes, please give a step-by-step algorithm. Otherwise, please elaborate in detail.

??? success "分步解析与答案"
    **思路**：(a)(ii) 每次合并后，用新簇全部成员的平均算新质心，再重算新质心到其他簇质心的距离，其他条目照抄。(b) 看新点会不会改变最早的合并。

    **(a)(i)** 先算平方距离，例如 $d_{14}^2=(20-8)^2+(15-19)^2=144+16=160$，再开根号。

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

    **(a)(ii)** 开始时每个点自成一簇，质心就是点本身，所以第一张矩阵就是 (a)(i) 的矩阵。

    **Step 1**：最小值 $d_{13}=2$ → 合并 {1} 和 {3}，高度 **2**。新质心 $\left(\frac{20+20}{2},\frac{15+17}{2}\right)=(20,16)$。重算：

    - 到 2 (8,15)：$\sqrt{12^2+1^2}=\sqrt{145}=12.04$，到 4 (8,19)：$\sqrt{12^2+3^2}=\sqrt{153}=12.37$
    - 到 5 (23,18)：$\sqrt{3^2+2^2}=\sqrt{13}=3.61$，到 6 (6,12)：$\sqrt{14^2+4^2}=\sqrt{212}=14.56$
    - 到 7 (15,6)：$\sqrt{5^2+10^2}=\sqrt{125}=11.18$，到 8 (15,35)：$\sqrt{5^2+19^2}=\sqrt{386}=19.65$

    | | (1,3) | 2 | 4 | 5 | 6 | 7 | 8 |
    |---|---|---|---|---|---|---|---|
    | (1,3) | 0 | | | | | | |
    | 2 | 12.04 | 0 | | | | | |
    | 4 | 12.37 | 4 | 0 | | | | |
    | 5 | **3.61** | 15.3 | 15.03 | 0 | | | |
    | 6 | 14.56 | 3.61 | 7.28 | 18.03 | 0 | | |
    | 7 | 11.18 | 11.4 | 14.76 | 14.42 | 10.82 | 0 | |
    | 8 | 19.65 | 21.19 | 17.46 | 18.79 | 24.7 | 29 | 0 |

    **Step 2**：最小值是 3.61。$D((1,3),5)$ 和 $d_{26}$ 都等于 $\sqrt{13}\approx3.61$，是平局。官方先合并 (1,3) 和 5，高度 **3.61**，另一对在下一步合并，最终树状图一样。新质心 $\left(\frac{20+20+23}{3},\frac{15+17+18}{3}\right)=\left(21,\frac{50}{3}\right)\approx(21,16.67)$。重算：

    - 到 2：$\sqrt{13^2+(5/3)^2}=\sqrt{171.78}=13.11$，到 4：$\sqrt{13^2+(7/3)^2}=\sqrt{174.44}=13.21$
    - 到 6：$\sqrt{15^2+(14/3)^2}=\sqrt{246.78}=15.71$，到 7：$\sqrt{6^2+(32/3)^2}=\sqrt{149.78}=12.24$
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

    - 到 (1,3,5)：$\sqrt{14^2+(19/6)^2}=\sqrt{206.03}=14.35$，到 4：$\sqrt{1^2+5.5^2}=\sqrt{31.25}=5.59$
    - 到 7：$\sqrt{8^2+7.5^2}=\sqrt{120.25}=10.97$，到 8：$\sqrt{8^2+21.5^2}=\sqrt{526.25}=22.94$

    | | (1,3,5) | (2,6) | 4 | 7 | 8 |
    |---|---|---|---|---|---|
    | (1,3,5) | 0 | | | | |
    | (2,6) | 14.35 | 0 | | | |
    | 4 | 13.21 | **5.59** | 0 | | |
    | 7 | 12.24 | 10.97 | 14.76 | 0 | |
    | 8 | 19.29 | 22.94 | 17.46 | 29 | 0 |

    **Step 4**：最小值 5.59 → 合并 (2,6) 和 4，高度 **5.59**。新质心 $\left(\frac{8+8+6}{3},\frac{15+19+12}{3}\right)=\left(\frac{22}{3},\frac{46}{3}\right)\approx(7.33,15.33)$。重算：

    - 到 (1,3,5)：$\sqrt{(41/3)^2+(4/3)^2}=\sqrt{188.56}=13.73$
    - 到 7：$\sqrt{(23/3)^2+(28/3)^2}=\sqrt{145.89}=12.08$，到 8：$\sqrt{(23/3)^2+(59/3)^2}=\sqrt{445.56}=21.11$

    | | (1,3,5) | (2,4,6) | 7 | 8 |
    |---|---|---|---|---|
    | (1,3,5) | 0 | | | |
    | (2,4,6) | 13.73 | 0 | | |
    | 7 | 12.24 | **12.08** | 0 | |
    | 8 | 19.29 | 21.11 | 29 | 0 |

    **Step 5**：最小值 12.08（比 12.24 小）→ 合并 (2,4,6) 和 7，高度 **12.08**。新质心 $\left(\frac{8+8+6+15}{4},\frac{15+19+12+6}{4}\right)=(9.25,13)$。重算：

    - 到 (1,3,5)：$\sqrt{11.75^2+(11/3)^2}=\sqrt{151.51}=12.31$，到 8：$\sqrt{5.75^2+22^2}=\sqrt{517.06}=22.74$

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

    **Step 7**：合并 (1,…,7) 和 8，高度 **20.44**。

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

    **(b) 分析**：若新点离某个旧点比 2 还近，例如 (20, 15.5)，第一次合并就变了。之后的质心、距离矩阵和合并顺序都可能跟着变，(a) 的结果无法复用，只能从头重算。

    **(b) 官方答案：No.**

    *In the worst case, there is a need to execute the whole algorithm from scratch. Consider the case when the new data point is involved in the "closest" pair with another point (out of the 8 data points). If this is the case, all steps computed in (a) have to be re-computed.*

### Median Clustering（中点法） { #s45 }

![L03 Slide 45](../assets/slides/L03/s045.jpg){ .slide loading=lazy }

- **Disadvantage of the Centroid Clustering: When a large cluster is merged with a small one, the centroid of the combined cluster would be closed to the large one, ie. The characteristic properties of the small one are lost**：质心按点数加权，大簇点多，合并后的质心几乎落在大簇中心上，小簇的特征就丢了。
- **After we have combined two groups, the mid-point of the original two cluster centres is used as the centre of the newly combined group**：median 法的新中心取两个旧中心的**中点**，不论两簇大小。

$$
\mathbf{m}_{A\cup B}=\frac{\mathbf{a}+\mathbf{b}}{2}
$$

- 图中 Cluster A 很小、Cluster B 很大，红点是 $\mathbf{a}$ 与 $\mathbf{b}$ 连线的中点，即 median 法的新中心。若用 centroid 法，新中心会贴近 $\mathbf{b}$。
- 簇间距离的算法与 centroid 相同（两中心之间的距离），只是合并后的中心不同。"median" 指两个旧中心的中点，不是统计学的中位数。

### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q1：median linkage 凝聚式聚类 { #EX26-23Sept-1 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：每一步写出当前各簇中心 → 距离矩阵 → 最小值 → 合并。median linkage 的新中心是两个旧中心的中点，簇间距离是两个中心之间的欧氏距离。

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

    **(b) Step 1**：center：$(x_1)$: (1, 2)，$(x_2)$: (2, 2)，$(x_3)$: (5, 2)，$(x_4)$: (6, 1)。矩阵同 (a)，最小值是 $d_{12}=1$ → 合并 $x_1,x_2$ @**1**。

    **Step 2**：新中心 = 两个旧中心的中点 $\left(\frac{1+2}{2},\frac{2+2}{2}\right)=(1.5,2)$。重算它到其他中心的距离：

    - 到 $x_3$：$\sqrt{(1.5-5)^2+(2-2)^2}=3.5$
    - 到 $x_4$：$\sqrt{(1.5-6)^2+(2-1)^2}=\sqrt{21.25}=4.61$
    - $d(x_3,x_4)=1.41$ 照抄

    | | $(x_1x_2)$ | $x_3$ | $x_4$ |
    |---|---|---|---|
    | $(x_1x_2)$ | 0 | | |
    | $x_3$ | 3.5 | 0 | |
    | $x_4$ | 4.61 | **1.41** | 0 |

    center：$(x_1x_2)$: (1.5, 2)，$(x_3)$: (5, 2)，$(x_4)$: (6, 1)。最小值 1.41 → 合并 $x_3,x_4$ @**1.41**。

    **Step 3**：新中心 $\left(\frac{5+6}{2},\frac{2+1}{2}\right)=(5.5,1.5)$。两簇距离 $\sqrt{(1.5-5.5)^2+(2-1.5)^2}=\sqrt{16.25}=4.03$。

    | | $(x_1x_2)$ | $(x_3x_4)$ |
    |---|---|---|
    | $(x_1x_2)$ | 0 | |
    | $(x_3x_4)$ | **4.03** | 0 |

    center：$(x_1x_2)$: (1.5, 2)，$(x_3x_4)$: (5.5, 1.5)。只剩两簇，合并 @**4.03**。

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

## 分裂式层次聚类 (Divisive Methods) { #sec-2-divisive }

### Divisive Methods（分裂法） { #s47 }

![L03 Slide 47](../assets/slides/L03/s047.jpg){ .slide loading=lazy }

- **In a divisive algorithm, we start with the assumption that all the data is part of one cluster**：一开始所有数据都在一个簇里。
- **We then use a distance criterion to divide the cluster in two, and then subdivide the clusters until a stopping criterion is achieved**：用距离准则一分为二，再对每个子簇继续细分，直到满足停止条件。
- 两种分法：
    - **Polythetic**：**divide the data based on the values by all attributes**，根据**所有属性**（即点与点之间的距离）来分。本页圈出它，先讲。
    - **Monothetic**：**divide the data on the basis of the possession of a single specified attribute**，每次只根据**一个指定属性**的有或无来分。

### Polythetic Approach 使用的距离 { #s48 }

![L03 Slide 48](../assets/slides/L03/s048.jpg){ .slide loading=lazy }

Polythetic 分裂时要算"一个对象到一组对象"的距离，前面五种 linkage 都可以用。课件例子圈出的是 **Group Average Linkage**：$D(i,A)$ = 对象 $i$ 到组 $A$ 中所有对象的距离的平均。

## Polythetic 方法逐步手算 { #sec-2-polythetic }

### 第 0 步：找出最“不合群”的对象 { #s49 }

![L03 Slide 49](../assets/slides/L03/s049.jpg){ .slide loading=lazy }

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

**第 0 步**：先找最"不合群"的对象，作为分出去的新组 A 的第一个成员。对每个对象 $i$ 算 $D(i,*)$ = $i$ 到其余 6 个对象的平均距离。下三角矩阵要看第 $i$ 行加第 $i$ 列，除以 $n-1=6$：

| i | 到其余 6 个对象的距离 | 总和 | $D(i,*)$ = 总和/6 |
|---|---|---|---|
| 1 | 10, 7, 30, 29, 38, 42 | 156 | 26.0 |
| 2 | 10, 7, 23, 25, 34, 36 | 135 | 22.5 |
| 3 | 7, 7, 21, 22, 31, 36 | 124 | 20.67 ≈ 20.7 |
| 4 | 30, 23, 21, 7, 10, 13 | 104 | 17.33 ≈ 17.3 |
| 5 | 29, 25, 22, 7, 11, 17 | 111 | 18.5 |
| 6 | 38, 34, 31, 10, 11, 9 | 133 | 22.17 ≈ 22.2 |
| 7 | 42, 36, 36, 13, 17, 9 | 153 | 25.5 |

$D(1,*)=26.0$ 最大（黄圈），所以 **A = {1}，B = {2, 3, 4, 5, 6, 7}**。

### 第 1 轮：算 Δ，把对象 3 移入 A { #s50 }
<span id="s51"></span><span id="s52"></span><span id="s53"></span>

![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }

??? abstract "查看第 50–53 页原图（逐步展示）"
    ![L03 Slide 50](../assets/slides/L03/s050.jpg){ .slide loading=lazy }
    ![L03 Slide 51](../assets/slides/L03/s051.jpg){ .slide loading=lazy }
    ![L03 Slide 52](../assets/slides/L03/s052.jpg){ .slide loading=lazy }
    ![L03 Slide 53](../assets/slides/L03/s053.jpg){ .slide loading=lazy }

第 50–53 页逐步揭示同一轮计算：第 50 页算 $D(i,A)$，第 51 页加上 $D(i,B)$，第 52 页加上 $\Delta_i$ 并圈出最大值，第 53 页把对象 3 从 B 移到 A。

- $D(i,A)$：$i$ 到 A 中所有对象的平均距离。此时 A 只有对象 1，所以就是 $d(i,1)$。
- $D(i,B)$：$i$ 到 B 中**其他**对象的平均距离，不含 $i$ 自己。B 有 6 个对象，除以 5。
- $\Delta_i=D(i,B)-D(i,A)$：$\Delta_i>0$ 说明 $i$ 离 A 比离 B 中其他对象更近，应该移入 A。每轮只移 $\Delta$ 最大且为正的**一个**对象，然后全部重算。

| i | $D(i,A)$ | $D(i,B)$ 的计算 | $D(i,B)$ | $\Delta_i$ |
|---|---|---|---|---|
| 2 | 10 | (7+23+25+34+36)/5 = 125/5 | 25.0 | 25.0 − 10 = **15.0** |
| 3 | 7 | (7+21+22+31+36)/5 = 117/5 | 23.4 | 23.4 − 7 = **16.4** |
| 4 | 30 | (23+21+7+10+13)/5 = 74/5 | 14.8 | 14.8 − 30 = −15.2 |
| 5 | 29 | (25+22+7+11+17)/5 = 82/5 | 16.4 | 16.4 − 29 = −12.6 |
| 6 | 38 | (34+31+10+11+9)/5 = 95/5 | 19.0 | 19.0 − 38 = −19.0 |
| 7 | 42 | (36+36+13+17+9)/5 = 111/5 | 22.2 | 22.2 − 42 = −19.8 |

最大的是 $\Delta_3=16.4>0$，把 3 移入 A：**A = {1, 3}，B = {2, 4, 5, 6, 7}**。

### 第 2 轮：把对象 2 移入 A { #s54 }
<span id="s55"></span><span id="s56"></span><span id="s57"></span>

![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }

??? abstract "查看第 54–57 页原图（逐步展示）"
    ![L03 Slide 54](../assets/slides/L03/s054.jpg){ .slide loading=lazy }
    ![L03 Slide 55](../assets/slides/L03/s055.jpg){ .slide loading=lazy }
    ![L03 Slide 56](../assets/slides/L03/s056.jpg){ .slide loading=lazy }
    ![L03 Slide 57](../assets/slides/L03/s057.jpg){ .slide loading=lazy }

第 54–57 页同样逐步揭示 $D(i,A)$、$D(i,B)$、$\Delta_i$ 和移动的对象。现在 A 有 1、3 两个对象，$D(i,A)$ 除以 2。B 中除 $i$ 外还有 4 个对象，$D(i,B)$ 除以 4。

| i | $D(i,A)$ | $D(i,B)$ | $\Delta_i$ |
|---|---|---|---|
| 2 | (10+7)/2 = 8.5 | (23+25+34+36)/4 = 118/4 = 29.5 | **21.0** |
| 4 | (30+21)/2 = 25.5 | (23+7+10+13)/4 = 53/4 = 13.25 | −12.25 |
| 5 | (29+22)/2 = 25.5 | (25+7+11+17)/4 = 60/4 = 15.0 | −10.5 |
| 6 | (38+31)/2 = 34.5 | (34+10+11+9)/4 = 64/4 = 16.0 | −18.5 |
| 7 | (42+36)/2 = 39.0 | (36+13+17+9)/4 = 75/4 = 18.75 | −20.25 |

最大的是 $\Delta_2=21.0>0$，把 2 移入 A：**A = {1, 3, 2}，B = {4, 5, 6, 7}**。课件中 $D(4,B)=13.2$、$\Delta_4=-12.3$ 是舍入值。

### 第 3 轮：所有 Δ 为负，停止 { #s58 }
<span id="s59"></span><span id="s60"></span>

![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

??? abstract "查看第 58–60 页原图（逐步展示）"
    ![L03 Slide 58](../assets/slides/L03/s058.jpg){ .slide loading=lazy }
    ![L03 Slide 59](../assets/slides/L03/s059.jpg){ .slide loading=lazy }
    ![L03 Slide 60](../assets/slides/L03/s060.jpg){ .slide loading=lazy }

现在 A 有 1、2、3 三个对象，B 中除 $i$ 外还有 3 个对象，都除以 3：

| i | $D(i,A)$ | $D(i,B)$ | $\Delta_i$（精确） | 课件 |
|---|---|---|---|---|
| 4 | (30+23+21)/3 = 74/3 ≈ 24.67 | (7+10+13)/3 = 10.0 | −14.67 | −14.7 |
| 5 | (29+25+22)/3 = 76/3 ≈ 25.33 | (7+11+17)/3 = 35/3 ≈ 11.67 | −41/3 ≈ −13.67 | −13.6 |
| 6 | (38+34+31)/3 = 103/3 ≈ 34.33 | (10+11+9)/3 = 10.0 | −24.33 | −24.3 |
| 7 | (42+36+36)/3 = 38.0 | (13+17+9)/3 = 13.0 | −25.0 | −25.0 |

**All differences are negative. The process would continue on each subgroup separately.** 所有 $\Delta_i$ 都是负的，没有对象该再移入 A，第一次分裂结束，得到 **{1, 2, 3}** 与 **{4, 5, 6, 7}**。之后对这两个子组分别重复同样的过程，继续往下分。

## Monothetic 方法与卡方度量 { #sec-2-monothetic }

### Monothetic：二值属性数据 { #s62 }

![L03 Slide 62](../assets/slides/L03/s062.jpg){ .slide loading=lazy }

**It is usually used when the data consists of binary variables**：Monothetic 方法通常用于**二值属性**数据。表中 5 条记录、3 个属性 A、B、C，取值都是 0 或 1。

每次只挑**一个**属性，按该属性为 1 还是 0 把数据分成两组。三个候选划分：

| 按属性 | 取值为 1 的记录 | 取值为 0 的记录 |
|---|---|---|
| A | 2, 3, 4 | 1, 5 |
| B | 1, 2, 3, 4 | 5 |
| C | 1, 3, 5 | 2, 4 |

挑哪个属性，由后面几页的卡方 (χ²) 度量决定。

### 卡方度量 (Chi-Square Measure)：计算属性 A 与 B 的 χ² { #s63 }
<span id="s64"></span><span id="s65"></span>

![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

??? abstract "查看第 63–65 页原图（逐步展示）"
    ![L03 Slide 63](../assets/slides/L03/s063.jpg){ .slide loading=lazy }
    ![L03 Slide 64](../assets/slides/L03/s064.jpg){ .slide loading=lazy }
    ![L03 Slide 65](../assets/slides/L03/s065.jpg){ .slide loading=lazy }

**Chi-Square Measure**（卡方度量）衡量两个二值属性之间的关联程度。对属性 A、B 画 2×2 列联表（列为 A，行为 B）：

- a：A=1 且 B=1 的记录数。b：A=0 且 B=1。c：A=1 且 B=0。d：A=0 且 B=0。$N=a+b+c+d$ 为记录总数。

$$
\chi^2_{AB}=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)}
$$

分子是 $(ad-bc)^2$ 再**乘 N**，分母是列联表两行、两列各自的合计相乘。

**AB 的计算**：记录 2、3、4 两者都为 1，a = 3。记录 1 是 A=0、B=1，b = 1。没有 A=1、B=0 的记录，c = 0。记录 5 两者都为 0，d = 1。N = 5。

$$
\chi^2_{AB}=\frac{(3\cdot1-1\cdot0)^2\cdot5}{4\cdot3\cdot2\cdot1}=\frac{45}{24}=1.875
$$

第 63–65 页逐步揭示：第 63 页给出列联表和公式，第 64 页把列联表移到左上角，第 65 页在右上角建汇总表，填入 AB 的 a、b、c、d、N 和 χ²（记作 1.87）。

### 计算 AC、BC 的 χ² 并按属性求和 { #s66 }

![L03 Slide 66](../assets/slides/L03/s066.jpg){ .slide loading=lazy }

用同样方法算另外两对属性，汇总表补全：

| Attr. | AB | AC | BC |
|---|---|---|---|
| a | 3 | 1 | 2 |
| b | 1 | 2 | 1 |
| c | 0 | 2 | 2 |
| d | 1 | 0 | 0 |
| N | 5 | 5 | 5 |
| χ² | 1.87 | 2.22 | 0.83 |

AC（列 A、行 C）：记录 3 两者都为 1，a = 1。记录 1、5 是 A=0、C=1，b = 2。记录 2、4 是 A=1、C=0，c = 2。d = 0。

$$
\chi^2_{AC}=\frac{(1\cdot0-2\cdot2)^2\cdot5}{(1+2)(1+2)(2+0)(2+0)}=\frac{16\cdot5}{3\cdot3\cdot2\cdot2}=\frac{80}{36}\approx2.22
$$

BC（列 B、行 C）：记录 1、3 两者都为 1，a = 2。记录 5 是 B=0、C=1，b = 1。记录 2、4 是 B=1、C=0，c = 2。d = 0。

$$
\chi^2_{BC}=\frac{(2\cdot0-1\cdot2)^2\cdot5}{(2+1)(2+2)(1+0)(2+0)}=\frac{4\cdot5}{3\cdot4\cdot1\cdot2}=\frac{20}{24}\approx0.83
$$

每个属性的得分 = 它参与的所有 χ² 之和，表示它和其他属性的总关联：

- **For attribute A**：$\chi^2_{AB}+\chi^2_{AC}=4.09$
- **For attribute B**：$\chi^2_{AB}+\chi^2_{BC}=2.70$
- **For attribute C**：$\chi^2_{AC}+\chi^2_{BC}=3.05$

!!! quote "2026 课上老师补充（23 Sept）"
    “if $\chi^2_{AB}$ is larger, A and B are more correlated”。

### 选择属性 A：分成 \{2, 3, 4\} 与 \{1, 5\} { #s67 }

![L03 Slide 67](../assets/slides/L03/s067.jpg){ .slide loading=lazy }

**We choose attribute A for dividing the data into two groups. {2, 3, 4}, and {1, 5}**：A 的得分 4.09 最大（黄圈），所以选 A 来分。A = 1 的记录 2、3、4 为一组，A = 0 的记录 1、5 为另一组。之后对每组重复同样的过程。

### ✍️ 练习 · 2026 课堂练习（23 Sept）· Exercise 3 Q2：卡方 monothetic 分裂法 { #EX26-23Sept-2 }

<span class="src src-ex26">2026 课堂练习（23 Sept）</span> <span class="ans ans-official">有官方解答</span>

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
    **思路**：每对属性建 2×2 列联表算 χ²。属性得分 = 它和其他属性的 χ² 之和。选得分最大的属性（平局按 A、B、C 的顺序），按取 1 / 取 0 一分为二，再对每组重复。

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

    **Step 2：算 χ²**，$N=4$，公式

    $$
    \chi^2=\frac{(ad-bc)^2\,N}{(a+b)(a+c)(b+d)(c+d)}
    $$

    官方：$\chi^2_{AB}=\frac{(2\times1-1\times0)^2\times4}{(2+0)(2+1)(1+1)(1+0)}=1.33$，$\chi^2_{AC}=1.33$，$\chi^2_{BC}=4$。AC、BC 代入列联表：

    $$
    \chi^2_{AC}=\frac{(1\times0-1\times2)^2\times4}{(1+1)(1+2)(1+0)(2+0)}=\frac{16}{12}=1.33,\qquad
    \chi^2_{BC}=\frac{(0\times0-2\times2)^2\times4}{(0+2)(0+2)(2+0)(2+0)}=\frac{64}{16}=4
    $$

    **Step 3：每个属性的得分**

    - For attribute A：$\chi^2_{AB}+\chi^2_{AC}=2.66$
    - For attribute B：$\chi^2_{AB}+\chi^2_{BC}=5.33$ ← **choose B**
    - For attribute C：$\chi^2_{AC}+\chi^2_{BC}=5.33$

    B 和 C 并列最大（5.33），按平局规则 "in the order: A, B and C" 选 B。

    **Step 4**：按 B 分组，B = 1 的记录是 1、2，B = 0 的记录是 3、4。官方：*We divide the data into 2 groups: {1, 2} and {3, 4}.*

    **第二层**：{1, 2} 三个属性取值完全相同，每张列联表都有一行或一列全为 0，分母为 0，χ² 记 **∞**，直接分成 {1}、{2}。{3, 4} 的 B、C 取值相同，三张表的分母也都为 0，χ² 都记 **∞**，三属性平局按顺序取 A，把 3（A = 1）和 4（A = 0）分开。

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
