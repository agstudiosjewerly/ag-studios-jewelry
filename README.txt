AG VINTAGE SILVER — STARTER WEBSITE

WHAT'S INCLUDED
- index.html: homepage and product grid
- product.html: dedicated product detail page
- products.js: edit this file to add or update products
- catalogue.js: builds the catalogue grid and category filters
- product-page.js: displays a selected product
- styles.css: colours, layout, typography and responsive styling
- assets/ag-logo.png: your uploaded AG logo

STEP 1 — INSTALL VS CODE
Download Visual Studio Code: https://code.visualstudio.com/
Install it, then open this project folder in VS Code.

STEP 2 — PREVIEW THE WEBSITE
The easiest method is to install the "Live Server" extension in VS Code:
1. Click Extensions in the left sidebar.
2. Search for "Live Server".
3. Install it.
4. Right-click index.html and choose "Open with Live Server".
Your browser should open the site. Keep VS Code open while previewing.

STEP 3 — ADD YOUR PHOTOS
1. Put your product photos in assets/products/.
2. Use simple filenames, e.g. silver-ring-front.jpg and silver-ring-detail.jpg.
3. Open products.js.
4. Replace the example image paths with your actual image paths.
5. Add as many image paths as you want to each product.

STEP 4 — EDIT PRODUCT INFORMATION
In products.js, copy one product object and change:
- id: unique lowercase ID, with hyphens
- name
- category: Rings, Necklaces, Bracelets or Earrings
- price
- material
- condition
- dimensions
- description
- images: paths to your product photographs

Example:
{
  id: "oval-signet-ring",
  name: "Oval Signet Ring",
  category: "Rings",
  price: "$145 CAD",
  material: "Sterling silver",
  condition: "Very good vintage condition",
  dimensions: "Size 7",
  description: "A sculptural vintage signet ring with an oval face.",
  images: [
    "assets/products/oval-signet-front.jpg",
    "assets/products/oval-signet-side.jpg"
  ]
}

STEP 5 — CHANGE CONTACT DETAILS
Search the project for hello@yourbrand.com and replace it with your email address.
Replace the Instagram URL in index.html with your brand's Instagram URL.

STEP 6 — PUBLISH FOR FREE
For a business catalogue, use a host whose free plan permits commercial use. Cloudflare Pages is one option for a static site:
1. Create an account at https://dash.cloudflare.com/
2. Put your project files in a GitHub repository (GitHub is your code storage; it is not the recommended host for this business site).
3. In Cloudflare, go to Workers & Pages and create a Pages project.
4. Connect your GitHub repository.
5. For a plain HTML/CSS/JS site, use the static/no-build setup. Leave the build command blank and set the output directory to the project root (usually /).
6. Deploy. Cloudflare will provide a pages.dev address.
Check the current Cloudflare plan limits and terms before launch.

IMPORTANT HOSTING NOTE
GitHub Pages is not intended or permitted as free hosting for an online business website. Use GitHub to store your code if you like, but deploy the commercial catalogue on a host whose terms allow it. See:
https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

IMPORTANT SITE NOTES
- This is a catalogue, not a checkout store. It does not collect payments.
- The contact links let visitors ask about a piece.
- The example products and descriptions are placeholders. Replace them before publishing.
- Google Fonts requires an internet connection. If unavailable, the site falls back to system serif/sans-serif fonts.
