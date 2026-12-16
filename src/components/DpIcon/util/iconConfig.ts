import {
  AliasedPhosphorIconName,
  IconAlias,
  IconName,
  IconProportion,
  IconSize,
  PhosphorIconName,
} from '../../../../types'

import {
  PhArchive,
  PhArrowDown,
  PhArrowLeft,
  PhArrowRight,
  PhArrowsClockwise,
  PhArrowsIn,
  PhArrowsLeftRight,
  PhArrowsOut,
  PhArrowsOutLineHorizontal,
  PhArrowSquareOut,
  PhArrowUp,
  PhBookmarkSimple,
  PhCalendarBlank,
  PhCaretDoubleDown,
  PhCaretDoubleUp,
  PhCaretDown,
  PhCaretLeft,
  PhCaretRight,
  PhCaretUp,
  PhCheck,
  PhCheckCircle,
  PhCircleNotch,
  PhClock,
  PhClockCounterClockwise,
  PhCopy,
  PhCornersIn,
  PhCornersOut,
  PhDotsSixVertical,
  PhDotsThree,
  PhDownloadSimple,
  PhEnvelopeSimple,
  PhExport,
  PhFaders,
  PhFile,
  PhFileText,
  PhFileXls,
  PhFolder,
  PhFolderOpen,
  PhFolders,
  PhGearSix,
  PhHighlighter,
  PhHourglass,
  PhInfo,
  PhLockSimple,
  PhLockSimpleOpen,
  PhMagnifyingGlass,
  PhMapPin,
  PhMinus,
  PhPencilSimple,
  PhPhone,
  PhPlus,
  PhProhibit,
  PhPuzzlePiece,
  PhQuestion,
  PhSignOut,
  PhSlidersHorizontal,
  PhSparkle,
  PhTag,
  PhTrash,
  PhUploadSimple,
  PhUser,
  PhUsersThree,
  PhWarning,
  PhWarningCircle,
  PhWarningDiamond,
  PhX,
  PhXCircle,
} from '@phosphor-icons/vue'

import type { Component } from 'vue'

// ICONS

// icon names that are used and already correspond to the phosphor icon name
const mappedIcons: Record<PhosphorIconName | AliasedPhosphorIconName, Component> = {
  'archive': PhArchive,
  'arrow-down': PhArrowDown,
  'arrow-left': PhArrowLeft,
  'arrow-right': PhArrowRight,
  'arrow-up': PhArrowUp,
  'arrow-square-out': PhArrowSquareOut,
  'arrows-out-line-horizontal': PhArrowsOutLineHorizontal,
  'calendar-blank': PhCalendarBlank,
  'caret-down': PhCaretDown,
  'caret-left': PhCaretLeft,
  'caret-right': PhCaretRight,
  'caret-up': PhCaretUp,
  'caret-double-down': PhCaretDoubleDown,
  'caret-double-up': PhCaretDoubleUp,
  'check': PhCheck,
  'check-circle': PhCheckCircle,
  'clock': PhClock,
  'copy': PhCopy,
  'dots-three': PhDotsThree,
  'export': PhExport,
  'faders': PhFaders,
  'file': PhFile,
  'file-text': PhFileText,
  'file-xls': PhFileXls,
  'folder': PhFolder,
  'folder-open': PhFolderOpen,
  'folders': PhFolders,
  'highlighter': PhHighlighter,
  'hourglass': PhHourglass,
  'info': PhInfo,
  'map-pin': PhMapPin,
  'minus': PhMinus,
  'plus': PhPlus,
  'phone': PhPhone,
  'prohibit': PhProhibit,
  'puzzle-piece': PhPuzzlePiece,
  'question': PhQuestion,
  'sign-out': PhSignOut,
  'sliders-horizontal': PhSlidersHorizontal,
  'tag': PhTag,
  'user': PhUser,
  'users-three': PhUsersThree,
  'warning': PhWarning,
  'warning-circle': PhWarningCircle,
  'x': PhX,
  'x-circle': PhXCircle,
  'arrows-clockwise': PhArrowsClockwise, // Alias: refresh
  'arrows-in': PhArrowsIn, // Alias: compress
  'arrows-left-right': PhArrowsLeftRight,
  'arrows-out': PhArrowsOut, // Alias: expand
  'circle-notch': PhCircleNotch, // Alias: spinner
  'clock-counter-clockwise': PhClockCounterClockwise, // Alias: history
  'corners-in': PhCornersIn,
  'corners-out': PhCornersOut,
  'dots-six-vertical': PhDotsSixVertical, // Alias: drag-handle
  'download-simple': PhDownloadSimple, // Alias: download
  'upload-simple': PhUploadSimple, // Alias: upload
  'envelope-simple': PhEnvelopeSimple, // Alias: mail
  'gear-six': PhGearSix, // Alias: settings
  'lock-simple': PhLockSimple, // Alias: lock
  'lock-simple-open': PhLockSimpleOpen, // Alias: unlock
  'magnifying-glass': PhMagnifyingGlass, // Alias: search
  'pencil-simple': PhPencilSimple, // Alias: edit
  'sparkle': PhSparkle, // Alias: ai
  'warning-diamond': PhWarningDiamond, // Alias: severe
}

