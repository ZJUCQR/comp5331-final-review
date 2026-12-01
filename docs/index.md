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

**范围**：所有 Lecture Notes、所有 In-class Exercises、所有 HWs。

## 考前速查 { #cheatsheet }

### 关联规则 Association

| 概念 | 公式 |
|---|---|
| sup / conf | $\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$（计数），$\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$ |
| interesting rule | sup ≥ minsup **且** conf ≥ minconf |
| Property 1 / 2 | $T\subseteq S\Rightarrow\text{sup}(T)\ge\text{sup}(S)$：large 的真子集 large，非 large 的真超集非 large |
| 个数 | 非空项集 $2^m-1$，k-项集生成规则 $2^k-2$ 条 |
| FP-tree | 项支持度 = node-link 计数和，$\#\text{nodes}\le\sum_t\lvert t'\rvert$，$\text{height}\le\max_t\lvert t'\rvert$ |

**Apriori**：$L_1$ → Join（前 k−2 项相同，$p.\text{item}_{k-1}\lt q.\text{item}_{k-1}$）→ Prune（有 (k−1)-子集 ∉ $L_{k-1}$ 则删，不扫库）→ Count（扫库）得 $L_k$ → 至为空。规则：$\text{sup}(I)/\text{sup}(X)\ge\text{minconf}$ 则输出 $X\Rightarrow I\setminus X$（不扫库）

**NP-hardness**：Balanced Complete Bipartite Subgraph 归约**到** Finding Large J-itemsets：一侧顶点 → 交易，另一侧 → 项，边 (u, v) → u 买 v，$f\leftarrow K$，$J\leftarrow K$，$K_{K,K}$ ⇔ 支持度 ≥ K 的 K-项集 ⇒ NP-hard

**FP-growth**

1. 删不频繁项，按频率降序（并列字母序）排每条事务后插入，共享前缀计数 +1，建头表 + node-link
2. 头表自下而上对每个 x：前缀路径（计数取 x 结点计数）→ 删条件不频繁项、重排 → 条件 FP-tree
3. 输出 {x}，单路径 → 全部组合 ∪ {x}（支持度取最小），分叉 → 递归

### 聚类 Clustering

| 概念 | 公式 |
|---|---|
| Sequential k-means | $n_i\leftarrow n_i+1$，$\mathbf{m}_i\leftarrow\mathbf{m}_i+\frac{1}{n_i}(\mathbf{x}-\mathbf{m}_i)$ |
| Forgetful | $\mathbf{m}_i\leftarrow(1-a)\mathbf{m}_i+a\mathbf{x}$，$\mathbf{m}_n=(1-a)^n\mathbf{m}_0+a\sum_{k=1}^{n}(1-a)^{n-k}\mathbf{x}_k$ |
| Single / Complete / Group average | min / max / $\frac{1}{\lvert A\rvert\lvert B\rvert}\sum_{i\in A}\sum_{j\in B}d_{ij}$ |
| Centroid / Median 新中心 | $\frac{\lvert A\rvert\mathbf{a}+\lvert B\rvert\mathbf{b}}{\lvert A\rvert+\lvert B\rvert}$ / $\frac{\mathbf{a}+\mathbf{b}}{2}$，距离 = 中心距离 |
| Monothetic χ²（a = 都为 1，d = 都为 0） | $\chi^2_{XY}=\frac{(ad-bc)^2N}{(a+b)(a+c)(b+d)(c+d)}$ |
| EM | E：$p(x\in C_i)=\frac{p(x\mid\langle\mu_i,\sigma_i\rangle)}{\sum_j p(x\mid\langle\mu_j,\sigma_j\rangle)}$，M：$\mu_i=\sum_x x\cdot\frac{p(x\in C_i)}{\sum_y p(y\in C_i)}$ |
| ε-邻域 | $N(p)=\lbrace q\mid \operatorname{dist}(p,q)\le\varepsilon\rbrace$（含 p），核心点 $\lvert N(p)\rvert\ge\text{MinPts}$，离群 $\lvert N(p)\rvert\le N_o$ |
| CF | $\langle n,\ LS=\sum x_i,\ SS=\sum x_i^2\rangle$，加点 $\langle n+1,\ LS+x,\ SS+x^2\rangle$ |
| R / D（多维各维相加） | $R=\sqrt{\frac{\sum(x_i-\mu)^2}{n}}=\sqrt{\frac{n\cdot SS-LS^2}{n^2}}$，$D=\sqrt{\frac{\sum_i\sum_j(x_i-x_j)^2}{n(n-1)}}=\sqrt{\frac{2n\cdot SS-2LS^2}{n(n-1)}}$ |
| $N_k(p)$ | $\lbrace q\neq p\mid \operatorname{dist}(p,q)\le\varepsilon_k(p)\rbrace$（并列时可 > k） |
| reach_dist / lrd | $\text{reach\_dist}_k(p,o)=\max\lbrace \operatorname{dist}(p,o),\varepsilon_k(p)\rbrace$，$\operatorname{lrd}_k(p)=1/\varepsilon_k(p)$ |
| LOF | $\frac{1}{k}\sum_{o\in N_k(p)}\frac{\operatorname{lrd}_k(o)}{\operatorname{lrd}_k(p)}$，≈1 正常，≫1 离群 |
| 子空间熵 | $H(X_1,\dots,X_k)=-\sum_{x}d(x)\log_2 d(x)$（$d(x)$ = 格内点比例），good：$H\le\omega$ |

