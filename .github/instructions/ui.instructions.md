---
applyTo: "app/**,components/**"
---

# UI implementation

Build all application UI with shadcn/ui. Prefer an existing component or a composition of shadcn/ui components over custom UI components or hand-built controls. Create a custom component only when the required behavior cannot reasonably be achieved by composing available shadcn/ui components; even then, reuse shadcn/ui primitives within it.

Before changing UI, read the current shadcn skill at `.agents/skills/shadcn/SKILL.md` and the relevant rules it links. Follow its current guidance rather than assuming an API from memory.

- Check `components/ui/` for installed components first. Search the shadcn registry before implementing a new UI pattern; use `npx shadcn@latest search @shadcn -q "<need>"`. Run `npx shadcn@latest docs <component>` and read the returned documentation before using or changing a component.
- Add missing components with `npx shadcn@latest add <component>`; do not copy their source manually. Review the generated files. For an installed component, preview updates with `--dry-run` and `--diff`, and do not overwrite local changes without approval.
- Follow `components.json`: this app uses the `base-nova` style, Base UI primitives (not Radix), React Server Components, Lucide icons, and the `@/components/ui` alias. Use Base UI's `render` API instead of Radix's `asChild`; use `"use client"` only where interactivity requires it.
- Compose shadcn/ui components for forms, buttons, cards, menus, dialogs, tables, feedback, and empty states instead of building equivalents from styled HTML. Use built-in variants and sizes before custom styles. Keep accessible component structure, including titles for dialogs and grouped menu/select items.
- Use semantic theme tokens rather than hard-coded colors, and use `className` primarily for layout rather than overriding component styles. Keep theme variables in `app/globals.css`; follow the skill's styling, composition, forms, and icon rules.
- If a custom component is unavoidable, keep it outside `components/ui/`, explain why the available shadcn/ui components cannot cover the need, and keep it as small as possible.
