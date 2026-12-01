# L05 · 离群点检测 (Outlier)

## 引入：什么是离群点 { #sec-1-outlier-intro }

### 从聚类的角度看离群点：成绩例子 { #s2 }

![L05 Slide 2](../assets/slides/L05/s002.jpg){ .slide loading=lazy }

### 离群点检测的应用 (Applications) { #s3 }

![L05 Slide 3](../assets/slides/L05/s003.jpg){ .slide loading=lazy }

## 统计模型 { #sec-1-statistical-model }

### 统计模型：离群点 = 数值上远离其他数据的观测值 { #s5 }

![L05 Slide 5](../assets/slides/L05/s005.jpg){ .slide loading=lazy }

### 假设正态分布：尾部概率很小的值是离群点 { #s6 }

![L05 Slide 6](../assets/slides/L05/s006.jpg){ .slide loading=lazy }

### 统计模型的缺点 (Disadvantage) { #s7 }

![L05 Slide 7](../assets/slides/L05/s007.jpg){ .slide loading=lazy }

## 基于距离的模型 { #sec-1-distance-based-model }

### 基于距离的模型：优点与核心思想 { #s9 }

![L05 Slide 9](../assets/slides/L05/s009.jpg){ .slide loading=lazy }

### 形式化定义：ε-邻域与离群条件 { #s10 }

![L05 Slide 10](../assets/slides/L05/s010.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - $N(p)$ **含** $p$ 自己，密度模型的 $N_k(p)$ **不**含。
    - 条件是 $\le N_o$，距离恰好等于 $\varepsilon$ 的点算在邻域内。

### 图例：谁是离群点（No = 2） { #s11 }

![L05 Slide 11](../assets/slides/L05/s011.jpg){ .slide loading=lazy }

### 反例：局部离群点 b 抓不到 { #s13 }

![L05 Slide 13](../assets/slides/L05/s013.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Weakness: ε and N_o are global parameters, so the distance-based model cannot detect local outliers such as b near the dense cluster C1. Decreasing ε to catch b wrongly reports many points in the sparse cluster C2.*

## 基于密度的模型 { #sec-1-density-based-model }

### 密度模型的优点：能找到"局部"离群点 { #s15 }

![L05 Slide 15](../assets/slides/L05/s015.jpg){ .slide loading=lazy }

### 核心思想 ①：b 的密度低、邻居密度高 → 离群 { #s16 }

![L05 Slide 16](../assets/slides/L05/s016.jpg){ .slide loading=lazy }

### 核心思想 ②：a 的密度非常低 → 离群 { #s17 }

![L05 Slide 17](../assets/slides/L05/s017.jpg){ .slide loading=lazy }

### 核心思想 ③：C1 内部点与邻居密度相近 → 不是离群点 { #s18 }

![L05 Slide 18](../assets/slides/L05/s018.jpg){ .slide loading=lazy }

### 核心思想 ④：C2 内部点与邻居密度相近 → 不是离群点 { #s19 }

![L05 Slide 19](../assets/slides/L05/s019.jpg){ .slide loading=lazy }

### 形式化定义 ①：k 近邻邻域 Nk(p) { #s20 }

![L05 Slide 20](../assets/slides/L05/s020.jpg){ .slide loading=lazy }

!!! warning "易错点"
    有并列 (tie) 时 $\lvert N_k(p)\rvert$ 可能大于 $k$，距离 $\le\varepsilon_k(p)$ 的点都要放进去。

### 形式化定义 ②：可达距离 Reach_dist { #s21 }

![L05 Slide 21](../assets/slides/L05/s021.jpg){ .slide loading=lazy }

!!! warning "易错点"
    **可达距离不对称**：$\text{reach\_dist}_k(p,o)$ 用 $\varepsilon_k(p)$，$\text{reach\_dist}_k(o,p)$ 用 $\varepsilon_k(o)$。

### 形式化定义 ③：平均可达距离与局部可达密度 lrd { #s22 }

![L05 Slide 22](../assets/slides/L05/s022.jpg){ .slide loading=lazy }

!!! tip "考点"
    "Why?"：*For every o in N_k(p), dist(p, o) ≤ ε, so Reach_dist_k(p, o) = max{dist(p, o), ε} = ε. Hence the average reachability distance of p is ε, and lrd_k(p) = 1/ε.*

### 形式化定义 ④：局部离群因子 LOF { #s23 }

![L05 Slide 23](../assets/slides/L05/s023.jpg){ .slide loading=lazy }

!!! warning "易错点"
    - 比值是 $\frac{\operatorname{lrd}(o)}{\operatorname{lrd}(p)}$（邻居 ÷ 自己），不要倒过来。
    - 分母是 $k$，不是 $\lvert N_k(p)\rvert$（有并列时也除以 $k$）。

### 回到直觉：用局部可达密度重述核心思想 { #s24 }

![L05 Slide 24](../assets/slides/L05/s024.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 模型 | 判定规则 | 参数 | 优点 | 缺点 |
|---|---|---|---|---|
| 统计模型 | 假设分布（如正态），出现概率很小的值为离群点 | 分布类型、阈值 | — | 必须假设数据服从特定分布 |
| 基于距离 | $\lvert N(p)\rvert\le N_o$（$N(p)$ 含 $p$） | $\varepsilon$、$N_o$（全局） | 不假设任何分布 | 全局参数，找不到局部离群点 |
| 基于密度 (LOF) | $\operatorname{LOF}_k(p)\gg 1$ | $k$ | 能找到一些局部离群点 | — |

**LOF 手算步骤**

1. 每个点求 $\varepsilon_k(p)$ 和 $N_k(p)$（不含 $p$，注意并列）。
2. $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$（$\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$）。
3. $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$。
4. LOF 明显大于 1（或最大）的点为离群点。
