let customers = [
  { name: "Shinobu", email: "shinobu@gmail.com", purchases: ["New Hairpin"] },
  { name: "Giyu", email: "tomiokagiyu@gmail.com", purchases: ["New Nichirin", "Kimono"] },
  { name: "Zenitsu", email: "7thform@gmail.com", purchases: ["Brunette wig"] }
];

let newCustomer = { name: "Inosuke", email: "inosuke@gmail.com", purchases: ["Boar mask"] };
customers.push(newCustomer);
customers.shift();

customers[1].email = "zenitsu.updated@gmail.com";
customers[0].purchases.push("Wisteria poison kit");

customers.forEach(function(cust) {
  console.log(`${cust.name} | ${cust.email} | total purchases: ${cust.purchases.length}`);
});