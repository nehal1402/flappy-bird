class Visualizer {
  constructor() {
    this.history = [];
  }

  record(score) {
    this.history.push(score);
    if (this.history.length > 18) {
      this.history.shift();
    }
  }

  draw(population) {
    this.drawNeuralNet(population.bestBird);
    this.drawScoreChart(this.history);
  }

  drawNeuralNet(bird) {
    const canvas = document.getElementById('nnCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const nodes = [
      { x: 40, y: 50 },
      { x: 40, y: 110 },
      { x: 40, y: 170 },
      { x: 40, y: 230 },
      { x: 280, y: 140 }
    ];

    ctx.strokeStyle = 'rgba(255,255,255,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(nodes[0].x, nodes[0].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.moveTo(nodes[1].x, nodes[1].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.moveTo(nodes[2].x, nodes[2].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.moveTo(nodes[3].x, nodes[3].y);
    ctx.lineTo(nodes[4].x, nodes[4].y);
    ctx.stroke();

    nodes.forEach((node, index) => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, 10, 0, Math.PI * 2);
      ctx.fillStyle = index === 4 ? '#ffe600' : '#00f5d4';
      ctx.fill();
    });

    ctx.fillStyle = '#cfd0e4';
    ctx.font = '12px JetBrains Mono';
    ctx.fillText('Inputs', 18, 24);
    ctx.fillText('Output', 250, 24);

    if (bird) {
      ctx.fillStyle = '#ff2d6b';
      ctx.font = 'bold 12px JetBrains Mono';
      ctx.fillText(`Best bird: ${bird.score}`, 24, 260);
    }
  }

  drawScoreChart(history) {
    const canvas = document.getElementById('chartCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0f1021';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (!history.length) {
      ctx.fillStyle = '#7070a0';
      ctx.font = '12px JetBrains Mono';
      ctx.fillText('No history yet', 22, 74);
      return;
    }

    const maxValue = Math.max(...history, 1);
    const width = (canvas.width - 30) / history.length;

    history.forEach((value, index) => {
      const barHeight = (value / maxValue) * 90;
      const x = 15 + index * width;
      const y = 120 - barHeight;
      ctx.fillStyle = '#00f5d4';
      ctx.fillRect(x, y, Math.max(width - 6, 4), barHeight);
    });
  }
}

window.Visualizer = Visualizer;
