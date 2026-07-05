import Cart from '../service/Cart';
import Movie from '../domain/Movie';

const cart = new Cart();

test('new cart should be empty', () => {
  expect(cart.items.length).toBe(0);
});

test('add new product to cart', () => {
  const movie = new Movie(1009, 'Мстители', true, 2012, 'США', '"Avengeers Assemble!"', ['фантастика', 'боевик', 'фэнтэзи', 'пирключения'], 300, 137)
  cart.add(movie)
  expect(cart.items.length).toBe(1)
  expect(cart.items[0]).toEqual(movie)
})


