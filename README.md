# Koi Pool - React Components Library
Koi Pool is a React-based components library that offers a flexible and easy-to-use set of components for creating and managing a variety of components in React applications. With full TypeScript support, it provides type-safe props and an intuitive API to enhance developer productivity and ensure robust application development. It has styles that are inheritedly fitting for the koi foundation brand. 

# Getting Started
## Installation

To integrate Koi Pool into your project, ensure you have React and TypeScript set up. Then, install the library using either npm or yarn:
```bash 
npm install koi-pool
# or
yarn add koi-pool
```
## Components
### Modals
#### GenericModalBase
A foundational modal component providing essential functionality.

##### Props
```typescript
    handleClose: () => void // Function to close the modal.
    isOpen: boolean // Indicates if the modal is visible.
    children: ReactNode // Content displayed inside the modal.
    modalAttributes?: HTMLAttributes<HTMLDivElement> // Additional HTML attributes for the modal.
```

##### Usage

```jsx
import { GenericModalBase } from 'koi-pool';

<GenericModalBase isOpen={isOpen} handleClose={handleClose}>
  <p>Modal content</p>
</GenericModalBase>
```

#### GenericModal
Extends GenericModalBase with a title and action buttons.

##### Props
```typescript
    // Inherits GenericModalBaseProps.
    title: ReactNode // Title of the modal, can either be a string which will become a h1, or any other React Node
    actionButtons?: ReactNode[] // Action buttons for the modal.
    actionGroupAttributes?: HTMLAttributes<HTMLDivElement> // Customizes the button groups div attributes
    bodyAttributes?: HTMLAttributes<HTMLDivElement> // Customizes the body wrapping the children's div attributes
    cardAttributes?: HTMLAttributes<HTMLDivElement> // Customizes the card of the modal div attributes
```
##### Usage

```jsx

import { GenericModal, Button } from 'koi-pool';

<GenericModal
  isOpen={isOpen}
  handleClose={handleClose}
  title="Modal Title"
  actionButtons={[
    <Button onClick={actionHandler}>Action</Button>
  ]}>
  <p>Modal content</p>
</GenericModal>
```

#### GenericAcceptanceModal

A specialized modal for acceptance actions, extending GenericModal.
##### Props
```typescript
    // Includes all GenericModalProps excluding actionButtons prop.
    handleSubmit: () => void // Function for submission action.
```
##### Usage

```jsx

import { GenericAcceptanceModal } from 'koi-pool';

<GenericAcceptanceModal
  isOpen={isOpen}
  handleClose={handleClose}
  handleSubmit={handleSubmit}
  title="Confirm Submission"
>
  <p>Confirm submission?</p>
</GenericAcceptanceModal>
```
#### GenericModalWithTabs

A versatile modal component that supports tabbed navigation for organizing content into separate sections.
##### Props
```typescript
    // Inherits properties from GenericModalProps except for children and title.
    tabs: GenericModalTabsProps[] // An array of tab objects, each containing title, body, and optional actionButtons.
```
**GenericModalTabsProps**
```typescript
    title: string // the title for the tab, what the user will click on
    body: ReactNode // the content of that tab
    actionButtons?: ReactNode[] // The action buttons at the bottom of the modal, optional
```
##### Usage

```jsx

import { GenericModalWithTabs } from 'koi-pool';

const tabs = [
  {
    title: "Tab 1",
    body: <p>Content for Tab 1</p>,
  },
  {
    title: "Tab 2",
    body: <p>Content for Tab 2</p>,
    actionButtons: [<Button>Button 2</Button>]
  },
];

<GenericModalWithTabs
  isOpen={isOpen}
  handleClose={handleClose}
  tabs={tabs}
/>
```
This component renders a modal with tabbed navigation at the top. Users can switch between tabs to view different content sections. Each tab can have its own set of action buttons, or none at all.

### Buttons
#### IconButton
A button component for displaying icons.

##### Props
```typescript
    // Any default Button html attributes
    className?: string // Custom class name.
    variants?: 'standard' | 'disabled'.
    src: string // Image source URL.
    alt?: string // Image alt text.
    isActive? boolean // Active state indicator.
```

