---
hide:
  - navigation
---

# COMP 5331 期末复习

<div class="exam-card" markdown>

**📅 期末**：2026 年 12 月 12 日（周六）**4:30pm – 7:00pm**，4:15pm 前到场  
**📍 地点**：LT A（Lift 19，Academic Building），线下考试  
**🧮 计算器**：可带 HKEAA 认可清单（CAL2026）内的型号  
**📝 查卷（可选）**：12 月 15 日（周二）11:30am – 12:30pm，Room 1409（Lift 25/26）

</div>

**范围**：Lecture Notes 1–19、所有 In-class Exercises、所有 HWs。

## 考前速查 { #cheatsheet }

### 关联规则 Association

**支持度与置信度**

| 概念 | 公式 |
|---|---|
| 支持度 (support) | $\text{sup}(X)=\left\lvert\{t\in D\mid X\subseteq t\}\right\rvert$；规则 $\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$ |
| 置信度 (confidence) | $\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$，估计 $P(Y\mid X)$ |
| 有趣规则 (interesting rule) | support ≥ minsup **且** confidence ≥ minconf |
| 反单调性 | $T\subseteq S\Rightarrow\text{sup}(T)\ge\text{sup}(S)$ |
| Property 1 / 2 | S large ⇒ 任一真子集 large；S NOT large ⇒ 任一真超集 NOT large（逆否） |
| 个数 | $m$ 项非空项集 $2^m-1$（k-项集 $\binom{m}{k}$ 个）；一个 k-项集生成规则 $2^k-2$ 条 |
| FP-tree 项支持度 | x 的 node-link 上所有结点计数之和 |
| FP-tree 规模 | $\#\text{nodes}\le\sum_t\lvert t'\rvert$，$\text{height}\le\max_t\lvert t'\rvert$ |

**Apriori**

1. 扫库一次得 $L_1$。
2. 对 $k=2,3,\ldots$ 循环，直到 $L_{k-1}$ 或 $C_k$ 为空：
    1. Join：$L_{k-1}$ 自连接，前 k−2 项相同且 $p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$ → $C_k$；
    2. Prune：删去有 (k−1)-子集不在 $L_{k-1}$ 的候选（Property 2，不扫库）；
    3. Count：扫库一次计支持度，去掉低于阈值者 → $L_k$。
3. 对每个大项集 $I$ 的非空真子集 $X$，输出 $\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 的 $X\Rightarrow I\setminus X$（不扫库）。

**NP-hardness 证明**

1. 从已知 NP-complete 的 Balanced Complete Bipartite Subgraph 多项式时间归约**到** Finding Large J-itemsets（Is there an f-frequent itemset of size J?）。
2. 构造：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → 交易 u 买项 v；$f\leftarrow K$，$J\leftarrow K$。
3. 存在 $K_{K,K}$ ⇔ 存在支持度 ≥ K 的 K-项集 ⇒ NP-hard（属于 NP，故 NP-complete）。

**FP-tree / FP-growth**

1. 第 1 次扫描：数频率，删频率 < 阈值的项，按频率降序（并列按字母序）排每条事务。
2. 第 2 次扫描：从空 root 逐条插入，共享前缀则计数 +1，否则新建 x:1；头表 + node-link 串同名结点。
3. 从头表最下往上对每个 x：沿 node-link 取前缀路径（计数改为该 x 结点计数），删条件频率 < 阈值的项、按条件频率降序重排，去掉 x 插入 → 条件 FP-tree。
4. 先输出 {x}；单路径 → 全部非空组合 ∪ {x}（支持度取最小计数）；有分叉 → 以 {x} 为后缀递归；为空 → 停。

**易错**

