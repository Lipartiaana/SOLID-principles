// Incorrect design for Interface Segregation Principle

interface User {
  register(): void;
  login(): void;
  makeOrder(): void;
  uploadProduct(): void;
  deleteProduct(): void;
}

// Wrong customer class 
class Customers implements User {
  register(): void {
    console.log("Customer registered");
  }

  login(): void {
    console.log("Customer logged in");
  }

  makeOrder(): void {
    console.log("Customer makes order");
  }

// The Customer class is forced to implement methods that are not relevant to its role, 
// such as uploadProduct and deleteProduct

  uploadProduct(): void {
    console.log("Customer uploads product");
  }

  deleteProduct(): void {
    console.log("Customer deletes product");
  }
}


// Wrong admin class
class Admins implements User {
  register(): void {
    console.log("Admin registered");
  }

  login(): void {
    console.log("Admin logged in");
  }


  uploadProduct(): void {
    console.log("Admin uploads product");
  }

  deleteProduct(): void {
    console.log("Admin deletes product");
  }
  
  // The Admin class is forced to implement methods that are not relevant to its role,
  // such as makeOrder
  makeOrder(): void {
    console.log("Admin makes order");
  }
}






// Correct design for Interface Segregation Principle

// Interfaces for different user roles
interface CustomerInterface {
  register(): void;
  login(): void;
  makeOrder(): void;
}

interface AdminInterface {
  register(): void;
  login(): void;
  uploadProduct(): void;
  deleteProduct(): void;
}

// Customer class implements only the CustomerInterface
class Customer implements CustomerInterface {
  register(): void {
    console.log("Customer registered");
  } 

  login(): void {
    console.log("Customer logged in");
  }

  makeOrder(): void {
    console.log("Customer makes order");
  }
}

// Admin class implements only the AdminInterface
class Admin implements AdminInterface {
  register(): void {
    console.log("Admin registered");
  }

  login(): void {
    console.log("Admin logged in");
  }

  uploadProduct(): void {
    console.log("Admin uploads product");
  }

  deleteProduct(): void {
    console.log("Admin deletes product");
  }
}