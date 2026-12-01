# L05 · 离群点检测 (Outlier)

## 引入：什么是离群点 { #sec-1-outlier-intro }

### 从聚类的角度看离群点：成绩例子 { #s2 }

![L05 Slide 2](../assets/slides/L05/s002.jpg){ .slide loading=lazy }

!!! tip "考点"
    定义题英文答法：*An outlier is a data point (observation) that is considerably different from, or inconsistent with, the rest of the data. The outlier detection problem is to find all outliers in a dataset.*

### 离群点检测的应用 (Applications) { #s3 }

![L05 Slide 3](../assets/slides/L05/s003.jpg){ .slide loading=lazy }

| 应用 | 课件原文 |
|---|---|
| Fraud Detection | Detect unusual usage of credit cards or telecommunication services |
| Medical Analysis | Finding unusual response to various medical treatment |
| Customized Marketing | Customers with extremely low or extremely high incomes |
| Network | A potential network attack |
| Software | A potential bug |

## 统计模型 { #sec-1-statistical-model }

### 统计模型：离群点 = 数值上远离其他数据的观测值 { #s5 }

![L05 Slide 5](../assets/slides/L05/s005.jpg){ .slide loading=lazy }

*An outlier is an observation that is numerically distant from the rest of the data.*

### 假设正态分布：尾部概率很小的值是离群点 { #s6 }

