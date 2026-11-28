# L06 · 离群点检测 (Outlier)

## 本章导学 { #intro }

离群点检测 (outlier detection)：**Problem: to find all outliers.** 三种模型层层推进：

| 模型 | 判定 | 优点 | 缺点 |
|---|---|---|---|
| 统计模型 (Statistical) | 假设分布（如正态），出现概率很小的值是离群点 | — | 必须假设特定分布 |
| 基于距离 (Distance-based) | $\lvert N(p)\rvert\le N_o$（$N(p)$ 含 $p$ 自己） | 不假设分布 | 全局参数，抓不到局部离群点 |
| 基于密度 (Density-based, LOF) | $N_k(p)$ → reach_dist → lrd → LOF，LOF $\gg 1$ 为离群 | 能找到一些局部离群点 | — |

**考法**：简答比较三种模型的思想与优缺点、为什么密度模型能找到局部离群点；小计算 $\lvert N(p)\rvert$、$N_k(p)$、reach_dist、lrd、LOF。

!!! warning "易错点：本课程的 LOF 是简化版"
    课件的 reach_dist 用 **$p$ 自己**的第 k 近邻距离（原论文 / Han 教材用 $o$ 的），因此 $\operatorname{lrd}_k(p)=1/\varepsilon$。考试按**课件定义**；题目另给定义则按题目。

## 引入：什么是离群点 { #sec-1-outlier-intro }

### 从聚类的角度看离群点：成绩例子 { #s2 }

![L06 Slide 2](../assets/slides/L06/s002.jpg){ .slide loading=lazy }

学生成绩 (Computer, History)：Raymond (100, 40)、Louis (90, 45) 属 **Cluster 1**（Computer 高、History 低）；Wyman (20, 95) 属 **Cluster 2**（History 高、Computer 低）。不在任何簇里的点（两门都低、两门都高）是 **Outlier**。**Problem: to find all outliers.**

- 聚类找"成群的大多数"，离群点检测找"不属于任何一群的少数"。离群点**不一定是坏数据**（可能是学霸、欺诈、攻击），不能不加分析就删除。

!!! tip "考点"
    定义题英文答法：*An outlier is a data point (observation) that is considerably different from, or inconsistent with, the rest of the data. The outlier detection problem is to find all outliers in a dataset.*

### 离群点检测的应用 (Applications) { #s3 }

![L06 Slide 3](../assets/slides/L06/s003.jpg){ .slide loading=lazy }

| 应用 | 课件原文 |
|---|---|
| 欺诈检测 (Fraud Detection) | Detect unusual usage of credit cards or telecommunication services |
| 医疗分析 (Medical Analysis) | Finding unusual response to various medical treatment |
| 定制化营销 (Customized Marketing) | Customers with extremely low or extremely high incomes |
| 网络 (Network) | A potential network attack |
| 软件 (Software) | A potential bug |

!!! tip "考点"
    *Give two applications of outlier detection.* 标准答法：*(1) Fraud detection: detect unusual usage of credit cards or telecommunication services. (2) Network intrusion detection: an outlier may indicate a potential network attack.* 也可以写 medical analysis、customized marketing、software bug detection。

## 统计模型 { #sec-1-statistical-model }

### 统计模型：离群点 = 数值上远离其他数据的观测值 { #s5 }

![L06 Slide 5](../assets/slides/L06/s005.jpg){ .slide loading=lazy }

- 定义：**An outlier is an observation that is numerically distant from the rest of the data.**
- 例：**一维数据** (1-dimensional data)，一个数据点怎样才算离群点？统计模型的回答：**借助概率分布，把"远"翻译成"出现的概率很小"**。

### 假设正态分布：尾部概率很小的值是离群点 { #s6 }

![L06 Slide 6](../assets/slides/L06/s006.jpg){ .slide loading=lazy }

- **Assume the 1-dimensional data follows the normal distribution.**
- **P(x > 10000) is a small value or P(x < 5) is a small value** → **Outlier: all values > 10000 or all values < 5**。
- 步骤：假设 $x\sim N(\mu,\sigma^2)$；用数据估计 $\hat{\mu}$、$\hat{\sigma}$；选很小的尾部概率定阈值 $t_L$、$t_R$；$x<t_L$ 或 $x>t_R$ 判为离群点。
- 尾部概率 $P(x>t)$ 是密度曲线下 $t$ 右边的面积；$z=\frac{x-\mu}{\sigma}$；$P(\lvert z\rvert>3)\approx 0.27\%$（3σ 规则）。

!!! warning "易错点"
    - 课件的 5 和 10000 只是**示意数字**，重点是"两侧尾部概率都很小"。
    - 离群判定看的是**尾部面积** $P(x>t)$，不是某一点的密度高度 $p(x)$。

