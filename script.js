// ==========================================================================
// 1. THEME SWITCHER (LIGHT DEFAULT, PERSISTENT)
// ==========================================================================
const themeToggle = document.getElementById('themeToggle');
const themeIconMoon = document.getElementById('themeIconMoon');
const themeIconSun = document.getElementById('themeIconSun');

function syncThemeUI() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    if (themeIconMoon) themeIconMoon.style.display = isLight ? 'block' : 'none';
    if (themeIconSun) themeIconSun.style.display = isLight ? 'none' : 'block';
    if (themeToggle) {
        themeToggle.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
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
// 2. BILINGUAL TOGGLE (EN / ID, PERSISTENT)
// ==========================================================================
const langToggle = document.getElementById('langToggle');
const langLabel = document.getElementById('langLabel');

const enTextCache = new Map();
const enHtmlCache = new Map();

document.querySelectorAll('[data-i18n]').forEach((el) => {
    enTextCache.set(el, el.textContent);
});
document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    enHtmlCache.set(el, el.innerHTML);
});

const i18nID = {
    text: {
        nav_exp: 'Pengalaman',
        nav_arch: 'Arsitektur',
        nav_projects: 'Proyek',
        nav_stack: 'Stack',
        nav_edu: 'Edukasi',
        nav_contact: 'Kontak',
        hero_role: 'DevOps & Cloud Engineer',
        btn_cv: 'Unduh CV',
        btn_cv_short: 'CV (PDF)',
        meta_current_label: 'Posisi Saat Ini',
        meta_clusters_label: 'Cluster Production',
        meta_clusters_sub: 'Kubernetes multi-cloud & Amazon ECR',
        meta_focus_label: 'Fokus Utama',
        sec_exp_title: 'Pengalaman Kerja',
        sec_exp_sub: 'Infrastruktur production, CI/CD, dan operasional keamanan',
        exp1_date: 'Jul 2026 – Sekarang',
        exp2_date: 'Agu 2025 – Jul 2026',
        sec_arch_title: 'Alur Kubernetes Production',
        sec_arch_sub: 'Pilih tahapan untuk melihat detail operasional lintas GKE, EKS, dan TKE',
        arch_card_title: 'Pipeline Delivery & Runtime Multi-Cloud',
        k8s_btn_yaml: 'Lihat Manifest',
        sec_prj_title: 'Proyek Pilihan',
        sec_prj_sub: 'Implementasi lab CI/CD, DevSecOps, dan Kubernetes',
        prj1_sub: 'Pipeline CI DevSecOps otomatis berbasis Jenkins dengan security gates',
        prj2_sub: 'Continuous delivery K3s end-to-end dan stack observability host',
        btn_spec: 'Spec',
        sec_stack_title: 'Stack Teknis',
        sec_stack_sub: 'Tools dan platform yang digunakan di environment production maupun lab',
        tab_all: 'Semua',
        sec_edu_title: 'Pendidikan & Sertifikasi',
        sec_edu_sub: 'Latar belakang akademik, bootcamp cloud, dan sertifikasi',
        edu_tag_deg: 'Pendidikan',
        edu_deg1: 'Sarjana (S1), Sistem Informasi',
        edu_date1: 'Jakarta · Agu 2026 – Sekarang',
        edu_deg2: 'Diploma (D3), Sistem Informasi',
        edu_date2: 'Bekasi · Agu 2018 – Nov 2021',
        edu_boot_title: 'Pelatihan Intensif',
        edu_cert_title: 'Sertifikasi',
        footer_title: 'Hubungi Saya',
        footer_status: 'Terbuka untuk posisi DevOps & Cloud Engineer, diskusi infrastruktur, dan kolaborasi.',
        footer_top: 'Atas ↑'
    },
    html: {
        hero_lead:
            'DevOps Engineer dengan <strong>pengalaman hands-on 1+ tahun</strong> mengelola cluster <strong>Kubernetes</strong> production di GKE, AWS EKS, dan Tencent TKE. Berfokus pada otomasi CI/CD yang andal, pipeline DevSecOps, manajemen secret, dan observability infrastruktur secara menyeluruh.',
        exp1_b1:
            'Memelihara cluster Kubernetes production lintas environment <strong>GKE, TKE, dan multi-account AWS EKS</strong>, serta mengelola lifecycle container image di <strong>Amazon ECR</strong>.',
        exp1_b2:
            'Merancang dan memelihara <strong>pipeline CI/CD dan IaC Azure DevOps</strong>, mencakup Service Connections, promosi rilis multi-environment (Dev &rarr; Staging &rarr; Prod), dan PR approval gates.',
        exp1_b3:
            'Mengadministrasi resource Kubernetes (Deployments, Services, Ingress, TLS, ConfigMaps) serta menyinkronkan secret secara aman melalui <strong>External Secrets Operator (ExternalSecret)</strong> dengan <strong>Azure Key Vault</strong>.',
        exp1_b4:
            'Mendiagnosis insiden production (<span class="code-chip">CrashLoopBackOff</span>, <span class="code-chip">ImagePullBackOff</span>, <span class="code-chip">CreateContainerConfigError</span>, <span class="code-chip">OOMKilled</span>) dan kendala konektivitas lintas VPC menggunakan <span class="code-chip">kubectl debug</span> (netshoot, curl).',
        exp1_b5:
            'Berkolaborasi dengan tim Developer, QA, DBA, dan Infrastruktur dalam rolling update dan validasi rilis, sekaligus menyusun SOP internal DevOps untuk pipeline, AKV, dan operasional K8s.',
        exp2_b1:
            'Membangun dan mengonfigurasi monitoring sistem serta analitik log menggunakan <strong>Prometheus, Grafana, Kibana, FortiWeb, dan FortiGate</strong> untuk visibilitas infrastruktur menyeluruh.',
        exp2_b2:
            'Mengotomasi instalasi agen monitoring (<strong>Node Exporter, cAdvisor</strong>) di <strong>7 server Linux</strong> menggunakan playbook <strong>Ansible</strong>.',
        exp2_b3:
            'Mengonfigurasi dan mengelola keamanan firewall <strong>FortiGate</strong>, aturan web filtering, security profile, pembaruan firmware, serta kebijakan Data Loss Prevention (DLP).',
        exp2_b4:
            'Menyusun aturan alerting <strong>Prometheus</strong> serta kustomisasi dashboard <strong>Grafana</strong> untuk pemantauan ambang batas infrastruktur secara real-time.',
        exp2_b5:
            'Membuat script <strong>Bash</strong> otomatis dan jadwal cron job untuk backup berkala ke NAS demi menjaga integritas data dan kesiapan disaster recovery.',
        prj1_b1:
            'Membangun dan melakukan kontainerisasi aplikasi full-stack multi-tier (React, Node.js, PostgreSQL) menggunakan <strong>Docker &amp; Docker Compose</strong>.',
        prj1_b2:
            'Merancang pipeline <strong>Jenkins CI</strong> otomatis dengan tahapan keamanan ketat: analisis SAST <strong>SonarQube</strong>, deteksi secret <strong>Gitleaks</strong>, dan pemindaian celah kontainer <strong>Trivy</strong>.',
        prj1_b3:
            'Mengonfigurasi proses build dan push image otomatis ke <strong>Docker Hub</strong> hanya apabila seluruh pemeriksaan keamanan dinyatakan lolos.',
        prj2_b1:
            'Membangun pipeline <strong>Jenkins CI/CD</strong> end-to-end yang mengotomasi pemaketan kontainer dan deployment ke cluster <strong>Kubernetes (K3s)</strong>.',
        prj2_b2:
            'Mengelola workload aplikasi di K3s lengkap dengan aturan routing Ingress dan isolasi resource berbasis namespace.',
        prj2_b3:
            'Menyiapkan pemantauan cluster menggunakan <strong>Prometheus, Node Exporter, dan dashboard kustom Grafana</strong> untuk telemetri host secara real-time.'
    }
};

