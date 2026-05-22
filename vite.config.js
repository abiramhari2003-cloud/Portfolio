import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { Resend } from 'resend'
import dotenv from 'dotenv'

// Load environment variables for the local Vite dev middleware
dotenv.config();

const devApiPlugin = () => ({
  name: 'dev-api-plugin',
  configureServer(server) {
    server.middlewares.use(async (req, res, next) => {
      // Intercept local send-email calls
      if (req.url === '/api/send-email' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });
        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}');
            const { name, email, message } = data;

            if (!name || !email || !message) {
              res.writeHead(400, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ error: 'Missing required fields' }));
              return;
            }

            const apiKey = process.env.RESEND_API_KEY;
            const resend = apiKey ? new Resend(apiKey) : null;

            if (!resend) {
              console.log("\n--- [DEV] New Contact Message Received (Local Vite Server) ---");
              console.log(`From: ${name} (${email})`);
              console.log(`Message: ${message}`);
              console.log("-------------------------------------------------------------\n");
              
              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ success: true, devMode: true }));
              return;
            }

            await resend.emails.send({
              from: "Portfolio Contact <Portfolio@resend.dev>",
              to: "abiramhari2003@gmail.com",
              subject: `New Contact Message from ${name}`,
              reply_to: email,
              html: `
                <h2>New Portfolio Message</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p>${message}</p>
              `,
            });

            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: true }));
          } catch (err) {
            console.error(err);
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Email failed' }));
          }
        });
      } else {
        next();
      }
    });
  }
});

export default defineConfig({
  plugins: [react(), tailwindcss(), devApiPlugin()],
})
