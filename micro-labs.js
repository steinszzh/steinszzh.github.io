/**
 * Interactive Liner-Notes Engineering Micro-Labs
 * Small, tactile, physics/math/industrial sandboxes mounted inside Cover Flow detail panels.
 */

const RHYTHM_NAMES = {
    '2,4': 'March / Backbeat',
    '2,5': 'Khafif-e-ramal (Persian)',
    '3,4': 'Cumbia / Afro-Cuban 3/4',
    '3,8': 'Cuban Tresillo',
    '4,9': 'Aksak 9/8 (Turkish)',
    '5,8': 'Cuban Cinquillo',
    '5,12': 'West African Venda',
    '5,16': 'Brazilian Bossa Nova',
    '7,12': 'West African Bell (Ashanti)',
    '7,16': 'Brazilian Samba',
    '9,16': 'Central African Aka',
    '11,16': 'Pythagorean 11/16'
};

function bjorklund(k, n) {
    k = Math.max(1, Math.min(n, k));
    const pat = [];
    let counts = [], rem = [];
    let div = n - k;
    rem.push(k);
    let lvl = 0;
    while (true) {
        counts.push(Math.floor(div / rem[lvl]));
        rem.push(div % rem[lvl]);
        div = rem[lvl];
        lvl++;
        if (rem[lvl] <= 1) break;
    }
    counts.push(div);
    const build = (l) => {
        if (l === -1) pat.push(0);
        else if (l === -2) pat.push(1);
        else {
            for (let i = 0; i < counts[l]; i++) build(l - 1);
            if (rem[l] !== 0) build(l - 2);
        }
    };
    build(lvl);
    const first = pat.indexOf(1);
    return first > 0 ? pat.slice(first).concat(pat.slice(0, first)) : pat;
}

// Seeded deterministic H2 compressor stream: baseline noise + startup transient step + real drift leak
const H2_SAMPLES = (() => {
    const arr = [];
    let rng = 1337;
    const rand = () => {
        rng = (rng * 16807) % 2147483647;
        return (rng - 1) / 2147483646;
    };
    for (let i = 0; i < 160; i++) {
        const noise = (rand() + rand() + rand() - 1.5) * 0.85;
        // Normal startup surge around sample 36..52
        const startupStep = (i >= 36 && i <= 52) ? Math.sin(((i - 36) / 16) * Math.PI) * 2.15 : 0;
        // Real diaphragm pressure drift leak starting around sample 106
        const leakDrift = i >= 106 ? Math.pow((i - 106) / 54, 1.35) * 4.4 : 0;
        arr.push({ raw: noise + startupStep + leakDrift, clean: noise * 0.45 + leakDrift, isStartup: i >= 36 && i <= 52, isLeak: i >= 106 });
    }
    return arr;
})();

export function hasMicroLab(idx) {
    return [0, 1, 2, 8, 9, 10, 11].includes(idx);
}

