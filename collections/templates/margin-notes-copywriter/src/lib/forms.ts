export const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MESSAGE_MIN_LENGTH = 20

export type EmailError = 'required' | 'invalid' | null

export function validateEmail(value: string): EmailError {
  const trimmed = value.trim()
  if (trimmed.length === 0) return 'required'
  return EMAIL_PATTERN.test(trimmed) ? null : 'invalid'
}

export type NeedId = 'website' | 'product-pages' | 'email' | 'not-sure'

export type BudgetId = 'under-2k' | '2k-5k' | '5k-plus' | 'not-sure'

export type ContactValues = {
  name: string
  email: string
  needs: NeedId[]
  budget: BudgetId | ''
  message: string
}

export type ContactField = 'name' | 'email' | 'needs' | 'message'

export type ContactErrors = Partial<Record<ContactField, 'required' | 'invalid' | 'tooShort'>>

export const EMPTY_CONTACT: ContactValues = {
  name: '',
  email: '',
  needs: [],
  budget: '',
  message: '',
}

/** Returns one error code per invalid field; the component maps codes to copy. */
export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {}

  if (values.name.trim().length === 0) {
    errors.name = 'required'
  }

  const emailError = validateEmail(values.email)
  if (emailError) {
    errors.email = emailError
  }

  if (values.needs.length === 0) {
    errors.needs = 'required'
  }

  const messageLength = values.message.trim().length
  if (messageLength === 0) {
    errors.message = 'required'
  } else if (messageLength < MESSAGE_MIN_LENGTH) {
    errors.message = 'tooShort'
  }

  return errors
}

export function hasErrors(errors: ContactErrors): boolean {
  return Object.keys(errors).length > 0
}