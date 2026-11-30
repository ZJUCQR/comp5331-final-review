# L05 · 离群点检测 (Outlier)

## 引入：什么是离群点 { #sec-1-outlier-intro }

### 从聚类的角度看离群点：成绩例子 { #s2 }

![L05 Slide 2](../assets/slides/L05/s002.jpg){ .slide loading=lazy }

不属于任何簇（Cluster 1、Cluster 2）的点是 **Outlier**。**Problem: to find all outliers.**

!!! tip "考点"
    定义题英文答法：*An outlier is a data point (observation) that is considerably different from, or inconsistent with, the rest of the data. The outlier detection problem is to find all outliers in a dataset.*

### 离群点检测的应用 (Applications) { #s3 }

![L05 Slide 3](../assets/slides/L05/s003.jpg){ .slide loading=lazy }

| 应用 | 课件原文 |
|---|---|
| 欺诈检测 (Fraud Detection) | Detect unusual usage of credit cards or telecommunication services |
| 医疗分析 (Medical Analysis) | Finding unusual response to various medical treatment |
| 定制化营销 (Customized Marketing) | Customers with extremely low or extremely high incomes |
| 网络 (Network) | A potential network attack |
| 软件 (Software) | A potential bug |

!!! tip "考点"
    *Give two applications of outlier detection.*：*(1) Fraud detection: detect unusual usage of credit cards or telecommunication services. (2) Network intrusion detection: an outlier may indicate a potential network attack.* 也可写 medical analysis、customized marketing、software bug。

## 统计模型 { #sec-1-statistical-model }

### 统计模型：离群点 = 数值上远离其他数据的观测值 { #s5 }

![L05 Slide 5](../assets/slides/L05/s005.jpg){ .slide loading=lazy }

- 定义：**An outlier is an observation that is numerically distant from the rest of the data.**
- 一维数据：借助概率分布，"远" = 出现的概率很小。

### 假设正态分布：尾部概率很小的值是离群点 { #s6 }

![L05 Slide 6](../assets/slides/L05/s006.jpg){ .slide loading=lazy }

- **Assume the 1-dimensional data follows the normal distribution.**
- **P(x > 10000) is a small value or P(x < 5) is a small value** → **Outlier: all values > 10000 or all values < 5**。
- 步骤：假设 $x\sim N(\mu,\sigma^2)$，用数据估计 $\hat{\mu}$、$\hat{\sigma}$；按很小的尾部概率定阈值 $t_L$、$t_R$；$x<t_L$ 或 $x>t_R$ 为离群点。

!!! warning "易错点"
    5 和 10000 只是**示意数字**，重点是两侧尾部概率都很小。

!!! tip "考点"
    *Under the statistical model, we assume the data follows a particular distribution, e.g., a normal distribution. A value x is an outlier if the probability of observing such an extreme value is very small, e.g., P(X > 10000) or P(X < 5) is small; then all values > 10000 or < 5 are outliers.*

### 统计模型的缺点 (Disadvantage) { #s7 }

![L05 Slide 7](../assets/slides/L05/s007.jpg){ .slide loading=lazy }

缺点：**Assume that the data follows a particular distribution**。真实数据常不服从已知分布，分布选错则判定错。

!!! tip "考点"
    *Disadvantage: it assumes that the data follows a particular distribution (e.g., normal distribution). Real data may not follow any known distribution; if the assumed distribution is wrong, the detected outliers are wrong.* 常与距离模型的优点 *"does not assume any distribution"* 成对考。

## 基于距离的模型 { #sec-1-distance-based-model }

### 基于距离的模型：优点与核心思想 { #s9 }

![L05 Slide 9](../assets/slides/L05/s009.jpg){ .slide loading=lazy }

- **Advantage**：This model does not assume any distribution.
- **Idea**：A point $p$ is considered as an outlier if there are **too few** data points which are **close to** $p$（"close" → $\varepsilon$，"too few" → $N_o$）。

