"use client";

import { useState } from "react";
import Container from "@/components/layout/Container";
import { Animate } from "@/components/animations";
import { FiCheckCircle, FiChevronDown, FiFileText, FiMail } from "react-icons/fi";
import type { GrievanceFormData } from "@/template/grievance/types";
import { CHARACTER_LIMITS } from "@/lib/constants/limits";

export interface GrievanceFormSectionProps {
  data: GrievanceFormData;
  className?: string;
}

export default function GrievanceFormSection({
  data,
  className = "",
}: GrievanceFormSectionProps) {
  const {
    cardTitle,
    cardSubtitle,
    contactEmail = "sgc@kmctceet.org",
    steps = [],
    departments = [],
    courses = [],
    cells = [],
    submitButtonText = "Submit grievance",
  } = data;

  const [formData, setFormData] = useState({
    name: "",
    rollOrEmpId: "",
    email: "",
    department: "",
    course: "",
    complaint: "",
    selectedCells: [cells[0]?.id || "student-grievance"] as string[],
    isConfidential: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const handleCellToggle = (cellId: string) => {
    setFormData((prev) => {
      const exists = prev.selectedCells.includes(cellId);
      if (exists) {
        if (prev.selectedCells.length === 1) return prev; // Keep at least one cell checked
        return { ...prev, selectedCells: prev.selectedCells.filter((id) => id !== cellId) };
      } else {
        return { ...prev, selectedCells: [...prev.selectedCells, cellId] };
      }
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Map selected cell IDs to human-readable committee labels
      const cellLabels = formData.selectedCells.map((id) => {
        const matched = cells.find((c) => (c.id || '') === id);
        return matched?.label || id;
      });

      const payload = {
        name: formData.name.trim(),
        rollOrEmpId: formData.rollOrEmpId.trim(),
        email: formData.email.trim(),
        department: formData.department,
        course: formData.course,
        complaint: formData.complaint.trim(),
        selectedCells: formData.selectedCells,
        cellLabels,
        isConfidential: formData.isConfidential,
        hp_website: honeypot,
      };

      const response = await fetch('/api/grievance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const resData = await response.json();

      if (!response.ok) {
        throw new Error(resData?.error || 'Failed to submit grievance. Please try again.');
      }

      setSubmittedRef(resData.referenceNumber);
    } catch (err: any) {
      console.error('Grievance submission error:', err);
      setSubmitError(err?.message || 'Something went wrong while submitting. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setHoneypot("");
    setSubmitError(null);
    setFormData({
      name: "",
      rollOrEmpId: "",
      email: "",
      department: "",
      course: "",
      complaint: "",
      selectedCells: [cells[0]?.id || "student-grievance"],
      isConfidential: true,
    });
  };

  return (
    <section id="grievance-form" className={`w-full bg-white py-14 md:py-18 lg:py-22 ${className}`}>
      <Container className="flex justify-center">
        <div className="w-full max-w-4xl mx-auto flex flex-col justify-center">

          <div className="w-full flex flex-col justify-center">
            <Animate
              as="div"
              variant="fadeUp"
              delay={0.1}
              className="w-full rounded-[24px] sm:rounded-[28px] md:rounded-[32px] border border-gray-200/80 bg-white p-5 sm:p-7 md:p-10 lg:p-11 shadow-sm flex flex-col justify-center h-full"
            >


              {submittedRef ? (
                /* Success State */
                <div className="py-12 text-center flex flex-col items-center justify-center my-auto">
                  <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 shadow-2xs">
                    <FiCheckCircle className="w-7 h-7 stroke-[2.2]" />
                  </div>
                  <h3 className="text-2xl font-bold text-dark tracking-tight mb-2">
                    Grievance Registered Successfully
                  </h3>
                  <p className="text-muted text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
                    Your complaint has been encrypted and routed confidentially to the selected cell.
                    A notification has been recorded for review. For follow-ups or direct queries, write to{' '}
                    <a href={`mailto:${contactEmail}`} className="font-semibold text-primary hover:underline">
                      {contactEmail}
                    </a>.
                  </p>

                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 max-w-sm w-full mb-8">
                    <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider block mb-1">
                      Tracking Reference Number
                    </span>
                    <span className="text-xl sm:text-2xl font-bold font-mono text-primary tracking-wide">
                      {submittedRef}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl bg-primary hover:bg-primary/90 text-white px-6 py-2.5 text-xs sm:text-sm font-semibold transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <FiFileText className="w-4 h-4" />
                    <span>Submit another grievance</span>
                  </button>
                </div>
              ) : (
                /* Submission Form */
                <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
                  {/* Anti-Spam Honeypot Field (Hidden from humans, trapped for bots) */}
                  <div className="hidden" aria-hidden="true" style={{ display: "none" }}>
                    <label htmlFor="grievance-hp-website">Do not fill this field</label>
                    <input
                      id="grievance-hp-website"
                      type="text"
                      name="hp_website"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>
                  {/* Form Header with Direct Email Badge */}
                  <div className="pb-5 sm:pb-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-dark tracking-tight">
                        {cardTitle || "Submit a Grievance"}
                      </h3>
                      <p className="text-muted text-xs sm:text-sm mt-1 font-normal">
                        {cardSubtitle || "Fill in the form below or submit your representation directly via email."}
                      </p>
                    </div>

                    <a
                      href={`mailto:${contactEmail}`}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-primary/5 hover:bg-primary/10 border border-primary/15 text-primary text-xs sm:text-sm font-semibold transition-colors shrink-0 w-fit group"
                      title="Direct email to Student Grievance Cell"
                    >
                      <FiMail className="w-4 h-4 text-primary transition-transform group-hover:scale-110" />
                      <span>{contactEmail}</span>
                    </a>
                  </div>
                  {submitError && (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-medium flex items-center gap-2.5">
                      <svg className="w-5 h-5 shrink-0 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span>{submitError}</span>
                    </div>
                  )}

                  {/* Field 1: Name */}
                  <div>
                    <label
                      htmlFor="grievance-name"
                      className="block text-xs font-semibold text-gray-900 mb-2"
                    >
                      Name of student / faculty / non-teaching staff *
                    </label>
                    <input
                      id="grievance-name"
                      type="text"
                      required
                      maxLength={CHARACTER_LIMITS.TITLE}
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value.slice(0, CHARACTER_LIMITS.TITLE) })}
                      placeholder=""
                      className="w-full h-11 sm:h-12 rounded-xl bg-muted/5 px-4 text-xs sm:text-sm text-gray-800 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                    />
                    <div className="flex justify-end pr-1 pt-1 text-[11px] text-muted">
                      <span className={formData.name.length >= CHARACTER_LIMITS.TITLE ? "text-red-500 font-semibold" : ""}>
                        {formData.name.length} / {CHARACTER_LIMITS.TITLE}
                      </span>
                    </div>
                  </div>

                  {/* Field 2 & 3: ID and Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="grievance-id"
                        className="block text-xs font-semibold text-gray-900 mb-2"
                      >
                        Student roll no. / Employee ID *
                      </label>
                      <input
                        id="grievance-id"
                        type="text"
                        required
                        maxLength={CHARACTER_LIMITS.CARD_TITLE}
                        value={formData.rollOrEmpId}
                        onChange={(e) => setFormData({ ...formData, rollOrEmpId: e.target.value.slice(0, CHARACTER_LIMITS.CARD_TITLE) })}
                        placeholder=""
                        className="w-full h-11 sm:h-12 rounded-xl bg-muted/5 px-4 text-xs sm:text-sm text-gray-800 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                      />
                      <div className="flex justify-end pr-1 pt-1 text-[11px] text-muted">
                        <span className={formData.rollOrEmpId.length >= CHARACTER_LIMITS.CARD_TITLE ? "text-red-500 font-semibold" : ""}>
                          {formData.rollOrEmpId.length} / {CHARACTER_LIMITS.CARD_TITLE}
                        </span>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="grievance-email"
                        className="block text-xs font-semibold text-gray-900 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="grievance-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder=""
                        className="w-full h-11 sm:h-12 rounded-xl bg-muted/5 px-4 text-xs sm:text-sm text-gray-800 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all"
                      />
                    </div>
                  </div>

                  {/* Field 4 & 5: Department and Course */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="grievance-department"
                        className="block text-xs font-semibold text-gray-900 mb-2"
                      >
                        Department *
                      </label>
                      <div className="relative">
                        <select
                          id="grievance-department"
                          required
                          value={formData.department}
                          onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                          className="w-full h-11 sm:h-12 appearance-none rounded-xl bg-muted/5 px-4 pr-10 text-xs sm:text-sm text-gray-700 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="" disabled className="text-gray-400">
                            Select department
                          </option>
                          {departments.map((dept, idx) => (
                            <option key={idx} value={dept} className="text-gray-800">
                              {dept}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="grievance-course"
                        className="block text-xs font-semibold text-gray-900 mb-2"
                      >
                        Course *
                      </label>
                      <div className="relative">
                        <select
                          id="grievance-course"
                          required
                          value={formData.course}
                          onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                          className="w-full h-11 sm:h-12 appearance-none rounded-xl bg-muted/5 px-4 pr-10 text-xs sm:text-sm text-gray-700 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all cursor-pointer"
                        >
                          <option value="" disabled className="text-gray-400">
                            Select course
                          </option>
                          {courses.map((course, idx) => (
                            <option key={idx} value={course} className="text-gray-800">
                              {course}
                            </option>
                          ))}
                        </select>
                        <FiChevronDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {/* Field 6: Your Complaint */}
                  <div>
                    <label
                      htmlFor="grievance-complaint"
                      className="block text-xs font-semibold text-gray-900 mb-2"
                    >
                      Your complaint
                    </label>
                    <textarea
                      id="grievance-complaint"
                      required
                      rows={5}
                      maxLength={CHARACTER_LIMITS.FAQ_ANSWER}
                      value={formData.complaint}
                      onChange={(e) => setFormData({ ...formData, complaint: e.target.value.slice(0, CHARACTER_LIMITS.FAQ_ANSWER) })}
                      placeholder=""
                      className="w-full min-h-[140px] sm:min-h-[160px] rounded-[18px] bg-muted/5 p-4 text-xs sm:text-sm text-gray-800 border-0 outline-none focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all resize-y"
                    />
                    <div className="flex justify-end pr-1 pt-1 text-[11px] text-muted">
                      <span className={formData.complaint.length >= CHARACTER_LIMITS.FAQ_ANSWER ? "text-red-500 font-semibold" : ""}>
                        {formData.complaint.length} / {CHARACTER_LIMITS.FAQ_ANSWER}
                      </span>
                    </div>
                  </div>

                  {/* Field 7: To Whom? Checkboxes */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-900 mb-3">
                      To whom? *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-3 sm:gap-y-3.5 gap-x-4 sm:gap-x-6">
                      {cells.map((cell, idx) => {
                        const cellId = cell.id || `cell-${idx}`;
                        const isChecked = formData.selectedCells.includes(cellId);
                        return (
                          <label
                            key={cellId}
                            className="flex items-start gap-2.5 cursor-pointer select-none group min-w-0"
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => handleCellToggle(cellId)}
                              className="h-4 w-4 rounded-[4px] border-gray-300 text-primary accent-primary cursor-pointer focus:ring-0 mt-0.5 shrink-0"
                            />
                            <span className="text-xs sm:text-[13px] text-gray-700 font-medium group-hover:text-black transition-colors leading-snug break-words">
                              {cell.label}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Bottom Action Bar */}
                  <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-gray-100/80">
                    <label className="flex items-center gap-2.5 cursor-pointer select-none group">
                      <input
                        type="checkbox"
                        checked={formData.isConfidential}
                        onChange={(e) => setFormData({ ...formData, isConfidential: e.target.checked })}
                        className="h-4 w-4 rounded-[4px] border-gray-300 text-primary accent-primary cursor-pointer focus:ring-0"
                      />
                      <span className="text-[12.5px] text-gray-500 font-normal group-hover:text-gray-700 transition-colors">
                        Keep my identity confidential
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto rounded-xl bg-primary hover:bg-primary/90 text-white px-7 py-3 text-xs sm:text-sm font-semibold transition-all hover:shadow-md active:scale-[0.99] cursor-pointer disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        submitButtonText
                      )}
                    </button>
                  </div>

                  {/* Direct Contact Footer Note */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11.5px] sm:text-xs text-muted">
                    <p>
                      Official Grievance Email:{' '}
                      <a
                        href={`mailto:${contactEmail}`}
                        className="font-semibold text-primary hover:underline"
                      >
                        {contactEmail}
                      </a>
                    </p>
                    <span className="text-[11px] text-gray-400">Strictly confidential &amp; time-bound redressal</span>
                  </div>
                </form>
              )}
            </Animate>
          </div>
        </div>
      </Container>
    </section>
  );
}
