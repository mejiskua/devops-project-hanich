const express = require('express');
const os = require('os');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; max-width: 600px; margin: 50px auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
      <h1 style="color: #2c3e50;">DevOps Individual Project - Hanich</h1>
      <p><b>Status:</b> Running successfully in Docker on AWS EC2!</p>
      <p><b>Container Hostname:</b> ${os.hostname()}</p>
      <p><b>Deployed at:</b> ${new Date().toISOString()}</p>
    </div>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', uptime: process.uptime() });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});
