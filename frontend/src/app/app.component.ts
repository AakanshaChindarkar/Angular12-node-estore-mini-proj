import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  filteredProducts: any[] = [];

  currentPage = 1;
  totalPages = 1;
  totalPagesArray: number[] = [];

  selectedFile: File | null = null;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  // Load categories from backend
  loadCategories() {
    this.api.getCategories().subscribe(
      (res) => (this.categories = res),
      (err) => console.error(err)
    );
  }

  // Load products from backend with pagination
  loadProducts(page: number = 1) {
    this.api.getProducts({ page, limit: 10 }).subscribe(
      (res: any) => {
        this.products = res.rows;
        this.filteredProducts = this.products.slice(); // clone array
        this.totalPages = Math.ceil(res.count / 10);
        this.currentPage = page;
        this.totalPagesArray = Array.from(
          { length: this.totalPages },
          (_, i) => i + 1
        );
      },
      (err) => console.error(err)
    );
  }

  // Filter products by category
  filterByCategory(categoryId: number) {
    this.filteredProducts = this.products.filter(
      (p) => p.categoryId === categoryId
    );
  }

  // Reset filter to show all products
  resetFilter() {
    this.filteredProducts = this.products.slice();
  }

  // Pagination change
  changePage(page: number) {
    if (page < 1 || page > this.totalPages) return;
    this.loadProducts(page);
  }

  // File selection for bulk upload
  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  // Bulk upload
  uploadFile() {
    if (!this.selectedFile) {
      alert('Please select a file first!');
      return;
    }

    this.api.bulkUploadFile(this.selectedFile).subscribe(
      (res) => {
        alert('Products uploaded successfully!');
        this.loadProducts(); // refresh products
        this.selectedFile = null;
      },
      (err) => {
        console.error(err);
        alert('Failed to upload file');
      }
    );
  }

  // Add product with duplicate check
  addProduct(newProduct: any) {
    const duplicate = this.products.find(
      (p) =>
        p.name.toLowerCase() === newProduct.name.toLowerCase() &&
        p.categoryId === newProduct.categoryId
    );

    if (duplicate) {
      alert('Duplicate product found! Not adding.');
      return;
    }

    this.api.createProduct(newProduct).subscribe(
      (res) => {
        alert('Product added successfully');
        this.loadProducts();
      },
      (err) => console.error(err)
    );
  }
}
