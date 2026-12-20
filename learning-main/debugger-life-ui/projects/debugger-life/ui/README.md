# @debugger-life/ui

My own Angular component library (design system), built as a learning and portfolio project.

> This is my first component library. This README explains **what** each part is, **why** it exists and **how** it was created, in simple terms, so anyone (including future me) can understand the project.

---

## 1. What is this project?

A **component library** is a set of reusable UI pieces (button, dialog, toast, input and so on) that other Angular apps can **install and use**, like:

```bash
npm install @debugger-life/ui
```

```html
<button dl-button>Save</button>
```

It works like Angular Material (`mat-button`), PrimeNG (`p-button`) or a company internal UI library.

### App vs. library: what's the difference?

| Normal Angular app                           | Component library (this project)                      |
| -------------------------------------------- | ----------------------------------------------------- |
| Created with `ng new my-app`                 | Created with `ng generate library`                    |
| Has `main.ts`, `index.html`, `app.component` | Has **none** of these                                 |
| Runs in the browser with `ng serve`          | Does **not** run on its own; other apps **import** it |
| Final output: a website                      | Final output: an **npm package** in `dist/`           |

Since a library can't run on its own, we use **Storybook** to see and test the components in the browser (see section 4).

---

## 2. Tech stack (and why)

| Part            | Tech                                             | Why                                                                            |
| --------------- | ------------------------------------------------ | ------------------------------------------------------------------------------ |
| Framework       | **Angular 21** (standalone components + signals) | Modern Angular, no NgModules needed                                            |
| Library build   | **ng-packagr** (via Angular CLI)                 | The official tool that packages Angular libraries for npm                      |
| Behavior        | **Angular CDK** (`@angular/cdk`)                 | Gives behavior (overlays, focus trap, accessibility) **without** any styles    |
| Styling         | **SCSS + CSS variables** (design tokens)         | Full control over the look; easy theming (light/dark, brand colors)            |
| Docs / showcase | **Storybook**                                    | Shows each component and its variants on its own; also the live portfolio site |
| Testing         | **Vitest**                                       | Modern and fast; works almost the same as Jest (`describe`, `it`, `expect`)    |

### What is Angular CDK? (simple version)

**CDK = Component Dev Kit**, made by the Angular team. Angular Material is built in two layers:

```
Angular Material  = looks (styles, colors, Material Design)
        ↑ built on top of
Angular CDK       = behavior only (no styles)
```

- **CDK** = the brain (behavior). **My SCSS** = the skin (looks).
- **Angular Material** = brain + Google's skin. You can theme it, but it will always look like Material.

Example: a **dialog** has to open on top of everything, darken the background, close on `Esc`, keep the `Tab` key inside it and send focus back afterwards. The CDK `Overlay` and `FocusTrap` handle all of that, so I only write the design.

Useful CDK pieces:

| CDK feature                           | Used for                                         |
| ------------------------------------- | ------------------------------------------------ |
| `Overlay`                             | Dialog, toast, tooltip, dropdown                 |
| `A11y` (`FocusTrap`, `LiveAnnouncer`) | Accessibility and keyboard focus                 |
| `Portal`                              | Rendering a component somewhere else in the page |
| `DragDrop`                            | Drag-and-drop lists                              |
| `Clipboard`                           | Copy-to-clipboard                                |
| `Layout` (`BreakpointObserver`)       | Responsive checks                                |

---

## 3. How this project was created (step by step)

Environment at the time: Angular CLI 21.2, Node 24, npm 11, macOS.

### Step 1: Create an empty workspace (no app)

```bash
ng new debugger-life-ui --no-create-application --skip-git --package-manager npm --defaults
```

| Flag                      | Meaning                                                                        |
| ------------------------- | ------------------------------------------------------------------------------ |
| `debugger-life-ui`        | Folder / workspace name                                                        |
| `--no-create-application` | Don't create a normal app. I only want an empty workspace to hold the library. |
| `--skip-git`              | Don't create a new git repo (the parent `learning` folder already has one)     |
| `--package-manager npm`   | Use npm                                                                        |
| `--defaults`              | Accept default answers, no questions asked                                     |

**What it created:** only shared config: `angular.json`, `package.json`, `tsconfig.json`, `.editorconfig`, `.prettierrc`, `.gitignore` and `.vscode/`.

