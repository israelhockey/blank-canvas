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

- Keep managed email templates and their server-only sender in `src/lib/email-templates`; the authenticated `/lovable/email/transactional/preview` route supports the Emails dashboard without exposing a send endpoint.
- Keep server environment loading out of client defines; alias only React Email's legacy entities/lib imports to the hoisted v4 copy, leaving modern entities subpaths to resolve against each importer's compatible version.
- Keep owner-authorized Google Calendar integration separate from the existing read-only calendar feed; show a setup-needed state until an App User Connector client is linked, so consent is never falsely presented as available.
- The Settings Sync Google Calendar button uses the existing read-only ICS subscription, not OAuth; reuse the saved feed token and never claim subscription completion from merely opening Google.

## Sites Ops dashboard (lead hub)
- Booking, commercial walkthrough and quick-lead requests are also posted to the owner's Sites Ops dashboard by `sendLeadToHub(leadId)` in `src/lib/hub.server.ts` (called beside `customerForLead` in each handler). It reads the saved lead with the service role, never throws, times out after 4 s, sends `notify: false` and the lead id as `external_id` so the dashboard skips duplicates. `SITES_OPS_LEADS_URL` overrides the endpoint; `off` disables it.
