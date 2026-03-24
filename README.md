# Prayer Times App 🕌

A personal project built from scratch to dynamically calculate and display monthly 
prayer schedules based on any location worldwide.

## Overview

This was a self-initiated project to solve a real problem — having a clean, 
customisable way to view monthly prayer times for any city. It consumes the 
Aladhan REST API and displays results in a responsive, easy-to-read interface.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | JavaScript (ES6) |
| Markup | HTML5 |
| Styling | CSS3 |
| Data | Aladhan REST API |

## Features

- Look up monthly prayer schedules for any city and country
- User-controlled parameters: City, Country, Month, Year
- Async/await data fetching with custom error handling for invalid locations
- Responsive UI with zebra-striped rows for readability across mobile and desktop
- Dynamic DOM manipulation — no page reloads

## Getting Started

No installation needed. Open index.html directly in your browser.

## API

Uses the free Aladhan Prayer Times API:
https://aladhan.com/prayer-times-api
