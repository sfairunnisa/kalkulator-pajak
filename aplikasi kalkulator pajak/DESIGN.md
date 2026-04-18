# Design System Specification: The Civic Nexus

## 1. Overview & Creative North Star
The design system is anchored by a Creative North Star we define as **"Frictionless Authority."** 

While inspired by the high-velocity utility of regional super-apps, this system must transcend the typical "commercial" aesthetic to establish deep trust for the citizens of Paser Regency. We are moving away from the rigid, boxed-in layouts of legacy government portals. Instead, we employ **Organic Editorialism**: a layout philosophy that uses intentional white space, asymmetrical service groupings, and sophisticated tonal layering to make tax services feel like a premium concierge experience rather than a bureaucratic chore.

This system breaks the "template" look by treating the screen as an infinite canvas where elements breathe, overlap slightly to indicate flow, and use high-contrast typography scales to guide the eye toward action.

---

## 2. Colors & Surface Architecture
The color palette balances the vibrant energy of `primary_container` (#00AA13) with the professional weight of `primary` (#006E08).

### The "No-Line" Rule
To achieve a high-end feel, **1px solid borders are strictly prohibited for sectioning.** Boundaries must be defined through background color shifts. For instance, a `surface_container_lowest` card should sit atop a `surface_container_low` section. This creates a soft, modern boundary that feels integrated into the environment.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers:
*   **Base Layer:** `surface` (#F3FCEB) acts as the primary canvas.
*   **Sectioning:** Use `surface_container_low` (#EEF7E5) for large grouping areas.
*   **Actionable Content:** Use `surface_container_lowest` (#FFFFFF) for the highest prominence cards.
*   **Nesting:** When placing an input field inside a card, the input should use `surface_container_high` (#E2EBDA) to create a "recessed" feel without needing a heavy stroke.

### The "Glass & Gradient" Rule
Floating navigation bars or top headers should utilize **Glassmorphism**. Use a semi-transparent `surface` color with a `backdrop-filter: blur(20px)`. This allows the vibrant brand colors to bleed through as the user scrolls, maintaining a sense of depth.

### Signature Textures
Main CTAs and Hero backgrounds should not be flat. Use a subtle linear gradient (135° angle) from `primary` (#006E08) to `primary_container` (#00AA13). This provides a "visual soul"—a slight shimmer that conveys modern polish.

---

## 3. Typography
We utilize **Plus Jakarta Sans** for its contemporary, approachable, yet geometric structure.

*   **Editorial Impact:** Use `display-lg` for welcome messages or total tax balances. This oversized scale establishes authority immediately.
*   **Information Density:** Use `title-sm` for service labels within the grid. The tight tracking and medium weight ensure readability even at small scales.
*   **Data Clarity:** All tax figures and numerical values should use `headline-sm` to ensure they are the most legible elements on the page.
*   **The Hierarchy Goal:** By pairing a bold `display-md` headline with a light `body-md` description, we create a rhythmic "Stop and Read" pattern that prevents the user from feeling overwhelmed by technical data.

---

## 4. Elevation & Depth
In this system, depth is a functional tool, not a decoration.

### The Layering Principle
Achieve hierarchy through **Tonal Layering**. Place `surface_container_lowest` elements on `surface_container_low` backgrounds. This creates a "soft lift" that mimics fine paper stacked on a desk.

### Ambient Shadows
Shadows are reserved for elements that physically float over the UI (e.g., Bottom Sheets, Modals, or FABs). 
*   **Specs:** Blur: 24px | Spread: -4px | Opacity: 6% | Color: `on_surface` (#161E13).
*   **Note:** Never use pure black for shadows. Always tint the shadow with the `on_surface` color to mimic natural ambient light.

### The "Ghost Border" Fallback
If a container requires a border for accessibility (e.g., high-contrast mode), use a **Ghost Border**. Apply the `outline_variant` token at **15% opacity**. It should be felt, not seen.

---

## 5. Components

### Service Grid & Icons
The super-app grid should not be a perfect square. Use `roundedness-xl` (1.5rem) for icon containers. Icons should be housed in `primary_container` with `on_primary_container` glyphs. Arrange them in a clean grid, but use asymmetrical "Hero Services" (larger icons) for the most common tax actions (e.g., "Pay PBB").

### Buttons
*   **Primary:** `primary` background with `on_primary` text. Use `roundedness-full` for a friendly, modern "pill" shape.
*   **Secondary:** `secondary_container` background. No border.
*   **Tertiary:** No background. Use `primary` text weight `600`.

### Input Fields
Government forms are often tedious; our inputs must be "inviting."
*   **Shape:** `roundedness-md`.
*   **Fill:** `surface_container_high`.
*   **Active State:** Transition the background to `surface_container_lowest` and apply a 2px `primary` "Ghost Border" (20% opacity).

### Cards & Lists
**Strict Rule: No divider lines.** 
*   Separate list items using `1.5rem` of vertical whitespace.
*   For grouped data, use alternating background tints (`surface_container_low` vs `surface_container_highest`) to delineate rows without "slicing" the UI with lines.

### Tax Progress Tracker
A custom component for government transparency. Use a thick `8px` bar with `roundedness-full`. Completed stages use the `primary` to `primary_container` gradient; pending stages use `surface_container_highest`.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme white space (vertical padding) to separate unrelated tax categories.
*   **Do** use `surface_tint` at 5% opacity for large background sections to give the "white" space a sophisticated, branded warmth.
*   **Do** prioritize the `primary_fixed` color for "Success" states—it is more vibrant and celebratory.

### Don't
*   **Don't** use "Drop Shadows" on standard cards. Use tonal background shifts instead.
*   **Don't** use 100% black (#000000) for text. Always use `on_surface` (#161E13) for a softer, premium reading experience.
*   **Don't** cram more than 8 service icons into a single view. Use a "See All" secondary action to maintain a clean, editorial layout.
*   **Don't** use sharp corners. Every element, including progress bars and input fields, must follow the `roundedness` scale to maintain a "friendly authority."