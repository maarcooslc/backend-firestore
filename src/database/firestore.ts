import { initializeApp } from "firebase/app";
import { getFirestore, collection, getDocs, doc, getDoc, setDoc, deleteDoc } from "firebase/firestore";
import { env } from "../config/env";
import type { Workout, WorkoutRecord } from "../types/workout";
import { toHttpError } from "../utils/httpError";

const app = initializeApp({
  apiKey: env.firebaseApiKey,
  authDomain: env.firebaseAuthDomain,
  projectId: env.firebaseProjectId
});

const db = getFirestore(app);

export const getAllWorkouts = async (): Promise<Workout[]> => {
  try {
    const snapshot = await getDocs(collection(db, "workouts"));
    return snapshot.docs.map((item) => ({ ...(item.data() as Workout), id: item.id }));
  } catch (error) {
    throw toHttpError(error);
  }
};

export const getWorkout = async (id: string): Promise<Workout | null> => {
  try {
    const snapshot = await getDoc(doc(db, "workouts", id));
    if (!snapshot.exists()) return null;
    return { ...(snapshot.data() as Workout), id: snapshot.id };
  } catch (error) {
    throw toHttpError(error);
  }
};

export const createWorkout = async (workout: Workout): Promise<boolean> => {
  try {
    await setDoc(doc(db, "workouts", workout.id), workout);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};

export const updateWorkout = async (workout: Workout): Promise<boolean> => {
  try {
    const ref = doc(db, "workouts", workout.id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) return false;
    await setDoc(ref, workout);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};

export const deleteWorkout = async (id: string): Promise<boolean> => {
  try {
    const ref = doc(db, "workouts", id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) return false;
    await deleteDoc(ref);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};

export const getAllRecords = async (): Promise<WorkoutRecord[]> => {
  try {
    const snapshot = await getDocs(collection(db, "records"));
    return snapshot.docs.map((item) => ({ ...(item.data() as WorkoutRecord), id: item.id }));
  } catch (error) {
    throw toHttpError(error);
  }
};

export const getWorkoutRecord = async (id: string): Promise<WorkoutRecord | null> => {
  try {
    const snapshot = await getDoc(doc(db, "records", id));
    if (!snapshot.exists()) return null;
    return { ...(snapshot.data() as WorkoutRecord), id: snapshot.id };
  } catch (error) {
    throw toHttpError(error);
  }
};

export const createWorkoutRecord = async (record: WorkoutRecord): Promise<boolean> => {
  try {
    await setDoc(doc(db, "records", record.id), record);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};

export const updateWorkoutRecord = async (record: WorkoutRecord): Promise<boolean> => {
  try {
    const ref = doc(db, "records", record.id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) return false;
    await setDoc(ref, record);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};

export const deleteWorkoutRecord = async (id: string): Promise<boolean> => {
  try {
    const ref = doc(db, "records", id);
    const snapshot = await getDoc(ref);
    if (!snapshot.exists()) return false;
    await deleteDoc(ref);
    return true;
  } catch (error) {
    throw toHttpError(error);
  }
};
