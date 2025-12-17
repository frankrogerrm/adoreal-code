import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { finalize } from 'rxjs';
import { Book } from '../../models/book';
import { BookService } from '../../services/book';
import { BookForm } from '../book-form/book-form';

@Component({
  selector: 'app-book-list',
  imports: [CommonModule, BookForm],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css'
})
export class BookList implements OnInit {
  books: Book[] = [];
  loading: boolean = false;
  error: string | null = null;
  showForm: boolean = false;

  constructor(
    private bookService: BookService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    
    this.loading = true;
    this.error = null;
    
    this.bookService.getAllBooks()
      .pipe(
        finalize(() => {
          
          this.loading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          
          this.books = data;
        },
        error: (err) => {
          console.error('Error loading books:', err);
          this.error = 'Failed to load books. Please make sure the API is running.';
        }
      });
  }

  deleteBook(id: number): void {
    if (confirm('Are you sure you want to delete this book?')) {
      this.loading = true;
      
      this.bookService.deleteBook(id)
        .pipe(
          finalize(() => {
            this.loading = false;
            this.cdr.detectChanges();
          })
        )
        .subscribe({
          next: () => {
            this.loadBooks();
          },
          error: (err) => {
            this.error = 'Failed to delete book.';
            console.error('Error deleting book:', err);
          }
        });
    }
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
  }

  onBookCreated(): void {
    
    this.showForm = false;
    this.loadBooks();
  }
}