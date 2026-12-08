import './styles/styles.module.css';

// Buttons
export {Button} from './components/Buttons/Button'
export {CheckedButton} from './components/Buttons/CheckedButton'
export {LabeledIconButton} from './components/Buttons/LabeledIconButton'
export {IconButton} from './components/Buttons/IconButton'
export {CloseButton} from './components/Buttons/CloseButton'

// Inputs
export {Input} from './components/Inputs/Input';
export {SpacedLabel} from './components/Inputs/SpacedLabel';
export {SpacedLabelInput} from './components/Inputs/SpacedLabelInput';
export {FloatingLabelInput} from './components/Inputs/FloatingLabelInput'
export {FloatingLabelInputWithButton} from './components/Inputs/FloatingLabelInputWithButton'

// Labels
export {FloatingLabel} from './components/Labels/FloatingLabel'

// Modals
export {GenericModal} from './components/Modals/GenericModal'
export {GenericAcceptanceModal} from './components/Modals/GenericAcceptanceModal'
export {GenericModalBase} from './components/Modals/GenericModalBase'
export {GenericModalWithTabs} from './components/Modals/GenericModalWithTabs'

// Selects
export {Select} from './components/Select'
export {Option} from './components/Select/Option'

// Types
export {type VariantsType} from './types/VariantsType'


// --- Themed components: they read the --koi-* colour variables (defaults in styles/tokens.css)
import './styles/tokens.css';

// Controls
export {Switch, type SwitchProps} from './components/Controls/Switch'
export {InlineEdit, type InlineEditProps} from './components/Controls/InlineEdit'
export {SegmentedControl, type SegmentedControlProps, type SegmentedOption} from './components/Controls/SegmentedControl'
export {Tabs, tabId, tabPanelId, type TabsProps, type TabItem} from './components/Controls/Tabs'
export {Chip, type ChipProps} from './components/Controls/Chip'
export {SearchInput, type SearchInputProps} from './components/Controls/SearchInput'
export {SortButton, type SortButtonProps, type SortDirection} from './components/Controls/SortButton'

// Tables
export {DataTable, type DataTableProps, type DataTableColumn, type DataTableSort, type DataTableServer} from './components/Tables/DataTable'
export {Pagination, type PaginationProps} from './components/Tables/Pagination'

// Charts
export {ChartTooltip, tooltipAt, type TooltipRow, type TooltipState} from './components/Charts/ChartTooltip'
export {DonutChart, type DonutChartProps, type DonutSlice} from './components/Charts/DonutChart'
export {ColumnChart, type ColumnChartProps, type ColumnGroup, type ColumnSeries} from './components/Charts/ColumnChart'
export {CalendarHeatmap, type CalendarHeatmapProps, type HeatmapDay} from './components/Charts/CalendarHeatmap'
export {ProgressRing, type ProgressRingProps} from './components/Charts/ProgressRing'
export {SegmentedBar, type SegmentedBarProps, type BarSegment} from './components/Charts/SegmentedBar'
export {ProgressBar, type ProgressBarProps} from './components/Charts/ProgressBar'
export {niceTicks, percentOf} from './components/Charts/format'

// Dialog
export {Dialog, type DialogProps} from './components/Modals/Dialog'

// Koi
export {KoiFish, type KoiFishProps} from './components/Koi/KoiFish'
export {KoiPond, type KoiPondProps} from './components/Koi/KoiPond'

// Hooks
export {useElementWidth} from './hooks/useElementWidth'
export {usePrefersReducedMotion} from './hooks/usePrefersReducedMotion'

// Koi themes: the 24 koi varieties, their light / dark palettes, and a picker
export {THEMES, DEFAULT_THEME, LEGACY_THEMES, isTheme, toTheme, randomTheme, type KoiTheme} from './theme/names'
export {THEME_SPECS, HARMONIES, type ThemeSpec, type Harmony} from './theme/themes'
export {generatePalette, paletteFor, paletteVars, harmonyHues, type Palette, type Mode} from './theme/generate'
export {oklch, hexToOklch, contrast, deltaE, withAlpha, type Vision} from './theme/color'
export {useKoiTheme, koiFishForTheme} from './theme/useKoiTheme'
export {ThemePicker, type ThemePickerProps} from './components/Theme/ThemePicker'
export {DarkModeSwitch, type DarkModeSwitchProps} from './components/Theme/DarkModeSwitch'
export {SettingsIcon, GEAR_PATH, GEAR_ICON_MARKUP, type SettingsIconProps} from './components/Icons/SettingsIcon'
export {KoiFooter, type KoiFooterProps, type KoiFooterLink} from './components/Layout/KoiFooter'

// Shared by the koi apps: icons, brand, folder tabs, legal pages, account and filter controls
export {Icon, type IconProps} from './components/Icons/Icon'
export {KOI_ICONS, iconSvg, iconSrc, type KoiIconName} from './components/Icons/Icon/icons'
export {KoiBrand, type KoiBrandProps} from './components/Brand/KoiBrand'
export {KOI_LOGOS, KOI_COIN_SVG, KOI_GOAL_KEEPER_SVG, KOI_TIMER_SVG, type KoiLogoName} from './components/Brand/logos'
export {FolderTabs, FolderCard, type FolderTab, type FolderTabsProps, type FolderCardProps} from './components/Layout/FolderTabs'
export {LegalDocumentView, LegalDialog, LegalPage, type LegalDocument, type LegalSection, type LegalBlock, type LegalDocumentViewProps, type LegalDialogProps, type LegalPageProps} from './components/Legal'
export {PasswordToggle, type PasswordToggleProps} from './components/Inputs/PasswordToggle'
export {DeleteAccountSection, type DeleteAccountSectionProps} from './components/Account/DeleteAccountSection'
export {FilterMenu, type FilterMenuProps, type FilterOption} from './components/Controls/FilterMenu'
