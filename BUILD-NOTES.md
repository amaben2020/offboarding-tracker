# Build notes: issues found and fixed

These are the problems that actually came up during this build, in order.

1. **A blank stored amount counted as paid.** The first version of `normalizeEmployee` used `Number(value)`. `Number("")` and `Number(null)` both return `0`, so a blank final pay in saved data looked like a recorded ₦0, and the exit could close early.

   - Fix: added a `parseAmount` helper that treats blank, missing, invalid and negative values as "not entered".
   - Test: the `normalizeEmployee` cases.

2. **The server check passed against the wrong app.** Port 8765 was already used by another local app. The server failed without showing an error, and `curl` returned 200 from the other app, so the check looked like it passed.

   - Fix: checked the port was free with `lsof`, and confirmed the page `<title>` before testing.

3. **Checkboxes disappeared in the clearance grid.** A global `min-width: 0` on inputs let flexbox shrink the checkboxes to nothing on some rows. Seen in a screenshot.

   - Fix: `flex: none` on the checkbox, and wider grid columns so the Done/Pending pill fits.

4. **The naira total broke mid-number on phones.** "₦570,000.5" wrapped to a second line holding "0" at 375px wide.

   - Fix: the final pay card spans the full row on small screens.

5. **Editing details could undo a clearance (React version).** The edit form copied the whole employee object into its state. Saving would write back a stale copy of the clearances and final pay, so a clearance ticked while the form was open was lost.

   - Fix: `cleanDetails` builds only the four detail fields.
   - Tests: a reducer test, and a browser check showing a clearance ticked during an edit survives the save.

6. **The scroll-and-focus effect re-ran on every tick.** It depended on the `editing` object, which changes every time that employee updates.

   - Fix: depend on `editing?.id` instead.

7. **Dates could be a day off (prevented).** `toISOString()` gives the UTC date, a day behind in Lagos between midnight and 1am. That would put the overdue flag on the wrong day.
   - Fix: `todayISO()` builds the local date, and `formatDate()` parses YYYY-MM-DD as a local date.

## Verified in the browser (production build)

- **Add employee:** works, and shows the "added" confirmation.
- **Status flow:** Not Started → In Progress → Ready for Final Pay → Closed.
- **Dashboard:** the totals update as clearances and final pay change.
- **Filters:** the status chips, department filter and search each narrow the list correctly.
- **Edit:** the form fills with the employee's details, saves, and returns to "Add employee".
- **Persistence:** a refresh keeps the data, and corrupt saved data loads as an empty list.
- **Safe display:** HTML typed into a name shows as plain text.
- **Console:** no errors.
