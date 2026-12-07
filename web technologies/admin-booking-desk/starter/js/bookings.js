/*
  bookings.js

  Shared by the public reservation form and the admin dashboard.
  Use these functions in both places so both pages work with the same array.
*/

const bookingStorageKey = "wt-bi3-cedar-hotel-reservations";
const bookingColumns = ["id", "guestName", "email", "roomType", "checkIn", "checkOut", "guests", "status"];
const roomCapacity = { "Single Room": 1, "Double Room": 2, "Twin Room": 2, "Family Room": 4 };
const bookingStatuses = ["Pending", "Confirmed", "Cancelled"];

// TODO (Step 1): Read the key, parse the JSON and check that it contains an array.
// Return [] for a missing key. Throw a clear error if saved data is invalid.
function loadBookings() { return []; }

// TODO (Step 1): Store the full array as a JSON string under bookingStorageKey.
function saveBookings(bookings) {}

// TODO (Step 2): Read the form values. Use valueAsNumber for guests.
// Return the same guest, room and date fields for both forms. Keep the passed status.
function readBookingForm(form, status) {}

// TODO (Step 2): Return the first error message, or "" when the reservation is valid.
// Check required values, email, date order, room capacity and status.
function validateBooking(booking) {}

// TODO (Step 8): Build today's local date as YYYY-MM-DD using new Date().
function localDate() {}
