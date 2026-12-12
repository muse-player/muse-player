/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { HomePage } from "../../components/home-page";

export const frontmatter = {
  head: [
    [
      "meta",
      { content: "Muse Player — sheet music that plays itself", property: "og:title" },
    ],
    [
      "meta",
      { content: "Render MXL to static SVG and MIDI on Node, then play, highlight and auto-scroll it in React.", property: "og:description" },
    ],
    [
      "meta",
      { content: "Muse Player — sheet music that plays itself", name: "twitter:title" },
    ],
    [
      "meta",
      { content: "Render MXL to static SVG and MIDI on Node, then play, highlight and auto-scroll it in React.", name: "twitter:description" },
    ],
  ],
  pageType: "custom",
};

export default function HomePageEn() {
  return <HomePage lang="en" />;
}
