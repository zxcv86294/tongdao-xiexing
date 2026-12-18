// 第一章 信仰扎根 —— 時代一：門徒與迫害
// 劇本格式說明：
//   {bg:'場景id'}                         切換背景
//   {show:'角色id', at:'left|center|right', face:'表情'}  角色登場／移動
//   {hide:'角色id' | 'all'}                角色退場
//   {say:'角色id', face:'表情', text:'...'} 角色台詞
//   {narr:'...'}                           旁白
//   {effect:'shake|flash'}                 畫面效果
//   {panel:'類型', ...}                    資訊面板（title/rules/cards/map/signal/results/reveal/quote）
//   {choice:'id', prompt:'...', options:[...]}  選擇（options 內 goto 指向 label）
//   {label:'名稱'} / {jump:'名稱'}         分支跳轉
//   {ask:'提示', options:[{text, bond:{角色:+1}, reply:{say,face,text}}]}  對話小選項（只影響羈絆）
//   {choice:'freetime', style:'companion', ...}  陪伴時間：選一位同伴（options 的 key 用角色 id）
//   {bond:{角色:+n}}                       直接增加羈絆
//   {jumpBond:'ep_', tie:'freetime'}       跳到羈絆最高同伴的標籤（ep_jonathan 等），同分時以 tie 的選擇優先
//   {panel:'bondcard', who, id, title, line}  羈絆回憶卡
//   {end:true}                             本時代結束
// 表情：normal / smile / happy / worried / sad / surprised / determined

