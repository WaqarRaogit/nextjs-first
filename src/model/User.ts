import mongoose, { Schema, Document} from 'mongoose';

export interface Message extends Document {
    content : string;
    CreatedAt : Date;
}

const MessageSchema: Schema<Message> = new Schema({
    content: { 
        type: String,
        required: true 
        },
    CreatedAt: { 
        type: Date, 
        required: true,
        default: Date.now
    },
});

export interface User extends Document {
    username : string;
    email: string;
    password: string;
    verifyCode: string;
    verifyCodeExpiration: Date;
    isVerified: boolean;
    isAcceptingMessages: boolean;
    messages: Message[];
    CreatedAt : Date;
}

export const UserSchema: Schema<User> = new Schema({
    username: { 
        type: String,
        required: [ true, 'Username is required'],
        trim: true,
        unique: true,
        minlength: 3,
    },
    email: {
        type: String,
        required: [ true, 'Email is required' ],
        unique: true,
        lowercase: true,
        match: [/.+\@.+\..+/, 'Please fill a valid email address'],
    },
    password: {
        type: String,
        required: [ true, 'Password is required' ],
    },  
    verifyCode: {
        type: String,
        required: [ true, 'Verification code is required' ],
    },
    verifyCodeExpiration: {
        type: Date,   
        required: [ true, 'Verification code expiration is required' ],
    },
    isVerified: {           
        type: Boolean,
        default: false,
    },
    isAcceptingMessages: {           
        type: Boolean,
        required: true,
        default: true,    
    },
    messages: {
        type: [MessageSchema],
    },
});
// if already created ||  create new
const UserModel = (mongoose.models.User as mongoose.Model<User> ) || (mongoose.model<User>('User', UserSchema));
export default UserModel;