// data.js - Contains dummy data and a DataStore class
class DataStore {
    constructor() {
        this.users = [
            { id: 1, name: 'John Doe', age: 30, email: 'john@example.com' },
            { id: 2, name: 'Jane Smith', age: 25, email: 'jane@example.com' },
            { id: 3, name: 'Bob Johnson', age: 35, email: 'bob@example.com' },
            { id: 4, name: 'Alice Brown', age: 28, email: 'alice@example.com' }
        ];
        
        this.products = [
            { id: 101, name: 'Laptop', price: 999.99, category: 'Electronics' },
            { id: 102, name: 'Book', price: 19.99, category: 'Education' },
            { id: 103, name: 'Headphones', price: 149.99, category: 'Electronics' }
        ];
    }

    getAllUsers() {
        return this.users;
    }

    getAllProducts() {
        return this.products;
    }

    getUserById(id) {
        return this.users.find(user => user.id === id);
    }

    getProductById(id) {
        return this.products.find(product => product.id === id);
    }
}

// Export the DataStore class
module.exports = DataStore;