### Step 2: Generate the library inside the workspace

```bash
cd debugger-life-ui
ng generate library @debugger-life/ui --prefix dl
```

| Part                | Meaning                                                                                  |
| ------------------- | ---------------------------------------------------------------------------------------- |
| `@debugger-life/ui` | Package name. `@debugger-life` is the **scope** (my nickname) and `ui` is the package.   |
| `--prefix dl`       | Every component selector starts with `dl-`, e.g. `dl-button` (like `mat-` in Material)   |

**What it created:** the `projects/debugger-life/ui/` folder (explained in section 5).

### Step 3: Install Angular CDK

```bash
npm install @angular/cdk@^21.2.0
```

This only adds the package (the version matches Angular 21). No new files are created.

### Step 4: Add Storybook

```bash
npx storybook@latest init --yes --no-dev
```

| Flag       | Meaning                                      |
| ---------- | -------------------------------------------- |
| `--yes`    | Accept defaults automatically                |
| `--no-dev` | Don't start Storybook right after installing |

**What it created:** the `.storybook/` config folder, demo stories in `src/stories/`, the `storybook` scripts in `package.json`, and Storybook entries in `angular.json`. It also created AI-helper files in the parent folder (see section 6).

### Step 5: Check that everything works

```bash
npx ng build                 # build the library into dist/
npx ng test --watch=false    # run the Vitest tests once
```

---

## 4. Everyday commands

Run these from the `debugger-life-ui/` folder:

| Command                                                            | What it does                                                    |
| ------------------------------------------------------------------ | --------------------------------------------------------------- |
| `npm run storybook`                                                | Opens Storybook in the browser to see and develop components    |
| `npm run build-storybook`                                          | Builds Storybook as a static website (to deploy as a portfolio) |
| `npx ng build`                                                     | Builds the library into `dist/debugger-life/ui/`                |
| `npx ng test`                                                      | Runs unit tests with Vitest (watch mode)                        |
| `npx ng test --watch=false`                                        | Runs the tests once                                             |
| `npx ng generate component lib/button --project @debugger-life/ui` | Creates a new component in the library                          |

---

## 5. Folder structure explained

```
debugger-life-ui/                    ← WORKSPACE (shared config + node_modules)
├── angular.json                     ← lists all projects + their build/test/storybook commands
├── package.json                     ← tools I use while DEVELOPING (CLI, Storybook, Vitest...)
├── tsconfig.json                    ← shared TypeScript settings
├── dist/                            ← build output (created by `ng build`, not committed)
└── projects/
    └── debugger-life/ui/            ← THE LIBRARY
        ├── .storybook/              ← Storybook config
        │   ├── main.ts              ← where to find stories + which add-ons to use
        │   ├── preview.ts           ← global settings for every story (global styles etc.)
        │   ├── tsconfig.json        ← TypeScript settings for Storybook
        │   └── typings.d.ts         ← type helpers for Storybook
        ├── ng-package.json          ← tells ng-packagr how to build the library
        ├── package.json             ← the package USERS install from npm (name, version, peerDeps)
        ├── tsconfig.lib.json        ← TS settings for building (development)
        ├── tsconfig.lib.prod.json   ← TS settings for building (production)
        ├── tsconfig.spec.json       ← TS settings for tests
        ├── vitest.config.ts         ← Vitest config
        ├── README.md                ← this file
        └── src/
            ├── public-api.ts        ← the "front door": only what's exported here can be imported by users
            ├── lib/                 ← MY COMPONENTS GO HERE (one folder per component)
            │   ├── button/
            │   │   ├── button.ts          ← the component (inputs, template, host bindings)
            │   │   ├── button.scss        ← its styles (uses only design tokens)
            │   │   └── button.stories.ts  ← its Storybook stories (+ play tests)
            │   ├── icon/
            │   │   ├── icons.ts           ← built-in icon set (name → SVG path)
            │   │   ├── icon-registry.ts   ← service that stores icons; apps can register their own
            │   │   ├── icon.ts            ← the <dl-icon> component
            │   │   ├── icon.scss          ← sizes + spin animation
            │   │   └── icon.stories.ts    ← stories: sizes, spin, gallery, inside buttons
            │   ├── input/
            │   │   ├── input.ts           ← <dl-input> + ControlValueAccessor (works with Angular forms)
            │   │   ├── input.scss         ← label, field, hint/error styles
            │   │   └── input.stories.ts   ← stories incl. Reactive Forms + validation
            │   └── checkbox/
            │       ├── checkbox.ts        ← <dl-checkbox> + ControlValueAccessor (value = true/false)
            │       ├── checkbox.scss      ← hidden native checkbox + custom drawn box
            │       └── checkbox.stories.ts ← click, label click, keyboard, requiredTrue
            ├── styles/
            │   ├── _tokens.scss     ← design tokens (all CSS variables: colors, spacing, radius...)
            │   └── index.scss       ← entry style file that apps import (loads the tokens)
            └── docs/
                └── design-tokens.mdx ← Storybook docs page showing all tokens visually
```

