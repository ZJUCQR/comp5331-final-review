# L01 · 课程概览 (KDD Overview)

!!! abstract "本章信息"
    - **课件**：Lecture Notes No. 1 · `1-overview.ppt` · 共 33 页（下文逐页精讲，点击图片可放大）

## 本章导学 { #intro }

**一句话概括**：L01 是整门 COMP 5331 的“地图 + 游戏规则”。第 1–12 页讲课程规则（参考书、评分比例、作业 coupon、project、考试可带计算器）；第 13–33 页把本学期的 **8 大主题 (Major Topics)** 各用一个“迷你例子”过一遍：每个主题先在 “Major Topics” 清单上用橙色虚线圈出来，然后用 1–3 页说明“它要解决什么问题”。

本章几乎没有复杂算法，但 **第 14–15、17、19 页的小例子就是后面大题的缩小版**：support / confidence 的计算（L02）、按距离把点分组（L04）、沿决策树做预测（L08）。把这几页吃透，后面每一章都会轻松很多。

!!! note "前置知识：KDD 与数据挖掘是什么（补充）"
    - **知识发现 (Knowledge Discovery in Databases, KDD)**：从大量数据中找出**有效的、新颖的、潜在有用的、最终能被人理解的**模式 (pattern) 的过程。（补充：这是 Fayyad 等人 1996 年的经典定义，L01 课件本身没有写出。）
    - **数据挖掘 (data mining)**：KDD 中真正“跑算法找模式”的那一步。参考书 Han 等把 KDD 写成一条流程：数据清洗 (cleaning) → 数据集成 (integration) → 数据选择 (selection) → 数据变换 (transformation) → **数据挖掘 (data mining)** → 模式评估 (pattern evaluation) → 知识表示 (knowledge presentation)。（补充）
    - 课件里的 “pattern（模式）” 就是数据里反复出现、值得注意的规律，例如“买苹果的人通常也买橙”。

**8 大主题可以分成三类**（本站归纳，便于记忆）：

| 类别 | 主题 | 一句话 |
|---|---|---|
| 挖什么（挖掘任务） | 1. Association、2. Clustering、3. Classification | 找“一起出现”的规律 / 无标签分组 / 有标签预测 |
| 怎么快速查（系统） | 4. Data Warehouse | 预先算好汇总结果，查询立刻返回 |
| 在什么数据上挖（数据类型） | 5. Data Streams、6. Web Databases、7. Graph Databases、8. Vector Database | 无限流数据 / 网页 / 图 / 高维向量 |

**学习路线（按课件页）**

