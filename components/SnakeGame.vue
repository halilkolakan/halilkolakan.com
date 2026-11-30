<template>
  <div id="console">
    <!-- bolts -->
    <img id="corner" src="/icons/console/bolt-up-left.svg" alt="" class="absolute top-2 left-2 opacity-70" />
    <img id="corner" src="/icons/console/bolt-up-right.svg" alt="" class="absolute top-2 right-2 opacity-70" />
    <img id="corner" src="/icons/console/bolt-down-left.svg" alt="" class="absolute bottom-2 left-2 opacity-70" />
    <img id="corner" src="/icons/console/bolt-down-right.svg" alt="" class="absolute bottom-2 right-2 opacity-70" />

    <!-- Game Screen -->
    <div id="game-screen" ref="gameScreen"></div>

    <button id="start-button" class="font-fira_retina" @click="startGame">{{ text.game.start }}</button>

    <!-- Game Over -->
    <div id="game-over" class="hidden">
      <span class="font-fira_retina text-greenfy bg-bluefy-dark h-12 flex items-center justify-center">
        {{ text.game.over }}
      </span>
      <button
        class="font-fira_retina text-menu-text text-sm flex items-center justify-center w-full py-6 hover:text-white"
        @click="startAgain"
      >
        {{ text.game.again }}
      </button>
    </div>

    <div id="congrats" class="hidden">
      <span class="font-fira_retina text-greenfy bg-bluefy-dark h-12 flex items-center justify-center">
        {{ text.game.win }}
      </span>
      <button
        class="font-fira_retina text-menu-text text-sm flex items-center justify-center w-full py-6 hover:text-white"
        @click="startAgain"
      >
        {{ text.game.again }}
      </button>
    </div>

    <div id="console-menu" class="h-full flex flex-col items-end justify-between">
      <div>
        <div id="instructions" class="font-fira_retina text-sm text-white">
          <p>{{ text.game.useKeyboard }}</p>
          <p>{{ text.game.arrowsToPlay }}</p>

          <div id="buttons" class="w-full flex flex-col items-center gap-1 pt-5">
            <button id="console-button" class="button-up" type="button" @click="move('up')">
              <img src="/icons/console/arrow-button.svg" alt="move up" />
            </button>

            <div class="grid grid-cols-3 gap-1">
              <button id="console-button" class="button-left" type="button" @click="move('left')">
                <img src="/icons/console/arrow-button.svg" alt="move left" class="-rotate-90" />
              </button>

              <button id="console-button" class="button-down" type="button" @click="move('down')">
                <img src="/icons/console/arrow-button.svg" alt="move down" class="rotate-180" />
              </button>

              <button id="console-button" class="button-right" type="button" @click="move('right')">
                <img src="/icons/console/arrow-button.svg" alt="move right" class="rotate-90" />
              </button>
            </div>
          </div>
        </div>

        <!-- score board -->
        <div id="score-board" class="w-full flex flex-col pl-5">
          <p class="font-fira_retina text-white pt-5">{{ text.game.foodLeft }}</p>

          <div id="score" class="grid grid-cols-5 gap-5 justify-items-center pt-5 w-fit">
            <div v-for="n in 10" :key="n" class="food"></div>
          </div>
        </div>
      </div>

      <!-- skip -->
      <NuxtLink id="skip-btn" to="/about-me" class="font-fira_retina flex hover:bg-white/20">
        {{ text.game.skip }}
      </NuxtLink>
    </div>
  </div>
</template>

