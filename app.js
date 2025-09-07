const yargs= require('yargs')
const notes = require('./notes')



 yargs.command({
 command: 'add',

 describe: 'Add a new note',
 builder: {
 title: {
 describe: 'Note title',
 demandOption: true,
 type: 'string'
 },
 body: {
 describe: 'Note body',
 demandOption: true,
 type: 'string'
 }
 },
 handler(argv) {
 notes.addNote(argv.title , argv.body)
 
 }
})

yargs.command({
 
    command : 'remove',
    describe : 'remove a note',

    builder : {

        title : {

            describe : 'note removal',
            demandOption : true,
            type : 'string'

            
        }
    },

    handler(argv){

       notes.removeNote(argv.title)
         
    }


    })

    yargs.command({
        command : 'list',
        describe : 'to list the notes',   
 
 
 handler() 
 {
 notes.listNotes()
 }

})

yargs.command({
    command: 'read',
    describe : 'about the body',
    builder : {

        title : {

        describe : 'note read',
            demandOption : true,
            type : 'string',

        }
    },

    handler()
    {
        notes.readNotes()
    }

    
})

yargs.parse()