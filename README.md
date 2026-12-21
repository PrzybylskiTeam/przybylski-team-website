# Przybylski Team website

Public website at https://przybylskiteam.com, hosted by GitHub Pages from the existing repository. Nathan authorized launch December 4, 2026. See docs/LAUNCH-2026-12-04.md for scope and source checks.

## Maintain content

Edit data/properties.json for the team's own listings and completed transactions. Verify price, status, represented side, permission and source before publishing. Keep land area separate from interior square footage. Never infer a closing date. Nathan's standing permission covers the team's own listings and sold homes. Hide records when current availability cannot be established. The 21 featured sold records are a collection, not a claim to a current total.

The site uses a manually maintained collection. No MLS/IDX feed is connected. Douglas at GEBOR is the proposed contact for approved access and integration requirements. Property search links currently open the team's Agresti site.

Reviews preserve complete consumer wording where available in data/reviews.json; incomplete entries remain explicitly labeled. No review feed is connected. Team portraits are in assets/images. Matched property cover photographs are stored in assets/images/properties, with source URLs in data/photo-sources.json. The public Families helped counter is maintained from Brokermint in data/site.json and is separate from the featured sold collection. This is a verified snapshot, not an automatic CRM sync.

## Contact

Phone, text and email links are available. The contact form posts directly to Formspree endpoint mwlbplqj, configured for PrzybylskiTeam@TryAgresti.com. The page confirms an accepted submission, blocks concurrent sends, and preserves entered text on failure. No CRM or Ylopo enrollment is connected. Monitor the Formspree plan submission allowance and inbox delivery.

## Validate and publish

Run node scripts/check.mjs and node --check assets/js/app.js. Publish changes through GitHub, preserving CNAME and existing DNS. Confirm the Pages build and public HTTPS pages after release. Previous commits provide rollback. scripts/launch.mjs is a historical one-time migration and should not be rerun on launched pages.

## Website analytics

GA4 stream G-RVMK3PX8KL (Przybylski Team website) is installed on all pages with optional analytics consent. Eastern reporting time; advertising signals disabled in code. Events: page_view, view_listing (listing_id), contact_click (contact_method), generate_lead only after Formspree confirms acceptance. No form contents are sent to Analytics. Campaign labels and public listing IDs are retained; other query strings are omitted. Privacy page and footer preferences explain and control collection. Search Console HTML verification remains in index.html. Do not remove it.

## Phone call bookings

Contact page embeds the Google Calendar appointment schedule owned by natesellserie@gmail.com. Thirty-minute phone calls, every day 10 a.m.–7 p.m. America/New_York, three-hour minimum notice, fifteen-minute buffer, sixty-day booking horizon. Requires name, email, phone, and reason for call. Google sends organizer and attendee calendar invitations. Checks only Nate\'s primary calendar (free-plan limitation); Nathan explicitly chose this on December 15, 2026 and will maintain busy blocks there. Family and Follow Up Boss calendars are not checked. Edit hours, availability, questions and invitations in the Google Calendar booking schedule, not the website HTML. Public embed: https://calendar.google.com/calendar/appointments/schedules/AcZssZ1AhG801I4a9OM6lGNmxk9TEDGUbVRbr5ktR78_sg0G909RxOLrZe8CpeZk78p4V04iqoH-74MV?gv=true

## Scheduled upkeep

Read current main and docs/UPKEEP.md before editing. Verify team representation, public listing facts, complete authorized review wording, and unique closed transaction IDs. Keep conflicting values unchanged and record the conflict. Publish with an expected-head lease, run repository validation, confirm the Pages deployment and affected live pages. Preserve all contact, booking, analytics, branding and domain settings.
