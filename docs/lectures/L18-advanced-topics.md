# L18 · 高级专题 (Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b)

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### 关联分析与聚类的进阶问题 { #s2 }

![L18 Slide 2](../assets/slides/L18/s002.jpg){ .slide loading=lazy }

本页列出两个课程主题上值得研究的进阶问题 (Topics)：

- **Association / Frequent Itemset**：*How to represent frequent itemsets? (e.g., maximal frequent itemsets and regular itemsets)* 频繁项集的每个子集也都频繁，所以频繁项集的数量可能非常大，问题是怎样更紧凑地表示它们。
- **Clustering**：*How to perform subspace clustering? (e.g., how to find some interesting subspaces)* 聚类结构可能只出现在部分维度（子空间）上，而子空间的个数随维度指数增长，问题是怎样找出有意思的子空间。

#### 闭频繁项集

**闭频繁项集 (closed)**：频繁，且没有真超集与它 support 相同。

### 分类与数据仓库的进阶问题 { #s3 }

![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }

- **Classification**：*How to train a “group” of classifiers (or ensemble)? (e.g., multi-task learning)* 即怎样训练并组合一组分类器。课件举例 **multi-task learning**（多任务学习），指同时学习多个相关任务，并在任务之间共享部分知识。
- **Data Warehouse**：*How to create the data warehouse over different types of data (e.g., graph data)?* 课上的数据仓库建在关系表上，这里问原始数据是图等其他类型时怎样建立数据仓库。

#### 集成分类器 (ensemble) 与多数投票

集成：训练多个分类器，**多数投票 (majority voting)**。

### 数据流与 Web 数据库的进阶问题 { #s4 }

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

- **Data Streams**：*How to perform new data mining tasks over data streams?* 数据流无限、只能扫描一遍、内存有限，问题是怎样在这些约束下完成新的挖掘任务。
- **Web DB**：*A hot topic (e.g., name ambiguation)* Web 数据库上的热门话题，课件举例 name ambiguation（同名歧义），任务是判断同名的记录分别属于哪个真实的人。

#### 同名歧义 (name ambiguation)

同一名字对应多个真人（板书例 Wei WANG）。

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

- **Decision-Making**：*Pattern-based mining (e.g., skyline and periodic patterns)* 为决策服务的数据挖掘方向是基于模式的挖掘，课件举了两个例子：**skyline** 和 **periodic patterns**（周期模式）。

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### 社交网络与隐私问题 { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

本页起是其他热门方向 (Other Hot Topics)：

- **Social Network**：*How people are connected (e.g., facebook)?* 研究人与人之间怎样连接，如 Facebook 上的好友关系。社交网络可以看成一张图，人是节点，关系是边。
- **Privacy Issues**：*How to protect privacy for data mining?* 怎样在做数据挖掘的同时保护个人隐私。

#### 隐私：去掉姓名还不够

- 去掉 Name 后，Gender、Zipcode、Occupation 组合仍能识别个人（板书 87%）。
- 修改后再发布：Zipcode 11234 → 112\*\*，Occupation → any。

### 图数据与深度学习 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

- **Graph Data**：*How to analyze the graph data in a meaningful way?* 怎样有意义地分析图数据。
- **Deep Learning**：*How to use deep learning in different applications?* 怎样把深度学习用到不同的应用中。后面两页给出两个应用：聊天机器人和看图说话。

### 聊天机器人 (Chatbot) 的定义 { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

**Chatbot（聊天机器人）** 的定义：*A chatbot is a computer program or an artificial intelligence which conducts a conversation.* 即能与人进行对话的计算机程序或人工智能。一轮对话可以看成从一个词序列生成另一个词序列，可用 RNN / LSTM / GRU 这类序列模型建模。

### 看图说话：人类 vs 机器人 { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

**Picture Description**（看图说话，即 image captioning）：给一张图片，生成一句描述它的话。

- **In the past**：只有人 (Human) 能看着越野摩托车的照片说出 “A person riding a motor cycle on a dirt road.”
- **Recently**：机器人 (Robot) 看同一张照片，也能说出同样的句子。

做法：用 CNN 提取图像特征，作为 RNN / LSTM 的初始隐藏状态，再逐词生成描述句。

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 |
|---|---|
| 闭频繁项集 | 频繁，所有真超集 support **严格小于**自己 |
