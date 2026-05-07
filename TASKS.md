# TASKS.md

## 当前项目目标

在 5月5日前，将 LandMind 打造成一个可以写进简历、放进作品集、用于面试讲述的 AI 产品项目初版。

当前阶段不追求完整商业落地，优先完成以下成果：

1. 清晰的项目文档。
2. 明确的 MVP 范围。
3. 完整的用户流程。
4. AI 工作流与 Prompt 模板。
5. 核心页面结构。
6. 可用于 Codex 开发静态 Demo 的任务说明。
7. 可放进简历和作品集的项目表达。

---

## P0 必须完成

> 进展：已完成 `docs/ai-strategy-page.html` AI 策略生成页静态 Demo，并已完成八轮视觉与产品表达优化。第七轮将输出区由"分析图草案预览"转为"图面制作 Brief"；第八轮完成了产品文案、按钮表达、任务卡片结构的全面优化，着重提升信息层次与可落地性。当前已优化 Step 2 核心判断选择，并完成 P0-2 Step 4 推导依据摘要与真实复制文案功能。

### T001 完善项目简报文档

任务目标：
根据 `docs/00_codex_input_brief.md`，整理正式项目简报。

输入文件：
- `docs/00_codex_input_brief.md`

输出文件：
- `docs/01_project_brief.md`

完成标准：
1. 明确项目名称、产品定位、一句话定位。
2. 明确目标用户和核心使用场景。
3. 明确 LandMind 不是完整方案生成工具，而是前期分析与策略生成助手。
4. 语言适合 AI 产品经理作品集，不写成毕业论文。

验收方式：
打开 `docs/01_project_brief.md`，能在 3 分钟内看懂 LandMind 是什么、帮谁、解决什么问题。

不要做什么：
1. 不要新增非 MVP 功能。
2. 不要写成商业融资介绍。
3. 不要声称产品已经上线。

状态：
未开始

---

### T002 完善用户痛点文档

任务目标：
将目标用户的核心痛点整理为产品文档版本。

输入文件：
- `docs/00_codex_input_brief.md`

输出文件：
- `docs/02_user_painpoints.md`

完成标准：
1. 保留五个核心痛点：
   - 不知道该分析什么
   - 分析与策略脱节
   - 人群分析表面化
   - 分析图表达困难
   - 设计理念空泛
2. 每个痛点包含：用户表现、产生原因、产品机会。
3. 语言要产品化，不要只写设计感受。

验收方式：
每个痛点都能对应到一个 LandMind 的 MVP 功能模块。

不要做什么：
1. 不要扩展到泛设计工具痛点。
2. 不要加入不相关人群，比如专业设计院、甲方、施工方。

状态：
未开始

---

### T003 完善 MVP 范围文档

任务目标：
整理 LandMind MVP 的功能范围、核心模块和暂不做功能。

输入文件：
- `docs/00_codex_input_brief.md`

输出文件：
- `docs/03_mvp_scope.md`

完成标准：
1. 明确 5 个 MVP 核心模块：
   - 项目创建与信息输入
   - 场地解读
   - 人群分析
   - 策略生成
   - 图面输出
2. 每个模块包含：功能目的、用户输入、AI 输出、页面承载位置。
3. 明确暂不做功能及原因。
4. 强调 MVP 聚焦“前期分析与策略生成”。

验收方式：
读完后可以直接用于作品集中的“功能架构/MVP取舍”部分。

不要做什么：
1. 不要把植物配置、效果图 Prompt、CAD 自动识别写成 MVP 核心。
2. 不要新增复杂商业功能。
3. 不要扩展到完整景观方案生成。

状态：
未开始

---

### T004 完善用户流程文档

任务目标：
将 LandMind 的核心用户流程整理成可用于原型和作品集展示的流程说明。

输入文件：
- `docs/00_codex_input_brief.md`
- `docs/03_mvp_scope.md`

输出文件：
- `docs/04_user_flow.md`

