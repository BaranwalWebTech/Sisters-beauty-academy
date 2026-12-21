
import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Heart,
  Sparkles,
  GraduationCap,
  Award,
  Users,
  CalendarDays,
  MapPin,
  Phone,
  Mail,
  Camera,
  Users as SocialUsers,
  Play,
  CheckCircle2,
  Clock,
  Scissors,
} from "lucide-react";
import "./App.css";

const images = {
  hero: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1100&q=85",
  salon: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1000&q=85",
  makeup: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=800&q=85",
  hair: "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=800&q=85",
  bridal: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&q=85",
  skincare: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=85",
  beauty: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=800&q=85",
  academy: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1000&q=85",
};

const services = [
  { name: "Makeup", subtitle: "Bridal & Party", image: images.makeup },
  { name: "Hairstyling", subtitle: "Style your way", image: images.hair },
  { name: "Bridal Beauty", subtitle: "Your special day", image: images.bridal },
  { name: "Hair Treatments", subtitle: "Care & nourishment", image: images.salon },
  { name: "Skin Care", subtitle: "Healthy, glowing skin", image: images.skincare },
  { name: "Facials", subtitle: "A refreshing experience", image: images.beauty },
  { name: "Hair Spa", subtitle: "Relax & rejuvenate", image: images.hair },
  { name: "Nail Art", subtitle: "Beautiful details", image: images.makeup },
];

const courses = [
  { name: "Makeup Courses", image: images.makeup, description: "Explore professional makeup techniques." },
  { name: "Hair Courses", image: images.hair, description: "Learn styling and hair care techniques." },
  { name: "Beauty Courses", image: images.beauty, description: "Build your foundation in beauty." },
  { name: "Skin Care Courses", image: images.skincare, description: "Understand skincare and facial techniques." },
  { name: "Professional Makeup", image: images.bridal, description: "Develop your professional makeup skills." },
  { name: "Hairstyling Courses", image: images.salon, description: "Learn modern hairstyling techniques." },
];