### 形式化定义：ε-邻域与离群条件 { #s10 }

![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

1. 给定点 $p$ 和非负实数 $\varepsilon$：**ε-邻域** (ε-neighborhood) $N(p)$ 是所有与 $p$ 距离在 $\varepsilon$ 以内的点 $q$ 组成的集合，**包括 $p$ 自己** (including point p itself)。
2. 给定非负整数 $N_o$ 和 $\varepsilon$：如果 $\lvert N(p)\rvert\le N_o$，则 $p$ 是离群点。

（$N_\varepsilon(p)$ 即课件的 $N(p)$。）

$$
N_\varepsilon(p)=\lbrace q\in D\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace
$$

含 $p$ 自己，所以 $\lvert N(p)\rvert\le N_o$ ⇔ 除自己以外的邻居 $\le N_o-1$ 个。

!!! tip "考点"
    *Given a non-negative real number ε, the ε-neighborhood of a point p, N(p), is the set of points q (including p itself) such that dist(p, q) ≤ ε. Given a non-negative integer N_o, p is a (distance-based) outlier if |N(p)| ≤ N_o.*

!!! warning "易错点"
    - **$N(p)$ 含 $p$ 自己**；密度模型的 $N_k(p)$ **不**含自己。
    - 条件是 $\le N_o$，不是 $<N_o$；距离恰好等于 $\varepsilon$ 的点算在邻域内。

### 图例：谁是离群点（No = 2） { #s11 }

![L05 Slide 11](../assets/slides/L05/s011.jpg){ .slide loading=lazy }

$N_o=2$，圆半径均为 $\varepsilon$：

| 圆心 | $\lvert N(p)\rvert$ | 结论 |
|---|---|---|
| $C_1$ 的一个点 | $\ge 3>2$ | 不是离群点 |
| $C_2$ 的一个点 | $\ge 3>2$ | 不是离群点 |
| $a$ | $1\le 2$（只有自己） | **离群点** |

所有点用同一组 $\varepsilon$、$N_o$（全局参数）。

!!! tip "考点"
    看图判断：以待判点为圆心、半径 $\varepsilon$ 画圆，数圆内点数（**含圆心**和圆周上的点），$\le N_o$ 即离群。

### 反例：局部离群点 b 抓不到 { #s13 }

![L05 Slide 13](../assets/slides/L05/s013.jpg){ .slide loading=lazy }

**Is the distance-based model "perfect" to find the outliers?** 不是。$C_1$ 很密、$C_2$ 较稀疏，$b$ 在 $C_1$ 附近，$N_o=2$：

| 点 | $\lvert N(p)\rvert$ | 距离模型的结论 | 直觉 |
|---|---|---|---|
| $a$ | 1 | $1\le 2$ → 离群点 | 离群 ✓ |
| $b$ | 圈进好几个 $C_1$ 的点，$>2$ | **不是**离群点 | 应该离群 ✗ |

- 调小 $\varepsilon$ 去抓 $b$ → $C_2$ 大批正常点被误判；$\varepsilon$ 大到 $C_2$ 正常 → $b$ 被漏掉。
- 根本原因：$\varepsilon$、$N_o$ 是**全局参数** (global parameters)。
- **全局离群点** (global outlier)：离所有数据都远，如 $a$。**局部离群点** (local outlier)：相对附近那群的密度显得孤立，如 $b$，距离模型找不到。

!!! tip "考点"
    "*What is the weakness of the distance-based model? Use an example.*"：*It uses global parameters ε and N_o for all points, so when clusters have different densities it cannot detect local outliers. E.g., b is close to a very dense cluster C1; b's ε-neighborhood contains many points of C1, so b is not reported, although b is far from C1 relative to the density of C1. If we decrease ε to catch b, many points in the sparse cluster C2 will be wrongly reported as outliers.*

## 基于密度的模型 { #sec-1-density-based-model }

### 密度模型的优点：能找到"局部"离群点 { #s15 }

![L05 Slide 15](../assets/slides/L05/s015.jpg){ .slide loading=lazy }

**Advantage: This model can find some "local" outliers.**

!!! tip "考点"
    *Advantage of the density-based model: it can find some "local" outliers, i.e., points whose density is much lower than the densities of their neighbors, even if they are not far from other points in absolute distance.*

### 核心思想 ①：b 的密度低、邻居密度高 → 离群 { #s16 }

![L05 Slide 16](../assets/slides/L05/s016.jpg){ .slide loading=lazy }

$b$ 的邻居（$C_1$ 边缘点）**Density is high**，$b$ **Density is low** → **The ratio of these densities is large → outlier**。比值是相对的，不需要全局统一的 $\varepsilon$。

### 核心思想 ②：a 的密度非常低 → 离群 { #s17 }

![L05 Slide 17](../assets/slides/L05/s017.jpg){ .slide loading=lazy }

邻居 **Density is high**，$a$ **Density is very low** → **The ratio of these densities is large → outlier**。

### 核心思想 ③：C1 内部点与邻居密度相近 → 不是离群点 { #s18 }

![L05 Slide 18](../assets/slides/L05/s018.jpg){ .slide loading=lazy }

$C_1$ 内相邻两点都 **Density is high** → **These densities are "similar" → NOT outlier**（比值 ≈ 1，对应 LOF $\approx 1$）。

### 核心思想 ④：C2 内部点与邻居密度相近 → 不是离群点 { #s19 }

![L05 Slide 19](../assets/slides/L05/s019.jpg){ .slide loading=lazy }

$C_2$ 内相邻两点 → **These densities are "similar" → NOT outlier**。$C_2$ 虽稀疏，但只和自己的邻居比，比值 ≈ 1，不被误判。

!!! warning "易错点"
    关键词是 "**similar**"，不是 "high"：自己和邻居密度都低但相近，也不是离群点。

形式化：$N_k(p)$ → reach_dist → lrd（密度）→ LOF（比值）。

### 形式化定义 ①：k 近邻邻域 Nk(p) { #s20 }

![L05 Slide 20](../assets/slides/L05/s020.jpg){ .slide loading=lazy }

$N_k(p)$：$p$ 的 **ε-邻域，但不包括 $p$ 自己** (excluding point p)，其中 $\varepsilon$ **是 $p$ 与它的第 k 近邻之间的距离**。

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

$\varepsilon_k(p)$ 越小，$p$ 周围越密。

**课件例子**：离 $a$ 由近到远依次是 $b$、$c$、$e$、$d$。$N_1(a)=\lbrace b\rbrace$（$\varepsilon_1(a)=\operatorname{dist}(a,b)$）；$N_2(a)=\lbrace b,c\rbrace$（$\varepsilon_2(a)=\operatorname{dist}(a,c)$）。

!!! warning "易错点"
    - 第 k 近邻在**除 $p$ 以外**的点里数。
    - 有并列 (tie) 时 $\lvert N_k(p)\rvert$ 可能大于 $k$，距离 $\le\varepsilon_k(p)$ 的点都要放进去（例：一维 $p=0$，其他点 $1,-1,3$，$\varepsilon_1(p)=1$，$N_1(p)=\lbrace 1,-1\rbrace$）。

!!! tip "考点"
    *Given an integer k and a point p, N_k(p) is the ε-neighborhood of p excluding p itself, where ε is the distance between p and its k-th nearest neighbor.*

### 形式化定义 ②：可达距离 Reach_dist { #s21 }

![L05 Slide 21](../assets/slides/L05/s021.jpg){ .slide loading=lazy }

**Reachability Distance of $p$ with respect to $o$**：

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace
$$

其中 $\varepsilon_k(p)$ 是 **$p$ 与 $p$ 的第 k 近邻之间的距离**。即以 $p$ 为圆心、半径 $\varepsilon_k(p)$ 的圆内（含圆周）取 $\varepsilon_k(p)$，圆外取真实距离。

**课件例子（$k=2$）**：$\varepsilon_2(a)=\operatorname{dist}(a,c)$；$b$ 在圆内，$d$、$e$ 在圆外。

| 问题 | 关系 | 答案 |
|---|---|---|
| $\text{reach\_dist}_2(a,b)$ | $\operatorname{dist}(a,b)<\operatorname{dist}(a,c)$（圆内） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,c)$ | $\operatorname{dist}(a,c)=\varepsilon_2(a)$（圆周上） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,d)$ | $\operatorname{dist}(a,d)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,d)$ |
| $\text{reach\_dist}_2(a,e)$ | $\operatorname{dist}(a,e)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,e)$ |

