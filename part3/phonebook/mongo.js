const mongoose = require( 'mongoose')

if (process.argv.length < 3) {
    console.log('give password as argument')
    process.exit(1)
}
if (process.argv.length === 4) {
    console.log('Give number for the contact')
    process.exit(1)
}

const password = process.argv[2]
const url = `mongodb+srv://olivier:${password}@cluster0.clhx5yi.mongodb.net/phonebookApp`

mongoose.connect(url, {family: 4})

const phonebookSchema = new mongoose.Schema({
    name: String,
    number: String
})

const Contact = mongoose.model('Phonebook', phonebookSchema)

if (process.argv.length === 3) {
    Contact.find({}).then(contacts => {
        console.log('Contacts:')
        contacts.forEach( contact => {
            console.log(`${contact.name} ${contact.number}`)
        })
        mongoose.connection.close()
        process.exit(0)
    })
}

if (process.argv.length === 5) {
    const newContact = new Contact({
        name: process.argv[3],
        number: process.argv[4]
    })

    newContact.save().then(result => {
        console.log(`Added ${process.argv[3]} with number ${process.argv[4]}`)
        mongoose.connection.close()
        process.exit(0)

    })
}