// src/lib/platform-coordination.ts - Cross-platform data coordination

import { Firestore, collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore';
import type { 
  UserRecord, 
  AmbulanceUnit, 
  HospitalFacility, 
  VolunteerResponder,
  EmergencyAlert 
} from './types';

/**
 * Fetch hospital details with associate ambulances and staff
 */
export async function getHospitalWithDetails(
  db: Firestore,
  hospitalId: string
): Promise<HospitalFacility | null> {
  try {
    const hospitalDoc = await getDoc(doc(db, 'hospitals', hospitalId));
    if (!hospitalDoc.exists()) return null;
    return hospitalDoc.data() as HospitalFacility;
  } catch (error) {
    console.error('Error fetching hospital:', error);
    return null;
  }
}

/**
 * Fetch all ambulances assigned to a hospital
 */
export async function getHospitalAmbulances(
  db: Firestore,
  hospitalId: string
): Promise<AmbulanceUnit[]> {
  try {
    const q = query(collection(db, 'ambulances'), where('hospital', '==', hospitalId));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as AmbulanceUnit);
  } catch (error) {
    console.error('Error fetching hospital ambulances:', error);
    return [];
  }
}

/**
 * Fetch nearby volunteers for emergency response
 */
export async function getNearbyVolunteers(
  db: Firestore,
  latitude: number,
  longitude: number,
  radiusKm: number = 5
): Promise<VolunteerResponder[]> {
  try {
    const q = query(
      collection(db, 'volunteers'),
      where('status', '==', 'active'),
      where('verificationStatus', '==', 'verified')
    );
    const querySnapshot = await getDocs(q);
    
    const volunteers = querySnapshot.docs.map(doc => doc.data() as VolunteerResponder);
    
    // Filter by distance (simple distance calculation)
    return volunteers.filter(v => {
      if (!v.currentLocation) return false;
      const distance = calculateDistance(
        latitude,
        longitude,
        v.currentLocation.latitude,
        v.currentLocation.longitude
      );
      return distance <= radiusKm;
    });
  } catch (error) {
    console.error('Error fetching nearby volunteers:', error);
    return [];
  }
}

/**
 * Get user emergency profile for responders
 */
export async function getUserEmergencyProfile(
  db: Firestore,
  userId: string
): Promise<UserRecord | null> {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) return null;
    return userDoc.data() as UserRecord;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }
}

/**
 * Get active emergencies for a hospital
 */
export async function getActiveEmergencies(
  db: Firestore,
  hospitalId: string
): Promise<EmergencyAlert[]> {
  try {
    const q = query(
      collection(db, 'emergencies'),
      where('assignedHospitalId', '==', hospitalId),
      where('status', 'in', ['pending', 'assigned', 'en_route', 'arrived'])
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as EmergencyAlert);
  } catch (error) {
    console.error('Error fetching active emergencies:', error);
    return [];
  }
}

/**
 * Get emergencies assigned to ambulance
 */
export async function getAmbulanceEmergencies(
  db: Firestore,
  ambulanceId: string
): Promise<EmergencyAlert[]> {
  try {
    const q = query(
      collection(db, 'emergencies'),
      where('assignedAmbulanceId', '==', ambulanceId),
      where('status', 'in', ['pending', 'assigned', 'en_route', 'arrived'])
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as EmergencyAlert);
  } catch (error) {
    console.error('Error fetching ambulance emergencies:', error);
    return [];
  }
}

/**
 * Get emergencies for a volunteer responder
 */
export async function getVolunteerEmergencies(
  db: Firestore,
  volunteerId: string
): Promise<EmergencyAlert[]> {
  try {
    const q = query(
      collection(db, 'emergencies'),
      where('assignedVolunteers', 'array-contains', volunteerId),
      where('status', 'in', ['pending', 'assigned', 'en_route', 'arrived'])
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as EmergencyAlert);
  } catch (error) {
    console.error('Error fetching volunteer emergencies:', error);
    return [];
  }
}

/**
 * Get hospital bed availability across all hospitals
 */
export async function getHospitalBedsAvailability(
  db: Firestore
): Promise<Array<{ hospitalId: string; hospitalName: string; available: number; total: number }>> {
  try {
    const querySnapshot = await getDocs(collection(db, 'hospitals'));
    return querySnapshot.docs.map(doc => {
      const hospital = doc.data() as HospitalFacility;
      return {
        hospitalId: hospital.id,
        hospitalName: hospital.name,
        available: hospital.erBeds.available,
        total: hospital.erBeds.total,
      };
    });
  } catch (error) {
    console.error('Error fetching bed availability:', error);
    return [];
  }
}

/**
 * Get responder statistics for a facility/platform
 */
export async function getResponderStats(
  db: Firestore,
  platformType: 'hospital' | 'ambulance'
): Promise<{
  total: number;
  active: number;
  onDuty: number;
  onCall: number;
}> {
  try {
    const collectionName = platformType === 'hospital' ? 'hospitals' : 'ambulances';
    const querySnapshot = await getDocs(collection(db, collectionName));
    
    const stats = {
      total: 0,
      active: 0,
      onDuty: 0,
      onCall: 0,
    };
    
    querySnapshot.docs.forEach(doc => {
      const data = doc.data();
      stats.total++;
      if (data.status === 'active') stats.active++;
      if (data.status === 'on_duty') stats.onDuty++;
      if (data.status === 'on_call') stats.onCall++;
    });
    
    return stats;
  } catch (error) {
    console.error('Error fetching responder stats:', error);
    return { total: 0, active: 0, onDuty: 0, onCall: 0 };
  }
}

/**
 * Simple haversine distance calculation in km
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180);
}
