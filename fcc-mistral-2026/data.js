(function (root) {
  var FCC_DATA = {
  "meta": {
    "version": "1.1.0",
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
      "ko": "정답 없는 갈림길, 그리고 AI 시대의 실력",
      "en": "Unscripted Forks and What Still Matters in the AI Era"
    },
    "subtitle": {
      "ko": "Mistral AI 서울 오피스 창립 멤버가 나누는 커리어 선택, 엔터프라이즈 AI 현장, 사고의 기준",
      "en": "A candid session on career decisions, enterprise AI in practice, and how to build lasting judgment"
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
          "label": "ACT 2 · 사전 질문 정리"
        },
        {
          "id": "act3",
          "label": "ACT 3 · 마지막 이야기"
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
          "label": "ACT 3 · One Last Note"
        }
      ]
    },
    "speaker": {
      "name": {
        "ko": "박영진 (Youngjin Bak)",
        "en": "Youngjin Bak"
      },
      "role": {
        "ko": "Mistral AI · Deployment Strategist",
        "en": "Mistral AI · Deployment Strategist"
      },
      "arc": {
        "ko": [
          "고려대",
          "경영 컨설팅",
          "스타트업",
          "창업",
          "쿠팡 PO",
          "Mistral AI"
        ],
        "en": [
          "Korea University",
          "Management Consulting",
          "Startups",
          "Founder",
          "PO at Coupang",
          "Mistral AI"
        ]
      },
      "icebreaker": {
        "ko": "고려대학교를 졸업하고 경영 컨설팅, 스타트업, 창업, 쿠팡 PO를 거쳐 현재 Mistral AI 서울 오피스 초기 창립 멤버이자 Deployment Strategist로 일하고 있습니다.",
        "en": "After graduating from Korea University, I worked across management consulting, startups, founding my own company, and serving as a PO at Coupang. Today I am a founding member of Mistral AI's Seoul office and a Deployment Strategist."
      }
    }
  },
  "intro": {
    "kicker": {
      "ko": "회사 소개 장표 대신 이야기로 시작합니다",
      "en": "Starting with decisions instead of a corporate deck"
    },
    "headline": {
      "ko": "삶과 커리어는 사전에 검증할 수 없습니다.",
      "en": "You cannot backtest your own life."
    },
    "body": {
      "ko": "잘 정리된 회사 소개나 결과론적인 커리어 요약보다, 당시에는 답이 보이지 않았던 제 실제 선택 세 가지로 자리를 열려 합니다. 먼저 세 번의 갈림길을 함께 살펴본 뒤, Act 2에서 여러분이 보내주신 질문들에 답하겠습니다.",
      "en": "Instead of opening with a standard company deck or a polished career summary, I want to start with three real decisions from my own life where the right answer was not clear at the time. After walking through those three forks, Act 2 addresses the questions you sent in advance."
    },
    "cta": {
      "ko": "첫 번째 갈림길 시작",
      "en": "Start the First Fork"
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
        "ko": "집안 형편이 넉넉하지 않습니다. 수능 점수는 기대에 못 미쳤습니다. 본인은 한 해 더 공부해 더 높은 대학에 도전하고 싶지만, 아버지는 고향 근처 작은 공단에 바로 취직해 안정적으로 돈을 벌기를 권하십니다.",
        "en": "Family finances are tight, and your CSAT score falls short of your expectations. You want to spend one more year retaking the exam to aim higher, while your father wants you to take a steady job right away at an industrial complex near your hometown."
      },
      "prompt": {
        "ko": "19살의 입장에서 어느 쪽을 선택하시겠습니까?",
        "en": "At 19, which path would you choose?"
      },
      "is_fourth_wall_break": false,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "한 해 더 공부해 재수합니다",
            "en": "Take another year to retake the exam"
          },
          "short_tag": {
            "ko": "대학 진학에 다시 도전",
            "en": "Re-apply for university"
          },
          "beats": [
            {
              "timing": {
                "ko": "1년 뒤",
                "en": "1 Year Later"
              },
              "text": {
                "ko": "고된 1년을 버틴 끝에 고려대학교에 합격합니다. 가족도 기뻐하고, 앞으로의 길이 밝아 보입니다.",
                "en": "After a difficult year of studying, you get into Korea University. Your family is relieved, and the path ahead looks promising."
              }
            },
            {
              "timing": {
                "ko": "15년 뒤",
                "en": "15+ Years Later"
              },
              "text": {
                "ko": "성실히 공부해 졸업했지만 평범한 회사에 들어가 기대보다 낮은 급여를 받습니다. 답답한 조직 생활을 이어가던 중, 15년쯤 지나자 AI가 자신의 업무 영역을 빠르게 위협하기 시작합니다.",
                "en": "You study hard and graduate, yet land an average job paying less than you hoped. You spend years in a slow corporate ladder, and fifteen years later AI starts replacing much of your work."
              }
            }
          ],
          "verdict": {
            "ko": "시험은 맞혔는데, 과목이 바뀌었습니다.",
            "en": "You aced the test. Then they changed the subject."
          }
        },
        {
          "id": "B",
          "label": {
            "ko": "고향 공단에서 일하며 야간에 공부합니다",
            "en": "Work at the hometown industrial complex and study at night"
          },
          "short_tag": {
            "ko": "취업과 야간 학위 병행",
            "en": "Work shifts and study online"
          },
          "beats": [
            {
              "timing": {
                "ko": "몇 년 뒤",
                "en": "A Few Years Later"
              },
              "text": {
                "ko": "명문대 캠퍼스 생활은 건너뜁니다. 대신 성실하게 교대근무를 하며 빠르게 승진하고, 밤마다 온라인 과정으로 학사 학위를 마칩니다.",
                "en": "You skip campus life. You work shifts reliably, earn steady promotions, and complete your bachelor's degree online at night."
              }
            },
            {
              "timing": {
                "ko": "15~20년 뒤",
                "en": "15 to 20 Years Later"
              },
              "text": {
                "ko": "알고 보니 그 고향 공단의 회사는 SK하이닉스였습니다. 커리어 성장과 주식 자산이 복리로 쌓여 경제적 여유를 얻습니다. 일찍 현업에서 물러나 평소에 바랐던 작은 카페를 열고 만족스럽게 살아갑니다.",
                "en": "It turns out that hometown employer was SK Hynix. Career progression and stock compounding build real wealth. You step back early, open a small cafe you genuinely wanted to run, and live happily."
              }
            }
          ],
          "verdict": {
            "ko": "가장 안전해 보이던 길과 가장 평범해 보이던 길이 15년 뒤 뒤바뀌었습니다.",
            "en": "The safest bet and the quiet compromise traded places fifteen years later."
          }
        }
      ],
      "peek_other_cta": {
        "ko": "다른 선택의 15년 뒤 확인",
        "en": "View the alternate timeline"
      },
      "synthesis": {
        "badge": {
          "ko": "정리 01 · 거시 변수와 사후 편향",
          "en": "Takeaway 01 · Macro Forces and Hindsight Bias"
        },
        "headline": {
          "ko": "19살에 안전해 보인 길과 타협처럼 보인 길은 거시 환경 앞에서 뒤바뀔 수 있습니다.",
          "en": "What looks safe or like a compromise at 19 can reverse under macro shifts."
        },
        "takeaway": {
          "ko": "대학 진학을 부정하는 이야기가 아닙니다. 반도체 산업의 성장이나 생성형 AI의 등장은 19살에 누구도 예측할 수 없었습니다. 나중에 나온 결과만 보고 과거의 판단을 정답과 오답으로 나누는 사후 편향을 경계할 필요가 있습니다.",
          "en": "This is not a critique of going to university. Nobody at 19 could predict a semiconductor boom or the rise of generative AI. Judging a past decision solely by an unpredictable outcome is hindsight bias."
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
        "ko": "대학교 4학년입니다. 이제 졸업하고 취업 준비에 집중해야 할 시기입니다. 그런데 교환학생에 지원할 수 있는 마지막 기회가 열렸습니다. 해외에 나가본 경험이 없고, 다녀왔을 때 커리어에 도움이 될지도 알 수 없습니다.",
        "en": "You are in your final year of university and need to graduate and find a job. One last window opens to apply for an exchange semester abroad. You have never been overseas, and you have no idea whether it will help your career."
      },
      "prompt": {
        "ko": "졸업을 앞둔 시점에서 어떤 결정을 내리시겠습니까?",
        "en": "Right before graduation, what do you decide?"
      },
      "is_fourth_wall_break": false,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "유럽으로 교환학생을 갑니다",
            "en": "Go on exchange to Europe"
          },
          "short_tag": {
            "ko": "졸업 1학기 지연, 대출 증가",
            "en": "One extra semester and more debt"
          },
          "beats": [
            {
              "timing": {
                "ko": "귀국 직후",
                "en": "Right After Returning"
              },
              "text": {
                "ko": "다양한 사람들을 만나고 독일어도 조금 배웠습니다. 하지만 돌아와 보니 졸업은 한 학기 늦어졌고 학자금 대출만 늘었습니다. 솔직히 갈 만한 가치가 있었는지 의문이 남습니다.",
                "en": "You meet many people and learn some German. When you return, graduation is delayed by a semester and student debt is higher. Honestly, you wonder if it was worth it."
              }
            },
            {
              "timing": {
                "ko": "수년 뒤",
                "en": "Years Later"
              },
              "text": {
                "ko": "시간이 흐른 뒤 유럽 본사의 AI 기업인 Mistral AI에 합류하게 됩니다. 그때 익힌 유럽의 문화적 맥락과 영어로만 진행되는 회의에서 의견을 말하는 자신감이 뜻밖의 밑바탕이 됩니다.",
                "en": "Years later, you join Mistral AI, a European AI company. The European context you absorbed and your comfort speaking up in English-only meetings become real assets."
              }
            }
          ],
          "verdict": {
            "ko": "그때는 손해처럼 보였던 선택이, 10년 뒤 다른 방의 문을 열었습니다.",
            "en": "What looked like a costly detour opened a different room a decade later."
          }
        },
        {
          "id": "B",
          "label": {
            "ko": "가지 않고 제때 졸업해 취업합니다",
            "en": "Skip it, graduate on time, and start working"
          },
          "short_tag": {
            "ko": "대출 최소화, 빠른 취업",
            "en": "Less debt and earlier start"
          },
          "beats": [
            {
              "timing": {
                "ko": "취업 후 몇 년",
                "en": "First Few Years"
              },
              "text": {
                "ko": "제때 졸업해 일자리를 구하고 빚도 덜 지게 됩니다. 다만 젊은 시절에만 해볼 수 있는 경험을 놓친 것 같은 잔잔한 아쉬움이 오래 남습니다.",
                "en": "You graduate on time, find a job, and carry less debt. Still, a quiet sense lingers that you missed an experience unique to your twenties."
              }
            },
            {
              "timing": {
                "ko": "훗날 휴가에서",
                "en": "Years Later on Vacation"
              },
              "text": {
                "ko": "나중에 시간을 내어 유럽으로 여행을 다녀옵니다. 막상 와보니 생각했던 것만큼 대단하지는 않습니다. 그때 안 가고 취업한 판단이 옳았다고 스스로 정리하게 됩니다.",
                "en": "Eventually you visit Europe on vacation. It is pleasant, though not life-changing. You conclude that skipping exchange and starting work was the right call."
              }
            }
          ],
          "verdict": {
            "ko": "어느 길을 가든, 우리 머리는 내가 옳았다는 이야기를 기막히게 써냅니다.",
            "en": "Whichever road you take, your mind writes a convincing story that you chose right."
          }
        }
      ],
      "peek_other_cta": {
        "ko": "다른 선택의 결과 확인",
        "en": "See the other path"
      },
      "synthesis": {
        "badge": {
          "ko": "정리 02 · 지연된 보상과 합리화",
          "en": "Takeaway 02 · Delayed Payoffs and Rationalization"
        },
        "headline": {
          "ko": "선택의 가치는 5~10년 뒤에 드러나기도 하고, 사람은 어느 쪽을 골라도 자기 선택을 합리화합니다.",
          "en": "Real payoffs can stay hidden for years, and either way our minds rationalize the path we took."
        },
        "takeaway": {
          "ko": "교환학생이 무조건 옳다는 뜻이 아닙니다. 단기 손익으로 계산되지 않는 가치가 나중에 돌아오기도 하고, 가지 않더라도 사람은 자기 선택에 납득할 이유를 찾아냅니다. 인생은 두 갈래를 동시에 시험해 볼 수 없습니다.",
          "en": "This does not mean going abroad is always better. Value can arrive long after the short-term cost looks negative, and even if you stay, you will build a convincing reason why you chose well. You cannot run an A/B test on your own life."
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
        "ko": "안정된 자리 vs. 불확실한 도약",
        "en": "A Stable Peak vs. an Uncertain Leap"
      },
      "setup": {
        "ko": "급여도 좋고 잘 알려진 회사입니다. 승진을 적극적으로 밀어주는 좋은 매니저가 있고, 동료와 유관부서로부터 신뢰와 호감을 받고 있습니다. 딸이 다니는 훌륭한 사내 어린이집 덕분에 가족의 일상도 안정적입니다. 그때 빠르게 커지는 신흥 산업에서 본인의 강점이 정확히 필요한 회사를 발견합니다. 다만 리스크가 분명하고, 책임져야 할 가족이 있습니다.",
        "en": "You work at a well-known company with strong compensation. A supportive manager wants to promote you, and colleagues and stakeholders genuinely respect you. Your daughter attends an excellent company daycare, and family life is stable. Then you see a fast-growing company in an emerging industry that needs exactly what you do best. The risk is real, and you have a family to support."
      },
      "prompt": {
        "ko": "이 상황에서 어떤 선택을 하시겠습니까?",
        "en": "In this position, which path would you take?"
      },
      "is_fourth_wall_break": true,
      "choices": [
        {
          "id": "A",
          "label": {
            "ko": "남아서 지금의 안정을 지킵니다",
            "en": "Stay and protect your current stability"
          },
          "short_tag": {
            "ko": "검증된 환경과 가족의 안정",
            "en": "Proven ground and family stability"
          },
          "beats": []
        },
        {
          "id": "B",
          "label": {
            "ko": "불확실한 새 자리로 뛰어듭니다",
            "en": "Take the leap into uncertainty"
          },
          "short_tag": {
            "ko": "새로운 산업에서의 도전",
            "en": "Step into a new industry"
          },
          "beats": []
        }
      ],
      "fourth_wall_sequence": {
        "ko": [
          {
            "id": "line-1",
            "style": "pause",
            "text": "어떻게 끝날지 저도 아직 모릅니다."
          },
          {
            "id": "line-2",
            "style": "calm",
            "text": "그래도 괜찮습니다."
          },
          {
            "id": "line-3",
            "style": "manifesto",
            "text": "정해진 결말이 있는 이야기가 아닙니다. 제 노력과 추진력, 믿음으로 제가 써 내려가는 길입니다."
          },
          {
            "id": "line-4",
            "style": "punchline",
            "text": "여러분도 마찬가지입니다."
          }
        ],
        "en": [
          {
            "id": "line-1",
            "style": "pause",
            "text": "I do not know how this one ends yet."
          },
          {
            "id": "line-2",
            "style": "calm",
            "text": "And that is fine."
          },
          {
            "id": "line-3",
            "style": "manifesto",
            "text": "This is not a story with a fixed ending. It is a path I write through my own effort, drive, and conviction."
          },
          {
            "id": "line-4",
            "style": "punchline",
            "text": "Same for you too."
          }
        ]
      },
      "transition_cta": {
        "ko": "Act 2: 사전 질문 정리로 이동",
        "en": "Continue to Act 2: Field Q&A"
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
          "비즈니스와 기술 협업"
        ],
        "en": [
          "Deployment Strategist Role",
          "Mistral Field Team",
          "Business and Engineering"
        ]
      },
      "title": {
        "ko": "Deployment Strategist는 실제로 무슨 일을 합니까",
        "en": "What a Deployment Strategist Actually Does"
      },
      "lead": {
        "ko": "단순히 제품을 소개하고 물러나는 영업도, 혼자 코드를 짜는 개발자도 아닙니다. 고객사의 모호한 비즈니스 과제를 실제 운영 가능한 AI 시스템 요구사항으로 정리하고, 배포되어 성과가 날 때까지 끝까지 책임지는 역할입니다.",
        "en": "You are neither pitching slides and walking away nor writing backend code in isolation. You turn a customer's messy business problem into production AI requirements and stay accountable until the system works in production."
      },
      "role_map": {
        "title": {
          "ko": "Mistral AI 필드 팀 역할 구분 (DS vs. FDE)",
          "en": "Mistral AI Field Team Structure (DS vs. FDE)"
        },
        "roles": [
          {
            "name": {
              "ko": "AE / Customer Director",
              "en": "AE / Customer Director"
            },
            "focus": {
              "ko": "고객 관계 관리, 상업적 계약 구조, 경영진 스폰서십 확보",
              "en": "Commercial relationship, deal structure, and executive sponsorship"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Deployment Strategist (담당 역할)",
              "en": "Deployment Strategist (My Role)"
            },
            "focus": {
              "ko": "유스케이스 범위 설정, 비즈니스 문제와 ROI 정의, 평가 기준 수립, 고객과 엔지니어링 조율 및 배포 완수",
              "en": "Use-case scoping, business problem and ROI framing, evaluation criteria, aligning customer and engineering through launch"
            },
            "highlight": true
          },
          {
            "name": {
              "ko": "Applied AI Engineer / FDE",
              "en": "Applied AI Engineer / FDE"
            },
            "focus": {
              "ko": "에이전트, RAG, 워크플로우 직접 구현 및 고객 시스템 연동",
              "en": "Building agents, RAG, and workflows and integrating with customer systems"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Applied AI Scientist",
              "en": "Applied AI Scientist"
            },
            "focus": {
              "ko": "도메인 특화 파인튜닝, 포스트 트레이닝, 모델 품질 및 평가 실험",
              "en": "Domain fine-tuning, post-training, and model quality experiments"
            },
            "highlight": false
          },
          {
            "name": {
              "ko": "Deployment Engineer / Enterprise Architect",
              "en": "Deployment Engineer / Enterprise Architect"
            },
            "focus": {
              "ko": "온프레미스 및 프라이빗 클라우드 인프라, 보안과 네트워크 설계, 추론 최적화",
              "en": "On-prem and private cloud infrastructure, security and network design, and inference scaling"
            },
            "highlight": false
          }
        ]
      },
      "key_points": [
        {
          "heading": {
            "ko": "비즈니스 이해와 기술 문해력의 균형",
            "en": "Business Framing vs. Technical Fluency"
          },
          "body": {
            "ko": "매일 프로덕션 코드를 직접 작성할 필요는 없습니다. 대신 API 구조, 에이전트 툴 스키마, 평가셋 설계, 응답 속도와 비용 트레이드오프를 엔지니어와 같은 언어로 논의할 수 있어야 합니다. 비즈니스와 기술 사이에서 번역 손실을 줄이는 일이 핵심입니다.",
            "en": "You do not need to write production backend code every day. You do need to discuss API contracts, tool schemas, evaluation design, and latency or cost trade-offs directly with engineers. The core job is minimizing translation loss between business and engineering."
          }
        },
        {
          "heading": {
            "ko": "파리 본사의 Mistral AI를 선택한 이유",
            "en": "Why a French Frontier AI Lab (Mistral AI)"
          },
          "body": {
            "ko": "첫째, 조직이 가볍고 개인에게 주어지는 주도권이 큽니다. 둘째, 단순 API 공급을 넘어 고객 환경에 맞춘 모델과 시스템을 깊게 공동 구축합니다. 셋째, 미국 빅테크 중심 시각을 넘어 데이터 주권과 개방성을 중시하는 유럽적 관점을 배울 수 있습니다.",
            "en": "First, the organization is lean with high individual ownership. Second, we co-build tailored models and workflows rather than simply handing over an API key. Third, it offers a distinct European perspective centered on data sovereignty and openness."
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
          "데모와 프로덕션의 차이",
          "가드레일과 평가"
        ],
        "en": [
          "Enterprise AI Reality",
          "Demo vs. Production",
          "Guardrails and Evals"
        ]
      },
      "title": {
        "ko": "왜 데모는 성공하고 프로덕션은 실패합니까",
        "en": "Why Demos Succeed and Production Fails"
      },
      "lead": {
        "ko": "요즘 그럴듯한 데모를 만드는 일은 주말이면 충분합니다. 규제가 엄격한 엔터프라이즈 환경에서는 프롬프트 바깥의 제약이 실제 성패를 가릅니다.",
        "en": "Building a convincing demo now takes a single weekend. In heavily regulated enterprise environments, the real challenges sit outside the prompt."
      },
      "bottlenecks": [
        {
          "num": "01",
          "title": {
            "ko": "프롬프트보다 먼저 만나는 인프라, 보안, 망분리",
            "en": "Infrastructure, Security, and Network Constraints Come First"
          },
          "body": {
            "ko": "모델 성능을 따지기 전에 데이터가 사내망을 나갈 수 있는지, 내부 시스템 권한을 어떻게 제어할지, 감사 로그를 어떻게 남길지에서 상당수 프로젝트가 멈춥니다.",
            "en": "Before prompt quality even comes up, many projects stall on air-gapped networks, data residency, access permissions, and audit logging."
          }
        },
        {
          "num": "02",
          "title": {
            "ko": "정책 정리 없는 범위 확장과 평가 책임자 부재",
            "en": "Scope Expansion Without Frozen Policies or an Eval Owner"
          },
          "body": {
            "ko": "업무 정책이 확정되지 않았고 툴 스키마도 정리되지 않은 상태에서 요구사항만 늘어나면, 합격 기준을 판정할 내부 책임자 없이 PoC가 끝나지 않고 늘어집니다.",
            "en": "When requirements keep expanding without clear policies, clean tool schemas, or one internal owner to sign off on quality, PoCs drag on indefinitely."
          }
        },
        {
          "num": "03",
          "title": {
            "ko": "직감이 아닌 결정론적 가드레일과 고정 평가셋",
            "en": "Deterministic Guardrails and Golden Evals Over Gut Feel"
          },
          "body": {
            "ko": "핵심 원칙은 명확합니다. 모델은 제안하고, 결정론적 시스템이 승인합니다. 여기에 고정된 골든 평가셋과 실패 유형 분류표가 있어야 현업이 신뢰하고 운영할 수 있습니다.",
            "en": "The core rule is simple: the model proposes, and deterministic systems authorize. Pair that with a fixed golden evaluation set and a clear failure taxonomy so operations teams can trust the system."
          }
        }
      ],
      "rubric": {
        "title": {
          "ko": "실무 PoC 진행 여부(Go / No-Go) 판단 기준 4가지",
          "en": "4-Point PoC Go / No-Go Rubric"
        },
        "items": [
          {
            "label": {
              "ko": "1. 측정 가능한 기준선",
              "en": "1. Measurable Baseline"
            },
            "detail": {
              "ko": "현재 사람이 들이는 시간, 오류율, 비용이 숫자로 파악되어 있습니까?",
              "en": "Are current human effort, error rates, or costs actually measured?"
            }
          },
          {
            "label": {
              "ko": "2. 실제 데이터와 시스템 접근",
              "en": "2. Real Data and Tool Access"
            },
            "detail": {
              "ko": "예시 데이터가 아니라 실제 업무 데이터와 승인된 API 경로가 확보되어 있습니까?",
              "en": "Do you have real workflow data and authorized tool interfaces instead of toy samples?"
            }
          },
          {
            "label": {
              "ko": "3. 내부 평가 책임자와 합격선",
              "en": "3. Named Eval Owner and Bar"
            },
            "detail": {
              "ko": "통과 여부를 결정할 현업 책임자와 20~50개 수준의 검증 케이스가 있습니까?",
              "en": "Is there a business owner and a concrete golden test set to sign off?"
            }
          },
          {
            "label": {
              "ko": "4. 운영 전환 경로와 예산",
              "en": "4. Production Path and Budget"
            },
            "detail": {
              "ko": "PoC를 통과했을 때 실제 운영으로 넘길 인프라, 보안, 예산 주체가 정해져 있습니까?",
              "en": "If the PoC succeeds, is there already an agreed infrastructure, security, and budget owner?"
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
          "오픈웨이트와 데이터 주권",
          "Mistral 선택 이유",
          "AI 트렌드 필터링"
        ],
        "en": [
          "Open-Weights and Sovereignty",
          "Why Mistral",
          "Filtering AI News"
        ]
      },
      "title": {
        "ko": "오픈웨이트, 주권, 그리고 기업이 Mistral을 선택하는 이유",
        "en": "Open-Weights, Sovereignty, and Why Enterprises Choose Mistral"
      },
      "lead": {
        "ko": "기업 의사결정자들은 벤치마크 점수 1~2점 차이만으로 모델을 고르지 않습니다. 데이터 통제권, 자산 소유, 규모별 비용, 공동 구축 역량을 함께 따집니다.",
        "en": "Enterprise buyers rarely choose a model over a small benchmark lead. They weigh control, ownership, unit economics at scale, and engineering partnership."
      },
      "comparison": {
        "title": {
          "ko": "기업이 실제로 비교하는 4가지 축 (Mistral vs. 폐쇄형 API)",
          "en": "4 Dimensions Enterprises Compare (Mistral vs. Closed APIs)"
        },
        "rows": [
          {
            "axis": {
              "ko": "데이터 주권과 온프레미스",
              "en": "Data Sovereignty and On-Prem"
            },
            "detail": {
              "ko": "민감한 데이터가 외부로 나가지 않고 사내 VPC나 온프레미스 환경에서 완전히 통제됩니다.",
              "en": "Sensitive data stays inside the customer's VPC or on-prem environment under full control."
            }
          },
          {
            "axis": {
              "ko": "가중치 소유 vs. API 임차",
              "en": "Owning Weights vs. Renting an API"
            },
            "detail": {
              "ko": "외부 API 모델 버전 변경에 따라 동작이 달라질 수 있는 구조 대신, 자사 도메인에 맞춘 가중치와 레시피를 내부 자산으로 직접 관리할 수 있습니다.",
              "en": "Instead of relying solely on external API release cycles, enterprises can own and version customized weights and recipes as internal assets."
            }
          },
          {
            "axis": {
              "ko": "대규모 환경의 속도와 비용",
              "en": "Latency and Cost at Scale"
            },
            "detail": {
              "ko": "업무 목적에 맞는 크기의 특화 모델을 적용해 응답 속도와 추론 비용을 예측 가능하게 관리합니다.",
              "en": "Right-sized specialized models provide predictable latency and lower cost at high volume."
            }
          },
          {
            "axis": {
              "ko": "공동 엔지니어링 깊이",
              "en": "Co-Engineering Depth"
            },
            "detail": {
              "ko": "일반 고객 지원이 아니라 연구 및 엔지니어링 팀이 현장으로 들어가 고객과 함께 튜닝하고 배포합니다.",
              "en": "Frontier engineers and scientists work directly with customer teams to tune and ship production systems."
            }
          }
        ]
      },
      "korea_fit": {
        "heading": {
          "ko": "한국 규제 산업에서 특히 중요해지는 배경",
          "en": "Why This Fits Regulated Industries in Korea"
        },
        "body": {
          "ko": "금융, 통신, 공공, 제조 비중이 높은 한국은 망분리와 개인정보 규제, 핵심 기술 보호 요구가 매우 높습니다. 핵심 업무를 외부 클라우드 API에 그대로 맡기기 어려운 기업일수록 소버린 환경과 커스텀 모델의 가치가 분명해집니다.",
          "en": "Korea has a large concentration of regulated finance, telecom, public sector, and advanced manufacturing. Where network separation and IP protection are mandatory, sovereign and customizable AI has a clear advantage."
        }
      },
      "signal_filter": {
        "heading": {
          "ko": "빠르게 바뀌는 AI 트렌드를 차분히 따라가는 방법",
          "en": "Following AI Trends Without Getting Overwhelmed"
        },
        "body": {
          "ko": "과장된 SNS 소식의 대부분은 건너뛰어도 괜찮습니다. 대신 세 가지에 집중합니다. 첫째, 모델의 비용이나 속도가 한 단계 바뀐 지점입니다. 둘째, 평가와 가드레일 같은 실제 운영 패턴의 변화입니다. 셋째, 직접 써보았을 때 내 실제 업무 시간을 줄여주는지 여부입니다.",
          "en": "You can safely skip most hype threads on social media. Focus on three signals: meaningful shifts in cost or speed, changes in production patterns like evals and guardrails, and whether trying a tool yourself saves real time on your own work."
        }
      }
    },
    {
      "id": "chapter-4",
      "number": "04",
      "audience_tags": {
        "ko": [
          "6단계 커리어 전환",
          "경영/경제 및 공학 전공자",
          "유럽 커리어와 영어"
        ],
        "en": [
          "6-Step Career Arc",
          "Business and Engineering Majors",
          "Europe and English"
        ]
      },
      "title": {
        "ko": "커리어 전환과 학생을 위한 현실적인 준비 방법",
        "en": "Career Transitions and a Practical Student Playbook"
      },
      "lead": {
        "ko": "대학 이후 다섯 번 넘게 환경이 바뀌었습니다. 산업과 역할은 매번 달라졌지만, 다음 단계로 넘어갈 때 실제로 도움이 된 역량은 일관되었습니다.",
        "en": "My environment changed six times since university. The industry and title shifted every time, yet the core habits that carried over remained remarkably consistent."
      },
      "career_arc": [
        {
          "stage": {
            "ko": "1. 고려대학교",
            "en": "1. Korea University"
          },
          "changed": {
            "ko": "경영학 기초와 다양한 사람들을 만난 출발점입니다.",
            "en": "Foundations in business and meeting peers with different perspectives."
          },
          "transferred": {
            "ko": "교환학생을 포함해 익숙하지 않은 환경에 직접 들어가 보는 습관이 남았습니다.",
            "en": "Willingness to step into unfamiliar environments, including exchange abroad."
          }
        },
        {
          "stage": {
            "ko": "2. 경영 컨설팅",
            "en": "2. Management Consulting"
          },
          "changed": {
            "ko": "짧은 기간 안에 낯선 산업의 핵심 과제를 파악하고 보고하는 훈련을 했습니다.",
            "en": "Learning to dissect unfamiliar industries under tight timelines."
          },
          "transferred": {
            "ko": "복잡한 문제를 구조화하고 의사결정자 언어로 정리하는 힘이 생겼습니다.",
            "en": "Structuring ambiguous problems and communicating clearly with executives."
          }
        },
        {
          "stage": {
            "ko": "3. 스타트업",
            "en": "3. Startups"
          },
          "changed": {
            "ko": "제안서에서 벗어나 실제 제품이 만들어지고 고객에게 닿는 현장을 경험했습니다.",
            "en": "Moving from recommendations to shipping real products for real users."
          },
          "transferred": {
            "ko": "불완전한 정보 속에서도 빠르게 실행하고 결과를 확인하는 속도를 익혔습니다.",
            "en": "Operating at speed with incomplete information and tight feedback loops."
          }
        },
        {
          "stage": {
            "ko": "4. 창업",
            "en": "4. Founder"
          },
          "changed": {
            "ko": "제품, 영업, 채용, 자금까지 모든 책임을 직접 지는 자리였습니다.",
            "en": "Carrying end-to-end responsibility across product, sales, hiring, and survival."
          },
          "transferred": {
            "ko": "누구도 대신 답을 주지 않는 상황에서 끝까지 문제를 해결하는 오너십이 몸에 배었습니다.",
            "en": "Deep ownership when no one else is coming to solve the problem for you."
          }
        },
        {
          "stage": {
            "ko": "5. 쿠팡 PO",
            "en": "5. PO at Coupang"
          },
          "changed": {
            "ko": "대규모 조직과 복잡한 운영 시스템 안에서 지표 기반으로 제품을 키웠습니다.",
            "en": "Scaling products through rigorous metrics inside a large operational organization."
          },
          "transferred": {
            "ko": "엔지니어, 운영, 이해관계자를 한 방향으로 정렬하고 집요하게 실행하는 법을 배웠습니다.",
            "en": "Aligning engineering, operations, and stakeholders around measurable execution."
          }
        },
        {
          "stage": {
            "ko": "6. Mistral AI",
            "en": "6. Mistral AI"
          },
          "changed": {
            "ko": "서울 오피스 창립 멤버이자 Deployment Strategist로 프론티어 AI 배포를 맡고 있습니다.",
            "en": "Founding member of the Seoul office and Deployment Strategist for frontier AI."
          },
          "transferred": {
            "ko": "앞선 다섯 단계의 문제 정의, 실행, 협업 경험이 엔터프라이즈 AI 현장에서 하나로 모였습니다.",
            "en": "Problem framing, founder ownership, and operational rigor all come together in enterprise AI."
          }
        }
      ],
      "tech_bar": {
        "heading": {
          "ko": "경영 및 경제 비개발 전공자의 현실적인 기술 기준",
          "en": "Practical Technical Bar for Business and Economics Majors"
        },
        "body": {
          "ko": "모델을 처음부터 학습시킬 필요는 없습니다. 대신 세 가지는 직접 다뤄보시기를 권합니다. 첫째, API 호출과 JSON 기반 툴 스키마 이해입니다. 둘째, 데이터 정제와 평가 지표 설계입니다. 셋째, 코딩 도구나 API를 활용해 작은 에이전트를 끝까지 동작시켜 본 경험입니다.",
          "en": "You do not need to train models from scratch. Focus on three hands-on skills: understanding APIs and JSON tool schemas, designing data hygiene and evaluation metrics, and shipping a small working agent end to end."
        }
      },
      "killer_project": {
        "badge": {
          "ko": "실무자가 눈여겨보는 학생 프로젝트",
          "en": "A Student Project That Actually Stands Out"
        },
        "headline": {
          "ko": "겉만 그럴듯한 챗봇 래퍼보다 실제 업무 한 개를 끝까지 다뤄보시기 바랍니다.",
          "en": "Skip another chatbot wrapper and solve one real workflow properly."
        },
        "steps": [
          {
            "step": "01",
            "text": {
              "ko": "실제로 번거로운 업무 한 가지를 고릅니다. 예: 동아리 회계 정리, 학회 자료 분류, 반복 문의 응답 분류.",
              "en": "Choose one messy real workflow, such as club accounting, research sorting, or repetitive inquiry triage."
            }
          },
          {
            "step": "02",
            "text": {
              "ko": "작더라도 실제로 작동하는 프로토타입을 API나 코딩 에이전트로 빠르게 만듭니다.",
              "en": "Build a small working prototype quickly using APIs or coding tools."
            }
          },
          {
            "step": "03",
            "text": {
              "ko": "20~30개 사례로 구성된 고정 평가셋과 명확한 채점 기준표를 직접 만듭니다.",
              "en": "Create a 20 to 30 case golden evaluation set with a clear scoring rubric."
            }
          },
          {
            "step": "04",
            "text": {
              "ko": "어디서 실패하는지 유형을 기록하고, 개선 전후의 수치 변화를 한 사이클 보여줍니다.",
              "en": "Document real failure modes and demonstrate one systematic before-and-after improvement cycle."
            }
          }
        ]
      },
      "extra_tracks": [
        {
          "audience": {
            "ko": "전기전자 및 공학 전공자 -> PM / DS 전환",
            "en": "EE and Engineering Majors -> PM / DS"
          },
          "advice": {
            "ko": "기술 이해도는 이미 좋은 기반입니다. 추가로 채우면 좋은 부분은 범위가 정해지지 않은 비즈니스 문제를 스스로 정의해 보는 경험입니다. 기술 스펙과 정확도를 리스크, 비용, 일정의 언어로 옮겨 설명하는 연습이 큰 도움이 됩니다.",
            "en": "Your technical foundation is already valuable. The next step is practicing with unscoped business problems and translating technical specs or accuracy into risk, cost, and timeline."
          }
        },
        {
          "audience": {
            "ko": "유럽 석사, 글로벌 커리어, 그리고 영어",
            "en": "European Master's, Global Careers, and English"
          },
          "advice": {
            "ko": "유럽 석사는 비자와 현지 네트워크를 얻는 현실적인 통로가 될 수 있지만, 학위만으로 커리어가 해결되지는 않습니다. 영어는 수동적인 공부보다 영어로 업무를 처리하거나 설득해야 하는 환경에 들어갔을 때 가장 빨리 늡니다. 완벽하지 않아도 회의에서 먼저 발언하는 습관이 중요합니다.",
            "en": "A European master's can be a practical entry path for visas and local networks, though the degree alone does not guarantee outcomes. English improves fastest when real work depends on it, so speak up early in meetings even if your phrasing is imperfect."
          }
        }
      ]
    },
    {
      "id": "chapter-5",
      "number": "05",
      "audience_tags": {
        "ko": [
          "사고와 학습",
          "전략과 불확실성",
          "삶의 기준"
        ],
        "en": [
          "Thinking & Learning",
          "Strategy & Unknowns",
          "Living Well"
        ]
      },
      "title": {
        "ko": "생각하고, 배우고, 살아가는 기준",
        "en": "Thinking, Learning, and Living Well"
      },
      "lead": {
        "ko": "커리어 전략을 넘어 사고방식과 삶의 태도를 묻는 여섯 가지 질문입니다. 원하시는 질문 카드를 골라 바로 들어가실 수 있습니다.",
        "en": "Six questions that go beyond career tactics into how we think, learn, and live. Pick any card below to jump straight into that topic."
      },
      "source_file": "deep-answers.json",
      "editable_notice": {
        "ko": "이 파일은 GitHub에서 직접 수정할 수 있도록 분리한 깊은 질문 답변 모음입니다.",
        "en": "This standalone file holds the 6 deep reflection questions for direct editing on GitHub."
      },
      "cards": [
        {
          "id": "q-tacit",
          "tag": {
            "ko": "암묵지와 문제 해결",
            "en": "Tacit Knowledge"
          },
          "question": {
            "ko": "암묵지를 어떻게 정리하고 구조적으로 문제를 푸십니까?",
            "en": "How do you manage tacit knowledge and approach structured problem-solving?"
          },
          "status": "final",
          "short_answer": {
            "ko": "이해가 처음, 구조화는 귀납적으로, 반복적 리뷰.",
            "en": "Understand first, structure inductively, iterate and review."
          },
          "detail": {
            "ko": "충분한 이해가 선행돼야만 제대로 진짜 정보를 찾아낼 수 있습니다. 전체 구조를 처음부터 만들려고 하면 놓치거나 틀리는 부분이 생기기 쉽습니다. 일단 모으고, 그 다음 정리해야 합니다. 가능하면 전문가와 반복적으로 리뷰하고 개선해야 합니다.",
            "en": "Deep understanding has to come first before you can spot what actually matters. Trying to build the whole structure upfront makes it easy to miss things or get them wrong. Gather first, then organize inductively. Whenever possible, review and refine it repeatedly with domain experts."
          }
        },
        {
          "id": "q-overload",
          "tag": {
            "ko": "정보 과부하",
            "en": "Attention Filter"
          },
          "question": {
            "ko": "정보와 자극이 너무 많은 시대에 인지 과부하를 어떻게 다루십니까?",
            "en": "How do you handle cognitive and information overload?"
          },
          "status": "final",
          "short_answer": {
            "ko": "이번 달 제 행동을 바꿀 정보인지 하나로만 거릅니다.",
            "en": "I use one filter: whether this changes an action I will take this month."
          },
          "detail": {
            "ko": "구독 채널을 늘릴수록 이해도가 높아지기보다 불안이 커집니다. 당장 이번 달의 업무나 선택에 영향을 주지 않는 소식은 놓쳐도 괜찮다고 받아들입니다. 더 빨리 읽는 것보다 읽을 대상을 줄이는 편이 훨씬 효과적입니다.",
            "en": "Adding more feeds usually increases anxiety rather than clarity. If an update will not change my work or decisions this month, I am fine missing it. Cutting inputs works better than trying to read faster."
          }
        },
        {
          "id": "q-strategy",
          "tag": {
            "ko": "전략적 사고",
            "en": "Strategic Thinking"
          },
          "question": {
            "ko": "전략적 사고는 어디서 나오며, 역사와 현재 트렌드는 어떻게 연결됩니까?",
            "en": "Where does strategic thinking come from, and how do history and current trends connect?"
          },
          "status": "final",
          "short_answer": {
            "ko": "전략은 역사에서 보는 변하지 않는 구조와, 현재에서 보는 변화의 속도를 합친 것입니다.",
            "en": "Strategy combines what rarely changes from history with the current pace of change."
          },
          "detail": {
            "ko": "역사는 인간의 동기, 조직의 이해관계, 시장의 구조처럼 쉽게 바뀌지 않는 요소를 보여줍니다. 현재의 트렌드는 기술 역량과 비용 구조가 얼마나 빠르게 달라지고 있는지를 보여줍니다. 두 시선을 함께 보아야 과장에 흔들리지 않고 실질적인 방향을 잡을 수 있습니다.",
            "en": "History shows what stays constant: human incentives, organizational behavior, and market structure. Current trends show how fast capabilities and costs are shifting today. Looking through both lenses keeps you grounded."
          }
        },
        {
          "id": "q-unknowns",
          "tag": {
            "ko": "불확실성 대응",
            "en": "Unknown-Unknowns"
          },
          "question": {
            "ko": "무엇을 모르는지조차 모르는 상태(Unknown-unknowns)를 어떻게 마주하십니까?",
            "en": "How do you deal with unknown-unknowns?"
          },
          "status": "final",
          "short_answer": {
            "ko": "혼자 오래 고민하기보다, 가장 작은 실험으로 현실의 반응을 먼저 확인합니다.",
            "en": "Instead of overthinking alone, I run the smallest real test to get feedback from reality."
          },
          "detail": {
            "ko": "책상 앞에서 생각만 거듭해서는 내가 놓치고 있는 변수를 찾기 어렵습니다. 초안이 거칠더라도 작은 프로토타입을 만들거나 현업 사람에게 바로 보여주면, 미처 예상하지 못한 제약과 질문이 금방 드러납니다. 현실과 부딪히는 횟수를 늘리는 것이 가장 빠릅니다. 근데, 뭘 알고 싶은 건가요?",
            "en": "Sitting at a desk rarely uncovers variables you do not know exist. Putting a rough prototype or draft in front of a real user or colleague surfaces hidden constraints right away. Direct contact beats extended speculation. But first, what is it that you actually want to know?"
          }
        },
        {
          "id": "q-reflection",
          "tag": {
            "ko": "성장과 회고",
            "en": "Reflection Loops"
          },
          "question": {
            "ko": "성장을 기록하고 회고하는 본인만의 방법이 있습니까?",
            "en": "How do you keep growth logs and run reflection loops?"
          },
          "status": "final",
          "short_answer": {
            "ko": "결과가 아니라 당시의 의사결정 과정을 복기합니다.",
            "en": "I review the decision process itself, not only the outcome."
          },
          "detail": {
            "ko": "운이 좋아서 얻은 결과를 실력으로 착각하면 다음 선택에서 크게 흔들립니다. 주기적으로 멈춰서 당시 어떤 정보를 가지고 있었고, 어떤 가설로 결정했는지를 돌아봅니다. Act 1의 이야기처럼 결과의 운과 판단의 질을 분리해서 보려 합니다.",
            "en": "Confusing a lucky outcome with good judgment creates blind spots later. Periodically, I look back at what information I had and why I made the call at the time. As in Act 1, separating decision quality from luck helps real learning."
          }
        },
        {
          "id": "q-living",
          "tag": {
            "ko": "삶의 균형",
            "en": "Living Well"
          },
          "question": {
            "ko": "스스로 잘 살고 있는지 의문이 들 때는 어떤 기준으로 돌아보십니까?",
            "en": "When you ask yourself whether you are living well, what do you look at?"
          },
          "status": "final",
          "short_answer": {
            "ko": "기준이 스스로에게 있지 않은 한은 답이 없습니다.",
            "en": "Unless the standard comes from yourself, there is no real answer."
          },
          "detail": {
            "ko": "잘 사는 게 뭘까요? 저도 모르겠습니다. 왜냐면 그때그때 다르거든요. 잘 산다는 개념을 어떻게 정의할지, 정의된 개념을 어떻게 측정해서 평가할지를 정하는 것만이 대답일 것 같습니다.",
            "en": "What does it even mean to live well? I do not know either, because it changes depending on the season of life. The only real answer may be deciding for yourself how to define living well, and how you choose to measure and evaluate it."
          }
        }
      ]
    }
  ],
  "act3_reveal": {
    "spoiler_gate": {
      "badge": {
        "ko": "ACT 3 · 마지막 이야기",
        "en": "ACT 3 · One Last Note"
      },
      "prompt": {
        "ko": "Act 1과 Act 2를 모두 살펴본 뒤 열어보시기 바랍니다.",
        "en": "Please open this after walking through Act 1 and Act 2."
      },
      "button": {
        "ko": "마지막 이야기 열기",
        "en": "Open the Final Note"
      }
    },
    "headline": {
      "ko": "평범한 실행은 이제 끝났습니다. 자기 서사를 만들고 AI를 지휘하는 힘이 새로운 해자입니다.",
      "en": "Business-as-usual execution is dead. Your narrative and directing AI are the new moat."
    },
    "subhead": {
      "ko": "방금 함께 보신 이 웹페이지의 코드 역시 직접 한 줄도 작성하지 않았습니다.",
      "en": "Not a single line of code behind what you just experienced was written by hand."
    },
    "split": {
      "human": {
        "badge": {
          "ko": "제가 직접 한 일 (Human Judgment)",
          "en": "What I Brought (Human Judgment)"
        },
        "items": {
          "ko": [
            "학생 여러분의 사전 질문을 직접 읽고 핵심 맥락과 고민을 정리했습니다.",
            "포장된 성공담 대신 실제로 겪은 세 번의 갈림길을 골랐습니다.",
            "학생 개인정보 보호와 고객사 기밀 유지 기준을 명확히 정했습니다.",
            "현장 경험에 맞지 않는 과장된 표현을 걷어내고 톤과 내용을 직접 검수했습니다."
          ],
          "en": [
            "Read every pre-question carefully to understand what students were really asking.",
            "Chose three real turning points from my own life rather than generic career advice.",
            "Set strict boundaries for student privacy and client confidentiality.",
            "Reviewed claims against real field experience and cut inflated language."
          ]
        }
      },
      "ai": {
        "badge": {
          "ko": "AI 에이전트 팀이 한 일 (AI Execution)",
          "en": "What the AI Agent Team Built (AI Execution)"
        },
        "items": {
          "ko": [
            "오케스트레이터와 5개의 역할별 서브 에이전트(서사, 디자인, 코드, 리뷰, QA·배포)가 단계별로 작업했습니다.",
            "시나리오 구조화, 한영 콘텐츠 정리, 화면 디자인 시스템을 구현했습니다.",
            "반응형 웹 프론트엔드 작성, QA 검증, GitHub 라이브 배포까지 마무리했습니다.",
            "슬라이드 편집과 코딩에 들 시간을 줄여, 제가 전하고 싶은 본질에 집중하게 해주었습니다."
          ],
          "en": [
            "One orchestrator coordinated five role-specialized sub-agents (Scenario, Design, Code, Review, QA & Deploy).",
            "Structured the bilingual specification and built the visual design system.",
            "Implemented the interactive frontend, ran QA checks, and published to GitHub.",
            "Freed my time from slide formatting and coding so I could focus on the substance."
          ]
        }
      }
    },
    "pipeline": {
      "title": {
        "ko": "이 페이지를 만든 5-에이전트 작업 구조",
        "en": "The 5-Agent Workflow Behind This Page"
      },
      "orchestrator": {
        "ko": "Orchestrator (방향 조율, 품질 확인, 통합)",
        "en": "Orchestrator (Direction, Quality Gates, Integration)"
      },
      "agents": [
        {
          "step": "01",
          "name": {
            "ko": "서사 에이전트",
            "en": "Scenario Agent"
          },
          "role": {
            "ko": "3-Act 구성, 분기 시나리오, 한영 텍스트 스펙 작성",
            "en": "3-Act structure, branching scenarios, and bilingual content spec"
          }
        },
        {
          "step": "02",
          "name": {
            "ko": "디자인 에이전트",
            "en": "Design Agent"
          },
          "role": {
            "ko": "일관된 시각 시스템, 타이포그래피, 인터랙션 흐름 설계",
            "en": "Consistent visual system, typography, and interaction flow"
          }
        },
        {
          "step": "03",
          "name": {
            "ko": "코드 에이전트",
            "en": "Code Agent"
          },
          "role": {
            "ko": "인터랙티브 단일 페이지 정적 웹앱 구현",
            "en": "Interactive single-page static web application engineering"
          }
        },
        {
          "step": "04",
          "name": {
            "ko": "리뷰 에이전트",
            "en": "Review Agent"
          },
          "role": {
            "ko": "문체 검수, 개인정보 및 기밀 누수 점검, 구조적 코드 리뷰",
            "en": "Copy review, privacy/NDA audit, and structural code review"
          }
        },
        {
          "step": "05",
          "name": {
            "ko": "QA·배포 에이전트",
            "en": "QA & Deploy Agent"
          },
          "role": {
            "ko": "기능 테스트 검증과 GitHub Pages 정적 배포",
            "en": "Functional QA verification and GitHub Pages static deployment"
          }
        }
      ]
    },
    "sanitized_prompt": {
      "title": {
        "ko": "실제 작업 요청 요약 (민감정보 제외)",
        "en": "Sanitized Working Brief (Privacy and NDA Redacted)"
      },
      "code": {
        "ko": "고려대 경영대학 F.C.C.(2026년 12월)용 인터랙티브 웹페이지를 만들어줘.\n학부생 8명이 미리 보낸 질문지를 첨부할게. 학생 이름이나 연락처는 절대 넣지 마.\n\n구성:\n  1) 내 인생의 갈림길 세 개. 학생들이 직접 고르고, 고른 길의 결과를 보게 해줘.\n  2) 학생 질문을 주제별로 묶은 Q&A.\n  3) 마지막 숨은 반전: 이 페이지 자체를 AI 에이전트가 만들었다는 것.\n\n시나리오 원본:\n[1] 열아홉. 집이 넉넉하지 않고 수능을 망쳤다. 재수하고 싶은데 아버지는 동네에서 취직하라고 한다.\n  A) 재수 → 고려대 → 평범한 회사, 답답한 승진. 15년 뒤 AI가 내 일을 흔든다.\n  B) 공단 취업, 밤에 공부 → 빠른 승진, 온라인 학위. 그 회사가 하이닉스. 20년 뒤 부자가 돼서 하고 싶던 가게를 차리고 행복하다.\n\n[2] 4학년. 졸업하고 취업해야 하는데 교환학생 마지막 기회가 있다.\n  A) 독일 교환 → 졸업 유예, 대출. 당장은 손해 같지만, 나중에 유럽 회사에서 문화적 맥락과 영어 자신감이 된다.\n  B) 제때 졸업 → 부담은 적지만 20대에 뭘 놓쳤나 싶다. 나중에 간 유럽 여행은 별로였고, 잘한 선택이라고 생각한다.\n\n[3] 30대. 좋은 회사, 좋은 매니저, 승진 예정, 딸의 어린이집, 행복한 가족. 그때 빠르게 크는 업계의 무명 스타트업이 나를 원한다.\n  남을까, 떠날까? → 결말을 보여주지 마.\n  \"어떻게 끝날지 나도 모른다. 괜찮다. 정해진 이야기가 아니니까.\n   결말은 내 노력과 추진력과 믿음으로 내가 만드는 통로다. 여러분도 마찬가지다.\"\n\n조건: 한/영 토글. 줌 화면공유와 모바일 모두 지원. GitHub Pages에 정적 배포.\n역할별 서브 에이전트 5개로 나눠서 진행: 서사, 디자인, 코드, 리뷰, QA·배포.",
        "en": "Build an interactive webpage for Korea University Business School F.C.C. (December 2026).\nI am attaching the pre-session questionnaire from 8 undergrads. Never include any student names or contact info.\n\nStructure:\n  1) Three real forks from my life. Let students pick directly and see how each path plays out.\n  2) Q&A grouping the students' questions by theme.\n  3) Final hidden twist: this page itself was built by AI agents.\n\nRaw scenarios:\n[1] Age 19. Family is not wealthy and I bombed the CSAT. I want to retake it; my father tells me to get a job in our hometown.\n  A) Retake → Korea University → mediocre company, frustrating promotion ladder. 15 years later AI shakes up my job.\n  B) Industrial complex job, study at night → fast promotions, online degree. That company turns out to be Hynix. 20 years later I am wealthy, run a shop I love, and feel happy.\n\n[2] Senior year. Need to graduate and get a job, and this is my last chance to apply for an exchange semester.\n  A) Exchange in Germany → delayed graduation, extra loan. Feels like a loss at first, then years later gives me cultural context and English confidence at a European company.\n  B) Graduate on time → lighter burden, lingering wonder about what I missed in my 20s. A later vacation to Europe is underwhelming, so I feel I made the right call.\n\n[3] 30s. Good company, good manager, promotion lined up, great daycare for my daughter, happy family. Then an unknown startup in a fast-growing industry wants what I am good at.\n  Stay or leave? → Do not show an ending.\n  \"I do not know how it will end. And that is okay. It is not a preset story.\n   It is a passage whose ending I write myself through effort, drive, and belief. Same for you too.\"\n\nRequirements: KR/EN toggle. Work cleanly on both Zoom screenshare and mobile. Static deploy to GitHub Pages.\nSplit across 5 role-specialized sub-agents: Scenario, Design, Code, Review, QA & Deploy."
      }
    },
    "unifying_punchline": {
      "badge": {
        "ko": "Act 1, Act 2, Act 3를 잇는 하나의 생각",
        "en": "The Thread Connecting Act 1, Act 2, and Act 3"
      },
      "points": [
        {
          "title": {
            "ko": "평균적인 반복 실행은 이미 빠르게 상품화되었습니다.",
            "en": "Average routine execution is already commoditized."
          },
          "body": {
            "ko": "깔끔한 장표 작성, 기본 코드 구현, 자료 요약은 이제 에이전트가 몇 분 만에 처리합니다.",
            "en": "Clean slides, standard boilerplate code, and routine summaries are now handled by agents in minutes."
          }
        },
        {
          "title": {
            "ko": "그래서 데모의 가치는 낮아지고, 프로덕션 AI의 난도는 높아졌습니다.",
            "en": "That is also why demos are cheap and production AI remains hard."
          },
          "body": {
            "ko": "누구나 데모를 만들 수 있는 시대에는 현장의 제약, 정책, 평가 기준을 정리해 실제로 작동하게 만드는 역량이 진짜 가치가 됩니다.",
            "en": "When anyone can assemble a demo, real value shifts to framing constraints, policies, and evaluations so systems actually work."
          }
        }
      ],
      "final_statement": {
        "ko": "앞으로의 경쟁력은 문법 암기나 예쁜 슬라이드 제작에 있지 않습니다. 나만의 서사를 쌓고, 복잡한 문제를 정의하고, 결과물을 검증하는 안목을 기르며, AI를 도구 삼아 끝까지 세상에 내놓는 힘에 있습니다.",
        "en": "Your edge will not come from memorizing syntax or polishing slides. It comes from building your own narrative, framing messy problems, sharpening judgment and verification, and shipping real work with AI as leverage."
      },
      "closing_signoff": {
        "ko": "이제 편하게 질문해 주시면 좋겠습니다. 감사합니다. 박영진 드림",
        "en": "Thank you for listening. I am happy to take any questions. Youngjin"
      }
    }
  },
  "ui": {
    "brand_title": {
      "ko": "F.C.C. · Mistral AI",
      "en": "F.C.C. · Mistral AI"
    },
    "skip_to_content": {
      "ko": "본문으로 바로 가기",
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
      "ko": "발표자 소개",
      "en": "Speaker Profile"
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
      "ko": "선택지를 누르기 전에 현장 투표를 집계할 수 있습니다.",
      "en": "Tally hands in the room before locking in a choice."
    },
    "choice_prefix": {
      "ko": "CHOICE",
      "en": "CHOICE"
    },
    "choice_selected": {
      "ko": "선택됨",
      "en": "Selected"
    },
    "beat_connector": {
      "ko": "시간이 흐른 뒤",
      "en": "OVER TIME"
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
      "ko": "다음 갈림길로 이동 →",
      "en": "Next Fork →"
    },
    "fourth_wall_hint": {
      "ko": "클릭 · Space · → 키로 다음 문장을 확인할 수 있습니다.",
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
      "ko": "어느 쪽을 선택하시더라도 정해진 결말은 없습니다.",
      "en": "Whichever option you picked, there is no preset ending here."
    },
    "act2_eyebrow": {
      "ko": "ACT 2 · FIELD GUIDE Q&A",
      "en": "ACT 2 · FIELD GUIDE Q&A"
    },
    "chapter_short_labels": {
      "ko": [
        "01 역할 지도",
        "02 데모에서 프로덕션으로",
        "03 오픈·소버린 AI",
        "04 커리어·플레이북",
        "05 깊은 질문들"
      ],
      "en": [
        "01 Role Map",
        "02 Demo to Prod",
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
      "ko": "비즈니스 전략 / 기술 깊이 비중",
      "en": "Business Framing / Technical Depth"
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
      "ko": "주요 협업 파트너",
      "en": "Daily Collaborators"
    },
    "ch1_stage_label": {
      "ko": "필드 라이프사이클",
      "en": "Field Lifecycle"
    },
    "ch2_matrix_title": {
      "ko": "주말 데모와 엔터프라이즈 프로덕션 비교",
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
          "ko": "지금 착수하면 시연에만 머물고 프로덕션 전환 없이 종료될 가능성이 높습니다.",
          "en": "Starting now risks a flashy demo that stalls before production."
        }
      },
      "conditional": {
        "title": {
          "ko": "Conditional · 스코프 축소 및 선결 조건 필요",
          "en": "Conditional · Narrow Scope First"
        },
        "desc": {
          "ko": "핵심 조건이 일부 비어 있습니다. 빠진 게이트를 먼저 확인하신 뒤 착수하는 편이 안전합니다.",
          "en": "Some gates are open. Lock down the missing prerequisites before kickoff."
        }
      },
      "go": {
        "title": {
          "ko": "Go · 프로덕션 지향 PoC 착수 가능",
          "en": "Go · Production-Ready PoC"
        },
        "desc": {
          "ko": "베이스라인, 실제 데이터, 평가 오너, 배포 경로가 모두 정렬되었습니다.",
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
    "ch4_arc_title": {
      "ko": "여섯 단계 커리어 경로",
      "en": "Six-Step Career Arc"
    },
    "ch4_changed_label": {
      "ko": "달라진 환경",
      "en": "Context & Shift"
    },
    "ch4_transferred_label": {
      "ko": "다음 단계로 이어진 역량",
      "en": "What Transferred"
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
    "ch5_draft_badge": {
      "ko": "편집 중",
      "en": "Draft"
    },
    "act3_eyebrow": {
      "ko": "BEHIND THE CURTAIN · CURTAIN CALL",
      "en": "BEHIND THE CURTAIN · CURTAIN CALL"
    },
    "act3_pipeline_hint": {
      "ko": "각 에이전트 노드를 클릭하시면 역할과 분리 이유를 확인하실 수 있습니다.",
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
      "ko": "고려대학교 경영대학 F.C.C. · 개인 발표 자료 (Mistral AI 공식 입장이 아닙니다)",
      "en": "Korea University Business School F.C.C. · Personal notes (views are my own, not official Mistral AI positions)"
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
        "key": "1 / 2",
        "desc": {
          "ko": "Act 1 선택지 A / B 바로 선택",
          "en": "Select Choice A / B in Act 1"
        }
      },
      {
        "key": "← / →",
        "desc": {
          "ko": "이전 / 다음 시나리오, 챕터, 질문 카드 이동",
          "en": "Previous / next fork, chapter, or question card"
        }
      },
      {
        "key": "Space / Enter",
        "desc": {
          "ko": "시나리오 3 문장 한 줄씩 표시",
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
          "ko": "발표(Zoom) 모드 전환",
          "en": "Toggle Presenter (Zoom) Mode"
        }
      },
      {
        "key": "R",
        "desc": {
          "ko": "마지막 커튼콜로 이동",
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
    ],
    "ch5_view_grid": {
      "ko": "카드 그리드",
      "en": "Card Grid"
    },
    "ch5_view_inline": {
      "ko": "전체 펼침",
      "en": "Inline View"
    },
    "ch5_visited": {
      "ko": "확인함",
      "en": "Visited"
    },
    "ch5_open_card": {
      "ko": "답변 열기",
      "en": "Open"
    },
    "ch5_prev_q": {
      "ko": "← 이전 질문",
      "en": "← Previous"
    },
    "ch5_next_q": {
      "ko": "다음 질문 →",
      "en": "Next →"
    },
    "verdict_label": {
      "ko": "한 줄 정리",
      "en": "Verdict"
    }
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
          "ko": "깔끔하게 고른 샘플 5건",
          "en": "5 hand-picked clean samples"
        },
        "prod": {
          "ko": "누락, 예외, 권한이 얽힌 실제 사내 데이터",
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
          "ko": "골든 평가셋과 실패 유형별 허용 한계선",
          "en": "Golden eval set and failure taxonomy"
        }
      },
      {
        "dim": {
          "ko": "권한·실행",
          "en": "Authorization"
        },
        "demo": {
          "ko": "모델이 바로 답을 내고 종료",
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
          "en": "Air-gapped VPC, residency, IAM, and audit logs"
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
          "ko": "외부 클라우드 전송이 기본 전제여서 망분리나 데이터 상주 규제가 엄격한 환경에서는 제약이 생길 수 있습니다",
          "en": "Cloud transit is the default, which can add friction under strict air-gapped or residency rules"
        }
      },
      {
        "lenses": [
          "economics",
          "security"
        ],
        "closed": {
          "ko": "외부 API 모델 업데이트와 정책 변경 주기에 맞춰 운영 동작을 재검증해야 합니다",
          "en": "Upstream API updates follow the vendor release cycle and require ongoing re-validation"
        }
      },
      {
        "lenses": [
          "economics",
          "korea"
        ],
        "closed": {
          "ko": "범용 대형 모델 중심의 토큰 과금 구조는 대규모 트래픽에서 단가 부담이 커질 수 있습니다",
          "en": "General-purpose token pricing can scale steeply at high enterprise request volume"
        }
      },
      {
        "lenses": [
          "korea",
          "security"
        ],
        "closed": {
          "ko": "표준 클라우드 API는 빠른 초기 도입에 강점이 있으나, 깊은 현장 공동 설계에는 한계가 있을 수 있습니다",
          "en": "Standard cloud APIs are great for fast starts, while deep on-site co-engineering can be harder to tailor"
        }
      }
    ],
    "ch4_wrapper_points": {
      "ko": [
        "프롬프트 한 장에 UI만 입힌 일회성 시연입니다.",
        "성공한 스크린샷만 첨부하고 실패 사례 기록이 없습니다.",
        "비용, 지연시간, 정확도 개선 전후 비교 데이터가 없습니다."
      ],
      "en": [
        "One-prompt UI wrapper with no real workflow constraints.",
        "Cherry-picked happy-path screenshots with zero failure logs.",
        "No baseline, no rubric, and no measurable before/after lift."
      ]
    },
    "act3_agent_why": {
      "ko": [
        "발표의 서사, 톤, 이중언어 문장을 코드 구현과 분리해 문장의 밀도를 먼저 고정했습니다.",
        "색상 토큰, 타이포, 모바일 및 Zoom 발표 가독성 규칙을 별도 명세로 설계했습니다.",
        "확정된 콘텐츠와 디자인 명세를 기준으로 제로 의존성 정적 웹앱을 구현했습니다.",
        "문체 일관성, 개인정보 및 기밀 누수, 스포일러 차단 여부를 독립적으로 교차 리뷰했습니다.",
        "자동화 QA 검증을 거쳐 검증된 산출물만 GitHub Pages로 정적 배포했습니다."
      ],
      "en": [
        "Separating narrative craft and bilingual copy from coding kept every sentence crisp and authentic.",
        "Defining visual tokens, typography, dark transitions, and Zoom/mobile ergonomics upfront prevented generic UI.",
        "Implementing directly against frozen content and design specs produced clean, zero-dependency static code.",
        "An independent review pass verified copy consistency, privacy/NDA hygiene, and spoiler guards.",
        "Automated QA verification and static packaging kept deployment clean and ready for live sharing."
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
