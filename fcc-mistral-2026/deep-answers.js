(function (root) {
  var FCC_DEEP_ANSWERS = [
  {
    "id": "q-tacit",
    "status": "final",
    "tag": {
      "ko": "암묵지와 문제 해결",
      "en": "Tacit Knowledge"
    },
    "question": {
      "ko": "암묵지를 어떻게 정리하고 구조적으로 문제를 푸십니까?",
      "en": "How do you manage tacit knowledge and approach structured problem-solving?"
    },
    "short_answer": {
      "ko": "이해가 처음, 구조화는 귀납적으로, 반복적 리뷰.",
      "en": "Understand, think inductive, iterate and review."
    },
    "answer": {
      "ko": "충분한 이해가 선행돼야만 제대로 진짜 정보를 찾아낼 수 있습니다. 전체 구조를 처음부터 만들려고 하면 놓치거나 틀리는 부분이 생기기 쉽습니다. 일단 모으고, 그 다음 정리해야 합니다. 가능하면 전문가와 반복적으로 리뷰하고 개선해야 합니다.",
      "en": "Trying to archive every experience turns note-taking into overhead. When I make an important call, I write down three things: the assumption behind it, what would make me change course, and one principle to reuse next time. Over time, those short notes become working judgment."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  },
  {
    "id": "q-overload",
    "status": "final",
    "tag": {
      "ko": "정보 과부하",
      "en": "Attention Filter"
    },
    "question": {
      "ko": "정보와 자극이 너무 많은 시대에 인지 과부하를 어떻게 다루십니까?",
      "en": "How do you handle cognitive and information overload?"
    },
    "short_answer": {
      "ko": "이번 달 제 행동을 바꿀 정보인지 하나로만 거릅니다.",
      "en": "I use one filter: whether this changes an action I will take this month."
    },
    "answer": {
      "ko": "구독 채널을 늘릴수록 이해도가 높아지기보다 불안이 커집니다. 당장 이번 달의 업무나 선택에 영향을 주지 않는 소식은 놓쳐도 괜찮다고 받아들입니다. 더 빨리 읽는 것보다 읽을 대상을 줄이는 편이 훨씬 효과적입니다.",
      "en": "Adding more feeds usually increases anxiety rather than clarity. If an update will not change my work or decisions this month, I am fine missing it. Cutting inputs works better than trying to read faster."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  },
  {
    "id": "q-strategy",
    "status": "final",
    "tag": {
      "ko": "전략적 사고",
      "en": "Strategic Thinking"
    },
    "question": {
      "ko": "전략적 사고는 어디서 나오며, 역사와 현재 트렌드는 어떻게 연결됩니까?",
      "en": "Where does strategic thinking come from, and how do history and current trends connect?"
    },
    "short_answer": {
      "ko": "전략은 역사에서 보는 변하지 않는 구조와, 현재에서 보는 변화의 속도를 합친 것입니다.",
      "en": "Strategy combines what rarely changes from history with the current pace of change."
    },
    "answer": {
      "ko": "역사는 인간의 동기, 조직의 이해관계, 시장의 구조처럼 쉽게 바뀌지 않는 요소를 보여줍니다. 현재의 트렌드는 기술 역량과 비용 구조가 얼마나 빠르게 달라지고 있는지를 보여줍니다. 두 시선을 함께 보아야 과장에 흔들리지 않고 실질적인 방향을 잡을 수 있습니다.",
      "en": "History shows what stays constant: human incentives, organizational behavior, and market structure. Current trends show how fast capabilities and costs are shifting today. Looking through both lenses keeps you grounded."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  },
  {
    "id": "q-unknowns",
    "status": "final",
    "tag": {
      "ko": "불확실성 대응",
      "en": "Unknown-Unknowns"
    },
    "question": {
      "ko": "무엇을 모르는지조차 모르는 상태(Unknown-unknowns)를 어떻게 마주하십니까?",
      "en": "How do you deal with unknown-unknowns?"
    },
    "short_answer": {
      "ko": "혼자 오래 고민하기보다, 가장 작은 실험으로 현실의 반응을 먼저 확인합니다.",
      "en": "Instead of overthinking alone, I run the smallest real test to get feedback from reality."
    },
    "answer": {
      "ko": "책상 앞에서 생각만 거듭해서는 내가 놓치고 있는 변수를 찾기 어렵습니다. 초안이 거칠더라도 작은 프로토타입을 만들거나 현업 사람에게 바로 보여주면, 미처 예상하지 못한 제약과 질문이 금방 드러납니다. 현실과 부딪히는 횟수를 늘리는 것이 가장 빠릅니다. 근데, 뭘 알고 싶은 건가요?",
      "en": "Sitting at a desk rarely uncovers variables you do not know exist. Putting a rough prototype or draft in front of a real user or colleague surfaces hidden constraints right away. Direct contact beats extended speculation."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  },
  {
    "id": "q-reflection",
    "status": "final",
    "tag": {
      "ko": "성장과 회고",
      "en": "Reflection Loops"
    },
    "question": {
      "ko": "성장을 기록하고 회고하는 본인만의 방법이 있습니까?",
      "en": "How do you keep growth logs and run reflection loops?"
    },
    "short_answer": {
      "ko": "결과가 아니라 당시의 의사결정 과정을 복기합니다.",
      "en": "I review the decision process itself, not only the outcome."
    },
    "answer": {
      "ko": "운이 좋아서 얻은 결과를 실력으로 착각하면 다음 선택에서 크게 흔들립니다. 주기적으로 멈춰서 당시 어떤 정보를 가지고 있었고, 어떤 가설로 결정했는지를 돌아봅니다. Act 1의 이야기처럼 결과의 운과 판단의 질을 분리해서 보려 합니다.",
      "en": "Confusing a lucky outcome with good judgment creates blind spots later. Periodically, I look back at what information I had and why I made the call at the time. As in Act 1, separating decision quality from luck helps real learning."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  },
  {
    "id": "q-living",
    "status": "final",
    "tag": {
      "ko": "삶의 균형",
      "en": "Living Well"
    },
    "question": {
      "ko": "스스로 잘 살고 있는지 의문이 들 때는 어떤 기준으로 돌아보십니까?",
      "en": "When you ask yourself whether you are living well, what do you look at?"
    },
    "short_answer": {
      "ko": "기준이 스스로에게 있지 않은 한은 답이 없습니다.",
      "en": "Rather than treating life as a scorecard, find your own meaning."
    },
    "answer": {
      "ko": "잘 사는 게 뭘까요? 저도 모르겠습니다. 왜냐면 그때그때 다르거든요. 잘 산다는 개념을 어떻게 정의할지, 정의된 개념을 어떻게 측정해서 평가할지를 정하는 것만이 대답일 것 같습니다.",
      "en": "Constant optimization and comparison leave little room for peace. Every so often I check three things: whether my work still helps me grow, whether I am present for the people I care about, and whether I still feel curious. If those are mostly aligned, I consider that enough."
    },
    "author_note": {
      "ko": "작성자 메모: GitHub에서 직접 보강 예정인 초안입니다.",
      "en": "Author note: Personal draft to be expanded directly on GitHub."
    }
  }
];
  if (typeof module !== "undefined" && module.exports) {
    module.exports = FCC_DEEP_ANSWERS;
  }
  if (root) {
    root.FCC_DEEP_ANSWERS = FCC_DEEP_ANSWERS;
  }
})(typeof window !== "undefined" ? window : globalThis);
