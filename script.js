/* =====================================================
   EVENTLY
   EVENT BOOKING DASHBOARD
===================================================== */


/* =====================================================
   DEFAULT EVENT DATA
===================================================== */

const defaultEvents = [

  {
    id: 1,

    title: "Future of Product Design",

    category: "Design",

    date: "2026-09-03",

    location: "Chennai Design Hub",

    price: 799,

    attendees: 320,

    image:
      "assets/images/future-product-design.webp",

    description:
      "Explore emerging product design trends, systems thinking, AI-assisted design, and the future of digital experiences.",
  },


  {
    id: 2,

    title: "Frontend Developers Summit",

    category: "Technology",

    date: "2026-09-08",

    location: "Tech Park Auditorium",

    price: 999,

    attendees: 580,

    image:
      "assets/images/frontend-developers-summit.webp",

    description:
      "A practical conference for developers exploring modern frontend technologies, performance, accessibility, and scalable interfaces.",
  },


  {
    id: 3,

    title: "Startup Growth Meetup",

    category: "Business",

    date: "2026-09-12",

    location: "Innovation Centre",

    price: 499,

    attendees: 180,

    image:
      "assets/images/startup-growth-meetup.webp",

    description:
      "Meet founders, entrepreneurs, and product leaders while learning practical strategies for growing digital businesses.",
  },


  {
    id: 4,

    title: "Creative Music Night",

    category: "Music",

    date: "2026-09-15",

    location: "The Arena Chennai",

    price: 699,

    attendees: 900,

    image:
      "assets/images/creative-music-night.webp",

    description:
      "An evening of live performances, independent artists, creative collaborations, and unforgettable music.",
  },


  {
    id: 5,

    title: "UX Research Workshop",

    category: "Design",

    date: "2026-09-18",

    location: "Design Studio",

    price: 599,

    attendees: 95,

    image:
      "assets/images/ux-research-workshop.webp",

    description:
      "Learn practical UX research techniques including interviews, usability testing, synthesis, and insight generation.",
  },


  {
    id: 6,

    title: "AI & Web Innovation",

    category: "Technology",

    date: "2026-09-22",

    location: "Digital Convention Centre",

    price: 1199,

    attendees: 430,

    image:
      "assets/images/ai-web-innovation.webp",

    description:
      "Discover how artificial intelligence is changing web products, development workflows, and digital experiences.",
  },


  {
    id: 7,

    title: "Creative Business Forum",

    category: "Business",

    date: "2026-09-26",

    location: "Business Lounge",

    price: 399,

    attendees: 210,

    image:
      "assets/images/creative-business-forum.webp",

    description:
      "A focused event for creative professionals interested in freelancing, entrepreneurship, branding, and business growth.",
  },


  {
    id: 8,

    title: "Indie Artists Festival",

    category: "Music",

    date: "2026-10-02",

    location: "Phoenix Grounds",

    price: 899,

    attendees: 1200,

    image:
      "assets/images/indie-artists-festival.webp",

    description:
      "Celebrate independent artists and discover new sounds across multiple stages in a creative outdoor festival.",
  },

];


/* =====================================================
   LOAD STORAGE
===================================================== */

let events =
  JSON.parse(
    localStorage.getItem("eventlyEvents")
  ) || defaultEvents;


let bookings =
  JSON.parse(
    localStorage.getItem("eventlyBookings")
  ) || [];


/* =====================================================
   APP STATE
===================================================== */

let currentFilter = "all";

let currentSearch = "";

let currentSort = "date";

let currentView = "dashboard";

let selectedEventId = null;

let cancelBookingId = null;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const eventList =
  document.getElementById("eventList");

const searchInput =
  document.getElementById("searchInput");

const sortSelect =
  document.getElementById("sortSelect");

const eventModal =
  document.getElementById("eventModal");

const ticketModal =
  document.getElementById("ticketModal");

const cancelModal =
  document.getElementById("cancelModal");

const modalBookBtn =
  document.getElementById("modalBookBtn");


/* =====================================================
   STORAGE
===================================================== */

function saveData() {

  localStorage.setItem(
    "eventlyEvents",
    JSON.stringify(events)
  );

  localStorage.setItem(
    "eventlyBookings",
    JSON.stringify(bookings)
  );
}


/* =====================================================
   DATE HELPERS
===================================================== */

function formatDate(dateString) {

  const date =
    new Date(
      dateString + "T00:00:00"
    );

  return date.toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  );
}


