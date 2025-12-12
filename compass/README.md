# 🧭 Compass Direction Game

A 3D web-based game built with Three.js where two players take turns guessing compass directions on a traditional mariner's compass with 32 cardinal directions.

## Features

- **32 Compass Directions**: Full "Boxing the Compass" system with all cardinal, intercardinal, secondary intercardinal, and tertiary points
- **3D Visualization**: Interactive Three.js compass that you can rotate and zoom
- **Turn-Based Gameplay**: Two players alternate turns
- **Hidden Directions**: All direction labels are hidden (shown as "?") until clicked
- **Scoring System**: 
  - Base points: 100 per correct answer
  - Speed bonus: Up to 2x multiplier based on how quickly you answer
- **Visual Feedback**:
  - Green animation and scale-up for correct answers
  - Red animation and scale-up for incorrect answers
- **Timer**: 10-second countdown per turn with visual warning when time is running out
- **Player Indicators**: Clear visual indication of whose turn it is

## How to Play

1. Open `index.html` in a modern web browser (Chrome, Firefox, Safari, or Edge)
2. The game will randomly select a target compass direction
3. Click on the compass direction you think matches the target
4. The clicked direction will be revealed
5. If correct: You earn points (more for faster answers) and it's the next player's turn
6. If incorrect: It's the next player's turn
7. Players take turns until someone reaches their desired score

## Compass Directions

The game uses all 32 traditional mariner's compass points:
- **Cardinal**: N, E, S, W
- **Intercardinal**: NE, SE, SW, NW
- **Secondary Intercardinal**: NNE, ENE, ESE, SSE, SSW, WSW, WNW, NNW
- **Tertiary**: NbE, NEbN, NEbE, EbN, EbS, SEbE, SEbS, SbE, SbW, SWbS, SWbW, WbS, WbN, NWbW, NWbN, NbW

## Controls

- **Mouse Drag**: Rotate the compass view
- **Mouse Wheel**: Zoom in/out
- **Click**: Select a compass direction

## Technical Details

- Built with Three.js for 3D rendering
- Uses ES6 modules with import maps
- No build step required - runs directly in the browser
- Responsive design that works on desktop and tablet devices

## Browser Requirements

- Modern browser with ES6 module support
- WebGL support for Three.js rendering

Enjoy the game! 🎮

