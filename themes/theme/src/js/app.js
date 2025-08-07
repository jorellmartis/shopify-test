import { DynamicImports } from "./utils";

export default new (class App {
  
  constructor() {
    $(() => {
      this.domReady();
    });
  }

  domReady = () => {
    this.initComponents();
  };

  initComponents = () => {
    new DynamicImports();
  };

})();
