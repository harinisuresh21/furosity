"use client";

import { useRef } from "react";
import Enquiry from "./Enquiry";
import styles from "./CourseRequest.module.css";

export default function CourseRequest({ course }) {
  const dialog = useRef(null);
  return (
    <div className={styles.gate}>
      <div className={styles.blur} aria-hidden="true"><i /><i /><i /></div>
      <div className={styles.prompt}>
        <p>Have a question about the full syllabus?</p>
        <button className="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>Request course</button>
      </div>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby="enquiry-heading">
        <button className={styles.close} onClick={() => dialog.current.close()} aria-label="Close enquiry">×</button>
        <Enquiry course={course} />
      </dialog>
    </div>
  );
}
