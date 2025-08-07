import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

//Usage for image and Video

{/* <img class="lazy-image" data-src="/source/jpg" alt="DIFC Map" /> */}

{/* <video class="lazy-video" autoplay muted playsinline loop data-src="/source/mp4">
    Your browser does not support the video tag.
</video> */}

export default class LazyLoading {

  constructor() {
    this.window = $(window);
    this.body = $("body");
    this.init();
  }

  init = () => {
    const lazyImageView = document.querySelectorAll(".lazy-image");
    if (lazyImageView.length) {
      lazyImageView.forEach((image) => {
        let loadImage = () => {
          if (!image.classList.contains("loaded")) {
            image.classList.add("loaded");
            let imgDataSrc = image.getAttribute("data-src");
            if (imgDataSrc) {
              image.setAttribute("src", imgDataSrc);
              image.onload = function () {
                image.classList.add("loaded-full-image");
              };
            }
          }
        };
        let offset = image.getAttribute("data-offset");
        let defaultOffset = 700;
        let lazyImageViewTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: image,
            start: `top bottom+=${offset ? offset : defaultOffset}`,
            onEnter: loadImage,
          },
        });
      });
      ScrollTrigger.refresh();
    }

    const lazyVideoView = document.querySelectorAll(".lazy-video");
    if (lazyVideoView.length) {
      lazyVideoView.forEach((video) => {
        let videoDataSrc = video.getAttribute("data-src");
        let newSource = document.createElement("source");
        newSource.setAttribute("src", videoDataSrc);
        let loadVideo = () => {
          if (!video.classList.contains("loaded")) {
            video.classList.add("loaded");
            video.appendChild(newSource);
            video.removeAttribute("data-src");
          }
        };
        let offset = video.getAttribute("data-offset");
        let defaultOffset = 700;
        let videoTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: video,
            start: `top bottom+=${offset ? offset : defaultOffset}`,
            onEnter: loadVideo,
          },
        });
      });
      ScrollTrigger.refresh();
    }
  };
};