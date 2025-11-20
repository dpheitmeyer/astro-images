# Astro and Images Component | Plus vitest and cypress!

## Use Astro Image component for responsive images

This illustrates how the Astro image component can be used to produce different sizes and formats of images, as well as creating the `srcset` attribute for responsive images.

Plus, we see the Astro image component being used for local images as well as images retrieved via URL.

## vitest

Check out `tests/` for some basic tests for the website.  These tests are general in nature and can likely be applied to most websites.

```npm run test```

## cypress

Check out `cypress/e2e/homepage.cy.ts` for basic tests on the homepage that are tested in a browser with cypress.

To run cypress, start the astro web server and then in a different terminal, start cypress:

```
npm run build
npm run preview
```

And cypress:
```npm run cy:open```
