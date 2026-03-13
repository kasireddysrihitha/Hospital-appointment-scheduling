import java.util.*;

// ============================================================
//  MediCare+ Hospital Management System
//  DSA Coverage: CO1 (Sort/Search) | CO2 (LinkedList) |
//                CO3 (Stack/Queue) | CO4 (HashMap)    |
//                CO5 (Billing)     | CO6 (Integration)
//  Run: javac HospitalSystem.java && java HospitalSystem
// ============================================================

// ── CO2: Patient node used in LinkedList ──
class Patient {
    int id;
    String name, symptoms;
    Patient(int id, String name, String symptoms) {
        this.id = id; this.name = name; this.symptoms = symptoms;
    }
    public String toString() {
        return "ID:" + id + " | " + name + " | Symptoms: " + symptoms;
    }
}

// ── CO4: Doctor stored in HashMap ──
class Doctor {
    String id, name, specialization;
    int fee;
    Doctor(String id, String name, String spec, int fee) {
        this.id = id; this.name = name; this.specialization = spec; this.fee = fee;
    }
    public String toString() {
        return "[" + id + "] Dr." + name + " | " + specialization + " | Fee: Rs." + fee;
    }
}

// ── CO5: Appointment record for billing ──
class Appointment {
    String patientName, doctorName;
    int fee;
    Appointment(String pName, String dName, int fee) {
        this.patientName = pName; this.doctorName = dName; this.fee = fee;
    }
    public String toString() {
        return patientName + " -> Dr." + doctorName + " | Rs." + fee;
    }
}

public class HospitalDSA {

    // ── CO2: LinkedList for patient records ──
    static LinkedList<Patient> patientList = new LinkedList<>();

    // ── CO4: HashMap for doctor lookup ──
    static HashMap<String, Doctor> doctorMap = new HashMap<>();

    // ── CO3: Queue for OPD appointments (FIFO) ──
    static Queue<Appointment> appointmentQueue = new LinkedList<>();

    // ── CO3: Stack for Undo Last Booking ──
    static Stack<Appointment> bookingStack = new Stack<>();

    // ── CO5: ArrayList to accumulate bill items ──
    static ArrayList<String> billItems = new ArrayList<>();

    static int patientIdCounter = 101;
    static Scanner sc = new Scanner(System.in);

    public static void main(String[] args) {
        loadDoctors();  // Pre-load doctors into HashMap
        int choice;
        do {
            printMenu();
            System.out.print("Enter choice: ");
            choice = sc.nextInt(); sc.nextLine();
            switch (choice) {
                case 1 -> registerPatient();
                case 2 -> viewDoctors();
                case 3 -> bookAppointment();
                case 4 -> undoLastBooking();
                case 5 -> sortPatients();
                case 6 -> searchPatient();
                case 7 -> showBillSummary();
                case 0 -> System.out.println("\n👋 Thank you for using MediCare+. Stay Healthy!\n");
                default -> System.out.println("❌ Invalid choice. Try again.");
            }
        } while (choice != 0);
    }

    // ── Preload doctors into CO4 HashMap ──
    static void loadDoctors() {
        Doctor[] docs = {
            new Doctor("D01", "Ananya Sharma",  "Cardiologist",    800),
            new Doctor("D02", "Suresh Rao",     "Orthopedic",      700),
            new Doctor("D03", "Lakshmi Devi",   "Pediatrician",    400),
            new Doctor("D04", "Ravi Kiran",     "Neurologist",     850),
            new Doctor("D05", "Mohammed Ali",   "General",         300),
            new Doctor("D06", "Vikram Rao",     "Ophthalmologist", 450),
        };
        for (Doctor d : docs) doctorMap.put(d.id, d);
    }

