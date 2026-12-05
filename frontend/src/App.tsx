import "./App.css";

function App() {
  return (
    <>
      <header className="navbar">
        <div className="container nav-inner">
          <a href="#" className="brand">
            <span className="brand-icon">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.4"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                <path d="M11 7v4l2.5 2.5"></path>
              </svg>
            </span>
            <span className="brand-name">TraceBack</span>
          </a>

          <nav className="nav-links">
            <a href="#listings">Browse Items</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#safety">Trust &amp; Safety</a>
          </nav>

          <div className="nav-actions">
            <button className="btn btn-outline">Report Lost</button>
            <button className="btn btn-primary">+ Post Found Item</button>
          </div>
        </div>
      </header>

      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-badge">
            <span className="dot"></span>
            <span>Over 14,200 items reunited with their owners</span>
          </div>
          <h1>Reuniting lost belongings with the people who miss them.</h1>
          <p className="hero-subtitle">
            Search thousands of verified lost and found reports across your
            city, post a missing item in seconds, and verify ownership safely
            before meeting up.
          </p>

          <div className="hero-cta-group">
            <button
              className="btn btn-primary btn-lg"
              // onclick="openPostModal('lost')"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              I Lost Something
            </button>
            <button
              className="btn btn-secondary btn-lg"
              // onClick="openPostModal('found')"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              I Found Something
            </button>
          </div>

          <div className="search-box">
            <div className="search-field">
              {/* <label for="searchInput">What are you looking for?</label> */}
              <input
                type="text"
                id="searchInput"
                placeholder="e.g. AirPods Pro, leather wallet, golden retriever..."
                // oninput="filterItems()"
              />
            </div>
            <div className="search-divider"></div>
            <div className="search-field">
              <label /*for="categoryFilter"*/>Category</label>
              <select id="categoryFilter" /*onchange="filterItems()"*/>
                <option value="all">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Keys & Wallets">Keys &amp; Wallets</option>
                <option value="Pets">Pets</option>
                <option value="Documents">Documents &amp; IDs</option>
                <option value="Bags">Bags &amp; Luggage</option>
              </select>
            </div>
            <div className="search-divider"></div>
            <div className="search-field">
              {/* <label for="locationFilter">Location</label> */}
              <input
                type="text"
                id="locationFilter"
                placeholder="City, subway line, park..."
                // oninput="filterItems()"
              />
            </div>
            <button
              className="btn btn-primary search-submit"
              // onclick="filterItems()"
            >
              Search
            </button>
          </div>

          <div className="hero-stats">
            <div className="stat-item">
              <strong>24 hrs</strong>
              <span>Average match time</span>
            </div>
            <div className="stat-sep"></div>
            <div className="stat-item">
              <strong>100% Free</strong>
              <span>Community-powered listing</span>
            </div>
            <div className="stat-sep"></div>
            <div className="stat-item">
              <strong>Verified Claims</strong>
              <span>Security question protection</span>
            </div>
          </div>
        </div>
      </section>

      <section id="listings" className="section listings-section">
        <div className="container">
          <div className="section-header">
            <div>
              <h2>Recent Lost &amp; Found Reports</h2>
              <p>
                Browse the latest items reported by community members near you.
              </p>
            </div>
            <div className="status-tabs" role="tablist">
              <button
                className="tab-btn active"
                data-status="all"
                // onclick="setStatusTab('all', this)"
              >
                All Reports
              </button>
              <button
                className="tab-btn"
                data-status="lost"
                // onclick="setStatusTab('lost', this)"
              >
                Lost Items
              </button>
              <button
                className="tab-btn"
                data-status="found"
                // onclick="setStatusTab('found', this)"
              >
                Found Items
              </button>
            </div>
          </div>

          <div id="itemsGrid" className="items-grid"></div>

          <div id="emptyState" className="empty-state hidden">
            <div className="empty-icon">🔍</div>
            <h3>No matching items found</h3>
            <p>
              Try adjusting your search keywords, changing the category, or
              posting a new alert so others can keep an eye out.
            </p>
            <button className="btn btn-primary" /*onclick="resetFilters()"*/>
              Reset Filters
            </button>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section steps-section">
        <div className="container">
          <div className="section-center-head">
            <span className="eyebrow">Simple 3-Step Process</span>
            <h2>How TraceBack Works</h2>
            <p>
              Designed to maximize recovery speed while keeping personal details
              private.
            </p>
          </div>

          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">01</div>
              <h3>Post a Clear Report</h3>
              <p>
                Describe the item, select the category, and pin the approximate
                neighborhood or transit line where it was lost or found.
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">02</div>
              <h3>Verify Ownership</h3>
              <p>
                Founders set a private verification question (such as a
                lockscreen wallpaper or serial number) so only the real owner
                can claim it.
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">03</div>
              <h3>Safe Local Handover</h3>
              <p>
                Connect through encrypted in-app messaging and arrange a quick
                handover at a public coffee shop or local police safe-exchange
                zone.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="safety" className="section safety-section">
        <div className="container">
          <div className="safety-banner">
            <div className="safety-content">
              <span className="eyebrow light">Trust &amp; Privacy First</span>
              <h2>Built to prevent false claims and protect your privacy.</h2>
              <p>
                Never share your home address or sensitive document numbers
                publicly. TraceBack hides exact serial identifiers and screens
                claimants with custom proof-of-ownership prompts.
              </p>
              <ul className="safety-list">
                <li>✓ Masked contact details until a claim is approved</li>
                <li>✓ Optional reward tags with zero platform commission</li>
                <li>✓ Instant alerts when matching items are posted nearby</li>
              </ul>
            </div>
            <div className="safety-card-preview">
              <div className="mock-verify">
                <div className="mock-header">
                  <span className="badge badge-found">Ownership Check</span>
                  <span className="mock-time">Just now</span>
                </div>
                <h4>Verification Prompt</h4>
                <p className="mock-q">
                  “What sticker is on the inside of the laptop sleeve, and what
                  is the user profile name on the lock screen?”
                </p>
                <div className="mock-status">
                  <span className="check-circle">✓</span>
                  <span>Answer verified by finder • Ready for pickup</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <a href="#" className="brand">
              <span className="brand-icon">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.4"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
              </span>
              <span className="brand-name">TraceBack</span>
            </a>
            <p>
              Helping neighborhoods return lost valuables, documents, and pets
              safely every day.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Platform</h4>
              <a href="#listings">Browse Listings</a>
              <a href="#how-it-works">How It Works</a>
              <a href="#safety">Safety Guidelines</a>
            </div>
            <div>
              <h4>Categories</h4>
              <a href="#listings" /*onclick="quickCategory('Electronics')"*/>
                Electronics
              </a>
              <a href="#listings" /*onclick="quickCategory('Keys & Wallets')*/>
                Keys &amp; Wallets
              </a>
              <a href="#listings" /*onclick="quickCategory('Pets')*/>
                Lost Pets
              </a>
            </div>
            <div>
              <h4>Support</h4>
              <a href="#safety">Safe Exchange Zones</a>
              <a href="#safety">Report Abuse</a>
              <a href="#safety">Privacy Policy</a>
            </div>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2026 TraceBack Community Network. All rights reserved.</span>
          <span>Made for local communities worldwide.</span>
        </div>
      </footer>

      <div
        id="postModal"
        className="modal-backdrop hidden"
        /*onclick="closeModalOnBackdrop(event, 'postModal')"*/
      >
        <div className="modal-card">
          <div className="modal-header">
            <h3 id="postModalTitle">Report a Lost or Found Item</h3>
            <button
              className="icon-close"
              /*onclick="closeModal('postModal')"*/
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <form id="postForm" /*onsubmit="handlePostSubmit(event)"*/>
            <div className="form-row">
              <label>Report Type</label>
              <div className="radio-group">
                <label className="radio-pill">
                  <input type="radio" name="reportType" value="lost" checked />
                  <span>Lost Item</span>
                </label>
                <label className="radio-pill">
                  <input type="radio" name="reportType" value="found" />
                  <span>Found Item</span>
                </label>
              </div>
            </div>

            <div className="form-row">
              <label /*for="itemTitle"*/>Item Title *</label>
              <input
                type="text"
                id="itemTitle"
                required
                placeholder="e.g. Black Bellroy Leather Wallet"
              />
            </div>

            <div className="form-grid-2">
              <div className="form-row">
                <label /*for="itemCategory"*/>Category *</label>
                <select id="itemCategory" required>
                  <option value="Electronics">Electronics</option>
                  <option value="Keys & Wallets">Keys &amp; Wallets</option>
                  <option value="Pets">Pets</option>
                  <option value="Documents">Documents &amp; IDs</option>
                  <option value="Bags">Bags &amp; Luggage</option>
                </select>
              </div>
              <div className="form-row">
                <label /*for="itemLocation"*/>Location / Area *</label>
                <input
                  type="text"
                  id="itemLocation"
                  required
                  placeholder="e.g. Central Station, Platform 4"
                />
              </div>
            </div>

            <div className="form-row">
              <label /*for="itemDescription"*/>Description *</label>
              <textarea
                id="itemDescription"
                /*rows="3"*/
                required
                placeholder="Include color, brand, approximate time, and distinguishing marks..."
              ></textarea>
            </div>

            <div className="form-row">
              <label /*for="itemQuestion"*/>
                Ownership Verification Question (Optional)
              </label>
              <input
                type="text"
                id="itemQuestion"
                placeholder="e.g. What name is on the library card inside?"
              />
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                /*onclick="closeModal('postModal')"*/
              >
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                Publish Report
              </button>
            </div>
          </form>
        </div>
      </div>

      <div
        id="claimModal"
        className="modal-backdrop hidden"
        /*onclick="closeModalOnBackdrop(event, 'claimModal')"*/
      >
        <div className="modal-card">
          <div className="modal-header">
            <h3 id="claimModalTitle">Item Details</h3>
            <button
              className="icon-close"
              /*onclick="closeModal('claimModal')"*/
              aria-label="Close"
            >
              ✕
            </button>
          </div>
          <div id="claimBody" className="claim-body"></div>
          <form id="claimForm" /*onsubmit="handleClaimSubmit(event)"*/>
            <div className="form-row">
              <label id="claimPromptLabel" /*for="claimAnswer"*/>
                Your message or proof of ownership *
              </label>
              <textarea
                id="claimAnswer"
                /*rows="3"*/
                required
                placeholder="Provide specific details that prove this item belongs to you (or let the owner know where you found it)..."
              ></textarea>
            </div>
            <div className="form-row">
              <label /*for="claimEmail"*/>Your Contact Email *</label>
              <input
                type="email"
                id="claimEmail"
                required
                placeholder="you@example.com"
              />
            </div>
            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-outline"
                /*onclick="closeModal('claimModal')"*/
              >
                Close
              </button>
              <button type="submit" className="btn btn-primary">
                Send Secure Message
              </button>
            </div>
          </form>
        </div>
      </div>
      <div id="toast" className="toast hidden"></div>
    </>
  );
}

export default App;
