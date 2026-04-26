// Student Performance Dashboard - JavaScript

// Global variables
let students = [];
let charts = {};

// Chart color palettes
const chartColors = {
    primary: 'rgba(52, 152, 219, 0.7)',
    secondary: 'rgba(46, 204, 113, 0.7)',
    tertiary: 'rgba(155, 89, 182, 0.7)',
    quaternary: 'rgba(230, 126, 34, 0.7)',
    danger: 'rgba(231, 76, 60, 0.7)',
    accent: 'rgba(52, 73, 94, 0.7)'
};

const borderColors = {
    primary: 'rgba(52, 152, 219, 1)',
    secondary: 'rgba(46, 204, 113, 1)',
    tertiary: 'rgba(155, 89, 182, 1)',
    quaternary: 'rgba(230, 126, 34, 1)',
    danger: 'rgba(231, 76, 60, 1)',
    accent: 'rgba(52, 73, 94, 1)'
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    loadFromLocalStorage();
    updateCharts();
    updateStatistics();
});

// Event Listeners
function initializeEventListeners() {
    document.getElementById('addStudentBtn').addEventListener('click', addStudent);
    document.getElementById('loadSampleBtn').addEventListener('click', loadSampleData);
    document.getElementById('clearAllBtn').addEventListener('click', clearAllData);
    document.getElementById('studentFilter').addEventListener('change', updateCharts);
    document.getElementById('chartTypeFilter').addEventListener('change', filterCharts);

    // Allow Enter key to add student
    document.getElementById('studentName').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') addStudent();
    });
}

// Add Student Function
function addStudent() {
    const name = document.getElementById('studentName').value.trim();
    const marks = parseFloat(document.getElementById('marksInput').value);
    const attendance = parseFloat(document.getElementById('attendanceInput').value);
    const progress = parseFloat(document.getElementById('progressInput').value);

    // Validation
    if (!name) {
        alert('Please enter student name');
        return;
    }

    if (isNaN(marks) || marks < 0 || marks > 100) {
        alert('Please enter valid marks (0-100)');
        return;
    }

    if (isNaN(attendance) || attendance < 0 || attendance > 100) {
        alert('Please enter valid attendance (0-100)');
        return;
    }

    if (isNaN(progress) || progress < 0 || progress > 100) {
        alert('Please enter valid progress (0-100)');
        return;
    }

    // Check for duplicate name
    if (students.some(s => s.name.toLowerCase() === name.toLowerCase())) {
        alert('Student already exists. Please update or use a different name.');
        return;
    }

    // Add student
    const student = {
        id: Date.now(),
        name: name,
        marks: marks,
        attendance: attendance,
        progress: progress
    };

    students.push(student);
    
    // Clear inputs
    clearInputs();
    
    // Update UI
    updateCharts();
    updateStatistics();
    updateTable();
    updateFilterDropdown();
    saveToLocalStorage();

    showNotification(`Student "${name}" added successfully!`, 'success');
}

// Load Sample Data
function loadSampleData() {
    students = [
        { id: 1, name: 'Alice Johnson', marks: 85, attendance: 92, progress: 88 },
        { id: 2, name: 'Bob Smith', marks: 78, attendance: 85, progress: 75 },
        { id: 3, name: 'Charlie Brown', marks: 92, attendance: 95, progress: 94 },
        { id: 4, name: 'Diana Prince', marks: 88, attendance: 88, progress: 86 },
        { id: 5, name: 'Evan Davis', marks: 75, attendance: 78, progress: 72 },
        { id: 6, name: 'Fiona Green', marks: 95, attendance: 98, progress: 96 },
        { id: 7, name: 'George Miller', marks: 80, attendance: 82, progress: 79 },
        { id: 8, name: 'Hannah Lee', marks: 87, attendance: 90, progress: 85 }
    ];

    updateCharts();
    updateStatistics();
    updateTable();
    updateFilterDropdown();
    saveToLocalStorage();
    showNotification('Sample data loaded successfully!', 'success');
}

// Clear All Data
function clearAllData() {
    if (confirm('Are you sure you want to clear all student data? This action cannot be undone.')) {
        students = [];
        clearInputs();
        updateCharts();
        updateStatistics();
        updateTable();
        updateFilterDropdown();
        saveToLocalStorage();
        showNotification('All data cleared!', 'info');
    }
}

// Delete Student
function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student?')) {
        students = students.filter(s => s.id !== id);
        updateCharts();
        updateStatistics();
        updateTable();
        updateFilterDropdown();
        saveToLocalStorage();
        showNotification('Student deleted successfully!', 'success');
    }
}

