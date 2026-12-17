# Afrisource Data Systems Ltd — website

Static site: no database, no server code. Works on any free static host.

## Publish (pick one, all free)
- GitHub Pages: create a repository, upload every file in this folder (keep the folder layout), then Settings > Pages > Deploy from branch > main / root.
- Netlify: drag this folder onto app.netlify.com/drop.
- Cloudflare Pages or Vercel: create a project and upload the folder.
Use the same host as www.olakunleogunjobi.com if you want everything in one place.

## Your domain
The site assumes https://www.afrisourcedatasystems.com. If you register a different domain,
find and replace that address in every .html file, robots.txt and sitemap.xml.
On GitHub Pages, also add a file named CNAME containing just your domain.

## Turning on a "Soon" menu later
1. Build the real page and save it over its holding page
   (space-weather.html, insights.html, careers.html, partners.html or portal.html).
2. In assets/site.js, set its flag to true in FEATURES. The "Soon" badges disappear.
3. Add the page to sitemap.xml and remove `noindex` from its <head>.

## After going live (SEO)
- Add the site to Google Search Console and Bing Webmaster Tools and submit sitemap.xml.
- Create a Google Business Profile for the Abuja office.
- Link to the site from examvault.com.ng, profready.com, olakunleogunjobi.com and LinkedIn.
- Switch the contact email to an address on your own domain (e.g. info@...) when ready.
