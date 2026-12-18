import {
  describe,
  expect,
  it,
} from 'vitest'

import DpMultiselect from '~/components/DpMultiselect'
import DpPager from '~/components/DpPager'
import DpSlidingPagination from '~/components/DpSlidingPagination'
import { shallowMount } from '@vue/test-utils'

const defaultProps = {
  currentPage: 1,
  limits: [10, 25, 50],
  perPage: 10,
  totalItems: 95,
}

const createWrapper = (props = {}) => shallowMount(DpPager, {
  props: { ...defaultProps, ...props },
})

describe('DpPager', () => {
  describe('controls visibility', () => {
    it('shows pagination and page size select when there are more items than the smallest limit', () => {
      const wrapper = createWrapper()

      expect(wrapper.findComponent(DpSlidingPagination).exists()).toBe(true)
      expect(wrapper.findComponent(DpMultiselect).exists()).toBe(true)
    })

    it('shows only the item count when all items fit into the smallest limit', () => {
      const wrapper = createWrapper({ totalItems: 8 })

      expect(wrapper.findComponent(DpSlidingPagination).exists()).toBe(false)
      expect(wrapper.findComponent(DpMultiselect).exists()).toBe(false)
      expect(wrapper.find('label > span:not([aria-hidden])').text()).toBe('8')
    })

    it('hides the controls when no limits are given', () => {
      const wrapper = createWrapper({ limits: [] })

      expect(wrapper.findComponent(DpSlidingPagination).exists()).toBe(false)
      expect(wrapper.findComponent(DpMultiselect).exists()).toBe(false)
    })
  })

  describe('total pages', () => {
    it('calculates the total pages from total items and page size', () => {
      const wrapper = createWrapper({ totalItems: 95, perPage: 10 })

      expect(wrapper.findComponent(DpSlidingPagination).props('total')).toBe(10)
    })

    it('uses the totalPages prop when given', () => {
      const wrapper = createWrapper({ totalPages: 4 })

      expect(wrapper.findComponent(DpSlidingPagination).props('total')).toBe(4)
    })
  })

  describe('page size options', () => {
    it('drops limits above the total and adds the total as the last option', () => {
      const wrapper = createWrapper({ totalItems: 30 })

      expect(wrapper.findComponent(DpMultiselect).props('options')).toEqual([10, 25, 30])
    })

    it('keeps all limits when the total exceeds them', () => {
      const wrapper = createWrapper({ totalItems: 95 })

      expect(wrapper.findComponent(DpMultiselect).props('options')).toEqual([10, 25, 50])
    })

    it('adds the current page size in sort order when it is not one of the limits', () => {
      const wrapper = createWrapper({ perPage: 20 })

      expect(wrapper.findComponent(DpMultiselect).props('options')).toEqual([10, 20, 25, 50])
    })

    it('caps the page size at the total number of items', () => {
      const wrapper = createWrapper({ perPage: 50, totalItems: 30 })

      expect(wrapper.findComponent(DpMultiselect).props('options')).toEqual([10, 25, 30])
    })
  })

  describe('events', () => {
    it('emits page-change with the selected page', async () => {
      const wrapper = createWrapper()

      await wrapper.findComponent(DpSlidingPagination).vm.$emit('page-change', 3)

      expect(wrapper.emitted('page-change')).toEqual([[3]])
    })

    it('emits size-change with the selected size as a number', async () => {
      const wrapper = createWrapper()

      await wrapper.findComponent(DpMultiselect).vm.$emit('select', '25')

      expect(wrapper.emitted('size-change')).toEqual([[25]])
    })
  })
})
