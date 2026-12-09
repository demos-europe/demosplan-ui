interface FormLock {
  count: number
  disabledButtons: Array<HTMLButtonElement | HTMLInputElement>
}

const locks = new WeakMap<HTMLFormElement, FormLock>()

const preventSubmit = (event: Event): void => {
  event.preventDefault()
  event.stopImmediatePropagation()
}

const isEnabledSubmitButton = (element: Element): element is HTMLButtonElement | HTMLInputElement =>
  (element instanceof HTMLButtonElement || element instanceof HTMLInputElement) &&
  element.type === 'submit' &&
  !element.disabled

/**
 * Disables the submit buttons of a form (including buttons outside of it that use the `form` attribute)
 * and blocks its submit event. Locks are counted, so several uploads in one form can lock it independently.
 */
export const lockFormSubmit = (form: HTMLFormElement): void => {
  const lock = locks.get(form)

  if (lock) {
    lock.count++
    return
  }

  const disabledButtons = Array.from(form.elements).filter(isEnabledSubmitButton)
  disabledButtons.forEach(button => {
    button.disabled = true
  })
  form.addEventListener('submit', preventSubmit, true)
  locks.set(form, { count: 1, disabledButtons })
}

/**
 * Releases one lock; the buttons disabled by the first lock are enabled again when the last lock is released.
 */
export const unlockFormSubmit = (form: HTMLFormElement): void => {
  const lock = locks.get(form)

  if (!lock) {
    return
  }

  lock.count--

  if (lock.count > 0) {
    return
  }

  lock.disabledButtons.forEach(button => {
    button.disabled = false
  })
  form.removeEventListener('submit', preventSubmit, true)
  locks.delete(form)
}
