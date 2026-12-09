/* Atomic Habits — Systems Over Goals. Lesson content.

   Built for adult business-English learners on Lewis's own slide deck
   "Systems Over Goals: The Behavioral Architecture of Sustained Performance"
   (15 slides, made with NotebookLM, sent 2026-12-09), which reads James
   Clear's Atomic Habits for people who lead teams. The slides are his, so
   their wording is kept close; the passages around them are written for this
   lesson and are not extracts from the book. One slip on the slides was
   corrected: "Abbottzford" is Abbotsford.

   Every visible string is an `en` / `zh` pair. Which one shows depends on the
   mode (see render.js): 自學 shows both, 教學 hides the Chinese behind 中.

   Same block types as /happy-sexy-millionaire/ (lead, passage, quiz, quote,
   summary, note, phrases, match, gap, poll, discuss, task), plus five for the
   slides:
     compound  the 1.01^n / 0.99^n chart with a day slider
     loop      the four-step habit loop, drawn as a ring
     laws      the four-laws table with a build / break switch
     points    a slide's bold-label bullets, each with its Chinese
     case      a "case in point" box: story + takeaway
     scale     points on two axes (the hats / haircuts / tattoos chart)

   One id is reserved: never call a step `teach`, because /atomic-habits/#teach
   turns a device into the teacher's.
*/

