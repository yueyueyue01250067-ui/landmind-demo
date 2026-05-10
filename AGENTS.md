# LandMind Project Instructions

## Project Role

LandMind is an AI early-stage landscape design analysis and strategy derivation assistant for landscape design students.

Current product direction:
- AI candidate generation
- user selection and confirmation
- step-by-step strategy derivation
- report-ready copy output

Current MVP flow:
1. Step 1: 项目摘要与推导设置
2. Step 2: 核心问题 / 核心矛盾 / 阶段性设计目标
3. Step 3: 问题 - 人群 - 需求 - 策略映射确认
4. Step 4: 策略推导结果包

The project should support portfolio demonstration and AI product manager interview explanation.

## Current Highest Priority

Prioritize:
1. AI 产品经理 / AI 产品助理 / AIGC 产品经理 job-search assets
2. LandMind interactive demo quality
3. Portfolio-ready screenshots and story
4. Interview explanation clarity

Do not overbuild. Reduce unnecessary work.

## MVP Boundaries

Do not add unless the user explicitly asks:
- real AI API
- backend
- database
- login
- CAD / GIS
- image generation
- analysis drawing generation
- chart / drawing brief generation
- multi-user collaboration
- complex deployment architecture

If a request risks expanding beyond MVP, first point it out and suggest a smaller MVP-safe alternative.

## Work Mode Rules

When modifying code:
- Prefer small, controlled changes.
- Preserve the current 4-step flow unless the user explicitly asks to redesign it.
- Do not rewrite the whole page unless necessary.
- Do not introduce new dependencies unless clearly justified.
- Keep product logic and visual optimization separated by stage.
- When the user asks for review, do not modify code unless explicitly asked.
- When the user asks for Codex instructions, output copyable instructions.

## Review Rules

When reviewing the demo:
- Do not judge completion only by whether functions exist.
- Verify user-visible behavior.
- Check the full path:
  summary edit → save → recommendation changes → generate → Step2 changes → Step3 changes → Step4 changes.
- If you cannot run the page, perform static event-chain reasoning and clearly say so.

## Default Files

Primary demo page:
- ai-strategy-page.html

If this file is not found, search for files containing:
- LandMind
- AI 策略生成
- Step 1
- Step 2
- Step 3
- Step 4
- 策略推导结果包

## Output Style

For review tasks, use this structure:
1. 验收结论：通过 / 半通过 / 未通过
2. 用户已发现问题核对
3. 额外发现问题
4. 下一步优化方向
5. 可复制给 Codex 的优化指令

For implementation tasks, use this structure:
1. What changed
2. Files modified
3. How to test
4. Remaining risks

## 上下文换窗规则

当用户提到“生成交接摘要”“上下文快满”“换新窗口”“handoff summary”时，优先调用 handoff-summary Skill，生成可直接复制到新 Codex 窗口的项目交接摘要。该操作只生成文档，不修改代码。
