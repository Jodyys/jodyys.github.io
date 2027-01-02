// ==========================================================================
// 0. DARK / LIGHT THEME SWITCHER (PERSISTENT)
// ==========================================================================
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');

function syncThemeUI() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (themeIcon) {
        themeIcon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
    }
    if (themeLabel) {
        themeLabel.textContent = isLight ? 'DARK' : 'LIGHT';
    }
}

function toggleTheme() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('portfolio-theme-default-light', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('portfolio-theme-default-light', 'light');
    }
    syncThemeUI();
}

syncThemeUI();
themeToggle?.addEventListener('click', toggleTheme);

// ==========================================================================
// 1. BILINGUAL LANGUAGE TOGGLE (EN / ID — PERSISTENT)
// ==========================================================================
const langToggle = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');

const enTextCache = new Map();
const enHtmlCache = new Map();

document.querySelectorAll('[data-i18n]').forEach(el => {
    enTextCache.set(el, el.textContent);
});
document.querySelectorAll('[data-i18n-html]').forEach(el => {
    enHtmlCache.set(el, el.innerHTML);
});

const i18nID = {
    text: {
        nav_about: 'TENTANG',
        nav_stack: 'STACK',
        nav_k8s: 'K8S',
        nav_exp: 'PENGALAMAN',
        nav_projects: 'PROYEK',
        nav_edu: 'EDUKASI',
        nav_connect: 'KONTAK',
        hero_h1_1: 'MEMBANGUN &',
        hero_h1_2: 'MENGOTOMASI',
        hero_h1_3: 'INFRASTRUKTUR CLOUD.',
        btn_projects: 'LIHAT PROYEK',
        btn_cv: 'UNDUH CV',
        hero_open: 'UTC+7 // SIAP BEKERJA',
        sec_about_title: '001 // TENTANG_SAYA',
        sec_about_sub: '// ARSITEKTUR, OTOMASI & KEANDALAN SISTEM',
        about_tag: 'RINGKASAN_PROFIL',
        about_status: '● TERBUKA UNTUK PELUANG KARIR',
        sec_stack_sub: '// MATRIKS INFRASTRUKTUR CLOUD & DEVOPS',
        matrix_badge: 'MATRIKS KEAHLIAN TEKNIS',
        matrix_heading: 'Stack Lengkap Cloud & DevOps',
        tab_all: 'Semua Stack',
        sec_k8s_title: '003 // ARSITEKTUR_K8S',
        sec_k8s_sub: '// BLUEPRINT KUBERNETES MULTI-CLOUD (GKE • EKS • TKE)',
        k8s_badge: 'BLUEPRINT_PRODUCTION // GKE • EKS • TKE',
        k8s_btn_yaml: 'MANIFEST K8S',
        k8s_arch_title: 'ALUR TRAFIK & CI/CD',
        k8s_arch_hint: 'KLIK NODE UNTUK DETAIL ARSITEKTUR',
        sec_exp_sub: '// OPERASIONAL & WORKLOAD PRODUCTION',
        exp1_date: 'JUL 2026 - SEKARANG',
        exp2_date: 'AGU 2025 - JUL 2026',
        sec_prj_title: '005 // PROYEK_PRIBADI',
        sec_prj_sub: '// LAB PIPELINE CI/CD, DEVSECOPS & K8S',
        prj1_sub: 'Password Manager E2EE Zero-Knowledge & Pipeline DevSecOps',
        prj2_sub: 'Asisten Pencari Kerja AI, IMAP Autopilot & Bot Telegram 2-Arah',
        prj3_sub: 'Aplikasi Keuangan Pasangan & Container Hardening Otomatis',
        prj4_sub: 'Aplikasi Mobile Pendamping Lokasi & Static Edge 0 MB RAM',
        sec_edu_sub: '// PENDIDIKAN, BOOTCAMP & SERTIFIKASI RESMI',
        edu_tag_deg: 'PENDIDIKAN',
        edu_deg1: 'Sarjana (S1), Sistem Informasi',
        edu_date1: 'Jakarta, Indonesia | AGU 2026 - SEKARANG',
        edu_deg2: 'Diploma (D3), Sistem Informasi',
        edu_date2: 'Bekasi, Indonesia | AGU 2018 - NOV 2021',
        edu_boot_title: 'Pelatihan Intensif',
        edu_cert_title: 'Sertifikasi',
        footer_status: 'STATUS: TERBUKA UNTUK POSISI DEVOPS & CLOUD ENGINEER'
    },
    html: {
        hero_desc: 'Halo, saya <strong>Devin Jodiyudanto</strong> — membangun infrastruktur cloud yang andal, mengotomasi deployment CI/CD, dan menjaga sistem production tetap stabil.',
        about_p1: 'Saya seorang <strong>DevOps Engineer</strong> dengan <strong>pengalaman hands-on 1+ tahun</strong> mengelola cluster <strong>Kubernetes</strong> production (GKE, EKS, TKE), membangun <strong>pipeline CI/CD</strong>, dan mengotomasi infrastruktur cloud.',
        about_p2: 'Saya fokus pada <strong>kontainerisasi, DevSecOps, dan observability</strong>—menggunakan Docker, Azure DevOps, Jenkins, Terraform, Ansible, Prometheus, dan Grafana agar proses deployment tetap cepat, aman, dan andal.',
        exp1_b1: 'Mendukung dan memelihara cluster Kubernetes production lintas environment <strong>GKE, EKS, dan TKE</strong>.',
        exp1_b2: 'Mengelola dan memelihara pipeline CI/CD <strong>Azure DevOps</strong> untuk mendukung proses deployment dan rilis aplikasi.',
        exp1_b3: 'Berkolaborasi dengan tim Developer, QA, DBA, dan Infrastruktur untuk troubleshooting deployment, koordinasi rilis, dan menjaga ketersediaan aplikasi.',
        exp1_b4: 'Mengadministrasi resource Kubernetes (Deployments, Services, Ingress, ConfigMaps, Secrets) dengan integrasi <strong>Azure Key Vault</strong>.',
        exp1_b5: 'Mendiagnosis dan menyelesaikan insiden Kubernetes production (<span class="code-chip">CrashLoopBackOff</span>, <span class="code-chip">ImagePullBackOff</span>, <span class="code-chip">CreateContainerConfigError</span>) serta menjalankan rolling updates, restart pod, dan validasi deployment.',
        exp2_b1: 'Membangun dan mengonfigurasi monitoring sistem serta analitik log menggunakan <strong>Prometheus, Grafana, Kibana, FortiWeb, dan FortiGate</strong> untuk visibilitas infrastruktur menyeluruh.',
        exp2_b2: 'Mengotomasi instalasi agen monitoring (<strong>Node Exporter, cAdvisor</strong>) di <strong>7 server Linux</strong> menggunakan playbook <strong>Ansible</strong>.',
        exp2_b3: 'Mengonfigurasi dan mengelola keamanan firewall <strong>FortiGate</strong>, aturan web filtering, security profile, pembaruan firmware, serta kebijakan Data Loss Prevention (DLP).',
        exp2_b4: 'Menyusun aturan alerting <strong>Prometheus</strong> serta kustomisasi dashboard <strong>Grafana</strong> untuk pemantauan ambang batas infrastruktur secara real-time.',
        exp2_b5: 'Membuat script <strong>Bash</strong> otomatis dan jadwal cron job untuk backup berkala ke NAS demi menjaga integritas data dan kesiapan disaster recovery.',
        prj1_b1: 'Membangun password manager <strong>Zero-Knowledge E2EE</strong> (<strong>Go, React, PostgreSQL</strong>) dengan enkripsi Argon2id + AES-GCM, sesi HttpOnly cookie, dan profil berbasis DB (nol secret di localStorage).',
        prj1_b2: 'Merancang <strong>pipeline DevSecOps Jenkins 7-tahap</strong> dengan Go tests, <strong>Semgrep SAST</strong>, <strong>SonarCloud Quality Gate (A/A/A/A, 0 Security)</strong>, dan scan <strong>Trivy 0-CRITICAL</strong> + auto-rollback.',
        prj1_b3: 'Menghilangkan 100% file <code>.env</code> plaintext di disk memakai <strong>HashiCorp Vault (Raft)</strong> dengan AppRole least-privilege, injeksi secret RAM-only (<code>tmpfs</code>), dan build Android APK otomatis.',
        prj2_b1: 'Membangun asisten karier AI otomatis (<strong>Next.js 16, TypeScript, PostgreSQL</strong>) dengan multi-LLM failover (Groq → Gemini → OpenRouter), kolektor IMAP read-only, dan ekspor PDF ATS 1-klik.',
        prj2_b2: 'Mengintegrasikan <strong>Bot Telegram 2-Arah</strong> yang mengirim skor kecocokan AI + gap dengan tombol aksi cepat, serta <strong>Android APK</strong> auto-update via GitHub Actions.',
        prj2_b3: 'Deploy melalui <strong>Jenkins DevSecOps 7-tahap</strong> dengan runner Alpine ter-hardening, secret <strong>HashiCorp Vault</strong> AppRole, migrasi DB otomatis, dan rating <strong>SonarCloud A/A/A/A</strong>.',
        prj3_b1: 'Merilis pencatat keuangan pasangan real-time (<strong>Next.js 15, Supabase, Android WebView APK</strong>) di balik <strong>Caddy Auto-HTTPS</strong> dengan security header ketat dan limit RAM 512MB.',
        prj3_b2: 'Menutup 6 CVE CRITICAL dengan upgrade Next.js dan membersihkan package manager dari image production Alpine, lulus <strong>Trivy strict CRITICAL gate</strong> &amp; <strong>SonarCloud A/A/A/A</strong>.',
        prj3_b3: 'Mengotomasi build di <strong>Jenkins</strong> yang menarik kredensial Supabase dinamis dari <strong>HashiCorp Vault</strong> lengkap dengan auto-rollback health check &amp; notifikasi Telegram.',
        prj4_b1: 'Membangun aplikasi mobile lintas platform (<strong>React Native / Expo, Supabase</strong>) dengan alur build APK rilis &amp; update OTA otomatis di GitHub Actions.',
        prj4_b2: 'Menyajikan web showcase <strong>Vite</strong> langsung lewat <strong>Caddy</strong> read-only mount dengan <strong>0 MB overhead RAM container</strong>, Auto-TLS, dan live health check.',
        prj4_b3: 'Mencapai rating sempurna <strong>SonarCloud 0/0/0 (A/A/A/A)</strong> &amp; <strong>0.0% Duplications</strong> yang ditegakkan di setiap push lewat Jenkins + Semgrep SAST.'
    }
};