window.STORY = window.STORY || {};
window.STORY.era01 = [
  { panel: 'title', chapter: '第一章　信仰扎根', era: '門徒與迫害', sub: '西元一世紀・耶路撒冷' },
  { bg: 'jerusalem' },
  { panel: 'rules' },

  { narr: '西元一世紀，耶路撒冷。' },
  { narr: '耶穌升天之後，祂的宗徒們開始在城中宣講福音。一群新的信友，逐漸聚集在一起。' },
  { narr: '而你，是其中一位剛領洗不久的新信友。今年十六歲。' },

  { show: 'lucius', at: 'center', face: 'happy' },
  { say: 'lucius', text: '喂——！你也來了！聽說伯多祿今天又要在聖殿那邊講道，人多到根本擠不進去！' },
  { narr: '盧克烏斯，十七歲。在羅馬商人家庭長大，跟著父親的商隊來到耶路撒冷，在這裡認識了基督。' },
  { say: 'lucius', face: 'smile', text: '我從來沒看過這麼多人，為了同一個好消息聚在一起。' },

  { show: 'lucius', at: 'right', face: 'smile' },
  { show: 'jonathan', at: 'left', face: 'normal' },
  { say: 'jonathan', text: '盧克烏斯，別跑那麼快……你好，又見面了。' },
  { narr: '約拿單，十七歲。從小在會堂裡長大，能背出大半部聖經。' },
  { say: 'jonathan', text: '最早跟隨基督的人，大多和我一樣是猶太人。我們熟悉聖經、會堂生活，還有祖先傳下來的信仰。' },
  { say: 'jonathan', face: 'smile', text: '所以當宗徒說「經上的應許，已經在耶穌身上實現了」——對我來說，那是一句讓心發燙的話。' },
  { say: 'lucius', face: 'determined', text: '而且你知道嗎？羅馬帝國修了好多路，從這裡一路通到羅馬。各地的人又都聽得懂希臘話——' },
  { say: 'lucius', face: 'happy', text: '福音可以走得很遠很遠！' },
  {
    ask: '你的回應',
    options: [
      { text: '「那以後我們一起去羅馬吧！」', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'happy', text: '真的嗎？！說好了喔，不准反悔！我先幫你在商隊裡留個位子！' } },
      { text: '「路再遠，也要先知道自己相信什麼。」', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'smile', text: '……說得好。盧克烏斯，你該多聽聽這種話。' } },
    ],
  },
  { say: 'jonathan', face: 'worried', text: '……但也有人不喜歡我們。宗教領袖們已經開始反對宗徒的宣講了。' },

  { show: 'miriam', at: 'center', face: 'worried' },
  { say: 'miriam', text: '各地的情況不太一樣。有的地方還算平靜，有的地方……已經有人被抓了。' },
  { narr: '米莉安，十六歲。總是第一個發現誰沒吃飯、誰今天沒出現的人。' },
  { say: 'miriam', face: 'smile', text: '不說這個了。今天晚上在我家聚會——你也要來喔。' },
  {
    ask: '你的回應',
    options: [
      { text: '「我可以帶點東西過去嗎？」', bond: { miriam: 1 }, reply: { say: 'miriam', face: 'happy', text: '帶你自己來就好！……不過如果有無花果，我是不會拒絕的。' } },
      { text: '「約拿單也會去嗎？」', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'surprised', text: '我、我當然會去。……我負責讀經。' } },
      { text: '「盧克烏斯，你這次不要再遲到了。」', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'surprised', text: '欸？！上次那是因為駱駝跑掉了！不是我的錯！' } },
    ],
  },

  {
    panel: 'cards', title: '進入這個時代前，你只需要知道', sub: 'BEFORE WE BEGIN',
    items: [
      { t: '門徒開始傳福音', d: '耶穌升天後，門徒從耶路撒冷開始宣講福音，新的基督徒團體逐漸形成。' },
      { t: '教會源自猶太背景', d: '最初的基督徒多為猶太人，熟悉聖經、會堂生活與祖傳信仰。' },
      { t: '生活在羅馬帝國中', d: '羅馬帝國的道路、城市與共同語言，使福音更容易傳向更遠的地方。' },
      { t: '面臨排斥與迫害', d: '基督徒可能面對宗教衝突、社會排斥與羅馬官府的壓力，不同地區情況也不相同。' },
    ],
    foot: '先認識這個時代的背景，才能理解地方教會為何在見證與生存之間作出選擇。',
  },
  { panel: 'map', title: '簡易地理區域圖', sub: 'GEOGRAPHIC OVERVIEW', foot: '福音從耶路撒冷開始，逐漸傳向地中海各城市。' },
  { say: 'lucius', face: 'smile', text: '安提約基雅、厄弗所、格林多……最後到羅馬！總有一天，我要沿著這條路走一遍。' },
  { say: 'miriam', face: 'smile', text: '那你得先準時來吃晚餐。走吧。' },

  { hide: 'all' },
  { bg: 'house' },
  { narr: '當晚，米莉安的家。' },
  { narr: '小小的屋子擠滿了人。有人帶來麵包，有人帶來油燈，也有人什麼都沒帶，只帶著好奇。' },
  { show: 'miriam', at: 'center', face: 'smile' },
  { say: 'miriam', text: '我們在家裡聚會，聽宗徒的教導、一起祈禱，也彼此扶持。' },
  { show: 'jonathan', at: 'left', face: 'normal' },
  { say: 'jonathan', text: '新加入的人藉著洗禮歸入基督，成為團體的一員——就像你一樣。' },
  { say: 'miriam', face: 'happy', text: '然後我們一起擘餅，紀念主的晚餐。這是我們團體生活的核心。' },
  { show: 'lucius', at: 'right', face: 'smile' },
  { say: 'lucius', text: '還有！大家會把多的東西拿出來，分給有需要的人。窮人和寡婦的糧食，都有人負責照顧。' },
  {
    panel: 'cards', title: '早期教會如何生活？', sub: '信友不只宣講福音，也透過聚會、聖事與彼此扶持活出信仰。',
    items: [
      { t: '聚會與祈禱', d: '信友常在家中聚會，聆聽宗徒教導、祈禱，並彼此扶持。' },
      { t: '領受洗禮', d: '人們藉著洗禮歸入基督，成為教會團體的一員。' },
      { t: '感恩祭／擘餅', d: '教會以擘餅紀念主耶穌，感恩祭逐漸成為團體生活的核心。' },
      { t: '照顧窮人', d: '信友分享財物、關懷弱小，讓福音在愛德中被看見。' },
    ],
    foot: '早期教會不只靠宣講成長，也藉著祈禱、聖事與彼此相愛活出福音。',
  },
  { say: 'jonathan', text: '教會不是少數人的團體。宗徒親自跟隨過耶穌，把福音傳到各地；牧者——也就是主教和長老——在地方教會中領導、教導、主持禮儀。' },
  { say: 'miriam', face: 'normal', text: '執事協助教會的服務，特別關懷窮人、病人和有需要的人。' },
  { say: 'lucius', face: 'determined', text: '而像我們這樣的信友，就在家庭、工作和社會裡見證基督！' },
  {
    panel: 'cards', title: '初期教會由誰組成？', sub: '教會不是少數人的團體，而是不同角色共同組成的信仰家庭。',
    items: [
      { t: '宗徒', d: '親自跟隨耶穌、見證祂的復活，並把福音傳給各地。' },
      { t: '牧者（主教／長老）', d: '在地方教會中領導、教導、主持禮儀，並維繫團體的合一。' },
      { t: '執事', d: '協助教會的服務，特別關懷窮人、病患與有需要的人。' },
      { t: '信友（平信徒）', d: '領受洗禮、參與團體生活、祈禱，在家庭、工作與社會中見證基督。' },
    ],
    foot: '宗徒、牧者、執事與信友彼此合作，共同建構並成長最初的教會團體。',
  },
  { say: 'miriam', face: 'smile', text: '每一個人都有自己的位置。包括你。' },
  {
    ask: '你想怎麼回答？',
    options: [
      { text: '「那……我的位置是什麼？」', bond: { miriam: 1 }, reply: { say: 'miriam', face: 'smile', text: '慢慢找就好。至少今晚，你的位置就在我們旁邊。' } },
      { text: '「我想多認識聖經。」', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'smile', text: '那明天開始，我每天教你一段。……不會很難的，我保證。' } },
      { text: '「我想跟盧克烏斯一樣，把福音帶出去！」', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'happy', text: '好眼光！那我正式收你當第一個徒弟！' } },
    ],
  },

  { hide: 'all' },
  { bg: 'street_tense' },
  { narr: '幾天後。' },
  { effect: 'shake' },
  { narr: '市集裡傳來一個消息——' },
  { narr: '執事斯德望因為公開為基督作證，被人拖出城外，用石頭打死了。' },
  { show: 'jonathan', at: 'left', face: 'sad' },
  { say: 'jonathan', text: '斯德望……他是我們當中最有智慧、也最勇敢的人。' },
  { show: 'miriam', at: 'right', face: 'sad' },
  { say: 'miriam', text: '他照顧過那麼多寡婦。現在……他的家人該怎麼辦？' },
  { show: 'lucius', at: 'center', face: 'worried' },
  { narr: '盧克烏斯站在一旁，緊緊抿著嘴，一句話也沒說。' },
  {
    ask: '你走向——',
    options: [
      { text: '握住米莉安的手', bond: { miriam: 1 }, reply: { say: 'miriam', face: 'smile', text: '……謝謝。我沒事，真的。我還要回去準備大家的晚餐呢。' } },
      { text: '拍拍約拿單的肩膀', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'sad', text: '我父親一定會說：「你看，這就是跟隨那個人的下場。」……我不知道該怎麼回答他。' } },
      { text: '站到盧克烏斯身邊', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'worried', text: '……我沒事。只是在想，如果被抓的是我，我會不會跑掉。' } },
    ],
  },
  { narr: '迫害開始了。許多信友被迫離開耶路撒冷，分散到猶太、撒瑪黎雅，以及更遠的地方。' },
  { narr: '晚上還要聚會，討論接下來該怎麼辦。在那之前，還有一點時間。' },

  {
    choice: 'freetime', style: 'companion', title: '陪伴時間',
    prompt: '在晚上的聚會之前，你想去陪誰？',
    options: [
      { key: 'jonathan', label: '約拿單', desc: '他說要一個人上屋頂讀經。', bond: null, goto: 'ft_jonathan' },
      { key: 'miriam', label: '米莉安', desc: '她一回家就鑽進廚房，忙個不停。', bond: null, goto: 'ft_miriam' },
      { key: 'lucius', label: '盧克烏斯', desc: '有人看見他一個人往城門口走去。', bond: null, goto: 'ft_lucius' },
    ],
  },

  // ---- 陪伴時間：約拿單 ----
  { label: 'ft_jonathan' },
  { hide: 'all' },
  { bg: 'jerusalem_dusk' },
  { narr: '黃昏。約拿單家的屋頂上。' },
  { show: 'jonathan', at: 'center', face: 'surprised' },
  { say: 'jonathan', text: '你怎麼上來了？……我常常一個人在這裡讀經。' },
  { narr: '他手上的經卷是依撒意亞先知書，邊緣已經磨得發白。' },
  { say: 'jonathan', face: 'sad', text: '這是父親送我的。他是會堂裡的長老，從小陪我一個字一個字地念。' },
  { say: 'jonathan', face: 'worried', text: '今天他對我說：「斯德望的事你看見了吧？回來吧，別再跟那些人在一起。」' },
  {
    ask: '你想對他說——',
    options: [
      { text: '「你還沒回答他，對吧？」', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'sad', text: '……對。我怕一開口，就會失去他。' } },
      { text: '「你父親，其實是在擔心你。」', bond: { jonathan: 1 }, reply: { say: 'jonathan', face: 'surprised', text: '擔心……我？我一直以為，他只是在生氣。' } },
    ],
  },
  { say: 'jonathan', face: 'normal', text: '我沒有離開祖先的信仰。我讀的還是同一部聖經，祈禱的還是同一位天主。' },
  { say: 'jonathan', face: 'smile', text: '只是我相信，經上應許的那一位，已經來了。' },
  { say: 'jonathan', face: 'determined', text: '總有一天，我要讓父親看見——我不是背叛，而是找到了。' },
  { say: 'jonathan', face: 'smile', text: '……謝謝你上來陪我。這些話，我還沒跟任何人說過。' },
  { bond: { jonathan: 2 } },
  { narr: '你和約拿單的羈絆加深了。' },
  { jump: 'ft_end' },

  // ---- 陪伴時間：米莉安 ----
  { label: 'ft_miriam' },
  { hide: 'all' },
  { bg: 'house' },
  { narr: '午後。米莉安家的廚房。' },
  { narr: '她正用力揉著麵糰，好像要把整團麵揉進桌子裡。' },
  { show: 'miriam', at: 'center', face: 'smile' },
  { say: 'miriam', text: '啊，你來啦！剛好，幫我把那邊的水拿過來——晚上人一定很多，麵包肯定不夠……' },
  { say: 'miriam', face: 'normal', text: '還有斯德望家的孩子們，明天要送吃的過去。還有隔壁的老奶奶、街角的那家人……' },
  {
    ask: '你想對她說——',
    options: [
      { text: '「米莉安，停一下。」', bond: { miriam: 1 }, reply: { say: 'miriam', face: 'surprised', text: '……咦？' } },
      { text: '「你今天，有好好吃東西嗎？」', bond: { miriam: 1 }, reply: { say: 'miriam', face: 'surprised', text: '我……好像忘了。' } },
    ],
  },
  { narr: '她的手停了下來。桌上的麵粉，被一滴、兩滴水珠打濕——是眼淚。' },
  { say: 'miriam', face: 'sad', text: '我爸爸過世以後，每個星期都是斯德望帶糧食來給我和媽媽。' },
  { say: 'miriam', face: 'sad', text: '他總是說：「米莉安，你笑起來，你媽媽也會跟著笑。」所以我一直笑……一直忙。' },
  { say: 'miriam', face: 'worried', text: '只要一直照顧別人，我就不用想，自己其實有多害怕。' },
  { narr: '你沒有多說什麼，只是站到她旁邊，陪她把剩下的麵糰揉完。' },
  { say: 'miriam', face: 'smile', text: '……謝謝你。原來被人陪著，是這種感覺。' },
  { say: 'miriam', face: 'happy', text: '好！哭完了！晚上的麵包，你要負責吃掉一整個喔！' },
  { bond: { miriam: 2 } },
  { narr: '你和米莉安的羈絆加深了。' },
  { jump: 'ft_end' },

  // ---- 陪伴時間：盧克烏斯 ----
  { label: 'ft_lucius' },
  { hide: 'all' },
  { bg: 'street' },
  { narr: '傍晚。城門口的商隊市集。' },
  { narr: '盧克烏斯坐在一堆貨箱上，望著往北延伸的大路。' },
  { show: 'lucius', at: 'center', face: 'surprised' },
  { say: 'lucius', text: '嘿！你怎麼找到我的？' },
  { say: 'lucius', face: 'normal', text: '……我父親的商隊，下個月要回羅馬了。' },
  { say: 'lucius', face: 'worried', text: '他說：「玩夠了吧？那是猶太人的教派，跟我們羅馬人沒有關係。」' },
  {
    ask: '你想問他——',
    options: [
      { text: '「那你想回去嗎？」', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'sad', text: '我不知道。在羅馬，我是商人的兒子；在這裡，我是外邦人。好像哪裡都不完全屬於我。' } },
      { text: '「你不是一直說，要去羅馬傳福音？」', bond: { lucius: 1 }, reply: { say: 'lucius', face: 'sad', text: '對啊，說得很大聲吧？其實……那是因為我很怕。' } },
    ],
  },
  { say: 'lucius', face: 'worried', text: '斯德望那麼勇敢。我每次都喊得最大聲，可是如果真的有人拿石頭對著我……我不知道自己會不會逃。' },
  { say: 'lucius', face: 'normal', text: '但在這裡，從來沒有人問過我是哪裡人。米莉安給我麵包，約拿單教我讀經……' },
  { say: 'lucius', face: 'determined', text: '如果我回羅馬，也許那裡也有人，像以前的我一樣，覺得自己哪裡都不屬於。' },
  { say: 'lucius', face: 'smile', text: '……哈，我竟然跟你說了這麼多。不准告訴他們喔！' },
  { bond: { lucius: 2 } },
  { narr: '你和盧克烏斯的羈絆加深了。' },
  { jump: 'ft_end' },

  { label: 'ft_end' },
  { hide: 'all' },
  { bg: 'house_dim' },
  { narr: '那天晚上，屋子裡只點了一盞燈。' },
  {
    panel: 'signal', title: '時代的訊號？',
    body: [
      '耶穌升天後，門徒開始向耶路撒冷、猶太、撒瑪黎雅以及更遠的地方宣講福音。',
      '新的基督徒團體逐漸形成，但他們也面對宗教衝突、社會排斥與羅馬帝國不同時期的迫害。',
    ],
    ask: '當公開信仰可能帶來危險時，我們要如何忠於基督，又讓福音繼續傳下去？',
  },
  { show: 'lucius', at: 'right', face: 'determined' },
  { say: 'lucius', text: '我們不能就這樣躲起來！斯德望到最後都沒有退縮，我們也應該站出去，讓所有人都知道！' },
  { show: 'miriam', at: 'center', face: 'worried' },
  { say: 'miriam', text: '可是好多家庭現在失去了依靠……我想先好好照顧他們。' },
  { show: 'jonathan', at: 'left', face: 'normal' },
  { say: 'jonathan', text: '我們要繼續祈禱、繼續聚會、繼續作證。不是去挑釁——而是在危險中仍然忠信。' },
  { narr: '角落裡，一位年長的信友低聲說：「也許……我們先別聚會了吧。至少等風頭過去。」' },
  { narr: '所有人的目光，都落在你身上。' },
  { say: 'miriam', face: 'normal', text: '……你覺得，我們接下來該怎麼做？' },

  {
    choice: 'era01', eraName: '門徒與迫害',
    prompt: '當公開信仰可能帶來危險時，我們要如何忠於基督，又讓福音繼續傳下去？',
    options: [
      { key: 'A', label: '暫時隱藏信仰', desc: '為了避免迫害，減少公開聚會與宣講，先保存團體安全。', effects: { faith: -1, communion: +1 }, goto: 'A' },
      { key: 'B', label: '堅守信仰並繼續見證', desc: '即使面對危險，仍維持祈禱、團體生活與福音見證，但避免主動挑釁。', effects: { faith: +1, communion: +1, mission: +1 }, goto: 'B' },
      { key: 'C', label: '集中保護教會團體', desc: '優先照顧信友、殉道者家庭與受迫害者，暫時降低對外福傳。', effects: { communion: +1, mission: -1 }, goto: 'C' },
      { key: 'D', label: '公開對抗迫害', desc: '更積極公開表明信仰，以強烈方式回應迫害與帝國壓力。', effects: { faith: -1, mission: +1 }, goto: 'D' },
    ],
  },

  { label: 'A' },
  { hide: 'all' },
  { bg: 'catacomb' },
  { narr: '你們決定暫時停止公開聚會。幾個家庭改在隱密的地方，悄悄地一起祈禱。' },
  { show: 'miriam', at: 'center', face: 'smile' },
  { say: 'miriam', text: '至少……大家都平安。孩子們今晚可以安心睡覺了。' },
  { show: 'jonathan', at: 'left', face: 'worried' },
  { say: 'jonathan', text: '可是如果我們一直不說出來，下一代要怎麼知道我們相信的是什麼？' },
  { show: 'lucius', at: 'right', face: 'sad' },
  { say: 'lucius', text: '……' },
  { narr: '團體保住了，但信仰的聲音變得越來越微弱。' },
  { jump: 'after' },

  { label: 'B' },
  { hide: 'all' },
  { bg: 'house' },
  { narr: '你們仍然每週聚會、擘餅、祈禱。被人問起時，也不隱瞞自己是基督的門徒——但不去街上挑釁。' },
  { show: 'jonathan', at: 'left', face: 'smile' },
  { say: 'jonathan', text: '斯德望不是因為喜歡衝突才作證的，他是因為愛。我們也一樣。' },
  { show: 'miriam', at: 'center', face: 'happy' },
  { say: 'miriam', text: '那我來排班，讓每個失去家人的家庭，每天都有人陪。' },
  { show: 'lucius', at: 'right', face: 'determined' },
  { say: 'lucius', text: '那些被迫離開的人，也會把福音帶到他們去的每一個地方。這也是一種傳揚吧！' },
  { narr: '恐懼沒有消失，但團體在恐懼中變得更緊密。' },
  { jump: 'after' },

  { label: 'C' },
  { hide: 'all' },
  { bg: 'house' },
  { narr: '你們把所有力氣都放在照顧受苦的家庭上：送糧食、陪伴、收留無家可歸的人。' },
  { show: 'miriam', at: 'center', face: 'happy' },
  { say: 'miriam', text: '謝謝你。斯德望的家人說，他們沒有被遺忘。' },
  { show: 'lucius', at: 'right', face: 'worried' },
  { say: 'lucius', text: '可是……城外還有好多人從來沒聽過福音。我們就不出去了嗎？' },
  { show: 'jonathan', at: 'left', face: 'normal' },
  { say: 'jonathan', text: '先照顧好家人，沒有錯。只是門不能一直關著。' },
  { narr: '團體彼此相愛，但對外的那扇門，暫時關上了。' },
  { jump: 'after' },

  { label: 'D' },
  { hide: 'all' },
  { bg: 'street_tense' },
  { narr: '你們走上街頭，在廣場上大聲宣告基督，甚至當面斥責那些迫害者。' },
  { show: 'lucius', at: 'right', face: 'happy' },
  { say: 'lucius', text: '這才對！讓全城都知道我們是誰！' },
  { show: 'jonathan', at: 'left', face: 'worried' },
  { say: 'jonathan', text: '盧克烏斯，等等……我們是在作證，還是在吵架？' },
  { show: 'miriam', at: 'center', face: 'sad' },
  { say: 'miriam', text: '今天又有兩個人被抓走了……' },
  { narr: '更多人聽見了福音，但憤怒漸漸取代了祈禱，信仰的根基開始動搖。' },
  { jump: 'after' },

  { label: 'after' },
  { hide: 'all' },
  { bg: 'house' },
  { panel: 'results', choice: 'era01', eraName: '門徒與迫害', title: '我們的選擇會造成什麼結果！' },
  { narr: '你的選擇，影響了這個小小的團體。那麼，真實的歷史是怎麼走的呢？' },
  {
    panel: 'reveal', title: '歷史揭曉', eraName: '門徒與迫害',
    items: [
      { id: 'e01-1', tag: '西元約30–64年', t: '初期傳教與猶太迫害', d: '門徒在耶路撒冷開始宣講，很快面對宗教領袖的反對。' },
      { id: 'e01-2', tag: '西元64–313年', t: '羅馬帝國多次迫害', d: '基督徒被視為不忠於帝國，遭受不同時期的迫害。' },
      { id: 'e01-3', tag: '地下教會', t: '信仰在黑暗中堅持', d: '即使在危險中，教會仍維持祈禱、團體生活與福音傳播。' },
      { id: 'e01-4', tag: '信仰的擴展', t: '殉道見證激勵教會', d: '許多殉道者以生命見證基督，反而使福音更加廣傳。' },
    ],
    person: { id: 'p-stephen', art: 'stephen', name: '聖斯德望', note: '初期殉道者。原是照顧窮人與寡婦的執事，因公開為基督作證而殉道。' },
    foot: '即使在迫害與黑暗中，教會依然靠著門徒的忠信與殉道者的見證持續成長。',
  },
  { show: 'jonathan', at: 'center', face: 'smile' },
  { say: 'jonathan', text: '斯德望的見證沒有白費。被迫離開的人走到哪裡，福音就傳到哪裡。' },
  { panel: 'quote', id: 'q-e01', era: '門徒與迫害', text: '真正撐住教會的，\n不是權勢，而是有人願意忠於基督到底。' },

  // ---- 羈絆尾聲：和羈絆最深的同伴 ----
  { hide: 'all' },
  { jumpBond: 'ep_', tie: 'freetime' },

  { label: 'ep_jonathan' },
  { bg: 'jerusalem' },
  { narr: '幾天後的清晨。' },
  { show: 'jonathan', at: 'center', face: 'normal' },
  { say: 'jonathan', text: '我昨晚，跟父親說了。說我為什麼相信耶穌就是默西亞。' },
  { say: 'jonathan', face: 'sad', text: '他沒有點頭……可是他聽完了。這是第一次，他讓我把話說完。' },
  { say: 'jonathan', face: 'smile', text: '你知道嗎？是因為有你陪著，我才有勇氣開口。' },
  { say: 'jonathan', face: 'happy', text: '以後不管走到哪個時代，我都想跟你一起讀這部經。' },
  { panel: 'bondcard', eraName: '門徒與迫害', who: 'jonathan', id: 'bond-e01-jonathan', title: '屋頂上的經卷', line: '我不是背叛，而是找到了。' },
  { jump: 'ep_end' },

  { label: 'ep_miriam' },
  { bg: 'house' },
  { narr: '幾天後。米莉安家。' },
  { show: 'miriam', at: 'center', face: 'happy' },
  { say: 'miriam', text: '你看你看！今天的麵包烤得特別好！' },
  { say: 'miriam', face: 'smile', text: '斯德望家的孩子們今天笑了。我也是——是真的笑，不是硬撐的那種。' },
  { say: 'miriam', face: 'normal', text: '那個……以後換我累了的時候……' },
  { say: 'miriam', face: 'smile', text: '我可以也來找你嗎？' },
  { panel: 'bondcard', eraName: '門徒與迫害', who: 'miriam', id: 'bond-e01-miriam', title: '麵粉與眼淚', line: '原來被人陪著，是這種感覺。' },
  { jump: 'ep_end' },

  { label: 'ep_lucius' },
  { bg: 'street' },
  { narr: '幾天後。城門口。' },
  { show: 'lucius', at: 'center', face: 'determined' },
  { say: 'lucius', text: '我決定了。等時候到了，我要回羅馬。' },
  { say: 'lucius', face: 'smile', text: '不是逃回去——是帶著福音回去。' },
  { say: 'lucius', face: 'happy', text: '等我在羅馬找到一群新朋友，第一封信就寫給你！說好了喔！' },
  { panel: 'bondcard', eraName: '門徒與迫害', who: 'lucius', id: 'bond-e01-lucius', title: '往羅馬的路', line: '從來沒有人問過我是哪裡人。' },
  { jump: 'ep_end' },

  { label: 'ep_end' },
  { panel: 'eraend', era: '門徒與迫害', next: '教父與大公會議' },
];
