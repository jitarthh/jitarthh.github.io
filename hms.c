#include <stdio.h>
#include <conio.h>
#include <stdlib.h>
#include <string.h>

#define PATIENT_FILE "PATIENT.DAT"
#define APPOINTMENT_FILE "APPOINT.DAT"

/* Patient Structure */

struct Patient
{
    int id;
    char name[50];
    int age;
    char gender[15];
    char phone[20];
};

/* Doctor Structure */

struct Doctor
{
    int id;
    char name[40];
    char specialization[40];
};

/* Appointment Structure */

struct Appointment
{
    int id;
    int patientId;
    int doctorId;
    char date[20];
    char time[20];
};

/* Doctor Records */

struct Doctor doctors[4] =
{
    {101, "Dr. Amit Sharma", "General Physician"},
    {102, "Dr. Neha Patel", "Cardiologist"},
    {103, "Dr. Raj Mehta", "Dentist"},
    {104, "Dr. Priya Shah", "Neurologist"}
};

/* Function Declarations */

void addPatient();
void viewPatients();
void searchPatient();
void viewDoctors();
void bookAppointment();
void viewAppointments();

int patientExists(int id);
int doctorExists(int id);

/* Check Patient ID */

int patientExists(int id)
{
    FILE *fp;
    struct Patient p;

    fp = fopen(PATIENT_FILE, "rb");

    if (fp == NULL)
        return 0;

    while (fread(&p, sizeof(p), 1, fp) == 1)
    {
        if (p.id == id)
        {
            fclose(fp);
            return 1;
        }
    }

    fclose(fp);
    return 0;
}

/* Check Doctor ID */

int doctorExists(int id)
{
    int i;

    for (i = 0; i < 4; i++)
    {
        if (doctors[i].id == id)
            return 1;
    }

    return 0;
}

/* 1. Add Patient */

void addPatient()
{
    FILE *fp;
    struct Patient p;

    clrscr();

    printf("\n===== PATIENT REGISTRATION =====\n");

    printf("\nEnter Patient ID: ");
    scanf("%d", &p.id);

    if (patientExists(p.id))
    {
        printf("\nPatient ID already exists!");
        getch();
        return;
    }

    fflush(stdin);

    printf("Enter Patient Name: ");
    gets(p.name);

    printf("Enter Age: ");
    scanf("%d", &p.age);

    fflush(stdin);

    printf("Enter Gender: ");
    gets(p.gender);

    printf("Enter Phone Number: ");
    gets(p.phone);

    fp = fopen(PATIENT_FILE, "ab");

    if (fp == NULL)
    {
        printf("\nFile Error!");
        getch();
        return;
    }

    fwrite(&p, sizeof(p), 1, fp);

    fclose(fp);

    printf("\nPatient Registered Successfully!");

    getch();
}

/* 2. View All Patients */

void viewPatients()
{
    FILE *fp;
    struct Patient p;
    int found = 0;

    clrscr();

    fp = fopen(PATIENT_FILE, "rb");

    if (fp == NULL)
    {
        printf("\nNo Patient Records Found!");
        getch();
        return;
    }

    printf("\n========== PATIENT RECORDS ==========\n");

    printf("\nID\tName\t\tAge\tGender\tPhone");

    printf("\n---------------------------------------------");

    while (fread(&p, sizeof(p), 1, fp) == 1)
    {
        printf("\n%d\t%s\t%d\t%s\t%s",
               p.id,
               p.name,
               p.age,
               p.gender,
               p.phone);

        found = 1;
    }

    if (found == 0)
        printf("\nNo Records Available!");

    fclose(fp);

    getch();
}

/* 3. Search Patient */

void searchPatient()
{
    FILE *fp;
    struct Patient p;
    int id;
    int found = 0;

    clrscr();

    printf("\n===== SEARCH PATIENT =====");

    printf("\n\nEnter Patient ID: ");
    scanf("%d", &id);

    fp = fopen(PATIENT_FILE, "rb");

    if (fp == NULL)
    {
        printf("\nNo Patient Records Found!");
        getch();
        return;
    }

    while (fread(&p, sizeof(p), 1, fp) == 1)
    {
        if (p.id == id)
        {
            printf("\n\nPatient Found!");

            printf("\nPatient ID : %d", p.id);
            printf("\nName       : %s", p.name);
            printf("\nAge        : %d", p.age);
            printf("\nGender     : %s", p.gender);
            printf("\nPhone      : %s", p.phone);

            found = 1;
            break;
        }
    }

    if (found == 0)
        printf("\nPatient Not Found!");

    fclose(fp);

    getch();
}