let currentLang = localStorage.getItem('portfolio-lang') === 'id' ? 'id' : 'en';

function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('portfolio-lang', lang);

    if (langLabel) langLabel.textContent = lang.toUpperCase();

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (lang === 'id' && i18nID.text[key]) {
            el.textContent = i18nID.text[key];
        } else if (enTextCache.has(el)) {
            el.textContent = enTextCache.get(el);
        }
    });

    document.querySelectorAll('[data-i18n-html]').forEach((el) => {
        const key = el.getAttribute('data-i18n-html');
        if (lang === 'id' && i18nID.html[key]) {
            el.innerHTML = i18nID.html[key];
        } else if (enHtmlCache.has(el)) {
            el.innerHTML = enHtmlCache.get(el);
        }
    });

    renderArchInspector(activeArchKey);
}

function toggleLanguage() {
    applyLanguage(currentLang === 'en' ? 'id' : 'en');
}

langToggle?.addEventListener('click', toggleLanguage);

// ==========================================================================
// 3. MOBILE NAVIGATION & SCROLL SPY
// ==========================================================================
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
const trackedSections = document.querySelectorAll('section[id], footer[id]');

function setMenuOpen(open) {
    if (!navMenu || !navToggle) return;
    navMenu.classList.toggle('open', open);
    navToggle.setAttribute('aria-expanded', String(open));
}

