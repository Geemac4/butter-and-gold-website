# EdSprout reusable business website template

This branch is a working template test based on the existing Butter & Gold demonstration website. The live `main` branch is not changed.

## What is reusable

- Five-page website: Home, About, Products & Services, Gallery, Contact.
- Mobile-friendly navigation and responsive layout.
- Business name, business type, tagline, description, phone, WhatsApp, address and opening hours.
- Logo, homepage image, gallery photographs and social profile links.
- Business story, vision, mission and core values.
- Product/service catalogue with descriptions, prices, photographs and featured items.
- Four starter colour palettes plus optional custom brand colour values.

## Preparing a new business website

1. Copy this template into a separate repository for the new business.
2. Replace the sample content in `content/site.json` and `content/products.json`.
3. Add the client's approved logo and photographs through the CMS media area.
4. Check all five pages on mobile and desktop.
5. Deploy that business repository as its own Cloudflare Pages project.
6. Test the published link and contact/WhatsApp actions before handover.

## Important access rule

Do not invite a client as a normal GitHub repository collaborator just to let them edit website content. Repository write access can expose more than the approved content fields. Pages CMS uses GitHub-backed editing, so a safe, restricted client editing route still needs to be confirmed before giving clients direct access. Until then, EdSprout should handle small content changes on request.

## Current test status

- This is an isolated branch in the Butter & Gold repository, not a separate client repository.
- The live Butter & Gold `main` branch and live site have not been changed.
- This branch has not yet been deployed as a second live website.
- No client data or paid service has been used.
