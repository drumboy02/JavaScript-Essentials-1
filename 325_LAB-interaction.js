/*
Scenario:
lets go back to our contact list. after some recent tweaks (i.e. using an array and objects) it
is actually starting to look like a list. however, one quite serious problem remained.
changing data in the list, such as adding a new contact, has to be provided for right away in
program code. what if we want to give the user the ability to enter data of the added contact
while the program is running?

modify the program to add, at the end of the list, not the contact, which is given in the code,
but the one which the user will give during the program run. use the prompt method to do this.
at the end, display the first and last contact from the list.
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
    
// write your code here
while (confirm("Add user?")) {
    let name = prompt("Enter user name");
    let phone = prompt("Enter user phone");
    let email = prompt("Enter user email");
    contacts.push({name, phone, email});
};

let last = contacts.length - 1;
    
console.log(`${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`);
console.log(`${contacts[last].name} / ${contacts[last].phone} / ${contacts[last].email}`);