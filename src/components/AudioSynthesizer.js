// Simple Web Audio API Romantic Ambient Melody Synthesizer
let audioCtx = null;
let isPlaying = false;
let timeoutId = null;

const romanticNotes = [
  261.63, // C4
  329.63, // E4
  392.00, // G4
  493.88, // B4
  523.25, // C5
  659.25, // E5
  783.99, // G5
];

export function toggleRomanticAudio(onStateChange) {
  if (isPlaying) {
    stopAudio();
    if (onStateChange) onStateChange(false);
  } else {
    startAudio();
    if (onStateChange) onStateChange(true);
  }
}

export function startAudio() {
  if (isPlaying) return;
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  isPlaying = true;
  playNextNote(0);
}

export function stopAudio() {
  isPlaying = false;
  if (timeoutId) {
    clearTimeout(timeoutId);
    timeoutId = null;
  }
}

function playNextNote(index) {
  if (!isPlaying || !audioCtx) return;

  const freq = romanticNotes[index % romanticNotes.length];
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

  gain.gain.setValueAtTime(0.001, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.12, audioCtx.currentTime + 0.3);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 2.2);

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 2.3);

  const delay = [600, 800, 1200, 700, 900][index % 5];
  timeoutId = setTimeout(() => {
    playNextNote(index + 1);
  }, delay);
}
