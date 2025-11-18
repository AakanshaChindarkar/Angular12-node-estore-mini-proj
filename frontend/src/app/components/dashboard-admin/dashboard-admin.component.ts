import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { saveAs } from 'file-saver';
import * as XLSX from 'xlsx';

@Component({
  selector: 'app-dashboard-admin',
  templateUrl: './dashboard-admin.component.html',
  styleUrls: ['./dashboard-admin.component.css'],
})
export class DashboardAdminComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  filteredProducts: any[] = [];
  selectedCategory: number | null = null;

  categoryForm: FormGroup;
  productForm: FormGroup;
  editCategoryForm: FormGroup;
  editProductForm: FormGroup;

  fileToUploadCategory: File | null = null;
  fileToUploadProduct: File | null = null;

  constructor(private api: ApiService, private fb: FormBuilder) {
    // Forms
    this.categoryForm = this.fb.group({
      name: ['', Validators.required],
    });
    this.productForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      price: [0, [Validators.required, Validators.min(1)]],
      categoryId: ['', Validators.required],
    });
    this.editCategoryForm = this.fb.group({
      id: [''],
      name: ['', Validators.required],
    });
    this.editProductForm = this.fb.group({
      id: [''],
      name: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      categoryId: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

  // ================= Categories =================
  loadCategories() {
    this.api.getCategories().subscribe({
      next: (res: any) => (this.categories = res),
      error: (err) => console.error(err),
    });
  }

  createCategory() {
    if (this.categoryForm.invalid) {
      this.categoryForm.markAllAsTouched(); // highlight invalid fields
      return;
    }
    this.api.createCategory(this.categoryForm.value).subscribe({
      next: () => {
        this.categoryForm.reset();
        this.loadCategories();
      },
      error: (err) => console.error(err),
    });
  }

  editCategory(category: any) {
    this.editCategoryForm.patchValue(category);
  }

  updateCategory() {
    if (this.editCategoryForm.invalid) {
      this.editCategoryForm.markAllAsTouched();
      return;
    }
    const { id, name } = this.editCategoryForm.value;
    this.api.updateCategory(id, { name }).subscribe({
      next: () => {
        this.loadCategories();
        this.editCategoryForm.reset();
      },
      error: (err) => console.error(err),
    });
  }

  deleteCategory(id: number) {
    if (!confirm('Are you sure you want to delete this category?')) return;
    this.api.deleteCategory(id).subscribe({
      next: () => this.loadCategories(),
      error: (err) => console.error(err),
    });
  }

  filterByCategory(categoryId: number | null) {
    this.selectedCategory = categoryId;
    if (categoryId === null) {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(
        (p) => p.categoryId === categoryId
      );
    }
  }

  bulkUploadCategories(event: any) {
    this.fileToUploadCategory = event.target.files[0];
  }

  uploadCategoryFile() {
    if (!this.fileToUploadCategory) return;
    this.api.bulkUploadFile(this.fileToUploadCategory).subscribe({
      next: () => {
        this.fileToUploadCategory = null;
        this.loadCategories();
      },
      error: (err) => console.error(err),
    });
  }

  // ================= Products =================
  loadProducts() {
    this.api.getProducts().subscribe({
      next: (res: any) => {
        this.products = res.rows;
        this.filteredProducts = [...res.rows];
      },
      error: (err) => console.error(err),
    });
  }

  createProduct() {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      return;
    }
    this.api.createProduct(this.productForm.value).subscribe({
      next: () => {
        this.productForm.reset();
        this.loadProducts();
      },
      error: (err) => console.error(err),
    });
  }

  editProduct(product: any) {
    this.editProductForm.patchValue(product);
  }

  updateProduct() {
    if (this.editProductForm.invalid) {
      this.editProductForm.markAllAsTouched();
      return;
    }
    const { id, name, price, categoryId } = this.editProductForm.value;
    this.api.updateProduct(id, { name, price, categoryId }).subscribe({
      next: () => {
        this.loadProducts();
        this.editProductForm.reset();
      },
      error: (err) => console.error(err),
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Are you sure you want to delete this product?')) return;
    this.api.deleteProduct(id).subscribe({
      next: () => this.loadProducts(),
      error: (err) => console.error(err),
    });
  }

  bulkUploadProducts(event: any) {
    this.fileToUploadProduct = event.target.files[0];
  }

  uploadProductFile() {
    if (!this.fileToUploadProduct) return;
    this.api.bulkUploadFile(this.fileToUploadProduct).subscribe({
      next: () => {
        this.fileToUploadProduct = null;
        this.loadProducts();
      },
      error: (err) => console.error(err),
    });
  }

  // ================= Download =================
  downloadAllProducts() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.products);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Products');
    XLSX.writeFile(wb, 'all_products.xlsx');
  }

  downloadFilteredProducts() {
    const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet(this.filteredProducts);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Products');
    XLSX.writeFile(wb, 'filtered_products.xlsx');
  }
}
