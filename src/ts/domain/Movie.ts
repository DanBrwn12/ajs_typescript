import Buyable from "./Buyable";

export default class Movie implements Buyable {
    readonly countable: boolean = false;
    readonly quantity: number = 1;

    constructor(
        readonly id: number,
        readonly name: string,
        readonly imax: boolean,
        readonly year: number,
        readonly country: string,
        readonly slogan: string,
        readonly genre: string[],
        readonly price: number,
        readonly time: number,
    ) { }
}