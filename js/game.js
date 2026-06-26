class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.overlay = document.getElementById('game-overlay');
    this.startButton = document.getElementById('startBtn');
    this.resetButton = document.getElementById('resetBtn');
    this.population = new Population();
    this.pipes = [];
    this.spawnTimer = 0;
    this.score = 0;
    this.bestEver = 0;
    this.running = false;
    this.speed = 1;
    this.lastTime = 0;
    this.visualizer = new Visualizer();
    this._bindEvents();
    this.updateStats();
    this.render();
  }

  _bindEvents() {
    this.startButton.addEventListener('click', () => this.start());
    this.resetButton.addEventListener('click', () => this.reset());

    document.querySelectorAll('.speed-btn').forEach((button) => {
      button.addEventListener('click', () => this.setSpeed(Number(button.dataset.speed)));
    });

    window.addEventListener('keydown', (event) => {
      if (event.code === 'Space' || event.code === 'ArrowUp' || event.code === 'KeyW') {
        event.preventDefault();
        this.flap();
      }

      if (event.code === 'Enter') {
        event.preventDefault();
        this.start();
      }

      if (event.code === 'KeyR') {
        event.preventDefault();
        this.reset();
      }
    });
  }

  start() {
    if (this.running) {
      return;
    }

    this.running = true;
    this.overlay.classList.add('hidden');
    this.lastTime = performance.now();
    this.loop(performance.now());
  }

  reset() {
    this.population.reset();
    this.pipes = [];
    this.spawnTimer = 0;
    this.score = 0;
    this.running = false;
    this.overlay.classList.remove('hidden');
    this.updateStats();
    this.render();
  }

  setSpeed(value) {
    this.speed = value;
    document.querySelectorAll('.speed-btn').forEach((button) => {
      button.classList.toggle('active', Number(button.dataset.speed) === value);
    });
  }

  flap() {
    if (!this.running) {
      return;
    }

    this.population.birds.forEach((bird) => {
      if (bird.alive) {
        bird.flap();
      }
    });
  }

  loop(now) {
    if (!this.running) {
      return;
    }

    const deltaMs = now - this.lastTime;
    this.lastTime = now;
    this.update(deltaMs * this.speed);
    this.render();
    requestAnimationFrame((time) => this.loop(time));
  }

  update(deltaMs) {
    this.spawnTimer += deltaMs;
    if (this.spawnTimer > CONFIG.PIPE_SPAWN_INTERVAL) {
      this.pipes.push(new Pipe(CONFIG.WIDTH));
      this.spawnTimer = 0;
      if (this.pipes.length > CONFIG.MAX_PIPE_COUNT) {
        this.pipes.shift();
      }
    }

    this.pipes.forEach((pipe) => pipe.update());
    this.population.update(this.pipes);

    this.pipes.forEach((pipe) => {
      this.population.birds.forEach((bird) => {
        if (bird.alive && pipe.collidesWithBird(bird)) {
          bird.alive = false;
        }
      });
    });

    this.pipes = this.pipes.filter((pipe) => !pipe.isOffscreen);

    const currentBest = this.population.bestScore;
    this.score = Math.max(this.score, currentBest);
    this.bestEver = Math.max(this.bestEver, this.score);

    if (this.population.isFinished()) {
      this.visualizer.record(this.bestEver);
      this.population.nextGeneration();
      this.pipes = [];
      this.spawnTimer = 0;
      this.score = 0;
    }

    this.updateStats();
  }

  updateStats() {
    document.getElementById('stat-generation').textContent = this.population.generation;
    document.getElementById('stat-alive').textContent = this.population.aliveCount;
    document.getElementById('stat-pipes').textContent = this.bestEver;
    document.getElementById('stat-alltime').textContent = this.bestEver;
    document.getElementById('nn-badge').textContent = this.running ? 'TRAINING' : 'IDLE';
    this.visualizer.draw(this.population);
  }

  render() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    const skyGradient = this.ctx.createLinearGradient(0, 0, 0, CONFIG.HEIGHT);
    skyGradient.addColorStop(0, '#0b1028');
    skyGradient.addColorStop(1, '#1b2445');
    this.ctx.fillStyle = skyGradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    this.ctx.fillStyle = '#ffd166';
    this.ctx.beginPath();
    this.ctx.arc(320, 90, 38, 0, Math.PI * 2);
    this.ctx.fill();

    this.pipes.forEach((pipe) => pipe.draw(this.ctx));

    this.ctx.fillStyle = '#8b5a2b';
    this.ctx.fillRect(0, CONFIG.HEIGHT - CONFIG.GROUND_HEIGHT, this.canvas.width, CONFIG.GROUND_HEIGHT);
    this.ctx.fillStyle = '#4caf50';
    this.ctx.fillRect(0, CONFIG.HEIGHT - CONFIG.GROUND_HEIGHT, this.canvas.width, 10);

    this.population.birds.forEach((bird) => {
      if (bird.alive) {
        bird.draw(this.ctx);
      }
    });

    this.ctx.fillStyle = '#fff';
    this.ctx.font = 'bold 18px JetBrains Mono';
    this.ctx.fillText(`Score: ${this.score}`, 16, 28);
    this.ctx.fillText(`Speed: ${this.speed}×`, 300, 28);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.game = new Game();
});
