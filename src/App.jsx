import React from 'react';
import { ShieldCheck, BookOpen, Target, CheckCircle2, ChevronRight, MessageCircle, Quote, Star, Award, Zap, Trophy, GraduationCap, Map, Lightbulb, Compass, Heart } from 'lucide-react';
import './index.css';

function App() {
  return (
    <div>
      {/* Decorative Backgrounds */}
      <div className="bg-pattern pattern-1"></div>
      <div className="bg-pattern pattern-2"></div>

      {/* Navbar */}
      <nav style={{ padding: '20px 0', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 100, borderBottom: '1px solid #EFF6FF' }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--primary-color)' }}>
            Swayam<span style={{ color: 'var(--text-dark)' }}>Academy</span>
          </div>
          <a href="#join" className="btn-primary" style={{ padding: '10px 24px' }}>
            Join Free
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-wrapper">
        {/* Floating Icons Background */}
        <Target className="float-icon icon-1" size={80} />
        <BookOpen className="float-icon icon-2" size={60} />
        <Award className="float-icon icon-3" size={100} />
        <Zap className="float-icon icon-4" size={50} />

        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge-creative">
              <span className="badge-icon">🎯</span> 
              <span className="badge-text">Satna's 100% Free Mentorship</span>
              <div className="badge-glow"></div>
            </div>
            <h1>
              Crack SSC Exams with <br/><span className="animated-gradient-text">Free Expert Guidance</span>
            </h1>
            <p>
              Quality education shouldn't cost a fortune. Swayam Academy brings you 100% Free Online Mentorship for SSC exams right from Satna.
            </p>
            <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              <a href="#join" className="btn-primary">
                Start Free Mentorship <ChevronRight size={20} />
              </a>
              <a href="#why-free" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--text-dark)', fontWeight: 600, padding: '16px 20px' }}>
                <ShieldCheck size={20} color="var(--primary-color)" /> Why is it Free?
              </a>
            </div>
          </div>
          <div className="hero-image-container">
            <img src="/hero.png" alt="Student studying for SSC in Satna" className="hero-image" />
            <div className="trust-badge">
              <div className="trust-badge-icon">
                <ShieldCheck size={32} />
              </div>
              <div className="trust-badge-text">
                <p>100% Free</p>
                <span>No Hidden Charges</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Stats Banner */}
      <div className="stats-banner-container">
        <div className="stats-banner">
          <div className="stat-item">
            <h3>500+</h3>
            <p>Students Mentored</p>
          </div>
          <div className="stat-item">
            <h3>50+</h3>
            <p>Final Selections</p>
          </div>
          <div className="stat-item">
            <h3>₹0</h3>
            <p>Total Fees</p>
          </div>
          <div className="stat-item">
            <h3>24/7</h3>
            <p>Doubt Support</p>
          </div>
        </div>
      </div>

      {/* Exams We Cover Section */}
      <section className="section exams-section">
        {/* Floating Icons Background */}
        <Trophy className="float-icon icon-1" size={80} />
        <Star className="float-icon icon-2" size={60} />
        <GraduationCap className="float-icon icon-3" size={100} />
        <Map className="float-icon icon-4" size={50} />

        <div className="container">
          <div className="section-header">
            <h2>Exams We <span style={{color: 'var(--primary-color)'}}>Mentor For</span></h2>
            <p>Our mentors have cleared multiple SSC exams and will guide you perfectly for these target exams.</p>
          </div>

          <div className="exams-grid">
            <div className="exam-card cgl">
              <div className="exam-icon-box">CGL</div>
              <h3>SSC CGL</h3>
              <p>Combined Graduate Level. For top inspector & officer posts in Central Govt.</p>
              <div className="exam-tags">
                <span>Income Tax</span><span>Excise</span><span>MEA</span><span>CBI</span>
              </div>
            </div>
            
            <div className="exam-card chsl">
              <div className="exam-icon-box">CHSL</div>
              <h3>SSC CHSL</h3>
              <p>Combined Higher Secondary Level. Best for 12th pass students aiming for desk jobs.</p>
              <div className="exam-tags">
                <span>LDC</span><span>DEO</span><span>Postal Assistant</span>
              </div>
            </div>

            <div className="exam-card cpo">
              <div className="exam-icon-box">CPO</div>
              <h3>SSC CPO</h3>
              <p>Central Police Organization. For those who want to serve in uniform.</p>
              <div className="exam-tags">
                <span>Delhi Police SI</span><span>CRPF</span><span>CISF</span>
              </div>
            </div>

            <div className="exam-card mts">
              <div className="exam-icon-box">MTS</div>
              <h3>SSC MTS & GD</h3>
              <p>Multi-Tasking Staff & General Duty. The best entry-level central government jobs.</p>
              <div className="exam-tags">
                <span>Constable</span><span>BSF</span><span>Central Offices</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section trust-section">
        {/* Floating Icons Background */}
        <ShieldCheck className="float-icon icon-1" size={80} />
        <Lightbulb className="float-icon icon-2" size={60} />
        <Compass className="float-icon icon-3" size={100} />
        <Heart className="float-icon icon-4" size={50} />

        <div className="container">
          <div className="section-header">
            <h2>Everything You Need, <span style={{color: 'var(--primary-color)'}}>Zero Cost</span></h2>
            <p>We provide the exact same quality of mentorship that others charge thousands for, completely free.</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Target size={36} /></div>
              <h3>Personal Study Plan</h3>
              <p>Customized daily and weekly targets based on your weak areas and exam dates.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><BookOpen size={36} /></div>
              <h3>Best Resources</h3>
              <p>We tell you exactly which free YouTube playlists and books to follow. No time waste.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon"><MessageCircle size={36} /></div>
              <h3>Doubt Solving</h3>
              <p>Direct contact with mentors via WhatsApp/Telegram to solve your strategy doubts.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Free Section (Building Trust) */}
      <section className="section" id="why-free">
        {/* Floating Icons Background */}
        <CheckCircle2 className="float-icon icon-1" size={80} />
        <Target className="float-icon icon-2" size={60} />
        <BookOpen className="float-icon icon-3" size={100} />
        <Zap className="float-icon icon-4" size={50} />

        <div className="container">
          <div className="why-free-grid">
            <img src="/trust.png" alt="Mentor guiding a student online" className="why-free-image" />
            <div className="why-free-content">
              <h2>Why is it 100% Free? What's the Catch?</h2>
              <p>
                In Satna and smaller cities, many bright students give up on SSC preparation because they cannot afford expensive coaching or lack proper guidance. 
              </p>
              <p style={{marginBottom: '30px'}}>
                <strong>There is no catch.</strong> Swayam Academy is an initiative started by selected candidates to give back to the society. Our only fee is your dedication and selection.
              </p>
              
              <div className="check-list">
                <div className="check-item">
                  <CheckCircle2 className="check-icon" size={24} /> <span>No Registration Fees</span>
                </div>
                <div className="check-item">
                  <CheckCircle2 className="check-icon" size={24} /> <span>No Hidden Course Selling</span>
                </div>
                <div className="check-item">
                  <CheckCircle2 className="check-icon" size={24} /> <span>Honest & Genuine Guidance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials-section">
        {/* Floating Icons Background */}
        <Quote className="float-icon icon-1" size={80} />
        <Star className="float-icon icon-2" size={60} />
        <Award className="float-icon icon-3" size={100} />
        <MessageCircle className="float-icon icon-4" size={50} />

        <div className="container">
          <div className="section-header">
            <h2>Success <span style={{color: 'var(--primary-color)'}}>Stories</span></h2>
            <p>Hear from students who achieved their dreams with our free mentorship.</p>
          </div>

          <div className="testimonials-grid">
            <div className="testimonial-card">
              <Quote className="quote-icon" size={40} />
              <p className="testimonial-text">
                "I couldn't afford expensive coaching in Delhi. Swayam Academy's free mentorship gave me the exact roadmap I needed to clear CGL in my first attempt."
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150&h=150" alt="Aman Singh" className="author-img" />
                <div className="author-info">
                  <h4>Aman Singh</h4>
                  <span>SSC CGL Selected</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <Quote className="quote-icon" size={40} />
              <p className="testimonial-text">
                "The daily targets kept me consistent. Whenever I had a doubt, my mentor was just a WhatsApp message away. Highly recommended for Satna students!"
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" alt="Priya Patel" className="author-img" />
                <div className="author-info">
                  <h4>Priya Patel</h4>
                  <span>SSC CHSL Ranker</span>
                </div>
              </div>
            </div>

            <div className="testimonial-card">
              <Quote className="quote-icon" size={40} />
              <p className="testimonial-text">
                "Not just studies, they guided me for the physical test too. The mentors are like elder brothers who genuinely want you to succeed. Thank you Swayam!"
              </p>
              <div className="testimonial-author">
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150" alt="Vikas Tiwari" className="author-img" />
                <div className="author-info">
                  <h4>Vikas Tiwari</h4>
                  <span>SSC GD Selected</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta-section" id="join">
        {/* Floating Icons Background */}
        <Zap className="float-icon icon-1" size={80} />
        <Trophy className="float-icon icon-2" size={60} />
        <Target className="float-icon icon-3" size={100} />
        <Star className="float-icon icon-4" size={50} />

        <div className="container">
          <div className="cta-box">
            <h2>Your Selection is Our Motivation</h2>
            <p>Join Satna's most trusted and completely free SSC Mentorship program today.</p>
            <a href="https://wa.me/918602445130?text=Hello%20Swayam%20Academy!%20I%20want%20to%20join%20the%20100%25%20Free%20SSC%20Mentorship." target="_blank" rel="noopener noreferrer" className="btn-primary" style={{backgroundColor: 'white', color: 'var(--secondary-dark)'}}>
              <MessageCircle size={24} /> Message on WhatsApp to Join Free
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: 'center', padding: '40px 0', backgroundColor: 'var(--text-dark)', color: 'white' }}>
        <div className="container">
          <h3 style={{ marginBottom: '10px' }}>Swayam Academy, Satna</h3>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Empowering SSC Aspirants with Free Online Mentorship.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
