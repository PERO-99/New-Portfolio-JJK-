# Validation • 17 December 2026
Node 24, Next 16 webpack production, Linux Chromium headless via Playwright. The sandbox blocks network adapter enumeration so local Next commands used an external Node preload returning an empty interface list. No workaround in shipped code.

Lint, typecheck, production build and npm test passed. Test covers viewport overflow, hash targets, menu dismissal with Escape, skill switching, intro skip at 390, natural intro at 1440, forward and reverse chapter jumps, work CTA, VAYU link, history back/forward and reload. Other widths use reduced motion. No page errors or HTTP errors in local test. External profile, social and project URLs returned HTTP 200 in separate checks. No calls or emails sent.

Local first contentful paint in ms, single unthrottled run at 880px height. This can include the intro and does not measure readiness.



Remaining checks include physical phones, Safari, Firefox, Edge, throttled connections, screen readers, full contrast, Lighthouse and field Core Web Vitals. No WCAG certification or performance scores claimed. Confirm third-party cover image rights before public launch. The preview samples browser frames at scripted scroll offsets. Playback speed is illustrative.
390 [ [ 'first-paint', 168 ], [ 'first-contentful-paint', 168 ] ]
1440 [ [ 'first-paint', 176 ], [ 'first-contentful-paint', 176 ] ]
320 [ [ 'first-paint', 96 ], [ 'first-contentful-paint', 96 ] ]
375 [ [ 'first-paint', 88 ], [ 'first-contentful-paint', 88 ] ]
768 [ [ 'first-paint', 152 ], [ 'first-contentful-paint', 152 ] ]
1024 [ [ 'first-paint', 132 ], [ 'first-contentful-paint', 132 ] ]
1920 [ [ 'first-paint', 148 ], [ 'first-contentful-paint', 148 ] ]

The 1152 × 720 film is sampled in Chromium and encoded at 18 fps. It shows a scripted scroll, with cuts from the project index to Allies and Contact. It is not a benchmark. The crow uses two animated SVG wings and changes position with scroll. Character artwork remains intact on moving layers. No character rigging or lip-sync is included.
