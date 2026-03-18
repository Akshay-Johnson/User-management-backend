export const filterDeleted = async context => {
  context.params.query = context.params.query || {}

  delete context.params.query.deleted
  context.params.query.deleted = false

  return context
}
