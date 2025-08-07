import { componentList } from "./componentList";

// context for dynamic imports
const context = require.context('./components', true, /\.js$/);

// Media Queries
export const max1200 = window.matchMedia("(max-width: 1200px)");
export const max767 = window.matchMedia("(max-width: 767px)");
export const max375 = window.matchMedia("(max-width: 375px)");

export const importComponent = (element, classID) => {
  if (element.length && !element.hasClass("init")) {
    const keys = context.keys();
    const matchedKey = keys.find(key => key.endsWith(`${classID}.js`));
    
    if (matchedKey) {
      const module = context(matchedKey);
      new module.default();
      element.addClass("init");
    } else {
      console.warn(`Component "${classID}" not found in any folder`);
    }
  }
};

// Dynamic Imports
export class DynamicImports {
    constructor() {
        this.init();
    }

    init = () => {
        this.setDomMap();
        this.bindEvents();
        this.components();
    };

    setDomMap = () => {
        this.window = $(window);
    }

    bindEvents = () => {
        // Window Events
        this.window.scroll(this.windowScroll);
    }

    windowScroll = () => {
        this.components();
    }

    components = () => {
        if(componentList) {
            $.each(componentList, (_, {element: el, className: classID, mobile}) => {
                if( !mobile && max1200.matches )
                    return;

                importComponent(el, classID);
            })
        }
    };
}