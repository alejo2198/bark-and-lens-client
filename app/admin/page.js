"use client";
import React, { useState, useEffect } from "react";
import { getFirestore, collection, getDocs } from "firebase/firestore";
import styles from "./AppointmentList.module.scss";
import Button from "../components/UI/Button/Button";
import { db } from "../firebase/firebaseConfig";

const AppointmentTable = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const appointmentCollection = collection(db, "appointments");
        const snapshot = await getDocs(appointmentCollection);

        const fetchedAppointments = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setAppointments(fetchedAppointments);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching appointments: ", error);
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [db]);



  if (loading) {
    return <p>Loading appointments...</p>;
  }
  {appointments.map((appointment) => {
    console.log(appointment.email)
    console.log(appointment.id)
    console.log(appointment.date.toDate().toLocaleDateString())
    console.log(appointment.time)
  })}
  return (
    <div>
      <h2 className={styles.header}>Appointments</h2>
      <table className={styles.table}>
        <thead>
          <tr className={styles["table__header"]}>
            <th className={styles["table__field"]}>Email</th>
            <th className={styles["table__field"]}>Date</th>
            <th className={styles["table__field"]}>Time</th>
            <th className={styles["table__field"]}>Package</th>
            <th className={styles["table__field"]}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.length > 0 ? (
            appointments.map((appointment) => (
              <tr key={appointment.id} className={styles["table__row"]}>
                <td className={styles["table__cell"]}>{appointment.email}</td>
                <td className={styles["table__cell"]}>{appointment.date.toDate().toLocaleDateString()}</td>
                <td className={styles["table__cell"]}>{appointment.time}</td>
                <td className={styles["table__cell"]}>{appointment.package}</td>
                <td className={styles["table__cell"]}>
                  <Button variant="view" text="View Details" />
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className={styles["table__cell"]}>
                No appointments available.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AppointmentTable;
