class Population {
  constructor(size = CONFIG.POPULATION_SIZE) {
    this.size = size;
    this.birds = Array.from({ length: size }, () => new Bird());
    this.generation = CONFIG.STARTING_GENERATION;
    this.bestScore = 0;
    this.bestBird = this.birds[0];
    this.aliveCount = size;
  }

  reset() {
    this.birds = Array.from({ length: this.size }, () => new Bird());
    this.generation = CONFIG.STARTING_GENERATION;
    this.bestScore = 0;
    this.bestBird = this.birds[0];
    this.aliveCount = this.size;
  }

  update(pipes) {
    let aliveCount = 0;
    let bestScore = 0;
    let bestBird = null;

    this.birds.forEach((bird) => {
      if (!bird.alive) {
        return;
      }

      bird.update(pipes);
      if (bird.alive) {
        aliveCount += 1;
      }

      if (bird.score > bestScore) {
        bestScore = bird.score;
        bestBird = bird;
      }
    });

    this.aliveCount = aliveCount;
    this.bestScore = Math.max(this.bestScore, bestScore);
    if (bestBird) {
      this.bestBird = bestBird;
    }
  }

  isFinished() {
    return this.aliveCount === 0;
  }

  nextGeneration() {
    const sorted = [...this.birds].sort((a, b) => b.score - a.score);
    const eliteCount = Math.max(2, Math.floor(this.size * 0.2));
    const elite = sorted.slice(0, eliteCount);
    const nextBrains = elite.map((bird) => bird.brain.clone());

    while (nextBrains.length < this.size) {
      const parentA = elite[Math.floor(Math.random() * elite.length)];
      const parentB = elite[Math.floor(Math.random() * elite.length)];
      const child = this.crossover(parentA.brain, parentB.brain);
      child.mutate();
      nextBrains.push(child);
    }

    this.birds = nextBrains.map((brain) => new Bird(CONFIG.BIRD_X, CONFIG.BIRD_START_Y, brain));
    this.generation += 1;
    this.aliveCount = this.size;
    this.bestBird = this.birds[0];
  }

  crossover(a, b) {
    const child = new NeuralNetwork(a.inputSize, a.hiddenSize, a.outputSize);
    const parentA = Math.random() > 0.5 ? a : b;
    const parentB = parentA === a ? b : a;

    child.weights1 = parentA.weights1.map((row, rowIndex) =>
      row.map((value, colIndex) => (Math.random() > 0.5 ? value : parentB.weights1[rowIndex][colIndex]))
    );
    child.weights2 = parentA.weights2.map((row, rowIndex) =>
      row.map((value, colIndex) => (Math.random() > 0.5 ? value : parentB.weights2[rowIndex][colIndex]))
    );

    return child;
  }
}

window.Population = Population;
