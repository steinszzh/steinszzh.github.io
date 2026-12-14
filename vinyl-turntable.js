/**
 * Precision WebGL GLSL Anisotropic Vinyl Platter + Damped Tactile Tonearm Kinematics
 */

const VERT_SRC = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG_SRC = `
precision highp float;
varying vec2 vUv;
uniform float uAngle;
uniform vec2 uLight;
uniform float uTrackFrac;
uniform float uPlaying;

#define PI 3.14159265359

float hash(float n) {
    return fract(sin(n) * 43758.5453123);
}

void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);

    if (r > 0.995) {
        discard;
    }

    // Center label cutout radius (~0.335) — transparent so crisp HTML/SVG label sits inside
    if (r < 0.332) {
        discard;
    }

    float theta = atan(p.y, p.x);
    float rotTheta = theta - uAngle;

    // Base deep charcoal wax
    vec3 col = vec3(0.072, 0.074, 0.068);

    // Outer raised rim bevel
    float outerRim = smoothstep(0.96, 0.995, r);
    col += vec3(0.055) * outerRim;

    // Track quiet bands (3 distinct rills across LP)
    float rill1 = exp(-pow((r - 0.50) / 0.011, 2.0));
    float rill2 = exp(-pow((r - 0.68) / 0.011, 2.0));
    float rill3 = exp(-pow((r - 0.85) / 0.011, 2.0));
    float rillMask = clamp(rill1 + rill2 + rill3, 0.0, 1.0);

    // Fine concentric micro-grooves modulated by radial bands
    float grooveDensity = mix(240.0, 310.0, 0.5 + 0.5 * sin(r * 34.0));
    float groove = sin(r * grooveDensity + 0.25 * sin(rotTheta * 2.0));
    float fineNoise = hash(floor(r * 220.0)) * 0.032;

    // Active needle groove highlight ring
    float targetR = mix(0.89, 0.43, uTrackFrac);
    float needleGlow = exp(-pow((r - targetR) / 0.014, 2.0)) * uPlaying;

    // Anisotropic tangential specular butterfly reflection
    vec2 lightDir = normalize(uLight + vec2(0.001, 0.001));
    float lightAng = atan(lightDir.y, lightDir.x);
    float diff = theta - lightAng;
    // Tangential anisotropic lobe: peaks perpendicular to light direction
    float anisoMain = pow(abs(sin(diff)), 14.0);
    float anisoWarm = pow(abs(sin(diff + 0.22)), 6.0);
    float anisoSharp = pow(abs(sin(diff - 0.06)), 46.0);

    // Groove modulation catches specular differently on ridges vs troughs
    float ridge = 0.5 + 0.5 * groove;
    float specEnergy = (anisoMain * 0.22 + anisoWarm * 0.09 + anisoSharp * 0.26)
                     * (0.65 + 0.55 * ridge)
                     * (1.0 - rillMask * 0.55)
                     * smoothstep(0.332, 0.38, r)
                     * (1.0 - smoothstep(0.95, 0.995, r));

    col += vec3(0.018, 0.018, 0.016) * ridge * (1.0 - rillMask * 0.6);
    col += fineNoise * (1.0 - rillMask * 0.5);
    col += vec3(0.96, 0.94, 0.89) * specEnergy;

    // Subtle iridescent optical diffraction tint near sharp highlight
    col += vec3(0.91, 0.40, 0.28) * anisoSharp * 0.055 * ridge;

    // Subtle warm groove illumination right under active stylus track
    col += vec3(0.91, 0.40, 0.28) * needleGlow * 0.16;

    // Runout groove sheen
    float runout = smoothstep(0.41, 0.335, r);
    col = mix(col, vec3(0.10, 0.102, 0.095), runout * 0.45);

    // Soft anti-aliased edge
    float edgeAlpha = 1.0 - smoothstep(0.985, 0.995, r);
    gl_FragColor = vec4(col, edgeAlpha);
}
`;