| 小节 | 课件页 | 本节要掌握什么 | 后续详细章节 |
|---|---|---|---|
| 课程信息与规则 | [1](#s1)–[12](#s12) | 参考书、评分 30/30/40、coupon、project 三种类型、现场考试带计算器 | — |
| 8 大主题总览 | [13](#s13)（16/18/20/22/25/28/30 为高亮重复页） | 8 个主题名称与顺序 | — |
| 1. 关联分析 Association | [14](#s14)–[15](#s15) | item、itemset、frequency(support)、frequent pattern、association rule、confidence | [L02](L02-association-rules.md)、[L03](L03-fp-tree.md) |
| 2. 聚类 Clustering | [16](#s16)–[17](#s17) | 无标签、按相似度（距离）分组 | [L04](L04-clustering.md)、[L05](L05-other-clustering.md)、[L06](L06-outlier.md)、[L07](L07-subspace-clustering.md) |
| 3. 分类 Classification | [18](#s18)–[19](#s19) | 有标签训练、决策树预测 | [L08](L08-classification.md)、[L09](L09-svm.md)、[L10](L10-neural-network.md)、[L11](L11-rnn.md) |
| 4. 数据仓库 Data Warehouse | [20](#s20)–[21](#s21) | 预计算 (pre-computed) 换取快速查询 | [L12](L12-data-warehouse.md) |
| 5. 数据流 Data Streams | [22](#s22)–[24](#s24) | static data 与 unbounded data、real-time processing | [L13](L13-data-stream.md)、[L14](L14-other-data-stream.md) |
| 6. Web 数据库 | [25](#s25)–[27](#s27) | 网页怎么排序 (ranking) | [L15](L15-web-databases.md) |
| 7. 图数据库 | [28](#s28)–[29](#s29) | 蛋白质网络 / 分子 / 社交网络上的预测 | [L16](L16-graph-advanced.md)、[L17](L17-gnn.md) |
| 8. 向量数据库 | [30](#s30)–[33](#s33) | 数据 → 高维向量 → 检索 (retrieval) / 训练 (training) | [L18](L18-vector-db.md) |

**前置知识清单**（零基础也能看懂：每项都在第一次用到的那一页就地补课）

| 前置知识 | 在哪里用到 | 补课位置 |
|---|---|---|
| 计算器上的 $\ln$、$\log_2$、$\sqrt{x}$、$e^x$ | 全课（熵、Hoeffding bound、sigmoid 等） | [Slide 12](#s12) |
| 集合、子集、项集 (itemset) | 关联分析 | [Slide 14](#s14) |
| 比例、条件概率 | 置信度 confidence | [Slide 15](#s15) |
| 坐标平面、欧氏距离 | 聚类 | [Slide 17](#s17) |
| 树（根、分支、叶子） | 决策树 | [Slide 19](#s19) |
| 数据库查询与聚合 (SUM / GROUP BY) | 数据仓库 | [Slide 21](#s21) |
| 有向图、入度 | 网页排名、图数据 | [Slide 27](#s27)、[Slide 29](#s29) |
| 向量、维度、点积、范数 | 向量数据库 | [Slides 32–33](#s32) |

**考试中的重要程度**：L01 本身是概览，历年卷没有专门考“课程概览”的大题；但每一道大题都落在这 8 个主题之一。下表统计了本站收录的 2019、2020、2022 Final（每卷 8–10 道大题，每题 20 或 25 分）：

| L01 主题 | 历年 Final 对应大题 |
|---|---|
| 1. Association（含 FP-tree） | 2019 Q1、Q2；2020 Q1；2022 Q1、Q2 |
| 2. Clustering（dendrogram、subspace clustering） | 2019 Q4；2020 Q3、Q5、Q8；2022 Q5 |
| 3. Classification（决策树、Bayesian、NN/SVM、RNN/GRU） | 2019 Q3、Q5、Q9；2020 Q2、Q6、Q7；2022 Q3、Q4 |
| 4. Data Warehouse（view 选择） | 2019 Q8；2020 Q4；2022 Q6 |
| 5. Data Streams（频繁项、Hoeffding tree） | 2019 Q7(b)、Q10；2022 Q8(b) |
| 6. Web Databases（stochastic matrix / PageRank） | 2020 Q9；2022 Q7 |
| 7. Graph、8. Vector Database | 历年卷未见（向量数据库是近年新增内容），按课件复习 |
| （补充）Skyline（L19 Advanced Topics 提到） | 2019 Q6、Q7(a)；2020 Q10；2022 Q8(a) |

结论：**几乎每个主题都会出一道大题**，L01 的 8 主题清单就是你的期末复习 checklist。

## 课程信息与规则 (Course Logistics) { #sec-1-course-logistics }

### Slide 1 · 标题页 (Title) { #s1 }

![L01 Slide 1](../assets/slides/L01/s001.jpg){ .slide loading=lazy }

课程编号 COMP5331，课程名 **Knowledge Discovery in Databases（数据库中的知识发现，KDD）**，本讲是 **Overview（课程概览）**。讲义由 Raymond Wong 准备并讲授，联系方式 raywong@cse（即 HKUST CSE 系的邮箱）。“KDD” 这个名字本身就说明了课程定位：**从数据库里的大量数据中发现知识（模式）**——见[本章导学](#intro)里的“前置知识”框。

### Slide 2 · 参考书目 (Reference Books/Materials) { #s2 }

![L01 Slide 2](../assets/slides/L01/s002.jpg){ .slide loading=lazy }

**这一页在说什么**：本课没有唯一指定教材，参考资料有三类：

1. **Papers（论文）**：很多主题（如 FP-tree、Lossy Counting、向量量化）直接来自研究论文；
2. *Data Mining: Concepts and Techniques*，Jiawei Han、Jian Pei、Hanghang Tong 著，Morgan Kaufmann 出版（第 4 版）；
3. *Introduction to Data Mining*，Pang-Ning Tan、Michael Steinbach、Vipin Kumar 著，Pearson 出版（第 2 版）。

**复习建议**：考试题严格按照**课件里的定义和算法版本**出（例如 Apriori 的 join/prune 写法、ID3/CART 的公式、PageRank 的矩阵写法），所以以课件为准，参考书只用来补背景。

!!! warning "易错点：课件与教科书的定义可能不同"
    例如 **support（支持度）**：课件（L02）用的是**计数**（“Support = 3”，阈值也写成 3）；Tan 等的教科书通常把 support 定义成**比例**（如 3/5 = 60%）。考试时看题目怎么给阈值：给整数就按计数，给百分数（如 2019 Final Q10 的 “support threshold $s$ in fraction”，频繁条件写成 “at least $sn$”）就按比例。

### Slide 3 · 学分领域 (Area) { #s3 }

![L01 Slide 3](../assets/slides/L01/s003.jpg){ .slide loading=lazy }

本课属于 **DB（数据库）或 AI（人工智能）** 领域，但**只能计入其中一个领域**，不能在毕业学分要求里重复计算 (cannot be double counted)。这是选课行政信息，与考试无关。

### Slide 4 · 评分方案 (Grading Scheme) { #s4 }

![L01 Slide 4](../assets/slides/L01/s004.jpg){ .slide loading=lazy }

**这一页在说什么**：总评 = 作业 **Assignment 30%** + 项目 **Project 30%** + 期末考试 **Final Exam 40%**（$30\%+30\%+40\%=100\%$）。期末是权重最大的单项。

!!! example "例子 / 手算演示：总评怎么算（自拟数字）"
    假设作业平均 85/100，项目 80/100，期末 70/100，则

    $$
    0.3\times85+0.3\times80+0.4\times70=25.5+24+28=77.5
    $$

    即总评 77.5 分。期末每提高 10 分，总评提高 $0.4\times10=4$ 分。

### Slide 5 · 作业：课堂答题换 coupon { #s5 }

![L01 Slide 5](../assets/slides/L01/s005.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 课堂上老师会挑一些题 (selected questions) 让同学回答；**每答对一题**（课件写的 “corrected answer” 应为 “correct answer” 的笔误），就得到一张 **coupon（券）**；
- 一张 coupon 可以**免做 (waive) 作业里的一道题**；
- 免做的意思是：这道题**不用作答也拿满分**。

**为什么对复习重要**：课堂练习题就是期末风格的小题。本站题库收录了今年的课堂练习（来源徽章 “2026 课堂练习”）和往年的 EX01–EX12，务必都做一遍。

### Slide 6 · coupon 使用细则 (Guideline) { #s6 }

![L01 Slide 6](../assets/slides/L01/s006.jpg){ .slide loading=lazy }

**这一页在说什么**：

1. **每份作业最多免做一题** (at most one question only)：
    - 可以免做任何你想免的题，并获得该题满分（不论你有没有作答）；
    - 你也可以照样作答，助教仍会批改，但这题一律给满分。
2. 提交作业时：
    - 把 coupon **扫描成电子版**；
    - 在 coupon 上**写下要免做的题号**；
    - 把它放在提交的作业的**第一页**（课件原文 “place it to your the submitted assignment” 有语法笔误，意思不受影响）。

**推论**：即使你攒了 3 张 coupon，同一份作业也只能用 1 张；所以 coupon 最好分散到不同作业上，用来免掉最长/最难的那题。但**期末不能免题**——被免掉的题自己还是要会做。

### Slide 7 · Project：分组与展示时长 { #s7 }

![L01 Slide 7](../assets/slides/L01/s007.jpg){ .slide loading=lazy }

Project 以**小组**完成；每组 **5–6 人**；每组展示 (presentation) **最多 20 分钟**，**不含**之后的问答 (Q&A) 时间。

### Slide 8 · Project 三种类型 (Project Type) { #s8 }

![L01 Slide 8](../assets/slides/L01/s008.jpg){ .slide loading=lazy }

三选一（One of the following），三个蓝色气泡分别说明阅读量：

| 类型 | 课件气泡说明 | 大白话 |
|---|---|---|
| Survey（综述） | Your group only needs to read about 2~5 papers | 读 2–5 篇论文并总结比较 |
| Implementation-oriented Project（实现型） | Your group only needs to read about 1~2 papers | 读 1–2 篇论文并把方法实现出来 |
| Research-oriented Project（研究型） | You can read some papers and conduct research | 读若干论文后自己做研究、提出新方法 |

### Slide 9 · 三种 Project 的交付物与满分上限 { #s9 }

![L01 Slide 9](../assets/slides/L01/s009.jpg){ .slide loading=lazy }

**这一页在说什么**：在上一页基础上，每个气泡换成了“需要交什么 + 满分上限 (Full Score)”：

| 类型 | 交付物 | Full Score |
|---|---|---|
| Survey | 1. Proposal 2. Presentation 3. Final report | 80% |
| Implementation-oriented | 1. Proposal 2. Presentation 3. Final report 4. Coding | 90% |
| Research-oriented | 1. Proposal 2. Presentation 3. Final report（containing your proposed methodology，要写出你提出的方法） 4. Coding (if any，可选) | 100% |

**含义与手算**：“Full Score = 80%” 最自然的理解是：做 Survey 即使完美，项目分最高也只能拿到项目满分的 80%（推测，以课程网页为准）。换算到总评（项目占 30%）：

$$
30\%\times80\%=24\%,\qquad30\%\times90\%=27\%,\qquad30\%\times100\%=30\%
$$

也就是说，同样做到完美，Survey 比 Research 在总评上最多少 $30\%-24\%=6\%$。工作量越大、越有原创性，上限越高。

### Slide 10 · Project 选题 (Project Topic) { #s10 }

![L01 Slide 10](../assets/slides/L01/s010.jpg){ .slide loading=lazy }

选题有两种来源：**老师预选的题目/论文** (pre-selected topics/papers)，或**自选** (your own choice)。为公平起见 (for fairness)，**不要选和自己研究方向密切相关的题目**——否则相当于拿已有研究成果来交作业，对其他同学不公平。

### Slide 11 · 更多细节见课程网页 { #s11 }

![L01 Slide 11](../assets/slides/L01/s011.jpg){ .slide loading=lazy }

Project 的更多细节（截止日期、预选题目列表、报告格式等）请查看课程网页 (course webpage)。本页无考试内容。

### Slide 12 · 考试形式：现场考试 + 可带计算器 (Exam) { #s12 }

![L01 Slide 12](../assets/slides/L01/s012.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 期末是**现场考试 (on-site exam)**（注意：2019 年那份是线上考试，题目说明不同，今年按现场考）；
- **允许带计算器**，允许的型号与香港考评局 (HK Exam Authority, HKEAA) 的核准名单一致，名单见红色链接 `https://www.hkeaa.edu.hk/DocLibrary/IPE/cal/CAL2026.pdf`；
- “Please remember to prepare a calculator for the exam”——**一定要带计算器**。

**为什么要计算器**：本课大题几乎都要算数：熵要算 $\log_2$，Hoeffding bound 要算 $\ln$ 和开方，神经网络要算 $e^x$、$\tanh$，聚类要算距离开方，并且常要求“保留 4 位小数 (up to 4 decimal places)”（如 2020 Final Q6）。

!!! note "前置知识：计算器上怎么算 log₂、ln、开方"
    大多数考试计算器只有 $\ln$（以 $e$ 为底）和 $\log$（以 10 为底）键，没有 $\log_2$ 键，用**换底公式**：

    $$
    \log_2 x=\frac{\ln x}{\ln 2}=\frac{\log_{10}x}{\log_{10}2}
    $$

    例：$\log_2 3=\frac{\ln 3}{\ln 2}=\frac{1.098612}{0.693147}\approx1.584963$。

    记住：$\ln 2\approx0.693147$，$\ln 10\approx2.302585$，$\log_2 1=0$，$\log_2\frac{1}{2}=-1$。

!!! example "例子 / 手算演示：两道真题里的计算器操作"
    **(1) 2022 Final Q8(b)(i)（Hoeffding bound，L14）**：官方解答算的是 $\sqrt{\frac{\ln(1/\delta)}{2N}}$，其中 $\delta=0.1$，$N=120$：

    $$
    \sqrt{\frac{\ln(1/0.1)}{2\times120}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.00959410}\approx0.097950
    $$

    **(2) 同题 (b)(iii)（熵，L08）**：120 条记录中 55 条属一类、65 条属另一类，

    $$
    \begin{aligned}
    \text{Info}(T)&=-\frac{55}{120}\log_2\frac{55}{120}-\frac{65}{120}\log_2\frac{65}{120}\\
    &=-0.458333\times(-1.125531)-0.541667\times(-0.884523)\\
    &=0.515868+0.479117=0.994985
    \end{aligned}
    $$

    与官方答案 0.994985 一致。按键顺序：先算 $\ln(0.458333)=-0.780159$，再除以 $\ln 2$ 得 $-1.125531$，再乘 0.458333。

!!! tip "考点"
    计算器本身不是考点，但**算错 = 丢分**。建议：中间结果保留 6 位小数，最后按题目要求四舍五入；考前用自己的计算器把 L08 熵、L10 sigmoid/tanh、L14 Hoeffding bound 的例题各算一遍，确认按键熟练。

## 八大主题总览 (Major Topics) { #sec-1-major-topics }

### Slide 13 · 八大主题清单（圈出 1. Association） { #s13 }

![L01 Slide 13](../assets/slides/L01/s013.jpg){ .slide loading=lazy }

**这一页在说什么**：本学期的 8 大主题依次是：

1. **Association（关联分析）**——本页用橙色虚线圈出，表示接下来讲它；
2. **Clustering（聚类）**；
3. **Classification（分类）**；
4. **Data Warehouse（数据仓库）**；
5. **Data Mining over Data Streams（数据流上的数据挖掘）**；
6. **Web Databases（Web 数据库）**；
7. **Graph Databases（图数据库）**；
8. **Vector Database（向量数据库）**。

**本讲的结构规律**：这张清单在第 13、16、18、20、22、25、28、30 页一共出现 8 次，每次圈出下一个主题，紧接着用 1–3 页的小例子介绍它。所以你可以把本讲看成“8 个主题 × 一个迷你例子”。前三个是**挖掘任务**（找什么样的模式），第 4 个是**系统**（如何让分析查询变快），后四个是**数据类型**（在什么样的数据上挖）。

!!! tip "考点"
    本页不会直接出题，但请把这 8 个英文名背熟——考卷是英文，题干会直接用 “association rule”、“clustering”、“classification”、“data warehouse”、“data stream”、“web database”、“graph”、“vector database” 这些词。

## 主题 1 · 关联分析 (Association) { #sec-1-association }

### Slide 14 · 频繁模式 (Frequent Pattern) { #s14 }

![L01 Slide 14](../assets/slides/L01/s014.jpg){ .slide loading=lazy }

**这一页在说什么**

上方是一张“顾客购物表”：每一行是一位顾客的一次购物，也就是一笔**交易 (transaction)**；每一列是一种**商品 (item)**。格子里写了商品名表示买了，空白表示没买：

| Customer | Apple | Orange | Milk |
|---|---|---|---|
| Raymond | Apple | Orange | |
| Ada | | Orange | Milk |
| Grace | Apple | Orange | |
| … | … | … | … |

右上角绿框：“We are interested in the items/itemsets with frequency >= 2”——我们只关心**出现次数 ≥ 2** 的单个商品或商品组合。

下方黄色表统计每个 item / itemset 的**频数 (frequency)**，即“有多少笔交易包含它”：Apple **2**、Orange **3**、Milk **1**、{Apple, Orange} **2**、{Orange, Milk} **1**。橙色虚线圈出频数 ≥ 2 的三行，蓝色气泡分别标注：

- Apple → “Frequent Pattern (or Frequent Item)”（频繁模式 / 频繁项）
- Orange → “Frequent Pattern (or Frequent Item)”
- {Apple, Orange} → “Frequent Pattern (or Frequent Itemset)”（频繁模式 / 频繁项集）

!!! note "前置知识：集合、子集与项集 (itemset)"
    - **集合 (set)**：一组互不相同的元素，不讲顺序。{Apple, Orange} 和 {Orange, Apple} 是同一个集合。
    - **子集 (subset)**：若集合 $X$ 的每个元素都在 $T$ 里，记作 $X\subseteq T$。例如 {Apple} ⊆ {Apple, Orange}。
    - **项 (item)**：一种商品，如 Apple。**项集 (itemset)**：若干 item 组成的集合。含 k 个 item 的项集叫 **k-itemset**，例如 {Apple, Orange} 是 2-itemset，{Milk} 是 1-itemset。
    - 每笔交易本身也是一个项集：Raymond 的交易是 {Apple, Orange}，Ada 的是 {Orange, Milk}。
    - 若共有 $n$ 种商品，非空项集一共有 $2^n-1$ 个（每种商品“选 / 不选”两种可能，再去掉“全不选”）。本例 $n=3$，共 $2^3-1=7$ 个。

**推导：频数（support）的定义**

项集 $X$ 的频数（课件后面叫 **support，支持度**）= 交易数据库 $D$ 中**包含 $X$ 全部 item** 的交易个数：

$$
\text{sup}(X)=\lvert\{T\in D\mid X\subseteq T\}\rvert
$$

给定阈值（本页是 2），若 $\text{sup}(X)\ge2$，就称 $X$ 是**频繁模式 (frequent pattern)**；单个 item 叫 frequent item，多个 item 的组合叫 frequent itemset（L02 里也叫 **large itemset**）。

!!! example "例子 / 手算演示：把 7 个项集的频数全部数一遍"
    只用表中可见的 3 位顾客（课件的数字正是按这 3 行算的，“…” 行未计入）：

    | 项集 | 包含它的顾客 | 频数 | 频数 ≥ 2？ |
    |---|---|---|---|
    | {Apple} | Raymond、Grace | 2 | 是，frequent item |
    | {Orange} | Raymond、Ada、Grace | 3 | 是，frequent item |
    | {Milk} | Ada | 1 | 否 |
    | {Apple, Orange} | Raymond、Grace | 2 | 是，frequent itemset |
    | {Orange, Milk} | Ada | 1 | 否 |
    | {Apple, Milk} | 无 | 0 | 否（课件表中省略） |
    | {Apple, Orange, Milk} | 无 | 0 | 否（课件表中省略） |

    课件的 5 行数字全部核对正确；课件只列出了频数 ≥ 1 的项集，频数为 0 的 {Apple, Milk}、{Apple, Orange, Milk} 没列。结论：频繁模式恰好是 {Apple}、{Orange}、{Apple, Orange} 三个，与橙色圈一致。

**为什么要找频繁模式**：超市想知道“哪些商品经常一起被买”，以便捆绑促销、调整货架；频繁出现说明这不是偶然。频繁模式也是下一页“关联规则”的原料。

!!! info "直观理解：一个预告（L02 的 Apriori 性质）"
    {Orange, Milk} 不可能频繁，因为它的子集 {Milk} 本身就只出现 1 次：包含 {Orange, Milk} 的交易一定包含 {Milk}，所以 $\text{sup}(\{\text{Orange},\text{Milk}\})\le\text{sup}(\{\text{Milk}\})=1$。反过来，{Apple, Orange} 频繁，它的所有子集 {Apple}、{Orange} 也一定频繁（2 ≥ 2、3 ≥ 2，确实如此）。这就是 [L02](L02-association-rules.md) 中 Apriori 算法剪枝的依据。

!!! tip "考点"
    - 典型题型：给一张交易表和 support threshold，列出所有 frequent (large) itemsets 及其 support（2019 Q1、Q2，2020 Q1，2022 Q2 都从这一步开始）。
    - 英文定义：*“The support of an itemset X is the number of transactions containing X. X is a frequent (large) itemset if its support is at least the given support threshold.”*

!!! warning "易错点"
    - **“>=” 含等号**：Apple 的频数 2 恰好等于阈值 2，它**是**频繁的。
    - 数项集频数时，交易必须**同时包含**项集里的所有 item（{Apple, Orange} 只数 Raymond 和 Grace，不数只买了 Orange 的 Ada）。
    - 单个 item 也算 pattern（1-itemset）。
    - support 是计数还是比例，看题目给的阈值形式（见 [Slide 2](#s2) 的易错点）。本例若用比例：Apple 的 support = 2/3 ≈ 66.7%。

### Slide 15 · 关联规则与置信度 (Association Rule) { #s15 }

![L01 Slide 15](../assets/slides/L01/s015.jpg){ .slide loading=lazy }

**这一页在说什么**

这是上一页的动画下一步，表格内容相同，新增了：

1. 频数列里 Apple 的 **2** 被涂成蓝色，Orange 的 **3** 和 {Apple, Orange} 的 **2** 被涂成紫色——这些正是下面两条规则要用的数字；一个红色大括号把这些行与右边的大气泡连起来。
2. 大气泡 “Association Rule（关联规则）”：
    - 规则 1：**Apple → Orange**（100% customers who buy apple will probably buy orange：买苹果的顾客 100% 也会买橙）；
    - 规则 2：**Orange → Apple**（67% customer who buy orange will probably buy apple：买橙的顾客有 67% 也会买苹果）。
3. 底部绿框：**“Problem: to find all frequent patterns and association rules”**——关联分析要解决的问题：找出**所有**频繁模式和关联规则。（绿框遮住了表格最后一行 {Orange, Milk} 1，内容与上一页相同。）

!!! note "前置知识：比例与条件概率"
    - 比例 $\frac{a}{b}$ 表示“$b$ 个对象里有 $a$ 个满足条件”，乘 100% 就是百分数，例如 $\frac{2}{3}\approx0.6667=66.67\%$。
    - **条件概率 (conditional probability)**：已知事件 $A$ 发生时，事件 $B$ 也发生的概率：

    $$
    P(B\mid A)=\frac{P(A\cap B)}{P(A)}
    $$

    - 在“数个数”的场景里，概率 = 个数 ÷ 总数，总数在分子分母中约掉，于是 $P(B\mid A)=\frac{\#(A\text{ and }B)}{\#A}$（$\#$ 表示“个数”）。下面的置信度就是这个量。

**推导：关联规则与置信度 (confidence)**

关联规则 $X\Rightarrow Y$（课件写成 X → Y）表示“买了 $X$ 的人，很可能也买 $Y$”，其中 $X$、$Y$ 是不相交的项集，$X$ 叫前件 (antecedent / left-hand side)，$Y$ 叫后件 (consequent / right-hand side)。它的**置信度**是“包含 $X$ 的交易里，有多大比例也包含 $Y$”：

$$
\text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}
$$

这里 $X\cup Y$ 是**项集的并**：同时包含 $X$ 和 $Y$ 所有 item 的交易。

!!! example "例子 / 手算演示：核对课件的 100% 和 67%"
    **规则 1：Apple → Orange**

    - 分母：买 Apple 的顾客 = Raymond、Grace，$\text{sup}(\{\text{Apple}\})=2$（蓝色的 2）；
    - 分子：其中也买 Orange 的 = Raymond、Grace，$\text{sup}(\{\text{Apple},\text{Orange}\})=2$；

    $$
    \text{conf}(\text{Apple}\Rightarrow\text{Orange})=\frac{2}{2}=100\%
    $$

    **规则 2：Orange → Apple**

    - 分母：买 Orange 的顾客 = Raymond、Ada、Grace，$\text{sup}(\{\text{Orange}\})=3$（紫色的 3）；
    - 分子：其中也买 Apple 的 = Raymond、Grace（Ada 没买），$\text{sup}(\{\text{Apple},\text{Orange}\})=2$（紫色的 2）；

    $$
    \text{conf}(\text{Orange}\Rightarrow\text{Apple})=\frac{2}{3}\approx66.67\%\approx67\%
    $$

    课件的 100% 与 67%（四舍五入到整数）都正确；L02 中同类数字写作 66.7%。

    **为什么只有这两条规则？** 本例频繁的、含 ≥ 2 个 item 的项集只有 {Apple, Orange}。从一个 k-itemset 能拆出的规则数是 $2^k-2$（前件取任意非空真子集，补充），$k=2$ 时 $2^2-2=2$ 条，恰好就是上面两条。

**两个关键观察**

- **方向很重要**：两条规则用的是同一个项集 {Apple, Orange}，规则的 support 都是 $\text{sup}(\{\text{Apple},\text{Orange}\})=2$，但置信度一个 100%、一个 67%，因为**分母是前件的 support**。
- **为什么先看 support 再看 confidence**：规则 Milk → Orange 的置信度是 $\frac{\text{sup}(\{\text{Orange},\text{Milk}\})}{\text{sup}(\{\text{Milk}\})}=\frac{1}{1}=100\%$，看似很强，但只有 Ada 一个人支撑，很可能是巧合。所以 L02 要求“有趣的规则”**同时**满足 support ≥ 阈值、confidence ≥ 阈值；这条规则的 support = 1 < 2，被淘汰。

!!! info "直观理解"
    support 回答“这个组合常不常见”，confidence 回答“看到前件后，后件出现的把握有多大”。课件用 “will probably buy（很可能会买）”，说明置信度是**统计上的估计**，不是因果关系，也不保证将来一定成立。

!!! tip "考点"
    - 计算题：给交易表，求某条规则的 support 与 confidence，并判断是否 “interesting”（2022 Final Q1(a) 的官方答案就是 “Yes. Confidence = 100%” 这种形式）。
    - 课件中的问题定义（L02 会细化成两步）：Step 1 找出所有 large itemsets；Step 2 从中生成 confidence ≥ 阈值的规则。
    - 英文定义：*“The confidence of a rule X → Y is the fraction of transactions containing X that also contain Y, i.e., conf(X → Y) = sup(X ∪ Y) / sup(X).”*

!!! warning "易错点"
    - $X\cup Y$ 不是 “买了 X **或** Y”，而是“**同时**包含 X 和 Y 的全部 item”。
    - 分母是**前件** $X$ 的 support，不是后件 $Y$ 的。Orange → Apple 的分母是 Orange 的 3，不是 Apple 的 2。
    - 四舍五入：2/3 写成 66.67%（或保留分数 2/3），不要写成 66% 或 0.66。

## 主题 2 · 聚类 (Clustering) { #sec-1-clustering }

### Slide 16 · 主题清单（圈出 2. Clustering） { #s16 }

![L01 Slide 16](../assets/slides/L01/s016.jpg){ .slide loading=lazy }

与 [Slide 13](#s13) 相同的 8 主题清单，这次橙色虚线圈出 **2. Clustering（聚类）**，表示下面一页介绍聚类。

### Slide 17 · 聚类示例：按成绩把学生分组 { #s17 }

![L01 Slide 17](../assets/slides/L01/s017.jpg){ .slide loading=lazy }

**这一页在说什么**

左边是学生的两门成绩：

| | Computer | History |
|---|---|---|
| Raymond | 100 | 40 |
| Louis | 90 | 45 |
| Wyman | 20 | 95 |
| … | … | … |

右边把每个学生画成平面上的一个点：横轴 **Computer**，纵轴 **History**。图中的点明显聚成两团（橙色虚线圈）：

- 左上方一团（图中 5 个点）：**Cluster 2**（e.g. High Score in History and Low Score in Computer：历史高、计算机低）；
- 右下方一团（图中 6 个点）：**Cluster 1**（e.g. High Score in Computer and Low Score in History：计算机高、历史低）。

底部绿框：**“Problem: to find all clusters”**——聚类要解决的问题：找出数据中所有的簇 (cluster)。

!!! note "前置知识：坐标与欧氏距离 (Euclidean distance)"
    把每个学生看成一个点 $\mathbf{p}=(p_1,p_2)$，$p_1$ 是 Computer 分，$p_2$ 是 History 分。两点间的直线距离（勾股定理）就是**欧氏距离**：

    $$
    d(\mathbf{p},\mathbf{q})=\sqrt{(p_1-q_1)^2+(p_2-q_2)^2}
    $$

    推广到 $m$ 维：$d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i=1}^{m}(p_i-q_i)^2}$。距离越小，两个点越“相似”。（补充：另一常用距离是曼哈顿距离 $\sum_{i}\lvert p_i-q_i\rvert$。）

!!! example "例子 / 手算演示：为什么 Raymond、Louis 在 Cluster 1，Wyman 在 Cluster 2"
    用上面的公式两两计算三位同学之间的距离：

    $$
    \begin{aligned}
    d(\text{Raymond},\text{Louis})&=\sqrt{(100-90)^2+(40-45)^2}=\sqrt{100+25}=\sqrt{125}\approx11.18\\
    d(\text{Raymond},\text{Wyman})&=\sqrt{(100-20)^2+(40-95)^2}=\sqrt{6400+3025}=\sqrt{9425}\approx97.08\\
    d(\text{Louis},\text{Wyman})&=\sqrt{(90-20)^2+(45-95)^2}=\sqrt{4900+2500}=\sqrt{7400}\approx86.02
    \end{aligned}
    $$

    Raymond 与 Louis 只相距约 11.18，而他们离 Wyman 都有 86–97，所以 Raymond、Louis 属于同一簇（Computer 高、History 低 → Cluster 1），Wyman 属于另一簇（History 高、Computer 低 → Cluster 2）。

    补充：Cluster 1 这两个点的中心（均值）是 $\left(\frac{100+90}{2},\frac{40+45}{2}\right)=(95,42.5)$，这就是 L04 中 k-means 的 “centroid（质心）” 的算法。

**为什么 / 关键思想**

- 聚类是**无监督 (unsupervised)** 的：数据里**没有**“属于哪一类”的标签，算法只根据相似度（距离）自己分组。“Cluster 1 = 计算机高分组”这样的名字是**事后由人解释**的，所以课件写的是 “e.g.”。
- 好的聚类：**簇内距离小**（同簇的点彼此接近），**簇间距离大**（不同簇的点相距远）。
- “find all clusters” 的难点：簇的个数事先通常不知道。L04 会讲 k-means（要预先给 k）和 dendrogram（层次聚类，可在不同高度切出不同个数的簇），L05 讲其他聚类模型，L06 讲离群点 (outlier)，L07 讲子空间聚类 (subspace clustering)。这张“Computer–History”图在 L04、L06、L07 开头都会再次出现。

!!! tip "考点"
    - 计算题（L04 起）：给若干点的坐标，按某种距离 / linkage 做 dendrogram 或 k-means（2019 Q4，2020 Q3、Q5）。第一步永远是**正确算距离**。
    - 英文定义：*“Clustering groups data points into clusters so that points in the same cluster are similar (close) to each other while points in different clusters are dissimilar (far apart). It is unsupervised: no class labels are given.”*

!!! warning "易错点"
    - 欧氏距离要**先平方再求和再开方**；$(40-45)^2=25$，负号平方后消失。
    - 不要把聚类与分类混为一谈：聚类没有训练标签（见 [Slide 19](#s19) 的对比表）。

## 主题 3 · 分类 (Classification) { #sec-1-classification }

### Slide 18 · 主题清单（圈出 3. Classification） { #s18 }

![L01 Slide 18](../assets/slides/L01/s018.jpg){ .slide loading=lazy }

同一张 8 主题清单，这次圈出 **3. Classification（分类）**，下一页介绍分类。

### Slide 19 · 分类示例：用决策树预测是否买保险 { #s19 }

![L01 Slide 19](../assets/slides/L01/s019.jpg){ .slide loading=lazy }

**这一页在说什么**

左上绿框：“Suppose there is a person.（假设来了一个人）”，他的信息：

| Race | Income | Child | Insurance |
|---|---|---|---|
| white | high | no | **?** |

Race（种族）、Income（收入）、Child（是否有孩子）是已知的**输入属性**，Insurance（是否买保险）是要预测的**目标属性**，现在未知（?）。

右边粉色框是一棵**决策树 (Decision tree)**：

```text
                    root
          child=yes /    \ child=no
                   /      \
   [100% Yes, 0% No]     (node)
               Income=high /   \ Income=low
                          /     \
          [100% Yes, 0% No]     [0% Yes, 100% No]
```

!!! note "前置知识：树 (tree) 的术语"
    - **根 (root)**：最上面的起点；
    - **内部结点 (internal node)**：对某个属性做测试（如 “Child 是 yes 还是 no？”）；
    - **分支 (branch / edge)**：测试的一个取值（如 child=no）；
    - **叶子 (leaf)**：不再分裂的终点，写着到达这里的训练记录中各类别的比例，预测时取占多数的类别；
    - 从根走到叶子的一条路线叫一条**路径 (path)**，对应一条 “if … and … then …” 规则。

!!! example "例子 / 手算演示：沿树预测这个人"
    1. 从 root 开始，测试 Child：这个人 Child = **no** → 走右分支；
    2. 到达内部结点，测试 Income：Income = **high** → 走左分支；
    3. 到达叶子 “100% Yes, 0% No” → **预测 Insurance = Yes**。

    对应规则：*if child = no and income = high then insurance = yes*。注意 **Race 根本没被用到**：这棵树认为只看 Child 和 Income 就足够了。

**补充：这棵树是从哪里来的？**（来自 [L08](L08-classification.md) 第 3 页）树是从带标签的**训练集 (training set)** 学出来的，要预测的这个人叫**测试集 (test set)**。L08 给出的训练集共 8 条：

| # | Race | Income | Child | Insurance |
|---|---|---|---|---|
| 1 | black | high | no | yes |
| 2 | white | high | yes | yes |
| 3 | white | low | yes | yes |
| 4 | white | low | yes | yes |
| 5 | black | low | no | no |
| 6 | black | low | no | no |
| 7 | black | low | no | no |
| 8 | white | low | no | no |

逐个核对叶子上的百分比：

- root：yes 有 #1–#4 共 4 条，no 有 #5–#8 共 4 条，即 50% / 50%，需要分裂；
- child=yes：#2、#3、#4，3 条全是 yes → $\frac{3}{3}=100\%$ Yes，0% No ✓；
- child=no：#1、#5、#6、#7、#8，yes 1 条、no 4 条（20% / 80%），还不纯，继续按 Income 分：
    - Income=high：只有 #1，yes → $\frac{1}{1}=100\%$ Yes ✓；
    - Income=low：#5–#8，4 条全是 no → $\frac{0}{4}=0\%$ Yes、100% No ✓。

课件上的 5 个百分比全部正确。为什么先按 Child 分、而不是先按 Race 分？L08 会用**熵 (entropy) / 信息增益 (information gain)**（ID3）或 Gini（CART）来定量地选“最能把类别分干净”的属性。

**分类 vs 聚类（必背对比）**

| | 分类 Classification | 聚类 Clustering |
|---|---|---|
| 训练数据有无标签 | **有**（如 Insurance 列） | **无** |
| 学习类型 | 有监督 (supervised) | 无监督 (unsupervised) |
| 类别 | 事先给定（yes / no） | 事先未知，由算法发现 |
| 目标 | 预测新记录的类别 | 把相似的点分成组 |
| 本讲例子 | 预测某人是否买保险 | 按成绩把学生分两组 |

!!! tip "考点"
    - 本页的 Race / Income / Child / Insurance 数据会在后面反复出现：L08 用它讲 ID3 决策树；2019 Final Q7(b) 和 2022 Final Q8(b) 用**同样的属性**考“数据流上的 Hoeffding Tree”（L14）。
    - 简答题：*“What is the difference between classification and clustering?”* 标准答法：*“Classification is supervised: it learns a model from a training set whose records have known class labels, and predicts the class label of new records. Clustering is unsupervised: there are no class labels; it groups similar data points into clusters.”*
    - 计算题：给一棵树或训练集，对一条新记录走路径给出预测。

!!! warning "易错点"
    - 叶子里的百分比是**到达该叶子的训练记录**中各类所占比例，不是全体数据的比例。
    - 预测时要严格按树的测试顺序走，不在树里的属性（本例的 Race）直接忽略。

## 主题 4 · 数据仓库 (Data Warehouse) { #sec-1-data-warehouse }

### Slide 20 · 主题清单（圈出 4. Data Warehouse） { #s20 }

![L01 Slide 20](../assets/slides/L01/s020.jpg){ .slide loading=lazy }

同一张 8 主题清单，这次圈出 **4. Data Warehouse（数据仓库）**，下一页介绍它。

### Slide 21 · 为什么需要数据仓库：用预计算换速度 { #s21 }

![L01 Slide 21](../assets/slides/L01/s021.jpg){ .slide loading=lazy }

**这一页在说什么**：上下两张流程图对比。

- **上图（没有数据仓库）**：Users（用户）向 Databases（原始数据库）发出 Query（查询，上方气泡），数据库计算后把结果返回。下方气泡：“Need to wait for a long time (e.g., 1 day to 1 week)”——**要等很久，例如 1 天到 1 周**。
- **下图（有数据仓库）**：Databases 的数据先导入 **Data Warehouse（数据仓库）**，Users 直接向数据仓库发查询并立刻拿到结果。下方气泡：“**Pre-computed results**”——数据仓库里存的是**预先算好的结果**。

!!! note "前置知识：数据库查询与聚合 (aggregation)"
    数据库把数据存成表，每行一条记录。分析型查询通常要做**聚合**：把很多行按某个属性分组，再求和 / 计数 / 平均。用 SQL 写就是：

    ```text
    SELECT part, SUM(price)
    FROM   T
    GROUP BY part;        -- 每种零件 (part) 的总价
    ```

    如果表 T 有几十亿行，每次都要把全表扫一遍再分组求和，自然很慢。

!!! example "例子 / 手算演示：预计算是怎么省时间的（自拟小例子）"
    设销售表 T(part, supplier, customer, price) 只有 6 行：

    | part | supplier | customer | price |
    |---|---|---|---|
    | p1 | s1 | c1 | 10 |
    | p1 | s2 | c1 | 20 |
    | p2 | s1 | c2 | 5 |
    | p1 | s1 | c2 | 15 |
    | p2 | s2 | c1 | 25 |
    | p3 | s1 | c1 | 30 |

    **预计算**“每种 part 的总价”，存成一张小表（称为物化视图 materialized view）：

    | part | SUM(price) |
    |---|---|
    | p1 | 10 + 20 + 15 = 45 |
    | p2 | 5 + 25 = 30 |
    | p3 | 30 |

    - 之后问 “p1 的总价是多少？”：只需读小表中 1 行，而不是扫描原表 6 行；
    - 问 “所有销售的总价？”：用小表 $45+30+30=105$ 即可，结果与原表 $10+20+5+15+25+30=105$ 相同——**粗粒度的查询可以由细粒度的预计算结果再汇总得到**。这正是 L12 中 “view lattice（视图格）” 的核心思想。

    真实场景中原表有几十亿行、小表只有几千行，差别就是“1 天到 1 周”与“几秒”。

**为什么 / 代价是什么**

- 优点：**Fast Query Response（查询响应快）**——L12 第 4 页列出的唯一优点。数据仓库又称 **OLAP (Online Analytical Processing，联机分析处理)**，许多公司用它做业务分析。
- 代价：预计算结果要占**存储空间**，而且原始数据更新后要**维护（刷新）**。如果把所有可能的组合（如 part、supplier、customer 的各种分组）都预先算好，空间会爆炸（L12：“Suppose we materialize all views. This wastes a lot of space.”）。所以 L12 研究：**只能物化 k 个视图时，选哪 k 个能让查询总成本降得最多？**（贪心算法 Greedy，用 Gain 衡量收益）。

!!! tip "考点"
    - 历年必考：2019 Q8（表 T(part, supplier, customer, price) 上的 6 个查询）、2020 Q4（查询格上的成本）、2022 Q6（Gain 的性质）。
    - 简答题：*“Why do we need a data warehouse?”* 标准答法：*“Answering analytical queries directly on the operational databases may take a long time (e.g., 1 day to 1 week). A data warehouse stores pre-computed (materialized) results so that queries can be answered quickly (fast query response). The cost is extra storage and maintenance, so we usually materialize only a selected set of views.”*


!!! quote "2026 课上老师补充（9 Sept）"
    老师在黑板上用红框圈出一张"问题—答案"清单，框下标注 **stored**（已存储）：

    | query（查询） | answer（预先算好的答案） |
    |---|---|
    | q1: to find a list of students living in UST | a1: Ray, Peter, Mary |
    | q2: to find a list of students living in TKO | a2: John, Chris（板书人名不太清晰，"Chris" 为最可能的读法） |
    | ⋮ | ⋮ |
    | q1000: … | a1000: … |

    **这张图想说明什么**：数据仓库 (data warehouse) 事先把大量**预计会被问到的查询**的答案算好并存起来，即本页的 **Pre-computed results**。用户提问时直接读取存好的答案，不必等原始数据库 (databases) 现场计算，也就避开了本页上半部分 "Need to wait for a long time (e.g., 1 day to 1 week)" 的问题。

    **小白理解**：好比老师提前把 1000 道常见问题的答案写在小本子上，学生一问，翻本子就能回答，不用每次重新推一遍。代价是本子要占地方（存储空间），原始数据变了还要更新本子上的答案（维护）。L12 讨论的"只能存 k 个视图时存哪 k 个"，就是在这个代价下做选择。

    **英文考场表述**：*A data warehouse stores pre-computed answers (materialized results) of queries, so that users can obtain the answers directly from the warehouse instead of waiting for the query to be computed over the original databases.*

## 主题 5 · 数据流上的数据挖掘 (Data Mining over Data Streams) { #sec-1-data-streams }

### Slide 22 · 主题清单（圈出 5. Data Mining over Data Streams） { #s22 }

![L01 Slide 22](../assets/slides/L01/s022.jpg){ .slide loading=lazy }

同一张 8 主题清单，这次圈出 **5. Data Mining over Data Streams（数据流上的数据挖掘）**。接下来两页用“静态数据 vs 数据流”的对比来介绍它。

### Slide 23 · 静态数据上的挖掘 (Data Mining over Static Data) { #s23 }

![L01 Slide 23](../assets/slides/L01/s023.jpg){ .slide loading=lazy }

**这一页在说什么**：前面讲的 1. Association、2. Clustering、3. Classification 默认都在**静态数据 (static data)** 上做。图中流程：一个圆柱形数据库 “Static Data” → 红箭头 → 一台电脑（运行挖掘算法）→ 红箭头 → 文档 “Output (Data Mining Results)”（挖掘结果）。

**静态数据的特点**：数据量有限、已经全部存好、挖掘期间不变。因此算法可以**反复扫描**整个数据库，例如 Apriori 每一层都要扫一次数据库，FP-tree 扫两次，决策树每次分裂都要遍历训练集；结果也可以是**精确的 (exact)**。

### Slide 24 · 数据流上的挖掘 (Data Mining over Data Streams) { #s24 }

![L01 Slide 24](../assets/slides/L01/s024.jpg){ .slide loading=lazy }

**这一页在说什么**：同样是 Association、Clustering、Classification 三个任务（标题中 **Data Streams** 加粗，强调数据换了），但输入变了：左边不再是数据库圆柱，而是一串不断到来的小圆点 “… ○ ○ ○ ○”，用黄色虚线圈起来，标注 **Unbounded Data（无界数据）**；“…” 表示数据源源不断、没有尽头。数据进入电脑，电脑下方气泡写着 **Real-time Processing（实时处理）**，然后输出 “Output (Data Mining Results)”。

**为什么难**（L13 第 4–5 页会展开）：

- **数据无界**：不可能把所有数据存下来，只能在**有限内存**里保留摘要；
- **只能看一遍 (one pass)**：数据点来了就处理，过去的数据通常无法再读一次；
- **实时**：随时都要能给出当前的挖掘结果，处理每个点必须很快；
- 因此常常接受**近似答案 (approximate answer)**，但要有误差保证（例如 L13 的 Lossy Counting 引入误差参数 ε，保证在已处理 N 个数据点后，每个 item 的估计频数与真实频数之差不超过 εN）。

| | 传统数据挖掘 Traditional | 数据流挖掘 Data Stream Mining |
|---|---|---|
| 数据类型 | 有限大小的静态数据 | 无限大小、高速到达的动态数据 |
| 内存 | 有限 | 有限，且更有挑战 |
| 效率 | 可以耗时 | 必须高效 |
| 输出 | 精确答案 | 近似（或精确）答案 |

（上表即 L13 第 5 页的对比表，提前放在这里帮助理解。）

补充：数据流的例子有网络流量包、传感器读数、股票报价、网站点击流等。L13 讲在数据流上找频繁项（Lossy Counting、Sticky Sampling、Space-Saving），L14 讲数据流上的聚类和分类（如 Hoeffding Tree）。

!!! tip "考点"
    - 计算题：2019 Final Q10（实时到来的数据点，支持度阈值 $s$ 为比例，频繁条件 “frequency ≥ sn”）、2019 Q7(b) 与 2022 Q8(b)（Hoeffding Tree）。
    - 简答题：*“What are the challenges of mining data streams compared with static data?”* 标准答法：*“A data stream is unbounded and arrives continuously at high speed. We cannot store all data points, we can scan each point only once (one pass), memory is limited, and results must be produced in real time. Hence we often output approximate answers with an error guarantee.”*

!!! warning "易错点"
    数据流挖掘的任务**并没有变**（仍是 association / clustering / classification），变的是**数据的性质和计算条件**。不要把“data stream”当成一种新的挖掘任务。

## 主题 6 · Web 数据库 (Web Databases) { #sec-1-web-databases }

### Slide 25 · 主题清单（圈出 6. Web Databases） { #s25 }

![L01 Slide 25](../assets/slides/L01/s025.jpg){ .slide loading=lazy }

同一张 8 主题清单，这次圈出 **6. Web Databases（Web 数据库）**，接下来两页用搜索引擎做例子。

### Slide 26 · 在搜索引擎中查询 “Raymond Wong” { #s26 }

![L01 Slide 26](../assets/slides/L01/s026.jpg){ .slide loading=lazy }

**这一页在说什么**：一张 Google 香港首页的截图（页脚 ©2008，有 “Google Search” 和 “I'm Feeling Lucky” 按钮、“Search: the web / pages from Hong Kong” 选项）。气泡 “Raymond Wong” 指向搜索框，表示在搜索框里输入关键词 “Raymond Wong”。

**为什么**：可以把整个万维网 (World Wide Web) 看成一个巨大的“数据库”，每个网页是一条记录；搜索引擎接收关键词查询 (keyword query)，从这个 Web 数据库里找出相关网页。下一页看结果。

### Slide 27 · 网页如何排序？(How to rank the webpages?) { #s27 }

![L01 Slide 27](../assets/slides/L01/s027.jpg){ .slide loading=lazy }

**这一页在说什么**：搜索 “Raymond Wong” 的结果页。顶部显示 “Results **1 - 10** of about **354,000** for Raymond Wong. (**0.06** seconds)”——约 35.4 万个网页匹配，0.06 秒返回，但第一页只显示 10 条。结果依次包括：RAYMONDWONG.COM、Raymond Wong Studio（及其同站的另一页）、视频结果、维基百科的 Raymond Wong 消歧义页（列出电台主持人、公务员等多位同名人物）、演员 Raymond Wong Ho-Yin、**本课老师的主页 “Raymond Chi-Wing Wong (Raymond Wong), HKUST CSE”**、DramaWiki 等。右侧气泡提出本主题的核心问题：**“How to rank the webpages?”（网页该如何排序？）**

**为什么这是个难题**：

- 35.4 万个网页都包含 “Raymond Wong” 这个词，但用户通常只看前 10 条，**排序**决定了用户能不能找到想要的页面；
- 光看网页**内容**是否包含关键词，无法区分哪个页面更重要；
- 同名的不同人物 / 机构混在一起（L19 把 “name ambiguation（同名消歧）” 列为 Web DB 的热点问题）。

!!! note "前置知识：把 Web 看成有向图"
    - **有向图 (directed graph)**：由**结点 (node)** 和**有向边 (directed edge)** 组成。把每个网页看成结点，网页 A 上有指向 B 的超链接，就画一条边 A → B。
    - 一个结点的**入度 (in-degree)** = 指向它的边数。
    - 例（自拟）：三个网页 A、B、C，链接 A→B、A→C、B→C、C→A。入度：A 为 1（来自 C），B 为 1（来自 A），C 为 2（来自 A、B）。直觉上 C 被更多网页“推荐”，更重要。

**课程后续（L15）**：利用网页之间的**链接结构**来排序。

- **HITS 算法**：每个网页有 authority weight（权威度）和 hub weight（枢纽度）；“A good hub has many outgoing edges to good authorities; a good authority has many edges from good hubs.”
- **PageRank 算法**：不只数有多少链接指向你，还看**指向你的网页本身有多重要**；用随机游走 (random walk) 与 stochastic matrix 计算。

!!! tip "考点"
    2020 Final Q9 和 2022 Final Q7 都要求写出 adjacency matrix / stochastic matrix 并迭代计算 PageRank，是送分大题，L15 务必练熟。简答可写：*“Search engines rank webpages not only by content but also by the link structure of the web graph, e.g., HITS (hubs and authorities) and PageRank.”*

## 主题 7 · 图数据库 (Graph Databases) { #sec-1-graph-databases }

### Slide 28 · 主题清单（圈出 7. Graph Databases） { #s28 }

![L01 Slide 28](../assets/slides/L01/s028.jpg){ .slide loading=lazy }

同一张 8 主题清单，这次圈出 **7. Graph Databases（图数据库）**，下一页展示三类图数据。

### Slide 29 · 图数据的三类应用 { #s29 }

![L01 Slide 29](../assets/slides/L01/s029.jpg){ .slide loading=lazy }

**这一页在说什么**：三张图，每张下面是数据名称、上面气泡是要预测的东西：

| 图数据 | 结点 / 边（解释） | 课件中的预测任务 | 任务类型（补充） |
|---|---|---|---|
| **Protein Interaction（蛋白质相互作用网络）** | 结点 = 蛋白质，边 = 两种蛋白质会相互作用；图中是一大团五颜六色的结点 | To predict interaction among proteins | 预测缺失的边（链接预测 link prediction） |
| **Molecule（分子）** | 结点 = 原子 / 残基（图中可见 Trp、Tyr、Asn、Ser、Asp 等氨基酸残基和水分子），虚线 = 相互作用（推测） | To predict the type of the protein | 给整张图分类（图分类 graph classification） |
| **Social Network（社交网络）** | 结点 = 人，边 = 朋友关系；图中几个中心结点连出大量扇形的边 | To predict some potential friends | 预测将来会出现的边（好友推荐） |

!!! note "前置知识：图 (graph)"
    - 图 $G=(V,E)$：$V$ 是结点 (node / vertex) 集合，$E$ 是边 (edge) 集合，边连接两个结点。边可以无向（朋友关系是相互的）或有向（网页链接 A → B）。
    - 结点的**度 (degree)** = 与它相连的边数；与它相连的结点叫**邻居 (neighbors)**。
    - 和普通表格数据不同，图数据的信息很大一部分在“**谁和谁相连**”这种结构里，所以需要专门的方法。

**为什么**：生物、化学、社交、交通、知识图谱……许多数据天然是图。课程后续：[L16](L16-graph-advanced.md) 讲图的相似度（Graph Edit Distance、Maximum Common Subgraph、基于随机游走的方法）与图划分 (graph partitioning)；[L17](L17-gnn.md) 讲图神经网络 (Graph Neural Network, GNN)，用来做上表里的这些预测任务。L16 第 4 页会再次出现这三张图。

!!! tip "考点"
    本页以概念为主。可能的简答：*“Give examples of graph data and the prediction tasks on them.”* 答：*“Protein interaction networks (predict interactions between proteins), molecules (predict the type of a protein), and social networks (predict potential friends).”*

## 主题 8 · 向量数据库 (Vector Database) { #sec-1-vector-database }

### Slide 30 · 主题清单（圈出 8. Vector Database） { #s30 }

![L01 Slide 30](../assets/slides/L01/s030.jpg){ .slide loading=lazy }

同一张 8 主题清单，最后圈出 **8. Vector Database（向量数据库）**。接下来三页（页脚写着 “Vector Database”，说明它们取自 L18 的开头）介绍为什么需要向量数据库。

### Slide 31 · 应用：AI 都建立在数据之上 (Applications) { #s31 }

![L01 Slide 31](../assets/slides/L01/s031.jpg){ .slide loading=lazy }

**这一页在说什么**：

- 现在有大量与 AI 相关的应用，例如**大语言模型 (Large Language Models, LLMs)** 用于问答 (Q&A)、写代码 (coding)、AI 智能体 (AI agents) 等；
- 它们**全部建立在数据之上**：Images（图像）、Texts（文本）、Audios（音频）、Videos（视频）、Codes（代码）、Social Media（社交媒体）；
- AI 模型（如 LLM）需要用数据进行**训练 (training)** 和**微调 (fine-tuning)**。

**为什么放在数据挖掘课里**：模型再强也离不开数据，而这些数据大多是图像、文本这类**非结构化数据**，不像购物表那样整齐。如何组织、存储并快速找到“相关的数据”交给 AI，正是数据库 / 数据挖掘要解决的问题——下一页提出这个问题。

### Slides 32–33 · 数据如何喂给 AI：高维向量与向量数据库 { #s32 }
<span id="s33"></span>

![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

??? abstract "查看第 32–33 页原图（逐步展示）"
    ![L01 Slide 32](../assets/slides/L01/s032.jpg){ .slide loading=lazy }
    ![L01 Slide 33](../assets/slides/L01/s033.jpg){ .slide loading=lazy }

**这一页在说什么**（两页是同一张动画的两步，主图为信息更全的第 33 页）

- **第 32 页**提出问题：“How could the data be fed to the AI models?（数据怎样才能喂给 AI 模型？）”。图中左边是黄色圆柱 **Data（数据）**，一支红色长箭头直接指向右边的 **AI Systems (e.g., LLMs)**，旁边是几个大模型产品的图标（OpenAI、DeepSeek、Gemini、Ollama）。直接箭头意味着“怎么喂”还是个问号。
- **第 33 页**给出答案：箭头被拆成两段，中间多了一步 **High-dimensional vectors（高维向量）**：

    ```text
    [0.3, 0.2, …, 0.7]
    [0.1, 0.4, …, 0.8]
            …
    [0.5, 0.9, …, 0.6]
    ```

    每一行是一条数据（一张图、一段文字……）变成的一个向量，“…” 表示维度很多、条数也很多；下方小气泡 **“Vector database”** 说明这些向量存放在向量数据库里。右上大气泡写出向量的两种用途：

    1. **Retrieval（检索）**：Recommendation（推荐）、Information Retrieval（信息检索）、RAG 等；
    2. **Training（训练）**：Fed to AI models (e.g., LLMs) for some tasks (e.g., generation)——喂给 AI 模型去完成某些任务（如生成）。

!!! note "前置知识：向量、维度、点积与范数"
    - **向量 (vector)**：一串有序的数字，如 $\mathbf{v}=[0.3,0.2,0.7]$。数字的个数叫**维度 (dimension)**；“高维”通常指几百到几千维（L18 的例子是 1k 维）。
    - **嵌入 (embedding)**（补充）：用机器学习模型把一张图片 / 一段文字映射成一个向量，使得**内容相似的数据，向量也相近**。这样“找相似内容”就变成“找相近的向量”。
    - **欧氏距离**：见 [Slide 17](#s17)，$d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$，越小越相似。
    - **点积 (dot product)**：$\mathbf{p}\cdot\mathbf{q}=\sum_{i}p_iq_i$；**范数 (norm，向量长度)**：$\lVert\mathbf{p}\rVert=\sqrt{\mathbf{p}\cdot\mathbf{p}}$。
    - **余弦相似度 (cosine similarity)**（补充）：$\cos(\mathbf{p},\mathbf{q})=\frac{\mathbf{p}\cdot\mathbf{q}}{\lVert\mathbf{p}\rVert\,\lVert\mathbf{q}\rVert}$，越接近 1 越相似。

!!! example "例子 / 手算演示：最近邻检索 (nearest neighbor search) 的最小版本（自拟）"
    课件的向量中间是 “…”，无法直接计算。我们只取每个向量**看得见的 3 个数**，当作 3 维玩具向量：库中有 $\mathbf{v}_1=[0.3,0.2,0.7]$、$\mathbf{v}_2=[0.1,0.4,0.8]$，查询向量 $\mathbf{q}=[0.5,0.9,0.6]$。问：哪个离 $\mathbf{q}$ 最近？

    **欧氏距离**：

    $$
    \begin{aligned}
    d(\mathbf{q},\mathbf{v}_1)&=\sqrt{0.2^2+0.7^2+(-0.1)^2}=\sqrt{0.04+0.49+0.01}=\sqrt{0.54}\approx0.7348\\
    d(\mathbf{q},\mathbf{v}_2)&=\sqrt{0.4^2+0.5^2+(-0.2)^2}=\sqrt{0.16+0.25+0.04}=\sqrt{0.45}\approx0.6708
    \end{aligned}
    $$

    $0.6708<0.7348$，所以 $\mathbf{v}_2$ 是最近邻。

    **余弦相似度**（验证）：$\lVert\mathbf{q}\rVert=\sqrt{0.25+0.81+0.36}=\sqrt{1.42}\approx1.1916$，$\lVert\mathbf{v}_1\rVert=\sqrt{0.62}\approx0.7874$，$\lVert\mathbf{v}_2\rVert=\sqrt{0.81}=0.9$；

    $$
    \begin{aligned}
    \cos(\mathbf{q},\mathbf{v}_1)&=\frac{0.15+0.18+0.42}{1.1916\times0.7874}=\frac{0.75}{0.9383}\approx0.7993\\
    \cos(\mathbf{q},\mathbf{v}_2)&=\frac{0.05+0.36+0.48}{1.1916\times0.9}=\frac{0.89}{1.0725}\approx0.8299
    \end{aligned}
    $$

    同样是 $\mathbf{v}_2$ 更相似。向量数据库做的就是这件事，只不过库里有上亿个上千维的向量。

**Retrieval 的三个例子是什么意思**（补充解释）：

- **Recommendation（推荐）**：把用户 / 商品都表示成向量，推荐与用户向量最相近的商品；
- **Information Retrieval（信息检索）**：把文档和查询都变成向量，返回最相近的文档；
- **RAG (Retrieval-Augmented Generation，检索增强生成)**：用户提问时，先在向量数据库里检索出最相关的若干文档，再把它们和问题一起交给 LLM 生成回答，让回答有据可查、能用到模型训练时没见过的资料。

**为什么需要专门的“向量数据库”**（L18 第 7 页预告）：规模太大。若有 10 亿个向量、每个 1k 维、每维用 4 字节的浮点数存储：

$$
10^9\times10^3\times4\text{ B}=4\times10^{12}\text{ B}=4\text{ TB}
$$

而且每次最近邻检索都要和海量向量算距离，每次距离计算又包含上千次浮点运算。所以 L18 要讲**压缩**（vector quantization、product quantization）和**快速（近似）检索**。

!!! tip "考点"
    向量数据库是今年的新内容，历年卷没有对应题，复习以 L18 为准。英文概念答法：*“A vector database stores high-dimensional vectors (embeddings) of data such as images, texts and audio, and supports efficient nearest neighbor search: given a query vector, find the vector whose distance to the query is the smallest. It is used for retrieval (recommendation, information retrieval, RAG) and for feeding data to AI models for training.”*

!!! warning "易错点"
    “Retrieval” 与 “Training” 是两种不同的用法：检索是**不改模型参数**、只把找到的数据交给模型；训练是**用数据更新模型参数**。

## 本章知识点速查 { #summary }

**8 大主题一句话（中英对照）**

| # | 主题 | 中文要点 | English one-liner | 详见 |
|---|---|---|---|---|
| 1 | Association | 找经常一起出现的项集和规则 | Find all frequent itemsets (support ≥ threshold) and association rules (confidence ≥ threshold). | L02、L03 |
| 2 | Clustering | 无标签，按距离把相似点分组 | Group similar data points into clusters without class labels (unsupervised). | L04–L07 |
| 3 | Classification | 有标签训练模型，预测新记录类别 | Learn a model from labeled training data and predict the class of new records (supervised). | L08–L11 |
| 4 | Data Warehouse | 预计算汇总结果，查询快 | Store pre-computed (materialized) results for fast query response (OLAP). | L12 |
| 5 | Data Streams | 无界、一遍扫描、实时、近似 | Mine unbounded, fast-arriving data in one pass with limited memory in real time. | L13、L14 |
| 6 | Web Databases | 网页排序 | Rank webpages using the link structure (HITS, PageRank). | L15 |
| 7 | Graph Databases | 图上的预测与相似度 | Analyze graph data, e.g., predict protein interactions, protein types, potential friends. | L16、L17 |
| 8 | Vector Database | 数据→高维向量→检索 / 训练 | Store high-dimensional vectors and support (approximate) nearest neighbor search for retrieval and AI training. | L18 |

**公式表**

| 名称 | 公式 | 本章例子 |
|---|---|---|
| 支持度（计数） | $\text{sup}(X)=\lvert\{T\in D\mid X\subseteq T\}\rvert$ | $\text{sup}(\{\text{Orange}\})=3$ |
| 频繁项集条件 | $\text{sup}(X)\ge\text{threshold}$ | 阈值 2：{Apple}、{Orange}、{Apple, Orange} |
| 置信度 | $\text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}$ | Apple→Orange $=\frac{2}{2}=100\%$；Orange→Apple $=\frac{2}{3}\approx66.7\%$ |
| 一个 k-itemset 可生成的规则数（补充） | $2^k-2$ | $k=2$ 时 2 条 |
| 欧氏距离 | $d(\mathbf{p},\mathbf{q})=\sqrt{\sum_{i}(p_i-q_i)^2}$ | $d(\text{Raymond},\text{Louis})=\sqrt{125}\approx11.18$ |
| 余弦相似度（补充） | $\frac{\mathbf{p}\cdot\mathbf{q}}{\lVert\mathbf{p}\rVert\,\lVert\mathbf{q}\rVert}$ | $\cos(\mathbf{q},\mathbf{v}_2)\approx0.8299$ |
| 换底公式 | $\log_2 x=\frac{\ln x}{\ln 2}$ | $\log_2 3\approx1.5850$ |
| 向量库存储量 | 向量数 × 维数 × 每维字节数 | $10^9\times10^3\times4\text{ B}=4\text{ TB}$ |

**本章手算结果一览**

- 频数：Apple 2、Orange 3、Milk 1、{Apple, Orange} 2、{Orange, Milk} 1、{Apple, Milk} 0、{Apple, Orange, Milk} 0；阈值 2 下的频繁模式：{Apple}、{Orange}、{Apple, Orange}。
- 置信度：Apple → Orange = 100%；Orange → Apple = 2/3 ≈ 66.67%（课件写 67%）；Milk → Orange 虽 100% 但 support = 1 < 2，不算有趣规则。
- 距离：Raymond–Louis ≈ 11.18，Raymond–Wyman ≈ 97.08，Louis–Wyman ≈ 86.02 → Raymond、Louis 同簇（Cluster 1），Wyman 在 Cluster 2。
- 决策树：(white, high, no) → child=no → income=high → **Insurance = Yes**；L08 训练集验证各叶子百分比全部正确。
- Project 满分上限折算到总评：Survey 24%、Implementation 27%、Research 30%。

**课程规则速记**：Assignment 30% + Project 30% + Final 40%；课堂答对一题得一张 coupon，每份作业最多免一题；project 5–6 人一组，展示 ≤ 20 分钟（不含 Q&A）；期末为现场考试，**带 HKEAA 核准的计算器**。

**常见陷阱**

1. “frequency >= 2” 含等号：频数恰为 2 也是频繁的。
2. 项集频数要求交易**同时**包含全部 item；$X\cup Y$ 是“都包含”，不是“或”。
3. 置信度的分母是**前件**的 support；规则有方向，$X\Rightarrow Y$ 与 $Y\Rightarrow X$ 的置信度一般不同。
4. support 是计数还是比例要看题目（课件 L02 用计数）。
5. 分类有标签（supervised）、聚类无标签（unsupervised），这是最常考的概念区分。
6. 数据流改变的是数据条件（无界、一遍扫描、有限内存、实时），任务仍是关联 / 聚类 / 分类。
7. 数据仓库的代价是存储与维护，所以只能选择性地物化部分视图。
8. 计算时中间值多留几位小数，最后按题目要求（常为 4 位）四舍五入。

**与其他章节的联系**

- [Slide 14](#s14)–[15](#s15) → [L02](L02-association-rules.md)（Apriori、support/confidence 两个阈值）、[L03](L03-fp-tree.md)（FP-tree）；
- [Slide 17](#s17) → [L04](L04-clustering.md)（k-means、dendrogram）、[L05](L05-other-clustering.md)、[L06](L06-outlier.md)、[L07](L07-subspace-clustering.md)；
- [Slide 19](#s19) → [L08](L08-classification.md)（ID3/C4.5/CART、Bayesian、最近邻）、[L09](L09-svm.md)、[L10](L10-neural-network.md)、[L11](L11-rnn.md)，以及 [L14](L14-other-data-stream.md) 的 Hoeffding Tree；
- [Slide 21](#s21) → [L12](L12-data-warehouse.md)（视图格、贪心选择物化视图）；
- [Slide 23](#s23)–[24](#s24) → [L13](L13-data-stream.md)（Lossy Counting、Sticky Sampling、Space-Saving）、[L14](L14-other-data-stream.md)；
- [Slide 26](#s26)–[27](#s27) → [L15](L15-web-databases.md)（HITS、PageRank）；
- [Slide 29](#s29) → [L16](L16-graph-advanced.md)、[L17](L17-gnn.md)；
- [Slides 31–33](#s31) → [L18](L18-vector-db.md)（最近邻检索、向量量化 / 乘积量化）；
- 课程最后的 [L19](L19-advanced-topics.md) 按同样的主题顺序列出各方向的前沿问题（如 skyline、同名消歧）。
