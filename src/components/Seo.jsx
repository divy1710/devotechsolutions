import { useEffect } from "react";

const DEFAULT_TITLE =
  "DevoTech Solutions | Engineering Software for Smarter Manufacturing";
const DEFAULT_DESCRIPTION =
  "DevoTech Solutions builds industry-focused software solutions for manufacturing, including VASTRON textile manufacturing software and TWISTRA TFO job work management software.";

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
      ? `${title} | DevoTech Solutions`
      : DEFAULT_TITLE;
    const resolvedDescription = description || DEFAULT_DESCRIPTION;

    document.title = resolvedTitle;

    updateMeta('meta[name="description"]', "content", resolvedDescription);
    updateMeta(
      'meta[name="keywords"]',
      "content",
      keywords ||
        "DevoTech Solutions, manufacturing software, VASTRON, textile manufacturing software, TWISTRA, TFO job work software, industrial ERP",
    );
    updateMeta('meta[property="og:title"]', "content", resolvedTitle);
    updateMeta(
      'meta[property="og:description"]',
      "content",
      resolvedDescription,
    );
    updateMeta('meta[name="theme-color"]', "content", "#0B192C");
  }, [title, description, keywords]);

  return null;
}