export function mountMicroLab(container, idx, lang, sonicEngine) {
    if (!container || !hasMicroLab(idx)) return null;

    const L = lang === 'en' ? 'en' : 'zh';
    let cleanup = () => {};

    if (idx === 0) {
        // Lab 0: Sensor SNR & Night-Shift Alarm Fatigue
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '传感器信噪比与运维告警疲劳' : 'SENSOR SNR & ALARM FATIGUE'}</span>
                    <label class="lab-toggle">
                        <input type="checkbox" id="labFilterToggle">
                        <span>${L === 'zh' ? '+ 工况启停机理滤波' : '+ Process-State Filter'}</span>
                    </label>
                </div>
                <canvas class="lab-canvas" width="680" height="164"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '告警阈值 σ' : 'Threshold σ'}: <strong id="labSigmaVal">2.4σ</strong></span>
                        <input type="range" id="labSigma" min="1.2" max="4.4" step="0.1" value="2.4">
                    </label>
                    <div class="lab-readout" id="labReadout"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const slider = container.querySelector('#labSigma');
        const sigmaVal = container.querySelector('#labSigmaVal');
        const toggle = container.querySelector('#labFilterToggle');
        const readout = container.querySelector('#labReadout');

        const render = () => {
            const sigma = parseFloat(slider.value);
            const useFilter = toggle.checked;
            sigmaVal.textContent = `${sigma.toFixed(1)}σ`;

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            const zeroY = h * 0.72;
            const scaleY = 20;
            const threshY = zeroY - sigma * scaleY;

            // Threshold dashed line
            ctx.strokeStyle = 'rgba(232, 101, 72, 0.75)';
            ctx.setLineDash([5, 4]);
            ctx.beginPath();
            ctx.moveTo(16, threshY);
            ctx.lineTo(w - 16, threshY);
            ctx.stroke();
            ctx.setLineDash([]);

            // Baseline
            ctx.strokeStyle = 'rgba(240,237,228,0.18)';
            ctx.beginPath();
            ctx.moveTo(16, zeroY);
            ctx.lineTo(w - 16, zeroY);
            ctx.stroke();

            let falseAlarms = 0;
            let firstLeakIdx = -1;

            ctx.strokeStyle = useFilter ? '#8bc2a4' : '#a8a69c';
            ctx.lineWidth = 1.7;
            ctx.beginPath();
            H2_SAMPLES.forEach((s, i) => {
                const val = useFilter ? s.clean : s.raw;
                const x = 16 + (i / (H2_SAMPLES.length - 1)) * (w - 32);
                const y = zeroY - val * scaleY;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);

                if (val > sigma) {
                    if (!s.isLeak) falseAlarms++;
                    else if (firstLeakIdx === -1) firstLeakIdx = i;
                }
            });
            ctx.stroke();

            // Plot alarm dots
            H2_SAMPLES.forEach((s, i) => {
                const val = useFilter ? s.clean : s.raw;
                if (val <= sigma) return;
                const x = 16 + (i / (H2_SAMPLES.length - 1)) * (w - 32);
                const y = zeroY - val * scaleY;
                ctx.fillStyle = s.isLeak ? '#8bc2a4' : '#e86548';
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fill();
            });

            const delayMin = firstLeakIdx >= 0 ? (firstLeakIdx - 106) * 1 : null;
            const alarmText = falseAlarms > 12
                ? (L === 'zh' ? `<span class="warn">误报 ${falseAlarms} 次 · 夜班人员会直接关掉蜂鸣器</span>` : `<span class="warn">${falseAlarms} false alarms · Night crew mutes buzzer</span>`)
                : (L === 'zh' ? `误报 <b>${falseAlarms}</b> 次` : `False alarms: <b>${falseAlarms}</b>`);
            const leakText = delayMin === null
                ? (L === 'zh' ? `<span class="warn">漏报真实泄漏</span>` : `<span class="warn">Real leak missed</span>`)
                : (L === 'zh' ? `泄漏检出延迟 <b>+${delayMin} min</b>` : `Leak detected in <b>+${delayMin} min</b>`);
            readout.innerHTML = `${alarmText} · ${leakText}`;
        };

        slider.addEventListener('input', render);
        toggle.addEventListener('change', render);
        render();
    } else if (idx === 1) {
        // Lab 1: Compressor Phase-Space Fatigue Orbit
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '压缩机相空间轨迹推演' : 'PHASE-SPACE FATIGUE ORBIT'}</span>
                </div>
                <canvas class="lab-canvas" width="680" height="164"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '膜片疲劳度' : 'Diaphragm Wear'}: <strong id="labWearVal">18%</strong></span>
                        <input type="range" id="labWear" min="0" max="100" step="1" value="18">
                    </label>
                    <div class="lab-readout" id="labWearOut"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const slider = container.querySelector('#labWear');
        const wearVal = container.querySelector('#labWearVal');
        const wearOut = container.querySelector('#labWearOut');

        const render = () => {
            const wPct = parseInt(slider.value, 10);
            const dist = wPct / 100;
            wearVal.textContent = `${wPct}%`;

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const cx = w / 2, cy = h / 2;

            // Healthy reference circle
            ctx.strokeStyle = 'rgba(139, 194, 164, 0.35)';
            ctx.setLineDash([4, 4]);
            ctx.beginPath();
            ctx.ellipse(cx, cy, 110, 56, 0, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]);

            // Perturbed phase-space orbit
            ctx.strokeStyle = wPct > 60 ? '#e86548' : '#d9a45b';
            ctx.lineWidth = 2;
            ctx.beginPath();
            for (let i = 0; i <= 180; i++) {
                const a = (i / 180) * Math.PI * 2;
                const harm = 1 + dist * 0.38 * Math.sin(3 * a) + dist * 0.16 * Math.cos(5 * a);
                const x = cx + Math.cos(a) * 110 * harm;
                const y = cy + Math.sin(a + dist * 0.35 * Math.sin(2 * a)) * 56 * harm;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();

            wearOut.innerHTML = wPct > 65
                ? `<span class="warn">${L === 'zh' ? '三次谐波畸变 · 触发预警检修' : '3rd-harmonic distortion · Maintenance alert'}</span>`
                : (L === 'zh' ? `极限环稳定度 <b>${(100 - wPct * 0.72).toFixed(0)}%</b>` : `Limit-cycle stability <b>${(100 - wPct * 0.72).toFixed(0)}%</b>`);
        };
        slider.addEventListener('input', render);
        render();
    } else if (idx === 2) {
        // Lab 2: Interactive Pure-JS Software 3D Rasterizer (echoing pillow-film)
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '纯手写软件 3D 光栅器（画家算法消隐）' : 'PURE-JS SOFTWARE 3D RASTERIZER'}</span>
                    <label class="lab-toggle">
                        <input type="checkbox" id="labWireToggle">
                        <span>${L === 'zh' ? '仅线框模式' : 'Wireframe Only'}</span>
                    </label>
                </div>
                <canvas class="lab-canvas" width="680" height="170"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '焦距 FOV' : 'Focal Length'}: <strong id="labFovVal">3.0</strong></span>
                        <input type="range" id="labFov" min="1.7" max="5.0" step="0.1" value="3.0">
                    </label>
                    <div class="lab-readout" id="lab3dStat">20 tris · painter's z-sort · 0 WebGL</div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const fovSlider = container.querySelector('#labFov');
        const fovVal = container.querySelector('#labFovVal');
        const wireToggle = container.querySelector('#labWireToggle');
        const statEl = container.querySelector('#lab3dStat');

        const PHI = (1 + Math.sqrt(5)) / 2;
        const V = [[-1,PHI,0],[1,PHI,0],[-1,-PHI,0],[1,-PHI,0],[0,-1,PHI],[0,1,PHI],[0,-1,-PHI],[0,1,-PHI],[PHI,0,-1],[PHI,0,1],[-PHI,0,-1],[-PHI,0,1]].map(([x,y,z]) => {
            const l = Math.hypot(x,y,z); return [x/l,y/l,z/l];
        });
        const F = [[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];

        let raf = null;
        let t0 = performance.now();
        const loop = (now) => {
            const t = (now - t0) / 1000;
            const fov = parseFloat(fovSlider.value);
            fovVal.textContent = fov.toFixed(1);
            const wireOnly = wireToggle.checked;

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const cx = w / 2, cy = h / 2, rad = 58;

            const ax = t * 0.7, ay = t * 1.05;
            const cxA = Math.cos(ax), sxA = Math.sin(ax), cyA = Math.cos(ay), syA = Math.sin(ay);
            const rv = V.map(([x,y,z]) => {
                const x1 = x * cyA - z * syA, z1 = x * syA + z * cyA;
                const y2 = y * cxA - z1 * sxA, z2 = y * sxA + z1 * cxA;
                const sc = fov / (fov - z2);
                return [cx + x1 * rad * sc, cy + y2 * rad * sc, z2, x1, y2, z2];
            });

            const tris = [];
            for (const [a,b,c] of F) {
                const v0 = rv[a], v1 = rv[b], v2 = rv[c];
                const cross = (v1[0]-v0[0])*(v2[1]-v0[1]) - (v1[1]-v0[1])*(v2[0]-v0[0]);
                if (!wireOnly && cross <= 0) continue;
                const nl = Math.max(0.15, (-0.4*(v0[3]+v1[3]+v2[3]) - 0.55*(v0[4]+v1[4]+v2[4]) + 0.7*(v0[5]+v1[5]+v2[5])) / 3);
                tris.push({ v0, v1, v2, z: (v0[2]+v1[2]+v2[2])/3, nl });
            }
            tris.sort((a,b) => a.z - b.z);
            for (const tri of tris) {
                ctx.beginPath();
                ctx.moveTo(tri.v0[0], tri.v0[1]);
                ctx.lineTo(tri.v1[0], tri.v1[1]);
                ctx.lineTo(tri.v2[0], tri.v2[1]);
                ctx.closePath();
                if (!wireOnly) {
                    const g = Math.round(70 + tri.nl * 140);
                    ctx.fillStyle = `rgba(${g}, ${Math.round(g*0.78)}, ${Math.round(g*1.06)}, 0.65)`;
                    ctx.fill();
                }
                ctx.strokeStyle = tri.nl > 0.72 ? '#e86548' : 'rgba(199,164,214,0.85)';
                ctx.lineWidth = 1.25;
                ctx.stroke();
            }
            statEl.textContent = `${tris.length} / 20 faces drawn · software rasterizer`;
            raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        cleanup = () => { if (raf) cancelAnimationFrame(raf); };
    } else if (idx === 8) {
        // Lab 8: Gradient Descent Ill-Conditioned Valley Lab
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '病态曲率与梯度下降对比' : 'CONDITION NUMBER κ & MOMENTUM'}</span>
                </div>
                <canvas class="lab-canvas" width="680" height="172"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '曲率比 κ' : 'Condition κ'}: <strong id="labKapVal">12</strong></span>
                        <input type="range" id="labKap" min="2" max="24" step="1" value="12">
                    </label>
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '步长 η' : 'Step η'}: <strong id="labLrVal">0.14</strong></span>
                        <input type="range" id="labLr" min="0.03" max="0.22" step="0.01" value="0.14">
                    </label>
                    <div class="lab-readout" id="labGdStat"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const kapSlider = container.querySelector('#labKap');
        const lrSlider = container.querySelector('#labLr');
        const kapVal = container.querySelector('#labKapVal');
        const lrVal = container.querySelector('#labLrVal');
        const stat = container.querySelector('#labGdStat');

        const render = () => {
            const kappa = parseFloat(kapSlider.value);
            const lr = parseFloat(lrSlider.value);
            kapVal.textContent = String(kappa);
            lrVal.textContent = lr.toFixed(2);

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const cx = w / 2, cy = h / 2;

            // Contours for f(x, y) = 0.5 * (x^2 + kappa * y^2)
            for (let s = 1; s <= 5; s++) {
                ctx.strokeStyle = 'rgba(135, 178, 212, 0.2)';
                ctx.beginPath();
                ctx.ellipse(cx, cy, s * 56, (s * 56) / Math.sqrt(kappa), 0, 0, Math.PI * 2);
                ctx.stroke();
            }

            // Simulate Vanilla GD
            let x = -2.4, y = 0.72;
            const gdPts = [[x, y]];
            for (let i = 0; i < 36; i++) {
                x -= lr * x;
                y -= lr * kappa * y;
                gdPts.push([x, y]);
                if (Math.hypot(x, y) > 12) break;
            }
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            gdPts.forEach(([px, py], i) => {
                const sx = cx + px * 92;
                const sy = cy - py * 75;
                if (i === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            });
            ctx.stroke();

            // Simulate Momentum GD (beta = 0.78)
            let mx = -2.4, my = 0.72, vx = 0, vy = 0;
            const mPts = [[mx, my]];
            for (let i = 0; i < 36; i++) {
                vx = 0.76 * vx - lr * 0.55 * mx;
                vy = 0.76 * vy - lr * 0.55 * kappa * my;
                mx += vx;
                my += vy;
                mPts.push([mx, my]);
            }
            ctx.strokeStyle = '#87b2d4';
            ctx.lineWidth = 2;
            ctx.beginPath();
            mPts.forEach(([px, py], i) => {
                const sx = cx + px * 92;
                const sy = cy - py * 75;
                if (i === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            });
            ctx.stroke();

            const diverged = Math.hypot(gdPts[gdPts.length - 1][0], gdPts[gdPts.length - 1][1]) > 4;
            stat.innerHTML = diverged
                ? `<span class="warn">${L === 'zh' ? '普通梯度震荡发散' : 'Vanilla GD diverges'}</span> · <span style="color:#87b2d4">${L === 'zh' ? '动量收敛' : 'Momentum converges'}</span>`
                : `<span style="color:#e86548">GD</span> vs <span style="color:#87b2d4">${L === 'zh' ? '动量法' : 'Momentum'}</span>`;
        };
        kapSlider.addEventListener('input', render);
        lrSlider.addEventListener('input', render);
        render();
    } else if (idx === 9) {
        // Lab 9: Interactive Euclidean Rhythm Generator E(k, n)
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? 'BJORKLUND 欧几里得节奏发生器' : 'EUCLIDEAN RHYTHM GENERATOR'}</span>
                    <button class="lab-btn" id="labEucPlay" type="button">▶ ${L === 'zh' ? '试听节奏' : 'Audition'}</button>
                </div>
                <canvas class="lab-canvas" width="680" height="172"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '脉冲 k' : 'Pulses k'}: <strong id="labKVal">5</strong></span>
                        <input type="range" id="labK" min="1" max="16" step="1" value="5">
                    </label>
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '总步数 n' : 'Steps n'}: <strong id="labNVal">16</strong></span>
                        <input type="range" id="labN" min="4" max="16" step="1" value="16">
                    </label>
                    <div class="lab-readout" id="labEucName"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const kSlider = container.querySelector('#labK');
        const nSlider = container.querySelector('#labN');
        const kVal = container.querySelector('#labKVal');
        const nVal = container.querySelector('#labNVal');
        const playBtn = container.querySelector('#labEucPlay');
        const nameEl = container.querySelector('#labEucName');

        let activeStep = -1;
        const draw = () => {
            const n = parseInt(nSlider.value, 10);
            let k = parseInt(kSlider.value, 10);
            if (k > n) { k = n; kSlider.value = String(n); }
            kSlider.max = String(n);
            kVal.textContent = String(k);
            nVal.textContent = String(n);

            const pat = bjorklund(k, n);
            sonicEngine?.recomputeEuclidean(k, n);
            const ethno = RHYTHM_NAMES[`${k},${n}`];
            nameEl.innerHTML = `<b>E(${k},${n})</b>` + (ethno ? ` · ${ethno}` : '');

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            // Left: Polygon clock
            const cx = 136, cy = h / 2, rad = 58;
            ctx.strokeStyle = 'rgba(240,237,228,0.18)';
            ctx.beginPath();
            ctx.arc(cx, cy, rad, 0, Math.PI * 2);
            ctx.stroke();

            const verts = [];
            for (let i = 0; i < n; i++) {
                const a = (i / n) * Math.PI * 2 - Math.PI / 2;
                const vx = cx + Math.cos(a) * rad, vy = cy + Math.sin(a) * rad;
                if (pat[i]) verts.push([vx, vy, i]);
            }
            if (verts.length > 1) {
                ctx.strokeStyle = '#e86548';
                ctx.lineWidth = 1.6;
                ctx.beginPath();
                verts.forEach(([vx, vy], idxPt) => idxPt === 0 ? ctx.moveTo(vx, vy) : ctx.lineTo(vx, vy));
                ctx.closePath();
                ctx.stroke();
            }
            for (let i = 0; i < n; i++) {
                const a = (i / n) * Math.PI * 2 - Math.PI / 2;
                const vx = cx + Math.cos(a) * rad, vy = cy + Math.sin(a) * rad;
                const isNow = activeStep === i;
                ctx.fillStyle = isNow ? '#fff' : (pat[i] ? '#e86548' : 'rgba(240,237,228,0.22)');
                ctx.beginPath();
                ctx.arc(vx, vy, isNow ? 6 : (pat[i] ? 4.5 : 2.5), 0, Math.PI * 2);
                ctx.fill();
            }

            // Right: Linear step grid
            const startX = 250, stepW = Math.min(24, (w - 270) / n);
            for (let i = 0; i < n; i++) {
                const bx = startX + i * stepW;
                const by = cy - 12;
                const isNow = activeStep === i;
                ctx.fillStyle = pat[i] ? (isNow ? '#fff' : '#e86548') : (isNow ? 'rgba(255,255,255,0.25)' : 'rgba(240,237,228,0.1)');
                ctx.fillRect(bx, by, stepW - 4, 24);
            }
        };

        kSlider.addEventListener('input', draw);
        nSlider.addEventListener('input', draw);
        playBtn.addEventListener('click', () => {
            const k = parseInt(kSlider.value, 10);
            const n = parseInt(nSlider.value, 10);
            sonicEngine?.auditionEuclideanOnce(k, n, (s) => {
                activeStep = s;
                draw();
            });
        });
        draw();
    } else if (idx === 10) {
        // Lab 10: Context Length & Softmax Attention Dilution
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '长上下文注意力稀释模拟' : 'CONTEXT LENGTH & ATTENTION DILUTION'}</span>
                </div>
                <canvas class="lab-canvas" width="680" height="164"></canvas>
                <div class="lab-controls">
                    <label class="lab-slider-wrap">
                        <span>${L === 'zh' ? '上下文长度 N' : 'Context N'}: <strong id="labCtxVal">16k</strong></span>
                        <input type="range" id="labCtx" min="1" max="128" step="1" value="16">
                    </label>
                    <div class="lab-readout" id="labCtxStat"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const slider = container.querySelector('#labCtx');
        const valEl = container.querySelector('#labCtxVal');
        const statEl = container.querySelector('#labCtxStat');

        const render = () => {
            const nK = parseInt(slider.value, 10);
            valEl.textContent = `${nK}k tokens`;
            const dilution = Math.log2(nK + 1) / Math.log2(129);
            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);

            const bars = 28;
            const bw = (w - 40) / bars;
            const baseY = h - 22;
            const peakAtt = Math.max(0.06, 0.92 * Math.pow(1 - dilution * 0.85, 1.3));
            const noiseFloor = (1 - peakAtt) / (bars - 1);

            for (let i = 0; i < bars; i++) {
                const weight = i === 2 ? peakAtt : noiseFloor * (0.6 + 0.8 * Math.abs(Math.sin(i * 2.1)));
                const bh = Math.min(h - 36, weight * (h * 1.45));
                ctx.fillStyle = i === 2 ? '#e86548' : 'rgba(139, 194, 164, 0.45)';
                ctx.fillRect(20 + i * bw + 2, baseY - bh, bw - 4, bh);
            }
            const snrDb = Math.max(1.2, 22 - dilution * 19.5);
            statEl.innerHTML = L === 'zh'
                ? `关键指令权重 <b>${(peakAtt * 100).toFixed(1)}%</b> · 信噪比 <b>${snrDb.toFixed(1)} dB</b>`
                : `Key signal weight <b>${(peakAtt * 100).toFixed(1)}%</b> · SNR <b>${snrDb.toFixed(1)} dB</b>`;
        };
        slider.addEventListener('input', render);
        render();
    } else if (idx === 11) {
        // Lab 11: Just Intonation 3:2 vs 12-TET Beating
        container.innerHTML = `
            <div class="lab-box">
                <div class="lab-head">
                    <span class="lab-kicker">LIVE LAB · ${L === 'zh' ? '纯律 3:2 与十二平均律拍频' : 'JUST 3:2 vs 12-TET BEATING'}</span>
                    <div class="lab-btn-group">
                        <button class="lab-btn active" id="labJustBtn" type="button">3:2 (1.5000)</button>
                        <button class="lab-btn" id="labTetBtn" type="button">2^(7/12) (1.4983)</button>
                    </div>
                </div>
                <canvas class="lab-canvas" width="680" height="164"></canvas>
                <div class="lab-controls">
                    <button class="lab-btn" id="labTonePlay" type="button">▶ ${L === 'zh' ? '试听当前音程（2秒）' : 'Play Interval (2s)'}</button>
                    <div class="lab-readout" id="labTuneStat"></div>
                </div>
            </div>
        `;
        const canvas = container.querySelector('.lab-canvas');
        const justBtn = container.querySelector('#labJustBtn');
        const tetBtn = container.querySelector('#labTetBtn');
        const playBtn = container.querySelector('#labTonePlay');
        const statEl = container.querySelector('#labTuneStat');
        let mode = 'just';

        const draw = () => {
            justBtn.classList.toggle('active', mode === 'just');
            tetBtn.classList.toggle('active', mode === '12tet');
            sonicEngine?.setTuningMode(mode);

            const ctx = canvas.getContext('2d');
            const w = canvas.width, h = canvas.height;
            ctx.clearRect(0, 0, w, h);
            const cy = h / 2;

            // Plot interference waveform over longer window to reveal beating in 12-TET
            const ratio = mode === 'just' ? 1.5 : 1.4983;
            ctx.strokeStyle = mode === 'just' ? '#8bc2a4' : '#e86548';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let x = 16; x <= w - 16; x += 2) {
                const u = (x - 16) / (w - 32);
                const t = u * 180;
                const y = cy + (Math.sin(t * Math.PI * 2) + Math.sin(t * ratio * Math.PI * 2)) * 28;
                if (x === 16) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            statEl.innerHTML = mode === 'just'
                ? (L === 'zh' ? '整数比严格锁相 · <b>0 Hz 拍频</b>（无晃动）' : 'Exact integer ratio · <b>0.0 Hz beating</b>')
                : (L === 'zh' ? '相差 1.96 音分 · <b>缓慢振幅拍频晃动</b>' : 'Offset -1.96 cents · <b>audible amplitude beating</b>');
        };
        justBtn.addEventListener('click', () => { mode = 'just'; draw(); });
        tetBtn.addEventListener('click', () => { mode = '12tet'; draw(); });
        playBtn.addEventListener('click', () => sonicEngine?.auditionTuning(mode));
        draw();
    }

    return cleanup;
}