function getToday() {

  const today =
    new Date();

  const year =
    today.getFullYear();

  const month =
    String(
      today.getMonth() + 1
    ).padStart(2, "0");

  const day =
    String(
      today.getDate()
    ).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


function updateCurrentDate() {

  const date =
    new Date();

  const formatted =
    date.toLocaleDateString(
      "en-US",
      {
        weekday: "long",
        month: "long",
        day: "numeric",
      }
    );

  document.getElementById(
    "currentDate"
  ).textContent =
    formatted.toUpperCase();
}


/* =====================================================
   CURRENCY
===================================================== */

function formatPrice(price) {

  if (price === 0) {
    return "Free";
  }

  return `₹${price.toLocaleString("en-IN")}`;
}


/* =====================================================
   ESCAPE HTML
===================================================== */

function escapeHTML(value) {

  const element =
    document.createElement("div");

  element.textContent =
    value;

  return element.innerHTML;
}


/* =====================================================
   BOOKING CHECK
===================================================== */

function isBooked(eventId) {

  return bookings.some(
    (booking) =>
      booking.eventId === eventId
  );
}


/* =====================================================
   GET BOOKING
===================================================== */

function getBooking(eventId) {

  return bookings.find(
    (booking) =>
      booking.eventId === eventId
  );
}


/* =====================================================
   FILTER EVENTS
===================================================== */

function getFilteredEvents() {

  let filtered =
    [...events];


  /* SEARCH */

  if (currentSearch) {

    filtered =
      filtered.filter(
        (event) => {

          const searchable =
            `${event.title}
             ${event.category}
             ${event.location}`
              .toLowerCase();

          return searchable.includes(
            currentSearch
          );
        }
      );
  }


  /* CATEGORY */

  if (
    currentFilter !== "all"
  ) {

    filtered =
      filtered.filter(
        (event) =>
          event.category ===
          currentFilter
      );
  }


  /* BOOKINGS */

  if (
    currentView === "bookings"
  ) {

    filtered =
      filtered.filter(
        (event) =>
          isBooked(event.id)
      );
  }


  /* TICKETS */

  if (
    currentView === "tickets"
  ) {

    filtered =
      filtered.filter(
        (event) =>
          isBooked(event.id)
      );
  }


  /* SORT */

  if (
    currentSort === "date"
  ) {

    filtered.sort(
      (a, b) =>
        new Date(a.date) -
        new Date(b.date)
    );
  }


  if (
    currentSort === "price-low"
  ) {

    filtered.sort(
      (a, b) =>
        a.price - b.price
    );
  }


  if (
    currentSort === "price-high"
  ) {

    filtered.sort(
      (a, b) =>
        b.price - a.price
    );
  }


  return filtered;
}


/* =====================================================
   RENDER EVENTS
===================================================== */

function renderEvents() {

  const filtered =
    getFilteredEvents();

  eventList.innerHTML = "";


  /* EMPTY */

  if (
    filtered.length === 0
  ) {

    eventList.innerHTML = `

      <div class="empty-state">

        <div class="empty-icon">
          <i class="bi bi-calendar-x"></i>
        </div>

        <h3>
          ${
            currentView === "bookings" ||
            currentView === "tickets"
              ? "No bookings yet"
              : "No events found"
          }
        </h3>

        <p>
          ${
            currentView === "bookings" ||
            currentView === "tickets"
              ? "Explore events and book your next experience."
              : "Try another search or change your filters."
          }
        </p>

      </div>

    `;

    updateStatistics();

    return;
  }


  /* CREATE CARDS */

  filtered.forEach(
    (event) => {

      const booked =
        isBooked(event.id);

      const card =
        document.createElement(
          "article"
        );

      card.className =
        "event-card";


      card.innerHTML = `

        <div class="event-image">

          <img
            src="${escapeHTML(event.image)}"
            alt="${escapeHTML(event.title)}"
            loading="lazy"
          />

          <span class="event-category">
            ${escapeHTML(event.category)}
          </span>

          <span class="event-date">
            ${formatDate(event.date)}
          </span>

        </div>


        <div class="event-content">

          <h3 class="event-title">
            ${escapeHTML(event.title)}
          </h3>

          <p class="event-description">
            ${escapeHTML(event.description)}
          </p>

          <div class="event-meta">

            <span class="event-location">
              <i class="bi bi-geo-alt me-1"></i>
              ${escapeHTML(event.location)}
            </span>

            <span class="event-price">
              ${formatPrice(event.price)}
            </span>

          </div>


          <div class="event-actions">

            <button
              class="event-btn view-btn"
              data-action="view"
              data-id="${event.id}"
              type="button"
            >
              View details
            </button>

            <button
              class="event-btn book-btn ${
                booked ? "booked" : ""
              }"
              data-action="${
                booked ? "ticket" : "book"
              }"
              data-id="${event.id}"
              type="button"
            >
              ${
                booked
                  ? "View ticket"
                  : "Book event"
              }
            </button>

          </div>

        </div>

      `;

      eventList.appendChild(
        card
      );

    }
  );


  updateStatistics();
}


/* =====================================================
   STATISTICS
===================================================== */

function updateStatistics() {

  const totalEvents =
    events.length;

  const totalBookings =
    bookings.length;

  const totalTickets =
    bookings.length;

  const today =
    getToday();

  const happeningToday =
    events.filter(
      (event) =>
        event.date === today
    ).length;


  document.getElementById(
    "eventCount"
  ).textContent =
    totalEvents;


  document.getElementById(
    "bookingCount"
  ).textContent =
    totalBookings;


  document.getElementById(
    "ticketCount"
  ).textContent =
    totalTickets;


  document.getElementById(
    "todayCount"
  ).textContent =
    happeningToday;


  document.getElementById(
    "bookingNavCount"
  ).textContent =
    totalBookings;
}


/* =====================================================
   EVENT DETAILS MODAL
===================================================== */

function openEventModal(id) {

  const event =
    events.find(
      (item) =>
        item.id === id
    );

  if (!event) {
    return;
  }


  selectedEventId =
    id;


  const image =
    document.getElementById(
      "modalEventImage"
    );


  image.innerHTML = `

    <img
      src="${escapeHTML(event.image)}"
      alt="${escapeHTML(event.title)}"
    />

  `;


  document.getElementById(
    "modalEventCategory"
  ).textContent =
    event.category;


  document.getElementById(
    "eventModalTitle"
  ).textContent =
    event.title;


  document.getElementById(
    "modalEventDescription"
  ).textContent =
    event.description;


  document.getElementById(
    "modalEventDate"
  ).textContent =
    formatDate(event.date);


  document.getElementById(
    "modalEventLocation"
  ).textContent =
    event.location;


  document.getElementById(
    "modalEventPrice"
  ).textContent =
    formatPrice(event.price);


  document.getElementById(
    "modalEventAttendees"
  ).textContent =
    `${event.attendees} people`;


  updateModalBookButton();


  eventModal.classList.add(
    "show"
  );

  eventModal.setAttribute(
    "aria-hidden",
    "false"
  );
}


/* =====================================================
   MODAL BOOK BUTTON
===================================================== */

function updateModalBookButton() {

  if (
    selectedEventId === null
  ) {
    return;
  }


  const booked =
    isBooked(
      selectedEventId
    );


  if (booked) {

    modalBookBtn.textContent =
      "View ticket";

    modalBookBtn.classList.add(
      "booked"
    );

  } else {

    modalBookBtn.textContent =
      "Book event";

    modalBookBtn.classList.remove(
      "booked"
    );

  }
}


/* =====================================================
   CLOSE EVENT MODAL
===================================================== */

function closeEventModal() {

  eventModal.classList.remove(
    "show"
  );

  eventModal.setAttribute(
    "aria-hidden",
    "true"
  );

  selectedEventId =
    null;
}


/* =====================================================
   BOOK EVENT
===================================================== */

function bookEvent(id) {

  const event =
    events.find(
      (item) =>
        item.id === id
    );

  if (!event) {
    return;
  }


  if (
    isBooked(id)
  ) {

    openTicketModal(id);

    return;
  }


  const booking = {

    id:
      Date.now(),

    eventId:
      id,

    ticketCode:
      `EVT-${Math.floor(
        100000 +
        Math.random() *
        900000
      )}`,

    bookedAt:
      new Date().toISOString(),

  };


  bookings.push(
    booking
  );


  saveData();

  renderEvents();

  updateStatistics();

  openTicketModal(id);
}


/* =====================================================
   TICKET MODAL
===================================================== */

function openTicketModal(id) {

  const event =
    events.find(
      (item) =>
        item.id === id
    );


  const booking =
    getBooking(id);


  if (
    !event ||
    !booking
  ) {
    return;
  }


  document.getElementById(
    "ticketTitle"
  ).textContent =
    event.title;


  document.getElementById(
    "ticketCode"
  ).textContent =
    booking.ticketCode;


  document.getElementById(
    "ticketDate"
  ).textContent =
    formatDate(event.date);


  document.getElementById(
    "ticketLocation"
  ).textContent =
    event.location;


  ticketModal.classList.add(
    "show"
  );

  ticketModal.setAttribute(
    "aria-hidden",
    "false"
  );
}


/* =====================================================
   CLOSE TICKET
===================================================== */

function closeTicketModal() {

  ticketModal.classList.remove(
    "show"
  );

  ticketModal.setAttribute(
    "aria-hidden",
    "true"
  );
}


/* =====================================================
   OPEN CANCEL MODAL
===================================================== */

function openCancelModal(id) {

  cancelBookingId =
    id;

  cancelModal.classList.add(
    "show"
  );

  cancelModal.setAttribute(
    "aria-hidden",
    "false"
  );
}


/* =====================================================
   CLOSE CANCEL MODAL
===================================================== */

function closeCancelModal() {

  cancelBookingId =
    null;

  cancelModal.classList.remove(
    "show"
  );

  cancelModal.setAttribute(
    "aria-hidden",
    "true"
  );
}


/* =====================================================
   CANCEL BOOKING
===================================================== */

function cancelBooking(id) {

  bookings =
    bookings.filter(
      (booking) =>
        booking.eventId !== id
    );

  saveData();

  closeCancelModal();

  renderEvents();

  updateStatistics();
}


/* =====================================================
   EVENT ACTIONS
===================================================== */

eventList.addEventListener(
  "click",
  (event) => {

    const button =
      event.target.closest(
        "[data-action]"
      );

    if (!button) {
      return;
    }


    const id =
      Number(
        button.dataset.id
      );


    const action =
      button.dataset.action;


    if (
      action === "view"
    ) {

      openEventModal(id);

    }


    if (
      action === "book"
    ) {

      bookEvent(id);

    }


    if (
      action === "ticket"
    ) {

      openTicketModal(id);

    }

  }
);


/* =====================================================
   MODAL BOOK BUTTON
===================================================== */

modalBookBtn.addEventListener(
  "click",
  () => {

    if (
      selectedEventId === null
    ) {
      return;
    }


    if (
      isBooked(
        selectedEventId
      )
    ) {

      const id =
        selectedEventId;

      closeEventModal();

      openTicketModal(id);

      return;
    }


    const id =
      selectedEventId;

    closeEventModal();

    bookEvent(id);

  }
);


/* =====================================================
   SEARCH
===================================================== */

searchInput.addEventListener(
  "input",
  () => {

    currentSearch =
      searchInput.value
        .trim()
        .toLowerCase();

    renderEvents();

  }
);


/* =====================================================
   SORT
===================================================== */

sortSelect.addEventListener(
  "change",
  () => {

    currentSort =
      sortSelect.value;

    renderEvents();

  }
);


/* =====================================================
   FILTER BUTTONS
===================================================== */

document
  .querySelectorAll(
    ".filter"
  )
  .forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          document
            .querySelectorAll(
              ".filter"
            )
            .forEach(
              (item) =>
                item.classList.remove(
                  "active"
                )
            );


          button.classList.add(
            "active"
          );


          currentFilter =
            button.dataset.filter;

          currentView =
            "discover";


          updateSectionTitle();

          renderEvents();

        }
      );

    }
  );


