# Mrida Infra administration

Open /admin directly. The dashboard is absent from public navigation. The login email is an account identifier, not a mailbox. To change your password, choose **Change password** in the sidebar, enter your current password and confirm the new one. All sessions end immediately.

For first-time setup or recovery, run the following from the project directory.

```powershell
node scripts/admin.mjs admin@mridainfra.com
```

Save the generated password in a password manager. The script prints it once and invalidates existing sessions. SQLite stores the login email and salted scrypt hash. No server restart is needed. Run the script against the same MRIDA_DATA_DIR as the server.

## Local SQLite hosting

Use a single Node.js server (Node 24 or 26) with HTTPS and a persistent writable volume. Run npm ci, npm run build and npm start. Configure the reverse proxy to preserve the browser's Host, forward the actual client IP, and limit request bodies to 9 MB. Use localhost for local testing.

SQLite stores messages, traffic, session records, published content and uploaded photos under .mrida/site.db. You can set MRIDA_DATA_DIR to an absolute directory outside the public web root before building and running. Use the same directory for both. Back up the directory with the server stopped or use SQLite's online backup feature. Ephemeral storage will lose changes. Keep the database and .env.local private.

## Netlify preparation

Run `npm run build:netlify` with Node 24 to check required settings, local media paths and the production build. This command does not publish the site. The homepage reads the configured database during the build, so both the build runner and the deployed functions need Atlas network access. A local IP rule alone does not provide this. Confirm an appropriate outbound network arrangement for the selected plan before deployment. Keep the database user scoped to the application database.

Keep the Netlify base directory at the repository root. Use the build command and publish directory from `netlify.toml` and the Next.js adapter. Check that the functions runtime is Node 24. Keep secrets out of Git, client-side variables and build logs. Do not attach production secrets to untrusted previews.

Before changing DNS, verify the preview's homepage video, Turnkey slider, portfolio lightbox, sign-in, contact and photo workflows. Check media range responses (206) and the Instagram cards. Keep existing mail records intact.

### Instagram

The homepage and `/api/social-reviews` share the same server-side feed. Eight saved posts, counts, captions and original links are in `src/data/instagram.json`. Their thumbnails and avatar are under `public/media/instagram`. No WordPress server is required. The badge says Instagram for this saved set.

For automatic updates, connect the professional @mrida_infra account through Meta's Instagram API with Instagram Login. Supply an Instagram user access token with the instagram_business_basic permission in `INSTAGRAM_ACCESS_TOKEN` in .env.local and in Netlify's private build and function settings. Never expose the token to client code. Rebuild after configuring or rotating the token. Check that `instagram.status` in `/api/social-reviews` is `live`. The site requests updates on a 30-minute revalidation interval. Reels use image thumbnails. If the API fails, returns no valid posts or the token expires, the saved set appears again. Renew the token before it expires.

### Media

Deploy `public/media` with the application. The two MP4 files are separate portrait and landscape versions. The 300 WebP files under `sequence` are individually requested by the Turnkey slider. Keep their numbering intact. Files under `.mrida` are local and excluded from Git. Keep the original masters backed up separately. Replace media under a new URL when changes need to appear immediately, as browser caching lasts a day.

### Storage configuration

SQLite remains the local default. The Netlify configuration selects Node 24 and MongoDB. Before enabling hosting, supply MRIDA_STORAGE=mongodb, MONGODB_URI, MONGODB_DB, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY and CLOUDINARY_API_SECRET through Netlify for both builds and functions. Use separate preview credentials and data. Rebuild when switching storage modes. The homepage reads content at build time.

Changing the mode does not copy any records. Before a cutover, back up SQLite, migrate the administrator hash and email, inquiries (including their ID counter), visits and content, and replace local photo URLs with verified Cloudinary URLs. Do not transfer sessions. Compare records and test login, inquiries, chart updates and photo replacement before switching traffic. Keep the original database for rollback.

Only for a fresh MongoDB database or deliberate password recovery, use `node scripts/admin.mjs admin@example.com --mongodb` with MongoDB mode enabled. This resets the account and revokes sessions. No setup script runs on build or startup. Uploaded photos use Cloudinary in this mode. The original public assets still ship with the site.

## Using the dashboard

- Overview shows 30 days of analytics in India time. Visitors are distinct consenting browsers. New and total inquiries cover the full inbox. Use refresh for new data.
- Inquiries stores website form submissions. Direct WhatsApp, phone and email conversations stay in those apps. Search the inbox and mark follow-up status.
- Project chart publishes counts to the homepage. Total projects and ongoing projects are calculated from the slices.
- Gallery manages the animated home showcase. Portfolio manages each room category. Publish one photo at a time. Publishing refreshes the editor, so save before editing another card. Replacing or removing an upload deletes it from the database. Keep originals separately.
- Sessions expire after eight hours. Sign out when finished.

