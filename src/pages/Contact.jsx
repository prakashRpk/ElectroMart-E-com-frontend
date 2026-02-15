import './contact.css';
import { FaUser, FaEnvelope, FaPhone, FaComment, FaMapMarkerAlt } from 'react-icons/fa';
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { apiFetch, MAIL_URL } from '../api';
import Spinner from '../components/Spinner';

const ContactForm = () => {
    const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
    const [errors, setErrors] = useState({});
    const [isLoading, setIsLoading] = useState(false);
    const [mapLoading, setMapLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setMapLoading(false);
        }, 2000);
        return () => clearTimeout(timer);
    }, []);

    const getAuth = () => {
        const user = JSON.parse(localStorage.getItem('user') || 'null');
        const token = localStorage.getItem('token');
        const userId = user ? (user.id || user._id) : null;
        return { userId, token };
    };

    const validate = () => {
        const newErrors = {};
        if (!form.name) newErrors.name = "Please fill the Name";
        else if (!/^[a-zA-Z\s]+$/.test(form.name)) newErrors.name = "Name only contains letters";
        if (!form.email) newErrors.email = "Please fill the Email";
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Please enter a valid email address";
        if (!form.phone) newErrors.phone = "Please fill the Phone";
        if (!form.message) newErrors.message = "Please fill the Message";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        const { userId } = getAuth();
        if (!userId) {
            toast.error("Please log in to submit a contact form.");
            return;
        }

        setIsLoading(true);
        try {
            const payload = {
                user: userId, name: form.name, email: form.email,
                phone: form.phone, message: form.message,
            };

            const data = await apiFetch('/api/reports/create', {
                method: 'POST',
                body: payload,
                baseUrl: MAIL_URL,
            });

            toast.success(data.message || "Message sent successfully!", { position: "top-center" });
            setForm({ name: '', email: '', phone: '', message: '' });
        } catch (err) {
            console.error("Submission Error:", err);
            toast.error(`Error: ${err.message || 'Server error'}.`, { position: "top-center" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="container-fluid py-5 contact-container">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-12 col-lg-10">
                        <div className="contact-card-wrapper shadow-2xl rounded-5 overflow-hidden">
                            <div className="row g-0">
                                {/* Left: Contact Info & Map */}
                                <div className="col-md-5 contact-sidebar p-5 text-white">
                                    <h2 className="fw-bold mb-4">Contact Info</h2>
                                    <p className="mb-5 opacity-75">Have questions about our latest tech? Our team is here to help you find the perfect gadget.</p>

                                    <div className="contact-info-list">
                                        <div className="info-item mb-4">
                                            <FaMapMarkerAlt className="info-icon" />
                                            <div>
                                                <h5>Our Location</h5>
                                                <p>Tech Park, Silicon Valley, CA 94025</p>
                                            </div>
                                        </div>
                                        <div className="info-item mb-4">
                                            <FaEnvelope className="info-icon" />
                                            <div>
                                                <h5>Email Us</h5>
                                                <p>support@electromart.com</p>
                                            </div>
                                        </div>
                                        <div className="info-item">
                                            <FaPhone className="info-icon" />
                                            <div>
                                                <h5>Call Us</h5>
                                                <p>+91 1234567890</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="map-mini mt-5 rounded-4 overflow-hidden shadow-lg">
                                        <iframe
                                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3168.639290622367!2d-122.08374688469247!3d37.42199987982519!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808fb9fe5f285e3d%3A0x8b5109a227086f55!2sGoogleplex!5e0!3m2!1sen!2sin!4v1634567890123!5m2!1sen!2sin"
                                            style={{ border: 0, width: '100%', height: '200px' }}
                                            allowFullScreen=""
                                            loading="lazy"
                                            title="Location Map"
                                        ></iframe>
                                    </div>
                                </div>

                                {/* Right: Contact Form */}
                                <div className="col-md-7 contact-form-section p-5 bg-white">
                                    <div className="form-header mb-5">
                                        <h2 className="fw-bold text-primary">Send a Message</h2>
                                        <p className="text-muted">Fill out the form below and we'll get back to you within 24 hours.</p>
                                    </div>

                                    <form onSubmit={handleSubmit}>
                                        <div className="row">
                                            <div className="col-md-6 mb-4">
                                                <label className="form-label small fw-bold text-uppercase">Full Name</label>
                                                <div className="input-group-modern">
                                                    <FaUser className="input-icon" />
                                                    <input type="text" className="form-control" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" />
                                                </div>
                                                {errors.name && <div className="error-text">{errors.name}</div>}
                                            </div>
                                            <div className="col-md-6 mb-4">
                                                <label className="form-label small fw-bold text-uppercase">Email Address</label>
                                                <div className="input-group-modern">
                                                    <FaEnvelope className="input-icon" />
                                                    <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="john@example.com" />
                                                </div>
                                                {errors.email && <div className="error-text">{errors.email}</div>}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <label className="form-label small fw-bold text-uppercase">Phone Number</label>
                                            <div className="input-group-modern">
                                                <FaPhone className="input-icon" />
                                                <input type="tel" className="form-control" name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                                            </div>
                                            {errors.phone && <div className="error-text">{errors.phone}</div>}
                                        </div>

                                        <div className="mb-5">
                                            <label className="form-label small fw-bold text-uppercase">Your Message</label>
                                            <div className="input-group-modern align-items-start">
                                                <FaComment className="input-icon mt-3" />
                                                <textarea className="form-control" name="message" value={form.message} onChange={handleChange} placeholder="How can we help you?" rows="4"></textarea>
                                            </div>
                                            {errors.message && <div className="error-text">{errors.message}</div>}
                                        </div>

                                        <button type="submit" className="btn btn-primary w-100 py-3 rounded-pill fw-bold shadow-lg contact-submit-btn" disabled={isLoading}>
                                            {isLoading ? <Spinner size="sm" /> : 'Send Message'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactForm;