import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export type EmergencyType = "heart_attack" | "accident" | "fire" | "other";

export async function triggerSOS(
  latitude: number,
  longitude: number,
  emergencyType: EmergencyType
) {
  const docRef = await addDoc(collection(db, "sos_requests"), {
    latitude,
    longitude,
    emergencyType,
    status: "pending",
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}
