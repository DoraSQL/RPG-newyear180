/* 這個檔案是自動產生的，請不要直接改它。
 * 要改劇情請改 story.json，然後執行：node tools/sync-story.js */
window.STORY_DATA = {
  "meta": {
    "id": "ny-countdown-chaos",
    "version": 4,
    "title": "跨年倒數 180 分鐘",
    "subtitle": "星河廣場・跨年夜大作戰",
    "icon": "🌠",
    "intro": "晚上九點，距離跨年只剩 180 分鐘。煙火鑰匙不見了、天后歌手失聯、倒數大螢幕只會播貓咪跳舞。菜鳥場務的你，能在午夜前救回今晚嗎？（每一步都會花時間，不可能什麼都做完喔！）",
    "start": "start",
    "theme": {
      "accent": "#ffc53d",
      "background": "#2a0b14",
      "surface": "#3d1420",
      "snow": true,
      "particle": "✦",
      "particleColor": "#ffd76a"
    },
    "stats": {
      "time": {
        "label": "時間",
        "icon": "🕘",
        "min": 0,
        "max": 180,
        "initial": 180,
        "bar": false,
        "format": "clock",
        "clockEnd": 1440,
        "warnBelow": 30,
        "zeroNode": "countdown"
      },
      "money": {
        "label": "金錢",
        "icon": "💰",
        "min": 0,
        "max": 99999,
        "initial": 500,
        "bar": false,
        "unit": "元"
      },
      "hp": {
        "label": "體力",
        "icon": "❤️",
        "min": 0,
        "max": 10,
        "initial": 7,
        "bar": true,
        "color": "#ff6b6b",
        "zeroNode": "end_collapse"
      },
      "calm": {
        "label": "冷靜",
        "icon": "🧘",
        "min": 0,
        "max": 10,
        "initial": 5,
        "bar": true,
        "color": "#7cc7ff",
        "zeroNode": "end_quit"
      },
      "fame": {
        "label": "人氣",
        "icon": "⭐",
        "min": 0,
        "max": 10,
        "initial": 3,
        "bar": true,
        "color": "#ffc53d"
      }
    },
    "items": {
      "walkie": {
        "name": "對講機",
        "icon": "📻",
        "desc": "曾姐的聲音隨時會從裡面炸出來。"
      },
      "hongbao": {
        "name": "幸運紅包",
        "icon": "🧧",
        "desc": "曾姐發給工作人員的紅包。可以打開拿錢，也可以留著拿去跟人交換東西。",
        "use": {
          "label": "打開",
          "consume": true,
          "effects": {
            "stats": {
              "money": 200
            }
          },
          "message": "裡面有兩張百元鈔票，還有一張紙條：「辛苦了！」"
        }
      },
      "spark_kit": {
        "name": "手動點火包",
        "icon": "🔧",
        "desc": "阿哲隨身帶著的備用點火線路。"
      },
      "cat_treat": {
        "name": "貓肉泥",
        "icon": "🐟",
        "desc": "年糕的最愛。給牠吃，牠就會幫你做一件大事。"
      },
      "chicken": {
        "name": "大雞排",
        "icon": "🍗",
        "desc": "比臉還大的雞排。自己吃可以補體力，也可能有人更需要它。",
        "use": {
          "label": "吃掉",
          "consume": true,
          "effects": {
            "stats": {
              "hp": 3
            }
          },
          "message": "酥脆多汁，力氣都回來了！"
        }
      },
      "ginger_tea": {
        "name": "熱薑茶",
        "icon": "🍵",
        "desc": "暖呼呼的薑茶。喝了會冷靜下來，也很適合拿去安慰人。",
        "use": {
          "label": "喝掉",
          "consume": true,
          "effects": {
            "stats": {
              "calm": 2
            }
          },
          "message": "辣辣甜甜的薑茶滑進喉嚨，心跳慢了下來。"
        }
      }
    },
    "endings": {
      "perfect_koi": {
        "title": "百萬人在線的奇蹟",
        "type": "good",
        "desc": "和小葵一起搞定三件大事，直播衝破百萬人在線。",
        "hint": "選小葵，三件事全部搞定"
      },
      "perfect_zhe": {
        "title": "親手點亮的天空",
        "type": "good",
        "desc": "和阿哲一起搞定三件大事，煙火準時炸滿天空。",
        "hint": "選阿哲，三件事全部搞定"
      },
      "perfect_cat": {
        "title": "年糕的新年喵蹟",
        "type": "good",
        "desc": "和年糕一起搞定三件大事，十萬人一起「喵」了新年快樂。",
        "hint": "選年糕，三件事全部搞定"
      },
      "singalong": {
        "title": "十萬人大合唱",
        "type": "secret",
        "desc": "天后沒有出現，但你帶著全場觀眾唱完了新年的第一首歌。",
        "hint": "天后不在，但台下人氣衝到 9 以上"
      },
      "two": {
        "title": "煙火還是很美",
        "type": "normal",
        "desc": "三件事解決了兩件。少了點什麼，但大家都笑得很開心。",
        "hint": "三件事只完成兩件"
      },
      "one": {
        "title": "差一點點的跨年",
        "type": "normal",
        "desc": "只解決了一件事。明年，一定會更好。",
        "hint": "三件事只完成一件"
      },
      "zero": {
        "title": "史上最安靜的跨年",
        "type": "bad",
        "desc": "什麼都沒搞定，十萬人看著跳舞的貓跨年。",
        "hint": "什麼都不做，直接去等倒數"
      },
      "collapse": {
        "title": "後台倒下的人",
        "type": "bad",
        "desc": "體力歸零，你在電線堆裡睡過了跨年。",
        "hint": "一直跑來跑去，都不吃東西"
      },
      "quit": {
        "title": "我不幹了！",
        "type": "bad",
        "desc": "冷靜歸零，你摔了對講機，去買了一支烤香腸。",
        "hint": "讓自己越來越慌，冷靜歸零"
      },
      "proposal": {
        "title": "最浪漫的失敗跨年",
        "type": "secret",
        "desc": "晚會幾乎全搞砸了，但你幫一位大叔求婚成功，成了全場最難忘的畫面。",
        "hint": "幫某個緊張的人完成一件人生大事，但其他事都沒做好"
      }
    },
    "achievements": {
      "cat_detective": {
        "title": "貓咪偵探",
        "icon": "🐾",
        "desc": "讓年糕找回點火鑰匙。",
        "if": {
          "flags": [
            "key_by_cat"
          ]
        }
      },
      "riddle_king": {
        "title": "謎語王",
        "icon": "🧩",
        "desc": "答對老虎帽小朋友的謎語。",
        "if": {
          "flags": [
            "riddle_ok"
          ]
        }
      },
      "hacker": {
        "title": "一次就猜中",
        "icon": "💻",
        "desc": "第一次就輸入正確的密碼。",
        "if": {
          "flags": [
            "pwd_first"
          ]
        }
      },
      "foodie": {
        "title": "夜市吃貨",
        "icon": "🍢",
        "desc": "雞排、薑茶、湯圓全部買過一輪。",
        "if": {
          "flags": [
            "ate_chicken",
            "ate_tea",
            "ate_tangyuan"
          ]
        }
      },
      "broke": {
        "title": "散財童子",
        "icon": "💸",
        "desc": "把身上的錢花到一毛不剩。",
        "if": {
          "stats": {
            "money": {
              "max": 0
            }
          }
        }
      },
      "hype_king": {
        "title": "暖場之王",
        "icon": "🎤",
        "desc": "人氣衝到最高 10 點。",
        "if": {
          "stats": {
            "fame": {
              "min": 10
            }
          }
        }
      },
      "speedrun": {
        "title": "時間管理大師",
        "icon": "⏱️",
        "desc": "還剩 30 分鐘以上就搞定全部三件事。",
        "if": {
          "flags": [
            "key_done",
            "luna_done",
            "screen_done"
          ],
          "stats": {
            "time": {
              "min": 30
            }
          }
        }
      },
      "rude": {
        "title": "好心辦壞事",
        "icon": "💨",
        "desc": "把天后嚇跑了。",
        "hidden": true,
        "if": {
          "flags": [
            "luna_gone"
          ]
        }
      },
      "cupid": {
        "title": "愛情助攻",
        "icon": "💍",
        "desc": "幫阿德完成午夜求婚。",
        "if": {
          "flags": [
            "proposal_done"
          ]
        }
      },
      "second_chance": {
        "title": "第二次機會",
        "icon": "🏪",
        "desc": "把嚇跑的 Luna 找回來。",
        "hidden": true,
        "if": {
          "flags": [
            "luna_text",
            "luna_done"
          ]
        }
      },
      "all_partners": {
        "title": "最佳拍檔",
        "icon": "🤝",
        "desc": "和三個夥伴都達成過完美跨年。",
        "if": {
          "endingsUnlocked": [
            "perfect_koi",
            "perfect_zhe",
            "perfect_cat"
          ]
        }
      }
    }
  },
  "nodes": {
    "start": {
      "title": "21:00 後台大混亂",
      "scene": "🌠",
      "text": [
        "跨年夜，星河廣場擠滿了十萬人。你是第一次上工的菜鳥場務，手上的對講機從剛剛開始就沒停過。",
        "製作人曾姐抓住你的肩膀，眼神像要噴火：「三件事！第一，煙火的點火鑰匙不見了。第二，壓軸天后 Luna 失聯了。第三，倒數大螢幕……」她指向舞台。三十公尺寬的螢幕上，一隻橘貓正在無限循環地跳舞。",
        "「午夜之前全部搞定，不然我們全部完蛋！」她塞給你一個紅包，「我只能借你一個幫手，快選！」"
      ],
      "onFirstEnter": {
        "addItems": [
          "walkie",
          "hongbao"
        ]
      },
      "choices": [
        {
          "text": "直播主小葵：「交給我，我的粉絲就是千里眼！」",
          "next": "backstage",
          "effects": {
            "setFlags": [
              "pick_koi"
            ],
            "stats": {
              "fame": 2
            }
          }
        },
        {
          "text": "煙火技師阿哲：「機器的事，問我就對了。」",
          "next": "backstage",
          "effects": {
            "setFlags": [
              "pick_zhe"
            ],
            "stats": {
              "calm": 2
            },
            "addItems": [
              "spark_kit"
            ]
          }
        },
        {
          "text": "場館貓咪年糕：「喵。」（傳說中全場最會找東西的橘貓）",
          "next": "backstage",
          "effects": {
            "setFlags": [
              "pick_cat"
            ],
            "stats": {
              "calm": 1,
              "fame": 1
            },
            "addItems": [
              "cat_treat"
            ]
          }
        }
      ]
    },
    "backstage": {
      "title": "後台指揮中心",
      "scene": "📋",
      "onEnterRandom": {
        "chance": 0.45,
        "skipFirst": true,
        "label": "突發事件",
        "outcomes": [
          {
            "weight": 2,
            "text": "保全大叔塞給你一塊鳳梨酥：「年輕人，加油啊。」",
            "effects": {
              "stats": {
                "calm": 1
              }
            }
          },
          {
            "weight": 2,
            "text": "一位喝醉的大叔拉著你，聊了十分鐘他的人生。",
            "effects": {
              "stats": {
                "time": -10
              }
            }
          },
          {
            "weight": 1,
            "text": "你在地上撿到一個沒人認領的紅包袋，裡面有 100 元！",
            "effects": {
              "stats": {
                "money": 100
              }
            }
          },
          {
            "weight": 1,
            "text": "曾姐在對講機裡大吼你的名字，嚇得你手一抖。",
            "effects": {
              "stats": {
                "calm": -1
              }
            }
          },
          {
            "weight": 1,
            "text": "你被地上的電線絆了一跤，膝蓋好痛。",
            "effects": {
              "stats": {
                "hp": -1
              }
            }
          },
          {
            "weight": 2,
            "if": {
              "flags": [
                "pick_cat"
              ]
            },
            "text": "年糕跳到你腿上，呼嚕呼嚕地蹭了一下。",
            "effects": {
              "stats": {
                "calm": 2
              }
            }
          },
          {
            "weight": 2,
            "if": {
              "flags": [
                "pick_koi"
              ]
            },
            "text": "小葵的直播收到一串斗內：「場務加油！」",
            "effects": {
              "stats": {
                "fame": 1,
                "money": 50
              }
            }
          },
          {
            "weight": 2,
            "if": {
              "flags": [
                "pick_zhe"
              ]
            },
            "text": "阿哲遞給你一罐提神飲料：「撐住，還沒結束。」",
            "effects": {
              "stats": {
                "hp": 1
              }
            }
          },
          {
            "weight": 3,
            "if": {
              "notFlags": [
                "met_proposal"
              ]
            },
            "text": "一位穿西裝的大叔抓住你，手抖到戒指盒差點掉下來：「我想在午夜跟女朋友求婚，可以幫我嗎？」",
            "effects": {
              "setFlags": [
                "met_proposal"
              ]
            }
          },
          {
            "weight": 4,
            "if": {
              "flags": [
                "luna_gone"
              ],
              "notFlags": [
                "luna_text"
              ]
            },
            "text": "你的手機震了一下。是 Luna：「我在廣場對面的便利商店……我是不是很糟糕？」",
            "effects": {
              "setFlags": [
                "luna_text"
              ]
            }
          }
        ]
      },
      "text": [
        "現在時間 {time}，距離午夜還有 {time.raw} 分鐘。",
        {
          "if": {
            "flags": [
              "key_done"
            ]
          },
          "text": "✅ 點火鑰匙：搞定了"
        },
        {
          "if": {
            "notFlags": [
              "key_done"
            ]
          },
          "text": "❌ 點火鑰匙：還沒找到"
        },
        {
          "if": {
            "flags": [
              "luna_done"
            ]
          },
          "text": "✅ 天后 Luna：在後台待命"
        },
        {
          "if": {
            "flags": [
              "luna_gone"
            ]
          },
          "text": "💨 天后 Luna：被嚇跑了"
        },
        {
          "if": {
            "notFlags": [
              "luna_done",
              "luna_gone"
            ]
          },
          "text": "❌ 天后 Luna：還是失聯"
        },
        {
          "if": {
            "flags": [
              "screen_done"
            ]
          },
          "text": "✅ 倒數大螢幕：修好了"
        },
        {
          "if": {
            "flags": [
              "screen_dead"
            ]
          },
          "text": "💀 倒數大螢幕：徹底壞了"
        },
        {
          "if": {
            "notFlags": [
              "screen_done",
              "screen_dead"
            ]
          },
          "text": "❌ 倒數大螢幕：還在播貓咪跳舞"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_gone"
            ]
          },
          "text": "📱 Luna 傳訊息說她在廣場對面的便利商店"
        },
        {
          "if": {
            "flags": [
              "met_proposal"
            ],
            "notFlags": [
              "proposal_done"
            ]
          },
          "text": "💍 （支線）西裝大叔阿德還在等你幫他準備求婚"
        },
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "💍 阿德的求婚：準備好了"
        },
        {
          "if": {
            "stats": {
              "time": {
                "max": 40
              }
            }
          },
          "text": "對講機傳來廣播：「各單位注意，距離午夜不到 40 分鐘！」"
        },
        {
          "if": {
            "stats": {
              "hp": {
                "max": 2
              }
            }
          },
          "text": "你的腿在發抖。再不吃點東西，你可能會先倒下。"
        },
        {
          "if": {
            "stats": {
              "calm": {
                "max": 2
              }
            }
          },
          "text": "你的太陽穴一直跳。再這樣下去，你真的會想辭職。"
        }
      ],
      "choices": [
        {
          "text": "🔑 追查點火鑰匙",
          "next": "key_1",
          "showIf": {
            "notFlags": [
              "key_done"
            ]
          },
          "effects": {
            "stats": {
              "time": -25,
              "hp": -1
            }
          }
        },
        {
          "text": "🎤 尋找失聯的 Luna",
          "next": "luna_1",
          "showIf": {
            "notFlags": [
              "luna_done",
              "luna_gone"
            ]
          },
          "effects": {
            "stats": {
              "time": -25,
              "hp": -1
            }
          }
        },
        {
          "text": "📺 修好倒數大螢幕",
          "next": "screen_1",
          "showIf": {
            "notFlags": [
              "screen_done",
              "screen_dead"
            ]
          },
          "effects": {
            "stats": {
              "time": -20,
              "hp": -1
            }
          }
        },
        {
          "text": "🏪 去便利商店找 Luna",
          "next": "luna_cvs",
          "showIf": {
            "flags": [
              "luna_text",
              "luna_gone"
            ],
            "notFlags": [
              "luna_final"
            ]
          },
          "effects": {
            "stats": {
              "time": -15,
              "hp": -1
            }
          }
        },
        {
          "text": "💍 幫西裝大叔準備求婚",
          "next": "proposal_1",
          "showIf": {
            "flags": [
              "met_proposal"
            ],
            "notFlags": [
              "proposal_done"
            ]
          },
          "effects": {
            "stats": {
              "time": -10
            }
          }
        },
        {
          "text": "🍢 去攤販區補充能量",
          "next": "stalls",
          "effects": {
            "stats": {
              "time": -15
            }
          }
        },
        {
          "text": "🎶 上台前暖場，炒熱氣氛",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -20
            }
          },
          "random": [
            {
              "weight": 3,
              "good": true,
              "text": "台下十萬人一起尖叫，你瞬間變成全場最紅的場務！",
              "effects": {
                "stats": {
                  "fame": 1
                }
              }
            },
            {
              "weight": 2,
              "good": false,
              "text": "你講了一個冷笑話，全場安靜了三秒……",
              "effects": {
                "stats": {
                  "calm": -1
                }
              }
            },
            {
              "weight": 1,
              "good": true,
              "text": "主持人把你拉上台跳了一段舞，全場瘋狂！可是你的腰閃到了。",
              "effects": {
                "stats": {
                  "fame": 2,
                  "hp": -1
                }
              }
            },
            {
              "weight": 2,
              "good": true,
              "if": {
                "flags": [
                  "pick_koi"
                ]
              },
              "text": "小葵開直播陪你一起暖場，聊天室直接爆炸！",
              "effects": {
                "stats": {
                  "fame": 2
                }
              }
            },
            {
              "weight": 2,
              "good": true,
              "if": {
                "flags": [
                  "pick_cat"
                ]
              },
              "text": "你把年糕舉起來，全場十萬人一起「哇～」！",
              "effects": {
                "stats": {
                  "fame": 2
                }
              }
            }
          ]
        },
        {
          "text": "⏩ 不管了，直接去主舞台等倒數",
          "next": "countdown",
          "effects": {
            "set": {
              "time": 0
            },
            "setFlags": [
              "went_early"
            ]
          },
          "risk": "剩下的事都不做了"
        }
      ]
    },
    "key_1": {
      "title": "消失的點火鑰匙",
      "scene": "🔑",
      "text": [
        "煙火控制室裡，鑰匙盒空空的。技師阿伯抓著頭：「我剛剛把鑰匙放在桌上，桌上還有一疊要發給觀眾的福袋紅包……啊。」",
        "你們同時看向門口。兩百個紅包，剛剛已經被搬去觀眾區發完了。",
        {
          "if": {
            "flags": [
              "pick_zhe"
            ]
          },
          "text": "阿哲拍拍背包：「其實，我有一套手動點火的備用線路。只是……有點危險。」"
        },
        {
          "if": {
            "flags": [
              "pick_cat"
            ]
          },
          "text": "年糕跳上桌，在空鑰匙盒旁邊嗅了嗅，耳朵一下子豎了起來。"
        },
        {
          "if": {
            "flags": [
              "pick_koi"
            ]
          },
          "text": "小葵已經打開手機：「我可以開直播問觀眾，誰拿到了奇怪的紅包。」"
        }
      ],
      "choices": [
        {
          "text": "調出監視器，看紅包發給了誰",
          "check": {
            "stat": "calm",
            "dc": 8,
            "success": {
              "next": "key_crowd",
              "effects": {
                "stats": {
                  "time": -10
                },
                "setFlags": [
                  "key_clue"
                ]
              },
              "text": "畫面裡，一個戴老虎帽的小朋友，拿走了最鼓的那一包！"
            },
            "fail": {
              "next": "key_crowd",
              "effects": {
                "stats": {
                  "time": -20,
                  "calm": -1
                }
              },
              "text": "監視器畫面糊成一片，你看到眼睛都花了，只知道紅包發到了 B 區。"
            }
          }
        },
        {
          "text": "撕開貓肉泥，讓年糕出動",
          "next": "key_cat",
          "showIf": {
            "flags": [
              "pick_cat"
            ]
          },
          "require": {
            "items": [
              "cat_treat"
            ]
          },
          "effects": {
            "removeItems": [
              "cat_treat"
            ],
            "stats": {
              "time": -10
            }
          }
        },
        {
          "text": "請小葵開直播：「誰拿到裝鑰匙的紅包？」",
          "next": "key_live",
          "showIf": {
            "flags": [
              "pick_koi"
            ]
          },
          "require": {
            "stats": {
              "fame": {
                "min": 6
              }
            }
          },
          "lockedHint": "直播人氣還不夠（需要人氣 ≥ 6），先去暖場吧",
          "effects": {
            "stats": {
              "time": -15
            }
          }
        },
        {
          "text": "讓阿哲接手動點火線路",
          "showIf": {
            "flags": [
              "pick_zhe"
            ],
            "notFlags": [
              "manual_tried"
            ]
          },
          "require": {
            "items": [
              "spark_kit"
            ]
          },
          "check": {
            "stat": "calm",
            "dc": 8,
            "success": {
              "next": "key_manual",
              "effects": {
                "stats": {
                  "time": -20
                }
              }
            },
            "fail": {
              "next": "backstage",
              "effects": {
                "stats": {
                  "time": -20,
                  "hp": -2
                },
                "setFlags": [
                  "manual_tried"
                ],
                "removeItems": [
                  "spark_kit"
                ]
              },
              "text": "「啪！」火花噴了你一臉，備用線路燒掉了。看來只能去找真正的鑰匙。"
            }
          }
        },
        {
          "text": "先回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "key_cat": {
      "title": "年糕出動",
      "scene": "🐈",
      "text": [
        "年糕舔了一口貓肉泥，然後像一道橘色閃電，衝進了十萬人的人海。",
        "三分鐘後，牠叼著一個紅包回來，嘴角還沾著肉泥。打開一看——點火鑰匙就在裡面！",
        "附近的觀眾全都在拍照：「那隻貓也太帥了吧！」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "key_done",
          "key_by_cat"
        ],
        "stats": {
          "fame": 2
        }
      },
      "choices": [
        {
          "text": "抱著年糕，凱旋回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "key_live": {
      "title": "全網協尋",
      "scene": "📱",
      "text": [
        "小葵對著鏡頭大喊：「各位！誰的紅包裡有一把小鑰匙？那是今晚煙火的命！」",
        "聊天室瞬間洗版。不到兩分鐘，一位阿嬤舉著手機擠過來：「是阮孫拿到的啦！」",
        "老虎帽小朋友不太情願地把鑰匙交出來，小葵送了他一張親筆簽名照，他馬上笑開了。"
      ],
      "onFirstEnter": {
        "setFlags": [
          "key_done"
        ],
        "stats": {
          "fame": 1
        }
      },
      "choices": [
        {
          "text": "帶著鑰匙回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "key_manual": {
      "title": "親手接線",
      "scene": "🔧",
      "text": [
        "阿哲把電線咬在嘴裡，手指飛快地接上控制盒。「好了！現在不用鑰匙，也能手動點火。」",
        "他擦擦汗：「不過按鈕要在午夜那一秒準時按下。差一秒，就會被全台灣笑一整年。」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "key_done",
          "key_by_zhe"
        ]
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "key_crowd": {
      "title": "B 區的人海",
      "scene": "🧧",
      "text": [
        "B 區的觀眾擠得像沙丁魚罐頭，每個人手上都拿著紅通通的紅包。",
        {
          "if": {
            "flags": [
              "key_clue"
            ]
          },
          "text": "你一眼就看到那頂老虎帽。小朋友坐在阿嬤腿上，得意地搖著紅包：「這包最重！一定是大獎！」"
        },
        {
          "if": {
            "notFlags": [
              "key_clue"
            ]
          },
          "text": "你不知道是誰拿走了那一包。看來只能一個一個問了……"
        }
      ],
      "choices": [
        {
          "text": "走過去跟小朋友商量",
          "next": "key_kid",
          "showIf": {
            "flags": [
              "key_clue"
            ]
          }
        },
        {
          "text": "一個一個問",
          "showIf": {
            "notFlags": [
              "key_clue"
            ]
          },
          "random": [
            {
              "weight": 2,
              "good": true,
              "text": "問到第 23 個人，終於找到那頂老虎帽了！",
              "next": "key_kid",
              "effects": {
                "stats": {
                  "time": -20,
                  "hp": -1
                }
              }
            },
            {
              "weight": 3,
              "good": false,
              "text": "問了半天一無所獲，還被三個人以為你在搶紅包……",
              "next": "backstage",
              "effects": {
                "stats": {
                  "time": -30,
                  "calm": -1
                }
              }
            }
          ]
        },
        {
          "text": "先回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "key_kid": {
      "title": "老虎帽小朋友",
      "scene": "🐯",
      "text": [
        "小朋友把紅包抱在胸前，警戒地看著你：「這是我的大獎！」阿嬤笑咪咪地說：「囡仔，人家哥哥姐姐在工作啦。」",
        "小朋友想了想：「好吧！那你要答對我的謎語，或是拿別的紅包跟我換！」"
      ],
      "choices": [
        {
          "text": "用你的幸運紅包跟他換",
          "next": "key_return",
          "require": {
            "items": [
              "hongbao"
            ]
          },
          "effects": {
            "removeItems": [
              "hongbao"
            ],
            "stats": {
              "fame": 1
            }
          }
        },
        {
          "text": "掏錢買下來",
          "next": "key_return",
          "require": {
            "stats": {
              "money": {
                "min": 300
              }
            }
          },
          "effects": {
            "stats": {
              "money": -300
            }
          }
        },
        {
          "text": "接受謎語挑戰",
          "next": "key_riddle"
        },
        {
          "text": "放棄，回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "key_riddle": {
      "title": "謎語時間",
      "scene": "🧩",
      "text": [
        "小朋友清清喉嚨，一臉嚴肅：「什麼東西，越洗越髒？」",
        "阿嬤在旁邊偷偷比了一個喝水的動作，被小朋友瞪了一眼。"
      ],
      "choices": [
        {
          "text": "「水！」",
          "next": "key_return",
          "effects": {
            "setFlags": [
              "riddle_ok"
            ],
            "stats": {
              "fame": 1,
              "calm": 1
            }
          }
        },
        {
          "text": "「襪子！」",
          "next": "key_riddle_fail",
          "effects": {
            "stats": {
              "time": -5,
              "calm": -1
            }
          }
        },
        {
          "text": "「……我的人生。」",
          "next": "key_riddle_fail",
          "effects": {
            "stats": {
              "time": -5,
              "calm": -1
            }
          }
        }
      ]
    },
    "key_riddle_fail": {
      "title": "答錯了！",
      "scene": "😝",
      "text": [
        "「錯～！」小朋友笑到在阿嬤腿上打滾，「答案是水啦！水越洗越髒！」",
        "他笑到喘不過氣，把紅包往你手上一塞：「你好好笑喔，這個給你！」"
      ],
      "choices": [
        {
          "text": "「謝謝你！」（收下紅包）",
          "next": "key_return"
        }
      ]
    },
    "key_return": {
      "title": "鑰匙回來了！",
      "scene": "🗝️",
      "text": [
        "你從紅包裡倒出那把小小的點火鑰匙。對講機那頭傳來技師阿伯的歡呼：「讚啦！煙火有救了！」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "key_done"
        ]
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -10
            }
          }
        }
      ]
    },
    "luna_1": {
      "title": "失聯的天后",
      "scene": "🎤",
      "text": [
        "Luna 的經紀人急得快哭了：「她說要去透透氣，手機就關機了。再一個多小時她就要上台啊！」",
        "休息室裡只剩一杯沒喝完的珍奶，還有一張揉爛的歌詞紙，空白處寫滿了「不要破音、不要破音」。",
        {
          "if": {
            "flags": [
              "pick_koi"
            ]
          },
          "text": "小葵滑著手機：「她半小時前發了限時動態，背景是星星和水塔……她在很高的地方。」"
        },
        {
          "if": {
            "flags": [
              "pick_cat"
            ]
          },
          "text": "年糕跳上椅子，聞了聞歌詞紙，然後抬頭盯著天花板。"
        }
      ],
      "choices": [
        {
          "text": "跟著小葵的線索，直奔頂樓",
          "next": "luna_roof",
          "showIf": {
            "flags": [
              "pick_koi"
            ]
          },
          "effects": {
            "stats": {
              "time": -10
            }
          }
        },
        {
          "text": "跟著年糕走",
          "next": "luna_roof",
          "showIf": {
            "flags": [
              "pick_cat"
            ]
          },
          "effects": {
            "stats": {
              "time": -10
            }
          }
        },
        {
          "text": "推理她會去哪裡",
          "check": {
            "stat": "calm",
            "dc": 8,
            "success": {
              "next": "luna_roof",
              "effects": {
                "stats": {
                  "time": -10
                }
              },
              "text": "「不要破音」……她是怯場了！怯場的人，會躲去沒人的地方——頂樓！"
            },
            "fail": {
              "next": "luna_roof",
              "effects": {
                "stats": {
                  "time": -25,
                  "hp": -1
                }
              },
              "text": "你從地下室一路找到頂樓，爬了十二層樓梯，最後才在天台找到她。"
            }
          }
        },
        {
          "text": "先回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "luna_roof": {
      "title": "頂樓的星星",
      "scene": "🌃",
      "text": [
        "頂樓的風很冷。Luna 抱著膝蓋坐在水塔旁邊，眼妝被眼淚暈開了一點。",
        "「我好怕，」她小聲說，「去年我在台上破音，被做成迷因笑了一整年。今年要是又破音……」",
        "樓下傳來觀眾的聲音，隱隱約約，好像有人在喊她的名字。"
      ],
      "choices": [
        {
          "text": "「破音也沒關係，大家要的是跟你一起跨年。」",
          "check": {
            "stat": "calm",
            "dc": 9,
            "success": {
              "next": "luna_done",
              "text": "她愣了一下，然後輕輕笑了。"
            },
            "fail": {
              "next": "luna_doubt",
              "effects": {
                "stats": {
                  "calm": -1,
                  "time": -5
                }
              },
              "text": "她搖搖頭：「你說得倒簡單……」"
            }
          }
        },
        {
          "text": "遞給她一杯熱薑茶",
          "next": "luna_done",
          "require": {
            "items": [
              "ginger_tea"
            ]
          },
          "effects": {
            "removeItems": [
              "ginger_tea"
            ]
          }
        },
        {
          "text": "帶她到欄杆邊，聽聽樓下的聲音",
          "next": "luna_done",
          "require": {
            "stats": {
              "fame": {
                "min": 7
              }
            }
          },
          "lockedHint": "台下還不夠熱鬧（需要人氣 ≥ 7），先去暖場吧"
        },
        {
          "text": "「快點啦！時間不夠了！」",
          "next": "luna_gone",
          "risk": "她可能會被嚇跑"
        }
      ]
    },
    "luna_doubt": {
      "title": "最後一次機會",
      "scene": "💬",
      "text": [
        "Luna 把臉埋進膝蓋裡。你知道，你只剩最後一次機會了。"
      ],
      "choices": [
        {
          "text": "跟她分享你今天出過的糗",
          "random": [
            {
              "weight": 3,
              "good": true,
              "text": "你講到被曾姐罵到躲進廁所哭，Luna「噗哧」一聲笑了出來。",
              "next": "luna_done"
            },
            {
              "weight": 2,
              "good": false,
              "text": "你講的糗事太慘了，Luna 反而更擔心今晚會出事……",
              "next": "luna_gone"
            }
          ]
        },
        {
          "text": "讓年糕窩進她懷裡",
          "next": "luna_done",
          "showIf": {
            "flags": [
              "pick_cat"
            ]
          }
        },
        {
          "text": "「我陪你一起上台，破音我就跟著破。」",
          "next": "luna_done",
          "require": {
            "stats": {
              "calm": {
                "min": 6
              }
            }
          },
          "lockedHint": "你自己都快慌了（需要冷靜 ≥ 6）"
        },
        {
          "text": "讓她自己靜一靜，先離開",
          "next": "luna_gone"
        }
      ]
    },
    "luna_done": {
      "title": "天后回來了",
      "scene": "✨",
      "text": [
        "Luna 擦乾眼淚，深吸一口氣：「好。就算破音，我也要唱完。」",
        "她站起來，拍拍裙子上的灰，對你眨了眨眼：「謝謝你。午夜見！」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "luna_done"
        ],
        "stats": {
          "fame": 1,
          "calm": 1
        }
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -10
            }
          }
        }
      ]
    },
    "luna_gone": {
      "title": "她跑了",
      "scene": "💨",
      "text": [
        "Luna 抓起包包，從逃生梯衝了下去。你追到一樓，只看到一扇還在晃的門。",
        "對講機裡傳來曾姐的尖叫：「Luna 搭計程車走了？！你到底跟她說了什麼？！」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "luna_gone"
        ],
        "stats": {
          "calm": -2
        }
      },
      "choices": [
        {
          "text": "垂頭喪氣地回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "screen_1": {
      "title": "只會播貓的大螢幕",
      "scene": "📺",
      "text": [
        "控制室的門鎖著，門上貼著一張便利貼：「密碼＝新年的第一天（月月日日）」。",
        "大螢幕上的橘貓已經跳到第 847 遍了。台下觀眾竟然開始跟著貓一起跳。",
        "隔壁的工作人員說：「是實習生小胖亂裝了一個『貓咪桌布』更新。他人好像跑去攤販區了。」",
        {
          "if": {
            "flags": [
              "pick_zhe"
            ]
          },
          "text": "阿哲瞇起眼睛：「其實……我可以直接拆機殼，硬重開。」"
        },
        {
          "if": {
            "flags": [
              "pick_cat"
            ]
          },
          "text": "年糕盯著螢幕上的貓，尾巴甩來甩去，好像有點吃醋。"
        }
      ],
      "choices": [
        {
          "text": "自己輸入密碼",
          "next": "screen_guess"
        },
        {
          "text": "去攤販區找實習生小胖",
          "next": "screen_intern",
          "effects": {
            "stats": {
              "time": -15
            }
          }
        },
        {
          "text": "讓阿哲拆機殼硬重開",
          "showIf": {
            "flags": [
              "pick_zhe"
            ]
          },
          "check": {
            "stat": "calm",
            "dc": 7,
            "success": {
              "next": "screen_done",
              "effects": {
                "stats": {
                  "time": -15
                }
              },
              "text": "阿哲三兩下就搞定了，帥到你想鼓掌。"
            },
            "fail": {
              "next": "screen_done",
              "effects": {
                "stats": {
                  "time": -25,
                  "hp": -1
                }
              },
              "text": "螺絲掉了一地，你趴在地上找了好久，但總算修好了。"
            }
          }
        },
        {
          "text": "直接拔掉電源重開",
          "risk": "有可能讓整個廣場停電",
          "random": [
            {
              "weight": 1,
              "good": true,
              "text": "螢幕閃了一下……竟然好了！",
              "next": "screen_done"
            },
            {
              "weight": 1,
              "good": false,
              "text": "「啪」——整個廣場陷入一片黑暗。十萬人同時發出「噢～」的聲音。",
              "next": "screen_dead",
              "effects": {
                "stats": {
                  "fame": -2
                }
              }
            }
          ]
        },
        {
          "text": "先回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "screen_guess": {
      "title": "輸入密碼",
      "scene": "🔐",
      "text": [
        "鍵盤上有四格數字。系統提示：「錯誤兩次，將永久鎖定」。",
        "便利貼上寫著：密碼＝新年的第一天（月月日日）。"
      ],
      "choices": [
        {
          "text": "輸入「1231」",
          "next": "screen_guess2",
          "effects": {
            "stats": {
              "time": -5,
              "calm": -1
            }
          }
        },
        {
          "text": "輸入「0101」",
          "next": "screen_done",
          "effects": {
            "setFlags": [
              "pwd_first"
            ]
          }
        },
        {
          "text": "輸入「2027」",
          "next": "screen_guess2",
          "effects": {
            "stats": {
              "time": -5,
              "calm": -1
            }
          }
        }
      ]
    },
    "screen_guess2": {
      "title": "最後一次機會",
      "scene": "🚨",
      "text": [
        "「嗶——密碼錯誤。」紅色警示燈開始閃個不停。",
        "你重新看了一次便利貼。新年的第一天……是幾月幾號？"
      ],
      "choices": [
        {
          "text": "輸入「0101」",
          "next": "screen_done"
        },
        {
          "text": "輸入「1231」",
          "next": "screen_dead"
        },
        {
          "text": "輸入「0000」",
          "next": "screen_dead"
        }
      ]
    },
    "screen_intern": {
      "title": "攤販區的小胖",
      "scene": "🍗",
      "text": [
        "你在雞排攤前找到實習生小胖。他盯著油鍋，口水快流下來了。",
        "「密碼？我、我忘了……」他的肚子咕嚕叫了一聲，「我餓到什麼都想不起來。」"
      ],
      "choices": [
        {
          "text": "把你的大雞排給他",
          "next": "screen_done",
          "require": {
            "items": [
              "chicken"
            ]
          },
          "effects": {
            "removeItems": [
              "chicken"
            ],
            "stats": {
              "time": -5
            }
          }
        },
        {
          "text": "現場買一塊雞排給他",
          "next": "screen_done",
          "require": {
            "stats": {
              "money": {
                "min": 80
              }
            }
          },
          "effects": {
            "stats": {
              "money": -80,
              "time": -10
            }
          }
        },
        {
          "text": "「你自己闖的禍，自己想！」然後回控制室自己試",
          "next": "screen_guess",
          "effects": {
            "stats": {
              "time": -10,
              "calm": -1
            }
          }
        }
      ]
    },
    "screen_done": {
      "title": "倒數螢幕復活！",
      "scene": "📺",
      "text": [
        "螢幕閃了兩下，跳舞的貓消失了，換成巨大的金色字：「倒數準備中」。",
        "台下觀眾發出一陣失望的「噢～」。看來大家其實滿喜歡那隻貓的。",
        {
          "if": {
            "flags": [
              "pwd_first"
            ]
          },
          "text": "旁邊的工作人員看著你：「你一次就猜中？你是駭客嗎？」"
        }
      ],
      "onFirstEnter": {
        "setFlags": [
          "screen_done"
        ],
        "stats": {
          "fame": 1
        }
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -10
            }
          }
        }
      ]
    },
    "screen_dead": {
      "title": "螢幕陣亡",
      "scene": "💀",
      "text": [
        "系統完全鎖死，大螢幕變成一片漆黑。",
        "曾姐在對講機裡沉默了五秒，然後說：「……沒關係，我們還有煙火。大概。」"
      ],
      "onFirstEnter": {
        "setFlags": [
          "screen_dead"
        ],
        "stats": {
          "calm": -2
        }
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "stalls": {
      "title": "攤販區",
      "scene": "🏮",
      "text": [
        "攤販區香氣四溢：比臉還大的雞排、熱騰騰的薑茶、還有一鍋冒著煙的湯圓。",
        "你摸了摸口袋，還有 {money}。",
        {
          "if": {
            "notFlags": [
              "met_proposal"
            ]
          },
          "text": "角落有一個穿西裝的大叔，對著一個小盒子唸唸有詞，看起來快要昏倒了。"
        }
      ],
      "choices": [
        {
          "text": "買一塊大雞排帶著",
          "next": "backstage",
          "showIf": {
            "notItems": [
              "chicken"
            ]
          },
          "require": {
            "stats": {
              "money": {
                "min": 80
              }
            }
          },
          "effects": {
            "stats": {
              "money": -80
            },
            "addItems": [
              "chicken"
            ],
            "setFlags": [
              "ate_chicken"
            ]
          }
        },
        {
          "text": "買一杯熱薑茶帶著",
          "next": "backstage",
          "showIf": {
            "notItems": [
              "ginger_tea"
            ]
          },
          "require": {
            "stats": {
              "money": {
                "min": 60
              }
            }
          },
          "effects": {
            "stats": {
              "money": -60
            },
            "addItems": [
              "ginger_tea"
            ],
            "setFlags": [
              "ate_tea"
            ]
          }
        },
        {
          "text": "坐下來吃一碗熱湯圓",
          "next": "backstage",
          "require": {
            "stats": {
              "money": {
                "min": 50
              }
            }
          },
          "effects": {
            "stats": {
              "money": -50,
              "hp": 3,
              "calm": 1,
              "time": -10
            },
            "setFlags": [
              "ate_tangyuan"
            ]
          }
        },
        {
          "text": "請全體工作人員吃雞排（花光所有的錢）",
          "next": "backstage",
          "require": {
            "stats": {
              "money": {
                "min": 1
              }
            }
          },
          "effects": {
            "set": {
              "money": 0
            },
            "stats": {
              "fame": 2,
              "calm": 1
            }
          },
          "risk": "錢會一毛不剩"
        },
        {
          "text": "去跟角落的西裝大叔搭話",
          "next": "proposal_1",
          "showIf": {
            "notFlags": [
              "met_proposal"
            ]
          },
          "effects": {
            "setFlags": [
              "met_proposal"
            ],
            "stats": {
              "time": -5
            }
          }
        },
        {
          "text": "什麼都不買，回指揮中心",
          "next": "backstage"
        }
      ]
    },
    "countdown": {
      "title": "最後十秒",
      "scene": "🎇",
      "ignoreZero": true,
      "text": [
        {
          "if": {
            "notFlags": [
              "went_early"
            ]
          },
          "text": "「時間到！所有人就定位！」對講機裡傳來曾姐的聲音。不管手上的事做完沒有，你都只能衝向主舞台。"
        },
        {
          "if": {
            "flags": [
              "went_early"
            ]
          },
          "text": "你決定不再掙扎，擠到主舞台旁邊，靜靜等待午夜。"
        },
        "「各位觀眾——」主持人的聲音響徹整個廣場，「準備好了嗎？」",
        {
          "if": {
            "flags": [
              "screen_done"
            ]
          },
          "text": "大螢幕上，金色的數字開始跳動。"
        },
        {
          "if": {
            "flags": [
              "screen_dead"
            ]
          },
          "text": "大螢幕一片漆黑，十萬人只能低頭看著自己的手機。"
        },
        {
          "if": {
            "notFlags": [
              "screen_done",
              "screen_dead"
            ]
          },
          "text": "大螢幕上，那隻橘貓還在跳舞。"
        },
        {
          "if": {
            "flags": [
              "luna_done"
            ]
          },
          "text": "舞台側邊，Luna 握緊麥克風，對你比了一個讚。"
        },
        {
          "if": {
            "flags": [
              "key_by_zhe"
            ]
          },
          "text": "阿哲的手指放在手動點火鈕上，緊張到在發抖。"
        },
        "十萬人一起大喊——"
      ],
      "choices": [
        {
          "text": "「10、9、8、7、6……」",
          "next": "midnight"
        }
      ]
    },
    "midnight": {
      "title": "零點",
      "route": [
        {
          "if": {
            "flags": [
              "key_done",
              "luna_done",
              "screen_done",
              "pick_koi"
            ]
          },
          "next": "end_perfect_koi"
        },
        {
          "if": {
            "flags": [
              "key_done",
              "luna_done",
              "screen_done",
              "pick_zhe"
            ]
          },
          "next": "end_perfect_zhe"
        },
        {
          "if": {
            "flags": [
              "key_done",
              "luna_done",
              "screen_done",
              "pick_cat"
            ]
          },
          "next": "end_perfect_cat"
        },
        {
          "if": {
            "flags": [
              "key_done",
              "screen_done"
            ],
            "notFlags": [
              "luna_done"
            ],
            "stats": {
              "fame": {
                "min": 9
              }
            }
          },
          "next": "end_singalong"
        },
        {
          "if": {
            "count": {
              "of": [
                "key_done",
                "luna_done",
                "screen_done"
              ],
              "min": 2
            }
          },
          "next": "end_two"
        },
        {
          "if": {
            "flags": [
              "proposal_done"
            ],
            "count": {
              "of": [
                "key_done",
                "luna_done",
                "screen_done"
              ],
              "max": 1
            }
          },
          "next": "end_proposal"
        },
        {
          "if": {
            "count": {
              "of": [
                "key_done",
                "luna_done",
                "screen_done"
              ],
              "min": 1
            }
          },
          "next": "end_one"
        },
        {
          "next": "end_zero"
        }
      ]
    },
    "end_perfect_koi": {
      "title": "百萬人在線的奇蹟",
      "scene": "🌠",
      "ending": "perfect_koi",
      "text": [
        "「……3、2、1，新年快樂！」",
        "煙火在夜空中炸開，大螢幕閃著金色的「2027」。Luna 開口唱出第一句——沒有破音，清亮得像星星。",
        "小葵的直播同時在線人數衝破一百萬，聊天室刷滿了「史上最強跨年」。她轉頭抱住你：「我們做到了！」",
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "煙火底下，阿德單膝跪地。他的女朋友摀著嘴哭了，用力點頭。附近的觀眾全都在尖叫鼓掌。"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_done"
            ]
          },
          "text": "Luna 唱完第一首歌，對著麥克風說：「謝謝那個去便利商店找我的人。」"
        },
        "曾姐哭花了妝，塞給你一個超大紅包：「明年，你升組長。」"
      ]
    },
    "end_perfect_zhe": {
      "title": "親手點亮的天空",
      "scene": "🌠",
      "ending": "perfect_zhe",
      "text": [
        "「……3、2、1——」",
        {
          "if": {
            "flags": [
              "key_by_zhe"
            ]
          },
          "text": "阿哲在零點整的那一秒，按下了手動點火鈕。"
        },
        {
          "if": {
            "notFlags": [
              "key_by_zhe"
            ]
          },
          "text": "阿哲轉動找回來的點火鑰匙，分秒不差。"
        },
        "一千發煙火同時升空，整片夜空亮得像白天。大螢幕閃著「2027」，Luna 的歌聲穩穩地蓋過了煙火聲。",
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "煙火底下，阿德單膝跪地。他的女朋友摀著嘴哭了，用力點頭。附近的觀眾全都在尖叫鼓掌。"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_done"
            ]
          },
          "text": "Luna 唱完第一首歌，對著麥克風說：「謝謝那個去便利商店找我的人。」"
        },
        "阿哲咧嘴一笑，跟你擊了一下掌：「這是我這輩子點過最帥的一次。」"
      ]
    },
    "end_perfect_cat": {
      "title": "年糕的新年喵蹟",
      "scene": "🌠",
      "ending": "perfect_cat",
      "text": [
        "倒數到最後一秒，主持人把年糕抱上舞台。麥克風湊到牠嘴邊——",
        "「喵。」",
        "十萬人愣了一秒，然後一起大喊：「喵～新年快樂！」煙火同時炸開，大螢幕上的「2027」旁邊，多了一個小小的貓爪印。",
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "煙火底下，阿德單膝跪地。他的女朋友摀著嘴哭了，用力點頭。附近的觀眾全都在尖叫鼓掌。"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_done"
            ]
          },
          "text": "Luna 唱完第一首歌，對著麥克風說：「謝謝那個去便利商店找我的人。」"
        },
        "隔天，「跨年喵」成為全台熱搜第一名。年糕被封為星河廣場的榮譽場務，終身貓肉泥吃到飽。"
      ]
    },
    "end_singalong": {
      "title": "十萬人大合唱",
      "scene": "🎤",
      "ending": "singalong",
      "text": [
        "零點。煙火升空，大螢幕閃著「2027」。可是 Luna 沒有出現。",
        "舞台上空蕩蕩的。你看著台下十萬張期待的臉，腦袋一熱，抓起了麥克風。",
        "「大家……跟我一起唱新年歌好不好！」",
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "煙火底下，阿德單膝跪地。他的女朋友摀著嘴哭了，用力點頭。附近的觀眾全都在尖叫鼓掌。"
        },
        "你走音走得亂七八糟。但十萬人跟著你一起唱，那是你這輩子聽過最好聽的一首歌。"
      ]
    },
    "end_two": {
      "title": "煙火還是很美",
      "scene": "🎇",
      "ending": "two",
      "text": [
        "「3、2、1，新年快樂！」",
        {
          "if": {
            "notFlags": [
              "key_done"
            ]
          },
          "text": "……可是天空一片安靜，煙火沒有升空。大家對著黑漆漆的夜空，有點尷尬地互相說了新年快樂。"
        },
        {
          "if": {
            "notFlags": [
              "luna_done"
            ]
          },
          "text": "煙火很美，可是舞台上少了壓軸的歌聲。主持人只好放了一首罐頭音樂。"
        },
        {
          "if": {
            "flags": [
              "screen_dead"
            ]
          },
          "text": "煙火很美，歌聲也很美。只是大螢幕一片漆黑，大家只能看著手機倒數。"
        },
        {
          "if": {
            "notFlags": [
              "screen_done",
              "screen_dead"
            ]
          },
          "text": "煙火很美，歌聲也很美。只是大家倒數的時候，看的是一隻還在跳舞的橘貓。"
        },
        {
          "if": {
            "flags": [
              "proposal_done"
            ]
          },
          "text": "煙火底下，阿德單膝跪地。他的女朋友摀著嘴哭了，用力點頭。附近的觀眾全都在尖叫鼓掌。"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_done"
            ]
          },
          "text": "Luna 唱完第一首歌，對著麥克風說：「謝謝那個去便利商店找我的人。」"
        },
        "雖然少了點什麼，但你看到觀眾們都在笑。曾姐拍拍你的肩：「還不錯啦，菜鳥。」"
      ]
    },
    "end_one": {
      "title": "差一點點的跨年",
      "scene": "🌙",
      "ending": "one",
      "text": [
        "「3、2、1……新年快樂？」",
        {
          "if": {
            "flags": [
              "key_done"
            ]
          },
          "text": "煙火升空了，這是今晚唯一順利的事。"
        },
        {
          "if": {
            "flags": [
              "luna_done"
            ]
          },
          "text": "沒有煙火，但 Luna 的歌聲讓全場安靜了下來。"
        },
        {
          "if": {
            "flags": [
              "screen_done"
            ]
          },
          "text": "大螢幕上的數字倒數得很漂亮。可惜，倒數完就什麼都沒有了。"
        },
        {
          "if": {
            "flags": [
              "luna_text",
              "luna_done"
            ]
          },
          "text": "Luna 唱完第一首歌，對著麥克風說：「謝謝那個去便利商店找我的人。」"
        },
        "你坐在後台的紙箱上，看著散場的人潮。明年，一定會更好。"
      ]
    },
    "end_zero": {
      "title": "史上最安靜的跨年",
      "scene": "🐈",
      "ending": "zero",
      "text": [
        "倒數結束。沒有煙火，沒有天后。",
        {
          "if": {
            "flags": [
              "screen_dead"
            ]
          },
          "text": "連大螢幕都是黑的。十萬人站在黑暗裡，不知道該不該拍手。"
        },
        {
          "if": {
            "notFlags": [
              "screen_dead"
            ]
          },
          "text": "大螢幕上，那隻橘貓跳完了第 1024 遍。十萬人看著牠，突然一起笑了出來。"
        },
        "……也許，這也算是一種很難忘的跨年吧？"
      ]
    },
    "end_collapse": {
      "title": "後台倒下的人",
      "scene": "😵",
      "ending": "collapse",
      "text": [
        "你的眼前一黑，整個人倒在後台的電線堆裡……",
        "醒來的時候，已經是新年第一天的早上了。手機裡有 99 通曾姐的未接來電。"
      ]
    },
    "end_quit": {
      "title": "我不幹了！",
      "scene": "🌭",
      "ending": "quit",
      "text": [
        "「我、不、幹、了！」你把對講機往地上一摔，頭也不回地走進人群。",
        "你買了一支烤香腸，找了個角落坐下。煙火有沒有放，你已經不在乎了。",
        "至少，香腸很好吃。"
      ]
    },
    "proposal_1": {
      "title": "西裝大叔的祕密",
      "scene": "💍",
      "text": [
        "大叔叫阿德，跟女朋友交往了十年。他打開戒指盒給你看，手抖得像在搖飲料。",
        "「我想在午夜煙火的時候跟她求婚。可是我什麼都沒準備……要是搞砸了，我一定會在十萬人面前哭出來。」",
        {
          "if": {
            "flags": [
              "screen_done"
            ]
          },
          "text": "你想到：大螢幕已經修好了，可以幫他打一行字。"
        },
        {
          "if": {
            "notFlags": [
              "screen_done",
              "screen_dead"
            ]
          },
          "text": "如果大螢幕能用，就能在上面打出「嫁給我」……可惜它現在還在播貓。"
        },
        {
          "if": {
            "flags": [
              "screen_dead"
            ]
          },
          "text": "本來可以用大螢幕打出「嫁給我」……可惜它已經徹底壞掉了，只能想別的辦法。"
        }
      ],
      "choices": [
        {
          "text": "在大螢幕上幫他排一行「嫁給我」",
          "next": "proposal_done",
          "require": {
            "flags": [
              "screen_done"
            ]
          },
          "lockedHint": "需要：先修好倒數大螢幕",
          "effects": {
            "stats": {
              "time": -5
            }
          },
          "showIf": {
            "notFlags": [
              "screen_dead"
            ]
          }
        },
        {
          "text": "請小葵在直播上幫他號召全場一起起鬨",
          "next": "proposal_done",
          "showIf": {
            "flags": [
              "pick_koi"
            ]
          },
          "require": {
            "stats": {
              "fame": {
                "min": 5
              }
            }
          },
          "effects": {
            "stats": {
              "time": -5
            }
          }
        },
        {
          "text": "讓年糕在午夜把戒指盒叼過去",
          "next": "proposal_done",
          "showIf": {
            "flags": [
              "pick_cat"
            ]
          },
          "effects": {
            "stats": {
              "time": -5
            }
          }
        },
        {
          "text": "陪他練習求婚台詞",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -10
            }
          },
          "random": [
            {
              "weight": 2,
              "good": true,
              "text": "練到第三遍，阿德終於不結巴了，還自己感動到哭。",
              "effects": {
                "stats": {
                  "calm": 1
                }
              }
            },
            {
              "weight": 2,
              "good": false,
              "text": "他練習時太緊張，單膝跪下的時候對著你說了「嫁給我」。路人全都在拍照……",
              "effects": {
                "stats": {
                  "calm": -1,
                  "fame": 1
                }
              }
            },
            {
              "weight": 1,
              "good": true,
              "text": "阿德塞給你一張年菜餐廳的禮券：「謝謝你陪我！」",
              "effects": {
                "stats": {
                  "money": 150
                }
              }
            }
          ]
        },
        {
          "text": "「我先去忙，晚點再來找你。」",
          "next": "backstage"
        }
      ]
    },
    "proposal_done": {
      "title": "求婚大作戰",
      "scene": "💐",
      "text": [
        "阿德深吸一口氣，緊緊握住你的手：「謝謝你！不管今晚怎樣，午夜我都會跪下去！」",
        "他把戒指盒放回胸前的口袋，拍了三次，確認它還在。"
      ],
      "onFirstEnter": {
        "setFlags": [
          "proposal_done"
        ],
        "stats": {
          "fame": 1,
          "calm": 1
        }
      },
      "choices": [
        {
          "text": "回指揮中心",
          "next": "backstage",
          "effects": {
            "stats": {
              "time": -5
            }
          }
        }
      ]
    },
    "luna_cvs": {
      "title": "便利商店的天后",
      "scene": "🏪",
      "text": [
        "Luna 戴著口罩，縮在關東煮旁邊，手上的茶葉蛋已經冷掉了。",
        "她看到你，嚇了一跳，但沒有跑。「……你是來罵我的嗎？」"
      ],
      "choices": [
        {
          "text": "「不是。是我剛剛太兇了，對不起。」",
          "check": {
            "stat": "calm",
            "dc": 7,
            "success": {
              "next": "luna_done",
              "effects": {
                "clearFlags": [
                  "luna_gone"
                ]
              },
              "text": "她看了你很久，然後把冷掉的茶葉蛋塞給你：「……好吧。」"
            },
            "fail": {
              "next": "backstage",
              "effects": {
                "setFlags": [
                  "luna_final"
                ],
                "stats": {
                  "calm": -1
                }
              },
              "text": "你一開口就結巴了。Luna 搖搖頭，戴上帽子走了。這次是真的走了。"
            }
          }
        },
        {
          "text": "先請她吃一串熱騰騰的關東煮",
          "next": "luna_done",
          "require": {
            "stats": {
              "money": {
                "min": 50
              }
            }
          },
          "effects": {
            "stats": {
              "money": -50
            },
            "clearFlags": [
              "luna_gone"
            ]
          }
        },
        {
          "text": "讓年糕跳上她的腿",
          "next": "luna_done",
          "showIf": {
            "flags": [
              "pick_cat"
            ]
          },
          "effects": {
            "clearFlags": [
              "luna_gone"
            ]
          }
        },
        {
          "text": "「沒事，你好好休息。」然後離開",
          "next": "backstage",
          "effects": {
            "setFlags": [
              "luna_final"
            ]
          }
        }
      ]
    },
    "end_proposal": {
      "title": "最浪漫的失敗跨年",
      "scene": "💍",
      "ending": "proposal",
      "text": [
        "倒數結束。今晚幾乎什麼都沒準備好，台下觀眾面面相覷。",
        "就在這時，人群中央有人單膝跪地。是阿德。他舉著戒指盒，用全世界最大的聲音喊：「嫁給我！」",
        "他的女朋友摀著嘴，哭著用力點頭。十萬人一起尖叫，比任何煙火都響亮。",
        "隔天的新聞標題是：「跨年晚會大失敗，但求婚大成功」。"
      ]
    }
  }
};
