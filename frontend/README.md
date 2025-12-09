Headers: {
  'Authorization': 'Bearer <JWT_TOKEN>'
}
```

---

## === USER FLOW ===

### **Flow 1: New User Registration**
```
1. User visits LandingPage
2. Clicks "Sign Up"
3. Fills email + password → POST /users/signup
4. Success → Redirect to LoginPage
5. User logs in → POST /users/login → Receives JWT
6. Token stored in localStorage
7. Redirect to DashboardPage
```

### **Flow 2: Food Scanning**
```
1. User on DashboardPage
2. Clicks "Scan Food" button
3. Navigates to ScanFoodPage
4. Chooses camera or upload image
5. Previews image
6. Clicks "Analyze" → POST /features/analyzeFoodImage
7. Backend:
   - Verifies JWT
   - Processes image with Gemini AI
   - Updates user's foodLogs (today's entry)
   - Returns nutrients
8. Frontend reduces credits → POST /subscription/addCredits?action=reduce
9. Shows FoodResultPage with macros/micros
10. User returns to Dashboard → sees updated today's summary
```

### **Flow 3: Viewing Monthly Report**
```
1. User on DashboardPage
2. Clicks "View Monthly Report"
3. Navigates to MonthlyReportPage
4. Selects month (dropdown: 0-11)
5. Clicks "Generate Report" → POST /features/getMonthlyReport?month=X
6. Backend:
   - Aggregates user's foodLogs for selected month
   - Generates AI insights via Gemini
   - Creates LaTeX PDF with charts
   - Returns PDF file
7. Frontend downloads PDF or opens in new tab
```

### **Flow 4: Adding Credits**
```
1. User on ProfilePage (or credits warning banner)
2. Clicks "Add Credits"
3. POST /subscription/addCredits?action=add
4. Backend adds 5 credits
5. Frontend updates credits display
6. (In production, integrate Stripe/payment gateway here)
```

---

## === FOLDER STRUCTURE ===
```
nutriscan-frontend/
├── public/
│   ├── index.html
│   └── logo.png
├── src/
│   ├── assets/
│   │   └── images/
│   │       └── food-placeholder.jpg
│   ├── components/
│   │   ├── auth/
│   │   │   ├── SignUpForm.jsx
│   │   │   ├── LoginForm.jsx
│   │   │   └── ProtectedRoute.jsx      // Wrapper for protected pages
│   │   ├── dashboard/
│   │   │   ├── Navbar.jsx
│   │   │   ├── TodaysSummary.jsx
│   │   │   ├── MacroPieChart.jsx       // Using recharts
│   │   │   ├── CalorieLineChart.jsx    // Using recharts
│   │   │   └── QuickActions.jsx
│   │   ├── scan/
│   │   │   ├── CameraCapture.jsx
│   │   │   ├── ImageUpload.jsx
│   │   │   ├── ImagePreview.jsx
│   │   │   └── CreditsWarning.jsx
│   │   ├── results/
│   │   │   ├── NutrientCard.jsx
│   │   │   └── MicronutrientList.jsx
│   │   ├── reports/
│   │   │   ├── MonthSelector.jsx
│   │   │   └── ReportPreview.jsx
│   │   └── common/
│   │       ├── Button.jsx
│   │       ├── Input.jsx
│   │       ├── LoadingSpinner.jsx
│   │       └── ErrorMessage.jsx
│   ├── context/
│   │   └── AuthContext.jsx              // Global auth state
│   ├── services/
│   │   └── api.js                       // Axios instance + API functions
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── SignUpPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── ScanFoodPage.jsx
│   │   ├── FoodResultPage.jsx
│   │   ├── MonthlyReportPage.jsx
│   │   └── ProfilePage.jsx
│   ├── utils/
│   │   ├── validation.js                // Email/password validators
│   │   └── helpers.js                   // Date formatting, etc.
│   ├── App.jsx                          // Main router
│   ├── index.css                        // Tailwind imports
│   └── main.jsx
├── package.json
├── tailwind.config.js
└── vite.config.js                       // Or CRA config