import mongoose from 'mongoose';

const shortUrlSchema = new mongoose.Schema({
    full_url: {
        type: String,
        required: true,
    },
    short_url: {
        type: String,
        required: true,
        index: true,
        unique: true,
    },
    clicks: {
        type: Number,
        default: 0,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User', // Reference to the User model.. the reason is `one to many` avthundhi so user lo links id save chese kanna link lo user id save cheyadam better and easy (what if user wants to create 100000 shortUrl...user doc lo arr lo save cheyalem kadhaa)
    },
});

const shortUrl = mongoose.model('shortUrl', shortUrlSchema);

export default shortUrl;
