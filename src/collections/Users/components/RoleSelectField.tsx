'use client'

import { SelectField } from '@payloadcms/ui'
import type { SelectFieldClientComponent } from 'payload'

/**
 * Custom role select field that strips the `superadmin` option from the
 * dropdown. The value itself is still valid in the DB and is set server-side
 * by the setSuperAdminOnFirstUser hook — it just cannot be chosen manually.
 */
const RoleSelectField: SelectFieldClientComponent = (props) => {
  const filteredField = {
    ...props.field,
    options: (props.field.options ?? []).filter(
      (opt) => (typeof opt === 'string' ? opt : opt.value) !== 'superadmin',
    ),
  }

  return <SelectField {...props} field={filteredField} />
}

export default RoleSelectField
