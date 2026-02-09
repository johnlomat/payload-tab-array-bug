import { CollectionConfig } from 'payload'

export const TestTabError: CollectionConfig = {
  slug: 'test-tab-error',
  labels: {
    plural: 'Test Tab Errors',
    singular: 'Test Tab Error',
  },
  access: {
    read: () => true,
    create: () => true,
    update: () => true,
    delete: () => true,
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        // --- Array tabs (bug: no error badge) ---
        {
          label: 'Array + Required',
          name: 'tab1',
          fields: [
            {
              name: 'items',
              label: 'Items',
              type: 'array',
              required: true,
              fields: [
                { name: 'value', label: 'Value', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Array + minRows',
          name: 'tab2',
          fields: [
            {
              name: 'items',
              label: 'Items',
              type: 'array',
              required: true,
              minRows: 1,
              fields: [
                { name: 'value', label: 'Value', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Array + Validate',
          name: 'tab3',
          fields: [
            {
              name: 'items',
              label: 'Items',
              type: 'array',
              validate: (value) => {
                if (!value || (Array.isArray(value) && value.length === 0)) {
                  return 'You must add at least one item.'
                }
                return true
              },
              fields: [
                { name: 'value', label: 'Value', type: 'text', required: true },
              ],
            },
          ],
        },
        {
          label: 'Array Unnamed Tab',
          fields: [
            {
              name: 'unnamedItems',
              label: 'Unnamed Items',
              type: 'array',
              required: true,
              fields: [
                { name: 'value', label: 'Value', type: 'text', required: true },
              ],
            },
          ],
        },
        // --- Non-array tabs (working: shows error badge) ---
        {
          label: 'Text (control)',
          name: 'tab4',
          fields: [
            { name: 'requiredText', label: 'Required Text', type: 'text', required: true },
          ],
        },
        {
          label: 'Blocks (control)',
          name: 'tab5',
          fields: [
            {
              name: 'blocks',
              label: 'Blocks',
              type: 'blocks',
              required: true,
              blocks: [
                {
                  slug: 'textBlock',
                  fields: [
                    { name: 'text', label: 'Text', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