!!! tip "考点"
    英文答法：*Under the statistical model, we assume the data follows a particular distribution, e.g., a normal distribution. A value x is regarded as an outlier if the probability of observing such an extreme value is very small, e.g., P(X > 10000) or P(X < 5) is small; then all values > 10000 or < 5 are outliers.*

### 统计模型的缺点 (Disadvantage) { #s7 }

![L06 Slide 7](../assets/slides/L06/s007.jpg){ .slide loading=lazy }

统计模型的缺点：**Assume that the data follows a particular distribution**。真实数据往往不服从任何已知分布（如 [从聚类的角度看离群点：成绩例子](#s2) 的成绩数据是双峰的），分布选错，判定就错。

- 例：$\lbrace 20,25,30,90,95,100\rbrace$ 套正态分布，$\hat{\mu}=60$，新值 $x=60$ 的 $z=0$，被当作"最典型"，实际上 60 附近一个点都没有。

!!! tip "考点"
    英文答法：*Disadvantage of the statistical model: it assumes that the data follows a particular distribution (e.g., normal distribution). In practice, the real data may not follow any known distribution; if the assumed distribution is wrong, the detected outliers are wrong.* 常与距离模型的优点 *"does not assume any distribution"* 成对考。

## 基于距离的模型 { #sec-1-distance-based-model }

### 基于距离的模型：优点与核心思想 { #s9 }

![L06 Slide 9](../assets/slides/L06/s009.jpg){ .slide loading=lazy }

- **Advantage**：This model does not assume any distribution.（解决统计模型的缺点。）
- **Idea**：A point $p$ is considered as an outlier if there are **too few** data points which are **close to** $p$.
- "close" → 距离阈值 $\varepsilon$；"too few" → 个数阈值 $N_o$。

### 形式化定义：ε-邻域与离群条件 { #s10 }

![L06 Slide 10](../assets/slides/L06/s010.jpg){ .slide loading=lazy }

1. 给定点 $p$ 和非负实数 $\varepsilon$：**ε-邻域** (ε-neighborhood) $N(p)$ 是所有与 $p$ 距离在 $\varepsilon$ 以内的点 $q$ 组成的集合，**包括 $p$ 自己** (including point p itself)。
2. 给定非负整数 $N_o$ 和 $\varepsilon$：如果 $\lvert N(p)\rvert\le N_o$，则 $p$ 是离群点。

（$N_\varepsilon(p)$ 即课件的 $N(p)$；题目没说时用欧氏距离 $\sqrt{\sum_i(p_i-q_i)^2}$。）

$$
N_\varepsilon(p)=\lbrace q\in D\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace
$$

$$
p\ \text{is an outlier}\iff \lvert N_\varepsilon(p)\rvert\le N_o
$$

- "within $\varepsilon$" 即 $\le\varepsilon$（边界上的点算在内）。
- 含 $p$ 自己，所以"$\lvert N(p)\rvert\le N_o$"等价于"**除自己以外**的邻居个数 $\le N_o-1$"（$N_o=2$：除自己外最多 1 个邻居 → 离群）。

!!! example "例子 / 手算演示：参数不同，结果不同"
    一维数据 $D=\lbrace 20,25,30,60,90,95,100\rbrace$。

    **情形 A：$\varepsilon=10$，$N_o=1$**

    | $p$ | $N(p)$（距离 $\le 10$，含自己） | $\lvert N(p)\rvert$ | $\le 1$？ |
    |---|---|---|---|
    | 20 | $\lbrace 20,25,30\rbrace$ | 3 | 否 |
    | 25 | $\lbrace 20,25,30\rbrace$ | 3 | 否 |
    | 30 | $\lbrace 20,25,30\rbrace$ | 3 | 否 |
    | 60 | $\lbrace 60\rbrace$（最近的 30、90 都差 30） | 1 | **是 → 离群** |
    | 90 | $\lbrace 90,95,100\rbrace$ | 3 | 否 |
    | 95 | $\lbrace 90,95,100\rbrace$ | 3 | 否 |
    | 100 | $\lbrace 90,95,100\rbrace$ | 3 | 否 |

    结果：只有 60 是离群点（$\lvert 30-20\rvert=10\le 10$，20 和 30 互在对方邻域里）。若改为 $\varepsilon=5$，$N_o=2$，则 20、30、60、90、100 共 5 个被判离群——结果对 $\varepsilon$、$N_o$ 很敏感。

!!! tip "考点"
    - 英文定义：*Given a non-negative real number ε, the ε-neighborhood of a point p, N(p), is the set of points q (including p itself) such that dist(p, q) ≤ ε. Given a non-negative integer N_o, p is a (distance-based) outlier if |N(p)| ≤ N_o.*

!!! warning "易错点"
    - **忘了把 $p$ 自己算进 $N(p)$** 是最常见的丢分点；密度模型的 $N_k(p)$ **不**含自己，正好相反。
    - 条件是 $\le N_o$，不是 $<N_o$；距离恰好等于 $\varepsilon$ 的点算在邻域内。

### 图例：谁是离群点（No = 2） { #s11 }

![L06 Slide 11](../assets/slides/L06/s011.jpg){ .slide loading=lazy }

两个簇 $C_1$、$C_2$ 和孤立点 $a$，$N_o=2$，三个圆半径都是 $\varepsilon$：

| 圆心 | $\lvert N(p)\rvert$ | 结论 |
|---|---|---|
| $C_1$ 的一个点 | $\ge 3>2$ | 不是离群点 |
| $C_2$ 的一个点 | $\ge 3>2$ | 不是离群点 |
| $a$ | $1\le 2$（只有自己） | **离群点** |

所有点用**同一个 $\varepsilon$、$N_o$**，即"全局参数"。

!!! tip "考点"
    看图判断：以待判点为圆心画半径 $\varepsilon$ 的圆，数圆内点数（**含圆心**、含圆周上的点），$\le N_o$ 即离群。

### 反例：局部离群点 b 抓不到 { #s13 }

![L06 Slide 13](../assets/slides/L06/s013.jpg){ .slide loading=lazy }

**Is the distance-based model "perfect" to find the outliers?** 不是。$C_1$ **非常密**，$C_2$ **较稀疏**，$b$ 在 $C_1$ 附近，$N_o=2$：

| 点 | $\lvert N(p)\rvert$ | 距离模型的结论 | 直觉 |
|---|---|---|---|
| $a$ | 1 | $1\le 2$ → 离群点 | 离群 ✓ |
| $b$ | 圈进好几个 $C_1$ 的点，$>2$ | **不是**离群点 | 应该离群 ✗ |

- **相对于 $C_1$ 的密集程度**，$b$ 明显脱离了队伍。
- 调小 $\varepsilon$ 去抓 $b$ → 稀疏的 $C_2$ 一大批正常点被误判（false positive）；$\varepsilon$ 大到 $C_2$ 正常 → $b$ 被漏掉（false negative）。
- 根本原因：$\varepsilon$、$N_o$ 是**全局参数** (global parameters)，对密集区和稀疏区一视同仁。
- **全局离群点** (global outlier)：离所有数据都远，如 $a$。**局部离群点** (local outlier)：相对于**附近**那一群的密度显得孤立，如 $b$，距离模型找不到（数值演示见 [回到直觉：用局部可达密度重述核心思想](#s24)）。

!!! tip "考点"
    很可能的简答题："*What is the weakness of the distance-based model? Use an example.*" 英文答法：*The distance-based model uses global parameters ε and N_o for all points. When clusters have different densities, it cannot detect local outliers. E.g., point b is close to a very dense cluster C1; b's ε-neighborhood contains many points of C1, so b is not reported, although b is far from C1 relative to the density of C1. If we decrease ε to catch b, many points in the sparse cluster C2 will be wrongly reported as outliers.*

## 基于密度的模型 { #sec-1-density-based-model }

### 密度模型的优点：能找到"局部"离群点 { #s15 }

![L06 Slide 15](../assets/slides/L06/s015.jpg){ .slide loading=lazy }

**Advantage: This model can find some "local" outliers.**

- 距离模型问"我周围有多少点"（绝对标准）；密度模型问"**我周围的密度和邻居们周围的密度比起来怎么样**"（相对标准）。

!!! tip "考点"
    *Advantage of the density-based model: it can find some "local" outliers, i.e., points whose density is much lower than the densities of their neighbors, even if they are not far from other points in absolute distance.*

### 核心思想 ①：b 的密度低、邻居密度高 → 离群 { #s16 }

![L06 Slide 16](../assets/slides/L06/s016.jpg){ .slide loading=lazy }

$b$ 的邻居（$C_1$ 边缘点）**Density is high**，$b$ **Density is low** → **The ratio of these densities is large → outlier**。

$$
\frac{\text{邻居的密度}}{b\ \text{自己的密度}}=\frac{\text{高}}{\text{低}}=\text{大}
$$

$b$ 的绝对密度可能和 $C_2$ 的点差不多（甚至更高），但和**它自己的邻居**比差距明显；比值是相对的，不需要全局统一的 $\varepsilon$。

### 核心思想 ②：a 的密度非常低 → 离群 { #s17 }

![L06 Slide 17](../assets/slides/L06/s017.jpg){ .slide loading=lazy }

邻居 **Density is high**，$a$ **Density is very low** → **The ratio of these densities is large → outlier**。全局离群点用密度比一样能找出来。

### 核心思想 ③：C1 内部点与邻居密度相近 → 不是离群点 { #s18 }

![L06 Slide 18](../assets/slides/L06/s018.jpg){ .slide loading=lazy }

$C_1$ 内相邻两点都 **Density is high** → **These densities are "similar" → NOT outlier**（比值 ≈ 1，对应 LOF $\approx 1$）。

### 核心思想 ④：C2 内部点与邻居密度相近 → 不是离群点 { #s19 }

![L06 Slide 19](../assets/slides/L06/s019.jpg){ .slide loading=lazy }

$C_2$ 内相邻两点 → **These densities are "similar" → NOT outlier**。$C_2$ 比 $C_1$ 稀疏得多，但只和**自己的邻居**比，比值 ≈ 1 → 不被误判；而 $b$ 比值很大 → 离群。这同时解决了 [反例：局部离群点 b 抓不到](#s13) 的两难。

!!! warning "易错点"
    判断离群的关键词是 "**similar**"（与邻居密度相近），不是 "high"：自己和邻居密度都很低但相近，也不是离群点。

形式化：$N_k(p)$ → reach_dist → lrd（密度）→ LOF（比值）。

### 形式化定义 ①：k 近邻邻域 Nk(p) { #s20 }

![L06 Slide 20](../assets/slides/L06/s020.jpg){ .slide loading=lazy }

给定整数 $k$ 和点 $p$：

- $N_k(p)$ 定义为 $p$ 的 **ε-邻域，但不包括 $p$ 自己** (excluding point p)；
- 其中 $\varepsilon$ **是 $p$ 与它的第 k 近邻之间的距离**。

$$
\varepsilon_k(p)=\operatorname{dist}(p,\ p\ \text{的第}\ k\ \text{近邻})
$$

$$
N_k(p)=\lbrace q\in D\mid q\neq p,\ \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace
$$

| | 距离模型 $N(p)$ | 密度模型 $N_k(p)$ |
|---|---|---|
| 半径 | 全局统一的常数 $\varepsilon$ | 每个点自己的 $\varepsilon_k(p)$，**随点而变** |
| 是否含 $p$ 自己 | **包括** | **不包括** |
| 集合大小 | 不确定，正是要数的量 | 至少 $k$ 个（无并列时恰好 $k$ 个） |

**$\varepsilon_k(p)$ 本身反映 $p$ 周围的密度**：密集区找到 $k$ 个邻居只需很小的半径，半径越小越密。

**课件例子**：离 $a$ 由近到远依次是 $b$、$c$、$e$、$d$。$N_1(a)=\lbrace b\rbrace$（$\varepsilon_1(a)=\operatorname{dist}(a,b)$）；$N_2(a)=\lbrace b,c\rbrace$（$\varepsilon_2(a)=\operatorname{dist}(a,c)$）。

!!! warning "易错点"
    - $N_k(p)$ **不含** $p$ 自己；距离模型的 $N(p)$ **含** $p$ 自己。
    - 有并列 (tie) 时 $\lvert N_k(p)\rvert$ 可能大于 $k$，所有距离 $\le\varepsilon_k(p)$ 的点都要放进去（例：一维 $p=0$，其他点 $1,-1,3$，$\varepsilon_1(p)=1$，$N_1(p)=\lbrace 1,-1\rbrace$）。
    - 第 k 近邻在"**除 $p$ 以外**"的点里数。

!!! tip "考点"
    *Given an integer k and a point p, N_k(p) is the ε-neighborhood of p excluding p itself, where ε is the distance between p and its k-th nearest neighbor.*

### 形式化定义 ②：可达距离 Reach_dist { #s21 }

![L06 Slide 21](../assets/slides/L06/s021.jpg){ .slide loading=lazy }

**Reachability Distance of $p$ with respect to $o$**：给定两点 $p$、$o$ 和整数 $k$，

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace
$$

其中 $\varepsilon_k(p)$ 是 **$p$ 与 $p$ 的第 k 近邻之间的距离**（课件原文：where ε is the distance between p and the k-th nearest neighbor）。

以 $p$ 为圆心、半径 $\varepsilon$ 的圆内的点，可达距离一律"抬高"到 $\varepsilon$；圆外的点就是真实距离：

$$
\text{reach\_dist}_k(p,o)=\begin{cases}\varepsilon_k(p), & \operatorname{dist}(p,o)\le\varepsilon_k(p)\\ \operatorname{dist}(p,o), & \operatorname{dist}(p,o)>\varepsilon_k(p)\end{cases}
$$

**课件例子（$k=2$）**：$a$ 的第 2 近邻是 $c$，$\varepsilon_2(a)=\operatorname{dist}(a,c)$；$b$ 在圆内，$d$、$e$ 在圆外。

| 问题 | 关系 | 答案 |
|---|---|---|
| $\text{reach\_dist}_2(a,b)$ | $\operatorname{dist}(a,b)<\operatorname{dist}(a,c)$（圆内） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,c)$ | $\operatorname{dist}(a,c)=\varepsilon_2(a)$（圆周上） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,d)$ | $\operatorname{dist}(a,d)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,d)$ |
| $\text{reach\_dist}_2(a,e)$ | $\operatorname{dist}(a,e)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,e)$ |

