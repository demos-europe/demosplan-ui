import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mockNode, mockNodeChildren } from './DpTreeListMockData'
import { shallowMount, type VueWrapper } from '@vue/test-utils'
import DpTreeListNode from '~/components/DpTreeList/DpTreeListNode.vue'
import DpTreeListToggle from '~/components/DpTreeList/DpTreeListToggle.vue'

// DpTreeListNode is a plain JS options API component, so `vm` has no inferred members
interface DpTreeListNodeVm {
  iconClassFolder: string
  isExpanded: boolean
}

describe('DpTreeListNode', () => {
  let wrapper: VueWrapper<DpTreeListNodeVm>

  const mockCheckBranch = vi.fn(({ node }: { node: { type: string } }) => {
    return node.type === 'elements'
  })

  beforeEach(() => {
    const props = {
      children: mockNodeChildren,
      draggable: true,
      handleChange: vi.fn(),
      handleDrag: vi.fn(),
      checkBranch: mockCheckBranch,
      level: 0,
      node: mockNode,
      nodeId: '1',
      onMove: vi.fn(),
      options: {},
      parentId: '',
      parentSelected: false,
    }

    wrapper = shallowMount(DpTreeListNode, {
      props,
      global: {
        stubs: { DpTreeListToggle },
        mocks: {
          Translator: {
            trans: vi.fn((key: string) => key),
          },
        },
      },
    }) as unknown as VueWrapper<DpTreeListNodeVm>
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  it('renders component correctly', () => {
    expect(wrapper.exists()).toBe(true)
  })

  it('changes the icon class to "fa fa-folder-open" if isExpanded is true', async () => {
    const button = wrapper.findComponent(DpTreeListToggle)

    expect(wrapper.vm.isExpanded).toBe(false)
    button.trigger('click')

    await wrapper.vm.$nextTick()

    expect(wrapper.vm.isExpanded).toBe(true)
    expect(wrapper.vm.iconClassFolder).toBe('fa fa-folder-open')
  })

  it('changes the icon class to "fa fa-folder" if isExpanded is false', async () => {
    const button = wrapper.findComponent(DpTreeListToggle)

    await wrapper.setData({ isExpanded: true })

    button.trigger('click')

    await wrapper.vm.$nextTick()

    expect(wrapper.vm.isExpanded).toBe(false)
    expect(wrapper.vm.iconClassFolder).toBe('fa fa-folder')
  })
})