navToggle?.addEventListener('click', () => {
    setMenuOpen(!navMenu.classList.contains('open'));
});

document.addEventListener('click', (e) => {
    if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
        setMenuOpen(false);
    }
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

function updateActiveNav() {
    const scrollPos = window.scrollY + 140;
    let activeId = '';

    trackedSections.forEach((section) => {
        if (scrollPos >= section.offsetTop) {
            activeId = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.toggle('active-link', link.getAttribute('href') === `#${activeId}`);
    });
}

window.addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

// ==========================================================================
// 4. COPY EMAIL TO CLIPBOARD
// ==========================================================================
const PORTFOLIO_EMAIL = 'devinjody@gmail.com';

async function copyPortfolioEmail(triggerBtn) {
    try {
        await navigator.clipboard.writeText(PORTFOLIO_EMAIL);
        const targets = triggerBtn ? [triggerBtn] : Array.from(document.querySelectorAll('[data-copy-email]'));
        targets.forEach((btn) => {
            const label = btn.querySelector('.copy-email-label');
            btn.classList.add('btn-copied');
            if (label) label.textContent = currentLang === 'id' ? 'Email disalin' : 'Copied!';
            setTimeout(() => {
                btn.classList.remove('btn-copied');
                if (label) label.textContent = PORTFOLIO_EMAIL;
            }, 1800);
        });
        return true;
    } catch {
        window.location.href = `mailto:${PORTFOLIO_EMAIL}`;
        return false;
    }
}

document.querySelectorAll('[data-copy-email]').forEach((btn) => {
    btn.addEventListener('click', () => copyPortfolioEmail(btn));
});

// ==========================================================================
// 5. TECHNICAL STACK FILTER
// ==========================================================================
const filterTabs = document.querySelectorAll('.filter-tab');
const stackItems = document.querySelectorAll('.stack-item');

filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        const filter = tab.dataset.filter;
        filterTabs.forEach((t) => t.classList.toggle('active', t === tab));

        stackItems.forEach((item) => {
            const visible = filter === 'all' || item.dataset.cat === filter;
            item.classList.toggle('hidden', !visible);
        });
    });
});