export class VinylTurntable {
    constructor(opts) {
        this.wrap = opts.wrap;
        this.canvas = opts.canvas;
        this.tonearm = opts.tonearm;
        this.headshell = opts.headshell;
        this.labelEl = opts.labelEl;
        this.catEl = opts.catEl;
        this.spinStateEl = opts.spinStateEl;
        this.strobeEl = opts.strobeEl;

        this.onNeedleDrop = opts.onNeedleDrop; // (trackIdx) => void
        this.onNeedleLift = opts.onNeedleLift; // () => void
        this.onScrubTrack = opts.onScrubTrack; // (trackIdx) => void

        this.totalTracks = opts.totalTracks || 12;
        this.trackIdx = 0;

        this.isPlaying = false;
        this.angle = 0;
        this.angularVel = 0;
        this.targetVel = (2 * Math.PI * 33.333) / 60; // rad/s at 33 1/3 RPM

        // Tonearm kinematics (in degrees: -11 parked, +5.5 outer groove .. +27.5 inner groove)
        this.armRestAngle = -11;
        this.armMinGroove = 5.5;
        this.armMaxGroove = 27.5;
        this.armAngle = this.armRestAngle;
        this.armVel = 0;
        this.armTarget = this.armRestAngle;
        this.isDraggingArm = false;

        // Pointer light direction for GLSL anisotropic specular
        this.lightX = 0.72;
        this.lightY = -0.68;
        this.targetLightX = 0.72;
        this.targetLightY = -0.68;

        this.gl = null;
        this.glTried = false;
        this.program = null;
        this.uniforms = {};
        this.lastTs = performance.now();
        this.visible = true;
        this.rafId = null;
        this._idleDrawn = true;

        this.wrap?.classList.add('no-webgl');
        this._bindEvents();
    }

    _ensureWebGL() {
        if (this.glTried) return;
        this.glTried = true;
        this._initWebGL();
        if (this.gl && this.program) {
            this.wrap?.classList.remove('no-webgl');
            this._wake();
        }
    }

    _wake() {
        this._idleDrawn = false;
        if (this.visible && !this.rafId) {
            this.lastTs = performance.now();
            this._tick();
        }
    }

