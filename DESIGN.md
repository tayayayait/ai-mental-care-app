# Design System: ai mental care app

## 1. Visual Theme & Atmosphere

Modern Minimalist and Glassmorphism. The interface feels airy, calming, and deeply comforting. It uses transparent glass textures (`backdrop-blur`) for card UIs, creating a layered depth that feels sophisticated yet accessible. A highly organized grid system provides psychological stability and reduces cognitive load. Mobile-first design focusing on one-handed usage with bottom navigation.

## 2. Color Palette & Roles

- **Deep Midnight** (`#2C3E50`): Primary text, strong headings, and primary active states. Represents trust, depth, and security.
- **Soft Mint** (`#E0F2F1`): Background washes, secondary card surfaces, and subtle highlights. Represents purification, vitality, and freshness.
- **Warm Coral** (`#FF8A65`): Accent color for primary buttons, important interactive elements, and character (Lato/Hodam) highlights. Represents energy, warmth, and life.
- **Glass White** (`rgba(255, 255, 255, 0.7)`): Surface color for glassmorphism cards.
- **Ghost White** (`#F8FAFC`): Main app background.

## 3. Typography Rules

- Modern, clean Sans-serif (e.g., Inter or Pretendard).
- Generous line-height for readability.
- Headings are Medium or SemiBold to anchor the visual hierarchy without feeling aggressive.

## 4. Component Stylings

- **Buttons:** Pill-shaped (fully rounded). Primary buttons use Warm Coral (`#FF8A65`) with a soft glow shadow.
- **Cards/Containers:** Glassmorphism style. Semi-transparent white background (`bg-white/70`), subtle white borders (`border-white/50`), backdrop blur (`backdrop-blur-md`), and generously rounded corners (`rounded-2xl` or `rounded-3xl`). Whisper-soft diffused shadows (`shadow-sm` or `shadow-md`).
- **Inputs/Forms:** Soft pill shapes or generously rounded rectangles with subtle inner shadows or very light grayish-mint backgrounds.
- **Navigation (TabBar/AppBar):** Floating bottom glassmorphism bar, fixed to the bottom, highly accessible for one-handed use.

## 5. Layout Principles

- Mobile-first approach strictly adhered with max-width standard constraints.
- Generous whitespace (`gap-4`, `p-4` or `p-6`) to reduce visual clutter and provide "breathing room".
- Top section often dedicated to summary cards or gentle greetings.