- 阈值 "≥" 含等号；百分比阈值先乘交易总数换算成计数。
- $\text{sup}(X\cup Y)$ 是同时包含 X 和 Y，不是"或"；置信度分母是前件，置信度不对称、支持度对称。
- 高置信度但支持度不够**不是** interesting rule；"子集全 large"只说明是候选，仍须计数。
- Join 只拼前 k−2 项相同的对；k = 2 时 Prune 不删任何东西。
- 先删不频繁项再排序插入；共享前缀沿途**每个**结点 +1；不同分支同名项是不同结点。
- 前缀路径计数 = 该 x 结点计数，不能照抄祖先计数；条件树为空时 {x} 仍要输出。

### 聚类 Clustering

| 概念 | 公式 |
|---|---|
| k-means | x 归入 $\lVert\mathbf{x}-\mathbf{m}_i\rVert$ 最小的簇 i；$\mathbf{m}_i=\frac{1}{\lvert C_i\rvert}\sum_{\mathbf{x}\in C_i}\mathbf{x}$ |
| Sequential k-means | $n_i\leftarrow n_i+1$，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ |
| Forgetful sequential k-means | $\mathbf{m}_i\leftarrow\mathbf{m}_i+a(\mathbf{x}-\mathbf{m}_i)=(1-a)\mathbf{m}_i+a\mathbf{x}$，$0<a<1$；$\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single / Complete / Group average | $\min_{i\in A,j\in B}d_{ij}$ / $\max_{i\in A,j\in B}d_{ij}$ / $\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid / Median | 距离 $\lVert\mathbf{a}-\mathbf{b}\rVert$；新中心 $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ / $\frac{\mathbf{a}+\mathbf{b}}{2}$ |
| Monothetic χ² | $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |
| 一维高斯 | $p(x\mid\langle\mu,\sigma\rangle)=\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}$ |
| EM E 步 / M 步 | $p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$；$\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| ε-邻域 (DBSCAN / 距离模型) | $N(p)=\lbrace q\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace$（含 p）；核心点 $\lvert N(p)\rvert\ge\text{MinPts}$；离群 $\lvert N(p)\rvert\le N_o$ |
| CF (BIRCH) | $\langle n,\ LS=\sum x_i,\ SS=\sum x_i^2\rangle$；更新 $\langle n+1,\ LS+x,\ SS+x^2\rangle$，O(1) |
| 半径 R / 直径 D | $R=\sqrt{\frac{\sum(x_i-\mu)^2}{n}}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}$；$D=\sqrt{\frac{\sum_i\sum_j(x_i-x_j)^2}{n(n-1)}}=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$；$D^2=\frac{2n}{n-1}R^2$ |
| k 近邻邻域 | $N_k(p)=\lbrace q\neq p\mid \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace$（不含 p） |
| 可达距离 / lrd | $\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$；$\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ |
| LOF | $\operatorname{LOF}_k(p)=\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}=\frac{\varepsilon_k(p)}{k}\sum_{o\in N_k(p)}\frac{1}{\varepsilon_k(o)}$；≈1 正常，≫1 离群 |
| 熵 / 子空间熵 | $H(X)=-\sum_{x\in A}p(x)\log_2 p(x)$；$H(X_1,\dots,X_k)=-\sum_{x\in A}d(x)\log_2 d(x)$，$d(x)$ = 格子中点的比例；good：$\le\omega$ |
| 条件熵 | $H(Y\mid X)=\sum_{x\in A}p(x)\,H(Y\mid X=x)=-\sum_{x\in A}\sum_{y\in B}p(x,y)\log_2 p(y\mid x)$ |

**k-means**：猜初值（常随机选 k 个样本）→ 点分给最近均值 → 簇内平均替换 $\mathbf{m}_i$ → 重复至均值不变；缺点：坏初值可能空簇、次优划分 (suboptimal partition)，k 需预先知道

**Agglomerative**：每点一簇 → 合并距离矩阵最小的两簇 → 按 linkage 更新新簇那一行 → 至只剩一簇；合并距离 = 树状图 (dendrogram) 高度