let currentLang = localStorage.getItem('portfolio-lang') === 'id' ? 'id' : 'en';

function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('portfolio-lang', lang);

    if (langLabel) {
        langLabel.textContent = lang.toUpperCase();
    }

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (lang === 'id' && i18nID.text[key]) {
            el.textContent = i18nID.text[key];
        } else if (enTextCache.has(el)) {
            el.textContent = enTextCache.get(el);
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach(el => {
        const key = el.getAttribute('data-i18n-html');
        if (lang === 'id' && i18nID.html[key]) {
            el.innerHTML = i18nID.html[key];
        } else if (enHtmlCache.has(el)) {
            el.innerHTML = enHtmlCache.get(el);
        }
    });

    if (typeof window.syncK8sLanguage === 'function') {
        window.syncK8sLanguage();
    }
}

function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'id' : 'en');
}

if (currentLang === 'id') {
    applyLanguage('id');
}
langToggle?.addEventListener('click', toggleLanguage);

// ==========================================================================
// 2. NAVBAR, SCROLL PROGRESS BAR, SECTION SPY & BACK TO TOP
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const sections = document.querySelectorAll('section[id]');
const spyLinks = document.querySelectorAll('.nav-menu a:not(.nav-connect-btn)');
const scrollProgress = document.getElementById('scrollProgress');
const backToTop = document.getElementById('backToTop');