##### Usage
```jsx
import { IconButton } from 'koi-pool';
import icon from './icon-path'
<IconButton src={icon} alt="Icon" />
```
#### CloseButton

A button specifically designed for closing or dismissing content.
##### Props
```typescript
    // Any default Button html attributes
    className?: string // Custom class name.
```
##### Usage

```jsx

import { CloseButton } from 'koi-pool';

<CloseButton />
```
#### Button

A flexible button component supporting various states and variants.
##### Props
```typescript
    // Any default Button html attributes
    className?: string // Custom class name.
    variants?: 'cancel' | 'standard' | 'disabled'.
    children: ReactNode // Button content.
    isActive?: boolean // Active state indicator.
```
#####Usage

```jsx

import { Button } from 'koi-pool';

<Button variants="cancel">Cancel</Button>
```
## Themed components

These components take their colours from CSS custom properties, the same `--koi-*` variables the
koi apps' themes set. koi-pool ships default values (the Asagi light theme) in a zero-specificity
`:where(:root)` rule, so they look right out of the box and **any value your app sets wins**:

```css
:root {
  --koi-surface: #ffffff;   /* cards, dialogs */
  --koi-text: #162127;      /* text and icons */
  --koi-text-muted: #434f57;
  --koi-accent: #e28d4f;    /* primary buttons, selected states, chart highlight */
  --koi-accent-hover: #f2a26a;
  --koi-on-accent: #162127; /* text on the accent */
  --koi-control: #1621271f; /* subtle fills: tracks, chips, hover */
  --koi-control-hover: #16212733;
  --koi-input: #ffffff99;   /* input backgrounds */
  --koi-stripe: #16212712;  /* table stripes, empty chart cells */
  --koi-border: #1621274d;
  --koi-border-soft: #16212726;
  --koi-good: #006e30;      /* status text */
  --koi-bad: #a92321;
  --koi-add: #52db9c;
}
```

Set them on `:root`, or on any element to theme just that part of the page (dark mode, a preview…).

### Controls

| Component | What it is |
|---|---|
| `Switch` | On/off switch (`role="switch"`), with an optional visible label |
| `InlineEdit` | Text field with a save button for renaming in place; Enter saves |
| `SegmentedControl` | One of a few options as segments (radio group, arrow keys) |
| `Tabs` | Underlined tab list; label your panel with `tabId` / `tabPanelId` |
| `Chip` | Small pressable pill |
| `SearchInput` | Labelled search box with an icon |
| `SortButton` | Header / toolbar sort button: ↕ idle, ▲ ▼ when active |

```tsx
<Switch checked={on} onChange={setOn} ariaLabel="Swimming koi" />
<SegmentedControl label="View" value={view} onChange={setView}
                  options={[{ value: "bars", label: "Bars" }, { value: "donut", label: "Donut" }]} />
```

### Tables

`DataTable` has sortable headers (pick a column, pick it again to flip), an optional search box and
toolbar, and pages. In **client mode** it searches, sorts and pages the rows you give it; pass
`server` to do those on your server and hand it one page at a time. `Pagination` is also exported
on its own.

```tsx
<DataTable rows={items} rowKey={i => i.id} label="Items" searchText={i => i.name}
           initialSort={{ key: "amount", direction: "desc" }}
           columns={[
             { key: "name", header: "Name", cell: i => i.name, sortValue: i => i.name },
             { key: "amount", header: "Amount", cell: i => money(i.amount), sortValue: i => i.amount, numeric: true }
           ]} />
```

### Charts

| Component | What it is |
|---|---|
| `DonutChart` | Parts of a whole, with a centre total and a legend; slices can be selectable |
| `ColumnChart` | Grouped columns (one per series per group), dimming, selection, tooltips |
| `CalendarHeatmap` | Values per day as a calendar, with the biggest days as buttons |
| `ProgressRing` | A ring that fills with progress, with any content in the middle |
| `SegmentedBar` | A sequence as one bar (e.g. timer steps); segments can be buttons |
| `ProgressBar` | Thin progress bar, with an "over" tone |

