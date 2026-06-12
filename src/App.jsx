import "./App.css";

function App() {
  return (
    <main className="page">
      <nav className="nav">
        <div className="brand">YG</div>

        <div className="nav-links">
          <span>Projects</span>
          <span>Skills</span>
          <span>Resume</span>
          <button className="nav-btn">Contact</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">
            BUSINESS ANALYTICS PORTFOLIO
          </p>

          <h1>
            Transforming
            <br />
            data into
            <br />
            strategic
            <br />
            business value.
          </h1>

          <p className="subtitle">
            UNSW Business Analytics student with experience in
            business intelligence, predictive modelling,
            data visualisation and strategic market research.
            Passionate about turning complex datasets into
            actionable business insights.
          </p>

          <div className="actions">
            <button>View Projects</button>

            <button className="secondary">
              Download Resume
            </button>
          </div>
        </div>

        <div className="panel">
          <p className="panel-label">
            Project Snapshot
          </p>

          <div className="metric">
            <span>
              Predictive Analytics Project
            </span>

            <strong>
              87%
            </strong>
          </div>

          <div className="bars">
            <div style={{ height: "45%" }}></div>
            <div style={{ height: "70%" }}></div>
            <div style={{ height: "55%" }}></div>
            <div style={{ height: "85%" }}></div>
            <div style={{ height: "62%" }}></div>
          </div>

          <div className="skills">
            <span>Power BI</span>
            <span>Python</span>
            <span>SQL</span>
            <span>SAS</span>
            <span>Tableau</span>
            <span>Excel</span>
            <span>Machine Learning</span>
            <span>Regression Analysis</span>
            <span>Data Visualization</span>
            <span>Predictive Analytics</span>
            <span>Market Research</span>
            <span>Business Intelligence</span>
          </div>
        </div>
      </section>

      <section className="projects">
        <div>
          <span>01</span>

          <h3>
            Medical Device Pricing Strategy
          </h3>

          <p>
            Conducted competitor benchmarking,
            procurement analysis and pricing
            recommendations for an Australian
            healthcare startup.
          </p>
        </div>

        <div>
          <span>02</span>

          <h3>
            Insurance Cost Prediction
          </h3>

          <p>
            Developed Linear Regression,
            Ridge, Lasso and Neural Network
            models to predict medical insurance
            expenses and improve forecasting accuracy.
          </p>
        </div>

        <div>
          <span>03</span>

          <h3>
            Social Media Crisis Analytics
          </h3>

          <p>
            Analysed engagement patterns before
            and after crisis events using
            social media datasets and visual
            storytelling techniques.
          </p>
        </div>
      </section>

      <section className="about">
        <h2>Core Competencies</h2>

        <div className="competency-grid">
          <div>
            <h4>Business Intelligence</h4>
            <p>
              Power BI dashboards,
              KPI reporting and business insights.
            </p>
          </div>

          <div>
            <h4>Data Analytics</h4>
            <p>
              Python, SQL and SAS for
              data cleaning, modelling and analysis.
            </p>
          </div>

          <div>
            <h4>Machine Learning</h4>
            <p>
              Regression models,
              neural networks and predictive analytics.
            </p>
          </div>

          <div>
            <h4>Strategic Research</h4>
            <p>
              Market analysis,
              pricing strategy and business recommendations.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default App;