navToggle?.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
});

document.addEventListener('click', (e) => {
    if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
    }
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle?.setAttribute('aria-expanded', 'false');
    });
});

function handleScroll() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    // 1. Top deployment progress bar
    if (scrollProgress) {
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        scrollProgress.style.width = `${pct}%`;
    }

    // 2. Floating Back-to-Top visibility
    if (backToTop) {
        backToTop.classList.toggle('visible', scrollTop > 420);
    }

    // 3. Active navbar link spy
    const scrollPos = scrollTop + 180;
    let currentId = '';

    sections.forEach(section => {
        if (scrollPos >= section.offsetTop) {
            currentId = section.getAttribute('id');
        }
    });

    spyLinks.forEach(link => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${currentId}`);
    });
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ==========================================================================
// 3. MAC TERMINAL LOG SIMULATION (jodyys.web.id STYLE)
// ==========================================================================
const terminalLogs = document.getElementById('terminalLogs');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const logs = [
    '<span class="mac-prompt">$</span><span class="mac-cmd">cat /etc/profile</span>',
    '<br>',
    '<span class="mac-key">name:</span><span class="mac-val">Devin Jodiyudanto</span>',
    '<br>',
    '<span class="mac-key">role:</span><span class="mac-val" id="role-text"></span><span id="role-cursor" style="color: #c9d1d9; opacity: 1;">|</span>',
    '<br>',
    '<span class="mac-key">location:</span><span class="mac-val">Bekasi, Indonesia</span>',
    '<br>',
    '<span class="mac-key">status:</span><span class="mac-status-pill">available</span>'
];

let logIndex = 0;

function renderStaticTerminal() {
    if (!terminalLogs) return;
    terminalLogs.innerHTML = '';
    logs.forEach(entry => {
        const logEl = document.createElement('div');
        if (entry === '<br>') {
            logEl.style.height = '10px';
        } else {
            logEl.innerHTML = entry;
        }
        terminalLogs.appendChild(logEl);
    });
    const roleEl = document.getElementById('role-text');
    const cursorEl = document.getElementById('role-cursor');
    if (roleEl) roleEl.textContent = 'DevOps Engineer';
    if (cursorEl) cursorEl.style.display = 'none';
}

function appendLog() {
    if (!terminalLogs) return;
    if (logIndex >= logs.length) {
        startRoleAnimation();
        return;
    }

    const logEl = document.createElement('div');
    if (logs[logIndex] === '<br>') {
        logEl.style.height = '10px';
    } else {
        logEl.innerHTML = logs[logIndex];
    }

    terminalLogs.appendChild(logEl);
    terminalLogs.scrollTop = terminalLogs.scrollHeight;

    logIndex++;

    const delay = Math.random() * 80 + 80;
    setTimeout(appendLog, delay);
}

const roles = ['DevOps Engineer', 'Cloud Engineer'];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function startRoleAnimation() {
    const roleEl = document.getElementById('role-text');
    const cursorEl = document.getElementById('role-cursor');
    if (!roleEl || !cursorEl) return;

    setInterval(() => {
        cursorEl.style.opacity = cursorEl.style.opacity === '0' ? '1' : '0';
    }, 520);

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            roleEl.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
        } else {
            roleEl.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 45 : 85;

        if (!isDeleting && charIndex === currentRole.length) {
            typeSpeed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typeSpeed = 420;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

if (terminalLogs) {
    if (prefersReducedMotion) {
        renderStaticTerminal();
    } else {
        terminalLogs.innerHTML = '';
        setTimeout(appendLog, 220);
    }
}

// ==========================================================================
// 4. INTERACTIVE TECH STACK FILTER
// ==========================================================================
const filterTabs = document.querySelectorAll('.filter-tab');
const stackModules = document.querySelectorAll('.stack-module');

filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach(t => t.classList.toggle('active', t === tab));

        stackModules.forEach(mod => {
            const show = filter === 'all' || mod.dataset.cat === filter;
            mod.classList.toggle('hidden', !show);
        });
    });
});

// ==========================================================================
// 5. ONE-CLICK COPY EMAIL HELPER & FOOTER BUTTON
// ==========================================================================
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyEmailText = document.getElementById('copyEmailText');

async function copyPortfolioEmail() {
    const email = 'devinjody@gmail.com';
    try {
        await navigator.clipboard.writeText(email);
        if (copyEmailBtn && copyEmailText) {
            const defaultLabel = 'devinjody@gmail.com';
            copyEmailText.textContent = 'COPIED!';
            copyEmailBtn.style.background = 'var(--accent-cyan)';
            copyEmailBtn.style.color = 'var(--ink-dark)';
            setTimeout(() => {
                copyEmailText.textContent = defaultLabel;
                copyEmailBtn.style.background = '';
                copyEmailBtn.style.color = '';
            }, 2000);
        }
        return true;
    } catch {
        window.location.href = `mailto:${email}`;
        return false;
    }
}

copyEmailBtn?.addEventListener('click', copyPortfolioEmail);

// ==========================================================================
// 6. PIPELINE & YAML SPEC MODAL VIEWER
// ==========================================================================
const specModal = document.getElementById('specModal');
const specModalTitle = document.getElementById('specModalTitle');
const specTabs = document.getElementById('specTabs');
const specCodeContent = document.getElementById('specCodeContent');
const specClose = document.getElementById('specClose');
const specCopyBtn = document.getElementById('specCopyBtn');
const specCopyLabel = document.getElementById('specCopyLabel');

const projectSpecs = {
    mypocket: {
        title: 'PRJ_01 // MYPOCKET — DEVSECOPS PIPELINE & VAULT SPEC',
        files: [
            {
                name: 'Jenkinsfile',
                code: `pipeline {
  agent any
  stages {
    stage('1-2. Checkout & Go Tests') {
      steps { sh 'docker run --rm -v /opt/apps/mypocket/apps/api:/src -w /src golang:alpine sh -c "go vet ./... && go test ./..."' }
    }
    stage('3. Semgrep SAST & SonarCloud Quality Gate (A/A/A/A)') {
      steps {
        sh '''
          docker run --rm -v /opt/apps/mypocket:/src -w /src semgrep/semgrep:latest \\
            semgrep scan --config p/owasp-top-ten --config p/secrets --severity ERROR --error --quiet
          SONAR_TOKEN="$(/opt/scripts/vault-get-sonar-token.sh)"
          docker run --rm -v /opt/apps/mypocket:/usr/src -e SONAR_TOKEN="$SONAR_TOKEN" \\
            sonarsource/sonar-scanner-cli:latest -Dsonar.host.url=https://sonarcloud.io -Dsonar.qualitygate.wait=true
        '''
      }
    }
    stage('4-5. Build BE/FE & Trivy Strict 0-CRITICAL Gate') {
      steps {
        sh '''
          docker build -f Dockerfile.be -t jodyys/mypocket-be:latest .
          docker build -f Dockerfile.fe -t jodyys/mypocket-fe:latest .
          trivy image --severity CRITICAL --ignore-unfixed --exit-code 1 jodyys/mypocket-be:latest
          trivy image --severity CRITICAL --ignore-unfixed --exit-code 1 jodyys/mypocket-fe:latest
        '''
      }
    }
    stage('6-7. Push Docker Hub, Pull Vault AppRole & Deploy') {
      steps {
        sh '''
          /opt/scripts/vault-pull-env.sh mypocket
          cd /opt/apps && docker compose up -d --no-deps mypocket-be mypocket-fe
          curl -fsSI https://mypocket.jodyys.web.id
        '''
      }
    }
  }
}`
            },
            {
                name: 'vault-pull-env.sh',
                code: `# Least-privilege HashiCorp Vault AppRole -> RAM-only tmpfs (/dev/shm/vault-env)
VTOKEN="$(curl -fsS -X POST http://127.0.0.1:8200/v1/auth/approle/login \\
  -d "{\\"role_id\\":\\"$VAULT_ROLE_ID\\",\\"secret_id\\":\\"$VAULT_SECRET_ID\\"}" | jq -r .auth.client_token)"

