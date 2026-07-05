import Buyable from './Buyable';

export default class Electronic implements Buyable {
    readonly countable: boolean = true;
    quantity: number;

    constructor(
        readonly id: number,
        readonly name: string,
        readonly type: string,
        readonly price: number,
        quantity: number = 1,
    ) { 
        this.quantity = quantity
    }
}
