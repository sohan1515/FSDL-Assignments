# 📊 Student Performance Dashboard

A fully dynamic, interactive web-based dashboard for visualizing student performance data including marks, attendance, and progress with multiple chart types.

## Features

### 📈 Chart Types
1. **Bar Chart** - Compares marks vs attendance for multiple students
2. **Line Chart** - Shows progress trend visualization
3. **Radar Chart** - Compares performance metrics across students
4. **Pie Chart** - Displays performance distribution (Excellent, Good, Average, Below Average)
5. **Doughnut Chart** - Shows attendance distribution

### 🎯 Core Functionality
- **Add Students** - Input student names, marks, attendance, and progress
- **Load Sample Data** - Quick populate with 8 sample students
- **Clear All Data** - Remove all entered data (with confirmation)
- **Student Filtering** - View charts for specific students or all students
- **Chart Type Filtering** - Show/hide specific chart types
- **Data Table** - View all students with their grades
- **Statistics Dashboard** - See averages for all metrics
- **Data Persistence** - All data is saved to browser's localStorage

### 🎨 Design Features
- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Smooth Animations** - Animated transitions and notifications
- **Color-Coded Grades** - A (Green), B (Blue), C (Orange), D (Red), F (Dark Red)
- **Real-time Updates** - Charts update instantly when data changes
- **Print Friendly** - Optimized for printing dashboards

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No server or installation needed!

### Usage

1. **Open the Dashboard**
   - Open `index.html` in your web browser

2. **Add a Student**
   - Enter student name
   - Enter marks (0-100)
   - Enter attendance percentage (0-100)
   - Enter progress percentage (0-100)
   - Click "Add Student" or press Enter

3. **Load Sample Data**
   - Click "Load Sample Data" to populate with 8 example students
   - This helps you see all features immediately

4. **Filter Data**
   - Use "Filter by Student" dropdown to view specific student's data
   - Use "Chart Type" filter to show/hide specific charts

5. **Delete Students**
   - Click the "Delete" button in the table next to any student
   - Confirm the deletion

6. **View Statistics**
   - Check the stat cards showing:
     - Total Students
     - Average Marks
     - Average Attendance
     - Average Progress

## Data Persistence

All data is automatically saved to your browser's localStorage. This means:
- Your data persists even if you close the browser
- No need to re-enter data on return visits
- Click "Clear All" to manually delete all saved data

## Chart Types Explained

### Bar Chart (Marks vs Attendance)
Shows a side-by-side comparison of marks and attendance for each student. Useful for identifying students who score well but have poor attendance.

### Line Chart (Progress Trend)
Displays student progress as a trend line. Helps identify improvement patterns over time.

### Radar Chart (Student Comparison)
Shows all three metrics (Marks, Attendance, Progress) for each student in a radar format. Great for holistic performance comparison.

### Pie Chart (Performance Distribution)
Categorizes students into performance bands:
- Excellent: 90-100%
- Good: 80-89%
- Average: 70-79%
- Below Average: <70%

### Doughnut Chart (Attendance Distribution)
Categorizes students by attendance level:
- Excellent: 90-100%
- Good: 75-89%
- Below Average: <75%

## Grading System

- **A (90-100)** - Excellent
- **B (80-89)** - Good
- **C (70-79)** - Average
- **D (60-69)** - Below Average
- **F (<60)** - Failing

## File Structure

```
├── index.html      # Main HTML file with dashboard layout
├── styles.css      # Comprehensive CSS styling
├── script.js       # Dynamic JavaScript functionality
└── README.md       # This file
```

## Browser Compatibility

- ✅ Chrome/Chromium (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Opera

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid and Flexbox
- **JavaScript (ES6+)** - Dynamic functionality
- **Chart.js 4.4** - Chart rendering library
- **LocalStorage API** - Data persistence

## Tips & Tricks

1. **Keyboard Navigation** - Press Enter after entering all fields to add a student
2. **Responsive Design** - Resize your browser to see adaptive layout
3. **Data Export** - Right-click on charts and select "Save image as" to export
4. **Print Dashboard** - Use Ctrl+P (or Cmd+P on Mac) to print the dashboard
5. **Bulk Entry** - Load sample data first to see the format, then customize

## Customization

### Change Color Scheme
Edit the `:root` CSS variables in `styles.css`:
```css
:root {
    --primary-color: #3498db;
    --secondary-color: #2ecc71;
    /* ... more colors */
}
```

### Modify Grade Boundaries
Edit the `getGrade()` function in `script.js`:
```javascript
function getGrade(marks) {
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    // ... modify thresholds
}
```

### Add More Chart Types
The dashboard uses Chart.js which supports:
- Bubble Charts
- Scatter Charts
- Box Plots
- and many more

## Performance Notes

- Dashboard can handle 100+ students smoothly
- Charts render and update in real-time
- All processing is client-side (no server needed)
- LocalStorage limit is typically 5-10MB

## Troubleshooting

**Charts not showing?**
- Ensure JavaScript is enabled
- Check browser console for errors (F12)
- Try refreshing the page

**Data not saving?**
- Check if LocalStorage is enabled
- Some browsers restrict LocalStorage in private mode

**Charts look small on mobile?**
- This is normal - rotate to landscape for better view
- Dashboard is optimized for all screen sizes

## Future Enhancements

Potential features for future versions:
- CSV/Excel export
- Student comparison analytics
- Performance alerts/thresholds
- Historical data tracking
- Student search functionality
- Custom date range analysis

## License

This dashboard is free to use and modify.

## Support

For issues or suggestions, ensure:
1. You're using a modern web browser
2. JavaScript is enabled
3. LocalStorage is not disabled
4. All three files (HTML, CSS, JS) are in the same directory

---

**Enjoy tracking student performance! 📊✨**
