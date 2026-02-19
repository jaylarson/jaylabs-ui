# Changelog

All notable changes to `@jaylabs/ui` will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.1.0] - 2026-02-19

### Added

**Core Form Components**
- `Button` — 5 variants (primary, secondary, outline, ghost, gradient), 3 sizes, loading spinner, icon slots
- `Input` — text input with label, error/helper text, left/right icons
- `Select` — native dropdown with custom chevron, option groups
- `Textarea` — multiline input with configurable resize behavior
- `Checkbox` — tri-state support (checked, unchecked, indeterminate)
- `Radio` / `RadioGroup` — radio buttons with group management
- `Toggle` — switch toggle with accessible `role="switch"`
- `DatePicker` — calendar dropdown with month navigation, min/max date constraints, today shortcut

**Layout & Data Display**
- `Card` — 4 variants with `CardHeader`, `CardBody`, `CardFooter` sub-components
- `Tabs` / `TabPanel` — 3 styles (default, pills, underline), badges, disabled tabs
- `Avatar` — image with fallback initials, status indicator
- `Badge` — 7 variants with optional dot mode
- `Tooltip` — 4 positions with configurable delay

**Navigation**
- `Navbar` / `NavbarItem` — 4 variants (default, gradient, transparent, dark), sticky positioning
- `Sidebar` / `SidebarItem` / `SidebarSection` — collapsible, 3 variants, item badges
- `Breadcrumbs` — custom separators, icon support, 3 sizes

**Feedback**
- `Alert` — 4 severity levels with default icons, dismissible
- `Modal` — 5 sizes including fullscreen, overlay/escape close, scroll lock

**Domain-Specific Cards**
- `EnvelopeCard` — email card for MightyMailer with 6 statuses and expandable body
- `TaskCard` — gamified task card for DopeDash with XP, priority, streaks
- `InventoryCard` — item card for OrganizedMe with image, location, condition
- `CallerCard` — caller info card for CallerIQ with risk score and caller types

**Design System**
- Complete Soft Metallic color palette (CSS variables + TypeScript exports)
- Spacing scale (xs through 3xl)
- Typography tokens (Avenir Next, 8 font sizes, 4 weights)
- Shadow system including metallic shadow
- Transition tokens (fast, normal, slow)
- Border radius tokens
- Gradient utilities (`.gradient-primary`, `.gradient-text`, `.metallic-overlay`)

**Infrastructure**
- Rollup build outputting CJS + ESM + bundled CSS + TypeScript declarations
- Peer dependency on React 18
- Single runtime dependency (`clsx`)
- CSS custom properties for full theming control
