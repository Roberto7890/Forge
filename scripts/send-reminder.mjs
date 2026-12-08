// Sends Forge's daily reminder to your phone. Run by .github/workflows/reminder.yml.
// Needs three GitHub secrets: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION.
import webpush from 'web-push';

const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, PUSH_SUBSCRIPTION, VAPID_SUBJECT } = process.env;
if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !PUSH_SUBSCRIPTION) {
  console.log('Reminder secrets are not set yet — skipping. See README step 6.');
  process.exit(0);
}
webpush.setVapidDetails(VAPID_SUBJECT || 'mailto:forge-reminders@users.noreply.github.com', VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);

// PUSH_SUBSCRIPTION can hold one code, or several (one per phone) as a JSON list: [ {...}, {...} ]
let subs = JSON.parse(PUSH_SUBSCRIPTION);
if (!Array.isArray(subs)) subs = [subs];

let failed = 0;
for (const sub of subs) {
  try {
    await webpush.sendNotification(sub, JSON.stringify({ type: 'daily' }), { TTL: 6 * 3600 });
    console.log('Reminder sent.');
  } catch (e) {
    failed++;
    console.error(`Send failed (${e.statusCode || ''}): ${e.body || e.message}`);
    if (e.statusCode === 404 || e.statusCode === 410)
      console.error('This phone’s reminder code has expired. Open Forge → Profile → Daily reminder, copy the new code and update the PUSH_SUBSCRIPTION secret.');
  }
}
process.exit(failed === subs.length ? 1 : 0);
