/**
 * Nelson-Style Interactive 3D Lanyard & Double-Sided DevOps ID Card
 * Real-time Verlet Rope Integration + Spring Constraints + Angular Momentum
 * Pointer Events (Mouse & Android Touch) with zero external CDN/WebGL dependency.
 */
(function initVerletLanyard() {
    const mount = document.getElementById('lanyardMount');
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildQrSvg() {
        const cells = 17;
        const size = 96;
        const cell = size / cells;
        let rects = '';

        function finder(fx, fy) {
            rects += `<rect x="${fx * cell}" y="${fy * cell}" width="${5 * cell}" height="${5 * cell}" fill="#141413"/>`;
            rects += `<rect x="${(fx + 1) * cell}" y="${(fy + 1) * cell}" width="${3 * cell}" height="${3 * cell}" fill="#FFFFFF"/>`;
            rects += `<rect x="${(fx + 2) * cell}" y="${(fy + 2) * cell}" width="${cell}" height="${cell}" fill="#141413"/>`;
        }
        finder(0, 0);
        finder(cells - 5, 0);
        finder(0, cells - 5);

        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r < 6 && c < 6) || (r < 6 && c >= cells - 6) || (r >= cells - 6 && c < 6)) continue;
                if (((r * 31 + c * 17 + r * c * 13) % 11) < 5) {
                    rects += `<rect x="${(c * cell).toFixed(1)}" y="${(r * cell).toFixed(1)}" width="${(cell - 0.4).toFixed(1)}" height="${(cell - 0.4).toFixed(1)}" fill="#141413"/>`;
                }
            }
        }

        return `<svg viewBox="0 0 ${size} ${size}" width="96" height="96" aria-hidden="true">
            <rect width="${size}" height="${size}" fill="#FFFFFF"/>
            ${rects}
            <rect x="37" y="37" width="22" height="22" fill="#EA580C"/>
            <text x="48" y="52" text-anchor="middle" font-family="monospace" font-weight="700" font-size="11" fill="#FFFFFF">DJ</text>
        </svg>`;
    }

    mount.innerHTML = `
        <svg class="lanyard-rope-svg" id="lanyardRopeSvg" aria-hidden="true">
            <defs>
                <path id="verletStrapPath" d="M 150 0 L 150 86" />
                <linearGradient id="strapLightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#101215" />
                    <stop offset="35%" stop-color="#24272D" />
                    <stop offset="55%" stop-color="#181A1E" />
                    <stop offset="100%" stop-color="#0D0F12" />
                </linearGradient>
            </defs>
            <!-- Soft cast shadow -->
            <path id="ropeShadow" fill="none" stroke="rgba(0,0,0,0.22)" stroke-width="29" stroke-linecap="butt" stroke-linejoin="round" />
            <!-- Orange outer accent piping -->
            <path id="ropePiping" fill="none" stroke="#EA580C" stroke-width="27" stroke-linecap="butt" stroke-linejoin="round" />
            <!-- Lit black woven strap core -->
            <path id="ropeCore" fill="none" stroke="#181A1E" stroke-width="22" stroke-linecap="butt" stroke-linejoin="round" />
            <!-- Subtle weave texture dashes -->
            <path id="ropeWeave" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="20" stroke-dasharray="2 4" stroke-linecap="butt" />
            <!-- Lanyard print following the live Verlet curve -->
            <text fill="#F3F3EF" font-family="monospace" font-size="7.5" font-weight="700" letter-spacing="1.1" dy="2.8">
                <textPath href="#verletStrapPath" startOffset="8%">● DJ  DEVIN JODIYUDANTO</textPath>
            </text>
        </svg>

        <!-- Rigidly Connected Assembly: Metal Clip + Circular Hook + Upright 3D ID Card -->
        <div class="lanyard-assembly" id="lanyardAssembly">
            <div class="lanyard-hardware" aria-hidden="true">
                <div class="lanyard-clamp">
                    <span class="clamp-rivet"></span>
                </div>
                <div class="lanyard-swivel"></div>
                <div class="lanyard-hook-ring"></div>
            </div>

            <div class="lanyard-card-3d" id="lanyardCard3d" role="button" tabindex="0" aria-label="Drag to swing or tap to flip 3D Developer ID Card">
                <div class="lanyard-thickness layer-1" aria-hidden="true"></div>
                <div class="lanyard-thickness layer-2" aria-hidden="true"></div>
                <div class="lanyard-thickness layer-3" aria-hidden="true"></div>

                <!-- FRONT FACE -->
                <div class="lanyard-face lanyard-front">
                    <div class="lanyard-glare" id="glareFront" aria-hidden="true"></div>
                    <div class="id-slot" aria-hidden="true"></div>

                    <div class="id-top-row">
                        <span class="id-role-tag">DEVOPS // SRE</span>
                        <div class="id-org-meta">
                            <span class="id-org-name">PT LINK NET TBK</span>
                            <span class="id-org-sub">GKE &bull; EKS &bull; TKE</span>
                        </div>
                    </div>

                    <div class="id-big-title">
                        ENGINEER
                        <span class="id-stamp">VERIFIED</span>
                    </div>

                    <div class="id-center-grid">
                        <div class="id-avatar-frame">
                            <div class="id-avatar-code" aria-hidden="true">
                                apiVersion: apps/v1<br>
                                clusters: [gke, eks, tke]<br>
                                pipeline: azure-devops<br>
                                sec: trivy + akv + eso<br>
                                status: READY
                            </div>
                            <div class="id-monogram-badge">
                                <span class="id-monogram-main">&gt;_DJ</span>
                                <span class="id-monogram-sub">ID: JODYYS-01</span>
                            </div>
                            <div class="id-nameplate">DEVIN JODIYUDANTO</div>
                        </div>
                        <div class="id-vertical-rail">K8S &bull; CI/CD &bull; DEVSECOPS</div>
                    </div>

                    <div class="id-footer">
                        <div>
                            <div class="id-footer-title">PORTFOLIO</div>
                            <div class="id-footer-status">&bull; AVAILABLE FOR WORK</div>
                            <div class="id-footer-url">jodyys.web.id // Bekasi, ID</div>
                        </div>
                        <div class="id-barcode" aria-hidden="true">
                            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
                        </div>
                    </div>
                </div>

                <!-- BACK FACE -->
                <div class="lanyard-face lanyard-back">
                    <div class="lanyard-glare" id="glareBack" aria-hidden="true"></div>
                    <div class="id-slot" aria-hidden="true"></div>

                    <div class="id-back-top">
                        <div>
                            <div class="id-back-title">CONNECT // CARD</div>
                            <div class="id-hazard-bar" aria-hidden="true"></div>
                        </div>
                        <div class="id-org-meta">
                            <span class="id-org-name">BEKASI, ID</span>
                            <span class="id-org-sub">UTC+7 // 2026</span>
                        </div>
                    </div>

                    <div class="id-back-body">
                        <div class="id-qr-panel">
                            <div class="id-qr-label">DIRECT ACCESS // PROFILE</div>
                            <div class="id-qr-box">${buildQrSvg()}</div>
                            <div class="id-back-contacts">
                                <div>devinjody@gmail.com</div>
                                <div class="green">github.com/jodyys</div>
                                <div class="muted">in/devinjodiyudanto</div>
                            </div>
                        </div>
                        <div class="id-back-rail">MULTI-CLOUD &amp; OBSERVABILITY</div>
                    </div>

                    <div class="id-footer id-footer-back">
                        <div class="id-footer-name">DEVIN JODIYUDANTO</div>
                        <div class="id-footer-url">&mdash; DevOps &amp; Cloud Engineer &mdash;</div>
                    </div>
                </div>
            </div>
        </div>
    `;

    const assembly = document.getElementById('lanyardAssembly');
    const card3d = document.getElementById('lanyardCard3d');
    const glareFront = document.getElementById('glareFront');
    const glareBack = document.getElementById('glareBack');
    const ropeShadow = document.getElementById('ropeShadow');
    const ropePiping = document.getElementById('ropePiping');
    const ropeCore = document.getElementById('ropeCore');
    const ropeWeave = document.getElementById('ropeWeave');
    const verletStrapPath = document.getElementById('verletStrapPath');

    // ------------------------------------------------------------------
    // VERLET ROPE SIMULATION PARAMETERS
    // ------------------------------------------------------------------
    const NUM_NODES = 8;
    const CONSTRAINT_ITERS = 10;
    const GRAVITY = 2100; // px/s^2 for realistic card weight
    const DAMPING = 0.988;

    let anchorX = 160;
    const anchorY = 0;
    let restRopeLen = 82;
    let segLen = restRopeLen / (NUM_NODES - 1);

    const nodes = [];
    for (let i = 0; i < NUM_NODES; i++) {
        nodes.push({
            x: anchorX,
            y: anchorY + i * segLen,
            oldX: anchorX,
            oldY: anchorY + i * segLen,
            pinned: i === 0
        });
    }

    // 3D Rotational State (Angular Momentum)
    let rotX = 0;
    let rotY = 0;
    let velRotY = 0;
    let rotZ = 0;
    let velRotZ = 0;
    let flipTarget = 0;

    // Drag State
    let isDragging = false;
    let activePointerId = null;
    let pointerDownClient = { x: 0, y: 0 };
    let grabOffset = { x: 0, y: 0 };
    let lastPointerClient = { x: 0, y: 0 };
    let releaseVel = { x: 0, y: 0 };

    function syncDimensions() {
        const w = mount.clientWidth || 280;
        const isMobile = window.innerWidth <= 992;
        const newAnchorX = w / 2;
        const dx = newAnchorX - anchorX;
        anchorX = newAnchorX;
        restRopeLen = isMobile ? 58 : 82;
        segLen = restRopeLen / (NUM_NODES - 1);

        for (let i = 0; i < NUM_NODES; i++) {
            nodes[i].x += dx;
            nodes[i].oldX += dx;
        }
        nodes[0].x = anchorX;
        nodes[0].y = anchorY;
        nodes[0].oldX = anchorX;
        nodes[0].oldY = anchorY;
    }

    syncDimensions();
    const ro = new ResizeObserver(syncDimensions);
    ro.observe(mount);

    // ------------------------------------------------------------------
    // POINTER EVENTS (TOUCHSCREEN ANDROID + DESKTOP MOUSE)
    // ------------------------------------------------------------------
    function toggleFlip() {
        flipTarget = flipTarget === 0 ? 180 : 0;
    }

    function getLocalPointer(clientX, clientY) {
        const rect = mount.getBoundingClientRect();
        return {
            x: clientX - rect.left,
            y: clientY - rect.top
        };
    }

    assembly.addEventListener('pointerdown', (e) => {
        if (isDragging) return;
        isDragging = true;
        activePointerId = e.pointerId;
        pointerDownClient = { x: e.clientX, y: e.clientY };
        lastPointerClient = { x: e.clientX, y: e.clientY };
        releaseVel = { x: 0, y: 0 };

        const local = getLocalPointer(e.clientX, e.clientY);
        const tip = nodes[NUM_NODES - 1];
        grabOffset = {
            x: tip.x - local.x,
            y: tip.y - local.y
        };

        assembly.setPointerCapture(e.pointerId);
        assembly.classList.add('is-dragging');
    });

    assembly.addEventListener('pointermove', (e) => {
        if (!isDragging || e.pointerId !== activePointerId) return;

        const stepX = e.clientX - lastPointerClient.x;
        const stepY = e.clientY - lastPointerClient.y;
        lastPointerClient = { x: e.clientX, y: e.clientY };

        const local = getLocalPointer(e.clientX, e.clientY);
        let targetX = local.x + grabOffset.x;
        let targetY = local.y + grabOffset.y;

        // Reasonable drag bounds: left, right, down, and up without detaching or covering navbar
        const maxSide = Math.min(260, Math.max(110, window.innerWidth * 0.34));
        const maxStretch = restRopeLen * 2.15;
        const minTopY = 22;

        targetX = Math.max(anchorX - maxSide, Math.min(anchorX + maxSide, targetX));
        targetY = Math.max(minTopY, Math.min(anchorY + maxStretch, targetY));

        // Clamp radial distance so rope stretches elastically within realistic limit
        const rx = targetX - anchorX;
        const ry = targetY - anchorY;
        const dist = Math.hypot(rx, ry);
        if (dist > maxStretch) {
            const scale = maxStretch / dist;
            targetX = anchorX + rx * scale;
            targetY = anchorY + ry * scale;
        }

        const tip = nodes[NUM_NODES - 1];
        releaseVel.x = releaseVel.x * 0.45 + stepX * 0.55;
        releaseVel.y = releaseVel.y * 0.45 + stepY * 0.55;

        // Zero-lag direct tracking of tip particle
        tip.oldX = tip.x;
        tip.oldY = tip.y;
        tip.x = targetX;
        tip.y = targetY;

        // Couple horizontal drag speed to 3D yaw & roll
        velRotY += stepX * 0.48;
        velRotZ -= stepX * 0.14;
    });

    function handlePointerRelease(e) {
        if (!isDragging || e.pointerId !== activePointerId) return;
        isDragging = false;

        try {
            assembly.releasePointerCapture(e.pointerId);
        } catch {
            // Pointer capture already released
        }
        activePointerId = null;
        assembly.classList.remove('is-dragging');

        // Inject release momentum into the tip Verlet particle
        const tip = nodes[NUM_NODES - 1];
        const clampedVx = Math.max(-28, Math.min(28, releaseVel.x * 1.15));
        const clampedVy = Math.max(-24, Math.min(24, releaseVel.y * 1.15));
        tip.oldX = tip.x - clampedVx;
        tip.oldY = tip.y - clampedVy;

        // Quick tap without dragging flips the ID card 180°
        const dragDist = Math.hypot(e.clientX - pointerDownClient.x, e.clientY - pointerDownClient.y);
        if (dragDist < 6) {
            toggleFlip();
        }
    }

    assembly.addEventListener('pointerup', handlePointerRelease);
    assembly.addEventListener('pointercancel', handlePointerRelease);

    card3d.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
        }
    });

    // ------------------------------------------------------------------
    // VERLET INTEGRATION + SPRING CONSTRAINT SOLVER
    // ------------------------------------------------------------------
    function stepVerlet(dt, elapsedSec) {
        const dtSq = dt * dt;

        // 1. Integrate positions
        for (let i = 1; i < NUM_NODES; i++) {
            const n = nodes[i];
            if (isDragging && i === NUM_NODES - 1) continue;

            const vx = (n.x - n.oldX) * DAMPING;
            const vy = (n.y - n.oldY) * DAMPING;

            n.oldX = n.x;
            n.oldY = n.y;

            // Very subtle air-current idle motion only when near equilibrium
            let idleAx = 0;
            if (!prefersReducedMotion && !isDragging && i === NUM_NODES - 1) {
                idleAx = Math.sin(elapsedSec * 1.15) * 18;
            }

            n.x += vx + idleAx * dtSq;
            n.y += vy + GRAVITY * dtSq;
        }

        // 2. Relax distance constraints (keeps strap taut & connected)
        for (let iter = 0; iter < CONSTRAINT_ITERS; iter++) {
            nodes[0].x = anchorX;
            nodes[0].y = anchorY;

            for (let i = 0; i < NUM_NODES - 1; i++) {
                const a = nodes[i];
                const b = nodes[i + 1];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist = Math.hypot(dx, dy) || 0.0001;

                // Allow slight elastic stretch when user pulls strongly
                const targetLen = isDragging ? segLen * 1.12 : segLen;
                const diff = (dist - targetLen) / dist;

                const aFixed = a.pinned;
                const bFixed = isDragging && i + 1 === NUM_NODES - 1;

                if (aFixed && bFixed) continue;
                if (aFixed) {
                    b.x -= dx * diff;
                    b.y -= dy * diff;
                } else if (bFixed) {
                    a.x += dx * diff;
                    a.y += dy * diff;
                } else {
                    const half = diff * 0.5;
                    a.x += dx * half;
                    a.y += dy * half;
                    b.x -= dx * half;
                    b.y -= dy * half;
                }
            }
        }
    }

    // Build smooth quadratic spline through all Verlet rope particles
    function buildSmoothPath(pts, offsetX, offsetY) {
        let d = `M ${(pts[0].x + offsetX).toFixed(1)} ${(pts[0].y + offsetY).toFixed(1)}`;
        for (let i = 1; i < pts.length - 1; i++) {
            const xc = (pts[i].x + pts[i + 1].x) * 0.5 + offsetX;
            const yc = (pts[i].y + pts[i + 1].y) * 0.5 + offsetY;
            d += ` Q ${(pts[i].x + offsetX).toFixed(1)} ${(pts[i].y + offsetY).toFixed(1)} ${xc.toFixed(1)} ${yc.toFixed(1)}`;
        }
        const last = pts[pts.length - 1];
        d += ` L ${(last.x + offsetX).toFixed(1)} ${(last.y + offsetY).toFixed(1)}`;
        return d;
    }

    function renderFrame(dt) {
        const tip = nodes[NUM_NODES - 1];
        const prev = nodes[NUM_NODES - 2];

        // 1. Update SVG rope curve directly from Verlet particles
        const dMain = buildSmoothPath(nodes, 0, 0);
        const dShadow = buildSmoothPath(nodes, 5, 5);
        ropeShadow.setAttribute('d', dShadow);
        ropePiping.setAttribute('d', dMain);
        ropeCore.setAttribute('d', dMain);
        ropeWeave.setAttribute('d', dMain);
        verletStrapPath.setAttribute('d', dMain);

        // 2. Compute card roll (rotZ) from last rope segment angle (0deg when hanging straight down)
        const segAngleDeg = Math.atan2(tip.x - prev.x, Math.max(4, tip.y - prev.y)) * (180 / Math.PI);
        const targetRotZ = Math.max(-32, Math.min(32, -segAngleDeg * 0.72));
        const tipVx = tip.x - tip.oldX;
        const tipVy = tip.y - tip.oldY;

        if (!isDragging) {
            velRotZ += (targetRotZ - rotZ) * 28 * dt;
            velRotZ *= Math.pow(0.02, dt);
            rotZ += velRotZ * dt * 2.2;

            // Angular spring back toward upright flipTarget (0 or 180)
            velRotY += (flipTarget - rotY) * 22 * dt;
            velRotY *= Math.pow(0.018, dt);
        } else {
            rotZ += (targetRotZ - rotZ) * Math.min(1, 14 * dt);
            velRotY *= Math.pow(0.08, dt);
        }

        rotY += velRotY * dt * 3.1;

        // Subtle pitch from vertical velocity
        const targetRotX = Math.max(-14, Math.min(14, -tipVy * 0.85));
        rotX += (targetRotX - rotX) * Math.min(1, 10 * dt);

        // 3. Position hardware + card assembly exactly at tip Verlet node (never detaches)
        assembly.style.transform = `translate3d(${(tip.x - anchorX).toFixed(2)}px, ${tip.y.toFixed(2)}px, 0) rotateZ(${rotZ.toFixed(2)}deg)`;
        card3d.style.transform = `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;

        // 4. Dynamic realistic glossy glare reflection
        const glarePos = 48 + ((rotY % 180) * 0.5) + rotZ * 1.4 + tipVx * 0.6;
        const glareBg = `linear-gradient(${122 + rotZ * 1.4}deg, transparent ${glarePos - 28}%, rgba(255,255,255,0.34) ${glarePos}%, transparent ${glarePos + 28}%)`;
        if (glareFront) glareFront.style.background = glareBg;
        if (glareBack) glareBack.style.background = glareBg;
    }

    // ------------------------------------------------------------------
    // ANIMATION LOOP WITH TAB VISIBILITY OPTIMIZATION
    // ------------------------------------------------------------------
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function loop(now) {
        if (document.hidden) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(loop);
        const dt = Math.min((now - lastTime) / 1000, 0.028);
        lastTime = now;
        elapsed += dt;

        stepVerlet(dt, elapsed);
        renderFrame(dt);
    }

    function startLoop() {
        if (rafId !== null) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
    }

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            if (rafId !== null) {
                cancelAnimationFrame(rafId);
                rafId = null;
            }
        } else {
            startLoop();
        }
    });

    if (prefersReducedMotion) {
        renderFrame(0.016);
    }
    startLoop();
})();
