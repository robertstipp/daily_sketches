export default function sketch(p) {
  p.setup = () => {
    p.createCanvas(400, 400);
    p.background(0);
    p.noLoop();
  }

  p.draw = () => {
    p.background(0);
    p.fill(255);
    p.noStroke();

    // p.circle(p.width / 2, p.height / 2, 100);
    const grid = new Grid(p.width, p.height, 10, 10);
    grid.generateCells();
    grid.renderCells(p);
    console.log(grid);
  };
}

class Grid {
  constructor(width, height, rows, cols) {
    this.height = height;
    this.width = width;
    this.rows = rows;
    this.cols = cols;
    this.cells = [];
  }

  generateCells() {
    const cellWidth = this.width / this.cols;
    const cellHeight = this.height / this.rows;
    
    for (let i = 0; i < this.cols; i++) {
      for (let j = 0; j < this.rows; j++) {
        let xPos = cellWidth * i;
        let yPos = cellHeight * j;

        const newCell = new Cell(xPos, yPos, cellWidth, cellHeight);
        this.cells.push(newCell);
      }
    }
  }

  renderCells(p) {
    for (const cell of this.cells) {
      cell.drawCell(p);
    }
  }

}

class Cell {
  constructor(xPos, yPos, width, height) {
    this.xPos = xPos;
    this.yPos = yPos;
    this.width = width;
    this.height = height;
  }

  drawCell(p) {
    const num = p.int(p.random(4));
    const opRender = p.int(p.random(7)) === 0;
    
    switch (num) {
      case 0:
        this.botArc(p);
        if (opRender) {
          this.topArc(p);
        }
        break;
      case 1:
        this.rightArc(p);
        if (opRender) {
          this.leftArc(p);
        }
        break;
      case 2:
        this.leftArc(p);
        if (opRender) {
          this.rightArc(p);
        }
        break;
      case 3:
        this.topArc(p)
        if (opRender) {
          this.botArc(p);
        } 
    }
  }

  leftArc(p) {
    const midX = this.xPos;
    const midY = this.yPos + this.height / 2;

    const startAngle = p.PI * 3 / 2;
    const stopAngle = p.PI / 2;

    p.arc(midX, midY, this.width, this.height, startAngle, stopAngle);
  }
  
  topArc(p) {
    const midX = this.xPos + this.width / 2;
    const midY = this.yPos;

    const startAngle = 0;
    const stopAngle = p.PI;

    p.arc(midX, midY, this.width, this.height, startAngle, stopAngle);
  }
  
  botArc(p) {
    const midX = this.xPos + this.width / 2;
    const midY = this.yPos + this.height;

    const startAngle = p.PI;
    const stopAngle = p.PI * 2;
    
    p.arc(midX, midY, this.width, this.height, startAngle, stopAngle);
  }
  
  rightArc(p) {
    const midX = this.xPos + this.width;
    const midY = this.yPos + this.height / 2;

    const startAngle = p.PI / 2;
    const stopAngle = p.PI * 3 / 2;

    p.arc(midX, midY, this.width, this.height, startAngle, stopAngle);
  }
}
