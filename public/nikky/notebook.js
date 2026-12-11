/* Nikky — a running notebook of one-to-one sessions.

   Same machinery as /aaron/ and /anny/, and the same rules. This page is not a
   lesson; it is a notebook that grows. Every discussion adds one entry to
   `sessions` below and nothing else changes: no new files, no new folder, no
   renderer edit.

   ADDING A SESSION
   ----------------
   Copy the last entry in `sessions`, change `id`, `n`, `date` and the titles,
   and rewrite the blocks. Put it at the BOTTOM of the array — the page is
   chronological, oldest first, and opens with the newest session expanded and
   the earlier ones folded away. The contents list, the numbering and the
   anchors all come from the array, so there is nothing else to keep in step.

   `id` must be unique and URL-safe: it becomes the anchor, so
   /nikky/#s2 opens session 2 with the rest folded.

   THE CHINESE LAYER
   -----------------
   Every visible English string has a Traditional Chinese counterpart. English
   is what shows; the Chinese waits behind a small 中 chip, or the 中文 switch
   in the top bar opens the lot. Instructions, task prompts, the contents list
   and anything already behind a deliberate reveal stay bilingual — those are
   scaffolding, not comprehension practice.

   A gap-fill translation is a COMPLETE Chinese sentence — the blank is filled
   in, and only the English keeps its ___. That is the notebook convention and
   it differs from the other pages in this repo, which leave ＿＿ in the Chinese
   so it cannot hand over the answer. Here the page is teacher-led and nothing
   is scored, so the Chinese is there to make the situation clear rather than to
   be a second puzzle — and it is still one tap away rather than on screen.

   Matching halves and answer chips stay in English; each is glossed on its own
   phrase card anyway.

   BLOCK TYPES
   -----------
     lead      a framing sentence in italics, opening a session
     link      a pointer to another page in this site
     quote     a short quote, with attribution
     summary   a teaching paragraph, spoken aloud on request
     note      a boxed aside explaining one idea in more depth
     contrast  two columns compared. The tags default to "As it landed" / "As
               it could land"; set coldEn/coldZh and warmEn/warmZh for any other
               pairing — a habit against its replacement, an instinct against a
               reframe
     phrases   phrase cards — English face up, Chinese and an example behind a tap
     match     click a phrase on the left, then its partner on the right
     gap       a sentence with one blank and three phrases to choose from
     fix       something Nikky actually said, with the upgrade behind a tap
     poll      opinion statements — agree / not sure / disagree, no answer
     cards     have it / need it cards, for auditing something
     discuss   questions to talk through, each with useful language to reveal
     task      a speaking or writing task with a tick-list of target phrases

   ABOUT THE `fix` BLOCK
   ---------------------
   Session 1's sentences come from the automatic captions of the session
   recording, so only lines that were clearly transcribed are used. Where the
   captions were plainly garbled — SAP written as "SEP", SOP as "SLP", Claude
   Code as "Cloud Code" — nothing was reconstructed from memory. A guessed
   sentence would make the most trustworthy part of the page the least.

   Session 2 has NO `fix` block, for the same reason Anny's and Anna's first
   sessions do not: its source is the handout for the lesson, and the reflection
   in it is already the polished version of what Nikky wrote. A polished text
   holds the ideas but not the mistakes, so there is nothing to correct.

   Session 3's handout DOES carry her originals — it sets every revision beside
   a "You wrote: …" line — and that is what makes its `fix` block possible. But
   only three of the ten pairs are corrections. The handout itself says of two
   of them that her sentence was already correct, and most of the rest are a
   plain sentence raised to a professional register, not a mistake put right.
   Those go in a `contrast` labelled 「What you wrote」 against 「The revised
   version」, with a hint saying in both languages that the left column is not
   wrong. Putting a correct sentence behind a ✕ teaches her to distrust English
   that was fine, which costs more than the polish is worth. Same principle as
   Ken's rule about an AI rewrite: a block is only worth having if every line in
   it means what the mark says it means.

   Session 3 gained a SECOND `fix` block later, from the recording of the same
   lesson rather than from the handout: four sentences she said while thinking
   out loud. The source also offered two sentences she read aloud from her own
   script, and those are deliberately left out — the source itself says both
   were already natural, and both are already on the page verbatim in Part A.

   Session 4's `fix` block is six sentences from the recording, all of them
   genuine: a countable/uncountable error, a noun used as a verb, a verb
   collocation, a missing subject, and two sentences that restarted themselves
   while she searched for the words. Nothing in it is a register upgrade.

   THE COMPANY IS NOT NAMED
   ------------------------
   Session 3's source names her employer in its title, its questions and
   throughout. This page does not, anywhere — it is "the company". The notebook
   is `noindex` but its URL is not secret, and session 3 is a named person
   explaining why she was unhappy somewhere and left. The same rule the rest of
   the repo follows for Mia's clinic, Keep Speaking's client and the family-law
   firm. Keep it that way in later sessions.

   SAMPLE BANNER
   -------------
   Setting `sample` puts a line across the top saying the content is a
   placeholder — on screen and in print, so a draft cannot be handed over by
   accident. Session 1 is real, so it is off.
*/

