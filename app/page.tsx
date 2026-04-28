"use client";

import Link from "next/link";
import { useState } from "react";

type Lang = "en" | "ja" | "zh";

const T = {
  en: {
    brand: "RongFang Care",
    langLabels: ["EN", "日本語", "中文"],
    opening: "The words wouldn't come.\nThere must have been so much she wanted to say.",
    story: [
      "My grandmother, RongFang, was a woman who valued dignity above almost everything. She lived with care, with pride, with a quiet authority I have never seen in anyone else.",
      "In her final weeks, she could no longer speak. She lay surrounded by the people who loved her — and I watched her watch us. In the corners of her eyes, there were tears. She wanted to say something. I could see it. But the words wouldn't come.",
      "That helplessness — a whole person, all her thoughts trapped behind eyes that could no longer speak — is something I have never been able to forget. We had lived together our entire lives. I thought I knew her. But I had never asked the one question that mattered most: what did she want, for herself, at the end?",
    ],
    bridge:
      "No one had asked. Not because we didn't love her. Because we thought there would be time. Because we didn't know how to begin. Because these conversations feel impossible — until they become necessary.",

    acpTag: "Advance Care Planning",
    acpTitle: "Thinking ahead — while you still can.",
    acpParas: [
      "Advance Care Planning (ACP) is the process of understanding your own wishes for future medical care, and making sure the people around you know what they are.",
      "It's not about preparing to die. It's about ensuring that if you can no longer speak, your voice is still heard — by your family, your doctor, and the medical team caring for you.",
    ],

    statsTitle: "The reality",
    stats: [
      {
        val: "~15%",
        label: "of US adults have a completed, documented advance care plan — despite most saying it matters.",
        ref: "Merchant et al., JAMA Network Open, 2020",
      },
      {
        val: "70%",
        label: "of people prefer to die at home. Fewer than 30% actually do.",
        ref: "Kaiser Family Foundation Survey, 2017",
      },
      {
        val: "1 in 3",
        label: "surrogate decision-makers cannot accurately predict the patient's treatment preferences — even among close family.",
        ref: "Shalowitz et al., Arch Intern Med, 2006",
      },
    ],

    deathEdTag: "Death education",
    deathEdTitle: "Why we don't talk about it — and why we should.",
    deathEdParas: [
      "Most people avoid planning because the topic feels unbearable. Clinical forms trigger exactly the wrong response — existential fear — and get abandoned.",
      "But there is a difference between confronting death and preparing for it with care. RongFang starts with who you are, not what you fear. A conversation about values becomes the foundation for decisions no one else can make for you.",
    ],

    featuresTitle: "What happens when you begin",
    features: [
      { symbol: "○", title: "A guided conversation", body: "Not a form. A series of questions that open gradually — starting with your values, moving toward specific medical wishes." },
      { symbol: "◇", title: "Your Care Record", body: "Your answers, in your words. Saved privately. You can return, update, and share whenever you're ready." },
      { symbol: "△", title: "A document to share", body: "A printable summary your family and doctor can refer to. Clear, readable, human — not clinical." },
    ],

    what1:
      "RongFang Care is my attempt to change that. Not for strangers. For people like my grandmother. For people like you.",
    what2:
      "A guided conversation — not a form — to help you say, before you can't: this is who I am. This is what I want. This is how I want to be cared for.",
    cta: "Begin the conversation",
    privacy: "Private. Free. No account required. You can pause and return any time.",
    founderNote: "A personal project by Zhichang LI",
    footerSub: "Building toward 特定非営利活動法人 栄芳ケア · Tokyo, Japan",
    dedication: "Named in honor of RongFang (1945–2022)",
  },

  ja: {
    brand: "栄芳ケア",
    langLabels: ["EN", "日本語", "中文"],
    opening: "言葉が、出てこなかった。\n伝えたいことは、あったはずなのに。",
    story: [
      "祖母の栄芳は、体裁と誇りを大切にして生きた人でした。口数は多くないけれど、芯のある人。自分の意志をしっかり持っていた人。",
      "亡くなる少し前、祖母はもう言葉を発せなくなっていました。家族に囲まれて横たわりながら、ただこちらを見ていた。その目の端に、涙がありました。何かを伝えようとしている——そう感じました。でも、言葉は出てこなかった。",
      "ずっと一緒に暮らしていたのに。わかってあげられると思っていたのに。それでも私は、最後まで聞けなかった。あなたは、どうしたい？どう逝きたい？——その一言を。",
    ],
    bridge:
      "聞かなかったのは、愛していなかったからじゃない。まだ時間があると思っていたから。どう切り出せばいいかわからなかったから。この話は、どうしても必要になるまで、誰もしない。",

    acpTag: "アドバンス・ケア・プランニング",
    acpTitle: "今のうちに、考えておく。",
    acpParas: [
      "ACP（アドバンス・ケア・プランニング）とは、将来の医療やケアについて自分の希望を考え、周囲に伝えておくプロセスです。",
      "死の準備ではありません。もし自分の言葉で伝えられなくなっても、家族や医師があなたの意思を尊重した判断を下せるよう、今のうちに「声」を残しておくことです。",
    ],

    statsTitle: "現実として",
    stats: [
      {
        val: "約8%",
        label: "一般成人で事前指示書を作成している割合。終末期について考えたことがある人の大半は、文書に残していない。",
        ref: "厚生労働省 人生の最終段階における医療・ケアに関する意識調査, 2018年",
      },
      {
        val: "54%→13%",
        label: "自宅で最期を迎えたいと望む割合は54%。実際の在宅死亡率は13%にとどまる。",
        ref: "厚生労働省 人口動態統計 / 意識調査, 2022年",
      },
      {
        val: "3件に1件",
        label: "代理意思決定者（家族など）の判断が、患者の実際の希望と一致しない割合。長年共に暮らした家族でも同様。",
        ref: "Shalowitz et al., Arch Intern Med, 2006",
      },
    ],

    deathEdTag: "死の準備教育",
    deathEdTitle: "話せなかった理由と、話すべき理由。",
    deathEdParas: [
      "多くの人が、このテーマを避けます。書類は恐怖を引き起こすだけで、誰も最後まで読まない。",
      "でも「死に向き合うこと」と「丁寧に準備すること」は、別のことです。栄芳ケアは、あなたが何者かという問いから始めます。恐れている何かから、ではなく。価値観についての対話が、誰もあなたの代わりには下せない決断の、土台になります。",
    ],

    featuresTitle: "始めたら、何が残るか",
    features: [
      { symbol: "○", title: "対話式のガイド", body: "書類ではなく、段階的に広がる問いかけです。価値観から始まり、具体的な医療の希望へと進みます。" },
      { symbol: "◇", title: "あなたのケア記録", body: "あなた自身の言葉で記録されます。プライベートに保管され、いつでも戻って更新できます。" },
      { symbol: "△", title: "共有できる文書", body: "ご家族や主治医と共有できる、印刷可能なサマリーです。わかりやすく、人間的な言葉で書かれています。" },
    ],

    what1:
      "栄芳ケアは、そのことを変えたくて、私が始めたプロジェクトです。見知らぬ誰かのためじゃない。祖母のような人のために。そして、あなた自身のために。",
    what2:
      "書類じゃなく、対話です。まだ話せるうちに、言葉にしておく。私はこういう人間だ。こうしてほしい。こうして見送ってほしい——その気持ちを、残すための場所です。",
    cta: "対話を始める",
    privacy: "無料・匿名・登録不要。いつでも中断して、また続けられます。",
    founderNote: "Zhichang LI の個人プロジェクト",
    footerSub: "特定非営利活動法人 栄芳ケア 設立に向けて · 東京",
    dedication: "栄芳（1945–2022）へ",
  },

  zh: {
    brand: "栄芳关怀",
    langLabels: ["EN", "日本語", "中文"],
    opening: "话，出不来了。\n想说的，应该是有的。",
    story: [
      "我奶奶荣芳，是个特别要强的人。爱面子，讲尊严，有自己的主见。一辈子活得清清楚楚，从不将就。",
      "她走之前那段时间，已经开不了口了。躺在那儿，看着我们围在旁边。我注意到她眼角有泪——不是痛苦，是那种想说什么、又说不出来的样子。我们都看着她，谁也不知道她心里到底在想什么。",
      "我们住了一辈子在一起。我以为我最了解她。但我从来没问过她：你自己想要什么？最后那段时间，你希望怎么过？",
    ],
    bridge:
      "不是不爱她，才没问。是觉得时间还多。是不知道这种话怎么开口。是总觉得——这个话题，等一等再说吧。但有些话，等不了。",

    acpTag: "预立医疗照护计划",
    acpTitle: "趁现在，想清楚。",
    acpParas: [
      "ACP（预立医疗照护计划）是一个过程——在你还能表达的时候，想清楚自己对未来医疗照护的意愿，并让身边的人知道。",
      "这不是在准备死亡，而是在保护自己的声音：当你无法开口时，你的家人、医生和护理团队，仍然能够知道你真正想要什么。",
    ],

    statsTitle: "现实是这样的",
    stats: [
      {
        val: "约15%",
        label: "的美国成年人完成了正式的预立照护计划记录，尽管大多数人认为提前规划很重要。",
        ref: "Merchant et al., JAMA Network Open, 2020",
      },
      {
        val: "70%",
        label: "的人希望在家中离世，最终实现的不足30%。",
        ref: "Kaiser Family Foundation Survey, 2017",
      },
      {
        val: "1/3",
        label: "的代理决策人（通常是家属）无法准确预测患者的真实意愿——即使是相处多年的至亲。",
        ref: "Shalowitz et al., Arch Intern Med, 2006",
      },
    ],

    deathEdTag: "死亡教育",
    deathEdTitle: "为什么我们不谈——以及为什么应该谈。",
    deathEdParas: [
      "大多数人回避这个话题，是因为太沉重了。临床表格触发的是恐惧，不是思考，最后被搁置。",
      "但「直面死亡」和「认真准备」是两回事。荣芳从你是谁开始，不从你怕什么开始。关于价值观的对话，是任何人都无法替你做的那些决定的基础。",
    ],

    featuresTitle: "开始之后，你会得到什么",
    features: [
      { symbol: "○", title: "对话式引导，不是表格", body: "一系列逐步展开的问题——从你的价值观开始，走向具体的医疗意愿。" },
      { symbol: "◇", title: "你的照护意愿记录", body: "用你自己的话，记录你的答案。完全私密，随时可以回来修改和补充。" },
      { symbol: "△", title: "可以分享的文件", body: "一份可打印的摘要，供家人和医生参考。清晰易读，不是冷冰冰的临床表格。" },
    ],

    what1:
      "栄芳关怀，是我想改变这件事的方式。不是做给陌生人看的，是为了像我奶奶这样的人，也为了你。",
    what2:
      "不是填表，是聊天。趁现在还说得出口，把你想说的留下来：我是什么样的人，我想要什么，我希望被怎么对待。",
    cta: "开始聊",
    privacy: "免费，不用注册，完全私密。随时可以停，随时回来继续。",
    founderNote: "Zhichang LI 的个人项目",
    footerSub: "正在筹备：特定非営利活動法人 栄芳ケア · 日本东京",
    dedication: "献给荣芳（1945–2022）",
  },
} as const;