/* =====================================================
   CATEGORY SIDEBAR
===================================================== */

document
  .querySelectorAll(
    ".category-item"
  )
  .forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          currentFilter =
            button.dataset.category;

          currentView =
            "discover";


          document
            .querySelectorAll(
              ".filter"
            )
            .forEach(
              (item) => {

                item.classList.toggle(
                  "active",
                  item.dataset.filter ===
                    currentFilter
                );

              }
            );


          updateSectionTitle();

          renderEvents();

        }
      );

    }
  );


/* =====================================================
   SIDEBAR NAVIGATION
===================================================== */

document
  .querySelectorAll(
    ".nav-item[data-view]"
  )
  .forEach(
    (button) => {

      button.addEventListener(
        "click",
        () => {

          document
            .querySelectorAll(
              ".nav-item"
            )
            .forEach(
              (item) =>
                item.classList.remove(
                  "active"
                )
            );


          button.classList.add(
            "active"
          );


          currentView =
            button.dataset.view;


          currentFilter =
            "all";


          document
            .querySelectorAll(
              ".filter"
            )
            .forEach(
              (item) =>
                item.classList.toggle(
                  "active",
                  item.dataset.filter ===
                    "all"
                )
            );


          updateSectionTitle();

          renderEvents();

        }
      );

    }
  );


