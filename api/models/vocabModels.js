const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const VocabSchema = new Schema(
    {
        Name: {
            type: String,
            required: 'Name word cannot be blank.' 
        },

        ID: {
            type: String,
            required: 'ID word cannot be blank.'
            
        },
        
        Date: {
            type: String,
            required: 'Date word cannot be blank.' 
        },
    },
    {collection: 'vocab'}
);

module.exports = mongoose.model('Vocab', VocabSchema)