# Revoke short-lived token automatically on exit
trap 'curl -fsS -X POST -H "X-Vault-Token: $VTOKEN" http://127.0.0.1:8200/v1/auth/token/revoke-self' EXIT

# Write secrets strictly into RAM tmpfs (chmod 600, never written to SSD)
curl -fsS -H "X-Vault-Token: $VTOKEN" http://127.0.0.1:8200/v1/secret/data/mypocket \\
  | jq -r '.data.data | to_entries[] | "\\(.key)=\\(.value)"' > /dev/shm/vault-env/mypocket.env`
            }
        ]
    },
    scoutly: {
        title: 'PRJ_02 // SCOUTLY — AI AUTOPILOT & VAULT SPEC',
        files: [
            {
                name: 'Jenkinsfile',
                code: `pipeline {
  agent any
  stages {
    stage('1-2. Sync & Vitest (55 Unit Tests + Typecheck)') {
      steps { sh 'docker run --rm -v /opt/apps/scoutly:/app -w /app/apps/web node:22-alpine sh -c "npm run typecheck && npm test"' }
    }
    stage('3. Semgrep SAST & SonarCloud (A/A/A/A)') {
      steps {
        sh '''
          docker run --rm -v /opt/apps/scoutly:/src -w /src semgrep/semgrep:latest \\
            semgrep scan --config p/owasp-top-ten --config p/secrets --severity ERROR --error --quiet
          SONAR_TOKEN="$(/opt/scripts/vault-get-sonar-token.sh)"
          docker run --rm -v /opt/apps/scoutly:/usr/src -e SONAR_TOKEN="$SONAR_TOKEN" \\
            sonarsource/sonar-scanner-cli:latest -Dsonar.host.url=https://sonarcloud.io -Dsonar.qualitygate.wait=true
        '''
      }
    }
    stage('4-5. Hardened Docker Build & Trivy 0-CRITICAL Gate') {
      steps {
        sh '''
          docker build -f apps/web/Dockerfile -t jodyys/scoutly-web:latest .
          trivy image --severity CRITICAL --ignore-unfixed --exit-code 1 jodyys/scoutly-web:latest
        '''
      }
    }
    stage('6-7. Vault AppRole, DB Migrate & Auto-Rollback') {
      steps {
        sh '''
          /opt/scripts/vault-pull-env.sh scoutly
          cd /opt/apps && docker compose up -d --no-deps scoutly-web
          docker compose exec -T scoutly-web node db/migrate.mjs
          curl -fsS https://scoutly.jodyys.web.id/api/health
        '''
      }
    }
  }
}`
            },
            {
                name: 'vault.hcl',
                code: `ui            = true