Every chart names itself for screen readers and keeps values readable as text (legends, tooltips,
labels), so nothing depends on colour alone. Colours are any CSS colour, including `var(--…)`.

### Dialog

`Dialog` is an accessible modal: title (optionally screen-reader only), header content such as
`Tabs`, a scrolling body and a footer. Escape, the ✕ or the backdrop call `onClose`; focus moves in
on open and back on close.

### Koi

`KoiFish` draws a top-down koi in any variety's colours (`[body, pattern, spots?]`). `KoiPond` sets
a few of them swimming around the window behind your page: render it before your content, give
the content a `position`, and skip it when `usePrefersReducedMotion()` is true.

```tsx
{!reducedMotion && <KoiPond fish={[["#f7f4ef", "#c8102e"], ["#d9a93b", "#f0cf6e"]]} />}
```

## Koi themes

The 24 koi themes the koi apps share. Each is a real koi variety; its light and dark palettes are
built from the fish's colours with a colour-wheel harmony and checked for readable text and
colour-blind-safe contrast. `useKoiTheme` writes a palette as the `--koi-*` variables every themed
component reads, so theming an app is one line:

```tsx
import { useKoiTheme, ThemePicker, KoiPond, koiFishForTheme, THEMES, type KoiTheme } from "koi-pool";

function App() {
  const [theme, setTheme] = useState<KoiTheme>("Asagi");
  const [dark, setDark] = useState(false);
  useKoiTheme(theme, dark); // sets --koi-* on <html>, the page background and color-scheme

  return <>
    <KoiPond fish={koiFishForTheme(theme)} />
    <ThemePicker value={theme} onChange={setTheme} dark={dark} />
  </>;
}
```

| Export | What it is |
|---|---|
| `THEMES`, `KoiTheme`, `DEFAULT_THEME` | The theme names (`"Asagi"`, `"Kohaku"`, …) |
| `toTheme`, `isTheme`, `randomTheme` | Read a stored value safely; pick a different random theme |
| `useKoiTheme(theme, dark)` | Applies a theme to the page and returns its `Palette` |
| `paletteFor(theme, dark)`, `paletteVars(palette)` | The palette, and as `--koi-*` CSS variables |
| `THEME_SPECS` | Each variety's blurb, koi colours and harmony |
| `SettingsIcon`, `GEAR_ICON_MARKUP` | An eight-toothed settings gear in the text colour |
| `KoiFooter` | The koi footer: layered drifting waves in the theme, links and a copyright line |
| `DarkModeSwitch` | A sun / moon switch for dark mode, tinted by the theme |
| `ThemePicker` | Cards for every theme (6 / 4 / 3 / 2 across), with optional live preview |
| `koiFishForTheme(theme)` | Fish colours for a `KoiPond` stocked with that koi |

## Shared app pieces

Pieces the koi apps (Koi Coin, Koi Goal Keeper, Koi Timer) share, all themed with the `--koi-*` variables.

| Export | What it is |
|---|---|
| `Icon`, `KOI_ICONS`, `iconSrc` | The koi icon set (24×24 line drawings in the text colour): `<Icon name="pencil" />` |
| `KoiBrand`, `KOI_LOGOS` | The logo on a round tile and the app's name in the title font: `<KoiBrand logo="koiTimer" name="Koi Timer" />` |
| `FolderTabs`, `FolderCard` | Folder tabs on a card's top edge, as switching tabs (`onSelect`) or links (`href` + `renderLink`) |
| `LegalDocumentView`, `LegalDialog`, `LegalPage` | Terms & Privacy: the document, the Decline / I agree dialog, and a standalone page |
| `PasswordToggle` | The show / hide password eye |
| `DeleteAccountSection` | Delete account, confirmed by typing the account's email |
| `FilterMenu` | A "Filters ▾" popover of checkboxes that names what's filtered |

Titles use `--koi-font-title` (falls back to "Super Sunday", then Comfortaa). koi-pool doesn't ship
fonts: each app loads its own.