取 $\max$ 起平滑作用（近处的点再近也不会让距离小于 $\varepsilon_k(p)$，避免密度无穷大）。

!!! warning "易错点"
    - **可达距离不对称**：$\text{reach\_dist}_k(p,o)$ 用 $p$ 的 $\varepsilon_k(p)$，$\text{reach\_dist}_k(o,p)$ 用 $\varepsilon_k(o)$。例：[形式化定义 ③：平均可达距离与局部可达密度 lrd](#s22) 例子中 $\text{reach\_dist}_2(O,A)=\max\lbrace 3,\sqrt{10}\rbrace=\sqrt{10}$，而 $\text{reach\_dist}_2(A,O)=\max\lbrace 3,1\rbrace=3$。

!!! tip "考点"
    *Given two points p and o and an integer k, Reach_dist_k(p, o) = max{dist(p, o), ε}, where ε is the distance between p and its k-th nearest neighbor.* 先找 $p$ 的第 k 近邻定出 $\varepsilon$，圆内（含圆周）答 $\varepsilon$，圆外答真实距离。

### 形式化定义 ③：平均可达距离与局部可达密度 lrd { #s22 }

![L06 Slide 22](../assets/slides/L06/s022.jpg){ .slide loading=lazy }

1. **The average reachability distance of $p$ among all k nearest neighbors is equal to $\varepsilon$**（$\varepsilon$ 是 $p$ 与第 k 近邻的距离）。**Why?**
2. **The local reachability density of $p$**：$\operatorname{lrd}_k(p)=1/\varepsilon$。
3. 图（$k=2$）：$a$ 的第 2 近邻远 → $\varepsilon$ 大 → $\operatorname{lrd}_2(a)$ **小**（稀疏）；$b$、$c$ 紧挨 $a$ → $\varepsilon$ 小 → $\operatorname{lrd}_2(a)$ **大**（稠密）。

**"Why?" 的推导**

对任意 $o\in N_k(p)$，由 $N_k(p)$ 的定义有 $\operatorname{dist}(p,o)\le\varepsilon_k(p)$，所以

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace=\varepsilon_k(p)
$$

也就是说 $N_k(p)$ 中每一个点的可达距离都**恰好等于** $\varepsilon_k(p)$。若 $N_k(p)$ 有 $m$ 个点（$m\ge k$），平均值为

$$
\frac{1}{m}\sum_{o\in N_k(p)}\text{reach\_dist}_k(p,o)=\frac{1}{m}\cdot m\cdot\varepsilon_k(p)=\varepsilon_k(p)
$$

因此

$$
\operatorname{lrd}_k(p)=\frac{1}{\text{平均可达距离}}=\frac{1}{\varepsilon_k(p)}
$$

!!! example "例子 / 手算演示：正方形 + 一个远点，$k=2$"
    数据（欧氏距离）：正方形四个顶点 $A=(1,0)$、$B=(0,0)$、$C=(0,1)$、$E=(1,1)$，外加远点 $O=(4,0)$。

    **第 1 步：每个点到其他点的距离、$\varepsilon_2$、$N_2$**

    | 点 | 到其他点的距离（从小到大） | $\varepsilon_2(\cdot)$ | $N_2(\cdot)$ |
    |---|---|---|---|
    | $A=(1,0)$ | $B$:1，$E$:1，$C$:$\sqrt{2}\approx 1.414$，$O$:3 | 1 | $\lbrace B,E\rbrace$ |
    | $B=(0,0)$ | $A$:1，$C$:1，$E$:$\sqrt{2}$，$O$:4 | 1 | $\lbrace A,C\rbrace$ |
    | $C=(0,1)$ | $B$:1，$E$:1，$A$:$\sqrt{2}$，$O$:$\sqrt{17}\approx 4.123$ | 1 | $\lbrace B,E\rbrace$ |
    | $E=(1,1)$ | $A$:1，$C$:1，$B$:$\sqrt{2}$，$O$:$\sqrt{10}\approx 3.162$ | 1 | $\lbrace A,C\rbrace$ |
    | $O=(4,0)$ | $A$:3，$E$:$\sqrt{10}\approx 3.162$，$B$:4，$C$:$\sqrt{17}\approx 4.123$ | $\sqrt{10}\approx 3.162$ | $\lbrace A,E\rbrace$ |

    **第 2 步：验证"平均可达距离 = $\varepsilon$"（以 $O$ 为例）**

    - $\text{reach\_dist}_2(O,A)=\max\lbrace 3,\sqrt{10}\rbrace=\sqrt{10}$
    - $\text{reach\_dist}_2(O,E)=\max\lbrace \sqrt{10},\sqrt{10}\rbrace=\sqrt{10}$
    - 平均 $=(\sqrt{10}+\sqrt{10})/2=\sqrt{10}=\varepsilon_2(O)$ ✓

    **第 3 步：lrd**

    - 正方形四点：$\operatorname{lrd}_2=1/1=1$。
    - $O$：$\operatorname{lrd}_2(O)=1/\sqrt{10}\approx 0.316$。

!!! tip "考点"
    - 极可能考 "Why?"：*For every o in N_k(p), dist(p, o) ≤ ε, so Reach_dist_k(p, o) = max{dist(p, o), ε} = ε. Hence the average reachability distance of p over its k nearest neighbors is ε, and lrd_k(p) = 1/ε.*
    - $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ **只在本课程定义下成立**。

### 形式化定义 ④：局部离群因子 LOF { #s23 }

![L06 Slide 23](../assets/slides/L06/s023.jpg){ .slide loading=lazy }

点 $p$ 的**局部离群因子** (local outlier factor, LOF) 定义为

$$
\operatorname{LOF}_k(p)=\frac{\sum_{o\in N_k(p)}\dfrac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}}{k}
$$

