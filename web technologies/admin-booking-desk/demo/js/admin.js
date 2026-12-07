/*
  admin.js (Linden Hotel)
  Reception edits the same reservation array created by the public form.
*/

$(function () {
  const sessionKey = "wt-bi3-linden-hotel-staff";
  const $login = $("#loginForm");

  if ($login.length) {
    // Classroom credentials only. A real login requires server-side authentication.
    const demoUser = "reception";
    const demoPassword = "demo123";

    $("#fillDemo").on("click", function () {
      $("#username").val(demoUser);
      $("#password").val(demoPassword);
      $("#loginFeedback").prop("hidden", true);
    });

    $login.on("submit", function (event) {
      event.preventDefault();
      const username = $("#username").val().trim();
      const password = $("#password").val();
      const $error = $("#loginFeedback");

      if (!username || !password) {
        $error.text("Enter a username and password.").prop("hidden", false);
        return;
      }
      if (username !== demoUser || password !== demoPassword) {
        $error.text("The username or password is incorrect.").prop("hidden", false);
        return;
      }

      try {
        sessionStorage.setItem(sessionKey, "yes");
        window.location.href = "admin-dashboard.html";
      } catch {
        $error.text("This browser could not start the demo session.").prop("hidden", false);
      }
    });
    return;
  }

  // This classroom session flag keeps the workflow visible during the demonstration.
  try {
    if (sessionStorage.getItem(sessionKey) !== "yes") {
      window.location.replace("admin-login.html");
      return;
    }
  } catch {
    window.location.replace("admin-login.html");
    return;
  }

  const form = document.getElementById("bookingForm");
  const rowTemplate = document.getElementById("bookingRowTemplate");
  const $rows = $("#bookingRows");
  const $search = $("#searchInput");
  const $status = $("#statusFilter");
  const $csv = $("#csvText");
  const editableFields = bookingColumns.slice(1);
  let bookings = [];
  let editingId = null;

  // Write an accessible Bootstrap message as text.
  function showMessage(message, isError = false) {
    $("#adminFeedback").attr("class", "alert " + (isError ? "alert-danger" : "alert-success")).text(message);
  }

  // Reload the register when the page opens or another tab saves a request.
  function reloadRegister() {
    try {
      bookings = loadBookings();
    } catch {
      bookings = [];
      showMessage("The saved register could not be read.", true);
    }
    refresh();
  }

  // Read the latest array before writing so an earlier tab does not drop newer requests.
  function changeBookings(update) {
    try {
      const updated = update(loadBookings());
      saveBookings(updated);
      bookings = updated;
      refresh();
      return true;
    } catch (error) {
      showMessage(error.message || "The register could not be saved.", true);
      return false;
    }
  }

  // Apply search and status together without modifying the saved array.
  function getVisibleBookings() {
    const query = $search.val().trim().toLowerCase();
    const status = $status.val();

    return bookings.filter(function (booking) {
      const matchesText = booking.guestName.toLowerCase().includes(query) || booking.email.toLowerCase().includes(query);
      return matchesText && (!status || booking.status === status);
    });
  }

  // Build rows from the filtered list and store the stable ID on each row.
  function renderTable(visibleBookings) {
    $rows.empty();
    for (const booking of visibleBookings) {
      const row = rowTemplate.content.firstElementChild.cloneNode(true);
      row.dataset.id = booking.id;
      row.querySelectorAll("[data-field]").forEach(function (cell) {
        cell.textContent = booking[cell.dataset.field];
      });
      $rows.append(row);
    }

    $("#emptyMessage").prop("hidden", visibleBookings.length > 0)
      .text(bookings.length === 0 ? "No reservations yet." : "No reservations match your filters.");
  }

  // Statistics use the entire register, including rows hidden by filters.
  function renderStatistics() {
    const today = localDate();
    let confirmed = 0;
    let upcoming = 0;

    for (const booking of bookings) {
      if (booking.status === "Confirmed") confirmed++;
      if (booking.checkIn >= today && booking.status !== "Cancelled") upcoming++;
    }

    $("#totalBookings").text(bookings.length);
    $("#confirmedBookings").text(confirmed);
    $("#upcomingBookings").text(upcoming);
  }

  // Refresh keeps the current search and filter values.
  function refresh() {
    renderTable(getVisibleBookings());
    renderStatistics();
  }

  // Copy the chosen reservation into the editor and remember its ID.
  function editBooking(id) {
    const booking = bookings.find(item => item.id === id);
    if (!booking) return;

    editingId = id;
    editableFields.forEach(function (field) {
      form.elements[field].value = booking[field];
    });
    $("#formTitle").text("Edit reservation");
    form.elements.guestName.focus();
  }

  // Drop edit mode when the form is cleared.
  function resetEditor() {
    editingId = null;
    $("#formTitle").text("New reservation");
  }

  // Confirm before removing the reservation from the latest array.
  function deleteBooking(id) {
    if (!window.confirm("Delete this reservation?")) return;
    if (changeBookings(current => current.filter(booking => booking.id !== id))) {
      if (editingId === id) form.reset();
      showMessage("Reservation deleted.");
    }
  }

  // Export every saved row, including reservations hidden by a filter.
  function exportCsv() {
    try {
      const rows = loadBookings().map(booking => bookingColumns.map(field => booking[field]));
      $csv.val(Csv.encode(bookingColumns, rows));
      $("#csvFeedback").text("Exported " + rows.length + " record(s).");
    } catch {
      $("#csvFeedback").text("The saved register could not be exported.");
    }
  }

  // Check rows with the same validator used by both forms.
  function importCsv() {
    try {
      const [header, ...rows] = Csv.parse($csv.val());
      if (!header || header.length !== bookingColumns.length || !header.every((field, i) => field === bookingColumns[i])) {
        throw new Error("Use the header row from Export CSV.");
      }
      const accepted = [];
      let skipped = 0;
      for (const row of rows) {
        if (row.length !== bookingColumns.length) {
          skipped++;
          continue;
        }
        const booking = Object.fromEntries(bookingColumns.map((field, i) => [field, row[i].trim()]));
        booking.guests = booking.guests === "" ? NaN : Number(booking.guests);
        if (validateBooking(booking)) {
          skipped++;
          continue;
        }
        booking.id = crypto.randomUUID();
        accepted.push(booking);
      }
      if (accepted.length && !changeBookings(current => [...current, ...accepted])) {
        $("#csvFeedback").text("Import cancelled because the register could not be saved.");
        return;
      }
      $("#csvFeedback").text("Imported " + accepted.length + " record(s). Skipped " + skipped + " invalid row(s).");
    } catch (error) {
      $("#csvFeedback").text("Could not import CSV. " + error.message);
    }
  }

  // Create or update. An edit preserves the original ID.
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const booking = readBookingForm(form, form.elements.status.value);
    const error = validateBooking(booking);
    if (!form.checkValidity() || error) {
      showMessage(error || "Check the reservation details.", true);
      return;
    }

    const id = editingId;
    booking.id = id ?? crypto.randomUUID();
    const saved = changeBookings(function (current) {
      if (id === null) return [...current, booking];
      if (!current.some(item => item.id === id)) throw new Error("This reservation was removed in another tab.");
      return current.map(item => item.id === id ? booking : item);
    });
    if (saved) {
      form.reset();
      showMessage(id === null ? "Reservation saved." : "Reservation updated.");
    }
  });

  // Delegate row actions because renderTable replaces the rows.
  form.addEventListener("reset", resetEditor);
  $rows.on("click", ".edit-booking", function () { editBooking($(this).closest("tr")[0].dataset.id); });
  $rows.on("click", ".delete-booking", function () { deleteBooking($(this).closest("tr")[0].dataset.id); });
  $search.on("input", refresh);
  $status.on("change", refresh);
  $("#exportCsv").on("click", exportCsv);
  $("#importCsv").on("click", importCsv);
  $("#signOut").on("click", function () {
    sessionStorage.removeItem(sessionKey);
    window.location.replace("admin-login.html");
  });

  // The storage event runs in other tabs from the same origin.
  window.addEventListener("storage", function (event) {
    if (event.storageArea === localStorage && (event.key === bookingStorageKey || event.key === null)) reloadRegister();
  });

  reloadRegister();
});
