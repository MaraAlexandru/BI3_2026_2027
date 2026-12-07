/*
  bookings.js

  This script is loaded by the public reservation form and the admin dashboard.
  Both pages use the same localStorage key, fields and validation rules.
*/

const bookingStorageKey = "wt-bi3-linden-hotel-reservations";
const bookingColumns = ["id", "guestName", "email", "roomType", "checkIn", "checkOut", "guests", "status"];
const roomCapacity = { "Single Room": 1, "Double Room": 2, "Twin Room": 2, "Family Room": 4 };
const bookingStatuses = ["Pending", "Confirmed", "Cancelled"];

// Read the whole register and let each page report invalid stored data.
function loadBookings() {
  const raw = localStorage.getItem(bookingStorageKey);
  if (raw === null) return [];

  const bookings = JSON.parse(raw);
  if (!Array.isArray(bookings) || !bookings.every(function (booking) {
    return booking && typeof booking.id === "string" && booking.id !== "" && validateBooking(booking) === "";
  })) {
    throw new Error("Invalid saved reservations.");
  }
  if (new Set(bookings.map(booking => booking.id)).size !== bookings.length) {
    throw new Error("Duplicate reservation IDs.");
  }
  return bookings;
}

// Save the array as one JSON value.
function saveBookings(bookings) {
  localStorage.setItem(bookingStorageKey, JSON.stringify(bookings));
}

// Read the same fields from either form. The public form always creates Pending requests.
function readBookingForm(form, status) {
  return {
    guestName: form.elements.guestName.value.trim(),
    email: form.elements.email.value.trim(),
    roomType: form.elements.roomType.value,
    checkIn: form.elements.checkIn.value,
    checkOut: form.elements.checkOut.value,
    guests: form.elements.guests.valueAsNumber,
    status
  };
}

// Confirm that the date is a real calendar date written as YYYY-MM-DD.
function isBookingDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

// Return the first validation error. An empty string means the record is valid.
function validateBooking(booking) {
  if (typeof booking.guestName !== "string" || booking.guestName.trim() === "") return "Enter the guest name.";
  if (typeof booking.email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(booking.email)) {
    return "Enter a valid email address.";
  }
  if (!Object.hasOwn(roomCapacity, booking.roomType)) return "Select a room type.";
  if (!isBookingDate(booking.checkIn) || !isBookingDate(booking.checkOut) || booking.checkOut <= booking.checkIn) {
    return "Check-out must be later than check-in. Enter two valid dates.";
  }
  if (!Number.isInteger(booking.guests) || booking.guests < 1 || booking.guests > roomCapacity[booking.roomType]) {
    return "Enter a guest count within the selected room's capacity.";
  }
  if (!bookingStatuses.includes(booking.status)) return "Select a valid reservation status.";
  return "";
}

// Format a local date for dashboard statistics.
function localDate() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return date.getFullYear() + "-" + month + "-" + day;
}
