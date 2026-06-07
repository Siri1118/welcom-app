import { app } from './app.js';
import { env } from './config/env.js';

app.listen(env.port, () => {
  console.log(`Welcome MVP API listening on http://localhost:${env.port}`);
});