**LOF = 邻居密度 ÷ 自己密度 的平均值**（"the ratio of these densities" 的精确版本）。代入 $\operatorname{lrd}_k=1/\varepsilon_k$ 化简：

$$
\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{1/\varepsilon_k(o)}{1/\varepsilon_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}
$$

| LOF 的值 | 含义 | 结论 |
|---|---|---|
| $\approx 1$ | 自己和邻居的密度差不多 | 不是离群点 |
| $\gg 1$ | 邻居比自己密得多 | 离群点 |
| $<1$ | 自己比邻居还密 | 不是离群点（处在密集核心） |

课件只说 "ratio is large → outlier"，没给具体阈值。

!!! example "例子 / 手算演示：接正方形例子，$k=2$"
    已知：$\operatorname{lrd}_2(A)=\operatorname{lrd}_2(B)=\operatorname{lrd}_2(C)=\operatorname{lrd}_2(E)=1$，$\operatorname{lrd}_2(O)=1/\sqrt{10}$。

    - $O$：$N_2(O)=\lbrace A,E\rbrace$

        $$
        \operatorname{LOF}_2(O)=\frac{1}{2}\left(\frac{1}{1/\sqrt{10}}+\frac{1}{1/\sqrt{10}}\right)=\frac{1}{2}(\sqrt{10}+\sqrt{10})=\sqrt{10}\approx 3.16
        $$

        用化简式核对：$\frac{\varepsilon_2(O)}{2}\left(\frac{1}{\varepsilon_2(A)}+\frac{1}{\varepsilon_2(E)}\right)=\frac{\sqrt{10}}{2}(1+1)=\sqrt{10}$ ✓

    - $A$：$N_2(A)=\lbrace B,E\rbrace$，$\operatorname{LOF}_2(A)=\frac{1}{2}\left(\frac{1}{1}+\frac{1}{1}\right)=1$。同理 $B$、$C$、$E$ 的 LOF 都是 1。

    结论：$O$ 的 LOF $\approx 3.16\gg 1$ → 离群点；正方形四点 LOF $=1$ → 正常。

