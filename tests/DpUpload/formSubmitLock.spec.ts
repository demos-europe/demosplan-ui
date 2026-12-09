import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest'

import { lockFormSubmit, unlockFormSubmit } from '~/components/DpUploadFiles/utils/formSubmitLock'

const createForm = (): HTMLFormElement => {
  document.body.innerHTML = `
    <form id="form">
      <input type="submit" id="inputSubmit">
      <button id="defaultButton">Save</button>
      <button type="button" id="plainButton">Other</button>
      <button type="submit" id="alreadyDisabled" disabled>Disabled</button>
    </form>
    <button type="submit" form="form" id="outsideButton">Outside</button>
  `

  return document.getElementById('form') as HTMLFormElement
}

const isDisabled = (id: string): boolean => (document.getElementById(id) as HTMLButtonElement).disabled

const dispatchSubmit = (form: HTMLFormElement): boolean => form.dispatchEvent(new Event('submit', { cancelable: true }))

describe('formSubmitLock', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('disables all submit buttons of the form, including those associated via the form attribute', () => {
    const form = createForm()

    lockFormSubmit(form)

    expect(isDisabled('inputSubmit')).toBe(true)
    expect(isDisabled('defaultButton')).toBe(true)
    expect(isDisabled('outsideButton')).toBe(true)
    expect(isDisabled('plainButton')).toBe(false)
  })

  it('blocks the submit event while locked', () => {
    const form = createForm()

    lockFormSubmit(form)
    expect(dispatchSubmit(form)).toBe(false)

    unlockFormSubmit(form)
    expect(dispatchSubmit(form)).toBe(true)
  })

  it('restores only the buttons it disabled', () => {
    const form = createForm()

    lockFormSubmit(form)
    unlockFormSubmit(form)

    expect(isDisabled('inputSubmit')).toBe(false)
    expect(isDisabled('defaultButton')).toBe(false)
    expect(isDisabled('outsideButton')).toBe(false)
    expect(isDisabled('alreadyDisabled')).toBe(true)
  })

  it('keeps the form locked until every lock is released', () => {
    const form = createForm()

    lockFormSubmit(form)
    lockFormSubmit(form)
    unlockFormSubmit(form)

    expect(isDisabled('defaultButton')).toBe(true)
    expect(dispatchSubmit(form)).toBe(false)

    unlockFormSubmit(form)

    expect(isDisabled('defaultButton')).toBe(false)
    expect(dispatchSubmit(form)).toBe(true)
  })

  it('ignores unlocking a form that is not locked', () => {
    const form = createForm()

    expect(() => unlockFormSubmit(form)).not.toThrow()
    expect(isDisabled('defaultButton')).toBe(false)
  })
})
