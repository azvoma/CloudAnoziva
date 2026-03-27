/* nav-footer.js — injects shared nav and footer */
(function () {
  const NAV = `
<nav id="navbar">
  <a href="index.html" class="logo">ano<span>ziva</span></a>
  <ul class="nav-links">
    <li><a href="index.html">Home</a></li>
    <li><a href="about.html">About</a></li>
    <li><a href="services.html">Services</a></li>
    <li><a href="packages.html">Packages</a></li>
    <li><a href="portfolio.html">Portfolio</a></li>
    <li><a href="blog.html">Blog</a></li>
    <li><a href="contact.html" class="nav-cta">Free Quote</a></li>
  </ul>
  <button class="hamburger" id="hamburger" aria-label="Open menu" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="nav-drawer" id="nav-drawer">
  <a href="index.html">Home</a>
  <a href="about.html">About</a>
  <a href="services.html">Services</a>
  <a href="packages.html">Packages</a>
  <a href="portfolio.html">Portfolio</a>
  <a href="blog.html">Blog</a>
  <a href="contact.html" class="nav-cta-mobile">Get a Free Quote</a>
</div>`;

  const FOOTER = `
<footer>
  <div class="footer-top">
    <div class="footer-brand">
      <a href="index.html" class="logo">ano<span>ziva</span></a>
      <p>A UK digital marketing agency helping small businesses grow through web design, SEO, branding, and content strategy.</p>
    </div>
    <div class="footer-col">
      <h4>Services</h4>
      <ul>
        <li><a href="services.html#web-design">Web Design</a></li>
        <li><a href="services.html#seo">SEO Services</a></li>
        <li><a href="services.html#content">Content Marketing</a></li>
        <li><a href="services.html#branding">Branding</a></li>
        <li><a href="services.html#social">Social Media</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Company</h4>
      <ul>
        <li><a href="about.html">About Us</a></li>
        <li><a href="portfolio.html">Our Work</a></li>
        <li><a href="packages.html">Pricing</a></li>
        <li><a href="blog.html">Blog</a></li>
        <li><a href="contact.html">Contact</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Resources</h4>
      <ul>
        <li><a href="packages.html">Small Business Packages</a></li>
        <li><a href="services.html#seo">Local SEO Guide</a></li>
        <li><a href="contact.html">Free SEO Audit</a></li>
        <li><a href="contact.html">Book a Discovery Call</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">&copy; 2025 Anoziva Ltd. All rights reserved. Registered in England &amp; Wales.</p>
    <div class="footer-legal">
      <a href="#">Privacy Policy</a>
      <a href="#">Cookie Policy</a>
      <a href="#">Terms of Service</a>
    </div>
  </div>
</footer>`;

  const MARQUEE = `
<div class="marquee-strip" aria-hidden="true">
  <div class="marquee-inner">
    <span class="marquee-item">Web Design</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">SEO Services</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Brand Identity</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Content Marketing</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">WordPress Development</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Local SEO UK</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Small Business Packages</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Digital Strategy</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Web Design</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">SEO Services</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Brand Identity</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Content Marketing</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">WordPress Development</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Local SEO UK</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Small Business Packages</span><span class="marquee-dot">&#10022;</span>
    <span class="marquee-item">Digital Strategy</span><span class="marquee-dot">&#10022;</span>
  </div>
</div>`;

  document.body.insertAdjacentHTML('afterbegin', NAV);
  const marqueeEl = document.getElementById('marquee-placeholder');
  if (marqueeEl) marqueeEl.outerHTML = MARQUEE;
  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.outerHTML = FOOTER;
})();
