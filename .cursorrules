# Project Rules & Development Guidelines

This repository follows three core standards: **Ponytail**, **Modern Web Guidance**, and **Modern Tailwind CSS Standards**.

---

## 1. Ponytail Philosophy (Minimalist Senior Engineering)

> **"The best code is the code you never wrote."**

Before implementing any feature, bug fix, or refactor, always run down the **Ponytail Decision Ladder**:

1. **YAGNI (You Aren't Gonna Need It)**:
   - Question every addition. Does this problem actually exist right now?
   - Solve the immediate requirement without building speculative abstractions or future-proofing.

2. **Reuse Existing Patterns**:
   - Inspect the existing codebase first. Reuse components, layout patterns, and shared tokens before introducing new variations.

3. **Leverage Native Web & Platform Capabilities**:
   - Prefer native HTML5 elements, CSS features, and built-in React/Vite primitives over external libraries or 100+ line custom implementations.

4. **Minimal Surface Area**:
   - Keep files small, focused, and single-purpose.
   - Delete dead code immediately; never leave commented-out code or unused utilities.

5. **Guardrails**:
   - Minimalism applies to code volume, NEVER to correctness, security, accessibility (WCAG), or user experience.

---

## 2. Modern Web Guidance

1. **Modern React & TypeScript**:
   - Build accessible, semantic UI components with clean functional patterns.
   - Keep component state minimal and derived; avoid redundant `useEffect` triggers.
   - Maintain strict TypeScript type contracts across all component props and interfaces.

2. **Performance & Core Web Vitals**:
   - Target smooth 60fps animations by using hardware-accelerated CSS properties (`transform`, `opacity`, `filter`).
   - Prevent layout shifts (CLS) by giving images and icons explicit dimensions or aspect ratios.
   - Keep client bundle lightweight with zero unnecessary runtime dependencies.

3. **Accessibility (a11y)**:
   - Provide interactive elements with descriptive `aria-label`, keyboard handlers (`Enter`, `Space`), and visible focus rings.
   - Ensure color contrast ratios meet WCAG AA standards in both light and dark themes.

4. **Code Cleanliness & Repository Invariants**:
   - **Strict Invariant**: Zero code comments (`//`, `/* */`, `{/* */}`) in all source code files (`.ts`, `.tsx`, `.js`, `.jsx`). Code must be self-documenting through clean variable naming and clear interface definitions.

---

## 3. Modern Tailwind CSS Standards & Zero-Warning Classnames

All styling must use modern, official Tailwind CSS syntax to prevent compiler and editor warnings:

1. **Valid Scale Values**:
   - Use standard Tailwind shadow scales (`shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`, `shadow-2xl`). Do not use non-standard sizes like `shadow-2xs` or `shadow-xs`.
   - Use standard backdrop blur scales (`backdrop-blur-sm`, `backdrop-blur-md`, etc.). Do not use `backdrop-blur-xs`.
   - Use standard z-index classes (`z-0` to `z-50`). For values above 50, use arbitrary bracket syntax like `z-[100]`.
   - Use standard spacing and scale utilities. For custom values outside default theme scales, use bracket notation (e.g., `lg:scale-[1.08]`, `lg:mt-[4.5rem]`).

2. **Modern Utility Names & IntelliSense Compatibility**:
   - Use `grow` and `shrink` instead of `flex-grow` and `flex-shrink`.
   - Use `outline-none` for resetting element focus outlines.
   - Use `bg-gradient-to-*` for gradients to ensure universal editor IntelliSense compatibility.
   - Use `truncate` or `text-ellipsis` instead of legacy overflow naming.

3. **Modern Color & Opacity**:
   - Always use slash opacity notation (e.g., `bg-white/80`, `border-slate-200/90`, `text-slate-600/50`) rather than deprecated opacity utilities.

4. **Dark Mode & Transitions**:
   - Pair every light-mode utility with its appropriate `dark:` counterpart.
   - Include `transition-colors` or `transition-all` with appropriate duration for theme-adaptive elements.