**Polythetic divisive**：选 $D(i,*)$ 最大者作 A 首个成员 → 每轮对 B 中各对象算 $\Delta_i=D(i,B)-D(i,A)$，只移 Δ 最大且 > 0 者入 A，全部重算 → 全部 Δ ≤ 0 停止 → 两子组递归

**Monothetic divisive**：每对属性算 2×2 列联表与 χ² → 每属性把其参与的 χ² 相加 → 选总和最大者 → 按取 1 / 取 0 分两组 → 递归

**EM**：初始化 $\mu_i,\sigma_i$ → E 步（各簇密度按比例归一化）→ M 步（概率加权平均更新 $\mu_i$）→ 重复至收敛

**DBSCAN**：每点范围查询得 $N(p)$ → $\lvert N(p)\rvert\ge$ MinPts 为核心点 → 互在 ε 内的核心点合并同簇（传递）→ 非核心但 $N(p)$ 含核心点为边界点，任意归入其一 → 其余为噪声

**BIRCH**：L 空则新建簇；否则插入最近簇 C，O(1) 更新 CF、求 D；$D>T$ 则把 C 拆成 $C_1,C_2$

**离群点 (Outlier)**：统计模型假设分布，概率很小（尾部）的值为离群点；距离模型不假设分布，但全局参数找不到局部离群点；LOF 能找到部分局部离群点

1. 每点到其他点距离排序，第 k 个为 $\varepsilon_k(p)$，写 $N_k(p)$（注意并列）
2. 算 $\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$；邻居 lrd ÷ 自己 lrd 求和再除以 k；LOF 明显 > 1 为离群

**稠密单元 (Dense unit)**：density = 单元内点数 / 总点数 $\ge T$

1. Apriori：各维数点得 $L_1$ → join（不同维度的单元才能连）+ prune（有 $(k-1)$ 维投影不稠密则删）→ counting → 至 $L_k$ 为空
2. 每个子空间把相邻稠密单元连成簇 = maximal set of connected dense units

**熵方法 (Entropy)**：每维切等长区间 → $H\le\omega$ 进 $L_1$ → join + prune 得 $C_k$ → 数格子点算联合熵，$H\le\omega$ 进 $L_k$ → 至 $L_k$ 为空 → 选出的子空间里再跑 k-means 等

**引理证明**：k 维 good ⇒ 每个 $(k-1)$ 维投影 good

1. 链式法则：$H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$
2. 条件熵 $\ge 0$ ⇒ $H(X_1,\dots,X_{k-1})\le H(X_1,\dots,X_k)\le\omega$

**KL 变换**：中心化 → $\Sigma=\frac{1}{N}YY^{T}$ → 解 $\det(\Sigma-\lambda I)=0$，特征向量单位化 → 按特征值降序作 $\Phi$ 的列 → $Y=\Phi^{T}X$（原始 X）→ 只保留最小 K 个特征值的分量

**易错**

- Complete linkage 用 max 算距离，但每步仍合并距离**最小**的两簇；group average 更新按簇大小加权，不能简单平均两旧距离
- Monothetic：a = 都为 1，d = 都为 0，分子乘 N；按属性 χ² **之和**选属性
- $N(p)$ 含 p 自己、取 $\le$，离群条件 $\le N_o$；$N_k(p)$ 不含 p，并列时可 > k，LOF 分母仍为 k
- 边界点不能把两簇连起来，噪声不属于任何簇；EM E 步分母对簇求和、M 步分母对点求和
- $SS=\sum x_i^2\neq LS^2$；D 分母 $n(n-1)$ 对应有序点对；多维逐维算 LS、SS，R²、D² 各维相加
- 引理只有高维 good ⇒ 低维 good，反之不成立；$\log$ 以 2 为底，$0\log 0=0$；KL 协方差除以 N（非 N−1）

### 分类 Classification

