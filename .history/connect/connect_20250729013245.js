import mongoose from 'mongoose';


// 몽고DB  연결
const connection_url = 'mongodb+srv://app:app1234@app.kjht6xp.mongodb.net/';

const connect = () => {
    // 배포환경이 아니라면
   if(process.env.NODE_ENV !== 'production') {
    mongoose.set('debug', true);
   }

   mongoose
   .connect(connection_url, {
    dbName: 'practice3',
   })
   .then(() => console.log('Connected to MongoDB'))
   .catch((err) => console.error(err)); 
}

export default connect;     