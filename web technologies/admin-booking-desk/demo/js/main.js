/*
  main.js (public site)
  Show rooms from JSON and save public requests as Pending reservations.
*/

$(function () {
  const form = document.getElementById("bookingForm");
  const $rooms = $("#roomCards");

  // Save the request only after the shared validation passes.
  if (form) {
    $(form).on("submit", function (event) {
      event.preventDefault();
      $("#bookingFeedback").removeClass("alert alert-success alert-danger").text("");

      const booking = readBookingForm(form, "Pending");
      const error = validateBooking(booking);
      if (!form.checkValidity() || error) {
        $("#bookingFeedback").addClass("alert alert-danger").text(error || "Check the reservation details.");
        return;
      }

      try {
        const bookings = loadBookings();
        booking.id = crypto.randomUUID();
        bookings.push(booking);
        saveBookings(bookings);
        form.reset();
        $("#bookingFeedback").addClass("alert alert-success").text("Reservation request saved. Status: Pending.");
      } catch {
        $("#bookingFeedback").addClass("alert alert-danger").text("Your request could not be saved in this browser.");
      }
    });
  }

  if (!$rooms.length) return;
  const template = document.getElementById("roomCardTemplate");
  const $button = $("#reloadRooms");
  const $message = $("#roomFeedback");

  // Build each card by adding JSON data as text.
  function renderRooms(rooms) {
    $rooms.empty();
    for (const room of rooms) {
      const card = template.content.firstElementChild.cloneNode(true);
      $(card).find('[data-room="name"]').text(room.name);
      $(card).find('[data-room="description"]').text(room.description);
      $(card).find('[data-room="rate"]').text(room.rate + " RON per night · Up to " + room.capacity + " guest(s)");
      $rooms.append(card);
    }
    $message.text(rooms.length ? "" : "No rooms are listed.");
  }

  // Request the public room catalogue over HTTP. The reservation array stays in localStorage.
  function loadRooms() {
    $button.prop("disabled", true);
    $message.removeClass("text-danger").text("Loading rooms…");

    $.getJSON("data/rooms.json")
      .done(function (rooms) {
        if (!Array.isArray(rooms) || !rooms.every(function (room) {
          return room && typeof room.name === "string" && typeof room.description === "string"
            && Number.isFinite(room.rate) && Number.isInteger(room.capacity);
        })) {
          $rooms.empty();
          $message.addClass("text-danger").text("The room list has an invalid format.");
          return;
        }
        renderRooms(rooms);
      })
      .fail(function () {
        $rooms.empty();
        $message.addClass("text-danger").text("Could not load rooms. Try reloading the list.");
      })
      .always(function () {
        $button.prop("disabled", false);
      });
  }

  $button.on("click", loadRooms);
  loadRooms();
});
