// currentInventory is the number of milk cartons we currently have
let currentInventory = 3;

// targetInventory is the number of milk cartons we want
let targetInventory = 10;

console.log("Restocking Milk...");

// we want to stop adding milk cartons when we reach 10 (the target inventory) so 
// our condition continues if the current inventory is less than the target inventory
// we use < so that we don't add 1 more to the current inventory when we're already at 10 
// (will make it 11 if we do that)
while (currentInventory < targetInventory) {
    // add 1 to the current inventory
    currentInventory += 1;
    console.log(currentInventory);
}

console.log("Inventory restocking complete!");