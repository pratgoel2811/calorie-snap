# Calorie Snap

Pick a meal photo from your gallery. Claude estimates the calories and macros, and you send the summary to your contacts on WhatsApp.

## Run it

```bash
npm install
export ANTHROPIC_API_KEY=sk-ant-...   # from https://console.anthropic.com
npm start                            # http://localhost:3000
```

## Put it online (Render, free)

1. Create an empty repository on GitHub (it can be private) and push this folder to it:
   ```bash
   git remote add origin https://github.com/<you>/calorie-snap.git
   git push -u origin main
   ```
2. Sign in at https://render.com with GitHub. Choose **New → Blueprint** and pick the repository. Render reads `render.yaml`.
3. When Render asks for `ANTHROPIC_API_KEY`, paste your key, then click **Apply**. After a couple of minutes you get a link like `https://calorie-snap-xxxx.onrender.com`.
4. Open that link on your phone and choose **Add to Home Screen** (Safari: Share button; Chrome: ⋮ menu).

On the free plan the app goes to sleep after 15 minutes of inactivity, so the first photo after a break can take about 30 extra seconds.

Anyone with the link can use the app, and their photos are billed to your API key. Keep the link private.

## Meal log

Every photo you analyze is added to **Today**, with a running total and an optional daily goal. Earlier days appear under **History**. The WhatsApp message includes today's total and how much of your goal is left. Like contacts, the log is stored only in this phone's browser: clearing browser data, or switching phones or browsers, starts it fresh.

## How WhatsApp sending works

- **Send** next to a saved contact opens WhatsApp with the summary already typed in. You tap send.
- **Share with photo** opens your phone's share sheet so you can send the photo and the summary to any chat or group.

Contacts are saved only in your browser on that device.

Sending fully automatically (no tap) needs the WhatsApp Business Cloud API or Twilio. That means a business number and approved message templates.
