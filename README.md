# 🐦 Flappy Bird AI — NEAT-inspired Neuroevolution

A browser-based Flappy Bird clone where **100 birds evolve to play the game** using a Genetic Algorithm and Neural Networks — no libraries, no Python, no server. Just open `index.html`.

![Flappy Bird AI Demo](https://img.shields.io/badge/demo-browser--only-brightgreen?style=for-the-badge)
![Language](https://img.shields.io/badge/language-Vanilla%20JS-yellow?style=for-the-badge)
![License](https://img.shields.io/badge/license-MIT-blue?style=for-the-badge)

---

## ✨ Features

| Feature | Details |
|---|---|
| **Genetic Algorithm** | Elitism + Tournament Selection + Uniform Crossover |
| **Neural Network** | Fully-connected feedforward (5 → 6 → 1) with tanh/sigmoid |
| **Live NN Visualiser** | Draws the best bird's network with activation colours in real time |
| **Score History Chart** | Bar chart of best pipes per generation |
| **Simulation Speed** | Run at 1×, 5×, 10×, or 50× (fast-forward evolution) |
| **Zero dependencies** | Pure HTML + CSS + Vanilla JS, Canvas 2D only |

---

## 🚀 Quick Start

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/flappy-bird-ai.git
cd flappy-bird-ai

# Open in browser (no build step needed!)
open index.html       # macOS
xdg-open index.html   # Linux
start index.html      # Windows
```

Or serve it locally to avoid any browser CORS quirks:

```bash
# Python 3
python -m http.server 8080
# then visit http://localhost:8080
```

---

## 🧠 How It Works

### Neural Network

Each bird has a tiny feedforward neural network as its "brain":

```
Inputs (5)          Hidden (6)       Output (1)
──────────         ──────────       ──────────
birdY       ──┐
velocity    ──┤── [tanh] ──── [sigmoid] ──── > 0.5 → FLAP
distToPipe  ──┤
topGapY     ──┤
bottomGapY  ──┘
```

**Inputs** are normalised to `[−1, 1]`:
- `birdY` — vertical position on screen
- `velocity` — current vertical speed
- `distToPipe` — horizontal distance to the next pipe
- `topGapY` — top edge of the pipe gap
- `bottomGapY` — bottom edge of the pipe gap

**Output**: if sigmoid output > 0.5 → flap, otherwise do nothing.

### Genetic Algorithm

Each generation follows these steps:

```
1. All 100 birds fly until dead
2. Fitness = (pipes × 500) + framesAlive
3. Sort by fitness (descending)
4. Top 10% copied unchanged  ←── Elitism
5. Rest filled by:
     ├── Tournament selection (pick best of 5 random)
     ├── Uniform crossover   (75% of pairs)
     └── Gaussian mutation   (σ = 0.22)
6. New generation starts immediately
```

### Fitness Function

```
fitness = pipesPassed × 500 + framesAlive
```

This rewards both longevity (surviving longer) and skill (clearing more pipes).

---

## 📁 Project Structure

```
flappy-bird-ai/
├── index.html              # Entry point — layout & canvas elements
├── css/
│   └── style.css           # Neon-noir arcade theme (CSS variables)
├── js/
│   ├── config.js           # All tunable constants (physics, GA, NN)
│   ├── neuralNetwork.js    # Feedforward NN with mutate + crossover
│   ├── population.js       # GA population manager + evolution logic
│   ├── bird.js             # Bird physics, collision, drawing
│   ├── pipe.js             # Pipe + background + ground rendering
│   ├── visualizer.js       # NN diagram + score history chart
│   └── game.js             # Main loop, input normalisation, UI wiring
└── README.md
```

---

## ⚙️ Configuration

All constants live in `js/config.js`. Key parameters to experiment with:

```javascript
// Population
POPULATION_SIZE: 100     // more birds = slower per-gen but richer diversity
ELITE_PERCENT:   0.10    // fraction kept unchanged each generation

// Mutation
MUTATION_RATE:      0.80  // probability of perturbing each weight
MUTATION_STRENGTH:  0.22  // Gaussian σ — higher = more exploration
RANDOM_RESET_RATE:  0.08  // chance of full random weight reset

// Physics
GRAVITY:    0.45          // increase for harder game
PIPE_GAP:   155           // decrease for harder game
PIPE_SPEED: 3.0           // increase for harder game

// Fitness
FITNESS_PIPE_BONUS: 500   // reward per pipe cleared
```

---

## 🎮 Controls

| Key / Button | Action |
|---|---|
| **▶ START TRAINING** | Begin evolution from scratch |
| **↺ RESET** | Restart with a new random population |
| **1× / 5× / 10× / 50×** | Set simulation speed |
| `Enter` | Start training (keyboard) |
| `R` | Reset (keyboard) |

---

## 📈 Typical Learning Curve

| Generation | Expected Behaviour |
|---|---|
| 1–3 | Birds fall immediately or flap wildly |
| 4–8 | Some birds start clearing 1–3 pipes |
| 10–20 | Best birds consistently clear 10+ pipes |
| 30+ | Top birds often play indefinitely |

> **Tip:** Set speed to **10×** or **50×** to fast-forward early generations.

---

## 🔬 Algorithm Details

### Why NEAT-inspired and not pure NEAT?

This implementation uses fixed topology (no structural evolution) to keep the code simple and fast. The evolutionary operators (crossover, mutation, elitism) are inspired by NEAT but without speciation or structural genes.

### Why Genetic Algorithm over Reinforcement Learning (DQN)?

| Aspect | Genetic Algorithm (this project) | DQN |
|---|---|---|
| Parallelism | 100 agents at once | Usually 1 agent |
| Reward shaping | Not needed | Requires careful design |
| Fun to watch | ✅ Yes | Less visually obvious |
| Convergence | Fast for simple tasks | More sample-efficient |

---

## 🛠️ Extending the Project

Some ideas to take this further:

- **Structural NEAT** — allow the network topology to evolve (add/remove nodes and connections)
- **DQN mode** — add a toggle to switch from GA to a Q-learning agent using the Anthropic API
- **Save/Load genome** — `localStorage` serialisation of `nn.getWeights()` to persist best birds
- **Difficulty curve** — increase `PIPE_SPEED` or shrink `PIPE_GAP` after N generations
- **Multi-species** — colour-code bird clusters by genome similarity

---

## 📄 License

MIT — do whatever you like with this.

---

*Built with Vanilla JS, Canvas 2D, and a lot of evolution.*
