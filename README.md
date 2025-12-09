# 🧮 Web Calculator Playground – Smart Calculator & Editor

### A Modern Web-Based Calculator with Intelligent Expression Detection

An interactive web application that combines a powerful calculator with a smart text editor, designed to simplify calculations, bill tracking, and mathematical operations through an intuitive dual-panel interface.

It features automatic expression detection, real-time evaluation, and a comprehensive calculation history system.

## 📁 Module Overview

| Module | Description |
|--------|-------------|
| **index.html** | Main HTML structure and layout - Defines the dual-panel interface (Editor + Calculator) - Contains all UI elements and semantic markup - Responsive design with mobile support |
| **script.js** | Core JavaScript functionality - Handles calculator operations and button interactions - Implements smart expression detection in editor - Manages calculation history for both panels - Provides total bill calculation feature - Handles file download functionality - Theme switching logic |
| **style.css** | Styling and visual design - Modern dark/light theme support - Responsive grid layout for dual panels - Smooth animations and transitions - Custom scrollbars and UI components - Mobile-responsive breakpoints |

### ✅ Key Features

- 🧮 **Dual-Panel Interface**: Smart editor on the left, web calculator on the right
- 🤖 **Intelligent Expression Detection**: Automatically detects mathematical expressions in text
- ⚡ **Real-Time Evaluation**: Instantly evaluate detected expressions with one click
- 📊 **Total Bill Calculator**: Automatically sum all numbers and expressions in the editor
- 📝 **Calculation History**: Track all calculations in both editor and calculator panels
- 💾 **Export Functionality**: Download editor content as `.txt` file
- 🎨 **Theme Toggle**: Switch between dark and light themes
- 🔄 **Interactive History**: Click on history items to reuse previous calculations
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- ✨ **Modern UI**: Beautiful gradient backgrounds and smooth animations

## Functionalities Included

### Calculator Features

- **Basic Operations**: Addition (+), Subtraction (−), Multiplication (×), Division (÷)
- **Percentage Calculations**: Calculate percentages with dedicated % button
- **Decimal Support**: Full support for decimal number operations
- **Clear & Backspace**: Clear entire expression or remove last character
- **Previous Expression Display**: Shows the last calculation above the display
- **Calculation History**: Stores up to 20 recent calculations
- **History Reuse**: Click any history item to use its result

### Editor Features

- **Smart Expression Detection**: Automatically finds mathematical expressions in text
- **Latest Expression Highlighting**: Shows only the most recent expression detected
- **One-Click Evaluation**: Evaluate detected expressions instantly
- **Auto-Replace Results**: Replaces expressions with their results in the editor
- **Total Bill Calculation**: Automatically evaluates all expressions and sums all numbers
- **Editor History**: Tracks up to 50 evaluated expressions
- **Text Export**: Download editor content as a timestamped `.txt` file
- **Multi-Line Support**: Works with multi-line text and lists

### Safety & User Experience

- **Error Handling**: Graceful error messages for invalid expressions
- **Input Validation**: Prevents invalid operator sequences
- **Decimal Point Protection**: Prevents multiple decimal points in numbers
- **Empty State Messages**: Clear feedback when no expressions are detected
- **Smooth Animations**: Polished UI transitions and hover effects
- **Accessibility**: Keyboard-friendly and screen-reader compatible structure

## 🛠️ Tools and Technologies Used

| Technology | Version / Purpose |
|------------|-------------------|
| **HTML5** | Semantic markup and structure |
| **CSS3** | Modern styling with Flexbox and Grid |
| **JavaScript (ES6+)** | Core functionality and interactivity |
| **Vanilla JS** | No frameworks - pure JavaScript for performance |
| **CSS Grid & Flexbox** | Responsive layout system |
| **CSS Custom Properties** | Theme management and styling |
| **Blob API** | File download functionality |
| **Local Storage** | (Optional - can be added for persistence) |

## How to Run

### Prerequisites

1. **Modern Web Browser** (Chrome, Firefox, Safari, Edge - latest versions)
2. **Local Web Server** (optional, but recommended) or simply open the HTML file

### Setup Instructions

1. **Clone or download the repository**

   ```bash
   git clone <https://github.com/yasasswini08/CODEALPHA_TASKS.git>
   cd web_calculator
   ```

2. **Open the application**

   **Option 1: Direct File Opening**
   ```bash
   open index.html
   ```
   Or simply double-click `index.html` in your file manager

   **Option 2: Using a Local Server (Recommended)**
   
   Using Python:
   ```bash
   python3 -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser

   Using Node.js (http-server):
   ```bash
   npx http-server
   ```
   Then open the URL shown in the terminal

   Using PHP:
   ```bash
   php -S localhost:8000
   ```

### Usage Example

```
1. Open the application in your browser

2. In the Editor (left panel):
   - Type: "Product A – 10*100"
   - Type: "Product B – 20*300"
   - The latest expression (20*300) will be detected
   - Click "Evaluate" to calculate and replace with result
   - Click "Total Bill" to sum all numbers automatically

3. In the Calculator (right panel):
   - Click "Open Web Calculator" to reveal the calculator
   - Use number buttons and operators to perform calculations
   - Click "=" to calculate
   - View history by clicking "History" button
   - Click any history item to reuse its result

4. Theme Toggle:
   - Click "Switch to Light Theme" / "Switch to Dark Theme" in the top bar

5. Download Editor Content:
   - Click "Download .txt" to save editor content as a file