<script>
export default {
  setup() {
    const { text } = usePortfolio()
    return { text }
  },
  data() {
    return {
      score: 0,
      gameInterval: null,
      gameStarted: false,
      gameOver: false,
      food: { x: 10, y: 5 },
      snake: [
        { x: 10, y: 12 }, { x: 10, y: 13 }, { x: 10, y: 14 }, { x: 10, y: 15 },
        { x: 10, y: 16 }, { x: 10, y: 17 }, { x: 10, y: 18 }, { x: 11, y: 18 },
        { x: 12, y: 18 }, { x: 13, y: 18 }, { x: 14, y: 18 }, { x: 15, y: 18 },
        { x: 15, y: 19 }, { x: 15, y: 20 }, { x: 15, y: 21 }, { x: 15, y: 22 },
        { x: 15, y: 23 }, { x: 15, y: 24 },
      ],
      direction: 'up',
    }
  },
  methods: {
    startGame() {
      const btn = document.getElementById('start-button')
      if (btn) btn.style.display = 'none'
      this.gameStarted = true
      this.gameInterval = setInterval(this.moveSnake, 60)
    },
    generateNewFood() {
      let newFood
      do {
        newFood = {
          x: Math.floor(Math.random() * 24),
          y: Math.floor(Math.random() * 40),
        }
      } while (this.snake.some((segment) => segment.x === newFood.x && segment.y === newFood.y))
      return newFood
    },
    startAgain() {
      const btn = document.getElementById('start-button')
      const over = document.getElementById('game-over')
      const congrats = document.getElementById('congrats')
      if (btn) btn.style.display = 'block'
      if (over) over.style.display = 'none'
      if (congrats) congrats.style.display = 'none'

      this.gameStarted = false
      this.gameOver = false
      this.restartScore()
      this.food = { x: 10, y: 5 }
      this.snake = [
        { x: 10, y: 12 }, { x: 10, y: 13 }, { x: 10, y: 14 }, { x: 10, y: 15 },
        { x: 10, y: 16 }, { x: 10, y: 17 }, { x: 10, y: 18 }, { x: 11, y: 18 },
        { x: 12, y: 18 }, { x: 13, y: 18 }, { x: 14, y: 18 }, { x: 15, y: 18 },
        { x: 15, y: 19 }, { x: 15, y: 20 }, { x: 15, y: 21 }, { x: 15, y: 22 },
        { x: 15, y: 23 }, { x: 15, y: 24 },
      ]
      this.direction = 'up'
      clearInterval(this.gameInterval)
      this.render()
    },
    moveSnake() {
      let newX = this.snake[0].x
      let newY = this.snake[0].y
      if (this.direction === 'up') newY--
      else if (this.direction === 'down') newY++
      else if (this.direction === 'left') newX--
      else if (this.direction === 'right') newX++

      if (
        newX >= 0 &&
        newX < 24 &&
        newY >= 0 &&
        newY < 40 &&
        !this.snake.find((c) => c.x === newX && c.y === newY)
      ) {
        this.snake.unshift({ x: newX, y: newY })
        if (newX === this.food.x && newY === this.food.y) {
          this.score++
          const scoreFoods = document.getElementsByClassName('food')
          if (scoreFoods[this.score - 1]) scoreFoods[this.score - 1].style.opacity = 1
          if (this.score === 10) {
            this.food = { x: null, y: null }
            clearInterval(this.gameInterval)
            const congrats = document.getElementById('congrats')
            if (congrats) congrats.style.display = 'block'
            this.gameOver = true
            this.gameStarted = false
          } else {
            this.food = this.generateNewFood()
          }
        } else {
          this.snake.pop()
        }
      } else {
        clearInterval(this.gameInterval)
        const over = document.getElementById('game-over')
        if (over) over.style.display = 'block'
        this.gameStarted = false
        this.gameOver = true
      }
      this.render()
    },
    render() {
      const gameScreen = this.$refs.gameScreen
      if (!gameScreen) return
      gameScreen.innerHTML = ''
      const cellSize = window.innerWidth > 1536 ? '10px' : '8px'

      for (let i = 0; i < 40; i++) {
        for (let j = 0; j < 24; j++) {
          const cell = document.createElement('div')
          cell.classList.add('cell', 'black')
          cell.style.width = cellSize
          cell.style.height = cellSize
          cell.style.display = 'flex'
          cell.style.flexShrink = '0'

          const snakeCell = this.snake.find((c) => c.x === j && c.y === i)
          if (snakeCell) {
            cell.style.backgroundColor = '#43D9AD'
            cell.style.opacity = String(1 - this.snake.indexOf(snakeCell) / this.snake.length)
            if (this.snake.indexOf(snakeCell) === 0) {
              const r = '5px'
              if (this.direction === 'up') { cell.style.borderTopLeftRadius = r; cell.style.borderTopRightRadius = r }
              if (this.direction === 'down') { cell.style.borderBottomLeftRadius = r; cell.style.borderBottomRightRadius = r }
              if (this.direction === 'left') { cell.style.borderTopLeftRadius = r; cell.style.borderBottomLeftRadius = r }
              if (this.direction === 'right') { cell.style.borderTopRightRadius = r; cell.style.borderBottomRightRadius = r }
            }
          }
          if (j === this.food.x && i === this.food.y && !snakeCell) {
            cell.style.backgroundColor = '#43D9AD'
            cell.style.borderRadius = '50%'
            cell.style.boxShadow = '0 0 10px #43D9AD'
          }
          gameScreen.appendChild(cell)
        }
      }
    },
    restartScore() {
      this.score = 0
      const scoreFoods = document.getElementsByClassName('food')
      for (let i = 0; i < scoreFoods.length; i++) {
        scoreFoods[i].style.opacity = 0.3
      }
    },
    move(direction) {
      if (direction === 'up' && this.direction !== 'down') this.direction = 'up'
      if (direction === 'down' && this.direction !== 'up') this.direction = 'down'
      if (direction === 'left' && this.direction !== 'right') this.direction = 'left'
      if (direction === 'right' && this.direction !== 'left') this.direction = 'right'
    },
    onKeyDown(event) {
      if (this.gameStarted) {
        if (event.key === 'ArrowLeft') this.move('left')
        if (event.key === 'ArrowUp') this.move('up')
        if (event.key === 'ArrowRight') this.move('right')
        if (event.key === 'ArrowDown') this.move('down')
      } else if (event.code === 'Space') {
        if (this.gameOver) this.startAgain()
        else this.startGame()
      }
    },
  },
  mounted() {
    document.addEventListener('keydown', this.onKeyDown)
    window.addEventListener('resize', this.render)
    this.render()
  },
  beforeUnmount() {
    clearInterval(this.gameInterval)
    document.removeEventListener('keydown', this.onKeyDown)
    window.removeEventListener('resize', this.render)
  },
}
</script>

