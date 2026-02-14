const characterLocationRequestSchema = {
  body: {
    type: 'object',
    required: ['characterId', 'themeId', 'coords', 'token'],
    properties: {
      characterId: { type: 'integer' },
      themeId: { type: "integer" },
      coords: {
        type: 'object',
        required: ["x", "y"],
        properties: {
          x: { type: "number" },
          y: { type: 'number' },
        },
      },
      token: { type: "string" },
    }
  },
};

export default characterLocationRequestSchema;
