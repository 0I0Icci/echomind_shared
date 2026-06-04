// EchoMind 信息维度定义
// 用于追踪 AI 对用户的理解程度

const INFO_DIMENSIONS = [
  "event",
  "emotion",
  "deep_feeling",
  "meaning",
  "value_conflict",
  "unfulfilled_need",
  "self_concept",
  "goal",
  "constraints",
  "action_readiness",
  "action_obstacles",
];

const INFO_LABELS = {
  event: "具体事件/情境",
  emotion: "表层的情绪感受",
  deep_feeling: "更深层、更核心的感受（如无助、羞耻、孤独）",
  meaning: '这件事对用户的意义（"这对我意味着…"）',
  value_conflict:
    '价值观冲突或价值条件（"应该"但内心却…）',
  unfulfilled_need:
    "未满足的心理需求（被认可、被尊重、安全感、自主等）",
  self_concept: "用户如何看待自己（自我形象与理想我的差距）",
  goal: "用户期望的结果",
  constraints: "现实的限制",
  action_readiness: "行动准备度",
  action_obstacles: "用户感知到的行动障碍",
};

module.exports = {
  INFO_DIMENSIONS,
  INFO_LABELS,
};
