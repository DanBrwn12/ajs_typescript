import Cart from '../service/Cart';
import Movie from '../domain/Movie';
import Book from '../domain/Book';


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