// Icon names that are used as aliases - the phosphor icon has a different name
const mappedIconAliases: Record<IconAlias, Component> = {
  'ai': PhSparkle,
  'bookmark': PhBookmarkSimple,
  'cancel': PhX,
  'chevron-down': PhCaretDown,
  'chevron-left': PhCaretLeft,
  'chevron-right': PhCaretRight,
  'chevron-up': PhCaretUp,
  'close': PhX,
  'compress': PhArrowsIn,
  'delete': PhTrash,
  'download': PhDownloadSimple,
  'drag-handle': PhDotsSixVertical,
  'edit': PhPencilSimple,
  'expand': PhArrowsOut,
  'history': PhClockCounterClockwise,
  'lock': PhLockSimple,
  'mail': PhEnvelopeSimple,
  'refresh': PhArrowsClockwise,
  'remove': PhX,
  'search': PhMagnifyingGlass,
  'settings': PhGearSix,
  'severe': PhWarningDiamond,
  'spinner': PhCircleNotch,
  'success': PhCheck,
  'unlock': PhLockSimpleOpen,
  'upload': PhUploadSimple,
  'userSolid': PhUser,
  'xmark': PhX,
}

// ICON PROPORTIONS

const iconsProportions: Record<string, IconProportion> = {
  'archive': 'landscape',
  'arrow-down': 'portrait',
  'arrow-left': 'landscape',
  'arrow-right': 'landscape',
  'arrow-up': 'portrait',
  'arrows-out-line-horizontal': 'landscape',
  'caret-down': 'landscape',
  'caret-left': 'portrait',
  'caret-right': 'portrait',
  'caret-up': 'landscape',
  'caret-double-down': 'portrait',
  'caret-double-up': 'portrait',
  'check': 'landscape',
  'dots-six-vertical': 'portrait',
  'envelope-simple': 'landscape',
}

const aliasedIconsProportions: Record<string, IconProportion> = {
  'chevron-down': 'landscape', // Alias for caret-down
  'chevron-left': 'portrait', // Alias for caret-left
  'chevron-right': 'portrait', // Alias for caret-right
  'chevron-up': 'landscape', // Alias for caret-up
  'drag-handle': 'portrait', // Alias for dots-six-vertical
  'mail': 'landscape', // Alias for envelope-simple
}

// EXPORTS

export const iconComponents: Record<IconName, Component> = {
  ...mappedIcons,
  ...mappedIconAliases,
}

export const proportions: Record<string, IconProportion> = {
  ...iconsProportions,
  ...aliasedIconsProportions,
}

export const SIZES: Record<IconSize, number> = {
  'small': 16,
  'medium': 20,
  'large': 24,
  'xlarge': 32,
  'xxlarge': 40,
}

// Export the mapping objects for use in DpIcon stories
export { mappedIcons, mappedIconAliases }
