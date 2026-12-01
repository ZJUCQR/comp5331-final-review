# L18 · 高级专题 (Advanced Topics)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(b)](../papers/final-2019.md#q3b)

## 课程主题的前沿问题 (Topics) { #sec-1-course-topic-frontiers }

### 关联分析与聚类的进阶问题 { #s2 }

![L18 Slide 2](../assets/slides/L18/s002.jpg){ .slide loading=lazy }

#### 闭频繁项集

**闭频繁项集 (closed)**：频繁，且没有真超集与它 support 相同。

### 分类与数据仓库的进阶问题 { #s3 }

![L18 Slide 3](../assets/slides/L18/s003.jpg){ .slide loading=lazy }

#### 集成分类器 (ensemble) 与多数投票

集成：训练多个分类器，**多数投票 (majority voting)**。

**多数投票反推**（2019 Final Q3(b)）：income = low 时 Classifier 3 投 Yes，ensemble 预测 No ⇒ Classifier 1、2 **都投 No** ⇒ **child = no**（C1），**gender = female, race = white**（C2）。married 只在 Classifier 3 的 income = high 分支，**无法确定**。

### 数据流与 Web 数据库的进阶问题 { #s4 }

![L18 Slide 4](../assets/slides/L18/s004.jpg){ .slide loading=lazy }

#### 同名歧义 (name ambiguation)

同一名字对应多个真人（板书例 Wei WANG）。

## 决策支持：Skyline 与周期模式 { #sec-1-skyline-periodic }

### 决策 (Decision-Making)：基于模式的挖掘——skyline 与周期模式 { #s5 }

![L18 Slide 5](../assets/slides/L18/s005.jpg){ .slide loading=lazy }

## 其他热门方向 (Other Hot Topics) { #sec-1-other-hot-topics }

### 社交网络与隐私问题 { #s6 }

![L18 Slide 6](../assets/slides/L18/s006.jpg){ .slide loading=lazy }

#### 隐私：去掉姓名还不够

- 去掉 Name 后，Gender、Zipcode、Occupation 组合仍能识别个人（板书 87%）。
- 修改后再发布：Zipcode 11234 → 112\*\*，Occupation → any。

### 图数据与深度学习 { #s7 }

![L18 Slide 7](../assets/slides/L18/s007.jpg){ .slide loading=lazy }

### 聊天机器人 (Chatbot) 的定义 { #s8 }

![L18 Slide 8](../assets/slides/L18/s008.jpg){ .slide loading=lazy }

### 看图说话：人类 vs 机器人 { #s11 }

![L18 Slide 11](../assets/slides/L18/s011.jpg){ .slide loading=lazy }

## 本章知识点速查 { #summary }

| 概念 | 定义 / 公式 |
|---|---|
| 闭频繁项集 | 频繁，所有真超集 support **严格小于**自己 |
