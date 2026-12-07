export default function sketch(p) {
  p.setup = () => {
    p.createCanvas(800, 800);
    p.background(0);
  }

  p.draw = () => {
    p.background(0);
    p.fill(255);
    p.noStroke();

    p.circle(p.width / 2, p.height / 2, 100);
  };
}
