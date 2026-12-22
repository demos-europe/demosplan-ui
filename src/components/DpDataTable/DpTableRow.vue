<template>
  <tr
    class="row"
    :data-cy="dataCy !== '' ? dataCy : false"
    :class="[{ 'opacity-70': isLoading }, { 'is-expanded-row': expanded }, { 'is-drag-and-drop-locked': isDragAndDropLocked }]"
  >
    <td
      v-if="isDraggable"
      :class="[{ 'p-[16px]': density === 'spacious' }]"
      class="c-data-table__cell--narrow"
    >
      <template v-if="isDragAndDropLocked">
        <dp-icon
          v-tooltip="dragAndDropLockedMessage"
          class="c-data-table__drag-lock-icon align-middle text-interactive"
          icon="prohibit"
        />
        <span
          class="sr-only"
          v-text="dragAndDropLockedMessage"
        />
      </template>
      <dp-icon
        v-else
        class="c-data-table__drag-handle cursor-grab"
        icon="drag-handle"
      />
    </td>

    <td
      v-if="isSelectable"
      :class="{ 'p-[16px]': density === 'spacious' }"
      class="c-data-table__cell--narrow"
    >
      <dp-icon
        v-if="isLocked"
        v-tooltip="isLockedMessage"
        class="align-middle text-interactive"
        icon="prohibit"
        weight="fill"
      />
      <input
        v-else
        :aria-label="translations.selectRow"
        type="checkbox"
        class="u-m-0 align-middle"
        data-cy="selectItem"
        :name="isSelectableName || null"
        :value="isSelectableName ? item[trackBy] : null"
        :checked="checked"
        @click="toggleSelect(item[trackBy])"
      >
    </td>

    <td
      v-for="(field, idx) in fields"
      :key="`${field}:${idx}`"
      :class="[{ 'border-r border-neutral-light-3': hasBorders && !expanded }, { 'c-data-table__resizable': isTruncatable }, { 'break-words': isResizable }, { 'p-[16px]': density === 'spacious' }]"
      :data-col-idx="`${idx}`"
    >
      <div
        :class="[
          isTruncatable ?? 'break-words',
          isTruncatable
            ? wrapped
              ? 'c-data-table__resizable--wrapped'
              : 'c-data-table__resizable--truncated'
            : ''
        ]"
        :style="isTruncatable ?? elementStyle(field)"
      >
        <slot
          v-if="$slots[field](item)[0].children.length > 0"
          :name="field"
          v-bind="item"
        />
        <span v-else-if="cellsAsText">
          <template
            v-for="(part, partIdx) in textParts(field)"
            :key="partIdx"
          >
            <span
              v-if="part.isMatch"
              style="background-color: yellow;"
              v-text="part.text"
            />
            <template v-else>{{ part.text }}</template>
          </template>
        </span>
        <span
          v-else
          v-cleanhtml="highlighted(field)"
        />
      </div>
    </td>

    <td
      v-if="hasFlyout"
      :rowspan="spansExpandedRow ? 2 : null"
      class="c-data-table__col--flyout overflow-visible min-w-[50px]"
    >
      <slot
        name="flyout"
        v-bind="item"
      />
    </td>

    <td
      v-if="isExpandable"
      :rowspan="spansExpandedRow ? 2 : null"
      class="c-data-table__col--expand c-data-table__cell--narrow overflow-hidden min-w-[50px]"
      :class="{ 'is-open': expanded }"
      :title="expanded ? translations.ariaCollapse : translations.ariaExpand"
      @click="toggleExpand(item[trackBy])"
    >
      <dp-wrap-trigger
        :data-cy="`isExpandableWrapTrigger:${$attrs.index}`"
        :expanded="expanded"
      />
    </td>

    <td
      v-if="isTruncatable"
      :rowspan="spansExpandedRow ? 2 : null"
      class="c-data-table__cell--narrow overflow-hidden min-w-[50px]"
      :class="{ 'is-open': wrapped }"
      :title="wrapped ? translations.ariaCollapse : translations.ariaExpand"
      @click="toggleWrap(item[trackBy])"
    >
      <dp-wrap-trigger
        :data-cy="`isTruncatableWrapTrigger:${$attrs.index}`"
        :expanded="wrapped"
      />
    </td>
  </tr>
</template>

<script>
import { CleanHtml } from '~/directives'
import { de } from '~/components/shared/translations'
import DomPurify from 'dompurify'
import DpIcon from '~/components/DpIcon'
import DpWrapTrigger from './DpWrapTrigger'

