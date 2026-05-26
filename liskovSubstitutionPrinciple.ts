//Incorrect implementation of the Liskov Substitution Principle

interface Product {
  name: string;
  price: number;
  download(): void; 
}


// Physical product (Book)
class Book implements Product {
  constructor(public name: string, public price: number) {}

  download(): void {
    throw new Error("Error: Physical products cannot be downloaded!");
  }
}

// Digital product (PDF)
class PdfDocument implements Product {
  constructor(public name: string, public price: number) {}

  download(): void {
    console.log("Downloading PDF: " + this.name);
  }
}

// This function expects a Product, but it will fail for Book since it cannot be downloaded
function downloadProduct(product: Product) {
  product.download();
}




// Correct implementation of the Liskov Substitution Principle

// product interface
interface ProductInterface {
  name: string;
  price: number;
}

// Capability for physical products
interface ShippableProductInterface {
  ship(): void;
}

// Capability for digital products
interface DownloadableProductInterface {
  download(): void;
}

// Physical product (can be shipped)
class PhysicalProduct implements ProductInterface, ShippableProductInterface {
  constructor(public name: string, public price: number) {}
  ship(): void {
    console.log("Shipping product: " + this.name);
  }
}

// Digital product (can be downloaded)
class DigitalProduct implements ProductInterface, DownloadableProductInterface {
  constructor(public name: string, public price: number) {}

  download(): void {
    console.log("Downloading product: " + this.name);
  }
}
