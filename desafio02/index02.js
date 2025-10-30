//Bridge
class TVRenderer {
    renderShape(shape) {
        console.log(`TV ${shape}`);
    }
}

class Shape {
    constructor(renderer) {
        this.renderer = renderer;
    }
}

class TV extends Shape {
    turnOn() {
        this.renderer.renderShape("ligada");
    }
    turnOff() {
        this.renderer.renderShape("desligada");
    }
}

const tv_renderer = new TVRenderer();

const tv = new TV(tv_renderer);
tv.turnOn();
tv.turnOff();
  