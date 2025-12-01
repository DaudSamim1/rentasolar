# How to Run a Local Web Server

FormSubmit (and most form submission services) require your website to be accessed through HTTP/HTTPS, not as a local file. Here are easy ways to run a local server:

## 🐍 Option 1: Python (Easiest - Works on Windows, Mac, Linux)

### If you have Python installed:

1. Open Terminal/Command Prompt in this folder
2. Run this command:
   ```bash
   python -m http.server 8000
   ```
   Or if that doesn't work:
   ```bash
   python3 -m http.server 8000
   ```
3. Open your browser and go to: **http://localhost:8000**
4. Click on `index.html`

### Check if Python is installed:
- **Windows:** Open Command Prompt and type `python --version`
- **Mac/Linux:** Open Terminal and type `python3 --version`

If not installed, download from [python.org](https://www.python.org/)

---

## 📦 Option 2: Node.js (If you have Node.js)

1. Open Terminal/Command Prompt in this folder
2. Run:
   ```bash
   npx http-server
   ```
3. Open the URL shown (usually **http://localhost:8080**)

### Install Node.js:
Download from [nodejs.org](https://nodejs.org/)

---

## 💻 Option 3: VS Code Live Server (Best for Development)

1. Install VS Code: [code.visualstudio.com](https://code.visualstudio.com/)
2. Install the "Live Server" extension:
   - Open VS Code
   - Go to Extensions (Ctrl+Shift+X)
   - Search for "Live Server"
   - Click Install
3. Right-click on `index.html`
4. Select "Open with Live Server"
5. Your browser will open automatically!

---

## 🪟 Option 4: Windows PowerShell (Quick Method)

1. Open PowerShell in this folder
2. Run:
   ```powershell
   python -m http.server 8000
   ```
3. Open browser to: **http://localhost:8000**

---

## 🍎 Option 5: Mac Terminal

1. Open Terminal
2. Navigate to this folder:
   ```bash
   cd /path/to/RentASolar
   ```
3. Run:
   ```bash
   python3 -m http.server 8000
   ```
4. Open browser to: **http://localhost:8000**

---

## ✅ Quick Test

After starting a server, you should see:
- URL starts with `http://localhost` (not `file://`)
- Form submission works without errors
- Email is sent to `daudisam007@gmail.com`

---

## 🛑 To Stop the Server

Press `Ctrl + C` in the terminal/command prompt window.

---

## 📝 Notes

- The server must keep running while you test the website
- Don't close the terminal/command prompt window
- You can use any port number (8000, 8080, 3000, etc.)
- If port 8000 is busy, try 8001 or another number

