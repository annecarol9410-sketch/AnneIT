// array with the 6 products sold by our makeup store. we use an array since these items are all related
const inventory = ["Blush", "Foundation", "Concealer", "Lipstick", "Lip liner", "Mascara"];

console.log("Store Inventory:");

// go through each item starting at 0 since an array begins counting at 0 and not 1.
// we want to loop until inventory.length since that tells us how many items we have in the inventory.
// we use < inventory.length to stop the loop. i++ is used to move to the next item in the array after 
// the code block has been executed
for (let i = 0; i < inventory.length; i++) {
    // use console.log to print the i-th item of the inventory array
    console.log(inventory[i]);
}
