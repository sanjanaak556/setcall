# SetCall

SetCall is a small, browser-based call sheet planner for film shoots. Create
shoot-day details, add scenes and cast call times, then view, print, or share a
read-only call sheet.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, and check the code with
`npm run lint`.

## Saving and sharing

Call sheets are saved in the current browser's local storage. There is no
account or server-side database, so saved sheets are not synced between
browsers or devices.

Sharing creates a self-contained URL with the call sheet data in its URL
fragment. The recipient can open it without signing in or accessing the
sender's browser storage. The link is a snapshot: changes made later require a
new link. Anyone with the link can see the included shoot and cast details, so
only share information that is appropriate for the recipients.
