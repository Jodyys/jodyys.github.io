/**
 * Upright Hanging Lanyard & Double-Sided 3D ID Card
 * Connected single-object swinging assembly (strap + metal clip + ring + card)
 * with tap-to-flip 180° and subtle 3D lighting glare.
 */
(function initUprightLanyard() {
    const mount = document.getElementById('lanyardMount');
    if (!mount) return;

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
        <div class="lanyard-pendulum" id="lanyardPendulum">
            <!-- Vertical Black Lanyard Strap with Orange Accent -->
            <div class="lanyard-strap" aria-hidden="true">
                <span class="lanyard-strap-text">DJ &bull; DEVIN JODIYUDANTO</span>
            </div>

            <!-- Physically Connected Metal Badge Clip & Circular Hook -->
            <div class="lanyard-hardware" aria-hidden="true">
                <div class="lanyard-clamp">
                    <span class="clamp-rivet"></span>
                </div>
                <div class="lanyard-swivel"></div>
                <div class="lanyard-hook-ring"></div>
            </div>

            <!-- Perfectly Upright 3D Extruded ID Card (rotate 0deg at rest) -->
            <div class="lanyard-card-3d" id="lanyardCard3d" role="button" tabindex="0" aria-label="Flip 3D Developer ID Card">
                <div class="lanyard-thickness layer-1" aria-hidden="true"></div>
                <div class="lanyard-thickness layer-2" aria-hidden="true"></div>
                <div class="lanyard-thickness layer-3" aria-hidden="true"></div>

                <!-- FRONT FACE -->
                <div class="lanyard-face lanyard-front">
                    <div class="lanyard-glare" aria-hidden="true"></div>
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
                    <div class="lanyard-glare" aria-hidden="true"></div>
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

    const card3d = document.getElementById('lanyardCard3d');
    if (!card3d) return;

    function toggleFlip() {
        card3d.classList.toggle('is-flipped');
    }

    card3d.addEventListener('click', toggleFlip);
    card3d.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            toggleFlip();
        }
    });
})();
