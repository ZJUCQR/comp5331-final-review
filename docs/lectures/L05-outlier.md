# L05 · 离群点检测 (Outlier)

## 引入：什么是离群点 { #sec-1-outlier-intro }

### 从聚类的角度看离群点：成绩例子 { #s2 }

![L05 Slide 2](../assets/slides/L05/s002.jpg){ .slide loading=lazy }

表格是学生的两科成绩，右图每个学生是一个点，横轴 **Computer** 成绩，纵轴 **History** 成绩。

- **Cluster 1**：Computer 高、History 低。**Cluster 2**：History 高、Computer 低。
- 左下角的点（两科都低）和右上角的点（两科都高）离两个簇都很远，不属于任何簇，就是 **Outlier**（离群点）。

**Problem: to find all outliers**，即找出数据集中所有离群点。

### 离群点检测的应用 (Applications) { #s3 }

![L05 Slide 3](../assets/slides/L05/s003.jpg){ .slide loading=lazy }

| 应用 | 课件原文 |
|---|---|
| 欺诈检测 (Fraud Detection) | Detect unusual usage of credit cards or telecommunication services |
| 医疗分析 (Medical Analysis) | Finding unusual response to various medical treatment |
| 定制化营销 (Customized Marketing) | Customers with extremely low or extremely high incomes |
| 网络 (Network) | A potential network attack |
| 软件 (Software) | A potential bug |

## 统计模型 { #sec-1-statistical-model }

### 统计模型：离群点 = 数值上远离其他数据的观测值 { #s5 }

![L05 Slide 5](../assets/slides/L05/s005.jpg){ .slide loading=lazy }

- 定义：**An outlier is an observation that is numerically distant from the rest of the data**，即数值上远离其余数据的观测值。
- 课件以一维数据为例提问：怎样判定一个点是离群点？下一页借助概率分布回答，"远"就是"出现的概率很小"。

### 假设正态分布：尾部概率很小的值是离群点 { #s6 }

![L05 Slide 6](../assets/slides/L05/s006.jpg){ .slide loading=lazy }

- **Assume the 1-dimensional data follows the normal distribution**：先假设数据服从正态分布，图中钟形曲线就是密度 $p(x)$。
- 右侧尾部 **P(x > 10000) is a small value**，左侧尾部 **P(x < 5) is a small value**，即取到这么极端的值的概率很小。
- 结论 **Outlier: all values > 10000 or all values < 5**。图中两条竖线是左右阈值，箭头指向的两侧尾部就是离群区域。5 和 10000 只是示意的阈值，关键是两侧尾部概率都很小。

### 统计模型的缺点 (Disadvantage) { #s7 }

![L05 Slide 7](../assets/slides/L05/s007.jpg){ .slide loading=lazy }

缺点：**Assume that the data follows a particular distribution**。真实数据常常不服从任何已知分布，分布假设错了，按尾部概率判出的离群点也就错了。

## 基于距离的模型 { #sec-1-distance-based-model }

### 基于距离的模型：优点与核心思想 { #s9 }

![L05 Slide 9](../assets/slides/L05/s009.jpg){ .slide loading=lazy }

- **Advantage**：**This model does not assume any distribution**，正好弥补统计模型的缺点。
- **Idea**：**A point $p$ is considered as an outlier if there are too few data points which are close to $p$**。下一页把 "close" 形式化为半径 $\varepsilon$，把 "too few" 形式化为个数阈值 $N_o$。

### 形式化定义：ε-邻域与离群条件 { #s10 }

