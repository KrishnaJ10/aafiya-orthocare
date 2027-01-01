# Aafiya Mediretreats – Total Knee Replacement Page

A responsive frontend recreation of the supplied medical-treatment landing page reference, created for the Ideamagix review assignment.

## Tech stack
- HTML5 semantic elements
- CSS3 (responsive layout and animations)
- Vanilla JavaScript
- jQuery 3.7.1
- Owl Carousel 2.3.4
- Font Awesome 6.5.2
- Google Fonts (DM Sans and Playfair Display)

## Project structure
```text
aafiya-knee-page/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
└── README.md
```

## Run locally
1. Extract the project ZIP.
2. Open the folder in Visual Studio Code.
3. Open `index.html` with the Live Server extension, or open `index.html` directly in a modern browser.
4. An internet connection is required for CDN libraries, Google Fonts and remote demo images.

## Features
- Responsive header and mobile navigation menu
- Treatment hero and section navigation
- Treatment overview, eligibility, preparation, treatment and recovery content
- Enquiry form with browser validation and frontend demo confirmation
- Expand/collapse FAQ accordion
- Patient story play buttons open an HTML5 video popup with a sample demonstration clip
- Three Owl Carousel sliders: patient stories, doctors and hospitals
- Full-screen page loader with fade-out
- Lazy loading attributes on content images and Owl Carousel lazy-load configuration
- Back-to-top control
- Scroll-aware active treatment navigation

## Routes / links
This is a single-page static website. There are no backend routes.
- `/` or `index.html` – main landing page
- `#home` – page header
- `#overview` – treatment overview
- `#eligibility` – eligibility
- `#preparation` – preparation
- `#about-treatment` – treatment details
- `#post-treatment` – post-treatment care
- `#recovery` – recovery tips
- `#faqs` – FAQs
- `#stories` – patient stories
- `#doctors` – doctors carousel
- `#hospitals` – hospitals carousel
- `#help` – enquiry form
- `#footer` – footer

## Notes
- Dummy text, doctor profiles and patient details are used for demonstration.
- Remote images are used as placeholders. Replace them with licensed project assets if supplied.
- The enquiry form is frontend-only and does not send data to a server.
- No database is used; therefore, a database dump is not applicable.
- Owl Carousel and other third-party libraries are loaded from public CDNs.
\n\n## Added interactions and content\n- Working site search that finds matching treatment, doctor, hospital and page content.\n- Treatments navigation dropdown with links to treatment categories and top doctors.\n- Enquiry form validation: valid email format and exactly 10 numeric phone digits.\n- Additional recommended hospitals representing India, UAE, Turkey and Thailand medical-tourism destinations.\n- Expanded treatment information cards.\n