> The Storybook demo files (`src/stories/`) and Angular's placeholder component (`src/lib/ui.ts`) were deleted after learning from them.

### Why two `package.json` files?

| File                                     | For whom                         | Contains                                                 |
| ---------------------------------------- | -------------------------------- | -------------------------------------------------------- |
| `debugger-life-ui/package.json` (root)   | **Me**, while developing         | Angular CLI, Storybook, Vitest, ng-packagr...            |
| `projects/debugger-life/ui/package.json` | **Users** who install my library | Library name, version, `peerDependencies` (e.g. Angular) |

### Why is `public-api.ts` important?

Users can only import what is exported from this file:

```ts
// public-api.ts
export * from './lib/button/button'; // users can now: import { Button } from '@debugger-life/ui';
```

If a component is **not** exported here, it's private to the library.

---

## Design tokens (`src/styles/_tokens.scss`)

A **design token** is a named design value. Components never hard-code `#2563eb` or `16px`; they use `var(--dl-color-primary)` or `var(--dl-space-4)`. Change a token once and every component updates.

Tokens come in **two layers**:

| Layer         | Example                                       | Meaning                        | Use in components? |
| ------------- | --------------------------------------------- | ------------------------------ | ------------------ |
| **Primitive** | `--dl-blue-600: #2563eb`                      | The raw palette ("what exists") | No                 |
| **Semantic**  | `--dl-color-primary: var(--dl-blue-600)`      | The purpose ("what it's for")   | **Yes**            |

To rebrand (e.g. blue → purple), only `--dl-color-primary` has to point to a different primitive.

Token groups: colors, spacing (4px scale), radius, typography, shadows and motion. All names start with `--dl-` so they never clash with an app's own CSS.

**How they are used:**

- **Storybook** loads them in `.storybook/preview.ts` → `import '../src/styles/index.scss'`.
- **The build** copies `src/styles/` into `dist/debugger-life/ui/styles/` (configured with `assets` in `ng-package.json`).
- **Apps** using the library add them to `angular.json`:
  ```json
  "styles": ["node_modules/@debugger-life/ui/styles/index.scss"]
  ```
- **To see them:** run `npm run storybook` and open **Foundations > Design Tokens**.

---

## Components

### Button (`src/lib/button/`)

```html
<button dl-button>Save</button>
<button dl-button variant="secondary" size="sm">Cancel</button>
<button dl-button variant="danger" [loading]="isDeleting">Delete</button>
<button dl-button variant="ghost" fullWidth>Learn more</button>
```

| Input       | Values                                          | Default     |
| ----------- | ----------------------------------------------- | ----------- |
| `variant`   | `primary` \| `secondary` \| `danger` \| `ghost` | `primary`   |
| `size`      | `sm` \| `md` \| `lg`                            | `md`        |
| `loading`   | boolean: shows a spinner and disables the button | `false`     |
| `disabled`  | boolean                                         | `false`     |
| `fullWidth` | boolean: takes the full width                   | `false`     |

**Key ideas used:**

