import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        const exist = this._items.some(exiting => exiting.id === item.id)
        if (item.countable === false) {
            if (exist) {
                throw new Error('Данный товар уже есть в корзине')
            } else {
                this._items.push(item)
            }
        } else {
            if (!exist) {
                this._items.push(item)
            } else {
                const index = this._items.findIndex(exiting => exiting.id === item.id);
                this._items[index].quantity += item.quantity 
            }
            
        }
        
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    sumPriceWithoutDiscount(): number {
        let sum: number = 0;
        for(const item of this._items) {
            sum += item.price * item.quantity;
        }
        return sum
    }

    sumPriceWithDiscount(discount: number): number {
        const sum = this.sumPriceWithoutDiscount();
        return sum - sum * discount / 100
    }

    deleteItem(id: number): void {
        const index = this._items.findIndex(item => item.id === id);
        if (index !== -1) {
            this._items.splice(index, 1)
        } else {
            throw new Error('Такого продукта в корзине нет')
        }
    }

    decreaseQuantity(item: Buyable): void {
        const index = this._items.findIndex(exiting => exiting.id === item.id);
        if(index === -1) {
            throw new Error('Товар отсутствует в корзине')
        } 
        
        this._items[index].quantity -= 1;

        if(this._items[index].quantity === 0) {
            this._items.splice(index, 1)
        }
            
    }
}