**k-means 缺点**：可能空簇、次优划分，k 需预知

**Agglomerative**：合并最近两簇 → 按 linkage 更新距离 → 至一簇，合并距离 = 树高

**Polythetic divisive**：$D(i,*)$ 最大者入 A → 每轮移 $\Delta_i=D(i,B)-D(i,A)$ 最大且 > 0 者，重算 → 全部 Δ ≤ 0 停 → 递归

**Monothetic divisive**：每对属性算 χ² → 每属性 χ² 求和 → 取最大者按 1 / 0 分组 → 递归

**EM**：初始化 $\mu_i,\sigma_i$ → E → M → 至收敛

**DBSCAN**：互在 ε 内的核心点同簇（传递）→ 邻域含核心点的非核心点为边界点（任归一簇）→ 其余为噪声

**BIRCH**：插入最近簇 C（L 空则新建），O(1) 更新 CF 求 D，$D>T$ 则拆 C

**离群点**：统计模型假设分布（尾部值），距离模型不假设分布但找不到局部离群点，LOF 能找到部分局部离群点

**稠密单元**：density = 单元内点数 / 总点数 ≥ T。Apriori 逐维（join 只连不同维，有 (k−1) 维投影不稠密则 prune）。簇 = maximal set of connected dense units

**熵方法**：每维等长切分 → $H\le\omega$ 进 $L_1$ → join + prune → $H\le\omega$ 进 $L_k$ → 至空 → 子空间内再聚类

**引理**：k 维 good ⇒ (k−1) 维投影 good（$H(X_1,\dots,X_k)=H(X_1,\dots,X_{k-1})+H(X_k\mid X_1,\dots,X_{k-1})$，条件熵 ≥ 0）

**KL 变换**：中心化 → $\Sigma=\frac{1}{N}YY^{T}$ → 特征值降序、单位特征向量作 $\Phi$ 的列 → $Y=\Phi^{T}X$ → 只保留最小 K 个特征值的分量

### 分类 Classification

