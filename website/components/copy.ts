export interface DemoCopy {
  back: string;
  kicker: string;
  lede: string;
  note: string;
  title: string;
}

export interface HomeCopy {
  actions: { demo: string; docs: string };
  architecture: {
    body: string;
    constraint: string;
    steps: { body: string; title: string }[];
    title: string;
  };
  code: { body: string; copied: string; copy: string; note: string; title: string };
  demo: { lede: string; note: string; title: string };
  eyebrow: string;
  faq: { a: string; q: string }[];
  faqTitle: string;
  footer: string;
  install: string;
  lede: string;
  player: { caption: string; meta: string; title: string };
  sections: { kicker: string; title: string }[];
  title: string;
  useCases: { body: string; title: string }[];
  useCasesTitle: string;
  why: { body: string; title: string }[];
  whyTitle: string;
}

export type Lang = "en" | "zh";

const HOME_LABELS = {
  en: {
    faqTitle: "Questions",
    sections: [
      { kicker: "Integration", title: "One hook to load, one to play." },
      { kicker: "Architecture", title: "Render once. Play anywhere." },
      { kicker: "Tradeoffs", title: "Why it is shaped this way." },
    ],
    useCasesTitle: "What it is for",
    whyTitle: "Why it is shaped this way",
  },
  zh: {
    faqTitle: "常见问题",
    sections: [
      { kicker: "接入", title: "两个 Hook 装下整个播放器。" },
      { kicker: "架构", title: "只在服务端排一次版。" },
      { kicker: "取舍", title: "为什么是这个形状。" },
    ],
    useCasesTitle: "它能用来做什么",
    whyTitle: "为什么是这个形状",
  },
} as const;

