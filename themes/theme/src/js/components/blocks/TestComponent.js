export default class TestComponent {
    constructor() {
        this.body = $("body");
        this.sec = $(".sec");
        this.init();
    }

    init = () => {
        console.log("Successfully inside this component");
        this.body.addClass("Test");
    };
}
