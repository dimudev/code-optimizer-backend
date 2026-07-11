import moongose from 'mongoose'


export const connectDB = async (): Promise<void> => { 
  try {
    const url = process.env.MONGO_URL
    if (!url) {
      console.log('Add a valid url from MONGO')

      return
    }

    await moongose.connect(url)
    console.log('BD connected')
  } catch (error) {
    console.error('Error try to connect to mongodb')
    process.exit(1)
  }
}