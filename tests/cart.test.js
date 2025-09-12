const cartTest = require('../cart.js');


describe("addItem", () => {
    let cart;
    beforeEach(() => {
        cart = []; 
    });

    test("adds a new item with valid name and quantity", () => {
        cartTest.addItem(cart, "apple", 3);

        expect(cart).toEqual([
         { item: "apple", quantity: 3 }
        ]);
    });

    test("adding item with negative quantity should return Error saying quantity must be above 0", () => {
        expect(() => cartTest.addItem(cart, "apple", -2)).toThrow("Quantity must a positive number above 0");
    });

    test("adding item with quantity of 0 should return Error saying quantity must be above 0", () => {
        expect(() => cartTest.addItem(cart, "apple", 0)).toThrow("Quantity must a positive number above 0");
    });
});

describe("removeItem", () => {
    let cart;
    beforeEach(() => {
        cart = [
            {item: "apple", quantity: 3},
            {item: "bread", quantity: 1},
            {item: "soda", quantity: 12},
            {item: "eggs", quantity: 12},
            {item: "rice", quantity: 1},
            {item: "milk", quantity: 1}
        ]; 
    });

    test("should return cart without apple as an item", () => {
        cartTest.removeItem(cart, "apple");

        expect(cart).toEqual([
            {item: "bread", quantity: 1},
            {item: "soda", quantity: 12},
            {item: "eggs", quantity: 12},
            {item: "rice", quantity: 1},
            {item: "milk", quantity: 1}
        ]);
    });

    test("should return an error that item is not in the cart", () => {
        expect(() => cartTest.removeItem(cart, "coffee")).toThrow("Item is not in the cart");
    });

    test("should return cart without milk as an item", () => {
        cartTest.removeItem(cart, "milk");

        expect(cart).toEqual([
            {item: "apple", quantity: 3},
            {item: "bread", quantity: 1},
            {item: "soda", quantity: 12},
            {item: "eggs", quantity: 12},
            {item: "rice", quantity: 1}
        ]);
    });
});

describe("getTotalItems", () => {
    let cart;
    beforeEach(() => {
        cart = []; 
    });

    test("should return the total number of items in the cart", () => {
        cart = [
            {item: "apple", quantity: 3},
            {item: "bread", quantity: 1},
            {item: "soda", quantity: 12},
            {item: "eggs", quantity: 12},
            {item: "rice", quantity: 1},
            {item: "milk", quantity: 1}
        ]; 

        expect(cartTest.getTotalItems(cart)).toEqual(30);
    });

    test("should return 0 for an empty cart", () => {
        expect(cartTest.getTotalItems(cart)).toEqual(0);
    });

    test("should return the total number of items with large quantities", () => {
        cart = [
            {item: "apple", quantity: 3000},
            {item: "bread", quantity: 1000},
            {item: "soda", quantity: 12000},
        ]; 

        expect(cartTest.getTotalItems(cart)).toEqual(16000);
    });
});