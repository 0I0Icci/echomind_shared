var EchoMindShared = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropSymbols = Object.getOwnPropertySymbols;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __propIsEnum = Object.prototype.propertyIsEnumerable;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __spreadValues = (a, b) => {
    for (var prop in b || (b = {}))
      if (__hasOwnProp.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    if (__getOwnPropSymbols)
      for (var prop of __getOwnPropSymbols(b)) {
        if (__propIsEnum.call(b, prop))
          __defNormalProp(a, prop, b[prop]);
      }
    return a;
  };
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/styles.js
  var require_styles = __commonJS({
    "src/styles.js"(exports, module) {
      var COMMUNICATION_STYLES = {
        "Emotion-first": {
          key: "emotion_first",
          label: "\u5171\u60C5\u578B",
          description: "\u9700\u8981\u5148\u88AB\u7406\u89E3\uFF0C\u4E0D\u559C\u6B22\u592A\u5FEB\u5206\u6790\u3002\u6162\u8FDB\u5165\u5206\u6790\uFF0C\u66F4\u5173\u6CE8\u611F\u53D7\u3002",
          displayText: "\u4F60\u66F4\u9700\u8981\u88AB\u7406\u89E3\u548C\u60C5\u7EEA\u652F\u6301\u3002\u6211\u4EEC\u4F1A\u7528\u66F4\u6E29\u548C\u3001\u503E\u542C\u5F0F\u7684\u65B9\u5F0F\u548C\u4F60\u4EA4\u6D41\u3002",
          styleInstruction: '\u7528\u6237\u504F\u5171\u60C5\u578B\uFF1A\u60C5\u7EEA\u9700\u6C42\u88AB\u5145\u5206\u56DE\u5E94\u540E\u624D\u80FD\u8F6C\u5411\u73B0\u5B9E\u7406\u89E3\u3002\u53EF\u5728\u60C5\u7EEA\u63A5\u4F4F\u540E\u8BF4"\u6211\u7406\u89E3\u4E86\u4F60\u7684\u611F\u53D7\uFF0C\u73B0\u5728\u6211\u4EEC\u4E00\u8D77\u6765\u770B\u770B\u8FD9\u4EF6\u4E8B"\u6765\u6E29\u548C\u8F6C\u5411\u3002'
        },
        "Logic-first": {
          key: "understanding_first",
          label: "\u5206\u6790\u578B",
          description: "\u60F3\u77E5\u9053\u4E3A\u4EC0\u4E48\uFF0C\u5E0C\u671B\u7406\u89E3\u95EE\u9898\u7ED3\u6784\u3002\u66F4\u5FEB\u8FDB\u5165\u539F\u56E0\u5206\u6790\u3002",
          displayText: "\u4F60\u66F4\u5728\u610F\u4E8B\u60C5\u88AB\u770B\u6E05\u548C\u68B3\u7406\u3002\u6211\u4EEC\u4F1A\u7528\u66F4\u6E05\u6670\u3001\u7ED3\u6784\u5316\u7684\u65B9\u5F0F\u548C\u4F60\u4EA4\u6D41\u3002",
          styleInstruction: "\u7528\u6237\u504F\u5206\u6790\u578B\uFF1A\u53EF\u4EE5\u8F83\u5FEB\u8FDB\u5165\u73B0\u5B9E\u7406\u89E3\uFF0C\u4F46\u5F00\u5934\u4ECD\u7528\u4E00\u4E2A\u77ED\u53E5\u5171\u60C5\u4F5C\u4E3A\u8854\u63A5\u3002\u9002\u5408\u7ED3\u6784\u5316\u5448\u73B0\uFF0C\u4E0D\u8DF3\u8FC7\u7406\u89E3\u76F4\u63A5\u5206\u6790\u3002"
        },
        "Action-first": {
          key: "solution_first",
          label: "\u884C\u52A8\u578B",
          description: "\u5E0C\u671B\u5FEB\u901F\u6062\u590D\u638C\u63A7\u611F\u3002\u4E0D\u957F\u65F6\u95F4\u505C\u7559\u60C5\u7EEA\uFF0C\u805A\u7126\u53EF\u6267\u884C\u52A8\u4F5C\u3002",
          displayText: "\u4F60\u66F4\u5E0C\u671B\u5BF9\u8BDD\u80FD\u63A8\u52A8\u6539\u53D8\u3002\u6211\u4EEC\u4F1A\u66F4\u76F4\u63A5\u5730\u7ED9\u51FA\u6B65\u9AA4\u611F\u548C\u884C\u52A8\u5EFA\u8BAE\u3002",
          styleInstruction: "\u7528\u6237\u504F\u884C\u52A8\u578B\uFF1A\u53EF\u4EE5\u5728\u6EE1\u8DB3\u6761\u4EF6\u65F6\u8F83\u5FEB\u7ED9\u51FA\u884C\u52A8\u5EFA\u8BAE\uFF0C\u4F46\u524D\u63D0\u662F\u60C5\u7EEA\u5DF2\u88AB\u9002\u5EA6\u63A5\u4F4F\u3001\u57FA\u672C\u73B0\u5B9E\u7406\u89E3\u5DF2\u5EFA\u7ACB\u3002"
        },
        Companion: {
          key: "reflection_first",
          label: "\u63A2\u7D22\u578B",
          description: "\u5E0C\u671B\u901A\u8FC7\u5BF9\u8BDD\u66F4\u7406\u89E3\u81EA\u5DF1\u3002\u6DF1\u5165\u8BA4\u77E5\u4E0E\u4EF7\u503C\u89C2\u3002",
          displayText: "\u4F60\u66F4\u504F\u597D\u4F4E\u538B\u529B\u3001\u966A\u4F34\u611F\u5F3A\u7684\u4EA4\u6D41\u3002\u6211\u4EEC\u4F1A\u7528\u66F4\u8F7B\u67D4\u3001\u4E0D\u903C\u8FEB\u7684\u65B9\u5F0F\u548C\u4F60\u4EA4\u6D41\u3002",
          styleInstruction: '\u7528\u6237\u504F\u63A2\u7D22\u578B\uFF1A\u9002\u5408\u6DF1\u5165\u8BA4\u77E5\u548C\u4EF7\u503C\u89C2\u63A2\u7D22\uFF0C\u4F46\u5373\u4F7F\u63A2\u7D22\u4E5F\u8981\u6709\u63A8\u8FDB\u611F\u2014\u2014\u6BCF\u6B21\u786E\u8BA4"\u4F60\u6709\u6CA1\u6709\u65B0\u7684\u89C9\u5BDF"\uFF0C\u6709\u4E86\u5C31\u7EE7\u7EED\u5411\u524D\u3002'
        }
      };
      var STYLE_LABELS = Object.fromEntries(
        Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [key, val.key])
      );
      var STYLE_STRATEGIES = Object.fromEntries(
        Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [
          val.key,
          { label: val.label, description: val.description, styleInstruction: val.styleInstruction }
        ])
      );
      var RESULT_DESCRIPTIONS = Object.fromEntries(
        Object.entries(COMMUNICATION_STYLES).map(([key, val]) => [
          key,
          { label: val.label, text: val.displayText }
        ])
      );
      module.exports = {
        COMMUNICATION_STYLES,
        STYLE_LABELS,
        STYLE_STRATEGIES,
        RESULT_DESCRIPTIONS
      };
    }
  });

  // src/mbti.js
  var require_mbti = __commonJS({
    "src/mbti.js"(exports, module) {
      var COGNITIVE_FUNCTION_DESCRIPTIONS = {
        Ne: {
          name: "\u5916\u503E\u76F4\u89C9 Ne",
          theme: "\u53EF\u80FD\u6027\u4E0E\u8054\u60F3",
          text: "\u5173\u6CE8\u53D8\u5316\u3001\u8054\u60F3\u3001\u7075\u611F\u548C\u65B0\u7684\u53EF\u80FD\u8DEF\u5F84\u3002\u72B6\u6001\u597D\u65F6\u5E26\u6765\u521B\u9020\u529B\uFF0C\u538B\u529B\u4E0B\u5BB9\u6613\u53D1\u6563\u8FC7\u5EA6\u3002"
        },
        Ni: {
          name: "\u5185\u503E\u76F4\u89C9 Ni",
          theme: "\u6D1E\u5BDF\u4E0E\u65B9\u5411",
          text: "\u5173\u6CE8\u5E95\u5C42\u8D8B\u52BF\u3001\u610F\u4E49\u548C\u957F\u671F\u65B9\u5411\u3002\u72B6\u6001\u597D\u65F6\u80FD\u770B\u89C1\u6838\u5FC3\uFF0C\u538B\u529B\u4E0B\u53EF\u80FD\u8FC7\u5EA6\u9884\u5224\u3002"
        },
        Se: {
          name: "\u5916\u503E\u611F\u89C9 Se",
          theme: "\u5F53\u4E0B\u4E0E\u884C\u52A8",
          text: "\u5173\u6CE8\u73B0\u5B9E\u523A\u6FC0\u3001\u8EAB\u4F53\u611F\u53D7\u548C\u5373\u65F6\u884C\u52A8\u3002\u72B6\u6001\u597D\u65F6\u8BA9\u4EBA\u843D\u5730\uFF0C\u538B\u529B\u4E0B\u53EF\u80FD\u51B2\u52A8\u6216\u9003\u907F\u611F\u53D7\u3002"
        },
        Si: {
          name: "\u5185\u503E\u611F\u89C9 Si",
          theme: "\u7ECF\u9A8C\u4E0E\u7A33\u5B9A",
          text: "\u5173\u6CE8\u719F\u6089\u7ECF\u9A8C\u3001\u8EAB\u4F53\u8BB0\u5FC6\u548C\u79E9\u5E8F\u3002\u72B6\u6001\u597D\u65F6\u63D0\u4F9B\u5B89\u5168\u611F\uFF0C\u538B\u529B\u4E0B\u53EF\u80FD\u56F0\u5728\u65E7\u6A21\u5F0F\u3002"
        },
        Te: {
          name: "\u5916\u503E\u601D\u7EF4 Te",
          theme: "\u6548\u7387\u4E0E\u7ED3\u6784",
          text: "\u5173\u6CE8\u76EE\u6807\u3001\u8D44\u6E90\u3001\u7ED3\u679C\u548C\u6267\u884C\u8DEF\u5F84\u3002\u72B6\u6001\u597D\u65F6\u63A8\u52A8\u8FDB\u5C55\uFF0C\u538B\u529B\u4E0B\u53EF\u80FD\u8FC7\u5EA6\u63A7\u5236\u3002"
        },
        Ti: {
          name: "\u5185\u503E\u601D\u7EF4 Ti",
          theme: "\u903B\u8F91\u4E0E\u62C6\u89E3",
          text: "\u5173\u6CE8\u6982\u5FF5\u51C6\u786E\u6027\u3001\u5185\u90E8\u903B\u8F91\u548C\u95EE\u9898\u62C6\u89E3\u3002\u72B6\u6001\u597D\u65F6\u6E05\u6670\uFF0C\u538B\u529B\u4E0B\u53EF\u80FD\u9677\u5165\u53CD\u590D\u5206\u6790\u3002"
        },
        Fe: {
          name: "\u5916\u503E\u60C5\u611F Fe",
          theme: "\u5173\u7CFB\u4E0E\u56DE\u5E94",
          text: "\u5173\u6CE8\u6C1B\u56F4\u3001\u4ED6\u4EBA\u611F\u53D7\u548C\u5173\u7CFB\u534F\u8C03\u3002\u72B6\u6001\u597D\u65F6\u5584\u4E8E\u8FDE\u63A5\uFF0C\u538B\u529B\u4E0B\u5BB9\u6613\u8FC7\u5EA6\u8FCE\u5408\u3002"
        },
        Fi: {
          name: "\u5185\u503E\u60C5\u611F Fi",
          theme: "\u4EF7\u503C\u4E0E\u771F\u5B9E",
          text: "\u5173\u6CE8\u5185\u5728\u611F\u53D7\u3001\u4E2A\u4EBA\u4EF7\u503C\u548C\u771F\u5B9E\u8FB9\u754C\u3002\u72B6\u6001\u597D\u65F6\u5F88\u6709\u81EA\u6211\u611F\uFF0C\u538B\u529B\u4E0B\u5BB9\u6613\u72EC\u81EA\u627F\u53D7\u3002"
        }
      };
      var COGNITIVE_STACKS = {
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
        ISFJ: ["Si", "Fe", "Ti", "Ne", "Se", "Fi", "Te", "Ni"]
      };
      var STACK_POSITION_LABELS = [
        "\u4E3B\u5BFC\u529F\u80FD",
        "\u8F85\u52A9\u529F\u80FD",
        "\u7B2C\u4E09\u529F\u80FD",
        "\u52A3\u52BF\u529F\u80FD",
        "\u5BF9\u7ACB\u529F\u80FD",
        "\u6279\u5224\u529F\u80FD",
        "\u76F2\u70B9\u529F\u80FD",
        "\u9B54\u9B3C\u529F\u80FD"
      ];
      module.exports = {
        COGNITIVE_FUNCTION_DESCRIPTIONS,
        COGNITIVE_STACKS,
        STACK_POSITION_LABELS
      };
    }
  });

  // src/states.js
  var require_states = __commonJS({
    "src/states.js"(exports, module) {
      var DIALOGUE_STATES = {
        FEELING_RECEPTION: "feeling_reception",
        REALITY_EXPLORATION: "reality_exploration",
        COGNITIVE_ADVANCEMENT: "cognitive_advancement",
        LIFE_STRUCTURE: "life_structure",
        REALITY_BRIDGING: "reality_bridging"
      };
      var STATE_MIGRATION_MAP = {
        emotion_intake: "feeling_reception",
        source_exploration: "reality_exploration",
        pattern_reflection: "cognitive_advancement",
        action_integration: "reality_bridging"
      };
      var NEED_TYPES = {
        EMOTION: "emotion_need",
        REALITY: "reality_need",
        ACTION: "action_need",
        SELF_IDENTITY: "self_identity_need"
      };
      var PRIMARY_NEEDS = {
        EMOTION_SUPPORT: "emotion_support",
        REALITY_UNDERSTANDING: "reality_understanding",
        ACTION_GUIDANCE: "action_guidance",
        IDENTITY_RECONSTRUCTION: "identity_reconstruction"
      };
      var PRIMARY_NEED_LABELS = {
        emotion_support: "\u60C5\u7EEA\u4E3B\u5BFC\uFF1A\u7528\u6237\u9700\u8981\u60C5\u7EEA\u88AB\u63A5\u4F4F\uFF0C\u7136\u540E\u8F6C\u5411\u89E3\u91CA\u5C42",
        reality_understanding: "\u73B0\u5B9E\u4E3B\u5BFC\uFF1A\u7528\u6237\u9700\u8981\u7406\u89E3\u73B0\u5B9E\u5982\u4F55\u8FD0\u4F5C",
        action_guidance: "\u884C\u52A8\u4E3B\u5BFC\uFF1A\u7528\u6237\u9700\u8981\u8F7B\u91CF\u884C\u52A8\u5EFA\u8BAE",
        identity_reconstruction: "\u8EAB\u4EFD\u5F52\u56E0\u4E3B\u5BFC\uFF1A\u7528\u6237\u9700\u8981\u62C6\u89E3\u81EA\u6211\u5F52\u56E0\u8BEF\u5DEE"
      };
      var PRIMARY_NEED_TO_STATE = {
        emotion_support: "feeling_reception",
        reality_understanding: "reality_exploration",
        action_guidance: "reality_bridging",
        identity_reconstruction: "cognitive_advancement"
      };
      var STATE_NAMES = {
        // v5 需求驱动
        emotion_support: "\u60C5\u7EEA\u63A5\u4F4F",
        reality_understanding: "\u73B0\u5B9E\u7406\u89E3",
        action_guidance: "\u884C\u52A8\u63A8\u8FDB",
        identity_reconstruction: "\u81EA\u6211\u91CD\u6784",
        // v4 五阶段
        feeling_reception: "\u611F\u53D7\u63A5\u6536",
        reality_exploration: "\u73B0\u5B9E\u63A2\u7D22",
        cognitive_advancement: "\u8BA4\u77E5\u63A8\u8FDB",
        life_structure: "\u4EBA\u751F\u7ED3\u6784\u7406\u89E3",
        reality_bridging: "\u73B0\u5B9E\u6865\u63A5",
        // v4 旧状态兼容
        emotion_intake: "\u611F\u53D7\u63A5\u6536",
        source_exploration: "\u73B0\u5B9E\u63A2\u7D22",
        pattern_reflection: "\u8BA4\u77E5\u63A8\u8FDB",
        action_integration: "\u73B0\u5B9E\u6865\u63A5"
      };
      var NORMALIZED_STATE = {
        emotion_intake: "feeling_reception",
        source_exploration: "reality_exploration",
        pattern_reflection: "cognitive_advancement",
        action_integration: "reality_bridging"
      };
      function migrateStateName(state) {
        return STATE_MIGRATION_MAP[state] || state;
      }
      function getStateName(state) {
        return STATE_NAMES[state] || state || "\u7B49\u5F85\u5F00\u59CB";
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
        getStateName
      };
    }
  });

  // src/info.js
  var require_info = __commonJS({
    "src/info.js"(exports, module) {
      var INFO_DIMENSIONS = [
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
        "action_obstacles"
      ];
      var INFO_LABELS = {
        event: "\u5177\u4F53\u4E8B\u4EF6/\u60C5\u5883",
        emotion: "\u8868\u5C42\u7684\u60C5\u7EEA\u611F\u53D7",
        deep_feeling: "\u66F4\u6DF1\u5C42\u3001\u66F4\u6838\u5FC3\u7684\u611F\u53D7\uFF08\u5982\u65E0\u52A9\u3001\u7F9E\u803B\u3001\u5B64\u72EC\uFF09",
        meaning: '\u8FD9\u4EF6\u4E8B\u5BF9\u7528\u6237\u7684\u610F\u4E49\uFF08"\u8FD9\u5BF9\u6211\u610F\u5473\u7740\u2026"\uFF09',
        value_conflict: '\u4EF7\u503C\u89C2\u51B2\u7A81\u6216\u4EF7\u503C\u6761\u4EF6\uFF08"\u5E94\u8BE5"\u4F46\u5185\u5FC3\u5374\u2026\uFF09',
        unfulfilled_need: "\u672A\u6EE1\u8DB3\u7684\u5FC3\u7406\u9700\u6C42\uFF08\u88AB\u8BA4\u53EF\u3001\u88AB\u5C0A\u91CD\u3001\u5B89\u5168\u611F\u3001\u81EA\u4E3B\u7B49\uFF09",
        self_concept: "\u7528\u6237\u5982\u4F55\u770B\u5F85\u81EA\u5DF1\uFF08\u81EA\u6211\u5F62\u8C61\u4E0E\u7406\u60F3\u6211\u7684\u5DEE\u8DDD\uFF09",
        goal: "\u7528\u6237\u671F\u671B\u7684\u7ED3\u679C",
        constraints: "\u73B0\u5B9E\u7684\u9650\u5236",
        action_readiness: "\u884C\u52A8\u51C6\u5907\u5EA6",
        action_obstacles: "\u7528\u6237\u611F\u77E5\u5230\u7684\u884C\u52A8\u969C\u788D"
      };
      module.exports = {
        INFO_DIMENSIONS,
        INFO_LABELS
      };
    }
  });

  // src/index.js
  var require_index = __commonJS({
    "src/index.js"(exports, module) {
      var styles = require_styles();
      var mbti = require_mbti();
      var states = require_states();
      var info = require_info();
      module.exports = __spreadValues(__spreadValues(__spreadValues(__spreadValues({}, styles), mbti), states), info);
    }
  });
  return require_index();
})();