/* =====================================================
   SECTION TITLE
===================================================== */

function updateSectionTitle() {

  const title =
    document.getElementById(
      "sectionTitle"
    );


  const description =
    document.getElementById(
      "sectionDescription"
    );


  if (
    currentView ===
    "bookings"
  ) {

    title.textContent =
      "My bookings";

    description.textContent =
      "Manage your upcoming event bookings.";

    return;
  }


  if (
    currentView ===
    "tickets"
  ) {

    title.textContent =
      "My tickets";

    description.textContent =
      "Access your confirmed event tickets.";

    return;
  }


  if (
    currentFilter !==
    "all"
  ) {

    title.textContent =
      `${currentFilter} events`;

    description.textContent =
      `Explore upcoming ${currentFilter.toLowerCase()} events.`;

    return;
  }


  if (
    currentView ===
    "discover"
  ) {

    title.textContent =
      "Discover events";

    description.textContent =
      "Find experiences that match your interests.";

    return;
  }


  title.textContent =
    "Upcoming events";


  description.textContent =
    "Explore events happening near you.";
}


/* =====================================================
   NOTIFICATIONS
===================================================== */

document
  .getElementById(
    "notificationBtn"
  )
  .addEventListener(
    "click",
    () => {

      if (
        bookings.length > 0
      ) {

        alert(
          `You have ${bookings.length} confirmed booking${
            bookings.length > 1
              ? "s"
              : ""
          }.`
        );

      } else {

        alert(
          "You don't have any bookings yet."
        );

      }

    }
  );


