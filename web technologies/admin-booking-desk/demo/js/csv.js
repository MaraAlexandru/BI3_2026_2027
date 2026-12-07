/*
  csv.js

  encode(headers, rows) returns CSV text.
  parse(text) returns an array of rows, including the header row.
  Cells can contain commas, double quotes and line breaks.
*/

const Csv = {
  // Put quotes around cells that contain CSV separators.
  encode(headers, rows) {
    return [headers, ...rows].map(function (row) {
      return row.map(function (cell) {
        const text = String(cell);
        return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
      }).join(",");
    }).join("\r\n");
  },

  // Read each cell and keep line breaks that occur inside quotes.
  parse(text) {
    const source = text.replace(/^\uFEFF/, "");
    const rows = [];
    let row = [];
    let cell = "";
    let quoted = false;
    let quoteClosed = false;

    function finishCell() {
      row.push(cell);
      cell = "";
      quoteClosed = false;
    }

    function finishRow() {
      finishCell();
      if (row.some(function (value) { return value.trim() !== ""; })) rows.push(row);
      row = [];
    }

    for (let i = 0; i < source.length; i++) {
      const character = source[i];
      if (quoted) {
        if (character !== '"') {
          cell += character;
        } else if (source[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          quoted = false;
          quoteClosed = true;
        }
      } else if (character === ",") {
        finishCell();
      } else if (character === "\r" || character === "\n") {
        finishRow();
        if (character === "\r" && source[i + 1] === "\n") i++;
      } else if (quoteClosed) {
        throw new Error("Unexpected text after a quoted CSV field.");
      } else if (character === '"') {
        if (cell !== "") throw new Error("A CSV quote must start at the beginning of a field.");
        quoted = true;
      } else {
        cell += character;
      }
    }

    if (quoted) throw new Error("A quoted CSV field is missing its closing quote.");
    finishRow();
    return rows;
  }
};
