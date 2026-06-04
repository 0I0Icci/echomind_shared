// EchoMind MBTI 认知功能数据
// 前端用于八维排序展示，后端作为 AI 参考

const COGNITIVE_FUNCTION_DESCRIPTIONS = {
  Ne: {
    name: "外倾直觉 Ne",
    theme: "可能性与联想",
    text: "关注变化、联想、灵感和新的可能路径。状态好时带来创造力，压力下容易发散过度。",
  },
  Ni: {
    name: "内倾直觉 Ni",
    theme: "洞察与方向",
    text: "关注底层趋势、意义和长期方向。状态好时能看见核心，压力下可能过度预判。",
  },
  Se: {
    name: "外倾感觉 Se",
    theme: "当下与行动",
    text: "关注现实刺激、身体感受和即时行动。状态好时让人落地，压力下可能冲动或逃避感受。",
  },
  Si: {
    name: "内倾感觉 Si",
    theme: "经验与稳定",
    text: "关注熟悉经验、身体记忆和秩序。状态好时提供安全感，压力下可能困在旧模式。",
  },
  Te: {
    name: "外倾思维 Te",
    theme: "效率与结构",
    text: "关注目标、资源、结果和执行路径。状态好时推动进展，压力下可能过度控制。",
  },
  Ti: {
    name: "内倾思维 Ti",
    theme: "逻辑与拆解",
    text: "关注概念准确性、内部逻辑和问题拆解。状态好时清晰，压力下可能陷入反复分析。",
  },
  Fe: {
    name: "外倾情感 Fe",
    theme: "关系与回应",
    text: "关注氛围、他人感受和关系协调。状态好时善于连接，压力下容易过度迎合。",
  },
  Fi: {
    name: "内倾情感 Fi",
    theme: "价值与真实",
    text: "关注内在感受、个人价值和真实边界。状态好时很有自我感，压力下容易独自承受。",
  },
};

const COGNITIVE_STACKS = {
  ENFP: ["Ne", "Fi", "Te", "Si", "Ni", "Fe", "Ti", "Se"],
  INFP: ["Fi", "Ne", "Si", "Te", "Fe", "Ni", "Se", "Ti"],
  ENFJ: ["Fe", "Ni", "Se", "Ti", "Fi", "Ne", "Si", "Te"],
  INFJ: ["Ni", "Fe", "Ti", "Se", "Ne", "Fi", "Te", "Si"],
  ENTP: ["Ne", "Ti", "Fe", "Si", "Ni", "Te", "Fi", "Se"],
  INTP: ["Ti", "Ne", "Si", "Fe", "Te", "Ni", "Se", "Fi"],
  ENTJ: ["Te", "Ni", "Se", "Fi", "Ti", "Ne", "Si", "Fe"],
  INTJ: ["Ni", "Te", "Fi", "Se", "Ne", "Ti", "Fe", "Si"],
  ESFP: ["Se", "Fi", "Te", "Ni", "Si", "Fe", "Ti", "Ne"],
  ISFP: ["Fi", "Se", "Ni", "Te", "Fe", "Si", "Ne", "Ti"],
  ESTP: ["Se", "Ti", "Fe", "Ni", "Si", "Te", "Fi", "Ne"],
  ISTP: ["Ti", "Se", "Ni", "Fe", "Te", "Si", "Ne", "Fi"],
  ESTJ: ["Te", "Si", "Ne", "Fi", "Ti", "Se", "Ni", "Fe"],
  ISTJ: ["Si", "Te", "Fi", "Ne", "Se", "Ti", "Fe", "Ni"],
  ESFJ: ["Fe", "Si", "Ne", "Ti", "Fi", "Se", "Ni", "Te"],
  ISFJ: ["Si", "Fe", "Ti", "Ne", "Se", "Fi", "Te", "Ni"],
};

const STACK_POSITION_LABELS = [
  "主导功能",
  "辅助功能",
  "第三功能",
  "劣势功能",
  "对立功能",
  "批判功能",
  "盲点功能",
  "魔鬼功能",
];

module.exports = {
  COGNITIVE_FUNCTION_DESCRIPTIONS,
  COGNITIVE_STACKS,
  STACK_POSITION_LABELS,
};
