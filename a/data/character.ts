import type { BandKey, LocaleCode, TranslationTree } from '~/types/site'

export type CharacterBandSlug = 'mygo' | 'avemujica' | 'yumemita' | 'millsage' | 'ikka-dumb-rock'

export interface CharacterMemberEntry {
  routeSlug: string
  assetSlug: string
  role: string
  en: string
}

export interface CharacterBandEntry {
  slug: CharacterBandSlug
  bandKey: BandKey
  className: string
  titleKey: string
  routeSlug: string
  members: CharacterMemberEntry[]
}

export const characterMessages: Record<LocaleCode, TranslationTree> = {
  "en-US": {
    "gw": {
      "title": "BanG Dream! Our Notes Official Website",
      "description": "Let our sound resonate. The story of five bands begins with MyGO!!!!! and Ave Mujica. BanG Dream! New Game \"BanG Dream! Our Notes\" Official website",
      "xTxt": "BanG Dream! Project's new mobile game \"BanG Dream! Our Notes\" Official Website",
      "xTags": "BanGDream,OurNotes"
    },
    "keywords": "Official",
    "header": {
      "menu": "( Menu )",
      "home": "Home",
      "news": "News",
      "band": "Band",
      "character": "Character",
      "officialAccount": "( Official Account )"
    },
    "introduction": {
      "title": "Introduction",
      "text1": "The story of five bands begins",
      "text2": "with MyGO!!!!! and Ave Mujica."
    },
    "band": {
      "text": "Five Notes, Five Stories"
    },
    "info-title": {
      "Affiliation": "Affiliation",
      "Class": "Class",
      "Birthday": "Birthday",
      "Foods": "Favorite Foods",
      "Hobbies": "Hobbies",
      "shareCharacter": "Share this member"
    },
    "mygo": {
      "title": "MyGO!!!!!",
      "intro": "Embracing unresolved feelings and unanswered doubts, they take the stage and continue moving forward.<br>Their music is characterized by an emotional punk rock style centered on melodic hardcore, interwoven with elements of poetry reading, resonating deeply with listeners.",
      "desc1": "It's okay to be lost, keep moving forward.",
      "desc2": "",
      "takamatsu-tomori": "Tomori Takamatsu",
      "chihaya-anon": "Anon Chihaya",
      "kaname-rana": "Rāna Kaname",
      "nagasaki-soyo": "Soyo Nagasaki",
      "shiina-taki": "Taki Shiina",
      "takamatsu-tomori-cv": "Hina Yomiya",
      "chihaya-anon-cv": "Rin Tateishi",
      "kaname-rana-cv": "Hina Aoki",
      "nagasaki-soyo-cv": "Mika Kohinata",
      "shiina-taki-cv": "Coco Hayashi"
    },
    "avemujica": {
      "title": "Ave Mujica",
      "intro": "Their signature is gothic, decadent, and heavy songs.<br>Their stage performances pursue a unique world crafted by Sakiko Togawa, captivating audiences through an overwhelming level of performance.",
      "desc1": "Welcome to Ave Mujica's ",
      "desc2": "masquerade.",
      "misumi-uika": "Doloris <br>/ Uika Misumi",
      "wakaba-mutsumi": "Mortis <br>/ Mutsumi Wakaba",
      "yahata-umiri": "Timoris <br>/ Umiri Yahata",
      "yutenji-nyamu": "Amoris <br>/ Nyamu Yūtenji",
      "togawa-sakiko": "Oblivionis <br>/ Sakiko Togawa",
      "misumi-uika-cv": "Rico Sasaki",
      "wakaba-mutsumi-cv": "Yuzuki Watase",
      "yahata-umiri-cv": "Mei Okada",
      "yutenji-nyamu-cv": "Akane Yonezawa",
      "togawa-sakiko-cv": "Kanon Takao"
    },
    "yumemita": {
      "title": "Mugendai MewType",
      "intro": "Not limited to live performances, they are a virtual girls' band whose members shine across streaming, creative work, and beyond.<br>Free from convention, their music propels them onward through an infinite universe of dreams.",
      "intro-h5": "Not limited to live performances, <br>they are a virtual girls' band whose members shine <br>across streaming, creative work, and beyond.<br>Free from convention, their music propels them onward through an infinite universe of dreams.",
      "desc1": "Dream big without limits!",
      "desc2": "",
      "nakamachi-arale": "Arale Nakamachi",
      "miyanaga-nonoka": "Nonoka Miyanaga",
      "minetsuki-ritsu": "Ritsu Minetsuki",
      "fuji-miyako": "Miyako Fuji",
      "sengoku-yuno": "Yuno Sengoku",
      "nakamachi-arale-cv": "",
      "miyanaga-nonoka-cv": "",
      "minetsuki-ritsu-cv": "",
      "fuji-miyako-cv": "",
      "sengoku-yuno-cv": ""
    },
    "millsage": {
      "title": "millsage",
      "intro": "Led by Hotaru Shiomi (Key. & Vo.), the band is built around her exceptional vocal and instrumental talent.<br>In this one and only life, they pour their wish for happiness and blessings into their music, and continue to play on today as well.",
      "intro-h5": "Led by Hotaru Shiomi (Key. & Vo.), the band is built around her exceptional vocal and instrumental talent.<br>In this one and only life, they pour their wish<br> for happiness and blessings into their music, <br>and continue to play on today as well.",
      "desc1": "A handful of happiness, ",
      "desc2": "just for you.",
      "shiomi-hotaru": "Hotaru Shiomi",
      "izawa-natsume": "Natsume Izawa",
      "kotohira-nagi": "Nagi Kotohira",
      "hamasaki-mahoro": "Mahoro Hamasaki",
      "izumi-houka": "Houka Izumi",
      "shiomi-hotaru-cv": "Ria Yakushiji",
      "izawa-natsume-cv": "Chiharu",
      "kotohira-nagi-cv": "Asaki Yuikawa",
      "hamasaki-mahoro-cv": "Yurie Igoma",
      "izumi-houka-cv": "Hinano Sakikawa"
    },
    "ikka-dumb-rock": {
      "title": "Ikka Dumb Rock!",
      "intro": "Their explosive, groove-driven funk sound drowns out life’s hardships.<br>Featuring a twin-vocal lineup, the band brings together five members of vastly different backgrounds and personalities, <br>performing live in pursuit of becoming a PEACE family.",
      "intro-h5": "Their explosive, groove-driven funk sound <br>drowns out life’s hardships.<br>Featuring a twin-vocal lineup, the band brings together five members of vastly different backgrounds and personalities, performing live in pursuit of becoming a PEACE family.",
      "desc1": "Let's get started, ",
      "desc2": "my family!",
      "suga-raika": "Raika Suga",
      "mahashi-miku": "Miku Mahashi",
      "yakura-yomogi": "Yomogi Yakura",
      "umezato-chieri": "Chieri Umezato",
      "shinomiya-shizuku": "Shizuku Shinomiya",
      "suga-raika-cv": "May Tachibana",
      "mahashi-miku-cv": "Sakura Suzumi",
      "yakura-yomogi-cv": "Nina Hanamiya",
      "umezato-chieri-cv": "Hana Hishikawa",
      "shinomiya-shizuku-cv": "Hikaru Tono"
    },
    "other": {
      "allnews": "All News",
      "official": "Official Account",
      "bangdream": "BanG Dream!",
      "youtube": "YouTube",
      "hot": "#Our Notes",
      "share": "Share",
      "prev": "Previous",
      "next": "Next"
    },
    "footer": {
      "desc": "The unauthorized copying or reproduction of all content on this site, including articles, photographs, and illustrations, is strictly prohibited.",
      "privacy": "Privacy Policy",
      "cookiepolicy": "Cookie Policy",
      "user-agreement": "User Agreement"
    }
  },
  "ko-KR": {
    "gw": {
      "title": "뱅드림! 아워 노트 - 공식 사이트",
      "description": "우리의 소리를 연주하자 MyGO!!!!! Ave Mujica에서 시작하는 다섯 밴드의 이야기. 뱅드림! 새로운 게임「뱅드림! 아워 노트」공식 홈페이지",
      "xTxt": "뱅드림! 프로젝트 신작 모바일 게임 '뱅드림! 아워 노트' 공식 홈페이지",
      "xTags": "뱅드림,아워노트"
    },
    "keywords": "뱅드림 신작, 마이고, 사전예약",
    "header": {
      "menu": "( 메뉴 )",
      "home": "홈",
      "news": "뉴스",
      "band": "밴드",
      "character": "캐릭터",
      "officialAccount": "( 공식 SNS )"
    },
    "introduction": {
      "title": "Introduction",
      "text1": "The story of five bands begins",
      "text2": "with MyGO!!!!! and Ave Mujica."
    },
    "band": {
      "text": "다섯 가지 소리, 다섯 가지 이야기"
    },
    "info-title": {
      "Affiliation": "소속",
      "Class": "반",
      "Birthday": "생일",
      "Foods": "좋아하는 음식",
      "Hobbies": "취미",
      "shareCharacter": "이 멤버 공유하기"
    },
    "mygo": {
      "title": "MyGO!!!!!",
      "intro": "긍정할 수 없는 마음도, 답을 찾지 못한 고민도 모두 끌어안은 채 무대에 서서 앞으로 나아간다.<br>멜로코어 기반의 사운드에 포에트리 리딩을 엮어낸 펑크 록으로, 듣는 이의 마음을 울리는 감성적인 곡이 특징이다.",
      "desc1": "미아라도 괜찮아,",
      "desc2": "앞으로 나아가자.",
      "takamatsu-tomori": "타카마츠 토모리",
      "chihaya-anon": "치하야 아논",
      "kaname-rana": "카나메 라나",
      "nagasaki-soyo": "나가사키 소요",
      "shiina-taki": "시이나 타키",
      "takamatsu-tomori-cv": "요우미야 히나",
      "chihaya-anon-cv": "타테이시 린",
      "kaname-rana-cv": "아오키 히나",
      "nagasaki-soyo-cv": "코히나타 미카",
      "shiina-taki-cv": "하야시 코코"
    },
    "avemujica": {
      "title": "Ave Mujica",
      "intro": "고딕 감성이 물씬 풍기는 탐미적이고 헤비한 곡이 특징이다.<br>토가와 사키코가 창조해 낸 독자적인 세계관을 무대 위에 고스란히 구현해 내며, 압도적인 표현력으로 관객을 사로잡고 있다.",
      "desc1": "Ave Mujica의 매스커레이드에 ",
      "desc2": "온 걸 환영해.",
      "misumi-uika": "돌로리스 <br>/ 미스미 우이카",
      "wakaba-mutsumi": "모르티스 <br>/ 와카바 무츠미",
      "yahata-umiri": "티모리스 <br>/ 야하타 우미리",
      "yutenji-nyamu": "아모리스 <br>/ 유텐지 냐무",
      "togawa-sakiko": "오블리비오니스 <br>/ 토가와 사키코",
      "misumi-uika-cv": "사사키 리코",
      "wakaba-mutsumi-cv": "와타세 유즈키",
      "yahata-umiri-cv": "오카다 메이",
      "yutenji-nyamu-cv": "요네자와 아카네",
      "togawa-sakiko-cv": "타카오 카논"
    },
    "yumemita": {
      "title": "무겐다이 뮤타입",
      "intro": "라이브뿐만 아니라 각 멤버가 스트리밍, 창작 활동 등 다양한 분야에서 활약하고 있는 버추얼 걸즈 밴드다.<br>틀에 얽매이지 않는 자유로운 음악으로 무한한 우주를 향해 나아가고 있다.",
      "desc1": "꿈은 한없이 크게!",
      "desc2": "",
      "nakamachi-arale": "나카마치 아라레",
      "miyanaga-nonoka": "미야나가 노노카",
      "minetsuki-ritsu": "미네츠키 리츠",
      "fuji-miyako": "후지 미야코",
      "sengoku-yuno": "센고쿠 유노",
      "nakamachi-arale-cv": "",
      "miyanaga-nonoka-cv": "",
      "minetsuki-ritsu-cv": "",
      "fuji-miyako-cv": "",
      "sengoku-yuno-cv": ""
    },
    "millsage": {
      "title": "millsage",
      "intro": "키보드 & 보컬 시오미 호타루의 천재적인 보컬과 연주를 중심으로 한 밴드다.<br>단 한 번뿐인 인생 속에서 행복과 축복이 함께하길 바라는 마음을 담아, 그녀들은 오늘도 계속해서 음악을 연주한다.",
      "desc1": "두 손 가득한 행복을 당신에게.",
      "desc2": "",
      "shiomi-hotaru": "시오미 호타루",
      "izawa-natsume": "이자와 나츠메",
      "kotohira-nagi": "코토히라 나기",
      "hamasaki-mahoro": "하마사키 마호로",
      "izumi-houka": "이즈미 호우카",
      "shiomi-hotaru-cv": "야쿠시지 리아",
      "izawa-natsume-cv": "치하루",
      "kotohira-nagi-cv": "유이카와 아사키",
      "hamasaki-mahoro-cv": "이고마 유리에",
      "izumi-houka-cv": "사키카와 히나노"
    },
    "ikka-dumb-rock": {
      "title": "일가 Dumb Rock!",
      "intro": "삶의 고난을 폭발적인 소리로 날려버리는 펑키하고 그루비한 사운드가 특징이다.<br>트윈 보컬 구성으로 이루어진 밴드로, 배경도 성격도 제각각인 다섯 명의 패밀리가 피스를 지키기 위해 라이브를 펼친다.",
      "desc1": "시작해 볼까, 마이 패밀리!",
      "desc2": "",
      "suga-raika": "스가 라이카",
      "mahashi-miku": "마하시 미쿠",
      "yakura-yomogi": "야쿠라 요모기",
      "umezato-chieri": "우메자토 치에리",
      "shinomiya-shizuku": "시노미야 시즈쿠",
      "suga-raika-cv": "타치바나 메이",
      "mahashi-miku-cv": "스즈미 사쿠라",
      "yakura-yomogi-cv": "하나미야 니나",
      "umezato-chieri-cv": "히시카와 하나",
      "shinomiya-shizuku-cv": "토오노 히카루"
    },
    "other": {
      "allnews": "All News",
      "official": "공식 SNS",
      "bangdream": "BanG Dream!",
      "youtube": "YouTube",
      "hot": "#아워 노트",
      "share": "공유하기",
      "prev": "이전",
      "next": "다음"
    },
    "footer": {
      "desc": "게재된 기사, 사진, 일러스트 등 모든 콘텐츠의 무단 복제 및 전재를 금합니다.",
      "privacy": "개인정보 처리방침",
      "cookiepolicy": "쿠키 정책",
      "user-agreement": "이용자 동의서"
    }
  },
  "zh-TW": {
    "gw": {
      "title": "BanG Dream！交織的樂章｜官網",
      "description": "奏響吧，屬於我們的樂章！由MyGO!!!!!、Ave Mujica開始的5支樂團的故事。BanG Dream!全新遊戲《BanG Dream! 交織的樂章》官方網站",
      "xTxt": "BanG Dream! 全新遊戲《BanG Dream! 交織的樂章》官方網站",
      "xTags": "BanGDream,交織的樂章"
    },
    "keywords": "MyGO, 樂團派對, 預約, 音遊",
    "header": {
      "menu": "( Menu )",
      "home": "首頁",
      "news": "最新消息",
      "band": "樂團",
      "character": "角色",
      "officialAccount": "( Official Account )"
    },
    "introduction": {
      "title": "Introduction",
      "text1": "The story of five bands begins",
      "text2": "with MyGO!!!!! and Ave Mujica."
    },
    "band": {
      "text": "五道旋律，五段故事"
    },
    "info-title": {
      "Affiliation": "學校",
      "Class": "班級",
      "Birthday": "生日",
      "Foods": "喜歡的食物",
      "Hobbies": "興趣",
      "shareCharacter": "分享這位團員"
    },
    "mygo": {
      "title": "MyGO!!!!!",
      "intro": "不論是無法全然肯定的情緒，還是找不到解答的煩惱，她們懷抱著這一切，站上舞台，持續前行。<br>樂團風格以旋律硬核為主軸，搭配詩歌朗誦所交織出的龐克搖滾，以充滿情感渲染力的樂曲打動觀眾的內心。",
      "desc1": "即使迷茫，也要前行。",
      "desc2": "",
      "takamatsu-tomori": "高松燈",
      "chihaya-anon": "千早愛音",
      "kaname-rana": "要樂奈",
      "nagasaki-soyo": "長崎爽世",
      "shiina-taki": "椎名立希",
      "takamatsu-tomori-cv": "羊宮妃那",
      "chihaya-anon-cv": "立石凜",
      "kaname-rana-cv": "青木陽菜",
      "nagasaki-soyo-cv": "小日向美香",
      "shiina-taki-cv": "林鼓子"
    },
    "avemujica": {
      "title": "Ave Mujica",
      "intro": "以強烈哥德風格、唯美與厚重並存的曲風為特色。<br>其舞台演出圍繞著豐川祥子一手打造的獨特世界觀，憑藉著驚人的表現力，持續征服每一位觀眾的心。",
      "desc1": "歡迎來到Ave Mujica的",
      "desc2": "假面舞會。",
      "misumi-uika": "Doloris <br> /三角初華",
      "wakaba-mutsumi": "Mortis <br> /若葉睦",
      "yahata-umiri": "Timoris <br> /八幡海鈴",
      "yutenji-nyamu": "Amoris <br> /祐天寺若麥",
      "togawa-sakiko": "Oblivionis <br> /豐川祥子",
      "misumi-uika-cv": "佐佐木李子",
      "wakaba-mutsumi-cv": "渡瀨結月",
      "yahata-umiri-cv": "岡田夢以",
      "yutenji-nyamu-cv": "米澤茜",
      "togawa-sakiko-cv": "高尾奏音"
    },
    "yumemita": {
      "title": "夢限大MewType",
      "intro": "不僅是現場演出，也在個人直播、創作等各領域大放異彩的虛擬少女樂團。<br>她們以不受常規束縛的音樂風格，在無限大的夢想宇宙中全速航行。",
      "intro-h5": "不僅是現場演出，也在個人直播、創作等各領域大放異彩的虛擬少女樂團。<br>她們以不受常規束縛的音樂風格，<br>在無限大的夢想宇宙中全速航行。",
      "desc1": "夢想無限大！",
      "desc2": "",
      "nakamachi-arale": "仲町阿拉蕾",
      "miyanaga-nonoka": "宮永野乃花",
      "minetsuki-ritsu": "峰月律",
      "fuji-miyako": "藤都子",
      "sengoku-yuno": "千石由乃",
      "nakamachi-arale-cv": "",
      "miyanaga-nonoka-cv": "",
      "minetsuki-ritsu-cv": "",
      "fuji-miyako-cv": "",
      "sengoku-yuno-cv": ""
    },
    "millsage": {
      "title": "millsage",
      "intro": "以汐見螢（Key.&Vo.）天賦洋溢的歌聲與演奏為核心的樂團。<br>但願這僅有一次的人生，滿載幸福與祝福──懷著這樣的心願，她們今日依然奏響著樂章。",
      "intro-h5": "<span style=\"white-space: nowrap;margin-left: -1.6rem;\">以汐見螢（Key.&Vo.）天賦洋溢的歌聲與演奏為核心的樂團。</span><br>但願這僅有一次的人生，滿載幸福與祝福──懷著這樣的心願，她們今日依然奏響著樂章。",
      "desc1": "將雙手滿載的幸福，",
      "desc2": "獻給你。",
      "shiomi-hotaru": "汐見螢",
      "izawa-natsume": "伊澤棗",
      "kotohira-nagi": "琴平凪",
      "hamasaki-mahoro": "濱崎茉幌",
      "izumi-houka": "和泉朋花",
      "shiomi-hotaru-cv": "藥師寺李有",
      "izawa-natsume-cv": "千春",
      "kotohira-nagi-cv": "結川麻希",
      "hamasaki-mahoro-cv": "伊駒祐里惠",
      "izumi-houka-cv": "咲川雛乃"
    },
    "ikka-dumb-rock": {
      "title": "一家Dumb Rock!",
      "intro": "以震撼音浪宣洩生活中的苦澀，主打Funky & Groovy的律動曲風。<br>樂團採雙主唱編制。<br>出身與性格都截然不同的五名成員，為了守護「Family」的「Peace」而展開演出。",
      "intro-h5": "以震撼音浪宣洩生活中的苦澀，<br>主打Funky & Groovy的律動曲風。<br>樂團採雙主唱編制。<br>出身與性格都截然不同的五名成員，<br>為了守護「Family」的「Peace」而展開演出。",
      "desc1": "開始吧，",
      "desc2": "My Family！",
      "suga-raika": "須賀蕾葉",
      "mahashi-miku": "馬橋心玖",
      "yakura-yomogi": "矢倉蓬咲",
      "umezato-chieri": "梅里千櫻梨",
      "shinomiya-shizuku": "四宮寧月",
      "suga-raika-cv": "橘芽衣",
      "mahashi-miku-cv": "涼泉櫻花",
      "yakura-yomogi-cv": "花宮初奈",
      "umezato-chieri-cv": "菱川花菜",
      "shinomiya-shizuku-cv": "遠野光"
    },
    "other": {
      "allnews": "All News",
      "official": "Official Account",
      "bangdream": "BanG Dream!",
      "youtube": "YouTube",
      "hot": "#交織的樂章",
      "share": "分享",
      "prev": "上一頁",
      "next": "下一頁"
    },
    "footer": {
      "desc": "本網站所刊載之文章、照片、插圖等一切內容，禁止未經授權的複製與散布。",
      "privacy": "隱私權政策",
      "cookiepolicy": "Cookie政策",
      "user-agreement": "使用者協議"
    }
  },
  "zh-CN": {
    "gw": {
      "title": "BanG Dream！交织的乐章｜官网",
      "description": "奏响吧！属于我们的乐章！由MyGO!!!!!、Ave Mujica开始的5支乐队的故事。BanG Dream!全新游戏《BanG Dream! 交织的乐章》官网",
      "xTxt": "BanG Dream! 全新遊戲《BanG Dream! 交織的樂章》官方網站",
      "xTags": "BanGDream,交織的樂章"
    },
    "keywords": "MyGO, 乐团派对, 预约, 音游",
    "header": {
      "menu": "( Menu )",
      "home": "首页",
      "news": "新闻公告",
      "band": "乐队",
      "character": "角色",
      "officialAccount": "( Official Account )"
    },
    "introduction": {
      "title": "Introduction",
      "text1": "The story of five bands begins",
      "text2": "with MyGO!!!!! and Ave Mujica."
    },
    "band": {
      "text": "5道旋律，5段篇章"
    },
    "info-title": {
      "Affiliation": "学校",
      "Class": "班级",
      "Birthday": "生日",
      "Foods": "喜欢的食物",
      "Hobbies": "兴趣",
      "shareCharacter": "分享该成员"
    },
    "mygo": {
      "title": "MyGO!!!!!",
      "intro": "无论是无法全然肯定的思绪还是找不到答案的烦恼，她们怀抱着这一切，立于舞台，不断前行。<br>以旋律硬核为核心，融合诗歌朗诵元素的朋克摇滚，凭借充满情绪张力的感性曲风打动观众的内心。",
      "desc1": "即使迷茫，也要前行。",
      "desc2": "",
      "takamatsu-tomori": "高松灯",
      "chihaya-anon": "千早爱音",
      "kaname-rana": "要乐奈",
      "nagasaki-soyo": "长崎爽世",
      "shiina-taki": "椎名立希",
      "takamatsu-tomori-cv": "羊宫妃那",
      "chihaya-anon-cv": "立石凛",
      "kaname-rana-cv": "青木阳菜",
      "nagasaki-soyo-cv": "小日向美香",
      "shiina-taki-cv": "林鼓子"
    },
    "avemujica": {
      "title": "Ave Mujica",
      "intro": "以充满哥特气息、华美而沉重的曲风为特色。<br>她们的舞台围绕丰川祥子所主导的独特世界观展开，并以惊人的表现力，令观众不断为之倾倒。",
      "desc1": "欢迎来到<span class=\"body-family\">Ave Mujica</span>的",
      "desc2": "假面舞会。",
      "misumi-uika": "<span class=\"body-family\">Doloris </span>/ 三角初华",
      "wakaba-mutsumi": "<span class=\"body-family\">Mortis </span>/ 若叶睦",
      "yahata-umiri": "<span class=\"body-family\">Timoris </span>/ 八幡海铃",
      "yutenji-nyamu": "<span class=\"body-family\">Amoris </span>/ 祐天寺若麦",
      "togawa-sakiko": "<span class=\"body-family\">Oblivionis </span>/ 丰川祥子",
      "misumi-uika-cv": "佐佐木李子",
      "wakaba-mutsumi-cv": "渡濑结月",
      "yahata-umiri-cv": "冈田梦以",
      "yutenji-nyamu-cv": "米泽茜",
      "togawa-sakiko-cv": "高尾奏音"
    },
    "yumemita": {
      "title": "梦限大MewType",
      "intro": "不仅活跃于现场演出，成员们也在直播、创作等各个领域大放异彩。<br>作为一支虚拟少女乐队，她们以不拘一格的自由之音，在无限大的的梦想宇宙中全速航行。",
      "desc1": "梦想无限大！",
      "desc2": "",
      "nakamachi-arale": "仲町阿拉蕾",
      "miyanaga-nonoka": "宫永野乃花",
      "minetsuki-ritsu": "峰月律",
      "fuji-miyako": "藤都子",
      "sengoku-yuno": "千石由乃",
      "nakamachi-arale-cv": "",
      "miyanaga-nonoka-cv": "",
      "minetsuki-ritsu-cv": "",
      "fuji-miyako-cv": "",
      "sengoku-yuno-cv": ""
    },
    "millsage": {
      "title": "millsage",
      "intro": "以汐见萤（Key.&Vo.）天才般的歌唱与演奏为核心的乐队。<br>愿这仅有一次的人生，满载幸福与祝福——怀着这样的心愿，她们今日也依然奏响着乐章。",
      "intro-h5": "<span style=\"white-space: nowrap;\">以汐见萤（Key.&amp;Vo.）天才般的歌唱与演奏为核心的乐队。</span><br>愿这仅有一次的人生，满载幸福与祝福——怀着这样的心愿，她们今日也依然奏响着乐章。",
      "desc1": "将双手满载的幸福，",
      "desc2": "献给你。",
      "shiomi-hotaru": "汐见萤",
      "izawa-natsume": "伊泽枣",
      "kotohira-nagi": "琴平凪",
      "hamasaki-mahoro": "滨崎茉幌",
      "izumi-houka": "和泉朋花",
      "shiomi-hotaru-cv": "药师寺李有",
      "izawa-natsume-cv": "千春",
      "kotohira-nagi-cv": "结川麻希",
      "hamasaki-mahoro-cv": "伊驹祐里恵",
      "izumi-houka-cv": "咲川雏乃"
    },
    "ikka-dumb-rock": {
      "title": "一家Dumb Rock!",
      "intro": "用轰鸣的音浪驱散生活的苦涩，主打Funky&Groovy的律动曲风。<br>采用双主唱配置。<br>出身与性格都截然不同的5人，为了守护“Family”的“Peace”而举办演出。",
      "intro-h5": "用轰鸣的音浪驱散生活的苦涩，<br>主打Funky&Groovy的律动曲风。<br>采用双主唱配置。<br>出身与性格都截然不同的5人，<br>为了守护“Family”的“Peace”而举办演出。",
      "desc1": "开始吧，",
      "desc2": "<span class=\"body-family\">My Family！</span>",
      "suga-raika": "须贺蕾叶",
      "mahashi-miku": "马桥心玖",
      "yakura-yomogi": "矢仓蓬咲",
      "umezato-chieri": "梅里千樱梨",
      "shinomiya-shizuku": "四宫宁月",
      "suga-raika-cv": "橘芽衣",
      "mahashi-miku-cv": "凉泉樱花",
      "yakura-yomogi-cv": "花宫初奈",
      "umezato-chieri-cv": "菱川花菜",
      "shinomiya-shizuku-cv": "远野光"
    },
    "other": {
      "allnews": "All News",
      "official": "Official Account",
      "bangdream": "BanG Dream!",
      "youtube": "YouTube",
      "hot": "#交织的乐章",
      "share": "分享",
      "prev": "上一页",
      "next": "下一页"
    },
    "footer": {
      "desc": "禁止擅自复制、转载刊登的全部内容，包括文章、照片、插图等。",
      "privacy": "隐私政策",
      "cookiepolicy": "Cookie政策",
      "user-agreement": "用户协议"
    }
  }
}

