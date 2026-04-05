CREATE TABLE books (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  author_id INT,
  category_id INT,
  price NUMERIC(10,2),
  stock INT
);