!!! warning "易错点"
    - **可达距离不对称**：$\text{reach\_dist}_k(p,o)$ 用 $\varepsilon_k(p)$，$\text{reach\_dist}_k(o,p)$ 用 $\varepsilon_k(o)$。例：$\operatorname{dist}(O,A)=3$ 时 $\text{reach\_dist}_2(O,A)=\max\lbrace 3,\sqrt{10}\rbrace=\sqrt{10}$，而 $\text{reach\_dist}_2(A,O)=\max\lbrace 3,1\rbrace=3$。

!!! tip "考点"
    *Given two points p and o and an integer k, Reach_dist_k(p, o) = max{dist(p, o), ε}, where ε is the distance between p and its k-th nearest neighbor.*

### 形式化定义 ③：平均可达距离与局部可达密度 lrd { #s22 }

![L05 Slide 22](../assets/slides/L05/s022.jpg){ .slide loading=lazy }

1. **The average reachability distance of $p$ among all k nearest neighbors is equal to $\varepsilon$**. **Why?**
2. **The local reachability density of $p$**：$\operatorname{lrd}_k(p)=1/\varepsilon$。
3. 图（$k=2$）：$\varepsilon$ 大 → lrd **小**（稀疏）；$\varepsilon$ 小 → lrd **大**（稠密）。