/* =====================================================
   SETTINGS
===================================================== */

document
  .getElementById(
    "settingsBtn"
  )
  .addEventListener(
    "click",
    () => {

      alert(
        "Settings panel coming soon."
      );

    }
  );


/* =====================================================
   HELP
===================================================== */

document
  .getElementById(
    "helpBtn"
  )
  .addEventListener(
    "click",
    () => {

      alert(
        "Shortcut: Press '/' to search events."
      );

    }
  );


/* =====================================================
   PROFILE
===================================================== */

document
  .getElementById(
    "profileBtn"
  )
  .addEventListener(
    "click",
    () => {

      alert(
        "Profile options coming soon."
      );

    }
  );


/* =====================================================
   CLOSE EVENT MODAL
===================================================== */

document
  .getElementById(
    "closeEventModal"
  )
  .addEventListener(
    "click",
    closeEventModal
  );


document
  .getElementById(
    "closeEventBtn"
  )
  .addEventListener(
    "click",
    closeEventModal
  );


/* =====================================================
   CLOSE TICKET MODAL
===================================================== */

document
  .getElementById(
    "closeTicketModal"
  )
  .addEventListener(
    "click",
    closeTicketModal
  );


document
  .getElementById(
    "doneTicketBtn"
  )
  .addEventListener(
    "click",
    closeTicketModal
  );


/* =====================================================
   CANCEL BOOKING
===================================================== */

document
  .getElementById(
    "keepBookingBtn"
  )
  .addEventListener(
    "click",
    closeCancelModal
  );


document
  .getElementById(
    "confirmCancelBtn"
  )
  .addEventListener(
    "click",
    () => {

      if (
        cancelBookingId ===
        null
      ) {
        return;
      }


      cancelBooking(
        cancelBookingId
      );

    }
  );


/* =====================================================
   CLICK OUTSIDE MODALS
===================================================== */

eventModal.addEventListener(
  "click",
  (event) => {

    if (
      event.target ===
      eventModal
    ) {

      closeEventModal();

    }

  }
);


ticketModal.addEventListener(
  "click",
  (event) => {

    if (
      event.target ===
      ticketModal
    ) {

      closeTicketModal();

    }

  }
);


cancelModal.addEventListener(
  "click",
  (event) => {

    if (
      event.target ===
      cancelModal
    ) {

      closeCancelModal();

    }

  }
);


/* =====================================================
   KEYBOARD
===================================================== */

document.addEventListener(
  "keydown",
  (event) => {

    /* ESC */

    if (
      event.key ===
      "Escape"
    ) {

      closeEventModal();

      closeTicketModal();

      closeCancelModal();

    }


    /* SEARCH */

    if (
      event.key === "/" &&
      document.activeElement.tagName !==
        "INPUT" &&
      document.activeElement.tagName !==
        "TEXTAREA"
    ) {

      event.preventDefault();

      searchInput.focus();

    }

  }
);


/* =====================================================
   INITIALIZE
===================================================== */

updateCurrentDate();

updateSectionTitle();

updateStatistics();

renderEvents();