| 概念 | 公式 |
|---|---|
| 熵 (entropy) | $I(P)=-\sum_i p_i\log_2 p_i$，约定 $0\log 0=0$ |
| 分裂后期望熵 | $\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$ |
| ID3 信息增益 | $\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ |
| C4.5 SplitInfo | $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$ |
| C4.5 增益率（惩罚多值属性） | $\text{Gain}(A,T)=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$ |
| CART Gini | $I(P)=1-\sum_j p_j^2$；Gain = 父节点 Gini − 子节点加权 Gini |
| 带条件的贝叶斯 | $P(A\mid B,C)=\frac{P(B\mid A,C)P(A\mid C)}{P(B\mid C)}$ |
| 全概率公式 | $P(A)=\sum_i P(A\mid B_i)P(B_i)$ |
| 条件独立 | $P(X\mid Y,Z)=P(X\mid Z)\Rightarrow P(X,Y\mid Z)=P(X\mid Z)P(Y\mid Z)$ |
| 朴素贝叶斯 | $P(x_1,\dots,x_m\mid C)=\prod_i P(x_i\mid C)$；选 $\arg\max_C P(C)\prod_i P(x_i\mid C)$ |
| 欧氏距离 | $d(p,q)=\sqrt{\sum_i(p_i-q_i)^2}$ |
| SVM 分隔线 | $w_1x_1+w_2x_2+b=0$；$>0$ 判 $+1$，$<0$ 判 $-1$ |
| SVM 统一约束 | $y(w_1x_1+w_2x_2+b)\ge 1$，每条记录一个 |
| SVM 间隔 (margin) | $\frac{2}{\sqrt{w_1^2+w_2^2}}=\frac{2}{\lVert\mathbf{w}\rVert}$（与 $b$ 无关） |
| 神经元加权和 | $\text{net}=\sum_i w_ix_i+b$ |
| 阈值 / ReLU | $y=1$（若 $\text{net}\ge0$），否则 $0$；ReLU $\max(0,\text{net})$ |
| Sigmoid | $y=\frac{1}{1+e^{-\text{net}}}$，值域 $(0,1)$ |
| tanh | $y=\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$，值域 $(-1,1)$ |
| 权重 / 偏置更新 | $w_i\leftarrow w_i+\alpha(d-y)x_i$；$b\leftarrow b+\alpha(d-y)$ |
| Basic RNN | $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$，$y_t=s_t$ |
| LSTM forget / input gate | $f_t=\sigma(W_f\cdot[x_t,y_{t-1}]+b_f)$；$i_t=\sigma(W_i\cdot[x_t,y_{t-1}]+b_i)$ |
| LSTM input activation / internal state | $a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$；$s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$ |
| LSTM output / final output | $o_t=\sigma(W_o\cdot[x_t,y_{t-1}]+b_o)$；$y_t=o_t\cdot\tanh(s_t)$ |
| GRU reset / update gate | $r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)$；$u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)$ |
| GRU input activation | $a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$ |
| GRU final output | $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$ |

**决策树 (ID3 / C4.5 / CART)**

1. 满足终止条件（纯、无属性、无记录、题给阈值）→ 叶子，标多数类
2. 否则对每个候选属性算 Gain，选最大者分裂
3. 对每个子节点递归；Info(T) 和权重分母都用**当前节点**的记录

**朴素贝叶斯 (Naïve Bayes)**：假设给定类时属性条件独立；先验 $P(C)$ → $P(x_i\mid C)$（分母 = 类内记录数）→ 相乘 → 取最大；$P(X)$ 可约掉但要说明理由

**贝叶斯信念网络 (BBN)**：给定父节点，与**非后代**条件独立（对后代不独立）；推断：带条件贝叶斯 → 条件独立化简 → 分母用全概率（CPT 行对应已知条件）→ $1-$ 得另一类 → 比较

**k-NN**：算到所有训练点的距离 → 取最近 $k$ 个 → 多数投票（1-NN 用最近邻标签）；写出邻居编号；两类问题 $k$ 取奇数

