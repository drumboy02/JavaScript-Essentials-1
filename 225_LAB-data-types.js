/*
using the same data as in the previous lab, create the contact list as an array, each element
of which will be an object describing a single user.
you should get a three-element array, and each object placed in it will contain three pieces of
information (name, phone, and email).

at the end of the list declared in this way, add a new contact using the appropriate method.
the new contact is: Maisie Haley / 0913 531 3030 / risus.Quisque@urna.ca

display the first and last contact, again in the format: name / phone / email.
use the length property of the array to determine the index of the last element.
*/

let contacts = [
    {
        name: "Maxwell Wright",
        phone: "(0191) 719 6495",
        email: "Curabitur.egestas.nunc@nonummyac.co.uk"
    },
    {
        name: "Raja Villarreal",
        phone: "0866 398 2895",
        email: "posuere.vulputate@sed.com"
    },
    {
        name: "Helen Richards",
        phone: "0800 1111",
        email: "libero@convallis.edu"
    }
];

contacts.push(
    {
        name: "Maisie Haley",
        phone: "0913 431 3030",
        email: "risus.Quisque@urna.ca"
    }
);

console.log(`${contacts[0].name} / ${contacts[0].phone} / ${contacts[0].email}`);

const lastIndex = contacts.length - 1;
console.log(`${contacts[lastIndex].name} / ${contacts[lastIndex].phone} / ${contacts[lastIndex].email}`);