disable_mlock = true

storage "raft" {
  path    = "/vault/file"
  node_id = "vps-node-1"
}

listener "tcp" {
  address     = "0.0.0.0:8200" # Host-bound strictly to 127.0.0.1:8200
  tls_disable = 1
}`
            }
        ]
    },
    melodi: {
        title: 'PRJ_03 // MELODI — HARDENED CONTAINER & CI/CD SPEC',
        files: [
            {
                name: 'Dockerfile',
                code: `FROM node:22-alpine AS runner
ENV NODE_ENV=production PORT=3000 HOSTNAME=0.0.0.0
# Strip npm/npx/yarn/corepack from runtime image -> 0 CRITICAL CVEs on Trivy
RUN apk upgrade --no-cache \\
 && rm -rf /usr/local/lib/node_modules/npm /usr/local/bin/npm /usr/local/bin/npx /usr/local/bin/corepack /opt/yarn* \\
 && addgroup -S nextjs && adduser -S nextjs -G nextjs
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
COPY --from=builder /app/public ./public
USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]`
            },
            {
                name: 'Jenkinsfile',
                code: `stage('4. Build with Vault AppRole Secrets') {
  steps {
    sh '''
      /opt/scripts/vault-pull-env.sh melodi
      set -a && . /dev/shm/vault-env/melodi.env && set +a
      docker build \\
        --build-arg NEXT_PUBLIC_SUPABASE_URL="$NEXT_PUBLIC_SUPABASE_URL" \\
        --build-arg NEXT_PUBLIC_SUPABASE_ANON_KEY="$NEXT_PUBLIC_SUPABASE_ANON_KEY" \\
        -t jodyys/melodi-web:latest /opt/apps/melodi
    '''
  }
}`
            }
        ]
    },
    soulmaps: {
        title: 'PRJ_04 // SOULMAPS — ZERO-RAM CADDY EDGE SPEC',
        files: [
            {
                name: 'Jenkinsfile',
                code: `pipeline {
  agent any
  stages {
    stage('1-2. Semgrep SAST & SonarCloud (0/0/0 A/A/A/A)') {
      steps {
        sh '''
          docker run --rm -v /opt/apps/soulmaps:/src -w /src semgrep/semgrep:latest \\
            semgrep scan --config p/owasp-top-ten --config p/secrets --severity ERROR --error --quiet
          SONAR_TOKEN="$(/opt/scripts/vault-get-sonar-token.sh)"
          docker run --rm -v /opt/apps/soulmaps:/usr/src -e SONAR_TOKEN="$SONAR_TOKEN" \\
            sonarsource/sonar-scanner-cli:latest -Dsonar.host.url=https://sonarcloud.io -Dsonar.qualitygate.wait=true
        '''
      }
    }
    stage('3-4. Build Static Dist & Health Check') {
      steps {
        sh '''
          docker run --rm -v /opt/apps/soulmaps:/app -w /app/web node:22-alpine sh -c "npm ci && npm run build && rm -rf node_modules"
          curl -fsSI https://soulmaps.jodyys.web.id
        '''
      }
    }
  }
}`
            },
            {
                name: 'Caddyfile',
                code: `soulmaps.jodyys.web.id {
    root * /srv/soulmaps
    encode zstd gzip
    file_server
    header {
        Strict-Transport-Security "max-age=31536000; includeSubDomains"
        X-Content-Type-Options "nosniff"
        X-Frame-Options "SAMEORIGIN"
    }
}`
            }
        ]
    },
    k8s_prod: {
        title: 'K8S_03 // MULTI-CLOUD PRODUCTION MANIFESTS (GKE • EKS • TKE)',
        files: [
            {
                name: 'deployment.yaml',
                code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: core-api
  namespace: production
  labels:
    app: core-api
    tier: backend
spec:
  replicas: 3
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: core-api
  template:
    metadata:
      labels:
        app: core-api
    spec:
      containers:
        - name: core-api
          image: registry.internal/core-api:v2.4.1
          ports:
            - containerPort: 8080
          envFrom:
            - configMapRef:
                name: core-api-config
            - secretRef:
                name: core-api-kv-secret
          readinessProbe:
            httpGet:
              path: /healthz
              port: 8080
            initialDelaySeconds: 5
            periodSeconds: 10
          livenessProbe:
            httpGet:
              path: /livez
              port: 8080
            initialDelaySeconds: 15
            periodSeconds: 20
          resources:
            requests:
              cpu: "200m"
              memory: "256Mi"
            limits:
              cpu: "500m"
              memory: "512Mi"`
            },
            {
                name: 'ingress-service.yaml',
                code: `apiVersion: v1
kind: Service
metadata:
  name: core-api-svc
  namespace: production
spec:
  type: ClusterIP
  selector:
    app: core-api
  ports:
    - port: 80
      targetPort: 8080
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: core-api-ingress
  namespace: production
  annotations:
    kubernetes.io/ingress.class: "nginx"
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  tls:
    - hosts:
        - api.enterprise.internal
      secretName: enterprise-tls-cert
  rules:
    - host: api.enterprise.internal
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: core-api-svc
                port:
                  number: 80`
            },
            {
                name: 'external-secret.yaml',
                code: `apiVersion: v1
kind: ConfigMap
metadata:
  name: core-api-config
  namespace: production
data:
  APP_ENV: "production"
  LOG_LEVEL: "info"
  METRICS_PORT: "9090"
---
# Synced securely from Azure Key Vault via External Secrets Operator
apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: core-api-kv-secret
  namespace: production
spec:
  refreshInterval: 1h
  secretStoreRef:
    name: azure-keyvault-store
    kind: ClusterSecretStore
  target:
    name: core-api-kv-secret
    creationPolicy: Owner
  data:
    - secretKey: DB_URI
      remoteRef:
        key: db-connection-string
    - secretKey: JWT_SECRET
      remoteRef:
        key: jwt-signing-key`
            }
        ]
    }
};

