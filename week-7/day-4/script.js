
// Week 7 Day 4: Cards for my list (Tailwind)
// First: copy ALL your code from week-7/day-1-your-turn/script.js
// and paste it at the bottom of this file, under these steps.
// The Stuck? boxes are on the Moodle page.

// Step 1: one card per result
//   - Make a function called makeCard that takes item.
//   - Inside it: make name (books: item.title, actors: item.person.name).
//   - Make a div called card with the classes: bg-white rounded-xl shadow p-4
//   - Picture, only if it exists (see the table on Moodle). Classes:
//       w-full h-64 object-cover rounded-lg mb-3
//   - The name in an h2. Classes: text-lg font-semibold
//   - The info line in a p. Classes: text-sm text-slate-500
//   - Move your ★ Add button code from search() into makeCard. Classes:
//       mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100
//   - Put the h2, p and button inside card. Last line: return card.
//   - In search(), replace everything inside your forEach with:
//       results.appendChild(makeCard(item));

// Step 2: a grid (in index.html, not here)
//   - Give <div id="results"> the classes: grid gap-4 sm:grid-cols-2 lg:grid-cols-3

// Step 3: on my list = gold ring
//   - In makeCard, right after the card's classes:
//       if myList includes name, card.classList.add("ring-2", "ring-amber-400")
//   - In the ★ Add click, after addToList(name), add the same two classes.
//   - In showList(), delete the Bootstrap className line.


// Week 7 Day 2: YOUR list. Same 4 steps as the TV/Movie Journal, your own code.
// More help and Stuck? boxes are on the Moodle page.

const searchBox = document.getElementById("search-box");
const searchButton = document.getElementById("search-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");
const myListBox = document.getElementById("my-list");
const clearButton = document.getElementById("clear-btn");

let myList = [];


// Step 1: search and show each result with a ★ Add button
//   - Make an async function called search.
//   - Inside it: make url with backticks. Use your URL from Moodle and put
//     ${searchBox.value} where "dune" or "lauren" was.
//   - Fetch url into response, then response.json() into data.
//   - Make items: books use data.docs, actors use data.
//   - Set results.textContent to "".
//   - forEach over items:
//       - make name: books use item.title, actors use item.person.name
//       - make an li called row with the text name
//       - make a button called addButton with the text "★ Add".
//         When it is clicked, call addToList(name).
//       - put addButton inside row, then row inside results
//   - After the function: searchButton calls search on click.

async function search() {
  const url = `https://api.tvmaze.com/search/people?q=${searchBox.value}`;
  const response = await fetch(url);
  const data = await response.json();
  const items = data;

  results.textContent = "";
  statusText.textContent = "";

  if (items.length === 0) {
    statusText.textContent = "Nothing found.";
    return;
  }

  items.forEach(function (item) {
    results.appendChild(makeCard(item));
  });
}

searchButton.addEventListener("click", search);


// Week 7 Day 4: Make one card per actor

function makeCard(item) {
  const name = item.person.name;
  const country = item.person.country?.name || "Unknown";

  const card = document.createElement("div");
  card.className = "bg-white rounded-xl shadow p-4";

  // Part 5: Gold ring if the actor is already on my list

  if (myList.includes(name)) {
    card.classList.add("ring-2", "ring-amber-400");
  }

  // Part 3: Add a picture if the actor has one

  if (item.person.image) {
    const picture = document.createElement("img");
    picture.src = item.person.image.medium;
    picture.alt = name;
    picture.className = "h-64 mx-auto rounded-lg mb-3";
    card.appendChild(picture);
  }

  const title = document.createElement("h2");
  title.className = "text-lg font-semibold";
  title.textContent = name;

  const info = document.createElement("p");
  info.className = "text-sm text-slate-500";
  info.textContent = country;

  const addButton = document.createElement("button");
  addButton.className = "mt-3 text-sm border rounded-full px-3 py-1 hover:bg-amber-100";
  addButton.textContent = "★ Add";

  addButton.addEventListener("click", function () {
    addToList(name);

    // Part 5: Show the gold ring immediately
    card.classList.add("ring-2", "ring-amber-400");
  });

  card.appendChild(title);
  card.appendChild(info);
  card.appendChild(addButton);

  return card;
}


// Step 2: add a name to myList, and save it
//   - Make a function called addToList that takes name.
//   - Push name into myList.
//   - Save myList in localStorage as "myList" (use JSON.stringify).
//   - Call showList().

function addToList(name) {
  if (myList.includes(name)) return;

  myList.push(name);
  localStorage.setItem("myList", JSON.stringify(myList));
  showList();
}


// Step 3: show my list
//   - Make a function called showList.
//   - Set myListBox.textContent to "".
//   - forEach over myList: make an li called row with the text name.
//     Add row to myListBox.

function showList() {
  myListBox.textContent = "";

  myList.forEach(function (name) {
    const row = document.createElement("li");
    row.textContent = `★ ${name}`;
    myListBox.appendChild(row);
  });
}


// Step 4: load my list when the page opens (not inside a function)
//   - Get "myList" from localStorage into a variable called saved.
//   - If saved has something, JSON.parse it into myList.
//   - Call showList().

const saved = localStorage.getItem("myList");

if (saved) {
  myList = JSON.parse(saved);
}

showList();


// Bonus 1: Clear my list

clearButton.addEventListener("click", function () {
  myList = [];
  localStorage.removeItem("myList");
  showList();

  // Remove gold rings when the list is cleared
  results.querySelectorAll(".ring-2").forEach(function (card) {
    card.classList.remove("ring-2", "ring-amber-400");
  });
});


// Part 6: My notes form

const noteName = document.getElementById("note-name");
const noteStars = document.getElementById("note-stars");
const noteText = document.getElementById("note-text");
const noteSaveButton = document.getElementById("note-save");
const notesBox = document.getElementById("notes");

let notes = [];

// Save a new note

function saveNote() {
  const note = {
    name: noteName.value,
    stars: Number(noteStars.value),
    text: noteText.value
  };

  notes.unshift(note);
  localStorage.setItem("notes", JSON.stringify(notes));
  showNotes();
}

noteSaveButton.addEventListener("click", saveNote);

// Display saved notes as cards

function showNotes() {
  notesBox.textContent = "";

  notes.forEach(function (note) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-xl shadow p-4";

    const title = document.createElement("h3");
    title.className = "font-semibold";
    title.textContent = note.name;

    const stars = document.createElement("p");
    stars.className = "text-amber-500";
    stars.textContent = "★".repeat(note.stars);

    const text = document.createElement("p");
    text.className = "text-sm text-slate-500";
    text.textContent = note.text;

    card.appendChild(title);
    card.appendChild(stars);
    card.appendChild(text);
    notesBox.appendChild(card);
  });
}

// Load saved notes when the page opens

const savedNotes = localStorage.getItem("notes");

if (savedNotes) {
  notes = JSON.parse(savedNotes);
}

showNotes();
