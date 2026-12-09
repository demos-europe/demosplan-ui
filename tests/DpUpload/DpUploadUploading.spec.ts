import {
  describe,
  expect,
  it,
  vi,
} from 'vitest'

import DpUpload from '~/components/DpUploadFiles/DpUpload.vue'
import { mount } from '@vue/test-utils'

// Uppy is mocked globally in tests/setup.js, this test needs its real state handling
vi.unmock('@uppy/core')
vi.unmock('@uppy/drag-drop')
vi.unmock('@uppy/progress-bar')
vi.unmock('@uppy/tus')

describe('DpUpload', () => {
  it('emits uploading when an upload starts and when it ends', () => {
    const wrapper = mount(DpUpload, {
      attachTo: document.body,
      props: { tusEndpoint: '/_tus/upload' },
    })
    const uppy = (wrapper.vm as unknown as { uppy: { setState: (state: object) => void } }).uppy

    uppy.setState({ currentUploads: { upload1: { fileIDs: ['file1'], step: 0, result: {} } } })
    uppy.setState({ currentUploads: { upload1: { fileIDs: ['file1'], step: 1, result: {} } } })
    uppy.setState({ currentUploads: {} })

    expect(wrapper.emitted('uploading')).toEqual([[true], [false]])

    wrapper.unmount()
  })
})
