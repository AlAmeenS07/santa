import mongoose from 'mongoose';
import { WISH_STATUS } from '../utils/constants.js';

const wishSchema = mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { type: String, enum: Object.values(WISH_STATUS), default: WISH_STATUS.PENDING },
    gift: {
        name: String,
        image: String,
        description: String
    },
}, {
    timestamps: true,
});

const Wish = mongoose.model('Wish', wishSchema);
export default Wish;