const FONT: Record<Lang, string> = {
  en: "var(--font-heading)",
  zh: "var(--font-zh)",
  ja: "var(--font-ja)",
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = T[lang];
  const langs: Lang[] = ["en", "ja", "zh"];
  const serifFont = FONT[lang];
  const isLatinLang = lang === "en";

  return (
    <main className="flex flex-col min-h-screen">

      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-[var(--border)]">
        <span
          className="text-[var(--accent)] tracking-widest text-sm font-medium"
          style={{ fontFamily: serifFont }}
        >
          {t.brand}
        </span>
        <div className="flex gap-6 text-sm">
          {langs.map((l, i) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              className={`transition-colors ${
                lang === l
                  ? "text-[var(--accent)]"
                  : "text-[var(--muted)] hover:text-[var(--cream)]"
              }`}
            >
              {T[l].langLabels[i]}
            </button>
          ))}
        </div>
      </nav>

      {/* Opening */}
      <section className="flex items-center justify-center px-8 py-32 border-b border-[var(--border)]">
        <h1
          className="text-3xl md:text-4xl lg:text-5xl text-[var(--cream)] leading-snug text-center whitespace-pre-line max-w-3xl [text-wrap:balance]"
          style={{ fontFamily: serifFont, fontStyle: isLatinLang ? "italic" : "normal" }}
        >
          {t.opening}
        </h1>
      </section>

      {/* Story */}
      <section className="px-8 py-24 border-b border-[var(--border)]">
        <div className="max-w-prose mx-auto flex flex-col gap-8">
          {t.story.map((para, i) => (
            <p key={i} className="text-[var(--cream)] text-lg leading-relaxed [text-wrap:pretty]">
              {para}
            </p>
          ))}
          <p className="text-[var(--muted)] text-lg leading-relaxed italic border-l-2 border-[var(--border)] pl-6 mt-4 [text-wrap:pretty]">
            {t.bridge}
          </p>
        </div>
      </section>

      {/* ACP — What is it */}
      <section className="px-8 py-24 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-prose mx-auto flex flex-col gap-8">
          <p className="text-[var(--accent)] text-xs tracking-[0.18em] uppercase">
            {t.acpTag}
          </p>
          <h2
            className="text-2xl md:text-3xl text-[var(--cream)] leading-snug"
            style={{ fontFamily: serifFont }}
          >
            {t.acpTitle}
          </h2>
          {t.acpParas.map((para, i) => (
            <p key={i} className="text-[var(--muted)] text-lg leading-relaxed [text-wrap:pretty]">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="px-8 py-24 border-b border-[var(--border)]">
        <div className="max-w-prose mx-auto">
          <p className="text-[var(--muted)] text-xs tracking-[0.18em] uppercase mb-12">
            {t.statsTitle}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {t.stats.map((s, i) => (
              <div key={i} className="flex flex-col gap-3 border-t border-[var(--border)] pt-6">
                <span
                  className="text-[var(--accent)] text-4xl leading-none"
                  style={{ fontFamily: serifFont }}
                >
                  {s.val}
                </span>
                <p className="text-[var(--muted)] text-sm leading-relaxed [text-wrap:pretty]">
                  {s.label}
                </p>
                <p className="text-[var(--muted)] text-xs opacity-50 [text-wrap:pretty]">
                  {s.ref}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Death education */}
      <section className="px-8 py-24 bg-[var(--surface)] border-b border-[var(--border)]">
        <div className="max-w-prose mx-auto flex flex-col gap-8">
          <p className="text-[var(--accent)] text-xs tracking-[0.18em] uppercase">
            {t.deathEdTag}
          </p>
          <h2
            className="text-2xl md:text-3xl text-[var(--cream)] leading-snug"
            style={{ fontFamily: serifFont }}
          >
            {t.deathEdTitle}
          </h2>
          {t.deathEdParas.map((para, i) => (
            <p key={i} className="text-[var(--muted)] text-lg leading-relaxed [text-wrap:pretty]">
              {para}
            </p>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-8 py-24 border-b border-[var(--border)]">
        <div className="max-w-prose mx-auto">
          <h2
            className="text-xl text-[var(--cream)] mb-12"
            style={{ fontFamily: serifFont }}
          >
            {t.featuresTitle}
          </h2>
          <div className="flex flex-col gap-10">
            {t.features.map((f, i) => (
              <div key={i} className="flex gap-6 items-start">
                <span
                  className="text-[var(--accent)] text-base mt-1 flex-shrink-0 w-6 text-center"
                  aria-hidden="true"
                >
                  {f.symbol}
                </span>
                <div className="flex flex-col gap-2">
                  <h3 className="text-[var(--cream)] text-base font-medium">{f.title}</h3>
                  <p className="text-[var(--muted)] text-sm leading-relaxed [text-wrap:pretty]">
                    {f.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-8 py-24 bg-[var(--surface)]">
        <div className="max-w-prose mx-auto flex flex-col gap-8">
          <p className="text-[var(--cream)] text-xl leading-relaxed [text-wrap:pretty]">
            {t.what1}
          </p>
          <p className="text-[var(--muted)] text-lg leading-relaxed [text-wrap:pretty]">
            {t.what2}
          </p>
          <div className="flex flex-col gap-4 pt-4">
            <Link
              href="/guide"
              className="self-start px-8 py-4 bg-[var(--accent)] text-[var(--bg)] rounded-full text-sm font-medium tracking-wide hover:bg-[var(--cream)] transition-colors duration-300"
            >
              {t.cta}
            </Link>
            <p className="text-[var(--muted)] text-xs">{t.privacy}</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] px-8 py-10">
        <div className="max-w-prose mx-auto flex flex-col gap-2">
          <p
            className="text-[var(--cream)] text-sm"
            style={{ fontFamily: serifFont }}
          >
            {t.founderNote}
          </p>
          <p className="text-[var(--muted)] text-xs">{t.footerSub}</p>
          <p className="text-[var(--muted)] text-xs mt-2">{t.dedication}</p>
        </div>
      </footer>

    </main>
  );
}