const galleryImages = [
  { image: images.bridal, category: "Bridal" },
  { image: images.makeup, category: "Makeup" },
  { image: images.hair, category: "Hairstyle" },
  { image: images.skincare, category: "Beauty" },
  { image: images.beauty, category: "Makeup" },
  { image: images.salon, category: "Hairstyle" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    ["Home", "/"],
    ["Salon", "/salon"],
    ["Academy", "/academy"],
    ["Gallery", "/gallery"],
    ["About", "/about"],
    ["Contact", "/contact"],
  ];

  return (
    <header className="site-header">
      <Link to="/" className="brand" onClick={() => setOpen(false)}>
        <span className="brand-copy">
          <strong>sister’s</strong>
          <small>BEAUTY ACADEMY & SALON</small>
        </span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
      >
        {open ? <X /> : <Menu />}
      </button>

      <nav className={open ? "main-nav nav-open" : "main-nav"}>
        {links.map(([label, path]) => (
          <Link
            key={path}
            to={path}
            className={location.pathname === path ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
        <Link
          to="/appointment"
          className="nav-book"
          onClick={() => setOpen(false)}
        >
          Book Now
        </Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Link to="/" className="brand footer-brand">
            <span className="brand-copy">
              <strong>sister’s</strong>
              <small>BEAUTY ACADEMY & SALON</small>
            </span>
          </Link>
          <p>Look Beautiful. Learn Beautifully. Grow Beautifully.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link to="/salon">Salon Services</Link>
          <Link to="/academy">Beauty Academy</Link>
          <Link to="/gallery">Our Gallery</Link>
          <Link to="/about">About Us</Link>
        </div>
        <div>
          <h4>Get in touch</h4>
          <p><MapPin size={15} /> Mumbai, Maharashtra</p>
          <p><Clock size={15} /> Appointment by enquiry</p>
          <Link to="/contact">Contact us <ArrowUpRight size={14} /></Link>
        </div>
        <div>
          <h4>Follow our journey</h4>
          <div className="social-links">
            <a href="#instagram" aria-label="Instagram"><Camera /></a>
            <a href="#facebook" aria-label="Facebook"><SocialUsers /></a>
            <a href="#youtube" aria-label="YouTube"><Play /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} sister’s Beauty Academy & Salon</span>
        <span>Website concept by Baranwal Web & Tech</span>
      </div>
    </footer>
  );
}

function PageBanner({ title, subtitle, image }) {
  return (
    <section className="page-banner" style={{ backgroundImage: `linear-gradient(90deg,rgba(63,25,27,.73),rgba(63,25,27,.12)),url(${image})` }}>
      <div className="page-banner-content">
        <span className="eyebrow light">SISTER’S BEAUTY ACADEMY & SALON</span>
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <div className="breadcrumbs"><Link to="/">Home</Link><span>/</span>{title}</div>
      </div>
    </section>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {subtitle && <p>{subtitle}</p>}
      <span className="heading-ornament">✦</span>
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow light">A LITTLE MORE BEAUTY, A LOT MORE CONFIDENCE</span>
          <h1>Enhance Your<br />Beauty, Unleash<br /><em>Your Confidence.</em></h1>
          <p>Discover beauty services and learning experiences designed to help you look and feel your best.</p>
          <div className="hero-actions">
            <Link to="/salon" className="btn btn-primary">Explore Services <ArrowRight size={16} /></Link>
            <Link to="/academy" className="btn btn-outline-light">Explore Courses</Link>
          </div>
        </div>
        <div className="hero-image">
          <img src={images.hero} alt="Beauty portrait" />
          <div className="hero-image-note"><Sparkles size={17} /> Beauty begins with confidence</div>
        </div>
      </section>

      <section className="trust-strip">
        <div><Users /><strong>Personalised</strong><span>Beauty experiences</span></div>
        <div><Heart /><strong>Thoughtful Care</strong><span>For every client</span></div>
        <div><GraduationCap /><strong>Learning</strong><span>Beauty education</span></div>
        <div><Award /><strong>Growth</strong><span>Skills & confidence</span></div>
      </section>

      <section className="section offerings">
        <SectionHeading eyebrow="WELCOME TO SISTER’S" title="A World of Beauty & Learning" subtitle="Discover the experience that feels right for you." />
        <div className="offering-grid">
          <Link to="/salon" className="offering-card">
            <img src={images.salon} alt="Salon interior" />
            <div><span className="eyebrow">FEEL BEAUTIFUL</span><h3>Salon Services</h3><p>Explore beauty and self-care experiences.</p><span className="text-link">Explore salon <ArrowRight size={15} /></span></div>
          </Link>
          <Link to="/academy" className="offering-card">
            <img src={images.academy} alt="Beauty learning" />
            <div><span className="eyebrow">LEARN & GROW</span><h3>Beauty Academy</h3><p>Take your interest in beauty further.</p><span className="text-link">Explore courses <ArrowRight size={15} /></span></div>
          </Link>
        </div>
      </section>

      <section className="section soft-section">
        <SectionHeading eyebrow="OUR SPECIALITIES" title="Beauty, Your Way" subtitle="A glimpse of the services and experiences you can enquire about." />
        <ServiceGrid limit={4} />
        <div className="center-action"><Link to="/salon" className="btn btn-dark">Discover All Services <ArrowRight size={16} /></Link></div>
      </section>

      <section className="home-about section">
        <div className="home-about-image"><img src={images.bridal} alt="Beauty portrait" /></div>
        <div className="home-about-copy">
          <span className="eyebrow">THE SISTER’S EXPERIENCE</span>
          <h2>Beauty is more than a look. It’s how you feel.</h2>
          <p>We bring salon experiences and beauty learning together in one welcoming space. Whether you are here for a little self-care or to explore a new skill, your journey starts here.</p>
          <Link to="/about" className="text-link">Discover our story <ArrowRight size={16} /></Link>
        </div>
      </section>

      <Callout />
    </>
  );
}

function ServiceGrid({ limit }) {
  const items = limit ? services.slice(0, limit) : services;
  return (
    <div className="service-grid">
      {items.map((item) => (
        <article className="service-card" key={item.name}>
          <img src={item.image} alt={item.name} />
          <div><h3>{item.name}</h3><p>{item.subtitle}</p></div>
        </article>
      ))}
    </div>
  );
}

function Salon() {
  return (
    <>
      <PageBanner title="Our Salon Services" subtitle="Look beautiful. Feel amazing." image={images.salon} />
      <section className="section">
        <SectionHeading eyebrow="THE SALON EXPERIENCE" title="Our Services" subtitle="Explore our range of beauty and self-care services." />
        <ServiceGrid />
      </section>
      <Callout />
    </>
  );
}

function Academy() {
  return (
    <>
      <PageBanner title="Beauty Academy" subtitle="Learn. Practise. Excel." image={images.academy} />
      <section className="section">
        <SectionHeading eyebrow="LEARN & GROW" title="Explore Our Courses" subtitle="Take the next step in your beauty learning journey." />
        <div className="course-grid">
          {courses.map((course) => (
            <article className="course-card" key={course.name}>
              <img src={course.image} alt={course.name} />
              <div><span className="course-icon"><GraduationCap size={18} /></span><h3>{course.name}</h3><p>{course.description}</p><Link to="/appointment?type=course" className="text-link">Enquire now <ArrowRight size={15} /></Link></div>
            </article>
          ))}
        </div>
      </section>
      <section className="academy-benefits">
        <div><Users /><strong>Guided Learning</strong><span>Learn with support</span></div>
        <div><Scissors /><strong>Practical Skills</strong><span>Explore techniques</span></div>
        <div><Award /><strong>Course Details</strong><span>Enquire with us</span></div>
        <div><Heart /><strong>Career Journey</strong><span>Take your next step</span></div>
      </section>
      <Callout academy />
    </>
  );
}

function Gallery() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Makeup", "Hairstyle", "Bridal", "Beauty"];
  const filtered = filter === "All" ? galleryImages : galleryImages.filter((item) => item.category === filter);
  return (
    <>
      <PageBanner title="Our Gallery" subtitle="A glimpse of beauty and creativity." image={images.makeup} />
      <section className="section">
        <SectionHeading eyebrow="OUR WORK, OUR INSPIRATION" title="A Gallery of Beauty" subtitle="Explore the styles and experiences that inspire us." />
        <div className="gallery-filters">
          {categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={filter === category ? "filter-active" : ""}>{category}</button>)}
        </div>
        <div className="gallery-grid">
          {filtered.map((item, index) => <div className="gallery-item" key={`${item.category}-${index}`}><img src={item.image} alt={`${item.category} portfolio`} /><span>{item.category}</span></div>)}
        </div>
      </section>
      <Callout />
    </>
  );
}

function About() {
  return (
    <>
      <PageBanner title="About sister’s" subtitle="Beauty, beyond just beauty." image={images.salon} />
      <section className="section about-layout">
        <div className="about-image"><img src={images.bridal} alt="Beauty portrait" /></div>
        <div className="about-copy">
          <span className="eyebrow">OUR STORY</span>
          <h2>A space for beauty, care and learning.</h2>
          <p>At sister’s Beauty Academy & Salon, the idea is simple: bring beauty experiences and learning opportunities together.</p>
          <p>From salon services to exploring beauty skills, we want every visitor to feel welcomed, supported and confident in their journey.</p>
          <div className="about-values"><div><Heart /><strong>Personal Care</strong></div><div><GraduationCap /><strong>Beauty Learning</strong></div><div><Sparkles /><strong>Confidence</strong></div></div>
          <Link to="/contact" className="btn btn-dark">Get in Touch <ArrowRight size={16} /></Link>
        </div>
      </section>
      <Callout />
    </>
  );
}

function Appointment() {
  const [type, setType] = useState(new URLSearchParams(window.location.search).get("type") || "salon");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", service: "", date: "", message: "" });

  function update(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function submit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      <PageBanner title="Let’s Get You Started" subtitle="Tell us what you are looking for." image={images.bridal} />
      <section className="section booking-section">
        <SectionHeading eyebrow="WE WOULD LOVE TO HEAR FROM YOU" title="Make an Enquiry" subtitle="Choose the enquiry that best matches your interest." />
        <div className="booking-tabs">
          <button className={type === "salon" ? "tab-active" : ""} onClick={() => { setType("salon"); setSubmitted(false); }}> <Sparkles size={17} /> Salon Appointment</button>
          <button className={type === "course" ? "tab-active" : ""} onClick={() => { setType("course"); setSubmitted(false); }}> <GraduationCap size={17} /> Course Enquiry</button>
        </div>
        <div className="booking-card">
          <div className="booking-photo"><img src={type === "salon" ? images.makeup : images.academy} alt="Beauty enquiry" /></div>
          <form onSubmit={submit} className="enquiry-form">
            <span className="eyebrow">{type === "salon" ? "YOUR BEAUTY EXPERIENCE" : "YOUR LEARNING JOURNEY"}</span>
            <h2>{type === "salon" ? "Salon Appointment" : "Course Enquiry"}</h2>
            <p>{type === "salon" ? "Tell us about the service you are interested in." : "Tell us which beauty skill you would like to explore."}</p>
            {submitted ? (
              <div className="success-message"><CheckCircle2 size={34} /><h3>Thank you for your enquiry!</h3><p>This is a website demo. Your details have not been sent. We can connect this form to the business after approval.</p><button type="button" className="btn btn-dark" onClick={() => setSubmitted(false)}>Send another enquiry</button></div>
            ) : (
              <>
                <label>Your Name<input required name="name" value={form.name} onChange={update} placeholder="Enter your name" /></label>
                <label>Phone Number<input required name="phone" type="tel" value={form.phone} onChange={update} placeholder="Enter your phone number" /></label>
                <label>{type === "salon" ? "Select Service" : "Select Course"}
                  <select required name="service" value={form.service} onChange={update}>
                    <option value="">Choose an option</option>
                    {(type === "salon" ? services.map(s => s.name) : courses.map(c => c.name)).map(s => <option key={s}>{s}</option>)}
                  </select>
                </label>
                {type === "salon" && <label>Preferred Date<input type="date" name="date" value={form.date} onChange={update} /></label>}
                <label>Your Message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us more (optional)" /></label>
                <button className="btn btn-primary form-submit" type="submit">{type === "salon" ? "Request Appointment" : "Submit Enquiry"} <ArrowRight size={16} /></button>
                <small className="form-note">Demo form only — submission does not send or store personal information.</small>
              </>
            )}
          </form>
        </div>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageBanner title="Contact Us" subtitle="We would love to hear from you." image={images.salon} />
      <section className="section">
        <SectionHeading eyebrow="GET IN TOUCH" title="Let’s Start a Conversation" subtitle="Have a question about salon services or academy courses? Send us an enquiry." />
        <div className="contact-grid">
          <div className="contact-card"><span><Phone /></span><h3>Call Us</h3><p>Contact number to be confirmed</p></div>
          <div className="contact-card"><span><Mail /></span><h3>Email Us</h3><p>Email address to be confirmed</p></div>
          <div className="contact-card"><span><MapPin /></span><h3>Visit Us</h3><p>Business location to be confirmed</p></div>
        </div>
        <div className="contact-bottom">
          <div><span className="eyebrow">WE’RE HERE TO HELP</span><h2>How can we help you today?</h2><p>Choose the right enquiry and our team can get back to you once the contact details and form connection are configured.</p><Link to="/appointment" className="btn btn-dark">Make an Enquiry <ArrowRight size={16} /></Link></div>
          <div className="map-placeholder"><MapPin size={38} /><strong>Location map</strong><span>Exact business address will be added after confirmation.</span></div>
        </div>
      </section>
    </>
  );
}

function Callout({ academy = false }) {
  return (
    <section className="callout">
      <div><span className="eyebrow light">{academy ? "YOUR NEXT CHAPTER STARTS HERE" : "YOUR BEAUTY JOURNEY STARTS HERE"}</span><h2>{academy ? "Ready to explore your passion for beauty?" : "A little time for yourself can make all the difference."}</h2><p>{academy ? "Enquire about courses and learning opportunities." : "Tell us what experience you are looking for."}</p></div>
      <Link to="/appointment" className="btn btn-light">{academy ? "Enquire Now" : "Book an Appointment"} <ArrowRight size={16} /></Link>
    </section>
  );
}

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <Header />
      <main key={location.pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/salon" element={<Salon />} />
          <Route path="/academy" element={<Academy />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/about" element={<About />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<div className="not-found"><h1>Page not found</h1><button className="btn btn-dark" onClick={() => navigate("/")}>Back to Home</button></div>} />
        </Routes>
      </main>
      <Footer />
      <a className="floating-enquiry" href="/appointment" onClick={(e) => { e.preventDefault(); navigate("/appointment"); }}>Enquire <ArrowUpRight size={16} /></a>
    </>
  );
}

export default function App() {
  return <BrowserRouter><AppContent /></BrowserRouter>;
}