const NOTEBOOK = {
  student: 'Nikky',
  title: 'Nikky’s English Notebook',
  titleZh: 'Nikky 的英文筆記',
  kicker: '商業英語討論課 · 課堂筆記',

  intro: {
    en: 'This page is where our sessions are kept. Everything we work through together stays here, so you can come back to it between lessons — the language, the ideas, and the sentences worth keeping.',
    zh: '這一頁是我們課程的紀錄。每次上課討論過的內容都會留在這裡，方便你在課與課之間回來複習——包括語言、觀念，以及值得留下來的句子。',
    goalsEn: 'How to use it',
    goalsZh: '使用方式',
    goals: [
      {
        en: 'Tap any English line to see the Chinese. The 中文 switch at the top opens all of them at once.',
        zh: '點任何一句英文就會出現中文。上方的「中文」按鈕可以一次全部打開。',
      },
      {
        en: 'Tap the small speaker beside a line to hear it read aloud, as many times as you like.',
        zh: '點一下句子旁邊的小喇叭，就可以聽發音，想聽幾次都可以。',
      },
      {
        en: 'Nothing is saved and nothing is scored. Reloading the page clears it for a fresh run.',
        zh: '這裡不會儲存也不會計分。重新整理頁面就會清空，可以重新練一次。',
      },
      {
        en: 'The newest session is open; earlier ones are folded. Tap a session heading to open or close it.',
        zh: '最新的一堂課是展開的，之前的則收合起來。點課程標題就能展開或收合。',
      },
    ],

    /* The folder of her own files, on Google Drive. It sits on the cover rather
       than inside a session because it belongs to no single lesson, and it
       opens in a new tab so a tap does not cost her her place in the notebook.
       The page links to it; it does not host it, and what the folder shows is
       whatever Drive is set to show. */
    link: {
      href: 'https://drive.google.com/drive/folders/1--aMIkCYsfatqcFS4HuauwzHlu7Ka1Ym?usp=drive_link',
      en: 'Your folder on Google Drive',
      zh: '你的 Google 雲端硬碟資料夾',
      noteEn: 'Your own files, kept in one place — the notes, the slides and the PDF. Opens in a new tab.',
      noteZh: '你自己的檔案，集中在同一個地方——筆記、投影片和 PDF。會在新分頁開啟。',
    },
  },

  sessions: [
    {
      id: 's1',
      n: 1,
      date: '2026-08-18',
      dateEn: '18 August 2026',
      dateZh: '2026 年 8 月 18 日',
      en: 'Stabilise it before you automate it',
      zh: '先穩住，再談自動化',

      focus: [
        { en: 'Week two in a new job', zh: '新工作第二週' },
        { en: 'Key-person dependency', zh: '關鍵人員依賴' },
        { en: 'SOPs and backup', zh: 'SOP 與備援' },
        { en: 'AI at work', zh: '用 AI 學新工作' },
        { en: 'The first 90 days', zh: '前 90 天' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'Your second week in a new company, told honestly: the Excel files, the manager who did everything herself, the supervisor who was shocked, and a computer that still has no SAP on it. Underneath all of it, one question — where does a new manager actually start?',
          zh: '這是你在新公司的第二週，說得很誠實：滿滿的 Excel 檔、什麼都自己做的前任主管、聽完你的話很震驚的那位 supervisor，還有一台到今天都還沒裝上 SAP 的電腦。而在這些底下，其實只有一個問題——一個新主管，到底該從哪裡開始？',
        },

        {
          t: 'summary',
          en: 'Almost everything in this hour was a version of the same problem: important knowledge sitting inside one person’s head, one Excel file or one unstructured video, with nothing underneath it. The instinct in that situation is to fix the visible thing first — the manual process, the Excel habit — and automate it. The argument that came out of the session was the opposite order: understand it, write it down, spread it across the team, and only then improve it.',
          zh: '這一個小時裡談的幾乎都是同一個問題的不同版本：重要的知識全放在一個人的腦袋裡、一個 Excel 檔裡，或一段沒有結構的錄影裡，底下什麼支撐都沒有。遇到這種情況，直覺會想先修看得見的那件事——人工流程、Excel 的習慣——然後把它自動化。而這堂課談出來的結論剛好是相反的順序：先弄懂它、寫下來、讓知識分散到整個團隊，最後才談改善。',
        },

        {
          t: 'note',
          en: 'What she walked into',
          zh: '她接手的是什麼樣的現場',
          bodyEn: 'In the previous company, reports came out of SAP and the numbers arrived on a Power BI dashboard, so a manager could see the trend and the overall situation in a minute. Excel existed, but it was not the centre of anything. In the new company, almost everything is manual: each person keeps their own Excel file, the files travel by email as attachments, and several of them have to be consolidated before one report can be produced for the sales head. The information is all there — it is simply not in one place, and getting it into one place depends on people remembering to send it.',
          bodyZh: '在前一家公司，報表是從 SAP 產出的，數字會進到 Power BI 的儀表板，主管一分鐘之內就能看到趨勢與整體狀況。Excel 當然還是有，但它不是任何流程的中心。在新公司，幾乎所有事情都是人工的：每個人維護自己的 Excel 檔，檔案靠 email 附件在人與人之間流動，要產出一份給業務主管的報告，得先把好幾個檔案彙整起來。資訊其實都存在——只是不在同一個地方，而要把它們湊到同一個地方，得靠每個人記得把檔案寄出來。',
        },

        {
          t: 'note',
          en: 'Key-person dependency',
          zh: '關鍵人員依賴',
          bodyEn: 'The previous manager handled the biggest key account herself — an account worth about seventy per cent of the sales. She was the only person who knew how that account’s orders were processed, and when she left, that knowledge left with her. This has a name in management English: key-person dependency. It is not a criticism of the person; it is a description of the structure. A team can look perfectly healthy right up to the day the one person who knows something walks out of the door, which is exactly why a backup plan is worth building while everything still looks fine.',
          bodyZh: '前任主管親自處理最大的那個 key account——那個客戶大約佔了七成的業績。整個公司只有她知道那個客戶的訂單怎麼跑，她一離開，那份知識就跟著離開了。管理英文裡對這件事有個名字：key-person dependency（關鍵人員依賴）。這不是在批評誰，而是在描述結構。一個團隊可以一直看起來很健康，直到那個唯一知道某件事的人走出大門的那一天——這正是為什麼備援方案要在一切都還看起來沒問題的時候就先做。',
        },

        {
          t: 'contrast',
          en: 'The habit, and the shift',
          zh: '目前的習慣，與想要的轉變',
          coldEn: 'The habit here',
          coldZh: '目前的習慣',
          warmEn: 'The shift she wants',
          warmZh: '她想推動的轉變',
          hintEn: 'Three places where the same move happens. Both columns are good English — read them both aloud.',
          hintZh: '有三個地方出現了同樣的轉折。左右兩欄都是道地的英文，兩邊都請唸出聲。',
          items: [
            {
              caseEn: 'Who does the operational work',
              caseZh: '日常訂單的工作由誰做',
              cold: {
                en: 'The manager knows every order and handles the key account personally, so nothing goes wrong.',
                zh: '主管熟悉每一張訂單，重要客戶也親自處理，所以什麼都不會出錯。',
              },
              warm: {
                en: 'I know the overall order flow in SAP, but I have never created each order myself. I need your support with the daily operations, and in return I can help you solve the problems you get stuck on.',
                zh: '我了解 SAP 裡整體的訂單流程，但我沒有親手開過每一種訂單。日常的訂單處理我需要你們的支援，而我可以協助你們解決卡住的問題。',
              },
              whyEn: 'The first version is safer this week and far more dangerous next year: it puts every critical piece of knowledge back into one head. The second trades short-term smoothness for a team that can still run when one person is away.',
              whyZh: '第一種說法這個星期比較安全，但明年會危險得多：它又把所有關鍵知識塞回同一顆腦袋裡。第二種用短期的順暢，換一個少了任何一個人都還跑得動的團隊。',
            },
            {
              caseEn: 'How a problem arrives at your desk',
              caseZh: '問題被送到你桌上的方式',
              cold: {
                en: 'Here is the problem. Please solve it.',
                zh: '這裡有一個問題，請你解決。',
              },
              warm: {
                en: 'Here is the problem. I looked at two possible solutions, and this is the one I would recommend.',
                zh: '這裡有一個問題。我想了兩個可能的解法，而我會建議採用這一個。',
              },
              whyEn: 'Both sentences report the same problem. Only the second one builds anything: it is the difference between problem reporting and problem ownership, and it is the skill a supervisor has to have before the title means very much.',
              whyZh: '兩句話回報的是同一個問題，但只有第二句在累積什麼：這就是「回報問題」和「承擔問題」的差別，也是一位 supervisor 在頭銜真正有意義之前，必須先具備的能力。',
            },
            {
              caseEn: 'Where to start with a messy process',
              caseZh: '面對混亂的流程從哪裡開始',
              cold: {
                en: 'This is all done in Excel by hand. Let’s automate it.',
                zh: '這些全都是用 Excel 手工做的，我們把它自動化吧。',
              },
              warm: {
                en: 'Let me learn how it is actually done first. Then we standardise it, and only then do we automate it.',
                zh: '先讓我搞清楚它實際上是怎麼做的，然後把它標準化，最後才談自動化。',
              },
              whyEn: 'Automating a process you have not done yourself usually automates the wrong steps and removes the ones that were quietly holding it together. It also makes the people who own the process feel replaced rather than consulted.',
              whyZh: '把一個你自己沒做過的流程自動化，通常會把錯的步驟自動化掉，同時拿掉那些默默在撐住整件事的環節。而且對真正在跑這個流程的人來說，那感覺像是被取代，而不是被諮詢。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Walking into a team',
          zh: '接手一個團隊',
          items: [
            {
              en: 'a manual process',
              zh: '人工作業流程',
              eg: 'Most of the reporting here is still a manual process.',
              egZh: '這裡大部分的報表作業，到現在還是人工流程。',
            },
            {
              en: 'consolidate several files',
              zh: '彙整好幾個檔案',
              eg: 'Someone has to consolidate several files before the report can go out.',
              egZh: '報告寄出去之前，得有人先把好幾個檔案彙整起來。',
            },
            {
              en: 'generate a report',
              zh: '產出報告',
              eg: 'In my last company we could generate a report straight from SAP.',
              egZh: '在我上一家公司，我們可以直接從 SAP 產出報告。',
            },
            {
              en: 'see the big picture',
              zh: '掌握全貌',
              eg: 'With a dashboard, a manager can see the big picture in about a minute.',
              egZh: '有了儀表板，主管大概一分鐘就能掌握全貌。',
            },
            {
              en: 'a key account',
              zh: '重要客戶',
              eg: 'One key account is worth about seventy per cent of our sales.',
              egZh: '單單一個重要客戶，就大約佔了我們七成的業績。',
            },
            {
              en: 'key-person dependency',
              zh: '關鍵人員依賴',
              eg: 'We have a serious key-person dependency: only one person knew how to handle that account.',
              egZh: '我們有很嚴重的關鍵人員依賴：只有一個人知道那個客戶怎麼處理。',
            },
            {
              en: 'hand something over',
              zh: '交接某件事',
              eg: 'She handed the account over in a one-hour video with no structure and no transcript.',
              egZh: '她用一段一小時、沒有結構也沒有逐字稿的錄影，把那個客戶交接掉了。',
            },
            {
              en: 'daily operations',
              zh: '日常營運',
              eg: 'For the first three months my job is to keep the daily operations stable.',
              egZh: '前三個月，我的工作就是讓日常營運穩定下來。',
            },
            {
              en: 'take ownership of a problem',
              zh: '主動承擔問題',
              eg: 'I want them to take ownership of a problem instead of passing it straight up to me.',
              egZh: '我希望他們主動承擔問題，而不是一發現就直接往我這裡丟。',
            },
            {
              en: 'escalate an issue',
              zh: '把問題往上呈報',
              eg: 'Escalate an issue when you are genuinely stuck, not the moment you find it.',
              egZh: '真的卡住的時候再把問題往上呈報，而不是一發現就上報。',
            },
            {
              en: 'align expectations',
              zh: '對齊彼此的期待',
              eg: 'I spoke to her twice last week to align expectations before the training started.',
              egZh: '上週在訓練開始之前，我找她談了兩次，把彼此的期待對齊。',
            },
            {
              en: 'be hands-on',
              zh: '親自參與實務',
              eg: 'I need to be more hands-on here than I was in my last job.',
              egZh: '在這裡，我必須比上一份工作更親自參與實務。',
            },
          ],
        },

        {
          t: 'fix',
          en: 'Your own sentences, tidied up',
          zh: '你自己的句子，修過一遍',
          hintEn: 'These are from the recording of this session. Tap one to see the upgrade — try to spot the change yourself first.',
          hintZh: '這些句子取自這堂課的錄影。點一下就會看到修正後的版本——先自己找找看改了哪裡。',
          items: [
            {
              wrong: 'Everyone have her own Excel file.',
              right: 'Everyone has their own Excel file.',
              whyEn: '“Everyone” takes a singular verb — everyone has, everyone knows, everyone wants. And when the group could be anyone, English uses “their” rather than picking his or her.',
              whyZh: 'everyone 後面用單數動詞：everyone has、everyone knows、everyone wants。另外，當你指的是一群不特定的人時，英文用 their，而不用特地挑 his 或 her。',
            },
            {
              wrong: 'There are lots of manual process here.',
              right: 'There are a lot of manual processes here.',
              whyEn: '“Process” is countable, so after “lots of” it has to be plural: processes. In speech “lots of” is fine; in a written report “a lot of” or “many” sounds a level more formal.',
              whyZh: 'process 是可數名詞，接在 lots of 後面必須用複數 processes。口說用 lots of 沒問題；寫在報告裡，a lot of 或 many 會再正式一點。',
            },
            {
              wrong: 'She is ambitious to want to grow up.',
              right: 'She is ambitious — she wants to grow professionally.',
              whyEn: '“Grow up” means to go from being a child to being an adult, so it sounds unintentionally rude about a colleague. At work people grow professionally, develop, or take on more responsibility.',
              whyZh: 'grow up 是「從小孩長成大人」，用在同事身上會變成沒有惡意卻很失禮的一句話。在職場上，人是 grow professionally、develop，或 take on more responsibility。',
            },
            {
              wrong: 'They report every problem to a manager, and they want a manager to solve.',
              right: 'They report every problem to the manager and expect the manager to solve it.',
              whyEn: 'It is “the manager” — a specific person, their own manager, not any manager. And “solve” always needs an object: solve it, solve the problem.',
              whyZh: '這裡要用 the manager——是特定的那一位，也就是他們自己的主管，而不是隨便哪個主管。另外 solve 一定要有受詞：solve it、solve the problem。',
            },
            {
              wrong: 'Here I need to hands on some daily operations by myself.',
              right: 'Here I need to be hands-on with some of the daily operations.',
              whyEn: '“Hands-on” is an adjective, not a verb, so it needs “be”: be hands-on with something. “By myself” is not needed — being hands-on already means doing it yourself.',
              whyZh: 'hands-on 是形容詞不是動詞，前面要加 be：be hands-on with something。by myself 可以拿掉——hands-on 本身就已經是「自己動手做」的意思了。',
            },
            {
              wrong: 'I use AI to support me to prepare some question for the one-on-one.',
              right: 'I use AI to help me prepare questions for the one-on-ones.',
              whyEn: '“Help me do something” takes the bare verb, with no “to”. “Support” is for backing a person or a plan, not for this. And “question” is countable, so it needs the plural here.',
              whyZh: 'help me do something 後面直接接原形動詞，不加 to。support 用在支持某個人或某項計畫，這裡不適合。另外 question 是可數名詞，這裡要用複數。',
            },
            {
              wrong: 'All I can do is look the video the previous manager recorded.',
              right: 'All I can do is watch the video the previous manager recorded.',
              whyEn: 'For a video, a film or a recording, the verb is “watch”. “Look” needs “at” and suggests a still image — you look at a photo, but you watch a video.',
              whyZh: '影片、電影、錄影用的動詞是 watch。look 後面必須加 at，而且比較像在看靜止的東西——你 look at a photo，但你 watch a video。',
            },
            {
              wrong: 'I have to rely AI to help me get into a new job as soon as possible.',
              right: 'I have to rely on AI to get up to speed in the new job as quickly as possible.',
              whyEn: '“Rely” always takes “on”. And “get up to speed” is the natural phrase for reaching the level you need in a new role — “get into a new job” sounds like you are still applying for it.',
              whyZh: 'rely 後面一定接 on。另外，「快速進入新職務的狀況」道地的說法是 get up to speed；get into a new job 聽起來像是你還在應徵那份工作。',
            },
            {
              wrong: 'They think it is an efficient way because they used to.',
              right: 'They think it is efficient because they are used to it.',
              whyEn: 'Two different structures. “Used to do something” means you did it regularly in the past. “Be used to something” means you are accustomed to it now — which is what you meant.',
              whyZh: '這是兩個不同的結構。used to do something 是「以前常做某件事」；be used to something 是「現在已經習慣某件事」——你要表達的是後者。',
            },
            {
              wrong: 'Two of them left, so there are three team members in that moment.',
              right: 'Two of them had left, so there were only three team members at that point.',
              whyEn: 'The whole sentence is in the past, so “there were”. And the fixed phrase is “at that point” or “at that time” — “in that moment” is the dramatic version, used for a feeling rather than a headcount.',
              whyZh: '整句都在講過去，所以要用 there were。另外固定用法是 at that point 或 at that time；in that moment 是很戲劇性的說法，用來講一個感受，不會用來講人數。',
            },
          ],
        },

        {
          t: 'note',
          en: 'The colleague who is waiting to retire',
          zh: '那位在等退休的資深同事',
          bodyEn: 'One of the two supervisors has been with the company for twenty-four years and has told everyone — HR, the previous manager — that she is waiting for retirement and does not want to take on more. That is a genuinely hard case, because two true things are pulling in opposite directions: her seniority deserves respect, and the team still needs backup coverage that does not depend on goodwill. The useful move is usually to separate the two. You are not asking her to be ambitious; you are asking her to make sure that what she knows does not leave the building when she does. Framed as legacy rather than as extra work, it is a much easier conversation.',
          bodyZh: '兩位 supervisor 其中一位已經在公司二十四年，而且對 HR、對前任主管都說過：她在等退休，不想再承擔更多。這確實是個難題，因為有兩件同樣成立的事往相反方向拉：她的年資值得尊重，但團隊仍然需要不靠人情就能運作的備援。通常有用的做法，是把這兩件事分開。你不是在要求她變得有企圖心，你是在要求她確保：她所知道的東西，不會在她離開的那天一起離開。把它說成「留下什麼」而不是「多做一點」，這場對話會好談很多。',
        },

        {
          t: 'phrases',
          en: 'Risk, SOPs and continuity',
          zh: '風險、SOP 與營運持續',
          items: [
            {
              en: 'a standard operating procedure (SOP)',
              zh: '標準作業流程',
              eg: 'There is no standard operating procedure for this function yet.',
              egZh: '這個部門到現在還沒有標準作業流程。',
            },
            {
              en: 'a backup plan',
              zh: '備援方案',
              eg: 'Without a backup plan, one resignation stops the orders.',
              egZh: '沒有備援方案的話，一個人離職就會讓訂單停擺。',
            },
            {
              en: 'business continuity',
              zh: '營運持續性',
              eg: 'This is a business continuity issue, not just a training issue.',
              egZh: '這是營運持續性的問題，不只是訓練的問題。',
            },
            {
              en: 'cross-training',
              zh: '交叉訓練',
              eg: 'Cross-training means at least two people can cover every critical task.',
              egZh: '交叉訓練的意思是：每一項關鍵工作，至少有兩個人接得起來。',
            },
            {
              en: 'job rotation',
              zh: '工作輪調',
              eg: 'Job rotation would also show us where the process is fragile.',
              egZh: '工作輪調同時也會讓我們看見流程哪裡最脆弱。',
            },
            {
              en: 'operational risk',
              zh: '營運風險',
              eg: 'With a newcomer and someone retiring, the operational risk is high this year.',
              egZh: '一邊有新人、一邊有人準備退休，今年的營運風險很高。',
            },
            {
              en: 'build a solid foundation',
              zh: '打好穩固的基礎',
              eg: 'In my first year I want to build a solid foundation rather than change everything.',
              egZh: '第一年我想做的是打好基礎，而不是把一切都改掉。',
            },
            {
              en: 'streamline a process',
              zh: '簡化流程',
              eg: 'Once it is written down, we can see what to streamline.',
              egZh: '流程一旦寫下來，就看得出哪裡可以簡化。',
            },
            {
              en: 'automate a process',
              zh: '將流程自動化',
              eg: 'You can only automate a process you fully understand.',
              egZh: '你只能把一個自己完全弄懂的流程自動化。',
            },
            {
              en: 'get up to speed',
              zh: '快速進入狀況',
              eg: 'I am using AI to help me get up to speed in the new role.',
              egZh: '我正在用 AI 幫自己快速進入新職務的狀況。',
            },
            {
              en: 'get buy-in from someone',
              zh: '取得某人的支持',
              eg: 'I want to get buy-in from the management team before anything changes.',
              egZh: '在任何改變開始之前，我想先取得管理階層的支持。',
            },
            {
              en: 'a meaningful contribution',
              zh: '有意義的貢獻',
              eg: 'A stable handover would already be a meaningful contribution.',
              egZh: '光是一次穩當的交接，就已經是有意義的貢獻了。',
            },
          ],
        },

        {
          t: 'note',
          en: 'Turning a conversation into an SOP',
          zh: '把一場對話變成 SOP',
          bodyEn: 'This was the best idea in the session, and it was yours. Nobody wants to be told to sit down and write documentation, so do not ask for documentation. Ask for a conversation instead: hold a Teams meeting with the person who owns the process, ask them to walk you through it step by step, and keep asking questions until the gaps are filled. Record it, take the transcript, and let AI organise it into a structured SOP. Then send it back to them to review and correct. Two things happen at once — the knowledge gets captured, and the SOP arrives with their name on it. It is their contribution, not a rule imposed by the new manager, which is exactly why they will use it.',
          bodyZh: '這是這堂課裡最好的一個想法，而且是你自己提出來的。沒有人喜歡被叫去坐下來寫文件，所以就別要文件。改成要一場對話：用 Teams 跟真正在跑這個流程的人開會，請他一步一步帶你走過一遍，一路問到縫隙都被填滿為止。把會議錄下來、取得逐字稿，再讓 AI 整理成有結構的 SOP，然後把它送回去給他審閱與訂正。這樣一次做到兩件事——知識被留下來了，而且這份 SOP 上面掛的是他的名字。那是他的貢獻，不是新主管頒下來的規定——這正是他之後真的會照著用的原因。',
        },

        {
          t: 'quote',
          en: 'Understand the process before you try to automate it.',
          zh: '在你想把流程自動化之前，先把它弄懂。',
          by: 'The through-line of this session 這堂課的主線',
        },

        {
          t: 'note',
          en: 'Explaining things in a very basic way',
          zh: '把事情講得很基本',
          bodyEn: 'You said something about the AI course you listen to on your commute that is worth keeping. What impressed you was not how much the instructor knows, but that someone who genuinely is an expert is willing to explain things in a very, very basic way. Your own words for why that is rare: when we are good at something, we want to say something professional, and we forget that the other person may have no background in it at all. That is a real risk for you this year too — you are about to explain SAP, SOPs and process design to people who have only ever worked in Excel.',
          bodyZh: '你提到通勤時聽的那門 AI 課，說了一段值得留下來的話。讓你佩服的不是講師懂多少，而是一個真正的專家，願意用非常非常基本的方式把事情講清楚。你自己說明了為什麼這很難得：當我們在某個領域很擅長，我們就會想講得很專業，而忘了對方可能完全沒有那個背景。這件事今年對你自己也是真實的風險——你即將要對一群只用過 Excel 的人，解釋 SAP、SOP 和流程設計。',
        },

        {
          t: 'cards',
          en: 'Audit the foundations',
          zh: '盤點團隊的基礎',
          hintEn: 'Go through your own team. Which of these do you already have, and which one would you build first?',
          hintZh: '一項一項檢視你自己的團隊：哪些已經有了？哪一項你會先建立？',
          items: [
            {
              icon: '📄',
              en: 'A written SOP for every critical task',
              zh: '每項關鍵工作都有書面 SOP',
              descEn: 'Not a folder of screenshots — a document someone new could follow without asking.',
              descZh: '不是一堆截圖的資料夾，而是一份新人不用問人就能照著做的文件。',
            },
            {
              icon: '🧯',
              en: 'A named backup for every critical task',
              zh: '每項關鍵工作都有指定的代理人',
              descEn: 'If one person is off for two weeks, who actually does it? Say the name out loud.',
              descZh: '如果有人請假兩週，實際上是誰來做？把名字說出來。',
            },
            {
              icon: '🔁',
              en: 'Cross-training between roles',
              zh: '職務之間的交叉訓練',
              descEn: 'Knowing about someone’s job is not the same as being able to do it on Monday.',
              descZh: '「知道別人在做什麼」和「星期一能接手做」，是兩回事。',
            },
            {
              icon: '🧠',
              en: 'A problem-solving culture',
              zh: '解決問題的文化',
              descEn: 'Problems arrive with two options attached, not with an open hand.',
              descZh: '問題送上來的時候，會附帶兩個選項，而不是攤開的手。',
            },
            {
              icon: '🎓',
              en: 'A real plan for the newcomer',
              zh: '給新人的具體計畫',
              descEn: 'Three months, written down, with someone accountable for it.',
              descZh: '三個月、寫下來，而且有明確的人負責。',
            },
            {
              icon: '🤝',
              en: 'Management alignment on your direction',
              zh: '管理階層對你方向的支持',
              descEn: 'Before people get uncomfortable, the people above you already agreed it was the plan.',
              descZh: '在同仁開始覺得不舒服之前，你的上面已經同意這就是計畫。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Match the phrase',
          zh: '配對片語',
          hintEn: 'Click the Chinese on the left, then its English partner on the right.',
          hintZh: '先點左邊的中文，再點右邊對應的英文。',
          pairs: [
            { a: '關鍵人員依賴', b: 'key-person dependency' },
            { a: '主動承擔問題', b: 'take ownership of a problem' },
            { a: '把問題往上呈報', b: 'escalate an issue' },
            { a: '對齊彼此的期待', b: 'align expectations' },
            { a: '親自參與實務', b: 'be hands-on' },
            { a: '交叉訓練', b: 'cross-training' },
            { a: '營運持續性', b: 'business continuity' },
            { a: '快速進入狀況', b: 'get up to speed' },
          ],
        },

        {
          t: 'gap',
          en: 'Finish the sentence',
          zh: '完成句子',
          items: [
            {
              text: 'Only one person knew how that account was processed, so we have a serious ___.',
              textZh: '只有一個人知道那個客戶的訂單怎麼處理，所以我們有很嚴重的關鍵人員依賴。',
              options: ['key-person dependency', 'operational risk', 'backup plan'],
              answer: 0,
              why: {
                en: 'All three are in this session, but only the first names the specific problem: the knowledge is tied to one individual. “Operational risk” is the category it belongs to, and a backup plan is the cure, not the diagnosis.',
                zh: '三個選項都是這堂課的字，但只有第一個講出了那個具體的問題：知識綁在某一個人身上。operational risk 是它所屬的大類別，而 backup plan 是解方，不是診斷。',
              },
            },
            {
              text: 'I need your support with the daily operations, and in return I can help you ___ the problems you get stuck on.',
              textZh: '日常訂單處理我需要你們的支援，而作為交換，我可以協助你們解決卡住的問題。',
              options: ['solve', 'escalate', 'consolidate'],
              answer: 0,
              why: {
                en: 'This is the trade at the centre of her first week: they run the operations, she removes the blockages. Escalating would send the problem further up, which is the habit she is trying to change.',
                zh: '這正是她第一週提出的交換：他們負責跑日常營運，她負責把卡住的地方排除掉。escalate 是把問題再往上送，而那正是她想改變的習慣。',
              },
            },
            {
              text: 'I spoke to her twice last week to ___ before the newcomer’s training started.',
              textZh: '上週在新人訓練開始之前，我找她談了兩次，把彼此的期待對齊。',
              options: ['align expectations', 'get up to speed', 'take ownership'],
              answer: 0,
              why: {
                en: '“Align expectations” is what two people do together before the work starts — each one says what they need and what they will give. The other two are things one person does.',
                zh: 'align expectations 是兩個人在工作開始前一起做的事：各自說出自己需要什麼、能付出什麼。另外兩個都是一個人自己做的事。',
              },
            },
            {
              text: 'They think it is efficient because they ___ — they have worked this way for years.',
              textZh: '他們覺得這樣有效率，是因為他們已經習慣了——這種做法他們用了很多年。',
              options: ['are used to it', 'used to it', 'are using to it'],
              answer: 0,
              why: {
                en: '“Be used to something” means you are accustomed to it now. “Used to” without “be” means you did it in the past but no longer do — the opposite of what the second half of the sentence says.',
                zh: 'be used to something 是「現在已經習慣」。少了 be 的 used to 是「以前這樣做、現在不做了」——正好和後半句相反。',
              },
            },
            {
              text: 'You can only ___ a process you fully understand — otherwise you speed up the wrong steps.',
              textZh: '你只能把一個自己完全弄懂的流程自動化，否則你只是把錯的步驟加快而已。',
              options: ['automate', 'escalate', 'hand over'],
              answer: 0,
              why: {
                en: 'The second half explains the risk of doing it blindly, and speeding up the wrong steps is exactly what bad automation does. It is the closing argument of the whole session.',
                zh: '後半句在說盲目去做的風險，而「把錯的步驟加快」正是壞的自動化會造成的結果。這也是整堂課最後的結論。',
              },
            },
            {
              text: 'I am using AI to help me ___ in the new role, because there is no time to learn it slowly.',
              textZh: '我正在用 AI 幫自己快速進入新職務的狀況，因為沒有時間慢慢學。',
              options: ['get up to speed', 'build a solid foundation', 'see the big picture'],
              answer: 0,
              why: {
                en: '“Get up to speed” is specifically about reaching the required level quickly, which is why the “no time” clause fits it. The other two are about the team and the company, not about you catching up.',
                zh: 'get up to speed 專指「快速達到需要的水準」，所以後面接「沒有時間慢慢學」才順。另外兩個講的是團隊和公司，不是你自己在追進度。',
              },
            },
          ],
        },

        {
          t: 'poll',
          en: 'Where do you stand?',
          zh: '你的立場是什麼？',
          hintEn: 'There is no right answer — take a side and say why.',
          hintZh: '沒有標準答案：選一邊，並說明理由。',
          items: [
            { en: 'A new manager should learn the daily operations personally before changing anything.', zh: '新主管在改變任何事情之前，應該先親自把日常營運學一遍。' },
            { en: 'A supervisor who cannot solve problems is not really a supervisor.', zh: '一個不會解決問題的 supervisor，其實稱不上是 supervisor。' },
            { en: 'An employee close to retirement should still be expected to train a backup.', zh: '即將退休的員工，仍然應該被要求訓練一個代理人。' },
            { en: 'Anyone who chooses not to use AI at work today is making their own job harder.', zh: '今天在職場上選擇不用 AI 的人，是在讓自己的工作變得更難。' },
          ],
        },

        {
          t: 'discuss',
          en: 'Questions from the session',
          zh: '課堂上談到的問題',
          items: [
            {
              en: 'If you disappeared for two weeks tomorrow, which task in your team would simply stop?',
              zh: '如果你明天起消失兩個星期，你團隊裡的哪一項工作會直接停擺？',
              starters: [
                { en: 'The one that would stop immediately is…', zh: '會立刻停掉的那一項是……' },
                { en: 'Nobody else has ever done…', zh: '從來沒有第二個人做過……' },
                { en: 'The first thing I would write down is…', zh: '我會第一個寫下來的是……' },
              ],
            },
            {
              en: 'How do you ask a colleague with twenty-four years of service to take on something new, without it sounding like a demand?',
              zh: '你要怎麼請一位服務了二十四年的同事承擔新的事，又不會聽起來像是在要求她？',
              starters: [
                { en: 'I would start by acknowledging that…', zh: '我會先肯定一件事：……' },
                { en: 'Nobody knows more about … than you do, which is why…', zh: '沒有人比你更清楚……，所以我才……' },
                { en: 'What I am really asking is that…', zh: '我真正想請你做的，其實是……' },
              ],
            },
            {
              en: 'Your team is comfortable with Excel and believes it is efficient. How do you open that conversation without telling them they have been doing it wrong?',
              zh: '你的團隊很習慣 Excel，而且相信這樣很有效率。你要怎麼打開這個話題，又不會變成在說他們一直做錯了？',
              starters: [
                { en: 'Before I suggest anything, I want to understand…', zh: '在我提出任何建議之前，我想先了解……' },
                { en: 'Which part of this takes you the most time?', zh: '這裡面哪一段最花你的時間？' },
                { en: 'I am not trying to replace it — I am trying to…', zh: '我不是要取代它，我是想……' },
              ],
            },
            {
              en: 'The closing question of the session: at the end of your first 90 days, what results would make you feel you had made a meaningful contribution to this team?',
              zh: '這堂課最後的問題：在前 90 天結束時，什麼樣的結果會讓你覺得自己對這個團隊做出了有意義的貢獻？',
              starters: [
                { en: 'I would count it as a success if…', zh: '如果……，我就會認為這是成功的。' },
                { en: 'By day ninety I want at least … to be written down.', zh: '到第九十天，我希望至少有……已經被寫下來。' },
                { en: 'The result I care about most is not …, it is…', zh: '我最在意的成果不是……，而是……' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Homework: your first 90 days',
          zh: '作業：你的前 90 天',
          instructionEn: 'You answered this in class, and it was a good answer — build the foundation rather than chase a visible result. Now write it properly. Three to five sentences saying what will be true at the end of your first 90 days, using the frames below. Send it on LINE and we will go over the language next time.',
          instructionZh: '這題你在課堂上回答過了，而且答得很好——先打基礎，而不是追求看得見的成果。現在把它好好寫下來：用下面的句型，寫三到五句話，說明你的前 90 天結束時，什麼會成立。用 LINE 傳給我，下次一起檢討語言。',
          prompts: [
            { en: 'Write it as a report to your general manager.', zh: '把它當成一份給總經理的報告來寫。' },
            { en: 'Or write it as a note to yourself, to reread on day ninety.', zh: '或者把它當成寫給自己的一段話，第九十天再拿出來讀一次。' },
          ],
          checklist: [
            { en: 'a standard operating procedure (SOP)', zh: '標準作業流程' },
            { en: 'a backup plan', zh: '備援方案' },
            { en: 'cross-training', zh: '交叉訓練' },
            { en: 'take ownership of a problem', zh: '主動承擔問題' },
            { en: 'get buy-in from the management team', zh: '取得管理階層的支持' },
            { en: 'a meaningful contribution', zh: '有意義的貢獻' },
          ],
          frames: [
            { en: 'By the end of my first 90 days, ___ will be documented.', zh: '在我的前九十天結束時，＿＿將會被文件化。' },
            { en: 'The risk I most want to reduce is ___.', zh: '我最想降低的風險是＿＿。' },
            { en: 'I am not trying to change ___ yet; first I need to ___.', zh: '我現在還不打算改變＿＿；我得先＿＿。' },
            { en: 'I will know it worked if ___.', zh: '如果＿＿，我就知道這件事成功了。' },
          ],
        },
      ],
    },

    {
      id: 's2',
      n: 2,
      date: '2026-09-01',
      dateEn: '1 September 2026',
      dateZh: '2026 年 9 月 1 日',
      en: 'Training is a process, not a one-time event',
      zh: '訓練是一個過程，不是一次性的活動',

      focus: [
        { en: 'The newcomer who left', zh: '離職的新人' },
        { en: 'Shared responsibility', zh: '共同承擔的責任' },
        { en: 'Onboarding as a system', zh: '把到職培訓做成制度' },
        { en: 'SOPs written as you go', zh: '邊教邊寫 SOP' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'Two weeks after the last session, the newcomer resigned. This one is built on what you wrote about it — and on the moment in your own writing where the question changed.',
          zh: '上一堂課之後兩個星期，那位新人離職了。這一堂課建立在你為這件事寫下的文字上——也建立在你的文字裡，問題本身改變的那一刻。',
        },

        {
          t: 'summary',
          en: 'A reflection on someone leaving can stop at the person: she was not a good fit, the team was not patient, it was unlucky. Yours does not stop there. By the last two paragraphs you have stopped asking why this employee left and started asking what has to change before the next one arrives — and that is a different kind of question, because it has an answer you can act on.',
          zh: '寫一個人的離職，很容易停在「人」上面：她不適合、團隊不夠有耐心、運氣不好。你寫的沒有停在那裡。到了最後兩段，你已經不再問「這個人為什麼離開」，而開始問「在下一個人來之前，有什麼必須先改變」——這是完全不同性質的問題，因為它有一個你可以動手處理的答案。',
        },

        {
          t: 'note',
          en: 'What happened',
          zh: '發生了什麼事',
          bodyEn: 'Last Friday the new employee resigned. She felt that some team members were not very friendly or supportive toward her, and she began to feel that the job might not be right for her. She had a good attitude and made a real effort to learn and understand the daily processes. What was disappointing was that some team members were not patient enough with her: they expected her to know how to do the work after being shown only once. Even though you reminded the supervisor that she needed more support during the learning process, the team still expected her to work independently soon after the training.',
          bodyZh: '上週五，那位新進員工提出辭職。她覺得團隊裡有些成員對她不太友善、也不太支持她，同時她開始覺得這份工作可能不適合自己。她的態度很好，也真的很努力想學會、想弄懂日常的作業流程。令人失望的是，團隊裡有些人對她不夠有耐心：他們期待她被示範過一次之後就會做了。即使你已經提醒過那位 supervisor，她在學習過程中需要更多支援，團隊還是期待她在訓練結束後很快就能獨立作業。',
        },

        {
          t: 'quote',
          en: 'Training is a process, not a one-time event.',
          zh: '訓練是一個過程，不是一次性的活動。',
          by: 'Nikky, in this week’s reflection 你這週寫下的反思',
        },

        {
          t: 'note',
          en: 'Why one demonstration is never enough',
          zh: '為什麼「示範一次」永遠不夠',
          bodyEn: 'Your argument for this is worth keeping exactly as you made it. New employees need time to learn, to practise, to make mistakes and to build confidence. Teaching someone once does not mean they will remember everything, or that they will be able to handle every situation right away. Notice that the sentence names four separate things — learning, practising, making mistakes, building confidence — and only the first of them happens during the demonstration. The other three happen afterwards, in the weeks the team assumed were already over.',
          bodyZh: '你為這一點提出的論證，值得原封不動地留下來。新進員工需要時間去學、去練習、去犯錯、去建立信心。教過某個人一次，不代表他會記得所有事情，也不代表他馬上就能應對每一種狀況。請注意這句話裡點出了四件不同的事——學習、練習、犯錯、建立信心——而其中只有第一件發生在示範的當下。另外三件都發生在那之後，也就是團隊以為早就結束了的那幾個星期裡。',
        },

        {
          t: 'contrast',
          en: 'The instinct, and the shift',
          zh: '直覺的說法，與轉變後的說法',
          coldEn: 'The instinct',
          coldZh: '直覺的說法',
          warmEn: 'The shift',
          warmZh: '轉變後的說法',
          hintEn: 'Three moments where your writing turned. Both columns are good English — read them both aloud.',
          hintZh: '你的文字裡有三個轉折的時刻。左右兩欄都是道地的英文，兩邊都請唸出聲。',
          items: [
            {
              caseEn: 'The question you ask after someone leaves',
              caseZh: '有人離職之後，你問的那個問題',
              cold: {
                en: 'Why did this employee leave?',
                zh: '這位員工為什麼離開？',
              },
              warm: {
                en: 'What should we change in the system before we hire the next person?',
                zh: '在我們雇用下一個人之前，制度上有什麼是我們該改變的？',
              },
              whyEn: 'The first question is about one person and closes when she has gone. The second is about the process she walked into, so it is still answerable next month, and the answer is something you can build.',
              whyZh: '第一個問題問的是一個人，而她一離開，這個問題就結束了。第二個問題問的是她所進入的那套流程，所以下個月它依然可以回答，而且答案是你可以動手建立的東西。',
            },
            {
              caseEn: 'Whose job onboarding is',
              caseZh: '到職培訓是誰的工作',
              cold: {
                en: 'Onboarding is the new employee’s responsibility. She has to catch up.',
                zh: '到職培訓是新人自己的責任，她得自己跟上。',
              },
              warm: {
                en: 'Everyone has a role to play in supporting a new employee. The whole team needs to take shared responsibility for onboarding.',
                zh: '在協助一位新人這件事上，每個人都有自己的角色。整個團隊都需要共同承擔到職培訓的責任。',
              },
              whyEn: 'This is the management shift the whole reflection turns on: onboarding moves from being one person’s problem to being something the organisation owns. It is also why involving the team in the hiring is not a courtesy — it is what makes the responsibility real.',
              whyZh: '這正是整篇反思的軸心所在：到職培訓從「某一個人的問題」，變成「整個組織要承擔的事」。這也是為什麼讓團隊參與甄選並不只是客氣——那正是讓這份責任成真的方式。',
            },
            {
              caseEn: 'Talking to a team that is already busy',
              caseZh: '對一個已經很忙的團隊開口',
              cold: {
                en: 'I taught you once, so you should know it.',
                zh: '我教過你一次了，你應該就會了。',
              },
              warm: {
                en: 'I understand that everyone already has a heavy workload, but at the same time, we need to take shared responsibility for supporting new employees.',
                zh: '我理解大家的工作量已經很重了，但同時，我們必須共同承擔協助新進員工的責任。',
              },
              whyEn: 'The second one is a pattern worth memorising: “I understand…, but at the same time, we need to…”. It concedes the true thing first, so the request that follows is not something you can argue with by repeating how busy you are.',
              whyZh: '第二句是一個值得背下來的句型：I understand…, but at the same time, we need to…。它先承認對方說的那件事是真的，所以後面提出的要求，就沒辦法用「我很忙」再擋一次。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'The newcomer, and the time it takes',
          zh: '新人，以及需要的時間',
          items: [
            {
              en: 'make a real effort to do something',
              zh: '真正努力去做某事',
              eg: 'She made a real effort to understand the new process and adapt to the team.',
              egZh: '她非常努力地了解新流程並適應團隊。',
            },
            {
              en: 'during the learning process',
              zh: '在學習過程中',
              eg: 'New employees need additional support during the learning process.',
              egZh: '新進員工在學習過程中需要更多支持。',
            },
            {
              en: 'work independently',
              zh: '獨立工作',
              eg: 'We don’t expect new employees to work independently during their first week.',
              egZh: '我們不會期待新進員工在第一週就能獨立工作。',
            },
            {
              en: 'build confidence',
              zh: '建立信心',
              eg: 'Giving employees opportunities to practise can help them build confidence.',
              egZh: '給員工練習的機會可以幫助他們建立信心。',
            },
            {
              en: 'handle every situation',
              zh: '應對各種情況',
              eg: 'Even experienced employees may not know how to handle every situation.',
              egZh: '即使是有經驗的員工，也不一定知道如何應對每一種情況。',
            },
            {
              en: 'a one-time event',
              zh: '一次性的活動、一次就結束的事',
              eg: 'Employee training should be an ongoing process rather than a one-time event.',
              egZh: '員工訓練應該是一個持續的過程，而不是一次性的活動。',
            },
            {
              en: 'have a clear understanding of something',
              zh: '對某件事有清楚的了解',
              eg: 'Everyone should have a clear understanding of their responsibilities during the onboarding period.',
              egZh: '每個人都應該清楚了解自己在新人培訓期間的責任。',
            },
            {
              en: 'take shared responsibility for something',
              zh: '共同承擔某件事的責任',
              eg: 'The whole team needs to take shared responsibility for successfully onboarding new employees.',
              egZh: '整個團隊都需要共同承擔成功培訓新進員工的責任。',
            },
          ],
        },

        {
          t: 'note',
          en: 'What you will do differently',
          zh: '這一次你打算怎麼做',
          bodyEn: 'Three changes, and they fit together. You will invite some team members to participate in the interviews, so that they are involved in selecting the new employee rather than being handed one. You will ask the team to develop the training plan together, so that everyone has a clear understanding of their own role in onboarding and supporting that person. And during the training period you will develop clear SOPs as you go — documenting the important steps while you teach — so that the new employee has something to refer to afterwards, and so that the onboarding process itself keeps improving for the people who come after.',
          bodyZh: '三個改變，而且它們互相扣在一起。你會邀請部分團隊成員參與面試，讓他們是「參與挑選」了這位新人，而不是被指派了一位新人。你會請團隊一起制定培訓計畫，讓每個人都清楚自己在協助這位新人到職這件事上扮演什麼角色。而在培訓期間，你會邊做邊建立清楚的 SOP——一邊教、一邊把重要步驟記錄下來——讓新人在訓練結束後有東西可以參考，也讓這套到職培訓流程本身，能為後面來的人持續改善。',
        },

        {
          t: 'phrases',
          en: 'Building the system',
          zh: '把制度建起來',
          items: [
            {
              en: 'participate in the interview process',
              zh: '參與面試流程',
              eg: 'I’d like senior team members to participate in the interview process this time.',
              egZh: '這次我希望資深團隊成員也能參與面試流程。',
            },
            {
              en: 'be involved in something',
              zh: '參與某件事',
              eg: 'The team should be involved in selecting and onboarding new employees.',
              egZh: '團隊應該參與新進員工的甄選與到職培訓。',
            },
            {
              en: 'develop a training plan',
              zh: '制定培訓計畫',
              eg: 'Before the new employee joins us, we need to develop a clear training plan.',
              egZh: '在新員工加入之前，我們需要制定一套清楚的培訓計畫。',
            },
            {
              en: 'onboard a new employee',
              zh: '協助新進員工到職、熟悉工作',
              eg: 'We need a more structured approach to onboard new employees effectively.',
              egZh: '我們需要一套更有系統的方法，才能有效協助新進員工適應工作。',
            },
            {
              en: 'support a new employee',
              zh: '支持、協助新進員工',
              eg: 'Everyone on the team has a role to play in supporting a new employee.',
              egZh: '團隊中的每個人都有責任協助新進員工。',
            },
            {
              en: 'develop clear SOPs',
              zh: '建立清楚的標準作業程序',
              eg: 'We should develop clear SOPs for tasks that new employees frequently struggle with.',
              egZh: '對於新進員工經常遇到困難的工作，我們應該建立清楚的 SOP。',
            },
            {
              en: 'document the important steps',
              zh: '把重要步驟記錄下來',
              eg: 'Let’s document the important steps while we are training the new employee.',
              egZh: '我們在訓練新進員工的同時，也把重要步驟記錄下來。',
            },
            {
              en: 'have something to refer to',
              zh: '有可以參考的資料',
              eg: 'A clear SOP gives employees something to refer to when they are unsure what to do.',
              egZh: '清楚的 SOP 可以讓員工在不知道該怎麼做時，有資料可以參考。',
            },
            {
              en: 'improve the training process',
              zh: '改善培訓流程',
              eg: 'We should collect feedback from new employees to improve the training process.',
              egZh: '我們應該收集新進員工的回饋，以改善培訓流程。',
            },
            {
              en: 'continuously improve something',
              zh: '持續改善某件事',
              eg: 'Our goal is to continuously improve our onboarding process based on employee feedback.',
              egZh: '我們的目標是根據員工回饋，持續改善新人到職培訓流程。',
            },
          ],
        },

        {
          t: 'note',
          en: 'Two patterns worth memorising',
          zh: '兩個值得背下來的句型',
          bodyEn: 'The first is for saying something a busy team does not want to hear: “I understand…, but at the same time, we need to…” — for example, I understand that everyone already has a heavy workload, but at the same time, we need to take shared responsibility for supporting new employees. The second is for changing how the team sees a piece of work: “Instead of seeing A as…, I want them to see it as…” — for example, instead of seeing training as an extra burden, I want them to see it as an investment in the team’s future. Both do the same job: they name the other person’s position honestly before they ask for anything, which is what stops the request sounding like a complaint.',
          bodyZh: '第一個句型，用在你必須對一個很忙的團隊說出他們不想聽的話：I understand…, but at the same time, we need to…——例如：我理解大家的工作量已經很重了，但同時，我們必須共同承擔協助新進員工的責任。第二個句型，用在你想改變團隊看待某項工作的方式：Instead of seeing A as…, I want them to see it as…——例如：與其把訓練看成額外的負擔，我希望他們把它看成對團隊未來的投資。兩個句型做的是同一件事：在提出任何要求之前，先誠實地把對方的立場說出來——這正是讓你的要求聽起來不像抱怨的關鍵。',
        },

        {
          t: 'match',
          en: 'Match the phrase',
          zh: '配對片語',
          hintEn: 'Click the Chinese on the left, then its English partner on the right.',
          hintZh: '先點左邊的中文，再點右邊對應的英文。',
          pairs: [
            { a: '在學習過程中', b: 'during the learning process' },
            { a: '獨立工作', b: 'work independently' },
            { a: '建立信心', b: 'build confidence' },
            { a: '一次性的活動', b: 'a one-time event' },
            { a: '共同承擔責任', b: 'take shared responsibility' },
            { a: '協助新進員工到職', b: 'onboard a new employee' },
            { a: '把重要步驟記錄下來', b: 'document the important steps' },
            { a: '有可以參考的資料', b: 'have something to refer to' },
          ],
        },

        {
          t: 'gap',
          en: 'Finish the sentence',
          zh: '完成句子',
          items: [
            {
              text: 'She had a good attitude and ___ learn and understand our daily processes.',
              textZh: '她的態度很好，也真正努力去學會、去弄懂我們的日常作業流程。',
              options: ['made a real effort to', 'was involved in', 'had a clear understanding of'],
              answer: 0,
              why: {
                en: '“Make a real effort to” is followed by a bare verb — to learn, to understand. The other two need a noun or an -ing form after them, so neither can take “learn” directly.',
                zh: 'make a real effort to 後面接原形動詞：to learn、to understand。另外兩個後面要接名詞或 -ing，都沒辦法直接接 learn。',
              },
            },
            {
              text: 'Employee training should be an ongoing process rather than ___.',
              textZh: '員工訓練應該是一個持續的過程，而不是一次性的活動。',
              options: ['a one-time event', 'a training plan', 'the learning process'],
              answer: 0,
              why: {
                en: '“Rather than” sets up an opposite, and the opposite of an ongoing process is something that happens once and is finished. This is the sentence your whole reflection rests on.',
                zh: 'rather than 後面要放相反的東西，而「持續的過程」的相反，就是發生一次就結束的事。這正是你整篇反思立足的那一句話。',
              },
            },
            {
              text: 'We don’t expect new employees to ___ during their first week.',
              textZh: '我們不會期待新進員工在第一週就能獨立工作。',
              options: ['work independently', 'build confidence', 'refer to the SOP'],
              answer: 0,
              why: {
                en: '“During their first week” is what makes the expectation unreasonable, and working alone is the thing that is unreasonable to expect that early. Building confidence in week one is not unreasonable — it is exactly what should be happening.',
                zh: '「在第一週」正是讓這個期待不合理的地方，而在那麼早就要求獨立作業，才是不合理的那件事。第一週就開始建立信心並不奇怪——那本來就是那時候該發生的事。',
              },
            },
            {
              text: 'A clear SOP gives employees ___ when they are unsure what to do.',
              textZh: '清楚的 SOP 可以讓員工在不知道該怎麼做時，有資料可以參考。',
              options: ['something to refer to', 'a one-time event', 'shared responsibility'],
              answer: 0,
              why: {
                en: '“Refer to” is what you do with a document you consult rather than read through — you refer to an SOP, a manual, a note. The phrase is always “refer to”; the “to” cannot be dropped.',
                zh: 'refer to 用在你「查閱」而不是「從頭讀完」的文件上——你 refer to 一份 SOP、一本手冊、一則筆記。這個片語永遠是 refer to，to 不能省略。',
              },
            },
            {
              text: 'Instead of seeing training as an extra burden, I want them to ___ an investment in the team’s future.',
              textZh: '與其把訓練看成額外的負擔，我希望他們把它看成對團隊未來的投資。',
              options: ['see it as', 'see it', 'be involved in'],
              answer: 0,
              why: {
                en: 'The pattern is “see A as B” — the “as” is what turns seeing into interpreting. Without it, “see it an investment” has two objects and no grammar holding them together.',
                zh: '句型是 see A as B——那個 as 正是讓「看見」變成「詮釋」的關鍵。少了它，see it an investment 就成了兩個受詞硬擺在一起，沒有文法把它們連起來。',
              },
            },
            {
              text: 'I understand that everyone already has a heavy workload, ___ we need to take shared responsibility for supporting new employees.',
              textZh: '我理解大家的工作量已經很重了，但同時，我們必須共同承擔協助新進員工的責任。',
              options: ['but at the same time,', 'and at the same time,', 'so at the same time,'],
              answer: 0,
              why: {
                en: 'You are conceding something true and then asking for something anyway, so the joining word has to reverse direction: but. “And” would make the two sides agree, and “so” would make the heavy workload the reason for the request.',
                zh: '你先承認一件確實成立的事，然後仍然提出要求，所以連接詞必須轉向：but。用 and 會讓兩邊變成同一個方向；用 so 則會變成「因為大家很忙，所以要共同承擔」。',
              },
            },
          ],
        },

        {
          t: 'poll',
          en: 'Where do you stand?',
          zh: '你的立場是什麼？',
          hintEn: 'There is no right answer — take a side and say why.',
          hintZh: '沒有標準答案：選一邊，並說明理由。',
          items: [
            { en: 'When a new employee leaves in the first month, it is usually the system’s fault rather than the person’s.', zh: '新人在第一個月就離職，通常是制度的問題，而不是人的問題。' },
            { en: 'Team members should have a say in who gets hired.', zh: '團隊成員應該對「錄取誰」有發言權。' },
            { en: 'A manager should protect a newcomer from an impatient team, even at the cost of some conflict.', zh: '主管應該保護新人不被沒耐心的團隊消磨，即使因此產生一些衝突也一樣。' },
            { en: 'The best time to write an SOP is while you are teaching someone, not before.', zh: '寫 SOP 最好的時機是在你教人的當下，而不是在那之前。' },
          ],
        },

        {
          t: 'discuss',
          en: 'The five questions',
          zh: '五個討論題',
          items: [
            {
              en: 'Team culture — as a new manager, what did this experience teach you about the kind of team culture you want to build?',
              zh: '團隊文化——身為一位新任主管，這次經驗讓你對「你想建立什麼樣的團隊文化」有什麼體會？',
              starters: [
                { en: 'This experience taught me that a good team culture should…', zh: '這次經驗讓我明白，好的團隊文化應該……' },
                { en: 'As a manager, I want to create an environment where…', zh: '身為主管，我想創造一個……的環境。' },
                { en: 'I believe team members should feel comfortable…', zh: '我認為團隊成員應該能自在地……' },
                { en: 'I don’t want my team to…, but instead, I want them to…', zh: '我不希望我的團隊……，而是希望他們……' },
              ],
            },
            {
              en: 'Support and independence — how can you give new employees enough support while still helping them become independent?',
              zh: '支持與獨立——你要如何一方面給新人足夠的支持，一方面又幫助他們變得獨立？',
              starters: [
                { en: 'I think the key is to balance support with independence.', zh: '我認為關鍵是在支持與獨立之間取得平衡。' },
                { en: 'At the beginning, I would…', zh: '一開始，我會……' },
                { en: 'As they become more familiar with the job, I would gradually…', zh: '等他們對工作比較熟悉之後，我會逐步……' },
                { en: 'Instead of doing everything for them, we can…', zh: '與其什麼都幫他們做，我們可以……' },
              ],
            },
            {
              en: 'Experienced team members — if some of them believe “I taught you once, so you should know it”, how would you communicate your expectations to them?',
              zh: '資深成員——如果有人認為「我教過你一次了，你就該會了」，你會怎麼向他們說明你的期待？',
              starters: [
                { en: 'I would first acknowledge that…', zh: '我會先肯定一件事：……' },
                { en: 'At the same time, I would explain that…', zh: '同時，我會說明……' },
                { en: 'My expectation is that everyone should…', zh: '我的期待是每個人都應該……' },
                { en: 'Rather than expecting new employees to…, I would encourage the team to…', zh: '與其期待新人……，我會鼓勵團隊……' },
              ],
            },
            {
              en: 'Shared ownership — by involving the team in recruitment and training, what kind of responsibility do you hope they will develop?',
              zh: '共同的責任感——讓團隊參與甄選與培訓，你希望他們因此發展出什麼樣的責任感？',
              starters: [
                { en: 'By involving the team in…, I hope they will…', zh: '藉由讓團隊參與……，我希望他們會……' },
                { en: 'Instead of seeing onboarding as…, I want them to see it as…', zh: '與其把新人培訓看成……，我希望他們把它看成……' },
                { en: 'Everyone has a role to play in…', zh: '在……這件事上，每個人都有自己的角色。' },
                { en: 'This could help the team take more responsibility for…', zh: '這可以幫助團隊在……上承擔更多責任。' },
              ],
            },
            {
              en: 'One year from now — what would a successful onboarding system look like to you, and how would you know that your changes had worked?',
              zh: '一年之後——在你心中，一套成功的到職培訓制度會是什麼樣子？你要怎麼知道你的改變確實有效？',
              starters: [
                { en: 'For me, a successful onboarding system would…', zh: '對我來說，一套成功的到職培訓制度會……' },
                { en: 'Ideally, every new employee would have…', zh: '理想上，每一位新進員工都會有……' },
                { en: 'I would know the system is working if…', zh: '如果……，我就知道這套制度是有效的。' },
                { en: 'One indicator of success would be…', zh: '一個成功的指標會是……' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Homework: answer in three steps',
          zh: '作業：用三個步驟回答',
          instructionEn: 'Choose one of the five questions above and answer it in writing, in three steps: state your idea, explain why, then give an example or the action you would take. Three to five sentences is enough. Use at least three of the phrases on the tick-list, and send it on LINE — we will go over the language next time.',
          instructionZh: '從上面五個問題中選一題，用書面回答，並照三個步驟來寫：先說出你的看法，再說明理由，最後給一個例子或你會採取的行動。三到五句就夠了。請至少用到清單上的三個片語，寫完用 LINE 傳給我，下次一起檢討語言。',
          prompts: [
            { en: 'Pick the question you would least like to be asked in English.', zh: '選那個你最不希望有人用英文問你的題目。' },
            { en: 'Or answer question 5, and keep it to reread in a year.', zh: '或者回答第五題，然後留著，一年後再拿出來讀一次。' },
          ],
          checklist: [
            { en: 'during the learning process', zh: '在學習過程中' },
            { en: 'work independently', zh: '獨立工作' },
            { en: 'build confidence', zh: '建立信心' },
            { en: 'take shared responsibility for', zh: '共同承擔……的責任' },
            { en: 'develop a training plan', zh: '制定培訓計畫' },
            { en: 'have something to refer to', zh: '有可以參考的資料' },
            { en: 'continuously improve', zh: '持續改善' },
          ],
          frames: [
            { en: 'I believe ___.', zh: '我認為＿＿。' },
            { en: 'The reason is that ___.', zh: '原因是＿＿。' },
            { en: 'For example, ___. / Therefore, I would ___.', zh: '舉例來說，＿＿。／因此，我會＿＿。' },
            { en: 'I understand ___, but at the same time, we need to ___.', zh: '我理解＿＿，但同時，我們必須＿＿。' },
            { en: 'Instead of seeing ___ as ___, I want them to see it as ___.', zh: '與其把＿＿看成＿＿，我希望他們把它看成＿＿。' },
          ],
        },
      ],
    },

    {
      id: 's3',
      n: 3,
      date: '2026-11-13',
      dateEn: '13 November 2026',
      dateZh: '2026 年 11 月 13 日',
      en: 'Capable, and a good fit — not the same thing',
      zh: '有能力，和適合，不是同一件事',

      focus: [
        { en: 'Three months, reviewed', zh: '三個月的回顧' },
        { en: 'Capable vs. a good fit', zh: '有能力與適合' },
        { en: 'A beginner’s mindset', zh: '初學者心態' },
        { en: 'The next chapter', zh: '下一個階段' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'This one closes the chapter the first two sessions opened. In August you were in week two, working out where a new manager starts. Three months later the answer is written down — and so is the decision to leave.',
          zh: '這一堂課，為前兩堂課開啟的那個章節收尾。八月的時候你還在第二週，在摸索一個新主管該從哪裡開始。三個月後，答案已經寫下來了——而離開的決定，也一樣。',
        },

        {
          t: 'link',
          href: '#s1',
          en: 'Where this started',
          zh: '這一切的起點',
          noteEn: 'Session 1, back in August: the Excel files, the key account nobody else could handle, and the order of operations you set yourself — understand it, write it down, spread it across the team, then automate it. Worth rereading beside this one, because you did all four.',
          noteZh: '八月的第一堂課：滿滿的 Excel 檔、沒有第二個人接得起來的重要客戶，還有你為自己定下的順序——先弄懂、寫下來、讓知識分散到團隊，最後才自動化。值得和這一堂課對照著重看一次，因為這四件事你都做到了。',
        },

        {
          t: 'summary',
          en: 'A three-month job can be written up two ways. One is a list of things that went wrong, which explains nothing and helps nobody. The other is what you wrote: here is what I built, here is what I learned about myself, and here is why I am leaving anyway. The second version is harder to write and far more useful, because it is the only one you can carry into the next interview.',
          zh: '一份做了三個月的工作，可以有兩種寫法。一種是列出哪裡出了問題——那解釋不了什麼，對誰也沒有幫助。另一種就是你寫的這一種：這是我建立起來的東西，這是我對自己的認識，而這是為什麼我仍然選擇離開。第二種比較難寫，卻有用得多，因為那是唯一一個你能帶進下一場面試的版本。',
        },

        {
          t: 'part',
          n: 'A',
          en: 'Your revised reflection',
          zh: '修改後的反思文章',
        },

        {
          t: 'note',
          en: 'My Three-Month Journey · August – November 2026',
          zh: '我的三個月 · 2026 年 8 月至 11 月',
          bodyEn: 'What follows is your own reflection, in the revised version — your ideas and your voice, with the English made more natural and more professional. Every paragraph has a speaker beside it, because this is the text to read aloud: at B2 the point is no longer understanding it but being able to say it at speed, in an interview, without the page in front of you.',
          bodyZh: '以下是你自己的反思，修改後的版本——想法和語氣都是你的，只是把英文調整得更自然、更專業。每一段旁邊都有小喇叭，因為這是用來唸出聲的文本：到了 B2，重點已經不是看不看得懂，而是能不能在面試時流暢地說出來，而且手邊沒有這張紙。',
        },

        {
          t: 'summary',
          en: 'I made a bold decision to leave a company where I had worked for 15 years. I stepped into a completely different industry and began a new chapter filled with unfamiliar experiences and challenges.',
          zh: '我做了一個大膽的決定，離開了一間我待了十五年的公司。我踏進一個完全不同的產業，展開了一個充滿陌生經驗與挑戰的新篇章。',
        },

        {
          t: 'summary',
          en: 'During these three months, I had to learn the company’s order-processing procedures from scratch. I used AI to create SOPs and step-by-step guides, which helped me get up to speed more quickly. As a result, I was able to take over my team members’ daily responsibilities for two weeks. I also successfully recruited a strong new team member, which helped ease the pressure on our understaffed team.',
          zh: '在這三個月裡，我必須從零開始學會公司的訂單處理程序。我用 AI 製作 SOP 和步驟指南，這幫助我更快進入狀況。結果我能夠接手團隊成員的日常工作整整兩個星期。我也成功招募到一位優秀的新團隊成員，減輕了我們人手不足的團隊的壓力。',
        },

        {
          t: 'summary',
          en: 'I know I didn’t do everything perfectly, but I did my best to keep daily operations running smoothly while introducing positive changes to the team. Another achievement I’m particularly proud of was using VBA to automate the monthly customer statement process. With just one click, I could generate more than 100 statements. Even now, I feel a sense of satisfaction whenever I think about what I accomplished.',
          zh: '我知道自己並沒有把每件事都做得完美，但我盡了最大的努力，一邊維持日常營運順暢運作，一邊為團隊帶進正面的改變。另一項讓我特別自豪的成果，是用 VBA 把每月客戶對帳單的流程自動化。只要按一下，我就能產出一百多份對帳單。直到現在，每當我想起自己完成的事，仍然有一種滿足感。',
        },

        {
          t: 'summary',
          en: 'These experiences reminded me that even when I step into unfamiliar territory, I can adapt, learn quickly, and draw on my previous experience to make complicated tasks simpler and more efficient.',
          zh: '這些經驗提醒了我：即使踏進陌生的領域，我依然能夠適應、快速學習，並運用過往的經驗，把複雜的工作變得更簡單、更有效率。',
        },

        {
          t: 'summary',
          en: 'However, these three months also taught me an important lesson: being capable of doing a job well and being a good fit for an organization are not necessarily the same thing. I may have the skills and experience to perform well, but that doesn’t always mean the working environment is the right fit for me. I’ve come to realize that I don’t have to feel connected to every company I work for, nor do I need to remain in an environment where I’m unhappy simply to prove that I can adapt.',
          zh: '然而，這三個月也教會了我一件重要的事：有能力把一份工作做好，和適合一個組織，不一定是同一件事。我也許具備把事情做好的技能與經驗，但那並不代表這個工作環境就適合我。我逐漸明白，我不需要對每一間工作過的公司都有歸屬感，也不需要只為了證明自己能適應，就留在一個讓自己不快樂的環境裡。',
        },

        {
          t: 'summary',
          en: 'Looking back, I feel proud of what I achieved, but I have no regrets about my decision to leave. These three months were exhausting, but they never took away my curiosity or willingness to learn. Although I didn’t accomplish everything I had hoped to, the experience gave me a clearer understanding of myself — what matters to me, what I truly want, and the kind of life I hope to build in the future.',
          zh: '回頭看，我為自己達成的事感到驕傲，但對於離開的決定沒有任何後悔。這三個月很耗人，卻從來沒有奪走我的好奇心，也沒有奪走我想學習的意願。雖然我沒有完成原本希望達成的一切，這段經驗卻讓我對自己有了更清楚的認識——什麼對我重要、我真正想要什麼，以及我希望在未來建立什麼樣的生活。',
        },

        {
          t: 'summary',
          en: 'Next, I’ll return to the healthcare logistics industry, where I have many years of experience, and take on a new role in QA Compliance. I want to approach this next chapter with a fresh perspective. I want to let go of old assumptions without losing the valuable lessons I’ve learned throughout my career. I hope to maintain a beginner’s mindset while drawing on the judgment and experience I’ve developed as a manager.',
          zh: '接下來，我會回到我有多年經驗的醫療物流產業，擔任一個 QA Compliance 的新職位。我想以全新的觀點來面對這個新的階段。我想放下舊有的假設，但不丟掉職涯一路走來所學到的寶貴經驗。我希望保持初學者的心態，同時運用我身為主管所累積的判斷力與經驗。',
        },

        {
          t: 'summary',
          en: 'I no longer feel the need to prove my abilities by constantly pushing myself or taking responsibility for every problem. In the next stage of my career, I want to continue learning, apply my strengths, and make a meaningful contribution. At the same time, I want to create more space for my family, my personal life, and the things that truly matter to me.',
          zh: '我不再覺得有必要透過不斷逼迫自己、或承擔每一個問題，來證明自己的能力。在職涯的下一個階段，我想持續學習、發揮我的強項，並做出有意義的貢獻。同時，我也想為我的家人、我的個人生活，以及那些對我真正重要的事，留出更多空間。',
        },

        {
          t: 'summary',
          en: 'I don’t see these three months as a career failure. Instead, I see them as a courageous step toward discovering what I really want. I’m leaving with new skills, greater self-awareness, and the courage to make a different choice. I was brave enough to step outside my comfort zone, and now I have the clarity to choose my next direction with confidence.',
          zh: '我不把這三個月看成一次職涯上的失敗。相反地，我把它看成一次勇敢的跨步，朝著「弄清楚自己真正想要什麼」走去。我帶著新的技能、更深入的自我認識，以及做出不同選擇的勇氣離開。我有足夠的勇氣踏出舒適圈，而現在，我有了足夠的清晰，能夠有信心地選擇下一個方向。',
        },

        {
          t: 'note',
          en: 'Read that list again',
          zh: '把那份清單再讀一次',
          bodyEn: 'It is easy to lose, in a reflection about leaving, what the first half of it actually says. Learned the procedures from scratch. Built the SOPs. Covered the whole team for two weeks. Recruited someone. Automated a process that now runs on one click. That is not a list of attempts — it is a list of finished things, delivered in twelve weeks, in an industry you had never worked in. Say those five out loud before you say anything about fit, because an interviewer will hear whichever half you lead with.',
          bodyZh: '在一篇談離開的反思裡，很容易漏掉前半段真正說了什麼。從零開始學會流程。建立了 SOP。整整兩個星期接手整個團隊的工作。招募到一個人。把一個流程自動化，現在按一下就跑完。這不是一張「嘗試過什麼」的清單，而是一張「完成了什麼」的清單——在十二個星期內，在一個你從來沒待過的產業裡。在談「適不適合」之前，先把這五件事唸出聲，因為面試官會記得你先講的是哪一半。',
        },

        {
          t: 'quote',
          en: 'Being capable of doing a job well and being a good fit for an organization are not necessarily the same thing.',
          zh: '有能力把一份工作做好，和適合一個組織，不一定是同一件事。',
          by: 'Nikky, in her own reflection 你自己寫下的反思',
        },

        {
          t: 'note',
          en: 'The lesson underneath it',
          zh: '這句話底下的那個領悟',
          bodyEn: 'This is the sentence the whole piece turns on, and it is worth noticing what it does not say. It does not say you were not good enough, and it does not say the company was bad. It separates two things that are usually treated as one: whether you can do the work, and whether the place suits you. Once they are separate, the conclusion you reached follows cleanly — you do not have to feel connected to every company you work for, and you do not have to stay somewhere you are unhappy simply to prove that you can adapt. Adapting was never in question. You had already proved it by week three.',
          bodyZh: '這是整篇文章的軸心，而值得注意的，是它「沒有」說什麼。它沒有說你不夠好，也沒有說那間公司不好。它把兩件通常被混為一談的事分開了：你能不能做這份工作，以及這個地方適不適合你。一旦分開，你所得到的結論就順理成章——你不需要對每一間工作過的公司都有歸屬感，也不需要只為了證明自己能適應，就留在一個讓自己不快樂的環境裡。「能不能適應」從來就不是問題。那件事你在第三週就已經證明過了。',
        },

        {
          t: 'part',
          n: 'B',
          en: 'What changed in your English',
          zh: '你的英文被改了什麼',
        },

        {
          t: 'fix',
          en: 'Three real corrections',
          zh: '三個真正的訂正',
          hintEn: 'Only these three sentences were actually wrong. Tap one to see the correction — try to spot the problem yourself first.',
          hintZh: '你寫的句子裡，真正有錯的只有這三句。點一下看訂正——先自己找找看問題在哪裡。',
          items: [
            {
              wrong: 'I learned new order processes from the beginning.',
              right: 'I had to learn the company’s order-processing procedures from scratch.',
              whyEn: '“From the beginning” means starting at the start of something that has a sequence — watch the film from the beginning, read it from the beginning. “From scratch” means with nothing to build on and no prior knowledge, which is what actually happened.',
              whyZh: 'from the beginning 是「從某件有順序的事情的開頭開始」——從頭看這部電影、從頭讀一遍。from scratch 則是「毫無基礎、沒有任何先備知識地開始」，而那才是你當時真正的處境。',
            },
            {
              wrong: 'I used VBA to automate the monthly customer statements.',
              right: 'I used VBA to automate the monthly customer statement process.',
              whyEn: 'You automated the process, not the documents themselves — the statements are what the process produces. English is strict about this: you automate a process, a workflow, a report run, never the paper that comes out of it.',
              whyZh: '你自動化的是「流程」，不是那些文件本身——對帳單是流程產出的結果。英文在這裡分得很清楚：你 automate 的是一個流程、一套工作流、一次報表作業，而不是跑出來的那疊紙。',
            },
            {
              wrong: 'I want to start with a fresh mind.',
              right: 'I want to approach this next chapter with a fresh perspective.',
              whyEn: '“A fresh mind” means a rested brain — what you have after a good night’s sleep. The idea you wanted is a new way of looking at things, and the fixed phrase for that is “a fresh perspective”.',
              whyZh: 'a fresh mind 指的是「腦袋很清醒」——睡飽之後的那種狀態。你想表達的是「看事情的方式煥然一新」，而那個固定說法是 a fresh perspective。',
            },
          ],
        },

        {
          t: 'contrast',
          en: 'Correct already — and the professional version',
          zh: '本來就對了——以及更專業的說法',
          coldEn: 'What you wrote',
          coldZh: '你原本寫的',
          warmEn: 'The revised version',
          warmZh: '修改後的版本',
          hintEn: 'Nothing in the left column is a mistake. Both sides are correct English; the right-hand version is what a manager writing about her own career would reach for. Read both aloud.',
          hintZh: '左欄沒有任何一句是錯的。兩邊都是正確的英文，右欄只是一位主管在書寫自己職涯時會選用的說法。兩邊都請唸出聲。',
          items: [
            {
              caseEn: 'Hiring someone',
              caseZh: '找到人',
              cold: {
                en: 'I also hired a great new team member.',
                zh: '我也雇用了一位很好的新團隊成員。',
              },
              warm: {
                en: 'I also successfully recruited a strong new team member.',
                zh: '我也成功招募到一位優秀的新團隊成員。',
              },
              whyEn: '“Hired” was already correct. “Recruited” names the work you did — searching, interviewing, persuading — where “hired” names only the final signature, and “successfully” marks it as something achieved rather than something that happened.',
              whyZh: 'hired 本來就是對的。recruited 說出了你實際做的那些事——尋找、面試、說服；hired 只說到最後簽下去的那一刻。而 successfully 則把它標記成「被達成的事」，而不是「發生的事」。',
            },
            {
              caseEn: 'How the SOPs helped',
              caseZh: 'SOP 帶來的幫助',
              cold: {
                en: 'These helped me learn faster.',
                zh: '這些幫助我學得更快。',
              },
              warm: {
                en: 'These helped me get up to speed more quickly.',
                zh: '這些幫助我更快進入狀況。',
              },
              whyEn: '“Learn faster” is about absorbing information. “Get up to speed” is about reaching the level the job requires — it implies a standard you had to meet, which is the more impressive claim and the one that is true.',
              whyZh: 'learn faster 講的是吸收資訊的速度。get up to speed 講的是「達到這份工作要求的水準」——它隱含了一個你必須達到的標準，是比較有份量的說法，而且是事實。',
            },
            {
              caseEn: 'Capability and fit',
              caseZh: '能力與適配',
              cold: {
                en: 'Being good at a job and being a good fit for a company are two different things.',
                zh: '擅長一份工作，和適合一間公司，是兩件不同的事。',
              },
              warm: {
                en: 'Being capable of doing a job well and being a good fit for an organization are not necessarily the same thing.',
                zh: '有能力把一份工作做好，和適合一個組織，不一定是同一件事。',
              },
              whyEn: '“Two different things” says they never overlap, which is not what you mean — sometimes they do. “Not necessarily the same thing” allows for both cases, and that precision is what makes the sentence hold up when someone pushes back on it.',
              whyZh: 'two different things 的意思是「這兩者從不重疊」，而那不是你要說的——有時候它們是重疊的。not necessarily the same thing 把兩種情況都容納進來，而正是這份精準，讓這句話在被人反問時站得住腳。',
            },
            {
              caseEn: 'Staying curious without starting over',
              caseZh: '保持好奇，但不必從頭來過',
              cold: {
                en: 'I want to keep an open mind, like someone learning something new.',
                zh: '我想保持開放的心態，像一個正在學新東西的人。',
              },
              warm: {
                en: 'I hope to maintain a beginner’s mindset while drawing on the judgment and experience I’ve developed as a manager.',
                zh: '我希望保持初學者的心態，同時運用我身為主管所累積的判斷力與經驗。',
              },
              whyEn: 'The simile needed a name, and “a beginner’s mindset” is it. The second half is the part worth adding: without it, the sentence sounds like you are throwing twenty years away, which is the opposite of the plan.',
              whyZh: '那個比喻需要一個名字，而 a beginner’s mindset 就是。真正值得補上的是後半句：少了它，這句話聽起來像是你要把二十年的累積丟掉，而那正好和你的計畫相反。',
            },
            {
              caseEn: 'Letting go of the need to prove it',
              caseZh: '放下證明自己的需要',
              cold: {
                en: 'I no longer need to rush to prove how capable I am.',
                zh: '我不再需要急著證明自己有多有能力。',
              },
              warm: {
                en: 'I no longer feel the need to prove my abilities by constantly pushing myself.',
                zh: '我不再覺得有必要透過不斷逼迫自己，來證明自己的能力。',
              },
              whyEn: '“I no longer need to” describes a fact about the world. “I no longer feel the need to” describes a change in you — and since nothing about the world changed, the second one is the accurate report.',
              whyZh: 'I no longer need to 描述的是外在世界的事實。I no longer feel the need to 描述的是你內在的轉變——而既然外在世界什麼都沒變，第二句才是準確的陳述。',
            },
            {
              caseEn: 'Naming the three months',
              caseZh: '為這三個月定性',
              cold: {
                en: 'These three months were not a failure in my career.',
                zh: '這三個月不是我職涯中的失敗。',
              },
              warm: {
                en: 'I don’t see these three months as a career failure.',
                zh: '我不把這三個月看成一次職涯上的失敗。',
              },
              whyEn: 'The first version argues with an accusation nobody made. The second says how you choose to read it, which is both stronger and harder to contradict — and it sets up the sentence that follows: I see them as a courageous step.',
              whyZh: '第一種說法是在反駁一個根本沒有人提出的指控。第二種說的是「你選擇怎麼看它」，既更有力，也更難被反駁——而且它正好接上了後面那一句：我把它看成勇敢的一步。',
            },
          ],
        },

        {
          t: 'fix',
          en: 'Four sentences from the recording',
          zh: '錄音裡的四句話',
          hintEn: 'These are from the conversation itself, not from the handout — what you actually said while you were thinking out loud. Tap one to see the version to use when the thinking is already done.',
          hintZh: '這四句來自課堂的對話本身，不是講義——是你一邊思考、一邊說出來的句子。點一下，看看「想清楚之後」該用的說法。',
          items: [
            {
              wrong: 'In my mind, it’s very — there are lots of things. So it’s hard for me to organize it.',
              right: 'I had a lot on my mind, so it was hard to organize my thoughts.',
              whyEn: '“I have a lot on my mind” is the fixed phrase for a head that is too full, and “organize my thoughts” names what you were trying to do. “Organize it” leaves the listener looking for the thing — files? a folder? — when what you meant was the thinking.',
              whyZh: 'I have a lot on my mind 是「腦袋裡塞了太多事」的固定說法，而 organize my thoughts 說出了你當時真正在做的事。organize it 會讓聽的人去找那個「它」——檔案？資料夾？——但你指的其實是「想法」。',
            },
            {
              wrong: 'So it looks, yeah, really like a flashback in a movie.',
              right: 'It felt like a flashback in a movie.',
              whyEn: 'The image was yours and it was a good one — keep it. But a memory is something you feel, not something you look at, so “it felt like” is the verb. “It looks like” would describe how it appeared to somebody else.',
              whyZh: '這個比喻是你自己想到的，而且很好——請留著。只是回憶是「感覺到的」，不是「看到的」，所以動詞要用 it felt like。it looks like 會變成在描述「別人看起來覺得怎樣」。',
            },
            {
              wrong: 'Even though the title is the same, it’s the same as manager, but the package, the job grade is totally different.',
              right: 'I’ll still have the same title, but my job grade will be higher, and my responsibilities will be broader.',
              whyEn: 'The content was right; the sentence just repeated itself while you searched for the words. Say the same part once, then say what changed — and say which way it changed. “Totally different” tells me there is a difference but not that it is an improvement, which is the whole point.',
              whyZh: '內容是對的，只是你在找字的時候，句子重複了自己。相同的部分說一次，然後說「改變的是什麼」——而且要說清楚是往哪個方向改變。totally different 只告訴我「不一樣」，沒告訴我「變好了」，而那才是重點。',
            },
            {
              wrong: 'That’s why all the process is very smooth and very quickly confirmed. Get everything is done in within 2 weeks.',
              right: 'The whole process went smoothly, and everything was finalized within two weeks.',
              whyEn: 'Three things. “The whole process”, not “all the process”. A process “goes smoothly” — the adverb does the work, so you do not need “is very smooth”. And “in within” is two prepositions where one will do: within two weeks.',
              whyZh: '三件事。要說 the whole process，不是 all the process。流程是 goes smoothly——用副詞就夠了，不需要 is very smooth。而 in within 是把兩個介系詞疊在一起，只要一個就好：within two weeks。',
            },
          ],
        },

        {
          t: 'part',
          n: 'C',
          en: 'The language, card by card',
          zh: '語言，一張一張看',
        },

        {
          t: 'phrases',
          en: 'Three months of work',
          zh: '三個月的工作',
          items: [
            {
              en: 'learn something from scratch',
              zh: '從零開始學習某件事',
              eg: 'I had to learn the entire compliance process from scratch when I joined the company.',
              egZh: '我進公司時，必須從零開始學會整套合規流程。',
            },
            {
              en: 'order-processing procedures',
              zh: '訂單處理程序',
              eg: 'The order-processing procedures existed, but they were not written down anywhere.',
              egZh: '訂單處理程序是存在的，只是沒有被寫在任何地方。',
            },
            {
              en: 'get up to speed',
              zh: '快速進入狀況',
              eg: 'My colleagues helped me get up to speed during my first month.',
              egZh: '同事們在我的第一個月裡幫助我快速進入狀況。',
            },
            {
              en: 'take over someone’s responsibilities',
              zh: '接手某人的職責',
              eg: 'I was able to take over my team members’ daily responsibilities for two weeks.',
              egZh: '我能夠接手團隊成員的日常工作整整兩個星期。',
            },
            {
              en: 'recruit a team member',
              zh: '招募團隊成員',
              eg: 'I successfully recruited a strong new team member.',
              egZh: '我成功招募到一位優秀的新團隊成員。',
            },
            {
              en: 'an understaffed team',
              zh: '人手不足的團隊',
              eg: 'One more person made a real difference to an understaffed team.',
              egZh: '多一個人，對一個人手不足的團隊來說差別很大。',
            },
            {
              en: 'ease the pressure on someone',
              zh: '減輕某人的壓力',
              eg: 'Hiring her eased the pressure on the rest of the team almost immediately.',
              egZh: '她到職之後，團隊其他人的壓力幾乎立刻就減輕了。',
            },
            {
              en: 'automate a process',
              zh: '將流程自動化',
              eg: 'We automated the reporting process and significantly reduced manual work.',
              egZh: '我們把報表流程自動化，大幅減少了人工作業。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Growth, and career decisions',
          zh: '成長，與職涯決定',
          items: [
            {
              en: 'be capable of doing something',
              zh: '有能力做某事',
              eg: 'She is more than capable of running the department on her own.',
              egZh: '她完全有能力獨自管理這個部門。',
            },
            {
              en: 'be a good fit for something',
              zh: '適合某個職位或組織',
              eg: 'The role suited my skills, but I was not a good fit for the culture.',
              egZh: '這個職位很符合我的能力，但我並不適合那裡的文化。',
            },
            {
              en: 'not necessarily',
              zh: '不一定',
              eg: 'A longer interview process does not necessarily mean a better decision.',
              egZh: '面試流程拖得比較久，不一定代表做出了比較好的決定。',
            },
            {
              en: 'approach something with a fresh perspective',
              zh: '以全新的觀點面對某件事',
              eg: 'After changing jobs, I wanted to approach my new responsibilities with a fresh perspective.',
              egZh: '換了工作之後，我想用全新的觀點來面對新的職責。',
            },
            {
              en: 'a new chapter',
              zh: '人生或職涯的新篇章',
              eg: 'I am treating this as a new chapter rather than a continuation of the last one.',
              egZh: '我把這件事當成一個新的篇章，而不是上一個篇章的延續。',
            },
            {
              en: 'maintain a beginner’s mindset',
              zh: '保持初學者的心態',
              eg: 'Even in a familiar industry, I want to maintain a beginner’s mindset.',
              egZh: '即使回到熟悉的產業，我仍然想保持初學者的心態。',
            },
            {
              en: 'draw on your experience',
              zh: '運用過往的經驗',
              eg: 'I can draw on fifteen years of experience without assuming it all still applies.',
              egZh: '我可以運用十五年的經驗，但不假設它們全部都還適用。',
            },
            {
              en: 'let go of old assumptions',
              zh: '放下舊有的假設',
              eg: 'The hardest part of a new role is letting go of old assumptions.',
              egZh: '一個新職位最難的部分，是放下舊有的假設。',
            },
            {
              en: 'feel the need to do something',
              zh: '覺得有必要做某事',
              eg: 'I no longer feel the need to answer every message within the hour.',
              egZh: '我不再覺得有必要在一小時內回覆每一則訊息。',
            },
            {
              en: 'see A as B',
              zh: '把 A 看成 B',
              eg: 'I don’t see changing careers as a setback. I see it as an opportunity to grow.',
              egZh: '我不把轉換職涯看成退步，我把它看成成長的機會。',
            },
            {
              en: 'greater self-awareness',
              zh: '更深入的自我認識',
              eg: 'I left with new skills and greater self-awareness.',
              egZh: '我帶著新的技能和更深入的自我認識離開。',
            },
            {
              en: 'step outside your comfort zone',
              zh: '踏出舒適圈',
              eg: 'I was brave enough to step outside my comfort zone, and I would do it again.',
              egZh: '我有足夠的勇氣踏出舒適圈，而且我還會再做一次。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Five sentence patterns',
          zh: '五個實用句型',
          items: [
            {
              en: 'I used to believe that…, but now I realize that…',
              zh: '我過去相信……，但現在我了解到……',
              eg: 'I used to believe that being a good manager meant solving every problem, but now I realize that empowering others is equally important.',
              egZh: '我過去相信，當個好主管就是要解決每一個問題；但現在我了解到，讓別人有能力去做，同樣重要。',
            },
            {
              en: 'Although I didn’t…, I managed to…',
              zh: '雖然我沒有……，但我成功做到……',
              eg: 'Although I didn’t achieve everything I planned, I managed to improve several important processes.',
              egZh: '雖然我沒有達成原本計畫的每一件事，但我成功改善了幾個重要的流程。',
            },
            {
              en: 'This experience taught me that…',
              zh: '這段經驗教會我……',
              eg: 'This experience taught me that professional success is not just about performance but also about finding the right environment.',
              egZh: '這段經驗教會我，職涯上的成功不只關乎表現，也關乎找到對的環境。',
            },
            {
              en: 'I no longer feel the need to…',
              zh: '我不再覺得有必要……',
              eg: 'I no longer feel the need to take responsibility for every problem to prove my value.',
              egZh: '我不再覺得有必要承擔每一個問題，來證明自己的價值。',
            },
            {
              en: 'Moving forward, I want to… while…',
              zh: '展望未來，我希望……，同時……',
              eg: 'Moving forward, I want to continue developing professionally while maintaining a healthier work-life balance.',
              egZh: '展望未來，我希望在專業上持續成長，同時維持更健康的工作與生活平衡。',
            },
          ],
        },

        {
          t: 'part',
          n: 'D',
          en: 'What stands out, and what to push further',
          zh: '亮點，以及還能再推進的地方',
        },

        {
          t: 'note',
          en: 'What stands out',
          zh: '你的反思亮點',
          bodyEn: 'Three things, and they are worth being able to say about yourself in an interview. Adaptability: you entered an unfamiliar industry and made a measurable difference through process improvement, automation and recruitment. Self-awareness: you can see that performing well does not automatically make an organisation the right long-term fit. And leadership maturity: you are separating your professional value from the need to solve every problem yourself — which is the shift that took up most of session 1 and most of session 2, now stated as something you have actually done.',
          bodyZh: '有三件事，而且這三件事值得你在面試時有能力說出口。適應能力：你進入一個陌生的產業，並且透過流程改善、自動化與招募，做出可衡量的改變。自我認識：你看得出來，表現好，並不會自動讓一個組織成為長期適合你的地方。還有領導的成熟度：你正在把「自己的專業價值」和「非得親自解決每一個問題不可」分開——而這正是第一堂課和第二堂課花了最多時間談的那個轉變，現在則成了一件你確實做到的事。',
        },

        {
          t: 'note',
          en: 'The one thing to push further',
          zh: '還可以再推進的一件事',
          bodyEn: '“It wasn’t the right fit” is true, and it is also where the story stops being convincing. Your decision may be entirely reasonable, but a listener cannot tell that from the phrase alone — it is the sentence someone says when they do not want to explain. The work is to name the specific parts of the environment that did not match your values: the pace, the way decisions were made, the communication style, how much of the week went on things nobody had decided were important. Two or three concrete examples turn a vague verdict into a clear, convincing explanation, and they are exactly what you will be asked for in the next interview.',
          bodyZh: '「不適合」是真的，但故事也就在這裡失去了說服力。你的決定可能完全合理，然而光憑這四個字，聽的人無從判斷——那正是一個人不想解釋時會說的句子。該做的功課，是具體說出環境裡哪些部分與你的價值觀不符：節奏、決策的方式、溝通的風格、一週裡有多少時間花在沒有人真正決定它重要的事情上。兩、三個具體的例子，就能把一個含糊的結論變成清楚而有說服力的說明——而那正是下一場面試會問你的東西。',
        },

        {
          t: 'part',
          n: 'E',
          en: 'Practice',
          zh: '練習',
        },

        {
          t: 'match',
          en: 'Match the phrase',
          zh: '配對片語',
          hintEn: 'Click the Chinese on the left, then its English partner on the right.',
          hintZh: '先點左邊的中文，再點右邊對應的英文。',
          pairs: [
            { a: '從零開始學習', b: 'learn something from scratch' },
            { a: '快速進入狀況', b: 'get up to speed' },
            { a: '適合某個組織', b: 'be a good fit for' },
            { a: '不一定', b: 'not necessarily' },
            { a: '保持初學者的心態', b: 'maintain a beginner’s mindset' },
            { a: '運用過往的經驗', b: 'draw on your experience' },
            { a: '踏出舒適圈', b: 'step outside your comfort zone' },
            { a: '更深入的自我認識', b: 'greater self-awareness' },
          ],
        },

        {
          t: 'gap',
          en: 'Finish the sentence',
          zh: '完成句子',
          items: [
            {
              text: 'Nothing was written down, so I had to learn the order-processing procedures ___.',
              textZh: '什麼都沒有被寫下來，所以我必須從零開始學會訂單處理程序。',
              options: ['from scratch', 'from the beginning', 'from now on'],
              answer: 0,
              why: {
                en: '“Nothing was written down” is what makes it from scratch: there was nothing to build on. “From the beginning” would only mean you started at step one of something that already existed.',
                zh: '「什麼都沒有被寫下來」正是 from scratch 的意思：沒有任何東西可以作為基礎。from the beginning 只會表示你從一個已經存在的流程的第一步開始做起。',
              },
            },
            {
              text: 'Being capable of doing a job well and being a good fit for an organization are ___ the same thing.',
              textZh: '有能力把一份工作做好，和適合一個組織，不一定是同一件事。',
              options: ['not necessarily', 'not ever', 'not quite'],
              answer: 0,
              why: {
                en: 'Sometimes they are the same thing, and sometimes they are not — which is exactly what “not necessarily” allows. “Not ever” would claim they never overlap, and “not quite” would say they almost do.',
                zh: '有時候它們是同一件事，有時候不是——而這正是 not necessarily 所容許的。not ever 等於宣稱兩者從不重疊；not quite 則是說「幾乎是，但差一點」。',
              },
            },
            {
              text: 'I want to ___ this next chapter with a fresh perspective.',
              textZh: '我想以全新的觀點面對下一個階段。',
              options: ['approach', 'start', 'open'],
              answer: 0,
              why: {
                en: '“Approach something with…” is the pattern for the attitude you bring to a thing. You can start a chapter, but you cannot start it with a perspective — the preposition has nowhere to attach.',
                zh: 'approach something with… 是用來講「你帶著什麼態度去面對某件事」的句型。你可以 start a chapter，但不能 start it with a perspective——那個介系詞沒有地方可以掛。',
              },
            },
            {
              text: 'I hope to maintain a beginner’s mindset while ___ the judgment I’ve developed as a manager.',
              textZh: '我希望保持初學者的心態，同時運用我身為主管所累積的判斷力。',
              options: ['drawing on', 'drawing up', 'drawing out'],
              answer: 0,
              why: {
                en: '“Draw on” is to make use of something you already have — experience, savings, a contact. “Draw up” is to write something formally, and “draw out” is to make something last longer.',
                zh: 'draw on 是「運用你已經擁有的東西」——經驗、存款、人脈。draw up 是正式地擬定、草擬，draw out 則是把某件事拉長。',
              },
            },
            {
              text: 'I don’t see these three months ___ a career failure. I see them as a courageous step.',
              textZh: '我不把這三個月看成一次職涯上的失敗，我把它看成勇敢的一步。',
              options: ['as', 'like', 'for'],
              answer: 0,
              why: {
                en: 'The pattern is “see A as B”. “Like” would be a comparison — it resembles a failure — and “for” would mean mistaking one thing for another, which is a different claim again.',
                zh: '句型是 see A as B。like 會變成比較——「它像是一次失敗」；for 則是「把某樣東西誤認成另一樣」，又是另一回事了。',
              },
            },
            {
              text: 'I no longer ___ prove my abilities by constantly pushing myself.',
              textZh: '我不再覺得有必要透過不斷逼迫自己，來證明自己的能力。',
              options: ['feel the need to', 'need to', 'have to'],
              answer: 0,
              why: {
                en: 'Nothing outside you changed — the job still has its demands. What changed is how you feel about them, and only the first option reports that. The other two describe the world instead of you.',
                zh: '你外在的世界什麼都沒變——工作該有的要求還是在。改變的是你對它的感受，而只有第一個選項說出了這一點。另外兩個描述的是世界，不是你。',
              },
            },
          ],
        },

        {
          t: 'poll',
          en: 'Where do you stand?',
          zh: '你的立場是什麼？',
          hintEn: 'There is no right answer — take a side and say why.',
          hintZh: '沒有標準答案：選一邊，並說明理由。',
          items: [
            { en: 'Leaving after three months says more about the fit than about the person.', zh: '三個月就離開，說明的是適配問題，而不是這個人的問題。' },
            { en: 'You should be able to explain exactly why an environment did not suit you, not only that it did not.', zh: '你應該能具體說出一個環境為什麼不適合你，而不只是說它不適合。' },
            { en: 'Returning to an industry you already know is a step backwards.', zh: '回到一個你已經熟悉的產業，是一種退步。' },
            { en: 'A manager who solves every problem personally is doing the job badly, not well.', zh: '一個親自解決每個問題的主管，是把工作做差了，而不是做好了。' },
          ],
        },

        {
          t: 'part',
          n: 'F',
          en: 'Speaking',
          zh: '口說',
        },

        {
          t: 'discuss',
          en: 'Speaking practice',
          zh: '口說練習',
          items: [
            {
              en: 'Redefining professional success — how has your definition of professional success changed over these three months? Which matters more to you now, achievements or personal growth?',
              zh: '重新定義職涯成功——這三個月下來，你對「職涯成功」的定義有什麼改變？現在對你來說，成就和個人成長，哪一個更重要？',
              starters: [
                { en: 'Looking back, I’ve realized that…', zh: '回顧過去，我了解到……' },
                { en: 'I used to believe that…, but now I realize that…', zh: '我過去相信……，但現在我了解到……' },
                { en: 'What matters more to me now is…', zh: '現在對我來說更重要的是……' },
              ],
            },
            {
              en: 'Understanding organisational fit — you wrote that being capable and being a good fit are not necessarily the same thing. What specific experiences made you realise that?',
              zh: '了解組織適配度——你寫下「有能力」和「適合」不一定是同一件事。是哪些具體的經驗讓你有這樣的體會？',
              starters: [
                { en: 'The clearest example was when…', zh: '最清楚的一個例子，是當……的時候。' },
                { en: 'The main reason is that…', zh: '主要原因是……' },
                { en: 'The three things I will look for next time are…', zh: '下一次我會看的三件事是……' },
              ],
            },
            {
              en: 'Changing your mindset at work — you no longer feel the need to take responsibility for every problem. How will you put that into practice in the new role?',
              zh: '改變工作思維——你不再覺得需要承擔每一個問題。在新職位上，你打算如何實踐這個想法？',
              starters: [
                { en: 'Moving forward, I plan to…', zh: '展望未來，我計畫……' },
                { en: 'I would decide based on whether…', zh: '我會依據……來判斷。' },
                { en: 'The problems I would hand over are the ones that…', zh: '我會交出去的，是那些……的問題。' },
              ],
            },
            {
              en: 'Experience and a beginner’s mindset — going back into an industry you know well, how will you balance the two? Which old assumptions might you need to let go of?',
              zh: '經驗與初學者心態——回到一個你很熟悉的產業，你會如何平衡這兩者？有哪些舊的假設，可能需要放下？',
              starters: [
                { en: 'I can draw on my experience without assuming that…', zh: '我可以運用我的經驗，但不假設……' },
                { en: 'One assumption I will need to let go of is…', zh: '有一個我需要放下的假設是……' },
                { en: 'The industry has changed most in…', zh: '這個產業改變最多的地方是……' },
              ],
            },
            {
              en: 'Designing the next chapter — a year from now, what would make you feel that leaving and taking this new role was the right decision?',
              zh: '規劃下一階段——一年之後，什麼會讓你覺得「離開、接下這個新職位」是正確的決定？',
              starters: [
                { en: 'I would know it was the right decision if…', zh: '如果……，我就知道這是正確的決定。' },
                { en: 'One indicator of success would be…', zh: '一個成功的指標會是……' },
                { en: 'Moving forward, I want to… while…', zh: '展望未來，我希望……，同時……' },
              ],
            },
            {
              en: 'Bringing your skills forward — which skill from these three months, such as building SOPs with AI or automating a process with VBA, do you most want to take into the new role, and how will you use it?',
              zh: '帶著技能向前走——這三個月學到的哪項技能（例如用 AI 建立 SOP，或用 VBA 把流程自動化），是你最想帶進新職位的？你會怎麼運用它？',
              starters: [
                { en: 'The skill I most want to bring with me is…', zh: '我最想帶著走的那項技能是……' },
                { en: 'In a compliance role, that would be useful for…', zh: '在合規的工作裡，那會很適合用來……' },
                { en: 'The first thing I would try is…', zh: '我會先試的第一件事是……' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Homework: sixty to ninety seconds',
          zh: '作業：六十到九十秒',
          instructionEn: 'Pick one of the six questions above and record yourself answering it, out loud, in sixty to ninety seconds. Use the three-step structure — reflection, reason, future action — and at least three phrases from the tick-list. Send the recording on LINE. If you pick question two, take the note above seriously and name two specific things about the environment rather than saying it was not the right fit.',
          instructionZh: '從上面六個問題中選一題，錄下自己回答的聲音，說六十到九十秒。請使用三步驟結構——反思、原因、未來行動——並至少用到清單上的三個片語。錄好用 LINE 傳給我。如果你選第二題，請認真看待上面那則提醒：具體說出環境裡的兩件事，而不要只說「不適合」。',
          prompts: [
            { en: 'Answer it as you would in an interview next month.', zh: '就當成下個月面試時會被問到那樣回答。' },
            { en: 'Or answer question five, and keep it to listen to again in a year.', zh: '或者回答第五題，然後留著，一年後再聽一次。' },
          ],
          checklist: [
            { en: 'learn something from scratch', zh: '從零開始學習' },
            { en: 'get up to speed', zh: '快速進入狀況' },
            { en: 'be a good fit for', zh: '適合某個組織' },
            { en: 'not necessarily', zh: '不一定' },
            { en: 'maintain a beginner’s mindset', zh: '保持初學者的心態' },
            { en: 'draw on your experience', zh: '運用過往的經驗' },
            { en: 'see A as B', zh: '把 A 看成 B' },
            { en: 'step outside your comfort zone', zh: '踏出舒適圈' },
          ],
          frames: [
            { en: 'Looking back, I’ve realized that ___.', zh: '回顧過去，我了解到＿＿。' },
            { en: 'The main reason is that ___.', zh: '主要原因是＿＿。' },
            { en: 'Moving forward, I plan to ___.', zh: '展望未來，我計畫＿＿。' },
            { en: 'Although I didn’t ___, I managed to ___.', zh: '雖然我沒有＿＿，但我成功做到＿＿。' },
            { en: 'This experience taught me that ___.', zh: '這段經驗教會我＿＿。' },
          ],
        },
      ],
    },
    {
      id: 's4',
      n: 4,
      date: '2026-12-04',
      dateEn: '4 December 2026',
      dateZh: '2026 年 12 月 4 日',
      en: 'The bridge between the floor and the audit',
      zh: '現場與稽核之間的那座橋',

      focus: [
        { en: 'A familiar place, unfamiliar work', zh: '熟悉的地方，不熟悉的工作' },
        { en: 'Quality and compliance', zh: '品質與合規' },
        { en: 'Rebuilding a team', zh: '團隊重組' },
        { en: 'From blueprint to practice', zh: '從藍圖到落地' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'Three weeks into the new role, and the shape of it is already clear: the place is familiar, the work is not. You are between the people on the warehouse floor and the people who audit them, and neither side describes the same situation the same way.',
          zh: '新職位上了三個星期，形狀已經清楚了：地方是熟悉的，工作不是。你站在倉儲現場的同仁和稽核人員之間，而這兩邊，描述同一件事的方式並不相同。',
        },

        {
          t: 'link',
          href: '#s3',
          en: 'What you wrote three weeks ago',
          zh: '三個星期前你寫下的東西',
          noteEn: 'Session 3 ended with a plan: go back to an industry you know, take a role in quality compliance, and keep a beginner’s mindset while using the judgment you already have. This session is the first report on how that is going — so it is worth reading the last two paragraphs of your reflection beside it.',
          noteZh: '第三堂課結束時留下了一個計畫：回到一個你熟悉的產業、接下一個品質合規的職位，並且在運用既有判斷力的同時，保持初學者的心態。這一堂課是這個計畫的第一份進度報告——所以值得把你那篇反思的最後兩段，拿來對照著讀。',
        },

        {
          t: 'summary',
          en: 'Returning to a company you know takes one problem off the table and puts a different one on it. You do not have to learn who decides what, or where anything is kept. But you do have to learn a job nobody there has seen you do, in front of people who remember you doing a different one — and that is a harder position than being new, not an easier one.',
          zh: '回到一間你熟悉的公司，拿走了一個問題，卻放上了另一個。你不必再學誰決定什麼、東西放在哪裡。但你得在一群記得你做另一份工作的人面前，學一份他們沒看過你做的工作——而那個位置，比「全新的人」更難，不是更簡單。',
        },

        {
          t: 'part',
          n: 'A',
          en: 'What we talked about',
          zh: '這次談了什麼',
        },

        {
          t: 'note',
          en: 'A familiar company, unfamiliar work',
          zh: '熟悉的公司，不熟悉的工作',
          bodyEn: 'Two kinds of learning are running at once. One is re-entry: the company, the products, the business you already half-know. The other is new ground — quality management on the warehouse floor, and the audits that check it. You described your own role as a bridge between the floor and the auditors, and you put the steps in the right order: first understand how each side sees the same thing, then help them talk about it. Not translate, and not take sides. Understand first.',
          bodyZh: '有兩種學習同時在進行。一種是「重新進入」：公司、產品、你已經半熟悉的業務。另一種是全新的領域——倉儲現場的品質管理，以及檢查它的稽核。你把自己的角色形容成現場和稽核之間的一座橋，而你把步驟排對了：先理解雙方怎麼看同一件事，再協助他們對話。不是去翻譯，也不是去選邊。先理解。',
        },

        {
          t: 'note',
          en: 'The blueprint, and then the conversations',
          zh: '先有藍圖，再有一場一場的談話',
          bodyEn: 'The customer-service team is going through turnover and a redivision of duties. You used AI the way it is actually useful: you poured in scattered information, used it to work out what the real problem was, and came out with a blueprint for the reorganisation. Then you started the part no tool can do for you — talking to each person about how it gets put into practice. The blueprint is the easy half. The sequence matters, though: a plan you can draw is a plan you can explain, and a plan you cannot explain never goes live.',
          bodyZh: '客服團隊正在經歷人員異動和重新分工。你用 AI 的方式，正是它真正有用的方式：把零散的資訊丟進去，靠它釐清真正的問題是什麼，然後產出一份重組的藍圖。接著你開始做那件沒有任何工具能替你做的事——和每一個人談，這件事要怎麼落地。藍圖是比較容易的那一半。不過順序很重要：畫得出來的計畫，才解釋得出來；解釋不出來的計畫，永遠不會上線。',
        },

        {
          t: 'quote',
          en: 'I can act as a bridge between the warehouse team and the auditors.',
          zh: '我可以成為倉儲團隊和稽核人員之間的一座橋。',
          by: 'Nikky, on the new role 談新職位時所說',
        },

        {
          t: 'note',
          en: 'The old experience is not in the way',
          zh: '舊的經驗不是阻礙',
          bodyEn: 'Communication, collaboration, problem-solving, adaptability — in session 1 these were four separate things you were working on. Here they compound: you can hear what the floor means, you can hear what the auditor means, and you can get the two into one room because you have done both kinds of job. We also tried something in class: one set of material, produced in two versions — one for the quality team, one for the people on the floor. That was a demonstration, not a decision; whether it is worth doing for real is your call once you know how each side reads.',
          bodyZh: '溝通、協作、解決問題、適應力——在第一堂課裡，這是你分別在處理的四件事。到了這裡，它們互相加乘：你聽得懂現場在說什麼，也聽得懂稽核在說什麼，而你能把兩邊放進同一個房間，因為這兩種工作你都做過。課堂上我們也試了一件事：同一份教材，做成兩個版本——一個給品質團隊，一個給現場的同仁。那是示範，不是決定；真的要不要這樣做，等你更清楚兩邊各自怎麼讀之後，由你判斷。',
        },

        {
          t: 'part',
          n: 'B',
          en: 'Six sentences from the recording',
          zh: '錄音裡的六句話',
        },

        {
          t: 'fix',
          en: 'What you said, and the version to keep',
          zh: '你說的話，以及值得留下的版本',
          hintEn: 'All six are sentences you said while you were working the idea out, which is exactly when English gets loose. Tap one to see the tidy version — read the correction aloud twice, because speed is the only thing that fixes a spoken habit.',
          hintZh: '這六句都是你在「把想法想出來」的過程中說的，而那正是英文最容易鬆掉的時刻。點一下看整理過的版本——訂正請唸出聲兩次，因為口語習慣只能靠流暢度改掉。',
          items: [
            {
              wrong: 'What I can feel is I treat my job, I can feel that it’s a new mindset of myself.',
              right: 'I can tell I’m approaching my work with a different mindset now.',
              whyEn: '“I can feel that…” is for physical sensation or strong emotion; for noticing something about yourself, English says “I can tell”. And a mindset is something you approach work with, not something you have “of yourself”.',
              whyZh: 'I can feel that… 用在身體的感受或強烈的情緒上；要說「我察覺到自己有某種變化」，英文會說 I can tell。另外，mindset 是你「帶著它去面對工作」，不是 of myself 那樣擁有的東西。',
            },
            {
              wrong: 'There are a lot of information.',
              right: 'There’s a lot of information to take in.',
              whyEn: '“Information” is uncountable in English, so it takes “is”, never “are” — a lot of information, much information, a piece of information. And “to take in” adds what you actually meant: not that it exists, but that it has to go into your head.',
              whyZh: 'information 在英文裡是不可數名詞，所以要配 is，絕不用 are——a lot of information、much information、a piece of information。而 to take in 補上了你真正想說的：不是「資訊存在」，而是「這些都得進到你的腦袋裡」。',
            },
            {
              wrong: 'I look back, I look back, the previous I stayed here, when I seen things in that way, and now I see, look at the same thing in this way.',
              right: 'When I look back on my first time at the company, I realize I see the same things differently now.',
              whyEn: 'The thought is a good one and it survived three restarts. Two fixes make it land: “look back on” something, and “my first time at the company” for the earlier period. Then say the comparison once — I see the same things differently now — instead of building it twice.',
              whyZh: '這個想法很好，而且撐過了三次重新開始。兩個修正就能讓它落地：look back on something，以及用 my first time at the company 來指前一段時期。然後把比較說一次——I see the same things differently now——而不要搭兩遍。',
            },
            {
              wrong: 'Communicate bridge between these two, between two of these.',
              right: 'I can act as a bridge between the warehouse team and the auditors.',
              whyEn: '“Bridge” is the noun you wanted, and the verb that goes with it is “act as” or “serve as” — not “communicate”. Then name the two sides. “These two” is clear to you because you can see them; the listener cannot.',
              whyZh: 'bridge 是你要的那個名詞，而搭配它的動詞是 act as 或 serve as，不是 communicate。接著要把兩邊指名出來。these two 對你來說很清楚，因為你看得見它們；聽的人看不見。',
            },
            {
              wrong: 'Can you summary, can you summary, this two week, for my…',
              right: 'Could you summarize the past two weeks for me?',
              whyEn: '“Summary” is the noun, “summarize” is the verb — the one you need after “Could you”. And it is “the past two weeks”, plural, because there are two of them.',
              whyZh: 'summary 是名詞，summarize 是動詞——在 Could you 後面要用的是動詞。另外要說 the past two weeks，用複數，因為有兩個星期。',
            },
            {
              wrong: 'So, right now, I have a blueprint, I have a plan of… make the blueprint go live.',
              right: 'I now have a blueprint for the reorganization, and I’m starting to put it into practice.',
              whyEn: '“A blueprint for something”, not “of”. “Go live” was a good instinct — it is real business English — but it belongs to systems and services: the new system goes live on Monday. A plan you put into practice, or roll out.',
              whyZh: '要說 a blueprint for something，不是 of。go live 的直覺很好——那是真正的商業英文——但它屬於系統和服務：the new system goes live on Monday。計畫則是 put into practice，或是 roll out。',
            },
          ],
        },

        {
          t: 'part',
          n: 'C',
          en: 'The language, card by card',
          zh: '語言，一張一張看',
        },

        {
          t: 'phrases',
          en: 'Quality, compliance and the audit',
          zh: '品質、合規與稽核',
          items: [
            {
              en: 'quality compliance',
              zh: '品質合規',
              eg: 'My new role covers quality compliance as well as team management.',
              egZh: '我的新職位除了團隊管理，還涵蓋品質合規。',
            },
            {
              en: 'on the warehouse floor',
              zh: '在倉儲現場',
              eg: 'The procedure looks simple on paper, but it is harder on the warehouse floor.',
              egZh: '這個程序寫在紙上看起來很簡單，但在倉儲現場要難得多。',
            },
            {
              en: 'an internal audit',
              zh: '內部稽核',
              eg: 'We have an internal audit in March, so I need the records in order before then.',
              egZh: '我們三月有一次內部稽核，所以在那之前我需要把紀錄整理好。',
            },
            {
              en: 'act as a bridge between A and B',
              zh: '成為 A 與 B 之間的橋樑',
              eg: 'Part of my job is to act as a bridge between the floor and the auditors.',
              egZh: '我工作的一部分，是成為現場和稽核人員之間的橋樑。',
            },
            {
              en: 'see the same thing differently',
              zh: '看同一件事的方式不同',
              eg: 'The two teams are not disagreeing — they simply see the same thing differently.',
              egZh: '這兩個團隊並不是意見不同，他們只是看同一件事的方式不一樣。',
            },
            {
              en: 'a lot to take in',
              zh: '需要吸收的東西很多',
              eg: 'There was a lot to take in during my first two weeks.',
              egZh: '前兩個星期有非常多東西要吸收。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'A plan, and getting it to happen',
          zh: '一份計畫，以及讓它成真',
          items: [
            {
              en: 'a blueprint for something',
              zh: '某件事的藍圖',
              eg: 'I now have a blueprint for the reorganization.',
              egZh: '我現在有了一份重組的藍圖。',
            },
            {
              en: 'put a plan into practice',
              zh: '把計畫落實執行',
              eg: 'Drawing the plan took two days; putting it into practice will take two months.',
              egZh: '畫出這份計畫花了兩天；把它落實執行會花上兩個月。',
            },
            {
              en: 'roll something out',
              zh: '逐步推行某件事',
              eg: 'We will roll the new process out one team at a time.',
              egZh: '我們會一個團隊、一個團隊地推行這個新流程。',
            },
            {
              en: 'reassign duties',
              zh: '重新分配職務',
              eg: 'Before I reassign duties, I want to hear what each person wants to take on.',
              egZh: '在重新分配職務之前，我想先聽聽每個人想承擔什麼。',
            },
            {
              en: 'staff turnover',
              zh: '人員異動／流動',
              eg: 'High staff turnover is the reason the knowledge was never written down.',
              egZh: '人員流動率高，正是這些知識從來沒有被寫下來的原因。',
            },
            {
              en: 'walk someone through something',
              zh: '帶某人逐步走過某件事',
              eg: 'I walked each team member through the part of the plan that affects them.',
              egZh: '我帶每一位團隊成員逐步看過計畫中和他們有關的那一部分。',
            },
            {
              en: 'get buy-in from someone',
              zh: '取得某人的認同與支持',
              eg: 'A blueprint is worth nothing until you get buy-in from the people doing the work.',
              egZh: '在取得實際做事的人的認同之前，一份藍圖沒有任何價值。',
            },
            {
              en: 'approach something with a different mindset',
              zh: '用不同的心態面對某件事',
              eg: 'I can tell I am approaching my work with a different mindset now.',
              egZh: '我可以察覺到，自己現在是用不同的心態在面對工作。',
            },
          ],
        },

        {
          t: 'part',
          n: 'D',
          en: 'The one thing to push further',
          zh: '還可以再推進的一件事',
        },

        {
          t: 'note',
          en: 'A bridge has to carry weight in both directions',
          zh: '一座橋，兩個方向都要承重',
          bodyEn: 'Calling yourself a bridge is the right idea, and it has a trap in it. A bridge that only carries one way is a funnel: the audit requirements go down to the floor, and nothing comes back up. The part of the job that is harder — and the part only you can do, because you have worked both sides — is carrying the floor’s answer back to the auditors in language they accept. Not “they said it is not practical”, but which step costs how long, and what would satisfy the same requirement. That sentence is worth preparing before you need it.',
          bodyZh: '把自己比喻成一座橋，想法是對的，但裡面有一個陷阱。只往一個方向承重的橋，其實是一個漏斗：稽核的要求往下送到現場，而上面什麼都沒回來。這份工作比較難的那一部分——也是只有你能做的那一部分，因為兩邊你都做過——是把現場的回答，用稽核能接受的語言帶回去。不是「他們說這不切實際」，而是哪一個步驟要花多少時間、以及什麼做法能滿足同一項要求。那句話，值得在需要它之前先準備好。',
        },

        {
          t: 'note',
          en: 'Say “different”, then say which way',
          zh: '說「不一樣」，接著說「哪裡不一樣」',
          bodyEn: 'Twice in this session a sentence stopped at the word “different”. The job grade is totally different. I see the same thing in this way. Both times the information the listener needed was the direction: higher, broader, more carefully, less anxiously. In an appraisal or an interview, “different” on its own sounds like something you are choosing not to say. One extra word fixes it, and it is usually a comparative.',
          bodyZh: '這一堂課裡，有兩次句子停在「不一樣」這個字上。職等完全不一樣。我現在用這種方式看同一件事。兩次，聽的人真正需要的資訊都是「方向」：更高、更廣、更謹慎、更不焦慮。在考核或面試裡，只說 different，聽起來像是你選擇不說出口。多一個字就能補起來，而那個字通常是一個比較級。',
        },

        {
          t: 'part',
          n: 'E',
          en: 'Practice',
          zh: '練習',
        },

        {
          t: 'match',
          en: 'Match the phrase',
          zh: '配對片語',
          hintEn: 'Click the Chinese on the left, then its English partner on the right.',
          hintZh: '先點左邊的中文，再點右邊對應的英文。',
          pairs: [
            { a: '成為兩者之間的橋樑', b: 'act as a bridge between' },
            { a: '在倉儲現場', b: 'on the warehouse floor' },
            { a: '把計畫落實執行', b: 'put a plan into practice' },
            { a: '取得某人的認同', b: 'get buy-in from someone' },
            { a: '重新分配職務', b: 'reassign duties' },
            { a: '需要吸收的東西很多', b: 'a lot to take in' },
            { a: '帶某人逐步走過', b: 'walk someone through' },
            { a: '人員異動', b: 'staff turnover' },
          ],
        },

        {
          t: 'gap',
          en: 'Finish the sentence',
          zh: '完成句子',
          items: [
            {
              text: 'There ___ a lot of information to take in during my first month.',
              textZh: '我的第一個月有非常多資訊要吸收。',
              options: ['was', 'were', 'have'],
              answer: 0,
              why: {
                en: '“Information” is uncountable, so it behaves like a single thing: there is a lot of information, there was a lot of information. “Were” would need a countable plural — there were a lot of documents.',
                zh: 'information 是不可數名詞，所以它的行為像單數：there is a lot of information、there was a lot of information。要用 were，後面得是可數的複數——there were a lot of documents。',
              },
            },
            {
              text: 'My job is to ___ a bridge between the warehouse team and the auditors.',
              textZh: '我的工作是成為倉儲團隊和稽核人員之間的一座橋。',
              options: ['act as', 'communicate', 'make'],
              answer: 0,
              why: {
                en: '“Act as” or “serve as” is the verb that goes with a role: act as a bridge, act as a translator, serve as a point of contact. “Make a bridge” is literal construction.',
                zh: 'act as 或 serve as 是搭配「角色」的動詞：act as a bridge、act as a translator、serve as a point of contact。make a bridge 則是字面上「造一座橋」。',
              },
            },
            {
              text: 'I now have a blueprint ___ the reorganization.',
              textZh: '我現在有了一份重組的藍圖。',
              options: ['for', 'of', 'to'],
              answer: 0,
              why: {
                en: 'A blueprint is for the thing it will produce — a blueprint for a building, for a reorganisation. “A blueprint of” would mean a drawing that depicts something that already exists.',
                zh: 'blueprint 是「為了它將要產生的東西」而存在——a blueprint for a building、for a reorganisation。a blueprint of 會變成「描繪某個已經存在的東西的圖」。',
              },
            },
            {
              text: 'Could you ___ the past two weeks for me?',
              textZh: '可以幫我總結過去這兩個星期嗎？',
              options: ['summarize', 'summary', 'summarizing'],
              answer: 0,
              why: {
                en: 'After “Could you” comes the base form of a verb, and the verb here is “summarize”. “Summary” is the noun — you could ask for a summary of the past two weeks instead.',
                zh: 'Could you 後面接動詞原形，而這裡的動詞是 summarize。summary 是名詞——你也可以改成 ask for a summary of the past two weeks。',
              },
            },
            {
              text: 'I can ___ I am approaching my work with a different mindset now.',
              textZh: '我可以察覺到，自己現在是用不同的心態在面對工作。',
              options: ['tell', 'feel', 'look'],
              answer: 0,
              why: {
                en: '“I can tell” is for noticing or recognising something, including about yourself. “I can feel” is for sensation and strong emotion — I can feel the cold, I can feel the tension in the room.',
                zh: 'I can tell 用在「察覺、看得出來」，包括察覺自己。I can feel 用在身體的感覺和強烈的情緒——I can feel the cold、I can feel the tension in the room。',
              },
            },
            {
              text: 'The two teams are not disagreeing; they simply ___ the same thing differently.',
              textZh: '這兩個團隊並不是意見不同，他們只是看同一件事的方式不一樣。',
              options: ['see', 'look', 'watch'],
              answer: 0,
              why: {
                en: '“See” is for how something registers with you — how you understand it. “Look at” is the physical act of directing your eyes, and “watch” is following something over time.',
                zh: 'see 指的是「某件事在你心裡是怎麼成形的」——也就是你怎麼理解它。look at 是把眼睛轉過去的動作，watch 則是持續地看著某件事發展。',
              },
            },
          ],
        },

        {
          t: 'poll',
          en: 'Where do you stand?',
          zh: '你的立場是什麼？',
          hintEn: 'There is no right answer — take a side and say why.',
          hintZh: '沒有標準答案：選一邊，並說明理由。',
          items: [
            { en: 'Returning to a company you used to work for is harder than joining a new one.', zh: '回到一間你以前待過的公司，比加入一間新公司更難。' },
            { en: 'In a quality role, your job is to enforce the standard, not to negotiate it.', zh: '在品質的職位上，你的工作是執行標準，而不是去協商它。' },
            { en: 'A reorganisation should be explained to the team only once the plan is final.', zh: '團隊重組應該等計畫定案之後，才向團隊說明。' },
            { en: 'The person who understands both sides should not be the one who decides.', zh: '同時理解雙方的那個人，不應該是做決定的那個人。' },
          ],
        },

        {
          t: 'part',
          n: 'F',
          en: 'Speaking',
          zh: '口說',
        },

        {
          t: 'discuss',
          en: 'Speaking practice',
          zh: '口說練習',
          items: [
            {
              en: 'The new role in one minute — if someone at the company asked what you actually do now, what would you say? Cover both halves: the team and the quality work.',
              zh: '一分鐘說完新職位——如果公司裡有人問你現在實際做什麼，你會怎麼說？兩邊都要講到：團隊，以及品質的工作。',
              starters: [
                { en: 'My role covers two things: … and …', zh: '我的職位涵蓋兩件事：……和……' },
                { en: 'On the quality side, I’m responsible for…', zh: '在品質這一塊，我負責……' },
                { en: 'The part people don’t expect is…', zh: '大家沒想到的那一部分是……' },
              ],
            },
            {
              en: 'The two sides — describe one real situation where the floor and the auditors saw the same thing differently. What did each side actually mean?',
              zh: '兩邊的視角——描述一個現場和稽核看同一件事卻看法不同的真實情況。兩邊各自真正的意思是什麼？',
              starters: [
                { en: 'From the floor’s point of view, …', zh: '從現場的角度來看，……' },
                { en: 'What the auditor was really asking for was…', zh: '稽核真正要的其實是……' },
                { en: 'They were not disagreeing about …, they were disagreeing about …', zh: '他們爭的不是……，而是……' },
              ],
            },
            {
              en: 'Carrying the answer back — how would you tell an auditor that a requirement is not workable as written, without saying “the team says it is not practical”?',
              zh: '把答案帶回去——你會怎麼告訴稽核，某項要求照字面做不下去，而又不說「團隊說這不切實際」？',
              starters: [
                { en: 'As written, that step would take…', zh: '照目前的寫法，那個步驟會花……' },
                { en: 'We can meet the same requirement by…', zh: '我們可以用……的方式滿足同一項要求。' },
                { en: 'What I’d like to propose instead is…', zh: '我想提出的替代做法是……' },
              ],
            },
            {
              en: 'Explaining the blueprint — pick one part of the reorganisation and explain it to the person it affects most. What will change for them, and what will not?',
              zh: '說明藍圖——選出重組計畫的一個部分，向最受影響的那個人說明。對他們來說，什麼會改變、什麼不會？',
              starters: [
                { en: 'What changes for you is…, and what stays the same is…', zh: '對你來說會改變的是……，不會變的是……' },
                { en: 'The reason we are doing it this way is…', zh: '我們這樣做的原因是……' },
                { en: 'I’d like to hear what you think before I finalise it.', zh: '在我把它定案之前，我想先聽聽你的想法。' },
              ],
            },
            {
              en: 'The mindset you noticed — you said you are approaching the work with a different mindset now. Different in which direction, and what does it look like on a bad day?',
              zh: '你察覺到的那個心態——你說自己現在用不同的心態面對工作。是往哪個方向不同？在狀況不好的那一天，它看起來是什麼樣子？',
              starters: [
                { en: 'A year ago I would have…, and now I…', zh: '一年前我會……，而現在我……' },
                { en: 'The clearest sign of it is…', zh: '最明顯的徵兆是……' },
                { en: 'On a difficult day, the old habit that comes back is…', zh: '在不順利的那一天，會回來的舊習慣是……' },
              ],
            },
            {
              en: 'Using AI with judgment — you used it to turn scattered information into a blueprint. Which part of that work should stay yours, and why?',
              zh: '有判斷地使用 AI——你用它把零散的資訊變成一份藍圖。這份工作裡，哪一部分應該仍然是你自己的？為什麼？',
              starters: [
                { en: 'It is useful for…, but not for…', zh: '它很適合用來……，但不適合……' },
                { en: 'The part I would never hand over is…', zh: '我絕不會交出去的那一部分是……' },
                { en: 'What it cannot know is…', zh: '它不可能知道的是……' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Homework: sixty to ninety seconds',
          zh: '作業：六十到九十秒',
          instructionEn: 'Record yourself answering question two or question three above, out loud, in sixty to ninety seconds. Use at least three phrases from the tick-list, and make sure every “different” in your answer is followed by which way. Send the recording on LINE.',
          instructionZh: '錄下自己回答上面第二題或第三題的聲音，說六十到九十秒。至少用到清單上的三個片語，並且確認你答案裡每一個「不一樣」後面，都有說清楚是哪裡不一樣。錄好用 LINE 傳給我。',
          prompts: [
            { en: 'Question two is description. Question three is persuasion — harder, and more useful.', zh: '第二題是描述。第三題是說服——比較難，也比較有用。' },
            { en: 'Say it once to get it out, then once more for speed. Send the second one.', zh: '先說一次把它講出來，再說一次求流暢。傳第二次的那個版本。' },
          ],
          checklist: [
            { en: 'act as a bridge between', zh: '成為……之間的橋樑' },
            { en: 'on the warehouse floor', zh: '在倉儲現場' },
            { en: 'see the same thing differently', zh: '看同一件事的方式不同' },
            { en: 'a lot to take in', zh: '需要吸收的東西很多' },
            { en: 'put a plan into practice', zh: '把計畫落實執行' },
            { en: 'get buy-in from someone', zh: '取得某人的認同' },
            { en: 'walk someone through something', zh: '帶某人逐步走過某件事' },
            { en: 'approach something with a different mindset', zh: '用不同的心態面對某件事' },
          ],
          frames: [
            { en: 'From their point of view, ___.', zh: '從他們的角度來看，＿＿。' },
            { en: 'What they were really asking for was ___.', zh: '他們真正要的其實是＿＿。' },
            { en: 'We can meet the same requirement by ___.', zh: '我們可以用＿＿的方式滿足同一項要求。' },
            { en: 'What changes for you is ___, and what stays the same is ___.', zh: '對你來說會改變的是＿＿，不會變的是＿＿。' },
            { en: 'It’s different in that ___.', zh: '不一樣的地方在於＿＿。' },
          ],
        },
      ],
    },

  ],
};
