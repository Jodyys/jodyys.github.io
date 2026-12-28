import * as THREE from './vendor/three.module.min.js';

/**
 * Realistic 3D Interactive Lanyard & Double-Sided DevOps ID Card (Three.js r170)
 * - True 3D thick woven lanyard strap (~2.5x longer) driven by Verlet rope integration
 * - 3D metallic badge clip, swivel, and circular ring physically attached to card
 * - 3D beveled extruded ID card with glossy clearcoat front & back textures
 * - Full Mouse & Android Touchscreen Pointer Events with release momentum & tap-to-flip
 * - Optimized for Android (capped DPR, tab-visibility pause, prefers-reduced-motion)
 */
(function initRealistic3DLanyard() {
    const mount = document.getElementById('lanyardMount');
    if (!mount) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ------------------------------------------------------------------
    // 1. WEBGL RENDERER, SCENE & STUDIO LIGHTING
    // ------------------------------------------------------------------
    let renderer;
    try {
        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
        });
    } catch {
        return; // Gracefully handle devices without WebGL
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, -0.35, 13.8);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
    renderer.domElement.className = 'lanyard-canvas';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Developer ID Card — drag to swing or tap to flip');
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Multi-point studio lighting for realistic metal & clearcoat reflections
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1a1d24, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.85);
    keyLight.position.set(4.5, 8, 9);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    const warmFill = new THREE.DirectionalLight(0xff6b2b, 0.55);
    warmFill.position.set(4, -5, 5);
    scene.add(warmFill);

    // ------------------------------------------------------------------
    // 2. HIGH-RES PROCEDURAL TEXTURES (CARD FRONT, CARD BACK, WOVEN STRAP)
    // ------------------------------------------------------------------
    function roundRectPath(ctx, x, y, w, h, r) {
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    }

    function createFrontTexture() {
        const w = 1024;
        const h = 1536;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#F6F5F0';
        ctx.fillRect(0, 0, w, h);

        // Subtle technical dot grid
        ctx.fillStyle = 'rgba(20, 20, 19, 0.045)';
        for (let gx = 48; gx < w - 40; gx += 36) {
            for (let gy = 140; gy < h - 220; gy += 36) {
                ctx.fillRect(gx, gy, 3, 3);
            }
        }

        // Top punch-hole slot
        ctx.fillStyle = '#141413';
        roundRectPath(ctx, w / 2 - 78, 44, 156, 36, 18);
        ctx.fill();

        // Top-left orange tag
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(66, 118, 260, 52);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 28px monospace';
        ctx.fillText('DEVOPS // SRE', 84, 154);

        // Top-right org meta
        ctx.fillStyle = '#141413';
        ctx.font = '700 24px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('PT LINK NET TBK', w - 66, 140);
        ctx.fillStyle = '#15803D';
        ctx.font = '700 22px monospace';
        ctx.fillText('GKE • EKS • TKE', w - 66, 170);
        ctx.textAlign = 'left';

        // Bold display title
        ctx.fillStyle = '#141413';
        ctx.font = '800 134px system-ui, -apple-system, sans-serif';
        ctx.fillText('ENGINEER', 60, 314);

        // Tilted VERIFIED stamp
        ctx.save();
        ctx.translate(296, 232);
        ctx.rotate(-0.14);
        ctx.fillStyle = '#F6F5F0';
        ctx.fillRect(-76, -24, 152, 48);
        ctx.strokeStyle = '#EA580C';
        ctx.lineWidth = 5;
        ctx.strokeRect(-76, -24, 152, 48);
        ctx.fillStyle = '#EA580C';
        ctx.font = '700 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('VERIFIED', 0, 8);
        ctx.restore();
        ctx.textAlign = 'left';

        // Schematic frame
        const boxX = 66;
        const boxY = 360;
        const boxW = 736;
        const boxH = 820;

        ctx.strokeStyle = '#EA580C';
        ctx.lineWidth = 4;
        ctx.strokeRect(boxX, boxY, boxW, boxH);

        [
            [boxX, boxY],
            [boxX + boxW, boxY],
            [boxX, boxY + boxH],
            [boxX + boxW, boxY + boxH]
        ].forEach(([nx, ny]) => {
            ctx.beginPath();
            ctx.arc(nx, ny, 10, 0, Math.PI * 2);
            ctx.fillStyle = '#EA580C';
            ctx.fill();
        });

        const pad = 22;
        const ix = boxX + pad;
        const iy = boxY + pad;
        const iw = boxW - pad * 2;
        const ih = boxH - pad * 2;

        ctx.fillStyle = '#0D1117';
        ctx.fillRect(ix, iy, iw, ih);

        ctx.fillStyle = 'rgba(234, 88, 12, 0.16)';
        ctx.font = '500 20px monospace';
        const codeLines = [
            'apiVersion: apps/v1 // production',
            'kind: Deployment    // replicas: 3',
            'clusters: [gke, eks, tke, k3s]',
            'pipeline: azure-devops + jenkins',
            'security: trivy + sonarqube + akv',
            'observe: prometheus + grafana',
            'kubectl rollout status deploy/api',
            'status: READY // zero-downtime'
        ];
        for (let r = 0; r < 24; r++) {
            ctx.fillText(codeLines[r % codeLines.length], ix + 24, iy + 44 + r * 32);
        }

        // Kubernetes heptagon + >_DJ centerpiece
        const cx = ix + iw / 2;
        const cy = iy + ih / 2 - 42;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.beginPath();
        for (let i = 0; i < 7; i++) {
            const angle = (i * Math.PI * 2) / 7 - Math.PI / 2;
            const rx = Math.cos(angle) * 204;
            const ry = Math.sin(angle) * 204;
            if (i === 0) ctx.moveTo(rx, ry);
            else ctx.lineTo(rx, ry);
        }
        ctx.closePath();
        ctx.fillStyle = 'rgba(20, 22, 26, 0.94)';
        ctx.fill();
        ctx.lineWidth = 8;
        ctx.strokeStyle = '#22D3EE';
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 144, 0, Math.PI * 2);
        ctx.fillStyle = '#15171A';
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#22C55E';
        ctx.stroke();

        ctx.fillStyle = '#22C55E';
        ctx.font = '700 84px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('>_DJ', 0, 26);

        ctx.fillStyle = '#9499A3';
        ctx.font = '600 22px monospace';
        ctx.fillText('ID: JODYYS-01', 0, 74);
        ctx.restore();
        ctx.textAlign = 'left';

        // Nameplate strip
        const plateY = iy + ih - 122;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(ix + 24, plateY, iw - 48, 86);
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(ix + 24, plateY, 18, 86);

        ctx.fillStyle = '#141413';
        ctx.font = '800 42px system-ui, -apple-system, sans-serif';
        ctx.fillText('DEVIN JODIYUDANTO', ix + 62, plateY + 57);

        // Right vertical label
        ctx.save();
        ctx.translate(w - 110, boxY + boxH / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#141413';
        ctx.font = '700 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('K8S • CI/CD • DEVSECOPS • CLOUD', 0, 10);
        ctx.restore();
        ctx.textAlign = 'left';

        // Bottom charcoal footer
        const footY = h - 270;
        ctx.fillStyle = '#181A1E';
        ctx.fillRect(0, footY, w, 270);
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(0, footY, w, 10);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 72px system-ui, -apple-system, sans-serif';
        ctx.fillText('PORTFOLIO', 66, footY + 112);

        ctx.fillStyle = '#22C55E';
        ctx.font = '700 24px monospace';
        ctx.fillText('● AVAILABLE FOR OPPORTUNITIES', 66, footY + 168);

        ctx.fillStyle = '#9CA3AF';
        ctx.font = '500 22px monospace';
        ctx.fillText('jodyys.web.id  //  Bekasi, Indonesia', 66, footY + 216);

        ctx.fillStyle = '#F6F5F0';
        const bars = [6, 3, 10, 4, 8, 3, 12, 4, 6, 3, 9, 5, 7, 3, 10];
        let bx = w - 250;
        bars.forEach((bw, idx) => {
            if (idx % 2 === 0) ctx.fillRect(bx, footY + 62, bw, 130);
            bx += bw + 6;
        });

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;
        return tex;
    }

    function createBackTexture() {
        const w = 1024;
        const h = 1536;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#F6F5F0';
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = '#141413';
        roundRectPath(ctx, w / 2 - 78, 44, 156, 36, 18);
        ctx.fill();

        ctx.fillStyle = '#141413';
        ctx.font = '800 40px system-ui, -apple-system, sans-serif';
        ctx.fillText('CONNECT // CARD', 66, 168);

        ctx.save();
        ctx.beginPath();
        ctx.rect(66, 190, 360, 26);
        ctx.clip();
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(66, 190, 360, 26);
        ctx.fillStyle = '#F6F5F0';
        for (let sx = 40; sx < 460; sx += 34) {
            ctx.beginPath();
            ctx.moveTo(sx, 216);
            ctx.lineTo(sx + 16, 190);
            ctx.lineTo(sx + 28, 190);
            ctx.lineTo(sx + 12, 216);
            ctx.closePath();
            ctx.fill();
        }
        ctx.restore();

        ctx.fillStyle = '#52525B';
        ctx.font = '700 22px monospace';
        ctx.textAlign = 'right';
        ctx.fillText('BEKASI, ID', w - 66, 154);
        ctx.fillText('UTC+7 // 2026', w - 66, 186);
        ctx.textAlign = 'left';

        const px = 66;
        const py = 266;
        const pw = 760;
        const ph = 860;
        ctx.fillStyle = '#14161A';
        ctx.fillRect(px, py, pw, ph);
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(px, py, 20, ph);

        ctx.fillStyle = '#22D3EE';
        ctx.font = '700 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DIRECT ACCESS // PROFILE', px + pw / 2 + 10, py + 76);

        const qrSize = 440;
        const qx = px + (pw - qrSize) / 2 + 10;
        const qy = py + 124;

        ctx.fillStyle = '#FFFFFF';
        roundRectPath(ctx, qx - 24, qy - 24, qrSize + 48, qrSize + 48, 16);
        ctx.fill();

        const cells = 21;
        const cell = qrSize / cells;

        function drawFinder(cx, cy) {
            ctx.fillStyle = '#141413';
            ctx.fillRect(qx + cx * cell, qy + cy * cell, 7 * cell, 7 * cell);
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(qx + (cx + 1) * cell, qy + (cy + 1) * cell, 5 * cell, 5 * cell);
            ctx.fillStyle = '#141413';
            ctx.fillRect(qx + (cx + 2) * cell, qy + (cy + 2) * cell, 3 * cell, 3 * cell);
        }

        drawFinder(0, 0);
        drawFinder(cells - 7, 0);
        drawFinder(0, cells - 7);

        ctx.fillStyle = '#141413';
        for (let r = 0; r < cells; r++) {
            for (let c = 0; c < cells; c++) {
                if ((r < 8 && c < 8) || (r < 8 && c >= cells - 8) || (r >= cells - 8 && c < 8)) continue;
                if (((r * 37 + c * 17 + r * c * 13) % 11) < 5) {
                    ctx.fillRect(qx + c * cell, qy + r * cell, cell - 1, cell - 1);
                }
            }
        }

        ctx.fillStyle = '#EA580C';
        ctx.fillRect(qx + qrSize / 2 - 44, qy + qrSize / 2 - 44, 88, 88);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 40px monospace';
        ctx.fillText('DJ', qx + qrSize / 2, qy + qrSize / 2 + 14);

        ctx.fillStyle = '#E5E7EB';
        ctx.font = '700 28px monospace';
        ctx.fillText('devinjody@gmail.com', px + pw / 2 + 10, qy + qrSize + 92);
        ctx.fillStyle = '#22C55E';
        ctx.font = '600 24px monospace';
        ctx.fillText('github.com/jodyys', px + pw / 2 + 10, qy + qrSize + 138);
        ctx.fillStyle = '#9CA3AF';
        ctx.font = '500 22px monospace';
        ctx.fillText('linkedin.com/in/devinjodiyudanto', px + pw / 2 + 10, qy + qrSize + 180);

        ctx.fillStyle = '#EA580C';
        ctx.fillRect(w - 148, py, 82, ph);
        ctx.save();
        ctx.translate(w - 107, py + ph / 2);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.font = '700 28px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('MULTI-CLOUD & OBSERVABILITY', 0, 10);
        ctx.restore();
        ctx.textAlign = 'left';

        const footY = h - 270;
        ctx.fillStyle = '#181A1E';
        ctx.fillRect(0, footY, w, 270);
        ctx.fillStyle = '#22C55E';
        ctx.fillRect(0, footY, w, 10);

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 44px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('DEVIN JODIYUDANTO', w / 2, footY + 106);

        ctx.fillStyle = '#9CA3AF';
        ctx.font = '600 24px monospace';
        ctx.fillText('— DevOps & Cloud Infrastructure Engineer —', w / 2, footY + 160);
        ctx.textAlign = 'left';

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        return tex;
    }

    function createStrapTexture() {
        const w = 256;
        const h = 1024;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // Woven charcoal fabric base
        ctx.fillStyle = '#181A1E';
        ctx.fillRect(0, 0, w, h);

        // Subtle diagonal cloth weave texture
        ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
        for (let y = 0; y < h; y += 6) {
            ctx.fillRect(0, y, w, 2);
        }
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        for (let x = 20; x < w - 20; x += 10) {
            ctx.fillRect(x, 0, 2, h);
        }

        // Orange side accent piping
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(0, 0, 18, h);
        ctx.fillRect(w - 18, 0, 18, h);

        // Repeating DJ orange badge + Devin Jodiyudanto print
        for (let y = 140; y < h; y += 340) {
            ctx.save();
            ctx.translate(w / 2, y);
            ctx.rotate(Math.PI / 2);

            ctx.fillStyle = '#EA580C';
            ctx.beginPath();
            ctx.arc(-96, 0, 28, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#FFFFFF';
            ctx.font = '700 22px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('DJ', -96, 8);

            ctx.fillStyle = '#F3F3EF';
            ctx.font = '700 26px system-ui, -apple-system, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText('DEVIN JODIYUDANTO', -54, 9);
            ctx.restore();
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(1, 3.2);
        tex.anisotropy = 8;
        return tex;
    }

    // ------------------------------------------------------------------
    // 3. 3D BEVELED EXTRUDED ID CARD + 3D METAL HARDWARE
    // ------------------------------------------------------------------
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const cardW = 2.55;
    const cardH = 3.82;
    const cardR = 0.16;
    const cardDepth = 0.085;

    const cardShape = new THREE.Shape();
    const x0 = -cardW / 2;
    const y0 = -cardH / 2;
    cardShape.moveTo(x0 + cardR, y0);
    cardShape.lineTo(x0 + cardW - cardR, y0);
    cardShape.quadraticCurveTo(x0 + cardW, y0, x0 + cardW, y0 + cardR);
    cardShape.lineTo(x0 + cardW, y0 + cardH - cardR);
    cardShape.quadraticCurveTo(x0 + cardW, y0 + cardH, x0 + cardW - cardR, y0 + cardH);
    cardShape.lineTo(x0 + cardR, y0 + cardH);
    cardShape.quadraticCurveTo(x0, y0 + cardH, x0, y0 + cardH - cardR);
    cardShape.lineTo(x0, y0 + cardR);
    cardShape.quadraticCurveTo(x0, y0, x0 + cardR, y0);

    const coreGeo = new THREE.ExtrudeGeometry(cardShape, {
        depth: cardDepth,
        bevelEnabled: true,
        bevelThickness: 0.018,
        bevelSize: 0.018,
        bevelSegments: 4
    });
    coreGeo.center();

    const coreMat = new THREE.MeshStandardMaterial({
        color: 0x1b1e23,
        roughness: 0.32,
        metalness: 0.25
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cardGroup.add(coreMesh);

    // Glossy laminated front & back faces
    const faceGeo = new THREE.PlaneGeometry(cardW - 0.03, cardH - 0.03);
    const frontMat = new THREE.MeshPhysicalMaterial({
        map: createFrontTexture(),
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.16,
        reflectivity: 0.9
    });
    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.position.z = cardDepth / 2 + 0.02;
    cardGroup.add(frontFace);

    const backMat = new THREE.MeshPhysicalMaterial({
        map: createBackTexture(),
        roughness: 0.22,
        metalness: 0.04,
        clearcoat: 0.85,
        clearcoatRoughness: 0.16,
        reflectivity: 0.9
    });
    const backFace = new THREE.Mesh(faceGeo, backMat);
    backFace.position.z = -(cardDepth / 2 + 0.02);
    backFace.rotation.y = Math.PI;
    cardGroup.add(backFace);

    // 3D Metal Hardware: Circular Ring + Swivel + Gunmetal Crimp Clamp + Rivet
    const chromeMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.92,
        roughness: 0.16
    });
    const gunmetalMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.84,
        roughness: 0.26
    });

    const ringMesh = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.03, 14, 28), chromeMat);
    ringMesh.position.set(0, cardH / 2 + 0.02, 0);
    cardGroup.add(ringMesh);

    const swivelMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.18, 16), chromeMat);
    swivelMesh.position.set(0, cardH / 2 + 0.19, 0);
    cardGroup.add(swivelMesh);

    const clampMesh = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.34, 0.16), gunmetalMat);
    clampMesh.position.set(0, cardH / 2 + 0.41, 0);
    cardGroup.add(clampMesh);

    const rivetMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16), chromeMat);
    rivetMesh.rotation.x = Math.PI / 2;
    rivetMesh.position.set(0, cardH / 2 + 0.41, 0);
    cardGroup.add(rivetMesh);

    // Soft ambient drop shadow plane behind the card
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext('2d');
    const sgrad = sctx.createRadialGradient(64, 64, 12, 64, 64, 62);
    sgrad.addColorStop(0, 'rgba(0, 0, 0, 0.34)');
    sgrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(3.4, 4.6),
        new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowPlane.position.set(0.18, -0.18, -0.45);
    scene.add(shadowPlane);

    // ------------------------------------------------------------------
    // 4. TRUE 3D THICK FLEXIBLE STRAP GEOMETRY (FRONT + BACK + 2 EDGES)
    // ------------------------------------------------------------------
    const STRAP_SEGS = 32;
    const STRAP_HALF_W = 0.22;
    const STRAP_HALF_T = 0.022; // Physical ribbon thickness in 3D

    // 4 vertices per ring (front-left, front-right, back-right, back-left)
    const strapGeo = new THREE.BufferGeometry();
    const strapVerts = new Float32Array((STRAP_SEGS + 1) * 4 * 3);
    const strapUVs = new Float32Array((STRAP_SEGS + 1) * 4 * 2);
    const strapIndices = [];

    for (let i = 0; i <= STRAP_SEGS; i++) {
        const v = i / STRAP_SEGS;
        const base = i * 4;
        // UV mapping so front & back display full strap texture
        strapUVs[(base + 0) * 2 + 0] = 0;
        strapUVs[(base + 0) * 2 + 1] = v;
        strapUVs[(base + 1) * 2 + 0] = 1;
        strapUVs[(base + 1) * 2 + 1] = v;
        strapUVs[(base + 2) * 2 + 0] = 1;
        strapUVs[(base + 2) * 2 + 1] = v;
        strapUVs[(base + 3) * 2 + 0] = 0;
        strapUVs[(base + 3) * 2 + 1] = v;

        if (i < STRAP_SEGS) {
            const next = (i + 1) * 4;
            // Front face (0-1)
            strapIndices.push(base + 0, base + 1, next + 0, base + 1, next + 1, next + 0);
            // Right edge (1-2)
            strapIndices.push(base + 1, base + 2, next + 1, base + 2, next + 2, next + 1);
            // Back face (2-3)
            strapIndices.push(base + 2, base + 3, next + 2, base + 3, next + 3, next + 2);
            // Left edge (3-0)
            strapIndices.push(base + 3, base + 0, next + 3, base + 0, next + 0, next + 3);
        }
    }

    strapGeo.setAttribute('position', new THREE.BufferAttribute(strapVerts, 3));
    strapGeo.setAttribute('uv', new THREE.BufferAttribute(strapUVs, 2));
    strapGeo.setIndex(strapIndices);

    const strapMat = new THREE.MeshStandardMaterial({
        map: createStrapTexture(),
        roughness: 0.82,
        metalness: 0.05
    });
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    scene.add(strapMesh);

    // ------------------------------------------------------------------
    // 5. VERLET ROPE PHYSICS (NELSON-STYLE WEIGHTED PENDULUM & DROP-IN)
    // ------------------------------------------------------------------
    const NUM_NODES = 12;
    const CONSTRAINT_ITERS = 24;
    const ANCHOR = new THREE.Vector3(0, 4.65, 0);
    const ROPE_LENGTH = 3.65;
    const SEG_LEN = ROPE_LENGTH / (NUM_NODES - 1);
    const GRAVITY = -30.0;
    const DAMPING = 0.986; // Lively, weighted pendulum decay like nelkuadjo.vercel.app

    const nodes = [];
    for (let i = 0; i < NUM_NODES; i++) {
        const t = i / (NUM_NODES - 1);
        // Natural drop-in swing on load (starts offset right & raised)
        const initX = prefersReducedMotion ? ANCHOR.x : ANCHOR.x + t * 0.95;
        const initY = prefersReducedMotion ? ANCHOR.y - i * SEG_LEN : ANCHOR.y - i * SEG_LEN * 0.88;
        nodes.push({
            x: initX,
            y: initY,
            z: 0,
            oldX: initX,
            oldY: initY,
            oldZ: 0,
            pinned: i === 0
        });
    }

    // 3D Rotational State: free 360° Y-spin on swivel (shows back QR/barcode), bounded X/Z tilt
    const MAX_ROT_X = 0.36;
    const MAX_ROT_Z = 0.68;

    let rotX = 0;
    let rotY = prefersReducedMotion ? 0 : -Math.PI * 0.45; // Initial drop-in twist
    let velRotY = prefersReducedMotion ? 0 : 0.14;
    let rotZ = prefersReducedMotion ? 0 : 0.2;
    let velRotZ = 0;

    // ------------------------------------------------------------------
    // 6. POINTER INTERACTION (ELASTIC PULL-AND-FLING + 360° SPIN)
    // ------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const dragPlane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const dragHit = new THREE.Vector3();
    const grabOffset = new THREE.Vector3();
    const dragTarget = new THREE.Vector3(ANCHOR.x, ANCHOR.y - ROPE_LENGTH, 0);

    let isDragging = false;
    let activePointerId = null;
    let pointerDownPos = { x: 0, y: 0 };
    let totalDragDist = 0;
    let lastClient = { x: 0, y: 0 };
    let releaseVel = { x: 0, y: 0 };

    function setPointerNDC(clientX, clientY) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    }

    function hitCard(clientX, clientY) {
        setPointerNDC(clientX, clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        return raycaster.intersectObjects([coreMesh, frontFace, backFace, clampMesh, ringMesh], false).length > 0;
    }

    renderer.domElement.addEventListener('pointerdown', (e) => {
        if (isDragging || !hitCard(e.clientX, e.clientY)) return;
        isDragging = true;
        activePointerId = e.pointerId;
        pointerDownPos = { x: e.clientX, y: e.clientY };
        totalDragDist = 0;
        lastClient = { x: e.clientX, y: e.clientY };
        releaseVel = { x: 0, y: 0 };

        renderer.domElement.setPointerCapture(e.pointerId);
        renderer.domElement.classList.add('grabbing');

        setPointerNDC(e.clientX, e.clientY);
        raycaster.setFromCamera(pointerNDC, camera);
        raycaster.ray.intersectPlane(dragPlane, dragHit);

        const tip = nodes[NUM_NODES - 1];
        grabOffset.set(tip.x - dragHit.x, tip.y - dragHit.y, 0);
        dragTarget.set(tip.x, tip.y, 0);
    });

    renderer.domElement.addEventListener('pointermove', (e) => {
        if (isDragging && e.pointerId === activePointerId) {
            const stepX = e.clientX - lastClient.x;
            const stepY = e.clientY - lastClient.y;
            totalDragDist += Math.hypot(stepX, stepY);
            lastClient = { x: e.clientX, y: e.clientY };

            setPointerNDC(e.clientX, e.clientY);
            raycaster.setFromCamera(pointerNDC, camera);
            if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
                let tx = dragHit.x + grabOffset.x;
                let ty = dragHit.y + grabOffset.y;

                // Allow elastic stretch up to 1.55x rope length so it can be pulled & flung ("mental")
                const rx = tx - ANCHOR.x;
                const ry = ty - ANCHOR.y;
                const maxRadius = ROPE_LENGTH * 1.55;
                const dist = Math.hypot(rx, ry);
                if (dist > maxRadius) {
                    const s = maxRadius / dist;
                    tx = ANCHOR.x + rx * s;
                    ty = ANCHOR.y + ry * s;
                }
                ty = Math.min(ANCHOR.y - 0.65, ty);

                dragTarget.set(tx, ty, 0);
            }

            // Responsive 360° Y-spin torque from horizontal drag
            velRotY += THREE.MathUtils.clamp(stepX * 0.0042, -0.18, 0.18);
            return;
        }

        renderer.domElement.classList.toggle('can-grab', hitCard(e.clientX, e.clientY));
    });

    function releaseDrag(e) {
        if (!isDragging || e.pointerId !== activePointerId) return;
        isDragging = false;
        renderer.domElement.classList.remove('grabbing');
        try {
            renderer.domElement.releasePointerCapture(e.pointerId);
        } catch {
            // Ignore
        }
        activePointerId = null;

        const tip = nodes[NUM_NODES - 1];

        // Quick tap without dragging -> crisp 360° spin to show back QR/barcode
        if (totalDragDist < 10) {
            velRotY += 0.34;
            tip.oldX = tip.x - 0.06;
            return;
        }

        // Elastic snap-back ("mental") impulse if stretched beyond natural rope length
        const rx = tip.x - ANCHOR.x;
        const ry = tip.y - ANCHOR.y;
        const dist = Math.hypot(rx, ry) || 0.0001;
        let snapVx = 0;
        let snapVy = 0;
        if (dist > ROPE_LENGTH) {
            const stretch = dist - ROPE_LENGTH;
            const snapStrength = Math.min(stretch * 0.28, 0.42);
            snapVx = -(rx / dist) * snapStrength;
            snapVy = -(ry / dist) * snapStrength;
            // Add natural spin burst on elastic snap-back
            velRotY += (rx >= 0 ? -1 : 1) * Math.min(stretch * 0.16, 0.28);
        }

        // Fling release momentum + elastic rebound
        const cvx = THREE.MathUtils.clamp(releaseVel.x * 1.35 + snapVx, -0.68, 0.68);
        const cvy = THREE.MathUtils.clamp(releaseVel.y * 1.25 + snapVy, -0.58, 0.58);
        tip.oldX = tip.x - cvx;
        tip.oldY = tip.y - cvy;

        // Carry fling velocity into 360° spin
        velRotY += THREE.MathUtils.clamp(cvx * 0.55, -0.28, 0.28);
    }

    renderer.domElement.addEventListener('pointerup', releaseDrag);
    renderer.domElement.addEventListener('pointercancel', releaseDrag);

    // ------------------------------------------------------------------
    // 7. RESPONSIVE RESIZE
    // ------------------------------------------------------------------
    function resize() {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        if (!w || !h) return;
        const aspect = w / h;
        camera.aspect = aspect;
        camera.position.z = aspect < 0.72 ? 15.2 : 13.8;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ------------------------------------------------------------------
    // 8. VERLET STEP + CONTINUOUS 3D STRAP-TO-CLAMP CONNECTION
    // ------------------------------------------------------------------
    const curvePts = Array.from({ length: NUM_NODES }, () => new THREE.Vector3());
    const tangent = new THREE.Vector3();
    const side = new THREE.Vector3();
    const normal = new THREE.Vector3();
    const forward = new THREE.Vector3(0, 0, 1);
    const clampAttachLocal = new THREE.Vector3(0, cardH / 2 + 0.42, 0);
    const clampAttachWorld = new THREE.Vector3();

    function stepVerlet(dt, elapsed) {
        const dtSq = dt * dt;

        // Weighted follow lag when dragging
        if (isDragging) {
            const tip = nodes[NUM_NODES - 1];
            const prevX = tip.x;
            const prevY = tip.y;
            const follow = Math.min(1, 20 * dt);
            tip.x += (dragTarget.x - tip.x) * follow;
            tip.y += (dragTarget.y - tip.y) * follow;
            tip.oldX = prevX;
            tip.oldY = prevY;
            releaseVel.x = releaseVel.x * 0.45 + (tip.x - prevX) * 0.55;
            releaseVel.y = releaseVel.y * 0.45 + (tip.y - prevY) * 0.55;
        }

        for (let i = 1; i < NUM_NODES; i++) {
            const n = nodes[i];
            if (isDragging && i === NUM_NODES - 1) continue;

            const vx = THREE.MathUtils.clamp((n.x - n.oldX) * DAMPING, -0.75, 0.75);
            const vy = THREE.MathUtils.clamp((n.y - n.oldY) * DAMPING, -0.75, 0.75);

            n.oldX = n.x;
            n.oldY = n.y;

            // Subtle organic air-current sway at equilibrium
            let idleAx = 0;
            if (!prefersReducedMotion && !isDragging && i === NUM_NODES - 1) {
                idleAx = Math.sin(elapsed * 0.95) * 0.36;
            }

            n.x += vx + idleAx * dtSq;
            n.y += vy + GRAVITY * dtSq;
        }

        // Strict constant-length constraint relaxation
        for (let iter = 0; iter < CONSTRAINT_ITERS; iter++) {
            nodes[0].x = ANCHOR.x;
            nodes[0].y = ANCHOR.y;

            for (let i = 0; i < NUM_NODES - 1; i++) {
                const a = nodes[i];
                const b = nodes[i + 1];
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist = Math.hypot(dx, dy) || 0.0001;
                const diff = (dist - SEG_LEN) / dist;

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

    function updateStrapMesh() {
        clampAttachWorld.copy(clampAttachLocal).applyEuler(cardGroup.rotation).add(cardGroup.position);

        for (let i = 0; i < NUM_NODES - 1; i++) {
            curvePts[i].set(nodes[i].x, nodes[i].y, nodes[i].z);
        }
        curvePts[NUM_NODES - 1].copy(clampAttachWorld);

        const curve = new THREE.CatmullRomCurve3(curvePts);
        const posAttr = strapGeo.attributes.position;

        // Swivel absorbs full 360° card rotation; fabric twists organically without pinching
        const strapTwistMax = Math.sin(rotY) * 0.52;

        for (let i = 0; i <= STRAP_SEGS; i++) {
            const t = i / STRAP_SEGS;
            const pt = curve.getPoint(t);
            curve.getTangent(t, tangent);

            side.crossVectors(tangent, forward).normalize();
            normal.crossVectors(side, tangent).normalize();

            const twist = strapTwistMax * t;
            const cosT = Math.cos(twist);
            const sinT = Math.sin(twist);

            const sx = (side.x * cosT + normal.x * sinT) * STRAP_HALF_W;
            const sy = (side.y * cosT + normal.y * sinT) * STRAP_HALF_W;
            const sz = (side.z * cosT + normal.z * sinT) * STRAP_HALF_W;

            const nx = (-side.x * sinT + normal.x * cosT) * STRAP_HALF_T;
            const ny = (-side.y * sinT + normal.y * cosT) * STRAP_HALF_T;
            const nz = (-side.z * sinT + normal.z * cosT) * STRAP_HALF_T;

            const base = i * 4;
            posAttr.setXYZ(base + 0, pt.x - sx + nx, pt.y - sy + ny, pt.z - sz + nz);
            posAttr.setXYZ(base + 1, pt.x + sx + nx, pt.y + sy + ny, pt.z + sz + nz);
            posAttr.setXYZ(base + 2, pt.x + sx - nx, pt.y + sy - ny, pt.z + sz - nz);
            posAttr.setXYZ(base + 3, pt.x - sx - nx, pt.y - sy - ny, pt.z - sz - nz);
        }

        posAttr.needsUpdate = true;
        strapGeo.computeVertexNormals();
    }

    // ------------------------------------------------------------------
    // 9. ANIMATION LOOP (NELSON-STYLE 360° SPIN + WEIGHTED PENDULUM)
    // ------------------------------------------------------------------
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;

    function animate(now) {
        if (document.hidden) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(animate);
        const dt = Math.min((now - lastTime) / 1000, 0.025);
        lastTime = now;
        elapsed += dt;

        stepVerlet(dt, elapsed);

        const tip = nodes[NUM_NODES - 1];
        const prev = nodes[NUM_NODES - 2];

        const segAngle = Math.atan2(tip.x - prev.x, Math.max(0.08, prev.y - tip.y));
        const targetRotZ = THREE.MathUtils.clamp(segAngle * 0.85, -MAX_ROT_Z, MAX_ROT_Z);
        const tipVx = tip.x - tip.oldX;
        const tipVy = tip.y - tip.oldY;

        if (!isDragging) {
            velRotZ += (targetRotZ - rotZ) * 20 * dt;
            velRotZ *= Math.pow(0.04, dt);
            rotZ += velRotZ * dt * 2.0;

            // Free 360° Y-spin (shows back QR/barcode), gently settling to nearest front (multiple of 2*PI)
            const TWO_PI = Math.PI * 2;
            const nearestFront = Math.round(rotY / TWO_PI) * TWO_PI;
            const idleYaw = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.85) * 0.06;
            const targetYaw = nearestFront + idleYaw;

            velRotY += (targetYaw - rotY) * 2.6 * dt + tipVx * 0.14;
            velRotY *= Math.pow(0.18, dt);
            velRotY = THREE.MathUtils.clamp(velRotY, -0.45, 0.45);
        } else {
            rotZ = THREE.MathUtils.lerp(rotZ, targetRotZ, Math.min(1, 14 * dt));
            velRotY *= Math.pow(0.28, dt);
        }

        rotZ = THREE.MathUtils.clamp(rotZ, -MAX_ROT_Z, MAX_ROT_Z);
        rotY += velRotY;

        const targetRotX = THREE.MathUtils.clamp(tipVy * 1.9, -MAX_ROT_X, MAX_ROT_X);
        rotX = THREE.MathUtils.lerp(rotX, targetRotX, Math.min(1, 10 * dt));

        const clampOffsetY = cardH / 2 + 0.42;
        const cardCenterX = tip.x + Math.sin(rotZ) * clampOffsetY;
        const cardCenterY = tip.y - Math.cos(rotZ) * clampOffsetY;

        cardGroup.position.set(cardCenterX, cardCenterY, 0);
        cardGroup.rotation.set(rotX, rotY, rotZ);

        shadowPlane.position.set(cardCenterX + 0.18, cardCenterY - 0.14, -0.55);
        shadowPlane.rotation.z = rotZ;

        updateStrapMesh();
        renderer.render(scene, camera);
    }

    function startLoop() {
        if (rafId !== null) return;
        lastTime = performance.now();
        rafId = requestAnimationFrame(animate);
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

    startLoop();
})();