export default {
  name: 'DpTableRow',

  components: {
    DpIcon,
    DpWrapTrigger,
  },

  directives: {
    cleanhtml: CleanHtml,
  },

  props: {
    /**
     * Render the values of cells without a slot as plain text.
     * By default, they are rendered as sanitized html.
     */
    cellsAsText: {
      type: Boolean,
      required: false,
      default: false,
    },

    checked: {
      type: Boolean,
      required: true,
    },

    dataCy: {
      type: String,
      required: false,
      default: '',
    },

    density: {
      type: String,
      required: false,
      default: 'compact',
      validator: (prop) => ['compact', 'spacious'].includes(prop),
    },

    /**
     * Is the expandable content currently expanded?
     */
    expanded: {
      type: Boolean,
      required: false,
      default: false,
    },

    hasBorders: {
      type: Boolean,
      required: false,
      default: false,
    },

    hasFlyout: {
      type: Boolean,
      required: true,
    },

    /**
     * Keep sticky columns visible next to expanded content of a row.
     * Makes the expanded content a bit narrower.
     */
    hasStickyColumnsWhenExpanded: {
      type: Boolean,
      required: false,
      default: false,
    },

    /**
     * The header of every column of the table is defined here.
     *
     * Each column is represented by an object with a `field` key whose value should match
     * a key of the objects inside `items`. The `label` key controls the header of the column.
     * The header can also have a tooltip. To define the width the column is initially
     * rendered with when `isResizable` is used, the key `initialWidth` takes a px value.
     */
    headerFields: {
      type: Array,
      required: true,
    },

    fields: {
      type: Array,
      required: true,
    },

    // The row can be blocked from dragging. Instead of the drag handle, a tooltip is rendered.
    isDragAndDropLocked: {
      type: Boolean,
      required: false,
      default: false,
    },

    dragAndDropLockedMessage: {
      type: String,
      required: false,
      default: null,
    },

    isDraggable: {
      type: Boolean,
      required: false,
      default: false,
    },

    isExpandable: {
      type: Boolean,
      required: false,
      default: false,
    },

    isLoading: {
      type: Boolean,
      required: false,
      default: false,
    },

    /**
     * The item can be locked for selection. Instead of the checkbox, a lock icon is rendered with a tooltip.
     */
    isLocked: {
      type: Boolean,
      required: false,
      default: false,
    },

    /**
     * If an item is locked for selection, the message to be shown inside the tooltip can be set here.
     */
    isLockedMessage: {
      type: String,
      required: false,
      default: null,
    },

    isResizable: {
      type: Boolean,
      required: false,
      default: false,
    },

    isSelectable: {
      type: Boolean,
      required: true,
    },

    isSelectableName: {
      type: String,
      required: false,
      default: null,
    },

    isTruncatable: {
      type: Boolean,
      required: false,
      default: false,
    },

    item: {
      type: Object,
      required: true,
    },

    searchTerm: {
      type: RegExp,
      required: true,
    },

    trackBy: {
      type: String,
      required: true,
    },

    /**
     * Is the truncatable content currently truncated?
     * Rename to `notTruncated`?
     */
    wrapped: {
      type: Boolean,
      required: false,
      default: false,
    },
  },

  emits: [
    'toggle-select',
    'toggle-wrap',
    'toggle-expand',
  ],

  data () {
    return {
      translations: {
        ariaCollapse: de.aria.collapse.element,
        ariaExpand: de.aria.expand.element,
        selectRow: de.aria.select.element,
      },
    }
  },

  computed: {
    highlighted () {
      return (field) => {
        let itemValue = this.item[field]

        if (this.searchTerm === '') {
          return itemValue
        }

        itemValue = DomPurify.sanitize(itemValue)

        return itemValue.replace(this.searchTerm, '<span style="background-color: yellow;">$&</span>')
      }
    },

    elementStyle () {
      return (field) => {
        const headerField = this.headerFields.find((hf) => hf.field === field)
        let style = ''

        if (!this.wrapped && typeof headerField.initialWidth !== 'undefined') {
          style += `width: ${headerField.initialWidth}px;`
        }
        if (!this.wrapped && typeof headerField.initialMaxWidth !== 'undefined') {
          style += `max-width: ${headerField.initialMaxWidth}px;`
        }
        if (!this.wrapped && typeof headerField.initialMinWidth !== 'undefined') {
          style += `min-width: ${headerField.initialMinWidth}px;`
        }

        return style
      }
    },

    /**
     * Splits the text of a cell at the matches of the search term
     */
    textParts () {
      return (field) => {
        const text = String(this.item[field] ?? '')
        const parts = []
        let position = 0

        for (const match of text.matchAll(new RegExp(this.searchTerm, 'gi'))) {
          if (match[0] === '') {
            continue
          }
          parts.push(
            { isMatch: false, text: text.slice(position, match.index) },
            { isMatch: true, text: match[0] },
          )
          position = match.index + match[0].length
        }
        parts.push({ isMatch: false, text: text.slice(position) })

        return parts.filter(part => part.text !== '')
      }
    },

    /**
     * Whether the cells right of the data columns also span the row of the expanded content
     */
    spansExpandedRow () {
      return this.hasStickyColumnsWhenExpanded && this.expanded
    },
  },

  methods: {
    toggleSelect (id) {
      this.$emit('toggle-select', id)
    },

    toggleWrap (id) {
      this.$emit('toggle-wrap', id)
    },

    toggleExpand (id) {
      this.$emit('toggle-expand', id)
    },
  },
}
</script>
