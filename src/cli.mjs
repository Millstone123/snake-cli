#!/usr/bin/env node
import Game from './game.mjs';

console.clear();
console.log('🐍 SNAKE CLI v1.0.0');
console.log('===================\n');
console.log('Arrow keys to move');
console.log('Press CTRL+C to quit\n');

const game = new Game();
game.start();