| 概念 | 公式 |
|---|---|
| ID3 | $\text{Info}(A,T)=\sum_v\frac{\lvert T_v\rvert}{\lvert T\rvert}\text{Info}(T_v)$，$\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$ |
| C4.5（惩罚多值属性） | $\text{SplitInfo}(A)=-\sum_{v}p(v)\log_2 p(v)$，$p(v)=\frac{\lvert T_v\rvert}{\lvert T\rvert}$，$\text{Gain}=\frac{\text{Info}(T)-\text{Info}(A,T)}{\text{SplitInfo}(A)}$ |
| CART | $I(P)=1-\sum_j p_j^2$，Gain = 父 Gini − 子加权 Gini |
| 朴素贝叶斯 | $\arg\max_C P(C)\prod_i P(x_i\mid C)$（给定类属性条件独立，$P(x_i\mid C)$ 分母 = 类内记录数，$P(X)$ 可约掉） |
| SVM | 分隔线 $w_1x_1+w_2x_2+b=0$，每条记录一个约束 $y(w_1x_1+w_2x_2+b)\ge 1$，margin $\frac{2}{\lVert\mathbf{w}\rVert}$ |
| 神经元 | 阈值：$\text{net}\ge0$ 则 $y=1$ 否则 0，$w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$（不乘导数） |
| Basic RNN | $s_t=\tanh(W\cdot[x_t,s_{t-1}]+b)$，$y_t=s_t$ |
| LSTM | $g_t=\sigma(W_g\cdot[x_t,y_{t-1}]+b_g)$（$g=f,i,o$），$a_t=\tanh(W_a\cdot[x_t,y_{t-1}]+b_a)$，$s_t=f_t\cdot s_{t-1}+i_t\cdot a_t$，$y_t=o_t\cdot\tanh(s_t)$ |
| GRU | $g_t=\sigma(W_g\cdot[x_t,y_{t-1}]+b_g)$（$g=r,u$），$a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$，$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$ |

**决策树**：终止（纯、无属性、无记录、题给阈值）→ 多数类叶子，否则按 Gain 最大属性分裂递归，分母用**当前节点**记录数

**BBN**：给定父节点与**非后代**条件独立。推断：贝叶斯 → 条件独立化简 → 分母全概率 → 比较

**k-NN**：写出邻居编号，两类问题 k 取奇数

**SVM QP**：Yes → 1，No → −1，minimize $w_1^2+w_2^2$ subject to 每条记录一个约束（−1 类写 $-x_1w_1-x_2w_2-b\ge 1$），$w_1,w_2,b$ are real numbers。变量数 = 属性数 + 1。解：最近异类点对约束取等号，代回检查全部约束。非线性 SVM：映射到高维

**单个神经元**：只能解线性可分（XOR 不行），1 epoch = 每点一次。sigmoid / 阈值 Yes→1, No→0，tanh Yes→1, No→−1。每实例 Step 1 (Input Forward Propagation) 用当前 $w,b$ 算 net、$y$ → Step 2 (Error Backward Propagation) 更新。MLP 前向 隐藏 → 输出，反向 输出 → 隐藏

**RNN 前向**：Basic RNN 1 个激活函数，LSTM 6 个组件，GRU 4 个组件、无 $s_t$。初值 RNN $s_0$，LSTM $y_0,s_0$，GRU $y_0$（未给为 0）。顺序 LSTM $f\to i\to a\to s\to o\to y$，GRU $r\to a\to u\to y$。误差 $=y_t-y$

### 数据仓库 Data Warehouse

- 视图 = $2^d$ 个 group-by，u 可由 v 算 ⇔ attrs(u) ⊆ attrs(v)，top view 必物化。目标：选 k 个视图 V 使 Gain(V ∪ {top view}, {top view}) 最大

| 概念 | 公式 |
|---|---|
| cost | $\operatorname{cost}(u,S)=\min\{\lvert w\rvert : w\in S,\ u\preceq w\}$ |
| Gain | $\text{Gain}(S',S)=\sum_{u\neq\text{none}}\big(\operatorname{cost}(u,S)-\operatorname{cost}(u,S')\big)$ |
| benefit | $B(v,S)=\text{Gain}(S\cup\{v\},S)=\sum_{u\preceq v,\ u\neq\text{none}}\max\big(0,\ \operatorname{cost}(u,S)-\lvert v\rvert\big)$ |
| Gain 分解 | $\text{Gain}(S_2,S_0)=\text{Gain}(S_2,S_1)+\text{Gain}(S_1,S_0)\quad(S_0\subseteq S_1\subseteq S_2)$ |
| AVG 上卷 | $\text{AVG}(p)=\frac{\sum_{c}S_{p,c}}{\sum_{c}C_{p,c}}=\frac{\sum_{c}A_{p,c}\cdot C_{p,c}}{\sum_{c}C_{p,c}}$ |

**Greedy**：S ← {top view} → 重复 k 次：选 B(v,S) 最大的 v（平局注明），其后代当前代价 = min(原, $\lvert v\rvert$) → 总 Gain = benefit 之和 ≥ 0.63（≈ 1 − 1/e）× 最优

