import express from 'express';

export const errorHandlingMiddleware = (err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Internal Server Error',
    error: err.message || 'An unexpected error occurred'
  });
}

