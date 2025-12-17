import { Component, EventEmitter, Output } from '@angular/core';
import { BookService } from '../../services/book';
import { CreateBookRequest } from '../../models/book';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './book-form.html',
  styleUrl: './book-form.css',
})
export class BookForm {
  @Output() bookCreated = new EventEmitter<void>();

  book: CreateBookRequest = {
    title: '',
    author: '',
    year: new Date().getFullYear()
  };

  currentYear = new Date().getFullYear();
  loading: boolean = false;
  error: string | null = null;
  success: boolean = false;

  constructor(private bookService: BookService) { }

  onSubmit(): void {
    if (!this.validateForm()) {
      return;
    }

    this.loading = true;
    this.error = null;
    this.success = false;

    this.bookService.createBook(this.book).subscribe({
      next: () => {
        this.success = true;
        this.loading = false;
        this.resetForm();
        setTimeout(() => {
          this.bookCreated.emit();
        }, 1000);
      },
      error: (err) => {
        this.error = 'Failed to create book. Please try again.';
        this.loading = false;
        console.error('Error creating book:', err);
      }
    });
  }

  validateForm(): boolean {
    if (!this.book.title.trim()) {
      this.error = 'Title is required';
      return false;
    }
    if (!this.book.author.trim()) {
      this.error = 'Author is required';
      return false;
    }
    if (this.book.year < 1000 || this.book.year > new Date().getFullYear() + 1) {
      this.error = 'Please enter a valid year';
      return false;
    }
    return true;
  }

  resetForm(): void {
    this.book = {
      title: '',
      author: '',
      year: new Date().getFullYear()
    };
    this.error = null;
  }
}