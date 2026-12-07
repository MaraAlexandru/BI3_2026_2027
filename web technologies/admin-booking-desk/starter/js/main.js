/*
  main.js (public site)
  Complete the public reservation form and the room catalogue.
*/

$(function () {
  const form = document.getElementById("publicBookingForm");
  const $rooms = $("#roomCards");

  if (form) {
    $(form).on("submit", function (event) {
      event.preventDefault();

      // TODO (Step 3): Read the public form and set the status to Pending.
      // Validate it, assign a new ID and append it to the shared array.
      // Save the array and show success or failure in #bookingFeedback.
      $("#bookingFeedback").text("Complete Step 3 to save public requests.");
    });
  }

  if (!$rooms.length) return;

  // TODO (Step 4): Clone #roomCardTemplate for each room and fill the fields as text.
  function renderRooms(rooms) {}

  // TODO (Step 4): Read the JSON text inside #roomData and use JSON.parse().
  // Render the rooms on success and show a useful message in catch.
  // Optional: if hosted over HTTP, read data/rooms.json with $.getJSON().
  function loadRooms() {
    $("#roomFeedback").text("Complete Step 4 to load the room list.");
  }

  $("#reloadRooms").on("click", loadRooms);
  document.addEventListener("hotel:view", function (event) {
    if (event.detail === "rooms") loadRooms();
  });
});
