# EdSprout reusable business website template

This isolated branch is the working template test based on the existing Butter & Gold demonstration website. The live `main` branch has not been changed.

## Reusable website

- Five pages: Home, About, Products & Services, Gallery and Contact.
- Responsive mobile navigation and layout.
- Business identity, logo, copy, colours and page structure are prepared by EdSprout for each client.
- Product/service catalogue with descriptions, prices, photographs and featured items.
- Business contact details, WhatsApp, opening hours, social links and gallery images.
- Business story, vision, mission and core values.

## Client editing model

The site uses Pages CMS. A manager can invite a client by email as a CMS collaborator. The client does not need a GitHub account or direct repository access. A collaborator can edit only the content and media exposed in `.pages.yml`; the website source code and design files are not part of the editor. Basic collaborators are available on the hosted Free plan.

The client editor is deliberately limited to:
- Phone number, WhatsApp number, address and opening hours.
- Short business description.
- Social profile links.
- Gallery photographs.
- Existing product/service entries and new product/service entries, including prices and photographs.

The logo, brand colours, main layout, page structure, vision, mission and core values are kept under EdSprout's control. The CMS configuration uses `settings.content.merge: true` so fields not exposed to clients remain in the content file when clients save updates. Whole content files cannot be created or deleted from the editor.

Pages CMS free collaborators can manage the content and media that are exposed in the configuration. If stricter per-field or per-media permissions become necessary, Pages CMS Pro offers custom roles at an additional per-project cost. We are not relying on Pro for the initial workflow.

## Preparing a client website

1. Create a separate repository from the master template for that business.
2. Insert the client's approved identity, copy, colours, logo, photographs and product/service details.
3. Connect that repository to its own Cloudflare Pages project.
4. Test the five pages, mobile layout, images, links and WhatsApp actions.
5. Invite the client by email to the Pages CMS project.
6. Test the client's editing view and confirm that a saved content change appears on the published website.

## Current test status

- This is still a branch inside the Butter & Gold repository, not yet a separate client repository.
- The live Butter & Gold `main` branch and live site have not been changed.
- The template branch has not yet been deployed as a second live website.
- A real client collaborator invitation and end-to-end edit/publish test have not yet been completed.
- No client data or paid service has been used.
