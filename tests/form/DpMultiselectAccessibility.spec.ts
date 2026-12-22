import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import DpMultiselect from '~/components/DpMultiselect/DpMultiselect.vue'
import { nextTick } from 'vue'

describe('DpMultiselect accessibility', () => {
  const options = [{ id: 1, name: 'Apfel' }, { id: 2, name: 'Birne' }]
  let wrapper: VueWrapper

  const createMultiselect = async (props = {}, slots = {}) => {
    wrapper = mount(DpMultiselect, {
      attachTo: document.body,
      props: { id: 'fruit', label: 'name', modelValue: options, multiple: true, options, trackBy: 'id', ...props },
      slots,
    })
    await nextTick()

    return wrapper
  }

  afterEach(() => {
    wrapper.unmount()
    document.body.innerHTML = ''
  })

  it('keeps the remove buttons of tags in the tab order of the page and names them', async () => {
    await createMultiselect()
    const buttons = wrapper.findAll('.multiselect__tag-icon')

    expect(wrapper.findAll('.multiselect__tag').map(tag => tag.text())).toEqual(['Apfel', 'Birne'])
    expect(buttons.map(button => button.attributes('tabindex'))).toEqual(['0', '0'])
    expect(buttons.map(button => button.attributes('aria-label'))).toEqual(['Apfel Entfernen', 'Birne Entfernen'])
  })

  it.each(['mousedown', 'keydown.enter', 'keydown.space'])('removes a tag on %s', async (event) => {
    await createMultiselect()

    await wrapper.find('.multiselect__tag-icon').trigger(event)

    expect(wrapper.emitted('update:modelValue')).toEqual([[[options[1]]]])
  })

  it('uses customLabel for tags', async () => {
    await createMultiselect({ customLabel: (option: typeof options[0]) => `#${option.id}` })

    expect(wrapper.find('.multiselect__tag').text()).toBe('#1')
  })

  it('renders plain values as tags', async () => {
    await createMultiselect({ label: '', modelValue: ['Eins'], options: ['Eins', 'Zwei'], trackBy: null })

    expect(wrapper.find('.multiselect__tag').text()).toBe('Eins')
  })

  it('prefers the tag slot of the parent', async () => {
    await createMultiselect({}, { tag: '<em class="own-tag">Tag</em>' })

    expect(wrapper.findAll('.own-tag')).toHaveLength(2)
    expect(wrapper.find('.multiselect__tag').exists()).toBe(false)
  })

  it('uses a given aria-label for the search field', async () => {
    await createMultiselect({ 'aria-label': 'Obst' })

    expect(wrapper.find('input').attributes('aria-label')).toBe('Obst')
  })

  it('does not hide the label element of the search field', async () => {
    document.body.innerHTML = '<label for="fruit">Obst</label>'
    await createMultiselect()

    expect(wrapper.find('input').attributes('aria-label')).toBeUndefined()
  })

  it('connects the combobox with its listbox', async () => {
    await createMultiselect()

    expect(wrapper.find('[role="combobox"]').attributes('aria-controls')).toBe('listbox-fruit')
  })
})
