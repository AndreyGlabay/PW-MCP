import { test, expect } from '@playwright/test';
import Ajv from 'ajv';

test('GET https://fakestoreapi.com/products/1 - status, keys, optional schema, and log title/price', async ({ request }) => {
  const url = 'https://fakestoreapi.com/products/1';

  const response = await request.get(url);
  // 3. Verify the response status is 200
  expect(response.status()).toBe(200);

  // Parse JSON body
  const body = await response.json();

  // 4. Verify required keys are present
  for (const key of ['id', 'title', 'price', 'category', 'description']) {
    expect(body).toHaveProperty(key);
  }

  // 6. Log product title and price to console
  console.log(`Product title: ${body.title}`);
  console.log(`Product price: ${body.price}`);

  // 5. Optionally validate data types using Ajv JSON Schema
  try {
    const ajv = new Ajv();

    const schema = {
      type: 'object',
      required: ['id', 'title', 'price', 'category', 'description'],
      properties: {
        id: { type: 'number' },
        title: { type: 'string' },
        price: { type: 'number' },
        category: { type: 'string' },
        description: { type: 'string' },
      },
      additionalProperties: true,
    };

    const validate = ajv.compile(schema);
    const valid = validate(body);
    if (!valid) console.error('Schema validation errors:', validate.errors);
    expect(valid).toBe(true);
  } catch (err: any) {
    // If schema validation fails for any reason, log the error and fail the test
    console.error('Schema validation failed:', err?.message ?? err);
    throw err;
  }
});
