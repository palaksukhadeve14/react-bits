import conf from "../conf/conf";
import { Client,Account,ID } from "appwrite";

export class AuthService{
    client = new Client();
    account;

    constructor(){
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);  
        this.account = new Account(this.client);
    }

   async createAccount({email,password,name})
   {
       try {
        const userAccount = await this.account.create({userId : ID.unique(),name,email,password});
        if(userAccount)
        {
            return this.login({email,password})
        }
        else{
            return userAcoount;
        }
       } catch (error) {
        throw error;
       }
   }
   async login({email,password})
   {
    try{
        return await this.account.createEmailPasswordSession({email,password});
    }
    catch(error)
    {
        throw error;
    }
   }

   async getCurrentUser(){
     try {
        return await this.account.get();
     } catch (error) {
        console.log("Appwrite Service :: getCurrentUser :: error",error)
     }
     return null;
   }

   async logOut(){
    try {
        return await this.account.deleteSessions();
    } catch (error) {
        console.log("Appwrite Service :: logOut :: error",error)
    }
   }
}
const authService = new AuthService();

export default authService;