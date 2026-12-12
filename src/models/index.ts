// Dependencies
import * as mongoose from 'mongoose'

// Keep strict filters (Mongoose 7+ defaults strictQuery to false): unknown fields are dropped from queries
mongoose.set('strictQuery', true)

// Connect to mongoose
mongoose.connect(process.env.MONGO)

// Export models
export * from './User'
