KAVITH THENUKA PORTFOLIO — SUPABASE EDITION
===========================================

WHAT IS CONNECTED
- Public portfolio reads the "main" record from Supabase table public.portfolio_content.
- Admin signs in using Supabase Authentication (email + password).
- Admin changes are saved to Supabase and are shared with all website visitors.
- Skills, Services, Projects, Experience, Education, Profile, About, Contact and Social links are saved together in the JSONB content field.
- Backup and Restore are retained.

FILES
- index.html, style.css, script.js: public portfolio
- admin.html, admin.css, admin.js: admin dashboard
- supabase-config.js: Supabase project URL and publishable key

IMPORTANT SECURITY
- The key in supabase-config.js is a Supabase publishable key. It is intended to be used in a browser.
- Never put a Supabase secret key or service_role key in these files.
- Database security depends on Row Level Security (RLS). The SQL policies should allow public SELECT, and allow INSERT/UPDATE/DELETE only when auth.uid() equals the Admin User UID.
- Do not create broad write policies for all authenticated users.
- Admin authentication is Supabase Auth; the old local demo password is no longer used.

HOW TO USE
1. Extract this ZIP into a folder.
2. Upload the whole folder to your hosting provider, keeping all files in the same folder.
   For local testing, use VS Code with the Live Server extension and open index.html through Live Server. Avoid relying on file:// double-click if your browser blocks local module/network requests.
3. Open admin.html through the same hosted site.
4. Sign in using the exact admin email and password you created under Supabase > Authentication > Users.
5. Edit the portfolio and click Save changes.
6. Open/refresh the public website. The updated information is loaded from Supabase.

SUPABASE PROJECT
Project URL: https://qsjcqfxserecyidxcqbc.supabase.co
Table: public.portfolio_content
Record key: section = main

IF LOGIN DOES NOT WORK
- Check that the admin user exists under Supabase > Authentication > Users.
- Use that user's email and password (not the database password).
- If email confirmation is enabled, confirm the email or mark the user confirmed in the Supabase dashboard.
- Check browser Developer Tools Console for errors.

IF SAVE FAILS
- Confirm RLS is enabled on public.portfolio_content.
- Confirm the public SELECT policy exists.
- Confirm INSERT, UPDATE and DELETE policies compare auth.uid() with the exact Admin User UID.
- Ensure the old broad authenticated-user write policies have been removed.
- Check the error message shown in the admin panel.

NOTE
This is a plain HTML, CSS and JavaScript website using the Supabase JavaScript client CDN. No framework is required. An internet connection is required for Supabase and the client library.


SEO FILES ADDED
---------------
- index.html: title, meta description, canonical URL, robots directives, Open Graph, Twitter Card and Person structured data.
- sitemap.xml: sitemap for the public homepage.
- robots.txt: allows public pages and asks crawlers not to index admin.html.
- favicon.svg: browser tab icon.
- og-image.png: social sharing preview image.

After uploading all files to the GitHub repository root, check these URLs:
https://construction10.github.io/kavith-thenuka-portfolio/robots.txt
https://construction10.github.io/kavith-thenuka-portfolio/sitemap.xml

SEO does not guarantee a Google ranking. Submit the sitemap in Google Search Console after verifying the site.
