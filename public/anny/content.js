/* Anny — a running notebook of one-to-one sessions.

   Unlike the other pages in this repo, this one is not a lesson. It is a
   notebook that grows: every discussion adds one entry to `sessions` below and
   nothing else changes. No new files, no new folder, no renderer edit.

   ADDING A SESSION
   ----------------
   Copy the last entry in `sessions`, change `id`, `n`, `date` and the titles,
   and rewrite the blocks. Put it at the BOTTOM of the array — the array stays
   chronological and `n` counts up with it. The PAGE reads the other way round:
   the renderer reverses the array, so the newest session is at the top, open,
   with the earlier ones below it and folded away. The contents list, the
   numbering and the anchors all come from the array, so there is nothing else
   to keep in step.

   `id` must be unique and URL-safe: it becomes the anchor, so
   /anny/#s3 opens session 3 with the rest folded.

   THE CHINESE LAYER
   -----------------
   Every visible English string has a Traditional Chinese counterpart. English
   is what shows; the Chinese waits behind a small 中 chip, or the 中文 switch
   in the top bar opens the lot. Instructions, task prompts, the contents list
   and anything already behind a deliberate reveal stay bilingual — those are
   scaffolding, not comprehension practice.

   A gap-fill translation is a COMPLETE Chinese sentence — the blank is filled
   in, and only the English keeps its ___. The other pages in this repo do the
   opposite and leave ＿＿ in the Chinese so it cannot hand over the answer;
   Lewis asked for the full sentence here (2026-08-12). The reasoning is that
   this page is teacher-led and nothing is scored, so the Chinese is there to
   make the situation clear rather than to be a second puzzle — and it is still
   one tap away rather than on screen. Write the Chinese to read naturally as a
   finished sentence, not as a translation with a word dropped into a hole.

   Matching halves and answer chips stay in English; each is glossed on its own
   phrase card anyway.

   BLOCK TYPES
   -----------
     lead      a framing sentence in italics, opening a session
     quote     a short quote, with attribution
     summary   a teaching paragraph, spoken aloud on request
     note      a boxed aside explaining one idea in more depth
     contrast  the same message said two ways. Both sides are good English, so
               both are spoken aloud. The column tags default to "As it landed"
               / "As it could land"; set coldEn/coldZh/warmEn/warmZh when the
               two columns are not a before and after — session 2 uses them for
               a belief and its reframe
     phrases   phrase cards — English face up, Chinese and an example behind a tap
     match     click a phrase on the left, then its partner on the right
     gap       a sentence with one blank and three phrases to choose from
     fix       something Anny actually said, with the upgrade behind a tap
     poll      opinion statements — agree / not sure / disagree, no answer
     cards     a two-button audit list. The buttons default to "I have this" /
               "I need this", which is wording for auditing PEOPLE; set
               haveEn/haveZh/needEn/needZh whenever the list is anything else
     discuss   questions to talk through, each with useful language to reveal
     task      a speaking or writing task with a tick-list of target phrases

   `fix` is the one block the other pages here do not have, and it is the reason
   a per-student notebook is worth keeping: it holds her own sentences,
   corrected. Sessions 1 to 3 do not use it — the sources for those lessons were
   cleaned summaries of the discussion, with the speech-recognition noise already
   stripped out, so there was no reliable record of what she actually said.
   Sessions 4 and 5 are the first that do: both lessons were recorded, so the
   sentences are hers, in the order she said them, repetitions and false starts
   left in. Put her real sentences in as they come up; do not reconstruct them
   from memory, or the most trustworthy part of the page becomes the least.

   Two rules that come with `fix`, both of which sessions 4 and 5 follow:

   A correction that is not a mistake does not belong in `fix`. When her sentence
   was correct and the alternative is only a different register or a different
   kind of question, it goes in `contrast` with coldEn/warmEn renamed. Marking
   good English as an error is the fastest way to make someone stop speaking.

   This notebook never names her company or its products — grep the file and
   there is not one instance, across every session. One sentence in session 4
   had a product name in it; it was replaced with "our product" and the swap is
   stated on the page, in the closing note, rather than only here.

   SAMPLE BANNER
   -------------
   Setting `sample` puts a line across the top saying the content is a
   placeholder — on screen and in print, so a draft cannot be handed over by
   accident. Session 1 is real, so it is off.
*/