    static void printMenu() {
        System.out.println("\n===== MediCare Hospital System =====");
        System.out.println("  1. Register Patient");
        System.out.println("  2. View Doctors");
        System.out.println("  3. Book Appointment");
        System.out.println("  4. Undo Last Booking");
        System.out.println("  5. Sort Patients");
        System.out.println("  6. Search Patient");
        System.out.println("  7. Bill Summary");
        System.out.println("  0. Exit");
        System.out.println("=====================================");
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 1 — CO2: Register Patient into LinkedList
    // ────────────────────────────────────────────────────────────
    static void registerPatient() {
        System.out.println("\n--- Register Patient [CO2: LinkedList Insert] ---");
        System.out.print("Patient Name   : ");
        String name = sc.nextLine();
        System.out.print("Symptoms       : ");
        String symptoms = sc.nextLine();

        Patient p = new Patient(patientIdCounter++, name, symptoms);
        patientList.add(p);  // CO2: insert at end of LinkedList

        System.out.println("✅ Registered: " + p);
        System.out.println("   Total patients: " + patientList.size());
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 2 — CO4: View all doctors from HashMap
    // ────────────────────────────────────────────────────────────
    static void viewDoctors() {
        System.out.println("\n--- Available Doctors [CO4: HashMap Lookup] ---");
        if (doctorMap.isEmpty()) {
            System.out.println("No doctors available.");
            return;
        }
        // Sort by ID for clean display
        doctorMap.entrySet()
                 .stream()
                 .sorted(Map.Entry.comparingByKey())
                 .forEach(e -> System.out.println("  " + e.getValue()));
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 3 — CO3 + CO4 + CO5: Book Appointment
    //  Queue (OPD FIFO) + Stack (Undo) + Bill Accumulator
    // ────────────────────────────────────────────────────────────
    static void bookAppointment() {
        System.out.println("\n--- Book Appointment [CO3: Queue | CO4: HashMap | CO5: Billing] ---");

        if (patientList.isEmpty()) {
            System.out.println("⚠ No patients registered. Please register first (Option 1).");
            return;
        }

        // Show patients
        System.out.println("Registered Patients:");
        patientList.forEach(p -> System.out.println("  " + p));
        System.out.print("Enter Patient Name : ");
        String pName = sc.nextLine();

        // Verify patient exists — CO2: LinkedList search
        boolean found = patientList.stream().anyMatch(p -> p.name.equalsIgnoreCase(pName));
        if (!found) { System.out.println("❌ Patient not found."); return; }

        // Show doctors for selection
        viewDoctors();
        System.out.print("Enter Doctor ID (e.g. D01) : ");
        String docId = sc.nextLine().toUpperCase();

        // CO4: O(1) HashMap lookup
        Doctor doc = doctorMap.get(docId);
        if (doc == null) { System.out.println("❌ Doctor ID not found."); return; }

        Appointment appt = new Appointment(pName, doc.name, doc.fee);

        // CO3: Enqueue to OPD Queue (FIFO)
        appointmentQueue.offer(appt);

        // CO3: Push to Stack for undo support
        bookingStack.push(appt);

        // CO5: Add to bill
        billItems.add(pName + " | Dr." + doc.name + " (" + doc.specialization + ") | Rs." + doc.fee);

        System.out.println("✅ Appointment booked: " + appt);
        System.out.println("   OPD Queue size: " + appointmentQueue.size());
        System.out.println("\n   Next patient to be called: " +
            (appointmentQueue.peek() != null ? appointmentQueue.peek().patientName : "None"));
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 4 — CO3: Undo Last Booking using Stack (LIFO)
    // ────────────────────────────────────────────────────────────
    static void undoLastBooking() {
        System.out.println("\n--- Undo Last Booking [CO3: Stack Pop] ---");
        if (bookingStack.isEmpty()) {
            System.out.println("⚠ No bookings to undo.");
            return;
        }
        Appointment undone = bookingStack.pop();   // CO3: LIFO pop

        // Remove from queue and bill too
        appointmentQueue.remove(undone);
        billItems.removeIf(item -> item.contains(undone.patientName) && item.contains(undone.doctorName));

        System.out.println("↩ Undone: " + undone);
        System.out.println("   Remaining bookings in stack: " + bookingStack.size());
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 5 — CO1: Sort Patients (Bubble Sort by Name)
    // ────────────────────────────────────────────────────────────
    static void sortPatients() {
        System.out.println("\n--- Sort Patients [CO1: Bubble Sort by Name] ---");
        if (patientList.isEmpty()) {
            System.out.println("⚠ No patients to sort.");
            return;
        }

        // CO2: Convert LinkedList to array for sorting
        Patient[] arr = patientList.toArray(new Patient[0]);

        // CO1: Bubble Sort — O(n²)
        int n = arr.length;
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - 1 - i; j++) {
                if (arr[j].name.compareToIgnoreCase(arr[j+1].name) > 0) {
                    Patient tmp = arr[j]; arr[j] = arr[j+1]; arr[j+1] = tmp;
                }
            }
        }

        // Rebuild LinkedList in sorted order — CO2: clear + re-insert
        patientList.clear();
        Collections.addAll(patientList, arr);

        System.out.println("✅ Patients sorted alphabetically:");
        patientList.forEach(p -> System.out.println("  " + p));
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 6 — CO1: Search Patient (Linear Search by name)
    //             + Binary Search by ID (on sorted array)
    // ────────────────────────────────────────────────────────────
    static void searchPatient() {
        System.out.println("\n--- Search Patient [CO1: Linear + Binary Search] ---");
        System.out.println("  1. Search by Name (Linear Search)");
        System.out.println("  2. Search by ID   (Binary Search)");
        System.out.print("Choose search type: ");
        int type = sc.nextInt(); sc.nextLine();

        if (type == 1) {
            // CO1: Linear Search — O(n)
            System.out.print("Enter name to search: ");
            String name = sc.nextLine();
            boolean found = false;
            for (Patient p : patientList) {         // CO2: traverse LinkedList
                if (p.name.equalsIgnoreCase(name)) {
                    System.out.println("✅ Found (Linear Search): " + p);
                    found = true; break;
                }
            }
            if (!found) System.out.println("❌ Patient '" + name + "' not found.");

        } else if (type == 2) {
            // CO1: Binary Search — O(log n) — requires sorted array by ID
            System.out.print("Enter Patient ID to search: ");
            int targetId = sc.nextInt(); sc.nextLine();

            Patient[] arr = patientList.toArray(new Patient[0]);
            Arrays.sort(arr, Comparator.comparingInt(p -> p.id)); // sort by ID first

            int lo = 0, hi = arr.length - 1, result = -1;
            while (lo <= hi) {
                int mid = (lo + hi) / 2;
                if (arr[mid].id == targetId)      { result = mid; break; }
                else if (arr[mid].id < targetId)    lo = mid + 1;
                else                                hi = mid - 1;
            }
            if (result != -1) System.out.println("✅ Found (Binary Search): " + arr[result]);
            else              System.out.println("❌ Patient ID " + targetId + " not found.");
        } else {
            System.out.println("❌ Invalid option.");
        }
    }

    // ────────────────────────────────────────────────────────────
    //  OPTION 7 — CO5 + CO6: Bill Summary + OPD Queue Flush
    //  Integrated workflow — shows complete session summary
    // ────────────────────────────────────────────────────────────
    static void showBillSummary() {
        System.out.println("\n===== BILLING SUMMARY [CO5: ArrayList | CO6: Integration] =====");

        // CO5: Bill accumulator — ArrayList of line items
        if (billItems.isEmpty()) {
            System.out.println("  No appointments billed yet.");
        } else {
            int total = 0;
            System.out.println("  Bill Items:");
            for (String item : billItems) {
                System.out.println("    • " + item);
                // Extract fee from end of string "Rs.XXX"
                try {
                    String[] parts = item.split("Rs\\.");
                    total += Integer.parseInt(parts[parts.length - 1].trim());
                } catch (Exception ignored) {}
            }
            System.out.println("  " + "─".repeat(50));
            System.out.println("  TOTAL PAYABLE : Rs." + total);
        }

        // CO6: OPD Queue — show pending patients
        System.out.println("\n  OPD Queue (pending appointments):");
        if (appointmentQueue.isEmpty()) {
            System.out.println("    No pending appointments.");
        } else {
            Queue<Appointment> temp = new LinkedList<>(appointmentQueue);
            int token = 1;
            while (!temp.isEmpty())
                System.out.println("    Token-" + token++ + ": " + temp.poll());
        }

        // CO2: LinkedList — all registered patients
        System.out.println("\n  Registered Patients (" + patientList.size() + "):");
        if (patientList.isEmpty()) System.out.println("    None.");
        else patientList.forEach(p -> System.out.println("    " + p));

        System.out.println("=".repeat(55));
    }
}