**SVM 二次规划 (QP)**：支持向量满足 $y(w_1x_1+w_2x_2+b)=1$；非线性 SVM：非线性映射到高维 → 线性 SVM

1. 标签映射：Yes → $1$，No → $-1$
2. 目标：minimize $w_1^2+w_2^2$（n 维为 $\sum_{i=1}^{n}w_i^2$），二次目标 + 线性约束
3. 每条记录一个约束：$+1$ 写 $x_1w_1+x_2w_2+b\ge 1$；$-1$ 写 $-x_1w_1-x_2w_2-b\ge 1$
4. 注明 $w_1,w_2,b$ are real numbers；约束数 = 记录数，变量数 = 属性数 + 1
5. 求解：最近异类点对的约束取等号解 $w_1,w_2,b$，再代回检查**所有**约束

**单个神经元 (single neuron)**：只能解线性可分问题（不能解 XOR）；1 epoch = 所有数据点各处理一次

1. 标签映射：Sigmoid / 阈值 Yes→1, No→0；tanh Yes→1, No→−1
2. Step 1 (Input Forward Propagation)：用**更新前**的 $w,b$ 算 net 和 $y=f(\text{net})$，保留 4 位小数
3. Step 2 (Error Backward Propagation)：先算 $\alpha(d-y)$，更新 $w_1,w_2,b$，再处理下一实例
4. MLP：前向 隐藏层 → 输出层；反向 输出层 → 隐藏层

**RNN / LSTM / GRU 前向传播**：Basic RNN 1 个激活函数；LSTM 6 个组件；GRU 4 个组件、无内部状态 $s_t$；Step 2 交给现成优化工具

1. 初值：Basic RNN $s_0$；LSTM $y_0,s_0$；GRU $y_0$（未给通常为 0）
2. 输入向量 $[x_{t,1},x_{t,2},\text{上一时刻的量}]$：Basic RNN 用 $s_{t-1}$，LSTM/GRU 用 $y_{t-1}$
3. 逐门“点积 + 偏置”再套 σ / tanh：LSTM $f\to i\to a\to s\to o\to y$；GRU $r\to(r\cdot y_{t-1})\to a\to u\to y$
4. 误差 $\text{Error}=y_t-y$（预测 − 真实）；把 $s_t$ / $y_t$ 带到下一时刻

**易错**

- 熵用 $\log_2$；SplitInfo 用**属性值**比例，不是类比例；CART 在 50/50 时 Gini 为 0.5，不是 1
- 朴素贝叶斯：一个条件概率为 0 → 整个乘积为 0
- SVM：负类约束整体乘 $-1$，**$b$ 也变号**；间隔是 $\frac{2}{\lVert\mathbf{w}\rVert}$ 不是 $\frac{1}{\lVert\mathbf{w}\rVert}$；标签 $+1/-1$ 不是 $1/0$
- 神经元：用 $d-y$ 不是 $y-d$；$b$ 更新不乘 $x$；**不乘**导数因子 $y(1-y)$；阈值函数 $\text{net}=0$ 时输出 1
- LSTM/GRU 门用 $y_{t-1}$ 不是 $s_{t-1}$；GRU 只有 $a_t$ 用 $r_t\cdot y_{t-1}$；门用 σ，$a_t$ 用 tanh
- LSTM 输出别漏 $\tanh(s_t)$；GRU 输出外无 tanh；$W\cdot[\ldots]$ 是点积，$s_t,y_t$ 中 “·” 是逐元素乘

### 数据仓库 Data Warehouse

**视图格与代价 (View Lattice & Cost)**

- 视图 = $2^d$ 个 group-by 组合；u 可由 v 算出 ⇔ attrs(u) ⊆ attrs(v)；top view 必须物化；选择性物化：选 k 个视图 V 使 Gain(V ∪ {top view}, {top view}) 最大

