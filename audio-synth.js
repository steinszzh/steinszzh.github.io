/**
 * Procedural Web Audio Engine + Top-Nav Oscilloscope
 * Zero audio files — pure Web Audio API synthesis & sample-accurate Euclidean sequencer.
 */

export class SonicEngine {
    constructor(onBeatCallback = null) {
        this.ctx = null;
        this.masterGain = null;
        this.analyser = null;
        this.noiseGain = null;
        this.trackGain = null;

        this.isPlaying = false;
        this.currentTrack = 0;
        this.onBeat = onBeatCallback;

        // Euclidean rhythm state (Track 9 & Lab 9)
        this.eucK = 5;
        this.eucN = 16;
        this.eucPattern = [];
        this.eucStep = 0;
        this.nextNoteTime = 0;
        this.schedulerTimer = null;
        this.bpm = 104;

        // Just vs 12-TET state (Track 11 & Lab 11)
        this.tuningMode = '12tet'; // 'just' | '12tet'

        // Ambient timers/nodes for active track
        this.activeNodes = [];
        this.ambientTimer = null;
        this.recomputeEuclidean();
    }

    ensureContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            this.ctx = new AudioCtx();

            this.masterGain = this.ctx.createGain();
            this.masterGain.gain.value = 0.0001;

            this.analyser = this.ctx.createAnalyser();
            this.analyser.fftSize = 128;
            this.analyser.smoothingTimeConstant = 0.72;

            this.masterGain.connect(this.analyser);
            this.analyser.connect(this.ctx.destination);

            this.noiseGain = this.ctx.createGain();
            this.noiseGain.gain.value = 0.0;
            this.noiseGain.connect(this.masterGain);

            this.trackGain = this.ctx.createGain();
            this.trackGain.gain.value = 0.0;
            this.trackGain.connect(this.masterGain);

