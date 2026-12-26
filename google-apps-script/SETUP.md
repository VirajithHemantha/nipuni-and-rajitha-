1. Open the Google Sheet, then Extensions > Apps Script.
2. Replace everything in the editor with the contents of code.gs and save.
3. Choose the `setup` function, click Run and allow the permissions. This creates the RSVP and Wishes tabs.
4. Click Deploy > New deployment > Web app.
5. Execute as: Me. Who has access: Anyone.
6. Deploy and copy the Web app URL (it ends in /exec).
7. Paste it into `formEndpoint` in src/config.ts.

If the script changes later: Deploy > Manage deployments > Edit > New version. The URL stays the same.
code.ts in the project root is the same script.
