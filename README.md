# 📊 Angular Visitor Report Dashboard

An interactive **Visitor Analytics Dashboard** built with **Angular**, **Chart.js**, and **Bootstrap 5**, designed to visualize daily visitor patterns in a clean, modern UI.

![Visitor Dashboard Preview](./src/assets/dashboard-preview.png)

---

## 🚀 Features

✅ **Dynamic Chart Visualization**  
- Switch between **Column, Line, and Pie** chart views dynamically.  
- View visitor data per day with detailed hourly breakdowns.

✅ **Interactive Data Filtering**  
- Filter by selected day of the week.  
- Automatic chart updates on selection change.

✅ **Responsive & Clean UI**  
- Built using **Bootstrap 5** and custom SCSS.  
- Works seamlessly on desktop and tablet screens.

✅ **Data-Driven**  
- Loads visitor data from a local JSON file (`assets/visitor-data.json`).  
- Uses Angular’s HttpClient for dynamic data fetching.

✅ **Performance Optimized**  
- Uses Angular’s standalone component architecture for better modularity and faster builds.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|-------------|----------|
| **Angular 17+** | Frontend framework |
| **Chart.js** | Chart visualization |
| **Bootstrap 5** | Responsive design |
| **TypeScript** | Logic and data handling |
| **SCSS** | Custom styling |
| **JSON** | Data source |

---

## 📂 Project Structure

```
angular-visitor-report-dashboard/
│
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   └── visitor-report/
│   │   │       ├── visitor-report.component.ts
│   │   │       ├── visitor-report.component.html
│   │   │       ├── visitor-report.component.scss
│   │   │
│   ├── assets/
│   │   ├── visitor-data.json
│   │   └── dashboard-preview.png
│   └── main.ts
│
├── angular.json
├── package.json
├── tsconfig.json
├── README.md
└── .gitignore
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Maheshinde13/angular-visitor-report-dashboard.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd angular-visitor-report-dashboard
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Run the application**
   ```bash
   ng serve
   ```

5. **Open in browser**
   ```
   http://localhost:4200/
   ```

---

## 📈 Sample Data Structure

**`visitor-data.json`**
```json
[
  {
    "dayOfWeek": "Monday",
    "visitorCounts": 1200,
    "hours": [
      { "hour": "9 AM", "visitorCounts": 100 },
      { "hour": "10 AM", "visitorCounts": 150 }
    ]
  }
]
```

---

## 💅 UI Highlights

- Elegant data cards for filters (day & chart type)
- Colored rows highlighting higher visitor peaks
- Interactive charts for quick insights
- Responsive, card-based layout using Bootstrap utilities

---

## 🧠 Future Enhancements

- ✅ REST API Integration  
- ✅ Export to CSV / PDF  
- ✅ Dark Mode  
- ✅ Animated Chart Transitions  

---

## 🧑‍💻 Author

**👨‍💼 Mahesh Shinde**  
Web Designer | UI/UX Specialist | Front-End Angular Developer  
📍 Pune, India  
  
🐙 [GitHub](https://github.com/Maheshinde13)

---

## 📜 License

This project is licensed under the **MIT License** — feel free to use, modify, and distribute it.

---

> 💡 *“Data is powerful only when it’s beautifully visualized.”*  
> — Mahesh J. Shinde