!!! warning "易错点"
    - 比值是 $\frac{\operatorname{lrd}(o)}{\operatorname{lrd}(p)}$（邻居 ÷ 自己），不要倒过来。
    - 课件分母是 $k$，不是 $\lvert N_k(p)\rvert$（有并列时按课件除以 $k$）。
    - 求 $\operatorname{LOF}(p)$ 要先求 $p$ **所有邻居**的 lrd，最好先把所有点的 $\varepsilon_k$ 列成一张表。

!!! tip "考点"
    *The local outlier factor of p is LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k, i.e., the average ratio of the local reachability densities of p's k nearest neighbors to that of p. If LOF_k(p) is close to 1, p has a density similar to its neighbors and is not an outlier; if LOF_k(p) is much larger than 1, p is an outlier.*

### 回到直觉：用局部可达密度重述核心思想 { #s24 }

![L06 Slide 24](../assets/slides/L06/s024.jpg){ .slide loading=lazy }

邻居 **Local reachability density is high**，$b$ **Local reachability density is low** → **The ratio of these densities is large → outlier**：$\operatorname{lrd}_k(\text{邻居})$ 大、$\operatorname{lrd}_k(b)$ 小 → $\operatorname{LOF}_k(b)$ 大 → $b$ 是离群点。

!!! example "综合手算：同一份数据，距离模型失败、LOF 成功"
    一维数据，模仿 [反例：局部离群点 b 抓不到](#s13) 的布局：

    - 密集簇 $C_1=\lbrace 0,1,2,3\rbrace$（间距 1）；
    - 局部离群点 $b=10$（离 $C_1$ 最近的点 3 有 7）；
    - 稀疏簇 $C_2=\lbrace 100,120,140,160,180\rbrace$（间距 20）。

    **(1) 距离模型（$N_o=2$）为什么无论 $\varepsilon$ 取多少都不行**

    - 要让 $C_2$ 的点都不被误判：内部点（如 140）至少需要 $\varepsilon\ge 20$ 才有 $N(140)=\lbrace 120,140,160\rbrace$，大小 $3>2$；端点 100 需要 $\varepsilon\ge 40$ 才有 $\lbrace 100,120,140\rbrace$。
    - 但只要 $\varepsilon\ge 8$，就有 $N(10)\supseteq\lbrace 10,3,2\rbrace$，大小 $\ge 3>2$ → $b$ **不是**离群点。
    - 要抓住 $b$ 必须 $\varepsilon<8$；此时 $C_2$ 的每个点圆内只剩自己（间距 20 > 8），$\lvert N\rvert=1\le 2$ → **$C_2$ 的 5 个点全部被误判**。
    - 结论：不存在一个 $\varepsilon$ 能"只抓 $b$、不误伤 $C_2$"（$b$ 的绝对密度 $1/8$ 比 $C_2$ 内部点的 $1/20$ 还**高**）。

    **(2) LOF（$k=2$，课件定义）**

    第 1 步，求每个点的 $\varepsilon_2$、$N_2$、lrd：

    | $p$ | 最近的几个点（距离） | $\varepsilon_2(p)$ | $N_2(p)$ | $\operatorname{lrd}_2(p)$ |
    |---|---|---|---|---|
    | 0 | 1 (1)，2 (2)，3 (3) | 2 | $\lbrace 1,2\rbrace$ | $1/2$ |
    | 1 | 0 (1)，2 (1)，3 (2) | 1 | $\lbrace 0,2\rbrace$ | $1$ |
    | 2 | 1 (1)，3 (1)，0 (2) | 1 | $\lbrace 1,3\rbrace$ | $1$ |
    | 3 | 2 (1)，1 (2)，0 (3) | 2 | $\lbrace 1,2\rbrace$ | $1/2$ |
    | 10 | 3 (7)，2 (8)，1 (9) | 8 | $\lbrace 2,3\rbrace$ | $1/8$ |
    | 100 | 120 (20)，140 (40) | 40 | $\lbrace 120,140\rbrace$ | $1/40$ |
    | 120 | 100 (20)，140 (20)，160 (40) | 20 | $\lbrace 100,140\rbrace$ | $1/20$ |
    | 140 | 120 (20)，160 (20)，100 (40) | 20 | $\lbrace 120,160\rbrace$ | $1/20$ |
    | 160 | 140 (20)，180 (20)，120 (40) | 20 | $\lbrace 140,180\rbrace$ | $1/20$ |
    | 180 | 160 (20)，140 (40) | 40 | $\lbrace 140,160\rbrace$ | $1/40$ |

    第 2 步，用化简式 $\operatorname{LOF}_2(p)=\frac{\varepsilon_2(p)}{2}\sum_{o\in N_2(p)}\frac{1}{\varepsilon_2(o)}$ 求 LOF：

    | $p$ | 计算 | $\operatorname{LOF}_2(p)$ |
    |---|---|---|
    | 0 | $\frac{2}{2}\left(\frac{1}{1}+\frac{1}{1}\right)$ | 2 |
    | 1 | $\frac{1}{2}\left(\frac{1}{2}+\frac{1}{1}\right)$ | 0.75 |
    | 2 | $\frac{1}{2}\left(\frac{1}{1}+\frac{1}{2}\right)$ | 0.75 |
    | 3 | $\frac{2}{2}\left(\frac{1}{1}+\frac{1}{1}\right)$ | 2 |
    | **10 ($b$)** | $\frac{8}{2}\left(\frac{1}{1}+\frac{1}{2}\right)=4\times 1.5$ | **6** |
    | 100 | $\frac{40}{2}\left(\frac{1}{20}+\frac{1}{20}\right)=20\times 0.1$ | 2 |
    | 120 | $\frac{20}{2}\left(\frac{1}{40}+\frac{1}{20}\right)=10\times 0.075$ | 0.75 |
    | 140 | $\frac{20}{2}\left(\frac{1}{20}+\frac{1}{20}\right)=10\times 0.1$ | 1 |
    | 160 | $\frac{20}{2}\left(\frac{1}{20}+\frac{1}{40}\right)$ | 0.75 |
    | 180 | $\frac{40}{2}\left(\frac{1}{20}+\frac{1}{20}\right)$ | 2 |

    以 $b=10$ 为例用原式核对：$\operatorname{LOF}_2(10)=\frac{1}{2}\left(\frac{\operatorname{lrd}(2)}{\operatorname{lrd}(10)}+\frac{\operatorname{lrd}(3)}{\operatorname{lrd}(10)}\right)=\frac{1}{2}\left(\frac{1}{1/8}+\frac{1/2}{1/8}\right)=\frac{1}{2}(8+4)=6$ ✓

    **结论**：$b$ 的 LOF $=6$，远高于其他所有点（都 $\le 2$）→ 被找出来；$C_2$ 内部点 LOF 在 1 附近，**尽管绝对密度比 $b$ 还低**，也不会被误判。

!!! tip "考点"
    综合简答题："*Why can the density-based model (LOF) detect local outliers while the distance-based model cannot?*" 英文答法：*The distance-based model uses a global ε and N_o, so it cannot adapt to clusters of different densities. The density-based model compares the local reachability density of p with those of its k nearest neighbors (LOF). Since the comparison is relative to the local neighborhood, a point near a dense cluster but much sparser than its neighbors gets a large LOF and is reported, while points in a sparse cluster have densities similar to their neighbors (LOF ≈ 1) and are not reported.*

## 本章知识点速查 { #summary }

**三种模型对比**

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小（落在尾部）的值为离群点，如 $x>10000$ 或 $x<5$ | 分布类型、阈值 | — | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$ | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点 |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)$ 很大（$\gg 1$） | $k$ | 能找到一些局部离群点 | — |

