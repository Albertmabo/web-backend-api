import mongoose from "mongoose";

const connect = async (URL) => {
  try {
    const connect = await mongoose.connect(URL,{
      autoIndex: true 
    });

    console.log(`Connected successfully | HOST : ${connect.connection.host} `);
  } catch (error) {
    console.log(error);
  }
};

export default connect;
