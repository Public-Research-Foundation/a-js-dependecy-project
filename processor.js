// processor.js - Depends on data.js, contains DataProcessor class
const DataStore = require('./data.js');

class DataProcessor {
    constructor() {
        this.dataStore = new DataStore();
    }

    processUserData() {
        const users = this.dataStore.getAllUsers();
        console.log('=== Processing User Data ===');
        
        const processedUsers = users.map(user => ({
            ...user,
            isAdult: user.age >= 18,
            nameUpperCase: user.name.toUpperCase(),
            yearOfBirth: new Date().getFullYear() - user.age
        }));
        
        return processedUsers;
    }

    processProductData() {
        const products = this.dataStore.getAllProducts();
        console.log('=== Processing Product Data ===');
        
        const processedProducts = products.map(product => ({
            ...product,
            priceWithTax: (product.price * 1.1).toFixed(2), // 10% tax
            isExpensive: product.price > 100,
            categoryCode: product.category.substring(0, 3).toUpperCase()
        }));
        
        return processedProducts;
    }

    getStatistics() {
        const users = this.dataStore.getAllUsers();
        const products = this.dataStore.getAllProducts();
        
        const stats = {
            totalUsers: users.length,
            totalProducts: products.length,
            averageUserAge: (users.reduce((sum, user) => sum + user.age, 0) / users.length).toFixed(2),
            totalProductValue: products.reduce((sum, product) => sum + product.price, 0).toFixed(2),
            electronicProducts: products.filter(p => p.category === 'Electronics').length
        };
        
        return stats;
    }
}

// Export the DataProcessor class
module.exports = DataProcessor;