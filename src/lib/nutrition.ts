import { db } from "./firebase";
import { collection, addDoc, getDocs, query, orderBy, deleteDoc, doc, updateDoc } from "firebase/firestore";
import { cleanUndefinedValues } from "./growth";

export interface EyelidRecord {
  id?: string;
  date: string; // ISO String
  classification: string; // e.g. "Normal_Conjuctiva" or "Pale_Conjuctiva"
  confidence: number;
}

export interface MealRecord {
  id?: string;
  date: string; // ISO String
  foodGroups: string[]; // checklist of WHO's 8 food groups
  description: string;  // parent text description
  diversityScore: number; // 0 to 8
  aiAnalysis?: {
    summary: string;
    status: string; // "Healthy Diet" | "Monitor Deficiencies" | "Malnutrition Warning"
    recommendations: string[];
    recipes: { name: string; ingredients: string; instructions: string }[];
    timestamp: string;
    model: string;
  };
}

// Firestore operations for Eyelid Pallor Records
export const saveEyelidRecord = async (userId: string, record: Omit<EyelidRecord, "id">) => {
  if (!db) throw new Error("Database not initialized");
  const colRef = collection(db, "users", userId, "eyelid_records");
  const cleaned = cleanUndefinedValues(record);
  const docRef = await addDoc(colRef, cleaned);
  return docRef.id;
};

export const fetchEyelidRecords = async (userId: string): Promise<EyelidRecord[]> => {
  if (!db) throw new Error("Database not initialized");
  const colRef = collection(db, "users", userId, "eyelid_records");
  const q = query(colRef, orderBy("date", "asc"));
  const querySnapshot = await getDocs(q);
  
  const records: EyelidRecord[] = [];
  querySnapshot.forEach((doc) => {
    records.push({
      id: doc.id,
      ...doc.data()
    } as EyelidRecord);
  });
  
  return records;
};

export const deleteEyelidRecord = async (userId: string, recordId: string) => {
  if (!db) throw new Error("Database not initialized");
  const docRef = doc(db, "users", userId, "eyelid_records", recordId);
  await deleteDoc(docRef);
};

// Firestore operations for Meal Logs
export const saveMealRecord = async (userId: string, record: Omit<MealRecord, "id">) => {
  if (!db) throw new Error("Database not initialized");
  const colRef = collection(db, "users", userId, "meal_records");
  const cleaned = cleanUndefinedValues(record);
  const docRef = await addDoc(colRef, cleaned);
  return docRef.id;
};

export const fetchMealRecords = async (userId: string): Promise<MealRecord[]> => {
  if (!db) throw new Error("Database not initialized");
  const colRef = collection(db, "users", userId, "meal_records");
  const q = query(colRef, orderBy("date", "asc"));
  const querySnapshot = await getDocs(q);
  
  const records: MealRecord[] = [];
  querySnapshot.forEach((doc) => {
    records.push({
      id: doc.id,
      ...doc.data()
    } as MealRecord);
  });
  
  return records;
};

export const deleteMealRecord = async (userId: string, recordId: string) => {
  if (!db) throw new Error("Database not initialized");
  const docRef = doc(db, "users", userId, "meal_records", recordId);
  await deleteDoc(docRef);
};

// Update meal record with AI Nutrition assessment
export const updateMealAiAnalysis = async (
  userId: string,
  recordId: string,
  aiAnalysis: MealRecord["aiAnalysis"]
) => {
  if (!db) throw new Error("Database not initialized");
  const docRef = doc(db, "users", userId, "meal_records", recordId);
  const cleaned = cleanUndefinedValues({ aiAnalysis });
  await updateDoc(docRef, cleaned);
};
