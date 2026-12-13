import path from 'path';
import { fileURLToPath } from 'url';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUI from 'swagger-ui-express';
import { DEV_URL, PROD_URL } from './config/constants.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Cinematica Server APIs',
      version: '1.0.0',
      description:
        'The backend for the Cinematica app built with Node.js, Express, and MongoDB.',
      contact: {
        name: 'Durgesh Chaudhary',
        email: '48durgesh.kumar@gmail.com',
      },
    },
    components: {
      securitySchemes: {
        Auth: {
          type: 'http',
          scheme: 'Bearer',
          bearerFormat: 'JWT',
        },
      },
    },
    security: [
      {
        Auth: [],
      },
    ],
    servers: [
      {
        url: DEV_URL,
      },
      {
        url: PROD_URL,
      },
    ],
  },
  apis: [
    path.join(__dirname, 'routes', 'auth.js'),
    path.join(__dirname, 'routes', 'movies.js'),
  ],
};
const swaggerDocs = swaggerJsdoc(swaggerOptions);

// On Vercel's serverless runtime, swagger-ui-express cannot serve its own
// static assets (they are not bundled with the function), which renders a blank page.
const SWAGGER_CDN = 'https://cdn.jsdelivr.net/npm/swagger-ui-dist@5';
const swaggerUiOptions = {
  customCssUrl: `${SWAGGER_CDN}/swagger-ui.css`,
  customJs: [
    `${SWAGGER_CDN}/swagger-ui-bundle.js`,
    `${SWAGGER_CDN}/swagger-ui-standalone-preset.js`,
  ],
};

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: Authentication-related APIs
 *   name: Movies
 *   description: Movie-related APIs
 */

export { swaggerUI, swaggerDocs, swaggerUiOptions };
