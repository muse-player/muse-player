/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { DemoPage } from "../../../components/demo-page";

export const frontmatter = {
  head: [
    [
      "meta",
      { content: "Demo — Moonlight Sonata, first movement", property: "og:title" },
    ],
    [
      "meta",
      { content: "Six pages from one MXL file, played from static SVG and MIDI.", property: "og:description" },
    ],
    [
      "meta",
      { content: "Demo — Moonlight Sonata, first movement", name: "twitter:title" },
    ],
    [
      "meta",
      { content: "Six pages from one MXL file, played from static SVG and MIDI.", name: "twitter:description" },
    ],
  ],
  pageType: "custom",
};

export default function DemoPageEn() {
  return <DemoPage lang="en" />;
}
