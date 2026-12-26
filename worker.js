// Thinking happens here, so the board never freezes.
import { think } from './logic.js';
onmessage = (e) => postMessage(think(e.data.p, e.data.who));
