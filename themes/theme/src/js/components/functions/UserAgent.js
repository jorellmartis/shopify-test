export default class UserAgent {
  constructor() {
    this.body = $("body");
    this.html = $("html");
    this.init();
  }

  init = () => {

    const ua = navigator.userAgent;
    const appVer = navigator.appVersion;

    // detect mobile platform
    if (/iPod|iPhone|iPad/.test(ua)) {
      this.body.addClass("ios-device");
    }
    if (/Android/i.test(ua)) {
      this.body.addClass("android-device");
    }

    // detect desktop platform
    if (appVer.indexOf("Win") !== -1) {
      this.body.addClass("win-os");
    }
    if (appVer.indexOf("Mac") !== -1) {
      this.body.addClass("mac-os");
    }

    // detect IE 10 and 11
    if (ua.indexOf("MSIE") !== -1 || appVer.indexOf("Trident/") > 0) {
      this.html.addClass("ie10");
    }

    // detect IE Edge
    if (/Edge\/\d./i.test(ua)) {
      this.html.addClass("ieEdge");
    }

    // Specifically for IE8 (for replacing svg with png images)
    if (this.html.hasClass("ie8")) {
      const imgPath = "/themes/theedge/images/";
      $("header .logo a img, .loading-screen img").attr("src", `${imgPath}logo.png`);
    }

    // Show IE9 overlay popup for incompatible browser
    if (this.html.hasClass("ie9")) {
      const message = $(`
        <div class="no-support">
          You are using an outdated browser. Please 
          <a href="https://browsehappy.com/" target="_blank">update</a> your browser or 
          <a href="https://browsehappy.com/" target="_blank">install</a> a modern browser like Google Chrome or Firefox.
        </div>
      `);
      this.body.prepend(message);
    }
  };
}