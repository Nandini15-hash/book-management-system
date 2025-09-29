import React from 'react';

const BookList = ({ books, onEdit, onDelete }) => {
  return (
    <div className="row">
      {books.map(book => (
        <div key={book.id} className="col-md-6 col-lg-4 mb-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">{book.title}</h5>
              <h6 className="card-subtitle mb-2 text-muted">{book.author}</h6>
              <p className="card-text">
                <strong>ISBN:</strong> {book.isbn}<br/>
                <strong>Price:</strong> ${book.price}<br/>
                <strong>Genre:</strong> {book.genre}<br/>
                <strong>Published:</strong> {book.publicationDate}
              </p>
            </div>
            <div className="card-footer">
              <button
                className="btn btn-warning btn-sm me-2"
                onClick={() => onEdit(book)}
              >
                Edit
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onDelete(book.id)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default BookList;