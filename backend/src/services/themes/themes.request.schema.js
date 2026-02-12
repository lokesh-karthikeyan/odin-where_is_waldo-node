const themeRequestSchema = {
  params: {
    type: 'object',
    required: ['name'],
    properties: {
      name: { type: 'string', enum: ['summer', 'winter'] },
    },
  },
};

export default themeRequestSchema;
