# JRL UI Component Standard

Status: approved visual-system direction. This specification is derived from the supplied reference image, not a request to reproduce that website.

## Design direction

JRL will use a simple, clean clinical interface with:

- restrained near-square corners;
- clear blue navigation and action states;
- red reserved for high-emphasis actions and important accents;
- white and very light neutral surfaces;
- subtle borders and minimal shadows;
- consistent component height, padding, typography, and focus behavior;
- authentic laboratory imagery rather than decorative filler.

The reference's compact geometry is retained, while its crowded navigation, small text, rigid desktop layout, and inconsistent hierarchy should not be copied.

## Geometry rules

| Element | Radius |
| --- | ---: |
| Inputs, selects, textareas, buttons | 4px |
| Cards | 6px |
| Large panels, dialogs, drawers | 8px maximum |
| Tooltips and compact menus | 4px |
| Badges/status chips | 999px only when pill geometry is meaningful |
| Circular icon controls/avatars | 50% |

- Do not invent a different radius inside individual features.
- Avoid nested rounded containers.
- A card normally has either a border or a shadow, not both heavily.
- Use square imagery when the media itself should define the edge; otherwise match its container radius.

## Typography

Use `Inter` for English and `Noto Sans Devanagari` for Nepali and Maithili.

| Style | Mobile | Desktop | Weight | Line height |
| --- | ---: | ---: | ---: | ---: |
| Display/H1 | 36px | 48px | 700 | 1.1–1.15 |
| Page title/H2 | 30px | 36px | 700 | 1.2 |
| Section title/H3 | 24px | 30px | 700 | 1.25 |
| Card title/H4 | 20px | 20px | 600–700 | 1.3 |
| Lead text | 18px | 18px | 400 | 1.6 |
| Body | 16px | 16px | 400 | 1.6 |
| Label/navigation | 14px | 14–16px | 600 | 1.4 |
| Metadata | 14px | 14px | 400 | 1.4 |

- Maintain one H1 per page.
- Do not use uppercase for long labels or paragraphs.
- Keep paragraph width near 65–75 characters.
- Never reduce normal body copy below 16px.

## Buttons

Standard button height is 44px; large primary actions may use 48px.

Variants:

- Primary: brand blue background, white text
- Secondary: white background, blue border and text
- Accent: brand red, used sparingly for a clearly prioritized action
- Ghost: transparent background for low-emphasis toolbar/navigation actions
- Destructive: semantic error color, only for destructive operations

All buttons must use consistent horizontal padding, 4px radius, visible focus, disabled state, pending state, and an accessible label. Do not place arrows in buttons. Use at most one visually dominant primary action per local section.

## Form controls

- Standard control height: 44px; textarea height is content-dependent.
- Label appears above the field; placeholders do not replace labels.
- Use a 1px neutral border and 4px radius.
- Focus uses the primary blue ring with adequate contrast.
- Error state includes an icon or message, not red color alone.
- Help and validation text use at least 14px.
- Group related fields; avoid overly long single-column forms when a safe responsive grouping improves scanning.

## Cards and panels

- Default card: white surface, 1px neutral border, 6px radius, 20–24px padding.
- Use a shadow only when elevation communicates hierarchy.
- Cards in one group use equal internal spacing and aligned actions.
- Avoid generic card grids when a list, table, or editorial layout communicates the content better.
- Do not make every section a floating card.

## Badges and status indicators

- Use badges only for status, category, availability, or concise metadata.
- Badge text is 14px and medium weight.
- Use semantic color pairs with sufficient contrast.
- Never use a colored dot without a text label.
- Avoid decorative badges that add no information.

## Header and navigation

- Use one calm utility strip only when contact/hours information is genuinely useful.
- Main navigation must remain readable and uncluttered.
- Keep important actions such as reports and booking visually distinct but not competing.
- Desktop navigation collapses to an accessible drawer on small screens.
- Sticky behavior is allowed only when it does not consume excessive mobile space.
- Logo, navigation, language selector, and primary action keep consistent alignment and height.

## Tables, lists, and data

- Tables are for comparison and structured test data, not general layout.
- Use 44px minimum row height and clear column headings.
- Provide a mobile alternative for wide tables.
- Prices align consistently and include the currency label.
- Loading, empty, error, filtered-empty, and unavailable states are designed deliberately.

## Responsive system

| Name | Minimum width |
| --- | ---: |
| `sm` | 640px |
| `md` | 768px |
| `lg` | 1024px |
| `xl` | 1280px |

- Start with the mobile layout and add complexity progressively.
- Page gutters: 16px mobile, 20px tablet, 24px desktop.
- Main content width: 1200px maximum.
- Touch targets: minimum 44×44px.
- No horizontal page scrolling.

## Motion

- Standard transition: 150–240ms.
- Motion communicates state; it is not decoration.
- Avoid large entrance animations, parallax, and constant motion.
- Respect `prefers-reduced-motion`.

## Consistency enforcement

- Components consume centralized tokens; feature code must not redefine colors, radii, typography, or shadows.
- New visual variants require a reusable component API or documented design-system change.
- No arbitrary Tailwind values for normal component geometry.
- Shared components receive accessibility, responsive, interaction, and visual regression tests.
- A design-system review is required before merging a new shared component.