/* 4. View Doctors */

void viewDoctors()
{
    int i;

    clrscr();

    printf("\n========== DOCTOR DETAILS ==========\n");

    printf("\nDoctor ID\tDoctor Name\tSpecialization");

    printf("\n---------------------------------------------");

    for (i = 0; i < 4; i++)
    {
        printf("\n%d\t\t%s\t%s",
               doctors[i].id,
               doctors[i].name,
               doctors[i].specialization);
    }

    getch();
}

/* 5. Book Appointment */

void bookAppointment()
{
    FILE *fp;
    struct Appointment a;

    clrscr();

    printf("\n===== BOOK APPOINTMENT =====");

    printf("\n\nEnter Appointment ID: ");
    scanf("%d", &a.id);

    printf("Enter Patient ID: ");
    scanf("%d", &a.patientId);

    if (!patientExists(a.patientId))
    {
        printf("\nPatient Does Not Exist!");
        getch();
        return;
    }

    printf("\nAvailable Doctors:");

    printf("\n101 - Dr. Amit Sharma");
    printf("\n102 - Dr. Neha Patel");
    printf("\n103 - Dr. Raj Mehta");
    printf("\n104 - Dr. Priya Shah");

    printf("\n\nEnter Doctor ID: ");
    scanf("%d", &a.doctorId);

    if (!doctorExists(a.doctorId))
    {
        printf("\nInvalid Doctor ID!");
        getch();
        return;
    }

    fflush(stdin);

    printf("Enter Date (DD-MM-YYYY): ");
    gets(a.date);

    printf("Enter Time: ");
    gets(a.time);

    fp = fopen(APPOINTMENT_FILE, "ab");

    if (fp == NULL)
    {
        printf("\nFile Error!");
        getch();
        return;
    }

    fwrite(&a, sizeof(a), 1, fp);

    fclose(fp);

    printf("\nAppointment Booked Successfully!");

    getch();
}

/* 6. View Appointments */

void viewAppointments()
{
    FILE *fp;
    struct Appointment a;
    int found = 0;
    int i;

    clrscr();

    fp = fopen(APPOINTMENT_FILE, "rb");

    if (fp == NULL)
    {
        printf("\nNo Appointments Found!");
        getch();
        return;
    }

    printf("\n========== APPOINTMENT DETAILS ==========\n");

    printf("\nApp.ID\tPatient ID\tDoctor\t\tDate\t\tTime");

    printf("\n----------------------------------------------------------");

    while (fread(&a, sizeof(a), 1, fp) == 1)
    {
        for (i = 0; i < 4; i++)
        {
            if (doctors[i].id == a.doctorId)
            {
                printf("\n%d\t%d\t\t%s\t%s\t%s",
                       a.id,
                       a.patientId,
                       doctors[i].name,
                       a.date,
                       a.time);

                found = 1;
                break;
            }
        }
    }

    if (found == 0)
        printf("\nNo Appointments Available!");

    fclose(fp);

    getch();
}

/* Main Function */

void main()
{
    int choice;

    do
    {
        clrscr();

        printf("\n====================================");
        printf("\n      HOSPITAL MANAGEMENT SYSTEM");
        printf("\n====================================");

        printf("\n\n1. Register Patient");
        printf("\n2. View All Patients");
        printf("\n3. Search Patient");
        printf("\n4. View Doctors");
        printf("\n5. Book Appointment");
        printf("\n6. View Appointments");
        printf("\n0. Exit");

        printf("\n\n====================================");

        printf("\nEnter Your Choice: ");
        scanf("%d", &choice);

        switch (choice)
        {
            case 1:
                addPatient();
                break;

            case 2:
                viewPatients();
                break;

            case 3:
                searchPatient();
                break;

            case 4:
                viewDoctors();
                break;

            case 5:
                bookAppointment();
                break;

            case 6:
                viewAppointments();
                break;

            case 0:
                printf("\nThank You!");
                break;

            default:
                printf("\nInvalid Choice!");
                getch();
        }

    } while (choice != 0);

    getch();
}
