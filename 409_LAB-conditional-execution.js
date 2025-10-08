/*
Scenario:
during the last modification of the program with the contact list, we allow the user to add a
new contact with the data entered by the user while the program is executing.
let's go a step further - try to modify the program so that the user has a choice of what they
want to do with the list.

they will have a choice of:
    - showing the first contact (first)
    - showing the last contact (last)
    - adding a new contact (new)

when adding a new contact, check if the user has entered all the necessary data.
if at least one of the three values is missing (name, phone, or email) don't add the contact.
*/
let contacts = [{
    name: "Maxwell Wright",
    phone: "(0191) 719 6495",
    email: "Curabitur.egestas.nunc@nonummyac.co.uk"
}, {
    name: "Raja Villarreal",
    phone: "0866 398 2895",
    email: "posuere.vulputate@sed.com"
}, {
    name: "Helen Richards",
    phone: "0800 1111",
    email: "libero@convallis.edu"
}];

let userInput = prompt(
`1. Show the first contact (first)
2. show the last contact (last)
3. add a new contact (new)`
);

if (userInput === "1" || userInput === "first") {
    alert(`Name: ${contacts[0].name}\nPhone: ${contacts[0].phone}\nEmail: ${contacts[0].email}`);
} else if (userInput === "2" || userInput === "last") {
    last = contacts.length - 1;
    alert(`Name: ${contacts[last].name}\nPhone: ${contacts[last].phone}\nEmail: ${contacts[last].email}`);
} else if (userInput === "3" || userInput === "new") {
    let newContact = {
        name: prompt("Enter contact name"),
        phone: prompt("Enter contact phone"),
        email: prompt("Enter contact email")
    }
    newContact.name && newContact.phone && newContact.email ? contacts.push(newContact) : alert("Error");
} else {
    alert("Error");
}