- **Attribute selector** `button[dl-button]` (like `mat-button`): the real `<button>` stays, so keyboard support, forms (`type="submit"`) and accessibility work for free.
- **Signal inputs** `input()` + `computed()` for the CSS classes.
- **`booleanAttribute`**: lets you write just `loading` instead of `[loading]="true"`.
- **`host` bindings**: set classes, `disabled` and `aria-busy` on the `<button>` itself.
- **BEM class names**: `dl-button` (block), `dl-button--primary` (modifier), `dl-button__spinner` (element).
- **Local CSS variables** (`--_bg`, `--_fg`): each variant only changes these variables, so no CSS is duplicated.
- **Stories with `play` tests**: clicking calls `onClick`, and the loading/disabled states are checked automatically.

**Run its tests** (stories + accessibility):

```bash
npx storybook tools --config-dir projects/debugger-life/ui/.storybook test run projects/debugger-life/ui/src/lib/button/button.stories.ts
```

> Fix applied during setup: `vitest.config.ts` passes `tsConfig: '.storybook/tsconfig.json'` to `storybookAngularVitest()`. Without it, story tests failed with "Component is not resolved: styleUrl".

### Icon (`src/lib/icon/`)

```html
<dl-icon name="refresh" />                                  <!-- decorative -->
<dl-icon name="warning" label="Unsaved changes" />          <!-- read by screen readers -->
<dl-icon name="refresh" spin />                             <!-- rotating -->
<button dl-button><dl-icon name="refresh" /> Refresh</button>
<button dl-button variant="ghost" aria-label="Close"><dl-icon name="close" /></button>
```

| Input   | Values                                      | Default   |
| ------- | ------------------------------------------- | --------- |
| `name`  | built-in name or a registered custom name   | required  |
| `size`  | `inherit` (text size) \| `sm` \| `md` \| `lg` | `inherit` |
| `label` | text for screen readers (meaningful icons)  | `''`      |
| `spin`  | boolean: rotate continuously                 | `false`   |

Built-in icons: `refresh`, `close`, `check`, `plus`, `minus`, `chevron-down`, `chevron-right`, `search`, `edit`, `trash`, `info`, `warning`, `success`.

**Add your own icon** (24x24 SVG path):

```ts
inject(DlIconRegistry).register('rocket', 'M12 2l4 8H8z M10 14h4v6h-4z');
```

**Key ideas used:**

- **Inline SVG + `currentColor`**: the icon takes the text color, so inside a red button it matches the button text.
- **Icon registry service** (`providedIn: 'root'`): one shared list of icons for the whole app, the same idea as Material's `MatIconRegistry`.
- **`inject()`**: the modern way to get a service without a constructor.
- **Safe SVG**: the path is set with `[attr.d]`, never `innerHTML`, to avoid XSS (script injection).
- **Accessibility**: an icon without a `label` gets `aria-hidden` (screen readers skip it). With a `label` it gets `role="img"` + `aria-label`. **Icon-only buttons** need an `aria-label` on the button.
- **`(string & {})` type trick**: the editor autocompletes built-in names but still accepts custom names.

### Input (`src/lib/input/`)

```html
<dl-input label="Email" type="email" placeholder="you@example.com" formControlName="email" />
<dl-input label="Name" hint="As shown on your ID" [(ngModel)]="name" />
<dl-input label="Email" [formControl]="email" [error]="email.touched && email.invalid ? 'Invalid email' : ''" />
```

| Input         | Values                                                      | Default  |
| ------------- | ----------------------------------------------------------- | -------- |
| `label`       | text above the field                                        | `''`     |
| `type`        | `text` \| `email` \| `password` \| `number` \| `search` \| `tel` \| `url` | `text`   |
| `placeholder` | grey example text                                           | `''`     |
| `hint`        | helper text below                                           | `''`     |
| `error`       | error text below (red); marks the field invalid             | `''`     |

Value and disabled state come from the **form** (`formControlName`, `[formControl]`, `ngModel`), not from inputs.

#### ControlValueAccessor (CVA) in simple words

Angular forms only know how to talk to native elements (`<input>`, `<select>`). A CVA is a **translator** that lets a custom component work with forms too.

```
  Angular form (FormControl)                     dl-input
  ─────────────────────────                     ────────
  setValue('a@b.com')   ── writeValue() ───────▶  shows the text
  control.disable()     ── setDisabledState() ──▶  disables the field
  value updated         ◀── onChange(text) ──────  user types
  touched = true        ◀── onTouched() ─────────  user leaves the field (blur)
```

Two steps to make a component a CVA:

