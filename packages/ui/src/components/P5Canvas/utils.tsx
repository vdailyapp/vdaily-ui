import { Bodies, World } from 'matter-js';

export class Box {
  x: number;
  y: number;
  width: number;
  height: number;
  body: Bodies.Rectangle;
  constructor(
    public p5: P5,
    public world: World,
    x: number,
    y: number,
    width: number,
    height: number,
  ) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
    this.body = Bodies.rectangle(this.p5.mouseX, this.p5.mouseY, this.width, this.height);
    World.add(this.world, this.body);
  }

  draw() {
    this.p5.rect(this.body.position.x, this.body.position.y, this.width, this.height);
  }
}