            this._startVinylFloor();
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
        }
        return true;
    }

    _startVinylFloor() {
        // Warm analog vinyl surface noise + sparse stochastic dust crackles
        const sr = this.ctx.sampleRate;
        const len = sr * 3;
        const buf = this.ctx.createBuffer(1, len, sr);
        const data = buf.getChannelData(0);

        let b0 = 0, b1 = 0, b2 = 0;
        for (let i = 0; i < len; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.997 * b0 + white * 0.029;
            b1 = 0.985 * b1 + white * 0.032;
            b2 = 0.950 * b2 + white * 0.048;
            let sample = (b0 + b1 + b2) * 0.12;
            // Subtle stochastic micro-crackle
            if (Math.random() < 0.00045) {
                sample += (Math.random() * 2 - 1) * 0.55;
            }
            data[i] = sample;
        }

        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.loop = true;

        const bp = this.ctx.createBiquadFilter();
        bp.type = 'bandpass';
        bp.frequency.value = 1350;
        bp.Q.value = 0.65;

        src.connect(bp);
        bp.connect(this.noiseGain);
        src.start();
    }

    playNeedleDrop() {
        if (!this.ensureContext()) return;
        const now = this.ctx.currentTime;
        // Soft low thump of stylus touching wax
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(92, now);
        osc.frequency.exponentialRampToValueAtTime(34, now + 0.085);
        g.gain.setValueAtTime(0.24, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.095);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.1);

        // Micro stylus contact transient
        const tickLen = Math.floor(this.ctx.sampleRate * 0.025);
        const tickBuf = this.ctx.createBuffer(1, tickLen, this.ctx.sampleRate);
        const ch = tickBuf.getChannelData(0);
        for (let i = 0; i < tickLen; i++) {
            ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (tickLen * 0.22));
        }
        const nSrc = this.ctx.createBufferSource();
        const ng = this.ctx.createGain();
        const hp = this.ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 1800;
        nSrc.buffer = tickBuf;
        ng.gain.value = 0.14;
        nSrc.connect(hp);
        hp.connect(ng);
        ng.connect(this.ctx.destination);
        nSrc.start(now + 0.01);
    }

    playNeedleLift() {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(160, now);
        osc.frequency.exponentialRampToValueAtTime(75, now + 0.045);
        g.gain.setValueAtTime(0.11, now);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
        osc.connect(g);
        g.connect(this.ctx.destination);
        osc.start(now);
        osc.stop(now + 0.055);
    }

    dropNeedle(trackIdx = this.currentTrack) {
        if (!this.ensureContext()) return;
        this.currentTrack = trackIdx;
        const wasPlaying = this.isPlaying;
        this.isPlaying = true;

        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setTargetAtTime(0.75, now, 0.06);
        this.noiseGain.gain.setTargetAtTime(0.22, now, 0.12);
        this.trackGain.gain.setTargetAtTime(0.55, now, 0.12);

        if (!wasPlaying) {
            this.playNeedleDrop();
        }
        this._rebuildTrackProgram();
    }

    liftNeedle() {
        if (!this.isPlaying) return;
        this.isPlaying = false;
        this._clearTrackProgram();
        if (this.ctx) {
            const now = this.ctx.currentTime;
            this.masterGain.gain.cancelScheduledValues(now);
            this.masterGain.gain.setTargetAtTime(0.0001, now, 0.05);
            this.noiseGain.gain.setTargetAtTime(0.0, now, 0.05);
            this.trackGain.gain.setTargetAtTime(0.0, now, 0.05);
            this.playNeedleLift();
        }
    }

    setTrack(trackIdx) {
        this.currentTrack = trackIdx;
        if (this.isPlaying) {
            this._rebuildTrackProgram();
        }
    }

    _clearTrackProgram() {
        if (this.schedulerTimer) {
            clearInterval(this.schedulerTimer);
            this.schedulerTimer = null;
        }
        if (this.ambientTimer) {
            clearInterval(this.ambientTimer);
            this.ambientTimer = null;
        }
        for (const node of this.activeNodes) {
            try {
                if (node.stop) node.stop();
                node.disconnect();
            } catch (_) {}
        }
        this.activeNodes = [];
    }

    _rebuildTrackProgram() {
        this._clearTrackProgram();
        if (!this.ctx || !this.isPlaying) return;

        const idx = this.currentTrack;
        if (idx === 0 || idx === 1) {
            this._runIndustrialProgram(idx);
        } else if (idx === 9) {
            this._runEuclideanProgram();
        } else if (idx === 11) {
            this._runTuningProgram();
        } else {
            this._runAmbientProgram(idx);
        }
    }

    _runIndustrialProgram(idx) {
        // Warm low compressor sub-harmonic drone + subtle telemetry sonar ping
        const now = this.ctx.currentTime;
        const baseFreq = idx === 0 ? 55 : 65.41; // A1 or C2
        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const lp = this.ctx.createBiquadFilter();
        const g = this.ctx.createGain();

        osc1.type = 'sine';
        osc1.frequency.value = baseFreq;
        osc2.type = 'triangle';
        osc2.frequency.value = baseFreq * 2.005;

        lp.type = 'lowpass';
        lp.frequency.value = 190;
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.18, now + 0.5);

        osc1.connect(lp);
        osc2.connect(lp);
        lp.connect(g);
        g.connect(this.trackGain);
        osc1.start(now);
        osc2.start(now);
        this.activeNodes.push(osc1, osc2, lp, g);

        // Occasional sonar anomaly ping
        const ping = () => {
            if (!this.isPlaying || !this.ctx) return;
            const t = this.ctx.currentTime;
            const p = this.ctx.createOscillator();
            const pg = this.ctx.createGain();
            p.type = 'sine';
            p.frequency.value = idx === 0 ? 880 : 659.25;
            pg.gain.setValueAtTime(0.0001, t);
            pg.gain.linearRampToValueAtTime(0.08, t + 0.012);
            pg.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
            p.connect(pg);
            pg.connect(this.trackGain);
            p.start(t);
            p.stop(t + 0.78);
        };
        ping();
        this.ambientTimer = setInterval(ping, idx === 0 ? 3400 : 2800);
    }

    _runAmbientProgram(idx) {
        // Minimalist ECM / Rhodes-like warm harmonic voice per project/film
        const chords = [
            [220, 277.18, 329.63, 415.30], // A maj7
            [196, 246.94, 293.66, 369.99], // G maj7
            [174.61, 220, 261.63, 329.63], // F maj7
            [164.81, 196, 246.94, 293.66]  // Em7
        ];
        const chord = chords[idx % chords.length];
        let step = 0;

        const playPluck = () => {
            if (!this.isPlaying || !this.ctx) return;
            const t = this.ctx.currentTime;
            const freq = chord[step % chord.length] * (step % 5 === 4 ? 2 : 1);
            step++;

            const osc = this.ctx.createOscillator();
            const sub = this.ctx.createOscillator();
            const lp = this.ctx.createBiquadFilter();
            const g = this.ctx.createGain();

            osc.type = 'triangle';
            osc.frequency.value = freq;
            sub.type = 'sine';
            sub.frequency.value = freq * 0.5;

            lp.type = 'lowpass';
            lp.frequency.setValueAtTime(1400, t);
            lp.frequency.exponentialRampToValueAtTime(320, t + 1.4);

            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.09, t + 0.025);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);

            osc.connect(lp);
            sub.connect(lp);
            lp.connect(g);
            g.connect(this.trackGain);
            osc.start(t);
            sub.start(t);
            osc.stop(t + 1.85);
            sub.stop(t + 1.85);
        };
        playPluck();
        this.ambientTimer = setInterval(playPluck, 1150);
    }

    _runTuningProgram() {
        // Continuous fifth comparison (toggled via tuningMode: 'just' vs '12tet')
        const now = this.ctx.currentTime;
        const root = 220; // A3
        const fifthRatio = this.tuningMode === 'just' ? 1.5 : Math.pow(2, 7 / 12);

        const oscRoot = this.ctx.createOscillator();
        const oscFifth = this.ctx.createOscillator();
        const g = this.ctx.createGain();

        oscRoot.type = 'sine';
        oscRoot.frequency.value = root;
        oscFifth.type = 'sine';
        oscFifth.frequency.value = root * fifthRatio;

        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.14, now + 0.15);

        oscRoot.connect(g);
        oscFifth.connect(g);
        g.connect(this.trackGain);
        oscRoot.start(now);
        oscFifth.start(now);
        this.activeNodes.push(oscRoot, oscFifth, g);
    }

    setTuningMode(mode) {
        this.tuningMode = mode === 'just' ? 'just' : '12tet';
        if (this.isPlaying && this.currentTrack === 11) {
            this._rebuildTrackProgram();
        }
    }

    auditionTuning(mode) {
        this.tuningMode = mode === 'just' ? 'just' : '12tet';
        if (!this.ensureContext()) return;
        const now = this.ctx.currentTime;
        const root = 220;
        const ratio = this.tuningMode === 'just' ? 1.5 : Math.pow(2, 7 / 12);

        const o1 = this.ctx.createOscillator();
        const o2 = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o1.type = 'sine';
        o1.frequency.value = root;
        o2.type = 'sine';
        o2.frequency.value = root * ratio;
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.14, now + 0.04);
        g.gain.setValueAtTime(0.14, now + 1.6);
        g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
        o1.connect(g);
        o2.connect(g);
        g.connect(this.analyser); // visible on oscilloscope!
        o1.start(now);
        o2.start(now);
        o1.stop(now + 2.25);
        o2.stop(now + 2.25);
    }

    // Bjorklund Euclidean rhythm generator
    recomputeEuclidean(k = this.eucK, n = this.eucN) {
        this.eucK = Math.max(1, Math.min(n, Math.round(k)));
        this.eucN = Math.max(4, Math.min(16, Math.round(n)));
        const pattern = [];
        let counts = [], remainders = [];
        let divisor = this.eucN - this.eucK;
        remainders.push(this.eucK);
        let level = 0;
        while (true) {
            counts.push(Math.floor(divisor / remainders[level]));
            remainders.push(divisor % remainders[level]);
            divisor = remainders[level];
            level++;
            if (remainders[level] <= 1) break;
        }
        counts.push(divisor);

        const build = (lvl) => {
            if (lvl === -1) pattern.push(0);
            else if (lvl === -2) pattern.push(1);
            else {
                for (let i = 0; i < counts[lvl]; i++) build(lvl - 1);
                if (remainders[lvl] !== 0) build(lvl - 2);
            }
        };
        build(level);
        // Rotate so first pulse starts at index 0
        const firstOne = pattern.indexOf(1);
        if (firstOne > 0) {
            this.eucPattern = pattern.slice(firstOne).concat(pattern.slice(0, firstOne));
        } else {
            this.eucPattern = pattern;
        }
        if (this.eucStep >= this.eucN) this.eucStep = 0;
        return this.eucPattern;
    }

    _runEuclideanProgram() {
        this.eucStep = 0;
        this.nextNoteTime = this.ctx.currentTime + 0.05;
        const stepDuration = 60 / this.bpm / 4; // 16th-note pulse

        const tick = () => {
            if (!this.isPlaying || !this.ctx) return;
            while (this.nextNoteTime < this.ctx.currentTime + 0.12) {
                const s = this.eucStep % this.eucN;
                const hit = this.eucPattern[s] === 1;
                const accent = s % 4 === 0;
                this._triggerDrumVoice(this.nextNoteTime, hit, accent, this.trackGain);
                if (this.onBeat) {
                    const delay = Math.max(0, (this.nextNoteTime - this.ctx.currentTime) * 1000);
                    setTimeout(() => this.onBeat(s, hit), delay);
                }
                this.nextNoteTime += stepDuration;
                this.eucStep = (s + 1) % this.eucN;
            }
        };
        tick();
        this.schedulerTimer = setInterval(tick, 25);
    }

    _triggerDrumVoice(t, hit, accent, dest) {
        if (hit) {
            // Warm analog woodblock/rim + kick on downbeat
            if (accent) {
                const kick = this.ctx.createOscillator();
                const kg = this.ctx.createGain();
                kick.type = 'sine';
                kick.frequency.setValueAtTime(128, t);
                kick.frequency.exponentialRampToValueAtTime(44, t + 0.11);
                kg.gain.setValueAtTime(0.32, t);
                kg.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
                kick.connect(kg);
                kg.connect(dest);
                kick.start(t);
                kick.stop(t + 0.15);
            }
            const rim = this.ctx.createOscillator();
            const rg = this.ctx.createGain();
            rim.type = 'triangle';
            rim.frequency.setValueAtTime(accent ? 520 : 680, t);
            rim.frequency.exponentialRampToValueAtTime(290, t + 0.045);
            rg.gain.setValueAtTime(0.16, t);
            rg.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
            rim.connect(rg);
            rg.connect(dest);
            rim.start(t);
            rim.stop(t + 0.065);
        } else {
            // Soft shaker ghost tick
            const tick = this.ctx.createOscillator();
            const tg = this.ctx.createGain();
            tick.type = 'sine';
            tick.frequency.value = 2400;
            tg.gain.setValueAtTime(0.015, t);
            tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.018);
            tick.connect(tg);
            tg.connect(dest);
            tick.start(t);
            tick.stop(t + 0.02);
        }
    }

    auditionEuclideanOnce(k, n, onStep = null) {
        this.recomputeEuclidean(k, n);
        if (!this.ensureContext()) return;
        const stepSec = 0.145;
        const t0 = this.ctx.currentTime + 0.03;
        for (let i = 0; i < this.eucN; i++) {
            const hit = this.eucPattern[i] === 1;
            const t = t0 + i * stepSec;
            this._triggerDrumVoice(t, hit, i % 4 === 0, this.analyser);
            if (onStep) {
                setTimeout(() => onStep(i, hit), i * stepSec * 1000);
            }
        }
        if (onStep) {
            setTimeout(() => onStep(-1, false), this.eucN * stepSec * 1000 + 60);
        }
    }

    drawScope(canvas, accentColor = '#d4472a', faintColor = 'rgba(135,130,117,0.55)') {
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';

        if (!this.analyser || (!this.isPlaying && this.ctx?.state !== 'running')) {
            ctx.strokeStyle = faintColor;
            ctx.beginPath();
            ctx.moveTo(2, h / 2);
            ctx.lineTo(w - 2, h / 2);
            ctx.stroke();
            return;
        }

        const data = new Uint8Array(this.analyser.frequencyBinCount);
        this.analyser.getByteTimeDomainData(data);

        let energy = 0;
        for (let i = 0; i < data.length; i++) energy += Math.abs(data[i] - 128);
        const active = energy > 18 || this.isPlaying;

        ctx.strokeStyle = active ? accentColor : faintColor;
        ctx.beginPath();
        const slice = w / data.length;
        for (let i = 0; i < data.length; i++) {
            const v = (data[i] - 128) / 128;
            const y = h / 2 + v * (h * 0.85);
            const x = i * slice;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        }
        ctx.stroke();
    }
}
