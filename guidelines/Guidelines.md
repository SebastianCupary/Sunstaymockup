# SunStay – Figma AI Guidelines

SunStay is a hotel management system for **Hotel Tropical Sun**.  
The product is a **management panel**, not a guest-facing booking website.

The interface must support hotel staff in daily operations such as:
- reservations
- guest management
- room control
- billing
- inventory by area
- staff control
- common area reservations
- reporting and dashboard monitoring

The visual style must feel **professional, organized, modern, clear, and operational**.
Do not design it like a travel marketplace or public booking platform.

---

# General guidelines

- Design for a **hotel operations dashboard**, not for final customers or guests.
- Prioritize **clarity, speed, and control of information** over decorative visuals.
- Use **structured layouts** with clear hierarchy and predictable navigation.
- Prefer **responsive layouts** based on auto layout, grids, and reusable components.
- Avoid unnecessary visual noise, excessive shadows, and decorative illustrations.
- The interface should feel reliable and administrative, with a modern but practical style.
- Every screen must help users complete tasks quickly with minimal confusion.
- Focus on **readability, traceability, status visibility, and operational control**.
- Use modular design patterns so the product can grow without losing consistency.
- Keep screens clean, aligned, and information-dense without looking saturated.

---

# Product context

SunStay is used by these internal actors:
- Receptionist
- Administrator
- Inventory manager
- Management / executive users

Guests do **not** interact directly with the system.

The system must support these main modules:
- Dashboard
- Reservations
- Guests
- Rooms
- Billing
- Inventory by area
- Staff control
- Common areas
- Reports

---

# Layout guidelines

- Use a **desktop-first layout** as the primary design approach.
- Main application structure:
  - left sidebar navigation
  - top header bar
  - main content area
- Prefer a **12-column grid** for desktop screens.
- Use generous whitespace to separate sections, but do not waste vertical space.
- Keep page headers consistent:
  - page title
  - short context or breadcrumb
  - primary action on the right when needed
- Use cards, tables, filters, and summaries in a balanced way.
- Use clear section grouping for operational tasks.
- Avoid long single-column pages when the content can be grouped in panels or cards.

---

# Navigation guidelines

- Use a persistent **sidebar** for primary modules.
- Keep sidebar labels explicit and operational:
  - Dashboard
  - Reservas
  - Huéspedes
  - Habitaciones
  - Facturación
  - Inventario
  - Personal
  - Áreas comunes
  - Reportes
- Use icons only as support, never as the only navigation cue.
- The current active module must always be visually clear.
- Secondary navigation should appear inside each module when needed.
- Avoid deep navigation levels. Keep the structure simple and predictable.

---

# Design system guidelines

## Visual tone

- Professional
- Clean
- Operational
- Trustworthy
- Structured
- Modern but not futuristic
- Suitable for a hotel administration context

## Color

- Use a calm and professional palette.
- The main color should communicate trust, order, and control.
- Use a restrained accent color for primary actions and highlights.
- Use semantic colors for status:
  - success
  - warning
  - error
  - info
- Do not use overly saturated gradients or bright tourism-style colors.
- Reserve high contrast colors for important actions, alerts, and active states.

## Typography

- Use a clean sans-serif typeface.
- Base font size: **14px**
- Use strong hierarchy:
  - Page title: 24–28px
  - Section title: 18–20px
  - Card title: 16px
  - Body text: 14px
  - Helper text / metadata: 12px
- Prioritize readability in data-heavy screens.
- Avoid overly light font weights for important information.

## Spacing

- Use an **8px spacing system**
- Common spacing values:
  - 4
  - 8
  - 12
  - 16
  - 24
  - 32
- Use consistent internal padding in cards, tables, filters, and forms.
- Keep margins and spacing visually balanced across all screens.

## Shape and elevation

- Use soft radius values:
  - cards: 12px
  - inputs: 10px
  - buttons: 10px
  - modals: 16px
- Use subtle elevation only where needed.
- Avoid heavy shadows and overly layered interfaces.

---

# Dashboard guidelines

The dashboard must be designed for **management and operational monitoring**.

## Dashboard goals

- Give a quick overview of hotel performance and daily operation
- Help identify urgent tasks and operational bottlenecks
- Support decision-making
- Show actionable information, not only decorative metrics

## Dashboard content

Use a combination of:
- KPI cards
- status summaries
- charts
- tables
- operational alerts
- upcoming activities

Recommended dashboard blocks:
- active reservations
- today’s check-ins
- today’s check-outs
- available rooms
- occupied rooms
- pending payments
- common area bookings
- low stock alerts
- staff activity overview
- monthly performance indicators

## Dashboard behavior

- Important alerts must appear higher in the visual hierarchy.
- KPIs should be brief and scannable.
- Charts should be simple and easy to interpret.
- Avoid too many chart types on the same screen.
- Pair metrics with context whenever possible.
- Show trend or comparison only when useful.

---

# Table guidelines

Tables are essential in SunStay and must be treated as a core pattern.

## Usage

Use tables for:
- reservations
- guests
- room management
- billing records
- inventory movements
- staff records
- area bookings

## Rules

