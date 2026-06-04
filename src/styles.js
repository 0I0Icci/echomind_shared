// EchoMind 沟通风格定义
// 前端用于展示标签 + 描述，后端用于 AI 策略指令

const COMMUNICATION_STYLES = {
  "Emotion-first": {
    key: "emotion_first",
    label: "共情型",
    description: "需要先被理解，不喜欢太快分析。慢进入分析，更关注感受。",
    displayText: "你更需要被理解和情绪支持。我们会用更温和、倾听式的方式和你交流。",
    styleInstruction:
      "用户偏共情型：情绪需求被充分回应后才能转向现实理解。可在情绪接住后说\"我理解了你的感受，现在我们一起来看看这件事\"来温和转向。",
  },
  "Logic-first": {
    key: "understanding_first",
    label: "分析型",
    description: "想知道为什么，希望理解问题结构。更快进入原因分析。",
    displayText:
      "你更在意事情被看清和梳理。我们会用更清晰、结构化的方式和你交流。",
    styleInstruction:
      "用户偏分析型：可以较快进入现实理解，但开头仍用一个短句共情作为衔接。适合结构化呈现，不跳过理解直接分析。",
  },
  "Action-first": {
    key: "solution_first",
    label: "行动型",
    description: "希望快速恢复掌控感。不长时间停留情绪，聚焦可执行动作。",
    displayText:
      "你更希望对话能推动改变。我们会更直接地给出步骤感和行动建议。",
    styleInstruction:
      "用户偏行动型：可以在满足条件时较快给出行动建议，但前提是情绪已被适度接住、基本现实理解已建立。",
  },
  Companion: {
    key: "reflection_first",
    label: "探索型",
    description: "希望通过对话更理解自己。深入认知与价值观。",
    displayText:
      "你更偏好低压力、陪伴感强的交流。我们会用更轻柔、不逼迫的方式和你交流。",
    styleInstruction:
      "用户偏探索型：适合深入认知和价值观探索，但即使探索也要有推进感——每次确认\"你有没有新的觉察\"，有了就继续向前。",
  },
};

// 向后兼容
const STYLE_LABELS = Object.fromEntries(
  Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [key, val.key])
);

const STYLE_STRATEGIES = Object.fromEntries(
  Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [
    val.key,
    { label: val.label, description: val.description, styleInstruction: val.styleInstruction },
  ])
);

// 前端 resultDescriptions 兼容
const RESULT_DESCRIPTIONS = Object.fromEntries(
  Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [
    key,
    { label: val.label, text: val.displayText },
  ])
);

module.exports = {
  COMMUNICATION_STYLES,
  STYLE_LABELS,
  STYLE_STRATEGIES,
  RESULT_DESCRIPTIONS,
};