// Clear Input Fields
function clearInputs() {
    document.getElementById('studentName').value = '';
    document.getElementById('marksInput').value = '';
    document.getElementById('attendanceInput').value = '';
    document.getElementById('progressInput').value = '';
    document.getElementById('studentName').focus();
}

// Get Filtered Students
function getFilteredStudents() {
    const filter = document.getElementById('studentFilter').value;
    if (filter === 'all') {
        return students;
    }
    return students.filter(s => s.name === filter);
}

// Update Charts
function updateCharts() {
    const filteredStudents = getFilteredStudents();
    
    if (filteredStudents.length === 0) {
        showEmptyState();
        return;
    }

    updateBarChart(filteredStudents);
    updateLineChart(filteredStudents);
    updateRadarChart(filteredStudents);
    updatePieChart(filteredStudents);
    updateDoughnutChart(filteredStudents);
}

// Bar Chart: Marks vs Attendance
function updateBarChart(data) {
    const ctx = document.getElementById('barChart').getContext('2d');
    
    if (charts.barChart) charts.barChart.destroy();

    charts.barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: data.map(s => s.name),
            datasets: [
                {
                    label: 'Marks',
                    data: data.map(s => s.marks),
                    backgroundColor: chartColors.primary,
                    borderColor: borderColors.primary,
                    borderWidth: 2,
                    borderRadius: 5
                },
                {
                    label: 'Attendance',
                    data: data.map(s => s.attendance),
                    backgroundColor: chartColors.secondary,
                    borderColor: borderColors.secondary,
                    borderWidth: 2,
                    borderRadius: 5
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        font: { size: 12, weight: 'bold' },
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Line Chart: Progress Trend
function updateLineChart(data) {
    const ctx = document.getElementById('lineChart').getContext('2d');
    
    if (charts.lineChart) charts.lineChart.destroy();

    charts.lineChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: data.map(s => s.name),
            datasets: [
                {
                    label: 'Progress',
                    data: data.map(s => s.progress),
                    borderColor: borderColors.tertiary,
                    backgroundColor: chartColors.tertiary,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 6,
                    pointBackgroundColor: borderColors.tertiary,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 8
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        font: { size: 12, weight: 'bold' },
                        padding: 15
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Radar Chart: Student Comparison
function updateRadarChart(data) {
    const ctx = document.getElementById('radarChart').getContext('2d');
    
    if (charts.radarChart) charts.radarChart.destroy();

    charts.radarChart = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Marks', 'Attendance', 'Progress'],
            datasets: data.map((student, index) => ({
                label: student.name,
                data: [student.marks, student.attendance, student.progress],
                borderColor: Object.values(borderColors)[index % Object.values(borderColors).length],
                backgroundColor: Object.values(chartColors)[index % Object.values(chartColors).length],
                borderWidth: 2,
                pointRadius: 5,
                pointBackgroundColor: Object.values(borderColors)[index % Object.values(borderColors).length]
            }))
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    labels: {
                        font: { size: 11, weight: 'bold' },
                        padding: 15
                    }
                }
            },
            scales: {
                r: {
                    beginAtZero: true,
                    max: 100,
                    ticks: {
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });
}

// Pie Chart: Performance Distribution
function updatePieChart(data) {
    const ctx = document.getElementById('pieChart').getContext('2d');
    
    if (charts.pieChart) charts.pieChart.destroy();

    const avgMarks = data.reduce((sum, s) => sum + s.marks, 0) / data.length;
    const performanceData = [
        data.filter(s => s.marks >= 90).length,
        data.filter(s => s.marks >= 80 && s.marks < 90).length,
        data.filter(s => s.marks >= 70 && s.marks < 80).length,
        data.filter(s => s.marks < 70).length
    ];

    charts.pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: ['Excellent (90-100)', 'Good (80-89)', 'Average (70-79)', 'Below Average (<70)'],
            datasets: [{
                data: performanceData,
                backgroundColor: [
                    'rgba(46, 204, 113, 0.7)',
                    'rgba(52, 152, 219, 0.7)',
                    'rgba(241, 196, 15, 0.7)',
                    'rgba(231, 76, 60, 0.7)'
                ],
                borderColor: [
                    'rgba(46, 204, 113, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(241, 196, 15, 1)',
                    'rgba(231, 76, 60, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { size: 11, weight: 'bold' },
                        padding: 15
                    }
                }
            }
        }
    });
}

// Doughnut Chart: Attendance Distribution
function updateDoughnutChart(data) {
    const ctx = document.getElementById('doughnutChart').getContext('2d');
    
    if (charts.doughnutChart) charts.doughnutChart.destroy();

    const attendanceData = [
        data.filter(s => s.attendance >= 90).length,
        data.filter(s => s.attendance >= 75 && s.attendance < 90).length,
        data.filter(s => s.attendance < 75).length
    ];

    charts.doughnutChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Excellent (90-100%)', 'Good (75-89%)', 'Below Average (<75%)'],
            datasets: [{
                data: attendanceData,
                backgroundColor: [
                    'rgba(46, 204, 113, 0.7)',
                    'rgba(52, 152, 219, 0.7)',
                    'rgba(231, 76, 60, 0.7)'
                ],
                borderColor: [
                    'rgba(46, 204, 113, 1)',
                    'rgba(52, 152, 219, 1)',
                    'rgba(231, 76, 60, 1)'
                ],
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: { size: 11, weight: 'bold' },
                        padding: 15
                    }
                }
            }
        }
    });
}

