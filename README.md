# Job-Tracker-Google-Extension-
Managing a job search is a job in itself. Copying and pasting links from LinkedIn to a spreadsheet was slowing me down, so I built a custom Chrome Extension to streamline my workflow.
# Job Application Tracker - Chrome Extension 🚀

A lightweight, custom-built Chrome Extension designed to streamline the job application process. Instead of manually switching between tabs and spreadsheets, this tool allows you to log job details directly from your browser to a Google Sheet using a Google Apps Script backend.



## ✨ Features
- **Instant Logging:** Capture Company Name, Job Role, and Job Link without leaving the page.
- **Platform Selection:** Dropdown for popular platforms like LinkedIn, Naukri, and Indeed.
- **Real-time Sync:** Uses the `fetch` API to send data to a Google Apps Script Web App.
- **One-Click Access:** Quick button to open your master spreadsheet immediately.

## 🛠️ Tech Stack
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **API:** Chrome Extension API (Manifest V3)
- **Backend:** Google Apps Script
- **Storage:** Google Sheets

## 🚀 Installation & Setup

### 1. Chrome Extension Setup
1. Clone this repository.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** (toggle in the top right).
4. Click **Load unpacked** and select the project folder.

### 2. Backend Setup (Google Apps Script)
To make this work, you need a Google Sheet to act as your database:
1. Create a new Google Sheet.
2. Go to **Extensions > Apps Script**.
3. Paste a `doPost(e)` function to handle the incoming JSON and append it to your sheet.
4. Deploy the script as a **Web App** and set access to "Anyone."
5. Copy the **Web App URL**.

### 3. Configuration
Create a `config.js` file in the root directory (this is excluded from Git for security):
```javascript
const SHEET_URL = "YOUR_GOOGLE_SHEET_URL";
const WEB_APP_URL = "YOUR_APPS_SCRIPT_URL";
