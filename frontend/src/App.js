import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import SearchBar from './components/SearchBar';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api/books';

function App() {
  const [books, setBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const response = await axios.get(API_BASE_URL);
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
    }
  };

  const handleCreateBook = async (bookData) => {
    try {
      await axios.post(API_BASE_URL, bookData);
      fetchBooks();
      setShowForm(false);
    } catch (error) {
      console.error('Error creating book:', error);
    }
  };

  const handleUpdateBook = async (id, bookData) => {
    try {
      await axios.put(`${API_BASE_URL}/${id}`, bookData);
      fetchBooks();
      setSelectedBook(null);
      setShowForm(false);
    } catch (error) {
      console.error('Error updating book:', error);
    }
  };

  const handleDeleteBook = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`${API_BASE_URL}/${id}`);
        fetchBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  const handleSearch = async (keyword) => {
    try {
      const response = await axios.get(`${API_BASE_URL}/search?keyword=${keyword}`);
      setBooks(response.data);
    } catch (error) {
      console.error('Error searching books:', error);
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Book Management System</h1>
      
      <div className="row mb-4">
        <div className="col-md-8">
          <SearchBar onSearch={handleSearch} onClear={fetchBooks} />
        </div>
        <div className="col-md-4 text-end">
          <button 
            className="btn btn-primary"
            onClick={() => {
              setSelectedBook(null);
              setShowForm(true);
            }}
          >
            Add New Book
          </button>
        </div>
      </div>

      {showForm && (
        <BookForm
          book={selectedBook}
          onSubmit={selectedBook ? 
            (data) => handleUpdateBook(selectedBook.id, data) : 
            handleCreateBook
          }
          onCancel={() => {
            setShowForm(false);
            setSelectedBook(null);
          }}
        />
      )}

      <BookList
        books={books}
        onEdit={(book) => {
          setSelectedBook(book);
          setShowForm(true);
        }}
        onDelete={handleDeleteBook}
      />
    </div>
  );
}

export default App;