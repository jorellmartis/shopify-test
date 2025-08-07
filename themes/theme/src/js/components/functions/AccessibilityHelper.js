export default class AccessibilityHelper {
  constructor() {
    this.scope = document;
    this.init();
  }

  init = () => {

    // Safe: IMG
    this.scope.querySelectorAll("img").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "img");
      }
    });

    // Safe: VIDEO
    this.scope.querySelectorAll("video").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "video");
      }
    });

    // Safe: AUDIO
    this.scope.querySelectorAll("audio").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "audio");
      }
    });

    // Safe: <a> with href
    this.scope.querySelectorAll("a[href]").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "link");
      }
    });

    // Safe: divs with onclick acting as buttons
    this.scope.querySelectorAll("[onclick]").forEach((el) => {
      if (
        el.tagName.toLowerCase() !== "button" &&
        !el.hasAttribute("role")
      ) {
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
      }
    });

    // Safe: ul / ol
    this.scope.querySelectorAll("ul, ol").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "list");
      }
    });

    // Safe: li
    this.scope.querySelectorAll("li").forEach((el) => {
      if (!el.hasAttribute("role")) {
        el.setAttribute("role", "listitem");
      }
    });

    // Safe: landmark roles
    [
      { tag: "nav", role: "navigation" },
      { tag: "main", role: "main" },
      { tag: "aside", role: "complementary" },
      { tag: "section", role: "region" },
    ].forEach(({ tag, role }) => {
      this.scope.querySelectorAll(tag).forEach((el) => {
        if (!el.hasAttribute("role")) {
          el.setAttribute("role", role);
        }
      });
    });

    // Safe: form fields with no labels
    this.scope.querySelectorAll("input, select, textarea").forEach((el) => {
      if (
        !el.hasAttribute("aria-label") &&
        !el.hasAttribute("aria-labelledby") &&
        !el.hasAttribute("id")
      ) {
        el.setAttribute("aria-label", "Form input");
      }
    });

    // Safe: aria-hidden should not be focusable
    this.scope.querySelectorAll("[aria-hidden='true']").forEach((el) => {
      if (!el.hasAttribute("tabindex")) {
        el.setAttribute("tabindex", "-1");
      }
    });

    // Safe: role=button keyboard handlers
    this.scope.querySelectorAll("[role='button']").forEach((el) => {
      if (!el.hasAttribute("tabindex")) {
        el.setAttribute("tabindex", "0");
      }

      if (!el._accessibilityKeydownAttached) {
        el.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            el.click();
          }
        });
        el._accessibilityKeydownAttached = true; // custom marker to avoid duplicate listener
      }
    });
  };
}
