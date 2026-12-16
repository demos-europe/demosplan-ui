<template>
  <span
    :class="obscureClass"
    :title="title"
  >
    <slot />
  </span>
</template>

<script>
import { OBSCURE_CLASS, OBSCURE_TITLE } from '~/utils/obscureHtml'

export default {
  name: 'DpObscure',

  data () {
    return {
      obscureClass: OBSCURE_CLASS,
      title: OBSCURE_TITLE,
    }
  },
}
</script>
