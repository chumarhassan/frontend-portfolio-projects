// ============================================
// ROOTS GROUP — NAVBAR & FOOTER INJECTION
// ============================================

// Inline SVGs for social icons removed from newer Lucide versions
const ICON_WHATSAPP = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>`;

const ICON_FACEBOOK = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`;

const ICON_INSTAGRAM = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`;

const ICON_LINKEDIN = `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;

const NAVBAR_HTML = `
<nav class="navbar" id="navbar">
  <div class="container">
    <div class="navbar__inner">
      <a href="index.html" class="navbar__logo">
        <img src="logos/main_logo.png" alt="Roots Group of Companies" height="72">
      </a>
      <ul class="navbar__links">
        <li><a href="index.html" class="nav-link">Home</a></li>
        <li><a href="about.html" class="nav-link">About</a></li>
        <li class="nav-dropdown">
          <a href="businesses.html" class="nav-link nav-link--dropdown">
            Our Businesses <i data-lucide="chevron-down"></i>
          </a>
          <div class="dropdown-menu">
            <a href="arbexo.html" class="dropdown-item">
              <img src="logos/arbexo_logo.png" alt="Arbexo">
              <div><span class="dropdown-item__name">Arbexo</span><span class="dropdown-item__type">Cleaning Services</span></div>
            </a>
            <a href="roots-cleanup.html" class="dropdown-item">
              <img src="logos/rootscleanup_logo.png" alt="Roots Clean Up">
              <div><span class="dropdown-item__name">Roots Clean Up</span><span class="dropdown-item__type">Cleaning Services</span></div>
            </a>
            <a href="roots-services.html" class="dropdown-item">
              <img src="logos/rootsservices_logo.png" alt="Roots Services">
              <div><span class="dropdown-item__name">Roots Services</span><span class="dropdown-item__type">Facility Management</span></div>
            </a>
            <a href="uni-foods.html" class="dropdown-item">
              <img src="logos/unifoods_logo.png" alt="Uni Foods">
              <div><span class="dropdown-item__name">Uni Foods</span><span class="dropdown-item__type">Global Food Retail</span></div>
            </a>
            <a href="moms-natural-foods.html" class="dropdown-item">
              <img src="logos/momsnaturalfoods_logo.webp" alt="Mom's Natural Foods">
              <div><span class="dropdown-item__name">Mom's Natural Foods</span><span class="dropdown-item__type">Organic Health Foods</span></div>
            </a>
          </div>
        </li>
        <li><a href="services.html" class="nav-link">Services</a></li>
        <li><a href="sustainability.html" class="nav-link">Sustainability</a></li>
        <li><a href="careers.html" class="nav-link">Careers</a></li>
        <li><a href="contact.html" class="nav-link">Contact</a></li>
      </ul>
      <div class="navbar__actions flex gap-4">
        <a href="contact.html" class="btn btn--primary btn--sm">Contact Us</a>
        <button class="hamburger" id="hamburger" aria-label="Toggle menu">
          <i data-lucide="menu"></i>
        </button>
      </div>
    </div>
  </div>
  <div class="mobile-drawer" id="mobileDrawer">
    <div class="mobile-drawer__inner">
      <div class="mobile-drawer__header">
        <img src="logos/main_logo.png" alt="Roots Group" height="36">
        <button id="drawerClose" aria-label="Close"><i data-lucide="x"></i></button>
      </div>
      <ul class="mobile-nav">
        <li><a href="index.html">Home</a></li>
        <li><a href="about.html">About</a></li>
        <li class="mobile-nav__group">
          <span>Our Businesses</span>
          <ul>
            <li><a href="arbexo.html">Arbexo</a></li>
            <li><a href="roots-cleanup.html">Roots Clean Up</a></li>
            <li><a href="roots-services.html">Roots Services</a></li>
            <li><a href="uni-foods.html">Uni Foods</a></li>
            <li><a href="moms-natural-foods.html">Mom's Natural Foods</a></li>
          </ul>
        </li>
        <li><a href="services.html">Services</a></li>
        <li><a href="sustainability.html">Sustainability</a></li>
        <li><a href="careers.html">Careers</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
      <div class="mobile-drawer__social flex gap-4" id="drawer-social"></div>
    </div>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer class="footer">
  <div class="footer__top">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          <img src="logos/main_logo.png" alt="Roots Group of Companies" class="footer__logo">
          <p class="footer__tagline">Building Better Lives · Across Every Service</p>
          <div class="footer__social flex gap-4" id="footer-social"></div>
        </div>
        <div class="footer__col">
          <h4 class="footer__heading">Our Companies</h4>
          <ul class="footer__links">
            <li><a href="arbexo.html">Arbexo</a></li>
            <li><a href="roots-cleanup.html">Roots Clean Up B.V.</a></li>
            <li><a href="roots-services.html">Roots Services B.V.</a></li>
            <li><a href="uni-foods.html">Uni Foods</a></li>
            <li><a href="moms-natural-foods.html">Mom's Natural Foods</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4 class="footer__heading">Quick Links</h4>
          <ul class="footer__links">
            <li><a href="about.html">About Us</a></li>
            <li><a href="services.html">Services</a></li>
            <li><a href="sustainability.html">Sustainability</a></li>
            <li><a href="careers.html">Careers</a></li>
            <li><a href="contact.html">Contact</a></li>
            <li><a href="sitemap.xml">Sitemap</a></li>
          </ul>
        </div>
        <div class="footer__col">
          <h4 class="footer__heading">Contact</h4>
          <ul class="footer__contact-list">
            <li><i data-lucide="map-pin"></i><span>Keienbergweg 38 A,<br>1101 GC Amsterdam, NL</span></li>
            <li><i data-lucide="phone"></i><a href="tel:+31639216200">+31 639 216 200</a></li>
            <li><i data-lucide="mail"></i><a href="mailto:Info@rootsgroupofcompanies.com">Info@rootsgroupofcompanies.com</a></li>
            <li><i data-lucide="clock"></i><span>Mon–Fri · 09:00–17:00</span></li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  <div class="footer__bottom">
    <div class="container">
      <div class="footer__bottom-inner">
        <p>© 2026 Roots Group of Companies. All Rights Reserved.</p>
        <p>KvK: 95171738</p>
      </div>
    </div>
  </div>
</footer>`;

