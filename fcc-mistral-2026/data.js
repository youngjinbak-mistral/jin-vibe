(function (root) {
  var FCC_DATA = {
  "meta": {
    "version": "1.0.0",
    "languages": [
      "ko",
      "en"
    ],
    "default_language": "ko",
    "event_badge": {
      "ko": "고려대학교 경영대학 · Friday Career Chat · Mistral AI",
      "en": "Korea University Business School · Friday Career Chat · Mistral AI"
    },
    "title": {
      "ko": "정답 없는 갈림길, 그리고 AI 시대의 진짜 실력",
      "en": "Unscripted Forks, and What Still Matters in the AI Era"
    },
    "subtitle": {
      "ko": "Mistral AI Deployment Strategist가 직접 플레이하며 풀어내는 커리어·엔터프라이즈 AI·사고법 이야기",
      "en": "A playable career session on blurry decisions, enterprise AI reality, and building your own edge"
    },
    "nav_acts": {
      "ko": [
        {
          "id": "intro",
          "label": "00 · 시작"
        },
        {
          "id": "act1",
          "label": "ACT 1 · 세 번의 갈림길"
        },
        {
          "id": "act2",
          "label": "ACT 2 · 현장의 진짜 질문들"
        },
        {
          "id": "act3",
          "label": "ACT 3 · 마지막 반전"
        }
      ],
      "en": [
        {
          "id": "intro",
          "label": "00 · Intro"
        },
        {
          "id": "act1",
          "label": "ACT 1 · Three Forks"
        },
        {
          "id": "act2",
          "label": "ACT 2 · Field Q&A"
        },
        {
          "id": "act3",
          "label": "ACT 3 · The Reveal"
        }
      ]
    },
    "speaker": {
      "name": {
        "ko": "박영진 (Youngjin Bak)",
        "en": "Youngjin Bak"
      },
      "role": {
        "ko": "Deployment Strategist · Mistral AI (Paris HQ / Seoul)",
        "en": "Deployment Strategist · Mistral AI (Paris HQ / Based in Seoul)"
      },
      "arc": {
        "ko": [
          "고려대 경영",
          "쿠팡 Senior PM",
          "스타트업 창업자",
          "Mistral AI"
        ],
        "en": [
          "Korea Univ. Business",
          "Coupang Senior PM",
          "Startup Founder",
          "Mistral AI"
        ]
      },
      "icebreaker": {
        "ko": "먼저 오해부터 풀고 가죠 — 예전에 스타트업 창업을 몇 번 했을 뿐, Mistral AI 공동창업자는 아닙니다. (그랬으면 지금쯤 파리에서 요트 보고 있었겠죠.)",
        "en": "Quick clarification upfront — I founded startups before, not Mistral AI. (If I had, I'd probably be shopping for yachts in Paris right now.)"
      }
    }
  },
  "intro": {
    "kicker": {
      "ko": "왜 기업 소개 슬라이드부터 열지 않을까요?",
      "en": "Why aren't we opening with a corporate slide deck?"
    },
    "headline": {
      "ko": "커리어에는 백테스트가 없습니다.",
      "en": "You can't backtest your own life."
    },
    "body": {
      "ko": "미스트랄 AI 회사 소개나 깔끔하게 정리된 성공담부터 띄우면 재미없잖아요. 대신 제가 실제로 마주했던, 당시엔 전혀 정답이 보이지 않았던 3번의 갈림길부터 직접 골라보시죠. 여러분이 사전 질문으로 보내주신 치열한 고민들은 바로 그다음 Act 2에서 하나도 빠짐없이 털어놓겠습니다.",
      "en": "Opening with a glossy corporate deck and a neatly reverse-engineered success story would miss the point. Instead, let's start by playing through 3 genuinely blurry forks from my own life — where nobody knew the right answer at the time. Right after that, Act 2 unpacks every single question you sent in beforehand."
    },
    "cta": {
      "ko": "첫 번째 갈림길 시작하기 →",
      "en": "Enter the First Fork →"
    }
  },
  "act1_scenarios": [
    {
      "id": "scenario-1",
      "number": "01",
      "age_tag": {
        "ko": "19살 · 첫 번째 갈림길",
        "en": "Age 19 · Fork 01"
      },
      "title": {
        "ko": "수능, 그리고 첫 갈림길",
        "en": "The Entrance Exam Fork"
      },
      "setup": {
        "ko": "집안 형편은 넉넉하지 않습니다. 수능 성적표는 기대에 한참 못 미쳤습니다. 나는 한 해 더 공부해서(재수) 더 높은 대학을 노리고 싶고, 아버지는 고향 근처 작은 공단에 바로 취직해 안정적으로 돈을 벌라고 하십니다.",
        "en": "Money is tight at home. Your CSAT (수능) score falls well short of what you hoped for. You want one more year to retake the exam and aim higher; your father wants you to take a steady job right away at the small industrial complex near your hometown."
      },
      "prompt": {
        "ko": "19살의 당신, 어떤 쪽으로 가시겠습니까?",
        "en": "At 19, which path do you take?"
      },
      "is_fourth_wall_break": false,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "한 해 더 도전한다 (재수)",
            "en": "Take another year and retake the exam (재수)"
          },
          "short_tag": {
            "ko": "간판과 가능성에 베팅",
            "en": "Bet on prestige & upside"
          },
          "beats": [
            {
              "timing": {
                "ko": "1년 뒤",
                "en": "1 Year Later"
              },
              "text": {
                "ko": "피를 토하는 재수 끝에 결국 고려대학교에 합격합니다. 부모님도 웃고, 세상이 열린 것 같은 기분이 듭니다.",
                "en": "A brutal year of studying pays off — you get into Korea University. Your parents beam, and life feels wide open."
              }
            },
            {
              "timing": {
                "ko": "15년 뒤",
                "en": "15+ Years Later"
              },
              "text": {
                "ko": "열심히 학점 챙겨 졸업하고, 생각보다 평범한 회사에 들어가 기대보다 적은 연봉을 받습니다. 답답한 조직 사다리 위에서 버티던 어느 날 — 15년쯤 지나자 AI가 내 밥줄을 걷어차기 시작합니다.",
                "en": "You study hard, land a pretty average job, earn less than you pictured, and grind up a frustrating corporate ladder. Fifteen-plus years later, AI starts kicking your ass."
              }
            }
          ]
        },
        {
          "id": "B",
          "label": {
            "ko": "고향 공단에서 일하며 야간에 공부한다",
            "en": "Work at the hometown industrial complex & study at night"
          },
          "short_tag": {
            "ko": "현실적 타협처럼 보이는 길",
            "en": "Looks like settling"
          },
          "beats": [
            {
              "timing": {
                "ko": "몇 년 뒤",
                "en": "A Few Years Later"
              },
              "text": {
                "ko": "화려한 캠퍼스 낭만은 건너뜁니다. 교대근무를 뛰면서도 성실함으로 빠르게 승진하고, 퇴근 후 야간 온라인 과정으로 학사 학위까지 따냅니다.",
                "en": "You skip the prestigious campus life. You clock shifts, earn fast promotions by showing up sharp, and finish your bachelor's degree online at night."
              }
            },
            {
              "timing": {
                "ko": "15~20년 뒤",
                "en": "15–20 Years Later"
              },
              "text": {
                "ko": "알고 보니 그 고향 공단의 회사는 SK하이닉스였습니다. 커리어와 우리사주·주식이 복리로 불어나 진짜 자산가가 됩니다. 일찍 현업에서 물러나 평소에 하고 싶던 작은 카페를 열고, 꽤 행복하게 살아갑니다.",
                "en": "Turns out that industrial-complex employer was SK Hynix. Career growth plus stock compounding make you genuinely wealthy. You step back early, open a small cafe you actually love, and live a happy life."
              }
            }
          ]
        }
      ],
      "peek_other_cta": {
        "ko": "다른 선택지의 15년 뒤도 훔쳐보기",
        "en": "Peek at the alternate timeline"
      },
      "synthesis": {
        "badge": {
          "ko": "인사이트 01 · 거시 변수와 결과 편향",
          "en": "Insight 01 · Macro Forces & Hindsight Bias"
        },
        "headline": {
          "ko": "19살의 '안전한 명문'과 '타협'은 거시 파도 앞에서 완전히 뒤집힙니다.",
          "en": "What looks 'safe & prestigious' vs. 'settling' at 19 can flip completely under macro forces."
        },
        "takeaway": {
          "ko": "고려대를 깎아내리는 얘기가 아닙니다. 반도체 슈퍼사이클과 생성형 AI의 도래를 19살에 예측할 수 있는 사람은 아무도 없었습니다. 결과만 보고 과거의 의사결정을 '정답/오답'으로 채점하는 사후 편향(Hindsight Bias)은 경계해야 합니다.",
          "en": "Nothing against Korea University — nobody at 19 could forecast an AI boom or a semiconductor supercycle. Hindsight bias tricks us into calling lucky forecasts 'smart decisions' and unlucky ones 'mistakes.'"
        }
      }
    },
    {
      "id": "scenario-2",
      "number": "02",
      "age_tag": {
        "ko": "대학교 4학년 · 두 번째 갈림길",
        "en": "Senior Year · Fork 02"
      },
      "title": {
        "ko": "4학년 마지막 학기, 교환학생",
        "en": "The Last-Semester Exchange"
      },
      "setup": {
        "ko": "대학 4학년. 이제 졸업하고 취업해야 할 타이밍입니다. 그런데 교환학생에 지원할 수 있는 인생 마지막 창구가 열렸습니다. 해외에 나가본 적도 없고, 다녀온다고 취업에 도움이 될지 전혀 알 수 없습니다.",
        "en": "You're a university senior. You're supposed to graduate and get a job. One final window opens to apply for an exchange semester abroad. You've never been overseas, and you have no clue whether it'll pay off."
      },
      "prompt": {
        "ko": "졸업 직전의 당신, 비행기를 타시겠습니까?",
        "en": "Right before graduation — do you get on the plane?"
      },
      "is_fourth_wall_break": false,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "간다 — 유럽으로",
            "en": "Go — head to Europe"
          },
          "short_tag": {
            "ko": "졸업 1학기 지연 + 학자금 대출 추가",
            "en": "Delayed graduation + extra debt"
          },
          "beats": [
            {
              "timing": {
                "ko": "귀국 직후",
                "en": "Right After Returning"
              },
              "text": {
                "ko": "별의별 사람들을 만나고, 실컷 부딪히며 독일어도 조금 배웠습니다. 돌아와 보니 졸업은 한 학기 밀렸고 학자금 대출만 늘었습니다. 솔직히 이런 생각이 듭니다. '이거 진짜 갈 만했나?'",
                "en": "You meet all kinds of people, live fully, and pick up some German. Back in Korea, graduation is delayed a semester and student debt is heavier. Honestly, you wonder: 'Was that even worth it?'"
              }
            },
            {
              "timing": {
                "ko": "수년 뒤",
                "en": "Years Later"
              },
              "text": {
                "ko": "시간이 한참 흐른 뒤, 유럽 파리 본사의 프론티어 AI 기업(Mistral AI)에 합류하게 됩니다. 이미 몸에 밴 유럽의 맥락, 그리고 영어만 쓰는 회의실에서 주눅 들지 않고 말할 수 있는 배포가 결정적인 자산이 됩니다.",
                "en": "Years later, you join a European frontier AI lab (Mistral AI). That lived European cultural context — and real confidence speaking up in English-only rooms — quietly pays off out of nowhere."
              }
            }
          ]
        },
        {
          "id": "B",
          "label": {
            "ko": "안 간다 — 제때 졸업하고 취업한다",
            "en": "Skip it — graduate on time & work"
          },
          "short_tag": {
            "ko": "대출 최소화 + 빠른 커리어 출발",
            "en": "Less debt + faster start"
          },
          "beats": [
            {
              "timing": {
                "ko": "취업 후 몇 년",
                "en": "First Few Years"
              },
              "text": {
                "ko": "제때 졸업하고 취업에 성공합니다. 빚도 덜 졌습니다. 다만 마음 한구석에 '청춘 때만 해볼 수 있는 걸 놓친 건 아닐까' 하는 잔잔한 아쉬움이 오래 남습니다.",
                "en": "You graduate on time, land a solid job, and carry less debt. Still, a quiet, persistent ache lingers — wondering if you missed something irreplaceable from your twenties."
              }
            },
            {
              "timing": {
                "ko": "훗날 휴가에서",
                "en": "Years Later on Vacation"
              },
              "text": {
                "ko": "나중에 돈 모아 유럽으로 휴가를 가봅니다. 막상 와보니 생각보다 엄청 대단하진 않습니다. 속으로 이렇게 정리합니다. '음, 그때 안 가고 취업한 게 역시 현명했어.'",
                "en": "Eventually you visit Europe on vacation. Turns out it's nice, not life-altering. You nod to yourself: 'Actually, I made the right call back then.'"
              }
            }
          ]
        }
      ],
      "peek_other_cta": {
        "ko": "가지 않은 길의 결말도 확인하기",
        "en": "See the path not taken"
      },
      "synthesis": {
        "badge": {
          "ko": "인사이트 02 · 지연된 보상과 완벽한 합리화",
          "en": "Insight 02 · Delayed Payoffs & Rationalization"
        },
        "headline": {
          "ko": "진짜 보상은 10년 뒤에 오기도 하고, 우리 뇌는 어느 쪽을 골라도 '잘했다'고 설득합니다.",
          "en": "Real payoffs can hide for a decade — and whichever branch you pick, your brain writes a great story for why you were right."
        },
        "takeaway": {
          "ko": "교환학생이 무조건 옳다는 얘기가 아닙니다. 선택의 가치는 단기 손익계산서에 잡히지 않는 경우가 많고, 반대로 안 가도 사람은 자기 선택을 합리화하며 잘 삽니다. 결국 중요한 건 '정답 맞히기'가 아니라 내가 감당할 베팅을 고르는 일입니다.",
          "en": "The point isn't that going abroad always wins. Value often shows up years after the short-term P&L looks bad — and either way, your brain will justify your choice. Stop hunting for a guaranteed right answer; pick bets you're willing to own."
        }
      }
    },
    {
      "id": "scenario-3",
      "number": "03",
      "age_tag": {
        "ko": "현재 진행형 · 세 번째 갈림길",
        "en": "Present Tense · Fork 03"
      },
      "title": {
        "ko": "안정된 정상 vs. 불확실한 도약",
        "en": "The Stable Peak vs. The Unknown Leap"
      },
      "setup": {
        "ko": "연봉도 좋고 이름값도 있는 회사. 나를 승진시켜 주고 싶어 하는 훌륭한 매니저. 나를 믿고 진짜로 좋아해 주는 동료와 유관부서. 딸이 다니는 최고의 사내 어린이집까지 — 가족 모두가 행복하고 안정적입니다. 그때, 신흥 산업의 고속 성장 파괴자(Disruptor)가 나타납니다. 마침 내가 제일 잘하는 역량이 딱 필요한 자리. 하지만 리스크는 진짜고, 내겐 책임져야 할 가족이 있습니다.",
        "en": "A well-paying, well-known company. A great manager pushing for your promotion. Colleagues and stakeholders who genuinely respect and like you. An incredible company daycare for your daughter; your family is happy and grounded. Then you spot a fast-rising disruptor in an emerging industry that needs *exactly* what you're best at. The risk is real — and you have a family to feed."
      },
      "prompt": {
        "ko": "이 순간, 당신의 선택은?",
        "en": "Right here — what do you choose?"
      },
      "is_fourth_wall_break": true,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "남는다 — 지금의 안정을 지킨다",
            "en": "Stay — protect what you've built"
          },
          "short_tag": {
            "ko": "검증된 궤도와 가족의 평온",
            "en": "Proven trajectory & stability"
          },
          "beats": []
        },
        {
          "id": "B",
          "label": {
            "ko": "간다 — 불확실성 속으로 뛰어든다",
            "en": "Leap — jump into the unknown"
          },
          "short_tag": {
            "ko": "새 판에서 내 역량을 걸어보기",
            "en": "Bet your edge on a new frontier"
          },
          "beats": []
        }
      ],
      "fourth_wall_sequence": {
        "ko": [
          {
            "id": "line-1",
            "style": "pause",
            "text": "어떻게 끝날지, 나도 아직 모른다."
          },
          {
            "id": "line-2",
            "style": "calm",
            "text": "그래도 괜찮다."
          },
          {
            "id": "line-3",
            "style": "manifesto",
            "text": "이건 이미 결말이 정해진 분기 스토리가 아니다. 내가 직접 결말을 만들어 가는 통로다 — 내 노력, 내 추진력, 내 믿음으로."
          },
          {
            "id": "line-4",
            "style": "punchline",
            "text": "그리고 여러분의 이야기도 마찬가지다."
          }
        ],
        "en": [
          {
            "id": "line-1",
            "style": "pause",
            "text": "I don't know how this one ends."
          },
          {
            "id": "line-2",
            "style": "calm",
            "text": "And that's okay."
          },
          {
            "id": "line-3",
            "style": "manifesto",
            "text": "This isn't a preset branching story. It's a passage whose ending I write myself — through my effort, my drive, and my belief."
          },
          {
            "id": "line-4",
            "style": "punchline",
            "text": "And the same is true for you."
          }
        ]
      },
      "transition_cta": {
        "ko": "이제 여러분이 보내주신 진짜 질문들로 들어가 볼까요 →",
        "en": "Now let's tackle the real questions you sent in →"
      }
    }
  ],
  "act2_chapters": [
    {
      "id": "chapter-1",
      "number": "01",
      "audience_tags": {
        "ko": [
          "Deployment Strategist 직무",
          "Mistral 필드 팀 구조",
          "비개발·개발 협업"
        ],
        "en": [
          "Deployment Strategist Role",
          "Mistral Field Team",
          "Biz × Eng Interface"
        ]
      },
      "title": {
        "ko": "Deployment Strategist는 실제로 무슨 일을 하는가",
        "en": "What a Deployment Strategist Actually Does"
      },
      "lead": {
        "ko": "기술을 '팔고 끝내는' 역할도, 혼자 코드를 짜는 역할도 아닙니다. 고객사의 모호한 비즈니스 문제를 프로덕션 AI 시스템의 요구사항으로 번역하고, 실제로 배포되어 성과가 날 때까지 끝까지 책임지는 자리입니다.",
        "en": "You're neither pitching slides and walking away nor coding in isolation. You translate a customer's messy business problem into production AI requirements — and own the landing until it actually works in the real world."
      },
      "role_map": {
        "title": {
          "ko": "Mistral AI 필드 팀 한눈에 보기 (DS vs. FDE)",
          "en": "Mistral AI Field Team at a Glance (DS vs. FDE)"
        },
        "roles": [
          {
            "name": {
              "ko": "AE / Customer Director",
              "en": "AE / Customer Director"
            },
            "focus": {
              "ko": "상업적 관계, 계약 구조, 경영진 스폰서십",
              "en": "Commercial relationship, deal structure, executive sponsorship"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Deployment Strategist (나)",
              "en": "Deployment Strategist (Me)"
            },
            "focus": {
              "ko": "유스케이스 스코핑, ROI·비즈니스 문제 정의, 평가 기준 수립, 고객↔엔지니어링 조율 및 배포 완수",
              "en": "Use-case scoping, business problem & ROI framing, evaluation criteria, aligning customer & engineering through production"
            },
            "highlight": true
          },
          {
            "name": {
              "ko": "Applied AI Engineer / FDE",
              "en": "Applied AI Engineer / FDE"
            },
            "focus": {
              "ko": "에이전트·RAG·워크플로우 직접 구현, 고객 시스템 연동 및 프로덕션 코드 배포",
              "en": "Hands-on building of agents, RAG, workflows, system integration & shipping production code"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Applied AI Scientist",
              "en": "Applied AI Scientist"
            },
            "focus": {
              "ko": "도메인 특화 파인튜닝, 포스트 트레이닝, 모델 품질·평가 실험 설계",
              "en": "Domain fine-tuning, post-training, model quality & evaluation research"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Deployment Engineer / Enterprise Architect",
              "en": "Deployment Engineer / Enterprise Architect"
            },
            "focus": {
              "ko": "온프레미스·프라이빗 클라우드 인프라, 보안·네트워크 아키텍처, 서빙 최적화",
              "en": "On-prem & private cloud infra, security/network architecture, inference scaling"
            },
            "highlight": false
          }
        ]
      },
      "key_points": [
        {
          "heading": {
            "ko": "비즈니스 감각 vs. 기술 이해도 비율",
            "en": "Business Framing vs. Technical Fluency"
          },
          "body": {
            "ko": "프로덕션 백엔드 코드를 매일 직접 짜지는 않습니다. 하지만 API 스펙, 에이전트 툴 스키마, 평가셋(Eval) 설계, 레이턴시·토큰 단가 트레이드오프를 엔지니어와 같은 언어로 논쟁할 수 있어야 합니다. '비즈니스 60 : 기술 문해력 40'이 아니라, 둘의 경계선에서 번역 손실을 0으로 만드는 역할입니다.",
            "en": "You don't need to ship core backend infra every day. You *do* need to debate API contracts, tool schemas, eval harnesses, and latency/cost trade-offs with engineers in their own language. The job is reducing translation loss between business and engineering to zero."
          }
        },
        {
          "heading": {
            "ko": "왜 파리 본사의 Mistral AI였는가",
            "en": "Why a French Frontier AI Lab (Mistral AI)"
          },
          "body": {
            "ko": "① 조직이 군살 없이 빠르고 개인의 주도권(High Agency)이 압도적입니다. ② 단순 API 판매가 아니라 고객 맞춤형 모델·워크플로우를 깊이 공동 설계합니다. ③ 미국 빅테크 일변도가 아닌, 유럽식 데이터 주권·개방성 관점에서 글로벌 엔터프라이즈를 봅니다.",
            "en": "1) Lean, high-agency culture with zero bureaucracy drag. 2) Real customization depth — co-engineering models and workflows instead of tossing API keys over a wall. 3) A sharp European/sovereign perspective outside the US Big Tech monoculture."
          }
        }
      ]
    },
    {
      "id": "chapter-2",
      "number": "02",
      "audience_tags": {
        "ko": [
          "엔터프라이즈 AI 현실",
          "PoC → 프로덕션 장벽",
          "가드레일 & 평가"
        ],
        "en": [
          "Enterprise AI Reality",
          "Demo vs. Production",
          "Guardrails & Evals"
        ]
      },
      "title": {
        "ko": "왜 데모는 다 성공하고, 프로덕션은 실패하는가",
        "en": "Enterprise AI Reality — Why Demos Succeed & Production Fails"
      },
      "lead": {
        "ko": "요즘 반짝이는 데모 하나 만드는 건 주말이면 충분합니다. 규제가 엄격한 국내 대형 금융·엔터프라이즈 환경에서 진짜 승부는 프롬프트 바깥에서 갈립니다.",
        "en": "Anyone can build a shiny demo over a weekend now. Inside heavily regulated Korean financial and enterprise environments, the real battle happens outside the prompt."
      },
      "bottlenecks": [
        {
          "num": "01",
          "title": {
            "ko": "프롬프트보다 먼저 부딪히는 인프라·보안·망분리",
            "en": "Infra, Security & Network Walls Hit First"
          },
          "body": {
            "ko": "모델 정확도를 논하기 전에 '데이터가 사내망을 나갈 수 있는가', '내부 시스템 권한을 어떻게 위임할 것인가', '감사 로그가 남는가'에서 프로젝트의 절반이 멈춥니다.",
            "en": "Before prompt quality even matters, half of enterprise projects stall on air-gapped networks, data residency, IAM permissions, and audit trails."
          }
        },
        {
          "num": "02",
          "title": {
            "ko": "정책 동결 없는 스코프 팽창 & 평가 오너 부재",
            "en": "Scope Creep Without Frozen Policies or an Eval Owner"
          },
          "body": {
            "ko": "'이것도 되고 저것도 되게 해주세요'로 흐르면서 정작 업무 정책, 깔끔한 툴 스키마, 그리고 '이 정도면 합격'을 판정할 내부 오너가 없으면 PoC는 영원히 끝나지 않습니다.",
            "en": "Without frozen business policies, clean tool schemas, and one internal owner accountable for 'what good looks like,' a PoC bloats forever and never ships."
          }
        },
        {
          "num": "03",
          "title": {
            "ko": "'느낌(Vibes)'이 아니라 결정론적 가드레일과 골든 평가셋",
            "en": "'Vibes' vs. Deterministic Guardrails & Golden Evals"
          },
          "body": {
            "ko": "핵심 원칙은 단순합니다: '모델은 제안하고, 결정론적 시스템이 승인한다(The model proposes, deterministic systems authorize).' 여기에 고정된 골든 평가셋과 실패 유형 분류표(Failure Taxonomy)가 있어야 비로소 신뢰할 수 있는 시스템이 됩니다.",
            "en": "One golden rule: 'The model proposes; deterministic systems authorize.' Pair that with a frozen golden eval set and a real failure taxonomy — vibes don't pass compliance."
          }
        }
      ],
      "rubric": {
        "title": {
          "ko": "실전 PoC Go / No-Go 판정 기준 4가지",
          "en": "4-Point PoC Go / No-Go Rubric"
        },
        "items": [
          {
            "label": {
              "ko": "1. 측정 가능한 베이스라인",
              "en": "1. Measurable Baseline"
            },
            "detail": {
              "ko": "현재 사람이 쓰는 시간·오류율·비용이 숫자로 정의되어 있는가?",
              "en": "Is current human time, error rate, or cost actually measured?"
            }
          },
          {
            "label": {
              "ko": "2. 데이터·시스템 접근 경로",
              "en": "2. Real Data & Tool Access"
            },
            "detail": {
              "ko": "더미 데이터가 아니라 실제 업무 데이터와 API/권한 경로가 열려 있는가?",
              "en": "Do you have real workflow data and authorized tool interfaces, not toy mocks?"
            }
          },
          {
            "label": {
              "ko": "3. 내부 평가 오너 & 합격선",
              "en": "3. Named Eval Owner & Bar"
            },
            "detail": {
              "ko": "합격/불합격을 사인오프할 현업 책임자와 최소 20~50개 검증 케이스가 있는가?",
              "en": "Is there one business owner + a concrete golden test set to sign off?"
            }
          },
          {
            "label": {
              "ko": "4. 배포 경로와 예산 오너",
              "en": "4. Path to Prod & Budget"
            },
            "detail": {
              "ko": "PoC가 통과하면 바로 프로덕션으로 넘길 인프라·보안·예산 주체가 합의됐는가?",
              "en": "If the PoC passes, is there already an agreed infra, security, and budget path to production?"
            }
          }
        ]
      }
    },
    {
      "id": "chapter-3",
      "number": "03",
      "audience_tags": {
        "ko": [
          "오픈웨이트 vs. 폐쇄형 API",
          "데이터 주권",
          "AI 트렌드 필터링"
        ],
        "en": [
          "Open-Weights vs. Closed API",
          "Data Sovereignty",
          "Signal vs. Hype"
        ]
      },
      "title": {
        "ko": "오픈웨이트, 주권, 그리고 기업이 Mistral을 고르는 이유",
        "en": "Open-Weights, Sovereignty & Why Enterprises Pick Mistral"
      },
      "lead": {
        "ko": "엔터프라이즈 의사결정자들은 벤치마크 리더보드 1~2점 차이만으로 모델을 고르지 않습니다. 통제권, 단가, 보안, 그리고 함께 만들어 줄 파트너인지 봅니다.",
        "en": "Enterprise buyers rarely pick a model over a 1–2 point benchmark lead. They optimize for control, economics at scale, compliance, and co-engineering depth."
      },
      "comparison": {
        "title": {
          "ko": "기업이 실제로 비교하는 4가지 축 (Mistral vs. 블랙박스 API)",
          "en": "4 Axes Enterprises Actually Compare (Mistral vs. Black-Box APIs)"
        },
        "rows": [
          {
            "axis": {
              "ko": "데이터 주권 & 온프레미스",
              "en": "Sovereignty & On-Prem"
            },
            "detail": {
              "ko": "민감 데이터가 외부 클라우드로 나가지 않고 사내 VPC·온프레미스에서 완전 통제 가능",
              "en": "Run inside your own VPC or air-gapped on-prem — sensitive data never leaves your perimeter"
            }
          },
          {
            "axis": {
              "ko": "자산 소유 vs. 단순 렌탈",
              "en": "Own the Weights vs. Rent an API"
            },
            "detail": {
              "ko": "블랙박스 API를 빌려 쓰다 모델 버전이 바뀌어 서비스가 깨지는 리스크 없이, 우리만의 커스텀 가중치·레시피를 자산으로 소유",
              "en": "Own your fine-tuned weights and recipes instead of renting a black-box API that silently shifts underneath you"
            }
          },
          {
            "axis": {
              "ko": "대규모 레이턴시·비용 통제",
              "en": "Latency & Cost Control at Scale"
            },
            "detail": {
              "ko": "업무에 딱 맞는 크기의 특화 모델로 속도·추론 비용을 예측 가능하게 최적화",
              "en": "Right-sized specialized models give predictable latency and unit economics at high volume"
            }
          },
          {
            "axis": {
              "ko": "공동 엔지니어링 깊이",
              "en": "Co-Engineering Depth"
            },
            "detail": {
              "ko": "티켓 지원이 아니라 프론티어 연구·엔지니어링 팀이 현장에 들어와 함께 튜닝하고 배포",
              "en": "Hands-on frontier engineers and scientists co-building with your team, not generic ticket support"
            }
          }
        ]
      },
      "korea_fit": {
        "heading": {
          "ko": "왜 특히 한국 규제 산업에서 강하게 통하는가",
          "en": "Why This Resonates Sharply in Korea"
        },
        "body": {
          "ko": "금융·통신·공공·대규모 제조업 비중이 높은 한국은 망분리, 개인정보 규제, 기술 자립 니즈가 세계에서 가장 뚜렷한 시장 중 하나입니다. '외부 API에 핵심 업무를 통째로 맡길 수 없는' 기업일수록 소버린·커스텀 AI의 가치가 선명해집니다.",
          "en": "Korea's economy leans heavily on regulated finance, telecom, public sector, and advanced manufacturing — where strict network separation and IP protection are non-negotiable. The stricter the stakes, the clearer the case for sovereign, customizable AI."
        }
      },
      "signal_filter": {
        "heading": {
          "ko": "매일 쏟아지는 AI 소식, 휩쓸리지 않고 따라가는 법",
          "en": "Following AI Trends Without Drowning in Hype"
        },
        "body": {
          "ko": "SNS의 '세계 최초·충격' 스레드 95%는 건너뛰세요. 대신 딱 3가지만 봅니다: ① 모델·도구의 단가나 속도가 10배 바뀐 지점, ② 프로덕션 배포 패턴(평가·가드레일·툴 호출)의 변화, ③ 직접 써봤을 때 내 실제 업무 시간을 줄여주는가.",
          "en": "Ignore 95% of breathless 'THIS CHANGES EVERYTHING' threads. Track only three things: 1) 10× shifts in cost/latency/capability, 2) real production patterns (evals, tool use, guardrails), and 3) whether trying it yourself actually saves hours on real work."
        }
      }
    },
    {
      "id": "chapter-4",
      "number": "04",
      "audience_tags": {
        "ko": [
          "경영/경제 비개발 전공자",
          "전기전자공학 → PM/DS",
          "유럽 석사 & 영어 커리어"
        ],
        "en": [
          "Biz/Econ Non-CS Majors",
          "EE/Eng → PM/DS",
          "Europe & Global Careers"
        ]
      },
      "title": {
        "ko": "커리어 전환과 비개발·공학 학생을 위한 실전 플레이북",
        "en": "Career Transitions & The Student Playbook"
      },
      "lead": {
        "ko": "이커머스 PM에서 스타트업 창업, 그리고 글로벌 AI 랩까지. 산업은 매번 바뀌었지만, 나를 다음 단계로 데려다준 무기는 놀라울 만큼 똑같았습니다.",
        "en": "From e-commerce Senior PM to startup founder to a frontier AI lab. The industry changed every time — the transferable core barely changed at all."
      },
      "career_arc": [
        {
          "stage": {
            "ko": "쿠팡 Senior PM",
            "en": "Coupang Senior PM"
          },
          "changed": {
            "ko": "물류·커머스 도메인, 대규모 조직 내 지표 최적화",
            "en": "E-commerce & ops scale, metrics-driven execution inside a giant org"
          },
          "transferred": {
            "ko": "모호한 문제를 숫자와 구조로 쪼개는 힘, 엔지니어·운영팀 정렬",
            "en": "Framing ambiguous problems with rigor, aligning eng & ops"
          }
        },
        {
          "stage": {
            "ko": "스타트업 창업자",
            "en": "Startup Founder"
          },
          "changed": {
            "ko": "완전한 제로 베이스, 생존·영업·채용·제품을 동시에",
            "en": "Zero-to-one survival: selling, building, hiring all at once"
          },
          "transferred": {
            "ko": "정답 없는 상태에서 빠르게 가설 검증하고 오너십 끝까지 쥐기",
            "en": "Extreme ownership, rapid reality-testing with zero safety net"
          }
        },
        {
          "stage": {
            "ko": "Mistral AI DS",
            "en": "Mistral AI DS"
          },
          "changed": {
            "ko": "프론티어 AI 기술, 글로벌·엔터프라이즈 B2B 배포",
            "en": "Frontier AI stack, global regulated enterprise deployments"
          },
          "transferred": {
            "ko": "고객의 진짜 병목 정의 ↔ 기술 팀과 공동 해법 설계 ↔ 실제 성과 견인",
            "en": "Pinpointing true bottlenecks ↔ co-designing with engineers ↔ driving real outcomes"
          }
        }
      ],
      "tech_bar": {
        "heading": {
          "ko": "경영·경제 비개발 전공자의 현실적인 기술 커트라인",
          "en": "Exact Technical Bar for Business / Economics Majors"
        },
        "body": {
          "ko": "트랜스포머를 밑바닥부터 학습시킬 필요는 없습니다. 대신 이것만은 직접 만져보세요: ① API 호출과 JSON 툴 스키마 이해, ② 데이터 정제와 평가(Eval) 지표 설계, ③ 바이브 코딩이나 노코드·코드 도구로 작은 에이전트를 끝까지 띄워본 경험.",
          "en": "You don't need to train transformers from scratch. Do get hands-on with: 1) APIs & structured JSON tool schemas, 2) data hygiene & eval metrics, and 3) shipping a small working agent end-to-end using modern coding/API tools."
        }
      },
      "killer_project": {
        "badge": {
          "ko": "실무자가 진짜 감탄하는 학생 포트폴리오",
          "en": "The Student Project That Actually Impresses Practitioners"
        },
        "headline": {
          "ko": "화려한 챗봇 래퍼(Wrapper) 하나 더 만들지 마세요.",
          "en": "Stop building another flashy chatbot wrapper."
        },
        "steps": [
          {
            "step": "01",
            "text": {
              "ko": "지저분한 실제 업무 워크플로우 1개를 고른다 (예: 동아리 회계 정산, 학회 리서치 분류, 고객 문의 트리아지).",
              "en": "Pick ONE messy real workflow (e.g., club accounting triage, research intake, support routing)."
            }
          },
          {
            "step": "02",
            "text": {
              "ko": "작더라도 실제로 돌아가는 프로토타입을 API·바이브 코딩으로 빠르게 띄운다.",
              "en": "Ship a tiny working prototype quickly using APIs / vibe-coding."
            }
          },
          {
            "step": "03",
            "text": {
              "ko": "20~30개짜리 '골든 평가셋'과 명확한 채점 루브릭을 직접 만든다.",
              "en": "Build a 20–30 case golden eval set with an explicit scoring rubric."
            }
          },
          {
            "step": "04",
            "text": {
              "ko": "실제로 어디서 깨지는지 실패 유형(Failure Modes)을 기록하고, 체계적으로 개선한 1사이클의 전/후 숫자를 보여준다.",
              "en": "Log real failure modes and show ONE systematic before/after improvement cycle."
            }
          }
        ]
      },
      "extra_tracks": [
        {
          "audience": {
            "ko": "전기전자·공학 전공자 → PM / DS 전환",
            "en": "EE / Engineering Majors → PM / DS"
          },
          "advice": {
            "ko": "기술은 이미 충분한 무기입니다. 부족한 건 '스코프가 안 정해진 비즈니스 문제'를 떠안아 본 경험입니다. 스펙·정확도 언어를 '리스크·비용·일정'의 언어로 바꿔 말하는 연습을 시작하세요.",
            "en": "Your technical floor is already an asset. What's missing is owning unscoped business ambiguity. Practice translating specs and accuracy into risk, cost, and timeline."
          }
        },
        {
          "audience": {
            "ko": "유럽 석사·글로벌 커리어 & 영어 실력",
            "en": "European Master's, Global Careers & English"
          },
          "advice": {
            "ko": "유럽 석사는 '비자·네트워크·현지 진입 티켓'으로는 훌륭하지만, 학위 자체가 커리어를 보장하진 않습니다. 영어는 학원보다 '영어로 밥벌이하거나 설득해야 하는 환경(Stakes)'에 몸을 던졌을 때 가장 빨리 늡니다. 틀려도 회의실에서 먼저 입을 여세요.",
            "en": "A European master's is a great entry ticket for visa & network, not a magic career guarantee. And English grows fastest under real stakes, not passive study — put yourself in rooms where you have to persuade in English, imperfect grammar and all."
          }
        }
      ]
    },
    {
      "id": "chapter-5",
      "number": "05",
      "audience_tags": {
        "ko": [
          "깊은 사고·성장 질문",
          "암묵지·전략·불확실성",
          "잘 사는 법"
        ],
        "en": [
          "Deep Thinking & Growth",
          "Strategy & Unknowns",
          "Living Well"
        ]
      },
      "title": {
        "ko": "생각하고, 배우고, 잘 살아가는 법 (솔직 Q&A 카드)",
        "en": "Thinking, Learning & Living Well (Candid Q&A Cards)"
      },
      "lead": {
        "ko": "사전 질문 중에는 커리어 스킬을 넘어 '어떻게 사고하고 성장할 것인가'를 묻는 묵직한 질문들이 있었습니다. 각 카드를 눌러 솔직한 제 답을 확인해 보세요.",
        "en": "Several of your pre-questions went deeper than career tactics — asking how to think, learn, and live well. Tap any card for my unvarnished take."
      },
      "cards": [
        {
          "id": "q-tacit",
          "question": {
            "ko": "암묵지를 어떻게 정리하고 구조적으로 문제를 푸나요?",
            "en": "How do you manage tacit knowledge & structured problem-solving?"
          },
          "short_answer": {
            "ko": "모든 걸 노션에 정리하려다 지치지 마세요. '결정'과 '재사용할 원칙'만 남기세요.",
            "en": "Don't try to document everything — anchor on decisions and reusable heuristics."
          },
          "detail": {
            "ko": "완벽한 지식 아카이브를 만들려다 보면 정리 자체가 일이 됩니다. 저는 중요한 의사결정을 내릴 때 딱 3줄만 적습니다: ① 어떤 가설로 골랐는가, ② 무엇이 틀리면 바꿀 것인가, ③ 다음에 비슷한 상황이 오면 쓸 1줄 원칙. 이게 쌓이면 진짜 자기만의 무기(암묵지)가 됩니다.",
            "en": "Trying to archive everything turns note-taking into procrastination. Whenever I make a real call, I log three lines: 1) the hypothesis, 2) what would make me reverse it, and 3) one heuristic to reuse next time. That's how tacit knowledge compounds."
          }
        },
        {
          "id": "q-overload",
          "question": {
            "ko": "정보와 자극이 너무 많습니다. 인지 과부하를 어떻게 다루나요?",
            "en": "How do you handle cognitive & attention overload?"
          },
          "short_answer": {
            "ko": "필터는 하나면 충분합니다: '이번 달 내 행동을 바꾸는 정보인가?'",
            "en": "One filter beats twenty apps: 'Does this change an action I'll take this month?'"
          },
          "detail": {
            "ko": "뉴스레터 20개 구독해 놓고 불안만 키우는 건 최악입니다. 당장 이번 달 내 일이나 선택을 바꾸지 않는 정보는 과감히 놓쳐도 괜찮습니다. FOMO를 줄이는 가장 좋은 방법은 더 빨리 읽는 게 아니라, 읽을 대상을 80% 잘라내는 겁니다.",
            "en": "Subscribing to 20 newsletters just manufactures anxiety. If a piece of information won't change anything you do this month, let yourself miss it. You beat FOMO by cutting 80% of your inputs, not reading faster."
          }
        },
        {
          "id": "q-strategy",
          "question": {
            "ko": "전략적 사고는 어디서 나오나요? 역사와 트렌드의 관계는?",
            "en": "Where does strategic thinking come from? (History + Current Trends)"
          },
          "short_answer": {
            "ko": "전략 = 역사(안 바뀌는 것) + 현재 트렌드(지금 바뀌는 속도).",
            "en": "Strategy = History (what doesn't change) + Current Trends (rate of change today)."
          },
          "detail": {
            "ko": "역사를 읽으면 인간의 욕망, 조직의 인센티브, 권력 이동 같은 '절대 잘 안 바뀌는 구조'가 보입니다. 현재 트렌드를 보면 기술 역량과 비용 곡선이 '얼마나 빠르게 꺾이는지'가 보입니다. 이 두 렌즈를 겹쳐야 거품에 속지 않고 진짜 기회를 잡습니다.",
            "en": "History teaches what barely changes: human nature, institutional incentives, power dynamics. Current trends tell you the exact slope of today's capability and cost curves. Overlap both lenses and you stop getting fooled by hype."
          }
        },
        {
          "id": "q-unknowns",
          "question": {
            "ko": "내가 뭘 모르는지도 모르는 상태(Unknown-unknowns)가 두렵습니다.",
            "en": "How do you face 'unknown-unknowns'?"
          },
          "short_answer": {
            "ko": "어둠 속에서 머리로만 고민하지 말고, 가장 작은 실험으로 현실의 피드백을 꺼내세요.",
            "en": "Stop overthinking in the dark — run the smallest concrete test to get reality's feedback."
          },
          "detail": {
            "ko": "책상 앞에서 아무리 시뮬레이션을 돌려도 '내가 모르는 변수'는 절대 안 보입니다. 고객에게 10분짜리 프로토타입을 던져보거나, 현업자 한 명에게 초안을 보여주며 부딪혀야 숨어 있던 진짜 문제가 튀어나옵니다. 불확실성을 줄이는 유일한 방법은 접촉 면적을 늘리는 겁니다.",
            "en": "No amount of whiteboard brooding reveals variables you don't know exist. Put a 10-minute prototype in front of a user or show a rough draft to a practitioner — reality immediately exposes what you missed. Contact beats speculation."
          }
        },
        {
          "id": "q-reflection",
          "question": {
            "ko": "성장 기록과 회고(Reflection)는 어떻게 하시나요?",
            "en": "How do you run growth logs and reflection loops?"
          },
          "short_answer": {
            "ko": "결과가 아니라 '의사결정 과정'을 회고하세요 (Act 1을 기억하시죠!).",
            "en": "Post-mortem your decisions, not just your outcomes (remember Act 1!)."
          },
          "detail": {
            "ko": "운이 좋아서 맞은 걸 실력으로 착각하면 다음 판에서 크게 다칩니다. 분기마다 '내가 잘한 결과'보다 '당시 어떤 정보로, 어떤 가정을 믿고, 왜 그 결정을 내렸는가'를 복기합니다. Act 1의 1번·2번 시나리오처럼 결과와 판단의 질을 분리해야 진짜 성장합니다.",
            "en": "Mistaking luck for skill will wreck you on the next bet. Every quarter, I review *why* I made a decision with the info I had then — separating decision quality from outcome luck, just like Scenarios 1 and 2."
          }
        },
        {
          "id": "q-living",
          "question": {
            "ko": "문득 '나 지금 잘 살고 있나?' 싶을 때는 어떻게 답하시나요?",
            "en": "How do you answer 'Am I living well?'"
          },
          "short_answer": {
            "ko": "인생은 실시간 KPI 대시보드가 아닙니다. 일·관계·호기심의 정렬만 가끔 확인하세요.",
            "en": "Life isn't a KPI dashboard. Just check alignment on work, relationships, and curiosity."
          },
          "detail": {
            "ko": "매일 최적화하고 남과 비교하면 아무리 올라가도 불안합니다. 저는 가끔 멈춰서 세 가지만 봅니다. ① 지금 하는 일이 나를 조금이라도 성장시키고 있는가, ② 사랑하는 사람들과 충분히 시간을 보내고 있는가, ③ 여전히 세상 어딘가에 호기심이 남아 있는가. 셋 중 둘만 켜져 있어도 꽤 잘 살고 있는 겁니다.",
            "en": "Constant optimization against other people's scoreboards guarantees misery. Every so often I check three lights: 1) Is my work stretching me? 2) Am I showing up for the people I love? 3) Am I still curious? If two of three are green, you're doing fine."
          }
        }
      ]
    }
  ],
  "act3_reveal": {
    "spoiler_gate": {
      "badge": {
        "ko": "ACT 3 · 마지막 커튼콜 (스포일러 주의)",
        "en": "ACT 3 · Final Curtain Call (Spoiler Protected)"
      },
      "prompt": {
        "ko": "Act 1과 Act 2를 모두 보신 뒤에 열어주세요.",
        "en": "Open this once we've walked through Act 1 & Act 2."
      },
      "button": {
        "ko": "마지막 반전 열기 →",
        "en": "Reveal the Curtain Call →"
      }
    },
    "headline": {
      "ko": "마지막 이야기 하나 — 이 웹앱의 코드는 내가 한 줄도 쓰지 않았다.",
      "en": "One last thing — I didn't write a single line of code for this app."
    },
    "subhead": {
      "ko": "지금 여러분이 클릭하며 보고 있는 이 인터랙티브 발표 웹앱은, 저의 판단과 AI 에이전트 팀의 실행이 합쳐져 만들어졌습니다.",
      "en": "This entire bilingual playable web app you've been clicking through was built by combining my human judgment with an AI agent team's execution."
    },
    "split": {
      "human": {
        "badge": {
          "ko": "오직 나만 할 수 있었던 것 (Human Judgment)",
          "en": "What Only I Could Bring (Human Judgment)"
        },
        "items": {
          "ko": [
            "여러분이 보내준 사전 질문을 하나하나 읽고 숨은 불안과 핵심을 짚어내기",
            "포장된 성공담 대신 실제 내 인생의 날것 같은 3번의 갈림길 고르기",
            "학생 개인정보 보호와 고객사 기밀(NDA)의 명확한 경계선 긋기",
            "현장 경험에 비춰 '진짜 실무'와 'AI 거품(Hype)'을 가려내고 톤 조율하기"
          ],
          "en": [
            "Reading every single pre-question carefully to spot the real anxieties beneath",
            "Choosing 3 unvarnished turning points from my own life instead of corporate fluff",
            "Setting hard privacy & confidentiality boundaries (zero PII, zero NDA leaks)",
            "Separating real enterprise truth from AI hype and steering voice, pacing & taste"
          ]
        }
      },
      "ai": {
        "badge": {
          "ko": "내 AI 에이전트 팀이 해낸 것 (AI Execution)",
          "en": "What My AI Agent Team Built (AI Execution)"
        },
        "items": {
          "ko": [
            "오케스트레이터 + 5명의 특화 서브 에이전트가 병렬로 협업",
            "시나리오 구조화, 이중언어(KR/EN) 카피 정제, 디자인 시스템 설계",
            "반응형 인터랙티브 프론트엔드 코드 작성, QA 검증, GitHub 라이브 배포까지 완주",
            "내가 슬라이드 폰트 맞추고 코딩할 시간에, 정작 '무슨 얘기를 할지'에 100% 집중하게 해줌"
          ],
          "en": [
            "1 Orchestrator coordinating 5 specialized sub-agents in parallel",
            "Narrative structuring, bilingual (KR/EN) spec writing, and visual design system",
            "Interactive frontend engineering, automated QA verification, and live GitHub publishing",
            "Freeing 100% of my energy to focus on *what is actually worth saying*"
          ]
        }
      }
    },
    "pipeline": {
      "title": {
        "ko": "이 발표를 만든 5-에이전트 파이프라인",
        "en": "The 5-Agent Pipeline Behind This Talk"
      },
      "orchestrator": {
        "ko": "Orchestrator (방향 조율 · 품질 게이트 · 통합)",
        "en": "Orchestrator (Direction · Quality Gates · Integration)"
      },
      "agents": [
        {
          "step": "01",
          "name": {
            "ko": "Scenario Architect",
            "en": "Scenario Architect"
          },
          "role": {
            "ko": "3-Act 서사·분기 시나리오·한/영 콘텐츠 스펙 설계",
            "en": "3-Act narrative, branching scenarios & bilingual content spec"
          }
        },
        {
          "step": "02",
          "name": {
            "ko": "Design Director",
            "en": "Design Director"
          },
          "role": {
            "ko": "Mistral 감성의 비주얼 시스템·타이포·인터랙션 설계",
            "en": "Mistral-inspired visual system, typography & interaction craft"
          }
        },
        {
          "step": "03",
          "name": {
            "ko": "Frontend Engineer",
            "en": "Frontend Engineer"
          },
          "role": {
            "ko": "단일 페이지 플레이어블 웹앱 전체 구현",
            "en": "Full interactive playable web app engineering"
          }
        },
        {
          "step": "04",
          "name": {
            "ko": "QA & Privacy Auditor",
            "en": "QA & Privacy Auditor"
          },
          "role": {
            "ko": "인터랙션 테스트, 한/영 검수, 개인정보·기밀 누수 제로 검증",
            "en": "Interaction QA, bilingual audit & zero-PII / zero-NDA verification"
          }
        },
        {
          "step": "05",
          "name": {
            "ko": "Release & Deploy",
            "en": "Release & Deploy"
          },
          "role": {
            "ko": "GitHub 정적 호스팅 빌드 및 라이브 URL 퍼블리싱",
            "en": "Static build & live web publishing via GitHub"
          }
        }
      ]
    },
    "sanitized_prompt": {
      "title": {
        "ko": "실제 브리프 요약 (민감정보 제거 버전)",
        "en": "Sanitized Core Brief (Privacy & NDA Redacted)"
      },
      "code": {
        "ko": "목표: 고려대 경영대 F.C.C. Mistral AI 세션을 뻔한 PPT 대신 '직접 플레이하는 웹 발표'로 만들어줘.\n\n1. Act 1 — 내 실제 갈림길 3개 (수능 재수 vs 고향 공단 / 4학년 교환학생 / 안정된 회사 vs 불확실한 도약). 3번은 정답을 주지 말고 제4의 벽을 깨며 '결말은 내가 직접 쓴다'로 마무리해줘.\n2. Act 2 — 학생들이 사전에 보낸 질문 주제(DS 직무, 엔터프라이즈 프로덕션 실패 이유, 오픈웨이트·주권, 비개발/공학 커리어, 깊은 사고법)를 전부 담되, 학생 이름·연락처와 고객사 기밀은 절대 넣지 마.\n3. Act 3 — 스포일러 가드 뒤에 '이 웹앱 코드는 한 줄도 안 썼다'는 반전과 인간 판단 vs AI 실행의 차이를 솔직하게 보여줘.\n4. 톤: 진정성 있고 담백하게, 약간의 유머, 설교 금지, 한/영 완벽 지원.",
        "en": "Goal: Turn my Korea Univ. Business School F.C.C. Mistral AI session into a playable web presentation instead of another corporate PPT.\n\n1. Act 1 — My 3 real life forks (CSAT retake vs hometown industrial job / senior-year exchange / stable peak vs unknown leap). On Fork 3, break the 4th wall: no preset ending — we write it ourselves.\n2. Act 2 — Answer every student pre-question theme (DS role, why enterprise AI fails in prod, open-weights & sovereignty, non-CS/EE playbooks, deep thinking) with ZERO student PII and ZERO confidential client details.\n3. Act 3 — Behind a spoiler gate, reveal I didn't write a single line of code, showing the honest split between human judgment and AI execution.\n4. Voice: Candid, sharp, slightly wry, zero preaching, full KR + EN."
      }
    },
    "unifying_punchline": {
      "badge": {
        "ko": "Act 1 + Act 2 + Act 3를 관통하는 단 하나의 결론",
        "en": "The One Thread Tying Act 1, Act 2 & Act 3 Together"
      },
      "points": [
        {
          "title": {
            "ko": "평균 수준의 BAU 실행은 이미 상품화(Commoditized)되었습니다.",
            "en": "Average BAU execution is already commoditized."
          },
          "body": {
            "ko": "깔끔한 슬라이드 만들기, 평범한 코드 짜기, 요약 정리 — 이제 에이전트가 몇 분 만에 합니다.",
            "en": "Pretty slides, boilerplate code, routine summaries — agents already do them in minutes."
          }
        },
        {
          "title": {
            "ko": "그래서 '데모'의 가치는 0에 수렴하고, 프로덕션 AI는 더 어려워졌습니다.",
            "en": "That's also why a demo is now worth nearly zero — and production AI is hard."
          },
          "body": {
            "ko": "누구나 그럴듯한 데모를 띄우는 시대에, 진짜 가치는 현장의 제약·정책·평가 기준을 꿰뚫어 '실제로 돌아가게 만드는 힘'에 있습니다.",
            "en": "When anyone can spin up a slick demo, real value moves to navigating constraints, policies, and evals to make systems actually work."
          }
        }
      ],
      "final_statement": {
        "ko": "이제 여러분의 진짜 경쟁력은 문법 암기나 예쁜 장표가 아닙니다. 나만의 서사를 만들고, 엉킨 문제를 정의하고, 무엇이 진짜인지 가려내는 안목과 검증력을 기르며 — AI를 레버리지 삼아 끝까지 세상에 내놓는 힘입니다.",
        "en": "Your real edge isn't memorizing syntax or polishing slides. It's building your own narrative, framing messy problems, sharpening taste and verification judgment — and shipping real things with AI as leverage."
      },
      "closing_signoff": {
        "ko": "이제 마이크를 넘깁니다. 편하게 무엇이든 물어보세요. — 박영진",
        "en": "Floor is yours. Ask me anything. — Youngjin"
      }
    }
  },
  "ui": {
    "brand_title": {
      "ko": "F.C.C. · Mistral AI",
      "en": "F.C.C. · Mistral AI"
    },
    "skip_to_content": {
      "ko": "본문으로 건너뛰기",
      "en": "Skip to main content"
    },
    "lang_toggle_label": {
      "ko": "언어 전환 (단축키 L)",
      "en": "Switch language (Shortcut L)"
    },
    "presenter_btn": {
      "ko": "발표 모드",
      "en": "Presenter"
    },
    "presenter_btn_active": {
      "ko": "발표 중",
      "en": "Presenting"
    },
    "presenter_aria": {
      "ko": "발표 모드 전환 (단축키 P)",
      "en": "Toggle Presenter Mode (Shortcut P)"
    },
    "shortcuts_btn_aria": {
      "ko": "키보드 단축키 보기 (?)",
      "en": "Show keyboard shortcuts (?)"
    },
    "nav_aria": {
      "ko": "세션 탐색",
      "en": "Session navigation"
    },
    "nav_curtain": {
      "ko": "커튼콜",
      "en": "Curtain Call"
    },
    "intro_secondary_cta": {
      "ko": "Act 2 · 필드 가이드 Q&A 바로 보기",
      "en": "Jump to Act 2 · Field Guide Q&A"
    },
    "speaker_icebreaker_label": {
      "ko": "시작 전 짧은 해명",
      "en": "Quick Disclaimer"
    },
    "scenario_prefix": {
      "ko": "SCENARIO",
      "en": "SCENARIO"
    },
    "vote_toggle": {
      "ko": "현장 투표",
      "en": "Room Vote"
    },
    "vote_total": {
      "ko": "표",
      "en": "votes"
    },
    "vote_reset": {
      "ko": "초기화",
      "en": "Reset"
    },
    "vote_hint": {
      "ko": "선택지를 누르기 전에 손을 들어 실시간으로 집계해 보세요.",
      "en": "Tally hands in the room before locking in a choice."
    },
    "choice_prefix": {
      "ko": "CHOICE",
      "en": "CHOICE"
    },
    "beat_connector": {
      "ko": "그리고 시간이 흐른 뒤",
      "en": "THEN, OVER TIME"
    },
    "peek_close_cta": {
      "ko": "선택한 경로만 다시 보기",
      "en": "Back to selected path"
    },
    "your_pick_badge": {
      "ko": "선택한 길",
      "en": "Your Pick"
    },
    "alternate_path_badge": {
      "ko": "다른 선택지",
      "en": "Alternate Path"
    },
    "next_scenario_cta": {
      "ko": "다음 갈림길로 →",
      "en": "Next Fork →"
    },
    "fourth_wall_hint": {
      "ko": "클릭 · Space · → 키로 다음 문장",
      "en": "Click · Space · → for next line"
    },
    "fourth_wall_show_all": {
      "ko": "한 번에 보기",
      "en": "Show all"
    },
    "fourth_wall_replay": {
      "ko": "시나리오 3 다시 보기",
      "en": "Replay Fork 03"
    },
    "fourth_wall_chosen_note": {
      "ko": "어느 쪽을 골라도, 이 장면에는 정해진 결말이 없습니다.",
      "en": "Whichever option you picked, there is no preset ending here."
    },
    "act2_eyebrow": {
      "ko": "ACT 2 · FIELD GUIDE Q&A",
      "en": "ACT 2 · FIELD GUIDE Q&A"
    },
    "chapter_short_labels": {
      "ko": [
        "01 역할 지도",
        "02 데모→프로덕션",
        "03 오픈·소버린",
        "04 커리어 플레이북",
        "05 깊은 질문들"
      ],
      "en": [
        "01 Role Map",
        "02 Demo → Prod",
        "03 Open & Sovereign",
        "04 Career Playbook",
        "05 Reflections"
      ]
    },
    "prev_chapter": {
      "ko": "← 이전 챕터",
      "en": "← Previous Chapter"
    },
    "next_chapter": {
      "ko": "다음 챕터 →",
      "en": "Next Chapter →"
    },
    "ch1_you_are_here": {
      "ko": "현재 포지션",
      "en": "Current Seat"
    },
    "ch1_balance_title": {
      "ko": "비즈니스 전략 ↔ 기술 깊이 균형",
      "en": "Business Framing ↔ Technical Depth"
    },
    "ch1_biz_label": {
      "ko": "비즈니스·고객",
      "en": "Business & Customer"
    },
    "ch1_tech_label": {
      "ko": "기술·엔지니어링",
      "en": "Technical & Engineering"
    },
    "ch1_partners_label": {
      "ko": "매일 협업하는 파트너",
      "en": "Daily Collaborators"
    },
    "ch1_stage_label": {
      "ko": "필드 라이프사이클",
      "en": "Field Lifecycle"
    },
    "ch2_matrix_title": {
      "ko": "1일 데모 vs. 실전 프로덕션 한눈에 비교",
      "en": "Weekend Demo vs. Production Reality"
    },
    "ch2_demo_col": {
      "ko": "주말 데모 (Demo)",
      "en": "Weekend Demo"
    },
    "ch2_prod_col": {
      "ko": "실전 프로덕션 (Prod)",
      "en": "Enterprise Production"
    },
    "ch2_check_all": {
      "ko": "전체 체크",
      "en": "Check All"
    },
    "ch2_reset_checks": {
      "ko": "초기화",
      "en": "Reset"
    },
    "ch2_verdict_label": {
      "ko": "PoC 준비도 판정",
      "en": "PoC Readiness Verdict"
    },
    "ch2_verdicts": {
      "nogo": {
        "title": {
          "ko": "No-Go · 데모 함정 위험",
          "en": "No-Go · Demo Trap Risk"
        },
        "desc": {
          "ko": "지금 시작하면 멋진 시연만 남고 프로덕션 전환 없이 끝날 가능성이 높습니다.",
          "en": "Starting now risks a flashy demo that stalls before production."
        }
      },
      "conditional": {
        "title": {
          "ko": "Conditional · 스코프 축소 및 선결 조건 필요",
          "en": "Conditional · Narrow Scope First"
        },
        "desc": {
          "ko": "핵심 조건이 일부 비어 있습니다. 빠진 게이트를 먼저 닫고 착수하세요.",
          "en": "Some gates are open. Lock down the missing prerequisites before kickoff."
        }
      },
      "go": {
        "title": {
          "ko": "Go · 프로덕션 지향 PoC 착수 가능",
          "en": "Go · Production-Ready PoC"
        },
        "desc": {
          "ko": "베이스라인·데이터·평가 오너·배포 경로가 모두 정렬되었습니다.",
          "en": "Baseline, real data, eval owner, and path to production are aligned."
        }
      }
    },
    "ch3_lens_label": {
      "ko": "관점 필터",
      "en": "Decision Lens"
    },
    "ch3_lenses": [
      {
        "id": "all",
        "label": {
          "ko": "전체 보기",
          "en": "All Views"
        }
      },
      {
        "id": "security",
        "label": {
          "ko": "보안·주권 (CTO)",
          "en": "Security & Sovereignty"
        }
      },
      {
        "id": "economics",
        "label": {
          "ko": "비용·자산 (CFO)",
          "en": "Economics & Ownership"
        }
      },
      {
        "id": "korea",
        "label": {
          "ko": "한국 규제 환경",
          "en": "Korea Regulated"
        }
      }
    ],
    "ch3_col_axis": {
      "ko": "비교 축",
      "en": "Dimension"
    },
    "ch3_col_mistral": {
      "ko": "Mistral AI (오픈웨이트·커스텀)",
      "en": "Mistral AI (Open-Weights & Custom)"
    },
    "ch3_col_closed": {
      "ko": "일반 블랙박스 API",
      "en": "Closed Black-Box API"
    },
    "ch4_changed_label": {
      "ko": "바뀐 것",
      "en": "What Changed"
    },
    "ch4_transferred_label": {
      "ko": "그대로 통했던 핵심 무기",
      "en": "What Transferred"
    },
    "ch4_compare_title": {
      "ko": "채용 담당자가 보는 포트폴리오 차이",
      "en": "Portfolio Contrast: What Stands Out"
    },
    "ch4_wrapper_title": {
      "ko": "흔한 챗봇 래퍼 데모",
      "en": "Flashy Chatbot Wrapper"
    },
    "ch4_eval_title": {
      "ko": "평가 루프(Eval-Loop) 실전 프로젝트",
      "en": "Eval-Loop Real-World Project"
    },
    "ch5_expand_all": {
      "ko": "모두 펼치기",
      "en": "Expand All"
    },
    "ch5_collapse_all": {
      "ko": "모두 접기",
      "en": "Collapse All"
    },
    "act3_eyebrow": {
      "ko": "BEHIND THE CURTAIN · CURTAIN CALL",
      "en": "BEHIND THE CURTAIN · CURTAIN CALL"
    },
    "act3_pipeline_hint": {
      "ko": "각 에이전트 노드를 클릭해 역할과 연결 흐름을 확인하세요.",
      "en": "Click any agent node to inspect its role in the workflow."
    },
    "act3_orchestrator_badge": {
      "ko": "ORCHESTRATOR",
      "en": "ORCHESTRATOR"
    },
    "act3_inspector_mandate": {
      "ko": "핵심 역할 및 산출물",
      "en": "Mandate & Deliverable"
    },
    "act3_inspector_why": {
      "ko": "분리 설계한 이유",
      "en": "Why This Specialized Role Matters"
    },
    "act3_prompt_badge": {
      "ko": "민감정보 제거됨",
      "en": "Sanitized"
    },
    "act3_prompt_expand": {
      "ko": "전체 펼치기",
      "en": "Expand Full Brief"
    },
    "act3_prompt_collapse": {
      "ko": "접기",
      "en": "Collapse"
    },
    "act3_prompt_copy": {
      "ko": "브리프 복사",
      "en": "Copy Brief"
    },
    "act3_prompt_copied": {
      "ko": "복사됨 ✓",
      "en": "Copied ✓"
    },
    "act3_back_act2": {
      "ko": "← Act 2 필드 가이드로 돌아가기",
      "en": "← Back to Act 2 Field Guide"
    },
    "act3_restart_act1": {
      "ko": "Act 1 처음부터 다시 플레이",
      "en": "Restart from Act 1"
    },
    "footer_org": {
      "ko": "고려대학교 경영대학 · Friday Career Chat",
      "en": "Korea University Business School · Friday Career Chat"
    },
    "footer_curtain_btn": {
      "ko": "마지막 한 가지",
      "en": "One Last Thing"
    },
    "footer_shortcuts": {
      "ko": "단축키 (?)",
      "en": "Shortcuts (?)"
    },
    "modal_shortcuts_title": {
      "ko": "키보드 단축키",
      "en": "Keyboard Shortcuts"
    },
    "modal_close": {
      "ko": "닫기",
      "en": "Close"
    },
    "shortcuts_list": [
      {
        "key": "← / →",
        "desc": {
          "ko": "이전 / 다음 시나리오 또는 챕터 이동",
          "en": "Previous / next fork or chapter"
        }
      },
      {
        "key": "Space / Enter",
        "desc": {
          "ko": "시나리오 3 문장 한 줄씩 넘기기",
          "en": "Advance Fork 03 lines one by one"
        }
      },
      {
        "key": "L",
        "desc": {
          "ko": "한국어 / English 즉시 전환",
          "en": "Toggle Korean / English instantly"
        }
      },
      {
        "key": "P",
        "desc": {
          "ko": "발표(Zoom) 모드 켜기 / 끄기",
          "en": "Toggle Presenter (Zoom) Mode"
        }
      },
      {
        "key": "R",
        "desc": {
          "ko": "마지막 커튼콜로 바로 이동",
          "en": "Jump straight to Curtain Call"
        }
      },
      {
        "key": "?",
        "desc": {
          "ko": "단축키 안내 열기 / 닫기",
          "en": "Toggle this shortcuts panel"
        }
      },
      {
        "key": "Esc",
        "desc": {
          "ko": "열린 창 닫기 또는 발표 모드 종료",
          "en": "Close modal or exit Presenter Mode"
        }
      }
    ]
  },
  "enrichment": {
    "ch1_role_meta": [
      {
        "stage": {
          "ko": "01 · Discovery",
          "en": "01 · Discovery"
        },
        "bizPct": 85,
        "techPct": 15,
        "partners": [
          1,
          4
        ]
      },
      {
        "stage": {
          "ko": "02 · Scoping & Landing",
          "en": "02 · Scoping & Landing"
        },
        "bizPct": 60,
        "techPct": 40,
        "partners": [
          0,
          2,
          3,
          4
        ]
      },
      {
        "stage": {
          "ko": "03 · Build & Ship",
          "en": "03 · Build & Ship"
        },
        "bizPct": 25,
        "techPct": 75,
        "partners": [
          1,
          3,
          4
        ]
      },
      {
        "stage": {
          "ko": "04 · Tune & Eval",
          "en": "04 · Tune & Eval"
        },
        "bizPct": 15,
        "techPct": 85,
        "partners": [
          1,
          2
        ]
      },
      {
        "stage": {
          "ko": "05 · Infra & Scale",
          "en": "05 · Infra & Scale"
        },
        "bizPct": 20,
        "techPct": 80,
        "partners": [
          0,
          1,
          2
        ]
      }
    ],
    "ch2_demo_vs_prod": [
      {
        "dim": {
          "ko": "데이터",
          "en": "Data"
        },
        "demo": {
          "ko": "깔끔하게 고른 샘플 5개",
          "en": "5 hand-picked clean samples"
        },
        "prod": {
          "ko": "누락·예외·권한이 얽힌 실제 사내 데이터",
          "en": "Messy, permissioned enterprise records"
        }
      },
      {
        "dim": {
          "ko": "품질 기준",
          "en": "Quality Bar"
        },
        "demo": {
          "ko": "눈으로 보고 그럴듯하면 통과 (Vibes)",
          "en": "Looks cool in a live meeting (vibes)"
        },
        "prod": {
          "ko": "골든 평가셋 + 실패 유형별 허용 한계선",
          "en": "Golden eval set + failure taxonomy"
        }
      },
      {
        "dim": {
          "ko": "권한·실행",
          "en": "Authorization"
        },
        "demo": {
          "ko": "모델이 바로 답을 내고 끝",
          "en": "Model answers directly with no stakes"
        },
        "prod": {
          "ko": "모델은 제안하고 결정론적 시스템이 승인",
          "en": "Model proposes; deterministic systems authorize"
        }
      },
      {
        "dim": {
          "ko": "인프라·보안",
          "en": "Security & Infra"
        },
        "demo": {
          "ko": "개인 API 키로 퍼블릭 클라우드 호출",
          "en": "Public API call from a laptop"
        },
        "prod": {
          "ko": "망분리, 데이터 주권, IAM, 감사 로그 필수",
          "en": "Air-gapped VPC, residency, IAM & audit logs"
        }
      }
    ],
    "ch3_row_meta": [
      {
        "lenses": [
          "security",
          "korea"
        ],
        "closed": {
          "ko": "외부 멀티테넌트 클라우드 전송 전제, 망분리 환경 제약",
          "en": "Requires external cloud transit; friction in air-gapped networks"
        }
      },
      {
        "lenses": [
          "economics",
          "security"
        ],
        "closed": {
          "ko": "모델 업그레이드·정책 변경 시 동작 변화 위험, 영구 종속",
          "en": "Silent upstream model drift and ongoing vendor lock-in"
        }
      },
      {
        "lenses": [
          "economics",
          "korea"
        ],
        "closed": {
          "ko": "범용 대형 모델 고정 과금으로 대규모 트래픽 시 단가 급증",
          "en": "One-size-fits-all token pricing spikes at enterprise volume"
        }
      },
      {
        "lenses": [
          "korea",
          "security"
        ],
        "closed": {
          "ko": "표준 문서와 티켓 중심 지원, 깊은 현장 공동 설계 한계",
          "en": "Standard docs and ticket queues with limited co-engineering"
        }
      }
    ],
    "ch4_wrapper_points": {
      "ko": [
        "프롬프트 한 장에 UI만 입힌 일회성 시연",
        "성공한 스크린샷 2장만 첨부, 실패 사례 기록 없음",
        "비용·지연시간·정확도 개선 전후 비교 데이터 부재"
      ],
      "en": [
        "One-prompt UI wrapper with no real workflow constraints",
        "Cherry-picked happy-path screenshots, zero failure logs",
        "No baseline, no rubric, no measurable before/after lift"
      ]
    },
    "ch5_theme_tags": {
      "ko": [
        "암묵지",
        "인지 부하",
        "전략 사고",
        "불확실성",
        "회고 루프",
        "삶의 정렬"
      ],
      "en": [
        "Tacit",
        "Focus",
        "Strategy",
        "Unknowns",
        "Reflection",
        "Alignment"
      ]
    },
    "act3_agent_why": {
      "ko": [
        "발표의 서사·감정선·이중언어 톤을 코드 구현과 분리해 문장의 밀도를 먼저 고정했습니다.",
        "색상·타이포·모바일/Zoom 발표 가독성 규칙을 별도 명세로 분리해 흔한 템플릿 느낌을 차단했습니다.",
        "완성된 콘텐츠와 디자인 명세만 보고 구현에 집중해 제로 의존성 정적 웹앱을 깔끔하게 조립했습니다.",
        "만든 에이전트가 스스로 검수하지 않고 독립 QA가 개인정보·기밀·스포일러 누수를 교차 검증했습니다.",
        "검증이 끝난 산출물만 정적 호스팅 경로로 분리 배포해 발표 직전까지 안정성을 확보했습니다."
      ],
      "en": [
        "Separating narrative craft and bilingual copy from coding kept every sentence crisp and authentic.",
        "Defining typography, contrast, dark transitions, and Zoom/mobile ergonomics upfront prevented generic UI.",
        "Implementing directly against frozen content and design specs produced clean, zero-dependency static code.",
        "An independent auditor verified privacy, confidentiality, bilingual parity, and spoiler guards.",
        "Isolating static release packaging kept deployment repeatable and ready for live sharing."
      ]
    }
  }
};
  if (typeof module !== "undefined" && module.exports) {
    module.exports = FCC_DATA;
  }
  if (root) {
    root.FCC_DATA = FCC_DATA;
  }
})(typeof window !== "undefined" ? window : globalThis);
