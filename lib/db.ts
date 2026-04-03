// import mongoose from "mongoose";

// const MONGODB_URI = process.env.MONGODB_URI || mongodb+srv://singhkundan620519_db_user:Re@lcricket18@cluster.mongodb.net/hospital;

// const cached: { connection?: typeof mongoose; promise?: Promise<typeof mongoose> } = {};

// export async function connectToDatabase() {
//   if (cached.connection) {
//     return cached.connection;
//   }

//   if (!cached.promise) {
//     const opts = {
//       bufferCommands: false,
//     };

//     cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongooseInstance) => {
//       return mongooseInstance;
//     });
//   }

//   try {
//     cached.connection = await cached.promise;
//   } catch (e) {
//     cached.promise = undefined;
//     throw e;
//   }

//   return cached.connection;
// }
export async function connectToDatabase() {
  console.log("Skipping DB connection for demo");
}