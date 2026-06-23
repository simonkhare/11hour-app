import { useState } from 'react';
import { generateCramDashboard } from './geminiService';

// Interactive Flashcard Sub-component
function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div 
      onClick={() => setFlipped(!flipped)}
      style={{
        perspective: '1000px',
        cursor: 'pointer',
        height: '150px'
      }}
    >
      <div style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        textAlign: 'center',
        transition: 'transform 0.6s',
        transformStyle: 'preserve-3d',
        transform: flipped ? 'rotateY(180deg)' : 'none',
      }}>
        {/* Front of Card (Question) */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          backgroundColor: '#161920',
          border: '1px solid #2f3542',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        }}>
          <span style={{ fontSize: '11px', color: '#ff4757', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px' }}>Question</span>
          <p style={{ margin: 0, fontSize: '15px', color: '#ffffff', fontWeight: '500', lineHeight: '1.4' }}>{card.question}</p>
          <span style={{ fontSize: '10px', color: '#747d8c', marginTop: 'auto' }}>Click to reveal</span>
        </div>

        {/* Back of Card (Answer) */}
        <div style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backfaceVisibility: 'hidden',
          backgroundColor: '#ff4757',
          borderRadius: '12px',
          padding: '20px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          transform: 'rotateY(180deg)',
          boxShadow: '0 4px 15px rgba(255, 71, 87, 0.3)'
        }}>
          <span style={{ fontSize: '11px', color: '#ffffff', nobility: 'bold', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '10px', opacity: 0.8 }}>Answer</span>
          <p style={{ margin: 0, fontSize: '15px', color: '#ffffff', fontWeight: '600', lineHeight: '1.4' }}>{card.answer}</p>
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [rawText, setRawText] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCramTrigger = async () => {
    if (!rawText.trim()) return;
    setLoading(true);
    try {
      const structuredData = await generateCramDashboard(rawText);
      setData(structuredData);
    } catch (err) {
      alert("Failed to extract content. Check your API key connection!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '0 20px 60px 20px', fontFamily: '"Inter", sans-serif' }}>
      
      {/* Input Module */}
      <div style={{ 
        background: '#161920', 
        borderRadius: '16px', 
        padding: '24px', 
        border: '1px solid #2f3542',
        boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
        marginBottom: '40px'
      }}>
        <textarea 
          value={rawText} 
          onChange={(e) => setRawText(e.target.value)} 
          placeholder="Paste your messy lecture slides, chaotic textbook chapters, or syllabus topics here..."
          style={{ 
            width: '100%', 
            height: '160px', 
            padding: '16px', 
            borderRadius: '12px', 
            border: '1px solid #2f3542', 
            backgroundColor: '#0d0e12',
            color: '#fff',
            fontSize: '15px', 
            lineHeight: '1.6',
            resize: 'vertical',
            outline: 'none',
            boxSizing: 'border-box'
          }}
        />
        <button 
          onClick={handleCramTrigger} 
          disabled={loading}
          style={{ 
            width: '100%', 
            padding: '16px', 
            background: loading ? '#2f3542' : 'linear-gradient(135deg, #ff4757 0%, #ff6b81 100%)', 
            color: '#fff', 
            border: 'none', 
            borderRadius: '12px', 
            fontSize: '16px', 
            fontWeight: '700', 
            letterSpacing: '0.5px',
            cursor: loading ? 'not-allowed' : 'pointer', 
            marginTop: '16px',
            boxShadow: loading ? 'none' : '0 6px 20px rgba(255, 71, 87, 0.4)',
            transition: 'transform 0.2s, box-shadow 0.2s'
          }}
        >
          {loading ? (
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              <span className="spinner" style={{ width: '18px', height: '18px', border: '2px solid #fff', borderTopColor: 'transparent', borderRadius: '50%', display: 'inline-block', animation: 'spin 0.8s linear infinite' }}></span>
              TRIAGING ACADEMIC CHAOS...
            </span>
          ) : "🚨 GENERATE SURVIVAL BLUEPRINT"}
        </button>
      </div>

      {/* Output Dashboard Grid */}
      {data && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '40px' }}>
          
          {/* Section: Cheat Sheet */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #2f3542', paddingBottom: '10px' }}>
              <span style={{ fontSize: '24px' }}>⚡</span>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#2ed573', letterSpacing: '0.5px' }}>HIGH-YIELD CHEAT SHEET</h2>
            </div>
            
            <div style={{ display: 'grid', gap: '16px' }}>
              {data.cheatSheet.map((item, index) => (
                <div key={index} style={{ 
                  background: '#161920', 
                  padding: '20px', 
                  borderRadius: '12px', 
                  borderLeft: '4px solid #2ed573',
                  borderTop: '1px solid #2f3542',
                  borderRight: '1px solid #2f3542',
                  borderBottom: '1px solid #2f3542'
                }}>
                  <h3 style={{ margin: '0 0 8px 0', color: '#ffffff', fontSize: '16px', fontWeight: '600' }}>{item.concept}</h3>
                  <p style={{ margin: '0', color: '#a4b0be', fontSize: '14px', lineHeight: '1.5' }}>{item.explanationOrFormula}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Flashcards */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px', borderBottom: '1px solid #2f3542', paddingBottom: '10px' }}>
              <span style={{ fontSize: '24px' }}>🧠</span>
              <h2 style={{ margin: 0, fontSize: '20px', fontWeight: '700', color: '#ff4757', letterSpacing: '0.5px' }}>ACTIVE RECALL STREAM</h2>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
              {data.flashcards.map((card, index) => (
                <Flashcard key={index} card={card} />
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Global CSS Injector for Keyframes */}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}