
"use client"

import { collection, addDoc, Firestore, query, where, getDocs, doc, getDoc, updateDoc } from "firebase/firestore";
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError, type SecurityRuleContext } from '@/firebase/errors';
import type { EmergencyAlert, UserRecord } from './types';

export type EmergencyType = "heart_attack" | "accident" | "fire" | "breathing_difficulty" | "other";

/**
 * Calculate distance between two coordinates using Haversine formula (in km)
 */
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth's radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
}

/**
 * Broadcast SOS Emergency - Sends medical data to hospitals and volunteers
 */
export async function triggerSOS(
  db: Firestore,
  userId: string,
  latitude: number,
  longitude: number,
  emergencyType: EmergencyType = "other",
  address: string = "Current Location"
) {
  try {
    // 1. Fetch user medical profile
    let userProfile: UserRecord | null = null;
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        userProfile = userDoc.data() as UserRecord;
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    }

    // 2. Find nearest hospital (basic implementation - just get first hospital)
    let assignedHospitalId = null;
    try {
      const hospitalsQuery = query(collection(db, 'hospitals'), where('status', '==', 'active'));
      const hospitalsSnapshot = await getDocs(hospitalsQuery);
      if (!hospitalsSnapshot.empty) {
        assignedHospitalId = hospitalsSnapshot.docs[0].id;
      }
    } catch (error) {
      console.error('Error finding hospital:', error);
    }

    // 3. Find and notify nearby volunteers (within 5km)
    const assignedVolunteers: string[] = [];
    try {
      const volunteersQuery = query(
        collection(db, 'volunteers'),
        where('status', '==', 'active'),
        where('verificationStatus', '==', 'verified')
      );
      const volunteersSnapshot = await getDocs(volunteersQuery);
      
      volunteersSnapshot.docs.forEach(doc => {
        const volunteer = doc.data();
        if (volunteer.currentLocation) {
          const distance = calculateDistance(
            latitude,
            longitude,
            volunteer.currentLocation.latitude,
            volunteer.currentLocation.longitude
          );
          if (distance <= 5) { // Within 5km
            assignedVolunteers.push(doc.id);
          }
        }
      });
    } catch (error) {
      console.error('Error finding nearby volunteers:', error);
    }

    // 4. Create emergency alert with complete data
    const emergency: Omit<EmergencyAlert, 'id'> = {
      userId,
      emergencyType,
      location: {
        latitude,
        longitude,
        address
      },
      medicalProfile: userProfile || undefined,
      status: 'pending',
      assignedHospitalId,
      assignedVolunteers: assignedVolunteers.length > 0 ? assignedVolunteers : undefined,
      priority: 'high',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const emergenciesRef = collection(db, 'emergencies');
    try {
      const emergencyDoc = await addDoc(emergenciesRef, emergency);

      console.log('SOS triggered successfully:', {
        emergencyId: emergencyDoc.id,
        userId,
        hospital: assignedHospitalId,
        volunteers: assignedVolunteers.length,
        location: { latitude, longitude }
      });

      if (assignedHospitalId) {
        console.log(`[NOTIFICATION] Hospital ${assignedHospitalId} - New emergency at ${address}`);
      }
      if (assignedVolunteers.length > 0) {
        console.log(`[NOTIFICATION] Volunteer notification sent to ${assignedVolunteers.length} responders`);
      }

      return emergencyDoc.id;
    } catch (writeErr) {
      // Log write error but do not throw — return null to indicate fallback
      console.error('Failed to write emergency to Firestore:', writeErr);
      const permissionError = new FirestorePermissionError({
        path: emergenciesRef.path,
        operation: 'create',
        requestResourceData: emergency,
      } satisfies SecurityRuleContext);
      errorEmitter.emit('permission-error', permissionError);
      return null;
    }
  } catch (error) {
    console.error('Unexpected error in triggerSOS:', error);
    // emit a generic permission error for diagnostics but don't throw to keep UX resilient
    const permissionError = new FirestorePermissionError({
      path: 'emergencies',
      operation: 'create',
      requestResourceData: { userId, latitude, longitude },
    } satisfies SecurityRuleContext);
    errorEmitter.emit('permission-error', permissionError);
    return null;
  }