**"Why?"**：对任意 $o\in N_k(p)$ 有 $\operatorname{dist}(p,o)\le\varepsilon_k(p)$，所以

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace=\varepsilon_k(p)
$$

每个邻居的可达距离都等于 $\varepsilon_k(p)$，平均值也是 $\varepsilon_k(p)$，故 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$。

!!! tip "考点"
    - 极可能考 "Why?"：*For every o in N_k(p), dist(p, o) ≤ ε, so Reach_dist_k(p, o) = max{dist(p, o), ε} = ε. Hence the average reachability distance of p over its k nearest neighbors is ε, and lrd_k(p) = 1/ε.*
    - $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ **只在本课程定义下成立**。

### 形式化定义 ④：局部离群因子 LOF { #s23 }

![L05 Slide 23](../assets/slides/L05/s023.jpg){ .slide loading=lazy }

**局部离群因子** (local outlier factor, LOF)：

$$
\operatorname{LOF}_k(p)=\frac{\sum_{o\in N_k(p)}\dfrac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}}{k}
$$

**LOF = 邻居密度 ÷ 自己密度 的平均值**。代入 $\operatorname{lrd}_k=1/\varepsilon_k$：

$$
\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{1/\varepsilon_k(o)}{1/\varepsilon_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}
$$

| LOF 的值 | 含义 | 结论 |
|---|---|---|
| $\approx 1$ | 自己和邻居的密度差不多 | 不是离群点 |
| $\gg 1$ | 邻居比自己密得多 | 离群点 |
| $<1$ | 自己比邻居还密 | 不是离群点 |

课件没给具体阈值，只说 "ratio is large → outlier"。

!!! warning "易错点"
    - 比值是 $\frac{\operatorname{lrd}(o)}{\operatorname{lrd}(p)}$（邻居 ÷ 自己），不要倒过来。
    - 分母是 $k$，不是 $\lvert N_k(p)\rvert$（有并列时也除以 $k$）。
    - 先把所有点的 $\varepsilon_k$ 列成表，再求邻居的 lrd。

