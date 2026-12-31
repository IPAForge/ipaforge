// `catalog/apple.json` on `main`: what GrandSlam currently accepts, so a change on Apple's side needs no release.
// Untrusted input: only these fields, printable text, never a URL.

import { z } from 'zod'

import { fetchApple } from '@apple/infrastructure/http.ts'
import type { AppleDeps } from '@apple/types.ts'
import { compact, utf8Decode } from '@ipaforge/kernel'

const MAX_AGE_MS = 60 * 60 * 1000
const PRINTABLE = /^[\x20-\x7e]{1,200}$/

const text = z.string().regex(PRINTABLE).optional()

const remoteSchema = z.object({
  clientInfo: text,
  userAgent: text,
  serialNumber: text,
  clientAppName: text,
  clientBundleId: text,
  appInfo: text,
  xcodeVersion: text
})

/**
 * Applies the remote file onto this instance's config: again an hour after it was read, sooner after a failure.
 * Callers that arrive during a fetch wait for it.
 */
export const createRemoteConfig = (deps: AppleDeps): (() => Promise<void>) => {
  let nextAt = 0
  let inFlight: Promise<void> | undefined

  const apply = async (): Promise<void> => {
    // shortcut: not stored; offline from GitHub uses the built-in values until the next try.
    try {
      const response = await fetchApple(deps, deps.config.remoteConfigUrl, {
        timeoutMs: deps.config.timeouts.healthCheckMs,
        retryTransient: false
      })
      const { clientInfo, userAgent, ...xcode } = remoteSchema.parse(
        JSON.parse(utf8Decode(response.body))
      )
      Object.assign(
        deps.config.defaultIdentity,
        compact({ clientInfo, userAgent })
      )
      Object.assign(deps.config.xcode, compact(xcode))
      nextAt = deps.clock.now().getTime() + MAX_AGE_MS
    } catch (error) {
      nextAt =
        deps.clock.now().getTime() + deps.config.anisetteServerListRetryMs
      deps.logger.debug('remote Apple config unavailable', { cause: error })
    }
  }

  return () => {
    if (deps.clock.now().getTime() < nextAt) return Promise.resolve()
    inFlight ??= apply().finally(() => {
      inFlight = undefined
    })
    return inFlight
  }
}