| 概念 | 公式 |
|---|---|
| 代价 | $\operatorname{cost}(u,S)=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}$ |
| Gain | $\text{Gain}(S',S)=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)$ |
| benefit | $B(v,S)=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)$ |
| Gain 分解 | $\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)\quad(S_0\subseteq S_1\subseteq S_2)$ |
| AVG 上卷 | $\text{AVG}(p)=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}$ |

**贪心算法 (Greedy)**

1. S ← {top view}；所有视图当前代价 = top view 大小
2. 重复 k 次：对每个 v ∉ S 算 B(v,S)（v 的后代含 v、不含 none）；选 B 最大的 v 加入 S（平局任取，注明）；v 的后代当前代价 = min(原代价, $\lvert v\rvert$)
3. 输出 S；总 Gain = 各轮所选 benefit 之和；保证 ≥ 0.63（≈ 1 − 1/e）× 最优 Gain

**NP-hardness 归约 (XC → SMD)**

- root size 200；每个三元组 $a\in C$：$N_a$ size 100，连 root 与它的 3 个元素节点；每个元素 $x\in X$：$N_x$ size 50，连 bottom；bottom size 1；参数 $k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100=400$）

**易错**

- 不计 none；代价取**已物化**祖先中**最小**者，未物化视图不能用
- 每轮**更新当前代价**再重算 benefit；当前代价不同时分段相加
- AVG 不能直接平均，用 COUNT 加权；被聚合掉的维度只能回原表
- 归约方向：已知难题 XC → 新问题 SMD；0.63 是**下界**（保证）

### 数据流 Data Stream

**ε-deficient synopsis 与公式**

| 概念 | 公式 |
|---|---|
| ε-deficient | 频繁 ⇔ 真实频率 $\ge sN$；(1) 无漏报；(2) $\lvert\hat f-f_0\rvert\le\varepsilon N$；(3) $f_0<(s-\varepsilon)N$ 判为不频繁；灰色地带 $[(s-\varepsilon)N,sN)$ 允许误报 |
| Sticky Sampling | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$；$1\sim 2t$：$r=1$，$2t+1\sim 4t$：$r=2$，$4t+1\sim 8t$：$r=4$，…；内存平均 $\le\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$（与 $N$ 无关）；ε-deficient 概率 $\ge 1-\delta$；输出 $f+\varepsilon N\ge sN$ |
| Lossy Counting | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$；内存 $\le\lceil\frac{1}{\varepsilon}\log(\varepsilon N)\rceil$（ln）；ε-deficient 100%；输出 $f+\varepsilon N\ge sN$ |
| Space-Saving | $E\le\frac{1}{M}$；$E\le\varepsilon$ 时 ε-deficient；输出 $f+\Delta\ge sN$ |
| 按批滑动窗口 | $g(e)=\sum_{i=1}^{4}h(e,X_i)\ge sN$，$N=4B$；Space-Saving 摘要下误差仍 $\le\frac{1}{M}$；不在摘要中的项取该摘要的 $p_e$ |
| Hoeffding 界 | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log_2 c$（$c$ 为目标属性类别数） |
| 分裂条件 | $\overline{\text{Gain}}(A,T)-\overline{\text{Gain}}(B,T)>\epsilon$ ⇒ $P(\text{Gain}(A,T)-\text{Gain}(B,T)>0)\ge1-\delta$；所需点数 $N>\frac{R^2\ln(1/\delta)}{2g^2}$（$g$ 为领先幅度） |

**Sticky Sampling / Lossy Counting / Space-Saving 步骤**

