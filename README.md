# After School Classes — Frontend

Frontend for a full-stack app that lets parents and students browse after-school lessons, add them to a cart and check out. Built for the Full Stack Development coursework at Middlesex University.

🔗 **Live site:** https://nithin-mdx.github.io/After-school-vue/afterschool.html
🔗 **Backend repo:** [After-school-express](https://github.com/Nithin-mdx/After-school-express)
🔗 **API:** https://M01025886-after-school.onrender.com/lessons

![screenshot](screenshot.png)

---

## Overview

A single page Vue.js app. It gets lessons and teachers from the [Express backend](https://github.com/Nithin-mdx/After-school-express) and sends orders back to it, all with `fetch`.

## Tech Stack

- **Framework:** Vue.js 3 (from a CDN, no build step)
- **Icons:** Font Awesome 6
- **Styling:** plain CSS
- **HTTP client:** fetch with promises
- **Hosting:** GitHub Pages

## Features

- 12 lessons with a photo, icon, location, price and spaces left
- Sort by subject, location, price or spaces, ascending or descending
- Search as you type, done on the server (topic, location, price and spaces)
- Filter lessons by teacher
- Cart with quantities, remove and total
- Checkout with name (letters only) and phone (numbers only) checks
- Spaces update after an order

## Getting Started

### Prerequisites
- A browser
- The [backend API](https://github.com/Nithin-mdx/After-school-express) running (locally or deployed)

### Run it

```bash
git clone https://github.com/Nithin-mdx/After-school-vue.git
cd After-school-vue
```

Open `afterschool.html` in a browser. It uses the render.com API set in `API` at the top of `app.js`; change it to `http://localhost:3000` to use a local server.

## Deployment

Deployed on GitHub Pages from the `main` branch.
