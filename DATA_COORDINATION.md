# Data Coordination & Platform Integration Guide

## Overview
The UERS system is built with **cross-platform data coordination** at its core, enabling seamless information flow between hospitals, ambulance units, certified medical volunteers, and patients during emergency response.

## Architecture

### 1. **Data Models** (`src/lib/types.ts`)
Unified TypeScript interfaces for all platforms:

- **PatientRecord**: Emergency profiles with blood group, allergies, chronic conditions
- **AmbulanceUnit**: Vehicle details, crew info, current location tracking
- **HospitalFacility**: ER bed management, staff, assigned ambulances
- **VolunteerResponder**: Certification, verification status, availability radius
- **EmergencyAlert**: Coordination object connecting all responders

### 2. **Firestore Collections Structure**
```
firebase/
├── patients/
│   ├── patient-001: PatientRecord
│   ├── patient-002: PatientRecord
│   └── ...
├── ambulances/
│   ├── amb-001: AmbulanceUnit
│   ├── amb-002: AmbulanceUnit
│   └── ...
├── hospitals/
│   ├── hospital-001: HospitalFacility
│   ├── hospital-002: HospitalFacility
│   └── ...
├── volunteers/
│   ├── vol-001: VolunteerResponder
│   ├── vol-002: VolunteerResponder
│   └── ...
└── emergencies/
    ├── emergency-001: EmergencyAlert
    └── ...
```

## Data Coordination Features

### 1. **Hospital Dashboard**
Hospitals can see:
- ✓ All assigned ambulance units with real-time location
- ✓ Active incoming emergencies
- ✓ ER bed availability (total/occupied/available)
- ✓ Hospital staff and emergency contacts
- ✓ Patient information when emergency arrives

**Hook**: `useHospitalData(hospitalId)`

### 2. **Ambulance Coordination**
Ambulances can:
- ✓ Receive emergency dispatch from hospital
- ✓ View patient medical history in real-time
- ✓ Access nearby volunteer responders
- ✓ Update location for hospital tracking
- ✓ Report emergency status changes

**Hook**: `useAmbulanceData(ambulanceId)`

### 3. **Volunteer Network**
Certified responders:
- ✓ Receive nearby emergency alerts (5-10km radius)
- ✓ View patient emergency profile
- ✓ Connect to ambulance crew
- ✓ Track response completion rate and rating
- ✓ Certificate verification status

**Hook**: `useVolunteerData(volunteerId)`

### 4. **Patient Emergency Profile**
Patients can:
- ✓ Send SOS alert (triggers hospital + ambulance + volunteers)
- ✓ Share medical profile with responders
- ✓ Track ambulance arrival in real-time
- ✓ View hospital bed availability
- ✓ Manage emergency contacts

**Hook**: `usePatientData(patientId)`

## Key Coordination Functions

### Platform Coordination (`src/lib/platform-coordination.ts`)

```typescript
// Get hospital with all details
getHospitalWithDetails(db, hospitalId) → HospitalFacility

// Get ambulances assigned to hospital
getHospitalAmbulances(db, hospitalId) → AmbulanceUnit[]

// Find volunteers within radius
getNearbyVolunteers(db, latitude, longitude, radiusKm) → VolunteerResponder[]

// Get patient emergency profile for responders
getPatientEmergencyProfile(db, patientId) → PatientRecord

// Get active emergencies
getActiveEmergencies(db, hospitalId) → EmergencyAlert[]

// Monitor bed availability
getHospitalBedsAvailability(db) → BedStatus[]

// Get responder statistics
getResponderStats(db, platformType) → Statistics
```

## Data Flow: Emergency Scenario

```
1. Patient sends SOS
   ↓
2. Emergency alert created with patient location
   ↓
3. Hospital receives emergency notification
   ↓
4. Hospital assigns ambulance (if available)
   ↓
5. Ambulance receives dispatch + patient profile
   ↓
6. Nearby volunteers notified (within radius)
   ↓
7. Volunteer accepts → joins response
   ↓
8. Hospital updates bed availability reduction
   ↓
9. Ambulance tracks to hospital
   ↓
10. Hospital admits patient → beds update
   ↓
11. Emergency marked complete
   ↓
12. Response metrics updated for all parties
```

## Sample Registrations (Seed Data)

