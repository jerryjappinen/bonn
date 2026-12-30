import { describe, it, expect } from 'vitest'

import pinia from '../../../nuxt/config/pinia'

describe.concurrent('pinia config helper', () => {
  it('should include persistedstate module by default', () => {
    expect(pinia()).toEqual({
      modules: [
        ['@pinia/nuxt', {}],
        '@pinia-plugin-persistedstate/nuxt'
      ]
    })
  })

  it('should allow disabling persistedstate module', () => {
    expect(pinia({
      persist: false
    })).toEqual({
      modules: [
        ['@pinia/nuxt', {}]
      ]
    })
  })

  it('should include persistedstate module when persist is enabled', () => {
    expect(pinia({
      persist: true
    })).toEqual({
      modules: [
        ['@pinia/nuxt', {}],
        '@pinia-plugin-persistedstate/nuxt'
      ]
    })
  })

  it('should forward storesDirs while keeping persistedstate enabled by default', () => {
    expect(pinia({
      storesDirs: ['./stores']
    })).toEqual({
      modules: [
        ['@pinia/nuxt', { storesDirs: ['./stores'] }],
        '@pinia-plugin-persistedstate/nuxt'
      ]
    })
  })
})
