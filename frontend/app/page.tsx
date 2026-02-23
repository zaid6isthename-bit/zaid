'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  MapPin,
  Maximize,
  Bed,
  Bath,
  Layers,
  Calendar,
  Car,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Info
} from 'lucide-react';
import { fetchLocations, predictPrice } from '../utils/api';

export default function Home_Page() {
  const [locations, setLocations] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ formatted_price: string; predicted_price: number } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    location: '',
    area_sqft: 1000,
    bhk: 2,
    bathrooms: 2,
    floor: 5,
    total_floors: 10,
    age_of_property: 5,
    parking: 1,
    lift: 1
  });

  useEffect(() => {
    const getLocs = async () => {
      const locs = await fetchLocations();
      if (locs.length > 0) {
        setLocations(locs);
        setFormData(prev => ({ ...prev, location: locs[0] }));
      }
    };
    getLocs();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'location' ? value : Number(value)
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await predictPrice(formData);
      setResult(data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <header className="hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '100px', background: 'rgba(99, 102, 241, 0.1)', color: '#818cf8', marginBottom: '24px', fontSize: '14px', fontWeight: 'bold' }}>
            <Sparkles size={16} />
            AI-POWERED PREDICTION
          </div>
          <h1>Navi Mumbai <span className="gradient-text">Real Estate</span></h1>
          <p>Get precise property valuations for Navi Mumbai using our advanced Gradient Boosting Machine Learning model.</p>
        </motion.div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '40px' }} className="responsive-grid">
        {/* Form Section */}
        <motion.section
          className="glass-card"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{ padding: '40px' }}
        >
          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '32px' }}>
              <label className="label">Location in Navi Mumbai</label>
              <div style={{ position: 'relative' }}>
                <MapPin style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                <select
                  name="location"
                  className="input-field"
                  value={formData.location}
                  onChange={handleChange}
                  style={{ paddingLeft: '44px', appearance: 'none' }}
                >
                  {locations.map(loc => <option key={loc} value={loc} style={{ background: '#1e293b' }}>{loc}</option>)}
                </select>
              </div>
            </div>

            <div className="grid-cols-2">
              <div style={{ marginBottom: '24px' }}>
                <label className="label">Area (sq.ft)</label>
                <div style={{ position: 'relative' }}>
                  <Maximize style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                  <input type="number" name="area_sqft" className="input-field" value={formData.area_sqft} onChange={handleChange} min="100" style={{ paddingLeft: '44px' }} />
                </div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label className="label">BHK Configuration</label>
                <div style={{ position: 'relative' }}>
                  <Bed style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                  <input type="number" name="bhk" className="input-field" value={formData.bhk} onChange={handleChange} min="1" max="10" style={{ paddingLeft: '44px' }} />
                </div>
              </div>
            </div>

            <div className="grid-cols-2">
              <div style={{ marginBottom: '24px' }}>
                <label className="label">Bathrooms</label>
                <div style={{ position: 'relative' }}>
                  <Bath style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                  <input type="number" name="bathrooms" className="input-field" value={formData.bathrooms} onChange={handleChange} min="1" style={{ paddingLeft: '44px' }} />
                </div>
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label className="label">Floor Level</label>
                <div style={{ position: 'relative' }}>
                  <Layers style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                  <input type="number" name="floor" className="input-field" value={formData.floor} onChange={handleChange} min="0" style={{ paddingLeft: '44px' }} />
                </div>
              </div>
            </div>

            <div className="grid-cols-2">
              <div style={{ marginBottom: '24px' }}>
                <label className="label">Total Floors in Project</label>
                <input type="number" name="total_floors" className="input-field" value={formData.total_floors} onChange={handleChange} min="1" />
              </div>
              <div style={{ marginBottom: '24px' }}>
                <label className="label">Property Age (Years)</label>
                <div style={{ position: 'relative' }}>
                  <Calendar style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#6366f1' }} size={18} />
                  <input type="number" name="age_of_property" className="input-field" value={formData.age_of_property} onChange={handleChange} min="0" style={{ paddingLeft: '44px' }} />
                </div>
              </div>
            </div>

            <div className="grid-cols-2" style={{ marginBottom: '32px' }}>
              <div>
                <label className="label">Parking</label>
                <select name="parking" className="input-field" value={formData.parking} onChange={handleChange}>
                  <option value="1">Available</option>
                  <option value="0">Not Available</option>
                </select>
              </div>
              <div>
                <label className="label">Elevator/Lift</label>
                <select name="lift" className="input-field" value={formData.lift} onChange={handleChange}>
                  <option value="1">Available</option>
                  <option value="0">Not Available</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary" style={{ width: '100%' }} disabled={loading}>
              {loading ? 'Analyzing Data...' : (
                <>
                  Predict Estimated Price <ArrowRight size={20} style={{ marginLeft: '10px' }} />
                </>
              )}
            </button>
          </form>
        </motion.section>

        {/* Results / Info Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <AnimatePresence mode="wait">
            {result ? (
              <motion.div
                key="result"
                className="glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ padding: '32px', border: '1px solid rgba(16, 185, 129, 0.4)', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.1), rgba(6, 78, 59, 0.1))' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', color: '#10b981' }}>
                  <TrendingUp size={24} />
                  <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>PREDICTION SUCCESS</span>
                </div>
                <h3 style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '8px', textTransform: 'uppercase' }}>Estimated Market Value</h3>
                <div style={{ fontSize: '48px', fontWeight: '800', marginBottom: '16px', letterSpacing: '-1px' }}>{result.formatted_price}</div>
                <p style={{ color: '#94a3b8', fontSize: '14px', lineHeight: '1.6' }}>
                  Based on current market trends in <strong style={{ color: '#fff' }}>{formData.location}</strong> and property parameters provided.
                </p>
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                className="glass-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ padding: '32px', border: '1px solid rgba(239, 68, 68, 0.4)' }}
              >
                <div style={{ color: '#ef4444', marginBottom: '12px', fontWeight: 'bold' }}>Error</div>
                <p>{error}</p>
              </motion.div>
            ) : (
              <motion.div
                key="placeholder"
                className="glass-card"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', height: '100%' }}
              >
                <div className="floating" style={{ color: '#6366f1', marginBottom: '24px' }}>
                  <Home size={64} strokeWidth={1} />
                </div>
                <h3 style={{ marginBottom: '12px' }}>Awaiting Input</h3>
                <p style={{ color: '#64748b', fontSize: '15px' }}>Fill in the property details to generate a highly accurate price prediction powered by Gradient Boosting.</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass-card" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <Info size={20} style={{ color: '#6366f1' }} />
              <h4 style={{ fontSize: '16px' }}>Model Information</h4>
            </div>
            <ul style={{ listStyle: 'none', color: '#94a3b8', fontSize: '14px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Algorithm</span>
                <span style={{ color: '#fff' }}>Gradient Boosting</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Accuracy (R²)</span>
                <span style={{ color: '#10b981' }}>97.39%</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Coverage</span>
                <span style={{ color: '#fff' }}>Navi Mumbai (12 Areas)</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Dataset Size</span>
                <span style={{ color: '#fff' }}>2,500 Records</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (max-width: 1024px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
