import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '@/components/seo/SEO';
import { DemoBookingCard } from '@/components/features/home/DemoModal';

/**
 * Dedicated Book Free Demo page matching the DemoModal card design.
 */
export default function BookDemo() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="demo-page-wrapper">
      <SEO
        title="Book a Free Demo | AgenticX Knowledge Solutions"
        description="Book a free demo session with AgenticX Knowledge Solutions. Experience industry-ready IT training, internships, corporate programs, and AI solutions."
        keywords="Book Free Demo AgenticX, IT training demo Kollam, free demo class Kerala, AgenticX demo"
      />
      <DemoBookingCard
        onClose={() => navigate('/')}
        sourcePage="Book Free Demo Page"
        source="Free Demo"
        message="Requested a free demo session via the Book Free Demo page."
      />
    </div>
  );
}
