<div align="center">

# Frontend Portfolio Projects

Client websites built with pure HTML, CSS, and JavaScript.

Static, responsive, SEO-aware websites for cleaning services, bakeries, corporate groups, strategic ventures, and digital service brands.

[Live Projects](#live-projects) | [Screenshots](#screenshots) | [Project Inventory](#project-inventory) | [Run Locally](#run-locally)

</div>

---

## Overview

This repository contains a collection of standalone frontend client projects. Each website is built without a framework, using hand-written HTML, CSS, JavaScript, responsive layouts, image assets, SEO metadata, and lightweight CDN libraries where needed.

The projects are organized as independent folders, so each site can be opened or deployed separately.

## Live Projects

| Website | URL | Description |
| --- | --- | --- |
| **FriendsCleaning** | https://friendscleaning.nl/ | Friendly cleaning service website with service pages, portfolio, contact flow, WhatsApp CTA, animations, and language support. |
| **NAB Services** | https://nabservices.nl/ | A themed variation of the cleaning-service website, using a similar structure with a different brand direction. |
| **Scoopie & Co** | https://scoopieandco.com/ | Cozy bakery website for cakes, desserts, gift boxes, menu browsing, and custom order requests. |
| **OKAAB** | https://okaab.nl/ | Premium strategic ventures website with animated transitions, venture showcase, smooth scrolling, and bilingual interaction. |

## Screenshots

<table>
  <tr>
    <td width="50%">
      <strong>FriendsCleaning</strong><br>
      <a href="https://friendscleaning.nl/">
        <img src="screenshots/friendscleaning.png" alt="FriendsCleaning homepage screenshot">
      </a>
    </td>
    <td width="50%">
      <strong>NAB Services</strong><br>
      <a href="https://nabservices.nl/">
        <img src="screenshots/nabservices.png" alt="NAB Services homepage screenshot">
      </a>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <strong>Scoopie & Co</strong><br>
      <a href="https://scoopieandco.com/">
        <img src="screenshots/scoopieandco.png" alt="Scoopie & Co homepage screenshot">
      </a>
    </td>
    <td width="50%">
      <strong>OKAAB</strong><br>
      <a href="https://okaab.nl/">
        <img src="screenshots/okaab.png" alt="OKAAB homepage screenshot">
      </a>
    </td>
  </tr>
</table>

## Project Inventory

| Folder | Brand | Pages | CSS | JS | Assets | Status |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| `friends_cleaning_up` | FriendsCleaningUp | 7 | 1 | 3 | 26 | Live |
| `Scoopie & Co` | Scoopie & Co | 9 | 1 | 1 | 34 | Live |
| `aukaab_1` | OKAAB | 1 | 1 | 1 | 4 | Live |
| `rootsgroupofcompanies` | Roots Group of Companies | 13 | 2 | 4 | 8 | Source included |
| `TryggOppforing_Website` | TryggOppforing | 10 | 1 | 1 | 16 | Source included |

## Website Details

### FriendsCleaningUp

A multi-page cleaning service website focused on friendly service, trust, and quick lead generation.

**Includes:** Home, About, Services, Portfolio, Contact, Privacy Policy, Terms of Service, responsive navigation, preloader, scroll progress, animated counters, service cards, testimonials, portfolio sections, and WhatsApp floating CTA.

### Scoopie & Co

A warm, image-rich bakery website for custom cakes, homemade desserts, gift boxes, and floral cupcake bouquets.

**Includes:** Home, About, Cakes, Gifts, Menu, Contact, Thank You, Sitemap, Cookie Policy, product sections, order request CTAs, SEO meta tags, Open Graph tags, and bakery JSON-LD structured data.

### OKAAB

A premium single-page strategic ventures website with a cinematic brand style and animated browsing experience.

**Includes:** GSAP animations, ScrollTrigger, Lenis smooth scrolling, Tailwind CDN configuration, Phosphor icons, language toggle, animated loader, venture cards, and external venture links.

### Roots Group of Companies

A corporate group website for a multi-business organization operating across cleaning, facility management, HVAC, food retail, and organic foods.

**Includes:** Home, About, Businesses, Services, Careers, Sustainability, Contact, individual business pages, reusable JavaScript components, SEO metadata, Open Graph tags, JSON-LD organization data, reveal animations, counters, and WhatsApp CTAs.

### TryggOppforing

A Norwegian business website for web development and AI assistant services.

**Includes:** Home, Website Services, AI Assistant, About Us, Why Us, FAQ, Contact, Thank You, Sitemap, Privacy Policy, responsive navigation, Lucide icons, restaurant AI assistant flow, and Scandinavian-style service sections.

## Tech Stack

| Area | Tools |
| --- | --- |
| Structure | HTML5 |
| Styling | CSS3, responsive layouts, custom design systems |
| Interactivity | Vanilla JavaScript |
| SEO | Meta tags, Open Graph tags, structured data where applicable |
| Icons | Font Awesome, Lucide Icons, Phosphor Icons |
| Animation | CSS animations, GSAP, ScrollTrigger, Lenis |
| Assets | Static images, logos, favicons, product photos |

## Folder Structure

```text
frontend-portfolio-projects/
+-- aukaab_1/
+-- friends_cleaning_up/
+-- rootsgroupofcompanies/
+-- Scoopie & Co/
+-- TryggOppforing_Website/
+-- screenshots/
+-- README.md
```

## Run Locally

These are static websites, so each project can be opened directly from its `index.html` file.

To serve all projects locally from the root folder:

```bash
python -m http.server 5500
```

Then open:

```text
http://localhost:5500/friends_cleaning_up/
http://localhost:5500/Scoopie%20%26%20Co/
http://localhost:5500/aukaab_1/
http://localhost:5500/rootsgroupofcompanies/
http://localhost:5500/TryggOppforing_Website/
```

## Notes

- All projects are frontend-only static websites.
- No build step is required.
- Each folder can be deployed independently.
- `friendscleaning.nl` and `nabservices.nl` share a similar service-site foundation with different branding/theme treatment.
- The `rootsgroupofcompanies` folder contains generated browser profile/cache folders named `__chrome_test_profile` and `__chrome_http_profile`; these are not part of the website source.
- Screenshots were captured from the live websites listed above.

---

<div align="center">

Built as client-focused static frontend projects.

</div>