### 5 Hospital Registrations
1. **City General Hospital** (Central) - 50 ER beds
2. **Apollo Emergency Care** (North) - 60 ER beds
3. **MaxCare Trauma Center** (East) - 45 ER beds
4. **SafeHealth Medical Institute** (Central) - 70 ER beds
5. **Sunrise Medical Complex** (North) - 55 ER beds

### 5 + 5 Ambulance Units
- **City General**: AMB-DL-0001, AMB-DL-0002
- **Apollo**: AMB-DL-0003, AMB-DL-0004, AMB-DL-0005
- **MaxCare**: AMB-DL-0006, AMB-DL-0007
- **SafeHealth**: AMB-DL-0008
- **Sunrise**: AMB-DL-0009, AMB-DL-0010

### 5 Certified Medical Volunteers
1. **Ananya Gupta** - BLS Certified (42 responses, 4.8★)
2. **Rohan Mehta** - First Aid + ALS (67 responses, 4.9★)
3. **Priya Sharma** - Nursing Diploma (89 responses, 4.7★)
4. **Ajay Singh** - Advanced Life Support (54 responses, 4.6★)
5. **Deepa Iyer** - Cardiac Life Support (73 responses, 4.9★)

### 5 Patient Records
1. **John Doe** - O+, Diabetes, Hypertension
2. **Sarah Johnson** - A-, Asthma
3. **Ahmed Khan** - B+, Cardiac History
4. **Lisa Chen** - AB+, Nut Allergies
5. **Rajesh Mishra** - O-, Kidney Disease

## Accessing Data

### Load Demo Data
Visit: `http://localhost:9002/initialize`

Click "Load Demo Data" to populate Firestore with all test registrations.

### Use Data in Components

```typescript
import { useHospitalData } from '@/hooks/use-platform-data';

export function HospitalDashboard() {
  const { hospital, ambulances, activeEmergencies, loading } = 
    useHospitalData('hospital-001');
    
  if (loading) return <Skeleton />;
  
  return (
    <>
      <h1>{hospital.name}</h1>
      <p>Beds: {hospital.erBeds.available}/{hospital.erBeds.total}</p>
      <AmbulanceList ambulances={ambulances} />
      <EmergencyList emergencies={activeEmergencies} />
    </>
  );
}
```

## Security & Permissions

Each platform has restricted access:
- **Patients**: Read own profile, upload medical records, trigger SOS
- **Hospital**: Read assigned ambulances & emergencies, update bed status
- **Ambulance**: Read dispatch, patient profile, nearby volunteers
- **Volunteer**: Read assigned emergencies, update response status

Implement Firebase Security Rules:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /patients/{patientId} {
      allow read, write: if request.auth.uid == patientId;
    }
    match /hospitals/{hospitalId} {
      allow read, write: if isHospitalStaff(hospitalId);
    }
    match /ambulances/{ambulanceId} {
      allow read, write: if isCrewMember(ambulanceId);
    }
    match /volunteers/{volunteerId} {
      allow read, write: if request.auth.uid == volunteerId;
    }
  }
}
```

## Testing Workflows

### Test 1: Emergency Dispatch
1. Login as **Patient** → Send SOS
2. Login as **Hospital** → See incoming emergency
3. Assign **Ambulance** → Ambulance receives dispatch
4. Login as **Volunteer** → Receive nearby alert
5. Track response completion

### Test 2: Multi-Hospital Coordination
1. Create emergency in North area
2. Check **SafeHealth** (Central) and **Sunrise** (North) dashboards
3. Route to nearest available hospital
4. Monitor bed availability updates

### Test 3: Volunteer Network
1. Verify all 5 volunteers active
2. Create emergency near volunteer location (28.61°N, 77.21°E)
3. Check auto-notification to nearby volunteers
4. Accept response and update status

## Future Enhancements

- [ ] Real-time WebSocket updates instead of polling
- [ ] Push notifications for mobile platforms
- [ ] AI-based optimal routing for ambulances
- [ ] Predictive bed availability with ML
- [ ] Integration with government emergency services
- [ ] Offline mode with sync
- [ ] Advanced reporting and analytics dashboard
- [ ] Multi-language support

---

**Last Updated**: February 10, 2026  
**Version**: 2.0 (Cross-Platform Coordination Release)
