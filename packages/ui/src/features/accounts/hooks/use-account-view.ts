import { useTranslation } from 'react-i18next'

import { toIPAForgeError } from '@ipaforge/kernel'
import { accountTone } from '@ui/features/accounts/constants.ts'
import type { AccountView } from '@ui/features/accounts/types.ts'
import { accountState } from '@ui/features/accounts/utils/account-state.ts'
import { useTeams } from '@ui/hooks/queries/use-teams.ts'
import { useFormat } from '@ui/hooks/use-format.ts'
import { errorTitleKey } from '@ui/i18n/required-keys.ts'
import type { Account } from '@ui/services/engine/types.ts'

const NONE: AccountView = {
  teams: '',
  subtitle: '',
  state: undefined,
  stateText: undefined,
  tone: 'off'
}

/**
 * An Apple ID's teams and state on the devices in use, from the one teams query per account that every component
 * showing it shares. Without an account: nothing, "off".
 */
export const useAccountView = (
  account: Account | undefined,
  udids: readonly string[]
): AccountView => {
  const { t } = useTranslation()
  const { list } = useFormat()
  const teamsQuery = useTeams(account?.id)
  if (!account) return NONE
  const state = accountState(account, udids, teamsQuery)
  const answer = teamsQuery.data
  const teams = list(
    (answer?.kind === 'teams' ? answer.teams : []).map((team) =>
      team.isFree ? t('accounts.freeTeam', { name: team.name }) : team.name
    )
  )
  // A failed teams request says why, not just that it failed.
  let stateText: string | undefined
  if (state === 'unreachable')
    stateText = t(errorTitleKey(toIPAForgeError(teamsQuery.error).code))
  else if (state !== 'ready') stateText = t(`accounts.state.${state}`)
  const subtitle = stateText
    ? t('accounts.withState', {
        line: teams || account.appleId,
        state: stateText
      })
    : teams

  return { teams, subtitle, state, stateText, tone: accountTone[state] }
}
