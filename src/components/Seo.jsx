import { useEffect } from "react";

const DEFAULT_TITLE = "Devotech Solutions | Web Development & UI/UX Design";
const DEFAULT_DESCRIPTION =
  "Devotech Solutions builds premium web experiences and UI/UX systems for startups, businesses, and enterprises.";

function updateMeta(selector, attribute, value) {
  let element = document.querySelector(selector);

  if (!element) {
    element = document.createElement("meta");
    const [attrName, attrValue] = selector
      .replace("meta[", "")
      .replace("]", "")
      .split("=");
    element.setAttribute(attrName, attrValue.replace(/['\"]/g, ""));
    document.head.appendChild(element);
  }

  element.setAttribute(attribute, value);
}

export default function Seo({ title, description, keywords = "" }) {
  useEffect(() => {
    const resolvedTitle = title
      ? `${title} | Devotech Solutions`
      : DEFAULT_TITLE;
    const resolvedDescription = description || DEFAULT_DESCRIPTION;

    document.title = resolvedTitle;

    updateMeta('meta[name="description"]', "content", resolvedDescription);
    updateMeta(
      'meta[name="keywords"]',
      "content",
      keywords ||
        "web development, UI UX design, software agency, SaaS design, React",
    );
    updateMeta('meta[property="og:title"]', "content", resolvedTitle);
    updateMeta(
      'meta[property="og:description"]',
      "content",
      resolvedDescription,
    );
    updateMeta('meta[name="theme-color"]', "content", "#FAF5EE");
  }, [title, description, keywords]);

  return null;
}
