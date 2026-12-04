import {
  describe,
  expect,
  it,
} from 'vitest'

import DpObscure from '~/components/DpObscure'
import { obscureHtml } from '~/utils/obscureHtml'
import shallowMountWithGlobalMocks from './helpers/shallowMountWithGlobalMocks'

describe('obscureHtml', () => {
  it('renders dp-obscure tags like DpObscure', () => {
    const component = shallowMountWithGlobalMocks(DpObscure, {
      slots: { default: 'Max Mustermann' },
    })

    expect(obscureHtml('<p>Name: <dp-obscure>Max Mustermann</dp-obscure></p>'))
      .toBe(`<p>Name: ${component.html()}</p>`)
  })

  it('keeps nested markup inside obscured passages', () => {
    expect(obscureHtml('<dp-obscure><strong>A</strong> B</dp-obscure>'))
      .toContain('<strong>A</strong> B</span>')
  })

  it('leaves html without dp-obscure unchanged', () => {
    expect(obscureHtml('<p>Text</p>')).toBe('<p>Text</p>')
  })
})
