import { useEffect, useState, useRef } from 'react';
import { getPlacedStudents } from '@/services/placedStudentService';
import type { PlacedStudent } from '@/types/placedStudent';
import { PlacedStudentCardSkeleton } from '@/components/ui/Skeletons';
import './PlacedStudentsSection.css';

function PlacedStudentCard({ student, index }: { student: PlacedStudent; index: number }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="placed-student-card"
      style={{ '--card-index': index } as React.CSSProperties}
    >
      <div className="placed-card-banner">
        <span className="placed-status-pill">
          <span className="placed-status-dot" />
          Placed
        </span>
      </div>

      <div className="placed-student-avatar-container">
        <div className="placed-student-photo-wrapper">
          {imgError || !student.photo ? (
            <div className="placed-student-photo-fallback">
              <span className="material-symbols-outlined fallback-person-icon">person</span>
            </div>
          ) : (
            <img
              src={student.photo}
              alt={student.name}
              className="placed-student-photo"
              loading="lazy"
              onError={() => setImgError(true)}
            />
          )}
        </div>
        <span className="placed-verified-badge" title="Verified Placement" aria-hidden="true">
          <span className="material-symbols-outlined">verified</span>
        </span>
      </div>

      <div className="placed-student-body">
        <div className="placed-student-name">{student.name}</div>
        <div className="placed-student-role">{student.role}</div>
        <div className="placed-card-divider" />
        <div className="placed-student-company">
          <span className="material-symbols-outlined placed-company-icon">apartment</span>
          <span>{student.companyName}</span>
        </div>
      </div>
    </div>
  );
}

export default function PlacedStudentsSection({ showEmptyState = false }: { showEmptyState?: boolean } = {}) {
  const [students, setStudents] = useState<PlacedStudent[]>([]);
  const [loading, setLoading] = useState(true);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await getPlacedStudents();
        setStudents(data);
      } catch (err) {
        console.error('Error fetching placed students:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  useEffect(() => {
    if (loading || students.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-visible');
            entry.target.classList.remove('fade-in-hidden');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    const cards = gridRef.current?.querySelectorAll('.placed-student-card, .placed-student-card-skeleton');
    cards?.forEach((card) => {
      card.classList.add('fade-in-hidden');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [loading, students]);

  // Hide the section completely on Home if not loading and no active placement records exist
  if (!loading && students.length === 0 && !showEmptyState) {
    return null;
  }

  return (
    <section className="placed-students-section">
      <div className="container">
        <div className="placed-students-header">
          <h2 className="placed-students-title">Our Placed Students</h2>
          <p className="placed-students-subtitle">
            Our learners are building successful careers across leading companies in various industries.
          </p>
        </div>

        {!loading && students.length === 0 ? (
          <p style={{ textAlign: 'center', color: '#64748b', padding: '40px 0' }}>
            Placement records will be updated soon.
          </p>
        ) : (
          <div className="placed-students-grid" ref={gridRef}>
            {loading
              ? Array.from({ length: 4 }).map((_, i) => (
                  <PlacedStudentCardSkeleton key={i} />
                ))
              : students.map((student, index) => (
                  <PlacedStudentCard
                    key={student.id}
                    student={student}
                    index={index}
                  />
                ))}
          </div>
        )}
      </div>
    </section>
  );
}
