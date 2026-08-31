# Day 26 — Evently Event Booking Dashboard

A polished, responsive event booking and discovery dashboard built as part of my **HTML, CSS & JavaScript Challenge**.

**Evently** allows users to discover upcoming events, search and filter events, sort events by date or price, view detailed event information, book events, manage bookings, and access confirmed tickets through a clean and modern dashboard interface.

The project combines custom CSS styling with **Bootstrap 5.3.3**, **Bootstrap Icons**, and **JavaScript** to create an interactive, responsive, and portfolio-ready event management experience.

## ✨ Project Overview

Evently is a practical front-end event booking application designed to strengthen real-world UI development, JavaScript interaction, and responsive design skills.

Users can explore different event categories, search for events, view event details, book events, generate confirmation tickets, and manage their bookings directly from the dashboard.

### Main Focus

* Semantic HTML5 structure
* Modern CSS3 styling
* Responsive dashboard design
* Flexbox and CSS Grid
* JavaScript DOM manipulation
* Event handling and UI interactions
* Event filtering and search
* Sorting functionality
* Modal-based interfaces
* Browser Local Storage
* Dynamic UI rendering
* Responsive design patterns
* Professional project organization

## 🎯 Challenge Goals

* Strengthen HTML, CSS, and JavaScript fundamentals
* Build a complete front-end event booking application
* Practice responsive web design
* Improve JavaScript DOM manipulation skills
* Practice event-driven programming
* Work with browser Local Storage
* Build reusable UI components
* Create interactive booking workflows
* Practice filtering, searching, and sorting data
* Combine custom CSS with Bootstrap
* Build polished, portfolio-ready work
* Improve code organization and project structure

## 🛠️ Technologies Used

* **HTML5**

Used for:

* Semantic page structure

* Dashboard layout

* Sidebar navigation

* Event cards

* Search interface

* Filter controls

* Event details modal

* Ticket modal

* Booking cancellation modal

* Navigation elements

* **CSS3** — layout, styling, responsiveness, animations, and visual design

Used for:

* Custom dashboard styling

* CSS variables

* Flexbox

* CSS Grid

* Responsive layouts

* Sidebar design

* Event cards

* Modal interfaces

* Hover effects

* Transitions

* Modal animations

* Responsive media queries

* Mobile layouts

* **JavaScript (ES6+)** — dynamic functionality and application logic

Used for:

* DOM manipulation

* Event rendering

* Search functionality

* Category filtering

* Event sorting

* Booking management

* Ticket generation

* Modal interactions

* Local Storage

* Dynamic statistics

* Keyboard shortcuts

* UI state management

* **Bootstrap 5.3.3** — utility and responsive support

* **Bootstrap Icons 1.11.3** — interface icons

* **Google Fonts** — DM Sans typography

* **Git & GitHub** — version control and project management

## 📁 Project Structure

```text
evently-event-booking-dashboard/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   └── images/
│       ├── profile.jpg
│       ├── future-product-design.webp
│       ├── frontend-developers-summit.webp
│       ├── startup-growth-meetup.webp
│       ├── creative-music-night.webp
│       ├── ux-research-workshop.webp
│       ├── ai-web-innovation.webp
│       ├── creative-business-forum.webp
│       └── indie-artists-festival.webp
│
└── README.md
```

## 🚀 Features

### 📊 Dashboard

* Overview of available events
* Total booking count
* Confirmed ticket count
* Events happening today
* Upcoming event listing
* Clean dashboard statistics cards

### 🔎 Event Search

Users can search events by:

* Event title
* Event category
* Event location

The event list updates dynamically while typing.

### 🏷️ Category Filtering

Events can be filtered by:

* All
* Technology
* Design
* Business
* Music

Category filters are available from both the main toolbar and sidebar navigation.

### ↕️ Event Sorting

Events can be sorted by:

* Date
* Price — Low to High
* Price — High to Low

### 📅 Event Details

Each event provides:

* Event image
* Event category
* Event date
* Event location
* Event price
* Number of attendees
* Detailed event description

Users can open a dedicated event details modal to view complete information.

### 🎟️ Event Booking

Users can:

* Book an available event
* Receive a generated ticket code
* View their confirmed ticket
* Access booked events from My Bookings
* Access confirmed tickets from My Tickets

### 🎫 Ticket System

Each booking generates a unique ticket code using JavaScript.

The ticket includes:

* Event name
* Ticket confirmation status
* Unique ticket code
* Event date
* Event location

### 🗑️ Booking Cancellation

Users can cancel an existing booking through a confirmation modal.

