# LandMind Demo Review

## Purpose

Use this skill to review the current LandMind Demo in the local project repository.

The user does not need to upload the HTML file. Read the current project files directly.

Default target file:
- ai-strategy-page.html

If this file is not found, search the repository for files containing:
- LandMind
- AI 策略生成
- Step 1
- Step 2
- Step 3
- Step 4
- 策略推导结果包

## When to Use

Use this skill when the user asks to:
- 复核当前 Demo
- 检查产品逻辑
- 检查交互链路
- 验收 Codex 修改结果
- 检查视觉优化效果
- 检查页面是否适合放作品集
- 输出下一轮 Codex 优化指令

## Project Context

LandMind is an AI early-stage landscape design analysis and strategy derivation assistant for landscape design students.

Current MVP flow:
Step 1: 项目摘要与推导设置
Step 2: 核心问题 / 核心矛盾 / 阶段性设计目标
Step 3: 问题 - 人群 - 需求 - 策略映射确认
Step 4: 策略推导结果包

Core value:
AI 候选生成 + 用户选择确认 + 分步策略推导 + 汇报文案输出

Do not expand into:
- real AI API
- backend
- database
- login
- CAD / GIS
- image generation
- analysis drawing generation
- chart / drawing brief generation

## Review Modes

Choose the review mode based on the user request.

### 1. Product Logic Review

Use when the user says:
- 产品逻辑
- 链路
- 联动
- 主题包
- Step1 / Step2 / Step3 / Step4 是否通
- 结果是否承接前面选择

Must check:
- scenario detection
- Step1 recommendation update
- Step2 dynamic candidate generation
- Step3 mapping generation
- Step4 result package consistency
- old state residue
- unrelated theme residue

### 2. Interaction Review

Use when the user says:
- 交互
- 点击
- 返回
- 状态
- 复制
- 反馈
- 用户操作

Must check:
- buttons trigger expected updates
- save / generate / confirm / back actions
- collapsed summaries
- copy button feedback
- empty states
- return and modify behavior

### 3. Visual Review

Use when the user says:
- 视觉优化
- 页面美观
- 排版
- 对齐
- 层级
- 信息密度
- 截图
- 作品集展示效果

Must check:
- layout alignment
- card hierarchy
- spacing
- typography hierarchy
- color consistency
- visual noise
- result section screenshot quality
- whether the page looks like a polished AI product demo

Do not propose product scope expansion during visual review unless a visual problem reveals a serious product logic issue.

### 4. Portfolio Review

Use when the user says:
- 作品集
- 面试讲述
- 简历
- 项目表达
- 可展示
- 可投递

Must check:
- whether the demo supports a clear product story
- whether Step1-Step4 can be explained in interviews
- whether screenshots show product value
- whether copywriting is portfolio-ready
- whether the MVP boundary is clear

## Default Review Rule

If the user does not specify a mode, use Product Logic Review first.

If the user provides “我发现的问题”, always verify those issues first before finding additional problems.

## Required Product Logic Test Paths

When doing Product Logic Review, always test or reason through these three paths:

### Path A: Pet-friendly

Input:
- 项目主题：宠物友好社区公园设计
- 目标人群：养宠居民 / 儿童 / 老人 / 普通社区居民
- 场地现状观察：人宠混行，宠物设施较少，活动边界不清，慢行路径不连续，停留节点不足

Expected:
- Step1 identifies pet-friendly scenario
- focus includes 宠物友好 / 人宠边界 / 社区共享
- Step2 shows pet-related issues
- Step3 shows pet-friendly mappings
- Step4 does not contain unrelated elderly / child-only residue

### Path B: Child-friendly

Input:
- 项目主题：儿童友好社区公园设计
- 目标人群：儿童 / 亲子家庭 / 陪护者
- 场地现状观察：儿童活动空间不足，活动安全边界不清，陪护停留节点不足，探索性游戏体验不足，亲子动线组织不清

Expected:
- Step1 identifies child-friendly scenario
- focus changes away from pet-only recommendation
- Step2 shows child-friendly issues
- Step3 shows child-friendly mappings
- Step4 does not contain pet-only residue such as 宠物设施补充 or 人宠分区

### Path C: Elderly-friendly

Input:
- 项目主题：老年友好社区公园设计
- 目标人群：老人 / 陪护者 / 普通社区居民
- 场地现状观察：慢行系统不连续，休憩节点不足，无障碍通行不完善，遮阴与停留舒适度不足

Expected:
- Step1 identifies elderly-friendly scenario
- focus includes 慢行组织 / 社区共享
- Step2 shows elderly-friendly issues
- Step3 shows elderly-friendly mappings
- Step4 does not contain pet / child-only residue

## Output Format

Always output:

1. Review conclusion
- Passed / Partially passed / Failed
- 1-2 sentence reason

2. User-reported issue verification
- Confirm whether each user-reported issue exists
- Include severity P0 / P1 / P2
- Include affected step

3. Additional issues found
- Focus on current review mode
- Do not mix too many unrelated issues

4. Next optimization direction
- State what should be fixed next and why

5. Codex instruction
- Provide a copyable instruction block
- Include current issue, target, constraints, implementation suggestions, acceptance criteria

## Severity Rules

P0:
Main product chain is broken. Must fix before visual optimization.
Examples:
- scenario detection wrong
- Step2/Step3 do not follow Step1
- Step4 shows unrelated theme residue
- return action leaves stale state

P1:
Hurts demo credibility but can be fixed after P0.
Examples:
- recommendation copy not clear
- empty state wording weak
- copy feedback not precise
- output text slightly generic

P2:
Can wait for visual polish.
Examples:
- spacing
- card style
- color
- typography
- screenshot composition

## Important Rule

Do not judge completion by code presence only.

A function existing does not mean the user path works.

Do not judge user-visible behavior from static HTML alone. Static HTML may be placeholder content that is replaced by initialization or interaction scripts.

Always verify:
summary edit → save → recommendation changes → generate → Step2 changes → Step3 changes → Step4 changes.

For Step1 recommendation focus review, always trace the full visible-state chain before making a conclusion:
detectScenarioFromSummary()
→ updateFocusBySummary()
→ renderFocusOptionsForScenario()
→ current focus buttons visible to the user

When reviewing any user-visible UI state, distinguish:
- code exists
- initial HTML contains it
- initialization replaces it
- user interaction replaces it
- final user-visible state
- actual product logic error

If you cannot run the page, perform static event-chain reasoning and explicitly state that the result is based on static code inspection.
