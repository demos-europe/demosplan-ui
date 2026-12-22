import { Mark } from '@tiptap/core'

export default Mark.create({
  name: 'superscript',

  // Text typed next to the mark is not part of it, as there is no button to end it.
  inclusive: false,

  parseHTML () {
    return [{ tag: 'sup' }]
  },

  renderHTML () {
    return ['sup', 0]
  },
})
