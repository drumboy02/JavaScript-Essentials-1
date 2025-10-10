/*
Scenario:
we will use the functions to add one more item of functionality. arrays have a sort method that
allows us to sort their elements. to this method, we pass a function which should compare two
elements of the array and decide which one is smaller and which one is bigger. if the first
element is smaller, the function returns a value less than zero, if they are equal it returns
zero, and if the first is larger, it returns a value greater than zero.

// for example, the array:
let numbers = [10, 50, 40, 20];

// can be sorted in ascending order with a call:
numbers.sort(function (a, b) {
    let retVal = 0;
    if (a > b) {
        retVal = 1;
    } else {
        retVal = -1;
    }
    return retVal;
});

// or more simply:
numbers.sort((a, b) => a - b);

give the user the option to select a sort action from the list. when this option is selected,
the user should be able to specify whether they want to sort the contacts by name, phone, or
email.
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

let showContact = function(contacts, i) {
    if (contacts instanceof Array && contacts[i]) {
        console.log(`${contacts[i].name} / ${contacts[i].phone} / ${contacts[i].email}`);
    }
}

let showAllContacts = function(contacts) {
    if (contacts instanceof Array) {
        for (contact of contacts) {
            console.log(`${contact.name} / ${contact.phone} / ${contact.email}`);
        }
    }
}

let addNewContact = function(contacts, name, phone, email) {
    if (contacts instanceof Array && name && phone && email) {
        contacts.push({
            name: name,
            phone: phone,
            email: email
        });
    }
}

let sortContacts = (contacts, criteria) => {
    if (contacts instanceof Array) {
        let sorted;
        switch (criteria) {
            case "name":
            case "email":
                sorted = contacts.sort((a, b) => a[criteria][0].toLowerCase().codePointAt(0) - b[criteria][0].toLowerCase().codePointAt(0));
                break;
            case "phone":
                sorted = contacts.sort((a, b) => {
                    curr = a[criteria].slice(0, 5).replace(`(`, '');
                    next = b[criteria].slice(0, 5).replace(`(`, '');
                    // console.log('a:', a[criteria].slice(0, 5).replace(`(`, ''), 'b:', b[criteria].slice(0, 5).replace(`(`, ''), curr < next);
                    if (curr === next) {
                        return 0;
                    } else {
                        return curr > next ? 1 : -1;
                    }
                })
                break;
            default:
                console.log("default");
        }
        console.log(sorted);
        return sorted;
    }
}

sortContacts(contacts, 'name');
sortContacts(contacts, 'phone');
sortContacts(contacts, 'email');

// modified to work with previous program 5111_LAB-functions-part1.js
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

let sortContacts = (contacts, criteria) => {
    if (contacts instanceof Array) {
        let sorted;
        switch (criteria) {
            case "name":
            case "email":
                sorted = contacts.sort((a, b) => a[criteria][0].toLowerCase().codePointAt(0) - b[criteria][0].toLowerCase().codePointAt(0));
                break;
            case "phone":
                sorted = contacts.sort((a, b) => {
                    curr = a[criteria].slice(0, 5).replace(`(`, '');
                    next = b[criteria].slice(0, 5).replace(`(`, '');
                    // console.log('a:', a[criteria].slice(0, 5).replace(`(`, ''), 'b:', b[criteria].slice(0, 5).replace(`(`, ''), curr < next);
                    if (curr === next) {
                        return 0;
                    } else {
                        return curr > next ? 1 : -1;
                    }
                })
                break;
            default:
                console.log("default");
        }
        // console.log(sorted);
        return sorted;
    }
}

let userInput = prompt(
`1. Show the first contact (first)
2. Show the last contact (last)
3. Add a new contact (new)
4. Show all contacts (all)
5. Sort contacts (sort)`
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
} else if (userInput === '5' || userInput === 'sort') {
    let choices = ["name", "phone", "email"];
    let userChoice;
    while (!choices.includes(userChoice)) {
        userChoice = prompt("Sort by name, phone, or email?");
    }
    alert(showAllContacts(sortContacts(contacts, userChoice)));
} else {
    alert("Error");
}
*/