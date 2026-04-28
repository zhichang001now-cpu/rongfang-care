export type Lang = "en" | "zh" | "ja";

export interface Step {
  id: string;
  guideText: string;
  inputType: "text" | "choice";
  choices?: string[];
  placeholder?: string;
  sectionLabel?: string;
}

export const STEPS: Record<Lang, Step[]> = {
  en: [
    {
      id: "welcome",
      guideText:
        "Before we begin, I'd like to get to know you a little.\n\nWe'll go through a series of questions — some personal, some medical — that together form a clear picture of your care wishes. There are no right or wrong answers. Take whatever time you need. You can pause and return at any point.",
      inputType: "choice",
      choices: ["I'm ready to begin"],
    },
    {
      id: "name",
      guideText:
        "May I ask your name?\n\nIt will appear on your Care Record. You can use your full name, a first name, or any name you prefer.",
      inputType: "text",
      placeholder: "Your name or preferred name...",
      sectionLabel: "Name",
    },
    {
      id: "values",
      guideText:
        "Let's start with what matters most to you.\n\nWhen you think about your life — not what you've achieved, but how you want to feel — what makes a day worth living? What would you most hate to lose?",
      inputType: "text",
      placeholder: "Take your time. There's no wrong answer...",
      sectionLabel: "What matters most to me",
    },
    {
      id: "proxy",
      guideText:
        "If there came a time when you could no longer speak or make decisions, someone would need to speak for you. This person is called a healthcare proxy or medical decision-maker.\n\nIs there someone you trust completely to make those decisions — someone who knows your values, not just your preferences?\n\nTell me about them.",
      inputType: "text",
      placeholder: "Who they are, why you trust them...",
      sectionLabel: "My healthcare decision-maker",
    },
    {
      id: "care_location",
      guideText:
        "If you were seriously ill and needed ongoing care, where would you most want to be?",
      inputType: "choice",
      choices: [
        "At home, with the people I love around me",
        "In a care facility or hospice, with professional support",
        "In a hospital, with full medical capability nearby",
        "I don't have a strong preference",
      ],
      sectionLabel: "Where I want to be cared for",
    },
    {
      id: "cpr",
      guideText:
        "I'd like to ask about a specific medical situation: cardiac arrest.\n\nIf your heart stopped beating, doctors could attempt CPR — chest compressions, rescue breathing, and sometimes electric shocks to restart the heart. CPR can be life-saving in some situations, but in others — particularly with serious underlying illness — it is unlikely to work, and can cause broken ribs and other injuries.\n\nIf your heart were to stop, what would you want?",
      inputType: "choice",
      choices: [
        "I want CPR attempted — try to revive me",
        "I want CPR only if there is a realistic chance of meaningful recovery",
        "I do not want CPR — I prefer a natural death if my heart stops",
        "I'm unsure — I'd want my doctor and proxy to decide together",
      ],
      sectionLabel: "My wishes regarding CPR",
    },
    {
      id: "ventilator",
      guideText:
        "Another situation: if you were unable to breathe on your own, a ventilator (breathing machine) could breathe for you. A tube would be placed in your throat.\n\nShort-term ventilator use can help people recover from surgery or acute illness. But if your condition is severe or irreversible, you might remain on the ventilator indefinitely.\n\nHow do you feel about this?",
      inputType: "choice",
      choices: [
        "I want a ventilator — keep me alive as long as possible",
        "I'm willing to try a ventilator, but only for a defined trial period",
        "I do not want a ventilator if there is no realistic hope of recovery",
        "I do not want a ventilator under any circumstances",
        "I'd want my doctor and proxy to decide based on the situation",
      ],
      sectionLabel: "My wishes regarding a ventilator",
    },
    {
      id: "artificial_nutrition",
      guideText:
        "If you were unable to eat or swallow, nutrition and fluids could be delivered through a feeding tube placed into your stomach.\n\nThis can sustain life when someone is expected to recover. But if there is no prospect of recovery, it may simply prolong the dying process.\n\nWhat are your wishes?",
      inputType: "choice",
      choices: [
        "I want artificial nutrition — sustain my life",
        "I'm willing to try it for a limited time to see if I improve",
        "I do not want artificial nutrition if I cannot recover",
        "I do not want artificial nutrition under any circumstances",
        "I'd want my doctor and proxy to decide",
      ],
      sectionLabel: "My wishes regarding artificial nutrition",
    },
    {
      id: "terminal",
      guideText:
        "Now, a broader question about terminal illness.\n\nIf you were told that you have a terminal illness — meaning that you will not recover, and death is expected within months — what would matter most to you in that time?\n\nWould you want aggressive treatment to extend your life as long as possible? Or would you focus on comfort, quality of time, and being with the people you love?",
      inputType: "choice",
      choices: [
        "I want every treatment available to extend my life",
        "I want treatment, but not if it causes significant suffering",
        "I want to focus on quality of life — comfort and time with loved ones",
        "I want purely comfort care — no life-extending treatment",
        "I would decide based on the specifics of the situation",
      ],
      sectionLabel: "My wishes if terminally ill",
    },
    {
      id: "vegetative",
      guideText:
        "One more specific scenario: persistent vegetative state.\n\nIf you were in a coma with no awareness and no expectation of recovery — permanently unconscious — what would you want?\n\nThis is one of the hardest questions. Take your time.",
      inputType: "choice",
      choices: [
        "I want to be kept alive — continue all life support",
        "I want a trial period, then reassess with my proxy and doctors",
        "I do not want life support continued — allow a natural death",
        "I leave this decision entirely to my proxy and doctors",
      ],
      sectionLabel: "My wishes if in a permanent coma",
    },
    {
      id: "organ_donation",
      guideText:
        "Have you thought about organ donation?\n\nYour organs — heart, kidneys, liver, lungs — can save the lives of multiple people after you die. Donation happens after death and does not affect the care you receive while alive.\n\nWhat are your wishes?",
      inputType: "choice",
      choices: [
        "Yes — I want to donate all organs and tissues",
        "Yes — but only specific organs (I'll note below)",
        "No — I do not want to donate organs",
        "I haven't decided yet",
      ],
      sectionLabel: "Organ donation",
    },
    {
      id: "organ_notes",
      guideText:
        "Is there anything specific you'd like to add about organ donation — particular organs, or conditions on your donation?\n\nYou can also skip this if your previous answer was complete.",
      inputType: "text",
      placeholder: "Any specific wishes, or type 'No additional notes'...",
      sectionLabel: "Organ donation notes",
    },
    {
      id: "message",
      guideText:
        "We're nearly done. One final question.\n\nIf you could leave a message for your family and your doctors — about who you are, what has given your life meaning, and what you want them to know when the time comes — what would you say?",
      inputType: "text",
      placeholder: "In your own words...",
      sectionLabel: "My message to family and doctors",
    },
    {
      id: "closing",
      guideText:
        "Thank you. That took real courage.\n\nHow are you feeling right now?",
      inputType: "choice",
      choices: [
        "Relieved — I'm glad I did this",
        "Thoughtful — a lot to sit with",
        "Emotional — harder than I expected",
        "Ready to see my Care Record",
      ],
      sectionLabel: "How I felt after this conversation",
    },
  ],

  zh: [
    {
      id: "welcome",
      guideText:
        "在开始之前，先说几句话。\n\n我们会一起聊几个问题——有些关于你的价值观，有些涉及具体的医疗情境。这些问题放在一起，会形成一份关于你的照护意愿的完整记录。\n\n没有对错，只有你自己的答案。随时可以暂停，什么时候想继续都可以回来。",
      inputType: "choice",
      choices: ["我准备好了"],
    },
    {
      id: "name",
      guideText:
        "先问一下，你怎么称呼？\n\n这个名字会出现在你的照护记录里，可以是真名，也可以是你喜欢用的任何称呼。",
      inputType: "text",
      placeholder: "你的名字或称呼……",
      sectionLabel: "姓名",
    },
    {
      id: "values",
      guideText:
        "先从最根本的问题开始。\n\n对你来说，什么样的生活是有意义的？不是成就，不是别人的评价——就是你自己感觉「活着是值得的」，那个东西是什么？如果失去什么，你会觉得活着没有意思？",
      inputType: "text",
      placeholder: "慢慢说，没有标准答案……",
      sectionLabel: "对我来说最重要的事",
    },
    {
      id: "proxy",
      guideText:
        "如果有一天你没办法开口、没办法做决定，有人需要替你做这些决定。我们把这个人叫做「医疗代理人」。\n\n你生命里有没有这样一个人——不只是知道你的喜好，而是真的理解你的价值观，你愿意在最关键的时候信任他/她？\n\n可以跟我说说这个人。",
      inputType: "text",
      placeholder: "他/她是谁，为什么是他/她……",
      sectionLabel: "我的医疗决策代理人",
    },
    {
      id: "care_location",
      guideText:
        "如果你生了重病、需要长期照护，你最希望在哪里度过那段时间？",
      inputType: "choice",
      choices: [
        "在家，有家人或朋友在身边",
        "在专业护理机构或安宁疗护机构",
        "在医院，有完整的医疗支持",
        "我对地点没有特别强烈的偏好",
      ],
      sectionLabel: "我希望在哪里接受照护",
    },
    {
      id: "cpr",
      guideText:
        "接下来是一个具体的医疗情境：心脏骤停。\n\n如果你的心脏突然停止跳动，医生可以进行心肺复苏（CPR）——包括胸外按压、人工呼吸，有时还需要电击除颤。这个操作可以在某些情况下救命，但如果本身已经有严重疾病，成功率会很低，过程也可能造成肋骨骨折等损伤。\n\n如果你的心脏停止跳动，你希望医生怎么做？",
      inputType: "choice",
      choices: [
        "我希望尝试CPR，尽力救我",
        "只有在有实际恢复希望的情况下，才尝试CPR",
        "我不希望做CPR，如果心脏停了，让我自然离开",
        "我不确定，让我的代理人和医生一起决定",
      ],
      sectionLabel: "关于心肺复苏（CPR）的意愿",
    },
    {
      id: "ventilator",
      guideText:
        "另一个情境：呼吸机。\n\n如果你无法自主呼吸，呼吸机可以代替你呼吸。这需要在喉咙里插一根管子。短期使用可以帮助恢复，但如果病情严重或无法逆转，可能需要长期甚至永久依赖呼吸机。\n\n关于呼吸机，你是怎么想的？",
      inputType: "choice",
      choices: [
        "我希望使用呼吸机，尽可能维持生命",
        "可以先试用一段时间，然后再根据情况决定",
        "如果没有恢复的希望，我不希望使用呼吸机",
        "任何情况下我都不希望使用呼吸机",
        "由我的代理人和医生根据情况决定",
      ],
      sectionLabel: "关于呼吸机的意愿",
    },
    {
      id: "artificial_nutrition",
      guideText:
        "如果你无法吞咽或进食，可以通过鼻饲管或胃造瘘管提供营养和水分，以维持生命。\n\n如果你有恢复的可能，这可以是一个过渡手段。但如果没有恢复的希望，它可能只是延长死亡的过程。\n\n关于人工营养，你的意愿是什么？",
      inputType: "choice",
      choices: [
        "我希望使用人工营养，维持生命",
        "可以先试用一段时间，看是否有改善",
        "如果没有恢复希望，我不希望使用人工营养",
        "任何情况下我都不希望使用人工营养",
        "由代理人和医生决定",
      ],
      sectionLabel: "关于人工营养的意愿",
    },
    {
      id: "terminal",
      guideText:
        "现在是一个更宏观的问题：如果被告知你得了无法治愈的疾病，预计还有数月时间——\n\n在那段时间里，什么对你最重要？是继续接受积极治疗、尽力延长生命？还是专注于生活质量、减少痛苦、把时间留给你在乎的人和事？",
      inputType: "choice",
      choices: [
        "我希望接受一切可能的治疗，尽量延长生命",
        "我希望治疗，但不想因治疗本身受太多苦",
        "我更看重生活质量——舒适、少痛苦、和家人在一起",
        "我希望只接受安慰性治疗，不做任何延命措施",
        "这取决于当时的具体情况，我到时候再决定",
      ],
      sectionLabel: "如果得了不治之症，我的意愿",
    },
    {
      id: "vegetative",
      guideText:
        "还有一个特定的情境，也是最难的一个：持续植物状态。\n\n如果你陷入深度昏迷，完全没有意识，而且没有恢复的可能——你希望怎么办？\n\n这个问题不需要急着回答，慢慢想。",
      inputType: "choice",
      choices: [
        "我希望继续维持生命支持，不放弃",
        "先维持一段时间，再让代理人和医生重新评估",
        "我不希望继续生命支持，让我自然离去",
        "我把这个决定完全交给我的代理人和医生",
      ],
      sectionLabel: "如果陷入持续植物状态，我的意愿",
    },
    {
      id: "organ_donation",
      guideText:
        "你考虑过器官捐献吗？\n\n你的心脏、肾脏、肝脏、肺等器官，可以在你离世后帮助多个人延续生命。捐献发生在死亡之后，不会影响你在世时的任何医疗决定。\n\n你的意愿是什么？",
      inputType: "choice",
      choices: [
        "愿意——我同意捐献所有器官和组织",
        "愿意——但只捐献特定器官（见备注）",
        "不愿意——我不希望捐献器官",
        "我还没想好",
      ],
      sectionLabel: "器官捐献",
    },
    {
      id: "organ_notes",
      guideText:
        "关于器官捐献，有没有需要补充说明的？\n\n比如特定的器官、特定的条件，或者其他想法。如果没有，可以直接跳过。",
      inputType: "text",
      placeholder: "补充说明，或者输入「无补充」……",
      sectionLabel: "器官捐献备注",
    },
    {
      id: "message",
      guideText:
        "最后一个问题。\n\n如果能给你的家人和医生留一段话——关于你是怎样一个人、什么让你的生命有意义、当那一天来临时你希望他们知道什么——你想说什么？",
      inputType: "text",
      placeholder: "用你自己的话……",
      sectionLabel: "我想对家人和医生说的话",
    },
    {
      id: "closing",
      guideText: "聊完了。这需要很大的勇气。\n\n现在感觉怎么样？",
      inputType: "choice",
      choices: [
        "松了口气，还好做了这件事",
        "有很多在消化，需要时间",
        "比想象中难，但说出来了",
        "准备好看我的照护记录了",
      ],
      sectionLabel: "聊完之后的感受",
    },
  ],

  ja: [
    {
      id: "welcome",
      guideText:
        "はじめる前に、少しだけお話しさせてください。\n\nこれから、いくつかの質問をさせていただきます。価値観に関するものから、具体的な医療の場面まで、さまざまです。これらの答えが集まって、あなたのケアに関する希望を記録した文書になります。\n\n正解も不正解もありません。いつでも中断して、また続けることができます。",
      inputType: "choice",
      choices: ["はじめます"],
    },
    {
      id: "name",
      guideText:
        "まず、お名前を教えていただけますか？\n\nケア記録に記載されます。本名でも、呼び名でも、なんでも構いません。",
      inputType: "text",
      placeholder: "お名前またはお呼び名……",
      sectionLabel: "お名前",
    },
    {
      id: "values",
      guideText:
        "最初に、根本的なことをお聞きします。\n\nあなたにとって、「生きていてよかった」と思える日は、どんな日ですか？何があれば、毎日が意味のあるものに感じられますか？逆に、何を失ったら、生きていることが辛くなると思いますか？",
      inputType: "text",
      placeholder: "ご自身の言葉で、ゆっくりと……",
      sectionLabel: "私にとって大切なこと",
    },
    {
      id: "proxy",
      guideText:
        "もし話せなくなったとき、誰かがあなたの代わりに決断を下す必要があります。この方を「医療代理人」と言います。\n\nあなたの価値観を本当に理解していて、最も大切な場面で信頼できる人は、いますか？\n\nその方について、少し教えてください。",
      inputType: "text",
      placeholder: "どんな方か、なぜその方なのか……",
      sectionLabel: "私の医療代理人",
    },
    {
      id: "care_location",
      guideText:
        "もし重い病気になり、長い療養が必要になったとき、どこで過ごしたいと思いますか？",
      inputType: "choice",
      choices: [
        "家で、身近な人のそばで",
        "専門的なケア施設や緩和ケア病棟で",
        "病院で、十分な医療サポートを受けながら",
        "場所にはこだわらない",
      ],
      sectionLabel: "療養したい場所",
    },
    {
      id: "cpr",
      guideText:
        "具体的な医療の場面についてお聞きします。まず、心停止についてです。\n\nもし心臓が止まった場合、医師は心肺蘇生（CPR）を行うことができます。胸骨圧迫、人工呼吸、そして場合によっては電気ショックです。状況によっては命を救えることもありますが、重篤な病気がある場合は成功率が低く、肋骨骨折などの損傷を伴うこともあります。\n\n心臓が止まった場合、どうしてほしいですか？",
      inputType: "choice",
      choices: [
        "CPRを試みてほしい — できる限り蘇生させてほしい",
        "回復の見込みがある場合のみCPRを行ってほしい",
        "CPRは望まない — 自然に逝かせてほしい",
        "代理人と医師に判断を委ねる",
      ],
      sectionLabel: "心肺蘇生（CPR）に関する希望",
    },
    {
      id: "ventilator",
      guideText:
        "次に、人工呼吸器についてです。\n\n自力で呼吸できなくなった場合、人工呼吸器が呼吸を補助します。喉にチューブを挿入する必要があります。短期的には回復の助けになることもありますが、病状が深刻・不可逆的な場合は、長期間または永続的に依存することになる可能性があります。\n\n人工呼吸器について、どうお考えですか？",
      inputType: "choice",
      choices: [
        "使用してほしい — できる限り生命を維持したい",
        "一定期間試して、その後改めて判断したい",
        "回復の見込みがない場合は使用しないでほしい",
        "いかなる状況でも使用しないでほしい",
        "代理人と医師に状況を見て判断してもらいたい",
      ],
      sectionLabel: "人工呼吸器に関する希望",
    },
    {
      id: "artificial_nutrition",
      guideText:
        "食べることや飲み込むことができなくなった場合、胃に直接チューブを通して栄養と水分を補給することができます（経管栄養・胃ろう）。\n\n回復が見込まれるときは一時的な手段として有効ですが、回復の見込みがない場合は、死にゆく過程を長引かせることになる可能性もあります。\n\n経管栄養について、どう思われますか？",
      inputType: "choice",
      choices: [
        "使用してほしい — 生命を維持したい",
        "一定期間試して、改善が見られなければ再検討したい",
        "回復の見込みがない場合は使用しないでほしい",
        "いかなる状況でも使用しないでほしい",
        "代理人と医師に判断を委ねる",
      ],
      sectionLabel: "経管栄養に関する希望",
    },
    {
      id: "terminal",
      guideText:
        "もう少し広い視点からお聞きします。\n\nもし「治る見込みのない病気で、余命は数ヶ月」と告げられたとしたら、その時間をどう過ごしたいですか？\n\n積極的な治療を続けて少しでも長く生きることを優先しますか？それとも、苦しみを減らして、大切な人と過ごす時間の質を優先しますか？",
      inputType: "choice",
      choices: [
        "あらゆる治療を試み、できる限り生命を延ばしたい",
        "治療は続けるが、苦しみが大きい場合は見直したい",
        "生活の質を優先する — 苦痛を減らし、大切な人と過ごしたい",
        "延命治療はせず、緩和ケアだけを受けたい",
        "そのときの状況に応じて判断したい",
      ],
      sectionLabel: "終末期の治療に関する希望",
    },
    {
      id: "vegetative",
      guideText:
        "もう一つ、特別に難しい場面についてお聞きします。遷延性植物状態、つまり深い昏睡状態で意識がなく、回復の見込みもない状態が続いた場合——\n\nあなたはどうしてほしいですか？\n\n急がなくて大丈夫です。ゆっくり考えてください。",
      inputType: "choice",
      choices: [
        "生命維持を続けてほしい",
        "一定期間維持した上で、代理人と医師に再判断してもらいたい",
        "生命維持を望まない — 自然な経過に委ねてほしい",
        "判断は代理人と医師に完全に委ねる",
      ],
      sectionLabel: "遷延性植物状態における希望",
    },
    {
      id: "organ_donation",
      guideText:
        "臓器提供について考えたことはありますか？\n\n心臓・腎臓・肝臓・肺などの臓器を、死後に複数の方の命を救うために提供することができます。提供は死後に行われるため、生前の医療に影響を与えることはありません。\n\nご希望はどちらですか？",
      inputType: "choice",
      choices: [
        "希望する — すべての臓器・組織を提供したい",
        "希望する — ただし特定の臓器のみ（備考に記載）",
        "希望しない",
        "まだ決めていない",
      ],
      sectionLabel: "臓器提供",
    },
    {
      id: "organ_notes",
      guideText:
        "臓器提供について、補足したいことはありますか？\n\n特定の臓器や条件などがあれば、ここに記しておいてください。なければ、スキップしてください。",
      inputType: "text",
      placeholder: "補足事項、または「特になし」と入力……",
      sectionLabel: "臓器提供の補足",
    },
    {
      id: "message",
      guideText:
        "最後の質問です。\n\n家族や医師に、あなたという人間のことを、そして何があなたの人生を意味あるものにしてきたかを、伝えるとしたら——何を残しますか？",
      inputType: "text",
      placeholder: "あなた自身の言葉で……",
      sectionLabel: "家族・医師へのメッセージ",
    },
    {
      id: "closing",
      guideText: "ありがとうございました。これは、とても勇気のいることです。\n\n今、どんな気持ちですか？",
      inputType: "choice",
      choices: [
        "少し楽になった — やってよかった",
        "いろいろ考えさせられた — 少し時間が必要",
        "想像より大変だったけど、話せてよかった",
        "自分の記録を見たい",
      ],
      sectionLabel: "話してみての感想",
    },
  ],
};