![L05 Slide 6](../assets/slides/L05/s006.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Under the statistical model, we assume the data follows a particular distribution, e.g., a normal distribution. A value x is an outlier if the probability of observing such an extreme value is very small, e.g., P(X > 10000) or P(X < 5) is small; then all values > 10000 or < 5 are outliers.*

### 统计模型的缺点 (Disadvantage) { #s7 }

![L05 Slide 7](../assets/slides/L05/s007.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Disadvantage: it assumes that the data follows a particular distribution (e.g., normal distribution). Real data may not follow any known distribution; if the assumed distribution is wrong, the detected outliers are wrong.* 常与距离模型的优点 *"does not assume any distribution"* 成对考。

## 基于距离的模型 { #sec-1-distance-based-model }

### 基于距离的模型：优点与核心思想 { #s9 }

![L05 Slide 9](../assets/slides/L05/s009.jpg){ .slide loading=lazy }

Advantage: does not assume any distribution. Idea: $p$ is an outlier if **too few** points ($N_o$) are **close to** $p$ ($\varepsilon$).

### 形式化定义：ε-邻域与离群条件 { #s10 }

![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

$$
N(p)=\lbrace q\in D\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace,\qquad p\ \text{is an outlier}\iff \lvert N(p)\rvert\le N_o
$$

!!! tip "考点"
    *Given a non-negative real number ε, the ε-neighborhood of a point p, N(p), is the set of points q (including p itself) such that dist(p, q) ≤ ε. Given a non-negative integer N_o, p is a (distance-based) outlier if |N(p)| ≤ N_o.*

!!! warning "易错点"
    - **$N(p)$ 含 $p$ 自己**（除自己外邻居 $\le N_o-1$ 个）；密度模型的 $N_k(p)$ **不**含自己。
    - 条件是 $\le N_o$，不是 $<N_o$；距离恰好等于 $\varepsilon$ 的点算在邻域内。

### 图例：谁是离群点（No = 2） { #s11 }

![L05 Slide 11](../assets/slides/L05/s011.jpg){ .slide loading=lazy }

$C_1$、$C_2$ 中的点 $\lvert N(p)\rvert\ge 3>2$，不是离群点；$a$：$\lvert N(a)\rvert=1\le 2$（只有自己）→ **离群点**。

### 反例：局部离群点 b 抓不到 { #s13 }

![L05 Slide 13](../assets/slides/L05/s013.jpg){ .slide loading=lazy }

- $b$ 的 ε-邻域圈进多个 $C_1$ 的点（$>2$）→ **不**被判为离群；调小 $\varepsilon$ 抓 $b$ → $C_2$ 大批正常点被误判。
- 原因：$\varepsilon$、$N_o$ 是**全局参数** (global parameters)。**Global outlier**（如 $a$）能找到，**local outlier**（如 $b$）找不到。

!!! tip "考点"
    "*What is the weakness of the distance-based model? Use an example.*"：*It uses global parameters ε and N_o for all points, so when clusters have different densities it cannot detect local outliers. E.g., b is close to a very dense cluster C1; b's ε-neighborhood contains many points of C1, so b is not reported, although b is far from C1 relative to the density of C1. If we decrease ε to catch b, many points in the sparse cluster C2 will be wrongly reported as outliers.*

## 基于密度的模型 { #sec-1-density-based-model }

### 密度模型的优点：能找到"局部"离群点 { #s15 }

![L05 Slide 15](../assets/slides/L05/s015.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Advantage of the density-based model: it can find some "local" outliers, i.e., points whose density is much lower than the densities of their neighbors, even if they are not far from other points in absolute distance.*

### 核心思想 ①：b 的密度低、邻居密度高 → 离群 { #s16 }

![L05 Slide 16](../assets/slides/L05/s016.jpg){ .slide loading=lazy }

比值是相对的，不需要全局统一的 $\varepsilon$。

### 核心思想 ②：a 的密度非常低 → 离群 { #s17 }

![L05 Slide 17](../assets/slides/L05/s017.jpg){ .slide loading=lazy }

### 核心思想 ③：C1 内部点与邻居密度相近 → 不是离群点 { #s18 }

![L05 Slide 18](../assets/slides/L05/s018.jpg){ .slide loading=lazy }

### 核心思想 ④：C2 内部点与邻居密度相近 → 不是离群点 { #s19 }

![L05 Slide 19](../assets/slides/L05/s019.jpg){ .slide loading=lazy }

!!! warning "易错点"
    关键词是 "**similar**"（比值 ≈ 1，LOF ≈ 1），不是 "high"：$C_2$ 稀疏，但与邻居密度相近，不是离群点。

### 形式化定义 ①：k 近邻邻域 Nk(p) { #s20 }

![L05 Slide 20](../assets/slides/L05/s020.jpg){ .slide loading=lazy }

$$
N_k(p)=\lbrace q\in D\mid q\neq p,\ \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace,\qquad \varepsilon_k(p)=\operatorname{dist}(p,\ p\ \text{的第}\ k\ \text{近邻})
$$

| | 距离模型 $N(p)$ | 密度模型 $N_k(p)$ |
|---|---|---|
| 半径 | 全局常数 $\varepsilon$ | 每个点自己的 $\varepsilon_k(p)$ |
| 是否含 $p$ 自己 | **包括** | **不包括** |
| 集合大小 | 要数的量 | 至少 $k$ 个（无并列时恰好 $k$） |

!!! warning "易错点"
    有并列 (tie) 时 $\lvert N_k(p)\rvert$ 可能大于 $k$，距离 $\le\varepsilon_k(p)$ 的点都要放进去。

!!! tip "考点"
    *Given an integer k and a point p, N_k(p) is the ε-neighborhood of p excluding p itself, where ε is the distance between p and its k-th nearest neighbor.*

### 形式化定义 ②：可达距离 Reach_dist { #s21 }

![L05 Slide 21](../assets/slides/L05/s021.jpg){ .slide loading=lazy }

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace
$$

圆内（含圆周）取 $\varepsilon_k(p)$，圆外取真实距离。$k=2$：$\text{reach\_dist}_2(a,b)=\text{reach\_dist}_2(a,c)=\operatorname{dist}(a,c)$；$\text{reach\_dist}_2(a,d)=\operatorname{dist}(a,d)$；$\text{reach\_dist}_2(a,e)=\operatorname{dist}(a,e)$。

!!! warning "易错点"
    **可达距离不对称**：$\text{reach\_dist}_k(p,o)$ 用 $\varepsilon_k(p)$，$\text{reach\_dist}_k(o,p)$ 用 $\varepsilon_k(o)$。

!!! tip "考点"
    *Given two points p and o and an integer k, Reach_dist_k(p, o) = max{dist(p, o), ε}, where ε is the distance between p and its k-th nearest neighbor.*

### 形式化定义 ③：平均可达距离与局部可达密度 lrd { #s22 }

![L05 Slide 22](../assets/slides/L05/s022.jpg){ .slide loading=lazy }

!!! tip "考点"
    - 极可能考 "Why?"：*For every o in N_k(p), dist(p, o) ≤ ε, so Reach_dist_k(p, o) = max{dist(p, o), ε} = ε. Hence the average reachability distance of p over its k nearest neighbors is ε, and lrd_k(p) = 1/ε.*
    - $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ **只在本课程定义下成立**。

### 形式化定义 ④：局部离群因子 LOF { #s23 }

![L05 Slide 23](../assets/slides/L05/s023.jpg){ .slide loading=lazy }

$$
\operatorname{LOF}_k(p)=\frac{\sum_{o\in N_k(p)}\dfrac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}}{k}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}
$$

LOF $\approx 1$ 或 $<1$：不是离群点；$\gg 1$：离群点（课件无具体阈值，只说 "ratio is large → outlier"）。

!!! warning "易错点"
    - 比值是 $\frac{\operatorname{lrd}(o)}{\operatorname{lrd}(p)}$（邻居 ÷ 自己），不要倒过来。
    - 分母是 $k$，不是 $\lvert N_k(p)\rvert$（有并列时也除以 $k$）。

!!! tip "考点"
    *LOF_k(p) = (Σ_{o∈N_k(p)} lrd_k(o)/lrd_k(p)) / k, i.e., the average ratio of the local reachability densities of p's k nearest neighbors to that of p. If LOF_k(p) is close to 1, p has a density similar to its neighbors and is not an outlier; if LOF_k(p) is much larger than 1, p is an outlier.*

### 回到直觉：用局部可达密度重述核心思想 { #s24 }

![L05 Slide 24](../assets/slides/L05/s024.jpg){ .slide loading=lazy }

!!! tip "考点"
    "*Why can the density-based model (LOF) detect local outliers while the distance-based model cannot?*"：*The distance-based model uses a global ε and N_o, so it cannot adapt to clusters of different densities. The density-based model compares the local reachability density of p with those of its k nearest neighbors (LOF). A point near a dense cluster but much sparser than its neighbors gets a large LOF and is reported, while points in a sparse cluster have densities similar to their neighbors (LOF ≈ 1) and are not reported.*

## 本章知识点速查 { #summary }

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小的值为离群点 | 分布类型、阈值 | — | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$（$N(p)$ 含 $p$） | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点 |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)\gg 1$ | $k$ | 能找到一些局部离群点 | — |

**LOF 手算步骤**

1. 每个点求 $\varepsilon_k(p)$ 和 $N_k(p)$（不含 $p$，注意并列）。
2. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（要求 reach_dist 时写 $\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
3. $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\operatorname{lrd}_k(o)/\operatorname{lrd}_k(p)$。
4. LOF 明显大于 1（或最大）的点为离群点。