![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

1. 给定点 $p$ 和非负实数 $\varepsilon$：**ε-邻域** (**ε-neighborhood**) $N(p)$ 是所有与 $p$ 距离在 $\varepsilon$ 以内的点 $q$ 组成的集合，**包括 $p$ 自己** (including point p itself)。
2. 给定非负整数 $N_o$ 和非负实数 $\varepsilon$：若 $\lvert N(p)\rvert\le N_o$，则 $p$ 是离群点（课件写作 N(p) <= N_o，指邻域内点的个数）。

$$
N(p)=\lbrace q\in D\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace
$$

因为 $N(p)$ 含 $p$ 自己，$\lvert N(p)\rvert\le N_o$ 等价于除自己以外的邻居不超过 $N_o-1$ 个。条件是小于**等于** $N_o$，距离恰好等于 $\varepsilon$ 的点也算在邻域内。

### 图例：谁是离群点（No = 2） { #s11 }

![L05 Slide 11](../assets/slides/L05/s011.jpg){ .slide loading=lazy }

$N_o=2$，三个圆半径都是 $\varepsilon$。判定方法：以待判点为圆心画半径 $\varepsilon$ 的圆，数圆内的点（含圆心自己），个数 $\le N_o$ 即离群。

| 圆心 | $\lvert N(p)\rvert$ | 结论 |
|---|---|---|
| $C_1$ 中的一个点 | $\ge 3>2$ | 不是离群点 |
| $C_2$ 中的一个点 | $\ge 3>2$ | 不是离群点 |
| $a$ | $1\le 2$（圆内只有自己） | **离群点** |

所有点共用同一组 $\varepsilon$ 和 $N_o$，即**全局参数** (global parameters)。

### 反例：局部离群点 b 抓不到 { #s13 }

![L05 Slide 13](../assets/slides/L05/s013.jpg){ .slide loading=lazy }

**Is the distance-based model "perfect" to find the outliers?** 不是。这张图里 $C_1$ 很密、$C_2$ 较稀疏，$b$ 紧挨着 $C_1$，仍取 $N_o=2$：

| 点 | $\lvert N(p)\rvert$ | 距离模型的结论 | 实际情况 |
|---|---|---|---|
| $a$ | 1 | $1\le 2$，离群点 | 离群 ✓ |
| $b$ | 圆内圈进好几个 $C_1$ 的点，$>2$ | **不是**离群点 | 应该离群 ✗ |

- 相对 $C_1$ 的密度，$b$ 离 $C_1$ 其实很远。但若调小 $\varepsilon$ 去抓 $b$，稀疏的 $C_2$ 里大批正常点也会被判成离群点。$\varepsilon$ 大到让 $C_2$ 正常，$b$ 又被漏掉。
- 根本原因：$\varepsilon$、$N_o$ 是对所有点都一样的**全局参数**，无法同时适应密度不同的簇。
- **全局离群点** (global outlier)：离所有数据都远，如 $a$。**局部离群点** (local outlier)：相对附近那群点的密度显得孤立，如 $b$，距离模型找不到。

## 基于密度的模型 { #sec-1-density-based-model }

### 密度模型的优点：能找到"局部"离群点 { #s15 }

![L05 Slide 15](../assets/slides/L05/s015.jpg){ .slide loading=lazy }

**Advantage: This model can find some "local" outliers**，也就是上一页距离模型抓不到的 $b$ 这类点。接下来四页先用图讲思路，再给形式化定义。

### 核心思想 ①：b 的密度低、邻居密度高 → 离群 { #s16 }

![L05 Slide 16](../assets/slides/L05/s016.jpg){ .slide loading=lazy }

比较一个点自己的密度和它邻居的密度。$b$ 的邻居是 $C_1$ 边缘的点，**Density is high**。$b$ 自己周围很空，**Density is low**。**The ratio of these densities is large → outlier**。比的是相对值，所以不需要一个全局统一的 $\varepsilon$。

### 核心思想 ②：a 的密度非常低 → 离群 { #s17 }

![L05 Slide 17](../assets/slides/L05/s017.jpg){ .slide loading=lazy }

$a$ 的邻居 **Density is high**，$a$ 自己 **Density is very low**，**The ratio of these densities is large → outlier**。全局离群点 $a$ 在密度模型下同样能被找到。

### 核心思想 ③：C1 内部点与邻居密度相近 → 不是离群点 { #s18 }

![L05 Slide 18](../assets/slides/L05/s018.jpg){ .slide loading=lazy }

$C_1$ 内相邻的两点都是 **Density is high**，**These densities are "similar" → NOT outlier**。比值约为 1，对应后面的 LOF $\approx 1$。

### 核心思想 ④：C2 内部点与邻居密度相近 → 不是离群点 { #s19 }

![L05 Slide 19](../assets/slides/L05/s019.jpg){ .slide loading=lazy }

$C_2$ 内相邻的两点 **These densities are "similar" → NOT outlier**。$C_2$ 虽然稀疏，但每个点只和自己的邻居比，比值约为 1，不会被误判。关键词是 "**similar**" 而不是 "high"：自己和邻居密度都低但相近，也不是离群点。

接下来四页把"密度"和"比值"形式化：$N_k(p)$ → 可达距离 reach_dist → 局部可达密度 lrd（密度）→ LOF（比值）。

### 形式化定义 ①：k 近邻邻域 Nk(p) { #s20 }

![L05 Slide 20](../assets/slides/L05/s020.jpg){ .slide loading=lazy }

给定整数 $k$ 和点 $p$：$N_k(p)$ 是 $p$ 的 **ε-邻域，但不包括 $p$ 自己** (excluding point p)，其中 $\varepsilon$ **是 $p$ 与它的第 k 近邻之间的距离**。第 k 近邻在除 $p$ 以外的点里数。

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

$\varepsilon_k(p)$ 越小，$p$ 周围越密。距离并列 (tie) 时，所有距离 $\le\varepsilon_k(p)$ 的点都放进 $N_k(p)$，所以它可能多于 $k$ 个点。

**课件例子**：离 $a$ 由近到远依次是 $b$、$c$、$e$、$d$。

- $N_1(a)=\lbrace b\rbrace$：第 1 近邻是 $b$，$\varepsilon_1(a)=\operatorname{dist}(a,b)$。
- $N_2(a)=\lbrace b,c\rbrace$：第 2 近邻是 $c$，$\varepsilon_2(a)=\operatorname{dist}(a,c)$，圆内（含圆周）有 $b$、$c$。

### 形式化定义 ②：可达距离 Reach_dist { #s21 }

![L05 Slide 21](../assets/slides/L05/s021.jpg){ .slide loading=lazy }

**Reachability Distance of $p$ with respect to $o$**：给定两点 $p$、$o$ 和整数 $k$，

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace
$$

其中 $\varepsilon_k(p)$ 是 **$p$ 与 $p$ 的第 k 近邻之间的距离**。以 $p$ 为圆心、半径 $\varepsilon_k(p)$ 画圆：$o$ 在圆内或圆周上时取 $\varepsilon_k(p)$，在圆外时取真实距离。右上角小图就是 $o$ 落在 $p$ 的圆内的情形。

**课件例子（$k=2$）**：$\varepsilon_2(a)=\operatorname{dist}(a,c)$，图中圆以 $a$ 为圆心、过 $c$。$b$ 在圆内，$c$ 在圆周上，$d$、$e$ 在圆外。

| 问题 | 关系 | 答案 |
|---|---|---|
| $\text{reach\_dist}_2(a,b)$ | $\operatorname{dist}(a,b)<\operatorname{dist}(a,c)$（圆内） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,c)$ | $\operatorname{dist}(a,c)=\varepsilon_2(a)$（圆周上） | $\operatorname{dist}(a,c)$ |
| $\text{reach\_dist}_2(a,d)$ | $\operatorname{dist}(a,d)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,d)$ |
| $\text{reach\_dist}_2(a,e)$ | $\operatorname{dist}(a,e)>\operatorname{dist}(a,c)$（圆外） | $\operatorname{dist}(a,e)$ |

