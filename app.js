// app.js - Main file that depends on processor.js
const DataProcessor = require('./processor.js');

class Application {
    constructor() {
        this.dataProcessor = new DataProcessor();
    }

    run() {
        console.log('🚀 Starting JavaScript Dependency Example\n');
        
        // Process and display user data
        const processedUsers = this.dataProcessor.processUserData();
        console.log('Processed Users:');
        processedUsers.forEach(user => {
            console.log(`- ${user.nameUpperCase} (Age: ${user.age}, Born: ${user.yearOfBirth}, Adult: ${user.isAdult})`);
        });
        
        console.log('\n' + '='.repeat(50) + '\n');
        
        // Process and display product data
        const processedProducts = this.dataProcessor.processProductData();
        console.log('Processed Products:');
        processedProducts.forEach(product => {
            console.log(`- ${product.name}: $${product.price} (With Tax: $${product.priceWithTax}) - Expensive: ${product.isExpensive}`);
        });
        
        console.log('\n' + '=' + 50 + '\n');
        
        // Display statistics
        const stats = this.dataProcessor.getStatistics();
        console.log('📊 Application Statistics:');
        console.log(`Total Users: ${stats.totalUsers}`);
        console.log(`Total Products: ${stats.totalProducts}`);
        console.log(`Average User Age: ${stats.averageUserAge}`);
        console.log(`Total Product Value: $${stats.totalProductValue}`);
        console.log(`Electronic Products: ${stats.electronicProducts}`);
        
        console.log('\n✅ Application completed successfully!');
    }
}

// Create and run the application
const app = new Application();
app.run();