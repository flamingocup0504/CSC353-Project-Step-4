import React, { useState } from 'react';

export default function Profile() {
  // State for making the profile interactive
  const [userName, setUserName] = useState("Mick S.");
  const [isEditing, setIsEditing] = useState(false);
  const [isMickPlus, setIsMickPlus] = useState(true);

  const userEmail = "mick@sju.edu";
  const memberSince = "2026";

  const accountFeatures = [
    { title: "Your Orders", desc: "Track, return, or buy things again", icon: "📦" },
    { title: "Login & Security", desc: "Edit login, name, and mobile number", icon: "🔐" },
    { title: "Mick Plus", desc: "View benefits and payment settings", icon: "⭐" },
    { title: "Your Payments", desc: "Manage payment methods", icon: "💳" },
    { title: "Your Addresses", desc: "Edit addresses for orders", icon: "📍" },
    { title: "Customer Service", desc: "Browse help topics or contact us", icon: "🎧" }
  ];

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h2 className="fw-normal">Your Account</h2>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="row g-4">
        {accountFeatures.map((feature, index) => (
          <div key={index} className="col-md-4">
            <div className="card h-100 shadow-sm border-secondary-subtle card-hover-effect">
              <div className="card-body d-flex align-items-center">
                <div className="fs-1 me-3">{feature.icon}</div>
                <div>
                  <h5 className="card-title mb-1 fw-bold">
                    {/* Dynamic name for the feature box */}
                    {feature.title === "Mick Plus" && !isMickPlus ? "Join Mick Plus" : feature.title}
                  </h5>
                  <p className="card-text text-muted small">{feature.desc}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <hr className="my-5" />

      <div className="row">
        {/* Profile Details Section */}
        <div className="col-md-6">
          <h4 className="fw-bold mb-4">Profile Details</h4>
          <div className="bg-white p-4 rounded shadow-sm border">
            <div className="d-flex align-items-center mb-3">
              <div className="rounded-circle bg-warning text-dark d-flex align-items-center justify-content-center fw-bold fs-4 me-3" style={{ width: '60px', height: '60px' }}>
                {userName[0]}
              </div>
              <div>
                {/* Conditional Rendering for Edit Mode */}
                {isEditing ? (
                  <div className="input-group">
                    <input 
                      type="text" 
                      className="form-control" 
                      value={userName} 
                      onChange={(e) => setUserName(e.target.value)} 
                    />
                    <button className="btn btn-success" onClick={() => setIsEditing(false)}>Save</button>
                  </div>
                ) : (
                  <>
                    <h5 className="mb-0">{userName}</h5>
                    <p className="text-muted mb-0">Member since {memberSince}</p>
                  </>
                )}
              </div>
            </div>

            <p><strong>Email:</strong> {userEmail}</p>
            
            {/* Functional Toggle for Mick Plus */}
            <div className="mb-3">
              {isMickPlus ? (
                <span className="badge bg-primary p-2 mb-2">✨ Mick Plus Member</span>
              ) : (
                <span className="badge bg-secondary p-2 mb-2">Standard Account</span>
              )}
            </div>

            <div className="mt-4">
              <button 
                className="btn btn-outline-dark btn-sm me-2" 
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? "Cancel" : "Edit Name"}
              </button>
              
              <button 
                className={`btn btn-sm ${isMickPlus ? 'btn-outline-danger' : 'btn-outline-primary'}`}
                onClick={() => setIsMickPlus(!isMickPlus)}
              >
                {isMickPlus ? "Cancel Mick Plus" : "Upgrade to Mick Plus"}
              </button>
            </div>
          </div>
        </div>

        {/* Preferences Section */}
        <div className="col-md-6 mt-4 mt-md-0">
          <h4 className="fw-bold mb-4">Preferences</h4>
          <div className="list-group shadow-sm">
            <button className="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
              Email Notifications <span className="badge bg-success rounded-pill">On</span>
            </button>
            <button className="list-group-item list-group-item-action">Browsing History</button>
            <button className="list-group-item list-group-item-action">Advertising Preferences</button>
            <button className="list-group-item list-group-item-action text-danger fw-bold">Delete Account</button>
          </div>
        </div>
      </div>
    </div>
  );
}