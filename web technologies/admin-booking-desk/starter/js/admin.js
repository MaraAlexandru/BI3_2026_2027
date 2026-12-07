/*
  admin.js (Cedar House Hotel)
  Complete reception sign-in, the reservation dashboard and CSV.
*/

const sessionKey = "wt-bi3-cedar-hotel-staff";

// TODO (Step 9): Return true only if the session flag is present.
// The starter opens the dashboard so students can test Steps 5 to 8.
function canOpenDashboard() {
  return true;
}

$(function () {
  const $login = $("#loginForm");

  if ($login.length) {
    $login.on("submit", function (event) {
      event.preventDefault();
      // TODO (Step 9): Check the fields and classroom credentials.
      // Set a sessionStorage flag and open #dashboard when the credentials match.
      $("#loginFeedback").text("Complete Step 9 to enable sign-in.").prop("hidden", false);
    });
  }

  const form = document.getElementById("adminBookingForm");
  const $rows = $("#bookingRows");
  const $search = $("#searchInput");
  const $status = $("#statusFilter");
  let bookings = [];
  let editingId = null;

  // TODO (Step 5): Read the shared register. Show an error if it cannot be read.
  function reloadRegister() {}

  // TODO (Step 5): Clone #bookingRowTemplate for each item and fill the cells as text.
  // Store the stable reservation ID in data-id on each row.
  function renderTable(visibleBookings) {}

  // TODO (Step 6): Find one record by ID and prefill the editor.
  function editBooking(id) {}

  // TODO (Step 6): Restore the editor's title and clear its current ID.
  function resetEditor() {}

  // TODO (Step 6): Confirm, remove the item by ID, save the new array and refresh.
  function deleteBooking(id) {}

  // TODO (Step 7): Combine the text search and status filter without changing bookings.
  function getVisibleBookings() { return bookings; }

  // TODO (Step 8): Calculate all three statistics from the full array.
  function renderStatistics() {}

  // TODO (Step 10): Export all records with Csv.encode().
  function exportCsv() { $("#csvFeedback").text("Complete Step 10 to export reservations."); }

  // TODO (Step 10): Parse, validate and append only valid rows. Give them new IDs.
  function importCsv() { $("#csvFeedback").text("Complete Step 10 to import reservations."); }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    // TODO (Step 6): Validate the form. Add a new record or update the one with editingId.
    // Read the latest array before saving. Keep the original ID when editing.
    $("#adminFeedback").text("Complete Step 6 to save reservations.");
  });

  // TODO (Steps 5 to 9): Bind row actions with delegation, reset, filters and sign out.
  // Listen for the hotel:view event and reload the register for the dashboard view.
  $("#exportCsv").on("click", exportCsv);
  $("#importCsv").on("click", importCsv);
});
