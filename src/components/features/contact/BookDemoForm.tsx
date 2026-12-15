import { useState, useEffect } from 'react';
import { createLead } from '@/services/leadService';
import { getCourses, type Course } from '@/services/courseService';

const COURSE_OPTIONS = {
  Corporate: ['HTD Model', 'Corporate Training', 'Leadership Program'],
  Internship: ['MERN Stack', 'Python Full Stack', 'Data Science'],
  'Student Program': ['AI & ML', 'Cyber Security', 'Cloud Computing']
};

interface BookDemoFormProps {
  sourcePage?: string;
  source?: string;
  onSuccess?: () => void;
  resetLabel?: string;
}

/**
 * Reusable "Book a Free Demo" form shared between Contact and BookDemo pages.
 */
export default function BookDemoForm({
  sourcePage = 'Contact Us Page',
  source,
  onSuccess,
  resetLabel = 'Book Another Demo'
}: BookDemoFormProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [courses, setCourses] = useState<Course[]>([]);
  const [customTopic, setCustomTopic] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    courseType: '',
    specificCourse: ''
  });

  useEffect(() => {
    getCourses()
      .then(data => {
        setCourses(data.filter(c => !c.isDeleted));
      })
      .catch(err => console.error('Failed to load courses for demo form:', err));
  }, []);

  const getDynamicCourseOptions = (category: string) => {
    const staticOptions = COURSE_OPTIONS[category as keyof typeof COURSE_OPTIONS] || [];

    const dynamicOptions = courses
      .filter(c => {
        const badgeLower = (c.badge || '').toLowerCase();
        const titleLower = c.title.toLowerCase();
        if (category === 'Corporate') {
          return badgeLower.includes('corporate') || titleLower.includes('corporate');
        }
        if (category === 'Internship') {
          return badgeLower.includes('internship') || titleLower.includes('internship');
        }
        if (category === 'Student Program') {
          return badgeLower.includes('student') || titleLower.includes('student');
        }
        if (category === 'Webinar') {
          return badgeLower.includes('webinar') || badgeLower.includes('workshop') || titleLower.includes('webinar') || titleLower.includes('workshop');
        }
        return false;
      })
      .map(c => c.title);

    const merged = Array.from(new Set([...staticOptions, ...dynamicOptions]));
    merged.push('Custom / Other Topic');
    return merged;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await createLead({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        message: `Course Type: ${formData.courseType}. Requested free demo session.`,
        interestedCourse: formData.specificCourse === 'Custom / Other Topic'
          ? customTopic
          : (formData.specificCourse || `${formData.courseType} Inquiry`),
        sourcePage,
        ...(source ? { source } : {})
      });

      if (response) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          phone: '',
          email: '',
          courseType: '',
          specificCourse: ''
        });
        setCustomTopic('');
        window.scrollTo(0, 0);
        onSuccess?.();
      } else {
        alert('Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred. Please try again later.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className="success-card glass-panel contact-shadow" style={{ margin: '0 auto' }}>
        <span className="material-symbols-outlined success-icon-large">check_circle</span>
        <h2 className="success-title">Thank You!</h2>
        <p className="success-message">
          Your request has been successfully submitted. Our team will get back to you shortly.
        </p>
        <button className="btn-primary" onClick={() => setIsSubmitted(false)}>
          {resetLabel}
        </button>
      </div>
    );
  }

  return (
    <div className="form-card contact-shadow">
      <h2 className="form-title">Book a Free Demo</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input
            type="text"
            required
            placeholder="John Doe"
            value={formData.name}
            onChange={e => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input
            type="tel"
            required
            placeholder="+91 9876543210"
            value={formData.phone}
            onChange={e => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input
            type="email"
            required
            placeholder="john@example.com"
            value={formData.email}
            onChange={e => setFormData({ ...formData, email: e.target.value })}
          />
        </div>

        <div className="form-group">
          <label>Course Type</label>
          <select
            required
            value={formData.courseType}
            onChange={e => setFormData({ ...formData, courseType: e.target.value, specificCourse: '' })}
          >
            <option value="" disabled>Select course type</option>
            <option value="Corporate">Corporate</option>
            <option value="Internship">Internship</option>
            <option value="Student Program">Student Program</option>
            <option value="Webinar">Webinar</option>
          </select>
        </div>

        {formData.courseType && (
          <div className="form-group slide-down">
            <label>Specific Course</label>
            <select
              required
              value={formData.specificCourse}
              onChange={e => setFormData({ ...formData, specificCourse: e.target.value })}
            >
              <option value="" disabled>Select a course</option>
              {getDynamicCourseOptions(formData.courseType).map(course => (
                <option key={course} value={course}>{course}</option>
              ))}
            </select>
          </div>
        )}

        {formData.specificCourse === 'Custom / Other Topic' && (
          <div className="form-group slide-down">
            <label>Specify Custom Topic / Course Name *</label>
            <input
              type="text"
              required
              placeholder="e.g. Webinar on Generative AI"
              value={customTopic}
              onChange={e => setCustomTopic(e.target.value)}
            />
          </div>
        )}

        <button type="submit" disabled={submitting} className="btn-primary form-submit-btn" style={{ opacity: submitting ? 0.7 : 1 }}>
          {submitting ? 'Submitting Inquiry...' : 'Submit'}
        </button>
      </form>
    </div>
  );
}
