<template>
  <div
    v-if="isDismissed === false"
    :data-cy="dataCy"
    :class="`flash flash-${type} flex`"
  >
    <dp-icon
      :icon="iconClasses[type]"
      class="shrink-0 u-pr-0_25 line-height--1_4"
      aria-hidden="true"
      size="large"
      weight="fill"
    />
    <div class="space-stack-xs">
      <p
        v-if="title"
        :data-cy="`${dataCy}:title`"
        class="font-semibold"
        v-text="title"
      />
      <div
        v-if="message"
        v-cleanhtml="message"
        :data-cy="`${dataCy}:message`"
      />
      <slot />
      <button
        v-if="dismissible"
        class="btn--blank o-link--default weight--bold"
        :data-cy="`${dataCy}:hideHint`"
        @click="dismiss"
        v-text="translations.hintDismiss"
      />
    </div>
  </div>
  <div
    v-else
    class="flow-root"
  >
    <button
      :aria-label="translations.hintShow"
      class="btn--blank color--grey float-right"
      :data-cy="`${dataCy}:showHint`"
      @click="show"
    >
      <dp-icon
        icon="info"
        aria-hidden="true"
      />
    </button>
  </div>
</template>

<script>
import { CleanHtml } from '~/directives'
import { de } from "~/components/shared/translations"
import DpIcon from '~/components/DpIcon'
import lscache from 'lscache'

export default {
  name: 'DpInlineNotification',

  components: {
    DpIcon,
  },

  directives: {
    cleanhtml: CleanHtml,
  },

  props: {
    dataCy: {
      type: String,
      required: false,
      default: 'inlineNotification',
    },

    /**
     * A notification may be too prominent if permanently visible. In that case it can be dismissed.
     * A small icon will take the place of the notification to bring it back if needed.
     */
    dismissible: {
      type: Boolean,
      required: false,
      default: false,
    },

    /**
     * If set, the dismissed state will be preserved via localStorage.
     */
    dismissibleKey: {
      type: String,
      required: false,
      default: null,
    },

    /**
     * May contain html, which is sanitized before rendering. Use the default slot for plain text.
     */
    message: {
      type: String,
      required: false,
      default: null,
    },

    /**
     * An optional semi-bold headline, rendered above the message/slot content.
     */
    title: {
      type: String,
      required: false,
      default: null,
    },

    type: {
      type: String,
      required: false,
      default: 'error',
    },
  },

  data () {
    return {
      iconClasses: {
        ai: 'ai',
        confirm: 'check-circle',
        error: 'warning-circle',
        info: 'info',
        warning: 'warning',
      },
      isDismissed: false,
      translations: {
        hintDismiss: de.hint.dismiss,
        hintShow: de.hint.show,
      },
    }
  },

  methods: {
    dismiss () {
      this.isDismissed = true
      if (this.dismissibleKey) {
        lscache.set(this.dismissibleKey, Date.now())
      }
    },

    show () {
      this.isDismissed = false
      if (this.dismissibleKey) {
        lscache.remove(this.dismissibleKey)
      }
    },
  },

  mounted () {
    this.isDismissed = (this.dismissible && this.dismissibleKey) ? !!lscache.get(this.dismissibleKey) : false
  },
}
</script>