1. **Register it**: `providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => DlInput), multi: true }]`
2. **Implement 4 methods**: `writeValue`, `registerOnChange`, `registerOnTouched`, `setDisabledState`

**Other key ideas used:**

- **Unique ids** (`dl-input-0`, `dl-input-1`...) connect `<label for>` to `<input id>` and the message to `aria-describedby`.
- **`aria-invalid`** + **`aria-describedby`**: screen readers announce "invalid" and read the hint/error text.
- `@angular/forms` was added to the library's `peerDependencies` (apps must have it installed).

### Checkbox (`src/lib/checkbox/`)

```html
<dl-checkbox formControlName="terms">I accept the terms</dl-checkbox>
<dl-checkbox [(ngModel)]="rememberMe">Remember me</dl-checkbox>
```

The label text goes **between the tags** (`<ng-content>`). The value is `true` / `false` and comes from the form, like `dl-input`.

**Key ideas used:**

- **Same CVA pattern as `dl-input`**: only the value type changes (`boolean` instead of `string`).
- **Hidden native checkbox + drawn box**: the real `<input type="checkbox">` is still there but invisible (`opacity: 0`, never `display: none`), so keyboard (Tab + Space), screen readers and forms all work. We draw our own box on top.
- **CSS `+` selector**: `.native:checked + .box` = "the box, when the real checkbox is checked".
- **Everything inside `<label>`**: clicking the text also toggles the checkbox.
- **Reuses `dl-icon`** for the ✓ mark (`imports: [DlIcon]`).
- **`Validators.requiredTrue`**: the form is valid only when the checkbox is checked (e.g. accepting terms).

---

## Troubleshooting story tests

| Problem | Cause | Fix |
| ------- | ----- | --- |
| `Component 'X' is not resolved: styleUrl` for a **new** component (older ones pass) | `storybook tools test run` reuses a background test server started **before** the new file existed | Find it: `lsof -i :63315` → check it: `ps -p <PID> -o command=` (should be `addon-vitest`) → stop it: `kill <PID>` → run the tests again |
| `Failed to fetch dynamically imported module` | First run after adding a new package; Vite rebuilds its cache mid-run | Run the tests again |
| Want to bypass Storybook's tool | — | `cd projects/debugger-life/ui && npx vitest run <stories file>` |

---

## 6. Extra files created by Storybook (in the parent `learning/` folder)

The latest Storybook (v11) also installs **AI "skills"**: instruction files that tell AI coding assistants (GitHub Copilot, Claude and so on) how to write and test stories in this project. They were placed in `learning/` because that is the root of the git repo.

| File / folder               | What it is                                                            |
| --------------------------- | --------------------------------------------------------------------- |
| `learning/.agents/skills/`  | The instruction files (write stories, test stories, review UI...)     |
| `learning/.claude/`         | The same instructions in the format Claude's tools expect             |
| `learning/AGENTS.md`        | A general "rules for AI agents" file; Storybook added its own section |
| `learning/skills-lock.json` | Records which skill versions are installed                            |

They are **not part of the library**, and building or running Storybook doesn't need them. I'm keeping them because they help AI assistants follow Storybook best practices.

---

## 7. Building and publishing (later)

```bash
npx ng build                         # 1. build into dist/
cd dist/debugger-life/ui             # 2. go to the build output
npm publish --access public          # 3. publish (scoped packages need --access public)
```

Before publishing, I need an npm account or organization named `debugger-life` (the scope must match it).

---

## 8. Roadmap

- [x] Workspace + library setup
- [x] Angular CDK, Storybook and Vitest installed
- [x] Design tokens (colors, spacing, radius, fonts as CSS variables)
- [x] `dl-button` (variants, sizes, loading, disabled)
- [x] `dl-icon` / refresh icon
- [x] `dl-input` (with `ControlValueAccessor` for forms)
- [x] `dl-checkbox` (same CVA idea)
- [ ] `dl-toggle` (same CVA idea)
- [ ] `dl-badge`, `dl-card`, `dl-spinner`
- [ ] Toast service (CDK Overlay)
- [ ] Dialog service (CDK Overlay + FocusTrap)
- [ ] Tooltip, dropdown/menu
- [ ] Light/dark theme switcher
- [ ] Deploy Storybook (portfolio link) + publish to npm