const NOTEBOOK = {
  student: 'Anny',
  title: 'Anny’s English Notebook',
  titleZh: 'Anny 的英文筆記',
  kicker: '中高階管理者英文溝通 · 課堂筆記',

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
        en: 'Tap 🔊 to hear a phrase or sentence read aloud, as many times as you like.',
        zh: '點 🔊 可以聽片語或句子的發音，想聽幾次都可以。',
      },
      {
        en: 'Nothing is saved and nothing is scored. Reloading the page clears it for a fresh run.',
        zh: '這裡不會儲存紀錄，也不會計分。重新整理頁面就會清空，可以重新練一次。',
      },
      {
        en: 'The newest session is at the top and open; earlier ones sit below it, folded. Tap a session heading to open or close it.',
        zh: '最新的一堂課放在最上面，而且預設展開；之前的課收在下面。點課程標題就能展開或收合。',
      },
    ],
  },

  sessions: [
    {
      id: 's1',
      n: 1,
      /* Change these two if the lesson was not the day the notes were written. */
      date: '2026-08-12',
      dateEn: '12 August 2026',
      dateZh: '2026 年 8 月 12 日',
      en: 'Coaching a newly promoted manager',
      zh: '指導剛升任的主管',

      /* One line for the cover map: the angle this session takes, not its
         topic — the topic is the title. The three read as a set, so they are
         worth checking against each other when a fourth is added. */
      lens: { en: 'One manager, watched from outside', zh: '一位主管，從外面看' },

      focus: [
        { en: 'Feedback that creates awareness', zh: '能建立覺察的回饋' },
        { en: 'Expert → leader', zh: '從專家到領導者' },
        { en: 'Empowering people', zh: '賦能他人' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'One hour on the hardest kind of management problem: someone who is very good at her job, and whose strengths are now the thing getting in her way.',
          zh: '一個小時，談的是管理上最難的一種問題：一個很會做事的人，而她的強項如今反而成了她的阻礙。',
        },

        {
          t: 'summary',
          en: 'The manager has been with the company for more than twelve years. She is technically strong, thoroughly prepared and hard to discourage — and she has just been promoted into a people-management role. Her professional competence was never the issue. What has not moved is her communication style: she still leads with what she knows, in a job where the measure has quietly changed from what she can do to what the people around her can do.',
          zh: '這位主管在公司待了超過十二年。她技術扎實、準備充分、不容易灰心——而她剛升上帶人的職位。她的專業能力從來不是問題，沒有跟著改變的是溝通方式：她仍然以「我知道什麼」為出發點，但在這個職位上，衡量標準已經悄悄從「她能做到什麼」變成「她身邊的人能做到什麼」。',
        },

        {
          t: 'figure',
          fig: 'measure',
          en: 'The measure that changed under her',
          zh: '在她腳下換掉的那把尺',
          hintEn: 'The last line of the paragraph above, drawn — because it is the reason for everything else in this session.',
          hintZh: '把上面那段的最後一句畫出來——因為這堂課其他所有內容，都是從這一句長出來的。',
        },

        {
          t: 'quote',
          en: 'You have already proved that you can perform. Now, as a leader, your success is measured by whether other people become better when they work with you.',
          zh: '你已經證明了你做得到。現在身為領導者，衡量你成功與否的，是別人跟你合作之後有沒有變得更好。',
          by: 'the sentence to keep from this lesson 這堂課最值得留下的一句',
        },

        {
          t: 'contrast',
          en: 'The same message, said two ways',
          zh: '同一個訊息，兩種說法',
          hintEn: 'Left is how it landed. Right is how it could have landed. Read both aloud — the difference is not politeness, it is what the other person is invited to do next.',
          hintZh: '左邊是當下實際造成的效果，右邊是本來可以有的效果。兩邊都念出來——差別不在客不客氣，而在於這句話邀請對方接下來做什麼。',
          items: [
            {
              caseEn: 'The alignment meeting with the superintendent',
              caseZh: '與院長的共識會議',
              cold: {
                en: 'The numbers have declined. You have not achieved this year’s goal. What are you going to do about it?',
                zh: '數字下滑了。你們沒有達到今年的目標。你們打算怎麼辦？',
              },
              warm: {
                en: 'We see a change in the numbers, but we don’t fully understand what is happening inside the hospital. We are here to listen and to explore what we can do to support you.',
                zh: '我們看到數字有變化，但我們並不完全了解醫院內部發生了什麼。我們來是想聽、想了解，也想一起看看我們可以怎麼支援你們。',
              },
              whyEn: 'The first hands over a verdict. The second hands over a question — and a question is the only one of the two the other person can pick up.',
              whyZh: '第一種給的是結論，第二種給的是問題——而兩者之中，只有問題是對方接得住的。',
            },
            {
              caseEn: 'Training the surgeon on the system',
              caseZh: '指導醫師操作這套系統',
              cold: {
                en: 'You’re doing it wrong. Let me demonstrate.',
                zh: '你做錯了。我示範給你看。',
              },
              warm: {
                en: 'I can see what you’re trying to do. Let me show you another approach that may make this easier — try it and see how it feels.',
                zh: '我看得出來你想做什麼。我示範另一種做法給你看，可能會讓這個步驟更順手——你試試看感覺如何。',
              },
              whyEn: 'Both are aimed at the same correction. Only the second leaves the surgeon willing to try it again in front of her.',
              whyZh: '兩種說法要修正的是同一件事，但只有第二種會讓醫師願意在她面前再試一次。',
            },
            {
              caseEn: 'What the job is now',
              caseZh: '這份工作現在的重點',
              cold: {
                en: 'Look at what I can do.',
                zh: '看看我做得到什麼。',
              },
              warm: {
                en: 'Look at what the people around me can do.',
                zh: '看看我身邊的人做得到什麼。',
              },
              whyEn: 'The whole promotion, in two sentences. She no longer has to prove she is the most capable person in the room; she has to make the room more capable.',
              whyZh: '兩句話就講完了整個升遷的意義。她不再需要證明自己是全場最強的人，而是要讓全場的人都變強。',
            },
          ],
        },

        {
          t: 'note',
          en: 'Why “tell her to change” will not work',
          zh: '為什麼「叫她改」行不通',
          bodyEn: 'The behaviours she is being asked to change are the behaviours that made her successful for twelve years. From where she stands, the request sounds like being told that what worked was wrong. That is why the conversation has to start with what she keeps — persistence, preparation, standards — and treat leadership as the next use of those strengths rather than a replacement for them.',
          bodyZh: '現在要她改的那些行為，正是讓她成功了十二年的行為。站在她的角度，這個要求聽起來就像在說她過去做對的事其實是錯的。所以這段對話必須從「哪些要保留」開始——堅持、準備、標準——並且把領導力當成這些強項的下一個用法，而不是取代它們。',
        },

        {
          t: 'figure',
          fig: 'coach',
          en: 'The order of the conversation',
          zh: '這段對話的順序',
          hintEn: 'The same three moves the paragraph above describes, in the order you have to make them.',
          hintZh: '上面那段講的就是這三步，這裡把順序排出來——而這個順序不能跳。',
        },

        {
          t: 'phrases',
          en: 'Coaching and feedback',
          zh: '指導與回饋',
          items: [
            {
              en: 'coach a team member',
              zh: '指導團隊成員',
              eg: 'I’m trying to work out how to coach a team member who doesn’t think she needs coaching.',
              egZh: '我正在想，該怎麼指導一位不覺得自己需要被指導的團隊成員。',
            },
            {
              en: 'give constructive feedback',
              zh: '給予建設性的回饋',
              eg: 'I gave her constructive feedback after the meeting, but she heard it as criticism.',
              egZh: '會後我給了她建設性的回饋，但她聽起來覺得是批評。',
            },
            {
              en: 'create awareness',
              zh: '建立自我覺察',
              eg: 'The point of the conversation is to create awareness, not to win the argument.',
              egZh: '這段對話的目的是建立她的覺察，不是把道理辯贏。',
            },
            {
              en: 'a business alignment meeting',
              zh: '策略共識會議',
              eg: 'A business alignment meeting is not a performance review.',
              egZh: '策略共識會議不是績效檢討會。',
            },
            {
              en: 'a discovery-oriented approach',
              zh: '探索式的溝通方式',
              eg: 'She needs a more discovery-oriented approach: discover, understand, discuss, then solve.',
              egZh: '她的溝通要更偏向探索：先探索、理解、討論，最後才解決。',
            },
            {
              en: 'communication style',
              zh: '溝通風格',
              eg: 'Her communication style hasn’t changed since the promotion.',
              egZh: '她的溝通風格從升遷之後就沒有改變過。',
            },
            {
              en: 'speak up',
              zh: '主動表達意見',
              eg: 'I want the team to speak up in front of the customer, not wait to be asked.',
              egZh: '我希望團隊在客戶面前主動表達意見，而不是等人來問。',
            },
            {
              en: 'lose sight of the ultimate goal',
              zh: '忘記最終目標',
              eg: 'When she pushes for the number, she loses sight of the ultimate goal.',
              egZh: '她一心想把數字衝上來的時候，就忘了最終目標。',
            },
            {
              en: 'a sense of insecurity',
              zh: '不安全感',
              eg: 'Some of that aggressiveness may come from a sense of insecurity.',
              egZh: '那份強勢，有一部分可能來自不安全感。',
            },
            {
              en: 'prove oneself',
              zh: '證明自己',
              eg: 'She still feels she has to prove herself, even though she already has the role.',
              egZh: '即使職位已經到手，她還是覺得必須證明自己。',
            },
            {
              en: 'positive reinforcement',
              zh: '正向強化',
              eg: 'I’m going to start with positive reinforcement rather than a list of problems.',
              egZh: '我打算從正向強化開始，而不是先列出一堆問題。',
            },
            {
              en: 'a focused person',
              zh: '很專注的人',
              eg: 'She’s a very focused person — that’s exactly why she gets results.',
              egZh: '她是非常專注的人——這正是她拿得出成績的原因。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Leading and growing people',
          zh: '領導與培養人',
          items: [
            {
              en: 'persistent',
              zh: '堅持不懈的',
              eg: 'She’s persistent, which built her career — and which is why old habits are hard to drop.',
              egZh: '她很堅持，這成就了她的職涯——也正因如此，舊習慣才放不掉。',
            },
            {
              en: 'result-oriented',
              zh: '結果導向的',
              eg: 'Being result-oriented isn’t the problem; it becomes one when it overrides the learning.',
              egZh: '結果導向本身不是問題，問題出在它壓過了學習的過程。',
            },
            {
              en: 'strategic',
              zh: '有策略性的',
              eg: 'She’s strategic about the account, but not yet about the relationship.',
              egZh: '她經營客戶很有策略，經營關係還沒有。',
            },
            {
              en: 'transition from an individual contributor to a manager',
              zh: '從個人貢獻者轉型為管理者',
              eg: 'The transition from an individual contributor to a manager is taking longer than HR expected.',
              egZh: '從個人貢獻者轉型為管理者，花的時間比人資預期的長。',
            },
            {
              en: 'reinvent yourself',
              zh: '重新塑造自己',
              eg: 'To reinvent yourself is to rethink how you work from the ground up.',
              egZh: '重新塑造自己，是從根本重新思考你的工作方式。',
            },
            {
              en: 'evolve as a leader',
              zh: '作為領導者持續進化',
              eg: 'She doesn’t need to reinvent herself — she needs to evolve as a leader.',
              egZh: '她不需要重新塑造自己，她需要的是作為領導者持續進化。',
            },
            {
              en: 'empower people',
              zh: '賦能他人',
              eg: 'To empower people is to leave them thinking “I can do this”.',
              egZh: '賦能他人，就是讓對方心裡想著「這個我做得到」。',
            },
            {
              en: 'build someone’s confidence',
              zh: '建立對方的信心',
              eg: 'A good trainer builds the surgeon’s confidence before correcting the technique.',
              egZh: '好的訓練者會先建立醫師的信心，再修正技術。',
            },
            {
              en: 'make people want to improve',
              zh: '讓人自己想變好',
              eg: 'Constant criticism raises stress; the job is to make people want to improve.',
              egZh: '一直挑錯只會讓壓力變大；真正該做的，是讓人自己想變好。',
            },
            {
              en: 'focus on helping others become better',
              zh: '專注於讓他人變得更好',
              eg: 'Her next stage is to focus on helping others become better.',
              egZh: '她的下一個階段，是專注於讓他人變得更好。',
            },
            {
              en: 'a one-man show',
              zh: '一個人唱獨角戲',
              eg: 'Leadership at this level can’t be a one-man show.',
              egZh: '到了這個層級，領導不可能是一個人唱獨角戲。',
            },
            {
              en: 'make the people around you better',
              zh: '讓身邊的人變得更強',
              eg: 'You don’t have to be the smartest person in the room; you have to make the people around you better.',
              egZh: '你不必當全場最聰明的人，你要做的是讓身邊的人變得更強。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'create', b: 'awareness' },
            { a: 'give', b: 'constructive feedback' },
            { a: 'empower', b: 'the people around you' },
            { a: 'build', b: 'someone’s confidence' },
            { a: 'lose sight of', b: 'the ultimate goal' },
            { a: 'prove', b: 'yourself' },
            { a: 'evolve', b: 'as a leader' },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'My aim in the conversation is to ___, not to tell her she is wrong.',
              textZh: '這場對話我的目的是建立她的覺察，而不是告訴她「你錯了」。',
              options: ['create awareness', 'prove myself', 'speak up'],
              answer: 0,
              why: {
                en: 'Awareness is something she arrives at. A verdict is something she is handed — and the second one is what went wrong in the meeting.',
                zh: '覺察是她自己走到的，結論是別人丟給她的——而後者正是那場會議出問題的地方。',
              },
            },
            {
              text: 'She’s extremely ___, which is why she gets results and why she won’t let go of old habits.',
              textZh: '她非常堅持，這既是她拿得出成績的原因，也是她放不下舊習慣的原因。',
              options: ['strategic', 'persistent', 'insecure'],
              answer: 1,
              why: {
                en: 'This was the turn of the whole lesson: the same quality explains the success and the sticking point.',
                zh: '這是整堂課的轉折：同一項特質，同時說明了她的成功和她卡住的地方。',
              },
            },
            {
              text: 'She doesn’t need to ___ — twelve years of experience is worth keeping. She needs to evolve.',
              textZh: '她不需要重新塑造自己——十二年的經驗是值得保留的。她需要的是持續進化。',
              options: ['speak up', 'empower people', 'reinvent herself'],
              answer: 2,
              why: {
                en: '“Reinvent” starts again from nothing; “evolve” develops what is already there. For her, the second word is the kinder and the more accurate one.',
                zh: '「Reinvent」是從頭來過，「evolve」是把已經有的東西往前推。對她來說，後者既比較溫和，也比較準確。',
              },
            },
            {
              text: 'If the training only ever points out errors, the surgeon’s stress rises and you stop ___.',
              textZh: '如果訓練從頭到尾只指出錯誤，醫師的壓力會升高，你也就不再讓人自己想變好了。',
              options: ['making people want to improve', 'being result-oriented', 'giving feedback'],
              answer: 0,
              why: {
                en: 'Feedback still happens and results still matter — what is lost is the learner’s willingness to keep going.',
                zh: '回饋還是有給，成果也還是重要——失去的是學習者願意繼續下去的意願。',
              },
            },
          ],
        },

        {
          t: 'poll',
          en: 'What do you think?',
          zh: '你怎麼看？',
          hintEn: 'There is no right answer — pick one and think about why.',
          hintZh: '沒有標準答案——選一個，然後想想原因。',
          items: [
            {
              en: 'Stepping into her presentation was the right call, even though she felt undermined.',
              zh: '即使她覺得被打臉，當下接手那場簡報仍然是對的決定。',
            },
            {
              en: 'A manager who was promoted because there were no other candidates should be told so.',
              zh: '如果一個人是因為沒有其他人選才被升上來的，就應該讓他知道這件事。',
            },
            {
              en: 'Being liked and being effective as a leader usually pull in opposite directions.',
              zh: '身為領導者，「讓人喜歡」和「把事情做成」通常是互相拉扯的。',
            },
            {
              en: 'The higher you climb, the fewer people are willing to give you candid feedback.',
              zh: '你爬得越高，願意對你說真話的人就越少。',
            },
          ],
        },

        {
          t: 'discuss',
          en: 'Talk it through',
          zh: '聊聊看',
          items: [
            {
              en: 'How will you open the next conversation with her, so that it does not sound like a second correction?',
              zh: '下一次跟她談，你會怎麼開場，才不會聽起來像是第二次糾正？',
              starters: [
                { en: 'I want to start by saying what I’d like you to keep doing.', zh: '我想先說說我希望你繼續保持的部分。' },
                { en: 'Before we get to the meeting itself, can I ask how you felt it went?', zh: '在談那場會議之前，我可以先問問你覺得進行得如何嗎？' },
                { en: 'You’ve already proved the professional side. What I’m thinking about now is…', zh: '專業的部分你已經證明過了。我現在在想的是⋯⋯' },
              ],
            },
            {
              en: 'She told a mentor that you did not respect her in front of other people. How do you handle that, without pretending it did not happen?',
              zh: '她跟一位前輩說你在別人面前不尊重她。你會怎麼處理，又不假裝這件事沒發生過？',
              starters: [
                { en: 'I understand how it must have looked at the time.', zh: '我可以理解那個當下看起來是什麼樣子。' },
                { en: 'If I’d had another way to do it in the moment, I would have taken it.', zh: '如果當下有別的做法，我會選那個做法。' },
                { en: 'Can we agree a signal for next time, so it doesn’t have to happen that way?', zh: '我們可不可以先約好一個暗號，下次就不必用這種方式處理？' },
              ],
            },
            {
              en: 'Who gives you candid feedback at your level — and if the honest answer is nobody, what would you have to set up?',
              zh: '在你這個層級，誰會對你說真話——如果誠實的答案是沒有人，那你需要建立什麼機制？',
              starters: [
                { en: 'Honestly, very few people tell me what they really think.', zh: '老實說，很少有人會告訴我他們真正的想法。' },
                { en: 'I’d have to make it safe for someone to say it.', zh: '我得先讓對方覺得說出來是安全的。' },
                { en: 'One thing I could put in place is…', zh: '我可以建立的一件事情是⋯⋯' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Two minutes: the conversation you are about to have',
          zh: '兩分鐘：你接下來要談的那場對話',
          instructionEn: 'Pick a moment and speak for two minutes as if she were sitting opposite you. Reinforce first, then name the next challenge — do not lead with the meeting. Tick each phrase as it lands.',
          instructionZh: '選一個情境，說兩分鐘，就當她正坐在你對面。先肯定，再指出下一個挑戰——不要一開口就談那場會議。用到哪個片語就打勾。',
          prompts: [
            { en: 'The follow-up conversation about the superintendent meeting.', zh: '針對院長那場會議的後續談話。' },
            { en: 'Explaining to her what her job is measured by now.', zh: '向她說明，現在衡量她的標準是什麼。' },
            { en: 'Coaching her on how to train the surgeon differently.', zh: '指導她用不同的方式去訓練那位醫師。' },
            { en: 'Briefing your own boss on how you are handling this.', zh: '向你的主管說明你打算怎麼處理這件事。' },
          ],
          checklist: [
            { en: 'You’ve already proved that…', zh: '你已經證明了⋯⋯' },
            { en: 'What I’d like you to keep is…', zh: '我希望你保留的是⋯⋯' },
            { en: 'The next challenge is…', zh: '下一個挑戰是⋯⋯' },
            { en: 'create awareness', zh: '建立覺察' },
            { en: 'empower', zh: '賦能' },
            { en: 'evolve', zh: '進化' },
            { en: 'make the people around you better', zh: '讓身邊的人變得更強' },
          ],
          frames: [
            { en: 'You’ve already proved that you can ___. The next challenge is ___.', zh: '你已經證明了你能夠＿＿。下一個挑戰是＿＿。' },
            { en: 'What I don’t want you to lose is ___.', zh: '我不希望你失去的是＿＿。' },
            { en: 'I’d rather understand what’s happening than tell them what’s wrong.', zh: '比起告訴他們哪裡不對，我更想了解到底發生了什麼。' },
            { en: 'Your success is measured by whether ___ becomes better.', zh: '衡量你成功與否的，是＿＿有沒有變得更好。' },
          ],
        },
      ],
    },

    {
      id: 's2',
      n: 2,
      date: '2026-11-04',
      dateEn: '4 November 2026',
      dateZh: '2026 年 11 月 4 日',
      en: 'The beliefs that hold a leader back',
      zh: '拖垮領導力的心魔',

      lens: { en: 'The same person, from inside', zh: '同一個人，從裡面看' },

      focus: [
        { en: 'Naming a hidden blocker', zh: '指認潛在障礙' },
        { en: 'Belief → reframe', zh: '從信念到轉念' },
        { en: 'Coaching yourself', zh: '自我教練' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'Last time we looked at your manager from the outside. This article looks at her from the inside — and then, quietly, at you.',
          zh: '上次我們是從外面看這位主管。這篇文章是從她的內在看她——然後，不動聲色地，也看向你。',
        },

        {
          t: 'summary',
          en: 'Muriel Wilkins has coached senior executives for twenty years. Her finding is that when a leader stalls, the cause is rarely the bureaucracy or the team — it is a belief the leader holds about themselves and has never examined. She calls these hidden blockers, and out of more than three hundred leaders she drew seven that come up again and again.',
          zh: '慕瑞爾‧威金斯擔任高階主管教練二十年。她的發現是：當一位領導者卡住，原因很少是官僚體系或團隊，而是他對自己抱持、卻從未檢視過的某個信念。她稱之為「潛在障礙」，並從三百多位領導者身上歸納出七個反覆出現的類型。',
        },

        {
          t: 'note',
          en: 'How she works on one: uncover, unpack, unblock',
          zh: '她的處理順序：找出、剖析、破除',
          bodyEn: 'Three stages, and the order is the point. Uncover: notice you are stuck, then put the belief into words. Unpack: admit the part you are playing, then trace where the belief came from — it was usually earning its keep for years. Unblock: replace it with one that serves the leader you now have to be, and change a single concrete thing. Most people try to jump straight to the last stage, which is why the change never holds.',
          bodyZh: '三個階段，順序本身就是重點。找出：先察覺自己卡住了，再把那個信念化成具體的句子。剖析：承認自己在其中扮演的角色，再回溯這個信念從哪裡來——它通常曾經很管用，而且管用了很多年。破除：換成一個能支撐你現在這個角色的信念，並且具體改變一件事。多數人想直接跳到最後一個階段，這就是改變撐不住的原因。',
        },

        {
          t: 'figure',
          fig: 'stages',
          en: 'The three stages, as a shape',
          zh: '三個階段的樣子',
          hintEn: 'The same thing the paragraph above says, laid out so the order is visible at a glance.',
          hintZh: '和上面那段文字講的是同一件事，排出來之後順序一眼就看得到。',
        },

        {
          t: 'cards',
          en: 'The seven hidden blockers',
          zh: '七大心魔',
          hintEn: 'Read each one as a sentence you might say to yourself. Mark the ones you recognise — in her, or in you.',
          hintZh: '把每一句都當成你可能對自己說的話。認得出來的就標記起來——不論是在她身上，還是在你身上。',
          haveEn: 'That’s me',
          haveZh: '這就是我',
          needEn: 'Not really',
          needZh: '還好',
          items: [
            {
              icon: '🙋',
              en: 'I need to be involved.',
              zh: '我必須親自介入。',
              descEn: 'You are in every meeting and on every thread, and decisions wait for you. To everyone else it reads as micromanagement.',
              descZh: '每場會議、每串訊息你都在，決策也都在等你。但看在別人眼裡，這就是微觀管理。',
            },
            {
              icon: '⏱',
              en: 'I need it done now.',
              zh: '我必須立刻完成。',
              descEn: 'Urgency is the only speed you have. Work that would be better for another week of thought goes out on Friday anyway.',
              descZh: '你只有「急」這一種速度。有些事再多想一週會更好，但還是週五就送出去了。',
            },
            {
              icon: '☝️',
              en: 'I know I’m right.',
              zh: '我知道我是對的。',
              descEn: 'You often are, which is the problem. You stop asking, they stop offering, and the room gets quieter every month.',
              descZh: '你常常真的是對的，而這正是問題。你不再問，他們也不再說，會議室一個月比一個月安靜。',
            },
            {
              icon: '🎯',
              en: 'I can’t make a mistake.',
              zh: '我絕不能犯錯。',
              descEn: 'Nothing leaves your desk until it is perfect, so less and less leaves your desk. Risk looks like exposure rather than learning.',
              descZh: '不夠完美的東西你不放手，於是放得出去的愈來愈少。風險在你眼中是把柄，不是學習。',
            },
            {
              icon: '🪞',
              en: 'If I can do it, so can you.',
              zh: '如果我能做到，你們也能。',
              descEn: 'Your own capability is the standard, and you cannot see why anyone would need more time, more context, or a different route.',
              descZh: '你拿自己的能力當標準，無法理解為什麼有人需要更多時間、更多背景，或是另一條路。',
            },
            {
              icon: '🚪',
              en: 'I can’t say no.',
              zh: '我不能拒絕。',
              descEn: 'Every request becomes a commitment, your calendar belongs to other people, and the work only you can do happens after hours.',
              descZh: '每個請求都變成承諾，行事曆屬於別人，只有你能做的事只好留到下班以後。',
            },
            {
              icon: '🪟',
              en: 'I don’t belong here.',
              zh: '我不屬於這裡。',
              descEn: 'You are in the room on merit and still waiting to be found out, so you over-prepare, over-prove, and speak last.',
              descZh: '你是憑實力坐在那裡的，卻還在等著被拆穿，於是你過度準備、過度證明，而且總是最後才發言。',
            },
          ],
        },

        {
          t: 'contrast',
          en: 'The belief, and the reframe',
          zh: '信念，與轉念',
          hintEn: 'On the left, the sentence running underneath. On the right, what could replace it — not softer, just more use to the person she now has to be.',
          hintZh: '左邊是底下一直在跑的那句話。右邊是可以取代它的說法——不是比較軟，而是對她現在這個角色更有用。',
          coldEn: 'The belief',
          coldZh: '心魔',
          warmEn: 'The reframe',
          warmZh: '轉念',
          items: [
            {
              caseEn: 'When she steps into the training',
              caseZh: '當她接手那場訓練',
              cold: { en: 'I need to be involved.', zh: '我必須親自介入。' },
              warm: {
                en: 'I need to be involved mainly where I add the most value.',
                zh: '我只需要在我最能創造價值的地方介入。',
              },
              whyEn: 'This is the one reframe Wilkins publishes herself, and notice it does not say “step back”. It says be deliberate about where you step in — which is what makes it survivable for someone who built twelve years on being involved.',
              whyZh: '這是威金斯自己公開的那一個轉念，而且注意：它並沒有說「放手」，而是說「刻意選擇你要在哪裡介入」。對一個靠「親自參與」累積了十二年的人來說，正是這個差別讓她接得住。',
            },
            {
              caseEn: 'When she already has the answer',
              caseZh: '當她心裡已經有答案',
              cold: { en: 'I know I’m right.', zh: '我知道我是對的。' },
              warm: {
                en: 'I may be right, and I still want to hear what I’m missing.',
                zh: '我可能是對的，但我還是想聽聽我漏掉了什麼。',
              },
              whyEn: 'The reframe does not ask her to doubt herself. It only separates being right from being finished — she keeps the judgement and still leaves the door open.',
              whyZh: '這個轉念並沒有要她懷疑自己。它只是把「我是對的」和「這件事談完了」分開——判斷她留著，門也留著。',
            },
            {
              caseEn: 'When the surgeon is slower than she was',
              caseZh: '當醫師的進度比她當年慢',
              cold: { en: 'If I can do it, so can you.', zh: '如果我能做到，你們也能。' },
              warm: {
                en: 'What took me years, I’m asking him to do in a week.',
                zh: '我花了好幾年才會的事，我卻要求他一週就做到。',
              },
              whyEn: 'Her own learning curve has gone invisible to her, which is what expertise does to everyone. Putting the time back into the sentence is usually enough to change the tone of the whole session.',
              whyZh: '她自己的學習曲線對她來說已經隱形了——專業對每個人都會這樣。把「花了多久」放回句子裡，通常就足以改變整堂訓練的語氣。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'The language of a hidden belief',
          zh: '談「隱藏信念」的語言',
          items: [
            {
              en: 'a limiting belief',
              zh: '限制性信念',
              eg: 'Her real problem isn’t the surgeon. It’s a limiting belief about her own value.',
              egZh: '她真正的問題不是那位醫師，而是一個關於自身價值的限制性信念。',
            },
            {
              en: 'a hidden blocker',
              zh: '潛在障礙',
              eg: 'A hidden blocker is hidden mainly from the person carrying it.',
              egZh: '潛在障礙最看不見的，往往是當事人自己。',
            },
            {
              en: 'a blind spot',
              zh: '盲點',
              eg: 'Everyone on her team can see the blind spot except her.',
              egZh: '她團隊裡每個人都看得見那個盲點，只有她看不見。',
            },
            {
              en: 'self-awareness',
              zh: '自我覺察',
              eg: 'You can’t talk someone into self-awareness by telling them what they’re like.',
              egZh: '你沒辦法靠「告訴對方他是什麼樣的人」，就讓他產生自我覺察。',
            },
            {
              en: 'mindset',
              zh: '心態、思維模式',
              eg: 'Carol Dweck’s research is why mindset is in every leadership book now.',
              egZh: '現在每本領導力的書都在談 mindset，源頭是卡蘿‧杜維克的研究。',
            },
            {
              en: 'reframe something',
              zh: '轉念、重新框架',
              eg: 'Don’t delete the belief — reframe it into one that still sounds like her.',
              egZh: '不要刪掉那個信念——把它轉成一個聽起來仍然像她的說法。',
            },
            {
              en: 'own the impact',
              zh: '承擔自己造成的影響',
              eg: 'She has to own the impact before any of this starts moving.',
              egZh: '她必須先承擔自己造成的影響，這件事才動得起來。',
            },
            {
              en: 'unexamined',
              zh: '未經檢視的',
              eg: 'It’s an unexamined rule she has followed since her first job.',
              egZh: '那是一條她從第一份工作就遵守、卻從未檢視過的規則。',
            },
            {
              en: 'serve someone well',
              zh: '讓人受用、對人很管用',
              eg: 'That belief served you well for twelve years. It doesn’t serve this job.',
              egZh: '那個信念讓你受用了十二年，但它幫不了現在這個職位。',
            },
            {
              en: 'get in your own way',
              zh: '自己絆住自己',
              eg: 'She isn’t being blocked by the company. She’s getting in her own way.',
              egZh: '擋住她的不是公司，是她自己絆住了自己。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Letting go, in English',
          zh: '「放手」的英文',
          items: [
            {
              en: 'delegate',
              zh: '授權、把工作下放',
              eg: 'Delegate the task and the authority, or you’ve only moved the work.',
              egZh: '要授權就連決定權一起給，否則你只是把工作換了個位置。',
            },
            {
              en: 'step back',
              zh: '退一步、放手',
              eg: 'I’m going to step back on this one and let her run it.',
              egZh: '這件事我打算退一步，讓她主導。',
            },
            {
              en: 'a bottleneck',
              zh: '瓶頸',
              eg: 'If every decision waits for you, you are the bottleneck.',
              egZh: '如果每個決策都在等你，你就是那個瓶頸。',
            },
            {
              en: 'micromanage',
              zh: '微觀管理、事必躬親',
              eg: 'Her 360 feedback used the word micromanage, and it landed hard.',
              egZh: '她的 360 回饋裡出現了「微觀管理」這個詞，而這個詞打得很重。',
            },
            {
              en: 'be pulled into the weeds',
              zh: '被拉進瑣碎細節裡',
              eg: 'I get pulled into the weeds and never reach the strategic work.',
              egZh: '我老是被拉進瑣碎細節裡，永遠做不到策略性的事。',
            },
            {
              en: 'give someone room',
              zh: '給某人空間',
              eg: 'Give her room to do it her way, even if it takes longer.',
              egZh: '給她空間用她的方法做，就算久一點也沒關係。',
            },
            {
              en: 'trust someone with something',
              zh: '把某事放心交給某人',
              eg: 'I’m trusting you with the whole account, not just the paperwork.',
              egZh: '我是把整個客戶放心交給你，不只是那些文書作業。',
            },
            {
              en: 'let it go',
              zh: '放下、不再糾結',
              eg: 'It won’t be done the way I’d do it, and I have to let that go.',
              egZh: '這件事不會照我的方式做完，而我得放下。',
            },
            {
              en: 'set someone up to succeed',
              zh: '幫某人鋪好成功的條件',
              eg: 'Delegating with no context isn’t trust — it’s setting someone up to fail.',
              egZh: '沒給背景就授權，那不是信任，而是讓人注定失敗。',
            },
            {
              en: 'where I add the most value',
              zh: '我最能創造價值的地方',
              eg: 'I’m working out where I add the most value, and protecting that time.',
              egZh: '我正在想清楚我最能創造價值的地方，並把那段時間保護起來。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'get in', b: 'your own way' },
            { a: 'own', b: 'the impact' },
            { a: 'a limiting', b: 'belief' },
            { a: 'pulled into', b: 'the weeds' },
            { a: 'set someone up', b: 'to succeed' },
            { a: 'give her', b: 'room' },
            { a: 'trust him', b: 'with the account' },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'If every decision waits for you, you are the ___.',
              textZh: '如果每個決策都在等你，你就是那個瓶頸。',
              options: ['bottleneck', 'blind spot', 'mindset'],
              answer: 0,
              why: {
                en: 'The image is the neck of the bottle — the narrow point everything has to squeeze through.',
                zh: '這個比喻講的是瓶子的頸部——所有東西都得擠過去的那個窄口。',
              },
            },
            {
              text: 'That belief ___ for twelve years. It doesn’t help in this job.',
              textZh: '那個信念讓她受用了十二年，但在現在這個職位上幫不了她。',
              options: ['served her well', 'got in her way', 'let it go'],
              answer: 0,
              why: {
                en: 'The whole coaching move depends on saying this first. It is what makes the next sentence hearable.',
                zh: '整段教練對話的關鍵，就在於先說這一句。有了它，下一句才聽得進去。',
              },
            },
            {
              text: 'She can see everyone else’s ___ except her own.',
              textZh: '她看得見別人的盲點，唯獨看不見自己的。',
              options: ['blind spot', 'bottleneck', 'reframe'],
              answer: 0,
              why: {
                en: 'A blind spot is literal: the piece of the mirror where the car genuinely cannot be seen.',
                zh: '「盲點」就是字面上的意思：後照鏡上那塊真的看不到車的位置。',
              },
            },
            {
              text: 'Don’t ask her to drop the belief — help her ___ it.',
              textZh: '不要要求她丟掉那個信念，而是幫她把它轉個念。',
              options: ['reframe', 'delegate', 'own'],
              answer: 0,
              why: {
                en: 'Dropping a belief that built a career is not on offer. Changing its shape is.',
                zh: '要她丟掉一個造就了她職涯的信念，不可能；改變它的形狀，才做得到。',
              },
            },
          ],
        },

        {
          t: 'discuss',
          en: 'Talk it through',
          zh: '聊聊看',
          items: [
            {
              en: 'Of the seven, which one is your manager’s? And is it the same one you marked for yourself?',
              zh: '七個之中，哪一個是你那位主管的？它跟你替自己標記的是同一個嗎？',
              starters: [
                { en: 'The one that jumped out for her was…', zh: '一眼就看到她身上的那一個是⋯⋯' },
                { en: 'Mine is less obvious, but I think it’s…', zh: '我自己的沒那麼明顯，但我想應該是⋯⋯' },
                { en: 'I’d never have called it a belief before.', zh: '我以前從來不會把它叫做「信念」。' },
              ],
            },
            {
              en: 'Her belief earned her twelve years of success. How do you ask someone to change the very thing that worked?',
              zh: '她的信念為她換來十二年的成功。你要怎麼開口，請一個人改變那個一直很管用的東西？',
              starters: [
                { en: 'I’d start by naming what it got her.', zh: '我會先說出這個信念為她帶來了什麼。' },
                { en: 'I wouldn’t ask her to drop it — I’d ask her to aim it somewhere else.', zh: '我不會要她放棄，我會請她把它用在別的地方。' },
                { en: 'The risk is she hears “so I was wrong all along”.', zh: '風險是她會聽成「原來我一直都是錯的」。' },
              ],
            },
            {
              en: 'Last time you said the higher you climb, the fewer people tell you the truth. So who would tell you yours?',
              zh: '上次你說，爬得越高，願意對你說真話的人就越少。那麼，誰會告訴你你的那一個？',
              starters: [
                { en: 'Honestly, probably nobody at work.', zh: '老實說，公司裡大概沒有人。' },
                { en: 'I’d have to ask directly, and make it safe to answer.', zh: '我得直接問，而且要讓對方覺得回答是安全的。' },
                { en: 'My team can see it. They just wouldn’t say it to me.', zh: '我的團隊看得出來，只是不會對我說。' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Two minutes: uncover, unpack, unblock',
          zh: '兩分鐘：找出、剖析、破除',
          instructionEn: 'Pick one blocker — hers or yours — and take it through the three stages. Name it in one sentence, say where it came from and what it has been worth, then say the reframe out loud. Tick each phrase as it lands.',
          instructionZh: '挑一個心魔——她的或你的都可以——照三個階段走一遍。用一句話命名它，說出它從哪裡來、曾經帶來什麼價值，然後把轉念說出口。用到哪個片語就打勾。',
          prompts: [
            { en: 'Her blocker, as you would put it to her.', zh: '她的心魔，用你會對她說的方式講一遍。' },
            { en: 'Your own, as you would put it to a coach.', zh: '你自己的，用你會對教練說的方式講一遍。' },
            { en: 'The one you marked “that’s me” and wish you hadn’t.', zh: '那個你標了「這就是我」、又有點後悔標下去的。' },
          ],
          checklist: [
            { en: 'a limiting belief', zh: '限制性信念' },
            { en: 'It served me well when…', zh: '它在⋯⋯的時候很管用' },
            { en: 'get in my own way', zh: '自己絆住自己' },
            { en: 'own the impact', zh: '承擔自己造成的影響' },
            { en: 'reframe it as…', zh: '把它轉成⋯⋯' },
            { en: 'where I add the most value', zh: '我最能創造價值的地方' },
          ],
          frames: [
            { en: 'The sentence running underneath is ___.', zh: '底下一直在跑的那句話是＿＿。' },
            { en: 'It came from ___, and it worked for a long time.', zh: '它來自＿＿，而且管用了很久。' },
            { en: 'What it costs me now is ___.', zh: '它現在讓我付出的代價是＿＿。' },
            { en: 'The version I’d rather run is ___.', zh: '我比較想跑的版本是＿＿。' },
          ],
        },

        /* Sourcing, on the page rather than only in this file: the seven names
           and the three stages are Wilkins's, one reframe is hers, and the rest
           is the lesson's own. Anyone reading the page can see which is which. */
        {
          t: 'note',
          en: 'Where this comes from',
          zh: '出處',
          bodyEn: 'Muriel M. Wilkins, “The Hidden Beliefs That Hold Leaders Back”, Harvard Business Review, November–December 2025, read here in the HBR Taiwan translation 〈拖垮領導力的七大心魔〉; the ideas are developed in her book Leadership Unblocked (HBR Press, 2025). The seven names and the three stages are hers, and so is the first reframe above. The other two reframes, and every example, explanation and exercise on this page, were written for this lesson — they are not quotations from the article.',
          bodyZh: '出自 Muriel M. Wilkins〈The Hidden Beliefs That Hold Leaders Back〉，《哈佛商業評論》2025 年 11–12 月號，此處讀的是中文版〈拖垮領導力的七大心魔〉；相關概念另見其著作《Leadership Unblocked》（HBR Press, 2025）。七個名稱與三個階段出自原作者，上面第一個轉念也是。其餘兩個轉念，以及本頁所有的例子、說明與練習，都是為這堂課而寫，並非原文的引述。',
        },
      ],
    },

    {
      id: 's3',
      n: 3,
      date: '2026-11-14',
      dateEn: '14 November 2026',
      dateZh: '2026 年 11 月 14 日',
      en: 'The three-minute leadership update',
      zh: '三分鐘的領導簡報',

      lens: { en: 'The room, looking at you', zh: '整個會議室，看著你' },

      focus: [
        { en: 'The four Cs', zh: '四個 C' },
        { en: 'Story before numbers', zh: '先講故事，再給數字' },
        { en: 'Ending with an ask', zh: '用明確的請求收尾' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'The last two sessions were about one conversation at a time. This one is about the other kind of three minutes — the room is looking at you, and they have to leave knowing what to do.',
          zh: '前兩堂課談的是一次一場的對話。這一堂談的是另一種三分鐘——整個會議室看著你，而他們離開時必須知道該做什麼。',
        },

        {
          t: 'summary',
          en: 'A leadership presentation answers one question: how do you turn a sound strategy into a message people understand, believe in, and act on? That is a different job from reporting. A report moves information; a leadership update creates alignment and drives a decision. Everything below is in service of that one difference.',
          zh: '領導簡報要回答的是一個問題：你要怎麼把一個好策略，變成別人聽得懂、願意相信、而且真的會去做的訊息？這跟「報告」是不同的工作。報告傳遞資訊；領導簡報建立共識，並推動一個決定。下面所有內容，都是為了這一個差別。',
        },

        {
          t: 'cards',
          en: 'The four Cs',
          zh: '四個 C',
          hintEn: 'Each one is something the audience does, not something you do. Mark the one that is already working for you, and the one that is not.',
          hintZh: '每一個講的都是「聽眾會怎樣」，而不是「你做了什麼」。標出已經做得不錯的，以及還沒做到的那一個。',
          haveEn: 'Already strong',
          haveZh: '已經夠強',
          needEn: 'The weak one',
          needZh: '這一塊最弱',
          items: [
            {
              icon: '📊',
              en: 'Credibility — they believe the strategy.',
              zh: '可信——他們相信這個策略。',
              descEn: 'Real data, measurable objectives, and a plan that would survive contact with an actual quarter. The question behind it: can we actually deliver this?',
              descZh: '真實的數據、可衡量的目標，以及一個真的撐得過一季的計畫。背後的問題是：這件事我們真的做得到嗎？',
            },
            {
              icon: '🧲',
              en: 'Connection — they care about the outcome.',
              zh: '共鳴——他們在乎這個結果。',
              descEn: 'The strategy is tied to what this particular audience is already worried about or hoping for. The question behind it: why should these people care?',
              descZh: '策略要接上「這一群聽眾」本來就在擔心或期待的事。背後的問題是：他們為什麼要在乎？',
            },
            {
              icon: '🔎',
              en: 'Clarity — they grasp it quickly.',
              zh: '清晰——他們很快就看懂。',
              descEn: 'One message per slide, with the insight on top instead of the whole dataset. The question behind it: can people get this at a glance?',
              descZh: '一張投影片一個訊息，把洞察放在最上面，而不是整份數據。背後的問題是：別人一眼看得懂嗎？',
            },
            {
              icon: '✅',
              en: 'Commitment — they take action.',
              zh: '行動——他們真的去做。',
              descEn: 'They leave knowing what decision is needed, who owns it, and what happens next. The question behind it: what do we need these people to do?',
              descZh: '他們離開時知道要做什麼決定、誰負責、接下來會怎樣。背後的問題是：我們需要他們做什麼？',
            },
          ],
        },

        {
          t: 'note',
          en: 'Where each one usually breaks, and the order that prevents it',
          zh: '每一個 C 通常壞在哪裡，以及防止它的順序',
          bodyEn: 'The four failures are predictable. Credibility goes when there are numbers everywhere and no "so what". Connection goes when you open straight into data, before anyone knows why they are listening. Clarity goes when a slide carries paragraphs and a chart too small to read. Commitment goes when you finish on "Any questions?" and nobody has been asked for anything. The order that prevents most of this is story, then strategy, then one clear slide, then the ask — which is almost the reverse of how a report is built.',
          bodyZh: '這四種失敗是可以預測的。數字到處都是、卻沒有說出「所以呢」，可信就沒了。一開場就進數據、聽眾還不知道自己為什麼要聽，共鳴就沒了。一張投影片塞滿整段文字和看不清的圖表，清晰就沒了。最後以「有沒有問題？」收尾、卻沒有向任何人提出請求，行動就沒了。能擋掉大部分問題的順序是：先故事、再策略、再一張清楚的投影片、最後提出請求——這幾乎和一般寫報告的順序相反。',
        },

        {
          t: 'figure',
          fig: 'breaks',
          en: 'Where each C breaks',
          zh: '四個 C 各自壞在哪裡',
          hintEn: 'The first half of the paragraph above, as four pairs. There is no order to these — any one of them can go on its own.',
          hintZh: '上面那段的前半，排成四組對照。這四項之間沒有順序——任何一項都可能單獨失守。',
        },

        {
          t: 'figure',
          fig: 'order',
          en: 'The order you deliver in',
          zh: '你實際講出來的順序',
          hintEn: 'Four Cs, but you do not aim at them directly — each one is earned by the step above it.',
          hintZh: '四個 C 不是直接去追求的，每一個都是靠上面那一步換來的。',
        },

        {
          t: 'contrast',
          en: 'The same point, upgraded',
          zh: '同一句話，升級版',
          hintEn: 'Both sides are correct English. The right-hand version is the one that sounds like a decision has been made.',
          hintZh: '兩邊的英文都是對的。右邊那個版本，聽起來像是已經下了決定。',
          coldEn: 'Instead of',
          coldZh: '不要說',
          warmEn: 'Try',
          warmZh: '改說',
          items: [
            {
              caseEn: 'Reporting the quarter',
              caseZh: '報告這一季',
              cold: { en: 'Procedure volume increased a lot this year.', zh: '今年手術量增加了很多。' },
              warm: {
                en: 'Procedure volume grew significantly — up 18% year over year.',
                zh: '手術量顯著成長——較去年同期增加 18%。',
              },
              whyEn: '"A lot" is your opinion of the number. The figure is the number. Senior audiences hear the first as padding and the second as evidence, and it costs you nothing to say the second.',
              whyZh: '「很多」是你對那個數字的評價；數字，才是數字。高階聽眾會把前者當成填充，把後者當成證據——而說後者並不花你任何力氣。',
            },
            {
              caseEn: 'Flagging a priority',
              caseZh: '指出優先順序',
              cold: { en: 'This is very important for next year.', zh: '這件事明年非常重要。' },
              warm: {
                en: 'This is our top priority for next year.',
                zh: '這是我們明年的首要任務。',
              },
              whyEn: 'Everything in a leadership deck is "very important" by the third slide, so the phrase has stopped meaning anything. "Top priority" ranks it, and ranking is what they came for.',
              whyZh: '領導簡報講到第三張投影片，每件事都已經「非常重要」過一輪，這個說法早就不具任何意義。「首要任務」是在排序，而排序正是他們來聽的東西。',
            },
            {
              caseEn: 'Committing to something',
              caseZh: '做出承諾',
              cold: { en: 'We will try to lift utilisation at the quieter sites.', zh: '我們會試著把使用率偏低的院所拉上來。' },
              warm: {
                en: 'We’re committed to lifting utilisation to four cases a week.',
                zh: '我們承諾把使用率提高到每週四台。',
              },
              whyEn: '"We will try" is a sentence that survives failure, and everyone in the room knows it. The upgrade is not louder — it just names the number you are willing to be held to.',
              whyZh: '「我們會試著」是一句失敗了也活得下來的話，在場每個人都聽得出來。升級版並不是講得更大聲，它只是把你願意被追究的那個數字講出來。',
            },
            {
              caseEn: 'Introducing a chart',
              caseZh: '帶出一張圖表',
              cold: { en: 'This slide shows utilisation by hospital.', zh: '這張投影片顯示各院所的使用率。' },
              warm: {
                en: 'The key takeaway here is that our growth is in the systems we already have.',
                zh: '這裡最重要的一點是：我們的成長空間，在我們已經裝機的設備上。',
              },
              whyEn: 'They can see what the slide shows. What they cannot see is what you concluded from it. Saying the conclusion out loud is the whole job of the sentence.',
              whyZh: '投影片顯示什麼，他們看得見；他們看不見的是你從中得出了什麼結論。把結論說出口，就是這句話唯一的工作。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Opening, and the numbers',
          zh: '開場，以及數字',
          items: [
            {
              en: 'Let me start with a story.',
              zh: '我先從一個故事開始。',
              eg: 'Let me start with a story from last quarter.',
              egZh: '我先從上一季的一個故事開始。',
            },
            {
              en: 'Picture this: …',
              zh: '想像一下：⋯⋯',
              eg: 'Picture this: a surgeon who had never touched a robotic system.',
              egZh: '想像一下：一位從來沒碰過手術機器人的外科醫師。',
            },
            {
              en: 'Here’s why this matters.',
              zh: '這件事之所以重要，是因為⋯⋯',
              eg: 'Here’s why this matters for our patients.',
              egZh: '這件事對我們的病人之所以重要，是因為⋯⋯',
            },
            {
              en: 'The numbers tell a clear story.',
              zh: '數字說得很清楚。',
              eg: 'The numbers tell a clear story: we are growing, but unevenly.',
              egZh: '數字說得很清楚：我們在成長，但成長得不平均。',
            },
            {
              en: 'year over year',
              zh: '較去年同期',
              eg: 'We grew procedure volume by 18% year over year.',
              egZh: '我們的手術量較去年同期成長 18%。',
            },
            {
              en: 'This is driven mainly by …',
              zh: '這主要是由⋯⋯帶動的',
              eg: 'This is driven mainly by three hospitals in the north.',
              egZh: '這主要是由北部三家醫院帶動的。',
            },
            {
              en: 'Our priority is threefold.',
              zh: '我們的優先順序有三項。',
              eg: 'Our priority for next year is threefold: train, lift, and build.',
              egZh: '我們明年的優先順序有三項：訓練、提升、培養。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Guiding them, and the ask',
          zh: '帶著他們走，以及提出請求',
          items: [
            {
              en: 'As you can see here, …',
              zh: '你在這裡可以看到⋯⋯',
              eg: 'As you can see here, three sites account for most of the growth.',
              egZh: '你在這裡可以看到，三家院所佔了大部分的成長。',
            },
            {
              en: 'The key takeaway is …',
              zh: '最重要的一點是⋯⋯',
              eg: 'The key takeaway is that the opportunity is already installed.',
              egZh: '最重要的一點是：機會就在已經裝好的設備裡。',
            },
            {
              en: 'I’ll come back to this.',
              zh: '這一點我等一下會再回來講。',
              eg: 'I’ll come back to this in a moment.',
              egZh: '這一點我等一下會再回來講。',
            },
            {
              en: 'So what I’m asking for today is …',
              zh: '所以我今天要請大家支持的是⋯⋯',
              eg: 'So what I’m asking for today is two more training specialists.',
              egZh: '所以我今天要請大家支持的是：再增加兩位臨床訓練專員。',
            },
            {
              en: 'If we get this right, …',
              zh: '如果這件事我們做對了，⋯⋯',
              eg: 'If we get this right, more surgeons will have that same experience.',
              egZh: '如果這件事我們做對了，會有更多醫師經歷同樣的過程。',
            },
            {
              en: 'Let’s make this happen together.',
              zh: '我們一起把這件事做成。',
              eg: 'That’s the plan. Let’s make this happen together.',
              egZh: '這就是計畫。我們一起把這件事做成。',
            },
            {
              en: 'a clear win',
              zh: '一個明確的成果',
              eg: 'Shorter recovery is a clear win for the hospital and the patient.',
              egZh: '恢復期縮短，對醫院和病人都是一個明確的成果。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'When they push back',
          zh: '被追問、被質疑的時候',
          items: [
            {
              en: 'That’s a fair challenge.',
              zh: '這個質疑很合理。',
              eg: 'That’s a fair challenge. Here’s how we see it: the gap is in utilisation, not in demand.',
              egZh: '這個質疑很合理。我們是這樣看的：缺口在使用率，不在需求。',
            },
            {
              en: 'The short answer is …',
              zh: '簡單講⋯⋯',
              eg: 'Good question. The short answer is yes, within this budget.',
              egZh: '好問題。簡單講：可以，而且在這個預算內。',
            },
            {
              en: 'I’ll get back to you on that.',
              zh: '這一點我會再回覆你。',
              eg: 'I don’t have the exact figure with me. I’ll get back to you on that by Friday.',
              egZh: '我手邊沒有確切的數字。這一點我星期五前會再回覆你。',
            },
            {
              en: 'Let’s take that offline.',
              zh: '這個我們會後再談。',
              eg: 'That deserves more time than we have. Let’s take that offline so we stay on schedule.',
              egZh: '這個值得花更多時間談。我們會後再討論，免得耽誤進度。',
            },
          ],
        },

        {
          t: 'note',
          en: 'A one-minute model',
          zh: '一分鐘的示範',
          bodyEn: 'Story. Last month, a colorectal surgeon in Taichung did her 50th robotic case. A year ago she told us she would never switch. What changed? Her patients went home a day earlier, and she saw it. Strategy. That story is happening across Taiwan: volume grew 18% this year, but unevenly — three hospitals account for 60% of cases. Our priority for next year is threefold: expand training in central and southern Taiwan, lift utilisation at under-used sites to four cases a week, and build two new surgeon champions per region. Slides. On the next slide you will see one chart: utilisation by hospital. The key takeaway is simple — our growth opportunity is not new systems, it is the systems we already have. The ask. So what I am asking for today is support for two additional clinical training specialists. If we get this right, more surgeons will have that same experience, and so will their patients. — That runs about one minute. Your own update will be about two and a half times as long: one more piece of evidence, an owner and a timeline for each part of the plan, and a fuller ask.',
          bodyZh: '故事。上個月，台中一位大腸直腸外科醫師完成了她的第 50 台機器人手術。一年前她跟我們說，她絕對不會換。是什麼讓她改變？她的病人早一天回家，而且這是她自己看見的。策略。同樣的事正在全台灣發生：今年手術量成長 18%，但成長不平均——三家醫院就佔了六成。我們明年的優先順序有三項：擴大中南部的訓練、把使用率偏低院所提升到每週四台、每區再培養兩位種子醫師。投影片。下一張你會看到一張圖：各院所的使用率。最重要的一點很簡單——我們的成長機會不在新機器，而在已經裝好的機器上。請求。所以我今天要請大家支持的是：再增加兩位臨床訓練專員。如果這件事我們做對了，會有更多醫師經歷同樣的過程，他們的病人也是。——這段大約一分鐘。你自己的簡報大概是它的兩倍半長：多一項證據、計畫的每一部分都有負責人和時程，以及更完整的請求。',
        },

        {
          t: 'discuss',
          en: 'Read the model, then answer',
          zh: '讀完示範，回答這幾題',
          items: [
            {
              en: 'Why does it open with one surgeon instead of the 18% figure?',
              zh: '為什麼開場是一位醫師，而不是那個 18%？',
              starters: [
                { en: 'Because nobody argues with a person.', zh: '因為沒有人會跟一個「人」爭論。' },
                { en: 'The number means more once you know who it happened to.', zh: '知道那是發生在誰身上之後，數字才有意義。' },
                { en: 'It buys you the attention to spend on the data.', zh: '它替你換來注意力，之後才有本錢講數據。' },
              ],
            },
            {
              en: 'What makes that strategy executable rather than just ambitious?',
              zh: '是什麼讓那個策略「做得到」，而不只是「有企圖心」？',
              starters: [
                { en: 'Each priority has a number attached to it.', zh: '每一項優先事項後面都接著一個數字。' },
                { en: 'It says where, how many, and by when.', zh: '它說了在哪裡、多少、到什麼時候。' },
                { en: 'Nothing in it depends on something we do not control.', zh: '裡面沒有一項是靠我們控制不了的東西。' },
              ],
            },
            {
              en: 'What exactly is being asked for — and what is still missing from the ask?',
              zh: '這份示範到底在請求什麼？這個請求還少了什麼？',
              starters: [
                { en: 'Two training specialists, but not by when.', zh: '兩位訓練專員，但沒說什麼時候要到位。' },
                { en: 'Nobody is named as owning the next step.', zh: '沒有指定誰負責下一步。' },
                { en: 'It needs a decision date, not just support.', zh: '它需要一個做決定的日期，而不只是「支持」。' },
              ],
            },
            {
              en: 'Of your own audiences — regional leadership, your sales team, surgeons — which is hardest in English, and is it the numbers, the story, or keeping the slides simple?',
              zh: '面對你自己的聽眾——區域主管、你的業務團隊、外科醫師——哪一種用英文最難？難的是數字、故事，還是把投影片保持簡單？',
              starters: [
                { en: 'With leadership it’s the numbers; with surgeons it’s the story.', zh: '對主管是數字難，對醫師是故事難。' },
                { en: 'The hardest part is cutting, not writing.', zh: '最難的不是寫，是刪。' },
                { en: 'In Chinese I would never put it this directly.', zh: '用中文我不會講得這麼直接。' },
              ],
            },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'So what I’m ___ for today is two more training specialists.',
              textZh: '所以我今天要請大家支持的是：再增加兩位訓練專員。',
              options: ['asking', 'telling', 'hoping'],
              answer: 0,
              why: {
                en: 'Ask for it in words. A leadership update that ends without a request is a report, and the room will treat it as one.',
                zh: '請求要說出口。沒有提出請求就結束的領導簡報，就是一份報告，在場的人也會把它當報告處理。',
              },
            },
            {
              text: 'The key ___ here is that our growth is in the systems we already have.',
              textZh: '這裡最重要的一點是：我們的成長空間，在已經裝機的設備上。',
              options: ['takeaway', 'number', 'slide'],
              answer: 0,
              why: {
                en: 'The takeaway is the conclusion you drew, not the thing on screen. They can already see the thing on screen.',
                zh: '「takeaway」是你得出的結論，不是螢幕上的東西——螢幕上的東西他們已經看得到了。',
              },
            },
            {
              text: 'We grew procedure volume by 18% ___ over year.',
              textZh: '我們的手術量較去年同期成長 18%。',
              options: ['year', 'month', 'quarter'],
              answer: 0,
              why: {
                en: '“Year over year” is fixed — it compares the same period in two consecutive years, which is why it survives a seasonal business.',
                zh: '「year over year」是固定用法，比較的是連續兩年的同一段期間，所以季節性強的生意也適用。',
              },
            },
            {
              text: 'We’re ___ to lifting utilisation to four cases a week.',
              textZh: '我們承諾把使用率提高到每週四台。',
              options: ['committed', 'trying', 'planning'],
              answer: 0,
              why: {
                en: '“Committed to” takes a noun or an -ing form, never a bare verb. It is also the version you cannot quietly walk away from.',
                zh: '「committed to」後面接名詞或 -ing，不能直接接原形動詞。它同時也是那個你沒辦法默默走開的版本。',
              },
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'the key', b: 'takeaway' },
            { a: 'year over', b: 'year' },
            { a: 'driven mainly', b: 'by' },
            { a: 'a top', b: 'priority' },
            { a: 'committed', b: 'to lifting it' },
            { a: 'come back', b: 'to this' },
            { a: 'a clear', b: 'win' },
          ],
        },

        {
          t: 'task',
          en: 'Three minutes: your own update',
          zh: '三分鐘：你自己的簡報',
          instructionEn: 'Pick one real topic — a quarterly result, a new initiative, or a team challenge. Plan the four boxes in notes, not sentences. Before you speak, choose three things to focus on — the story first, three numbers at most, a clear ask. Then deliver it for three minutes from the notes, record it on your phone, take one piece of feedback, and deliver it again. Last, I will play your regional VP and push back once; answer in a sentence or two.',
          instructionZh: '挑一個真實的主題——一季的成果、一項新計畫，或團隊的一個難題。用筆記寫下四個框，不要寫成完整句子。開口之前，先選三個這次要注意的重點——先講故事、數字最多三個、明確的請求。然後看著筆記講三分鐘，用手機錄下來，接受一項回饋，再講一次。最後，我會扮演你的區域主管追問一題，用一兩句話回答。',
          prompts: [
            { en: 'A quarterly result you already have the numbers for.', zh: '一個你已經有數字的季度成果。' },
            { en: 'A new initiative you want resourced.', zh: '一項你希望拿到資源的新計畫。' },
            { en: 'A team challenge you have not raised upwards yet.', zh: '一個你還沒有往上提的團隊難題。' },
          ],
          checklist: [
            { en: 'Let me start with a story.', zh: '我先從一個故事開始。' },
            { en: 'The numbers tell a clear story.', zh: '數字說得很清楚。' },
            { en: 'year over year', zh: '較去年同期' },
            { en: 'The key takeaway is…', zh: '最重要的一點是⋯⋯' },
            { en: 'So what I’m asking for today is…', zh: '所以我今天要請大家支持的是⋯⋯' },
            { en: 'If we get this right, …', zh: '如果這件事我們做對了，⋯⋯' },
            { en: 'That’s a fair challenge.', zh: '這個質疑很合理。' },
          ],
          frames: [
            { en: 'Story — one person this affected, and what happened: ___', zh: '故事——這件事影響到的一個人，以及發生了什麼：＿＿' },
            { en: 'Strategy — the one to three numbers that prove it, and the plan: ___', zh: '策略——能證明它的一到三個數字，以及計畫：＿＿' },
            { en: 'Slide — if you had one slide, its title would say: ___', zh: '投影片——如果只能有一張，它的標題會寫：＿＿' },
            { en: 'Ask — what you need from this audience: ___', zh: '請求——你需要這群聽眾做什麼：＿＿' },
          ],
        },

        {
          t: 'note',
          en: 'Before our next lesson',
          zh: '下次上課之前',
          bodyEn: 'Three things, sent to me two days before we meet so I have time to listen. Take one slide from your next real presentation and rewrite its title as a one-sentence takeaway. Write a three-sentence story opening for that presentation. Then record your three-minute update once more.',
          bodyZh: '三件事，請在上課前兩天傳給我，我才有時間先聽。從你下一場真正的簡報裡挑一張投影片，把標題改寫成一句話的重點。替那場簡報寫一段三句話的故事開場。然後把你的三分鐘簡報再錄一次。',
        },

        /* Sourcing, on the page rather than only in this file. This lesson is
           Lewis's own, and the only thing a reader could mistake for reported
           fact is the model update — so the numbers in it are called invented
           where they can be seen, not just in the lesson plan. */
        {
          t: 'note',
          en: 'About the example',
          zh: '關於這個示範',
          bodyEn: 'The one-minute model above is written for practice and every figure in it is invented — the 18%, the 60%, the four cases a week, the 50th case. Do not reuse them. The exercise is to swap in your own real numbers, which is also the only way the credibility half of this lesson does anything for you. The four Cs are a common business-communication framing rather than one author’s model; the examples, the language and the exercises on this page were written for this lesson.',
          bodyZh: '上面那份示範是為了練習而寫的，裡面每一個數字都是虛構的——18%、六成、每週四台、第 50 台，都是。請不要沿用。這個練習的重點是換成你自己的真實數字，而這也是這堂課「可信」那一半唯一能對你產生作用的方式。四個 C 是商業溝通常見的歸納方式，不是某一位作者的專屬模型；本頁的例子、語言與練習，都是為這堂課而寫。',
        },
      ],
    },
    {
      id: 's4',
      n: 4,
      date: '2026-11-20',
      dateEn: '20 November 2026',
      dateZh: '2026 年 11 月 20 日',
      en: 'After everyone goes home',
      zh: '大家各自回去之後',

      lens: { en: 'The weeks after the event', zh: '活動結束之後的那幾週' },

      focus: [
        { en: 'Saying what “good” looks like', zh: '把「做得好」說具體' },
        { en: 'Designing the before and the after', zh: '設計行前與行後' },
        { en: 'Asking for the criteria', zh: '把標準問出來' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'The last three sessions were about how you sound inside a room. This one starts outside it — the event ends, everyone flies home, and three months later nothing has changed.',
          zh: '前三堂談的是你在一個房間裡聽起來如何。這一堂從房間外面開始——活動結束了，大家各自飛回去，三個月後什麼也沒有改變。',
        },

        {
          t: 'summary',
          en: 'An overseas observation visit is easy to measure badly. How many surgeons came, did the agenda run on time, did everyone get to the airport. All of that can go perfectly while the only thing that mattered — whether anybody used what they saw — never happens. You said it yourself: usually only the marketing team attends, and there is rarely any follow-up. That is not a scheduling problem. It is a design problem, and the design has three parts: what you decide before you go, what you ask people to do when they get back, and how you would know whether it worked. English does three specific jobs in that design, and all three came up in this lesson.',
          zh: '海外觀摩這種活動，很容易用錯的方式衡量：來了幾位醫師、議程有沒有準時、大家有沒有順利到機場。這些全部都可以辦得完美，而唯一重要的那件事——有沒有人真的把看到的東西用起來——卻從來沒有發生。這是你自己說的：通常只有行銷團隊會參加，而且幾乎沒有後續。這不是排程的問題，是設計的問題，而這個設計有三個部分：出發前決定什麼、回來後請大家做什麼、以及你要怎麼知道它有沒有奏效。英文在這個設計裡做三件具體的事，而這三件這堂課都談到了。',
        },

        {
          t: 'note',
          en: 'Same equipment, different results — and the word that made it click',
          zh: '同樣的設備，不同的結果——以及那個讓它一下子清楚起來的字',
          bodyEn: 'You described watching a team overseas work with the same equipment you have here, and still getting through the day differently. The useful move was refusing to leave it at "they are better". You broke it into things a person can see: whether the flow is the same every time, whether the team anticipates the next step instead of waiting to be told. Those are observable, which means they are copyable, and "they are better" is neither. Then you brought in taste — the idea that until you have seen a more mature version of something, you cannot really define what good means. That is why the trip is worth taking at all, and it is also the argument for sending the people who will have to raise the standard afterwards, not the people who are easiest to spare.',
          bodyZh: '你描述了在海外看一個團隊用著和這裡一樣的設備，一天卻跑得不一樣。真正有用的一步，是你不讓它停在「他們比較強」。你把它拆成人看得見的東西：流程是不是每次都一樣、團隊會不會預判下一步，而不是等人交代。這些是看得見的，所以是學得起來的；「他們比較強」兩者都不是。接著你帶出了 taste 這個字——在你看過一個更成熟的版本之前，其實沒辦法真的定義什麼叫做好。這就是這趟值得去的理由，也是為什麼該送的是之後必須把標準拉起來的人，而不是最容易抽得出身的人。',
        },

        {
          t: 'fix',
          en: 'Your own sentences, repaired',
          zh: '你自己的句子，修過一遍',
          hintEn: 'These are exactly as you said them in the lesson. Each one has something to repair. Find it yourself first, then tap the sentence to check.',
          hintZh: '這幾句和你課堂上說的一模一樣，每一句都有一個可以修的地方。先自己找找看，再點一下句子對答案。',
          items: [
            {
              wrong: 'We don’t know that before. We already launched this product more than 3 years.',
              right: 'We didn’t know that at the time, even though we’d launched the product more than three years earlier.',
              whyEn: 'Two repairs, and the second one is the useful one. You are describing a finished situation, so it is "didn’t know", not "don’t know". And "more than 3 years" leaves out the anchor — three years before what? English wants "three years earlier", counted back from the moment you are talking about. "We’d launched" (we had launched) then says it happened before that moment, which is exactly your point: the product was already old and you still did not know.',
              whyZh: '兩處要修，而第二處才是真正有用的。你描述的是一個已經結束的狀況，所以是 didn’t know，不是 don’t know。另外，more than 3 years 少了一個基準點——三年，是從什麼時候算起？英文要的是 three years earlier，從你正在講的那個時間點往回算。前面用 we’d launched（we had launched）就表示它發生在那個時間點之前，而這正是你要說的：產品早就上市了，我們卻還不知道。',
            },
            {
              wrong: 'We, we, this time we invite the three of our customer to join the, to join our meeting.',
              right: 'This time, we invited three of our customers to attend the meeting.',
              whyEn: 'It already happened, so "invited". Then "the three of our customer" is two slips in one phrase: no "the" when you mean three out of a larger group, and "customers" because there are three of them — "three of our customers". Last, a meeting is something you attend; "join" works for a team or a call you are entering partway through.',
              whyZh: '事情已經發生了，所以是 invited。接著 the three of our customer 一個片語裡有兩個問題：如果你指的是「從一群客戶裡挑三位」，前面不加 the；而且有三位，所以是 customers——three of our customers。最後，會議用 attend；join 比較適合「加入一個團隊」或「中途加入一通電話」。',
            },
            {
              wrong: 'Most of these kinds of meetings, only the marketing team joins. […] But almost every meeting, after this kind of meeting, no one can follow up.',
              right: 'Usually, only the marketing team attends these meetings, and there’s rarely any follow-up afterward.',
              whyEn: '"No one can follow up" says they are unable to — that nobody has the ability. You meant that nobody does. The repaired version says it with "there’s rarely any follow-up", which also does something you wanted in that room: it describes the gap without putting it on a named person. Note "follow-up" as a noun takes a hyphen; "follow up" as a verb does not.',
              whyZh: 'No one can follow up 的意思是「沒有人有能力跟進」。你要說的是「沒有人去跟進」。修過的版本用 there’s rarely any follow-up，而且它還做到一件你在那個場合本來就想做的事：把缺口講出來，又沒有指著某個人。順帶一提，follow-up 當名詞要加連字號，follow up 當動詞則不加。',
            },
            {
              wrong: 'If we want to let more and more customers to understand our product value, I think we need to create a more case solution.',
              right: 'If we want more customers to see the value of our product, I think we need to give them more opportunities to observe real cases.',
              whyEn: 'Three things. "Let" never takes "to" after it — but here you do not want "let" at all: "want more customers to see" is shorter and does not sound like you are granting permission. "More and more" describes a trend over time, not a bigger number; for a bigger number it is just "more". And "a more case solution" is the phrase you were reaching for in the moment — say the thing itself: more opportunities to observe real cases.',
              whyZh: '三件事。let 後面不接 to——不過這裡你其實不需要 let：want more customers to see 更短，也不會聽起來像在「准許」客戶。more and more 描述的是一段時間的趨勢，不是數量變多；數量變多就用 more。至於 a more case solution，那是你當下在找詞的結果——把那件事直接說出來就好：more opportunities to observe real cases。',
            },
            {
              wrong: 'What is the criteria?',
              right: 'What are the criteria?',
              whyEn: 'Criteria is already plural — one of them is a criterion. So "what are". Worth keeping both versions: the two-word repair for when you just need the question, and the longer "What criteria should we use to select surgeons for the overseas observation programme?" for when you want the room to actually stop and answer it. That question was the most useful thing you said all lesson, and it is worth saying in full.',
              whyZh: 'criteria 本身就是複數，單數是 criterion，所以是 what are。兩個版本都值得留著：短的那個修正適合你只是要把問題丟出來；長的那個——What criteria should we use to select surgeons for the overseas observation programme?——適合你希望全場真的停下來回答。那個問題是你整堂課講得最有用的一句，值得把它講完整。',
            },
          ],
        },

        {
          t: 'contrast',
          en: 'Not a mistake — a different weight',
          zh: '這不是錯，是份量不同',
          hintEn: 'Your sentence was clear and correct in the room. The second version does something different: it puts a proposal on the table rather than an observation.',
          hintZh: '你那句話在現場是清楚的，也沒有錯。第二個版本做的是另一件事：它把一個方案放到桌上，而不只是一個觀察。',
          coldEn: 'What you said',
          coldZh: '你當時說的',
          warmEn: 'As a proposal',
          warmZh: '當成一個提案',
          items: [
            {
              caseEn: 'Suggesting surgeons join',
              caseZh: '提議讓醫師一起參與',
              cold: {
                en: 'Maybe three or four surgeons can join this kind of a meeting.',
                zh: '也許三、四位醫師可以參加這種會議。',
              },
              warm: {
                en: 'We could invite three or four surgeons to this kind of meeting.',
                zh: '我們可以邀請三、四位醫師來參加這種會議。',
              },
              whyEn: 'Two differences. "We could invite" names who does it — you — so the idea arrives with an owner; "surgeons can join" leaves it floating and someone has to pick it up. And "maybe" at the front is a hedge you did not need, because the number already is the hedge. One small thing on the way past: it is "this kind of meeting", not "this kind of a meeting".',
              whyZh: '兩個差別。We could invite 說出了誰去做——你——所以這個想法一落地就有人負責；surgeons can join 則是懸在那裡，要有人去接。另外，開頭的 maybe 是一個你不需要的保留詞，因為「三、四位」這個數字本身就已經夠保留了。順帶一提：是 this kind of meeting，不是 this kind of a meeting。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Describing a difference precisely',
          zh: '把差別說精確',
          items: [
            {
              en: 'What does “good” actually look like here?',
              zh: '在這裡，「做得好」具體長什麼樣子？',
              eg: 'Before we send anyone, let’s agree: what does “good” actually look like here?',
              egZh: '在我們派人過去之前，先談好一件事：在這裡，「做得好」具體長什麼樣子？',
            },
            {
              en: 'the flow is consistent',
              zh: '流程每次都一樣',
              eg: 'What struck me was that the flow is consistent — every case ran the same way.',
              egZh: '讓我印象深刻的是他們的流程每次都一樣——每一台刀都照同樣的方式跑。',
            },
            {
              en: 'anticipate the next step',
              zh: '預判下一步',
              eg: 'Their team anticipates the next step instead of waiting to be told.',
              egZh: '他們的團隊會預判下一步，而不是等人交代。',
            },
            {
              en: 'side by side',
              zh: '兩邊擺在一起比',
              eg: 'Put the two workflows side by side and the gap is obvious.',
              egZh: '把兩邊的流程擺在一起，差距就很明顯了。',
            },
            {
              en: 'That’s the part I want us to copy.',
              zh: '那一段是我希望我們學起來的。',
              eg: 'The equipment is the same. That’s the part I want us to copy.',
              egZh: '設備是一樣的。那一段才是我希望我們學起來的。',
            },
            {
              en: 'It’s not the equipment — it’s how they use it.',
              zh: '問題不在設備，在他們怎麼用。',
              eg: 'It’s not the equipment — it’s how they use it, and that we can learn.',
              egZh: '問題不在設備，在他們怎麼用，而那是我們學得起來的。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Proposing, and asking for the criteria',
          zh: '提出方案，以及把標準問出來',
          items: [
            {
              en: 'What criteria should we use?',
              zh: '我們應該用什麼標準？',
              eg: 'What criteria should we use to decide who goes?',
              egZh: '我們應該用什麼標準來決定誰去？',
            },
            {
              en: 'We could invite …',
              zh: '我們可以邀請⋯⋯',
              eg: 'We could invite three or four surgeons who already run high volume.',
              egZh: '我們可以邀請三、四位本來量就比較大的醫師。',
            },
            {
              en: 'I’d suggest we …',
              zh: '我會建議我們⋯⋯',
              eg: 'I’d suggest we agree on the follow-up before anyone books a flight.',
              egZh: '我會建議我們在有人訂機票之前，先把後續講好。',
            },
            {
              en: 'before we go / once we’re back',
              zh: '出發前／回來之後',
              eg: 'Two decisions before we go, and one session once we’re back.',
              egZh: '出發前決定兩件事，回來之後開一場會。',
            },
            {
              en: 'Who owns the follow-up?',
              zh: '後續由誰負責？',
              eg: 'It all sounds right. Who owns the follow-up?',
              egZh: '聽起來都對。那後續由誰負責？',
            },
            {
              en: 'there’s rarely any follow-up',
              zh: '幾乎沒有後續',
              eg: 'These meetings run well, but there’s rarely any follow-up.',
              egZh: '這些會議都辦得不錯，但幾乎沒有後續。',
            },
            {
              en: 'hear it from a surgeon, not from us',
              zh: '讓醫師來說，而不是我們來說',
              eg: 'It lands differently when they hear it from a surgeon, not from us.',
              egZh: '同樣的話由醫師來說，效果是不一樣的。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'What criteria should', b: 'we use?' },
            { a: 'the flow is', b: 'consistent' },
            { a: 'anticipate', b: 'the next step' },
            { a: 'Who owns', b: 'the follow-up?' },
            { a: 'side by', b: 'side' },
            { a: 'three of our', b: 'customers' },
            { a: 'attend', b: 'the meeting' },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'This time, we ___ three of our customers to attend the meeting.',
              textZh: '這一次，我們邀請了三位客戶來參加這場會議。',
              options: ['invited', 'invite', 'joining'],
              answer: 0,
              why: {
                en: 'The meeting has happened. When you report something finished, the whole sentence moves into the past — and this is the single habit worth fixing first, because it shows up every time you describe your own work.',
                zh: '會議已經開過了。當你報告一件已經結束的事，整句都要換成過去式——這是最該先改掉的一個習慣，因為你每次描述自己做過的事，它都會出現。',
              },
            },
            {
              text: 'Usually only the marketing team attends, and there’s rarely any ___ afterward.',
              textZh: '通常只有行銷團隊會參加，而且之後幾乎沒有後續。',
              options: ['follow-up', 'follow up', 'following'],
              answer: 0,
              why: {
                en: 'Here it is a thing, not an action, so it is the noun — with a hyphen. You follow up (verb, no hyphen) in order to produce some follow-up (noun, hyphen).',
                zh: '這裡講的是「一件東西」而不是「一個動作」，所以用名詞，而且要加連字號。你 follow up（動詞，不加連字號），為的是產生一些 follow-up（名詞，加連字號）。',
              },
            },
            {
              text: 'What ___ the criteria for choosing who goes?',
              textZh: '決定誰去的標準是什麼？',
              options: ['are', 'is', 'be'],
              answer: 0,
              why: {
                en: 'Criteria is plural; a single one is a criterion. The same pattern catches people out with data, phenomena and media — all plurals that look singular.',
                zh: 'criteria 是複數，單數是 criterion。同一個陷阱也出現在 data、phenomena、media——都是看起來像單數的複數。',
              },
            },
            {
              text: 'If we want more customers to ___ the value of our product, we need to show them real cases.',
              textZh: '如果我們希望更多客戶看見產品的價值，就要讓他們看到真實的案例。',
              options: ['see', 'to see', 'seeing'],
              answer: 0,
              why: {
                en: '"Want someone to do something" — the to belongs to the person, not repeated on the verb. And notice you no longer need "let", which quietly suggested the customer needed your permission.',
                zh: 'want someone to do something——to 是接在人後面，不是動詞再重複一次。另外注意，這樣就不需要 let 了，而 let 聽起來會像是客戶需要你的允許。',
              },
            },
          ],
        },

        {
          t: 'discuss',
          en: 'Talk these through',
          zh: '這幾題一起談',
          items: [
            {
              en: 'You said the trip is worth it because of taste. If that is true, who should be on the plane — and who usually is?',
              zh: '你說這趟值得去，是因為 taste。如果真是這樣，該上飛機的是誰——而實際上通常是誰？',
              starters: [
                { en: 'The people who will have to raise the standard afterwards.', zh: '之後必須把標準拉起來的那些人。' },
                { en: 'Usually it’s whoever is easiest to spare that week.', zh: '通常是那一週最抽得出身的人。' },
                { en: 'If they can’t change anything when they’re back, it’s tourism.', zh: '如果他們回來什麼都改不了，那就是觀光。' },
              ],
            },
            {
              en: 'What is the one thing you would need to see three months later to say the visit worked?',
              zh: '三個月後你需要看到哪一件事，才能說這趟觀摩有用？',
              starters: [
                { en: 'One hospital doing it the new way without us there.', zh: '有一家醫院在我們不在場的情況下用新方法做。' },
                { en: 'A surgeon telling another surgeon, not us telling them.', zh: '是醫師講給醫師聽，而不是我們講給他們聽。' },
                { en: 'Honestly, right now we wouldn’t know either way.', zh: '老實說，現在不管有沒有用，我們都不會知道。' },
              ],
            },
            {
              en: 'You said it lands differently coming from a surgeon. So what is left for your team to do in that room?',
              zh: '你說同樣的話由醫師來說效果不同。那在那個場合裡，你的團隊還剩下什麼事要做？',
              starters: [
                { en: 'Choose the case and prepare the surgeon.', zh: '挑案例，以及幫醫師做好準備。' },
                { en: 'Ask the question nobody else will ask.', zh: '問那個沒有人會問的問題。' },
                { en: 'Make sure something is agreed before everyone leaves.', zh: '確保大家離開之前有談定什麼。' },
              ],
            },
            {
              en: 'Asking “what are the criteria?” in a meeting can sound like a challenge. How do you ask it in English so it sounds like help?',
              zh: '在會議上問「標準是什麼？」聽起來可能像在質疑。英文要怎麼問，才會聽起來像在幫忙？',
              starters: [
                { en: 'Put it as “so that we can…” rather than “why did you…”.', zh: '用「這樣我們才能⋯⋯」，而不是「你為什麼⋯⋯」。' },
                { en: 'Offer the first criterion yourself, then ask for the rest.', zh: '自己先提出第一個標準，再問還有哪些。' },
                { en: 'In Chinese the tone carries it; in English the words have to.', zh: '中文靠語氣就撐得住，英文得靠字本身。' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Three minutes: design the next one',
          zh: '三分鐘：設計下一次',
          instructionEn: 'Take the next overseas visit or external event you already know is coming. Fill in the four frames below in notes, not full sentences. Then talk me through it for three minutes in English, as if I were the colleague who has to approve it. I will ask you for the criteria at least once, so have an answer ready. Record it on your phone, take one piece of feedback, and run it again.',
          instructionZh: '挑一個你已經知道會發生的海外觀摩或外部活動。用筆記把下面四個框填起來，不要寫成完整句子。然後用英文跟我講三分鐘，把我當成那個要簽核的同事。我至少會問你一次標準，所以先準備好答案。用手機錄下來，接受一項回饋，再講一次。',
          prompts: [
            { en: 'An overseas visit that is already on the calendar.', zh: '一個行事曆上已經排定的海外觀摩。' },
            { en: 'A congress or society meeting your team will attend.', zh: '一場你的團隊會參加的學會活動。' },
            { en: 'An internal workshop that produced nothing last time.', zh: '一場上次辦完沒有留下什麼的內部工作坊。' },
          ],
          checklist: [
            { en: 'What criteria should we use?', zh: '我們應該用什麼標準？' },
            { en: 'We could invite…', zh: '我們可以邀請⋯⋯' },
            { en: 'before we go / once we’re back', zh: '出發前／回來之後' },
            { en: 'Who owns the follow-up?', zh: '後續由誰負責？' },
            { en: 'the flow is consistent', zh: '流程每次都一樣' },
            { en: 'That’s the part I want us to copy.', zh: '那一段是我希望我們學起來的。' },
          ],
          frames: [
            { en: 'Who goes, and the criterion that decided it: ___', zh: '誰去，以及決定的標準是：＿＿' },
            { en: 'What we agree to look for before we go: ___', zh: '出發前講好要去看什麼：＿＿' },
            { en: 'What happens in the first week back, and who runs it: ___', zh: '回來第一週要做什麼，誰來主持：＿＿' },
            { en: 'What I would need to see in three months to call it worthwhile: ___', zh: '三個月後我要看到什麼，才算值得：＿＿' },
          ],
        },

        {
          t: 'note',
          en: 'Before our next lesson',
          zh: '下次上課之前',
          bodyEn: 'Two things, sent to me two days before we meet. First, write the criteria question out in full, in the exact words you would use with your own leadership — not the short version. Second, take one sentence you said in this lesson that you are not sure about, write it down as you said it, and send it to me. That is how this page grows: the sentences in the repaired list above are yours, and the next set should be too.',
          bodyZh: '兩件事，請在上課前兩天傳給我。第一，把那個「標準」的問題完整寫出來，用你真的會對你的主管說的字，不要寫短版。第二，挑一句你這堂課說過、但自己不太確定的句子，照你說的樣子寫下來傳給我。這一頁就是這樣長出來的：上面那份修過的句子是你的，下一批也應該是。',
        },

        /* 來源寫在頁面上，不是只寫在這個檔案裡。修過的那些句子是她自己說的，
           讀的人有權知道它們從哪裡來、以及哪裡被動過。 */
        {
          t: 'note',
          en: 'Where these sentences come from',
          zh: '這些句子的來源',
          bodyEn: 'The sentences in the repaired list are taken from the recording of this lesson, in the order you said them, and they are not tidied up first — the repetitions and the false starts are part of what makes them worth working on. One word has been changed: a product name was replaced with “our product”, because this notebook does not name your company or its products anywhere. Everything else is as spoken.',
          bodyZh: '上面那份修過的句子取自這堂課的錄音，照你說出來的順序排列，而且沒有先整理過——那些重複和講到一半改口的地方，正是它們值得練的原因。只有一個字被換掉：一句話裡的產品名稱換成了 our product，因為這本筆記從頭到尾不會出現你公司或產品的名字。其餘都和你當時說的一樣。',
        },
      ],
    },
    {
      id: 's5',
      n: 5,
      date: '2026-12-05',
      dateEn: '5 December 2026',
      dateZh: '2026 年 12 月 5 日',
      en: 'Hosting the room, and the hard parts',
      zh: '主持會議，以及難講的那幾段',

      lens: { en: 'Two days, and the sentence you cannot avoid', zh: '兩天的會議，和那句躲不掉的話' },

      focus: [
        { en: 'Past tense when you report', zh: '報告做過的事，用過去式' },
        { en: 'Saying no without losing the customer', zh: '說不，但不失去客戶' },
        { en: 'What “ready” actually means', zh: '「準備好」到底是什麼意思' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'You hosted two days, ran a workshop on the conversations nobody wants to have, and then talked about a job you have not decided to take. All three need the same thing from your English: it has to be exact about time.',
          zh: '你主持了兩天的會議，帶了一場專門練「沒有人想講的那些對話」的工作坊，然後談到一個你還沒決定要不要接的職位。這三件事對你的英文要求是同一件：時間要講準。',
        },

        {
          t: 'summary',
          en: 'Hosting a two-day commercial meeting is three jobs at once. You review what the year actually produced, you align everyone on where next year goes, and you make the new people feel like they belong — which is what the ice-breaker was for, not decoration. Then the workshop took the opposite approach: instead of talking about skills, it put real problems on the table and made people say the difficult sentence out loud. A hospital expects something from a research collaboration that you cannot promise. A system goes down and the customer needs an answer today. The shape of a good answer in English is always the same three moves — understand what they are worried about, state the limit plainly, offer the next step you can actually take — and patient safety is the reason the limit exists, not an excuse for it.',
          zh: '主持一場兩天的商業會議，是同時做三件事：回顧這一年真正產出了什麼、讓所有人對明年的方向對齊，以及讓新人覺得自己是這裡的一份子——破冰活動是為了這個，不是為了熱鬧。接著工作坊走的是相反的路：不談技巧，而是把真實的難題放上桌，逼大家把那句難講的話說出口。醫院對研究合作有一個你無法承諾的期待；設備出狀況，而客戶今天就要一個答案。英文裡一個好回答的形狀永遠是同樣三步——先理解他們在急什麼、把限制講清楚、提出你真的做得到的下一步——而病人安全是那個限制存在的理由，不是拿來擋人的藉口。',
        },

        {
          t: 'fix',
          en: 'Your own sentences, repaired',
          zh: '你自己的句子，修過一遍',
          hintEn: 'These are exactly as you said them. Four of the five have the same thing wrong with them — see if you can spot the pattern before you tap.',
          hintZh: '這幾句和你說的一模一樣。五句裡有四句錯的是同一件事——點開之前，先看看你找不找得到那個規律。',
          items: [
            {
              wrong: 'I need to guide the today’s commercial meeting to refresh our this year all our contribution.',
              right: 'I needed to lead the commercial meeting and review what we’d accomplished over the year.',
              whyEn: 'You are telling me about last week, so "needed". Then three word choices. A meeting is something you lead or chair; "guide" is for showing a person the way. "Refresh" is for a memory or a screen, not for achievements — you wanted "review". And "our this year all our contribution" has three possessives competing; English puts the whole idea in one phrase: "what we’d accomplished over the year".',
              whyZh: '你在講的是上週的事，所以用 needed。接著是三個用詞。會議用 lead 或 chair；guide 是帶著某個人走。refresh 用在記憶或畫面，不用在成果——你要的是 review。至於 our this year all our contribution，一個片語裡有三個所有格在搶位置；英文會把整個意思收成一句：what we’d accomplished over the year。',
            },
            {
              wrong: 'So that’s why I host a two-day commercial meeting, invite the capital team, marketing team.',
              right: 'That’s why I hosted a two-day commercial meeting and invited the capital and marketing teams.',
              whyEn: 'The same thing twice in one sentence — hosted, invited. This is the habit to fix before any other, because it shows up every single time you describe your own work, and in English the tense is the only signal that it is finished. Also, when two teams share a word, they share the "the" too: "the capital and marketing teams", not "the capital team, marketing team".',
              whyZh: '同一個問題在一句話裡出現兩次——hosted、invited。這是其他都先放一邊、最該先改的習慣，因為你每次描述自己做過的事它都會出現，而英文裡唯一能表示「已經做完」的訊號就是時態。另外，兩個團隊共用一個字時，the 也共用：the capital and marketing teams，不是 the capital team, marketing team。',
            },
            {
              wrong: 'Sometimes we really cannot promise our surgery every weekend.',
              right: 'We can’t always guarantee that we’ll be able to support surgeries on weekends.',
              whyEn: 'Two repairs and one upgrade. The surgeries are not yours — the surgeon performs them, your team supports them, so "support surgeries". And "sometimes we cannot" puts the spotlight on the times you fail; "we can’t always" says the same fact from the other end and is the standard way to soften a refusal in English. That is exactly what the sentence was reaching for.',
              whyZh: '兩處要修，一處升級。手術不是你們的——開刀的是醫師，你的團隊是支援，所以是 support surgeries。另外，sometimes we cannot 把焦點打在「做不到的那幾次」；we can’t always 講的是同一個事實，但從另一端說起，這是英文裡婉轉拒絕的標準說法，而那正是這句話本來想做的事。',
            },
            {
              wrong: 'And lay out my team member easier to understand on the same page and have a discussion and share discussion with their surgeon on the same page.',
              right: 'Having everything on one page makes it easier for my team to understand the key points and discuss them with their surgeons.',
              whyEn: 'The frame you need is "make it easier for someone to do something" — your version has "easier to understand" with nobody doing the understanding. And watch "on the same page": in English that is an idiom meaning that people agree with each other. You meant it literally, so it is "on one page". Both appear in your sentence, which is how you can hear that two different ideas got folded into one phrase.',
              whyZh: '你要的句型是 make it easier for someone to do something——你的版本裡 easier to understand 沒有「誰在理解」。另外要小心 on the same page：在英文裡那是一個慣用語，意思是「大家有共識」。你指的是字面上的「同一頁」，所以要用 on one page。你那句話裡兩個意思都有，這正好可以聽出來：兩個不同的想法被折進了同一個片語。',
            },
            {
              wrong: 'Yeah, no one is a perfect already. Uh already. Prepare for the next position. Yeah.',
              right: 'No one is ever completely ready for their next role.',
              whyEn: 'Perfect is an adjective, so no "a". But the bigger thing is that "perfect" is not the word you wanted — nobody is asking you to be perfect, they are asking whether you are ready, and those are different standards. "Ever" is also doing the work "already" was trying to do: no one, at any point, not yet and not later either. It is a good sentence once it is straightened out, and worth having ready.',
              whyZh: 'perfect 是形容詞，所以前面不加 a。但更重要的是，perfect 不是你要的那個字——沒有人要求你完美，他們問的是你準備好了沒有，這是兩種不同的標準。另外，ever 做的正是 already 想做的事：沒有任何人，在任何時候，現在不會，以後也不會。這句話理順之後其實很好，值得先準備好。',
            },
          ],
        },

        {
          t: 'contrast',
          en: 'Not a mistake — a different invitation',
          zh: '這不是錯，是邀請的方式不同',
          hintEn: 'Your workshop question was correct English and it worked. The second version is worth having as well, because it asks people for something slightly different.',
          hintZh: '你在工作坊問的那個問題，英文沒有錯，而且有效。第二個版本也值得留著，因為它向大家要的東西稍微不一樣。',
          coldEn: 'What you asked',
          coldZh: '你當時問的',
          warmEn: 'Another way in',
          warmZh: '另一種問法',
          items: [
            {
              caseEn: 'Opening the role-play',
              caseZh: '帶出角色扮演',
              cold: {
                en: 'When you face a challenge, how can you use those three skills?',
                zh: '當你遇到難題時，你可以怎麼用那三個技巧？',
              },
              warm: {
                en: 'How could you apply those three skills in a challenging situation?',
                zh: '在一個棘手的情境裡，你會怎麼運用那三個技巧？',
              },
              whyEn: '"How can you" asks what is possible, and people answer it correctly. "How could you" asks them to imagine, and people answer it honestly — which is what a workshop is for. "Apply" is also the verb that goes with skills in this kind of discussion; "use" is fine but flatter.',
              whyZh: 'How can you 問的是「有沒有可能」，大家會給你正確答案。How could you 是請他們想像，大家會給你誠實的答案——而那才是工作坊要的。另外，在這類討論裡，和 skills 搭配的動詞是 apply；use 沒有錯，只是平一些。',
            },
          ],
        },

        {
          t: 'note',
          en: 'On the same page, and on one page',
          zh: 'on the same page 和 on one page',
          bodyEn: 'This one is worth keeping separate in your head, because you used both meanings in a single sentence. "We’re on the same page" means we agree — it has nothing to do with paper and you would never say "on the same paper". "Everything is on one page" is literal: one page, one screen, one document. Your point was about the literal page, and it is a good point: a team that is looking at one page can have a conversation about it, and a team holding six attachments cannot.',
          bodyZh: '這一組值得在腦子裡分開放，因為你在同一句話裡把兩個意思都用上了。We’re on the same page 的意思是「我們有共識」，和紙沒有關係，你也不會說 on the same paper。Everything is on one page 則是字面的：一頁、一個畫面、一份文件。你要說的是字面上的那一頁，而且說得很對：一個團隊看著同一頁，才有辦法針對它討論；手上拿著六個附件的團隊沒辦法。',
        },

        {
          t: 'phrases',
          en: 'Hosting: opening, aligning, bringing people in',
          zh: '主持：開場、對齊、把人帶進來',
          items: [
            {
              en: 'I hosted a two-day meeting.',
              zh: '我主持了一場兩天的會議。',
              eg: 'Last week I hosted a two-day commercial meeting.',
              egZh: '上週我主持了一場兩天的商業會議。',
            },
            {
              en: 'Let’s review what we accomplished this year.',
              zh: '我們來回顧今年做成了什麼。',
              eg: 'Before we look forward, let’s review what we accomplished this year.',
              egZh: '在往前看之前，我們先回顧今年做成了什麼。',
            },
            {
              en: 'get everyone aligned on …',
              zh: '讓大家對⋯⋯有共識',
              eg: 'The point of day two was to get everyone aligned on next year’s priorities.',
              egZh: '第二天的重點，是讓大家對明年的優先順序有共識。',
            },
            {
              en: 'Let’s start with a quick round of introductions.',
              zh: '我們先快速自我介紹一輪。',
              eg: 'We have a few new faces, so let’s start with a quick round of introductions.',
              egZh: '今天有幾位新同事，我們先快速自我介紹一輪。',
            },
            {
              en: 'Tell us your role and what you’re responsible for.',
              zh: '說說你的職務，還有你負責什麼。',
              eg: 'In one minute: tell us your role and what you’re responsible for.',
              egZh: '一分鐘就好：說說你的職務，還有你負責什麼。',
            },
            {
              en: 'We’re on the same page.',
              zh: '我們有共識了。',
              eg: 'Good — it sounds like we’re on the same page about the timeline.',
              egZh: '很好——聽起來我們對時程已經有共識了。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'When you have to say no',
          zh: '必須說不的時候',
          items: [
            {
              en: 'I understand why this is urgent for you.',
              zh: '我明白這件事對你來說為什麼緊急。',
              eg: 'I understand why this is urgent for you — you have a list on Monday.',
              egZh: '我明白這件事對你來說為什麼緊急——你週一就有一台刀。',
            },
            {
              en: 'We can’t always guarantee …',
              zh: '我們沒辦法每次都保證⋯⋯',
              eg: 'We can’t always guarantee weekend support, and I’d rather tell you that now.',
              egZh: '我們沒辦法每次都保證週末有支援，這件事我寧可現在就告訴你。',
            },
            {
              en: 'What I can do is …',
              zh: '我可以做到的是⋯⋯',
              eg: 'What I can do is get you confirmed cover for the first two cases.',
              egZh: '我可以做到的是，幫你把前兩台刀的支援確認下來。',
            },
            {
              en: 'Here’s where we are right now.',
              zh: '目前的狀況是這樣。',
              eg: 'Here’s where we are right now, and here’s what happens next.',
              egZh: '目前的狀況是這樣，接下來會這樣進行。',
            },
            {
              en: 'patient safety has to come first',
              zh: '病人安全必須排在第一',
              eg: 'I know this is frustrating, but patient safety has to come first.',
              egZh: '我知道這很讓人著急，但病人安全必須排在第一。',
            },
            {
              en: 'I’ll come back to you by …',
              zh: '我會在⋯⋯之前回覆你',
              eg: 'I’ll come back to you by Thursday either way.',
              egZh: '不管結果如何，我星期四前會回覆你。',
            },
            {
              en: 'No one is ever completely ready.',
              zh: '沒有人會完全準備好。',
              eg: 'No one is ever completely ready for the next role — you decide and then you learn it.',
              egZh: '沒有人會對下一個職位完全準備好——你先決定，然後才學會。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'get everyone', b: 'aligned' },
            { a: 'What I can', b: 'do is…' },
            { a: 'we can’t always', b: 'guarantee' },
            { a: 'patient safety has', b: 'to come first' },
            { a: 'on the same', b: 'page' },
            { a: 'I hosted', b: 'a two-day meeting' },
            { a: 'no one is ever', b: 'completely ready' },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'That’s why I ___ a two-day commercial meeting last week.',
              textZh: '所以上週我主持了一場兩天的商業會議。',
              options: ['hosted', 'host', 'am hosting'],
              answer: 0,
              why: {
                en: 'Last week is finished, so the verb has to be. This is the one habit that, once fixed, makes everything you say about your own work sound more senior — because the listener stops having to work out when it happened.',
                zh: '上週已經結束了，動詞就得跟著結束。這個習慣一旦改掉，你講自己工作的每一句話都會聽起來更有份量——因為聽的人不必再自己推算那是什麼時候的事。',
              },
            },
            {
              text: 'Having everything on ___ page makes it easier for the team to discuss it.',
              textZh: '把所有東西放在同一頁上，團隊討論起來比較容易。',
              options: ['one', 'the same', 'a same'],
              answer: 0,
              why: {
                en: 'You mean one physical page. "On the same page" would mean the team already agrees — which is the result you want, not the thing you are describing.',
                zh: '你指的是實際的一頁。on the same page 的意思會變成「團隊已經有共識」——那是你想要的結果，不是你正在描述的東西。',
              },
            },
            {
              text: 'We can’t always ___ that we’ll be able to support surgeries on weekends.',
              textZh: '我們沒辦法每次都保證週末有辦法支援手術。',
              options: ['guarantee', 'promise our', 'sure'],
              answer: 0,
              why: {
                en: 'Guarantee is the verb for a commitment about future service. And "can’t always" is the move that keeps the relationship: it tells the truth without making this particular customer the problem.',
                zh: 'guarantee 是「對未來的服務做出承諾」的動詞。另外，can’t always 是保住關係的那一步：它說了實話，又沒有把眼前這位客戶變成問題本身。',
              },
            },
            {
              text: 'No one is ___ completely ready for their next role.',
              textZh: '沒有人會對下一個職位完全準備好。',
              options: ['ever', 'already', 'yet'],
              answer: 0,
              why: {
                en: '"Ever" reaches across all time, which is what makes the sentence reassuring rather than just an excuse: not now, and not later either, for anybody. "Already" and "yet" both point at one moment.',
                zh: 'ever 涵蓋的是所有時間，這正是讓這句話變成一種安慰而不是藉口的原因：不只是現在，以後也一樣，對任何人都一樣。already 和 yet 都只指向某一個時間點。',
              },
            },
          ],
        },

        {
          t: 'discuss',
          en: 'Talk these through',
          zh: '這幾題一起談',
          items: [
            {
              en: 'In the workshop you used real problems instead of made-up ones. What did that cost you, and what did it buy?',
              zh: '工作坊裡你用的是真實的難題，不是編出來的。這樣做讓你付出了什麼，又換到了什麼？',
              starters: [
                { en: 'People were less willing to speak at first.', zh: '一開始大家比較不敢開口。' },
                { en: 'But nobody could pretend the answer was easy.', zh: '但沒有人能假裝答案很簡單。' },
                { en: 'They practised the sentence they will actually have to say.', zh: '他們練到的是真的要說出口的那句話。' },
              ],
            },
            {
              en: 'A customer is angry and you cannot give them what they want. Which comes first in English — the limit, or the understanding?',
              zh: '客戶很生氣，而你給不了他要的東西。英文裡哪一個先說——限制，還是理解？',
              starters: [
                { en: 'Understanding first, or the limit sounds like a brush-off.', zh: '先講理解，不然限制聽起來像在打發人。' },
                { en: 'But not too long, or it sounds like you are stalling.', zh: '但也不能太長，否則像在拖。' },
                { en: 'Then the limit, then one thing you can actually do.', zh: '接著講限制，然後講一件你真的做得到的事。' },
              ],
            },
            {
              en: 'You said the marketing team could turn congress content into something the clinical team can use. What would that actually be — and who decides it is good enough?',
              zh: '你說行銷團隊可以把學會活動的內容變成臨床團隊用得上的東西。那具體會是什麼——又由誰來判斷夠不夠好？',
              starters: [
                { en: 'Something a rep can open in front of a surgeon.', zh: '業務可以當著醫師的面打開的東西。' },
                { en: 'One page, not a deck and six attachments.', zh: '一頁，而不是一份簡報加六個附件。' },
                { en: 'The person who has to use it on Monday decides.', zh: '由星期一真的要拿去用的人來決定。' },
              ],
            },
            {
              en: 'You said no one is ever completely ready. If that is true, what would you be checking for in an interview instead?',
              zh: '你說沒有人會完全準備好。如果真是這樣，那你在面試裡該檢視的是什麼？',
              starters: [
                { en: 'Whether the gap is something I can close in a year.', zh: '那個落差是不是我一年內補得起來。' },
                { en: 'Whether I want the problems that come with it.', zh: '我想不想要隨之而來的那些問題。' },
                { en: 'Talking to them is how I find out what I don’t know.', zh: '跟他們談，是我發現自己不知道什麼的方法。' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Three minutes: the conversation you would rather not have',
          zh: '三分鐘：那場你寧可不要的對話',
          instructionEn: 'Pick one of the situations below — a real one, not a tidy one. Plan the three moves in notes, then I will play the customer and I will not be reasonable straight away. Your job is to get through all three moves without promising anything you cannot deliver. Afterwards, tell me in past tense what you just did: "I explained…, I offered…" — that part is the English exercise.',
          instructionZh: '從下面挑一個情境——挑真實的，不要挑乾淨的。用筆記把三個步驟想好，然後我會扮演客戶，而且不會一開始就講道理。你的任務是把三步走完，而且不承諾任何你做不到的事。結束之後，用過去式告訴我你剛剛做了什麼：「I explained…, I offered…」——那一段才是英文的練習。',
          prompts: [
            { en: 'A system is down and the list is on Monday.', zh: '設備出狀況，而星期一就有刀。' },
            { en: 'A hospital expects more from a research collaboration than you can commit to.', zh: '醫院對研究合作的期待，超過你能承諾的範圍。' },
            { en: 'A surgeon wants weekend support you cannot guarantee.', zh: '醫師要的週末支援，你沒辦法保證。' },
          ],
          checklist: [
            { en: 'I understand why this is urgent for you.', zh: '我明白這件事對你來說為什麼緊急。' },
            { en: 'Here’s where we are right now.', zh: '目前的狀況是這樣。' },
            { en: 'We can’t always guarantee…', zh: '我們沒辦法每次都保證⋯⋯' },
            { en: 'What I can do is…', zh: '我可以做到的是⋯⋯' },
            { en: 'patient safety has to come first', zh: '病人安全必須排在第一' },
            { en: 'I’ll come back to you by…', zh: '我會在⋯⋯之前回覆你' },
          ],
          frames: [
            { en: 'What they are actually worried about: ___', zh: '他們真正在擔心的是：＿＿' },
            { en: 'The limit, in one plain sentence: ___', zh: '限制，用一句白話講：＿＿' },
            { en: 'The next step I can genuinely take: ___', zh: '我真的做得到的下一步：＿＿' },
            { en: 'Afterwards, in past tense: I explained ___ and offered ___', zh: '結束後用過去式：我說明了＿＿，並提出了＿＿' },
          ],
        },

        {
          t: 'note',
          en: 'Before our next lesson',
          zh: '下次上課之前',
          bodyEn: 'Two things. First, write five sentences about something you did last month — any five — and check every verb for tense before you send them. That is the whole exercise; it is the habit from the repaired list above, practised deliberately once. Second, if the interview happens, write down one question you were asked that you did not have good English for, exactly as it was asked. We will build the answer together.',
          bodyZh: '兩件事。第一，寫五句話描述你上個月做過的某件事——任何五句都可以——送出之前，把每一個動詞的時態都檢查一次。這就是全部的練習；它就是上面那份修過的句子裡那個習慣，刻意練一次。第二，如果真的去面試了，把一個你當下沒有好英文可以回答的問題寫下來，照它被問的樣子寫。我們一起把答案建起來。',
        },

        {
          t: 'note',
          en: 'Where these sentences come from',
          zh: '這些句子的來源',
          bodyEn: 'As in the last session, the sentences in the repaired list are taken from the recording of this lesson, in the order you said them, with the repetitions left in. Nothing here says the orthopaedics role has been taken or the congress tool has been built — both were things being thought about out loud, which is what a lesson is for.',
          bodyZh: '和上一堂一樣，修過的那些句子取自這堂課的錄音，照你說出來的順序排列，重複的地方也留著。這裡沒有任何一句表示那個骨科的職位已經接下來了，或是那個學會活動的工具已經做出來了——那兩件事當時都還在邊想邊說的階段，而那正是上課要做的事。',
        },
      ],
    },
    {
      id: 's6',
      n: 6,
      date: '2026-12-11',
      dateEn: '11 December 2026',
      dateZh: '2026 年 12 月 11 日',
      en: 'Say the principle, not just the number',
      zh: '講原則，不要只講數字',

      lens: { en: 'A year closing and a year being set', zh: '一年收尾，下一年定下來' },

      focus: [
        { en: 'The principle behind the number', zh: '數字背後的原則' },
        { en: 'Who can actually decide', zh: '誰才拍得了板' },
        { en: 'From what you did to what changed', zh: '從做了什麼，到改變了什麼' },
      ],

      blocks: [
        {
          t: 'lead',
          en: 'Four conversations in one lesson — next year’s quotas, the hospitals with volume but no uptake, the resources you want, and the year you have just finished. Every one of them goes wrong the same way: the number gets said and the reason for it does not.',
          zh: '一堂課裡四段對話——明年的配額、那些有量卻沒有採用率的醫院、妳想爭取的資源，以及剛結束的這一年。它們出錯的方式是同一種：數字說了，數字背後的理由沒說。',
        },

        {
          t: 'summary',
          en: 'A quota is a number and a principle. You have the principle — targets set against where each account is starting from, with room for managers to move things inside their own patch — but a number announced without it sounds arbitrary, and people argue with arbitrary. The same shape runs through the rest of the lesson. A hospital with high patient volume and low uptake is not a sales problem until you know what that hospital values and who in it can actually sign. A request for resources is not a request until it says what problem it solves and what the business gets back. And a year-end review that lists what you did is a list; it becomes a case when it says what changed because you did it. In English all four need you to say the second half out loud, because English does not let the listener infer it the way Chinese often does.',
          zh: '一個配額是一個數字加一個原則。原則妳有——目標是按每個帳戶自己的起點來訂，主管在自己的範圍內還有調整的空間——但一個沒有原則的數字聽起來就是隨便訂的，而隨便訂的東西，人家一定會吵。這堂課其餘的部分是同一個形狀。一家病患量大、採用率低的醫院，在妳知道那家醫院看重什麼、以及裡面誰才真的簽得下去之前，都還不是一個業務問題。一個爭取資源的請求，在它說清楚要解決什麼問題、公司能得到什麼之前，也還不是一個請求。而一份列出做過哪些事的年終回顧，就只是一份清單；要它變成一個論述，得說出「因為做了這些，什麼改變了」。英文裡這四件事都需要妳把後半句說出口，因為英文不像中文，不會讓聽的人自己補。',
        },

        {
          t: 'fix',
          en: 'Your own sentences, repaired',
          zh: '你自己的句子，修過一遍',
          hintEn: 'These are exactly as you said them. Find the problem yourself first, then tap the sentence to check. Two of them are the tense habit from last time.',
          hintZh: '這幾句和你說的一模一樣。先自己找找看，再點一下句子對答案。其中兩句是上次那個時態的老問題。',
          items: [
            {
              wrong: 'We need to final our next year… the quota.',
              right: 'We need to finalize next year’s quotas for each CSM.',
              whyEn: '“Final” is an adjective — the verb is “finalize”. Then “our next year… the quota” puts the possessive on the wrong word: it is not our year, it is next year’s quotas. English hangs the possessive on the time, and there is one quota per manager, so it is plural.',
              whyZh: 'final 是形容詞，動詞是 finalize。接著，our next year… the quota 把所有格掛錯了地方：那不是「我們的明年」，而是「明年的配額」。英文把所有格掛在時間上。另外每位主管各有一個配額，所以要用複數。',
            },
            {
              wrong: 'Some key accounts, their adoption rate is already higher than more than 20%.',
              right: 'Some of our key accounts already have adoption rates above 20%.',
              whyEn: 'Two things. “Higher than more than” is two comparisons crashing into each other — pick one: “above 20%” or “higher than 20%”. And the sentence shape is Chinese: you name the topic, pause, then comment on it. English will not wait; the owner has to go inside the sentence — “some of our key accounts have…”. This is the structure worth watching for, because it will show up every time a sentence starts with a group of things.',
              whyZh: '兩件事。higher than more than 是兩個比較級撞在一起——挑一個就好：above 20% 或 higher than 20%。另外，這個句型是中文的：先把主題講出來，停一下，再評論它。英文不會等妳，擁有者必須放進句子裡——some of our key accounts have…。這個結構值得特別注意，因為只要一個句子是從「某一群東西」開頭，它就會出現。',
            },
            {
              wrong: 'The total number is cannot change.',
              right: 'The overall target is fixed, but each manager can adjust how it’s split across accounts.',
              whyEn: '“Is cannot” is two verbs fighting — you started with “is fixed” and finished with “cannot change”, which is what happens when the Chinese 「是不能變的」 is sitting underneath. Either half works alone. The more useful repair is the second clause: a limit with no room named next to it sounds like a wall, and the room was the whole reason you brought it up.',
              whyZh: 'is cannot 是兩個動詞在搶——妳開頭用的是 is fixed，結尾用的是 cannot change，這就是底下墊著中文「是不能變的」時會發生的事。兩半單獨用都可以。但更有用的修正在第二個子句：一個沒有同時說明「還有多少空間」的限制，聽起來就是一道牆，而那個空間才是妳提這件事的原因。',
            },
            {
              wrong: 'Based on our analysis… we need you [to] put the resource to us.',
              right: 'Our analysis shows where the growth potential is. Here’s the support we need from each team.',
              whyEn: 'Resources are allocated to a team, or you ask a team for support — “put the resource to us” is neither. But the real repair is whose sentence it is. “We need you to give us resources” is about what you want. “Here is where the growth is, and here is the support we need” is about what the business gets, and it is the same ask arriving in a room that is now willing to hear it.',
              whyZh: '資源是 allocated to 一個團隊，或者妳 ask a team for support——put the resource to us 兩者都不是。但真正要修的是「這句話是誰的」。we need you to give us resources 講的是妳想要什麼；here is where the growth is, and here is the support we need 講的是公司能得到什麼。同一個請求，但它抵達的是一個已經願意聽的房間。',
            },
            {
              wrong: 'Our team can still increase the system usage from the 220 to the 232.',
              right: 'Despite the nursing shortage, our team increased utilization from 220 to 232 cases per system.',
              whyEn: 'It is done, so “increased” — that is the second time this lesson. “Can still” was reaching for “despite”, and “despite” is worth the effort: name the obstacle in the same sentence and the achievement doubles in size, because the listener now knows what it cost. Also no “the” in front of a bare number, and “utilization” is the word your own reporting already uses.',
              whyZh: '事情已經做完了，所以是 increased——這是這堂課第二次。can still 想講的是 despite，而 despite 值得花力氣學：把阻礙寫進同一個句子，成果的份量會翻倍，因為聽的人這時才知道它的代價。另外，單獨的數字前面不加 the；而 utilization 本來就是妳們報表裡用的那個字。',
            },
          ],
        },

        {
          t: 'note',
          en: 'Three words that were nearly right',
          zh: '三個差一點的字',
          bodyEn: 'These three are not in the repaired list above, because the word you chose was the right idea — it was the company it keeps that slipped. First: you said “find the balance among expectations from different departments”. The fixed phrase is “strike a balance between”, and “the expectations of different departments” keeps the ownership tight. Second: you said “return rate” for what a hospital gets back on its investment; “return rate” in a retail context means the rate at which goods are sent back, so the phrase you want is “return on investment”, or ROI. Third: “had an odyssey”. An odyssey is a long journey full of trials — you do not have one, a journey is one: “her career journey has been quite an odyssey”. All three are collocation rather than grammar, which is why a dictionary will not catch them and why they are worth writing down.',
          bodyZh: '這三個沒有放進上面那份修正清單，因為妳挑的字本身是對的意思——走掉的是它的搭配。第一：妳說的是 find the balance among expectations from different departments。固定搭配是 strike a balance between，而 the expectations of different departments 可以把歸屬收緊。第二：講醫院投入後能得到什麼回報時，妳用了 return rate；return rate 在零售情境裡指的是退貨率，妳要的是 return on investment，也就是 ROI。第三：had an odyssey。odyssey 是一段漫長又充滿考驗的旅程——不是「擁有」一段，而是「那段旅程就是」一段：her career journey has been quite an odyssey。這三個都是搭配問題而不是文法問題，所以查字典查不出來，也因此才值得記下來。',
        },

        {
          t: 'phrases',
          en: 'Quotas and where the resources go',
          zh: '配額，以及資源往哪裡去',
          items: [
            {
              en: 'finalize',
              zh: '敲定',
              eg: 'We need to finalize next year’s quotas before the end of the month.',
              egZh: '我們要在月底前把明年的配額敲定。',
            },
            {
              en: 'The reason we changed this policy is that …',
              zh: '我們之所以調整這個做法，是因為⋯⋯',
              eg: 'The reason we changed this policy this year is that we wanted the targets to reflect each account’s starting point.',
              egZh: '我們今年之所以調整這個做法，是因為我們希望目標能反映每個帳戶自己的起點。',
            },
            {
              en: 'strike a balance between …',
              zh: '在⋯⋯之間取得平衡',
              eg: 'We’re trying to strike a balance between the expectations of different departments.',
              egZh: '我們想在各部門的期待之間取得平衡。',
            },
            {
              en: 'They can make some adjustments to …',
              zh: '他們可以針對⋯⋯做一些調整',
              eg: 'The total is fixed, but they can make some adjustments to individual account targets.',
              egZh: '總量是固定的，但他們可以針對個別帳戶的目標做一些調整。',
            },
            {
              en: 'our principles for resource allocation',
              zh: '我們資源分配的原則',
              eg: 'Before I give you the numbers, let me explain our principles for resource allocation.',
              egZh: '在我給各位數字之前，先說明一下我們資源分配的原則。',
            },
            {
              en: 'The resources are spread across several departments.',
              zh: '資源分散在好幾個部門。',
              eg: 'Part of the problem is that the resources are spread across several departments.',
              egZh: '問題有一部分在於，資源分散在好幾個部門。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Hospitals, and who can actually decide',
          zh: '醫院，以及誰才拍得了板',
          items: [
            {
              en: 'the hospital’s board',
              zh: '那家醫院的董事會',
              eg: 'The decision has to go to the hospital’s board, not just the department head.',
              egZh: '這個決定要送到醫院董事會，不是科主任就能定。',
            },
            {
              en: 'have constructive discussions',
              zh: '進行有建設性的討論',
              eg: 'It’s hard to have constructive discussions if the decision-makers aren’t in the room.',
              egZh: '如果拍板的人不在場，很難進行有建設性的討論。',
            },
            {
              en: 'return on investment (ROI)',
              zh: '投資報酬',
              eg: 'Some hospitals care about publications; others want to see the return on investment.',
              egZh: '有些醫院看重的是發表，有些要看到投資報酬。',
            },
            {
              en: 'They take it for granted.',
              zh: '他們把它當成理所當然。',
              eg: 'After three years of weekend cover, they take our support for granted.',
              egZh: '週末支援做了三年，他們把我們的支援當成理所當然了。',
            },
            {
              en: 'renovation projects',
              zh: '翻修工程',
              eg: 'Their budget is tied up in renovation projects until next summer.',
              egZh: '他們的預算卡在翻修工程上，要到明年夏天才會鬆。',
            },
            {
              en: 'prove / suggest',
              zh: '證明／顯示',
              eg: 'The project proved that the approach works. With less data I’d say it suggests the approach works.',
              egZh: '這個專案證明了這個做法可行。如果數據還不夠，就說它「顯示」這個做法可行。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Describing what an organisation is like',
          zh: '描述一個組織是什麼樣子',
          items: [
            {
              en: 'bureaucracy',
              zh: '官僚體制、繁複的行政流程',
              eg: 'Internally I’d call it bureaucracy; to the customer I’d say it’s a lengthy approval process.',
              egZh: '對內我會說那是官僚；對客戶我會說那是一個比較長的審核流程。',
            },
            {
              en: 'stable yet rigid',
              zh: '穩定，但不容易變通',
              eg: 'Their system is stable yet rigid — nothing breaks, and nothing moves.',
              egZh: '他們的制度穩定但不容易變通——不會出事，也不會前進。',
            },
            {
              en: 'flexible but fragile',
              zh: '有彈性，但容易出問題',
              eg: 'Our process is flexible but fragile: it relies heavily on one person.',
              egZh: '我們的流程有彈性但容易出問題：它太依賴某一個人。',
            },
            {
              en: 'a viable option',
              zh: '一個可行的選項',
              eg: 'In the meeting I’d say it’s a pretty viable option; in the written proposal, just “a viable option”.',
              egZh: '在會議上我會說 a pretty viable option；寫進提案就用 a viable option 就好。',
            },
          ],
        },

        {
          t: 'phrases',
          en: 'Looking back on the year, and on the career',
          zh: '回顧這一年，以及這條路',
          items: [
            {
              en: 'reflect on',
              zh: '回顧、反思',
              eg: 'Before we set next year’s targets, it’s worth reflecting on what we achieved this year.',
              egZh: '在訂明年的目標之前，值得先回顧一下今年做成了什麼。',
            },
            {
              en: 'quite an odyssey',
              zh: '一段漫長而充滿考驗的旅程',
              eg: 'Her career journey has been quite an odyssey.',
              egZh: '她這一路走來，是一段漫長而充滿考驗的旅程。',
            },
            {
              en: 'a toxic work environment',
              zh: '有毒的工作環境',
              eg: 'She left because it was a toxic work environment, and she says so plainly now.',
              egZh: '她離開是因為那是一個有毒的工作環境，而她現在講得很直接。',
            },
          ],
        },

        {
          t: 'contrast',
          en: 'The half of the sentence that gets left out',
          zh: '最常被省掉的那半句',
          hintEn: 'Neither version on the left is wrong. They are just where most people stop — and the second column is the half that makes it a case rather than a list.',
          hintZh: '左邊兩句都沒有錯，那只是大多數人停下來的地方。右邊那一半，才是讓它從一份清單變成一個論述的關鍵。',
          coldEn: 'What you did',
          coldZh: '妳做了什麼',
          warmEn: 'What changed because of it',
          warmZh: '因此改變了什麼',
          items: [
            {
              caseEn: 'A programme you started',
              caseZh: '妳啟動的一項計畫',
              cold: {
                en: 'I helped start the cross-functional sessions this year.',
                zh: '今年我協助啟動了跨部門的情境討論。',
              },
              warm: {
                en: 'I helped start the cross-functional sessions, and the teams now discuss strategy in the same language instead of three different ones.',
                zh: '我協助啟動了跨部門的情境討論，現在各部門談策略時用的是同一套語言，而不是三套。',
              },
              whyEn: 'The first sentence is safe and nobody will question it, which is also why nobody will remember it. The second one names the thing that is now true and was not true in January. That is what a review is being read for, and it is the only part that argues for next year’s resources.',
              whyZh: '第一句很安全，沒有人會質疑它，但也因此沒有人會記得它。第二句說出了一件「現在成立、一月時不成立」的事。那才是別人讀年終回顧時要看的東西，也是唯一能替明年的資源說話的部分。',
            },
            {
              caseEn: 'A group of accounts you worked on',
              caseZh: '妳投入的一批帳戶',
              cold: {
                en: 'We worked with a group of low-utilisation hospitals this year.',
                zh: '今年我們投入了一批使用量偏低的醫院。',
              },
              warm: {
                en: 'Two-thirds of them now clear the threshold, and the capital team has taken the conversation on from there.',
                zh: '其中三分之二現在已經達到門檻，後面的討論也由資本團隊接手了。',
              },
              whyEn: 'Notice that the second version is shorter, not longer. It drops the effort and keeps the result, including who picked it up afterwards — which is the detail that shows the work did not stop when you stopped pushing it.',
              whyZh: '注意第二個版本比較短，不是比較長。它拿掉了過程，留下結果，而且包含了「後來誰接手」——這個細節證明了這件事沒有因為妳不推就停下來。',
            },
          ],
        },

        {
          t: 'match',
          en: 'Which half goes with which',
          zh: '配對：哪一半接哪一半',
          hintEn: 'Tap a phrase on the left, then its partner on the right.',
          hintZh: '先點左邊的字，再點右邊跟它配對的那個。',
          pairs: [
            { a: 'strike a', b: 'balance' },
            { a: 'return on', b: 'investment' },
            { a: 'reflect on', b: 'what we achieved' },
            { a: 'take our support', b: 'for granted' },
            { a: 'stable yet', b: 'rigid' },
            { a: 'flexible but', b: 'fragile' },
            { a: 'allocate', b: 'resources' },
          ],
        },

        {
          t: 'gap',
          en: 'Choose the phrase that fits',
          zh: '選出適合的片語',
          items: [
            {
              text: 'We need to ___ next year’s quotas before the end of the month.',
              textZh: '我們要在月底前把明年的配額敲定。',
              options: ['finalize', 'final', 'finally'],
              answer: 0,
              why: {
                en: '“Final” is the adjective, “finally” the adverb; the verb is “finalize”. English builds verbs out of adjectives this way all the time — formalize, prioritize, standardize — and the -ize ending is the signal that something is being made that way.',
                zh: 'final 是形容詞，finally 是副詞，動詞是 finalize。英文常用這種方式把形容詞變成動詞——formalize、prioritize、standardize——字尾的 -ize 就是「把某樣東西變成那樣」的訊號。',
              },
            },
            {
              text: 'We’re trying to strike a ___ between the expectations of different departments.',
              textZh: '我們想在各部門的期待之間取得平衡。',
              options: ['balance', 'balanced', 'balancing'],
              answer: 0,
              why: {
                en: 'Strike a balance is fixed — the noun, and “strike” rather than “find”. Collocations like this are not deducible; you either have heard them or you have not, which is why they are worth collecting one at a time.',
                zh: 'strike a balance 是固定說法——用名詞，而且動詞是 strike 不是 find。這類搭配推不出來，不是聽過就是沒聽過，所以才值得一個一個收集。',
              },
            },
            {
              text: 'Despite the nursing shortage, our team ___ utilization to 232 cases per system.',
              textZh: '儘管護理人力短缺，我們團隊仍把每套系統的使用量提高到 232 例。',
              options: ['increased', 'increase', 'can still increase'],
              answer: 0,
              why: {
                en: 'It is finished, so past tense — and once “despite” is carrying the obstacle, “can still” has no work left to do. Notice how much stronger the sentence is when the difficulty sits inside it rather than being left for the listener to guess.',
                zh: '事情已經做完了，所以用過去式——而且一旦 despite 扛起了「阻礙」這件事，can still 就沒事可做了。注意一下：當困難被寫進句子裡，而不是留給聽的人猜，這句話強了多少。',
              },
            },
            {
              text: 'Some hospitals care about publications; others want to see the return on ___.',
              textZh: '有些醫院看重的是論文發表，有些則想看到投資報酬。',
              options: ['investment', 'investing', 'invest'],
              answer: 0,
              why: {
                en: 'Return on investment — the noun, and it is the whole phrase or nothing. Watch out for “return rate”, which in a retail setting means the rate at which goods come back.',
                zh: 'return on investment——用名詞，而且這是一個完整的片語，不能拆。要小心 return rate，那在零售情境裡指的是退貨率。',
              },
            },
          ],
        },

        {
          t: 'discuss',
          en: 'Talk these through',
          zh: '這幾題一起談',
          items: [
            {
              en: 'If you announce the quota without the principle behind it, what happens in the room?',
              zh: '如果妳只公布配額，沒有講背後的原則，現場會發生什麼事？',
              starters: [
                { en: 'Everyone checks whether their own number is fair.', zh: '每個人都在算自己那個數字公不公平。' },
                { en: 'The discussion becomes about the number, not the plan.', zh: '討論會變成在談數字，而不是在談計畫。' },
                { en: 'With the principle, they can argue about the right thing.', zh: '講了原則，他們至少會吵對的東西。' },
              ],
            },
            {
              en: 'Knowing a hospital director well is not the same as that person being able to decide. How do you find out who signs — in English, without sounding like you are checking up on them?',
              zh: '跟院方主管熟，和那個人拍不拍得了板，是兩件事。英文要怎麼問出誰簽得下去，又不會聽起來像在查對方的底？',
              starters: [
                { en: 'Ask about the process, not about the person.', zh: '問流程，不要問人。' },
                { en: '“What does the approval path usually look like here?”', zh: '「你們這邊的核准流程通常是怎麼走的？」' },
                { en: 'Offer to prepare whatever the board will need.', zh: '主動說要幫忙準備董事會會需要的東西。' },
              ],
            },
            {
              en: 'Stable yet rigid, or flexible but fragile — which is your own team right now, and which would you rather it were?',
              zh: '穩定但不變通，還是有彈性但容易出問題——妳的團隊現在是哪一種？妳希望它是哪一種？',
              starters: [
                { en: 'Flexible, and it rests on too few people.', zh: '有彈性，而且撐在太少的人身上。' },
                { en: 'Rigid in the process, flexible in the people.', zh: '流程是硬的，人是軟的。' },
                { en: 'I’d trade some speed for something that survives me.', zh: '我願意用一些速度，換一個我不在也還在的東西。' },
              ],
            },
            {
              en: 'Listing what you did is the safest kind of year-end review, and the least useful. What makes the second half — what changed — hard to say out loud?',
              zh: '列出自己做過的事，是最安全的一種年終回顧，也是最沒有用的一種。「因此改變了什麼」這後半句，難說出口的原因是什麼？',
              starters: [
                { en: 'It sounds like claiming credit.', zh: '講出來很像在搶功。' },
                { en: 'In Chinese that would be too direct.', zh: '用中文講會太直接。' },
                { en: 'If I name the change, someone can check it.', zh: '一旦我說出那個改變，就有人可以去查證。' },
              ],
            },
          ],
        },

        {
          t: 'task',
          en: 'Three minutes: the proposal',
          zh: '三分鐘：那份提案',
          instructionEn: 'Take the idea you are already turning over — extending the low-utilisation approach to more hospitals. Fill the four frames in notes, not sentences, then pitch it to me for three minutes in English. I will be the person whose budget it comes out of, so I will ask what the business gets back, and I will ask it early. Record it, take one piece of feedback, run it again. Everything in the past tense has to stay in the past tense — that is the second thing I am listening for.',
          instructionZh: '把妳已經在想的那件事拿出來——把低使用量醫院那套做法推到更多醫院。用筆記把四個框填起來，不要寫成完整句子，然後用英文跟我提案三分鐘。我會扮演那個要出預算的人，所以我會問公司能得到什麼，而且我會很早就問。錄下來，接受一項回饋，再講一次。所有講過去的地方都必須維持過去式——那是我會聽的第二件事。',
          prompts: [
            { en: 'Extending this year’s approach to more hospitals.', zh: '把今年那套做法推到更多醫院。' },
            { en: 'A resource you asked for last year and did not get.', zh: '一項妳去年爭取過但沒拿到的資源。' },
            { en: 'Something you want to stop doing, and what it frees up.', zh: '一件妳想停掉的事，以及停掉之後空出什麼。' },
          ],
          checklist: [
            { en: 'The reason we changed this is that…', zh: '我們之所以調整這件事，是因為⋯⋯' },
            { en: 'Our analysis shows…', zh: '我們的分析顯示⋯⋯' },
            { en: 'Here’s the support we need from each team.', zh: '以下是我們需要各團隊提供的支援。' },
            { en: 'Despite…, we increased…', zh: '儘管⋯⋯，我們仍把⋯⋯提高到⋯⋯' },
            { en: 'return on investment', zh: '投資報酬' },
            { en: 'a viable option', zh: '一個可行的選項' },
          ],
          frames: [
            { en: 'The problem this solves, in one sentence: ___', zh: '這件事要解決的問題，一句話：＿＿' },
            { en: 'Which teams I need, and what from each: ___', zh: '我需要哪些團隊，各自要什麼：＿＿' },
            { en: 'What I will deliver, and by when: ___', zh: '我會交付什麼，什麼時候交：＿＿' },
            { en: 'What the business gets back: ___', zh: '公司能得到什麼：＿＿' },
          ],
        },

        {
          t: 'note',
          en: 'Before our next lesson',
          zh: '下次上課之前',
          bodyEn: 'Two things. First, write the opening of your year-end review — three sentences, and every one of them has to pair something you did with what changed because of it. Not a list. Second, take the quota announcement and write the one sentence that gives the principle, the sentence you would say before any number appears on the screen. Both are short on purpose; the work is in the thinking, not the length.',
          bodyZh: '兩件事。第一，把年終回顧的開場寫出來——三句話，而且每一句都要把「妳做了什麼」和「因此改變了什麼」配成一對。不要寫成清單。第二，針對配額的宣布，寫出那句給原則的話，也就是在任何數字出現在畫面上之前，妳會先說的那一句。兩題都刻意很短；功夫在想，不在長度。',
        },

        /* 來源寫在頁面上，不是只寫在這個檔案裡。 */
        {
          t: 'note',
          en: 'Where these sentences come from',
          zh: '這些句子的來源',
          bodyEn: 'As in the last two sessions, the repaired sentences are taken from the recording of this lesson, in the order you said them, with the pauses and restarts left in. Nothing else on this page carries a real figure: the growth percentages, the number of hospitals and the threshold you discussed are all deliberately left off, because they belong in your own reporting and nothing here needs them. The internal name of the cross-functional sessions is left off for the same reason. The one pair of numbers that did stay is inside a sentence of yours, where removing it would leave no sentence to work on.',
          bodyZh: '和前兩堂一樣，修過的句子取自這堂課的錄音，照妳說出來的順序排列，停頓和改口都留著。這一頁其他地方沒有任何一個真實數字：成長率、醫院家數、門檻，全都刻意沒有寫上去，因為它們屬於妳自己的報表，這裡用不到。那個跨部門討論的內部名稱也基於同樣的理由沒有寫。唯一留下來的那一組數字在妳自己的句子裡，拿掉就沒有句子可以練了。',
        },
      ],
    },
  ],
};
