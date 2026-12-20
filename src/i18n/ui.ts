export const languages = {
  ja: "日本語",
  en: "English",
} as const;

export type Lang = keyof typeof languages;

const ja = {
  "nav.hero": "Hero",
  "nav.about": "About",
  "nav.works": "Works",
  "nav.timeline": "Timeline",
  "nav.articles": "Articles",
  "nav.ariaLabel": "メインナビゲーション",
  "nav.menuToggle": "メニューを開く",

  "hero.name": "miruomo.com",
  "hero.role": "STUDENT SOFTWARE ENGINEER",
  "hero.lead": "長岡技術科学大学 情報・経営システム工学分野。地域や学校で実際に使われるWebアプリを、企画から運用まで作っています。",
  "hero.cta": "Works を見る",
  "hero.cta2": "About me",

  "about.title": "About me",
  "about.bio": "明石高専を卒業し、長岡技術科学大学に編入しました。技大祭実行委員会の情報局で、委員会の内製アプリの PM をしています。写真を撮るのが好きです。",
  "about.skills": "Skills",
  "about.interests": "Interests",
  "about.lab": "Lab",
  "about.labName": "機械学習理論研究室",
  "about.avatarAlt": "プロフィール写真",
  "about.avatarAltNotion": "プロフィール写真（Notion風）",
  "about.avatarToggleLabel": "プロフィール写真（クリックで切り替え）",

  "works.title": "Works",
  "works.detail": "詳しく読む",
  "works.github": "GitHub",
  "works.demo": "サイトを開く",
  "works.others": "そのほかの作品",
  "works.sortAria": "並び順",
  "works.close": "閉じる",
  "works.modalAria": "作品詳細",

  "timeline.title": "経歴",

  "articles.title": "Articles",
  "articles.zenn": "Zenn",
  "articles.qiita": "Qiita",
  "articles.empty": "記事を取得できませんでした。",

  "footer.updated": "最終更新",
} as const;

export type UiKey = keyof typeof ja;

const en = {
  "nav.hero": "Hero",
  "nav.about": "About",
  "nav.works": "Works",
  "nav.timeline": "Timeline",
  "nav.articles": "Articles",
  "nav.ariaLabel": "Main navigation",
  "nav.menuToggle": "Open menu",

  "hero.name": "miruomo.com",
  "hero.role": "STUDENT SOFTWARE ENGINEER",
  "hero.lead": "Information and Management Systems Engineering at Nagaoka University of Technology. I build web apps that real people use at local events and at school, from planning to running them.",
  "hero.cta": "See Works",
  "hero.cta2": "About me",

  "about.title": "About me",
  "about.bio": "I graduated from Akashi College and transferred to Nagaoka University of Technology. On the NUTFes (Nagaoka University of Technology Festival) Committee, I am the PM of the committee's in-house apps in the IT team. I like taking photos.",
  "about.skills": "Skills",
  "about.interests": "Interests",
  "about.lab": "Lab",
  "about.labName": "Theory of Machine Learning Laboratory",
  "about.avatarAlt": "Profile photo",
  "about.avatarAltNotion": "Profile photo (Notion style)",
  "about.avatarToggleLabel": "Profile photo (click to flip)",

  "works.title": "Works",
  "works.detail": "Read more",
  "works.github": "GitHub",
  "works.demo": "Open site",
  "works.others": "Other works",
  "works.sortAria": "Sort order",
  "works.close": "Close",
  "works.modalAria": "Work details",

  "timeline.title": "Timeline",

  "articles.title": "Articles",
  "articles.zenn": "Zenn",
  "articles.qiita": "Qiita",
  "articles.empty": "Could not load articles.",

  "footer.updated": "Last updated",
} satisfies Record<UiKey, string>;

const ui = { ja, en };

export function t(lang: Lang, key: UiKey): string {
  return ui[lang][key];
}
