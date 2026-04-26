# COMP1004 Coursework - readme.md

## HTML

### Accessibility
I achieved 100% Lighthouse accessibility score on all pages in both desktop and mobile mode.

Changes made to improve accessibility:
- Added `lang="en"` attribute to the `<html>` element on all pages (all HTML files, line 1)
- Added `aria-label` attributes to all `<nav>` elements for screen readers (all HTML files)
- Added `aria-label` attributes to all `<section>` elements (all HTML files)
- Added `aria-live="polite"` to the `#message` element so screen readers announce search results (all HTML files)
- All form inputs have associated `<label>` elements using `for` attribute matching input `id` (all HTML files)
- Added `alt` text to all images in the sidebar (all HTML files)

Screenshots below show 100% accessibility score for the 'add vehicle' page:

**Desktop mode:** [insert screenshot here]

**Mobile mode:** [insert screenshot here]

---

## CSS

### Responsive Layout
The layout changes when the page width is less than 500px using CSS media queries.

Changes made (style.css, bottom of file):
- Navigation links stack vertically instead of horizontally
- Sidebar moves below the main content
- Grid layout changes to a single column

**Screenshot of page at less than 500px width:** [insert screenshot here]

The responsive layout code is in `style.css` from line [add line number] to line [add line number].

---

## JavaScript

### Playwright Tests for Add Vehicle

Tests are located in `[your test file name].spec.js`.

#### Test 1 - Add vehicle successfully with new owner
Conditions tested:
- All vehicle fields filled in correctly (rego, make, model, colour)
- Owner name entered and Check owner clicked
- No matching owner found, New owner button clicked
- All new owner fields filled in correctly (name, address, dob, license, expire)
- Add owner clicked - expects 'Owner added successfully'
- Add vehicle clicked - expects 'Vehicle added successfully'

#### Test 2 - Missing vehicle fields
Conditions tested:
- One or more vehicle fields left empty (rego, make, model, or colour)
- Add vehicle clicked
- Expects 'Error' message in #message-vehicle

#### Test 3 - Missing owner fields
Conditions tested:
- New owner form displayed
- One or more owner fields left empty (name, address, dob, license, or expire)
- Add owner clicked
- Expects 'Error' message in #message-owner

#### Test 4 - Duplicate owner
Conditions tested:
- New owner form filled with details identical to an existing person in the database
- Add owner clicked
- Expects 'Error' message in #message-owner

#### Test 5 - Check owner button disabled when owner field empty
Conditions tested:
- Page loads with owner field empty
- Check owner button is disabled
- Text typed into owner field
- Check owner button becomes enabled

Tests are located in `[your test file name].spec.js` from line [add line number] to line [add line number].

---

## Database

The database additional work requirements are the same as JavaScript above.
The Playwright tests listed above also cover the database criteria for the Add Vehicle feature.

---

## Playwright Issues

## Playwright Issues

The 'add a vehicle' test fails on Firefox and WebKit but the 
code is working correctly. 

The reason is that Playwright runs tests across all 3 browsers 
(Chromium, Firefox, WebKit) simultaneously. All 3 browsers run 
the 'add a vehicle' test at the same time and all try to add 
the same person 'Kai' to the database. The first browser to 
complete the insert succeeds, but the other two browsers then 
find Kai already exists and correctly trigger the duplicate 
owner error check, causing those tests to fail.

This is a Playwright multi-browser concurrency issue, not a 
code issue. The duplicate owner check is working as intended. 
Evidence: when tests are run one browser at a time the test 
passes correctly.

[OR if you find any issues during testing, describe them here with screenshots and explain why you believe it is a Playwright issue rather than a code issue]#
