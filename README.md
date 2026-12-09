# Thetis by Old North

A responsive, static website for Thetis, a North Carolina youth soccer development program. It is built with HTML, CSS, and vanilla JavaScript; no build step or package manager is required.

## Project structure

```text
.
├── index.html               # Main site content and page structure
├── partners.html            # Dedicated appointment page for new and existing families
├── css/
│   ├── styles.css           # Main site design system
│   ├── appointments.css     # Shared appointment cards
│   └── partner-scheduling.css # Dedicated appointment page styles
├── js/
│   ├── main.js              # Main site navigation and interest form behavior
│   └── partner-scheduling.js # Shared Calendly scheduling interactions
├── official-logo.png        # Brand logo
├── preview-*.jpg            # Site photography
└── team-*.png               # Team photography
```

## Appointments and Calendly setup

The homepage Appointments section and `partners.html` use Calendly's popup booking widget for both appointment types. New parents can schedule a 30-minute introduction at `https://calendly.com/thetisoldnorth/30min`; existing partners can book a 60-minute training session at `https://calendly.com/thetisoldnorth/thetis-training-session`. Calendly provides live availability and handles booking details and confirmations.

Each card also shows a direct Calendly link as a fallback if the popup is unavailable. Calendly event settings control meeting locations, invitee questions, and the details collected during booking.

## Team events

The homepage lists team outings, including scheduled local sports and planned activities. RSVP links prepare an email to `thetisoldnorth@gmail.com`; they do not register attendees or reserve tickets. Events without confirmed dates are labeled as being planned.

## Preview locally

Open `index.html` in a browser, or serve the project directory with any static file server. For example:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` and `http://localhost:8000/partners.html`.

## Publish

The site is static and can be deployed on GitHub Pages or another static hosting provider. Configure the host to publish the repository root (the directory containing `index.html`).

## Contact

The homepage contact section links to email, Instagram, and phone numbers. Interest and partner session forms open an email draft to `thetisoldnorth@gmail.com`; they do not submit information to a server or store it.
