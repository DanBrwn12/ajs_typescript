import Buyable from '../domain/Buyable';

export default class Cart {
    private _items: Buyable[] = [];

    add(item: Buyable): void {
        this._items.push(item);
    }

    get items(): Buyable[] {
        return [...this._items]; 
    }

    sumPriceWithoutDiscount(): number {
        let sum: number = 0;
        for(const item of this._items) {
            sum += item.price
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
}
