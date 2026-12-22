import { afterEach, describe, expect, it } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import DpDataTable from '~/components/DpDataTable/DpDataTable.vue'
import DpInlineNotification from '~/components/DpInlineNotification/DpInlineNotification.vue'

let wrapper: VueWrapper

afterEach(() => {
  wrapper.unmount()
})

describe('DpInlineNotification message', () => {
  const messageHtml = (message: string) => {
    wrapper = mount(DpInlineNotification, { props: { message } })

    return wrapper.find('[data-cy="inlineNotification:message"]').element.innerHTML
  }

  it('keeps formatting and links', () => {
    const message = 'Eins<br><strong>Zwei</strong> <a href="/drei" class="link" data-cy="three">Drei</a>'

    expect(messageHtml(message)).toBe(message)
  })

  it('renders only allowed html', () => {
    expect(messageHtml('<b onclick="run()">Text</b><script>run()</script>')).toBe('<b>Text</b>')
  })

  it('renders a changed message', async () => {
    messageHtml('Alt')

    await wrapper.setProps({ message: '<em>Neu</em>' })

    expect(wrapper.find('[data-cy="inlineNotification:message"]').element.innerHTML).toBe('<em>Neu</em>')
  })
})

describe('DpDataTable cells', () => {
  const cell = (value: unknown, props = {}) => {
    wrapper = mount(DpDataTable, {
      global: { directives: { tooltip: {} } },
      props: {
        headerFields: [{ field: 'a', label: 'A' }],
        items: [{ id: '1', a: value }],
        trackBy: 'id',
        ...props,
      },
    })

    return wrapper.find('tbody td')
  }

  it('renders sanitized html by default', () => {
    expect(cell('<b onclick="run()">fett</b>').find('b').attributes('onclick')).toBeUndefined()
  })

  it('renders text with cellsAsText', () => {
    const tableCell = cell('<b>a</b> < c', { cellsAsText: true })

    expect(tableCell.text()).toBe('<b>a</b> < c')
    expect(tableCell.find('b').exists()).toBe(false)
  })

  it.each([[42, '42'], [0, '0'], [null, ''], [undefined, '']])('renders %s as text', (value, expected) => {
    expect(cell(value, { cellsAsText: true }).text()).toBe(expected)
  })

  it('highlights the search term in text', () => {
    const tableCell = cell('<b>Bebauung</b>', { cellsAsText: true, searchString: 'b' })

    expect(tableCell.text()).toBe('<b>Bebauung</b>')
    expect(tableCell.findAll('span[style]').map(part => part.text())).toEqual(['b', 'B', 'b', 'b'])
  })
})
