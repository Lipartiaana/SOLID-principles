// Incorrect implementation of the Dependency Inversion Principle

// Low-level class
class Database {
  saveOrder(): void {
    console.log("Saving order to MySQL database");
  }
}

// High-level class depends directly on MySQLDatabase
class OrderService {
  private database = new Database();

  createOrder(): void {
    this.database.saveOrder();
    console.log("Order created");
  }
}






// Correct implementation of the Dependency Inversion Principle

// Database abstraction
interface DatabaseInterface {
  saveOrder(): void;
}

// MySQL implementation
class MySQLDatabase implements DatabaseInterface {
  saveOrder(): void {
    console.log("Saving order to MySQL database");
  }
}

// MongoDB implementation
class MongoDBDatabase implements DatabaseInterface {
  saveOrder(): void {
    console.log("Saving order to MongoDB database");
  }
}

// High-level class depends on abstraction
class CorrectOrderService {
  constructor(private database: DatabaseInterface) {}

  createOrder(): void {
    this.database.saveOrder();
    console.log("Order created");
  }
}