export const characterBandSlugs: CharacterBandSlug[] = ['mygo', 'avemujica', 'yumemita', 'millsage', 'ikka-dumb-rock']

export const characterBands: CharacterBandEntry[] = [
  {
    slug: 'mygo',
    bandKey: 'mygo',
    className: 'mygo',
    titleKey: 'mygo.title',
    routeSlug: 'mygo',
    members: [
      { routeSlug: 'chihaya-anon', assetSlug: 'anon-chihaya', role: 'Gt.', en: 'Anon Chihaya' },
      { routeSlug: 'nagasaki-soyo', assetSlug: 'soyo-nagasaki', role: 'Ba.', en: 'Soyo Nagasaki' },
      { routeSlug: 'takamatsu-tomori', assetSlug: 'tomori-takamatsu', role: 'Vo.', en: 'Tomori Takamatsu' },
      { routeSlug: 'shiina-taki', assetSlug: 'taki-shiina', role: 'Dr.', en: 'Taki Shiina' },
      { routeSlug: 'kaname-rana', assetSlug: 'rana-kaname', role: 'Gt.', en: 'Rana Kaname' },
    ],
  },
  {
    slug: 'avemujica',
    bandKey: 'avemujica',
    className: 'avemujica',
    titleKey: 'avemujica.title',
    routeSlug: 'avemujica',
    members: [
      { routeSlug: 'togawa-sakiko', assetSlug: 'sakiko-togawa', role: 'Key.', en: 'Oblivionis / Sakiko Togawa' },
      { routeSlug: 'yahata-umiri', assetSlug: 'umiri-yahata', role: 'Ba.', en: 'Timoris / Umiri Yahata' },
      { routeSlug: 'misumi-uika', assetSlug: 'uika-misumi', role: 'Gt.&Vo.', en: 'Doloris / Uika Misumi' },
      { routeSlug: 'yutenji-nyamu', assetSlug: 'nyamu-yutenji', role: 'Dr.', en: 'Amoris / Nyamu Yutenji' },
      { routeSlug: 'wakaba-mutsumi', assetSlug: 'mutsumi-wakaba', role: 'Gt.', en: 'Mortis / Mutsumi Wakaba' },
    ],
  },
  {
    slug: 'yumemita',
    bandKey: 'mewtype',
    className: 'yumemita',
    titleKey: 'yumemita.title',
    routeSlug: 'yumemita',
    members: [
      { routeSlug: 'minetsuki-ritsu', assetSlug: 'ritsu-minetsuki', role: 'Gt.', en: 'Ritsu Minetsuki' },
      { routeSlug: 'sengoku-yuno', assetSlug: 'yuno-sengoku', role: 'DJ&Mp.', en: 'Yuno Sengoku' },
      { routeSlug: 'nakamachi-arale', assetSlug: 'arale-nakamachi', role: 'Vo.', en: 'Arale Nakamachi' },
      { routeSlug: 'fuji-miyako', assetSlug: 'miyako-fuji', role: 'Key.', en: 'Miyako Fuji' },
      { routeSlug: 'miyanaga-nonoka', assetSlug: 'nonoka-miyanaga', role: 'Gt.', en: 'Nonoka Miyanaga' },
    ],
  },
  {
    slug: 'millsage',
    bandKey: 'millsage',
    className: 'millsage',
    titleKey: 'millsage.title',
    routeSlug: 'millsage',
    members: [
      { routeSlug: 'kotohira-nagi', assetSlug: 'nagi-kotohira', role: 'Gt.', en: 'Nagi Kotohira' },
      { routeSlug: 'hamasaki-mahoro', assetSlug: 'mahoro-hamasaki', role: 'Ba.', en: 'Mahoro Hamasaki' },
      { routeSlug: 'shiomi-hotaru', assetSlug: 'hotaru-shiomi', role: 'Key.&Vo.', en: 'Hotaru Shiomi' },
      { routeSlug: 'izumi-houka', assetSlug: 'houka-izumi', role: 'Dr.', en: 'Houka Izumi' },
      { routeSlug: 'izawa-natsume', assetSlug: 'natsume-izawa', role: 'Gt.', en: 'Natsume Izawa' },
    ],
  },
  {
    slug: 'ikka-dumb-rock',
    bandKey: 'ikkadumbrock',
    className: 'ikka-dumb-rock',
    titleKey: 'ikka-dumb-rock.title',
    routeSlug: 'ikka-dumb-rock',
    members: [
      { routeSlug: 'yakura-yomogi', assetSlug: 'yomogi-yakura', role: 'Ba.', en: 'Yomogi Yakura' },
      { routeSlug: 'umezato-chieri', assetSlug: 'chieri-umezato', role: 'Dr.', en: 'Chieri Umezato' },
      { routeSlug: 'suga-raika', assetSlug: 'raika-suga', role: 'Gt.&Vo.', en: 'Raika Suga' },
      { routeSlug: 'shinomiya-shizuku', assetSlug: 'shizuku-shinomiya', role: 'Key.', en: 'Shizuku Shinomiya' },
      { routeSlug: 'mahashi-miku', assetSlug: 'miku-mahashi', role: 'Gt.&Vo.', en: 'Miku Mahashi' },
    ],
  },
]

