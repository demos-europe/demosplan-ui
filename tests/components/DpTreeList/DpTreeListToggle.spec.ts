import {
  describe,
  expect,
  it,
} from 'vitest'

import { de } from '~/components/shared/translations'
import DpTreeListToggle from '~/components/DpTreeList/DpTreeListToggle.vue'
import { shallowMount } from '@vue/test-utils'

const createWrapper = (props = {}) => shallowMount(DpTreeListToggle, { props })

describe('DpTreeListToggle', () => {
  describe('default state', () => {
    it('shows a down arrow without props', () => {
      const wrapper = createWrapper()

      expect(wrapper.find('i').classes()).toContain('fa-angle-down')
    })

    it('emits the expanded state on click without props', async () => {
      const wrapper = createWrapper()

      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })
  })

  describe('toggling', () => {
    it('emits the expanded state when a collapsed toggle is clicked', async () => {
      const wrapper = createWrapper({ value: false })

      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('input')).toEqual([[true]])
      expect(wrapper.emitted('update:modelValue')).toEqual([[true]])
    })

    it('emits the collapsed state when an expanded toggle is clicked', async () => {
      const wrapper = createWrapper({ value: true })

      await wrapper.find('button').trigger('click')

      expect(wrapper.emitted('input')).toEqual([[false]])
      expect(wrapper.emitted('update:modelValue')).toEqual([[false]])
    })
  })

  describe('icon', () => {
    it('shows a down arrow when collapsed', () => {
      const wrapper = createWrapper({ value: false })

      expect(wrapper.find('i').classes()).toContain('fa-angle-down')
    })

    it('shows an up arrow when expanded', () => {
      const wrapper = createWrapper({ value: true })

      expect(wrapper.find('i').classes()).toContain('fa-angle-up')
    })

    it.each([false, true])('uses the given icon class instead of the arrow (expanded: %s)', (value) => {
      const wrapper = createWrapper({ iconClassProp: 'fa fa-folder', value })

      expect(wrapper.find('i').classes()).toEqual(['fa', 'fa-folder'])
    })
  })

  describe('element label', () => {
    it('offers to expand the element when collapsed', () => {
      const wrapper = createWrapper({ value: false })

      expect(wrapper.find('button').attributes('aria-label')).toBe(de.aria.expand.element)
    })

    it('offers to collapse the element when expanded', () => {
      const wrapper = createWrapper({ value: true })

      expect(wrapper.find('button').attributes('aria-label')).toBe(de.aria.collapse.element)
    })
  })

  describe('toggle all label', () => {
    it('offers to expand all elements when collapsed', () => {
      const wrapper = createWrapper({ toggleAll: true, value: false })

      expect(wrapper.find('button').attributes('aria-label')).toBe(de.aria.expand.all)
    })

    it('offers to collapse all elements when expanded', () => {
      const wrapper = createWrapper({ toggleAll: true, value: true })

      expect(wrapper.find('button').attributes('aria-label')).toBe(de.aria.collapse.all)
    })
  })
})
