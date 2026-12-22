/*
 * This is the obscure-extension for tiptap, built on the basis of tiptap bold-extension.
 * On mark-obscure in tiptap, we wrap up the marked content in <span class='u-obscure'></span> tags, and then before
 * emitting the content we convert them to <dp-obscure> with `toDpObscure()`, so that they are correctly saved in BE. But to display the
 * <span class='u-obscure'> tags in the editor we need to use the toDOM function provided by tiptap/prosemirror.
 *
 * InputRules and pasteRules help to handle diverse behaviour when we want to obscure only part of words or we want to
 * use more than one tool (e.g. obscure and bold) simultaneously, etc.
 */

import {
  Mark,
  markInputRule,
  markPasteRule,
} from '@tiptap/core'

const markInputRegex = /(?:<o>)([^<o>]+)(?:<o>)$/
const markPasteRegex = /(?:<o>)([^<o>]+)(?:<o>)/g
export default Mark.create({
  name: 'obscure',

  addOptions () {
    return {
      // Set to false to keep existing obscured text, but not turn `<o>text<o>` into obscured text.
      enableRules: true,
    }
  },

  parseHTML () {
    return [
      { tag: '.u-obscure' },
      { tag: 'dp-obscure' },
    ]
  },

  renderHTML () {
    return ['span', { class: 'u-obscure' }, 0]
  },

  addCommands () {
    return {
      setObscure: () => ({ commands }) => {
        return commands.setMark(this.name)
      },
      toggleObscure: () => ({ commands }) => {
        return commands.toggleMark(this.name)
      },
      unsetObscure: () => ({ commands }) => {
        return commands.unsetMark(this.name)
      },
    }
  },

  addInputRules () {
    if (!this.options.enableRules) {
      return []
    }

    return [
      markInputRule({
        find: markInputRegex,
        type: this.type,
      }),
    ]
  },

  addPasteRules () {
    if (!this.options.enableRules) {
      return []
    }

    return [
      markPasteRule({
        find: markPasteRegex,
        type: this.type,
      }),
    ]
  },
})
