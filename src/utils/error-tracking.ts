const handledErrors = new WeakSet<object>()

export function markErrorHandled(err: unknown) {
  if (typeof err === 'object' && err !== null) {
    handledErrors.add(err)
  }
}

export function isErrorHandled(err: unknown): boolean {
  if (typeof err === 'object' && err !== null) {
    return handledErrors.has(err)
  }
  return false
}
