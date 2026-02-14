const scoreRequestSchema = {
  body: {
    type: 'object',
    required: ['themeId', 'name', 'token'],
    properties: {
      themeId: { type: 'integer' },
      name: { type: 'string' },
      token: { type: 'string' },
    },
  },
};

export default scoreRequestSchema;
