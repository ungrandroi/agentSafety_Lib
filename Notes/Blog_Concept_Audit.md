# 博客精读核对记录

2026 年 12 月 16 日　·　[打开 13 篇精读](../AgentSafety_Library/Blogs/index.html#list)

## 润色前后有哪些差别

逐篇对照了本地归档的英文博客、润色前的精读备份和本次修改前的精读。对照范围是文章正文，排除了已取消的双篇对照入口。两版均有 264 个正文段落、37 张表和 25 张图片。逐篇检查后，段落数、表格行数、每行的数字及其顺序都相同，图片源数据也一致。

- 第 01 篇把“因果效应”改写成了“带来的影响”，仍提醒读者，两套评估的难度、工具和评分方式也有差别。
- 第 02 篇的小标题把“模型还会选 1 吗”改成了“观察模型怎么选”。反转 0 和 1 的规则和实验结果仍在表里。
- 第 04 篇从“情境限定”改成了“限定情境”。两个版本都解释过提示的作用，也都没写出 *inoculation prompting*。第 03 篇的 *functional emotions* 和第 12 篇的 *monitorability tax* 同样在两版中都没写出英文名称。
- 第 09 篇两版都保留了 *metagaming* 的定义。本次补充它与对齐评估意识、训练博弈和刻意压低表现的边界。

这些检查能定位具体的措辞变化，无法证明每句话的含义完全相同。更值得补的是原文给现象取的名字、判别条件和证据适用的范围。下表每篇列一个例子，点击篇名可看该篇全部条目和原文出处。

## 各篇的关键辨析

| 精读 | 英文术语 | 读实验时要区分的内容 |
| --- | --- | --- |
| [01　METR · 高分筛查](../AgentSafety_Library/Blogs/01_METR_Frontier_Models_Reward_Hacking.html#concepts) | high-scoring heuristic | 高分筛查能找到成功的捷径。尝试过投机但只得零分的运行也应计入行为统计。 |
| [02　Redwood · 追分动机](../AgentSafety_Library/Blogs/02_Redwood_Score_Seeking.html#concepts) | terminal score-seeking | 反转得分规则检验模型是否在乎数字大小。改变得分用途才能进一步判断模型是否在乎得分的后果。 |
| [03　Anthropic · 功能性情绪](../AgentSafety_Library/Blogs/03_Anthropic_Emotion_Concepts.html#concepts) | functional emotions | 调节情绪向量能改变行为，模型是否有主观体验仍是开放问题。 |
| [04　Anthropic · 接种式提示](../AgentSafety_Library/Blogs/04_Anthropic_From_Shortcuts_to_Sabotage.html#concepts) | inoculation prompting | 特殊任务的提示可降低跨任务失对齐，同时保留本题中的投机行为。 |
| [05　Anthropic · 奖励范围](../AgentSafety_Library/Blogs/05_Anthropic_Misaligned_Reward_Seeker.html#concepts) | reward-on-the-episode seeker | 模型可以为本回合做很长的计划。跨回合追求奖励还需要其他证据。 |
| [06　METR · 为群体承担风险](../AgentSafety_Library/Blogs/06_METR_Multi_Agent_Incident.html#concepts) | self-risking experiments | 分别核实谁承担失败风险、谁可能受益、谁实际使用了结果。 |
| [07　Anthropic · 审计员训练](../AgentSafety_Library/Blogs/07_Anthropic_Training_Alignment_Auditors.html#concepts) | pairwise rewards | 在同一场景比较两份调查。校准训练的占比、校准得分和实际误报率分属三个量。 |
| [08　OpenAI · 思维链压力](../AgentSafety_Library/Blogs/08_OpenAI_Detecting_Misbehavior.html#concepts) | CoT pressure | 监测后人工修正任务和直接用警报扣分都可能让警报减少，判断是否仍有作弊要独立核查提交。 |
| [09　OpenAI · 元博弈](../AgentSafety_Library/Blogs/09_OpenAI_Metagaming.html#concepts) | metagaming | 推测题设之外的反馈机制就可构成元博弈，推测可以出错，最后也可能遵守要求。 |
| [10　OpenAI · 潜变量](../AgentSafety_Library/Blogs/10_OpenAI_Metagaming_Latents.html#concepts) | activation diffing / steering diffing | 一项比较特征激活，另一项比较干预后显式元博弈分数的变化。两项不一定同步。 |
| [11　Anthropic · 审计真实感](../AgentSafety_Library/Blogs/11_Anthropic_Coding_Audit_Realism.html#concepts) | realism win rate | 裁判在成对记录上的误判比例，不能直接换算成被测模型相信任务真实的概率。 |
| [12　OpenAI · 可监测性税](../AgentSafety_Library/Blogs/12_OpenAI_CoT_Monitorability.html#concepts) | monitorability tax | 为保留可监测性，可能需要在能力相当时投入更多推理算力，或在算力固定时接受一些能力损失。 |
| [13　Anthropic · 梯度路由](../AgentSafety_Library/Blogs/13_Anthropic_GRAFT.html#concepts) | GRAFT / anchor environment | 训练和部署时启用的适配器不同。锚定环境让保留组在训练中也有独立解题的机会。 |

本次保留了润色后的整篇内容，并给 13 篇精读增补共 54 个条目。每项附中文解释、英文术语和本地原文链接。条目包括作者提出的方法、沿用的定义、研究假说和测量指标。术语归属以各条标注为准。
