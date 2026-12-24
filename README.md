# Lilieco

Lilieco is a module that clips onto a white cane and vibrates to warn of obstacles from waist to head height.
It adds to the white cane and to orientation training; it never replaces them. The name joins *liliac*, Romanian for bat, and echo. It is a prototype, built by four
Mechatronics students at the Technical University of Cluj-Napoca: Mario Mandra, Mario Puica, Sebastian Lera and
Darius Valeanu.

- **Website:** https://mario-mandra.github.io/Lilieco/ (Romanian) · https://mario-mandra.github.io/Lilieco/en/ (English)
- **Cane app:** https://mario-mandra.github.io/Lilieco/app/

## What's here

```
index.html   the website, in Romanian and English
en/          short address for the English version
app/         the cane app: object detection, Bluetooth to the cane, dashboard
assets/      fonts, photos, icons
tools/       local server, accessibility check, link-preview image
```

## Run it

Needs [Node.js](https://nodejs.org) and Google Chrome.

```
npm install
npm run serve         # http://localhost:8080
npm run serve:phone   # also open to phones on the same Wi-Fi
npm run check         # accessibility and layout check, both languages, light and dark
npm run social        # remakes the link-preview image and icon
```

## Accessibility

The site is built for screen readers first and aims for WCAG 2.2 AA. It has no trackers and loads nothing from
other sites.

## Credits

Font: Atkinson Hyperlegible Next, Braille Institute, SIL Open Font License.
