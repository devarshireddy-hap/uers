
"use client"

import { collection, addDoc, serverTimestamp, Firestore } from "firebase/firestore";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';

export type EmergencyType = "heart_attack" | "accident" | "fire" | "breathing_difficulty" | "other";

export function triggerSOS(
  db: Firestore,
  patientId: string,
  latitude: number,
  longitude: number,
  emergencyType: EmergencyType = "other"
) {
  const data = {
    patientId,
    latitude,
    longitude,
    emergencyType,
    status: "pending",
    createdAt: new Date().toISOString(),
    assignedAmbulanceId: null,
    hospitalId: "city-general-001", // Mock default for now
  };

  const emergenciesRef = collection(db, "emergencies");

  addDoc(emergenciesRef, data)
    .catch(async (serverError) => {
      const permissionError = new FirestorePermissionError({
        path: emergenciesRef.path,
        operation: 'create',
        requestResourceData: data,
      } satisfies SecurityRuleContext);

      errorEmitter.emit('permission-error', permissionError);
    });
}
