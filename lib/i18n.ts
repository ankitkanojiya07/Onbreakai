export const locales = ['ja', 'en'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'ja'

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale)
}

export function getPreferredLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return defaultLocale

  const languages = acceptLanguage
    .split(',')
    .map((item) => item.trim().split(';')[0]?.toLowerCase())
    .filter(Boolean)

  if (languages.some((language) => language === 'ja' || language?.startsWith('ja-'))) {
    return 'ja'
  }

  return 'en'
}

const dictionaries = {
  ja: {
    metadata: {
      title: 'onbreak.ai - AIデザイン生成 for EC',
      description: 'あなたのブランドを学習するAIエージェント。広告バナー、SNS投稿、メールヘッダーを自動生成し、簡単に編集。',
    },
    header: {
      features: '機能',
      faq: 'FAQ',
      contact: 'デモを申し込む',
    },
    hero: {
      badge: 'DTCブランド事業者向け AIデザイン生成',
      title: 'あなたのブランドを学習するAI',
      description: 'onbreak.aiは、あなたのブランドを学習するAIエージェント。広告バナー、SNS投稿、メールヘッダーなどデザインを自動生成し、すべて簡単に編集できます。',
      contact: 'お問い合わせ',
      stats: [
        ['1000枚以上のデザインを生成', '広告やSNS向けに大量展開'],
        ['プロンプトは一度だけ', 'ブランドURLから自動で学習'],
        ['デザインキャンバスで簡単修正', '細かい調整も直感的に'],
      ],
      brandKit: 'Brand Kit',
      editImmediately: '生成後すぐ編集',
      layerEditing: 'レイヤー単位で調整可能',
      imageAlt: 'ブランド解析からバナー編集までを表現したonbreak.aiのプロダクトイラスト',
    },
    problem: {
      label: '課題',
      title: 'デザイン生成におけるリアルな課題',
      items: [
        '生成・修正するたびにプロンプト入力が大変',
        '制作するたびにブランドのトーンがバラバラになる',
        'AIで作成したものは文字化けする',
        'デザイン外注費を払う余裕はない',
      ],
    },
    solution: {
      label: '解決策',
      title: 'あなたのブランドを理解するAIエージェントが、ここにいます。',
      paragraphs: [
        'onbreak.aiは、単なる画像生成ツールではありません。あなたのブランドの色・プロダクト・フォント・ターゲット顧客を学習し、ブランドのためのデザインを作成するデザインツールです。',
        'AIがあなたのブランドを学習するので細かいプロンプトを打つ必要はなし。さらに、生成したバナーをデザインキャンバス上で自分で編集できるからプロンプトで修正する必要なく、デザインの細かい部分までコントロールできます。',
      ],
      imageAlt: 'ブランドURLからブランドプロフィールを学習し、編集可能なクリエイティブを生成するAIエージェントのプロダクトイラスト',
      highlights: [
        ['完全なブランド学習', 'URLを入力するだけでブランドの全てを分析'],
        ['文字潰れはしない', 'デザインキャンバス上にそのままアウトプット'],
        ['詳細なプロンプト不要', '修正や生成のたびに細かいプロンプトは必要ありません'],
        ['ブランド言語を維持', '何度生成してもあなたのブランド言語を保持します'],
      ],
    },
    features: {
      label: '機能',
      title: 'マーケティングに必要な機能、すべて。',
      subtitle: 'あなたのブランドAI。画像生成〜リサイズ、編集まで可能。',
      items: [
        {
          tag: 'クリエイティブ作成',
          title: 'デザイナーが作ったようなデザインを、数秒で。',
          description: 'ブランドに沿ったデザインや広告クリエイティブを瞬時に生成。SNS投稿・バナー広告・メールヘッダーなど、用途に合わせたフォーマットで出力されるので、そのまま使えるクオリティが毎回手に入ります。',
          imageAlt: 'AIがシューズ広告デザインを数秒で生成しているプロダクトイラスト',
        },
        {
          tag: 'デザインキャンバス',
          title: 'プロンプトは一度だけ。',
          description: 'ロゴを追加し忘れた、このテキストを入れたい。そんな時はデザインキャンバスで追加するだけ。毎度プロンプトを入力し直す必要はありません。生成後の細かい修正は、直感的なキャンバス上で完結します。',
          imageAlt: '生成後のバナーをプロンプトなしで編集できるデザインキャンバスのプロダクトイラスト',
        },
        {
          tag: 'マルチブランド',
          title: '複数のブランドを、簡単管理。',
          description: '必要なのはワンクリックだけ。即座にブランドアセットを切り替えて画像生成できます。複数のECサイトや商品ラインを持つ事業者でも、ブランドの世界観を崩さず一括で運用できます。',
          imageAlt: '複数ブランドのブランドキットを切り替えて管理できるダッシュボードのプロダクトイラスト',
        },
        {
          tag: 'ブランドコピー',
          title: 'ブランドアセットで、簡単生成＆管理。',
          description: 'ブランドのURLを入力するだけで、訴求文言を自動生成。自分で作成したコピーも一元管理でき、バナーやSNS投稿にそのまま組み合わせて使えます。毎回ゼロから書く必要はもうありません。',
          imageAlt: 'ブランドのロゴや訴求コピーを生成して一元管理できるブランドアセット画面のプロダクトイラスト',
        },
      ],
    },
    howItWorks: {
      label: '使い方',
      title: '3ステップで、すぐに使い始められる。',
      subtitle: 'ブランドURLを入力してから、施策を本番稼動させるまで——コーヒー一杯より早く。',
      steps: [
        ['ブランドのURLを入力する', '自社サイトのURLを貼るだけ。AIが文言・ブランドトーン・フォント・色・商品ラインナップを読み取り、60秒以内にブランドプロフィールを構築します。アンケート入力も、ファイルのアップロードも不要です。'],
        ['チャネルと目的を選ぶ', '夏セールの広告を打ちたい？新商品を告知したい？SNSのデザインを作成したい？やりたいことを伝えれば、ブランドトーンを学習したエージェントが関連するすべての形式でコンテンツを自動生成します。'],
        ['そのままダウンロードして配信。', '生成されたデザインはすぐに使用可能。細かい修正はデザインキャンバスで完結させ、SVG、PNG、PDFなど複数形式でエクスポート可能です。'],
      ],
    },
    faq: {
      label: 'よくある質問',
      title: 'FAQ',
      items: [
        ['どうやって自分のブランドを学習させるの？', '自社サイトのURLを貼るだけです。AIが文言・トーン・カラーパレット・フォント・商品ラインナップ・ターゲット層を解析し、完全なブランドプロフィールを構築します。手動設定は不要で、使えば使うほど精度が上がります。'],
        ['Prompt-to-Editキャンバスって何ができるの？', 'onbreak.aiが生成したすべてのクリエイティブは、編集可能なデザインとしてキャンバスに届きます。テキストの変更・画像の差し替え・レイアウト調整・色の変更——すべてキャンバスで操作するだけで完結。プロンプトは必要ありません。AIによる生成と「実際に使えるアウトプット」の橋渡しをします。'],
        ['Canvaとどう違うの？', '根本的に異なります。Canvaは汎用的なデザインツールで、ブランドに沿ったコンテンツを自律的に生成する機能はありません。onbreak.aiはブランド学習に特化したAIエージェントで、継続的にブランド規格に沿ったデザインを生成し管理できます。'],
        ['ChatGPTやNanoBananaとどう違うの？', 'どちらも画像生成ができますが、onbreak.aiは「あなたのブランド専用」である点が根本的に異なります。ChatGPTやNanoBananaはプロンプトを毎回入力する汎用ツールで、ブランドのトーンや世界観を継続して覚えてはくれません。onbreak.aiはURLを入力するだけでブランドを丸ごと学習し、毎回ゼロから指示しなくてもブランドに沿った画像を生成し続けます。さらに、生成した画像はそのままCanvas editorで開いて編集できるので、細かい手直しもプロンプトなしで完結します。'],
      ],
    },
    contactPage: {
      title: 'デモのお問い合わせ | onbreak.ai',
      description: 'onbreak.aiのデモをご希望の方は、こちらのフォームよりお問い合わせください。',
      badge: 'プロダクトデモ',
      highlights: [
        ['30分のライブデモ', 'ブランドURLからAIが学習する流れを実際にお見せします。'],
        ['あなたのブランドで体験', '自社サイトを使ったデモも可能です。'],
        ['すぐにご案内', '通常1〜2営業日以内に担当者よりご連絡します。'],
      ],
    },
    cta: {
      contactTitle: 'デモのお問い合わせ',
      contactDescription: 'デモのご希望やご質問がございましたら、以下のフォームよりお送りください。',
      nameLabel: 'お名前',
      emailLabel: 'メールアドレス',
      phoneLabel: '電話番号',
      messageLabel: 'メッセージ',
      optional: '任意',
      namePlaceholder: '山田 太郎',
      emailPlaceholder: 'you@company.com',
      phonePlaceholder: '+81 90 1234 5678',
      messagePlaceholder: 'ご希望のデモ内容やご質問をお書きください…',
      submit: 'デモを申し込む',
      submitting: '送信中…',
      submitError: '送信に失敗しました。時間をおいて再度お試しください。',
      submittedTitle: '送信が完了しました',
      submitted: 'お申し込みありがとうございます。担当者よりデモのご案内についてご連絡いたします。',
    },
    footer: {
      product: 'プロダクト',
      features: '機能',
      company: '企業',
      contact: 'お問い合わせ',
      social: 'SNS',
      copyright: '© 2026 onbreak. All rights reserved.',
    },
  },
  en: {
    metadata: {
      title: 'onbreak.ai - AI Design Generation for Ecommerce',
      description: 'An AI agent that learns your brand, generates ad banners, social posts, and email headers, and keeps everything easy to edit.',
    },
    header: {
      features: 'Features',
      faq: 'FAQ',
      contact: 'Get a Demo',
    },
    hero: {
      badge: 'AI design generation for D2C brands',
      title: 'AI that learns your brand',
      description: 'onbreak.ai is an AI agent that learns your brand, generates ad banners, social posts, email headers, and keeps every design easy to edit.',
      contact: 'Contact us',
      stats: [
        ['Generate 1,000+ designs', 'Scale creative for ads and social'],
        ['Prompt only once', 'Automatically learns from your brand URL'],
        ['Edit in the design canvas', 'Fine-tune every detail visually'],
      ],
      brandKit: 'Brand Kit',
      editImmediately: 'Edit right after generation',
      layerEditing: 'Adjust every layer',
      imageAlt: 'Product illustration showing brand analysis, AI banner generation, and design editing in onbreak.ai',
    },
    problem: {
      label: 'Problems',
      title: 'The real bottlenecks in AI design generation',
      items: [
        'Writing prompts again for every generation and revision is exhausting',
        'Brand tone becomes inconsistent every time creative is produced',
        'AI-generated designs often break text rendering',
        'Outsourcing design work is too expensive to scale',
      ],
    },
    solution: {
      label: 'Solution',
      title: 'An AI agent that understands your brand.',
      paragraphs: [
        'onbreak.ai is more than an image generation tool. It learns your brand colors, products, fonts, and target customers, then creates designs specifically for your brand.',
        'Because the AI learns your brand, you do not need detailed prompts every time. Generated banners open in a design canvas, so fine adjustments happen visually without prompt-based back-and-forth.',
      ],
      imageAlt: 'Product illustration of an AI agent learning a brand profile from a URL and generating editable on-brand creative',
      highlights: [
        ['Complete brand learning', 'Analyze the full brand from a single URL'],
        ['Text stays editable', 'Output lands directly in the design canvas'],
        ['No detailed prompts', 'Skip prompt rewriting for every revision'],
        ['Consistent brand language', 'Keep your brand voice across every generation'],
      ],
    },
    features: {
      label: 'Features',
      title: 'Everything marketing teams need.',
      subtitle: 'Your brand AI for generation, resizing, and editing.',
      items: [
        {
          tag: 'Creative generation',
          title: 'Designer-quality creative in seconds.',
          description: 'Instantly generate on-brand designs and ad creative. Social posts, banner ads, email headers, and other formats are produced at ready-to-use quality.',
          imageAlt: 'Product illustration of AI generating a shoe ad design in seconds',
        },
        {
          tag: 'Design canvas',
          title: 'Prompt only once.',
          description: 'Forgot a logo or need to add text? Just add it in the design canvas. There is no need to rewrite prompts every time, and detailed edits stay intuitive after generation.',
          imageAlt: 'Product illustration of a design canvas for editing generated banners without writing another prompt',
        },
        {
          tag: 'Multi-brand',
          title: 'Manage multiple brands with ease.',
          description: 'Switch brand assets instantly with one click. Teams running multiple ecommerce stores or product lines can keep every output aligned with the right brand world.',
          imageAlt: 'Product illustration of a dashboard for switching and managing multiple brand kits',
        },
        {
          tag: 'Brand copy',
          title: 'Generate and manage brand assets.',
          description: 'Enter a brand URL and automatically generate messaging. Keep your own copy organized too, then combine it with banners and social posts without starting from scratch.',
          imageAlt: 'Product illustration of a brand asset screen for generating and managing logos and marketing copy',
        },
      ],
    },
    howItWorks: {
      label: 'How it works',
      title: 'Start in three simple steps.',
      subtitle: 'From brand URL to campaign-ready creative faster than a coffee break.',
      steps: [
        ['Enter your brand URL', 'Paste your site URL. The AI reads your messaging, brand tone, fonts, colors, and product lineup, then builds a brand profile in under 60 seconds. No survey or file upload required.'],
        ['Choose the channel and goal', 'Launching a summer sale, announcing a new product, or creating social content? Tell the agent what you need and it generates relevant formats using your brand tone.'],
        ['Download and publish', 'Generated designs are ready to use. Make fine edits in the design canvas, then export as SVG, PNG, PDF, and more.'],
      ],
    },
    faq: {
      label: 'FAQ',
      title: 'FAQ',
      items: [
        ['How does it learn my brand?', 'Paste your website URL. The AI analyzes messaging, tone, color palette, fonts, product lineup, and target audience to build a complete brand profile. No manual setup is required, and quality improves as you use it.'],
        ['What can the Prompt-to-Edit canvas do?', 'Every creative generated by onbreak.ai arrives as an editable design. Change text, swap images, adjust layouts, and update colors directly in the canvas without another prompt.'],
        ['How is this different from Canva?', 'Canva is a general-purpose design tool. onbreak.ai is a brand-learning AI agent that generates and manages creative according to your brand guidelines over time.'],
        ['How is this different from ChatGPT or NanoBanana?', 'Those tools can generate images, but onbreak.ai is built for your brand. It learns your tone and visual world from a URL, generates consistently on-brand creative, and sends outputs into an editable canvas for prompt-free revisions.'],
      ],
    },
    contactPage: {
      title: 'Contact for Demo | onbreak.ai',
      description: 'Request a product demo for onbreak.ai. Fill out the form and our team will get in touch.',
      badge: 'Product demo',
      highlights: [
        ['30-minute live walkthrough', 'See how onbreak.ai learns your brand from a single URL.'],
        ['Tailored to your brand', 'We can run the demo using your own website and use case.'],
        ['Fast follow-up', 'Our team typically responds within 1–2 business days.'],
      ],
    },
    cta: {
      contactTitle: 'Contact for Demo',
      contactDescription: 'Interested in a product demo? Fill out the form below and our team will reach out to schedule one.',
      nameLabel: 'Name',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      messageLabel: 'Message',
      optional: 'Optional',
      namePlaceholder: 'Jane Smith',
      emailPlaceholder: 'you@company.com',
      phonePlaceholder: '+1 (555) 000-0000',
      messagePlaceholder: 'Tell us about your brand, goals, or questions…',
      submit: 'Request a demo',
      submitting: 'Sending…',
      submitError: 'Something went wrong. Please try again in a moment.',
      submittedTitle: 'Request received',
      submitted: 'Thank you for your interest. Our team will contact you soon to schedule your demo.',
    },
    footer: {
      product: 'Product',
      features: 'Features',
      company: 'Company',
      contact: 'Contact',
      social: 'Social',
      copyright: '© 2026 onbreak. All rights reserved.',
    },
  },
} as const

export type Dictionary = (typeof dictionaries)[Locale]

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale]
}
