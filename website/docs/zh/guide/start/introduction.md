---
description: Muse Player 在 Node 上把 MXL 排成静态 SVG 与 MIDI，再在 React 里播放、高亮与自动翻页。
---

# 介绍

给它一份 MXL，它给你若干 SVG 页、一条 MIDI 轨和一份时间表 —— 都是像图片一样可以直接托管的静态文件。在浏览器里，几个 React Hook 负责播放、高亮正在发声的音符，并让页面跟着音乐走。

**会自己演奏的乐谱，浏览器不解码任何乐谱。**

:::warning
`@muse-player/core` **无法**在浏览器中加载或解析原始 MXL/MusicXML。每份乐谱都**必须**先由 `@muse-player/server` 或 `muse-render` CLI 预渲染。客户端只消费预渲染产物：`manifest.json`、`data.json` 和 SVG 页面。
:::

## 先看它演奏

- [在线演示](/demo) —— 《月光》第一乐章，只排一次版，之后全部从静态文件播放。
- [首页](/) —— 《致爱丽丝》直接内嵌，附带安装片段与架构示意。

## 为什么是这个形状

- **排版只做一次，在 Node 上。** Verovio 是 CPU 活。构建时（CLI）或按需（server API）做掉，客户端就薄、确定，且不背渲染引擎。
- **产物是静态的。** 一份 manifest、一份 JSON、几张 SVG。任何静态托管或 CDN 都能服务；没有东西要解析，也没有东西要预热。
- **Hook 而非黑盒。** 加载、走带、高亮、滚动、音频各自独立，哪一环不合用就换哪一环。
- **音源归你。** 内置钢琴采样可以换成你自己的 Tone.js sampler，走带逻辑不关心声音由谁发出。
- **五个专注的包。** 要整个播放器，或只要渲染器，或只要 CLI，都行。

## 工作流程

1. **预渲染（必需）** —— 用 `@muse-player/server` 或 `npx muse-render` 把 MXL 排成静态产物。
2. **加载** —— 通过 `useScore` 拉取 `manifest.json`。
3. **渲染** —— 用 `ScoreRenderer` 画出 SVG 页面（`fit="width"` 纵向滚动，`fit="page"` 整页适配）。
4. **播放** —— 用 `usePlayback` 驱动 MIDI 轨，可选经 `usePianoSampler` 发声。
5. **同步** —— 加 `useNoteHighlight` 与 `useAutoScroll`；用 `useNoteClick` 点击音符跳转。

产物刻意保持朴素：`midiBase64`、`timemap`（秒）、`elementAttributes` 与 SVG 页面字符串。这就是全部契约。

## 包列表

| 包 | 职责 |
|---|---|
| `@muse-player/core` | React Hooks 与 `ScoreRenderer`，消费预渲染产物 |
| `@muse-player/component` | `PlaybackControls`，使用 StyleX 样式 |
| `@muse-player/server` | Node 端 `renderScore(mxlBuffer, options?)`，基于 Verovio WASM |
| `@muse-player/cli` | `muse-render` —— 同一个渲染器的命令行形态 |
| `@muse-player/instruments` | 钢琴采样清单与采样地址 |

## 可以用它做什么

- **练琴工具** —— 点音符跳到那一刻，循环一小节，放慢速度。
- **教学辅助** —— 右手蓝、左手红，翻页跟着音乐走。
- **乐谱阅读器** —— 曲库一次性排好，之后页面像图片一样分发。

## 下一步

- [快速开始](/guide/start/getting-started) —— 安装、渲染一份乐谱、接上播放器。
- [架构](/guide/start/architecture) —— 数据流与包的边界。
- [API 参考](/api/) —— 每个 Hook、组件与选项。
