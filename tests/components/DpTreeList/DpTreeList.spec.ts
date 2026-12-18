import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { flushPromises, mount, shallowMount, type VueWrapper } from '@vue/test-utils'
import DpTreeList from '~/components/DpTreeList/DpTreeList.vue'

interface TreeNode {
  id: string
  type: string
  attributes?: { title: string }
  children: TreeNode[]
}

interface TreeListOptions {
  branchesSelectable?: boolean
  dragLeaves?: boolean
  leavesSelectable?: boolean
}

// DpTreeList is a plain JS options API component, so `vm` has no inferred members
interface DpTreeListVm {
  $props: { options: TreeListOptions, treeData: TreeNode[] }
  handleNodeSelectionChanged (nodeId: string): void
  opts: TreeListOptions & { draggable: { handle: string } }
  selectionManager: { getSelectedNodes (): Array<{ id: string }> }
  updateOptions (): void
}

const isBranch = ({ node }: { node: TreeNode }): boolean => node.type === 'Elements'

describe('DpTreeList', () => {
  let wrapper: VueWrapper<DpTreeListVm>
  const createTreeData = (): TreeNode[] => [
    {
      id: '1',
      type: 'Elements',
      attributes: {
        title: 'Branch 1',
      },
      children: [
        {
          id: '2',
          type: 'SingleDocument',
          attributes: {
            title: 'Leaf 1',
          },
          children: [],
        },
        {
          id: '3',
          type: 'SingleDocument',
          attributes: {
            title: 'Leaf 2',
          },
          children: [],
        },
      ],
    },
    {
      id: '4',
      type: 'Elements',
      attributes: {
        title: 'Branch 2',
      },
      children: [
        {
          id: '5',
          type: 'SingleDocument',
          attributes: {
            title: 'Leaf 3',
          },
          children: [],
        },
        {
          id: '6',
          type: 'SingleDocument',
          attributes: {
            title: 'Leaf 4',
          },
          children: [],
        },
        {
          id: '7',
          type: 'SingleDocument',
          attributes: {
            title: 'Leaf 5',
          },
          children: [],
        },
      ],
    },
  ]

  beforeEach(() => {
    const div = document.createElement('div')
    document.body.appendChild(div)

    wrapper = shallowMount(DpTreeList, {
      props: {
        treeData: createTreeData(),
        branchIdentifier: vi.fn(isBranch),
        options: {
          branchesSelectable: true,
          leavesSelectable: true,
        },
      },
      attachTo: div,
      global: {
        stubs: {
          DpTreeListCheckbox: true,
          DpTreeListToggle: true,
          DpDraggable: true,
          DpTreeListNode: {
            name: 'DpTreeListNode',
            template: '<div class="dp-tree-list-node-stub"></div>',
            props: [
              'checkBranch',
              'children',
              'draggable',
              'handleChange',
              'handleDrag',
              'level',
              'node',
              'nodeId',
              'onMove',
              'options',
              'selectionManager',
            ],
          },
        },
      },
    }) as unknown as VueWrapper<DpTreeListVm>
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  it('renders the component', () => {
    expect(wrapper.exists()).toBe(true)
  })

  it('renders the checkAll checkbox if checkAll is true', () => {
    const checkboxComponents = wrapper.findAllComponents({ name: 'DpTreeListCheckbox' })
    const checkAllCheckboxComponent = checkboxComponents.find(checkboxComponent => checkboxComponent.props('checkAll'))

    expect(checkAllCheckboxComponent).toBeTruthy()
  })

  it('renders the toggleAll toggle if the tree list has items', () => {
    const toggleComponents = wrapper.findAllComponents({ name: 'DpTreeListToggle' })
    const toggleAllComponent = toggleComponents.find(toggle => toggle.props('toggleAll'))

    expect(toggleAllComponent).toBeTruthy()
  })

  it('renders a DpTreeListNode component for every top-level item in treeData', () => {
    const treeData = wrapper.props('treeData')
    const expectedNodeCount = treeData.length // Only top-level nodes with shallowMount
    const nodes = wrapper.findAllComponents({ name: 'DpTreeListNode' })

    expect(nodes.length).toBe(expectedNodeCount)
  })

  describe('options watcher', () => {
    it('runs updateOptions with the new values when the options change', async () => {
      const updateOptionsSpy = vi.spyOn(wrapper.vm, 'updateOptions')

      await wrapper.setProps({ options: { dragLeaves: true } })

      expect(updateOptionsSpy).toHaveBeenCalledTimes(1)
      expect(wrapper.vm.opts.dragLeaves).toBe(true)

      // Values that are not passed anymore fall back to the defaults
      expect(wrapper.vm.opts.branchesSelectable).toBe(false)
      expect(wrapper.vm.opts.draggable.handle).toBe('.c-treelist__drag-handle')
    })

    it('runs updateOptions when an option is changed in place', async () => {
      const updateOptionsSpy = vi.spyOn(wrapper.vm, 'updateOptions')

      // The object reference stays the same, so only a deep watcher notices the change
      wrapper.props('options').dragLeaves = true
      await wrapper.vm.$nextTick()

      expect(updateOptionsSpy).toHaveBeenCalledTimes(1)
      expect(wrapper.vm.opts.dragLeaves).toBe(true)
    })

    it('does not run updateOptions when other props change', async () => {
      const updateOptionsSpy = vi.spyOn(wrapper.vm, 'updateOptions')

      await wrapper.setProps({ treeData: createTreeData() })

      expect(updateOptionsSpy).not.toHaveBeenCalled()
    })

    it('keeps the selection when the drag options change', async () => {
      wrapper.vm.handleNodeSelectionChanged('2')
      const emittedBefore = wrapper.emitted('node-selection-change').length

      await wrapper.setProps({ options: { branchesSelectable: true, leavesSelectable: true, dragLeaves: true } })

      expect(wrapper.vm.selectionManager.getSelectedNodes().map(({ id }) => id)).toEqual(['2'])
      // The selection did not change, so the parent does not need to be informed
      expect(wrapper.emitted('node-selection-change')).toHaveLength(emittedBefore)
    })

    it('keeps the selection when the parent passes new tree data together with new drag options', async () => {
      wrapper.vm.handleNodeSelectionChanged('2')
      wrapper.vm.handleNodeSelectionChanged('5')

      // Parents often rebuild the tree data when dragging is switched on or off
      await wrapper.setProps({
        options: { branchesSelectable: true, leavesSelectable: true, dragLeaves: true },
        treeData: createTreeData(),
      })

      expect(wrapper.vm.selectionManager.getSelectedNodes().map(({ id }) => id)).toEqual(['2', '5'])
    })

    it('drops selected nodes that are not in the new tree data anymore', async () => {
      wrapper.vm.handleNodeSelectionChanged('2')
      wrapper.vm.handleNodeSelectionChanged('5')
      const treeDataWithoutLeaf5 = createTreeData()
      treeDataWithoutLeaf5[1].children = treeDataWithoutLeaf5[1].children.filter(({ id }) => id !== '5')

      await wrapper.setProps({ treeData: treeDataWithoutLeaf5 })

      expect(wrapper.vm.selectionManager.getSelectedNodes().map(({ id }) => id)).toEqual(['2'])
    })
  })

  describe('toggle all', () => {
    const stubs = {
      // Keeps the slot, which holds the nested nodes
      DpDraggable: { template: '<div><slot /></div>' },
      DpIcon: true,
      DpTreeListCheckbox: true,
      DpTreeListToggle: true,
    }

    const createNestedTreeData = (): TreeNode[] => [
      {
        id: 'folder-1',
        type: 'Elements',
        children: [
          {
            id: 'folder-1-1',
            type: 'Elements',
            children: [{ id: 'doc-1', type: 'SingleDocument', children: [] }],
          },
        ],
      },
      {
        id: 'folder-2',
        type: 'Elements',
        children: [{ id: 'doc-2', type: 'SingleDocument', children: [] }],
      },
    ]

    // Both tree lists share one app, so a $root-wide event would reach both
    const mountTwoTreeLists = async () => {
      const page = mount({
        components: { DpTreeList },
        data: () => ({ first: createNestedTreeData(), second: createNestedTreeData() }),
        methods: { branchIdentifier: isBranch },
        template: `
          <div>
            <dp-tree-list ref="first" :tree-data="first" :branch-identifier="branchIdentifier" />
            <dp-tree-list ref="second" :tree-data="second" :branch-identifier="branchIdentifier" />
          </div>`,
      }, { global: { stubs } })

      // Nodes render only after the tree list's mounted() + nextTick
      await flushPromises()

      return page
    }

    const branchNodes = (treeList: VueWrapper) => treeList
      .findAllComponents({ name: 'DpTreeListNode' })
      .filter(node => node.vm.isBranch)

    it('expands and collapses all folders of the tree list, including nested ones', async () => {
      const page = await mountTwoTreeLists()
      const treeList = page.findAllComponents(DpTreeList)[0]

      expect(branchNodes(treeList).map(node => node.props('nodeId'))).toEqual(['folder-1', 'folder-1-1', 'folder-2'])

      treeList.vm.toggleAll()
      await page.vm.$nextTick()

      expect(branchNodes(treeList).every(node => node.vm.isExpanded)).toBe(true)

      treeList.vm.toggleAll()
      await page.vm.$nextTick()

      expect(branchNodes(treeList).every(node => !node.vm.isExpanded)).toBe(true)

      page.unmount()
    })

    it('does not change the nodes of another tree list', async () => {
      const page = await mountTwoTreeLists()
      const [toggledTreeList, otherTreeList] = page.findAllComponents(DpTreeList)

      expect(branchNodes(otherTreeList)).toHaveLength(3)

      toggledTreeList.vm.toggleAll()
      await page.vm.$nextTick()

      expect(branchNodes(otherTreeList).every(node => !node.vm.isExpanded)).toBe(true)

      page.unmount()
    })
  })
})
