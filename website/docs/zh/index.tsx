/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { HomePage } from "../../components/home-page";

export const frontmatter = {
  head: [
    [
      "meta",
      { content: "Muse Player —— 会自己演奏的乐谱", property: "og:title" },
    ],
    [
      "meta",
      { content: "在服务端把 MXL 排成静态 SVG 与 MIDI，浏览器只负责播放、高亮与自动翻页。", property: "og:description" },
    ],
    [
      "meta",
      { content: "Muse Player —— 会自己演奏的乐谱", name: "twitter:title" },
    ],
    [
      "meta",
      { content: "在服务端把 MXL 排成静态 SVG 与 MIDI，浏览器只负责播放、高亮与自动翻页。", name: "twitter:description" },
    ],
  ],
  pageType: "custom",
};

export default function HomePageZh() {
  return <HomePage lang="zh" />;
}
