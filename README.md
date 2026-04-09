# PYQ Website

A modern, responsive website to organize and display your Previous Year Questions (PYQ) PDF files.

## Features

✨ **Modern Design** - Clean, professional interface with gradient styling
🔍 **Search** - Easily find PDFs by filename
📱 **Responsive** - Works on desktop, tablet, and mobile devices
⚡ **Fast** - Lightweight and quick to load
📥 **Download** - One-click download for each PDF
👁️ **View Online** - Open PDFs directly in browser

## Setup Instructions

### Method 1: Using Python Server (Recommended)

This method automatically detects all PDFs in the folder.

1. **Ensure Python is installed**
   - Open PowerShell and type: `python --version`
   - If not installed, download from [python.org](https://www.python.org)

2. **Place your PDF files**
   - Copy all your PYQ PDF files into the `pdf/` folder
   - You can organize files into subfolders inside `pdf/`

3. **Start the server**
   - Open PowerShell in this folder
   - Run: `python server.py`
   - The server will start on http://localhost:8000

4. **Regenerate the static PDF list (optional)**
   - If you want to use VS Code Live Server or a static host, run:
     `python build_pdf_list.py`
   - This creates `pdf-list.json`, which Live Server can read directly.

4. **Open in browser**
   - Go to: `http://localhost:8000`
   - All your PDF files will automatically appear!

5. **Stop the server**
   - Press `Ctrl+C` in PowerShell

### Method 2: Direct File Opening / Live Server

You can open `index.html` in your browser or use VS Code Live Server, but the app needs a PDF index file to detect documents.

To make this work, run:

```powershell
python build_pdf_list.py
```

This creates `pdf-list.json`, which `script.js` uses if the `api/files` endpoint is unavailable.

If you want the site to detect new PDFs after adding files, run `python build_pdf_list.py` again.

### Method 3: Python Simple HTTP Server (Alternative)

If `server.py` doesn't work, try:

```powershell
python -m http.server 8000
```

Then open `http://localhost:8000`

## File Structure

```
PYQ/
├── index.html          # Main website page
├── style.css           # Website styling
├── script.js           # Website functionality
├── server.py           # Python server (optional but recommended)
├── build_pdf_list.py   # Generate pdf-list.json for static hosting
├── pdf-list.json       # Static PDF index for Live Server / direct opening
├── README.md           # This file
└── pdf/                # PDF folders and files
    ├── AN/
    ├── CPP/
    └── ...
```

## How to Add PDFs

1. Copy your PDF files into this folder
2. Refresh the website (F5 or Ctrl+R in browser)
3. All PDFs will appear automatically (if using the Python server)

## Customization

### Change Port Number

If port 8000 is already in use:
```powershell
python server.py 8080
```
Then visit: `http://localhost:8080`

### Edit Website Appearance

- **Colors**: Edit the `style.css` file and change color values (e.g., `#667eea`)
- **Title**: Edit `index.html` and change the `<h1>` text
- **Layout**: Modify the CSS grid settings in `style.css`

## Troubleshooting

**Problem: "Python is not recognized"**
- Solution: Reinstall Python and check "Add Python to PATH" during installation

**Problem: Port 8000 is already in use**
- Solution: Use a different port: `python server.py 8080`

**Problem: PDFs don't show up**
- Solution: Place your PDFs inside the `pdf/` folder and use nested folders as needed
- Refresh the browser (Ctrl+R)
- Check the browser console (F12) for errors

**Problem: Can't download PDFs**
- Solution: The PDFs should be in the same folder as the HTML files
- Use the View button to read them in the browser instead

## Technical Details

The website uses:
- **HTML5** - Structure
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - PDF listing and search (no dependencies!)
- **Python 3** - Simple HTTP server for file listing

## Notes

- PDFs are accessed from the same folder, no installation needed
- The website is fully responsive and works on all devices
- Search is case-insensitive
- Filenames are automatically cleaned up for display (underscores become spaces)

## Support

If you encounter any issues:
1. Check that all files are in the same folder
2. Ensure PDFs have `.pdf` extension (lowercase)
3. Try using a different port number
4. Check your browser's console for error messages (F12 key)

---

**Created**: 2026
**Version**: 1.0