// Social links — single source of truth
const SOCIAL_LINKS = [
  {
    href:      'https://wa.me/+31639216200',
    label:     'WhatsApp',
    icon:      ICON_WHATSAPP,
    drawerSize: '22',
  },
  {
    href:  'https://www.facebook.com/share/1A8g5Ag3f5/',
    label: 'Facebook',
    icon:  ICON_FACEBOOK,
  },
  {
    href:  'https://www.instagram.com/roots_group_of_companies?igsh=MWY1ZnQzY2F1aThtcA==',
    label: 'Instagram',
    icon:  ICON_INSTAGRAM,
  },
];

function buildSocialLinks(includeFooterOnly = false) {
  return SOCIAL_LINKS
    .filter(s => includeFooterOnly || !s.footerOnly)
    .map(s => {
      const target = s.href === '#' ? '_self' : '_blank';
      return `<a href="${s.href}" target="${target}" rel="noopener" aria-label="${s.label}">${s.icon}</a>`;
    })
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  // Inject navbar & footer
  const navContainer    = document.getElementById('navbar-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer)    navContainer.innerHTML    = NAVBAR_HTML;
  if (footerContainer) footerContainer.innerHTML = FOOTER_HTML;

  // Inject social icon links (pure inline SVG — no Lucide dependency)
  const drawerSocial = document.getElementById('drawer-social');
  const footerSocial = document.getElementById('footer-social');
  if (drawerSocial) drawerSocial.innerHTML = buildSocialLinks(false);
  if (footerSocial) footerSocial.innerHTML = buildSocialLinks(true);

  // Re-initialize Lucide for all remaining icons (chevrons, menu, map-pin, etc.)
  if (typeof lucide !== 'undefined') lucide.createIcons();

  // Navbar scroll behaviour
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('navbar--scrolled', window.scrollY > 80);
    }, { passive: true });
  }

  // Highlight active page link
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === currentPage) link.classList.add('active');
  });

  // Hamburger / drawer
  const hamburger = document.getElementById('hamburger');
  const drawer    = document.getElementById('mobileDrawer');
  const closeBtn  = document.getElementById('drawerClose');
  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => drawer.classList.add('open'));
    closeBtn?.addEventListener('click', () => drawer.classList.remove('open'));
    drawer.addEventListener('click', e => { if (e.target === drawer) drawer.classList.remove('open'); });
  }

  // Desktop dropdown
  document.querySelectorAll('.nav-dropdown').forEach(item => {
    item.addEventListener('mouseenter', () => item.classList.add('open'));
    item.addEventListener('mouseleave', () => item.classList.remove('open'));
  });
});