```

## Repository Structure

```
web_calculator/
│
├── index.html          # Main HTML structure and layout
├── script.js           # JavaScript functionality and logic
├── style.css           # CSS styling and themes
└── README.md           # Project documentation
```

## Web Calculator Commands & Operations

The application supports a wide variety of mathematical operations and use cases:

| Category | Operation | Example Input | Result |
|----------|-----------|---------------|--------|
| **Basic Arithmetic** | Addition | `10 + 5` | `15` |
| | Subtraction | `20 - 8` | `12` |
| | Multiplication | `6 * 7` | `42` |
| | Division | `100 / 4` | `25` |
| **Complex Expressions** | Multiple Operations | `10 + 5 * 2` | `20` |
| | Parentheses | `(10 + 5) * 2` | `30` |
| | Decimal Operations | `10.5 + 3.2` | `13.7` |
| **Percentage** | Percentage Calculation | `50 %` (after entering 50) | `0.5` |
| **Editor Features** | Expression Detection | `Product A – 10*100` | Detects `10*100` |
| | Auto Total | Multiple lines with numbers | Sums all numbers |
| | Multi-line Lists | `Item 1: 10*5`<br>`Item 2: 20*3` | Evaluates each separately |
| **Calculator Features** | Chain Operations | `10 + 5 = 15, then * 2` | `30` |
| | History Reuse | Click history item | Reuses result |
| | Clear | Press `C` | Clears display |
| | Backspace | Press `⌫` | Removes last character |

## Editor Use Cases

### Bill Calculation Example

```
Product A – 10*100
Product B – 20*300
Product C – 30*300
Total Bill –
```

After clicking "Total Bill":
```
Product A – 1000
Product B – 6000
Product C – 9000
Total Bill –
total: 16000
```

### Shopping List with Calculations

```
Groceries:
Apples – 5*2.50
Bread – 3*1.75
Milk – 2*3.00
```

The editor will detect expressions like `5*2.50`, `3*1.75`, etc., and allow you to evaluate them individually or use "Total Bill" to calculate everything at once.

## Theme Customization

The application includes two built-in themes:

- **Dark Theme** (Default): Modern dark interface with blue accents
- **Light Theme**: Clean light interface with subtle shadows

Switch between themes using the toggle button in the top bar. The theme preference can be extended to use `localStorage` for persistence across sessions.

## Browser Compatibility

| Browser | Minimum Version | Status |
|---------|----------------|--------|
| Chrome | 90+ | ✅ Fully Supported |
| Firefox | 88+ | ✅ Fully Supported |
| Safari | 14+ | ✅ Fully Supported |
| Edge | 90+ | ✅ Fully Supported |
| Opera | 76+ | ✅ Fully Supported |

## Troubleshooting

### Common Issues

1. **Expressions Not Detected**
   - Ensure expressions follow the pattern: `number operator number`
   - Example: `10*5`, `20+30`, `100/2`
   - Avoid spaces between numbers and operators in some cases

2. **Calculator Not Appearing**
   - Click the "Open Web Calculator" button in the right panel
   - The calculator is hidden by default to save space

3. **History Not Saving**
   - History is currently stored in memory (session-based)
   - To persist history, consider adding `localStorage` functionality

4. **Download Not Working**
   - Ensure your browser allows file downloads
   - Check browser console for any errors
   - Some browsers may block downloads from `file://` protocol (use a local server)

5. **Theme Not Switching**
   - Clear browser cache and reload
   - Check browser console for JavaScript errors

6. **Mobile Layout Issues**
   - The layout automatically switches to single column on screens < 900px
   - Editor height adjusts for mobile devices
   - Ensure viewport meta tag is present (if needed)

## Future Enhancements

Potential features that could be added:

- [ ] **Local Storage Persistence**: Save history and editor content across sessions
- [ ] **Keyboard Shortcuts**: Support for keyboard input in calculator
- [ ] **Scientific Calculator Mode**: Advanced mathematical functions
- [ ] **Multiple History Sessions**: Save and load different calculation sessions
- [ ] **Export to CSV/JSON**: Additional export formats
- [ ] **Expression Validation**: Better error messages and validation
- [ ] **Undo/Redo Functionality**: For editor operations
- [ ] **Custom Themes**: User-defined color schemes
- [ ] **Unit Converter**: Built-in unit conversion features
- [ ] **Currency Converter**: Real-time currency conversion

## Configuration

### Customization Options

You can customize the application by modifying:

1. **Colors & Themes**: Edit CSS variables in `style.css`
2. **History Limits**: Change `history.length > 20` and `editorHistory.length > 50` in `script.js`
3. **Expression Regex**: Modify the regex pattern in `updateEditorExpressions()` function
4. **File Download Name**: Change the filename pattern in `downloadTxtBtn` event listener

## Performance

- **Lightweight**: No external dependencies or frameworks
- **Fast Loading**: Minimal file sizes (HTML + CSS + JS < 50KB total)
- **Efficient Rendering**: Uses CSS Grid and Flexbox for optimal layout performance
- **Memory Efficient**: History limits prevent memory bloat
- **Smooth Animations**: CSS transitions for 60fps animations

## Security Considerations

- **Client-Side Only**: All processing happens in the browser
- **No Data Transmission**: No data is sent to external servers
- **Safe Expression Evaluation**: Uses JavaScript `eval()` - consider using a safer expression parser for production
- **File Download**: Downloads are initiated by user action only

## Contributing

Contributions are welcome! Please feel free to submit issues, fork the repository, and create pull requests for any improvements.

## License

This project is open source and available for personal and educational use.

---

## 👨‍💻 Developed By

### **Yasasswini Idimukkala**

### 📧 [yasasswini.idimukkala.8@gmail.com](mailto:yasasswini.idimukkala.8@gmail.com)

### 🔗 [LINKEDIN](https://www.linkedin.com/in/yasasswini-idimukkala-749754367)



