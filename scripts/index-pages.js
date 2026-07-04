import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';

// Resolve file paths
const credentialsPath = path.resolve('./service_account.json');
const sitemapPath = path.resolve('./dist/sitemap-0.xml');

// 1. Check if service_account.json exists
if (!fs.existsSync(credentialsPath)) {
  console.error("Error: service_account.json not found in the root directory!");
  console.error("Please ensure you downloaded the key and saved it in the project root as service_account.json");
  process.exit(1);
}

// 2. Check if the sitemap file exists (needs build first)
if (!fs.existsSync(sitemapPath)) {
  console.error("Error: dist/sitemap-0.xml not found!");
  console.error("Please run 'npm run build' first to generate your site pages and sitemap.");
  process.exit(1);
}

// Load credentials
const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));

// Initialize OAuth2 client
const jwtClient = new google.auth.JWT({
  email: credentials.client_email,
  key: credentials.private_key,
  scopes: ['https://www.googleapis.com/auth/indexing']
});

// Read sitemap and extract URLs
const sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
const urlRegex = /<loc>(https?:\/\/[^<]+)<\/loc>/g;
const urls = [];
let match;
while ((match = urlRegex.exec(sitemapContent)) !== null) {
  urls.push(match[1]);
}

if (urls.length === 0) {
  console.log("No URLs found in the sitemap.");
  process.exit(0);
}

console.log(`Found ${urls.length} URLs in the sitemap. Starting indexing submission...`);

// Authorize JWT client
jwtClient.authorize(async (err) => {
  if (err) {
    console.error("Authentication failed:", err.message);
    process.exit(1);
  }

  console.log("Authentication successful!");

  const indexing = google.indexing('v3');

  // Submit each URL to Google Indexing API
  // Note: Daily limit is 200 requests by default.
  const batchLimit = 200;
  const urlsToSubmit = urls.slice(0, batchLimit);

  for (let i = 0; i < urlsToSubmit.length; i++) {
    const url = urlsToSubmit[i];
    
    // Adding a slight delay (300ms) between requests to avoid rate limit spikes
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    try {
      await indexing.urlNotifications.publish({
        auth: jwtClient,
        requestBody: {
          url: url,
          type: 'URL_UPDATED',
        },
      });
      console.log(`[${i + 1}/${urlsToSubmit.length}] Success: ${url}`);
    } catch (apiErr) {
      console.error(`[${i + 1}/${urlsToSubmit.length}] Failed: ${url} - Error: ${apiErr.message}`);
    }
  }

  console.log("\nIndexing request submission complete!");
});
