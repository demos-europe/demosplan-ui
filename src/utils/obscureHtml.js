import { de } from '~/components/shared/translations'
import prefixClass from './prefixClass'

const OBSCURE_CLASS = 'u-obscure'
const OBSCURE_TITLE = de.obscure.title

/**
 * Replaces <dp-obscure> tags in an html string with the markup DpObscure renders.
 * Does not sanitize: pass the result through v-cleanhtml or DOMPurify.
 *
 * @param {String} html
 * @returns {String}
 */
const obscureHtml = (html) => {
  const template = document.createElement('template')

  template.innerHTML = html

  template.content.querySelectorAll('dp-obscure').forEach(element => {
    const obscured = document.createElement('span')

    obscured.className = OBSCURE_CLASS
    obscured.title = OBSCURE_TITLE
    obscured.append(...element.childNodes)
    element.replaceWith(obscured)
  })

  return template.innerHTML
}

/**
 * Counterpart of obscureHtml: replaces the markup for obscured text with <dp-obscure> tags.
 *
 * @param {String} html
 * @returns {String}
 */
const toDpObscure = (html) => {
  if (!html.includes(OBSCURE_CLASS)) {
    return html
  }

  const template = document.createElement('template')
  const classNames = [OBSCURE_CLASS, prefixClass(OBSCURE_CLASS)]

  template.innerHTML = html

  template.content.querySelectorAll('span').forEach(element => {
    if (!classNames.some(className => element.classList.contains(className))) {
      return
    }

    const obscured = document.createElement('dp-obscure')

    obscured.append(...element.childNodes)
    element.replaceWith(obscured)
  })

  return template.innerHTML
}

export { OBSCURE_CLASS, OBSCURE_TITLE, obscureHtml, toDpObscure }
