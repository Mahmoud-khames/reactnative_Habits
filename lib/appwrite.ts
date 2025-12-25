import { Account, Client, Databases } from "react-native-appwrite";

export const client = new Client()
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!) // Your Appwrite Endpoint
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!) // Your project ID
  .setPlatform(process.env.EXPO_PUBLIC_APPWRITE_PLATFORM!); // Your platform ID

export const databases = new Databases(client);
export const account = new Account(client);

// ثوابت قاعدة البيانات

export const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
export const HABITS_COLLECTION_ID =
  process.env.EXPO_PUBLIC_APPWRITE_HABITS_COLLECTION_ID!;
