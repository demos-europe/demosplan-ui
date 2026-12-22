import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount, type VueWrapper } from '@vue/test-utils'
import type { ComponentPublicInstance } from 'vue'
import DpModal from '~/components/DpModal/DpModal.vue'

// DpModal is a plain JS options API component, so `vm` has no inferred members
type ModalInstance = { close: () => void, open: () => void }

describe('DpModal closing', () => {
  let wrapper: VueWrapper<ComponentPublicInstance & ModalInstance>
  let dialog: HTMLDialogElement
  let style: HTMLStyleElement

  const addStyles = (css: string) => {
    style.textContent = css
  }

  beforeEach(() => {
    vi.useFakeTimers()
    HTMLDialogElement.prototype.showModal = function () {
      this.open = true
    }
    HTMLDialogElement.prototype.close = function () {
      this.open = false
      this.dispatchEvent(new Event('close'))
    }
    style = document.head.appendChild(document.createElement('style'))
    wrapper = mount(DpModal, { attachTo: document.body }) as unknown as typeof wrapper
    dialog = wrapper.find('dialog').element as HTMLDialogElement
    wrapper.vm.open()
  })

  afterEach(() => {
    wrapper.unmount()
    style.remove()
    vi.useRealTimers()
  })

  it('closes when no animation is defined', () => {
    wrapper.vm.close()
    vi.advanceTimersByTime(0)

    expect(dialog.open).toBe(false)
    expect(dialog.classList.contains('o-modal--closing')).toBe(false)
    expect(wrapper.emitted('modal:toggled')).toEqual([[true], [false]])
    expect(document.documentElement.style.overflow).toBe('')
  })

  it('waits for the end of the animation and emits once', () => {
    addStyles('.o-modal--closing { animation-name: fade; animation-duration: .2s; animation-delay: 0s; }')

    wrapper.vm.close()
    vi.advanceTimersByTime(150)

    expect(dialog.open).toBe(true)

    dialog.dispatchEvent(new Event('animationend'))
    vi.runAllTimers()

    expect(dialog.open).toBe(false)
    expect(wrapper.emitted('modal:toggled')).toEqual([[true], [false]])
  })

  it('closes when the animation never reports its end', () => {
    addStyles('.o-modal--closing { animation-name: fade; animation-duration: 200ms; animation-delay: 0s; }')

    wrapper.vm.close()
    vi.advanceTimersByTime(400)

    expect(dialog.open).toBe(false)
  })

  it('can be opened and closed after close was called on a closed modal', () => {
    wrapper.vm.close()
    vi.runAllTimers()
    wrapper.vm.close()
    vi.runAllTimers()

    wrapper.vm.open()
    wrapper.vm.close()
    vi.runAllTimers()

    expect(dialog.open).toBe(false)
  })
})
