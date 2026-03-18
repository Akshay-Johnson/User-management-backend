// // For more information about this file see https://dove.feathersjs.com/guides/cli/service.schemas.html
import { resolve } from '@feathersjs/schema'
import { Type, getValidator, querySyntax } from '@feathersjs/typebox'
import { dataValidator, queryValidator } from '../../validators.js'

// Main data model schema
export const usersSchema = {
  $id: 'Users',
  type: 'object',
  required: ['name', 'email', 'gender'],
  properties: {
    id: { type: 'number' },
    name: { type: 'string', minLength: 3 },
    email: { type: 'string', format: 'email' },
    gender: { type: 'string', enum: ['male', 'female'] },
    deleted: { type: 'boolean', default: false }
  }
}

export const usersValidator = getValidator(usersSchema, dataValidator)
export const usersResolver = {
  properties: {
    id: async value => value,
    name: async value => value,
    email: async value => value,
    gender: async value => value
  }
}

export const usersExternalResolver = resolve({})

// Schema for creating new entries
export const usersDataSchema = Type.Pick(usersSchema, ['name', 'email', 'gender', 'deleted'], {
  $id: 'UsersData'
})
export const usersDataValidator = getValidator(usersDataSchema, dataValidator)
export const usersDataResolver = resolve({})

// Schema for updating existing entries
export const usersPatchSchema = Type.Partial(usersSchema, {
  $id: 'UsersPatch'
})
export const usersPatchValidator = getValidator(usersPatchSchema, dataValidator)
export const usersPatchResolver = resolve({})

// Schema for allowed query properties
export const usersQueryProperties = Type.Pick(usersSchema, ['id', 'name', 'email', 'gender', 'deleted'])
export const usersQuerySchema = Type.Intersect(
  [
    querySyntax(usersQueryProperties),
    // Add additional query properties here
    Type.Object({}, { additionalProperties: false })
  ],
  { additionalProperties: false }
)
export const usersQueryValidator = getValidator(usersQuerySchema, queryValidator)
export const usersQueryResolver = resolve({})
