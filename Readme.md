# JavaScript Dependency Example Project

A Node.js project demonstrating sequential JavaScript file dependencies using ES6 classes and module exports.

## 📁 Project Structure

```
js-dependency-example/
├── data.js              # Base data layer with DataStore class
├── processor.js         # Business logic layer with DataProcessor class
├── app.js               # Main application entry point
├── package.json         # Project configuration
└── README.md           # Project documentation
```

## 🔗 Dependency Flow

The project demonstrates a clear sequential dependency chain:

```
app.js → requires → processor.js → requires → data.js
```

## 🚀 Quick Start

### Prerequisites
- Node.js (version 12 or higher)
- npm (comes with Node.js)

### Installation & Running

1. **Clone or download the project files**
2. **Navigate to the project directory**
3. **Install dependencies** (if any were added):
   ```bash
   npm install
   ```
4. **Run the application**:
   ```bash
   npm start
   ```
   Or directly with Node.js:
   ```bash
   node app.js
   ```

## 📋 File Descriptions

### data.js
- **Purpose**: Base data layer containing mock data
- **Exports**: `DataStore` class
- **Features**:
  - Contains sample user and product data
  - Provides methods to retrieve data (getAllUsers, getUserById, etc.)
  - No external dependencies

### processor.js
- **Purpose**: Business logic layer for data processing
- **Dependencies**: Requires `data.js`
- **Exports**: `DataProcessor` class
- **Features**:
  - Processes raw data from DataStore
  - Adds calculated fields (age verification, tax calculations)
  - Generates statistics and analytics

### app.js
- **Purpose**: Main application entry point
- **Dependencies**: Requires `processor.js`
- **Features**:
  - Orchestrates the entire application flow
  - Displays processed data in formatted output
  - Demonstrates the complete dependency chain

## 📊 Example Output

When running the application, you'll see:

```
🚀 Starting JavaScript Dependency Example

=== Processing User Data ===
Processed Users:
- JOHN DOE (Age: 30, Born: 1994, Adult: true)
- JANE SMITH (Age: 25, Born: 1999, Adult: true)
...

=== Processing Product Data ===
Processed Products:
- Laptop: $999.99 (With Tax: $1099.99) - Expensive: true
...

📊 Application Statistics:
Total Users: 4
Total Products: 3
Average User Age: 29.50
...

✅ Application completed successfully!
```

## 🛠️ Customization

### Adding New Data
Edit `data.js` to add more users or products to the arrays.

### Extending Processing Logic
Modify `processor.js` to add new data processing methods.

### Changing Output Format
Update `app.js` to modify how the results are displayed.

## 📚 Learning Objectives

This project demonstrates:
- JavaScript ES6 class syntax
- Node.js module exports and requires
- Sequential file dependencies
- Data processing and transformation
- Separation of concerns in code architecture

## 🧪 Testing

To verify the project is working correctly:

1. Run the application
2. Check that all three sections (Users, Products, Statistics) display correctly
3. Verify there are no error messages in the console

## 🤝 Contributing

Feel free to extend this project by:
- Adding error handling
- Implementing more complex data processing
- Adding input validation
- Creating unit tests

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Coding!** 🎉