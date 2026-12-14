// Crown Digital Interactive Logic & Google Sheet Submission Handler

const GOOGLE_SHEET_ID = '1n-vU42P1nfyeXUO-XG2Y4JSfrjv4qALVbu8E1Cejs-0';
const STORAGE_KEY_WEBHOOK = 'crown_digital_apps_script_url';

// Default endpoint placeholder — paste your deployed Google Apps Script Web App URL here or via the UI settings panel
const DEFAULT_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbzOTrnjpGoJIplol3Dj90JYhjRCOq5N0lUkjC3fXKMz_cys1FB36E4YNAG1cf-U0pjV/exec';

const BENCHMARK_DATA = {
  b2b: {
    speed: '0.8s (Top 2%)',
    speedWidth: '96%',
    conv: '+42% Qualified Leads',
    convWidth: '84%',
    stack: 'Custom UI + Headless CMS + Automated Calendar Booking & CRM Sync',
    pkg: 'Growth (Recommended)'
  },
  ecom: {
    speed: '1.1s (Top 4%)',
    speedWidth: '92%',
    conv: '+36% Checkout Completion',
    convWidth: '80%',
    stack: 'High-Speed Storefront + Stripe, PayPal & Apple Pay + Inventory Sync',
    pkg: 'Pro / E-Commerce'
  },
  saas: {
    speed: '0.7s (Instant App Shell)',
    speedWidth: '98%',
    conv: '+51% Trial-to-Paid Activation',
    convWidth: '90%',
    stack: 'React / Next.js Frontend + REST API Backend + Role-Based Auth & Billing',
    pkg: 'Pro / E-Commerce'
  }
};

const PRICING_TABLE = {
  USD: {
    essential: '$1,200',
    growth: '$2,400',
    pro: '$4,200+',
    care: '$100/month'
  },
  EUR: {
    essential: '€1,100',
    growth: '€2,200',
    pro: '€3,800+',
    care: '€90/month'
  }
};

const APPS_SCRIPT_SNIPPET = `function doPost(e) {
  var sheet = SpreadsheetApp.openById("${GOOGLE_SHEET_ID}").getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Timestamp", "Full Name", "Work Email", "Company / Website", "Package Tier", "Currency", "Project Brief"]);
  }
  var data = JSON.parse(e.postData.contents);
  sheet.appendRow([
    new Date(),
    data.fullName || "",
    data.workEmail || "",
    data.companyWebsite || "",
    data.packageTier || "",
    data.currency || "USD",
    data.projectBrief || ""
  ]);
  return ContentService
    .createTextOutput(JSON.stringify({ status: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}`;

let activeCurrency = 'USD';

document.addEventListener('DOMContentLoaded', () => {
  // Set current year in footer
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  initMobileMenu();
  initBenchmarkTabs();
  initCurrencySwitcher();
  initPortfolioFilter();
  initPackageSelectors();
  initModal();
  initSheetConfig();
  initForms();
});

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => menu.classList.add('hidden'));
  });
}

function initBenchmarkTabs() {
  const tabs = document.querySelectorAll('.benchmark-tab');
  const speedEl = document.getElementById('bench-speed');
  const speedBar = document.getElementById('bench-speed-bar');
  const convEl = document.getElementById('bench-conv');
  const convBar = document.getElementById('bench-conv-bar');
  const stackEl = document.getElementById('bench-stack');
  const ctaBtn = document.getElementById('bench-cta');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const data = BENCHMARK_DATA[tab.dataset.model];
      if (!data) return;

      speedEl.textContent = data.speed;
      speedBar.style.width = data.speedWidth;
      convEl.textContent = data.conv;
      convBar.style.width = data.convWidth;
      stackEl.textContent = data.stack;
      if (ctaBtn) ctaBtn.dataset.openModal = data.pkg;
    });
  });
}

function initCurrencySwitcher() {
  const buttons = document.querySelectorAll('.currency-btn');
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      activeCurrency = btn.dataset.currency || 'USD';
      const prices = PRICING_TABLE[activeCurrency];
      if (!prices) return;

      document.getElementById('price-essential').textContent = prices.essential;
      document.getElementById('price-growth').textContent = prices.growth;
      document.getElementById('price-pro').textContent = prices.pro;
      document.getElementById('price-care').textContent = prices.care;
    });
  });
}

function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const category = btn.dataset.filter;
      cards.forEach((card) => {
        if (category === 'all' || card.dataset.category === category) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });
}

