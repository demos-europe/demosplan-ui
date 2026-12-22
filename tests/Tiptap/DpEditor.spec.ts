import { afterEach, describe, expect, it, vi } from 'vitest'
import { type ComponentPublicInstance, nextTick } from 'vue'
import { mount, type VueWrapper } from '@vue/test-utils'
import DpEditor from '~/components/DpEditor/DpEditor.vue'
import DpLinkModal from '~/components/DpEditor/DpLinkModal.vue'
import type { Editor } from '@tiptap/vue-3'

// DpEditor is a plain JS options API component, so `vm` has no inferred members
type EditorInstance = {
  addAltTextToImage: (text: string) => void
  editor: Editor
  hiddenInputValue: string
  isSpellcheckEnabled: boolean
  openUploadModal: (data: object) => void
}

const OBSCURED = '<p>Name: <dp-obscure>Max <strong>Mustermann</strong></dp-obscure>, Ort</p>'

describe('DpEditor', () => {
  let wrapper: VueWrapper<ComponentPublicInstance & EditorInstance>

  const createEditor = async (modelValue: string, props = {}) => {
    wrapper = mount(DpEditor, {
      attachTo: document.body,
      global: { stubs: { DpUploadModal: true } },
      props: { modelValue, ...props },
    }) as unknown as typeof wrapper
    await nextTick()

    return wrapper
  }

  const lastEmitted = (event: string) => wrapper.emitted(event)?.at(-1)?.[0]

  const typeAtEnd = (text: string) => {
    const { editor } = wrapper.vm
    editor.commands.insertContentAt(editor.state.doc.content.size - 1, text)
  }

  afterEach(() => {
    wrapper.unmount()
    vi.unstubAllGlobals()
  })

  it('mounts in plain vue 3 without global variables', async () => {
    expect(typeof Reflect.get(globalThis, 'dplan')).toBe('undefined')

    await createEditor('<p>Text</p>')

    expect(wrapper.vm.editor.getHTML()).toBe('<p>Text</p>')
    expect(wrapper.vm.isSpellcheckEnabled).toBe(false)
  })

  it('keeps subscript and superscript', async () => {
    await createEditor('<p>CO<sub>2</sub> und m<sup>2</sup></p>')

    typeAtEnd('!')

    expect(lastEmitted('update:modelValue')).toBe('<p>CO<sub>2</sub> und m<sup>2</sup>!</p>')
  })

  it.each([true, false])('emits obscured text as dp-obscure with obscure button: %s', async (obscure) => {
    await createEditor(OBSCURED, { hiddenInput: 'r_text', toolbarItems: { obscure } })

    typeAtEnd('!')

    const expected = OBSCURED.replace('Ort', 'Ort!')

    expect(lastEmitted('update:modelValue')).toBe(expected)
    expect(lastEmitted('transformObscureTag')).toBe(expected)
    expect(wrapper.vm.hiddenInputValue).toBe(expected)
  })

  it('shows obscured text with its class in the editor', async () => {
    await createEditor(OBSCURED)

    expect(wrapper.find('.ProseMirror .u-obscure').text()).toBe('Max Mustermann')
    expect(wrapper.find('.ProseMirror dp-obscure').exists()).toBe(false)
  })

  it('emits text as dp-obscure after using the obscure button', async () => {
    await createEditor('<p>Geheim</p>', { toolbarItems: { obscure: true } })

    wrapper.vm.editor.chain().selectAll().toggleMark('obscure').run()

    expect(lastEmitted('update:modelValue')).toBe('<p><dp-obscure>Geheim</dp-obscure></p>')
  })

  it('emits dp-obscure when css classes are prefixed', async () => {
    vi.stubGlobal('dplan', { settings: { publicCSSClassPrefix: 'dp-' } })
    await createEditor(OBSCURED, { toolbarItems: { obscure: true } })

    typeAtEnd('!')

    expect(lastEmitted('transformObscureTag')).toBe(OBSCURED.replace('Ort', 'Ort!'))
  })

  it('does not reset content and cursor when the emitted value comes back', async () => {
    await createEditor(OBSCURED, { toolbarItems: { obscure: true } })
    typeAtEnd('!')
    wrapper.vm.editor.commands.setTextSelection(3)

    await wrapper.setProps({ modelValue: lastEmitted('update:modelValue') })

    expect(wrapper.vm.editor.state.selection.from).toBe(3)
  })

  it('takes over a changed value from outside', async () => {
    await createEditor('<p>Alt</p>')

    await wrapper.setProps({ modelValue: '<p>Neu</p>' })

    expect(wrapper.vm.editor.getHTML()).toBe('<p>Neu</p>')
  })

  it('does not emit pasted html before it is part of the content', async () => {
    await createEditor(OBSCURED, { obscureOnly: true, toolbarItems: { obscure: true } })

    const { editor } = wrapper.vm
    editor.options.editorProps.transformPastedHTML?.call(editor.view.state.plugins[0], '<p>Eingefügt</p>', editor.view)

    expect(wrapper.emitted('transformObscureTag')).toBeUndefined()
  })

  it('updates the alternative text of the image that was clicked', async () => {
    vi.stubGlobal('ResizeObserver', class { disconnect () {} observe () {} })
    await createEditor('<p><img src="a.png" alt="A"><img src="b.png" alt="B"></p>', {
      toolbarItems: { imageButton: true },
      routes: { getFileByHash: () => '' },
      tusEndpoint: '/upload',
    })
    wrapper.vm.openUploadModal = vi.fn()
    await vi.waitFor(() => expect(wrapper.findAll('.resizable-image img')).toHaveLength(2))

    await wrapper.findAll('.resizable-image img')[1].trigger('click', { ctrlKey: true })
    wrapper.vm.addAltTextToImage('Neu')

    const alts = [...(lastEmitted('update:modelValue') as string).matchAll(/alt="(.*?)"/g)].map(match => match[1])

    expect(alts).toEqual(['A', 'Neu'])
  })
})

describe('DpLinkModal', () => {
  it('takes over the checkbox for opening the link in a new tab', async () => {
    const wrapper = mount(DpLinkModal)

    await wrapper.find('input[type="checkbox"]').setValue(true)

    expect(wrapper.vm.$data).toMatchObject({ newTab: true })
    wrapper.unmount()
  })
})
