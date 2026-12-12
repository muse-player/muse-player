/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { DemoPage } from "../../../components/demo-page";

export const frontmatter = {
  pageType: "custom",
};

export default function DemoPageEn() {
  return <DemoPage lang="en" />;
}
