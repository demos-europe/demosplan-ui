import {
  afterEach,
  describe,
  expect,
  it,
} from 'vitest'

import { shallowMount, VueWrapper } from '@vue/test-utils'
import DpUpload from '~/components/DpUploadFiles/DpUpload.vue'
import DpUploadFiles from '~/components/DpUploadFiles/DpUploadFiles.vue'

const mountInForm = (props: Record<string, unknown> = {}): VueWrapper => {
  document.body.innerHTML = '<form><div id="mount"></div><button id="save">Speichern</button></form>'

  return shallowMount(DpUploadFiles, {
    attachTo: '#mount',
    props: {
      getFileByHash: (hash: string) => `/file/${hash}`,
      needsHiddenInput: true,
      tusEndpoint: '/_tus/upload',
      ...props,
    },
  })
}

const saveButton = (): HTMLButtonElement => document.getElementById('save') as HTMLButtonElement

const setUploading = async (wrapper: VueWrapper, isUploading: boolean): Promise<void> => {
  wrapper.findComponent(DpUpload).vm.$emit('uploading', isUploading)
  await wrapper.vm.$nextTick()
}

describe('DpUploadFiles while uploading', () => {
  afterEach(() => {
    document.body.innerHTML = ''
  })

  it('disables the submit button and shows a hint while a file is uploading', async () => {
    const wrapper = mountInForm()

    await setUploading(wrapper, true)

    expect(saveButton().disabled).toBe(true)
    expect(wrapper.find('[data-cy="uploadFiles:inProgress"]').exists()).toBe(true)
    expect(wrapper.emitted('uploading')).toEqual([[true]])

    await setUploading(wrapper, false)

    expect(saveButton().disabled).toBe(false)
    expect(wrapper.find('[data-cy="uploadFiles:inProgress"]').exists()).toBe(false)
    expect(wrapper.emitted('uploading')).toEqual([[true], [false]])

    wrapper.unmount()
  })

  it('leaves the form alone if blocking is switched off', async () => {
    const wrapper = mountInForm({ blockFormSubmitWhileUploading: false })

    await setUploading(wrapper, true)

    expect(saveButton().disabled).toBe(false)
    expect(wrapper.find('[data-cy="uploadFiles:inProgress"]').exists()).toBe(true)

    wrapper.unmount()
  })

  it('releases the form when it is unmounted during an upload', async () => {
    const wrapper = mountInForm()

    await setUploading(wrapper, true)
    wrapper.unmount()

    expect(saveButton().disabled).toBe(false)
  })
})
