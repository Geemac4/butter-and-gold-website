# EdSprout reusable business website template test

This branch is an isolated working copy for testing the reusable website approach. The live Butter & Gold main branch is unchanged.

## What this test is proving

- The same website structure can be reused for another business.
- Each business gets its own content files and media.
- Each business gets its own Pages CMS configuration and publishing connection.
- A business owner must not be able to access another business's content or source code.

## Important isolation decision

Do not put multiple client businesses in one GitHub repository if clients are being given direct GitHub-backed CMS access. Repository write access can expose and change more than the CMS content files.

For independent client editing, the safe simple arrangement is:

1. Keep one master template repository controlled by EdSprout.
2. Create a separate repository from that template for each client.
3. Connect each client repository to its own Pages CMS project and its own free static hosting project.
4. Invite only that client's authorised editor to that client's repository/CMS project.
5. Keep EdSprout as administrator of each client project.

This reuses the same template while keeping client content and permissions separate.

## Current status

This branch is a test copy, not a live client website. The GitHub integration available in this workspace can create branches and files, but does not expose a repository-creation or repository-template action. Therefore, the final independent-repository and owner-permission test still needs that one operation through GitHub's normal interface.

No client data, paid services, custom domain, or production deployment is involved.
