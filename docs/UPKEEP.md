# Website upkeep

## 2026-12-21 — America/New_York

Base main: dd906b4a249b497e2ef2a67d51fe5b6af6aec7d7. Read current main, README, docs/AUDIT-2026-11-13.md and docs/LAUNCH-2026-12-04.md before changes; no earlier scheduled upkeep log existed. Older audit/launch descriptions are historical, not current integration settings.

### Verified changes

- Expanded the existing Katarina Swank Facebook recommendation and J B Zillow review; replaced only their truncated wording with the complete original consumer text. No new review entry, inferred date/rating, or grammar edit. Existing screenshot reuse authorization retained.
- Recorded the confirmed Facebook page in internal integration metadata. Preserved the user-confirmed Dzawa name and all existing review entries.
- Added the broker-verified public Lakeview seller concession: up to $5,000 toward eligible closing costs and/or a rate buydown, subject to lender approval and accepted-offer terms. Restored Shane Harney’s original Google spelling “relator”; no consumer grammar corrected.
- No listing price/status, property photograph, event or production count changed. Thirty-three unique transaction IDs were returned as closed for the two verified team users; shared records deduplicated. Families helped remains 33. No private transaction details copied into the website or this log.

### Reviewed sources and limits

- [BoldTrail BackOffice](https://my.brokermint.com/): Agresti account, both team users, all returned participant transaction pages (176 unique records, below 1,000-record limit). 33 unique closed records; no increase from the previous verified count. Current team seller/pending records also checked. Private contract prices are never substituted for public listing prices.
- [Team broker profile](https://team.tryagresti.com/erie-office/alexis-and-nate-przybylski): current featured listings show Lakeview at $194,900 and West Lake at $88,999. [Individual Lakeview detail](https://przybylskiteam.tryagresti.com/search/detail/272929548) finished loading and confirmed active, $194,900, MLS 194458 and the public $5,000 seller concession with conditions; no upcoming open house displayed.
- [Zillow profile](https://www.zillow.com/profile/AlexisNatePrzybylski): live browser shows 23 sales, two for-sale properties and eight reviews. Recent sales already in the featured collection. Browser values supersede stale search-engine snapshots for this check. All eight reviewer identities match existing entries; J B expanded. Zillow property history still shows Andrews Park pending at $194,900 and West Lake at $88,999.
- [Google reviews](https://maps.app.goo.gl/sVFNAjqcumCKHVKeA): short link failed in web retrieval but succeeded in the signed-in browser. Eight reviews and all eight existing reviewer identities visible; no new reviewer identified. No assumption that a failed web fetch meant no changes.
- [Facebook](https://www.facebook.com/profile.php?id=61592413332077): saved session accessible without credentials. Three recommendations exposed (Katarina, Charlotte, Ennis), all already present; older screenshot recommendations retained. Katarina expanded. Recent visible team posts reviewed through December 6, including December 8 buyer congratulations and the original Lakeview listing; no independently verified upcoming open house obtained.
- GEBOR/MLS direct feed remains unconnected. Public syndicated pages are corroborating sources, not a direct MLS review. Expired December 12 Lakeview promotion remains disabled; no new event published.

### Conflicts / next resume point

- ACTIONABLE: Lakeview price conflict: broker profile/live Zillow $194,900; BackOffice $189,900; website last verified $199,900. Retain last verified website value pending current MLS/broker confirmation. Do not use an old syndicated “OPEN TODAY” label to recreate the expired December 12 event.
- West Lake: broker/live Zillow $88,999 versus stale BackOffice $129,900. Retained $88,999; no price increase inferred.
- Cranberry is pending in BackOffice; its private contract amount is not a verified public asking price. Keep unpublished until public listing facts and an approved matching photo are verified. Chestnut seller-side pending record likewise lacks a verified public display package. Do not publish buyer-only pending transactions as team listings.
- Existing Dzawa text differs from the live J B review while the separate mdeonzawa review is present. Preserve explicit user name correction and existing text; resolve source attribution before merging/removing anything.
- Next run: read this log and fresh main; recheck conflicts and broker detail availability, upcoming event dates, new closed IDs and review identities. Expand review controls as needed. Alert only on a newly actionable change/blocker; avoid repeating unchanged conflicts.

### Release

First review restoration release: [5a03d9984a0ac255bca4b7e5ee8c0f25de5300da](https://github.com/PrzybylskiTeam/przybylski-team-website/commit/5a03d9984a0ac255bca4b7e5ee8c0f25de5300da). Follow-up content release adds the verified concession and original Google spelling. Verified content release: [db1b7268d6cad2ee1519ca82ddb6c24962d74596](https://github.com/PrzybylskiTeam/przybylski-team-website/commit/db1b7268d6cad2ee1519ca82ddb6c24962d74596). Repository validation passed: eight pages, local assets/links, 26 authorized photo files, 23 featured sold records, unchanged 33 counter; app.js syntax passed. Analytics consent/privacy validation also passed. [Pages run 50828023683](https://github.com/PrzybylskiTeam/przybylski-team-website/actions/runs/50828023683) completed successfully for the verified content release. Live reviews.html confirmed both complete endings, no excerpt labels for those entries, Dzawa retained, and original “relator” spelling. Live property.html?id=303-e-lakeview-blvd confirmed the exact concession sentence and retained $199,900 pending conflict resolution. This final log-only commit records the observed release; it changes no public page/data.

## 2026-12-21 — Lakeview correction requested by Nathan

Read fresh main 715a3758fa8f831a579ac73962aabaa7b0ab04b1 and the prior upkeep log. Nathan directed use of Zillow public price and full description and removal of past-tense representation from unclosed listings. Live Zillow detail (52577646, MLS 194458) expanded with See more: for sale $194,900; price history confirms $5,000 reduction on December 20. Broker public listing corroborates $194,900. This explicit source direction resolves the previous website price hold; retain BackOffice discrepancy only for internal reconciliation, never as public asking price. Updated price, complete description, source and verification date. Card rendering now displays “Represented the …” only when status is sold; internal represented-side metadata retained. No counter, review, CRM, booking, contact, analytics or domain changes. Validate repository, rendering of active/pending/sold cards, app syntax and analytics; publish with fresh-head lease and verify Pages plus live homepage/listings/detail. Release SHA is the commit containing this entry in Git history.

Verified release: [a47d980eda3ca72c497a7dc94a562bb4117d3de0](https://github.com/PrzybylskiTeam/przybylski-team-website/commit/a47d980eda3ca72c497a7dc94a562bb4117d3de0); [Pages run 50831606326](https://github.com/PrzybylskiTeam/przybylski-team-website/actions/runs/50831606326) succeeded. Repository checks, app syntax, active/pending/sold representation rendering and analytics consent/privacy checks passed. Live listings and Lakeview detail confirmed $194,900, For sale, December 21 verification date, full Zillow description, and no unclosed representation label. Homepage checked; Families helped stays 33. This log-only follow-up preserves public content.