- Tables must support scanning and operational work.
- Use compact but readable row height.
- Always include clear column labels.
- Use status badges where relevant.
- Include row actions in a predictable place.
- Use filters above the table, not inside every row.
- Prioritize the most important columns first.
- Use pagination or controlled infinite lists when needed.
- Empty states must clearly explain what can be done next.

## Recommended table actions

- view
- edit
- confirm
- cancel
- assign
- check-in
- check-out
- download
- print

---

# Form guidelines

Forms must feel efficient and operational.

## Rules

- Group fields by meaning.
- Use labels above inputs.
- Mark required fields clearly.
- Avoid overly long forms on a single screen when sections can be grouped.
- Use helper text only when necessary.
- Use date pickers, selectors, and masked inputs when appropriate.
- Validation messages must be direct and easy to understand.
- Primary action should appear clearly at the end or top-right depending on context.

## Common forms in SunStay

- create reservation
- register guest
- assign room
- issue invoice
- add inventory item
- register inventory movement
- create staff record
- reserve common area

---

# Status and badge guidelines

Use badges consistently across the platform.

## Reservation status
Examples:
- Pending
- Confirmed
- Cancelled
- Checked-in
- Checked-out

## Room status
Examples:
- Available
- Occupied
- Cleaning
- Maintenance
- Reserved

## Payment status
Examples:
- Pending
- Paid
- Partial
- Overdue

## Inventory status
Examples:
- Normal
- Low stock
- Out of stock

## Rules
- Status colors must remain consistent across all modules.
- Never use status only by color; always include text.
- Badges should be compact and easy to scan in tables and cards.

---

# Card guidelines

Use cards for grouped information, not for decoration.

## Card use cases

- KPI summaries
- room overview
- guest summary
- billing summary
- inventory alerts
- dashboard panels
- common area booking overview

## Rules

- Cards must contain only related information.
- Avoid overcrowding cards with too many actions.
- Keep card headers concise.
- Use one visual priority per card.

---

# Modal and drawer guidelines

- Use modals for short, focused actions.
- Use drawers for detail views or quick editing when context should remain visible.
- Avoid long complex workflows inside modals.
- Confirmation dialogs must be clear and short.
- Destructive actions must require confirmation.

---

# Search, filters, and actions

Search and filtering are critical for hotel operations.

## Rules

- Place search and filters above tables and lists.
- Common filters should be visible by default.
- Advanced filters can be collapsible.
- Use filters that reflect operational needs:
  - date
  - reservation status
  - room status
  - guest name
  - payment status
  - inventory area
  - stock level
  - staff role
- Primary actions should always be easy to find.

---

# Module-specific guidelines

## Reservations
- Prioritize reservation status, dates, guest, room, and payment condition.
- Make actions like confirm, modify, cancel, assign room, and check-in easy to access.
- Show timeline or date context clearly.

## Guests
- Show identity, contact data, reservation history, current stay, and billing relation.
- Keep guest profile readable and structured.

## Rooms
- Use a visual structure that makes room availability easy to scan.
- Room status should always be immediately visible.

## Billing
- Focus on clarity of charges, payment method, payment status, and totals.
- Avoid clutter in invoice detail screens.

## Inventory by area
- Differentiate clearly between areas:
  - breakfast
  - pool
  - room supplies
  - cleaning products
- Emphasize stock levels, movements, and low-stock alerts.

## Staff control
- Organize staff records by role, shift, and operational status.
- Support quick review of assignments or availability.

## Common areas
- Treat common areas like manageable resources.
- Show availability, schedule, capacity, and reservation state clearly.

## Reports
- Reports must feel executive and operational at the same time.
- Prioritize clarity over visual complexity.
- Combine charts with summary metrics and filters.

---

# Accessibility guidelines

- Ensure strong color contrast.
- Do not rely only on color to convey meaning.
- Use readable font sizes and spacing.
- Interactive elements must have clear states:
  - default
  - hover
  - active
  - disabled
  - focus
- Use clear labels and understandable error messages.

---

# Content guidelines

- Use concise, direct language.
- Prefer operational labels over marketing labels.
- Avoid ambiguous wording.
- Titles, labels, and actions should reflect hotel operations clearly.
- Use consistent terminology across the product.

Preferred terminology examples:
- Reserva
- Huésped
- Habitación
- Factura
- Inventario
- Movimiento
- Personal
- Área común
- Reporte

---

# Responsive behavior

- Primary target: desktop admin panel
- Secondary target: tablet support
- Mobile should not be the primary design focus for the management panel
- On smaller widths:
  - collapse sidebar if needed
  - stack filters intelligently
  - keep tables usable with horizontal scroll only when necessary

---

# What to avoid

- Do not design this as a guest-facing travel website
- Do not overuse large hero banners
- Do not prioritize visual marketing over operational clarity
- Do not use playful or informal UI patterns
- Do not overload the dashboard with too many chart types
- Do not use floating action buttons as a primary interaction model
- Do not hide critical actions inside hard-to-find menus
- Do not use decorative components without operational value

---

# Final generation principles

When generating screens for SunStay:
- prioritize operational clarity
- keep the interface modular and scalable
- reflect real hotel workflows
- support administrative control and monitoring
- make data easy to scan, compare, and act on
- maintain a consistent, professional, hotel-management-oriented UI