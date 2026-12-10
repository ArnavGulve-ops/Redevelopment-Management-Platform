
export function renderLandingPage() {
    const mainContent = document.getElementById("main-content");

    if (!mainContent) return;

    mainContent.innerHTML = `
        <section class="landing-hero">
            <div class="hero-content">

                <span class="hero-eyebrow">
                    Redevelopment Management Platform
                </span>

                <h1 class="hero-title">
                    A Smarter Journey Towards
                    <span style="color: var(--color-accent);">
                        Better Living.
                    </span>
                </h1>

                <p class="hero-description">
                    Navigate your housing society's redevelopment
                    journey with clarity, structure and confidence.
                    Track important milestones, manage documents
                    and keep every step organised in one place.
                </p>

                <div class="hero-actions">
                    <a href="#roadmap" class="btn btn-primary">
                    Explore Roadmap
                    </a>

                    <a href="#dashboard" class="btn btn-secondary">
                    View Dashboard
                    </a>
                </div>

            </div>
        </section>

        <!-- FEATURES SECTION -->
        <section class="features-section" id="features">

            <div class="features-heading">
                <span class="hero-eyebrow">WHAT WE OFFER</span>

                <h2>Everything Your Society Needs, In One Place.</h2>

                <p>
                    A structured platform designed to make the
                    redevelopment journey easier to understand,
                    organise and manage.
                </p>
            </div>

            <div class="features-grid">

                <article class="feature-card">
                    <div class="feature-icon">🗺️</div>
                    <h3>Redevelopment Roadmap</h3>
                    <p>
                        Navigate all seven phases and twenty steps
                        of the redevelopment journey with a clear
                        and organised roadmap.
                    </p>
                </article>

                <article class="feature-card">
                    <div class="feature-icon">📊</div>
                    <h3>Progress Tracking</h3>
                    <p>
                        Monitor completed tasks, pending activities
                        and important milestones throughout
                        your society's journey.
                    </p>
                </article>

                <article class="feature-card">
                    <div class="feature-icon">📁</div>
                    <h3>Document Management</h3>
                    <p>
                        Keep important redevelopment documents
                        organised and accessible through a
                        centralised document workspace.
                    </p>
                </article>

            </div>

        </section>

        <!-- CALL TO ACTION SECTION -->
        <section class="cta-section">

            <div class="cta-content">

                <h2>
                    Every Great Redevelopment Journey
                    Starts With a Clear Plan.
                </h2>

                <p>
                    Understand the process, organise your society's
                    activities and move forward with greater clarity
                    at every stage of redevelopment.
                </p>

                <a href="#roadmap" class="btn">
                    Explore the Roadmap →
                </a>

            </div>

        </section>
    `;
}
