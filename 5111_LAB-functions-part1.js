/*
Scenario:
our program has grown quite a bit, making it a little hard to read. it is especially visible in
the switch instruction, where most of the logic is enclosed. try to organize your program code
by using functions. define and call three functions in the appropriate places:
    - showContact: the function should take two arguments; the first is the list of contacts,
      and the second is the index number of the contact to display; inside the function, check
      if the correct arguments are passed, that is, if the contacts are an array (use the
      instanceofArray construction for this);
    - showAllContacts: the function should take one argument, the list of contacts; inside the
      function, check if the given argument is an array;
    - addNewContact: the function should take four arguments, a contact list and the data of the
      new contact, that is: name, phone, and number; before adding a new contact, check if the
      passed argument is an array and if the new contact data has any value.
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

const showContact = (contacts, i) => {
    contacts instanceof Array ? 
    console.log(`${contacts[i].name} / ${contacts[i].phone} / ${contacts[i].email}`)
    : "";
};

const showAllContacts = (contacts) => {
    contacts instanceof Array ?
    contacts.forEach(contact => {
        console.log(`${contact.name} / ${contact.phone} / ${contact.email}`)
    })
    : "";
};

const addNewContact = (contacts, name, phone, email) => {
    if (contacts instanceof Array) {
        name && phone && email ?
        contacts.push({name, phone, email})
        : "";
    }
}

showContact(contacts, 1);
addNewContact(contacts, 'John Doe', '123-456-7890', 'email@email.com');
showAllContacts(contacts);

// modified to work with previous program 409_LAB-conditional-execution.js
/*
const showContact = (contacts, i) => {
    return contacts instanceof Array ? 
    `${contacts[i].name} / ${contacts[i].phone} / ${contacts[i].email}`
    : "";
};

const showAllContacts = (contacts) => {
    retVal = "";
    contacts instanceof Array ?
    contacts.forEach(contact => {
        retVal += `${contact.name} / ${contact.phone} / ${contact.email}\n`
    })
    : "";
    return retVal;
};

const addNewContact = (contacts, name, phone, email) => {
    if (contacts instanceof Array) {
        return name && phone && email ?
        contacts.push({name, phone, email})
        : false;
    }
}

let userInput = prompt(
`1. Show the first contact (first)
2. Show the last contact (last)
3. Add a new contact (new)
4. Show all contacts (all)`
);

if (userInput === "1" || userInput === "first") {
    alert(showContact(contacts, 0));
} else if (userInput === "2" || userInput === "last") {
    last = contacts.length - 1;
    alert(showContact(contacts, contacts.length - 1));
} else if (userInput === "3" || userInput === "new") {
    let newContact = {
        name: prompt("Enter contact name"),
        phone: prompt("Enter contact phone"),
        email: prompt("Enter contact email")
    }
    addNewContact(contacts, newContact.name, newContact.phone, newContact.email) ? 
    alert("Added") : alert("Error");
} else if (userInput === "4" || userInput === "all") {
    alert(showAllContacts(contacts));
} else {
    alert("Error");
}
*/