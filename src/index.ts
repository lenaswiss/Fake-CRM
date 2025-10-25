import express from 'express';
import morgan from 'morgan';
import contactsRouter from './routes/contacts';
import webhooksRouter from './routes/webhooks';
import accountsRouter from './routes/accounts';
import opportunitiesRouter from './routes/opportunities';

const app = express();

// Enable JSON request parsing
app.use(express.json({ limit: '5mb' }));

// Logging
app.use(morgan('dev'));

// Register routes
app.use('/accounts', accountsRouter);
app.use('/contacts', contactsRouter);
app.use('/opportunities', opportunitiesRouter);
app.use('/webhooks', webhooksRouter);

// Start server (listen must be last)
app.listen(3000, () => {
  console.log('🚀 Fake CRM running at http://localhost:3000');
});

export default app;