1. Sticky：在 S 中则 $f$+1（每次都计），否则以概率 $1/r$ 加入 $(e,1)$
2. Sticky：$r$ 刚变时，每个条目抛 P(head)=$1/r$ 硬币至正面；每次反面 $f$−1，$f=0$ 即删并停
3. Lossy：在 D 中则 $f$+1，否则加入 $(e,1,b_{\text{current}}-1)$；$N\equiv 0\bmod w$ 时删所有 $f+\Delta\le b_{\text{current}}$
4. Space-Saving：在 D 中则 $f$+1；否则先（若 D 满）$p_e\leftarrow\min\{f+\Delta\}$ 并删所有 $f+\Delta\le p_e$，再加入 $(e,1,p_e)$（$p_e$ 取当前值，初值 0）

**Hoeffding 树 (Hoeffding Tree)**

1. 根节点建 storage（全 0 计数器 $n(A,v,k)$）；新点走到所属叶子，对应计数器各 +1
2. 只用计数器算各剩余属性 $\overline{\text{Gain}}$，取最大 A、第二大 B；用当前 $N,\delta,R$ 算 $\epsilon$
3. 满足分裂条件则按 A 分裂，新叶子 storage 全 0；否则不分裂，等更多数据

**易错**

- $t$、内存、$\epsilon$ 用自然对数 ln，信息增益用 $\log_2$；$t$、$w$、内存算完再上取整；输出时 $N$ = 到目前为止读到的个数
- Lossy：$\Delta$ 按含新数据的 $N$ 算；删除只在桶边界，"$\le$" 含等号；被删项再来按新项
- Space-Saving：一次删**所有** $f+\Delta\le p_e$；输出用 $f+\Delta$，不是 $f+\varepsilon N$
- Hoeffding：先更新计数器和 $N$ 再算；严格大于才分裂；$c>2$ 时 $R\neq1$

### Web 数据库

| 概念 | 公式 |
|---|---|
| HITS | $a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$；邻接矩阵 $M_{ij}=1$ 当且仅当 $i\to j$；$h=MM^Th$，$a=M^TMa$ |
| PageRank | 随机矩阵 (stochastic matrix) $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$；$r=Mr$，初值 $(1,\dots,1)^T$ 迭代至收敛，按 $r$ 降序排；taxation：$r=0.8Mr+c$，$c=(0.2,\dots,0.2)^T$ |
| Spider trap | 一组网页无指向组外的出链，最终吸走全部重要性；用 taxation 解决 |

**HITS**

1. root set = 含查询词的网页；base set = root set ∪ 一跳 link pages（指向或被指向）
2. $h=a=(1,\dots,1)$；迭代 $h\leftarrow MM^Th$，$a\leftarrow M^TMa$，每轮缩放到分量和 = 网页数
3. 收敛后按 hub、authority 或 hub + authority 排序

**易错**

- 邻接矩阵行 = from，随机矩阵列 = from，不是同一个 $M$
- $r=Mr$ 须联立“总和 = 网页数”才唯一；$r=0.8Mr+c$ 本身唯一；总和守恒证明靠每列和为 1，按列归并
- HITS 缺点：hub、authority 两个概念，不知哪个对排名更重要

### 图数据库 Graph

| 概念 | 公式 |
|---|---|
| Hitting / Commute time | $H(a,e)=\sum_{P}\Pr(P)\cdot\text{len}(P)$（随机路径，不走回头路）；$\text{CT}(a,e)=H(a,e)+H(e,a)$ |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 |
| Vertex / graph embedding distance | $\lVert\mathbf{x}_a-\mathbf{x}_e\rVert=\sqrt{\sum_i(x_{a,i}-x_{e,i})^2}$；图嵌入由节点嵌入读出 |
| MCS / GED | 最大公共（带标签同构）子图 / $G_1$ 变 $G_2$ 最少编辑操作数（增删节点/边、改标签） |
| Readout | $z_G=R(\{x_i^{(l)}\mid i\text{ is a node}\})$，$R$ = max / min / avg（逐维）或神经网络 |
| MPNN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}]$；$U$ 为神经网络 |
| GCN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GAN (Graph Attention Network) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$；$\alpha_{ja}^{(l)}=\operatorname{softmax}(\operatorname{LeakyReLU}((u^{(l)})^{T}[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}]))$；$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GraphSAGE | $\text{agg}_a^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}x_j^{(l-1)}$（采样邻居）；$x_a^{(l)}=\sigma(W\cdot\text{agg}_a^{(l)})$ |
| RecGNN (GGNN) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}Wx_j^{(l-1)}$；$x_a^{(l)}=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$；各层共用 $A$、$U$ |

