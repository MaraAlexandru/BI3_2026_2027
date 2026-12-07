# Hotel Website and Reservation Desk

Build a small hotel website and its reception dashboard using the supplied Bootstrap starter. Personalise the hotel name and presentation text. Keep the four public views and the two reception views connected inside the supplied index.html. Follow the English Student Implementation Guide. Use fictitious guest details.

## Requirements

- Present the hotel on Home, About and Rooms. Keep the navigation consistent and use JavaScript and jQuery to build the room catalogue from the JSON embedded in the HTML. Show an error if reading fails.
- Validate the public reservation form. Save valid requests as Pending in a shared localStorage array. Display a success message in the public page.
- Show those requests in the reception dashboard. Add, edit, confirm, cancel and delete reservations. Keep the same ID when editing and ask for confirmation before deleting.
- Combine live search with the status filter. Display the total, confirmed and upcoming counts from the full register.
- Implement classroom sign-in and sign-out. Use sessionStorage for the staff session.
- Export the saved register as CSV. Import valid rows, skip invalid rows, show both counts and handle malformed input.

## Grading (10 points)

- Default point, 1 p
- Connected public and reception interfaces with personalised content, 1 p
- Public form validation and shared localStorage workflow, 2 p
- Dashboard CRUD and persistent updates, 2 p
- Combined search, status filter and three statistics, 1 p
- Classroom sign-in and sign-out, 1 p
- CSV import and export with error handling, 1 p
- Room catalogue from JSON with error feedback, 1 p

Partial credit is available for working features.

## Submission

Upload one ZIP containing the HTML, scripts, sample data, image files and vendor libraries. Keep the folder structure. Extract the ZIP and open index.html directly in Chrome or Edge. Test the entire flow from the public form to the reception dashboard.

Filename format `Lastname_Firstname_SpecialtyYear_Discipline_HOTELBOOKING.zip`

Example `Popescu_Andrei_BI3_WT_HOTELBOOKING.zip`
