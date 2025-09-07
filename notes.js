const chalk = require('chalk')
const fs = require('fs')


const getNotes = ()=>{
    return 'your notes...'
}

const addNote = (title,body)=>{
    const notes = loadNotes()
    const duplicateNote = notes.find(note => note.title === title)

    if(!duplicateNote) {

    notes.push({

        title:title,
        body:body

    })
}

    saveNotes(notes)
}

const removeNote = (title)=>{

    const removalNote = loadNotes()
    console.log(removalNote)
       const notes_arr = removalNote.filter(note=> note.title !== title )

       if(removalNote.length === notes_arr.length )
       {
        console.log(chalk.red('no note removed'))
       }

       else
       {
        console.log(chalk.green('note is removed'))
       }

       

    


   
    saveNotes(notes_arr)


}

const saveNotes = (notes)=> {

    const dataJSON = JSON.stringify(notes)
    fs.writeFileSync('notes.json' , dataJSON)
}

const loadNotes = ()=>{

    try {

        const dataBuffer = fs.readFileSync('notes.json')
        const dataJSON = dataBuffer.toString()
        return JSON.parse(dataJSON)
    }

    catch(e)
    {
        return []

    }


}

const listNotes = ()=> {

    const listnotes = loadNotes()

    listnotes.forEach((note)=>{
        console.log(note.title)
    
    })


}

const readNotes = ()=>{
    const readnotes = loadNotes()
    readnotes.forEach((note)=> {
        console.log(note.body)
    })
}

module.exports = {
    getNotes : getNotes,
    addNote : addNote,
    removeNote : removeNote,
    listNotes : listNotes,
    readNotes : readNotes
}