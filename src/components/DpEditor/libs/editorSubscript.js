import { Mark } from '@tiptap/core'

export default Mark.create({
  name: 'subscript',

  // Text typed next to the mark is not part of it, as there is no button to end it.
  inclusive: false,

  parseHTML () {
    return [{ tag: 'sub' }]
  },

  renderHTML () {
    return ['sub', 0]
  },
})
