/*
  main.js (public site)
  Complete the public reservation form and the room catalogue.
*/

$(function () {
  const form = document.getElementById("bookingForm");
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

  // TODO (Step 4): Request data/rooms.json with $.getJSON().
  // Render the results on success and give feedback on failure.
  function loadRooms() {
    $("#roomFeedback").text("Complete Step 4 to load the room list.");
  }

  $("#reloadRooms").on("click", loadRooms);
  loadRooms();
});
