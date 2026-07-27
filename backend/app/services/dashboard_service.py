import pandas as pd

patients = pd.read_csv("backend/datasets/patient_arrivals.csv")
beds = pd.read_csv("backend/datasets/bed_occupancy.csv")
staff = pd.read_csv("backend/datasets/staff_schedule.csv")

latest_patient = patients.iloc[-1]
latest_bed = beds.iloc[-1]
latest_staff = staff.iloc[-1]