let activeSpecCode = '';

function openSpecModal(specKey) {
    const spec = projectSpecs[specKey];
    if (!spec || !specModal || !specTabs || !specCodeContent) return;

    if (specModalTitle) specModalTitle.textContent = spec.title;
    specTabs.innerHTML = '';

    spec.files.forEach((file, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `spec-tab-btn${idx === 0 ? ' active' : ''}`;
        btn.textContent = file.name;
        btn.addEventListener('click', () => {
            specTabs.querySelectorAll('.spec-tab-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeSpecCode = file.code;
            specCodeContent.textContent = file.code;
        });
        specTabs.appendChild(btn);
    });

    activeSpecCode = spec.files[0].code;
    specCodeContent.textContent = activeSpecCode;

    specModal.classList.add('open');
    specModal.setAttribute('aria-hidden', 'false');
}

function closeSpecModal() {
    if (!specModal) return;
    specModal.classList.remove('open');
    specModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.spec-btn').forEach(btn => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.spec));
});

specClose?.addEventListener('click', closeSpecModal);
specModal?.addEventListener('click', (e) => {
    if (e.target === specModal) closeSpecModal();
});

specCopyBtn?.addEventListener('click', async () => {
    if (!activeSpecCode) return;
    try {
        await navigator.clipboard.writeText(activeSpecCode);
        if (specCopyLabel) specCopyLabel.textContent = 'COPIED!';
        setTimeout(() => {
            if (specCopyLabel) specCopyLabel.textContent = 'COPY';
        }, 1800);
    } catch {
        // Ignore clipboard errors in restricted contexts
    }
});

