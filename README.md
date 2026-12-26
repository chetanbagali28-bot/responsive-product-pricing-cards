# Responsive Product Pricing Cards — CB Studio

**Project 03 | Full Stack Web Development**  
**Created by: Chetan Bagali (CB)**

A responsive SaaS pricing section with three plans, monthly/yearly billing, hover interactions, plan ribbons, and accessible billing controls.

## Features

- Three plans: Starter, Professional (Most Popular), and Business (Best Value).
- Monthly/yearly billing toggle updates all prices and billing labels.
- Yearly prices are approximately 20% lower than paying monthly for 12 months.
- CSS Grid desktop layout and single-column mobile layout.
- Popular plan appears first on screens below 800px.
- Smooth card hover lift and shadow effects.
- `prefers-reduced-motion` support.
- Keyboard-visible focus styles and `aria-pressed` state on billing buttons.
- CTA demo feedback toast.

## Run the project

1. Extract the ZIP file.
2. Open the `cb-responsive-pricing-cards` folder in VS Code.
3. Open `index.html` in your browser, or use the VS Code **Live Server** extension.
4. Select **Monthly** and **Yearly** to test the billing switch.
5. Resize the browser to check mobile and desktop layouts.

No npm install or build step is required.

## Files

- `index.html` — page structure and plan data attributes.
- `styles.css` — layout, responsive design, visual styling, hover and reduced-motion effects.
- `script.js` — billing toggle and CTA demo interaction.

## Customisation

Edit the `data-monthly` and `data-yearly` attributes on each `.price` element in `index.html` to change plan prices. Update the feature lists and CTA links as needed.

> Note: The displayed prices are fictional demo prices. The CTA buttons show a demo message; connect them to a real signup or checkout service before production use.
