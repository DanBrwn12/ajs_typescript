import Buyable from './Buyable';

export default class MusicAlbum implements Buyable {
    readonly countable: boolean = false;
    readonly quantity: number = 1;
    
    constructor(
        readonly id: number,
        readonly name: string,
        readonly author: string,
        readonly price: number,
    ) { }
}