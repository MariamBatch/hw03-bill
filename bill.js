// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;
const bill = Number(billText);
const leftover = bill % friends;
// work out each share here
const share = (bill - leftover) / friends;
const isEvenFriends = friends % 2 === 0;
const hasNoLeftover = leftover === 0;
const canCoverWalletAndLeftover = wallet >= share && leftover > 0;
console.log(`Bill: ${bill}, Friends: ${friends}`);
console.log(`Leftover: ${leftover}, Each share: ${share}`);
console.log(`Even friends (===): ${isEvenFriends}, No leftover (===): ${hasNoLeftover}`);
console.log(`Combined check (&&): ${canCoverWalletAndLeftover}`);
// დაბეჭდე Number("ten")
console.log(Number("ten")); // NaN
// Number("ten") აბრუნებს NaN-ს (Not a Number), რადგან "ten" სიტყვაა
// და არა ციფრებით ჩაწერილი რიცხვი, ამიტომ Number() მას ვერ გარდაქმნის