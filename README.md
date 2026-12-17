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

## Features

- **Camera or gallery:** **📸 Take photo** opens the phone's camera directly; **🖼️ From gallery** picks an existing photo.
- **Usual items:** save foods you eat often (like a cafe latte with oat milk) under **⭐ My usual items**. Type the numbers, tap **✨ Estimate calories with AI**, or tap **⭐ Save as a usual item** after analyzing a meal. They show as chips under **⭐ Usual items** in Add a meal: tap one, pick the meal type and the servings (½ to 10), and it's added to the selected day without using the AI. Usual items are included in backups.
- **Earlier days:** under **When did you eat it?** in Add a meal, choose Today, Yesterday or **Other day** (any past date). A yellow banner shows when you're not adding to today. On an earlier day the meal gets a typical time for its type (Breakfast 8:30 AM, Lunch 1 PM, Snack 5 PM, Dinner 8 PM). In History, **Add a meal to this day** opens Add a meal set to that date. The choice goes back to Today when the app is reopened.
- **No photo? Describe it:** type what you ate (for example "2 rotis, 1 bowl dal, a little rice") and tap **Estimate from description**. Claude estimates the calories from the text alone. When you give no amounts, it assumes one typical serving and says so. With a photo, the same box adds extra detail, like "extra ghee".
- **Meal type:** every meal is logged at the time you upload it, whenever the photo was taken. Breakfast, Lunch, Snack or Dinner is suggested from the current time: breakfast 4–11 am, lunch 11 am–4 pm, snack 4–7 pm and late night, dinner 7 pm–midnight. You can change the type before or after analyzing, or later from the log.
- **Today:** your daily total with an optional goal, split by meal type, followed by the day's protein, carbs and fat in grams and as a share of calories (protein and carbs count 4 kcal per gram, fat 9). The same breakdown is in each day of History and in the WhatsApp message.
- **Monthly history:** a bar chart of daily totals with the goal line, the average per day, days over goal, and the meals for any day you tap.
- **WhatsApp with the photo:** tapping **Send** next to a saved contact opens the share sheet with the photo (calories printed on it) and the full summary as the caption. You choose WhatsApp and then the contact. **Text only** opens the chat with that contact directly, without the photo. WhatsApp doesn't let web apps attach a photo to a specific number.
- **Daily summary on WhatsApp:** **Send today's summary** in the Today card (or **Send this day's summary** on any day in History) shows a preview of the day: total against your goal, each meal grouped by Breakfast/Lunch/Snack/Dinner, and protein/carbs/fat. Tap **Send** next to a contact to open their WhatsApp chat with it ready, or send it to any chat or group.
- **Backup / restore:** your history and contacts are stored on the phone. **Download backup** saves a file, and **Restore backup** brings it back, for example on a new phone.
- **App icon:** with Add to Home Screen, the app gets its own icon and opens full screen.
