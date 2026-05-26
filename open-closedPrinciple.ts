//Incorrect implementation of the Open-Closed Principle

// This class is responsible for processing payments
class Payment {
  process(type: string, amount: number): void {
    if (type === "card") {
      console.log("Paying with card: " + amount);
    } else if (type === "paypal") {
      console.log("Paying with PayPal: " + amount);
    } else if (type === "cash") {
      console.log("Paying with cash: " + amount);
    }
  }
}


// Correct implementation of the Open-Closed Principle

// This interface defines the contract for payment processing
interface PaymentMethod {
  process(amount: number): void;
}

// This class is responsible for processing card payments
class CardPaymentMethod implements PaymentMethod {
  process(amount: number): void {
    console.log("Paying with card: " + amount);
  }
}

// This class is responsible for processing PayPal payments
class PayPalPaymentMethod implements PaymentMethod {
  process(amount: number): void {
    console.log("Paying with PayPal: " + amount);
  }
}

// This class is responsible for processing cash payments
class CashPaymentMethod implements PaymentMethod {
  process(amount: number): void {
    console.log("Paying with cash: " + amount);
  }
}