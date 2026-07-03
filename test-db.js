import mongoose from "mongoose";

const uris = [
  "mongodb+srv://Navee:nAVEE3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
  "mongodb+srv://navee:nAVEE3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
  "mongodb+srv://Navee:Navee3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
  "mongodb+srv://navee:Navee3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
  "mongodb+srv://Navee:navee3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
  "mongodb+srv://navee:navee3239@cluster0.qs8xxxu.mongodb.net/portfolio?appName=Cluster0",
];

const testConnections = async () => {
  for (const uri of uris) {
    const maskedUri = uri.replace(/:[^@]+@/, ":****@");
    console.log(`Testing: ${maskedUri}...`);
    try {
      const conn = await mongoose.connect(uri, { serverSelectionTimeoutMS: 5000 });
      console.log(`SUCCESS with URI: ${maskedUri}`);
      await mongoose.disconnect();
      process.exit(0);
    } catch (err) {
      console.log(`FAILED: ${err.message}`);
    }
  }
  console.log("All connection attempts failed. Please double check credentials or MongoDB Atlas Network Access (IP whitelist).");
  process.exit(1);
};

testConnections();