**公式表（课件定义）**

| 名称 | 公式 | 备注 |
|---|---|---|
| ε-邻域（距离模型） | $N(p)=\lbrace q\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace$ | **含** $p$ 自己 |
| 距离模型离群条件 | $\lvert N(p)\rvert\le N_o$ | 小于**等于** |
| 第 k 近邻距离 | $\varepsilon_k(p)=\operatorname{dist}(p,\ \text{第 k 近邻})$ | 在 $p$ 以外的点中排序 |
| k 近邻邻域 | $N_k(p)=\lbrace q\neq p\mid \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace$ | **不含** $p$；有并列时大小可 $>k$ |
| 可达距离 | $\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$ | 用 $p$ 的 $\varepsilon_k$；不对称 |
| 平均可达距离 | $=\varepsilon_k(p)$ | 因为邻居都在圆内，max 都取到 $\varepsilon_k(p)$ |
| 局部可达密度 | $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ | 半径越小越密 |
| 局部离群因子 | $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$ | $\approx 1$ 正常，$\gg 1$ 离群 |

**LOF 手算步骤清单**

1. 对每个点 $p$，算出到其他所有点的距离并排序。
2. 记下第 $k$ 个距离 $\varepsilon_k(p)$，写出 $N_k(p)$（所有距离 $\le\varepsilon_k(p)$ 的点，不含 $p$，注意并列）。
3. 算 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（若题目要求 reach_dist，逐个写 $\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
4. 对要判断的点 $p$，把每个邻居 $o\in N_k(p)$ 的 $\operatorname{lrd}_k(o)/\operatorname{lrd}_k(p)$ 相加，再除以 $k$。
5. LOF 明显大于 1 的点（或 LOF 最大的若干点）就是离群点。