The cancellation flow includes:

* Booking confirmation prompt
* Keep booking option
* Cancel booking option
* Automatic UI updates
* Ticket removal from bookings

### 💾 Local Storage

Evently uses browser **Local Storage** to persist:

* Event data
* User bookings
* Generated ticket information

This means booking information remains available after refreshing the page.

### ⌨️ Keyboard Shortcut

Press:

```text
/
```

to quickly focus the event search field.

Press:

```text
ESC
```

to close open modal windows.

### 📱 Responsive Design

The interface adapts to different screen sizes:

* Desktop
* Tablet
* Small tablet
* Mobile
* Very small mobile screens

The sidebar also transforms into a compact icon-based navigation on smaller screens.

## 🎨 Design Approach

Evently follows a clean modern dashboard design approach with an emphasis on:

* Clear visual hierarchy
* Consistent spacing
* Minimal visual clutter
* Soft neutral backgrounds
* Card-based layouts
* Strong typography
* Accessible interaction patterns
* Responsive behavior
* Clear primary actions

The interface uses a combination of neutral tones with a purple/indigo primary color to create a professional event-management experience.

The event cards use large visual imagery, category labels, event information, and clear action buttons to make event discovery simple and intuitive.

The goal was to combine **UI/UX thinking with practical front-end development**.

## 🖼️ Screenshot

Then the screenshot will appear here:

![Day 26 Evently Project Screenshot](assets/images/screenshot.jpeg)

## ⚙️ JavaScript

JavaScript powers the main functionality of the Evently dashboard.

The project practices:

* DOM selection
* Event listeners
* Dynamic event rendering
* Search functionality
* Category filtering
* Sorting
* Booking logic
* Ticket generation
* Modal management
* Local Storage
* UI state management
* Dynamic statistics
* Keyboard interactions
* Event delegation

### Local Storage

Evently stores application data using:

```javascript
localStorage
```

The application uses:

```text
eventlyEvents
eventlyBookings
```

to preserve event and booking data within the browser.

### Dynamic Event Rendering

Events are rendered dynamically from the JavaScript event dataset rather than being hard-coded individually into the HTML.

This makes it easier to:

* Add new events
* Filter events
* Search events
* Sort events
* Display booking states
* Update the dashboard dynamically

## 💻 How to Run Locally

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd YOUR_PROJECT_FOLDER
```

### 3. Run the project

Open `index.html` in your browser.

For development, **Visual Studio Code + Live Server** is recommended.

## 🌐 Live Demo

### 🚀 Portfolio Website

https://vigneshux.netlify.app

### 💻 GitHub Profile

https://github.com/codingwithvignesh

## 📚 What I Practiced

During this project, I practiced:

* Semantic HTML
* CSS Flexbox
* CSS Grid
* CSS variables
* Responsive media queries
* Dashboard UI design
* Card-based interface design
* Modal interfaces
* JavaScript DOM manipulation
* JavaScript event handling
* Event delegation
* Search functionality
* Filtering
* Sorting
* Local Storage
* Dynamic data rendering
* UI state management
* Responsive testing
* GitHub project organization

## 🔧 Future Improvements

Possible future improvements:

* Connect events to a real backend or API
* Add user authentication
* Add event creation and management
* Add real payment integration
* Add QR-code based tickets
* Add email ticket confirmation
* Add calendar integration
* Add advanced event filtering
* Add pagination or infinite scrolling
* Add dark mode
* Improve accessibility and keyboard navigation
* Add richer ticket management
* Add real-time notifications
* Add attendee capacity management
* Improve performance and image optimization

## 👨‍💻 Author

**Vignesh Govindaraj**

**UI/UX Designer • Front-End Developer**

I design intuitive digital experiences and transform them into responsive, user-friendly interfaces while bridging the gap between design and development.

### Connect With Me

* **Portfolio:** https://vigneshux.netlify.app
* **LinkedIn:** https://www.linkedin.com/in/vignesh-uiux-designer
* **GitHub:** https://github.com/codingwithvignesh
* **Behance:** https://www.behance.net/vigneshgovindaraj

## 📌 HTML, CSS & JavaScript Challenge

This project is part of my personal **HTML, CSS & JavaScript Challenge**.

The challenge focuses on building practical projects consistently while improving:

**Design → HTML → CSS → JavaScript → Responsive Development**

### Evently Status

**Completed ✅**

## 📄 License

This project was created for learning, practice, and portfolio development.

You are welcome to explore the source code for educational purposes.

---

⭐ Thanks for checking out my Evently project!
