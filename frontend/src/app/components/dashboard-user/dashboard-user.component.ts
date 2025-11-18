import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-dashboard-user',
  templateUrl: './dashboard-user.component.html',
  styleUrls: ['./dashboard-user.component.css'],
})
export class DashboardUserComponent implements OnInit {
  categories: any[] = [];
  products: any[] = [];
  filteredProducts: any[] = [];
  filterForm: FormGroup;

  constructor(private api: ApiService, private fb: FormBuilder) {
    this.filterForm = this.fb.group({
      categoryId: [''],
    });
  }

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();

    // Filter products when category changes
    this.filterForm.get('categoryId')?.valueChanges.subscribe((catId) => {
      this.filterByCategory(catId);
    });
  }

  loadCategories() {
    this.api.getCategories().subscribe({
      next: (res: any) => (this.categories = res),
      error: (err) => console.error(err),
    });
  }

  loadProducts() {
    this.api.getProducts().subscribe({
      next: (res: any) => {
        this.products = res.rows || res;
        this.filteredProducts = [...this.products];
      },
      error: (err) => console.error(err),
    });
  }

  filterByCategory(categoryId: number | null) {
    if (!categoryId) {
      this.filteredProducts = [...this.products];
    } else {
      this.filteredProducts = this.products.filter(
        (p) => p.categoryId === +categoryId
      );
    }
  }
  getCategoryName(categoryId: number): string {
    const category = this.categories.find((c) => c.id === categoryId);
    return category ? category.name : 'N/A';
  }
}
