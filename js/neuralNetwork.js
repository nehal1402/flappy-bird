class NeuralNetwork {
  constructor(inputSize = 5, hiddenSize = 6, outputSize = 1) {
    this.inputSize = inputSize;
    this.hiddenSize = hiddenSize;
    this.outputSize = outputSize;
    this.weights1 = Array.from({ length: hiddenSize }, () =>
      Array.from({ length: inputSize }, () => (Math.random() * 2 - 1) * 0.5)
    );
    this.weights2 = Array.from({ length: outputSize }, () =>
      Array.from({ length: hiddenSize }, () => (Math.random() * 2 - 1) * 0.5)
    );
  }

  predict(inputs) {
    const hidden = this.weights1.map((weights) => {
      const sum = weights.reduce((acc, weight, index) => acc + weight * inputs[index], 0);
      return Math.tanh(sum);
    });

    const raw = this.weights2[0].reduce((acc, weight, index) => acc + weight * hidden[index], 0);
    return [1 / (1 + Math.exp(-raw))];
  }

  mutate() {
    this.weights1 = this.weights1.map((row) =>
      row.map((value) => {
        if (Math.random() < CONFIG.MUTATION_RATE) {
          return value + (Math.random() - 0.5) * 0.3;
        }
        return value;
      })
    );

    this.weights2 = this.weights2.map((row) =>
      row.map((value) => {
        if (Math.random() < CONFIG.MUTATION_RATE) {
          return value + (Math.random() - 0.5) * 0.3;
        }
        return value;
      })
    );
  }

  clone() {
    const clone = new NeuralNetwork(this.inputSize, this.hiddenSize, this.outputSize);
    clone.weights1 = this.weights1.map((row) => [...row]);
    clone.weights2 = this.weights2.map((row) => [...row]);
    return clone;
  }
}

window.NeuralNetwork = NeuralNetwork;
