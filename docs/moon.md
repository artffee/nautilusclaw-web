# Moon Reef / Лунният риф

Open /moon. The default story needs no login, AI, analytics or storage. The UI offers local speech voices only. A grown-up sets a session PIN. Reload resets the PIN and timer, so this is a shared activity, not account protection. With a grown-up, point the camera at an object and sample its central colour. Closing the dialog, switching tabs or leaving ends capture. Test permission denial, interruption, device speech and camera shutoff on a real phone over HTTPS before release.

## Optional private preview only

On step 3 a grown-up can request selection between two authored endings. Disabled unless MOON_ORIGIN (exact HTTPS origin), MOON_PREVIEW_TOKEN (random, at least 32 characters), MOON_MODEL and MOON_ANTHROPIC_KEY are configured on the server. Keep disabled for public traffic. The preview code is a temporary operator credential, never a provider key. Set platform rate limits and provider spend caps before enabling. The model receives only a fixed prompt built from three allowlisted choices. No model prose reaches the child. Review consent, data handling and provider terms before use with families.

Run node --test tests/moon*.mjs. The simulated DOM and mocked provider do not test physical hardware. Keep the existing deployed /api/chat function as described in README. Do not deploy from this branch without first confirming its preservation.
