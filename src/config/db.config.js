// import mongoose from "mongoose";
// import config from "./config.js";

// const { mongoUri, mongoUser, mongoUserPass, dbName } = config;

// const connectToMongoDB = async () => {
//   try {
//     await mongoose.connect(mongoUri, {
//       useNewUrlParser: true,
//       useUnifiedTopology: true,
//        user: mongoUser, // todo: uncomment it while deploying
//        pass: mongoUserPass, // todo: uncomment it while deploying
//       dbName: dbName,
//     });
//     console.log(`Connected to the ${mongoose.connection.name} database`);
//   } catch (error) {
//     console.log("Database Connection FAILED!");
//     console.log(error);
//     process.exit(1);
//   }
// };

// export default connectToMongoDB;
import mongoose from "mongoose";
import config from "./config.js";

const { mongoUri, mongoUser, mongoUserPass, dbName } = config;

const connectToMongoDB = async () => {
  try {
    console.log("Connecting to MongoDB...");

    await mongoose.connect(mongoUri, {
      dbName,
    });

    console.log(`Connected to ${mongoose.connection.name}`);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

export default connectToMongoDB;