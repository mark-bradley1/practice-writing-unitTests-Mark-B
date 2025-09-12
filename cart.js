
function addItem(cart, item, quantity){
    const existingItem = cart.find((entry) => entry.item === item);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ item, quantity });
    }
    if (quantity <= 0) {
        throw new Error("Quantity must a positive number above 0");
    }
    return cart;
}

function removeItem(cart, item){
    const index = cart.findIndex((entry) => entry.item === item);
    if (index === -1) {
        throw new Error("Item is not in the cart");
    } else {
        cart.splice(index, 1);
    }
    return cart;
}

function getTotalItems(cart){
    return cart.reduce((total, entry) => total + entry.quantity, 0);
}

module.exports = {
    addItem,
    removeItem,
    getTotalItems,
}