export const UI_TEXT: Record<Lang, {
  back: string;
  enterHint: string;
  continueBtn: string;
  stepOf: (c: number, t: number) => string;
  pdfTitle: string;
  pdfSubtitle: string;
  pdfDate: string;
  pdfDisclaimer: string;
  pdfSignSelf: string;
  pdfSignWitness1: string;
  pdfSignWitness2: string;
  pdfSignDate: string;
  pdfNextSteps: string;
  downloadBtn: string;
  updateBtn: string;
  thankYou: string;
  thankYouSub: string;
  langLabel: string;
}> = {
  en: {
    back: "← RongFang Care",
    enterHint: "Enter to continue · Shift+Enter for new line",
    continueBtn: "Continue →",
    stepOf: (c, t) => `${c} / ${t}`,
    pdfTitle: "Care Preference Record",
    pdfSubtitle: "This document reflects the care preferences of the person named above, as expressed in a guided conversation with RongFang Care. It is a personal statement of values and wishes — not a legally binding medical directive.",
    pdfDate: "Date",
    pdfDisclaimer: "Important: This is a Care Preference Record, not a legally enforceable advance directive. To create a legally binding document, please consult a licensed physician, attorney, or judicial scrivener in your jurisdiction. This record is intended to support conversations with your family and healthcare providers — not to replace professional legal or medical advice.",
    pdfSignSelf: "Signature of Record Holder",
    pdfSignWitness1: "Witness / Family Member 1",
    pdfSignWitness2: "Witness / Family Member 2",
    pdfSignDate: "Date",
    pdfNextSteps: "Next steps: Share this record with your trusted person and your doctor. Keep a copy somewhere it can be found in an emergency.",
    downloadBtn: "Print / Save as PDF",
    updateBtn: "Update my record",
    thankYou: "Thank you for your courage.",
    thankYouSub: "This is what you shared. It is not a legal document — it is your voice, captured clearly.",
    langLabel: "Language",
  },
  zh: {
    back: "← 栄芳关怀",
    enterHint: "回车继续 · Shift+回车换行",
    continueBtn: "继续 →",
    stepOf: (c, t) => `${c} / ${t}`,
    pdfTitle: "照护意愿记录",
    pdfSubtitle: "本文件记录了上述本人在栄芳关怀引导对话中所表达的照护意愿。这是一份个人价值观与愿望的陈述，不具备法律效力。",
    pdfDate: "日期",
    pdfDisclaimer: "重要说明：本文件为照护意愿记录，不是具有法律约束力的预立医疗指示。如需制作具有法律效力的文件，请咨询执照医师、律师或所在地区的专业机构。本文件的目的是支持您与家人及医疗团队的沟通，而非替代专业法律或医疗建议。",
    pdfSignSelf: "本人签名",
    pdfSignWitness1: "见证人 / 家属 一",
    pdfSignWitness2: "见证人 / 家属 二",
    pdfSignDate: "日期",
    pdfNextSteps: "下一步：将这份记录分享给你的代理人和医生，并在紧急情况下容易找到的地方保存一份副本。",
    downloadBtn: "打印 / 保存为 PDF",
    updateBtn: "更新我的记录",
    thankYou: "谢谢你的勇气。",
    thankYouSub: "这是你说的话。不是法律文件——是你的声音，清清楚楚地留在这里。",
    langLabel: "语言",
  },
  ja: {
    back: "← 栄芳ケア",
    enterHint: "Enterで次へ · Shift+Enterで改行",
    continueBtn: "次へ →",
    stepOf: (c, t) => `${c} / ${t}`,
    pdfTitle: "ケア希望記録",
    pdfSubtitle: "この書類は、上記の方が栄芳ケアとの対話の中で表明したケアに関する希望を記録したものです。個人の価値観と意思の表明であり、法的拘束力を持つものではありません。",
    pdfDate: "日付",
    pdfDisclaimer: "重要なお知らせ：この書類はケア希望記録であり、法的効力を持つ事前指示書ではありません。法的に有効な書類を作成する場合は、医師・弁護士・司法書士などの専門家にご相談ください。この記録は、ご家族や医療チームとの対話を支援するためのものです。",
    pdfSignSelf: "本人署名",
    pdfSignWitness1: "立会人・家族①",
    pdfSignWitness2: "立会人・家族②",
    pdfSignDate: "日付",
    pdfNextSteps: "次のステップ：この記録を信頼できる方と主治医に共有してください。緊急時にすぐ見つけられる場所に保管してください。",
    downloadBtn: "印刷 / PDFで保存",
    updateBtn: "記録を更新する",
    thankYou: "話してくださって、ありがとう。",
    thankYouSub: "これが、あなたが伝えてくれたことです。法的な書類ではありません——あなたの声を、ここに残しました。",
    langLabel: "言語",
  },
};
