class Pipe {
  constructor(x) {
    this.x = x;
    this.width = CONFIG.PIPE_WIDTH;
    this.gapHeight = CONFIG.PIPE_GAP;
    this.gapY = 50 + Math.random() * (CONFIG.HEIGHT - CONFIG.GROUND_HEIGHT - this.gapHeight - 100);
    this.passed = false;
  }

  update() {
    this.x -= CONFIG.PIPE_SPEED;
  }

  draw(ctx) {
    ctx.fillStyle = '#2ecc71';
    ctx.fillRect(this.x, 0, this.width, this.gapY);
    ctx.fillRect(this.x, this.gapY + this.gapHeight, this.width, CONFIG.HEIGHT - CONFIG.GROUND_HEIGHT - (this.gapY + this.gapHeight));

    ctx.fillStyle = '#27ae60';
    ctx.fillRect(this.x - 3, 0, this.width + 6, 20);
    ctx.fillRect(this.x - 3, this.gapY + this.gapHeight - 20, this.width + 6, 20);
  }

  collidesWithBird(bird) {
    const birdLeft = bird.x - bird.radius;
    const birdRight = bird.x + bird.radius;
    const birdTop = bird.y - bird.radius;
    const birdBottom = bird.y + bird.radius;

    const horizontalHit = birdRight > this.x && birdLeft < this.x + this.width;
    const verticalHit = birdTop < this.gapY || birdBottom > this.gapY + this.gapHeight;

    return horizontalHit && verticalHit;
  }

  get isOffscreen() {
    return this.x + this.width < 0;
  }
}

window.Pipe = Pipe;