// ==========================================================================
// 6B. INTERACTIVE KUBERNETES ARCHITECTURE & LIVE POD TOPOLOGY
// ==========================================================================
const k8sArchLayers = {
    cicd: {
        kind: 'STAGE_01 // Azure DevOps & Jenkins CI/CD',
        cmd: '$ trivy image --exit-code 1 --severity HIGH,CRITICAL core-api:sha',
        en: 'Automating build-to-release pipelines in Azure DevOps and Jenkins enforced with Gitleaks secret checks, SonarQube SAST quality gates, and Trivy container image scanning before cluster rollout.',
        id: 'Mengotomasi pipeline build-hingga-rilis di Azure DevOps dan Jenkins dengan pemeriksaan secret Gitleaks, quality gate SAST SonarQube, serta pemindaian image Trivy sebelum rollout ke cluster.'
    },
    ingress: {
        kind: 'KIND: networking.k8s.io/v1 Ingress + FortiWeb WAF',
        cmd: '$ kubectl get ingress -n production -o wide',
        en: 'Protecting inbound traffic at the perimeter with FortiGate / FortiWeb WAF & DLP policies, then routing TLS host/path rules through Kubernetes Ingress Controllers into internal Services.',
        id: 'Melindungi trafik masuk di perimeter dengan kebijakan WAF & DLP FortiGate / FortiWeb, lalu meneruskan routing host/path TLS melalui Kubernetes Ingress Controller ke Service internal.'
    },
    workloads: {
        kind: 'KIND: Deployment & ClusterIP Service',
        cmd: '$ kubectl rollout status deployment/core-api -n production',
        en: 'Maintaining high-availability Pod replicas across GKE, EKS, and TKE—executing zero-downtime rolling updates and resolving CrashLoopBackOff, ImagePullBackOff, and OOMKilled incidents using kubectl debug and ExternalSecret syncs.',
        id: 'Menjaga ketersediaan tinggi replika Pod di GKE, EKS, dan TKE—mengeksekusi rolling update zero-downtime serta menangani insiden CrashLoopBackOff, ImagePullBackOff, dan OOMKilled menggunakan kubectl debug dan sinkronisasi ExternalSecret.'
    },
    secrets: {
        kind: 'KIND: ConfigMap & ExternalSecret (Azure Key Vault)',
        cmd: '$ kubectl get externalsecret core-api-kv-secret -n production',
        en: 'Decoupling runtime environment configurations via ConfigMaps while syncing sensitive credentials securely from Azure Key Vault into Kubernetes via External Secrets Operator (ExternalSecret).',
        id: 'Memisahkan konfigurasi environment aplikasi melalui ConfigMaps sekaligus menyinkronkan kredensial sensitif secara aman dari Azure Key Vault ke Kubernetes melalui External Secrets Operator (ExternalSecret).'
    },
    telemetry: {
        kind: 'STACK: Prometheus, Node Exporter, cAdvisor & Grafana',
        cmd: '$ kubectl top nodes && kubectl top pods -n production',
        en: 'Scraping node and container telemetry using Prometheus, Node Exporter, and cAdvisor—paired with custom Grafana threshold alerts and Kibana centralized log analytics.',
        id: 'Mengumpulkan metrik node dan kontainer menggunakan Prometheus, Node Exporter, dan cAdvisor—dipadukan dengan alerting ambang batas kustom di Grafana serta analitik log Kibana.'
    }
};