**GNN 手算一层**

1. 列 $N(a)$（有向图取入邻居）；GAN、GraphSAGE 含 $a$ 自己
2. 先算各 $Wx_j$；系数：GCN 度归一化，GAN 拼接 → 与 $u$ 点积 → LeakyReLU → softmax，GraphSAGE $1/(\lvert S(a)\rvert+1)$
3. 加权求和得 $\text{agg}_a^{(l)}$，按模型更新（$\sigma$ 逐分量）

**易错**

- 路径长度 = 边数，期望按概率加权；hitting time 有方向，有向图 commute time 不能直接 ×2
- 越小越像：各类 distance、hitting/commute time；越大越像：PPR、MCS
- GCN 不含自己；RecGNN 无归一化；GraphSAGE 只用采样邻居；同层都用上一层嵌入
- LeakyReLU：$\text{net}<0$ 时 $y=m\cdot\text{net}$，$m$ 为小正数；softmax 分母含 $j=a$

### 向量数据库 Vector DB

| 概念 | 公式 |
|---|---|
| 压缩率 | 原始 bits / 量化后 bits（float32 每维 32 bits，码本不计） |
| SQ | 每维 $b$ bits（$2^b$ 个取值），压缩率 $32/b$；code = 最近格点的整数坐标 |
| PQ | $M$ 段各自 k-means 得 $k$ 个质心，code = 最近质心 ID；$M\log_2k$ bits，压缩率 $\dfrac{32D}{M\log_2k}$ |
| PQ 估计距离 (ADC) | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$；相对误差 $\dfrac{\lvert\hat{d}-d\rvert}{d}$ |
| RaBitQ | 归一化到单位球；码本 = 随机旋转超立方体顶点 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，取符号，1 bit/维；误差 $O(1/\sqrt{D})$ |

**PQ 计算题**

1. 每段各自 k-means：分配到最近质心 → 均值更新 → 至分组不变；按题目约定编号，code = 各段簇号
2. 估计距离：$q$ 用原始坐标，$o$ 每段换成所属质心；各段平方距离相加，最后开一次根号

**易错**

- bytes 要换成 bits；$\log$ 以 2 为底；不同段相同簇号不是同一质心；相对误差分母 = 真实距离
- SQ 宜低压缩率；PQ 宜高压缩率，利用数据分布但无理论保证；RaBitQ 全压缩率最优且有误差界

### 高级专题

| 概念 | 公式 |
|---|---|
| 极大 / 闭频繁项集 | 频繁且所有真超集都不频繁 / 频繁且所有真超集 support 严格小于自己；$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$ |
| 集成错误率（独立分类器，多数投票） | $\sum_{k>m/2}\binom{m}{k}e^k(1-e)^{m-k}$ |
| 支配（越小越好；越大越好则坐标取负） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$；子空间 skyline：投影后不被支配 |

**Skyline 算法**

1. 排序扫描：按各维之和升序，不被 $S$ 支配即加入，进 $S$ 不再移出
2. BBS（R-tree）：按 mindist 最小堆；被 $S$ 支配的项丢弃（MBR 看左下角，整棵子树剪掉）；数据点直接入 $S$

**易错**

- 只给极大频繁项集，丢失的是各子集 support
- 相同点互不支配，都保留；支配须至少一维严格更好；全空间与子空间 skyline 互不包含，但交集非空
- 去掉姓名 ≠ 匿名：quasi-identifier 需泛化