可达距离不对称：$\text{reach\_dist}_k(p,o)$ 用的是 $\varepsilon_k(p)$，而 $\text{reach\_dist}_k(o,p)$ 用的是 $\varepsilon_k(o)$。

### 形式化定义 ③：平均可达距离与局部可达密度 lrd { #s22 }

![L05 Slide 22](../assets/slides/L05/s022.jpg){ .slide loading=lazy }

1. **The average reachability distance of $p$ among all k nearest neighbors is equal to $\varepsilon$**：$p$ 到它 $k$ 个近邻的可达距离的平均值等于 $\varepsilon$（$\varepsilon=\varepsilon_k(p)$）。
2. **The local reachability density of $p$**（局部可达密度）：$\operatorname{lrd}_k(p)=1/\varepsilon$。
3. 图（$k=2$）：左图 $a$ 的圆大，$\varepsilon$ 大，lrd **小**（稀疏）。右图 $a$、$b$、$c$ 挤在一起，$\varepsilon$ 小，lrd **大**（稠密）。

**"Why?"**：对任意 $o\in N_k(p)$ 都有 $\operatorname{dist}(p,o)\le\varepsilon_k(p)$，所以

$$
\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\ \varepsilon_k(p)\rbrace=\varepsilon_k(p)
$$

每个邻居的可达距离都等于 $\varepsilon_k(p)$，平均值自然也是 $\varepsilon_k(p)$，于是 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$。

### 形式化定义 ④：局部离群因子 LOF { #s23 }

![L05 Slide 23](../assets/slides/L05/s023.jpg){ .slide loading=lazy }

**局部离群因子** (**local outlier factor, LOF**)：

$$
\operatorname{LOF}_k(p)=\frac{\sum_{o\in N_k(p)}\dfrac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}}{k}
$$

即对 $p$ 的每个近邻 $o$ 算"邻居密度 ÷ 自己密度"，再取平均。比值是邻居在分子、自己在分母，分母是 $k$。代入 $\operatorname{lrd}_k=1/\varepsilon_k$：

$$
\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{1/\varepsilon_k(o)}{1/\varepsilon_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}
$$

| LOF 的值 | 含义 | 结论 |
|---|---|---|
| $\approx 1$ | 自己和邻居的密度差不多 | 不是离群点 |
| $\gg 1$ | 邻居比自己密得多 | 离群点 |
| $<1$ | 自己比邻居还密 | 不是离群点 |

课件没有给具体阈值，只说 "ratio is large → outlier"。

### 回到直觉：用局部可达密度重述核心思想 { #s24 }

![L05 Slide 24](../assets/slides/L05/s024.jpg){ .slide loading=lazy }

把核心思想 ① 里的 "density" 换成刚定义的 lrd：$b$ 的邻居 **Local reachability density is high**，$b$ 自己 **Local reachability density is low**，**The ratio of these densities is large → outlier**。这个比值的平均正是 $\operatorname{LOF}_k(b)$，所以 $\operatorname{LOF}_k(b)\gg 1$，$b$ 被判为离群点。

## 本章知识点速查 { #summary }

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小的值为离群点 | 分布类型、阈值 | — | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$（$N(p)$ 含 $p$） | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点 |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)\gg 1$ | $k$ | 能找到一些局部离群点 | — |

**LOF 手算步骤**

1. 每个点求 $\varepsilon_k(p)$ 和 $N_k(p)$（不含 $p$）。
2. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（$\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
3. $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$。
4. LOF 明显大于 1（或最大）的点为离群点。