function initPackageSelectors() {
  const packageSelect = document.getElementById('packageSelect');
  document.querySelectorAll('[data-select-package]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pkg = btn.dataset.selectPackage;
      if (packageSelect) packageSelect.value = pkg;
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function initModal() {
  const modal = document.getElementById('discovery-modal');
  const closeBtn = document.getElementById('close-modal-btn');
  const modalPkg = document.getElementById('modalPackage');

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const pkg = trigger.dataset.openModal;
      if (modalPkg && pkg) modalPkg.value = pkg;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  };

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
}

function getWebhookUrl() {
  return localStorage.getItem(STORAGE_KEY_WEBHOOK) || DEFAULT_WEBHOOK_URL;
}

function updateSheetStatusIndicator() {
  const dot = document.getElementById('sheet-status-dot');
  if (!dot) return;
  if (getWebhookUrl()) {
    dot.classList.remove('bg-amber-400');
    dot.classList.add('bg-emerald-500');
  } else {
    dot.classList.remove('bg-emerald-500');
    dot.classList.add('bg-amber-400');
  }
}

function initSheetConfig() {
  const toggleBtn = document.getElementById('toggle-sheet-config');
  const panel = document.getElementById('sheet-config-panel');
  const arrow = document.getElementById('sheet-config-arrow');
  const urlInput = document.getElementById('apps-script-url');
  const saveBtn = document.getElementById('save-script-url');
  const copyBtn = document.getElementById('copy-apps-script');

  if (urlInput) urlInput.value = getWebhookUrl();
  updateSheetStatusIndicator();

  if (toggleBtn && panel) {
    toggleBtn.addEventListener('click', () => {
      const isHidden = panel.classList.toggle('hidden');
      if (arrow) arrow.textContent = isHidden ? '+ Configure' : '− Hide';
    });
  }

  if (saveBtn && urlInput) {
    saveBtn.addEventListener('click', () => {
      const val = urlInput.value.trim();
      if (val) {
        localStorage.setItem(STORAGE_KEY_WEBHOOK, val);
      } else {
        localStorage.removeItem(STORAGE_KEY_WEBHOOK);
      }
      updateSheetStatusIndicator();
      saveBtn.textContent = 'Saved!';
      setTimeout(() => {
        saveBtn.textContent = 'Save URL';
      }, 1800);
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(APPS_SCRIPT_SNIPPET);
        copyBtn.textContent = 'Copied to Clipboard!';
        setTimeout(() => {
          copyBtn.textContent = 'Copy Script Snippet';
        }, 2000);
      } catch {
        alert('Could not access clipboard. Open google-apps-script.gs to copy the script.');
      }
    });
  }
}

async function submitInquiryToGoogleSheet(payload) {
  const webhookUrl = getWebhookUrl();
  if (!webhookUrl) {
    return {
      ok: true,
      simulated: true,
      message:
        'Inquiry prepared! Add your Google Apps Script Web App URL in "Google Sheet Connection Settings" below to append rows live into Crown Digital - Client Inquiries.'
    };
  }

  await fetch(webhookUrl, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  return {
    ok: true,
    simulated: false,
    message: 'Thank you! Your project inquiry has been submitted directly to our project directory!.'
  };
}

function initForms() {
  const inlineForm = document.getElementById('proposal-form');
  const modalForm = document.getElementById('modal-proposal-form');

  if (inlineForm) {
    inlineForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('proposal-submit-btn');
      const feedback = document.getElementById('form-feedback');

      const formData = new FormData(inlineForm);
      const payload = {
        fullName: formData.get('fullName'),
        workEmail: formData.get('workEmail'),
        companyWebsite: formData.get('companyWebsite') || '',
        packageTier: formData.get('packageTier'),
        currency: activeCurrency,
        projectBrief: formData.get('projectBrief')
      };

      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending to Google Sheet...';

      try {
        const res = await submitInquiryToGoogleSheet(payload);
        feedback.className = res.simulated
          ? 'p-4 rounded-xl text-sm font-medium bg-amber-50 text-amber-900 border border-amber-200'
          : 'p-4 rounded-xl text-sm font-medium bg-emerald-50 text-emerald-900 border border-emerald-200';
        feedback.textContent = res.message;
        feedback.classList.remove('hidden');
        inlineForm.reset();
      } catch (err) {
        feedback.className = 'p-4 rounded-xl text-sm font-medium bg-red-50 text-red-900 border border-red-200';
        feedback.textContent = 'Submission error. Please verify your Google Apps Script Web App URL and try again.';
        feedback.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Request a Proposal';
      }
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = document.getElementById('modal-submit-btn');
      const feedback = document.getElementById('modal-feedback');

      const formData = new FormData(modalForm);
      const payload = {
        fullName: formData.get('fullName'),
        workEmail: formData.get('workEmail'),
        companyWebsite: '',
        packageTier: formData.get('packageTier'),
        currency: activeCurrency,
        projectBrief: formData.get('projectBrief')
      };

      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting...';

      try {
        const res = await submitInquiryToGoogleSheet(payload);
        feedback.className = res.simulated
          ? 'p-3 rounded-xl text-xs font-medium bg-amber-50 text-amber-900 border border-amber-200'
          : 'p-3 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-900 border border-emerald-200';
        feedback.textContent = res.message;
        feedback.classList.remove('hidden');
        modalForm.reset();
      } catch {
        feedback.className = 'p-3 rounded-xl text-xs font-medium bg-red-50 text-red-900 border border-red-200';
        feedback.textContent = 'Could not submit inquiry. Check your Google Sheet Web App URL.';
        feedback.classList.remove('hidden');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit Inquiry';
      }
    });
  }
}
