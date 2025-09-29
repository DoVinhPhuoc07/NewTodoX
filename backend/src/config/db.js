import mongoose from 'mongoose';

export const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGODB_CONNECTIONSTRING="mongodb+srv://phuocdoag07_db_user:9GHUOfWnwdrG15jX@cluster0.lnzqhwf.mongodb.net/dev?retryWrites=true&w=majority&appName=Cluster0"
);

        console.log("Lien ket CSD thanh cong !");
    } catch (error) {

        console.error("Loi khi ket noi CSDL:", error)
        process.exit(1); // exit with error
    }
};