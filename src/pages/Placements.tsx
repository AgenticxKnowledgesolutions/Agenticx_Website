import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SEO from '@/components/seo/SEO';
import PlacedStudentsSection from '@/components/features/home/PlacedStudentsSection';
import CtaSection from '@/components/features/home/CtaSection';

/**
 * Dedicated Placements page reusing PlacedStudentsSection and CtaSection.
 */
export default function Placements() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="placements-page" style={{ paddingTop: '80px', background: '#f8fafc' }}>
      <SEO
        title="Placements & Placed Students | AgenticX Knowledge Solutions"
        description="Explore our placed students and career outcomes at AgenticX Knowledge Solutions. See where our learners are building successful tech careers."
        keywords="AgenticX placements, placed students, IT training placement Kollam, career outcomes Kerala"
      />
      <PlacedStudentsSection showEmptyState />
      <CtaSection onOpenDemo={() => navigate('/book-demo')} />
    </div>
  );
}
