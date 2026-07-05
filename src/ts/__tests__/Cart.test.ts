import Cart from '../service/Cart';
import Movie from '../domain/Movie';
import Book from '../domain/Book';
import Electronic from '../domain/Electronic';


let cart: Cart;
beforeEach(() => {
  cart = new Cart();
})


test('new cart should be empty', () => {
  expect(cart.items.length).toBe(0);
});

test('add new product to cart', () => {
  const movie = new Movie(1009, 'Мстители', true, 2012, 'США', '"Avengeers Assemble!"', ['фантастика', 'боевик', 'фэнтэзи', 'пирключения'], 300, 137)
  cart.add(movie)
  expect(cart.items.length).toBe(1)
  expect(cart.items[0]).toEqual(movie)
})

test('calculates the amount of products in the cart without the discount', () => {
  const movie = new Movie(1009, 'Мстители', true, 2012, 'США', '"Avengeers Assemble!"', ['фантастика', 'боевик', 'фэнтэзи', 'пирключения'], 300, 137);
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);
  cart.add(movie);

  expect(cart.sumPriceWithoutDiscount()).toBe(2300)
})

test('calculates the amount of products in the cart with the discount', () => {
  const movie = new Movie(1009, 'Мстители', true, 2012, 'США', '"Avengeers Assemble!"', ['фантастика', 'боевик', 'фэнтэзи', 'пирключения'], 300, 137);
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);
  cart.add(movie);

  expect(cart.sumPriceWithDiscount(10)).toBe(2070);
  expect(cart.sumPriceWithDiscount(0)).toBe(2300)
})

test('removing an item from the cart', () => {
  const movie = new Movie(1009, 'Мстители', true, 2012, 'США', '"Avengeers Assemble!"', ['фантастика', 'боевик', 'фэнтэзи', 'пирключения'], 300, 137);
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);
  cart.add(movie);
  cart.deleteItem(1001);
  expect(cart.items.length).toBe(1)
  expect(cart.items[0]).toEqual(movie)
})

test('returns an error if there is no such id in the cart', () => {
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);

  expect(() => cart.deleteItem(1)).toThrow('Такого продукта в корзине нет')
})

test('calculates the amount of products in the cart without the discount with different quantities', () => {
  const phones = new Electronic(2002, 'Samsung', 'Smartphones', 150_000, 4);
  const notebooks = new Electronic(3000, 'HP', 'Notebooks', 200_000, 2);

  cart.add(phones);
  cart.add(notebooks);

  expect(cart.sumPriceWithoutDiscount()).toBe(1_000_000)
})

test('reduce error if add not a countable product twice', () => {
  const book = new Book(1001, 'War and Piece', 'Leo Tolstoy', 2000, 1225);
  cart.add(book);

  expect(() => cart.add(book)).toThrow('Данный товар уже есть в корзине')
})

test('add one product twice', () => {
    const notebooks = new Electronic(3000, 'HP', 'Notebooks', 200_000, 2);
    cart.add(notebooks);
    
    const new_notebook = new Electronic(3000, 'HP', 'Notebooks', 200_000, 4);
    cart.add(new_notebook);

    expect(cart.items[0].quantity).toBe(6)
})

test('reduces the quantity of items in the cart', () => {
    const notebooks = new Electronic(3000, 'HP', 'Notebooks', 200_000, 2);
    cart.add(notebooks);
    cart.decreaseQuantity(notebooks);

    expect(cart.items[0].quantity).toBe(1)
})

test('returns an error if there are 0 products in the cart', () => {
    const notebooks = new Electronic(3000, 'HP', 'Notebooks', 200_000, 1);
    cart.add(notebooks);
    cart.decreaseQuantity(notebooks);
    

    expect(() => cart.decreaseQuantity(notebooks)).toThrow('Товар отсутствует в корзине')
})


