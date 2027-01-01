/* 소리: 전부 즉석 합성. 클릭 이후에만 켜진다. */
'use strict';
const Snd = (() => {
  let ac, out, nb, loops = {}, on = true;
  const boot = () => { if (!on) return false; try { if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = .55; out.connect(ac.destination); nb = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } if (ac.state === 'suspended') ac.resume(); return true; } catch { return false; } };
  const tone = (f, t, v, type = 'sine', dt = 0, f2) => { const T = ac.currentTime + dt, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, T); if (f2) o.frequency.exponentialRampToValueAtTime(f2, T + t); g.gain.setValueAtTime(0, T); g.gain.linearRampToValueAtTime(v, T + .004); g.gain.exponentialRampToValueAtTime(.0001, T + t); o.connect(g).connect(out); o.start(T); o.stop(T + t + .02); };
  const puff = (t, v, type, f, q = 1, dt = 0) => { const T = ac.currentTime + dt, s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.setValueAtTime(v, T); g.gain.exponentialRampToValueAtTime(.0001, T + t); s.connect(b).connect(g).connect(out); s.start(T, Math.random()); s.stop(T + t + .02); };
  const F = {
    place() { const k = .94 + Math.random() * .14; tone(2150 * k, .09, .10); tone(3420 * k, .05, .05); puff(.06, .22, 'lowpass', 700); tone(170, .08, .2, 'sine', 0, 110); },
    lift() { puff(.07, .12, 'bandpass', 1800, 2); }, turn() { tone(1250, .05, .07, 'triangle'); },
    mallet() { tone(150, .13, .42, 'sine', 0, 72); puff(.05, .16, 'lowpass', 520); tone(1700, .05, .04); },
    flush() { tone(1318, .16, .07, 'triangle'); tone(1760, .2, .06, 'triangle', .06); },
    crack() { puff(.05, .34, 'highpass', 2600); tone(900 + Math.random() * 500, .05, .08, 'square', 0, 300); tone(210, .06, .2, 'sine', 0, 120); },
    smash() { puff(.16, .36, 'bandpass', 2400, .8); for (let i = 0; i < 4; i++) tone(1700 + Math.random() * 2600, .07, .05, 'triangle', .02 + i * .035); tone(130, .12, .3, 'sine', 0, 70); },
    rinse() { for (let i = 0; i < 7; i++) tone(380 + Math.random() * 700, .09, .06, 'sine', i * .06, 900 + Math.random() * 500); puff(.5, .16, 'bandpass', 900, .7); },
    peel() { puff(.14, .34, 'highpass', 1500); puff(.25, .14, 'bandpass', 3200, .8, .05); }, coin() { tone(1568, .1, .08, 'triangle'); tone(2093, .22, .08, 'triangle', .07); },
    step() { [523, 659, 784].forEach((f, i) => tone(f, .28, .09, 'triangle', i * .08)); }, tap() { tone(640, .05, .06, 'triangle'); }, no() { tone(240, .12, .1, 'triangle', 0, 190); },
    done() { [392, 523, 659, 784, 1047, 1319].forEach((f, i) => { tone(f, .9, .10, 'triangle', i * .11); tone(f * 2, .5, .025, 'sine', i * .11); }); },
    star(i) { tone([784, 988, 1319][i], .5, .13, 'triangle'); tone([1568, 1976, 2637][i], .3, .04); }
  };
  const rub = (name, f, q, v) => { if (!boot()) return; let l = loops[name]; if (!l) { const s = ac.createBufferSource(), b = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = nb; s.loop = true; b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(); l = loops[name] = { b, g }; } l.g.gain.cancelScheduledValues(ac.currentTime); l.g.gain.setTargetAtTime(v, ac.currentTime, .03); l.g.gain.setTargetAtTime(0, ac.currentTime + .07, .05); l.b.frequency.setTargetAtTime(f * (.9 + v), ac.currentTime, .05); };
  return { play: (n, a) => { if (boot()) F[n](a); }, rub, set on(v) { on = v; if (ac) v ? ac.resume() : ac.suspend(); }, get on() { return on; } };
})();