// ==========================================================================
// 6. KUBERNETES ARCHITECTURE LAYER INSPECTOR
// ==========================================================================
const k8sArchLayers = {
    cicd: {
        kind: 'Stage 01 · Azure DevOps & Jenkins CI/CD',
        cmd: '$ trivy image --exit-code 1 --severity HIGH,CRITICAL core-api:sha',
        en: 'Automating build-to-release pipelines in Azure DevOps and Jenkins enforced with Gitleaks secret checks, SonarQube SAST quality gates, and Trivy container image scanning before cluster rollout.',
        id: 'Mengotomasi pipeline build-hingga-rilis di Azure DevOps dan Jenkins dengan pemeriksaan secret Gitleaks, quality gate SAST SonarQube, serta pemindaian image Trivy sebelum rollout ke cluster.'
    },
    ingress: {
        kind: 'Stage 02 · Ingress + FortiWeb WAF',
        cmd: '$ kubectl get ingress -n production -o wide',
        en: 'Protecting inbound traffic at the perimeter with FortiGate and FortiWeb WAF & DLP policies, then routing TLS host and path rules through Kubernetes Ingress Controllers into internal Services.',
        id: 'Melindungi trafik masuk di perimeter dengan kebijakan WAF & DLP FortiGate dan FortiWeb, lalu meneruskan routing host serta path TLS melalui Kubernetes Ingress Controller ke Service internal.'
    },
    workloads: {
        kind: 'Stage 03 · Deployment & ClusterIP Service',
        cmd: '$ kubectl rollout status deployment/core-api -n production',
        en: 'Maintaining high-availability Pod replicas across GKE, EKS, and TKE—executing zero-downtime rolling updates and resolving CrashLoopBackOff, ImagePullBackOff, and OOMKilled incidents using kubectl debug and ExternalSecret syncs.',
        id: 'Menjaga ketersediaan tinggi replika Pod di GKE, EKS, dan TKE—mengeksekusi rolling update zero-downtime serta menangani insiden CrashLoopBackOff, ImagePullBackOff, dan OOMKilled menggunakan kubectl debug dan sinkronisasi ExternalSecret.'
    },
    secrets: {
        kind: 'Stage 04 · ConfigMap & ExternalSecret (Azure Key Vault)',
        cmd: '$ kubectl get externalsecret core-api-kv-secret -n production',
        en: 'Decoupling runtime environment configurations via ConfigMaps while syncing sensitive credentials securely from Azure Key Vault into Kubernetes via External Secrets Operator (ExternalSecret).',
        id: 'Memisahkan konfigurasi environment aplikasi melalui ConfigMaps sekaligus menyinkronkan kredensial sensitif secara aman dari Azure Key Vault ke Kubernetes melalui External Secrets Operator (ExternalSecret).'
    },
    telemetry: {
        kind: 'Stage 05 · Prometheus, Node Exporter, cAdvisor & Grafana',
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

    document.querySelectorAll('.arch-node').forEach((btn) => {
        const isActive = btn.dataset.arch === archKey;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
    });

    if (k8sInspKind) k8sInspKind.textContent = layer.kind;
    if (k8sInspCmd) k8sInspCmd.textContent = layer.cmd;
    if (k8sInspDesc) {
        k8sInspDesc.textContent = currentLang === 'id' ? layer.id : layer.en;
    }
}

document.querySelectorAll('.arch-node').forEach((btn) => {
    btn.addEventListener('click', () => renderArchInspector(btn.dataset.arch));
});

// ==========================================================================
// 7. PIPELINE & YAML SPEC MODAL VIEWER
// ==========================================================================
const specModal = document.getElementById('specModal');
const specModalTitle = document.getElementById('specModalTitle');
const specTabs = document.getElementById('specTabs');
const specCodeContent = document.getElementById('specCodeContent');
const specClose = document.getElementById('specClose');
const specCopyBtn = document.getElementById('specCopyBtn');
const specCopyLabel = document.getElementById('specCopyLabel');

const projectSpecs = {
    travel: {
        title: 'Travel Destination Hub — Pipeline & Compose Spec',
        files: [
            {
                name: 'Jenkinsfile',
                code: `pipeline {
    agent any
    environment {
        IMAGE_REPO = "jodyys/travel-destination-hub"
        IMAGE_TAG  = "\${env.BUILD_NUMBER}"
    }
    stages {
        stage('Secret Scan (Gitleaks)') {
            steps {
                sh 'gitleaks detect --source . --no-git --exit-code 1'
            }
        }
        stage('SAST & Quality Gate (SonarQube)') {
            steps {
                withSonarQubeEnv('SonarQube-Server') {
                    sh 'sonar-scanner -Dsonar.projectKey=travel-hub'
                }
                timeout(time: 5, unit: 'MINUTES') {
                    waitForQualityGate abortPipeline: true
                }
            }
        }
        stage('Build Container Image') {
            steps {
                sh "docker build -t \${IMAGE_REPO}:\${IMAGE_TAG} ."
            }
        }
        stage('Vulnerability Scan (Trivy)') {
            steps {
                sh "trivy image --exit-code 1 --severity HIGH,CRITICAL \${IMAGE_REPO}:\${IMAGE_TAG}"
            }
        }
        stage('Push Verified Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'USER', passwordVariable: 'PASS')]) {
                    sh 'echo "$PASS" | docker login -u "$USER" --password-stdin'
                    sh "docker push \${IMAGE_REPO}:\${IMAGE_TAG}"
                }
            }
        }
    }
}`
            },
            {
                name: 'docker-compose.yml',
                code: `services:
  frontend:
    build: ./client
    ports:
      - "3000:80"
    depends_on:
      - backend
    restart: unless-stopped

  backend:
    image: jodyys/travel-destination-hub:latest
    environment:
      NODE_ENV: production
      DB_HOST: postgres
      DB_NAME: travel_db
    depends_on:
      postgres:
        condition: service_healthy
    restart: unless-stopped

  postgres:
    image: postgres:15-alpine
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 10s
      retries: 5

volumes:
  pgdata:`
            }
        ]
    },
    track: {
        title: 'Track App — K3s & Prometheus Spec',
        files: [
            {
                name: 'k8s-deployment.yaml',
                code: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: track-app
  namespace: track-prod
spec:
  replicas: 2
  strategy:
    type: RollingUpdate
    rollingUpdate:
      maxSurge: 1
      maxUnavailable: 0
  selector:
    matchLabels:
      app: track-app
  template:
    metadata:
      labels:
        app: track-app
    spec:
      containers:
        - name: track-app
          image: jodyys/track-app:latest
          ports:
            - containerPort: 8080
          resources:
            requests:
              cpu: "100m"
              memory: "128Mi"
            limits:
              cpu: "300m"
              memory: "256Mi"
---
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: track-app-ingress
  namespace: track-prod
spec:
  rules:
    - host: track.jodyys.local
      http:
        paths:
          - path: /
            pathType: Prefix
            backend:
              service:
                name: track-app-svc
                port:
                  number: 80`
            },
            {
                name: 'prometheus.yml',
                code: `global:
  scrape_interval: 15s
  evaluation_interval: 15s

scrape_configs:
  - job_name: 'prometheus-core'
    static_configs:
      - targets: ['localhost:9090']

  - job_name: 'k3s-node-exporter'
    static_configs:
      - targets: ['node-exporter.monitoring.svc:9100']
        labels:
          cluster: 'k3s-lab'
          env: 'production'`
            }
        ]
    },
    k8s_prod: {
        title: 'Multi-Cloud Kubernetes Production Manifests (GKE / EKS / TKE)',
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
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
spec:
  ingressClassName: nginx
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

    closeCmdModal();
    if (specModalTitle) specModalTitle.textContent = spec.title;
    specTabs.innerHTML = '';

    spec.files.forEach((file, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `spec-tab-btn${idx === 0 ? ' active' : ''}`;
        btn.textContent = file.name;
        btn.addEventListener('click', () => {
            specTabs.querySelectorAll('.spec-tab-btn').forEach((b) => b.classList.remove('active'));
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

document.querySelectorAll('.spec-btn').forEach((btn) => {
    btn.addEventListener('click', () => openSpecModal(btn.dataset.spec));
});
k8sYamlBtn?.addEventListener('click', () => openSpecModal('k8s_prod'));

specClose?.addEventListener('click', closeSpecModal);
specModal?.addEventListener('click', (e) => {
    if (e.target === specModal) closeSpecModal();
});

specCopyBtn?.addEventListener('click', async () => {
    if (!activeSpecCode) return;
    try {
        await navigator.clipboard.writeText(activeSpecCode);
        if (specCopyLabel) specCopyLabel.textContent = 'Copied';
        setTimeout(() => {
            if (specCopyLabel) specCopyLabel.textContent = 'Copy';
        }, 1600);
    } catch {
        // Ignore clipboard errors in restricted contexts
    }
});

// ==========================================================================
// 8. QUICK COMMAND PALETTE (CTRL + K / CMD + K)
// ==========================================================================
const cmdTrigger = document.getElementById('cmdTrigger');
const cmdModal = document.getElementById('cmdModal');
const cmdInput = document.getElementById('cmdInput');
const cmdList = document.getElementById('cmdList');
const cmdClose = document.getElementById('cmdClose');

const paletteCommands = [
    {
        label: 'Download CV (PDF)',
        hint: 'PDF',
        keywords: 'cv resume pdf download unduh',
        action: () => window.open('CV_Devin_Jodiyudanto.pdf', '_blank', 'noopener')
    },
    {
        label: 'Copy Email (devinjody@gmail.com)',
        hint: 'Clipboard',
        keywords: 'email mail copy salin kontak',
        action: () => copyPortfolioEmail()
    },
    {
        label: 'Chat on WhatsApp',
        hint: '+62 838-7250-2379',
        keywords: 'whatsapp wa chat contact kontak',
        action: () => window.open('https://wa.me/6283872502379', '_blank', 'noopener')
    },
    {
        label: 'Toggle Light / Dark Theme',
        hint: 'Theme',
        keywords: 'theme dark light mode tema terang gelap',
        action: () => toggleTheme()
    },
    {
        label: 'Switch Language (EN / ID)',
        hint: 'Language',
        keywords: 'language bahasa indonesia english id en',
        action: () => toggleLanguage()
    },
    {
        label: 'View Production K8s Manifests (GKE / EKS / TKE)',
        hint: 'YAML',
        keywords: 'kubernetes k8s gke eks tke deployment ingress keyvault yaml manifest',
        action: () => openSpecModal('k8s_prod')
    },
    {
        label: 'View Travel Destination Hub Spec (Jenkinsfile)',
        hint: 'CI / YAML',
        keywords: 'spec jenkinsfile sonarqube trivy gitleaks docker travel',
        action: () => openSpecModal('travel')
    },
    {
        label: 'View Track App Spec (K3s & Prometheus)',
        hint: 'K3s / YAML',
        keywords: 'spec k3s kubernetes yaml prometheus grafana track',
        action: () => openSpecModal('track')
    },
    {
        label: 'Jump to Experience',
        hint: '#experience',
        keywords: 'experience work kerja link net buana',
        action: () => { window.location.hash = '#experience'; }
    },
    {
        label: 'Jump to Kubernetes Production Flow',
        hint: '#architecture',
        keywords: 'kubernetes k8s architecture flow gke eks tke',
        action: () => { window.location.hash = '#architecture'; }
    },
    {
        label: 'Jump to Selected Projects',
        hint: '#projects',
        keywords: 'projects proyek lab',
        action: () => { window.location.hash = '#projects'; }
    },
    {
        label: 'Jump to Technical Stack',
        hint: '#stack',
        keywords: 'stack skills tools cloud k8s',
        action: () => { window.location.hash = '#stack'; }
    },
    {
        label: 'Open GitHub (@jodyys)',
        hint: 'External',
        keywords: 'github repo git code',
        action: () => window.open('https://github.com/jodyys', '_blank', 'noopener')
    },
    {
        label: 'Open LinkedIn Profile',
        hint: 'External',
        keywords: 'linkedin profile social',
        action: () => window.open('https://linkedin.com/in/devinjodiyudanto', '_blank', 'noopener')
    }
];

let filteredCommands = [...paletteCommands];
let activeCmdIdx = 0;

function renderCommandList() {
    if (!cmdList) return;
    cmdList.innerHTML = '';

    if (filteredCommands.length === 0) {
        const empty = document.createElement('div');
        empty.className = 'cmd-empty';
        empty.textContent = currentLang === 'id' ? 'Tidak ada hasil yang cocok.' : 'No matching commands.';
        cmdList.appendChild(empty);
        return;
    }

    filteredCommands.forEach((cmd, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = `cmd-item${idx === activeCmdIdx ? ' active' : ''}`;
        item.innerHTML = `<span>${cmd.label}</span><span class="cmd-item-hint">${cmd.hint}</span>`;
        item.addEventListener('mouseenter', () => {
            activeCmdIdx = idx;
            cmdList.querySelectorAll('.cmd-item').forEach((el, i) => {
                el.classList.toggle('active', i === activeCmdIdx);
            });
        });
        item.addEventListener('click', () => {
            closeCmdModal();
            cmd.action();
        });
        cmdList.appendChild(item);
    });
}

function openCmdModal() {
    if (!cmdModal) return;
    closeSpecModal();
    cmdModal.classList.add('open');
    cmdModal.setAttribute('aria-hidden', 'false');
    if (cmdInput) {
        cmdInput.value = '';
        filteredCommands = [...paletteCommands];
        activeCmdIdx = 0;
        renderCommandList();
        setTimeout(() => cmdInput.focus(), 30);
    }
}

function closeCmdModal() {
    if (!cmdModal) return;
    cmdModal.classList.remove('open');
    cmdModal.setAttribute('aria-hidden', 'true');
}

cmdTrigger?.addEventListener('click', openCmdModal);
cmdClose?.addEventListener('click', closeCmdModal);
cmdModal?.addEventListener('click', (e) => {
    if (e.target === cmdModal) closeCmdModal();
});

cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.trim().toLowerCase();
    filteredCommands = paletteCommands.filter(
        (cmd) => cmd.label.toLowerCase().includes(q) || cmd.keywords.includes(q)
    );
    activeCmdIdx = 0;
    renderCommandList();
});

document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdModal?.classList.contains('open')) {
            closeCmdModal();
        } else {
            openCmdModal();
        }
        return;
    }

    if (e.key === 'Escape') {
        if (cmdModal?.classList.contains('open')) closeCmdModal();
        if (specModal?.classList.contains('open')) closeSpecModal();
        return;
    }

    if (cmdModal?.classList.contains('open') && filteredCommands.length > 0) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeCmdIdx = (activeCmdIdx + 1) % filteredCommands.length;
            renderCommandList();
            cmdList?.querySelector('.cmd-item.active')?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeCmdIdx = (activeCmdIdx - 1 + filteredCommands.length) % filteredCommands.length;
            renderCommandList();
            cmdList?.querySelector('.cmd-item.active')?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter') {
            e.preventDefault();
            const chosen = filteredCommands[activeCmdIdx];
            closeCmdModal();
            chosen?.action();
        }
    }
});

// ==========================================================================
// 9. INITIALIZE STATE
// ==========================================================================
if (currentLang === 'id') {
    applyLanguage('id');
} else {
    renderArchInspector('workloads');
}