**关键英文定义（考场直接用）**

- *Statistical model: assume the data follows a particular distribution (e.g., normal); an observation is an outlier if the probability of such an extreme value is very small. Disadvantage: it assumes a particular distribution.*
- *Distance-based model: the ε-neighborhood N(p) is the set of points q (including p) with dist(p, q) ≤ ε; p is an outlier if |N(p)| ≤ N_o. Advantage: it does not assume any distribution.*
- *Density-based model: N_k(p) is the ε-neighborhood of p excluding p, where ε is the distance between p and its k-th nearest neighbor; Reach_dist_k(p, o) = max{dist(p, o), ε}; lrd_k(p) = 1/ε; LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k. Advantage: it can find some local outliers.*

**常见陷阱**

1. 距离模型的 $N(p)$ **含**自己，密度模型的 $N_k(p)$ **不含**自己。
2. 距离模型条件是 $\le N_o$，不是 $<N_o$。
3. 有并列时 $\lvert N_k(p)\rvert$ 可能大于 $k$，但课件 LOF 公式的分母仍是 $k$。
4. 课件的 reach_dist 用的是 $p$ 的第 k 近邻距离，所以 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$；按课件答，题目另给定义则按题目。
5. 可达距离不对称：$\text{reach\_dist}_k(p,o)\neq\text{reach\_dist}_k(o,p)$（一般情况下）。
6. LOF 的比值是"邻居 lrd ÷ 自己 lrd"，别倒过来。
7. 判断离群看的是"与邻居密度**相近**与否"，不是"密度高不高"。
