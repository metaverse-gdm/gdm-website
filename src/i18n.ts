export const languageOrder = ['ja', 'en', 'zh'] as const;

export type Language = (typeof languageOrder)[number];

export const translations = {
  ja: {
    htmlLang: 'ja',
    locale: 'ja-JP',
    shortLabel: 'JP',
    label: '日本語',
    languageLabel: '表示言語',
    siteName: 'ゲーム開発集会',
    eyebrow: 'Game Development Meetup',
    nav: {
      about: 'イベントについて',
      host: 'うゆ',
      videos: '動画',
      join: 'はじめての方へ',
      links: 'リンク',
    },
    heroTitle: 'ゲーム開発集会へようこそ',
    heroSummary:
      'ゲーム開発に興味がある人のための、VRChat上のゆるやかな交流会です。',
    nextEvent: '次回開催',
    tokyoTime: '日本時間',
    buttons: {
      vrchatGroup: 'VRChat Group',
      discord: 'Discordに参加',
    },
    participation: {
      title: '参加方法',
      vrchat: '参加・見学：VRChat Groupに入り、開催中のインスタンスへ',
      discord: '発表希望：Discordに内容を投稿',
      more: '初参加・見学・発表の手順を見る',
    },
    sameAsTokyo: '日本時間',
    join: {
      eyebrow: 'Getting Started',
      title: 'はじめての方へ',
      description: '目的に合わせて入口を選んでください。参加も見学も、事前の申し込みは要りません。',
      timeLabel: '次回',
      routes: {
        firstTime: {
          title: '初めて参加する',
          steps: [
            'VRChat Groupのページを開き、グループに参加（Join）する',
            '開催時刻（{time}）になったら、VRChatでグループを開き、開催中のインスタンスに入る',
            'インスタンスが見つからないときは、Discordで声をかける',
          ],
          action: 'VRChat Groupを開く',
        },
        watch: {
          title: '見学だけしたい',
          steps: [
            '入り方は「初めて参加する」と同じ。発表の予定がなくても大丈夫です',
            '聞いているだけでもOK。途中からの参加や途中退出も自由です',
            '過去のLT・作品発表は、このページの動画アーカイブでも見られます',
          ],
          action: '動画アーカイブを見る',
        },
        present: {
          title: '作品やLTを発表したい',
          steps: [
            'Discordに参加する',
            'タイトル・発表者名・発表したい日・関連URL（あれば）を投稿する',
            'うゆが投稿を読み取って告知します。当日はVRChatの集会に入って発表',
          ],
          action: 'Discordに参加',
        },
      },
    },
    about: {
      eyebrow: 'About',
      title: 'イベントについて',
      introTitle: 'うゆちゃんが、集会まで案内します',
      intro:
        '参加はVRChat Groupから。LTや作品発表をしたい人はDiscordに書くだけで、うゆが必要なお知らせを届けます。',
      note: 'うゆの魔法が、集会に必要なお知らせをそっと届けます。',
    },
    linksSection: {
      eyebrow: 'Links',
      title: '参加する',
      description: '集会に入る場所と、発表・告知を書く場所を分けて用意しています。',
    },
    photos: {
      eyebrow: 'Photos',
      title: '集会の様子',
      alt: 'VRChat内で開催されたゲーム開発集会のスクリーンショット',
      previous: '前の画像',
      next: '次の画像',
      expand: '画像を拡大表示',
    },
    host: {
      eyebrow: 'Host',
      title: '案内役は、うゆ',
      lead:
        'うゆちゃんは、ゲーム開発集会の案内役。Discordに届いた発表や作品紹介を読み取り、みんなへ知らせてくれます。',
      automationTitle: 'うゆの魔法でめぐります',
      automation:
        'Discordに届いた投稿をうゆが受け取り、告知や発表情報として集会へ届けます。',
      submitTitle: '発表したいとき',
      submit:
        'タイトル・発表者・日時・URLを書くだけ。うゆが内容を読み取り、お知らせします。',
      quote: 'さあ、行こう。まだ見ぬ世界へ！',
      siteLink: 'うゆの公式サイト',
      twitchLink: 'Twitchで配信を見る',
      steps: ['Discordに投稿', 'うゆが受け取る', '集会へ届く'],
    },
    videos: {
      eyebrow: 'Archive',
      title: 'LT・作品発表',
      description: 'これまでのライトニングトークや作品発表のアーカイブです。',
      open: 'YouTubeで見る',
      iframeTitle: 'ゲーム開発集会のLT・作品発表動画',
      items: {
        '8S-E8wB3ozk': {
          title: 'どうしたら楽しいは作れるのか？',
          summary: 'ゲームの「楽しい」はどこから生まれ、どう作れるのかを考えるLTです。',
        },
        MSp6O8eGbME: {
          title: '世界観',
          summary: 'ゲームの世界観をテーマにしたLTです。',
        },
        Dat6KH4RSUU: {
          title: 'オンラインゲーム開発',
          summary: 'オンラインゲームの開発をテーマにした発表です。',
        },
        uif7U46RV0M: {
          title: '集会での発表アーカイブ',
          summary: '2025年11月の集会で行われた発表の録画です。',
        },
      } as Record<string, { title: string; summary: string } | undefined>,
      heldOn: '開催',
      fallbackTitle: 'LT・作品発表',
    },
    eventPoints: {
      welcome: {
        title: '初めてでも大丈夫',
        text: 'ゲーム開発に興味があれば、経験や役割は問いません。',
      },
      time: {
        titlePrefix: 'あなたの時間',
        textPrefix: '日本時間では',
        textSuffix: 'に開催。VRChat Groupからイベント情報を確認できます。',
      },
      free: {
        title: '発表も雑談も自由',
        text: '相談、雑談、進捗共有、作品紹介を気軽に持ち寄れます。',
      },
    },
    links: {
      discord: {
        title: 'Discordに参加',
        description: '発表投稿・告知・交流はこちら。',
      },
      vrchat: {
        title: 'VRChat Group',
        description: '集会への参加入口はこちら。',
      },
      github: {
        title: 'GitHub',
        description: 'プロジェクトやツールを公開中！',
      },
      worlds: {
        title: 'GDM World',
        description: 'みんなのゲームやツール、創作アイデアが集まる場所。',
      },
      website: {
        title: 'Web Site',
        description: '公式サイト・イベント情報はこちら！',
      },
      uyuSite: {
        title: 'うゆの公式サイト',
        description: '案内役うゆのプロフィールや活動はこちら。',
      },
      uyuTwitch: {
        title: 'うゆのTwitch',
        description: 'うゆの配信はこちら。',
      },
    },
    footerSuffix: 'In VRChat',
    footerHost: '案内役：うゆ /',
  },
  en: {
    htmlLang: 'en',
    locale: 'en-US',
    shortLabel: 'EN',
    label: 'English',
    languageLabel: 'Display language',
    siteName: 'Game Development Meetup',
    eyebrow: 'Game Development Meetup',
    nav: {
      about: 'About',
      host: 'Uyu',
      videos: 'Videos',
      join: 'Getting started',
      links: 'Links',
    },
    heroTitle: 'Welcome to Game Development Meetup',
    heroSummary:
      'A relaxed VRChat meetup for people interested in game development.',
    nextEvent: 'Next meetup',
    tokyoTime: 'Tokyo time',
    buttons: {
      vrchatGroup: 'VRChat Group',
      discord: 'Join Discord',
    },
    participation: {
      title: 'How to join',
      vrchat: 'Attend or watch: join the VRChat Group, then enter the live instance.',
      discord: 'Want to present? Post the details in Discord.',
      more: 'See steps for first visit, watching, and presenting',
    },
    sameAsTokyo: 'Tokyo time (same as your local time)',
    join: {
      eyebrow: 'Getting Started',
      title: 'First time here?',
      description: 'Pick the path that fits you. No sign-up is needed to attend or just watch.',
      timeLabel: 'Next',
      routes: {
        firstTime: {
          title: 'Join for the first time',
          steps: [
            'Open the VRChat Group page and join the group.',
            'At meetup time ({time}), open the group in VRChat and enter the live instance.',
            'If you cannot find the instance, ask in Discord.',
          ],
          action: 'Open VRChat Group',
        },
        watch: {
          title: 'Just watch',
          steps: [
            'Enter the same way as a first-time visitor. You do not need to present.',
            'Listening only is fine. Feel free to arrive late or leave early.',
            'Past talks and showcases are also in the video archive on this page.',
          ],
          action: 'View the video archive',
        },
        present: {
          title: 'Present a project or talk',
          steps: [
            'Join the Discord server.',
            'Post the title, presenter name, preferred date, and any related URL.',
            'Uyu reads your post and announces it. On the day, join the meetup in VRChat and present.',
          ],
          action: 'Join Discord',
        },
      },
    },
    about: {
      eyebrow: 'About',
      title: 'About the Event',
      introTitle: 'Uyu guides everyone to the meetup',
      intro:
        'Join from the VRChat Group. If you want to give a talk or show a project, post it in Discord and Uyu will carry the notice to the meetup.',
      note: "Uyu's magic quietly carries the notices the meetup needs.",
    },
    linksSection: {
      eyebrow: 'Links',
      title: 'Join the Meetup',
      description: 'Use the VRChat Group to attend, and Discord for talks, announcements, and community updates.',
    },
    photos: {
      eyebrow: 'Photos',
      title: 'Meetup Scenes',
      alt: 'Screenshot from the Game Development Meetup in VRChat',
      previous: 'Previous image',
      next: 'Next image',
      expand: 'Open larger image',
    },
    host: {
      eyebrow: 'Host',
      title: 'Meet Uyu, the guide',
      lead:
        'Uyu is the guide of Game Development Meetup. She reads talks and showcase posts from Discord and announces them to everyone.',
      automationTitle: "Guided by Uyu's magic",
      automation:
        'Uyu receives posts sent to Discord and carries them to the meetup as announcements and showcase notes.',
      submitTitle: 'When you want to present',
      submit:
        'Post the title, presenter, date, and URL. Uyu reads it and sends the notice.',
      quote: 'Let us go. Toward worlds we have yet to see.',
      siteLink: "Uyu's official site",
      twitchLink: 'Watch on Twitch',
      steps: ['Post in Discord', 'Uyu receives it', 'It reaches the meetup'],
    },
    videos: {
      eyebrow: 'Archive',
      title: 'LTs and Showcases',
      description: 'An archive of past lightning talks and project showcase sessions.',
      open: 'Watch on YouTube',
      iframeTitle: 'Game Development Meetup talk and showcase video',
      items: {
        '8S-E8wB3ozk': {
          title: 'どうしたら楽しいは作れるのか？ (How do you create fun?)',
          summary: 'A lightning talk on where fun in games comes from and how to design it. In Japanese.',
        },
        MSp6O8eGbME: {
          title: '世界観 (Worldbuilding)',
          summary: 'A lightning talk about building the world and setting of a game. In Japanese.',
        },
        Dat6KH4RSUU: {
          title: 'オンラインゲーム開発 (Online game development)',
          summary: 'A talk about developing online games. In Japanese.',
        },
        uif7U46RV0M: {
          title: 'Meetup talk archive',
          summary: 'A recording of a talk from the November 2025 meetup. In Japanese.',
        },
      } as Record<string, { title: string; summary: string } | undefined>,
      heldOn: 'Meetup',
      fallbackTitle: 'Talk / Showcase',
    },
    eventPoints: {
      welcome: {
        title: 'Easy to join',
        text: 'If you are interested in game development, you are welcome.',
      },
      time: {
        titlePrefix: 'Your time',
        textPrefix: 'In Tokyo time, this event is',
        textSuffix: '. Check the VRChat Group for event details.',
      },
      free: {
        title: 'Talks and chat are open',
        text: 'Bring questions, progress, playtests, talks, or anything you want to share.',
      },
    },
    links: {
      discord: {
        title: 'Join Discord',
        description: 'Talk submissions, announcements, and chat.',
      },
      vrchat: {
        title: 'VRChat Group',
        description: 'The entrance to the meetup instance.',
      },
      github: {
        title: 'GitHub',
        description: 'Projects and tools are published here.',
      },
      worlds: {
        title: 'GDM World',
        description: 'Explore games, tools, and creative ideas from the community.',
      },
      website: {
        title: 'Web Site',
        description: 'Official website and event information.',
      },
      uyuSite: {
        title: "Uyu's official site",
        description: 'Profile and activities of Uyu, our guide.',
      },
      uyuTwitch: {
        title: 'Uyu on Twitch',
        description: "Watch Uyu's streams.",
      },
    },
    footerSuffix: 'In VRChat',
    footerHost: 'Guide: Uyu /',
  },
  zh: {
    htmlLang: 'zh-CN',
    locale: 'zh-CN',
    shortLabel: '中文',
    label: '中文',
    languageLabel: '显示语言',
    siteName: '游戏开发集会',
    eyebrow: 'Game Development Meetup',
    nav: {
      about: '活动介绍',
      host: 'Uyu',
      videos: '视频',
      join: '新手指南',
      links: '链接',
    },
    heroTitle: '欢迎来到游戏开发集会',
    heroSummary:
      '面向游戏开发兴趣者的 VRChat 轻松交流会。',
    nextEvent: '下次举办',
    tokyoTime: '日本时间',
    buttons: {
      vrchatGroup: 'VRChat Group',
      discord: '加入 Discord',
    },
    participation: {
      title: '参加方式',
      vrchat: '参加或旁听：加入 VRChat Group，进入正在举办的实例。',
      discord: '想发表：在 Discord 投稿内容。',
      more: '查看初次参加、旁听、发表的步骤',
    },
    sameAsTokyo: '日本时间（与你的当地时间相同）',
    join: {
      eyebrow: 'Getting Started',
      title: '初次参加的朋友',
      description: '请按目的选择入口。参加或旁听都不需要事先报名。',
      timeLabel: '下次',
      routes: {
        firstTime: {
          title: '初次参加',
          steps: [
            '打开 VRChat Group 页面并加入（Join）群组',
            '到了举办时间（{time}），在 VRChat 中打开群组，进入正在举办的实例',
            '找不到实例时，请在 Discord 中询问',
          ],
          action: '打开 VRChat Group',
        },
        watch: {
          title: '只想旁听',
          steps: [
            '进入方式与“初次参加”相同。不发表也没关系',
            '只听也可以。可以中途加入，也可以中途离开',
            '过去的闪电演讲和作品发表也可以在本页的视频存档中观看',
          ],
          action: '查看视频存档',
        },
        present: {
          title: '想发表作品或闪电演讲',
          steps: [
            '加入 Discord',
            '投稿标题、发表者名称、希望发表的日期和相关 URL（如有）',
            'Uyu 会读取投稿并发布通知。当天在 VRChat 进入集会进行发表',
          ],
          action: '加入 Discord',
        },
      },
    },
    about: {
      eyebrow: 'About',
      title: '活动介绍',
      introTitle: 'Uyu 会引导大家来到集会',
      intro:
        '参加请加入 VRChat Group。想演讲或展示作品时，只要写在 Discord，Uyu 就会把通知带到集会中。',
      note: 'Uyu 的魔法会悄悄把集会需要的通知送到大家身边。',
    },
    linksSection: {
      eyebrow: 'Links',
      title: '参加集会',
      description: 'VRChat Group 用于参加集会，Discord 用于投稿、公告和交流。',
    },
    photos: {
      eyebrow: 'Photos',
      title: '集会现场',
      alt: 'VRChat 中游戏开发集会的截图',
      previous: '上一张图片',
      next: '下一张图片',
      expand: '放大图片',
    },
    host: {
      eyebrow: 'Host',
      title: '引导者 Uyu',
      lead:
        'Uyu 是游戏开发集会的引导者。她会读取 Discord 中的演讲和作品投稿，并通知大家。',
      automationTitle: '由 Uyu 的魔法引导',
      automation:
        'Uyu 会接收 Discord 中的投稿，并作为公告或作品发表信息送到集会中。',
      submitTitle: '想要发表时',
      submit:
        '写下标题、发表者、日期和 URL 即可。Uyu 会读取内容并发送通知。',
      quote: '走吧。前往还未见过的世界。',
      siteLink: 'Uyu 官方网站',
      twitchLink: '在 Twitch 观看直播',
      steps: ['在 Discord 投稿', 'Uyu 接收', '送到集会'],
    },
    videos: {
      eyebrow: 'Archive',
      title: '闪电演讲与作品发表',
      description: '这里收录了过去的闪电演讲和作品发表视频。',
      open: '在 YouTube 观看',
      iframeTitle: '游戏开发集会的演讲和作品发表视频',
      items: {
        '8S-E8wB3ozk': {
          title: 'どうしたら楽しいは作れるのか？（如何创造“有趣”？）',
          summary: '探讨游戏的“有趣”从何而来、如何设计的闪电演讲。日语。',
        },
        MSp6O8eGbME: {
          title: '世界観（世界观）',
          summary: '以游戏世界观为主题的闪电演讲。日语。',
        },
        Dat6KH4RSUU: {
          title: 'オンラインゲーム開発（网络游戏开发）',
          summary: '以网络游戏开发为主题的发表。日语。',
        },
        uif7U46RV0M: {
          title: '集会发表存档',
          summary: '2025 年 11 月集会中发表的录像。日语。',
        },
      } as Record<string, { title: string; summary: string } | undefined>,
      heldOn: '集会',
      fallbackTitle: '演讲 / 作品发表',
    },
    eventPoints: {
      welcome: {
        title: '初次参加也没问题',
        text: '只要对游戏开发感兴趣都欢迎参加。',
      },
      time: {
        titlePrefix: '你的当地时间',
        textPrefix: '日本时间为',
        textSuffix: '。请在 VRChat Group 中确认活动信息。',
      },
      free: {
        title: '发表和交流都很自由',
        text: '可以分享咨询、进度、试玩反馈、演讲或作品。',
      },
    },
    links: {
      discord: {
        title: '加入 Discord',
        description: '投稿、公告和交流在这里。',
      },
      vrchat: {
        title: 'VRChat Group',
        description: '进入集会实例的入口。',
      },
      github: {
        title: 'GitHub',
        description: '项目和工具在这里公开。',
      },
      worlds: {
        title: 'GDM World',
        description: '汇集大家的游戏、工具和创意。',
      },
      website: {
        title: 'Web Site',
        description: '官方网站和活动信息。',
      },
      uyuSite: {
        title: 'Uyu 官方网站',
        description: '引导者 Uyu 的介绍和活动。',
      },
      uyuTwitch: {
        title: 'Uyu 的 Twitch',
        description: 'Uyu 的直播在这里。',
      },
    },
    footerSuffix: 'In VRChat',
    footerHost: '引导者：Uyu /',
  },
} as const;

export function isLanguage(value: string | null): value is Language {
  return languageOrder.includes(value as Language);
}
