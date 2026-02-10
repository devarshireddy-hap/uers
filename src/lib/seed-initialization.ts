// src/lib/seed-initialization.ts - Initialize seed data to Firestore

import { Firestore, collection, doc, setDoc, writeBatch } from 'firebase/firestore';
import { SEED_HOSPITALS, SEED_AMBULANCES, SEED_VOLUNTEERS, SEED_USERS } from './seed-data';
import type { HospitalFacility, AmbulanceUnit, VolunteerResponder, UserRecord } from './types';

/**
 * Initialize all seed data to Firestore
 * WARNING: This will overwrite existing data in these collections
 */
export async function initializeSeedData(db: Firestore): Promise<{
  success: boolean;
  message: string;
  counts: { hospitals: number; ambulances: number; volunteers: number; users: number };
}> {
  try {
    const batch = writeBatch(db);

    // Add hospitals
    SEED_HOSPITALS.forEach(hospital => {
      const docRef = doc(collection(db, 'hospitals'), hospital.id);
      batch.set(docRef, hospital);
    });

    // Add ambulances
    SEED_AMBULANCES.forEach(ambulance => {
      const docRef = doc(collection(db, 'ambulances'), ambulance.id);
      batch.set(docRef, ambulance);
    });

    // Add volunteers
    SEED_VOLUNTEERS.forEach(volunteer => {
      const docRef = doc(collection(db, 'volunteers'), volunteer.id);
      batch.set(docRef, volunteer);
    });

    // Add users
    SEED_USERS.forEach(user => {
      const docRef = doc(collection(db, 'users'), user.id);
      batch.set(docRef, user);
    });

    await batch.commit();

    return {
      success: true,
      message: 'Seed data initialized successfully',
      counts: {
        hospitals: SEED_HOSPITALS.length,
        ambulances: SEED_AMBULANCES.length,
        volunteers: SEED_VOLUNTEERS.length,
        users: SEED_USERS.length,
      },
    };
  } catch (error) {
    console.error('Error initializing seed data:', error);
    return {
      success: false,
      message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      counts: { hospitals: 0, ambulances: 0, volunteers: 0, users: 0 },
    };
  }
}

/**
 * Add a new hospital to Firestore
 */
export async function addHospital(db: Firestore, hospital: HospitalFacility): Promise<boolean> {
  try {
    await setDoc(doc(db, 'hospitals', hospital.id), hospital);
    return true;
  } catch (error) {
    console.error('Error adding hospital:', error);
    return false;
  }
}

/**
 * Add a new ambulance unit to Firestore
 */
export async function addAmbulance(db: Firestore, ambulance: AmbulanceUnit): Promise<boolean> {
  try {
    await setDoc(doc(db, 'ambulances', ambulance.id), ambulance);
    return true;
  } catch (error) {
    console.error('Error adding ambulance:', error);
    return false;
  }
}

/**
 * Add a new volunteer to Firestore
 */
export async function addVolunteer(db: Firestore, volunteer: VolunteerResponder): Promise<boolean> {
  try {
    await setDoc(doc(db, 'volunteers', volunteer.id), volunteer);
    return true;
  } catch (error) {
    console.error('Error adding volunteer:', error);
    return false;
  }
}

/**
 * Add a new user to Firestore
 */
export async function addUser(db: Firestore, user: UserRecord): Promise<boolean> {
  try {
    await setDoc(doc(db, 'users', user.id), user);
    return true;
  } catch (error) {
    console.error('Error adding user:', error);
    return false;
  }
}

/**
 * Clear all seed collections (use with caution!)
 */
export async function clearSeedData(db: Firestore): Promise<boolean> {
  try {
    const batch = writeBatch(db);

    // Clear hospitals
    SEED_HOSPITALS.forEach(hospital => {
      batch.delete(doc(db, 'hospitals', hospital.id));
    });

    // Clear ambulances
    SEED_AMBULANCES.forEach(ambulance => {
      batch.delete(doc(db, 'ambulances', ambulance.id));
    });

    // Clear volunteers
    SEED_VOLUNTEERS.forEach(volunteer => {
      batch.delete(doc(db, 'volunteers', volunteer.id));
    });

    // Clear users
    SEED_USERS.forEach(user => {
      batch.delete(doc(db, 'users', user.id));
    });

    await batch.commit();
    return true;
  } catch (error) {
    console.error('Error clearing seed data:', error);
    return false;
  }
}