<style scoped>
#console {
  width: 510px;
  height: 465px;
  border: 1px solid #0C1616;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: linear-gradient(to bottom, rgba(35, 123, 109, 0.9), rgba(67, 217, 173, 0.13));
  border-radius: 10px;
  padding: 28px;
  position: relative;
}

#game-screen {
  width: 240px;
  height: 400px;
  border-radius: 10px;
  background-color: rgba(1, 22, 39, 0.84);
  display: flex;
  flex-wrap: wrap;
  box-shadow: inset 0 0 10px #00000071;
}

#start-button {
  padding-inline: 14px;
  padding-block: 8px;
  border-radius: 10px;
  border: 1px solid black;
  background-color: #FEA55F;
  color: black;
  cursor: pointer;
  position: absolute;
  bottom: 20%;
  left: 15%;
  font-size: 0.85rem;
}

#start-button:hover {
  background-color: rgb(255, 178, 119);
}

#console-menu {
  height: 400px;
}

#console-button {
  background-color: #010C15;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 50px;
  height: 30px;
}

#console-button:hover {
  background-color: #010c15d8;
  box-shadow: #43D9AD 0 0 10px;
}

#instructions {
  background-color: rgba(1, 20, 35, 0.19);
  border-radius: 7px;
  padding: 10px;
}

.food {
  background-color: #43D9AD;
  border-radius: 50%;
  box-shadow: 0 0 10px #43D9AD;
  width: 8px;
  height: 8px;
  opacity: 0.3;
}

#game-over,
#congrats {
  position: absolute;
  bottom: 12%;
  color: #43D9AD;
  width: 240px;
}

#corner {
  width: 22px;
  height: 22px;
}

#skip-btn {
  font-size: 13px;
  color: white;
  padding-inline: 16px;
  padding-block: 8px;
  border: 1.5px solid white;
  border-radius: 0.5rem;
}

@media (min-width: 1024px) and (max-width: 1536px) {
  #game-screen {
    width: 192px;
    height: 320px;
  }

  #console {
    width: 410px;
    height: 370px;
    padding: 22px;
  }

  #start-button {
    padding-inline: 12px;
    padding-block: 6px;
    border-radius: 8px;
    bottom: 20%;
    left: 14%;
    font-size: 0.75rem;
  }

  #console-menu {
    height: 320px;
  }

  #instructions,
  #score-board {
    font-size: 12px;
  }

  #console-button {
    width: 40px;
    height: 25px;
    border-radius: 6px;
  }

  .food {
    width: 6px;
    height: 6px;
  }

  #game-over,
  #congrats {
    width: 192px;
  }

  #skip-btn {
    font-size: 12px;
    padding-inline: 12px;
    padding-block: 6px;
  }
}
</style>