export const HOME_COPY: Record<Lang, HomeCopy> = {
  en: {
    actions: { demo: "Play the demo", docs: "Read the docs" },
    architecture: {
      body: "Verovio engraves on the CPU. Doing that in Node keeps the browser thin: it receives pages already laid out, plus a timemap and a MIDI track.",
      constraint: "Hard constraint: @muse-player/core cannot parse MXL in the browser. Input must be pre-rendered by @muse-player/server or the muse-render CLI — at build time, or on demand on your own server.",
      steps: [
        { body: "Compressed MusicXML input.", title: "MXL file" },
        { body: "Verovio WASM in Node.", title: "muse-render / server" },
        { body: "Pages, notes, timings.", title: "Static bundle" },
        { body: "Play, highlight, scroll.", title: "@muse-player/core" },
      ],
      title: "Render once. Play anywhere.",
    },
    code: {
      body: "Four hooks cover the whole player: loading a bundle, driving the transport, highlighting active notes, and following the current measure.",
      copied: "Copied",
      copy: "Copy",
      note: "The sampler is injected — pass the bundled piano, or your own.",
      title: "One hook to load, one to play.",
    },
    demo: {
      lede: "Six pages from one MXL file. Press play, click a note to seek, and let the page turn itself.",
      note: "This page uses the shipped PlaybackControls component, unstyled by the site.",
      title: "Moonlight Sonata, first movement",
    },
    eyebrow: "React · MusicXML · MIT",
    faq: [
      { a: "No. Engraving needs Verovio on Node; the client hooks only consume the pre-rendered bundle.", q: "Can I load an MXL file in the browser?" },
      { a: "No. Render at build time or on demand, then serve plain static files.", q: "Do I need a server in production?" },
      { a: "A piano sample set (C1–B7) through Tone.js with a compressor and reverb, or any sampler you inject.", q: "What audio does it ship with?" },
      { a: "Yes. Right hand blue, left hand red, resolved from staff attributes.", q: "Does it highlight both hands?" },
      { a: "The hooks target React 18 and 19. The server and CLI are plain Node.", q: "Is it React only?" },
      { a: "MIT.", q: "License?" },
    ],
    faqTitle: "Questions",
    footer: "Five packages: core · component · server · cli · instruments",
    install: "pnpm add @muse-player/core @muse-player/server",
    lede: "Render MXL to static SVG and MIDI on your server, then play, highlight and auto-scroll it in the browser through React hooks. The score you hear is the score you see.",
    player: {
      caption: "Für Elise · 5 SVG pages and one MIDI track, played from static files. Nothing is parsed in your browser.",
      meta: "Pre-rendered with Verovio",
      title: "Für Elise",
    },
    sections: [
      ...HOME_LABELS.en.sections,
    ],
    title: "Sheet music that plays itself.",
    useCases: [
      { body: "Click a note to jump there, loop bars, slow the tempo down.", title: "Practice tools" },
      { body: "Right hand blue, left hand red, pages follow the music.", title: "Teaching aids" },
      { body: "Render a library once, then serve pages like images.", title: "Score readers" },
    ],
    useCasesTitle: "What it is for",
    why: [
      { body: "Layout is deterministic and costs the browser nothing.", title: "Engraving at build time, not on the client" },
      { body: "One manifest, one JSON, a few SVGs — any static host or CDN will do.", title: "A static bundle" },
      { body: "Loading, transport, highlight, scroll and audio are separate, so each can be replaced.", title: "Hooks, not a black box" },
      { body: "The bundled piano sampler can be swapped for your own Tone.js sampler.", title: "Your audio" },
      { body: "Take the whole player, or only the renderer.", title: "MIT, five packages" },
    ],
    whyTitle: "Why it is shaped this way",
  },
  zh: {
    actions: { demo: "试听演示", docs: "阅读文档" },
    architecture: {
      body: "Verovio 的排版是 CPU 活。放在 Node 里做，浏览器就只拿到已经排好的页面、时间表和一条 MIDI 轨，端上零排版开销。",
      constraint: "硬约束：@muse-player/core 不能在浏览器里解析 MXL。输入必须先由 @muse-player/server 或 muse-render CLI 预渲染 —— 构建时做一次，或在你自己服务端按需做。",
      steps: [
        { body: "压缩后的 MusicXML 输入。", title: "MXL 文件" },
        { body: "Node 里跑 Verovio WASM。", title: "muse-render / server" },
        { body: "页面、音符、时值。", title: "静态产物" },
        { body: "播放、高亮、滚动。", title: "@muse-player/core" },
      ],
      title: "只在服务端排一次版。",
    },
    code: {
      body: "加载、走带、高亮、跟随小节，各是一个 Hook。",
      copied: "已复制",
      copy: "复制",
      note: "采样器是注入的：用内置钢琴，或接你自己的音源。",
      title: "两个 Hook 装下整个播放器。",
    },
    demo: {
      lede: "一份 MXL 排成六页。按下播放，点音符跳转，翻页由音乐驱动。",
      note: "本页使用库自带的 PlaybackControls 组件，站点没有改写它。",
      title: "《月光》奏鸣曲第一乐章",
    },
    eyebrow: "React · MusicXML · MIT",
    faq: [
      { a: "不能。排版依赖 Node 上的 Verovio，客户端 Hooks 只消费预渲染产物。", q: "浏览器能直接读 MXL 吗？" },
      { a: "不必。构建时或按需渲染一次，之后全是静态文件。", q: "生产环境要跑 Node 吗？" },
      { a: "C1–B7 的钢琴采样，经 Tone.js 压缩与混响；也可以注入自己的采样器。", q: "自带什么音色？" },
      { a: "会。按 staff 属性区分，右手蓝、左手红。", q: "两只手都会高亮吗？" },
      { a: "客户端 Hooks 面向 React 18 与 19；server 与 CLI 是纯 Node。", q: "只能配 React 吗？" },
      { a: "MIT。", q: "许可证？" },
    ],
    faqTitle: "常见问题",
    footer: "五个包：core · component · server · cli · instruments",
    install: "pnpm add @muse-player/core @muse-player/server",
    lede: "在服务端把 MXL 排成静态 SVG 与 MIDI，浏览器只负责播放、高亮与自动翻页 —— 全部通过 React Hooks 组合。听到的乐谱，就是看到的乐谱。",
    player: {
      caption: "《致爱丽丝》· 5 页 SVG 与一条 MIDI 轨，全部从静态文件播放；浏览器不解码任何乐谱。",
      meta: "Verovio 预渲染",
      title: "《致爱丽丝》",
    },
    sections: [
      ...HOME_LABELS.zh.sections,
    ],
    title: "会自己演奏的乐谱。",
    useCases: [
      { body: "点音符跳到那一刻，循环小节，放慢速度。", title: "练琴工具" },
      { body: "右手蓝、左手红，翻页跟着音乐走。", title: "教学辅助" },
      { body: "一次性把曲库排好，页面像图片一样分发。", title: "乐谱阅读器" },
    ],
    useCasesTitle: "它能用来做什么",
    why: [
      { body: "版式确定，浏览器不承担排版成本。", title: "排版放在构建期" },
      { body: "一份 manifest、一份 JSON、若干 SVG，任何静态托管都能服务。", title: "静态产物" },
      { body: "加载、走带、高亮、滚动、音频各自独立，可单独替换。", title: "Hook 而非黑盒" },
      { body: "内置钢琴采样可以换成自己的 Tone.js sampler。", title: "音源归你" },
      { body: "要整播放器，或只要渲染器，都行。", title: "MIT，五个包" },
    ],
    whyTitle: "为什么是这个形状",
  },
};

export const DEMO_COPY: Record<Lang, DemoCopy> = {
  en: {
    back: "Back to the homepage",
    kicker: "Live demo",
    lede: "Six pages from one MXL file. Press play, click a note to seek, and let the page turn itself.",
    note: "This page uses the shipped PlaybackControls component, unstyled by the site.",
    title: "Moonlight Sonata, first movement",
  },
  zh: {
    back: "回到首页",
    kicker: "在线演示",
    lede: "一份 MXL 排成六页。按下播放，点音符跳转，翻页由音乐驱动。",
    note: "本页使用库自带的 PlaybackControls 组件，站点没有改写它。",
    title: "《月光》奏鸣曲第一乐章",
  },
};