完成标准：
1. 输出完整主流程：
   进入 LandMind → 创建新项目 → 输入场地信息 → 上传/补充资料 → 选择生成内容 → AI 场地解读 → AI 人群分析 → 核心问题提炼 → 设计理念与策略 → 分析图框架与图面说明 → 下载/复制/二次编辑。
2. 每一步说明用户动作、系统反馈、AI 输出。
3. 标注哪些步骤适合做成页面，哪些适合做成卡片/弹窗/按钮。

验收方式：
该文档能直接指导 `docs/07_page_structure.md` 和后续静态 Demo 开发。

不要做什么：
1. 不要加入登录注册流程。
2. 不要加入教师评审、多人协作等非 MVP 流程。

状态：
未开始

---

### T005 设计 AI 工作流文档

任务目标：
整理 LandMind 的 AI 工作流，说明 AI 如何从结构化输入生成分析内容、问题、策略和图面框架。

输入文件：
- `docs/00_codex_input_brief.md`
- `docs/03_mvp_scope.md`
- `docs/04_user_flow.md`

输出文件：
- `docs/05_ai_workflow.md`

完成标准：
1. 按 5 个模块说明 AI 工作流：
   - 项目信息结构化
   - 场地解读
   - 人群分析
   - 策略生成
   - 图面输出
2. 每个模块包含：输入字段、处理逻辑、输出结果、页面展示方式。
3. 明确 AI 输出不是最终设计结果，而是辅助用户判断和深化。
4. 包含防止输出空泛的约束，例如要求结合场地、人群、问题、图面目的。

验收方式：
该文档能让面试官看出你理解 AI 产品的“输入—处理—输出”逻辑。

不要做什么：
1. 不要写成纯 Prompt 列表。
2. 不要声称接入真实模型 API。
3. 不要让 AI 替代完整设计决策。

状态：
未开始

---

### T006 设计 Prompt 模板文档

任务目标：
为 LandMind 的核心 AI 模块设计 Prompt 模板和输出格式。

输入文件：
- `docs/05_ai_workflow.md`
- `docs/03_mvp_scope.md`

输出文件：
- `docs/06_prompt_templates.md`

完成标准：
1. 至少包含 5 类 Prompt：
   - 项目信息结构化 Prompt
   - 场地解读 Prompt
   - 人群分析 Prompt
   - 核心问题提炼 Prompt
   - 设计策略与分析图框架 Prompt
2. 每个 Prompt 包含：
   - 使用场景
   - 用户输入字段
   - Prompt 模板
   - 固定输出格式
   - 防止空泛输出的限制
3. 输出格式适合页面卡片展示。

验收方式：
这些 Prompt 可以直接用于模拟 LandMind 的 AI 生成结果。

不要做什么：
1. 不要只写一句“请分析场地”。
2. 不要生成过长、不可控的聊天式输出。
3. 不要把效果图 Prompt 作为核心内容。

状态：
未开始

---

### T007 完善页面结构文档

任务目标：
整理 7 个核心页面的信息架构，为后续 Codex 开发静态 Demo 做准备。

输入文件：
- `docs/00_codex_input_brief.md`
- `docs/04_user_flow.md`
- `docs/05_ai_workflow.md`

输出文件：
- `docs/07_page_structure.md`

完成标准：
1. 包含 7 个核心页面：
   - 首页 / 工作台
   - 新建项目页
   - 项目资料输入页
   - AI 场地分析页
   - AI 人群分析页
   - AI 策略生成页
   - 分析图输出页
2. 每个页面包含：
   - 页面目标
   - 核心模块
   - 用户操作
   - AI 输出内容
   - 按钮/交互
   - 页面文案
3. 页面结构要能直接转化为 React + Tailwind 静态 Demo。

验收方式：
Codex 可以基于此文件开发第一版页面，不需要再猜页面内容。

不要做什么：
1. 不要设计复杂后台系统。
2. 不要加入非 MVP 页面。
3. 不要追求商业产品级复杂度。

