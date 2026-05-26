// Incorrect implementation of Single Responsibility Principle

class Order {
    // Products in the order
  private products = [
    { name: "Laptop", price: 3500, quantity: 1 },
    { name: "Mouse", price: 50, quantity: 2 }
  ];

  // This method calculates the total cost of the order
  calculateTotalCost(): number {
    let total = 0;

    for (const product of this.products) {
      total += product.price * product.quantity;
    }

    return total;
  }

  // This method saves the order details to a database
  saveOrder(): void {
    for (const product of this.products) {
      console.log(
        `${product.name} - ${product.quantity} x $${product.price}`
      );
    }

    console.log("Order saved to database.");
  }

  // This method sends an invoice to the customer 
  sendInvoice(): void {
    for (const product of this.products) {
      console.log(
        `${product.name} - ${product.quantity} x $${product.price}`
      );
    }

    console.log("Invoice sent to customer.");
  }
}







// Correct implementation of Single Responsibility Principle

class CorrectOrder {
    // Products in the order
    public products = [
    { name: "Laptop", price: 3500, quantity: 1 },
    { name: "Mouse", price: 50, quantity: 2 }
  ];    
}

// This class is responsible for calculating the total cost of the order
class OrderCostCalculator {
  calculateTotalCost(order: CorrectOrder): number {
    let total = 0;
    for (const product of order.products) {
      total += product.price * product.quantity;
    }
    return total;
  }
}
// This class is responsible for saving the order details to a database
class OrderSaver {
  saveOrder(order: CorrectOrder): void {
    for (const product of order.products) { 
      console.log(
        `${product.name} - ${product.quantity} x $${product.price}`
      );
    }
        console.log("Order saved to database.");
  }
}

// This class is responsible for sending an invoice to the customer
class InvoiceSender {
  sendInvoice(order: CorrectOrder): void {
    for (const product of order.products) {                     
      console.log(
        `${product.name} - ${product.quantity} x $${product.price}`
      );
    }
    console.log("Invoice sent to customer.");
  }
}



