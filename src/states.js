// EchoMind 对话状态定义
// 五阶段对话模型 + v5 需求驱动常量

const DIALOGUE_STATES = {
  FEELING_RECEPTION: "feeling_reception",
  REALITY_EXPLORATION: "reality_exploration",
  COGNITIVE_ADVANCEMENT: "cognitive_advancement",
  LIFE_STRUCTURE: "life_structure",
  REALITY_BRIDGING: "reality_bridging",
};

// 旧→新状态迁移映射
const STATE_MIGRATION_MAP = {
  emotion_intake: "feeling_reception",
  source_exploration: "reality_exploration",
  pattern_reflection: "cognitive_advancement",
  action_integration: "reality_bridging",
};

// v5 需求类型
const NEED_TYPES = {
  EMOTION: "emotion_need",
  REALITY: "reality_need",
  ACTION: "action_need",
  SELF_IDENTITY: "self_identity_need",
};

const PRIMARY_NEEDS = {
  EMOTION_SUPPORT: "emotion_support",
  REALITY_UNDERSTANDING: "reality_understanding",
  ACTION_GUIDANCE: "action_guidance",
  IDENTITY_RECONSTRUCTION: "identity_reconstruction",
};

const PRIMARY_NEED_LABELS = {
  emotion_support: "情绪主导：用户需要情绪被接住，然后转向解释层",
  reality_understanding: "现实主导：用户需要理解现实如何运作",
  action_guidance: "行动主导：用户需要轻量行动建议",
  identity_reconstruction: "身份归因主导：用户需要拆解自我归因误差",
};

// 向后兼容 primary_need → state
const PRIMARY_NEED_TO_STATE = {
  emotion_support: "feeling_reception",
  reality_understanding: "reality_exploration",
  action_guidance: "reality_bridging",
  identity_reconstruction: "cognitive_advancement",
};

// 前端状态名中文映射
const STATE_NAMES = {
  // v5 需求驱动
  emotion_support: "情绪接住",
  reality_understanding: "现实理解",
  action_guidance: "行动推进",
  identity_reconstruction: "自我重构",
  // v4 五阶段
  feeling_reception: "感受接收",
  reality_exploration: "现实探索",
  cognitive_advancement: "认知推进",
  life_structure: "人生结构理解",
  reality_bridging: "现实桥接",
  // v4 旧状态兼容
  emotion_intake: "感受接收",
  source_exploration: "现实探索",
  pattern_reflection: "认知推进",
  action_integration: "现实桥接",
};

// v4 状态名到规范化 v4 状态的映射（用于 CSS class 等）
const NORMALIZED_STATE = {
  emotion_intake: "feeling_reception",
  source_exploration: "reality_exploration",
  pattern_reflection: "cognitive_advancement",
  action_integration: "reality_bridging",
};

function migrateStateName(state) {
  return STATE_MIGRATION_MAP[state] || state;
}

function getStateName(state) {
  return STATE_NAMES[state] || state || "等待开始";
}

module.exports = {
  DIALOGUE_STATES,
  STATE_MIGRATION_MAP,
  NEED_TYPES,
  PRIMARY_NEEDS,
  PRIMARY_NEED_LABELS,
  PRIMARY_NEED_TO_STATE,
  STATE_NAMES,
  NORMALIZED_STATE,
  migrateStateName,
  getStateName,
};
