/*
Scenario:
we can improve our contact list program a bit by using loops. you can now try to display not
only the first or last contact, but all contacts in the list, regardless of their number.

additionally, try to enclose the whole program in a loop so that the user is repeatedly asked
what they want to do. the user can choose to:
    - display the first contact (first)
    - display the last contact (last)
    - display all contacts (all)
    - add a new contact (new)
    - exit the program (quit)

after executing the selected action, the program will give the opportunity to choose again.
the program should end the actions only after the user gives a specified command, for example
quit.
*/
let quit = false;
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

while (!quit) {
    let userChoice = prompt(
    `What would you like to do?
    1. display the first contact (first)
    2. display the last contact (last)
    3. display all contacts (all)
    4. add a new contact (new)
    5. exit the program (quit)
    `
    )

    switch (userChoice) {
        case "1":
        case "first": {
            console.log("First contact:");
            console.log(`name: ${contacts[0].name}`);
            console.log(`phone: ${contacts[0].phone}`);
            console.log(`email: ${contacts[0].email}\n\n`);
            break;
        }
        case "2":
        case "last": {
            let last = contacts.length - 1;
            console.log("Last contact:");
            console.log(`name: ${contacts[last].name}`);
            console.log(`phone: ${contacts[last].phone}`);
            console.log(`email: ${contacts[last].email}\n\n`);
            break;
        }
        case "3":
        case "all": {
            console.log("All contacts:");
            for (let contact of contacts) {
                console.log(`name: ${contact.name}`);
                console.log(`phone: ${contact.phone}`);
                console.log(`email: ${contact.email}\n\n`);
            }
            break;
        }
        case "4":
        case "new": {
            let newContact = {
                name: prompt("enter contact name"),
                phone: prompt("enter contact phone"),
                email: prompt("enter contact email")
            }
            contacts.push(newContact);
            break;
        }
        case "5":
        case "quit":
        case null: {
            quit = true;
            break;
        }
        default: {
            break;
        }
    }
}