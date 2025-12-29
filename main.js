// Initialize variables for ball physics
const gravity = 2 // Gravity pulls balls downward
const bounceFactor = 0 // Energy retained after bouncing
const stackingThreshold = 1 // Minimum distance for balls to settle
const balls = []
const ballColors = ['#8e4ae7', '#000000']

// Initialize the Lottery Machine
function initializeLotteryMachine() {
  const clipper = document.querySelector('.clipper')
  const clipperWidth = clipper.offsetWidth
  console.log('clipperWidth', clipperWidth)
  clipper.innerHTML = '' // Clear previous balls
  const numberOfBalls = 20 // Total balls in the machine
  const machineRadius = clipperWidth / 2 // Radius of the circular container

  for (let i = 0; i < numberOfBalls; i++) {
    const ball = document.createElement('div')
    ball.classList.add('ball')
    ball.style.background = ballColors[i % ballColors.length]

    // Add ball physics properties
    balls.push({
      element: ball,
      x: Math.random() * 300, // Random starting X position
      y: Math.random() * 300, // Random starting Y position
      vx: 0, // Horizontal velocity
      vy: 0, // Vertical velocity
      radius: clipperWidth / 15 // Radius of the ball
    })

    // Add each ball to the machine
    clipper.appendChild(ball)
  }

  simulatePhysics(machineRadius)
}

// Simulate Ball Physics with Curved Wall Collision
function simulatePhysics(machineRadius) {
  console.log('machineRadius', machineRadius)
  const machineCenter = { x: machineRadius, y: machineRadius } // Center of the circular container

  function update() {
    balls.forEach((ball, i) => {
      // Apply gravity
      ball.vy += gravity

      // Update position
      ball.x += ball.vx
      ball.y += ball.vy

      // Handle collisions with circular walls
      const dx = ball.x + ball.radius - machineCenter.x
      const dy = ball.y + ball.radius - machineCenter.y
      const distance = Math.sqrt(dx * dx + dy * dy)

      if (distance + ball.radius > machineRadius) {
        // Resolve collision with circular wall
        const angle = Math.atan2(dy, dx)
        const overlap = distance + ball.radius - machineRadius

        ball.x -= Math.cos(angle) * overlap
        ball.y -= Math.sin(angle) * overlap

        // Reverse velocity
        ball.vx *= bounceFactor
        ball.vy *= bounceFactor
      }

      // Handle collisions with other balls
      balls.forEach((otherBall, j) => {
        if (i !== j) {
          const dx = ball.x - otherBall.x
          const dy = ball.y - otherBall.y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < ball.radius * 2) {
            // Resolve overlap
            const overlap = ball.radius * 2 - distance
            const angle = Math.atan2(dy, dx)

            ball.x += (Math.cos(angle) * overlap) / 2
            ball.y += (Math.sin(angle) * overlap) / 2
            otherBall.x -= (Math.cos(angle) * overlap) / 2
            otherBall.y -= (Math.sin(angle) * overlap) / 2

            // Stop balls from moving once stacked
            ball.vx = 0
            ball.vy = 0
            otherBall.vx = 0
            otherBall.vy = 0
          }
        }
      })

      // Update the ball's position in DOM
      ball.element.style.left = `${ball.x}px`
      ball.element.style.top = `${ball.y}px`
    })

    requestAnimationFrame(update) // Keep updating for smooth animation
  }

  update()
}

function revealBall() {
  const animationContainer = document.getElementById('winning-animation')
  animationContainer.classList.add('active')

  setTimeout(() => {
    const prize = animationContainer.querySelector('.prize')
    animationContainer.classList.add('active')

    balls.forEach((ball) => ball.element.classList.remove('shaking'))
    revealBall()
  }, 2000) // Shaking lasts for 3 seconds
}

function showWinningAnimation() {
  // Get the winning animation container
  const animationContainer = document.getElementById('winning-animation')
  const winningBall = animationContainer.querySelector('.winning-ball')

  // Add the "active" class to trigger the animation
  animationContainer.classList.add('active')
}

// Trigger Shaking Animation
function startShaking() {
  console.log('balls', balls)
  balls.forEach((ball, i) =>
    ball.element.classList.add('shaking', i % 2 === 0 ? 'even' : 'odd')
  )
  setTimeout(() => {
    balls.forEach((ball) => ball.element.classList.remove('shaking'))
    revealBall()
  }, 2000) // Shaking lasts for 3 seconds
}

// Spin Button Event Listener
document.getElementById('switch').addEventListener('click', () => {
  startShaking()
  const switcher = document.querySelector('#switch')
  switcher.classList.add('active')
})

document.addEventListener(
  'DOMContentLoaded',
  () => {
    initializeLotteryMachine()
  },
  false
)
