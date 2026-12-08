# Website maintenance

Keep index.html and ascend.html focused on markup; styles and scripts live in assets/. Bump the asset query version in HTML when changing assets. Preview source is generated in Acend's v13-horizon-preview branch, using node scripts/build-horizon.mjs --preview. Publish to preview-v13.html; existing horizon-preview-11.html redirects there. Do not maintain separate full preview copies.

Run node scripts/check-site.mjs before publishing. For an APK release, publish both stable and versioned APKs with matching SHA-256 and byte count in latest.json in the same commit, after verifying signing and upgrade compatibility. Site CI checks these files and scripts. GitHub Pages deployment is still separate: inspect the actual deployment result and live page before sharing. CI is not yet a mandatory deployment gate. Never publish secret keys or personal profile data.
