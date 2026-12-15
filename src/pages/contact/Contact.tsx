import { useEffect } from 'react';
import './Contact.css';
import { useSettingsStore } from '@/store/useSettingsStore';
import SEO from '@/components/seo/SEO';
import BookDemoForm from '@/components/features/contact/BookDemoForm';

export default function Contact() {
  const settings = useSettingsStore(state => state.settings);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      <SEO 
        title="Contact AgenticX | IT Training & Placement in Kollam"
        description="Get in touch with AgenticX Knowledge Solutions Kollam. Contact us for training inquiries, admissions, placements, or business automation partnerships."
        keywords="Contact AgenticX, IT training Kollam, academic admissions Kerala, business automation Kollam"
      />
      {/* HERO SECTION */}
      <section className="contact-hero">
        <div className="container contact-hero-container">
          <span className="contact-hero-subtitle">Get in Touch</span>
          <h1 className="contact-hero-title">Get in Touch with AgenticX</h1>
          <p className="contact-hero-desc">
            Welcome to AgenticX, your trusted partner in career transformation and industry-ready training. Whether you have questions about our programs, need guidance, or want to explore opportunities, our team is here to support you every step of the way. Reach out to us today and take the first step toward your future.
            <br/><br/>
            Thank you for choosing AgenticX. We look forward to connecting with you.
          </p>
        </div>
      </section>

      {/* CONTACT INFO CARDS */}
      <section className="contact-cards-section">
        <div className="container contact-cards-grid">
          
          <div className="contact-card contact-shadow">
            <div className="card-header-strip"></div>
            <div className="card-body">
              <div className="card-header-row">
                <div className="card-icon-wrapper">
                  <span className="material-symbols-outlined card-icon">location_on</span>
                </div>
                <h3 className="card-title">Our Location</h3>
              </div>
              <p className="card-text">
                {settings?.companyName || "AgenticX Knowledge Solutions"}<br/>
                {settings?.addressLine1 || "3rd Floor, Raj Plaza,"}<br/>
                {[settings?.addressLine2, settings?.city, settings?.state, settings?.postalCode].filter(Boolean).join(", ") || "Town Limit, Kollam"}
              </p>
            </div>
          </div>

          <div className="contact-card contact-shadow">
            <div className="card-header-strip"></div>
            <div className="card-body">
              <div className="card-header-row">
                <div className="card-icon-wrapper">
                  <span className="material-symbols-outlined card-icon">call</span>
                </div>
                <h3 className="card-title">Call Us</h3>
              </div>
              <p className="card-text">
                {settings?.primaryPhone && <>{settings.primaryPhone}<br/></>}
                {settings?.secondaryPhone && <>{settings.secondaryPhone}</>}
                {!settings && (
                  <>
                    +91 9496552094<br/>
                    +91 9496852094
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="contact-card contact-shadow">
            <div className="card-header-strip"></div>
            <div className="card-body">
              <div className="card-header-row">
                <div className="card-icon-wrapper">
                  <span className="material-symbols-outlined card-icon">mail</span>
                </div>
                <h3 className="card-title">Send Email</h3>
              </div>
              <p className="card-text">
                {settings?.primaryEmail && <>{settings.primaryEmail}<br/></>}
                {settings?.secondaryEmail && <>{settings.secondaryEmail}</>}
                {!settings && (
                  <>
                    anju.muraleedharan@agenticx.co.in<br/>
                    agenticxknowledgesolutions@gmail.com
                  </>
                )}
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* BOOK FREE DEMO FORM */}
      <section className="contact-form-section">
        <div className="container form-container">
          <BookDemoForm
            sourcePage="Contact Us Page"
            resetLabel="Back to Contact"
          />
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="contact-map-section">
        <div className="container map-container">
          <div className="map-wrapper contact-shadow">
            <iframe 
              src={settings?.googleMapsUrl || "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d246.36208069536437!2d76.61254242851638!3d8.898800762722871!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05fd109874a36b%3A0x26d35fe01fea3245!2sAgenticX%20Knowledge%20Solutions%20LLP!5e0!3m2!1sen!2sin!4v1779083931591!5m2!1sen!2sin"} 
              width="100%" 
              height="450" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy"
              title="AgenticX Location Map"
            ></iframe>
          </div>
        </div>
      </section>

    </div>
  );
}
