const TestComponentContainer = $(".test");
const LazyloadingContainer = $(".lazy-image,.lazy-video");
const UserAgentContainer = $("html");
const AccessibilityHelperContainer = $("body");
// Set 'mobile' to false to prevent JS from loading on mobile. Change the media query as desired in DynamicImports.js

export const componentList = [
  {
    element: UserAgentContainer,
    className: "UserAgent",
    mobile: true,
  },
  {
    element: AccessibilityHelperContainer,
    className: "AccessibilityHelper",
    mobile: true,
  },

  {
    element: TestComponentContainer,
    className: "TestComponent",
    mobile: true,
  },
  {
    element: LazyloadingContainer,
    className: "LazyLoading",
    mobile: true,
  },
];