    _initWebGL() {
        if (!this.canvas) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const size = 296;
        this.canvas.width = size * dpr;
        this.canvas.height = size * dpr;

        const gl = this.canvas.getContext('webgl', { alpha: true, antialias: false, premultipliedAlpha: false });
        if (!gl) {
            this.wrap?.classList.add('no-webgl');
            return;
        }
        const compile = (type, src) => {
            const s = gl.createShader(type);
            gl.shaderSource(s, src);
            gl.compileShader(s);
            if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
            return s;
        };
        const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
        const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
        if (!vs || !fs) {
            this.wrap?.classList.add('no-webgl');
            return;
        }
        const prog = gl.createProgram();
        gl.attachShader(prog, vs);
        gl.attachShader(prog, fs);
        gl.linkProgram(prog);
        if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
            this.wrap?.classList.add('no-webgl');
            return;
        }

        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);

        const posLoc = gl.getAttribLocation(prog, 'aPos');
        gl.enableVertexAttribArray(posLoc);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.useProgram(prog);
        this.gl = gl;
        this.program = prog;
        this.uniforms = {
            angle: gl.getUniformLocation(prog, 'uAngle'),
            light: gl.getUniformLocation(prog, 'uLight'),
            trackFrac: gl.getUniformLocation(prog, 'uTrackFrac'),
            playing: gl.getUniformLocation(prog, 'uPlaying')
        };
        gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    }

    _grooveAngleForTrack(idx) {
        const frac = this.totalTracks > 1 ? idx / (this.totalTracks - 1) : 0;
        return this.armMinGroove + frac * (this.armMaxGroove - this.armMinGroove);
    }

    _trackForGrooveAngle(deg) {
        const t = (deg - this.armMinGroove) / (this.armMaxGroove - this.armMinGroove);
        const clamped = Math.max(0, Math.min(1, t));
        return Math.round(clamped * (this.totalTracks - 1));
    }

    _bindEvents() {
        // Lazy-compile WebGL shader on first interaction with the turntable
        const onInteract = () => this._ensureWebGL();
        this.wrap?.addEventListener('pointerenter', onInteract, { passive: true, once: true });
        this.wrap?.addEventListener('pointerdown', onInteract, { passive: true, once: true });

        // Light angle reacts to cursor over hero area
        window.addEventListener('pointermove', (e) => {
            if (!this.visible || !this.gl || !this.program) return;
            const nx = (e.clientX / window.innerWidth) * 2 - 1;
            const ny = -((e.clientY / window.innerHeight) * 2 - 1);
            this.targetLightX = 0.55 + nx * 0.65;
            this.targetLightY = -0.55 + ny * 0.65;
            this._wake();
        }, { passive: true });

        // Draggable Tonearm
        if (this.tonearm) {
            const getPivot = () => {
                const rect = this.tonearm.getBoundingClientRect();
                // CSS transform-origin is 50% 24px (pivot pin near top of arm)
                return {
                    x: rect.left + rect.width * 0.5,
                    y: rect.top + 24
                };
            };

            const onDown = (e) => {
                e.stopPropagation();
                this._ensureWebGL();
                this.isDraggingArm = true;
                this.tonearm.classList.add('dragging');
                try { this.tonearm.setPointerCapture(e.pointerId); } catch (_) {}
                this._wake();
            };

            const onMove = (e) => {
                if (!this.isDraggingArm) return;
                const p = getPivot();
                // Vector from pivot down toward cartridge
                const dx = e.clientX - p.x;
                const dy = Math.max(24, e.clientY - p.y);
                // Angle in degrees where straight down = 0, swinging left onto disc = positive degrees
                let deg = (-Math.atan2(dx, dy) * 180) / Math.PI;
                deg = Math.max(-16, Math.min(31, deg));
                this.armTarget = deg;
                this.armAngle = deg;

                if (deg >= 3.5) {
                    const mappedTrack = this._trackForGrooveAngle(deg);
                    if (!this.isPlaying) {
                        this.dropNeedle(mappedTrack);
                    } else if (mappedTrack !== this.trackIdx) {
                        this.trackIdx = mappedTrack;
                        if (this.onScrubTrack) this.onScrubTrack(mappedTrack);
                    }
                } else if (this.isPlaying) {
                    this.liftNeedle();
                }
            };

            const onUp = () => {
                if (!this.isDraggingArm) return;
                this.isDraggingArm = false;
                this.tonearm.classList.remove('dragging');
                if (this.armAngle >= 3.5) {
                    this.armTarget = this._grooveAngleForTrack(this.trackIdx);
                } else {
                    this.armTarget = this.armRestAngle;
                    if (this.isPlaying) this.liftNeedle();
                }
            };

            this.tonearm.addEventListener('pointerdown', onDown);
            this.tonearm.addEventListener('pointermove', onMove);
            this.tonearm.addEventListener('pointerup', onUp);
            this.tonearm.addEventListener('pointercancel', onUp);
        }
    }

    dropNeedle(idx = this.trackIdx) {
        this._ensureWebGL();
        this.trackIdx = idx;
        this.isPlaying = true;
        this.armTarget = this._grooveAngleForTrack(idx);
        this.wrap?.classList.add('playing');
        this.wrap?.classList.remove('paused');
        this._updateLabelUI();
        this._wake();
        if (this.onNeedleDrop) this.onNeedleDrop(idx);
    }

    liftNeedle() {
        this.isPlaying = false;
        this.armTarget = this.armRestAngle;
        this.wrap?.classList.remove('playing');
        this.wrap?.classList.add('paused');
        this._updateLabelUI();
        this._wake();
        if (this.onNeedleLift) this.onNeedleLift();
    }

    toggle() {
        if (this.isPlaying) this.liftNeedle();
        else this.dropNeedle(this.trackIdx);
    }

    setTrack(idx) {
        this.trackIdx = Math.max(0, Math.min(this.totalTracks - 1, idx));
        if (this.isPlaying && !this.isDraggingArm) {
            this.armTarget = this._grooveAngleForTrack(this.trackIdx);
        }
        this._updateLabelUI();
        this._wake();
    }

    _updateLabelUI() {
        const num = String(this.trackIdx + 1).padStart(2, '0');
        if (this.catEl) this.catEl.textContent = `ZH-${num}`;
        if (this.spinStateEl) {
            this.spinStateEl.textContent = this.isPlaying ? `● 33⅓ RPM · ZH-${num}` : '❚❚ CUED UP · CLICK TO PLAY';
        }
    }

    setVisible(vis) {
        this.visible = vis;
        if (vis && !this.rafId && !this._idleDrawn) {
            this.lastTs = performance.now();
            this._tick();
        } else if (!vis && this.rafId) {
            cancelAnimationFrame(this.rafId);
            this.rafId = null;
        }
    }

    start() {
        this._updateLabelUI();
        if (!this._idleDrawn && !this.rafId) {
            this.lastTs = performance.now();
            this._tick();
        }
    }

    _tick() {
        if (!this.visible) {
            this.rafId = null;
            return;
        }
        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTs) / 1000));
        this.lastTs = now;

        // Platter angular velocity inertia
        const goalVel = this.isPlaying ? this.targetVel : 0;
        this.angularVel += (goalVel - this.angularVel) * (1 - Math.exp(-dt * (this.isPlaying ? 3.2 : 1.8)));
        this.angle = (this.angle + this.angularVel * dt) % (Math.PI * 2);

        // Spring-damped tonearm kinematics
        if (!this.isDraggingArm) {
            const stiffness = 135;
            const damping = 18;
            const force = (this.armTarget - this.armAngle) * stiffness - this.armVel * damping;
            this.armVel += force * dt;
            this.armAngle += this.armVel * dt;
        }

        // Idle skip: nothing is moving -> do not touch DOM/GL (settled frame already drawn)
        const moving = this.isPlaying || Math.abs(this.angularVel) > 0.002 ||
            Math.abs(this.armVel) > 0.02 || Math.abs(this.armTarget - this.armAngle) > 0.02 ||
            Math.abs(this.targetLightX - this.lightX) > 0.0005 || Math.abs(this.targetLightY - this.lightY) > 0.0005 ||
            this.isDraggingArm;
        if (!moving && this._idleDrawn) {
            this.rafId = null;
            return;
        }
        this._idleDrawn = !moving;

        // Smooth light direction
        this.lightX += (this.targetLightX - this.lightX) * 0.08;
        this.lightY += (this.targetLightY - this.lightY) * 0.08;

        if (this.tonearm) {
            this.tonearm.style.transform = `rotate(${this.armAngle.toFixed(2)}deg)`;
        }
        if (this.labelEl) {
            this.labelEl.style.transform = `translate(-50%, -50%) rotate(${(this.angle * 180 / Math.PI).toFixed(2)}deg)`;
        }
        if (this.strobeEl) {
            // Subtle 33.3 RPM strobe pulse in darkroom mode
            const pulse = this.isPlaying ? (0.55 + 0.45 * Math.sin(now * 0.022)) : 0.2;
            this.strobeEl.style.opacity = pulse.toFixed(2);
        }

        if (this.gl && this.program) {
            const gl = this.gl;
            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.uniform1f(this.uniforms.angle, this.angle);
            gl.uniform2f(this.uniforms.light, this.lightX, this.lightY);
            const frac = this.totalTracks > 1 ? this.trackIdx / (this.totalTracks - 1) : 0;
            gl.uniform1f(this.uniforms.trackFrac, frac);
            gl.uniform1f(this.uniforms.playing, this.isPlaying ? 1.0 : 0.0);
            gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }

        this.rafId = requestAnimationFrame(() => this._tick());
    }
}
