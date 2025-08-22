import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import 'dotenv/config';
import helmet from 'helmet';
import xss from 'xss-clean';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';
import swaggerUi from 'swagger-ui-express';
import YAML from 'yamljs';
import path from 'path';
import { fileURLToPath } from 'url';

// Database and Routes
import connectDB from './utilities/db.js';
import userRouter from './routes/user.route.js';
import Jobrouter from './routes/job.route.js';
import authRouter from './routes/auth.route.js';

// Middlewares
import loggerMiddleware from './middleware/logger.middleware.js';
import postjobmiddleware from './middleware/postjobmiddleware.js';
import { errorHandlingMiddleware } from './middleware/errorhandling.js';

const app = express();

// =============================================
//               Swagger Setup
// =============================================
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const swaggerDocument = YAML.load(path.join(__dirname, 'swagger.yaml'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument, {
  explorer: true,
  customSiteTitle: 'Job Portal API Docs',
  customCss: '.swagger-ui .topbar { background-color: #4CAF50; }'
}));

// =============================================
//               Security Middleware
// =============================================
app.use(helmet());
app.use(xss());
app.use(mongoSanitize());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  standardHeaders: true,
  legacyHeaders: false
});
app.use(limiter);

// =============================================
//               Core Middleware
// =============================================
app.use(express.json({ limit: '10kb' }));
app.use(cookieParser());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
}));

// =============================================
//             Custom Middleware
// =============================================
app.use(postjobmiddleware(['admin', 'recruiter'])); // Removed empty string
app.use(loggerMiddleware);

// =============================================
//                  Routes
// =============================================
// API versioning to match OpenAPI spec
app.use('/api/auth', authRouter);  // Matches /api/auth paths in OpenAPI
app.use('/user', userRouter);      // Matches /user paths in OpenAPI
app.use('/job', Jobrouter);        // Matches /job paths in OpenAPI

// Health check endpoint (not in OpenAPI but recommended)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'API is healthy',
    timestamp: new Date().toISOString()
  });
});

// =============================================
//               Error Handling
// =============================================
app.use(errorHandlingMiddleware);

// =============================================
//               Server Startup
// =============================================
const PORT = process.env.PORT || 8000;

connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(`
      🚀 Server running in ${process.env.NODE_ENV || 'development'} mode
      🔗 Base URL: http://localhost:${PORT}
      📘 API Docs: http://localhost:${PORT}/api-docs
      🛡️  CORS Origin: ${process.env.FRONTEND_URL || 'http://localhost:5173'}
      🗃️  Database: Connected
    `);
  });

  // Handle graceful shutdown
  process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down gracefully...');
    server.close(() => {
      console.log('Process terminated');
      process.exit(0);
    });
  });
}).catch(err => {
  console.error('❌ Database connection failed:', err);
  process.exit(1);
});