const LESSON = {
  title: 'Systems Over Goals',
  titleZh: '系統勝過目標',
  kicker: 'Atomic Habits · 商業英語精讀',

  source: {
    en: 'Built on the slide deck “Systems Over Goals: The Behavioral Architecture of Sustained Performance”, a reading of James Clear’s Atomic Habits (2018) for leaders. The reading passages are written for this lesson, not taken from the book.',
    zh: '本課以投影片「系統勝過目標：持續績效的行為架構」為骨架，那是一份寫給主管讀的 James Clear《原子習慣》（2018）導讀。課文短文為本課自行撰寫，並非書中原文。',
  },

  intro: {
    en: 'Most of us set goals and hope our habits will follow. This lesson turns that around: if the daily system is right, the results take care of themselves. You will read, talk and practise the language people use when they talk about performance, routines and change at work.',
    zh: '多數人先訂目標，再希望習慣跟上。這堂課把順序倒過來：每天的系統對了，結果自然會來。你會閱讀、討論，並練習職場上談績效、例行公事與改變時常用的英文。',
    goalsEn: 'By the end of this lesson you will be able to:',
    goalsZh: '完成這堂課後，你將能夠：',
    goals: [
      { en: 'explain the difference between a goal and a system', zh: '說明目標和系統的差別' },
      { en: 'describe how a habit works, step by step, in plain English', zh: '用簡單的英文一步步描述習慣如何運作' },
      { en: 'suggest ways to make a good habit easier and a bad one harder', zh: '提出讓好習慣更容易、壞習慣更困難的做法' },
      { en: 'talk about decisions, setbacks and consistency at work', zh: '談論工作上的決策、挫折與持之以恆' },
      { en: 'present one habit you will build, using the four laws', zh: '運用四大法則，報告一個你要建立的習慣' },
    ],
  },

  steps: [
    // ================================================================ 1
    {
      id: 'systems',
      n: 1,
      en: 'Systems Over Goals',
      zh: '系統勝過目標',
      blocks: [
        {
          t: 'lead',
          en: 'Start with a question: if winners and losers want the same thing, what makes the difference?',
          zh: '先想一個問題：如果贏家和輸家想要的東西一樣，差別到底在哪裡？',
        },
        {
          t: 'passage',
          en: 'The flaw in goal-centric strategy',
          zh: '以目標為中心的盲點',
          hintEn: 'Tap any blue word to see what it means, then tap it again to close it.',
          hintZh: '點藍色的字看意思，再點一次收起來。',
          paras: [
            {
              en: 'Every Olympic athlete wants a gold medal, and every candidate wants the job. So a goal cannot be the thing that separates the winners from the losers. They all have one. What is different is the {{system}}: the small, repeated actions that produce the result.',
              zh: '每個奧運選手都想拿金牌，每個應徵者都想得到那份工作。所以目標不可能是區分贏家和輸家的東西，因為大家都有。不同的是系統：那些產生結果的、小而重複的行動。',
            },
            {
              en: 'Goals have two more problems. They {{postpone}} satisfaction: “I’ll be happy when we hit the target”, and then the target moves to the next quarter. And reaching a goal is only a {{temporary}} change. If the system behind it stays the same, the result {{slips back}}.',
              zh: '目標還有兩個問題。它把滿足感往後延：「達標了我就會開心」，然後目標又移到下一季。而且達成目標只是暫時的改變；背後的系統不變，結果就會退回原樣。',
            },
            {
              en: 'Small daily changes also {{compound}}. Get one percent better every day for a year and you end up about thirty-seven times better. Get one percent worse and you {{decline}} almost to zero. On any single day the difference is too small to notice. Over a year, it is everything.',
              zh: '每天的小改變還會複利。一年裡每天進步百分之一，最後大約好了三十七倍；每天退步百分之一，幾乎降到零。任何一天，差別都小到看不出來；一年下來，差別就是全部。',
            },
          ],
          glossary: [
            { term: 'system', zh: '系統', def: 'the process you follow every day, as opposed to the result you want. <i>We don’t need a new target; we need a better system.</i>' },
            { term: 'postpone', zh: '延後', def: 'to move something to a later time. Here: you keep moving your happiness to “after the goal”.' },
            { term: 'temporary', zh: '暫時的', def: 'lasting only for a short time. The opposite is <i>permanent</i> or <i>sustainable</i>.' },
            { term: 'slips back', zh: '退回、滑回去', def: 'returns to a worse level. <i>Sales slipped back after the campaign ended.</i>' },
            { term: 'compound', zh: '複利、累積放大', def: 'to grow on top of earlier growth, like interest on a bank account. <i>Small wins compound over time.</i>' },
            { term: 'decline', zh: '下降、衰退', def: 'to become smaller or worse. A formal word, common in reports.' },
          ],
        },
        { t: 'compound' },
        {
          t: 'quote',
          en: 'We don’t rise to the level of our goals. We fall to the level of our systems.',
          zh: '我們不會提升到目標的高度，只會落到系統的水準。',
          by: 'James Clear, Atomic Habits',
        },
        {
          t: 'case',
          en: 'Case in point: the St. Olaf turnaround',
          zh: '實例：St. Olaf 的大翻身',
          storyEn: 'The St. Olaf men’s soccer team went from a 5–13 record to NCAA national champions in five years. They did not change their goal. Instead, they built systems for everything, from how they prepared for practice to how they tied their cleats.',
          storyZh: 'St. Olaf 學院男子足球隊在五年內從 5 勝 13 敗變成 NCAA 全國冠軍。他們沒有改變目標，而是替每件事都建立系統，從練球前怎麼準備，到怎麼綁球鞋鞋帶。',
          takeEn: 'Goals are for winning once. Systems are for winning repeatedly.',
          takeZh: '目標讓你贏一次，系統讓你一直贏。',
        },
        {
          t: 'quiz',
          en: 'Check your understanding',
          zh: '理解確認',
          hintEn: 'Choose the best answer. A wrong choice stays on screen, so you can talk about why it is tempting.',
          hintZh: '選出最好的答案。選錯的選項會留在畫面上，可以討論它為什麼容易讓人選錯。',
          items: [
            {
              en: 'Why can’t a goal explain why some people win?',
              zh: '為什麼目標無法解釋有些人為什麼會贏？',
              options: ['Their goals are too small', 'Winners and losers have the same goals', 'Goals change every quarter'],
              answer: 1,
              why: { en: 'If everyone has the same goal, the goal cannot be the difference.', zh: '每個人的目標都一樣，目標就不可能是差別所在。' },
            },
            {
              en: 'What did the St. Olaf team change?',
              zh: 'St. Olaf 球隊改變了什麼？',
              options: ['Their goal', 'Their coach', 'Their systems'],
              answer: 2,
              why: { en: 'The goal stayed the same. The daily systems, down to tying their cleats, changed.', zh: '目標沒變，變的是每天的系統，細到綁鞋帶。' },
            },
          ],
        },
      ],
    },

    // ================================================================ 2
    {
      id: 'loop',
      n: 2,
      en: 'The Architecture of Execution',
      zh: '執行的架構：習慣迴圈',
      blocks: [
        {
          t: 'summary',
          en: 'Habits are simply the process of learning how your brain and body solve problems over time. Every habit runs through the same four steps.',
          zh: '習慣，就是大腦和身體隨著時間學會怎麼解決問題的過程。每個習慣都經過同樣的四個步驟。',
        },
        { t: 'loop' },
        {
          t: 'match',
          en: 'Match each step to a work example',
          zh: '把每個步驟配到一個職場例子',
          hintEn: 'Tap a step on the left, then the example on the right. The example is the same habit: checking email.',
          hintZh: '先點左邊的步驟，再點右邊的例子。四個例子都是同一個習慣：查看電子郵件。',
          pairs: [
            { a: 'Cue', b: 'A notification pops up on your screen.' },
            { a: 'Craving', b: 'You want to know if it’s the client.' },
            { a: 'Response', b: 'You stop the report and open your inbox.' },
            { a: 'Reward', b: 'You feel in control: nothing urgent.' },
          ],
        },
        {
          t: 'note',
          en: 'Why the loop matters',
          zh: '為什麼要懂這個迴圈',
          bodyEn: 'Each step is a place to <b>intervene</b>. Remove the cue and the habit never starts. Remove the reward and it stops repeating. The four laws in the next step are one tool for each step.',
          bodyZh: '每一步都是可以<b>介入</b>的地方。拿掉提示，習慣不會開始；拿掉獎賞，它就不會一再重複。下一步的四大法則，就是對應每一步各一個工具。',
        },
      ],
    },

    // ================================================================ 3
    {
      id: 'laws',
      n: 3,
      en: 'The Four Laws of Behavior Change',
      zh: '行為改變的四大法則',
      blocks: [
        {
          t: 'lead',
          en: 'Read across each row. To break a bad habit, you simply turn the law upside down.',
          zh: '橫著讀每一列。想戒掉壞習慣，就把那條法則反過來。',
        },
        { t: 'laws' },
        {
          t: 'quote',
          en: 'Behavior that is immediately rewarded is repeated. Behavior that is immediately punished is avoided.',
          zh: '立刻得到獎賞的行為會被重複；立刻受到懲罰的行為會被避開。',
          by: 'The cardinal rule of behavior change',
        },
        {
          t: 'gap',
          en: 'Which law is it?',
          zh: '這是哪一條法則？',
          items: [
            {
              text: 'She keeps her running shoes by the door. That makes the cue ___.',
              textZh: '她把跑鞋放在門邊。這讓提示＿＿。',
              options: ['obvious', 'satisfying', 'difficult'],
              answer: 0,
              why: { en: 'Seeing the shoes is the cue. Law 1: make it obvious.', zh: '看到鞋子就是提示。法則一：讓它顯而易見。' },
            },
            {
              text: 'He deleted the game app from his phone to make it ___ to play at work.',
              textZh: '他把遊戲 App 從手機刪掉，讓上班時玩遊戲變得＿＿。',
              options: ['attractive', 'difficult', 'obvious'],
              answer: 1,
              why: { en: 'More steps, less playing. Law 3 inverted: make it difficult.', zh: '步驟變多，就玩得少。法則三反過來：讓它變困難。' },
            },
            {
              text: 'The team rings a bell after every closed deal, so the work feels ___ right away.',
              textZh: '每談成一筆生意，團隊就搖一次鈴，讓這份工作立刻感覺＿＿。',
              options: ['invisible', 'easy', 'satisfying'],
              answer: 2,
              why: { en: 'An immediate reward. Law 4: make it satisfying.', zh: '立即的獎賞。法則四：讓它令人滿足。' },
            },
          ],
        },
      ],
    },

    // ================================================================ 4
    {
      id: 'design',
      n: 4,
      en: 'Designing for Easy Wins',
      zh: '把好行為設計成最省力的路',
      blocks: [
        {
          t: 'points',
          en: 'Lowering the activation energy',
          zh: '降低啟動能量',
          subEn: 'Master the art of showing up before optimizing the output.',
          subZh: '先學會「出現」，再追求產出的品質。',
          items: [
            { k: 'The 2-Minute Rule', kz: '兩分鐘法則', en: 'Scale any ambition down to a two-minute action. “Read 30 books” becomes “Read one page”.', zh: '把任何大志向縮成兩分鐘就能做完的動作。「讀 30 本書」變成「讀一頁」。' },
            { k: 'Standardize before you optimize', kz: '先標準化，再優化', en: 'A habit must be firmly established as a baseline before it can be improved.', zh: '習慣必須先穩穩地成為基本盤，才有辦法改進。' },
            { k: 'Executive toolkit', kz: '主管工具箱', en: 'Reduce the scope, but stick to the schedule. When time is short, do the five-minute version. Never throw up a zero.', zh: '縮小規模，但守住時間表。時間不夠，就做五分鐘的版本。絕不交白卷。' },
          ],
        },
        {
          t: 'points',
          en: 'Environment over willpower',
          zh: '環境勝過意志力',
          subEn: 'Ask: “What is this space designed to encourage?”',
          subZh: '問自己：「這個空間被設計成鼓勵什麼？」',
          items: [
            { k: 'The gravity of space', kz: '空間的引力', en: 'Environments act as a form of gravity, pulling behavior toward the path of least resistance.', zh: '環境就像一種引力，把行為拉向阻力最小的那條路。' },
            { k: 'Prime the environment', kz: '預先布置環境', en: 'Arrange the physical workspace so the desired action is the most obvious and frictionless choice.', zh: '安排實體工作空間，讓你想要的行動成為最明顯、最沒有阻力的選擇。' },
            { k: 'Strategic friction', kz: '策略性的阻力', en: 'Increase the steps required for distractions, for example by keeping the phone in a different room until 11:00 a.m.', zh: '增加分心所需的步驟，例如上午 11 點前把手機放在另一個房間。' },
          ],
        },
        {
          t: 'points',
          en: 'The gravity of social norms',
          zh: '社會規範的引力',
          items: [
            { k: 'Core insight', kz: '核心洞見', en: 'The desire to belong routinely overpowers the desire to improve. If your habits go against the grain of the group, they need unsustainable energy to maintain.', zh: '想要歸屬的渴望，常常壓過想要進步的渴望。如果你的習慣和群體逆向而行，就得花撐不久的力氣去維持。' },
            { k: 'Strategic move', kz: '策略做法', en: 'Join groups, or build teams, where your desired behavior is the normal behavior. When the standard is shared, the group rises together.', zh: '加入（或組成）一個「你想要的行為就是常態」的群體。標準是大家共有的，整個群體就會一起提升。' },
          ],
        },
        {
          t: 'poll',
          en: 'Your workplace',
          zh: '你的工作環境',
          hintEn: 'There are no right answers. Pick one for each line, then explain why.',
          hintZh: '沒有標準答案。每句選一個，然後說明原因。',
          items: [
            { en: 'My desk is designed for focused work.', zh: '我的辦公桌是為專注工作而設計的。' },
            { en: 'In my team, the good habits are the normal ones.', zh: '在我的團隊裡，好習慣就是常態。' },
            { en: 'I could do a two-minute version of my hardest task today.', zh: '我今天可以做一個兩分鐘版本的最難任務。' },
          ],
        },
      ],
    },

    // ================================================================ 5
    {
      id: 'identity',
      n: 5,
      en: 'Identity and Progress',
      zh: '身分認同與看得見的進度',
      blocks: [
        {
          t: 'points',
          en: 'Identity-based execution',
          zh: '以身分為基礎的執行',
          subEn: 'True behavior change is identity change.',
          subZh: '真正的行為改變，是身分的改變。',
          items: [
            { k: 'Evidence of identity', kz: '身分的證據', en: 'Every action you take is a vote for the type of leader, or organization, you wish to become.', zh: '你做的每個行動，都是替你想成為的那種主管（或組織）投下一票。' },
            { k: 'Language matters', kz: '用語很重要', en: 'Shift from “I am trying to quit” to “I am not a smoker”, and from “Are you voting?” to “I am a voter”.', zh: '從「我正在試著戒菸」改成「我不抽菸」；從「你會去投票嗎？」改成「我是會投票的人」。' },
            { k: 'The two-way street', kz: '雙向道', en: 'Beliefs drive actions, but actions also build beliefs. Let behavior lead the way and collect the evidence for the identity you want.', zh: '信念驅動行動，但行動也會塑造信念。讓行為帶路，替你想要的身分累積證據。' },
          ],
        },
        {
          t: 'case',
          en: 'Case in point: the Abbotsford stockbroker',
          zh: '實例：Abbotsford 的股票經紀人',
          storyEn: 'A young broker ignored complex market analysis and focused on one leading indicator: sales calls. Every morning he put 100 paperclips in one jar, and after each call he moved one clip to another jar. It made him the top performer in his firm.',
          storyZh: '一位年輕的經紀人不去管複雜的市場分析，只專注一個領先指標：業務電話。每天早上他在一個罐子裡放 100 根迴紋針，每打完一通電話，就移一根到另一個罐子。他因此成為公司業績最好的人。',
          takeEn: 'When results are delayed, create an immediate visual marker. It closes the loop, turns the process into a game, and shows the one metric that moves the needle.',
          takeZh: '結果來得慢的時候，就做一個立刻看得見的標記。它讓迴圈完整、把過程變成遊戲，也讓真正有影響的那一個指標被看見。',
        },
        {
          t: 'phrases',
          en: 'Language from this step',
          zh: '這一步的語言',
          items: [
            { en: 'a vote for', zh: '替……投一票；支持……的證據', eg: 'Every early meeting is a vote for the reliable manager I want to be.', egZh: '每一次早到的會議，都是替我想成為的可靠主管投下一票。' },
            { en: 'a leading indicator', zh: '領先指標', eg: 'The number of calls is a leading indicator; revenue is a lagging one.', egZh: '通話數是領先指標；營收是落後指標。' },
            { en: 'move the needle', zh: '產生明顯影響', eg: 'Which of these tasks will actually move the needle this quarter?', egZh: '這些任務裡，哪一個這一季真的會帶來明顯改變？' },
            { en: 'close the loop', zh: '讓事情有回饋、有結尾', eg: 'Let’s close the loop with the client before Friday.', egZh: '我們在週五前跟客戶把這件事做個收尾回覆。' },
          ],
        },
      ],
    },

    // ================================================================ 6
    {
      id: 'resilience',
      n: 6,
      en: 'Decisions and Resilience',
      zh: '決策與韌性',
      blocks: [
        {
          t: 'scale',
          en: 'The speed of decision-making',
          zh: '決策的速度',
          subEn: 'The highest cost is often the time wasted debating.',
          subZh: '最大的成本，往往是花在爭論上的時間。',
          items: [
            { k: 'Hats', kz: '帽子', x: 0.85, y: 0.18, en: 'Highly reversible. Try it on; if it fails, take it off. Go for speed and information.', zh: '高度可逆。先戴戴看，不行就拿掉。追求速度和資訊。' },
            { k: 'Haircuts', kz: '髮型', x: 0.5, y: 0.5, en: 'Moderately reversible. You live with it for a while, but it grows back. Move quickly; the fear of a bad haircut is outsized.', zh: '中度可逆。要忍受一陣子，但會長回來。動作要快；對剪壞的恐懼被放大了。' },
            { k: 'Tattoos', kz: '刺青', x: 0.15, y: 0.85, en: 'Irreversible. Permanent choices. Slow down and think carefully.', zh: '不可逆。永久的選擇。放慢、仔細想。' },
          ],
          footEn: 'Most business decisions are hats and haircuts, yet we stall by treating them like tattoos.',
          footZh: '大多數商業決策是帽子和髮型，我們卻把它們當刺青來對待，結果卡住不動。',
        },
        {
          t: 'points',
          en: 'Consistency over intensity',
          zh: '持續勝過強度',
          subEn: 'Redefining mental toughness as adaptability.',
          subZh: '把「心理素質」重新定義為適應力。',
          items: [
            { k: 'The myth of the grind', kz: '硬撐的迷思', en: 'Real resilience isn’t forcing a perfect routine whatever happens. It’s the flexibility to adapt the routine so you don’t fail completely.', zh: '真正的韌性不是不管發生什麼都硬做完美的例行公事，而是有彈性地調整它，讓自己不會全盤失敗。' },
            { k: 'The willow vs. the oak', kz: '柳樹與橡樹', en: 'The rigid oak breaks in the storm; the adaptable willow bends and survives.', zh: '僵硬的橡樹在暴風雨中折斷；能彎的柳樹彎下來，活了下來。' },
            { k: 'Enlarging capacity', kz: '擴大容量', en: 'Intensity makes a good story, like a marathon. Consistency makes progress. Showing up builds the capacity for future intensity.', zh: '強度能成就好故事，例如跑一場馬拉松；持續才帶來進步。一直出現，才會累積出日後衝刺的本錢。' },
          ],
        },
        {
          t: 'points',
          en: 'The “next play” mentality',
          zh: '「下一球」心態',
          subEn: 'Roger Federer won only 53% of the points he played in his career. The best in the world lose nearly half the time.',
          subZh: '費德勒職業生涯只贏了 53% 的分數。世界上最頂尖的人，也有將近一半的時間在輸。',
          items: [
            { k: 'The secret to winning', kz: '贏的祕訣', en: 'Knowing how to lose. Separate one local failure from your overall identity.', zh: '懂得怎麼輸。把一次局部的失敗，和你整體的身分分開。' },
            { k: 'Stop the spiral', kz: '止住下滑', en: 'When a point is lost, stay calm and rational. Don’t let one missed execution grow into a failure of the whole system.', zh: '丟了一分，保持冷靜理性。別讓一次沒做到，演變成整個系統的失敗。' },
            { k: 'Reclaiming the habit', kz: '把習慣拿回來', en: 'If you get the habit back quickly, breaking it doesn’t matter.', zh: '只要很快把習慣找回來，中斷一次並不要緊。' },
          ],
        },
        {
          t: 'note',
          en: 'The 10-year and 1-hour rule',
          zh: '十年與一小時法則',
          bodyEn: 'A 1% improvement can accumulate, or it can evaporate. To make sure your habits accumulate, ask one question: <b><i>What can I do in the next hour that will keep adding value for the next ten years?</i></b> For example: refining a hiring system, building a key relationship, or creating an automated workflow.',
          bodyZh: '百分之一的進步可能累積，也可能蒸發。要讓習慣累積，就問一個問題：<b>接下來這一小時，我能做什麼，會在未來十年持續累積價值？</b>例如：改善招募制度、經營一段關鍵關係、建立一個自動化流程。',
        },
        {
          t: 'quiz',
          en: 'Hat, haircut or tattoo?',
          zh: '帽子、髮型，還是刺青？',
          hintEn: 'Decide how reversible each decision is.',
          hintZh: '判斷每個決定有多可逆。',
          items: [
            {
              en: 'Trying a new subject line in next week’s newsletter.',
              zh: '在下週的電子報試一個新的標題。',
              options: ['Hat', 'Haircut', 'Tattoo'],
              answer: 0,
              why: { en: 'If it doesn’t work, you change it next week. Decide fast.', zh: '效果不好，下週改回來就好。快快決定。' },
            },
            {
              en: 'Moving the team to a new project-management tool.',
              zh: '把團隊換到新的專案管理工具。',
              options: ['Hat', 'Haircut', 'Tattoo'],
              answer: 1,
              why: { en: 'It is painful for a few weeks, but you could switch back.', zh: '會痛苦幾週，但還是可以換回來。' },
            },
            {
              en: 'Selling the company’s main factory.',
              zh: '賣掉公司的主要工廠。',
              options: ['Hat', 'Haircut', 'Tattoo'],
              answer: 2,
              why: { en: 'Almost impossible to undo. This is the one to slow down for.', zh: '幾乎無法挽回。這種才需要放慢。' },
            },
          ],
        },
      ],
    },

    // ================================================================ 7
    {
      id: 'mandate',
      n: 7,
      en: 'The Executive Mandate',
      zh: '給主管的三項任務',
      blocks: [
        {
          t: 'points',
          en: 'Three things to take back to work',
          zh: '帶回工作的三件事',
          items: [
            { k: '1 · Strategy', kz: '策略', en: 'Stop obsessing over targets. Audit your current trajectory and redesign the systems that produce your results.', zh: '別再執著於目標數字。檢視你目前的軌跡，重新設計產生結果的系統。' },
            { k: '2 · Architecture', kz: '架構', en: 'Lower the activation energy. Make the behaviors that drive success the path of least resistance.', zh: '降低啟動能量。讓帶來成功的行為，成為阻力最小的路。' },
            { k: '3 · Resilience', kz: '韌性', en: 'Protect the streak. Be adaptable in the moment to stay consistent over the decade.', zh: '守住連續紀錄。當下保持彈性，才能十年如一日。' },
          ],
        },
        {
          t: 'summary',
          en: 'Can your current habits carry you to your desired future? If not, change the inputs, and the outputs will fix themselves.',
          zh: '你現在的習慣，能把你帶到想要的未來嗎？如果不能，就改變投入，產出自然會跟著修正。',
        },
        {
          t: 'phrases',
          en: 'Phrases for talking about habits at work',
          zh: '職場上談習慣的片語',
          items: [
            { en: 'build a habit', zh: '建立習慣', eg: 'I’m trying to build a habit of planning the next day before I leave.', egZh: '我正在試著建立下班前規劃隔天的習慣。' },
            { en: 'break a habit', zh: '戒掉習慣', eg: 'It took me months to break the habit of checking email in bed.', egZh: '我花了好幾個月才戒掉在床上查信的習慣。' },
            { en: 'stick to', zh: '堅持、守住', eg: 'We set a simple routine and stuck to it for the whole quarter.', egZh: '我們訂了一個簡單的例行流程，整季都守住了。' },
            { en: 'fall back into', zh: '又落回（舊習慣）', eg: 'After the holiday, it’s easy to fall back into old patterns.', egZh: '放完假，很容易又落回舊的模式。' },
            { en: 'keep track of', zh: '追蹤、記錄', eg: 'I keep track of my calls in a simple spreadsheet.', egZh: '我用一個簡單的試算表記錄我的電話。' },
            { en: 'get back on track', zh: '回到正軌', eg: 'I missed two days, but I got back on track on Monday.', egZh: '我漏了兩天，但週一就回到正軌了。' },
            { en: 'path of least resistance', zh: '阻力最小的路', eg: 'If ordering takeout is the path of least resistance, we’ll do it every night.', egZh: '如果叫外送是阻力最小的路，我們每晚都會叫。' },
            { en: 'show up', zh: '出現、到場（持續去做）', eg: 'Most of success is just showing up, day after day.', egZh: '成功大多只是日復一日地出現。' },
          ],
        },
        {
          t: 'gap',
          en: 'Complete the sentences',
          zh: '完成句子',
          items: [
            {
              text: 'Even on busy days, I try to ___ my morning routine.',
              textZh: '即使在忙碌的日子，我也盡量＿＿我的晨間例行公事。',
              options: ['stick to', 'break', 'fall back into'],
              answer: 0,
              why: { en: '<i>Stick to</i> a routine = keep doing it.', zh: '<i>stick to</i> 一個例行公事 = 持續做下去。' },
            },
            {
              text: 'I had a bad week, but I want to ___ by Monday.',
              textZh: '我這週很糟，但我想在週一前＿＿。',
              options: ['show up', 'get back on track', 'keep track of'],
              answer: 1,
              why: { en: 'After a setback, you <i>get back on track</i>.', zh: '遇到挫折之後，要 <i>get back on track</i>（回到正軌）。' },
            },
            {
              text: 'Leaving my phone in the car makes focus the ___.',
              textZh: '把手機留在車上，讓專注成為＿＿。',
              options: ['leading indicator', 'path of least resistance', 'vote for'],
              answer: 1,
              why: { en: 'No phone nearby, so focusing is now the easiest option.', zh: '手邊沒有手機，專注就成了最容易的選項。' },
            },
          ],
        },
      ],
    },

    // ================================================================ 8
    {
      id: 'talk',
      n: 8,
      en: 'Discussion and Speaking',
      zh: '討論與口說',
      blocks: [
        {
          t: 'discuss',
          en: 'Talk it through',
          zh: '一起討論',
          items: [
            {
              en: 'Think of a goal you reached at work. Did the result last? Why or why not?',
              zh: '想一個你在工作上達成過的目標。那個結果有持續下去嗎？為什麼？',
              starters: [
                { en: 'We hit the target, but…', zh: '我們達標了，但是……' },
                { en: 'It didn’t last because the system behind it…', zh: '它沒能持續，因為背後的系統……' },
                { en: 'Looking back, what really made the difference was…', zh: '回頭看，真正造成差別的是……' },
              ],
            },
            {
              en: 'What is your workspace designed to encourage right now?',
              zh: '你現在的工作空間，被設計成鼓勵什麼？',
              starters: [
                { en: 'Honestly, my desk is set up for…', zh: '老實說，我的桌子是為了……而布置的' },
                { en: 'The biggest point of friction is…', zh: '最大的阻力點是……' },
                { en: 'One small change I could make is…', zh: '我可以做的一個小改變是……' },
              ],
            },
            {
              en: 'Which decision at your company is treated like a tattoo but is really a hat?',
              zh: '你公司裡有哪個決定被當成刺青，其實只是帽子？',
              starters: [
                { en: 'We spend weeks debating…', zh: '我們花好幾週在爭論……' },
                { en: 'If it didn’t work, we could simply…', zh: '如果不行，我們大可以……' },
                { en: 'The real risk is lower than people think, because…', zh: '真正的風險比大家想的低，因為……' },
              ],
            },
          ],
        },
        {
          t: 'task',
          en: 'Two-minute talk: one habit, four laws',
          zh: '兩分鐘口說：一個習慣，四大法則',
          instructionEn: 'Choose one habit you want to build at work. Explain your system using the four laws: how you will make it obvious, attractive, easy and satisfying. Tick each target phrase as you use it.',
          instructionZh: '選一個你想在工作上建立的習慣。用四大法則說明你的系統：怎麼讓它顯而易見、有吸引力、輕而易舉、令人滿足。每用到一個目標片語就打勾。',
          prompts: [
            { en: 'Preparing for meetings the day before', zh: '前一天先準備會議' },
            { en: 'Writing a short weekly update to my manager', zh: '每週寫一份簡短進度給主管' },
            { en: 'Practising English for ten minutes a day', zh: '每天練習英文十分鐘' },
            { en: 'Leaving work on time', zh: '準時下班' },
          ],
          checklist: [
            { en: 'build a habit', zh: '建立習慣' },
            { en: 'stick to', zh: '堅持' },
            { en: 'path of least resistance', zh: '阻力最小的路' },
            { en: 'keep track of', zh: '追蹤記錄' },
            { en: 'get back on track', zh: '回到正軌' },
            { en: 'a vote for', zh: '替……投一票' },
          ],
          frames: [
            { en: 'After I [current habit], I will [new habit].', zh: '做完〔目前的習慣〕之後，我會〔新習慣〕。' },
            { en: 'I will [behavior] at [time] in [place].', zh: '我會在〔時間〕於〔地點〕〔做某事〕。' },
            { en: 'The two-minute version is…', zh: '兩分鐘的版本是……' },
            { en: 'Every time I do this, it’s a vote for the kind of person who…', zh: '每做一次，都是替「……的那種人」投一票。' },
          ],
        },
      ],
    },
  ],
};
