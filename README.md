# GastrOptim · Coded component library (excerpt)

A static showcase of the GastrOptim design system: design tokens as CSS custom properties, core components with their states, and four screens of the web platform built from them.

Plain HTML, CSS and small JavaScript files. No framework, build step or JavaScript package dependencies. Inter is requested from Google Fonts; system fonts are used when it is unavailable.

This is a portfolio excerpt supplied for the IPTC proposal. The four GastrOptim screens demonstrate reuse of the library; they are not the proposed IPTC website or a working clinical application.

## Structure

```
index.html          Library: tokens, components with usage notes and markup, screens, accessibility
dashboard.html      Screen: Dashboard
patients.html       Screen: Patient list (status chips and search filter the list)
patient.html        Screen: Patient card
statistics.html     Screen: Statistics
css/tokens.css      Design tokens (Root → Theme → Mapped), light and inverted themes
css/components.css  All components
css/icons.css       Named decorative SVG masks, imported by components.css
css/showcase.css    Layout of the library page only
css/screens.css     Shared frame of the four example screens
js/components.js    Reusable keyboard selection, tabs and explicitly opted-in chip groups
js/demo.js          Showcase theme switch and screen-specific sample interactions
img/                Logo mark and screen previews
.nojekyll           Tells GitHub Pages to serve files as they are
.editorconfig       Four-space indentation and UTF-8/LF source conventions
.prettierrc.json    Optional formatter settings; no runtime or build dependency
```

## Publish on GitHub Pages

1. Create a repository, for example `gastroptim-component-library`.
2. Upload the contents of this folder to the root of the `main` branch (including `.nojekyll`).
3. Settings → Pages → Build and deployment → Source: “Deploy from a branch”, Branch: `main`, folder `/ (root)` → Save.
4. Wait for the Pages deployment to succeed, then open the deployment URL shown by GitHub.

To check locally before publishing: open `index.html` in a browser, or run `python3 -m http.server` in this folder and open http://localhost:8000.

## Notes

- Fonts: Inter, loaded from Google Fonts in `css/components.css`.
- All patient names and figures are sample data.
- Links between pages are relative, so the site works from any sub-path.

## Demonstrated behavior

- The library documents nine groups: buttons, status badges, form controls, search and filters, alerts, cards and metrics, tables, report progress, and navigation.
- Segmented controls and tabs support arrow keys, Home and End. Tabs control associated panels; all panels remain readable when JavaScript is disabled.
- The patient list filters the twelve supplied sample cards by name/date/status, doctor, status chip and sample period. Sorting and pagination operate on the filtered records; there are six records per page when JavaScript is enabled.
- Dates use a fixed sample reference of 7 April 2025. “Custom” displays the supplied 1–7 April sample range; it does not open a date picker.
- The statistics period control demonstrates selection and sample period labels. Charts and metrics are fixed examples and are not recalculated.
- “Sample details” links open the same representative record, Nicolas Cugnot. They do not load a separate record for every card.
- Save, export, download, account and other product actions do not persist data, generate documents or contact a service. Demo feedback explains this limitation.

## Component use

Load `css/tokens.css`, then `css/components.css`. Copy the semantic component markup and use `js/components.js` only when keyboard selection or tab behavior is needed. The library page includes usage notes, variants and HTML examples for each component group.

Keep `css/icons.css` alongside `css/components.css`, which imports it. Icons use decorative spans such as `<span class="go-icon go-icon--check" aria-hidden="true"></span>`. The default size is 20px; `go-icon--14`, `go-icon--16` and `go-icon--18` provide the other demonstrated sizes. Each SVG geometry is stored once as a mask data URL in the stylesheet, keeping it out of HTML while preserving `currentColor` and direct-file preview. Icon-only controls still need their own accessible text or label.

`js/demo.js`, `css/showcase.css` and `css/screens.css` belong to this demonstration; they are not required by an individual reusable component. Screen mock actions are explicitly enabled with `data-demo-actions`. Standalone chip examples use `data-chip-group` on their parent container.

The three token layers are raw palette → theme roles → mapped component roles. Component color rules read mapped roles. Edit `css/tokens.css` directly; this excerpt does not include a JSON export or an automated token generator.

HTML, CSS and JavaScript use four spaces. CSS rules are expanded for source review. The editor and optional formatter settings record these conventions; no formatter installation is needed to open or publish the demo.

HTML formatting keeps closing tags intact. Short `prettier-ignore` fragments preserve meaningful inline spacing in the split-color wordmark, code punctuation and the patient's date/age label.

Select menus use a CSS-only native picker enhancement (`appearance: base-select` and `::picker(select)`) in supporting browsers. The open menu uses the component tokens for spacing, color, radius and shadow; labels, native form values, keyboard behavior and no-JavaScript use are preserved. Browsers without these CSS features retain their ordinary native menu. Support is feature-detected; a uniformly styled menu is not promised across every browser. Reference: [MDN customizable select](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Customizable_select).

## Accessibility and verification limits

The demo includes semantic controls, labeled fields, linked error descriptions, tab panels, visible keyboard focus, reduced-motion support and text labels alongside status colors. Primary, AI and destructive button text/background pairs have been checked for a minimum 4.5:1 contrast ratio. This is not a full WCAG 2.2 AA conformance assessment.

Review checks cover all five HTML pages at 1440, 390 and 320 CSS pixels, local image loading, JavaScript errors, ID references, the demonstrated list/tab interactions and content readability without JavaScript. External Google Fonts availability, production deployment, screen-reader compatibility and visual matching against the original Figma file are not established by these checks.

To inspect manually: open the library, switch its theme, navigate the tabs with the keyboard, open the patient list, combine filters, move between pages, and try a search with no matches. Disable JavaScript to check that sample records and documentation remain readable.
