import type { CollectionBeforeChangeHook } from 'payload'

export const setHomepage: CollectionBeforeChangeHook = async ({
  data,
  req,
  operation,
  originalDoc,
  context,
}) => {
  if (context?.skipHomepageHook) {
    return data
  }

  if (operation === 'create' || operation === 'update') {
    if (data?.homepage === true) {
      await req.payload.update({
        collection: 'pages',
        where: {
          and: [
            {
              homepage: {
                equals: true,
              },
            },
            {
              id: {
                not_equals: originalDoc?.id || 'new',
              },
            },
          ],
        },
        data: {
          homepage: false,
        },
        context: {
          skipHomepageHook: true,
        },
        req,
      })
    }
  }

  return data
}
