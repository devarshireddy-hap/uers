// src/lib/types.ts - Comprehensive data models for all platforms

export type UserRecord = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  bloodGroup: string;
  age?: number;
  weight?: number;
  allergies?: string[];
  chronicConditions?: string[];
  address: string;
  emergencyContacts: EmergencyContact[];
  medicalReports?: MedicalReport[];
  autoShareLocation: boolean;
  status: 'active' | 'inactive' | 'verified';
  createdAt: string;
  updatedAt: string;
};

export type AmbulanceUnit = {
  id: string;
  vehicleId: string;
  driverName: string;
  operatorName: string;
  email: string;
  phone: string;
  crewPin: string;
  status: 'active' | 'inactive' | 'on_duty' | 'emergency';
  currentLocation?: {
    latitude: number;
    longitude: number;
    timestamp: string;
  };
  totalEmergenciesHandled: number;
  hospital?: string; // Associated hospital ID
  createdAt: string;
  updatedAt: string;
};

export type HospitalFacility = {
  id: string;
  name: string;
  hospitalCode: string;
  email: string;
  emergencyContact: string;
  branch: 'central' | 'north' | 'east';
  address: string;
  erBeds: {
    total: number;
    occupied: number;
    available: number;
  };
  ambulances: string[]; // Array of ambulance IDs
  staff: HospitalStaff[];
  status: 'active' | 'inactive';
  createdAt: string;
  updatedAt: string;
};

export type VolunteerResponder = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  certificationType: string; // e.g., "BLS", "ALS", "First Aid"
  certificateUrl?: string;
  certificateExpiry?: string;
  verificationStatus: 'pending' | 'verified' | 'expired' | 'rejected';
  availabilityRadius: number; // in km
  currentLocation?: {
    latitude: number;
    longitude: number;
  };
  responsesCompleted: number;
  rating: number; // 0-5
  status: 'active' | 'inactive' | 'on_call';
  createdAt: string;
  updatedAt: string;
};

export type EmergencyAlert = {
  id: string;
  userId: string;
  emergencyType: 'heart_attack' | 'accident' | 'fire' | 'breathing_difficulty' | 'other';
  location: {
    latitude: number;
    longitude: number;
    address?: string;
  };
  medicalProfile?: UserRecord;
  status: 'pending' | 'assigned' | 'en_route' | 'arrived' | 'completed' | 'cancelled';
  assignedAmbulanceId?: string;
  assignedHospitalId?: string;
  assignedVolunteers?: string[]; // Array of volunteer IDs
  priority: 'low' | 'medium' | 'high' | 'critical';
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
};

export type EmergencyContact = {
  id: string;
  name: string;
  phone: string;
  relationship: string;
};

export type MedicalReport = {
  id: string;
  title: string;
  type: 'Clinical' | 'Radiology' | 'Laboratory' | 'Uploaded';
  date: string;
  url?: string;
};

export type HospitalStaff = {
  id: string;
  name: string;
  role: string; // Doctor, Nurse, Attendant, etc.
  email: string;
};
