class Bird {
  constructor(x = CONFIG.BIRD_X, y = CONFIG.BIRD_START_Y, brain = null) {
    this.x = x;
    this.y = y;
    this.velocity = 0;
    this.radius = CONFIG.BIRD_RADIUS;
    this.score = 0;
    this.alive = true;
    this.brain = brain || new NeuralNetwork();
    this.color = `hsl(${Math.random() * 360}, 75%, 60%)`;
  }

  flap() {
    this.velocity = CONFIG.FLAP_FORCE;
  }

  think(pipes) {
    const nextPipe = pipes.find((pipe) => pipe.x + pipe.width > this.x) || pipes[0];
    if (!nextPipe) {
      return false;
    }

    const inputs = [
      this.y / CONFIG.HEIGHT,
      this.velocity / 8,
      (nextPipe.x - this.x) / CONFIG.WIDTH,
      (nextPipe.gapY + CONFIG.PIPE_GAP / 2) / CONFIG.HEIGHT,
      (this.y - (nextPipe.gapY + CONFIG.PIPE_GAP / 2)) / CONFIG.HEIGHT
    ];

    const [decision] = this.brain.predict(inputs);
    return decision > 0.55;
  }

  update(pipes) {
    if (!this.alive) {
      return;
    }

    if (this.think(pipes)) {
      this.flap();
    }

    this.velocity += CONFIG.GRAVITY;
    this.y += this.velocity;
    this.score += 1;

    if (this.y - this.radius <= 0 || this.y + this.radius >= CONFIG.HEIGHT - CONFIG.GROUND_HEIGHT) {
      this.alive = false;
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.fillStyle = this.color;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(4, -2, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}

window.Bird = Bird;
