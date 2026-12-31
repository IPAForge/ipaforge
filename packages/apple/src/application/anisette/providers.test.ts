import { describe, expect, it } from 'vitest'

import { fromV3 } from '@apple/application/anisette/providers.ts'
import type { AnisetteStateStore } from '@apple/application/anisette/state-store.ts'
import { resolveAppleConfig } from '@apple/domain/config.ts'
import type { AppleDeps } from '@apple/types.ts'

describe('fromV3', () => {
  it('takes a new identifier for state provisioned as another machine', async () => {
    let made = 0
    const deps = {
      config: resolveAppleConfig(),
      clock: { now: () => new Date(0) },
      randomBytes: (length: number) => {
        made += 1
        return new Uint8Array(length)
      },
      // Every request fails: only the identifier chosen before the first one matters here.
      sleep: async () => {},
      random: () => 0,
      http: {
        request: async () => {
          throw new Error('stop')
        }
      }
    } as unknown as AppleDeps
    const states = {
      load: async () => ({
        identifier: new Uint8Array(16),
        adiPb: new Uint8Array(1),
        provisionedAs: 'another machine'
      })
    } as unknown as AnisetteStateStore

    await expect(
      fromV3(deps, states, { name: 'x', address: 'https://x.example' })
    ).rejects.toThrow()

    expect(made).toBe(1)
  })
})
