/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { DemoPage } from "../../../components/demo-page";

export const frontmatter = {
  head: [
    [
      "meta",
      { content: "演示 ——《月光》奏鸣曲第一乐章", property: "og:title" },
    ],
    [
      "meta",
      { content: "一份 MXL 排成六页，从静态 SVG 与 MIDI 播放。", property: "og:description" },
    ],
    [
      "meta",
      { content: "演示 ——《月光》奏鸣曲第一乐章", name: "twitter:title" },
    ],
    [
      "meta",
      { content: "一份 MXL 排成六页，从静态 SVG 与 MIDI 播放。", name: "twitter:description" },
    ],
  ],
  pageType: "custom",
};

export default function DemoPageZh() {
  return <DemoPage lang="zh" />;
}