状态：
未开始

---

### T008 生成静态 Demo 开发任务

任务目标：
将页面结构转化为 Codex 可执行的开发任务，为下一阶段 React + Tailwind Demo 做准备。

输入文件：
- `docs/07_page_structure.md`
- `docs/05_ai_workflow.md`
- `AGENTS.md`

输出文件：
- `TASKS.md`

完成标准：
1. 新增 Demo 开发任务，包含：
   - 创建项目基础结构
   - 实现首页 / 工作台
   - 实现新建项目页
   - 实现项目资料输入页
   - 实现 AI 场地分析页
   - 实现 AI 人群分析页
   - 实现 AI 策略生成页
   - 实现分析图输出页
   - 添加模拟数据
   - 优化作品集截图展示
2. 每个开发任务包含输入文件、输出文件、完成标准和验收方式。
3. 所有开发任务必须明确“不接真实 API”。

验收方式：
后续可以直接让 Codex 按任务编号执行。

不要做什么：
1. 不要立即执行开发。
2. 不要加入数据库、登录、支付。
3. 不要引入复杂后端。

状态：
未开始

---

## P1 应该完成

### T009 整理作品集项目说明

任务目标：
将 LandMind 项目整理成适合作品集展示的项目说明。

输入文件：
- `docs/01_project_brief.md`
- `docs/02_user_painpoints.md`
- `docs/03_mvp_scope.md`
- `docs/05_ai_workflow.md`
- `docs/07_page_structure.md`

输出文件：
- `docs/08_resume_portfolio_notes.md`

完成标准：
1. 包含项目背景、目标用户、核心痛点、产品目标、MVP 功能、用户流程、AI 工作流、项目亮点、个人职责、后续迭代。
2. 语言适合 AI 产品经理作品集。
3. 不夸大开发能力，不伪造上线数据。

验收方式：
内容可以复制到作品集或简历项目页中继续优化。

不要做什么：
1. 不要写成毕业论文。
2. 不要写成商业融资材料。
3. 不要夸大为真实上线产品。

状态：
未开始

---

### T010 创建 Codex 协作模板

任务目标：
完善 templates 目录下的常用协作模板。

输入文件：
- `AGENTS.md`
- `PROJECT_STATUS.md`

输出文件：
- `templates/doc_cleaner_prompt.md`
- `templates/codex_task_prompt.md`
- `templates/daily_status_template.md`
- `templates/portfolio_section_template.md`

完成标准：
1. `doc_cleaner_prompt.md`：用于清理 GPT 输出格式。
2. `codex_task_prompt.md`：用于给 Codex 下达任务。
3. `daily_status_template.md`：用于每日进度同步。
4. `portfolio_section_template.md`：用于整理作品集页面内容。
5. 每个模板都可直接复制使用。

验收方式：
模板内容清楚、短小、可复用。

不要做什么：
1. 不要写得过长。
2. 不要加入和 LandMind 无关的模板。
3. 不要把模板写成复杂流程手册。

状态：
未开始

---

## P2 暂缓完成

### T011 设计 Skills 初稿

任务目标：
为后续高频重复劳动设计 Skills 初稿。

输入文件：
- `templates/doc_cleaner_prompt.md`
- `templates/codex_task_prompt.md`

输出文件：
- `skills/doc-cleaner/SKILL.md`
- `skills/task-breakdown-for-codex/SKILL.md`

完成标准：
1. 只设计两个最必要的 Skill：
   - doc-cleaner
   - task-breakdown-for-codex
2. 每个 Skill 包含作用、使用场景、处理规则、输出格式、禁止事项。
3. 不实际依赖复杂脚本。

验收方式：
确认模板已经重复使用 3-5 次后，再决定是否正式启用 Skills。

不要做什么：
1. 不要一开始就设计太多 Skills。
2. 不要把产品判断类任务做成 Skill。
3. 不要为了自动化而自动化。

状态：
暂缓
