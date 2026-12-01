# L13 · 其他数据流模型 (Other Data Stream Models)

!!! abstract "历年 Final 考到本章"
    [2019 Q7(b)](../papers/final-2019.md#q7b) · [2022 Q8(b)](../papers/final-2022.md#q8b)

## 开场与数据流上的聚类 { #sec-1-stream-clustering }

### 数据流上的聚类：直接用 BIRCH { #s3 }

![L13 Slide 3](../assets/slides/L13/s003.jpg){ .slide loading=lazy }

## 数据流上的分类：先复习静态决策树 { #sec-1-static-decision-tree }

### 静态决策树第 1 步：根节点选 Child { #s6 }

![L13 Slide 6](../assets/slides/L13/s006.jpg){ .slide loading=lazy }

### 静态决策树第 2 步：child=no 节点选 Income { #s7 }

![L13 Slide 7](../assets/slides/L13/s007.jpg){ .slide loading=lazy }

## 数据流上的决策树：只存计数器 { #sec-1-stream-storage }

### 数据流上的数据挖掘 (Data Mining over Data Streams) { #s8 }

![L13 Slide 8](../assets/slides/L13/s008.jpg){ .slide loading=lazy }

### 每个叶节点的存储：计数器 n(属性, 取值, 类别) { #s9 }

![L13 Slide 9](../assets/slides/L13/s009.jpg){ .slide loading=lazy }

### ✍️ 练习 · 2026 课堂练习 (11 Nov) · 用叶结点存储的计数器表示 Info(T_black) { #EX26-11Nov-1 }

<span class="src src-ex26">2026 课堂练习 (11 Nov)</span> <span class="ans ans-official">有官方解答</span>

!!! question "题目（原文）"
    Express Info(T_black) in terms of variables stored in this "classification" data stream model

    （背景，据 [每个叶节点的存储：计数器 n(属性, 取值, 类别)](#s9)：在数据流上做决策树分类，训练记录的属性为 Race、Income、Child，类别为 Insurance ∈ {yes, no}。每个叶结点**不存原始记录**，只存计数器 n(属性, 取值, 类别)，例如 n(Race, black, yes) = 1，n(Race, black, no) = 3，n(Race, white, yes) = 3，n(Race, white, no) = 1。每读到一条新记录，就把对应的计数器加 1。）

??? success "分步解析与答案"
    **官方答案**：

    $$
    \begin{aligned}
    \text{Info}(T_{black}) =\; & -\frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{no})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \\
    & -\frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})} \times \log \frac{n(\text{Race},\text{black},\text{yes})}{n(\text{Race},\text{black},\text{yes}) + n(\text{Race},\text{black},\text{no})}
    \end{aligned}
    $$

## 只读一部分数据：估计的信息增益可能出错 { #sec-1-estimated-gain }

### 不能“等”所有数据点 { #s10 }

![L13 Slide 10](../assets/slides/L13/s010.jpg){ .slide loading=lazy }

### 前 8 个点的估计值 vs 整个数据流的真实值（这次选对了） { #s11 }

![L13 Slide 11](../assets/slides/L13/s011.jpg){ .slide loading=lazy }

### 换另外 8 个点：估计会选错属性 { #s12 }

![L13 Slide 12](../assets/slides/L13/s012.jpg){ .slide loading=lazy }

### 思路：读“足够多”的点再分裂 { #s13 }

![L13 Slide 13](../assets/slides/L13/s013.jpg){ .slide loading=lazy }

## Hoeffding 界：多少数据才算“足够” { #sec-1-hoeffding-bound }

### Hoeffding Tree Algorithm：分裂条件 { #s14 }

![L13 Slide 14](../assets/slides/L13/s014.jpg){ .slide loading=lazy }

### ε 的公式与 R = log c { #s15 }

![L13 Slide 15](../assets/slides/L13/s015.jpg){ .slide loading=lazy }

## Hoeffding 树算法流程 { #sec-1-hoeffding-algorithm }

### 算法伪代码（箭头逐行讲解） { #s16 }
<span id="s17"></span><span id="s18"></span><span id="s19"></span><span id="s20"></span>

![L13 Slide 16](../assets/slides/L13/s016.jpg){ .slide loading=lazy }

??? abstract "查看第 17–20 页原图（红色箭头逐行指示）"
    ![L13 Slide 17](../assets/slides/L13/s017.jpg){ .slide loading=lazy }
    ![L13 Slide 18](../assets/slides/L13/s018.jpg){ .slide loading=lazy }
    ![L13 Slide 19](../assets/slides/L13/s019.jpg){ .slide loading=lazy }
    ![L13 Slide 20](../assets/slides/L13/s020.jpg){ .slide loading=lazy }

### 算法运行动画：根节点 → 分裂 → 新叶子 { #s21 }
<span id="s22"></span><span id="s23"></span><span id="s24"></span>

![L13 Slide 24](../assets/slides/L13/s024.jpg){ .slide loading=lazy }

??? abstract "查看第 21–23 页原图（逐步展示）"
    ![L13 Slide 21](../assets/slides/L13/s021.jpg){ .slide loading=lazy }
    ![L13 Slide 22](../assets/slides/L13/s022.jpg){ .slide loading=lazy }
    ![L13 Slide 23](../assets/slides/L13/s023.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 量 | 公式 |
|---|---|
| 叶子 storage | 计数器 $n(A,v,k)$，新点对应计数器 +1，$\lvert T_v\rvert=\sum_k n(A,v,k)$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log c$（两类 $R=1$），$\ln$ 为自然对数 |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon\Rightarrow P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$ |
| BIRCH CF | $\langle n,LS,SS\rangle$，新点 $O(1)$ 更新 |

**Hoeffding 树每来一个点**：走到所属叶子 → 计数器 +1、$N$ +1 → 用计数器算剩余属性的 $\overline{\text{Gain}}$，找最大 A、第二大 B → 算 $\epsilon$ → 差值 $>\epsilon$ 则按 A 分裂、新叶子建全 0 storage，否则不分裂。
