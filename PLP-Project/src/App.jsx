import React, { useState } from 'react';
import { Plus, MapPin, Clock, Users, X } from 'lucide-react';

export default function FoodDonationApp() {
  const [donations, setDonations] = useState([
    {
      id: 1,
      donor: "Corner Cafe",
      type: "Restaurant",
      food: "Fresh sandwiches and salads",
      quantity: "20 servings",
      location: "123 Main St",
      expiresIn: "2 hours",
      claimed: false
    },
    {
      id: 2,
      donor: "Maria's Kitchen",
      type: "Individual",
      food: "Homemade pasta dishes",
      quantity: "10 servings",
      location: "456 Oak Ave",
      expiresIn: "4 hours",
      claimed: false
    },
    {
      id: 3,
      donor: "Downtown Bakery",
      type: "Restaurant",
      food: "Bread and pastries",
      quantity: "30 items",
      location: "789 Elm St",
      expiresIn: "1 hour",
      claimed: false
    }
  ]);

  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    donor: '',
    type: 'Restaurant',
    food: '',
    quantity: '',
    location: '',
    expiresIn: ''
  });

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.name]: e.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newDonation = {
      id: donations.length + 1,
      ...formData,
      claimed: false
    };
    setDonations([newDonation, ...donations]);
    setFormData({
      donor: '',
      type: 'Restaurant',
      food: '',
      quantity: '',
      location: '',
      expiresIn: ''
    });
    setShowForm(false);
  };

  const handleClaim = (id) => {
    setDonations(donations.map(d => 
      d.id === id ? { ...d, claimed: true } : d
    ));
  };

  const availableDonations = donations.filter(d => !d.claimed);
  const claimedDonations = donations.filter(d => d.claimed);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <header style={{
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        padding: '1rem 0'
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h1 style={{
            fontSize: '1.5rem',
            fontWeight: '600',
            color: '#2c3e50',
            margin: 0
          }}>
            Local Food Share
          </h1>
          <button
            onClick={() => setShowForm(!showForm)}
            style={{
              backgroundColor: '#2c3e50',
              color: 'white',
              border: 'none',
              padding: '0.75rem 1.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.95rem',
              fontWeight: '500'
            }}
          >
            <Plus size={20} />
            Add Donation
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1rem'
      }}>
        {/* Add Donation Form */}
        {showForm && (
          <div style={{
            backgroundColor: 'white',
            borderRadius: '8px',
            padding: '2rem',
            marginBottom: '2rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h2 style={{ margin: 0, color: '#2c3e50', fontSize: '1.25rem' }}>
                Add New Donation
              </h2>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#7f8c8d'
                }}
              >
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gap: '1rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#2c3e50',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      Your Name/Business
                    </label>
                    <input
                      type="text"
                      name="donor"
                      value={formData.donor}
                      onChange={(e) => handleInputChange(e.target)}
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                  
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#2c3e50',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      Donor Type
                    </label>
                    <select
                      name="type"
                      value={formData.type}
                      onChange={(e) => handleInputChange(e.target)}
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                        boxSizing: 'border-box'
                      }}
                    >
                      <option>Restaurant</option>
                      <option>Individual</option>
                      <option>Grocery Store</option>
                      <option>Caterer</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    Food Description
                  </label>
                  <input
                    type="text"
                    name="food"
                    value={formData.food}
                    onChange={(e) => handleInputChange(e.target)}
                    placeholder="e.g., Fresh vegetables, cooked meals, baked goods"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '0.95rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#2c3e50',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      Quantity/Servings
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={(e) => handleInputChange(e.target)}
                      placeholder="e.g., 15 servings"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{
                      display: 'block',
                      marginBottom: '0.5rem',
                      color: '#2c3e50',
                      fontSize: '0.9rem',
                      fontWeight: '500'
                    }}>
                      Best Before
                    </label>
                    <input
                      type="text"
                      name="expiresIn"
                      value={formData.expiresIn}
                      onChange={(e) => handleInputChange(e.target)}
                      placeholder="e.g., 2 hours, today"
                      required
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #ddd',
                        borderRadius: '4px',
                        fontSize: '0.95rem',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    marginBottom: '0.5rem',
                    color: '#2c3e50',
                    fontSize: '0.9rem',
                    fontWeight: '500'
                  }}>
                    Pickup Location
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={(e) => handleInputChange(e.target)}
                    placeholder="Street address or general area"
                    required
                    style={{
                      width: '100%',
                      padding: '0.75rem',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      fontSize: '0.95rem',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  type="submit"
                  style={{
                    backgroundColor: '#27ae60',
                    color: 'white',
                    border: 'none',
                    padding: '0.875rem',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: '500',
                    marginTop: '0.5rem'
                  }}
                >
                  Post Donation
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Available Donations */}
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{
            color: '#2c3e50',
            fontSize: '1.5rem',
            marginBottom: '1rem',
            fontWeight: '600'
          }}>
            Available Donations ({availableDonations.length})
          </h2>
          
          <div style={{
            display: 'grid',
            gap: '1rem',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))'
          }}>
            {availableDonations.map(donation => (
              <div
                key={donation.id}
                style={{
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  padding: '1.5rem',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'start',
                  marginBottom: '1rem'
                }}>
                  <div>
                    <h3 style={{
                      margin: '0 0 0.25rem 0',
                      color: '#2c3e50',
                      fontSize: '1.1rem',
                      fontWeight: '600'
                    }}>
                      {donation.donor}
                    </h3>
                    <span style={{
                      display: 'inline-block',
                      backgroundColor: '#ecf0f1',
                      color: '#2c3e50',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: '500'
                    }}>
                      {donation.type}
                    </span>
                  </div>
                </div>

                <p style={{
                  color: '#34495e',
                  margin: '0 0 1rem 0',
                  fontSize: '0.95rem',
                  fontWeight: '500'
                }}>
                  {donation.food}
                </p>

                <div style={{ marginTop: 'auto' }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem',
                    color: '#7f8c8d',
                    fontSize: '0.85rem'
                  }}>
                    <Users size={16} />
                    <span>{donation.quantity}</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '0.5rem',
                    color: '#7f8c8d',
                    fontSize: '0.85rem'
                  }}>
                    <MapPin size={16} />
                    <span>{donation.location}</span>
                  </div>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    color: '#e74c3c',
                    fontSize: '0.85rem',
                    fontWeight: '500'
                  }}>
                    <Clock size={16} />
                    <span>Best before: {donation.expiresIn}</span>
                  </div>

                  <button
                    onClick={() => handleClaim(donation.id)}
                    style={{
                      width: '100%',
                      backgroundColor: '#27ae60',
                      color: 'white',
                      border: 'none',
                      padding: '0.75rem',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      fontSize: '0.95rem',
                      fontWeight: '500'
                    }}
                  >
                    Claim This Donation
                  </button>
                </div>
              </div>
            ))}
          </div>

          {availableDonations.length === 0 && (
            <div style={{
              backgroundColor: 'white',
              borderRadius: '8px',
              padding: '3rem 2rem',
              textAlign: 'center',
              color: '#7f8c8d'
            }}>
              <p style={{ margin: 0, fontSize: '1rem' }}>
                No donations available at the moment. Check back soon!
              </p>
            </div>
          )}
        </section>

        {/* Claimed Donations */}
        {claimedDonations.length > 0 && (
          <section>
            <h2 style={{
              color: '#2c3e50',
              fontSize: '1.5rem',
              marginBottom: '1rem',
              fontWeight: '600'
            }}>
              Recently Claimed ({claimedDonations.length})
            </h2>
            
            <div style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))'
            }}>
              {claimedDonations.map(donation => (
                <div
                  key={donation.id}
                  style={{
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    padding: '1.5rem',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
                    opacity: 0.7
                  }}
                >
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'start',
                    marginBottom: '1rem'
                  }}>
                    <div>
                      <h3 style={{
                        margin: '0 0 0.25rem 0',
                        color: '#2c3e50',
                        fontSize: '1.1rem',
                        fontWeight: '600'
                      }}>
                        {donation.donor}
                      </h3>
                      <span style={{
                        display: 'inline-block',
                        backgroundColor: '#ecf0f1',
                        color: '#2c3e50',
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {donation.type}
                      </span>
                    </div>
                    <span style={{
                      backgroundColor: '#27ae60',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '12px',
                      fontSize: '0.75rem',
                      fontWeight: '500'
                    }}>
                      Claimed
                    </span>
                  </div>

                  <p style={{
                    color: '#34495e',
                    margin: '0 0 1rem 0',
                    fontSize: '0.95rem',
                    fontWeight: '500'
                  }}>
                    {donation.food}
                  </p>

                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    color: '#7f8c8d',
                    fontSize: '0.85rem'
                  }}>
                    <Users size={16} />
                    <span>{donation.quantity}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer style={{
        backgroundColor: '#ffffff',
        borderTop: '1px solid #e0e0e0',
        padding: '2rem 0',
        marginTop: '3rem',
        textAlign: 'center',
        color: '#7f8c8d',
        fontSize: '0.9rem'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 1rem' }}>
          <p style={{ margin: 0 }}>
            Local Food Share - Connecting surplus food with those in need
          </p>
        </div>
      </footer>
    </div>
  );
}