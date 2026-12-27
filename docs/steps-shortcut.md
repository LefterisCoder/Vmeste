# The "Vmeste steps" Shortcut

A web app cannot read Apple Health, so each iPhone sends its own steps with a Shortcut. One person builds it once, shares it as an iCloud link, and both use the same one. Everyone pastes their own private code, which Vmeste makes under **Settings → Set up on this iPhone**.

The names below are the English ones. They can differ a little between iOS versions.

## Build it once

In the Shortcuts app, tap **+**, name the Shortcut `Vmeste steps`, and add these actions in this order:

1. **Text**: your code, `vmeste_…`. Tap the result, rename it to `Code`.
2. **Find Health Samples**: Type is **Steps**, Start Date is in the last **7 days**. Group by **Day**. Turn **Limit** off.
3. **Repeat with Each** over the health samples. Inside it:
   1. **Format Date**: the repeat item's **Start Date**. Date Format **Custom**, format string `yyyy-MM-dd`.
   2. **Round Number**: the repeat item's **Value**, to the **Ones Place**.
   3. **Text**: `{"date":"Formatted Date","steps":Rounded Number}`, with the two results in place of the names. Keep the straight quotes `"`. The rounded number has no quotes around it.
4. **Combine Text** after the repeat: the **Repeat Results**, with a **Custom** separator `,`.
5. **Text**: `{"days":[Combined Text]}`, again with the result in place of the name.
6. **Get Contents of URL**: `https://xjsotjayjwplovlyoxso.supabase.co/functions/v1/steps`
   - Method **POST**
   - Header `Authorization` with the value `Bearer Code`, using the `Code` result
   - Request Body **File**, and choose the text from action 5

Run it. Allow it to read steps and to send to that address, always. Add **Show Content** at the end while testing. It should say `Steps saved`. Then compare the numbers in Vmeste with the Health app, above all with an Apple Watch. If they are too high, add a filter on **Source** in action 2.

## Share it without your code

1. Open the Shortcut's details, then **Setup**, and add an import question for the text of action 1: "Paste your Vmeste code".
2. Clear the default answer, so that your code is not part of the shared version.
3. Remove **Show Content**, then share it with **Copy iCloud Link**.
4. Open the link yourself first and check that your code is not in it. If it was, make a new code in Vmeste. The old one stops working at once.
5. Put the link in `src/app/core/config/steps-shortcut.ts`.

## Let it run by itself

Everyone does this on their own iPhone: in **Automation**, add **App**, choose apps that are opened often and keep **Opened**. Then add the action **Run Shortcut** with `Vmeste steps`. Older versions of iOS ask for **Run Immediately** instead. There is no "every hour", and a locked iPhone does not share steps, so opening an app is the best moment.

## What the endpoint does

`POST` with `Authorization: Bearer <code>`:

```json
{
  "days": [
    { "date": "2026-12-25", "steps": 9900 },
    { "date": "2026-12-26", "steps": 6800 }
  ]
}
```

| Answer | Meaning                                                 |
| ------ | ------------------------------------------------------- |
| 200    | Saved. Sending the same again is harmless.              |
| 400    | No usable days: a wrong format, or all of them too old. |
| 401    | Wrong or replaced code.                                 |

Days older than about a week are left out. A lower number never replaces a higher one, because a locked iPhone can report 0. A correction made in the app always wins.