let activeArchKey = 'workloads';

const k8sInspKind = document.getElementById('k8sInspKind');
const k8sInspCmd = document.getElementById('k8sInspCmd');
const k8sInspDesc = document.getElementById('k8sInspDesc');
const k8sYamlBtn = document.getElementById('k8sYamlBtn');

function renderArchInspector(archKey) {
    const layer = k8sArchLayers[archKey];
    if (!layer) return;
    activeArchKey = archKey;

    document.querySelectorAll('.k8s-arch-node').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.arch === archKey);
    });

    if (k8sInspKind) k8sInspKind.textContent = layer.kind;
    if (k8sInspCmd) k8sInspCmd.textContent = layer.cmd;
    if (k8sInspDesc) {
        k8sInspDesc.textContent = currentLang === 'id' ? layer.id : layer.en;
    }
}

document.querySelectorAll('.k8s-arch-node').forEach(btn => {
    btn.addEventListener('click', () => renderArchInspector(btn.dataset.arch));
});

k8sYamlBtn?.addEventListener('click', () => openSpecModal('k8s_prod'));

window.syncK8sLanguage = function () {
    renderArchInspector(activeArchKey);
};

renderArchInspector('workloads');

// ==========================================================================
// 7. KEYBOARD SHORTCUTS (ESC FOR SPEC MODAL)
// ==========================================================================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && specModal?.classList.contains('open')) {
        closeSpecModal();
    }
});

// ==========================================================================
// 8. SCROLL REVEAL OBSERVER
// ==========================================================================
const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.02,
    rootMargin: '0px 0px 100px 0px'
});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