// Update Statistics
function updateStatistics() {
    if (students.length === 0) {
        document.getElementById('totalStudents').textContent = '0';
        document.getElementById('avgMarks').textContent = '0';
        document.getElementById('avgAttendance').textContent = '0';
        document.getElementById('avgProgress').textContent = '0';
        return;
    }

    const avgMarks = (students.reduce((sum, s) => sum + s.marks, 0) / students.length).toFixed(1);
    const avgAttendance = (students.reduce((sum, s) => sum + s.attendance, 0) / students.length).toFixed(1);
    const avgProgress = (students.reduce((sum, s) => sum + s.progress, 0) / students.length).toFixed(1);

    document.getElementById('totalStudents').textContent = students.length;
    document.getElementById('avgMarks').textContent = avgMarks + '%';
    document.getElementById('avgAttendance').textContent = avgAttendance + '%';
    document.getElementById('avgProgress').textContent = avgProgress + '%';
}

// Update Data Table
function updateTable() {
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';

    if (students.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 20px; color: #999;">No students added yet. Add a student to get started!</td></tr>';
        return;
    }

    students.forEach(student => {
        const grade = getGrade(student.marks);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.marks}</td>
            <td>${student.attendance}</td>
            <td>${student.progress}</td>
            <td><span class="grade grade-${grade.toLowerCase()}">${grade}</span></td>
            <td><button class="btn-delete" onclick="deleteStudent(${student.id})">Delete</button></td>
        `;
        tableBody.appendChild(row);
    });
}

// Calculate Grade
function getGrade(marks) {
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    if (marks >= 70) return 'C';
    if (marks >= 60) return 'D';
    return 'F';
}

// Update Filter Dropdown
function updateFilterDropdown() {
    const filter = document.getElementById('studentFilter');
    const selectedValue = filter.value;

    // Keep the 'all' option
    filter.innerHTML = '<option value="all">All Students</option>';

    students.forEach(student => {
        const option = document.createElement('option');
        option.value = student.name;
        option.textContent = student.name;
        filter.appendChild(option);
    });

    filter.value = selectedValue;
}

// Filter Charts by Type
function filterCharts() {
    const chartType = document.getElementById('chartTypeFilter').value;
    const containers = document.querySelectorAll('.chart-container');

    containers.forEach(container => {
        if (chartType === 'all') {
            container.style.display = 'block';
        } else {
            const id = container.querySelector('canvas').id;
            if (id.includes(chartType)) {
                container.style.display = 'block';
            } else {
                container.style.display = 'none';
            }
        }
    });
}

// Show Empty State
function showEmptyState() {
    const message = '<div class="empty-state"><p>📊 No data to display</p><p>Add students or load sample data to see charts</p></div>';
    document.querySelectorAll('.chart-container').forEach(container => {
        const canvas = container.querySelector('canvas');
        if (canvas) {
            canvas.style.display = 'none';
        }
    });
}

// Show Notification
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#2ecc71' : type === 'danger' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.3s ease-out;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Local Storage Functions
function saveToLocalStorage() {
    localStorage.setItem('studentPerformanceData', JSON.stringify(students));
}

function loadFromLocalStorage() {
    const saved = localStorage.getItem('studentPerformanceData');
    if (saved) {
        try {
            students = JSON.parse(saved);
            updateTable();
            updateFilterDropdown();
        } catch (e) {
            console.error('Error loading data from localStorage:', e);
        }
    }
}

// Add slide animations
const style = document.createElement('style');
style.innerHTML = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(300px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(300px);
        }
    }
`;
document.head.appendChild(style);
