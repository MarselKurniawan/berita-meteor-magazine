<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Berita Meteor
- Articles, Shorts, and public site settings are stored in Cloud; public loaders share a bounded query and admin writes require a server-validated role, so drafts and configuration cannot be edited by readers.
- Store uploaded media as private bucket references and resolve signed URLs for published content, so unpublished media stays protected.
- Keep one root auth subscriber and a client-only authenticated layout, so refresh and sign-out preserve secure session boundaries.
- Use leaf metadata from CMS settings and per-article SEO fields, so saved editorial changes also reach search previews.
- Ad placements use stable position IDs and independent campaigns in site settings; only an explicit apply-all action copies a design across positions.
- ArticleCover renders the optional cover video and image poster consistently across home, lists, and articles; video URLs must never be used as SEO image metadata.
- Rich article content is validated Tiptap JSON stored alongside legacy paragraphs and rendered as allowlisted React elements, never raw HTML, to preserve formatting safely.
- Comments accept public plain-text submissions only on published articles; server-validated admins soft-delete on the article and retain a private paginated history.
- Editorial uploads use the native Storage API with per-upload XMLHttpRequest progress; the generated auth client supplies the session and is never modified.
- Partner-contact campaigns resolve their CTA from the editable site phone setting; regular campaigns retain their own destinations.
- Resolve Lovable asset paths through a shared URL helper without rewriting immutable asset pointers; external hosting must load the same media.
- New editorial accounts are invited by a server-validated admin; public signup is disabled to keep account creation controlled.
- Advertising customization uses validated semantic palettes and sandboxed HTTPS embeds, never raw script or HTML in the page, to isolate third-party content.
