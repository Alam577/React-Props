import React from 'react';
import ReactDOM from 'react-dom';

const App = () => {
  const details = {
    name: 'John Doe',
    age: 30,
    email: 'john@example.com'
  };

  return (
    <div>
      <h1>Basic Details</h1>
      <p>Name: {details.name}</p>
      <p>Age: {details.age}</p>
      <p>Email: {details.email}</p>
    </div>
  );
};

ReactDOM.render(<App />, document.getElementById('root'));
