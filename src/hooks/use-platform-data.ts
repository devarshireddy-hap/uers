// src/hooks/use-platform-data.ts - React hooks for cross-platform data management

import { useCallback, useEffect, useState } from 'react';
import { useFirestore } from '@/firebase';
import type {
  UserRecord,
  AmbulanceUnit,
  HospitalFacility,
  VolunteerResponder,
  EmergencyAlert,
} from '@/lib/types';
import {
  getHospitalWithDetails,
  getHospitalAmbulances,
  getNearbyVolunteers,
  getUserEmergencyProfile,
  getActiveEmergencies,
  getAmbulanceEmergencies,
  getVolunteerEmergencies,
  getHospitalBedsAvailability,
  getResponderStats,
} from '@/lib/platform-coordination';

export function useHospitalData(hospitalId: string) {
  const db = useFirestore();
  const [hospital, setHospital] = useState<HospitalFacility | null>(null);
  const [ambulances, setAmbulances] = useState<AmbulanceUnit[]>([]);
  const [activeEmergencies, setActiveEmergencies] = useState<EmergencyAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const [hospitalData, ambulanceData, emergencies] = await Promise.all([
        getHospitalWithDetails(db, hospitalId),
        getHospitalAmbulances(db, hospitalId),
        getActiveEmergencies(db, hospitalId),
      ]);
      setHospital(hospitalData);
      setAmbulances(ambulanceData);
      setActiveEmergencies(emergencies);
      setLoading(false);
    };
    fetchData();
  }, [db, hospitalId]);

  return { hospital, ambulances, activeEmergencies, loading };
}

export function useAmbulanceData(ambulanceId: string) {
  const db = useFirestore();
  const [ambulance, setAmbulance] = useState<AmbulanceUnit | null>(null);
  const [emergencies, setEmergencies] = useState<EmergencyAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        // Fetch ambulance data
        const ambulanceEmergencies = await getAmbulanceEmergencies(db, ambulanceId);
        setEmergencies(ambulanceEmergencies);
      } catch (error) {
        console.error('Error fetching ambulance data:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [db, ambulanceId]);

  return { ambulance, emergencies, loading };
}

export function useVolunteerData(volunteerId: string) {
  const db = useFirestore();
  const [volunteer, setVolunteer] = useState<VolunteerResponder | null>(null);
  const [emergencies, setEmergencies] = useState<EmergencyAlert[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const volunteerEmergencies = await getVolunteerEmergencies(db, volunteerId);
        setEmergencies(volunteerEmergencies);
      } catch (error) {
        console.error('Error fetching volunteer data:', error);
      }
      setLoading(false);
    };
    fetchData();
  }, [db, volunteerId]);

  return { volunteer, emergencies, loading };
}

export function useUserData(userId: string) {
  const db = useFirestore();
  const [patient, setPatient] = useState<UserRecord | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const patientData = await getUserEmergencyProfile(db, userId);
      setPatient(patientData);
      setLoading(false);
    };
    fetchData();
  }, [db, userId]);

  return { patient, loading };
}

export function useNearbyVolunteers(latitude: number, longitude: number, radiusKm?: number) {
  const db = useFirestore();
  const [volunteers, setVolunteers] = useState<VolunteerResponder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const nearbyVols = await getNearbyVolunteers(db, latitude, longitude, radiusKm);
      setVolunteers(nearbyVols);
      setLoading(false);
    };
    fetchData();
  }, [db, latitude, longitude, radiusKm]);

  return { volunteers, loading };
}

export function useBedsAvailability() {
  const db = useFirestore();
  const [beds, setBeds] = useState<Array<{ hospitalId: string; hospitalName: string; available: number; total: number }>>([]);
  const [loading, setLoading] = useState(true);

  const refetch = useCallback(async () => {
    setLoading(true);
    const data = await getHospitalBedsAvailability(db);
    setBeds(data);
    setLoading(false);
  }, [db]);

  useEffect(() => {
    refetch();
  }, [refetch]);

  return { beds, loading, refetch };
}

export function useResponderStats(platformType: 'hospital' | 'ambulance') {
  const db = useFirestore();
  const [stats, setStats] = useState({ total: 0, active: 0, onDuty: 0, onCall: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      const data = await getResponderStats(db, platformType);
      setStats(data);
      setLoading(false);
    };
    fetchData();
  }, [db, platformType]);

  return { stats, loading };
}
