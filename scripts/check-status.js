import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

const credentialsPath = path.resolve('./service_account.json');
const sitemapPath = path.resolve('./dist/sitemap-0.xml');

if (!fs.existsSync(credentialsPath)) {
  console.error("Error: service_account.json not found!");
  process.exit(1);
}

if (!fs.existsSync(sitemapPath)) {
  console.error("Error: dist/sitemap-0.xml not found!");
  process.exit(1);
}

const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));

const jwtClient = new google.auth.JWT({
  email: credentials.client_email,
  key: credentials.private_key,
  scopes: ['https://www.googleapis.com/auth/indexing']
});

const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
const urlRegex = /<loc>(https?:\/\/[^<]+)<\/loc>/g;
const urls = [];
let match;
while ((match = urlRegex.exec(sitemapContent)) !== null) {
  urls.push(match[1]);
}

console.log(`Checking Google Indexing API status for a sample of URLs...`);

jwtClient.authorize(async (err) => {
  if (err) {
    console.error("Authentication failed:", err.message);
    process.exit(1);
  }

  const indexing = google.indexing('v3');
  
  // We'll check 5 sample URLs to see if Google registered the indexing notification
  const sampleUrls = urls.slice(0, 5);

  for (const url of sampleUrls) {
    try {
      const res = await indexing.urlNotifications.getMetadata({
        auth: jwtClient,
        url: url
      });
      
      console.log(`\nURL: ${url}`);
      if (res.data.latestUpdate) {
        console.log(`- Notification Type: ${res.data.latestUpdate.type}`);
        console.log(`- Received by Google: ${res.data.latestUpdate.notifyTime}`);
        console.log(`- Status: Accepted & Queued for crawl`);
      } else {
        console.log(`- Status: No notification history found`);
      }
    } catch (apiErr) {
      console.error(`\nURL: ${url}`);
      console.error(`- Error checking status: ${apiErr.message}`);
    }
  }
});
