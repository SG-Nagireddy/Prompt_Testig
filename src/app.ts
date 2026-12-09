import express from 'express';
import path from 'path';
import fs from 'fs';

const dataDir = path.join(__dirname, '../..', 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
import cors from 'cors';
import dotenv from 'dotenv';
import promptsRouter from './routes/prompts';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// serve static frontend
app.use(express.static(path.join(__dirname, '../public')));

app.use('/api/prompts', promptsRouter);

const DEFAULT_PORT = Number(process.env.PORT || 4001);

async function startServer() {
  let port = DEFAULT_PORT;
  const maxAttempts = 10;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    // eslint-disable-next-line no-console
    console.log(`Attempting to start server on port ${port} (attempt ${attempt + 1}/${maxAttempts})`);
    try {
      await new Promise<void>((resolve, reject) => {
        const server = app.listen(port, () => {
          // eslint-disable-next-line no-console
          console.log(`Server running on http://localhost:${port}`);
          try {
            fs.writeFileSync(path.join(dataDir, 'port.txt'), String(port), 'utf-8');
          } catch (e) {
            // ignore
          }
          resolve();
        });
        server.on('error', (err: any) => reject(err));
      });
      return;
    } catch (err: any) {
      if (err && err.code === 'EADDRINUSE') {
        // eslint-disable-next-line no-console
        console.warn(`Port ${port} in use, trying next port.`);
        port += 1;
        continue;
      }
      // eslint-disable-next-line no-console
      console.error('Failed to start server:', err && err.message ? err.message : err);
      process.exit(1);
    }
  }
  // eslint-disable-next-line no-console
  console.error('Unable to bind to any port in the configured range.');
  process.exit(1);
}

startServer();

export default app;
