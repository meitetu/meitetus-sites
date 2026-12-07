import linksRaw from './links.yml';

export const siteData = {
  brand: {
    name: 'めいのーど',
    siteTitle: "めいのーど's site",
    description: 'めいのーどの個人サイト。プロフィール、ガジェット、リンクなど。',
    avatar: '/images/avatar.png',
    bgImage: '/images/bg-vrchat.png',
    copyright: '© 2026 めいのーど. All rights reserved.'
  },

  hero: {
    eyebrow: 'こんにちは、',
    headingMain: 'めいのーど',
    headingAccent: 'です。',
    leadLines: [
      'テクノロジー＆音ゲー＆鉄道好きのどこかの人間。',
      'いろいろ作ったり壊したりしながら生きてます。'
    ],
    counterUrl: 'http://counter.linkserver.jp/@meitetu-host',
    quickCards: [
      {
        tab: 'profile',
        icon: 'person',
        tone: 'primary',
        title: 'プロフィール',
        desc: '自己紹介・SNSアカウント'
      },
      {
        tab: 'gadget',
        icon: 'devices',
        tone: 'secondary',
        title: 'ガジェット',
        desc: '使ってる機材・デバイスまとめ'
      },
      {
        tab: 'links',
        icon: 'link',
        tone: 'tertiary',
        title: 'リンク集',
        desc: 'お世話になってる人・おすすめサイト'
      }
    ]
  },

  profile: {
    name: 'めいのーど',
    tagline: 'テクノロジー / 音ゲー / 鉄道',
    tags: [
      { icon: 'spark', label: '音ゲー' },
      { icon: 'laptop', label: '自作PC' },
      { icon: 'wifi', label: 'サーバー' }
    ],
    bioLines: [
      'パソコンやスマホなどをよくかき集めて金欠になる中学生です。',
      'オンゲキを死ぬほど愛してます。星咲あかり、珠洲島有栖推しです。'
    ],
    socials: [
      {
        name: 'Twitter / X',
        handle: '@meitetu9500JPN',
        url: 'https://x.com/meitetu9500JPN',
        icon: 'x'
      },
      {
        name: 'GitHub',
        handle: 'github.com/meitetu',
        url: 'https://github.com/meitetu',
        icon: 'github'
      },
      {
        name: 'Discord',
        handle: 'ユーザープロフィール',
        url: 'https://discordapp.com/users/953260711390371940',
        icon: 'discord'
      }
    ]
  },

  gadgetGroups: [
    {
      id: 'phone',
      title: 'スマートフォン',
      icon: 'phone',
      tone: 'primary',
      columns: 2,
      items: [
        {
          name: 'Galaxy S26',
          badges: [{ label: 'Android', tone: 'neutral' }],
          desc: 'メイン使用機。日常使いはこれ一本。'
        },
        {
          name: 'iPhone SE2',
          badges: [{ label: 'iOS', tone: 'neutral' }],
          desc: 'サブ機。テストやガジェット用途に使用。'
        }
      ]
    },
    {
      id: 'tablet',
      title: 'タブレット',
      icon: 'tablet',
      tone: 'secondary',
      columns: 2,
      items: [
        {
          name: 'Lenovo Tab Plus',
          badges: [{ label: 'Android', tone: 'neutral' }],
          desc: 'メインタブレット、ゲームや動画視聴で使用'
        },
        {
          name: 'スマイルタブレット4',
          badges: [{ label: 'Android', tone: 'neutral' }],
          desc: '置き時計として使用'
        }
      ]
    },
    {
      id: 'pc',
      title: 'パソコン・サーバー',
      icon: 'laptop',
      tone: 'primary',
      columns: 3,
      items: [
        {
          name: 'ROG STRIX Z370-F',
          role: 'メインPC (自作)',
          icon: 'laptop',
          tone: 'primary',
          specs: [
            { label: 'CPU', value: 'i5-9400' },
            { label: 'GPU', value: 'RX7600' },
            { label: 'RAM', value: '32GB' },
            { label: 'OS', value: 'Windows 11' }
          ]
        },
        {
          name: 'ThinkPad L13 Gen1',
          role: 'メインノートPC',
          icon: 'laptop',
          tone: 'primary',
          specs: [
            { label: 'CPU', value: 'i5-10210U' },
            { label: 'RAM', value: '8GB' },
            { label: 'SSD', value: '512GB NVMe' },
            { label: 'OS', value: 'Arch Linux' }
          ]
        },
        {
          name: 'PRIMERGY TX1310 M1',
          role: 'サーバー',
          icon: 'server',
          tone: 'tertiary',
          specs: [
            { label: 'CPU', value: 'Xeon E3-1280 v3' },
            { label: 'RAM', value: '24GB' },
            { label: 'HDD', value: '1.2TB Total' },
            { label: 'OS', value: 'Arch Linux' }
          ]
        }
      ]
    },
    {
      id: 'audio',
      title: 'イヤホン',
      icon: 'headphones',
      tone: 'tertiary',
      columns: 2,
      items: [
        {
          name: 'SONY WF-1000XM4',
          badges: [
            { label: 'TWS', tone: 'tertiary' },
            { label: 'ANC', tone: 'tertiary' }
          ],
          desc: '普段使い。ノイズキャンセリング対応。'
        },
        {
          name: 'AUGLAMOUR F300',
          badges: [{ label: '有線', tone: 'tertiary' }],
          desc: '有線。音ゲー用途で使用'
        }
      ]
    }
  ],

  links: (linksRaw || []).map((item) => ({
    name: item.name || '',
    url: item.url || '',
    desc: item.desc || '',
    secure: typeof item.secure === 'boolean' ? item.secure : /^https:\/\//i.test(item.url || '')
  })),

  notFoundMessages: [
    'お探しのページは見つかりませんでした。\n……ていうか、このサイトでURL間違える要素あります？ざぁ〜こ♡',
    '指定されたURLは存在しないようです。\n……ふふっ、こんなシンプルなサイトで迷子になるとか、よわよわですね♡',
    '404 Not Found。こちらのページは存在いたしません。\n……URLもまともに打てないなんて、なんだか可愛いですね♡',
    '該当のページは削除されたか、移動しました。\n……まったく、どこ見たらそんな適当なURL思いつくんですか？情弱ざぁ〜こ♡',
    'お探しのページは見つかりませんでした。お手数ですがホームへお戻りください。\n……ほら、早く下のボタン押して戻りなよ♡'
  ]
};