export const memberDisplayOrder = [2, 0, 4, 1, 3]

export const localVisualFiles = new Set([
  '8e489b1422a0c2fb929243094ef6411fe86c897cbcbbdba7a2daf4ea030e6081.png',
  '9dbf2fca23167386a34427a0236e271fe1d626e474a5035980cbd9b3566572c1.png',
  'c93bda60cba4961b9b527f8f6f0775a90e8d82bee118ecdb4f8fb3a36ad425b6.png',
  'dd36141a641981c0b64010877829bc9a58482c34b46f0730d78b0a363dd59570.png',
  '27e7c90742c12189d4e34f19ba550d1483971482d6fec1cedac758a2afc90751.png',
  '85e8f9e911e88e9b883d05ebae46ca8b91532dfd0c3a300702053d3577df5d48.png',
  'b0a5a5a618e1d52d932dbbd0c0530f033e78c086d444fb8d169668e444fc1532.png',
  'cc09623bfc44bd85b00c5119288cc7c7fbaf6da49bcc9d4f21f8db0718016e23.png',
  '4ea85d7f39be63f7f464702956d72afbd268191409f48f5ce70bb57c45cb2d5e.png',
  '3a42891c9aeedabe3597bf9674f2f4dc8ef3cf6a946e81cfa49d927203ce5275.png',
  'd58f0b66b5309effbbf6a73c5f7507625c9305b78b22fe1a06eb2965109cbdb8.png',
  '1b3922a02fc1be3eb3ff5b5d05210957bbf4b2a5abaf33544835c36cdd257a43.png',
  '005bbd61cdcb93f41d0398d7d143597e35db457fb67d965006528c6637249c0a.png',
  'b19b92b1d2498463ca3b6654f4a5b6fe9b87e4a6e2d882bcb6a997b0a1073214.png',
  '0c9143420718261aab77fb39086f02b3ada8bfee51411b33e5c93722ad7b6a66.png',
  '56aeb9e70db71eeee1ccdf043fdeea53ad6b4b97a46e0ead78ea02667fe9ccc7.png',
  'a384f1ded128788efb29c7dc31f51f879408c7d8b6d057bbcaeb332d4a4709bd.png',
  'f65f573208e7012230ccdc67d119f5cc5a301343dd75e8260d789ec31649bb02.png',
  'c3ae8f2fc5e010ab272bdc88b759c8817cfa541364d27bb46abb834f032d9616.png',
  '76ffdba49f17d4922ce8abee3ff3047f4f5163910fdc0f36a57c9d56b19345b4.png',
  'e0df2fb83cbd1d9b2569411ed0ac0cf5daa0176e92ae69b7eb81692c4ac3a66f.png',
  '7fe7322bcd7ed21237a63be976fe40082d6c8ac50241d7f2b0df78724a233eb2.png',
  '5fe1db0787ae42a15353f44f60dd99c8b8ebbdb016df3047771922a36abfd4e8.png',
  'f1a9c7235bdaa222be7d2c62b5f1daf2d0e34817f6dcb526c5848440dd683146.png',
  '290a8ef09855bf13bb946c9fb2bb6f313d1aebded4cbe925572cec9a5e87b06d.png',
])

export const placeholderVisualFile = 'd20c5905a701b18ac4eeb7184818debf17ca3331d2f5c964e605afa48561ddad.png'