**XC → SMD 归约**：root 200，每个三元组 $N_a$ 100（连 root 与其 3 个元素节点），每个元素 $N_x$ 50（连 bottom），bottom 1，$k=q$，$J=400q$（每个 $N_a$ 最多贡献 $100+3\times100$）

### 数据流 Data Stream

| 概念 | 公式 |
|---|---|
| ε-deficient | 频繁 ⇔ 真实频率 $\ge sN$。(1) 无漏报 (2) $\lvert\hat f-f_0\rvert\le\varepsilon N$ (3) $f_0<(s-\varepsilon)N$ 不输出 |
| Sticky Sampling | $t=\lceil\frac{1}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，前 $2t$：$r=1$，下 $2t$：$r=2$，下 $4t$：$r=4$，…，平均内存 $\le\lceil\frac{2}{\varepsilon}\ln(s^{-1}\delta^{-1})\rceil$，概率 $\ge 1-\delta$，输出 $f+\varepsilon N\ge sN$ |
| Lossy Counting | $w=\lceil\frac{1}{\varepsilon}\rceil$，$b_{\text{current}}=\lceil\frac{N}{w}\rceil$，内存 $\le\lceil\frac{1}{\varepsilon}\ln(\varepsilon N)\rceil$，100%，输出 $f+\varepsilon N\ge sN$ |
| Space-Saving | $E\le\frac{1}{M}$，$E\le\varepsilon$ 时 ε-deficient，输出 $f+\Delta\ge sN$ |
| 按批滑动窗口 | $g(e)=\sum_{i=1}^{4}h(e,X_i)\ge sN$，$N=4B$，误差仍 $\le\frac{1}{M}$，不在摘要中取 $p_e$ |
| Hoeffding | $\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$，$R=\log_2 c$，分裂：$\overline{\text{Gain}}(A)-\overline{\text{Gain}}(B)>\epsilon$，所需 $N>\frac{R^2\ln(1/\delta)}{2g^2}$（$c$ = 类别数，$g$ = 领先幅度） |

1. Sticky：在 S 中 $f$+1，否则以概率 $1/r$ 加入 $(e,1)$。$r$ 变时每条目抛 P(head)=$1/r$ 硬币至正面，每次反面 $f$−1，$f=0$ 即删
2. Lossy：在 D 中 $f$+1，否则加入 $(e,1,b_{\text{current}}-1)$。$N\equiv 0\bmod w$ 时删所有 $f+\Delta\le b_{\text{current}}$
3. Space-Saving：在 D 中 $f$+1，否则（D 满）$p_e\leftarrow\min\{f+\Delta\}$ 并删所有 $f+\Delta\le p_e$，再加入 $(e,1,p_e)$（$p_e$ 初值 0）
4. Hoeffding 树：新点到叶子，$n(A,v,k)$ +1 → 算 $\overline{\text{Gain}}$ 最大 A、第二 B 与 $\epsilon$ → 满足则按 A 分裂，否则等数据

### Web 数据库

| 概念 | 公式 |
|---|---|
| HITS | $a(v)=\sum_{u\to v}h(u)$，$h(v)=\sum_{v\to u}a(u)$，$M_{ij}=1$ ⇔ $i\to j$，$h=MM^Th$，$a=M^TMa$ |
| PageRank | $M_{ij}=1/\text{out-degree}(j)$ 当 $j\to i$，$r=Mr$（联立总和 = 网页数），taxation $r=0.8Mr+c$，$c=(0.2,\dots,0.2)^T$ |
| Spider trap | 一组网页无出链指向组外，吸走全部重要性，用 taxation 解决 |

**HITS**：root set = 含查询词的网页，base set = root set ∪ 一跳 link pages → $h=a=(1,\dots,1)$ 迭代，每轮缩放到分量和 = 网页数 → 按 hub / authority / 两者和排序。缺点：不知 hub、authority 哪个更重要

**PageRank**：初值 $(1,\dots,1)^T$ 迭代至收敛，按 $r$ 降序。taxation 版本解唯一，总和守恒靠每列和为 1

### 图数据库 Graph

