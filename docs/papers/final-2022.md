# 历年 Final 2022 真题精讲

本页是 **COMP5331 Fall 2022 期末考试** 的完整题解：按原卷顺序给出每一题的题目、用到的知识点（链接回讲义对应的 slide）、分步解析、官方答案和英文考场答法。

!!! info "考试信息（来自 2022 参考解答封面）"
    - 课程：COMP5331 Knowledge Discovery in Databases (Fall Semester 2022) — Final Examination
    - 日期与时间：2022 年 12 月 7 日（周三），8:30am–11:00am，时长 **2 小时 30 分钟**
    - 形式：现场笔试。答题纸封面有 Student ID、Student Name、Seat No.、HKUST Academic Honor Code 和诚信声明 (Declaration of Academic Integrity) 签名栏
    - 题量与分值：**8 题，每题 25 分，共 200 分**。各小题的分值没有标出
    - 允许携带的材料：封面只写了 "materials specifically approved for use in this examination"，没有具体说明

!!! warning "关于本页题目的来源（务必先读）"
    - 2022 年只留下了**参考解答 (Answer Sheet)**，**题目卷缺失**。所以本页每道题的题干都是**根据参考解答还原**的，统一放在「题目（根据参考解答还原）」框里，并写明哪些信息是确定的、哪些是推测的。
    - 2022 卷有 4 道题和更早的试卷**完全相同**（数据相同，官方答案逐字或逐数相同）。这几道题直接借用旧卷的**英文原题**：Q2 ＝ Final 2019 Q2（版本 2），Q4 ＝ Final 2019 Q5，Q5 ＝ Final 2020 Q8，Q8(b) ＝ Final 2019 Q7(b)。按本站的去重规则，这些题以本页（2022，较新）为准；唯一的例外是 Q5(b)（证明链式法则），2026 课堂练习又考了原题，完整解析放在 [L07 · EX26-2Oct-5](../lectures/L07-subspace-clustering.md#EX26-2Oct-5)。
    - 所有**答案**都是老师写的官方参考解答，本页照录不改，只补全省略的中间步骤，并解释每一步的依据。

!!! tip "怎么用这一页"
    1. 先读题目框，**自己限时做**。150 分钟 8 题，每题大约 18 分钟。
    2. 再展开「分步解析与答案」对照：官方答案 → 每一步为什么这样做 → 对应课件哪一页 → 英文考场答法。
    3. 做错或卡住的地方，点「用到的知识点」里的链接回到讲义复习。

**题目总览**

| 题号 | 分值 | 考点 | 用到的知识点（链接） |
|---|---|---|---|
| [Q1](#q1) | 25 | 支持度、置信度；根据条件反推唯一的二进制交易表 | [L02 Slide 9](../lectures/L02-association-rules.md#s9)、[L02 Slides 10–13](../lectures/L02-association-rules.md#s10) |
| [Q2](#q2) | 25 | FP-growth：建 FP-tree、5 棵条件 FP-tree、列出全部频繁项集 | [L03 Slide 5](../lectures/L03-fp-tree.md#s5)、[L03 Slides 14–19](../lectures/L03-fp-tree.md#s14)、[L03 Slides 23–26](../lectures/L03-fp-tree.md#s23)、[L03 Slide 45](../lectures/L03-fp-tree.md#s45) |
| [Q3(a)](#q3a) | Q3 共 25 | 普通神经网络的“记录相互独立”假设，以及为什么需要 RNN | [L11 Slide 8](../lectures/L11-rnn.md#s8)、[L11 Slide 9](../lectures/L11-rnn.md#s9) |
| [Q3(b)](#q3b) | （同上） | 线性 SVM：标签换成 ±1、写二次规划、求出 $w_1,w_2,b$ | [L09 Slide 13](../lectures/L09-svm.md#s13)、[L09 Slide 17](../lectures/L09-svm.md#s17) |
| [Q4](#q4) | 25 | GRU 前向传播：t = 3 时的 $r_3,a_3,u_3,y_3$ 与误差 | [L11 Slides 85–89](../lectures/L11-rnn.md#s85)、[L11 Slides 93–98](../lectures/L11-rnn.md#s93) |
| [Q5](#q5) | 25 | 子空间聚类：稠密单元法、熵方法；证明链式法则 | [L07 Slide 11](../lectures/L07-subspace-clustering.md#s11)、[L07 Slides 37–38](../lectures/L07-subspace-clustering.md#s37)、[L07 Slides 44–45](../lectures/L07-subspace-clustering.md#s44) |
| [Q6](#q6) | 25 | 视图物化中 Gain 函数的三个性质（收益递减、父视图不一定优于子视图、次模性） | [L12 Slide 13](../lectures/L12-data-warehouse.md#s13)、[L12 Slide 24](../lectures/L12-data-warehouse.md#s24) |
| [Q7(a)–(d)](#q7a) | Q7 共 25 | 有向图：随机矩阵、hitting time、commute time、节点嵌入距离 | [L15 Slide 22](../lectures/L15-web-databases.md#s22)、[L16 Slides 11–13](../lectures/L16-graph-advanced.md#s11)、[L16 Slide 15](../lectures/L16-graph-advanced.md#s15) |
| [Q7(e)](#q7e) | （同上） | 一层 GCN 更新节点嵌入，再算距离 | [L17 Slide 32](../lectures/L17-gnn.md#s32)、[L17 Slide 37](../lectures/L17-gnn.md#s37) |
| [Q8(a)](#q8a) | Q8 共 25 | Skyline | [L19 Slide 5](../lectures/L19-advanced-topics.md#s5) |
| [Q8(b)](#q8b) | （同上） | Hoeffding tree：ε、分裂条件、信息增益、是否分裂 | [L14 Slides 14–15](../lectures/L14-other-data-stream.md#s14)、[L08 Slide 12](../lectures/L08-classification.md#s12) |

---

## Q1 · 关联规则：支持度、置信度与反推唯一数据集 (25 分) { #q1 }

<span class="src src-final">历年 Final 2022 Q1</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q2](final-2020.md#q2)（其 (b) 小题：在 5 × 5 的二进制交易表上求规则的支持度与置信度）

!!! info "用到的知识点"
    - [L02 Slide 8 · 交易数据库、项与项集](../lectures/L02-association-rules.md#s8)：二进制 (binary) 交易表怎么读，1 = 买了，0 = 没买
    - [L02 Slide 9 · 支持度与大项集](../lectures/L02-association-rules.md#s9)：support = 包含该项集的交易**个数**
    - [L02 Slides 10–11 · 规则 B, C → E 的支持度与置信度](../lectures/L02-association-rules.md#s10)：$\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$，$\text{conf}(X\Rightarrow Y)=\text{sup}(X\cup Y)/\text{sup}(X)$
    - [L02 Slides 12–13 · 规则 B → C 的支持度与置信度](../lectures/L02-association-rules.md#s12)：置信度不对称，置信度 100% 的含义
    - [L02 Slide 14 · 问题定义：找出所有“有趣”的关联规则](../lectures/L02-association-rules.md#s14)：支持度和置信度都达到阈值的规则才算关联规则
    - [L02 Slide 23 · 性质 1：大项集的子集一定是大项集](../lectures/L02-association-rules.md#s23)：支持度的单调性 $\text{sup}(X\cup Y)\le\text{sup}(X)$，反推数据集时常用

!!! question "题目（根据参考解答还原）"
    **能确定的信息**：2022 题目卷缺失，参考解答只有三行答案和一张表。**题目给出的具体条件（问的是哪条规则、哪个项集，反推数据集时给了哪些约束）都无法还原。** 从答案的格式可以推断：

    - Q1 有 (a)(b)(c) 三小题，讨论的是 5 个项 A, B, C, D, E、5 笔交易、**binary（0/1）格式**的交易表；
    - (a) 是一道 **Yes / No 判断题**，同时要给出某条关联规则的**置信度**（答案：Yes，Confidence = 100%）；
    - (b) 求某个项集或某条规则的**支持度**（答案：Support = 1）；
    - (c) 根据题目给出的条件，写出满足全部条件的 5 × 5 二进制交易表。答案特别注明 “There is an exactly one solution.”，说明题目的条件恰好能唯一确定这张表。

    **无法还原的信息**：英文原题措辞、(a) 的规则、(b) 的项集、(c) 的约束条件。同类题的英文问法可参考 [Final 2020 Q2(b)](final-2020.md#q2)："What is the support of the rule “{R, S} → P”? What is the confidence of the rule “{R, S} → P”?"

??? success "分步解析与答案"
    **官方答案（原文照录）**

    - **(a)** Yes. Confidence = 100%
    - **(b)** Support = 1
    - **(c)**

    | A | B | C | D | E |
    |---|---|---|---|---|
    | 0 | 0 | 0 | 1 | 0 |
    | 1 | 1 | 0 | 1 | 1 |
    | 1 | 1 | 1 | 0 | 0 |
    | 0 | 1 | 1 | 1 | 1 |
    | 1 | 0 | 1 | 0 | 1 |

    (There is an exactly one solution.)

    !!! note "前置知识：二进制交易表、支持度、置信度"
        - **二进制交易表**：每一行是一笔交易 (transaction)，每一列是一个项 (item)，格子里 1 表示这笔交易买了这个项。例如上表第 2 行 `1 1 0 1 1` 就是交易 $\{A,B,D,E\}$。
        - **支持度 (support)**：项集 $X$ 的支持度 = **包含 $X$ 全部项**的交易个数，即“$X$ 的所有列在同一行都是 1”的行数。课件用的是**计数**，不是百分比。
        - **规则的支持度**：$\text{sup}(X\Rightarrow Y)=\text{sup}(X\cup Y)$，要同时含 $X$ 和 $Y$ 的所有项。
        - **置信度 (confidence)**：$\text{conf}(X\Rightarrow Y)=\dfrac{\text{sup}(X\cup Y)}{\text{sup}(X)}$，即“买了 $X$ 的交易里，有多大比例也买了 $Y$”，相当于条件概率 $P(Y\mid X)$ 的估计。

    **(a) 怎么读懂 “Yes. Confidence = 100%”**

    置信度 100% 意味着

    $$
    \text{conf}(X\Rightarrow Y)=\frac{\text{sup}(X\cup Y)}{\text{sup}(X)}=1\quad\Longleftrightarrow\quad \text{sup}(X\cup Y)=\text{sup}(X)
    $$

    也就是：**每一笔含 $X$ 的交易都含 $Y$**，在二进制表里表现为“凡是 $X$ 各列都为 1 的行，$Y$ 各列也都为 1”。

    回答 Yes / No 题的标准写法：如果题目问“某规则是不是关联规则 / 是否 interesting”，按 [L02 Slide 14](../lectures/L02-association-rules.md#s14) 的定义，要**同时**检查两件事：

    1. $\text{sup}(X\cup Y)\ge$ 支持度阈值；
    2. $\text{conf}(X\Rightarrow Y)\ge$ 置信度阈值。

    置信度 100% 一定不低于任何置信度阈值。所以只要支持度也达标，答案就是 Yes。答题时要把**数字写出来**（官方答案写了 Confidence = 100%），不能只写 Yes。

    **(b) “Support = 1” 的含义**

    表中只有**一笔**交易同时包含所问项集的全部项。如果问的是一条规则 $X\Rightarrow Y$，数的是同时含 $X\cup Y$ 的交易。支持度用**计数**写（1），也可以补一句 “i.e., 1 out of 5 transactions”。

    **(c) 怎样根据条件反推一张唯一的交易表**

    这类题把“由数据算支持度、置信度”倒过来做。通用思路：

    1. **设未知数**：5 × 5 共 25 个格子，每个是 0 或 1。
    2. **把每个条件翻译成“列”的语言**：
        - 单项支持度 $\text{sup}(\{A\})$ = A 列的列和；
        - 项集支持度 $\text{sup}(\{A,B\})$ = A、B 两列同一行都是 1 的行数；
        - 置信度 100% 的规则 $X\Rightarrow Y$：凡是 $X$ 各列全为 1 的行，$Y$ 各列也为 1（列的“包含”关系）；
        - 支持度为 0 或 1 的项集：没有行 / 恰好一行同时含这些项，常常能直接锁定某一行。
    3. **先用最“紧”的条件**：支持度为 1 的大项集、置信度 100% 的规则、列和为 0 或 5 的项，这些条件可选的空间最小，先确定它们涉及的行。
    4. **逐行填出，再用剩下的条件检验**：如果某一步有两种填法，看哪种会和后面的条件矛盾，排除掉。题目说解唯一，就意味着最后只剩一种填法。
    5. **把答案代回所有条件逐条核对**，这一步不能省。

    官方答案的 5 笔交易写成集合是：

    | TID | 交易 |
    |---|---|
    | 1 | $\{D\}$ |
    | 2 | $\{A,B,D,E\}$ |
    | 3 | $\{A,B,C\}$ |
    | 4 | $\{B,C,D,E\}$ |
    | 5 | $\{A,C,E\}$ |

    **本站补充：这张表的全部支持度（方便练习和核对）**

    下面的数字是直接数官方答案表得到的。因为原题的条件已经找不到，这张表的用途是练习“看表算支持度、置信度”。

    | 大小 | 项集 : 支持度 |
    |---|---|
    | 1-项集 | A:3，B:3，C:3，D:3，E:3（每一列恰好 3 个 1） |
    | 2-项集 | AB:2，AC:2，**AD:1**，AE:2，BC:2，BD:2，BE:2，**CD:1**，CE:2，DE:2 |
    | 3-项集 | **BDE:2**；ABC、ABD、ABE、ACE、ADE、BCD、BCE、CDE 各 1；其余为 0 |
    | 4-项集 | ABDE:1，BCDE:1；其余为 0 |

    练习：$\text{sup}(\{B,D,E\})=2$（交易 2、4），而 $\text{sup}(\{B,D\})=2$，所以

    $$
    \text{conf}(\{B,D\}\Rightarrow\{E\})=\frac{\text{sup}(\{B,D,E\})}{\text{sup}(\{B,D\})}=\frac{2}{2}=100\%
    $$

    同理 $\{B,E\}\Rightarrow\{D\}$、$\{D,E\}\Rightarrow\{B\}$ 的置信度也都是 100%。再看 $\{A\}\Rightarrow\{D\}$：$\text{sup}(\{A,D\})=1$（只有交易 2），$\text{conf}=1/3\approx33.3\%$。

    **考场标准答法（English）**

    > (a) Yes. sup(X ∪ Y) = … ≥ the support threshold, and conf(X → Y) = sup(X ∪ Y) / sup(X) = …/… = 100% ≥ the confidence threshold. So X → Y is an association rule. Confidence = 100%.
    >
    > (b) Only one transaction contains all items in the itemset, so Support = 1.
    >
    > (c) (Give the 5 × 5 binary table.) We can verify that it satisfies all given conditions, and there is exactly one solution.

!!! warning "易错点"
    - 规则 $X\Rightarrow Y$ 的支持度是 $\text{sup}(X\cup Y)$，**不是** $\text{sup}(X)$。
    - 置信度的分母是**前件** $X$ 的支持度，不是 $Y$ 的，也不是交易总数 5。
    - 课件的支持度是计数。题目若给百分比阈值（如 40%），先换算成 $40\%\times5=2$ 笔交易。
    - 反推数据集时，“唯一”一般指在给定 TID 顺序下唯一。填完后一定要把每个条件代回检查。

---

## Q2 · FP-growth：FP-tree、条件 FP-tree 与频繁项集 (25 分) { #q2 }

<span class="src src-final">历年 Final 2022 Q2</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q2（版本 2）](final-2019.md#q2-v2)。14 笔交易与官方解答和本题完全相同。2019 版本 1 的数据换了字母，但树的形状与计数一样，可以当作同构练习。

!!! info "用到的知识点"
    - [L03 Slide 4 · FP-tree 的核心思想](../lectures/L03-fp-tree.md#s4)：把数据库压缩成一棵前缀树，避免 Apriori 的大量候选
    - [L03 Slide 5 · FP-tree 方法的四个步骤](../lectures/L03-fp-tree.md#s5)：**同频率的项按字母序排**
    - [L03 Slides 9–12 · Step 1：数频率 → 删不频繁项 → 排序](../lectures/L03-fp-tree.md#s9)
    - [L03 Slides 14–19 · Step 2：逐条插入事务，建出 FP-tree](../lectures/L03-fp-tree.md#s14)
    - [L03 Slides 21–22 · 最终的 FP-tree 与头表 (header table)](../lectures/L03-fp-tree.md#s21)：node-link 把同名结点串起来
    - [L03 Slides 23–26 · 条件 FP-tree on “g”](../lectures/L03-fp-tree.md#s23)：前缀路径、频率表、筛选、建条件树的五步法（本题官方解答的记法与此相同）
    - [L03 Slides 40–44 · 条件 FP-tree 汇总](../lectures/L03-fp-tree.md#s40)
    - [L03 Slide 45 · 由条件 FP-tree 生成频繁项集](../lectures/L03-fp-tree.md#s45)：建树前输出 $\{x\}$，建树后输出 $\{y,x\}$
    - [L03 Slide 50 · FP-growth(Tree, α) 伪代码](../lectures/L03-fp-tree.md#s50)

!!! question "题目（根据参考解答还原）"
    **说明**：2022 题目卷缺失。交易数据取自 2022 参考解答的 “Items bought” 一栏（与 Final 2019 Q2 版本 2 完全相同）。参考解答把频率为 1 的项全部删掉，同时把支持度为 2 的 $\{a,q\}$、$\{h,q\}$ 当作频繁项集，所以**支持度阈值是 2**。下面的英文措辞借用 Final 2019 Q2（版本 1）的原题，2022 原文措辞未知。

    Given the following transactions and the support threshold = 2.

    | TID | Items bought |
    |---|---|
    | 1 | a, q |
    | 2 | d, h, j |
    | 3 | i, p |
    | 4 | c, k, p, q |
    | 5 | f, h |
    | 6 | h, n, o |
    | 7 | a, l |
    | 8 | g, p |
    | 9 | h, k, q |
    | 10 | k, q |
    | 11 | m, p |
    | 12 | b, p |
    | 13 | a, h, q |
    | 14 | e, h |

    Follow the steps of the FP-growth algorithm to find all frequent itemsets. Please draw all (conditional) FP-trees generated in the algorithm (e.g., all conditional FP-trees containing single paths). Please show the steps and list all frequent itemsets.

??? success "分步解析与答案"
    **思路**：严格按 [L03 Slide 5](../lectures/L03-fp-tree.md#s5) 的四步走：(1) 求有序频繁项；(2) 建 FP-tree；(3) 按头表**自下而上**为每个项建条件 FP-tree；(4) 读出频繁项集。官方答案每一步都画了表和树，考场上也要这样写。

    **Step 1：数每个项的频率（官方答案 p.3）**

    | Item | a | b | c | d | e | f | g | h | i | j | k | l | m | n | o | p | q |
    |---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
    | Freq | 3 | 1 | 1 | 1 | 1 | 1 | 1 | 6 | 1 | 1 | 3 | 1 | 1 | 1 | 1 | 5 | 5 |

    怎么数：a 出现在 TID 1、7、13（3 次）；h 出现在 TID 2、5、6、9、13、14（6 次）；k 出现在 TID 4、9、10（3 次）；p 出现在 TID 3、4、8、11、12（5 次）；q 出现在 TID 1、4、9、10、13（5 次）；其余字母各只出现 1 次。

    **频繁项**（Freq ≥ 2）：a 3，h 6，k 3，p 5，q 5。

    **按频率降序排列**（官方答案的 “Sorted Freq items”）：

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 6 | 5 | 5 | 3 | 3 |

    这里有两处**并列**：p 和 q 都是 5，a 和 k 都是 3。按课件规则 “For items with the same frequency, the order is given by the alphabetical order”，p 排在 q 前，a 排在 k 前。所以顺序是 **h, p, q, a, k**。

    **Step 2：每笔交易的有序频繁项（官方答案 p.4）**

    每笔交易先删掉不频繁的项，再按 h, p, q, a, k 的顺序重排：

    | TID | Items bought | (ordered) freq items |
    |---|---|---|
    | 1 | a, q | q, a |
    | 2 | d, h, j | h |
    | 3 | i, p | p |
    | 4 | c, k, p, q | p, q, k |
    | 5 | f, h | h |
    | 6 | h, n, o | h |
    | 7 | a, l | a |
    | 8 | g, p | p |
    | 9 | h, k, q | h, q, k |
    | 10 | k, q | q, k |
    | 11 | m, p | p |
    | 12 | b, p | p |
    | 13 | a, h, q | h, q, a |
    | 14 | e, h | h |

    **Step 3：建 FP-tree（官方答案 p.4）**

    逐笔插入。路径已存在就把沿途计数加 1，不存在就新建结点（计数 1）：

    | TID | 插入的路径 | 操作 |
    |---|---|---|
    | 1 | q, a | 新建 root→q:1→a:1 |
    | 2 | h | 新建 root→h:1 |
    | 3 | p | 新建 root→p:1 |
    | 4 | p, q, k | p 变 2；在 p 下新建 q:1→k:1 |
    | 5、6 | h | h 变 2，再变 3 |
    | 7 | a | 新建 root→a:1 |
    | 8 | p | p 变 3 |
    | 9 | h, q, k | h 变 4；在 h 下新建 q:1→k:1 |
    | 10 | q, k | 根下的 q 变 2；在它下面新建 k:1 |
    | 11、12 | p | p 变 4，再变 5 |
    | 13 | h, q, a | h 变 5，h 下的 q 变 2；在它下面新建 a:1 |
    | 14 | h | h 变 6 |

    得到官方答案的 FP-tree（头表 Item / Head of link 依次为 h, p, q, a, k）：

    ```text
    root
    ├── p:5
    │   └── q:1
    │       └── k:1
    ├── h:6
    │   └── q:2
    │       ├── k:1
    │       └── a:1
    ├── q:2
    │   ├── a:1
    │   └── k:1
    └── a:1
    ```

    node-link（头表 → 第一个结点 → 下一个……）：

    - h → h:6
    - p → p:5
    - q → q:1（p 下）→ q:2（h 下）→ q:2（根下）
    - a → a:1（h–q 下）→ a:1（根–q 下）→ a:1（根下）
    - k → k:1（p–q 下）→ k:1（h–q 下）→ k:1（根–q 下）

    小检查：同一个项所有结点的计数之和应等于它的频率。q：1 + 2 + 2 = 5 ✓；a：1 + 1 + 1 = 3 ✓；k：1 + 1 + 1 = 3 ✓。

    **Step 4：条件 FP-tree（按头表自下而上：k → a → q → p → h）**

    官方答案的记法（和 [L03 Slides 23–26](../lectures/L03-fp-tree.md#s23) 相同）：

    1. 沿 node-link 找到该项的每个结点，写出从根到它的**前缀路径**，路径上的计数一律改成**这个结点的计数**，并把该项自己写在末尾，如 (p:1, q:1, k:1)；
    2. 把所有路径中各项的计数加起来，得到 Item / Freq 表（官方答案把头表的 5 个项都列出来，没出现的写 0）；
    3. 删掉频率 < 2 的项，剩下的项按**这张表里的频率**降序（并列按字母序）重排每条路径，写在 “⇒” 右边；
    4. 去掉该项本身，把剩下的路径插入一棵新树，就是条件 FP-tree。

    **(i) Conditional FP-tree on “k”**，count(k) = 3

    | 前缀路径（三个 k 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1, k:1) | (k:1, q:1) |
    | (h:1, q:1, k:1) | (k:1, q:1) |
    | (q:1, k:1) | (k:1, q:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 1 | 3 | 0 | 3 |

    ↓ 删去 h（1）、p（1）、a（0），剩 k 3、q 3。两者并列，按字母序 k 在前，所以路径写成 (k:1, q:1)。

    去掉 k 后三条路径都是 q:1，合成一个结点 q:3：

    ```text
    root
    └── q:3        头表：q → q:3
    ```

    输出：先输出 **{k}:3**（建树前），再由树中的 q:3 输出 **{k, q}:3**。

    为什么 {h, k}、{p, k} 不频繁：在 k 的频率表里 h、p 都只有 1，说明它们和 k 只同时出现 1 次。

    **(ii) Conditional FP-tree on “a”**，count(a) = 3

    | 前缀路径（三个 a 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (h:1, q:1, a:1) | (a:1, q:1) |
    | (q:1, a:1) | (a:1, q:1) |
    | (a:1) | (a:1) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 1 | 0 | 2 | 3 | 0 |

    ↓ 只剩 a 3、q 2（a 频率更高，排在前面）。

    ```text
    root
    └── q:2        头表：q → q:2
    ```

    输出：**{a}:3**，**{a, q}:2**。

    k 的频率是 0：k 在顺序里排在 a 后面，所以 k 不会出现在 a 的**前缀**路径上。前缀路径只往上取到根，不往下取。

    **(iii) Conditional FP-tree on “q”**，count(q) = 5

    | 前缀路径（三个 q 结点） | ⇒ 筛选重排后 |
    |---|---|
    | (p:1, q:1) | (q:1) |
    | (h:2, q:2) | (q:2, h:2) |
    | (q:2) | (q:2) |

    | Item | h | p | q | a | k |
    |---|---|---|---|---|---|
    | Freq | 2 | 1 | 5 | 0 | 0 |

    ↓ 只剩 q 5、h 2。

    ```text
    root
    └── h:2        头表：h → h:2
    ```

    输出：**{q}:5**，**{h, q}:2**。

    注意 h 下的 q 结点计数是 2，所以前缀路径写成 (h:2, q:2)，h 的计数也按 2 算，不能照抄 h:6。

    **(iv) Conditional FP-tree on “p”**，count(p) = 5

    唯一的 p 结点直接挂在根下，前缀路径就是 (p:5) ⇒ (p:5)。频率表只有 p 5，条件 FP-tree **为空**（只有 root）。输出：**{p}:5**。

    **(v) Conditional FP-tree on “h”**，count(h) = 6

    同理 (h:6) ⇒ (h:6)，条件 FP-tree 为空（只有 root）。输出：**{h}:6**。

    **Step 5：最终答案（官方答案 p.6）**

    $$
    \text{Freq itemsets}=\{\{k\},\{k,q\},\{a\},\{a,q\},\{q\},\{h,q\},\{p\},\{h\}\}
    $$

    带上支持度：{k}:3，{k, q}:3，{a}:3，{a, q}:2，{q}:5，{h, q}:2，{p}:5，{h}:6，共 **8 个**。三个 2-项集可以回原表核对：{k, q} 在 TID 4、9、10；{a, q} 在 TID 1、13；{h, q} 在 TID 9、13。

    **考场标准答法（English）**

    > Step 1: The frequent items (support ≥ 2) sorted in descending order of frequency are h:6, p:5, q:5, a:3, k:3 (ties are broken by alphabetical order).
    >
    > Step 2: (List the ordered frequent items of each transaction and draw the FP-tree with the header table and node-links.)
    >
    > Step 3: (For k, a, q, p, h in this order, list the prefix paths, the item–frequency table, the conditional pattern base and draw each conditional FP-tree, including the empty ones.)
    >
    > Step 4: Frequent itemsets = {k}, {k, q}, {a}, {a, q}, {q}, {h, q}, {p}, {h}.

!!! warning "易错点"
    - **并列排序**：p、q 同为 5，a、k 同为 3，必须按字母序排成 h, p, q, a, k。排错后 FP-tree 的形状会完全不同。
    - **前缀路径的计数**要改成当前结点的计数，例如 a 的第一条路径是 (h:1, q:1, a:1)，不是 (h:6, q:2, a:1)。
    - **条件树不含该项本身**：k 的条件树是 root → q:3，不是 root → q:3 → k:3。
    - **空的条件树也要画**（只画 root），而且 {p}、{h} 本身照样要输出。题目明确要求 “draw all (conditional) FP-trees”。
    - 频率为 1 的项（b–g、i、j、l–o）在 Step 1 就要删掉，不能进树。

---

## Q3 · 神经网络与支持向量机 (25 分) { #q3 }

Q3 由两个互不相关的小题组成：(a) 是简答题，(b) 是线性 SVM 计算题。参考解答没有给出各小题的分值。

### (a) 为什么需要 RNN：普通神经网络的“独立”假设 { #q3a }

<span class="src src-final">历年 Final 2022 Q3(a)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q6](final-2020.md#q6d) 的 (d) 小题（问法几乎一样，但 2020 卷没有官方答案，这里的官方答案可以直接用于那一题）。

!!! info "用到的知识点"
    - [L11 Slides 3–7 · 回顾：神经网络一条一条地训练记录](../lectures/L11-rnn.md#s3)：每次更新只看当前这一条记录
    - [L11 Slide 8 · NN 的隐含假设：记录相互独立](../lectures/L11-rnn.md#s8)：官方答案几乎逐字来自这一页
    - [L11 Slide 9 · 记录之间有依赖：引出 RNN](../lectures/L11-rnn.md#s9)
    - [L11 Slides 13–14 · RNN = 带环的神经网络](../lectures/L11-rnn.md#s13)：RNN 怎样把前面记录的信息带到当前时刻
    - [L10 Slide 18 · 学习规则](../lectures/L10-neural-network.md#s18)：$w_i\leftarrow w_i+\alpha(d-y)x_i$ 只用当前记录的 $x_i$ 和 $d$

!!! question "题目（根据参考解答还原）"
    **说明**：2022 原题措辞未知。从官方答案看，问的是“传统神经网络有什么假设 / 缺点，为什么需要 RNN”。Final 2020 Q6(d) 的原题如下，2022 很可能是同一问：

    What is the major disadvantage of the traditional neural network model compared with the recurrent neural network model?

??? success "分步解析与答案"
    **官方答案（原文照录）**

    > The neural network has an assumption that records in the training set are "independent".
    >
    > In some cases, records in the training set are related/correlated to (or dependent on) other records in the training set. Thus, the neural network could not capture this "dependent" scenario well if the training set has dependent records.

    **逐句解释**

    1. **“records are independent” 这个假设从哪来**：[L11 Slides 3–7](../lectures/L11-rnn.md#s3) 演示了 NN 的训练过程：从第 1 条记录开始，一条一条地用 $(x_1,x_2,d)$ 算输出、按误差改权重，用完一轮再从头开始。每次更新**只看当前这一条记录**，不管它前面是哪条。[L11 Slide 8](../lectures/L11-rnn.md#s8) 总结为：training the model with one record is "independent" of training the model with another record，即假设表中记录相互独立。
    2. **什么时候这个假设不成立**：[L11 Slide 9](../lectures/L11-rnn.md#s9) 说，有时当前记录和**之前的记录**相关，例如每日股价、每小时气温、句子里的单词。这类数据里，行的先后顺序本身就是信息。
    3. **后果**：NN 对一条记录的预测只是这条记录自身属性的函数，抓不住跨行的依赖。RNN 用一个“环”把上一时刻的输出 / 状态传给当前时刻（[L11 Slides 13–14](../lectures/L11-rnn.md#s13)），所以能捕捉这种依赖。

    **考场标准答法（English）**

    > The traditional neural network assumes that the records in the training set are "independent": training the model with one record is independent of training it with another record. However, in some cases (e.g., time-series or sequential data), a record is related to (dependent on) the previous records in the training set. The traditional neural network cannot capture this "dependent" scenario well, while the recurrent neural network can capture the dependency by feeding the information of the previous records (the previous output / internal state) into the current step.

!!! warning "易错点"
    - 这里的“依赖”是**不同记录（不同行）之间**的依赖，不是一条记录内部各属性（各列）之间的相关性。
    - 只写 “NN cannot handle time series” 不够，要点出关键词 **"independent" assumption** 和 **"dependent" records**，这两个词就是得分点。
    - 别答反：[L11 Slide 18](../lectures/L11-rnn.md#s18) 讲的是 RNN 自己的局限（可能“记住”太多过去的事件；结构复杂、训练更耗时），那是 RNN 的缺点，不是本题要的答案。

### (b) 线性 SVM：标签、二次规划与最优解 { #q3b }

<span class="src src-final">历年 Final 2022 Q3(b)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q6](final-2020.md#q6) 的 (a)(b) 小题（同样的 8 个点，每个坐标都比本题大 3；无官方答案）；[Final 2019 Q8(b)](final-2019.md#q8b)（为什么改写目标函数、约束有几个）；[2026 HW2 Q5(b)](../lectures/L09-svm.md#HW26-2-Q5b)（把线性 SVM 写成二次规划）。

!!! info "用到的知识点"
    - [L09 Slide 10 · 支持向量与间隔](../lectures/L09-svm.md#s10)
    - [L09 Slide 12 · 用标签 y 写出两类点满足的不等式](../lectures/L09-svm.md#s12)：标签取 +1 / −1
    - [L09 Slide 13 · 把两个不等式合并成一个约束](../lectures/L09-svm.md#s13)：$y(w_1x_1+w_2x_2+b)\ge1$
    - [L09 Slide 14 · 间隔公式的推导](../lectures/L09-svm.md#s14)：$\text{Margin}=\dfrac{2}{\sqrt{w_1^2+w_2^2}}$
    - [L09 Slide 15 · 优化问题：在约束下最大化间隔](../lectures/L09-svm.md#s15)
    - [L09 Slide 16 · 等价改写：最大化间隔 = 最小化它的倒数](../lectures/L09-svm.md#s16)
    - [L09 Slide 17 · 最小化 w1²+w2²：二次规划](../lectures/L09-svm.md#s17)：官方答案的目标函数就照这一页写

!!! question "题目（根据参考解答还原）"
    **说明**：2022 原题缺失。8 个点的坐标和类别取自官方答案 (b)(i) 的表格，**数字确定**。原题给数据的方式（表格还是图）、两类的名字（下面写成 “Yes / No”）以及英文措辞都是本站参照 Final 2020 Q6 推测的。

    *[Reconstructed]* The following shows 8 data points with two input attributes $x_1$, $x_2$ and a target attribute $y$ with two classes.

    | ID | $x_1$ | $x_2$ | class |
    |---|---|---|---|
    | a | 10 | 10 | Yes |
    | b | 16 | 6 | Yes |
    | c | 18 | 12 | Yes |
    | d | 12 | 16 | Yes |
    | e | 4 | 6 | No |
    | f | 2 | 4 | No |
    | g | 6 | 6 | No |
    | h | 4 | 2 | No |

    (i) Transform the table so that the target attribute $y$ contains numeric values (1 and −1).

    (ii) Formulate this SVM problem by a quadratic programming. Please list the objective function and all constraints.

    (iii) Can we find the optimal $w_1$, $w_2$ and $b$? If yes, what are their values?

??? success "分步解析与答案"
    **官方答案（原文照录）**

    **(i)**

    | ID | $x_1$ | $x_2$ | $y$ |
    |---|---|---|---|
    | a | 10 | 10 | 1 |
    | b | 16 | 6 | 1 |
    | c | 18 | 12 | 1 |
    | d | 12 | 16 | 1 |
    | e | 4 | 6 | -1 |
    | f | 2 | 4 | -1 |
    | g | 6 | 6 | -1 |
    | h | 4 | 2 | -1 |

    **(ii)** minimize $w_1^2+w_2^2$ subject to

    $$
    \begin{aligned}
    10w_1+10w_2+b&\ge1\\
    16w_1+6w_2+b&\ge1\\
    18w_1+12w_2+b&\ge1\\
    12w_1+16w_2+b&\ge1\\
    -4w_1-6w_2-b&\ge1\\
    -2w_1-4w_2-b&\ge1\\
    -6w_1-6w_2-b&\ge1\\
    -4w_1-2w_2-b&\ge1
    \end{aligned}
    $$

    $w_1$, $w_2$ and $b$ are real numbers.

    **(iii)** Yes. $w_1=0.25$，$w_2=0.25$，$b=-4$

    ---

    **(i) 为什么要把类别换成 +1 / −1**

    SVM 的约束 $y(w_1x_1+w_2x_2+b)\ge1$（[L09 Slide 13](../lectures/L09-svm.md#s13)）要用 $y$ 做乘法，所以类别必须是数字：一类记 $+1$，另一类记 $-1$。官方答案把 a–d 记为 1，e–h 记为 −1。

    **(ii) 每个点写一个约束**

    [L09 Slide 12](../lectures/L09-svm.md#s12) 要求：$+1$ 类的点满足 $w_1x_1+w_2x_2+b\ge1$，$-1$ 类的点满足 $w_1x_1+w_2x_2+b\le-1$。两式乘上 $y$ 合并成 $y(w_1x_1+w_2x_2+b)\ge1$。

    - 正类点 a $(10,10)$，$y=1$：$1\cdot(10w_1+10w_2+b)\ge1$，即 $10w_1+10w_2+b\ge1$。
    - 负类点 e $(4,6)$，$y=-1$：$-1\cdot(4w_1+6w_2+b)\ge1$，即 $-4w_1-6w_2-b\ge1$。注意 $b$ 的符号也要变。

    8 个点就有 8 个约束。目标函数照 [L09 Slide 17](../lectures/L09-svm.md#s17) 写成 minimize $w_1^2+w_2^2$。它和“最大化间隔 $\frac{2}{\sqrt{w_1^2+w_2^2}}$”的最优解相同：间隔越大 ⇔ $\sqrt{w_1^2+w_2^2}$ 越小 ⇔ $w_1^2+w_2^2$ 越小。目标是二次的、约束是线性的，所以这是**二次规划 (quadratic programming)**。

    **(iii) 补全官方答案省略的推导**

    官方答案只给了结果。下面是手算的完整过程，考场上可以照着写。

    **Step 1：为什么答 “Yes”。** 只要两类点能被一条直线分开，约束就能同时满足，二次规划就有最优解。例如直线 $x_1+x_2=16$：正类点的 $x_1+x_2$ 分别是 20、22、30、28，都大于 16；负类点分别是 10、6、12、6，都小于 16。所以数据**线性可分**，答 Yes。

    **Step 2：找最近的一对异类点。** 最优分隔线往往是最近一对异类点连线的中垂线。计算几组距离：

    | 点对 | 距离 |
    |---|---|
    | a $(10,10)$ – g $(6,6)$ | $\sqrt{4^2+4^2}=\sqrt{32}\approx5.657$ |
    | a – e $(4,6)$ | $\sqrt{6^2+4^2}=\sqrt{52}\approx7.211$ |
    | a – f $(2,4)$ | $\sqrt{8^2+6^2}=10$ |
    | a – h $(4,2)$ | $\sqrt{6^2+8^2}=10$ |
    | b $(16,6)$ – g | $\sqrt{10^2+0^2}=10$ |
    | d $(12,16)$ – g | $\sqrt{6^2+10^2}\approx11.66$ |

    最近的是 **a 与 g**，它们是候选的支持向量。

    **Step 3：由 a、g 两个约束得到下界。** 把 a 的约束和 g 的约束相加：

    $$
    (10w_1+10w_2+b)+(-6w_1-6w_2-b)\ge1+1\ \Rightarrow\ 4w_1+4w_2\ge2\ \Rightarrow\ w_1+w_2\ge0.5
    $$

    又因为 $(w_1-w_2)^2\ge0$，展开得 $2(w_1^2+w_2^2)\ge(w_1+w_2)^2$，所以

    $$
    w_1^2+w_2^2\ge\frac{(w_1+w_2)^2}{2}\ge\frac{0.5^2}{2}=0.125
    $$

    等号成立当且仅当 $w_1=w_2$ 且 $w_1+w_2=0.5$，即 $w_1=w_2=0.25$。任何满足全部约束的解都满足 a、g 这两个约束，所以目标值不可能小于 0.125。

    **Step 4：求 $b$。** 代入 $w_1=w_2=0.25$：

    - a：$10(0.25)+10(0.25)+b\ge1$，即 $5+b\ge1$，$b\ge-4$；
    - g：$-6(0.25)-6(0.25)-b\ge1$，即 $-3-b\ge1$，$b\le-4$。

    所以 $b=-4$。

    **Step 5：把 8 个约束全部代回检查**（计算 $y(0.25x_1+0.25x_2-4)$）：

    | 点 | a | b | c | d | e | f | g | h |
    |---|---|---|---|---|---|---|---|---|
    | $y(0.25x_1+0.25x_2-4)$ | 1 | 1.5 | 3.5 | 3 | 1.5 | 2.5 | 1 | 2.5 |

    全部 $\ge1$ ✓，而且目标值 $0.25^2+0.25^2=0.125$ 恰好达到下界，所以就是最优解：$w_1=0.25$，$w_2=0.25$，$b=-4$，与官方答案一致。

    **结果解读**：分隔线 $0.25x_1+0.25x_2-4=0$，即 $x_1+x_2=16$。支持向量是 a、g（代入后恰好等于 1）。间隔 $=\dfrac{2}{\sqrt{0.125}}=4\sqrt2\approx5.657$，正好等于 a、g 之间的距离。

    **考场标准答法（English）**

    > (i) (Table with $y$ = 1 for a, b, c, d and $y$ = −1 for e, f, g, h.)
    >
    > (ii) Minimize $w_1^2+w_2^2$ subject to $y(w_1x_1+w_2x_2+b)\ge1$ for each data point, i.e., the 8 constraints $10w_1+10w_2+b\ge1$, …, $-4w_1-2w_2-b\ge1$, where $w_1$, $w_2$ and $b$ are real numbers.
    >
    > (iii) Yes. The two classes are linearly separable. The closest pair of points from different classes is a (10, 10) and g (6, 6), which are the support vectors. Adding their two constraints gives $w_1+w_2\ge0.5$, so $w_1^2+w_2^2\ge0.125$, with equality when $w_1=w_2=0.25$. Then $b=-4$, and all 8 constraints are satisfied. Hence $w_1=0.25$, $w_2=0.25$, $b=-4$ (the hyperplane is $x_1+x_2=16$).

!!! warning "易错点"
    - 负类点的约束要**整体**乘 −1：$-4w_1-6w_2-b\ge1$，$b$ 前面也是负号。
    - 约束个数 = 记录个数（这里 8 个），一个都不能少，最后写上 “$w_1$, $w_2$ and $b$ are real numbers”。
    - “最近异类点对的中垂线”只是猜测的方法，求出来以后**必须把所有约束代回检查**。如果有约束不满足，说明支持向量不止这一对。

---

## Q4 · GRU 前向传播 (t = 3) 与误差 (25 分) { #q4 }

<span class="src src-final">历年 Final 2022 Q4</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q5](final-2019.md#q5)。参数、数据和官方解答与本题逐字相同。类似题：[2026 课堂练习 Ex.7 Q1(b)](../lectures/L11-rnn.md#EX26-30Oct-2)（GRU，t = 3、4，另一组参数）。

!!! info "用到的知识点"
    - [L11 Slide 80 · GRU 的 4 个组件](../lectures/L11-rnn.md#s80)：reset gate、input activation gate、update gate、final output gate
    - [L11 Slide 85 · 重置门 r_t](../lectures/L11-rnn.md#s85)：$r_t=\sigma(W_r\cdot[x_t,y_{t-1}]+b_r)$
    - [L11 Slide 86 · 输入激活门 a_t](../lectures/L11-rnn.md#s86)：$a_t=\tanh(W_a\cdot[x_t,r_t\cdot y_{t-1}]+b_a)$
    - [L11 Slide 87 · 更新门 u_t](../lectures/L11-rnn.md#s87)：$u_t=\sigma(W_u\cdot[x_t,y_{t-1}]+b_u)$
    - [L11 Slides 88–89 · 最终输出 y_t](../lectures/L11-rnn.md#s88)：$y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$
    - [L11 Slides 93–98 · GRU 例子 t = 1：r1、a1、u1、y1 与误差](../lectures/L11-rnn.md#s93)
    - [L11 Slides 99–103 · GRU 例子 t = 2](../lectures/L11-rnn.md#s99)
    - [L10 Slide 15 · Sigmoid 函数](../lectures/L10-neural-network.md#s15)、[L10 Slide 16 · tanh 函数](../lectures/L10-neural-network.md#s16)

!!! question "题目（根据参考解答还原）"
    **说明**：2022 题目卷缺失。2022 官方解答与 Final 2019 Q5 的官方解答**逐字相同**（参数、$x_3$、$y_2$、所有数字都一样），所以下面给出 Final 2019 Q5 的英文原题（原文中 “two data points” 应为 “three data points”，照录未改）。2022 版本为 25 分。

    We are given two data points with 3 different timestamps.

    At the timestamp t = 1, we have a data point (x1, x2, y) where (x1, x2) = (0.3, 0.6) and y = 0.2.

    At the timestamp t = 2, we have a data point (x1, x2, y) where (x1, x2) = (0.1, 1.0) and y = 0.5.

    At the timestamp t = 3, we have a data point (x1, x2, y) where (x1, x2) = (0.4, 0.6) and y = 0.5.

    Here, x1 and x2 are 2 input variables. y is the output variable.

    Consider the GRU model. Initially, we have the following internal weight vectors and bias variables as follows.

    $$
    W_r=\begin{bmatrix}0.1\\0.3\\0.4\end{bmatrix}\quad b_r=0.1
    \qquad
    W_a=\begin{bmatrix}0.2\\0.3\\0.1\end{bmatrix}\quad b_a=0.1
    \qquad
    W_u=\begin{bmatrix}0.5\\0.4\\0.2\end{bmatrix}\quad b_u=0.3
    $$

    In the model, we have the following status variables. For each t = 1, 2, ….

    1. reset gate variable $r_t$
    2. input activation variable $a_t$
    3. update gate variable $u_t$
    4. final output variable $y_t$

    Suppose that $y_2$ = 0.8.

    Consider the input forward propagation step only.

    (a) What are the values of the above status variables when t = 3? Please show each answer up to 4 decimal places.

    (b) What are the errors of the final output variables when t = 3? Please show each answer up to 4 decimal places. Here, the error is defined to the estimated value minus the exact value.

??? success "分步解析与答案"
    **官方答案（照录）**：$r_3=0.6548$，$a_3=0.3905$，$u_3=0.7110$，$y_3=0.5089$；error $=y_3-y=0.5089-0.5=0.0089$。

    !!! note "前置知识：sigmoid、tanh、向量拼接与点积"
        - **sigmoid**：$\sigma(z)=\dfrac{1}{1+e^{-z}}$，输出在 $(0,1)$ 之间，适合当“比例 / 开关”。
        - **tanh**：$\tanh(z)=\dfrac{e^{z}-e^{-z}}{e^{z}+e^{-z}}$，输出在 $(-1,1)$ 之间。计算器上直接按 tanh 即可。
        - **拼接 (concatenation)** $[x_t,y_{t-1}]$：把输入 $x_t=(0.4,0.6)$ 和上一时刻输出 $y_2=0.8$ 接成一个三维向量 $(0.4,0.6,0.8)$。
        - **$W\cdot[\ldots]$** 是**点积**：对应分量相乘再相加。官方答案把 $W_r$ 和 $[x_3,y_2]$ 都写成列向量并排相乘，意思就是点积，即 $W_r^{T}[x_3,y_2]$。

    **为什么只算 t = 3**：题目已经给出 $y_2=0.8$。GRU 在 t = 3 只需要 $x_3$ 和 $y_{2}$（GRU 没有内部状态变量，见 [L11 Slide 77](../lectures/L11-rnn.md#s77)），所以 t = 1、2 的数据用不上。

    **Step 1：重置门 $r_3$**（[L11 Slide 85](../lectures/L11-rnn.md#s85)）

    $$
    \begin{aligned}
    r_3&=\sigma(W_r\cdot[x_3,y_2]+b_r)\\
    &=\sigma(0.1\times0.4+0.3\times0.6+0.4\times0.8+0.1)\\
    &=\sigma(0.04+0.18+0.32+0.1)=\sigma(0.64)\\
    &=\frac{1}{1+e^{-0.64}}=\frac{1}{1+0.527292}=0.654753\approx0.6548
    \end{aligned}
    $$

    **Step 2：输入激活门 $a_3$**（[L11 Slide 86](../lectures/L11-rnn.md#s86)）

    关键：拼接向量的第三个分量是 $r_3\cdot y_2=0.654753\times0.8=0.523803\approx0.5238$，**不是** $y_2$。

    $$
    \begin{aligned}
    a_3&=\tanh(W_a\cdot[x_3,\ r_3\cdot y_2]+b_a)\\
    &=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)\\
    &=\tanh(0.08+0.18+0.05238+0.1)=\tanh(0.4124)\\
    &=0.390492\approx0.3905
    \end{aligned}
    $$

    **Step 3：更新门 $u_3$**（[L11 Slide 87](../lectures/L11-rnn.md#s87)，用的是**原始的** $y_2$）

    $$
    \begin{aligned}
    u_3&=\sigma(W_u\cdot[x_3,y_2]+b_u)\\
    &=\sigma(0.5\times0.4+0.4\times0.6+0.2\times0.8+0.3)\\
    &=\sigma(0.2+0.24+0.16+0.3)=\sigma(0.9)\\
    &=\frac{1}{1+e^{-0.9}}=\frac{1}{1+0.406570}\approx0.71095\approx0.7110
    \end{aligned}
    $$

    **Step 4：最终输出 $y_3$**（[L11 Slides 88–89](../lectures/L11-rnn.md#s88)）

    $$
    \begin{aligned}
    y_3&=(1-u_3)\cdot y_2+u_3\cdot a_3\\
    &=(1-0.7110)\times0.8+0.7110\times0.3905\\
    &=0.231240+0.277620=0.508860\approx0.5089
    \end{aligned}
    $$

    第三行用的是**没有四舍五入的**中间值（$u_3=0.710950$，$a_3=0.390492$），这样得到官方答案 0.5089。如果直接拿 4 位小数 0.7110、0.3905 相乘再相加，会得到 0.5088，末位差 1。考场上中间步骤至少保留 6 位小数，最后再四舍五入。

    直观理解：$u_3\approx0.71$ 表示新输出有 71% 来自“新内容” $a_3$，29% 沿用旧输出 $y_2$。

    **Step 5：(b) 误差**

    题目定义 error = estimated value − exact value，t = 3 时真实值 $y=0.5$：

    $$
    \text{error}=y_3-y=0.5089-0.5=0.0089
    $$

    **答案汇总**

    | 变量 | $r_3$ | $a_3$ | $u_3$ | $y_3$ | error |
    |---|---|---|---|---|---|
    | 值 | 0.6548 | 0.3905 | 0.7110 | 0.5089 | 0.0089 |

    **考场标准答法（English）**

    > Consider t = 3. Since $y_2=0.8$ is given, the input is $[x_3,y_2]=(0.4,0.6,0.8)$.
    >
    > $r_3=\sigma(W_r\cdot[x_3,y_2]+b_r)=\sigma(0.64)=0.6548$;
    >
    > $a_3=\tanh(W_a\cdot[x_3,r_3\cdot y_2]+b_a)=\tanh(0.2\times0.4+0.3\times0.6+0.1\times0.5238+0.1)=\tanh(0.4124)=0.3905$;
    >
    > $u_3=\sigma(W_u\cdot[x_3,y_2]+b_u)=\sigma(0.9)=0.7110$;
    >
    > $y_3=(1-u_3)\cdot y_2+u_3\cdot a_3=0.5089$.
    >
    > (b) error = $y_3-y$ = 0.5089 − 0.5 = 0.0089.

!!! warning "易错点"
    - 只有 $a_t$ 里用 $r_t\cdot y_{t-1}$；$r_t$ 和 $u_t$ 用原始的 $y_{t-1}$。$x_t$ 的两个分量都不乘 $r_t$。
    - 输出公式是 $y_t=(1-u_t)\cdot y_{t-1}+u_t\cdot a_t$，别把 $u_t$ 和 $1-u_t$ 的位置写反。
    - 误差的符号：估计值减真实值，$y_3-y$，结果是正的 0.0089。
    - sigmoid 里是 $e^{-z}$（负号），算 $\sigma(0.64)$ 时要算 $e^{-0.64}$。
    - $r_3$、$u_3$ 用 σ，$a_3$ 用 tanh，不要混用。
    - t = 1、2 的数据是干扰项：题目已经给了 $y_2=0.8$，不要从 t = 1 开始重算。

---

## Q5 · 子空间聚类：稠密单元法、熵方法与链式法则 (25 分) { #q5 }

<span class="src src-final">历年 Final 2022 Q5</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2020 Q8](final-2020.md#q8)（同一组 10 个点、同样的问法，2020 卷没有官方答案；2020 卷的 (a) 已改为指向本题）。

(b) 与 2026 课堂练习 [证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5) 同题，按「保留最新版本」的规则，(b) 的完整解析放在该处，本题只解 (a)。

类似题：[Final 2019 Q9(b)](final-2019.md#q9b)（同一组点，用熵方法找出**所有**含 good clusters 的子空间）；2026 课堂练习 [Ex.4 Q1](../lectures/L07-subspace-clustering.md#EX26-30Sept-1)（稠密单元法，同一组点）、[Ex.4 Q5](../lectures/L07-subspace-clustering.md#EX26-7Oct-1)（熵方法，同一组点）。

!!! info "用到的知识点"
    - [L07 Slide 11 · 稠密单元 (Dense Unit) 的定义](../lectures/L07-subspace-clustering.md#s11)：单元内的点数占比 **至少** 为阈值 T
    - [L07 Slide 12 · 簇 = 最大的连通稠密单元集合](../lectures/L07-subspace-clustering.md#s12)
    - [L07 Slide 13 · 稠密单元法的两大步骤](../lectures/L07-subspace-clustering.md#s13)：先找含稠密单元的子空间
    - [L07 Slide 29 · 约定 0 log 0 = 0](../lectures/L07-subspace-clustering.md#s29)：空单元格不计入熵
    - [L07 Slide 30 · 熵的正式定义](../lectures/L07-subspace-clustering.md#s30)：$H(X)=-\sum_x p(x)\log p(x)$，以 2 为底
    - [L07 Slide 32 · 联合熵 (Joint Entropy)](../lectures/L07-subspace-clustering.md#s32)
    - [L07 Slides 35–36 · 把每一维切成区间，形成网格](../lectures/L07-subspace-clustering.md#s35)
    - [L07 Slide 37 · 用单元格密度定义子空间的熵](../lectures/L07-subspace-clustering.md#s37)：$H(X_1,X_2)=-\sum_{x\in A}d(x)\log d(x)$
    - [L07 Slide 38 · Good clustering 的定义：H ≤ ω](../lectures/L07-subspace-clustering.md#s38)
    - [L07 Slide 40 · 条件熵的定义](../lectures/L07-subspace-clustering.md#s40)、[L07 Slide 42 · 条件熵的等价公式](../lectures/L07-subspace-clustering.md#s42)：$H(Y\mid X)=-\sum_x\sum_y p(x,y)\log p(y\mid x)$
    - [L07 Slides 44–45 · 链式法则 (Chain Rule)](../lectures/L07-subspace-clustering.md#s44)

!!! question "题目（根据参考解答还原）"
    **说明**：2022 题目卷缺失。官方答案中 XY、XZ 两个子空间的单元格占比，与 Final 2020 Q8 的 10 个点**完全吻合**（逐点核对见解析 Step 0），答案的问法（(a)(i)(1)(2)、(a)(ii)(1)(2)、(b)）也与 2020 Q8 一致。下面是 **Final 2020 Q8 的英文原题**（2020 版 20 分，2022 版 25 分）。

    (a) Consider three dimensions (X, Y, Z). There are the following 10 three-dimensional data points.

    (11, 13, 5), (12, 11, 21), (11, 17, 27), (13, 14, 38), (22, 37, 36),
    (24, 31, 27), (25, 35, 21), (29, 34, 4), (35, 5, 4), (36, 6, 5).

    Suppose each dimension ranges from 1 to 40. Assume that the grid size of each dimension is 10. For example, dimension X has 4 grids or units, namely X1, X2, X3 and X4, where X1, X2, X3 and X4 correspond to [1, 10], [11, 20], [21, 30] and [31, 40], respectively.

    (i) Consider the density-based subspace clustering. Suppose the density threshold is 40%.

    - (1) Does the subspace {X, Y} contain dense units? Why?
    - (2) Does the subspace {X, Z} contain dense units? Why?

    (ii) Consider the entropy-based subspace clustering. Suppose the entropy threshold is 2.0.

    - (1) Does the subspace {X, Y} contain good clusters? Why?
    - (2) Does the subspace {X, Z} contain good clusters? Why?

    (b) Let X and Y be two random variables. H(X, Y) is defined to be the entropy of X and Y. H(X) is defined to be the entropy of X. H(Y|X) is defined to be the entropy of Y given X.

    Prove that H(X, Y) = H(X) + H(Y | X).

??? success "分步解析与答案：(a)"
    **Step 0：把每个点放进网格（官方答案省略了这一步）**

    区间：1 = [1, 10]，2 = [11, 20]，3 = [21, 30]，4 = [31, 40]。逐个看坐标落在哪个区间：

    | # | 点 (X, Y, Z) | X 单元 | Y 单元 | Z 单元 |
    |---|---|---|---|---|
    | 1 | (11, 13, 5) | X2 | Y2 | Z1 |
    | 2 | (12, 11, 21) | X2 | Y2 | Z3 |
    | 3 | (11, 17, 27) | X2 | Y2 | Z3 |
    | 4 | (13, 14, 38) | X2 | Y2 | Z4 |
    | 5 | (22, 37, 36) | X3 | Y4 | Z4 |
    | 6 | (24, 31, 27) | X3 | Y4 | Z3 |
    | 7 | (25, 35, 21) | X3 | Y4 | Z3 |
    | 8 | (29, 34, 4) | X3 | Y4 | Z1 |
    | 9 | (35, 5, 4) | X4 | Y1 | Z1 |
    | 10 | (36, 6, 5) | X4 | Y1 | Z1 |

    于是二维单元格的点数（括号里是点的编号）：

    - **子空间 {X, Y}**：(X2, Y2) = 4（点 1–4），(X3, Y4) = 4（点 5–8），(X4, Y1) = 2（点 9、10），其余 13 个单元格为 0。
    - **子空间 {X, Z}**：(X2, Z1) = 1（点 1），(X2, Z3) = 2（点 2、3），(X2, Z4) = 1（点 4），(X3, Z1) = 1（点 8），(X3, Z3) = 2（点 6、7），(X3, Z4) = 1（点 5），(X4, Z1) = 2（点 9、10），其余为 0。

    除以总点数 10，就是官方答案表中的 0.4、0.2、0.1 等占比 (density)。

    ---

    **(a)(i) 稠密单元法**

    **官方答案**：

    > (1) Threshold = 10 × 40% = 4. Yes. It contains two dense units, (X2, Y2) and (X3, Y4). Both have frequency = 4.
    >
    > (2) No. It does not contain any dense units. This is because the frequency of each unit wrt XZ is less than 4.

    **解释**：[L07 Slide 11](../lectures/L07-subspace-clustering.md#s11) 定义：一个单元的点数占比**至少**为阈值 T 时，它是稠密单元。T = 40% 换算成点数是 $10\times40\%=4$，所以点数 $\ge4$ 的单元才稠密。

    - {X, Y}：(X2, Y2) 和 (X3, Y4) 各有 4 个点，$4\ge4$，恰好达到阈值，是稠密单元。所以 **Yes**。
    - {X, Z}：点数最多的单元也只有 2 个点，$2<4$。所以 **No**。

    **(a)(ii) 熵方法**

    **官方答案（照录）**：

    **(1)** Yes.

    | XY | Y1 | Y2 | Y3 | Y4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | | 0.4 | | |
    | X3 | | | | 0.4 |
    | X4 | 0.2 | | | |

    $$
    H(XY)=-0.4\log0.4-0.4\log0.4-0.2\log0.2=1.52<2.0
    $$

    **(2)** No.

    | XZ | Z1 | Z2 | Z3 | Z4 |
    |---|---|---|---|---|
    | X1 | | | | |
    | X2 | 0.1 | | 0.2 | 0.1 |
    | X3 | 0.1 | | 0.2 | 0.1 |
    | X4 | 0.2 | | | |

    $$
    H(XZ)=-0.1\log0.1\times4-0.2\log0.2\times3=2.72>2
    $$

    **解释**：[L07 Slide 37](../lectures/L07-subspace-clustering.md#s37) 把子空间的熵定义为 $H=-\sum_{x\in A}d(x)\log d(x)$，$A$ 是所有单元格，$d(x)$ 是单元格 $x$ 的点数占比。空单元格 $d(x)=0$，按约定 $0\log0=0$（[L07 Slide 29](../lectures/L07-subspace-clustering.md#s29)），不用管。对数**以 2 为底**（[L07 Slide 30](../lectures/L07-subspace-clustering.md#s30)）。

    三个常用的项：

    $$
    -0.4\log_2 0.4=0.4\times1.321928=0.528771,\quad
    -0.2\log_2 0.2=0.2\times2.321928=0.464386,\quad
    -0.1\log_2 0.1=0.1\times3.321928=0.332193
    $$

    - {X, Y}：两个 0.4、一个 0.2：

    $$
    H(X,Y)=2\times0.528771+0.464386=1.521928\approx1.52<2.0
    $$

    按 [L07 Slide 38](../lectures/L07-subspace-clustering.md#s38)，熵 $\le\omega$（这里 $\omega=2.0$）就叫 good clustering，所以 **Yes**。

    - {X, Z}：四个 0.1（(X2, Z1)、(X2, Z4)、(X3, Z1)、(X3, Z4)）、三个 0.2（(X2, Z3)、(X3, Z3)、(X4, Z1)）：

    $$
    H(X,Z)=4\times0.332193+3\times0.464386=1.328771+1.393157=2.721928\approx2.72>2.0
    $$

    所以 **No**。

    **直观理解**：熵越小，点越集中在少数几个单元格里，也就是越“成簇”。{X, Y} 中 10 个点挤在 3 个格子里，熵低；{X, Z} 中 10 个点分散在 7 个格子里，熵高。两种方法的结论一致。

    **考场标准答法（English）**

    > (a)(i) The threshold is 10 × 40% = 4 points.
    >
    > (1) Yes. Subspace {X, Y} contains two dense units, (X2, Y2) and (X3, Y4), each containing 4 points (≥ 4).
    >
    > (2) No. Each unit in subspace {X, Z} contains at most 2 points (< 4), so there are no dense units.
    >
    > (a)(ii) (1) Yes. The densities of the non-empty cells in {X, Y} are 0.4, 0.4 and 0.2, so H(X, Y) = −0.4 log 0.4 − 0.4 log 0.4 − 0.2 log 0.2 = 1.52 ≤ 2.0. It has good clustering.
    >
    > (2) No. The densities in {X, Z} are 0.1 (four cells) and 0.2 (three cells), so H(X, Z) = 4 × (−0.1 log 0.1) + 3 × (−0.2 log 0.2) = 2.72 > 2.0.

!!! tip "同题，保留最新版本"
    本题 (b) 与 [2026 课堂练习（2 Oct）· 证明链式法则](../lectures/L07-subspace-clustering.md#EX26-2Oct-5) 相同，完整分步解析见该处。

!!! warning "易错点"
    - 密度阈值是**占比**：40% × 10 = 4 个点。“at least” 包含等号，4 个点的单元算稠密。
    - 熵用 **log 以 2 为底**；空单元格不计入（$0\log0=0$）。如果误用自然对数，$H(X,Z)=1.8867<2.0$，结论会反过来，答卷上写明 “log base 2”。
    - {X, Z} 用的是第 1 和第 3 个坐标，不要错拿成第 2 个坐标。
    - good clustering 的条件是**熵小于等于**阈值，不是大于等于。熵越小越好。

---

## Q6 · 数据仓库视图选择：Gain 函数的三个性质 (25 分) { #q6 }

<span class="src src-final">历年 Final 2022 Q6</span> <span class="ans ans-official">有官方解答</span>

相关练习：[2026 课堂练习 Ex.8 Q1](../lectures/L12-data-warehouse.md#EX26-30Oct-3)（计算 Gain）、[2026 课堂练习 Ex.8 Q2](../lectures/L12-data-warehouse.md#EX26-4Nov-1)（贪心算法选 3 个视图）。历年试卷中没有同题。

!!! info "用到的知识点"
    - [L12 Slide 9 · 视图格 (Lattice) 与各视图大小](../lectures/L12-data-warehouse.md#s9)：上层视图可以算出下层视图
    - [L12 Slide 11 · 只物化顶层视图](../lectures/L12-data-warehouse.md#s11)、[L12 Slide 12 · 物化顶层视图 + ps](../lectures/L12-data-warehouse.md#s12)：查询一个视图的代价 = 能算出它的**最小**已物化视图的大小
    - [L12 Slide 13 · Gain 的定义与选择性物化问题](../lectures/L12-data-warehouse.md#s13)：$\text{Gain}(S',S)$ = 所有视图的代价下降之和
    - [L12 Slide 24 · 贪心算法：benefit 的定义](../lectures/L12-data-warehouse.md#s24)：$B(v,S)=\text{Gain}(S\cup\{v\},S)$
    - [L12 Slide 25 · 贪心算法伪代码](../lectures/L12-data-warehouse.md#s25)
    - [L12 Slides 43–44 · 反例第 2 轮](../lectures/L12-data-warehouse.md#s43)：已物化的视图越多，后选视图的 benefit 越小
    - [L12 Slide 46 · 贪心 / 最优 ≥ 0.63](../lectures/L12-data-warehouse.md#s46)：这个保证依赖的正是本题 (c) 的性质

!!! question "题目（根据参考解答还原）"
    **说明**：2022 原题缺失。下面三个命题的数学式取自官方答案，**式子确定**；英文措辞是本站补的。(b) 中的格是官方答案自己构造的反例，原题很可能没有给出任何具体的格。

    *[Reconstructed]* Consider the selective materialization problem in a data warehouse (data cube with a lattice of views). The top view is always materialized. Gain(S′, S) denotes the reduction of the total cost of answering the queries on all views when we materialize the views in S′ instead of S. For each of the following statements, state whether it is (always) true. If yes, explain why; if no, give a counterexample.

    (a) For a set V of views and a view A,
    Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).

    (b) For a view P and a view C which is a child of P (C can be computed from P),
    Gain({view P} ∪ {top view}, {top view}) ≥ Gain({view C} ∪ {top view}, {top view}).

    (c) For two sets S and T of views with S ⊆ T and a view x,
    Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view}) ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view}).

??? success "分步解析与答案"
    !!! note "前置知识：视图格、查询代价与 Gain"
        - **视图格 (lattice)**：每个结点是一个 GROUP BY 视图，标着它的大小（行数）。如果视图 $u$ 能由视图 $w$ 算出（$w$ 在 $u$ 的上方且有路径相连，或 $w=u$），就说 $w$ 是 $u$ 的祖先。**top view** 在最上面，能算出所有视图，并且**一定被物化**。
        - **查询代价**：设已物化视图集合为 $S$，查询视图 $u$ 的代价 $\text{cost}(u,S)$ = $S$ 中 $u$ 的祖先（含 $u$ 自己）里**最小**那个的大小（[L12 Slides 11–12](../lectures/L12-data-warehouse.md#s11)）。
        - **Gain**（[L12 Slide 13](../lectures/L12-data-warehouse.md#s13)）：$S\subseteq S'$ 时，

        $$
        \text{Gain}(S',S)=\sum_{u}\big(\text{cost}(u,S)-\text{cost}(u,S')\big)
        $$

        即从 $S$ 改为物化 $S'$ 后，**所有视图**的查询代价一共下降了多少。物化一个视图，不只它自己变快，它的后代也可能变快。

    ---

    **(a) 答案：Yes**

    **官方答案（照录）**

    > Yes.
    >
    > We can regard "Gain(V ∪ {top view}, {top view})" as the cost reduction of materializing views in V compared with that of materializing the top view only.
    >
    > Similarly, we can regard "Gain(V ∪ {top view, view A}, {top view, view A})" as the cost reduction of materializing views in V compared with that of materializing the top view and the view A only.
    >
    > Since materializing view A reduces the cost of accessing views which could be affected by the views in V, we know that Gain(V ∪ {top view}, {top view}) ≥ Gain(V ∪ {top view, view A}, {top view, view A}).

    **解释**：两个 Gain 都是“再物化 V 能省多少”，区别在**起点**：

    - 左边的起点是“只物化 top view”，所有视图的代价都是 top view 的大小，最贵；
    - 右边的起点是“已物化 top view 和 A”，A 已经让一部分视图变便宜了。

    V 能帮上忙的视图里，如果有些已经被 A 降过代价，V 在这些视图上能省的就变少（甚至为 0）。**起点越好，再改进的空间越小**，所以左边 ≥ 右边。这就是 [L12 Slides 43–44](../lectures/L12-data-warehouse.md#s43) 的现象：第 1 轮选了 c 之后，b 的 benefit 从 4100 降到 2100。

    ??? info "补充：逐视图的严格证明（可选）"
        设 top view 的大小为 $t$。对任一视图 $u$：

        - 令 $v_u$ = V 中 $u$ 的祖先的最小大小（没有则记为 $\infty$）；
        - 令 $m_u=\text{cost}(u,\{\text{top},A\})$：若 A 是 $u$ 的祖先（或就是 $u$），$m_u=\min(t,\lvert A\rvert)$，否则 $m_u=t$。显然 $m_u\le t$。

        于是 $u$ 对左边 Gain 的贡献是 $t-\min(t,v_u)=\max(0,\ t-v_u)$，对右边的贡献是 $m_u-\min(m_u,v_u)=\max(0,\ m_u-v_u)$。因为 $m_u\le t$，所以

        $$
        \max(0,\ m_u-v_u)\le\max(0,\ t-v_u)
        $$

        对所有视图 $u$ 求和，就得到 (a) 的不等式。∎

    ---

    **(b) 答案：No**

    **官方答案（照录）**

    > No.
    >
    > Consider the following example. Let P = "view b" and C = "view c".
    >
    > We know that Gain({view P} ∪ {top view}, {top view}) = 0 and Gain({view C} ∪ {top view}, {top view}) = 92.
    >
    > Thus, Gain({view P} ∪ {top view}, {top view}) < Gain({view C} ∪ {top view}, {top view})

    官方答案画的格（视图名后面是大小）：

    ```text
              a 100          ← top view
             /     \
         b 100     d 100
           |         |
         c 2       e 100
             \     /
              f 1
    ```

    边：a–b、a–d、b–c、d–e、c–f、e–f。P = b 是 C = c 的父视图。

    **解释**：直觉上，父视图能算出更多视图，似乎物化它更划算。但 Gain 还取决于**大小**：

    - **物化 P = b**：b 的大小是 100，和 top view a 一样大。原来查 b、c、f 都用 a（代价 100），现在改用 b，代价还是 100，没有任何视图变便宜，所以 Gain = 0。
    - **物化 C = c**：c 只有 2 行，比 100 小得多。原来查 c（以及它的后代 f）要用 a，代价 100；现在可以用 c，代价 2，Gain 为正。官方答案写的值是 92。

    所以 $\text{Gain}(\{P\}\cup\{\text{top}\},\{\text{top}\})=0<\text{Gain}(\{C\}\cup\{\text{top}\},\{\text{top}\})$，命题不总成立。答 “No” 时**必须给出反例**，并写出两个 Gain 的值。

    说明：如果按 [L12 Slide 13](../lectures/L12-data-warehouse.md#s13) 的定义在这张图上逐视图相加，c 和 f 的代价都从 100 降到 2，得到 $(100-2)\times2=196$；若像课件那样不计最底层视图，则是 98。官方答案写的是 92，这里照录。不管取哪个值，都大于 0，结论 “No” 不变。考场上自己构造反例时，按定义逐视图相加即可。

    ---

    **(c) 答案：Yes**

    **官方答案（照录）**

    > Yes.
    >
    > We can regard "Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in S only.
    >
    > Similarly, we can regard "Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})" as the cost reduction of materializing view x compared with that of materializing the top view and the views in T only.
    >
    > Since S ⊆ T, materializing views in S reduces the cost of accessing views which could be affected by the views in T, we know that Gain({x} ∪ S ∪ {top view}, {top view}) − Gain(S ∪ {top view}, {top view}) ≥ Gain({x} ∪ T ∪ {top view}, {top view}) − Gain(T ∪ {top view}, {top view})

    **解释**：

    **① 左边的差就是贪心算法里的 benefit。** 把两个 Gain 按定义展开，$\text{cost}(u,\{\text{top}\})$ 那一项正好消掉：

    $$
    \text{Gain}(\{x\}\cup S\cup\{\text{top}\},\{\text{top}\})-\text{Gain}(S\cup\{\text{top}\},\{\text{top}\})
    =\text{Gain}(\{x\}\cup S\cup\{\text{top}\},\ S\cup\{\text{top}\})
    $$

    也就是“已经物化了 $S\cup\{\text{top}\}$，再加物化 x 能多省多少”，即 [L12 Slide 24](../lectures/L12-data-warehouse.md#s24) 的 $B(x,S\cup\{\text{top}\})$。右边同理是 $B(x,T\cup\{\text{top}\})$。

    **② 为什么左边 ≥ 右边。** $S\subseteq T$，所以 T 已经物化的视图更多，每个视图在 T 下的代价都不高于在 S 下的代价。这和 (a) 是同一个道理：起点越好，x 能再省的越少。(a) 其实就是 (c) 的“集合版本”（取 $S=\emptyset$、$T=\{A\}$，并把 x 换成整个集合 V）。

    **③ 名字。** 这个性质叫 **次模性 (submodularity)**，即“边际收益递减 (diminishing marginal benefit)”。[L12 Slide 46](../lectures/L12-data-warehouse.md#s46) 说的“贪心解至少是最优解的 0.63 倍”（$1-1/e\approx0.63$），证明依赖的正是 Gain 的单调性和这条次模性。

    ??? info "补充：逐视图的严格证明（可选）"
        记 $c_S(u)=\text{cost}(u,S\cup\{\text{top}\})$，$c_T(u)=\text{cost}(u,T\cup\{\text{top}\})$。因为 $T\cup\{\text{top}\}$ 的选择更多，$c_T(u)\le c_S(u)$。令 $x_u=\lvert x\rvert$（若 x 是 $u$ 的祖先或就是 $u$），否则 $x_u=\infty$。则

        $$
        \text{LHS}=\sum_u\max(0,\ c_S(u)-x_u)\ \ge\ \sum_u\max(0,\ c_T(u)-x_u)=\text{RHS}
        $$

        每一项都满足不等式，求和后仍满足。∎

    **考场标准答法（English）**

    > (a) Yes. Gain(V ∪ {top}, {top}) is the cost reduction of materializing the views in V when only the top view is materialized, while Gain(V ∪ {top, A}, {top, A}) is the cost reduction of materializing V when the top view and view A are already materialized. Since view A has already reduced the costs of some views that could be affected by V, the additional reduction from V can only be smaller or equal. Hence the inequality holds.
    >
    > (b) No. Counterexample: in a lattice with top view a (size 100), its child b (size 100) and b's child c (size 2), let P = b and C = c. Materializing b reduces no cost because b has the same size as the top view, so Gain({b} ∪ {a}, {a}) = 0, while materializing c reduces the costs of c and its descendants, so Gain({c} ∪ {a}, {a}) > 0. Thus Gain(P) < Gain(C).
    >
    > (c) Yes. The left side is the benefit of materializing x given S ∪ {top}, and the right side is the benefit of x given T ∪ {top}. Since S ⊆ T, every view has a cost under T ∪ {top} no larger than under S ∪ {top}, so x can reduce less (or equal) cost given T. This is the submodularity (diminishing marginal benefit) of the Gain function.

!!! warning "易错点"
    - 判断题答 “No” 必须**举反例并给出数值**，只说“不一定”不得分。
    - Gain 是**所有受影响视图**的代价下降之和，不只是被物化的那个视图自己。
    - 父视图虽然能算出更多视图，但如果它和 top view 一样大，物化它毫无收益。
    - (a)、(c) 的方向别记反：已物化的越多（T 比 S 大），再加一个视图的收益**越小**。

---

## Q7 · 图：随机游走距离、节点嵌入与 GCN (25 分) { #q7 }

Q7 的所有小题都基于同一张有向图。(a)–(d) 考 L15、L16 的图相似度，(e) 考 L17 的 GCN。

!!! question "题目（根据参考解答还原）· 公共数据"
    **说明**：2022 原题缺失。图的边由官方答案 (a) 的随机矩阵（每列 = 出发结点）唯一确定；(e) 的邻居集合 $N(\cdot)$ 也与这些边一致。节点嵌入只知道官方答案用到的 5 个，原题应该给出了全部 7 个节点的嵌入。英文措辞是本站补的。

    *[Reconstructed]* Consider the following directed graph with 7 nodes a, b, c, d, e, f and g. The directed edges are

    a → b, a → d, b → c, c → e, d → e, e → g, g → f, f → a.

    ```text
       f ────────► a ────────► b
       ▲           │           │
       │           ▼           ▼
       g           d           c
       ▲           │           │
       │           ▼           │
       └────────── e ◄─────────┘
    ```

    Each node is associated with a 2-dimensional vertex embedding. The embeddings used in the reference answer are:

    | node | a | c | d | e | f |
    |---|---|---|---|---|---|
    | embedding | (0.3, 0.5) | (−0.1, 0.7) | (0.6, 0.5) | (0.9, 0.1) | (0.4, 0.8) |

    (The embeddings of b and g are not shown in the reference answer.)

### (a)–(d) 随机矩阵、hitting time、commute time、节点嵌入距离 { #q7a }
<span id="q7b"></span><span id="q7c"></span><span id="q7d"></span>

<span class="src src-final">历年 Final 2022 Q7(a)–(d)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2020 Q9](final-2020.md#q9)（(b) 小题：PageRank 的随机矩阵）。

!!! info "用到的知识点"
    - [L15 Slide 21 · PageRank 用随机方法 (Stochastic approach)](../lectures/L15-web-databases.md#s21)
    - [L15 Slide 22 · 随机矩阵 (Stochastic matrix)](../lectures/L15-web-databases.md#s22)：**列 = 出发结点，行 = 到达结点**，$M_{ij}=1/\text{out-degree}(j)$，每列之和为 1
    - [L16 Slides 11–12 · 随机游走距离与 Hitting Time](../lectures/L16-graph-advanced.md#s11)：hitting time = 从 a 到 e 的随机路径的**期望长度**
    - [L16 Slide 13 · Commute Time](../lectures/L16-graph-advanced.md#s13)：$\text{CT}(a,e)=H(a,e)+H(e,a)$
    - [L16 Slide 15 · 节点嵌入距离 (Vertex Embedding Distance)](../lectures/L16-graph-advanced.md#s15)：两个嵌入向量的欧氏距离

!!! question "题目（根据参考解答还原）"
    *[Reconstructed]* Using the graph and the embeddings above:

    (a) What is the stochastic matrix of this graph?

    (b) What is the hitting time from node a to node e?

    (c) What is the commute time between node a and node e?

    (d) What is the vertex embedding distance between node a and node e?

??? success "分步解析与答案"
    **官方答案（照录）**

    **(a)** Stochastic matrix（行 = 到达，列 = 出发）

    $$
    \begin{array}{c|ccccccc}
     & a & b & c & d & e & f & g\\\hline
    a & 0 & 0 & 0 & 0 & 0 & 1 & 0\\
    b & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    c & 0 & 1 & 0 & 0 & 0 & 0 & 0\\
    d & 0.5 & 0 & 0 & 0 & 0 & 0 & 0\\
    e & 0 & 0 & 1 & 1 & 0 & 0 & 0\\
    f & 0 & 0 & 0 & 0 & 0 & 0 & 1\\
    g & 0 & 0 & 0 & 0 & 1 & 0 & 0
    \end{array}
    $$

    **(b)** Hitting time = (3+2)/2 = 2.5

    **(c)** Hitting time from node a to node e = 2.5；Hitting time from node e to node a = 3；Commute time = 2.5 + 3 = 5.5

    **(d)** Vertex embedding distance between node a and node e $=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=0.721110$

    ---

    **(a) 怎样按列构造随机矩阵**

    [L15 Slide 22](../lectures/L15-web-databases.md#s22) 的约定：第 $j$ 列描述“站在结点 $j$ 时，下一步走到各结点的概率”。若 $j$ 有一条边指向 $i$，则 $M_{ij}=\dfrac{1}{\text{out-degree}(j)}$，否则为 0。

    | 出发结点 $j$ | 出边 | 出度 | 第 $j$ 列的非零元素 |
    |---|---|---|---|
    | a | a → b，a → d | 2 | b 行 0.5，d 行 0.5 |
    | b | b → c | 1 | c 行 1 |
    | c | c → e | 1 | e 行 1 |
    | d | d → e | 1 | e 行 1 |
    | e | e → g | 1 | g 行 1 |
    | f | f → a | 1 | a 行 1 |
    | g | g → f | 1 | f 行 1 |

    检查：每一**列**之和都是 1（a 列 $0.5+0.5$，其余各列只有一个 1）。行和没有要求，例如 e 行之和是 2。

    **(b) Hitting time from a to e**

    [L16 Slides 11–12](../lectures/L16-graph-advanced.md#s11) 的定义：hitting time 是从 a 出发、沿随机路径第一次到达 e 的**期望长度**。有向图只能顺着箭头走，每条出边的概率是 $1/\text{out-degree}$（出度的倒数）。

    从 a 出发，第一步各以 $\frac12$ 的概率走到 b 或 d：

    | 随机路径 | 概率 | 长度 |
    |---|---|---|
    | a → b → c → e | $\frac12\times1\times1=\frac12$ | 3 |
    | a → d → e | $\frac12\times1=\frac12$ | 2 |

    $$
    H(a,e)=\frac12\times3+\frac12\times2=\frac{3+2}{2}=2.5
    $$

    **(c) Commute time**

    先算反方向 $H(e,a)$。e 只有一条出边 e → g，g 只有 g → f，f 只有 f → a，所以只有一条路径 e → g → f → a，概率 1，长度 3：$H(e,a)=3$。

    [L16 Slide 13](../lectures/L16-graph-advanced.md#s13)：commute time 是两个方向的 hitting time 之和：

    $$
    \text{CT}(a,e)=H(a,e)+H(e,a)=2.5+3=5.5
    $$

    有向图里两个方向的 hitting time 一般不相等（这里 2.5 ≠ 3），所以 commute time 必须分别算再相加，不能直接乘 2。

    补充：本图从 a 到 e、从 e 到 a 的途中都不会绕圈（b、c、d、g、f 都只有一条出边，且不会回到起点），所以按马尔可夫链的严格定义算出的期望步数也是 2.5 和 3，与课件的简化定义一致。

    **(d) 节点嵌入距离**

    [L16 Slide 15](../lectures/L16-graph-advanced.md#s15)：每个结点对应一个嵌入向量，用两个向量的欧氏距离衡量相似度。$x_a=(0.3,0.5)$，$x_e=(0.9,0.1)$：

    $$
    \text{dist}(a,e)=\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}=\sqrt{0.36+0.16}=\sqrt{0.52}=0.721110
    $$

    **考场标准答法（English）**

    > (a) The stochastic matrix M is defined by $M_{ij}=1/\text{out-degree}(j)$ if node j links to node i, and 0 otherwise (columns = from, rows = to). (Give the 7 × 7 matrix.) Each column sums to 1.
    >
    > (b) The hitting time from a to e is the expected length of a random path from a to e. There are two random paths, a→b→c→e (probability 1/2, length 3) and a→d→e (probability 1/2, length 2). Hitting time = (3 + 2)/2 = 2.5.
    >
    > (c) The only random path from e to a is e→g→f→a (length 3), so the hitting time from e to a is 3. Commute time = hitting time(a, e) + hitting time(e, a) = 2.5 + 3 = 5.5.
    >
    > (d) Vertex embedding distance = $\sqrt{(0.3-0.9)^2+(0.5-0.1)^2}$ = 0.721110.

!!! warning "易错点"
    - 随机矩阵**按列**填：列 = 出发、行 = 到达，每列之和为 1。HITS 的邻接矩阵是“行 = 出发”，别混。
    - 有向图只能沿箭头走：从 e 回到 a 只能走 e → g → f → a，不能走 e → d → a。
    - hitting time 是**加权**平均：每条路径的概率是沿途各步 $1/\text{out-degree}$ 的乘积。
    - 嵌入距离最后要**开根号**：0.52 是距离的平方。

### (e) 一层 GCN 后的新嵌入与距离 { #q7e }

<span class="src src-final">历年 Final 2022 Q7(e)</span> <span class="ans ans-official">有官方解答</span>

!!! info "用到的知识点"
    - [L17 Slide 26 · 两个操作：聚合 A(l) 与更新 U(l)](../lectures/L17-gnn.md#s26)
    - [L17 Slide 27 · 以节点 a 为例：消息 → 聚合 → 更新的通用框架](../lectures/L17-gnn.md#s27)：$\text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\})$
    - [L17 Slide 32 · GCN：按度数归一化的加权求和](../lectures/L17-gnn.md#s32)：$M^{(l)}=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$，$U^{(l)}=\sigma(\text{agg}_a^{(l)})$
    - [L17 Slides 34–35 · GCN 的权重固定、对自己没有权重](../lectures/L17-gnn.md#s34)
    - [L17 Slide 37 · 在 GCN 公式上标出两点差别](../lectures/L17-gnn.md#s37)：考虑 a 的所有邻居，但**不包括 a 自己**
    - [L16 Slide 15 · 节点嵌入距离](../lectures/L16-graph-advanced.md#s15)
    - [L10 Slide 15 · Sigmoid 函数](../lectures/L10-neural-network.md#s15)

!!! question "题目（根据参考解答还原）"
    *[Reconstructed]* (e) Consider one layer of the graph convolution network (GCN) model learnt in class, with the learnable parameter

    $$
    W^{(l)}=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}
    $$

    and the sigmoid function $\sigma$ in the update operation. The embeddings above are the embeddings of layer $l-1$.

    (i) What are the new embeddings of node a and node e after this layer?

    (ii) What is the vertex embedding distance between node a and node e after this layer?

    （$W^{(l)}$、sigmoid 和 GCN 公式取自官方答案，确定；原题措辞未知。）

??? success "分步解析与答案"
    **官方答案（照录）**

    **(i)** N(a) = {f}，N(c) = {b}，N(d) = {a}，N(e) = {c, d}，N(f) = {g}

    The following shows the details of the graph convolution network model. Consider the aggregation operation.

    $$
    \text{agg}_a^{(l)}=A^{(l)}(\{M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})\mid j\in N(a)\}),\qquad
    A^{(l)}=\sum_{j\in N(a)}M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})
    $$

    $$
    M^{(l)}(x_j^{(l-1)},x_a^{(l-1)})=\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
    $$

    It could be simplified as follows.

    $$
    \text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}\,W^{(l)}x_j^{(l-1)}
    $$

    Consider the update operation: $x_a^{(l)}=U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})$，$U^{(l)}(x_a^{(l-1)},\text{agg}_a^{(l)})=\sigma(\text{agg}_a^{(l)})$. It could be simplified as $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$.

    Node a：$\text{agg}_a^{(l)}=\begin{bmatrix}0.44\\0.4\end{bmatrix}$，$x_a^{(l)}=\begin{bmatrix}0.608259\\0.598688\end{bmatrix}$

    Node e：$\text{agg}_e^{(l)}=\begin{bmatrix}0.459619\\0.395980\end{bmatrix}$，$x_e^{(l)}=\begin{bmatrix}0.612924\\0.597721\end{bmatrix}$

    **(ii)** Vertex embedding distance $=\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}=0.004764$

    ---

    !!! note "前置知识：矩阵乘向量"
        $2\times2$ 矩阵乘 2 维列向量：结果的第 $i$ 个分量 = 矩阵第 $i$ **行**与向量的点积。

        $$
        \begin{bmatrix}p&q\\r&s\end{bmatrix}\begin{bmatrix}x\\y\end{bmatrix}=\begin{bmatrix}px+qy\\rx+sy\end{bmatrix}
        $$

    **Step 1：确定邻居集合 $N(\cdot)$**

    官方答案在有向图上取**指向该结点的结点**（入邻居）作为邻居，GCN 的消息就是沿着边的方向传进来的：

    | 结点 | 指向它的边 | $N(\cdot)$ | $\lvert N(\cdot)\rvert$ |
    |---|---|---|---|
    | a | f → a | {f} | 1 |
    | c | b → c | {b} | 1 |
    | d | a → d | {a} | 1 |
    | e | c → e，d → e | {c, d} | 2 |
    | f | g → f | {g} | 1 |

    算 a 需要 $\lvert N(f)\rvert$，算 e 需要 $\lvert N(c)\rvert$、$\lvert N(d)\rvert$，所以官方答案把这 5 个集合都列了出来。

    **Step 2：节点 a**

    $N(a)=\{f\}$，系数 $\dfrac{1}{\sqrt{\lvert N(f)\rvert\times\lvert N(a)\rvert}}=\dfrac{1}{\sqrt{1\times1}}=1$。

    $$
    W^{(l)}x_f=\begin{bmatrix}0.1&0.5\\0.4&0.3\end{bmatrix}\begin{bmatrix}0.4\\0.8\end{bmatrix}
    =\begin{bmatrix}0.1\times0.4+0.5\times0.8\\0.4\times0.4+0.3\times0.8\end{bmatrix}
    =\begin{bmatrix}0.04+0.4\\0.16+0.24\end{bmatrix}=\begin{bmatrix}0.44\\0.4\end{bmatrix}
    $$

    所以 $\text{agg}_a^{(l)}=(0.44,0.4)$。sigmoid 逐分量计算：

    $$
    \sigma(0.44)=\frac{1}{1+e^{-0.44}}=\frac{1}{1+0.644036}=0.608259,\qquad
    \sigma(0.4)=\frac{1}{1+e^{-0.4}}=\frac{1}{1+0.670320}=0.598688
    $$

    $$
    x_a^{(l)}=\begin{bmatrix}0.608259\\0.598688\end{bmatrix}
    $$

    a 自己的旧嵌入 $x_a^{(l-1)}=(0.3,0.5)$ 完全没有用到：GCN 的更新只用 $\sigma(\text{agg})$，求和也不含 a 自己（[L17 Slide 37](../lectures/L17-gnn.md#s37)）。

    **Step 3：节点 e**

    $N(e)=\{c,d\}$，$\lvert N(e)\rvert=2$，$\lvert N(c)\rvert=\lvert N(d)\rvert=1$，两个系数都是 $\dfrac{1}{\sqrt{1\times2}}=\dfrac{1}{\sqrt2}=0.707107$。

    $$
    W^{(l)}x_c=\begin{bmatrix}0.1\times(-0.1)+0.5\times0.7\\0.4\times(-0.1)+0.3\times0.7\end{bmatrix}=\begin{bmatrix}-0.01+0.35\\-0.04+0.21\end{bmatrix}=\begin{bmatrix}0.34\\0.17\end{bmatrix}
    $$

    $$
    W^{(l)}x_d=\begin{bmatrix}0.1\times0.6+0.5\times0.5\\0.4\times0.6+0.3\times0.5\end{bmatrix}=\begin{bmatrix}0.06+0.25\\0.24+0.15\end{bmatrix}=\begin{bmatrix}0.31\\0.39\end{bmatrix}
    $$

    $$
    \text{agg}_e^{(l)}=\frac{1}{\sqrt2}\begin{bmatrix}0.34\\0.17\end{bmatrix}+\frac{1}{\sqrt2}\begin{bmatrix}0.31\\0.39\end{bmatrix}=\frac{1}{\sqrt2}\begin{bmatrix}0.65\\0.56\end{bmatrix}=\begin{bmatrix}0.459619\\0.395980\end{bmatrix}
    $$

    $$
    \sigma(0.459619)=\frac{1}{1+0.631524}=0.612924,\qquad
    \sigma(0.395980)=\frac{1}{1+0.673020}=0.597721
    $$

    $$
    x_e^{(l)}=\begin{bmatrix}0.612924\\0.597721\end{bmatrix}
    $$

    **Step 4：(ii) 新的距离**

    $$
    \begin{aligned}
    \text{dist}(a,e)&=\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}\\
    &=\sqrt{(-0.004665)^2+(0.000967)^2}=\sqrt{0.00002176+0.00000094}\\
    &=\sqrt{0.00002270}\approx0.004764
    \end{aligned}
    $$

    **直观理解**：GCN 之前 a、e 的距离是 0.721110（(d) 小题），一层 GCN 之后只有 0.004764。原因是聚合后的值都落在 0.4–0.46 附近，sigmoid 在 0 附近接近线性且会压缩差异，两个结点的新嵌入几乎重合。

    **考场标准答法（English）**

    > In GCN, $\text{agg}_a^{(l)}=\sum_{j\in N(a)}\frac{1}{\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}}W^{(l)}x_j^{(l-1)}$ and $x_a^{(l)}=\sigma(\text{agg}_a^{(l)})$, where N(v) is the set of nodes with an edge pointing to v. Here N(a) = {f}, N(e) = {c, d}, N(c) = {b}, N(d) = {a}, N(f) = {g}.
    >
    > Node a: $\text{agg}_a^{(l)}=\frac{1}{\sqrt{1\times1}}W^{(l)}x_f=(0.44,0.4)$, so $x_a^{(l)}=\sigma(0.44,0.4)=(0.608259,0.598688)$.
    >
    > Node e: $\text{agg}_e^{(l)}=\frac{1}{\sqrt{1\times2}}W^{(l)}x_c+\frac{1}{\sqrt{1\times2}}W^{(l)}x_d=(0.459619,0.395980)$, so $x_e^{(l)}=(0.612924,0.597721)$.
    >
    > (ii) Distance = $\sqrt{(0.608259-0.612924)^2+(0.598688-0.597721)^2}$ = 0.004764.

!!! warning "易错点"
    - 有向图上 $N(v)$ 取**指向 v 的结点**：$N(a)=\{f\}$，不是 $\{b,d\}$。
    - 归一化系数要用**两个**结点的邻居数并开根号：$\sqrt{\lvert N(j)\rvert\times\lvert N(a)\rvert}$。
    - 本课程的 GCN **不包括结点自己**（没有自环），更新时也不用 $x_a^{(l-1)}$。
    - $x_c$ 的第一个分量是 **−0.1**，矩阵乘法时注意负号。
    - sigmoid 逐分量作用，结果仍是二维向量。

---

## Q8 · Skyline 与数据流上的 Hoeffding 树 (25 分) { #q8 }

Q8 由两个互不相关的小题组成：(a) skyline，(b) 数据流分类。参考解答没有给出各小题的分值。

### (a) Skyline { #q8a }

<span class="src src-final">历年 Final 2022 Q8(a)</span> <span class="ans ans-official">有官方解答</span>

类似题：[Final 2019 Q7(a)](final-2019.md#q7a)（从散点图读出 skyline，越大越好，答案 {b, d, k}）、[Final 2019 Q6](final-2019.md#q6)（全空间与子空间 skyline）、[Final 2020 Q10](final-2020.md#q10)（支配图）。

!!! info "用到的知识点"
    - [L19 Slide 5 · 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式](../lectures/L19-advanced-topics.md#s5)：2026 课件只在这一页点到 skyline，讲义页补充了支配 (dominance)、skyline 的定义和求法

!!! question "题目（根据参考解答还原）"
    **说明**：2022 原题缺失，官方答案只有一行 “Skyline = {b, d, k, q}”，**原题的数据（点的坐标、偏好方向）完全无法还原**。可以确定的只有：题目给了一组用字母标记的点（至少包括 b、d、k、q，所以大概有 17 个以上的点），要求求出 skyline。

    推测（未证实）：2019 Q7(a) 是一张 13 个点（a–n，没有 j）的散点图，“larger is better”，答案 {b, d, k}。2022 的答案多了 q，可能是在类似的图上增加了点。可以先做 [Final 2019 Q7(a)](final-2019.md#q7a) 练习同类题。

??? success "分步解析与答案"
    **官方答案（照录）**：Skyline = {b, d, k, q}

    官方答案没有写步骤。下面说明这类题的标准解法，考场上可以照着写。

    **定义**（以“越大越好”为例）：点 $p$ **支配 (dominates)** 点 $q$，当且仅当 $p$ 在**每一维都不比 $q$ 差**，并且**至少有一维严格比 $q$ 好**。**Skyline** 是所有**不被任何其他点支配**的点组成的集合。若题目规定 “a smaller value is more preferable”，把“好”理解成“小”即可。

    **手算方法（二维）**：

    1. 先看题目的偏好方向（越大越好还是越小越好）。
    2. 把点按 x 从“好”到“差”排序（越大越好就是从大到小）；x 相同时按 y 从好到差排。
    3. 依次扫描，记录目前见过的最好的 y。一个点的 y **严格好于**目前的最好值，它就进入 skyline，并更新最好值；否则它被前面的某个点支配，淘汰。
    4. 最后对每个被淘汰的点写出是谁支配了它，对每个 skyline 点说明没有点能支配它。

    从散点图上看，越大越好时 skyline 是**右上方的“阶梯边界”**，越小越好时是**左下方**的阶梯边界。官方答案中的 b、d、k、q 就是这条阶梯上的点。

    **考场标准答法（English）**

    > A point p dominates a point q if p is no worse than q in every dimension and strictly better than q in at least one dimension. The skyline consists of all points that are not dominated by any other point. (For each non-skyline point, name a point that dominates it.) Skyline = {b, d, k, q}.

!!! warning "易错点"
    - 先确认偏好方向：2019 Q7(a) 是 larger is better，2019 Q6 是 smaller is better。
    - 两个完全相同的点互不支配（缺少“至少一维严格更好”）。
    - 只写集合可能拿不到满分，最好简要说明被排除的点被谁支配。

### (b) Hoeffding 树：ε、分裂条件与信息增益 { #q8b }

<span class="src src-final">历年 Final 2022 Q8(b)</span> <span class="ans ans-official">有官方解答</span>

历年同题：[Final 2019 Q7(b)](final-2019.md#q7b)。题目数据与官方解答和本题完全相同。相关练习：[2026 课堂练习（11 Nov）· 用计数器表示 Info(T_black)](../lectures/L14-other-data-stream.md#EX26-11Nov-1)。

!!! info "用到的知识点"
    - [L08 Slide 10 · 熵的定义](../lectures/L08-classification.md#s10)：$\text{Info}(T)=-\sum_j p_j\log_2 p_j$
    - [L08 Slide 12 · 根节点：Info(T) 与属性 Race 的信息增益](../lectures/L08-classification.md#s12)：$\text{Gain}(A,T)=\text{Info}(T)-\text{Info}(A,T)$，本题的计算格式与这一页完全相同
    - [L14 Slide 9 · 每个叶节点的存储：计数器 n(属性, 取值, 类别)](../lectures/L14-other-data-stream.md#s9)：新数据到来只需把对应计数器加 1
    - [L14 Slides 11–12 · 只读一部分数据时，估计的增益可能选错属性](../lectures/L14-other-data-stream.md#s11)
    - [L14 Slide 14 · Hoeffding Tree Algorithm：分裂条件](../lectures/L14-other-data-stream.md#s14)：$\text{Gain}(A,T)-\text{Gain}(B,T)>\epsilon$
    - [L14 Slide 15 · ε 的公式与 R = log c](../lectures/L14-other-data-stream.md#s15)：$\epsilon=\sqrt{\frac{R^2\ln(1/\delta)}{2N}}$
    - [L14 Slides 16–20 · 算法伪代码](../lectures/L14-other-data-stream.md#s16)

!!! question "题目（根据参考解答还原）"
    **说明**：2022 题目卷缺失。2022 官方解答与 Final 2019 Q7(b) 的官方解答**逐字逐数相同**（N = 120，δ = 0.1，Race 的计数 15/55、40/10，Income 的增益 0.177507），所以下面给出 **Final 2019 Q7(b) 的英文原题**。

    (b) Consider a classification over a data stream where each incoming record has 3 input attributes, namely "Race", "Income" and "Child", and 1 target attribute "Insurance". The goal is to build an ID3 decision tree over this data stream. We learnt in class that the data stream algorithm called "Hoeffding Tree Algorithm" stores the following variables starting from the beginning. Assume that up to the current moment, there is no node splitting in the decision tree. That is, there is only one root node in the tree at this moment.

    ```text
    n(Race, black, yes) = 14
    n(Race, black, no) = 55
    n(Race, white, yes) = 40
    n(Race, white, no) = 10
    n(Income, high, yes) = 49
    n(Income, high, no) = 30
    n(Income, low, yes) = 5
    n(Income, low, no) = 35
    n(child, yes, yes) = 29
    n(child, yes, no) = 10
    n(child, no, yes) = 25
    n(child, no, no) = 55
    ```

    Note that variable "n(Race, black, yes)" denotes the total number of records where "Race" = "black" and "Insurance" = "yes". The other variables have similar meanings.

    Next, we have a new coming record r with (Race, Income, Child, Insurance) = (black, high, yes, yes). We have to update the above variables. Based on the updated variables, we need to determine whether we need to perform a splitting operation on the root node or not. Besides, we know that the splitting condition is related to an error ε which could be computed based on the following formula.

    $$
    \varepsilon=\sqrt{\frac{\ln(1/\delta)}{2N}}
    $$

    where N is the total number of records read and δ is a user parameter. Let δ = 0.1. In this formula, "ln(·)" refers to a natural logarithm (with base equal to 2.718). But, the logarithm used in the ID3 decision tree has the base equal to 2.

    (i) What is the value of ε? Please show the answer up to 6 decimal places.

    (ii) Please state the condition such that if this condition is satisfied, we know we need to perform this splitting operation.

    (iii) Find the information gain of attribute "Race" based on the updated variables. Please show your steps and each answer up to 6 decimal places.

    (iv) You are given that the information gain of attribute "Income" and the information gain of attribute "Child" computed based on the updated variables are 0.1775 and 0.1272, respectively. Please state whether we need to perform this splitting operation and explain it.

??? success "分步解析与答案"
    **官方答案（照录）**

    **(i)** $\epsilon=\sqrt{\dfrac{\ln(1/\delta)}{2N}}=\sqrt{\dfrac{\ln(1/0.1)}{2\cdot120}}=0.097950$

    **(ii)** Let A be the attribute where the information gain of this attribute calculated based on the updated variables, says Gain(A), is the greatest. Let B be the attribute where the information gain of this attribute calculated based on the updated variables, says Gain(B), is the second greatest. The condition is "Gain(A) − Gain(B) > ε".

    **(iii)**

    $$
    \begin{aligned}
    \text{Info}(T)&=-(55/120)\log(55/120)-(65/120)\log(65/120)=0.994985\\
    \text{Info}(T_{black})&=-(15/70)\log(15/70)-(55/70)\log(55/70)=0.749595\\
    \text{Info}(T_{white})&=-(40/50)\log(40/50)-(10/50)\log(10/50)=0.721928\\
    \text{Info}(\text{Race},T)&=(70/120)\,\text{Info}(T_{black})+(50/120)\,\text{Info}(T_{white})=0.738067\\
    \text{Gain}(\text{Race},T)&=0.994985-0.738067=0.256918
    \end{aligned}
    $$

    **(iv)** Attribute Race has the greatest Gain (0.256918). We call this attribute as A. Attribute Income has the second greatest Gain (0.177507). We call this attribute as B.
    Gain(A) − Gain(B) = 0.256918 − 0.177507 = 0.079411 < 0.097950 = ε. Thus, we do not perform any node splitting operation.

    ---

    **Step 0：先更新计数器（官方答案没有单独写，但所有数字都基于更新后的值）**

    新记录 r = (black, high, yes, yes)，类别 Insurance = yes。按 [L14 Slide 9](../lectures/L14-other-data-stream.md#s9)，只需把它对应的三个计数器各加 1：

    | 计数器 | 更新前 | 更新后 |
    |---|---|---|
    | n(Race, black, yes) | 14 | **15** |
    | n(Income, high, yes) | 49 | **50** |
    | n(child, yes, yes) | 29 | **30** |

    其余计数器不变。于是：

    - 总记录数 $N=14+55+40+10+1=120$（更新前是 119）；
    - yes 类共 $15+40=55$ 条，no 类共 $55+10=65$ 条；
    - Race = black 共 $15+55=70$ 条，Race = white 共 $40+10=50$ 条。

    **(i) 计算 ε**

    $$
    \epsilon=\sqrt{\frac{\ln(1/0.1)}{2\times120}}=\sqrt{\frac{\ln10}{240}}=\sqrt{\frac{2.302585}{240}}=\sqrt{0.0095941}=0.097950
    $$

    和课件的关系：[L14 Slide 15](../lectures/L14-other-data-stream.md#s15) 的一般公式是 $\epsilon=\sqrt{\dfrac{R^2\ln(1/\delta)}{2N}}$，$R=\log_2 c$，$c$ 是类别数。本题 Insurance 只有 yes / no 两类，$R=\log_2 2=1$，所以 $R^2$ 可以省略，就是题目给的公式。

    **(ii) 分裂条件**

    [L14 Slide 14](../lectures/L14-other-data-stream.md#s14)：设 A 是信息增益最大的属性，B 是第二大的属性。若 $\text{Gain}(A,T)-\text{Gain}(B,T)>\epsilon$，则以至少 $1-\delta$ 的概率可以断定 A 真的是最好的属性，于是按 A 分裂。

    为什么要比较“最大和第二大的差”：我们只读了数据流的一部分，算出的增益只是估计值，可能选错（[L14 Slides 11–12](../lectures/L14-other-data-stream.md#s11)）。只有领先幅度超过误差范围 ε，才足以说明 A 的领先不是偶然。

    **(iii) 计算 Gain(Race)**

    按 [L08 Slide 12](../lectures/L08-classification.md#s12) 的格式，log 以 2 为底。逐项计算：

    | 比例 $p$ | $\log_2 p$ | $-p\log_2 p$ |
    |---|---|---|
    | $55/120=0.458333$ | $-1.125531$ | 0.515868 |
    | $65/120=0.541667$ | $-0.884523$ | 0.479117 |
    | $15/70=0.214286$ | $-2.222392$ | 0.476227 |
    | $55/70=0.785714$ | $-0.347923$ | 0.273368 |
    | $40/50=0.8$ | $-0.321928$ | 0.257542 |
    | $10/50=0.2$ | $-2.321928$ | 0.464386 |

    $$
    \begin{aligned}
    \text{Info}(T)&=0.515868+0.479117=0.994985\\
    \text{Info}(T_{black})&=0.476227+0.273368=0.749595\\
    \text{Info}(T_{white})&=0.257542+0.464386=0.721928\\
    \text{Info}(\text{Race},T)&=\tfrac{70}{120}\times0.749595+\tfrac{50}{120}\times0.721928=0.437264+0.300803=0.738067\\
    \text{Gain}(\text{Race},T)&=0.994985-0.738067=0.256918
    \end{aligned}
    $$

    **(iv) 是否分裂**

    三个属性的增益：Race 0.256918（最大，记为 A），Income 0.177507（第二大，记为 B），Child 0.1272。

    $$
    \text{Gain}(A)-\text{Gain}(B)=0.256918-0.177507=0.079411<0.097950=\epsilon
    $$

    条件不满足，**不分裂**，继续读入新记录。意思是：Race 目前领先，但领先幅度还在误差范围内，不能确定它真的是最好的属性。

    补充：$N$ 越大，$\epsilon$ 越小。如果各属性的增益保持不变，要 $\epsilon<0.079411$，需要 $N>\dfrac{\ln10}{2\times0.079411^2}\approx182.6$，即大约读到第 183 条记录时就会分裂。

    ??? info "补充：Income、Child 的增益怎么由计数器算出（题目已给出，供练习）"
        更新后 Income：high 共 $50+30=80$ 条（50 yes / 30 no），low 共 $5+35=40$ 条（5 yes / 35 no）。

        $$
        \text{Info}(T_{high})=0.954434,\quad \text{Info}(T_{low})=0.543564,\quad
        \text{Info}(\text{Income},T)=\tfrac{80}{120}\times0.954434+\tfrac{40}{120}\times0.543564=0.817477
        $$

        $\text{Gain}(\text{Income},T)=0.994985-0.817477=0.177507$，就是官方答案 (iv) 用的值（2019 原题给的是 4 位小数 0.1775）。

        更新后 Child：yes 共 $30+10=40$ 条（30 / 10），no 共 $25+55=80$ 条（25 / 55）。$\text{Info}(T_{child=yes})=0.811278$，$\text{Info}(T_{child=no})=0.896038$，$\text{Info}(\text{Child},T)=0.867785$，$\text{Gain}(\text{Child},T)=0.127200$。

    **考场标准答法（English）**

    > After updating the variables with r, N = 120, n(Race, black, yes) = 15, n(Income, high, yes) = 50 and n(child, yes, yes) = 30.
    >
    > (i) ε = sqrt(ln(1/0.1) / (2 × 120)) = 0.097950.
    >
    > (ii) Let A be the attribute with the greatest information gain and B the attribute with the second greatest information gain, both computed from the updated variables. We split the node by A if Gain(A) − Gain(B) > ε.
    >
    > (iii) Info(T) = 0.994985, Info(T_black) = 0.749595, Info(T_white) = 0.721928, Info(Race, T) = (70/120)(0.749595) + (50/120)(0.721928) = 0.738067, so Gain(Race, T) = 0.994985 − 0.738067 = 0.256918.
    >
    > (iv) Race has the greatest gain (A) and Income has the second greatest gain (B). Gain(A) − Gain(B) = 0.256918 − 0.177507 = 0.079411 < ε = 0.097950. Thus, we do not perform the splitting operation.

!!! warning "易错点"
    - **先更新计数器**：N 是 120，不是 119；black-yes 是 15，不是 14。
    - ε 用**自然对数** ln，信息增益用 **log 以 2 为底**，两者不要混。
    - 分裂条件比较的是**最大和第二大增益之差**与 ε，不是拿最大增益直接和 ε 比；不等号是严格的 “>”。
    - 只有两类时 $R=1$。若目标属性有 $c>2$ 类，必须用 $R=\log_2 c$ 代入 [L14 Slide 15](../lectures/L14-other-data-stream.md#s15) 的完整公式。
    - 题目要求 **6 位小数**。

---

## 本卷小结 { #summary }

!!! abstract "2022 卷考点分布与备考提示"
    | 题号 | 章节 | 题型 | 与其他试卷的关系 |
    |---|---|---|---|
    | Q1 | L02 关联规则 | 支持度、置信度、反推数据集 | 与 2020 Q2(b) 同类 |
    | Q2 | L03 FP-tree | FP-growth 全过程 | = 2019 Q2（版本 2） |
    | Q3(a) | L11 RNN | 简答：NN 的独立假设 | ≈ 2020 Q6(d) |
    | Q3(b) | L09 SVM | 标签、二次规划、求最优解 | 与 2020 Q6(a)(b) 同类 |
    | Q4 | L11 GRU | 前向传播计算 | = 2019 Q5 |
    | Q5 | L07 子空间聚类 | 稠密单元、熵、证明链式法则 | = 2020 Q8；(b) = 2026 课堂练习（2 Oct）证明链式法则 |
    | Q6 | L12 数据仓库 | Gain 的性质（判断 + 解释 / 反例） | 新题型 |
    | Q7(a)–(d) | L15、L16 图 | 随机矩阵、hitting / commute time、嵌入距离 | 新题型 |
    | Q7(e) | L17 GNN | GCN 一层计算 | 新题型 |
    | Q8(a) | L19 skyline | 求 skyline | 与 2019 Q7(a) 同类 |
    | Q8(b) | L14 数据流 | Hoeffding 树 | = 2019 Q7(b) |

    - **老题重考非常多**：8 题里有 4 题（Q2、Q4、Q5、Q8(b)）和 2019 / 2020 的题数据完全相同。历年题一定要做熟。
    - **计算题保留足够小数位**：中间结果至少保留 6 位，最后按题目要求（4 位或 6 位）四舍五入。
    - **判断题必须给理由**：答 Yes 要解释，答 No 要举反例并写出数值（Q6）。
