/**
 * 12 Live Generative Record Cover Artworks
 * Only the centered active sleeve animates at 60fps; off-center sleeves keep a static rendered frame.
 */

// Pure-JS Icosahedron Software 3D Rasterizer geometry for ZH-03 (pillow-film)
const PHI = (1 + Math.sqrt(5)) / 2;
const ICO_VERTS = [
    [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
    [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
    [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1]
].map(([x, y, z]) => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
});

const ICO_FACES = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]
];

function computeEuclidean(k, n) {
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

export function drawGenerativeCover(canvas, idx, timeSec, pointer = { x: 0, y: 0 }, beatState = { step: 0 }) {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    switch (idx) {
        case 0: {
            // ZH-01: H2 Station Cloud Warning — multi-channel pressure stream + CUSUM anomaly boxes
            ctx.strokeStyle = 'rgba(139, 194, 164, 0.16)';
            ctx.lineWidth = 1;
            for (let y = 0.25; y <= 0.75; y += 0.25) {
                ctx.beginPath();
                ctx.moveTo(w * 0.07, h * y);
                ctx.lineTo(w * 0.93, h * y);
                ctx.stroke();
            }
            const tShift = timeSec * 1.6;
            // Trace 1: Baseline pressure
            ctx.strokeStyle = 'rgba(139, 194, 164, 0.55)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            for (let x = 20; x <= w - 20; x += 3) {
                const u = x / w;
                const y = cy + 28 + Math.sin(u * 14 - tShift) * 7 + Math.sin(u * 37 + tShift * 2) * 3;
                if (x === 20) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Trace 2: Edge spike & CUSUM envelope
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 2;
            ctx.beginPath();
            let anomalyX = -1, anomalyY = cy;
            for (let x = 20; x <= w - 20; x += 2.5) {
                const u = x / w;
                const phase = ((u * 2.2 - timeSec * 0.28) % 1 + 1) % 1;
                const spike = Math.exp(-Math.pow((phase - 0.68) / 0.028, 2)) * 56;
                const y = cy - 6 - spike + Math.sin(u * 28 - tShift * 1.4) * 5 + Math.cos(u * 61) * 2.5;
                if (spike > 38 && anomalyX < 0) {
                    anomalyX = x;
                    anomalyY = y;
                }
                if (x === 20) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            if (anomalyX > 0) {
                ctx.strokeStyle = 'rgba(232, 101, 72, 0.8)';
                ctx.lineWidth = 1.2;
                ctx.strokeRect(anomalyX - 12, anomalyY - 12, 24, 24);
                ctx.fillStyle = '#e86548';
                ctx.beginPath();
                ctx.arc(anomalyX, anomalyY, 3.8, 0, Math.PI * 2);
                ctx.fill();
            }
            break;
        }
        case 1: {
            // ZH-02: Compressor Predictive Maintenance — crank-rod phase-space attractor
            const dist = 0.25 + 0.2 * Math.sin(timeSec * 0.7 + pointer.x * 1.5);
            ctx.strokeStyle = 'rgba(217, 164, 91, 0.18)';
            ctx.strokeRect(w * 0.14, h * 0.24, w * 0.72, h * 0.52);

            ctx.strokeStyle = '#d9a45b';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            const steps = 160;
            for (let i = 0; i <= steps; i++) {
                const a = (i / steps) * Math.PI * 2;
                const r = (w * 0.25) * (1 + dist * Math.sin(3 * a + timeSec * 0.9) * 0.35);
                const x = cx + Math.cos(a) * r;
                const y = cy + Math.sin(a + 0.18 * Math.sin(2 * a)) * r * 0.72;
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.stroke();

            // Moving phase tracer
            const ta = timeSec * 1.9;
            const tr = (w * 0.25) * (1 + dist * Math.sin(3 * ta + timeSec * 0.9) * 0.35);
            const px = cx + Math.cos(ta) * tr;
            const py = cy + Math.sin(ta + 0.18 * Math.sin(2 * ta)) * tr * 0.72;
            ctx.fillStyle = '#e86548';
            ctx.beginPath();
            ctx.arc(px, py, 4.5, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 2: {
            // ZH-03: pillow-film — genuine pure-JS Software 3D Rasterizer (painter's algo + culling)
            const ax = timeSec * 0.52 + pointer.y * 0.7;
            const ay = timeSec * 0.78 + pointer.x * 0.9;
            const cxA = Math.cos(ax), sxA = Math.sin(ax);
            const cyA = Math.cos(ay), syA = Math.sin(ay);
            const radius = w * 0.27;

            const rotVerts = ICO_VERTS.map(([x, y, z]) => {
                const x1 = x * cyA - z * syA;
                const z1 = x * syA + z * cyA;
                const y2 = y * cxA - z1 * sxA;
                const z2 = y * sxA + z1 * cxA;
                const fov = 3.2;
                const scale = fov / (fov - z2);
                return [cx + x1 * radius * scale, cy + y2 * radius * scale, z2, x1, y2, z2];
            });

            const tris = [];
            for (const [i0, i1, i2] of ICO_FACES) {
                const v0 = rotVerts[i0], v1 = rotVerts[i1], v2 = rotVerts[i2];
                // 2D cross product for backface culling
                const cross = (v1[0] - v0[0]) * (v2[1] - v0[1]) - (v1[1] - v0[1]) * (v2[0] - v0[0]);
                if (cross <= 0) continue;
                const avgZ = (v0[2] + v1[2] + v2[2]) / 3;
                // Lambert shading from top-left light
                const nx = (v0[3] + v1[3] + v2[3]) / 3;
                const ny = (v0[4] + v1[4] + v2[4]) / 3;
                const nz = (v0[5] + v1[5] + v2[5]) / 3;
                const nl = Math.max(0.15, (-0.5 * nx - 0.55 * ny + 0.67 * nz));
                tris.push({ v0, v1, v2, avgZ, nl });
            }
            tris.sort((a, b) => a.avgZ - b.avgZ);

            for (const t of tris) {
                ctx.beginPath();
                ctx.moveTo(t.v0[0], t.v0[1]);
                ctx.lineTo(t.v1[0], t.v1[1]);
                ctx.lineTo(t.v2[0], t.v2[1]);
                ctx.closePath();
                const shade = Math.round(45 + t.nl * 125);
                ctx.fillStyle = `rgba(${Math.round(shade * 0.92)}, ${Math.round(shade * 0.72)}, ${Math.round(shade * 1.05)}, 0.48)`;
                ctx.fill();
                ctx.strokeStyle = t.nl > 0.75 ? '#e86548' : 'rgba(199, 164, 214, 0.85)';
                ctx.lineWidth = 1.25;
                ctx.stroke();
            }
            break;
        }
        case 3: {
            // ZH-04: AI Passport Feishu Firmware — ESP32-C3 pin pulse timing & BLE packets
            const box = w * 0.34;
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 1.6;
            ctx.strokeRect(cx - box / 2, cy - box / 2, box, box);
            ctx.strokeStyle = 'rgba(245,239,230,0.28)';
            ctx.strokeRect(cx - box * 0.28, cy - box * 0.28, box * 0.56, box * 0.56);

            // Animated pin traces
            const pinOffsets = [-0.28, 0, 0.28];
            pinOffsets.forEach((off, idxPin) => {
                const pos = off * box;
                const active = Math.sin(timeSec * 4.5 + idxPin * 1.7) > 0.1;
                ctx.strokeStyle = active ? '#e86548' : 'rgba(245, 239, 230, 0.4)';
                ctx.lineWidth = active ? 2 : 1.2;
                ctx.beginPath();
                ctx.moveTo(cx + pos, cy - box / 2);
                ctx.lineTo(cx + pos, cy - box / 2 - 22);
                ctx.moveTo(cx + pos, cy + box / 2);
                ctx.lineTo(cx + pos, cy + box / 2 + 22);
                ctx.moveTo(cx - box / 2, cy + pos);
                ctx.lineTo(cx - box / 2 - 22, cy + pos);
                ctx.moveTo(cx + box / 2, cy + pos);
                ctx.lineTo(cx + box / 2 + 22, cy + pos);
                ctx.stroke();
            });
            // Heartbeat LED
            const ledAlpha = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(timeSec * 3.8), 4);
            ctx.fillStyle = `rgba(232, 101, 72, ${ledAlpha.toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(cx, cy, 5, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 4: {
            // ZH-05: no-gradle-apk-cookbook — 4-stage deterministic CLI pipeline
            const stages = [0.16, 0.38, 0.60, 0.82];
            const prog = (timeSec * 0.45) % 1;
            const pulseX = w * (0.16 + prog * 0.66);

            ctx.strokeStyle = 'rgba(241, 238, 230, 0.35)';
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(w * 0.16, cy);
            ctx.lineTo(w * 0.82, cy);
            ctx.stroke();

            stages.forEach((sx, si) => {
                const bx = w * sx - 16;
                const by = cy - 16;
                const hit = Math.abs(pulseX - w * sx) < 22;
                ctx.fillStyle = hit ? 'rgba(232, 101, 72, 0.25)' : 'rgba(139, 194, 164, 0.08)';
                ctx.strokeStyle = si === 3 || hit ? '#e86548' : 'rgba(139, 194, 164, 0.72)';
                ctx.lineWidth = hit ? 2 : 1.3;
                ctx.fillRect(bx, by, 32, 32);
                ctx.strokeRect(bx, by, 32, 32);
            });
            ctx.fillStyle = '#e86548';
            ctx.beginPath();
            ctx.arc(pulseX, cy, 4, 0, Math.PI * 2);
            ctx.fill();
            break;
        }
        case 5: {
            // ZH-06: hardware-tutorials — dual UART / BLE logic analyzer stream
            const traces = [0.36, 0.52, 0.68];
            traces.forEach((ty, ti) => {
                const yBase = h * ty;
                ctx.strokeStyle = ti === 2 ? '#e86548' : 'rgba(135, 178, 212, 0.7)';
                ctx.lineWidth = ti === 2 ? 1.7 : 1.25;
                ctx.beginPath();
                const speed = (ti + 1) * 1.4;
                for (let x = 24; x <= w - 24; x += 12) {
                    const bit = Math.sin(x * 0.09 + timeSec * speed + ti * 2.1) > 0 ? -10 : 10;
                    if (x === 24) ctx.moveTo(x, yBase + bit);
                    else {
                        ctx.lineTo(x, yBase + bit);
                        ctx.lineTo(x + 12, yBase + bit);
                    }
                }
                ctx.stroke();
            });
            break;
        }
        case 6: {
            // ZH-07: agent-orchestra — 4-node cyclic graph with traveling token
            const r = w * 0.23;
            ctx.strokeStyle = 'rgba(212, 180, 106, 0.35)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.arc(cx, cy, r, 0, Math.PI * 2);
            ctx.stroke();

            const pts = [0, 1, 2, 3].map(k => {
                const a = (k * Math.PI) / 2 - Math.PI / 2;
                return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
            });
            // Orbiting verification packet
            const tokA = timeSec * 1.6;
            const tx = cx + Math.cos(tokA) * r;
            const ty = cy + Math.sin(tokA) * r;
            ctx.fillStyle = '#e86548';
            ctx.beginPath();
            ctx.arc(tx, ty, 4, 0, Math.PI * 2);
            ctx.fill();

            pts.forEach(([px, py], k) => {
                const near = Math.hypot(px - tx, py - ty) < 20;
                ctx.fillStyle = '#1f201c';
                ctx.strokeStyle = near || k === 3 ? '#e86548' : '#d4b46a';
                ctx.lineWidth = near ? 2.2 : 1.5;
                ctx.beginPath();
                ctx.arc(px, py, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            });
            break;
        }
        case 7: {
            // ZH-08: hermes-skills — modular 2x2 skill matrix with mini sparkline
            const pads = [[0.24, 0.28], [0.54, 0.28], [0.24, 0.54], [0.54, 0.54]];
            const bw = w * 0.22, bh = h * 0.20;
            pads.forEach(([rx, ry], k) => {
                const bx = w * rx, by = h * ry;
                ctx.strokeStyle = k === 1 ? '#e86548' : 'rgba(160, 168, 216, 0.55)';
                ctx.lineWidth = k === 1 ? 1.6 : 1.1;
                ctx.strokeRect(bx, by, bw, bh);
                // Live micro sparkline inside each tile
                ctx.beginPath();
                for (let i = 0; i <= 10; i++) {
                    const px = bx + 6 + (bw - 12) * (i / 10);
                    const py = by + bh * 0.55 + Math.sin(i * 0.9 + timeSec * 2 + k) * (bh * 0.25);
                    if (i === 0) ctx.moveTo(px, py);
                    else ctx.lineTo(px, py);
                }
                ctx.stroke();
            });
            break;
        }
        case 8: {
            // ZH-09: Geometry of Gradient Descent — elliptical valley + steepest zigzag
            for (let s = 1; s <= 3; s++) {
                ctx.strokeStyle = `rgba(135, 178, 212, ${0.18 + s * 0.14})`;
                ctx.lineWidth = 1.2;
                ctx.beginPath();
                ctx.ellipse(cx, cy, w * 0.12 * s, h * 0.055 * s, 0, 0, Math.PI * 2);
                ctx.stroke();
            }
            // Animated zigzag descent
            const cycle = (timeSec * 0.45) % 1;
            const steps = 8;
            let px = -0.82, py = 0.72;
            const pts = [[px, py]];
            for (let i = 0; i < steps; i++) {
                px = px * 0.68;
                py = -py * 0.78;
                pts.push([px, py]);
            }
            const activeIdx = cycle * steps;
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 1.8;
            ctx.beginPath();
            for (let i = 0; i < pts.length - 1; i++) {
                if (i > activeIdx) break;
                const frac = Math.min(1, activeIdx - i);
                const x0 = cx + pts[i][0] * w * 0.34;
                const y0 = cy + pts[i][1] * h * 0.16;
                const x1 = cx + (pts[i][0] + (pts[i + 1][0] - pts[i][0]) * frac) * w * 0.34;
                const y1 = cy + (pts[i][1] + (pts[i + 1][1] - pts[i][1]) * frac) * h * 0.16;
                if (i === 0) ctx.moveTo(x0, y0);
                ctx.lineTo(x1, y1);
            }
            ctx.stroke();
            break;
        }
        case 9: {
            // ZH-10: 2,000-Year-Old Drum Machine — Euclidean Polygon E(5,16) + E(3,8)
            const rOuter = w * 0.28;
            const pat = computeEuclidean(5, 16);
            ctx.strokeStyle = 'rgba(242, 238, 231, 0.2)';
            ctx.lineWidth = 1.1;
            ctx.beginPath();
            ctx.arc(cx, cy, rOuter, 0, Math.PI * 2);
            ctx.stroke();

            const vertices = [];
            for (let i = 0; i < 16; i++) {
                const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
                const vx = cx + Math.cos(a) * rOuter;
                const vy = cy + Math.sin(a) * rOuter;
                if (pat[i]) vertices.push([vx, vy, i]);
            }
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            vertices.forEach(([vx, vy], k) => {
                if (k === 0) ctx.moveTo(vx, vy);
                else ctx.lineTo(vx, vy);
            });
            ctx.closePath();
            ctx.stroke();

            const sweepAngle = ((beatState?.step ?? (timeSec * 6)) % 16) / 16 * Math.PI * 2 - Math.PI / 2;
            ctx.strokeStyle = 'rgba(242, 238, 231, 0.35)';
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(sweepAngle) * rOuter, cy + Math.sin(sweepAngle) * rOuter);
            ctx.stroke();

            vertices.forEach(([vx, vy, stepIdx]) => {
                const isNow = Math.floor((beatState?.step ?? (timeSec * 6)) % 16) === stepIdx;
                ctx.fillStyle = isNow ? '#fff' : '#e86548';
                ctx.beginPath();
                ctx.arc(vx, vy, isNow ? 5.5 : 3.5, 0, Math.PI * 2);
                ctx.fill();
            });
            break;
        }
        case 10: {
            // ZH-11: Why AI Gets Dumber — Softmax attention dilution across increasing context N
            const phase = 0.5 + 0.5 * Math.sin(timeSec * 0.75);
            const bars = 12;
            const totalW = w * 0.72;
            const startX = (w - totalW) / 2;
            const baseY = h * 0.70;
            for (let i = 0; i < bars; i++) {
                const sharp = i === 1 ? 1.0 : Math.exp(-i * 0.55) * 0.25;
                const flat = 0.16 + 0.08 * Math.sin(i * 1.4 + timeSec);
                const val = sharp * (1 - phase * 0.82) + flat * (phase * 0.82);
                const bh = val * h * 0.38;
                const bx = startX + i * (totalW / bars) + 2;
                const bw = (totalW / bars) - 4;
                ctx.fillStyle = i === 1 ? '#e86548' : 'rgba(139, 194, 164, 0.45)';
                ctx.fillRect(bx, baseY - bh, bw, bh);
            }
            ctx.strokeStyle = 'rgba(240, 237, 228, 0.22)';
            ctx.beginPath();
            ctx.moveTo(startX, baseY);
            ctx.lineTo(startX + totalW, baseY);
            ctx.stroke();
            break;
        }
        case 11:
        default: {
            // ZH-12: Math Inside Music Theory — 3:2 Lissajous / Harmonic Fifth wave interference
            const detune = 0.025 * Math.sin(timeSec * 0.6);
            ctx.strokeStyle = 'rgba(217, 180, 98, 0.45)';
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            for (let t = 0; t <= Math.PI * 2; t += 0.04) {
                const x = cx + Math.sin(2 * t + timeSec * 0.7) * (w * 0.30);
                const y = cy + Math.sin((3 + detune) * t + timeSec * 1.1) * (h * 0.22);
                if (t === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();

            // Pure harmonic wave overlay
            ctx.strokeStyle = '#e86548';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            for (let x = 26; x <= w - 26; x += 3) {
                const u = (x - 26) / (w - 52);
                const y = cy + (Math.sin(u * Math.PI * 4 + timeSec * 2) + Math.sin(u * Math.PI * 6 + timeSec * 3)) * 18;
                if (x === 26) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.stroke();
            break;
        }
    }
}