| 概念 | 公式 |
|---|---|
| Hitting / Commute time | $H(a,e)=\sum_{P}\Pr(P)\cdot\text{len}(P)$（不走回头路），$\text{CT}(a,e)=H(a,e)+H(e,a)$ |
| Personalized PageRank | 从 a 出发的随机游走者走到 e 的可能性 |
| Embedding distance | 两个嵌入的欧氏距离 |
| MCS / GED | 最大公共（带标签同构）子图 / $G_1$ 变 $G_2$ 最少编辑操作数（增删节点/边、改标签） |
| Readout | $z_G=R(\{x_i^{(l)}\})$，$R$ = 逐维 max / min / avg 或神经网络 |
| MPNN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}[x_j^{(l-1)}\,\Vert\,x_a^{(l-1)}]$，$U$ 为神经网络 |
| GCN | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$，$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GAN (Graph Attention Network) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)\cup\{a\}}\alpha_{ja}^{(l)}W^{(l)}x_j^{(l-1)}$，$\alpha_{ja}^{(l)}=\operatorname{softmax}(\operatorname{LeakyReLU}((u^{(l)})^{T}[W^{(l)}x_a^{(l-1)}\,\Vert\,W^{(l)}x_j^{(l-1)}]))$，$x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$ |
| GraphSAGE | $\text{agg}_a^{(l)}=\operatorname{avg}_{j\in N(a)\cup\{a\}}x_j^{(l-1)}$（采样邻居），$x_a^{(l)}=\sigma(W\cdot\text{agg}_a^{(l)})$ |
| RecGNN (GGNN) | $\text{agg}_a^{(l)}=\sum_{j\in N(a)}Wx_j^{(l-1)}$，$x_a^{(l)}=\operatorname{GRU}(x_a^{(l-1)},\text{agg}_a^{(l)})$，各层共用 $A$、$U$ |

**GNN 一层**：$N(a)$ 取入邻居 → 算各 $Wx_j$ → 按模型系数加权求和 → 更新

**方向**：越小越像：distance、hitting/commute time。越大越像：PPR、MCS

### 向量数据库 Vector DB

| 概念 | 公式 |
|---|---|
| 压缩率 | 原始 bits / 量化后 bits（float32，码本不计） |
| SQ | 每维 $b$ bits，压缩率 $32/b$，code = 最近格点坐标 |
| PQ | $M$ 段各自 k-means 得 $k$ 个质心，code = 质心 ID，压缩率 $\dfrac{32D}{M\log_2k}$ |
| ADC | $\hat{d}=\sqrt{\sum_{m}\lVert\mathbf{q}^{(m)}-\mathbf{c}^{(m)}_{\text{code}_m(\mathbf{o})}\rVert^2}$，相对误差 $\dfrac{\lvert\hat{d}-d\rvert}{d}$ |
| RaBitQ | 归一化到单位球，码本 = 随机旋转的 $(\pm\frac{1}{\sqrt D},\dots,\pm\frac{1}{\sqrt D})$，取符号，1 bit/维，误差 $O(1/\sqrt{D})$ |

**比较**：SQ 宜低压缩率，PQ 宜高压缩率（无理论保证），RaBitQ 全压缩率最优且有误差界

### 高级专题

| 概念 | 公式 |
|---|---|
| 极大 / 闭频繁项集 | 真超集都不频繁 / 真超集 support 都更小，$\text{maximal}\subseteq\text{closed}\subseteq\text{frequent}$，极大项集丢失子集 support |
| 集成错误率（独立分类器，多数投票） | $\sum_{k>m/2}\binom{m}{k}e^k(1-e)^{m-k}$ |
| 支配（越小越好，越大越好则取负） | $p\prec q\iff(\forall i:\ p_i\le q_i)\ \text{and}\ (\exists j:\ p_j<q_j)$ |
| Skyline | $\text{SKY}(D)=\{p\in D\mid\nexists q\in D:\ q\prec p\}$，子空间 skyline 与全空间互不包含但交集非空 |

**Skyline 算法**：排序扫描按各维之和升序，不被 $S$ 支配即加入。BBS（R-tree）按 mindist 最小堆，被支配的 MBR（看左下角）/ 点剪掉，点直接入 $S$

**隐私**：去掉姓名 ≠ 匿名，quasi-identifier 需泛化
