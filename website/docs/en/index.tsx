/* eslint-disable react-refresh/only-export-components -- Rspress reads the frontmatter export from each page module */
import { HomePage } from "../../components/home-page";

export const frontmatter = {
  pageType: "custom",
};

export default function HomePageEn() {
  return <HomePage lang="en" />;
}
