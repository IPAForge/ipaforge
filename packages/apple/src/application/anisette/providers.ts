// Anisette data from one server: v3 (provisioned on demand, state kept per server) or v1 (headers as served).

import type { AnisetteStateStore } from '@apple/application/anisette/state-store.ts'
import { ANISETTE_IDENTIFIER_BYTES } from '@apple/domain/anisette.ts'
import type {
  AnisetteData,
  AnisetteServer,
  AnisetteState,
  ClientIdentity
} from '@apple/domain/types.ts'
import { fetchV1, identityFromV1 } from '@apple/infrastructure/anisette/v1.ts'
import {
  completeHeaders,
  getHeadersV3,
  provisionV3
} from '@apple/infrastructure/anisette/v3.ts'
import type { AppleDeps } from '@apple/types.ts'
import { ErrorCode, IPAForgeError } from '@ipaforge/kernel'

/** A rejected state is provisioned again once; a second rejection fails this server. */
const V3_ATTEMPTS = 2

const provisioned = async (
  deps: AppleDeps,
  states: AnisetteStateStore,
  server: AnisetteServer,
  state: AnisetteState,
  identity: ClientIdentity
): Promise<AnisetteState & { readonly adiPb: Uint8Array }> => {
  if (state.adiPb) return { ...state, adiPb: state.adiPb }
  const ready = {
    ...state,
    adiPb: await provisionV3(deps, server, state.identifier, identity)
  }
  await states.save(server, ready)
  return ready
}

export const fromV3 = async (
  deps: AppleDeps,
  states: AnisetteStateStore,
  server: AnisetteServer,
  signal?: AbortSignal
): Promise<AnisetteData> => {
  // A current Mac, not the one the server describes: Apple refuses old ones with -29004 (Dec 2026).
  // Copied: the remote config may change the original between `init` and `complete`.
  const identity = { ...deps.config.defaultIdentity }
  // Apple ties `adi.pb`, and may refuse the identifier, per claimed machine: a changed one starts over.
  const provisionedAs = `${identity.clientInfo} ${deps.config.xcode.serialNumber}`
  const saved = await states.load(server)
  let state: AnisetteState =
    saved?.provisionedAs === provisionedAs
      ? saved
      : {
          identifier: deps.randomBytes(ANISETTE_IDENTIFIER_BYTES),
          provisionedAs
        }
  for (let attempt = 0; attempt < V3_ATTEMPTS; attempt++) {
    signal?.throwIfAborted()
    const ready = await provisioned(deps, states, server, state, identity)
    const result = await getHeadersV3(
      deps,
      server,
      ready.identifier,
      ready.adiPb
    )
    if (result.kind === 'headers') {
      return {
        headers: await completeHeaders(deps, ready.identifier, result.headers),
        identity,
        server: server.name,
        serverAddress: server.address
      }
    }
    deps.logger.warn('anisette state rejected; provisioning again', {
      server: server.name,
      message: result.message
    })
    state = { identifier: ready.identifier, provisionedAs }
  }
  throw new IPAForgeError(ErrorCode.AnisetteNotProvisioned, {
    data: { server: server.name }
  })
}

export const fromV1 = async (
  deps: AppleDeps,
  server: AnisetteServer
): Promise<AnisetteData> => {
  const result = await fetchV1(deps, server)

  return {
    headers: result.headers,
    identity: identityFromV1(result, deps.config.defaultIdentity),
    server: server.name,
    serverAddress: server.address
  }
}
