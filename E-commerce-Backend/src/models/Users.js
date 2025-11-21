import mongoose from 'mongoose';
import bcrypt from 'bcrypt';

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true
  },
  email: {
    type: String,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'inactive'
  },
  address: {
    type: String,
    required: true,
    trim: true
  }
}, 
{ timestamps: true }
);

userSchema.pre('save', async function (next) {
  try {
    if (!this.name || !this.email || !this.password || !this.address ) {
      const error=new Error('all fields are required');
        return next(error)
    }
    
    if (this.isNew) {
      const existingUser = await mongoose.models.users.findOne({ email: this.email });
      if (existingUser) {
        const error=new Error('Email already exists');
        return next(error)
      }
    }

    if (this.isModified('password')) {
      const hashedPassword = await bcrypt.hash(this.password, 12);
      this.password = hashedPassword;
    }
    next();
  } catch (error) {
    next(error);
  }
});

const userModel = mongoose.model('users', userSchema);
export default userModel;