!!! tip "考点"
    *LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k, i.e., the average ratio of the local reachability densities of p's k nearest neighbors to that of p. If LOF_k(p) is close to 1, p has a density similar to its neighbors and is not an outlier; if LOF_k(p) is much larger than 1, p is an outlier.*

### 回到直觉：用局部可达密度重述核心思想 { #s24 }

![L05 Slide 24](../assets/slides/L05/s024.jpg){ .slide loading=lazy }

邻居 **Local reachability density is high**，$b$ **Local reachability density is low** → **The ratio of these densities is large → outlier**，即 $\operatorname{LOF}_k(b)$ 大。

!!! tip "考点"
    "*Why can the density-based model (LOF) detect local outliers while the distance-based model cannot?*"：*The distance-based model uses a global ε and N_o, so it cannot adapt to clusters of different densities. The density-based model compares the local reachability density of p with those of its k nearest neighbors (LOF). A point near a dense cluster but much sparser than its neighbors gets a large LOF and is reported, while points in a sparse cluster have densities similar to their neighbors (LOF ≈ 1) and are not reported.*

## 本章知识点速查 { #summary }

**三种模型对比**

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小的值为离群点 | 分布类型、阈值 | — | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$ | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点 |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)$ 很大（$\gg 1$） | $k$ | 能找到一些局部离群点 | — |

**公式表（课件定义）**

| 名称 | 公式 | 备注 |
|---|---|---|
| ε-邻域（距离模型） | $N(p)=\lbrace q\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace$；离群 ⇔ $\lvert N(p)\rvert\le N_o$ | **含** $p$；小于**等于** |
| k 近邻邻域 | $N_k(p)=\lbrace q\neq p\mid \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace$，$\varepsilon_k(p)$ = 到第 k 近邻的距离 | **不含** $p$；有并列时大小可 $>k$ |
| 可达距离 | $\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$ | 用 $p$ 的 $\varepsilon_k$；不对称 |
| 局部可达密度 | 平均可达距离 $=\varepsilon_k(p)$，$\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ | 邻居都在圆内 |
| 局部离群因子 | $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$ | $\approx 1$ 正常，$\gg 1$ 离群 |

**LOF 手算步骤**

1. 对每个点求 $\varepsilon_k(p)$ 和 $N_k(p)$（不含 $p$，注意并列）。
2. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（要求 reach_dist 时逐个写 $\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
3. $\operatorname{LOF}_k(p)$ = 各邻居 $\operatorname{lrd}_k(o)/\operatorname{lrd}_k(p)$ 之和 ÷ $k$。
4. LOF 明显大于 1（或最大）的点为离群点。

**关键英文定义**

- *Statistical model: assume the data follows a particular distribution (e.g., normal); an observation is an outlier if the probability of such an extreme value is very small. Disadvantage: it assumes a particular distribution.*
- *Distance-based model: the ε-neighborhood N(p) is the set of points q (including p) with dist(p, q) ≤ ε; p is an outlier if |N(p)| ≤ N_o. Advantage: it does not assume any distribution.*
- *Density-based model: N_k(p) is the ε-neighborhood of p excluding p, where ε is the distance between p and its k-th nearest neighbor; Reach_dist_k(p, o) = max{dist(p, o), ε}; lrd_k(p) = 1/ε; LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k. Advantage: it can find some local outliers.*

**常见陷阱**

1. $N(p)$ **含**自己、条件 $\le N_o$；$N_k(p)$ **不含**自己。
2. 有并列时 $\lvert N_k(p)\rvert$ 可能大于 $k$，LOF 分母仍是 $k$。
3. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ 按课件定义；题目另给定义则按题目。
4. LOF 比值是"邻居 lrd ÷ 自己 lrd"，别倒过来。
5. 离群看与邻居密度是否**相近**，不是密度高不高。
