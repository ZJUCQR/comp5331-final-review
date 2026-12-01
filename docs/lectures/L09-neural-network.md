# L09 · 神经网络 (Neural Network)

!!! abstract "历年 Final 考到本章"
    [2019 Q3(a)](../papers/final-2019.md#q3a) · [2020 Q6(a)](../papers/final-2020.md#q6a) · [2020 Q6(c)](../papers/final-2020.md#q6c) · [2022 Q3(a)](../papers/final-2022.md#q3a) · [2022 Q4](../papers/final-2022.md#q4) · [2022 Q7(e)](../papers/final-2022.md#q7e)

## 神经网络的概念与优点 { #sec-1-nn-concepts }

### 神经网络的定义与别名 { #s3 }

![L09 Slide 3](../assets/slides/L09/s003.jpg){ .slide loading=lazy }

!!! tip "考点"
    *A neural network is a computing system made up of simple and highly interconnected processing elements (called neurons).*

### 受大脑启发：神经元与突触权重 { #s4 }

![L09 Slide 4](../assets/slides/L09/s004.jpg){ .slide loading=lazy }

!!! tip "考点"
    *Information processing occurs at many identical and simple processing elements called neurons (units, cells or nodes). Interneuron connection strengths known as synaptic weights are used to store the knowledge.*

### 神经网络的优点：并行处理、容错 { #s5 }

![L09 Slide 5](../assets/slides/L09/s005.jpg){ .slide loading=lazy }

!!! tip "考点"
    "List two advantages of neural network"：

    - *Parallel processing – each neuron operates individually.*
    - *Fault tolerance – if a small number of neurons break down, the whole system is still able to operate with slight degradation in performance.*

## 单个神经元：结构与 net 值 { #sec-1-single-neuron }

### 用神经网络实现 OR 函数：从"黑盒"到单个神经元 { #s6 }
<span id="s7"></span>

![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

??? abstract "查看第 6–7 页原图（逐步展示）"
    ![L09 Slide 6](../assets/slides/L09/s006.jpg){ .slide loading=lazy }
    ![L09 Slide 7](../assets/slides/L09/s007.jpg){ .slide loading=lazy }

### 把神经元拆成 Front 和 Back 两部分 { #s8 }

![L09 Slide 8](../assets/slides/L09/s008.jpg){ .slide loading=lazy }

### Front：加权和 net = w1x1 + w2x2 + b { #s9 }

![L09 Slide 9](../assets/slides/L09/s009.jpg){ .slide loading=lazy }

$$
\text{net}=w_1x_1+w_2x_2+b
$$

### Back：激活函数 (Activation Function) { #s10 }

![L09 Slide 10](../assets/slides/L09/s010.jpg){ .slide loading=lazy }

## 激活函数 { #sec-1-activation-functions }

### 激活函数一览 { #s11 }

![L09 Slide 11](../assets/slides/L09/s011.jpg){ .slide loading=lazy }

Linear Function 是线性的，问 non-linear activation function 时**不算**。

### 阈值函数 / 阶跃函数 / 硬限幅器 { #s12 }

![L09 Slide 12](../assets/slides/L09/s012.jpg){ .slide loading=lazy }

!!! warning "易错点：net 恰好等于 0"
    $\text{net}=0$ 时输出 **1**，不是 0。

### 线性函数（恒等函数） { #s13 }

![L09 Slide 13](../assets/slides/L09/s013.jpg){ .slide loading=lazy }

### ReLU：整流线性单元 { #s14 }

![L09 Slide 14](../assets/slides/L09/s014.jpg){ .slide loading=lazy }

### Sigmoid 函数 { #s15 }

![L09 Slide 15](../assets/slides/L09/s015.jpg){ .slide loading=lazy }

!!! warning "易错点：不要拿 2.718 去算"
    用 `e^x` 键：$\sigma(1)=0.731059\approx$ **0.7311**；用 2.718 算得 0.7310，第 4 位就差了。

!!! tip "考点"
    2019 Final Q3(a)：由 net 算 $y$（4 位小数）；值域 (0, 1)、$\sigma(0)=0.5$。

### tanh 函数（双曲正切） { #s16 }

![L09 Slide 16](../assets/slides/L09/s016.jpg){ .slide loading=lazy }

指数是 $2\,\text{net}$。标签编码成 **1 / −1** 时用（2020 Final Q6）；net 很大时 $y\approx\pm1$，$d-y$ 接近 0 或 $\pm2$，权重大幅更新属正常。

## 单个神经元的学习：OR 例子 { #sec-1-learning-or-example }

### 选定 Sigmoid 激活函数的 OR 神经元 { #s17 }

![L09 Slide 17](../assets/slides/L09/s017.jpg){ .slide loading=lazy }

### 学习规则 (Learning) { #s18 }

![L09 Slide 18](../assets/slides/L09/s018.jpg){ .slide loading=lazy }

每处理一个数据点就更新，再**用新值**处理下一个。

!!! tip "考点（英文标准表述）"
    *Let α be the learning rate. For each training record, we first compute the output y (input forward propagation), and then update the weights and the bias (error backward propagation) by*

    $$
    w_i\leftarrow w_i+\alpha(d-y)x_i,\qquad b\leftarrow b+\alpha(d-y)
    $$

    *where d is the desired output and y is the output of the neural network.*

!!! warning "易错点"
    用 $d-y$（不是 $y-d$）；$b$ 的更新不乘 $x$；算 $y$ 用更新前的值；本课程**不乘**导数因子 $y(1-y)$。

### 训练前的准备：目标列改记为 d { #s19 }

![L09 Slide 19](../assets/slides/L09/s019.jpg){ .slide loading=lazy }

$\alpha=0.8$，初值 $b=w_1=w_2=1$，按 (0,0) → (0,1) → (1,0) → (1,1) 处理；每点 Step 1 Input Forward Propagation（算 $y$）→ Step 2 Error Backward Propagation（更新）。

### 第 1 个数据点 (0, 0)，d = 0 { #s20 }

![L09 Slide 20](../assets/slides/L09/s020.jpg){ .slide loading=lazy }

### 第 2 个数据点 (0, 1)，d = 1 { #s21 }

![L09 Slide 21](../assets/slides/L09/s021.jpg){ .slide loading=lazy }

### 第 3 个数据点 (1, 0)，d = 1 { #s22 }

![L09 Slide 22](../assets/slides/L09/s022.jpg){ .slide loading=lazy }

### 第 4 个数据点 (1, 1)，d = 1 { #s23 }

![L09 Slide 23](../assets/slides/L09/s023.jpg){ .slide loading=lazy }

!!! abstract "第 1 个 epoch 全过程（α = 0.8，数值保留 4 位小数）"
    | 步 | 课件页 | $(x_1,x_2)$ | $d$ | 更新前 $(b,w_1,w_2)$ | net | $y$ | $d-y$ | $\alpha(d-y)$ | 更新后 $(b,w_1,w_2)$ |
    |---|---|---|---|---|---|---|---|---|---|
    | 1 | 20 | (0, 0) | 0 | (1, 1, 1) | 1 | 0.7311 | −0.7311 | −0.5849 | (0.4151, 1, 1) |
    | 2 | 21 | (0, 1) | 1 | (0.4151, 1, 1) | 1.4151 | 0.8046 | 0.1954 | 0.1563 | (0.5714, 1, 1.1563) |
    | 3 | 22 | (1, 0) | 1 | (0.5714, 1, 1.1563) | 1.5714 | 0.8280 | 0.1720 | 0.1376 | (0.7090, 1.1376, 1.1563) |
    | 4 | 23 | (1, 1) | 1 | (0.7090, 1.1376, 1.1563) | 3.0029 | 0.9527 | 0.0473 | 0.0378 | (0.7468, 1.1754, 1.1941) |

    每步把 $y$、新权重取 4 位小数再往下算（与 2019 Final 官方答案逐位一致）。

### 一个 epoch 的概念 { #s24 }

![L09 Slide 24](../assets/slides/L09/s024.jpg){ .slide loading=lazy }

!!! tip "考点"
    *When we have processed all data points in the whole dataset (e.g., 4 data points), we say that we have processed the dataset in one epoch.*

### 第 2 个 epoch 的第 1 个数据点 (0, 0) { #s25 }

![L09 Slide 25](../assets/slides/L09/s025.jpg){ .slide loading=lazy }

net = 0.7468，$y=0.6785$，$\alpha(d-y)=-0.5428$ → $(b,w_1,w_2)=(0.2040,1.1754,1.1941)$。

### 停止条件 (Stopping Condition) { #s26 }

![L09 Slide 26](../assets/slides/L09/s026.jpg){ .slide loading=lazy }

### ✍️ 练习 · 2026 课堂练习 Ex.6 Q1 · 单个神经元学习 AND（阈值函数，α = 0.5） { #EX26-28Oct-1 }

<span class="src src-ex26">2026 课堂练习 Ex.6 Q1（28 Oct）</span> <span class="ans ans-official">有官方解答</span> 知识点：[Front：加权和 net = w1x1 + w2x2 + b](#s9)、[阈值函数 / 阶跃函数 / 硬限幅器](#s12)、[学习规则 (Learning)](#s18)、[第 1 个数据点 (0, 0)，d = 0](#s20)、[一个 epoch 的概念](#s24)

!!! question "题目（原文）"
    **Q1 Neural Network**

    The following shows the AND function where $x_1$ and $x_2$ are two inputs and y is the output.

    | x1 | x2 | y |
    |---|---|---|
    | 0 | 0 | 0 |
    | 0 | 1 | 0 |
    | 1 | 0 | 0 |
    | 1 | 1 | 1 |

    Consider a neural network containing a single neuron.

    ```text
     input              output
      x1 --w1--\
                 ( Neuron ) ----> y
      x2 --w2--/
    ```

    Initially, we set the values of $w_1$, $w_2$ and b to be 0.1 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.5.

    Suppose we adopt the threshold function as an activation function.

    Please try to train the neural network with five instances by the following inputs in the given sequence.

    1. $(x_1, x_2)$ = (0, 0)
    2. $(x_1, x_2)$ = (0, 1)
    3. $(x_1, x_2)$ = (1, 0)
    4. $(x_1, x_2)$ = (1, 1)
    5. $(x_1, x_2)$ = (0, 0)

    What are the final values of $w_1$, $w_2$ and b after these five instances are processed?

??? success "分步解析与答案"
    - 实例 1 (0,0,0)：net = 0.1 ≥ 0 → y = 1（Incorrect）→ $b=0.1+0.5\times(0-1)=-0.4$，$w_1,w_2$ 不变。
    - 实例 2 (0,1,0)：net = 0.1 − 0.4 = −0.3 → y = 0（Correct），不变。
    - 实例 3 (1,0,0)：net = −0.3 → y = 0（Correct），不变。
    - 实例 4 (1,1,1)：net = 0.1 + 0.1 − 0.4 = −0.2 → y = 0（Incorrect）→ $w_1=w_2=0.1+0.5\times 1=0.6$，$b=-0.4+0.5=0.1$。
    - 实例 5 (0,0,0)：net = 0.1 ≥ 0 → y = 1（Incorrect）→ $b=0.1-0.5=-0.4$，$w_1,w_2$ 不变。

    **2026 老师板书的汇总表（官方答案）**：

    | | $b$ | $w_1$ | $w_2$ |
    |---|---|---|---|
    | 初始 | 0.1 | 0.1 | 0.1 |
    | 处理第 1 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 2 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 3 个输入后 | −0.4 | 0.1 | 0.1 |
    | 处理第 4 个输入后 | 0.1 | 0.6 | 0.6 |
    | 处理第 5 个输入后 | −0.4 | 0.6 | 0.6 |

    **最终答案**：$w_1=0.6,\ w_2=0.6,\ b=-0.4$。

    **考场标准答法（English）**：*Using net = w1·x1 + w2·x2 + b, y = 1 if net ≥ 0 and 0 otherwise, and the updates w_i ← w_i + α(d − y)x_i, b ← b + α(d − y): after instance 1, (b, w1, w2) = (−0.4, 0.1, 0.1); instances 2 and 3 are correct, so nothing changes; after instance 4, (0.1, 0.6, 0.6); after instance 5, (−0.4, 0.6, 0.6). Final values: w1 = 0.6, w2 = 0.6, b = −0.4.*

### ✍️ 练习 · 2026 HW2 Q5(c) · 单个神经元训练（阈值函数，α = 0.6） { #HW26-2-Q5c }

<span class="src src-hw26">2026 HW2 Q5(c)</span> <span class="ans ans-official">有官方解答</span> 知识点：[Front：加权和 net = w1x1 + w2x2 + b](#s9)、[阈值函数 / 阶跃函数 / 硬限幅器](#s12)、[学习规则 (Learning)](#s18)、[训练前的准备：目标列改记为 d](#s19)、[一个 epoch 的概念](#s24)

!!! question "题目（原文）"
    （Q5 的数据表：）

    Consider the following table with three attributes where "No. of Computers" and "No. of Mobile Devices" are input attributes and "Buy_Norton360" is the target attribute. Each tuple corresponds to a customer.

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | No |
    | 0 | 2 | No |
    | 4 | 2 | Yes |
    | 2 | 4 | Yes |

    (c) (i) Rewrite the above table such that values "Yes" and "No" in attribute "Buy_Norton360" are mapped to values 1 and 0, respectively.

    (ii) Consider a neural network containing a single neuron where $x_1$ = "No. of Computers", $x_2$ = "No. of Mobile Devices" and y = "Buy_Norton360".

    ```text
     input              output
      x1 --w1--\
                 ( Neuron ) ----> y
      x2 --w2--/
    ```

    Initially, we set the values of $w_1$, $w_2$ and b to be 0.3 where b is a bias value in the neuron.

    Suppose the learning rate is denoted by α. Let α = 0.6.

    Suppose we adopt the threshold function as an activation function.

    Please try to train the neural network with the following five instances in the given sequence based on the answer in (c)(i).

    1. $(x_1, x_2)$ = (2, 0)
    2. $(x_1, x_2)$ = (0, 2)
    3. $(x_1, x_2)$ = (4, 2)
    4. $(x_1, x_2)$ = (2, 4)
    5. $(x_1, x_2)$ = (2, 0)

    What are the final values of $w_1$, $w_2$ and b after these five instances are read?

??? success "分步解析与答案"
    **(c)(i)** Yes → 1，No → 0（官方答案）：

    | No. of Computers | No. of Mobile Devices | Buy_Norton360 |
    |---|---|---|
    | 2 | 0 | 0 |
    | 0 | 2 | 0 |
    | 4 | 2 | 1 |
    | 2 | 4 | 1 |

    所以五个实例的期望输出 $d$ 依次是 0、0、1、1、0。

    **汇总**：

    | Step | $(x_1,x_2)$ | $d$ | net | $y$ | $d-y$ | 更新后 $(w_1,w_2,b)$ |
    |---|---|---|---|---|---|---|
    | 1 | (2, 0) | 0 | 0.9 | 1 | −1 | (−0.9, 0.3, −0.3) |
    | 2 | (0, 2) | 0 | 0.3 | 1 | −1 | (−0.9, −0.9, −0.9) |
    | 3 | (4, 2) | 1 | −6.3 | 0 | +1 | (1.5, 0.3, −0.3) |
    | 4 | (2, 4) | 1 | 3.9 | 1 | 0 | (1.5, 0.3, −0.3) |
    | 5 | (2, 0) | 0 | 2.7 | 1 | −1 | (0.3, 0.3, −0.9) |

    **最终答案（官方）**：$w_1=0.3,\ w_2=0.3,\ b=-0.9$。

    **考场标准答法（English）**：*After (c)(i), the desired outputs are 0, 0, 1, 1, 0. With net = x1·w1 + x2·w2 + b, y = 1 if net ≥ 0 (else 0), w_i ← w_i + α(d − y)x_i and b ← b + α(d − y): the net values are 0.9, 0.3, −6.3, 3.9, 2.7, and the parameters (b, w1, w2) become (−0.3, −0.9, 0.3), (−0.9, −0.9, −0.9), (−0.3, 1.5, 0.3), (−0.3, 1.5, 0.3), (−0.9, 0.3, 0.3). Final values: w1 = 0.3, w2 = 0.3, b = −0.9.*

## 单个神经元的局限：线性可分 { #sec-1-limitation }

### 局限：只能解决线性可分问题 { #s28 }

![L09 Slide 28](../assets/slides/L09/s028.jpg){ .slide loading=lazy }

单个神经元只能解决线性可分问题：AND、OR 可以，XOR 不能。

!!! tip "考点"
    - "What is the limitation of a neural network with a single neuron?"

        *It can only solve linearly separable problems (e.g., AND and OR). It cannot solve non-linearly separable problems such as XOR, because its decision boundary $w_1x_1+w_2x_2+b=0$ is a straight line.*

    - 给几个点问单个神经元能否完美分类 → 看能否用一条直线分开；不能则需 **MLP**。

## 多层感知机 MLP 与深度学习 { #sec-1-mlp-deep-learning }

### 多层感知机：从一个神经元到多个神经元 { #s29 }
<span id="s30"></span><span id="s31"></span>

![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

??? abstract "查看第 29–31 页原图（逐步展示）"
    ![L09 Slide 29](../assets/slides/L09/s029.jpg){ .slide loading=lazy }
    ![L09 Slide 30](../assets/slides/L09/s030.jpg){ .slide loading=lazy }
    ![L09 Slide 31](../assets/slides/L09/s031.jpg){ .slide loading=lazy }

### MLP 的一般结构：输入层、隐藏层、输出层 { #s32 }

![L09 Slide 32](../assets/slides/L09/s032.jpg){ .slide loading=lazy }

"Hidden"：该层的值在训练数据里**没有期望值**。

!!! tip "考点"
    MLP 三种层；hidden layer 用 rectifier (ReLU)，output layer 用 sigmoid。

### MLP 的优点 { #s33 }

![L09 Slide 33](../assets/slides/L09/s033.jpg){ .slide loading=lazy }

!!! tip "考点"
    "What are the advantages of MLP (compared with a single neuron)?"

    *MLP can solve both linearly separable and non-linearly separable problems. Besides, MLP has been proven to be a universal approximator, i.e., it can model all types of functions y = f(x).*

### 深度网络与深度学习 { #s34 }

![L09 Slide 34](../assets/slides/L09/s034.jpg){ .slide loading=lazy }

!!! tip "考点"
    英文定义：*A neural network with a very large total number of layers is called a deep network. Using a deep network for training and then performing prediction or classification is called deep learning.*

### 为什么深度学习这么流行 { #s35 }

![L09 Slide 35](../assets/slides/L09/s035.jpg){ .slide loading=lazy }

可能原因：① 深度网络与人脑"相似"；② 能解决**不同类型**的问题，如分类 (classification) 和预测/回归 (prediction/regression)。

## MLP 的训练：前向传播与反向传播 { #sec-1-mlp-training }

### 前向与反向的执行顺序：1 个、2 个、3 个神经元 { #s37 }
<span id="s38"></span><span id="s39"></span>

![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

??? abstract "查看第 37–39 页原图（逐步展示）"
    ![L09 Slide 37](../assets/slides/L09/s037.jpg){ .slide loading=lazy }
    ![L09 Slide 38](../assets/slides/L09/s038.jpg){ .slide loading=lazy }
    ![L09 Slide 39](../assets/slides/L09/s039.jpg){ .slide loading=lazy }

- **1 个神经元**（第 37 页）：(1) Step 1 → (2) Step 2，即 OR 例子。
- **2 个神经元串联**（第 38 页）：(1) 左节点 Step 1 → (2) 右节点 Step 1 → (3) 右节点 Step 2 → (4) 左节点 Step 2。
- **2 个隐藏 + 1 个输出**（第 39 页）：(1)(2) 上、下隐藏节点 Step 1 → (3) 输出节点 Step 1 → (4) 输出节点 Step 2 → (5)(6) 上、下隐藏节点 Step 2。

只有输出节点有 $d$；隐藏节点的误差在输出节点更新后用 "optimization" 方法倒推（公式未给，考试不要求算）。

!!! tip "考点"
    - "Describe the two steps of training an MLP"：

        *Step 1 (input forward propagation): based on the input and the current values of the weight and bias variables, we compute the output y. Step 2 (error backward propagation): based on the output y and the desired output d, we compute the error d − y and update the variables.*

    - 顺序题：前向逐层向前（输入 → 输出），反向逐层向后（输出 → 输入）。

### 推广到一般 MLP：逐层前向，逐层反向 { #s40 }

![L09 Slide 40](../assets/slides/L09/s040.jpg){ .slide loading=lazy }

!!! tip "考点"
    *In an MLP, we first perform Step 1 for each node in the hidden layer, and then Step 1 for each node in the output layer. Then we perform Step 2 (with some optimization methods) for each node in the output layer, and finally Step 2 for each node in the hidden layer.*

## 本章知识点速查 { #summary }

| 内容 | 公式 / 定义 |
|---|---|
| net | $\text{net}=\sum_i w_ix_i+b$ |
| 激活函数 | 阈值 $y=1$ iff $\text{net}\ge0$；ReLU $\max(0,\text{net})$；Sigmoid $\frac{1}{1+e^{-\text{net}}}$；tanh $\frac{e^{2\text{net}}-1}{e^{2\text{net}}+1}$ |
| 更新规则 | $w_i\leftarrow w_i+\alpha(d-y)x_i$，$b\leftarrow b+\alpha(d-y)$（不乘 $y(1-y)$） |
| epoch | 所有数据点各处理一次；停止条件例：epoch 数 = 100 |
| MLP | hidden 用 ReLU、output 用 Sigmoid；Step 1 隐藏 → 输出，Step 2 输出 → 隐藏 |

**单个神经元训练题模板**（2019 Final、2020 Final、2026 HW2、EX06）：标签映射（Sigmoid / 阈值 Yes→1, No→0；tanh Yes→1, No→−1）→ 每个实例写当前 $b,w_1,w_2$ → net、$y$（4 位小数）→ 更新 $w_1,w_2,b$ → 用新值处理下一个。
