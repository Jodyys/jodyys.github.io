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
    const FOV = 24;
    const camera = new THREE.PerspectiveCamera(FOV, 1, 1.0, 120);
    camera.position.set(0, 0, 16);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 3));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 16);
    renderer.domElement.className = 'lanyard-canvas';
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Developer ID Card — drag to swing or tap to flip');
    mount.innerHTML = '';
    mount.appendChild(renderer.domElement);

    // Studio Lightbox Environment (PMREM) for realistic chrome metal & clearcoat reflections
    const buildEnvironment = () => {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0.035, 0.035, 0.045);
        const planeGeo = new THREE.PlaneGeometry(1, 1);
        const addLightPanel = (color, pos, scale, rotZ = 0) => {
            const col = Array.isArray(color)
                ? new THREE.Color(color[0], color[1], color[2])
                : new THREE.Color(color, color, color);
            const mat = new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide });
            const mesh = new THREE.Mesh(planeGeo, mat);
            mesh.position.set(...pos);
            mesh.scale.set(scale[0], scale[1], 1);
            mesh.lookAt(0, 0, 0);
            mesh.rotateZ(rotZ);
            envScene.add(mesh);
        };
        addLightPanel(2.6, [0, 4.5, 8], [9, 4]);
        addLightPanel(6.0, [-5.5, 0.5, 7], [0.9, 14]);
        addLightPanel([4.6, 3.2, 2.4], [5, -0.5, 8], [0.6, 14]);
        addLightPanel(3.5, [0, -1, 9], [24, 0.35], Math.PI / 3);
        addLightPanel(2.5, [1, 2.5, 9], [24, 0.2], Math.PI / 3);
        addLightPanel(1.4, [0, 6, -6], [12, 4]);
        addLightPanel(0.5, [0, -7, 1], [16, 6]);
        addLightPanel([1.3, 0.92, 0.72], [8, 0, -2], [4, 10]);
        const pmrem = new THREE.PMREMGenerator(renderer);
        const rt = pmrem.fromScene(envScene, 0.035);
        pmrem.dispose();
        return rt;
    };
    const envRT = buildEnvironment();
    scene.environment = envRT.texture;

    // Multi-point studio lighting for realistic metal & clearcoat reflections
    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x1a1d24, 1.15);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(-2.5, 4, 6);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.45);
    fillLight.position.set(3, -1, 4);
    scene.add(fillLight);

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

        const drawFront = (portraitImg) => {
            // Sleek dark-carbon gradient background
            const bgGrad = ctx.createLinearGradient(0, 0, w, h);
            bgGrad.addColorStop(0, '#0B0D14');
            bgGrad.addColorStop(0.55, '#121723');
            bgGrad.addColorStop(1, '#080A0F');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);

            // Subtle studio rim-light orange glow behind portrait
            const glow = ctx.createRadialGradient(w * 0.5, h * 0.44, 50, w * 0.5, h * 0.44, 480);
            glow.addColorStop(0, 'rgba(249, 115, 22, 0.28)');
            glow.addColorStop(0.55, 'rgba(234, 88, 12, 0.08)');
            glow.addColorStop(1, 'rgba(234, 88, 12, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);

            // Subtle technical dot matrix
            ctx.fillStyle = 'rgba(255, 255, 255, 0.035)';
            for (let gx = 52; gx < w - 44; gx += 40) {
                for (let gy = 140; gy < h - 220; gy += 40) {
                    ctx.fillRect(gx, gy, 3, 3);
                }
            }

            // Crisp outer frame border
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 3;
            roundRectPath(ctx, 34, 34, w - 68, h - 68, 42);
            ctx.stroke();

            // Top metadata row (below 3D punch-hole slot)
            ctx.fillStyle = 'rgba(234, 88, 12, 0.16)';
            roundRectPath(ctx, 64, 146, 236, 48, 24);
            ctx.fill();
            ctx.strokeStyle = '#EA580C';
            ctx.lineWidth = 2.5;
            ctx.stroke();

            ctx.fillStyle = '#FB923C';
            ctx.font = '700 23px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('DEVOPS // SRE', 182, 178);

            ctx.textAlign = 'right';
            ctx.fillStyle = '#F1F5F9';
            ctx.font = '800 25px system-ui, -apple-system, sans-serif';
            ctx.fillText('PT LinkNet Tbk', w - 64, 168);
            ctx.fillStyle = '#22C55E';
            ctx.font = '700 20px monospace';
            ctx.fillText('● ACTIVE // JODYYS-01', w - 64, 198);
            ctx.textAlign = 'left';

            // User's transparent portrait cutout (generous, clean, no text behind)
            if (portraitImg) {
                const targetW = 830;
                const targetH = Math.round(targetW * (portraitImg.height / portraitImg.width));
                const px = Math.round((w - targetW) / 2);
                const py = 232;
                ctx.drawImage(portraitImg, px, py, targetW, targetH);

                // Smooth dark gradient blend at bottom of suit into nameplate block
                const fadeGrad = ctx.createLinearGradient(0, 845, 0, 1085);
                fadeGrad.addColorStop(0, 'rgba(11, 13, 20, 0)');
                fadeGrad.addColorStop(0.62, 'rgba(11, 13, 20, 0.92)');
                fadeGrad.addColorStop(1, 'rgba(11, 13, 20, 1)');
                ctx.fillStyle = fadeGrad;
                ctx.fillRect(36, 845, w - 72, 260);
            }

            // Crisp single-line nameplate bar
            const plateW = 856;
            const plateH = 98;
            const plateX = (w - plateW) / 2;
            const plateY = 1030;

            ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
            roundRectPath(ctx, plateX, plateY, plateW, plateH, 18);
            ctx.fill();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
            ctx.lineWidth = 2;
            ctx.stroke();

            ctx.fillStyle = '#EA580C';
            roundRectPath(ctx, plateX, plateY, 16, plateH, 8);
            ctx.fill();

            ctx.textAlign = 'center';
            ctx.fillStyle = '#F8FAFC';
            ctx.font = '800 52px system-ui, -apple-system, sans-serif';
            ctx.fillText('DEVIN JODIYUDANTO', w / 2 + 8, plateY + 66);

            // Clean, balanced role subtitle right below nameplate
            ctx.fillStyle = '#FB923C';
            ctx.font = '700 36px system-ui, -apple-system, sans-serif';
            ctx.fillText('DevOps Engineer', w / 2, 1196);

            // Sleek dark footer bar with PORTFOLIO
            const footY = h - 220;
            ctx.fillStyle = '#07090E';
            ctx.fillRect(0, footY, w, 220);
            ctx.fillStyle = '#EA580C';
            ctx.fillRect(0, footY, w, 6);

            ctx.textAlign = 'left';
            ctx.fillStyle = '#F8FAFC';
            ctx.font = '900 56px system-ui, -apple-system, sans-serif';
            ctx.fillText('PORTFOLIO', 68, footY + 108);
            ctx.fillStyle = '#64748B';
            ctx.font = '600 23px monospace';
            ctx.fillText('BEKASI, INDONESIA // UTC+7', 68, footY + 156);

            // Minimalist vector barcode on right
            ctx.fillStyle = '#E2E8F0';
            const bars = [6, 3, 10, 4, 8, 3, 12, 4, 6, 3, 9, 5, 7, 3, 10];
            let bx = w - 258;
            bars.forEach((bw, idx) => {
                if (idx % 2 === 0) ctx.fillRect(bx, footY + 56, bw, 106);
                bx += bw + 6;
            });
        };

        drawFront(null);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;

        const portraitImg = new Image();
        portraitImg.onload = () => {
            drawFront(portraitImg);
            tex.needsUpdate = true;
        };
        portraitImg.src = './assets/devin-portrait.png';

        return tex;
    }

    function createBackTexture() {
        const w = 1024;
        const h = 1536;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        const drawBack = (qrImg) => {
            // Matching sleek dark-carbon gradient background
            const bgGrad = ctx.createLinearGradient(0, 0, w, h);
            bgGrad.addColorStop(0, '#0B0D14');
            bgGrad.addColorStop(0.55, '#121723');
            bgGrad.addColorStop(1, '#080A0F');
            ctx.fillStyle = bgGrad;
            ctx.fillRect(0, 0, w, h);

            // Subtle WhatsApp emerald ambient glow
            const glow = ctx.createRadialGradient(w * 0.5, h * 0.47, 50, w * 0.5, h * 0.47, 460);
            glow.addColorStop(0, 'rgba(37, 211, 102, 0.22)');
            glow.addColorStop(0.55, 'rgba(37, 211, 102, 0.06)');
            glow.addColorStop(1, 'rgba(37, 211, 102, 0)');
            ctx.fillStyle = glow;
            ctx.fillRect(0, 0, w, h);

            // Outer frame border
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
            ctx.lineWidth = 3;
            roundRectPath(ctx, 34, 34, w - 68, h - 68, 42);
            ctx.stroke();

            // Clean WhatsApp emerald pill
            ctx.fillStyle = 'rgba(37, 211, 102, 0.16)';
            roundRectPath(ctx, w / 2 - 190, 152, 380, 56, 28);
            ctx.fill();
            ctx.strokeStyle = '#25D366';
            ctx.lineWidth = 3;
            ctx.stroke();

            ctx.fillStyle = '#4ADE80';
            ctx.font = '800 26px monospace';
            ctx.textAlign = 'center';
            ctx.fillText('● WHATSAPP DIRECT', w / 2, 189);

            ctx.fillStyle = '#F8FAFC';
            ctx.font = '800 56px system-ui, -apple-system, sans-serif';
            ctx.fillText('Scan to Chat', w / 2, 294);

            ctx.fillStyle = '#94A3B8';
            ctx.font = '600 26px monospace';
            ctx.fillText('+62 838-7250-2379', w / 2, 344);

            // Crisp elevated white QR card with generous quiet zone
            const qrSize = 540;
            const qx = (w - qrSize) / 2;
            const qy = 406;

            ctx.save();
            ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
            ctx.shadowBlur = 32;
            ctx.shadowOffsetY = 14;
            ctx.fillStyle = '#FFFFFF';
            roundRectPath(ctx, qx - 36, qy - 36, qrSize + 72, qrSize + 72, 36);
            ctx.fill();
            ctx.restore();

            ctx.strokeStyle = '#25D366';
            ctx.lineWidth = 5;
            roundRectPath(ctx, qx - 36, qy - 36, qrSize + 72, qrSize + 72, 36);
            ctx.stroke();

            if (qrImg) {
                ctx.save();
                ctx.imageSmoothingEnabled = false;
                ctx.drawImage(qrImg, qx, qy, qrSize, qrSize);
                ctx.restore();
            }

            // Clean contact pill below QR
            ctx.fillStyle = '#25D366';
            ctx.font = '800 30px monospace';
            ctx.fillText('wa.me/6283872502379', w / 2, qy + qrSize + 102);

            ctx.fillStyle = '#CBD5E1';
            ctx.font = '600 26px monospace';
            ctx.fillText('devinjody@gmail.com  •  github.com/jodyys', w / 2, qy + qrSize + 164);

            // Sleek dark footer bar
            const footY = h - 220;
            ctx.fillStyle = '#07090E';
            ctx.fillRect(0, footY, w, 220);
            ctx.fillStyle = '#25D366';
            ctx.fillRect(0, footY, w, 6);

            ctx.fillStyle = '#F8FAFC';
            ctx.font = '800 44px system-ui, -apple-system, sans-serif';
            ctx.fillText('DEVIN JODIYUDANTO', w / 2, footY + 98);
            ctx.fillStyle = '#94A3B8';
            ctx.font = '600 25px monospace';
            ctx.fillText('DevOps Engineer  •  PT LinkNet Tbk', w / 2, footY + 150);
            ctx.textAlign = 'left';
        };

        drawBack(null);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;

        const qrImg = new Image();
        qrImg.onload = () => {
            drawBack(qrImg);
            tex.needsUpdate = true;
        };
        qrImg.src = './assets/wa-qr.png';

        return tex;
    }

    function createStrapTexture() {
        const w = 256;
        const h = 512;
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');

        // Rich charcoal woven base
        ctx.fillStyle = '#14171f';
        ctx.fillRect(0, 0, w, h);

        // Diagonal twill weave pattern for tactile fabric look
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        for (let y = 0; y < h; y += 6) {
            ctx.fillRect(0, y, w, 2);
        }
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        for (let x = 16; x < w - 16; x += 8) {
            ctx.fillRect(x, 0, 2, h);
        }

        // Orange side accent piping
        ctx.fillStyle = '#EA580C';
        ctx.fillRect(0, 0, 16, h);
        ctx.fillRect(w - 16, 0, 16, h);

        // 3D cylindrical edge shading (gives natural rounded fabric volume)
        const edgeGrad = ctx.createLinearGradient(0, 0, w, 0);
        edgeGrad.addColorStop(0, 'rgba(0, 0, 0, 0.55)');
        edgeGrad.addColorStop(0.12, 'rgba(0, 0, 0, 0.08)');
        edgeGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.06)');
        edgeGrad.addColorStop(0.88, 'rgba(0, 0, 0, 0.08)');
        edgeGrad.addColorStop(1, 'rgba(0, 0, 0, 0.55)');
        ctx.fillStyle = edgeGrad;
        ctx.fillRect(0, 0, w, h);

        // Bold DJ orange badge + DEVIN JODIYUDANTO print
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(Math.PI / 2);

        ctx.fillStyle = '#EA580C';
        ctx.beginPath();
        ctx.arc(-136, 0, 30, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = '800 24px monospace';
        ctx.textAlign = 'center';
        ctx.fillText('DJ', -136, 8);

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '800 28px system-ui, -apple-system, sans-serif';
        ctx.textAlign = 'left';
        ctx.fillText('DEVIN JODIYUDANTO', -92, 10);
        ctx.restore();

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.anisotropy = maxAnisotropy;
        return tex;
    }

    // ------------------------------------------------------------------
    // 3. 3D BEVELED EXTRUDED ID CARD (WITH REAL 3D PUNCH-HOLE SLOT) + HARDWARE
    // ------------------------------------------------------------------
    const cardGroup = new THREE.Group();
    scene.add(cardGroup);

    const cardW = 2.55;
    const cardH = 3.82;
    const cardR = 0.16;
    const cardDepth = 0.032;
    const SCALE = cardW / 1.6; // Proportional scale relative to Nelson's 1.6x2.4 card

    const drawRoundedRectShape = (path, x, y, w, h, r) => {
        const cr = Math.max(0, Math.min(r, w / 2, h / 2));
        const c = cr * 0.4477;
        path.moveTo(x + cr, y);
        path.lineTo(x + w - cr, y);
        path.bezierCurveTo(x + w - c, y, x + w, y + c, x + w, y + cr);
        path.lineTo(x + w, y + h - cr);
        path.bezierCurveTo(x + w, y + h - c, x + w - c, y + h, x + w - cr, y + h);
        path.lineTo(x + cr, y + h);
        path.bezierCurveTo(x + c, y + h, x, y + h - c, x, y + h - cr);
        path.lineTo(x, y + cr);
        path.bezierCurveTo(x, y + c, x + c, y, x + cr, y);
    };

    const slotW = 0.34 * SCALE;
    const slotH = 0.07 * SCALE;
    const slotY = cardH / 2 - 0.13 * SCALE;
    const bevel = 0.007 * SCALE;

    const cardShape = new THREE.Shape();
    drawRoundedRectShape(
        cardShape,
        -cardW / 2 + bevel,
        -cardH / 2 + bevel,
        cardW - bevel * 2,
        cardH - bevel * 2,
        Math.max(cardR - bevel, 0.008)
    );
    const slotHole = new THREE.Path();
    drawRoundedRectShape(
        slotHole,
        -slotW / 2 - bevel,
        slotY - slotH / 2 - bevel,
        slotW + bevel * 2,
        slotH + bevel * 2,
        slotH / 2 + bevel
    );
    cardShape.holes.push(slotHole);

    const coreGeo = new THREE.ExtrudeGeometry(cardShape, {
        depth: 0.018 * SCALE,
        bevelEnabled: true,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 5,
        curveSegments: 24
    });
    coreGeo.translate(0, 0, -0.009 * SCALE);

    const coreMat = new THREE.MeshPhysicalMaterial({
        color: new THREE.Color(0.05, 0.05, 0.07),
        roughness: 0.32,
        metalness: 0,
        clearcoat: 1,
        clearcoatRoughness: 0.08
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cardGroup.add(coreMesh);

    // Glossy laminated front & back faces with real punch-hole cutout
    const faceGeo = new THREE.ShapeGeometry(cardShape, 24);
    const facePos = faceGeo.getAttribute('position');
    const faceUV = faceGeo.getAttribute('uv');
    for (let i = 0; i < facePos.count; i++) {
        faceUV.setXY(
            i,
            (facePos.getX(i) + cardW / 2) / cardW,
            (facePos.getY(i) + cardH / 2) / cardH
        );
    }
    faceUV.needsUpdate = true;

    const frontMat = new THREE.MeshPhysicalMaterial({
        map: createFrontTexture(),
        roughness: 0.24,
        metalness: 0.02,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
    });
    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.position.z = 0.022 * SCALE;
    cardGroup.add(frontFace);

    const backMat = new THREE.MeshPhysicalMaterial({
        map: createBackTexture(),
        roughness: 0.24,
        metalness: 0.02,
        clearcoat: 0.9,
        clearcoatRoughness: 0.12,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
    });
    const backFace = new THREE.Mesh(faceGeo.clone(), backMat);
    backFace.position.z = -0.022 * SCALE;
    backFace.rotation.y = Math.PI;
    cardGroup.add(backFace);

    // 3D Metal Hardware (Nelson-style tilted chrome ring looping through slot + rounded clasp & hook)
    const RING_R = 0.095 * SCALE;
    const RING_TUBE = 0.0135 * SCALE;
    const CLIP_R = 0.036 * SCALE;
    const RING_Y = cardH / 2 - 0.055 * SCALE;
    const HANG_Y = RING_Y + RING_R;

    const metalMat = new THREE.MeshStandardMaterial({
        color: new THREE.Color('#d9dce2'),
        metalness: 1,
        roughness: 0.16
    });

    const ringMesh = new THREE.Mesh(
        new THREE.TorusGeometry(RING_R, RING_TUBE, 18, 72),
        metalMat
    );
    ringMesh.rotation.y = Math.PI / 2 - 0.7;
    ringMesh.position.set(0, RING_Y, 0);
    cardGroup.add(ringMesh);

    const buildClampGeo = (sw) => {
        const shape = new THREE.Shape();
        const w = sw * 1.16;
        const pad = 0.014 * SCALE;
        const hh = 0.061 * SCALE;
        drawRoundedRectShape(shape, -w / 2 + pad, -hh, w - pad * 2, hh * 2, 0.024 * SCALE);
        const geo = new THREE.ExtrudeGeometry(shape, {
            depth: 0.02 * SCALE,
            bevelEnabled: true,
            bevelThickness: 0.014 * SCALE,
            bevelSize: 0.014 * SCALE,
            bevelSegments: 6,
            curveSegments: 10
        });
        geo.translate(0, 0, -0.01 * SCALE);
        return geo;
    };

    const STRAP_SEGS = 72;
    const STRAP_U = [0, 0.07, 0.93, 1];
    const STRAP_ANGLES = [-0.95, -0.28, 0.28, 0.95];
    const strapWidthScaled = 0.36 * 0.62 * SCALE;

    const clipGroup = new THREE.Group();
    const clampMesh = new THREE.Mesh(buildClampGeo(strapWidthScaled), metalMat);
    clampMesh.position.y = 0.107 * SCALE;
    const hookMesh = new THREE.Mesh(
        new THREE.TorusGeometry(CLIP_R, 0.0105 * SCALE, 14, 40),
        metalMat
    );
    clipGroup.add(clampMesh, hookMesh);
    scene.add(clipGroup);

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
    // 4. NELSON-STYLE 72-SEGMENT 3D WOVEN STRAP (WITH PROCEDURAL NORMAL MAP)
    // ------------------------------------------------------------------
    const createStrapNormalMap = () => {
        let seed = 19;
        const rng = () => {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            return seed / 4294967296;
        };
        const noise = Float32Array.from({ length: 16384 }, () => rng());
        const arch = (v) => Math.sqrt(Math.max(0, 1 - 4 * v * v));
        const weave = (x, y) => {
            const ix = ((x % 128) + 128) % 128;
            const iy = ((y % 128) + 128) % 128;
            const gx = (ix / 128) * 8;
            const gy = (iy / 128) * 8;
            const cx = Math.floor(gx);
            const cy = Math.floor(gy);
            const ux = gx - cx - 0.5;
            const uy = gy - cy - 0.5;
            const even = (cx + cy) % 2 === 0;
            const px = arch(ux) * (0.55 + 0.45 * Math.cos(uy * Math.PI * (even ? 1 : 0.6)));
            const py = arch(uy) * (0.55 + 0.45 * Math.cos(ux * Math.PI * (even ? 0.6 : 1)));
            return (even ? Math.max(px, py * 0.7) : Math.max(py, px * 0.7)) + noise[iy * 128 + ix] * 0.08;
        };
        const data = new Uint8Array(65536);
        for (let y = 0; y < 128; y++) {
            for (let x = 0; x < 128; x++) {
                const nx = (weave(x - 1, y) - weave(x + 1, y)) * 1.6;
                const ny = (weave(x, y - 1) - weave(x, y + 1)) * 1.6;
                const len = Math.hypot(nx, ny, 1);
                const idx = (y * 128 + x) * 4;
                data[idx] = ((nx / len) * 0.5 + 0.5) * 255;
                data[idx + 1] = ((ny / len) * 0.5 + 0.5) * 255;
                data[idx + 2] = ((1 / len) * 0.5 + 0.5) * 255;
                data[idx + 3] = 255;
            }
        }
        const tex = new THREE.DataTexture(data, 128, 128);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(2, 4.4);
        tex.generateMipmaps = true;
        tex.needsUpdate = true;
        return tex;
    };

    const buildStrapGeo = (segs) => {
        const cols = STRAP_U.length;
        const geo = new THREE.BufferGeometry();
        geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(segs * cols * 3), 3));
        geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(segs * cols * 3), 3));
        geo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(segs * cols * 2), 2));
        const indices = [];
        for (let r = 0; r < segs - 1; r++) {
            for (let c = 0; c < cols - 1; c++) {
                const i = r * cols + c;
                indices.push(i, i + cols, i + 1, i + 1, i + cols, i + cols + 1);
            }
        }
        geo.setIndex(indices);
        return geo;
    };

    const strapGeo = buildStrapGeo(STRAP_SEGS);
    const strapMat = new THREE.MeshPhysicalMaterial({
        map: createStrapTexture(),
        normalMap: createStrapNormalMap(),
        normalScale: new THREE.Vector2(1.35, 1.35),
        roughness: 0.62,
        metalness: 0.08,
        sheen: 1,
        sheenRoughness: 0.35,
        sheenColor: new THREE.Color(0.45, 0.45, 0.5),
        side: THREE.DoubleSide
    });
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.frustumCulled = false;
    scene.add(strapMesh);

    // ------------------------------------------------------------------
    // 5. NELSON-STYLE XPBD RIGID-BODY QUATERNION LANYARD PHYSICS
    // ------------------------------------------------------------------
    const lerp = (a, b, t) => a + (b - a) * t;
    const NODES = 4;
    const NODE_MASS_INV = 20;
    const SUBSTEP_DT = 1 / 240;
    const SOLVER_ITERS = 2;

    const ANCHOR = new THREE.Vector3(0, 4.65, 0);
    const ROPE_LENGTH = 3.65;

    const physicsConfig = {
        gravity: 1.2,
        damping: 0.35,
        elasticity: 0.7,
        breeze: prefersReducedMotion ? 0 : 0.1,
        autoFlip: !prefersReducedMotion
    };

    const makeVecs = () => Array.from({ length: NODES + 1 }, () => new THREE.Vector3());
    const sim = {
        nodes: makeVecs(),
        previous: makeVecs(),
        velocities: makeVecs(),
        lengths: new Float64Array(NODES),
        impulses: new Float64Array(NODES),
        rest: ROPE_LENGTH / NODES,
        anchor: ANCHOR.clone(),
        body: {
            position: new THREE.Vector3(),
            previous: new THREE.Vector3(),
            velocity: new THREE.Vector3(),
            quaternion: new THREE.Quaternion(),
            previousQuaternion: new THREE.Quaternion(),
            angular: new THREE.Vector3(),
            mass: 1,
            inverseInertia: new THREE.Vector3(
                12 / (cardH * cardH + cardDepth * cardDepth),
                12 / (cardW * cardW + cardDepth * cardDepth),
                12 / (cardW * cardW + cardH * cardH)
            ),
            hang: new THREE.Vector3(0, HANG_Y, 0)
        },
        grab: null,
        turn: 0,
        twist: 0,
        twistRaw: 0
    };

    const scratch = {
        a: new THREE.Vector3(),
        b: new THREE.Vector3(),
        c: new THREE.Vector3(),
        d: new THREE.Vector3(),
        e: new THREE.Vector3(),
        f: new THREE.Vector3(),
        g: new THREE.Vector3(),
        pin: new THREE.Vector3(),
        q: new THREE.Quaternion(),
        r: new THREE.Quaternion()
    };

    const applyWorldInertia = (body, vec, out) => {
        scratch.r.copy(body.quaternion).invert();
        out.copy(vec).applyQuaternion(scratch.r);
        out.set(
            out.x * body.inverseInertia.x,
            out.y * body.inverseInertia.y,
            out.z * body.inverseInertia.z
        );
        return out.applyQuaternion(body.quaternion);
    };

    const integrateQuat = (q, omegaDt) => {
        const { x, y, z, w } = q;
        q.x += 0.5 * (omegaDt.x * w + omegaDt.y * z - omegaDt.z * y);
        q.y += 0.5 * (omegaDt.y * w + omegaDt.z * x - omegaDt.x * z);
        q.z += 0.5 * (omegaDt.z * w + omegaDt.x * y - omegaDt.y * x);
        q.w += 0.5 * (-omegaDt.x * x - omegaDt.y * y - omegaDt.z * z);
        q.normalize();
    };

    const effectiveInvMass = (body, arm, dir) => {
        const cross = scratch.c.crossVectors(arm, dir);
        return 1 / body.mass + cross.dot(applyWorldInertia(body, cross, scratch.d));
    };

    const applyBodyImpulse = (body, arm, impulse) => {
        body.position.addScaledVector(impulse, 1 / body.mass);
        integrateQuat(
            body.quaternion,
            applyWorldInertia(body, scratch.e.crossVectors(arm, impulse), scratch.f)
        );
    };

    const solveSegment = (s, idx, dt, params) => {
        const { nodes, body } = s;
        const p0 = nodes[idx];
        const w0 = idx === 0 ? 0 : NODE_MASS_INV;
        const isLast = idx === NODES - 1;
        const arm = scratch.g;
        let p1 = nodes[idx + 1];
        if (isLast) {
            arm.copy(body.hang).applyQuaternion(body.quaternion);
            p1 = scratch.b.copy(body.position).add(arm);
        }
        const delta = scratch.a.subVectors(p1, p0);
        const dist = delta.length();
        const stretch = dist - s.rest;
        if (stretch <= 0 || dist < 1e-9) return;
        const dir = delta.divideScalar(dist);
        const w1 = isLast ? effectiveInvMass(body, arm, dir) : NODE_MASS_INV;
        const relVel = (dist - s.lengths[idx]) / dt;
        const force =
            (params.hold * Math.tanh((params.stiffness * stretch) / params.hold) +
                params.spring * stretch +
                params.bandDamping * Math.max(0, relVel)) *
                dt *
                dt -
            s.impulses[idx];
        if (force <= 0) return;
        const imp = Math.min(stretch / (w0 + w1), force);
        s.impulses[idx] += imp;
        if (w0) p0.addScaledVector(dir, imp * w0);
        if (isLast) applyBodyImpulse(body, arm, dir.multiplyScalar(-imp));
        else p1.addScaledVector(dir, -imp * w1);
    };

    const solveGrab = (body, grab, targetPin) => {
        const arm = scratch.g.copy(grab.local).applyQuaternion(body.quaternion);
        const err = scratch.a.copy(targetPin).sub(body.position).sub(arm);
        const dist = err.length();
        if (dist < 1e-9) return;
        const dir = err.divideScalar(dist);
        const mag = dist / effectiveInvMass(body, arm, dir);
        applyBodyImpulse(body, arm, dir.multiplyScalar(mag));
    };

    const resetSim = (withIntroDrop) => {
        const { nodes, previous, velocities, body, anchor } = sim;
        nodes[0].copy(anchor);
        for (let i = 1; i <= NODES; i++) {
            nodes[i].copy(nodes[i - 1]);
            if (withIntroDrop) nodes[i].x += sim.rest;
            else nodes[i].y -= sim.rest;
        }
        body.quaternion.identity();
        if (withIntroDrop) {
            body.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
        }
        body.hang.set(0, HANG_Y, 0);
        const arm = scratch.a.copy(body.hang).applyQuaternion(body.quaternion);
        body.position.copy(nodes[NODES]).sub(arm);
        body.previous.copy(body.position);
        body.previousQuaternion.copy(body.quaternion);
        body.velocity.set(0, 0, 0);
        body.angular.set(0, 0, 0);
        if (withIntroDrop) {
            body.velocity.set(-4.5, -1.5, 0);
            body.angular.z = -5.5;
        }
        for (let i = 0; i <= NODES; i++) {
            previous[i].copy(nodes[i]);
            velocities[i].set(0, 0, 0);
        }
        sim.lengths.fill(sim.rest);
        sim.turn = 0;
        sim.twist = 0;
        sim.twistRaw = 0;
    };

    resetSim(!prefersReducedMotion);

    const getPhysicsParams = () => {
        const g = 40 * physicsConfig.gravity;
        const n = Math.max(g, 20);
        const el = physicsConfig.elasticity;
        const da = physicsConfig.damping;
        return {
            gravity: g,
            hold: n * lerp(2.2, 5.5, el),
            stiffness: n * 10 * NODES,
            spring: n * lerp(0.1, 0.4, el) * NODES,
            bandDamping: n * lerp(0.3, 0.08, el) * NODES,
            linearDrag: 0.25 * Math.pow(16, da),
            angularDrag: 0.5 * Math.pow(12, da),
            air: 0.15,
            broadside: 0.5,
            spinAir: 0.03,
            nodeDrag: 2,
            nodeAir: 0.2,
            twist: 30,
            twistDamping: 3,
            grip: 40,
            gripDamping: 6,
            breeze: physicsConfig.breeze
        };
    };

    const stepPhysics = (dt, params, elapsed) => {
        const steps = Math.max(1, Math.ceil(dt / SUBSTEP_DT - 1e-6));
        const h = dt / steps;
        const { nodes, previous, velocities, body } = sim;
        const windX =
            params.breeze *
            (Math.sin(elapsed * 0.53) * 0.7 + Math.sin(elapsed * 1.31 + 1.7) * 0.3) *
            3;
        const windZ = params.breeze * Math.sin(elapsed * 0.37 + 0.6) * 2;
        const grab = sim.grab;
        const pin = scratch.pin;
        const nodeDecay = Math.exp(-params.nodeDrag * h);
        const linDecay = Math.exp(-params.linearDrag * h);
        const angDecay = Math.exp(-params.angularDrag * h);

        for (let s = 0; s < steps; s++) {
            for (let i = 1; i < NODES; i++) {
                const v = velocities[i];
                v.y -= params.gravity * h;
                v.x += windX * h;
                v.z += windZ * h;
                previous[i].copy(nodes[i]);
                nodes[i].addScaledVector(v, h);
            }

            body.previous.copy(body.position);
            body.previousQuaternion.copy(body.quaternion);
            const q = body.quaternion;

            if (grab) {
                const dq = scratch.q.copy(grab.rotation).multiply(scratch.r.copy(q).invert());
                if (dq.w < 0) dq.set(-dq.x, -dq.y, -dq.z, -dq.w);
                const torque = scratch.a.set(dq.x, dq.y, dq.z).multiplyScalar(2 * params.grip);
                torque.addScaledVector(body.angular, -params.gripDamping);
                body.angular.addScaledVector(applyWorldInertia(body, torque, scratch.b), h);
            }

            const upAxis = scratch.a.set(0, 1, 0).applyQuaternion(q);
            const proj = scratch.b.set(
                -upAxis.x * upAxis.z,
                -upAxis.y * upAxis.z,
                1 - upAxis.z * upAxis.z
            );
            if (proj.lengthSq() > 0.001) {
                const fwd = scratch.d.set(0, 0, 1).applyQuaternion(q);
                const angle = Math.atan2(
                    scratch.e.crossVectors(proj, fwd).dot(upAxis),
                    proj.dot(fwd)
                );
                let diff = angle - sim.twistRaw;
                if (diff > Math.PI) diff -= Math.PI * 2;
                else if (diff < -Math.PI) diff += Math.PI * 2;
                sim.twist += diff;
                sim.twistRaw = angle;
            }

            if (!grab) {
                const spin = body.angular.dot(upAxis);
                body.angular.addScaledVector(
                    upAxis,
                    (params.twist * (sim.turn - sim.twist) - params.twistDamping * spin) * h
                );
            }

            body.velocity.y -= params.gravity * h;
            body.velocity.x += windX * 0.35 * h;
            body.velocity.z += windZ * 0.35 * h;
            body.position.addScaledVector(body.velocity, h);
            integrateQuat(body.quaternion, scratch.f.copy(body.angular).multiplyScalar(h));

            sim.impulses.fill(0);
            if (grab) pin.lerpVectors(grab.from, grab.target, (s + 1) / steps);

            for (let it = 0; it < SOLVER_ITERS; it++) {
                for (let i = 0; i < NODES; i++) solveSegment(sim, i, h, params);
                if (grab) solveGrab(body, grab, pin);
            }

            for (let i = 1; i < NODES; i++) {
                const v = velocities[i]
                    .subVectors(nodes[i], previous[i])
                    .divideScalar(h)
                    .multiplyScalar(nodeDecay);
                v.multiplyScalar(1 / (1 + params.nodeAir * v.length() * h));
            }

            body.velocity.subVectors(body.position, body.previous).divideScalar(h);
            const dq = scratch.q
                .copy(body.previousQuaternion)
                .invert()
                .premultiply(body.quaternion);
            body.angular.set(dq.x, dq.y, dq.z).multiplyScalar((2 / h) * (dq.w < 0 ? -1 : 1));

            const normal = scratch.a.set(0, 0, 1).applyQuaternion(body.quaternion);
            const vNorm = body.velocity.dot(normal);
            const vTang = scratch.b.copy(body.velocity).addScaledVector(normal, -vNorm);
            vTang.multiplyScalar(1 / (1 + params.air * vTang.length() * h));
            body.velocity
                .copy(vTang)
                .addScaledVector(normal, vNorm / (1 + params.broadside * Math.abs(vNorm) * h))
                .multiplyScalar(linDecay);
            body.angular.multiplyScalar(angDecay / (1 + params.spinAir * body.angular.length() * h));

            if (body.velocity.lengthSq() > 3600) body.velocity.setLength(60);
            if (body.angular.lengthSq() > 1600) body.angular.setLength(40);

            nodes[NODES].copy(body.hang).applyQuaternion(body.quaternion).add(body.position);
            for (let i = 0; i < NODES; i++) sim.lengths[i] = nodes[i].distanceTo(nodes[i + 1]);
        }

        if (grab) grab.from.copy(grab.target);
    };

    // ------------------------------------------------------------------
    // 6. POINTER INTERACTION (DRAG, ELASTIC THROW & CLICK-TO-FLIP)
    // ------------------------------------------------------------------
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    let clickDownInfo = null;
    let isHoveringCard = false;

    const updateRay = (e) => {
        const rect = renderer.domElement.getBoundingClientRect();
        pointerNDC.set(
            ((e.clientX - rect.left) / rect.width) * 2 - 1,
            -((e.clientY - rect.top) / rect.height) * 2 + 1
        );
        raycaster.setFromCamera(pointerNDC, camera);
    };

    const hitTestCard = () => {
        cardGroup.updateMatrixWorld();
        return (
            raycaster.intersectObjects([coreMesh, frontFace, backFace, clampMesh, ringMesh], false)[0] ||
            null
        );
    };

    const flipCard = (hitPoint, impulseStrength = 9) => {
        const body = sim.body;
        const upAxis = scratch.a.set(0, 1, 0).applyQuaternion(body.quaternion);
        let dir = sim.turn > 0 ? -1 : 1;
        if (sim.turn === 0) {
            const toCam = scratch.c.subVectors(hitPoint, camera.position).normalize();
            dir = scratch.b.subVectors(hitPoint, body.position).cross(toCam).dot(upAxis) < 0 ? -1 : 1;
        }
        sim.turn = sim.turn === 0 ? Math.PI * dir : 0;
        body.angular.addScaledVector(upAxis, impulseStrength * dir);
    };

    const preventTouchScroll = (e) => {
        if (sim.grab) e.preventDefault();
    };

    window.addEventListener('pointerdown', (e) => {
        if (e.button > 0) return;
        const rect = renderer.domElement.getBoundingClientRect();
        if (
            e.clientX < rect.left ||
            e.clientX > rect.right ||
            e.clientY < rect.top ||
            e.clientY > rect.bottom
        ) {
            return;
        }
        updateRay(e);
        const hit = hitTestCard();
        if (hit) {
            sim.grab = {
                local: hit.point
                    .clone()
                    .sub(sim.body.position)
                    .applyQuaternion(sim.body.quaternion.clone().invert()),
                rotation: sim.body.quaternion.clone(),
                reach: hit.distance,
                from: hit.point.clone(),
                target: hit.point.clone()
            };
            clickDownInfo = {
                x: e.clientX,
                y: e.clientY,
                time: performance.now(),
                point: hit.point.clone()
            };
            document.body.style.cursor = 'grabbing';
            window.addEventListener('touchmove', preventTouchScroll, { passive: false });
            e.preventDefault();
        }
    });

    window.addEventListener('pointermove', (e) => {
        if (sim.grab) {
            updateRay(e);
            if (
                clickDownInfo &&
                Math.hypot(e.clientX - clickDownInfo.x, e.clientY - clickDownInfo.y) > 6
            ) {
                clickDownInfo = null;
            }
            raycaster.ray.at(sim.grab.reach, sim.grab.target);
        } else if (e.pointerType !== 'touch') {
            const rect = renderer.domElement.getBoundingClientRect();
            const inside =
                e.clientX >= rect.left &&
                e.clientX <= rect.right &&
                e.clientY >= rect.top &&
                e.clientY <= rect.bottom;
            if (inside) {
                updateRay(e);
                isHoveringCard = !!hitTestCard();
            } else {
                isHoveringCard = false;
            }
            document.body.style.cursor = isHoveringCard ? 'grab' : '';
        }
    });

    const releaseGrab = (e) => {
        if (sim.grab) {
            sim.grab = null;
            window.removeEventListener('touchmove', preventTouchScroll);
            if (
                clickDownInfo &&
                e.type === 'pointerup' &&
                performance.now() - clickDownInfo.time < 450
            ) {
                flipCard(clickDownInfo.point);
            }
            clickDownInfo = null;
            document.body.style.cursor = isHoveringCard && e.pointerType !== 'touch' ? 'grab' : '';
        }
    };

    window.addEventListener('pointerup', releaseGrab);
    window.addEventListener('pointercancel', releaseGrab);

    // Pause WebGL loop when hero is scrolled out of view for silky-smooth page scrolling
    let inView = true;
    const visObserver = new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
    });
    visObserver.observe(mount);

    // ------------------------------------------------------------------
    // 7. RESPONSIVE RESIZE (FULL-HERO FOREGROUND OVERLAY ON DESKTOP & MOBILE)
    // ------------------------------------------------------------------
    let hasFramed = false;
    let lastW = 0;
    let lastH = 0;
    const stableMobileH = Math.min(410, Math.max(340, window.innerHeight * 0.46));

    function resize() {
        const w = mount.clientWidth;
        const h = mount.clientHeight;
        if (!w || !h) return;
        // Guard against Android URL-bar micro-resizes that clear the WebGL canvas and cause flicker
        if (hasFramed && Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 40) return;
        lastW = w;
        lastH = h;

        const aspect = w / h;
        const isDesktop = window.innerWidth > 992;

        let frustumH;
        if (isDesktop) {
            frustumH = cardH / 0.62;
            const minW = cardW / 0.74;
            if (frustumH * aspect < minW) frustumH = minW / aspect;
        } else {
            const cardPxH = stableMobileH * 0.62;
            frustumH = (cardH / cardPxH) * h;
            const minW = cardW / 0.68;
            if (frustumH * aspect < minW) frustumH = minW / aspect;
        }
        const frustumW = frustumH * aspect;

        camera.aspect = aspect;
        camera.position.set(0, 0, frustumH / 2 / Math.tan((FOV * Math.PI) / 360));
        camera.lookAt(0, 0, 0);
        camera.updateProjectionMatrix();
        renderer.setSize(w, h, false);

        const anchorX = isDesktop ? (0.78 - 0.5) * frustumW : 0;
        const topY = frustumH / 2 + 0.95;
        let restY;
        if (isDesktop) {
            restY = frustumH / 2 - frustumH * lerp(0.12, 0.42, 0.56) + (HANG_Y - cardH / 2);
        } else {
            const topZoneWorld = (stableMobileH / h) * frustumH;
            restY = frustumH / 2 - topZoneWorld * 0.30 + (HANG_Y - cardH / 2);
        }

        sim.anchor.set(anchorX, topY, 0);
        sim.rest = Math.max(0.25, (topY - restY) / NODES);
        sim.nodes[0].copy(sim.anchor);
        sim.previous[0].copy(sim.anchor);

        if (!hasFramed) {
            hasFramed = true;
            resetSim(!prefersReducedMotion);
        }
        // Immediately re-render after setSize so the canvas never flashes blank
        renderer.render(scene, camera);
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(mount);

    // ------------------------------------------------------------------
    // 8. NELSON-STYLE CONTINUOUS 3D STRAP & CLIP MESH UPDATE
    // ------------------------------------------------------------------
    const curvePoints = Array.from({ length: STRAP_SEGS }, () => new THREE.Vector3());
    const curveNormals = Array.from({ length: STRAP_SEGS }, () => new THREE.Vector3());
    const profileTrig = STRAP_ANGLES.map((a) => [Math.cos(a), Math.sin(a)]);
    const curveControl = [];
    const ptR = new THREE.Vector3();
    const ptZ = new THREE.Vector3();
    const spline = new THREE.CatmullRomCurve3(curveControl, false, 'centripetal');
    const basisHelper = {
        tangent: new THREE.Vector3(),
        toCamera: new THREE.Vector3(),
        basis: new THREE.Matrix4(),
        up: new THREE.Vector3(),
        across: new THREE.Vector3(),
        facing: new THREE.Vector3(),
        end: new THREE.Vector3()
    };

    function updateStrapMesh() {
        const endNode = sim.nodes[NODES];
        const offsetTop = 0.236 * SCALE;
        const offsetZ = 0.0885 * SCALE;
        let idx = NODES - 1;
        while (idx > 0 && sim.nodes[idx].distanceTo(endNode) < offsetTop * 1.1) idx--;
        const upDir = basisHelper.up.subVectors(sim.nodes[idx], endNode);
        if (upDir.lengthSq() < 1e-8) upDir.set(0, 1, 0).applyQuaternion(sim.body.quaternion);
        upDir.normalize();
        ptR.copy(endNode).addScaledVector(upDir, offsetTop);
        ptZ.copy(endNode).addScaledVector(upDir, offsetZ);
        curveControl.length = 0;
        for (let i = 0; i <= idx; i++) curveControl.push(sim.nodes[i]);
        curveControl.push(ptR, ptZ);
        spline.updateArcLengths();
        const maxSeg = STRAP_SEGS - 1;
        for (let i = 0; i < STRAP_SEGS; i++) spline.getPointAt(i / maxSeg, curvePoints[i]);

        const totalLen = spline.getLength();
        const twistRatio = 1 - ptR.distanceTo(ptZ) / Math.max(totalLen, 0.001);
        const posAttr = strapGeo.getAttribute('position');
        const normAttr = strapGeo.getAttribute('normal');
        const uvAttr = strapGeo.getAttribute('uv');
        const cols = STRAP_U.length;
        const restTotal = sim.rest * NODES;
        const vMax = restTotal / (strapWidthScaled * 2.2);
        const widthPinch =
            strapWidthScaled / Math.pow(Math.max(1, totalLen / Math.max(restTotal, 0.001)), 0.35);
        const { tangent, toCamera, across, facing } = basisHelper;

        for (let i = 0; i < STRAP_SEGS; i++) {
            tangent.subVectors(
                curvePoints[Math.min(maxSeg, i + 1)],
                curvePoints[Math.max(0, i - 1)]
            );
            if (tangent.lengthSq() < 1e-12) tangent.set(0, -1, 0);
            tangent.normalize();
            toCamera.subVectors(camera.position, curvePoints[i]).normalize();
            const binorm = curveNormals[i].crossVectors(toCamera, tangent);
            if (binorm.lengthSq() < 1e-10) {
                binorm.copy(i > 0 ? curveNormals[i - 1] : scratch.a.set(1, 0, 0));
            }
            binorm.normalize();
            if (i > 0 && binorm.dot(curveNormals[i - 1]) < 0) binorm.negate();
            const tw = -sim.twist * Math.pow(Math.min(1, i / maxSeg / twistRatio), 1.3);
            facing.crossVectors(tangent, binorm);
            across.copy(binorm).multiplyScalar(Math.cos(tw)).addScaledVector(facing, Math.sin(tw));
            facing.crossVectors(tangent, across);
            const pt = curvePoints[i];
            const vCoord = (1 - i / maxSeg) * vMax;
            for (let c = 0; c < cols; c++) {
                const vIdx = i * cols + c;
                const off = (STRAP_U[c] - 0.5) * widthPinch;
                const crown = (c === 1 || c === 2) ? 0.014 * SCALE : 0;
                const [cs, sn] = profileTrig[c];
                posAttr.setXYZ(
                    vIdx,
                    pt.x + across.x * off + facing.x * crown,
                    pt.y + across.y * off + facing.y * crown,
                    pt.z + across.z * off + facing.z * crown
                );
                normAttr.setXYZ(
                    vIdx,
                    facing.x * cs + across.x * sn,
                    facing.y * cs + across.y * sn,
                    facing.z * cs + across.z * sn
                );
                uvAttr.setXY(vIdx, STRAP_U[c], vCoord);
            }
        }

        basisHelper.end.copy(across);
        posAttr.needsUpdate = true;
        normAttr.needsUpdate = true;
        uvAttr.needsUpdate = true;

        across
            .copy(basisHelper.end)
            .addScaledVector(upDir, -basisHelper.end.dot(upDir))
            .normalize();
        facing.crossVectors(across, upDir).normalize();
        basisHelper.basis.makeBasis(across, upDir, facing);
        clipGroup.quaternion.setFromRotationMatrix(basisHelper.basis);
        clipGroup.position.copy(endNode);
    }

    // ------------------------------------------------------------------
    // 9. ANIMATION LOOP (AUTO-FLIP + TAB-VISIBILITY PAUSE)
    // ------------------------------------------------------------------
    let rafId = null;
    let lastTime = performance.now();
    let elapsed = 0;
    let nextAutoFlip = 6 + Math.random() * 5;
    let autoFlipped = false;

    function animate(now) {
        if (document.hidden) {
            rafId = null;
            return;
        }
        rafId = requestAnimationFrame(animate);
        if (!inView) {
            lastTime = now;
            return;
        }
        const dt = Math.min(1 / 50, Math.max(1 / 240, (now - lastTime) / 1000));
        lastTime = now;
        elapsed += dt;

        if (physicsConfig.autoFlip && !sim.grab) {
            if (autoFlipped && sim.twist * Math.sign(sim.turn) >= Math.PI * 0.85) {
                autoFlipped = false;
                flipCard(sim.body.position, 3.5);
                nextAutoFlip = elapsed + 8 + Math.random() * 10;
            } else if (!autoFlipped && sim.turn === 0 && elapsed >= nextAutoFlip) {
                flipCard(sim.body.position, 3.5);
                autoFlipped = sim.turn !== 0;
            }
        }

        stepPhysics(dt, getPhysicsParams(), elapsed);

        const b = sim.body;
        if (!Number.isFinite(b.position.x + b.position.y + b.position.z + b.quaternion.w)) {
            sim.grab = null;
            resetSim(false);
        }

        cardGroup.position.copy(b.position);
        cardGroup.quaternion.copy(b.quaternion);

        shadowPlane.position.set(b.position.x + 0.18, b.position.y - 0.14, b.position.z - 0.55);
        shadowPlane.rotation.z = cardGroup.rotation.z;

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
