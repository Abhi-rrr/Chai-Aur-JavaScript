const accountId = 144553
let accountEmail = "abhishekgk2004@gmail.com"
var accountPassword = "12345"
accountCity = "Jaipur"
let accountState;


// accountId = 2 // not allowed

console.log(accountId);
accountEmail="hc@hc.com"
accountPassword = "2121212121"
accountCity = "Bangaluru"

console.log(accountId);

/*
Prefer not to use var
because of issue in block scope and functional scope
*/
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);

